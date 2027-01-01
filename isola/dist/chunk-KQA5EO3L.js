import{f as fe}from"./chunk-2H5UASON.js";import{f as Xe,h as Ve,i as Ye}from"./chunk-LLQYM3Q5.js";import{Da as $e,Ha as je,Ia as Re,Ja as He,Ma as Ze,l as Ge,m as Te,o as Ke,p as We,q as Be,t as Ue}from"./chunk-BKRRXTZK.js";var Oe=`
float wsHash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wsNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); vec2 e = vec2(0., 1.);
  return mix(mix(mix(wsHash(i), wsHash(i + e.yxx), u.x), mix(wsHash(i + e.xyx), wsHash(i + e.yyx), u.x), u.y), mix(mix(wsHash(i + e.xxy), wsHash(i + e.yxy), u.x), mix(wsHash(i + e.xyy), wsHash(i + 1.), u.x), u.y), u.z); }
`;var{sin:we,cos:Ne,PI:Ee,max:Qe,sqrt:it}=Math,ye=2*Ee;function et(n){let c=[],f=n()*ye,l=(m,_,e)=>{let p=it(1-_*_);c.push([p*Ne(m),_,p*we(m),e])};l(f,.9+.08*n(),.68+.13*n());let q=6+Math.floor(n()*1.99);for(let m=0;m<q;m++)l(f+(m+.7*(n()-.5))/q*ye,-.02+.32*n(),.8+.18*n());for(let m=0;m<4;m++)l(f+.6+(m+.8*(n()-.5))/4*ye,.48+.24*n(),.77+.11*n());for(let m=0;m<2;m++)l(n()*ye,.05+.8*n(),.9+.06*n());return c}function nt(n,c,f,l,q=15){let m=0,_=0,e=0;for(let[p,y,d,r]of n){let a=Qe(0,(p*c+y*f+d*l)/r);m+=a**q,a>_?(e=_,_=a):a>e&&(e=a)}return[m**(-1/q),Qe(0,1-(_-e)/_/.1)]}var Je=-.06;function tt(n,c,f,l,q,m){let _=(y,d,r)=>{let a=Ne(d)*Ne(y),k=we(d),v=Ne(d)*we(y),[H,P]=nt(n,a,k,v),S=1+.012*we(9*a+5*k+n[0][3]*40)*we(7*v-8*k+n[1][3]*50);q(a*H*S,k*H*S,v*H*S,P,r)};for(let y=0;y<f;y++)for(let d=0;d<c;d++)_((d+y%2*.5)/c*ye,Je+(Ee/2-Je)*y/f,y);_(0,Ee/2,f);for(let y=0;y+1<f;y++)for(let d=0;d<c;d++){let r=(d+1)%c,a=l+y*c;y%2?m.push(a+d,a+c+d,a+c+r,a+d,a+c+r,a+r):m.push(a+d,a+c+d,a+r,a+r,a+c+d,a+c+r)}let e=l+(f-1)*c,p=l+f*c;for(let y=0;y<c;y++)m.push(e+y,p,e+(y+1)%c)}var Pe=`

#ifdef CRAG_SHORE
#define CRAG_LAP .04
#define CRAG_FOAM .55
#else
#define CRAG_LAP .20
#define CRAG_FOAM .9
#endif

vec3 cragDabs(vec3 q) {
  vec3 base = floor(q - .5); float d1 = 9., d2 = 9., h1 = 0., h2 = 0.;
  for (int k = 0; k < 8; k++) { vec3 c = base + vec3(float(k & 1), float((k >> 1) & 1), float(k >> 2)); float h = wsHash(c), g = wsHash(c.zxy + 7.7); vec3 to = q - c - .5 - .62 * (vec3(h, g, fract(h * 7.13 + g * 3.7)) - .5); float d = dot(to, to);
    if (d < d1) { d2 = d1; h2 = h1; d1 = d; h1 = h; } else if (d < d2) { d2 = d; h2 = h; } }
  return vec3(h1, h2, sqrt(d2) - sqrt(d1));
}

float cragPick(vec2 two, float over, float k) { return mix(fract(two.x * k), fract(two.y * k), over); }
float cragSome(vec2 two, float over, float k, float t) { return mix(step(t, fract(two.x * k)), step(t, fract(two.y * k)), over); }
vec3 cragPaint(vec3 p, vec3 n, vec3 m, float dry, float foot) {
  float small = 1. - smoothstep(.050, .068, m.y), id = m.x * 91., px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0010, .0034, px); vec3 q = p + id;
  float cloud = wsNoise(q * vec3(6.5, 9., 6.5)), hair = close > 0. ? wsNoise(q * vec3(90., 430., 90.)) - .5 : 0.;

  float kind = fract(m.x * 7.31); kind = mix(kind, kind < .74 ? .20 : .90, small);
  vec3 body = (kind < .48 ? vec3(.700, .625, .500) : kind < .78 ? vec3(.665, .645, .585) : vec3(.700, .560, .470)) * (.92 + .16 * fract(m.x * 5.3)); body = mix(body, vec3(.780, .690, .550), .55 * small);

  float size = m.y * mix(.27, .52, small) + .003, held = 1. - smoothstep(.22, .60, px / size); vec3 dab = vec3(.5, .5, 1.);
  if (held > 0.) dab = cragDabs((q + .16 * size * (vec3(wsNoise(q / size * 2.7), wsNoise(q / size * 2.3 + 9.), cloud) - .5)) / (size * vec3(1.25, .80, 1.25)));
  float over = .5 * (1. - smoothstep(0., 1.4 * px / size, dab.z)), h = mix(.5, mix(dab.x, dab.y, over), held);

  float fsize = size * .36, fheld = 1. - smoothstep(.20, .50, px / fsize); vec3 fdab = vec3(.5, .5, 1.); if (fheld > 0.) fdab = cragDabs((q + .22 * fsize * (wsNoise(q / fsize * 1.9) - .5)) / (fsize * vec3(1.5, .66, 1.5)) + 19.);
  float fover = .5 * (1. - smoothstep(0., 1.4 * px / fsize, fdab.z)), fh = mix(.5, mix(fdab.x, fdab.y, fover), fheld), some = cragSome(dab.xy, over, 17.3, .42);

  float sun = dot(n, vec3(.840, .242, .485)) + .46 * max(n.y, 0.), L = sun + mix(.26, .62, small) * (h - .5) + .10 * (cloud - .5) + .20 * small + .22 * (fh - .5) * some, w = .035 + 1.6 * (1. - held) * .2;
  float lit = smoothstep(.27 - w, .27 + w, L), high = smoothstep(.74 - w, .74 + w, L), low = 1. - smoothstep(-.10 - w, -.10 + w, L);
  vec3 c = body * mix(mix(vec3(.850, .815, .830), vec3(.960, .930, .930), small), vec3(1.12, 1.08, 1.0), lit); c *= mix(vec3(1.), vec3(.470, .460, .590), low * (1. - .4 * small)); c *= mix(vec3(1.), vec3(.50, .47, .56), .85 * held * (1. - lit) * (1. - small) * cragSome(dab.xy, over, 29.7, .64));
  c *= mix(vec3(1.), vec3(1.200, 1.170, 1.080), high);
  c *= 1. + held * (.17 - .06 * small) * (cragPick(dab.xy, over, 5.7) - .5);
  c *= 1. + fheld * (.10 + .16 * some) * (cragPick(fdab.xy, fover, 7.9) - .5); c = mix(c, c * mix(vec3(.90, .96, 1.10), vec3(1.10, 1.0, .88), cragSome(fdab.xy, fover, 5.3, .5)), .75 * fheld * cragSome(fdab.xy, fover, 11.9, .62));
  c *= 1. + .20 * hair * close;

  float grain = 1. - smoothstep(.0011, .0026, px); if (grain > 0.) { float g1 = wsNoise(q * 118. + 3.), g2 = wsNoise(q * 260. + 17.); c = mix(c, c * vec3(.72, .68, .70), .75 * grain * (smoothstep(.785, .815, g1) + smoothstep(.83, .86, g2))); c = mix(c, c * vec3(1.24, 1.22, 1.18), .8 * grain * smoothstep(.215, .185, g1)); }

  float along = dot(q, normalize(vec3(sin(id * 2.3), .55, cos(id * 3.1)))) - id * .37 + .030 * (cloud - .5) + .005 * (wsNoise(q * 31.) - .5), vein_ = abs(mod(along, .19) - .095), wide = .0030 * smoothstep(.32, .52, wsNoise(q * 14. + 3.)), has = fract(m.x * 11.7);
  float vein = near * (1. - small) * (1. - smoothstep(wide, wide + .0006 + .7 * px, vein_)) * step(.0004, wide); c = mix(c, mix(vec3(.560, .560, .600), vec3(.880, .820, .700), lit), .80 * vein * step(.66, has)); c *= 1. - .48 * vein * step(has, .30);

  float worn_ = near * smoothstep(.62 - w, .62 + w, m.z + .7 * (cragPick(dab.xy, over, 3.3) - .5)) * smoothstep(-.1, .2, n.y); c = mix(c, mix(vec3(.500, .500, .550), vec3(.930, .840, .690), lit), .42 * worn_);

  float moss = step(.62, fract(m.x * 3.7)) * (1. - small) * smoothstep(.55, .65 + .2 * (1. - held), .24 * cragPick(dab.xy, over, 13.7) + .30 * cragPick(fdab.xy, fover, 13.7) + .50 * wsNoise(q * 11.) - 1.2 * foot + .10 + .22 * (1. - smoothstep(.015, .055, dry))) * smoothstep(.03, .05, dry); c = mix(c, mix(vec3(.150, .190, .070), vec3(.340, .370, .120), lit) * (.72 + .56 * cragPick(fdab.xy, fover, 4.1)), .88 * moss);

  float crust = near * (1. - small) * smoothstep(.04, .06, dry) * smoothstep(.76, .84, .55 * cragPick(fdab.xy, fover, 23.1) + .60 * wsNoise(q * 15. + 40.)); c = mix(c, mix(vec3(.560, .580, .450), vec3(.690, .500, .220), step(.62, wsNoise(q * 7. + 5.))) * mix(.80, 1.12, lit), .62 * crust * fheld);

  float k = .0006 + .7 * px, edge = dry - .012 * (cloud - .5) - .006 * (wsNoise(q * 30.) - .5), wet = 1. - smoothstep(.013 - k, .013 + k, edge); c *= 1. + .13 * (1. - wet) * (1. - smoothstep(.020 - k, .020 + k, edge)) * near;
  c = mix(c, c * mix(vec3(.44, .46, .48), vec3(.72, .72, .72), small), wet);
  float ring = max(.0040, .55 * px) * smoothstep(.50, .62, wsNoise(vec3(q.xz * 21., id))); c = mix(c, vec3(.860, .855, .800), .80 * near * step(.0004, ring) * (1. - smoothstep(ring, ring + k, abs(dry - .003))));

  float back = (1. - lit) * (1. - wet) * (1. - smoothstep(.24 * m.y - k * 3., .24 * m.y + k * 3. + .004, foot + .05 * m.y * (h - .5))); c += vec3(.075, .056, .034) * back + vec3(.018, .026, .030) * (1. - lit) * (1. - smoothstep(.0, .12, dry));

  return c * mix(.55, 1., smoothstep(-.002, mix(.016, .20 * m.y, small) + px, foot + .008 * (cloud - .5) * (1. - small)));
}



vec3 cragContact(vec3 p, float t, float lee, float lake) {
  float px = max(length(fwidth(p.xz)), .00005); if (px > .016) discard;


  float edge = t + .13 * (wsNoise(vec3(p.xz * 47., 4.)) - .5) + .07 * (wsNoise(vec3(p.xz * 130., 6.)) - .5), reach = mix(.55, .95, smoothstep(-.02, .40, lee));
  float lap_ = smoothstep(-.35, .85, lake + .50 * (wsNoise(vec3(p.xz * 6.5, 21.)) - .5)), d = (1. - smoothstep(.05, reach * mix(.70, 1.1, lap_), edge)) * mix(.45, 1., lap_), rim = (1. - smoothstep(.0, .06 + .24 * lap_, t + .08 * (wsNoise(vec3(p.xz * 61., 5.)) - .5))) * smoothstep(.34, .64, wsNoise(vec3(p.xz * 13., 17.)) + .30 * lap_);
  return mix(mix(vec3(1.), vec3(.66, .64, .62), d * d) * mix(1., .78, rim), vec3(1.), smoothstep(.009, .016, px));
}
vec3 cragHollow(vec3 p, float t, float lee, float sea, float dry, float wind) {
  float px = max(length(fwidth(p.xz)), .00005); if (dry < -.003 || px > .014) discard;
  float rough = wsNoise(vec3(p.xz * 19., 2.)) - .5, slow = wsNoise(vec3(p.xz * 6.5, 21.)) - .5, fine = wsNoise(vec3(p.xz * 61., 5.)) - .5, edge = t + .20 * rough + .10 * fine, over = smoothstep(-.0005, .0070, dry);





  float lap_ = smoothstep(-.45, .80, sea + .55 * slow + .25 * rough), broke_ = smoothstep(.34, .64, wsNoise(vec3(p.xz * 13., 17.)) + .30 * lap_);
  float damp = (1. - smoothstep(.0, .40 + .40 * lap_ + .20 * slow, edge)) * mix(.30, 1., lap_), rim = (1. - smoothstep(-.04, .05 + .34 * lap_ + .10 * fine, t + .08 * rough)) * broke_ * smoothstep(.08, .40, lap_);
  float shade = smoothstep(.20, .75, lee) * (1. - smoothstep(.15, .95, edge + .30 * t * (wsNoise(vec3(p.x * 95. - p.z * 55., p.x * 26. + p.z * 45., 8.)) - .45))) * over;
  float drift = over * smoothstep(.05, .60, wind + .35 * slow) * (1. - smoothstep(.15, .72, edge + .22 * rough)) * (1. - .5 * rim);
  float torn = wsNoise(vec3(p.xz * 27., 9.)), light = .20 * smoothstep(.47, .66, torn) * (.5 + wsNoise(vec3(p.xz * 83., 4.))), k = clamp(12. * px, .02, .3), foam = step(.02, light) * (1. - smoothstep(light - k, light + k, abs(t - CRAG_LAP + .4 * (.26 * rough + .16 * fine)))) * (1. - smoothstep(.0012, .0022, dry)) * smoothstep(.30, .62, sea) * (1. - shade);
  vec3 f = mix(vec3(1.), vec3(.70, .68, .66), damp * damp) * mix(1., .84, shade);
  f = mix(f, vec3(1.20, 1.19, 1.16) * (1. + .05 * fine), .90 * drift); f *= mix(1., mix(.80, .64, lap_), rim * (1. - .7 * drift));
  f = mix(f, vec3(1.55, 1.54, 1.48), CRAG_FOAM * foam);
  return mix(f, vec3(1.), smoothstep(.008, .014, px));
}
`;var ot=`

const vec3 SHORE_SUN = vec3(.840, .242, .485);

#ifdef CRAG_WALK
#define MOSS_SPREAD .72
#elif defined(CRAG_MEADOW)
#define MOSS_SPREAD .76
#else
#define MOSS_SPREAD .86
#endif
#ifdef CRAG_MEADOW
#define MOSS_PICK 2.
#define LICHEN_PICK 0.
#define LICHEN_FINE 1.9
#define DAB_K .32
#define LIT_SOFT .16
#else
#define MOSS_PICK .62
#define LICHEN_PICK .30
#define LICHEN_FINE 1.
#define DAB_K 1.
#define LIT_SOFT 0.
#endif

float shoreLichen(vec3 q, float px, float grow, out float tone, out float heart) {
  const float S = .034; vec3 at = q / S, base = floor(at - .5); float best = 0.; tone = 0.; heart = 0.;
  for (int k = 0; k < 8; k++) { vec3 c = base + vec3(float(k & 1), float((k >> 1) & 1), float(k >> 2)); float h = wsHash(c + 31.7); if (h > .55 * grow) continue;
    float g = wsHash(c.yzx + 3.1), rr = (.10 + .24 * fract(h * 37.1 / .55)) * S * mix(1., 1.9, grow - 1.); vec3 v = (at - c - .5 - .55 * (vec3(g, fract(g * 9.7), fract(h * 23.3)) - .5)) * S; float d = length(v);

    float lobe = rr * (1. + .55 * (wsNoise(v / max(d, 1e-5) * 3.6 + h * 40.) - .5) + .30 * (wsNoise(v / max(d, 1e-5) * 9. + g * 30.) - .5)), aa = .7 * px + .0003, in_ = 1. - smoothstep(lobe - aa, lobe + aa, d);
    if (in_ > best) { best = in_; tone = fract(g * 5.3 + h * 11.); heart = 1. - smoothstep(.30 * lobe, .62 * lobe, d); } }
  return best;
}

float shoreMoss(vec3 q) { return .50 * wsNoise(q * 8.5 + 3.) + .28 * wsNoise(q * 21. + 7.) + .18 * wsNoise(q * 57. + 1.) + .09 * wsNoise(q * 140. + 5.); }
vec3 shorePaint(vec3 p, vec3 n, vec3 m, float dry, float foot, float crack) {
  float small = 1. - smoothstep(.050, .068, m.y), id = m.x * 91., px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0010, .0034, px); vec3 q = p + id;
  float cloud = wsNoise(q * vec3(6.5, 9., 6.5)), hair = close > 0. ? wsNoise(q * vec3(90., 430., 90.)) - .5 : 0.;

  float kind = fract(m.x * 7.31); vec3 body = (kind < .55 ? vec3(.665, .615, .535) : kind < .84 ? vec3(.670, .645, .595) : vec3(.680, .605, .540)) * (.93 + .14 * fract(m.x * 5.3)); body = mix(body, vec3(.700, .665, .590), .5 * small);

  float size = m.y * mix(.27, .52, small) + .003, held = 1. - smoothstep(.22, .60, px / size); vec3 dab = vec3(.5, .5, 1.);
  if (held > 0.) dab = cragDabs((q + .16 * size * (vec3(wsNoise(q / size * 2.7), wsNoise(q / size * 2.3 + 9.), cloud) - .5)) / (size * vec3(1.25, .80, 1.25)));
  float over = .5 * (1. - smoothstep(0., 1.4 * px / size, dab.z)), h = mix(.5, mix(dab.x, dab.y, over), held);
  float fsize = size * .36, fheld = 1. - smoothstep(.20, .50, px / fsize); vec3 fdab = vec3(.5, .5, 1.); if (fheld > 0.) fdab = cragDabs((q + .22 * fsize * (wsNoise(q / fsize * 1.9) - .5)) / (fsize * vec3(1.5, .66, 1.5)) + 19.);
  float fover = .5 * (1. - smoothstep(0., 1.4 * px / fsize, fdab.z)), fh = mix(.5, mix(fdab.x, fdab.y, fover), fheld), some = cragSome(dab.xy, over, 17.3, .42);

  float sun = dot(n, SHORE_SUN) + .46 * max(n.y, 0.), L = sun + DAB_K * mix(.24, .55, small) * (h - .5) + .10 * (cloud - .5) + .18 * small + .20 * (fh - .5) * some, w = .035 + LIT_SOFT + .32 * (1. - held);
  float lit = smoothstep(.27 - w, .27 + w, L), high = smoothstep(.76 - w, .76 + w, L), low = 1. - smoothstep(-.08 - 2.4 * w, -.08 + 2.4 * w, L);
  vec3 c = body * mix(vec3(.865, .850, .865), vec3(1.13, 1.07, .950), lit); c *= mix(vec3(1.), vec3(.820, .810, .850), low * (1. - .35 * small)); c *= mix(vec3(1.), vec3(1.10, 1.08, 1.02), high);
  c *= 1. + DAB_K * held * (.16 - .05 * small) * (cragPick(dab.xy, over, 5.7) - .5);
  c *= 1. + DAB_K * fheld * (.09 + .14 * some) * (cragPick(fdab.xy, fover, 7.9) - .5); c = mix(c, c * mix(vec3(.93, .97, 1.07), vec3(1.07, 1.0, .91), cragSome(fdab.xy, fover, 5.3, .5)), .6 * fheld * cragSome(fdab.xy, fover, 11.9, .62));
  c *= 1. + .14 * hair * close;

  float grain = 1. - smoothstep(.0011, .0026, px); if (grain > 0.) { float g1 = wsNoise(q * 118. + 3.), g2 = wsNoise(q * 260. + 17.); c = mix(c, c * vec3(.80, .78, .80), .6 * grain * (smoothstep(.785, .815, g1) + smoothstep(.83, .86, g2))); c = mix(c, c * vec3(1.16, 1.14, 1.10), .6 * grain * smoothstep(.215, .185, g1)); }

  float along = dot(q, normalize(vec3(sin(id * 2.3), .55, cos(id * 3.1)))) - id * .37 + .030 * (cloud - .5) + .005 * (wsNoise(q * 31.) - .5), vein_ = abs(mod(along, .19) - .095), wide = .0026 * smoothstep(.32, .52, wsNoise(q * 14. + 3.));
  float vein = near * (1. - small) * (1. - smoothstep(wide, wide + .0006 + .7 * px, vein_)) * step(.0004, wide); c = mix(c, mix(vec3(.640, .650, .700), vec3(.900, .860, .770), lit), .70 * vein * step(.66, fract(m.x * 11.7)));

  float worn_ = near * smoothstep(.62 - w, .62 + w, m.z + .7 * (cragPick(dab.xy, over, 3.3) - .5)) * smoothstep(-.1, .2, n.y); c = mix(c, mix(vec3(.600, .610, .680), vec3(.920, .860, .740), lit), .34 * worn_);

  float bed = dry - foot, lapped = 1. - smoothstep(-.008, -.001, bed);
  float damp = mix(.010 + .06 * m.y, .03 + .30 * m.y, lapped), up = (dry + damp * .35 * (cloud - .5) + .006 * (wsNoise(q * 23.) - .5)) / damp, wet = 1. - smoothstep(0., 1., up); wet *= wet * (3. - 2. * wet);
  c = mix(c, c * mix(vec3(.60, .60, .62), vec3(.50, .50, .53), lapped) * mix(vec3(1.), vec3(1.05, .98, .92), lit), wet);


  float has = step(MOSS_PICK, fract(m.x * 3.7)) * (1. - small) * (1. - lapped) * smoothstep(.03, .06, dry) * smoothstep(.15, .55, n.y);
  if (has > 0.) { float base_ = .60 * smoothstep(.10, .62, crack) + .30 * (n.y - .75) - .25 * m.z, field = MOSS_SPREAD * shoreMoss(q) + base_, sunward = MOSS_SPREAD * shoreMoss(q + .006 * SHORE_SUN) + base_;
    float soft = 1.2 * fwidth(field) + .003, moss = smoothstep(.56 - soft, .56 + soft, field) * has, deep = smoothstep(.58, .80, field), tuck = smoothstep(.56 - soft, .56 + soft, field) * (1. - smoothstep(.585, .63, field)), tuft = close > 0. ? wsNoise(q * 150. + 9.) : .5;
    vec3 mc = mix(vec3(.180, .230, .085), vec3(.380, .445, .150), lit) * mix(.74, 1.14, deep) * (.84 + .30 * smoothstep(.35, .75, wsNoise(q * 38. + 2.))) * (.90 + .22 * tuft);
    mc = mix(mc, mc * vec3(1.10, 1.06, .80), .5 * high); mc *= 1. - .42 * tuck;
    mc *= 1. + clamp(7. * (sunward - field), -.28, .30);

    float dome = smoothstep(.60, .86, field + .10 * (wsNoise(q * 55. + 3.) - .5)), crest = dome * smoothstep(.42, .66, wsNoise(q * 24. + 6.)) * (.35 + .65 * lit), under = (1. - smoothstep(.56, .66, field)) * smoothstep(.56 - soft, .56 + soft, field) * (1. - .5 * lit);
    mc = mix(mc, vec3(.600, .640, .280), .60 * crest); mc *= mix(vec3(1.), vec3(.62, .66, .70), .55 * under) * (.86 + .26 * dome);
    c = mix(c, mc, .88 * moss); }


  if (near > 0. && small < 1. && dry > .03) { float tone, heart, lich = shoreLichen(q * LICHEN_FINE, px * LICHEN_FINE, 1., tone, heart) * near * (1. - small) * smoothstep(.03, .07, dry);
    float shade_ = smoothstep(-.35, .25, -dot(normalize(n.xz + 1e-5), normalize(SHORE_SUN.xz))) * smoothstep(-.35, .05, n.y) * (1. - smoothstep(.86, .97, n.y)), crown_ = smoothstep(.86, .95, n.y) * smoothstep(.10, .16, m.y) * step(.66, fract(m.x * 4.3));
    float tone2, heart2, big_ = shoreLichen(q * LICHEN_FINE * .50 + 7.3, px * LICHEN_FINE * .50, 1.6, tone2, heart2) * near * (1. - small) * smoothstep(.03, .07, dry); if (big_ > lich) { tone = tone2; heart = heart2; }
    float grey_ = smoothstep(.10, .30, max(lich, big_) * shade_) * mix(.70, 1., step(LICHEN_PICK, fract(m.x * 2.9))),
    gull_ = lich * crown_;
    vec3 gc = mix(vec3(.700, .800, .660), vec3(.820, .880, .780), smoothstep(.3, .9, tone)) * mix(.94, 1.08, lit); gc = mix(gc, gc * vec3(.86, .88, .84), .35 * heart);
    vec3 oc = mix(vec3(.860, .560, .220), vec3(.800, .440, .180), tone) * mix(.86, 1.06, lit); oc = mix(oc, oc * vec3(.86, .78, .66), .5 * heart);
    c = mix(c, gc, .90 * grey_); c = mix(c, oc, .78 * gull_); }

  c *= mix(vec3(1.), vec3(1.07, 1.03, .94), smoothstep(.55, .90, n.y) * lit * (1. - wet) * (1. - small * .5));

  vec3 eye = normalize(cameraPosition - p); float spec = dot(reflect(-eye, n), SHORE_SUN), glint = near * smoothstep(.988, .995, spec + .006 * (h - .5)), sheen = pow(1. - max(dot(eye, n), 0.), 3.);
  c = mix(c, vec3(1.0, .975, .930), .60 * glint * wet * lapped); c = mix(c, vec3(.700, .760, .820), .30 * sheen * wet * (1. - lit) * mix(.4, 1., lapped));

  float k = .0006 + .7 * px, back = (1. - lit) * (1. - wet) * (1. - smoothstep(.24 * m.y - k * 3., .24 * m.y + k * 3. + .004, foot + .05 * m.y * (h - .5))); c += vec3(.060, .048, .032) * back + vec3(.018, .026, .032) * (1. - lit) * (1. - smoothstep(.0, .12, dry));

#ifdef CRAG_WALK

  float lip = foot - .006 * m.y / .06 * (.6 + .8 * wsNoise(q * 23. + 4.)) - .004 * (cloud - .5), lk = .7 * px + .0006;
  float lap = 1. - smoothstep(.004 - lk, .004 + lk, lip), damp_ = (1. - lap) * (1. - smoothstep(.004, .016, lip));

  c *= mix(.78, 1.10, smoothstep(.20, .88, n.y));
  c = mix(c * mix(1., .70, damp_), vec3(.520, .460, .375) * mix(.86, 1.06, lit), lap);
  return c;
#else
  return c * mix(.62, 1., smoothstep(-.002, mix(.016, .20 * m.y, small) + px, foot + .008 * (cloud - .5) * (1. - small)));
#endif
}
`;var{sin:ae,cos:Y,PI:lt,hypot:Z,abs:ze,max:be}=Math,V=2*lt,ft=(n,c,f)=>{let l=Math.min(1,be(0,(f-n)/(c-n)));return l*l*(3-2*l)},U=[10,-1],de={near:620,far:1e3,last:88,big:96},rt=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],mt=.008,ht=Math.atan2(-.34,-.94),st=9,pt=8,L=28,Ie=[[23.886,19.629,.046,.6],[23.818,19.572,.038,2.2]];function at(n,c){if(rt.some(([q,m,_])=>Z(n-q,c-m)<_))return 0;let f=n-fe.centre[0],l=c-fe.centre[1];return ze(f*fe.axis[0]+l*fe.axis[1])<3.4&&ze(l*fe.axis[0]-f*fe.axis[1])<.95?0:1}var dt=n=>n>.115?"great":n>.06?"lesser":n>=.022?"small":"grit";function qt(n,c,f=()=>!1,l=!1,q=null,m=null){return xt(vt(n,c,f,l,q,m),c)}function vt(n,c,f=()=>!1,l=!1,q=null,m=null){let _=7610,e=()=>{_=_+1831565813|0;let o=Math.imul(_^_>>>15,1|_);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},p=[],y=[],d=[],r=[],a=[],k=[],v=[],H=[],P=[],S=(o,t)=>{let s=n(o,t);return s??null},K=0,F=0,me=0,_e=0,ke=Ie.every(([o,t])=>{let s=S(o,t);return s!==null&&s>c-.03&&s<c+.15});function J(o,t,s,x,h=.72,C=!1,u=!1){let b=S(o,t),A=e()*.3,W=.62+.28*e(),I=.56+.34*e(),D=(K*.618034+.21)%1,X=et(e);if(ke&&!u&&s<.06&&_e<2&&Ie.some(([N,G])=>Z(o-N,t-G)<6)&&++_e||b===null||b<c-.34||b>c+.3||f(o,t,s)||!u&&!at(o,t)||v.some(([N,G,i])=>Z(o-N,t-G)<h*(s+i)))return!1;v.push([o,t,s]);let ne=me++;if(C)return K++,!0;let ee=s>.115,ie=s>.06,re=ee?l?26:34:ie?l?12:22:l||s<.022?8:12,O=ee?l?7:11:ie?l?5:7:l||s<.022?3:5,te=Y(x),ce=ae(x),Q=p.length/3,oe=!ee&&s>.05&&!u&&ze(b-c)<mt,E=s>.13&&!u||oe?new Array(L).fill(0):null,xe=(N,G,i,g)=>{let z=s*N,B=s*W*i,j=o+te*z-ce*B,T=t+ce*z+te*B,M=b-(u?.3:oe?.36:.24)*s+s*I*(G+A*N*.5);if(p.push(j,M,T),E){let R=Math.round((Math.atan2(T-t,j-o)/V+1)*L)%L;E[R]=Math.max(E[R],Z(j-o,T-t))}y.push(s),d.push(D,g),r.push(M-(S(j,T)??b))};if(m){let N=m[dt(s)][l?"p":"d"],G=N[(ne*7+(ne>>4))%N.length],{pos:i,nrm:g,edge:z,crack:B}=G;G.hi??=i.reduce((R,w,se)=>se%3===1?Math.max(R,w):R,-9);let j=I*G.hi;ee&&j>.62&&(I*=.62/j),I*G.hi>.45&&(A=Math.min(A,.08));let T=ie?G.soft??=gt(G):{pos:i,nrm:g},M=b-(u?.3:oe?.36:.24)*s;for(let R=0;R<z.length;R++){let w=R*3,se=1-ft(c+.002,c+.03,M+s*I*(i[w+1]+A*i[w]*.5)),Ce=g[w]+(T.nrm[w]-g[w])*se,ue=g[w+1]+(T.nrm[w+1]-g[w+1])*se,Ae=g[w+2]+(T.nrm[w+2]-g[w+2])*se;xe(i[w]+(T.pos[w]-i[w])*se,i[w+1]+(T.pos[w+1]-i[w+1])*se,i[w+2]+(T.pos[w+2]-i[w+2])*se,z[R]*(1-.75*se));let he=Ce/s-ue*A*.5/s,ge=ue/(s*I),le=Ae/(s*W),pe=Z(he,ge,le)||1;H.push((te*he-ce*le)/pe,ge/pe,(ce*he+te*le)/pe),P.push(B[R]*(1-.85*se))}for(let R of G.index)a.push(Q+R)}else{tt(X,re,O,Q,xe,a);for(let N=Q;N<p.length/3;N++)H.push(0,1,0),P.push(0)}if(oe){let N=p.length/3,G=Math.atan2(t-U[1],o-U[0]);for(let i=0;i<L;i++)E[i]||(E[i]=(E[(i+L-1)%L]+E[(i+1)%L])/2||s*.8);for(let i=0;i<2;i++)for(let g=0;g<L;g++){let z=g/L*V,B=be(0,-(Y(z)*.866+ae(z)*.5)),j=i?E[g]*(.62+.3*Math.min(1,2.5*B))+.42*s*B:E[g]*.5,T=Y(z-G),M=i&&T>0?be(j,j+(E[g]*.92+.03-j)*Math.min(1,3*T)):j,R=o+Y(z)*M,w=t+ae(z)*M;p.push(R,(S(R,w)??b)+.003,w),y.push(s),d.push(-3-.4*T,i),r.push(B),H.push(0,1,0),P.push(0)}for(let i=0;i<L;i++){let g=N+i,z=N+(i+1)%L;k.push(g,z,g+L,z,z+L,g+L)}}else if(E){let N=p.length/3,G=Math.atan2(t-U[1],o-U[0]);for(let i=0;i<L;i++)E[i]||(E[i]=(E[(i+L-1)%L]+E[(i+1)%L])/2||s*.8);for(let i=0;i<4;i++)for(let g=0;g<L;g++){let z=g/L*V,B=[-.6,0,.5,1][i],j=be(0,-(Y(z)*.866+ae(z)*.5)),T=E[g]*(i?.96:.66)+be(0,B)*(.022+.1*s+.42*s*j),M=o+Y(z)*T,R=t+ae(z)*T,w=S(M,R)??b;p.push(M,w+.0045,R),y.push(s),d.push(-1.5-.49*Y(z-G),B),r.push(j),H.push(0,1,0),P.push(Y(z-ht))}for(let i=0;i<3;i++)for(let g=0;g<L;g++){let z=N+i*L+g,B=N+i*L+(g+1)%L;k.push(z,B,z+L,B,B+L,z+L)}}return K++,ee&&F++,!0}let $=o=>{let t=Y(o),s=ae(o),x=12,h=12;for(;h<60;){let C=S(U[0]+t*h,U[1]+s*h);if(C===null||C<c)break;x=h,h+=.4}if(h>=60)return null;for(let C=0;C<9;C++){let u=(x+h)/2,b=S(U[0]+t*u,U[1]+s*u);b!==null&&b>=c?x=u:h=u}return[U[0]+t*x,U[1]+s*x]},ve=q?[-1,1].map(o=>Math.atan2(q.z+o*3.1-U[1],q.x+1.4-U[0])):[],Fe=o=>ve.slice(0,2).some(t=>ze(Math.atan2(ae(o-t),Y(o-t)))<.26);for(let o=0;o<st;o++){let t=(o+.5+.62*(e()-.5))/st*V;(!q||!Fe(t))&&ve.push(t)}for(let o of ve){let t=$(o),s=$(o+.015);if(!t||!s)continue;let x=Z(s[0]-t[0],s[1]-t[1])||1,h=[(s[0]-t[0])/x,(s[1]-t[1])/x],C=[h[1],-h[0]],u=Math.atan2(h[1],h[0]),b=(D,X)=>[t[0]+h[0]*D+C[0]*X,t[1]+h[1]*D+C[1]*X],A=.135+.055*e(),W=e()<.5?-1:1,I=-.2+.2*e();if(J(...b(0,I),A,u+.8*(e()-.5))){J(...b(W*A*(1.34+.3*e()),I+.02+.16*e()),A*(.62+.22*e()),u+1.4*(e()-.5)),J(...b(-W*A*(1.2+.4*e()),I+.12+.18*e()),A*(.4+.2*e()),e()*V),e()<.75&&J(...b(W*A*(1.9+.8*e()),.1+.4*e()),A*(.38+.22*e()),e()*V),e()<.6&&J(...b(-W*A*(2.6+1.6*e()),.28+.5*e()),A*(.45+.25*e()),e()*V);for(let D=0;D<4;D++){let X=(e()+e()+e()-1.5)*1.5;J(...b(X,.02+.6*e()),.022+.042*e()*e()+.012*e(),e()*V,.9,l&&D%2>0)}}}let De=0;for(let[o,t,s]of v.filter(([,,x])=>x>.13))for(let x=0;x<pt;x++){let h=e()*V,C=s*(.86+.75*e()),u=.009+.012*e(),b=o+Y(h)*C,A=t+ae(h)*C,W=e()*V,I=K,D=l&&x%2>0;J(b,A,u,W,.3,D)&&(v.pop(),K=I,D||De++)}{let o=v.length?ve.map(t=>Math.atan2(ae(t),Y(t))).sort((t,s)=>t-s):[];o.forEach((t,s)=>{let x=o[s+1]??o[0]+V,h=$(t),C=$(x),u=$((t+x)/2);if(!h||!C||!u||Z(h[0]-u[0],h[1]-u[1])+Z(C[0]-u[0],C[1]-u[1])<11)return;let b=(X,ne,ee,ie)=>{let re=t+(x-t)*X,O=$(re),te=$(re+.015),ce=e()*V;if(!O||!te||Fe(re))return!1;let Q=Z(te[0]-O[0],te[1]-O[1])||1;return J(O[0]+(te[1]-O[1])/Q*ee,O[1]-(te[0]-O[0])/Q*ee,ne,ce,ie)},A=.5+.12*(e()-.5),W=.078+.034*e(),I=-.16+.16*e(),D=W/Z(h[0]-C[0],h[1]-C[1]);b(A,W,I,.72),b(A+1.5*D,W*(.52+.2*e()),I+.05,.72),b(A-1.3*D,W*(.34+.16*e()),I+.1+.1*e(),.72);for(let X of[.24])b(X+.08*(e()-.5),.04+.03*e(),-.18+.3*e(),1)})}let qe=(o,t)=>v.filter(([s,x])=>Z(o-s,t-x)<4),ct=(o,t)=>qe(o,t).length<13&&qe(o,t).every(([s,x])=>qe(s,x).length<14);for(let[o,t]of rt){let s=Math.atan2(t-U[1],o-U[0]);for(let x=0;x<4;x++){let h=x%3?1:-1,C=h*(.75+1.7*e()*e()),u=$(s+C/20),b=.026+.03*e(),A=-.16+.46*e(),W=e()*V;if(u){let I=Z(u[0]-U[0],u[1]-U[1]),D=u[0]+(u[0]-U[0])/I*A,X=u[1]+(u[1]-U[1])/I*A;ct(D,X)&&J(D,X,b,W,1.1,l&&x%2>0,!0)}}}for(let[o,t,s]of[[-1.93,-.1,.135],[-1.918,.06,.082],[-1.944,.17,.05]]){let x=$(o),h=e()*V;x&&J(x[0]+Y(o)*t,x[1]+ae(o)*t,s,h)}let Se=0;if(m){let o=9311,t=()=>{o=o+1831565813|0;let h=Math.imul(o^o>>>15,1|o);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296},s=m.small[l?"p":"d"],x=m.grit[l?"p":"d"];for(let h of ve){let C=$(h),u=$(h+.015);if(!C||!u)continue;let b=Z(u[0]-C[0],u[1]-C[1])||1,A=[(u[0]-C[0])/b,(u[1]-C[1])/b],W=[A[1],-A[0]],I=t()<.5?-1:1,D=-.16+.2*t(),X=I*(.75+.6*t()),ne=[C[0]+W[0]*D+A[0]*X,C[1]+W[1]*D+A[1]*X],ee=[];for(let ie=0;ie<40&&ee.length<(l?7:10);ie++){let re=ee.length<3,O=re?.032+.018*t():.014+.012*t(),te=t()*V,ce=(re?.1:.26)*Math.sqrt(t()),Q=ne[0]+Y(te)*ce*1.4,oe=ne[1]+ae(te)*ce,E=S(Q,oe);if(E===null||E>c+.035||E<c+.003||f(Q,oe,O)||!at(Q,oe)||ee.some(([M,R,w])=>Z(Q-M,oe-R)<.92*(O+w))||v.some(([M,R,w])=>Z(Q-M,oe-R)<O+w))continue;ee.push([Q,oe,O]);let xe=re?s:x,N=xe[(Se*5+3)%xe.length],G=t()*V,i=Y(G),g=ae(G),z=.6+.25*t(),B=.58+.24*t(),j=(Se*.414214+.63)%1,T=p.length/3;for(let M=0;M<N.edge.length;M++){let R=N.pos[M*3],w=N.pos[M*3+1],se=N.pos[M*3+2],Ce=O*R,ue=O*z*se,Ae=Q+i*Ce-g*ue,he=oe+g*Ce+i*ue,ge=E-.34*O+O*B*w;p.push(Ae,ge,he),y.push(O),d.push(j,N.edge[M]),r.push(ge-(S(Ae,he)??E));let le=N.nrm[M*3]/O,pe=N.nrm[M*3+1]/(O*B),Me=N.nrm[M*3+2]/(O*z),Le=Z(le,pe,Me)||1;H.push((i*le-g*Me)/Le,pe/Le,(g*le+i*Me)/Le),P.push(N.crack[M])}for(let M of N.index)a.push(T+M);Se++}}}if(ke)for(let[o,t,s,x]of Ie)J(o,t,s,x,.5,!1,!0);return{pos:p,girth:y,worn:d,foot:r,crack:P,index:a,skirts:k,nrm:H,stones:K,boulders:F,grit:De,lain:v,pebbles:Se,made:!!m}}function xt({pos:n,girth:c,worn:f,foot:l,crack:q,index:m,skirts:_,nrm:e,stones:p,boulders:y,grit:d,lain:r,pebbles:a,made:k},v){let H=k,P=new Re;for(let[K,F,me]of[["position",n,3],["girth",c,1],["worn",f,2],["foot",l,1],["crack",q,1]])P.setAttribute(K,new je(F,me));P.setIndex(m),P.computeVertexNormals();{let K=P.attributes.normal;for(let F=0;F<K.count;F++)f[F*2]<-.5?K.setXYZ(F,0,1,0):H&&K.setXYZ(F,e[F*3],e[F*3+1],e[F*3+2])}let S=new He(P,new $e);return S.name="shore_stones",S.userData.stones=p,S.userData.boulders=y,S.userData.grit=d,S.userData.lain=r,S.userData.made=!!H,S.userData.pebbles=a,wt(S.material,v,!!H),_.length&&S.add(ut(P,_,v)),S}function ut(n,c,f){let l=new Re;for(let _ of["position","girth","worn","foot","crack"])l.setAttribute(_,n.attributes[_]);l.setIndex(c);let q=new Ze({transparent:!0,depthWrite:!1,blending:Ge,blendEquation:Te,blendSrc:Ue,blendDst:Be,blendSrcAlpha:Ke,blendDstAlpha:We,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`attribute float foot, crack; attribute vec2 worn; varying vec3 vAt, vSk; varying float vWind;
void main() { vAt = position; vSk = vec3(worn, foot); vWind = crack; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`#define CRAG_SHORE
`+Oe+Pe+`varying vec3 vAt, vSk; varying float vWind;
void main() {
  vec3 f = vSk.x < -2.5 ? cragContact(vAt, vSk.y, vSk.z, (-3. - vSk.x) / .4) : cragHollow(vAt, vSk.y, vSk.z, (-1.5 - vSk.x) / .49, vAt.y - .0045 - (${f.toFixed(4)}), vWind);
  gl_FragColor = vec4(.5 * min(f, vec3(2.)), 1.);
}`}),m=new He(l,q);return m.name="shore_stones_skirts",m.renderOrder=1,m.castShadow=m.receiveShadow=!1,m}function gt({pos:n,index:c}){let f=n.length/3,l=new Map,q=new Int32Array(f);for(let r=0;r<f;r++){let a=`${Math.round(n[r*3]*2e3)},${Math.round(n[r*3+1]*2e3)},${Math.round(n[r*3+2]*2e3)}`;l.has(a)||l.set(a,r),q[r]=l.get(a)}let m=Array.from({length:f},()=>new Set),_=new Map,e=new Uint8Array(f);for(let r=0;r<c.length;r+=3)for(let a=0;a<3;a++){let k=q[c[r+a]],v=q[c[r+(a+1)%3]];if(k!==v){m[k].add(v),m[v].add(k);let H=Math.min(k,v)*f+Math.max(k,v);_.set(H,(_.get(H)??0)+1)}}for(let[r,a]of _)a===1&&(e[Math.floor(r/f)]=1,e[r%f]=1);let p=Float64Array.from(n);for(let r=0;r<16;r++){let a=r%2?-.53:.5,k=Float64Array.from(p);for(let v=0;v<f;v++){if(q[v]!==v||!m[v].size||e[v])continue;let H=0,P=0,S=0;for(let F of m[v])H+=p[F*3],P+=p[F*3+1],S+=p[F*3+2];let K=m[v].size;k[v*3]+=a*(H/K-p[v*3]),k[v*3+1]+=a*(P/K-p[v*3+1]),k[v*3+2]+=a*(S/K-p[v*3+2])}p=k}let y=new Float32Array(f*3),d=new Float32Array(f*3);for(let r=0;r<f;r++)for(let a=0;a<3;a++)y[r*3+a]=p[q[r]*3+a];for(let r=0;r<c.length;r+=3){let[a,k,v]=[c[r],c[r+1],c[r+2]].map($=>q[$]*3),H=p[k]-p[a],P=p[k+1]-p[a+1],S=p[k+2]-p[a+2],K=p[v]-p[a],F=p[v+1]-p[a+1],me=p[v+2]-p[a+2],_e=P*me-S*F,ke=S*K-H*me,J=H*F-P*K;for(let $ of[a,k,v])d[$]+=_e,d[$+1]+=ke,d[$+2]+=J}for(let r=0;r<f;r++){let a=q[r]*3,k=Z(d[a],d[a+1],d[a+2])||1;d[r*3]=d[a]/k,d[r*3+1]=d[a+1]/k,d[r*3+2]=d[a+2]/k}return{pos:y,nrm:d}}function wt(n,c,f=!1){n.customProgramCacheKey=()=>"crag-dark"+(f?"-made":""),n.onBeforeCompile=l=>{l.uniforms.uCragHour=Xe,l.uniforms.uCragGold=Ve,l.vertexShader=`attribute float girth, foot, crack; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal; vCrack = crack;
      { float away = distance(position, cameraPosition), last = mix(${(de.far/de.last).toFixed(2)}, ${(de.far/de.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${de.near}., ${de.far}., away * max(1. / girth, last)); }`),l.fragmentShader=`uniform float uCragHour, uCragGold;
`+Ye+`
varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+(f?`#define CRAG_SHORE
`:"")+Oe+Pe+(f?ot:"")+l.fragmentShader.replace("#include <color_fragment>",`
      { diffuseColor.rgb = ${f?"shorePaint":"cragPaint"}(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), ${f?".12":"mix(.62, .92, smoothstep(.05, .10, vCrag.y))"})), vCrag.xyz, vCragAt.y - (${c.toFixed(4)}), vCrag.w${f?", vCrack":""});
      ${f?`
        float cpx = fwidth(vCrack) + .02;
        #ifdef CRAG_WALK

        diffuseColor.rgb = mix(diffuseColor.rgb * mix(1., .62, smoothstep(.50 - cpx, .50 + cpx, vCrack)), vec3(.600, .545, .460), .85 * smoothstep(.70 - cpx, .70 + cpx, vCrack));
        #else
        diffuseColor.rgb *= mix(vec3(1.), vec3(.42, .38, .46), smoothstep(.62 - cpx, .62 + cpx, vCrack)) * mix(1., 1.07, smoothstep(.30, .42, vCrack) * (1. - smoothstep(.48, .62, vCrack)));
        #endif

        diffuseColor.rgb *= mix(vec3(.74, .72, .70), vec3(1.), smoothstep(.012, .034, vCrag.y)) * mix(vec3(.88, .87, .86), vec3(1.), smoothstep(.034, .065, vCrag.y));`:""} }`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb *= mix(vec3(.40, .40, .49), vec3(1.), sceneVisibility);
 gl_FragColor.rgb *= mix(vec3(1.), vec3(.60, .58, .55), fullNight(uCragHour));
#ifndef CRAG_WALK
 { float g_ = uCragGold * (1. - fullNight(uCragHour)); if (g_ > .001) { vec3 c_ = gl_FragColor.rgb; float l_ = dot(c_, vec3(.2126, .7152, .0722)), sun_ = clamp(dot(normalize(vSceneNormal), uSceneSun), 0., 1.) * sceneVisibility; gl_FragColor.rgb = mix(c_, l_ * mix(vec3(.93, .90, 1.14), vec3(1.04, .99, 1.16), smoothstep(.05, .55, sun_)), min(1., 1.15 * g_) * (1. - smoothstep(.01, .04, c_.g - c_.b) * smoothstep(-.05, -.01, c_.g - c_.r))); } }
#endif      /* (set cool here as the sand is, for the warm grade the hour lays over the picture after: the moss on them kept its green) */`)}}var Mt=n=>({...n,index:Array.from(n.index),skirts:Array.from(n.skirts)});export{et as a,tt as b,U as c,dt as d,qt as e,xt as f,gt as g,wt as h,Mt as i};
