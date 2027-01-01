import{a as mi,b as i0,c as uu,d as mu}from"./chunk-MRA35ASZ.js";import{a as ii}from"./chunk-EPTKEVQR.js";import{a as T1,c as A1,d as au,f as Mu}from"./chunk-LCHNNCP6.js";import{d as _u}from"./chunk-JWRHVVCA.js";import{b as Ju,c as em}from"./chunk-AAEIPFEF.js";import{a as _n,b as ru,c as su,d as iu,e as lu,f as cu,i as fu,j as ku}from"./chunk-CTCGWAGU.js";import{A as Su,B as Vr,D as Eu,a as C1,b as vo,f as du,h as hu,i as pu,k as vu,n as xu,o as gu,s as ea,t as Sn,u as di,v as wu,w as yu,x as bu,y as pi}from"./chunk-BFPGMC2C.js";import{A as Du,B as f0,C as Nu,D as Bu,E as Hu,F as u0,G as Wu,H as Pu,I as Ou,J as bi,M as Cu,Q as Fu,R as Iu,S as qu,U as Gu,W as ar,X as Qu,Y as h0,Z as Si,_ as p0,b as ai,c as H1,d as pt,e as F1,f as I1,g as fn,h as or,i as nr,j as fi,l as ui,m as hi,n as zu,o as Lu,p as vi,q as xi,r as Tu,s as gi,t as En,u as l0,v as Au,w as c0,x as wi,y as yi,z as Ru}from"./chunk-BYPARLYX.js";import{b as Uu,d as $u,f as _i,g as Vu,h as ju,i as m0,j as d0,k as Ku,l as Xu,m as Yu,n as Zu}from"./chunk-S4TO55OX.js";import{a as bn,b as ri}from"./chunk-VEGBX3Z5.js";import{a as r0,b as Sa,c as R1}from"./chunk-W2QW5VA4.js";import{a as wt,b as Ea,c as D1,d as N1,e as B1}from"./chunk-FHT5FSEO.js";import{a as tu}from"./chunk-2XYARAY5.js";import{a as n0}from"./chunk-7BJK746O.js";import{B as X1,D as $r,E as ou,F as nu,G as s0,a as t0,b as u1,c as m1,d as d1,e as h1,f as po,g as p1,h as v1,i as x1,j as g1,k as M1,l as _a,m as k1,n as z1,o as L1,p as er,q as tr,r as Ur,s as G1,t as U1,u as $1,v as V1,w as j1,x as K1,y as li}from"./chunk-4PZ52JRG.js";import{e as Y1,f as Ie,g as Z1,h as Q1,i as ci,j as J1,k as eu}from"./chunk-IZMVNR3F.js";import{a as Qs,b as sn,c as Zn,d as Qn,e as Js,f as _1,g as S1,h as E1,k as ei}from"./chunk-Q3QU7X2A.js";import{a as Ja,b as Gr,c as W1,d as si,e as P1,f as O1,g as Fo,j as Pt,m as q1,n as cn}from"./chunk-KM4HZ4M6.js";import{e as Xa,i as Ya,j as Za,m as a0,n as b1}from"./chunk-KDEOCD3W.js";import{a as Re,b as Yn,c as ba,d as o0,e as w1,f as y1}from"./chunk-3U6JVE7L.js";import"./chunk-ILLF2WU5.js";import{a as Co,c as Zs}from"./chunk-Z5SBSBY5.js";import{i as ni}from"./chunk-JGX6IF5S.js";import{b as Jn,c as Qa,e as Wt,f as ln,g as ti,h as oi}from"./chunk-LLQYM3Q5.js";import{a as Be}from"./chunk-ML3HZVJS.js";import{$ as Vf,$a as qr,$b as f1,Aa as lo,B as io,Ca as $t,D as ja,Da as Ir,E as an,Ea as ye,F as qf,Fa as Kf,G as Us,Ga as ht,H as rn,Ha as Xe,I as wn,Ia as ze,J as Gf,K as Uf,Ka as Xf,La as Lt,Ma as Yf,Na as js,Oa as Zf,Pa as Yt,Q as $f,Qa as Wo,Ra as Ks,Rb as s1,Ta as Qf,Tb as i1,Ua as Xs,Va as Ys,Wa as ya,Wb as l1,Xa as Jf,Ya as e1,Yb as c1,Za as Po,_ as $s,_a as t1,aa as Bo,c as Nf,db as Oo,e as Bf,fa as Vs,fb as o1,g as ct,ga as Fr,h as Hf,i as Wf,ia as Eo,ja as ke,l as Pf,oa as at,ob as n1,p as Of,pa as yn,r as Cf,ra as Ut,rb as a1,sa as K,ta as rt,u as Ff,ua as Ho,v as If,va as jf,w as Gs,wa as Le,wb as r1,y as No,ya as Ka}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";var ta={board:41,ledge:42,brace:43,strap:45,pintle:46,nail:47,dog:48},Wx=[8685940,8292471,8555900,7898229,8884603],Px={[ta.ledge]:7633766,[ta.brace]:7436387,[ta.strap]:4931379,[ta.pintle]:4076587,[ta.nail]:7167307,[ta.dog]:4931379};function Ox(e,t){let o=[e.z<0?e.z*e.z:0,e.z>0?e.z*e.z:0,e.x*e.x,e.y*e.y];return(o[0]*1+o[1]*.68+o[2]*(e.x>0?.84:.61)+o[3]*(e.y>0?t:.45))/Math.max(1e-6,o[0]+o[1]+o[2]+o[3])}function tm(e,{pos:t,made:o,index:n},a,r){let i=new Float32Array(t.length),s=new K,d=new K,h=new K,v=new K,c=a%2?1:-1,p=[];for(let f=0;f<n.length;f+=3){let[l,_,y]=[n[f],n[f+1],n[f+2]];s.fromArray(t,l*3),d.fromArray(t,_*3).sub(s),h.fromArray(t,y*3).sub(s),v.crossVectors(d,h);for(let E of[l,_,y])i[E*3]+=v.x,i[E*3+1]+=v.y,i[E*3+2]+=v.z}for(let f=0;f<t.length/3;f++){let l=Math.round(o[f*3+2]);v.fromArray(i,f*3).normalize();let _=l===ta.board?Wx[(Math.round(o[f*3])+(c===1?2:0))%5]:Px[l]??5260085;p.push(e.point(new K().fromArray(t,f*3),_,Ox(v,l===ta.board?1.23:1.06)))}for(let f=0;f<n.length;f+=3){let[l,_,y]=[p[n[f]],p[n[f+1]],p[n[f+2]]];r==="far"?e.farFace(l,_,y):e.face(l,_,y,void 0,!1)}}var Cx=sn?[0,1]:[0,1,2,3];function om(e,t){if(![0,1,2,3].every(o=>t?.[`shutter_${o}`]&&t[`shutter_${o}_far`]))return!1;for(let o of Cx)tm(e,t[`shutter_${o}`],o,"near"),tm(e,t[`shutter_${o}_far`],o,"far");return!0}var{sin:rr,cos:jr,abs:Fx,PI:nm}=Math,Kr={x:1.466,y:2.511,z:-8.026,pitch:.36},v0={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function am(){let e=Zs({lod:!0}),t=5260085,o=8743241;function n(i,s,d,h,v,c,p,f=0){let l=[];for(let y of[-1,1])for(let E of[-1,1])for(let x of[-1,1]){let S=E*v*.5,g=x*c*.5;l.push(Co(i+y*h*.5,s+S*jr(f)-g*rr(f),d+g*jr(f)+S*rr(f)))}function _(y,E,x,S,g){let m=e.point(l[y],p,g),w=e.point(l[E],p,g);e.face(m,w,e.point(l[x],p,g),e.point(l[S],p,g))}_(0,2,4,6,1),_(1,5,3,7,.68),_(0,1,2,3,.61),_(4,6,5,7,.84),_(2,3,6,7,1.23),_(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];if(!om(e,_a.value))for(let i of sn?t0.slice(0,1):t0)for(let s of[-1,1]){let d=i+s*u1,h=v1(d);for(let v=0;v<5;v++){let[c,p]=x1(d,v),f=h+c,l=d1+p-c;n(d+(v-2)*m1,f+l*.5,(po.back+po.face)/2,.097,l,po.back-po.face,a[(v+(s===1?2:0))%5])}for(let v of h1){let c=h+v;n(d,c,(po.face+po.ledge)/2,2*p1,.079,po.face-po.ledge,7633766),n(d-s*.117,c,po.iron+.0025,.31,.028,.005,t),e.tube(Co(d-s*.257,c-.038,po.face+.01),Co(d-s*.257,c+.038,po.face+.01),.011,.011,t,7);for(let p of[0,.19])e.blob(d-s*p,c,po.iron-.002,.01,.01,.005,10059869,0,4)}}let r=Kr.x;for(let i of[-1,1]){let s=r+.643*i;n(s,2.33,-7.837,.063,.394,.081,6902584),n(s,2.449,-8.046,.058,.062,.47,8020550,-Kr.pitch),n(s,2.321,-8.036,.064,.063,.428,o,.56)}for(let i=0;i<10;i++){let s=r+(i-4.5)*.165,d=.011*jr(i*1.35)-.016*rr(i*nm/9);n(s,Kr.y+d*.4,Kr.z,.163,.044,.598+.016*rr(i*3),[8744275,9599835,9008734][i%3],-Kr.pitch)}n(r,2.373,-8.289,1.683,.079,.054,7757896),n(r,2.417,-8.302,1.695,.019,.058,10127725);for(let i of v0.x){n(i,.706,-7.806,.062,.3,.052,6046258),n(i,.836,-7.964,.056,.04,.3,6703670);let s=7,d=.021,h=[];for(let v=0;v<=s;v++){let c=v/s*nm/2,p=.232,f=.594+p*rr(c),l=-7.826-.25*(1-jr(c)),_=Co(0,.25*rr(c),p*jr(c)).normalize(),y=.019+.007*Fx(2*v/s-1);h.push([-1,1].map(E=>[-1,1].map(x=>Co(i+x*d,f+E*y*_.y,l+E*y*_.z))))}for(let v=0;v<s;v++){let[c,p]=[h[v],h[v+1]],f=6440757,l=.62+.4*v/s,_=(y,E,x,S,g)=>e.face(e.point(y,f,g),e.point(E,f,g),e.point(x,f,g),e.point(S,f,g));_(c[0][0],c[0][1],p[0][0],p[0][1],1.25-l*.5),_(c[1][1],c[1][0],p[1][1],p[1][0],l),_(c[0][1],c[1][1],p[0][1],p[1][1],.88),_(c[1][0],c[0][0],p[1][0],p[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Ix={get value(){let e=Math.abs(ln.value-.5);return e<.12?1:e>.2?0:(.2-e)/.08}},qx=`
varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown;
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${A1}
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
`,Gx="-.04, .58",Ux=".85",$x=".34",Vx=".6",rm=".34",jx=1,Kx=25*5e-4,Xx=`
uniform float uWashNight, uWashGold, uWashDeep;

vec3 wHeld() { return wIs(2.) ? vec3(.040, .430, .92) : wIs(3.) ? vec3(.030, .570, .70) : wIs(4.) ? vec3(.025, .545, .50) : wIs(5.) ? vec3(.074, 1.115, 1.08) : wIs(6.) ? vec3(.030, .370, .90) : wIs(7.) ? vec3(.030, .630, .74) : vec3(.055, .285, .90); }
float wWide() { return wIs(2.) ? .47 : wIs(3.) ? .62 : wIs(4.) ? .57 : wIs(5.) ? 1.18 : wIs(6.) ? .40 : wIs(7.) ? .66 : .415; }
vec3 washingLight(vec3 col, vec3 n, vec3 look, vec3 sun, float lit) {
  if (vCloth.w > 1.5) lit = mix(lit, 1., uWashNight);

  float face = vSewn.w > .5 ? 1. : -1.; n = normalize(n);
  if (vCloth.w > 1.5) { vec3 T = vAcross - n * dot(n, vAcross); T *= inversesqrt(max(dot(T, T), 1e-8)); vec3 B = vDown - n * dot(n, vDown) - T * dot(T, vDown); B *= inversesqrt(max(dot(B, B), 1e-8));
    n = normalize(n + face * ${1.27*jx} * (vFold.x * T + vFold.y * B)); }
  float f = smoothstep(-.12, .8, dot(n, sun)) * lit; if (vCloth.w < 1.5) return col * (.80 + .28 * f) * mix(.86, 1., smoothstep(0., .85, f));
  vec2 p = vCloth.xy; vec3 along = vec3(.97815, 0., .20791); if (!gl_FrontFacing) n = -n; float px = length(fwidth(p)), dyed = wIs(2.) || wIs(6.) ? 1. : 0., facing = dot(n, sun), side = sign(dot(sun, along));


  float own = vCloth.w; vec3 held = wHeld(); float h = held.z, hem = vSewn.x; vec3 toEye = n; if (dot(toEye, look) > 0.) toEye = -toEye;
  float turn = dot(toEye, along) * side, plane = smoothstep(-.4, .4, turn), fa = dot(toEye, sun);
  float shade = (1. - smoothstep(${Gx}, fa)) * ${Ux}, deep = (1. - smoothstep(-.16, .34, fa)) * smoothstep(-.70, -.10, fa) * ${$x};

  float stood = vFold.z * face * ${(127*Kx).toFixed(4)}, hollow = smoothstep(.06, .62, -stood), crest = smoothstep(.05, .40, stood); shade = max(shade, hollow * ${rm} * mix(1., .38, dyed) * (own < 2.5 || own > 7.5 ? .35 : 1.));
  vec3 high = mix(vec3(1.205, 1.160, 1.095), vec3(1.15, 1.14, 1.08), dyed), low = mix(vec3(.605, .630, .880), vec3(.72, .63, .60), dyed), core = mix(vec3(.330, .320, .495), vec3(.50, .40, .42), dyed);

  float moonward = 1. - smoothstep(.0, .055, side > 0. ? wWide() - p.x : p.x); vec3 moon = mix(vec3(1.62, .93, .84), wIs(6.) ? vec3(1.62, 1.00, 1.02) : vec3(1.22, .84, 1.60), dyed); moon *= mix(vec3(1. + .20 * moonward), vec3(.43, .57, .88) * (1. + .70 * moonward), uWashNight * uWashDeep);
  high = mix(high, moon, uWashNight); low = mix(low, moon * vec3(.70, .76, .86), uWashNight); core = mix(core, moon * vec3(.43, .50, .62), uWashNight);
  vec3 c = col * mix(mix(high, low, shade * mix(1., .9, dyed)), core, deep);
  c *= mix(vec3(.80, .84, .96), vec3(1.), lit) * (1. + .07 * crest * ${rm});

  if (own > 3.5 && own < 5.5) { float W = wWide(), wob = .0035 * sin(p.y * 23. + own) + .0015 * sin(p.y * 71. + 2. * own), dx = p.x - .5 * W + wob, dq = min(abs(p.x - .25 * W - wob), abs(p.x - .75 * W + wob)), dy = p.y - .5 * h + .0035 * sin(p.x * 19. + own) + .0015 * sin(p.x * 67.), wpx = max(.0030, px * 1.4);
    float alongY = .35 + .65 * smoothstep(.25, .75, wNoise(vec2(p.y * 9., own))), alongX = .35 + .65 * smoothstep(.25, .75, wNoise(vec2(p.x * 9., own + 3.)));
    float fold = (exp(-pow(dx / wpx, 2.)) + (own > 4.5 ? .55 * exp(-pow(dq / wpx, 2.)) : 0.)) * alongY + .75 * exp(-pow(dy / wpx, 2.)) * alongX, lip = exp(-pow((dx - 2.2 * wpx * side) / (1.4 * wpx), 2.)) + .75 * exp(-pow((dy + 2.2 * wpx) / (1.4 * wpx), 2.));
    float far_ = 1. - smoothstep(.0015, .0045, px); c = mix(c, min(c, vec3(1.)) * vec3(.88, .88, .92), min(1., .50 * fold * far_)); c *= 1. + .05 * lip * far_ * (1. - shade); }

  for (int k = 0; k < 2; k++) { float lean = k == 0 ? 1. : -1.; vec2 d = p - vec2(k == 0 ? held.x : held.y, .036); float r = length(d);
    if (r < .10) { float a = atan(d.x * lean, max(d.y, 1e-4)), w = max(.05, px / max(r, .01)), drag = exp(-pow((a - .50) / (w + .07), 2.)) + .55 * exp(-pow((a - .92) / (w + .06), 2.));
      float bite = .55 * drag * smoothstep(.003, .012, r) * (1. - smoothstep(.03, .10, r)) * (1. - .4 * dyed) + .9 * (1. - smoothstep(.003, .011, length(d * vec2(1., 1.8))));
      c = mix(c, min(c, vec3(1.)) * vec3(.80, .81, .86), min(1., bite)); } }
  float foot_ = smoothstep(.70, 1., p.y / h); c *= mix(vec3(1.), vec3(.97, 1.02, .90), foot_ * (.35 + .65 * shade) * (1. - dyed));

  float through = mix(smoothstep(.02, .62, -fa), smoothstep(-.10, 1., -fa), ${Vx}) * lit * (1. - .45 * (1. - smoothstep(.0175, .0205, hem))) * (wIs(3.) || wIs(6.) || wIs(7.) ? .72 : wIs(2.) || wIs(8.) ? .80 : 1.) * (.50 + .30 * smoothstep(.45, 1., p.y / h) + .16 * smoothstep(.10, .45, abs(n.y)));
  c *= mix(vec3(1.), mix(vec3(1.72, 1.58, 1.34), vec3(1.60, 1.66, 1.12), foot_ * .7) * mix(1., .80, shade) * mix(.80, 1., plane), through * (1. - uWashNight));

  c *= mix(vec3(1.), own < 2.5 ? vec3(.92, .90, 1.10) : dyed > .5 ? vec3(.70, .92, 1.55) : mix(vec3(.76, .80, 1.42), vec3(.80, .875, 1.42), plane), uWashGold);
  return c;
}
`;function sm(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(n,a)=>{t?.call(e,n,a),n.uniforms.uWashNight=Wt,n.uniforms.uWashGold=oi,n.uniforms.uWashDeep=Ix,n.vertexShader=`attribute vec4 aCloth, aSewn; attribute vec3 aFold, aAcross, aDown; varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown; 
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w); vFold = aFold; vAcross = aAcross; vDown = aDown;
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),n.fragmentShader=qx+Xx+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-cut",e}var{sin:Mn,cos:kn,PI:cm,min:Yx,max:Ei}=Math,Zx=(e,t,o)=>e+(t-e)*o,oa=cm*2,Xr=(e,t,o)=>{let n=Yx(1,Ei(0,(o-e)/(t-e)));return n*n*(3-2*n)},Zt={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032,jaw:-.04,pivot:.014,coil:.0036},im=(e,t,o)=>[wt.mid[0]+e*wt.along[0]+(t+wt.off)*wt.across[0],o+Ea(e),wt.mid[1]+e*wt.along[1]+(t+wt.off)*wt.across[1]],Qx=0,Jx=1,lm=2,e3=3;function t3(){let e=ni(),t=r=>{D1.forEach(([d,h,v],c)=>{e.id=c;let p=1+.05*Mn(c*5.1),f=kn(h),l=Mn(h),_=kn(v),y=Mn(v);e.shift=([b,M,z])=>{let u=b*f-z*l,L=b*l+z*f;return im(d+u,M*_-L*y,M*y+L*_+Ea(d)-Ea(d+u))};let E=Zt.head*p,x=Zt.jaw,S=b=>(b>Zt.pivot?.005-7e-4*Xr(Zt.pivot,E,b):.005-6e-4*Xr(Zt.pivot,x,b))*(b>E-.004?Math.sqrt(Ei(.3,1-((b-E+.004)/.0046)**2)):1),g=b=>{let M=wt.r+9e-4,z=Math.abs(b)<M?2*Math.sqrt(M*M-b*b):0;return Ei(b<Zt.pivot?.0012:.0016+.0024*Xr(Zt.pivot,E,b),z)},m=b=>(b>Zt.pivot?.0048-.001*Xr(Zt.pivot,E,b):.0046-8e-4*Xr(-.004,x,b))*(b<x+.003?Math.sqrt(Ei(.15,1-((x+.003-b)/.0032)**2)):1),w=r?[x,x+.003,-.024,-.012,-.0068,-.0035,0,.0035,.0068,.0128,.0152,.025,.036,E-.003,E]:[x,0,Zt.pivot,E],k=(b,M,z,u)=>{let L=b*oa+cm/8,T=kn(L),R=Mn(L),A=r?.45:1;return[M*Math.sign(T)*Math.abs(T)**A,(z+u)/2+(u-z)/2*Math.sign(R)*Math.abs(R)**A]};for(let b of[-1,1])e.net(w.length-1,r?8:4,(M,z,u,L)=>{let T=w[L],R=g(T)/2,A=r&&Math.abs(T-Zt.pivot)<.0016?9e-4*(1-Math.abs(T-Zt.pivot)/.0016):0,[D,N]=k(M,S(T),R,R+m(T)-A);e.put([D,b*N,T],M,T,Math.abs(N-R)<4e-4?Jx:Qx)});if(r){let b=Zt.coil,M=75e-5,z=4.5,u=L=>[-.0064+.0128*L,b*kn(L*z*oa),Zt.pivot+b*Mn(L*z*oa)];e.net(30,3,(L,T)=>{let R=u(T),A=L*oa,D=[0,kn(T*z*oa),Mn(T*z*oa)];e.put([R[0]+M*Mn(A),R[1]+M*kn(A)*D[1],R[2]+M*kn(A)*D[2]],L,T,lm)});for(let L of[-1,1]){let T=L*(g(.024)/2+m(.024)+M*.6);e.net(1,6,(R,A)=>{let D=R*oa;e.put([L*.004+M*kn(D),T+M*Mn(D),Zx(Zt.pivot+.002,.03,A)],R,A,lm)})}}}),e.shift=d=>d,e.id=20;let i=r?140:40,s=r?9:4;e.net(i,s,(d,h)=>{let v=wt.end*(2*h-1),c=d*oa;e.put(im(v,wt.r*kn(c),wt.r*Mn(c)),d,v,e3)})};t(!0);let o=e.index.length;t(!1);let n=e.mesh("","",null,"","").geometry,a=n.index.array;return{geometry:n,near:new ye(a.slice(0,o),1),far:new ye(a.slice(o),1)}}var o3=`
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
`;function fm(e){let{geometry:t,near:o,far:n}=t3(),a=new $t({side:ct,fog:!0});t.setIndex(o),t.computeBoundingSphere(),a.name="line-pegs",e(a);let r=a.onBeforeCompile,i=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(d,h)=>{r.call(a,d,h),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+o3+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>i()+"|line-pegs";let s=new ze(t,a);return s.name="The line and its pegs",s.castShadow=!0,s.receiveShadow=!1,s.userData.keepPainted=!0,s.userData.lod={near:o,far:n,on:"near"},s}var Mi=.5,na=8;function n3(e,t,o){let[n,a,r]=t,i=Array.from({length:Math.ceil((o-a)/Mi)},()=>[]);for(let c=0;c<e.count;c++){let p=e.getY(c);if(p<=a||p>=o)continue;let f=e.getX(c),l=e.getZ(c);Math.hypot(f-n,l-r)<4&&i[Math.floor((p-a)/Mi)]?.push(f,l)}let s=[],d=n,h=r,v=1;return i.forEach((c,p)=>{for(let f=0;f<4;f++){let l=[];for(let E=0;E<c.length;E+=2)Math.hypot(c[E]-d,c[E+1]-h)<v*1.45+.08&&l.push(c[E],c[E+1]);if(l.length<16)return;let _=E=>{let x=l.filter((S,g)=>g%2===E).sort((S,g)=>S-g);return(x[Math.floor(x.length*.03)]+x[Math.floor(x.length*.97)])/2};d=_(0),h=_(1);let y=[];for(let E=0;E<l.length;E+=2)y.push(Math.hypot(l[E]-d,l[E+1]-h));v=y.sort((E,x)=>E-x)[y.length>>1]}s.push([d,a+(p+.5)*Mi,h,v])}),s}function um(e,t,o){let n=n3(e,t,o);if(n.length<4)return null;let[a,r]=[n[0],n[n.length-1]];n.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),n.push([r[0],r[1]+Mi,r[2],r[3]*.8]);let i=[],s=[];return n.forEach(([d,h,v,c],p)=>{for(let f=0;f<na;f++){let l=f/na*Math.PI*2;if(i.push(d+c*Math.cos(l),h,v+c*Math.sin(l)),!p)continue;let _=(p-1)*na+f,y=(p-1)*na+(f+1)%na;s.push(_,_+na,y,y,_+na,y+na)}}),a3("Trunk shade",i,s)}function mm(e){let t=new Xe,{geometry:o}=e;t.setAttribute("position",o.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=o.boundingSphere;let n=dm("Laundry shade",t);return n.userData.shadowDynamic=n.userData.dynamic=!0,n}function a3(e,t,o){let n=new Xe;n.setAttribute("position",new ht(t,3)),n.setIndex(o);let a=dm(e,n);return a.userData.shadowStatic=!0,a}function dm(e,t){let o=new ze(t,new $t({colorWrite:!1,depthWrite:!1,side:ct}));return o.name=e,o.castShadow=!0,o.layers.set(ai),o}function hm(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var pm=`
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
`;var vm=`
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
`;var ft={x:7.56,r:.038,hopper:{top:3.985,h:.215,w:.27},foot:1.428},xm=[ft.hopper.top-ft.hopper.h-.045,ft.hopper.top-ft.hopper.h-.045-1.83],vt=e=>e.toFixed(4),gm=`
  if(wallId==1.&&abs(along-${vt(ft.x)})<.40&&h<${vt(ft.hopper.top+.05)}){
    float dx=along-${vt(ft.x)}, ax=abs(dx), soft_=max(.004,1.2*fwidth(along));

    W*=1.-.22*(1.-smoothstep(${vt(ft.r)},${vt(ft.r+.05)},ax))*step(${vt(ft.foot)},h)*step(h,${vt(ft.hopper.top-ft.hopper.h)});

    float below=${vt(ft.hopper.top-ft.hopper.h)}-h, tongue=.15+.06*hwNoise(vec2(along*19.,1.3))-.06*below, run=step(0.,below)*(1.-smoothstep(.25+.85*hwNoise(vec2(along*11.,7.)),1.35,below));
    float wet=run*(1.-smoothstep(tongue-soft_,tongue+soft_,ax))*(.55+.45*hwNoise(vec2(along*31.,h*2.)));
    W*=mix(vec3(1.),vec3(.56,.55,.50),wet*.85); W*=mix(vec3(1.),vec3(.70,.52,.38),wet*(1.-smoothstep(.0,.05,ax))*.65);

${xm.map((e,t)=>`    { float y_=${vt(e)}, dn=y_+.040-h;
${[-1,1].map(o=>`      { float sx=${vt(o*(ft.r+.03))}+.003*sin(h*31.), len=${vt(.28+.36*((t*2+(o+1)/2)*.37%1))}, w_=.004+.006*smoothstep(.0,.25,dn);
        W*=mix(vec3(1.),vec3(.55,.36,.24),.85*step(0.,dn)*(1.-smoothstep(.0,len,dn))*(1.-smoothstep(w_-soft_*.5,w_+soft_*.5,abs(dx-sx)))); }`).join(`
`)}
      float fan=step(0.,y_-h)*(1.-smoothstep(.0,.55,y_-h))*(1.-smoothstep(${vt(ft.r*.5)},${vt(ft.r+.02)},ax-.02*(y_-h)))*(.4+.6*hwNoise(vec2(along*40.,h*3.)));
      W*=mix(vec3(1.),vec3(.70,.60,.50),fan*.55); }`).join(`
`)}
  }
`,wm=`
      if(behind>.5&&abs(vPlasterLocal.x-${vt(ft.x)})<.40&&vPlasterLocal.z<${vt(ft.hopper.top+.05)}){
        float along=vPlasterLocal.x, h=vPlasterLocal.z, ax=abs(along-${vt(ft.x)}); vec3 rw_=vec3(1.); float sun_=smoothstep(.15,.6,light);
        vec3 rust_=mix(vec3(.62,.60,.78),vec3(.74,.54,.40),sun_), damp_=mix(vec3(.66,.69,.82),vec3(.70,.69,.58),sun_);
${xm.map(e=>`        { float dn=${vt(e+.04)}-h;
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
`;var r3=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},zn=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Ma=16,Qt={rect:{value:Array.from({length:Ma},()=>new at(0,0,-1,-1))},no:{value:new Float32Array(Ma)},span:{value:Array.from({length:4},()=>new ke(0,0))},kind:{value:new Float32Array(Ma)},n:0},Yr=[];function ym(e,t=!1,o=-3.52,n=1.47){if(Qt.n>=Ma)return;let a=e.max.x-e.min.x,r=e.max.z-e.min.z,i={rect:null,wall:0,kind:t?1:0,no:Qt.n++};r<a?(i.rect=[e.min.x,e.min.y,e.max.x,e.max.y],i.wall=e.min.z>o?0:1):(i.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],i.wall=e.min.x<n?2:3),Yr.push(i),Yr.sort((s,d)=>s.wall-d.wall||s.no-d.no),Yr.forEach((s,d)=>{Qt.rect.value[d].fromArray(s.rect),Qt.kind.value[d]=s.kind,Qt.no.value[d]=s.no}),Qt.span.value.forEach((s,d)=>s.set(Yr.filter(h=>h.wall<d).length,Yr.filter(h=>h.wall<=d).length))}var bm=`uniform vec4 uHwOpen[${Ma}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Ma}], uHwOpenKind[${Ma}];
${Zn}`,_m=`{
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
    float reach=mix(1.1,.65,gable*(1.-meld));${Zn?`
    { float dm_=dmMask(q); eaveH=mix(eaveH,dmLine(q.x)-.11,dm_); gTop=mix(gTop,${r3(Qs.eave)},dm_); reach=mix(reach,.42,dm_); }      // (the loft's dormer: its face and cheeks under its own boards, a short overhang)`:""}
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
${gm}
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
}`,Sm=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  washed_=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile); outgoingLight*=washed_;
  #endif
}`,Em=`{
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
}`,Mm=`{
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
}`;var Zr={sun:{value:null},live:{value:0}},s3="vec3(.765,0.,.644)",sr=Ur.front,km=.744,yt=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},zm={day:[-.86,-1.42],low:[1.15,-.52]},Io={rafter:-6.91+(Fo[0].x[0]+Fo[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},x0=`${Zn}

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }


float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${yt(sr.x)},${yt(sr.y+.457)}), tip=top+lean*${yt(sr.z-km)}, q=p-vec2(${yt(sr.x)},${yt(sr.y)})-lean*${yt(sr.z-km)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;


  float e_=length(vec2(q.x/.105,(q.y-.165)/.215)), s=.30*(1.-smoothstep(.30,1.40,e_+.6*soft));
  vec2 d=tip-top; float t_=clamp(dot(p-top,d)/dot(d,d),0.,1.), along_=soft+.026*t_, rod=length(p-top-d*t_)-.0055;
  return max(s,.12*(1.-.6*t_)*smoothstep(along_,-along_,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${zm.day.map(yt)}),vec2(${zm.low.map(yt)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${yt(Io.lip)}?-1.:p.y-(${yt(Io.tiles)}-${yt(Io.lip)}*down)+.020*abs(sin((p.x-lean.x*${yt(Io.lip)})*14.6));
  float t=(${yt(Io.under)}-p.y)/down; if(t>past&&t<${yt(Io.out)}+.02){ float x=(p.x-lean.x*t-${yt(Io.rafter)})/${yt(Io.bay)}; in_=max(in_,min(${yt(Io.half)}-abs(fract(x+.5)-.5)*${yt(Io.bay)},(${yt(Io.out)}-t)*down)); }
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
  float in_=wall<1.5?p.y-(4.36-.34*down)+.020*abs(sin((p.x-lean.x*.34)*14.6)):p.y-(8.12-.812*abs(p.x-lean.x*.38-3.52)-.38*down)+.010*abs(sin(p.x*11.));${Zn?`
  if(wall<1.5&&p.y>4.2){ float dx_=p.x-lean.x*.14; if(dmMask(vec2(dx_,${yt(-Qs.face)}))>.5) in_=p.y-(dmLine(dx_)-.11-.14*down); }      // (the loft's dormer: its own barge boards' line over its face)`:""}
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
`;function ir(e,t=.744,o="1.",n="vCastAt",a=!1){let r=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(s,d)=>{r.call(e,s,d),Object.assign(s.uniforms,{uCastSun:Zr.sun,uCastLive:Zr.live,uCastLow:Jn,uCastNone:Wt,...s.uniforms.uHwOpen?{}:{uHwOpen:Qt.rect,uHwOpenSpan:Qt.span,uHwOpenKind:Qt.kind}}),s.vertexShader=`varying vec3 vCastAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),s.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(s.fragmentShader)?"":zn)+x0+s.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${yt(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${s3},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${o};
        if(sun_>.02) outgoingLight*=castTone(castShade(${n}.xy,${n}.z-${yt(t)},px_,uCastLow)*sun_,${n}.y); }${a?`

        float wl_=abs(way_.x)>.7?(vCastAt.x<1.47?2.:3.):(vCastAt.z<-3.52&&abs(way_.z)>.7?1.:0.);
        if(wl_>.5){ vec3 nn_=wl_<1.5?vec3(0.,0.,-1.):vec3(wl_>2.5?1.:-1.,0.,0.), aa_=wl_<1.5?vec3(1.,0.,0.):vec3(0.,0.,-1.); float ff_=wl_<1.5?7.782:(wl_>2.5?7.916:4.984);
          vec3 s_=normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive)), sl_=vec3(.6436*s_.x-.7654*s_.z,s_.y,.7654*s_.x+.6436*s_.z); float so_=dot(sl_,nn_), d_=ff_-dot(vCastAt,nn_);
          if(so_>.05&&d_>.02&&d_<.40){ vec2 q_=vec2(dot(vCastAt,aa_),vCastAt.y)+vec2(dot(sl_,aa_),sl_.y)*d_/so_, here_=vec2(dot(vCastAt,aa_),vCastAt.y); vec2 own_=uHwOpenSpan[int(wl_+.5)]; float in_=-1.;
            for(int i=int(own_.x+.5);i<int(own_.y+.5);i++){ vec4 r=uHwOpen[i]; vec2 off=abs(here_-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>.05) continue; in_=max(max(r.x-q_.x,q_.x-r.z),max(r.y-q_.y,q_.y-r.w)); }
            float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), soft_=max(.0022,.62*px_)+.030*smoothstep(.02,.10,d_);
            outgoingLight*=castTone(smoothstep(-soft_,soft_,in_)*.58*smoothstep(.05,.25,so_)*(1.-uCastNone)*${o},vCastAt.y); } }`:""} }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>i()+(a?"-cast-sides":"-cast"),e}var Ct=`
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
`;var ra={tile:{value:null},on:{value:0},dusk:Wt,hour:ln,day:ti},i3=`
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
`;async function Tm(e,t){let o=Gr(e,i3,t,"bark");await e.compileAsync(o.scene,o.camera),ra.tile.value=o.paint(!0,t<1024?2:8).texture,ra.on.value=1}var lr={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},cr=e=>e.toFixed(2),Am=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${cr(lr.wide[0])}, ${cr(lr.wide[1])}, smoothstep(${cr(lr.from[0])}, ${cr(lr.from[1])}, meets));
  return smoothstep(${lr.behind.map(cr)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${lr.to.map(cr)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,Rm=`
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
`,g0={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},Lm={far:[.4,.34,.42],near:[.66,.5,.57]},un=e=>e.toFixed(3),Ln=e=>`vec3(${e.map(t=>t.toFixed(3))})`,fr=e=>`mix(${Ln(g0.dusk[e])}, ${Ln(g0.night[e])}, night)`,ur={toward:2.92,half:.8,near:3.22},Dm=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${un(ur.toward)}) > ${un(ur.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${un(ur.near)}, ${un(ur.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${g0.side.map(un)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${fr("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${fr("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${fr("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${un(Math.cos(ur.toward))}, ${un(Math.sin(ur.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${Ln(Lm.far)}, ${Ln(Lm.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float ro = max(smoothstep(.46, .95, r) * (1. - smoothstep(1.5, 2.5, p.y)), own), turn_ = .21 * (1. - night), over = abs(mix(dot(vec3(R.x, 0., R.y), look), dot(n, look), ro)), skin_ = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), ro);
  float in_ = max(max(mix(.30, .11, ro) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, ro) * over * one / max(fwidth(over), 1e-5)), .11 * (1. - sqrt(max(0., 1. - skin_ * skin_))) + .5 * step(.55, skin_)), dab = mossNoise(vec3(q.x * 1.5, q.y * 2.6, q.z * 1.5) + 77.) + .10 * (s.g - .5) + .08 * (s.r - .5);
  float wide = mix(.042, .030, ro) * smoothstep(.28, .74, dab) * (.7 + .6 * s.g) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - .45 * smoothstep(.15, .45, s.b));
  c = mix(c, ${fr("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= .66 * (1. - night);
  barkEdge = mix(${fr("quiet")}, ${fr("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,aa={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},Nm=`
float barkLowSun() { return smoothstep(${aa.from.map(un)}, uBarkHour) * (1. - smoothstep(${aa.to.map(un)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${aa.side.map(un)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), shut = 1. - smoothstep(-.05, .05, seen - .5 + .34 * (long_ - .5) + .30 * (s.r - .5) + .12 * (s.g - .5)), dark = max(shut, 1. - smoothstep(.42 - w, .42 + w, lie)), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${Ln(aa.middle)}, ${Ln(aa.gold)}, lit), ${Ln(aa.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${Ln(aa.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${Ln(aa.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var Qr={tile:{value:null},on:{value:0}},l3=`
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
`,c3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Bm(e,t){let o=Gr(e,l3,t,"coat-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),a=Gr(e,c3,t,"trowel",n.texture);await e.compileAsync(a.scene,a.camera),Qr.tile.value=a.paint().texture,n.dispose(),Qr.on.value=1}function Hm(e,t,o=0){let n=new Int32Array(t*t),a=n.length,r=0,i=0,s=0;for(;s<a;){for(;i<24;)r|=(e[o++]|0)<<24-i,i+=8;let d=r>>>28,h=s+16<a?s+16:a;for(r<<=4,i-=4;s<h;s++){let v=0,c;for(;i<24;)r|=(e[o++]|0)<<24-i,i+=8;for(;(c=Math.clz32(~r))>=i;)for(v+=i,r=i=0;i<24;)r|=(e[o++]|0)<<24-i,i+=8;for(v+=c,r=r<<c<<1,i-=c+1;i<24;)r|=(e[o++]|0)<<24-i,i+=8;let p=d?v<<d|r>>>32-d:v;r<<=d,i-=d;let f=s%t;n[s]=(p&1?-(p+1>>1):p>>1)+(s<t?f?n[s-1]:0:f?n[s-1]+n[s-t]-n[s-t-1]:n[s-t])}}return n}function Wm(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),n=new Uint8Array(e,4+t),a=Hm(n,o.island.N),r=Hm(n,o.ground.N,o.island.bytes),i=({N:s,x0:d,z0:h,cw:v,ch:c},p)=>{let f=new Float32Array(a.length);for(let l=0;l<f.length;l++)f[l]=(a[l]+(p?p[l]:0))/o.scale;return{N:s,x0:d,z0:h,cw:v,ch:c,h:f}};return{island:i(o.island),ground:i(o.ground,r),profile:o.profile}}function Pm(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!f3(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function f3(e,t){return t.every((o,n)=>{let a=t[(n+1)%t.length];return(a[0]-o[0])*(e[1]-o[1])-(a[1]-o[1])*(e[0]-o[0])>=-1e-7})}var Om=`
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
`;var Fm=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function Cm(e){let t=new Uint8Array(e),o=new DataView(e),n=A=>o.getUint32(A,!0),a=n(48),r=n(64);if(n(12)||n(44)!==1||t[a+12]!==163||o.getUint16(a+10,!0)!==40||n(32)>1||n(36)!==1)throw new Error("not an opaque ETC1S picture");let i=n(20),s=n(24),d=n(40),h=0,v=0,c=0,p=0,f=(A,D)=>{h=A,v=A+D,c=p=0},l=A=>{for(;p<A;)c|=(h<v?t[h++]:0)<<p,p+=8;let D=c&(1<<A)-1;return c>>>=A,p-=A,D},_=A=>{for(;p<16;)c|=(h<v?t[h++]:0)<<p,p+=8;let D=A.of[c&A.mask],N=D>>>16;return c>>>=N,p-=N,D&65535},y=A=>{let D=0,N=0,O;do O=l(A+1),D|=(O&(1<<A)-1)<<N,N+=A;while(O>>A);return D},E=A=>{let D=Math.max(1,...A),N=new Uint32Array(1<<D),O=new Uint32Array(18),H=new Uint32Array(18);for(let P of A)P&&O[P]++;for(let P=1;P<17;P++)H[P+1]=H[P]+O[P]<<1;return A.forEach((P,F)=>{if(!P)return;let G=H[P]++,U=0;for(let $=0;$<P;$++)U=U<<1|G&1,G>>=1;for(;U<N.length;U+=1<<P)N[U]=P<<16|F}),{of:N,mask:N.length-1}},x=()=>{let A=l(14);if(!A)return null;let D=new Array(21).fill(0),N=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],O=l(5);for(let F=0;F<O;F++)D[N[F]]=l(3);let H=E(D),P=new Array(A).fill(0);for(let F=0;F<A;){let G=_(H);if(G<17)P[F++]=G;else if(G===17)F+=l(3)+3;else if(G===18)F+=l(7)+11;else{let U=G===19?l(2)+3:l(7)+7,$=P[F-1];for(;U-- >0;)P[F++]=$}}return E(P)},S=o.getUint16(r,!0),g=o.getUint16(r+2,!0),m=[n(r+4),n(r+8),n(r+12)],w=r+20+20*d,k=new Uint32Array(S),b=new Uint32Array(g);f(w,m[0]);{let A=[x(),x(),x()],D=x(),N=l(1),O=[16,16,16],H=0;for(let P=0;P<S;P++){H=H+_(D)&7;for(let F=0;F<(N?1:3);F++)O[F]=O[F]+_(A[O[F]<=9?0:O[F]<=21?1:2])&31;N&&(O[1]=O[2]=O[0]),k[P]=(O[0]<<3|O[1]<<11|O[2]<<19|(H<<5|H<<2|3)<<24)>>>0}}f(w+m[0],m[1]);{if(l(2))throw new Error("a shared palette");let A=l(1),D=A?null:x(),N=[0,0,0,0],O=[3,2,0,1];for(let H=0;H<g;H++){let P=0;for(let F=0;F<4;F++){let G=N[F]=A||!H?l(8):_(D)^N[F];for(let U=0;U<4;U++){let $=O[G>>2*U&3],W=4*U+F,B=W&7,I=W>>3;P|=($&1)<<8*(3-I)+B|$>>1<<8*(1-I)+B}}b[H]=P>>>0}}f(w+m[0]+m[1],m[2]);let M=x(),z=x(),u=x(),L=x(),T=l(13),R=[];for(let A=0;A<d;A++){let D=Math.max(1,i>>A),N=Math.max(1,s>>A),O=D+3>>2,H=N+3>>2,P=new Uint32Array(2*O*H),F=new Uint32Array(T),G=r+20+20*A,U=T>>1,$=0,W=0,B=0,I=0,Z=0,ae=new Uint16Array(O),ee=new Uint8Array(O+1);f(n(80+24*A)+n(G+4),n(G+8));for(let te=0,j=0;te<H;te++){let J=0;for(let re=0;re<O;re++){re&1||(te&1?W=ee[re]:(I?(I--,W=B):(W=_(M),W===256?(I=y(4)+2,W=B):B=W),ee[re]=W>>4));let Q=W&3,ne=ae[re];W>>=2,Q===1?Z=ne:Q===2?Z=J:Q===3&&(Z+=_(z),Z>=S&&(Z-=S)),J=ne,ae[re]=Z;let oe;if($)$--,oe=g;else if(oe=_(u),oe===g+T){let Y=_(L);$=(Y===63?y(7):Y)+2,oe=g}if(oe>=g){let Y=oe-g;oe=F[Y],Y&&(F[Y]=F[Y>>1],F[Y>>1]=oe)}else F[U++]=oe,U===T&&(U=T>>1);P[j++]=k[Z],P[j++]=b[oe]}}R.push({data:new Uint8Array(P.buffer),width:D,height:N})}return{width:i,height:s,levels:R,srgb:t[a+13]===1&&t[a+14]===2}}var ki=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#a(t){return this.#n?new Promise(o=>o(Cm(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${Cm.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:o})=>{let[n,a]=this.#o.shift();o.wrong?a(new Error(o.wrong)):n(o)},this.#e.onerror=o=>{for(let[,n]of this.#o.splice(0))n(new Error(o.message||"the pictures' worker stopped"))}),new Promise((o,n)=>{this.#o.push([o,n]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:o,height:n,levels:a,srgb:r}=await this.#a(t),i=new n1(a,o,n,$f,an);return i.minFilter=a.length>1?ja:io,i.magFilter=io,i.generateMipmaps=!1,i.needsUpdate=!0,i.colorSpace=r?Bo:Vf,i}load(t,o,n,a){fetch(t).then(r=>{if(!r.ok)throw new Error(t+" "+r.status);return r.arrayBuffer()}).then(r=>this._createTexture(r)).then(r=>o?.(r)).catch(r=>a?.(r))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var u3="6a7fc1c8",Jr=null;function Im(e="./life/",t=u3){return Jr||(typeof document>"u"?Jr=Promise.resolve(null):(Jr=(async()=>{let{MeshoptDecoder:o}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the small life's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the small life's reader")).MeshoptDecoder,a=await Re(()=>fetch(e+"small.bin?v="+t).then(r=>{if(!r.ok)throw new Error("small.bin "+r.status);return r.arrayBuffer()}),"the small life");return await n.ready,Ya(n,a)})().catch(o=>(console.warn("the small life stays as it was drawn:",o),null)),Jr))}var{sin:Mo,cos:An,PI:Tn,min:go,max:xo,hypot:w0,abs:y0,sqrt:m3}=Math,Li=2*Tn,zi=(e,t,o)=>e+(t-e)*o,d3=.4,h3=.02,p3=1.15,v3=new Le;var Rn=7,qm=[.9,1.02,1.08,1.04,.92,.66],b0=.088,Gm={full:[0,3,1,4,0,2,5,Rn,Rn],light:[0,3,1,4,2,Rn,Rn]},x3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],g3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],w3=(e,t)=>{let o=e.length-1,n=go(o-1e-6,xo(0,t*o)),a=Math.floor(n),r=n-a,i=s=>e[xo(0,go(o,s))];return[0,1].map(s=>{let d=i(a-1)[s],h=i(a)[s],v=i(a+1)[s],c=i(a+2)[s];return .5*(2*h+(v-d)*r+(2*d-5*h+4*v-c)*r*r+(3*h-d-3*v+c)*r*r*r)})};function Um(e,t,o){let n=w3(t?g3:x3,o),a=(s,d)=>xo(0,1-y0(o-s)/d),r=xo(0,go(1,(n[0]-.35)/.3)),i=1;return e===1&&(i+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(i+=r*(t?-.024*An(o*Li*12)+(e===2?0:.1*a(.5,.06)):-.018*An(o*Li*12)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(i-=t?.05:.03*a(.4,.2)),[n[0]*i,n[1]*i]}var es={fly:[.0022,.003],dragon:[.0034,.0078]},_0=4;function $m(e,t=null){let o={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[],ghost:[]},a=(h,v,c,p,f)=>(h.pos.push(...v),h.nor.push(...c),h.part.push(...p),h.ink.push(...f),h.pos.length/3-1),r=(h,v,c,p,f,l=1)=>{let{pos:_,made:y,index:E}=v,x=_.length/3,S=new Float32Array(x*3),g=h.pos.length/3,m=w=>[_[w*3],_[w*3+1],_[w*3+2]];for(let w=0;w<E.length;w+=3){let[k,b,M]=[0,1,2].map(D=>E[w+D]),z=m(k),u=m(b),L=m(M),T=[0,1,2].map(D=>u[D]-z[D]),R=[0,1,2].map(D=>L[D]-z[D]),A=[T[1]*R[2]-T[2]*R[1],T[2]*R[0]-T[0]*R[2],T[0]*R[1]-T[1]*R[0]];for(let D of[k,b,M])for(let N=0;N<3;N++)S[D*3+N]+=A[N]}for(let w=0;w<x;w++){let[k,b,M]=[0,1,2].map(A=>S[w*3+A]*l),z=w0(k,b,M)||1,[u,L]=f(y[w*3],y[w*3+1],y[w*3+2]),[T,R]=c(m(w),[k/z,b/z,M/z]);a(h,T,R,p(u,y[w*3],y[w*3+1]),L)}for(let w of E)h.index.push(g+w)},i=({pos:h,index:v})=>{let c=0;for(let p=0;p<v.length;p+=3){let[f,l,_]=[0,1,2].map(y=>v[p+y]*3);c+=(h[l+2]-h[f+2])*(h[_]-h[f])-(h[l]-h[f])*(h[_+2]-h[f+2])}return c<0?-1:1};e.forEach((h,v)=>{let c=(l,_,y=0)=>l.forEach(([E,x,S,g,m],w)=>{let k=l[xo(0,w-1)],b=l[go(l.length-1,w+1)],M=-(b[1]-k[1])/(y0(b[0]-k[0])+1e-6);for(let z=0;z<_;z++){let u=z/_*Li,L=w0(1,M),T=a(o,[x*An(u),g+S*Mo(u),E],[An(u)/L,Mo(u)/L,M/L],[v,0,y,h],y?[m,Mo(u),An(u)]:m);if(w){let R=T-_,A=T-z+(z+1)%_;o.index.push(R,A-_,T,A-_,A,T)}}}),p=([l,_,y],[E,x,S],g,m,w,k=0)=>{let b=o.pos.length/3;for(let M=0;M<=m;M++)for(let z=0;z<g;z++){let u=Tn*M/m,L=z/g*Li,T=[Mo(u)*An(L),An(u),Mo(u)*Mo(L)];if(a(o,[l+E*T[0],_+x*T[1],y+S*T[2]],[T[0]/E,T[1]/x,T[2]/S].map((R,A,D)=>R/w0(...D)),[v,0,k,h],w),M){let R=b+M*g+z,A=b+M*g+(z+1)%g;M>1&&o.index.push(R-g,A-g,R),M<m&&o.index.push(A-g,A,R)}}},f=(l,_,y)=>l.forEach((E,x)=>{let S=_*(1-.45*x/(l.length-1)),g=a(o,[E[0]-S,E[1],E[2]],[0,1,0],[v,0,0,h],y);a(o,[E[0]+S,E[1]+S,E[2]],[0,1,0],[v,0,0,h],y),x&&o.index.push(g-2,g-1,g,g-1,g+1,g)});if(h<6){let l=b0*qm[h],_=[[.42,.4,.34],[.34,.32,.12],[.075,.05,.038],[.19,.07,.03],[.26,.13,.045],[.21,.24,.4]][h],y=_.map((m,w)=>m*.3+[.01,.008,.008][w]),E=_.map((m,w)=>m*.62+[.02,.014,.008][w]),x=qm[h],S=m=>m.map(w=>w*x),g=[[-.0282,4e-4,4e-4,4e-4,y],[-.0274,.0022,.0021,5e-4,y],[-.025,.0029,.0028,6e-4,_],[-.0226,.0024,.0024,6e-4,y],[-.0206,.0036,.0037,8e-4,_],[-.0165,.0055,.0058,.001,_],[-.011,.0062,.0065,.001,_],[-.0055,.0055,.0056,6e-4,_],[-.0016,.0037,.0037,2e-4,y]];for(let m=0;m<6;m++){let w=.0012+m*.0052,k=[.0039,.0043,.0043,.0039,.0031,.0018][m],b=-42e-5*m*(1+.12*m);g.push([w,k*.9,k*.88,b,y],[w+.0024,k,k,b-1e-4,E])}if(g.push([.0318,3e-4,3e-4,-.0046,y]),t){let m=[.1,.075,.055],w=[.03,.022,.018];r(o,t[h>=2&&h<=4?"fly4":"fly6"],(k,b)=>[S(k),b],k=>[v,0,k,h],(k,b,M)=>M<.5?[0,_]:M<2.5?[0,y.map((z,u)=>zi(z,E[u],go(1,xo(0,M-1))))]:M<3.5?[1,w]:[0,M>5.5?m.map(z=>z*.7):m])}else c(g.map(([m,w,k,b,M])=>[m*x,w*x,k*x,b*x,M]),7);for(let m of[-1,1]){if(t)break;p(S([m*.0023,.0011,-.0262]),S([.0013,.0017,.0017]),6,4,[.03,.022,.018],1),f([[m*.001,.0024,-.0268],[m*.0052,.0062,-.035],[m*.0092,.0088,-.0425],[m*.0118,.0096,-.048]].map(S),62e-5*x,[.1,.075,.055]),p(S([m*.0122,.0097,-.0492]),S([.001,.001,.0024]),5,3,[.16,.1,.05]);for(let w of[-.017,-.011,-.006])f([[m*.003,-.003,w],[m*.0088,-.0052,w-.002],[m*.0108,-.0138,w]].map(S),6e-4*x,[.1,.075,.055])}for(let m=0;m<28;m++){let w=-.5+m*.618%1*(Tn+1),k=-.0215+.0185*(m*.382%1),b=.0052+.001*Mo((k+.0215)/.0185*Tn),M=[An(w),Mo(w),0],z=[M[0]*b*.92,.001+M[1]*b*.95,k],u=.0013+4e-4*(m%3),L=_.map(R=>R*(.75+.16*(m%5))),T=[[-M[1]*u,M[0]*u,0],[M[1]*u,-M[0]*u,0],[M[0]*.0016,M[1]*.0016,.0046]].map(R=>a(o,S(z.map((A,D)=>A+R[D])),M,[v,0,0,h],L));o.index.push(...T)}{let m=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([w,k])=>(n.ghost.push(0),a(n,[w*.088*x-.006,-.005,k*.072*x+.012],[0,1,0],[v,0,0,h],[w,k,0])));n.index.push(m[0],m[2],m[1],m[1],m[2],m[3])}for(let m of[-1,1])for(let w of[1,0]){if(t){let O=t[`wing${h}${w}`],[H,P]=es.fly,F=(w?-.0052:-.0105)*x;r(o,O,([G,U,$],[W,B,I])=>[[m*(H+G*l),P+U*l,F+$*l],[m*W,B,I]],(G,U,$)=>[v,m*(1+w),$,h],(G,U)=>[0,[...Um(h,w,G).map($=>$*U),G]],i(O));continue}let k=12,b=3,M=(w?-.0052:-.0105)*x,[z,u]=es.fly,L=[v,m*(1+w)],T=(O,H,P)=>{let F=H/P,[G,U]=Um(h,w,F).map(W=>W*O),$=.06*Mo(go(1,G)*Tn)*(1-.4*w)+(w?-.008:.01);return a(o,[m*(z+G*l),u+$*l,M-U*l],[-m*.18*An(go(1,G)*Tn),1,0],[...L,O,h],[G,U,F])},R=a(o,[m*z,u,M],[0,1,0],[...L,0,h],[0,0,0]),A=Array.from({length:k+1},(O,H)=>T(.4,H,k)),D=Array.from({length:k+1},(O,H)=>T(.74,H,k)),N=Array.from({length:k*b+1},(O,H)=>T(1,H,k*b));for(let O=0;O<k;O++){o.index.push(R,A[O],A[O+1],A[O],D[O],A[O+1],A[O+1],D[O],D[O+1]);for(let H=0;H<b;H++)o.index.push(H<2?D[O]:D[O+1],N[O*b+H],N[O*b+H+1]);o.index.push(D[O],N[O*b+2],D[O+1])}}}else{let l=[.03,.04,.026],_=[.3,.42,.08];if(t)r(o,t.dragon,(y,E)=>[y,E],(y,E,x)=>[v,0,y,h],(y,E,x)=>x<.5?[0,_]:x<1.5?[1,[.045,.2,.165]]:x<2.5?[2,[y,E,0]]:x<3.5?[3,[y,E,0]]:[0,l]);else{for(let w of[-1,1])p([w*.0034,.0012,-.0292],[.004,.0044,.0043],10,7,[.045,.2,.165],1);p([0,-.0016,-.0318],[.003,.003,.0026],7,5,_),p([0,.0036,-.0316],[.0013,.0011,.0012],5,3,_),c([[-.0252,.0016,.0016,0,0],[-.024,.0028,.003,0,.04],[-.0215,.005,.0058,-4e-4,.15],[-.017,.0064,.0078,2e-4,.35],[-.011,.0067,.0082,.001,.6],[-.0055,.0056,.0066,.0012,.82],[-.0018,.0036,.004,.001,.97],[-4e-4,.0028,.0028,8e-4,1]],12,3);let y=[.0034,.004,.0027,.0025,.0026,.0028,.0031,.0032,.0029,.0022],E=[.6,.9,1.2,1.2,1.2,1.15,1.05,.8,.7,.55],x=E.reduce((w,k)=>w+k,0),S=[],g=-8e-4,m=w=>{let k=w/.08;return 8e-4+.003*Mo(k*Tn*.8)-.0062*k*k};y.forEach((w,k)=>{let b=.08*E[k]/x,M=y[k+1]??.0016;for(let[z,u]of[[0,.84],[.12,1],[.9,1.02]]){let L=g+b*z,T=zi(w,M,xo(0,z-.1)/.9)*u;S.push([L,T,T*.92,m(L),k+go(.999,z)])}g+=b}),S.push([g,9e-4,9e-4,m(g),9.999]),c(S,8,2);for(let w of[-1,1]){f([[w*8e-4,m(g)+2e-4,g-6e-4],[w*.0022,m(g)+4e-4,g+.004],[w*.0019,m(g),g+.0078]],.001,l);for(let[k,b]of[-.0225,-.0195,-.0165].entries())f([[w*.003,-.0048,b],[w*.0062,-.0092,b-.003],[w*.0026,-.012,b-.007+.001*k]],45e-5,l)}}for(let y=0;y<_0;y++)for(let E of[-1,1])for(let x of[1,0])s(v,E,x,.066,h,y)}});function s(h,v,c,p,f,l){let[y,E]=es.dragon,x=c?-.0068:-.0142,S=m=>{let w=m3(xo(0,1-xo(0,(m-.8)/.2)**2)),k=(.0022+.0016*Mo(m*Tn)-6e-4*xo(0,1-y0(m-.47)/.05))*w,b=(c?zi(.006,.0165,go(1,m/.16)**.7)*(1-.34*xo(0,m-.22)/.78):zi(.003,.0122,go(1,m/.34)**.8)*(1-.1*xo(0,m-.5)/.5))*w;return[k,-b]},g=-1;for(let m=0;m<=10;m++){let w=1-(1-m/10)**1.35,k=(c?.05:-.075)*p*w,[b,M]=S(w),z=[b,M*.45,M].map((u,L)=>{let T=a(n,[v*(y+w*p),E+.03*p*Mo(w*Tn)-(L===1?5e-4:0),x+k-u],[L===0?.1:0,1,L===0?-.25:.12],[h,v*(1+c),w,f],[w*p,u,L===0?0:(b-u)/(b-M)]);return n.ghost.push(l),T});g>=0&&n.index.push(g,g+1,z[0],g+1,z[1],z[0],g+1,g+2,z[1],g+2,z[2],z[1]),g=z[0]}}let d=h=>{let v=new Xe;for(let[c,p,f]of[["position",3,h.pos],["normal",3,h.nor],["part",4,h.part],["ink",3,h.ink],...h.ghost?[["ghost",1,h.ghost]]:[]])v.setAttribute(c,new ht(f,p));return v.setIndex(h.index),v.boundingSphere=new Ho(new K,1e4),v};return{solid:d(o),clear:d(n)}}var Vm=e=>e.map(t=>t.toFixed(4)).join(", "),y3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform vec3 flyGive[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow;
#ifdef GHOSTS
attribute float ghost;
#endif
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 give = flyGive[k]; vec3 p = position, n = normal; vPart = part; vInk = ink; vShow = vec2(1., 0.);
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up, more = 0., swing = 0.; vec2 hinge = part.w > 5.5 ? vec2(${Vm(es.dragon)}) : vec2(${Vm(es.fly)});
    float x = abs(p.x) - hinge.x, y = p.y - hinge.y, r = x / ${(b0*1).toFixed(3)};
    #ifdef GHOSTS

      float q = ghost / ${(_0-1).toFixed(1)} * 3.14159; up = mix(.05 - .10 * hind, .13 + (.60 - .10 * hind) * cos(q) + .055 * sin(flyClock * 23. + ghost * 1.7 + hind * 2.2 + part.x), h.z); swing = .42 * (up - .13) * h.z; vShow = vec2(mix(step(ghost, .5), .30 + .34 * abs(cos(q)), h.z), h.z); more = .10 * sin(up * 2.) * h.z;
    #else

      up = h.z * (1. - .10 * hind) + give.x * .30 * hind; more = give.x * (.62 * r + .95 * clamp(p.z / ${b0.toFixed(3)} + .10, -.25, .7) * smoothstep(.05, .5, r)); swing = .10 * give.x;
    #endif
    float mean = up + .5 * more, t = sin(mean), u = cos(mean), tn = sin(up + more), un = cos(up + more), nx = n.x * side; p = vec3(side * (hinge.x + x * u - y * t), hinge.y + x * t + y * u, p.z + x * swing); n = vec3(side * (nx * un - n.y * tn), nx * tn + n.y * un, n.z);
  }
  #ifdef GHOSTS
  else if (part.w < 5.5) { vShow = vec2(give.z, 2.); h.w *= step(.01, give.z); }
  #endif
  else if (part.z > 1.5 && part.z < 2.5) { float z = max(0., p.z); p.y += give.y * z * z * 5.; n.z -= give.y * z * 10. * n.y; }
  vOwn = p; p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); if (vShow.y > 1.5) e.xyz *= 1. - .005 / length(e.xyz); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,jm=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), through = thin * smoothstep(.02, .30, -d), lit = smoothstep(-.02, .13, d), high = smoothstep(.70, .80, d); vec3 c = mix(vec3(.44, .47, .69), vec3(1.18, 1.05, .86), lit); c = mix(c, vec3(1.30, 1.20, 1.02), high * .8); return mix(c, vec3(1.22, 1.00, .66), .80 * through) * (.90 + .10 * n.y); }`,b3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,_3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${jm}
${b3}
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
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),S3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${jm}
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
}`;function Km({scene:e,phone:t=!1}){let o=t?Gm.light:Gm.full,n=o.length,a=Array.from({length:n},()=>new at),r=Array.from({length:n},()=>new at),i=Array.from({length:n},()=>new K),s=new Float64Array(n).fill(-9),d={value:0},h={value:1},{solid:v,clear:c}=$m(o),p={flyAt:{value:a},flyHow:{value:r},flyGive:{value:i},flyClock:d,flyAll:h},f=(b,M,z)=>{let u=new ze(b,new Lt({uniforms:p,vertexShader:y3(n),fragmentShader:M,side:ct,fog:!1,...z}));return u.frustumCulled=!1,u.visible=!1,u.matrixAutoUpdate=!1,e.add(u),u},l=f(v,_3,{}),_=f(c,S3,{transparent:!0,depthWrite:!1,defines:{GHOSTS:_0}}),y=Im().then(b=>{if(!b)return;let M=$m(o,b);for(let[z,u]of[[l,M.solid],[_,M.clear]])z.geometry.dispose(),z.geometry=u}),E=b=>o.flatMap((M,z)=>(b==="butterfly"?M<6:M===b)?[z]:[]);function x(b,M,z,u,L,T,R,A,D=1,N=0){let O=d.value-s[b],H=r[b],P=i[b];if(s[b]=d.value,O>.12||O<0||!(H.w>0))P.x=P.y=0;else if(O>0){let F=go(1,O*42),G=(U,$)=>xo(-$,go($,U));o[b]<6&&(P.x+=(G((H.z-A)/O*.026,.46)-P.x)*F),P.y+=(G((H.y-R)/O*.1,.4)-P.y)*go(1,O*14)}P.z=N,a[b].set(M,z,u,L),r[b].set(T,R,A,D)}let S=new Le,g=new Yt,m=new Ho,w=b=>(m.radius=d3,m.center.set(b.x,b.y,b.z),g.intersectsSphere(m)?!0:(m.center.y=2*h3-b.y,g.intersectsSphere(m)));function k(b){let M=!1,z=!1;if(h.value>0){b.updateWorldMatrix(!0,!1);let u=S.copy(b.projectionMatrix).elements;for(let L of[0,5,8,9])u[L]/=p3;g.setFromProjectionMatrix(S.multiply(v3.copy(b.matrixWorld).invert()));for(let L=0;L<n&&!(M&&z);L++)r[L].w>0&&!(M&&o[L]<Rn&&!(i[L].z>.01))&&w(a[L])&&(M=!0,z||=o[L]===Rn||i[L].z>.01)}l.visible=M,_.visible=z}return{mesh:l,wings:_,ready:y,roll:o,of:E,pose:x,at:a,how:r,give:i,clock:d,all:h,held:!1,away:b=>{r[b].w=0},look:k,show(){let b=h.value>0;l.visible=b&&r.some(M=>M.w>0),_.visible=b&&o.some((M,z)=>(M===Rn||i[z].z>.01)&&r[z].w>0)}}}var{sin:co,cos:Dn,PI:E0,min:E3,max:Zm,abs:M0,hypot:Xm,sqrt:Qm}=Math,sa=2*E0,M3=(e,t,o)=>e+(t-e)*o,Ti=[36,52],qo=.02,k0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],k3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],z3=(e,t)=>{let o=e-Ie.centre[0],n=t-Ie.centre[1];return M0(o*Ie.axis[0]+n*Ie.axis[1])<5.5&&M0(n*Ie.axis[0]-o*Ie.axis[1])<2.4},Ym=[-.72,-.17];function Jm(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[];for(let a of k0){let r=[];for(let i=0;i<9e3&&r.length<a.pads;i++){let s=o()*sa,d=a.r*Qm(o()),h=a.at[0]+Dn(s)*d*1.25,v=a.at[1]+co(s)*d,c=o()*sa,p=o(),f=e(h,v);if(f==null||f<Ym[0]||f>Ym[1]||k3.some(([_,y,E])=>Xm(h-_,v-y)<E)||z3(h,v))continue;let l=.085+.085*p**1.3;r.some(_=>Xm(_[0]-h,_[2]-v)<.98*(_[3]+l))||r.push([h,f,v,l,c,p])}n.push(...r)}return{pads:n}}function ed(e,{level:t,time:o},n=!1){let a=Jm(e).pads,r=[],i=[],s=[],d=[],h=n?16:22,v=(_,y,E)=>(r.push(..._),i.push(y[0],y[1]),s.push(...E),r.length/3-1);for(let[_,,y,E,x,S]of a){let g=S>.82?.02:.004,m=[0,.5,.86,1],w=r.length/3;m.forEach((k,b)=>{for(let M=0;M<=h;M++){let z=x+.2+(sa-.4)*M/h,u=1+.03*co(z*5+S*30)+.02*co(z*9),L=E*k*(b?u:0),T=b?1:0;v([_+Dn(z)*L*T,qo+.007+g*k**4*(1+.5*co(z*3+S*9))+.0025*k*k*co(z*4+S*20),y+co(z)*L*T],[_,y],[S*.9,(z-x)/sa,k])}});{let k=r.length/3,b=Zm(4,Math.round(sa*E/.23));for(let M=0;M<=h;M++)for(let z of[0,1]){let u=x+sa*M/h,L=E*1.03+.075*z;v([_+Dn(u)*L,qo+.012,y+co(u)*L],[_,y],[4+S*.9,M/h*b,z])}for(let M=0;M<h;M++){let z=k+M*2;d.push(z,z+2,z+1,z+1,z+2,z+3)}}for(let k=0;k<m.length-1;k++)for(let b=0;b<h;b++){let M=w+k*(h+1)+b;k&&d.push(M,M+1,M+h+1),d.push(M+1,M+h+2,M+h+1)}}let c=a.filter((_,y)=>y%4===1&&_[5]<.8);c.forEach(([_,,y,E,x,S],g)=>{let m=x+3,w=_+Dn(m)*E*1.05,k=y+co(m)*E*1.05,b=.07+.02*(S*7.3%1),M=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([u,L,T,R,A],D)=>{for(let N=0;N<u;N++){let O=x+(N+D*.37)/u*sa,H=b*L,P=M3(1.35,T,M),F=Dn(O),G=co(O),U=r.length/3;for(let $=0;$<=3;$++)for(let W=-1;W<=1;W++){let B=$/3,I=R/.024*.3*b*co(E0*E3(1,.12+B*.8))**.8*($===3?.1:1)*W,Z=H*co(P)*B+H*.22*B*B-H*.16*(1-M0(W))*co(E0*B);v([w+F*(H*Dn(P)*B+.006)-G*I,qo+.012+.004*D+Z,k+G*(H*Dn(P)*B+.006)+F*I],[_,y],[A+S*.9,W,B])}for(let $=0;$<3;$++)for(let W=0;W<2;W++){let B=U+$*3+W;d.push(B,B+1,B+3,B+1,B+4,B+3)}}}),M===1)for(let u=0;u<14;u++){let L=u*2.4,T=.004+.016*Qm(u/14),R=Dn(L),A=co(L),D=qo+.03+.014*(1-u/20),N=r.length/3;v([w+R*T*.5-A*.002,qo+.018,k+A*T*.5+R*.002],[_,y],[3,0,0]),v([w+R*T*.5+A*.002,qo+.018,k+A*T*.5-R*.002],[_,y],[3,0,0]),v([w+R*T*1.3,D,k+A*T*1.3],[_,y],[3,0,1]),d.push(N,N+1,N+2)}});let p=new Xe;p.setAttribute("position",new ht(r,3)),p.setAttribute("floats",new ht(i,2)),p.setAttribute("made",new ht(s,3)),p.setIndex(d),p.computeVertexNormals();{let _=p.attributes.normal;for(let y=0;y<_.count;y++)_.getY(y)<0&&_.setXYZ(y,-_.getX(y),-_.getY(y),-_.getZ(y))}let f=new $t({side:ct});f.name="water_lilies",f.customProgramCacheKey=()=>"water-lilies",f.onBeforeCompile=_=>{Object.assign(_.uniforms,{lilyLevel:t,lilyTime:o}),_.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+_.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${qo.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(qo-.05).toFixed(3)}, floats.y), smoothstep(${Ti[0].toFixed(1)}, ${Ti[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),_.fragmentShader=`varying vec3 vLily;
`+_.fragmentShader.replace("#include <color_fragment>",L3)};let l=new ze(p,f);return l.name="water_lilies",l.userData.pads=a.length,l.userData.flowers=c.length,p.computeBoundingSphere(),l}var S0={toward:[-.866,-.5],run:1.02};function td(e,{level:t},o=!1){let n=o?9:14,a=[],r=[],i=[];for(let[v,,c,p,f]of Jm(e).pads){let l=Zm(.03,qo-e(v,c)),_=l*S0.run;for(let[y,E,x,S,g,m]of[[-.012,-.008,1.02,1.2,0,.34],[S0.toward[0]*_,S0.toward[1]*_,.84,1.1+.35*l,l/1.33,.52*Math.exp(-l*.9)]]){let w=a.length/3,k=v+y,b=c+E,M=(z,u,L)=>{a.push(k+Dn(u)*p*z,qo+.0035,b+co(u)*p*z),r.push(g,L)};M(0,0,m);for(let[z,u]of[[x*.82,m],[x*S,0]])for(let L=0;L<n;L++)M(z,f+L/n*sa,u);for(let z=0;z<n;z++){let u=w+1+z,L=w+1+(z+1)%n;i.push(w,L,u,u,L,u+n,L,L+n,u+n)}}}let s=new Xe;s.setAttribute("position",new ht(a,3)),s.setAttribute("shade",new ht(r,2)),s.setIndex(i),s.computeBoundingSphere();let d=new Lt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ct,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${qo.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ti[0]*.7).toFixed(1)}, ${Ti[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),h=new ze(s,d);return h.name="lily_shade",h.renderOrder=2,h}var L3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else if (kind > 3.5) { float cell = floor(vLily.y), a = fract(sin(cell * 12.9 + id * 78.2) * 43758.5), b = fract(sin(cell * 39.3 + id * 11.1) * 24634.6), x = (fract(vLily.y) - .5) / mix(.22, .42, b); if (a > .36 || abs(x) > 1. || abs(vLily.z - .45 - .3 * (b - .5) + .15 * x * x) > .5 * max(.30, .8 * fwidth(vLily.z)) * (1. - x * x) || fwidth(vLily.z) > .55) discard; c = vec3(.300, .420, .440); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var mr=.02,dr={c:new K(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function od(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var ka=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function T3(e,t={},{side:o=ct,blending:n=Wf}={}){return new Lt({uniforms:{uColor:{value:new lo},uColor2:{value:new lo},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:n,fog:!1})}function nd({scene:e,camera:t,groundY:o,still:n=!1,lightTier:a=!1,wind:r=null,seed:i=Math.random()*1e9|0}){let s=od(i),d=(C,q)=>C+(q-C)*s(),h=0,v=new K,c=new K;function p(C,q,V=.7){t.getWorldDirection(v),v.y=0,v.lengthSq()<1e-6&&v.set(0,0,-1),v.normalize();let fe=Math.atan2(v.x,v.z)+(s()-.5)*V,de=d(C,q);return new K(t.position.x+Math.sin(fe)*de,0,t.position.z+Math.cos(fe)*de)}let f=Km({scene:e,phone:a}),l=f.of("butterfly").map(C=>({id:C,ph:s()*10,pos:new K,vel:new K,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,off:0,open:1,shown:!1,beat:s()*6.28,pace:[26,21,23,21,25,31][f.roll[C]],lift:0,nod:0,bank:0,up:0,glide:0,calm:d(1,4),kick:0,next:0,sink:0})),_={x:0,z:0,c:0};function y(C,q){let V=r?.();return _.c=V?tu(C,q,V.x,V.y,V.z):0,_.x=V?V.x*(.08+.42*_.c):0,_.z=V?V.y*(.08+.42*_.c):0,_}function E(C,q,V){let fe=f.roll[C.id],de=fe===1||fe>1&&fe<5;C.calm-=q,de&&C.calm<0&&V<.6&&(C.glide=d(.3,.8),C.calm=d(1.6,5)+C.glide),C.glide=Math.max(0,C.glide-q),C.glide||(C.beat+=q*C.pace*(.82+.45*V+.1*Math.sin(h*1.3+C.ph)));let Se=Math.sin(C.beat+.55*Math.sin(C.beat)),We=C.glide>0,Oe=.8+.26*Math.sin(C.beat/6.283*2.4+C.ph)*(1-V)+.2*V,Ue=We?.34+.05*Math.sin(h*9+C.ph)+.1*_.c:.66-.06*Oe+.7*Oe*Se;return C.open+=(Ue-C.open)*(We?Math.min(1,q*14):Math.min(1,q*60)),C.sink+=((We?1:0)-C.sink)*Math.min(1,q*5),C.lift=We?0:-.013*Oe*Math.sin(C.beat+.55*Math.sin(C.beat)-.5),C.nod=We?-.05:.1*Oe*Math.cos(C.beat),Se}let x=new Le,S=[],g={x0:-14,x1:38,z0:-20,z1:18},m=(C,q)=>(C-29.7)**2+(q+3.07)**2<1.9,w=m;function k(C,q,V){for(let fe=0;fe<30;fe++){let de=C?new K(C.x+d(-V,V),0,C.z+d(-V,V)):new K(d(g.x0,g.x1),0,d(g.z0,g.z1));if(!(C&&Math.hypot(de.x-C.x,de.z-C.z)<q)&&o(de.x,de.z)>.25&&!w(de.x,de.z))return de}return null}let b=!1,M=!1,z=d(15,35);function u(C){let q=l[0],V=C?new K(C.x,0,C.z):k(p(5,8,.3),0,1.5);return V?(q.pos.set(V.x,o(V.x,V.z)+q.h,V.z),q.goal=k(V,1,3),M=!0,!0):!1}let L=(C,q)=>(C[0]-q[0])**2+(C[1]-q[1])**2+(C[2]-q[2])**2,T=C=>C.stay>1e5,R=null,A=null,D=d(60,150);function N(C,q,V){return L([t.position.x,t.position.y,t.position.z],C)>V*V?!1:(O.set(C[0],C[1],C[2]).applyMatrix4(x),O.z<1&&Math.abs(O.x)<q&&Math.abs(O.y)<q)}let O=new K,H=()=>{t.updateMatrixWorld(),x.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)};function P(C,q,V){let fe=Math.hypot(V[0]-C,V[2]-q);for(let de=0;de<fe-.9;de+=.3)if(w(C+(V[0]-C)*de/fe,q+(V[2]-q)*de/fe))return!1;return!0}let F=C=>l.some(q=>q!==C&&q.pos.distanceToSquared(t.position)<64);function G(C,q){R=C,C.perch=q,C.sat=0,C.stay=d(7,14),C.fanAt=C.fanT=void 0}function U(C){let q=C.sat>0;C.perch=null,C.sat=C.stay=C.rest=0,C.off=2.5,C.lift=C.nod=0,C.beat=1.2,C.up=.9,R===C&&(R=A=null,D=h+(q?d(150,300):d(15,40)));let V=null;for(let de=0;de<12&&(V=k(C.pos,3,7),!(V&&P(V.x,V.z,[C.pos.x,0,C.pos.z])));de++);C.goal=V||k()||C.goal;let fe=Math.atan2(C.goal.z-C.pos.z,C.goal.x-C.pos.x);C.vel.set(.6*Math.cos(fe),0,.6*Math.sin(fe))}function $(){if(D=h+3,w(t.position.x,t.position.z))return;H();let C=S.filter(de=>de[3]>1&&L([t.position.x,t.position.y,t.position.z],de)>1&&N(de,.8,8)&&P(t.position.x,t.position.z,de));if(!C.length)return;let q=C[Math.floor(s()*C.length)],V=null,fe=1/0;for(let de of A?[A]:l){let Se=L([de.pos.x,0,de.pos.z],[q[0],0,q[2]]);Se<fe&&P(de.pos.x,de.pos.z,q)&&(fe=Se,V=de)}if(!V){A=null;return}A=V,fe<25?G(V,q):(V.goal=new K(q[0],0,q[2]),D=h+6)}let W=[0,1,0],B={lean:0,pitch:0};function I([C,q,V],fe){let de=Math.cos(fe),Se=Math.sin(fe);return B.lean=-Math.asin(Math.max(-1,Math.min(1,de*C-Se*V))),B.pitch=Math.atan2(Se*C+de*V,q),B}function Z(C,q,V,fe){let de=C.perch,Se=de[4]?.n||W,We=de[0]+.013*Se[0],Oe=de[1]+.013*Se[1],Ue=de[2]+.013*Se[2],gt=c.set(We-C.pos.x,0,Ue-C.pos.z),Ke=gt.length(),mo=0,ho=0,en=0;if(y(C.pos.x,C.pos.z),C.sat){C.sat+=q,C.pos.lerp(c.set(We,Oe,Ue),Math.min(1,q*5)),en=1,C.sat>C.shift&&(C.turn=C.yaw+d(-1.1,1.1),C.shift=C.sat+d(2.5,7)),ee(C,C.turn??C.yaw,q*1.6),C.sat>(C.fanAt??=C.sat+d(1.5,3.5))&&(C.fanT=C.sat,C.fanAt=C.sat+d(3,6));let zt=C.sat-(C.fanT??-9),on=zt<2.8?Math.sin(zt/2.8*Math.PI)**2:0,nn=.5+.08*Math.sin(V*.37)+.04*Math.sin(V*1.13),Gt=nn+(1.32-nn)*Math.max(on,.9*ka(.55,.95,_.c));C.open+=(Gt-C.open)*Math.min(1,q*3),(C.sat>C.stay||t.position.distanceToSquared(C.pos)<.12)&&U(C)}else{let zt=Math.min(1.1,.22+Ke*.9),on=Math.atan2(gt.z,gt.x)+Math.min(1,Ke)*(.8*Math.sin(V*.9)+.5*Math.sin(V*2.3));C.vel.lerp(c.set(Math.cos(on)*zt,0,Math.sin(on)*zt),Math.min(1,q*4)),Ke<.25?(C.pos.x+=(We-C.pos.x)*Math.min(1,q*3.5),C.pos.z+=(Ue-C.pos.z)*Math.min(1,q*3.5)):(C.pos.addScaledVector(C.vel,q),C.pos.x+=.5*_.x*q,C.pos.z+=.5*_.z*q);let nn=Oe+Math.min(.7,Ke*.6)+.06*Math.sin(V*3.1)*Math.min(1,Ke);C.pos.y+=(nn-C.pos.y)*Math.min(1,q*3),C.vel.lengthSq()>1e-4&&Ke>.12&&ee(C,Math.atan2(-C.vel.x,-C.vel.z),q*7),C.glide=0,C.calm=Math.max(C.calm,.5),E(C,q,.5);let Gt=Math.min(1,Ke*6);mo=C.lift*Gt,ho=C.nod*Gt+.22*(1-Gt),en=1-ka(.02,.25,Ke+Math.abs(Oe-C.pos.y)),Ke<.02&&Math.abs(Oe-C.pos.y)<.02&&(C.sat=.001,C.turn=C.yaw,C.shift=d(2,5))}let tn=ka(.12,0,Math.hypot(We-C.pos.x,Ue-C.pos.z)+Math.abs(Oe-C.pos.y)),wa=I(Se,C.yaw);f.sit?.(C.id,C.perch&&de[4]?.root?de[4]:null,en),f.pose(C.id,C.pos.x,C.pos.y+mo,C.pos.z,C.yaw,tn*wa.lean+.03*Math.sin(V*1.3),tn*wa.pitch+(1-tn)*(.1+ho),C.open,fe,C.perch?tn*(.55+.45*Math.cos(C.open)):0)}let ae=.8,ee=(C,q,V)=>{C.yaw+=Math.atan2(Math.sin(q-C.yaw),Math.cos(q-C.yaw))*Math.min(1,V)},te=new K;function j(C){if(b||(b=!0,l.forEach(q=>{let V=k();V&&(q.pos.set(V.x,o(V.x,V.z)+.85,V.z),q.goal=k(V,2,8))})),n&&!M){l.forEach(q=>f.away(q.id));return}if(!n&&h>=z&&F(null)&&(z=h+10),!n&&h>=z){let q=l[Math.floor(s()*l.length)],V=k(p(4,9,.5),0,1.5);V&&(q.goal=V),z=h+d(30,70)}!n&&S.length&&!R&&h>=D&&$(),R&&!T(R)&&(H(),N(R.perch,1.15,11)||U(R)),l.forEach((q,V)=>{if(!q.goal)return;let fe=h+q.ph,de=q.perch,Se=!n||q===l[0]||T(q)?1:0;if(de){Z(q,C,fe,Se);return}y(q.pos.x,q.pos.z),f.sit?.(q.id,null);let We=c.set(q.goal.x-q.pos.x,0,q.goal.z-q.pos.z),Oe=We.length();Oe<.6&&(q.rest+=C,q.rest>d(.5,3)&&(q.goal=(F(q)?k(t.position,10,22):s()<.75?k(q.pos,2,7):k())||q.goal,q.rest=0)),(q.next-=C)<0&&(q.next=d(.25,1.3),q.kick=d(-1,1),q.up=d(-.1,.28)),(q.dnext=(q.dnext||0)-C)<0&&(q.dnext=d(1.5,5.5),q.dh=d(-.18,.3),q.spd=d(.72,1.25)),q.dhs=(q.dhs||0)+((q.dh||0)-(q.dhs||0))*Math.min(1,C*.9);let Ue=Math.atan2(We.z,We.x)+(q.off>0?.3:1)*(.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+V)+q.kick),gt=(Oe<.6?.35:1.1)*(q.spd||1)*(.8+.34*Math.max(0,q.s||0));q.vel.lerp(te.set(Math.cos(Ue)*gt+_.x,0,Math.sin(Ue)*gt+_.z),Math.min(1,C*3.6)),q.off=Math.max(0,q.off-C);{let zt=q.pos.x-t.position.x,on=q.pos.y-t.position.y,nn=q.pos.z-t.position.z,Gt=Math.hypot(zt,on,nn);if(Gt<ae&&Gt>.001){let Xn=(ae-Gt)/ae*3;q.vel.x+=zt/Gt*Xn*C*4,q.vel.z+=nn/Gt*Xn*C*4,q.pos.y+=on/Gt*Xn*C*.6}}if(q.off>0)q.pos.addScaledVector(q.vel,C);else if(w(q.pos.x,q.pos.z)){let zt=k();zt&&(q.pos.set(zt.x,o(zt.x,zt.z)+q.h,zt.z),q.goal=k(zt,2,8)||zt)}else w(q.pos.x+q.vel.x*C,q.pos.z+q.vel.z*C)?(q.vel.multiplyScalar(-.6),q.goal=k(q.pos,2,7)||k()||q.goal):q.pos.addScaledVector(q.vel,C);w(q.goal.x,q.goal.z)&&(q.goal=k(q.pos,2,7)||k()||q.goal);let Ke=o(q.pos.x,q.pos.z);!(Ke>.1)&&q.goal&&(q.goal=k(q.pos,0,4)||k());let ho=Math.max(Ke,.02)+q.h+q.dhs+(q.up||0)-.22*q.sink,en=ho-q.pos.y;q.s=-E(q,C,ka(-.15,.45,en)),q.pos.y+=en*Math.min(1,C*(q.glide?1.6:3.4));let tn=q.yaw;q.vel.lengthSq()>.001&&ee(q,Math.atan2(-(q.vel.x-_.x),-(q.vel.z-_.z)),C*9);let wa=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(q.yaw-tn),Math.cos(q.yaw-tn))/Math.max(C,.004)*.16));q.bank=(q.bank||0)+(wa-(q.bank||0))*Math.min(1,C*7),f.pose(q.id,q.pos.x,q.pos.y+q.lift,q.pos.z,q.yaw,q.bank+.06*Math.sin(fe*1.7),.12+q.nod+.25*Math.max(-.4,Math.min(.6,en)),q.open,Se)})}let J=f.of(Rn).map(C=>({id:C,pos:new K,yaw:0,from:new K,to:new K,t0:0,hold:0,was:new K(0,-99,0),vx:0,vz:0,old:0,bank:0,tip:0})),re=null,Q=d(8,18);function ne(){t.getWorldDirection(v);let C=k0.filter(({at:[q,V]})=>{let fe=q-t.position.x,de=V-t.position.z,Se=Math.hypot(fe,de);return Se>2&&Se<24&&(fe*v.x+de*v.z)/Se>.3});if(C.length){let{at:[q,V]}=C[Math.floor(s()*C.length)];return new K(q,mr,V)}for(let q=0;q<24;q++){let V=p(3,16,1.1),fe=o(V.x,V.z);if(fe>-.25&&fe<.18)return V.y=Math.max(fe,mr),V}return null}function oe(C){let q=C||ne();if(!q)return!1;let V=s()<.6?1:2;return re={t0:h,dur:d(26,48),c:q,n:V},J.forEach((fe,de)=>{let Se=d(0,6.283);fe.to.set(q.x+d(-1,1),q.y+d(.9,1.4),q.z+d(-1,1)),fe.from.set(fe.to.x+7*Math.cos(Se),fe.to.y+1.2,fe.to.z+7*Math.sin(Se)),fe.t0=h,fe.dur=1.3,fe.hold=d(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,fe.was.y=-99,fe.vx=fe.vz=fe.bank=fe.tip=0,de>=V&&f.away(fe.id)}),!0}let Y=0,le=d(25,60);function pe(){let C=t.position;if(w(C.x,C.z)||(t.getWorldDirection(v),v.y=0,v.lengthSq()<1e-6))return!1;v.normalize();let q=s()<.5?-1:1,V=-v.z*q,fe=v.x*q,de=null;for(let Ue=0;Ue<8&&!de;Ue++){let gt=new K(q*d(.22,.45),d(-.55,-.3),.5).unproject(t).sub(C).normalize().multiplyScalar(d(3.6,5)).add(C),Ke=o(gt.x,gt.z);Ke!=null&&!w(gt.x,gt.z)&&gt.y>Math.max(Ke,mr)+.4&&(de=gt)}if(!de)return!1;let Se=d(18,24),We=d(2,6),Oe=new K(C.x+v.x*Se+V*We,0,C.z+v.z*Se+fe*We);return Oe.y=Math.max(o(Oe.x,Oe.z)??mr,mr)+1.1,re={t0:h,dur:d(7,10),c:de,n:1,call:Oe},J.forEach((Ue,gt)=>{Ue.to.copy(de),Ue.from.copy(Oe),Ue.t0=h,Ue.dur=1.7,Ue.hold=d(1.2,2),Ue.pos.copy(Oe),Ue.yaw=Math.atan2(Oe.x-de.x,Oe.z-de.z),Ue.look=0,Ue.was.y=-99,Ue.vx=Ue.vz=Ue.bank=Ue.tip=0,gt&&f.away(Ue.id)}),!0}let ve=0;function me(){let C=Math.min(.1,Math.max(0,h-ve));if(ve=h,Do.others?Y+=C:Y&&(Y=0,le=d(25,60)),!re){if(!n&&Y>le&&(le=Y+d(120,240),pe()))return;!n&&h>=Q&&!oe()&&(Q=h+10);return}let q=h-re.t0;if(re.call?re.back&&h>re.back:q>re.dur){re=null,J.forEach(V=>f.away(V.id)),Q=h+d(14,40);return}J.forEach((V,fe)=>{if(fe>=re.n)return;let de=(h-V.t0)/V.dur;if(de>=1&&h-V.t0>V.dur+V.hold){V.from.copy(V.pos);let Ke=re.c;if(re.call){let mo=t.position;V.to.set(Ke.x+d(-.5,.5),Ke.y+d(-.12,.12),Ke.z+d(-.5,.5));let ho=V.to.distanceTo(mo);ho<2.6&&V.to.sub(mo).multiplyScalar(2.6/ho).add(mo),q>re.dur-2.4&&V.to.copy(re.call)}else V.to.set(Ke.x+d(-2.2,2.2),0,Ke.z+d(-2.2,2.2)),V.to.y=Math.max(o(V.to.x,V.to.z),mr)+d(.85,1.5),q>re.dur-2&&(V.to.y+=6);V.t0=h,V.dur=.24+.1*V.to.distanceTo(V.from),V.hold=s()<.3?d(.12,.4):d(.7,2.6),V.look=d(-1.1,1.1),re.call&&V.to.equals(re.call)&&(re.back=h+V.dur)}let Se=1-Math.pow(1-Math.min(1,de),2.4),We=ka(1,1.6,de);V.pos.lerpVectors(V.from,V.to,Se),y(V.pos.x,V.pos.z);let Oe=h*(1.3+.23*fe)+fe*2.1;V.pos.x+=We*(.1*_.x+.05*Math.sin(Oe)),V.pos.z+=We*(.1*_.z+.05*Math.sin(Oe*.81+1)),V.pos.y+=We*(.035*Math.sin(Oe*1.37)+.008*Math.sin(h*11+fe));let Ue=V.to.x-V.from.x,gt=V.to.z-V.from.z;if(Ue*Ue+gt*gt>1e-6){let Ke=Math.atan2(-Ue,-gt)+(de>1.35?V.look:0);V.yaw+=Math.atan2(Math.sin(Ke-V.yaw),Math.cos(Ke-V.yaw))*(1-Math.exp(-C*(de>1?5:14)))}if(C>1e-4){let Ke=1/C,mo=(V.pos.x-V.was.x)*Ke,ho=(V.pos.z-V.was.z)*Ke,en=Math.cos(V.yaw),tn=Math.sin(V.yaw),wa=(Gt,Xn)=>Math.max(-Xn,Math.min(Xn,Gt)),zt=(mo-V.vx)*Ke,on=(ho-V.vz)*Ke,nn=Math.min(1,C*11);if(V.was.y>-50){let Gt=-(zt*tn+on*en),Xn=zt*en-on*tn,Hx=Math.atan2(Math.sin(V.yaw-V.old),Math.cos(V.yaw-V.old))*Ke;V.tip+=(wa(-.02*Gt,.55)+.05*Math.sin(h*1.7+fe)*We-V.tip)*nn,V.bank+=(wa(-.022*Xn+.09*Hx,.75)+.1*Math.sin(h*2.1+fe)*We-V.bank)*nn}V.vx=mo,V.vz=ho,V.old=V.yaw,V.was.copy(V.pos)}f.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,V.bank,V.tip,1,Math.max(0,Math.min(1,q/.25,re.call?re.back?(re.back-h)/.8:1:(re.dur-q)/.8)))})}let X=!1;function se(C){X=C}let ce=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,Me=Array.from({length:5},()=>{let C=T3(ce),q=new ze(new Wo(.13,.21),C);return q.visible=!1,e.add(q),{l:q,m:C,st:null}}),we=d(60,180);function Pe(C){let q=Me.find(Se=>!Se.st);if(!q)return;let V=d(0,Math.PI*2),fe=dr.r*Math.sqrt(s()),de=C||new K(dr.c.x+Math.cos(V)*fe,d(dr.y0,dr.y1),dr.c.z+Math.sin(V)*fe);q.st={t0:h,p0:de.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),a:d(0,6.283),turn:d(-1.1,1.1),tilt:d(.7,1.15),drift:new ke(d(-.1,.12),d(-.12,.12)),gone:new ke,landed:-1,lie:new Ut},q.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),q.l.visible=!0,q.l.position.copy(de)}let Ae=0,Ne=new K,_e=new K(0,1,0),Te=new Ut,nt=new Ut().setFromAxisAngle(new K(1,0,0),-Math.PI/2);function Je(){let C=Math.min(.1,Math.max(0,h-Ae));Ae=h,!n&&h>=we&&(t.position.distanceTo(dr.c)<70&&Pe(),we=h+d(120,300)),Me.forEach(q=>{let V=q.st;if(!V)return;let fe=h-V.t0;if(V.landed<0){let de=V.p0.y-V.fall*fe;y(q.l.position.x,q.l.position.z),V.gone.x+=(V.drift.x+1.5*_.x)*C,V.gone.y+=(V.drift.y+1.5*_.z)*C;let Se=fe*6.283/V.per+V.ph,We=Math.sin(Se),Oe=ka(0,.8,fe),Ue=Math.cos(V.a+.25*fe*V.turn),gt=Math.sin(V.a+.25*fe*V.turn),Ke=V.p0.x+V.gone.x+V.sway*Oe*We*Ue,mo=V.p0.z+V.gone.y+V.sway*Oe*We*gt,ho=o(Ke,mo)+.03;de+=.45*V.sway*Oe*We*We,q.l.position.set(Ke,Math.max(de,ho),mo),q.l.quaternion.setFromAxisAngle(Ne.set(-gt,0,Ue),V.tilt*Oe*(We+.18*Math.sin(Se*2.7))).multiply(Te.setFromAxisAngle(_e,V.ph+V.turn*fe+.5*We)).multiply(nt),de<=ho&&(V.landed=h,V.lie.setFromAxisAngle(Ne,d(-.25,.25)).multiply(Te).multiply(nt))}else{let de=(h-V.landed)/6;q.l.quaternion.slerp(V.lie,1-Math.exp(-C*9)),q.m.uniforms.uAlpha.value=1-ka(.5,1,de),de>1&&(q.st=null,q.l.visible=!1,q.m.uniforms.uAlpha.value=1)}})}let Ge=null,So=null,kt=null,Ht=!1,Xt=!1,jn=!1,gn=d(6,12),Do={get flying(){return Ht},get gulls(){return Ge},others:!1,day(C){Ge?.day(C)},lit(C){Do.by=C,Ge?.lit(C)},by:null},ga=()=>{So||=Re(()=>import("./island-gulls-PCOBQL3W.js"),"the gulls").then(({createIslandGulls:C})=>{Ge=C({scene:e,camera:t,phone:a,rand:s,...kt}),Ge.lit(Do.by)}).catch(C=>console.warn("the gulls did not load; none fly",C))};function Jo(){if(!(!kt||n&&!jn)){if(!Ge){(Xt||h>gn-4)&&ga();return}!Ht&&Ge.ready&&(Xt||h>=gn&&!X&&!Do.others)&&(Xt=!1,Ht=!0,Ge.start(h)),!Ge.update(h,Do.others)&&Ht&&(Ht=!1,gn=h+d(25,50))}}for(let C of[f.mesh,f.wings])C.userData.soon=!0;let Kn=null,Cs=null,Fs=!1;function Va(){let C=t.position,q=(!n||Fs)&&!X&&C.x>0&&C.x<42&&C.y<9&&Math.abs(C.z)<21;q&&Or(),Kn?.update(h,q)}function Or(){return Cs||=Re(()=>import("./seeds-GWU4HUGW.js"),"the seeds").then(({createSeeds:C,SEEDS:q})=>{let V=od(361),fe=[];for(let de=0;de<q[a?"light":"full"];de++){let Se=12+17*V(),We=15*V()-8,Oe=o(Se,We);Oe>.2&&fe.push(Se,Oe+.22,We)}return fe.length?(Kn=C(fe,{wind:r,all:f.all}),Kn.points.visible=!1,e.add(Kn.points),Kn.points):null}).catch(C=>(console.warn("no seeds fly",C),null))}function Cr(C){f.held||(f.clock.value=h%512,j(C),me(),f.show())}function Is(C){n||(h+=C),Va(),Cr(C),Je(),Jo()}function qs(C,q){C==="seeds"?(Fs=!0,Va()):C==="butterflies"?u(q&&new K(...q)):C==="settle"?l.slice(0,1).forEach((V,fe)=>{let de=S.filter(We=>We[3]>1&&L([t.position.x,t.position.y,t.position.z],We)>1);q&&de.sort((We,Oe)=>L(We,q)-L(Oe,q));let Se=de.at((fe*5+3)%11);Se&&(M=!0,V.goal=new K(Se[0],Se[1],Se[2]),V.pos.set(Se[0],Se[1]+.012,Se[2]),V.yaw=fe*2.1,G(V,Se),V.sat=.001,V.stay=1e6,V.pos.y=Se[1])}):C==="dragonflies"?oe(q&&new K(...q)):C==="dragonvisit"?(re=null,pe()):C==="leaf"?Pe(q&&new K(...q)):C==="flock"?(Xt=jn=!0,Jo()):C==="gull"&&(jn=!0,ga(),Ge?.visit.now(h))}function tt(C){h+=C,Va(),Cr(C),Je(),Jo()}return{update:Is,show:qs,step:tt,sow:Or,setQuiet:se,overPost(C){kt=C},setKeepOut(C){w=(q,V)=>m(q,V)||C(q,V)},setPerches(C){S=C},insects:f,get t(){return h},parts:{flies:l,darters:J,leaves:Me,flock:Do}}}var ad=`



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
`;function Ai(e,t){let[o,n]=t.transition,a=Math.max(0,Math.min(1,(e-o)/(n-o)));return e*(1-t.reduction*a*a*(3-2*a))}function A3(e,t,o){let n=o.originalGround,a=Math.max(0,Math.min(n.N-1,(e-n.x0)/n.cw-.5)),r=Math.max(0,Math.min(n.N-1,(t-n.z0)/n.ch-.5)),i=Math.min(n.N-2,Math.floor(a)),s=Math.min(n.N-2,Math.floor(r)),d=a-i,h=r-s,v=n.h[s*n.N+i],c=n.h[s*n.N+i+1],p=n.h[(s+1)*n.N+i],f=n.h[(s+1)*n.N+i+1];return(v+(c-v)*d)*(1-h)+(p+(f-p)*d)*h}function rd(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[r,i]of Object.entries(o.offsets)){let s=e.getObjectByName(r);if(!s)throw Error("Missing grounded landmark: "+r);let d=new t.Vector3(0,i,0);if(s.parent){let h=s.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(h))}s.position.add(d)}e.updateMatrixWorld(!0);let n=e.getObjectByName("WEB_island");if(!n)throw Error("Missing island");let a=new t.Vector3;n.traverse(r=>{if(!r.isMesh)return;let i=r.material.name==="WEB_island_mat",s=r.matrixWorld.clone().invert(),d=r.geometry.attributes.position;for(let h=0;h<d.count;h++){if(a.fromBufferAttribute(d,h).applyMatrix4(r.matrixWorld),i)a.y=Ai(a.y,o);else{let v=A3(a.x,a.z,o);a.y+=Ai(v,o)-v}a.applyMatrix4(s),d.setXYZ(h,a.x,a.y,a.z)}d.needsUpdate=!0,i&&r.geometry.computeVertexNormals(),r.geometry.computeBoundingBox(),r.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}var z0={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},L0=new Map,T0=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in z0);function sd(e,t){let o=e.attributes[t],n=e.userData.treeRows;if(o)return o;if(!n||!(t in z0))return null;let a=z0[t],{rows:r,ids:i}=n,s=(d,h)=>r[i.getX(d)*20+a+h];return{count:i.count,getX:d=>s(d,0),getY:d=>s(d,1),getZ:d=>s(d,2)}}function id(e,t,o){if(L0.get(t)?.rows!==o){let a=Math.ceil(o.length/4/1024),r=new Float32Array(1024*a*4);r.set(o);let i=new Oo(r,1024,a,wn,Us);i.magFilter=i.minFilter=No,i.needsUpdate=!0,L0.set(t,{rows:o,uniforms:{uTreeTab:{value:i},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:o,ids:e.attributes._tree_id}}var A0=e=>e.userData.treeRows?L0.get(e.userData.treeTable).uniforms:null;var R0=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],R3=[0,3,4,0,4,1,0,7,6,0,1,7],D3=[0,3,1,0,1,6],D0=.72,mn=[R0,R3,D3],Nn=R0.length,ld=Nn/3;function cd(e,t){let o=0,n=e.length*ld;for(;o<n;){let a=o+n>>1;e[a/ld|0]>t?n=a:o=a+1}return o*3}function fd(e,t,o){let n=e.index.array,a=n.length/Nn;if(!a||a>65536||!Number.isInteger(a))return null;let r=new Uint32Array(a),i=new Float32Array(a);for(let l=0;l<a;l++){let _=l*Nn,y=n[_];for(let x=1;x<Nn;x++)if(n[_+x]!==y+R0[x])return null;let E=Math.min(4095,Math.max(0,t(y)*4096|0));r[l]=E<<16|l}r.sort();for(let l=0;l<a;l++)i[l]=t(n[(r[l]&65535)*Nn]);let s=cd(i,o),d=s/Nn,h=[],v=0,c=Math.ceil(d*D0),p=l=>l===2?c:d;mn.forEach((l,_)=>{h.push(v),v+=p(_)*l.length});let f=new n.constructor(v);for(let l=0;l<d;l++){let _=n[(r[l]&65535)*Nn];mn.forEach((y,E)=>{if(l<p(E))for(let x=0;x<y.length;x++)f[h[E]+l*y.length+x]=_+y[x]})}return e.setIndex(new e.index.constructor(f,1)),{split:s,seeds:i,at:h,lasts:c}}function N0(e,{split:t,seeds:o,at:n,lasts:a},r,i,s){let d=cd(o,r)/Nn,h=s?2:Math.min(2,Math.floor(i)),v=mn[h].length,c=h<2&&d*Nn===t?Math.floor(d*(i-h)):0;h===2?e.setDrawRange(n[2],Math.min(d,a)*v):e.setDrawRange(n[h]+c*v,(d-c)*v+(c?Math.min(c,h===1?a:c)*mn[h+1].length:0))}var{sin:za,cos:Ri,min:Ni,max:pr,abs:W0,hypot:Bi,PI:ud,exp:N3,log:i6,floor:md,round:ts}=Math,Hi=(e,t=0,o=1)=>Ni(o,pr(t,e)),Bn=(e,t,o)=>e+(t-e)*o,B0=1/2048,H0=[[7,9],[6,8],[6,8]],dd=[.165,.285],B3=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},os=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ns=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Jt=e=>{let t=Bi(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function hd(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),a=new Uint8Array(n.points*8),r=new Uint8Array(n.chains*8);e.decodeVertexBuffer(a,n.points,8,new Uint8Array(t,4+o,n.a)),e.decodeVertexBuffer(r,n.chains,8,new Uint8Array(t,4+o+n.a,n.b));let i=new Int16Array(a.buffer),s=new Uint16Array(r.buffer),d=[],h=0;for(let v=0;v<n.chains;v++){let c=[];for(let p=0;p<s[v*4];p++,h++)c.push([i[h*4]*B0+_n[0]+1.5,i[h*4+1]*B0+_n[1]+9,i[h*4+2]*B0+_n[2],.001*N3(i[h*4+3]/4096)]);d.push({P:c,row:s[v*4+1],leafy:s[v*4+2]>0,hand:s[v*4+2]-1,lobe:s[v*4+3]})}return{lobes:n.lobes,rows:n.rows,chains:d}}var hr=Jt([.84,.242,.485]);function H3(e,t,o,n,a){let r=B3(n*7919+17),i=e.P,s=i.length,d=i[s-1],h=f=>{let l=Ni(f*(s-1),s-1.001),_=md(l);return[0,1,2].map(y=>Bn(i[_][y],i[_+1][y],l-_))},v=r()<.5?1:-1,c=Jt([(d[0]-t[0])/t[3]**2,(d[1]-t[1])/t[4]**2,(d[2]-t[2])/t[5]**2]),p=Bn(.82,1.18,r());for(let f=0;f<3;f++){let l=f>0,_=H0[f][0]+md(r()*(H0[f][1]-H0[f][0]+1)),y=l?Bn(.16,.44,r())+.3*(f-1):.3,E=h(y),x=l?E:h(.7),S=l?d:h(1),g=Jt([0,1,2].map(R=>(x[R]-o[R])/o[3])),m=Jt([0,1,2].map(R=>g[R]*.7+c[R]*.7)),w=Jt([0,1,2].map(R=>m[R]+hr[R]*.22+(R===1?.42:0)+(r()-.5)*.5)),k=Jt([0,1,2].map(R=>S[R]-E[R])),b=[0,1,2].map(R=>k[R]*(l?.35:1)+m[R]*.25+(R===1?-.42:0)+(R===0?.16:0)),z=(R=>{let A=ns(R,w);return Jt(R.map((D,N)=>D-w[N]*A))})(b),u=os(w,z),L=l?Jt(z.map((R,A)=>R*.55+u[A]*v*(f===1?.85:-.85))):z,T=os(w,L);for(let R=0;R<_;R++){let A=R===_-1,D=R/(_-1),N=A?0:R%2?1:-1,O=l?(D-.5)*2.1:N*Bn(1.02,.52,D),H=l?E.map((I,Z)=>I+L[Z]*.035*r()):h(Bn(y,1,D)),P=(r()-.5)*.75,F=Ri(O+(r()-.5)*.26),G=za(O+(r()-.5)*.26),U=Jt([0,1,2].map(I=>L[I]*F+T[I]*G+w[I]*(.04+.1*r())+(I===1?-.16:0))),$=[0,1,2].map(I=>w[I]-T[I]*(N*.12+P)+(r()-.5)*.22),W=ns($,U),B=Jt($.map((I,Z)=>I-U[Z]*W));a({at:H,axis:U,normal:B,long:Bn(dd[0],dd[1],r())*p*(A?1.15:1-.16*W0(D-.45)),wide:Bn(.28,.37,r()),seed:r(),bend:Bn(.15,.6,r()),fold:Bn(.06,.26,r()),out:m,mid:x})}}}var Di=Jt([hr[0],hr[1]+.75,hr[2]]),W3=(e,t)=>{let o=9;for(let n of t)o=Ni(o,Bi((e[0]-n[0])/n[3],(e[1]-n[1])/n[4],(e[2]-n[2])/n[5]));return Hi((.9-o)/.34)},P3=(e,t,o)=>{let n=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],a=o?[0,1,2].map(r=>(e[r]-o[r])/o[3]):[0,0,0];return Hi(ns(n,Di)*.85+ns(a,Di)*.72,-1,1)},P0=Jt([-.7,.7,-.1]),O3=(e,t)=>Hi(ns([0,1,2].map(o=>(e[o]-t[o])/t[o+3]),P0),-1,1),C3=(e,t)=>ts((t*.5+.5)*255)*4+e,Hn={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function F3(e,t){let o=[];for(let n of e)if(n.leafy){let a=o[n.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[n.lobe]},r=n.P.at(-1);for(let i=0;i<3;i++)a.s[i]+=r[i];a.n++,a.tips.push(r)}return o.map(n=>{let a=n.s.map(d=>d/n.n),r=n.lobe,i=Jt([0,1,2].map(d=>(a[d]-r[d])/r[d+3]**2)),s=.3;for(let d of n.tips)s=pr(s,Bi(d[0]-a[0],d[1]-a[1],d[2]-a[2]));return[...a.map((d,h)=>d-i[h]*.22*s-(h===1?.06:0)),s+.06]})}function I3({chains:e,lobes:t,rows:o},n=1){let a=[],r=F3(e,t);e.forEach((_,y)=>{_.leafy&&H3(_,t[_.lobe],r[_.hand],y,E=>{E.seed<=n&&a.push({...E,row:_.row,lobe:t[_.lobe],hand:r[_.hand]})})});let i=a.length,s=mn[0],d=Hn.along.length,h=new Float32Array(i*d*3),v=new Int8Array(i*d*4),c=new Uint16Array(i*d*2),p=new Uint16Array(i*d),f=new Uint32Array(i*s.length),l=new Float32Array((o.length+i)*20);return o.forEach((_,y)=>l.set(_,y*20)),a.forEach((_,y)=>{let{at:E,axis:x,normal:S,long:g,wide:m,bend:w,fold:k}=_,b=os(x,S),M=o.length+y,z=M*20,u=W3(_.mid,t);l.set(o[_.row],z),l.set(E,z+12),l.set(x,z+15),l[z+18]=_.seed,l[z+19]=C3(pr(-1,P3(_.mid,_.lobe,_.hand)-.95*u),pr(-1,O3(_.mid,_.lobe)-.55*u));for(let L=0;L<d;L++){let T=y*d+L,R=Hn.along[L],A=Hn.across[L],D=w*R,N=Ri(D),O=za(D),H=g*m*W0(A),P=Math.sign(A);for(let F=0;F<3;F++)h[T*3+F]=E[F]+g*R*(x[F]*N-S[F]*O*.55)+b[F]*P*H*Ri(k)+S[F]*H*za(k),v[T*4+F]=ts(Hi((S[F]*N+x[F]*O)*.94-b[F]*P*za(k),-1,1)*127);c[T*2]=ts((A*.5+.5)*65535),c[T*2+1]=ts(R*65535),p[T]=M}for(let L=0;L<s.length;L++)f[y*s.length+L]=y*d+s[L]}),{n:i,position:h,normal:v,uv:c,id:p,index:f,table:l}}function q3({chains:e},t=!1){let o=[],n=[],a=[],r=[],i=[],s=[],d=[],h=[],v=0;for(let c of e){let p=c.P[0][3],f=t?p>.1?9:p>.045?6:p>.016?4:3:p>.1?14:p>.045?9:p>.016?6:3,l=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,_=l.length,y=null,E=0;for(let x=0;x<_;x++){let S=l[pr(0,x-1)],g=l[Ni(_-1,x+1)],m=Jt([g[0]-S[0],g[1]-S[1],g[2]-S[2]]);y||(y=W0(m[1])<.9?[0,1,0]:[1,0,0]);let w=Jt(os(m,y)),k=os(w,m);y=k,x&&(E+=Bi(l[x][0]-l[x-1][0],l[x][1]-l[x-1][1],l[x][2]-l[x-1][2]));for(let b=0;b<=f;b++){let M=b/f*2*ud,z=Ri(M),u=za(M),L=l[x][3]*(p>.045?1+.07*za(3*M+E*1.7)+.05*za(5*M-E*2.3):1);for(let T=0;T<3;T++){let R=w[T]*z+k[T]*u;o.push(l[x][T]+R*L),n.push(ts(R*127))}n.push(0),a.push(b/f*2*ud*pr(.05,p)*.97,E*.16),r.push(c.row),i.push(l[x][3]),s.push(36+z*p,9.6+E*1.05+c.row*1.3,u*p)}if(x)for(let b=0;b<f;b++){let M=v+(x-1)*(f+1)+b,z=M+f+1,u=[M,M+1,z,z,M+1,z+1];d.push(...u),p>.02&&h.push(...u)}}v+=_*(f+1)}return{position:Float32Array.from(o),normal:Int8Array.from(n),uv:Float32Array.from(a),id:Uint16Array.from(r),girth:Float32Array.from(i),grain:Float32Array.from(s),near:Uint32Array.from(d),far:Uint32Array.from(h)}}function pd(e,{keep:t,phone:o}){let n=I3(e,t),a=q3(e,o),r=new Xe,i=new Xe,s=(d,h,v,c,p=!1)=>d.setAttribute(h,new ye(v,c,p));s(r,"position",a.position,3),s(r,"normal",a.normal,4,!0),s(r,"uv",a.uv,2),s(r,"_tree_id",a.id,1),s(r,"_girth",a.girth,1),s(r,"color",Uint8Array.from({length:a.girth.length*4},(d,h)=>h%4===3?255:su[h%4]*255*iu(a.position[(h>>2)*3+1])),4,!0),s(r,"_grain",a.grain,3),r.setIndex(new ye(a.near,1)),s(i,"position",n.position,3),s(i,"normal",n.normal,4,!0),s(i,"uv",n.uv,2,!0),s(i,"_tree_id",n.id,1),i.setIndex(new ye(n.index,1));for(let d of[r,i])id(d,"crown",n.table),d.computeBoundingBox(),d.computeBoundingSphere();return{wood:r,leaf:i,far:new ye(a.far,1),box:new rt(new K(..._n)).union(r.boundingBox).union(i.boundingBox),leaves:n.n}}var O0=e=>`vec3(${e.map(t=>t.toFixed(4))})`,vr={full:-.015,phone:-.05,view:-.1},G3=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],C0=`float crownPatch(vec3 p){ return clamp(.5+.30*sin(1.15*p.x+.70*p.y+1.3*sin(.80*p.z+.50*p.y))+.30*sin(1.40*p.z-.90*p.y+1.1*sin(.90*p.x+2.)),0.,1.); }
`,vd=C0+`
float crownTurn=0.; vec2 crownFrom=vec2(.8665,.4992);
float crownUnderSun(vec3 sun,float clump,float sky){
  crownTurn=1.-smoothstep(.20,.90,dot(sun,${O0(hr)})); crownFrom=normalize(sun.xz+vec2(1e-4,0.)); if(crownTurn<=0.) return clump;
  vec3 key=normalize(sun+vec3(0.,.75,0.)); vec2 by=vec2(dot(key,${O0(Di)}),dot(key,${O0(P0)}));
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
  ${G3.map(([e,t,o])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${o.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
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
`,xd=`
vec3 crownTone(vec3 belly,float lit,float patch_){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));

  float high=lit+.30*(patch_-.5);
  c=mix(c,vec3(.322,.376,.054),smoothstep(.34,.44,high)); c=mix(c,vec3(.462,.444,.060),smoothstep(.70,.80,high)); c=mix(c,vec3(.575,.540,.110),smoothstep(1.02,1.14,high));
  return c*mix(vec3(1.),mix(vec3(.80,.98,1.10),vec3(1.10,1.,.90),patch_),smoothstep(-.10,.20,lit));
}
`;var xr=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],gd=4.5,wd=2600,Wi=xr.reduce((e,t,o)=>{if(o%3||o>=12)return e;let[n,a,r]=xr.slice(o,o+3),i=s=>((s[n]+s[a])/2/s[r]).toFixed(4);return e.push(`${i(Hn.across)},${i(Hn.along)}`),e},[]);function U3(e,t,o,n){let a=e.length/3,r=[],i=new Uint32Array(33),s=o,d=h=>{let v=e[h*3]-t.x,c=e[h*3+1]-t.y,p=e[h*3+2]-t.z;return v*v+c*c+p*p};for(let h=0;h<a;h++){let v=Math.sqrt(d(h))/o;v<1&&i[Math.floor(v*32)+1]++}for(let h=1,v=0;h<33;h++){if(v+i[h]>n){s=o*(h-1+(n-v)/i[h])/32;break}v+=i[h]}for(let h=0;h<a&&r.length<n;h++)d(h)<s*s&&r.push(h);return r.reach=s,r}var F0={value:0},yd=`uniform float uLeafRim;
vec3 leafRim(int id,vec3 p,vec3 at,vec3 axis){
  int c=id&15; if(c<8) return p;
  c&=3; vec2 k=c==0?vec2(${Wi[0]}):c==1?vec2(${Wi[1]}):c==2?vec2(${Wi[2]}):vec2(${Wi[3]});
  k=mix(k,vec2(1.),1.-smoothstep(.6,1.,distance(at,cameraPosition)/max(uLeafRim,.01)));
  vec3 v=p-at, a=axis*dot(v,axis); return at+a*k.y+(v-a)*k.x;
}
`;function bd(e,t=F0){let o=e.geometry,n=Hn.along.length,{rows:a,ids:r}=o.userData.treeRows,i=r.count/n,s=new Float32Array(i*3);for(let l=0;l<i;l++){let _=r.getX(l*n)*20+12;for(let y=0;y<3;y++)s[l*3+y]=a[_+y]}let d=new Xe,h=new ye(new Uint32Array(wd*xr.length),1);Object.assign(d.attributes,o.attributes),d.userData={...o.userData,dynamic:!0},d.setIndex(h),d.boundingSphere=o.boundingSphere,d.boundingBox=o.boundingBox,d.setDrawRange(0,0);let v=new ze(d,e.material),c=new K,p=new K(1e6,0,0);v.name="leaf rims",v.visible=!1,v.castShadow=!1,v.receiveShadow=e.receiveShadow,v.renderOrder=e.renderOrder,e.add(v);let f=0;return{mesh:v,update(l){if(e.worldToLocal(c.copy(l.position)),c.distanceTo(d.boundingSphere.center)>d.boundingSphere.radius+gd){v.visible=!1,p.x=1e6,t.value=0;return}let _=p.x===1e6;if(c.distanceToSquared(p)<.04){t.value+=(f-t.value)*(f<t.value?1:.1);return}p.copy(c);let y=U3(s,c,gd,wd),E=h.array,x=0;for(let S of y)for(let g of xr)E[x++]=S*n+g;f=y.reach-.2,t.value=_?f:Math.min(f,t.value+.1*Math.max(0,f-t.value)),d.setDrawRange(0,x),v.visible=x>0,h.clearUpdateRanges(),h.addUpdateRange(0,x),h.needsUpdate=!0}}}var as=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},rs={from:.1,leaves:.78,light:.7,first:.18};var h6=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,o])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),o]),_d=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,Sd=_d+`
float leafUnder(vec3 at){
  float steep=smoothstep(${as(rs.from)},${as(rs.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,Ed=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,Md=_d+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${as(rs.from)},${as(rs.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${as(rs.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Wn={gold:[[26,72,84],[96,150,60],[200,208,76],[228,210,116]],through:[[196,204,54],[236,206,66]],dusk:[[40,62,92],[50,106,108],[150,104,132]]},Pi={through:[[40,102,34],[146,176,46]],gold:[142,176,48],cool:[40,96,78]},gr={shade:[30,84,74],middle:[92,160,66],lit:[208,214,84],much:[.6,.55],lift:.14},Vt=e=>{let t=e.map(n=>((n/255+.055)/1.055)**2.4),o=.2126*t[0]+.7152*t[1]+.0722*t[2];return`vec3(${t.map(n=>(n/o).toFixed(4))})`},kd=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,$3=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,I0="near=1.-smoothstep(14.,56.,away)",V3=e=>typeof e=="number"?e.toFixed(3):e,q0=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), ${I0}, against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;
  clump=crownUnderSun(sunDir,clump,sky);

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${V3(e)})+(.26*near*near-.10)*crownTurn);
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seed+2.*crownFound(at,r1)+4.*floor(crownPatch(at)*15.99),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,j3=e=>`{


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


  if(uLeafGold>0.) { vec3 gold=mix(mix(${Vt(Wn.gold[0])},${Vt(Wn.gold[1])},smoothstep(.04,.12,level)),${Vt(Wn.gold[2])},smoothstep(.13,.26,level)); gold=mix(gold,${Vt(Wn.gold[3])},smoothstep(.30,.48,level)); col=mix(col,level*gold*(1.+.10*smoothstep(.12,.30,level)),uLeafGold*.85); }


  if(uLeafGold>0.&&vLeafThrough.w>0.) { float thin_=vLeafThrough.z; col=mix(col,level*mix(${Vt(Wn.through[0])},${Vt(Wn.through[1])},smoothstep(.55,.95,thin_))*(1.+.30*smoothstep(.45,.95,thin_)),uLeafGold*vLeafThrough.w*smoothstep(.10,.24,level)*smoothstep(.25,.70,thin_)*.85); }

  if(uLeafDusk>0.) { float dl=.008+.94*level; vec3 blue=mix(${Vt(Wn.dusk[0])},${Vt(Wn.dusk[1])},smoothstep(.02,.10,level)); blue=mix(blue,${Vt(Wn.dusk[2])},.35*step(.89,r1)*smoothstep(.05,.14,level)); col=mix(col,dl*blue,uLeafDusk*.92); }

  if(uLeafDay>0.) { float l=dot(col,vec3(.2126,.7152,.0722)); vec3 film=mix(mix(${Vt(gr.shade)},${Vt(gr.middle)},smoothstep(.055,.13,l)),${Vt(gr.lit)},smoothstep(.16,.30,l)); col=mix(col,l*film,uLeafDay*mix(${gr.much[0].toFixed(2)},${gr.much[1].toFixed(2)},smoothstep(.07,.20,l)))*(1.+${gr.lift.toFixed(2)}*uLeafDay*smoothstep(.10,.28,l)); }


  float up_=smoothstep(.25,.55,vLeafThrough.y)*max(uLeafDay,uLeafGold);
  if(up_>0.) { float l=dot(col,vec3(.2126,.7152,.0722)), stack=1.-vLeafThrough.z; vec3 clear=mix(${Vt(Pi.through[1])},${Vt(Pi.gold)},uLeafGold);
    vec3 through=mix(${Vt(Pi.through[0])},clear,smoothstep(.08,.22,l))*l*(1.-.24*smoothstep(.18,.40,l))*(1.-.36*stack*smoothstep(.06,.16,l))*(1.-.34*line-.20*veins);
    col=mix(col,mix(${Vt(Pi.cool)}*l*1.06,through,smoothstep(.05,.13,l)),up_*mix(.88,.60,uLeafGold)); }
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
`;function zd(e,{volume:t,sun:o,live:n,points:a,read:r,asked:i}){Object.assign(e.uniforms,{uLeafRim:F0,uLeafDusk:Wt,uLeafHour:ln,uLeafGold:oi,uLeafDay:ti,uOilSun:o,uOilLive:n,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(a?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+kd+$3+vd+Sd+Ed+yd+(a?i:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("(wpos-_leaf_pivot)",()=>"(leafRim(gl_VertexID,wpos,_leaf_pivot,_leaf_axis)-_leaf_pivot)").replace("#include <project_vertex>",()=>q0(a?vr.phone:vr.full,a)+`
#include <project_vertex>`),e.fragmentShader=(a?"":`#define LEAF_NEAR
`)+`uniform float uLeafDusk, uLeafGold, uLeafDay, uLeafHour;
`+(a?"":r)+kd+xd+Md+e.fragmentShader.replace("#include <opaque_fragment>",()=>j3(a)+`
#include <opaque_fragment>`)}var eo=512,K3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},X3=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Ld=e=>e-eo*Math.round(e/eo);function Y3(e,t){let{ground:o,tones:n,knots:a,cracks:r,worn:i=0,bare:s}=K3[t],d=756,h=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,v=(f,l)=>f+(l-f)*h(),c=(f,l)=>{let _=l;for(let[y,E,x]of a){let S=Ld(f-y)/(x*3.4),g=Ld(l-E);_+=Math.sign(g||1)*x*1.05*Math.exp(-S*S)*Math.exp(-Math.abs(g)/(x*1.7))}return _},p=(f,l,_)=>{for(let y of[-eo,0,eo])for(let E of[-eo,0,eo])if(!(f.every(([x,S])=>x+y<-20||S+E<-20)||f.every(([x])=>x+y>eo+20)||f.every(([,x])=>x+E>eo+20))){e.beginPath(),f.forEach(([x,S],g)=>e.lineTo(x+y,S+E-l(g)/2));for(let x=f.length-1;x>=0;x--)e.lineTo(f[x][0]+y,f[x][1]+E+l(x)/2*_);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,eo,eo);for(let[f,l,_,y,E,x]of X3)for(let S=0;S<f;S++){let g=h()*eo,m=h()*eo,w=v(l,_),k=v(y,E),b=(h()-.5)*5,M=9;e.fillStyle=`rgba(${n[Math.floor(h()*n.length)]},${(x*v(.55,1)).toFixed(2)})`,p(Array.from({length:M+1},(z,u)=>{let L=g+(u/M-.5)*w;return[L,c(L,m+b*(u/M-.5))]}),z=>k*Math.sin(Math.PI*(.06+.88*z/M))**.6,1)}for(let f=0;f<i;f++){let l=h()*eo,_=h()*eo,y=v(40,120),E=v(3,14);for(let x=0;x<26;x++){let S=h()+h()-1,g=h()+h()-1,m=v(10,62)*(1-.5*Math.abs(g)),w=v(.5,1.7),k=l+S*y,b=_+g*E;e.fillStyle=`rgba(${s[Math.floor(h()*s.length)]},${v(.35,.8).toFixed(2)})`,p(Array.from({length:6},(M,z)=>[k+(z/5-.5)*m,b+(h()-.5)*.7]),M=>w*Math.sin(Math.PI*(.08+.84*M/5)),1)}}for(let[f,l,_]of a)for(let y=5;y>0;y--)e.fillStyle=y>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(f+y*.4,l,_*y*.22,_*y*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[f,l,_]of r){let y=0,E=26,x=Array.from({length:E+1},(g,m)=>{let w=f+(m/E-.5)*_;return h()<.34&&(y+=(h()-.5)*3.4),[w,c(w,l+y+(m/E-.5)*9)]}),S=x.map((g,m)=>Math.max(.35,Math.sin(Math.PI*m/E)*v(.8,2.5)));p(x,g=>S[g],1)}}var G0={};function Td(e){if(G0[e])return G0[e];let t=document.createElement("canvas");t.width=t.height=eo,Y3(t.getContext("2d"),e);let o=G0[e]=new a1(t);return o.name="painted "+e,o.wrapS=o.wrapT=If,o.colorSpace=Bo,o}var He={keep:.8,least:.4,own:1.14,near:17,far:26,middle:[30.5,9.6,-3],round:[8,13],deep:[4.2,2.2],grown:.08,edge:[.03,.2],clear:[.07,.19]},Z3=[...mn[0],...xr],Q3=[0,9,13,9,14,13,9,10,14,10,15,14,10,11,15,11,1,15],J3=[Z3,Q3,mn[1],mn[2]],ss=12,fo=256,Tt=e=>{let t=String(e);return t.includes(".")?t:t+"."},U0=e=>{let t=e>>2,o=t%(fo/2)*2+(e&1);return(Math.floor(t/(fo/2))*2+(e>>1&1))*fo+o},e5=`ivec2(((i>>2)%${fo/2})*2+(i&1),((i>>2)/${fo/2})*2+((i>>1)&1))`,is=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)},t5=`uniform vec3 uLeafView;
float leafSize(vec3 at,float seed,vec3 eye){
  float share=mix(uLeafView.x,${Tt(He.least)},smoothstep(uLeafView.y,uLeafView.z,distance(at,eye))), more=(share-${Tt(He.least)})/${Tt(+(He.keep-He.least).toFixed(3))};
  return mix(uLeafScale,${Tt(He.own)},more)*(seed<${Tt(He.least)}?1.:clamp((share-seed)/${Tt(He.grown)},0.,1.));
}
`;function o5(e){let t=Math.max(e-4.6,1.5)+He.deep[0];return{near:He.keep+(He.least-He.keep)*is(He.near,He.far,e),from:t,to:t+He.deep[1]}}var n5=(e,t)=>e.replace(/^[ \t]*#include <(?!common>)[^>]*>/gm,"").replace("#include <common>",()=>Ks.common).replace(/\b(attribute|varying) /g,"")+t5+`
layout(location=0) out highp vec4 A; layout(location=1) out highp vec4 B; layout(location=2) out highp vec4 C; layout(location=3) out highp vec4 D;
uniform sampler2D uLeafRest, uLeafWanted; uniform vec3 uLeafEye; uniform float uLeafFirst;
#define cameraPosition uLeafEye
#define inverseTransformDirection(v,m) (v)
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy);

  if(texelFetch(uLeafWanted,c,0).r<.5){ A=B=C=D=vec4(0.); return; }
  _tree_id=uLeafFirst+float(((c.y>>1)*${fo/2}+(c.x>>1))*4+(c.y&1)*2+(c.x&1)); vec2 uv=vec2(.5); vec4 rest=texelFetch(uLeafRest,c,0);
  vec3 pivot=_leaf_pivot, anchor=treeAnchor(pivot); mat3 m=trunkRotation(anchor.y)*boughRotation()*shootRotation()*leafMotion(); vec3 now=moveTrunk(moveBranch(pivot),anchor), transformedNormal=m*rest.xyz;
  float w=.5*sqrt(max(.04,1.+m[0][0]+m[1][1]+m[2][2])), size=1.06*leafSize(pivot,_leaf_seed,uLeafEye)*leafUnder(pivot);

  float front=(mix(uLeafView.x,${Tt(He.least)},smoothstep(uLeafView.y,uLeafView.z,distance(pivot,uLeafEye)))-${Tt(He.least)})/${Tt(+(He.keep-He.least).toFixed(3))};
  size*=mix(1.,smoothstep(${He.edge.map(Tt)},abs(dot(rest.xyz,normalize(uLeafEye-pivot)))),front);

  float half_=(uLeafView.x-${Tt(He.least)})/${Tt(+(He.keep-He.least).toFixed(3))}, off=4.*half_*(1.-half_)*step(fract(_leaf_seed*91.7),${Tt(He.clear[0])})*smoothstep(.45,.8,canopySkin(pivot));
  now+=off*${Tt(He.clear[1])}*(.5+fract(_leaf_seed*37.3))*normalize(pivot-vec3(${He.middle.map(Tt)}));
  vShCoord=uShMatrix*vec4(now+m*normalize(_leaf_axis)*.12,1.);
${q0(t,!0).replace(/^\{/,"").replace(/\}\s*$/,"")}
  A=vec4(vec3(m[1][2]-m[2][1],m[2][0]-m[0][2],m[0][1]-m[1][0])/(4.*w),w)*sqrt(size); B=vec4(now-pivot,vLeafLie.w); C=vLeafShade;
  D=vec4(vLeafThrough.x,mod(vLeafOwn.z,4.)>2.?-1.-vLeafThrough.z:vLeafThrough.z,vLeafLie.x,floor(clamp(vLeafOwn.w,0.,1.)*63.)+min(vLeafLie.z*.5,.98));
}
`,a5=`#include <common>
#include <fog_pars_vertex>
attribute float _tree_id; varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
uniform highp sampler2D uLeafRest, uLeafSeat, uLeafA, uLeafB, uLeafC, uLeafD; uniform float uLeafFirst, uOilLive; uniform vec3 uOilSun;
${C0}void main(){
  int i=int(_tree_id-uLeafFirst+.5); ivec2 c=${e5}; vec4 seat=texelFetch(uLeafSeat,c,0), a=texelFetch(uLeafA,c,0), b=texelFetch(uLeafB,c,0), d=texelFetch(uLeafD,c,0);
  vec3 v=position-seat.xyz, to=seat.xyz-cameraPosition; float away=length(to), ${I0}, found=step(d.y,-.5); to/=away;
  vec3 transformed=seat.xyz+b.xyz+v*(a.w*a.w-dot(a.xyz,a.xyz))+2.*(a.xyz*dot(a.xyz,v)+a.w*cross(a.xyz,v));
  vLeafShade=texelFetch(uLeafC,c,0); vLeafThrough=vec4(d.x,to.y,found>.5?-1.-d.y:d.y,smoothstep(.30,.88,dot(to,normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)))));
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seat.w+2.*found+4.*floor(crownPatch(seat.xyz)*15.99),floor(d.w)/63.); vLeafLie=vec4(d.z,near,2.*fract(d.w),b.w);
  vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,Ad=(e,t,o)=>{let n=new Oo(e,t,o,wn,Us);return n.magFilter=n.minFilter=No,n.needsUpdate=!0,n},$0=new WeakMap;function V0(e){if($0.has(e))return $0.get(e);let t=r5(e.getContext());return $0.set(e,t),t}function r5(e){if(!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float"))||e.getParameter(e.MAX_DRAW_BUFFERS)<4)return!1;let t=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.TEXTURE_BINDING_2D),n=e.createFramebuffer(),a=[];e.bindFramebuffer(e.FRAMEBUFFER,n);for(let i=0;i<4;i++){let s=e.createTexture();a.push(s),e.bindTexture(e.TEXTURE_2D,s),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+i,e.TEXTURE_2D,s,0)}let r=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,t),e.bindTexture(e.TEXTURE_2D,o),e.deleteFramebuffer(n);for(let i of a)e.deleteTexture(i);return r}function Rd(e){let t=Hn.along.length,o=e.geometry,{rows:n,ids:a}=o.userData.treeRows,r=a.count/t,i=a.getX(0),s=2*Math.ceil(r/(2*fo)),d=new Float32Array(r*4),h=new Float32Array(fo*s*4),v=new Float32Array(fo*s*4),c=Math.ceil(r/ss),p=new Float32Array(c*4),f=o.attributes.normal;for(let I=0;I<r;I++){let Z=(i+I)*20+12,ae=Math.hypot(f.getX(I*t),f.getY(I*t),f.getZ(I*t))||1,ee=[n[Z],n[Z+1],n[Z+2],n[Z+6]];d.set(ee,I*4),h.set(ee,U0(I)*4),v.set([f.getX(I*t)/ae,f.getY(I*t)/ae,f.getZ(I*t)/ae,0],U0(I)*4)}for(let I=0;I<c;I++){let Z=I*ss,ae=Math.min(r,Z+ss),ee=[0,0,0],te=0;for(let j=Z;j<ae;j++)for(let J=0;J<3;J++)ee[J]+=d[j*4+J]/(ae-Z);for(let j=Z;j<ae;j++)te=Math.max(te,Math.hypot(d[j*4]-ee[0],d[j*4+1]-ee[1],d[j*4+2]-ee[2]));p.set([...ee,te+.45],I*4)}let l=new Uint8Array(fo*s).fill(255),_=new Oo(l,fo,s,Gf,an);_.needsUpdate=!0;let y=new Xe,E=new ye(new Uint32Array(r*30),1);for(let I of["position","uv","_tree_id"])y.setAttribute(I,o.attributes[I]);y.setIndex(E),y.userData.dynamic=!0,y.boundingSphere=o.boundingSphere,y.boundingBox=o.boundingBox,y.setDrawRange(0,0);let x=new yn(fo,s,{count:4,type:rn,format:wn,minFilter:No,magFilter:No,depthBuffer:!1}),[S,g,m,w]=x.textures,k={uLeafRest:{value:Ad(v,fo,s)},uLeafSeat:{value:Ad(h,fo,s)},uLeafWanted:{value:_},uLeafFirst:{value:i},uLeafA:{value:S},uLeafB:{value:g},uLeafC:{value:m},uLeafD:{value:w},uLeafEye:{value:new K},uLeafView:{value:new K}},b=e.material.clone(),M=new Po,z=new Yf,u=new ze(new Wo(2,2));u.frustumCulled=!1,M.add(u);let L=null,T=!1;b.name="crown view",b.customProgramCacheKey=()=>"crown-view",b.onBeforeCompile=(I,Z)=>{e.material.onBeforeCompile(I,Z);let ae=I.vertexShader.slice(0,I.vertexShader.indexOf("void main() {"));Object.assign(I.uniforms,k),L||=new Lt({glslVersion:Fr,uniforms:I.uniforms,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:n5(ae,`mix(${Tt(vr.phone)},${Tt(vr.view)},(uLeafView.x-${Tt(He.least)})/${Tt(+(He.keep-He.least).toFixed(3))})`),depthTest:!1,depthWrite:!1,blending:Hf}),u.material=L,I.vertexShader=a5,I.fragmentShader=`#define LEAF_NEAR
`+I.fragmentShader};let R=new ze(y,b);R.name="crown view",R.visible=!1,R.castShadow=!1,R.renderOrder=e.renderOrder,e.add(R);let A=new K,D=new K(1e6,0,0),N=new K,O=new K,H=new Float32Array(c),P=new Uint32Array(c),F=new Uint32Array(66),G=new at,U=new ke,$={mesh:R,paper:x,uniforms:k,on:!1,leaves:0,built:0,update:B};function W(I){if(!L)return;let Z=I.getRenderTarget(),ae=I.autoClear;I.getViewport(G),I.getSize(U),I.autoClear=!1;try{I.setRenderTarget(x),I.render(M,z),T=!0}finally{I.setRenderTarget(Z),I.autoClear=ae}}function B(I,Z){e.worldToLocal(A.copy(I.position));let[ae,ee,te]=He.middle,j=Math.hypot(A.x-ae,A.y-ee,A.z-te),J=o5(j);if($.on=!!L&&j<He.far,k.uLeafEye.value.copy(A),k.uLeafView.value.set(J.near,J.from,J.to),T||W(Z),!$.on)return D.x=1e6,!1;I.getWorldDirection(N);let re=I.projectionMatrix.elements,Q=re[5]+7*re[0];if(A.distanceToSquared(D)<.06&&N.dot(O)>.9962&&Q===$.lens)return $.leaves&&W(Z),!0;D.copy(A),O.copy(N),$.lens=Q,$.built++,I.updateMatrixWorld();let ne=I.matrixWorldInverse.elements,oe=[re[0],re[5]].map(se=>{let ce=Math.min(Math.atan(1/se)+.157,1.5);return[Math.cos(ce),Math.sin(ce)]}),Y=Math.max(j-6.5,0),le=64/13,pe=0;F.fill(0);for(let se=0;se<c;se++){let ce=p[se*4],Me=p[se*4+1],we=p[se*4+2],Pe=p[se*4+3],Ae=Math.hypot(ce-A.x,Me-A.y,we-A.z);if(H[se]=-1,Ae>Pe+1.2){let _e=Math.abs(ne[0]*ce+ne[4]*Me+ne[8]*we+ne[12]),Te=Math.abs(ne[1]*ce+ne[5]*Me+ne[9]*we+ne[13]),nt=-(ne[2]*ce+ne[6]*Me+ne[10]*we+ne[14]);if(_e*oe[0][0]-nt*oe[0][1]>Pe||Te*oe[1][0]-nt*oe[1][1]>Pe)continue}let Ne=Math.min(63,Math.max(0,(Ae-Y)*le|0));H[se]=Ne,F[Ne+1]++}for(let se=0;se<64;se++)F[se+1]+=F[se];let ve=F[64];for(let se=0;se<c;se++)H[se]>=0&&(P[F[H[se]]++]=se);let me=E.array,X=is(20,He.far-.5,j);$.leaves=0,l.fill(0),_.needsUpdate=!0;for(let se=0;se<ve;se++)for(let ce=P[se]*ss,Me=Math.min(r,ce+ss);ce<Me;ce++){let we=d[ce*4+3];if(we>J.near+.03)continue;let Pe=d[ce*4]-A.x,Ae=d[ce*4+1]-A.y,Ne=d[ce*4+2]-A.z,_e=Math.sqrt(Pe*Pe+Ae*Ae+Ne*Ne),Te=J.near+(He.least-J.near)*is(J.from,J.to,_e-.3);if(we>Te+.012)continue;let nt=_e+(j-_e)*X,Je=we/Te,Ge=is(14,21,nt)+is(18,30,nt),So=Ge>Je?Ge-1>Je?3:2:_e<He.round[0]+(He.round[1]-He.round[0])*Je?0:1;if(So===3&&Je>D0&&X>.5)continue;let kt=J3[So],Ht=ce*t;for(let Xt=0;Xt<kt.length;Xt++)me[pe++]=Ht+kt[Xt];l[U0(ce)]=255,$.leaves++}return y.setDrawRange(0,pe),E.clearUpdateRanges(),E.addUpdateRange(0,pe),E.needsUpdate=!0,$.leaves&&W(Z),!0}return $}var Dd=`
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
`;var{sin:Nd,cos:j0,tan:K0,abs:X0,min:ls,max:Bd}=Math,Ce=(e,t,o)=>new K(e,t,o),ia=.3176,cs=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Hd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Ft={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},to={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},ut={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},oo={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},s5=90,i5=fn;function Wd(e=Ce(1,1,1),t=!1,o=()=>ut.foot,n=null){let{piece:a,laid:r,iron:i,bolt:s,mesh:d}=or(e,t,s5),h=["","seat0","seat1","seat2","slat0","slat1","slat2","upright0","upright1","rail0","rail1","leg0","leg1","leg2","leg3","stretcher0","stretcher1"],v=(E,x,S,g,m,w,k)=>n?.[h[E]]?r(E,x,S,g,n[h[E]],m,w,k):a(E,x,S,g,m,w,k),c=Ce(1,0,0),p=Ce(0,j0(ia),-Nd(ia));cs.forEach((E,x)=>v(1+x,Ce(-E.l+.004*x,E.y,E.z),Ce(E.l-.003*x,E.y,E.z),Ce(0,0,1),E.w,E.t,{r:.014,rows:26,dark:(S,g,m,w)=>{let k=w>.3?x<2:w<-.3?x>0:!1,b=(g+E.t)/(2*E.t);return(k?1-.72*ls(1,b*1.8):1)*(g>0?.72:1)}})),Hd.forEach((E,x)=>v(4+x,Ce(-E.l,E.y,E.z),Ce(E.l,E.y,E.z),p,E.w,E.t,{r:.014,rows:x?26:46,dark:(S,g,m,w)=>w<-.3&&x<2?.62:w>.3&&x>0?.8:1}));for(let E of[-1,1]){let x=K0(ia),S=g=>Ce(E*Ft.x,g,Ft.z0-x*1.013*g);v(E>0?7:8,S(Ft.y[0]),S(Ft.y[1]),c,Ft.w,Ft.t,{rows:14,r:.013,dark:(g,m,w,k,b)=>((Ft.y[0]+Ft.y[1])/2+w*j0(ia)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),v(E>0?9:10,Ce(E*to.x,to.y,to.z[0]),Ce(E*to.x,to.y,to.z[1]),c,to.w,to.t,{rows:8,dark:()=>.62}),ut.z.forEach(([g,m],w)=>{let k=u=>Ce(E*ut.x,u,g+m*(ut.from-u)),b=()=>{let u=ut.foot;for(let L=0;L<4;L++)u=Bd(ut.foot-.6,ls(ut.foot,o(E*ut.x,g+m*(ut.from-u))-.05));return u},M=b(),z=k(ut.top).distanceTo(k(M))/2;v(11+w*2+(E>0?0:1),k(ut.top),k(M),c,ut.w,ut.t,{rows:8,r:.013,dark:(u,L,T)=>.66+.34*ls(1,(T+z)/.1)})}),v(E>0?15:16,Ce(E*oo.x,oo.y,oo.z[0]),Ce(E*oo.x,oo.y,oo.z[1]),c,oo.w,oo.t,{rows:7,r:.01,caps:[0,0],dark:(g,m,w)=>X0(w)>.3?.6+.34*ls(1,Bd(0,(X0(w)-.342+.373*m)/.01)):.7+.3*ls(1,(.2875-X0(w)-.055)/.05)})}let f=(E,x,S,g=0)=>{if(!n?.bolt)return s(E,x,S);i(E,x,S,n.bolt),g&&i(E.clone().addScaledVector(x,-g),x.clone().negate(),S+40,n.nut)},l=0,_=Ce(0,Nd(ia),j0(ia));for(let E of[-1,1]){for(let[x,S]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let g of S)f(Ce(E*(.872+.006*i5(l)),cs[x].y+cs[x].t-4e-4,cs[x].z+g),Ce(0,1,0),l++,2*cs[x].t+2*to.t-8e-4);Hd.forEach((x,S)=>{for(let g of S<2?[-.055,.055]:[0]){let m=Ce(E*Ft.x,x.y,x.z).addScaledVector(p,g).addScaledVector(_,x.t-4e-4),w=Ce(E*Ft.x,m.y,Ft.z0-K0(ia)*1.013*m.y);f(m,_,l++,Ft.t-w.sub(m).dot(_))}});for(let x of[-.288])for(let[S,g]of ut.z)f(Ce(E*(ut.x+ut.w-4e-4),x,S+g*(ut.from-x)),Ce(E,0,0),l++,ut.x+ut.w-to.x+to.w-8e-4);if(n)f(Ce(E*(Ft.x+Ft.w-4e-4),to.y,Ft.z0-K0(ia)*1.013*to.y),Ce(E,0,0),l++,Ft.x+Ft.w-to.x+to.w-8e-4);else for(let x of[-.119,.426])f(Ce(E*(ut.x+ut.w-4e-4),oo.y,x),Ce(E,0,0),l++)}n?.peg&&f5(n,r);let y=d();return y.computeBoundingSphere(),y.boundingBox=new rt(Ce(-1.081,-.841,-.567),Ce(1.08,.839,.564)).applyMatrix4(new Le().makeScale(1/e.x,1/e.y,1/e.z)),y}var l5=17,c5=21;function f5(e,t){let o=0,n=(oo.z[0]+oo.z[1])/2,a=e.stretcher0.marks.tenon;for(let r of[-1,1])ut.z.forEach(([i,s],d)=>{let h=Ce(r*ut.x,oo.y,i+s*(ut.from-oo.y)),v=Ce(0,-1,s).normalize(),c=Ce(0,0,d?1:-1),p=e.peg.hl;t(l5+o,h.clone().add(Ce(-p,0,0)),h.clone().add(Ce(p,0,0)),Ce(0,1,0),e.peg,.0112,.0112,{dark:(E,x)=>Math.hypot(E,x)>.0088?.55:.94});let f=Ce(r*oo.x,oo.y,n+a[d]),l=e.wedge.hl,_=Ce(1,0,0).cross(v).normalize(),y=f.clone().addScaledVector(_.dot(c)>0?_:_.negate(),.0015-.0075);t(c5+o,y.clone().addScaledVector(v,-l),y.clone().addScaledVector(v,l),Ce(1,0,0),e.wedge,.0021,.0075,{dark:()=>.8}),o++})}var Pd=nr+`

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
`;function Od(e,t,o,n,a){e.onBeforeCompile=r=>{Object.assign(r.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),r.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),r.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Pd+n+r.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var u5={desk:"8d1b91e0",light:"3a88e2ae"};function m5(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),a=([i,s])=>new Uint8Array(t,4+o+i,s),r={};for(let[i,s]of Object.entries(n)){let d=new Uint8Array(s.count*8);e.decodeVertexBuffer(d,s.count,8,a(s.at[0]));let h=new Uint16Array(d.buffer),v=new Uint8Array(s.count*4);e.decodeVertexBuffer(v,s.count,4,a(s.at[1]));let c=new Int8Array(v.buffer),p=new Uint8Array(s.tris*6);e.decodeIndexBuffer(p,s.tris*3,2,a(s.at[2]));let f=new Float32Array(s.count*3),l=new Float32Array(s.count*3),_=new Float32Array(s.count);for(let y=0;y<s.count;y++){for(let E=0;E<3;E++)f[y*3+E]=s.box[E][0]+h[y*4+E]/65535*s.box[E][1],l[y*3+E]=c[y*4+E]/127;_[y]=h[y*4+3]/65535*s.far}r[i]={pos:f,nor:l,end:_,index:new Uint16Array(p.buffer),hl:s.hl,marks:s.marks||{},tris:s.tris}}return r}function Cd(e,t="./"){let o=e?"bench-light.bin":"bench.bin",n=u5[e?"light":"desk"];return(async()=>{let{MeshoptDecoder:a}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the bench's reader",Yn),r=typeof WebAssembly=="object"&&a.supported?a:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the bench's reader",Yn)).MeshoptDecoder,i=await Re(()=>fetch(`${t}${o}?v=${n}`).then(s=>{if(!s.ok)throw new Error(`${o} ${s.status}`);return s.arrayBuffer()}),"the bench",Yn);return await r.ready,m5(r,i)})().catch(a=>(console.warn("the bench stays as it was cut:",a),null))}var{abs:La,sin:Oi,cos:Fd,pow:Id,max:wr}=Math;function Gd(e){let t=0;for(let o=0;o<e.count;o++){if(La(e.getY(o))>.002)continue;let n=e.getX(o),a=e.getZ(o),r=Pt.x[n<0?0:1],i=Pt.z[a<0?0:1];La(n-r)>.17||La(a-i)>.13||(e.setX(o,r+(n<0?.082:-.082)),e.setZ(o,i+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var Ud={reach:.215,drop:.046},d5=(e,t)=>wr(0,1+(e*.83+t*1.17)/Ud.reach);function $d(e,t,o){let i=[],s=[];function d(f,l,_,y,E){let x=f*e*.5,S=l*o*.5,g=La(x),m=La(S),w=.082,k=wr(0,g-e*.5+w),b=wr(0,m-o*.5+w),M=1-w/wr(w,Math.sqrt(k*k+b*b)),z=Math.exp(-10*(x-.034)*(x-.034)),u=Id(wr(0,l),6),L=(F,G)=>wr(0,1-La(x-F)/G),T=u*(.023*L(-.49,.094)+.012*L(-.254,.042)+.027*L(.49,.061)+.009*L(.394,.092)),R=.0016*Oi(17*x+7*S)+.0012*Oi(4*x-22*S+.7),A=Id(La(f),6),D=y===0?.009*Math.exp(-(((x-.03)/.3)**2)-((S-.02)/.17)**2):0,N=t*.5-y+R-.007*z-.003*u-T*E-D-Ud.drop*d5(x-e*.5,S-o*.5)*(y<.1?1:0),O=.001*Fd(32*x+3*S)+.001*Oi(12*x+7*S),H=x-f*(_+k*M)-f*A*(.006+.003*Fd(14*S)+.001*Oi(19*S+N*74)),P=S-l*(_+b*M)-u*(.006+.01*z+O+T*E*.69);return i.push(H,N,P),i.length/3-1}for(let f=0;f<=16;f++)for(let l=0;l<=36;l++){let _=d(2*l/36-1,2*f/16-1,.034,0,0);!l||!f||(l===1&&f===1||l===36&&f===16?s.push(_-37-1,_-1,_,_-37-1,_,_-37):s.push(_-37-1,_-1,_-37,_-37,_-1,_))}let h=[];for(let f=0;f<36;f++)h.push(f);for(let f=0;f<16;f++)h.push(f*37+36);for(let f=36;f>0;f--)h.push(592+f);for(let f=16;f>0;f--)h.push(f*37);let v=h;for(let[f,l,_]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let y=h.map(E=>d(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,f,l,_));for(let E=0;E<y.length;E++){let x=(E+1)%y.length;s.push(v[E],v[x],y[E],v[x],y[x],y[E])}v=y}let c=d(0,0,0,t,0);for(let f=0;f<v.length;f++)s.push(v[f],v[(f+1)%v.length],c);let p=new Xe;return p.setAttribute("position",new ht(i,3)),p.setIndex(s),p.computeVertexNormals(),p}var qd=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(o=>{let n=String(o);return/\./.test(n)?n:n+"."}).join(",")})`).join(",")})`,h5=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],p5=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Vd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=n=>{t(n),n.vertexShader=`varying vec3 vStone;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),n.uniforms.uWoodTile=pt,n.uniforms.uCleanDay=Qa,n.uniforms.uNoSun=Wt,n.fragmentShader=Ct+`varying vec3 vStone; uniform float uCleanDay, uNoSun;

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
        const vec3 TREAD[8]=${qd(h5)}, FRONT[8]=${qd(p5)};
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
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var jd=`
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
}`;var v5=`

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
}`,x5=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function Ci(e,t,o,n,a,r=null,i=!1){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),i&&(s.uniforms.uTimber=fi(),s.uniforms.uWoodTile=pt,s.uniforms.uLanternOn=er,s.vertexShader=`varying vec3 vPlank;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),s.fragmentShader=`uniform mat4 modelMatrix;
`+tr+ui+x5+v5+Ct+jd+g1+`varying vec3 vPlank;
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
        }`)),i&&(s.uniforms.uGardenBrush=bn()),r&&(s.uniforms.uSillFlowerDetail={value:r},s.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${r?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!r+"-"+i}var{cos:g5,sin:Fi,PI:w5}=Math,y5=1.09;function Kd(){let e=Zs({lod:!0}),t=[],o=new lo,n=new lo,a=Co(0,0,0),r=(f,l,_)=>o.set(f).lerp(n.set(l),_),i=[{vertex:0,near:0,far:0}],s=0,d=0;function h(f,l,_=1,y=0,E=0,x=0,S=0){let g=e.point(a.set(f.x+s,f.y-d,f.z),l,_);return t.push(Math.round(127*y),Math.round(127*E),x,Math.round(125*Fi(S*19.3))),g}e.grid(3,24,(f,l)=>{h(Co(3.71+1.91*f,y5+.007*Fi(w5*l)+.0035*Fi(41*f+4*l)+.003*g5(29*l+23*f),-8.178+.332*l),r(4140828,5915949,Math.min(1,l*1.55)),.62+.17*Fi(31*f+6*l),2*f-1,l,-85,0)},[3,3]);let v=_a.value?.wbox;for(let[f,l]of[[i0,0],[5.838,.043]])i.push(e.mark()),s=f-i0,d=l,v?mu(e,h,v,_a.value.wbox_far):uu(e,h,r);let c=e.finish("The boxes under the windows");return c.geometry.setAttribute("floret",new Kf(new Int8Array(t),4,!0)),b5(c,i,e.mark()),c}function b5(e,t,o){let n=e.geometry,a=n.attributes.position,r=Co(0,0,0),i=Co(0,0,0),{near:s,far:d}=e.userData.lod,h=new Le,v=new Yt;for(let l=0;l<t.length;l++){let _=t[l],y=(t[l+1]??o).vertex;_.box=new rt;for(let E=_.vertex;E<y;E++)_.box.expandByPoint(r.fromBufferAttribute(a,E));_.box.expandByScalar(.1),_.wide=_.box.clone().expandByScalar(.15)}let c=!1,p=!1,f=null;e.onBeforeRender=(l,_,y)=>{if(n.drawRange.start||n.drawRange.count!==1/0||y.isArrayCamera||n.index!==s&&n.index!==d)return;i.setFromMatrixPosition(y.matrixWorld);let E=n.index===s?"near":"far";E==="near"&&t.every(k=>k.box.getCenter(r).applyMatrix4(e.matrixWorld).distanceToSquared(i)>36)&&(E="far",n.setIndex(d),p=!0),h.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),v.setFromProjectionMatrix(h);let x=0,S=t.length;f||=mi(new Le);let g=!e.userData.seenThrough?.()&&f.from(r.copy(i).applyMatrix4(h.copy(e.matrixWorld).invert())),m=k=>!v.intersectsBox(k.box)||g&&f.self.hides(k.wide);for(;x<S&&m(t[x]);)x++;for(;S>x+1&&m(t[S-1]);)S--;if(!x&&S===t.length)return;let w=(t[x]??o)[E];n.setDrawRange(w,(t[S]??o)[E]-w),c=!0},e.onAfterRender=()=>{p&&n.setIndex(s),c&&n.setDrawRange(0,1/0),p=c=!1}}function Xd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=n=>{t(n),n.uniforms.uGardenBrush=bn(),n.uniforms.uWoodTile=pt,n.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),n.fragmentShader=ri+Ct+`varying vec4 vFloret;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>o()+"-window-box"}var Yd=vo.has("house");function Zd(e,t,o,n,a,r,i=!1){let s=d=>new t.Color(...d.map(h=>h/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:Qr.tile,uTrowelOn:Qr.on,uStackTile:pt,uNoSun:Wt,uStackHour:ln,uStackPot:$r,uChimneySun:o,uChimneyLive:r,uChimneyLit:{value:s(i?[103,106,98]:Yd?[152,120,92]:[169,155,128])},uChimneyShade:{value:s(i?[43,47,43]:Yd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:s(i?[147,151,149]:[197,177,151])},uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+zn+(i?"":nu)+a+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${i?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${i?"":Mm+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+i}var Qd=`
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
`;var Jd=`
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
`;var Ii=4,qi=[128,64],_5=.68,{min:fs,max:Y0}=Math;function S5(){let[e,t]=qi,o=e*Ii,n=new Uint8Array(o*t*2),a=977,r=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;for(let i=0;i<Ii;i++){let s=new Float32Array(e*t),d=new Float32Array(e*t),h=26,v=Array.from({length:h},(c,p)=>{let f=(p+.5)/h-.5;return{order:r(),x:.5+.54*f+.05*(r()-.5),h:(1-1.5*f*f)*(.48+.47*r()),lean:.32*f+.14*(r()-.5),w:.01+.007*r(),g:r()}}).sort((c,p)=>c.order-p.order);for(let c of v)for(let p=0;p<t;p++){let f=(p+.5)/t,l=f/c.h;if(l>=1)break;let _=(c.x+c.lean*l*l)*e,y=c.w*e*(1-l**2.2)*(.7+.3*fs(1,l*4)),E=fs(1,Y0(0,(.06+.84*l)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let x=Y0(0,Math.floor(_-y-1));x<=fs(e-1,Math.ceil(_+y+1));x++){let S=fs(1,Y0(0,y+.5-Math.abs(x+.5-_)))*fs(1,.15+5*l),g=p*e+x;s[g]=s[g]*(1-S)+E*S,d[g]+=(1-d[g])*S}}for(let c=0;c<t;c++)for(let p=0;p<e;p++){let f=(c*o+i*e+p)*2;n[f]=Math.round(255*s[c*e+p]),n[f+1]=Math.round(255*d[c*e+p])}}return n}var Z0=null;function oh(){if(Z0)return Z0;let e=new Oo(S5(),qi[0]*Ii,qi[1],Uf,an);return e.wrapS=e.wrapT=Gs,e.magFilter=io,e.minFilter=ja,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",Z0={value:e}}var Q0=.37,eh=.145,th=.56,J0=2,nh=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${eh.toFixed(3)}/rate,${(Q0*J0).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(qi[0]/th).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${J0-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/J0).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Q0).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Q0.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${eh.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${th.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/Ii).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/_5).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,ah=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var It={half:55,near:200,far:700},rh={tan:.012,max:.5},Gi=e=>e.toFixed(4),sh=.85,us="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",ih=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${sh.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(sh/(2*It.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${Gi(2*It.half)}/uShSize.x,rFar=${Gi(rh.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Gi(It.far-It.near)}*${Gi(rh.tan)}/texM;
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
`,no=ea+ri+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${ih}vec3 sceneShadeTint(float lit){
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
`,E5=`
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
`,M5=`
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
`,la=`
#ifdef SHADE_AT_POINTS
${ea}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${ih}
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
`;function ko(e,t,o,n,{wind:a=!1,turf:r=!1,glass:i=!1,roof:s=!1,bark:d=!1,soft:h=!1,stiff:v=!1,skim:c=!1,trim:p=!1,returns:f=!1,leafy:l=!1,low:_=!1,houseCentre:y=null,bank:E=null,ground:x=null,sward:S=!1,breeze:g=null}={}){S&&=!!(r&&x&&E&&g);let m=!!e.userData.glints,w=e.onBeforeCompile,k=e.customProgramCacheKey.bind(e);e.onBeforeCompile=b=>{w(b),(r||d||p)&&(b.uniforms.uGardenBrush=bn()),s&&(b.uniforms.uLimeTile=Ja.lime),s&&(b.uniforms.uWoodTile=pt),b.vertexShader=b.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s&&(b.uniforms.uCleanDay=Qa),Object.assign(b.uniforms,{uSceneSun:t,uSceneLive:n,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),p&&(b.uniforms.uHouseCentre={value:y},b.uniforms.uTimber=fi()),r&&x&&Object.assign(b.uniforms,x.uniforms),S&&(b.uniforms.uSward=oh(),b.uniforms.uGustDir=g.gust,b.uniforms.uWindMean=g.spd),r&&x&&E&&Object.assign(b.uniforms,{uSea:E.level,uBankTime:E.time,uBankLight:J1});let M=c&&E;M&&Object.assign(b.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let z=r&&x&&!a;b.vertexShader=(S?ah:"")+(z?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+us+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(s?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+b.vertexShader.replace("#include <project_vertex>",`${s?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${S?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${s?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${v?"+uSceneSun*.9":""},1.);`}
   ${z?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(v||c)&&(b.vertexShader=`uniform vec3 uSceneSun;
`+b.vertexShader),d&&(b.vertexShader=`varying vec3 vWoodRest;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),b.fragmentShader=`varying vec3 vWoodRest;
`+E5+M5+Rm+Dm+Nm+Am+b.fragmentShader,b.fragmentShader=b.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),b.uniforms.uBarkTile=ra.tile,b.uniforms.uBarkOn=ra.on,b.uniforms.uBarkDusk=ra.dusk,b.uniforms.uBarkDay=ra.day,b.uniforms.uBarkHour=ra.hour);let u=r&&x?`uniform mat4 uShMatrix;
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
`:"",T=`
   ${r&&x?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${r||d||l||m?"":`shFaces=${s?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${s?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${r&&x?"apronShadow(vSceneGround)":c?"timberShadow()":d||v?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${r?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${S?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${r&&x?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${r&&x?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${r&&x&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:h?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":l?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${_?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${_?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${r?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${r?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${r&&x?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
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
    ${vo.has("house")?Sm:""}

    ${Em}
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
  `,R=i?"vec2 q = vGlassUv;":"#include <opaque_fragment>";b.fragmentShader=(S?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(p?ui+" uniform vec3 uHouseCentre;":"")+(s?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+hi+zn+si+P1+Ct:"")+(f&&!s?zn:"")+`
`+no+(r&&x?Sn+Jd:"")+(r&&x&&E?eu:"")+(S?nh:"")+(M?Qd:"")+u+L+b.fragmentShader.replace(R,T+R)},e.customProgramCacheKey=()=>k()+"-scene-light-v713b-"+(s?"hw-":"")+(v?"stiff-":"")+(c?"skim-":"")+(l?"leafy-":"")+(_?"low-":"")+(m?"glints-":"")+(S?"sward-":"")+(f?"returns-":"")+[a,r,i,s,d,h,p,!!x,!!(r&&x&&E)].join("-"),e.needsUpdate=!0}function lh(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Ui=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,ch=no.slice(no.indexOf("vec3 sceneTurfTint("),no.indexOf("float sceneFacing("));var uh=`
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
`,mh=`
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
`,dh=`
      { float lo_=dot(square,key), a_=wall>.5?vPlasterLocal.y:vPlasterLocal.x, h_=vPlasterLocal.z, near_=1.-smoothstep(.012,.032,length(fwidth(vec2(a_,h_))));
        float rake_=(1.-smoothstep(.12,.60,lo_))*smoothstep(.0,.06,lo_)*smoothstep(.02,.30,light)*near_*(1.-uNoSun);
        if(rake_>.004){
          vec2 s_=vec2(a_*1.7+.30*sin(h_*2.3),h_*4.6+.40*sin(a_*1.9));
          float H_=.0065*hwNoise(s_)+.0030*hwNoise(s_*2.3+3.1)+.0010*hwNoise(vec2(a_*13.,h_*17.));
          vec3 dx_=dFdx(vPlasterWorld), dy_=dFdy(vPlasterWorld), r1_=cross(dy_,square), r2_=cross(square,dx_); float det_=dot(dx_,r1_);
          vec3 gr_=(dFdx(H_)*r1_+dFdy(H_)*r2_)/(abs(det_)>1e-9?det_:1e-9);
          float ratio_=clamp(dot(normalize(square-gr_),key)/max(lo_,.06),.55,1.45);
          outgoingLight*=mix(1.,ratio_,rake_); } }
`,$i=e=>e<0?`(${e.toFixed(3)})`:e.toFixed(3),fh=[...ei.filter(e=>e[0]==="back").map(e=>[e[1],e[2],e[3],e[4]]),[.916,2.016,.25,2.7]],hh=`
      if(uNoSun>0.&&behind>.5){
        float a_=vPlasterLocal.x, h_=vPlasterLocal.z, keep_=0.;
        ${fh.map(([e,t,o,n],a)=>`{ vec2 d_=vec2(max(max(${$i(e)}-a_,a_-${$i(t)}),0.),.62*max(${$i(o)}-h_,0.)+1.6*max(h_-${$i(n)},0.)); keep_=max(keep_,exp(-dot(d_,d_)/${(a===fh.length-1?.5:.22).toFixed(2)})); }`).join(`
        `)}
        keep_=max(keep_,smoothstep(.0,.05,dot(lamp_,eye_)));
        outgoingLight*=mix(vec3(1.),vec3(.27,.33,.50),uNoSun*smoothstep(.0,.5,long_)*(1.-light)*(1.-keep_));
      }
`,ph=`
      { float east_=wall*step(.5*(uWearBounds.x+uWearBounds.z),q.x), k_=uCleanDay*(1.-smoothstep(.10,.55,light))*max(east_*(1.-long_),behind*(1.-wall)*long_)*2.;
        outgoingLight*=mix(vec3(1.),vec3(1.40,1.20,.95),min(k_,1.)); }
`;var vh=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var Vi=Zn?"*(1.-dmMask(vPlasterLocal.xy))":"",k5=vo.has("house"),xh={front:4.24,rear:4.28};function gh(e,t,o,n,a,r,i){let s=h=>new t.Color(...h.map(v=>v/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:s(o.lit_srgb)},uFrontLit:{value:s(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:s(o.shade_srgb)},uRearShade:{value:s(o.rear_shade_srgb)},uPlasterMedian:{value:s(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:s([127,128,110])},uPlasterSun:n,uPlasterLive:i,uWallSun:Jn,uNoSun:Wt,uLanternOn:er,uCleanDay:Qa,uLimeTile:Ja.lime,uWallTile:pt,uShMatrix:a.matrix,uShMap:a.map,uShNear:a.near,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:Qt.rect,uHwOpenSpan:Qt.span,uHwOpenNo:Qt.no,uHwOpenKind:Qt.kind};Zr.sun=n,Zr.live=i,e.onBeforeCompile=h=>{Object.assign(h.uniforms,d),h.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+hi+si+zn+bm+tr+vh+I1+x0+r.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+h.fragmentShader.replace("#include <opaque_fragment>",`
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

      visibility*=1.-min(1.,2.*turn)*smoothstep(4.36,4.50,vPlasterLocal.z)${Vi};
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



      float nearEave=(1.-smoothstep(.06,.42,4.39-vPlasterLocal.z))*step(vPlasterLocal.z,4.43)${Vi};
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
      ${_m}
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


${hh}
${ph}

${dh}
${wm}

${uh}

${mh}


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z)${Vi});
      ${k5?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${xh.rear},${xh.front},front),4.16,smoothstep(.055,.14,fw));
        float band=smoothstep(eaveEdge-fw,eaveEdge+fw,zb)*step(zb,4.43)*longWall${Vi};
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var z5={z:.958,top:4.55},L5={z:.99,top:4.538};function wh({v:e,tri:t,grain:o}){let n=Fo[0],a=(n.x[0]+n.x[1])/2,r=9794382,i=7096885,s=(p,f,l,_,y)=>{t(p,f,l,y),t(p,l,_,y)};function d(p,f,l,_,y,E,x,S,g,m,w=!1){let k=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,L])=>{let T=u*y/2,R=L*E/2,A=p(f+T,l+R,_+z);return A.uv=w?[R+l,T+f+z,.8]:[T+f,R+l+z,.8],A}),b=k(0),M=k(x);o(z=>z.uv),s(...M,S),s(...b.slice().reverse(),g);for(let z=0;z<4;z++){let u=(z+1)%4;s(b[z],b[u],M[u],M[z],z===2?m:g)}o(null)}function h(p,f){let l=-6.91+.558*f,_=4.218,y=.683*f,E=(b,M=0)=>{let z=.043-M;return[p(l-z,_+M,b),p(l+z,_+M,b),p(l+z,_+.144,b),p(l-z,_+.144,b)]},x=E(.01),S=E(.244),g=E(.25,.005);for(let b of[0,1,3]){let M=(b+1)%4;o(z=>[z.z+y,(b?z.y:z.x)+.59*y,.8]),s(x[b],x[M],S[M],S[b],i),s(S[b],S[M],g[M],g[b],r)}let m=.33*Math.sin(f*2.64);o(b=>{let M=b.x-a-l,z=M/.038+m;return[y+1.6*M,.37*y+.87*(b.y-_)-.016*z*z,.9]});let w=g[0],k=g[3];for(let b=1;b<=4;b++){let M=g[0].clone().lerp(g[1],b/4),z=g[3].clone().lerp(g[2],b/4);s(w,M,z,k,r),w=M,k=z}o(null)}function v(){let p=(f,l,_)=>e(a+f,l,n.hinge[1]+_);for(let f=0;f<23;f++)h(p,f);c(e,z5)}function c(p,{z:f,top:l}){let _=-5.355,y=0;for(;_<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(y*2.39)),8.285-_),x=l+.006*Math.sin(y*1.73),S=.004*Math.sin(y*3.1+.6);d(p,_+E/2,(x+l-.08)/2,f-.03+S,E+.001,x-l+.08,.03,[10324588,10982517,9732452][y%3],8219731,11574396),_+=E,y++}d(p,1.465,l-.041,f-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:v,rear:()=>c((p,f,l)=>e(2.93-p,f,-7.025-l),L5)}}function yh(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),n=e.getY(t),a=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;n>a&&n>4.3&&e.setY(t,a)}}var Pn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},yr={v:.508,height:.056,run:.42};function bh(e){let{position:t,uv:o}=e.attributes,n=e.index,a=new Set,r=new Set;for(let s=0;s<n.count;s+=3){let d=[n.getX(s),n.getX(s+1),n.getX(s+2)],h=d.every(v=>(t.getX(v)<-4.95||t.getX(v)>7.87)&&t.getY(v)>4.3&&o.getY(v)>.74&&o.getY(v)<.775);d.forEach(v=>(h?a:r).add(v))}let i=0;for(let s of a)if(!r.has(s)){let d=t.getX(s),h=t.getY(s),v=t.getZ(s),c=h+.8167*Math.abs(v+3.5125)-8.057,p=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);o.setXY(s,v*yr.run,yr.v+yr.height*Math.min(1,Math.max(0,p>.9?.5+c*3.2:p*.5))),i++}return{count:i,shared:a.size-i}}function _h(e){let{position:t,uv:o}=e.attributes,n=e.index,a=p=>{let f=t.getX(p),l=t.getY(p),_=t.getZ(p);return(f<Pn.x[0]||f>Pn.x[1])&&l>Pn.y[0]&&l<Pn.y[1]&&_>Pn.z[0]&&_<Pn.z[1]},r=p=>t.getX(p)>7.89&&t.getY(p)>.004&&t.getY(p)<.09&&t.getZ(p)>-5.85&&t.getZ(p)<-4.57,i=p=>t.getX(p)>7.88&&t.getX(p)<7.915&&t.getZ(p)>.705&&t.getZ(p)<.74&&t.getY(p)>3.9&&t.getY(p)<4.74,s=new Set,d=new Set,h=0,v=0;for(let p=0;p<n.count;p+=3){let f=[n.getX(p),n.getX(p+1),n.getX(p+2)];if(f.every(r)){for(let _=1;_<3;_++)n.setX(p+_,f[0]);h++}if(f.every(i)){for(let _=1;_<3;_++)n.setX(p+_,f[0]);v++}let l=f.every(a)?s:d;f.forEach(_=>l.add(_))}let c=0;for(let p of s)if(!d.has(p)){let f=t.getX(p),l=t.getY(p),_=t.getZ(p);o.setXY(p,(f+_)*yr.run,yr.v+yr.height*(l-Pn.y[0])/(Pn.y[1]-Pn.y[0])),c++}return{count:c,shared:s.size-c,planks:h,ribbons:v}}function Sh(e,t,o,n=[],a=!1,r=!0){let i=(b,M,z)=>new e.Vector3(b,M,z),s=[],d=[],h=[],v=null;function c(b,M,z,u){let L=new e.Color(u);for(let T of[b,M,z])s.push(T.x,T.y,T.z),d.push(L.r,L.g,L.b),v?h.push(...v(T)):h.push(0,0,0)}function p(b,M,z,u){let L=M.clone().sub(b).normalize(),T=L.clone().cross(Math.abs(L.z)<.9?i(0,0,1):i(0,1,0)).normalize(),R=L.clone().cross(T),A=D=>T.clone().multiplyScalar(z*Math.cos(D*Math.PI/3)).addScaledVector(R,z*Math.sin(D*Math.PI/3));for(let D=0;D<6;D++){let N=A(D),O=A(D+1),H=b.clone().add(N),P=M.clone().add(N),F=b.clone().add(O),G=M.clone().add(O);c(H,F,P,u),c(F,G,P,u),c(M,P,G,u)}}function f(b){let M=new e.BufferGeometry;M.setAttribute("position",new e.Float32BufferAttribute(s,3)),M.setAttribute("color",new e.Float32BufferAttribute(d,3)),M.computeVertexNormals(),M.computeBoundingBox(),M.computeBoundingSphere();let z=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});M.setAttribute("mill",new e.Float32BufferAttribute(h,3)),z.customProgramCacheKey=()=>"painted-sills",z.onBeforeCompile=L=>{L.uniforms.uWoodTile=pt,L.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),L.fragmentShader=Ct+`varying vec3 vMill;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(z),ir(z);let u=new e.Mesh(M,z);return u.name=b,u.userData.doorHardware=!1,u.userData.houseWarp=!0,u.userData.keepPainted=!0,u.receiveShadow=!0,o.add(u),u}let l=b=>{let M=b.geometry.boundingBox;return M.max.x-M.min.x<M.max.z-M.min.z?"gable":M.min.z>-3.52?"front":"rear"},_=0;function y(b,M,z,{door:u,pair:L,wall:T,underEave:R,sunk:A=0}){let D=M/2,N=z/2,O=u?.092:.066,H=[4601385,11045210,7760717,11835493,5589042];function P($,W,B,I,Z,ae,ee,te=H){let j=Z/2,J=Math.min(.011,j*.42),re=[[-j,ae],[-j,ee-J],[-j+J,ee],[j-J,ee],[j,ee-J],[j,ae]],Q=++_*.381;function ne(le){return re.map(([pe,ve])=>{let me=$?b(W+pe,B+le,ve):b(W+le,B+pe,ve);return me.boardUV=[le+Q,pe+ve*.46+Q*.37,1],me})}let oe=ne(($?-1:1)*I/2),Y=ne(($?1:-1)*I/2);v=le=>le.boardUV;for(let le=0;le<5;le++)c(oe[le],oe[le+1],Y[le],te[le]),c(Y[le],oe[le+1],Y[le+1],te[le]),le>0&&le<5&&(c(oe[0],oe[le],oe[le+1],6047541),c(Y[0],Y[le],Y[le+1],7559744));v=null}let F=[3615524,7821113,5325358,8874305,4272676],G=D+(u?.006:-.025),U=2*(G+O);for(let $ of[-1,1]){let W=$*(G+O/2);P(!0,W,0,z,O,-.028,.053-A),P(!0,$*(G+.008),0,z,.016,.049,.067,F);for(let B of[N-.072,.082-N])p(b(W,B,.05),b(W,B,.058),.007,5193004)}if(R)T==="front"?(P(!1,0,N+.028,U,.056,-.026,.065),_+=2,P(!1,0,N+.064,U+.056,.022,.008,.094,F)):(_+=3,P(!1,0,N+.069,U+.104,.022,.008,.118,F));else{if(P(!1,0,N+.031,U,.062,-.026,.064),P(!1,0,N+.069,U+.044,.018,-.019,.077,F),P(!1,0,N+.095,U+.106,.034,-.025,u?.16:.108),L&&P(!0,0,0,z,.082,-.012,.063),u||L)return;P(!1,0,N+.117,U+.119,.013,.008,.116,F)}for(let $ of[-N*.685,N*.67]){let W=G-.011;p(b(W,$-.042,.071),b(W,$+.042,.071),.012,5784622),p(b(W,$+.028,.071),b(W,$+.043,.071),.013,12095838)}if(T==="front"){P(!1,0,-N-.026,U,.055,-.026,.053);return}P(!1,0,-N-.063,U-.071,.072,-.032,.054,F),P(!1,0,-N-.015,U+.102,.049,-.036,.157),P(!1,0,-N-.047,U+.067,.017,.021,.135,F);for(let $ of[-1,1]){let W=$*(D-.053),B=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],I=ee=>B.map(([te,j])=>b(W+ee*.025,te-N,j)),Z=I(-1),ae=I(1);for(let ee=1;ee<Z.length;ee++)c(Z[ee-1],ae[ee-1],Z[ee],5323305),c(ae[ee],ae[ee-1],Z[ee],6769974),ee>1&&(c(Z[0],Z[ee-1],Z[ee],5654063),c(ae[0],ae[ee-1],ae[ee],8480330))}}let E={front:"front",rear:"back"};function x(b,M){let z=ei.findIndex(([u,L,T,R,A])=>{let D=b==="gable"?M.z:M.x;return(b==="gable"?(u==="east"||u==="west")&&u==="east"==M.x>1.47:u===E[b])&&D>L-.01&&D<T+.01&&M.y>R&&M.y<A});return z<0?null:_a.value?.[z1(z)+(r?"":"_far")]??null}let S={11:[4601385,9072976,11835493],12:[6642800,9076104,10916995],13:[4864555,9072976,10783328],14:[4075558,9072976,11046498],15:[4601385,9072976,11835493],16:[4864555,8021064,11046498]};function g({pos:b,made:M,index:z}){let u=R=>{let A=i(b[R*3],b[R*3+1],b[R*3+2]);return A.boardUV=[M[R*3],M[R*3+1]*2.2,1],A},L=i(),T=i();v=R=>R.boardUV;for(let R=0;R<z.length;R+=3){let A=u(z[R]),D=u(z[R+1]),N=u(z[R+2]),O=L.subVectors(D,A).cross(T.subVectors(N,A)).normalize(),H=Math.round(M[z[R]*3+2]),[P,F,G]=S[H]??S[11],U=new e.Color(O.y<-.55?P:O.y>.55?G:F);O.y>-.55&&O.y<.55&&U.lerp(new e.Color(P),.35*Math.max(0,-O.y)/.55).lerp(new e.Color(G),.25*Math.max(0,O.y)/.55);let $=v;H===12&&(v=null),c(A,D,N,U.getHex()),v=$}v=null}function m(b,M,z){let u=M/2,L=z/2,T=u-.025-.011;for(let R of[-L*.685,L*.67])p(b(T,R-.042,.03),b(T,R+.042,.03),.012,5784622),p(b(T,R+.028,.03),b(T,R+.043,.03),.013,12095838)}let w=wh({v:i,tri:c,grain:b=>{v=b}}),k={};for(let b of[...n].sort((M,z)=>l(M).localeCompare(l(z)))){let H=function(U,$,W,B,I){let Z=W*.5,ae=[[-B,-.003],[-B,I-.005],[-B*.65,I],[B*.65,I],[B,I-.005],[B,-.003]],ee=ae.map(([J,re])=>U?O($+J,-Z,re):O(-Z,$+J,re)),te=ae.map(([J,re])=>U?O($+J,Z,re):O(Z,$+J,re)),j=U?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let J=0;J<5;J++)c(ee[J],ee[J+1],te[J],j[J]),c(te[J],ee[J+1],te[J+1],j[J])},M=l(b),z=k[M]??={start:s.length/3,count:0};if(!z.count&&a&&M!=="gable"){M==="front"?w.porch():w.rear();let U=Fo[M==="front"?0:1];y(($,W,B)=>i((U.x[0]+U.x[1])/2+U.side*$,(U.y[0]+U.y[1])/2+W,U.hinge[1]+U.side*B),U.x[1]-U.x[0],U.y[1]-U.y[0],{door:!0,sunk:M==="rear"?.035:0})}let u=b.geometry.boundingBox,L=u.getCenter(i()),T=u.getSize(i()),R=T.z>T.x,A=R?i(Math.sign(L.x-1.47),0,0):i(0,0,Math.sign(L.z+3.52)),D=i(0,1,0).cross(A),N=Math.max(T.x,T.z),O=(U,$,W)=>L.clone().addScaledVector(D,U).addScaledVector(A,W).setY(L.y+$),P=E1(L,T);p(O(-.038,P.at+.005,.036),O(.022,P.at+.005,.036),.009,6705206),p(O(.018,P.at+.005,.036),O(.03,P.at+.028,.04),.01,11962696),H(!0,0,.94*T.y,.016*N,.026),H(!1,P.at,.91*N,.009*P.size,.02);for(let U of[-1,1])H(!0,U*.452*N,.94*T.y,.012*N,.022),H(!1,U*.462*T.y,.92*N,.008*T.y,.023);let F=M==="rear"&&L.y<2.4&&L.x>3,G=x(M,L);G?(F?L.x<4.666&&g(G):m(O,N,T.y),F||g(G)):F?L.x<4.666&&y((U,$,W)=>O(U-N*.5,$,W),2*N,T.y,{pair:!0}):y(O,N,T.y,{wall:M,underEave:!R&&L.y>2.4}),z.count=s.length/3-z.start}s.length&&(f("window_beads").userData.sashRanges=k)}var{sin:Go,cos:Ta,PI:dn,min:br,max:ji,hypot:Eh}=Math,ec=2*dn,Lh=100,Th=200,T5={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},$e=T5,tc={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:s0.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:s0.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},Ah=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function Rh(e,t){let[o,n]=Ah(t),a=(h,v,c)=>[t.x[0]+h,t.y[0]+v,t.hinge[1]+t.side*c],r=[],i=e.count;e.shift=h=>{let v=a(...h);return r.push(v),v};function s(h,v){let c=e.index.length,p=a(...h);v();let f=0;for(let l=c;l<e.index.length;l+=3){let[_,y,E]=[0,1,2].map(x=>r[e.index[l+x]-i].map((S,g)=>S-p[g]));f+=_[0]*(y[1]*E[2]-y[2]*E[1])+_[1]*(y[2]*E[0]-y[0]*E[2])+_[2]*(y[0]*E[1]-y[1]*E[0])}if(f<0)for(let l=c;l<e.index.length;l+=3){let _=e.index[l+1];e.index[l+1]=e.index[l+2],e.index[l+2]=_}}function d(h,[v,c],p,f,{r:l=.005,id:_=1,kind:y=$e.wood,edges:E=[y,y],rows:x=4,dip:S=0,ends:g=!0}={}){let m=(p[0]+p[1])/2,w=(p[1]-p[0])/2,k=(v+c)/2,b=(R,A)=>S&&A>m?S*ji(0,1-((R-k)/(.4*(c-v)))**2)**2:0,M=(R,A,D)=>{let N=A-b(R,A);return h==="y"?[A,R,D]:[R,N,D]},z=l>0,u=z?[[[p[0]+l,f[1]],[p[1]-l,f[1]],y],[[p[1]-l,f[1]],[p[1],f[1]-l],$e.arris],[[p[1],f[1]-l],[p[1],f[0]+l],E[1]],[[p[1],f[0]+l],[p[1]-l,f[0]],$e.arris],[[p[1]-l,f[0]],[p[0]+l,f[0]],y],[[p[0]+l,f[0]],[p[0],f[0]+l],$e.arris],[[p[0],f[0]+l],[p[0],f[1]-l],E[0]],[[p[0],f[1]-l],[p[0]+l,f[1]],$e.arris]]:[[[p[0],f[1]],[p[1],f[1]],y],[[p[1],f[1]],[p[1],f[0]],E[1]],[[p[1],f[0]],[p[0],f[0]],y],[[p[0],f[0]],[p[0],f[1]],E[0]]],L=([R,A])=>[br(p[1]-l,ji(p[0]+l,R)),br(f[1]-l,ji(f[0]+l,A))],T=z?[[v,v+l,1,0],[v+l,c-l,x],[c-l,c,1,1]]:[[v,c,x]];e.id=_,s(M(k,m,(f[0]+f[1])/2),()=>{for(let[R,A,D]of u)for(let[N,O,H,P]of T)e.net(H,1,(F,G)=>{let U=[R[0]+(A[0]-R[0])*F,R[1]+(A[1]-R[1])*F],$=N+(O-N)*G;(P===0&&G===0||P===1&&G===1)&&(U=L(U)),e.put(M($,...U),$-k,U[0]-m,P===void 0?D:$e.arris)});if(g)for(let R of[v,c])e.net(1,1,(A,D)=>e.put(M(R,p[0]+l+A*2*(w-l),f[0]+l+D*(f[1]-f[0]-2*l)),A*2*w,D*(f[1]-f[0]),$e.end));if(g){let R=e.index.length;for(let A=R-6;A<R;A+=3){let D=e.index[A+1];e.index[A+1]=e.index[A+2],e.index[A+2]=D}}})}return{W:o,H:n,at:a,solid:s,stock:d}}function Mh(e,t,o){let{a:n,y:a,w:r,tall:i}=e,s=r+o;if(!i)return Array.from({length:t+1},(v,c)=>[n+s*Ta(c/t*ec),a+s*Go(c/t*ec)]);let d=Array.from({length:t-5},(v,c)=>[n+s*Ta(c/(t-6)*dn),a+.04+s*Go(c/(t-6)*dn)]),h=a-i-o;return[...d,d.at(-1),[n-s,h],[n-s,h],[n+s,h],[n+s,h],d[0]]}function A5(e,t,o){let n=tc[t.id],{W:a,H:r,solid:i,stock:s}=Rh(e,t),d=-.045,h=o&&Xa.value,v=0;n.planks.forEach((x,S)=>{let g=S===n.planks.length-1,m=g?a:v+x,w=.0011*Go(S*2.4+1);s("y",[.004,r],[v,m],[d-w,w],{r:o?.0058:0,id:S+1,edges:[S?$e.dark:$e.wood,g?$e.wood:$e.dark],rows:4}),v=m});for(let[x,S]of n.straps.entries()){let g=(n.ledges||n.straps)[x];s("a",[.046,a-.046],[g-n.ledge,g+n.ledge],[d-.03,d+.001],{r:o?.009:0,id:8+x,rows:4});let m=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],w=o?m:m.filter((k,b)=>[0,1,4,6,9,11,13].includes(b));if(e.id=20+x,i([.11,S,-.002],()=>{for(let k=0;k<(o?4:1);k++)e.net(w.length-1,1,(b,M,z,u)=>{let[L,T]=w[u],R=br(.0042,T*.45),A=.0062-.0016*L/.23,D=o?[[-T,-.002],[-T+R,A],[0,A+(L>.176?.0036:.0012)],[T-R,A],[T,-.002]][k+z]:[z?T:-T,.005];e.put([L,S+D[0],D[1]],L,D[0],$e.iron)})}),h?i([0,S,0],()=>Za(h.knuckle,([k,b,M])=>[k,S+b,M],e.put,e.index)):i([0,S,0],()=>e.turned([0,S,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],$e.iron,o?8:5)),o)for(let k of[.046,.118])i([k,S,.004],()=>e.turned([k,S,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],$e.iron,7));if(o)for(let k=0;k<5;k++){let b=.105+k*(a-.21)/4;i([b,g,d-.029],()=>e.turned([b,g,d-.029],[0,0,-1],[[0,.008],[.0046,0]],$e.iron,6))}}if(h){e.id=10;let x=h["brace_"+t.id];i([a/2,r/2,d-.011],()=>Za(x,([S,g,m])=>[S,g,d-m],e.put,e.index))}e.id=9,h?i([a/2,.03,.015],()=>{let{pos:x,index:S}=h.weather,g=[];for(let m=0;m<x.length;m+=3){let w=x[m]<0?.035+x[m]+.1:a-.01+x[m]-.1;g.push(e.put([w,x[m+1],x[m+2]],w-a/2,x[m+1],$e.wood))}for(let m of S)e.index.push(g[m])}):s("a",[.035,a-.01],[.006,o?.056:.05],[0,.028],{r:o?.004:0,id:9,rows:o?3:1,ends:o});let{light:c}=n,p=o?c.tall?30:28:14;for(let[x,S]of[[.001,1],[d-.001,-1]]){e.id=30+S;let g=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],m=0,w=g.map(([z])=>Mh(c,p,z));i([c.a,c.y,x],()=>e.net(g.length-1,w[0].length-1,(z,u,L,T)=>{L||(m=T?m+Eh(g[T][0]-g[T-1][0],g[T][1]-g[T-1][1]):0),e.put([...w[T][L],x+S*g[T][1]],z*(c.tall?1.05:.75),m,$e.turned)}));let k=Mh(c,p,.001),b=x+S*.003;i([c.a,c.y,x-S*.02],()=>{let z=e.put([c.a,c.y,b],0,0,$e.pane),u=k.map(([L,T])=>e.put([L,T,b],L-c.a,T-c.y,$e.pane));for(let L=1;L<u.length;L++)e.index.push(z,u[L-1],u[L])});let M=(z,u,L)=>s(z,u,[L-.0055,L+.0055],S>0?[b-.002,b+.0105]:[b-.0105,b+.002],{r:o?.003:0,id:40,kind:$e.turned,rows:1,ends:!1});c.tall?(M("y",[c.y-c.tall,c.y+.04+c.w],c.a),M("a",[c.a-c.w,c.a+c.w],c.y+.012)):(M("y",[c.y-c.w,c.y+c.w],c.a),M("a",[c.a-c.w,c.a+c.w],c.y))}let[f,l]=n.hand,_=o&&Xa.value;for(let[x,S]of[[.001,1],[d-.001,-1]]){e.id=50;let g=(w,k)=>i(k,()=>Za(_[w],([b,M,z])=>[f+b,l+M,x+S*z],e.put,e.index)),m=(w,k)=>1+(k<.45?(n.ring?.115:.05)*Ta((n.ring?4:6)*w):0);if(_?g(n.ring?"rose4":"rose6",[f,l,x+S*.004]):i([f,l,x],()=>e.turned([f,l,x],[0,0,S],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],$e.iron,o?20:8,m)),o){let w=l-.118;i([f,w,x],()=>e.turned([f,w,x],[0,0,S],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],$e.iron,18,k=>1/Eh(Ta(k)/.62,Go(k)/1.25)*1)),i([f,w,x],()=>e.turned([f,w+.006,x+S*.0046],[0,0,S],[[0,.0058],[2e-4,0]],$e.dark,10)),i([f,w,x],()=>e.net(1,1,(k,b)=>e.put([f+(k-.5)*(.004+.004*(1-b)),w-.013+b*.018,x+S*.0048],0,0,$e.dark)))}if(e.id=50+Lh,_)g("boss",[f,l,x+S*.033]),n.ring?g("ring",[f,l-.04,x+S*.028]):g("lever",[f-.07,l,x+S*.04]);else if(i([f,l,x+S*.019],()=>e.turned([f,l,x+S*.019],[0,0,S],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],$e.iron,o?12:6)),n.ring){let k=o?20:10,b=Array.from({length:k+1},(M,z)=>{let u=z/k*ec+dn/2;return[f+.046*Ta(u),l-.046+.006+.046*Go(u),x+S*(.03-.012*(1-Go(u)))]});i([f,l-.046,x+S*.03],()=>e.cord(b,M=>.0056+.0026*Go(dn*M)**4,$e.iron,o?6:4,null,[0,0,1]))}else{let w=o?15:6,k=Array.from({length:w+1},(b,M)=>{let z=M/w,u=ji(0,z-.8)/.2;return[f-.15*br(z/.8,1)-.013*Go(u*dn*.9),l+.01*Go(z*dn)-.005*z-.016*(1-Ta(u*dn*.9)),x+S*(.034+.01*Go(br(1,z*2.2)*dn/2))]});i([f-.07,l,x+S*.04],()=>e.cord(k,b=>b<.001||b>.999?4e-4:.0118-.0052*b+.0022*Go(dn*br(1,b/.8))**2,$e.iron,o?8:5,b=>1+.16*Ta(2*b),[0,0,1]))}}let y=d-.003,E=l+.064;if(s("a",[a-.315,a-(Xa.value?.049:.031)],[E-.0085,E+.0085],[y-.0085,y],{r:o?.0022:0,id:60+Th,kind:$e.iron,rows:2}),e.id=61,o){i([a-.315,E,d],()=>e.turned([a-.305,E,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],$e.iron,12));let x=a-.165;i([x,E+.012,d-.008],()=>e.cord([[x,E-.024,d+.002],[x,E-.024,d-.012],[x,E-.016,d-.0185],[x,E+.032,d-.0185],[x,E+.04,d-.012],[x,E+.04,d+.002]],.0048,$e.iron,6,null,[1,0,0]))}}function R5(e,t,o){let n=tc[t.id],{W:a,solid:r,stock:i}=Rh(e,t),s=-.045,d=n.hand[1]+.064;i("a",[-.055,a+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:$e.sill,rows:o?16:6,dip:o?.0085:.006});let h=o&&Xa.value;if(h){e.id=71;for(let c of n.straps)r([-.02,c-.04,0],()=>Za(h.pintle,([p,f,l])=>[p,c+f,l],e.put,e.index));r([a-.038,d,s-.015],()=>Za(h.keep,([c,p,f])=>[a-.018+c,d+p,s-f],e.put,e.index))}else o&&(e.id=71,i("y",[d-.038,d+.034],[a-.0275,a-.024],[s-.036,s-.004],{r:.001,id:71,kind:$e.iron,rows:1}),i("y",[d-.02,d-.009],[a-.04,a-.026],[s-.03,s-.003],{r:.002,id:71,kind:$e.iron,rows:1}),r([a-.038,d,s-.016],()=>e.cord([[a-.036,d-.014,s-.016],[a-.043,d-.008,s-.016],[a-.046,d+.006,s-.016]],c=>.0045-.0015*c,$e.iron,5,null,[0,0,1])));let v=Ur[t.id];e.shift=c=>c,G1(e,v,t.side,o)}function Dh(e,t,o){let n=ni();t(n,e,!0);let a=n.index.length;t(n,e,!1);let r=n.geometry(),i=r.index.array,s=new ye(i.slice(0,a),1),d=new ye(i.slice(a),1);return r.setIndex(s),r.computeBoundingBox(),r.computeBoundingSphere(),{geometry:r,lod:{near:s,far:null,on:"near",fine:[{error:o,index:d}]}}}var D5=e=>Dh(e,A5,.006),N5=e=>Dh(e,R5,.006),B5=`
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
${U1}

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
  c*=1.-.16*smoothstep(uDoorSize.y-.16,uDoorSize.y,p.y)*outer;
  float flat_=smoothstep(.6,.9,abs(n.z));
  float onBoard=outer>.5?1.:smoothstep(-.050,-.0465,p.z);
  return c*(1.-.56*flat_*onBoard*drContact(p.xy,step(.5,outer)));
}

`;function kh(e,t,o,n,a=null,r={}){let i=tc[e.id],[s,d]=Ah(e),h=Ur[e.id],v=(_,y,E,x)=>({value:new at(_,y,E,x)}),c=new $t({name:o?"door "+e.id+" still":e.paint}),p={uDoorAt:v(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new ke(s,d)},uDoorLight:v(i.light.a,i.light.y,i.light.w,i.light.tall),uDoorHand:v(...i.hand,i.ring?1:0,i.ledge),uDoorStop:{value:Xa.value?.stop?.0362:0},uDoorStraps:{value:new ke(...i.straps)},uDoorLedges:{value:new ke(...i.ledges||i.straps)},uDoorPale:{value:new K(...i.pale)},uDoorDeep:{value:new K(...i.deep)},uDoorLamp:{value:new K(h.x,h.y,h.z)},uDoorMoves:n,uLanternOn:er,uDoorHome:{value:new Le},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...r};c.onBeforeCompile=_=>{a&&(a.updateWorldMatrix(!0,!1),p.uDoorHome.value.copy(a.matrixWorld).invert()),Object.assign(_.uniforms,p,{uWoodTile:pt}),_.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+_.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${Lh}.?0.:own<${Th}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),_.fragmentShader=tr+Ct+li+B5+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},c.customProgramCacheKey=()=>"the doors",t(c);let f=c.onBeforeCompile,l=c.customProgramCacheKey.bind(c);return c.onBeforeCompile=(_,y)=>{f(_,y),_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},c.customProgramCacheKey=()=>l()+"-doors",ir(c,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),c}function Nh(e,t,o,n,a){let r={value:new K},i=D5(t),s=N5(t);e.geometry.dispose(),e.geometry=i.geometry,e.material=kh(t,o,!1,r,n,a);let d=new ze(s.geometry,kh(t,o,!0,r,n,a));d.name="IQ_door_"+t.id;for(let[h,v]of[[e,i.lod],[d,s.lod]])Object.assign(h.userData,{lod:v,houseWarp:!0,keepPainted:!0,basic:h.material,doorMoves:r.value,doorHardware:h!==e}),h.receiveShadow=!0;return e.userData.beside=d,n.add(d),[e,d]}var H5="6b5c3bb4",Bh={value:null},Ki=null;function oc(e="./",t=H5){return Ki||(Ki=(async()=>{let{MeshoptDecoder:o}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shell's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shell's reader")).MeshoptDecoder,a=await Re(()=>fetch(e+"shell.bin?v="+t).then(r=>{if(!r.ok)throw new Error("shell.bin "+r.status);return r.arrayBuffer()}),"the house's shell");return await n.ready,Bh.value=Ya(n,a),Bh.value})().catch(o=>(console.warn("the house's shell stays as the world file has it:",o),null)),Ki)}function _r(e,t,o=!1){let n=e?.[o&&e[t+"_lite"]?t+"_lite":t];if(!n)return null;let a=n.pos.length/3,r=new Float32Array(a*2),i=new Uint8Array(a*4).fill(255);for(let d=0;d<a;d++)r[d*2]=n.made[d*3],r[d*2+1]=n.made[d*3+1];let s=new Xe;return s.setAttribute("position",new ye(new Float32Array(n.pos),3)),s.setAttribute("uv",new ye(r,2)),s.setAttribute("color",new ye(i,4,!0)),s.setIndex(new ye(n.index,1)),s.computeVertexNormals(),s.computeBoundingBox(),s.computeBoundingSphere(),s}var W5=`
      { vec2 at_=vPlasterLocal.xy; float al_=dot(at_,vec2(.83,1.17)), h_=vPlasterLocal.z;
        float edge_=.40+.045*(hwNoise(vec2(al_*1.3,3.1))-.5)+.022*(hwNoise(vec2(al_*5.7,8.3))-.5)+.008*(hwNoise(vec2(al_*23.,h_*9.))-.5);
        float coat_=1.-smoothstep(edge_-.035,edge_+.045,h_);
        outgoingLight*=mix(vec3(1.),vec3(.905,.885,.865)*(.97+.06*hwNoise(at_*vec2(3.1,3.1)+h_*2.)),coat_);
        float lift_=smoothstep(.27+.05*hwNoise(vec2(al_*2.1,1.7)),.0,h_),spot_=smoothstep(.62,.80,hwNoise(vec2(al_*31.,h_*37.))*.65+hwNoise(vec2(al_*7.,h_*9.))*.35+.25*lift_);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(.80,.71,.60),coat_*lift_*(.30+.45*spot_)); }`;function Hh(e){let t=e.clone();return t.name=e.name+" plinth",t.onBeforeCompile=(o,n)=>{e.onBeforeCompile.call(e,o,n);let a=o.fragmentShader.lastIndexOf("#include <opaque_fragment>");if(a<0||!/vPlasterLocal/.test(o.fragmentShader)){console.warn("the plinth's coat has no anchor");return}o.fragmentShader=o.fragmentShader.slice(0,a)+W5+`
`+o.fragmentShader.slice(a)},t.customProgramCacheKey=()=>e.customProgramCacheKey()+"+plinth",t.userData.warped=!0,t}function nc(e){let t=e.attributes.position,o=e.attributes.uv,n=e.attributes.color.array,a=[74,67,60],r=[[0,1.1],[.42,.84],[.58,1.16],[1,.96]];for(let i=0;i<t.count;i++){let s=Math.min(1,Math.max(0,o.getY(i))),d=1;for(let p=1;p<r.length;p++)if(s<=r[p][0]){let[f,l]=r[p-1],[_,y]=r[p];d=l+(y-l)*(s-f)/(_-f);break}let h=t.getX(i),v=t.getZ(i),c=.5+.5*Math.sin(h*23.1+v*17.3)*Math.sin(h*7.7-v*11.9+1.3);d*=.94+.14*c;for(let p=0;p<3;p++)n[i*4+p]=Math.min(255,Math.round(a[p]*d+6*c));n[i*4+3]=255}return e.attributes.color.needsUpdate=!0,e}var P5="2cfa7caf",Yi={value:null},Xi=null;function ac(e="./interior/",t=P5){return Xi||(Xi=(async()=>{let{MeshoptDecoder:o}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shore's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shore's reader")).MeshoptDecoder,a=await Re(()=>fetch(e+"shore.bin?v="+t).then(r=>{if(!r.ok)throw new Error("shore.bin "+r.status);return r.arrayBuffer()}),"the shore's things");return await n.ready,Yi.value=Ya(n,a),Yi.value})().catch(o=>(console.warn("the shore's things stay as they were drawn:",o),null)),Xi)}var O5="32921a89",Wh={value:null},C5=65535;function F5(e,t){let o=1-Math.abs(e)-Math.abs(t),n=e,a=t;o<0&&(n=(1-Math.abs(t))*Math.sign(e||1),a=(1-Math.abs(e))*Math.sign(t||1));let r=Math.hypot(n,o,a)||1;return[n/r,o/r,a/r]}function I5(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),a=([i,s])=>new Uint8Array(t,4+o+i,s),r={};for(let[i,s]of Object.entries(n)){let d=new Uint8Array(s.count*8),h=new Uint8Array(s.count*4),v=new Uint8Array(s.tris*6);e.decodeVertexBuffer(d,s.count,8,a(s.at[0])),e.decodeVertexBuffer(h,s.count,4,a(s.at[1])),e.decodeIndexBuffer(v,s.tris*3,2,a(s.at[2]));let c=new Uint16Array(d.buffer),p=new Float32Array(s.count*3),f=new Float32Array(s.count*3),l=new Float32Array(s.count),_=new Float32Array(s.count);for(let x=0;x<s.count;x++){for(let S=0;S<3;S++)p[x*3+S]=s.box[S][0]+c[x*4+S]/C5*s.box[S][1];f.set(F5(h[x*4]/127.5-1,h[x*4+1]/127.5-1),x*3),l[x]=h[x*4+2]/255,_[x]=h[x*4+3]/255}let[,y,E]=i.match(/^([a-z]+)\d+([dp])$/);(r[y]??={d:[],p:[]})[E].push({name:i,pos:p,nrm:f,edge:l,crack:_,index:new Uint16Array(v.buffer),tris:s.tris})}for(let i of Object.values(r))for(let s of["d","p"])i[s].sort((d,h)=>d.name<h.name?-1:1);return r}var Zi=null;function Qi(e=!1,t="./",o=O5){return Zi||(Zi=(async()=>{let{MeshoptDecoder:n}=await Re(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the stones' reader"),a=typeof WebAssembly=="object"&&n.supported?n:(await Re(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the stones' reader")).MeshoptDecoder,r=await Re(()=>fetch(t+`shore-rocks-${e?"phone":"desk"}.bin?v=`+o).then(i=>{if(!i.ok)throw new Error("shore-rocks "+i.status);return i.arrayBuffer()}),"the lake's stones");return await a.ready,Wh.value=I5(a,r),Wh.value})().catch(n=>(console.warn("the lake's stones are carved here instead:",n),null)),Zi)}var{sin:ds,cos:q5,PI:Ph}=Math,G5={low:{top:.135,half:.918,from:8.1,pitch:.19666},high:{top:.25,half:.757,from:7.67,pitch:.18},x:1.466,thick:.045,gap:.007,set:.028,ground:-.85};function U5(e,t,o){let a=[[e-.003,0]];if(o>0)for(let r=0;r<=4;r++){let i=r/4*Ph/2;a.push([o-o*ds(i),o-o*q5(i)])}else a.push([.003,0],[0,.003]);return a.push([0,t-.004],[.004,t],[e-.003,t],[e,t-.003],[e,.003]),a}function $5(e,t,o,n,a,r,i,s,d,h=6){let v=U5(a,i,s),c=v.length,p=[];for(let f=0;f<=h;f++){let l=f/h,_=t+(o-t)*l,y=.0024*ds(Ph*l)+9e-4*ds(d*3.1)+.0011*(l-.5)*ds(d*5.3);p.push(v.map(([E,x])=>[_,r-x-y*(1-E/a*.4)-.0012*(E/a)*ds(d*7.7),-(n-E)]))}for(let f=0;f<h;f++)for(let l=0;l<c;l++){let _=p[f][l],y=p[f][(l+1)%c],E=p[f+1][(l+1)%c],x=p[f+1][l];e.push(_,y,E,_,E,x)}for(let[f,l]of[[p[0],!0],[p[h],!1]])for(let _=1;_<c-1;_++)e.push(...l?[f[0],f[_+1],f[_]]:[f[0],f[_],f[_+1]])}function ms(e,[t,o,n],[a,r,i]){let s=[t,a],d=[o,r],h=[n,i],v=(p,f,l)=>[s[p],d[f],h[l]],c=[[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]];for(let p of c){let f=p.map(([l,_,y])=>v(l,_,y));e.push(f[0],f[1],f[2],f[0],f[2],f[3])}}function V5(e,t){let o=[0,1,2].map(n=>e.slice(t).reduce((a,r)=>a+r[n],0)/(e.length-t));for(let n=t;n<e.length;n+=3){let[a,r,i]=[e[n],e[n+1],e[n+2]],s=a.map((v,c)=>r[c]-v),d=a.map((v,c)=>i[c]-v);[s[1]*d[2]-s[2]*d[1],s[2]*d[0]-s[0]*d[2],s[0]*d[1]-s[1]*d[0]].reduce((v,c,p)=>v+c*(a[p]+r[p]+i[p]-3*o[p]),0)<0&&(e[n+1]=i,e[n+2]=r)}}function Oh(){let e=[],t=G5,o=n=>{let a=e.length;n(),V5(e,a)};for(let[n,a]of[["low",t.ground],["high",t.low.top]]){let r=t[n],i=t.x-r.half,s=t.x+r.half,d=r.from+3*r.pitch;for(let f=0;f<3;f++){let l=r.from+f*r.pitch+(f?t.gap/2:0),_=r.from+(f+1)*r.pitch-(f<2?t.gap/2:0);o(()=>$5(e,i,s,_,_-l,r.top,t.thick,f===2?.017:0,f+(n==="high"?4:0)))}let h=-(d-t.set),v=r.top-t.thick,c=-7.62,p=-t.low.from;o(()=>ms(e,[i+.012,a,h],[s-.012,v,h+.022]));for(let f of[i+.006,s-.046])n==="low"?o(()=>ms(e,[f,a,h],[f+.04,v,c])):(o(()=>ms(e,[f,t.ground,p+.002],[f+.04,v,c])),o(()=>ms(e,[f,a,h],[f+.04,v,p+.002])));if(n==="low")for(let[f,l]of[[i+.006,t.x-t.high.half+.006],[t.x+t.high.half-.006,s-.006]])o(()=>ms(e,[f,v,p+.002],[l,r.top-.002,c]))}return e}function hs(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,h])=>h.isInterleavedBufferAttribute||h.isInstancedBufferAttribute||h.isGLBufferAttribute||!h.array||h.count!==o))return e;let n=t.map(([,h])=>({bytes:new Uint8Array(h.array.buffer,h.array.byteOffset,h.array.byteLength),size:h.itemSize*h.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),r=a.length-1,i=new(o>65535?Uint32Array:Uint16Array)(o),s=[],d=(h,v)=>{for(let{bytes:c,size:p}of n)for(let f=0,l=h*p,_=v*p;f<p;f++)if(c[l+f]!==c[_+f])return!1;return!0};for(let h=0;h<o;h++){let v=2166136261;for(let{bytes:p,size:f}of n)for(let l=h*f,_=l+f;l<_;l++)v=Math.imul(v^p[l],16777619);let c=(v^v>>>15)&r;for(;a[c]>=0&&!d(h,s[a[c]]);)c=c+1&r;a[c]<0&&(a[c]=s.length,s.push(h)),i[h]=a[c]}if(s.length>o*.9)return e;for(let[h,v]of t){let c=new v.array.constructor(s.length*v.itemSize);s.forEach((p,f)=>c.set(v.array.subarray(p*v.itemSize,(p+1)*v.itemSize),f*v.itemSize)),e.setAttribute(h,new ye(c,v.itemSize,v.normalized))}return e.setIndex(new ye(i,1)),e}function Ji(e,t){let o=new Xe;for(let[n,a]of Object.entries(e.attributes)){let r=a.itemSize,i=new a.array.constructor(t.length*3*r);t.forEach((s,d)=>i.set(a.array.subarray(s*r,(s+3)*r),d*3*r)),o.setAttribute(n,new ye(i,r,a.normalized))}return o}function rc(e,t,o,n){let a=new ze(t,o);a.name=n,a.castShadow=e.castShadow,a.receiveShadow=e.receiveShadow,a.userData={...e.userData},a.position.copy(e.position),a.quaternion.copy(e.quaternion),a.scale.copy(e.scale),e.parent.add(a)}function Ch({planks:e,house:t,slab:o,light:n,rear:a}){e.updateWorldMatrix(!0,!1);let r=t.matrixWorld.clone().invert().multiply(e.matrixWorld),i=new K;s(),a&&(h(),d()),hs(e.geometry);function s(){let v=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),c=v.attributes.position,p=[],f=-1e9,l=1e9;for(let x=0;x<c.count;x+=3){if([0,1,2].every(m=>(i.fromBufferAttribute(c,x+m).applyMatrix4(r),v0.old(i.x,i.y,i.z))))continue;let S=0,g=0;for(let m=0;m<3;m++)i.fromBufferAttribute(c,x+m).applyMatrix4(r),S+=i.x/3,g+=i.z/3;if(!(S>1.3&&S<3.16&&g>.62&&g<1.56)){p.push(x);continue}for(let m=0;m<3;m++)i.fromBufferAttribute(c,x+m).applyMatrix4(e.matrixWorld),f=Math.max(f,i.y),l=Math.min(l,i.y)}if(f<=-1e8)return;e.geometry.dispose(),e.geometry=Ji(v,p),l-=.23;let _=f-l,y=$d(o.w,_,o.d);y.applyMatrix4(new Le().makeBasis(o.x,new K(0,1,0),o.z).setPosition(o.at.x,l+_/2,o.at.z)),y.applyMatrix4(e.matrixWorld.clone().invert());let E=e.material.clone();n(E),Vd(E),rc(e,y,E,"IQ_door_step_stone")}function d(){let v=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=v.attributes.position,p=[],f=-1;for(let E=0;E<c.count;E+=3){let x=0,S=0,g=0;for(let m=0;m<3;m++)i.fromBufferAttribute(c,E+m).applyMatrix4(r),x+=i.x/3,S+=i.y/3,g+=i.z/3;if(x>.45&&x<2.5&&g<-7.62&&g>-8.8&&S<.3&&S>-.95){f<0&&(f=E);continue}p.push(E)}if(f<0)return;let l=Oh(),_=new Xe,y=r.clone().invert();for(let[E,x]of Object.entries(v.attributes)){if(E==="normal")continue;let S=x.itemSize,g=new Float32Array(l.length*S);l.forEach((m,w)=>{if(E==="position")i.set(...m).applyMatrix4(y),g.set([i.x,i.y,i.z],w*3);else for(let k=0;k<S;k++)g[w*S+k]=x.getComponent(f,k)}),_.setAttribute(E,new ye(g,S))}_.computeVertexNormals(),e.geometry.dispose(),e.geometry=Ji(v,p),rc(e,_,e.material,"IQ_back_steps")}function h(){let v=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=v.attributes.position,p=[],f=[];for(let E=0;E<c.count;E+=3){let x=0,S=0,g=0,m=1e9;for(let k=0;k<3;k++)i.fromBufferAttribute(c,E+k).applyMatrix4(r),x+=i.x/3,S+=i.y/3,g+=i.z/3,m=Math.min(m,i.y);(x>a.x[0]-.08&&x<a.x[1]+.08&&g>a.hinge[1]-.105&&g<a.hinge[1]+.035&&m>a.y[0]-.025&&S>a.y[0]+.01?f:p).push(E)}if(!f.length)return;let l=Ji(v,p),_=Ji(v,f);for(let E of[l,_])E.computeBoundingSphere(),E.computeBoundingBox();v!==e.geometry&&v.dispose(),e.geometry.dispose(),e.geometry=l;let y=e.material.clone();y.onBeforeCompile=e.material.onBeforeCompile,y.customProgramCacheKey=e.material.customProgramCacheKey,y.color.multiply(new lo(...a.tint)),y.name=e.material.name+"_frame",rc(e,_,y,"IQ_rear_door_frame"),hs(_)}}function Fh(e,t){let o=e.index,n=e.attributes.position;if(!o)return 0;let a=new Map,r=[],i=new Int32Array(n.count);for(let S=0;S<n.count;S++){let g=[n.getX(S),n.getY(S),n.getZ(S)],m=g.map(w=>Math.round(w*1e4)).join();a.has(m)||(a.set(m,r.length),r.push(g)),i[S]=a.get(m)}let s=r.length,d=(S,g)=>S<g?S*s+g:g*s+S,h=new Map;for(let S=0;S<o.count;S+=3)for(let g=0;g<3;g++){let m=i[o.getX(S+g)],w=i[o.getX(S+(g+1)%3)];m!==w&&h.set(d(m,w),(h.get(d(m,w))||0)+1)}let v=[...h].filter(([,S])=>S===1).map(([S])=>[Math.floor(S/s),S%s]),c=[...new Set(v.flat())],p=new Map;for(let[S,g]of v){let m=r[S],w=r[g].map((M,z)=>M-m[z]),k=Math.hypot(...w);if(k<2*.004)continue;let b=[];for(let M of c){let z=[r[M][0]-m[0],r[M][1]-m[1],r[M][2]-m[2]],u=(z[0]*w[0]+z[1]*w[1]+z[2]*w[2])/k/k;u*k<.004||(1-u)*k<.004||Math.hypot(z[0]-u*w[0],z[1]-u*w[1],z[2]-u*w[2])<.001&&b.push(M)}b.length&&p.set(d(S,g),b)}if(!p.size)return 0;let f=[],l=[...i],_=[],y=S=>r[l[S]],E=S=>{for(let g=0;g<3;g++){let m=S[g],w=S[(g+1)%3],k=S[(g+2)%3],b=y(m),M=y(w),z=p.get(d(l[m],l[w]))||p.get(S.cut?.[g]);if(!z)continue;let u=M.map((F,G)=>F-b[G]),L=u[0]**2+u[1]**2+u[2]**2,T=F=>((r[F][0]-b[0])*u[0]+(r[F][1]-b[1])*u[1]+(r[F][2]-b[2])*u[2])/L,R=z.map(F=>[T(F),F]).filter(([F])=>F>1e-4&&F<1-1e-4).sort((F,G)=>F[0]-G[0]);if(!R.length)continue;let[A,D]=R[R.length>>1],N=n.count+f.length,O=S.cut?.[g]??d(l[m],l[w]);f.push([m,w,A]),l.push(D);let H=[m,N,k],P=[N,w,k];H.cut=[O,void 0,S.cut?.[(g+2)%3]],P.cut=[O,S.cut?.[(g+1)%3],void 0],E(H),E(P);return}_.push(S[0],S[1],S[2])};for(let S=0;S<o.count;S+=3)E([o.getX(S),o.getX(S+1),o.getX(S+2)]);let x=n.count+f.length;for(let[S,g]of Object.entries(e.attributes)){let m=g.itemSize,w=new t(new g.array.constructor(x*m),m,g.normalized);for(let k=0;k<n.count;k++)for(let b=0;b<m;b++)w.setComponent(k,b,g.getComponent(k,b));f.forEach(([k,b,M],z)=>{let u=n.count+z;for(let L=0;L<m;L++)w.setComponent(u,L,S==="position"?r[l[u]][L]:w.getComponent(k,L)*(1-M)+w.getComponent(b,L)*M)}),e.setAttribute(S,w)}return e.setIndex(new t(new(x>65535?Uint32Array:Uint16Array)(_),1)),f.length}function Ih(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let n=new Map,a=Int32Array.from({length:o.count},(v,c)=>c),r=v=>{for(;a[v]!==v;)v=a[v]=a[a[v]];return v};for(let v=0;v<o.count;v++){let c=[o.getX(v),o.getY(v),o.getZ(v)].map(p=>Math.round(p*1e3)).join();n.has(c)?a[r(v)]=r(n.get(c)):n.set(c,v)}for(let v=0;v<t.count;v+=3){let c=r(t.getX(v));a[r(t.getX(v+1))]=c,a[r(t.getX(v+2))]=c}let i=new Map;for(let v=0;v<t.count;v+=3){let c=r(t.getX(v)),p=i.get(c)||i.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);p.n++;for(let f=0;f<3;f++){let l=t.getX(v+f);[o.getX(l),o.getY(l),o.getZ(l)].forEach((_,y)=>{p.lo[y]=Math.min(p.lo[y],_),p.hi[y]=Math.max(p.hi[y],_)})}}let s=v=>{let c=i.get(v),[p,f,l]=c.hi.map((_,y)=>_-c.lo[y]);return c.n<=24&&p<.4&&l<.4&&p>.1&&l>.1&&f>4},d=[];for(let v=0;v<t.count;v+=3)s(r(t.getX(v)))||d.push(t.getX(v),t.getX(v+1),t.getX(v+2));let h=(t.count-d.length)/3;return h&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),h}var qh={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var sc={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var el={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Aa={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ie={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var tl=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Gh=[],Uh=e=>{Gh.push(e)},$h=!1,Vh=()=>{$h=!0},At=e=>{for(let t of Gh)t(e);tl&&!$h&&window.parent.postMessage({isola:"v1",...e},location.origin)},Q5={opening:!1};function jh(e,t,o){return new Promise(n=>{let a=null,r=!1,i=()=>{clearTimeout(s),removeEventListener("message",d),n(a)},s=setTimeout(()=>{r||i()},2500);function d(h){h.origin!==location.origin||!h.data||(h.data.isola==="ack"?(r=!0,Q5.opening=!!h.data.opening):h.data.isola==="go"&&(h.data.world instanceof Blob&&(a=h.data.world),i()))}addEventListener("message",d),At({type:"hello",glb:e,build:t,bytes:o})})}var lc="isola-back",J5=10*6e4,Kh=()=>{try{return globalThis.sessionStorage}catch{return null}},ic=e=>Math.round(e*1e4)/1e4,ol=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function Xh(e,t=Kh(),o=Date.now()){if(!ol(e?.eye,3)||!ol([e.yaw,e.pitch],2))return!1;try{return t.setItem(lc,JSON.stringify({...e,eye:e.eye.map(ic),yaw:ic(e.yaw),pitch:ic(e.pitch),t:o})),!0}catch{return!1}}function Yh(e=Kh(),t=Date.now()){let o=null;try{o=JSON.parse(e.getItem(lc)),e.removeItem(lc)}catch{return null}return o&&ol(o.eye,3)&&ol([o.yaw,o.pitch],2)&&t-o.t>=0&&t-o.t<J5?{eye:o.eye,yaw:o.yaw,pitch:o.pitch,hour:Number.isFinite(o.hour)?o.hour:0,inside:!!o.inside,bench:!!o.bench}:null}function Zh({camera:e,fly:t,free:o}){let n=null;return{step(){if(!o())return;let a=e.position;n||={eye:[0,0,0]},n.eye[0]=a.x,n.eye[1]=a.y,n.eye[2]=a.z,n.yaw=t.yaw,n.pitch=t.pitch,n.inside=!!globalThis.HOUSE_WALK?.within},get last(){return n}}}async function Qh(e,{lookat:t,house:o,hours:n,stall:a=60,second:r=1e3}){let i=!1,s,d,h=async()=>{if(e.inside&&(await o.load(),i||o.state!=="ready"))return!1;let[c,p,f]=e.eye,l=Math.cos(e.pitch);if(t(c,p,f,c-Math.sin(e.yaw)*l,p+Math.sin(e.pitch),f-Math.cos(e.yaw)*l),e.hour){let _=await n();if(i)return!0;_?.set(e.hour)}return!0},v=new Promise(c=>{s=vi(a,()=>c(!1),r);let p=-1;d=setInterval(()=>{o.progress!==p&&(p=o.progress,s.heard())},r/4)});try{return await Promise.race([h(),v])}catch(c){return console.warn("not back where one was",c),!1}finally{i=!0,clearInterval(d),s.end()}}function Jh(e){let t=e.geometry,{position:o,uv:n}=t.attributes;if(n?.count!==288||o.count!==n.count)return null;let a=Array.from({length:32},()=>new K),r=new Uint8Array(32),i=new K,s=new ye(new Float32Array(n.count*3),3);for(let l=0;l<n.count;l++){let _=Math.round(31*n.getX(l));if(_<0||_>31)return null;n.getY(l)<.99&&(a[_].add(i.fromBufferAttribute(o,l).applyMatrix4(e.matrixWorld)),r[_]++)}if(r.some(l=>l!==8))return null;let d=new K(.006,0,.06),h=new Float32Array(32),v=new K,c=0,p=0,f=0;for(let l=0;l<a.length;l++){let _=Math.max(0,(l-2)/29),y=4*_*(1-_);a[l].multiplyScalar(1/r[l]).addScaledVector(d,Eo.smoothstep(_,.9,1)),l&&(i.subVectors(a[l],a[l-1]),h[l]=h[l-1]+i.length(),i.normalize(),v.addScaledVector(i,_-p),c+=i.y*(y-f)),p=_,f=y}if(Math.abs(c)<.01)return null;for(let l=0;l<n.count;l++){let _=Math.round(31*n.getX(l));s.setXYZ(l,Math.max(0,(_-2)/29),h[_],n.getY(l))}return t.setAttribute("cord",s),{eye:a[2],sag:v.divideScalar(c),tie:d}}var ep=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,tp=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var op="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Ct.includes(op))throw new Error("shore-wood: the read in wood-brush.js has changed");var np=Ct.replace(op,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:hn,cos:ca,PI:Ra,abs:zo,min:St,max:st,hypot:ps,floor:fc,sign:eg}=Math,Fe=(e,t,o)=>new K(e,t,o),ap={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},tg=1,og=2,rp=3,ng=4,sp=5,ag=6,ip=7,lp=8,cp=9,cc=10,rg=11,sg=12,ig=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],lg={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Sr=e=>e<=0?0:e>=12?13:e+.5,cg=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],fp=(e,t,o,n,a)=>t+.5*a*(o-e+a*(2*e-5*t+4*o-n+a*(3*(t-o)+n-e))),xs=(e,t)=>{if(e<0){let n=xs(0,t),a=xs(1,t);return n.map((r,i)=>2*r-a[i])}if(e>12){let n=xs(12,t),a=xs(11,t);return n.map((r,i)=>2*r-a[i])}if(e===0||e===12){let n=lg[e?1:-1][t];return[n[0],.0175,n[1]]}let o=ig[zo(e-6)][t];return[cg[e],o[0],o[1]]},fg=Array.from({length:7},(e,t)=>Array.from({length:15},(o,n)=>xs(n-1,t))),Uo=(e,t)=>{let o=St(12.99999,st(0,t*13)),n=St(11,st(0,o<1.5?0:fc(o-.5))),a=Sr(n),r=Sr(n+1),i=r-a,s=(o-a)/i,d=fg[e],h=(v,c)=>{let p=v?Sr(v)-Sr(v-1):1.5,f=v<12?Sr(v+1)-Sr(v):1.5,l=(d[v+1][c]-d[v][c])/p,_=(d[v+2][c]-d[v+1][c])/f;return(l*f+_*p)/(p+f)};return[0,1,2].map(v=>{let c=d[n+1][v],p=d[n+2][v],f=h(n,v)*i,l=h(n+1,v)*i,_=s*s,y=_*s;return(2*y-3*_+1)*c+(y-2*_+s)*f+(3*_-2*y)*p+(y-_)*l})},ug=(e,t)=>e<0?Uo(0,t).map((o,n)=>2*o-Uo(1,t)[n]):e>6?Uo(6,t).map((o,n)=>2*o-Uo(5,t)[n]):Uo(e,t),Cn=(e,t)=>{let o=St(5,fc(t)),n=t-o,a=[-1,0,1,2].map(r=>ug(o+r,e));return[0,1,2].map(r=>fp(a[0][r],a[1][r],a[2][r],a[3][r],n))},gs=(e,t)=>{let n=Cn(st(0,e-.004),t),a=Cn(St(1,e+.004),t),r=Cn(e,st(0,t-.05)),i=Cn(e,St(6,t+.05)),s=Fe(a[0]-n[0],a[2]-n[2],a[1]-n[1]);return Fe(i[0]-r[0],i[2]-r[2],i[1]-r[1]).cross(s).normalize().multiplyScalar(-1)},nl=e=>{let t=0,o=1;for(let n=0;n<24;n++){let a=(t+o)/2;Uo(4,a)[0]<e?t=a:o=a}return(t+o)/2},pn=.027,Da=(e,t,o=pn)=>{let n=Cn(e,t),a=gs(e,t);return Fe(n[0]-a.x*o,n[2]-a.y*o,st(.004,n[1]-a.z*o))},vs=e=>{let t=0,o=1;for(let n=0;n<24;n++){let a=(t+o)/2;Uo(6,a)[0]<e?t=a:o=a}return Uo(6,(t+o)/2)},mg=-.0605,Et={x:.48,w:.05,y:.058,t:.0175},up=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],mp=Et.y+Et.t+.018;function dp(e=!1){let{put:t,index:o,mesh:n}=or(Fe(1,1,1),e,900),[a,r]=ap.c,[i,s]=ap.axis,d=(x,S)=>S?Fe(x.x*i-x.z*s,x.y,x.x*s+x.z*i):Fe(a+x.x*i-x.z*s,.02+x.y,r+x.x*s+x.z*i),h=(x,S,g,m,w)=>w?o.push(x,g,S,x,m,g):o.push(x,S,g,x,g,m),v=(x,S)=>x*20+S,c=(x,S,g=0)=>{let m=st(0,St(1,(vs(st(-1.2,St(1.2,x)))[2]-S)/.2)),w=S<Et.y-.01?.3*st(0,1-st(0,zo(zo(x)-Et.x)-Et.w)/.07):0,k=.26*st(0,St(1,(zo(x)-.8)/.25));return st(.25,1-.38*m-w-k*(.4+.6*m))},p=e?26:46,f=.0062;for(let x of[1,-1])for(let S=0;S<6;S++)for(let g of[0,1]){let m=e?[0,.5,1]:[0,.33,.67,1],w=[],k=g?[...m.map(b=>[b,-pn-f*.8*(1-b),0]),[1,-pn-f*.8,1]]:[[0,-.001,1],[0,f-.0014,1],...m.map(b=>[b+(b?0:.02),f*(1-b),0])];for(let[b,M,z]of k){let u=[];for(let L=0;L<=p;L++){let T=L/p,R=T,A=St(6,S+b),D=Cn(R,A),N=gs(R,A),O=St(1,St(R,1-R)*14),H=g?M:M*O,P=Fe(D[0]+N.x*H,D[2]+N.y*H,st(g?.003:0,D[1]+N.z*H)),F=Fe(0,1,0).addScaledVector(N,-N.y).normalize(),G=g?z?F.clone():N.clone().multiplyScalar(-1):z?F.clone().multiplyScalar(-1).addScaledVector(N,.35):N.clone();G.normalize(),P.z*=x,G.z*=x;let U=D[0],$=(b-.5)*2,W=ps(...Uo(S+1,R).map((B,I)=>B-Uo(S,R)[I]))/2;u.push(t(d(P),d(G,1),[U,$*W,z?1:0,v(g?og:tg,S+(x<0?6:0))],[W,1,1.2,g?c(U,D[2])*(z?.62:1):z?.5:1]))}w.push(u)}for(let b=0;b+1<w.length;b++){if(!g&&b===1)continue;let M=g&&b===w.length-2?x>0:x>0!=!!g;for(let z=0;z<p;z++)h(w[b][z],w[b+1][z],w[b+1][z+1],w[b][z+1],M)}}function l(x,S,g,m,w,{r:k=.004,caps:b=[1,1],shade:M=()=>1,h:z=null}={}){let u=e?1:2,L=4*(u+1),T=[],R=[];for(let P=0;P<=S;P++)R.push(g(P/S));let A=0,D=R.map(([P,F],G)=>{let U=R[st(0,G-1)][0],$=R[St(S,G+1)][0],W=$.clone().sub(U).normalize(),B=F.clone().addScaledVector(W,-F.dot(W)).normalize();return[P,W,B,W.clone().cross(B)]}),N=R.reduce((P,F,G)=>P+(G?F[0].distanceTo(R[G-1][0]):0),0),O=(P,F)=>{let[G,U,$,W]=D[P],[B,I]=z?z(P/S):[m,w],Z=[],ae=St(k,B*.8,I*.8),ee=F?ae*.45:0;for(let te=0;te<4;te++)for(let j=0;j<=u;j++){let J=(te+j/u)*Ra/2,re=[1,-1,-1,1][te],Q=[1,1,-1,-1][te],ne=ca(J),oe=hn(J),Y=re*(B-ae-ee)+ne*ae,le=Q*(I-ae-ee)+oe*ae,pe=G.clone().addScaledVector($,Y).addScaledVector(W,le),ve=$.clone().multiplyScalar(ne).addScaledVector(W,oe).addScaledVector(U,F*.8).normalize();Z.push(t(d(pe),d(ve,1),[A-N/2,Y,le,x],[B,I,N/2,M(pe,ve)]))}return Z},H=St(.0035,N/S*.3);for(let P=0;P<=S;P++)if(P&&(A+=R[P][0].distanceTo(R[P-1][0])),P===0&&b[0])T.push(O(0,-1)),D[0][0]=D[0][0].clone().addScaledVector(D[0][1],H),T.push(O(0,0));else if(P===S&&b[1]){let F=D[S][0].clone();D[S][0]=F.clone().addScaledVector(D[S][1],-H),T.push(O(S,0)),D[S][0]=F,T.push(O(S,1))}else T.push(O(P,0));for(let P=0;P+1<T.length;P++)for(let F=0;F<L;F++)h(T[P][F],T[P][(F+1)%L],T[P+1][(F+1)%L],T[P+1][F]);for(let P of[0,1])if(b[P]){let F=T[P?T.length-1:0],[G,U]=D[P?S:0],$=U.clone().multiplyScalar(P?1:-1),W=t(d(G),d($,1),[(P?1:-1)*N/2,0,0,x],[m,w,N/2,M(G,$)]);for(let B=0;B<L;B++)P?o.push(W,F[B],F[(B+1)%L]):o.push(W,F[(B+1)%L],F[B])}}let _=Fe(0,0,1),y=Fe(0,1,0);{let x=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],S=x.length-1,g=k=>{let b=St(S-1e-6,k*S),M=fc(b),z=b-M,u=T=>x[st(0,St(S,T))];return[0,1].map(T=>fp(u(M-1)[T],u(M)[T],u(M+1)[T],u(M+2)[T],z))},m=k=>.026+.012*st(0,St(1,(zo(k)-.8)/.3)),w=k=>{let b=g(st(0,k-.01)),M=g(St(1,k+.01)),z=ps(M[0]-b[0],M[1]-b[1]);return[-(M[1]-b[1])/z,(M[0]-b[0])/z]};l(v(ip,0),e?40:70,k=>{let b=g(k),M=w(k),z=m(b[0]);return[Fe(b[0]+M[0]*z,b[1]+M[1]*z,0),_]},.0175,.03,{r:.006,h:k=>[.0175+.002*st(0,zo(k-.5)*2-.93)/.07,m(g(k)[0])]});for(let k of[1,-1])l(v(ip,k>0?1:2),9,b=>{let M=k>0?1:0,z=b*5.9+.05,u=Cn(M,z);return[Fe(u[0]-k*(.04-.006*b),u[2]+.012*(1-b),0),_]},.023,.016,{r:.004,shade:b=>c(b.x,b.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((x,S)=>{let g=nl(x);l(v(rp,S),e?18:30,m=>{let w=m*2-1,k=zo(w)*5.88,b=Da(g,k,pn+.0085);if(k<.9){let M=Da(g,.9,pn+.0085);b.y=st(b.y,M.y)}return b.z*=eg(w)||1,zo(w)<.02&&(b.z=0),[b,Fe(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:m=>c(m.x,m.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([x,S],g)=>{let m=w=>-.0585+.078*w*w+.002*hn(g*2.1);l(v(ng,g),e?6:12,w=>{let k=(w*2-1)*S;return[Fe(k+.008*hn(g*3),m(k),x*(1-.1*(k/S)**2)),_]},.048,.0065,{r:.0035,shade:(w,k)=>c(w.x,w.y+.03)*(k.y<-.3?.5:1)*(1-.22*st(0,(zo(w.z)-.2)/.06))})});{let x=mg,S=e?8:9,g=1,m=[],w=M=>{let z=nl(M);if(Da(z,0,pn).y>=x)return 0;let u=0,L=3;for(let T=0;T<22;T++){let R=(u+L)/2;Da(z,R,pn).y<x?u=R:L=R}return st(0,Da(z,u,pn).z-.002)},k=0,b=0;for(let M=0;M<1.2&&w(M)>.004;M+=.01)b=M;for(let M=0;M>-1.2&&w(M)>.004;M-=.01)k=M;for(let M=0;M<=S;M++){let z=k+(b-k)*M/S,u=w(z),L=[];for(let T=0;T<=g;T++){let R=(T/g*2-1)*u;L.push(t(d(Fe(z,x,R)),d(Fe(0,1,0),1),[z,R,0,v(sg,0)],[1,1,1,1]))}m.push(L)}for(let M=0;M<S;M++)for(let z=0;z<g;z++)h(m[M][z],m[M][z+1],m[M+1][z+1],m[M+1][z],!1)}{let x=e?7:10,S=.038,g=2.55,m=Fe(ca(g),0,hn(g)),w=Fe(0,1,0),k=Fe(-hn(g),0,ca(g)),b=Fe(-.22,-.0465+.078*.22*.22+S,-.012),M=v(cc,5),z=(L,T,R)=>{let A=T/x*Ra*2,D=w.clone().multiplyScalar(ca(A)).addScaledVector(k,hn(A));return[b.clone().addScaledVector(m,L).addScaledVector(D,R),D,A]},u=L=>.06+.042*(1-ca(L/x*Ra*2))/2;for(let L of[0,1]){let T=S-.0016*L,R=[],A=[],D=L?-1:1;for(let H=0;H<x;H++){let[P,F]=z(-.045,H,T),[G]=z(-.045+u(H),H,T),U=F.clone().multiplyScalar(D);R.push(t(d(P),d(U,1),[-.045,H/x,L,M],[1,1,1,1])),A.push(t(d(G),d(U,1),[-.045+u(H),H/x,L,M],[1,1,1,1]))}let N=t(d(b.clone().addScaledVector(m,-.045)),d(m.clone().multiplyScalar(L?1:-1),1),[-.045,0,L,M],[1,1,1,1]),O=[];for(let H=0;H<x;H++){let[P]=z(-.045,H,T);O.push(t(d(P),d(m.clone().multiplyScalar(L?1:-1),1),[-.045,H/x,L,M],[1,1,1,1]))}for(let H=0;H<x;H++){let P=(H+1)%x;h(R[H],R[P],A[P],A[H],!!L),o.push(...L?[N,O[H],O[P]]:[N,O[P],O[H]])}}}for(let x of[1,-1])l(v(rp,x>0?10:11),e?10:18,S=>{let g=(S*2-1)*.74,m=nl(g),w=3,k=6;for(let M=0;M<18;M++){let z=(w+k)/2;Cn(m,z)[2]<.029?w=z:k=z}let b=Da(m,w,pn+.021);return b.y=.029,b.z*=x,[b,y]},.0125,.0065,{r:.003,shade:S=>c(S.x,S.y)});for(let x of[1,-1]){let S=nl(x*Et.x),g=4,m=6;for(let k=0;k<18;k++){let b=(g+m)/2;Cn(S,b)[2]<Et.y?g=b:m=b}let w=Da(S,g,pn+.004).z;l(v(lp,x>0?1:0),12,k=>[Fe(x*Et.x,Et.y+.003*ca((k-.5)*Ra),(k*2-1)*w),Fe(1,0,0)],Et.w,Et.t,{r:.006,shade:(k,b)=>(b.y<-.3?.42:1)*(1-.34*st(0,(zo(k.z)-.28)/.13))});for(let k of[1,-1]){let b=vs(x*Et.x);l(v(lp,2+(x>0?2:0)+(k>0?1:0)),6,M=>{let z=M*Ra/2,u=b[2]-Et.y-.012;return[Fe(x*Et.x,Et.y+Et.t+.004+u*(1-ca(z))*.92,k*(w-.004-.07*(1-hn(z))+.01*M)),Fe(1,0,0)]},.0095,.009,{r:.003,h:M=>[.0095,.007+.009*hn(M*Ra)],shade:()=>.86})}}for(let x of[1,-1]){let S=(g,m,w)=>{let k=g,b=Uo(6,k),M=gs(k,5.9),z=ps(M.x,M.z)||1,u=Fe(M.x/z,0,M.z/z);return Fe(b[0]+u.x*m,b[2]+w,st(.012,b[1]+u.z*m)*x)};l(v(sp,x>0?0:1),e?30:54,g=>{let m=gs(g,5.9),w=ps(m.x,m.z)||1;return[S(g,-.0145,.0275),Fe(m.x/w,.12,x*m.z/w)]},.0295,.0265,{r:.007,shade:(g,m)=>{let w=m.z*x<-.3;return m.y<-.4?.5:w?.74:1}}),l(v(ag,x>0?0:1),e?30:54,g=>{let m=gs(g,5.8),w=ps(m.x,m.z)||1;return[S(g,.0065,-.0165),Fe(0,1,0).addScaledVector(Fe(m.x/w,0,x*m.z/w),-.12)]},.0125,.0085,{r:.006,shade:(g,m)=>m.y<-.4?.72:1})}for(let[x,S,g]of[[1,.945,1.225],[-1,.93,1.262]]){let m=e?5:9,w=e?4:8,k=z=>st(.003,vs(x*z)[1]-.03),b=(z,u)=>vs(x*z)[2]+.03+.008*(1-u*u),M=[];for(let z=0;z<=m;z++){let u=S+(g-S)*z/m,L=[];for(let T=0;T<=w;T++){let R=T/w*2-1,A=z===0?.035*(1-R*R):.035*(1-R*R)*(1-z/m)**2;L.push(t(d(Fe(x*(u+A),b(u,R),R*k(u))),d(Fe(0,1,.06*R).normalize(),1),[x*(u+A),R*k(u),0,v(cp,x>0?0:1)],[k(u),1,1.3,1-.3*st(0,zo(R)-.72)/.28]))}M.push(L)}for(let z=0;z<m;z++)for(let u=0;u<w;u++)h(M[z][u],M[z][u+1],M[z+1][u+1],M[z+1][u],x<0);l(v(cp,x>0?2:3),e?6:12,z=>{let u=z*2-1;return[Fe(x*(S+.035*(1-u*u)),b(S,u)-.01,u*(k(S)+.006)),y]},.0125,.007,{r:.004,shade:(z,u)=>u.y<-.3?.5:.95})}for(let x of[1,-1]){let g=vs(.15),m=g[2]+.054,w=x*(g[1]-.016);l(v(sp,x>0?2:3),4,b=>[Fe(.15+(b-.5)*.17,m+.0045,w),_],.023,.0085,{r:.005});let k=b=>{let M=(b-.5)*1.36*Ra;return Fe(.15+.024*hn(M)*(1+.1*zo(b-.5)*2),m+.052-.03*ca(M),w)};l(v(cc,0),e?9:16,b=>[k(b),_],.0052,.0046,{r:.0044}),l(v(cc,1),2,b=>[Fe(.15,m+.008+.016*b,w),_],.0064,.0064,{r:.006})}return up.forEach(([x,S,g,m],w)=>l(v(rg,w),e?9:22,k=>[Fe(x+(g-x)*k,mp+.002*hn(k*3.1),S+(m-S)*k),_],.015,.015,{r:.0145,shade:(k,b)=>b.y<-.5?.55:1,h:k=>{let b=st(0,St(1,(k-.7)/.13)),M=b*b*(3-2*b),z=st(0,(k-.965)/.035);return[(.0125+.0025*St(1,k/.08))*(1-M)+.05*M*(1-.22*z*z),.015*(1-M)+.0052*M]}})),n()}var On=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},dg=[.17,-.92],hp=np+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${dg.map(On)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${On(Et.y+Et.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${On(Et.w)}-abs(abs(q.x)-${On(Et.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${On(mp)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${up.map(([e,t,o,n])=>`{ float f=(q.x-(${On(e)}))/${On(o-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${On(t)})-(${On(n-t)})*f)); }`).join(`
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
`;var et={c:{value:new K(0,.02,0)},axis:{value:new ke(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function pp(e,t={value:.02}){et.level=t,e.then(o=>{et.c.value.set(o.center[0],.02,o.center[1]);let n=0,a=[1,0];for(let r of o.polygon)for(let i of o.polygon){let s=i[0]-r[0],d=i[1]-r[1],h=s*s+d*d;h>n&&(n=h,a=[s,d])}et.axis.value.set(a[0],a[1]).normalize(),et.ready=!0}).catch(()=>{})}var Er=e=>2*Math.PI/e;function vp(e,t=et.level.value){et.heave.value=t-.02+.02*Math.sin(e*Er(4.3))+.008*Math.sin(e*Er(3.1)+1.3),et.roll.value=.021*Math.sin(e*Er(4.7)+.7)+.009*Math.sin(e*Er(3.3)),et.pitch.value=.012*Math.sin(e*Er(3.9)+2)+.005*Math.sin(e*Er(5)+.4)}function xp(e,t,o){t.updateWorldMatrix(!0,!1);let n=o&&Jh(t),a={value:t.matrixWorld.clone().invert()},r=e.onBeforeCompile;e.onBeforeCompile=i=>{r&&r.call(e,i),Object.assign(i.uniforms,{uBoatC:et.c,uBoatAxis:et.axis,uBoatHeave:et.heave,uBoatRoll:et.roll,uBoatPitch:et.pitch,uBoatInv:a}),n&&Object.assign(i.uniforms,{uEye:{value:n.eye},uSag:{value:n.sag},uTie:{value:n.tie}}),o||Object.assign(i.uniforms,{uBoatSea:et.level,uWoodTile:pt,uBoatLow:Jn,uBoatNone:Wt});let s=n?"varying vec3 vLay;":o?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";i.vertexShader=s+(n?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${n?ep:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),i.fragmentShader=s+(o?"":nr+hp)+i.fragmentShader.replace("#include <opaque_fragment>",(n?tp:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(n?"mooring":o?"rope":"hull-brushed")}var{sin:Fn,cos:al,PI:hg,abs:ws,min:pg,max:vg}=Math,ao=(e,t,o)=>new K(e,t,o),uc=hg*2,xt={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Lo={t:.335,w:.083,y:[.118,.283]},it={t:.372,w:.078,y:[.34,.418]},$o={r:.086,top:.876,foot:-1.25},Vo={r:.097,top:.868,tie:.735},Na={s:.092,t:.052,foot:-1.15},wo={s:.128,w:.04,y:[.04,.116],t:.7},bt={s:-2.894,w:.146,t:.392,board:.072,thick:.016,bear:.265,over:.022,sand:[.038,-.0099,.0484]},xg=(e,t)=>bt.sand[0]+bt.sand[1]*(e-bt.s)+bt.sand[2]*t,wp=200,sl=150,mc=100,gg=()=>{let e=[],[t,o]=xt.s,n=29,a=t,r=Array.from({length:n},(d,h)=>.15+.062*fn(h+3)),i=Array.from({length:n-1},(d,h)=>.007+.01*fn(h+71)),s=(o-t-i.reduce((d,h)=>d+h,0))/r.reduce((d,h)=>d+h,0);return r.forEach((d,h)=>{e.push({s:a+d*s/2,w:d*s/2,k:h}),a+=d*s+(i[h]||0)}),e};function yp(e=!1){let{piece:t,bolt:o,put:n,index:a,mesh:r}=or(ao(1,1,1),e,wp),[i,s]=Ie.centre,[d,h]=Ie.axis,v=ao(d,0,h),c=ao(-h,0,d),p=ao(0,1,0),f=(m,w,k)=>ao(i+d*m-h*w,k,s+h*m+d*w),l=1;for(let m of[-1,1])t(l++,f(xt.s[0]+.035,m*Lo.t,(Lo.y[0]+Lo.y[1])/2),f(xt.s[1]-.04,m*Lo.t,(Lo.y[0]+Lo.y[1])/2),p,(Lo.y[1]-Lo.y[0])/2,Lo.w,{rows:14,r:.012,dark:(w,k)=>w>.02?.62:k*m>0?.8:.92});l=10;for(let{s:m,w,k}of gg()){let b=u=>fn(k*7+u)-.5,M=xt.top-xt.thick/2+.004*b(1),z=xt.t;t(l++,f(m+.006*b(2),-z+.02*b(3),M+.003*b(4)),f(m-.006*b(2),z+.02*b(5),M-.003*b(4)),v,w,xt.thick/2,{rows:6,r:.009,dark:(u,L,T,R)=>ws(T)>z-.014?.5:(ws(R)>.5?.5:1)*(L>0?.55:1)})}l=50;for(let m of[-1,1]){let w=m<0?.42:-.36,k=(it.y[0]+it.y[1])/2;for(let[b,M]of[[xt.s[0]-.012,w-.004],[w+.004,xt.s[1]+.012]]){let z=fn(l*3)-.5;t(l++,f(b,m*it.t+.006*z,k),f(M,m*it.t-.006*z,k+.003*z),c,it.w,(it.y[1]-it.y[0])/2,{rows:16,r:.013,dark:(L,T)=>T>.01?.66:1});let u=Math.round((M-b)/.85);for(let L=0;L<u;L++)o(f(b+(M-b)*(L+.5)/u+.05*(fn(l*5+L)-.5),m*it.t,it.y[1]-6e-4),p,l*9+L-450)}}l=60;for(let m of[-1,1])for(let w of[-1,1])t(l++,f(m*Ie.end[0],w*Ie.end[1],Na.foot),f(m*Ie.end[0],w*Ie.end[1],Lo.y[0]+.004),v,Na.s,Na.t,{rows:6,r:.012,dark:(k,b,M)=>M>.52?.62:1});for(let m of[-1,1])t(l++,f(m*wo.s,-wo.t-.012*m,(wo.y[0]+wo.y[1])/2),f(m*wo.s,wo.t-.01*m,(wo.y[0]+wo.y[1])/2),v,wo.w,(wo.y[1]-wo.y[0])/2,{rows:9,r:.01,rake:.55,dark:(w,k,b)=>ws(b)<.44?.52:1});let _=60;for(let m of[-1,1])for(let w of[-1,1])o(f(m*(wo.s+wo.w-4e-4),w*Ie.middle,.078),v.clone().multiplyScalar(m),_++);l=66,t(l++,f(xt.s[0]+.023,-.417,.112),f(xt.s[0]+.023,.417,.112),p,.171,.02,{rows:4,r:.006,dark:m=>m>.15?.5:m<-.02?.7:.88});let y=(m,w)=>xg(m,w)+bt.over;for(let m of[-1,1]){let w=bt.s+m*(bt.w-bt.board)-.002*m,k=fn(m+41)-.5,b=M=>y(w,M)+bt.thick;t(l++,f(w,-bt.t+.006*k,b(-bt.t)+.002*k),f(w-.004*m,bt.t-.01*k,b(bt.t)-.002*k),v,bt.board-.006,bt.thick,{rows:4,r:.007,wear:1.1,dark:(M,z,u)=>ws(u)>bt.t-.012?.62:z<-.006?.58:1})}for(let m of[-1,1]){let w=m*bt.bear,k=-.07,b=y(bt.s,w),M=(b-k)/2;t(l++,f(bt.s-bt.w+.02,w,(k+b)/2),f(bt.s+bt.w-.02,w+.004*m,(k+b)/2),c,.052,M,{rows:4,r:.008,dark:(z,u)=>u>M-.006?.5:.42+.18*(u+M)/(2*M)})}l=mc;let E=[[.01,-.006],[-.008,.01]];[-1,1].forEach((m,w)=>t(l++,f(0,m*Ie.middle,$o.foot),f(E[w][0],m*Ie.middle+E[w][1],$o.top-.02*w),v,$o.r,$o.r,{round:!0,taper:.045,rows:14,r:.014,dark:(k,b,M)=>{let z=($o.foot+$o.top)/2+M;return z<.42&&z>.1&&b*m<0?.74:1}}));let[x,S]=Ie.mooring;t(l++,f(x,S,$o.foot),f(x-.004,S+.006,Vo.top),v,Vo.r,Vo.r,{round:!0,taper:.03,rows:14,r:.016,dark:(m,w,k)=>{let b=($o.foot+Vo.top)/2+k;return ws(b-Vo.tie+.03)<.075?.66:1}});let g=Yi.value?.[e?"hitch_light":"hitch"];if(g){let{pos:m,made:w,index:k,seams:b}=g,M=m.length/3,z=new Float32Array(M*3),u=ao(0,0,0),L=ao(0,0,0),T=ao(0,0,0),R=ao(0,0,0);for(let D=0;D<k.length;D+=3){let[N,O,H]=[k[D],k[D+1],k[D+2]];u.fromArray(m,N*3),L.fromArray(m,O*3).sub(u),T.fromArray(m,H*3).sub(u),R.crossVectors(L,T);for(let P of[N,O,H])for(let F=0;F<3;F++)z[P*3+F]+=R.getComponent(F)}for(let D=0;D<b.length;D+=2)for(let N=0;N<3;N++){let O=z[b[D]*3+N]+z[b[D+1]*3+N];z[b[D]*3+N]=z[b[D+1]*3+N]=O}let A=[];for(let D=0;D<M;D++){let[N,O,H]=[m[D*3],m[D*3+1],m[D*3+2]],[P,F,G]=[z[D*3],z[D*3+1],z[D*3+2]];A.push(n(f(x+N,S+H,O),ao(d*P-h*G,F,h*P+d*G),[w[D*3],w[D*3+1],0,sl],[.0135,.0135,1,w[D*3+2]]))}for(let D=0;D<k.length;D++)a.push(A[k[D]]);return r()}{let w=e?40:76,k=e?5:8,b=Vo.r*.985+.0135*.82,M=2.62,z=Math.atan2(.48-S,2.645-x),u=[],L=0,T=null,R=null;for(let N=0;N<=w;N++){let O=N/w,H=z-O*M*uc,P=ao(x+al(H)*(b+.004*Fn(O*40)),S+Fn(H)*(b+.004*Fn(O*40)),Vo.tie-.003-O*M*.0135*1.92+.004*Fn(H*2+1));u.push(P)}{let N=u[w],O=z-M*uc,H=ao(al(O),Fn(O),0),P=ao(Fn(O),-al(O),0);for(let F=1;F<=10;F++){let G=F/10;u.push(N.clone().addScaledVector(H,.016*Fn(G*2.4)).addScaledVector(P,.04*Fn(G*1.6)).add(ao(0,0,-.19*G*(.45+.55*G))))}}let A=[];u.forEach((N,O)=>{let H=f(N.x,N.y,N.z),P=u[pg(O+1,u.length-1)],F=u[vg(O-1,0)],G=f(P.x,P.y,P.z).sub(f(F.x,F.y,F.z)).normalize(),U=ao(0,0,0);R=(R||p.clone()).addScaledVector(G,-(R||p).dot(G)).normalize(),U.crossVectors(G,R),T&&(L+=H.distanceTo(T)),T=H;let $=O===u.length-1,W=O>u.length-3?1.22:1;for(let B=0;B<k;B++){let I=B/k*uc,Z=R.clone().multiplyScalar(al(I)).addScaledVector(U,Fn(I));A.push(n(H.clone().addScaledVector(Z,.0135*($?.55:W)),Z,[L,I,0,sl],[.0135,.0135,1,O<w?.86:1]))}});for(let N=0;N+1<u.length;N++)for(let O=0;O<k;O++){let H=A[N*k+O],P=A[N*k+(O+1)%k],F=A[(N+1)*k+O],G=A[(N+1)*k+(O+1)%k];a.push(H,P,F,P,G,F)}let D=(u.length-1)*k;for(let N=1;N+1<k;N++)a.push(A[D],A[D+N+1],A[D+N])}return r()}function bp(){let[e,t]=Ie.centre,[o,n]=Ie.axis,a=[],r=[],i=(c,p,f)=>a.push(e+o*c-n*p,f,t+n*c+o*p),s=(c,p,f,l,_,y)=>{let E=a.length/3;for(let x of[_,y])for(let[S,g]of[[c,f],[p,f],[p,l],[c,l]])i(S,g,x);for(let x of[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]])r.push(E+x[0],E+x[1],E+x[2],E+x[0],E+x[2],E+x[3])},d=(c,p,f,l,_,y=10)=>{let E=a.length/3;for(let x of[l,_])for(let S=0;S<y;S++){let g=S/y*Math.PI*2;i(c+f*Math.cos(g),p+f*Math.sin(g),x)}for(let x=0;x<y;x++){let S=(x+1)%y;r.push(E+x,E+y+x,E+S,E+S,E+y+x,E+y+S),x>1&&r.push(E+y,E+y+x,E+y+x-1)}};s(xt.s[0]+.01,xt.s[1]-.01,-xt.t+.01,xt.t-.01,Lo.y[0]+.006,xt.top-.012);for(let c of[-1,1])s(xt.s[0]+.01,xt.s[1]-.01,c*(it.t-it.w+.01),c*(it.t+it.w-.01),it.y[0]-.004,it.y[1]-.012);for(let c of[-1,1])d(0,c*Ie.middle,$o.r-.01,-.4,it.y[1]-.012);d(Ie.mooring[0],Ie.mooring[1],Vo.r-.01,-.4,it.y[1]-.012);for(let c of[-1,1])for(let p of[-1,1])s(c*Ie.end[0]-Na.s+.01,c*Ie.end[0]+Na.s-.01,p*Ie.end[1]-Na.t+.01,p*Ie.end[1]+Na.t-.01,-.4,Lo.y[0]+.01);let h=new Xe;h.setAttribute("position",new ht(a,3)),h.setIndex(r);let v=new ze(h,new $t({colorWrite:!1,depthWrite:!1,side:ct}));return v.name="Jetty shade",v.castShadow=!0,v.layers.set(ai),v.userData.shadowStatic=!0,v}var gp=[.04,-.92],rl=(()=>{let e=[],t=50;for(let o of[-1,1]){let n=o<0?.42:-.36;for(let[a,r]of[[xt.s[0]-.012,n-.004],[n+.004,xt.s[1]+.012]]){t++;let i=Math.round((r-a)/.85);for(let s=0;s<i;s++)e.push([a+(r-a)*(s+.5)/i+.05*(fn(t*5+s)-.5),o])}}return e})(),wg=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${gp[0]},${gp[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${it.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(it.t-it.w).toFixed(4)}+lean.y*up),${(it.t-it.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${Ie.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${($o.top-.02).toFixed(3)}-y)); if(q.y<${Ie.middle}) in_=max(in_,${$o.r}-length(a-lean*t));
  a=q-vec2(${Ie.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Vo.top.toFixed(3)}-y)); if(q.y<${Ie.mooring[1]}) in_=max(in_,${Vo.r}+.012*step(abs(t-${(Vo.tie-xt.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${wp-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${sl-.5}&&id<${sl+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.06*bnNoise(vec2(o.x*21.,o.y*2.)),      /* (the strands straight about it, as the line's are: a wobble of a third of a strand had painted them in zigzags, a snake's back at a stride) */k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);

    float fib=bnNoise(vec2(lay*26.+floor(lay)*7.,o.x*24.+o.y*.6)),fuzz=smoothstep(.74,.82,bnNoise(vec2(lay*41.,o.x*61.)))*back,worn=back*smoothstep(.45,.62,bnNoise(vec2(o.x*9.,floor(lay)*3.1)));
    c*=1.+.26*near*(fib-.5)*(1.-cleft); c=mix(c,vec3(.560,.455,.320),.34*near*fuzz); c=mix(c,vec3(.470,.360,.235),.30*worn*(1.-far));
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${mc-.5}&&id<${mc+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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

  if(kerb){ const vec2 KB[${rl.length}]=vec2[${rl.length}](${rl.map(([e,t])=>`vec2(${e.toFixed(4)},${t.toFixed(1)})`).join(",")}); float wp=0.;
    for(int i=0;i<${rl.length};i++){ vec2 b=KB[i]; if(b.y*q.y<0.) continue; float dx=q.x-b.x; if(abs(dx)>.20) continue; float my=bnHash(b*13.1);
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
`;function _p(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=n=>{o.call(e,n),Object.assign(n.uniforms,{uPierSea:t,uWoodTile:pt,uPierLow:Jn,uPierNone:Wt,uPierHour:ln}),n.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),n.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Z1+nr+wg+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function Sp(e,t){let{geometry:o}=e,{position:n,normal:a}=o.attributes;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements;if(Math.abs(r[1])+Math.abs(r[9])+Math.abs(r[4])+Math.abs(r[6])>.001||r[5]<=0)return;let i=1.538,s=.31,d=i+s,h=0;for(let v=0;v<n.count;v++){let c=n.getY(v)*r[5]+r[13];if(c>d||c<i-.002)continue;let p=n.getX(v)*r[0]+n.getZ(v)*r[8]+r[12],f=n.getX(v)*r[2]+n.getZ(v)*r[10]+r[14],l=i-t(p,f)+.045;if(!(l<=0||l>.61)){if(n.setY(v,n.getY(v)-l*(d-c)/(s*r[5])),a){let _=a.getX(v),y=a.getY(v)/(1+l/s),E=a.getZ(v),x=1/Math.max(1e-4,Math.sqrt(_*_+y*y+E*E));a.setXYZ(v,_*x,y*x,E*x)}h++}}return h&&(n.needsUpdate=!0,a&&(a.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),h}function Mp(e,t,o,n,a,r){let i=e.position,s=e._root3q,d=n.elements,h=i.array,v=s.array;if(!(h instanceof Int16Array&&i.normalized&&v instanceof Int16Array))return()=>null;let c=i.isInterleavedBufferAttribute?i.data.stride:i.itemSize,p=i.offset||0,f=o.x/32767,l=o.y/32767,_=o.z/32767,y=d[0]/32767,E=d[5]/32767,x=d[10]/32767,S=a<=2.04?[2.04]:[1,4,8];function g(m,w,k,b,M,z,u){for(let L=m;L<w;L++){let T=t[L],R=t[L+1];if(T===R)continue;let A=v[T*4+3]*(8/32767);if(!A)continue;let D=d[12]+v[T*4]*y,N=d[13]+v[T*4+1]*E,O=d[14]+v[T*4+2]*x,H=(v[4*T]+32768>>11)*32+(v[4*T+2]+32768>>11),P=k[H];if(!P){P=new Float64Array(2+S.length*4);for(let Z=0;Z<P.length;Z+=2)P[Z]=1/0,P[Z+1]=-1/0;k[H]=P,P.number=b.push(P)-1}u[L-m]=P.number,M[0]=Math.min(M[0],D),M[2]=Math.min(M[2],O),z[0]=Math.max(z[0],D),z[2]=Math.max(z[2],O);let F=0,G=0,U=0,$=0,W=0,B=0;for(let Z=T*c+p,ae=R*c+p;Z<ae;Z+=c){let ee=h[Z],te=h[Z+2];F=Math.min(F,ee),G=Math.max(G,ee),U=Math.min(U,te),$=Math.max($,te);let j=h[Z+1];W=Math.min(W,j),B=Math.max(B,j)}let I=l*Math.min(1,A);P[0]=Math.min(P[0],N+W*I),P[1]=Math.max(P[1],N+B*I);for(let Z=0;Z<S.length;Z++){let ae=Math.min(A,S[Z]),ee=2+Z*4;P[ee]=Math.min(P[ee],D+F*f*ae),P[ee+1]=Math.max(P[ee+1],D+G*f*ae),P[ee+2]=Math.min(P[ee+2],O+U*_*ae),P[ee+3]=Math.max(P[ee+3],O+$*_*ae)}}}return(m,w)=>{let k=[],b=S.map(()=>[]),M=[1/0,0,1/0],z=[-1/0,0,-1/0],u=new Uint16Array(w-m);g(m,w,[],k,M,z,u);for(let L of k)for(let T=0;T<S.length;T++){let R=new rt,A=2+T*4;R.min.set(L[A]-.39,L[0]-.19,L[A+2]-.39),R.max.set(L[A+1]+.39,L[1]+.02,L[A+3]+.39),b[T].push(R)}return{min:M,max:z,groups:b,knobs:r,tileOf:u}}}var Ep=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),kp={path_shale:.08,path_grass:.07,rod_fittings:.08},ys=[],Mr=new Ho;function zp(e){return ys.length=0,e.traverse(t=>{t.isMesh&&(kp[t.name]||t.userData.within)&&ys.push(t)}),ys}function dc(e,t,o){let n=e.geometry;return n.boundingSphere||n.computeBoundingSphere(),Mr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(Mr.center.x-t.x,Mr.center.z-t.z)-Mr.radius>e.userData.within:Mr.center.distanceTo(t)-Mr.radius>kp[e.name]*o}function Lp(e,t,o,n=()=>null,a=()=>[],r=null,i=()=>null,s=()=>null){let d=new Le,h=new Yt,v=[],c=new Le,p=new Yt,f=new K,l=new ke,_=0,y=[];function E(z,u,L,T){let R=y[_-1]||={at:new Le().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return u&&R.look&&R.at.equals(z)&&R.block===L&&R.bank===T&&(!L||L.solid)||(R.n++,R.at.copy(z),R.look=u,R.block=L,R.bank=T),R.n}let x=bi(new Le),S=new Map;function g(z,u){if(!z||!u)return z||u||null;let L=S.get(u);return(!L||L.bank!==z)&&S.set(u,L={bank:z,hides:T=>z.hides(T)||u.hides(T)}),L}function m(){for(;v.length;)v.pop().isolaOccluded=!1}function w(z,u=!1){if(r)for(let L of r.bodies)L.mesh.isolaRanges=!u&&z>0&&L.shown?.[z-1]||null;for(let L of t)L.mesh.isolaRanges=z>0&&L.runs?.[z-1]?.live?L.runs[z-1]:null}let k=e.onBeforeRender,b=e.onAfterShadows,M=e.onAfterRender;return e.onBeforeRender=function(z,u,L){k.apply(this,arguments),_++;let T=o.bladeView!==!1&&!o.lodRangeOff&&L.isPerspectiveCamera&&!L.isArrayCamera;T&&h.setFromProjectionMatrix(d.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));let R=T&&o.houseHides!==!1?n(L):null,A=T&&o.bankHides!==!1?s(L):null,D=g(A,R),N=o.bankBodies!==!1&&A?.things||null,O=T&&r?i(L):null,H=E(d,T,R,A);for(let G of t){let{mesh:U,c:$,width:W}=G;if(!$.cells)continue;let B=(G.runs||=[])[_-1]||={starts:new Int32Array($.cells.first.length),counts:new Int32Array($.cells.first.length),count:0,live:!1};if(B.live=!o.lodRangeOff,!B.live||!U.visible||U.isolaOccluded)continue;let I=$.cells.groups[W];(B.sight!==H||B.boxes!==I||B.culled!==U.frustumCulled||!Wu(B.pass,G.pass))&&(Pu(G,I,T&&U.frustumCulled?h:null,U.frustumCulled?D:null,B),B.sight=H,B.boxes=I,B.culled=U.frustumCulled,B.pass=G.pass),!B.count&&T&&U.frustumCulled&&(U.isolaOccluded=!0,v.push(U))}let P=null;if(r)for(let G of r.bodies){let{mesh:U}=G,$=G.shown||=[];T&&G.frame&&G.frame!==P&&(P=G.frame,p.setFromProjectionMatrix(c.copy(G.frame).invert().premultiply(d)),z?.getDrawingBufferSize&&o.roomLevels!==!1?(f.setFromMatrixPosition(L.matrixWorld).applyMatrix4(G.frame),f.grain=Cu.px/(.5*L.projectionMatrix.elements[5]*z.getDrawingBufferSize(l).y)):f.grain=0),T&&U.userData.early&&U.visible&&U.onBeforeRender(z,u,L);let W=T&&o.bodyRuns!==!1&&U.visible&&!U.isolaOccluded?r.pass(G,_-1,G.frame?p:h,G.indoors?O:g(G.frame||Ep(U)?null:N,G.house&&R?.solid?o.houseSelf===!1?null:R.self||null:R),G.frame?f:null,O||R&&!R.solid?0:H):null;$[_-1]=W,W&&!W.count&&(U.isolaOccluded=!0,v.push(U))}if(T&&ys.length&&z?.getDrawingBufferSize&&o.faint!==!1){f.setFromMatrixPosition(L.matrixWorld);let G=.5*Math.abs(L.projectionMatrix.elements[5])*(z.getRenderTarget()?.height||z.getDrawingBufferSize(l).y);for(let U of ys)U.visible&&!U.isolaOccluded&&dc(U,f,G)&&(U.isolaOccluded=!0,v.push(U))}let F=g(N,R?.solid?R:null);if(F)for(let{mesh:G,drift:U}of a())(F===R||!Ep(G))&&G.visible&&!G.isolaOccluded&&G.geometry.boundingBox&&F.hides(x.local(G,U))&&(G.isolaOccluded=!0,v.push(G));w(_,!0)},e.onAfterShadows=function(){m(),w(_),b&&b.apply(this,arguments)},e.onAfterRender=function(){M&&M.apply(this,arguments),_=Math.max(0,_-1),w(_)},()=>{m(),_=0,w(0)}}var yg=e=>e!==0&&(e&1)===0,Tp=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Ap=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function Rp(e,t,o,n,a,r){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let i=n+Math.min(e.getY(t),e.getY(t+1))*r.y-a;if(!(i>.05&&i<.8))return 0;for(let s=t;s<t+2;s++)e.setY(s,e.getY(s)-(i+.02)/r.y);return i}function Dp(e,t,o,n,a){let r=1/0,i=-1/0;for(let d=t;d<t+o;d++){let h=e.getY(d);h<r&&(r=h),h>i&&(i=h)}let s=n+r*a;return s>.03&&s<1&&(i-r)*a>.02?s+.02:0}function Np(e,t,o,n,a){if(!(n>.05&&n<1))return 0;let r=1/0,i=-1/0;for(let s=t;s<t+o;s++){let d=e.getY(s);d<r&&(r=d),d>i&&(i=d)}if(n+r*a>.06||(i-r)*a<.02)return 0;for(let s=t;s<t+o;s++)e.setY(s,e.getY(s)+n/a);return n}function Bp(e,t,o){let n=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<t.length;a++){let r=3*(t[a]+o[a]-2),i=r+3,s=r-6,d=r-3,h=0,v=0;for(let p=0;p<3;p++){let f=e[r+p]+e[i+p]-e[s+p]-e[d+p],l=e[i+p]-e[r+p];h+=f*f/4,v+=l*l}let c=Math.min(.8,.9*Math.sqrt(v)/Math.max(1,Math.sqrt(h)));for(let p=0;p<3;p++){let f=(e[r+p]+e[i+p])/2,l=f+c*(f-(e[s+p]+e[d+p])/2),_=.03*(e[i+p]-e[r+p]);e[r+p]=n(l-_),e[i+p]=n(l+_)}}}var bg=.27,_g=.23,hc=.22;function Hp(e,t,o,n){let a=0,r=[0,0,0,0];for(let i=o;i<n;){if(!yg(t[i*4+3])){i++;continue}let s=i*3;i+=8;let d=0,h=0,v=!1,c=0,p=0,f=0,l=0,_=0,y=0;for(let m=0;m<4;m++){let w=s+m*6,k=e[w+3]-e[w],b=e[w+4]-e[w+1],M=e[w+5]-e[w+2],z=(e[w]+e[w+3])/2,u=(e[w+1]+e[w+4])/2,L=(e[w+2]+e[w+5])/2;r[m]=Math.sqrt(k*k+b*b+M*M),r[m]>h&&(h=r[m]),m&&(d+=Math.sqrt((z-l)**2+(u-_)**2+(L-y)**2),k*c+b*p+M*f<0&&(v=!0)),c=k,p=b,f=M,l=z,_=u,y=L}if(!d||!v&&h<=bg*d&&r[3]<=hc*1.6*h)continue;a++;let E=Math.min(1,_g*d/h),x=0,S=0,g=0;for(let m=0;m<4;m++){let w=s+m*6,k=(e[w+3]-e[w])*x+(e[w+4]-e[w+1])*S+(e[w+5]-e[w+2])*g<0?-1:1,b=k*.5*E*(m===3&&r[3]>hc*h?hc*h/r[3]:1);for(let M=0;M<3;M++){let z=(e[w+M]+e[w+M+3])/2,u=b*(e[w+M+3]-e[w+M]);e[w+M]=Math.round(z-u),e[w+M+3]=Math.round(z+u)}x=e[w+3]-e[w],S=e[w+4]-e[w+1],g=e[w+5]-e[w+2]}}return a}async function Wp(e,t,o,n){let a=new Uint32Array(e.count+1),r=new Uint16Array(e.count),i=0;for(let s=0;s<e.count;s++){s&&!(s&16383)&&await n();let d=e.getX(s);a[s+1]=a[s]+d,r[s]=Math.round(t.getX(s)*65535),(!o||r[s]<32768||r[s]===65535)&&(i+=d)}return{fileStart:a,bph:r,capacity:i}}async function Pp(e,t,o,n,a=!1){let r=e.position,i=e.color,s=e._height4;if(Object.keys(e).length!==3||!r?.normalized||!i?.normalized||!s?.normalized||r.itemSize!==3||i.itemSize!==3||s.itemSize!==4||r.data?.stride!==4||i.data?.stride!==4||r.offset||i.offset||s.isInterleavedBufferAttribute||r.count!==i.count||r.count!==s.count||!(r.array instanceof Int16Array&&i.array instanceof Uint8Array&&s.array instanceof Uint8Array))return null;let d=r.array,h=i.array,v=s.array,c=t.length-1,p=t[c],f=a||p===r.count,l=f?d:new Int16Array(3*p),_=f?h:new Uint8Array(4*p);function y(E,x){let S=3*t[E],g=4*t[E];for(let m=E;m<x;m++){let w=4*t[m+1];for(let k=4*o[m];g<w;k+=4)l[S++]=d[k],l[S++]=d[k+1],l[S++]=d[k+2],_[g++]=h[k],_[g++]=h[k+1],_[g++]=h[k+2],_[g++]=v[k]}}for(let E=0;E<c;E+=8192)E&&await n(),y(E,Math.min(E+8192,c));return{position:new ye(l.subarray(0,3*p),3,!0),paint(E,x,S){let g=new t1(_.subarray(4*x,4*S),4);E.setAttribute("color",new qr(g,3,0,!0)),E.setAttribute("_height4",new qr(g,1,3,!0))}}}var Sg=2.823529411764706,Eg=2,Mg=130,pc=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Op(e,t,o=0,n=65536){let{nb:a,cnt:r,pat:i,root:s,phase:d,pos:h,hf:v,col:c}=e,p=new Uint32Array(a+1),f=new Map,l=new Map;for(let m=0;m<a;m++)p[m+1]=p[m]+r[m];let _=m=>i[m]*16+r[m],y=(m,w)=>(m+512)*1024+w+512,E=m=>[s[m*3]*1,s[m*3+2]*.68];for(let m=0;m<a;m++)if(d[m]<t){let[w,k]=E(m),b=y(Math.floor(w/256),Math.floor(k/256)),M=f.get(b);M||f.set(b,M=[]),M.push(m),M=l.get(_(m)),M||l.set(_(m),M=[]),M.push(m)}let x=new Float32Array(a);for(let m=0;m<a;m++)if(d[m]<t){let w=255;for(let k=p[m];k<p[m+1];k++)w=Math.min(w,v[k*4]);x[m]=w*Sg}let S=(m,w,k)=>{let b=s[m*3+1]*.033,M=Math.floor(w/256),z=Math.floor(k/256),u=0,L=0;for(let T=M-1;T<=M+1;T++)for(let R=z-1;R<=z+1;R++)for(let A of f.get(y(T,R))||[]){if(x[A]>600)continue;let D=s[A*3]*1-w,N=s[A*3+2]*.68-k,O=1/(D*D+N*N+900);u+=O*(s[A*3+1]*.033-x[A]),L+=O}return L?b-u/L:0},g=0;for(let m=0;m<a;m++){if(d[m]<t||d[m]>=n)continue;let[w,k]=E(m),b=pc(o+m),M=pc(o+m+1540483477),z=b*6.283185307179586,u=380+380*M,L=w+u*Math.cos(z),T=k+u*Math.sin(z),R=_(m),A=-1,D=1/0,N=Math.floor(L/256),O=Math.floor(T/256),H=S(m,w,k);if(H>Mg)continue;for(let B=0;B<=3&&(B-1)*256<D;B++)for(let I=N-B;I<=N+B;I++)for(let Z=O-B;Z<=O+B;Z++)if(Math.max(Math.abs(I-N),Math.abs(Z-O))===B)for(let ae of f.get(y(I,Z))||[]){if(_(ae)!==R)continue;let ee=Math.hypot(s[ae*3]*1-L,s[ae*3+2]*.68-T)+Eg*Math.abs(x[ae]-H);ee<D&&(D=ee,A=ae)}if(A<0){let B=l.get(R);if(!B)continue;A=B[Math.floor(M*B.length)]}let P=(pc(o+m+461845907)-.5)*.9,F=Math.cos(P),G=Math.sin(P),U=p[m]*4,$=p[A]*4,W=r[m]*4;for(let B=0;B<W;B+=4){let I=h[$+B],Z=h[$+B+2];h[U+B]=Math.round(F*I+G*Z),h[U+B+1]=h[$+B+1],h[U+B+2]=Math.round(F*Z-G*I),v[U+B]=v[$+B],c[U+B]=c[$+B],c[U+B+1]=c[$+B+1],c[U+B+2]=c[$+B+2]}g++}return g}var wc="ISOLA_meadow_codec",kg=843271497,xc=11,il=1<<xc,Cp=1<<23,ll=64,gc=ll+88,zg=0,Lg=1,Tg=11,Ag=12,Rg=13,Dg=14,Ng=24,Gp=32,Up=Gp+128,$p=Up+64,Vp=$p+48,Fp=Vp+8;var Ip=e=>e>>>1^-(e&1),Bg=255/720,jp=8192,dl=32768,Hg=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function cl(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function ul(e,t,o,n){return Math.round((o-(e[t]+e[t+1])*.5)*n)}function fl(e,t,o,n,a){let r=ul(e,t,o,a),i=o-.5-r*n,s=o+.5-r*n,d=i>e[t]?i:e[t],h=s<e[t+1]?s:e[t+1];return d<h?(e[t]=d,e[t+1]=h,!0):(e[t]=i,e[t+1]=s,!1)}var Wg=(e,t)=>e>>t&1&&e>>t+1===0;function vc(e,t,o,n,a,r,i){let s=new Float64Array(2),d=!1;for(let h=0;h<o;h++){if(Wg(i,h))continue;if(!d){cl(s,0,e[(t+h)*4+n]),d=!0;continue}let v=e[(t+h)*4+n],c=ul(s,0,v,r),p=Math.round(c*a+s[0]),f=Math.round(c*a+s[1]);if(v!==p&&(v!==f||f===p)||!fl(s,0,v,a,r))return 0}return 1}function Pg(e,t,o){let n=255;for(let r=0;r<o;r++)e[(t+r)*4]<n&&(n=e[(t+r)*4]);let a=0;for(let r=0;r<o;r++)e[(t+r)*4]===n&&(a|=1<<r);return a}function Og(e,t,o,n){let{nb:a,cnt:r,pat:i,root:s}=o,d=0,h=0,v=0;for(let p=0;p<a;p++){if(n.upTo&&o.phase[p]>=n.upTo)continue;let f=r[p]=e.res(zg,8,r[p]);i[p]=e.res(Lg+(f<9?f:9),0,i[p]),d=s[p*3]=e.res(Tg,d,s[p*3]),h=s[p*3+1]=e.res(Ag,h,s[p*3+1]),v=s[p*3+2]=e.res(Rg,v,s[p*3+2])}let c=new Uint32Array(a+1);for(let p=0;p<a;p++)c[p+1]=c[p]+r[p];qp(e,o,n,c,!0),t&&qp(t,o,n,c,!1)}function qp(e,t,o,n,a){let{nb:r,cnt:i,pat:s,phase:d,pos:h,hf:v,col:c}=t,p=e.enc,f=o.w,l=o.cw,_=o.cs,y=[o.step[0],o.step[2],o.step[1]],E=y.map(z=>1/z),x=new Float64Array(24),S=new Float64Array(32),g=new Float64Array(6),m=new Float64Array(3),w=[];for(let z of Object.keys(f)){let u=new Float64Array(256);f[z].forEach((L,T)=>{L&&L.forEach((R,A)=>R.forEach((D,N)=>{u[(T*4+A)*8+N]=D}))}),w[z]=u}let k=128,b=128,M=128;for(let z=0;z<r;z++){if(d[z]<jp!==a)continue;let u=n[z],L=i[z],T=s[z],R=T===0&&L===8?0:1,A=w[T],D=l[T],N=e.res(Dg+(L<9?L:9),3,p?Pg(v,u,L):0),O=e.res(Ng+R,5,p?vc(h,u,L,0,y[0],E[0],N)|vc(h,u,L,1,y[1],E[1],N)<<1|vc(h,u,L,2,y[2],E[2],N)<<2:0),H=0,P=0,F=0,G=!1;for(let W=0;W<L;W++){let B=(u+W)*4,I=N>>W&1,Z=I&&N>>W+1===0,ae=Gp+(R*8+(W<7?W:7))*8;if(Z)h[B]=e.res(ae+6,-H,h[B]),h[B+2]=e.res(ae+6,-F,h[B+2]),h[B+1]=e.res(ae+6,-P,h[B+1]);else{if(W===0)m[0]=0,m[1]=0,m[2]=0;else if(A){let J=x[0],re=x[1],Q=x[2],ne=W*32;for(let oe=1;oe<W;oe++){let Y=S[oe*4],le=S[oe*4+1],pe=S[oe*4+2],ve=A[ne+oe-1],me=A[ne+8+oe-1];J+=ve*Y-me*pe,Q+=ve*pe+me*Y,re+=A[ne+16+oe-1]*le+A[ne+24+oe-1]*S[oe*4+3]}m[0]=J,m[1]=re,m[2]=Q}else m[0]=x[(W-1)*3],m[1]=x[(W-1)*3+1],m[2]=x[(W-1)*3+2];for(let J=0;J<3;J++){let re=B+J;if(G&&O>>J&1){let Q=y[J],ne=e.res(ae+3+J,ul(g,J*2,m[J],E[J]),p?ul(g,J*2,h[re],E[J]):0),oe=ne*Q+g[J*2],Y=ne*Q+g[J*2+1],le=Math.round(oe),pe=Math.round(Y);if(le===pe)h[re]=le;else{let ve=(le+.5-oe)/(Y-oe),me=ve<0?0:ve>=1?7:Math.floor(ve*8);h[re]=le+e.res(Vp+me,0,h[re]-le)}}else h[re]=e.res(ae+J,Math.round(m[J]),h[re])}}let ee=h[B],te=h[B+1],j=h[B+2];if(x[W*3]=ee,x[W*3+1]=te,x[W*3+2]=j,W){let J=ee-x[0],re=j-x[2];S[W*4]=J,S[W*4+1]=te-x[1],S[W*4+2]=re,S[W*4+3]=Math.sqrt(J*J+re*re)}I&&(H+=ee,P+=te,F+=j),!Z&&(G?(O&1&&fl(g,0,ee,y[0],E[0]),O&2&&fl(g,2,te,y[1],E[1]),O&4&&fl(g,4,j,y[2],E[2])):(cl(g,0,ee),cl(g,2,te),cl(g,4,j),G=!0))}let U=-1;for(let W=0;W<L;W++){let B=(u+W)*4,I=N>>W&1,Z=Up+(R*8+(W<7?W:7))*4,ae;if(I&&U>=0)ae=e.res(Z,U,v[B]);else{let ee=-1,te=-1;for(let J=W-1;J>=0;J--){let re=v[(u+J)*4];if(re>0&&re<255){ee=J;break}te<0&&(te=J)}let j=ee>=0?1:2;if(ee<0&&(ee=te),ee>=0){let J=Math.round(v[(u+ee)*4]+Bg*(x[W*3+1]-x[ee*3+1]));J=J<0?0:J>255?255:J,ae=e.res(Z+j,J,v[B])}else ae=e.res(Z+3,0,v[B])}v[B]=ae,I&&U<0&&(U=ae)}let $=u*4;for(let W=0;W<L;W++){let B=(u+W)*4,I=R*8+(W<7?W:7),Z=$p+I*3,ae=D&&D[W],ee,te,j;if(W===0)ee=b,te=k,j=M;else if(ae){let Y=c[$],le=c[$+1],pe=c[$+2],ve=ae[0],me=ae[1],X=ae[2];te=Y+ve[W-1],ee=le+me[W-1],j=pe+X[W-1];for(let se=1;se<W;se++){let ce=$+se*4;te+=ve[se-1]*(c[ce]-Y),ee+=me[se-1]*(c[ce+1]-le),j+=X[se-1]*(c[ce+2]-pe)}}else te=c[B-4],ee=c[B-3],j=c[B-2];let J=e.res(Z+1,Math.round(ee),c[B+1]),re=J-ee,Q=_[I],ne=e.res(Z,Math.round(te+Q[0]*re),c[B]),oe=e.res(Z+2,Math.round(j+Q[1]*re),c[B+2]);c[B]=ne,c[B+1]=J,c[B+2]=oe,W===0&&(k=ne,b=J,M=oe)}}}function Kp(e){let t=0,o=()=>{let i=0,s=0,d;do d=e[t++],i+=(d&127)*2**s,s+=7;while(d&128);return i},n=new Uint32Array(Fp*gc),a=new Uint8Array(Fp*il),r=o();for(let i=0;i<r;i++){let s=o(),d=o(),h=0,v=0;for(let c=0;c<d;c++){h+=o();let p=o();n[s*gc+h]=p|v<<16,a.fill(h,s*il+v,s*il+v+p),v+=p}}return{fc:n,lut:a}}var ml=class{constructor(t,o,n){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=n,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let n=this.x,a=n&il-1,r=this.lut[t<<xc|a],i=this.fc[t*gc+r];if(n=(i&65535)*(n>>>xc)+a-(i>>>16),n<Cp){let h=this.buf;do n=(n<<8|h[this.p++])>>>0;while(n<Cp)}if(this.x=n,r<ll)return o+Ip(r);let s=r-ll,d=s>>2;return o+Ip(((4|s&3)<<d|this.raw(d))+ll-4)}};function Xp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==kg)throw new Error("meadow codec: not a packed meadow (or an older one)");let n=o.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));return a.body=8+n,a}function Cg(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Yp(e,t,o,n,a,r=!1){let i=Cg(o.nb,o.nv);for(let s=0;s<o.nb;s++)i.phase[s]=Hg(o.b0+s);return Og(new ml(e,n.rans,n.bits),a?new ml(e,a.rans,a.bits):null,i,t),r&&!a&&Op(i,jp,o.b0,r===!0?65536:r),Fg(i)}var Zp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Fg(e){let{nb:t}=e,o=new Int16Array(t*4),n=new Uint16Array(t*2),a=new Uint8Array(t*4),r=new Uint8Array(t*4);for(let i=0;i<t;i++)o[i*4]=e.root[i*3],o[i*4+1]=e.root[i*3+1],o[i*4+2]=e.root[i*3+2],n[i*2]=e.phase[i],a[i*4]=e.cnt[i],r[i*4]=e.pat[i];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:n.buffer,count:a.buffer,pattern:r.buffer}}function yc(e,t,o,n){let a=t instanceof Uint8Array?t:new Uint8Array(t),r=e.body+e.tablesLength+n.a,i={rans:a.subarray(r,r+n.aRans),bits:a.subarray(r+n.aRans,r+n.aRans+n.aBits)},s=null;if(o){let d=o instanceof Uint8Array?o:new Uint8Array(o);s={rans:d.subarray(n.b,n.b+n.bRans),bits:d.subarray(n.b+n.bRans,n.b+n.bRans+n.bBits)}}return{a:i,b:s}}function bc(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function Qp({o:e,mat:t,name:o,table:n,meshes:a,homeInverse:r,groundY:i,ground:s,footprint:d,half:h,maxWidth:v,knobs:c,rootQuant:p,windify:f,breathe:l,expanded:_}){let y=e.geometry,E=n.geometry||n.children[0]?.geometry,x=y.userData||{};At({type:"stage",stage:"expanding"});let S=x.patterns||[],g={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},m=!!y.attributes.color,w=g.root.count,k=y.attributes.position.count,b=performance.now();n.updateWorldMatrix(!0,!1);let M=(n.geometry?n:n.children[0]).matrixWorld,z=new K,u=Uint16Array.from({length:w},(X,se)=>g.pat.getX(se)),L=S.map(X=>X.join()===yi),T=S.map(X=>X.length/3),R=S.map(X=>X.join()===yi?h?Du:Ru:X),A=Eu(y,e.scale,r,s,d),D=h,{fileStart:N,bph:O,capacity:H}=await Wp(g.cnt,g.ph,D,l),P=new Int16Array(H*4),F=m?null:new Uint8Array(H*3),G=new Uint16Array(H),U=0,$=S.map(X=>Ap(Math.max(...X)+1,X,yi)),W=[],B=[],I=new Uint32Array(w+1),Z=new Float32Array(w*3);for(let X=0;X<w;X++){(X&16383)===0&&X&&await l({type:"stage",stage:"expanding",frac:.6*X/w});let se=Math.round(g.root.getX(X)*32767),ce=Math.round(g.root.getY(X)*32767),Me=Math.round(g.root.getZ(X)*32767);z.set(se,ce,Me).divideScalar(32767).applyMatrix4(M),Z[X*3]=z.x,Z[X*3+1]=z.y,Z[X*3+2]=z.z;let we=N[X+1]-N[X],Pe=O[X];if(I[X]=U,O[X]=Pe===65535?0:Pe,D&&O[X]>=dl)continue;let Ae=A(z.x,z.y,z.z,N[X],we,O[X]/65535),Ne=Ae?we:D?0:we&1;if(!Ne)continue;let _e=Ae?Su(z.x,z.y,z.z,r,i,y.attributes.position,N[X],e.scale):0;Ae&&!$[u[X]]&&(_e-=Dp(y.attributes.position,N[X],we,z.y+_e-i(z.x,z.z),e.scale.y)),Ae&&$[u[X]]&&(W.push(U),B.push(we),Rp(y.attributes.position,N[X],we,z.y,i(z.x,z.z),e.scale)),Ae&&(_e-=Np(y.attributes.position,N[X],we,z.y+_e-i(z.x,z.z),e.scale.y));let Te=ce+Math.round(_e*(32767/M.elements[5])),nt=Tp(Ae,we===8&&L[u[X]]);for(let Je=0;Je<Ne;Je++){let Ge=(U+Je)*4;P[Ge]=se,P[Ge+1]=Te,P[Ge+2]=Me,P[Ge+3]=nt,G[U+Je]=Pe}if(F){let Je=Math.round(g.col.getX(X)*255),Ge=Math.round(g.col.getY(X)*255),So=Math.round(g.col.getZ(X)*255);for(let kt=0;kt<Ne;kt++)F[(U+kt)*3]=Je,F[(U+kt)*3+1]=Ge,F[(U+kt)*3+2]=So}U+=Ne}I[w]=U,N[w]!==k&&console.warn("meadow repack: vertex count mismatch",N[w],k);let ae=X=>I[X+1]>I[X]&&P[I[X]*4+3]!==0;{let X=new K,se=new Ut,ce=new K;M.decompose(X,se,ce),Math.abs(se.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),p.c.value.copy(X),p.h.value.copy(ce)}y.attributes._height&&!y.attributes._height4&&(y.setAttribute("_height4",y.attributes._height),y.deleteAttribute("_height"));let ee={},te=X=>{let se=X.isInterleavedBufferAttribute?X.data.array:X.array,ce=X.itemSize,Me=X.isInterleavedBufferAttribute?X.data.stride:ce,we=X.isInterleavedBufferAttribute?X.offset:0,Pe=new se.constructor(U*ce);for(let Ae=0;Ae<w;Ae++){let Ne=I[Ae+1]-I[Ae];if(!Ne)continue;let _e=I[Ae]*ce,Te=N[Ae]*Me+we;for(let nt=0;nt<Ne;nt++,_e+=ce,Te+=Me)for(let Je=0;Je<ce;Je++)Pe[_e+Je]=se[Te+Je]}return new ye(Pe,ce,X.normalized)},j=await Pp(y.attributes,I,N,l,!D);if(j){ee.position=j.position,Bp(j.position.array,W,B);for(let X=0;X<w;X+=32768)Hp(j.position.array,P,I[X],I[Math.min(w,X+32768)]),await l()}else for(let[X,se]of Object.entries(y.attributes))ee[X]=U<k?te(se):se;D&&await l(),ee._root3q=new ye(P.subarray(0,U*4),4,!0),ee._phase=new ye(G.subarray(0,U),1,!0),F&&(ee.color=new ye(F.subarray(0,U*3),3,!0));let J=(X,se,ce)=>X.isInterleavedBufferAttribute?new qr(X.data,X.itemSize,X.offset+se*X.data.stride,X.normalized):new ye(X.array.subarray(se*X.itemSize,ce*X.itemSize),X.itemSize,X.normalized),re=E.userData||{},Q=Mp(ee,I,e.scale,M,v,c),ne=re.bladeChunks&&re.bladeChunks.length?re.bladeChunks:[{bladeStart:0,bladeCount:w}],oe=(X,se)=>z.set(X[se],X[se+1],X[se+2]).divideScalar(32767).applyMatrix4(M).toArray().map(Math.fround),Y=(X,se,ce)=>{if(!X.runs)return le(se,ce);let Me=Math.ceil(X.bladeCount/4),we=X.runs.slice(Math.floor((se-X.bladeStart)/Me),Math.ceil((ce-X.bladeStart)/Me)),Pe=we.map(Ne=>oe(Ne,0)),Ae=we.map(Ne=>oe(Ne,3));return{min:[0,1,2].map(Ne=>Math.min(...Pe.map(_e=>_e[Ne]))),max:[0,1,2].map(Ne=>Math.max(...Ae.map(_e=>_e[Ne])))}};function le(X,se){let ce=1/0,Me=1/0,we=1/0,Pe=-1/0,Ae=-1/0,Ne=-1/0;for(let _e=X*3;_e<se*3;_e+=3){let Te=Z[_e],nt=Z[_e+1],Je=Z[_e+2];ce=Math.min(ce,Te),Me=Math.min(Me,nt),we=Math.min(we,Je),Pe=Math.max(Pe,Te),Ae=Math.max(Ae,nt),Ne=Math.max(Ne,Je)}return{min:[ce,Me,we],max:[Pe,Ae,Ne]}}let pe=[];for(let X=0;X<ne.length;X++){let se=ne[X],ce=se.bladeStart+se.bladeCount,{min:Me,max:we}=Y(se,se.bladeStart,ce),Pe=se.max?[0,1,2].map(Te=>Math.max(se.max[Te]-we[Te],Me[Te]-se.min[Te],0)):[1,1,1],Ae=Math.ceil(se.bladeCount/4),Ne=D?I:N,_e=se.bladeStart;for(;_e<ce;){let Te=_e,nt=0;for(;Te<ce&&Te-_e<Ae;){let tt=Ne[Te+1]-Ne[Te];if(nt+tt>65535)break;nt+=tt,Te++}Te===_e&&(Te=_e+1);let Je=1048576,Ge=Q(_e,Te),{tileOf:So}=Ge,kt=new Float64Array(Te-_e),Ht=0,Xt=0,jn=0;for(let tt=_e;tt<Te;tt++)ae(tt)&&(kt[Ht++]=(So[tt-_e]*65536+O[tt])*Je+(tt-_e),Xt+=T[u[tt]]||0,jn+=R[u[tt]]?.length||0);kt.subarray(0,Ht).sort();let gn=new Uint16Array(Xt*3+jn),Do=new Float32Array(Ht),ga=new Uint32Array(Ht),Jo=new Uint32Array(Ht),Kn=Xt*3,Cs=I[_e],Fs=I[Te],Va=0,Or=0,Cr=Kn;Ge.first=new Uint32Array(Ge.groups[0].length+1).fill(Ht),delete Ge.tileOf;for(let tt=0;tt<Ht;tt++){let C=_e+kt[tt]%Je,q=O[C];for(;Or<=So[C-_e];)Ge.first[Or++]=tt;let V=S[u[C]],fe=I[C]-Cs;for(let Se=0;Se<V.length;Se++)gn[Va++]=fe+V[Se];Do[tt]=Math.fround(q/65535),ga[tt]=Va;let de=R[u[C]];for(let Se=0;Se<de.length;Se++)gn[Cr++]=fe+de[Se];Jo[tt]=Cr}let{min:Is,max:qs}=Y(se,_e,Te);for(let tt=0;tt<3;tt++)Is[tt]-=Pe[tt],qs[tt]+=Pe[tt];pe.push({vA:Cs,vB:Fs,index:gn,min:Is,max:qs,lodR1:Do,lodEnd:ga,slimEnd:Jo,whole:Kn,cells:Ge}),_e=Te}await l({type:"stage",stage:"expanding",frac:.6+.4*(X+1)/ne.length})}n.removeFromParent(),E.dispose(),_(),console.info(`meadow repack: ${w} blades, ${U+" of "+k+(D?" verts (phone: half the blades)":" verts")}, ${S.length} patterns, ${pe.length} sub-chunks (uint16) expanded in ${(performance.now()-b).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let ve=new K;e.matrixWorld.decompose(new K,new Ut,ve),t.vertexColors=!0,t.needsUpdate=!0,f(t,"blade",!0,ve.toArray(),!0,!0,!0);let me=[];pe.forEach((X,se)=>{let ce=new Xe;for(let[Pe,Ae]of Object.entries(ee))ce.setAttribute(Pe,J(Ae,X.vA,X.vB));j&&j.paint(ce,X.vA,X.vB),ce.setIndex(new ye(X.index,1)),X.index=null;let Me=new rt;Me.min.set(...X.min).divide(e.scale),Me.max.set(...X.max).divide(e.scale),ce.boundingBox=Me,ce.boundingSphere=Me.getBoundingSphere(new Ho),ce.userData=y.userData;let we;se===0?(we=e,e.geometry=ce):(we=new ze(ce,e.material),we.name=e.name+"_c"+se,we.userData=e.userData,we.castShadow=e.castShadow,we.receiveShadow=e.receiveShadow,e.parent.add(we),we.position.copy(e.position),we.quaternion.copy(e.quaternion),we.scale.copy(e.scale),a.push(we)),me.push(we),En.push({mesh:we,c:X})}),y.dispose(),console.info(`blades: ${me.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:o,cast:!1,receive:!0,response:"meadow"}}var bs=-3.52,Jp=.812,hl=.28,Ig=.015,{abs:qg,floor:e2,max:Gg,min:t2,round:o2}=Math;function Ug(e){let t=Pt.x[0]+.12,o=Pt.x[1]-.12,n=t2(bs-Pt.z[0],Pt.z[1]-bs)-.12,a=o2((o-t)/hl),r=o2((n-.06)/hl),i=new K,s=[],d=[],h=[0,1].map(()=>new Float32Array((a+1)*(r+1)).fill(1/0));for(let[v,c]of e)for(let p=0;p<v.count;p++){i.fromBufferAttribute(v,p).applyMatrix4(c);let f=qg(i.z-bs),l=e2((i.x-t)/hl),_=e2((f-.06)/hl),y=i.y+Jp*f,E=h[i.z>bs?1:0];for(let x of[l,l+1])for(let S of[_,_+1])x>=0&&x<=a&&S>=0&&S<=r&&(E[S*(a+1)+x]=t2(E[S*(a+1)+x],y))}return h.forEach((v,c)=>{let p=s.length/3,f=0;for(let l of v)l<1/0&&(f=Gg(f,l));if(f)for(let l=0;l<=r;l++)for(let _=0;_<=a;_++){let y=v[l*(a+1)+_],E=.06+(n-.06)*l/r;if(s.push(t+(o-t)*_/a,(y<1/0?y:f-.25)-Jp*E-Ig,bs+(c?E:-E)),_&&l){let x=p+l*(a+1)+_;d.push(x,x-1,x-a-1,x-1,x-a-2,x-a-1)}}}),{pos:s,index:d}}function n2(e,t,o){let n=new Le().copy(o.matrixWorld).invert(),a=[];e.traverse(h=>{let v=h.material?.name,c=h.isMesh&&h.geometry.attributes.position;c&&(v===t.materials.roofPaint1||v===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(h.updateWorldMatrix(!0,!1),a.push([c,n.clone().multiply(h.matrixWorld)]))});let{pos:r,index:i}=Ug(a);if(!i.length)return null;let s=new Xe;s.setAttribute("position",new ht(r,3)),s.setAttribute("normal",new ht(r.map((h,v)=>v%3===1?1:0),3)),s.setIndex(i);let d=new ze(s,new $t({color:3809557,side:ct}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,o.add(d),d}var $g=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:n,y:a,z:r},constant:i})=>n*(n>0?t.x:o.x)+a*(a>0?t.y:o.y)+r*(r>0?t.z:o.z)+i>=1e-6),_c=128,i2=2400,a2=2;function Vg(e,t=i2){let o=e.geometry,n=o?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&n&&!n.isGLBufferAttribute&&(n.isInterleavedBufferAttribute?n.data.array:n.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:n.count)>=t*3)}var jg=new Le;function r2(e,t,o,n=e.geometry.attributes.position,a=null){let r=(a?jg.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,i=t?t.length:n.count,s=n.isInterleavedBufferAttribute?n.data.array:n.array,d=n.isInterleavedBufferAttribute?n.data.stride:n.itemSize,h=n.offset||0,v=n.normalized?s instanceof Int16Array?1/32767:s instanceof Uint16Array?1/65535:s instanceof Int8Array?1/127:1/255:1,c=[];for(let p=0;p<i;p+=_c*3){let f=new rt,{min:l,max:_}=f;for(let y=p,E=Math.min(i,p+_c*3);y<E;y++){let x=(t?t[y]:y)*d+h,S=s[x]*v,g=s[x+1]*v,m=s[x+2]*v,w=r[0]*S+r[4]*g+r[8]*m+r[12],k=r[1]*S+r[5]*g+r[9]*m+r[13],b=r[2]*S+r[6]*g+r[10]*m+r[14];w<l.x&&(l.x=w),w>_.x&&(_.x=w),k<l.y&&(l.y=k),k>_.y&&(_.y=k),b<l.z&&(l.z=b),b>_.z&&(_.z=b)}c.push(f.expandByScalar(o))}return c}function l2(){let e=[],t=new WeakSet,o=[],n={};function a(c,p=.02,f=!1){if(t.has(c)||!Vg(c,f||c.userData.houseWarp?1:i2))return null;t.add(c),c.updateWorldMatrix(!0,!1);let l=c.geometry,_=new Map,y=c.matrixWorld.clone(),E=f?.isMatrix4?o.find(S=>S.equals(f))||o[o.push(f.clone())-1]:null;for(let S of new Set([l.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(g=>g.index)])){if(S===void 0||S&&!S.array)continue;let g=r2(c,S?S.array:null,p,void 0,E),m=new rt;for(let w of g)m.union(w),E&&(w.room=!0,w.slack=Math.max(0,p-.02));_.set(S||n,{boxes:g,all:m,bytes:S?S.array.BYTES_PER_ELEMENT:1,count:S?S.count:l.attributes.position.count})}let x={mesh:c,g:l,at:y,levels:_,runs:[],stray:p,indoors:!!f,frame:E,house:!!c.userData.houseWarp,own:c.onBeforeRender!==Ka.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[..._.values()].map(S=>S.boxes.length))};return e.push(x),x}function r(c,p=null){let f=e.find(E=>E.mesh===c),l=c.userData.lod,_=c.geometry.attributes.position;if(!f||!l||!f.at.equals(c.matrixWorld))return;let y=p?{array:p,itemSize:3,count:p.length/3}:_;if(y.isInterleavedBufferAttribute?y.data.array:y.array){for(let E of[l.near,l.far,...(l.fine||[]).map(x=>x.index)])if(E?.array&&!f.levels.has(E)){let x=r2(c,E.array,f.stray,y,f.frame),S=new rt;for(let g of x)S.union(g),f.frame&&(g.room=!0,g.slack=Math.max(0,f.stray-.02));f.levels.set(E,{boxes:x,all:S,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),x.length>f.most&&(f.most=x.length,f.runs.length=0)}}}function i(c,p,{whole:f,ranges:l,boxes:_,levels:y},E){let x=e.find(m=>m.mesh===c);if(!x||!x.frame||x.own||!x.levels.has(c.geometry.index))return!1;let S=[],g=new rt;for(let m=0;m<_.length;m+=6){let w=new rt;w.min.fromArray(_,m),w.max.fromArray(_,m+3),w.expandByScalar(x.stray),w.room=!0,w.slack=Math.max(0,x.stray-.02),S.push(w),g.union(w)}return x.levels.set(p,{boxes:S,all:g,bytes:p.array.BYTES_PER_ELEMENT,count:f,ranges:l,levels:y,errors:E}),S.length>x.most&&(x.most=S.length,x.runs.length=0),c.geometry.setIndex(p),c.geometry.setDrawRange(0,f),!0}let s={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(c,p,f,l,_=null,y=0){let{mesh:E,g:x,at:S}=c,g=E.geometry===x?c.levels.get(x.index||n):null;if(!g||!E.frustumCulled||!S.equals(E.matrixWorld))return null;let{count:m}=g,w=c.runs[p]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},k=Math.max(0,x.drawRange.start),b=Math.min(m,k+x.drawRange.count),M=_?_.grain:0;return y&&w.sight===y&&w.level===g&&w.block===l&&w.grain===M&&w.from===k&&w.upto===b?w.said:(w.sight=y,w.level=g,w.block=l,w.grain=M,w.from=k,w.upto=b,w.said=h(c,g,w,f,l,_,k,b))}function h(c,p,f,l,_,y,E,x){let{boxes:S,bytes:g}=p;if(f.count=f.drawn=0,!l.intersectsBox(p.all))return f;let m=$g(l,p.all);if(_?.apart?.(p.all)&&(_=null),c.own)return S.some(z=>(m||l.intersectsBox(z))&&!(_&&_.hides(z)))?null:s;if(p.ranges){let{ranges:z,levels:u,errors:L}=p,T=0,R=-1;for(let A=0;A<S.length;A++){let D=S[A];if(!(m||l.intersectsBox(D))||_&&_.hides(D))continue;let N=0;if(y){let P=Math.max(D.min.x-y.x,0,y.x-D.max.x),F=Math.max(D.min.y-y.y,0,y.y-D.max.y),G=Math.max(D.min.z-y.z,0,y.z-D.max.z),U=Math.sqrt(P*P+F*F+G*G)*y.grain;for(;N<L.length&&L[N]<=U;)N++}let O=z[(A*u+N)*2],H=z[(A*u+N)*2+1];H&&(O===R?f.counts[T-1]+=H:(f.starts[T]=O*g,f.counts[T++]=H),R=O+H,f.drawn+=H)}return f.count=T,f}let w=_c*3,k=0,b=-a2-2,M=0;for(let z=Math.floor(E/w),u=Math.min(S.length,Math.ceil(x/w));z<u;z++){if(!(m||l.intersectsBox(S[z]))||_&&_.hides(S[z]))continue;let L=Math.max(E,z*w),T=Math.min(x,(z+1)*w);k&&z-b<=a2+1?f.counts[k-1]+=T-M:(f.starts[k]=L*g,f.counts[k++]=T-L),b=z,M=T}f.count=k;for(let z=0;z<k;z++)f.drawn+=f.counts[z];return f}return{add:a,boxesNow:c=>e.find(f=>f.mesh===c&&!f.frame)?.levels.get(c.geometry.index||n)?.boxes||null,has:c=>e.some(p=>p.mesh===c),levelsOf:r,graded:i,pass:d,bodies:e}}var s2={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function _s(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(s2[e.name])return s2[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:fa,abs:c2,asin:f2,atan2:u2,cos:Kg,floor:m2,hypot:d2,max:Ba,min:kr,sin:Xg,tan:h2}=Math,Sc=.5*fa/180,Ec=.4,Yg=.3,p2=3200,v2=-.4,x2=.3;function g2(e){let{N:t,x0:o,z0:n,cw:a,ch:r,h:i}=e,s=new Float32Array(t*t).fill(-9);for(let v=0;v<t-1;v++)for(let c=0;c<t-1;c++){let p=v*t+c;s[p]=kr(i[p],i[p+1],i[p+t],i[p+t+1])}let d=o+t*a,h=n+t*r;return function(c,p){let f=c.matrixWorld.elements,l=c.projectionMatrixInverse.elements,_=f[12],y=f[13],E=f[14],x=u2(-f[10],-f[8]),S=0,g=0,m=-fa/2,w=fa/2;if(!(y>1))return!0;for(let L=0;L<16;L++){let T=L%4/2-1,R=[T,1,-T,-1][L>>2],A=[-1,T,1,-T][L>>2],D=l[0]*R+l[8]*1+l[12],N=l[5]*A+l[9]*1+l[13],O=f[0]*D+f[4]*N-f[8],H=f[1]*D+f[5]*N-f[9],P=f[2]*D+f[6]*N-f[10],F=f2(H/d2(O,H,P));if(c2(F)>1.35)return!0;let G=u2(P,O)-x;G>fa&&(G-=2*fa),G<-fa&&(G+=2*fa),S=kr(S,G),g=Ba(g,G),m=Ba(m,F),w=kr(w,F)}if(c2(f2(-f[9]))>1.2||g-S>fa)return!0;if(w=Ba(w-.06,-1.5),m+=.06,S-=Sc,g+=Sc,w>=0)return!1;let k=Ba(0,(y-x2)/h2(-w)-Ec),b=m<-.002?kr(p2,(y-v2)/h2(-m)):p2,M=-1,z=0,u=0;for(let L=x+S;;L+=Sc){let T=Kg(L),R=Xg(L),A=k;for(;A<b;A+=Ec){let N=_+T*A,O=E+R*A;if(N<o||O<n||N>=d||O>=h||!(s[Ba(0,m2((O-n)/r-.5))*t+Ba(0,m2((N-o)/a-.5))]>Yg))break}let D=A<b?Ba(.1,A-Ec):b;if(M>=0&&(D<b||M<b)){if(!p)return!0;let N=kr(D,M);for(let O of[v2,x2])for(let H of[N,b])for(let[P,F]of[[T,R],[z,u]]){if(!p.through(_+P*H,O,E+F*H))return!0;let G=kr(1,2*c.near/d2(H,O-y));if(p.through(_+P*H*G,y+(O-y)*G,E+F*H*G))return!0}}if(M=D,z=T,u=R,L>x+g)return!1}}}var{abs:pl,atan2:vl,ceil:b2,cos:Mc,floor:Ss,max:zr,min:w2,PI:kc,sin:zc,sqrt:_2}=Math,xl=(e,t)=>_2(e*e+t*t),yo=300,Lr=.5,Zg=84,ua=b2(Zg/Lr),Qg=.06,Jg=.1,Lc=.06,y2=.2,ew=0;function S2(e,t=.02){let{N:o,x0:n,z0:a,cw:r,ch:i,h:s}=e,d=new Float32Array(yo*ua),h=new Float32Array(yo),v=NaN,c=0,p=0,f=0,l=2*kc/yo,_=0,y=!0,E=0,x=new Float64Array(o*o).fill(-9);for(let u=0;u<o-1;u++)for(let L=0;L<o-1;L++){let T=u*o+L;x[T]=w2(s[T],s[T+1],s[T+o],s[T+o+1])}let S=new Float64Array(ua),g=new Float64Array(ua),m=new Int32Array(yo);function w(u){m[u]=E;let L=o-1,T=t+Qg,R=Mc(f+u*l),A=zc(f+u*l),D=-1/0,N=y,O=0;for(let H=0,P=u*ua;H<ua;H++,P++){let F=S[H],G=Ss((v+R*F-n)/r-.5),U=Ss((p+A*F-a)/i-.5),$=G<0||U<0||G>=L||U>=L?-9:x[U*o+G];if($<T)D=-1/0,N=!1;else{let W=($-Jg-c)/g[H];W>D&&(D=W),N&&(O=g[H])}d[P]=D}h[u]=O}function k(u){if(!(u.y<t-.2))return!1;if(pl(u.x-v)+pl(u.y-c)+pl(u.z-p)<Lc)return!0;v=u.x,c=u.y,p=u.z,E=++ew;let L=n+o*r,T=a+o*i;if(_=Ss(xl(zr(n-v,0,v-L),zr(a-p,0,p-T))/Lr)*Lr,y=_<4,f=-kc,l=2*kc/yo,!y){let R=vl((a+T)/2-p,(n+L)/2-v),A=Mc(R),D=zc(R),N=0;for(let O of[n-v,L-v])for(let H of[a-p,T-p])N=zr(N,pl(vl(A*H-D*O,A*O+D*H)));f=R-N,l=2*N/(yo-1)}for(let R=0;R<ua;R++)S[R]=_+(R+.5)*Lr,g[R]=_+(R+1)*Lr;return!0}function b(u){return u.bank>>1!==E&&(u.bank=E*2+(z(u)?1:0)),(u.bank&1)===1}let M={hides(u){return u.rim>>1!==E&&(u.rim=E*2+(z(u,y2)?1:0)),(u.rim&1)===1}};function z({min:u,max:L},T=0){let R=zr(u.x-v,0,v-L.x),A=zr(u.z-p,0,p-L.z),D=xl(R,A)-Lc,N=Ss((D-_)/Lr)-2;if(N<0||N>=ua)return!1;let O=(u.x+L.x)/2-v,H=(u.z+L.z)/2-p,P=vl(H,O),F=xl(L.x-u.x,L.z-u.z)/2,G=xl(O,H);if(G<2*F)return!1;let U=F/_2(G*G-F*F),$=G+F,W=t-c,B=w2($,$*W/(W+zr(0,u.y-y2-t))+1.5),I=(L.y+T-c+Lc)/D,Z=y?P-f:vl(zc(P-f-l*yo/2),Mc(P-f-l*yo/2))+l*yo/2,ae=Ss((Z-U)/l)-1,ee=b2((Z+U)/l)+1;if(!y&&(ae<0||ee>=yo))return!1;for(let te=ae;te<=ee;te++){let j=(te%yo+yo)%yo;if(m[j]!==E&&w(j),!(d[j*ua+N]>I)||h[j]&&B>h[j]-1)return!1}return!0}return{from:k,hides:b,things:M}}var tw=.07,E2=.05,ow=.14,nw=.05,aw=.05,M2={x:-9,z:-3,r:13,up:.15},k2={x:29.5,z:-3.1,r:19,up:.08},Tc={x:6.5,z:16.5,r:7},Ac={x:42.45,z:-12.6,r:7},z2=(e,t,o)=>Math.exp(-((e-o.x)**2+(t-o.z)**2)/(o.r*o.r));function Rc(e,t){let o=nw+aw*rw(e*.35,t*.35)+M2.up*z2(e,t,M2)+k2.up*z2(e,t,k2),n=Math.hypot(e-Tc.x,t-Tc.z)/Tc.r,a=Math.hypot(e-Ac.x,t-Ac.z)/Ac.r;return o*Math.min(1,Math.max(0,(n-.55)/.45))*Math.min(1,Math.max(0,(a-.55)/.45))}var gl=(e,t)=>{let o=Math.sin(e*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)};function rw(e,t){let o=Math.floor(e),n=Math.floor(t),a=e-o,r=t-n,i=gl(o,n),s=gl(o+1,n),d=gl(o,n+1),h=gl(o+1,n+1),v=a*a*(3-2*a),c=r*r*(3-2*r);return i+(s-i)*v+(d-i)*c+(i-s-d+h)*v*c}function sw({N:e,x0:t,z0:o,cw:n,ch:a,h:r},i){let s=(y,E)=>r[Math.min(e-1,Math.max(0,E))*e+Math.min(e-1,Math.max(0,y))],d=(y,E)=>{let x=(y-t)/n-.5,S=(E-o)/a-.5,g=Math.floor(x),m=Math.floor(S),w=x-g,k=S-m;return(s(g,m)*(1-w)+s(g+1,m)*w)*(1-k)+(s(g,m+1)*(1-w)+s(g+1,m+1)*w)*k},h=[],v=[],c=i+.004,p=(y,E,x)=>{let S=d(y+.35,E)-d(y-.35,E),g=d(y,E+.35)-d(y,E-.35),m=Math.hypot(S,g)||1;S/=m,g/=m;let w=Rc(y,E),k=-S,b=-g,M=ow*Math.min(1,w/.08),z=x?y-k*M:y+k*E2,u=x?E-b*M:E+b*E2,L=x?i+w-.012:i-tw;h.push(z,L,u),v.push(x,w)},f=(y,E,x,S)=>{if(Rc(y,E)<.004&&Rc(x,S)<.004)return;let g=[[y,E,0],[x,S,0],[x,S,1],[y,E,0],[x,S,1],[y,E,1]],m=(y+x)/2,w=(E+S)/2,k=d(m+.3,w)-d(m-.3,w),b=d(m,w+.3)-d(m,w-.3),M=(x-y)*b-(S-E)*k;for(let[z,u,L]of M>0?g:[g[0],g[2],g[1],g[3],g[5],g[4]])p(z,u,L)},l=(y,E,x,S,g,m)=>{let w=(c-x)/(m-x);return[y+(S-y)*w,E+(g-E)*w]};for(let y=0;y<e-1;y++)for(let E=0;E<e-1;E++){let x=t+(E+.5)*n,S=o+(y+.5)*a,g=[s(E,y),s(E+1,y),s(E+1,y+1),s(E,y+1)],m=[[x,S],[x+n,S],[x+n,S+a],[x,S+a]],w=g[0]>c|(g[1]>c)<<1|(g[2]>c)<<2|(g[3]>c)<<3;if(w===0||w===15)continue;let k=[];for(let b=0;b<4;b++){let M=(b+1)%4;g[b]>c!=g[M]>c&&k.push(l(m[b][0],m[b][1],g[b],m[M][0],m[M][1],g[M]))}k.length===2?f(k[0][0],k[0][1],k[1][0],k[1][1]):k.length===4&&(f(k[0][0],k[0][1],k[1][0],k[1][1]),f(k[2][0],k[2][1],k[3][0],k[3][1]))}let _=new Xe;return _.setAttribute("position",new ht(h,3)),_.setAttribute("lip",new ht(v,2)),_.computeBoundingSphere(),_}var iw=`attribute vec2 lip; varying vec2 vLip; varying vec3 vLipAt;
`,lw=`vLip = lip; vLipAt = (modelMatrix * vec4(transformed, 1.)).xyz;
`,cw=e=>`
  { float s_ = ${e.toFixed(3)}; vec2 w_ = vLipAt.xz;
    float n1 = lipNoise(w_*1.3), n2 = lipNoise(w_*5.1 + 7.), tuft = lipNoise(w_*23. + 3.);
    float y_ = vLipAt.y - s_, top_ = vLip.x;
    vec3 earth = mix(vec3(.200,.185,.088), vec3(.250,.225,.110), n1) * (.94 + .12*n2);
    vec3 grass = mix(vec3(.180,.270,.070), vec3(.225,.315,.085), n2);

    vec3 c = mix(earth, grass, smoothstep(.0, .22, top_ - (.52 + .30*tuft)));

    c *= mix(.80, 1., smoothstep(.0, .03 + .015*n2, y_));
    diffuseColor.rgb = c; }
`,fw=`float lipHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lipNoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f); return mix(mix(lipHash(i), lipHash(i + vec2(1., 0.)), u.x), mix(lipHash(i + vec2(0., 1.)), lipHash(i + 1.), u.x), u.y); }
`;function L2(e,t,o){let n=new $t({color:16777215,side:ct});o&&(n.defines={SHADE_AT_POINTS:1}),n.onBeforeCompile=r=>{let i=lw,s=cw(t);o&&(Object.assign(r.uniforms,{uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),r.vertexShader=`uniform mat4 uShMatrix;
`+la+r.vertexShader,i+=`{ vec4 s_ = uShMatrix * vec4(vLipAt + vec3(0., .03, 0.), 1.); vShade = pointShade(s_.xyz / s_.w); }
`,s=s.replace("diffuseColor.rgb = c; }","diffuseColor.rgb = c * mix(vec3(.56, .60, .70), vec3(1.), vShade); }"),r.fragmentShader=`varying float vShade;
`+r.fragmentShader),r.vertexShader=iw+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+i),r.fragmentShader=`varying vec2 vLip; varying vec3 vLipAt;
`+fw+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+s)},n.customProgramCacheKey=()=>"the shore lip"+(o?", shaded":"");let a=new ze(sw(e,t),n);return a.name="the shore lip",a.frustumCulled=!0,a.matrixAutoUpdate=!1,a.updateMatrix(),a}function uw(e,t){let o=e.index.array,n=o.length/3,a=new Float32Array(n);for(let v=0;v<n;v++)a[v]=t(o[v*3]);let r=4096,i=new Uint32Array(r+1),s=v=>Math.min(r-1,Math.max(0,v*r|0));for(let v=0;v<n;v++)i[s(a[v])+1]++;for(let v=0;v<r;v++)i[v+1]+=i[v];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),h=new Float32Array(n);for(let v=0;v<n;v++){let c=i[s(a[v])]++;d[c*3]=o[v*3],d[c*3+1]=o[v*3+1],d[c*3+2]=o[v*3+2],h[c]=a[v]}return e.setIndex(new ye(d,1)),h}var mw=(e,t)=>{let o=0,n=e.length;for(;o<n;){let a=o+n>>1;e[a]>t?n=a:o=a+1}return o*3},Es=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)};function T2({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:n=1,far:a=null}){let r={uLeafKeep:{value:e},uLeafScale:{value:o}},i=null,s=null,d=e,h=o,v=null,c=0,p=null;function f(y,E,x=!1,S=null){p=S;let g=y.geometry.index.count;if(v=x?fd(y.geometry,E,e):null,s=v?null:uw(y.geometry,E),i=y,l(d,h),v){let m=null,w=y.geometry;y.onBeforeShadow=()=>{m={...w.drawRange},N0(w,v,d,1,!0)},y.onAfterShadow=()=>{m&&w.setDrawRange(m.start,m.count),m=null}}console.info(`leaf cards: ${g/3} triangles sorted by seed; the main pass draws ${(y.geometry.drawRange.count/g*100).toFixed(0)} %`)}function l(y,E,x=!1){r.uLeafKeep.value=y,r.uLeafScale.value=E,v?N0(i.geometry,v,y,c,x):i&&i.geometry.setDrawRange(0,mw(s,y))}function _(y,E=0){if(c=a?Es(10,17,y)+Es(18,30,y):Es(Math.max(10,.017*E),Math.max(18,.034*E),y)+Es(Math.max(28,.049*E),Math.max(52,.096*E),y),h=o*(1+.15*Math.min(c,1)+.33*Math.max(c-1,0)),a){let x=Es(a.from,a.to,y);d=e+(a.keep-e)*x,h=Math.min(h,1.5)*(1+((a.scale||1)-1)*x)}return d}return{uniforms:r,attach:f,update:_,main:()=>{l(d,h),p&&(p.mesh.visible=p.on,p.on&&i.geometry.setDrawRange(0,0))},mirror:()=>{p&&(p.mesh.visible=!1),l(Math.min(t,d*(t/e)),a?h:n,!0)},keep:e}}var A2=!1;function In(e,t=!0){t&&!A2&&(A2=!0,At({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function R2(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function D2(e,t=()=>!1){addEventListener("error",()=>{R2()&&In("The island could not load.")}),addEventListener("unhandledrejection",()=>{R2()&&In("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),In("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function N2(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}var pw=["walk.json","fire.json","fire.webp","cat.rig.json","catfloor.json","ballfloor.json"];function vw(e,t="./interior/"){let o=n=>fetch(t+n,{priority:"low"}).then(a=>a.ok&&a.arrayBuffer()).catch(()=>{});fetch(t+"cabin.json",{priority:"low"}).then(n=>n.ok?n.json():null).then(n=>{if(n)for(let a of[e&&n.lightmap_phone||n.lightmap,...pw])a&&o(a)}).catch(()=>{})}function B2(e,{phone:t,still:o,off:n,plain:a,ktx2Code:r,withTextures:i,decodeWorkers:s,room:d,letGo:h}){let v=t?2132760:2160296,c,p=!1;e.prefetch=()=>{if(p||o||!window.caches||document.hidden||navigator.connection?.saveData)return;p=!0;let f=zu(t);t&&r().catch(()=>{}),vw(t),b1(),c=caches.open("isola-world").then(async l=>{if(await l.match(f))return null;let _=await fetch(f,{priority:"low"});if(!_.ok)return null;let y=0,x=await(_.body&&typeof TransformStream=="function"?new Response(_.body.pipeThrough(new TransformStream({transform(S,g){y+=S.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(y/v,1))),g.enqueue(S)}}))):_).blob();return x.size!==v?null:(l.put(f,new Response(x)).catch(()=>{}),x)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||n)return;e.state="loading",e.t0=performance.now();let f=e.T={};e.progress=0;let l=c;c=null;let _,y=a;try{_=s();let E=import("./interior-SXZRV4SC.js");E.catch(()=>{}),t&&(y=await i());let{loadInterior:x}=await E;await x({...d(),approaching:l,loader:y,phone:t,marks:f,onProgress:S=>{e.T===f&&e.state==="loading"&&(e.progress=Math.max(e.progress,S))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(cn().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",cn().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,h()),_?.(),y!==a&&y.ktx2Loader.dispose()}}}var wl=8,Dc=6,xw=1.8,gw=14,ww=.36,H2=2.8,yw=.4;function W2({groundY:e,every:t=yw,radius:o=.7,fade:n=H2}){let a=Array.from({length:wl},()=>new at(0,0,-1e4,0)),r={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new at(1,1,-1,-1)}},i=Array.from({length:Dc},()=>({v:new at,who:null,on:!1,age:9,from:0,force:0}));r.uBirdMark={value:i.map(E=>E.v)},r.uBirdMarkBox={value:new at(1e9,1e9,-1e9,-1e9)};let s=-1e9,d=NaN,h=NaN,v=NaN,c=!1;function p(E){if(c)for(let x of i)x.on&&x.who===E&&(x.on=!1,x.age=0,x.from=x.v.z)}function f(E,x,S,g,m=1){if(Math.hypot(x-d,S-h)>gw){p(E);return}let w=null,k=null;for(let M of i)M.who===E&&M.v.z>0&&Math.hypot(M.v.x-x,M.v.y-S)<.3*g&&(!w||M.on)&&(w=M),!M.on&&(!k||M.v.z<k.v.z)&&(k=M);if(w?.on)return;p(E);let b=w||k;b&&(b!==w&&b.v.set(x,S,0,g),b.who=E,b.on=c=!0,b.age=0,b.force=m)}function l(E){let x=r.uBirdMarkBox.value;if(x.set(1e9,1e9,-1e9,-1e9),!!c){c=!1;for(let S of i){S.age+=E;let g=S.v;if(S.on)g.z+=(S.force*(1+.35*Math.exp(-S.age/.15))-g.z)*(1-Math.exp(-E/.065));else{let m=Math.min(1,S.age/xw);g.z=S.from*(1-m*m*(3-2*m))}if(g.z<.002&&!S.on){g.z=0;continue}c=!0,x.x=Math.min(x.x,g.x-g.w),x.y=Math.min(x.y,g.y-g.w),x.z=Math.max(x.z,g.x+g.w),x.w=Math.max(x.w,g.y+g.w)}}}let _=()=>{for(let E of a)E.set(0,0,-1e4,0);s=-1e9};function y(E,x){r.uPartNow.value=x;let S=Math.min(.1,Math.max(0,x-v))||0;if(v=x,Math.hypot(E.x-d,E.z-h)>2.5&&_(),d=E.x,h=E.z,l(S),E.y-e(E.x,E.z)>2.6)a[0].w=0;else{if(x-s>t&&a[0].w>0&&Math.hypot(E.x-a[1].x,E.z-a[1].y)>.05){for(let m=wl-1;m>1;m--)a[m].copy(a[m-1]);a[1].set(E.x,E.z,x,1),s=x}a[0].set(E.x,E.z,x,1)}let g=r.uPartBox.value;g.set(1e9,1e9,-1e9,-1e9);for(let m of a)m.w>0&&x-m.z<n&&(g.x=Math.min(g.x,m.x-o),g.y=Math.min(g.y,m.y-o),g.z=Math.max(g.z,m.x+o),g.w=Math.max(g.w,m.y+o))}return{uniforms:r,update:y,clear:_,tread:f,lift:p,marks:i,on:r.uPartOn}}var yl=(e=.7,t=H2)=>`
uniform vec4 uPart[${wl}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${Dc}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${wl-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${ww.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${Dc}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;var P2=3,_t=1,Bc={desk:4,phone:4.4},F2={desk:1.45,phone:1.18},Hc=(e,t="desk")=>Math.pow(Bc[t]/Math.max(e,Bc[t]),F2[t]),Nc=26,bw={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},Wc={desk:2600,phone:1650},Ha=32,O2=8192,bo={desk:1200,phone:1e3,near:3.2,far:7.2},I2=.33,C2=(e,t)=>Math.ceil(bo[t]*Hc(Math.max(0,e-.12),t)/Ha),_w=(e,t,o)=>Math.ceil(Math.min(t.blades,Math.ceil(Wc[o]*Hc(Math.max(0,e-.12),o)))/Ha),Sw=(e,t)=>{let o=Math.min(1,Math.max(0,(e-.12-bo.near)/(bo.far-bo.near)));return Math.ceil(bo[t]*Math.min(1,1.6*(1-o*o*(3-2*o)))/Ha)},Ew=e=>bw[e].map(([t,o],n,a)=>{let r=n?a[n-1][0]:0;return{to:t,pairs:o,from:r,blades:Math.ceil(Wc[e]*Hc(r,e))}});function q2(e,t,o,n=320){let a=new Uint16Array(n*n*4),r=Ir.toHalfFloat;for(let s=0,d=0;s<n;s++)for(let h=0;h<n;h++){let v=e.x+(h+.5)/n*e.z,c=e.y+(s+.5)/n*e.w,p=t(v,c);a[d++]=r(p),a[d++]=r(p>-.06?Math.max(-.5,Math.min(1,o(v,c))):-.5),a[d++]=r(hu(v,c)[0]),a[d++]=r(pu(v,c))}let i=new Oo(a,n,n,wn,rn);return i.magFilter=i.minFilter=io,i.generateMipmaps=!1,i.needsUpdate=!0,i.name="turf-map",i}var Mw={x:[3.04,6.36],z:[.8,1.62]},kw={x:[.44,1.3],z:[.8,1.35]},zw=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${Nc} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Nc}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${Nc}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${di.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${di.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${di.toFixed(2)}-(st_.rg*2.-1.)*${wu.toFixed(2)}; float r_=st_.b*${yu.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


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

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[Mw,kw].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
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

  float a=${vu.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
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


  { float low_=(1.-byDay())*(1.-sunGone(uHourAt))*(1.-fullNight(uHourAt)); if(low_>.003){ vGlow=smoothstep(.60,.97,through)*low_*lit*lit*seen*smoothstep(.35,1.,t)*(.65+1.4*gust)*(.25+1.1*h.z*h.z)*vec3(.20,.19,.075); vC+=.40*vGlow; } }
}
`,Lw=`
varying vec3 vC, vGlow; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross))+vGlow*smoothstep(.40,1.,abs(vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Tw=[],bl=[],Aw=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function Rw(e,t,o,n,a){for(let r=0;r<e.length;r++){let{normal:i,constant:s}=e[r];if(!(i.x*(t+(i.x>0?_t+.35:-.35))+i.y*(i.y>0?a+.35:n)+i.z*(o+(i.z>0?_t+.35:-.35))+s>0))return!1}return!0}function Dw(e,t){let o=e.image.width,n=e.image.data,a=Ir.fromHalfFloat,r=f=>Math.floor((t.x+(f+.5)/o*t.z)/_t),i=f=>Math.floor((t.y+(f+.5)/o*t.w)/_t),s=r(0),d=i(0),h=r(o-1)-s+1,v=i(o-1)-d+1,c=new Float64Array(h*v).fill(1/0),p=new Float64Array(h*v).fill(-1/0);for(let f=0;f<o;f++)for(let l=0;l<o;l++){let _=(f*o+l)*4,y=a(n[_]);if(a(n[_+1])<=0||y<.05)continue;let E=(r(l)-s)*v+i(f)-d;c[E]=Math.min(c[E],y),p[E]=Math.max(p[E],y)}return{a:s,c:d,w:h,h:v,low:c,high:p}}function Nw(e,t,o,n,a){let{a:r,c:i,w:s,h:d,low:h,high:v}=n,c=o.at(-1).to,p=0,f=Math.max(r,Math.floor((e.x-c)/_t)),l=Math.min(r+s-1,Math.floor((e.x+c)/_t)),_=Math.max(i,Math.floor((e.z-c)/_t)),y=Math.min(i+d-1,Math.floor((e.z+c)/_t));for(let E=f;E<=l;E++)for(let x=_;x<=y;x++){let S=E*_t,g=x*_t,m=Math.max(S-e.x,0,e.x-S-_t),w=Math.max(g-e.z,0,e.z-g-_t);if(m*m+w*w>c*c*1.0001)continue;let k=(E-r)*d+x-i,b=h[k],M=v[k];if(M<b)continue;let z=Math.max(b-e.y,0,e.y-M),u=Math.sqrt(m*m+z*z+w*w);if(u>=c||t&&!Rw(t,S,g,b,M))continue;let L=Tw[p]||={x:.5,z:.5,d:.5,level:0},T=0;for(;T<o.length&&!(u<o[T].to);)T++;L.x=S,L.z=g,L.d=u,L.level=T,bl[p++]=L}bl.length=p,bl.sort(Aw);for(let E=0;E<p;E++)a(bl[E]);return p}var Bw=(e,{from:t,to:o})=>{let n=Math.max(t,.4*o),a=Math.min(1,Math.max(0,(e-n)/(.99*o-n)));return a*a*(3-2*a)};function Hw(e,t,o){let n=new Uint8Array(e.w*e.h),{width:a,height:r,data:i}=t?.image||{};if(!i||!o)return n;for(let s=0,d=2;s<r;s++)for(let h=0;h<a;h++,d+=4){let v=(i[d]/255-.5)*2*du;if(v<-I2||v>.06)continue;let c=Math.floor((o.x+(h+.5)/a*o.z)/_t)-e.a,p=Math.floor((o.y+(s+.5)/r*o.w)/_t)-e.c;c>=0&&p>=0&&c<e.w&&p<e.h&&(n[c*e.h+p]=1)}return n}function G2(e,t,o,n){t.uTurf.value=o;let a=Ew(e),r=new ya,i=new Le,s=new Yt,d=new ke;r.name="fine_turf";let h=new Lt({side:ct,defines:{SHADE_AT_POINTS:1,LOW_FROM:O2,LOW_MOST:bo[e].toFixed(1),LOW_NEAR:bo.near.toFixed(1),LOW_FAR:bo.far.toFixed(1),EDGE_IN:I2.toFixed(2),TURF_FALL:F2[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:ea+Sn+ci+yl()+la+ch+Ui+zw,fragmentShader:Lw,uniforms:{...t,uMost:{value:Wc[e]},uReach:{value:a.at(-1).to},uFull:{value:Bc[e]},uPx:{value:.001}}});h.name="fine turf";let v=Dw(o,n),c=(g,m)=>(Math.round(g/_t)-v.a)*v.h+Math.round(m/_t)-v.c,p=Hw(v,t.uTread?.value,t.uTreadFrame?.value),f=p.reduce((g,m)=>g+m,0),l=[...a,{from:0,to:bo.far,pairs:e==="phone"?2:3,blades:bo[e]}].map((g,m)=>{let w=new c1,k=m<a.length?a[m+1]:null,b=g.pairs+(k&&k.pairs<g.pairs?10*k.pairs:0),M=[],z=[],u=Math.ceil(g.blades/Ha)*Math.ceil(Math.PI*((g.to/_t+1.5)**2-Math.max(0,g.from/_t-1)**2))+(m<a.length?0:f*C2(bo.far,e));for(let R=0,A=0;R<Ha;R++,A+=g.pairs*2)for(let D=0;D<g.pairs;D++)M.push(D,-1,b,D,1,b),D&&(z.push(A+D*2-2,A+D*2-1,A+D*2),D<g.pairs-1&&z.push(A+D*2-1,A+D*2+1,A+D*2));w.setAttribute("position",new ht(M,3)),w.setIndex(z);let L=new o1(new Float32Array(u*4),4);L.setUsage(Vs),w.setAttribute("aSquare",L),w.instanceCount=0;let T=new ze(w,h);return T.name="fine_turf",T.frustumCulled=T.castShadow=T.matrixAutoUpdate=!1,T.raycast=()=>{},T.renderOrder=-1,T.layers.set(P2),r.add(T),{m:T,g:w,squares:L,most:u,count:0}}),_=()=>{for(let g of l)g.m.visible=g.count>0,g.g.instanceCount=g.count,g.count&&(g.squares.clearUpdateRanges(),g.squares.addUpdateRange(0,g.count*4),g.squares.needsUpdate=!0)},y=({x:g,z:m,d:w,level:k})=>{let b=l[k],M=Math.sin(g*12.9898+m*78.233)*43758.5453,z=b.squares.array,u=.99*Bw(w,a[k]);for(let T=0,R=Math.min(_w(w,a[k],e),b.most-b.count);T<R;T++){let A=b.count++*4;z[A]=g,z[A+1]=m,z[A+2]=M-Math.floor(M),z[A+3]=T*Ha+u}let L=p[c(g,m)];if(L||w<bo.far){let T=l.at(-1),R=T.squares.array,A=Math.max(w<bo.far?Sw(w,e):0,L?C2(w,e):0);for(let D=0,N=Math.min(A,T.most-T.count);D<N;D++){let O=T.count++*4;R[O]=g,R[O+1]=m,R[O+2]=M-Math.floor(M),R[O+3]=O2+D*Ha}}},E=new Map,x=(g,m)=>{let w=c(g,m),k=E.get(w);return k||E.set(w,k=new rt(new K(g-.35,v.low[w]-.05,m-.35),new K(g+_t+.35,v.high[w]+.5,m+_t+.35))),k},S={group:r,levels:a,material:h,on:!0,squares:0,update(g,m){let w=Math.round(g.position.x/_t)-v.a,k=Math.round(g.position.z/_t)-v.c,b=w>=0&&w<v.w&&k>=0&&k<v.h?v.low[w*v.h+k]:0;if(r.visible=S.on&&g.position.y-Math.max(0,Number.isFinite(b)?b:0)<12.5,!!r.visible){g.layers.enable(P2),g.updateMatrixWorld(),s.setFromProjectionMatrix(i.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse)),m.getDrawingBufferSize(d),h.uniforms.uPx.value=2/(g.projectionMatrix.elements[5]*d.y);for(let M of l)M.count=0;S.squares=Nw(g.position,s.planes,a,v,y),_()}},cut(g){if(!g||!r.visible)return;let m=NaN,w=NaN,k=!1;S.squares=0;for(let b of l){let M=b.squares.array,z=0;m=NaN;for(let u=0;u<b.count;u++){let L=u*4;(M[L]!==m||M[L+1]!==w)&&(m=M[L],w=M[L+1],k=g.hides(x(m,w)),!k&&b!==l.at(-1)&&S.squares++),!k&&(z!==u&&M.copyWithin(z*4,L,L+4),z++)}b.count=z}_()}};return S}function Ww(e){let t={},o=[];for(let[n,[a,r,i]]of Object.entries(Zp)){let s=a*r,d=i==="b",h=new Uint8Array((d?e.nb:e.nv)*s);o.push({name:n,dst:h,stride:s,blade:d}),t[n]=h.buffer}return{views:t,put(n,a){let r=e.segments[n];for(let{name:i,dst:s,stride:d,blade:h}of o)s.set(new Uint8Array(a[i]),(h?r.b0:r.v0)*d)}}}var U2=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Pw(e,t,{workerUrl:o,workers:n=4,twins:a=!1}={}){let r=Xp(e),i=r.segments,s=Math.min(i.length,n),d=Ww(r),h=async()=>{let p=Kp(bc(r,e));for(let[f,l]of i.entries()){await new Promise(E=>setTimeout(E,0));let{a:_,b:y}=yc(r,e,t,l);d.put(f,Yp(p,r.params,l,_,y,a))}return{header:r,views:d.views}};if(!o||s<1||typeof Worker>"u")return h();let v=[],c;try{await new Promise((p,f)=>{let l=0,_=0;c=vi(15,()=>f(new Error("the workers say nothing")));let y=E=>{if(l>=i.length)return;let x=l++,{a:S,b:g}=yc(r,e,t,i[x]),m={i:x,seg:i[x],params:r.params,twins:a,a:U2(S),b:U2(g)};E.tables||(m.tables=bc(r,e).slice(),E.tables=!0),E.postMessage(m,[m.a.rans.buffer,m.a.bits.buffer,...m.b?[m.b.rans.buffer,m.b.bits.buffer]:[],...m.tables?[m.tables.buffer]:[]])};for(let E=0;E<s;E++){let x=new Worker(o,{type:"module"});x.onmessage=({data:S})=>{if(c.heard(),S.error){f(new Error("meadow worker: "+S.error));return}try{d.put(S.i,S.views)}catch(g){f(g);return}++_===i.length?p():y(x)},x.onerror=S=>f(S.error||new Error("meadow worker: "+(S.message||"failed to start"))),v.push(x),y(x)}})}catch(p){return console.warn("meadow: decoding on the main thread ("+p.message+")"),h()}finally{c?.end();for(let p of v)p.terminate()}return{header:r,views:d.views}}var _l=class{constructor(t,o){this.name=wc,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[wc];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(n=>{let a=performance.now();return Pw(n,this.opts.rest,this.opts).then(r=>(this.ms=performance.now()-a,r))})),this.decoded.then(n=>n.views[o.stream])):null}};var ma=e=>+(e/1048576).toFixed(1),Sl="isola-visit";function $2(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Ow(e){let t=new Set,o=0,n={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let r=a.geometry,i=0;for(let d of Object.values(r.attributes)){let h=d.isInterleavedBufferAttribute?d.data:d;t.has(h)||(t.add(h),i+=(d.isInterleavedBufferAttribute?h.stride*h.count:d.count*d.itemSize)*$2(d))}r.index&&!t.has(r.index)&&(t.add(r.index),i+=r.index.count*$2(r.index)),o+=i;let s=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";n[s]=(n[s]||0)+i}),{bytes:o,by:n}}function Cw(e,t=[]){let o=new Set,n=0,a=[],r=i=>{if(!i||!i.isTexture||i.isRenderTargetTexture||o.has(i)||!i.image)return;o.add(i);let s=i.image,d=s.width||0,h=s.height||0;if(!d||!h)return;let v=d*h*(i.isCompressedTexture?1:4)*(i.generateMipmaps||i.isCompressedTexture&&i.mipmaps&&i.mipmaps.length>1?4/3:1);n+=v,a.push({name:i.name||(s.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h,mb:ma(v)})};e.traverse(i=>{let s=i.material?[].concat(i.material):[];for(let d of s){for(let h of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])r(d[h]);if(d.uniforms)for(let h of Object.values(d.uniforms))r(h&&h.value)}});for(let i of t)r(i);return a.sort((i,s)=>s.mb-i.mb),{bytes:n,list:a}}function V2(e){let{renderer:t,scene:o}=e,n=[],a=!1,r=null;try{let h=localStorage.getItem(Sl);(h==="loading"||h==="ready")&&(r="died while "+h),localStorage.setItem(Sl,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Sl,"left")}catch{}});let i=null,s=-1e9,d=(h=!0)=>{let v=performance.now();(h||!i||v-s>1e4)&&(i={geo:Ow(o),tex:Cw(o,e.extraTextures||[])},s=v);let{geo:c,tex:p}=i,f=(e.targets?e.targets():[]).map(m=>({...m,mb:ma(m.w*m.h*m.bpp)})),l=+f.reduce((m,w)=>m+w.mb,0).toFixed(1),_=n.slice().sort((m,w)=>m-w),y=_.length?{median:+_[_.length>>1].toFixed(1),p90:+_[Math.floor(_.length*.9)].toFixed(1),n:_.length}:null,E=performance.memory?ma(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},S=m=>x[m]===void 0?null:Math.round(x[m]-x.t0),g=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[g.width,g.height],css:[innerWidth,innerHeight],geometryMB:ma(c.bytes),geometryBy:Object.fromEntries(Object.entries(c.by).sort((m,w)=>w[1]-m[1]).slice(0,12).map(([m,w])=>[m,ma(w)])),texturesMB:ma(p.bytes),textures:p.list.slice(0,12),targetsMB:l,targets:f,totalMB:+(ma(c.bytes)+ma(p.bytes)+l+(E||0)).toFixed(0),heapMB:E,frame:y,programs:(t.info.programs||[]).length,load:{fetched:S("fetched"),parsed:S("parsed"),meadow:S("meadow"),visited:S("visited"),ready:S("ready"),meadowFetched:S("meadowFetched"),meadowReady:S("meadowReady")},ready:a,lastVisit:r}};return window.STATS=()=>d(!0),e.overlay&&Re(()=>import("./stats-overlay-NGD5EA46.js"),"the numbers").then(({drawStats:h})=>h(d)),{frame(h){h>0&&h<500&&(n.push(h),n.length>240&&n.shift())},ready(){a=!0;try{localStorage.setItem(Sl,"ready")}catch{}},snapshot:d}}var Tr=.3,Fw=.03,Iw=16,j2=1.1,qw=6.5,K2=.35,Gw=.25,Uw=.3,$w=.7,Y2=.7,Z2=1.3,Vw=1.5,Pc=.25,jw=[2,3],Kw=.1,X2=.62,Xw=4;function Q2({camera:e,grid:t,eye:o=1.8,pad:n=$w}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:n,room:1,close:!1,hold:!1,rise:0,slope:0,stood:0,left:NaN,since:9};function r(m){let k=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let b=new K,M=new rt().setFromObject(m),z={N:112,x0:M.min.x,z0:M.min.z,cw:(M.max.x-M.min.x)/112,ch:(M.max.z-M.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let u=0;u<k.count;u++){b.fromBufferAttribute(k,u).applyMatrix4(m.matrixWorld);let L=Math.min(111,Math.max(0,Math.floor((b.x-z.x0)/z.cw))),R=Math.min(111,Math.max(0,Math.floor((b.z-z.z0)/z.ch)))*112+L;b.y>z.h[R]&&(z.h[R]=b.y)}for(let u=0;u<6;u++){let L=z.h.slice();for(let T=0;T<112;T++)for(let R=0;R<112;R++){let A=T*112+R;if(L[A]>-1e8)continue;let D=-1e9;for(let[N,O]of[[1,0],[-1,0],[0,1],[0,-1]]){let H=R+N,P=T+O;if(H<0||P<0||H>=112||P>=112)continue;let F=L[P*112+H];F>D&&(D=F)}D>-1e8&&(z.h[A]=D)}}for(let u=0;u<12544;u++)z.h[u]<-1e8&&(z.h[u]=0);a.grid=z}function i(m,w){let k=a.grid;if(!k)return 0;let b=(m-k.x0)/k.cw-.5,M=(w-k.z0)/k.ch-.5;if(b<-1||M<-1||b>k.N||M>k.N)return 0;let z=Math.min(k.N-2,Math.max(0,Math.floor(b))),u=Math.min(k.N-2,Math.max(0,Math.floor(M))),L=Math.min(1,Math.max(0,b-z)),T=Math.min(1,Math.max(0,M-u)),R=k.h,A=k.N,D=R[u*A+z]*(1-L)+R[u*A+z+1]*L,N=R[(u+1)*A+z]*(1-L)+R[(u+1)*A+z+1]*L;return D*(1-T)+N*T}let s=new K,d=new K;function h(m,w,k){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let b=new K;m.matrixWorld.decompose(new K,new Ut,b);let M=m.geometry.boundingBox.clone();M.min.x-=w/b.x,M.max.x+=w/b.x,M.min.y-=w/b.y,M.max.y+=w/b.y,M.min.z-=w/b.z,M.max.z+=w/b.z,a.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:M,tag:k})}function v(m,w,k=[]){m.updateWorldMatrix(!0,!1);let b=m.geometry.attributes.position,M=new K,z=[],u=0,L=0,T=-1e9;for(let G=0;G<b.count;G+=Math.max(1,Math.floor(b.count/2e3)))M.fromBufferAttribute(b,G).applyMatrix4(m.matrixWorld),z.push([M.x,M.z]),u+=M.x,L+=M.z,T=Math.max(T,M.y);u/=z.length,L/=z.length;let R=0,A=0,D=0;for(let[G,U]of z)R+=(G-u)**2,A+=(G-u)*(U-L),D+=(U-L)**2;let N=.5*Math.atan2(2*A,R-D),O=Math.cos(N),H=Math.sin(N),P=1e9,F=-1e9;for(let[G,U]of z){let $=(G-u)*O+(U-L)*H;P=Math.min(P,$),F=Math.max(F,$)}a.lines.push({ax:u+O*P,az:L+H*P,bx:u+O*F,bz:L+H*F,r:w,top:T+w,gaps:k.map(([G,U])=>(G-u)*O+(U-L)*H-P),long:F-P})}let c={r:0,slope:0,to:0};function p(m,w){let k=1e9;for(let z of m.gaps)Math.abs(z-w)<Math.abs(k)&&(k=z-w);let b=Math.abs(k),M=Math.min(1,Math.max(0,(b-Kw)/X2));return c.r=m.r*M*M*(3-2*M),c.slope=m.r*6*M*(1-M)/X2,c.to=b>1e8||b<.02?0:Math.sign(k),c}function f(m,w){let k=m.dot(w);k<0&&m.addScaledVector(w,-k)}function l(m){let w=1e9;for(let b of a.boxes)w=Math.min(w,b.bb.clampPoint(s.copy(m).applyMatrix4(b.inv),s).applyMatrix4(b.mat).distanceTo(m));for(let b of a.lines){let M=b.bx-b.ax,z=b.bz-b.az,u=Math.min(1,Math.max(0,((m.x-b.ax)*M+(m.z-b.az)*z)/(M*M+z*z||1)));w=Math.min(w,Math.hypot(Math.max(0,Math.hypot(m.x-b.ax-u*M,m.z-b.az-u*z)-b.r),Math.max(0,m.y-b.top)))}let k=a.trunk;return k&&(w=Math.min(w,Math.hypot(Math.max(0,Math.hypot(m.x-k.x,m.z-k.z)-k.r),Math.max(0,m.y-k.top)))),w}function _(m,w,k){if(!k)for(let M of a.boxes){if(s.copy(m).applyMatrix4(M.inv),!M.bb.containsPoint(s))continue;let z=[s.x-M.bb.min.x,M.bb.max.x-s.x,1/0,M.bb.max.y-s.y,s.z-M.bb.min.z,M.bb.max.z-s.z],u=0;for(let L=1;L<6;L++)z[L]<z[u]&&(u=L);u===0?s.x=M.bb.min.x:u===1?s.x=M.bb.max.x:u===3?s.y=M.bb.max.y:u===4?s.z=M.bb.min.z:s.z=M.bb.max.z,m.copy(s.applyMatrix4(M.mat)),w&&(d.set(u===0?-1:u===1?1:0,u===3?1:0,u===4?-1:u===5?1:0).transformDirection(M.mat),f(w,d))}for(let M of a.lines){if(m.y>M.top)continue;let z=M.bx-M.ax,u=M.bz-M.az,L=z*z+u*u||1,T=Math.min(1,Math.max(0,((m.x-M.ax)*z+(m.z-M.az)*u)/L)),R=m.x-(M.ax+T*z),A=m.z-(M.az+T*u),D=Math.hypot(R,A),N=M.gaps?.length?p(M,T*M.long):(c.r=M.r,c.slope=c.to=0,c);if(D<N.r){let O=N.r/Math.max(D,1e-4);if(m.x=M.ax+T*z+R*O,m.z=M.az+T*u+A*O,w&&D>1e-4){let H=z/M.long*N.to,P=u/M.long*N.to,F=1/Math.hypot(1,N.slope),G=Math.min(0,w.x*R/D+w.z*A/D);f(w,d.set((R/D+H*N.slope)*F,0,(A/D+P*N.slope)*F)),w.x-=H*G*.8,w.z-=P*G*.8}}}let b=a.trunk;if(b&&m.y<b.top){let M=m.x-b.x,z=m.z-b.z,u=Math.hypot(M,z);if(u<b.r){let L=b.r/Math.max(u,1e-4);m.x=b.x+M*L,m.z=b.z+z*L,w&&u>1e-4&&f(w,d.set(M/u,0,z/u))}}}let y=new K;function E(m,w=!1,k=1/60){let b=e.position,M=Math.hypot(m.x,m.z);if(M<1e-6)return;let z=M*Tr,u=m.x/M,L=m.z/M,T=Math.max(1,Math.ceil(z/.2)),R=0;for(let H=1;H<=T&&!R;H++){let P=z*H/T;y.set(b.x+u*P,b.y,b.z+L*P),_(y,null,w),Math.abs(y.x-b.x-u*P)+Math.abs(y.z-b.z-L*P)>1e-5&&(R=P)}if(!R)return;if(R<z){let H=y.x,P=y.z;y.set(b.x+m.x*Tr,b.y,b.z+m.z*Tr),_(y,null,w),(y.x-b.x)*u+(y.z-b.z)*L>(H-b.x)*u+(P-b.z)*L+.01&&y.set(H,b.y,P)}let A=y.x-b.x,D=y.z-b.z,N=Math.hypot(A,D);if(N>1e-9){let H=(N+Fw)/N;A*=H,D*=H}if(Math.hypot(A,D)/Tr<M){let H=1-Math.exp(-Iw*k);m.x+=(A/Tr-m.x)*H,m.z+=(D/Tr-m.z)*H}}function x(m,w=!1,k=1/60){let b=e.position;if(_(b,m,w),w){let D=g(b.x,b.z)+a.eye,N=D-a.stood,O=k>0&&Math.abs(N)<.5;a.slope=O?a.slope+(N/k-a.slope)*(1-Math.exp(-12*k)):0,a.rise=O&&Number.isFinite(a.left)?(b.y-a.left)/k-a.slope:0,a.stood=D,a.left=b.y,a.since=0;return}let M=l(b);a.close=M<jw[a.close?1:0];let z=a.close?Math.min(e.near,Pc):a.was&&!a.hold?Vw:e.near;a.was=a.close,z!==e.near&&(e.near=z,e.updateProjectionMatrix());let u=Math.max(0,i(b.x,b.z))+a.eye;if(!m){b.y<u&&(b.y=u),a.stood=NaN;return}let L=g(b.x,b.z)+a.eye,T=b.y-L,R=m.y>Math.max(Gw,Uw*Math.hypot(m.x,m.z)),A=L-a.stood;if(a.stood=L,k>0&&(a.slope+=((Math.abs(A)<.5?A/k:0)-a.slope)*(1-Math.exp(-12*k))),!R&&T<j2&&k>0){let D=Math.abs(A)<.5&&Math.abs(b.y-m.y*k-a.left)<.005,N=(D?a.left-L:T-Math.min(0,m.y)*k)+a.slope*k,O=D?a.rise:Math.min(0,m.y),H=qw*(.4+.6*Math.min(1,(a.since+=k)/.7)**2),P=Math.exp(-H*k),F=O+H*N,G=(N+F*k)*P;a.rise=(O-H*F*k)*P,b.y=L+G,a.left=b.y,m.y<0&&(m.y=0)}else a.rise=0,a.left=NaN;b.y<u-K2&&(b.y=u-K2,m.y<0&&(m.y=0),a.rise<0&&(a.rise=0)),m.y<0&&!(T<j2)&&(m.y=Math.max(m.y,-Xw*(b.y-u)))}let S=[...Array(6)].map((m,w)=>[.7*Math.cos(w*Math.PI/3),.7*Math.sin(w*Math.PI/3)]);function g(m,w){let k=2*Math.max(0,i(m,w));for(let[b,M]of S)k+=Math.max(0,i(m+b,w+M));return k/(S.length+2)}return{COLLIDE:a,solid:l,groundY:i,level:g,pushOut:_,brake:E,registerBox:h,registerLine:v,buildGroundGrid:r,collideCamera:x}}function Yw(e,t){e?.addEventListener("animationend",o=>{o.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var Zw=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],Qw=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function Jw(e,t,o){let n=0;for(let[a,r]of Zw){if(r<=n)break;for(let[i,s]of Qw){let d=Math.min(1,Math.max(0,(e(t+a*i,o+a*s)+.1)/.25));if(n=Math.max(n,r*d*d*(3-2*d)),!a)break}}return n}function ey(){let t=0,o=0,n=!1;return(a,r,i,s)=>{if(a)return n=!0,t=o=0,i;let d=i-r;if(n&&(n=!1,t=d>0&&d<.6?d:0,o=0,t))return i-t;if(!(t>.001))return t=0,i;let h=o+6*t,v=Math.exp(-6*s),c=(t+h*s)*v;return o=(o-6*h*s)*v,t=Math.max(0,Math.min(c,d)),i-t}}var J2={go:7.2,stop:10};function ev({camera:e,controls:t,canvas:o,hud:n,stickEl:a,collideCamera:r,brake:i=()=>{},fov0:s,touchFirst:d,onHeroKey:h,groundY:v=null,locked:c=()=>!1}){let p=n,f=0,l={on:!0,vel:new K,goal:new K,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:s,push:{f:0,r:0}};function _(){let H=new K;e.getWorldDirection(H),l.pitch=Math.asin(Eo.clamp(H.y,-1,1)),l.yaw=Math.atan2(-H.x,-H.z),l.roll=0,l.vel.set(0,0,0),l.goal.set(0,0,0),l.lookX=l.lookY=0}let y={f:0,r:0},E=!1;function x(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),E=!0,p.setAttribute("aria-label","Drag to look around. Use the stick to move."),Yw(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let S=H=>{H.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",H=>{if(!(c()||!l.on||H.button>1)&&(H.pointerType==="touch"&&x(),!l.drag)){l.drag=!0,l.dragId=H.pointerId,l.lastX=H.clientX,l.lastY=H.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(H.pointerId)}catch{}}}),addEventListener("pointermove",H=>{if(c()||!l.on||!l.drag||H.pointerId!==l.dragId)return;let P=H.pointerType==="touch"?.003:.0016,F=G=>Math.max(-150,Math.min(150,G));l.lookX-=F(H.clientX-l.lastX)*P,l.lookY-=F(H.clientY-l.lastY)*P,l.lastX=H.clientX,l.lastY=H.clientY}),addEventListener("pointerup",S),addEventListener("pointercancel",S),o.addEventListener("lostpointercapture",S),o.addEventListener("contextmenu",H=>{H.preventDefault(),l.drag&&S({pointerId:l.dragId})});let g=a.querySelector(".knob"),m={id:-1,cx:0,cy:0,R:40};function w(H){let P=H.clientX-m.cx,F=H.clientY-m.cy,G=Math.hypot(P,F),U=Math.min(G/m.R,1),$=G>0?P/G:0,W=G>0?F/G:0,B=U<.12?0:(U-.12)/.88;y.r=$*B,y.f=-W*B,g.style.transform=`translate(${($*U*m.R).toFixed(1)}px, ${(W*U*m.R).toFixed(1)}px)`}function k(H){H&&H.pointerId!==m.id||(m.id=-1,y.f=y.r=0,a.classList.remove("live"),g.style.transform="")}a.addEventListener("pointerdown",H=>{if(c()||m.id>=0)return;x();let P=a.getBoundingClientRect();m.cx=P.left+P.width/2,m.cy=P.top+P.height/2,m.id=H.pointerId,a.classList.add("live");try{a.setPointerCapture(H.pointerId)}catch{}w(H),H.preventDefault()}),a.addEventListener("pointermove",H=>{H.pointerId===m.id&&w(H)}),a.addEventListener("pointerup",k),a.addEventListener("pointercancel",k),a.addEventListener("lostpointercapture",k),d&&x();let b=ey();function M(H){if(c())return;let F=H>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!O()?1:1-Math.exp(-H*14),G=l.lookX*F,U=l.lookY*F;l.lookX-=G,l.lookY-=U,l.yaw+=G,l.pitch=Eo.clamp(l.pitch+U,-1.25,1.25);let $=l.yaw,W=l.pitch,B=Math.cos(W);l.push.f=(L.w?1:0)-(L.s?1:0)+y.f,l.push.r=(L.d?1:0)-(L.a?1:0)+y.r;let I=l.ground,Z=I&&I.update(e.position,H),ae=!!(Z&&Z.walk),ee=ae?R.set(-Math.sin($),0,-Math.cos($)):R.set(-Math.sin($)*B,Math.sin(W),-Math.cos($)*B),te=A.set(Math.cos($),0,-Math.sin($)),j=D.set(0,0,0);L.w&&j.add(ee),L.s&&j.sub(ee),L.d&&j.add(te),L.a&&j.sub(te),(y.f||y.r)&&j.addScaledVector(ee,y.f).addScaledVector(te,y.r);let J=j.lengthSq()>0,re=v?Math.max(0,v(e.position.x,e.position.z)):0,Q=v?Jw(v,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-re-6)/14))):0,ne=Z?Z.speed:18,oe=ne+(Math.min(ne,9)-ne)*Q;if(J){let ve=j.length();j.multiplyScalar(oe*Math.min(ve,1)/ve)}let Y=J?J2.go:J2.stop;J&&(f+=H,f>=.65&&p.classList.add("used"));let le=!I?.guiding;if(l.goal.lerp(j,1-Math.exp(-H*Y)),le&&i(l.goal,ae,1/0),l.vel.lerp(l.goal,1-Math.exp(-H*Y)),le&&i(l.vel,ae,H),!J&&l.vel.lengthSq()<1e-4&&l.goal.lengthSq()<1e-4&&(l.vel.set(0,0,0),l.goal.set(0,0,0)),e.position.addScaledVector(l.vel,H),ae)I.constrain(e.position,l.vel,H);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let ve=e.position.x-14.5,me=e.position.z,X=Math.hypot(ve,me);X>300&&(e.position.x=14.5+ve*300/X,e.position.z=me*300/X)}l.roll=0,e.rotation.set(W,$,0,"YXZ");let pe=e.position.y;I?.guiding||r(l.vel,ae,H),e.position.y=b(ae,pe,e.position.y,H),t.target.copy(e.position).addScaledVector(ee,60)}let z=new Set(["w","a","s","d"]);function u(H){return H instanceof Element&&!!H.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",H=>{if(c()||H.repeat||H.isComposing||H.metaKey||H.ctrlKey||H.altKey||u(H.target))return;let P=H.key.toLowerCase();if(P==="h"){l.ground?.guiding||h();return}z.has(P)&&(L[P]=!0,p.querySelector(`[data-key="${P}"]`).classList.add("held"),H.preventDefault())}),addEventListener("keyup",H=>{let P=H.key.toLowerCase();z.has(P)&&(L[P]=!1,p.querySelector(`[data-key="${P}"]`).classList.remove("held"))});let L={w:!1,a:!1,s:!1,d:!1};function T(){for(let H in L)L[H]=!1;p.querySelectorAll(".held").forEach(H=>H.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),l.goal.set(0,0,0),k()}addEventListener("blur",T),addEventListener("focusin",H=>{u(H.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let R=new K,A=new K,D=new K;function N(H){if(c()||!(L.w||L.a||L.s||L.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),A.set(-R.z,0,R.x);let P=Math.max(t.getDistance(),8)*.2*H;D.set(0,0,0),L.w&&D.addScaledVector(R,P),L.s&&D.addScaledVector(R,-P),L.d&&D.addScaledVector(A,P),L.a&&D.addScaledVector(A,-P),e.position.add(D),t.target.add(D);let F=t.target.x-14.5,G=t.target.z,U=Math.hypot(F,G);if(U>260){let $=260/U,W=new K(F*($-1),0,G*($-1));t.target.add(W),e.position.add(W)}}function O(){return L.w||L.a||L.s||L.d||!!(y.f||y.r)||l.drag||l.vel.lengthSq()>1e-4||l.goal.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:y,KEYS:L,syncFromCamera:_,fly:M,walk:N,releaseMovement:T,enableTouch:x,active:O,get touchActive(){return E}}}function tv({renderer:e,q:t,touchFirst:o,dev:n,knobs:a,mirrorTarget:r,onDprChange:i,light:s=!1,hooks:d={}}){let h=o||t.get("tier")==="phone"||s;h&&(a.shadow=2048),n&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let v=A=>Math.min(A,s?1:h?1.5:2),c=v(devicePixelRatio),p=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,f=p(),l=h?2e6:42e5,_=A=>{let D=innerWidth*innerHeight*A*A;return D>l?A*Math.sqrt(l/D):A},y={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:h?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function x(){e.setDrawingBufferSize(innerWidth,innerHeight,_(f)),i()}function S(A){f=A,x()}let g,m=!1;function w(){clearTimeout(g),m=!1,g=setTimeout(()=>{m=innerWidth>0&&innerHeight>0},100)}function k(){return m?(m=!1,x(),!0):!1}function b(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=v(devicePixelRatio),f=Math.min(p(),E),w(),b()},{once:!0})}b();function M(A){let D=[];if(A.dpr!==void 0){if(A.dpr>=f)return null;let N=E;E=A.dpr,S(Math.min(f,E)),D.push(()=>{E=N,S(Math.min(p(),E))})}if(A.mirror){let N=r();if(!N)return null;let O=N.width;N.setSize(A.mirror,A.mirror),D.push(()=>N.setSize(O,O))}if(A.shadow){let N=a.shadow;a.shadow=Math.min(a.shadow||4096,A.shadow),D.push(()=>{a.shadow=N})}if(A.mirrorHalf){let N=a.mirrorHalf;a.mirrorHalf=!0,D.push(()=>{a.mirrorHalf=N})}if(A.shadowHold){let N=a.shadowHold;a.shadowHold=!0,D.push(()=>{a.shadowHold=N})}if(A.kuwHalf&&d.kuwHalf){let N=d.kuwHalf(!0);D.push(()=>d.kuwHalf(N))}if(A.samples!==void 0&&d.samples){let N=d.samples(A.samples);D.push(()=>d.samples(N))}if(A.bladeNear!==void 0&&d.bladeNear){let N=d.bladeNear(A.bladeNear);D.push(()=>d.bladeNear(N))}return y.applied.push(A),console.info("tier: "+JSON.stringify(A)+" (late frames)"),()=>{for(let N of D)N();y.applied.splice(y.applied.lastIndexOf(A),1),console.info("tier: back from "+JSON.stringify(A))}}let z=2e3,u=1e4;function L(A){return A.sort((D,N)=>D-N),A[Math.floor(A.length*.1)]}if(y.on&&typeof requestAnimationFrame=="function"){let A=[],D=0,N=performance.now(),O=H=>{let P=H-N;N=H,P>0&&P<200&&(A.push(P),D+=P),D>=z&&A.length>=30&&(y.period=Math.min(y.period,L(A)),A.length=0,D=0),!y.readyAt&&performance.now()-y.t0<6e4&&requestAnimationFrame(O)};requestAnimationFrame(H=>{N=H,requestAnimationFrame(O)})}function T(A,D,N=20){if(A>=200||(y.dts.push(A),y.span+=A,y.span<z||y.dts.length<30))return;let O=y.dts;y.dts=[],y.span=0,y.period=Math.min(y.period,L(O));let H=Math.max(1.5*y.period,N),P=0;for(let G of O)G>H&&P++;if(y.late=P/O.length,y.late>.2){if(y.calm=0,D-y.lastDown<4e3&&y.lastStepUp<y.lastDown)return;for(;y.step<y.ladder.length;){let G=y.step++,U=M(y.ladder[G]);if(U){y.undo.push({i:G,undo:U}),y.lastDown=D;break}}return}y.calm=y.late<.02?y.calm+z:0;let F=y.undo[y.undo.length-1];y.calm<u||!F||(y.ups[F.i]||0)>=2||(y.undo.pop(),F.undo(),y.step=F.i,y.ups[F.i]=(y.ups[F.i]||0)+1,y.calm=0,y.lastStepUp=D)}return{memory:h,light:s,TIER:y,get dpr(){return f},fitDpr:_,applyDpr:S,tierApply:M,tierStep:T,wholeLadder:()=>{for(let A of y.ladder)M(A);y.step=y.ladder.length},requestResize:w,resizeForFrame:k,get resizePending(){return m}}}function Oc(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function ov(e){let o=new Uint8Array(131072),n=30263;function a(c,p){let f=new Float32Array(c*p);for(let l=0;l<f.length;l++)n=Math.imul(n,1664525)+1013904223>>>0,f[l]=n/4294967296-.5;return(l,_)=>{let y=l*c/256,E=_*p/256,x=Math.floor(y),S=Math.floor(E),g=y-x,m=E-S,w=k=>f[k*c+x]*(1-g)+f[k*c+(x+1)%c]*g;return w(S)*(1-m)+w((S+1)%p)*m}}let r=a(256,256),i=a(108,132),s=a(36,95),d=a(21,18),h=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let p=0;p<256;p++){let f=2*(c*256+p),l=s(p,c);o[f]=h(.54*r(p,c)+.67*i(p,c)+.38*l),o[f+1]=h(1.08*d(p,c)+.46*l)}let v=new e.DataTexture(o,256,256,e.RGFormat);return v.wrapS=v.wrapT=e.RepeatWrapping,v.minFilter=v.magFilter=e.LinearFilter,v.needsUpdate=!0,v}var Cc=8,Fc=12,ty=2;function oy(e,t,o=0,n=0,a=t){return e?Math.min(t,Math.ceil(t*(1-e/Fc))+1+Math.ceil((o*1.3+n/4)*a)):t}var Ic=(e,t=0)=>e+ty+2+t;function nv(e,t){let o=!!e.createQuery,n=e.ANY_SAMPLES_PASSED,a=new Lt({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),r=new Po,i=[],s=new Le,d=new Le,h=new K,v=new K,c=new Ut,p=new Ut,f=new K,l=0,_=0,y=!1,E=!1,x=new Le,S=new Le;for(let g=0;o&&g<Cc;g++){let m=new ze(new Wo(2,2/Fc).translate(0,1-(2*g+1)/Fc,0),a);m.frustumCulled=!1,m.renderOrder=g,m.onBeforeRender=()=>{e.beginQuery(n,i[g]||=e.createQuery())},m.onAfterRender=()=>e.endQuery(n),r.add(m)}return{scene:r,get clear(){return l},line(g,m){if(!o)return m;if(y&&e.getQueryParameter(i[Cc-1],e.QUERY_RESULT_AVAILABLE)){for(y=!1,l=0;!E&&l<Cc&&!e.getQueryParameter(i[l],e.QUERY_RESULT);)l++;s.copy(x),d.copy(S),_=l?4:20}if(!l)return m;s.decompose(h,c,f),g.matrixWorld.decompose(v,p,f);let w=c.angleTo(p),k=h.distanceTo(v),b=.5*m*Math.abs(g.projectionMatrix.elements[5]);return w>.2||k>2||!d.equals(g.projectionMatrix)?(l=0,E=y,_=Math.min(_,4),m):oy(l,m,w,k,b)},ask(g){return!o||y||e.isContextLost()||_-- >0?!1:(y=!0,E=!1,x.copy(g.matrixWorld),S.copy(g.projectionMatrix),!0)}}}function av({renderer:e,samples:t,halfKuwahara:o=!1,lean:n=!1}){let a=new yn(2,2,{minFilter:io,magFilter:io,colorSpace:Bo,samples:t});a.depthTexture=new Xs(2,2),a.depthTexture.type=qf;let r=new Po,i=new Qf(-1,1,1,-1,0,1),s=new Lt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:ov(Be)},tDiffuse:{value:a.texture},tDepth:{value:a.depthTexture},tBox:{value:null},uRes:{value:new ke(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new ze(new Wo(2,2),s));let d=new Lt({defines:{FAST:0,CEL:0},uniforms:s.uniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),h=new Po;h.add(new ze(new Wo(2,2),d));let v=nv(e.getContext(),{tDepth:s.uniforms.tDepth,uNear:s.uniforms.uNear,uFar:s.uniforms.uFar}),c=0;function p($,W,B){let I=e.autoClear;$.scissorTest=!1,e.setRenderTarget($),e.clear(),$.scissor.set(0,0,$.width,Math.min(B,$.height)),$.scissorTest=!0,e.setRenderTarget($),e.autoClear=!1,e.render(W,i),e.autoClear=I,$.scissorTest=!1}let f=o,l=n,_,y,E=()=>l&&!f;function x(){let $=f?io:No,W={type:rn,minFilter:$,magFilter:$,depthBuffer:!1,generateMipmaps:!1};if(_?.dispose(),y?.dispose(),E()){let B={type:an,colorSpace:Bo,depthBuffer:!1,generateMipmaps:!1},I=Z=>new yn(2,2,{...B,minFilter:Z,magFilter:Z});_=I(io),y=I(No)}else _=new yn(2,2,{...W,minFilter:No,magFilter:No}),y=new yn(2,2,W);for(let B of[s,S,g])!!B.defines.LEAN!==E()&&(E()?B.defines.LEAN=1:delete B.defines.LEAN,B.needsUpdate=!0)}let S=new Lt({glslVersion:Fr,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:`varying vec2 vUv;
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
      }`}),g=new Lt({glslVersion:Fr,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:S.vertexShader,fragmentShader:`precision highp float;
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
      }`});x();let m=new Po,w=new Po;m.add(new ze(new Wo(2,2),S)),w.add(new ze(new Wo(2,2),g));let k=(()=>{let $=e.getContext();return!!($.getExtension("EXT_color_buffer_float")||$.getExtension("EXT_color_buffer_half_float"))})();k||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function b(){let $=e.getPixelRatio(),W=Math.floor(innerWidth*$),B=Math.floor(innerHeight*$);a.setSize(W,B);let I=f?.5:1;_.setSize(Math.ceil(W*I),Math.ceil(B*I)),y.setSize(_.width,_.height),s.uniforms.tDepth.value=a.depthTexture,s.uniforms.uRes.value.set(W,B)}b();let M=null,z=$=>{M=$},u=null,L=$=>{u=$},T=[],R=$=>{T.push($)};function A($,W,B){D($,W,B),u?.(a,W);for(let I of T)I(a,W)}function D($,W,B){s.uniforms.uNear.value=W.near,s.uniforms.uFar.value=W.far,e.setRenderTarget(a),e.render($,W);let I=M?M(a,W):a.texture;s.uniforms.tDiffuse.value=I;let Z=k&&!B.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001,ae=s.uniforms.uCel.value>.001?1:0,ee=Z&&!f&&!ae&&B.skyline!==!1,te=ee?v.line(W,a.height):a.height,j=c===2?te:a.height,J=j<a.height;if(A.line=j/a.height,Z){let Y=S.uniforms;Y.tA.value=I,Y.uStep.value.set(1/a.width,0),J?p(_,m,Ic(j,3)):(e.setRenderTarget(_),e.render(m,i)),g.uniforms.tA.value=_.texture,g.uniforms.uStep.value.set(0,1/_.height),J?p(y,w,Ic(j)):(e.setRenderTarget(y),e.render(w,i)),s.uniforms.tBox.value=y.texture}let re=s.defines;(re.FAST!==+Z||re.CEL!==ae)&&(re.FAST=+Z,re.CEL=ae,s.needsUpdate=!0),e.setRenderTarget(null),te<a.height&&!c&&(c=1,e.compileAsync(h,i).then(()=>{c=2},()=>{}));let Q=ee&&v.ask(W);if(!J&&!Q)return e.render(r,i);let ne=e.autoClear,oe=e.getPixelRatio();e.clear(),e.autoClear=!1,Q&&e.render(v.scene,i),J&&(e.setScissorTest(!0),e.setScissor(0,0,a.width,(j+.5)/oe)),e.render(r,i),J&&(e.setScissor(0,(j+.5)/oe,a.width,a.height),e.render(h,i),e.setScissorTest(!1)),e.autoClear=ne}async function N($,W,B=null,I=[]){let Z=e.getRenderTarget(),ae=$.fog;try{e.setRenderTarget(a);let ee=B?e.compileAsync(O(B),W,$):e.compileAsync($,W),te=null;try{$.fog=null,te=I.length&&e.compileAsync(O(I),W,$)}finally{$.fog=ae}let j=k&&Promise.all([m,w].map(re=>e.compileAsync(re,i)));e.setRenderTarget(null),s.defines.FAST=+k;let J=e.compileAsync(r,i);await Promise.all([ee,te,j,J])}finally{e.setRenderTarget(Z)}}let O=$=>({traverse:W=>$.forEach(W),traverseVisible(){}});function H($,W,B){let I=e.getRenderTarget();try{e.setRenderTarget(a),e.compile(O([$]),B,W)}finally{e.setRenderTarget(I)}}function P($){a.samples!==$&&(a.samples=$,a.dispose())}function F($){f!==!!$&&(f=!!$,x(),b())}function G($){l!==!!$&&(l=!!$,x(),b())}return{material:s,skyline:v,resize:b,render:A,setDay:z,setOver:L,addOver:R,prepare:N,prepareOne:H,targets:()=>[{name:"painterly "+a.samples+"x",w:a.width,h:a.height,bpp:8*(a.samples+1)},{name:"kuwahara",w:_.width,h:_.height,bpp:E()?8:16}],setSamples:P,setKuwaharaHalf:F,setLean:G,get kuwaharaHalf(){return f},get samples(){return a.samples},get target(){return a}}}function El(e,t,o){let n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function rv(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let n=Math.max(o.x-t.x,0,t.x-o.x-o.z),a=Math.max(o.y-t.z,0,t.z-o.y-o.w),r=Math.hypot(n,a);return r<=8?1:1-El(8,32,r)*(1-El(.06,.16,(t.y-.02)/r))}function sv(e,t,o,n){let a=e?.tex?.image,r=e?.uniforms?.uGroundBox?.value;if(!a?.data||!r||t.y>10||t.y<.5)return o;let{width:i,height:s,data:d}=a,h=(t.x-r.x)*i/r.z-1,v=(t.z-r.y)*s/r.w-1;if(!(h>=-.5&&v>=-.5&&h<i-1&&v<s-1))return o;let c=Math.max(0,h),p=Math.max(0,v),f=Math.floor(c),l=Math.floor(p),_=c-f,y=p-l,E=4*(f+l*i)+3,x=E+4*i,S=d[E]+(d[E+4]-d[E])*_,g=d[x]+(d[x+4]-d[x])*_,m=8-(S+(g-S)*y)*(16/255),w=El(2.9,6.3,m)*(1-El(5.5,10,t.y));return o+(Math.min(n?.085:.13,o)-o)*w}var Ms=class e extends ze{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new js;let n=this,a=o.color!==void 0?new lo(o.color):new lo(8355711),r=o.textureWidth||512,i=o.textureHeight||512,s=o.clipBias||0,d=o.shader||e.ReflectorShader,h=o.multisample!==void 0?o.multisample:4,v=new Zf,c=new K,p=new K,f=new K,l=new Le,_=new K(0,0,-1),y=new at,E=new K,x=new K,S=new at,g=new Le,m=new Le,w=this.camera,k=new yn(r,i,{samples:h,type:rn}),b=new Le;this.projectionInverse=b,o.soft&&(k.texture.generateMipmaps=!0,k.texture.minFilter=ja,k.depthTexture=new Xs(r,i));let M=new Lt({name:d.name!==void 0?d.name:"unspecified",uniforms:Xf.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});M.uniforms.tDiffuse.value=k.texture,M.uniforms.color.value=a,M.uniforms.textureMatrix.value=g,this.material=M,this.onBeforeRender=function(z,u,L){if(n.holdAll&&!n.holdDirection||(p.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(L.matrixWorld),l.extractRotation(n.matrixWorld),c.set(0,0,1),c.applyMatrix4(l),E.subVectors(p,f),E.dot(c)>0))return;if(E.reflect(c).negate(),E.add(p),l.extractRotation(L.matrixWorld),_.set(0,0,-1),_.applyMatrix4(l),_.add(f),x.subVectors(p,_),x.reflect(c).negate(),x.add(p),w.position.copy(E),n.holdAll){w.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(m),g.multiply(w.matrixWorldInverse),g.multiply(n.matrixWorld);return}if(w.up.set(0,1,0),w.up.applyMatrix4(l),w.up.reflect(c),w.lookAt(x),w.far=L.far,w.updateMatrixWorld(),w.projectionMatrix.copy(L.projectionMatrix),w.projectionMatrix.elements[8]*=-1,n.margin>1){let O=w.projectionMatrix.elements,H=n.margin;O[0]/=H,O[5]/=H,O[8]/=H,O[9]/=H}{let O=w.projectionMatrix.elements,H=O[14]/(O[10]-1),P=6e4;O[10]=-(P+H)/(P-H),O[14]=-2*P*H/(P-H)}m.copy(w.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(w.projectionMatrix),g.multiply(w.matrixWorldInverse),g.multiply(n.matrixWorld),v.setFromNormalAndCoplanarPoint(c,p),v.applyMatrix4(w.matrixWorldInverse),y.set(v.normal.x,v.normal.y,v.normal.z,v.constant);let T=w.projectionMatrix;if(S.x=(Math.sign(y.x)+T.elements[8])/T.elements[0],S.y=(Math.sign(y.y)+T.elements[9])/T.elements[5],S.z=-1,S.w=(1+T.elements[10])/T.elements[14],y.multiplyScalar(2/y.dot(S)),T.elements[2]=y.x,T.elements[6]=y.y,T.elements[10]=y.z+1-s,T.elements[14]=y.w,n.holdTexture)return;b.copy(T).invert(),n.visible=!1;let R=z.getRenderTarget(),A=z.xr.enabled,D=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(k),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(u,w),z.xr.enabled=A,z.shadowMap.autoUpdate=D,z.setRenderTarget(R);let N=L.viewport;N!==void 0&&z.state.viewport(N),n.visible=!0},this.getRenderTarget=function(){return k},this.dispose=function(){k.dispose(),n.material.dispose()}}};Ms.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function iv(e){let t=null,o=!1,n=!1,a=!1,r=0,i=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(s){return s||(n=a=!1,r=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=n&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(s){t||s<r||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(n=o=!0,e.beginQuery(i,t),r=s+(a?75:240)))},end(){o&&(e.endQuery(i),o=!1)}}}function lv(e,t,o,n,a=!1){return e&&o>=0&&o<(t?330:a?125:n?63:32)}function cv({renderer:e,camera:t,scene:o,memoryTier:n,time:a,shadow:r,boatWaterline:i,sun:s,dev:d=[],ground:h=null,seen:v=null,mirror:{MIRROR:c,MIRROR_KEEP:p,LOD:f,knobs:l,applyBladeLod:_,skip:y=[],leaf:E=null,holdFrame:x=null,lods:S=null}}){let g=new Ms(new r1(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:n&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=n?1.12:1;{let N=e.getContext();!N.getExtension("EXT_color_buffer_float")&&!N.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=an)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let m=g.material;m.uniforms.uSwell={value:new at};let w=g.userData.swell=Ju(m.uniforms.uSwell.value);m.uniforms.uTime=a,m.uniforms.uAway={value:0},m.uniforms.uClean={value:1},Object.assign(m.uniforms,{uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite}),m.uniforms.uBoatPointCount={value:0},m.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new K)},m.uniforms.uBoatCenter={value:new ke},i.then(N=>{ny(N).forEach((O,H)=>m.uniforms.uBoatPlanes.value[H].set(...O)),m.uniforms.uBoatCenter.value.set(...N.center),m.uniforms.uBoatPointCount.value=N.polygon.length}).catch(N=>console.error(N));let k=g.getRenderTarget();g.userData.mirror={width:512,setSize(N){this.width=N,this.shape()},shape(){let N=n?Math.sqrt(Eo.clamp(t.aspect,.4,2.5)):1,O=4*Math.round(this.width*N/4),H=4*Math.round(this.width/N/4);(O!==k.width||H!==k.height)&&k.setSize(O,H)}};let b=iv(e.getContext()),M=-1/0;Object.assign(m.uniforms,{tMirrorDepth:{value:k.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new ke(1,1)},uMirrorSize:{value:new ke(k.width,k.height)},uSoft:{value:new ke(.008,1)}}),m.uniforms.uSun=s,m.uniforms.uGlitter={value:new at(.1,1.05,.14,.78)},Object.assign(m.uniforms,{uBoatAxis:et.axis,uBoatHeave:et.heave,uBoatRoll:et.roll,uBoatPitch:et.pitch}),m.uniforms.uCamF={value:new ke(0,-1)},m.uniforms.uVfov={value:Eo.degToRad(t.fov)},m.uniforms.uCamPitch={value:0},h&&Object.assign(m.uniforms,h.uniforms,{uBedTile:Ja.bed}),n&&(m.defines=Object.assign(m.defines||{},{CHEAP_WATER:""}));for(let N of d)m.defines=Object.assign(m.defines||{},{["WDEV_"+N.toUpperCase()]:""});g.updateMatrixWorld(!0),m.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},m.polygonOffset=!1,h&&(m.blending=Pf,m.blendSrcAlpha=Of,m.blendDstAlpha=Cf),m.vertexShader=`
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
    ${no}
    ${h?`#define WATER_GROUND
`+Sn+O1:""}
    ${Om}
    ${Q1}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${us}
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
    ${em}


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

        if (moored > .9) { vec2 q_ = pierFrame(fromPier); bool leg_ = abs(q_.x) > 1.26; vec2 s_ = vec2(q_.x < 0. ? -1. : 1., q_.y < 0. ? -1. : 1.), f_ = q_ - s_*(leg_ ? vec2(${Ie.end}) : vec2(0., ${Ie.middle})), m_ = q_ - vec2(${Ie.mooring});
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
    }`;{let N=g.onBeforeRender,O=new Yt,H=new Le,P=[],F=g.userData.mirrored={seen:!0};g.drawMirror=function(...U){if(l.noMirror)return;let $=l.mirrorHoldMode!=="texture";g.holdAll=u&&$,g.holdDirection=l.mirrorHoldMode==="direction",g.holdTexture=u&&!$,u||g.userData.mirror.shape();let W=()=>{N.apply(this,U);let ae=g.camera.projectionMatrix.elements;m.uniforms.uMirrorRad.value.set(ae[0]/2,ae[5]/2),m.uniforms.uMirrorSize.value.set(k.width,k.height)};if(u){(!g.holdAll||g.holdDirection)&&W();return}L.copy(t.matrixWorld),T.copy(t.projectionMatrix),M=performance.now(),S&&S.mirror(),c.value=1;let B=r.lite.value;B&&l.mirrorPlain!==!1&&(r.lite.value=2);let I=p.value;l.mirrorKeep===void 0&&(p.value=sv(h,t.position,I,n));let Z=l.mirrorKeep===void 0?rv(h,t.position):0;_(t,p.value,f.value>=.5,l.lodRangeOff,!0,Z),E&&E.mirror();for(let ae of y)P.push(ae.visible),ae.visible=!1;try{W()}finally{c.value=0,r.lite.value=B,p.value=I;for(let ae=y.length-1;ae>=0;ae--)y[ae].visible=P.pop();E&&E.main(),S&&S.main(),_(t,1,f.value>=.5,l.lodRangeOff)}};let G=o.onAfterShadows;o.onAfterShadows=function(U,$,W){G&&G.apply(this,arguments),!(W!==t||!g.visible)&&(H.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),O.setFromProjectionMatrix(H),(!g.frustumCulled||O.intersectsObject(g))&&(!v||(F.seen=v(W)))&&g.drawMirror(U,$,W))},g.onBeforeRender=function(U,$,W){W===t&&b.begin(performance.now())},g.onAfterRender=function(U,$,W){W===t&&b.end()}}g.renderOrder=1,o.add(g);let z=new K,u=!1,L=new Le,T=new Le,R=()=>l.mirrorHold!==void 0&&l.mirrorHold!==null?!!l.mirrorHold:(l.mirrorHalf!==void 0?l.mirrorHalf:n)&&!l.mirrorEveryFrame&&!!(x?x():(A++&1)===1),A=0;function D(N,O,H=!1,P=null){let F=P?Math.hypot(N.position.x-P.x,N.position.z-P.z):1/0,G=H?0:Eo.smoothstep(F,3.2,6.4);O.value=g.position.y=.02+G*(Y1(m.uniforms.uTime.value)-.02)+w.tick(m.uniforms.uTime.value),g.updateMatrixWorld(),m.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),N.updateWorldMatrix(!0,!1);let U=L.equals(N.matrixWorld)&&T.equals(N.projectionMatrix),$=b.update(U),W=performance.now()-M;l.mirrorHold!=null||l.mirrorEveryFrame||l.mirrorHalf===!1?u=R()&&(l.mirrorHold!=null||U):u=lv(U,$,W,n,R()),!(u&&l.mirrorHoldMode!=="texture")&&(N.getWorldDirection(z),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-z.y,0),1),g.material.uniforms.uVfov.value=Eo.degToRad(N.fov),z.y=0,z.lengthSq()>1e-6&&(z.normalize(),g.material.uniforms.uCamF.value.set(z.x,z.z)))}return{mesh:g,updateCamera:D,swell:w}}function ny({polygon:e,center:t}){return e.map(([o,n],a)=>{let[r,i]=e[(a+1)%e.length],s=Math.hypot(r-o,i-n);if(!s)return[0,0,1];let d=(i-n)/s,h=(o-r)/s;return[d,h,d*(o-t[0])+h*(n-t[1])]})}var Ml=.008333333333333333,qc=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function fv(e,t,o,n){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:n}}function mv(){return{remainder:0,trunk:fv(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>fv(.38*(.53+.3*qc(t)),.6+.12*qc(t+9),.1444*(.95+.35*qc(t+3)),2.2))}}function uv(e,t,o,n){let a=Math.hypot(...t),r=e.drag*a/(1+a*a/36),i=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let s=0;s<2;s++)e.a[s]=r*t[s]-i*e.d[s]-2*e.damping*e.w*e.v[s]-.24*(o?.[s]||0),e.v[s]+=e.a[s]*n,e.d[s]+=e.v[s]*n}function dv(e,t,o,n){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Ml;)uv(e.trunk,o,null,Ml),e.branches.forEach((a,r)=>uv(a,n[r],e.trunk.a,Ml)),e.remainder-=Ml}var ks={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function hv({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new ke,bbox:null,dynamics:mv(),uTrunk:{value:new ke},uBranch:{value:Array.from({length:6},()=>new ke)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ke},uWidth:{value:12},init(i){this.bbox?this.bbox.union(i):this.bbox=i.clone(),i=this.bbox,this.base=i.min.y,this.height=i.max.y-i.min.y,this.cx=(i.min.x+i.max.x)/2,this.cz=(i.min.z+i.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(i.max.x-i.min.x,i.max.z-i.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(i){let s=e();s.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let d=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let h=Array.from({length:6},(v,c)=>{let p=c*2.39996323;return s.at(this.cx+Math.cos(p)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(p)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});dv(this.dynamics,i,d,h),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((v,c)=>v.fromArray(this.dynamics.branches[c].d))}},n={centers:{value:ks.centers.map(i=>new K(i[0],i[1],i[2]))},radii:{value:ks.radii.map(i=>new K(...i))},right:{value:new K(...ks.right)},depth:{value:new K(...ks.depth)}};return{Tree:o,TREE_VOLUME:n,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function pv({scene:e,oilSun:t,plasterLive:o,visibleSunOn:n,shadow:a,knobs:r}){let i=new ya,s={base:new K(-.84,-.242,-.485).normalize(),light:null,t:.5};{let p=new l1("#ffedd2",.55);p.castShadow=!0,p.shadow.mapSize.set(4096,4096);let f=p.shadow.camera;f.left=-It.half,f.right=It.half,f.top=It.half,f.bottom=-It.half,f.near=It.near,f.far=It.far,p.shadow.bias=-8e-5,p.shadow.normalBias=.055;let l=new Ka;l.position.set(8,2,0),i.add(l),p.target=l,i.add(p),i.add(new i1("#f4f2e8","#aeb492",.45)),s.light=p,d(.5)}function d(p){s.t=p;let f=(p-.5)*Math.PI*.85,l=s.base.clone().applyAxisAngle(new K(0,1,0),f);t.value.copy(l).negate(),s.light.position.copy(l.multiplyScalar(-420)).add(s.light.target.position)}function h(p){o.value=p?1:0,n.value=p?1:0,p?e.add(i):e.remove(i)}function v(){if(!s.light)return;let p=r.shadow||4096;if(p!==s.light.shadow.mapSize.x){s.light.shadow.mapSize.set(p,p),s.light.shadow.map&&(s.light.shadow.map.dispose(),s.light.shadow.map=null);let f=4096/p;s.light.shadow.bias=-8e-5*f,s.light.shadow.normalBias=.055*f}}function c(){s.light&&(s.light.shadow.map&&(a.map.value=s.light.shadow.map.texture,a.matrix.value.copy(s.light.shadow.matrix),a.size.value.copy(s.light.shadow.mapSize)),a.on.value=i.parent===e&&s.light.shadow.map?a.strength??1:0)}return{SUN:s,sunRig:i,placeSun:d,setLiveLight:h,updateShadowMapSize:v,updateShadowUniforms:c}}var ry=18/36;function kl(e){return 2*Math.atan(ry/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(kl(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var vv=-.135;function sy(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(vv+t*(-.2068-vv))*o}var iy=.122;function xv({canvas:e}){let t=new js(kl(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:iy,hold:1};function n(){t.setViewOffset(innerWidth,innerHeight,sy(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}n();let a=new K(3,4.45,120),r=new K(8,4.45,0);t.position.copy(a);let i=null,s=null,d={target:r.clone(),update(){i?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let h=()=>s||=import("./OrbitControls-LCSJER3Z.js").then(({OrbitControls:x})=>{let S=new x(t,e);S.target=d.target,S.enableDamping=!0,S.dampingFactor=.06,S.minDistance=6,S.maxDistance=320,S.maxPolarAngle=Math.PI*.495,S.enabled=!v.on,i=S}),v=null,c=()=>{};function p(x){v=x.FLY,c=()=>x.syncFromCamera()}function f(x,S,g,m,w,k){return t.position.set(x,S,g),t.lookAt(m,w,k),c(),{eye:t.position.toArray(),yaw:v.yaw,pitch:v.pitch}}function l(x){if(v.on=x==="fly",v.on)d.update(),c(),i&&(i.enabled=!1);else{let g=new K;t.getWorldDirection(g),d.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=v.fov0,n(),i?(i.enabled=!0,i.update()):h().catch(m=>{s=null,console.error("the orbit camera did not load",m)})}let S=document.getElementById("c-cam");S&&S.value!==x&&(S.value=x)}function _(){i&&(i.enabled=!1),t.position.copy(a),d.target.copy(r),t.up.set(0,1,0),t.lookAt(r),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=v.fov0=kl(t.aspect),n(),t.updateProjectionMatrix(),v.on=!0,c();let x=document.getElementById("c-cam");x&&(x.value="fly")}let y=1.33;function E(){_(),t.position.lerpVectors(r,a,y),d.target.copy(r)}return{camera:t,controls:d,heroFov:kl,HORIZON:o,applyHorizon:n,HERO_POS:a,HERO_TARGET:r,DEFAULT_PULLBACK:y,LOOKAT:f,setCamMode:l,restoreHero:_,restoreDefault:E,bindFly:p}}var zl=.125,ly=.1,Gc=[.1,.26],Wa=14;function cy(e,t){let o=e.attributes.position,n=new K,a=new Uint8Array(o.count);for(let r=0;r<o.count;r++)n.fromBufferAttribute(o,r).applyMatrix4(t),a[r]=N1.some(([i,s,d,h,v])=>Math.hypot(n.x-i-d*(n.y-v),n.z-s-h*(n.y-v))<.125)?1:0;return r=>{let i=r.array,s=[];for(let d=0;d<i.length;d+=3)a[i[d]]&&a[i[d+1]]&&a[i[d+2]]&&s.push(i[d],i[d+1],i[d+2]);return new ye(new i.constructor(s),1)}}function gv(e){let t,o=new Promise(a=>{t=a}),n={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:zl,states:new Array(Wa).fill(null),beats:new Float64Array(Wa),back:[],eye:null,who:[0,0,0,0,0],start(){if(n.begun)return;if(n.begun=!0,!e.url||typeof Worker>"u")return void n.onPage();let a;try{a=new Worker(e.url,{type:"module"})}catch(r){return console.warn("no cloth worker, solving on the page",r),void n.onPage()}a.onmessage=({data:r})=>{r.type==="ready"?t(r):n.known(r.beat,new Float32Array(r.data))},a.onerror=r=>{console.warn("the cloth worker failed, solving on the page",r.message||r),n.worker=null,n.inFlight=!1,n.onPage()},a.postMessage({type:"init",dir:e.dir,top:e.top}),n.worker=a},async onPage(){let{createBeats:a}=await Re(()=>import("./cloth-sim-M63R6NMY.js"),"the washing");n.clock=n.shown=n.asked=n.newest=0,n.states.fill(null),n.sim=a(e,(r,i)=>n.known(r,i)),t(n.sim.sim.shape())},async prepare(a){n.start();let r=await o;return a.updateWorldMatrix(!0,!1),n.hang(a,r)},hang(a,{near:r,far:i,farther:s,lies:d,sewn:h,folds:v,across:c,down:p,first:f}){let l=new Xe,_=f.length/R1,y=new Float32Array(_*3),E=new Float32Array(_*3);l.setAttribute("position",new ye(y,3)),l.setAttribute("normal",new ye(E,3)),l.setAttribute("aCloth",new ye(d,4)),l.setAttribute("aSewn",new ye(h,4)),l.setAttribute("aFold",new ye(v,3,!0)),l.setAttribute("aAcross",new ye(c,3,!0)),l.setAttribute("aDown",new ye(p,3,!0)),l.setIndex(new ye(r,1)),l.boundingSphere=new Ho(new K(wt.mid[0],Ea(0)-.5,wt.mid[1]),3.7);let x=n.mesh=new ze(l,a.material);return x.name="The washing",x.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:l.index,far:new ye(i,1),sun:new ye(s,1),on:"near"}},n.levels=[{error:.0045,from:20,index:x.userData.lod.far}],n.count=_,n.first=f,n.show(f),n.posts=cy(a.geometry,a.matrixWorld),a.geometry.index&&a.geometry.setIndex(n.posts(a.geometry.index)),x},show(a){let r=n.mesh.geometry.attributes.position,i=n.mesh.geometry.attributes.normal,s=r.array,d=i.array;for(let h=0,v=0;v<s.length;h+=6,v+=3)s[v]=a[h],s[v+1]=a[h+1],s[v+2]=a[h+2],d[v]=a[h+3],d[v+1]=a[h+4],d[v+2]=a[h+5];r.needsUpdate=i.needsUpdate=!0},known(a,r){let i=Math.floor(n.shown/Sa)-1;for(let s=0;s<Wa;s++)n.states[s]&&(n.beats[s]<i||s===a%Wa)&&(n.back.push(n.states[s].buffer),n.states[s]=null);n.states[a%Wa]=r,n.beats[a%Wa]=a,n.newest=a,a>=n.asked&&(n.inFlight=!1)},at(a){return a>0?n.states[a%Wa]:n.first},passer(a){let r=n.who,i=n.eye;if(!i||!(a>0))return;let s=i.x-wt.mid[0],d=i.z-wt.mid[1],h=Math.max(0,Math.abs(s*wt.along[0]+d*wt.along[1])-2.6),v=Math.hypot(h,s*wt.across[0]+d*wt.across[1]),c=i.y>Ea(0)+1.2?0:Math.min(1,Math.max(0,(2.4-v)/.9)),p=Math.min(1,a*6),f=r[4]>.01?(i.x-r[0])/a:0,l=r[4]>.01?(i.z-r[1])/a:0,_=Math.max(1,Math.hypot(f,l)/2.2);r[2]+=(f/_-r[2])*p,r[3]+=(l/_-r[3])*p,r[0]=i.x,r[1]=i.z,r[4]+=(c-r[4])*p,r[4]<.002&&(r[4]=0)},step(a){if(!n.mesh||!(n.worker||n.sim))return;a=Math.min(a,ly),n.passer(a);let r=!!n.seen&&!n.seen();if(r&&n.clock>8){n.fresh=!0;return}let i=(Gc[1]-(n.clock-n.newest*Sa))/(Gc[1]-Gc[0]);n.pace+=((i>1?1:i<0?0:i)-n.pace)*Math.min(1,a*4),n.pace>.995&&(n.pace=1),a*=n.pace,n.clock+=a;let s=Math.floor(n.clock/Sa+1e-6);if(!n.inFlight&&s>n.asked){let[u,L]=e.state(),T=n.who,R=n.back;n.back=[],n.asked=Math.min(s,n.asked+3),n.inFlight=!0;let A={type:"beat",to:n.asked,now:n.clock,U:u,adv:L,who:[T[0]+T[2]*n.late,T[1]+T[3]*n.late,T[2],T[3],T[4]],back:R,fresh:n.fresh};n.fresh=!1,n.worker?n.worker.postMessage(A,R):n.sim.ask(A)}let d=(n.newest-1)*Sa,h=n.clock-d;h>n.late?n.late=Math.min(h+.012,.34):n.late+=(zl-n.late)*a*.04,n.late-zl<5e-4&&(n.late=zl);let v=n.clock-n.late-n.shown-a;if(n.shown=Math.max(n.shown,Math.min(d,Math.abs(v)<1e-4?n.clock-n.late:n.shown+a*(1+Math.max(-.35,Math.min(.2,v*2))))),r||!(n.shown>0))return;let c=Math.min(Math.floor(n.shown/Sa+1e-9),n.newest-2),p=n.shown/Sa-c,f=n.at(c-1),l=n.at(c),_=n.at(c+1),y=n.at(c+2);if(!f||!l||!_||!y)return;let E=p*p,x=E*p,S=-.5*x+E-.5*p,g=1.5*x-2.5*E+1,m=-1.5*x+2*E+.5*p,w=.5*x-.5*E,k=n.mesh.geometry.attributes.position,b=n.mesh.geometry.attributes.normal,M=k.array,z=b.array;for(let u=0,L=0;L<M.length;u+=6,L+=3)M[L]=f[u]*S+l[u]*g+_[u]*m+y[u]*w,M[L+1]=f[u+1]*S+l[u+1]*g+_[u+1]*m+y[u+1]*w,M[L+2]=f[u+2]*S+l[u+2]*g+_[u+2]*m+y[u+2]*w,z[L]=l[u+3]+(_[u+3]-l[u+3])*p,z[L+1]=l[u+4]+(_[u+4]-l[u+4])*p,z[L+2]=l[u+5]+(_[u+5]-l[u+5])*p;k.needsUpdate=b.needsUpdate=!0}};return n}function wv({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:n=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new K(.9207,.3903,0)}},r=e;function i(S,g){let m=Math.sin(S*127.1+g*311.7)*43758.5453;return m-Math.floor(m)}let s=new Float64Array(256*6).fill(NaN);function d(S,g,m){s[S]=g,s[S+1]=m,s[S+2]=i(g,m),s[S+3]=i(g+1,m),s[S+4]=i(g,m+1),s[S+5]=i(g+1,m+1)}function h(S,g){let m=((g&15)*16+(S&15))*6;return(s[m]!==S||s[m+1]!==g)&&d(m,S,g),m+2}function v(S,g){let m=Math.floor(S),w=Math.floor(g),k=S-m,b=g-w;k=k*k*(3-2*k),b=b*b*(3-2*b);let M=h(m,w),z=s[M],u=s[M+1],L=s[M+2],T=s[M+3];return(z*(1-k)+u*k)*(1-b)+(L*(1-k)+T*k)*b}let c=new Float64Array(8),p=(S,g)=>{c[S]=s[g],c[S+1]=s[g+1],c[S+2]=s[g+2],c[S+3]=s[g+3]},f=Ir.toHalfFloat;function l(){let S=0,g=0;for(;S===0;)S=Math.random();for(;g===0;)g=Math.random();return Math.sqrt(-2*Math.log(S))*Math.cos(2*Math.PI*g)}let _={x:NaN,y:NaN,z:NaN},y={dir:new ke(.92,.39).normalize(),mean:1.8,U:1.8,Us:1.8,adv:0,step(S){let m=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*S+m*Math.sqrt(S)*l(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*S,this.Us+=(this.U-this.Us)*Math.min(1,S/2.5),a.spd.value=this.Us,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(S,g,m,w){return _.x=S,_.y=g,_.z=m,this.atPoint(_,w)},atPoint({x:S,y:g,z:m},w){let k=this.dir,b=S*k.x+m*k.y-this.adv,M=-S*k.y+m*k.x,z=v(b*.04,M*.1),u=v(b*.17+7.3,M*.24-3.1),L=.45+1*z+.35*(u-.5),T=.55+.45*Math.min(Math.max((g-r+.4)/5,0),1),R=this.U*L*T,A=(u-.5)*.45,D=Math.cos(A),N=Math.sin(A);return w.x=R*(k.x*D-k.y*N),w.y=R*(k.x*N+k.y*D),w}},E={W:n[0],H:n[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ke},uSize:{value:new ke(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(S){this.box=S;let g=this.W*this.H;this.d=new Float32Array(g*2),this.v=new Float32Array(g*2),this.w0=new Float32Array(g);for(let m=0;m<this.H;m++)for(let w=0;w<this.W;w++)this.w0[m*this.W+w]=2*Math.PI*(1.15+.09*(v(w*.11,m*.13)-.5));this.data=new Uint16Array(g*4),this.tex=new Oo(this.data,this.W,this.H,wn,rn),this.tex.minFilter=this.tex.magFilter=io,this.tex.wrapS=this.tex.wrapT=Gs,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(S.min.x,S.min.z),this.uSize.value.set(S.max.x-S.min.x,S.max.z-S.min.z)},step(S){if(!this.box)return;let{W:g,H:m,d:w,v:k,w0:b,data:M}=this,z=this.uSize.value.x/g,u=this.uSize.value.y/m,L=this.uMin.value.x,T=this.uMin.value.y,R=.38,A=.7,D=.16,N=3,O=y.dir.x,H=y.dir.y,P=y.adv,F=y.Us,G=.55+.45*Math.min(Math.max((r+.4-r+.4)/5,0),1),U=.35,$=(1-U)*1.05*y.mean*y.mean*G*G,W=A*$*O,B=A*$*H,I=A*U,Z=NaN,ae=NaN,ee=NaN,te=NaN;for(let j=0;j<m;j++){let J=T+(j+.5)*u,re=J*H,Q=J*O;for(let ne=0;ne<g;ne++){let oe=j*g+ne,Y=oe*2,le=L+(ne+.5)*z,pe=le*O+re-P,ve=-le*H+Q,me=pe*.04,X=ve*.1,se=Math.floor(me),ce=Math.floor(X);me-=se,X-=ce,me=me*me*(3-2*me),X=X*X*(3-2*X),(se!==Z||ce!==ae)&&(Z=se,ae=ce,p(0,h(se,ce)));let Me=(c[0]*(1-me)+c[1]*me)*(1-X)+(c[2]*(1-me)+c[3]*me)*X;me=pe*.17+7.3,X=ve*.24-3.1,se=Math.floor(me),ce=Math.floor(X),me-=se,X-=ce,me=me*me*(3-2*me),X=X*X*(3-2*X),(se!==ee||ce!==te)&&(ee=se,te=ce,p(4,h(se,ce)));let we=(c[4]*(1-me)+c[5]*me)*(1-X)+(c[6]*(1-me)+c[7]*me)*X,Pe=F*(.45+1*Me+.35*(we-.5))*G,Ae=(we-.5)*.45,Ne=Math.cos(Ae),_e=Math.sin(Ae),Te=Pe*(O*Ne-H*_e),nt=Pe*(O*_e+H*Ne),Je=Math.sqrt(Te*Te+nt*nt),Ge=b[oe],So=ne>0?Y-2:Y,kt=ne<g-1?Y+2:Y,Ht=j>0?Y-2*g:Y,Xt=j<m-1?Y+2*g:Y,jn=w[So]+w[kt]+w[Ht]+w[Xt]-4*w[Y],gn=w[So+1]+w[kt+1]+w[Ht+1]+w[Xt+1]-4*w[Y+1],Do=W+I*Je*Te-Ge*Ge*w[Y]-2*R*Ge*k[Y]+N*jn,ga=B+I*Je*nt-Ge*Ge*w[Y+1]-2*R*Ge*k[Y+1]+N*gn;k[Y]+=Do*S,k[Y+1]+=ga*S,w[Y]+=k[Y]*S,w[Y+1]+=k[Y+1]*S;let Jo=Math.sqrt(w[Y]*w[Y]+w[Y+1]*w[Y+1]);Jo>D&&(w[Y]*=D/Jo,w[Y+1]*=D/Jo),M[oe*4]=f(w[Y]),M[oe*4+1]=f(w[Y+1]),M[oe*4+2]=f(Je)}}this.tex.needsUpdate=!0}},x=gv({url:o?null:t,dir:y.dir.toArray(),top:r,state:()=>[y.U,y.adv]});return{WIND:a,Wind:y,Grass:E,Cloth:x}}function yv({onReport:e,onEnd:t}){let o=document.getElementById("loading"),n=o&&o.querySelector(".fill"),a=o&&o.querySelector(".pct"),r=-1,i=0,s=0,d=0,h="loading",v=f=>{if(!Number.isFinite(f))return;i=Math.max(i,Math.min(1,f));let l=i===1?100:Math.min(99,Math.round(i*100));l!==r&&(r=l,o?.report?.(l),n&&(n.style.transform="scaleX("+l/100+")"),a&&(a.textContent=l+"%"),o&&o.setAttribute("aria-valuenow",String(l)))},c=f=>{Number.isFinite(f)&&(s=Math.max(s,f),v(s))},p=f=>{clearInterval(d),d=setInterval(()=>{if(i>=f-5e-4){clearInterval(d);return}v(Math.max(s,i+(f-i)*.08))},120)};return v(.02),e(f=>{if(f.type==="progress"&&f.total)c(.02+.43*Math.min(1,f.loaded/f.total));else if(f.type==="stage"){let l={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[f.stage];l&&typeof f.frac=="number"?(clearInterval(d),c(l[0]+(l[1]-l[0])*Math.min(1,f.frac))):l&&(c(l[0]),p(f.stage==="warming"?.855:l[1]))}else f.type==="ready"&&(clearInterval(d),c(1))}),addEventListener("message",f=>{f.origin!==location.origin||f.source!==window.parent||!f.data||h==="done"||f.data.isola==="progress"&&typeof f.data.f=="number"&&c(Math.min(.99,f.data.f))}),{ready(){h!=="done"&&(h="done",clearInterval(d),t())},get state(){return h}}}var bv=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Uc=e=>Math.atan2(Math.sin(e),Math.cos(e)),fy=1.9;function _v({camera:e,canvas:t,FLY:o,moving:n,groundY:a,trunk:r,onChange:i,enabled:s,lens:d=()=>{}}){let h={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:.052},tall:{fov:64,pitch:.067},open:40.2,near:.12,down:-1.15,high:.75},v=(Q=innerWidth/innerHeight)=>{let ne=bv((Q-.5)/1.1),oe=h.tall,Y=h.wide,le=oe.fov+(Y.fov-oe.fov)*ne,pe=2*Math.atan(Math.tan(h.open*Math.PI/180)/Q)*180/Math.PI;return{fov:Math.min(le,Math.max(32,pe)),pitch:oe.pitch+(Y.pitch-oe.pitch)*ne}},c=0,p=null,f=()=>p?p.lens(innerWidth/innerHeight):v(),l=Q=>{Q===c&&!Q||(c=Q,d(Q,f().fov,h.near))},_=null,y=[],E="free",x=null,S=new f1,g=new ke;function m(Q){Q.updateWorldMatrix(!0,!1);let ne=Q.geometry;ne.boundingBox||ne.computeBoundingBox();let oe=ne.boundingBox.clone(),Y=ne.attributes.position,le=-1/0,pe=new K,ve=(oe.max.x-oe.min.x)*.2,me=(oe.min.z+oe.max.z)/2;if(Y&&Y.array)for(let Me=0;Me<Y.count;Me++)pe.fromBufferAttribute(Y,Me),Math.abs(pe.x)<ve&&pe.z>me&&pe.y>le&&(le=pe.y);Number.isFinite(le)||(le=oe.min.y+(oe.max.y-oe.min.y)*.4);let X=Q.matrixWorld.clone(),se=new K(0,le,me+(oe.max.z-me)*.15).applyMatrix4(X),ce=new K().setFromMatrixColumn(X,2);ce.y=0,ce.normalize(),_={mat:X,inv:X.clone().invert(),bb:oe,seat:se,fwd:ce}}function w(Q,ne=0){Q.updateWorldMatrix(!0,!1);let oe=Q.geometry;oe.boundingBox||oe.computeBoundingBox();let Y=oe.boundingBox.clone();ne&&Y.expandByScalar(-ne),y.push({inv:Q.matrixWorld.clone().invert(),bb:Y})}let k=new K,b=new K,M=new rt,z=new jf,u=new K;function L(Q,ne,oe,Y,le){if(k.copy(oe.origin).applyMatrix4(Q),b.copy(oe.direction).transformDirection(Q),M.copy(ne),Y){let pe=new K().setFromMatrixColumn(le,0).length(),ve=new K().setFromMatrixColumn(le,1).length(),me=new K().setFromMatrixColumn(le,2).length();M.min.x-=Y/pe,M.max.x+=Y/pe,M.min.y-=Y/ve,M.max.y+=Y/ve,M.min.z-=Y/me,M.max.z+=Y/me}return z.set(k,b),z.intersectBox(M,u)?u.applyMatrix4(Q.clone().invert()).distanceTo(oe.origin):1/0}function T(Q,ne,oe){if(!_||!s())return!1;let Y=t.getBoundingClientRect();g.set((Q-Y.left)/Y.width*2-1,-((ne-Y.top)/Y.height)*2+1),e.updateMatrixWorld(),S.setFromCamera(g,e);let le=S.ray,pe=_.seat.distanceTo(le.origin),ve=Y.height/2/Math.tan(e.fov*Math.PI/360),me=Math.max(.05,(oe?14:4)*pe/ve),X=L(_.inv,_.bb,le,me,_.mat);if(!Number.isFinite(X))return!1;for(let se of y)if(L(se.inv,se.bb,le,0,null)<X-.3)return!1;if(r()){let se=r(),ce=le.origin.x-se.x,Me=le.origin.z-se.z,we=le.direction.x,Pe=le.direction.z,Ae=we*we+Pe*Pe,Ne=2*(ce*we+Me*Pe),_e=ce*ce+Me*Me-.6*.6,Te=Ne*Ne-4*Ae*_e;if(Ae>1e-9&&Te>0){let nt=(-Ne-Math.sqrt(Te))/(2*Ae);if(nt>0&&nt<X-.3&&le.origin.y+le.direction.y*nt<se.top)return!1}}return!0}let R=(Q,ne,oe,Y=new K)=>Y.set(_.seat.x+_.fwd.x*oe-_.fwd.z*Q,_.seat.y+ne,_.seat.z+_.fwd.z*oe+_.fwd.x*Q),A=()=>Math.atan2(-_.fwd.x,-_.fwd.z);function D(Q,ne,oe=new K){R(0,h.up+Math.sin(ne)*h.nod,h.ahead,oe);let Y=h.lean+h.dip*bv((-ne-.15)/.75);return oe.x+=Math.sin(Q)*Y,oe.z+=Math.cos(Q)*Y,oe}let N=()=>{let Q=A(),{pitch:ne}=v();return{pos:D(Q,ne),yaw:Q,pitch:ne}};function O(){let Q=new K;_.mat.decompose(new K,new Ut,Q);let ne=_.seat.clone().applyMatrix4(_.inv),oe=R(0,0,(_.bb.max.z-ne.z)*Q.z+fy+.35),Y=r();if(Y){let le=oe.x-Y.x,pe=oe.z-Y.z,ve=Math.hypot(le,pe);if(ve<Y.r+.2){let me=(Y.r+.2)/Math.max(ve,.001);oe.x=Y.x+le*me,oe.z=Y.z+pe*me}}return oe.y=Math.max(1.2,a(oe.x,oe.z)+1.8),{pos:oe,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let H=Q=>(Q=Math.pow(Q,.85),Q*Q*Q*(Q*(6*Q-15)+10));function P(Q){let ne=0;for(let me=1;me<Q.length;me++)ne+=Math.hypot(Q[me].x-Q[me-1].x,Q[me].z-Q[me-1].z);let oe=Math.min(600,Math.max(8,Math.ceil(ne/.08))),Y=ne/oe,le=[Q[0]],pe=1,ve=0;for(let me=1;me<oe;me++){let X=Q[pe-1],se=Q[pe],ce=Math.hypot(se.x-X.x,se.z-X.z);for(;me*Y-ve>ce&&pe<Q.length-1;)ve+=ce,pe++,X=se,se=Q[pe],ce=Math.hypot(se.x-X.x,se.z-X.z);let Me=(me*Y-ve)/(ce||1);le.push({x:X.x+(se.x-X.x)*Me,z:X.z+(se.z-X.z)*Me})}if(le.push(Q.at(-1)),Q.length>2)for(let me=Math.ceil(2*(.4/Y)**2)+6;me--;){let X=le[0];for(let se=1;se<oe;se++){let ce=le[se];le[se]={x:ce.x*.5+(X.x+le[se+1].x)*.25,z:ce.z*.5+(X.z+le[se+1].z)*.25},X=ce}}return{p:le,L:ne}}let F=.8,G=new K;function U(Q,ne,oe,Y,le=Uc(ne.yaw-o.yaw)){let pe=(Y==="seated"?o.vel:G).clone().setY(0).clampLength(0,3);G.set(0,0,0),x={lens:c,T:oe,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:le,end:ne,way:oe?P([{x:e.position.x,z:e.position.z},...Q,{x:ne.pos.x,z:ne.pos.z}]):null,coast:pe,t:0,next:Y}}function $(Q){let ne=Q.x-_.seat.x,oe=Q.z-_.seat.z,Y=_.fwd,le=-ne*Y.z+oe*Y.x,pe=ne*Y.x+oe*Y.z,ve=r(),me=le<0?-1:1,X=[];if(pe<.9&&!(Math.abs(le)<1.2&&pe>.2)){if(ve){let se=R(me*2.1,0,-.3),ce=se.x-Q.x,Me=se.z-Q.z,we=Math.min(1,Math.max(0,((ve.x-Q.x)*ce+(ve.z-Q.z)*Me)/(ce*ce+Me*Me||1)));Math.hypot(Q.x+ce*we-ve.x,Q.z+Me*we-ve.z)<1.1&&(me=-me)}(Math.abs(le)<1.6||pe<-.6)&&X.push(R(me*2.15,0,-.3)),X.push(R(me*1.35,0,.95))}else pe>1.1&&X.push(R(Math.max(-.5,Math.min(.5,le)),0,.9));return{list:X,way:me}}function W(){let{list:Q,way:ne}=$(e.position),oe=N(),Y=Uc(oe.yaw-o.yaw);Math.abs(Y)>2.6&&Y*ne>0&&(Y-=ne*2*Math.PI);let le=0,pe=e.position;for(let ve of[...Q,oe.pos])le+=Math.hypot(ve.x-pe.x,ve.z-pe.z),pe=ve;U(Q,oe,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(le,.62),2.2+.75*Math.abs(Y))),"seated",Y)}function B(Q,ne=null){if(!(!(_||ne)||E==="in"||E==="seated")){if(p=ne,E="in",i(!0),p){let oe=p.pose(innerWidth/innerHeight),Y=Uc(oe.yaw-o.yaw);U([],oe,Q?0:p.lasts(e.position.distanceTo(oe.pos),Math.abs(Y)),"seated",Y),Q&&Z(0);return}Q?(U([],N(),0,"seated"),Z(0)):W()}}function I(){if(E!=="seated"&&E!=="in")return;if(p){U([],p.out(o),p.up,"free"),E="out",i(!1);return}let Q=E==="seated"||e.position.distanceTo(_.seat)<1.6,ne=O(),oe=Q?[]:$(e.position).list;U(oe,ne,Q?1.7:2.2,"free"),E="out",i(!1)}function Z(Q){if(E!=="free"){if((E==="seated"||E==="in")&&n()&&I(),o.vel.set(0,0,0),o.goal?.set(0,0,0),x){let ne=x;ne.t=Math.min(ne.T,ne.t+Q);let oe=ne.T>0?ne.t/ne.T:1,Y=H(oe),{from:le,end:pe}=ne;if(oe<1){let{p:ve}=ne.way,me=ne.t<F?ne.t*(1-ne.t/F)**3:0,X=Y*(ve.length-1),se=Math.min(ve.length-2,Math.floor(X)),ce=X-se;G.copy(e.position),e.position.set(ve[se].x+(ve[se+1].x-ve[se].x)*ce+ne.coast.x*me,le.y+(pe.pos.y-le.y)*Y,ve[se].z+(ve[se+1].z-ve[se].z)*ce+ne.coast.z*me),Q>0&&G.subVectors(e.position,G).divideScalar(Q),o.yaw=le.yaw+ne.turn*Y,o.pitch=le.pitch+(pe.pitch-le.pitch)*Y}else e.position.copy(pe.pos),o.yaw=le.yaw+ne.turn,o.pitch=pe.pitch,G.set(0,0,0);o.lookX=o.lookY=0,l(ne.lens+((ne.next==="seated"?1:0)-ne.lens)*Y),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),ne.t>=ne.T&&(E=ne.next,x=null,p&&(E==="free"?p=null:p.settle()));return}E==="seated"&&(l(1),p?p.keep(o,Q,e.position):(o.pitch=Math.max(h.down,Math.min(h.high,o.pitch)),D(o.yaw,o.pitch,e.position)),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let ae=null,ee=null,te=0,j=0,J=!1;t.addEventListener("pointerdown",Q=>{Q.isPrimary&&Q.button===0&&(ee={id:Q.pointerId,x:Q.clientX,y:Q.clientY,t:performance.now()})}),addEventListener("pointerup",Q=>{let ne=ee;if(ee=null,!ne||Q.pointerId!==ne.id)return;let oe=Q.pointerType!=="mouse",Y=oe?12:6;Math.hypot(Q.clientX-ne.x,Q.clientY-ne.y)>Y||performance.now()-ne.t>600||(E==="free"&&T(Q.clientX,Q.clientY,oe)?B(!1):E==="free"&&ae&&(g.set(Q.clientX/innerWidth*2-1,1-Q.clientY/innerHeight*2),e.updateMatrixWorld(),S.setFromCamera(g,e),ae.hit(S.ray)&&B(!1,ae)))}),t.addEventListener("pointermove",Q=>{if(Q.pointerType!=="mouse"||Q.buttons){J&&re(!1);return}let ne=Q.clientX,oe=Q.clientY,Y=()=>{te=performance.now(),re(E==="free"&&T(ne,oe,!1))};clearTimeout(j),performance.now()-te>60?Y():j=setTimeout(Y,60)}),t.addEventListener("pointerleave",()=>re(!1));function re(Q){Q!==J&&(J=Q,document.body.classList.toggle("over-bench",Q))}return{addBench:m,addOccluder:w,get offer(){return ae},set offer(Q){ae=Q},tick:Z,sit:B,stand:I,pose:N,headAt:D,holds:()=>E!=="free",release(){E!=="free"&&(E="free",x=null,l(0),i(!1),p=null)},refit(){c&&d(c,f().fov,h.near)},lens:v,get state(){return E},get place(){return p},ready:()=>!!_&&s(),far:Q=>_?Math.hypot(Q.x-_.seat.x,Q.z-_.seat.z):1/0,get info(){return _&&{seat:_.seat.toArray(),fwd:_.fwd.toArray(),ground:a(_.seat.x,_.seat.z)}},LOOK:h}}function Sv(e,t){let o=e.matrixWorld.clone().invert(),n=new Le,a=bi(o),r=new Yt,i=new rt,s=new K,d=new K,h=[],v=new WeakMap;function c(y){if(!y.isPerspectiveCamera||y.isArrayCamera||!e.visible)return 0;y.updateWorldMatrix(!0,!1),n.multiplyMatrices(o,y.matrixWorld),s.setFromMatrixPosition(n);let E=s.z>t.z[1]?1:s.z<t.z[0]?-1:0;if(!E||s.y<.2||s.y>3.2)return 0;let x=t.z[E>0?1:0];if(Math.abs(s.z-x)>5)return 0;n.multiply(y.projectionMatrixInverse);for(let S=0;S<4;S++)if(d.set(S&1?1:-1,S&2?1:-1,-1).applyMatrix4(n),(d.z-x)*E<.1||(d.sub(s),d.z*E>=0)||(d.multiplyScalar((x-.4*E-s.z)/d.z).add(s),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return E}function p(y){y?.visible&&(y.visible=!1,h.push(y))}function f(y,E){if(!y.visible||y.castShadow||!y.geometry.boundingBox)return;let x=v.get(y);x||(y.updateWorldMatrix(!0,!1),x=y.geometry.boundingBox.clone().applyMatrix4(n.multiplyMatrices(o,y.matrixWorld)),v.set(y,x)),(E>0?x.max.z<t.z[1]-1.5:x.min.z>t.z[0]+1.5)&&p(y)}function l(y,E,x,S){let g=c(y);if(g){if(p(E),S){n.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),r.setFromProjectionMatrix(n);let m=t.z[g>0?1:0],w=(k,b)=>{!k.visible||!k.geometry.boundingBox||(i.copy(a.local(k,b)),g>0?i.min.z=Math.max(i.min.z,m-.45):i.max.z=Math.min(i.max.z,m+.45),(i.isEmpty()||!r.intersectsBox(i))&&a.omit(k))};for(let{mesh:k,drift:b}of S)w(k,b);for(let k of x)w(k.mesh,1.05);return}for(let m of x)f(m.mesh,g)}}function _(){for(a.end();h.length;)h.pop().visible=!0}return{covered:c,begin:l,end:_}}var Ev=[.003,.006],$c=6e3;function Mv({camera:e,size:t=512,share:o=.05,knobs:n={}}){let a=[],r=[],i=new K,s=new K;function d(c,p=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),a.some(f=>f.o===c)||a.push({o:c,least:p})}function h(){if(n.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/o;for(let{o:p,least:f}of a){let l=p.geometry,_=l.index,y=l.boundingSphere;p.getWorldScale(s);let E=i.copy(y.center).applyMatrix4(p.matrixWorld).distanceTo(e.position)-y.radius*Math.max(s.x,s.y,s.z),x=_;for(let{error:S,index:g}of p.userData.lod?.fine||[])g.count<x.count&&(S<=f||E>S*c)&&(x=g);x!==_&&(r.push(p,_),l.setIndex(x))}}function v(){for(;r.length;){let c=r.pop();r.pop().geometry.setIndex(c)}}return{add:d,mirror:h,main:v,list:a}}var Vc=5e4,kv=e=>e.isInterleavedBufferAttribute?e.data:e,jc=e=>{let t=e.getWorldScale(new K);return Math.max(t.x,t.y,t.z)||1};function zv(e,t){let o=new Set;for(let a of t){for(let r of Object.values(a.geometry.attributes))o.add(kv(r));a.geometry.index&&o.add(a.geometry.index)}let n=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(r=>o.has(kv(r)))&&n.push(a)}),n}function Lv(e,t,{workerUrl:o,ratio:n=.2,error:a=.03,far:r=null,farOnly:i=[],keep:s=new Set}){return new Promise((d,h)=>{let v;try{v=new Worker(o,{type:"module"})}catch(y){h(y);return}let c=[],p=performance.now(),f=0,l=(y,E,x,S)=>{let g=y.geometry,m=g.index,w=g.attributes.position;if(!m||!m.array||!w||g.groups.length)return;let k=w.count,b=new Float32Array(k*3);for(let z=0;z<k;z++)b[z*3]=w.getX(z),b[z*3+1]=w.getY(z),b[z*3+2]=w.getZ(z);let M=new Uint32Array(m.array);c.push({id:f,o:y,level:E,before:M.length/3,n:k}),v.postMessage({id:f++,index:M,positions:b,target:Math.max(3,Math.floor(M.length*x/3)*3),error:S/jc(y),lock:E==="near"},[M.buffer,b.buffer])};for(let y of e)l(y,"near",y.userData.lightenRatio||n,y.userData.lightenError||a),r&&l(y,"far",r.ratio,r.error);if(r)for(let y of i)l(y,"far",r.ratio,r.error);if(!c.length){v.terminate(),d([]);return}let _=new Map;v.onerror=y=>{v.terminate(),h(y.error||new Error(y.message))},v.onmessage=({data:{id:y,index:E}})=>{if(_.set(y,E),_.size<c.length)return;v.terminate();for(let g of t)g.geometry.dispose();let x=new Map;for(let g of c){let m=_.get(g.id),w=new ye(g.n<=65536?new Uint16Array(m):m,1),k=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(w),k.near=w):k.far=w;let b=x.get(g.o)||x.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);b[g.level==="near"?2:3]=m.length/3}for(let g of t)s.has(g.geometry)||ar(g,new Set);let S=[...x.values()];S.forEach(g=>g.push(Math.round(performance.now()-p))),d(S)}})}function Ll(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,n=o.count,a=new Float32Array(n*3);for(let r=0;r<n;r++)a[r*3]=o.getX(r),a[r*3+1]=o.getY(r),a[r*3+2]=o.getZ(r);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n,scale:jc(t)}})}function Tv(e,{workerUrl:t,ratio:o=.04,error:n=.4,fine:a=null,later:r=i=>i()}){return new Promise((i,s)=>{let d;try{d=new Worker(t,{type:"module"})}catch(f){s(f);return}let h=performance.now(),v=new Map,c=[];for(let f of e)if(f.before=f.index.length/3,o&&c.push({j:f,ratio:o,error:n}),a)for(let l of a.errors)c.push({j:f,ratio:0,error:l,fine:!0});let p=c.length;if(!p){d.terminate(),i([]);return}d.onerror=f=>{d.terminate(),s(f.error||new Error(f.message))},d.onmessage=({data:{id:f,index:l}})=>{let{j:_,error:y,fine:E}=c[f],x=new ye(_.n<=65536?new Uint16Array(l):l,1),S=v.get(_)||v.set(_,[_.o.name,_.before,0]).get(_),g=_.o.userData.lod||(_.o.userData.lod={near:_.o.geometry.index,far:null,on:"near"});if(E?((S.fine||={})[y]=l.length/3,l.length<g.near.count/2&&((g.fine||=[]).push({error:y,index:x}),g.fine.sort((m,w)=>m.error-w.error))):(g.far=x,S[2]=l.length/3),--p===0){if(d.terminate(),a)for(let{o:w}of e){let{near:k,fine:b}=w.userData.lod;b&&r(()=>Yc(w,a.moving.includes(w)?b.at(-1).index:k))}let m=[...v.values()];m.forEach(w=>w.push(Math.round(performance.now()-h))),i(m)}},c.forEach(({j:f,ratio:l,error:_},y)=>{let E=c[y+1]?.j!==f,x=E?f.index:f.index.slice(),S=E?f.positions:f.positions.slice();d.postMessage({id:y,index:x,positions:S,target:Math.max(3,Math.floor(f.before*l)*3),error:_/f.scale,lock:!1},[x.buffer,S.buffer]),E&&(f.index=f.positions=null)})})}var uy=e=>{let t=e.getWorldScale(new K),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(n=>n/o)};function Kc(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,n=o.attributes.position.count,a=r=>{let i=new Float32Array(n*r.itemSize);for(let s=0,d=0;s<n;s++)for(let h=0;h<r.itemSize;h++)i[d++]=r.getComponent(s,h);return i};return{o:t,n,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:a(o.attributes.position),scale:jc(t),stretch:uy(t),attributes:Object.keys(o.attributes).filter(r=>r!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(r)).map(r=>({name:r,size:o.attributes[r].itemSize,array:a(o.attributes[r])}))}})}function zs(e,t=3e3,o=()=>!1){let n=new Map,a=[];e.traverse(i=>{i.isMesh&&n.set(i.geometry,(n.get(i.geometry)||0)+1)});let r=i=>{for(;i;i=i.parent)if(i.userData.graded)return!0;return!1};return e.traverse(i=>{let s=i.geometry;!i.isMesh||!i.frustumCulled||/grass/.test(i.name)||i.isSkinnedMesh||i.isInstancedMesh||i.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(i.material)||!s.index||(i.userData.lod?.near||s.index).count<t*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||i.onBeforeRender!==Ka.prototype.onBeforeRender||n.get(s)>1||s.userData.dynamic||i.userData.dynamic||i.userData.lod?.fine||Object.values(s.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===Vs)||r(i)||o(i)||a.push(i)}),a}function Xc(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:n=()=>{}}){return new Promise((a,r)=>{if(!e.length){a([]);return}let i;try{i=new Worker(t,{type:"module"})}catch(c){r(c);return}let s=[],d=performance.now(),h=0,v=()=>{let{o:c,index:p,positions:f,attributes:l,scale:_,stretch:y}=e[h];i.postMessage({mesh:{index:p,positions:f,attributes:l,scale:_,stretch:y,errors:o,keep:c.userData.keepThin??.5}})};i.onerror=c=>{i.terminate(),r(c.error||new Error(c.message))},i.onmessage=({data:c})=>{let p=e[h],f=p.o.userData.lod||={near:p.o.geometry.index,far:null,on:"near"},l=f.near.count,_=[p.o.name,p.index.length/3,l/3];c.forEach((y,E)=>{y.length>l/1.5||(l=y.length,_.push(l/3),(f.fine||=[]).push({error:o[E],index:new ye(p.n<=65536?new Uint16Array(y):y,1)}))}),s.push(_),n(p),p.index=p.positions=p.attributes=null,++h<e.length?v():(i.terminate(),s.ms=Math.round(performance.now()-d),a(s))},v()})}function Yc(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function Av(e=!1){let t=[],o=new Float64Array(16);return{add:n=>{t.push(n)},get waiting(){return t.length},look({matrixWorld:{elements:n}}){let a=0;for(let r=0;r<16;r++)a=Math.max(a,Math.abs(n[r]-o[r])),o[r]=n[r];if(e||a>.002)for(;t.length;)t.shift()()}}}function da({at:e=80,back:t=65}){let o=[],n=new K,a=new K;function r(p){p.geometry.boundingSphere||p.geometry.computeBoundingSphere(),o.push(p)}let i=!1;function s(p){i=!1;for(let f of o){let l=f.userData.lod;if(!l||!l.far)continue;n.copy(f.geometry.boundingSphere.center).applyMatrix4(f.matrixWorld),f.getWorldScale(a);let _=n.distanceTo(p.position)-f.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);l.on==="near"&&_>(l.at??e)?(f.geometry.setIndex(l.far),l.on="far",i=!0):l.on==="far"&&_<(l.back??t)&&(f.geometry.setIndex(l.near),l.on="near",i=!0)}}function d(p){return s(p),i}function h(){for(let p of o){let f=p.userData.lod;f&&f.far&&f.on==="near"&&p.geometry.setIndex(f.far)}}function v(){for(let p of o){let f=p.userData.lod;if(f&&f.far&&f.on==="near"){let l=f.drawn||f.near;p.geometry.index!==l&&p.geometry.setIndex(l)}}}function c(p,f,l=1/3){for(let _ of o){let y=_.userData.lod;if(!y.fine)continue;n.copy(_.geometry.boundingSphere.center).applyMatrix4(_.matrixWorld),_.getWorldScale(a);let E=n.distanceTo(p.position)-_.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),x=y.on==="far"?y.far:y.near;for(let{error:S,index:g,from:m=0}of y.fine)g.count<x.count&&E>(y.drawn===g?.9:1)*Math.max(m,S*f/l)&&(x=g);y.drawn=x,_.geometry.index!==x&&_.geometry.setIndex(x)}}return{add:r,update:d,meshes:o,mirror:h,main:v,eye:c}}var Vn=typeof WebAssembly=="object"&&n0.supported,Xo=Vn?n0:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;Vn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");a0();oc();ac();var To="v1051",wf="9f83aca2",Vv,my=new Promise(e=>{Vv=e}),De=new URLSearchParams(location.search).has("dev");De&&document.body.classList.add("dev");var jv=Promise.resolve(qh).then(Pm),be=new URLSearchParams(location.search),_o=matchMedia("(hover: none) and (pointer: coarse)").matches,Ve={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ve;Ve.slim=f0;var Ia=be.has("capture")?null:Yh(),yf=tl&&!Ia;Ia&&Vh();var{WORLD_URL:Kv,GLB_URL:Xv,GLB_ABS:af,GLB_BYTES:Rv,halfMeadow:dy,MEADOW_URL:hy,MEADOW_ABS:py,MEADOW_SOURCE:jl,MEADOW_REST_URL:vy,MEADOW_REST_ABS:Yv}=Lu(be,De,_o&&Vn);window.WORLD_URL=Kv;var Ua=yv({onReport:Uh,onEnd:()=>{Yo.readyAt||(Yo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),tl?1800:300)}}),bf,Zv=new Promise(e=>{bf=e}),Qv=async e=>{let t=yf?await jh(af,To,Rv):null;return Re(()=>xi({url:Xv,abs:af,blob:t,size:Rv,asked:e,cache:!Kv&&!De&&!t?"background":!1},(o,n)=>{At({type:"progress",loaded:o,total:n}),n-o<25e4&&bf()}),"the island",Yn)},Jv=e=>(console.error("island_world.glb failed to load",e),In("The island could not load."),null),xy=performance.now(),ex=null,Dv=yf?null:new Promise(e=>{ex=e}),_f=yf?null:Qv(ex).catch(Jv),tx=V1(To),gy=_o&&!(De&&be.has("phonesky"))?K1(!0,wf):null;Dv&&await Promise.race([Dv,new Promise(e=>setTimeout(e,100))]);var ge=(()=>{try{return new Jf({powerPreference:_o?"high-performance":"default",antialias:be.has("aa"),preserveDrawingBuffer:be.has("capture")})}catch(e){throw In("This browser could not start WebGL 2 for the island."),e}})();ge.debug.checkShaderErrors=De;_f||=Qv().catch(Jv);var rf=()=>Re(o0(()=>import("./ktx2-loader-BCE3HQLV.js"),"the texture reader"),"the texture reader",Yn),ox=/island_world_phone/.test(Xv),Il=Fm(ge),nx=async(e,t)=>Il?new ki:Object.assign(new(await e).KTX2Loader().setWorkerLimit(e0).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ge),{early:t}),Sf=ox&&!Il?rf():null,wy=Sf&&j1();for(let e of[Sf,window.GRIDS_FETCH])e?.catch(()=>{});_o&&Oc(ge,4);var yy=Promise.all([W1(ge,{size:_o?512:1024}),F1(ge,_o?512:1024),C1(ge)]);D2(ge,()=>Ua.state!=="done"?!1:(mf.last&&!(Ia&&performance.now()-Ee.ready<6e4)&&Xh({...mf.last,hour:Ro?.turn??0,bench:Ze.state!=="free"&&!Ze.place}),!0));ge.shadowMap.enabled=!0;ge.shadowMap.type=Nf;var by=e=>Re(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),Un=!_o&&!be.get("tier")&&!be.has("capture")?await ba(by({glContext:ge.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,Ef=!!(Un&&Un.type==="BENCHMARK"&&Un.tier<=1),_y=Ef||!Vn;Vn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Un&&console.info(`gpu: ${Un.gpu||"?"} rank ${Un.tier} (${Un.type})${Un.fps?" (~"+Un.fps+" fps in the table)":""}${Ef?" - the light tier":""}`);var ax=!1,Zc=null,Qo=tv({renderer:ge,q:be,touchFirst:_o,dev:De,knobs:Ve,mirrorTarget:()=>Ao&&Ao.userData.mirror,onDprChange:()=>{ax&&Bt.resize()},light:_y,hooks:{samples:e=>{let t=Bt.samples;return Bt.setSamples(e),t},kuwHalf:e=>{let t=Bt.kuwaharaHalf;return Bt.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Ps.value;return Ps.value=e,wi({near:e,far:Zl.value,from:Ga.value.x,to:Ga.value.y,feet:Ql.value}),t}}}),ue=Qo.memory,Yo=Qo.TIER;be.get("rocks")!=="0"&&Qi(ue);var Sy=be.get("bench")==="cut"?Promise.resolve(null):Cd(ue);ue&&Oc(ge,4);window.TIER=Yo;window.applyDpr=Qo.applyDpr;Object.assign(ge.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ge.setDrawingBufferSize(innerWidth,innerHeight,Qo.fitDpr(Qo.dpr));addEventListener("resize",Qo.requestResize);ge.toneMapping=Ff;ge.outputColorSpace=Bo;document.getElementById("app").appendChild(ge.domElement);var xe=new Po;be.has("noorder")||Gu(Be,ge,xe);var sf=null,Ot=l2(),rx=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Ca?.from(e.position)?Ca:null},Ey=Lp(xe,En,Ve,rx,()=>hf,Ot,e=>Ve.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>sf?.from(e.position)?sf:null);xe.background=new lo("#8b95ab");xe.fog=new e1("#98a0b2",900,3400);var lf={value:null},Os={value:new K(.84,.242,.485).normalize()},Mf={value:1},Nv=window.GRIDS_FETCH,$n=await Re(o0(async()=>{let e=Nv||fetch("./world-grids.bin?v="+To);Nv=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return Wm(await t.arrayBuffer())},"the ground"),"the ground",Yn).catch(e=>{throw In("The island could not load."),e});sf=S2($n.island);var My=g2($n.island),Wr={...$n.profile,originalGround:$n.ground},ot=xu?gu($n.island,.02,{trunk:_n}):null,sx=Wr.offsets[ie.nodes.house],je={state:"idle",pending:!1,door:null,load:()=>{}},Rt={value:1};for(let e of Object.values(el.views))for(let t of["eye","target"])e[t][1]+=sx;var qa=[],Kl={value:y1(new s1,"./interior-warm.webp?v="+wf,"the room's paint")};ue&&(Kl.value.userData.halved=!0);qa.push(Kl.value);Kl.value.colorSpace=Bo;var $a=be.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,ky=!ue&&(!$a||De||be.has("capture")),so=X1({scene:xe,build:wf,plate:gy,phone:ue&&!(De&&be.get("phonesky")==="0"),visibleSun:Os,visibleSunOn:Mf,billow:ky,still:$a,halve:e=>{ue?Si(e,1024):De&&be.get("sky")==="half"&&Si(e,1024)}});qa.push(so.panoTex);so.billowTex&&qa.push(so.billowTex);lf.value=so.panoTex;window.SKY=so;var ix=xv({canvas:ge.domElement}),{camera:he,controls:kf,heroFov:lx,HORIZON:zf,applyHorizon:Xl,LOOKAT:ql,setCamMode:cx,restoreHero:Lf,restoreDefault:fx}=ix,Tf=e=>(...t)=>(Ze.release(),e(...t));window.LOOKAT=Tf(ql);window.restoreHero=Tf(Lf);window.restoreDefault=Tf(fx);var{COLLIDE:uo,groundY:lt,registerBox:Bv,registerLine:zy,buildGroundGrid:Ly,collideCamera:ux,brake:Ty}=Q2({camera:he,grid:$n.island}),Pr=W2({groundY:lt});window.COLLIDE=uo;window.groundY=lt;var Zo=ev({camera:he,controls:kf,groundY:lt,locked:()=>je.pending,canvas:ge.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t,o)=>{Ze.holds()?(uo.rise=0,uo.stood=NaN):ux(e,t,o)},brake:(e,t,o)=>{Ze.holds()||Ty(e,t,o)},fov0:lx(innerWidth/innerHeight),touchFirst:_o,onHeroKey:()=>{Ze.release(),Lf()}});ix.bindFly(Zo);var{FLY:Kt,MOVE:cf,fly:mx,walk:dx}=Zo;await new Promise(e=>setTimeout(e,0));var ro=nd({scene:xe,camera:he,groundY:lt,still:$a,lightTier:ue,wind:()=>Mt.gust.value});window.LIFE=ro;await new Promise(e=>setTimeout(e,0));var hx=[],Bs=null,Qc=(e,...t)=>{Bs?Bs[e](...t):hx.push([e,t])},Ay=()=>Re(()=>import("./songbird-ZEGKUBGC.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:he,groundY:lt,obstacles:uo,still:be.has("capture"),calm:$a&&!be.has("capture"),sunward:Os,visitor:()=>({seated:Ze.state==="seated"&&!Ze.place||dt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:Ua.state==="done"}),hour:()=>Ro?.dark?1:0});for(let[o,n]of hx)t[o](...n);t.root.visible=t.shade.visible=!1;{let o=[];for(let n of[t.root,t.shade])n.traverse(a=>a.isMesh&&o.push(a));await Bt.prepare(xe,he,o)}window.SONGBIRD=Bs=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=cf;var px=()=>Zo.KEYS.w||Zo.KEYS.a||Zo.KEYS.s||Zo.KEYS.d||!!(cf.f||cf.r),Ze=_v({camera:he,canvas:ge.domElement,FLY:Kt,groundY:lt,trunk:()=>uo.trunk,moving:px,enabled:()=>Ua.state==="done"&&Kt.on&&!je.pending,lens:(e,t,o)=>{zf.hold=1-e;{let n=window.HOUSE_WALK?.within?.08:uo.close?Pc:1.5;he.near=n+(o-n)*Math.min(1,e*2.4)}he.fov=Kt.fov0+(t-Kt.fov0)*e,Xl()},onChange:e=>{document.body.classList.toggle("seated",e),Ze.place?(Ze.place.dim(e),Dy()):Ry(e)}});De&&(window.OPENING=Ua,window.SEAT=Ze);var Ro=null,ff=null;function Ry(e){Ro?Ro.sit(e):e&&Af()}function Af(){return va?ff||=Re(()=>import("./hours-IRHHLQIC.js"),"the hours").then(({createHours:e})=>{let t=[];return xe.traverse(o=>{o.material?.name?.startsWith(ie.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&t.push(o)}),e({renderer:ge,scene:xe,camera:he,sky:so,sea:Ao,sun:xa,oilSun:mt,shadow:qe,post:Bt,seat:Ze,groundY:lt,panes:t,home:xe.getObjectByName(ie.nodes.house),house:()=>window.HOUSE_WALK,warpAt:vo.has("warp")?o=>Ex(o,Ds):null,life:ro,phone:ue,still:$a})}).then(e=>(Ro=e,De&&(window.HOURS=e),e.sit(!Ze.place&&(Ze.state==="in"||Ze.state==="seated")),e)).catch(e=>{ff=null,console.warn("the hours did not load",e)}):null}var Gl=null,Hv=null;function Dy(){let e=Ze.place;va&&(Hv||=Re(()=>import("./loft-sights-SL6VZWFI.js"),"the loft's sights").then(({createLoftSights:t})=>{Gl=t({renderer:ge,scene:xe,camera:he,sea:Ao,post:Bt,groundY:lt,still:$a,pose:e.pose(innerWidth/innerHeight),hour:()=>Ro?.turn??0,sails:()=>((Ro?.on?Ro.U.uDrift.value:0)+so.shift.value)*2*Math.PI,swell:so.grown,plate:so.panoTex,phone:ue}),De&&(window.LOFTDAY=Gl)}).catch(t=>{Hv=null,console.warn("the loft's sights did not load",t)}))}var Jc=null,Wv=!1,ef=null,Pv=!1;function Ny(){let e=window.HOUSE_WALK?.foot>2.6;e&&!Pv&&(Pv=!0,Re(()=>import("./loft-seat-XDFZEVXE.js"),"the seat in the loft").then(n=>{ef=n.loftSeat({walk:window.HOUSE_WALK,still:$a,free:()=>Ua.state==="done"&&!je.pending,taken:()=>!!dt?.busy||cn().asks}),De&&(window.LOFTSEAT=ef)}).catch(n=>console.warn("no cushions to sit on",n)));let t=Ze.place||(e?ef:null),o=(t||Ze).far(he.position);if(!t&&o<16&&!ff&&Ze.ready()&&!be.has("capture")&&Af(),Jc)return Jc.near(o,t,he.position);Wv||!(t||o<16&&Ze.ready())||(Wv=!0,Re(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:n})=>{Jc=n({seat:Ze,touch:_o,taken:()=>!!dt?.busy||!!window.HOUSE_WALK?.walking||cn().asks||!!document.querySelector(".seat-chip.on")})}).catch(n=>console.warn("no words by the bench",n)))}var uf=!1,mf=Zh({camera:he,fly:Kt,free:()=>Ua.state==="done"&&Kt.on&&Ze.state==="free"&&!dt?.busy&&!je.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),Pl=null,Ol=null,pa=null,Tl=[],Dt=[ro.insects.mesh,ro.insects.wings],df,hf=[],Ca=null,Al=null,qn=da({at:38,back:32}),As=da({at:54,back:51}),vx=da({at:34,back:28}),Cl=da(ue?{at:45,back:40}:{at:90,back:80}),vn=ue&&Vn&&!be.has("fulldetail")?[]:null,By=ue&&Vn&&!be.has("fulldetail"),Fa=!ue&&Vn&&!(De&&be.get("mirrorlod")==="0")?[]:null,Rl=Fa?Mv({camera:he,knobs:Ve}):null,Ov=[.003,.01],xx=Fa?da({at:1/0,back:-1/0}):null,Yl=ue&&!be.has("fullmeadow"),jt=[],Ao=null,va=null,gx=Ai(2.45,Wr),{WIND:Mt,Wind:Hs,Grass:Nt,Cloth:Ye}=wv({islandTop:gx,clothWorkerUrl:new URL("./cloth-worker.js?v="+To,import.meta.url).href,syncCloth:be.has("syncCloth"),field:ue?[96,48]:[160,80]});Ye.eye=he.position;Ye.start();var{Tree:qt,TREE_VOLUME:Hy,BARK_DECL:Wy,BARK_GIRTH:Py}=hv({wind:()=>Hs,collide:uo}),Oy=tx.crown,Cy=tx.foot,Fy={value:new lo(.269,.1863,.1262)},Cv=null,xn=null,wx=null,Ul=null,Ws=T2(ue?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Zl={value:ue?.06:.25},Ga={value:new ke(ue?6:5,ue?60:38)},Ps={value:ue?.2:1},yx={value:ue?2.04:1e3},Ql={value:ue?.26:0};wi({near:Ps.value,far:Zl.value,from:Ga.value.x,to:Ga.value.y,feet:Ql.value});var Jl=Au[ue?"phone":"desk"],bx={value:new ke(...Jl.bare)},_x={value:new at(...Jl.kin)},Iy={value:new ke(...Jl.rise)};c0(Jl.bare);ue&&(f0.eye=15);De&&(window.NEARGRASS={BARE:bx,KIN:_x,setBare:c0,near:e=>{Ps.value=e,wi({near:e,far:Zl.value,from:Ga.value.x,to:Ga.value.y,feet:Ql.value})}});var Gn=ue?da({at:80,back:65}):null,Dr=ue?da({at:1/0,back:-1/0}):null,Ls=null,Rs=Av(be.has("capture"));window.CROWN=xn;De&&(window.CROWNVIEW={get view(){return Ul},K:He});var jo={level:{value:.02}};pp(jv,jo.level);var Ds=new rt,mt=Os,qe={map:{value:null},near:{value:null},matrix:{value:new Le},size:{value:new ke(2048,2048)},on:{value:0},lite:{value:ue&&!be.has("fulldetail")&&!(De&&be.get("shlite")==="0")?1:0}},Sx={value:0},$l={value:1},Rf={value:ue?.35:.25},pf={c:{value:new K},h:{value:new K(1,1,1)}},Nr=null,Ko={c:{value:new at(0,0,1,0)},half:{value:new ke(0,0)},hc:{value:new at(0,0,1,0)},hh:{value:new ke(0,0)}};function Ex(e,t){let o=[.6436,-.7654],n=[-.7654,-.6436],a=e.x+1.75,r=e.z+4.387,i=a*o[0]+r*o[1],s=a*n[0]+r*n[1],d=t.max.y-t.min.y,h=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),v=(S,g,m)=>{let w=Math.min(1,Math.max(0,(m-S)/(g-S)));return w*w*(3-2*w)},c=i/6.87,p=s/4.63,f=S=>Math.min(1.2,Math.max(-1.2,S)),l=-.16*(1-c*c)*v(.45,1,h)+.045*Math.sin(c*5.1+1.3)*v(.4,.62,h),_=.055*h*(.6+.4*Math.sin(c*2.3+.7))*f(p),y=.04*h*(.6+.4*Math.sin(p*2.9+2.1))*f(c),E=n[0]*_+o[0]*y+.018*Math.sin(e.y*1.7+i*.9)*h,x=n[1]*_+o[1]*y+.018*Math.sin(e.y*1.3+s*1.1)*h;return new K(E,l,x)}var qy={value:Aa.points.slice(0,-1).map((e,t)=>new at(...e,...Aa.points[t+1]))},Gy=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${us}
  ${Ui}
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
  const float ISLAND_TOP = ${gx.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,Fv=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,Uy=`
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
  #endif`,$y=ue?`
  vDeep=mix(mix(vec3(1.14,1.16,1.12),vec3(.68,.74,.74),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.10,1.24,.92),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.06,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,Vy=`
  { float off_=length(cameraPosition.xz-vEntryRest), above_=smoothstep(.10,.26,(cameraPosition.y-3.4)/max(off_,6.)); vDeep*=mix(1.,${ue?".75":".93"}/mix(.74,1.24,clamp(vBladeH,0.,1.)),above_); }`,jy="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Ar(e,t,o=!1,n=[1,1,1],a=!1,r=!1,i=!1,s=null){let[d,h,v]=n.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{if((t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=bn()),c.uniforms.uWt=Mt.t,t==="blade"&&(c.uniforms.uWindMean=Mt.spd,c.uniforms.uGustDir=Mt.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&s&&Object.assign(c.uniforms,s),c.uniforms.uMirror=Sx,c.uniforms.uLod=$l,c.uniforms.uLodFar=Zl,c.uniforms.uLodNear=Ps,c.uniforms.uLodFeet=Ql,c.uniforms.uLodRamp=Ga,c.uniforms.uWidenMax=yx,c.uniforms.uBare=bx,c.uniforms.uKin=_x,c.uniforms.uRise=Iy,c.uniforms.uMirrorKeep=Rf,c.uniforms.uMirrorScale=Nu,c.uniforms.uStepC=Ko.c,c.uniforms.uStepHalf=Ko.half,c.uniforms.uHouseC=Ko.hc,c.uniforms.uHouseHalf=Ko.hh,ot&&t==="blade"&&(Object.assign(c.uniforms,ot.uniforms),c.vertexShader=ea+Sn+ci+c.vertexShader,c.fragmentShader=ea+Sn+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(c.vertexShader=Dd+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=ad+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&o&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="cut"){let p=ue?`#define SHADE_AT_POINTS
`:"";c.uniforms.uGustDir=Mt.gust,c.vertexShader=p+(p&&la)+pa.CUT_VERT+c.vertexShader,ot&&(c.uniforms.uHourAt=ot.uniforms.uHourAt),c.fragmentShader=p+pa.CUT_FRAG+pa.CUT_GLSL+c.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&a&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&r&&i?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=pf.c,c.uniforms.uRootH=pf.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&r&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=Nt.uLean,c.uniforms.uGrassFlut=Nt.uFlut,c.uniforms.uGrassTex=Nt.uTex,c.uniforms.uGrassMin=Nt.uMin,c.uniforms.uGrassSize=Nt.uSize,c.uniforms.uTrunk=qt.uTrunk,c.uniforms.uBranch=qt.uBranch,t==="tree"&&(c.uniforms.uGustDir=Mt.gust),c.uniforms.uTreeBase=qt.uBase,c.uniforms.uTreeH=qt.uHeight,c.uniforms.uFlutter=qt.uFlutter,c.uniforms.uTreeC=qt.uCentre,c.uniforms.uTreeW=qt.uWidth,c.uniforms.uLeafScale=Ws.uniforms.uLeafScale,c.uniforms.uShMatrix=qe.matrix,c.uniforms.uShMap=qe.map,c.uniforms.uShNear=qe.near,c.uniforms.uShSize=qe.size,c.uniforms.uShOn=qe.on,c.uniforms.uShLite=qe.lite,(t==="blade"||t==="cut")&&(Object.assign(c.uniforms,Pr.uniforms),c.vertexShader=`#define HAS_PART
`+yl()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=mt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Fv+la+c.vertexShader,c.fragmentShader=Fv+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=qy,c.uniforms.uRearEntryBounds={value:new at(Math.min(...Aa.points.map(p=>p[0]))-.6,Math.min(...Aa.points.map(p=>p[1]))-.6,Math.max(...Aa.points.map(p=>p[0]))+.6,Math.max(...Aa.points.map(p=>p[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?pa.CUT_PAINT:""}
        #include <alphatest_fragment>`),c.fragmentShader=no+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Uy}
         diffuseColor.rgb*=vDeep;
         ${jy}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),c.vertexShader=Gy+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${h}, ${v}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${h};
        #endif
        transformed += _root3 / vec3(${d}, ${h}, ${v});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${o?"_leaf_pivot":"wpos"});
             ${o?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?pa.cutSway(d,h,v):`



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
                 ${t==="blade"?$y+Vy:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${l0[0].toFixed(1)}, ${l0[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.x += fromRoot.x / ${d};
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${h};
                 vec2 dsp = dspW / vec2(${d}, ${v});`}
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var e0=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Xo.useWorkers?.(e0);var vf=1,Ky=()=>{vf++===0&&Xo.useWorkers?.(e0);let e=!0;return()=>{e&&--vf===0&&Xo.useWorkers?.(0),e=!1}},Mx=new MessageChannel,kx=[];Mx.port1.onmessage=()=>kx.shift()();var ha=()=>new Promise(e=>{kx.push(e),Mx.port2.postMessage(0)}),xf=0,Dl=async e=>{performance.now()-xf<4||(e&&At(e),await ha(),xf=performance.now())},Ee={t0:xy,tiles:0};if(De){let e=(t,o,n)=>{let a=t[o];a&&(t[o]=function(...r){let i=performance.now();Ee[n+"First"]||(Ee[n+"First"]=i),Ee[n+"N"]=(Ee[n+"N"]||0)+1;let s=a.apply(this,r);return s&&s.then?s.then(d=>(Ee[n+"Last"]=performance.now(),d)):s})};e(Xo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Vl=new ii().setMeshoptDecoder(Xo),Br=ox?await nx(Sf,wy):null;Br&&(Vl.setKTX2Loader(Br),Br.init&&w1(Br));var Qe=be.get("fish")!=="0"?fu({scene:xe,light:e=>ko(e,mt,qe,Rt)}):null;Qe&&Dt.push(Qe.group);var dt=null,Xy=De&&be.has("meadowrest")&&!jl&&!Yl,zx=Yl&&!jl?dy():{url:hy,abs:py},Lx=()=>Promise.all([xi({...zx,cache:"background"},()=>{}),Xy?xi({url:vy,abs:Yv,cache:"background"},()=>{}):null]);async function Iv([e,t],o){Ee.meadowFetched=performance.now();let n={rest:t,twins:t?0:Yl?dl:65536,workerUrl:new URL("./meadow-worker.js?v="+To,import.meta.url).href,workers:o},a=jl?Vl:new ii().register(r=>n.plugin=new _l(r,n));try{let r=await a.parseAsync(e,"./");return n.plugin&&(Ee.meadowDecode=Math.round(n.plugin.ms)),Ee.meadowParsed=performance.now(),r}finally{n.rest=null}}var Nl,Hr=null;Zv.then(()=>{Hr=Lx(),Hr.catch(()=>{})});var Fl=await _f;_f=null;At({type:"stage",stage:"decoding"});Ee.fetched=performance.now();Fl&&(bf(),await Zv);await yy;Fl&&Vl.parse(Fl,"./",async e=>{Fl=null,Ee.parsed=performance.now(),!jl&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!be.has("interior")&&!navigator.connection?.saveData&&(Nl=Hr.then(u=>Iv(u,1)),Nl.catch(()=>{}),Hr=null),await my;let[t]=await Promise.all([ba(Sy,"the bench made in Blender",3e3),Promise.race([ac(),new Promise(u=>setTimeout(u,4e3))])]);At({type:"stage",stage:"building",frac:0}),await ha();let o=e.scene;e=null,rd(o,Be,Wr);let n=o.getObjectByName(ie.nodes.house);n?.updateWorldMatrix(!0,!1);let a=n?.matrixWorld.clone().invert().elements,r={},i=new Map;{let u=[];o.traverse(L=>{L.isMesh&&L.userData.lodOf!==void 0&&u.push(L)});for(let L of u){let T=i.get(L.userData.lodOf)||{};L.userData.error?(T.fine||=[]).push({error:L.userData.error,index:L.geometry.index}):T[L.userData.lodLevel]=L.geometry.index,i.set(L.userData.lodOf,T),L.removeFromParent()}u.length&&console.info(`phone levels: ${i.size} meshes baked in the file - no simplifier`)}let s=u=>{let L=u;for(;L.parent;)L=L.parent;return L},d=async u=>{if(!u.isMesh)return;let L=u.geometry.userData&&u.geometry.userData.quant;if(L&&!u.geometry.userData.dequantized){u.geometry.userData.dequantized=!0;let te=performance.now();for(let[re,Q]of Object.entries(L)){let ne=performance.now(),oe=re==="POSITION"?"position":re==="TEXCOORD_0"?"uv":re.startsWith("TEXCOORD_")?"uv"+re.slice(9):re.toLowerCase(),Y=u.geometry.attributes[oe];if(!Y)continue;let le=Y.isInterleavedBufferAttribute?Y.data.array:Y.array;if(!(le instanceof Int16Array))continue;let pe=Y.itemSize,ve=Y.count,me=new Float32Array(ve*pe),X=Y.isInterleavedBufferAttribute?Y.data.stride:pe,se=Y.isInterleavedBufferAttribute?Y.offset:0,ce=Q.c,Me=Q.h.map(we=>we/32767);for(let we=0;we<ve;we+=16384){we&&await Dl();let Pe=Math.min(ve,we+16384);for(let Ae=we,Ne=se+we*X;Ae<Pe;Ae++,Ne+=X)for(let _e=0;_e<pe;_e++){let Te=le[Ne+_e];me[Ae*pe+_e]=ce[_e]+Me[_e]*(Te<-32767?-32767:Te)}}u.geometry.setAttribute(oe,new ye(me,pe)),De&&(Ee.dequantDetail=Ee.dequantDetail||[]).push([u.name,re,+(performance.now()-ne).toFixed(1),Y.isInterleavedBufferAttribute?"IL":"BA"])}let j=u.material?.name;if(j===ie.materials.houseRoofBoards&&Gd(u.geometry.attributes.position),j===ie.materials.houseRoofBoards&&(_h(u.geometry),bh(u.geometry)),(j===ie.materials.houseRoofBoards||j===ie.materials.houseRoofEdgeTrim||j?.startsWith(ie.prefixes.housePlaster))&&yh(u.geometry.attributes.position),j?.startsWith(ie.prefixes.housePlaster)){let re=Ih(u.geometry);De&&re&&(Ee.posts=re),Fh(u.geometry,ye)}let J=performance.now();u.geometry.boundingBox=null,u.geometry.boundingSphere=null,u.geometry.attributes._tree_id||u.geometry.computeBoundingSphere(),De&&(Ee.dequant=Ee.dequant||[]).push([u.name,Math.round(performance.now()-te),"sphere",Math.round(performance.now()-J)])}if(sn&&!u.geometry.userData.dormerCut&&u.material?.name?.startsWith(ie.prefixes.housePart)){u.geometry.userData.dormerCut=!0;let te=u.material.name,j=te===ie.materials.roofPaint2?Qn.roof:te===ie.materials.doorStep?[...Qn.eave,...Qn.frame]:[ie.materials.houseRoofEdgeTrim,ie.materials.houseRoofBoards,ie.materials.houseEavesFront].includes(te)?Qn.eave:te.startsWith(ie.prefixes.housePlaster)?Qn.wall:null,J=j&&Js(u.geometry,j);J&&!u.geometry.attributes._tree_id&&u.geometry.computeBoundingSphere(),De&&J&&(Ee.dormer=Ee.dormer||[]).push([u.name,J])}if(u.material?.name?.endsWith(ie.substrings.oil)){if(!xn){u.visible=!1;return}u.geometry=u.material.name.includes(ie.substrings.leaf)?xn.leaf:xn.wood;for(let te=u;te&&te!==o;te=te.parent)te.position.set(0,0,0),te.quaternion.identity(),te.scale.set(1,1,1),te.updateMatrix();u.updateWorldMatrix(!0,!1)}if(u.name.includes(ie.substrings.clothes)){let te=u.geometry.attributes.normal;if(te&&!(te.array instanceof Float32Array)){let j=new Float32Array(te.count*3);for(let J=0;J<te.count;J++)for(let re=0;re<3;re++)j[J*3+re]=te.getComponent(J,re);u.geometry.setAttribute("normal",new ye(j,3))}}if(u.name.includes(ie.substrings.bench)){u.position.set(26.8,u.position.y,-2.3),u.updateWorldMatrix(!0,!1),u.geometry.dispose();let te=u.matrixWorld.elements,j=u.scale;u.geometry=Wd(j,ue,(J,re)=>lt(te[0]*J/j.x+te[8]*re/j.z+te[12],te[2]*J/j.x+te[10]*re/j.z+te[14])-te[13],t)}u.name.includes(ie.substrings.clothes)&&Sp(u,lt),u.material?.name===ie.materials.pier&&(u.geometry.dispose(),u.geometry=yp(ue)),u.material?.name===ie.materials.boat&&(u.geometry.dispose(),u.geometry=dp(ue));let T=u.material,R=T&&(T.emissiveMap||T.map)||null;R&&(R.colorSpace=Bo,u.userData.uniformPlaster=!!T?.name?.startsWith(ie.prefixes.housePlaster),T?.name?.startsWith(ie.prefixes.housePart)&&(R.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()))),vo.has("warp")&&T?.name?.startsWith(ie.prefixes.housePart)&&(u.userData.houseWarp=!0,u.updateWorldMatrix(!0,!1),u.geometry.boundingBox||u.geometry.computeBoundingBox(),Ds.union(u.geometry.boundingBox.clone().applyMatrix4(u.matrixWorld))),u.geometry.attributes.color_1&&(u.geometry.setAttribute("color",u.geometry.attributes.color_1),u.geometry.deleteAttribute("color_1"));let A=!!u.geometry.attributes.color,D=!!T?.name?.includes(ie.substrings.bark),N=!!T?.name?.includes(ie.substrings.leaf),O=!!T?.name?.endsWith(ie.substrings.oil)&&(D||N);O&&N&&(R=null);let H=Object.keys(ie.pictures).find(te=>R?.name===ie.pictures[te]);H&&(R=Td(H),R.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()));let P=N;if(!P&&T?.name?.includes(ie.substrings.petal)){u.visible=!1;return}if(u.name===ie.nodes.water){va=cv({renderer:ge,camera:he,scene:xe,memoryTier:ue,time:Mt.t,shadow:qe,boatWaterline:jv,sun:mt,dev:De&&be.get("wdev")?be.get("wdev").split(","):[],ground:ot,seen:te=>Ve.lakeSeen===!1||My(te,!window.HOUSE_WALK?.ajar&&Ca?.from(te.position)?Ca:null),mirror:{MIRROR:Sx,MIRROR_KEEP:Rf,LOD:$l,knobs:Ve,applyBladeLod:u0,skip:jt,leaf:Ws,holdFrame:()=>(gf&1)===1,lods:Gn||Rl}}),Ao=va.mesh,u.visible=!1,u.userData.replaced=!0;return}let F=new $t({map:R,vertexColors:P||D?A:A&&!R,side:ct,fog:!0});F.name=T?.name||"",T?.name===ie.materials.pier&&_p(F,jo.level),T?.userData.tint&&F.color.setRGB(...T.userData.tint);let G=T?.name===ie.materials.housePaintRetint||T?.name===ie.materials.houseRearDoor;if(sn&&T?.name?.startsWith(ie.prefixes.houseWindow)&&u.geometry.attributes.position.count===4&&_1(u.geometry)&&De&&(Ee.dormerPane=u.name),T?.name?.startsWith(ie.prefixes.houseWindow)&&u.geometry.attributes.position.count===4&&M1(u.geometry),(G||T?.name?.startsWith(ie.prefixes.houseWindow)&&u.geometry.attributes.position.count===4)&&(u.geometry.boundingBox||u.geometry.computeBoundingBox(),ym(u.geometry.boundingBox,G)),(T?.name===ie.materials.boat||T?.name===ie.materials.rope)&&xp(F,u,T.name===ie.materials.rope),T?.name===ie.materials.rope&&jt.push(u),!R&&!A&&T&&F.color.copy(T.emissive&&T.emissive.getHex()?T.emissive:T.color),P&&(u.renderOrder=1),P&&(u.userData.treeCards=!0),D&&(u.userData.treeBark=!0),T?.name?.startsWith(ie.prefixes.houseWindow)){u.geometry.boundingBox||u.geometry.computeBoundingBox();let te=hm(u.geometry.boundingBox);u.geometry.attributes.position.count>4&&(F.polygonOffset=!0,F.polygonOffsetFactor=1,F.polygonOffsetUnits=0,u.renderOrder=.5),F.onBeforeCompile=j=>{j.uniforms.uWindowSky=lf,j.uniforms.uSkyShift=so.shift,j.uniforms.uSkyNear=so.near,j.uniforms.uVisibleSun=Os,j.uniforms.uVisibleSunOn=Mf;let J=el.materials[T.name]||{reflection:1,blur:1};j.uniforms.uGlazing={value:new ke(J.reflection,J.blur)},j.uniforms.uRoomPaint=Kl,j.uniforms.uWoodTile=pt,j.uniforms.uDrape={value:te},j.uniforms.uRoomSettings={value:new ke(J.interior||0,J.roomVariation||0)},j.uniforms.uBlindOpening={value:J.blindOpening||0},j.uniforms.uFrontDaylight={value:J.frontDaylight||0},j.uniforms.uRoomSun=mt,j.uniforms.uFrontGlazing={value:J.frontGlazing||0},j.uniforms.uSideCurtains={value:J.sideCurtains||0},j.uniforms.uGlazingLift={value:J.lift||0};{let re=u.geometry.userData.paneSplit;j.uniforms.uPaneSplit={value:new at(re?1:0,re?.[0]||0,re?.[1]||1,re?.[2]||.5)}}j.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),j.fragmentShader=$1+li+vm+Ct+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+S1+j.fragmentShader.replace("#include <map_fragment>",Ks.map_fragment.replace("vMapUv","paneSplit(vMapUv)")).replace("#include <opaque_fragment>",`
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
          ${vo.has("house")?`{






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
            ${pm}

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
          #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"painted-window-glass-v368d",ir(F,.744,"1.","vCastAt",!0)}u.userData.uniformPlaster&&gh(F,Be,sc,mt,qe,no,Rt);let U=!!T?.name?.startsWith(ie.prefixes.houseChimney),$=!!T?.name?.startsWith(ie.prefixes.houseFlashing);if(U){u.geometry.dispose();let te=_r(v,"chimneys",ue);$r.value=te?1:0,u.geometry=te||ou(ue)}(U||$)&&Zd(F,Be,mt,qe,no,Rt,$);let W=u.name.includes(ie.substrings.bench);W&&Od(F,mt,qe,no,Rt);let B=!!T?.name?.startsWith(ie.prefixes.houseGarden);if(B&&Ci(F,mt,qe,no,Rt,null,T.name===ie.materials.doorStep),T?.name?.startsWith(ie.materials.houseSillFlowers)&&(u.visible=!1,u.userData.replaced=!0),u.material=F,u.userData.basic=F,u.userData.oilTree=O,u.userData.keepPainted=B||W||U||$||u.userData.uniformPlaster||A&&!R||!O&&(D||N),Tl.push(u),lh(u.name,T?.name)){if(u.castShadow=!(ue&&(D||u.name.includes(ie.substrings.clothes))),u.receiveShadow=!0,T?.name===ie.materials.pier&&u.castShadow){u.castShadow=!1;let te=bp();xe.add(te),jt.push(te)}if(ue&&(D||u.name.includes(ie.substrings.clothes))&&jt.push(u),ue&&D&&(u.userData.lightenRatio=.1,u.userData.lightenError=.06),ue&&u.name.includes(ie.substrings.clothes)&&(u.userData.lightenRatio=.3),u.name.includes(ie.substrings.house)?(Bv(u,uo.pad,"house"),Ze.addOccluder(u)):u.name.includes(ie.substrings.bench)&&Bv(u,uo.pad),u.name.includes(ie.substrings.bench)){let te=new K(1,0,0).transformDirection(u.matrixWorld),j=new K(0,0,1).transformDirection(u.matrixWorld),J=u.geometry.boundingBox.getCenter(new K).applyMatrix4(u.matrixWorld),re=u.geometry.attributes.position,Q=new K,ne=-1e9;for(let Y=0;Y<re.count;Y++)ne=Math.max(ne,Q.fromBufferAttribute(re,Y).applyMatrix4(u.matrixWorld).y);let oe=new Map;for(let Y=0;Y<re.count;Y++){if(Q.fromBufferAttribute(re,Y).applyMatrix4(u.matrixWorld),Q.y<ne-.12)continue;let le=Q.clone().sub(J).dot(te),pe=Math.round(le/.05),ve=oe.get(pe);(!ve||Q.y>ve.y)&&oe.set(pe,{a:pe*.05,y:Q.y,f:Q.clone().sub(J).dot(j)})}Qc("setPerch",{c:J,along:te,front:j,bins:[...oe.values()].sort((Y,le)=>Y.a-le.a)})}else u.name.includes(ie.substrings.clothes)&&zy(u,Y2,B1);u.name.includes(ie.substrings.bench)&&Ze.addBench(u)}else u.receiveShadow=!0;if(O&&N&&(u.receiveShadow=!0),u.name===ie.nodes.meadow||u.parent?.name===ie.nodes.meadow){let te=s(u).getObjectByName(ie.nodes.meadowTable);if(!(te&&(te.geometry||te.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return Qp({o:u,mat:F,name:T?.name,table:te,meshes:Tl,homeInverse:a,groundY:lt,ground:ot,footprint:Qe?.footprint,half:Yl,maxWidth:yx.value,knobs:Ve,rootQuant:pf,windify:Ar,breathe:Dl,expanded:()=>{Ee.meadow=performance.now()}})}if(u.name===ie.nodes.meadowTable||u.parent?.name===ie.nodes.meadowTable){u.visible=!1;return}if(u.parent&&u.parent.name===ie.nodes.island&&R){if(ot){let te=Mu(u,a,$n.island,jo.level.value,ot.wear,be.get("rocks")==="0"?null:await Promise.race([Qi(ue),new Promise(j=>setTimeout(j,4e3,null))]));if(ot.wear.stones?.length){let j=bu(ot.wear.stones);ot.uniforms.uWalkStones.value=j.texture,ot.uniforms.uWalkStoneBox.value.copy(j.box)}ko(te.material,mt,qe,Rt,{leafy:!0,low:!0}),xe.add(te),Dt.push(te)}Qe&&Qe.sampleGround(u),uo.grid||setTimeout(()=>{uo.grid||Ly(u)},1500)}else if(u.name===ie.nodes.tree||D){qt.init(xn.box),uo.trunk={x:_n[0]+.2,z:_n[2]+.03,r:Z2,top:qt.base+.55*qt.height};let te=A0(u.geometry);Ar(F,"tree",!1,[1,1,1],!1,!1,!1,te);let j=new Ys({depthPacking:$s,side:ct});Ar(j,"tree",!1,[1,1,1],!1,!1,!1,te),j.customProgramCacheKey=()=>"wood-depth-v755";{let J=F.onBeforeCompile;F.onBeforeCompile=re=>{J(re),re.uniforms.uBarkFlat=Fy,re.vertexShader=Wy+re.vertexShader.replace("#include <project_vertex>",Py+"#include <project_vertex>"),re.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+re.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}u.customDepthMaterial=j}else if(P){let te=A0(u.geometry);Ar(F,"tree",T0(u.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te);let j=F.onBeforeCompile;if(F.onBeforeCompile=J=>{j(J),O&&zd(J,{volume:Hy,sun:mt,live:Rt,points:ue,read:no,asked:la})},O){let J=new Ys({depthPacking:$s,side:ct});Ar(J,"tree",T0(u.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te),J.customProgramCacheKey=()=>"leaf-depth-"+u.name,u.customDepthMaterial=J}F.customProgramCacheKey=()=>"treecards-"+u.name,console.log(`tree cards: ${u.geometry.attributes.position.count} verts, tint ${A?"COLOR_0":"none"}, canopy ${qt.height.toFixed(1)} m x ${qt.uWidth.value.toFixed(1)} m`)}else u.name.includes(ie.substrings.clothes)&&(sm(F),Ye.pending=u);let I=A&&!R&&!B&&!(T?.name||"").startsWith(ie.prefixes.housePart),Z=u.userData.uniformPlaster||U||$||W||B||P||I;Z||ko(F,mt,qe,Rt,{wind:u.name===ie.nodes.tree||D,turf:u.parent?.name===ie.nodes.island,glass:!!T?.name?.startsWith(ie.prefixes.houseWindow),roof:T?.name===ie.materials.roofPaint1||T?.name===ie.materials.roofPaint2,bark:D,soft:u.name.includes(ie.substrings.clothes),stiff:ue&&u.name.includes(ie.substrings.clothes),skim:T?.name===ie.materials.boat||T?.name===ie.materials.pier,returns:T?.name===ie.materials.houseEavesFront,trim:T?.name===ie.materials.houseRoofEdgeTrim,houseCentre:new K(...sc.center),ground:u.parent?.name===ie.nodes.island?ot:null,bank:{level:jo.level,time:Mt.t},sward:ue,breeze:Mt}),u.userData.keepPainted=!0,u.userData.shadowRole={material:T?.name,cast:u.castShadow,receive:u.receiveShadow,response:P?"translucent canopy":I?"meadow":Z?"authored sun/fill":"shared sun/fill"};let ae=u.geometry.userData.lod&&i.get(u.geometry.userData.lod.id),ee=u.userData.uniformPlaster?"walls":T?.name===ie.materials.roofPaint1?"roof":null;if(ee){r[ee]=u;let te=u.geometry.attributes.position;for(let j of new Set([u.geometry.index,ae?.near,ae?.far]))j?.array&&Iu(j.array,J=>te.getZ(J)+3.52)}Fu(r.roof,r.walls),T?.name===ie.materials.ground&&F.side===ct&&(F.side=Bf,F.shadowSide=ct,qu(u,F,Be)),ae&&Gn?ae.near?u.userData.lodPending={near:ae.near,far:ae.far||null,fine:ae.fine}:ae.far&&(u.userData.lod={near:u.geometry.index,far:ae.far,on:"near"},Gn.add(u)):vn&&!ae&&!I&&!P&&u.geometry.index&&u.geometry.index.count>=Vc*3&&vn.push(u),Fa&&!I&&!P&&u!==Ye.pending&&u.geometry.index&&u.geometry.index.count>=Vc*3&&Fa.push(u)},h=await ba(Oy,"the crown's wood");h&&await Xo.ready,xn=h&&pd(hd(Xo,h),{keep:ue?V0(ge)?He.keep:He.least:1,phone:ue});let v=await Promise.race([oc(),new Promise(u=>setTimeout(()=>u(null),4e3))]),c=[];o.traverse(u=>{u.isMesh&&c.push(u)});let p=[],f=performance.now();for(let u=0;u<c.length;u++){let L=c[u];performance.now()-f>4&&(At({type:"stage",stage:"building",frac:u/c.length}),await ha(),f=performance.now()),xf=performance.now();let T=performance.now();await d(L),De&&p.push([L.name,Math.round(performance.now()-T)])}De&&(Ee.visits=p.sort((u,L)=>L[1]-u[1]).slice(0,8)),Ee.visited=performance.now(),xe.add(o),Dt.push(o),je.doors=(()=>{let u=o.getObjectByName(ie.nodes.house);return u?Fo.map(L=>u.localToWorld(new K(...L.at))):[]})(),n&&(je.view=Sv(n,Pt)),je.door=je.doors[0]||null;{let u=o.getObjectByName(ie.nodes.house);if(u){u.updateWorldMatrix(!0,!1);let L=u.matrixWorld.clone().invert(),T=new K;ro.setKeepOut((R,A)=>(T.set(R,u.matrixWorld.elements[13],A).applyMatrix4(L),T.x>-5.3&&T.x<8.32&&T.z>-8.18&&T.z<1.16))}}B2(je,{phone:By,still:be.has("capture"),off:be.has("nohouse"),plain:Vl,ktx2Code:()=>Il?Promise.resolve():rf(),decodeWorkers:Ky,letGo:()=>Zo.releaseMovement(),withTextures:async()=>new ii().setMeshoptDecoder(Xo).setKTX2Loader(await nx(Il||rf())),room:()=>({yieldTask:ha,THREE:Be,scene:xe,still:Ot,levelsWorker:be.has("nolevels")?null:new URL("./simplify-worker.js?v="+To,import.meta.url).href,root:o,collide:uo,memoryTier:ue,lookat:ql,pose:be.get("interior"),renderer:ge,camera:he,fly:Kt,clipAlso:[ie.nodes.meadow,ie.nodes.island],roof:{box:Ds,names:ie}})}),(be.has("interior")||De&&be.has("scroll"))&&je.load();let l=()=>{--vf===0&&Xo.useWorkers?.(0),Br&&Br.dispose()},_=async()=>{let u=T=>At({type:"stage",stage:"warming",frac:T}),L;for(let T=0;T<2;T++)try{u(.035),L=await(Nl||(Hr||Lx()).then(R=>Iv(R,e0)));break}catch(R){console.warn("meadow load",R),await Promise.allSettled([gi(zx.abs),gi(Yv)])}finally{Nl=Hr=null}if(l(),!L){N2("The meadow could not load.");return}{u(.09);let T=L.scene;L=null,T.userData.terrainProfile!==Wr.version&&console.warn("meadow: terrain profile "+T.userData.terrainProfile+" vs the core's "+Wr.version);let R=[];T.traverse(A=>{A.isMesh&&R.push(A)});for(let A of R)await Dl(),await d(A);if(u(.19),Qe&&Qe.clearMeadow(T,Bu),ar(T,new Set),En.length&&!be.has("capture")){T.updateMatrixWorld(!0);let A=En[0].mesh,D=Hu().filter(N=>N!==A.material).map(N=>Uu(A,N));await _i(Be,ge,xe,T,D,"meadow",null,N=>u(.19+.19*N)).catch(N=>console.warn("meadow staging",N)),Qu(T)}xe.add(T),Dt.push(T),Ee.meadowReady=performance.now(),Tu().then(A=>{A&&console.info(`cache: ${A} old world file${A>1?"s":""} removed`)})}};{let u=null,L=null;if(o.traverse(R=>{R.isMesh&&R.userData.treeBark&&(u=R),R.isMesh&&R.userData.treeCards&&(L=R)}),L&&xn){let R=sd(L.geometry,"_leaf_seed");ue&&V0(ge)?Ul=Rd(L):wx=bd(L),Ws.attach(L,A=>R.getX(A),!0,Ul)}u&&xn&&(u.userData.lod={near:u.geometry.index,far:xn.far,on:"near"},qn.add(u),Yc(u,xn.far));let T=u&&await ba(Cy,"the tree's foot");if(T&&(await Xo.ready,Cv=cu(u,lu(Xo,T),ue)),u&&!u.castShadow){let R=um(u.geometry.attributes.position,[31.38,ru+.5,-3.01],10.5);R&&(xe.add(R),jt.push(R))}}Ee.twigs=performance.now(),await ha();let y=au(o,ie);if(y){if(vo.has("warp"))for(let u of y.spots)u.add(Ex(u,Ds));Qc("setRoof",y.spots,y.yaw)}o.traverse(u=>{u.isMesh&&u.material?.name===ie.materials.chimneyFlue&&(u.material.color.setHex(1971729),$r.value&&(u.visible=!1))});{let u=o.getObjectByName(ie.nodes.house),L=null;if(o.traverse(T=>{T.isMesh&&T.material?.name===ie.materials.doorStep&&(L=T)}),u){u.updateWorldMatrix(!0,!1);let T,R,A=[];u.traverse(B=>{B.material?.name?.startsWith(ie.prefixes.houseWindow)&&B.geometry.attributes.position.count===4&&A.push(B),B.material?.name===ie.materials.houseRearDoor&&(T=B),B.material?.name===ie.materials.housePaintRetint&&(R=B)});{let B=n2(o,ie,u);sn&&B&&Js(B.geometry,Qn.roof)}{let B=be.get("plinth")!=="0"&&_r(v,"plinth"),I=r.walls;if(B&&I){let ee=new ze(B,Hh(I.material));ee.name="shell_plinth",ee.castShadow=ee.receiveShadow=!0,ee.userData.houseWarp=!0,ee.userData.keepPainted=!0,ee.userData.uniformPlaster=!0,u.add(ee)}let Z=null;u.traverse(ee=>{!Z&&ee.isMesh&&ee.material?.name===ie.materials.houseRoofBoards&&(Z=ee)});let ae=Z&&_r(v,"barge",ue);if(ae){let ee=new ze(ae,Z.material);ee.name="shell_barge",ee.castShadow=ee.receiveShadow=!0,ee.userData.houseWarp=!0,ee.userData.keepPainted=!0,u.add(ee)}{let ee=null;u.traverse(j=>{!ee&&j.isMesh&&j.material?.name?.startsWith(ie.prefixes.houseFlashing)&&(ee=j)});let te=ee&&be.get("stacklead")!=="0"&&_r(v,"stack_lead");if(te){nc(te);let j=new ze(te,ee.material);j.name="shell_stack_lead",j.castShadow=j.receiveShadow=!0,j.userData.houseWarp=!0,j.userData.keepPainted=!0,u.add(j)}}if(sn){let ee=null,te=null;u.traverse(j=>{if(!j.isMesh)return;let J=j.material?.name;!ee&&J===ie.materials.roofPaint2&&(ee=j),!te&&J?.startsWith(ie.prefixes.houseFlashing)&&(te=j)});for(let[j,J]of[["dormer_wall",I?.material],["dormer_roof",ee?.material],["dormer_boards",Z?.material],["dormer_lead",te?.material]]){let re=J&&_r(v,j,ue);if(!re)continue;j==="dormer_lead"&&nc(re);let Q=new ze(re,J);Q.name="shell_"+j,Q.castShadow=Q.receiveShadow=!0,Q.userData.houseWarp=!0,Q.userData.keepPainted=!0,j==="dormer_wall"&&(Q.userData.uniformPlaster=!0),u.add(Q)}}}await Promise.race([k1(),new Promise(B=>setTimeout(B,4e3))]);let D=Kd(),N=Al=am();for(let B of[D,N])Ci(B.material,mt,qe,no,Rt,null,B===N),B.userData.houseWarp=!0,B.castShadow=!0,B.userData.keepPainted=!0,u.add(B),qn.add(B);D.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Xd(D.material);let O=B=>ko(B,mt,qe,Rt);Sh(Be,O,u,A,!0,!ue);{let B=u.getObjectByName("window_beads");B&&(sn&&Js(B.geometry,Qn.beads),hs(B.geometry))}L1(u,O,!ue).then(B=>{for(let I of B)Zc?.(I)}),await Promise.race([a0(),new Promise(B=>setTimeout(B,4e3))]),[R,T].forEach((B,I)=>{if(B)for(let Z of Nh(B,Fo[I],O,u,{uWindowSky:lf,uSkyShift:so.shift,uSkyNear:so.near}))Dr?.add(Z)});let{w:H,d:P}=pi,F=u.localToWorld(new K(pi.x,0,pi.z)),G=new K(1,0,0).transformDirection(u.matrixWorld),U=new K(0,0,1).transformDirection(u.matrixWorld),$=new ke(G.x,G.z).normalize();Ko.c.value.set(F.x,F.z,$.x,$.y),Ko.half.value.set(H/2+.06,P/2+.06),ot&&(ot.uniforms.uStoneFrame.value.copy(Ko.c.value),ot.uniforms.uStoneHalf.value.set(H/2,P/2));let W=u.localToWorld(new K((Pt.x[0]+Pt.x[1])/2,0,(Pt.z[0]+Pt.z[1])/2));Ko.hc.value.set(W.x,W.z,$.x,$.y),Ko.hh.value.set((Pt.x[1]-Pt.x[0])/2-.42,(Pt.z[1]-Pt.z[0])/2-.42),ot&&(ot.uniforms.uHomeFrame.value.copy(Ko.hc.value),ot.uniforms.uHomeHalf.value.copy(Ko.hh.value)),L&&Ch({planks:L,house:u,slab:{w:H,d:P,at:F,x:G,z:U},light:B=>Ci(B,mt,qe,no,Rt),rear:Fo.find(B=>B.tint&&B.frame===ie.materials.doorStep)})}}De&&console.info("shadow audit "+JSON.stringify(Tl.map(u=>({name:u.name,...u.userData.shadowRole,movingDepth:!!u.customDepthMaterial}))));{let u=o.getObjectByName(ie.nodes.island),L=new rt().setFromObject(u||o);Nt.init(L)}if(window.S=xe,window.RENDERER=ge,window.CAM=he,window.CTRL=kf,window.PHYS={Wind:Hs,Grass:Nt,Tree:qt,Cloth:Ye,Part:Pr},Dx(!0),Ee.halve0=performance.now(),ue){let u=[];h0(xe,L=>u.push(L),qa);for(let L of u)Si(L,1024)&&await Dl()}Ee.halve=performance.now();let E=vn&&vn.length?zv(xe,vn):[],x=Fa&&Fa.length?Ll(Fa):null,S=u=>!!u.material?.name?.includes(ie.substrings.bark),g=u=>!!u.userData.sashRanges||(u.name===ie.nodes.island||u.parent?.name===ie.nodes.island)&&!u.userData.lod?.far||!!u.geometry.attributes._leaf_pivot||!!u.geometry.attributes._root3q||u===Ye.mesh||u===Ye.pending;if(Gn&&Vn&&!be.has("fulldetail")){Ls=Kc(zs(xe,1500,g));for(let{o:u}of Ls)(S(u)||u.name===ie.nodes.island||u.parent?.name===ie.nodes.island)&&(u.userData.keepThin=0)}let m=u=>!(u.userData.sashRanges||u.userData.lod||u.userData.within||_s(u,ie)>.25||u.name.includes(ie.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(L=>u.geometry.attributes[L])||u===Ye.mesh||u===Ye.pending),w=Rl?Ll(zs(xe,$c,u=>!m(u))):null;df=Ou(Tl,ie),hf=[...df],Al&&(Al.geometry.computeBoundingBox(),hf.push({mesh:Al,drift:.35}));{let u=o.getObjectByName(ie.nodes.house);u&&(u.updateWorldMatrix(!0,!1),Ca=mi(u.matrixWorld))}xe.traverse(u=>{let L=_s(u,ie);L&&Ot.add(u,L)});let k=ar(xe,new Set([(Ye.mesh||Ye.pending)&&(Ye.mesh||Ye.pending).geometry,...E.map(u=>u.geometry)]));if(console.info(`memory: ${(k/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ee.release=performance.now(),vo.has("warp")){let u=Ds,L={uHB0:{value:u.min.clone()},uHB1:{value:u.max.clone()}},T=A=>{Object.assign(A.uniforms,L);let D=/uniform mat4 uShMatrix/.test(A.vertexShader)&&/vShCoord\s*=/.test(A.vertexShader);A.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},R=A=>{if(A.userData.warped)return;A.userData.warped=!0;let D=A.onBeforeCompile,N=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(O,H)=>{D&&D(O,H),T(O)},A.customProgramCacheKey=()=>N()+"-warp",A.needsUpdate=!0};Zc=A=>{if(!(!A.isMesh||!A.userData.houseWarp)){for(let D of Array.isArray(A.material)?A.material:[A.material])R(D);A.castShadow&&(A.customDepthMaterial?R(A.customDepthMaterial):(A.customDepthMaterial=new Ys({depthPacking:$s}),R(A.customDepthMaterial),A.userData.shadowStatic=!0))}},xe.traverse(Zc)}if(be.get("lip")==="1"){let u=L2($n.island,jo.level.value);xe.add(u),Dt.push(u)}let b=Cv;b&&(xe.add(b),Dt.push(b),Ot.add(b,1),qn.add(b));let M=null,z=null;if(ot&&vo.has("grass")){let u=ku(lt,Nt,a,Qe?.footprint,$n.island);if(ko(u.material,mt,qe,Rt,{leafy:!0}),xe.add(u),Dt.push(u),Ot.add(u,_s(u,ie)),z=Re(()=>import("./walk-plants-COZCQ6SG.js"),"the grass along the walk",3).catch(L=>(console.warn("the grass along the walk did not load",L),null)),be.get("turf")!=="0"){let L=ot.uniforms.uGroundBox.value;Nr=G2(ue?"phone":"desk",{...ot.uniforms,...Pr.uniforms,uGardenBrush:bn(),uTurfSun:mt,uWt:Mt.t,uWindMean:Mt.spd,uGustDir:Mt.gust,uGrassLean:Nt.uLean,uGrassFlut:Nt.uFlut,uGrassTex:Nt.uTex,uGrassMin:Nt.uMin,uGrassSize:Nt.uSize,uShMatrix:qe.matrix,uShMap:qe.map,uShNear:qe.near,uShSize:qe.size,uShOn:qe.on,uShLite:qe.lite},q2(L,lt,(T,R)=>Vr(T,R,a,Qe?.footprint)),L),xe.add(Nr.group),Dt.push(Nr.group),De&&(window.TURF=Nr)}a&&(M=Re(()=>import("./door-corner-Y5JQPMZU.js"),"the flowers by the door",3).catch(L=>(console.warn("the flowers by the door did not load",L),null)));{let L=be.get("rocks")==="0"?null:await Promise.race([Qi(ue),new Promise(R=>setTimeout(R,4e3,null))]),T=_u(lt,jo.level.value,(R,A,D)=>Vr(R,A,a,Qe?.footprint)<D,ue,Qe?.SEAT,L);ko(T.material,mt,qe,Rt),xe.add(T),Dt.push(T),Ot.add(T,.05),ue&&jt.push(T),L&&be.get("bones")==="1"&&Re(()=>import("./meadow-bones-FHB5LTEA.js"),"the meadow's stones").then(({bonePlaces:R,meadowBones:A})=>{let D=A(lt,R(lt,(N,O)=>Vr(N,O,a,Qe?.footprint),ot.wear,jo.level.value),L,ue,jo.level.value);ko(D.material,mt,qe,Rt),xe.add(D),Dt.push(D),Ot.add(D,.05),ue&&jt.push(D),De&&(window.BONES=D)})}{let L=ed(lt,{level:jo.level,time:Mt.t},ue);ko(L.material,mt,qe,Rt,{leafy:!0}),xe.add(L),Dt.push(L),L.userData.lod={near:L.geometry.index,far:new ye(new L.geometry.index.array.constructor(0),1),on:"near"},As.add(L),jt.push(L);let T=td(lt,{level:jo.level},ue);T.userData.lod={near:T.geometry.index,far:L.userData.lod.far,on:"near"},xe.add(T),Dt.push(T),As.add(T),jt.push(T)}}(async()=>{At({type:"stage",stage:"warming"});let u=Promise.resolve(null);Qe&&(u=Qe.build().catch(W=>(console.error("station failed",W),null)));let L=()=>(Gn&&!be.has("fulldetail")?zp(xe):[]).filter(W=>dc(W,he.position,.5*ge.domElement.height*Math.abs(he.projectionMatrix.elements[5])));qn.update(he),Cl.update(he),As.update(he);try{Bt.prepare(xe,he,m0(Be,xe,he,{without:L()}).now.filter(W=>W!==ro.insects.mesh&&W!==ro.insects.wings),d0(ge,xe,xa.light)).then(()=>{Ee.ahead=performance.now()},W=>console.warn("shaders ahead",W))}catch(W){console.warn("shaders ahead",W)}Ee.askedAhead=performance.now();let T=M?.then(W=>{if(!W)return null;let B=W.doorCorner(a,lt,ue,()=>!!window.HOUSE_WALK?.ajar),[I]=B.meshes;return Ar(I.material,"cut"),{cut:W,corner:B,drifts:W.meadowDrifts(lt,I.material,{light:ue,local:a,camp:Qe?.footprint,walk:ot.wear})}});T?.catch(()=>{});try{await _()}catch(W){console.error("meadow",W),In("The meadow could not load.");return}{let W=await ba(z,"the grass along the walk");W&&(b&&W.dampRoots(b,lt),[a&&W.wallFoot(lt,Nt,a,ue,!0,T1.map(I=>I.foot)),b&&W.rootGrass(b,lt,Nt,ue),Qe&&W.campGrass((I,Z)=>Qe?.ground(I,Z)??lt(I,Z),Nt,ue,ot&&{image:ot.tex.image,box:ot.uniforms.uGroundBox.value})].forEach((I,Z)=>{I&&(ko(I.material,mt,qe,Rt,{turf:!0}),xe.add(I),Dt.push(I),Cl.add(I),Ot.add(I,_s(I,ie)),ue&&Z&&jt.push(I))}));for(let B of W?[W.lipGrass]:[]){let I=B(lt,Nt,ot.wear,(Z,ae,ee)=>Vr(Z,ae,a,Qe?.footprint)<ee,ue);ko(I.material,mt,qe,Rt,{turf:!0}),xe.add(I),Dt.push(I),Ot.add(I,.2),jt.push(I)}}let R=await ba(T,"the flowers by the door");if(pa=R?.cut){Pl=R.corner;let[W]=Pl.meshes;xe.add(W),Dt.push(W),De&&(window.CORNER=Pl),Ol=R.drifts;let[B]=Ol.meshes;xe.add(B),Dt.push(B),De&&Object.assign(window,{DRIFTS:Ol,FLOWERS:pa.flowersStanding}),await Promise.race([Re(()=>import("./perches-EMN67QHF.js"),"where a butterfly sits").then(I=>I.flowersFor(ro,pa.flowersStanding(),Nt,Mt.t,Mt.gust)).catch(I=>console.warn("no bee sits on the flowers",I)),new Promise(I=>setTimeout(I,1500))])}let A=await u;Qe&&A&&(qn.add(Qe.picnic),qn.add(Qe.seat)),await ha(),qn.update(he),Cl.update(he),As.update(he);let D=L(),N=m0(Be,xe,he,{hides:Ca?.from(he.position)?(W,B)=>!B.userData.houseWarp&&Ca.hides(W):null,boxes:W=>Ot.boxesNow(W),without:D});try{await Bt.prepare(xe,he,N.now,d0(ge,xe,xa.light))}catch(W){console.warn("compileAsync",W)}Ee.compiled=performance.now();let O=[];if(h0(xe,W=>{!W.isDataTexture&&!W.isVideoTexture&&!W.isCubeTexture&&W.version&&W.image?.width&&W.image?.height&&W.image.complete!==!1&&O.push(W)}),await Vu(ge,O,W=>At({type:"stage",stage:"warming",frac:.415+.15*W})),Ee.uploaded=performance.now(),Ee.programs=await Xu(ge,ha),Ee.bindings=performance.now(),!be.has("capture")){let W=c.filter(B=>B.visible&&!B.isSkinnedMesh&&!B.geometry.userData.dynamic&&!Array.isArray(B.material)&&B.geometry.attributes.position?.count>=16e3);if(W.length){let B=I=>At({type:"stage",stage:"warming",frac:.565+.185*I});await _i(Be,ge,xe,new ya,W,"island",null,B).catch(I=>console.warn("island staging",I))}}Ee.staged=performance.now(),At({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(W=>requestAnimationFrame(W));let H=performance.now();Df(),Ee.warm=[Math.round(performance.now()-H)],At({type:"stage",stage:"warming",frac:.94});let P=ju(ge.getContext());if(Ye.pending){let W=Ye.pending,B=await Ye.prepare(W);Ye.pending=null,xe.add(B),Dt.push(B),B.receiveShadow=!0,B.castShadow=!ue,ue&&(jt.push(B),W.castShadow=!0),Dr&&(B.userData.lod.fine=Ye.levels),be.has("fulldetail")||(Dr||vx).add(B);let I=fm(ae=>ko(ae,mt,qe,Rt));if(await Bt.prepare(xe,he,[I]),xe.add(I),Dt.push(I),qn.add(I),ue&&(I.castShadow=!1,jt.push(I)),ue){let ae=mm(B);xe.add(ae),jt.push(ae)}let Z=W.userData.lodPending;if(Z&&Gn){W.userData.lodPending=null;for(let ee of["near","far"])Z[ee]&&(Z[ee]=Ye.posts(Z[ee]));let ae=be.has("fulldetail")?null:Z.fine?.map(({error:ee,index:te})=>({error:ee,index:Ye.posts(te)}));W.userData.lod={near:Z.near,far:Z.far,on:"near",...ae&&{fine:ae}},W.geometry.setIndex(Z.near),Gn.add(W),ae&&Dr?.add(W)}}await P,At({type:"stage",stage:"warming",frac:1}),await ha(),Ee.warmed=performance.now(),p0(xe,ge,qa),setTimeout(()=>p0(xe,ge,qa),15e3),Ee.ready=performance.now(),setTimeout(()=>Tm(ge,_o?512:1024).catch(W=>console.warn("the bark",W)).then(()=>(Ee.bark=performance.now(),ro.sow().then(W=>Ku(ge,[...N.later,W].filter(Boolean),B=>Bt.prepareOne(B,xe,he))))).then(W=>{Ee.allPrograms=[W,performance.now()]},W=>console.warn("later shaders",W)).then(()=>D.length&&_i(Be,ge,xe,new ya,D,"far off")).then(()=>Bm(ge,_o?512:1024)).catch(W=>console.warn("the close tiles",W)).then(()=>{Ee.tiles=performance.now()}),250),!be.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let W=document.querySelector("meta[name=rooms]")?.getAttribute("content");W&&!be.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:W,fetchPriority:"low"}))},4e3),Qe&&Qe.layout&&Qc("setCamp",Qe.SEAT,Qe.layout),Ay(),Qe&&A&&Re(()=>import("./host-27B4GE2E.js"),"the fishing seat").then(({createSeat:W})=>{dt=W({renderer:ge,camera:he,scene:xe,station:Qe,sea:Ao,pano:so.panoTex,warm:B=>Bt.prepare(xe,he,B),hours:()=>Ro,moving:px,lens:(B,I,Z)=>{zf.hold=1-B,he.near=1.5+(Z-1.5)*B,he.fov=Kt.fov0+(I-Kt.fov0)*B,Xl()},onChange:B=>{ro.setQuiet(B),B?Zo.releaseMovement():Zo.syncFromCamera()}}),dt&&jt.push(dt.root),De&&(window.FISHSEAT=dt),dt&&be.get("fish")==="seat"&&dt.sit()}).catch(W=>console.warn("the fishing seat did not load",W)),Qe&&De&&(window.STATION=Qe);let F=(W,B)=>Math.round(Ee[B]-Ee[W]);console.info(`load: fetch ${F("t0","fetched")} ms, parse ${F("fetched","parsed")} ms, build ${F("parsed","visited")} ms, finish ${F("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ee,uf=!!Ia;let G=Ia&&await Qh(Ia,{lookat:ql,house:je,hours:Af});uf=!1;let U=document.getElementById("loading");if(U.style.opacity=0,setTimeout(()=>U.remove(),700),At({type:"ready"}),Ax.ready(),Ua.ready(),G&&Ia.bench&&Ze.sit(!0),De&&be.get("off")){let W=new Set(be.get("off").split(","));if(W.has("post")&&Rx(!1),W.has("mirror")&&(Ve.noMirror=!0),W.has("shadow")&&(ge.shadowMap.enabled=!1),W.has("meadow"))for(let{mesh:B}of En)B.visible=!1;W.has("tree")&&xe.traverse(B=>{B.isMesh&&B.geometry.attributes._tree_id&&(B.visible=!1)}),W.has("water")&&Ao&&(Ao.visible=!1),console.info("off: "+[...W].join(", "))}if(x){for(let W of x)Ot.has(W.o)&&(W.corners=W.positions.slice());Ee.lightenPending=!0,Tv(x,{workerUrl:new URL("./simplify-worker.js?v="+To,import.meta.url).href,ratio:0,later:Rs.add,fine:{errors:Ov,moving:[Ye.mesh,Ye.pending]}}).then(W=>{Ee.mirrorFar=W;for(let B of x)B.o.userData.lod&&(Rl.add(B.o,Ov.at(-1)),Rs.add(()=>xx.add(B.o))),B.corners&&(Ot.levelsOf(B.o,B.corners),B.corners=null);console.info("mirror levels (desktop): "+W.map(B=>`${B[0]} ${B[1]} -> ${B[2]}`).join("; ")+` in ${W[0]?W[0][3]:0} ms`)},W=>console.warn("mirror levels failed; the mirror keeps every triangle",W)).then(()=>{let W=Ll(zs(xe,$c,B=>!m(B)||w.some(I=>I.o===B)).filter(B=>B.geometry.attributes.position.array));return Xc([...w,...W].map(B=>({...B,attributes:[]})),{errors:Ev,workerUrl:new URL("./simplify-worker.js?v="+To,import.meta.url).href,each:B=>{Ot.has(B.o)&&Ot.levelsOf(B.o,B.positions),B.o.userData.lod.fine&&Rl.add(B.o)}})}).then(W=>{Ee.lake=W,console.info("the lake's levels (desktop): "+W.map(B=>B.join(" ")).join("; ")+` in ${W.ms} ms`)},W=>console.warn("no levels for the lake; it keeps every triangle",W)).finally(()=>{Ee.lightenPending=!1})}let $=()=>{if(!Ls)return;let W=zs(xe,1500,B=>g(B)||Ls.some(I=>I.o===B)).filter(B=>B.geometry.attributes.position.array);Xc([...Ls,...Kc(W)],{workerUrl:new URL("./simplify-worker.js?v="+To,import.meta.url).href,each:B=>{B.o.userData.lod.fine&&Rs.add(()=>Dr.add(B.o)),Ot.has(B.o)&&Ot.levelsOf(B.o,B.positions)}}).then(B=>{Ee.eyeLevels=B,console.info("eye levels (phone): "+B.map(I=>I.join(" ")).join("; ")+` in ${B.ms} ms`)},B=>console.warn("no eye levels; the near ones stay",B))};if(vn?.length||$(),vn&&vn.length){Ee.lightenPending=!0;let W=(Ye.mesh||Ye.pending)&&(Ye.mesh||Ye.pending).geometry;Lv(vn,E,{workerUrl:new URL("./simplify-worker.js?v="+To,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([W])}).then(B=>{Ee.lightened=B;for(let I of vn)I.userData.lod&&(Rs.add(()=>Gn.add(I)),Ot.levelsOf(I));console.info("lightened (phone): "+B.map(I=>`${I[0]} ${I[1]} -> ${I[2]} near / ${I[3]} far tris`).join("; ")+` in ${B[0]?B[0][4]:0} ms`)},B=>{console.warn("lightening failed; the phone keeps every triangle",B),ar(xe,new Set([(Ye.mesh||Ye.pending)&&(Ye.mesh||Ye.pending).geometry]))}).finally(()=>{Ee.lightenPending=!1,Ee.lighten=performance.now(),$()})}if(Yo.readyAt||(Yo.readyAt=performance.now()),ue){let W=new Yt,B=new Le,I=new Ho;Ye.seen=()=>{let Z=Ye.mesh;return!Z||Z.castShadow||!Z.visible?!!Z&&Z.castShadow:(Z.geometry.boundingSphere||Z.geometry.computeBoundingSphere(),I.copy(Z.geometry.boundingSphere).applyMatrix4(Z.matrixWorld),I.radius+=1,B.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),W.setFromProjectionMatrix(B),W.intersectsSphere(I))}}be.get("tier")==="phone"&&Qo.wholeLadder()})()},e=>{gi(af),console.error("island_world.glb failed to parse",e),In("The island could not load.")});var Tx=!0,Bt=av({renderer:ge,samples:De&&+be.get("msaa")||(ue&&!Ef?4:2),halfKuwahara:!1,lean:ue});ax=!0;$u(Bt.target);ro.overPost({renderer:ge,post:Bt});De&&(window.POST=Bt);var Ax=V2({renderer:ge,scene:xe,extraTextures:qa,build:To,overlay:be.has("stats"),tier:()=>({memory:ue,touch:document.body.classList.contains("touch"),applied:Yo.applied,ladderOn:Yo.on}),load:()=>Ee,targets:()=>{let e=ge.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...Bt.targets()),Ao){let o=Ao.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return xa.light&&xa.light.shadow.map&&t.push({name:"shadow",w:xa.light.shadow.mapSize.x,h:xa.light.shadow.mapSize.y,bpp:8}),Ns.cache&&t.push({name:"shadow cache",w:Ns.cache.width,h:Ns.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Mt.on=!1);fx();function Rx(e){Tx=e}var{SUN:xa,placeSun:Yy,setLiveLight:Dx,updateShadowMapSize:Zy,updateShadowUniforms:Qy}=pv({scene:xe,oilSun:mt,plasterLive:Rt,visibleSunOn:Mf,shadow:qe,knobs:Ve}),Ns=H1({renderer:ge,light:xa.light,knobs:Ve,on:qe.on,near:qe.near,lite:qe.lite.value>.5});De&&(window.SHADOW_CACHE=Ns);{let e=ge.shadowMap,t=e.render,o=qt,n=new ke,a=o.uBranch.value.map(()=>new ke);e.render=function(...r){if(!(ue&&Ve.shadowHold&&Ve.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,r);let i=o.uFlutter.value,s=[et.heave.value,et.roll.value,et.pitch.value];n.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((d,h)=>{a[h].copy(d),d.set(0,0)}),o.uFlutter.value=0,et.heave.value=et.roll.value=et.pitch.value=0;try{return t.apply(this,r)}finally{o.uTrunk.value.copy(n),o.uBranch.value.forEach((d,h)=>d.copy(a[h])),o.uFlutter.value=i,[et.heave.value,et.roll.value,et.pitch.value]=s}}}if(De){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:K,MathUtils:Eo,camera:he,FLY:Kt,setCamMode:cx,restoreHero:Lf,LOOKAT:ql,HOME_DROP:sx,postMat:Bt.material,Wind:Hs,WIND:Mt,placeSun:Yy,HORIZON:zf,applyHorizon:Xl,COLLIDE:uo,groundY:lt,windowVariants:el,TERRAIN_PROFILE:Wr,setPainterly:Rx,setLiveLight:Dx,VISIBLE_SUN:Os,BUILD:To})}var Jy=document.getElementById("fps"),tf=0,of=performance.now(),Oa=performance.now(),Pa=0,Ts=0,Rr=_o;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Oa=performance.now()},{passive:!0});var qv=0,Bl=performance.now(),nf=new K;function Nx(){if(!je.door||je.state==="ready"||je.pending||be.has("nohouse"))return;he.getWorldDirection(nf);let e=!1;for(let t of je.doors){let o=t.x-he.position.x,n=t.z-he.position.z,a=Math.hypot(o,n);a>30||Math.abs(he.position.y-t.y)>3||(je.state==="idle"&&a<20&&je.prefetch(),a<4.5&&o*nf.x+n*nf.z>.35*a&&(e=!0))}je.byDoor=e,e?cn().show(je.state==="failed"?"try again":q1.in,()=>{Kt.on||cx("fly"),Zo.releaseMovement(),je.pending=!0,cn().show("0%",null),je.state==="failed"&&(je.state="idle"),je.load()}):cn().hide()}var Hl=Yu(ge.getContext()),Gv={position:new K,rotation:new Ut,projection:new Le,w:0,h:0,remember(){this.position.copy(he.position),this.rotation.copy(he.quaternion),this.projection.copy(he.projectionMatrix),this.w=ge.domElement.width,this.h=ge.domElement.height},unchanged(){return this.w===ge.domElement.width&&this.h===ge.domElement.height&&this.position.distanceToSquared(he.position)<1e-8&&1-Math.abs(this.rotation.dot(he.quaternion))<1e-10&&this.projection.equals(he.projectionMatrix)}};ge.setAnimationLoop(Zu(e=>{if(!Ee.ready||uf)return;let t=window.SCROLL;if(t?.busy&&(Oa=performance.now(),t.inside)){Ts=Pa=0,Bl=Oa,t.frame(e);return}let o=Hl.ready(),n=performance.now(),a=je.pending&&je.state==="loading";if(a&&(cn().show(Math.min(99,Math.round(100*je.progress))+"%",null),(!o||!Qo.resizePending)&&Gv.unchanged()&&(Hl.slow||je.view?.covered(he)))){Ts=Pa=0,Bl=n;return}(Zo.active()||dt&&dt.moving)&&(Oa=n);let r=!(dt&&dt.busy)&&!Ro?.busy&&!Gl?.day.on&&n-Oa>(Rr?2e4:2e3),i=Ve.dragFps!==!1&&n-Oa<400,d=r&&window.HOUSE_WALK?.cat?.inAction()?Rr?1e3/30:1e3/60:Rr?1e3/20:1e3/30,h=a?1e3/12:r?d:Rr&&!i?1e3/30:0;if(De&&(window.__rest={idle:r,minInterval:h,sinceInput:Math.round(n-Oa),touch:Rr}),e>0||(e=n),h||(Pa=0),h){if(e<Pa-4)return;Pa=e-Pa>h?e+h:Pa+h}let v=performance.now(),c=Ts?e-Ts:v-Bl;Ts=e;let p=c/1e3,f=Math.min(p,1/15),l=Math.min(p,.1);Yo.on&&Yo.readyAt&&v-Yo.readyAt>3e3&&!r&&!a&&Qo.tierStep(c,v,Rr?40:20),Yo.readyAt&&Ax.frame(c),Bl=v,Mt.on&&(qv+=f,Hs.step(f),Nt.step(f),qt.step(f),Ye.step(f)),Mt.t.value=qv,so.update(l),ro.parts.flock.others=Ze.state!=="free"||!!Ro?.busy,ro.update(l),Bs?.update(l),o&&Bx(),dt&&dt.busy?dt.tick(l):(Kt.on?mx(l):dx(l),Nx(),Ze.tick(l)),mf.step(),Ro?.tick(l),Gl?.tick(l,Ze.place?Ze.state:"free");{let _=Bs?.footing;_?Pr.tread("finch",_[0],_[2],.25,1.1):Pr.lift("finch")}Pr.update(he.position,v/1e3),v-of>=500&&(Jy.textContent=`${Math.round(tf*1e3/(v-of))} fps \xB7 wind ${Hs.U.toFixed(1)} m/s`,tf=0,of=v),!Kt.on&&!(dt&&dt.busy)&&(kf.update(),ux(null)),dt&&dt.near(he.position),Ny(),o&&(tf++,Df(e),t?.busy&&t.after(f),je.state==="loading"||je.state==="idle"&&je.byDoor?(Gv.remember(),Hl.submitted()):Hl.clear())}));var Wl=!0,Uv=-1,$v=0,gf=0;function Bx(){Qo.resizeForFrame()&&(he.aspect=innerWidth/innerHeight,Kt.fov0=lx(he.aspect),dt?.busy||(he.fov=Kt.fov0),Xl(),Ze.refit())}function Df(e=performance.now()){Qo.resizePending&&Bx(),window.HOUSE_WALK?.cat?.advance(e),gf++,Rs.look(he);let t=.5*ge.domElement.height*Math.abs(he.projectionMatrix.elements[5]),o=Ws.update(Math.hypot(he.position.x-qt.cx,he.position.z-qt.cz),t);if(Ul?.update(he,ge),Ws.main(),wx?.update(he),ue){let i=Gn.update(he),s=performance.now();(Ve.shadowHold&&Ve.shadowEveryFrame!==!0?i||Ns.stats.away||Math.abs(o-Uv)>.05||s-$v>4e3:Ve.shadowEveryFrame!==!1||(gf&1)===1)&&(Wl=!0,Uv=o,$v=s),ge.shadowMap.autoUpdate=!1,ge.shadowMap.needsUpdate=Wl,Wl=!1}qn.update(he)&&(Wl=!0),Ve.eyeLevel!==!1&&(xx||Dr)?.eye(he,t,Ve.eyePx),Cl.update(he),As.update(he),vx.update(he),Ve.insectSight!==!1?ro.insects.look(he):ro.insects.show(),Pl?.update(he,t),Ol?.update(he,t),va&&(va.swell.want=Ze.place?.swell&&(Ze.state==="seated"||Ze.state==="in")?1:0),va&&va.updateCamera(he,jo.level,dt?.busy,dt&&Qe.SEAT),Zy(),Qy(),vp(Mt.t.value),$l.value=Ve.lodOff?0:1,Ve.mirrorKeep!==void 0&&(Rf.value=Ve.mirrorKeep),u0(he,1,$l.value>=.5,Ve.lodRangeOff),Nr?.update(he,ge);let n=window.HOUSE_WALK,a=(n?n.byClosedWall:je.byDoor)&&Ve.doorView!==!1&&je.view,r=Ve.roomView!==!1&&n?.windows;n?.glass?.draw(he,Ve.glass!==!1);try{let i=Ve.sightLines===!1?null:df;a&&a.begin(he,Ao,En,i),r&&r.begin(he,n.doors,ge.shadowMap,Dt,Ao,En,Ve.roomInMirror?null:jt,Ve.roomRanges!==!1,i,je.view,Ve.storeys!==!1?n.storeys:null),Ve.turfCut!==!1&&Nr?.cut(rx(he)),Tx?Bt.render(xe,he,Ve):ge.render(xe,he)}finally{Ey(),r&&r.end(),a&&a.end()}}window.RENDER_ONCE=Df;De&&(window.BODIES=Ot);window.STEP=e=>{Kt.on?mx(e):dx(e),Nx()};window.HOUSE=je;Vv();
