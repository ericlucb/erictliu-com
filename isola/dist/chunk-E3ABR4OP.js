import{f as pe}from"./chunk-UK5VXGQW.js";import{Ca as He,Ga as Ee,Ha as Oe,Ia as De}from"./chunk-JSTL4IB7.js";var Ie=`
float wsHash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wsNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); vec2 e = vec2(0., 1.);
  return mix(mix(mix(wsHash(i), wsHash(i + e.yxx), u.x), mix(wsHash(i + e.xyx), wsHash(i + e.yyx), u.x), u.y), mix(mix(wsHash(i + e.xxy), wsHash(i + e.yxy), u.x), mix(wsHash(i + e.xyy), wsHash(i + 1.), u.x), u.y), u.z); }
`;var{sin:be,cos:Ne,PI:Re,max:Fe,sqrt:Ze}=Math,ke=2*Re;function Ke(f){let r=[],n=f()*ke,m=(v,M,t)=>{let p=Ze(1-M*M);r.push([p*Ne(v),M,p*be(v),t])};m(n,.9+.08*f(),.68+.13*f());let L=6+Math.floor(f()*1.99);for(let v=0;v<L;v++)m(n+(v+.7*(f()-.5))/L*ke,-.02+.32*f(),.8+.18*f());for(let v=0;v<4;v++)m(n+.6+(v+.8*(f()-.5))/4*ke,.48+.24*f(),.77+.11*f());for(let v=0;v<2;v++)m(f()*ke,.05+.8*f(),.9+.06*f());return r}function Ye(f,r,n,m,L=15){let v=0,M=0,t=0;for(let[p,k,h,c]of f){let s=Fe(0,(p*r+k*n+h*m)/c);v+=s**L,s>M?(t=M,M=s):s>t&&(t=s)}return[v**(-1/L),Fe(0,1-(M-t)/M/.1)]}var Ge=-.06;function Te(f,r,n,m,L,v){let M=(k,h,c)=>{let s=Ne(h)*Ne(k),w=be(h),d=Ne(h)*be(k),[D,$]=Ye(f,s,w,d),B=1+.012*be(9*s+5*w+f[0][3]*40)*be(7*d-8*w+f[1][3]*50);L(s*D*B,w*D*B,d*D*B,$,c)};for(let k=0;k<n;k++)for(let h=0;h<r;h++)M((h+k%2*.5)/r*ke,Ge+(Re/2-Ge)*k/n,k);M(0,Re/2,n);for(let k=0;k+1<n;k++)for(let h=0;h<r;h++){let c=(h+1)%r,s=m+k*r;k%2?v.push(s+h,s+r+h,s+r+c,s+h,s+r+c,s+c):v.push(s+h,s+r+h,s+c,s+c,s+r+h,s+r+c)}let t=m+(n-1)*r,p=m+n*r;for(let k=0;k<r;k++)v.push(t+k,p,t+(k+1)%r)}var $e=`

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
`;var Be=`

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

float shoreLichen(vec3 q, float px, out float tone, out float heart) {
  const float S = .034; vec3 at = q / S, base = floor(at - .5); float best = 0.; tone = 0.; heart = 0.;
  for (int k = 0; k < 8; k++) { vec3 c = base + vec3(float(k & 1), float((k >> 1) & 1), float(k >> 2)); float h = wsHash(c + 31.7); if (h > .55) continue;
    float g = wsHash(c.yzx + 3.1), rr = (.10 + .24 * fract(h * 37.1 / .55)) * S; vec3 v = (at - c - .5 - .55 * (vec3(g, fract(g * 9.7), fract(h * 23.3)) - .5)) * S; float d = length(v);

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
    mc *= 1. + clamp(7. * (sunward - field), -.28, .30);
    c = mix(c, mc, .88 * moss); }

  if (near > 0. && small < 1. && dry > .03) { float tone, heart, lich = shoreLichen(q * LICHEN_FINE, px * LICHEN_FINE, tone, heart) * near * (1. - small) * smoothstep(.03, .07, dry) * smoothstep(.0, .35, n.y + .15) * step(LICHEN_PICK, fract(m.x * 2.9));
    vec3 lc = tone < .60 ? vec3(.600, .660, .470) : tone < .85 ? vec3(.700, .720, .640) : vec3(.780, .540, .230); lc *= mix(.82, 1.06, lit); lc = mix(lc, lc * vec3(.80, .78, .66), .6 * heart);
    c = mix(c, lc, .72 * lich); }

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
`;var{sin:oe,cos:Z,PI:Ve,hypot:j,abs:qe,max:_e}=Math,W=2*Ve,Qe=(f,r,n)=>{let m=Math.min(1,_e(0,(n-f)/(r-f)));return m*m*(3-2*m)},K=[10,-1],xe={near:620,far:1e3,last:88,big:96},je=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Je=.008,Ue=9,et=8,N=28;function We(f,r){if(je.some(([L,v,M])=>j(f-L,r-v)<M))return 0;let n=f-pe.centre[0],m=r-pe.centre[1];return qe(n*pe.axis[0]+m*pe.axis[1])<3.4&&qe(m*pe.axis[0]-n*pe.axis[1])<.95?0:1}var tt=f=>f>.115?"great":f>.06?"lesser":f>=.022?"small":"grit";function ht(f,r,n=()=>!1,m=!1,L=null,v=null){let M=7610,t=()=>{M=M+1831565813|0;let o=Math.imul(M^M>>>15,1|M);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},p=[],k=[],h=[],c=[],s=[],w=[],d=[],D=[],$=(o,e)=>{let a=f(o,e);return a??null},B=0,se=0,re=0;function Y(o,e,a,x,l=.72,_=!1,u=!1){let b=$(o,e),C=t()*.3,I=.62+.28*t(),H=.56+.34*t(),E=(B*.618034+.21)%1,U=Ke(t);if(b===null||b<r-.34||b>r+.3||n(o,e,a)||!u&&!We(o,e)||w.some(([S,F,i])=>j(o-S,e-F)<l*(a+i)))return!1;w.push([o,e,a]);let me=re++;if(_)return B++,!0;let Q=a>.115,ne=a>.06,ce=Q?m?26:34:ne?m?12:22:m||a<.022?8:12,P=Q?m?7:11:ne?m?5:7:m||a<.022?3:5,J=Z(x),ie=oe(x),X=p.length/3,ee=!Q&&a>.05&&!u&&qe(b-r)<Je,R=a>.13&&!u||ee?new Array(N).fill(0):null,ge=(S,F,i,g)=>{let z=a*S,G=a*I*i,T=o+J*z-ie*G,O=e+ie*z+J*G,A=b-(u?.3:ee?.36:.24)*a+a*H*(F+C*S*.5);if(p.push(T,A,O),R){let q=Math.round((Math.atan2(O-e,T-o)/W+1)*N)%N;R[q]=Math.max(R[q],j(T-o,O-e))}k.push(a),h.push(E,g),c.push(A-($(T,O)??b))};if(v){let S=v[tt(a)][m?"p":"d"],F=S[(me*7+(me>>4))%S.length],{pos:i,nrm:g,edge:z,crack:G}=F;F.hi??=i.reduce((q,y,te)=>te%3===1?Math.max(q,y):q,-9);let T=H*F.hi;Q&&T>.62&&(H*=.62/T),H*F.hi>.45&&(C=Math.min(C,.08));let O=ne?F.soft??=ot(F):{pos:i,nrm:g},A=b-(u?.3:ee?.36:.24)*a;for(let q=0;q<z.length;q++){let y=q*3,te=1-Qe(r+.002,r+.03,A+a*H*(i[y+1]+C*i[y]*.5)),Se=g[y]+(O.nrm[y]-g[y])*te,we=g[y+1]+(O.nrm[y+1]-g[y+1])*te,Ae=g[y+2]+(O.nrm[y+2]-g[y+2])*te;ge(i[y]+(O.pos[y]-i[y])*te,i[y+1]+(O.pos[y+1]-i[y+1])*te,i[y+2]+(O.pos[y+2]-i[y+2])*te,z[q]*(1-.75*te));let de=Se/a-we*C*.5/a,ye=we/(a*H),he=Ae/(a*I),ve=j(de,ye,he)||1;d.push((J*de-ie*he)/ve,ye/ve,(ie*de+J*he)/ve),D.push(G[q]*(1-.85*te))}for(let q of F.index)s.push(X+q)}else{Te(U,ce,P,X,ge,s);for(let S=X;S<p.length/3;S++)d.push(0,1,0),D.push(0)}if(ee){let S=p.length/3,F=Math.atan2(e-K[1],o-K[0]);for(let i=0;i<N;i++)R[i]||(R[i]=(R[(i+N-1)%N]+R[(i+1)%N])/2||a*.8);for(let i=0;i<2;i++)for(let g=0;g<N;g++){let z=g/N*W,G=_e(0,-(Z(z)*.866+oe(z)*.5)),T=i?R[g]*(.62+.3*Math.min(1,2.5*G))+.42*a*G:R[g]*.5,O=Z(z-F),A=i&&O>0?_e(T,T+(R[g]*.92+.03-T)*Math.min(1,3*O)):T,q=o+Z(z)*A,y=e+oe(z)*A;p.push(q,($(q,y)??b)+.003,y),k.push(a),h.push(-3-.4*O,i),c.push(G),d.push(0,1,0),D.push(0)}for(let i=0;i<N;i++){let g=S+i,z=S+(i+1)%N;s.push(g,z,g+N,z,z+N,g+N)}}else if(R){let S=p.length/3,F=Math.atan2(e-K[1],o-K[0]);for(let i=0;i<N;i++)R[i]||(R[i]=(R[(i+N-1)%N]+R[(i+1)%N])/2||a*.8);for(let i=0;i<4;i++)for(let g=0;g<N;g++){let z=g/N*W,G=[-.6,0,.5,1][i],T=_e(0,-(Z(z)*.866+oe(z)*.5)),O=R[g]*(i?.96:.66)+_e(0,G)*(.022+.1*a+.42*a*T),A=o+Z(z)*O,q=e+oe(z)*O,y=$(A,q)??b;p.push(A,y+.0045,q),k.push(a),h.push(-1.5-.49*Z(z-F),G),c.push(T),d.push(0,1,0),D.push(0)}for(let i=0;i<3;i++)for(let g=0;g<N;g++){let z=S+i*N+g,G=S+i*N+(g+1)%N;s.push(z,G,z+N,G,G+N,z+N)}}return B++,Q&&se++,!0}let V=o=>{let e=Z(o),a=oe(o),x=12,l=12;for(;l<60;){let _=$(K[0]+e*l,K[1]+a*l);if(_===null||_<r)break;x=l,l+=.4}if(l>=60)return null;for(let _=0;_<9;_++){let u=(x+l)/2,b=$(K[0]+e*u,K[1]+a*u);b!==null&&b>=r?x=u:l=u}return[K[0]+e*x,K[1]+a*x]},fe=L?[-1,1].map(o=>Math.atan2(L.z+o*3.1-K[1],L.x+1.4-K[0])):[],Ce=o=>fe.slice(0,2).some(e=>qe(Math.atan2(oe(o-e),Z(o-e)))<.26);for(let o=0;o<Ue;o++){let e=(o+.5+.62*(t()-.5))/Ue*W;(!L||!Ce(e))&&fe.push(e)}for(let o of fe){let e=V(o),a=V(o+.015);if(!e||!a)continue;let x=j(a[0]-e[0],a[1]-e[1])||1,l=[(a[0]-e[0])/x,(a[1]-e[1])/x],_=[l[1],-l[0]],u=Math.atan2(l[1],l[0]),b=(E,U)=>[e[0]+l[0]*E+_[0]*U,e[1]+l[1]*E+_[1]*U],C=.135+.055*t(),I=t()<.5?-1:1,H=-.2+.2*t();if(Y(...b(0,H),C,u+.8*(t()-.5))){Y(...b(I*C*(1.34+.3*t()),H+.02+.16*t()),C*(.62+.22*t()),u+1.4*(t()-.5)),Y(...b(-I*C*(1.2+.4*t()),H+.12+.18*t()),C*(.4+.2*t()),t()*W),t()<.75&&Y(...b(I*C*(1.9+.8*t()),.1+.4*t()),C*(.38+.22*t()),t()*W),t()<.6&&Y(...b(-I*C*(2.6+1.6*t()),.28+.5*t()),C*(.45+.25*t()),t()*W);for(let E=0;E<4;E++){let U=(t()+t()+t()-1.5)*1.5;Y(...b(U,.02+.6*t()),.022+.042*t()*t()+.012*t(),t()*W,.9,m&&E%2>0)}}}let le=0;for(let[o,e,a]of w.filter(([,,x])=>x>.13))for(let x=0;x<et;x++){let l=t()*W,_=a*(.86+.75*t()),u=.009+.012*t(),b=o+Z(l)*_,C=e+oe(l)*_,I=t()*W,H=B,E=m&&x%2>0;Y(b,C,u,I,.3,E)&&(w.pop(),B=H,E||le++)}{let o=w.length?fe.map(e=>Math.atan2(oe(e),Z(e))).sort((e,a)=>e-a):[];o.forEach((e,a)=>{let x=o[a+1]??o[0]+W,l=V(e),_=V(x),u=V((e+x)/2);if(!l||!_||!u||j(l[0]-u[0],l[1]-u[1])+j(_[0]-u[0],_[1]-u[1])<11)return;let b=(U,me,Q,ne)=>{let ce=e+(x-e)*U,P=V(ce),J=V(ce+.015),ie=t()*W;if(!P||!J||Ce(ce))return!1;let X=j(J[0]-P[0],J[1]-P[1])||1;return Y(P[0]+(J[1]-P[1])/X*Q,P[1]-(J[0]-P[0])/X*Q,me,ie,ne)},C=.5+.12*(t()-.5),I=.078+.034*t(),H=-.16+.16*t(),E=I/j(l[0]-_[0],l[1]-_[1]);b(C,I,H,.72),b(C+1.5*E,I*(.52+.2*t()),H+.05,.72),b(C-1.3*E,I*(.34+.16*t()),H+.1+.1*t(),.72);for(let U of[.24])b(U+.08*(t()-.5),.04+.03*t(),-.18+.3*t(),1)})}let Me=(o,e)=>w.filter(([a,x])=>j(o-a,e-x)<4),Xe=(o,e)=>Me(o,e).length<13&&Me(o,e).every(([a,x])=>Me(a,x).length<14);for(let[o,e]of je){let a=Math.atan2(e-K[1],o-K[0]);for(let x=0;x<4;x++){let l=x%3?1:-1,_=l*(.75+1.7*t()*t()),u=V(a+_/20),b=.026+.03*t(),C=-.16+.46*t(),I=t()*W;if(u){let H=j(u[0]-K[0],u[1]-K[1]),E=u[0]+(u[0]-K[0])/H*C,U=u[1]+(u[1]-K[1])/H*C;Xe(E,U)&&Y(E,U,b,I,1.1,m&&x%2>0,!0)}}}for(let[o,e,a]of[[-1.93,-.1,.135],[-1.918,.06,.082],[-1.944,.17,.05]]){let x=V(o),l=t()*W;x&&Y(x[0]+Z(o)*e,x[1]+oe(o)*e,a,l)}let ze=0;if(v){let o=9311,e=()=>{o=o+1831565813|0;let l=Math.imul(o^o>>>15,1|o);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296},a=v.small[m?"p":"d"],x=v.grit[m?"p":"d"];for(let l of fe){let _=V(l),u=V(l+.015);if(!_||!u)continue;let b=j(u[0]-_[0],u[1]-_[1])||1,C=[(u[0]-_[0])/b,(u[1]-_[1])/b],I=[C[1],-C[0]],H=e()<.5?-1:1,E=-.16+.2*e(),U=H*(.75+.6*e()),me=[_[0]+I[0]*E+C[0]*U,_[1]+I[1]*E+C[1]*U],Q=[];for(let ne=0;ne<40&&Q.length<(m?7:10);ne++){let ce=Q.length<3,P=ce?.032+.018*e():.014+.012*e(),J=e()*W,ie=(ce?.1:.26)*Math.sqrt(e()),X=me[0]+Z(J)*ie*1.4,ee=me[1]+oe(J)*ie,R=$(X,ee);if(R===null||R>r+.035||R<r+.003||n(X,ee,P)||!We(X,ee)||Q.some(([A,q,y])=>j(X-A,ee-q)<.92*(P+y))||w.some(([A,q,y])=>j(X-A,ee-q)<P+y))continue;Q.push([X,ee,P]);let ge=ce?a:x,S=ge[(ze*5+3)%ge.length],F=e()*W,i=Z(F),g=oe(F),z=.6+.25*e(),G=.58+.24*e(),T=(ze*.414214+.63)%1,O=p.length/3;for(let A=0;A<S.edge.length;A++){let q=S.pos[A*3],y=S.pos[A*3+1],te=S.pos[A*3+2],Se=P*q,we=P*z*te,Ae=X+i*Se-g*we,de=ee+g*Se+i*we,ye=R-.34*P+P*G*y;p.push(Ae,ye,de),k.push(P),h.push(T,S.edge[A]),c.push(ye-($(Ae,de)??R));let he=S.nrm[A*3]/P,ve=S.nrm[A*3+1]/(P*G),Le=S.nrm[A*3+2]/(P*z),Pe=j(he,ve,Le)||1;d.push((i*he-g*Le)/Pe,ve/Pe,(g*he+i*Le)/Pe),D.push(S.crack[A])}for(let A of S.index)s.push(O+A);ze++}}}let ue=new Oe;for(let[o,e,a]of[["position",p,3],["girth",k,1],["worn",h,2],["foot",c,1],["crack",D,1]])ue.setAttribute(o,new Ee(e,a));if(ue.setIndex(s),ue.computeVertexNormals(),v){let o=ue.attributes.normal;for(let e=0;e<o.count;e++)h[e*2]>-.5&&o.setXYZ(e,d[e*3],d[e*3+1],d[e*3+2])}let ae=new De(ue,new He);return ae.name="shore_stones",ae.userData.stones=B,ae.userData.boulders=se,ae.userData.grit=le,ae.userData.lain=w,ae.userData.made=!!v,ae.userData.pebbles=ze,st(ae.material,r,!!v),ae}function ot({pos:f,index:r}){let n=f.length/3,m=new Map,L=new Int32Array(n);for(let c=0;c<n;c++){let s=`${Math.round(f[c*3]*2e3)},${Math.round(f[c*3+1]*2e3)},${Math.round(f[c*3+2]*2e3)}`;m.has(s)||m.set(s,c),L[c]=m.get(s)}let v=Array.from({length:n},()=>new Set),M=new Map,t=new Uint8Array(n);for(let c=0;c<r.length;c+=3)for(let s=0;s<3;s++){let w=L[r[c+s]],d=L[r[c+(s+1)%3]];if(w!==d){v[w].add(d),v[d].add(w);let D=Math.min(w,d)*n+Math.max(w,d);M.set(D,(M.get(D)??0)+1)}}for(let[c,s]of M)s===1&&(t[Math.floor(c/n)]=1,t[c%n]=1);let p=Float64Array.from(f);for(let c=0;c<16;c++){let s=c%2?-.53:.5,w=Float64Array.from(p);for(let d=0;d<n;d++){if(L[d]!==d||!v[d].size||t[d])continue;let D=0,$=0,B=0;for(let re of v[d])D+=p[re*3],$+=p[re*3+1],B+=p[re*3+2];let se=v[d].size;w[d*3]+=s*(D/se-p[d*3]),w[d*3+1]+=s*($/se-p[d*3+1]),w[d*3+2]+=s*(B/se-p[d*3+2])}p=w}let k=new Float32Array(n*3),h=new Float32Array(n*3);for(let c=0;c<n;c++)for(let s=0;s<3;s++)k[c*3+s]=p[L[c]*3+s];for(let c=0;c<r.length;c+=3){let[s,w,d]=[r[c],r[c+1],r[c+2]].map(le=>L[le]*3),D=p[w]-p[s],$=p[w+1]-p[s+1],B=p[w+2]-p[s+2],se=p[d]-p[s],re=p[d+1]-p[s+1],Y=p[d+2]-p[s+2],V=$*Y-B*re,fe=B*se-D*Y,Ce=D*re-$*se;for(let le of[s,w,d])h[le]+=V,h[le+1]+=fe,h[le+2]+=Ce}for(let c=0;c<n;c++){let s=L[c]*3,w=j(h[s],h[s+1],h[s+2])||1;h[c*3]=h[s]/w,h[c*3+1]=h[s+1]/w,h[c*3+2]=h[s+2]/w}return{pos:k,nrm:h}}function st(f,r,n=!1){f.customProgramCacheKey=()=>"crag-dark"+(n?"-made":""),f.onBeforeCompile=m=>{m.vertexShader=`attribute float girth, foot, crack; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal; vCrack = crack;
      { float away = distance(position, cameraPosition), last = mix(${(xe.far/xe.last).toFixed(2)}, ${(xe.far/xe.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${xe.near}., ${xe.far}., away * max(1. / girth, last)); }`),m.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+(n?`#define CRAG_SHORE
`:"")+Ie+$e+(n?Be:"")+m.fragmentShader.replace("#include <color_fragment>",`
      if (vCrag.x < -2.5) diffuseColor.rgb = cragContact(vCragAt, vCrag.z, vCrag.w, (-3. - vCrag.x) / .4); else if (vCrag.x < -.5) diffuseColor.rgb = cragHollow(vCragAt, vCrag.z, vCrag.w, (-1.5 - vCrag.x) / .49, vCragAt.y - .0045 - (${r.toFixed(4)})); else
      { diffuseColor.rgb = ${n?"shorePaint":"cragPaint"}(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), ${n?".12":"mix(.62, .92, smoothstep(.05, .10, vCrag.y))"})), vCrag.xyz, vCragAt.y - (${r.toFixed(4)}), vCrag.w${n?", vCrack":""});
      ${n?`
        float cpx = fwidth(vCrack) + .02;
        #ifdef CRAG_WALK

        diffuseColor.rgb = mix(diffuseColor.rgb * mix(1., .62, smoothstep(.50 - cpx, .50 + cpx, vCrack)), vec3(.600, .545, .460), .85 * smoothstep(.70 - cpx, .70 + cpx, vCrack));
        #else
        diffuseColor.rgb *= mix(vec3(1.), vec3(.42, .38, .46), smoothstep(.62 - cpx, .62 + cpx, vCrack)) * mix(1., 1.07, smoothstep(.30, .42, vCrack) * (1. - smoothstep(.48, .62, vCrack)));
        #endif

        diffuseColor.rgb *= mix(vec3(.74, .72, .70), vec3(1.), smoothstep(.012, .034, vCrag.y)) * mix(vec3(.88, .87, .86), vec3(1.), smoothstep(.034, .065, vCrag.y));`:""} }`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb *= mix(vec3(.40, .40, .49), vec3(1.), sceneVisibility);`)}}export{Ke as a,Te as b,tt as c,ht as d,ot as e,st as f};
