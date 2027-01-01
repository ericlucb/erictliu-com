import{f as me}from"./chunk-JYFGJOOW.js";import{f as Ge,h as De,i as Te}from"./chunk-LLQYM3Q5.js";import{Ca as Ee,Ga as Ie,Ha as Oe,Ia as Fe}from"./chunk-JSTL4IB7.js";var Ke=`
float wsHash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wsNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); vec2 e = vec2(0., 1.);
  return mix(mix(mix(wsHash(i), wsHash(i + e.yxx), u.x), mix(wsHash(i + e.xyx), wsHash(i + e.yyx), u.x), u.y), mix(mix(wsHash(i + e.xxy), wsHash(i + e.yxy), u.x), mix(wsHash(i + e.xyy), wsHash(i + 1.), u.x), u.y), u.z); }
`;var{sin:we,cos:Se,PI:Le,max:Ue,sqrt:Je}=Math,ye=2*Le;function Be(l){let i=[],n=l()*ye,f=(v,S,e)=>{let h=Je(1-S*S);i.push([h*Se(v),S,h*we(v),e])};f(n,.9+.08*l(),.68+.13*l());let L=6+Math.floor(l()*1.99);for(let v=0;v<L;v++)f(n+(v+.7*(l()-.5))/L*ye,-.02+.32*l(),.8+.18*l());for(let v=0;v<4;v++)f(n+.6+(v+.8*(l()-.5))/4*ye,.48+.24*l(),.77+.11*l());for(let v=0;v<2;v++)f(l()*ye,.05+.8*l(),.9+.06*l());return i}function eo(l,i,n,f,L=15){let v=0,S=0,e=0;for(let[h,b,p,c]of l){let t=Ue(0,(h*i+b*n+p*f)/c);v+=t**L,t>S?(e=S,S=t):t>e&&(e=t)}return[v**(-1/L),Ue(0,1-(S-e)/S/.1)]}var $e=-.06;function We(l,i,n,f,L,v){let S=(b,p,c)=>{let t=Se(p)*Se(b),g=we(p),d=Se(p)*we(b),[H,A]=eo(l,t,g,d),I=1+.012*we(9*t+5*g+l[0][3]*40)*we(7*d-8*g+l[1][3]*50);L(t*H*I,g*H*I,d*H*I,A,c)};for(let b=0;b<n;b++)for(let p=0;p<i;p++)S((p+b%2*.5)/i*ye,$e+(Le/2-$e)*b/n,b);S(0,Le/2,n);for(let b=0;b+1<n;b++)for(let p=0;p<i;p++){let c=(p+1)%i,t=f+b*i;b%2?v.push(t+p,t+i+p,t+i+c,t+p,t+i+c,t+c):v.push(t+p,t+i+p,t+c,t+c,t+i+p,t+i+c)}let e=f+(n-1)*i,h=f+n*i;for(let b=0;b<i;b++)v.push(e+b,h,e+(b+1)%i)}var je=`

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
`;var Xe=`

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
`;var{sin:se,cos:Y,PI:oo,hypot:W,abs:ze,max:be}=Math,X=2*oo,to=(l,i,n)=>{let f=Math.min(1,be(0,(n-l)/(i-l)));return f*f*(3-2*f)},$=[10,-1],de={near:620,far:1e3,last:88,big:96},Ve=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],so=.008,Ze=9,ao=8,M=28,He=[[23.886,19.629,.046,.6],[23.818,19.572,.038,2.2]];function Ye(l,i){if(Ve.some(([L,v,S])=>W(l-L,i-v)<S))return 0;let n=l-me.centre[0],f=i-me.centre[1];return ze(n*me.axis[0]+f*me.axis[1])<3.4&&ze(f*me.axis[0]-n*me.axis[1])<.95?0:1}var co=l=>l>.115?"great":l>.06?"lesser":l>=.022?"small":"grit";function yo(l,i,n=()=>!1,f=!1,L=null,v=null){return io(ro(l,i,n,f,L,v),i)}function ro(l,i,n=()=>!1,f=!1,L=null,v=null){let S=7610,e=()=>{S=S+1831565813|0;let s=Math.imul(S^S>>>15,1|S);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296},h=[],b=[],p=[],c=[],t=[],g=[],d=[],H=[],A=(s,o)=>{let a=l(s,o);return a??null},I=0,T=0,ce=0,ve=0,_e=He.every(([s,o])=>{let a=A(s,o);return a!==null&&a>i-.03&&a<i+.15});function V(s,o,a,x,m=.72,k=!1,u=!1){let _=A(s,o),C=e()*.3,K=.62+.28*e(),O=.56+.34*e(),F=(I*.618034+.21)%1,j=Be(e);if(_e&&!u&&a<.06&&ve<2&&He.some(([N,G])=>W(s-N,o-G)<6)&&++ve||_===null||_<i-.34||_>i+.3||n(s,o,a)||!u&&!Ye(s,o)||g.some(([N,G,r])=>W(s-N,o-G)<m*(a+r)))return!1;g.push([s,o,a]);let ne=ce++;if(k)return I++,!0;let J=a>.115,le=a>.06,re=J?f?26:34:le?f?12:22:f||a<.022?8:12,P=J?f?7:11:le?f?5:7:f||a<.022?3:5,ee=Y(x),ie=se(x),Z=h.length/3,oe=!J&&a>.05&&!u&&ze(_-i)<so,E=a>.13&&!u||oe?new Array(M).fill(0):null,xe=(N,G,r,w)=>{let z=a*N,U=a*K*r,B=s+ee*z-ie*U,D=o+ie*z+ee*U,q=_-(u?.3:oe?.36:.24)*a+a*O*(G+C*N*.5);if(h.push(B,q,D),E){let R=Math.round((Math.atan2(D-o,B-s)/X+1)*M)%M;E[R]=Math.max(E[R],W(B-s,D-o))}b.push(a),p.push(F,w),c.push(q-(A(B,D)??_))};if(v){let N=v[co(a)][f?"p":"d"],G=N[(ne*7+(ne>>4))%N.length],{pos:r,nrm:w,edge:z,crack:U}=G;G.hi??=r.reduce((R,y,te)=>te%3===1?Math.max(R,y):R,-9);let B=O*G.hi;J&&B>.62&&(O*=.62/B),O*G.hi>.45&&(C=Math.min(C,.08));let D=le?G.soft??=lo(G):{pos:r,nrm:w},q=_-(u?.3:oe?.36:.24)*a;for(let R=0;R<z.length;R++){let y=R*3,te=1-to(i+.002,i+.03,q+a*O*(r[y+1]+C*r[y]*.5)),Ce=w[y]+(D.nrm[y]-w[y])*te,ue=w[y+1]+(D.nrm[y+1]-w[y+1])*te,Ne=w[y+2]+(D.nrm[y+2]-w[y+2])*te;xe(r[y]+(D.pos[y]-r[y])*te,r[y+1]+(D.pos[y+1]-r[y+1])*te,r[y+2]+(D.pos[y+2]-r[y+2])*te,z[R]*(1-.75*te));let he=Ce/a-ue*C*.5/a,ge=ue/(a*O),fe=Ne/(a*K),pe=W(he,ge,fe)||1;d.push((ee*he-ie*fe)/pe,ge/pe,(ie*he+ee*fe)/pe),H.push(U[R]*(1-.85*te))}for(let R of G.index)t.push(Z+R)}else{We(j,re,P,Z,xe,t);for(let N=Z;N<h.length/3;N++)d.push(0,1,0),H.push(0)}if(oe){let N=h.length/3,G=Math.atan2(o-$[1],s-$[0]);for(let r=0;r<M;r++)E[r]||(E[r]=(E[(r+M-1)%M]+E[(r+1)%M])/2||a*.8);for(let r=0;r<2;r++)for(let w=0;w<M;w++){let z=w/M*X,U=be(0,-(Y(z)*.866+se(z)*.5)),B=r?E[w]*(.62+.3*Math.min(1,2.5*U))+.42*a*U:E[w]*.5,D=Y(z-G),q=r&&D>0?be(B,B+(E[w]*.92+.03-B)*Math.min(1,3*D)):B,R=s+Y(z)*q,y=o+se(z)*q;h.push(R,(A(R,y)??_)+.003,y),b.push(a),p.push(-3-.4*D,r),c.push(U),d.push(0,1,0),H.push(0)}for(let r=0;r<M;r++){let w=N+r,z=N+(r+1)%M;t.push(w,z,w+M,z,z+M,w+M)}}else if(E){let N=h.length/3,G=Math.atan2(o-$[1],s-$[0]);for(let r=0;r<M;r++)E[r]||(E[r]=(E[(r+M-1)%M]+E[(r+1)%M])/2||a*.8);for(let r=0;r<4;r++)for(let w=0;w<M;w++){let z=w/M*X,U=[-.6,0,.5,1][r],B=be(0,-(Y(z)*.866+se(z)*.5)),D=E[w]*(r?.96:.66)+be(0,U)*(.022+.1*a+.42*a*B),q=s+Y(z)*D,R=o+se(z)*D,y=A(q,R)??_;h.push(q,y+.0045,R),b.push(a),p.push(-1.5-.49*Y(z-G),U),c.push(B),d.push(0,1,0),H.push(0)}for(let r=0;r<3;r++)for(let w=0;w<M;w++){let z=N+r*M+w,U=N+r*M+(w+1)%M;t.push(z,U,z+M,U,U+M,z+M)}}return I++,J&&T++,!0}let Q=s=>{let o=Y(s),a=se(s),x=12,m=12;for(;m<60;){let k=A($[0]+o*m,$[1]+a*m);if(k===null||k<i)break;x=m,m+=.4}if(m>=60)return null;for(let k=0;k<9;k++){let u=(x+m)/2,_=A($[0]+o*u,$[1]+a*u);_!==null&&_>=i?x=u:m=u}return[$[0]+o*x,$[1]+a*x]},ae=L?[-1,1].map(s=>Math.atan2(L.z+s*3.1-$[1],L.x+1.4-$[0])):[],Re=s=>ae.slice(0,2).some(o=>ze(Math.atan2(se(s-o),Y(s-o)))<.26);for(let s=0;s<Ze;s++){let o=(s+.5+.62*(e()-.5))/Ze*X;(!L||!Re(o))&&ae.push(o)}for(let s of ae){let o=Q(s),a=Q(s+.015);if(!o||!a)continue;let x=W(a[0]-o[0],a[1]-o[1])||1,m=[(a[0]-o[0])/x,(a[1]-o[1])/x],k=[m[1],-m[0]],u=Math.atan2(m[1],m[0]),_=(F,j)=>[o[0]+m[0]*F+k[0]*j,o[1]+m[1]*F+k[1]*j],C=.135+.055*e(),K=e()<.5?-1:1,O=-.2+.2*e();if(V(..._(0,O),C,u+.8*(e()-.5))){V(..._(K*C*(1.34+.3*e()),O+.02+.16*e()),C*(.62+.22*e()),u+1.4*(e()-.5)),V(..._(-K*C*(1.2+.4*e()),O+.12+.18*e()),C*(.4+.2*e()),e()*X),e()<.75&&V(..._(K*C*(1.9+.8*e()),.1+.4*e()),C*(.38+.22*e()),e()*X),e()<.6&&V(..._(-K*C*(2.6+1.6*e()),.28+.5*e()),C*(.45+.25*e()),e()*X);for(let F=0;F<4;F++){let j=(e()+e()+e()-1.5)*1.5;V(..._(j,.02+.6*e()),.022+.042*e()*e()+.012*e(),e()*X,.9,f&&F%2>0)}}}let Pe=0;for(let[s,o,a]of g.filter(([,,x])=>x>.13))for(let x=0;x<ao;x++){let m=e()*X,k=a*(.86+.75*e()),u=.009+.012*e(),_=s+Y(m)*k,C=o+se(m)*k,K=e()*X,O=I,F=f&&x%2>0;V(_,C,u,K,.3,F)&&(g.pop(),I=O,F||Pe++)}{let s=g.length?ae.map(o=>Math.atan2(se(o),Y(o))).sort((o,a)=>o-a):[];s.forEach((o,a)=>{let x=s[a+1]??s[0]+X,m=Q(o),k=Q(x),u=Q((o+x)/2);if(!m||!k||!u||W(m[0]-u[0],m[1]-u[1])+W(k[0]-u[0],k[1]-u[1])<11)return;let _=(j,ne,J,le)=>{let re=o+(x-o)*j,P=Q(re),ee=Q(re+.015),ie=e()*X;if(!P||!ee||Re(re))return!1;let Z=W(ee[0]-P[0],ee[1]-P[1])||1;return V(P[0]+(ee[1]-P[1])/Z*J,P[1]-(ee[0]-P[0])/Z*J,ne,ie,le)},C=.5+.12*(e()-.5),K=.078+.034*e(),O=-.16+.16*e(),F=K/W(m[0]-k[0],m[1]-k[1]);_(C,K,O,.72),_(C+1.5*F,K*(.52+.2*e()),O+.05,.72),_(C-1.3*F,K*(.34+.16*e()),O+.1+.1*e(),.72);for(let j of[.24])_(j+.08*(e()-.5),.04+.03*e(),-.18+.3*e(),1)})}let Ae=(s,o)=>g.filter(([a,x])=>W(s-a,o-x)<4),Qe=(s,o)=>Ae(s,o).length<13&&Ae(s,o).every(([a,x])=>Ae(a,x).length<14);for(let[s,o]of Ve){let a=Math.atan2(o-$[1],s-$[0]);for(let x=0;x<4;x++){let m=x%3?1:-1,k=m*(.75+1.7*e()*e()),u=Q(a+k/20),_=.026+.03*e(),C=-.16+.46*e(),K=e()*X;if(u){let O=W(u[0]-$[0],u[1]-$[1]),F=u[0]+(u[0]-$[0])/O*C,j=u[1]+(u[1]-$[1])/O*C;Qe(F,j)&&V(F,j,_,K,1.1,f&&x%2>0,!0)}}}for(let[s,o,a]of[[-1.93,-.1,.135],[-1.918,.06,.082],[-1.944,.17,.05]]){let x=Q(s),m=e()*X;x&&V(x[0]+Y(s)*o,x[1]+se(s)*o,a,m)}let ke=0;if(v){let s=9311,o=()=>{s=s+1831565813|0;let m=Math.imul(s^s>>>15,1|s);return m=m+Math.imul(m^m>>>7,61|m)^m,((m^m>>>14)>>>0)/4294967296},a=v.small[f?"p":"d"],x=v.grit[f?"p":"d"];for(let m of ae){let k=Q(m),u=Q(m+.015);if(!k||!u)continue;let _=W(u[0]-k[0],u[1]-k[1])||1,C=[(u[0]-k[0])/_,(u[1]-k[1])/_],K=[C[1],-C[0]],O=o()<.5?-1:1,F=-.16+.2*o(),j=O*(.75+.6*o()),ne=[k[0]+K[0]*F+C[0]*j,k[1]+K[1]*F+C[1]*j],J=[];for(let le=0;le<40&&J.length<(f?7:10);le++){let re=J.length<3,P=re?.032+.018*o():.014+.012*o(),ee=o()*X,ie=(re?.1:.26)*Math.sqrt(o()),Z=ne[0]+Y(ee)*ie*1.4,oe=ne[1]+se(ee)*ie,E=A(Z,oe);if(E===null||E>i+.035||E<i+.003||n(Z,oe,P)||!Ye(Z,oe)||J.some(([q,R,y])=>W(Z-q,oe-R)<.92*(P+y))||g.some(([q,R,y])=>W(Z-q,oe-R)<P+y))continue;J.push([Z,oe,P]);let xe=re?a:x,N=xe[(ke*5+3)%xe.length],G=o()*X,r=Y(G),w=se(G),z=.6+.25*o(),U=.58+.24*o(),B=(ke*.414214+.63)%1,D=h.length/3;for(let q=0;q<N.edge.length;q++){let R=N.pos[q*3],y=N.pos[q*3+1],te=N.pos[q*3+2],Ce=P*R,ue=P*z*te,Ne=Z+r*Ce-w*ue,he=oe+w*Ce+r*ue,ge=E-.34*P+P*U*y;h.push(Ne,ge,he),b.push(P),p.push(B,N.edge[q]),c.push(ge-(A(Ne,he)??E));let fe=N.nrm[q*3]/P,pe=N.nrm[q*3+1]/(P*U),qe=N.nrm[q*3+2]/(P*z),Me=W(fe,pe,qe)||1;d.push((r*fe-w*qe)/Me,pe/Me,(w*fe+r*qe)/Me),H.push(N.crack[q])}for(let q of N.index)t.push(D+q);ke++}}}if(_e)for(let[s,o,a,x]of He)V(s,o,a,x,.5,!1,!0);return{pos:h,girth:b,worn:p,foot:c,crack:H,index:t,nrm:d,stones:I,boulders:T,grit:Pe,lain:g,pebbles:ke,made:!!v}}function io({pos:l,girth:i,worn:n,foot:f,crack:L,index:v,nrm:S,stones:e,boulders:h,grit:b,lain:p,pebbles:c,made:t},g){let d=t,H=new Oe;for(let[I,T,ce]of[["position",l,3],["girth",i,1],["worn",n,2],["foot",f,1],["crack",L,1]])H.setAttribute(I,new Ie(T,ce));if(H.setIndex(v),H.computeVertexNormals(),d){let I=H.attributes.normal;for(let T=0;T<I.count;T++)n[T*2]>-.5&&I.setXYZ(T,S[T*3],S[T*3+1],S[T*3+2])}let A=new Fe(H,new Ee);return A.name="shore_stones",A.userData.stones=e,A.userData.boulders=h,A.userData.grit=b,A.userData.lain=p,A.userData.made=!!d,A.userData.pebbles=c,no(A.material,g,!!d),A}function lo({pos:l,index:i}){let n=l.length/3,f=new Map,L=new Int32Array(n);for(let c=0;c<n;c++){let t=`${Math.round(l[c*3]*2e3)},${Math.round(l[c*3+1]*2e3)},${Math.round(l[c*3+2]*2e3)}`;f.has(t)||f.set(t,c),L[c]=f.get(t)}let v=Array.from({length:n},()=>new Set),S=new Map,e=new Uint8Array(n);for(let c=0;c<i.length;c+=3)for(let t=0;t<3;t++){let g=L[i[c+t]],d=L[i[c+(t+1)%3]];if(g!==d){v[g].add(d),v[d].add(g);let H=Math.min(g,d)*n+Math.max(g,d);S.set(H,(S.get(H)??0)+1)}}for(let[c,t]of S)t===1&&(e[Math.floor(c/n)]=1,e[c%n]=1);let h=Float64Array.from(l);for(let c=0;c<16;c++){let t=c%2?-.53:.5,g=Float64Array.from(h);for(let d=0;d<n;d++){if(L[d]!==d||!v[d].size||e[d])continue;let H=0,A=0,I=0;for(let ce of v[d])H+=h[ce*3],A+=h[ce*3+1],I+=h[ce*3+2];let T=v[d].size;g[d*3]+=t*(H/T-h[d*3]),g[d*3+1]+=t*(A/T-h[d*3+1]),g[d*3+2]+=t*(I/T-h[d*3+2])}h=g}let b=new Float32Array(n*3),p=new Float32Array(n*3);for(let c=0;c<n;c++)for(let t=0;t<3;t++)b[c*3+t]=h[L[c]*3+t];for(let c=0;c<i.length;c+=3){let[t,g,d]=[i[c],i[c+1],i[c+2]].map(ae=>L[ae]*3),H=h[g]-h[t],A=h[g+1]-h[t+1],I=h[g+2]-h[t+2],T=h[d]-h[t],ce=h[d+1]-h[t+1],ve=h[d+2]-h[t+2],_e=A*ve-I*ce,V=I*T-H*ve,Q=H*ce-A*T;for(let ae of[t,g,d])p[ae]+=_e,p[ae+1]+=V,p[ae+2]+=Q}for(let c=0;c<n;c++){let t=L[c]*3,g=W(p[t],p[t+1],p[t+2])||1;p[c*3]=p[t]/g,p[c*3+1]=p[t+1]/g,p[c*3+2]=p[t+2]/g}return{pos:b,nrm:p}}function no(l,i,n=!1){l.customProgramCacheKey=()=>"crag-dark"+(n?"-made":""),l.onBeforeCompile=f=>{f.uniforms.uCragHour=Ge,f.uniforms.uCragGold=De,f.vertexShader=`attribute float girth, foot, crack; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal; vCrack = crack;
      { float away = distance(position, cameraPosition), last = mix(${(de.far/de.last).toFixed(2)}, ${(de.far/de.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${de.near}., ${de.far}., away * max(1. / girth, last)); }`),f.fragmentShader=`uniform float uCragHour, uCragGold;
`+Te+`
varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+(n?`#define CRAG_SHORE
`:"")+Ke+je+(n?Xe:"")+f.fragmentShader.replace("#include <color_fragment>",`
      if (vCrag.x < -2.5) diffuseColor.rgb = cragContact(vCragAt, vCrag.z, vCrag.w, (-3. - vCrag.x) / .4); else if (vCrag.x < -.5) diffuseColor.rgb = cragHollow(vCragAt, vCrag.z, vCrag.w, (-1.5 - vCrag.x) / .49, vCragAt.y - .0045 - (${i.toFixed(4)})); else
      { diffuseColor.rgb = ${n?"shorePaint":"cragPaint"}(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), ${n?".12":"mix(.62, .92, smoothstep(.05, .10, vCrag.y))"})), vCrag.xyz, vCragAt.y - (${i.toFixed(4)}), vCrag.w${n?", vCrack":""});
      ${n?`
        float cpx = fwidth(vCrack) + .02;
        #ifdef CRAG_WALK

        diffuseColor.rgb = mix(diffuseColor.rgb * mix(1., .62, smoothstep(.50 - cpx, .50 + cpx, vCrack)), vec3(.600, .545, .460), .85 * smoothstep(.70 - cpx, .70 + cpx, vCrack));
        #else
        diffuseColor.rgb *= mix(vec3(1.), vec3(.42, .38, .46), smoothstep(.62 - cpx, .62 + cpx, vCrack)) * mix(1., 1.07, smoothstep(.30, .42, vCrack) * (1. - smoothstep(.48, .62, vCrack)));
        #endif

        diffuseColor.rgb *= mix(vec3(.74, .72, .70), vec3(1.), smoothstep(.012, .034, vCrag.y)) * mix(vec3(.88, .87, .86), vec3(1.), smoothstep(.034, .065, vCrag.y));`:""} }`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb *= mix(vec3(.40, .40, .49), vec3(1.), sceneVisibility);
 gl_FragColor.rgb *= mix(vec3(1.), vec3(.60, .58, .55), fullNight(uCragHour));
 if (vCrag.x < -.5) gl_FragColor.rgb = max(gl_FragColor.rgb, vec3(.135, .092, .102) * uCragGold);`)}}var bo=l=>({...l,index:Array.from(l.index)});export{Be as a,We as b,$ as c,co as d,yo as e,io as f,lo as g,no as h,bo as i};
