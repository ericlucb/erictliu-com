import{a as Gs}from"./chunk-EPTKEVQR.js";import{a as d1,c as p1,d as V1,e as cu,g as mu}from"./chunk-WIDLJE4Z.js";import{b as Fu,c as Iu}from"./chunk-AAEIPFEF.js";import{a as pn,b as $1,c as j1,d as K1,e as X1,f as Y1,i as Z1,j as du}from"./chunk-KYGABLFH.js";import{a as Xs,b as Ul,c as Q1,d as J1}from"./chunk-FBWMPEYO.js";import{A as fu,B as Js,D as uu,a as E1,b as mo,f as eu,h as tu,i as ou,k as nu,n as ru,o as au,s as In,t as vn,u as Ys,v as su,w as iu,x as lu,y as Qs}from"./chunk-WKYYNJAH.js";import{A as bu,B as _u,C as Kl,D as Su,E as Eu,F as Mu,G as ai,J as ku,N as zu,O as Lu,P as Tu,R as Au,T as jr,U as Cu,V as Zl,W as ii,X as Ql,a as ut,b as M1,c as k1,d as hn,e as Vr,f as $r,g as js,i as Ks,j as Zs,k as pu,l as hu,m as ei,n as ti,o as vu,p as oi,q as xn,r as Vl,s as xu,t as $l,u as ni,v as ri,w as gu,x as yu,y as jl,z as wu}from"./chunk-JC6EDT7W.js";import{b as Ru,d as Du,f as si,g as Bu,h as Nu,i as Xl,j as Yl,k as Hu,l as Wu,m as Ou,n as Pu}from"./chunk-S4TO55OX.js";import{a as dn,b as Is}from"./chunk-VEGBX3Z5.js";import{a as Il,b as lr,c as h1}from"./chunk-W2QW5VA4.js";import{a as vt,b as cr,c as v1,d as x1,e as g1}from"./chunk-FHT5FSEO.js";import{a as F1}from"./chunk-2XYARAY5.js";import{a as Cl}from"./chunk-7BJK746O.js";import{C as N1,E as Da,F as I1,G as q1,H as Gl,a as Ol,b as Zf,c as Qf,d as Jf,e as e1,f as uo,g as t1,h as o1,i as n1,j as r1,k as c1,l as ir,m as f1,n as Os,o as u1,p as m1,q as Gr,r as Ur,s as Ra,t as L1,u as T1,v as A1,w as R1,x as D1,y as B1,z as Us}from"./chunk-3HKCUK3F.js";import{e as H1,f as nt,g as W1,h as O1,i as Vs,j as P1,k as C1}from"./chunk-UK5VXGQW.js";import{c as l1,h as G1,i as $s,j as U1}from"./chunk-T2AZ2MK6.js";import{a as y1,b as w1,c as qr,d as Aa,e as b1,f as qs,g as _1,h as S1,i as ql,j as Bo,k as At,l as z1,m as Qo}from"./chunk-CXJNPVR5.js";import"./chunk-K3FUW5G4.js";import{a as Ne,b as Cn,c as sr,d as Pl,e as a1,f as s1,k as Or,o as Pr,p as Cr,s as Fl,t as i1}from"./chunk-DMOBLLP3.js";import"./chunk-ILLF2WU5.js";import{a as Do,c as Ws}from"./chunk-Z5SBSBY5.js";import{i as Fs}from"./chunk-JGX6IF5S.js";import{b as Fn,c as Fr,e as Tt,f as Ir,g as Ps,h as Cs}from"./chunk-LLQYM3Q5.js";import{a as De}from"./chunk-ML3HZVJS.js";import{$ as Rf,$a as Ta,$b as Yf,Aa as to,B as eo,Ca as oo,D as Hr,Da as La,E as Yo,Ea as we,F as zf,Fa as Bf,G as As,Ga as ht,H as Zo,Ha as Ve,I as un,Ia as Ae,J as Lf,K as Tf,Ka as Nf,La as Et,Ma as Hf,Na as Bs,Oa as Wf,Pa as Ut,Q as Af,Qa as To,Ra as Of,Rb as $f,Ta as Pf,Tb as jf,Ua as Ns,Va as Hs,Wa as ar,Wb as Kf,Xa as Cf,Ya as Ff,Yb as Xf,Za as Ao,_ as Rs,_a as If,aa as zo,c as gf,db as Ro,e as yf,fa as Ds,fb as qf,g as ft,ga as za,h as wf,i as bf,ia as wo,ja as Me,l as _f,oa as ot,ob as Gf,p as Sf,pa as mn,r as Ef,ra as Ft,rb as Uf,sa as j,ta as Je,u as Mf,ua as Lo,v as kf,va as Df,w as Ts,wa as Le,wb as Vf,y as ko,ya as Wr}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";var qn={board:41,ledge:42,brace:43,strap:45,pintle:46,nail:47,dog:48},yx=[8685940,8292471,8555900,7898229,8884603],wx={[qn.ledge]:7633766,[qn.brace]:7436387,[qn.strap]:4931379,[qn.pintle]:4076587,[qn.nail]:7167307,[qn.dog]:4931379};function bx(e,t){let o=[e.z<0?e.z*e.z:0,e.z>0?e.z*e.z:0,e.x*e.x,e.y*e.y];return(o[0]*1+o[1]*.68+o[2]*(e.x>0?.84:.61)+o[3]*(e.y>0?t:.45))/Math.max(1e-6,o[0]+o[1]+o[2]+o[3])}function qu(e,{pos:t,made:o,index:n},r,a){let i=new Float32Array(t.length),s=new j,p=new j,d=new j,v=new j,c=r%2?1:-1,h=[];for(let f=0;f<n.length;f+=3){let[l,_,w]=[n[f],n[f+1],n[f+2]];s.fromArray(t,l*3),p.fromArray(t,_*3).sub(s),d.fromArray(t,w*3).sub(s),v.crossVectors(p,d);for(let E of[l,_,w])i[E*3]+=v.x,i[E*3+1]+=v.y,i[E*3+2]+=v.z}for(let f=0;f<t.length/3;f++){let l=Math.round(o[f*3+2]);v.fromArray(i,f*3).normalize();let _=l===qn.board?yx[(Math.round(o[f*3])+(c===1?2:0))%5]:wx[l]??5260085;h.push(e.point(new j().fromArray(t,f*3),_,bx(v,l===qn.board?1.23:1.06)))}for(let f=0;f<n.length;f+=3){let[l,_,w]=[h[n[f]],h[n[f+1]],h[n[f+2]]];a==="far"?e.farFace(l,_,w):e.face(l,_,w,void 0,!1)}}var _x=Os?[0,1]:[0,1,2,3];function Gu(e,t){if(![0,1,2,3].every(o=>t?.[`shutter_${o}`]&&t[`shutter_${o}_far`]))return!1;for(let o of _x)qu(e,t[`shutter_${o}`],o,"near"),qu(e,t[`shutter_${o}_far`],o,"far");return!0}var{sin:Kr,cos:Ba,abs:Sx,PI:Uu}=Math,Na={x:1.466,y:2.511,z:-8.026,pitch:.36},Jl={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function Vu(){let e=Ws({lod:!0}),t=5260085,o=8743241;function n(i,s,p,d,v,c,h,f=0){let l=[];for(let w of[-1,1])for(let E of[-1,1])for(let g of[-1,1]){let S=E*v*.5,y=g*c*.5;l.push(Do(i+w*d*.5,s+S*Ba(f)-y*Kr(f),p+y*Ba(f)+S*Kr(f)))}function _(w,E,g,S,y){let m=e.point(l[w],h,y),x=e.point(l[E],h,y);e.face(m,x,e.point(l[g],h,y),e.point(l[S],h,y))}_(0,2,4,6,1),_(1,5,3,7,.68),_(0,1,2,3,.61),_(4,6,5,7,.84),_(2,3,6,7,1.23),_(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];if(!Gu(e,ir.value))for(let i of Os?Ol.slice(0,1):Ol)for(let s of[-1,1]){let p=i+s*Zf,d=o1(p);for(let v=0;v<5;v++){let[c,h]=n1(p,v),f=d+c,l=Jf+h-c;n(p+(v-2)*Qf,f+l*.5,(uo.back+uo.face)/2,.097,l,uo.back-uo.face,r[(v+(s===1?2:0))%5])}for(let v of e1){let c=d+v;n(p,c,(uo.face+uo.ledge)/2,2*t1,.079,uo.face-uo.ledge,7633766),n(p-s*.117,c,uo.iron+.0025,.31,.028,.005,t),e.tube(Do(p-s*.257,c-.038,uo.face+.01),Do(p-s*.257,c+.038,uo.face+.01),.011,.011,t,7);for(let h of[0,.19])e.blob(p-s*h,c,uo.iron-.002,.01,.01,.005,10059869,0,4)}}let a=Na.x;for(let i of[-1,1]){let s=a+.643*i;n(s,2.33,-7.837,.063,.394,.081,6902584),n(s,2.449,-8.046,.058,.062,.47,8020550,-Na.pitch),n(s,2.321,-8.036,.064,.063,.428,o,.56)}for(let i=0;i<10;i++){let s=a+(i-4.5)*.165,p=.011*Ba(i*1.35)-.016*Kr(i*Uu/9);n(s,Na.y+p*.4,Na.z,.163,.044,.598+.016*Kr(i*3),[8744275,9599835,9008734][i%3],-Na.pitch)}n(a,2.373,-8.289,1.683,.079,.054,7757896),n(a,2.417,-8.302,1.695,.019,.058,10127725);for(let i of Jl.x){n(i,.706,-7.806,.062,.3,.052,6046258),n(i,.836,-7.964,.056,.04,.3,6703670);let s=7,p=.021,d=[];for(let v=0;v<=s;v++){let c=v/s*Uu/2,h=.232,f=.594+h*Kr(c),l=-7.826-.25*(1-Ba(c)),_=Do(0,.25*Kr(c),h*Ba(c)).normalize(),w=.019+.007*Sx(2*v/s-1);d.push([-1,1].map(E=>[-1,1].map(g=>Do(i+g*p,f+E*w*_.y,l+E*w*_.z))))}for(let v=0;v<s;v++){let[c,h]=[d[v],d[v+1]],f=6440757,l=.62+.4*v/s,_=(w,E,g,S,y)=>e.face(e.point(w,f,y),e.point(E,f,y),e.point(g,f,y),e.point(S,f,y));_(c[0][0],c[0][1],h[0][0],h[0][1],1.25-l*.5),_(c[1][1],c[1][0],h[1][1],h[1][0],l),_(c[0][1],c[1][1],h[0][1],h[1][1],.88),_(c[1][0],c[0][0],h[1][0],h[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Ex=`
varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown;
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${p1}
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
`,Mx="-.04, .58",kx=".85",zx=".34",Lx=".6",$u=".34",Tx=1,Ax=25*5e-4,Rx=`
uniform float uWashNight, uWashGold;

vec3 wHeld() { return wIs(2.) ? vec3(.040, .430, .92) : wIs(3.) ? vec3(.030, .570, .70) : wIs(4.) ? vec3(.025, .545, .50) : wIs(5.) ? vec3(.074, 1.115, 1.08) : wIs(6.) ? vec3(.030, .370, .90) : wIs(7.) ? vec3(.030, .630, .74) : vec3(.055, .285, .90); }
float wWide() { return wIs(2.) ? .47 : wIs(3.) ? .62 : wIs(4.) ? .57 : wIs(5.) ? 1.18 : wIs(6.) ? .40 : wIs(7.) ? .66 : .415; }
vec3 washingLight(vec3 col, vec3 n, vec3 look, vec3 sun, float lit) {
  if (vCloth.w > 1.5) lit = mix(lit, 1., uWashNight);

  float face = vSewn.w > .5 ? 1. : -1.; n = normalize(n);
  if (vCloth.w > 1.5) { vec3 T = vAcross - n * dot(n, vAcross); T *= inversesqrt(max(dot(T, T), 1e-8)); vec3 B = vDown - n * dot(n, vDown) - T * dot(T, vDown); B *= inversesqrt(max(dot(B, B), 1e-8));
    n = normalize(n + face * ${1.27*Tx} * (vFold.x * T + vFold.y * B)); }
  float f = smoothstep(-.12, .8, dot(n, sun)) * lit; if (vCloth.w < 1.5) return col * (.80 + .28 * f) * mix(.86, 1., smoothstep(0., .85, f));
  vec2 p = vCloth.xy; vec3 along = vec3(.97815, 0., .20791); if (!gl_FrontFacing) n = -n; float px = length(fwidth(p)), dyed = wIs(2.) || wIs(6.) ? 1. : 0., facing = dot(n, sun), side = sign(dot(sun, along));


  float own = vCloth.w; vec3 held = wHeld(); float h = held.z, hem = vSewn.x; vec3 toEye = n; if (dot(toEye, look) > 0.) toEye = -toEye;
  float turn = dot(toEye, along) * side, plane = smoothstep(-.4, .4, turn), fa = dot(toEye, sun);
  float shade = (1. - smoothstep(${Mx}, fa)) * ${kx}, deep = (1. - smoothstep(-.16, .34, fa)) * smoothstep(-.70, -.10, fa) * ${zx};

  float stood = vFold.z * face * ${(127*Ax).toFixed(4)}, hollow = smoothstep(.06, .62, -stood), crest = smoothstep(.05, .40, stood); shade = max(shade, hollow * ${$u} * mix(1., .38, dyed));
  vec3 high = mix(vec3(1.205, 1.160, 1.095), vec3(1.15, 1.14, 1.08), dyed), low = mix(vec3(.605, .630, .880), vec3(.72, .63, .60), dyed), core = mix(vec3(.330, .320, .495), vec3(.50, .40, .42), dyed);

  float moonward = 1. - smoothstep(.0, .055, side > 0. ? wWide() - p.x : p.x); vec3 moon = mix(vec3(1.62, .93, .84), wIs(6.) ? vec3(1.62, 1.00, 1.02) : vec3(1.22, .84, 1.60), dyed) * (1. + .20 * moonward);
  high = mix(high, moon, uWashNight); low = mix(low, moon * vec3(.70, .76, .86), uWashNight); core = mix(core, moon * vec3(.43, .50, .62), uWashNight);
  vec3 c = col * mix(mix(high, low, shade * mix(1., .9, dyed)), core, deep);
  c *= mix(vec3(.80, .84, .96), vec3(1.), lit) * (1. + .07 * crest * ${$u});
  float foot_ = smoothstep(.70, 1., p.y / h); c *= mix(vec3(1.), vec3(.97, 1.02, .90), foot_ * (.35 + .65 * shade) * (1. - dyed));

  float through = mix(smoothstep(.02, .62, -fa), smoothstep(-.10, 1., -fa), ${Lx}) * lit * (1. - .45 * (1. - smoothstep(.0175, .0205, hem))) * (wIs(3.) || wIs(6.) || wIs(7.) ? .72 : wIs(2.) || wIs(8.) ? .80 : 1.) * (.50 + .30 * smoothstep(.45, 1., p.y / h) + .16 * smoothstep(.10, .45, abs(n.y)));
  c *= mix(vec3(1.), mix(vec3(1.72, 1.58, 1.34), vec3(1.60, 1.66, 1.12), foot_ * .7) * mix(1., .80, shade) * mix(.80, 1., plane), through * (1. - uWashNight));

  c *= mix(vec3(1.), own < 2.5 ? vec3(.92, .90, 1.10) : dyed > .5 ? vec3(.70, .92, 1.55) : mix(vec3(.76, .80, 1.42), vec3(.80, .875, 1.42), plane), uWashGold);
  return c;
}
`;function ju(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uWashNight=Tt,n.uniforms.uWashGold=Cs,n.vertexShader=`attribute vec4 aCloth, aSewn; attribute vec3 aFold, aAcross, aDown; varying highp vec4 vCloth; varying highp vec4 vSewn; varying vec3 vFold, vAcross, vDown; 
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : vec3(aCloth.xy * ${1e-4}, length(normal) - 1.), aCloth.w); vSewn = vec4(aSewn.xyz * ${1e-4}, aSewn.w); vFold = aFold; vAcross = aAcross; vDown = aDown;
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),n.fragmentShader=Ex+Rx+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth, vSewn);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-cut",e}var{sin:fr,cos:Xr,PI:Zu,min:Qu,max:Ju,asin:Dx}=Math,e0=Zu*2,Bx=(e,t,o)=>{let n=Qu(1,Ju(0,(o-e)/(t-e)));return n*n*(3-2*n)},ur={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Ku=(e,t,o)=>[vt.mid[0]+e*vt.along[0]+(t+vt.off)*vt.across[0],o+cr(e),vt.mid[1]+e*vt.along[1]+(t+vt.off)*vt.across[1]],Xu=0,Yu=1,Nx=2,Hx=3;function Wx(){let e=Fs(),t=ur.r,o=i=>{let s=i?13:6;v1.forEach(([v,c,h],f)=>{e.id=f;let l=1+.05*fr(f*5.1),_=Xr(c),w=fr(c),E=Xr(h),g=fr(h);e.shift=([m,x,M])=>{let b=m*_-M*w,k=m*w+M*_;return Ku(v+b,x*E-k*g,x*g+k*E+cr(v)-cr(v+b))};let S=ur.head*l,y=i?[[S,1e-4],[S-6e-4,.004],[S-.0024,.0073],[S-.0054,.0094],[S-.0086,.0098],[S-.0118,.0088],[S-.0142,.007],[S-.0162,.0064],[S-.0184,.0067],[S-.022,.008],[.019,t],[.015,t],[ur.crotch,t]]:[[S,1e-4],[S-.004,.0088],[S-.01,.0096],[S-.016,.0064],[ur.crotch,t]];e.net(y.length-1,s,(m,x,M,b)=>{let[k,z]=y[b],u=m*e0;e.put([z*Xr(u),z*fr(u),k],m,k,Xu)}),i&&e.net(3,s,(m,x,M,b)=>{let k=m*e0,z=t+[2e-4,.001,.001,2e-4][b];e.put([z*Xr(k),z*fr(k),[.0108,.011,.0182,.0184][b]],m,b/3,Nx)});for(let m of[-1,1]){let x=i?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],M=(b,k)=>{let z=ur.crotch+(ur.foot*l-ur.crotch)*b,u=t*(1-.1*b)*(b>.9?Math.sqrt(Ju(.1,1-((b-.9)/.108)**2)):1),L=.004+.003*Bx(.55,1,b),T=Dx(Qu(.94,.003/u)),R=T+(Zu-2*T)*k;return[u*Xr(R),m*(L+u*fr(R)-.003),z]};e.net(x.length-1,i?10:4,(b,k,z,u)=>e.put(M(x[u],b),.5+m*(.05+.4*b),M(x[u],b)[2],Xu)),e.net(x.length-1,1,(b,k,z,u)=>e.put(M(x[u],b),b,M(x[u],b)[2],Yu)),i&&e.net(1,10,(b,k)=>{let z=M(1,b),u=M(1,.5);e.put(k?[0,(z[1]+u[1])/2,z[2]-8e-4]:z,b,k,Yu)})}}),e.shift=v=>v,e.id=20;let p=i?140:40,d=i?9:4;e.net(p,d,(v,c)=>{let h=vt.end*(2*c-1),f=v*e0;e.put(Ku(h,vt.r*Xr(f),vt.r*fr(f)),v,h,Hx)})};o(!0);let n=e.index.length;o(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new we(a.slice(0,n),1),far:new we(a.slice(n),1)}}var Ox=`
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
`;function em(e){let{geometry:t,near:o,far:n}=Wx(),r=new oo({side:ft,fog:!0});t.setIndex(o),t.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,i=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(p,d)=>{a.call(r,p,d),p.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),p.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+Ox+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>i()+"|line-pegs";let s=new Ae(t,r);return s.name="The line and its pegs",s.castShadow=!0,s.receiveShadow=!1,s.userData.keepPainted=!0,s.userData.lod={near:o,far:n,on:"near"},s}var li=.5,Gn=8;function Px(e,t,o){let[n,r,a]=t,i=Array.from({length:Math.ceil((o-r)/li)},()=>[]);for(let c=0;c<e.count;c++){let h=e.getY(c);if(h<=r||h>=o)continue;let f=e.getX(c),l=e.getZ(c);Math.hypot(f-n,l-a)<4&&i[Math.floor((h-r)/li)]?.push(f,l)}let s=[],p=n,d=a,v=1;return i.forEach((c,h)=>{for(let f=0;f<4;f++){let l=[];for(let E=0;E<c.length;E+=2)Math.hypot(c[E]-p,c[E+1]-d)<v*1.45+.08&&l.push(c[E],c[E+1]);if(l.length<16)return;let _=E=>{let g=l.filter((S,y)=>y%2===E).sort((S,y)=>S-y);return(g[Math.floor(g.length*.03)]+g[Math.floor(g.length*.97)])/2};p=_(0),d=_(1);let w=[];for(let E=0;E<l.length;E+=2)w.push(Math.hypot(l[E]-p,l[E+1]-d));v=w.sort((E,g)=>E-g)[w.length>>1]}s.push([p,r+(h+.5)*li,d,v])}),s}function tm(e,t,o){let n=Px(e,t,o);if(n.length<4)return null;let[r,a]=[n[0],n[n.length-1]];n.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),n.push([a[0],a[1]+li,a[2],a[3]*.8]);let i=[],s=[];return n.forEach(([p,d,v,c],h)=>{for(let f=0;f<Gn;f++){let l=f/Gn*Math.PI*2;if(i.push(p+c*Math.cos(l),d,v+c*Math.sin(l)),!h)continue;let _=(h-1)*Gn+f,w=(h-1)*Gn+(f+1)%Gn;s.push(_,_+Gn,w,w,_+Gn,w+Gn)}}),Cx("Trunk shade",i,s)}function om(e){let t=new Ve,{geometry:o}=e;t.setAttribute("position",o.attributes.position),t.setIndex(e.userData.lod.sun||e.userData.lod.far),t.boundingSphere=o.boundingSphere;let n=nm("Laundry shade",t);return n.userData.shadowDynamic=n.userData.dynamic=!0,n}function Cx(e,t,o){let n=new Ve;n.setAttribute("position",new ht(t,3)),n.setIndex(o);let r=nm(e,n);return r.userData.shadowStatic=!0,r}function nm(e,t){let o=new Ae(t,new oo({colorWrite:!1,depthWrite:!1,side:ft}));return o.name=e,o.castShadow=!0,o.layers.set(y1),o}function rm(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var am=`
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
`;var sm=`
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
`;var rt={x:7.56,r:.038,hopper:{top:3.985,h:.215,w:.27},foot:1.428},im=[rt.hopper.top-rt.hopper.h-.045,rt.hopper.top-rt.hopper.h-.045-1.83],mt=e=>e.toFixed(4),lm=`
  if(wallId==1.&&abs(along-${mt(rt.x)})<.40&&h<${mt(rt.hopper.top+.05)}){
    float dx=along-${mt(rt.x)}, ax=abs(dx), soft_=max(.004,1.2*fwidth(along));

    W*=1.-.22*(1.-smoothstep(${mt(rt.r)},${mt(rt.r+.05)},ax))*step(${mt(rt.foot)},h)*step(h,${mt(rt.hopper.top-rt.hopper.h)});

    float below=${mt(rt.hopper.top-rt.hopper.h)}-h, tongue=.15+.06*hwNoise(vec2(along*19.,1.3))-.06*below, run=step(0.,below)*(1.-smoothstep(.25+.85*hwNoise(vec2(along*11.,7.)),1.35,below));
    float wet=run*(1.-smoothstep(tongue-soft_,tongue+soft_,ax))*(.55+.45*hwNoise(vec2(along*31.,h*2.)));
    W*=mix(vec3(1.),vec3(.56,.55,.50),wet*.85); W*=mix(vec3(1.),vec3(.70,.52,.38),wet*(1.-smoothstep(.0,.05,ax))*.65);

${im.map((e,t)=>`    { float y_=${mt(e)}, dn=y_+.040-h;
${[-1,1].map(o=>`      { float sx=${mt(o*(rt.r+.03))}+.003*sin(h*31.), len=${mt(.28+.36*((t*2+(o+1)/2)*.37%1))}, w_=.004+.006*smoothstep(.0,.25,dn);
        W*=mix(vec3(1.),vec3(.55,.36,.24),.85*step(0.,dn)*(1.-smoothstep(.0,len,dn))*(1.-smoothstep(w_-soft_*.5,w_+soft_*.5,abs(dx-sx)))); }`).join(`
`)}
      float fan=step(0.,y_-h)*(1.-smoothstep(.0,.55,y_-h))*(1.-smoothstep(${mt(rt.r*.5)},${mt(rt.r+.02)},ax-.02*(y_-h)))*(.4+.6*hwNoise(vec2(along*40.,h*3.)));
      W*=mix(vec3(1.),vec3(.70,.60,.50),fan*.55); }`).join(`
`)}
  }
`,cm=`
      if(behind>.5&&abs(vPlasterLocal.x-${mt(rt.x)})<.40&&vPlasterLocal.z<${mt(rt.hopper.top+.05)}){
        float along=vPlasterLocal.x, h=vPlasterLocal.z, ax=abs(along-${mt(rt.x)}); vec3 rw_=vec3(1.); float sun_=smoothstep(.15,.6,light);
        vec3 rust_=mix(vec3(.62,.60,.78),vec3(.74,.54,.40),sun_), damp_=mix(vec3(.66,.69,.82),vec3(.70,.69,.58),sun_);
${im.map(e=>`        { float dn=${mt(e+.04)}-h;
          float bl=step(0.,dn)*(1.-smoothstep(.0,.40+.20*hwNoise(vec2(along*9.,${mt(e)})),dn))*(1.-smoothstep(${mt(rt.r+.008)},${mt(rt.r+.06)},ax-.03*dn+.012*(hwNoise(vec2(h*7.,along*13.))-.5)));
          rw_*=mix(vec3(1.),rust_,bl*.85);
          float tg=step(0.,dn)*(1.-smoothstep(.15,1.25+.4*hwNoise(vec2(along*5.,${mt(e*3)})),dn))*(1.-smoothstep(.006,.040+.018*smoothstep(.0,.8,dn),abs(ax-${mt(rt.r+.045)}-.01*sin(h*9.))))*(.55+.45*hwNoise(vec2(along*23.,h*4.)));
          rw_*=mix(vec3(1.),damp_,tg*.80); }`).join(`
`)}
        float below=${mt(rt.hopper.top-rt.hopper.h)}-h, tongue=.13+.05*hwNoise(vec2(along*19.,1.3))-.05*below;
        float run=smoothstep(-.01,.10+.06*hwNoise(vec2(along*17.,3.)),below)*(1.-smoothstep(.25+.70*hwNoise(vec2(along*11.,7.)),1.20,below))*(1.-smoothstep(tongue-.05,tongue+.03,ax+.03*(hwNoise(vec2(h*6.,along*9.))-.5)))*(.45+.55*hwNoise(vec2(along*31.,h*2.)));
        rw_*=mix(vec3(1.),damp_,run*.70);
        outgoingLight*=rw_;
      }
`;var gn=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,mr=16,Vt={rect:{value:Array.from({length:mr},()=>new ot(0,0,-1,-1))},no:{value:new Float32Array(mr)},span:{value:Array.from({length:4},()=>new Me(0,0))},kind:{value:new Float32Array(mr)},n:0},Ha=[];function fm(e,t=!1,o=-3.52,n=1.47){if(Vt.n>=mr)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,i={rect:null,wall:0,kind:t?1:0,no:Vt.n++};a<r?(i.rect=[e.min.x,e.min.y,e.max.x,e.max.y],i.wall=e.min.z>o?0:1):(i.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],i.wall=e.min.x<n?2:3),Ha.push(i),Ha.sort((s,p)=>s.wall-p.wall||s.no-p.no),Ha.forEach((s,p)=>{Vt.rect.value[p].fromArray(s.rect),Vt.kind.value[p]=s.kind,Vt.no.value[p]=s.no}),Vt.span.value.forEach((s,p)=>s.set(Ha.filter(d=>d.wall<p).length,Ha.filter(d=>d.wall<=p).length))}var um=`uniform vec4 uHwOpen[${mr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${mr}], uHwOpenKind[${mr}];
`,mm=`{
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
${lm}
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
}`,dm=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  washed_=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile); outgoingLight*=washed_;
  #endif
}`,pm=`{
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
}`,hm=`{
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
}`;var Wa={sun:{value:null},live:{value:0}},Fx="vec3(.765,0.,.644)",Yr=Ra.front,vm=.744,xt=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},xm={day:[-.86,-1.42],low:[1.15,-.52]},No={rafter:-6.91+(Bo[0].x[0]+Bo[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},t0=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${xt(Yr.x)},${xt(Yr.y+.457)}), tip=top+lean*${xt(Yr.z-vm)}, q=p-vec2(${xt(Yr.x)},${xt(Yr.y)})-lean*${xt(Yr.z-vm)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.2*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${xm.day.map(xt)}),vec2(${xm.low.map(xt)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${xt(No.lip)}?-1.:p.y-(${xt(No.tiles)}-${xt(No.lip)}*down)+.020*abs(sin((p.x-lean.x*${xt(No.lip)})*14.6));
  float t=(${xt(No.under)}-p.y)/down; if(t>past&&t<${xt(No.out)}+.02){ float x=(p.x-lean.x*t-${xt(No.rafter)})/${xt(No.bay)}; in_=max(in_,min(${xt(No.half)}-abs(fract(x+.5)-.5)*${xt(No.bay)},(${xt(No.out)}-t)*down)); }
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
  float in_=wall<1.5?p.y-(4.36-.34*down)+.020*abs(sin((p.x-lean.x*.34)*14.6)):p.y-(8.12-.812*abs(p.x-lean.x*.38-3.52)-.38*down)+.010*abs(sin(p.x*11.));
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
`;function Zr(e,t=.744,o="1.",n="vCastAt",r=!1){let a=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(s,p)=>{a.call(e,s,p),Object.assign(s.uniforms,{uCastSun:Wa.sun,uCastLive:Wa.live,uCastLow:Fn,uCastNone:Tt,...s.uniforms.uHwOpen?{}:{uHwOpen:Vt.rect,uHwOpenSpan:Vt.span,uHwOpenKind:Vt.kind}}),s.vertexShader=`varying vec3 vCastAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),s.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(s.fragmentShader)?"":gn)+t0+s.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${xt(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${Fx},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${o};
        if(sun_>.02) outgoingLight*=castTone(castShade(${n}.xy,${n}.z-${xt(t)},px_,uCastLow)*sun_,${n}.y); }${r?`

        float wl_=abs(way_.x)>.7?(vCastAt.x<1.47?2.:3.):(vCastAt.z<-3.52&&abs(way_.z)>.7?1.:0.);
        if(wl_>.5){ vec3 nn_=wl_<1.5?vec3(0.,0.,-1.):vec3(wl_>2.5?1.:-1.,0.,0.), aa_=wl_<1.5?vec3(1.,0.,0.):vec3(0.,0.,-1.); float ff_=wl_<1.5?7.782:(wl_>2.5?7.916:4.984);
          vec3 s_=normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive)), sl_=vec3(.6436*s_.x-.7654*s_.z,s_.y,.7654*s_.x+.6436*s_.z); float so_=dot(sl_,nn_), d_=ff_-dot(vCastAt,nn_);
          if(so_>.05&&d_>.02&&d_<.40){ vec2 q_=vec2(dot(vCastAt,aa_),vCastAt.y)+vec2(dot(sl_,aa_),sl_.y)*d_/so_, here_=vec2(dot(vCastAt,aa_),vCastAt.y); vec2 own_=uHwOpenSpan[int(wl_+.5)]; float in_=-1.;
            for(int i=int(own_.x+.5);i<int(own_.y+.5);i++){ vec4 r=uHwOpen[i]; vec2 off=abs(here_-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>.05) continue; in_=max(max(r.x-q_.x,q_.x-r.z),max(r.y-q_.y,q_.y-r.w)); }
            float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), soft_=max(.0022,.62*px_)+.030*smoothstep(.02,.10,d_);
            outgoingLight*=castTone(smoothstep(-soft_,soft_,in_)*.58*smoothstep(.05,.25,so_)*(1.-uCastNone)*${o},vCastAt.y); } }`:""} }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>i()+(r?"-cast-sides":"-cast"),e}var Bt=`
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
`;var Vn={tile:{value:null},on:{value:0},dusk:Tt,hour:Ir,day:Ps},Ix=`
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
`;async function ym(e,t){let o=Aa(e,Ix,t,"bark");await e.compileAsync(o.scene,o.camera),Vn.tile.value=o.paint(!0,t<1024?2:8).texture,Vn.on.value=1}var Qr={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Jr=e=>e.toFixed(2),wm=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Jr(Qr.wide[0])}, ${Jr(Qr.wide[1])}, smoothstep(${Jr(Qr.from[0])}, ${Jr(Qr.from[1])}, meets));
  return smoothstep(${Qr.behind.map(Jr)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${Qr.to.map(Jr)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,bm=`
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
`,o0={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},gm={far:[.4,.34,.42],near:[.66,.5,.57]},Jo=e=>e.toFixed(3),yn=e=>`vec3(${e.map(t=>t.toFixed(3))})`,ea=e=>`mix(${yn(o0.dusk[e])}, ${yn(o0.night[e])}, night)`,ta={toward:2.92,half:.8,near:3.22},_m=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${Jo(ta.toward)}) > ${Jo(ta.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${Jo(ta.near)}, ${Jo(ta.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${o0.side.map(Jo)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${ea("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${ea("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${ea("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${Jo(Math.cos(ta.toward))}, ${Jo(Math.sin(ta.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${yn(gm.far)}, ${yn(gm.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float ro = max(smoothstep(.46, .95, r) * (1. - smoothstep(1.5, 2.5, p.y)), own), turn_ = .21 * (1. - night), over = abs(mix(dot(vec3(R.x, 0., R.y), look), dot(n, look), ro)), skin_ = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), ro);
  float in_ = max(max(mix(.30, .11, ro) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, ro) * over * one / max(fwidth(over), 1e-5)), .11 * (1. - sqrt(max(0., 1. - skin_ * skin_))) + .5 * step(.55, skin_)), dab = mossNoise(vec3(q.x * 1.5, q.y * 2.6, q.z * 1.5) + 77.) + .10 * (s.g - .5) + .08 * (s.r - .5);
  float wide = mix(.042, .030, ro) * smoothstep(.28, .74, dab) * (.7 + .6 * s.g) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - .45 * smoothstep(.15, .45, s.b));
  c = mix(c, ${ea("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= .66 * (1. - night);
  barkEdge = mix(${ea("quiet")}, ${ea("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,Un={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},Sm=`
float barkLowSun() { return smoothstep(${Un.from.map(Jo)}, uBarkHour) * (1. - smoothstep(${Un.to.map(Jo)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${Un.side.map(Jo)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), shut = 1. - smoothstep(-.05, .05, seen - .5 + .34 * (long_ - .5) + .30 * (s.r - .5) + .12 * (s.g - .5)), dark = max(shut, 1. - smoothstep(.42 - w, .42 + w, lie)), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${yn(Un.middle)}, ${yn(Un.gold)}, lit), ${yn(Un.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * s.a > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${yn(Un.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${yn(Un.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;var Oa={tile:{value:null},on:{value:0}},qx=`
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
`,Gx=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Em(e,t){let o=Aa(e,qx,t,"coat-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),r=Aa(e,Gx,t,"trowel",n.texture);await e.compileAsync(r.scene,r.camera),Oa.tile.value=r.paint().texture,n.dispose(),Oa.on.value=1}function Mm(e,t,o=0){let n=new Int32Array(t*t),r=n.length,a=0,i=0,s=0;for(;s<r;){for(;i<24;)a|=(e[o++]|0)<<24-i,i+=8;let p=a>>>28,d=s+16<r?s+16:r;for(a<<=4,i-=4;s<d;s++){let v=0,c;for(;i<24;)a|=(e[o++]|0)<<24-i,i+=8;for(;(c=Math.clz32(~a))>=i;)for(v+=i,a=i=0;i<24;)a|=(e[o++]|0)<<24-i,i+=8;for(v+=c,a=a<<c<<1,i-=c+1;i<24;)a|=(e[o++]|0)<<24-i,i+=8;let h=p?v<<p|a>>>32-p:v;a<<=p,i-=p;let f=s%t;n[s]=(h&1?-(h+1>>1):h>>1)+(s<t?f?n[s-1]:0:f?n[s-1]+n[s-t]-n[s-t-1]:n[s-t])}}return n}function km(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),n=new Uint8Array(e,4+t),r=Mm(n,o.island.N),a=Mm(n,o.ground.N,o.island.bytes),i=({N:s,x0:p,z0:d,cw:v,ch:c},h)=>{let f=new Float32Array(r.length);for(let l=0;l<f.length;l++)f[l]=(r[l]+(h?h[l]:0))/o.scale;return{N:s,x0:p,z0:d,cw:v,ch:c,h:f}};return{island:i(o.island),ground:i(o.ground,a),profile:o.profile}}function zm(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!Ux(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function Ux(e,t){return t.every((o,n)=>{let r=t[(n+1)%t.length];return(r[0]-o[0])*(e[1]-o[1])-(r[1]-o[1])*(e[0]-o[0])>=-1e-7})}var Lm=`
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
`;var Am=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function Tm(e){let t=new Uint8Array(e),o=new DataView(e),n=A=>o.getUint32(A,!0),r=n(48),a=n(64);if(n(12)||n(44)!==1||t[r+12]!==163||o.getUint16(r+10,!0)!==40||n(32)>1||n(36)!==1)throw new Error("not an opaque ETC1S picture");let i=n(20),s=n(24),p=n(40),d=0,v=0,c=0,h=0,f=(A,D)=>{d=A,v=A+D,c=h=0},l=A=>{for(;h<A;)c|=(d<v?t[d++]:0)<<h,h+=8;let D=c&(1<<A)-1;return c>>>=A,h-=A,D},_=A=>{for(;h<16;)c|=(d<v?t[d++]:0)<<h,h+=8;let D=A.of[c&A.mask],B=D>>>16;return c>>>=B,h-=B,D&65535},w=A=>{let D=0,B=0,P;do P=l(A+1),D|=(P&(1<<A)-1)<<B,B+=A;while(P>>A);return D},E=A=>{let D=Math.max(1,...A),B=new Uint32Array(1<<D),P=new Uint32Array(18),O=new Uint32Array(18);for(let W of A)W&&P[W]++;for(let W=1;W<17;W++)O[W+1]=O[W]+P[W]<<1;return A.forEach((W,C)=>{if(!W)return;let q=O[W]++,$=0;for(let V=0;V<W;V++)$=$<<1|q&1,q>>=1;for(;$<B.length;$+=1<<W)B[$]=W<<16|C}),{of:B,mask:B.length-1}},g=()=>{let A=l(14);if(!A)return null;let D=new Array(21).fill(0),B=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],P=l(5);for(let C=0;C<P;C++)D[B[C]]=l(3);let O=E(D),W=new Array(A).fill(0);for(let C=0;C<A;){let q=_(O);if(q<17)W[C++]=q;else if(q===17)C+=l(3)+3;else if(q===18)C+=l(7)+11;else{let $=q===19?l(2)+3:l(7)+7,V=W[C-1];for(;$-- >0;)W[C++]=V}}return E(W)},S=o.getUint16(a,!0),y=o.getUint16(a+2,!0),m=[n(a+4),n(a+8),n(a+12)],x=a+20+20*p,M=new Uint32Array(S),b=new Uint32Array(y);f(x,m[0]);{let A=[g(),g(),g()],D=g(),B=l(1),P=[16,16,16],O=0;for(let W=0;W<S;W++){O=O+_(D)&7;for(let C=0;C<(B?1:3);C++)P[C]=P[C]+_(A[P[C]<=9?0:P[C]<=21?1:2])&31;B&&(P[1]=P[2]=P[0]),M[W]=(P[0]<<3|P[1]<<11|P[2]<<19|(O<<5|O<<2|3)<<24)>>>0}}f(x+m[0],m[1]);{if(l(2))throw new Error("a shared palette");let A=l(1),D=A?null:g(),B=[0,0,0,0],P=[3,2,0,1];for(let O=0;O<y;O++){let W=0;for(let C=0;C<4;C++){let q=B[C]=A||!O?l(8):_(D)^B[C];for(let $=0;$<4;$++){let V=P[q>>2*$&3],H=4*$+C,N=H&7,I=H>>3;W|=(V&1)<<8*(3-I)+N|V>>1<<8*(1-I)+N}}b[O]=W>>>0}}f(x+m[0]+m[1],m[2]);let k=g(),z=g(),u=g(),L=g(),T=l(13),R=[];for(let A=0;A<p;A++){let D=Math.max(1,i>>A),B=Math.max(1,s>>A),P=D+3>>2,O=B+3>>2,W=new Uint32Array(2*P*O),C=new Uint32Array(T),q=a+20+20*A,$=T>>1,V=0,H=0,N=0,I=0,Z=0,ne=new Uint16Array(P),J=new Uint8Array(P+1);f(n(80+24*A)+n(q+4),n(q+8));for(let re=0,X=0;re<O;re++){let te=0;for(let ce=0;ce<P;ce++){ce&1||(re&1?H=J[ce]:(I?(I--,H=N):(H=_(k),H===256?(I=w(4)+2,H=N):N=H),J[ce]=H>>4));let Q=H&3,oe=ne[ce];H>>=2,Q===1?Z=oe:Q===2?Z=te:Q===3&&(Z+=_(z),Z>=S&&(Z-=S)),te=oe,ne[ce]=Z;let ee;if(V)V--,ee=y;else if(ee=_(u),ee===y+T){let Y=_(L);V=(Y===63?w(7):Y)+2,ee=y}if(ee>=y){let Y=ee-y;ee=C[Y],Y&&(C[Y]=C[Y>>1],C[Y>>1]=ee)}else C[$++]=ee,$===T&&($=T>>1);W[X++]=M[Z],W[X++]=b[ee]}}R.push({data:new Uint8Array(W.buffer),width:D,height:B})}return{width:i,height:s,levels:R,srgb:t[r+13]===1&&t[r+14]===2}}var ci=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(o=>o(Tm(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${Tm.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:o})=>{let[n,r]=this.#o.shift();o.wrong?r(new Error(o.wrong)):n(o)},this.#e.onerror=o=>{for(let[,n]of this.#o.splice(0))n(new Error(o.message||"the pictures' worker stopped"))}),new Promise((o,n)=>{this.#o.push([o,n]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:o,height:n,levels:r,srgb:a}=await this.#r(t),i=new Gf(r,o,n,Af,Yo);return i.minFilter=r.length>1?Hr:eo,i.magFilter=eo,i.generateMipmaps=!1,i.needsUpdate=!0,i.colorSpace=a?zo:Rf,i}load(t,o,n,r){fetch(t).then(a=>{if(!a.ok)throw new Error(t+" "+a.status);return a.arrayBuffer()}).then(a=>this._createTexture(a)).then(a=>o?.(a)).catch(a=>r?.(a))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var Vx="6a7fc1c8",Pa=null;function Rm(e="./life/",t=Vx){return Pa||(typeof document>"u"?Pa=Promise.resolve(null):(Pa=(async()=>{let{MeshoptDecoder:o}=await Ne(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the small life's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Ne(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the small life's reader")).MeshoptDecoder,r=await Ne(()=>fetch(e+"small.bin?v="+t).then(a=>{if(!a.ok)throw new Error("small.bin "+a.status);return a.arrayBuffer()}),"the small life");return await n.ready,Pr(n,r)})().catch(o=>(console.warn("the small life stays as it was drawn:",o),null)),Pa))}var{sin:bo,cos:bn,PI:wn,min:ho,max:po,hypot:n0,abs:r0,sqrt:$x}=Math,ui=2*wn,fi=(e,t,o)=>e+(t-e)*o,jx=.4,Kx=.02,Xx=1.15,Yx=new Le;var _n=7,Dm=[.9,1.02,1.08,1.04,.92,.66],a0=.088,Bm={full:[0,3,1,4,0,2,5,_n,_n],light:[0,3,1,4,2,_n,_n]},Zx=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Qx=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Jx=(e,t)=>{let o=e.length-1,n=ho(o-1e-6,po(0,t*o)),r=Math.floor(n),a=n-r,i=s=>e[po(0,ho(o,s))];return[0,1].map(s=>{let p=i(r-1)[s],d=i(r)[s],v=i(r+1)[s],c=i(r+2)[s];return .5*(2*d+(v-p)*a+(2*p-5*d+4*v-c)*a*a+(3*d-p-3*v+c)*a*a*a)})};function Nm(e,t,o){let n=Jx(t?Qx:Zx,o),r=(s,p)=>po(0,1-r0(o-s)/p),a=po(0,ho(1,(n[0]-.35)/.3)),i=1;return e===1&&(i+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(i+=a*(t?-.024*bn(o*ui*12)+(e===2?0:.1*r(.5,.06)):-.018*bn(o*ui*12)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(i-=t?.05:.03*r(.4,.2)),[n[0]*i,n[1]*i]}var Ca={fly:[.0022,.003],dragon:[.0034,.0078]},s0=4;function Hm(e,t=null){let o={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[],ghost:[]},r=(d,v,c,h,f)=>(d.pos.push(...v),d.nor.push(...c),d.part.push(...h),d.ink.push(...f),d.pos.length/3-1),a=(d,v,c,h,f,l=1)=>{let{pos:_,made:w,index:E}=v,g=_.length/3,S=new Float32Array(g*3),y=d.pos.length/3,m=x=>[_[x*3],_[x*3+1],_[x*3+2]];for(let x=0;x<E.length;x+=3){let[M,b,k]=[0,1,2].map(D=>E[x+D]),z=m(M),u=m(b),L=m(k),T=[0,1,2].map(D=>u[D]-z[D]),R=[0,1,2].map(D=>L[D]-z[D]),A=[T[1]*R[2]-T[2]*R[1],T[2]*R[0]-T[0]*R[2],T[0]*R[1]-T[1]*R[0]];for(let D of[M,b,k])for(let B=0;B<3;B++)S[D*3+B]+=A[B]}for(let x=0;x<g;x++){let[M,b,k]=[0,1,2].map(A=>S[x*3+A]*l),z=n0(M,b,k)||1,[u,L]=f(w[x*3],w[x*3+1],w[x*3+2]),[T,R]=c(m(x),[M/z,b/z,k/z]);r(d,T,R,h(u,w[x*3],w[x*3+1]),L)}for(let x of E)d.index.push(y+x)},i=({pos:d,index:v})=>{let c=0;for(let h=0;h<v.length;h+=3){let[f,l,_]=[0,1,2].map(w=>v[h+w]*3);c+=(d[l+2]-d[f+2])*(d[_]-d[f])-(d[l]-d[f])*(d[_+2]-d[f+2])}return c<0?-1:1};e.forEach((d,v)=>{let c=(l,_,w=0)=>l.forEach(([E,g,S,y,m],x)=>{let M=l[po(0,x-1)],b=l[ho(l.length-1,x+1)],k=-(b[1]-M[1])/(r0(b[0]-M[0])+1e-6);for(let z=0;z<_;z++){let u=z/_*ui,L=n0(1,k),T=r(o,[g*bn(u),y+S*bo(u),E],[bn(u)/L,bo(u)/L,k/L],[v,0,w,d],w?[m,bo(u),bn(u)]:m);if(x){let R=T-_,A=T-z+(z+1)%_;o.index.push(R,A-_,T,A-_,A,T)}}}),h=([l,_,w],[E,g,S],y,m,x,M=0)=>{let b=o.pos.length/3;for(let k=0;k<=m;k++)for(let z=0;z<y;z++){let u=wn*k/m,L=z/y*ui,T=[bo(u)*bn(L),bn(u),bo(u)*bo(L)];if(r(o,[l+E*T[0],_+g*T[1],w+S*T[2]],[T[0]/E,T[1]/g,T[2]/S].map((R,A,D)=>R/n0(...D)),[v,0,M,d],x),k){let R=b+k*y+z,A=b+k*y+(z+1)%y;k>1&&o.index.push(R-y,A-y,R),k<m&&o.index.push(A-y,A,R)}}},f=(l,_,w)=>l.forEach((E,g)=>{let S=_*(1-.45*g/(l.length-1)),y=r(o,[E[0]-S,E[1],E[2]],[0,1,0],[v,0,0,d],w);r(o,[E[0]+S,E[1]+S,E[2]],[0,1,0],[v,0,0,d],w),g&&o.index.push(y-2,y-1,y,y-1,y+1,y)});if(d<6){let l=a0*Dm[d],_=[[.42,.4,.34],[.34,.32,.12],[.075,.05,.038],[.19,.07,.03],[.26,.13,.045],[.21,.24,.4]][d],w=_.map((m,x)=>m*.3+[.01,.008,.008][x]),E=_.map((m,x)=>m*.62+[.02,.014,.008][x]),g=Dm[d],S=m=>m.map(x=>x*g),y=[[-.0282,4e-4,4e-4,4e-4,w],[-.0274,.0022,.0021,5e-4,w],[-.025,.0029,.0028,6e-4,_],[-.0226,.0024,.0024,6e-4,w],[-.0206,.0036,.0037,8e-4,_],[-.0165,.0055,.0058,.001,_],[-.011,.0062,.0065,.001,_],[-.0055,.0055,.0056,6e-4,_],[-.0016,.0037,.0037,2e-4,w]];for(let m=0;m<6;m++){let x=.0012+m*.0052,M=[.0039,.0043,.0043,.0039,.0031,.0018][m],b=-42e-5*m*(1+.12*m);y.push([x,M*.9,M*.88,b,w],[x+.0024,M,M,b-1e-4,E])}if(y.push([.0318,3e-4,3e-4,-.0046,w]),t){let m=[.1,.075,.055],x=[.03,.022,.018];a(o,t[d>=2&&d<=4?"fly4":"fly6"],(M,b)=>[S(M),b],M=>[v,0,M,d],(M,b,k)=>k<.5?[0,_]:k<2.5?[0,w.map((z,u)=>fi(z,E[u],ho(1,po(0,k-1))))]:k<3.5?[1,x]:[0,k>5.5?m.map(z=>z*.7):m])}else c(y.map(([m,x,M,b,k])=>[m*g,x*g,M*g,b*g,k]),7);for(let m of[-1,1]){if(t)break;h(S([m*.0023,.0011,-.0262]),S([.0013,.0017,.0017]),6,4,[.03,.022,.018],1),f([[m*.001,.0024,-.0268],[m*.0052,.0062,-.035],[m*.0092,.0088,-.0425],[m*.0118,.0096,-.048]].map(S),62e-5*g,[.1,.075,.055]),h(S([m*.0122,.0097,-.0492]),S([.001,.001,.0024]),5,3,[.16,.1,.05]);for(let x of[-.017,-.011,-.006])f([[m*.003,-.003,x],[m*.0088,-.0052,x-.002],[m*.0108,-.0138,x]].map(S),6e-4*g,[.1,.075,.055])}for(let m=0;m<28;m++){let x=-.5+m*.618%1*(wn+1),M=-.0215+.0185*(m*.382%1),b=.0052+.001*bo((M+.0215)/.0185*wn),k=[bn(x),bo(x),0],z=[k[0]*b*.92,.001+k[1]*b*.95,M],u=.0013+4e-4*(m%3),L=_.map(R=>R*(.75+.16*(m%5))),T=[[-k[1]*u,k[0]*u,0],[k[1]*u,-k[0]*u,0],[k[0]*.0016,k[1]*.0016,.0046]].map(R=>r(o,S(z.map((A,D)=>A+R[D])),k,[v,0,0,d],L));o.index.push(...T)}{let m=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,M])=>(n.ghost.push(0),r(n,[x*.088*g-.006,-.005,M*.072*g+.012],[0,1,0],[v,0,0,d],[x,M,0])));n.index.push(m[0],m[2],m[1],m[1],m[2],m[3])}for(let m of[-1,1])for(let x of[1,0]){if(t){let P=t[`wing${d}${x}`],[O,W]=Ca.fly,C=(x?-.0052:-.0105)*g;a(o,P,([q,$,V],[H,N,I])=>[[m*(O+q*l),W+$*l,C+V*l],[m*H,N,I]],(q,$,V)=>[v,m*(1+x),V,d],(q,$)=>[0,[...Nm(d,x,q).map(V=>V*$),q]],i(P));continue}let M=12,b=3,k=(x?-.0052:-.0105)*g,[z,u]=Ca.fly,L=[v,m*(1+x)],T=(P,O,W)=>{let C=O/W,[q,$]=Nm(d,x,C).map(H=>H*P),V=.06*bo(ho(1,q)*wn)*(1-.4*x)+(x?-.008:.01);return r(o,[m*(z+q*l),u+V*l,k-$*l],[-m*.18*bn(ho(1,q)*wn),1,0],[...L,P,d],[q,$,C])},R=r(o,[m*z,u,k],[0,1,0],[...L,0,d],[0,0,0]),A=Array.from({length:M+1},(P,O)=>T(.4,O,M)),D=Array.from({length:M+1},(P,O)=>T(.74,O,M)),B=Array.from({length:M*b+1},(P,O)=>T(1,O,M*b));for(let P=0;P<M;P++){o.index.push(R,A[P],A[P+1],A[P],D[P],A[P+1],A[P+1],D[P],D[P+1]);for(let O=0;O<b;O++)o.index.push(O<2?D[P]:D[P+1],B[P*b+O],B[P*b+O+1]);o.index.push(D[P],B[P*b+2],D[P+1])}}}else{let l=[.03,.04,.026],_=[.3,.42,.08];if(t)a(o,t.dragon,(w,E)=>[w,E],(w,E,g)=>[v,0,w,d],(w,E,g)=>g<.5?[0,_]:g<1.5?[1,[.045,.2,.165]]:g<2.5?[2,[w,E,0]]:g<3.5?[3,[w,E,0]]:[0,l]);else{for(let x of[-1,1])h([x*.0034,.0012,-.0292],[.004,.0044,.0043],10,7,[.045,.2,.165],1);h([0,-.0016,-.0318],[.003,.003,.0026],7,5,_),h([0,.0036,-.0316],[.0013,.0011,.0012],5,3,_),c([[-.0252,.0016,.0016,0,0],[-.024,.0028,.003,0,.04],[-.0215,.005,.0058,-4e-4,.15],[-.017,.0064,.0078,2e-4,.35],[-.011,.0067,.0082,.001,.6],[-.0055,.0056,.0066,.0012,.82],[-.0018,.0036,.004,.001,.97],[-4e-4,.0028,.0028,8e-4,1]],12,3);let w=[.0034,.004,.0027,.0025,.0026,.0028,.0031,.0032,.0029,.0022],E=[.6,.9,1.2,1.2,1.2,1.15,1.05,.8,.7,.55],g=E.reduce((x,M)=>x+M,0),S=[],y=-8e-4,m=x=>{let M=x/.08;return 8e-4+.003*bo(M*wn*.8)-.0062*M*M};w.forEach((x,M)=>{let b=.08*E[M]/g,k=w[M+1]??.0016;for(let[z,u]of[[0,.84],[.12,1],[.9,1.02]]){let L=y+b*z,T=fi(x,k,po(0,z-.1)/.9)*u;S.push([L,T,T*.92,m(L),M+ho(.999,z)])}y+=b}),S.push([y,9e-4,9e-4,m(y),9.999]),c(S,8,2);for(let x of[-1,1]){f([[x*8e-4,m(y)+2e-4,y-6e-4],[x*.0022,m(y)+4e-4,y+.004],[x*.0019,m(y),y+.0078]],.001,l);for(let[M,b]of[-.0225,-.0195,-.0165].entries())f([[x*.003,-.0048,b],[x*.0062,-.0092,b-.003],[x*.0026,-.012,b-.007+.001*M]],45e-5,l)}}for(let w=0;w<s0;w++)for(let E of[-1,1])for(let g of[1,0])s(v,E,g,.066,d,w)}});function s(d,v,c,h,f,l){let[w,E]=Ca.dragon,g=c?-.0068:-.0142,S=m=>{let x=$x(po(0,1-po(0,(m-.8)/.2)**2)),M=(.0022+.0016*bo(m*wn)-6e-4*po(0,1-r0(m-.47)/.05))*x,b=(c?fi(.006,.0165,ho(1,m/.16)**.7)*(1-.34*po(0,m-.22)/.78):fi(.003,.0122,ho(1,m/.34)**.8)*(1-.1*po(0,m-.5)/.5))*x;return[M,-b]},y=-1;for(let m=0;m<=10;m++){let x=1-(1-m/10)**1.35,M=(c?.05:-.075)*h*x,[b,k]=S(x),z=[b,k*.45,k].map((u,L)=>{let T=r(n,[v*(w+x*h),E+.03*h*bo(x*wn)-(L===1?5e-4:0),g+M-u],[L===0?.1:0,1,L===0?-.25:.12],[d,v*(1+c),x,f],[x*h,u,L===0?0:(b-u)/(b-k)]);return n.ghost.push(l),T});y>=0&&n.index.push(y,y+1,z[0],y+1,z[1],z[0],y+1,y+2,z[1],y+2,z[2],z[1]),y=z[0]}}let p=d=>{let v=new Ve;for(let[c,h,f]of[["position",3,d.pos],["normal",3,d.nor],["part",4,d.part],["ink",3,d.ink],...d.ghost?[["ghost",1,d.ghost]]:[]])v.setAttribute(c,new ht(f,h));return v.setIndex(d.index),v.boundingSphere=new Lo(new j,1e4),v};return{solid:p(o),clear:p(n)}}var Wm=e=>e.map(t=>t.toFixed(4)).join(", "),e3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform vec3 flyGive[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow;
#ifdef GHOSTS
attribute float ghost;
#endif
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 give = flyGive[k]; vec3 p = position, n = normal; vPart = part; vInk = ink; vShow = vec2(1., 0.);
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up, more = 0., swing = 0.; vec2 hinge = part.w > 5.5 ? vec2(${Wm(Ca.dragon)}) : vec2(${Wm(Ca.fly)});
    float x = abs(p.x) - hinge.x, y = p.y - hinge.y, r = x / ${(a0*1).toFixed(3)};
    #ifdef GHOSTS

      float q = ghost / ${(s0-1).toFixed(1)} * 3.14159; up = mix(.05 - .10 * hind, .13 + (.60 - .10 * hind) * cos(q) + .055 * sin(flyClock * 23. + ghost * 1.7 + hind * 2.2 + part.x), h.z); swing = .42 * (up - .13) * h.z; vShow = vec2(mix(step(ghost, .5), .30 + .34 * abs(cos(q)), h.z), h.z); more = .10 * sin(up * 2.) * h.z;
    #else

      up = h.z * (1. - .10 * hind) + give.x * .30 * hind; more = give.x * (.62 * r + .95 * clamp(p.z / ${a0.toFixed(3)} + .10, -.25, .7) * smoothstep(.05, .5, r)); swing = .10 * give.x;
    #endif
    float mean = up + .5 * more, t = sin(mean), u = cos(mean), tn = sin(up + more), un = cos(up + more), nx = n.x * side; p = vec3(side * (hinge.x + x * u - y * t), hinge.y + x * t + y * u, p.z + x * swing); n = vec3(side * (nx * un - n.y * tn), nx * tn + n.y * un, n.z);
  }
  #ifdef GHOSTS
  else if (part.w < 5.5) { vShow = vec2(give.z, 2.); h.w *= step(.01, give.z); }
  #endif
  else if (part.z > 1.5 && part.z < 2.5) { float z = max(0., p.z); p.y += give.y * z * z * 5.; n.z -= give.y * z * 10. * n.y; }
  vOwn = p; p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); if (vShow.y > 1.5) e.xyz *= 1. - .005 / length(e.xyz); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Om=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), through = thin * smoothstep(.02, .30, -d), lit = smoothstep(-.02, .13, d), high = smoothstep(.70, .80, d); vec3 c = mix(vec3(.44, .47, .69), vec3(1.18, 1.05, .86), lit); c = mix(c, vec3(1.30, 1.20, 1.02), high * .8); return mix(c, vec3(1.22, 1.00, .66), .80 * through) * (.90 + .10 * n.y); }`,t3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,o3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${Om}
${t3}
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
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),n3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt, vOwn; varying vec2 vShow; ${Om}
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
}`;function Pm({scene:e,phone:t=!1}){let o=t?Bm.light:Bm.full,n=o.length,r=Array.from({length:n},()=>new ot),a=Array.from({length:n},()=>new ot),i=Array.from({length:n},()=>new j),s=new Float64Array(n).fill(-9),p={value:0},d={value:1},{solid:v,clear:c}=Hm(o),h={flyAt:{value:r},flyHow:{value:a},flyGive:{value:i},flyClock:p,flyAll:d},f=(b,k,z)=>{let u=new Ae(b,new Et({uniforms:h,vertexShader:e3(n),fragmentShader:k,side:ft,fog:!1,...z}));return u.frustumCulled=!1,u.visible=!1,u.matrixAutoUpdate=!1,e.add(u),u},l=f(v,o3,{}),_=f(c,n3,{transparent:!0,depthWrite:!1,defines:{GHOSTS:s0}}),w=Rm().then(b=>{if(!b)return;let k=Hm(o,b);for(let[z,u]of[[l,k.solid],[_,k.clear]])z.geometry.dispose(),z.geometry=u}),E=b=>o.flatMap((k,z)=>(b==="butterfly"?k<6:k===b)?[z]:[]);function g(b,k,z,u,L,T,R,A,D=1,B=0){let P=p.value-s[b],O=a[b],W=i[b];if(s[b]=p.value,P>.12||P<0||!(O.w>0))W.x=W.y=0;else if(P>0){let C=ho(1,P*42),q=($,V)=>po(-V,ho(V,$));o[b]<6&&(W.x+=(q((O.z-A)/P*.026,.46)-W.x)*C),W.y+=(q((O.y-R)/P*.1,.4)-W.y)*ho(1,P*14)}W.z=B,r[b].set(k,z,u,L),a[b].set(T,R,A,D)}let S=new Le,y=new Ut,m=new Lo,x=b=>(m.radius=jx,m.center.set(b.x,b.y,b.z),y.intersectsSphere(m)?!0:(m.center.y=2*Kx-b.y,y.intersectsSphere(m)));function M(b){let k=!1,z=!1;if(d.value>0){b.updateWorldMatrix(!0,!1);let u=S.copy(b.projectionMatrix).elements;for(let L of[0,5,8,9])u[L]/=Xx;y.setFromProjectionMatrix(S.multiply(Yx.copy(b.matrixWorld).invert()));for(let L=0;L<n&&!(k&&z);L++)a[L].w>0&&!(k&&o[L]<_n&&!(i[L].z>.01))&&x(r[L])&&(k=!0,z||=o[L]===_n||i[L].z>.01)}l.visible=k,_.visible=z}return{mesh:l,wings:_,ready:w,roll:o,of:E,pose:g,at:r,how:a,give:i,clock:p,all:d,held:!1,away:b=>{a[b].w=0},look:M,show(){let b=d.value>0;l.visible=b&&a.some(k=>k.w>0),_.visible=b&&o.some((k,z)=>(k===_n||i[z].z>.01)&&a[z].w>0)}}}var{sin:no,cos:Sn,PI:l0,min:r3,max:Im,abs:c0,hypot:Cm,sqrt:qm}=Math,$n=2*l0,a3=(e,t,o)=>e+(t-e)*o,mi=[36,52],Ho=.02,f0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],s3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],i3=(e,t)=>{let o=e-nt.centre[0],n=t-nt.centre[1];return c0(o*nt.axis[0]+n*nt.axis[1])<5.5&&c0(n*nt.axis[0]-o*nt.axis[1])<2.4},Fm=[-.72,-.17];function Gm(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[];for(let r of f0){let a=[];for(let i=0;i<9e3&&a.length<r.pads;i++){let s=o()*$n,p=r.r*qm(o()),d=r.at[0]+Sn(s)*p*1.25,v=r.at[1]+no(s)*p,c=o()*$n,h=o(),f=e(d,v);if(f==null||f<Fm[0]||f>Fm[1]||s3.some(([_,w,E])=>Cm(d-_,v-w)<E)||i3(d,v))continue;let l=.085+.085*h**1.3;a.some(_=>Cm(_[0]-d,_[2]-v)<.98*(_[3]+l))||a.push([d,f,v,l,c,h])}n.push(...a)}return{pads:n}}function Um(e,{level:t,time:o},n=!1){let r=Gm(e).pads,a=[],i=[],s=[],p=[],d=n?16:22,v=(_,w,E)=>(a.push(..._),i.push(w[0],w[1]),s.push(...E),a.length/3-1);for(let[_,,w,E,g,S]of r){let y=S>.82?.02:.004,m=[0,.5,.86,1],x=a.length/3;m.forEach((M,b)=>{for(let k=0;k<=d;k++){let z=g+.2+($n-.4)*k/d,u=1+.03*no(z*5+S*30)+.02*no(z*9),L=E*M*(b?u:0),T=b?1:0;v([_+Sn(z)*L*T,Ho+.007+y*M**4*(1+.5*no(z*3+S*9))+.0025*M*M*no(z*4+S*20),w+no(z)*L*T],[_,w],[S*.9,(z-g)/$n,M])}});{let M=a.length/3,b=Im(4,Math.round($n*E/.23));for(let k=0;k<=d;k++)for(let z of[0,1]){let u=g+$n*k/d,L=E*1.03+.075*z;v([_+Sn(u)*L,Ho+.012,w+no(u)*L],[_,w],[4+S*.9,k/d*b,z])}for(let k=0;k<d;k++){let z=M+k*2;p.push(z,z+2,z+1,z+1,z+2,z+3)}}for(let M=0;M<m.length-1;M++)for(let b=0;b<d;b++){let k=x+M*(d+1)+b;M&&p.push(k,k+1,k+d+1),p.push(k+1,k+d+2,k+d+1)}}let c=r.filter((_,w)=>w%4===1&&_[5]<.8);c.forEach(([_,,w,E,g,S],y)=>{let m=g+3,x=_+Sn(m)*E*1.05,M=w+no(m)*E*1.05,b=.07+.02*(S*7.3%1),k=y%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([u,L,T,R,A],D)=>{for(let B=0;B<u;B++){let P=g+(B+D*.37)/u*$n,O=b*L,W=a3(1.35,T,k),C=Sn(P),q=no(P),$=a.length/3;for(let V=0;V<=3;V++)for(let H=-1;H<=1;H++){let N=V/3,I=R/.024*.3*b*no(l0*r3(1,.12+N*.8))**.8*(V===3?.1:1)*H,Z=O*no(W)*N+O*.22*N*N-O*.16*(1-c0(H))*no(l0*N);v([x+C*(O*Sn(W)*N+.006)-q*I,Ho+.012+.004*D+Z,M+q*(O*Sn(W)*N+.006)+C*I],[_,w],[A+S*.9,H,N])}for(let V=0;V<3;V++)for(let H=0;H<2;H++){let N=$+V*3+H;p.push(N,N+1,N+3,N+1,N+4,N+3)}}}),k===1)for(let u=0;u<14;u++){let L=u*2.4,T=.004+.016*qm(u/14),R=Sn(L),A=no(L),D=Ho+.03+.014*(1-u/20),B=a.length/3;v([x+R*T*.5-A*.002,Ho+.018,M+A*T*.5+R*.002],[_,w],[3,0,0]),v([x+R*T*.5+A*.002,Ho+.018,M+A*T*.5-R*.002],[_,w],[3,0,0]),v([x+R*T*1.3,D,M+A*T*1.3],[_,w],[3,0,1]),p.push(B,B+1,B+2)}});let h=new Ve;h.setAttribute("position",new ht(a,3)),h.setAttribute("floats",new ht(i,2)),h.setAttribute("made",new ht(s,3)),h.setIndex(p),h.computeVertexNormals();{let _=h.attributes.normal;for(let w=0;w<_.count;w++)_.getY(w)<0&&_.setXYZ(w,-_.getX(w),-_.getY(w),-_.getZ(w))}let f=new oo({side:ft});f.name="water_lilies",f.customProgramCacheKey=()=>"water-lilies",f.onBeforeCompile=_=>{Object.assign(_.uniforms,{lilyLevel:t,lilyTime:o}),_.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+_.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Ho.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Ho-.05).toFixed(3)}, floats.y), smoothstep(${mi[0].toFixed(1)}, ${mi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),_.fragmentShader=`varying vec3 vLily;
`+_.fragmentShader.replace("#include <color_fragment>",l3)};let l=new Ae(h,f);return l.name="water_lilies",l.userData.pads=r.length,l.userData.flowers=c.length,h.computeBoundingSphere(),l}var i0={toward:[-.866,-.5],run:1.02};function Vm(e,{level:t},o=!1){let n=o?9:14,r=[],a=[],i=[];for(let[v,,c,h,f]of Gm(e).pads){let l=Im(.03,Ho-e(v,c)),_=l*i0.run;for(let[w,E,g,S,y,m]of[[-.012,-.008,1.02,1.2,0,.34],[i0.toward[0]*_,i0.toward[1]*_,.84,1.1+.35*l,l/1.33,.52*Math.exp(-l*.9)]]){let x=r.length/3,M=v+w,b=c+E,k=(z,u,L)=>{r.push(M+Sn(u)*h*z,Ho+.0035,b+no(u)*h*z),a.push(y,L)};k(0,0,m);for(let[z,u]of[[g*.82,m],[g*S,0]])for(let L=0;L<n;L++)k(z,f+L/n*$n,u);for(let z=0;z<n;z++){let u=x+1+z,L=x+1+(z+1)%n;i.push(x,L,u,u,L,u+n,L,L+n,u+n)}}}let s=new Ve;s.setAttribute("position",new ht(r,3)),s.setAttribute("shade",new ht(a,2)),s.setIndex(i),s.computeBoundingSphere();let p=new Et({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ft,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Ho.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(mi[0]*.7).toFixed(1)}, ${mi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),d=new Ae(s,p);return d.name="lily_shade",d.renderOrder=2,d}var l3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else if (kind > 3.5) { float cell = floor(vLily.y), a = fract(sin(cell * 12.9 + id * 78.2) * 43758.5), b = fract(sin(cell * 39.3 + id * 11.1) * 24634.6), x = (fract(vLily.y) - .5) / mix(.22, .42, b); if (a > .36 || abs(x) > 1. || abs(vLily.z - .45 - .3 * (b - .5) + .15 * x * x) > .5 * max(.30, .8 * fwidth(vLily.z)) * (1. - x * x) || fwidth(vLily.z) > .55) discard; c = vec3(.300, .420, .440); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var u0=.02,oa={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function $m(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var dr=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function c3(e,t={},{side:o=ft,blending:n=bf}={}){return new Et({uniforms:{uColor:{value:new to},uColor2:{value:new to},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:n,fog:!1})}function jm({scene:e,camera:t,groundY:o,still:n=!1,lightTier:r=!1,wind:a=null,seed:i=Math.random()*1e9|0}){let s=$m(i),p=(F,U)=>F+(U-F)*s(),d=0,v=new j,c=new j;function h(F,U,G=.7){t.getWorldDirection(v),v.y=0,v.lengthSq()<1e-6&&v.set(0,0,-1),v.normalize();let fe=Math.atan2(v.x,v.z)+(s()-.5)*G,ve=p(F,U);return new j(t.position.x+Math.sin(fe)*ve,0,t.position.z+Math.cos(fe)*ve)}let f=Pm({scene:e,phone:r}),l=f.of("butterfly").map(F=>({id:F,ph:s()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,off:0,open:1,shown:!1,beat:s()*6.28,pace:[26,21,23,21,25,31][f.roll[F]],lift:0,nod:0,bank:0,up:0,glide:0,calm:p(1,4),kick:0,next:0,sink:0})),_={x:0,z:0,c:0};function w(F,U){let G=a?.();return _.c=G?F1(F,U,G.x,G.y,G.z):0,_.x=G?G.x*(.08+.42*_.c):0,_.z=G?G.y*(.08+.42*_.c):0,_}function E(F,U,G){let fe=f.roll[F.id],ve=fe===1||fe>1&&fe<5;F.calm-=U,ve&&F.calm<0&&G<.6&&(F.glide=p(.3,.8),F.calm=p(1.6,5)+F.glide),F.glide=Math.max(0,F.glide-U),F.glide||(F.beat+=U*F.pace*(.82+.45*G+.1*Math.sin(d*1.3+F.ph)));let ze=Math.sin(F.beat+.55*Math.sin(F.beat)),We=F.glide>0,je=.8+.26*Math.sin(F.beat/6.283*2.4+F.ph)*(1-G)+.2*G,st=We?.34+.05*Math.sin(d*9+F.ph)+.1*_.c:.66-.06*je+.7*je*ze;return F.open+=(st-F.open)*(We?Math.min(1,U*14):Math.min(1,U*60)),F.sink+=((We?1:0)-F.sink)*Math.min(1,U*5),F.lift=We?0:-.013*je*Math.sin(F.beat+.55*Math.sin(F.beat)-.5),F.nod=We?-.05:.1*je*Math.cos(F.beat),ze}let g=new Le,S=[],y={x0:-14,x1:38,z0:-20,z1:18},m=(F,U)=>(F-29.7)**2+(U+3.07)**2<1.9,x=m;function M(F,U,G){for(let fe=0;fe<30;fe++){let ve=F?new j(F.x+p(-G,G),0,F.z+p(-G,G)):new j(p(y.x0,y.x1),0,p(y.z0,y.z1));if(!(F&&Math.hypot(ve.x-F.x,ve.z-F.z)<U)&&o(ve.x,ve.z)>.25&&!x(ve.x,ve.z))return ve}return null}let b=!1,k=!1,z=p(15,35);function u(F){let U=l[0],G=F?new j(F.x,0,F.z):M(h(5,8,.3),0,1.5);return G?(U.pos.set(G.x,o(G.x,G.z)+U.h,G.z),U.goal=M(G,1,3),k=!0,!0):!1}let L=(F,U)=>(F[0]-U[0])**2+(F[1]-U[1])**2+(F[2]-U[2])**2,T=F=>F.stay>1e5,R=null,A=null,D=p(60,150);function B(F,U,G){return L([t.position.x,t.position.y,t.position.z],F)>G*G?!1:(P.set(F[0],F[1],F[2]).applyMatrix4(g),P.z<1&&Math.abs(P.x)<U&&Math.abs(P.y)<U)}let P=new j,O=()=>{t.updateMatrixWorld(),g.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)};function W(F,U,G){let fe=Math.hypot(G[0]-F,G[2]-U);for(let ve=0;ve<fe-.9;ve+=.3)if(x(F+(G[0]-F)*ve/fe,U+(G[2]-U)*ve/fe))return!1;return!0}let C=F=>l.some(U=>U!==F&&U.pos.distanceToSquared(t.position)<64);function q(F,U){R=F,F.perch=U,F.sat=0,F.stay=p(3,6),F.fanAt=F.fanT=void 0}function $(F){let U=F.sat>0;F.perch=null,F.sat=F.stay=F.rest=0,F.off=2.5,F.lift=F.nod=0,F.beat=1.2,F.up=.9,R===F&&(R=A=null,D=d+(U?p(150,300):p(15,40)));let G=null;for(let ve=0;ve<12&&(G=M(F.pos,3,7),!(G&&W(G.x,G.z,[F.pos.x,0,F.pos.z])));ve++);F.goal=G||M()||F.goal;let fe=Math.atan2(F.goal.z-F.pos.z,F.goal.x-F.pos.x);F.vel.set(.6*Math.cos(fe),0,.6*Math.sin(fe))}function V(){if(D=d+3,x(t.position.x,t.position.z))return;O();let F=S.filter(ve=>ve[3]>1&&L([t.position.x,t.position.y,t.position.z],ve)>1&&B(ve,.8,8)&&W(t.position.x,t.position.z,ve));if(!F.length)return;let U=F[Math.floor(s()*F.length)],G=null,fe=1/0;for(let ve of A?[A]:l){let ze=L([ve.pos.x,0,ve.pos.z],[U[0],0,U[2]]);ze<fe&&W(ve.pos.x,ve.pos.z,U)&&(fe=ze,G=ve)}if(!G){A=null;return}A=G,fe<25?q(G,U):(G.goal=new j(U[0],0,U[2]),D=d+6)}let H=[0,1,0],N={lean:0,pitch:0};function I([F,U,G],fe){let ve=Math.cos(fe),ze=Math.sin(fe);return N.lean=-Math.asin(Math.max(-1,Math.min(1,ve*F-ze*G))),N.pitch=Math.atan2(ze*F+ve*G,U),N}function Z(F,U,G,fe){let ve=F.perch,ze=ve[4]?.n||H,We=ve[0]+.013*ze[0],je=ve[1]+.013*ze[1],st=ve[2]+.013*ze[2],fo=c.set(We-F.pos.x,0,st-F.pos.z),Qe=fo.length(),fn=0,Vo=0,$o=0;if(w(F.pos.x,F.pos.z),F.sat){F.sat+=U,F.pos.lerp(c.set(We,je,st),Math.min(1,U*5)),$o=1,F.sat>F.shift&&(F.turn=F.yaw+p(-1.1,1.1),F.shift=F.sat+p(2.5,7)),J(F,F.turn??F.yaw,U*1.6),F.sat>(F.fanAt??=F.sat+p(2,5))&&(F.fanT=F.sat,F.fanAt=F.sat+p(4,9));let St=F.sat-(F.fanT??-9),Ko=St<2?Math.sin(St/2*Math.PI)**2:0,Xo=.5+.08*Math.sin(G*.37)+.04*Math.sin(G*1.13),Ct=Xo+(1.32-Xo)*Math.max(Ko,.9*dr(.55,.95,_.c));F.open+=(Ct-F.open)*Math.min(1,U*3),(F.sat>F.stay||t.position.distanceToSquared(F.pos)<.12)&&$(F)}else{let St=Math.min(1.1,.22+Qe*.9),Ko=Math.atan2(fo.z,fo.x)+Math.min(1,Qe)*(.8*Math.sin(G*.9)+.5*Math.sin(G*2.3));F.vel.lerp(c.set(Math.cos(Ko)*St,0,Math.sin(Ko)*St),Math.min(1,U*4)),Qe<.25?(F.pos.x+=(We-F.pos.x)*Math.min(1,U*3.5),F.pos.z+=(st-F.pos.z)*Math.min(1,U*3.5)):(F.pos.addScaledVector(F.vel,U),F.pos.x+=.5*_.x*U,F.pos.z+=.5*_.z*U);let Xo=je+Math.min(.7,Qe*.6)+.06*Math.sin(G*3.1)*Math.min(1,Qe);F.pos.y+=(Xo-F.pos.y)*Math.min(1,U*3),F.vel.lengthSq()>1e-4&&Qe>.12&&J(F,Math.atan2(-F.vel.x,-F.vel.z),U*7),F.glide=0,F.calm=Math.max(F.calm,.5),E(F,U,.5);let Ct=Math.min(1,Qe*6);fn=F.lift*Ct,Vo=F.nod*Ct+.22*(1-Ct),$o=1-dr(.02,.25,Qe+Math.abs(je-F.pos.y)),Qe<.02&&Math.abs(je-F.pos.y)<.02&&(F.sat=.001,F.turn=F.yaw,F.shift=p(2,5))}let jo=dr(.12,0,Math.hypot(We-F.pos.x,st-F.pos.z)+Math.abs(je-F.pos.y)),rr=I(ze,F.yaw);f.sit?.(F.id,F.perch&&ve[4]?.root?ve[4]:null,$o),f.pose(F.id,F.pos.x,F.pos.y+fn,F.pos.z,F.yaw,jo*rr.lean+.03*Math.sin(G*1.3),jo*rr.pitch+(1-jo)*(.1+Vo),F.open,fe,F.perch?jo*(.55+.45*Math.cos(F.open)):0)}let ne=.8,J=(F,U,G)=>{F.yaw+=Math.atan2(Math.sin(U-F.yaw),Math.cos(U-F.yaw))*Math.min(1,G)},re=new j;function X(F){if(b||(b=!0,l.forEach(U=>{let G=M();G&&(U.pos.set(G.x,o(G.x,G.z)+.85,G.z),U.goal=M(G,2,8))})),n&&!k){l.forEach(U=>f.away(U.id));return}if(!n&&d>=z&&C(null)&&(z=d+10),!n&&d>=z){let U=l[Math.floor(s()*l.length)],G=M(h(4,9,.5),0,1.5);G&&(U.goal=G),z=d+p(30,70)}!n&&S.length&&!R&&d>=D&&V(),R&&!T(R)&&(O(),B(R.perch,1.15,11)||$(R)),l.forEach((U,G)=>{if(!U.goal)return;let fe=d+U.ph,ve=U.perch,ze=!n||U===l[0]||T(U)?1:0;if(ve){Z(U,F,fe,ze);return}w(U.pos.x,U.pos.z),f.sit?.(U.id,null);let We=c.set(U.goal.x-U.pos.x,0,U.goal.z-U.pos.z),je=We.length();je<.6&&(U.rest+=F,U.rest>p(.5,3)&&(U.goal=(C(U)?M(t.position,10,22):s()<.75?M(U.pos,2,7):M())||U.goal,U.rest=0)),(U.next-=F)<0&&(U.next=p(.25,1.3),U.kick=p(-1,1),U.up=p(-.1,.28));let st=Math.atan2(We.z,We.x)+(U.off>0?.3:1)*(.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+G)+U.kick),fo=(je<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));U.vel.lerp(re.set(Math.cos(st)*fo+_.x,0,Math.sin(st)*fo+_.z),Math.min(1,F*3.6)),U.off=Math.max(0,U.off-F);{let St=U.pos.x-t.position.x,Ko=U.pos.y-t.position.y,Xo=U.pos.z-t.position.z,Ct=Math.hypot(St,Ko,Xo);if(Ct<ne&&Ct>.001){let Pn=(ne-Ct)/ne*3;U.vel.x+=St/Ct*Pn*F*4,U.vel.z+=Xo/Ct*Pn*F*4,U.pos.y+=Ko/Ct*Pn*F*.6}}if(U.off>0)U.pos.addScaledVector(U.vel,F);else if(x(U.pos.x,U.pos.z)){let St=M();St&&(U.pos.set(St.x,o(St.x,St.z)+U.h,St.z),U.goal=M(St,2,8)||St)}else x(U.pos.x+U.vel.x*F,U.pos.z+U.vel.z*F)?(U.vel.multiplyScalar(-.6),U.goal=M(U.pos,2,7)||M()||U.goal):U.pos.addScaledVector(U.vel,F);x(U.goal.x,U.goal.z)&&(U.goal=M(U.pos,2,7)||M()||U.goal);let Qe=o(U.pos.x,U.pos.z);!(Qe>.1)&&U.goal&&(U.goal=M(U.pos,0,4)||M());let Vo=Math.max(Qe,.02)+U.h+.26*Math.sin(fe*.8+G)+(U.up||0)-.22*U.sink,$o=Vo-U.pos.y;E(U,F,dr(-.15,.45,$o)),U.pos.y+=$o*Math.min(1,F*(U.glide?1.6:3.4));let jo=U.yaw;U.vel.lengthSq()>.001&&J(U,Math.atan2(-(U.vel.x-_.x),-(U.vel.z-_.z)),F*9);let rr=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(U.yaw-jo),Math.cos(U.yaw-jo))/Math.max(F,.004)*.16));U.bank=(U.bank||0)+(rr-(U.bank||0))*Math.min(1,F*7),f.pose(U.id,U.pos.x,U.pos.y+U.lift,U.pos.z,U.yaw,U.bank+.06*Math.sin(fe*1.7),.12+U.nod+.25*Math.max(-.4,Math.min(.6,$o)),U.open,ze)})}let te=f.of(_n).map(F=>({id:F,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0,was:new j(0,-99,0),vx:0,vz:0,old:0,bank:0,tip:0})),ce=null,Q=p(8,18);function oe(){t.getWorldDirection(v);let F=f0.filter(({at:[U,G]})=>{let fe=U-t.position.x,ve=G-t.position.z,ze=Math.hypot(fe,ve);return ze>2&&ze<24&&(fe*v.x+ve*v.z)/ze>.3});if(F.length){let{at:[U,G]}=F[Math.floor(s()*F.length)];return new j(U,u0,G)}for(let U=0;U<24;U++){let G=h(3,16,1.1),fe=o(G.x,G.z);if(fe>-.25&&fe<.18)return G.y=Math.max(fe,u0),G}return null}function ee(F){let U=F||oe();if(!U)return!1;let G=s()<.6?1:2;return ce={t0:d,dur:p(26,48),c:U,n:G},te.forEach((fe,ve)=>{let ze=p(0,6.283);fe.to.set(U.x+p(-1,1),U.y+p(.9,1.4),U.z+p(-1,1)),fe.from.set(fe.to.x+7*Math.cos(ze),fe.to.y+1.2,fe.to.z+7*Math.sin(ze)),fe.t0=d,fe.dur=1.3,fe.hold=p(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,fe.was.y=-99,fe.vx=fe.vz=fe.bank=fe.tip=0,ve>=G&&f.away(fe.id)}),!0}let Y=0;function ie(){let F=Math.min(.1,Math.max(0,d-Y));if(Y=d,!ce){!n&&d>=Q&&!ee()&&(Q=d+10);return}let U=d-ce.t0;if(U>ce.dur){ce=null,te.forEach(G=>f.away(G.id)),Q=d+p(14,40);return}te.forEach((G,fe)=>{if(fe>=ce.n)return;let ve=(d-G.t0)/G.dur;if(ve>=1&&d-G.t0>G.dur+G.hold){G.from.copy(G.pos);let Qe=ce.c;G.to.set(Qe.x+p(-2.2,2.2),0,Qe.z+p(-2.2,2.2)),G.to.y=Math.max(o(G.to.x,G.to.z),u0)+p(.85,1.5),U>ce.dur-2&&(G.to.y+=6),G.t0=d,G.dur=.24+.1*G.to.distanceTo(G.from),G.hold=s()<.3?p(.12,.4):p(.7,2.6),G.look=p(-1.1,1.1)}let ze=1-Math.pow(1-Math.min(1,ve),2.4),We=dr(1,1.6,ve);G.pos.lerpVectors(G.from,G.to,ze),w(G.pos.x,G.pos.z);let je=d*(1.3+.23*fe)+fe*2.1;G.pos.x+=We*(.1*_.x+.05*Math.sin(je)),G.pos.z+=We*(.1*_.z+.05*Math.sin(je*.81+1)),G.pos.y+=We*(.035*Math.sin(je*1.37)+.008*Math.sin(d*11+fe));let st=G.to.x-G.from.x,fo=G.to.z-G.from.z;if(st*st+fo*fo>1e-6){let Qe=Math.atan2(-st,-fo)+(ve>1.35?G.look:0);G.yaw+=Math.atan2(Math.sin(Qe-G.yaw),Math.cos(Qe-G.yaw))*(1-Math.exp(-F*(ve>1?5:14)))}if(F>1e-4){let Qe=1/F,fn=(G.pos.x-G.was.x)*Qe,Vo=(G.pos.z-G.was.z)*Qe,$o=Math.cos(G.yaw),jo=Math.sin(G.yaw),rr=(Ct,Pn)=>Math.max(-Pn,Math.min(Pn,Ct)),St=(fn-G.vx)*Qe,Ko=(Vo-G.vz)*Qe,Xo=Math.min(1,F*11);if(G.was.y>-50){let Ct=-(St*jo+Ko*$o),Pn=St*$o-Ko*jo,gx=Math.atan2(Math.sin(G.yaw-G.old),Math.cos(G.yaw-G.old))*Qe;G.tip+=(rr(-.02*Ct,.55)+.05*Math.sin(d*1.7+fe)*We-G.tip)*Xo,G.bank+=(rr(-.022*Pn+.09*gx,.75)+.1*Math.sin(d*2.1+fe)*We-G.bank)*Xo}G.vx=fn,G.vz=Vo,G.old=G.yaw,G.was.copy(G.pos)}f.pose(G.id,G.pos.x,G.pos.y,G.pos.z,G.yaw,G.bank,G.tip,1,Math.max(0,Math.min(1,U/.25,(ce.dur-U)/.8)))})}let de=!1;function he(F){de=F}let ue=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,K=Array.from({length:5},()=>{let F=c3(ue),U=new Ae(new To(.13,.21),F);return U.visible=!1,e.add(U),{l:U,m:F,st:null}}),ae=p(60,180);function le(F){let U=K.find(ze=>!ze.st);if(!U)return;let G=p(0,Math.PI*2),fe=oa.r*Math.sqrt(s()),ve=F||new j(oa.c.x+Math.cos(G)*fe,p(oa.y0,oa.y1),oa.c.z+Math.sin(G)*fe);U.st={t0:d,p0:ve.clone(),fall:p(.55,.85),sway:p(.25,.5),per:p(1.3,2.2),ph:p(0,6),a:p(0,6.283),turn:p(-1.1,1.1),tilt:p(.7,1.15),drift:new Me(p(-.1,.12),p(-.12,.12)),gone:new Me,landed:-1,lie:new Ft},U.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),U.l.visible=!0,U.l.position.copy(ve)}let ke=0,ye=new j,Pe=new j(0,1,0),Te=new Ft,Re=new Ft().setFromAxisAngle(new j(1,0,0),-Math.PI/2);function _e(){let F=Math.min(.1,Math.max(0,d-ke));ke=d,!n&&d>=ae&&(t.position.distanceTo(oa.c)<70&&le(),ae=d+p(120,300)),K.forEach(U=>{let G=U.st;if(!G)return;let fe=d-G.t0;if(G.landed<0){let ve=G.p0.y-G.fall*fe;w(U.l.position.x,U.l.position.z),G.gone.x+=(G.drift.x+1.5*_.x)*F,G.gone.y+=(G.drift.y+1.5*_.z)*F;let ze=fe*6.283/G.per+G.ph,We=Math.sin(ze),je=dr(0,.8,fe),st=Math.cos(G.a+.25*fe*G.turn),fo=Math.sin(G.a+.25*fe*G.turn),Qe=G.p0.x+G.gone.x+G.sway*je*We*st,fn=G.p0.z+G.gone.y+G.sway*je*We*fo,Vo=o(Qe,fn)+.03;ve+=.45*G.sway*je*We*We,U.l.position.set(Qe,Math.max(ve,Vo),fn),U.l.quaternion.setFromAxisAngle(ye.set(-fo,0,st),G.tilt*je*(We+.18*Math.sin(ze*2.7))).multiply(Te.setFromAxisAngle(Pe,G.ph+G.turn*fe+.5*We)).multiply(Re),ve<=Vo&&(G.landed=d,G.lie.setFromAxisAngle(ye,p(-.25,.25)).multiply(Te).multiply(Re))}else{let ve=(d-G.landed)/6;U.l.quaternion.slerp(G.lie,1-Math.exp(-F*9)),U.m.uniforms.uAlpha.value=1-dr(.5,1,ve),ve>1&&(U.st=null,U.l.visible=!1,U.m.uniforms.uAlpha.value=1)}})}let Ee=null,tt=null,$e=null,Xe=!1,Gt=!1,_t=!1,Ot=p(6,12),Pt={get flying(){return Xe},get gulls(){return Ee},others:!1,day(F){Ee?.day(F)},lit(F){Pt.by=F,Ee?.lit(F)},by:null},nr=()=>{tt||=Ne(()=>import("./island-gulls-5JVRIVTU.js"),"the gulls").then(({createIslandGulls:F})=>{Ee=F({scene:e,camera:t,phone:r,rand:s,...$e}),Ee.lit(Pt.by)}).catch(F=>console.warn("the gulls did not load; none fly",F))};function ln(){if(!(!$e||n&&!_t)){if(!Ee){(Gt||d>Ot-4)&&nr();return}!Xe&&Ee.ready&&(Gt||d>=Ot&&!de&&!Pt.others)&&(Gt=!1,Xe=!0,Ee.start(d)),!Ee.update(d,Pt.others)&&Xe&&(Xe=!1,Ot=d+p(25,50))}}for(let F of[f.mesh,f.wings])F.userData.soon=!0;let Uo=null,Br=null,cn=!1;function Nr(){let F=t.position,U=(!n||cn)&&!de&&F.x>0&&F.x<42&&F.y<9&&Math.abs(F.z)<21;U&&ka(),Uo?.update(d,U)}function ka(){return Br||=Ne(()=>import("./seeds-GWU4HUGW.js"),"the seeds").then(({createSeeds:F,SEEDS:U})=>{let G=$m(361),fe=[];for(let ve=0;ve<U[r?"light":"full"];ve++){let ze=12+17*G(),We=15*G()-8,je=o(ze,We);je>.2&&fe.push(ze,je+.22,We)}return fe.length?(Uo=F(fe,{wind:a,all:f.all}),Uo.points.visible=!1,e.add(Uo.points),Uo.points):null}).catch(F=>(console.warn("no seeds fly",F),null))}function Ms(F){f.held||(f.clock.value=d%512,X(F),ie(),f.show())}function ks(F){n||(d+=F),Nr(),Ms(F),_e(),ln()}function zs(F,U){F==="seeds"?(cn=!0,Nr()):F==="butterflies"?u(U&&new j(...U)):F==="settle"?l.slice(0,1).forEach((G,fe)=>{let ve=S.filter(We=>We[3]>1&&L([t.position.x,t.position.y,t.position.z],We)>1);U&&ve.sort((We,je)=>L(We,U)-L(je,U));let ze=ve.at((fe*5+3)%11);ze&&(k=!0,G.goal=new j(ze[0],ze[1],ze[2]),G.pos.set(ze[0],ze[1]+.012,ze[2]),G.yaw=fe*2.1,q(G,ze),G.sat=.001,G.stay=1e6,G.pos.y=ze[1])}):F==="dragonflies"?ee(U&&new j(...U)):F==="leaf"?le(U&&new j(...U)):F==="flock"?(Gt=_t=!0,ln()):F==="gull"&&(_t=!0,nr(),Ee?.visit.now(d))}function Ls(F){d+=F,Nr(),Ms(F),_e(),ln()}return{update:ks,show:zs,step:Ls,sow:ka,setQuiet:he,overPost(F){$e=F},setKeepOut(F){x=(U,G)=>m(U,G)||F(U,G)},setPerches(F){S=F},insects:f,get t(){return d},parts:{flies:l,darters:te,leaves:K,flock:Pt}}}var Km=`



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
`;function di(e,t){let[o,n]=t.transition,r=Math.max(0,Math.min(1,(e-o)/(n-o)));return e*(1-t.reduction*r*r*(3-2*r))}function f3(e,t,o){let n=o.originalGround,r=Math.max(0,Math.min(n.N-1,(e-n.x0)/n.cw-.5)),a=Math.max(0,Math.min(n.N-1,(t-n.z0)/n.ch-.5)),i=Math.min(n.N-2,Math.floor(r)),s=Math.min(n.N-2,Math.floor(a)),p=r-i,d=a-s,v=n.h[s*n.N+i],c=n.h[s*n.N+i+1],h=n.h[(s+1)*n.N+i],f=n.h[(s+1)*n.N+i+1];return(v+(c-v)*p)*(1-d)+(h+(f-h)*p)*d}function Xm(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[a,i]of Object.entries(o.offsets)){let s=e.getObjectByName(a);if(!s)throw Error("Missing grounded landmark: "+a);let p=new t.Vector3(0,i,0);if(s.parent){let d=s.parent.matrixWorld.clone().invert();p.applyMatrix3(new t.Matrix3().setFromMatrix4(d))}s.position.add(p)}e.updateMatrixWorld(!0);let n=e.getObjectByName("WEB_island");if(!n)throw Error("Missing island");let r=new t.Vector3;n.traverse(a=>{if(!a.isMesh)return;let i=a.material.name==="WEB_island_mat",s=a.matrixWorld.clone().invert(),p=a.geometry.attributes.position;for(let d=0;d<p.count;d++){if(r.fromBufferAttribute(p,d).applyMatrix4(a.matrixWorld),i)r.y=di(r.y,o);else{let v=f3(r.x,r.z,o);r.y+=di(v,o)-v}r.applyMatrix4(s),p.setXYZ(d,r.x,r.y,r.z)}p.needsUpdate=!0,i&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}var m0={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},d0=new Map,p0=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in m0);function Ym(e,t){let o=e.attributes[t],n=e.userData.treeRows;if(o)return o;if(!n||!(t in m0))return null;let r=m0[t],{rows:a,ids:i}=n,s=(p,d)=>a[i.getX(p)*20+r+d];return{count:i.count,getX:p=>s(p,0),getY:p=>s(p,1),getZ:p=>s(p,2)}}function Zm(e,t,o){if(d0.get(t)?.rows!==o){let r=Math.ceil(o.length/4/1024),a=new Float32Array(1024*r*4);a.set(o);let i=new Ro(a,1024,r,un,As);i.magFilter=i.minFilter=ko,i.needsUpdate=!0,d0.set(t,{rows:o,uniforms:{uTreeTab:{value:i},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:o,ids:e.attributes._tree_id}}var h0=e=>e.userData.treeRows?d0.get(e.userData.treeTable).uniforms:null;var v0=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],u3=[0,3,4,0,4,1,0,7,6,0,1,7],m3=[0,3,1,0,1,6],x0=.72,en=[v0,u3,m3],En=v0.length,Qm=En/3;function Jm(e,t){let o=0,n=e.length*Qm;for(;o<n;){let r=o+n>>1;e[r/Qm|0]>t?n=r:o=r+1}return o*3}function ed(e,t,o){let n=e.index.array,r=n.length/En;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),i=new Float32Array(r);for(let l=0;l<r;l++){let _=l*En,w=n[_];for(let g=1;g<En;g++)if(n[_+g]!==w+v0[g])return null;let E=Math.min(4095,Math.max(0,t(w)*4096|0));a[l]=E<<16|l}a.sort();for(let l=0;l<r;l++)i[l]=t(n[(a[l]&65535)*En]);let s=Jm(i,o),p=s/En,d=[],v=0,c=Math.ceil(p*x0),h=l=>l===2?c:p;en.forEach((l,_)=>{d.push(v),v+=h(_)*l.length});let f=new n.constructor(v);for(let l=0;l<p;l++){let _=n[(a[l]&65535)*En];en.forEach((w,E)=>{if(l<h(E))for(let g=0;g<w.length;g++)f[d[E]+l*w.length+g]=_+w[g]})}return e.setIndex(new e.index.constructor(f,1)),{split:s,seeds:i,at:d,lasts:c}}function g0(e,{split:t,seeds:o,at:n,lasts:r},a,i,s){let p=Jm(o,a)/En,d=s?2:Math.min(2,Math.floor(i)),v=en[d].length,c=d<2&&p*En===t?Math.floor(p*(i-d)):0;d===2?e.setDrawRange(n[2],Math.min(p,r)*v):e.setDrawRange(n[d]+c*v,(p-c)*v+(c?Math.min(c,d===1?r:c)*en[d+1].length:0))}var{sin:pr,cos:pi,min:vi,max:ra,abs:b0,hypot:xi,PI:td,exp:d3,log:O4,floor:od,round:Fa}=Math,gi=(e,t=0,o=1)=>vi(o,ra(t,e)),Mn=(e,t,o)=>e+(t-e)*o,y0=1/2048,w0=[[7,9],[6,8],[6,8]],nd=[.165,.285],p3=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ia=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],qa=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],$t=e=>{let t=xi(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function rd(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=new Uint8Array(n.points*8),a=new Uint8Array(n.chains*8);e.decodeVertexBuffer(r,n.points,8,new Uint8Array(t,4+o,n.a)),e.decodeVertexBuffer(a,n.chains,8,new Uint8Array(t,4+o+n.a,n.b));let i=new Int16Array(r.buffer),s=new Uint16Array(a.buffer),p=[],d=0;for(let v=0;v<n.chains;v++){let c=[];for(let h=0;h<s[v*4];h++,d++)c.push([i[d*4]*y0+pn[0]+1.5,i[d*4+1]*y0+pn[1]+9,i[d*4+2]*y0+pn[2],.001*d3(i[d*4+3]/4096)]);p.push({P:c,row:s[v*4+1],leafy:s[v*4+2]>0,hand:s[v*4+2]-1,lobe:s[v*4+3]})}return{lobes:n.lobes,rows:n.rows,chains:p}}var na=$t([.84,.242,.485]);function h3(e,t,o,n,r){let a=p3(n*7919+17),i=e.P,s=i.length,p=i[s-1],d=f=>{let l=vi(f*(s-1),s-1.001),_=od(l);return[0,1,2].map(w=>Mn(i[_][w],i[_+1][w],l-_))},v=a()<.5?1:-1,c=$t([(p[0]-t[0])/t[3]**2,(p[1]-t[1])/t[4]**2,(p[2]-t[2])/t[5]**2]),h=Mn(.82,1.18,a());for(let f=0;f<3;f++){let l=f>0,_=w0[f][0]+od(a()*(w0[f][1]-w0[f][0]+1)),w=l?Mn(.16,.44,a())+.3*(f-1):.3,E=d(w),g=l?E:d(.7),S=l?p:d(1),y=$t([0,1,2].map(R=>(g[R]-o[R])/o[3])),m=$t([0,1,2].map(R=>y[R]*.7+c[R]*.7)),x=$t([0,1,2].map(R=>m[R]+na[R]*.22+(R===1?.42:0)+(a()-.5)*.5)),M=$t([0,1,2].map(R=>S[R]-E[R])),b=[0,1,2].map(R=>M[R]*(l?.35:1)+m[R]*.25+(R===1?-.42:0)+(R===0?.16:0)),z=(R=>{let A=qa(R,x);return $t(R.map((D,B)=>D-x[B]*A))})(b),u=Ia(x,z),L=l?$t(z.map((R,A)=>R*.55+u[A]*v*(f===1?.85:-.85))):z,T=Ia(x,L);for(let R=0;R<_;R++){let A=R===_-1,D=R/(_-1),B=A?0:R%2?1:-1,P=l?(D-.5)*2.1:B*Mn(1.02,.52,D),O=l?E.map((I,Z)=>I+L[Z]*.035*a()):d(Mn(w,1,D)),W=(a()-.5)*.75,C=pi(P+(a()-.5)*.26),q=pr(P+(a()-.5)*.26),$=$t([0,1,2].map(I=>L[I]*C+T[I]*q+x[I]*(.04+.1*a())+(I===1?-.16:0))),V=[0,1,2].map(I=>x[I]-T[I]*(B*.12+W)+(a()-.5)*.22),H=qa(V,$),N=$t(V.map((I,Z)=>I-$[Z]*H));r({at:O,axis:$,normal:N,long:Mn(nd[0],nd[1],a())*h*(A?1.15:1-.16*b0(D-.45)),wide:Mn(.28,.37,a()),seed:a(),bend:Mn(.15,.6,a()),fold:Mn(.06,.26,a()),out:m,mid:g})}}}var hi=$t([na[0],na[1]+.75,na[2]]),v3=(e,t)=>{let o=9;for(let n of t)o=vi(o,xi((e[0]-n[0])/n[3],(e[1]-n[1])/n[4],(e[2]-n[2])/n[5]));return gi((.9-o)/.34)},x3=(e,t,o)=>{let n=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=o?[0,1,2].map(a=>(e[a]-o[a])/o[3]):[0,0,0];return gi(qa(n,hi)*.85+qa(r,hi)*.72,-1,1)},_0=$t([-.7,.7,-.1]),g3=(e,t)=>gi(qa([0,1,2].map(o=>(e[o]-t[o])/t[o+3]),_0),-1,1),y3=(e,t)=>Fa((t*.5+.5)*255)*4+e,kn={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function w3(e,t){let o=[];for(let n of e)if(n.leafy){let r=o[n.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[n.lobe]},a=n.P.at(-1);for(let i=0;i<3;i++)r.s[i]+=a[i];r.n++,r.tips.push(a)}return o.map(n=>{let r=n.s.map(p=>p/n.n),a=n.lobe,i=$t([0,1,2].map(p=>(r[p]-a[p])/a[p+3]**2)),s=.3;for(let p of n.tips)s=ra(s,xi(p[0]-r[0],p[1]-r[1],p[2]-r[2]));return[...r.map((p,d)=>p-i[d]*.22*s-(d===1?.06:0)),s+.06]})}function b3({chains:e,lobes:t,rows:o},n=1){let r=[],a=w3(e,t);e.forEach((_,w)=>{_.leafy&&h3(_,t[_.lobe],a[_.hand],w,E=>{E.seed<=n&&r.push({...E,row:_.row,lobe:t[_.lobe],hand:a[_.hand]})})});let i=r.length,s=en[0],p=kn.along.length,d=new Float32Array(i*p*3),v=new Int8Array(i*p*4),c=new Uint16Array(i*p*2),h=new Uint16Array(i*p),f=new Uint32Array(i*s.length),l=new Float32Array((o.length+i)*20);return o.forEach((_,w)=>l.set(_,w*20)),r.forEach((_,w)=>{let{at:E,axis:g,normal:S,long:y,wide:m,bend:x,fold:M}=_,b=Ia(g,S),k=o.length+w,z=k*20,u=v3(_.mid,t);l.set(o[_.row],z),l.set(E,z+12),l.set(g,z+15),l[z+18]=_.seed,l[z+19]=y3(ra(-1,x3(_.mid,_.lobe,_.hand)-.95*u),ra(-1,g3(_.mid,_.lobe)-.55*u));for(let L=0;L<p;L++){let T=w*p+L,R=kn.along[L],A=kn.across[L],D=x*R,B=pi(D),P=pr(D),O=y*m*b0(A),W=Math.sign(A);for(let C=0;C<3;C++)d[T*3+C]=E[C]+y*R*(g[C]*B-S[C]*P*.55)+b[C]*W*O*pi(M)+S[C]*O*pr(M),v[T*4+C]=Fa(gi((S[C]*B+g[C]*P)*.94-b[C]*W*pr(M),-1,1)*127);c[T*2]=Fa((A*.5+.5)*65535),c[T*2+1]=Fa(R*65535),h[T]=k}for(let L=0;L<s.length;L++)f[w*s.length+L]=w*p+s[L]}),{n:i,position:d,normal:v,uv:c,id:h,index:f,table:l}}function _3({chains:e},t=!1){let o=[],n=[],r=[],a=[],i=[],s=[],p=[],d=[],v=0;for(let c of e){let h=c.P[0][3],f=t?h>.1?9:h>.045?6:h>.016?4:3:h>.1?14:h>.045?9:h>.016?6:3,l=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,_=l.length,w=null,E=0;for(let g=0;g<_;g++){let S=l[ra(0,g-1)],y=l[vi(_-1,g+1)],m=$t([y[0]-S[0],y[1]-S[1],y[2]-S[2]]);w||(w=b0(m[1])<.9?[0,1,0]:[1,0,0]);let x=$t(Ia(m,w)),M=Ia(x,m);w=M,g&&(E+=xi(l[g][0]-l[g-1][0],l[g][1]-l[g-1][1],l[g][2]-l[g-1][2]));for(let b=0;b<=f;b++){let k=b/f*2*td,z=pi(k),u=pr(k),L=l[g][3]*(h>.045?1+.07*pr(3*k+E*1.7)+.05*pr(5*k-E*2.3):1);for(let T=0;T<3;T++){let R=x[T]*z+M[T]*u;o.push(l[g][T]+R*L),n.push(Fa(R*127))}n.push(0),r.push(b/f*2*td*ra(.05,h)*.97,E*.16),a.push(c.row),i.push(l[g][3]),s.push(36+z*h,9.6+E*1.05+c.row*1.3,u*h)}if(g)for(let b=0;b<f;b++){let k=v+(g-1)*(f+1)+b,z=k+f+1,u=[k,k+1,z,z,k+1,z+1];p.push(...u),h>.02&&d.push(...u)}}v+=_*(f+1)}return{position:Float32Array.from(o),normal:Int8Array.from(n),uv:Float32Array.from(r),id:Uint16Array.from(a),girth:Float32Array.from(i),grain:Float32Array.from(s),near:Uint32Array.from(p),far:Uint32Array.from(d)}}function ad(e,{keep:t,phone:o}){let n=b3(e,t),r=_3(e,o),a=new Ve,i=new Ve,s=(p,d,v,c,h=!1)=>p.setAttribute(d,new we(v,c,h));s(a,"position",r.position,3),s(a,"normal",r.normal,4,!0),s(a,"uv",r.uv,2),s(a,"_tree_id",r.id,1),s(a,"_girth",r.girth,1),s(a,"color",Uint8Array.from({length:r.girth.length*4},(p,d)=>d%4===3?255:j1[d%4]*255*K1(r.position[(d>>2)*3+1])),4,!0),s(a,"_grain",r.grain,3),a.setIndex(new we(r.near,1)),s(i,"position",n.position,3),s(i,"normal",n.normal,4,!0),s(i,"uv",n.uv,2,!0),s(i,"_tree_id",n.id,1),i.setIndex(new we(n.index,1));for(let p of[a,i])Zm(p,"crown",n.table),p.computeBoundingBox(),p.computeBoundingSphere();return{wood:a,leaf:i,far:new we(r.far,1),box:new Je(new j(...pn)).union(a.boundingBox).union(i.boundingBox),leaves:n.n}}var S0=e=>`vec3(${e.map(t=>t.toFixed(4))})`,aa={full:-.015,phone:-.05,view:-.1},S3=[[.1,10.1,.62],[1.2,9.05,.6],[1.75,10.3,.56],[-.8,9.15,.56],[.85,8,.56]],E0=`float crownPatch(vec3 p){ return clamp(.5+.30*sin(1.15*p.x+.70*p.y+1.3*sin(.80*p.z+.50*p.y))+.30*sin(1.40*p.z-.90*p.y+1.1*sin(.90*p.x+2.)),0.,1.); }
`,sd=E0+`
float crownTurn=0.; vec2 crownFrom=vec2(.8665,.4992);
float crownUnderSun(vec3 sun,float clump,float sky){
  crownTurn=1.-smoothstep(.20,.90,dot(sun,${S0(na)})); crownFrom=normalize(sun.xz+vec2(1e-4,0.)); if(crownTurn<=0.) return clump;
  vec3 key=normalize(sun+vec3(0.,.75,0.)); vec2 by=vec2(dot(key,${S0(hi)}),dot(key,${S0(_0)}));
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
  ${S3.map(([e,t,o])=>`{ vec2 q=(at-vec2(${e.toFixed(2)},${t.toFixed(2)}))/${o.toFixed(2)}; q=vec2(.82*q.x-.57*q.y,1.5*(.57*q.x+.82*q.y)); best=min(best,dot(q,q)); }`).join(`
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
`,id=`
vec3 crownTone(vec3 belly,float lit,float patch_){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));

  float high=lit+.30*(patch_-.5);
  c=mix(c,vec3(.322,.376,.054),smoothstep(.34,.44,high)); c=mix(c,vec3(.462,.444,.060),smoothstep(.70,.80,high)); c=mix(c,vec3(.575,.540,.110),smoothstep(1.02,1.14,high));
  return c*mix(vec3(1.),mix(vec3(.80,.98,1.10),vec3(1.10,1.,.90),patch_),smoothstep(-.10,.20,lit));
}
`;var sa=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],ld=4.5,cd=2600,yi=sa.reduce((e,t,o)=>{if(o%3||o>=12)return e;let[n,r,a]=sa.slice(o,o+3),i=s=>((s[n]+s[r])/2/s[a]).toFixed(4);return e.push(`${i(kn.across)},${i(kn.along)}`),e},[]);function E3(e,t,o,n){let r=e.length/3,a=[],i=new Uint32Array(33),s=o,p=d=>{let v=e[d*3]-t.x,c=e[d*3+1]-t.y,h=e[d*3+2]-t.z;return v*v+c*c+h*h};for(let d=0;d<r;d++){let v=Math.sqrt(p(d))/o;v<1&&i[Math.floor(v*32)+1]++}for(let d=1,v=0;d<33;d++){if(v+i[d]>n){s=o*(d-1+(n-v)/i[d])/32;break}v+=i[d]}for(let d=0;d<r&&a.length<n;d++)p(d)<s*s&&a.push(d);return a.reach=s,a}var M0={value:0},fd=`uniform float uLeafRim;
vec3 leafRim(int id,vec3 p,vec3 at,vec3 axis){
  int c=id&15; if(c<8) return p;
  c&=3; vec2 k=c==0?vec2(${yi[0]}):c==1?vec2(${yi[1]}):c==2?vec2(${yi[2]}):vec2(${yi[3]});
  k=mix(k,vec2(1.),1.-smoothstep(.6,1.,distance(at,cameraPosition)/max(uLeafRim,.01)));
  vec3 v=p-at, a=axis*dot(v,axis); return at+a*k.y+(v-a)*k.x;
}
`;function ud(e,t=M0){let o=e.geometry,n=kn.along.length,{rows:r,ids:a}=o.userData.treeRows,i=a.count/n,s=new Float32Array(i*3);for(let l=0;l<i;l++){let _=a.getX(l*n)*20+12;for(let w=0;w<3;w++)s[l*3+w]=r[_+w]}let p=new Ve,d=new we(new Uint32Array(cd*sa.length),1);Object.assign(p.attributes,o.attributes),p.userData={...o.userData,dynamic:!0},p.setIndex(d),p.boundingSphere=o.boundingSphere,p.boundingBox=o.boundingBox,p.setDrawRange(0,0);let v=new Ae(p,e.material),c=new j,h=new j(1e6,0,0);v.name="leaf rims",v.visible=!1,v.castShadow=!1,v.receiveShadow=e.receiveShadow,v.renderOrder=e.renderOrder,e.add(v);let f=0;return{mesh:v,update(l){if(e.worldToLocal(c.copy(l.position)),c.distanceTo(p.boundingSphere.center)>p.boundingSphere.radius+ld){v.visible=!1,h.x=1e6,t.value=0;return}let _=h.x===1e6;if(c.distanceToSquared(h)<.04){t.value+=(f-t.value)*(f<t.value?1:.1);return}h.copy(c);let w=E3(s,c,ld,cd),E=d.array,g=0;for(let S of w)for(let y of sa)E[g++]=S*n+y;f=w.reach-.2,t.value=_?f:Math.min(f,t.value+.1*Math.max(0,f-t.value)),p.setDrawRange(0,g),v.visible=g>0,d.clearUpdateRanges(),d.addUpdateRange(0,g),d.needsUpdate=!0}}}var Ga=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},Ua={from:.1,leaves:.78,light:.7,first:.18};var U4=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,o])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),o]),md=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,dd=md+`
float leafUnder(vec3 at){
  float steep=smoothstep(${Ga(Ua.from)},${Ga(Ua.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,pd=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,hd=md+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${Ga(Ua.from)},${Ga(Ua.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${Ga(Ua.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var hr={gold:[[26,72,84],[96,150,60],[200,208,76],[228,210,116]],dusk:[[40,62,92],[50,106,108],[150,104,132]]},wi={through:[[40,102,34],[146,176,46]],gold:[142,176,48],cool:[40,96,78]},ia={shade:[30,84,74],middle:[92,160,66],lit:[208,214,84],much:[.6,.55],lift:.14},ro=e=>{let t=e.map(n=>((n/255+.055)/1.055)**2.4),o=.2126*t[0]+.7152*t[1]+.0722*t[2];return`vec3(${t.map(n=>(n/o).toFixed(4))})`},vd=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,M3=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,k0="near=1.-smoothstep(14.,56.,away)",k3=e=>typeof e=="number"?e.toFixed(3):e,z0=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), ${k0}, against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;
  clump=crownUnderSun(sunDir,clump,sky);

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${k3(e)})+(.26*near*near-.10)*crownTurn);
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seed+2.*crownFound(at,r1)+4.*floor(crownPatch(at)*15.99),treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,z3=e=>`{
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


  if(uLeafGold>0.) { vec3 gold=mix(mix(${ro(hr.gold[0])},${ro(hr.gold[1])},smoothstep(.04,.12,level)),${ro(hr.gold[2])},smoothstep(.13,.26,level)); gold=mix(gold,${ro(hr.gold[3])},smoothstep(.30,.48,level)); col=mix(col,level*gold*(1.+.10*smoothstep(.12,.30,level)),uLeafGold*.85); }

  if(uLeafDusk>0.) { float dl=.008+.94*level; vec3 blue=mix(${ro(hr.dusk[0])},${ro(hr.dusk[1])},smoothstep(.02,.10,level)); blue=mix(blue,${ro(hr.dusk[2])},.35*step(.89,r1)*smoothstep(.05,.14,level)); col=mix(col,dl*blue,uLeafDusk*.92); }

  if(uLeafDay>0.) { float l=dot(col,vec3(.2126,.7152,.0722)); vec3 film=mix(mix(${ro(ia.shade)},${ro(ia.middle)},smoothstep(.055,.13,l)),${ro(ia.lit)},smoothstep(.16,.30,l)); col=mix(col,l*film,uLeafDay*mix(${ia.much[0].toFixed(2)},${ia.much[1].toFixed(2)},smoothstep(.07,.20,l)))*(1.+${ia.lift.toFixed(2)}*uLeafDay*smoothstep(.10,.28,l)); }


  float up_=smoothstep(.25,.55,vLeafThrough.y)*max(uLeafDay,uLeafGold);
  if(up_>0.) { float l=dot(col,vec3(.2126,.7152,.0722)), stack=1.-vLeafThrough.z; vec3 clear=mix(${ro(wi.through[1])},${ro(wi.gold)},uLeafGold);
    vec3 through=mix(${ro(wi.through[0])},clear,smoothstep(.08,.22,l))*l*(1.-.24*smoothstep(.18,.40,l))*(1.-.36*stack*smoothstep(.06,.16,l))*(1.-.34*line-.20*veins);
    col=mix(col,mix(${ro(wi.cool)}*l*1.06,through,smoothstep(.05,.13,l)),up_*mix(.88,.60,uLeafGold)); }
  outgoingLight=col;
}
`;function xd(e,{volume:t,sun:o,live:n,points:r,read:a,asked:i}){Object.assign(e.uniforms,{uLeafRim:M0,uLeafDusk:Tt,uLeafGold:Cs,uLeafDay:Ps,uOilSun:o,uOilLive:n,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(r?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+vd+M3+sd+dd+pd+fd+(r?i:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("(wpos-_leaf_pivot)",()=>"(leafRim(gl_VertexID,wpos,_leaf_pivot,_leaf_axis)-_leaf_pivot)").replace("#include <project_vertex>",()=>z0(r?aa.phone:aa.full,r)+`
#include <project_vertex>`),e.fragmentShader=(r?"":`#define LEAF_NEAR
`)+`uniform float uLeafDusk, uLeafGold, uLeafDay;
`+(r?"":a)+vd+id+hd+e.fragmentShader.replace("#include <opaque_fragment>",()=>z3(r)+`
#include <opaque_fragment>`)}var jt=512,L3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},T3=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],gd=e=>e-jt*Math.round(e/jt);function A3(e,t){let{ground:o,tones:n,knots:r,cracks:a,worn:i=0,bare:s}=L3[t],p=756,d=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,v=(f,l)=>f+(l-f)*d(),c=(f,l)=>{let _=l;for(let[w,E,g]of r){let S=gd(f-w)/(g*3.4),y=gd(l-E);_+=Math.sign(y||1)*g*1.05*Math.exp(-S*S)*Math.exp(-Math.abs(y)/(g*1.7))}return _},h=(f,l,_)=>{for(let w of[-jt,0,jt])for(let E of[-jt,0,jt])if(!(f.every(([g,S])=>g+w<-20||S+E<-20)||f.every(([g])=>g+w>jt+20)||f.every(([,g])=>g+E>jt+20))){e.beginPath(),f.forEach(([g,S],y)=>e.lineTo(g+w,S+E-l(y)/2));for(let g=f.length-1;g>=0;g--)e.lineTo(f[g][0]+w,f[g][1]+E+l(g)/2*_);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,jt,jt);for(let[f,l,_,w,E,g]of T3)for(let S=0;S<f;S++){let y=d()*jt,m=d()*jt,x=v(l,_),M=v(w,E),b=(d()-.5)*5,k=9;e.fillStyle=`rgba(${n[Math.floor(d()*n.length)]},${(g*v(.55,1)).toFixed(2)})`,h(Array.from({length:k+1},(z,u)=>{let L=y+(u/k-.5)*x;return[L,c(L,m+b*(u/k-.5))]}),z=>M*Math.sin(Math.PI*(.06+.88*z/k))**.6,1)}for(let f=0;f<i;f++){let l=d()*jt,_=d()*jt,w=v(40,120),E=v(3,14);for(let g=0;g<26;g++){let S=d()+d()-1,y=d()+d()-1,m=v(10,62)*(1-.5*Math.abs(y)),x=v(.5,1.7),M=l+S*w,b=_+y*E;e.fillStyle=`rgba(${s[Math.floor(d()*s.length)]},${v(.35,.8).toFixed(2)})`,h(Array.from({length:6},(k,z)=>[M+(z/5-.5)*m,b+(d()-.5)*.7]),k=>x*Math.sin(Math.PI*(.08+.84*k/5)),1)}}for(let[f,l,_]of r)for(let w=5;w>0;w--)e.fillStyle=w>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(f+w*.4,l,_*w*.22,_*w*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[f,l,_]of a){let w=0,E=26,g=Array.from({length:E+1},(y,m)=>{let x=f+(m/E-.5)*_;return d()<.34&&(w+=(d()-.5)*3.4),[x,c(x,l+w+(m/E-.5)*9)]}),S=g.map((y,m)=>Math.max(.35,Math.sin(Math.PI*m/E)*v(.8,2.5)));h(g,y=>S[y],1)}}var L0={};function yd(e){if(L0[e])return L0[e];let t=document.createElement("canvas");t.width=t.height=jt,A3(t.getContext("2d"),e);let o=L0[e]=new Uf(t);return o.name="painted "+e,o.wrapS=o.wrapT=kf,o.colorSpace=zo,o}var He={keep:.8,least:.4,own:1.14,near:17,far:26,middle:[30.5,9.6,-3],round:[8,13],deep:[4.2,2.2],grown:.08,edge:[.03,.2],clear:[.07,.19]},R3=[...en[0],...sa],D3=[0,9,13,9,14,13,9,10,14,10,15,14,10,11,15,11,1,15],B3=[R3,D3,en[1],en[2]],Va=12,ao=256,Mt=e=>{let t=String(e);return t.includes(".")?t:t+"."},T0=e=>{let t=e>>2,o=t%(ao/2)*2+(e&1);return(Math.floor(t/(ao/2))*2+(e>>1&1))*ao+o},N3=`ivec2(((i>>2)%${ao/2})*2+(i&1),((i>>2)/${ao/2})*2+((i>>1)&1))`,$a=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)},H3=`uniform vec3 uLeafView;
float leafSize(vec3 at,float seed,vec3 eye){
  float share=mix(uLeafView.x,${Mt(He.least)},smoothstep(uLeafView.y,uLeafView.z,distance(at,eye))), more=(share-${Mt(He.least)})/${Mt(+(He.keep-He.least).toFixed(3))};
  return mix(uLeafScale,${Mt(He.own)},more)*(seed<${Mt(He.least)}?1.:clamp((share-seed)/${Mt(He.grown)},0.,1.));
}
`;function W3(e){let t=Math.max(e-4.6,1.5)+He.deep[0];return{near:He.keep+(He.least-He.keep)*$a(He.near,He.far,e),from:t,to:t+He.deep[1]}}var O3=(e,t)=>e.replace(/^[ \t]*#include <(?!common>)[^>]*>/gm,"").replace("#include <common>",()=>Of.common).replace(/\b(attribute|varying) /g,"")+H3+`
layout(location=0) out highp vec4 A; layout(location=1) out highp vec4 B; layout(location=2) out highp vec4 C; layout(location=3) out highp vec4 D;
uniform sampler2D uLeafRest, uLeafWanted; uniform vec3 uLeafEye; uniform float uLeafFirst;
#define cameraPosition uLeafEye
#define inverseTransformDirection(v,m) (v)
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy);

  if(texelFetch(uLeafWanted,c,0).r<.5){ A=B=C=D=vec4(0.); return; }
  _tree_id=uLeafFirst+float(((c.y>>1)*${ao/2}+(c.x>>1))*4+(c.y&1)*2+(c.x&1)); vec2 uv=vec2(.5); vec4 rest=texelFetch(uLeafRest,c,0);
  vec3 pivot=_leaf_pivot, anchor=treeAnchor(pivot); mat3 m=trunkRotation(anchor.y)*boughRotation()*shootRotation()*leafMotion(); vec3 now=moveTrunk(moveBranch(pivot),anchor), transformedNormal=m*rest.xyz;
  float w=.5*sqrt(max(.04,1.+m[0][0]+m[1][1]+m[2][2])), size=1.06*leafSize(pivot,_leaf_seed,uLeafEye)*leafUnder(pivot);

  float front=(mix(uLeafView.x,${Mt(He.least)},smoothstep(uLeafView.y,uLeafView.z,distance(pivot,uLeafEye)))-${Mt(He.least)})/${Mt(+(He.keep-He.least).toFixed(3))};
  size*=mix(1.,smoothstep(${He.edge.map(Mt)},abs(dot(rest.xyz,normalize(uLeafEye-pivot)))),front);

  float half_=(uLeafView.x-${Mt(He.least)})/${Mt(+(He.keep-He.least).toFixed(3))}, off=4.*half_*(1.-half_)*step(fract(_leaf_seed*91.7),${Mt(He.clear[0])})*smoothstep(.45,.8,canopySkin(pivot));
  now+=off*${Mt(He.clear[1])}*(.5+fract(_leaf_seed*37.3))*normalize(pivot-vec3(${He.middle.map(Mt)}));
  vShCoord=uShMatrix*vec4(now+m*normalize(_leaf_axis)*.12,1.);
${z0(t,!0).replace(/^\{/,"").replace(/\}\s*$/,"")}
  A=vec4(vec3(m[1][2]-m[2][1],m[2][0]-m[0][2],m[0][1]-m[1][0])/(4.*w),w)*sqrt(size); B=vec4(now-pivot,vLeafLie.w); C=vLeafShade;
  D=vec4(vLeafThrough.x,mod(vLeafOwn.z,4.)>2.?-1.-vLeafThrough.z:vLeafThrough.z,vLeafLie.x,floor(clamp(vLeafOwn.w,0.,1.)*63.)+min(vLeafLie.z*.5,.98));
}
`,P3=`#include <common>
#include <fog_pars_vertex>
attribute float _tree_id; varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
uniform highp sampler2D uLeafRest, uLeafSeat, uLeafA, uLeafB, uLeafC, uLeafD; uniform float uLeafFirst, uOilLive; uniform vec3 uOilSun;
${E0}void main(){
  int i=int(_tree_id-uLeafFirst+.5); ivec2 c=${N3}; vec4 seat=texelFetch(uLeafSeat,c,0), a=texelFetch(uLeafA,c,0), b=texelFetch(uLeafB,c,0), d=texelFetch(uLeafD,c,0);
  vec3 v=position-seat.xyz, to=seat.xyz-cameraPosition; float away=length(to), ${k0}, found=step(d.y,-.5); to/=away;
  vec3 transformed=seat.xyz+b.xyz+v*(a.w*a.w-dot(a.xyz,a.xyz))+2.*(a.xyz*dot(a.xyz,v)+a.w*cross(a.xyz,v));
  vLeafShade=texelFetch(uLeafC,c,0); vLeafThrough=vec4(d.x,to.y,found>.5?-1.-d.y:d.y,smoothstep(.30,.88,dot(to,normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)))));
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,.5+seat.w+2.*found+4.*floor(crownPatch(seat.xyz)*15.99),floor(d.w)/63.); vLeafLie=vec4(d.z,near,2.*fract(d.w),b.w);
  vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
}
`,wd=(e,t,o)=>{let n=new Ro(e,t,o,un,As);return n.magFilter=n.minFilter=ko,n.needsUpdate=!0,n},A0=new WeakMap;function R0(e){if(A0.has(e))return A0.get(e);let t=C3(e.getContext());return A0.set(e,t),t}function C3(e){if(!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float"))||e.getParameter(e.MAX_DRAW_BUFFERS)<4)return!1;let t=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.TEXTURE_BINDING_2D),n=e.createFramebuffer(),r=[];e.bindFramebuffer(e.FRAMEBUFFER,n);for(let i=0;i<4;i++){let s=e.createTexture();r.push(s),e.bindTexture(e.TEXTURE_2D,s),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,4,4),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+i,e.TEXTURE_2D,s,0)}let a=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,t),e.bindTexture(e.TEXTURE_2D,o),e.deleteFramebuffer(n);for(let i of r)e.deleteTexture(i);return a}function bd(e){let t=kn.along.length,o=e.geometry,{rows:n,ids:r}=o.userData.treeRows,a=r.count/t,i=r.getX(0),s=2*Math.ceil(a/(2*ao)),p=new Float32Array(a*4),d=new Float32Array(ao*s*4),v=new Float32Array(ao*s*4),c=Math.ceil(a/Va),h=new Float32Array(c*4),f=o.attributes.normal;for(let I=0;I<a;I++){let Z=(i+I)*20+12,ne=Math.hypot(f.getX(I*t),f.getY(I*t),f.getZ(I*t))||1,J=[n[Z],n[Z+1],n[Z+2],n[Z+6]];p.set(J,I*4),d.set(J,T0(I)*4),v.set([f.getX(I*t)/ne,f.getY(I*t)/ne,f.getZ(I*t)/ne,0],T0(I)*4)}for(let I=0;I<c;I++){let Z=I*Va,ne=Math.min(a,Z+Va),J=[0,0,0],re=0;for(let X=Z;X<ne;X++)for(let te=0;te<3;te++)J[te]+=p[X*4+te]/(ne-Z);for(let X=Z;X<ne;X++)re=Math.max(re,Math.hypot(p[X*4]-J[0],p[X*4+1]-J[1],p[X*4+2]-J[2]));h.set([...J,re+.45],I*4)}let l=new Uint8Array(ao*s).fill(255),_=new Ro(l,ao,s,Lf,Yo);_.needsUpdate=!0;let w=new Ve,E=new we(new Uint32Array(a*30),1);for(let I of["position","uv","_tree_id"])w.setAttribute(I,o.attributes[I]);w.setIndex(E),w.userData.dynamic=!0,w.boundingSphere=o.boundingSphere,w.boundingBox=o.boundingBox,w.setDrawRange(0,0);let g=new mn(ao,s,{count:4,type:Zo,format:un,minFilter:ko,magFilter:ko,depthBuffer:!1}),[S,y,m,x]=g.textures,M={uLeafRest:{value:wd(v,ao,s)},uLeafSeat:{value:wd(d,ao,s)},uLeafWanted:{value:_},uLeafFirst:{value:i},uLeafA:{value:S},uLeafB:{value:y},uLeafC:{value:m},uLeafD:{value:x},uLeafEye:{value:new j},uLeafView:{value:new j}},b=e.material.clone(),k=new Ao,z=new Hf,u=new Ae(new To(2,2));u.frustumCulled=!1,k.add(u);let L=null,T=!1;b.name="crown view",b.customProgramCacheKey=()=>"crown-view",b.onBeforeCompile=(I,Z)=>{e.material.onBeforeCompile(I,Z);let ne=I.vertexShader.slice(0,I.vertexShader.indexOf("void main() {"));Object.assign(I.uniforms,M),L||=new Et({glslVersion:za,uniforms:I.uniforms,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:O3(ne,`mix(${Mt(aa.phone)},${Mt(aa.view)},(uLeafView.x-${Mt(He.least)})/${Mt(+(He.keep-He.least).toFixed(3))})`),depthTest:!1,depthWrite:!1,blending:wf}),u.material=L,I.vertexShader=P3,I.fragmentShader=`#define LEAF_NEAR
`+I.fragmentShader};let R=new Ae(w,b);R.name="crown view",R.visible=!1,R.castShadow=!1,R.renderOrder=e.renderOrder,e.add(R);let A=new j,D=new j(1e6,0,0),B=new j,P=new j,O=new Float32Array(c),W=new Uint32Array(c),C=new Uint32Array(66),q=new ot,$=new Me,V={mesh:R,paper:g,uniforms:M,on:!1,leaves:0,built:0,update:N};function H(I){if(!L)return;let Z=I.getRenderTarget(),ne=I.autoClear;I.getViewport(q),I.getSize($),I.autoClear=!1;try{I.setRenderTarget(g),I.render(k,z),T=!0}finally{I.setRenderTarget(Z),I.autoClear=ne}}function N(I,Z){e.worldToLocal(A.copy(I.position));let[ne,J,re]=He.middle,X=Math.hypot(A.x-ne,A.y-J,A.z-re),te=W3(X);if(V.on=!!L&&X<He.far,M.uLeafEye.value.copy(A),M.uLeafView.value.set(te.near,te.from,te.to),T||H(Z),!V.on)return D.x=1e6,!1;I.getWorldDirection(B);let ce=I.projectionMatrix.elements,Q=ce[5]+7*ce[0];if(A.distanceToSquared(D)<.06&&B.dot(P)>.9962&&Q===V.lens)return V.leaves&&H(Z),!0;D.copy(A),P.copy(B),V.lens=Q,V.built++,I.updateMatrixWorld();let oe=I.matrixWorldInverse.elements,ee=[ce[0],ce[5]].map(ae=>{let le=Math.min(Math.atan(1/ae)+.157,1.5);return[Math.cos(le),Math.sin(le)]}),Y=Math.max(X-6.5,0),ie=64/13,de=0;C.fill(0);for(let ae=0;ae<c;ae++){let le=h[ae*4],ke=h[ae*4+1],ye=h[ae*4+2],Pe=h[ae*4+3],Te=Math.hypot(le-A.x,ke-A.y,ye-A.z);if(O[ae]=-1,Te>Pe+1.2){let _e=Math.abs(oe[0]*le+oe[4]*ke+oe[8]*ye+oe[12]),Ee=Math.abs(oe[1]*le+oe[5]*ke+oe[9]*ye+oe[13]),tt=-(oe[2]*le+oe[6]*ke+oe[10]*ye+oe[14]);if(_e*ee[0][0]-tt*ee[0][1]>Pe||Ee*ee[1][0]-tt*ee[1][1]>Pe)continue}let Re=Math.min(63,Math.max(0,(Te-Y)*ie|0));O[ae]=Re,C[Re+1]++}for(let ae=0;ae<64;ae++)C[ae+1]+=C[ae];let he=C[64];for(let ae=0;ae<c;ae++)O[ae]>=0&&(W[C[O[ae]]++]=ae);let ue=E.array,K=$a(20,He.far-.5,X);V.leaves=0,l.fill(0),_.needsUpdate=!0;for(let ae=0;ae<he;ae++)for(let le=W[ae]*Va,ke=Math.min(a,le+Va);le<ke;le++){let ye=p[le*4+3];if(ye>te.near+.03)continue;let Pe=p[le*4]-A.x,Te=p[le*4+1]-A.y,Re=p[le*4+2]-A.z,_e=Math.sqrt(Pe*Pe+Te*Te+Re*Re),Ee=te.near+(He.least-te.near)*$a(te.from,te.to,_e-.3);if(ye>Ee+.012)continue;let tt=_e+(X-_e)*K,$e=ye/Ee,Xe=$a(14,21,tt)+$a(18,30,tt),Gt=Xe>$e?Xe-1>$e?3:2:_e<He.round[0]+(He.round[1]-He.round[0])*$e?0:1;if(Gt===3&&$e>x0&&K>.5)continue;let _t=B3[Gt],Ot=le*t;for(let Pt=0;Pt<_t.length;Pt++)ue[de++]=Ot+_t[Pt];l[T0(le)]=255,V.leaves++}return w.setDrawRange(0,de),E.clearUpdateRanges(),E.addUpdateRange(0,de),E.needsUpdate=!0,V.leaves&&H(Z),!0}return V}var _d=`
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
`;var{sin:Sd,cos:D0,tan:B0,abs:N0,min:ja,max:Ed}=Math,Oe=(e,t,o)=>new j(e,t,o),jn=.3176,Ka=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Md=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Nt={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Kt={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},it={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Xt={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},F3=90,I3=hn;function kd(e=Oe(1,1,1),t=!1,o=()=>it.foot,n=null){let{piece:r,laid:a,iron:i,bolt:s,mesh:p}=Vr(e,t,F3),d=["","seat0","seat1","seat2","slat0","slat1","slat2","upright0","upright1","rail0","rail1","leg0","leg1","leg2","leg3","stretcher0","stretcher1"],v=(E,g,S,y,m,x,M)=>n?.[d[E]]?a(E,g,S,y,n[d[E]],m,x,M):r(E,g,S,y,m,x,M),c=Oe(1,0,0),h=Oe(0,D0(jn),-Sd(jn));Ka.forEach((E,g)=>v(1+g,Oe(-E.l+.004*g,E.y,E.z),Oe(E.l-.003*g,E.y,E.z),Oe(0,0,1),E.w,E.t,{r:.014,rows:26,dark:(S,y,m,x)=>{let M=x>.3?g<2:x<-.3?g>0:!1,b=(y+E.t)/(2*E.t);return(M?1-.72*ja(1,b*1.8):1)*(y>0?.72:1)}})),Md.forEach((E,g)=>v(4+g,Oe(-E.l,E.y,E.z),Oe(E.l,E.y,E.z),h,E.w,E.t,{r:.014,rows:g?26:46,dark:(S,y,m,x)=>x<-.3&&g<2?.62:x>.3&&g>0?.8:1}));for(let E of[-1,1]){let g=B0(jn),S=y=>Oe(E*Nt.x,y,Nt.z0-g*1.013*y);v(E>0?7:8,S(Nt.y[0]),S(Nt.y[1]),c,Nt.w,Nt.t,{rows:14,r:.013,dark:(y,m,x,M,b)=>((Nt.y[0]+Nt.y[1])/2+x*D0(jn)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),v(E>0?9:10,Oe(E*Kt.x,Kt.y,Kt.z[0]),Oe(E*Kt.x,Kt.y,Kt.z[1]),c,Kt.w,Kt.t,{rows:8,dark:()=>.62}),it.z.forEach(([y,m],x)=>{let M=u=>Oe(E*it.x,u,y+m*(it.from-u)),b=()=>{let u=it.foot;for(let L=0;L<4;L++)u=Ed(it.foot-.6,ja(it.foot,o(E*it.x,y+m*(it.from-u))-.05));return u},k=b(),z=M(it.top).distanceTo(M(k))/2;v(11+x*2+(E>0?0:1),M(it.top),M(k),c,it.w,it.t,{rows:8,r:.013,dark:(u,L,T)=>.66+.34*ja(1,(T+z)/.1)})}),v(E>0?15:16,Oe(E*Xt.x,Xt.y,Xt.z[0]),Oe(E*Xt.x,Xt.y,Xt.z[1]),c,Xt.w,Xt.t,{rows:7,r:.01,caps:[0,0],dark:(y,m,x)=>N0(x)>.3?.6+.34*ja(1,Ed(0,(N0(x)-.342+.373*m)/.01)):.7+.3*ja(1,(.2875-N0(x)-.055)/.05)})}let f=(E,g,S,y=0)=>{if(!n?.bolt)return s(E,g,S);i(E,g,S,n.bolt),y&&i(E.clone().addScaledVector(g,-y),g.clone().negate(),S+40,n.nut)},l=0,_=Oe(0,Sd(jn),D0(jn));for(let E of[-1,1]){for(let[g,S]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let y of S)f(Oe(E*(.872+.006*I3(l)),Ka[g].y+Ka[g].t-4e-4,Ka[g].z+y),Oe(0,1,0),l++,2*Ka[g].t+2*Kt.t-8e-4);Md.forEach((g,S)=>{for(let y of S<2?[-.055,.055]:[0]){let m=Oe(E*Nt.x,g.y,g.z).addScaledVector(h,y).addScaledVector(_,g.t-4e-4),x=Oe(E*Nt.x,m.y,Nt.z0-B0(jn)*1.013*m.y);f(m,_,l++,Nt.t-x.sub(m).dot(_))}});for(let g of[-.288])for(let[S,y]of it.z)f(Oe(E*(it.x+it.w-4e-4),g,S+y*(it.from-g)),Oe(E,0,0),l++,it.x+it.w-Kt.x+Kt.w-8e-4);if(n)f(Oe(E*(Nt.x+Nt.w-4e-4),Kt.y,Nt.z0-B0(jn)*1.013*Kt.y),Oe(E,0,0),l++,Nt.x+Nt.w-Kt.x+Kt.w-8e-4);else for(let g of[-.119,.426])f(Oe(E*(it.x+it.w-4e-4),Xt.y,g),Oe(E,0,0),l++)}n?.peg&&U3(n,a);let w=p();return w.computeBoundingSphere(),w.boundingBox=new Je(Oe(-1.081,-.841,-.567),Oe(1.08,.839,.564)).applyMatrix4(new Le().makeScale(1/e.x,1/e.y,1/e.z)),w}var q3=17,G3=21;function U3(e,t){let o=0,n=(Xt.z[0]+Xt.z[1])/2,r=e.stretcher0.marks.tenon;for(let a of[-1,1])it.z.forEach(([i,s],p)=>{let d=Oe(a*it.x,Xt.y,i+s*(it.from-Xt.y)),v=Oe(0,-1,s).normalize(),c=Oe(0,0,p?1:-1),h=e.peg.hl;t(q3+o,d.clone().add(Oe(-h,0,0)),d.clone().add(Oe(h,0,0)),Oe(0,1,0),e.peg,.0112,.0112,{dark:(E,g)=>Math.hypot(E,g)>.0088?.55:.94});let f=Oe(a*Xt.x,Xt.y,n+r[p]),l=e.wedge.hl,_=Oe(1,0,0).cross(v).normalize(),w=f.clone().addScaledVector(_.dot(c)>0?_:_.negate(),.0015-.0075);t(G3+o,w.clone().addScaledVector(v,-l),w.clone().addScaledVector(v,l),Oe(1,0,0),e.wedge,.0021,.0075,{dark:()=>.8}),o++})}var zd=$r+`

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
`;function Ld(e,t,o,n,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+zd+n+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var V3={desk:"8d1b91e0",light:"3a88e2ae"};function $3(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=([i,s])=>new Uint8Array(t,4+o+i,s),a={};for(let[i,s]of Object.entries(n)){let p=new Uint8Array(s.count*8);e.decodeVertexBuffer(p,s.count,8,r(s.at[0]));let d=new Uint16Array(p.buffer),v=new Uint8Array(s.count*4);e.decodeVertexBuffer(v,s.count,4,r(s.at[1]));let c=new Int8Array(v.buffer),h=new Uint8Array(s.tris*6);e.decodeIndexBuffer(h,s.tris*3,2,r(s.at[2]));let f=new Float32Array(s.count*3),l=new Float32Array(s.count*3),_=new Float32Array(s.count);for(let w=0;w<s.count;w++){for(let E=0;E<3;E++)f[w*3+E]=s.box[E][0]+d[w*4+E]/65535*s.box[E][1],l[w*3+E]=c[w*4+E]/127;_[w]=d[w*4+3]/65535*s.far}a[i]={pos:f,nor:l,end:_,index:new Uint16Array(h.buffer),hl:s.hl,marks:s.marks||{},tris:s.tris}}return a}function Td(e,t="./"){let o=e?"bench-light.bin":"bench.bin",n=V3[e?"light":"desk"];return(async()=>{let{MeshoptDecoder:r}=await Ne(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the bench's reader",Cn),a=typeof WebAssembly=="object"&&r.supported?r:(await Ne(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the bench's reader",Cn)).MeshoptDecoder,i=await Ne(()=>fetch(`${t}${o}?v=${n}`).then(s=>{if(!s.ok)throw new Error(`${o} ${s.status}`);return s.arrayBuffer()}),"the bench",Cn);return await a.ready,$3(a,i)})().catch(r=>(console.warn("the bench stays as it was cut:",r),null))}var{abs:vr,sin:bi,cos:Ad,pow:Rd,max:la}=Math;function Bd(e){let t=0;for(let o=0;o<e.count;o++){if(vr(e.getY(o))>.002)continue;let n=e.getX(o),r=e.getZ(o),a=At.x[n<0?0:1],i=At.z[r<0?0:1];vr(n-a)>.17||vr(r-i)>.13||(e.setX(o,a+(n<0?.082:-.082)),e.setZ(o,i+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var Nd={reach:.215,drop:.046},j3=(e,t)=>la(0,1+(e*.83+t*1.17)/Nd.reach);function Hd(e,t,o){let i=[],s=[];function p(f,l,_,w,E){let g=f*e*.5,S=l*o*.5,y=vr(g),m=vr(S),x=.082,M=la(0,y-e*.5+x),b=la(0,m-o*.5+x),k=1-x/la(x,Math.sqrt(M*M+b*b)),z=Math.exp(-10*(g-.034)*(g-.034)),u=Rd(la(0,l),6),L=(W,C)=>la(0,1-vr(g-W)/C),T=u*(.023*L(-.49,.094)+.012*L(-.254,.042)+.027*L(.49,.061)+.009*L(.394,.092)),R=.0016*bi(17*g+7*S)+.0012*bi(4*g-22*S+.7),A=Rd(vr(f),6),D=t*.5-w+R-.007*z-.003*u-T*E-Nd.drop*j3(g-e*.5,S-o*.5)*(w<.1?1:0),B=.001*Ad(32*g+3*S)+.001*bi(12*g+7*S),P=g-f*(_+M*k)-f*A*(.006+.003*Ad(14*S)+.001*bi(19*S+D*74)),O=S-l*(_+b*k)-u*(.006+.01*z+B+T*E*.69);return i.push(P,D,O),i.length/3-1}for(let f=0;f<=16;f++)for(let l=0;l<=36;l++){let _=p(2*l/36-1,2*f/16-1,.034,0,0);!l||!f||(l===1&&f===1||l===36&&f===16?s.push(_-37-1,_-1,_,_-37-1,_,_-37):s.push(_-37-1,_-1,_-37,_-37,_-1,_))}let d=[];for(let f=0;f<36;f++)d.push(f);for(let f=0;f<16;f++)d.push(f*37+36);for(let f=36;f>0;f--)d.push(592+f);for(let f=16;f>0;f--)d.push(f*37);let v=d;for(let[f,l,_]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let w=d.map(E=>p(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,f,l,_));for(let E=0;E<w.length;E++){let g=(E+1)%w.length;s.push(v[E],v[g],w[E],v[g],w[g],w[E])}v=w}let c=p(0,0,0,t,0);for(let f=0;f<v.length;f++)s.push(v[f],v[(f+1)%v.length],c);let h=new Ve;return h.setAttribute("position",new ht(i,3)),h.setIndex(s),h.computeVertexNormals(),h}var Dd=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(o=>{let n=String(o);return/\./.test(n)?n:n+"."}).join(",")})`).join(",")})`,K3=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],X3=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Wd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=n=>{t(n),n.vertexShader=`varying vec3 vStone;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),n.uniforms.uWoodTile=ut,n.uniforms.uCleanDay=Fr,n.uniforms.uNoSun=Tt,n.fragmentShader=Bt+`varying vec3 vStone; uniform float uCleanDay, uNoSun;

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
        const vec3 TREAD[8]=${Dd(K3)}, FRONT[8]=${Dd(X3)};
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
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var Od=`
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
}`;var Y3=`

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
}`,Z3=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function _i(e,t,o,n,r,a=null,i=!1){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),i&&(s.uniforms.uTimber=js(),s.uniforms.uWoodTile=ut,s.uniforms.uLanternOn=Gr,s.vertexShader=`varying vec3 vPlank;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),s.fragmentShader=`uniform mat4 modelMatrix;
`+Ur+Ks+Z3+Y3+Bt+Od+r1+`varying vec3 vPlank;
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
        }`)),i&&(s.uniforms.uGardenBrush=dn()),a&&(s.uniforms.uSillFlowerDetail={value:a},s.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v924-"+!!a+"-"+i}var{cos:Q3,sin:Si,PI:J3}=Math,e5=1.09;function Pd(){let e=Ws({lod:!0}),t=[],o=new to,n=new to,r=Do(0,0,0),a=(f,l,_)=>o.set(f).lerp(n.set(l),_),i=[{vertex:0,near:0,far:0}],s=0,p=0;function d(f,l,_=1,w=0,E=0,g=0,S=0){let y=e.point(r.set(f.x+s,f.y-p,f.z),l,_);return t.push(Math.round(127*w),Math.round(127*E),g,Math.round(125*Si(S*19.3))),y}e.grid(3,24,(f,l)=>{d(Do(3.71+1.91*f,e5+.007*Si(J3*l)+.0035*Si(41*f+4*l)+.003*Q3(29*l+23*f),-8.178+.332*l),a(4140828,5915949,Math.min(1,l*1.55)),.62+.17*Si(31*f+6*l),2*f-1,l,-85,0)},[3,3]);let v=ir.value?.wbox;for(let[f,l]of[[Ul,0],[5.838,.043]])i.push(e.mark()),s=f-Ul,p=l,v?J1(e,d,v,ir.value.wbox_far):Q1(e,d,a);let c=e.finish("The boxes under the windows");return c.geometry.setAttribute("floret",new Bf(new Int8Array(t),4,!0)),t5(c,i,e.mark()),c}function t5(e,t,o){let n=e.geometry,r=n.attributes.position,a=Do(0,0,0),i=Do(0,0,0),{near:s,far:p}=e.userData.lod,d=new Le,v=new Ut;for(let l=0;l<t.length;l++){let _=t[l],w=(t[l+1]??o).vertex;_.box=new Je;for(let E=_.vertex;E<w;E++)_.box.expandByPoint(a.fromBufferAttribute(r,E));_.box.expandByScalar(.1),_.wide=_.box.clone().expandByScalar(.15)}let c=!1,h=!1,f=null;e.onBeforeRender=(l,_,w)=>{if(n.drawRange.start||n.drawRange.count!==1/0||w.isArrayCamera||n.index!==s&&n.index!==p)return;i.setFromMatrixPosition(w.matrixWorld);let E=n.index===s?"near":"far";E==="near"&&t.every(M=>M.box.getCenter(a).applyMatrix4(e.matrixWorld).distanceToSquared(i)>36)&&(E="far",n.setIndex(p),h=!0),d.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse).multiply(e.matrixWorld),v.setFromProjectionMatrix(d);let g=0,S=t.length;f||=Xs(new Le);let y=!e.userData.seenThrough?.()&&f.from(a.copy(i).applyMatrix4(d.copy(e.matrixWorld).invert())),m=M=>!v.intersectsBox(M.box)||y&&f.self.hides(M.wide);for(;g<S&&m(t[g]);)g++;for(;S>g+1&&m(t[S-1]);)S--;if(!g&&S===t.length)return;let x=(t[g]??o)[E];n.setDrawRange(x,(t[S]??o)[E]-x),c=!0},e.onAfterRender=()=>{h&&n.setIndex(s),c&&n.setDrawRange(0,1/0),h=c=!1}}function Cd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=n=>{t(n),n.uniforms.uGardenBrush=dn(),n.uniforms.uWoodTile=ut,n.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),n.fragmentShader=Is+Bt+`varying vec4 vFloret;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>o()+"-window-box"}var Fd=mo.has("house");function Id(e,t,o,n,r,a,i=!1){let s=p=>new t.Color(...p.map(d=>d/255)).convertSRGBToLinear();e.onBeforeCompile=p=>{Object.assign(p.uniforms,{uTrowelTile:Oa.tile,uTrowelOn:Oa.on,uStackTile:ut,uNoSun:Tt,uStackHour:Ir,uStackPot:Da,uChimneySun:o,uChimneyLive:a,uChimneyLit:{value:s(i?[103,106,98]:Fd?[152,120,92]:[169,155,128])},uChimneyShade:{value:s(i?[43,47,43]:Fd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:s(i?[147,151,149]:[197,177,151])},uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),p.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),p.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+gn+(i?"":q1)+r+p.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${i?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${i?"":hm+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);
   outgoingLight*=mix(vec3(1.),vec3(1.70,1.95,2.45),(1.-facing*visibility)*uChimneyLive*(1.-smoothstep(0.,.08,min(uStackHour,1.-uStackHour))));      // (by day: lime in the shade and not brown wood)`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+i}var qd=`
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
`;var Gd=`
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
`;var Ei=4,Mi=[128,64],o5=.68,{min:Xa,max:H0}=Math;function n5(){let[e,t]=Mi,o=e*Ei,n=new Uint8Array(o*t*2),r=977,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let i=0;i<Ei;i++){let s=new Float32Array(e*t),p=new Float32Array(e*t),d=26,v=Array.from({length:d},(c,h)=>{let f=(h+.5)/d-.5;return{order:a(),x:.5+.54*f+.05*(a()-.5),h:(1-1.5*f*f)*(.48+.47*a()),lean:.32*f+.14*(a()-.5),w:.01+.007*a(),g:a()}}).sort((c,h)=>c.order-h.order);for(let c of v)for(let h=0;h<t;h++){let f=(h+.5)/t,l=f/c.h;if(l>=1)break;let _=(c.x+c.lean*l*l)*e,w=c.w*e*(1-l**2.2)*(.7+.3*Xa(1,l*4)),E=Xa(1,H0(0,(.06+.84*l)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let g=H0(0,Math.floor(_-w-1));g<=Xa(e-1,Math.ceil(_+w+1));g++){let S=Xa(1,H0(0,w+.5-Math.abs(g+.5-_)))*Xa(1,.15+5*l),y=h*e+g;s[y]=s[y]*(1-S)+E*S,p[y]+=(1-p[y])*S}}for(let c=0;c<t;c++)for(let h=0;h<e;h++){let f=(c*o+i*e+h)*2;n[f]=Math.round(255*s[c*e+h]),n[f+1]=Math.round(255*p[c*e+h])}}return n}var W0=null;function $d(){if(W0)return W0;let e=new Ro(n5(),Mi[0]*Ei,Mi[1],Tf,Yo);return e.wrapS=e.wrapT=Ts,e.magFilter=eo,e.minFilter=Hr,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",W0={value:e}}var O0=.37,Ud=.145,Vd=.56,P0=2,jd=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${Ud.toFixed(3)}/rate,${(O0*P0).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(Mi[0]/Vd).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${P0-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/P0).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/O0).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${O0.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${Ud.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${Vd.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/Ei).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/o5).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Kd=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var so={half:55,near:200,far:700},Xd={tan:.012,max:.5},ki=e=>e.toFixed(4),Yd=.85,Ya="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Zd=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${Yd.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(Yd/(2*so.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${ki(2*so.half)}/uShSize.x,rFar=${ki(Xd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${ki(so.far-so.near)}*${ki(Xd.tan)}/texM;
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
`,Yt=In+Is+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Zd}vec3 sceneShadeTint(float lit){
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
`,r5=`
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
`,a5=`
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
`,Kn=`
#ifdef SHADE_AT_POINTS
${In}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Zd}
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
`;function Wo(e,t,o,n,{wind:r=!1,turf:a=!1,glass:i=!1,roof:s=!1,bark:p=!1,soft:d=!1,stiff:v=!1,skim:c=!1,trim:h=!1,returns:f=!1,leafy:l=!1,low:_=!1,houseCentre:w=null,bank:E=null,ground:g=null,sward:S=!1,breeze:y=null}={}){S&&=!!(a&&g&&E&&y);let m=!!e.userData.glints,x=e.onBeforeCompile,M=e.customProgramCacheKey.bind(e);e.onBeforeCompile=b=>{x(b),(a||p||h)&&(b.uniforms.uGardenBrush=dn()),s&&(b.uniforms.uLimeTile=qr.lime),s&&(b.uniforms.uWoodTile=ut),b.vertexShader=b.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s&&(b.uniforms.uCleanDay=Fr),Object.assign(b.uniforms,{uSceneSun:t,uSceneLive:n,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),h&&(b.uniforms.uHouseCentre={value:w},b.uniforms.uTimber=js()),a&&g&&Object.assign(b.uniforms,g.uniforms),S&&(b.uniforms.uSward=$d(),b.uniforms.uGustDir=y.gust,b.uniforms.uWindMean=y.spd),a&&g&&E&&Object.assign(b.uniforms,{uSea:E.level,uBankTime:E.time,uBankLight:P1});let k=c&&E;k&&Object.assign(b.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let z=a&&g&&!r;b.vertexShader=(S?Kd:"")+(z?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Ya+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(s?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+b.vertexShader.replace("#include <project_vertex>",`${s?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${S?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${s?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${v?"+uSceneSun*.9":""},1.);`}
   ${z?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(v||c)&&(b.vertexShader=`uniform vec3 uSceneSun;
`+b.vertexShader),p&&(b.vertexShader=`varying vec3 vWoodRest;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),b.fragmentShader=`varying vec3 vWoodRest;
`+r5+a5+bm+_m+Sm+wm+b.fragmentShader,b.fragmentShader=b.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),b.uniforms.uBarkTile=Vn.tile,b.uniforms.uBarkOn=Vn.on,b.uniforms.uBarkDusk=Vn.dusk,b.uniforms.uBarkDay=Vn.day,b.uniforms.uBarkHour=Vn.hour);let u=a&&g?`uniform mat4 uShMatrix;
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
`:p?`uniform mat4 uShMatrix;
  float barkSoftShade(){
    vec3 c=vShCoord.xyz/vShCoord.w; if(uShOn<.01||c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    return sceneFilter(c,abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.),uShLite>.5?1.6:3.);
  }
`:"",T=`
   ${a&&g?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${p?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${a||p||l||m?"":`shFaces=${s?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${s?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&g?"apronShadow(vSceneGround)":c?"timberShadow()":p||v?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${S?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${a&&g?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&g?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${a&&g&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${p?`{ sceneVisibility*=1.-uSceneLive*trunkShade(vSceneWorld,sceneKey); float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
      float up=sceneFacing(vSceneNormal,sceneKey);${_?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${_?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${a?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${a?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${a&&g?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${f?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

      vec2 run_=vec2(along_,vSceneWorld.y+.3*dot(vSceneWorld.xz,vec2(.765,.644))); float pull_=hwNoise(run_*vec2(1.7,31.))*.65+hwNoise(run_*vec2(4.3,83.))*.35;
      outgoingLight*=mix(vec3(1.),mix(vec3(.42,.32,.25),vec3(.20,.145,.11),smoothstep(.44,.56,pull_)),1.-smoothstep(.007,.036,length(fwidth(run_)))); }`:""}
   ${h?`{ vec3 tn=normalize(vSceneNormal);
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
    ${mo.has("house")?dm:""}

    ${pm}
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
  `,R=i?"vec2 q = vGlassUv;":"#include <opaque_fragment>";b.fragmentShader=(S?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(h?Ks+" uniform vec3 uHouseCentre;":"")+(s?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+Zs+gn+qs+_1+Bt:"")+(f&&!s?gn:"")+`
`+Yt+(a&&g?vn+Gd:"")+(a&&g&&E?C1:"")+(S?jd:"")+(k?qd:"")+u+L+b.fragmentShader.replace(R,T+R)},e.customProgramCacheKey=()=>M()+"-scene-light-v713b-"+(s?"hw-":"")+(v?"stiff-":"")+(c?"skim-":"")+(l?"leafy-":"")+(_?"low-":"")+(m?"glints-":"")+(S?"sward-":"")+(f?"returns-":"")+[r,a,i,s,p,d,h,!!g,!!(a&&g&&E)].join("-"),e.needsUpdate=!0}function Qd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var zi=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Jd=Yt.slice(Yt.indexOf("vec3 sceneTurfTint("),Yt.indexOf("float sceneFacing("));var ep=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var s5=mo.has("house"),tp={front:4.24,rear:4.28};function op(e,t,o,n,r,a,i){let s=d=>new t.Color(...d.map(v=>v/255)).convertSRGBToLinear(),p={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:s(o.lit_srgb)},uFrontLit:{value:s(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:s(o.shade_srgb)},uRearShade:{value:s(o.rear_shade_srgb)},uPlasterMedian:{value:s(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:s([127,128,110])},uPlasterSun:n,uPlasterLive:i,uWallSun:Fn,uNoSun:Tt,uLanternOn:Gr,uCleanDay:Fr,uLimeTile:qr.lime,uWallTile:ut,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:Vt.rect,uHwOpenSpan:Vt.span,uHwOpenNo:Vt.no,uHwOpenKind:Vt.kind};Wa.sun=n,Wa.live=i,e.onBeforeCompile=d=>{Object.assign(d.uniforms,p),d.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Zs+qs+gn+um+Ur+ep+k1+t0+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+d.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${mm}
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

${cm}


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${s5?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${tp.rear},${tp.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var i5={z:.958,top:4.55},l5={z:.99,top:4.538};function np({v:e,tri:t,grain:o}){let n=Bo[0],r=(n.x[0]+n.x[1])/2,a=9794382,i=7096885,s=(h,f,l,_,w)=>{t(h,f,l,w),t(h,l,_,w)};function p(h,f,l,_,w,E,g,S,y,m,x=!1){let M=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,L])=>{let T=u*w/2,R=L*E/2,A=h(f+T,l+R,_+z);return A.uv=x?[R+l,T+f+z,.8]:[T+f,R+l+z,.8],A}),b=M(0),k=M(g);o(z=>z.uv),s(...k,S),s(...b.slice().reverse(),y);for(let z=0;z<4;z++){let u=(z+1)%4;s(b[z],b[u],k[u],k[z],z===2?m:y)}o(null)}function d(h,f){let l=-6.91+.558*f,_=4.218,w=.683*f,E=(b,k=0)=>{let z=.043-k;return[h(l-z,_+k,b),h(l+z,_+k,b),h(l+z,_+.144,b),h(l-z,_+.144,b)]},g=E(.01),S=E(.244),y=E(.25,.005);for(let b of[0,1,3]){let k=(b+1)%4;o(z=>[z.z+w,(b?z.y:z.x)+.59*w,.8]),s(g[b],g[k],S[k],S[b],i),s(S[b],S[k],y[k],y[b],a)}let m=.33*Math.sin(f*2.64);o(b=>{let k=b.x-r-l,z=k/.038+m;return[w+1.6*k,.37*w+.87*(b.y-_)-.016*z*z,.9]});let x=y[0],M=y[3];for(let b=1;b<=4;b++){let k=y[0].clone().lerp(y[1],b/4),z=y[3].clone().lerp(y[2],b/4);s(x,k,z,M,a),x=k,M=z}o(null)}function v(){let h=(f,l,_)=>e(r+f,l,n.hinge[1]+_);for(let f=0;f<23;f++)d(h,f);c(e,i5)}function c(h,{z:f,top:l}){let _=-5.355,w=0;for(;_<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(w*2.39)),8.285-_),g=l+.006*Math.sin(w*1.73),S=.004*Math.sin(w*3.1+.6);p(h,_+E/2,(g+l-.08)/2,f-.03+S,E+.001,g-l+.08,.03,[10324588,10982517,9732452][w%3],8219731,11574396),_+=E,w++}p(h,1.465,l-.041,f-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:v,rear:()=>c((h,f,l)=>e(2.93-h,f,-7.025-l),l5)}}function rp(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),n=e.getY(t),r=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;n>r&&n>4.3&&e.setY(t,r)}}var zn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},ca={v:.508,height:.056,run:.42};function ap(e){let{position:t,uv:o}=e.attributes,n=e.index,r=new Set,a=new Set;for(let s=0;s<n.count;s+=3){let p=[n.getX(s),n.getX(s+1),n.getX(s+2)],d=p.every(v=>(t.getX(v)<-4.95||t.getX(v)>7.87)&&t.getY(v)>4.3&&o.getY(v)>.74&&o.getY(v)<.775);p.forEach(v=>(d?r:a).add(v))}let i=0;for(let s of r)if(!a.has(s)){let p=t.getX(s),d=t.getY(s),v=t.getZ(s),c=d+.8167*Math.abs(v+3.5125)-8.057,h=Math.min(1,Math.max(0,p<0?-4.98-p:p-7.91)/.4);o.setXY(s,v*ca.run,ca.v+ca.height*Math.min(1,Math.max(0,h>.9?.5+c*3.2:h*.5))),i++}return{count:i,shared:r.size-i}}function sp(e){let{position:t,uv:o}=e.attributes,n=e.index,r=h=>{let f=t.getX(h),l=t.getY(h),_=t.getZ(h);return(f<zn.x[0]||f>zn.x[1])&&l>zn.y[0]&&l<zn.y[1]&&_>zn.z[0]&&_<zn.z[1]},a=h=>t.getX(h)>7.89&&t.getY(h)>.004&&t.getY(h)<.09&&t.getZ(h)>-5.85&&t.getZ(h)<-4.57,i=h=>t.getX(h)>7.88&&t.getX(h)<7.915&&t.getZ(h)>.705&&t.getZ(h)<.74&&t.getY(h)>3.9&&t.getY(h)<4.74,s=new Set,p=new Set,d=0,v=0;for(let h=0;h<n.count;h+=3){let f=[n.getX(h),n.getX(h+1),n.getX(h+2)];if(f.every(a)){for(let _=1;_<3;_++)n.setX(h+_,f[0]);d++}if(f.every(i)){for(let _=1;_<3;_++)n.setX(h+_,f[0]);v++}let l=f.every(r)?s:p;f.forEach(_=>l.add(_))}let c=0;for(let h of s)if(!p.has(h)){let f=t.getX(h),l=t.getY(h),_=t.getZ(h);o.setXY(h,(f+_)*ca.run,ca.v+ca.height*(l-zn.y[0])/(zn.y[1]-zn.y[0])),c++}return{count:c,shared:s.size-c,planks:d,ribbons:v}}function ip(e,t,o,n=[],r=!1,a=!0){let i=(b,k,z)=>new e.Vector3(b,k,z),s=[],p=[],d=[],v=null;function c(b,k,z,u){let L=new e.Color(u);for(let T of[b,k,z])s.push(T.x,T.y,T.z),p.push(L.r,L.g,L.b),v?d.push(...v(T)):d.push(0,0,0)}function h(b,k,z,u){let L=k.clone().sub(b).normalize(),T=L.clone().cross(Math.abs(L.z)<.9?i(0,0,1):i(0,1,0)).normalize(),R=L.clone().cross(T),A=D=>T.clone().multiplyScalar(z*Math.cos(D*Math.PI/3)).addScaledVector(R,z*Math.sin(D*Math.PI/3));for(let D=0;D<6;D++){let B=A(D),P=A(D+1),O=b.clone().add(B),W=k.clone().add(B),C=b.clone().add(P),q=k.clone().add(P);c(O,C,W,u),c(C,q,W,u),c(k,W,q,u)}}function f(b){let k=new e.BufferGeometry;k.setAttribute("position",new e.Float32BufferAttribute(s,3)),k.setAttribute("color",new e.Float32BufferAttribute(p,3)),k.computeVertexNormals(),k.computeBoundingBox(),k.computeBoundingSphere();let z=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});k.setAttribute("mill",new e.Float32BufferAttribute(d,3)),z.customProgramCacheKey=()=>"painted-sills",z.onBeforeCompile=L=>{L.uniforms.uWoodTile=ut,L.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),L.fragmentShader=Bt+`varying vec3 vMill;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(z),Zr(z);let u=new e.Mesh(k,z);return u.name=b,u.userData.doorHardware=!1,u.userData.houseWarp=!0,u.userData.keepPainted=!0,u.receiveShadow=!0,o.add(u),u}let l=b=>{let k=b.geometry.boundingBox;return k.max.x-k.min.x<k.max.z-k.min.z?"gable":k.min.z>-3.52?"front":"rear"},_=0;function w(b,k,z,{door:u,pair:L,wall:T,underEave:R,sunk:A=0}){let D=k/2,B=z/2,P=u?.092:.066,O=[4601385,11045210,7760717,11835493,5589042];function W(V,H,N,I,Z,ne,J,re=O){let X=Z/2,te=Math.min(.011,X*.42),ce=[[-X,ne],[-X,J-te],[-X+te,J],[X-te,J],[X,J-te],[X,ne]],Q=++_*.381;function oe(ie){return ce.map(([de,he])=>{let ue=V?b(H+de,N+ie,he):b(H+ie,N+de,he);return ue.boardUV=[ie+Q,de+he*.46+Q*.37,1],ue})}let ee=oe((V?-1:1)*I/2),Y=oe((V?1:-1)*I/2);v=ie=>ie.boardUV;for(let ie=0;ie<5;ie++)c(ee[ie],ee[ie+1],Y[ie],re[ie]),c(Y[ie],ee[ie+1],Y[ie+1],re[ie]),ie>0&&ie<5&&(c(ee[0],ee[ie],ee[ie+1],6047541),c(Y[0],Y[ie],Y[ie+1],7559744));v=null}let C=[3615524,7821113,5325358,8874305,4272676],q=D+(u?.006:-.025),$=2*(q+P);for(let V of[-1,1]){let H=V*(q+P/2);W(!0,H,0,z,P,-.028,.053-A),W(!0,V*(q+.008),0,z,.016,.049,.067,C);for(let N of[B-.072,.082-B])h(b(H,N,.05),b(H,N,.058),.007,5193004)}if(R)T==="front"?(W(!1,0,B+.028,$,.056,-.026,.065),_+=2,W(!1,0,B+.064,$+.056,.022,.008,.094,C)):(_+=3,W(!1,0,B+.069,$+.104,.022,.008,.118,C));else{if(W(!1,0,B+.031,$,.062,-.026,.064),W(!1,0,B+.069,$+.044,.018,-.019,.077,C),W(!1,0,B+.095,$+.106,.034,-.025,u?.16:.108),L&&W(!0,0,0,z,.082,-.012,.063),u||L)return;W(!1,0,B+.117,$+.119,.013,.008,.116,C)}for(let V of[-B*.685,B*.67]){let H=q-.011;h(b(H,V-.042,.071),b(H,V+.042,.071),.012,5784622),h(b(H,V+.028,.071),b(H,V+.043,.071),.013,12095838)}if(T==="front"){W(!1,0,-B-.026,$,.055,-.026,.053);return}W(!1,0,-B-.063,$-.071,.072,-.032,.054,C),W(!1,0,-B-.015,$+.102,.049,-.036,.157),W(!1,0,-B-.047,$+.067,.017,.021,.135,C);for(let V of[-1,1]){let H=V*(D-.053),N=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],I=J=>N.map(([re,X])=>b(H+J*.025,re-B,X)),Z=I(-1),ne=I(1);for(let J=1;J<Z.length;J++)c(Z[J-1],ne[J-1],Z[J],5323305),c(ne[J],ne[J-1],Z[J],6769974),J>1&&(c(Z[0],Z[J-1],Z[J],5654063),c(ne[0],ne[J-1],ne[J],8480330))}}let E={front:"front",rear:"back"};function g(b,k){let z=l1.findIndex(([u,L,T,R,A])=>{let D=b==="gable"?k.z:k.x;return(b==="gable"?(u==="east"||u==="west")&&u==="east"==k.x>1.47:u===E[b])&&D>L-.01&&D<T+.01&&k.y>R&&k.y<A});return z<0?null:ir.value?.[u1(z)+(a?"":"_far")]??null}let S={11:[4601385,9072976,11835493],12:[6642800,9076104,10916995],13:[4864555,9072976,10783328],14:[4075558,9072976,11046498],15:[4601385,9072976,11835493],16:[4864555,8021064,11046498]};function y({pos:b,made:k,index:z}){let u=R=>{let A=i(b[R*3],b[R*3+1],b[R*3+2]);return A.boardUV=[k[R*3],k[R*3+1]*2.2,1],A},L=i(),T=i();v=R=>R.boardUV;for(let R=0;R<z.length;R+=3){let A=u(z[R]),D=u(z[R+1]),B=u(z[R+2]),P=L.subVectors(D,A).cross(T.subVectors(B,A)).normalize(),O=Math.round(k[z[R]*3+2]),[W,C,q]=S[O]??S[11],$=new e.Color(P.y<-.55?W:P.y>.55?q:C);P.y>-.55&&P.y<.55&&$.lerp(new e.Color(W),.35*Math.max(0,-P.y)/.55).lerp(new e.Color(q),.25*Math.max(0,P.y)/.55);let V=v;O===12&&(v=null),c(A,D,B,$.getHex()),v=V}v=null}function m(b,k,z){let u=k/2,L=z/2,T=u-.025-.011;for(let R of[-L*.685,L*.67])h(b(T,R-.042,.03),b(T,R+.042,.03),.012,5784622),h(b(T,R+.028,.03),b(T,R+.043,.03),.013,12095838)}let x=np({v:i,tri:c,grain:b=>{v=b}}),M={};for(let b of[...n].sort((k,z)=>l(k).localeCompare(l(z)))){let O=function(q,$,V,H,N){let I=V*.5,Z=[[-H,-.003],[-H,N-.005],[-H*.65,N],[H*.65,N],[H,N-.005],[H,-.003]],ne=Z.map(([X,te])=>q?P($+X,-I,te):P(-I,$+X,te)),J=Z.map(([X,te])=>q?P($+X,I,te):P(I,$+X,te)),re=q?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let X=0;X<5;X++)c(ne[X],ne[X+1],J[X],re[X]),c(J[X],ne[X+1],J[X+1],re[X])},k=l(b),z=M[k]??={start:s.length/3,count:0};if(!z.count&&r&&k!=="gable"){k==="front"?x.porch():x.rear();let q=Bo[k==="front"?0:1];w(($,V,H)=>i((q.x[0]+q.x[1])/2+q.side*$,(q.y[0]+q.y[1])/2+V,q.hinge[1]+q.side*H),q.x[1]-q.x[0],q.y[1]-q.y[0],{door:!0,sunk:k==="rear"?.035:0})}let u=b.geometry.boundingBox,L=u.getCenter(i()),T=u.getSize(i()),R=T.z>T.x,A=R?i(Math.sign(L.x-1.47),0,0):i(0,0,Math.sign(L.z+3.52)),D=i(0,1,0).cross(A),B=Math.max(T.x,T.z),P=(q,$,V)=>L.clone().addScaledVector(D,q).addScaledVector(A,V).setY(L.y+$);h(P(-.038,.005,.036),P(.022,.005,.036),.009,6705206),h(P(.018,.005,.036),P(.03,.028,.04),.01,11962696),O(!0,0,.94*T.y,.016*B,.026),O(!1,0,.91*B,.009*T.y,.02);for(let q of[-1,1])O(!0,q*.452*B,.94*T.y,.012*B,.022),O(!1,q*.462*T.y,.92*B,.008*T.y,.023);let W=k==="rear"&&L.y<2.4&&L.x>3,C=g(k,L);C?(W?L.x<4.666&&y(C):m(P,B,T.y),W||y(C)):W?L.x<4.666&&w((q,$,V)=>P(q-B*.5,$,V),2*B,T.y,{pair:!0}):w(P,B,T.y,{wall:k,underEave:!R&&L.y>2.4}),z.count=s.length/3-z.start}s.length&&(f("window_beads").userData.sashRanges=M)}var{sin:Oo,cos:xr,PI:tn,min:fa,max:Li,hypot:lp}=Math,C0=2*tn,up=100,mp=200,c5={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Ce=c5,F0={front:{planks:[.212,.222,.236,.216,.206],straps:[.268,1.622],ledge:.062,light:Gl.front,hand:[.962,.985],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:Gl.rear,hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},dp=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function pp(e,t){let[o,n]=dp(t),r=(d,v,c)=>[t.x[0]+d,t.y[0]+v,t.hinge[1]+t.side*c],a=[],i=e.count;e.shift=d=>{let v=r(...d);return a.push(v),v};function s(d,v){let c=e.index.length,h=r(...d);v();let f=0;for(let l=c;l<e.index.length;l+=3){let[_,w,E]=[0,1,2].map(g=>a[e.index[l+g]-i].map((S,y)=>S-h[y]));f+=_[0]*(w[1]*E[2]-w[2]*E[1])+_[1]*(w[2]*E[0]-w[0]*E[2])+_[2]*(w[0]*E[1]-w[1]*E[0])}if(f<0)for(let l=c;l<e.index.length;l+=3){let _=e.index[l+1];e.index[l+1]=e.index[l+2],e.index[l+2]=_}}function p(d,[v,c],h,f,{r:l=.005,id:_=1,kind:w=Ce.wood,edges:E=[w,w],rows:g=4,dip:S=0,ends:y=!0}={}){let m=(h[0]+h[1])/2,x=(h[1]-h[0])/2,M=(v+c)/2,b=(R,A)=>S&&A>m?S*Li(0,1-((R-M)/(.4*(c-v)))**2)**2:0,k=(R,A,D)=>{let B=A-b(R,A);return d==="y"?[A,R,D]:[R,B,D]},z=l>0,u=z?[[[h[0]+l,f[1]],[h[1]-l,f[1]],w],[[h[1]-l,f[1]],[h[1],f[1]-l],Ce.arris],[[h[1],f[1]-l],[h[1],f[0]+l],E[1]],[[h[1],f[0]+l],[h[1]-l,f[0]],Ce.arris],[[h[1]-l,f[0]],[h[0]+l,f[0]],w],[[h[0]+l,f[0]],[h[0],f[0]+l],Ce.arris],[[h[0],f[0]+l],[h[0],f[1]-l],E[0]],[[h[0],f[1]-l],[h[0]+l,f[1]],Ce.arris]]:[[[h[0],f[1]],[h[1],f[1]],w],[[h[1],f[1]],[h[1],f[0]],E[1]],[[h[1],f[0]],[h[0],f[0]],w],[[h[0],f[0]],[h[0],f[1]],E[0]]],L=([R,A])=>[fa(h[1]-l,Li(h[0]+l,R)),fa(f[1]-l,Li(f[0]+l,A))],T=z?[[v,v+l,1,0],[v+l,c-l,g],[c-l,c,1,1]]:[[v,c,g]];e.id=_,s(k(M,m,(f[0]+f[1])/2),()=>{for(let[R,A,D]of u)for(let[B,P,O,W]of T)e.net(O,1,(C,q)=>{let $=[R[0]+(A[0]-R[0])*C,R[1]+(A[1]-R[1])*C],V=B+(P-B)*q;(W===0&&q===0||W===1&&q===1)&&($=L($)),e.put(k(V,...$),V-M,$[0]-m,W===void 0?D:Ce.arris)});if(y)for(let R of[v,c])e.net(1,1,(A,D)=>e.put(k(R,h[0]+l+A*2*(x-l),f[0]+l+D*(f[1]-f[0]-2*l)),A*2*x,D*(f[1]-f[0]),Ce.end));if(y){let R=e.index.length;for(let A=R-6;A<R;A+=3){let D=e.index[A+1];e.index[A+1]=e.index[A+2],e.index[A+2]=D}}})}return{W:o,H:n,at:r,solid:s,stock:p}}function cp(e,t,o){let{a:n,y:r,w:a,tall:i}=e,s=a+o;if(!i)return Array.from({length:t+1},(v,c)=>[n+s*xr(c/t*C0),r+s*Oo(c/t*C0)]);let p=Array.from({length:t-5},(v,c)=>[n+s*xr(c/(t-6)*tn),r+.04+s*Oo(c/(t-6)*tn)]),d=r-i-o;return[...p,p.at(-1),[n-s,d],[n-s,d],[n+s,d],[n+s,d],p[0]]}function f5(e,t,o){let n=F0[t.id],{W:r,H:a,solid:i,stock:s}=pp(e,t),p=-ql,d=o&&Or.value,v=0;n.planks.forEach((g,S)=>{let y=S===n.planks.length-1,m=y?r:v+g,x=.0011*Oo(S*2.4+1);s("y",[.004,a],[v,m],[p-x,x],{r:o?.0058:0,id:S+1,edges:[S?Ce.dark:Ce.wood,y?Ce.wood:Ce.dark],rows:4}),v=m});for(let[g,S]of n.straps.entries()){let y=(n.ledges||n.straps)[g];s("a",[.046,r-.046],[y-n.ledge,y+n.ledge],[p-.03,p+.001],{r:o?.009:0,id:8+g,rows:4});let m=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],x=o?m:m.filter((M,b)=>[0,1,4,6,9,11,13].includes(b));if(e.id=20+g,i([.11,S,-.002],()=>{for(let M=0;M<(o?4:1);M++)e.net(x.length-1,1,(b,k,z,u)=>{let[L,T]=x[u],R=fa(.0042,T*.45),A=.0062-.0016*L/.23,D=o?[[-T,-.002],[-T+R,A],[0,A+(L>.176?.0036:.0012)],[T-R,A],[T,-.002]][M+z]:[z?T:-T,.005];e.put([L,S+D[0],D[1]],L,D[0],Ce.iron)})}),d?i([0,S,0],()=>Cr(d.knuckle,([M,b,k])=>[M,S+b,k],e.put,e.index)):i([0,S,0],()=>e.turned([0,S,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Ce.iron,o?8:5)),o)for(let M of[.046,.118])i([M,S,.004],()=>e.turned([M,S,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Ce.iron,7));if(o)for(let M=0;M<5;M++){let b=.105+M*(r-.21)/4;i([b,y,p-.029],()=>e.turned([b,y,p-.029],[0,0,-1],[[0,.008],[.0046,0]],Ce.iron,6))}}if(d){e.id=10;let g=d["brace_"+t.id];i([r/2,a/2,p-.011],()=>Cr(g,([S,y,m])=>[S,y,p-m],e.put,e.index))}e.id=9,d?i([r/2,.03,.015],()=>{let{pos:g,index:S}=d.weather,y=[];for(let m=0;m<g.length;m+=3){let x=g[m]<0?.035+g[m]+.1:r-.01+g[m]-.1;y.push(e.put([x,g[m+1],g[m+2]],x-r/2,g[m+1],Ce.wood))}for(let m of S)e.index.push(y[m])}):s("a",[.035,r-.01],[.006,o?.056:.05],[0,.028],{r:o?.004:0,id:9,rows:o?3:1,ends:o});let{light:c}=n,h=o?c.tall?30:28:14;for(let[g,S]of[[.001,1],[p-.001,-1]]){e.id=30+S;let y=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],m=0,x=y.map(([z])=>cp(c,h,z));i([c.a,c.y,g],()=>e.net(y.length-1,x[0].length-1,(z,u,L,T)=>{L||(m=T?m+lp(y[T][0]-y[T-1][0],y[T][1]-y[T-1][1]):0),e.put([...x[T][L],g+S*y[T][1]],z*(c.tall?1.05:.75),m,Ce.turned)}));let M=cp(c,h,.001),b=g+S*.003;i([c.a,c.y,g-S*.02],()=>{let z=e.put([c.a,c.y,b],0,0,Ce.pane),u=M.map(([L,T])=>e.put([L,T,b],L-c.a,T-c.y,Ce.pane));for(let L=1;L<u.length;L++)e.index.push(z,u[L-1],u[L])});let k=(z,u,L)=>s(z,u,[L-.0055,L+.0055],S>0?[b-.002,b+.0105]:[b-.0105,b+.002],{r:o?.003:0,id:40,kind:Ce.turned,rows:1,ends:!1});c.tall?(k("y",[c.y-c.tall,c.y+.04+c.w],c.a),k("a",[c.a-c.w,c.a+c.w],c.y+.012)):(k("y",[c.y-c.w,c.y+c.w],c.a),k("a",[c.a-c.w,c.a+c.w],c.y))}let[f,l]=n.hand,_=o&&Or.value;for(let[g,S]of[[.001,1],[p-.001,-1]]){e.id=50;let y=(x,M)=>i(M,()=>Cr(_[x],([b,k,z])=>[f+b,l+k,g+S*z],e.put,e.index)),m=(x,M)=>1+(M<.45?(n.ring?.115:.05)*xr((n.ring?4:6)*x):0);if(_?y(n.ring?"rose4":"rose6",[f,l,g+S*.004]):i([f,l,g],()=>e.turned([f,l,g],[0,0,S],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Ce.iron,o?20:8,m)),o){let x=l-.118;i([f,x,g],()=>e.turned([f,x,g],[0,0,S],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Ce.iron,18,M=>1/lp(xr(M)/.62,Oo(M)/1.25)*1)),i([f,x,g],()=>e.turned([f,x+.006,g+S*.0046],[0,0,S],[[0,.0058],[2e-4,0]],Ce.dark,10)),i([f,x,g],()=>e.net(1,1,(M,b)=>e.put([f+(M-.5)*(.004+.004*(1-b)),x-.013+b*.018,g+S*.0048],0,0,Ce.dark)))}if(e.id=50+up,_)y("boss",[f,l,g+S*.033]),n.ring?y("ring",[f,l-.04,g+S*.028]):y("lever",[f-.07,l,g+S*.04]);else if(i([f,l,g+S*.019],()=>e.turned([f,l,g+S*.019],[0,0,S],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Ce.iron,o?12:6)),n.ring){let M=o?20:10,b=Array.from({length:M+1},(k,z)=>{let u=z/M*C0+tn/2;return[f+.046*xr(u),l-.046+.006+.046*Oo(u),g+S*(.03-.012*(1-Oo(u)))]});i([f,l-.046,g+S*.03],()=>e.cord(b,k=>.0056+.0026*Oo(tn*k)**4,Ce.iron,o?6:4,null,[0,0,1]))}else{let x=o?15:6,M=Array.from({length:x+1},(b,k)=>{let z=k/x,u=Li(0,z-.8)/.2;return[f-.15*fa(z/.8,1)-.013*Oo(u*tn*.9),l+.01*Oo(z*tn)-.005*z-.016*(1-xr(u*tn*.9)),g+S*(.034+.01*Oo(fa(1,z*2.2)*tn/2))]});i([f-.07,l,g+S*.04],()=>e.cord(M,b=>b<.001||b>.999?4e-4:.0118-.0052*b+.0022*Oo(tn*fa(1,b/.8))**2,Ce.iron,o?8:5,b=>1+.16*xr(2*b),[0,0,1]))}}let w=p-.003,E=l+.064;if(s("a",[r-.315,r-(Or.value?.049:.031)],[E-.0085,E+.0085],[w-.0085,w],{r:o?.0022:0,id:60+mp,kind:Ce.iron,rows:2}),e.id=61,o){i([r-.315,E,p],()=>e.turned([r-.305,E,p],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Ce.iron,12));let g=r-.165;i([g,E+.012,p-.008],()=>e.cord([[g,E-.024,p+.002],[g,E-.024,p-.012],[g,E-.016,p-.0185],[g,E+.032,p-.0185],[g,E+.04,p-.012],[g,E+.04,p+.002]],.0048,Ce.iron,6,null,[1,0,0]))}}function u5(e,t,o){let n=F0[t.id],{W:r,solid:a,stock:i}=pp(e,t),s=-ql,p=n.hand[1]+.064;i("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:Ce.sill,rows:o?16:6,dip:o?.0085:.006});let d=o&&Or.value;if(d){e.id=71;for(let c of n.straps)a([-.02,c-.04,0],()=>Cr(d.pintle,([h,f,l])=>[h,c+f,l],e.put,e.index));a([r-.038,p,s-.015],()=>Cr(d.keep,([c,h,f])=>[r-.018+c,p+h,s-f],e.put,e.index))}else o&&(e.id=71,i("y",[p-.038,p+.034],[r-.0275,r-.024],[s-.036,s-.004],{r:.001,id:71,kind:Ce.iron,rows:1}),i("y",[p-.02,p-.009],[r-.04,r-.026],[s-.03,s-.003],{r:.002,id:71,kind:Ce.iron,rows:1}),a([r-.038,p,s-.016],()=>e.cord([[r-.036,p-.014,s-.016],[r-.043,p-.008,s-.016],[r-.046,p+.006,s-.016]],c=>.0045-.0015*c,Ce.iron,5,null,[0,0,1])));let v=Ra[t.id];e.shift=c=>c,L1(e,v,t.side,o)}function hp(e,t,o){let n=Fs();t(n,e,!0);let r=n.index.length;t(n,e,!1);let a=n.geometry(),i=a.index.array,s=new we(i.slice(0,r),1),p=new we(i.slice(r),1);return a.setIndex(s),a.computeBoundingBox(),a.computeBoundingSphere(),{geometry:a,lod:{near:s,far:null,on:"near",fine:[{error:o,index:p}]}}}var m5=e=>hp(e,f5,.006),d5=e=>hp(e,u5,.006),p5=`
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
${T1}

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

`;function fp(e,t,o,n,r=null,a={}){let i=F0[e.id],[s,p]=dp(e),d=Ra[e.id],v=(_,w,E,g)=>({value:new ot(_,w,E,g)}),c=new oo({name:o?"door "+e.id+" still":e.paint}),h={uDoorAt:v(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Me(s,p)},uDoorLight:v(i.light.a,i.light.y,i.light.w,i.light.tall),uDoorHand:v(...i.hand,i.ring?1:0,i.ledge),uDoorStop:{value:Or.value?.stop?.0362:0},uDoorStraps:{value:new Me(...i.straps)},uDoorLedges:{value:new Me(...i.ledges||i.straps)},uDoorPale:{value:new j(...i.pale)},uDoorDeep:{value:new j(...i.deep)},uDoorLamp:{value:new j(d.x,d.y,d.z)},uDoorMoves:n,uLanternOn:Gr,uDoorHome:{value:new Le},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...a};c.onBeforeCompile=_=>{r&&(r.updateWorldMatrix(!0,!1),h.uDoorHome.value.copy(r.matrixWorld).invert()),Object.assign(_.uniforms,h,{uWoodTile:ut}),_.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+_.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${up}.?0.:own<${mp}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),_.fragmentShader=Ur+Bt+Us+p5+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},c.customProgramCacheKey=()=>"the doors",t(c);let f=c.onBeforeCompile,l=c.customProgramCacheKey.bind(c);return c.onBeforeCompile=(_,w)=>{f(_,w),_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},c.customProgramCacheKey=()=>l()+"-doors",Zr(c,.744,"(1.-smoothstep(.45,.95,uDoorMoves.x))*smoothstep(-.030,-.012,vDoorP.z)","(uDoorHome*vec4(vDoorWorld,1.))"),c}function vp(e,t,o,n,r){let a={value:new j},i=m5(t),s=d5(t);e.geometry.dispose(),e.geometry=i.geometry,e.material=fp(t,o,!1,a,n,r);let p=new Ae(s.geometry,fp(t,o,!0,a,n,r));p.name="IQ_door_"+t.id;for(let[d,v]of[[e,i.lod],[p,s.lod]])Object.assign(d.userData,{lod:v,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:a.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=p,n.add(p),[e,p]}var h5="74a57751",xp={value:null},Ti=null;function I0(e="./",t=h5){return Ti||(Ti=(async()=>{let{MeshoptDecoder:o}=await Ne(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shell's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Ne(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shell's reader")).MeshoptDecoder,r=await Ne(()=>fetch(e+"shell.bin?v="+t).then(a=>{if(!a.ok)throw new Error("shell.bin "+a.status);return a.arrayBuffer()}),"the house's shell");return await n.ready,xp.value=Pr(n,r),xp.value})().catch(o=>(console.warn("the house's shell stays as the world file has it:",o),null)),Ti)}function Ai(e,t,o=!1){let n=e?.[o&&e[t+"_lite"]?t+"_lite":t];if(!n)return null;let r=n.pos.length/3,a=new Float32Array(r*2),i=new Uint8Array(r*4).fill(255);for(let p=0;p<r;p++)a[p*2]=n.made[p*3],a[p*2+1]=n.made[p*3+1];let s=new Ve;return s.setAttribute("position",new we(new Float32Array(n.pos),3)),s.setAttribute("uv",new we(a,2)),s.setAttribute("color",new we(i,4,!0)),s.setIndex(new we(n.index,1)),s.computeVertexNormals(),s.computeBoundingBox(),s.computeBoundingSphere(),s}var v5=`
      { vec2 at_=vPlasterLocal.xy; float al_=dot(at_,vec2(.83,1.17)), h_=vPlasterLocal.z;
        float edge_=.40+.045*(hwNoise(vec2(al_*1.3,3.1))-.5)+.022*(hwNoise(vec2(al_*5.7,8.3))-.5)+.008*(hwNoise(vec2(al_*23.,h_*9.))-.5);
        float coat_=1.-smoothstep(edge_-.035,edge_+.045,h_);
        outgoingLight*=mix(vec3(1.),vec3(.905,.885,.865)*(.97+.06*hwNoise(at_*vec2(3.1,3.1)+h_*2.)),coat_);
        float lift_=smoothstep(.27+.05*hwNoise(vec2(al_*2.1,1.7)),.0,h_),spot_=smoothstep(.62,.80,hwNoise(vec2(al_*31.,h_*37.))*.65+hwNoise(vec2(al_*7.,h_*9.))*.35+.25*lift_);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(.80,.71,.60),coat_*lift_*(.30+.45*spot_)); }`;function gp(e){let t=e.clone();return t.name=e.name+" plinth",t.onBeforeCompile=(o,n)=>{e.onBeforeCompile.call(e,o,n);let r=o.fragmentShader.lastIndexOf("#include <opaque_fragment>");if(r<0||!/vPlasterLocal/.test(o.fragmentShader)){console.warn("the plinth's coat has no anchor");return}o.fragmentShader=o.fragmentShader.slice(0,r)+v5+`
`+o.fragmentShader.slice(r)},t.customProgramCacheKey=()=>e.customProgramCacheKey()+"+plinth",t.userData.warped=!0,t}var x5="2cfa7caf",Di={value:null},Ri=null;function q0(e="./interior/",t=x5){return Ri||(Ri=(async()=>{let{MeshoptDecoder:o}=await Ne(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shore's reader"),n=typeof WebAssembly=="object"&&o.supported?o:(await Ne(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shore's reader")).MeshoptDecoder,r=await Ne(()=>fetch(e+"shore.bin?v="+t).then(a=>{if(!a.ok)throw new Error("shore.bin "+a.status);return a.arrayBuffer()}),"the shore's things");return await n.ready,Di.value=Pr(n,r),Di.value})().catch(o=>(console.warn("the shore's things stay as they were drawn:",o),null)),Ri)}var g5="32921a89",yp={value:null},y5=65535;function w5(e,t){let o=1-Math.abs(e)-Math.abs(t),n=e,r=t;o<0&&(n=(1-Math.abs(t))*Math.sign(e||1),r=(1-Math.abs(e))*Math.sign(t||1));let a=Math.hypot(n,o,r)||1;return[n/a,o/a,r/a]}function b5(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),r=([i,s])=>new Uint8Array(t,4+o+i,s),a={};for(let[i,s]of Object.entries(n)){let p=new Uint8Array(s.count*8),d=new Uint8Array(s.count*4),v=new Uint8Array(s.tris*6);e.decodeVertexBuffer(p,s.count,8,r(s.at[0])),e.decodeVertexBuffer(d,s.count,4,r(s.at[1])),e.decodeIndexBuffer(v,s.tris*3,2,r(s.at[2]));let c=new Uint16Array(p.buffer),h=new Float32Array(s.count*3),f=new Float32Array(s.count*3),l=new Float32Array(s.count),_=new Float32Array(s.count);for(let g=0;g<s.count;g++){for(let S=0;S<3;S++)h[g*3+S]=s.box[S][0]+c[g*4+S]/y5*s.box[S][1];f.set(w5(d[g*4]/127.5-1,d[g*4+1]/127.5-1),g*3),l[g]=d[g*4+2]/255,_[g]=d[g*4+3]/255}let[,w,E]=i.match(/^([a-z]+)\d+([dp])$/);(a[w]??={d:[],p:[]})[E].push({name:i,pos:h,nrm:f,edge:l,crack:_,index:new Uint16Array(v.buffer),tris:s.tris})}for(let i of Object.values(a))for(let s of["d","p"])i[s].sort((p,d)=>p.name<d.name?-1:1);return a}var Bi=null;function Ni(e=!1,t="./",o=g5){return Bi||(Bi=(async()=>{let{MeshoptDecoder:n}=await Ne(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the stones' reader"),r=typeof WebAssembly=="object"&&n.supported?n:(await Ne(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the stones' reader")).MeshoptDecoder,a=await Ne(()=>fetch(t+`shore-rocks-${e?"phone":"desk"}.bin?v=`+o).then(i=>{if(!i.ok)throw new Error("shore-rocks "+i.status);return i.arrayBuffer()}),"the lake's stones");return await r.ready,yp.value=b5(r,a),yp.value})().catch(n=>(console.warn("the lake's stones are carved here instead:",n),null)),Bi)}var{sin:Qa,cos:_5,PI:wp}=Math,S5={low:{top:.135,half:.918,from:8.1,pitch:.19666},high:{top:.25,half:.757,from:7.67,pitch:.18},x:1.466,thick:.045,gap:.007,set:.028,ground:-.85};function E5(e,t,o){let r=[[e-.003,0]];if(o>0)for(let a=0;a<=4;a++){let i=a/4*wp/2;r.push([o-o*Qa(i),o-o*_5(i)])}else r.push([.003,0],[0,.003]);return r.push([0,t-.004],[.004,t],[e-.003,t],[e,t-.003],[e,.003]),r}function M5(e,t,o,n,r,a,i,s,p,d=6){let v=E5(r,i,s),c=v.length,h=[];for(let f=0;f<=d;f++){let l=f/d,_=t+(o-t)*l,w=.0024*Qa(wp*l)+9e-4*Qa(p*3.1)+.0011*(l-.5)*Qa(p*5.3);h.push(v.map(([E,g])=>[_,a-g-w*(1-E/r*.4)-.0012*(E/r)*Qa(p*7.7),-(n-E)]))}for(let f=0;f<d;f++)for(let l=0;l<c;l++){let _=h[f][l],w=h[f][(l+1)%c],E=h[f+1][(l+1)%c],g=h[f+1][l];e.push(_,w,E,_,E,g)}for(let[f,l]of[[h[0],!0],[h[d],!1]])for(let _=1;_<c-1;_++)e.push(...l?[f[0],f[_+1],f[_]]:[f[0],f[_],f[_+1]])}function Za(e,[t,o,n],[r,a,i]){let s=[t,r],p=[o,a],d=[n,i],v=(h,f,l)=>[s[h],p[f],d[l]],c=[[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]];for(let h of c){let f=h.map(([l,_,w])=>v(l,_,w));e.push(f[0],f[1],f[2],f[0],f[2],f[3])}}function k5(e,t){let o=[0,1,2].map(n=>e.slice(t).reduce((r,a)=>r+a[n],0)/(e.length-t));for(let n=t;n<e.length;n+=3){let[r,a,i]=[e[n],e[n+1],e[n+2]],s=r.map((v,c)=>a[c]-v),p=r.map((v,c)=>i[c]-v);[s[1]*p[2]-s[2]*p[1],s[2]*p[0]-s[0]*p[2],s[0]*p[1]-s[1]*p[0]].reduce((v,c,h)=>v+c*(r[h]+a[h]+i[h]-3*o[h]),0)<0&&(e[n+1]=i,e[n+2]=a)}}function bp(){let e=[],t=S5,o=n=>{let r=e.length;n(),k5(e,r)};for(let[n,r]of[["low",t.ground],["high",t.low.top]]){let a=t[n],i=t.x-a.half,s=t.x+a.half,p=a.from+3*a.pitch;for(let f=0;f<3;f++){let l=a.from+f*a.pitch+(f?t.gap/2:0),_=a.from+(f+1)*a.pitch-(f<2?t.gap/2:0);o(()=>M5(e,i,s,_,_-l,a.top,t.thick,f===2?.017:0,f+(n==="high"?4:0)))}let d=-(p-t.set),v=a.top-t.thick,c=-7.62,h=-t.low.from;o(()=>Za(e,[i+.012,r,d],[s-.012,v,d+.022]));for(let f of[i+.006,s-.046])n==="low"?o(()=>Za(e,[f,r,d],[f+.04,v,c])):(o(()=>Za(e,[f,t.ground,h+.002],[f+.04,v,c])),o(()=>Za(e,[f,r,d],[f+.04,v,h+.002])));if(n==="low")for(let[f,l]of[[i+.006,t.x-t.high.half+.006],[t.x+t.high.half-.006,s-.006]])o(()=>Za(e,[f,v,h+.002],[l,a.top-.002,c]))}return e}function Ja(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,d])=>d.isInterleavedBufferAttribute||d.isInstancedBufferAttribute||d.isGLBufferAttribute||!d.array||d.count!==o))return e;let n=t.map(([,d])=>({bytes:new Uint8Array(d.array.buffer,d.array.byteOffset,d.array.byteLength),size:d.itemSize*d.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),a=r.length-1,i=new(o>65535?Uint32Array:Uint16Array)(o),s=[],p=(d,v)=>{for(let{bytes:c,size:h}of n)for(let f=0,l=d*h,_=v*h;f<h;f++)if(c[l+f]!==c[_+f])return!1;return!0};for(let d=0;d<o;d++){let v=2166136261;for(let{bytes:h,size:f}of n)for(let l=d*f,_=l+f;l<_;l++)v=Math.imul(v^h[l],16777619);let c=(v^v>>>15)&a;for(;r[c]>=0&&!p(d,s[r[c]]);)c=c+1&a;r[c]<0&&(r[c]=s.length,s.push(d)),i[d]=r[c]}if(s.length>o*.9)return e;for(let[d,v]of t){let c=new v.array.constructor(s.length*v.itemSize);s.forEach((h,f)=>c.set(v.array.subarray(h*v.itemSize,(h+1)*v.itemSize),f*v.itemSize)),e.setAttribute(d,new we(c,v.itemSize,v.normalized))}return e.setIndex(new we(i,1)),e}function Hi(e,t){let o=new Ve;for(let[n,r]of Object.entries(e.attributes)){let a=r.itemSize,i=new r.array.constructor(t.length*3*a);t.forEach((s,p)=>i.set(r.array.subarray(s*a,(s+3)*a),p*3*a)),o.setAttribute(n,new we(i,a,r.normalized))}return o}function G0(e,t,o,n){let r=new Ae(t,o);r.name=n,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function _p({planks:e,house:t,slab:o,light:n,rear:r}){e.updateWorldMatrix(!0,!1);let a=t.matrixWorld.clone().invert().multiply(e.matrixWorld),i=new j;s(),r&&(d(),p()),Ja(e.geometry);function s(){let v=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),c=v.attributes.position,h=[],f=-1e9,l=1e9;for(let g=0;g<c.count;g+=3){if([0,1,2].every(m=>(i.fromBufferAttribute(c,g+m).applyMatrix4(a),Jl.old(i.x,i.y,i.z))))continue;let S=0,y=0;for(let m=0;m<3;m++)i.fromBufferAttribute(c,g+m).applyMatrix4(a),S+=i.x/3,y+=i.z/3;if(!(S>1.3&&S<3.16&&y>.62&&y<1.56)){h.push(g);continue}for(let m=0;m<3;m++)i.fromBufferAttribute(c,g+m).applyMatrix4(e.matrixWorld),f=Math.max(f,i.y),l=Math.min(l,i.y)}if(f<=-1e8)return;e.geometry.dispose(),e.geometry=Hi(v,h),l-=.23;let _=f-l,w=Hd(o.w,_,o.d);w.applyMatrix4(new Le().makeBasis(o.x,new j(0,1,0),o.z).setPosition(o.at.x,l+_/2,o.at.z)),w.applyMatrix4(e.matrixWorld.clone().invert());let E=e.material.clone();n(E),Wd(E),G0(e,w,E,"IQ_door_step_stone")}function p(){let v=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=v.attributes.position,h=[],f=-1;for(let E=0;E<c.count;E+=3){let g=0,S=0,y=0;for(let m=0;m<3;m++)i.fromBufferAttribute(c,E+m).applyMatrix4(a),g+=i.x/3,S+=i.y/3,y+=i.z/3;if(g>.45&&g<2.5&&y<-7.62&&y>-8.8&&S<.3&&S>-.95){f<0&&(f=E);continue}h.push(E)}if(f<0)return;let l=bp(),_=new Ve,w=a.clone().invert();for(let[E,g]of Object.entries(v.attributes)){if(E==="normal")continue;let S=g.itemSize,y=new Float32Array(l.length*S);l.forEach((m,x)=>{if(E==="position")i.set(...m).applyMatrix4(w),y.set([i.x,i.y,i.z],x*3);else for(let M=0;M<S;M++)y[x*S+M]=g.getComponent(f,M)}),_.setAttribute(E,new we(y,S))}_.computeVertexNormals(),e.geometry.dispose(),e.geometry=Hi(v,h),G0(e,_,e.material,"IQ_back_steps")}function d(){let v=e.geometry.index?e.geometry.toNonIndexed():e.geometry,c=v.attributes.position,h=[],f=[];for(let E=0;E<c.count;E+=3){let g=0,S=0,y=0,m=1e9;for(let M=0;M<3;M++)i.fromBufferAttribute(c,E+M).applyMatrix4(a),g+=i.x/3,S+=i.y/3,y+=i.z/3,m=Math.min(m,i.y);(g>r.x[0]-.08&&g<r.x[1]+.08&&y>r.hinge[1]-.105&&y<r.hinge[1]+.035&&m>r.y[0]-.025&&S>r.y[0]+.01?f:h).push(E)}if(!f.length)return;let l=Hi(v,h),_=Hi(v,f);for(let E of[l,_])E.computeBoundingSphere(),E.computeBoundingBox();v!==e.geometry&&v.dispose(),e.geometry.dispose(),e.geometry=l;let w=e.material.clone();w.onBeforeCompile=e.material.onBeforeCompile,w.customProgramCacheKey=e.material.customProgramCacheKey,w.color.multiply(new to(...r.tint)),w.name=e.material.name+"_frame",G0(e,_,w,"IQ_rear_door_frame"),Ja(_)}}function Sp(e,t){let o=e.index,n=e.attributes.position;if(!o)return 0;let r=new Map,a=[],i=new Int32Array(n.count);for(let S=0;S<n.count;S++){let y=[n.getX(S),n.getY(S),n.getZ(S)],m=y.map(x=>Math.round(x*1e4)).join();r.has(m)||(r.set(m,a.length),a.push(y)),i[S]=r.get(m)}let s=a.length,p=(S,y)=>S<y?S*s+y:y*s+S,d=new Map;for(let S=0;S<o.count;S+=3)for(let y=0;y<3;y++){let m=i[o.getX(S+y)],x=i[o.getX(S+(y+1)%3)];m!==x&&d.set(p(m,x),(d.get(p(m,x))||0)+1)}let v=[...d].filter(([,S])=>S===1).map(([S])=>[Math.floor(S/s),S%s]),c=[...new Set(v.flat())],h=new Map;for(let[S,y]of v){let m=a[S],x=a[y].map((k,z)=>k-m[z]),M=Math.hypot(...x);if(M<2*.004)continue;let b=[];for(let k of c){let z=[a[k][0]-m[0],a[k][1]-m[1],a[k][2]-m[2]],u=(z[0]*x[0]+z[1]*x[1]+z[2]*x[2])/M/M;u*M<.004||(1-u)*M<.004||Math.hypot(z[0]-u*x[0],z[1]-u*x[1],z[2]-u*x[2])<.001&&b.push(k)}b.length&&h.set(p(S,y),b)}if(!h.size)return 0;let f=[],l=[...i],_=[],w=S=>a[l[S]],E=S=>{for(let y=0;y<3;y++){let m=S[y],x=S[(y+1)%3],M=S[(y+2)%3],b=w(m),k=w(x),z=h.get(p(l[m],l[x]))||h.get(S.cut?.[y]);if(!z)continue;let u=k.map((C,q)=>C-b[q]),L=u[0]**2+u[1]**2+u[2]**2,T=C=>((a[C][0]-b[0])*u[0]+(a[C][1]-b[1])*u[1]+(a[C][2]-b[2])*u[2])/L,R=z.map(C=>[T(C),C]).filter(([C])=>C>1e-4&&C<1-1e-4).sort((C,q)=>C[0]-q[0]);if(!R.length)continue;let[A,D]=R[R.length>>1],B=n.count+f.length,P=S.cut?.[y]??p(l[m],l[x]);f.push([m,x,A]),l.push(D);let O=[m,B,M],W=[B,x,M];O.cut=[P,void 0,S.cut?.[(y+2)%3]],W.cut=[P,S.cut?.[(y+1)%3],void 0],E(O),E(W);return}_.push(S[0],S[1],S[2])};for(let S=0;S<o.count;S+=3)E([o.getX(S),o.getX(S+1),o.getX(S+2)]);let g=n.count+f.length;for(let[S,y]of Object.entries(e.attributes)){let m=y.itemSize,x=new t(new y.array.constructor(g*m),m,y.normalized);for(let M=0;M<n.count;M++)for(let b=0;b<m;b++)x.setComponent(M,b,y.getComponent(M,b));f.forEach(([M,b,k],z)=>{let u=n.count+z;for(let L=0;L<m;L++)x.setComponent(u,L,S==="position"?a[l[u]][L]:x.getComponent(M,L)*(1-k)+x.getComponent(b,L)*k)}),e.setAttribute(S,x)}return e.setIndex(new t(new(g>65535?Uint32Array:Uint16Array)(_),1)),f.length}function Ep(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let n=new Map,r=Int32Array.from({length:o.count},(v,c)=>c),a=v=>{for(;r[v]!==v;)v=r[v]=r[r[v]];return v};for(let v=0;v<o.count;v++){let c=[o.getX(v),o.getY(v),o.getZ(v)].map(h=>Math.round(h*1e3)).join();n.has(c)?r[a(v)]=a(n.get(c)):n.set(c,v)}for(let v=0;v<t.count;v+=3){let c=a(t.getX(v));r[a(t.getX(v+1))]=c,r[a(t.getX(v+2))]=c}let i=new Map;for(let v=0;v<t.count;v+=3){let c=a(t.getX(v)),h=i.get(c)||i.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);h.n++;for(let f=0;f<3;f++){let l=t.getX(v+f);[o.getX(l),o.getY(l),o.getZ(l)].forEach((_,w)=>{h.lo[w]=Math.min(h.lo[w],_),h.hi[w]=Math.max(h.hi[w],_)})}}let s=v=>{let c=i.get(v),[h,f,l]=c.hi.map((_,w)=>_-c.lo[w]);return c.n<=24&&h<.4&&l<.4&&h>.1&&l>.1&&f>4},p=[];for(let v=0;v<t.count;v+=3)s(a(t.getX(v)))||p.push(t.getX(v),t.getX(v+1),t.getX(v+2));let d=(t.count-p.length)/3;return d&&e.setIndex(new t.constructor(new t.array.constructor(p),1)),d}var Mp={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var U0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Wi={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var gr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var se={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Oi=new URLSearchParams(location.search).has("embed")&&window.parent!==window,kp=[],zp=e=>{kp.push(e)},Lp=!1,Tp=()=>{Lp=!0},kt=e=>{for(let t of kp)t(e);Oi&&!Lp&&window.parent.postMessage({isola:"v1",...e},location.origin)},D5={opening:!1};function Ap(e,t,o){return new Promise(n=>{let r=null,a=!1,i=()=>{clearTimeout(s),removeEventListener("message",p),n(r)},s=setTimeout(()=>{a||i()},2500);function p(d){d.origin!==location.origin||!d.data||(d.data.isola==="ack"?(a=!0,D5.opening=!!d.data.opening):d.data.isola==="go"&&(d.data.world instanceof Blob&&(r=d.data.world),i()))}addEventListener("message",p),kt({type:"hello",glb:e,build:t,bytes:o})})}var $0="isola-back",B5=10*6e4,Rp=()=>{try{return globalThis.sessionStorage}catch{return null}},V0=e=>Math.round(e*1e4)/1e4,Pi=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function Dp(e,t=Rp(),o=Date.now()){if(!Pi(e?.eye,3)||!Pi([e.yaw,e.pitch],2))return!1;try{return t.setItem($0,JSON.stringify({...e,eye:e.eye.map(V0),yaw:V0(e.yaw),pitch:V0(e.pitch),t:o})),!0}catch{return!1}}function Bp(e=Rp(),t=Date.now()){let o=null;try{o=JSON.parse(e.getItem($0)),e.removeItem($0)}catch{return null}return o&&Pi(o.eye,3)&&Pi([o.yaw,o.pitch],2)&&t-o.t>=0&&t-o.t<B5?{eye:o.eye,yaw:o.yaw,pitch:o.pitch,hour:Number.isFinite(o.hour)?o.hour:0,inside:!!o.inside,bench:!!o.bench}:null}function Np({camera:e,fly:t,free:o}){let n=null;return{step(){if(!o())return;let r=e.position;n||={eye:[0,0,0]},n.eye[0]=r.x,n.eye[1]=r.y,n.eye[2]=r.z,n.yaw=t.yaw,n.pitch=t.pitch,n.inside=!!globalThis.HOUSE_WALK?.within},get last(){return n}}}async function Hp(e,{lookat:t,house:o,hours:n,stall:r=60,second:a=1e3}){let i=!1,s,p,d=async()=>{if(e.inside&&(await o.load(),i||o.state!=="ready"))return!1;let[c,h,f]=e.eye,l=Math.cos(e.pitch);if(t(c,h,f,c-Math.sin(e.yaw)*l,h+Math.sin(e.pitch),f-Math.cos(e.yaw)*l),e.hour){let _=await n();if(i)return!0;_?.set(e.hour)}return!0},v=new Promise(c=>{s=ei(r,()=>c(!1),a);let h=-1;p=setInterval(()=>{o.progress!==h&&(h=o.progress,s.heard())},a/4)});try{return await Promise.race([d(),v])}catch(c){return console.warn("not back where one was",c),!1}finally{i=!0,clearInterval(p),s.end()}}function Wp(e){let t=e.geometry,{position:o,uv:n}=t.attributes;if(n?.count!==288||o.count!==n.count)return null;let r=Array.from({length:32},()=>new j),a=new Uint8Array(32),i=new j,s=new we(new Float32Array(n.count*3),3);for(let l=0;l<n.count;l++){let _=Math.round(31*n.getX(l));if(_<0||_>31)return null;n.getY(l)<.99&&(r[_].add(i.fromBufferAttribute(o,l).applyMatrix4(e.matrixWorld)),a[_]++)}if(a.some(l=>l!==8))return null;let p=new j(.006,0,.06),d=new Float32Array(32),v=new j,c=0,h=0,f=0;for(let l=0;l<r.length;l++){let _=Math.max(0,(l-2)/29),w=4*_*(1-_);r[l].multiplyScalar(1/a[l]).addScaledVector(p,wo.smoothstep(_,.9,1)),l&&(i.subVectors(r[l],r[l-1]),d[l]=d[l-1]+i.length(),i.normalize(),v.addScaledVector(i,_-h),c+=i.y*(w-f)),h=_,f=w}if(Math.abs(c)<.01)return null;for(let l=0;l<n.count;l++){let _=Math.round(31*n.getX(l));s.setXYZ(l,Math.max(0,(_-2)/29),d[_],n.getY(l))}return t.setAttribute("cord",s),{eye:r[2],sag:v.divideScalar(c),tie:p}}var Op=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Pp=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var Cp="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Bt.includes(Cp))throw new Error("shore-wood: the read in wood-brush.js has changed");var Fp=Bt.replace(Cp,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:yr,cos:Ci,PI:es,abs:_o,min:gt,max:at,hypot:ts,floor:K0,sign:N5}=Math,Ke=(e,t,o)=>new j(e,t,o),Ip={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},H5=1,W5=2,qp=3,O5=4,Gp=5,P5=6,Up=7,Vp=8,$p=9,jp=10,C5=11,F5=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],I5={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},ua=e=>e<=0?0:e>=12?13:e+.5,q5=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Kp=(e,t,o,n,r)=>t+.5*r*(o-e+r*(2*e-5*t+4*o-n+r*(3*(t-o)+n-e))),ns=(e,t)=>{if(e<0){let n=ns(0,t),r=ns(1,t);return n.map((a,i)=>2*a-r[i])}if(e>12){let n=ns(12,t),r=ns(11,t);return n.map((a,i)=>2*a-r[i])}if(e===0||e===12){let n=I5[e?1:-1][t];return[n[0],.0175,n[1]]}let o=F5[_o(e-6)][t];return[q5[e],o[0],o[1]]},G5=Array.from({length:7},(e,t)=>Array.from({length:15},(o,n)=>ns(n-1,t))),Po=(e,t)=>{let o=gt(12.99999,at(0,t*13)),n=gt(11,at(0,o<1.5?0:K0(o-.5))),r=ua(n),a=ua(n+1),i=a-r,s=(o-r)/i,p=G5[e],d=(v,c)=>{let h=v?ua(v)-ua(v-1):1.5,f=v<12?ua(v+1)-ua(v):1.5,l=(p[v+1][c]-p[v][c])/h,_=(p[v+2][c]-p[v+1][c])/f;return(l*f+_*h)/(h+f)};return[0,1,2].map(v=>{let c=p[n+1][v],h=p[n+2][v],f=d(n,v)*i,l=d(n+1,v)*i,_=s*s,w=_*s;return(2*w-3*_+1)*c+(w-2*_+s)*f+(3*_-2*w)*h+(w-_)*l})},U5=(e,t)=>e<0?Po(0,t).map((o,n)=>2*o-Po(1,t)[n]):e>6?Po(6,t).map((o,n)=>2*o-Po(5,t)[n]):Po(e,t),Tn=(e,t)=>{let o=gt(5,K0(t)),n=t-o,r=[-1,0,1,2].map(a=>U5(o+a,e));return[0,1,2].map(a=>Kp(r[0][a],r[1][a],r[2][a],r[3][a],n))},rs=(e,t)=>{let n=Tn(at(0,e-.004),t),r=Tn(gt(1,e+.004),t),a=Tn(e,at(0,t-.05)),i=Tn(e,gt(6,t+.05)),s=Ke(r[0]-n[0],r[2]-n[2],r[1]-n[1]);return Ke(i[0]-a[0],i[2]-a[2],i[1]-a[1]).cross(s).normalize().multiplyScalar(-1)},j0=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;Po(4,r)[0]<e?t=r:o=r}return(t+o)/2},wr=.027,Fi=(e,t,o=wr)=>{let n=Tn(e,t),r=rs(e,t);return Ke(n[0]-r.x*o,n[2]-r.y*o,at(.004,n[1]-r.z*o))},os=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;Po(6,r)[0]<e?t=r:o=r}return Po(6,(t+o)/2)},yt={x:.48,w:.05,y:.058,t:.0175},Xp=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],Yp=yt.y+yt.t+.018;function Zp(e=!1){let{put:t,index:o,mesh:n}=Vr(Ke(1,1,1),e,900),[r,a]=Ip.c,[i,s]=Ip.axis,p=(g,S)=>S?Ke(g.x*i-g.z*s,g.y,g.x*s+g.z*i):Ke(r+g.x*i-g.z*s,.02+g.y,a+g.x*s+g.z*i),d=(g,S,y,m,x)=>x?o.push(g,y,S,g,m,y):o.push(g,S,y,g,y,m),v=(g,S)=>g*20+S,c=(g,S,y=0)=>{let m=at(0,gt(1,(os(at(-1.2,gt(1.2,g)))[2]-S)/.2)),x=S<yt.y-.01?.3*at(0,1-at(0,_o(_o(g)-yt.x)-yt.w)/.07):0,M=.26*at(0,gt(1,(_o(g)-.8)/.25));return at(.25,1-.38*m-x-M*(.4+.6*m))},h=e?26:46,f=.0062;for(let g of[1,-1])for(let S=0;S<6;S++)for(let y of[0,1]){let m=e?[0,.5,1]:[0,.33,.67,1],x=[],M=y?[...m.map(b=>[b,-wr-f*.8*(1-b),0]),[1,-wr-f*.8,1]]:[[0,-.001,1],[0,f-.0014,1],...m.map(b=>[b+(b?0:.02),f*(1-b),0])];for(let[b,k,z]of M){let u=[];for(let L=0;L<=h;L++){let T=L/h,R=T,A=gt(6,S+b),D=Tn(R,A),B=rs(R,A),P=gt(1,gt(R,1-R)*14),O=y?k:k*P,W=Ke(D[0]+B.x*O,D[2]+B.y*O,at(y?.003:0,D[1]+B.z*O)),C=Ke(0,1,0).addScaledVector(B,-B.y).normalize(),q=y?z?C.clone():B.clone().multiplyScalar(-1):z?C.clone().multiplyScalar(-1).addScaledVector(B,.35):B.clone();q.normalize(),W.z*=g,q.z*=g;let $=D[0],V=(b-.5)*2,H=ts(...Po(S+1,R).map((N,I)=>N-Po(S,R)[I]))/2;u.push(t(p(W),p(q,1),[$,V*H,z?1:0,v(y?W5:H5,S+(g<0?6:0))],[H,1,1.2,y?c($,D[2])*(z?.62:1):z?.5:1]))}x.push(u)}for(let b=0;b+1<x.length;b++){if(!y&&b===1)continue;let k=y&&b===x.length-2?g>0:g>0!=!!y;for(let z=0;z<h;z++)d(x[b][z],x[b+1][z],x[b+1][z+1],x[b][z+1],k)}}function l(g,S,y,m,x,{r:M=.004,caps:b=[1,1],shade:k=()=>1,h:z=null}={}){let u=e?1:2,L=4*(u+1),T=[],R=[];for(let W=0;W<=S;W++)R.push(y(W/S));let A=0,D=R.map(([W,C],q)=>{let $=R[at(0,q-1)][0],V=R[gt(S,q+1)][0],H=V.clone().sub($).normalize(),N=C.clone().addScaledVector(H,-C.dot(H)).normalize();return[W,H,N,H.clone().cross(N)]}),B=R.reduce((W,C,q)=>W+(q?C[0].distanceTo(R[q-1][0]):0),0),P=(W,C)=>{let[q,$,V,H]=D[W],[N,I]=z?z(W/S):[m,x],Z=[],ne=gt(M,N*.8,I*.8),J=C?ne*.45:0;for(let re=0;re<4;re++)for(let X=0;X<=u;X++){let te=(re+X/u)*es/2,ce=[1,-1,-1,1][re],Q=[1,1,-1,-1][re],oe=Ci(te),ee=yr(te),Y=ce*(N-ne-J)+oe*ne,ie=Q*(I-ne-J)+ee*ne,de=q.clone().addScaledVector(V,Y).addScaledVector(H,ie),he=V.clone().multiplyScalar(oe).addScaledVector(H,ee).addScaledVector($,C*.8).normalize();Z.push(t(p(de),p(he,1),[A-B/2,Y,ie,g],[N,I,B/2,k(de,he)]))}return Z},O=gt(.0035,B/S*.3);for(let W=0;W<=S;W++)if(W&&(A+=R[W][0].distanceTo(R[W-1][0])),W===0&&b[0])T.push(P(0,-1)),D[0][0]=D[0][0].clone().addScaledVector(D[0][1],O),T.push(P(0,0));else if(W===S&&b[1]){let C=D[S][0].clone();D[S][0]=C.clone().addScaledVector(D[S][1],-O),T.push(P(S,0)),D[S][0]=C,T.push(P(S,1))}else T.push(P(W,0));for(let W=0;W+1<T.length;W++)for(let C=0;C<L;C++)d(T[W][C],T[W][(C+1)%L],T[W+1][(C+1)%L],T[W+1][C]);for(let W of[0,1])if(b[W]){let C=T[W?T.length-1:0],[q,$]=D[W?S:0],V=$.clone().multiplyScalar(W?1:-1),H=t(p(q),p(V,1),[(W?1:-1)*B/2,0,0,g],[m,x,B/2,k(q,V)]);for(let N=0;N<L;N++)W?o.push(H,C[N],C[(N+1)%L]):o.push(H,C[(N+1)%L],C[N])}}let _=Ke(0,0,1),w=Ke(0,1,0);{let g=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],S=g.length-1,y=M=>{let b=gt(S-1e-6,M*S),k=K0(b),z=b-k,u=T=>g[at(0,gt(S,T))];return[0,1].map(T=>Kp(u(k-1)[T],u(k)[T],u(k+1)[T],u(k+2)[T],z))},m=M=>.026+.012*at(0,gt(1,(_o(M)-.8)/.3)),x=M=>{let b=y(at(0,M-.01)),k=y(gt(1,M+.01)),z=ts(k[0]-b[0],k[1]-b[1]);return[-(k[1]-b[1])/z,(k[0]-b[0])/z]};l(v(Up,0),e?40:70,M=>{let b=y(M),k=x(M),z=m(b[0]);return[Ke(b[0]+k[0]*z,b[1]+k[1]*z,0),_]},.0175,.03,{r:.006,h:M=>[.0175+.002*at(0,_o(M-.5)*2-.93)/.07,m(y(M)[0])]});for(let M of[1,-1])l(v(Up,M>0?1:2),9,b=>{let k=M>0?1:0,z=b*5.9+.05,u=Tn(k,z);return[Ke(u[0]-M*(.04-.006*b),u[2]+.012*(1-b),0),_]},.023,.016,{r:.004,shade:b=>c(b.x,b.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((g,S)=>{let y=j0(g);l(v(qp,S),e?18:30,m=>{let x=m*2-1,M=_o(x)*5.88,b=Fi(y,M,wr+.0085);if(M<.9){let k=Fi(y,.9,wr+.0085);b.y=at(b.y,k.y)}return b.z*=N5(x)||1,_o(x)<.02&&(b.z=0),[b,Ke(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:m=>c(m.x,m.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([g,S],y)=>{let m=x=>-.0585+.078*x*x+.002*yr(y*2.1);l(v(O5,y),e?6:12,x=>{let M=(x*2-1)*S;return[Ke(M+.008*yr(y*3),m(M),g*(1-.1*(M/S)**2)),_]},.048,.0065,{r:.0035,shade:(x,M)=>c(x.x,x.y+.03)*(M.y<-.3?.5:1)*(1-.22*at(0,(_o(x.z)-.2)/.06))})});for(let g of[1,-1])l(v(qp,g>0?10:11),e?10:18,S=>{let y=(S*2-1)*.74,m=j0(y),x=3,M=6;for(let k=0;k<18;k++){let z=(x+M)/2;Tn(m,z)[2]<.029?x=z:M=z}let b=Fi(m,x,wr+.021);return b.y=.029,b.z*=g,[b,w]},.0125,.0065,{r:.003,shade:S=>c(S.x,S.y)});for(let g of[1,-1]){let S=j0(g*yt.x),y=4,m=6;for(let M=0;M<18;M++){let b=(y+m)/2;Tn(S,b)[2]<yt.y?y=b:m=b}let x=Fi(S,y,wr+.004).z;l(v(Vp,g>0?1:0),12,M=>[Ke(g*yt.x,yt.y+.003*Ci((M-.5)*es),(M*2-1)*x),Ke(1,0,0)],yt.w,yt.t,{r:.006,shade:(M,b)=>(b.y<-.3?.42:1)*(1-.34*at(0,(_o(M.z)-.28)/.13))});for(let M of[1,-1]){let b=os(g*yt.x);l(v(Vp,2+(g>0?2:0)+(M>0?1:0)),6,k=>{let z=k*es/2,u=b[2]-yt.y-.012;return[Ke(g*yt.x,yt.y+yt.t+.004+u*(1-Ci(z))*.92,M*(x-.004-.07*(1-yr(z))+.01*k)),Ke(1,0,0)]},.0095,.009,{r:.003,h:k=>[.0095,.007+.009*yr(k*es)],shade:()=>.86})}}for(let g of[1,-1]){let S=(y,m,x)=>{let M=y,b=Po(6,M),k=rs(M,5.9),z=ts(k.x,k.z)||1,u=Ke(k.x/z,0,k.z/z);return Ke(b[0]+u.x*m,b[2]+x,at(.012,b[1]+u.z*m)*g)};l(v(Gp,g>0?0:1),e?30:54,y=>{let m=rs(y,5.9),x=ts(m.x,m.z)||1;return[S(y,-.0145,.0275),Ke(m.x/x,.12,g*m.z/x)]},.0295,.0265,{r:.007,shade:(y,m)=>{let x=m.z*g<-.3;return m.y<-.4?.5:x?.74:1}}),l(v(P5,g>0?0:1),e?30:54,y=>{let m=rs(y,5.8),x=ts(m.x,m.z)||1;return[S(y,.0065,-.0165),Ke(0,1,0).addScaledVector(Ke(m.x/x,0,g*m.z/x),-.12)]},.0125,.0085,{r:.006,shade:(y,m)=>m.y<-.4?.72:1})}for(let[g,S,y]of[[1,.945,1.225],[-1,.93,1.262]]){let m=e?5:9,x=e?4:8,M=z=>at(.003,os(g*z)[1]-.03),b=(z,u)=>os(g*z)[2]+.03+.008*(1-u*u),k=[];for(let z=0;z<=m;z++){let u=S+(y-S)*z/m,L=[];for(let T=0;T<=x;T++){let R=T/x*2-1,A=z===0?.035*(1-R*R):.035*(1-R*R)*(1-z/m)**2;L.push(t(p(Ke(g*(u+A),b(u,R),R*M(u))),p(Ke(0,1,.06*R).normalize(),1),[g*(u+A),R*M(u),0,v($p,g>0?0:1)],[M(u),1,1.3,1-.3*at(0,_o(R)-.72)/.28]))}k.push(L)}for(let z=0;z<m;z++)for(let u=0;u<x;u++)d(k[z][u],k[z][u+1],k[z+1][u+1],k[z+1][u],g<0);l(v($p,g>0?2:3),e?6:12,z=>{let u=z*2-1;return[Ke(g*(S+.035*(1-u*u)),b(S,u)-.01,u*(M(S)+.006)),w]},.0125,.007,{r:.004,shade:(z,u)=>u.y<-.3?.5:.95})}for(let g of[1,-1]){let y=os(.15),m=y[2]+.054,x=g*(y[1]-.016);l(v(Gp,g>0?2:3),4,b=>[Ke(.15+(b-.5)*.17,m+.0045,x),_],.023,.0085,{r:.005});let M=b=>{let k=(b-.5)*1.36*es;return Ke(.15+.024*yr(k)*(1+.1*_o(b-.5)*2),m+.052-.03*Ci(k),x)};l(v(jp,0),e?9:16,b=>[M(b),_],.0052,.0046,{r:.0044}),l(v(jp,1),2,b=>[Ke(.15,m+.008+.016*b,x),_],.0064,.0064,{r:.006})}return Xp.forEach(([g,S,y,m],x)=>l(v(C5,x),e?9:22,M=>[Ke(g+(y-g)*M,Yp+.002*yr(M*3.1),S+(m-S)*M),_],.015,.015,{r:.0145,shade:(M,b)=>b.y<-.5?.55:1,h:M=>{let b=at(0,gt(1,(M-.7)/.13)),k=b*b*(3-2*b),z=at(0,(M-.965)/.035);return[(.0125+.0025*gt(1,M/.08))*(1-k)+.05*k*(1-.22*z*z),.015*(1-k)+.0052*k]}})),n()}var Ln=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},V5=[.17,-.92],Qp=Fp+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${V5.map(Ln)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${Ln(yt.y+yt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${Ln(yt.w)}-abs(abs(q.x)-${Ln(yt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${Ln(Yp)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${Xp.map(([e,t,o,n])=>`{ float f=(q.x-(${Ln(e)}))/${Ln(o-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${Ln(t)})-(${Ln(n-t)})*f)); }`).join(`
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
`;var Ye={c:{value:new j(0,.02,0)},axis:{value:new Me(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Jp(e,t={value:.02}){Ye.level=t,e.then(o=>{Ye.c.value.set(o.center[0],.02,o.center[1]);let n=0,r=[1,0];for(let a of o.polygon)for(let i of o.polygon){let s=i[0]-a[0],p=i[1]-a[1],d=s*s+p*p;d>n&&(n=d,r=[s,p])}Ye.axis.value.set(r[0],r[1]).normalize(),Ye.ready=!0}).catch(()=>{})}var ma=e=>2*Math.PI/e;function eh(e,t=Ye.level.value){Ye.heave.value=t-.02+.02*Math.sin(e*ma(4.3))+.008*Math.sin(e*ma(3.1)+1.3),Ye.roll.value=.021*Math.sin(e*ma(4.7)+.7)+.009*Math.sin(e*ma(3.3)),Ye.pitch.value=.012*Math.sin(e*ma(3.9)+2)+.005*Math.sin(e*ma(5)+.4)}function th(e,t,o){t.updateWorldMatrix(!0,!1);let n=o&&Wp(t),r={value:t.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=i=>{a&&a.call(e,i),Object.assign(i.uniforms,{uBoatC:Ye.c,uBoatAxis:Ye.axis,uBoatHeave:Ye.heave,uBoatRoll:Ye.roll,uBoatPitch:Ye.pitch,uBoatInv:r}),n&&Object.assign(i.uniforms,{uEye:{value:n.eye},uSag:{value:n.sag},uTie:{value:n.tie}}),o||Object.assign(i.uniforms,{uBoatSea:Ye.level,uWoodTile:ut,uBoatLow:Fn,uBoatNone:Tt});let s=n?"varying vec3 vLay;":o?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";i.vertexShader=s+(n?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${n?Op:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),i.fragmentShader=s+(o?"":$r+Qp)+i.fragmentShader.replace("#include <opaque_fragment>",(n?Pp:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(n?"mooring":o?"rope":"hull-brushed")}var{sin:An,cos:Ii,PI:$5,abs:as,min:j5,max:K5}=Math,Zt=(e,t,o)=>new j(e,t,o),X0=$5*2,io={s:[-2.735,2.7],t:.446,top:.342,thick:.058},on={t:.335,w:.083,y:[.118,.283]},It={t:.372,w:.078,y:[.34,.418]},nn={r:.086,top:.876,foot:-1.25},rn={r:.097,top:.868,tie:.735},Y0={s:.092,t:.052,foot:-1.15},vo={s:.128,w:.04,y:[.04,.116],t:.7},pt={s:-2.894,w:.146,t:.392,board:.072,thick:.016,bear:.265,over:.022,sand:[.038,-.0099,.0484]},X5=(e,t)=>pt.sand[0]+pt.sand[1]*(e-pt.s)+pt.sand[2]*t,nh=200,qi=150,Z0=100,Y5=()=>{let e=[],[t,o]=io.s,n=29,r=t,a=Array.from({length:n},(p,d)=>.15+.062*hn(d+3)),i=Array.from({length:n-1},(p,d)=>.007+.01*hn(d+71)),s=(o-t-i.reduce((p,d)=>p+d,0))/a.reduce((p,d)=>p+d,0);return a.forEach((p,d)=>{e.push({s:r+p*s/2,w:p*s/2,k:d}),r+=p*s+(i[d]||0)}),e};function rh(e=!1){let{piece:t,bolt:o,put:n,index:r,mesh:a}=Vr(Zt(1,1,1),e,nh),[i,s]=nt.centre,[p,d]=nt.axis,v=Zt(p,0,d),c=Zt(-d,0,p),h=Zt(0,1,0),f=(m,x,M)=>Zt(i+p*m-d*x,M,s+d*m+p*x),l=1;for(let m of[-1,1])t(l++,f(io.s[0]+.035,m*on.t,(on.y[0]+on.y[1])/2),f(io.s[1]-.04,m*on.t,(on.y[0]+on.y[1])/2),h,(on.y[1]-on.y[0])/2,on.w,{rows:14,r:.012,dark:(x,M)=>x>.02?.62:M*m>0?.8:.92});l=10;for(let{s:m,w:x,k:M}of Y5()){let b=u=>hn(M*7+u)-.5,k=io.top-io.thick/2+.004*b(1),z=io.t;t(l++,f(m+.006*b(2),-z+.02*b(3),k+.003*b(4)),f(m-.006*b(2),z+.02*b(5),k-.003*b(4)),v,x,io.thick/2,{rows:6,r:.009,dark:(u,L,T,R)=>as(T)>z-.014?.5:(as(R)>.5?.5:1)*(L>0?.55:1)})}l=50;for(let m of[-1,1]){let x=m<0?.42:-.36,M=(It.y[0]+It.y[1])/2;for(let[b,k]of[[io.s[0]-.012,x-.004],[x+.004,io.s[1]+.012]]){let z=hn(l*3)-.5;t(l++,f(b,m*It.t+.006*z,M),f(k,m*It.t-.006*z,M+.003*z),c,It.w,(It.y[1]-It.y[0])/2,{rows:16,r:.013,dark:(L,T)=>T>.01?.66:1});let u=Math.round((k-b)/.85);for(let L=0;L<u;L++)o(f(b+(k-b)*(L+.5)/u+.05*(hn(l*5+L)-.5),m*It.t,It.y[1]-6e-4),h,l*9+L-450)}}l=60;for(let m of[-1,1])for(let x of[-1,1])t(l++,f(m*nt.end[0],x*nt.end[1],Y0.foot),f(m*nt.end[0],x*nt.end[1],on.y[0]+.004),v,Y0.s,Y0.t,{rows:6,r:.012,dark:(M,b,k)=>k>.52?.62:1});for(let m of[-1,1])t(l++,f(m*vo.s,-vo.t-.012*m,(vo.y[0]+vo.y[1])/2),f(m*vo.s,vo.t-.01*m,(vo.y[0]+vo.y[1])/2),v,vo.w,(vo.y[1]-vo.y[0])/2,{rows:9,r:.01,rake:.55,dark:(x,M,b)=>as(b)<.44?.52:1});let _=60;for(let m of[-1,1])for(let x of[-1,1])o(f(m*(vo.s+vo.w-4e-4),x*nt.middle,.078),v.clone().multiplyScalar(m),_++);l=66,t(l++,f(io.s[0]+.023,-.417,.112),f(io.s[0]+.023,.417,.112),h,.171,.02,{rows:4,r:.006,dark:m=>m>.15?.5:m<-.02?.7:.88});let w=(m,x)=>X5(m,x)+pt.over;for(let m of[-1,1]){let x=pt.s+m*(pt.w-pt.board)-.002*m,M=hn(m+41)-.5,b=k=>w(x,k)+pt.thick;t(l++,f(x,-pt.t+.006*M,b(-pt.t)+.002*M),f(x-.004*m,pt.t-.01*M,b(pt.t)-.002*M),v,pt.board-.006,pt.thick,{rows:4,r:.007,wear:1.1,dark:(k,z,u)=>as(u)>pt.t-.012?.62:z<-.006?.58:1})}for(let m of[-1,1]){let x=m*pt.bear,M=-.07,b=w(pt.s,x),k=(b-M)/2;t(l++,f(pt.s-pt.w+.02,x,(M+b)/2),f(pt.s+pt.w-.02,x+.004*m,(M+b)/2),c,.052,k,{rows:4,r:.008,dark:(z,u)=>u>k-.006?.5:.42+.18*(u+k)/(2*k)})}l=Z0;let E=[[.01,-.006],[-.008,.01]];[-1,1].forEach((m,x)=>t(l++,f(0,m*nt.middle,nn.foot),f(E[x][0],m*nt.middle+E[x][1],nn.top-.02*x),v,nn.r,nn.r,{round:!0,taper:.045,rows:14,r:.014,dark:(M,b,k)=>{let z=(nn.foot+nn.top)/2+k;return z<.42&&z>.1&&b*m<0?.74:1}}));let[g,S]=nt.mooring;t(l++,f(g,S,nn.foot),f(g-.004,S+.006,rn.top),v,rn.r,rn.r,{round:!0,taper:.03,rows:14,r:.016,dark:(m,x,M)=>{let b=(nn.foot+rn.top)/2+M;return as(b-rn.tie+.03)<.075?.66:1}});let y=Di.value?.[e?"hitch_light":"hitch"];if(y){let{pos:m,made:x,index:M,seams:b}=y,k=m.length/3,z=new Float32Array(k*3),u=Zt(0,0,0),L=Zt(0,0,0),T=Zt(0,0,0),R=Zt(0,0,0);for(let D=0;D<M.length;D+=3){let[B,P,O]=[M[D],M[D+1],M[D+2]];u.fromArray(m,B*3),L.fromArray(m,P*3).sub(u),T.fromArray(m,O*3).sub(u),R.crossVectors(L,T);for(let W of[B,P,O])for(let C=0;C<3;C++)z[W*3+C]+=R.getComponent(C)}for(let D=0;D<b.length;D+=2)for(let B=0;B<3;B++){let P=z[b[D]*3+B]+z[b[D+1]*3+B];z[b[D]*3+B]=z[b[D+1]*3+B]=P}let A=[];for(let D=0;D<k;D++){let[B,P,O]=[m[D*3],m[D*3+1],m[D*3+2]],[W,C,q]=[z[D*3],z[D*3+1],z[D*3+2]];A.push(n(f(g+B,S+O,P),Zt(p*W-d*q,C,d*W+p*q),[x[D*3],x[D*3+1],0,qi],[.0135,.0135,1,x[D*3+2]]))}for(let D=0;D<M.length;D++)r.push(A[M[D]]);return a()}{let x=e?40:76,M=e?5:8,b=rn.r*.985+.0135*.82,k=2.62,z=Math.atan2(.48-S,2.645-g),u=[],L=0,T=null,R=null;for(let B=0;B<=x;B++){let P=B/x,O=z-P*k*X0,W=Zt(g+Ii(O)*(b+.004*An(P*40)),S+An(O)*(b+.004*An(P*40)),rn.tie-.003-P*k*.0135*1.92+.004*An(O*2+1));u.push(W)}{let B=u[x],P=z-k*X0,O=Zt(Ii(P),An(P),0),W=Zt(An(P),-Ii(P),0);for(let C=1;C<=10;C++){let q=C/10;u.push(B.clone().addScaledVector(O,.016*An(q*2.4)).addScaledVector(W,.04*An(q*1.6)).add(Zt(0,0,-.19*q*(.45+.55*q))))}}let A=[];u.forEach((B,P)=>{let O=f(B.x,B.y,B.z),W=u[j5(P+1,u.length-1)],C=u[K5(P-1,0)],q=f(W.x,W.y,W.z).sub(f(C.x,C.y,C.z)).normalize(),$=Zt(0,0,0);R=(R||h.clone()).addScaledVector(q,-(R||h).dot(q)).normalize(),$.crossVectors(q,R),T&&(L+=O.distanceTo(T)),T=O;let V=P===u.length-1,H=P>u.length-3?1.22:1;for(let N=0;N<M;N++){let I=N/M*X0,Z=R.clone().multiplyScalar(Ii(I)).addScaledVector($,An(I));A.push(n(O.clone().addScaledVector(Z,.0135*(V?.55:H)),Z,[L,I,0,qi],[.0135,.0135,1,P<x?.86:1]))}});for(let B=0;B+1<u.length;B++)for(let P=0;P<M;P++){let O=A[B*M+P],W=A[B*M+(P+1)%M],C=A[(B+1)*M+P],q=A[(B+1)*M+(P+1)%M];r.push(O,W,C,W,q,C)}let D=(u.length-1)*M;for(let B=1;B+1<M;B++)r.push(A[D],A[D+B+1],A[D+B])}return a()}var oh=[.04,-.92],Z5=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${oh[0]},${oh[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${It.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(It.t-It.w).toFixed(4)}+lean.y*up),${(It.t-It.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${nt.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(nn.top-.02).toFixed(3)}-y)); if(q.y<${nt.middle}) in_=max(in_,${nn.r}-length(a-lean*t));
  a=q-vec2(${nt.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${rn.top.toFixed(3)}-y)); if(q.y<${nt.mooring[1]}) in_=max(in_,${rn.r}+.012*step(abs(t-${(rn.tie-io.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${nh-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${qi-.5}&&id<${qi+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${Z0-.5}&&id<${Z0+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
  if(at.y<${(io.top+.012).toFixed(3)}&&at.y>${(io.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.500,.470,.550):vec3(.455,.430,.560),vec3(1.17,1.11,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(It.t-It.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));



  float dry=id>65.5&&id<70.5?1.:0.;
  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine*(1.-.6*dry));

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.190:.092,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow)*(1.-dry));
  wet*=1.-dry; c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.022,.034,.022),vec3(.066,.090,.036),smoothstep(.56,.62,rag)),weed*.78*(1.-dry));
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7*(1.-dry));
  return c*shade;
}
`;function ah(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=n=>{o.call(e,n),Object.assign(n.uniforms,{uPierSea:t,uWoodTile:ut,uPierLow:Fn,uPierNone:Tt,uPierHour:Ir}),n.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),n.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+W1+$r+Z5+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function sh(e,t){let{geometry:o}=e,{position:n,normal:r}=o.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let i=1.538,s=.31,p=i+s,d=0;for(let v=0;v<n.count;v++){let c=n.getY(v)*a[5]+a[13];if(c>p||c<i-.002)continue;let h=n.getX(v)*a[0]+n.getZ(v)*a[8]+a[12],f=n.getX(v)*a[2]+n.getZ(v)*a[10]+a[14],l=i-t(h,f)+.045;if(!(l<=0||l>.61)){if(n.setY(v,n.getY(v)-l*(p-c)/(s*a[5])),r){let _=r.getX(v),w=r.getY(v)/(1+l/s),E=r.getZ(v),g=1/Math.max(1e-4,Math.sqrt(_*_+w*w+E*E));r.setXYZ(v,_*g,w*g,E*g)}d++}}return d&&(n.needsUpdate=!0,r&&(r.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),d}function lh(e,t,o,n,r,a){let i=e.position,s=e._root3q,p=n.elements,d=i.array,v=s.array;if(!(d instanceof Int16Array&&i.normalized&&v instanceof Int16Array))return()=>null;let c=i.isInterleavedBufferAttribute?i.data.stride:i.itemSize,h=i.offset||0,f=o.x/32767,l=o.y/32767,_=o.z/32767,w=p[0]/32767,E=p[5]/32767,g=p[10]/32767,S=r<=2.04?[2.04]:[1,4,8];function y(m,x,M,b,k,z,u){for(let L=m;L<x;L++){let T=t[L],R=t[L+1];if(T===R)continue;let A=v[T*4+3]*(8/32767);if(!A)continue;let D=p[12]+v[T*4]*w,B=p[13]+v[T*4+1]*E,P=p[14]+v[T*4+2]*g,O=(v[4*T]+32768>>11)*32+(v[4*T+2]+32768>>11),W=M[O];if(!W){W=new Float64Array(2+S.length*4);for(let Z=0;Z<W.length;Z+=2)W[Z]=1/0,W[Z+1]=-1/0;M[O]=W,W.number=b.push(W)-1}u[L-m]=W.number,k[0]=Math.min(k[0],D),k[2]=Math.min(k[2],P),z[0]=Math.max(z[0],D),z[2]=Math.max(z[2],P);let C=0,q=0,$=0,V=0,H=0,N=0;for(let Z=T*c+h,ne=R*c+h;Z<ne;Z+=c){let J=d[Z],re=d[Z+2];C=Math.min(C,J),q=Math.max(q,J),$=Math.min($,re),V=Math.max(V,re);let X=d[Z+1];H=Math.min(H,X),N=Math.max(N,X)}let I=l*Math.min(1,A);W[0]=Math.min(W[0],B+H*I),W[1]=Math.max(W[1],B+N*I);for(let Z=0;Z<S.length;Z++){let ne=Math.min(A,S[Z]),J=2+Z*4;W[J]=Math.min(W[J],D+C*f*ne),W[J+1]=Math.max(W[J+1],D+q*f*ne),W[J+2]=Math.min(W[J+2],P+$*_*ne),W[J+3]=Math.max(W[J+3],P+V*_*ne)}}}return(m,x)=>{let M=[],b=S.map(()=>[]),k=[1/0,0,1/0],z=[-1/0,0,-1/0],u=new Uint16Array(x-m);y(m,x,[],M,k,z,u);for(let L of M)for(let T=0;T<S.length;T++){let R=new Je,A=2+T*4;R.min.set(L[A]-.39,L[0]-.19,L[A+2]-.39),R.max.set(L[A+1]+.39,L[1]+.02,L[A+3]+.39),b[T].push(R)}return{min:k,max:z,groups:b,knobs:a,tileOf:u}}}var ih=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),ch={path_shale:.08,path_grass:.07,rod_fittings:.08},ss=[],da=new Lo;function fh(e){return ss.length=0,e.traverse(t=>{t.isMesh&&(ch[t.name]||t.userData.within)&&ss.push(t)}),ss}function Q0(e,t,o){let n=e.geometry;return n.boundingSphere||n.computeBoundingSphere(),da.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(da.center.x-t.x,da.center.z-t.z)-da.radius>e.userData.within:da.center.distanceTo(t)-da.radius>ch[e.name]*o}function uh(e,t,o,n=()=>null,r=()=>[],a=null,i=()=>null,s=()=>null){let p=new Le,d=new Ut,v=[],c=new Le,h=new Ut,f=new j,l=new Me,_=0,w=[];function E(z,u,L,T){let R=w[_-1]||={at:new Le().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return u&&R.look&&R.at.equals(z)&&R.block===L&&R.bank===T&&(!L||L.solid)||(R.n++,R.at.copy(z),R.look=u,R.block=L,R.bank=T),R.n}let g=ai(new Le),S=new Map;function y(z,u){if(!z||!u)return z||u||null;let L=S.get(u);return(!L||L.bank!==z)&&S.set(u,L={bank:z,hides:T=>z.hides(T)||u.hides(T)}),L}function m(){for(;v.length;)v.pop().isolaOccluded=!1}function x(z,u=!1){if(a)for(let L of a.bodies)L.mesh.isolaRanges=!u&&z>0&&L.shown?.[z-1]||null;for(let L of t)L.mesh.isolaRanges=z>0&&L.runs?.[z-1]?.live?L.runs[z-1]:null}let M=e.onBeforeRender,b=e.onAfterShadows,k=e.onAfterRender;return e.onBeforeRender=function(z,u,L){M.apply(this,arguments),_++;let T=o.bladeView!==!1&&!o.lodRangeOff&&L.isPerspectiveCamera&&!L.isArrayCamera;T&&d.setFromProjectionMatrix(p.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));let R=T&&o.houseHides!==!1?n(L):null,A=T&&o.bankHides!==!1?s(L):null,D=y(A,R),B=o.bankBodies!==!1&&A?.things||null,P=T&&a?i(L):null,O=E(p,T,R,A);for(let q of t){let{mesh:$,c:V,width:H}=q;if(!V.cells)continue;let N=(q.runs||=[])[_-1]||={starts:new Int32Array(V.cells.first.length),counts:new Int32Array(V.cells.first.length),count:0,live:!1};if(N.live=!o.lodRangeOff,!N.live||!$.visible||$.isolaOccluded)continue;let I=V.cells.groups[H];(N.sight!==O||N.boxes!==I||N.culled!==$.frustumCulled||!Su(N.pass,q.pass))&&(Eu(q,I,T&&$.frustumCulled?d:null,$.frustumCulled?D:null,N),N.sight=O,N.boxes=I,N.culled=$.frustumCulled,N.pass=q.pass),!N.count&&T&&$.frustumCulled&&($.isolaOccluded=!0,v.push($))}let W=null;if(a)for(let q of a.bodies){let{mesh:$}=q,V=q.shown||=[];T&&q.frame&&q.frame!==W&&(W=q.frame,h.setFromProjectionMatrix(c.copy(q.frame).invert().premultiply(p)),z?.getDrawingBufferSize&&o.roomLevels!==!1?(f.setFromMatrixPosition(L.matrixWorld).applyMatrix4(q.frame),f.grain=ku.px/(.5*L.projectionMatrix.elements[5]*z.getDrawingBufferSize(l).y)):f.grain=0),T&&$.userData.early&&$.visible&&$.onBeforeRender(z,u,L);let H=T&&o.bodyRuns!==!1&&$.visible&&!$.isolaOccluded?a.pass(q,_-1,q.frame?h:d,q.indoors?P:y(q.frame||ih($)?null:B,q.house&&R?.solid?o.houseSelf===!1?null:R.self||null:R),q.frame?f:null,P||R&&!R.solid?0:O):null;V[_-1]=H,H&&!H.count&&($.isolaOccluded=!0,v.push($))}if(T&&ss.length&&z?.getDrawingBufferSize&&o.faint!==!1){f.setFromMatrixPosition(L.matrixWorld);let q=.5*Math.abs(L.projectionMatrix.elements[5])*(z.getRenderTarget()?.height||z.getDrawingBufferSize(l).y);for(let $ of ss)$.visible&&!$.isolaOccluded&&Q0($,f,q)&&($.isolaOccluded=!0,v.push($))}let C=y(B,R?.solid?R:null);if(C)for(let{mesh:q,drift:$}of r())(C===R||!ih(q))&&q.visible&&!q.isolaOccluded&&q.geometry.boundingBox&&C.hides(g.local(q,$))&&(q.isolaOccluded=!0,v.push(q));x(_,!0)},e.onAfterShadows=function(){m(),x(_),b&&b.apply(this,arguments)},e.onAfterRender=function(){k&&k.apply(this,arguments),_=Math.max(0,_-1),x(_)},()=>{m(),_=0,x(0)}}var Q5=e=>e!==0&&(e&1)===0,mh=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,dh=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function ph(e,t,o,n,r,a){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let i=n+Math.min(e.getY(t),e.getY(t+1))*a.y-r;if(!(i>.05&&i<.8))return 0;for(let s=t;s<t+2;s++)e.setY(s,e.getY(s)-(i+.02)/a.y);return i}function hh(e,t,o,n,r){let a=1/0,i=-1/0;for(let p=t;p<t+o;p++){let d=e.getY(p);d<a&&(a=d),d>i&&(i=d)}let s=n+a*r;return s>.03&&s<1&&(i-a)*r>.02?s+.02:0}function vh(e,t,o,n,r){if(!(n>.05&&n<1))return 0;let a=1/0,i=-1/0;for(let s=t;s<t+o;s++){let p=e.getY(s);p<a&&(a=p),p>i&&(i=p)}if(n+a*r>.06||(i-a)*r<.02)return 0;for(let s=t;s<t+o;s++)e.setY(s,e.getY(s)+n/r);return n}function xh(e,t,o){let n=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let a=3*(t[r]+o[r]-2),i=a+3,s=a-6,p=a-3,d=0,v=0;for(let h=0;h<3;h++){let f=e[a+h]+e[i+h]-e[s+h]-e[p+h],l=e[i+h]-e[a+h];d+=f*f/4,v+=l*l}let c=Math.min(.8,.9*Math.sqrt(v)/Math.max(1,Math.sqrt(d)));for(let h=0;h<3;h++){let f=(e[a+h]+e[i+h])/2,l=f+c*(f-(e[s+h]+e[p+h])/2),_=.03*(e[i+h]-e[a+h]);e[a+h]=n(l-_),e[i+h]=n(l+_)}}}var J5=.27,eg=.23,J0=.22;function gh(e,t,o,n){let r=0,a=[0,0,0,0];for(let i=o;i<n;){if(!Q5(t[i*4+3])){i++;continue}let s=i*3;i+=8;let p=0,d=0,v=!1,c=0,h=0,f=0,l=0,_=0,w=0;for(let m=0;m<4;m++){let x=s+m*6,M=e[x+3]-e[x],b=e[x+4]-e[x+1],k=e[x+5]-e[x+2],z=(e[x]+e[x+3])/2,u=(e[x+1]+e[x+4])/2,L=(e[x+2]+e[x+5])/2;a[m]=Math.sqrt(M*M+b*b+k*k),a[m]>d&&(d=a[m]),m&&(p+=Math.sqrt((z-l)**2+(u-_)**2+(L-w)**2),M*c+b*h+k*f<0&&(v=!0)),c=M,h=b,f=k,l=z,_=u,w=L}if(!p||!v&&d<=J5*p&&a[3]<=J0*1.6*d)continue;r++;let E=Math.min(1,eg*p/d),g=0,S=0,y=0;for(let m=0;m<4;m++){let x=s+m*6,M=(e[x+3]-e[x])*g+(e[x+4]-e[x+1])*S+(e[x+5]-e[x+2])*y<0?-1:1,b=M*.5*E*(m===3&&a[3]>J0*d?J0*d/a[3]:1);for(let k=0;k<3;k++){let z=(e[x+k]+e[x+k+3])/2,u=b*(e[x+k+3]-e[x+k]);e[x+k]=Math.round(z-u),e[x+k+3]=Math.round(z+u)}g=e[x+3]-e[x],S=e[x+4]-e[x+1],y=e[x+5]-e[x+2]}}return r}async function yh(e,t,o,n){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),i=0;for(let s=0;s<e.count;s++){s&&!(s&16383)&&await n();let p=e.getX(s);r[s+1]=r[s]+p,a[s]=Math.round(t.getX(s)*65535),(!o||a[s]<32768||a[s]===65535)&&(i+=p)}return{fileStart:r,bph:a,capacity:i}}async function wh(e,t,o,n,r=!1){let a=e.position,i=e.color,s=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!i?.normalized||!s?.normalized||a.itemSize!==3||i.itemSize!==3||s.itemSize!==4||a.data?.stride!==4||i.data?.stride!==4||a.offset||i.offset||s.isInterleavedBufferAttribute||a.count!==i.count||a.count!==s.count||!(a.array instanceof Int16Array&&i.array instanceof Uint8Array&&s.array instanceof Uint8Array))return null;let p=a.array,d=i.array,v=s.array,c=t.length-1,h=t[c],f=r||h===a.count,l=f?p:new Int16Array(3*h),_=f?d:new Uint8Array(4*h);function w(E,g){let S=3*t[E],y=4*t[E];for(let m=E;m<g;m++){let x=4*t[m+1];for(let M=4*o[m];y<x;M+=4)l[S++]=p[M],l[S++]=p[M+1],l[S++]=p[M+2],_[y++]=d[M],_[y++]=d[M+1],_[y++]=d[M+2],_[y++]=v[M]}}for(let E=0;E<c;E+=8192)E&&await n(),w(E,Math.min(E+8192,c));return{position:new we(l.subarray(0,3*h),3,!0),paint(E,g,S){let y=new If(_.subarray(4*g,4*S),4);E.setAttribute("color",new Ta(y,3,0,!0)),E.setAttribute("_height4",new Ta(y,1,3,!0))}}}var tg=2.823529411764706,og=2,ng=130,ec=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function bh(e,t,o=0,n=65536){let{nb:r,cnt:a,pat:i,root:s,phase:p,pos:d,hf:v,col:c}=e,h=new Uint32Array(r+1),f=new Map,l=new Map;for(let m=0;m<r;m++)h[m+1]=h[m]+a[m];let _=m=>i[m]*16+a[m],w=(m,x)=>(m+512)*1024+x+512,E=m=>[s[m*3]*1,s[m*3+2]*.68];for(let m=0;m<r;m++)if(p[m]<t){let[x,M]=E(m),b=w(Math.floor(x/256),Math.floor(M/256)),k=f.get(b);k||f.set(b,k=[]),k.push(m),k=l.get(_(m)),k||l.set(_(m),k=[]),k.push(m)}let g=new Float32Array(r);for(let m=0;m<r;m++)if(p[m]<t){let x=255;for(let M=h[m];M<h[m+1];M++)x=Math.min(x,v[M*4]);g[m]=x*tg}let S=(m,x,M)=>{let b=s[m*3+1]*.033,k=Math.floor(x/256),z=Math.floor(M/256),u=0,L=0;for(let T=k-1;T<=k+1;T++)for(let R=z-1;R<=z+1;R++)for(let A of f.get(w(T,R))||[]){if(g[A]>600)continue;let D=s[A*3]*1-x,B=s[A*3+2]*.68-M,P=1/(D*D+B*B+900);u+=P*(s[A*3+1]*.033-g[A]),L+=P}return L?b-u/L:0},y=0;for(let m=0;m<r;m++){if(p[m]<t||p[m]>=n)continue;let[x,M]=E(m),b=ec(o+m),k=ec(o+m+1540483477),z=b*6.283185307179586,u=380+380*k,L=x+u*Math.cos(z),T=M+u*Math.sin(z),R=_(m),A=-1,D=1/0,B=Math.floor(L/256),P=Math.floor(T/256),O=S(m,x,M);if(O>ng)continue;for(let N=0;N<=3&&(N-1)*256<D;N++)for(let I=B-N;I<=B+N;I++)for(let Z=P-N;Z<=P+N;Z++)if(Math.max(Math.abs(I-B),Math.abs(Z-P))===N)for(let ne of f.get(w(I,Z))||[]){if(_(ne)!==R)continue;let J=Math.hypot(s[ne*3]*1-L,s[ne*3+2]*.68-T)+og*Math.abs(g[ne]-O);J<D&&(D=J,A=ne)}if(A<0){let N=l.get(R);if(!N)continue;A=N[Math.floor(k*N.length)]}let W=(ec(o+m+461845907)-.5)*.9,C=Math.cos(W),q=Math.sin(W),$=h[m]*4,V=h[A]*4,H=a[m]*4;for(let N=0;N<H;N+=4){let I=d[V+N],Z=d[V+N+2];d[$+N]=Math.round(C*I+q*Z),d[$+N+1]=d[V+N+1],d[$+N+2]=Math.round(C*Z-q*I),v[$+N]=v[V+N],c[$+N]=c[V+N],c[$+N+1]=c[V+N+1],c[$+N+2]=c[V+N+2]}y++}return y}var rc="ISOLA_meadow_codec",rg=843271497,oc=11,Gi=1<<oc,_h=1<<23,Ui=64,nc=Ui+88,ag=0,sg=1,ig=11,lg=12,cg=13,fg=14,ug=24,kh=32,zh=kh+128,Lh=zh+64,Th=Lh+48,Sh=Th+8;var Eh=e=>e>>>1^-(e&1),mg=255/720,Ah=8192,Xi=32768,dg=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Vi(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function ji(e,t,o,n){return Math.round((o-(e[t]+e[t+1])*.5)*n)}function $i(e,t,o,n,r){let a=ji(e,t,o,r),i=o-.5-a*n,s=o+.5-a*n,p=i>e[t]?i:e[t],d=s<e[t+1]?s:e[t+1];return p<d?(e[t]=p,e[t+1]=d,!0):(e[t]=i,e[t+1]=s,!1)}var pg=(e,t)=>e>>t&1&&e>>t+1===0;function tc(e,t,o,n,r,a,i){let s=new Float64Array(2),p=!1;for(let d=0;d<o;d++){if(pg(i,d))continue;if(!p){Vi(s,0,e[(t+d)*4+n]),p=!0;continue}let v=e[(t+d)*4+n],c=ji(s,0,v,a),h=Math.round(c*r+s[0]),f=Math.round(c*r+s[1]);if(v!==h&&(v!==f||f===h)||!$i(s,0,v,r,a))return 0}return 1}function hg(e,t,o){let n=255;for(let a=0;a<o;a++)e[(t+a)*4]<n&&(n=e[(t+a)*4]);let r=0;for(let a=0;a<o;a++)e[(t+a)*4]===n&&(r|=1<<a);return r}function vg(e,t,o,n){let{nb:r,cnt:a,pat:i,root:s}=o,p=0,d=0,v=0;for(let h=0;h<r;h++){if(n.upTo&&o.phase[h]>=n.upTo)continue;let f=a[h]=e.res(ag,8,a[h]);i[h]=e.res(sg+(f<9?f:9),0,i[h]),p=s[h*3]=e.res(ig,p,s[h*3]),d=s[h*3+1]=e.res(lg,d,s[h*3+1]),v=s[h*3+2]=e.res(cg,v,s[h*3+2])}let c=new Uint32Array(r+1);for(let h=0;h<r;h++)c[h+1]=c[h]+a[h];Mh(e,o,n,c,!0),t&&Mh(t,o,n,c,!1)}function Mh(e,t,o,n,r){let{nb:a,cnt:i,pat:s,phase:p,pos:d,hf:v,col:c}=t,h=e.enc,f=o.w,l=o.cw,_=o.cs,w=[o.step[0],o.step[2],o.step[1]],E=w.map(z=>1/z),g=new Float64Array(24),S=new Float64Array(32),y=new Float64Array(6),m=new Float64Array(3),x=[];for(let z of Object.keys(f)){let u=new Float64Array(256);f[z].forEach((L,T)=>{L&&L.forEach((R,A)=>R.forEach((D,B)=>{u[(T*4+A)*8+B]=D}))}),x[z]=u}let M=128,b=128,k=128;for(let z=0;z<a;z++){if(p[z]<Ah!==r)continue;let u=n[z],L=i[z],T=s[z],R=T===0&&L===8?0:1,A=x[T],D=l[T],B=e.res(fg+(L<9?L:9),3,h?hg(v,u,L):0),P=e.res(ug+R,5,h?tc(d,u,L,0,w[0],E[0],B)|tc(d,u,L,1,w[1],E[1],B)<<1|tc(d,u,L,2,w[2],E[2],B)<<2:0),O=0,W=0,C=0,q=!1;for(let H=0;H<L;H++){let N=(u+H)*4,I=B>>H&1,Z=I&&B>>H+1===0,ne=kh+(R*8+(H<7?H:7))*8;if(Z)d[N]=e.res(ne+6,-O,d[N]),d[N+2]=e.res(ne+6,-C,d[N+2]),d[N+1]=e.res(ne+6,-W,d[N+1]);else{if(H===0)m[0]=0,m[1]=0,m[2]=0;else if(A){let te=g[0],ce=g[1],Q=g[2],oe=H*32;for(let ee=1;ee<H;ee++){let Y=S[ee*4],ie=S[ee*4+1],de=S[ee*4+2],he=A[oe+ee-1],ue=A[oe+8+ee-1];te+=he*Y-ue*de,Q+=he*de+ue*Y,ce+=A[oe+16+ee-1]*ie+A[oe+24+ee-1]*S[ee*4+3]}m[0]=te,m[1]=ce,m[2]=Q}else m[0]=g[(H-1)*3],m[1]=g[(H-1)*3+1],m[2]=g[(H-1)*3+2];for(let te=0;te<3;te++){let ce=N+te;if(q&&P>>te&1){let Q=w[te],oe=e.res(ne+3+te,ji(y,te*2,m[te],E[te]),h?ji(y,te*2,d[ce],E[te]):0),ee=oe*Q+y[te*2],Y=oe*Q+y[te*2+1],ie=Math.round(ee),de=Math.round(Y);if(ie===de)d[ce]=ie;else{let he=(ie+.5-ee)/(Y-ee),ue=he<0?0:he>=1?7:Math.floor(he*8);d[ce]=ie+e.res(Th+ue,0,d[ce]-ie)}}else d[ce]=e.res(ne+te,Math.round(m[te]),d[ce])}}let J=d[N],re=d[N+1],X=d[N+2];if(g[H*3]=J,g[H*3+1]=re,g[H*3+2]=X,H){let te=J-g[0],ce=X-g[2];S[H*4]=te,S[H*4+1]=re-g[1],S[H*4+2]=ce,S[H*4+3]=Math.sqrt(te*te+ce*ce)}I&&(O+=J,W+=re,C+=X),!Z&&(q?(P&1&&$i(y,0,J,w[0],E[0]),P&2&&$i(y,2,re,w[1],E[1]),P&4&&$i(y,4,X,w[2],E[2])):(Vi(y,0,J),Vi(y,2,re),Vi(y,4,X),q=!0))}let $=-1;for(let H=0;H<L;H++){let N=(u+H)*4,I=B>>H&1,Z=zh+(R*8+(H<7?H:7))*4,ne;if(I&&$>=0)ne=e.res(Z,$,v[N]);else{let J=-1,re=-1;for(let te=H-1;te>=0;te--){let ce=v[(u+te)*4];if(ce>0&&ce<255){J=te;break}re<0&&(re=te)}let X=J>=0?1:2;if(J<0&&(J=re),J>=0){let te=Math.round(v[(u+J)*4]+mg*(g[H*3+1]-g[J*3+1]));te=te<0?0:te>255?255:te,ne=e.res(Z+X,te,v[N])}else ne=e.res(Z+3,0,v[N])}v[N]=ne,I&&$<0&&($=ne)}let V=u*4;for(let H=0;H<L;H++){let N=(u+H)*4,I=R*8+(H<7?H:7),Z=Lh+I*3,ne=D&&D[H],J,re,X;if(H===0)J=b,re=M,X=k;else if(ne){let Y=c[V],ie=c[V+1],de=c[V+2],he=ne[0],ue=ne[1],K=ne[2];re=Y+he[H-1],J=ie+ue[H-1],X=de+K[H-1];for(let ae=1;ae<H;ae++){let le=V+ae*4;re+=he[ae-1]*(c[le]-Y),J+=ue[ae-1]*(c[le+1]-ie),X+=K[ae-1]*(c[le+2]-de)}}else re=c[N-4],J=c[N-3],X=c[N-2];let te=e.res(Z+1,Math.round(J),c[N+1]),ce=te-J,Q=_[I],oe=e.res(Z,Math.round(re+Q[0]*ce),c[N]),ee=e.res(Z+2,Math.round(X+Q[1]*ce),c[N+2]);c[N]=oe,c[N+1]=te,c[N+2]=ee,H===0&&(M=oe,b=te,k=ee)}}}function Rh(e){let t=0,o=()=>{let i=0,s=0,p;do p=e[t++],i+=(p&127)*2**s,s+=7;while(p&128);return i},n=new Uint32Array(Sh*nc),r=new Uint8Array(Sh*Gi),a=o();for(let i=0;i<a;i++){let s=o(),p=o(),d=0,v=0;for(let c=0;c<p;c++){d+=o();let h=o();n[s*nc+d]=h|v<<16,r.fill(d,s*Gi+v,s*Gi+v+h),v+=h}}return{fc:n,lut:r}}var Ki=class{constructor(t,o,n){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=n,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let n=this.x,r=n&Gi-1,a=this.lut[t<<oc|r],i=this.fc[t*nc+a];if(n=(i&65535)*(n>>>oc)+r-(i>>>16),n<_h){let d=this.buf;do n=(n<<8|d[this.p++])>>>0;while(n<_h)}if(this.x=n,a<Ui)return o+Eh(a);let s=a-Ui,p=s>>2;return o+Eh(((4|s&3)<<p|this.raw(p))+Ui-4)}};function Dh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==rg)throw new Error("meadow codec: not a packed meadow (or an older one)");let n=o.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));return r.body=8+n,r}function xg(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Bh(e,t,o,n,r,a=!1){let i=xg(o.nb,o.nv);for(let s=0;s<o.nb;s++)i.phase[s]=dg(o.b0+s);return vg(new Ki(e,n.rans,n.bits),r?new Ki(e,r.rans,r.bits):null,i,t),a&&!r&&bh(i,Ah,o.b0,a===!0?65536:a),gg(i)}var Nh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function gg(e){let{nb:t}=e,o=new Int16Array(t*4),n=new Uint16Array(t*2),r=new Uint8Array(t*4),a=new Uint8Array(t*4);for(let i=0;i<t;i++)o[i*4]=e.root[i*3],o[i*4+1]=e.root[i*3+1],o[i*4+2]=e.root[i*3+2],n[i*2]=e.phase[i],r[i*4]=e.cnt[i],a[i*4]=e.pat[i];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:n.buffer,count:r.buffer,pattern:a.buffer}}function ac(e,t,o,n){let r=t instanceof Uint8Array?t:new Uint8Array(t),a=e.body+e.tablesLength+n.a,i={rans:r.subarray(a,a+n.aRans),bits:r.subarray(a+n.aRans,a+n.aRans+n.aBits)},s=null;if(o){let p=o instanceof Uint8Array?o:new Uint8Array(o);s={rans:p.subarray(n.b,n.b+n.bRans),bits:p.subarray(n.b+n.bRans,n.b+n.bRans+n.bBits)}}return{a:i,b:s}}function sc(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function Hh({o:e,mat:t,name:o,table:n,meshes:r,homeInverse:a,groundY:i,ground:s,footprint:p,half:d,maxWidth:v,knobs:c,rootQuant:h,windify:f,breathe:l,expanded:_}){let w=e.geometry,E=n.geometry||n.children[0]?.geometry,g=w.userData||{};kt({type:"stage",stage:"expanding"});let S=g.patterns||[],y={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},m=!!w.attributes.color,x=y.root.count,M=w.attributes.position.count,b=performance.now();n.updateWorldMatrix(!0,!1);let k=(n.geometry?n:n.children[0]).matrixWorld,z=new j,u=Uint16Array.from({length:x},(K,ae)=>y.pat.getX(ae)),L=S.map(K=>K.join()===ri),T=S.map(K=>K.length/3),R=S.map(K=>K.join()===ri?d?yu:gu:K),A=uu(w,e.scale,a,s,p),D=d,{fileStart:B,bph:P,capacity:O}=await yh(y.cnt,y.ph,D,l),W=new Int16Array(O*4),C=m?null:new Uint8Array(O*3),q=new Uint16Array(O),$=0,V=S.map(K=>dh(Math.max(...K)+1,K,ri)),H=[],N=[],I=new Uint32Array(x+1),Z=new Float32Array(x*3);for(let K=0;K<x;K++){(K&16383)===0&&K&&await l({type:"stage",stage:"expanding",frac:.6*K/x});let ae=Math.round(y.root.getX(K)*32767),le=Math.round(y.root.getY(K)*32767),ke=Math.round(y.root.getZ(K)*32767);z.set(ae,le,ke).divideScalar(32767).applyMatrix4(k),Z[K*3]=z.x,Z[K*3+1]=z.y,Z[K*3+2]=z.z;let ye=B[K+1]-B[K],Pe=P[K];if(I[K]=$,P[K]=Pe===65535?0:Pe,D&&P[K]>=Xi)continue;let Te=A(z.x,z.y,z.z,B[K],ye,P[K]/65535),Re=Te?ye:D?0:ye&1;if(!Re)continue;let _e=Te?fu(z.x,z.y,z.z,a,i,w.attributes.position,B[K],e.scale):0;Te&&!V[u[K]]&&(_e-=hh(w.attributes.position,B[K],ye,z.y+_e-i(z.x,z.z),e.scale.y)),Te&&V[u[K]]&&(H.push($),N.push(ye),ph(w.attributes.position,B[K],ye,z.y,i(z.x,z.z),e.scale)),Te&&(_e-=vh(w.attributes.position,B[K],ye,z.y+_e-i(z.x,z.z),e.scale.y));let Ee=le+Math.round(_e*(32767/k.elements[5])),tt=mh(Te,ye===8&&L[u[K]]);for(let $e=0;$e<Re;$e++){let Xe=($+$e)*4;W[Xe]=ae,W[Xe+1]=Ee,W[Xe+2]=ke,W[Xe+3]=tt,q[$+$e]=Pe}if(C){let $e=Math.round(y.col.getX(K)*255),Xe=Math.round(y.col.getY(K)*255),Gt=Math.round(y.col.getZ(K)*255);for(let _t=0;_t<Re;_t++)C[($+_t)*3]=$e,C[($+_t)*3+1]=Xe,C[($+_t)*3+2]=Gt}$+=Re}I[x]=$,B[x]!==M&&console.warn("meadow repack: vertex count mismatch",B[x],M);let ne=K=>I[K+1]>I[K]&&W[I[K]*4+3]!==0;{let K=new j,ae=new Ft,le=new j;k.decompose(K,ae,le),Math.abs(ae.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),h.c.value.copy(K),h.h.value.copy(le)}w.attributes._height&&!w.attributes._height4&&(w.setAttribute("_height4",w.attributes._height),w.deleteAttribute("_height"));let J={},re=K=>{let ae=K.isInterleavedBufferAttribute?K.data.array:K.array,le=K.itemSize,ke=K.isInterleavedBufferAttribute?K.data.stride:le,ye=K.isInterleavedBufferAttribute?K.offset:0,Pe=new ae.constructor($*le);for(let Te=0;Te<x;Te++){let Re=I[Te+1]-I[Te];if(!Re)continue;let _e=I[Te]*le,Ee=B[Te]*ke+ye;for(let tt=0;tt<Re;tt++,_e+=le,Ee+=ke)for(let $e=0;$e<le;$e++)Pe[_e+$e]=ae[Ee+$e]}return new we(Pe,le,K.normalized)},X=await wh(w.attributes,I,B,l,!D);if(X){J.position=X.position,xh(X.position.array,H,N);for(let K=0;K<x;K+=32768)gh(X.position.array,W,I[K],I[Math.min(x,K+32768)]),await l()}else for(let[K,ae]of Object.entries(w.attributes))J[K]=$<M?re(ae):ae;D&&await l(),J._root3q=new we(W.subarray(0,$*4),4,!0),J._phase=new we(q.subarray(0,$),1,!0),C&&(J.color=new we(C.subarray(0,$*3),3,!0));let te=(K,ae,le)=>K.isInterleavedBufferAttribute?new Ta(K.data,K.itemSize,K.offset+ae*K.data.stride,K.normalized):new we(K.array.subarray(ae*K.itemSize,le*K.itemSize),K.itemSize,K.normalized),ce=E.userData||{},Q=lh(J,I,e.scale,k,v,c),oe=ce.bladeChunks&&ce.bladeChunks.length?ce.bladeChunks:[{bladeStart:0,bladeCount:x}],ee=(K,ae)=>z.set(K[ae],K[ae+1],K[ae+2]).divideScalar(32767).applyMatrix4(k).toArray().map(Math.fround),Y=(K,ae,le)=>{if(!K.runs)return ie(ae,le);let ke=Math.ceil(K.bladeCount/4),ye=K.runs.slice(Math.floor((ae-K.bladeStart)/ke),Math.ceil((le-K.bladeStart)/ke)),Pe=ye.map(Re=>ee(Re,0)),Te=ye.map(Re=>ee(Re,3));return{min:[0,1,2].map(Re=>Math.min(...Pe.map(_e=>_e[Re]))),max:[0,1,2].map(Re=>Math.max(...Te.map(_e=>_e[Re])))}};function ie(K,ae){let le=1/0,ke=1/0,ye=1/0,Pe=-1/0,Te=-1/0,Re=-1/0;for(let _e=K*3;_e<ae*3;_e+=3){let Ee=Z[_e],tt=Z[_e+1],$e=Z[_e+2];le=Math.min(le,Ee),ke=Math.min(ke,tt),ye=Math.min(ye,$e),Pe=Math.max(Pe,Ee),Te=Math.max(Te,tt),Re=Math.max(Re,$e)}return{min:[le,ke,ye],max:[Pe,Te,Re]}}let de=[];for(let K=0;K<oe.length;K++){let ae=oe[K],le=ae.bladeStart+ae.bladeCount,{min:ke,max:ye}=Y(ae,ae.bladeStart,le),Pe=ae.max?[0,1,2].map(Ee=>Math.max(ae.max[Ee]-ye[Ee],ke[Ee]-ae.min[Ee],0)):[1,1,1],Te=Math.ceil(ae.bladeCount/4),Re=D?I:B,_e=ae.bladeStart;for(;_e<le;){let Ee=_e,tt=0;for(;Ee<le&&Ee-_e<Te;){let G=Re[Ee+1]-Re[Ee];if(tt+G>65535)break;tt+=G,Ee++}Ee===_e&&(Ee=_e+1);let $e=1048576,Xe=Q(_e,Ee),{tileOf:Gt}=Xe,_t=new Float64Array(Ee-_e),Ot=0,Pt=0,nr=0;for(let G=_e;G<Ee;G++)ne(G)&&(_t[Ot++]=(Gt[G-_e]*65536+P[G])*$e+(G-_e),Pt+=T[u[G]]||0,nr+=R[u[G]]?.length||0);_t.subarray(0,Ot).sort();let ln=new Uint16Array(Pt*3+nr),Uo=new Float32Array(Ot),Br=new Uint32Array(Ot),cn=new Uint32Array(Ot),Nr=Pt*3,ka=I[_e],Ms=I[Ee],ks=0,zs=0,Ls=Nr;Xe.first=new Uint32Array(Xe.groups[0].length+1).fill(Ot),delete Xe.tileOf;for(let G=0;G<Ot;G++){let fe=_e+_t[G]%$e,ve=P[fe];for(;zs<=Gt[fe-_e];)Xe.first[zs++]=G;let ze=S[u[fe]],We=I[fe]-ka;for(let st=0;st<ze.length;st++)ln[ks++]=We+ze[st];Uo[G]=Math.fround(ve/65535),Br[G]=ks;let je=R[u[fe]];for(let st=0;st<je.length;st++)ln[Ls++]=We+je[st];cn[G]=Ls}let{min:F,max:U}=Y(ae,_e,Ee);for(let G=0;G<3;G++)F[G]-=Pe[G],U[G]+=Pe[G];de.push({vA:ka,vB:Ms,index:ln,min:F,max:U,lodR1:Uo,lodEnd:Br,slimEnd:cn,whole:Nr,cells:Xe}),_e=Ee}await l({type:"stage",stage:"expanding",frac:.6+.4*(K+1)/oe.length})}n.removeFromParent(),E.dispose(),_(),console.info(`meadow repack: ${x} blades, ${$+" of "+M+(D?" verts (phone: half the blades)":" verts")}, ${S.length} patterns, ${de.length} sub-chunks (uint16) expanded in ${(performance.now()-b).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let he=new j;e.matrixWorld.decompose(new j,new Ft,he),t.vertexColors=!0,t.needsUpdate=!0,f(t,"blade",!0,he.toArray(),!0,!0,!0);let ue=[];de.forEach((K,ae)=>{let le=new Ve;for(let[Pe,Te]of Object.entries(J))le.setAttribute(Pe,te(Te,K.vA,K.vB));X&&X.paint(le,K.vA,K.vB),le.setIndex(new we(K.index,1)),K.index=null;let ke=new Je;ke.min.set(...K.min).divide(e.scale),ke.max.set(...K.max).divide(e.scale),le.boundingBox=ke,le.boundingSphere=ke.getBoundingSphere(new Lo),le.userData=w.userData;let ye;ae===0?(ye=e,e.geometry=le):(ye=new Ae(le,e.material),ye.name=e.name+"_c"+ae,ye.userData=e.userData,ye.castShadow=e.castShadow,ye.receiveShadow=e.receiveShadow,e.parent.add(ye),ye.position.copy(e.position),ye.quaternion.copy(e.quaternion),ye.scale.copy(e.scale),r.push(ye)),ue.push(ye),xn.push({mesh:ye,c:K})}),w.dispose(),console.info(`blades: ${ue.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:o,cast:!1,receive:!0,response:"meadow"}}var is=-3.52,Wh=.812,Yi=.28,yg=.015,{abs:wg,floor:Oh,max:bg,min:Ph,round:Ch}=Math;function _g(e){let t=At.x[0]+.12,o=At.x[1]-.12,n=Ph(is-At.z[0],At.z[1]-is)-.12,r=Ch((o-t)/Yi),a=Ch((n-.06)/Yi),i=new j,s=[],p=[],d=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[v,c]of e)for(let h=0;h<v.count;h++){i.fromBufferAttribute(v,h).applyMatrix4(c);let f=wg(i.z-is),l=Oh((i.x-t)/Yi),_=Oh((f-.06)/Yi),w=i.y+Wh*f,E=d[i.z>is?1:0];for(let g of[l,l+1])for(let S of[_,_+1])g>=0&&g<=r&&S>=0&&S<=a&&(E[S*(r+1)+g]=Ph(E[S*(r+1)+g],w))}return d.forEach((v,c)=>{let h=s.length/3,f=0;for(let l of v)l<1/0&&(f=bg(f,l));if(f)for(let l=0;l<=a;l++)for(let _=0;_<=r;_++){let w=v[l*(r+1)+_],E=.06+(n-.06)*l/a;if(s.push(t+(o-t)*_/r,(w<1/0?w:f-.25)-Wh*E-yg,is+(c?E:-E)),_&&l){let g=h+l*(r+1)+_;p.push(g,g-1,g-r-1,g-1,g-r-2,g-r-1)}}}),{pos:s,index:p}}function Fh(e,t,o){let n=new Le().copy(o.matrixWorld).invert(),r=[];e.traverse(d=>{let v=d.material?.name,c=d.isMesh&&d.geometry.attributes.position;c&&(v===t.materials.roofPaint1||v===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(d.updateWorldMatrix(!0,!1),r.push([c,n.clone().multiply(d.matrixWorld)]))});let{pos:a,index:i}=_g(r);if(!i.length)return null;let s=new Ve;s.setAttribute("position",new ht(a,3)),s.setAttribute("normal",new ht(a.map((d,v)=>v%3===1?1:0),3)),s.setIndex(i);let p=new Ae(s,new oo({color:3809557,side:ft}));return p.name="The boards under the tiles",p.userData.houseWarp=p.userData.keepPainted=!0,o.add(p),p}var Sg=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:n,y:r,z:a},constant:i})=>n*(n>0?t.x:o.x)+r*(r>0?t.y:o.y)+a*(a>0?t.z:o.z)+i>=1e-6),ic=128,Uh=2400,Ih=2;function Eg(e,t=Uh){let o=e.geometry,n=o?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&n&&!n.isGLBufferAttribute&&(n.isInterleavedBufferAttribute?n.data.array:n.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:n.count)>=t*3)}var Mg=new Le;function qh(e,t,o,n=e.geometry.attributes.position,r=null){let a=(r?Mg.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,i=t?t.length:n.count,s=n.isInterleavedBufferAttribute?n.data.array:n.array,p=n.isInterleavedBufferAttribute?n.data.stride:n.itemSize,d=n.offset||0,v=n.normalized?s instanceof Int16Array?1/32767:s instanceof Uint16Array?1/65535:s instanceof Int8Array?1/127:1/255:1,c=[];for(let h=0;h<i;h+=ic*3){let f=new Je,{min:l,max:_}=f;for(let w=h,E=Math.min(i,h+ic*3);w<E;w++){let g=(t?t[w]:w)*p+d,S=s[g]*v,y=s[g+1]*v,m=s[g+2]*v,x=a[0]*S+a[4]*y+a[8]*m+a[12],M=a[1]*S+a[5]*y+a[9]*m+a[13],b=a[2]*S+a[6]*y+a[10]*m+a[14];x<l.x&&(l.x=x),x>_.x&&(_.x=x),M<l.y&&(l.y=M),M>_.y&&(_.y=M),b<l.z&&(l.z=b),b>_.z&&(_.z=b)}c.push(f.expandByScalar(o))}return c}function Vh(){let e=[],t=new WeakSet,o=[],n={};function r(c,h=.02,f=!1){if(t.has(c)||!Eg(c,f||c.userData.houseWarp?1:Uh))return null;t.add(c),c.updateWorldMatrix(!0,!1);let l=c.geometry,_=new Map,w=c.matrixWorld.clone(),E=f?.isMatrix4?o.find(S=>S.equals(f))||o[o.push(f.clone())-1]:null;for(let S of new Set([l.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(y=>y.index)])){if(S===void 0||S&&!S.array)continue;let y=qh(c,S?S.array:null,h,void 0,E),m=new Je;for(let x of y)m.union(x),E&&(x.room=!0,x.slack=Math.max(0,h-.02));_.set(S||n,{boxes:y,all:m,bytes:S?S.array.BYTES_PER_ELEMENT:1,count:S?S.count:l.attributes.position.count})}let g={mesh:c,g:l,at:w,levels:_,runs:[],stray:h,indoors:!!f,frame:E,house:!!c.userData.houseWarp,own:c.onBeforeRender!==Wr.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[..._.values()].map(S=>S.boxes.length))};return e.push(g),g}function a(c,h=null){let f=e.find(E=>E.mesh===c),l=c.userData.lod,_=c.geometry.attributes.position;if(!f||!l||!f.at.equals(c.matrixWorld))return;let w=h?{array:h,itemSize:3,count:h.length/3}:_;if(w.isInterleavedBufferAttribute?w.data.array:w.array){for(let E of[l.near,l.far,...(l.fine||[]).map(g=>g.index)])if(E?.array&&!f.levels.has(E)){let g=qh(c,E.array,f.stray,w,f.frame),S=new Je;for(let y of g)S.union(y),f.frame&&(y.room=!0,y.slack=Math.max(0,f.stray-.02));f.levels.set(E,{boxes:g,all:S,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),g.length>f.most&&(f.most=g.length,f.runs.length=0)}}}function i(c,h,{whole:f,ranges:l,boxes:_,levels:w},E){let g=e.find(m=>m.mesh===c);if(!g||!g.frame||g.own||!g.levels.has(c.geometry.index))return!1;let S=[],y=new Je;for(let m=0;m<_.length;m+=6){let x=new Je;x.min.fromArray(_,m),x.max.fromArray(_,m+3),x.expandByScalar(g.stray),x.room=!0,x.slack=Math.max(0,g.stray-.02),S.push(x),y.union(x)}return g.levels.set(h,{boxes:S,all:y,bytes:h.array.BYTES_PER_ELEMENT,count:f,ranges:l,levels:w,errors:E}),S.length>g.most&&(g.most=S.length,g.runs.length=0),c.geometry.setIndex(h),c.geometry.setDrawRange(0,f),!0}let s={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function p(c,h,f,l,_=null,w=0){let{mesh:E,g,at:S}=c,y=E.geometry===g?c.levels.get(g.index||n):null;if(!y||!E.frustumCulled||!S.equals(E.matrixWorld))return null;let{count:m}=y,x=c.runs[h]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},M=Math.max(0,g.drawRange.start),b=Math.min(m,M+g.drawRange.count),k=_?_.grain:0;return w&&x.sight===w&&x.level===y&&x.block===l&&x.grain===k&&x.from===M&&x.upto===b?x.said:(x.sight=w,x.level=y,x.block=l,x.grain=k,x.from=M,x.upto=b,x.said=d(c,y,x,f,l,_,M,b))}function d(c,h,f,l,_,w,E,g){let{boxes:S,bytes:y}=h;if(f.count=f.drawn=0,!l.intersectsBox(h.all))return f;let m=Sg(l,h.all);if(_?.apart?.(h.all)&&(_=null),c.own)return S.some(z=>(m||l.intersectsBox(z))&&!(_&&_.hides(z)))?null:s;if(h.ranges){let{ranges:z,levels:u,errors:L}=h,T=0,R=-1;for(let A=0;A<S.length;A++){let D=S[A];if(!(m||l.intersectsBox(D))||_&&_.hides(D))continue;let B=0;if(w){let W=Math.max(D.min.x-w.x,0,w.x-D.max.x),C=Math.max(D.min.y-w.y,0,w.y-D.max.y),q=Math.max(D.min.z-w.z,0,w.z-D.max.z),$=Math.sqrt(W*W+C*C+q*q)*w.grain;for(;B<L.length&&L[B]<=$;)B++}let P=z[(A*u+B)*2],O=z[(A*u+B)*2+1];O&&(P===R?f.counts[T-1]+=O:(f.starts[T]=P*y,f.counts[T++]=O),R=P+O,f.drawn+=O)}return f.count=T,f}let x=ic*3,M=0,b=-Ih-2,k=0;for(let z=Math.floor(E/x),u=Math.min(S.length,Math.ceil(g/x));z<u;z++){if(!(m||l.intersectsBox(S[z]))||_&&_.hides(S[z]))continue;let L=Math.max(E,z*x),T=Math.min(g,(z+1)*x);M&&z-b<=Ih+1?f.counts[M-1]+=T-k:(f.starts[M]=L*y,f.counts[M++]=T-L),b=z,k=T}f.count=M;for(let z=0;z<M;z++)f.drawn+=f.counts[z];return f}return{add:r,boxesNow:c=>e.find(f=>f.mesh===c&&!f.frame)?.levels.get(c.geometry.index||n)?.boxes||null,has:c=>e.some(h=>h.mesh===c),levelsOf:a,graded:i,pass:p,bodies:e}}var Gh={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function ls(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Gh[e.name])return Gh[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:Xn,abs:$h,asin:jh,atan2:Kh,cos:kg,floor:Xh,hypot:Yh,max:br,min:pa,sin:zg,tan:Zh}=Math,lc=.5*Xn/180,cc=.4,Lg=.3,Qh=3200,Jh=-.4,e2=.3;function t2(e){let{N:t,x0:o,z0:n,cw:r,ch:a,h:i}=e,s=new Float32Array(t*t).fill(-9);for(let v=0;v<t-1;v++)for(let c=0;c<t-1;c++){let h=v*t+c;s[h]=pa(i[h],i[h+1],i[h+t],i[h+t+1])}let p=o+t*r,d=n+t*a;return function(c,h){let f=c.matrixWorld.elements,l=c.projectionMatrixInverse.elements,_=f[12],w=f[13],E=f[14],g=Kh(-f[10],-f[8]),S=0,y=0,m=-Xn/2,x=Xn/2;if(!(w>1))return!0;for(let L=0;L<16;L++){let T=L%4/2-1,R=[T,1,-T,-1][L>>2],A=[-1,T,1,-T][L>>2],D=l[0]*R+l[8]*1+l[12],B=l[5]*A+l[9]*1+l[13],P=f[0]*D+f[4]*B-f[8],O=f[1]*D+f[5]*B-f[9],W=f[2]*D+f[6]*B-f[10],C=jh(O/Yh(P,O,W));if($h(C)>1.35)return!0;let q=Kh(W,P)-g;q>Xn&&(q-=2*Xn),q<-Xn&&(q+=2*Xn),S=pa(S,q),y=br(y,q),m=br(m,C),x=pa(x,C)}if($h(jh(-f[9]))>1.2||y-S>Xn)return!0;if(x=br(x-.06,-1.5),m+=.06,S-=lc,y+=lc,x>=0)return!1;let M=br(0,(w-e2)/Zh(-x)-cc),b=m<-.002?pa(Qh,(w-Jh)/Zh(-m)):Qh,k=-1,z=0,u=0;for(let L=g+S;;L+=lc){let T=kg(L),R=zg(L),A=M;for(;A<b;A+=cc){let B=_+T*A,P=E+R*A;if(B<o||P<n||B>=p||P>=d||!(s[br(0,Xh((P-n)/a-.5))*t+br(0,Xh((B-o)/r-.5))]>Lg))break}let D=A<b?br(.1,A-cc):b;if(k>=0&&(D<b||k<b)){if(!h)return!0;let B=pa(D,k);for(let P of[Jh,e2])for(let O of[B,b])for(let[W,C]of[[T,R],[z,u]]){if(!h.through(_+W*O,P,E+C*O))return!0;let q=pa(1,2*c.near/Yh(O,P-w));if(h.through(_+W*O*q,w+(P-w)*q,E+C*O*q))return!0}}if(k=D,z=T,u=R,L>g+y)return!1}}}var{abs:Zi,atan2:Qi,ceil:r2,cos:fc,floor:cs,max:ha,min:o2,PI:uc,sin:mc,sqrt:a2}=Math,Ji=(e,t)=>a2(e*e+t*t),xo=300,va=.5,Tg=84,Yn=r2(Tg/va),Ag=.06,Rg=.1,dc=.06,n2=.2,Dg=0;function s2(e,t=.02){let{N:o,x0:n,z0:r,cw:a,ch:i,h:s}=e,p=new Float32Array(xo*Yn),d=new Float32Array(xo),v=NaN,c=0,h=0,f=0,l=2*uc/xo,_=0,w=!0,E=0,g=new Float64Array(o*o).fill(-9);for(let u=0;u<o-1;u++)for(let L=0;L<o-1;L++){let T=u*o+L;g[T]=o2(s[T],s[T+1],s[T+o],s[T+o+1])}let S=new Float64Array(Yn),y=new Float64Array(Yn),m=new Int32Array(xo);function x(u){m[u]=E;let L=o-1,T=t+Ag,R=fc(f+u*l),A=mc(f+u*l),D=-1/0,B=w,P=0;for(let O=0,W=u*Yn;O<Yn;O++,W++){let C=S[O],q=cs((v+R*C-n)/a-.5),$=cs((h+A*C-r)/i-.5),V=q<0||$<0||q>=L||$>=L?-9:g[$*o+q];if(V<T)D=-1/0,B=!1;else{let H=(V-Rg-c)/y[O];H>D&&(D=H),B&&(P=y[O])}p[W]=D}d[u]=P}function M(u){if(!(u.y<t-.2))return!1;if(Zi(u.x-v)+Zi(u.y-c)+Zi(u.z-h)<dc)return!0;v=u.x,c=u.y,h=u.z,E=++Dg;let L=n+o*a,T=r+o*i;if(_=cs(Ji(ha(n-v,0,v-L),ha(r-h,0,h-T))/va)*va,w=_<4,f=-uc,l=2*uc/xo,!w){let R=Qi((r+T)/2-h,(n+L)/2-v),A=fc(R),D=mc(R),B=0;for(let P of[n-v,L-v])for(let O of[r-h,T-h])B=ha(B,Zi(Qi(A*O-D*P,A*P+D*O)));f=R-B,l=2*B/(xo-1)}for(let R=0;R<Yn;R++)S[R]=_+(R+.5)*va,y[R]=_+(R+1)*va;return!0}function b(u){return u.bank>>1!==E&&(u.bank=E*2+(z(u)?1:0)),(u.bank&1)===1}let k={hides(u){return u.rim>>1!==E&&(u.rim=E*2+(z(u,n2)?1:0)),(u.rim&1)===1}};function z({min:u,max:L},T=0){let R=ha(u.x-v,0,v-L.x),A=ha(u.z-h,0,h-L.z),D=Ji(R,A)-dc,B=cs((D-_)/va)-2;if(B<0||B>=Yn)return!1;let P=(u.x+L.x)/2-v,O=(u.z+L.z)/2-h,W=Qi(O,P),C=Ji(L.x-u.x,L.z-u.z)/2,q=Ji(P,O);if(q<2*C)return!1;let $=C/a2(q*q-C*C),V=q+C,H=t-c,N=o2(V,V*H/(H+ha(0,u.y-n2-t))+1.5),I=(L.y+T-c+dc)/D,Z=w?W-f:Qi(mc(W-f-l*xo/2),fc(W-f-l*xo/2))+l*xo/2,ne=cs((Z-$)/l)-1,J=r2((Z+$)/l)+1;if(!w&&(ne<0||J>=xo))return!1;for(let re=ne;re<=J;re++){let X=(re%xo+xo)%xo;if(m[X]!==E&&x(X),!(p[X*Yn+B]>I)||d[X]&&N>d[X]-1)return!1}return!0}return{from:M,hides:b,things:k}}var Bg=.07,i2=.05,Ng=.14,Hg=.05,Wg=.05,l2={x:-9,z:-3,r:13,up:.15},c2={x:29.5,z:-3.1,r:19,up:.08},pc={x:6.5,z:16.5,r:7},hc={x:42.45,z:-12.6,r:7},f2=(e,t,o)=>Math.exp(-((e-o.x)**2+(t-o.z)**2)/(o.r*o.r));function vc(e,t){let o=Hg+Wg*Og(e*.35,t*.35)+l2.up*f2(e,t,l2)+c2.up*f2(e,t,c2),n=Math.hypot(e-pc.x,t-pc.z)/pc.r,r=Math.hypot(e-hc.x,t-hc.z)/hc.r;return o*Math.min(1,Math.max(0,(n-.55)/.45))*Math.min(1,Math.max(0,(r-.55)/.45))}var el=(e,t)=>{let o=Math.sin(e*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)};function Og(e,t){let o=Math.floor(e),n=Math.floor(t),r=e-o,a=t-n,i=el(o,n),s=el(o+1,n),p=el(o,n+1),d=el(o+1,n+1),v=r*r*(3-2*r),c=a*a*(3-2*a);return i+(s-i)*v+(p-i)*c+(i-s-p+d)*v*c}function Pg({N:e,x0:t,z0:o,cw:n,ch:r,h:a},i){let s=(w,E)=>a[Math.min(e-1,Math.max(0,E))*e+Math.min(e-1,Math.max(0,w))],p=(w,E)=>{let g=(w-t)/n-.5,S=(E-o)/r-.5,y=Math.floor(g),m=Math.floor(S),x=g-y,M=S-m;return(s(y,m)*(1-x)+s(y+1,m)*x)*(1-M)+(s(y,m+1)*(1-x)+s(y+1,m+1)*x)*M},d=[],v=[],c=i+.004,h=(w,E,g)=>{let S=p(w+.35,E)-p(w-.35,E),y=p(w,E+.35)-p(w,E-.35),m=Math.hypot(S,y)||1;S/=m,y/=m;let x=vc(w,E),M=-S,b=-y,k=Ng*Math.min(1,x/.08),z=g?w-M*k:w+M*i2,u=g?E-b*k:E+b*i2,L=g?i+x-.012:i-Bg;d.push(z,L,u),v.push(g,x)},f=(w,E,g,S)=>{if(vc(w,E)<.004&&vc(g,S)<.004)return;let y=[[w,E,0],[g,S,0],[g,S,1],[w,E,0],[g,S,1],[w,E,1]],m=(w+g)/2,x=(E+S)/2,M=p(m+.3,x)-p(m-.3,x),b=p(m,x+.3)-p(m,x-.3),k=(g-w)*b-(S-E)*M;for(let[z,u,L]of k>0?y:[y[0],y[2],y[1],y[3],y[5],y[4]])h(z,u,L)},l=(w,E,g,S,y,m)=>{let x=(c-g)/(m-g);return[w+(S-w)*x,E+(y-E)*x]};for(let w=0;w<e-1;w++)for(let E=0;E<e-1;E++){let g=t+(E+.5)*n,S=o+(w+.5)*r,y=[s(E,w),s(E+1,w),s(E+1,w+1),s(E,w+1)],m=[[g,S],[g+n,S],[g+n,S+r],[g,S+r]],x=y[0]>c|(y[1]>c)<<1|(y[2]>c)<<2|(y[3]>c)<<3;if(x===0||x===15)continue;let M=[];for(let b=0;b<4;b++){let k=(b+1)%4;y[b]>c!=y[k]>c&&M.push(l(m[b][0],m[b][1],y[b],m[k][0],m[k][1],y[k]))}M.length===2?f(M[0][0],M[0][1],M[1][0],M[1][1]):M.length===4&&(f(M[0][0],M[0][1],M[1][0],M[1][1]),f(M[2][0],M[2][1],M[3][0],M[3][1]))}let _=new Ve;return _.setAttribute("position",new ht(d,3)),_.setAttribute("lip",new ht(v,2)),_.computeBoundingSphere(),_}var Cg=`attribute vec2 lip; varying vec2 vLip; varying vec3 vLipAt;
`,Fg=`vLip = lip; vLipAt = (modelMatrix * vec4(transformed, 1.)).xyz;
`,Ig=e=>`
  { float s_ = ${e.toFixed(3)}; vec2 w_ = vLipAt.xz;
    float n1 = lipNoise(w_*1.3), n2 = lipNoise(w_*5.1 + 7.), tuft = lipNoise(w_*23. + 3.);
    float y_ = vLipAt.y - s_, top_ = vLip.x;
    vec3 earth = mix(vec3(.200,.185,.088), vec3(.250,.225,.110), n1) * (.94 + .12*n2);
    vec3 grass = mix(vec3(.180,.270,.070), vec3(.225,.315,.085), n2);

    vec3 c = mix(earth, grass, smoothstep(.0, .22, top_ - (.52 + .30*tuft)));

    c *= mix(.80, 1., smoothstep(.0, .03 + .015*n2, y_));
    diffuseColor.rgb = c; }
`,qg=`float lipHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float lipNoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3. - 2.*f); return mix(mix(lipHash(i), lipHash(i + vec2(1., 0.)), u.x), mix(lipHash(i + vec2(0., 1.)), lipHash(i + 1.), u.x), u.y); }
`;function u2(e,t,o){let n=new oo({color:16777215,side:ft});o&&(n.defines={SHADE_AT_POINTS:1}),n.onBeforeCompile=a=>{let i=Fg,s=Ig(t);o&&(Object.assign(a.uniforms,{uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),a.vertexShader=`uniform mat4 uShMatrix;
`+Kn+a.vertexShader,i+=`{ vec4 s_ = uShMatrix * vec4(vLipAt + vec3(0., .03, 0.), 1.); vShade = pointShade(s_.xyz / s_.w); }
`,s=s.replace("diffuseColor.rgb = c; }","diffuseColor.rgb = c * mix(vec3(.56, .60, .70), vec3(1.), vShade); }"),a.fragmentShader=`varying float vShade;
`+a.fragmentShader),a.vertexShader=Cg+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+i),a.fragmentShader=`varying vec2 vLip; varying vec3 vLipAt;
`+qg+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+s)},n.customProgramCacheKey=()=>"the shore lip"+(o?", shaded":"");let r=new Ae(Pg(e,t),n);return r.name="the shore lip",r.frustumCulled=!0,r.matrixAutoUpdate=!1,r.updateMatrix(),r}function Gg(e,t){let o=e.index.array,n=o.length/3,r=new Float32Array(n);for(let v=0;v<n;v++)r[v]=t(o[v*3]);let a=4096,i=new Uint32Array(a+1),s=v=>Math.min(a-1,Math.max(0,v*a|0));for(let v=0;v<n;v++)i[s(r[v])+1]++;for(let v=0;v<a;v++)i[v+1]+=i[v];let p=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),d=new Float32Array(n);for(let v=0;v<n;v++){let c=i[s(r[v])]++;p[c*3]=o[v*3],p[c*3+1]=o[v*3+1],p[c*3+2]=o[v*3+2],d[c]=r[v]}return e.setIndex(new we(p,1)),d}var Ug=(e,t)=>{let o=0,n=e.length;for(;o<n;){let r=o+n>>1;e[r]>t?n=r:o=r+1}return o*3},fs=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)};function m2({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:n=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:o}},i=null,s=null,p=e,d=o,v=null,c=0,h=null;function f(w,E,g=!1,S=null){h=S;let y=w.geometry.index.count;if(v=g?ed(w.geometry,E,e):null,s=v?null:Gg(w.geometry,E),i=w,l(p,d),v){let m=null,x=w.geometry;w.onBeforeShadow=()=>{m={...x.drawRange},g0(x,v,p,1,!0)},w.onAfterShadow=()=>{m&&x.setDrawRange(m.start,m.count),m=null}}console.info(`leaf cards: ${y/3} triangles sorted by seed; the main pass draws ${(w.geometry.drawRange.count/y*100).toFixed(0)} %`)}function l(w,E,g=!1){a.uLeafKeep.value=w,a.uLeafScale.value=E,v?g0(i.geometry,v,w,c,g):i&&i.geometry.setDrawRange(0,Ug(s,w))}function _(w,E=0){if(c=r?fs(10,17,w)+fs(18,30,w):fs(Math.max(10,.017*E),Math.max(18,.034*E),w)+fs(Math.max(28,.049*E),Math.max(52,.096*E),w),d=o*(1+.15*Math.min(c,1)+.33*Math.max(c-1,0)),r){let g=fs(r.from,r.to,w);p=e+(r.keep-e)*g,d=Math.min(d,1.5)*(1+((r.scale||1)-1)*g)}return p}return{uniforms:a,attach:f,update:_,main:()=>{l(p,d),h&&(h.mesh.visible=h.on,h.on&&i.geometry.setDrawRange(0,0))},mirror:()=>{h&&(h.mesh.visible=!1),l(Math.min(t,p*(t/e)),r?d:n,!0)},keep:e}}var d2=!1;function Rn(e,t=!0){t&&!d2&&(d2=!0,kt({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function p2(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function h2(e,t=()=>!1){addEventListener("error",()=>{p2()&&Rn("The island could not load.")}),addEventListener("unhandledrejection",()=>{p2()&&Rn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),Rn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function v2(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}var jg=["walk.json","fire.json","fire.webp","cat.rig.json","catfloor.json","ballfloor.json"];function Kg(e,t="./interior/"){let o=n=>fetch(t+n,{priority:"low"}).then(r=>r.ok&&r.arrayBuffer()).catch(()=>{});fetch(t+"cabin.json",{priority:"low"}).then(n=>n.ok?n.json():null).then(n=>{if(n)for(let r of[e&&n.lightmap_phone||n.lightmap,...jg])r&&o(r)}).catch(()=>{})}function x2(e,{phone:t,still:o,off:n,plain:r,ktx2Code:a,withTextures:i,decodeWorkers:s,room:p,letGo:d}){let v=t?2132760:2160296,c,h=!1;e.prefetch=()=>{if(h||o||!window.caches||document.hidden||navigator.connection?.saveData)return;h=!0;let f=pu(t);t&&a().catch(()=>{}),Kg(t),i1(),c=caches.open("isola-world").then(async l=>{if(await l.match(f))return null;let _=await fetch(f,{priority:"low"});if(!_.ok)return null;let w=0,g=await(_.body&&typeof TransformStream=="function"?new Response(_.body.pipeThrough(new TransformStream({transform(S,y){w+=S.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(w/v,1))),y.enqueue(S)}}))):_).blob();return g.size!==v?null:(l.put(f,new Response(g)).catch(()=>{}),g)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||n)return;e.state="loading",e.t0=performance.now();let f=e.T={};e.progress=0;let l=c;c=null;let _,w=r;try{_=s();let E=import("./interior-PO2QRHMT.js");E.catch(()=>{}),t&&(w=await i());let{loadInterior:g}=await E;await g({...p(),approaching:l,loader:w,phone:t,marks:f,onProgress:S=>{e.T===f&&e.state==="loading"&&(e.progress=Math.max(e.progress,S))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Qo().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",Qo().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,d()),_?.(),w!==r&&w.ktx2Loader.dispose()}}}var tl=8,xc=6,Xg=1.8,Yg=14,Zg=.36,g2=2.8,Qg=.4;function y2({groundY:e,every:t=Qg,radius:o=.7,fade:n=g2}){let r=Array.from({length:tl},()=>new ot(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new ot(1,1,-1,-1)}},i=Array.from({length:xc},()=>({v:new ot,who:null,on:!1,age:9,from:0,force:0}));a.uBirdMark={value:i.map(E=>E.v)},a.uBirdMarkBox={value:new ot(1e9,1e9,-1e9,-1e9)};let s=-1e9,p=NaN,d=NaN,v=NaN,c=!1;function h(E){if(c)for(let g of i)g.on&&g.who===E&&(g.on=!1,g.age=0,g.from=g.v.z)}function f(E,g,S,y,m=1){if(Math.hypot(g-p,S-d)>Yg){h(E);return}let x=null,M=null;for(let k of i)k.who===E&&k.v.z>0&&Math.hypot(k.v.x-g,k.v.y-S)<.3*y&&(!x||k.on)&&(x=k),!k.on&&(!M||k.v.z<M.v.z)&&(M=k);if(x?.on)return;h(E);let b=x||M;b&&(b!==x&&b.v.set(g,S,0,y),b.who=E,b.on=c=!0,b.age=0,b.force=m)}function l(E){let g=a.uBirdMarkBox.value;if(g.set(1e9,1e9,-1e9,-1e9),!!c){c=!1;for(let S of i){S.age+=E;let y=S.v;if(S.on)y.z+=(S.force*(1+.35*Math.exp(-S.age/.15))-y.z)*(1-Math.exp(-E/.065));else{let m=Math.min(1,S.age/Xg);y.z=S.from*(1-m*m*(3-2*m))}if(y.z<.002&&!S.on){y.z=0;continue}c=!0,g.x=Math.min(g.x,y.x-y.w),g.y=Math.min(g.y,y.y-y.w),g.z=Math.max(g.z,y.x+y.w),g.w=Math.max(g.w,y.y+y.w)}}}let _=()=>{for(let E of r)E.set(0,0,-1e4,0);s=-1e9};function w(E,g){a.uPartNow.value=g;let S=Math.min(.1,Math.max(0,g-v))||0;if(v=g,Math.hypot(E.x-p,E.z-d)>2.5&&_(),p=E.x,d=E.z,l(S),E.y-e(E.x,E.z)>2.6)r[0].w=0;else{if(g-s>t&&r[0].w>0&&Math.hypot(E.x-r[1].x,E.z-r[1].y)>.05){for(let m=tl-1;m>1;m--)r[m].copy(r[m-1]);r[1].set(E.x,E.z,g,1),s=g}r[0].set(E.x,E.z,g,1)}let y=a.uPartBox.value;y.set(1e9,1e9,-1e9,-1e9);for(let m of r)m.w>0&&g-m.z<n&&(y.x=Math.min(y.x,m.x-o),y.y=Math.min(y.y,m.y-o),y.z=Math.max(y.z,m.x+o),y.w=Math.max(y.w,m.y+o))}return{uniforms:a,update:w,clear:_,tread:f,lift:h,marks:i,on:a.uPartOn}}var ol=(e=.7,t=g2)=>`
uniform vec4 uPart[${tl}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${xc}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${tl-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${Zg.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${xc}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;var w2=3,wt=1,yc={desk:4,phone:4.4},S2={desk:1.45,phone:1.18},wc=(e,t="desk")=>Math.pow(yc[t]/Math.max(e,yc[t]),S2[t]),gc=26,Jg={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[2.5,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2],[25,2]]},bc={desk:2600,phone:1650},_r=32,b2=8192,go={desk:1200,phone:1e3,near:3.2,far:7.2},E2=.33,_2=(e,t)=>Math.ceil(go[t]*wc(Math.max(0,e-.12),t)/_r),ey=(e,t,o)=>Math.ceil(Math.min(t.blades,Math.ceil(bc[o]*wc(Math.max(0,e-.12),o)))/_r),ty=(e,t)=>{let o=Math.min(1,Math.max(0,(e-.12-go.near)/(go.far-go.near)));return Math.ceil(go[t]*Math.min(1,1.6*(1-o*o*(3-2*o)))/_r)},oy=e=>Jg[e].map(([t,o],n,r)=>{let a=n?r[n-1][0]:0;return{to:t,pairs:o,from:a,blades:Math.ceil(bc[e]*wc(a,e))}});function M2(e,t,o,n=320){let r=new Uint16Array(n*n*4),a=La.toHalfFloat;for(let s=0,p=0;s<n;s++)for(let d=0;d<n;d++){let v=e.x+(d+.5)/n*e.z,c=e.y+(s+.5)/n*e.w,h=t(v,c);r[p++]=a(h),r[p++]=a(h>-.06?Math.max(-.5,Math.min(1,o(v,c))):-.5),r[p++]=a(tu(v,c)[0]),r[p++]=a(ou(v,c))}let i=new Ro(r,n,n,un,Zo);return i.magFilter=i.minFilter=eo,i.generateMipmaps=!1,i.needsUpdate=!0,i.name="turf-map",i}var ny={x:[3.04,6.36],z:[.8,1.62]},ry={x:[.44,1.3],z:[.8,1.35]},ay=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${gc} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${gc}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${gc}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
  if(in_>-.40){ vec2 cell_=(root-uWalkStoneBox.xy)/${Ys.toFixed(2)}-.5; for(int k_=0;k_<4;k_++){ vec2 c_=floor(cell_)+vec2(k_-2*(k_/2),k_/2)+.5; vec4 st_=texture2D(uWalkStones,c_*${Ys.toFixed(2)}/uWalkStoneBox.zw); if(st_.b>0.){ vec2 o_=root-uWalkStoneBox.xy-c_*${Ys.toFixed(2)}-(st_.rg*2.-1.)*${su.toFixed(2)}; float r_=st_.b*${iu.toFixed(2)}, d_=length(o_); if(d_<r_+.010)return; float p_=1.-smoothstep(r_,r_+.34,d_); nigh_=max(nigh_,1.-smoothstep(r_*1.3,r_+.34,d_)); if(p_>rock_){ rock_=p_; away_=o_/max(d_,1e-4); } } } }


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

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[ny,ry].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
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

  float a=${nu.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+2.6*(h.z-.5)+.9*(gpNoise(root*.9+41.)-.5); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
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
`,sy=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.-.10*smoothstep(-.35,.35,-vAcross)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,iy=[],nl=[],ly=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function cy(e,t,o,n,r){for(let a=0;a<e.length;a++){let{normal:i,constant:s}=e[a];if(!(i.x*(t+(i.x>0?wt+.35:-.35))+i.y*(i.y>0?r+.35:n)+i.z*(o+(i.z>0?wt+.35:-.35))+s>0))return!1}return!0}function fy(e,t){let o=e.image.width,n=e.image.data,r=La.fromHalfFloat,a=f=>Math.floor((t.x+(f+.5)/o*t.z)/wt),i=f=>Math.floor((t.y+(f+.5)/o*t.w)/wt),s=a(0),p=i(0),d=a(o-1)-s+1,v=i(o-1)-p+1,c=new Float64Array(d*v).fill(1/0),h=new Float64Array(d*v).fill(-1/0);for(let f=0;f<o;f++)for(let l=0;l<o;l++){let _=(f*o+l)*4,w=r(n[_]);if(r(n[_+1])<=0||w<.05)continue;let E=(a(l)-s)*v+i(f)-p;c[E]=Math.min(c[E],w),h[E]=Math.max(h[E],w)}return{a:s,c:p,w:d,h:v,low:c,high:h}}function uy(e,t,o,n,r){let{a,c:i,w:s,h:p,low:d,high:v}=n,c=o.at(-1).to,h=0,f=Math.max(a,Math.floor((e.x-c)/wt)),l=Math.min(a+s-1,Math.floor((e.x+c)/wt)),_=Math.max(i,Math.floor((e.z-c)/wt)),w=Math.min(i+p-1,Math.floor((e.z+c)/wt));for(let E=f;E<=l;E++)for(let g=_;g<=w;g++){let S=E*wt,y=g*wt,m=Math.max(S-e.x,0,e.x-S-wt),x=Math.max(y-e.z,0,e.z-y-wt);if(m*m+x*x>c*c*1.0001)continue;let M=(E-a)*p+g-i,b=d[M],k=v[M];if(k<b)continue;let z=Math.max(b-e.y,0,e.y-k),u=Math.sqrt(m*m+z*z+x*x);if(u>=c||t&&!cy(t,S,y,b,k))continue;let L=iy[h]||={x:.5,z:.5,d:.5,level:0},T=0;for(;T<o.length&&!(u<o[T].to);)T++;L.x=S,L.z=y,L.d=u,L.level=T,nl[h++]=L}nl.length=h,nl.sort(ly);for(let E=0;E<h;E++)r(nl[E]);return h}var my=(e,{from:t,to:o})=>{let n=Math.max(t,.4*o),r=Math.min(1,Math.max(0,(e-n)/(.99*o-n)));return r*r*(3-2*r)};function dy(e,t,o){let n=new Uint8Array(e.w*e.h),{width:r,height:a,data:i}=t?.image||{};if(!i||!o)return n;for(let s=0,p=2;s<a;s++)for(let d=0;d<r;d++,p+=4){let v=(i[p]/255-.5)*2*eu;if(v<-E2||v>.06)continue;let c=Math.floor((o.x+(d+.5)/r*o.z)/wt)-e.a,h=Math.floor((o.y+(s+.5)/a*o.w)/wt)-e.c;c>=0&&h>=0&&c<e.w&&h<e.h&&(n[c*e.h+h]=1)}return n}function k2(e,t,o,n){t.uTurf.value=o;let r=oy(e),a=new ar,i=new Le,s=new Ut,p=new Me;a.name="fine_turf";let d=new Et({side:ft,defines:{SHADE_AT_POINTS:1,LOW_FROM:b2,LOW_MOST:go[e].toFixed(1),LOW_NEAR:go.near.toFixed(1),LOW_FAR:go.far.toFixed(1),EDGE_IN:E2.toFixed(2),TURF_FALL:S2[e].toFixed(3),DAY_REACH:e==="phone"?".55":".68",...e==="phone"?{EASED:1}:{}},vertexShader:In+vn+Vs+ol()+Kn+Jd+zi+ay,fragmentShader:sy,uniforms:{...t,uMost:{value:bc[e]},uReach:{value:r.at(-1).to},uFull:{value:yc[e]},uPx:{value:.001}}});d.name="fine turf";let v=fy(o,n),c=(y,m)=>(Math.round(y/wt)-v.a)*v.h+Math.round(m/wt)-v.c,h=dy(v,t.uTread?.value,t.uTreadFrame?.value),f=h.reduce((y,m)=>y+m,0),l=[...r,{from:0,to:go.far,pairs:e==="phone"?2:3,blades:go[e]}].map((y,m)=>{let x=new Xf,M=m<r.length?r[m+1]:null,b=y.pairs+(M&&M.pairs<y.pairs?10*M.pairs:0),k=[],z=[],u=Math.ceil(y.blades/_r)*Math.ceil(Math.PI*((y.to/wt+1.5)**2-Math.max(0,y.from/wt-1)**2))+(m<r.length?0:f*_2(go.far,e));for(let R=0,A=0;R<_r;R++,A+=y.pairs*2)for(let D=0;D<y.pairs;D++)k.push(D,-1,b,D,1,b),D&&(z.push(A+D*2-2,A+D*2-1,A+D*2),D<y.pairs-1&&z.push(A+D*2-1,A+D*2+1,A+D*2));x.setAttribute("position",new ht(k,3)),x.setIndex(z);let L=new qf(new Float32Array(u*4),4);L.setUsage(Ds),x.setAttribute("aSquare",L),x.instanceCount=0;let T=new Ae(x,d);return T.name="fine_turf",T.frustumCulled=T.castShadow=T.matrixAutoUpdate=!1,T.raycast=()=>{},T.renderOrder=-1,T.layers.set(w2),a.add(T),{m:T,g:x,squares:L,most:u,count:0}}),_=()=>{for(let y of l)y.m.visible=y.count>0,y.g.instanceCount=y.count,y.count&&(y.squares.clearUpdateRanges(),y.squares.addUpdateRange(0,y.count*4),y.squares.needsUpdate=!0)},w=({x:y,z:m,d:x,level:M})=>{let b=l[M],k=Math.sin(y*12.9898+m*78.233)*43758.5453,z=b.squares.array,u=.99*my(x,r[M]);for(let T=0,R=Math.min(ey(x,r[M],e),b.most-b.count);T<R;T++){let A=b.count++*4;z[A]=y,z[A+1]=m,z[A+2]=k-Math.floor(k),z[A+3]=T*_r+u}let L=h[c(y,m)];if(L||x<go.far){let T=l.at(-1),R=T.squares.array,A=Math.max(x<go.far?ty(x,e):0,L?_2(x,e):0);for(let D=0,B=Math.min(A,T.most-T.count);D<B;D++){let P=T.count++*4;R[P]=y,R[P+1]=m,R[P+2]=k-Math.floor(k),R[P+3]=b2+D*_r}}},E=new Map,g=(y,m)=>{let x=c(y,m),M=E.get(x);return M||E.set(x,M=new Je(new j(y-.35,v.low[x]-.05,m-.35),new j(y+wt+.35,v.high[x]+.5,m+wt+.35))),M},S={group:a,levels:r,material:d,on:!0,squares:0,update(y,m){if(a.visible=S.on&&y.position.y<24,!!a.visible){y.layers.enable(w2),y.updateMatrixWorld(),s.setFromProjectionMatrix(i.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse)),m.getDrawingBufferSize(p),d.uniforms.uPx.value=2/(y.projectionMatrix.elements[5]*p.y);for(let x of l)x.count=0;S.squares=uy(y.position,s.planes,r,v,w),_()}},cut(y){if(!y||!a.visible)return;let m=NaN,x=NaN,M=!1;S.squares=0;for(let b of l){let k=b.squares.array,z=0;m=NaN;for(let u=0;u<b.count;u++){let L=u*4;(k[L]!==m||k[L+1]!==x)&&(m=k[L],x=k[L+1],M=y.hides(g(m,x)),!M&&b!==l.at(-1)&&S.squares++),!M&&(z!==u&&k.copyWithin(z*4,L,L+4),z++)}b.count=z}_()}};return S}function py(e){let t={},o=[];for(let[n,[r,a,i]]of Object.entries(Nh)){let s=r*a,p=i==="b",d=new Uint8Array((p?e.nb:e.nv)*s);o.push({name:n,dst:d,stride:s,blade:p}),t[n]=d.buffer}return{views:t,put(n,r){let a=e.segments[n];for(let{name:i,dst:s,stride:p,blade:d}of o)s.set(new Uint8Array(r[i]),(d?a.b0:a.v0)*p)}}}var z2=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function hy(e,t,{workerUrl:o,workers:n=4,twins:r=!1}={}){let a=Dh(e),i=a.segments,s=Math.min(i.length,n),p=py(a),d=async()=>{let h=Rh(sc(a,e));for(let[f,l]of i.entries()){await new Promise(E=>setTimeout(E,0));let{a:_,b:w}=ac(a,e,t,l);p.put(f,Bh(h,a.params,l,_,w,r))}return{header:a,views:p.views}};if(!o||s<1||typeof Worker>"u")return d();let v=[],c;try{await new Promise((h,f)=>{let l=0,_=0;c=ei(15,()=>f(new Error("the workers say nothing")));let w=E=>{if(l>=i.length)return;let g=l++,{a:S,b:y}=ac(a,e,t,i[g]),m={i:g,seg:i[g],params:a.params,twins:r,a:z2(S),b:z2(y)};E.tables||(m.tables=sc(a,e).slice(),E.tables=!0),E.postMessage(m,[m.a.rans.buffer,m.a.bits.buffer,...m.b?[m.b.rans.buffer,m.b.bits.buffer]:[],...m.tables?[m.tables.buffer]:[]])};for(let E=0;E<s;E++){let g=new Worker(o,{type:"module"});g.onmessage=({data:S})=>{if(c.heard(),S.error){f(new Error("meadow worker: "+S.error));return}try{p.put(S.i,S.views)}catch(y){f(y);return}++_===i.length?h():w(g)},g.onerror=S=>f(S.error||new Error("meadow worker: "+(S.message||"failed to start"))),v.push(g),w(g)}})}catch(h){return console.warn("meadow: decoding on the main thread ("+h.message+")"),d()}finally{c?.end();for(let h of v)h.terminate()}return{header:a,views:p.views}}var rl=class{constructor(t,o){this.name=rc,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[rc];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(n=>{let r=performance.now();return hy(n,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(n=>n.views[o.stream])):null}};var Zn=e=>+(e/1048576).toFixed(1),al="isola-visit";function L2(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function vy(e){let t=new Set,o=0,n={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,i=0;for(let p of Object.values(a.attributes)){let d=p.isInterleavedBufferAttribute?p.data:p;t.has(d)||(t.add(d),i+=(p.isInterleavedBufferAttribute?d.stride*d.count:p.count*p.itemSize)*L2(p))}a.index&&!t.has(a.index)&&(t.add(a.index),i+=a.index.count*L2(a.index)),o+=i;let s=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";n[s]=(n[s]||0)+i}),{bytes:o,by:n}}function xy(e,t=[]){let o=new Set,n=0,r=[],a=i=>{if(!i||!i.isTexture||i.isRenderTargetTexture||o.has(i)||!i.image)return;o.add(i);let s=i.image,p=s.width||0,d=s.height||0;if(!p||!d)return;let v=p*d*(i.isCompressedTexture?1:4)*(i.generateMipmaps||i.isCompressedTexture&&i.mipmaps&&i.mipmaps.length>1?4/3:1);n+=v,r.push({name:i.name||(s.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:p,h:d,mb:Zn(v)})};e.traverse(i=>{let s=i.material?[].concat(i.material):[];for(let p of s){for(let d of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(p[d]);if(p.uniforms)for(let d of Object.values(p.uniforms))a(d&&d.value)}});for(let i of t)a(i);return r.sort((i,s)=>s.mb-i.mb),{bytes:n,list:r}}function T2(e){let{renderer:t,scene:o}=e,n=[],r=!1,a=null;try{let v=localStorage.getItem(al);(v==="loading"||v==="ready")&&(a="died while "+v),localStorage.setItem(al,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(al,"left")}catch{}});let i=null,s=-1e9,p=(v=!0)=>{let c=performance.now();(v||!i||c-s>1e4)&&(i={geo:vy(o),tex:xy(o,e.extraTextures||[])},s=c);let{geo:h,tex:f}=i,l=(e.targets?e.targets():[]).map(x=>({...x,mb:Zn(x.w*x.h*x.bpp)})),_=+l.reduce((x,M)=>x+M.mb,0).toFixed(1),w=n.slice().sort((x,M)=>x-M),E=w.length?{median:+w[w.length>>1].toFixed(1),p90:+w[Math.floor(w.length*.9)].toFixed(1),n:w.length}:null,g=performance.memory?Zn(performance.memory.usedJSHeapSize):null,S=e.load?e.load():{},y=x=>S[x]===void 0?null:Math.round(S[x]-S.t0),m=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[m.width,m.height],css:[innerWidth,innerHeight],geometryMB:Zn(h.bytes),geometryBy:Object.fromEntries(Object.entries(h.by).sort((x,M)=>M[1]-x[1]).slice(0,12).map(([x,M])=>[x,Zn(M)])),texturesMB:Zn(f.bytes),textures:f.list.slice(0,12),targetsMB:_,targets:l,totalMB:+(Zn(h.bytes)+Zn(f.bytes)+_+(g||0)).toFixed(0),heapMB:g,frame:E,programs:(t.info.programs||[]).length,load:{fetched:y("fetched"),parsed:y("parsed"),meadow:y("meadow"),visited:y("visited"),ready:y("ready"),meadowFetched:y("meadowFetched"),meadowReady:y("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>p(!0);let d=null;if(e.overlay){d=document.createElement("pre"),d.id="stats",d.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(d);let v=()=>{let c=p(!1),h=c.tier||{};d.textContent=[`${c.build}  ${h.memory?"phone tier":"desktop tier"}${h.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${h.applied&&h.applied.length?"  ladder "+JSON.stringify(h.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(v,1e3),setTimeout(v,100)}return{frame(v){v>0&&v<500&&(n.push(v),n.length>240&&n.shift())},ready(){r=!0;try{localStorage.setItem(al,"ready")}catch{}},snapshot:p}}var xa=.3,gy=.03,yy=16,A2=1.1,wy=6.5,R2=.35,by=.25,_y=.3,Sy=.7,B2=.7,N2=1.3,Ey=1.5,_c=.25,My=[2,3],ky=.1,D2=.62,zy=4;function H2({camera:e,grid:t,eye:o=1.8,pad:n=Sy}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:n,room:1,close:!1,hold:!1,rise:0,slope:0,stood:0,left:NaN,since:9};function a(m){let M=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let b=new j,k=new Je().setFromObject(m),z={N:112,x0:k.min.x,z0:k.min.z,cw:(k.max.x-k.min.x)/112,ch:(k.max.z-k.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let u=0;u<M.count;u++){b.fromBufferAttribute(M,u).applyMatrix4(m.matrixWorld);let L=Math.min(111,Math.max(0,Math.floor((b.x-z.x0)/z.cw))),R=Math.min(111,Math.max(0,Math.floor((b.z-z.z0)/z.ch)))*112+L;b.y>z.h[R]&&(z.h[R]=b.y)}for(let u=0;u<6;u++){let L=z.h.slice();for(let T=0;T<112;T++)for(let R=0;R<112;R++){let A=T*112+R;if(L[A]>-1e8)continue;let D=-1e9;for(let[B,P]of[[1,0],[-1,0],[0,1],[0,-1]]){let O=R+B,W=T+P;if(O<0||W<0||O>=112||W>=112)continue;let C=L[W*112+O];C>D&&(D=C)}D>-1e8&&(z.h[A]=D)}}for(let u=0;u<12544;u++)z.h[u]<-1e8&&(z.h[u]=0);r.grid=z}function i(m,x){let M=r.grid;if(!M)return 0;let b=(m-M.x0)/M.cw-.5,k=(x-M.z0)/M.ch-.5;if(b<-1||k<-1||b>M.N||k>M.N)return 0;let z=Math.min(M.N-2,Math.max(0,Math.floor(b))),u=Math.min(M.N-2,Math.max(0,Math.floor(k))),L=Math.min(1,Math.max(0,b-z)),T=Math.min(1,Math.max(0,k-u)),R=M.h,A=M.N,D=R[u*A+z]*(1-L)+R[u*A+z+1]*L,B=R[(u+1)*A+z]*(1-L)+R[(u+1)*A+z+1]*L;return D*(1-T)+B*T}let s=new j,p=new j;function d(m,x,M){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let b=new j;m.matrixWorld.decompose(new j,new Ft,b);let k=m.geometry.boundingBox.clone();k.min.x-=x/b.x,k.max.x+=x/b.x,k.min.y-=x/b.y,k.max.y+=x/b.y,k.min.z-=x/b.z,k.max.z+=x/b.z,r.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:k,tag:M})}function v(m,x,M=[]){m.updateWorldMatrix(!0,!1);let b=m.geometry.attributes.position,k=new j,z=[],u=0,L=0,T=-1e9;for(let q=0;q<b.count;q+=Math.max(1,Math.floor(b.count/2e3)))k.fromBufferAttribute(b,q).applyMatrix4(m.matrixWorld),z.push([k.x,k.z]),u+=k.x,L+=k.z,T=Math.max(T,k.y);u/=z.length,L/=z.length;let R=0,A=0,D=0;for(let[q,$]of z)R+=(q-u)**2,A+=(q-u)*($-L),D+=($-L)**2;let B=.5*Math.atan2(2*A,R-D),P=Math.cos(B),O=Math.sin(B),W=1e9,C=-1e9;for(let[q,$]of z){let V=(q-u)*P+($-L)*O;W=Math.min(W,V),C=Math.max(C,V)}r.lines.push({ax:u+P*W,az:L+O*W,bx:u+P*C,bz:L+O*C,r:x,top:T+x,gaps:M.map(([q,$])=>(q-u)*P+($-L)*O-W),long:C-W})}let c={r:0,slope:0,to:0};function h(m,x){let M=1e9;for(let z of m.gaps)Math.abs(z-x)<Math.abs(M)&&(M=z-x);let b=Math.abs(M),k=Math.min(1,Math.max(0,(b-ky)/D2));return c.r=m.r*k*k*(3-2*k),c.slope=m.r*6*k*(1-k)/D2,c.to=b>1e8||b<.02?0:Math.sign(M),c}function f(m,x){let M=m.dot(x);M<0&&m.addScaledVector(x,-M)}function l(m){let x=1e9;for(let b of r.boxes)x=Math.min(x,b.bb.clampPoint(s.copy(m).applyMatrix4(b.inv),s).applyMatrix4(b.mat).distanceTo(m));for(let b of r.lines){let k=b.bx-b.ax,z=b.bz-b.az,u=Math.min(1,Math.max(0,((m.x-b.ax)*k+(m.z-b.az)*z)/(k*k+z*z||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(m.x-b.ax-u*k,m.z-b.az-u*z)-b.r),Math.max(0,m.y-b.top)))}let M=r.trunk;return M&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(m.x-M.x,m.z-M.z)-M.r),Math.max(0,m.y-M.top)))),x}function _(m,x,M){if(!M)for(let k of r.boxes){if(s.copy(m).applyMatrix4(k.inv),!k.bb.containsPoint(s))continue;let z=[s.x-k.bb.min.x,k.bb.max.x-s.x,1/0,k.bb.max.y-s.y,s.z-k.bb.min.z,k.bb.max.z-s.z],u=0;for(let L=1;L<6;L++)z[L]<z[u]&&(u=L);u===0?s.x=k.bb.min.x:u===1?s.x=k.bb.max.x:u===3?s.y=k.bb.max.y:u===4?s.z=k.bb.min.z:s.z=k.bb.max.z,m.copy(s.applyMatrix4(k.mat)),x&&(p.set(u===0?-1:u===1?1:0,u===3?1:0,u===4?-1:u===5?1:0).transformDirection(k.mat),f(x,p))}for(let k of r.lines){if(m.y>k.top)continue;let z=k.bx-k.ax,u=k.bz-k.az,L=z*z+u*u||1,T=Math.min(1,Math.max(0,((m.x-k.ax)*z+(m.z-k.az)*u)/L)),R=m.x-(k.ax+T*z),A=m.z-(k.az+T*u),D=Math.hypot(R,A),B=k.gaps?.length?h(k,T*k.long):(c.r=k.r,c.slope=c.to=0,c);if(D<B.r){let P=B.r/Math.max(D,1e-4);if(m.x=k.ax+T*z+R*P,m.z=k.az+T*u+A*P,x&&D>1e-4){let O=z/k.long*B.to,W=u/k.long*B.to,C=1/Math.hypot(1,B.slope),q=Math.min(0,x.x*R/D+x.z*A/D);f(x,p.set((R/D+O*B.slope)*C,0,(A/D+W*B.slope)*C)),x.x-=O*q*.8,x.z-=W*q*.8}}}let b=r.trunk;if(b&&m.y<b.top){let k=m.x-b.x,z=m.z-b.z,u=Math.hypot(k,z);if(u<b.r){let L=b.r/Math.max(u,1e-4);m.x=b.x+k*L,m.z=b.z+z*L,x&&u>1e-4&&f(x,p.set(k/u,0,z/u))}}}let w=new j;function E(m,x=!1,M=1/60){let b=e.position,k=Math.hypot(m.x,m.z);if(k<1e-6)return;let z=k*xa,u=m.x/k,L=m.z/k,T=Math.max(1,Math.ceil(z/.2)),R=0;for(let O=1;O<=T&&!R;O++){let W=z*O/T;w.set(b.x+u*W,b.y,b.z+L*W),_(w,null,x),Math.abs(w.x-b.x-u*W)+Math.abs(w.z-b.z-L*W)>1e-5&&(R=W)}if(!R)return;if(R<z){let O=w.x,W=w.z;w.set(b.x+m.x*xa,b.y,b.z+m.z*xa),_(w,null,x),(w.x-b.x)*u+(w.z-b.z)*L>(O-b.x)*u+(W-b.z)*L+.01&&w.set(O,b.y,W)}let A=w.x-b.x,D=w.z-b.z,B=Math.hypot(A,D);if(B>1e-9){let O=(B+gy)/B;A*=O,D*=O}if(Math.hypot(A,D)/xa<k){let O=1-Math.exp(-yy*M);m.x+=(A/xa-m.x)*O,m.z+=(D/xa-m.z)*O}}function g(m,x=!1,M=1/60){let b=e.position;if(_(b,m,x),x){let D=y(b.x,b.z)+r.eye,B=D-r.stood,P=M>0&&Math.abs(B)<.5;r.slope=P?r.slope+(B/M-r.slope)*(1-Math.exp(-12*M)):0,r.rise=P&&Number.isFinite(r.left)?(b.y-r.left)/M-r.slope:0,r.stood=D,r.left=b.y,r.since=0;return}let k=l(b);r.close=k<My[r.close?1:0];let z=r.close?Math.min(e.near,_c):r.was&&!r.hold?Ey:e.near;r.was=r.close,z!==e.near&&(e.near=z,e.updateProjectionMatrix());let u=Math.max(0,i(b.x,b.z))+r.eye;if(!m){b.y<u&&(b.y=u),r.stood=NaN;return}let L=y(b.x,b.z)+r.eye,T=b.y-L,R=m.y>Math.max(by,_y*Math.hypot(m.x,m.z)),A=L-r.stood;if(r.stood=L,M>0&&(r.slope+=((Math.abs(A)<.5?A/M:0)-r.slope)*(1-Math.exp(-12*M))),!R&&T<A2&&M>0){let D=Math.abs(A)<.5&&Math.abs(b.y-m.y*M-r.left)<.005,B=(D?r.left-L:T-Math.min(0,m.y)*M)+r.slope*M,P=D?r.rise:Math.min(0,m.y),O=wy*(.4+.6*Math.min(1,(r.since+=M)/.7)**2),W=Math.exp(-O*M),C=P+O*B,q=(B+C*M)*W;r.rise=(P-O*C*M)*W,b.y=L+q,r.left=b.y,m.y<0&&(m.y=0)}else r.rise=0,r.left=NaN;b.y<u-R2&&(b.y=u-R2,m.y<0&&(m.y=0),r.rise<0&&(r.rise=0)),m.y<0&&!(T<A2)&&(m.y=Math.max(m.y,-zy*(b.y-u)))}let S=[...Array(6)].map((m,x)=>[.7*Math.cos(x*Math.PI/3),.7*Math.sin(x*Math.PI/3)]);function y(m,x){let M=2*Math.max(0,i(m,x));for(let[b,k]of S)M+=Math.max(0,i(m+b,x+k));return M/(S.length+2)}return{COLLIDE:r,solid:l,groundY:i,level:y,pushOut:_,brake:E,registerBox:d,registerLine:v,buildGroundGrid:a,collideCamera:g}}function Ly(e,t){e?.addEventListener("animationend",o=>{o.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}var Ty=[[0,1],[3,1],[5,1],[7,.8],[9,.6],[11,.4],[13,.2]],Ay=[...Array(8)].map((e,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]);function Ry(e,t,o){let n=0;for(let[r,a]of Ty){if(a<=n)break;for(let[i,s]of Ay){let p=Math.min(1,Math.max(0,(e(t+r*i,o+r*s)+.1)/.25));if(n=Math.max(n,a*p*p*(3-2*p)),!r)break}}return n}function Dy(){let t=0,o=0,n=!1;return(r,a,i,s)=>{if(r)return n=!0,t=o=0,i;let p=i-a;if(n&&(n=!1,t=p>0&&p<.6?p:0,o=0,t))return i-t;if(!(t>.001))return t=0,i;let d=o+6*t,v=Math.exp(-6*s),c=(t+d*s)*v;return o=(o-6*d*s)*v,t=Math.max(0,Math.min(c,p)),i-t}}var W2={go:7.2,stop:10};function O2({camera:e,controls:t,canvas:o,hud:n,stickEl:r,collideCamera:a,brake:i=()=>{},fov0:s,touchFirst:p,onHeroKey:d,groundY:v=null,locked:c=()=>!1}){let h=n,f=0,l={on:!0,vel:new j,goal:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:s,push:{f:0,r:0}};function _(){let O=new j;e.getWorldDirection(O),l.pitch=Math.asin(wo.clamp(O.y,-1,1)),l.yaw=Math.atan2(-O.x,-O.z),l.roll=0,l.vel.set(0,0,0),l.goal.set(0,0,0),l.lookX=l.lookY=0}let w={f:0,r:0},E=!1;function g(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),E=!0,h.setAttribute("aria-label","Drag to look around. Use the stick to move."),Ly(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let S=O=>{O.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",O=>{if(!(c()||!l.on||O.button>1)&&(O.pointerType==="touch"&&g(),!l.drag)){l.drag=!0,l.dragId=O.pointerId,l.lastX=O.clientX,l.lastY=O.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(O.pointerId)}catch{}}}),addEventListener("pointermove",O=>{if(c()||!l.on||!l.drag||O.pointerId!==l.dragId)return;let W=O.pointerType==="touch"?.003:.0016,C=q=>Math.max(-150,Math.min(150,q));l.lookX-=C(O.clientX-l.lastX)*W,l.lookY-=C(O.clientY-l.lastY)*W,l.lastX=O.clientX,l.lastY=O.clientY}),addEventListener("pointerup",S),addEventListener("pointercancel",S),o.addEventListener("lostpointercapture",S),o.addEventListener("contextmenu",O=>{O.preventDefault(),l.drag&&S({pointerId:l.dragId})});let y=r.querySelector(".knob"),m={id:-1,cx:0,cy:0,R:40};function x(O){let W=O.clientX-m.cx,C=O.clientY-m.cy,q=Math.hypot(W,C),$=Math.min(q/m.R,1),V=q>0?W/q:0,H=q>0?C/q:0,N=$<.12?0:($-.12)/.88;w.r=V*N,w.f=-H*N,y.style.transform=`translate(${(V*$*m.R).toFixed(1)}px, ${(H*$*m.R).toFixed(1)}px)`}function M(O){O&&O.pointerId!==m.id||(m.id=-1,w.f=w.r=0,r.classList.remove("live"),y.style.transform="")}r.addEventListener("pointerdown",O=>{if(c()||m.id>=0)return;g();let W=r.getBoundingClientRect();m.cx=W.left+W.width/2,m.cy=W.top+W.height/2,m.id=O.pointerId,r.classList.add("live");try{r.setPointerCapture(O.pointerId)}catch{}x(O),O.preventDefault()}),r.addEventListener("pointermove",O=>{O.pointerId===m.id&&x(O)}),r.addEventListener("pointerup",M),r.addEventListener("pointercancel",M),r.addEventListener("lostpointercapture",M),p&&g();let b=Dy();function k(O){if(c())return;let C=O>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!P()?1:1-Math.exp(-O*14),q=l.lookX*C,$=l.lookY*C;l.lookX-=q,l.lookY-=$,l.yaw+=q,l.pitch=wo.clamp(l.pitch+$,-1.25,1.25);let V=l.yaw,H=l.pitch,N=Math.cos(H);l.push.f=(L.w?1:0)-(L.s?1:0)+w.f,l.push.r=(L.d?1:0)-(L.a?1:0)+w.r;let I=l.ground,Z=I&&I.update(e.position,O),ne=!!(Z&&Z.walk),J=ne?R.set(-Math.sin(V),0,-Math.cos(V)):R.set(-Math.sin(V)*N,Math.sin(H),-Math.cos(V)*N),re=A.set(Math.cos(V),0,-Math.sin(V)),X=D.set(0,0,0);L.w&&X.add(J),L.s&&X.sub(J),L.d&&X.add(re),L.a&&X.sub(re),(w.f||w.r)&&X.addScaledVector(J,w.f).addScaledVector(re,w.r);let te=X.lengthSq()>0,ce=v?Math.max(0,v(e.position.x,e.position.z)):0,Q=v?Ry(v,e.position.x,e.position.z)*(1-Math.min(1,Math.max(0,(e.position.y-ce-6)/14))):0,oe=Z?Z.speed:18,ee=oe+(Math.min(oe,9)-oe)*Q;if(te){let he=X.length();X.multiplyScalar(ee*Math.min(he,1)/he)}let Y=te?W2.go:W2.stop;te&&(f+=O,f>=.65&&h.classList.add("used"));let ie=!I?.guiding;if(l.goal.lerp(X,1-Math.exp(-O*Y)),ie&&i(l.goal,ne,1/0),l.vel.lerp(l.goal,1-Math.exp(-O*Y)),ie&&i(l.vel,ne,O),!te&&l.vel.lengthSq()<1e-4&&l.goal.lengthSq()<1e-4&&(l.vel.set(0,0,0),l.goal.set(0,0,0)),e.position.addScaledVector(l.vel,O),ne)I.constrain(e.position,l.vel,O);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let he=e.position.x-14.5,ue=e.position.z,K=Math.hypot(he,ue);K>300&&(e.position.x=14.5+he*300/K,e.position.z=ue*300/K)}l.roll=0,e.rotation.set(H,V,0,"YXZ");let de=e.position.y;I?.guiding||a(l.vel,ne,O),e.position.y=b(ne,de,e.position.y,O),t.target.copy(e.position).addScaledVector(J,60)}let z=new Set(["w","a","s","d"]);function u(O){return O instanceof Element&&!!O.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",O=>{if(c()||O.repeat||O.isComposing||O.metaKey||O.ctrlKey||O.altKey||u(O.target))return;let W=O.key.toLowerCase();if(W==="h"){l.ground?.guiding||d();return}z.has(W)&&(L[W]=!0,h.querySelector(`[data-key="${W}"]`).classList.add("held"),O.preventDefault())}),addEventListener("keyup",O=>{let W=O.key.toLowerCase();z.has(W)&&(L[W]=!1,h.querySelector(`[data-key="${W}"]`).classList.remove("held"))});let L={w:!1,a:!1,s:!1,d:!1};function T(){for(let O in L)L[O]=!1;h.querySelectorAll(".held").forEach(O=>O.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),l.goal.set(0,0,0),M()}addEventListener("blur",T),addEventListener("focusin",O=>{u(O.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let R=new j,A=new j,D=new j;function B(O){if(c()||!(L.w||L.a||L.s||L.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),A.set(-R.z,0,R.x);let W=Math.max(t.getDistance(),8)*.2*O;D.set(0,0,0),L.w&&D.addScaledVector(R,W),L.s&&D.addScaledVector(R,-W),L.d&&D.addScaledVector(A,W),L.a&&D.addScaledVector(A,-W),e.position.add(D),t.target.add(D);let C=t.target.x-14.5,q=t.target.z,$=Math.hypot(C,q);if($>260){let V=260/$,H=new j(C*(V-1),0,q*(V-1));t.target.add(H),e.position.add(H)}}function P(){return L.w||L.a||L.s||L.d||!!(w.f||w.r)||l.drag||l.vel.lengthSq()>1e-4||l.goal.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:w,KEYS:L,syncFromCamera:_,fly:k,walk:B,releaseMovement:T,enableTouch:g,active:P,get touchActive(){return E}}}function P2({renderer:e,q:t,touchFirst:o,dev:n,knobs:r,mirrorTarget:a,onDprChange:i,light:s=!1,hooks:p={}}){let d=o||t.get("tier")==="phone"||s;d&&(r.shadow=2048),n&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let v=A=>Math.min(A,s?1:d?1.5:2),c=v(devicePixelRatio),h=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,f=h(),l=d?2e6:42e5,_=A=>{let D=innerWidth*innerHeight*A*A;return D>l?A*Math.sqrt(l/D):A},w={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:d?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function g(){e.setDrawingBufferSize(innerWidth,innerHeight,_(f)),i()}function S(A){f=A,g()}let y,m=!1;function x(){clearTimeout(y),m=!1,y=setTimeout(()=>{m=innerWidth>0&&innerHeight>0},100)}function M(){return m?(m=!1,g(),!0):!1}function b(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=v(devicePixelRatio),f=Math.min(h(),E),x(),b()},{once:!0})}b();function k(A){let D=[];if(A.dpr!==void 0){if(A.dpr>=f)return null;let B=E;E=A.dpr,S(Math.min(f,E)),D.push(()=>{E=B,S(Math.min(h(),E))})}if(A.mirror){let B=a();if(!B)return null;let P=B.width;B.setSize(A.mirror,A.mirror),D.push(()=>B.setSize(P,P))}if(A.shadow){let B=r.shadow;r.shadow=Math.min(r.shadow||4096,A.shadow),D.push(()=>{r.shadow=B})}if(A.mirrorHalf){let B=r.mirrorHalf;r.mirrorHalf=!0,D.push(()=>{r.mirrorHalf=B})}if(A.shadowHold){let B=r.shadowHold;r.shadowHold=!0,D.push(()=>{r.shadowHold=B})}if(A.kuwHalf&&p.kuwHalf){let B=p.kuwHalf(!0);D.push(()=>p.kuwHalf(B))}if(A.samples!==void 0&&p.samples){let B=p.samples(A.samples);D.push(()=>p.samples(B))}if(A.bladeNear!==void 0&&p.bladeNear){let B=p.bladeNear(A.bladeNear);D.push(()=>p.bladeNear(B))}return w.applied.push(A),console.info("tier: "+JSON.stringify(A)+" (late frames)"),()=>{for(let B of D)B();w.applied.splice(w.applied.lastIndexOf(A),1),console.info("tier: back from "+JSON.stringify(A))}}let z=2e3,u=1e4;function L(A){return A.sort((D,B)=>D-B),A[Math.floor(A.length*.1)]}if(w.on&&typeof requestAnimationFrame=="function"){let A=[],D=0,B=performance.now(),P=O=>{let W=O-B;B=O,W>0&&W<200&&(A.push(W),D+=W),D>=z&&A.length>=30&&(w.period=Math.min(w.period,L(A)),A.length=0,D=0),!w.readyAt&&performance.now()-w.t0<6e4&&requestAnimationFrame(P)};requestAnimationFrame(O=>{B=O,requestAnimationFrame(P)})}function T(A,D,B=20){if(A>=200||(w.dts.push(A),w.span+=A,w.span<z||w.dts.length<30))return;let P=w.dts;w.dts=[],w.span=0,w.period=Math.min(w.period,L(P));let O=Math.max(1.5*w.period,B),W=0;for(let q of P)q>O&&W++;if(w.late=W/P.length,w.late>.2){if(w.calm=0,D-w.lastDown<4e3&&w.lastStepUp<w.lastDown)return;for(;w.step<w.ladder.length;){let q=w.step++,$=k(w.ladder[q]);if($){w.undo.push({i:q,undo:$}),w.lastDown=D;break}}return}w.calm=w.late<.02?w.calm+z:0;let C=w.undo[w.undo.length-1];w.calm<u||!C||(w.ups[C.i]||0)>=2||(w.undo.pop(),C.undo(),w.step=C.i,w.ups[C.i]=(w.ups[C.i]||0)+1,w.calm=0,w.lastStepUp=D)}return{memory:d,light:s,TIER:w,get dpr(){return f},fitDpr:_,applyDpr:S,tierApply:k,tierStep:T,wholeLadder:()=>{for(let A of w.ladder)k(A);w.step=w.ladder.length},requestResize:x,resizeForFrame:M,get resizePending(){return m}}}function Sc(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function C2(e){let o=new Uint8Array(131072),n=30263;function r(c,h){let f=new Float32Array(c*h);for(let l=0;l<f.length;l++)n=Math.imul(n,1664525)+1013904223>>>0,f[l]=n/4294967296-.5;return(l,_)=>{let w=l*c/256,E=_*h/256,g=Math.floor(w),S=Math.floor(E),y=w-g,m=E-S,x=M=>f[M*c+g]*(1-y)+f[M*c+(g+1)%c]*y;return x(S)*(1-m)+x((S+1)%h)*m}}let a=r(256,256),i=r(108,132),s=r(36,95),p=r(21,18),d=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let h=0;h<256;h++){let f=2*(c*256+h),l=s(h,c);o[f]=d(.54*a(h,c)+.67*i(h,c)+.38*l),o[f+1]=d(1.08*p(h,c)+.46*l)}let v=new e.DataTexture(o,256,256,e.RGFormat);return v.wrapS=v.wrapT=e.RepeatWrapping,v.minFilter=v.magFilter=e.LinearFilter,v.needsUpdate=!0,v}var Ec=8,Mc=12,By=2;function Ny(e,t,o=0,n=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/Mc))+1+Math.ceil((o*1.3+n/4)*r)):t}var kc=(e,t=0)=>e+By+2+t;function F2(e,t){let o=!!e.createQuery,n=e.ANY_SAMPLES_PASSED,r=new Et({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),a=new Ao,i=[],s=new Le,p=new Le,d=new j,v=new j,c=new Ft,h=new Ft,f=new j,l=0,_=0,w=!1,E=!1,g=new Le,S=new Le;for(let y=0;o&&y<Ec;y++){let m=new Ae(new To(2,2/Mc).translate(0,1-(2*y+1)/Mc,0),r);m.frustumCulled=!1,m.renderOrder=y,m.onBeforeRender=()=>{e.beginQuery(n,i[y]||=e.createQuery())},m.onAfterRender=()=>e.endQuery(n),a.add(m)}return{scene:a,get clear(){return l},line(y,m){if(!o)return m;if(w&&e.getQueryParameter(i[Ec-1],e.QUERY_RESULT_AVAILABLE)){for(w=!1,l=0;!E&&l<Ec&&!e.getQueryParameter(i[l],e.QUERY_RESULT);)l++;s.copy(g),p.copy(S),_=l?4:20}if(!l)return m;s.decompose(d,c,f),y.matrixWorld.decompose(v,h,f);let x=c.angleTo(h),M=d.distanceTo(v),b=.5*m*Math.abs(y.projectionMatrix.elements[5]);return x>.2||M>2||!p.equals(y.projectionMatrix)?(l=0,E=w,_=Math.min(_,4),m):Ny(l,m,x,M,b)},ask(y){return!o||w||e.isContextLost()||_-- >0?!1:(w=!0,E=!1,g.copy(y.matrixWorld),S.copy(y.projectionMatrix),!0)}}}function I2({renderer:e,samples:t,halfKuwahara:o=!1,lean:n=!1}){let r=new mn(2,2,{minFilter:eo,magFilter:eo,colorSpace:zo,samples:t});r.depthTexture=new Ns(2,2),r.depthTexture.type=zf;let a=new Ao,i=new Pf(-1,1,1,-1,0,1),s=new Et({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:C2(De)},tDiffuse:{value:r.texture},tDepth:{value:r.depthTexture},tBox:{value:null},uRes:{value:new Me(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new Ae(new To(2,2),s));let p=new Et({defines:{FAST:0,CEL:0},uniforms:s.uniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),d=new Ao;d.add(new Ae(new To(2,2),p));let v=F2(e.getContext(),{tDepth:s.uniforms.tDepth,uNear:s.uniforms.uNear,uFar:s.uniforms.uFar}),c=0;function h(V,H,N){let I=e.autoClear;V.scissorTest=!1,e.setRenderTarget(V),e.clear(),V.scissor.set(0,0,V.width,Math.min(N,V.height)),V.scissorTest=!0,e.setRenderTarget(V),e.autoClear=!1,e.render(H,i),e.autoClear=I,V.scissorTest=!1}let f=o,l=n,_,w,E=()=>l&&!f;function g(){let V=f?eo:ko,H={type:Zo,minFilter:V,magFilter:V,depthBuffer:!1,generateMipmaps:!1};if(_?.dispose(),w?.dispose(),E()){let N={type:Yo,colorSpace:zo,depthBuffer:!1,generateMipmaps:!1},I=Z=>new mn(2,2,{...N,minFilter:Z,magFilter:Z});_=I(eo),w=I(ko)}else _=new mn(2,2,{...H,minFilter:ko,magFilter:ko}),w=new mn(2,2,H);for(let N of[s,S,y])!!N.defines.LEAN!==E()&&(E()?N.defines.LEAN=1:delete N.defines.LEAN,N.needsUpdate=!0)}let S=new Et({glslVersion:za,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:`varying vec2 vUv;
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
      }`}),y=new Et({glslVersion:za,defines:{LEAN_VAR:"1.20"},uniforms:{tA:{value:null},uStep:{value:new Me}},vertexShader:S.vertexShader,fragmentShader:`precision highp float;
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
      }`});g();let m=new Ao,x=new Ao;m.add(new Ae(new To(2,2),S)),x.add(new Ae(new To(2,2),y));let M=(()=>{let V=e.getContext();return!!(V.getExtension("EXT_color_buffer_float")||V.getExtension("EXT_color_buffer_half_float"))})();M||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function b(){let V=e.getPixelRatio(),H=Math.floor(innerWidth*V),N=Math.floor(innerHeight*V);r.setSize(H,N);let I=f?.5:1;_.setSize(Math.ceil(H*I),Math.ceil(N*I)),w.setSize(_.width,_.height),s.uniforms.tDepth.value=r.depthTexture,s.uniforms.uRes.value.set(H,N)}b();let k=null,z=V=>{k=V},u=null,L=V=>{u=V},T=[],R=V=>{T.push(V)};function A(V,H,N){D(V,H,N),u?.(r,H);for(let I of T)I(r,H)}function D(V,H,N){s.uniforms.uNear.value=H.near,s.uniforms.uFar.value=H.far,e.setRenderTarget(r),e.render(V,H);let I=k?k(r,H):r.texture;s.uniforms.tDiffuse.value=I;let Z=M&&!N.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001,ne=s.uniforms.uCel.value>.001?1:0,J=Z&&!f&&!ne&&N.skyline!==!1,re=J?v.line(H,r.height):r.height,X=c===2?re:r.height,te=X<r.height;if(A.line=X/r.height,Z){let Y=S.uniforms;Y.tA.value=I,Y.uStep.value.set(1/r.width,0),te?h(_,m,kc(X,3)):(e.setRenderTarget(_),e.render(m,i)),y.uniforms.tA.value=_.texture,y.uniforms.uStep.value.set(0,1/_.height),te?h(w,x,kc(X)):(e.setRenderTarget(w),e.render(x,i)),s.uniforms.tBox.value=w.texture}let ce=s.defines;(ce.FAST!==+Z||ce.CEL!==ne)&&(ce.FAST=+Z,ce.CEL=ne,s.needsUpdate=!0),e.setRenderTarget(null),re<r.height&&!c&&(c=1,e.compileAsync(d,i).then(()=>{c=2},()=>{}));let Q=J&&v.ask(H);if(!te&&!Q)return e.render(a,i);let oe=e.autoClear,ee=e.getPixelRatio();e.clear(),e.autoClear=!1,Q&&e.render(v.scene,i),te&&(e.setScissorTest(!0),e.setScissor(0,0,r.width,(X+.5)/ee)),e.render(a,i),te&&(e.setScissor(0,(X+.5)/ee,r.width,r.height),e.render(d,i),e.setScissorTest(!1)),e.autoClear=oe}async function B(V,H,N=null,I=[]){let Z=e.getRenderTarget(),ne=V.fog;try{e.setRenderTarget(r);let J=N?e.compileAsync(P(N),H,V):e.compileAsync(V,H),re=null;try{V.fog=null,re=I.length&&e.compileAsync(P(I),H,V)}finally{V.fog=ne}let X=M&&Promise.all([m,x].map(ce=>e.compileAsync(ce,i)));e.setRenderTarget(null),s.defines.FAST=+M;let te=e.compileAsync(a,i);await Promise.all([J,re,X,te])}finally{e.setRenderTarget(Z)}}let P=V=>({traverse:H=>V.forEach(H),traverseVisible(){}});function O(V,H,N){let I=e.getRenderTarget();try{e.setRenderTarget(r),e.compile(P([V]),N,H)}finally{e.setRenderTarget(I)}}function W(V){r.samples!==V&&(r.samples=V,r.dispose())}function C(V){f!==!!V&&(f=!!V,g(),b())}function q(V){l!==!!V&&(l=!!V,g(),b())}return{material:s,skyline:v,resize:b,render:A,setDay:z,setOver:L,addOver:R,prepare:B,prepareOne:O,targets:()=>[{name:"painterly "+r.samples+"x",w:r.width,h:r.height,bpp:8*(r.samples+1)},{name:"kuwahara",w:_.width,h:_.height,bpp:E()?8:16}],setSamples:W,setKuwaharaHalf:C,setLean:q,get kuwaharaHalf(){return f},get samples(){return r.samples},get target(){return r}}}function sl(e,t,o){let n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function q2(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let n=Math.max(o.x-t.x,0,t.x-o.x-o.z),r=Math.max(o.y-t.z,0,t.z-o.y-o.w),a=Math.hypot(n,r);return a<=8?1:1-sl(8,32,a)*(1-sl(.06,.16,(t.y-.02)/a))}function G2(e,t,o,n){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||t.y>10||t.y<.5)return o;let{width:i,height:s,data:p}=r,d=(t.x-a.x)*i/a.z-1,v=(t.z-a.y)*s/a.w-1;if(!(d>=-.5&&v>=-.5&&d<i-1&&v<s-1))return o;let c=Math.max(0,d),h=Math.max(0,v),f=Math.floor(c),l=Math.floor(h),_=c-f,w=h-l,E=4*(f+l*i)+3,g=E+4*i,S=p[E]+(p[E+4]-p[E])*_,y=p[g]+(p[g+4]-p[g])*_,m=8-(S+(y-S)*w)*(16/255),x=sl(2.9,6.3,m)*(1-sl(5.5,10,t.y));return o+(Math.min(n?.085:.13,o)-o)*x}var us=class e extends Ae{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Bs;let n=this,r=o.color!==void 0?new to(o.color):new to(8355711),a=o.textureWidth||512,i=o.textureHeight||512,s=o.clipBias||0,p=o.shader||e.ReflectorShader,d=o.multisample!==void 0?o.multisample:4,v=new Wf,c=new j,h=new j,f=new j,l=new Le,_=new j(0,0,-1),w=new ot,E=new j,g=new j,S=new ot,y=new Le,m=new Le,x=this.camera,M=new mn(a,i,{samples:d,type:Zo}),b=new Le;this.projectionInverse=b,o.soft&&(M.texture.generateMipmaps=!0,M.texture.minFilter=Hr,M.depthTexture=new Ns(a,i));let k=new Et({name:p.name!==void 0?p.name:"unspecified",uniforms:Nf.clone(p.uniforms),fragmentShader:p.fragmentShader,vertexShader:p.vertexShader});k.uniforms.tDiffuse.value=M.texture,k.uniforms.color.value=r,k.uniforms.textureMatrix.value=y,this.material=k,this.onBeforeRender=function(z,u,L){if(n.holdAll&&!n.holdDirection||(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(L.matrixWorld),l.extractRotation(n.matrixWorld),c.set(0,0,1),c.applyMatrix4(l),E.subVectors(h,f),E.dot(c)>0))return;if(E.reflect(c).negate(),E.add(h),l.extractRotation(L.matrixWorld),_.set(0,0,-1),_.applyMatrix4(l),_.add(f),g.subVectors(h,_),g.reflect(c).negate(),g.add(h),x.position.copy(E),n.holdAll){x.updateMatrixWorld(),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(m),y.multiply(x.matrixWorldInverse),y.multiply(n.matrixWorld);return}if(x.up.set(0,1,0),x.up.applyMatrix4(l),x.up.reflect(c),x.lookAt(g),x.far=L.far,x.updateMatrixWorld(),x.projectionMatrix.copy(L.projectionMatrix),x.projectionMatrix.elements[8]*=-1,n.margin>1){let P=x.projectionMatrix.elements,O=n.margin;P[0]/=O,P[5]/=O,P[8]/=O,P[9]/=O}{let P=x.projectionMatrix.elements,O=P[14]/(P[10]-1),W=6e4;P[10]=-(W+O)/(W-O),P[14]=-2*W*O/(W-O)}m.copy(x.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(x.projectionMatrix),y.multiply(x.matrixWorldInverse),y.multiply(n.matrixWorld),v.setFromNormalAndCoplanarPoint(c,h),v.applyMatrix4(x.matrixWorldInverse),w.set(v.normal.x,v.normal.y,v.normal.z,v.constant);let T=x.projectionMatrix;if(S.x=(Math.sign(w.x)+T.elements[8])/T.elements[0],S.y=(Math.sign(w.y)+T.elements[9])/T.elements[5],S.z=-1,S.w=(1+T.elements[10])/T.elements[14],w.multiplyScalar(2/w.dot(S)),T.elements[2]=w.x,T.elements[6]=w.y,T.elements[10]=w.z+1-s,T.elements[14]=w.w,n.holdTexture)return;b.copy(T).invert(),n.visible=!1;let R=z.getRenderTarget(),A=z.xr.enabled,D=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(M),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(u,x),z.xr.enabled=A,z.shadowMap.autoUpdate=D,z.setRenderTarget(R);let B=L.viewport;B!==void 0&&z.state.viewport(B),n.visible=!0},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};us.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function U2(e){let t=null,o=!1,n=!1,r=!1,a=0,i=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(s){return s||(n=r=!1,a=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=n&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(s){t||s<a||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(n=o=!0,e.beginQuery(i,t),a=s+(r?75:240)))},end(){o&&(e.endQuery(i),o=!1)}}}function V2(e,t,o,n,r=!1){return e&&o>=0&&o<(t?330:r?125:n?63:32)}function $2({renderer:e,camera:t,scene:o,memoryTier:n,time:r,shadow:a,boatWaterline:i,sun:s,dev:p=[],ground:d=null,seen:v=null,mirror:{MIRROR:c,MIRROR_KEEP:h,LOD:f,knobs:l,applyBladeLod:_,skip:w=[],leaf:E=null,holdFrame:g=null,lods:S=null}}){let y=new us(new Vf(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:n&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});y.margin=n?1.12:1;{let B=e.getContext();!B.getExtension("EXT_color_buffer_float")&&!B.getExtension("EXT_color_buffer_half_float")&&(y.getRenderTarget().texture.type=Yo)}y.rotation.x=-Math.PI/2,y.position.set(14.5,.02,0);let m=y.material;m.uniforms.uSwell={value:new ot};let x=y.userData.swell=Fu(m.uniforms.uSwell.value);m.uniforms.uTime=r,m.uniforms.uAway={value:0},m.uniforms.uClean={value:1},Object.assign(m.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShNear:a.near,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),m.uniforms.uBoatPointCount={value:0},m.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},m.uniforms.uBoatCenter={value:new Me},i.then(B=>{Hy(B).forEach((P,O)=>m.uniforms.uBoatPlanes.value[O].set(...P)),m.uniforms.uBoatCenter.value.set(...B.center),m.uniforms.uBoatPointCount.value=B.polygon.length}).catch(B=>console.error(B));let M=y.getRenderTarget();y.userData.mirror={width:512,setSize(B){this.width=B,this.shape()},shape(){let B=n?Math.sqrt(wo.clamp(t.aspect,.4,2.5)):1,P=4*Math.round(this.width*B/4),O=4*Math.round(this.width/B/4);(P!==M.width||O!==M.height)&&M.setSize(P,O)}};let b=U2(e.getContext()),k=-1/0;Object.assign(m.uniforms,{tMirrorDepth:{value:M.depthTexture},uMirrorProjInv:{value:y.projectionInverse},uMirrorRad:{value:new Me(1,1)},uMirrorSize:{value:new Me(M.width,M.height)},uSoft:{value:new Me(.008,1)}}),m.uniforms.uSun=s,m.uniforms.uGlitter={value:new ot(.1,1.05,.14,.78)},Object.assign(m.uniforms,{uBoatAxis:Ye.axis,uBoatHeave:Ye.heave,uBoatRoll:Ye.roll,uBoatPitch:Ye.pitch}),m.uniforms.uCamF={value:new Me(0,-1)},m.uniforms.uVfov={value:wo.degToRad(t.fov)},m.uniforms.uCamPitch={value:0},d&&Object.assign(m.uniforms,d.uniforms,{uBedTile:qr.bed}),n&&(m.defines=Object.assign(m.defines||{},{CHEAP_WATER:""}));for(let B of p)m.defines=Object.assign(m.defines||{},{["WDEV_"+B.toUpperCase()]:""});y.updateMatrixWorld(!0),m.uniforms.uSeaWorldInverse={value:y.matrixWorld.clone().invert()},m.polygonOffset=!1,d&&(m.blending=_f,m.blendSrcAlpha=Sf,m.blendDstAlpha=Ef),m.vertexShader=`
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
      radius+=vec2(1.52/${(2*so.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,m.fragmentShader=`
    ${Yt}
    ${d?`#define WATER_GROUND
`+vn+S1:""}
    ${Lm}
    ${O1}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Ya}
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
    ${Iu}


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
          const float BOX = ${(2*so.half).toFixed(1)};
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
    }`;{let B=y.onBeforeRender,P=new Ut,O=new Le,W=[],C=y.userData.mirrored={seen:!0};y.drawMirror=function(...$){if(l.noMirror)return;let V=l.mirrorHoldMode!=="texture";y.holdAll=u&&V,y.holdDirection=l.mirrorHoldMode==="direction",y.holdTexture=u&&!V,u||y.userData.mirror.shape();let H=()=>{B.apply(this,$);let ne=y.camera.projectionMatrix.elements;m.uniforms.uMirrorRad.value.set(ne[0]/2,ne[5]/2),m.uniforms.uMirrorSize.value.set(M.width,M.height)};if(u){(!y.holdAll||y.holdDirection)&&H();return}L.copy(t.matrixWorld),T.copy(t.projectionMatrix),k=performance.now(),S&&S.mirror(),c.value=1;let N=a.lite.value;N&&l.mirrorPlain!==!1&&(a.lite.value=2);let I=h.value;l.mirrorKeep===void 0&&(h.value=G2(d,t.position,I,n));let Z=l.mirrorKeep===void 0?q2(d,t.position):0;_(t,h.value,f.value>=.5,l.lodRangeOff,!0,Z),E&&E.mirror();for(let ne of w)W.push(ne.visible),ne.visible=!1;try{H()}finally{c.value=0,a.lite.value=N,h.value=I;for(let ne=w.length-1;ne>=0;ne--)w[ne].visible=W.pop();E&&E.main(),S&&S.main(),_(t,1,f.value>=.5,l.lodRangeOff)}};let q=o.onAfterShadows;o.onAfterShadows=function($,V,H){q&&q.apply(this,arguments),!(H!==t||!y.visible)&&(O.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),P.setFromProjectionMatrix(O),(!y.frustumCulled||P.intersectsObject(y))&&(!v||(C.seen=v(H)))&&y.drawMirror($,V,H))},y.onBeforeRender=function($,V,H){H===t&&b.begin(performance.now())},y.onAfterRender=function($,V,H){H===t&&b.end()}}y.renderOrder=1,o.add(y);let z=new j,u=!1,L=new Le,T=new Le,R=()=>l.mirrorHold!==void 0&&l.mirrorHold!==null?!!l.mirrorHold:(l.mirrorHalf!==void 0?l.mirrorHalf:n)&&!l.mirrorEveryFrame&&!!(g?g():(A++&1)===1),A=0;function D(B,P,O=!1,W=null){let C=W?Math.hypot(B.position.x-W.x,B.position.z-W.z):1/0,q=O?0:wo.smoothstep(C,3.2,6.4);P.value=y.position.y=.02+q*(H1(m.uniforms.uTime.value)-.02)+x.tick(m.uniforms.uTime.value),y.updateMatrixWorld(),m.uniforms.uSeaWorldInverse.value.copy(y.matrixWorld).invert(),B.updateWorldMatrix(!0,!1);let $=L.equals(B.matrixWorld)&&T.equals(B.projectionMatrix),V=b.update($),H=performance.now()-k;l.mirrorHold!=null||l.mirrorEveryFrame||l.mirrorHalf===!1?u=R()&&(l.mirrorHold!=null||$):u=V2($,V,H,n,R()),!(u&&l.mirrorHoldMode!=="texture")&&(B.getWorldDirection(z),y.material.uniforms.uCamPitch.value=Math.min(Math.max(-z.y,0),1),y.material.uniforms.uVfov.value=wo.degToRad(B.fov),z.y=0,z.lengthSq()>1e-6&&(z.normalize(),y.material.uniforms.uCamF.value.set(z.x,z.z)))}return{mesh:y,updateCamera:D,swell:x}}function Hy({polygon:e,center:t}){return e.map(([o,n],r)=>{let[a,i]=e[(r+1)%e.length],s=Math.hypot(a-o,i-n);if(!s)return[0,0,1];let p=(i-n)/s,d=(o-a)/s;return[p,d,p*(o-t[0])+d*(n-t[1])]})}var il=.008333333333333333,zc=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function j2(e,t,o,n){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:n}}function X2(){return{remainder:0,trunk:j2(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>j2(.38*(.53+.3*zc(t)),.6+.12*zc(t+9),.1444*(.95+.35*zc(t+3)),2.2))}}function K2(e,t,o,n){let r=Math.hypot(...t),a=e.drag*r/(1+r*r/36),i=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let s=0;s<2;s++)e.a[s]=a*t[s]-i*e.d[s]-2*e.damping*e.w*e.v[s]-.24*(o?.[s]||0),e.v[s]+=e.a[s]*n,e.d[s]+=e.v[s]*n}function Y2(e,t,o,n){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=il;)K2(e.trunk,o,null,il),e.branches.forEach((r,a)=>K2(r,n[a],e.trunk.a,il)),e.remainder-=il}var ms={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function Z2({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new Me,bbox:null,dynamics:X2(),uTrunk:{value:new Me},uBranch:{value:Array.from({length:6},()=>new Me)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Me},uWidth:{value:12},init(i){this.bbox?this.bbox.union(i):this.bbox=i.clone(),i=this.bbox,this.base=i.min.y,this.height=i.max.y-i.min.y,this.cx=(i.min.x+i.max.x)/2,this.cz=(i.min.z+i.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(i.max.x-i.min.x,i.max.z-i.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(i){let s=e();s.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let p=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let d=Array.from({length:6},(v,c)=>{let h=c*2.39996323;return s.at(this.cx+Math.cos(h)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(h)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Y2(this.dynamics,i,p,d),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((v,c)=>v.fromArray(this.dynamics.branches[c].d))}},n={centers:{value:ms.centers.map(i=>new j(i[0],i[1],i[2]))},radii:{value:ms.radii.map(i=>new j(...i))},right:{value:new j(...ms.right)},depth:{value:new j(...ms.depth)}};return{Tree:o,TREE_VOLUME:n,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Q2({scene:e,oilSun:t,plasterLive:o,visibleSunOn:n,shadow:r,knobs:a}){let i=new ar,s={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let h=new Kf("#ffedd2",.55);h.castShadow=!0,h.shadow.mapSize.set(4096,4096);let f=h.shadow.camera;f.left=-so.half,f.right=so.half,f.top=so.half,f.bottom=-so.half,f.near=so.near,f.far=so.far,h.shadow.bias=-8e-5,h.shadow.normalBias=.055;let l=new Wr;l.position.set(8,2,0),i.add(l),h.target=l,i.add(h),i.add(new jf("#f4f2e8","#aeb492",.45)),s.light=h,p(.5)}function p(h){s.t=h;let f=(h-.5)*Math.PI*.85,l=s.base.clone().applyAxisAngle(new j(0,1,0),f);t.value.copy(l).negate(),s.light.position.copy(l.multiplyScalar(-420)).add(s.light.target.position)}function d(h){o.value=h?1:0,n.value=h?1:0,h?e.add(i):e.remove(i)}function v(){if(!s.light)return;let h=a.shadow||4096;if(h!==s.light.shadow.mapSize.x){s.light.shadow.mapSize.set(h,h),s.light.shadow.map&&(s.light.shadow.map.dispose(),s.light.shadow.map=null);let f=4096/h;s.light.shadow.bias=-8e-5*f,s.light.shadow.normalBias=.055*f}}function c(){s.light&&(s.light.shadow.map&&(r.map.value=s.light.shadow.map.texture,r.matrix.value.copy(s.light.shadow.matrix),r.size.value.copy(s.light.shadow.mapSize)),r.on.value=i.parent===e&&s.light.shadow.map?r.strength??1:0)}return{SUN:s,sunRig:i,placeSun:p,setLiveLight:d,updateShadowMapSize:v,updateShadowUniforms:c}}var Oy=18/36;function ll(e){return 2*Math.atan(Oy/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(ll(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var J2=-.135;function Py(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(J2+t*(-.2068-J2))*o}var Cy=.122;function ev({canvas:e}){let t=new Bs(ll(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:Cy,hold:1};function n(){t.setViewOffset(innerWidth,innerHeight,Py(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}n();let r=new j(3,4.45,120),a=new j(8,4.45,0);t.position.copy(r);let i=null,s=null,p={target:a.clone(),update(){i?.update()},getDistance:()=>t.position.distanceTo(p.target)};e.style.touchAction="none";let d=()=>s||=import("./OrbitControls-LCSJER3Z.js").then(({OrbitControls:g})=>{let S=new g(t,e);S.target=p.target,S.enableDamping=!0,S.dampingFactor=.06,S.minDistance=6,S.maxDistance=320,S.maxPolarAngle=Math.PI*.495,S.enabled=!v.on,i=S}),v=null,c=()=>{};function h(g){v=g.FLY,c=()=>g.syncFromCamera()}function f(g,S,y,m,x,M){return t.position.set(g,S,y),t.lookAt(m,x,M),c(),{eye:t.position.toArray(),yaw:v.yaw,pitch:v.pitch}}function l(g){if(v.on=g==="fly",v.on)p.update(),c(),i&&(i.enabled=!1);else{let y=new j;t.getWorldDirection(y),p.target.copy(t.position).addScaledVector(y,60),t.rotation.z=0,t.fov=v.fov0,n(),i?(i.enabled=!0,i.update()):d().catch(m=>{s=null,console.error("the orbit camera did not load",m)})}let S=document.getElementById("c-cam");S&&S.value!==g&&(S.value=g)}function _(){i&&(i.enabled=!1),t.position.copy(r),p.target.copy(a),t.up.set(0,1,0),t.lookAt(a),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=v.fov0=ll(t.aspect),n(),t.updateProjectionMatrix(),v.on=!0,c();let g=document.getElementById("c-cam");g&&(g.value="fly")}let w=1.33;function E(){_(),t.position.lerpVectors(a,r,w),p.target.copy(a)}return{camera:t,controls:p,heroFov:ll,HORIZON:o,applyHorizon:n,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:w,LOOKAT:f,setCamMode:l,restoreHero:_,restoreDefault:E,bindFly:h}}var cl=.125,Fy=.1,Lc=[.1,.26],Sr=14;function Iy(e,t){let o=e.attributes.position,n=new j,r=new Uint8Array(o.count);for(let a=0;a<o.count;a++)n.fromBufferAttribute(o,a).applyMatrix4(t),r[a]=x1.some(([i,s,p,d,v])=>Math.hypot(n.x-i-p*(n.y-v),n.z-s-d*(n.y-v))<.125)?1:0;return a=>{let i=a.array,s=[];for(let p=0;p<i.length;p+=3)r[i[p]]&&r[i[p+1]]&&r[i[p+2]]&&s.push(i[p],i[p+1],i[p+2]);return new we(new i.constructor(s),1)}}function tv(e){let t,o=new Promise(r=>{t=r}),n={mesh:null,pending:null,worker:null,sim:null,inFlight:!1,clock:0,shown:0,asked:0,newest:0,fresh:!0,pace:1,late:cl,states:new Array(Sr).fill(null),beats:new Float64Array(Sr),back:[],eye:null,who:[0,0,0,0,0],start(){if(n.begun)return;if(n.begun=!0,!e.url||typeof Worker>"u")return void n.onPage();let r;try{r=new Worker(e.url,{type:"module"})}catch(a){return console.warn("no cloth worker, solving on the page",a),void n.onPage()}r.onmessage=({data:a})=>{a.type==="ready"?t(a):n.known(a.beat,new Float32Array(a.data))},r.onerror=a=>{console.warn("the cloth worker failed, solving on the page",a.message||a),n.worker=null,n.inFlight=!1,n.onPage()},r.postMessage({type:"init",dir:e.dir,top:e.top}),n.worker=r},async onPage(){let{createBeats:r}=await Ne(()=>import("./cloth-sim-6VVV37NH.js"),"the washing");n.clock=n.shown=n.asked=n.newest=0,n.states.fill(null),n.sim=r(e,(a,i)=>n.known(a,i)),t(n.sim.sim.shape())},async prepare(r){n.start();let a=await o;return r.updateWorldMatrix(!0,!1),n.hang(r,a)},hang(r,{near:a,far:i,farther:s,lies:p,sewn:d,folds:v,across:c,down:h,first:f}){let l=new Ve,_=f.length/h1,w=new Float32Array(_*3),E=new Float32Array(_*3);l.setAttribute("position",new we(w,3)),l.setAttribute("normal",new we(E,3)),l.setAttribute("aCloth",new we(p,4)),l.setAttribute("aSewn",new we(d,4)),l.setAttribute("aFold",new we(v,3,!0)),l.setAttribute("aAcross",new we(c,3,!0)),l.setAttribute("aDown",new we(h,3,!0)),l.setIndex(new we(a,1)),l.boundingSphere=new Lo(new j(vt.mid[0],cr(0)-.5,vt.mid[1]),3.7);let g=n.mesh=new Ae(l,r.material);return g.name="The washing",g.userData={keepPainted:!0,shadowDynamic:!0,dynamic:!0,lod:{near:l.index,far:new we(i,1),sun:new we(s,1),on:"near"}},n.levels=[{error:.0045,from:20,index:g.userData.lod.far}],n.count=_,n.first=f,n.show(f),n.posts=Iy(r.geometry,r.matrixWorld),r.geometry.index&&r.geometry.setIndex(n.posts(r.geometry.index)),g},show(r){let a=n.mesh.geometry.attributes.position,i=n.mesh.geometry.attributes.normal,s=a.array,p=i.array;for(let d=0,v=0;v<s.length;d+=6,v+=3)s[v]=r[d],s[v+1]=r[d+1],s[v+2]=r[d+2],p[v]=r[d+3],p[v+1]=r[d+4],p[v+2]=r[d+5];a.needsUpdate=i.needsUpdate=!0},known(r,a){let i=Math.floor(n.shown/lr)-1;for(let s=0;s<Sr;s++)n.states[s]&&(n.beats[s]<i||s===r%Sr)&&(n.back.push(n.states[s].buffer),n.states[s]=null);n.states[r%Sr]=a,n.beats[r%Sr]=r,n.newest=r,r>=n.asked&&(n.inFlight=!1)},at(r){return r>0?n.states[r%Sr]:n.first},passer(r){let a=n.who,i=n.eye;if(!i||!(r>0))return;let s=i.x-vt.mid[0],p=i.z-vt.mid[1],d=Math.max(0,Math.abs(s*vt.along[0]+p*vt.along[1])-2.6),v=Math.hypot(d,s*vt.across[0]+p*vt.across[1]),c=i.y>cr(0)+1.2?0:Math.min(1,Math.max(0,(2.4-v)/.9)),h=Math.min(1,r*6),f=a[4]>.01?(i.x-a[0])/r:0,l=a[4]>.01?(i.z-a[1])/r:0,_=Math.max(1,Math.hypot(f,l)/2.2);a[2]+=(f/_-a[2])*h,a[3]+=(l/_-a[3])*h,a[0]=i.x,a[1]=i.z,a[4]+=(c-a[4])*h,a[4]<.002&&(a[4]=0)},step(r){if(!n.mesh||!(n.worker||n.sim))return;r=Math.min(r,Fy),n.passer(r);let a=!!n.seen&&!n.seen();if(a&&n.clock>8){n.fresh=!0;return}let i=(Lc[1]-(n.clock-n.newest*lr))/(Lc[1]-Lc[0]);n.pace+=((i>1?1:i<0?0:i)-n.pace)*Math.min(1,r*4),n.pace>.995&&(n.pace=1),r*=n.pace,n.clock+=r;let s=Math.floor(n.clock/lr+1e-6);if(!n.inFlight&&s>n.asked){let[u,L]=e.state(),T=n.who,R=n.back;n.back=[],n.asked=Math.min(s,n.asked+3),n.inFlight=!0;let A={type:"beat",to:n.asked,now:n.clock,U:u,adv:L,who:[T[0]+T[2]*n.late,T[1]+T[3]*n.late,T[2],T[3],T[4]],back:R,fresh:n.fresh};n.fresh=!1,n.worker?n.worker.postMessage(A,R):n.sim.ask(A)}let p=(n.newest-1)*lr,d=n.clock-p;d>n.late?n.late=Math.min(d+.012,.34):n.late+=(cl-n.late)*r*.04,n.late-cl<5e-4&&(n.late=cl);let v=n.clock-n.late-n.shown-r;if(n.shown=Math.max(n.shown,Math.min(p,Math.abs(v)<1e-4?n.clock-n.late:n.shown+r*(1+Math.max(-.35,Math.min(.2,v*2))))),a||!(n.shown>0))return;let c=Math.min(Math.floor(n.shown/lr+1e-9),n.newest-2),h=n.shown/lr-c,f=n.at(c-1),l=n.at(c),_=n.at(c+1),w=n.at(c+2);if(!f||!l||!_||!w)return;let E=h*h,g=E*h,S=-.5*g+E-.5*h,y=1.5*g-2.5*E+1,m=-1.5*g+2*E+.5*h,x=.5*g-.5*E,M=n.mesh.geometry.attributes.position,b=n.mesh.geometry.attributes.normal,k=M.array,z=b.array;for(let u=0,L=0;L<k.length;u+=6,L+=3)k[L]=f[u]*S+l[u]*y+_[u]*m+w[u]*x,k[L+1]=f[u+1]*S+l[u+1]*y+_[u+1]*m+w[u+1]*x,k[L+2]=f[u+2]*S+l[u+2]*y+_[u+2]*m+w[u+2]*x,z[L]=l[u+3]+(_[u+3]-l[u+3])*h,z[L+1]=l[u+4]+(_[u+4]-l[u+4])*h,z[L+2]=l[u+5]+(_[u+5]-l[u+5])*h;M.needsUpdate=b.needsUpdate=!0}};return n}function ov({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:n=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},a=e;function i(S,y){let m=Math.sin(S*127.1+y*311.7)*43758.5453;return m-Math.floor(m)}let s=new Float64Array(256*6).fill(NaN);function p(S,y,m){s[S]=y,s[S+1]=m,s[S+2]=i(y,m),s[S+3]=i(y+1,m),s[S+4]=i(y,m+1),s[S+5]=i(y+1,m+1)}function d(S,y){let m=((y&15)*16+(S&15))*6;return(s[m]!==S||s[m+1]!==y)&&p(m,S,y),m+2}function v(S,y){let m=Math.floor(S),x=Math.floor(y),M=S-m,b=y-x;M=M*M*(3-2*M),b=b*b*(3-2*b);let k=d(m,x),z=s[k],u=s[k+1],L=s[k+2],T=s[k+3];return(z*(1-M)+u*M)*(1-b)+(L*(1-M)+T*M)*b}let c=new Float64Array(8),h=(S,y)=>{c[S]=s[y],c[S+1]=s[y+1],c[S+2]=s[y+2],c[S+3]=s[y+3]},f=La.toHalfFloat;function l(){let S=0,y=0;for(;S===0;)S=Math.random();for(;y===0;)y=Math.random();return Math.sqrt(-2*Math.log(S))*Math.cos(2*Math.PI*y)}let _={x:NaN,y:NaN,z:NaN},w={dir:new Me(.92,.39).normalize(),mean:1.8,U:1.8,Us:1.8,adv:0,step(S){let m=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*S+m*Math.sqrt(S)*l(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*S,this.Us+=(this.U-this.Us)*Math.min(1,S/2.5),r.spd.value=this.Us,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(S,y,m,x){return _.x=S,_.y=y,_.z=m,this.atPoint(_,x)},atPoint({x:S,y,z:m},x){let M=this.dir,b=S*M.x+m*M.y-this.adv,k=-S*M.y+m*M.x,z=v(b*.04,k*.1),u=v(b*.17+7.3,k*.24-3.1),L=.45+1*z+.35*(u-.5),T=.55+.45*Math.min(Math.max((y-a+.4)/5,0),1),R=this.U*L*T,A=(u-.5)*.45,D=Math.cos(A),B=Math.sin(A);return x.x=R*(M.x*D-M.y*B),x.y=R*(M.x*B+M.y*D),x}},E={W:n[0],H:n[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Me},uSize:{value:new Me(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(S){this.box=S;let y=this.W*this.H;this.d=new Float32Array(y*2),this.v=new Float32Array(y*2),this.w0=new Float32Array(y);for(let m=0;m<this.H;m++)for(let x=0;x<this.W;x++)this.w0[m*this.W+x]=2*Math.PI*(1.15+.09*(v(x*.11,m*.13)-.5));this.data=new Uint16Array(y*4),this.tex=new Ro(this.data,this.W,this.H,un,Zo),this.tex.minFilter=this.tex.magFilter=eo,this.tex.wrapS=this.tex.wrapT=Ts,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(S.min.x,S.min.z),this.uSize.value.set(S.max.x-S.min.x,S.max.z-S.min.z)},step(S){if(!this.box)return;let{W:y,H:m,d:x,v:M,w0:b,data:k}=this,z=this.uSize.value.x/y,u=this.uSize.value.y/m,L=this.uMin.value.x,T=this.uMin.value.y,R=.38,A=.7,D=.16,B=3,P=w.dir.x,O=w.dir.y,W=w.adv,C=w.Us,q=.55+.45*Math.min(Math.max((a+.4-a+.4)/5,0),1),$=.35,V=(1-$)*1.05*w.mean*w.mean*q*q,H=A*V*P,N=A*V*O,I=A*$,Z=NaN,ne=NaN,J=NaN,re=NaN;for(let X=0;X<m;X++){let te=T+(X+.5)*u,ce=te*O,Q=te*P;for(let oe=0;oe<y;oe++){let ee=X*y+oe,Y=ee*2,ie=L+(oe+.5)*z,de=ie*P+ce-W,he=-ie*O+Q,ue=de*.04,K=he*.1,ae=Math.floor(ue),le=Math.floor(K);ue-=ae,K-=le,ue=ue*ue*(3-2*ue),K=K*K*(3-2*K),(ae!==Z||le!==ne)&&(Z=ae,ne=le,h(0,d(ae,le)));let ke=(c[0]*(1-ue)+c[1]*ue)*(1-K)+(c[2]*(1-ue)+c[3]*ue)*K;ue=de*.17+7.3,K=he*.24-3.1,ae=Math.floor(ue),le=Math.floor(K),ue-=ae,K-=le,ue=ue*ue*(3-2*ue),K=K*K*(3-2*K),(ae!==J||le!==re)&&(J=ae,re=le,h(4,d(ae,le)));let ye=(c[4]*(1-ue)+c[5]*ue)*(1-K)+(c[6]*(1-ue)+c[7]*ue)*K,Pe=C*(.45+1*ke+.35*(ye-.5))*q,Te=(ye-.5)*.45,Re=Math.cos(Te),_e=Math.sin(Te),Ee=Pe*(P*Re-O*_e),tt=Pe*(P*_e+O*Re),$e=Math.sqrt(Ee*Ee+tt*tt),Xe=b[ee],Gt=oe>0?Y-2:Y,_t=oe<y-1?Y+2:Y,Ot=X>0?Y-2*y:Y,Pt=X<m-1?Y+2*y:Y,nr=x[Gt]+x[_t]+x[Ot]+x[Pt]-4*x[Y],ln=x[Gt+1]+x[_t+1]+x[Ot+1]+x[Pt+1]-4*x[Y+1],Uo=H+I*$e*Ee-Xe*Xe*x[Y]-2*R*Xe*M[Y]+B*nr,Br=N+I*$e*tt-Xe*Xe*x[Y+1]-2*R*Xe*M[Y+1]+B*ln;M[Y]+=Uo*S,M[Y+1]+=Br*S,x[Y]+=M[Y]*S,x[Y+1]+=M[Y+1]*S;let cn=Math.sqrt(x[Y]*x[Y]+x[Y+1]*x[Y+1]);cn>D&&(x[Y]*=D/cn,x[Y+1]*=D/cn),k[ee*4]=f(x[Y]),k[ee*4+1]=f(x[Y+1]),k[ee*4+2]=f($e)}}this.tex.needsUpdate=!0}},g=tv({url:o?null:t,dir:w.dir.toArray(),top:a,state:()=>[w.U,w.adv]});return{WIND:r,Wind:w,Grass:E,Cloth:g}}function nv({onReport:e,onEnd:t}){let o=document.getElementById("loading"),n=o&&o.querySelector(".fill"),r=o&&o.querySelector(".pct"),a=-1,i=0,s=0,p=0,d="loading",v=f=>{if(!Number.isFinite(f))return;i=Math.max(i,Math.min(1,f));let l=i===1?100:Math.min(99,Math.round(i*100));l!==a&&(a=l,o?.report?.(l),n&&(n.style.transform="scaleX("+l/100+")"),r&&(r.textContent=l+"%"),o&&o.setAttribute("aria-valuenow",String(l)))},c=f=>{Number.isFinite(f)&&(s=Math.max(s,f),v(s))},h=f=>{clearInterval(p),p=setInterval(()=>{if(i>=f-5e-4){clearInterval(p);return}v(Math.max(s,i+(f-i)*.08))},120)};return v(.02),e(f=>{if(f.type==="progress"&&f.total)c(.02+.43*Math.min(1,f.loaded/f.total));else if(f.type==="stage"){let l={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[f.stage];l&&typeof f.frac=="number"?(clearInterval(p),c(l[0]+(l[1]-l[0])*Math.min(1,f.frac))):l&&(c(l[0]),h(f.stage==="warming"?.855:l[1]))}else f.type==="ready"&&(clearInterval(p),c(1))}),addEventListener("message",f=>{f.origin!==location.origin||f.source!==window.parent||!f.data||d==="done"||f.data.isola==="progress"&&typeof f.data.f=="number"&&c(Math.min(.99,f.data.f))}),{ready(){d!=="done"&&(d="done",clearInterval(p),t())},get state(){return d}}}var rv=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Tc=e=>Math.atan2(Math.sin(e),Math.cos(e)),qy=1.9;function av({camera:e,canvas:t,FLY:o,moving:n,groundY:r,trunk:a,onChange:i,enabled:s,lens:p=()=>{}}){let d={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:.052},tall:{fov:64,pitch:.067},open:40.2,near:.12,down:-1.15,high:.75},v=(Q=innerWidth/innerHeight)=>{let oe=rv((Q-.5)/1.1),ee=d.tall,Y=d.wide,ie=ee.fov+(Y.fov-ee.fov)*oe,de=2*Math.atan(Math.tan(d.open*Math.PI/180)/Q)*180/Math.PI;return{fov:Math.min(ie,Math.max(32,de)),pitch:ee.pitch+(Y.pitch-ee.pitch)*oe}},c=0,h=null,f=()=>h?h.lens(innerWidth/innerHeight):v(),l=Q=>{Q===c&&!Q||(c=Q,p(Q,f().fov,d.near))},_=null,w=[],E="free",g=null,S=new Yf,y=new Me;function m(Q){Q.updateWorldMatrix(!0,!1);let oe=Q.geometry;oe.boundingBox||oe.computeBoundingBox();let ee=oe.boundingBox.clone(),Y=oe.attributes.position,ie=-1/0,de=new j,he=(ee.max.x-ee.min.x)*.2,ue=(ee.min.z+ee.max.z)/2;if(Y&&Y.array)for(let ke=0;ke<Y.count;ke++)de.fromBufferAttribute(Y,ke),Math.abs(de.x)<he&&de.z>ue&&de.y>ie&&(ie=de.y);Number.isFinite(ie)||(ie=ee.min.y+(ee.max.y-ee.min.y)*.4);let K=Q.matrixWorld.clone(),ae=new j(0,ie,ue+(ee.max.z-ue)*.15).applyMatrix4(K),le=new j().setFromMatrixColumn(K,2);le.y=0,le.normalize(),_={mat:K,inv:K.clone().invert(),bb:ee,seat:ae,fwd:le}}function x(Q,oe=0){Q.updateWorldMatrix(!0,!1);let ee=Q.geometry;ee.boundingBox||ee.computeBoundingBox();let Y=ee.boundingBox.clone();oe&&Y.expandByScalar(-oe),w.push({inv:Q.matrixWorld.clone().invert(),bb:Y})}let M=new j,b=new j,k=new Je,z=new Df,u=new j;function L(Q,oe,ee,Y,ie){if(M.copy(ee.origin).applyMatrix4(Q),b.copy(ee.direction).transformDirection(Q),k.copy(oe),Y){let de=new j().setFromMatrixColumn(ie,0).length(),he=new j().setFromMatrixColumn(ie,1).length(),ue=new j().setFromMatrixColumn(ie,2).length();k.min.x-=Y/de,k.max.x+=Y/de,k.min.y-=Y/he,k.max.y+=Y/he,k.min.z-=Y/ue,k.max.z+=Y/ue}return z.set(M,b),z.intersectBox(k,u)?u.applyMatrix4(Q.clone().invert()).distanceTo(ee.origin):1/0}function T(Q,oe,ee){if(!_||!s())return!1;let Y=t.getBoundingClientRect();y.set((Q-Y.left)/Y.width*2-1,-((oe-Y.top)/Y.height)*2+1),e.updateMatrixWorld(),S.setFromCamera(y,e);let ie=S.ray,de=_.seat.distanceTo(ie.origin),he=Y.height/2/Math.tan(e.fov*Math.PI/360),ue=Math.max(.05,(ee?14:4)*de/he),K=L(_.inv,_.bb,ie,ue,_.mat);if(!Number.isFinite(K))return!1;for(let ae of w)if(L(ae.inv,ae.bb,ie,0,null)<K-.3)return!1;if(a()){let ae=a(),le=ie.origin.x-ae.x,ke=ie.origin.z-ae.z,ye=ie.direction.x,Pe=ie.direction.z,Te=ye*ye+Pe*Pe,Re=2*(le*ye+ke*Pe),_e=le*le+ke*ke-.6*.6,Ee=Re*Re-4*Te*_e;if(Te>1e-9&&Ee>0){let tt=(-Re-Math.sqrt(Ee))/(2*Te);if(tt>0&&tt<K-.3&&ie.origin.y+ie.direction.y*tt<ae.top)return!1}}return!0}let R=(Q,oe,ee,Y=new j)=>Y.set(_.seat.x+_.fwd.x*ee-_.fwd.z*Q,_.seat.y+oe,_.seat.z+_.fwd.z*ee+_.fwd.x*Q),A=()=>Math.atan2(-_.fwd.x,-_.fwd.z);function D(Q,oe,ee=new j){R(0,d.up+Math.sin(oe)*d.nod,d.ahead,ee);let Y=d.lean+d.dip*rv((-oe-.15)/.75);return ee.x+=Math.sin(Q)*Y,ee.z+=Math.cos(Q)*Y,ee}let B=()=>{let Q=A(),{pitch:oe}=v();return{pos:D(Q,oe),yaw:Q,pitch:oe}};function P(){let Q=new j;_.mat.decompose(new j,new Ft,Q);let oe=_.seat.clone().applyMatrix4(_.inv),ee=R(0,0,(_.bb.max.z-oe.z)*Q.z+qy+.35),Y=a();if(Y){let ie=ee.x-Y.x,de=ee.z-Y.z,he=Math.hypot(ie,de);if(he<Y.r+.2){let ue=(Y.r+.2)/Math.max(he,.001);ee.x=Y.x+ie*ue,ee.z=Y.z+de*ue}}return ee.y=Math.max(1.2,r(ee.x,ee.z)+1.8),{pos:ee,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let O=Q=>(Q=Math.pow(Q,.85),Q*Q*Q*(Q*(6*Q-15)+10));function W(Q){let oe=0;for(let ue=1;ue<Q.length;ue++)oe+=Math.hypot(Q[ue].x-Q[ue-1].x,Q[ue].z-Q[ue-1].z);let ee=Math.min(600,Math.max(8,Math.ceil(oe/.08))),Y=oe/ee,ie=[Q[0]],de=1,he=0;for(let ue=1;ue<ee;ue++){let K=Q[de-1],ae=Q[de],le=Math.hypot(ae.x-K.x,ae.z-K.z);for(;ue*Y-he>le&&de<Q.length-1;)he+=le,de++,K=ae,ae=Q[de],le=Math.hypot(ae.x-K.x,ae.z-K.z);let ke=(ue*Y-he)/(le||1);ie.push({x:K.x+(ae.x-K.x)*ke,z:K.z+(ae.z-K.z)*ke})}if(ie.push(Q.at(-1)),Q.length>2)for(let ue=Math.ceil(2*(.4/Y)**2)+6;ue--;){let K=ie[0];for(let ae=1;ae<ee;ae++){let le=ie[ae];ie[ae]={x:le.x*.5+(K.x+ie[ae+1].x)*.25,z:le.z*.5+(K.z+ie[ae+1].z)*.25},K=le}}return{p:ie,L:oe}}let C=.8,q=new j;function $(Q,oe,ee,Y,ie=Tc(oe.yaw-o.yaw)){let de=(Y==="seated"?o.vel:q).clone().setY(0).clampLength(0,3);q.set(0,0,0),g={lens:c,T:ee,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:ie,end:oe,way:ee?W([{x:e.position.x,z:e.position.z},...Q,{x:oe.pos.x,z:oe.pos.z}]):null,coast:de,t:0,next:Y}}function V(Q){let oe=Q.x-_.seat.x,ee=Q.z-_.seat.z,Y=_.fwd,ie=-oe*Y.z+ee*Y.x,de=oe*Y.x+ee*Y.z,he=a(),ue=ie<0?-1:1,K=[];if(de<.9&&!(Math.abs(ie)<1.2&&de>.2)){if(he){let ae=R(ue*2.1,0,-.3),le=ae.x-Q.x,ke=ae.z-Q.z,ye=Math.min(1,Math.max(0,((he.x-Q.x)*le+(he.z-Q.z)*ke)/(le*le+ke*ke||1)));Math.hypot(Q.x+le*ye-he.x,Q.z+ke*ye-he.z)<1.1&&(ue=-ue)}(Math.abs(ie)<1.6||de<-.6)&&K.push(R(ue*2.15,0,-.3)),K.push(R(ue*1.35,0,.95))}else de>1.1&&K.push(R(Math.max(-.5,Math.min(.5,ie)),0,.9));return{list:K,way:ue}}function H(){let{list:Q,way:oe}=V(e.position),ee=B(),Y=Tc(ee.yaw-o.yaw);Math.abs(Y)>2.6&&Y*oe>0&&(Y-=oe*2*Math.PI);let ie=0,de=e.position;for(let he of[...Q,ee.pos])ie+=Math.hypot(he.x-de.x,he.z-de.z),de=he;$(Q,ee,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(ie,.62),2.2+.75*Math.abs(Y))),"seated",Y)}function N(Q,oe=null){if(!(!(_||oe)||E==="in"||E==="seated")){if(h=oe,E="in",i(!0),h){let ee=h.pose(innerWidth/innerHeight),Y=Tc(ee.yaw-o.yaw);$([],ee,Q?0:h.lasts(e.position.distanceTo(ee.pos),Math.abs(Y)),"seated",Y),Q&&Z(0);return}Q?($([],B(),0,"seated"),Z(0)):H()}}function I(){if(E!=="seated"&&E!=="in")return;if(h){$([],h.out(o),h.up,"free"),E="out",i(!1);return}let Q=E==="seated"||e.position.distanceTo(_.seat)<1.6,oe=P(),ee=Q?[]:V(e.position).list;$(ee,oe,Q?1.7:2.2,"free"),E="out",i(!1)}function Z(Q){if(E!=="free"){if((E==="seated"||E==="in")&&n()&&I(),o.vel.set(0,0,0),o.goal?.set(0,0,0),g){let oe=g;oe.t=Math.min(oe.T,oe.t+Q);let ee=oe.T>0?oe.t/oe.T:1,Y=O(ee),{from:ie,end:de}=oe;if(ee<1){let{p:he}=oe.way,ue=oe.t<C?oe.t*(1-oe.t/C)**3:0,K=Y*(he.length-1),ae=Math.min(he.length-2,Math.floor(K)),le=K-ae;q.copy(e.position),e.position.set(he[ae].x+(he[ae+1].x-he[ae].x)*le+oe.coast.x*ue,ie.y+(de.pos.y-ie.y)*Y,he[ae].z+(he[ae+1].z-he[ae].z)*le+oe.coast.z*ue),Q>0&&q.subVectors(e.position,q).divideScalar(Q),o.yaw=ie.yaw+oe.turn*Y,o.pitch=ie.pitch+(de.pitch-ie.pitch)*Y}else e.position.copy(de.pos),o.yaw=ie.yaw+oe.turn,o.pitch=de.pitch,q.set(0,0,0);o.lookX=o.lookY=0,l(oe.lens+((oe.next==="seated"?1:0)-oe.lens)*Y),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),oe.t>=oe.T&&(E=oe.next,g=null,h&&(E==="free"?h=null:h.settle()));return}E==="seated"&&(l(1),h?h.keep(o,Q,e.position):(o.pitch=Math.max(d.down,Math.min(d.high,o.pitch)),D(o.yaw,o.pitch,e.position)),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let ne=null,J=null,re=0,X=0,te=!1;t.addEventListener("pointerdown",Q=>{Q.isPrimary&&Q.button===0&&(J={id:Q.pointerId,x:Q.clientX,y:Q.clientY,t:performance.now()})}),addEventListener("pointerup",Q=>{let oe=J;if(J=null,!oe||Q.pointerId!==oe.id)return;let ee=Q.pointerType!=="mouse",Y=ee?12:6;Math.hypot(Q.clientX-oe.x,Q.clientY-oe.y)>Y||performance.now()-oe.t>600||(E==="free"&&T(Q.clientX,Q.clientY,ee)?N(!1):E==="free"&&ne&&(y.set(Q.clientX/innerWidth*2-1,1-Q.clientY/innerHeight*2),e.updateMatrixWorld(),S.setFromCamera(y,e),ne.hit(S.ray)&&N(!1,ne)))}),t.addEventListener("pointermove",Q=>{if(Q.pointerType!=="mouse"||Q.buttons){te&&ce(!1);return}let oe=Q.clientX,ee=Q.clientY,Y=()=>{re=performance.now(),ce(E==="free"&&T(oe,ee,!1))};clearTimeout(X),performance.now()-re>60?Y():X=setTimeout(Y,60)}),t.addEventListener("pointerleave",()=>ce(!1));function ce(Q){Q!==te&&(te=Q,document.body.classList.toggle("over-bench",Q))}return{addBench:m,addOccluder:x,get offer(){return ne},set offer(Q){ne=Q},tick:Z,sit:N,stand:I,pose:B,headAt:D,holds:()=>E!=="free",release(){E!=="free"&&(E="free",g=null,l(0),i(!1),h=null)},refit(){c&&p(c,f().fov,d.near)},lens:v,get state(){return E},get place(){return h},ready:()=>!!_&&s(),far:Q=>_?Math.hypot(Q.x-_.seat.x,Q.z-_.seat.z):1/0,get info(){return _&&{seat:_.seat.toArray(),fwd:_.fwd.toArray(),ground:r(_.seat.x,_.seat.z)}},LOOK:d}}function sv(e,t){let o=e.matrixWorld.clone().invert(),n=new Le,r=ai(o),a=new Ut,i=new Je,s=new j,p=new j,d=[],v=new WeakMap;function c(w){if(!w.isPerspectiveCamera||w.isArrayCamera||!e.visible)return 0;w.updateWorldMatrix(!0,!1),n.multiplyMatrices(o,w.matrixWorld),s.setFromMatrixPosition(n);let E=s.z>t.z[1]?1:s.z<t.z[0]?-1:0;if(!E||s.y<.2||s.y>3.2)return 0;let g=t.z[E>0?1:0];if(Math.abs(s.z-g)>5)return 0;n.multiply(w.projectionMatrixInverse);for(let S=0;S<4;S++)if(p.set(S&1?1:-1,S&2?1:-1,-1).applyMatrix4(n),(p.z-g)*E<.1||(p.sub(s),p.z*E>=0)||(p.multiplyScalar((g-.4*E-s.z)/p.z).add(s),!(p.x>t.x[0]+.6&&p.x<t.x[1]-.6&&p.y>-.35&&p.y<3.3)))return 0;return E}function h(w){w?.visible&&(w.visible=!1,d.push(w))}function f(w,E){if(!w.visible||w.castShadow||!w.geometry.boundingBox)return;let g=v.get(w);g||(w.updateWorldMatrix(!0,!1),g=w.geometry.boundingBox.clone().applyMatrix4(n.multiplyMatrices(o,w.matrixWorld)),v.set(w,g)),(E>0?g.max.z<t.z[1]-1.5:g.min.z>t.z[0]+1.5)&&h(w)}function l(w,E,g,S){let y=c(w);if(y){if(h(E),S){n.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(n);let m=t.z[y>0?1:0],x=(M,b)=>{!M.visible||!M.geometry.boundingBox||(i.copy(r.local(M,b)),y>0?i.min.z=Math.max(i.min.z,m-.45):i.max.z=Math.min(i.max.z,m+.45),(i.isEmpty()||!a.intersectsBox(i))&&r.omit(M))};for(let{mesh:M,drift:b}of S)x(M,b);for(let M of g)x(M.mesh,1.05);return}for(let m of g)f(m.mesh,y)}}function _(){for(r.end();d.length;)d.pop().visible=!0}return{covered:c,begin:l,end:_}}var iv=[.003,.006],Ac=6e3;function lv({camera:e,size:t=512,share:o=.05,knobs:n={}}){let r=[],a=[],i=new j,s=new j;function p(c,h=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),r.some(f=>f.o===c)||r.push({o:c,least:h})}function d(){if(n.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/o;for(let{o:h,least:f}of r){let l=h.geometry,_=l.index,w=l.boundingSphere;h.getWorldScale(s);let E=i.copy(w.center).applyMatrix4(h.matrixWorld).distanceTo(e.position)-w.radius*Math.max(s.x,s.y,s.z),g=_;for(let{error:S,index:y}of h.userData.lod?.fine||[])y.count<g.count&&(S<=f||E>S*c)&&(g=y);g!==_&&(a.push(h,_),l.setIndex(g))}}function v(){for(;a.length;){let c=a.pop();a.pop().geometry.setIndex(c)}}return{add:p,mirror:d,main:v,list:r}}var Rc=5e4,cv=e=>e.isInterleavedBufferAttribute?e.data:e,Dc=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function fv(e,t){let o=new Set;for(let r of t){for(let a of Object.values(r.geometry.attributes))o.add(cv(a));r.geometry.index&&o.add(r.geometry.index)}let n=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>o.has(cv(a)))&&n.push(r)}),n}function uv(e,t,{workerUrl:o,ratio:n=.2,error:r=.03,far:a=null,farOnly:i=[],keep:s=new Set}){return new Promise((p,d)=>{let v;try{v=new Worker(o,{type:"module"})}catch(w){d(w);return}let c=[],h=performance.now(),f=0,l=(w,E,g,S)=>{let y=w.geometry,m=y.index,x=y.attributes.position;if(!m||!m.array||!x||y.groups.length)return;let M=x.count,b=new Float32Array(M*3);for(let z=0;z<M;z++)b[z*3]=x.getX(z),b[z*3+1]=x.getY(z),b[z*3+2]=x.getZ(z);let k=new Uint32Array(m.array);c.push({id:f,o:w,level:E,before:k.length/3,n:M}),v.postMessage({id:f++,index:k,positions:b,target:Math.max(3,Math.floor(k.length*g/3)*3),error:S/Dc(w),lock:E==="near"},[k.buffer,b.buffer])};for(let w of e)l(w,"near",w.userData.lightenRatio||n,w.userData.lightenError||r),a&&l(w,"far",a.ratio,a.error);if(a)for(let w of i)l(w,"far",a.ratio,a.error);if(!c.length){v.terminate(),p([]);return}let _=new Map;v.onerror=w=>{v.terminate(),d(w.error||new Error(w.message))},v.onmessage=({data:{id:w,index:E}})=>{if(_.set(w,E),_.size<c.length)return;v.terminate();for(let y of t)y.geometry.dispose();let g=new Map;for(let y of c){let m=_.get(y.id),x=new we(y.n<=65536?new Uint16Array(m):m,1),M=y.o.userData.lod||(y.o.userData.lod={near:y.o.geometry.index,far:null,on:"near"});y.level==="near"?(y.o.geometry.setIndex(x),M.near=x):M.far=x;let b=g.get(y.o)||g.set(y.o,[y.o.name,y.before,y.before,y.before]).get(y.o);b[y.level==="near"?2:3]=m.length/3}for(let y of t)s.has(y.geometry)||jr(y,new Set);let S=[...g.values()];S.forEach(y=>y.push(Math.round(performance.now()-h))),p(S)}})}function fl(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,n=o.count,r=new Float32Array(n*3);for(let a=0;a<n;a++)r[a*3]=o.getX(a),r[a*3+1]=o.getY(a),r[a*3+2]=o.getZ(a);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n,scale:Dc(t)}})}function mv(e,{workerUrl:t,ratio:o=.04,error:n=.4,fine:r=null,later:a=i=>i()}){return new Promise((i,s)=>{let p;try{p=new Worker(t,{type:"module"})}catch(f){s(f);return}let d=performance.now(),v=new Map,c=[];for(let f of e)if(f.before=f.index.length/3,o&&c.push({j:f,ratio:o,error:n}),r)for(let l of r.errors)c.push({j:f,ratio:0,error:l,fine:!0});let h=c.length;if(!h){p.terminate(),i([]);return}p.onerror=f=>{p.terminate(),s(f.error||new Error(f.message))},p.onmessage=({data:{id:f,index:l}})=>{let{j:_,error:w,fine:E}=c[f],g=new we(_.n<=65536?new Uint16Array(l):l,1),S=v.get(_)||v.set(_,[_.o.name,_.before,0]).get(_),y=_.o.userData.lod||(_.o.userData.lod={near:_.o.geometry.index,far:null,on:"near"});if(E?((S.fine||={})[w]=l.length/3,l.length<y.near.count/2&&((y.fine||=[]).push({error:w,index:g}),y.fine.sort((m,x)=>m.error-x.error))):(y.far=g,S[2]=l.length/3),--h===0){if(p.terminate(),r)for(let{o:x}of e){let{near:M,fine:b}=x.userData.lod;b&&a(()=>Hc(x,r.moving.includes(x)?b.at(-1).index:M))}let m=[...v.values()];m.forEach(x=>x.push(Math.round(performance.now()-d))),i(m)}},c.forEach(({j:f,ratio:l,error:_},w)=>{let E=c[w+1]?.j!==f,g=E?f.index:f.index.slice(),S=E?f.positions:f.positions.slice();p.postMessage({id:w,index:g,positions:S,target:Math.max(3,Math.floor(f.before*l)*3),error:_/f.scale,lock:!1},[g.buffer,S.buffer]),E&&(f.index=f.positions=null)})})}var Gy=e=>{let t=e.getWorldScale(new j),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(n=>n/o)};function Bc(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,n=o.attributes.position.count,r=a=>{let i=new Float32Array(n*a.itemSize);for(let s=0,p=0;s<n;s++)for(let d=0;d<a.itemSize;d++)i[p++]=a.getComponent(s,d);return i};return{o:t,n,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:r(o.attributes.position),scale:Dc(t),stretch:Gy(t),attributes:Object.keys(o.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:o.attributes[a].itemSize,array:r(o.attributes[a])}))}})}function ds(e,t=3e3,o=()=>!1){let n=new Map,r=[];e.traverse(i=>{i.isMesh&&n.set(i.geometry,(n.get(i.geometry)||0)+1)});let a=i=>{for(;i;i=i.parent)if(i.userData.graded)return!0;return!1};return e.traverse(i=>{let s=i.geometry;!i.isMesh||!i.frustumCulled||/grass/.test(i.name)||i.isSkinnedMesh||i.isInstancedMesh||i.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(i.material)||!s.index||(i.userData.lod?.near||s.index).count<t*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||i.onBeforeRender!==Wr.prototype.onBeforeRender||n.get(s)>1||s.userData.dynamic||i.userData.dynamic||i.userData.lod?.fine||Object.values(s.attributes).some(p=>p.isInstancedBufferAttribute||p.usage===Ds)||a(i)||o(i)||r.push(i)}),r}function Nc(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:n=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let i;try{i=new Worker(t,{type:"module"})}catch(c){a(c);return}let s=[],p=performance.now(),d=0,v=()=>{let{o:c,index:h,positions:f,attributes:l,scale:_,stretch:w}=e[d];i.postMessage({mesh:{index:h,positions:f,attributes:l,scale:_,stretch:w,errors:o,keep:c.userData.keepThin??.5}})};i.onerror=c=>{i.terminate(),a(c.error||new Error(c.message))},i.onmessage=({data:c})=>{let h=e[d],f=h.o.userData.lod||={near:h.o.geometry.index,far:null,on:"near"},l=f.near.count,_=[h.o.name,h.index.length/3,l/3];c.forEach((w,E)=>{w.length>l/1.5||(l=w.length,_.push(l/3),(f.fine||=[]).push({error:o[E],index:new we(h.n<=65536?new Uint16Array(w):w,1)}))}),s.push(_),n(h),h.index=h.positions=h.attributes=null,++d<e.length?v():(i.terminate(),s.ms=Math.round(performance.now()-p),r(s))},v()})}function Hc(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function dv(e=!1){let t=[],o=new Float64Array(16);return{add:n=>{t.push(n)},get waiting(){return t.length},look({matrixWorld:{elements:n}}){let r=0;for(let a=0;a<16;a++)r=Math.max(r,Math.abs(n[a]-o[a])),o[a]=n[a];if(e||r>.002)for(;t.length;)t.shift()()}}}function Qn({at:e=80,back:t=65}){let o=[],n=new j,r=new j;function a(h){h.geometry.boundingSphere||h.geometry.computeBoundingSphere(),o.push(h)}let i=!1;function s(h){i=!1;for(let f of o){let l=f.userData.lod;if(!l||!l.far)continue;n.copy(f.geometry.boundingSphere.center).applyMatrix4(f.matrixWorld),f.getWorldScale(r);let _=n.distanceTo(h.position)-f.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);l.on==="near"&&_>(l.at??e)?(f.geometry.setIndex(l.far),l.on="far",i=!0):l.on==="far"&&_<(l.back??t)&&(f.geometry.setIndex(l.near),l.on="near",i=!0)}}function p(h){return s(h),i}function d(){for(let h of o){let f=h.userData.lod;f&&f.far&&f.on==="near"&&h.geometry.setIndex(f.far)}}function v(){for(let h of o){let f=h.userData.lod;if(f&&f.far&&f.on==="near"){let l=f.drawn||f.near;h.geometry.index!==l&&h.geometry.setIndex(l)}}}function c(h,f,l=1/3){for(let _ of o){let w=_.userData.lod;if(!w.fine)continue;n.copy(_.geometry.boundingSphere.center).applyMatrix4(_.matrixWorld),_.getWorldScale(r);let E=n.distanceTo(h.position)-_.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),g=w.on==="far"?w.far:w.near;for(let{error:S,index:y,from:m=0}of w.fine)y.count<g.count&&E>(w.drawn===y?.9:1)*Math.max(m,S*f/l)&&(g=y);w.drawn=g,_.geometry.index!==g&&_.geometry.setIndex(g)}}return{add:a,update:p,meshes:o,mirror:d,main:v,eye:c}}var On=typeof WebAssembly=="object"&&Cl.supported,Fo=On?Cl:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;On||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");Fl();I0();q0();var So="v1032",nf="9f83aca2",Tv,Uy=new Promise(e=>{Tv=e}),Be=new URLSearchParams(location.search).has("dev");Be&&document.body.classList.add("dev");var Av=Promise.resolve(Mp).then(zm),be=new URLSearchParams(location.search),yo=matchMedia("(hover: none) and (pointer: coarse)").matches,Ie={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ie;Ie.slim=jl;var Lr=be.has("capture")?null:Bp(),rf=Oi&&!Lr;Lr&&Tp();var{WORLD_URL:Rv,GLB_URL:Dv,GLB_ABS:Gc,GLB_BYTES:pv,halfMeadow:Vy,MEADOW_URL:$y,MEADOW_ABS:jy,MEADOW_SOURCE:Tl,MEADOW_REST_URL:Ky,MEADOW_REST_ABS:Bv}=hu(be,Be,yo&&On);window.WORLD_URL=Rv;var Rr=nv({onReport:zp,onEnd:()=>{Io.readyAt||(Io.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Oi?1800:300)}}),af,Nv=new Promise(e=>{af=e}),Hv=async e=>{let t=rf?await Ap(Gc,So,pv):null;return Ne(()=>ti({url:Dv,abs:Gc,blob:t,size:pv,asked:e,cache:!Rv&&!Be&&!t?"background":!1},(o,n)=>{kt({type:"progress",loaded:o,total:n}),n-o<25e4&&af()}),"the island",Cn)},Wv=e=>(console.error("island_world.glb failed to load",e),Rn("The island could not load."),null),Xy=performance.now(),Ov=null,hv=rf?null:new Promise(e=>{Ov=e}),sf=rf?null:Hv(Ov).catch(Wv),Pv=R1(So),Yy=yo&&!(Be&&be.has("phonesky"))?B1(!0,nf):null;hv&&await Promise.race([hv,new Promise(e=>setTimeout(e,100))]);var ge=(()=>{try{return new Cf({powerPreference:yo?"high-performance":"default",antialias:be.has("aa"),preserveDrawingBuffer:be.has("capture")})}catch(e){throw Rn("This browser could not start WebGL 2 for the island."),e}})();ge.debug.checkShaderErrors=Be;sf||=Hv().catch(Wv);var Uc=()=>Ne(Pl(()=>import("./ktx2-loader-BCE3HQLV.js"),"the texture reader"),"the texture reader",Cn),Cv=/island_world_phone/.test(Dv),Sl=Am(ge),Fv=async(e,t)=>Sl?new ci:Object.assign(new(await e).KTX2Loader().setWorkerLimit(Wl).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ge),{early:t}),lf=Cv&&!Sl?Uc():null,Zy=lf&&D1();for(let e of[lf,window.GRIDS_FETCH])e?.catch(()=>{});yo&&Sc(ge,4);var Qy=Promise.all([b1(ge,{size:yo?512:1024}),M1(ge,yo?512:1024),E1(ge)]);h2(ge,()=>Rr.state!=="done"?!1:(Yc.last&&!(Lr&&performance.now()-Se.ready<6e4)&&Dp({...Yc.last,hour:Mo?.turn??0,bench:Ue.state!=="free"&&!Ue.place}),!0));ge.shadowMap.enabled=!0;ge.shadowMap.type=gf;var Jy=e=>Ne(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),Hn=!yo&&!be.get("tier")&&!be.has("capture")?await sr(Jy({glContext:ge.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,cf=!!(Hn&&Hn.type==="BENCHMARK"&&Hn.tier<=1),ew=cf||!On;On||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Hn&&console.info(`gpu: ${Hn.gpu||"?"} rank ${Hn.tier} (${Hn.type})${Hn.fps?" (~"+Hn.fps+" fps in the table)":""}${cf?" - the light tier":""}`);var Iv=!1,Wc=null,Go=P2({renderer:ge,q:be,touchFirst:yo,dev:Be,knobs:Ie,mirrorTarget:()=>Eo&&Eo.userData.mirror,onDprChange:()=>{Iv&&Lt.resize()},light:ew,hooks:{samples:e=>{let t=Lt.samples;return Lt.setSamples(e),t},kuwHalf:e=>{let t=Lt.kuwaharaHalf;return Lt.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Ss.value;return Ss.value=e,ni({near:e,far:Bl.value,from:Ar.value.x,to:Ar.value.y,feet:Nl.value}),t}}}),pe=Go.memory,Io=Go.TIER;be.get("rocks")!=="0"&&Ni(pe);var tw=be.get("bench")==="cut"?Promise.resolve(null):Td(pe);pe&&Sc(ge,4);window.TIER=Io;window.applyDpr=Go.applyDpr;Object.assign(ge.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ge.setDrawingBufferSize(innerWidth,innerHeight,Go.fitDpr(Go.dpr));addEventListener("resize",Go.requestResize);ge.toneMapping=Mf;ge.outputColorSpace=zo;document.getElementById("app").appendChild(ge.domElement);var xe=new Ao;be.has("noorder")||Au(De,ge,xe);var Vc=null,Ht=Vh(),qv=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:kr?.from(e.position)?kr:null},ow=uh(xe,xn,Ie,qv,()=>Qc,Ht,e=>Ie.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Vc?.from(e.position)?Vc:null);xe.background=new to("#8b95ab");xe.fog=new Ff("#98a0b2",900,3400);var $c={value:null},Es={value:new j(.84,.242,.485).normalize()},ff={value:1},vv=window.GRIDS_FETCH,Wn=await Ne(Pl(async()=>{let e=vv||fetch("./world-grids.bin?v="+So);vv=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return km(await t.arrayBuffer())},"the ground"),"the ground",Cn).catch(e=>{throw Rn("The island could not load."),e});Vc=s2(Wn.island);var nw=t2(Wn.island),Ea={...Wn.profile,originalGround:Wn.ground},et=ru?au(Wn.island,.02,{trunk:pn}):null,Gv=Ea.offsets[se.nodes.house],qe={state:"idle",pending:!1,door:null,load:()=>{}},Rt={value:1};for(let e of Object.values(Wi.views))for(let t of["eye","target"])e[t][1]+=Gv;var Tr=[],Al={value:s1(new $f,"./interior-warm.webp?v="+nf,"the room's paint")};pe&&(Al.value.userData.halved=!0);Tr.push(Al.value);Al.value.colorSpace=zo;var Dr=be.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,rw=!pe&&(!Dr||Be||be.has("capture")),Jt=N1({scene:xe,build:nf,plate:Yy,phone:pe&&!(Be&&be.get("phonesky")==="0"),visibleSun:Es,visibleSunOn:ff,billow:rw,still:Dr,halve:e=>{pe?ii(e,1024):Be&&be.get("sky")==="half"&&ii(e,1024)}});Tr.push(Jt.panoTex);Jt.billowTex&&Tr.push(Jt.billowTex);$c.value=Jt.panoTex;window.SKY=Jt;var Uv=ev({canvas:ge.domElement}),{camera:me,controls:uf,heroFov:Vv,HORIZON:mf,applyHorizon:Rl,LOOKAT:El,setCamMode:$v,restoreHero:df,restoreDefault:jv}=Uv,pf=e=>(...t)=>(Ue.release(),e(...t));window.LOOKAT=pf(El);window.restoreHero=pf(df);window.restoreDefault=pf(jv);var{COLLIDE:co,groundY:lt,registerBox:xv,registerLine:aw,buildGroundGrid:sw,collideCamera:Kv,brake:iw}=H2({camera:me,grid:Wn.island}),Ma=y2({groundY:lt});window.COLLIDE=co;window.groundY=lt;var qo=O2({camera:me,controls:uf,groundY:lt,locked:()=>qe.pending,canvas:ge.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t,o)=>{Ue.holds()?(co.rise=0,co.stood=NaN):Kv(e,t,o)},brake:(e,t,o)=>{Ue.holds()||iw(e,t,o)},fov0:Vv(innerWidth/innerHeight),touchFirst:yo,onHeroKey:()=>{Ue.release(),df()}});Uv.bindFly(qo);var{FLY:qt,MOVE:jc,fly:Xv,walk:Yv}=qo;await new Promise(e=>setTimeout(e,0));var Qt=jm({scene:xe,camera:me,groundY:lt,still:Dr,lightTier:pe,wind:()=>bt.gust.value});window.LIFE=Qt;await new Promise(e=>setTimeout(e,0));var Zv=[],ws=null,Oc=(e,...t)=>{ws?ws[e](...t):Zv.push([e,t])},lw=()=>Ne(()=>import("./songbird-NNADDXX2.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:me,groundY:lt,obstacles:co,still:be.has("capture"),calm:Dr&&!be.has("capture"),sunward:Es,visitor:()=>({seated:Ue.state==="seated"&&!Ue.place||ct?.seated,indoors:!!window.HOUSE_WALK?.walking,free:Rr.state==="done"}),hour:()=>Mo?.dark?1:0});for(let[o,n]of Zv)t[o](...n);t.root.visible=t.shade.visible=!1;{let o=[];for(let n of[t.root,t.shade])n.traverse(r=>r.isMesh&&o.push(r));await Lt.prepare(xe,me,o)}window.SONGBIRD=ws=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=jc;var Qv=()=>qo.KEYS.w||qo.KEYS.a||qo.KEYS.s||qo.KEYS.d||!!(jc.f||jc.r),Ue=av({camera:me,canvas:ge.domElement,FLY:qt,groundY:lt,trunk:()=>co.trunk,moving:Qv,enabled:()=>Rr.state==="done"&&qt.on&&!qe.pending,lens:(e,t,o)=>{mf.hold=1-e;{let n=window.HOUSE_WALK?.within?.08:co.close?_c:1.5;me.near=n+(o-n)*Math.min(1,e*2.4)}me.fov=qt.fov0+(t-qt.fov0)*e,Rl()},onChange:e=>{document.body.classList.toggle("seated",e),Ue.place?(Ue.place.dim(e),fw()):cw(e)}});Be&&(window.OPENING=Rr,window.SEAT=Ue);var Mo=null,Kc=null;function cw(e){Mo?Mo.sit(e):e&&hf()}function hf(){return tr?Kc||=Ne(()=>import("./hours-QIKYK72F.js"),"the hours").then(({createHours:e})=>{let t=[];return xe.traverse(o=>{o.material?.name?.startsWith(se.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&t.push(o)}),e({renderer:ge,scene:xe,camera:me,sky:Jt,sea:Eo,sun:or,oilSun:dt,shadow:Fe,post:Lt,seat:Ue,groundY:lt,panes:t,home:xe.getObjectByName(se.nodes.house),house:()=>window.HOUSE_WALK,warpAt:mo.has("warp")?o=>ix(o,gs):null,life:Qt,phone:pe,still:Dr})}).then(e=>(Mo=e,Be&&(window.HOURS=e),e.sit(!Ue.place&&(Ue.state==="in"||Ue.state==="seated")),e)).catch(e=>{Kc=null,console.warn("the hours did not load",e)}):null}var Ml=null,gv=null;function fw(){let e=Ue.place;tr&&(gv||=Ne(()=>import("./loft-sights-3W4UR7HS.js"),"the loft's sights").then(({createLoftSights:t})=>{Ml=t({renderer:ge,scene:xe,camera:me,sea:Eo,post:Lt,groundY:lt,still:Dr,pose:e.pose(innerWidth/innerHeight),hour:()=>Mo?.turn??0,sails:()=>((Mo?.on?Mo.U.uDrift.value:0)+Jt.shift.value)*2*Math.PI,swell:Jt.grown,plate:Jt.panoTex,phone:pe}),Be&&(window.LOFTDAY=Ml)}).catch(t=>{gv=null,console.warn("the loft's sights did not load",t)}))}var Pc=null,yv=!1,Cc=null,wv=!1;function uw(){let e=window.HOUSE_WALK?.foot>2.6;e&&!wv&&(wv=!0,Ne(()=>import("./loft-seat-7LHGIVPO.js"),"the seat in the loft").then(n=>{Cc=n.loftSeat({walk:window.HOUSE_WALK,still:Dr,free:()=>Rr.state==="done"&&!qe.pending,taken:()=>!!ct?.busy||Qo().asks}),Be&&(window.LOFTSEAT=Cc)}).catch(n=>console.warn("no cushions to sit on",n)));let t=Ue.place||(e?Cc:null),o=(t||Ue).far(me.position);if(!t&&o<16&&!Kc&&Ue.ready()&&!be.has("capture")&&hf(),Pc)return Pc.near(o,t,me.position);yv||!(t||o<16&&Ue.ready())||(yv=!0,Ne(()=>import("./bench-prompt-CTMAQKX2.js"),"the words by the bench").then(({createBenchPrompt:n})=>{Pc=n({seat:Ue,touch:yo,taken:()=>!!ct?.busy||!!window.HOUSE_WALK?.walking||Qo().asks||!!document.querySelector(".seat-chip.on")})}).catch(n=>console.warn("no words by the bench",n)))}var Xc=!1,Yc=Np({camera:me,fly:qt,free:()=>Rr.state==="done"&&qt.on&&Ue.state==="free"&&!ct?.busy&&!qe.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),yl=null,wl=null,er=null,ul=[],Dt=[Qt.insects.mesh,Qt.insects.wings],Zc,Qc=[],kr=null,ml=null,Dn=Qn({at:38,back:32}),vs=Qn({at:54,back:51}),Jv=Qn({at:34,back:28}),bl=Qn(pe?{at:45,back:40}:{at:90,back:80}),an=pe&&On&&!be.has("fulldetail")?[]:null,mw=pe&&On&&!be.has("fulldetail"),zr=!pe&&On&&!(Be&&be.get("mirrorlod")==="0")?[]:null,dl=zr?lv({camera:me,knobs:Ie}):null,bv=[.003,.01],ex=zr?Qn({at:1/0,back:-1/0}):null,Dl=pe&&!be.has("fullmeadow"),lo=[],Eo=null,tr=null,tx=di(2.45,Ea),{WIND:bt,Wind:bs,Grass:zt,Cloth:Ge}=ov({islandTop:tx,clothWorkerUrl:new URL("./cloth-worker.js?v="+So,import.meta.url).href,syncCloth:be.has("syncCloth"),field:pe?[96,48]:[160,80]});Ge.eye=me.position;Ge.start();var{Tree:Wt,TREE_VOLUME:dw,BARK_DECL:pw,BARK_GIRTH:hw}=Z2({wind:()=>bs,collide:co}),vw=Pv.crown,xw=Pv.foot,gw={value:new to(.269,.1863,.1262)},_v=null,sn=null,ox=null,kl=null,_s=m2(pe?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Bl={value:pe?.06:.25},Ar={value:new Me(pe?6:5,pe?60:38)},Ss={value:pe?.2:1},nx={value:pe?2.04:1e3},Nl={value:pe?.26:0};ni({near:Ss.value,far:Bl.value,from:Ar.value.x,to:Ar.value.y,feet:Nl.value});var Hl=xu[pe?"phone":"desk"],rx={value:new Me(...Hl.bare)},ax={value:new ot(...Hl.kin)},yw={value:new Me(...Hl.rise)};$l(Hl.bare);pe&&(jl.eye=15);Be&&(window.NEARGRASS={BARE:rx,KIN:ax,setBare:$l,near:e=>{Ss.value=e,ni({near:e,far:Bl.value,from:Ar.value.x,to:Ar.value.y,feet:Nl.value})}});var Bn=pe?Qn({at:80,back:65}):null,wa=pe?Qn({at:1/0,back:-1/0}):null,ps=null,xs=dv(be.has("capture"));window.CROWN=sn;Be&&(window.CROWNVIEW={get view(){return kl},K:He});var Nn={level:{value:.02}};Jp(Av,Nn.level);var gs=new Je,dt=Es,Fe={map:{value:null},near:{value:null},matrix:{value:new Le},size:{value:new Me(2048,2048)},on:{value:0},lite:{value:pe&&!be.has("fulldetail")&&!(Be&&be.get("shlite")==="0")?1:0}},sx={value:0},zl={value:1},vf={value:pe?.35:.25},Jc={c:{value:new j},h:{value:new j(1,1,1)}},ba=null,Co={c:{value:new ot(0,0,1,0)},half:{value:new Me(0,0)},hc:{value:new ot(0,0,1,0)},hh:{value:new Me(0,0)}};function ix(e,t){let o=[.6436,-.7654],n=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,i=r*o[0]+a*o[1],s=r*n[0]+a*n[1],p=t.max.y-t.min.y,d=Math.min(1,Math.max(0,(e.y-t.min.y)/p)),v=(S,y,m)=>{let x=Math.min(1,Math.max(0,(m-S)/(y-S)));return x*x*(3-2*x)},c=i/6.87,h=s/4.63,f=S=>Math.min(1.2,Math.max(-1.2,S)),l=-.16*(1-c*c)*v(.45,1,d)+.045*Math.sin(c*5.1+1.3)*v(.4,.62,d),_=.055*d*(.6+.4*Math.sin(c*2.3+.7))*f(h),w=.04*d*(.6+.4*Math.sin(h*2.9+2.1))*f(c),E=n[0]*_+o[0]*w+.018*Math.sin(e.y*1.7+i*.9)*d,g=n[1]*_+o[1]*w+.018*Math.sin(e.y*1.3+s*1.1)*d;return new j(E,l,g)}var ww={value:gr.points.slice(0,-1).map((e,t)=>new ot(...e,...gr.points[t+1]))},bw=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Ya}
  ${zi}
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
  const float ISLAND_TOP = ${tx.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,Sv=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,_w=`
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
  #endif`,Sw=pe?`
  vDeep=mix(mix(vec3(1.14,1.16,1.12),vec3(.68,.74,.74),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.10,1.24,.92),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.06,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,Ew=`
  { float off_=length(cameraPosition.xz-vEntryRest), above_=smoothstep(.10,.26,(cameraPosition.y-3.4)/max(off_,6.)); vDeep*=mix(1.,${pe?".75":".93"}/mix(.74,1.24,clamp(vBladeH,0.,1.)),above_); }`,Mw="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function ga(e,t,o=!1,n=[1,1,1],r=!1,a=!1,i=!1,s=null){let[p,d,v]=n.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{if((t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=dn()),c.uniforms.uWt=bt.t,t==="blade"&&(c.uniforms.uWindMean=bt.spd,c.uniforms.uGustDir=bt.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&s&&Object.assign(c.uniforms,s),c.uniforms.uMirror=sx,c.uniforms.uLod=zl,c.uniforms.uLodFar=Bl,c.uniforms.uLodNear=Ss,c.uniforms.uLodFeet=Nl,c.uniforms.uLodRamp=Ar,c.uniforms.uWidenMax=nx,c.uniforms.uBare=rx,c.uniforms.uKin=ax,c.uniforms.uRise=yw,c.uniforms.uMirrorKeep=vf,c.uniforms.uMirrorScale=wu,c.uniforms.uStepC=Co.c,c.uniforms.uStepHalf=Co.half,c.uniforms.uHouseC=Co.hc,c.uniforms.uHouseHalf=Co.hh,et&&t==="blade"&&(Object.assign(c.uniforms,et.uniforms),c.vertexShader=In+vn+Vs+c.vertexShader,c.fragmentShader=In+vn+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(c.vertexShader=_d+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=Km+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&o&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="cut"){let h=pe?`#define SHADE_AT_POINTS
`:"";c.uniforms.uGustDir=bt.gust,c.vertexShader=h+(h&&Kn)+er.CUT_VERT+c.vertexShader,et&&(c.uniforms.uHourAt=et.uniforms.uHourAt),c.fragmentShader=h+er.CUT_FRAG+er.CUT_GLSL+c.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&r&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&a&&i?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=Jc.c,c.uniforms.uRootH=Jc.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&a&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=zt.uLean,c.uniforms.uGrassFlut=zt.uFlut,c.uniforms.uGrassTex=zt.uTex,c.uniforms.uGrassMin=zt.uMin,c.uniforms.uGrassSize=zt.uSize,c.uniforms.uTrunk=Wt.uTrunk,c.uniforms.uBranch=Wt.uBranch,t==="tree"&&(c.uniforms.uGustDir=bt.gust),c.uniforms.uTreeBase=Wt.uBase,c.uniforms.uTreeH=Wt.uHeight,c.uniforms.uFlutter=Wt.uFlutter,c.uniforms.uTreeC=Wt.uCentre,c.uniforms.uTreeW=Wt.uWidth,c.uniforms.uLeafScale=_s.uniforms.uLeafScale,c.uniforms.uShMatrix=Fe.matrix,c.uniforms.uShMap=Fe.map,c.uniforms.uShNear=Fe.near,c.uniforms.uShSize=Fe.size,c.uniforms.uShOn=Fe.on,c.uniforms.uShLite=Fe.lite,(t==="blade"||t==="cut")&&(Object.assign(c.uniforms,Ma.uniforms),c.vertexShader=`#define HAS_PART
`+ol()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=dt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Sv+Kn+c.vertexShader,c.fragmentShader=Sv+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=ww,c.uniforms.uRearEntryBounds={value:new ot(Math.min(...gr.points.map(h=>h[0]))-.6,Math.min(...gr.points.map(h=>h[1]))-.6,Math.max(...gr.points.map(h=>h[0]))+.6,Math.max(...gr.points.map(h=>h[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?er.CUT_PAINT:""}
        #include <alphatest_fragment>`),c.fragmentShader=Yt+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${_w}
         diffuseColor.rgb*=vDeep;
         ${Mw}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),c.vertexShader=bw+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${p}, ${d}, ${v}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${d};
        #endif
        transformed += _root3 / vec3(${p}, ${d}, ${v});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${o?"_leaf_pivot":"wpos"});
             ${o?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?er.cutSway(p,d,v):`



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
                 ${t==="blade"?Sw+Ew:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Vl[0].toFixed(1)}, ${Vl[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.x += fromRoot.x / ${p};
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
                 vec2 dsp = dspW / vec2(${p}, ${v});`}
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var Wl=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Fo.useWorkers?.(Wl);var ef=1,kw=()=>{ef++===0&&Fo.useWorkers?.(Wl);let e=!0;return()=>{e&&--ef===0&&Fo.useWorkers?.(0),e=!1}},lx=new MessageChannel,cx=[];lx.port1.onmessage=()=>cx.shift()();var Jn=()=>new Promise(e=>{cx.push(e),lx.port2.postMessage(0)}),tf=0,pl=async e=>{performance.now()-tf<4||(e&&kt(e),await Jn(),tf=performance.now())},Se={t0:Xy,tiles:0};if(Be){let e=(t,o,n)=>{let r=t[o];r&&(t[o]=function(...a){let i=performance.now();Se[n+"First"]||(Se[n+"First"]=i),Se[n+"N"]=(Se[n+"N"]||0)+1;let s=r.apply(this,a);return s&&s.then?s.then(p=>(Se[n+"Last"]=performance.now(),p)):s})};e(Fo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Ll=new Gs().setMeshoptDecoder(Fo),_a=Cv?await Fv(lf,Zy):null;_a&&(Ll.setKTX2Loader(_a),_a.init&&a1(_a));var Ze=be.get("fish")!=="0"?Z1({scene:xe,light:e=>Wo(e,dt,Fe,Rt)}):null;Ze&&Dt.push(Ze.group);var ct=null,zw=Be&&be.has("meadowrest")&&!Tl&&!Dl,fx=Dl&&!Tl?Vy():{url:$y,abs:jy},ux=()=>Promise.all([ti({...fx,cache:"background"},()=>{}),zw?ti({url:Ky,abs:Bv,cache:"background"},()=>{}):null]);async function Ev([e,t],o){Se.meadowFetched=performance.now();let n={rest:t,twins:t?0:Dl?Xi:65536,workerUrl:new URL("./meadow-worker.js?v="+So,import.meta.url).href,workers:o},r=Tl?Ll:new Gs().register(a=>n.plugin=new rl(a,n));try{let a=await r.parseAsync(e,"./");return n.plugin&&(Se.meadowDecode=Math.round(n.plugin.ms)),Se.meadowParsed=performance.now(),a}finally{n.rest=null}}var hl,Sa=null;Nv.then(()=>{Sa=ux(),Sa.catch(()=>{})});var _l=await sf;sf=null;kt({type:"stage",stage:"decoding"});Se.fetched=performance.now();_l&&(af(),await Nv);await Qy;_l&&Ll.parse(_l,"./",async e=>{_l=null,Se.parsed=performance.now(),!Tl&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!be.has("interior")&&!navigator.connection?.saveData&&(hl=Sa.then(u=>Ev(u,1)),hl.catch(()=>{}),Sa=null),await Uy;let[t]=await Promise.all([sr(tw,"the bench made in Blender",3e3),Promise.race([q0(),new Promise(u=>setTimeout(u,4e3))])]);kt({type:"stage",stage:"building",frac:0}),await Jn();let o=e.scene;e=null,Xm(o,De,Ea);let n=o.getObjectByName(se.nodes.house);n?.updateWorldMatrix(!0,!1);let r=n?.matrixWorld.clone().invert().elements,a={},i=new Map;{let u=[];o.traverse(L=>{L.isMesh&&L.userData.lodOf!==void 0&&u.push(L)});for(let L of u){let T=i.get(L.userData.lodOf)||{};L.userData.error?(T.fine||=[]).push({error:L.userData.error,index:L.geometry.index}):T[L.userData.lodLevel]=L.geometry.index,i.set(L.userData.lodOf,T),L.removeFromParent()}u.length&&console.info(`phone levels: ${i.size} meshes baked in the file - no simplifier`)}let s=u=>{let L=u;for(;L.parent;)L=L.parent;return L},p=async u=>{if(!u.isMesh)return;let L=u.geometry.userData&&u.geometry.userData.quant;if(L&&!u.geometry.userData.dequantized){u.geometry.userData.dequantized=!0;let re=performance.now();for(let[ce,Q]of Object.entries(L)){let oe=performance.now(),ee=ce==="POSITION"?"position":ce==="TEXCOORD_0"?"uv":ce.startsWith("TEXCOORD_")?"uv"+ce.slice(9):ce.toLowerCase(),Y=u.geometry.attributes[ee];if(!Y)continue;let ie=Y.isInterleavedBufferAttribute?Y.data.array:Y.array;if(!(ie instanceof Int16Array))continue;let de=Y.itemSize,he=Y.count,ue=new Float32Array(he*de),K=Y.isInterleavedBufferAttribute?Y.data.stride:de,ae=Y.isInterleavedBufferAttribute?Y.offset:0,le=Q.c,ke=Q.h.map(ye=>ye/32767);for(let ye=0;ye<he;ye+=16384){ye&&await pl();let Pe=Math.min(he,ye+16384);for(let Te=ye,Re=ae+ye*K;Te<Pe;Te++,Re+=K)for(let _e=0;_e<de;_e++){let Ee=ie[Re+_e];ue[Te*de+_e]=le[_e]+ke[_e]*(Ee<-32767?-32767:Ee)}}u.geometry.setAttribute(ee,new we(ue,de)),Be&&(Se.dequantDetail=Se.dequantDetail||[]).push([u.name,ce,+(performance.now()-oe).toFixed(1),Y.isInterleavedBufferAttribute?"IL":"BA"])}let X=u.material?.name;if(X===se.materials.houseRoofBoards&&Bd(u.geometry.attributes.position),X===se.materials.houseRoofBoards&&(sp(u.geometry),ap(u.geometry)),(X===se.materials.houseRoofBoards||X===se.materials.houseRoofEdgeTrim||X?.startsWith(se.prefixes.housePlaster))&&rp(u.geometry.attributes.position),X?.startsWith(se.prefixes.housePlaster)){let ce=Ep(u.geometry);Be&&ce&&(Se.posts=ce),Sp(u.geometry,we)}let te=performance.now();u.geometry.boundingBox=null,u.geometry.boundingSphere=null,u.geometry.attributes._tree_id||u.geometry.computeBoundingSphere(),Be&&(Se.dequant=Se.dequant||[]).push([u.name,Math.round(performance.now()-re),"sphere",Math.round(performance.now()-te)])}if(G1&&!u.geometry.userData.dormerCut&&u.material?.name?.startsWith(se.prefixes.housePart)){u.geometry.userData.dormerCut=!0;let re=u.material.name,X=re===se.materials.roofPaint2?$s.roof:re===se.materials.houseRoofEdgeTrim||re===se.materials.doorStep||re===se.materials.houseRoofBoards?$s.eave:re.startsWith(se.prefixes.housePlaster)?$s.wall:null,te=X&&U1(u.geometry,X);te&&!u.geometry.attributes._tree_id&&u.geometry.computeBoundingSphere(),Be&&te&&(Se.dormer=Se.dormer||[]).push([u.name,te])}if(u.material?.name?.endsWith(se.substrings.oil)){if(!sn){u.visible=!1;return}u.geometry=u.material.name.includes(se.substrings.leaf)?sn.leaf:sn.wood;for(let re=u;re&&re!==o;re=re.parent)re.position.set(0,0,0),re.quaternion.identity(),re.scale.set(1,1,1),re.updateMatrix();u.updateWorldMatrix(!0,!1)}if(u.name.includes(se.substrings.clothes)){let re=u.geometry.attributes.normal;if(re&&!(re.array instanceof Float32Array)){let X=new Float32Array(re.count*3);for(let te=0;te<re.count;te++)for(let ce=0;ce<3;ce++)X[te*3+ce]=re.getComponent(te,ce);u.geometry.setAttribute("normal",new we(X,3))}}if(u.name.includes(se.substrings.bench)){u.position.set(26.8,u.position.y,-2.3),u.updateWorldMatrix(!0,!1),u.geometry.dispose();let re=u.matrixWorld.elements,X=u.scale;u.geometry=kd(X,pe,(te,ce)=>lt(re[0]*te/X.x+re[8]*ce/X.z+re[12],re[2]*te/X.x+re[10]*ce/X.z+re[14])-re[13],t)}u.name.includes(se.substrings.clothes)&&sh(u,lt),u.material?.name===se.materials.pier&&(u.geometry.dispose(),u.geometry=rh(pe)),u.material?.name===se.materials.boat&&(u.geometry.dispose(),u.geometry=Zp(pe));let T=u.material,R=T&&(T.emissiveMap||T.map)||null;R&&(R.colorSpace=zo,u.userData.uniformPlaster=!!T?.name?.startsWith(se.prefixes.housePlaster),T?.name?.startsWith(se.prefixes.housePart)&&(R.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()))),mo.has("warp")&&T?.name?.startsWith(se.prefixes.housePart)&&(u.userData.houseWarp=!0,u.updateWorldMatrix(!0,!1),u.geometry.boundingBox||u.geometry.computeBoundingBox(),gs.union(u.geometry.boundingBox.clone().applyMatrix4(u.matrixWorld))),u.geometry.attributes.color_1&&(u.geometry.setAttribute("color",u.geometry.attributes.color_1),u.geometry.deleteAttribute("color_1"));let A=!!u.geometry.attributes.color,D=!!T?.name?.includes(se.substrings.bark),B=!!T?.name?.includes(se.substrings.leaf),P=!!T?.name?.endsWith(se.substrings.oil)&&(D||B);P&&B&&(R=null);let O=Object.keys(se.pictures).find(re=>R?.name===se.pictures[re]);O&&(R=yd(O),R.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()));let W=B;if(!W&&T?.name?.includes(se.substrings.petal)){u.visible=!1;return}if(u.name===se.nodes.water){tr=$2({renderer:ge,camera:me,scene:xe,memoryTier:pe,time:bt.t,shadow:Fe,boatWaterline:Av,sun:dt,dev:Be&&be.get("wdev")?be.get("wdev").split(","):[],ground:et,seen:re=>Ie.lakeSeen===!1||nw(re,!window.HOUSE_WALK?.ajar&&kr?.from(re.position)?kr:null),mirror:{MIRROR:sx,MIRROR_KEEP:vf,LOD:zl,knobs:Ie,applyBladeLod:Kl,skip:lo,leaf:_s,holdFrame:()=>(of&1)===1,lods:Bn||dl}}),Eo=tr.mesh,u.visible=!1,u.userData.replaced=!0;return}let C=new oo({map:R,vertexColors:W||D?A:A&&!R,side:ft,fog:!0});C.name=T?.name||"",T?.name===se.materials.pier&&ah(C,Nn.level),T?.userData.tint&&C.color.setRGB(...T.userData.tint);let q=T?.name===se.materials.housePaintRetint||T?.name===se.materials.houseRearDoor;if(T?.name?.startsWith(se.prefixes.houseWindow)&&u.geometry.attributes.position.count===4&&c1(u.geometry),(q||T?.name?.startsWith(se.prefixes.houseWindow)&&u.geometry.attributes.position.count===4)&&(u.geometry.boundingBox||u.geometry.computeBoundingBox(),fm(u.geometry.boundingBox,q)),(T?.name===se.materials.boat||T?.name===se.materials.rope)&&th(C,u,T.name===se.materials.rope),T?.name===se.materials.rope&&lo.push(u),!R&&!A&&T&&C.color.copy(T.emissive&&T.emissive.getHex()?T.emissive:T.color),W&&(u.renderOrder=1),W&&(u.userData.treeCards=!0),D&&(u.userData.treeBark=!0),T?.name?.startsWith(se.prefixes.houseWindow)){u.geometry.boundingBox||u.geometry.computeBoundingBox();let re=rm(u.geometry.boundingBox);u.geometry.attributes.position.count>4&&(C.polygonOffset=!0,C.polygonOffsetFactor=1,C.polygonOffsetUnits=0,u.renderOrder=.5),C.onBeforeCompile=X=>{X.uniforms.uWindowSky=$c,X.uniforms.uSkyShift=Jt.shift,X.uniforms.uSkyNear=Jt.near,X.uniforms.uVisibleSun=Es,X.uniforms.uVisibleSunOn=ff;let te=Wi.materials[T.name]||{reflection:1,blur:1};X.uniforms.uGlazing={value:new Me(te.reflection,te.blur)},X.uniforms.uRoomPaint=Al,X.uniforms.uWoodTile=ut,X.uniforms.uDrape={value:re},X.uniforms.uRoomSettings={value:new Me(te.interior||0,te.roomVariation||0)},X.uniforms.uBlindOpening={value:te.blindOpening||0},X.uniforms.uFrontDaylight={value:te.frontDaylight||0},X.uniforms.uRoomSun=dt,X.uniforms.uFrontGlazing={value:te.frontGlazing||0},X.uniforms.uSideCurtains={value:te.sideCurtains||0},X.uniforms.uGlazingLift={value:te.lift||0},X.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),X.fragmentShader=A1+Us+sm+Bt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+X.fragmentShader.replace("#include <opaque_fragment>",`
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
            ${am}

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
          #include <opaque_fragment>`)},C.customProgramCacheKey=()=>"painted-window-glass-v368d",Zr(C,.744,"1.","vCastAt",!0)}u.userData.uniformPlaster&&op(C,De,U0,dt,Fe,Yt,Rt);let $=!!T?.name?.startsWith(se.prefixes.houseChimney),V=!!T?.name?.startsWith(se.prefixes.houseFlashing);if($){u.geometry.dispose();let re=Ai(v,"chimneys",pe);Da.value=re?1:0,u.geometry=re||I1(pe)}($||V)&&Id(C,De,dt,Fe,Yt,Rt,V);let H=u.name.includes(se.substrings.bench);H&&Ld(C,dt,Fe,Yt,Rt);let N=!!T?.name?.startsWith(se.prefixes.houseGarden);if(N&&_i(C,dt,Fe,Yt,Rt,null,T.name===se.materials.doorStep),T?.name?.startsWith(se.materials.houseSillFlowers)&&(u.visible=!1,u.userData.replaced=!0),u.material=C,u.userData.basic=C,u.userData.oilTree=P,u.userData.keepPainted=N||H||$||V||u.userData.uniformPlaster||A&&!R||!P&&(D||B),ul.push(u),Qd(u.name,T?.name)){if(u.castShadow=!(pe&&(D||u.name.includes(se.substrings.clothes))),u.receiveShadow=!0,pe&&(D||u.name.includes(se.substrings.clothes))&&lo.push(u),pe&&D&&(u.userData.lightenRatio=.1,u.userData.lightenError=.06),pe&&u.name.includes(se.substrings.clothes)&&(u.userData.lightenRatio=.3),u.name.includes(se.substrings.house)?(xv(u,co.pad,"house"),Ue.addOccluder(u)):u.name.includes(se.substrings.bench)&&xv(u,co.pad),u.name.includes(se.substrings.bench)){let re=new j(1,0,0).transformDirection(u.matrixWorld),X=new j(0,0,1).transformDirection(u.matrixWorld),te=u.geometry.boundingBox.getCenter(new j).applyMatrix4(u.matrixWorld),ce=u.geometry.attributes.position,Q=new j,oe=-1e9;for(let Y=0;Y<ce.count;Y++)oe=Math.max(oe,Q.fromBufferAttribute(ce,Y).applyMatrix4(u.matrixWorld).y);let ee=new Map;for(let Y=0;Y<ce.count;Y++){if(Q.fromBufferAttribute(ce,Y).applyMatrix4(u.matrixWorld),Q.y<oe-.12)continue;let ie=Q.clone().sub(te).dot(re),de=Math.round(ie/.05),he=ee.get(de);(!he||Q.y>he.y)&&ee.set(de,{a:de*.05,y:Q.y,f:Q.clone().sub(te).dot(X)})}Oc("setPerch",{c:te,along:re,front:X,bins:[...ee.values()].sort((Y,ie)=>Y.a-ie.a)})}else u.name.includes(se.substrings.clothes)&&aw(u,B2,g1);u.name.includes(se.substrings.bench)&&Ue.addBench(u)}else u.receiveShadow=!0;if(P&&B&&(u.receiveShadow=!0),u.name===se.nodes.meadow||u.parent?.name===se.nodes.meadow){let re=s(u).getObjectByName(se.nodes.meadowTable);if(!(re&&(re.geometry||re.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return Hh({o:u,mat:C,name:T?.name,table:re,meshes:ul,homeInverse:r,groundY:lt,ground:et,footprint:Ze?.footprint,half:Dl,maxWidth:nx.value,knobs:Ie,rootQuant:Jc,windify:ga,breathe:pl,expanded:()=>{Se.meadow=performance.now()}})}if(u.name===se.nodes.meadowTable||u.parent?.name===se.nodes.meadowTable){u.visible=!1;return}if(u.parent&&u.parent.name===se.nodes.island&&R){if(et){let re=mu(u,r,Wn.island,Nn.level.value,et.wear,be.get("rocks")==="0"?null:await Promise.race([Ni(pe),new Promise(X=>setTimeout(X,4e3,null))]));if(et.wear.stones?.length){let X=lu(et.wear.stones);et.uniforms.uWalkStones.value=X.texture,et.uniforms.uWalkStoneBox.value.copy(X.box)}Wo(re.material,dt,Fe,Rt,{leafy:!0,low:!0}),xe.add(re),Dt.push(re)}Ze&&Ze.sampleGround(u),co.grid||setTimeout(()=>{co.grid||sw(u)},1500)}else if(u.name===se.nodes.tree||D){Wt.init(sn.box),co.trunk={x:pn[0]+.2,z:pn[2]+.03,r:N2,top:Wt.base+.55*Wt.height};let re=h0(u.geometry);ga(C,"tree",!1,[1,1,1],!1,!1,!1,re);let X=new Hs({depthPacking:Rs,side:ft});ga(X,"tree",!1,[1,1,1],!1,!1,!1,re),X.customProgramCacheKey=()=>"wood-depth-v755";{let te=C.onBeforeCompile;C.onBeforeCompile=ce=>{te(ce),ce.uniforms.uBarkFlat=gw,ce.vertexShader=pw+ce.vertexShader.replace("#include <project_vertex>",hw+"#include <project_vertex>"),ce.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ce.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}u.customDepthMaterial=X}else if(W){let re=h0(u.geometry);ga(C,"tree",p0(u.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,re);let X=C.onBeforeCompile;if(C.onBeforeCompile=te=>{X(te),P&&xd(te,{volume:dw,sun:dt,live:Rt,points:pe,read:Yt,asked:Kn})},P){let te=new Hs({depthPacking:Rs,side:ft});ga(te,"tree",p0(u.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,re),te.customProgramCacheKey=()=>"leaf-depth-"+u.name,u.customDepthMaterial=te}C.customProgramCacheKey=()=>"treecards-"+u.name,console.log(`tree cards: ${u.geometry.attributes.position.count} verts, tint ${A?"COLOR_0":"none"}, canopy ${Wt.height.toFixed(1)} m x ${Wt.uWidth.value.toFixed(1)} m`)}else u.name.includes(se.substrings.clothes)&&(ju(C),Ge.pending=u);let I=A&&!R&&!N&&!(T?.name||"").startsWith(se.prefixes.housePart),Z=u.userData.uniformPlaster||$||V||H||N||W||I;Z||Wo(C,dt,Fe,Rt,{wind:u.name===se.nodes.tree||D,turf:u.parent?.name===se.nodes.island,glass:!!T?.name?.startsWith(se.prefixes.houseWindow),roof:T?.name===se.materials.roofPaint1||T?.name===se.materials.roofPaint2,bark:D,soft:u.name.includes(se.substrings.clothes),stiff:pe&&u.name.includes(se.substrings.clothes),skim:T?.name===se.materials.boat||T?.name===se.materials.pier,returns:T?.name===se.materials.houseEavesFront,trim:T?.name===se.materials.houseRoofEdgeTrim,houseCentre:new j(...U0.center),ground:u.parent?.name===se.nodes.island?et:null,bank:{level:Nn.level,time:bt.t},sward:pe,breeze:bt}),u.userData.keepPainted=!0,u.userData.shadowRole={material:T?.name,cast:u.castShadow,receive:u.receiveShadow,response:W?"translucent canopy":I?"meadow":Z?"authored sun/fill":"shared sun/fill"};let ne=u.geometry.userData.lod&&i.get(u.geometry.userData.lod.id),J=u.userData.uniformPlaster?"walls":T?.name===se.materials.roofPaint1?"roof":null;if(J){a[J]=u;let re=u.geometry.attributes.position;for(let X of new Set([u.geometry.index,ne?.near,ne?.far]))X?.array&&Lu(X.array,te=>re.getZ(te)+3.52)}zu(a.roof,a.walls),T?.name===se.materials.ground&&C.side===ft&&(C.side=yf,C.shadowSide=ft,Tu(u,C,De)),ne&&Bn?ne.near?u.userData.lodPending={near:ne.near,far:ne.far||null,fine:ne.fine}:ne.far&&(u.userData.lod={near:u.geometry.index,far:ne.far,on:"near"},Bn.add(u)):an&&!ne&&!I&&!W&&u.geometry.index&&u.geometry.index.count>=Rc*3&&an.push(u),zr&&!I&&!W&&u!==Ge.pending&&u.geometry.index&&u.geometry.index.count>=Rc*3&&zr.push(u)},d=await sr(vw,"the crown's wood");d&&await Fo.ready,sn=d&&ad(rd(Fo,d),{keep:pe?R0(ge)?He.keep:He.least:1,phone:pe});let v=await Promise.race([I0(),new Promise(u=>setTimeout(()=>u(null),4e3))]),c=[];o.traverse(u=>{u.isMesh&&c.push(u)});let h=[],f=performance.now();for(let u=0;u<c.length;u++){let L=c[u];performance.now()-f>4&&(kt({type:"stage",stage:"building",frac:u/c.length}),await Jn(),f=performance.now()),tf=performance.now();let T=performance.now();await p(L),Be&&h.push([L.name,Math.round(performance.now()-T)])}Be&&(Se.visits=h.sort((u,L)=>L[1]-u[1]).slice(0,8)),Se.visited=performance.now(),xe.add(o),Dt.push(o),qe.doors=(()=>{let u=o.getObjectByName(se.nodes.house);return u?Bo.map(L=>u.localToWorld(new j(...L.at))):[]})(),n&&(qe.view=sv(n,At)),qe.door=qe.doors[0]||null;{let u=o.getObjectByName(se.nodes.house);if(u){u.updateWorldMatrix(!0,!1);let L=u.matrixWorld.clone().invert(),T=new j;Qt.setKeepOut((R,A)=>(T.set(R,u.matrixWorld.elements[13],A).applyMatrix4(L),T.x>-5.3&&T.x<8.32&&T.z>-8.18&&T.z<1.16))}}x2(qe,{phone:mw,still:be.has("capture"),off:be.has("nohouse"),plain:Ll,ktx2Code:()=>Sl?Promise.resolve():Uc(),decodeWorkers:kw,letGo:()=>qo.releaseMovement(),withTextures:async()=>new Gs().setMeshoptDecoder(Fo).setKTX2Loader(await Fv(Sl||Uc())),room:()=>({yieldTask:Jn,THREE:De,scene:xe,still:Ht,levelsWorker:be.has("nolevels")?null:new URL("./simplify-worker.js?v="+So,import.meta.url).href,root:o,collide:co,memoryTier:pe,lookat:El,pose:be.get("interior"),renderer:ge,camera:me,fly:qt,clipAlso:[se.nodes.meadow,se.nodes.island],roof:{box:gs,names:se}})}),(be.has("interior")||Be&&be.has("scroll"))&&qe.load();let l=()=>{--ef===0&&Fo.useWorkers?.(0),_a&&_a.dispose()},_=async()=>{let u=T=>kt({type:"stage",stage:"warming",frac:T}),L;for(let T=0;T<2;T++)try{u(.035),L=await(hl||(Sa||ux()).then(R=>Ev(R,Wl)));break}catch(R){console.warn("meadow load",R),await Promise.allSettled([oi(fx.abs),oi(Bv)])}finally{hl=Sa=null}if(l(),!L){v2("The meadow could not load.");return}{u(.09);let T=L.scene;L=null,T.userData.terrainProfile!==Ea.version&&console.warn("meadow: terrain profile "+T.userData.terrainProfile+" vs the core's "+Ea.version);let R=[];T.traverse(A=>{A.isMesh&&R.push(A)});for(let A of R)await pl(),await p(A);if(u(.19),Ze&&Ze.clearMeadow(T,bu),jr(T,new Set),xn.length&&!be.has("capture")){T.updateMatrixWorld(!0);let A=xn[0].mesh,D=_u().filter(B=>B!==A.material).map(B=>Ru(A,B));await si(De,ge,xe,T,D,"meadow",null,B=>u(.19+.19*B)).catch(B=>console.warn("meadow staging",B)),Cu(T)}xe.add(T),Dt.push(T),Se.meadowReady=performance.now(),vu().then(A=>{A&&console.info(`cache: ${A} old world file${A>1?"s":""} removed`)})}};{let u=null,L=null;if(o.traverse(R=>{R.isMesh&&R.userData.treeBark&&(u=R),R.isMesh&&R.userData.treeCards&&(L=R)}),L&&sn){let R=Ym(L.geometry,"_leaf_seed");pe&&R0(ge)?kl=bd(L):ox=ud(L),_s.attach(L,A=>R.getX(A),!0,kl)}u&&sn&&(u.userData.lod={near:u.geometry.index,far:sn.far,on:"near"},Dn.add(u),Hc(u,sn.far));let T=u&&await sr(xw,"the tree's foot");if(T&&(await Fo.ready,_v=Y1(u,X1(Fo,T),pe)),u&&!u.castShadow){let R=tm(u.geometry.attributes.position,[31.38,$1+.5,-3.01],10.5);R&&(xe.add(R),lo.push(R))}}Se.twigs=performance.now(),await Jn();let w=V1(o,se);if(w){if(mo.has("warp"))for(let u of w.spots)u.add(ix(u,gs));Oc("setRoof",w.spots,w.yaw)}o.traverse(u=>{u.isMesh&&u.material?.name===se.materials.chimneyFlue&&(u.material.color.setHex(1971729),Da.value&&(u.visible=!1))});{let u=o.getObjectByName(se.nodes.house),L=null;if(o.traverse(T=>{T.isMesh&&T.material?.name===se.materials.doorStep&&(L=T)}),u){u.updateWorldMatrix(!0,!1);let T,R,A=[];u.traverse(N=>{N.material?.name?.startsWith(se.prefixes.houseWindow)&&N.geometry.attributes.position.count===4&&A.push(N),N.material?.name===se.materials.houseRearDoor&&(T=N),N.material?.name===se.materials.housePaintRetint&&(R=N)}),Fh(o,se,u);{let N=be.get("plinth")!=="0"&&Ai(v,"plinth"),I=a.walls;if(N&&I){let J=new Ae(N,gp(I.material));J.name="shell_plinth",J.castShadow=J.receiveShadow=!0,J.userData.houseWarp=!0,J.userData.keepPainted=!0,J.userData.uniformPlaster=!0,u.add(J)}let Z=null;u.traverse(J=>{!Z&&J.isMesh&&J.material?.name===se.materials.houseRoofBoards&&(Z=J)});let ne=Z&&Ai(v,"barge",pe);if(ne){let J=new Ae(ne,Z.material);J.name="shell_barge",J.castShadow=J.receiveShadow=!0,J.userData.houseWarp=!0,J.userData.keepPainted=!0,u.add(J)}}await Promise.race([f1(),new Promise(N=>setTimeout(N,4e3))]);let D=Pd(),B=ml=Vu();for(let N of[D,B])_i(N.material,dt,Fe,Yt,Rt,null,N===B),N.userData.houseWarp=!0,N.castShadow=!0,N.userData.keepPainted=!0,u.add(N),Dn.add(N);D.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Cd(D.material);let P=N=>Wo(N,dt,Fe,Rt);ip(De,P,u,A,!0,!pe);{let N=u.getObjectByName("window_beads");N&&Ja(N.geometry)}m1(u,P,!pe).then(N=>{for(let I of N)Wc?.(I)}),await Promise.race([Fl(),new Promise(N=>setTimeout(N,4e3))]),[R,T].forEach((N,I)=>{if(N)for(let Z of vp(N,Bo[I],P,u,{uWindowSky:$c,uSkyShift:Jt.shift,uSkyNear:Jt.near}))wa?.add(Z)});let{w:O,d:W}=Qs,C=u.localToWorld(new j(Qs.x,0,Qs.z)),q=new j(1,0,0).transformDirection(u.matrixWorld),$=new j(0,0,1).transformDirection(u.matrixWorld),V=new Me(q.x,q.z).normalize();Co.c.value.set(C.x,C.z,V.x,V.y),Co.half.value.set(O/2+.06,W/2+.06),et&&(et.uniforms.uStoneFrame.value.copy(Co.c.value),et.uniforms.uStoneHalf.value.set(O/2,W/2));let H=u.localToWorld(new j((At.x[0]+At.x[1])/2,0,(At.z[0]+At.z[1])/2));Co.hc.value.set(H.x,H.z,V.x,V.y),Co.hh.value.set((At.x[1]-At.x[0])/2-.42,(At.z[1]-At.z[0])/2-.42),et&&(et.uniforms.uHomeFrame.value.copy(Co.hc.value),et.uniforms.uHomeHalf.value.copy(Co.hh.value)),L&&_p({planks:L,house:u,slab:{w:O,d:W,at:C,x:q,z:$},light:N=>_i(N,dt,Fe,Yt,Rt),rear:Bo.find(N=>N.tint&&N.frame===se.materials.doorStep)})}}Be&&console.info("shadow audit "+JSON.stringify(ul.map(u=>({name:u.name,...u.userData.shadowRole,movingDepth:!!u.customDepthMaterial}))));{let u=o.getObjectByName(se.nodes.island),L=new Je().setFromObject(u||o);zt.init(L)}if(window.S=xe,window.RENDERER=ge,window.CAM=me,window.CTRL=uf,window.PHYS={Wind:bs,Grass:zt,Tree:Wt,Cloth:Ge,Part:Ma},hx(!0),Se.halve0=performance.now(),pe){let u=[];Zl(xe,L=>u.push(L),Tr);for(let L of u)ii(L,1024)&&await pl()}Se.halve=performance.now();let E=an&&an.length?fv(xe,an):[],g=zr&&zr.length?fl(zr):null,S=u=>!!u.material?.name?.includes(se.substrings.bark),y=u=>!!u.userData.sashRanges||(u.name===se.nodes.island||u.parent?.name===se.nodes.island)&&!u.userData.lod?.far||!!u.geometry.attributes._leaf_pivot||!!u.geometry.attributes._root3q||u===Ge.mesh||u===Ge.pending;if(Bn&&On&&!be.has("fulldetail")){ps=Bc(ds(xe,1500,y));for(let{o:u}of ps)(S(u)||u.name===se.nodes.island||u.parent?.name===se.nodes.island)&&(u.userData.keepThin=0)}let m=u=>!(u.userData.sashRanges||u.userData.lod||u.userData.within||ls(u,se)>.25||u.name.includes(se.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(L=>u.geometry.attributes[L])||u===Ge.mesh||u===Ge.pending),x=dl?fl(ds(xe,Ac,u=>!m(u))):null;Zc=Mu(ul,se),Qc=[...Zc],ml&&(ml.geometry.computeBoundingBox(),Qc.push({mesh:ml,drift:.35}));{let u=o.getObjectByName(se.nodes.house);u&&(u.updateWorldMatrix(!0,!1),kr=Xs(u.matrixWorld))}xe.traverse(u=>{let L=ls(u,se);L&&Ht.add(u,L)});let M=jr(xe,new Set([(Ge.mesh||Ge.pending)&&(Ge.mesh||Ge.pending).geometry,...E.map(u=>u.geometry)]));if(console.info(`memory: ${(M/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Se.release=performance.now(),mo.has("warp")){let u=gs,L={uHB0:{value:u.min.clone()},uHB1:{value:u.max.clone()}},T=A=>{Object.assign(A.uniforms,L);let D=/uniform mat4 uShMatrix/.test(A.vertexShader)&&/vShCoord\s*=/.test(A.vertexShader);A.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},R=A=>{if(A.userData.warped)return;A.userData.warped=!0;let D=A.onBeforeCompile,B=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(P,O)=>{D&&D(P,O),T(P)},A.customProgramCacheKey=()=>B()+"-warp",A.needsUpdate=!0};Wc=A=>{if(!(!A.isMesh||!A.userData.houseWarp)){for(let D of Array.isArray(A.material)?A.material:[A.material])R(D);A.castShadow&&(A.customDepthMaterial?R(A.customDepthMaterial):(A.customDepthMaterial=new Hs({depthPacking:Rs}),R(A.customDepthMaterial),A.userData.shadowStatic=!0))}},xe.traverse(Wc)}if(be.get("lip")==="1"){let u=u2(Wn.island,Nn.level.value);xe.add(u),Dt.push(u)}let b=_v;b&&(xe.add(b),Dt.push(b),Ht.add(b,1),Dn.add(b));let k=null,z=null;if(et&&mo.has("grass")){let u=du(lt,zt,r,Ze?.footprint,Wn.island);if(Wo(u.material,dt,Fe,Rt,{leafy:!0}),xe.add(u),Dt.push(u),Ht.add(u,ls(u,se)),z=Ne(()=>import("./walk-plants-647H3EDJ.js"),"the grass along the walk",3).catch(L=>(console.warn("the grass along the walk did not load",L),null)),be.get("turf")!=="0"){let L=et.uniforms.uGroundBox.value;ba=k2(pe?"phone":"desk",{...et.uniforms,...Ma.uniforms,uGardenBrush:dn(),uTurfSun:dt,uWt:bt.t,uWindMean:bt.spd,uGustDir:bt.gust,uGrassLean:zt.uLean,uGrassFlut:zt.uFlut,uGrassTex:zt.uTex,uGrassMin:zt.uMin,uGrassSize:zt.uSize,uShMatrix:Fe.matrix,uShMap:Fe.map,uShNear:Fe.near,uShSize:Fe.size,uShOn:Fe.on,uShLite:Fe.lite},M2(L,lt,(T,R)=>Js(T,R,r,Ze?.footprint)),L),xe.add(ba.group),Dt.push(ba.group),Be&&(window.TURF=ba)}r&&(k=Ne(()=>import("./door-corner-NOCYCSLY.js"),"the flowers by the door",3).catch(L=>(console.warn("the flowers by the door did not load",L),null)));{let L=be.get("rocks")==="0"?null:await Promise.race([Ni(pe),new Promise(R=>setTimeout(R,4e3,null))]),T=cu(lt,Nn.level.value,(R,A,D)=>Js(R,A,r,Ze?.footprint)<D,pe,Ze?.SEAT,L);Wo(T.material,dt,Fe,Rt),xe.add(T),Dt.push(T),Ht.add(T,.05),pe&&lo.push(T)}{let L=Um(lt,{level:Nn.level,time:bt.t},pe);Wo(L.material,dt,Fe,Rt,{leafy:!0}),xe.add(L),Dt.push(L),L.userData.lod={near:L.geometry.index,far:new we(new L.geometry.index.array.constructor(0),1),on:"near"},vs.add(L),lo.push(L);let T=Vm(lt,{level:Nn.level},pe);T.userData.lod={near:T.geometry.index,far:L.userData.lod.far,on:"near"},xe.add(T),Dt.push(T),vs.add(T),lo.push(T)}}(async()=>{kt({type:"stage",stage:"warming"});let u=Promise.resolve(null);Ze&&(u=Ze.build().catch(H=>(console.error("station failed",H),null)));let L=()=>(Bn&&!be.has("fulldetail")?fh(xe):[]).filter(H=>Q0(H,me.position,.5*ge.domElement.height*Math.abs(me.projectionMatrix.elements[5])));Dn.update(me),bl.update(me),vs.update(me);try{Lt.prepare(xe,me,Xl(De,xe,me,{without:L()}).now.filter(H=>H!==Qt.insects.mesh&&H!==Qt.insects.wings),Yl(ge,xe,or.light)).then(()=>{Se.ahead=performance.now()},H=>console.warn("shaders ahead",H))}catch(H){console.warn("shaders ahead",H)}Se.askedAhead=performance.now();let T=k?.then(H=>{if(!H)return null;let N=H.doorCorner(r,lt,pe,()=>!!window.HOUSE_WALK?.ajar),[I]=N.meshes;return ga(I.material,"cut"),{cut:H,corner:N,drifts:H.meadowDrifts(lt,I.material,{light:pe,local:r,camp:Ze?.footprint,walk:et.wear})}});T?.catch(()=>{});try{await _()}catch(H){console.error("meadow",H),Rn("The meadow could not load.");return}{let H=await sr(z,"the grass along the walk");H&&(b&&H.dampRoots(b,lt),[r&&H.wallFoot(lt,zt,r,pe,!0,d1.map(I=>I.foot)),b&&H.rootGrass(b,lt,zt,pe),Ze&&H.campGrass((I,Z)=>Ze?.ground(I,Z)??lt(I,Z),zt,pe,et&&{image:et.tex.image,box:et.uniforms.uGroundBox.value})].forEach((I,Z)=>{I&&(Wo(I.material,dt,Fe,Rt,{turf:!0}),xe.add(I),Dt.push(I),bl.add(I),Ht.add(I,ls(I,se)),pe&&Z&&lo.push(I))}));for(let N of H?[H.lipGrass]:[]){let I=N(lt,zt,et.wear,(Z,ne,J)=>Js(Z,ne,r,Ze?.footprint)<J,pe);Wo(I.material,dt,Fe,Rt,{turf:!0}),xe.add(I),Dt.push(I),Ht.add(I,.2),lo.push(I)}}let R=await sr(T,"the flowers by the door");if(er=R?.cut){yl=R.corner;let[H]=yl.meshes;xe.add(H),Dt.push(H),Be&&(window.CORNER=yl),wl=R.drifts;let[N]=wl.meshes;xe.add(N),Dt.push(N),Be&&Object.assign(window,{DRIFTS:wl,FLOWERS:er.flowersStanding}),await Promise.race([Ne(()=>import("./perches-EMN67QHF.js"),"where a butterfly sits").then(I=>I.flowersFor(Qt,er.flowersStanding(),zt,bt.t,bt.gust)).catch(I=>console.warn("no bee sits on the flowers",I)),new Promise(I=>setTimeout(I,1500))])}let A=await u;Ze&&A&&(Dn.add(Ze.picnic),Dn.add(Ze.seat)),await Jn(),Dn.update(me),bl.update(me),vs.update(me);let D=L(),B=Xl(De,xe,me,{hides:kr?.from(me.position)?(H,N)=>!N.userData.houseWarp&&kr.hides(H):null,boxes:H=>Ht.boxesNow(H),without:D});try{await Lt.prepare(xe,me,B.now,Yl(ge,xe,or.light))}catch(H){console.warn("compileAsync",H)}Se.compiled=performance.now();let P=[];if(Zl(xe,H=>{!H.isDataTexture&&!H.isVideoTexture&&!H.isCubeTexture&&H.version&&H.image?.width&&H.image?.height&&H.image.complete!==!1&&P.push(H)}),await Bu(ge,P,H=>kt({type:"stage",stage:"warming",frac:.415+.15*H})),Se.uploaded=performance.now(),Se.programs=await Wu(ge,Jn),Se.bindings=performance.now(),!be.has("capture")){let H=c.filter(N=>N.visible&&!N.isSkinnedMesh&&!N.geometry.userData.dynamic&&!Array.isArray(N.material)&&N.geometry.attributes.position?.count>=16e3);if(H.length){let N=I=>kt({type:"stage",stage:"warming",frac:.565+.185*I});await si(De,ge,xe,new ar,H,"island",null,N).catch(I=>console.warn("island staging",I))}}Se.staged=performance.now(),kt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(H=>requestAnimationFrame(H));let O=performance.now();xf(),Se.warm=[Math.round(performance.now()-O)],kt({type:"stage",stage:"warming",frac:.94});let W=Nu(ge.getContext());if(Ge.pending){let H=Ge.pending,N=await Ge.prepare(H);Ge.pending=null,xe.add(N),Dt.push(N),N.receiveShadow=!0,N.castShadow=!pe,pe&&(lo.push(N),H.castShadow=!0),wa&&(N.userData.lod.fine=Ge.levels),be.has("fulldetail")||(wa||Jv).add(N);let I=em(ne=>Wo(ne,dt,Fe,Rt));if(await Lt.prepare(xe,me,[I]),xe.add(I),Dt.push(I),Dn.add(I),pe&&(I.castShadow=!1,lo.push(I)),pe){let ne=om(N);xe.add(ne),lo.push(ne)}let Z=H.userData.lodPending;if(Z&&Bn){H.userData.lodPending=null;for(let J of["near","far"])Z[J]&&(Z[J]=Ge.posts(Z[J]));let ne=be.has("fulldetail")?null:Z.fine?.map(({error:J,index:re})=>({error:J,index:Ge.posts(re)}));H.userData.lod={near:Z.near,far:Z.far,on:"near",...ne&&{fine:ne}},H.geometry.setIndex(Z.near),Bn.add(H),ne&&wa?.add(H)}}await W,kt({type:"stage",stage:"warming",frac:1}),await Jn(),Se.warmed=performance.now(),Ql(xe,ge,Tr),setTimeout(()=>Ql(xe,ge,Tr),15e3),Se.ready=performance.now(),setTimeout(()=>ym(ge,yo?512:1024).catch(H=>console.warn("the bark",H)).then(()=>(Se.bark=performance.now(),Qt.sow().then(H=>Hu(ge,[...B.later,H].filter(Boolean),N=>Lt.prepareOne(N,xe,me))))).then(H=>{Se.allPrograms=[H,performance.now()]},H=>console.warn("later shaders",H)).then(()=>D.length&&si(De,ge,xe,new ar,D,"far off")).then(()=>Em(ge,yo?512:1024)).catch(H=>console.warn("the close tiles",H)).then(()=>{Se.tiles=performance.now()}),250),!be.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let H=document.querySelector("meta[name=rooms]")?.getAttribute("content");H&&!be.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:H,fetchPriority:"low"}))},4e3),Ze&&Ze.layout&&Oc("setCamp",Ze.SEAT,Ze.layout),lw(),Ze&&A&&Ne(()=>import("./host-7TMLR6IS.js"),"the fishing seat").then(({createSeat:H})=>{ct=H({renderer:ge,camera:me,scene:xe,station:Ze,sea:Eo,pano:Jt.panoTex,warm:N=>Lt.prepare(xe,me,N),hours:()=>Mo,moving:Qv,lens:(N,I,Z)=>{mf.hold=1-N,me.near=1.5+(Z-1.5)*N,me.fov=qt.fov0+(I-qt.fov0)*N,Rl()},onChange:N=>{Qt.setQuiet(N),N?qo.releaseMovement():qo.syncFromCamera()}}),ct&&lo.push(ct.root),Be&&(window.FISHSEAT=ct),ct&&be.get("fish")==="seat"&&ct.sit()}).catch(H=>console.warn("the fishing seat did not load",H)),Ze&&Be&&(window.STATION=Ze);let C=(H,N)=>Math.round(Se[N]-Se[H]);console.info(`load: fetch ${C("t0","fetched")} ms, parse ${C("fetched","parsed")} ms, build ${C("parsed","visited")} ms, finish ${C("visited","ready")} ms (warm-up included)`),window.T_LOAD=Se,Xc=!!Lr;let q=Lr&&await Hp(Lr,{lookat:El,house:qe,hours:hf});Xc=!1;let $=document.getElementById("loading");if($.style.opacity=0,setTimeout(()=>$.remove(),700),kt({type:"ready"}),dx.ready(),Rr.ready(),q&&Lr.bench&&Ue.sit(!0),Be&&be.get("off")){let H=new Set(be.get("off").split(","));if(H.has("post")&&px(!1),H.has("mirror")&&(Ie.noMirror=!0),H.has("shadow")&&(ge.shadowMap.enabled=!1),H.has("meadow"))for(let{mesh:N}of xn)N.visible=!1;H.has("tree")&&xe.traverse(N=>{N.isMesh&&N.geometry.attributes._tree_id&&(N.visible=!1)}),H.has("water")&&Eo&&(Eo.visible=!1),console.info("off: "+[...H].join(", "))}if(g){for(let H of g)Ht.has(H.o)&&(H.corners=H.positions.slice());Se.lightenPending=!0,mv(g,{workerUrl:new URL("./simplify-worker.js?v="+So,import.meta.url).href,ratio:0,later:xs.add,fine:{errors:bv,moving:[Ge.mesh,Ge.pending]}}).then(H=>{Se.mirrorFar=H;for(let N of g)N.o.userData.lod&&(dl.add(N.o,bv.at(-1)),xs.add(()=>ex.add(N.o))),N.corners&&(Ht.levelsOf(N.o,N.corners),N.corners=null);console.info("mirror levels (desktop): "+H.map(N=>`${N[0]} ${N[1]} -> ${N[2]}`).join("; ")+` in ${H[0]?H[0][3]:0} ms`)},H=>console.warn("mirror levels failed; the mirror keeps every triangle",H)).then(()=>{let H=fl(ds(xe,Ac,N=>!m(N)||x.some(I=>I.o===N)).filter(N=>N.geometry.attributes.position.array));return Nc([...x,...H].map(N=>({...N,attributes:[]})),{errors:iv,workerUrl:new URL("./simplify-worker.js?v="+So,import.meta.url).href,each:N=>{Ht.has(N.o)&&Ht.levelsOf(N.o,N.positions),N.o.userData.lod.fine&&dl.add(N.o)}})}).then(H=>{Se.lake=H,console.info("the lake's levels (desktop): "+H.map(N=>N.join(" ")).join("; ")+` in ${H.ms} ms`)},H=>console.warn("no levels for the lake; it keeps every triangle",H)).finally(()=>{Se.lightenPending=!1})}let V=()=>{if(!ps)return;let H=ds(xe,1500,N=>y(N)||ps.some(I=>I.o===N)).filter(N=>N.geometry.attributes.position.array);Nc([...ps,...Bc(H)],{workerUrl:new URL("./simplify-worker.js?v="+So,import.meta.url).href,each:N=>{N.o.userData.lod.fine&&xs.add(()=>wa.add(N.o)),Ht.has(N.o)&&Ht.levelsOf(N.o,N.positions)}}).then(N=>{Se.eyeLevels=N,console.info("eye levels (phone): "+N.map(I=>I.join(" ")).join("; ")+` in ${N.ms} ms`)},N=>console.warn("no eye levels; the near ones stay",N))};if(an?.length||V(),an&&an.length){Se.lightenPending=!0;let H=(Ge.mesh||Ge.pending)&&(Ge.mesh||Ge.pending).geometry;uv(an,E,{workerUrl:new URL("./simplify-worker.js?v="+So,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([H])}).then(N=>{Se.lightened=N;for(let I of an)I.userData.lod&&(xs.add(()=>Bn.add(I)),Ht.levelsOf(I));console.info("lightened (phone): "+N.map(I=>`${I[0]} ${I[1]} -> ${I[2]} near / ${I[3]} far tris`).join("; ")+` in ${N[0]?N[0][4]:0} ms`)},N=>{console.warn("lightening failed; the phone keeps every triangle",N),jr(xe,new Set([(Ge.mesh||Ge.pending)&&(Ge.mesh||Ge.pending).geometry]))}).finally(()=>{Se.lightenPending=!1,Se.lighten=performance.now(),V()})}if(Io.readyAt||(Io.readyAt=performance.now()),pe){let H=new Ut,N=new Le,I=new Lo;Ge.seen=()=>{let Z=Ge.mesh;return!Z||Z.castShadow||!Z.visible?!!Z&&Z.castShadow:(Z.geometry.boundingSphere||Z.geometry.computeBoundingSphere(),I.copy(Z.geometry.boundingSphere).applyMatrix4(Z.matrixWorld),I.radius+=1,N.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),H.setFromProjectionMatrix(N),H.intersectsSphere(I))}}be.get("tier")==="phone"&&Go.wholeLadder()})()},e=>{oi(Gc),console.error("island_world.glb failed to parse",e),Rn("The island could not load.")});var mx=!0,Lt=I2({renderer:ge,samples:Be&&+be.get("msaa")||(pe&&!cf?4:2),halfKuwahara:!1,lean:pe});Iv=!0;Du(Lt.target);Qt.overPost({renderer:ge,post:Lt});Be&&(window.POST=Lt);var dx=T2({renderer:ge,scene:xe,extraTextures:Tr,build:So,overlay:be.has("stats"),tier:()=>({memory:pe,touch:document.body.classList.contains("touch"),applied:Io.applied,ladderOn:Io.on}),load:()=>Se,targets:()=>{let e=ge.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...Lt.targets()),Eo){let o=Eo.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return or.light&&or.light.shadow.map&&t.push({name:"shadow",w:or.light.shadow.mapSize.x,h:or.light.shadow.mapSize.y,bpp:8}),ys.cache&&t.push({name:"shadow cache",w:ys.cache.width,h:ys.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(bt.on=!1);jv();function px(e){mx=e}var{SUN:or,placeSun:Lw,setLiveLight:hx,updateShadowMapSize:Tw,updateShadowUniforms:Aw}=Q2({scene:xe,oilSun:dt,plasterLive:Rt,visibleSunOn:ff,shadow:Fe,knobs:Ie}),ys=w1({renderer:ge,light:or.light,knobs:Ie,on:Fe.on,near:Fe.near,lite:Fe.lite.value>.5});Be&&(window.SHADOW_CACHE=ys);{let e=ge.shadowMap,t=e.render,o=Wt,n=new Me,r=o.uBranch.value.map(()=>new Me);e.render=function(...a){if(!(pe&&Ie.shadowHold&&Ie.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,a);let i=o.uFlutter.value,s=[Ye.heave.value,Ye.roll.value,Ye.pitch.value];n.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((p,d)=>{r[d].copy(p),p.set(0,0)}),o.uFlutter.value=0,Ye.heave.value=Ye.roll.value=Ye.pitch.value=0;try{return t.apply(this,a)}finally{o.uTrunk.value.copy(n),o.uBranch.value.forEach((p,d)=>p.copy(r[d])),o.uFlutter.value=i,[Ye.heave.value,Ye.roll.value,Ye.pitch.value]=s}}}if(Be){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:wo,camera:me,FLY:qt,setCamMode:$v,restoreHero:df,LOOKAT:El,HOME_DROP:Gv,postMat:Lt.material,Wind:bs,WIND:bt,placeSun:Lw,HORIZON:mf,applyHorizon:Rl,COLLIDE:co,groundY:lt,windowVariants:Wi,TERRAIN_PROFILE:Ea,setPainterly:px,setLiveLight:hx,VISIBLE_SUN:Es,BUILD:So})}var Rw=document.getElementById("fps"),Fc=0,Ic=performance.now(),Mr=performance.now(),Er=0,hs=0,ya=yo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Mr=performance.now()},{passive:!0});var Mv=0,vl=performance.now(),qc=new j;function vx(){if(!qe.door||qe.state==="ready"||qe.pending||be.has("nohouse"))return;me.getWorldDirection(qc);let e=!1;for(let t of qe.doors){let o=t.x-me.position.x,n=t.z-me.position.z,r=Math.hypot(o,n);r>30||Math.abs(me.position.y-t.y)>3||(qe.state==="idle"&&r<20&&qe.prefetch(),r<4.5&&o*qc.x+n*qc.z>.35*r&&(e=!0))}qe.byDoor=e,e?Qo().show(qe.state==="failed"?"try again":z1.in,()=>{qt.on||$v("fly"),qo.releaseMovement(),qe.pending=!0,Qo().show("0%",null),qe.state==="failed"&&(qe.state="idle"),qe.load()}):Qo().hide()}var xl=Ou(ge.getContext()),kv={position:new j,rotation:new Ft,projection:new Le,w:0,h:0,remember(){this.position.copy(me.position),this.rotation.copy(me.quaternion),this.projection.copy(me.projectionMatrix),this.w=ge.domElement.width,this.h=ge.domElement.height},unchanged(){return this.w===ge.domElement.width&&this.h===ge.domElement.height&&this.position.distanceToSquared(me.position)<1e-8&&1-Math.abs(this.rotation.dot(me.quaternion))<1e-10&&this.projection.equals(me.projectionMatrix)}};ge.setAnimationLoop(Pu(e=>{if(!Se.ready||Xc)return;let t=window.SCROLL;if(t?.busy&&(Mr=performance.now(),t.inside)){hs=Er=0,vl=Mr,t.frame(e);return}let o=xl.ready(),n=performance.now(),r=qe.pending&&qe.state==="loading";if(r&&(Qo().show(Math.min(99,Math.round(100*qe.progress))+"%",null),(!o||!Go.resizePending)&&kv.unchanged()&&(xl.slow||qe.view?.covered(me)))){hs=Er=0,vl=n;return}(qo.active()||ct&&ct.moving)&&(Mr=n);let a=!(ct&&ct.busy)&&!Mo?.busy&&!Ml?.day.on&&n-Mr>(ya?2e4:2e3),i=Ie.dragFps!==!1&&n-Mr<400,p=a&&window.HOUSE_WALK?.cat?.inAction()?ya?1e3/30:1e3/60:ya?1e3/20:1e3/30,d=r?1e3/12:a?p:ya&&!i?1e3/30:0;if(Be&&(window.__rest={idle:a,minInterval:d,sinceInput:Math.round(n-Mr),touch:ya}),e>0||(e=n),d||(Er=0),d){if(e<Er-4)return;Er=e-Er>d?e+d:Er+d}let v=performance.now(),c=hs?e-hs:v-vl;hs=e;let h=c/1e3,f=Math.min(h,1/15),l=Math.min(h,.1);Io.on&&Io.readyAt&&v-Io.readyAt>3e3&&!a&&!r&&Go.tierStep(c,v,ya?40:20),Io.readyAt&&dx.frame(c),vl=v,bt.on&&(Mv+=f,bs.step(f),zt.step(f),Wt.step(f),Ge.step(f)),bt.t.value=Mv,Jt.update(l),Qt.parts.flock.others=Ue.state!=="free"||!!Mo?.busy,Qt.update(l),ws?.update(l),o&&xx(),ct&&ct.busy?ct.tick(l):(qt.on?Xv(l):Yv(l),vx(),Ue.tick(l)),Yc.step(),Mo?.tick(l),Ml?.tick(l,Ue.place?Ue.state:"free");{let _=ws?.footing;_?Ma.tread("finch",_[0],_[2],.25,1.1):Ma.lift("finch")}Ma.update(me.position,v/1e3),v-Ic>=500&&(Rw.textContent=`${Math.round(Fc*1e3/(v-Ic))} fps \xB7 wind ${bs.U.toFixed(1)} m/s`,Fc=0,Ic=v),!qt.on&&!(ct&&ct.busy)&&(uf.update(),Kv(null)),ct&&ct.near(me.position),uw(),o&&(Fc++,xf(e),t?.busy&&t.after(f),qe.state==="loading"||qe.state==="idle"&&qe.byDoor?(kv.remember(),xl.submitted()):xl.clear())}));var gl=!0,zv=-1,Lv=0,of=0;function xx(){Go.resizeForFrame()&&(me.aspect=innerWidth/innerHeight,qt.fov0=Vv(me.aspect),ct?.busy||(me.fov=qt.fov0),Rl(),Ue.refit())}function xf(e=performance.now()){Go.resizePending&&xx(),window.HOUSE_WALK?.cat?.advance(e),of++,xs.look(me);let t=.5*ge.domElement.height*Math.abs(me.projectionMatrix.elements[5]),o=_s.update(Math.hypot(me.position.x-Wt.cx,me.position.z-Wt.cz),t);if(kl?.update(me,ge),_s.main(),ox?.update(me),pe){let i=Bn.update(me),s=performance.now();(Ie.shadowHold&&Ie.shadowEveryFrame!==!0?i||ys.stats.away||Math.abs(o-zv)>.05||s-Lv>4e3:Ie.shadowEveryFrame!==!1||(of&1)===1)&&(gl=!0,zv=o,Lv=s),ge.shadowMap.autoUpdate=!1,ge.shadowMap.needsUpdate=gl,gl=!1}Dn.update(me)&&(gl=!0),Ie.eyeLevel!==!1&&(ex||wa)?.eye(me,t,Ie.eyePx),bl.update(me),vs.update(me),Jv.update(me),Ie.insectSight!==!1?Qt.insects.look(me):Qt.insects.show(),yl?.update(me,t),wl?.update(me,t),tr&&(tr.swell.want=Ue.place?.swell&&(Ue.state==="seated"||Ue.state==="in")?1:0),tr&&tr.updateCamera(me,Nn.level,ct?.busy,ct&&Ze.SEAT),Tw(),Aw(),eh(bt.t.value),zl.value=Ie.lodOff?0:1,Ie.mirrorKeep!==void 0&&(vf.value=Ie.mirrorKeep),Kl(me,1,zl.value>=.5,Ie.lodRangeOff),ba?.update(me,ge);let n=window.HOUSE_WALK,r=(n?n.byClosedWall:qe.byDoor)&&Ie.doorView!==!1&&qe.view,a=Ie.roomView!==!1&&n?.windows;n?.glass?.draw(me,Ie.glass!==!1);try{let i=Ie.sightLines===!1?null:Zc;r&&r.begin(me,Eo,xn,i),a&&a.begin(me,n.doors,ge.shadowMap,Dt,Eo,xn,Ie.roomInMirror?null:lo,Ie.roomRanges!==!1,i,qe.view,Ie.storeys!==!1?n.storeys:null),Ie.turfCut!==!1&&ba?.cut(qv(me)),mx?Lt.render(xe,me,Ie):ge.render(xe,me)}finally{ow(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=xf;Be&&(window.BODIES=Ht);window.STEP=e=>{qt.on?Xv(e):Yv(e),vx()};window.HOUSE=qe;Tv();
