import{f as pe}from"./chunk-XBKABOP4.js";import{f as Ge,h as De,i as Fe}from"./chunk-LLQYM3Q5.js";import{Ca as Pe,Ga as Ee,Ha as Ie,Ia as Oe}from"./chunk-JSTL4IB7.js";var Te=`
float wsHash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wsNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); vec2 e = vec2(0., 1.);
  return mix(mix(mix(wsHash(i), wsHash(i + e.yxx), u.x), mix(wsHash(i + e.xyx), wsHash(i + e.yyx), u.x), u.y), mix(mix(wsHash(i + e.xxy), wsHash(i + e.yxy), u.x), mix(wsHash(i + e.xyy), wsHash(i + 1.), u.x), u.y), u.z); }
`;var{sin:be,cos:Ae,PI:He,max:Ke,sqrt:Qe}=Math,_e=2*He;function Ue(m){let r=[],f=m()*_e,l=(v,M,o)=>{let p=Qe(1-M*M);r.push([p*Ae(v),M,p*be(v),o])};l(f,.9+.08*m(),.68+.13*m());let L=6+Math.floor(m()*1.99);for(let v=0;v<L;v++)l(f+(v+.7*(m()-.5))/L*_e,-.02+.32*m(),.8+.18*m());for(let v=0;v<4;v++)l(f+.6+(v+.8*(m()-.5))/4*_e,.48+.24*m(),.77+.11*m());for(let v=0;v<2;v++)l(m()*_e,.05+.8*m(),.9+.06*m());return r}function Je(m,r,f,l,L=15){let v=0,M=0,o=0;for(let[p,_,h,c]of m){let s=Ke(0,(p*r+_*f+h*l)/c);v+=s**L,s>M?(o=M,M=s):s>o&&(o=s)}return[v**(-1/L),Ke(0,1-(M-o)/M/.1)]}var $e=-.06;function Be(m,r,f,l,L,v){let M=(_,h,c)=>{let s=Ae(h)*Ae(_),w=be(h),d=Ae(h)*be(_),[O,$]=Je(m,s,w,d),U=1+.012*be(9*s+5*w+m[0][3]*40)*be(7*d-8*w+m[1][3]*50);L(s*O*U,w*O*U,d*O*U,$,c)};for(let _=0;_<f;_++)for(let h=0;h<r;h++)M((h+_%2*.5)/r*_e,$e+(He/2-$e)*_/f,_);M(0,He/2,f);for(let _=0;_+1<f;_++)for(let h=0;h<r;h++){let c=(h+1)%r,s=l+_*r;_%2?v.push(s+h,s+r+h,s+r+c,s+h,s+r+c,s+c):v.push(s+h,s+r+h,s+c,s+c,s+r+h,s+r+c)}let o=l+(f-1)*r,p=l+f*r;for(let _=0;_<r;_++)v.push(o+_,p,o+(_+1)%r)}var We=`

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
`;var je=`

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
`;var{sin:te,cos:Z,PI:eo,hypot:j,abs:qe,max:ke}=Math,W=2*eo,oo=(m,r,f)=>{let l=Math.min(1,ke(0,(f-m)/(r-m)));return l*l*(3-2*l)},T=[10,-1],xe={near:620,far:1e3,last:88,big:96},Ye=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],to=.008,Xe=9,so=8,A=28;function Ze(m,r){if(Ye.some(([L,v,M])=>j(m-L,r-v)<M))return 0;let f=m-pe.centre[0],l=r-pe.centre[1];return qe(f*pe.axis[0]+l*pe.axis[1])<3.4&&qe(l*pe.axis[0]-f*pe.axis[1])<.95?0:1}var ao=m=>m>.115?"great":m>.06?"lesser":m>=.022?"small":"grit";function uo(m,r,f=()=>!1,l=!1,L=null,v=null){let M=7610,o=()=>{M=M+1831565813|0;let t=Math.imul(M^M>>>15,1|M);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},p=[],_=[],h=[],c=[],s=[],w=[],d=[],O=[],$=(t,e)=>{let a=m(t,e);return a??null},U=0,se=0,re=0;function Y(t,e,a,x,n=.72,k=!1,u=!1){let b=$(t,e),C=o()*.3,G=.62+.28*o(),P=.56+.34*o(),E=(U*.618034+.21)%1,B=Ue(o);if(b===null||b<r-.34||b>r+.3||f(t,e,a)||!u&&!Ze(t,e)||w.some(([N,D,i])=>j(t-N,e-D)<n*(a+i)))return!1;w.push([t,e,a]);let me=re++;if(k)return U++,!0;let Q=a>.115,ne=a>.06,ce=Q?l?26:34:ne?l?12:22:l||a<.022?8:12,R=Q?l?7:11:ne?l?5:7:l||a<.022?3:5,J=Z(x),ie=te(x),X=p.length/3,ee=!Q&&a>.05&&!u&&qe(b-r)<to,H=a>.13&&!u||ee?new Array(A).fill(0):null,ge=(N,D,i,g)=>{let z=a*N,F=a*G*i,K=t+J*z-ie*F,I=e+ie*z+J*F,S=b-(u?.3:ee?.36:.24)*a+a*P*(D+C*N*.5);if(p.push(K,S,I),H){let q=Math.round((Math.atan2(I-e,K-t)/W+1)*A)%A;H[q]=Math.max(H[q],j(K-t,I-e))}_.push(a),h.push(E,g),c.push(S-($(K,I)??b))};if(v){let N=v[ao(a)][l?"p":"d"],D=N[(me*7+(me>>4))%N.length],{pos:i,nrm:g,edge:z,crack:F}=D;D.hi??=i.reduce((q,y,oe)=>oe%3===1?Math.max(q,y):q,-9);let K=P*D.hi;Q&&K>.62&&(P*=.62/K),P*D.hi>.45&&(C=Math.min(C,.08));let I=ne?D.soft??=co(D):{pos:i,nrm:g},S=b-(u?.3:ee?.36:.24)*a;for(let q=0;q<z.length;q++){let y=q*3,oe=1-oo(r+.002,r+.03,S+a*P*(i[y+1]+C*i[y]*.5)),Ne=g[y]+(I.nrm[y]-g[y])*oe,we=g[y+1]+(I.nrm[y+1]-g[y+1])*oe,Se=g[y+2]+(I.nrm[y+2]-g[y+2])*oe;ge(i[y]+(I.pos[y]-i[y])*oe,i[y+1]+(I.pos[y+1]-i[y+1])*oe,i[y+2]+(I.pos[y+2]-i[y+2])*oe,z[q]*(1-.75*oe));let de=Ne/a-we*C*.5/a,ye=we/(a*P),he=Se/(a*G),ve=j(de,ye,he)||1;d.push((J*de-ie*he)/ve,ye/ve,(ie*de+J*he)/ve),O.push(F[q]*(1-.85*oe))}for(let q of D.index)s.push(X+q)}else{Be(B,ce,R,X,ge,s);for(let N=X;N<p.length/3;N++)d.push(0,1,0),O.push(0)}if(ee){let N=p.length/3,D=Math.atan2(e-T[1],t-T[0]);for(let i=0;i<A;i++)H[i]||(H[i]=(H[(i+A-1)%A]+H[(i+1)%A])/2||a*.8);for(let i=0;i<2;i++)for(let g=0;g<A;g++){let z=g/A*W,F=ke(0,-(Z(z)*.866+te(z)*.5)),K=i?H[g]*(.62+.3*Math.min(1,2.5*F))+.42*a*F:H[g]*.5,I=Z(z-D),S=i&&I>0?ke(K,K+(H[g]*.92+.03-K)*Math.min(1,3*I)):K,q=t+Z(z)*S,y=e+te(z)*S;p.push(q,($(q,y)??b)+.003,y),_.push(a),h.push(-3-.4*I,i),c.push(F),d.push(0,1,0),O.push(0)}for(let i=0;i<A;i++){let g=N+i,z=N+(i+1)%A;s.push(g,z,g+A,z,z+A,g+A)}}else if(H){let N=p.length/3,D=Math.atan2(e-T[1],t-T[0]);for(let i=0;i<A;i++)H[i]||(H[i]=(H[(i+A-1)%A]+H[(i+1)%A])/2||a*.8);for(let i=0;i<4;i++)for(let g=0;g<A;g++){let z=g/A*W,F=[-.6,0,.5,1][i],K=ke(0,-(Z(z)*.866+te(z)*.5)),I=H[g]*(i?.96:.66)+ke(0,F)*(.022+.1*a+.42*a*K),S=t+Z(z)*I,q=e+te(z)*I,y=$(S,q)??b;p.push(S,y+.0045,q),_.push(a),h.push(-1.5-.49*Z(z-D),F),c.push(K),d.push(0,1,0),O.push(0)}for(let i=0;i<3;i++)for(let g=0;g<A;g++){let z=N+i*A+g,F=N+i*A+(g+1)%A;s.push(z,F,z+A,F,F+A,z+A)}}return U++,Q&&se++,!0}let V=t=>{let e=Z(t),a=te(t),x=12,n=12;for(;n<60;){let k=$(T[0]+e*n,T[1]+a*n);if(k===null||k<r)break;x=n,n+=.4}if(n>=60)return null;for(let k=0;k<9;k++){let u=(x+n)/2,b=$(T[0]+e*u,T[1]+a*u);b!==null&&b>=r?x=u:n=u}return[T[0]+e*x,T[1]+a*x]},fe=L?[-1,1].map(t=>Math.atan2(L.z+t*3.1-T[1],L.x+1.4-T[0])):[],Ce=t=>fe.slice(0,2).some(e=>qe(Math.atan2(te(t-e),Z(t-e)))<.26);for(let t=0;t<Xe;t++){let e=(t+.5+.62*(o()-.5))/Xe*W;(!L||!Ce(e))&&fe.push(e)}for(let t of fe){let e=V(t),a=V(t+.015);if(!e||!a)continue;let x=j(a[0]-e[0],a[1]-e[1])||1,n=[(a[0]-e[0])/x,(a[1]-e[1])/x],k=[n[1],-n[0]],u=Math.atan2(n[1],n[0]),b=(E,B)=>[e[0]+n[0]*E+k[0]*B,e[1]+n[1]*E+k[1]*B],C=.135+.055*o(),G=o()<.5?-1:1,P=-.2+.2*o();if(Y(...b(0,P),C,u+.8*(o()-.5))){Y(...b(G*C*(1.34+.3*o()),P+.02+.16*o()),C*(.62+.22*o()),u+1.4*(o()-.5)),Y(...b(-G*C*(1.2+.4*o()),P+.12+.18*o()),C*(.4+.2*o()),o()*W),o()<.75&&Y(...b(G*C*(1.9+.8*o()),.1+.4*o()),C*(.38+.22*o()),o()*W),o()<.6&&Y(...b(-G*C*(2.6+1.6*o()),.28+.5*o()),C*(.45+.25*o()),o()*W);for(let E=0;E<4;E++){let B=(o()+o()+o()-1.5)*1.5;Y(...b(B,.02+.6*o()),.022+.042*o()*o()+.012*o(),o()*W,.9,l&&E%2>0)}}}let le=0;for(let[t,e,a]of w.filter(([,,x])=>x>.13))for(let x=0;x<so;x++){let n=o()*W,k=a*(.86+.75*o()),u=.009+.012*o(),b=t+Z(n)*k,C=e+te(n)*k,G=o()*W,P=U,E=l&&x%2>0;Y(b,C,u,G,.3,E)&&(w.pop(),U=P,E||le++)}{let t=w.length?fe.map(e=>Math.atan2(te(e),Z(e))).sort((e,a)=>e-a):[];t.forEach((e,a)=>{let x=t[a+1]??t[0]+W,n=V(e),k=V(x),u=V((e+x)/2);if(!n||!k||!u||j(n[0]-u[0],n[1]-u[1])+j(k[0]-u[0],k[1]-u[1])<11)return;let b=(B,me,Q,ne)=>{let ce=e+(x-e)*B,R=V(ce),J=V(ce+.015),ie=o()*W;if(!R||!J||Ce(ce))return!1;let X=j(J[0]-R[0],J[1]-R[1])||1;return Y(R[0]+(J[1]-R[1])/X*Q,R[1]-(J[0]-R[0])/X*Q,me,ie,ne)},C=.5+.12*(o()-.5),G=.078+.034*o(),P=-.16+.16*o(),E=G/j(n[0]-k[0],n[1]-k[1]);b(C,G,P,.72),b(C+1.5*E,G*(.52+.2*o()),P+.05,.72),b(C-1.3*E,G*(.34+.16*o()),P+.1+.1*o(),.72);for(let B of[.24])b(B+.08*(o()-.5),.04+.03*o(),-.18+.3*o(),1)})}let Me=(t,e)=>w.filter(([a,x])=>j(t-a,e-x)<4),Ve=(t,e)=>Me(t,e).length<13&&Me(t,e).every(([a,x])=>Me(a,x).length<14);for(let[t,e]of Ye){let a=Math.atan2(e-T[1],t-T[0]);for(let x=0;x<4;x++){let n=x%3?1:-1,k=n*(.75+1.7*o()*o()),u=V(a+k/20),b=.026+.03*o(),C=-.16+.46*o(),G=o()*W;if(u){let P=j(u[0]-T[0],u[1]-T[1]),E=u[0]+(u[0]-T[0])/P*C,B=u[1]+(u[1]-T[1])/P*C;Ve(E,B)&&Y(E,B,b,G,1.1,l&&x%2>0,!0)}}}for(let[t,e,a]of[[-1.93,-.1,.135],[-1.918,.06,.082],[-1.944,.17,.05]]){let x=V(t),n=o()*W;x&&Y(x[0]+Z(t)*e,x[1]+te(t)*e,a,n)}let ze=0;if(v){let t=9311,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},a=v.small[l?"p":"d"],x=v.grit[l?"p":"d"];for(let n of fe){let k=V(n),u=V(n+.015);if(!k||!u)continue;let b=j(u[0]-k[0],u[1]-k[1])||1,C=[(u[0]-k[0])/b,(u[1]-k[1])/b],G=[C[1],-C[0]],P=e()<.5?-1:1,E=-.16+.2*e(),B=P*(.75+.6*e()),me=[k[0]+G[0]*E+C[0]*B,k[1]+G[1]*E+C[1]*B],Q=[];for(let ne=0;ne<40&&Q.length<(l?7:10);ne++){let ce=Q.length<3,R=ce?.032+.018*e():.014+.012*e(),J=e()*W,ie=(ce?.1:.26)*Math.sqrt(e()),X=me[0]+Z(J)*ie*1.4,ee=me[1]+te(J)*ie,H=$(X,ee);if(H===null||H>r+.035||H<r+.003||f(X,ee,R)||!Ze(X,ee)||Q.some(([S,q,y])=>j(X-S,ee-q)<.92*(R+y))||w.some(([S,q,y])=>j(X-S,ee-q)<R+y))continue;Q.push([X,ee,R]);let ge=ce?a:x,N=ge[(ze*5+3)%ge.length],D=e()*W,i=Z(D),g=te(D),z=.6+.25*e(),F=.58+.24*e(),K=(ze*.414214+.63)%1,I=p.length/3;for(let S=0;S<N.edge.length;S++){let q=N.pos[S*3],y=N.pos[S*3+1],oe=N.pos[S*3+2],Ne=R*q,we=R*z*oe,Se=X+i*Ne-g*we,de=ee+g*Ne+i*we,ye=H-.34*R+R*F*y;p.push(Se,ye,de),_.push(R),h.push(K,N.edge[S]),c.push(ye-($(Se,de)??H));let he=N.nrm[S*3]/R,ve=N.nrm[S*3+1]/(R*F),Le=N.nrm[S*3+2]/(R*z),Re=j(he,ve,Le)||1;d.push((i*he-g*Le)/Re,ve/Re,(g*he+i*Le)/Re),O.push(N.crack[S])}for(let S of N.index)s.push(I+S);ze++}}}let ue=new Ie;for(let[t,e,a]of[["position",p,3],["girth",_,1],["worn",h,2],["foot",c,1],["crack",O,1]])ue.setAttribute(t,new Ee(e,a));if(ue.setIndex(s),ue.computeVertexNormals(),v){let t=ue.attributes.normal;for(let e=0;e<t.count;e++)h[e*2]>-.5&&t.setXYZ(e,d[e*3],d[e*3+1],d[e*3+2])}let ae=new Oe(ue,new Pe);return ae.name="shore_stones",ae.userData.stones=U,ae.userData.boulders=se,ae.userData.grit=le,ae.userData.lain=w,ae.userData.made=!!v,ae.userData.pebbles=ze,io(ae.material,r,!!v),ae}function co({pos:m,index:r}){let f=m.length/3,l=new Map,L=new Int32Array(f);for(let c=0;c<f;c++){let s=`${Math.round(m[c*3]*2e3)},${Math.round(m[c*3+1]*2e3)},${Math.round(m[c*3+2]*2e3)}`;l.has(s)||l.set(s,c),L[c]=l.get(s)}let v=Array.from({length:f},()=>new Set),M=new Map,o=new Uint8Array(f);for(let c=0;c<r.length;c+=3)for(let s=0;s<3;s++){let w=L[r[c+s]],d=L[r[c+(s+1)%3]];if(w!==d){v[w].add(d),v[d].add(w);let O=Math.min(w,d)*f+Math.max(w,d);M.set(O,(M.get(O)??0)+1)}}for(let[c,s]of M)s===1&&(o[Math.floor(c/f)]=1,o[c%f]=1);let p=Float64Array.from(m);for(let c=0;c<16;c++){let s=c%2?-.53:.5,w=Float64Array.from(p);for(let d=0;d<f;d++){if(L[d]!==d||!v[d].size||o[d])continue;let O=0,$=0,U=0;for(let re of v[d])O+=p[re*3],$+=p[re*3+1],U+=p[re*3+2];let se=v[d].size;w[d*3]+=s*(O/se-p[d*3]),w[d*3+1]+=s*($/se-p[d*3+1]),w[d*3+2]+=s*(U/se-p[d*3+2])}p=w}let _=new Float32Array(f*3),h=new Float32Array(f*3);for(let c=0;c<f;c++)for(let s=0;s<3;s++)_[c*3+s]=p[L[c]*3+s];for(let c=0;c<r.length;c+=3){let[s,w,d]=[r[c],r[c+1],r[c+2]].map(le=>L[le]*3),O=p[w]-p[s],$=p[w+1]-p[s+1],U=p[w+2]-p[s+2],se=p[d]-p[s],re=p[d+1]-p[s+1],Y=p[d+2]-p[s+2],V=$*Y-U*re,fe=U*se-O*Y,Ce=O*re-$*se;for(let le of[s,w,d])h[le]+=V,h[le+1]+=fe,h[le+2]+=Ce}for(let c=0;c<f;c++){let s=L[c]*3,w=j(h[s],h[s+1],h[s+2])||1;h[c*3]=h[s]/w,h[c*3+1]=h[s+1]/w,h[c*3+2]=h[s+2]/w}return{pos:_,nrm:h}}function io(m,r,f=!1){m.customProgramCacheKey=()=>"crag-dark"+(f?"-made":""),m.onBeforeCompile=l=>{l.uniforms.uCragHour=Ge,l.uniforms.uCragGold=De,l.vertexShader=`attribute float girth, foot, crack; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal; vCrack = crack;
      { float away = distance(position, cameraPosition), last = mix(${(xe.far/xe.last).toFixed(2)}, ${(xe.far/xe.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${xe.near}., ${xe.far}., away * max(1. / girth, last)); }`),l.fragmentShader=`uniform float uCragHour, uCragGold;
`+Fe+`
varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+(f?`#define CRAG_SHORE
`:"")+Te+We+(f?je:"")+l.fragmentShader.replace("#include <color_fragment>",`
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
 if (vCrag.x < -.5) gl_FragColor.rgb = max(gl_FragColor.rgb, vec3(.135, .092, .102) * uCragGold);`)}}export{Ue as a,Be as b,T as c,ao as d,uo as e,co as f,io as g};
