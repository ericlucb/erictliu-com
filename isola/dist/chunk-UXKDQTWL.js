import{f as he}from"./chunk-XGRG24O5.js";import{f as Te,h as Ke,i as Ue}from"./chunk-LLQYM3Q5.js";import{Ca as Oe,Ga as Ge,Ha as De,Ia as Fe}from"./chunk-JSTL4IB7.js";var $e=`
float wsHash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wsNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); vec2 e = vec2(0., 1.);
  return mix(mix(mix(wsHash(i), wsHash(i + e.yxx), u.x), mix(wsHash(i + e.xyx), wsHash(i + e.yyx), u.x), u.y), mix(mix(wsHash(i + e.xxy), wsHash(i + e.yxy), u.x), mix(wsHash(i + e.xyy), wsHash(i + 1.), u.x), u.y), u.z); }
`;var{sin:be,cos:Ae,PI:Re,max:Be,sqrt:oo}=Math,_e=2*Re;function je(m){let r=[],f=m()*_e,l=(x,M,t)=>{let p=oo(1-M*M);r.push([p*Ae(x),M,p*be(x),t])};l(f,.9+.08*m(),.68+.13*m());let L=6+Math.floor(m()*1.99);for(let x=0;x<L;x++)l(f+(x+.7*(m()-.5))/L*_e,-.02+.32*m(),.8+.18*m());for(let x=0;x<4;x++)l(f+.6+(x+.8*(m()-.5))/4*_e,.48+.24*m(),.77+.11*m());for(let x=0;x<2;x++)l(m()*_e,.05+.8*m(),.9+.06*m());return r}function to(m,r,f,l,L=15){let x=0,M=0,t=0;for(let[p,_,h,c]of m){let a=Be(0,(p*r+_*f+h*l)/c);x+=a**L,a>M?(t=M,M=a):a>t&&(t=a)}return[x**(-1/L),Be(0,1-(M-t)/M/.1)]}var We=-.06;function Xe(m,r,f,l,L,x){let M=(_,h,c)=>{let a=Ae(h)*Ae(_),w=be(h),d=Ae(h)*be(_),[G,K]=to(m,a,w,d),B=1+.012*be(9*a+5*w+m[0][3]*40)*be(7*d-8*w+m[1][3]*50);L(a*G*B,w*G*B,d*G*B,K,c)};for(let _=0;_<f;_++)for(let h=0;h<r;h++)M((h+_%2*.5)/r*_e,We+(Re/2-We)*_/f,_);M(0,Re/2,f);for(let _=0;_+1<f;_++)for(let h=0;h<r;h++){let c=(h+1)%r,a=l+_*r;_%2?x.push(a+h,a+r+h,a+r+c,a+h,a+r+c,a+c):x.push(a+h,a+r+h,a+c,a+c,a+r+h,a+r+c)}let t=l+(f-1)*r,p=l+f*r;for(let _=0;_<r;_++)x.push(t+_,p,t+(_+1)%r)}var Ze=`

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
  float edge = t + .13 * (wsNoise(vec3(p.xz * 47., 4.)) - .5) + .07 * (wsNoise(vec3(p.xz * 130., 6.)) - .5);
  float some = wsNoise(vec3(p.xz * 26., 13.)), thick = .034 * smoothstep(.62, .74, some) * smoothstep(.10, .45, lake); if (thick > .004 && abs(t - .86 + .16 * (wsNoise(vec3(p.xz * 11., 8.)) - .5)) < thick) return vec3(.640, .610, .540);
  if (edge > .90 * smoothstep(-.02, .22, lee)) discard;
  return mix(vec3(.185, .130, .092), vec3(.300, .215, .145), step(.70 - .16 * lee, edge));
}
vec3 cragHollow(vec3 p, float t, float lee, float sea, float dry) {
  if (dry < -.003) discard; float px = max(length(fwidth(p.xz)), .00005); if (px > .012) discard;
  float k = clamp(12. * px, .02, .3), rough = wsNoise(vec3(p.xz * 19., 2.)) - .5, slow = wsNoise(vec3(p.xz * 6.5, 21.)) - .5, fine = wsNoise(vec3(p.xz * 61., 5.)) - .5, edge = t + .20 * rough + .10 * fine, over = smoothstep(-.0005, .0070, dry);
  float line = (.050 + .10 * slow) * smoothstep(.02, .30, lee + .30 * slow) - .26 * (1. - smoothstep(.02, .30, lee + .30 * slow)), shade = .52 * smoothstep(.26, .70, lee) * over, scoop = (.62 + .5 * slow) * smoothstep(.40, .95, sea + .5 * slow) * over;
  float foot_ = 1. - smoothstep(line - k, line + k, t + .10 * fine), shade_ = step(.02, shade) * (1. - smoothstep(shade - k, shade + k, edge + .34 * t * (wsNoise(vec3(p.x * 95. - p.z * 55., p.x * 26. + p.z * 45., 8.)) - .45))), scoop_ = step(.02, scoop) * (1. - smoothstep(scoop - k, scoop + k, edge));

  float torn = wsNoise(vec3(p.xz * 27., 9.)), light = .20 * smoothstep(.47, .66, torn) * (.5 + wsNoise(vec3(p.xz * 83., 4.))), foam = step(.02, light) * (1. - smoothstep(light - k, light + k, abs(t - CRAG_LAP + .4 * (.26 * rough + .16 * fine)))) * (1. - smoothstep(.0012, .0022, dry)) * smoothstep(.30, .62, sea) * (1. - shade_);
  if (max(max(dry < .0004 ? 0. : max(foot_, shade_), scoop_ * step(.0004, dry)), foam) < .5) discard;
  vec3 c = mix(vec3(.470, .325, .195), vec3(.525, .365, .215), step(.5, wsNoise(vec3(p.x * 34. + p.z * 21., p.z * 9. - p.x * 15., 3.))));
  c = mix(c, vec3(.372, .262, .172), shade_); c = mix(c, vec3(.150, .100, .078), foot_); return mix(c, vec3(.880, .870, .800), CRAG_FOAM * foam);
}
`;var Ye=`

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
`;var{sin:te,cos:Z,PI:so,hypot:$,abs:qe,max:ke}=Math,j=2*so,ao=(m,r,f)=>{let l=Math.min(1,ke(0,(f-m)/(r-m)));return l*l*(3-2*l)},T=[10,-1],ve={near:620,far:1e3,last:88,big:96},Je=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],co=.008,Ve=9,io=8,A=28,Pe=[[23.886,19.629,.046,.6],[23.818,19.572,.038,2.2]];function Qe(m,r){if(Je.some(([L,x,M])=>$(m-L,r-x)<M))return 0;let f=m-he.centre[0],l=r-he.centre[1];return qe(f*he.axis[0]+l*he.axis[1])<3.4&&qe(l*he.axis[0]-f*he.axis[1])<.95?0:1}var ro=m=>m>.115?"great":m>.06?"lesser":m>=.022?"small":"grit";function yo(m,r,f=()=>!1,l=!1,L=null,x=null){let M=7610,t=()=>{M=M+1831565813|0;let o=Math.imul(M^M>>>15,1|M);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},p=[],_=[],h=[],c=[],a=[],w=[],d=[],G=[],K=(o,e)=>{let s=m(o,e);return s??null},B=0,ae=0,le=0,xe=0,Ce=Pe.every(([o,e])=>{let s=K(o,e);return s!==null&&s>r-.03&&s<r+.15});function Y(o,e,s,v,n=.72,k=!1,u=!1){let b=K(o,e),C=t()*.3,D=.62+.28*t(),P=.56+.34*t(),E=(B*.618034+.21)%1,W=je(t);if(Ce&&!u&&s<.06&&xe<2&&Pe.some(([N,I])=>$(o-N,e-I)<6)&&++xe||b===null||b<r-.34||b>r+.3||f(o,e,s)||!u&&!Qe(o,e)||w.some(([N,I,i])=>$(o-N,e-I)<n*(s+i)))return!1;w.push([o,e,s]);let fe=le++;if(k)return B++,!0;let Q=s>.115,ne=s>.06,ie=Q?l?26:34:ne?l?12:22:l||s<.022?8:12,H=Q?l?7:11:ne?l?5:7:l||s<.022?3:5,J=Z(v),re=te(v),X=p.length/3,ee=!Q&&s>.05&&!u&&qe(b-r)<co,R=s>.13&&!u||ee?new Array(A).fill(0):null,ge=(N,I,i,g)=>{let z=s*N,F=s*D*i,U=o+J*z-re*F,O=e+re*z+J*F,S=b-(u?.3:ee?.36:.24)*s+s*P*(I+C*N*.5);if(p.push(U,S,O),R){let q=Math.round((Math.atan2(O-e,U-o)/j+1)*A)%A;R[q]=Math.max(R[q],$(U-o,O-e))}_.push(s),h.push(E,g),c.push(S-(K(U,O)??b))};if(x){let N=x[ro(s)][l?"p":"d"],I=N[(fe*7+(fe>>4))%N.length],{pos:i,nrm:g,edge:z,crack:F}=I;I.hi??=i.reduce((q,y,oe)=>oe%3===1?Math.max(q,y):q,-9);let U=P*I.hi;Q&&U>.62&&(P*=.62/U),P*I.hi>.45&&(C=Math.min(C,.08));let O=ne?I.soft??=lo(I):{pos:i,nrm:g},S=b-(u?.3:ee?.36:.24)*s;for(let q=0;q<z.length;q++){let y=q*3,oe=1-ao(r+.002,r+.03,S+s*P*(i[y+1]+C*i[y]*.5)),ze=g[y]+(O.nrm[y]-g[y])*oe,we=g[y+1]+(O.nrm[y+1]-g[y+1])*oe,Se=g[y+2]+(O.nrm[y+2]-g[y+2])*oe;ge(i[y]+(O.pos[y]-i[y])*oe,i[y+1]+(O.pos[y+1]-i[y+1])*oe,i[y+2]+(O.pos[y+2]-i[y+2])*oe,z[q]*(1-.75*oe));let pe=ze/s-we*C*.5/s,ye=we/(s*P),me=Se/(s*D),de=$(pe,ye,me)||1;d.push((J*pe-re*me)/de,ye/de,(re*pe+J*me)/de),G.push(F[q]*(1-.85*oe))}for(let q of I.index)a.push(X+q)}else{Xe(W,ie,H,X,ge,a);for(let N=X;N<p.length/3;N++)d.push(0,1,0),G.push(0)}if(ee){let N=p.length/3,I=Math.atan2(e-T[1],o-T[0]);for(let i=0;i<A;i++)R[i]||(R[i]=(R[(i+A-1)%A]+R[(i+1)%A])/2||s*.8);for(let i=0;i<2;i++)for(let g=0;g<A;g++){let z=g/A*j,F=ke(0,-(Z(z)*.866+te(z)*.5)),U=i?R[g]*(.62+.3*Math.min(1,2.5*F))+.42*s*F:R[g]*.5,O=Z(z-I),S=i&&O>0?ke(U,U+(R[g]*.92+.03-U)*Math.min(1,3*O)):U,q=o+Z(z)*S,y=e+te(z)*S;p.push(q,(K(q,y)??b)+.003,y),_.push(s),h.push(-3-.4*O,i),c.push(F),d.push(0,1,0),G.push(0)}for(let i=0;i<A;i++){let g=N+i,z=N+(i+1)%A;a.push(g,z,g+A,z,z+A,g+A)}}else if(R){let N=p.length/3,I=Math.atan2(e-T[1],o-T[0]);for(let i=0;i<A;i++)R[i]||(R[i]=(R[(i+A-1)%A]+R[(i+1)%A])/2||s*.8);for(let i=0;i<4;i++)for(let g=0;g<A;g++){let z=g/A*j,F=[-.6,0,.5,1][i],U=ke(0,-(Z(z)*.866+te(z)*.5)),O=R[g]*(i?.96:.66)+ke(0,F)*(.022+.1*s+.42*s*U),S=o+Z(z)*O,q=e+te(z)*O,y=K(S,q)??b;p.push(S,y+.0045,q),_.push(s),h.push(-1.5-.49*Z(z-I),F),c.push(U),d.push(0,1,0),G.push(0)}for(let i=0;i<3;i++)for(let g=0;g<A;g++){let z=N+i*A+g,F=N+i*A+(g+1)%A;a.push(z,F,z+A,F,F+A,z+A)}}return B++,Q&&ae++,!0}let V=o=>{let e=Z(o),s=te(o),v=12,n=12;for(;n<60;){let k=K(T[0]+e*n,T[1]+s*n);if(k===null||k<r)break;v=n,n+=.4}if(n>=60)return null;for(let k=0;k<9;k++){let u=(v+n)/2,b=K(T[0]+e*u,T[1]+s*u);b!==null&&b>=r?v=u:n=u}return[T[0]+e*v,T[1]+s*v]},se=L?[-1,1].map(o=>Math.atan2(L.z+o*3.1-T[1],L.x+1.4-T[0])):[],Ee=o=>se.slice(0,2).some(e=>qe(Math.atan2(te(o-e),Z(o-e)))<.26);for(let o=0;o<Ve;o++){let e=(o+.5+.62*(t()-.5))/Ve*j;(!L||!Ee(e))&&se.push(e)}for(let o of se){let e=V(o),s=V(o+.015);if(!e||!s)continue;let v=$(s[0]-e[0],s[1]-e[1])||1,n=[(s[0]-e[0])/v,(s[1]-e[1])/v],k=[n[1],-n[0]],u=Math.atan2(n[1],n[0]),b=(E,W)=>[e[0]+n[0]*E+k[0]*W,e[1]+n[1]*E+k[1]*W],C=.135+.055*t(),D=t()<.5?-1:1,P=-.2+.2*t();if(Y(...b(0,P),C,u+.8*(t()-.5))){Y(...b(D*C*(1.34+.3*t()),P+.02+.16*t()),C*(.62+.22*t()),u+1.4*(t()-.5)),Y(...b(-D*C*(1.2+.4*t()),P+.12+.18*t()),C*(.4+.2*t()),t()*j),t()<.75&&Y(...b(D*C*(1.9+.8*t()),.1+.4*t()),C*(.38+.22*t()),t()*j),t()<.6&&Y(...b(-D*C*(2.6+1.6*t()),.28+.5*t()),C*(.45+.25*t()),t()*j);for(let E=0;E<4;E++){let W=(t()+t()+t()-1.5)*1.5;Y(...b(W,.02+.6*t()),.022+.042*t()*t()+.012*t(),t()*j,.9,l&&E%2>0)}}}let Ie=0;for(let[o,e,s]of w.filter(([,,v])=>v>.13))for(let v=0;v<io;v++){let n=t()*j,k=s*(.86+.75*t()),u=.009+.012*t(),b=o+Z(n)*k,C=e+te(n)*k,D=t()*j,P=B,E=l&&v%2>0;Y(b,C,u,D,.3,E)&&(w.pop(),B=P,E||Ie++)}{let o=w.length?se.map(e=>Math.atan2(te(e),Z(e))).sort((e,s)=>e-s):[];o.forEach((e,s)=>{let v=o[s+1]??o[0]+j,n=V(e),k=V(v),u=V((e+v)/2);if(!n||!k||!u||$(n[0]-u[0],n[1]-u[1])+$(k[0]-u[0],k[1]-u[1])<11)return;let b=(W,fe,Q,ne)=>{let ie=e+(v-e)*W,H=V(ie),J=V(ie+.015),re=t()*j;if(!H||!J||Ee(ie))return!1;let X=$(J[0]-H[0],J[1]-H[1])||1;return Y(H[0]+(J[1]-H[1])/X*Q,H[1]-(J[0]-H[0])/X*Q,fe,re,ne)},C=.5+.12*(t()-.5),D=.078+.034*t(),P=-.16+.16*t(),E=D/$(n[0]-k[0],n[1]-k[1]);b(C,D,P,.72),b(C+1.5*E,D*(.52+.2*t()),P+.05,.72),b(C-1.3*E,D*(.34+.16*t()),P+.1+.1*t(),.72);for(let W of[.24])b(W+.08*(t()-.5),.04+.03*t(),-.18+.3*t(),1)})}let Me=(o,e)=>w.filter(([s,v])=>$(o-s,e-v)<4),eo=(o,e)=>Me(o,e).length<13&&Me(o,e).every(([s,v])=>Me(s,v).length<14);for(let[o,e]of Je){let s=Math.atan2(e-T[1],o-T[0]);for(let v=0;v<4;v++){let n=v%3?1:-1,k=n*(.75+1.7*t()*t()),u=V(s+k/20),b=.026+.03*t(),C=-.16+.46*t(),D=t()*j;if(u){let P=$(u[0]-T[0],u[1]-T[1]),E=u[0]+(u[0]-T[0])/P*C,W=u[1]+(u[1]-T[1])/P*C;eo(E,W)&&Y(E,W,b,D,1.1,l&&v%2>0,!0)}}}for(let[o,e,s]of[[-1.93,-.1,.135],[-1.918,.06,.082],[-1.944,.17,.05]]){let v=V(o),n=t()*j;v&&Y(v[0]+Z(o)*e,v[1]+te(o)*e,s,n)}let Ne=0;if(x){let o=9311,e=()=>{o=o+1831565813|0;let n=Math.imul(o^o>>>15,1|o);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},s=x.small[l?"p":"d"],v=x.grit[l?"p":"d"];for(let n of se){let k=V(n),u=V(n+.015);if(!k||!u)continue;let b=$(u[0]-k[0],u[1]-k[1])||1,C=[(u[0]-k[0])/b,(u[1]-k[1])/b],D=[C[1],-C[0]],P=e()<.5?-1:1,E=-.16+.2*e(),W=P*(.75+.6*e()),fe=[k[0]+D[0]*E+C[0]*W,k[1]+D[1]*E+C[1]*W],Q=[];for(let ne=0;ne<40&&Q.length<(l?7:10);ne++){let ie=Q.length<3,H=ie?.032+.018*e():.014+.012*e(),J=e()*j,re=(ie?.1:.26)*Math.sqrt(e()),X=fe[0]+Z(J)*re*1.4,ee=fe[1]+te(J)*re,R=K(X,ee);if(R===null||R>r+.035||R<r+.003||f(X,ee,H)||!Qe(X,ee)||Q.some(([S,q,y])=>$(X-S,ee-q)<.92*(H+y))||w.some(([S,q,y])=>$(X-S,ee-q)<H+y))continue;Q.push([X,ee,H]);let ge=ie?s:v,N=ge[(Ne*5+3)%ge.length],I=e()*j,i=Z(I),g=te(I),z=.6+.25*e(),F=.58+.24*e(),U=(Ne*.414214+.63)%1,O=p.length/3;for(let S=0;S<N.edge.length;S++){let q=N.pos[S*3],y=N.pos[S*3+1],oe=N.pos[S*3+2],ze=H*q,we=H*z*oe,Se=X+i*ze-g*we,pe=ee+g*ze+i*we,ye=R-.34*H+H*F*y;p.push(Se,ye,pe),_.push(H),h.push(U,N.edge[S]),c.push(ye-(K(Se,pe)??R));let me=N.nrm[S*3]/H,de=N.nrm[S*3+1]/(H*F),Le=N.nrm[S*3+2]/(H*z),He=$(me,de,Le)||1;d.push((i*me-g*Le)/He,de/He,(g*me+i*Le)/He),G.push(N.crack[S])}for(let S of N.index)a.push(O+S);Ne++}}}if(Ce)for(let[o,e,s,v]of Pe)Y(o,e,s,v,.5,!1,!0);let ue=new De;for(let[o,e,s]of[["position",p,3],["girth",_,1],["worn",h,2],["foot",c,1],["crack",G,1]])ue.setAttribute(o,new Ge(e,s));if(ue.setIndex(a),ue.computeVertexNormals(),x){let o=ue.attributes.normal;for(let e=0;e<o.count;e++)h[e*2]>-.5&&o.setXYZ(e,d[e*3],d[e*3+1],d[e*3+2])}let ce=new Fe(ue,new Oe);return ce.name="shore_stones",ce.userData.stones=B,ce.userData.boulders=ae,ce.userData.grit=Ie,ce.userData.lain=w,ce.userData.made=!!x,ce.userData.pebbles=Ne,no(ce.material,r,!!x),ce}function lo({pos:m,index:r}){let f=m.length/3,l=new Map,L=new Int32Array(f);for(let c=0;c<f;c++){let a=`${Math.round(m[c*3]*2e3)},${Math.round(m[c*3+1]*2e3)},${Math.round(m[c*3+2]*2e3)}`;l.has(a)||l.set(a,c),L[c]=l.get(a)}let x=Array.from({length:f},()=>new Set),M=new Map,t=new Uint8Array(f);for(let c=0;c<r.length;c+=3)for(let a=0;a<3;a++){let w=L[r[c+a]],d=L[r[c+(a+1)%3]];if(w!==d){x[w].add(d),x[d].add(w);let G=Math.min(w,d)*f+Math.max(w,d);M.set(G,(M.get(G)??0)+1)}}for(let[c,a]of M)a===1&&(t[Math.floor(c/f)]=1,t[c%f]=1);let p=Float64Array.from(m);for(let c=0;c<16;c++){let a=c%2?-.53:.5,w=Float64Array.from(p);for(let d=0;d<f;d++){if(L[d]!==d||!x[d].size||t[d])continue;let G=0,K=0,B=0;for(let le of x[d])G+=p[le*3],K+=p[le*3+1],B+=p[le*3+2];let ae=x[d].size;w[d*3]+=a*(G/ae-p[d*3]),w[d*3+1]+=a*(K/ae-p[d*3+1]),w[d*3+2]+=a*(B/ae-p[d*3+2])}p=w}let _=new Float32Array(f*3),h=new Float32Array(f*3);for(let c=0;c<f;c++)for(let a=0;a<3;a++)_[c*3+a]=p[L[c]*3+a];for(let c=0;c<r.length;c+=3){let[a,w,d]=[r[c],r[c+1],r[c+2]].map(se=>L[se]*3),G=p[w]-p[a],K=p[w+1]-p[a+1],B=p[w+2]-p[a+2],ae=p[d]-p[a],le=p[d+1]-p[a+1],xe=p[d+2]-p[a+2],Ce=K*xe-B*le,Y=B*ae-G*xe,V=G*le-K*ae;for(let se of[a,w,d])h[se]+=Ce,h[se+1]+=Y,h[se+2]+=V}for(let c=0;c<f;c++){let a=L[c]*3,w=$(h[a],h[a+1],h[a+2])||1;h[c*3]=h[a]/w,h[c*3+1]=h[a+1]/w,h[c*3+2]=h[a+2]/w}return{pos:_,nrm:h}}function no(m,r,f=!1){m.customProgramCacheKey=()=>"crag-dark"+(f?"-made":""),m.onBeforeCompile=l=>{l.uniforms.uCragHour=Te,l.uniforms.uCragGold=Ke,l.vertexShader=`attribute float girth, foot, crack; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal; vCrack = crack;
      { float away = distance(position, cameraPosition), last = mix(${(ve.far/ve.last).toFixed(2)}, ${(ve.far/ve.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${ve.near}., ${ve.far}., away * max(1. / girth, last)); }`),l.fragmentShader=`uniform float uCragHour, uCragGold;
`+Ue+`
varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+(f?`#define CRAG_SHORE
`:"")+$e+Ze+(f?Ye:"")+l.fragmentShader.replace("#include <color_fragment>",`
      if (vCrag.x < -2.5) diffuseColor.rgb = cragContact(vCragAt, vCrag.z, vCrag.w, (-3. - vCrag.x) / .4); else if (vCrag.x < -.5) diffuseColor.rgb = cragHollow(vCragAt, vCrag.z, vCrag.w, (-1.5 - vCrag.x) / .49, vCragAt.y - .0045 - (${r.toFixed(4)})); else
      { diffuseColor.rgb = ${f?"shorePaint":"cragPaint"}(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), ${f?".12":"mix(.62, .92, smoothstep(.05, .10, vCrag.y))"})), vCrag.xyz, vCragAt.y - (${r.toFixed(4)}), vCrag.w${f?", vCrack":""});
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
 if (vCrag.x < -.5) gl_FragColor.rgb = max(gl_FragColor.rgb, vec3(.135, .092, .102) * uCragGold);`)}}export{je as a,Xe as b,T as c,ro as d,yo as e,lo as f,no as g};
