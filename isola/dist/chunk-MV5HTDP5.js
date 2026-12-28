import{Ba as $0,Ca as B0,Da as M0,g as T0,oa as k0,xa as C0}from"./chunk-HVZF5DDO.js";var N0=[[2,.55,-1.98,3.355,.35,.535],[2,.55,-1.92,1.185,.35,.485],[2,.55,2.23,3.455,.35,.535],[2,.55,5.84,1.14,.35,.49],[2,.55,5.85,3.42,.35,.53],[2,-7.59,-1.63,3.45,.48,.6],[2,-7.59,4.665,1.45,.935,.48],[2,-7.59,4.67,3.45,.48,.6],[0,7.72,-3.52,5.57,.38,.55]],h0=t=>t.toFixed(3),xe=`
float sheenSpan(float x, float half_, float soft) { return smoothstep(-soft, soft, x + half_) - smoothstep(-soft, soft, x - half_); }



float sheenOpen(vec3 p, vec3 r, float rough) {
  float up = (2.78 - p.y) / (r.y + .00001), soft = .05 + max(up, 0.) * rough * .45; return up > 0. ? smoothstep(.9 - soft, .9 + soft, p.x + r.x * up) : 1.;
}
vec3 floorSheen(vec3 p, vec3 eye, vec2 tilt, float rough) {
  vec3 look = p - eye; float far_ = length(look); look /= max(far_, .001);
  vec3 r = normalize(vec3(look.x + tilt.x, abs(look.y), look.z + tilt.y));
  float face = clamp(abs(look.y), 0., 1.), turned = .035 + .72 * pow(1. - face, 5.);
  float got = 0., t, flat_ = 1. / max(length(r.xz), .001); vec2 h, soft;
  ${N0.map(([t,n,f,O,T,q])=>`
  t = (${h0(n)} - p.${t?"z":"x"}) / (r.${t?"z":"x"} + ${n>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${t?"x":"z"} + r.${t?"x":"z"} * t, p.y + r.y * t); soft = vec2(.05) + t * rough * vec2(.22, .55);
    got += smoothstep(.16, .56, abs(r.${t?"z":"x"}) * flat_) * sheenSpan(h.x - ${h0(f)}, ${h0(T)}, soft.x) * sheenSpan(h.y - ${h0(O)}, ${h0(q)}, soft.y)${O>2.78?" * sheenOpen(p, r, rough)":""}; }`).join("")}
  return vec3(.84, .93, 1.) * (got * turned);
}
`;var K0=[{y:.537,x:[-3.16,-.74],z:[-6.7,-3.9],rim:.14,kind:"stripe"},{y:.537,x:[4.5,7.2],z:[-2.5,-.34],rim:.16,kind:"kilim"},{y:2.817,x:[-3.4,-1.32],z:[-5.92,-3.3],rim:.036,kind:"rush"},{y:2.817,x:[-2.36,-.26],z:[-7.32,-6],rim:.1,kind:"blanket"},{y:2.817,x:[-2.3,-.4],z:[-2.75,-1.62],rim:.1,kind:"pile"}],R0=["kilim","stripe","pile","rush","blanket"],x0=[[.205,.05,.032],[.026,.034,.062],[.47,.375,.245],[.33,.15,.042],[.1,.024,.02]],e0={oat:[.42,.345,.235],moss:[.176,.2,.122],blue:[.17,.205,.222],ivory:[.52,.44,.305],heather:[.285,.24,.165],rush:[.42,.362,.215],bound:[.085,.11,.07],slate:[.105,.148,.178]},S0=[[.17,.47,"moss"],[.58,.73,"blue"],[.84,1.14,"moss"]],M=t=>t.toFixed(3),W=t=>`vec3(${t.map(M).join(", ")})`,ue=`
float rugHash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float rugCell(vec2 i) { vec3 q = fract(vec3(i.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float rugNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(rugCell(i), rugCell(i + vec2(1., 0.)), u.x), mix(rugCell(i + vec2(0., 1.)), rugCell(i + 1.), u.x), u.y); }

float rugThread = 1.;

vec3 rugWool(vec3 p, float foot, vec3 plain) {
  vec4 at = vec4(0.); float rim = 0., kind = 0.;
  ${K0.map(({y:t,x:n,z:f,rim:O,kind:T})=>`if (abs(p.y - ${M(t)}) < .020 && p.x > ${M(n[0]-.003)} && p.x < ${M(n[1]+.003)} && p.z > ${M(f[0]-.003)} && p.z < ${M(f[1]+.003)}) {
    at = vec4(${M((n[0]+n[1])/2)}, ${M((f[0]+f[1])/2)}, ${M((n[1]-n[0])/2)}, ${M((f[1]-f[0])/2)}); rim = ${M(O)}; kind = ${M(R0.indexOf(T))}; }`).join(`
  else `)}
  if (rim == 0.) return plain;
  const vec3 field = ${W(x0[0])}, dark = ${W(x0[1])}, pale = ${W(x0[2])}, warm = ${W(x0[3])}, deep = ${W(x0[4])};
  vec2 q = p.xz - at.xy, half_ = at.zw;
  if (half_.x > half_.y) { q = q.yx; half_ = half_.yx; }

  q += (kind > 1.5 ? .0012 : .0035) * vec2(sin(q.y * 9. + at.x) + .5 * sin(q.y * 31.), sin(q.x * 8. + at.y) + .5 * sin(q.x * 27.));
  vec2 a = half_ - abs(q); a = max(a, 0.); float d = min(a.x, a.y), w = max(foot * .8, .0012), near = 1. - smoothstep(.0016, .0060, foot);
  vec3 c = field;

  float row = q.y / .061, k = floor(row); float drift = mix(rugHash(k + at.x), rugHash(k + 1. + at.x), smoothstep(.2, .8, row - k)) - .5;
  if (kind > 1.5 && kind < 2.5) {
    rugThread = 0.; float lean = rugNoise(q * vec2(3.1, 2.3) + 4.), tuft = rugCell(floor(q / .011 + .8 * rugNoise(q * 60.))) - .5, lock_ = rugNoise(q * vec2(46., 30.)) - .5, waver = .010 * (rugNoise(q * 24.) - .5);
    c = mix(${W(e0.ivory)}, ${W(e0.heather)}, .80 * smoothstep(.017 + w, .010, abs(d - .135 + waver)));
    c *= (.90 + .20 * smoothstep(.30, .70, lean)) * (1. + .24 * lock_ * near + .24 * tuft * (1. - smoothstep(.0020, .0050, foot))) * mix(.62, 1., smoothstep(0., .022, d));
    return c; }
  if (kind > 2.5 && kind < 3.5) {
    rugThread = .15; float stalk = q.y / .0075, i = floor(stalk), tone = rugHash(i + 3.) - .5, warp_ = abs(fract(q.x / .021) - .5) * 2.;
    c = ${W(e0.rush)} * mix(vec3(1.), vec3(.88, .97, .80), smoothstep(.35, .75, rugNoise(q * vec2(.9, 2.6) + 7.)));
    c *= 1. + near * (.13 * tone - .10 * smoothstep(.55, 1., abs(fract(stalk) - .5) * 2.) - .07 * smoothstep(.80, 1., warp_)) + .05 * drift;
    c = mix(${W(e0.bound)} * (.94 + .12 * rugNoise(q * 90.)), c, smoothstep(rim - w, rim + w, a.x)); c *= mix(.72, 1., smoothstep(.0, .008, abs(a.x - rim) + .002)) * mix(.70, 1., smoothstep(0., .010, a.y));
    return c; }
  if (kind > .5) {
    if (kind < 1.5) {
      float s = abs(q.y); c = ${W(e0.oat)};
      ${S0.map(([t,n,f])=>`c = mix(c, ${W(e0[f])}, smoothstep(${M(t)} - w, ${M(t)} + w, s) * (1. - smoothstep(${M(n)} - w, ${M(n)} + w, s)));`).join(`
      `)} }
    else {
      c = ${W(e0.slate)}; float line = max((1. - smoothstep(.0085 - w * .5, .0085 + w * .5, abs(a.y - .150))) * min(1., .016 / w), (1. - smoothstep(.0045 - w * .5, .0045 + w * .5, abs(a.y - .182))) * min(1., .009 / w)); c = mix(c, ${W(e0.oat)}, .85 * line); }
    c *= 1. + .10 * (rugNoise(q * vec2(5., 60.)) - .5) + .10 * near * (rugNoise(q * vec2(40., 420.)) - .5);
    c *= mix(.80, 1., smoothstep(0., .012, a.x)); }
  else if (d > rim) {
    vec2 room = 2. * (half_ - rim), n = max(floor(room / vec2(.400, .480) + .5), 1.), s = room / n, u = (q + half_ - rim) / s, i = floor(u);
    vec2 l = abs(u - i - .5) * s, reach = s * .46; float st = reach.x / 7.;
    float across = mix((floor(l.x / st) + .5) * st, l.x, smoothstep(.15, .5, foot / st)), m = l.y / reach.y + across / reach.x, e = w / reach.y;
    bool odd = mod(i.x + i.y, 2.) > .5;

    c = mix(mix(field, pale, .72), c, smoothstep(.80 - e, .80 + e, m));
    c = mix(mix(field, odd ? dark : warm, .62), c, smoothstep(.66 - e, .66 + e, m));
    c = mix(mix(field, pale, .72), c, smoothstep(.17 - e, .17 + e, m));
  } else {
    float on = rim - .062, in_ = d - .036, run = a.x < a.y ? q.y : q.x, len_ = 2. * (a.x < a.y ? half_.y : half_.x) - .072, n = floor(len_ / .150 + .5);
    float tri = abs(fract(run / len_ * n) - .5) * 2., v = clamp(in_ / on, 0., 1.);
    c = mix(mix(field, warm, .55), mix(field, dark, .60), smoothstep(-1., 1., (tri - v) * on / w));
    c = mix(c, pale, (1. - smoothstep(.0045 - w * .5, .0045 + w * .5, abs(d - .030))) * min(1., .006 / w));
    c = mix(c, pale, (1. - smoothstep(.0055 - w * .5, .0055 + w * .5, abs(d - rim + .012))) * min(1., .008 / w));
    c = mix(deep, c, smoothstep(.022 - w, .022 + w, d));
  }
  if (a.y < .040) {
    float s = q.x / .0125, id = floor(s), lean = (rugHash(id + at.y) - .5) * .7, strand = abs(fract(s) - .5 + lean * (1. - a.y / .040) * .5);
    float thread = 1. - smoothstep(.27, .27 + max(foot / .0125, .10), strand), knot = 1. - smoothstep(.003, .006, abs(a.y - .033));
    c = mix(pale * vec3(.10, .09, .08), pale * (.78 + .35 * rugHash(id)), mix(max(thread, knot), .62, smoothstep(.3, 1., foot / .0125)));
  }
  return c * (1. + (kind < .5 ? .16 : .08) * drift);
}
`;var I0=t=>`vec3(${e0[t].map(n=>n.toFixed(3)).join(", ")})`,V0={x_appliance:[.045,.34],x_gloss_black:[.05,.022,0,.06],x_wood_dark_v:[.026,.42],x_paint:[.022,.36],x_scene:[.045,.06,.96],tansu_0:[.02,.4],piano_0:[.028,.27],x_iron:[.03,.42],chabudai_0:[.024,.34]},Z0=new Set(["chabudai_0","tansu_0","piano_0","x_wood_dark_v"]),Y0="mix(vec3(.80, .52, .27), .92 * outgoingLight / max(max(outgoingLight.r, outgoingLight.g), .02), .72)",J0=[[1.526,2.6,-5.605,1],[2.086,3.7,-.665,1],[5.85,2.24,-1.425,1],[4.575,1.84,-5.285,.8],[5.315,1.84,-5.285,.8],[-4.314,1.6,-.7,.7],[-3.514,4.205,-6.6,.9],[.55,1.89,.194,.7],[-3.402,2.18,-7.2,.9],[-.822,1.96,-7.2,.9],[-4,3.32,-4.7,.8]],d0=[[0,-9,0],[0,-9,0]],ze={pantry:{coat:[.026,.4],not:[[[7.1,1.7,-5.3],[7.5,1.9,-4.87]],[[7.1,.6,-4.2],[7.5,.95,-3.8]]]},kitchen:{coat:[.045,.24],not:[[[.7,0,-7.7],[2.3,.3,-7.3]],d0]},washroom:{coat:[.055,.15],not:[[[-3.6,.5,-7.4],[-3.1,1.1,-6.9]],d0]},pulls:{coat:[.16,.24],not:[d0,d0]},table:{coat:[.05,.18],not:[[[-9,-9,-9],[9,.835,9]],d0]}},p0={y:2.78,x:.9},q0=[-3.1,2.6,-5.4],Q0=([t,n,f])=>t<q0[0]&&n<q0[1]&&f<q0[2],N=t=>t.toFixed(3),A0=`
float glazeSpan(float x, float half_, float soft) { return smoothstep(-soft, soft, x + half_) - smoothstep(-soft, soft, x - half_); }
bool glazeShut(vec3 p, vec3 r, float t) {
  float up = (${N(p0.y)} - p.y) / (r.y + (r.y < 0. ? -.00001 : .00001));
  return up > .0 && up < t && p.x + r.x * up < ${N(p0.x)};
}
float glazeOpen(vec3 p, vec3 r, float rough, float above) {
  if ((p.y < ${N(p0.y)}) != (above > .5)) return 1.;
  float up = (${N(p0.y)} - p.y) / (r.y + (r.y < 0. ? -.00001 : .00001)), soft = .015 + max(up, 0.) * rough * .3;
  return up > 0. ? smoothstep(${N(p0.x)} - soft, ${N(p0.x)} + soft, p.x + r.x * up) : 1.;
}
vec3 glazeLight(vec3 p, vec3 r, float rough) {
  float got = 0., t; vec2 h, soft; vec3 lamp = vec3(0.), d; bool cell = all(lessThan(p, vec3(${q0.map(N).join(", ")})));
  if (!cell) {  ${N0.map(([t,n,f,O,T,q])=>`
  t = (${N(n)} - p.${t?"z":"x"}) / (r.${t?"z":"x"} + ${n>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${t?"x":"z"} + r.${t?"x":"z"} * t, p.y + r.y * t) - vec2(${N(f)}, ${N(O)}); soft = vec2(.012 + t * rough * .30);
    if (abs(h.x) < ${N(T)} + soft.x && abs(h.y) < ${N(q)} + soft.y)
      got += glazeOpen(p, r, rough, ${O>p0.y?"1.":"0."}) * glazeSpan(h.x, ${N(T)}, soft.x) * glazeSpan(h.y, ${N(q)}, soft.y) * (1. - glazeSpan(h.x, .022, soft.x)) * (1. - glazeSpan(h.y, .022, soft.y)) * (.72 + .28 * smoothstep(-${N(q)}, ${N(q)}, h.y)); }`).join("")}
  }
  float tight = 2. / (.0009 + rough * rough * rough * .55);
  ${J0.map(([t,n,f,O])=>`
  if (${Q0([t,n,f])?"":"!"}cell) { d = vec3(${N(t)}, ${N(n)}, ${N(f)}) - p; t = length(d); d /= t;
  if (dot(r, d) > .6 && !glazeShut(p, d, t)) lamp += vec3(1., .66, .36) * (smoothstep(.60, .88, dot(r, d)) * mix(.42, 1., smoothstep(.10, .60, t)) * ${N(O)} * exp((dot(r, d) - 1.) * tight / (1. + .02 * tight / t)) / (.35 + .30 * t)); }`).join("")}
  return vec3(.80, .92, 1.) * got * 5.2 + lamp * 7.5 * (1. - .75 * rough);
}
vec3 glazed(vec3 p, vec3 eye, vec3 n, vec3 coat, float light) {
  vec3 a = abs(n); if (coat.z > .5) n = a.x > max(a.y, a.z) ? vec3(n.x, 0., 0.) : a.y > a.z ? vec3(0., n.y, 0.) : vec3(0., 0., n.z);
  vec3 look = normalize(p - eye); n = normalize(n); if (dot(n, look) > 0.) n = -n;
  float face = clamp(-dot(n, look), 0., 1.), turned = coat.x + (1. - coat.x) * pow(1. - face, 5.) * (1. - .8 * coat.y);
  return glazeLight(p + n * .004, reflect(look, n), coat.y) * turned * (.12 + .88 * smoothstep(.004, .09, light));
}
`,X0=`
const vec3 KEPT_WARM = vec3(1.10, .80, .46);
float inside(float v, float a, float b, float s) { return smoothstep(a - s, a + s, v) * (1. - smoothstep(b - s, b + s, v)); }
float padded(vec2 q, vec4 b, float r, float s) { vec2 d = abs(q - .5 * (b.xy + b.zw)) - .5 * (b.zw - b.xy) + r; return 1. - smoothstep(-s, s, length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r); }
void before(inout vec4 c, vec3 cloth, float on) { c = mix(c, vec4(cloth, 1.), on); }
vec4 darkRoom(vec3 p, vec3 r) {
  float t = r.z > .001 ? (.394 - p.z) / r.z : 60., soft = .020; vec3 h = p + r * t; vec4 c = vec4(mix(vec3(.130, .056, .024), vec3(.440, .325, .190), smoothstep(1.27, 1.31, h.y)) * (.62 + .38 * smoothstep(-4.6, -1., h.x)), 0.); c.rgb = mix(c.rgb, vec3(.050, .024, .012), inside(h.y, 1.255, 1.300, .006)); c.rgb = mix(vec3(.085, .046, .024), c.rgb, smoothstep(.51, .56, h.y));
  c.rgb = mix(c.rgb, vec3(.62, .54, .39) * (.80 + .20 * sin(h.x * 95.)), inside(h.y, .66, 1.76, .02) * inside(abs(h.x + 1.921), .36, .60, .02));
  c.rgb = mix(c.rgb, vec3(.036, .050, .030), padded(h.xy, vec4(1.58, .05, 2.88, 1.79), .01, soft)); c.rgb = mix(c.rgb, vec3(.120, .062, .028) * (.8 + .3 * fract(floor(h.x / .18) * .618)), padded(h.xy, vec4(1.68, .05, 2.78, 1.67), .01, soft));
  c.rgb = mix(c.rgb, vec3(.620, .310, .036), padded(h.xy, vec4(3.25, .89, 3.71, 1.70), .10, soft)); c.rgb = mix(c.rgb, vec3(.400, .270, .120), 1. - smoothstep(.17, .19, length(h.xy - vec2(3.96, 1.74))));
  { float a = r.z > .001 ? (-.70 - p.z) / r.z : 60.; vec3 q = p + r * a; float on = padded(q.xy, vec4(-.62, .50, .88, 1.79), .02, soft); vec3 wood = mix(vec3(.170, .070, .028), vec3(.090, .036, .016), inside(q.y, 1.10, 1.16, .01)); wood = mix(wood, vec3(.560, .500, .400), inside(q.y, 1.065, 1.095, .006) * inside(q.x, -.52, .78, .01)); before(c, wood, on * step(0., a)); }
  float up = r.y > .001 ? (2.62 - p.y) / r.y : 60.; if (up < t) { vec3 q = p + r * up; float beam = smoothstep(.10, .14, abs(fract(q.x / .62 + .3) - .5) * .62); float under = 1. - smoothstep(.88, .92, q.x); c = mix(c, vec4(mix(vec3(.030, .014, .006), vec3(.095, .046, .019), beam), 1.), under); }
  float down = r.y < -.001 ? (.52 - p.y) / r.y : 60.; if (down < t) { vec3 q = p + r * down; vec3 board = vec3(.170, .080, .033) * (.8 + .3 * fract(floor(q.z / .11) * .618)); float rug = inside(q.x, -3.16, -.74, .02) * inside(q.z, -6.70, -3.90, .02), s = abs(q.z + 5.30); vec3 wool = ${I0("oat")};
    ${S0.map(([t,n,f])=>`wool = mix(wool, ${I0(f)}, inside(s, ${t.toFixed(3)}, ${n.toFixed(3)}, .02));`).join(" ")} c = vec4(mix(board, wool * .62, rug), 1.); }
  if (r.z > .001) {
    vec3 q = p + r * ((-4.45 - p.z) / r.z); float side = abs(q.x + 1.925), roll = .74 + .26 * smoothstep(.96, 1.34, q.y); vec3 linen = vec3(.545, .372, .210);
    before(c, linen * .62, padded(q.xy, vec4(-2.695, .66, -1.155, 1.32), .03, soft)); vec2 in_ = vec2(side - .377, q.y - 1.18) / vec2(.367, .205); vec3 stuffed = linen * roll * (1. - .30 * smoothstep(.55, 1.05, max(abs(in_.x), abs(in_.y)))); float throw_ = inside(q.x, -2.555, -2.04, .006) * step(1.115, q.y);
    stuffed = mix(stuffed, mix(vec3(.075, .270, .205), vec3(.480, .270, .130), .8 * smoothstep(.030, .012, abs(q.y - 1.165))) * roll, throw_); before(c, stuffed, padded(vec2(side, q.y), vec4(.010, .96, .744, 1.385), .060, soft));
    q = p + r * ((-4.62 - p.z) / r.z); before(c, vec3(.560, .270, .040) * (.72 + .34 * smoothstep(.98, 1.24, q.y)), padded(q.xy, vec4(-1.62, .985, -1.21, 1.245), .035, soft)); vec2 ik = vec2(fract((q.x + 2.60) / .125) - .5, fract((q.y - .98) / .125) - .5); before(c, mix(vec3(.600, .520, .390), vec3(.130, .230, .300), .8 - .8 * smoothstep(.16, .40, abs(ik.x) * 1.5 + abs(ik.y))) * (.76 + .28 * smoothstep(.98, 1.30, q.y)), padded(q.xy, vec4(-2.63, .985, -2.24, 1.300), .035, soft));
    q = p + r * ((-5.085 - p.z) / r.z); before(c, linen * mix(.46, .86, smoothstep(.80, 1.0, q.y)), padded(vec2(side, q.y), vec4(.006, .820, .750, .985), .045, soft)); before(c, linen * .50, padded(q.xy, vec4(-2.83, .64, -1.02, .826), .02, soft)); before(c, linen * mix(.46, .80, smoothstep(.66, .92, q.y)), padded(vec2(side, q.y), vec4(.766, .62, .902, .950), .02, soft)); { float roll_ = length(vec2(side - .8335, q.y - .948)); before(c, linen * (.66 + .34 * smoothstep(.88, 1.04, q.y)) * (1. - .22 * smoothstep(.062, .096, roll_)), 1. - smoothstep(.099 - soft, .099 + soft, roll_)); }
    q = p + r * ((-5.10 - p.z) / r.z); before(c, vec3(.300, .135, .050), padded(q.xy, vec4(-.844, 1.030, -.396, 1.071), .01, soft)); before(c, vec3(.230, .100, .038), padded(vec2(abs(q.x + .620), q.y), vec4(.170, .53, .205, 1.04), .01, soft)); vec2 lamp = q.xy - vec2(-.620, 1.215); before(c, vec3(.760, .620, .420), 1. - smoothstep(.052, .062, length(lamp))); before(c, vec3(2.4, 1.5, .62), 1. - smoothstep(.010, .030, length((lamp - vec2(0., .115)) * vec2(1., .55)))); }
  { float a = r.y < -.001 ? (.910 - p.y) / r.y : 60.; vec3 q = p + r * a; before(c, vec3(.400, .185, .068) * (.86 + .20 * fract(floor(q.z / .15) * .618)), step(a, down) * inside(q.x, -2.40, -1.12, .006) * inside(q.z, -6.30, -5.54, .006)); a = r.z > .001 ? (-6.30 - p.z) / r.z : 60.; q = p + r * a; before(c, vec3(.240, .105, .040), step(a, down) * inside(q.x, -2.38, -1.14, .006) * inside(q.y, .76, .910, .004)); }
  return c;
}
`,D0={x_appliance:{from:-6.752,to:-6.785}},ee=({from:t,to:n})=>`if (vGlazeAt.z > ${N(t)} && vGlazeAt.x > 5.26 && vGlazeAt.x < 6.06 && vGlazeAt.y < .95) { vec2 in_ = min(vGlazeAt.xy - vec2(5.270, .186), vec2(6.050, .938) - vGlazeAt.xy); outgoingLight *= vec3(1.07, .985, .775) * mix(vec3(.93, .89, .82), vec3(1.), smoothstep(.0, .075, min(in_.x, in_.y))); }

        { vec2 rim_ = abs(vGlazeAt.xy - vec2(5.660, .460)) - vec2(.340, .220); float out_ = max(rim_.x, rim_.y); if (out_ < .012 && vGlazeAt.z > -6.7460) outgoingLight = min(outgoingLight, mix(vec3(.150, .108, .062), vec3(4.), max(smoothstep(.0008, .0060, out_), smoothstep(.0012, .0040, -out_) * step(-6.7318, vGlazeAt.z)))); }
        outgoingLight *= mix(vec3(1.), vec3(.0100, .0074, .0050), 1. - smoothstep(${N(n)}, ${N(t)}, vGlazeAt.z));`;function we(t,n,f=V0[t.name],O=1,T=null,q=Z0.has(t.name)){if(!f||t.userData.glazed)return t;t.userData.glazed=!0;let i0=D0[t.name]?ee(D0[t.name]):"";t.userData.finish=(t.userData.finish?t.userData.finish+"-":"")+"glaze"+(T?"-batch":"")+(q?"-oiled":"")+(i0?"-gap":""),f[3]&&t.color.multiplyScalar(f[3]);let t0=t.onBeforeCompile,a0=t.customProgramCacheKey?.bind(t),l0=a0?a0():"",v0={value:{x:f[0],y:f[1],z:f[2]||0,w:f[3]||1}},C=T&&{value:new Float32Array(T.flat(2))},j=T?`
        for (int i = 0; i < 4; i += 2) if (all(greaterThan(vGlazeAt, uPlain[i])) && all(lessThan(vGlazeAt, uPlain[i + 1]))) light = -1.;`:"";return t.onBeforeCompile=(I,c0)=>{t0?.call(t,I,c0),I.uniforms.glazeInv=n,I.uniforms.uCoat=v0,I.uniforms.uGlazeGain={value:O},C&&(I.uniforms.uPlain=C),I.vertexShader=`uniform mat4 glazeInv; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+I.vertexShader.replace("#include <project_vertex>",`
      { mat4 g = glazeInv * modelMatrix; vGlazeAt = (g * vec4(transformed, 1.)).xyz; vGlazeN = mat3(g) * normal; vGlazeEye = (glazeInv * vec4(cameraPosition, 1.)).xyz; }
      #include <project_vertex>`),I.fragmentShader=(C?`uniform vec3 uPlain[4];
`:"")+`uniform vec4 uCoat; uniform float uGlazeGain; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+A0+(f[3]?X0:"")+I.fragmentShader.replace("#include <opaque_fragment>",`
      ${i0}
      { vec3 coat = ${t.userData.coat||"uCoat.xyz"}, bend = fwidth(vGlazeN); float was = coat.y; coat.y = min(1., sqrt(coat.y * coat.y + min(.20, .5 * dot(bend, bend))));
        float light = dot(outgoingLight, vec3(.3, .6, .1));
        #if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
          light = max(light, dot(diffuse * vColor.rgb, vec3(.3, .6, .1)));
        #endif${j}
        ${f[3]?`vec4 kept = vec4(0.); float bare = 1.; { vec3 look = normalize(vGlazeAt - vGlazeEye), n = normalize(vGlazeN); if (dot(n, look) > 0.) n = -n; if (vGlazeAt.y > .6) { kept = darkRoom(vGlazeAt, reflect(look, n)); bare = 1. - kept.a; outgoingLight += kept.rgb * KEPT_WARM * (.24 + 1.2 * dot(kept.rgb, vec3(.333))) * (.026 + .5 * pow(1. - clamp(-dot(n, look), 0., 1.), 5.)) * uGlazeGain; } }
        `:""}        if (light >= 0.) outgoingLight += ${q?Y0+" * ":""}glazed(vGlazeAt, vGlazeEye, vGlazeN, coat, light / uCoat.w) * ${f[3]?"bare * ":""}(uGlazeGain * (1. - fract(coat.z)) * was / max(coat.y, .001));
      }
      #include <opaque_fragment>`)},t.customProgramCacheKey=()=>`${l0}|glaze${T?"-batch":""}${q?"-oiled":""}${i0?"-gap":""}`,t}var $e={back:-7.432,front:.394,east:7.566,west:-4.634},qe=.151,oe=[["back",3.706,5.626,.94,1.96,2],["back",4.156,5.176,2.82,4.08,1],["back",-2.144,-1.124,2.82,4.08,1],["front",-2.302,-1.541,.667,1.7,1],["front",5.458,6.218,.624,1.657,1],["front",-2.359,-1.598,2.795,3.918,1],["front",1.849,2.609,2.894,4.017,1],["front",5.471,6.232,2.858,3.981,1],["east",-3.929,-3.109,4.99,6.15,1],["west",-1.412,-.944,3.159,3.934,1]],te=2,_e=oe[te],$={ridge:-3.519,up:[.86205,.5068],board:.2063,boards:22,sheet:5.5174,foot:5.4222,from:-4.119,bay:.56,wide:.09,rafters:21};var s={under:2.74,from:-4.634,to:-.1,board:4.534/24,edge:[2.751,2.777],joist:-6.958,bay:.52,wide:.092,foot:2.55},o=t=>{let n=String(+t.toFixed(5));return/\./.test(n)?n:n+"."},n0={beam:[-.21,2.49],well:[-2.82,-.78],across:[[-2.92,-2.82],[-.78,-.618]],canopy:[-2.622,2.206,-1.238,2.232]},Ae=`
float seatBox(vec2 q, vec4 b){ vec2 d=max(max(b.xy-q,q-b.zw),0.); return length(d); }
vec3 loftSeats(vec3 p, bool gable){
  if(p.y<1.85||p.y>${o(s.under+.01)}||p.x>.25) return vec3(1.);
  float d; vec2 q=gable?vec2(p.z,p.y):p.xy;
  if(gable){ if(p.x>-4.5) return vec3(1.);
    float k=clamp(floor((p.z-(${o(s.joist)})+${o((s.bay-s.wide)/2)})/${o(s.bay)}),0.,14.), a=${o(s.joist)}+k*${o(s.bay)}; bool well=p.z>${o(n0.well[0]-.05)}&&p.z<${o(n0.well[1]+.05)};
    d=min(${n0.across.map(([t,n])=>`seatBox(q,vec4(${o(t)},${o(s.foot)},${o(n)},2.76))`).join(",")});
    d=min(d,min(seatBox(q,vec4(-7.5,${o(s.under)},${o(n0.well[0])},2.80)),seatBox(q,vec4(${o(n0.well[1])},${o(s.under)},.5,2.80))));
    if(!well) d=min(d,seatBox(q,vec4(a,${o(s.foot)},a+${o(s.wide)},2.76))); }
  else d=min(seatBox(q,vec4(-4.7,p.z>-3.5?${o(s.foot)}:${o(s.under)},${o(s.to)},2.80)),seatBox(q,vec4(${o(n0.beam[0])},${o(n0.beam[1])},${o(s.to)},2.80)));
  if(!gable&&p.z>0.) d=min(d,seatBox(q,vec4(${n0.canopy.map(o).join(",")})));
  return 1.-vec3(.36,.41,.47)*exp(-d/.024)-vec3(.11,.125,.14)*exp(-d/.095);
}
`,Ge=`
float roofHeight(vec3 p){ return ${o($.up[0])}*p.y+${o($.up[1])}*abs(p.z-(${o($.ridge)})); }
float roofHash(vec2 q){ return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); }

bool roofBoard(vec3 p, vec3 n, out vec3 at, out vec2 own){
  at=vec3(0.); own=vec2(0.); if(p.y<4.09||abs(n.y)<.8||abs(n.y)>.92||abs(roofHeight(p)-${o($.sheet)})>.012) return false;
  float a=abs(p.z-(${o($.ridge)}))/${o($.up[0]*$.board)}, row=floor(a), side=p.z>${o($.ridge)}?37.:0.;
  float along=(p.x-(${o($.from+$.wide/2)}))/${o($.bay)}+floor(4.*roofHash(vec2(row,side)));
  at=vec3(a-row,row,floor(along*.25)); own=vec2(roofHash(vec2(row+side,at.z)),roofHash(vec2(at.z+7.,row+side))); return true;
}
vec3 roofBoarding(vec3 c, vec3 p, vec3 at, vec2 own, vec3 grain){
  float foot=fwidth(abs(p.z-(${o($.ridge)}))/${o($.up[0])})+1e-5;
  float d=min(at.x,1.-at.x)*${o($.board)}-(grain.b-.45)*.0012;
  float gap=clamp((.0022-d)/foot+.5,0.,1.)*min(1.,.0044/foot), ease=(1.-smoothstep(.0022,.0135+foot,d))*min(1.,.0135/foot);
  c*=mix(vec3(1.),mix(vec3(.86,.85,.82),vec3(1.10,1.09,1.05),own.x)*mix(vec3(1.02,.99,.95),vec3(.99,1.01,1.03),own.y),.8);

  float bay=mod(p.x-(${o($.from)}),${o($.bay)}), near=min(max(bay-${o($.wide)},0.),${o($.bay)}-bay);
  c*=(1.-.24*exp(-near*near/.0030))*(1.-.70*(1.-smoothstep(0.,.004+.7*fwidth(p.x),near)));
  return c*(1.-.17*ease)*(1.-.62*gap);
}

vec3 lampGone(vec3 c, vec3 p, float k){
  vec3 d=p-vec3(-3.300,4.300,-6.620); float r=length(d)/.249, own=smoothstep(-3.50,-3.44,p.x)*(1.-smoothstep(-3.03,-2.97,p.x)); if(r>9.) return c;
  c/=1.+k*mix(.25,1.,own)*pow(max(r,.6),-3.)*(1.-smoothstep(4.,7.,r));

  float l=max(dot(c,vec3(.2126,.7152,.0722)),.0001), over=max(l/.034,1.); return mix(c,min(l,.034)*pow(over,.24)*mix(c/l,vec3(2.24,.70,.125),max(min(1.,.6*(over-1.)),1.-smoothstep(1.5,4.5,r))),1.-smoothstep(5.,9.,r)); }

vec3 rafterArris(vec3 c, vec3 p, vec3 n, vec3 grain){
  if(p.y<3.99||p.y>6.41) return c;
  float h=roofHeight(p)-${o($.foot)}, x=mod(p.x-(${o($.from)})+.02,${o($.bay)})-.02; if(h<-.006||h>.125||x<-.004||x>${o($.wide+.004)}) return c;
  float d=1.; if(abs(n.x)>.9) d=h; else if(abs(n.y)>.8&&abs(n.y)<.92&&h<.02) d=min(x,${o($.wide)}-x); else return c;
  float foot=length(vec2(fwidth(h),fwidth(p.x)))+1e-5, wave=.004*sin(p.z*5.3+floor((p.x+4.2)/${o($.bay)})*2.1)+.003*sin(p.z*13.7+p.x*9.);
  float k=1.-smoothstep(.003,.017+foot,max(d,0.)+wave*.7+.004*smoothstep(.35,.75,grain.b));
  c=mix(c,c*vec3(1.50,1.42,1.30),.62*k*min(1.,.017/foot));
  return abs(n.x)>.9?c*(1.-.26*smoothstep(.030,.092,h))*(1.-.80*smoothstep(.090-.5*foot,.097,h)):c;
}
bool loftBoard(vec3 p, vec3 n, out vec3 at, out vec2 own){
  at=vec3(0.); own=vec2(0.); if(abs(p.y-${o(s.under)})>.004||abs(n.y)<.9||p.x>${o(s.to+.01)}) return false;
  float a=(p.x-(${o(s.from)}))/${o(s.board)}, row=floor(a), along=(p.z-(${o(s.joist+s.wide/2)}))/${o(s.bay)}+floor(5.*roofHash(vec2(row,91.)));
  at=vec3(a-row,row,floor(along*.2)); own=vec2(roofHash(vec2(row+53.,at.z)),roofHash(vec2(at.z+7.,row+53.))); return true;
}
vec3 loftBoarding(vec3 c, vec3 p, vec3 at, vec2 own, vec3 grain){
  float foot=fwidth(p.x)+1e-5, d=min(at.x,1.-at.x)*${o(s.board)}-(grain.b-.45)*.0012;
  float gap=clamp((.0022-d)/foot+.5,0.,1.)*min(1.,.0044/foot), ease=(1.-smoothstep(.0022,.0135+foot,d))*min(1.,.0135/foot);
  float bay=mod(p.z-(${o(s.joist)}),${o(s.bay)}), near=min(max(bay-${o(s.wide)},0.),${o(s.bay)}-bay);
  c*=mix(vec3(1.),mix(vec3(.86,.85,.82),vec3(1.10,1.09,1.05),own.x)*mix(vec3(1.02,.99,.95),vec3(.99,1.01,1.03),own.y),.8);
  c*=(1.-.24*exp(-near*near/.0030))*(1.-.60*(1.-smoothstep(0.,.004+.7*fwidth(p.z),near)));
  return c*(1.-.17*ease)*(1.-.62*gap);
}

vec3 loftEdge(vec3 c, vec3 p, vec3 grain){
  if(abs(p.x-(${o(s.to)}))>.003||p.y<${o(s.edge[0])}||p.y>${o(s.edge[1])}) return c;
  return vec3(.0165,.0074,.0030)*(.86+.28*grain.r)*mix(1.,.72,smoothstep(2.758,2.774,p.y));
}
float beamNoise(vec2 q){ vec2 i=floor(q), g=q-i; g=g*g*(3.-2.*g);
  return mix(mix(roofHash(i),roofHash(i+vec2(1.,0.)),g.x),mix(roofHash(i+vec2(0.,1.)),roofHash(i+1.),g.x),g.y); }


vec3 hewn(vec3 c, float along, float across, float id, float foot){
  float own=roofHash(vec2(id,17.)), fine=1.-smoothstep(.004,.016,foot);
  float figure=beamNoise(vec2(along*.9+own*31.,across*15.+own*7.+.5*sin(along*1.7+own*6.))), line=beamNoise(vec2(along*2.3+own*11.,across*95.+4.*figure));
  c*=mix(vec3(.86,.85,.83),vec3(1.10,1.07,1.03),own)*mix(vec3(.80,.77,.73),vec3(1.16,1.15,1.13),figure);
  c*=1.+fine*.26*(line-.5);
  float cut=along*8.7+own*5.+.9*beamNoise(vec2(along*3.1,own*50.)), flat_=fract(cut); c*=1.+.05*(flat_-.5)*smoothstep(0.,.12,flat_)*smoothstep(1.,.80,flat_)*2.;
  float way=(along+own*9.)/1.35, k=floor(way), at=fract(way), here=step(.52,roofHash(vec2(k,id+3.))), mid=.045+.030*(roofHash(vec2(k+9.,id))-.5)+.004*sin(along*9.+k)+.0015*sin(along*31.);
  float open=.0016*here*smoothstep(.10,.34,at)*smoothstep(.92,.60,at), dark=clamp((open-abs(across-mid))/max(foot,.0004)+.5,0.,1.)*min(1.,2.*open/max(foot,.0004));
  return c*(1.-.62*dark*step(.0001,open));
}
vec3 joistArris(vec3 c, vec3 p, vec3 n, vec3 grain){
  if(p.y>2.48&&p.y<${o(s.under+.02)}&&p.x<${o(s.to-.001)}) {
    c*=vec3(1.27,1.11,.90);
    float z=mod(p.z-(${o(s.joist)})+.02,${o(s.bay)})-.02; bool joist=p.y>${o(s.foot-.003)}&&z>-.004&&z<${o(s.wide+.004)}&&abs(n.x)<.5; float wide=max(length(dFdx(p)),length(dFdy(p)));
    c=joist?hewn(c,p.x,abs(n.y)>.7?z:p.y-${o(s.foot)},floor((p.z+7.2)/${o(s.bay)}),wide):hewn(c,p.z,abs(n.y)>.7?p.x+4.7:p.y-2.4,40.,wide);
    c*=vec3(.86,.89,1.02);
  }
  if(p.y<${o(s.foot-.01)}||p.y>${o(s.under+.02)}||p.x>${o(s.to-.001)}||p.x<${o(s.from-.01)}) return c;
  float h=p.y-${o(s.foot)}, z=mod(p.z-(${o(s.joist)})+.02,${o(s.bay)})-.02; if(z<-.004||z>${o(s.wide+.004)}) return c;
  float d=1.; if(abs(n.z)>.9) d=h; else if(abs(n.y)>.9&&h<.02) d=min(z,${o(s.wide)}-z); else return c;
  float foot=length(vec2(fwidth(p.y),fwidth(p.z)))+1e-5, wave=.004*sin(p.x*5.3+floor((p.z+7.2)/${o(s.bay)})*2.1)+.003*sin(p.x*13.7+p.z*9.);
  float k=1.-smoothstep(.003,.017+foot,max(d,0.)+wave*.7+.004*smoothstep(.35,.75,grain.b));
  c=mix(c,c*vec3(1.50,1.42,1.30),.55*k*min(1.,.017/foot));
  return abs(n.z)>.9?c*(1.-.30*smoothstep(.05,.18,h))*(1.-.70*smoothstep(.184-.5*foot,.192,h)):c;
}
`;var F0=`
float gwHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float gwNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); vec2 o = vec2(0., 1.);
  return mix(mix(mix(gwHash(i), gwHash(i + o.yxx), u.x), mix(gwHash(i + o.xyx), gwHash(i + o.yyx), u.x), u.y), mix(mix(gwHash(i + o.xxy), gwHash(i + o.yxy), u.x), mix(gwHash(i + o.xyy), gwHash(i + 1.), u.x), u.y), u.z); }

vec3 gouache(vec3 c, vec3 p, vec3 n, vec3 look, vec3 key, vec3 pane, float wet, float deep) {
  float px = max(length(fwidth(p)), .00004), near = 1. - smoothstep(.0010, .0045, px), blot = gwNoise(p * 58.) - .5, hair = (gwNoise(p * vec3(150., 520., 150.) + 9.) - .5) * near;
  float t = dot(n, key) * .74 + dot(n, pane) * .20 + n.y * .10 + .17 * blot + .07 * hair, light = smoothstep(.36, .52, t), shade = smoothstep(.20, .02, t), grey = dot(c, vec3(.30, .59, .11));
  vec3 dark = max(mix(vec3(grey), c, 1.15), vec3(0.)) * vec3(.52, .455, .56), o = mix(c * vec3(.86, .815, .78), c * vec3(1.10, 1.045, .93) + .010, light); o = mix(o, dark, shade);
  o += c * vec3(.17, .10, .05) * shade * smoothstep(.1, -.7, n.y);
  o *= 1. + .13 * blot + .11 * hair;
  float out_ = 1. - clamp(-dot(look, n), 0., 1.), bend = length(fwidth(n)) / px, edge = smoothstep(.66, .88, out_ + .16 * blot) * smoothstep(3., 10., bend); o *= mix(vec3(1.), vec3(.60, .50, .52), edge * .80);
  if (wet > .01) { vec3 h = normalize(normalize(key + pane * .55) - look), s = normalize(cross(h, vec3(0., 1., 0.)) + vec3(.00001, 0., 0.)), u = cross(s, h); vec2 q = vec2(dot(n, s), dot(n, u));
    float m = length(q / vec2(.115, .46)) + .55 * blot + .50 * hair, gap = smoothstep(.36, .44, gwNoise(vec3(p.y * 46. + 3., p.x * 9., p.z * 9.)));
    o = mix(o, mix(c, vec3(.98, .92, .78), .60) * 1.08, (1. - smoothstep(.62, .86, m)) * mix(.45, 1., gap) * wet * .85 * step(dot(look, n), -.05)); }
  return o * deep; }

vec3 gouacheMetal(vec3 c, vec3 p, vec3 n, vec3 look, vec3 key, vec3 pane, float deep) {
  float px = max(length(fwidth(p)), .00004), near = 1. - smoothstep(.0010, .0045, px), thin = smoothstep(40., 110., length(fwidth(n)) / px), blot = (gwNoise(p * mix(64., 34., thin)) - .5) * mix(1., .5, thin), hair = (gwNoise(p * vec3(170., 480., 170.) + 5.) - .5) * near * mix(1., .35, thin); vec3 r = reflect(look, n);
  float v = r.y * .46 + dot(r, pane) * .30 + dot(n, key) * .22 + .16 * blot + .08 * hair; vec3 o = mix(c * vec3(.42, .31, .33), c * vec3(.80, .74, .70), smoothstep(-.20, -.04, v)); o = mix(o, c * vec3(1.16, 1.09, .95) + .015, smoothstep(.20, .36, v)); o *= 1. + .12 * blot + .12 * hair;
  float out_ = 1. - clamp(-dot(look, n), 0., 1.), bend = length(fwidth(n)) / px, edge = smoothstep(.70, .92, out_ + .14 * blot) * smoothstep(3., 10., bend); o *= mix(vec3(1.), vec3(.55, .44, .46), edge * .75);
  float light = smoothstep(.80, .90, dot(r, normalize(pane + key * .45)) + .12 * blot + .10 * hair); return mix(o, mix(c, vec3(1., .93, .78), .62) * 1.08, light * mix(.26, .80, smoothstep(2., 12., bend))) * deep; }
`;var{sin:_,cos:E,PI:R,min:G0,max:o0,abs:Z,hypot:j0,sqrt:ae}=Math,f0=R*2,u0=(t,n,f)=>t+(n-t)*f,K=0,J=1,F=2,L0=3,H0=4,g0=5,U0=6,W0=7,_0=8,ce=9,re=10,E0=11,se={x:5.47,y:1.0385,z:-7.212,r:.084},ne={x:5.85,y:1.0385,z:-6.952,r:.088,h:.076},ie={x:5.08,y:.95,z:-7.282,r:.063,h:.128},le={x:6.22,y:.95,z:-7.052,turn:.0997,a:.172,b:.094,h:.018},pe=[[4.65,1.985,-5.4625,.066,1],[5.25,1.985,-5.4625,.066,1],[3.2695,1.0525,-7.351,.076,-1],[3.5695,1.0525,-7.351,.076,1]],fe={y:1.326,r:.004},y0={y:2.2,z:-5.48,r:.022},Te=(t,n,f,O)=>t==="brass_pan_01"||t==="utensil_crock_0"||t==="bread_board_0"||t.startsWith("vintage_electric_kettle")||t==="brass_pot_02"&&O<-6.5||t==="x_iron"&&Z(O+5.48)<.006&&f>2.125&&f<2.185&&(Z(n-4.65)<.006||Z(n-5.25)<.006),b0=t=>{let n=_(t*127.1+311.7)*43758.5453;return n-Math.floor(n)};function Ce(t){let n=[],f=[],O=[],T=[],q=0,i0=a=>a,t0=(a,v,x,e)=>{let c=i0(a);return n.push(c[0],c[1],c[2]),f.push(v,x,e),O.push(q),n.length/3-1},a0=(a,v,x)=>{let e=n.length/3;for(let c=0;c<=a;c++)for(let u=0;u<=v;u++)x(u/v,c/a,u,c);for(let c=0;c<a;c++)for(let u=0;u<v;u++){let r=e+c*(v+1)+u;T.push(r,r+1,r+v+2,r,r+v+2,r+v+1)}},l0=a=>new k0(...a),v0=(a,v=[.31,.17,.93])=>{let x=l0(v),e=x.addScaledVector(a,-a.dot(x)).normalize();return[e,new k0().crossVectors(a,e)]},C=(a,v,x,e,c,u=null)=>{let r=l0(v).normalize(),[g,H]=v0(r,Z(r.z)>.9?[1,0,0]:[0,0,1]),b=0;a0(x.length-1,c,(i,z,w,d)=>{let[m,k,P]=x[d];!w&&d&&(b+=j0(m-x[d-1][0],k-x[d-1][1]));let G=i*f0,S=k*(u?u(G,d/(x.length-1)):1),B=E(G)*S,D=_(G)*S;t0([a[0]+r.x*m+g.x*B+H.x*D,a[1]+r.y*m+g.y*B+H.y*D,a[2]+r.z*m+g.z*B+H.z*D],i,b,P??e)})},j=(a,v,x,e=6,c=null,u)=>{let r=a.length-1,g=new k0,H=0,b=null;a0(r,e,(i,z,w,d)=>{w||(g.copy(l0(a[G0(r,d+1)])).sub(l0(a[o0(0,d-1)])).normalize(),b=v0(g,u),d&&(H+=j0(...a[d].map((B,D)=>B-a[d-1][D]))));let m=i*f0,k=(typeof v=="function"?v(d/r):v)*(c?c(m,d/r):1),P=E(m)*k,G=_(m)*k,S=a[d];t0([S[0]+b[0].x*P+b[1].x*G,S[1]+b[0].y*P+b[1].y*G,S[2]+b[0].z*P+b[1].z*G],i,H,x)})},I=a=>(v,x)=>{let e=typeof a=="function"?a(x):a;return 1/ae((E(v)/e)**2+_(v)**2)};pe.forEach(([a,v,x,e,c],u)=>{q=20+u;let r=e/.066,g=.036*r,H=[a,v,x+c*g/2],b=[0,0,-c];C(H,b,[[0,0,K+.5],[0,e*.36,K+.5],[0,e*.7,K+.5],[.0012,e*.755,K+.5],[.0012,e*.755,K],[.0045,e*.8,K],[g*.5,e*.9,K],[g*.92,e*.985,K],[g*.97,e*1.012,K],[g,e*1.018,K],[g+.0012,e,K],[g+.0012,e,J],[g*.95,e*.965,J],[g*.5,e*.872,J],[.006,e*.765,J],[.0034,e*.7,J],[.003,e*.36,J],[.003,0,J]],K,40);let i=u<2,z=i?2.158:fe.y,w=x-c*(g/2-.003)*.96,d=w+(i?.003:.002),m=v+e*.93;j([[a,m-.012,w-c*-.004],[a,m+.002,w],[a,m+.016,d],[a,u0(m,z,.5),d],[a,z-.016,d],[a,z-.0085,d]],k=>[.0085,.0085,.0058,.0046,.005,.0066][Math.round(k*5)]*(i?.92:1),F,10,I(.26)),C([a,z,d-.0014],[0,0,1],[[0,.0088],[0,.0088],[0,.005],[0,.005],[.0028,.005],[.0028,.005],[.0028,.0088],[.0028,.0088],[0,.0088]],F,18);for(let k of[-.0042,.0042])C([a+k*r,m-.004,w+.0012],[0,0,1],[[0,.0024],[.0012,.0023],[.002,.0014],[.0022,0]],E0,8);i&&j(Array.from({length:23},(k,P)=>{let G=P/22,S=y0.r+.0026;if(G<.5){let U=R*(1.12-G*2*1.12);return[a,y0.y+_(U)*S,y0.z+E(U)*S]}let B=(G-.5)*2,D=R+o0(0,B-.35)/.65*R*1.25;return B<.35?[a,u0(y0.y,z+2e-4,B/.35),u0(y0.z+S,d-.007,(B/.35)**2.6)]:[a,z-2e-4+_(D)*.007*1.02,d+E(D)*.007]}),.0019,F,6,null,[1,0,0])});{let{x:a,y:v,z:x,r:e}=se,c=[a,v,x],u=[-.93,0,.36],r=(i,z,w=0)=>[a+u[0]*i-u[2]*w,v+z,x+u[2]*i+u[0]*w];q=1,C(c,[0,1,0],[[0,0,F],[0,.078,F],[.0012,.0805,F],[.0045,.0815,F],[.0045,.0815],[.012,e],[.028,e*.995],[.046,e*.955],[.066,e*.87],[.086,e*.745],[.102,e*.622],[.113,e*.548],[.118,e*.535],[.118,e*.535,F],[.12,e*.56,F],[.1222,e*.552,F],[.1222,e*.552,L0],[.1262,e*.5],[.133,e*.39],[.1385,e*.245],[.1405,e*.13],[.1412,.004]],L0,44),C([a,v+.1405,x],[0,1,0],[[0,.0062],[.003,.0046],[.007,.005],[.011,.0092],[.016,.0104],[.02,.0082],[.0225,.003],[.0228,0]],g0+.5,16);let g=[[.06,.04],[.08,.05],[.095,.066],[.105,.085],[.114,.105],[.127,.121],[.141,.128]].map(([i,z])=>r(i,z)),H=[.02,.0175,.0142,.0118,.0102,.0092,.0098];j(g,i=>H[Math.round(i*6)],L0,14),j([r(.139,.1272),r(.1425,.1288),r(.143,.129),r(.139,.1275)],i=>[.01,.0105,.0082,.0076][Math.round(i*3)],F,14);for(let i of[-1,1])C(r(i*.046,.112),[u[0]*i,.55,u[2]*i],[[0,.0085],[.003,.0078],[.006,.005],[.0075,0]],F,10);let b=Array.from({length:25},(i,z)=>{let w=R*z/24;return r(E(w)*.0545*(1+.1*_(w)),.1155+.108*_(w)**.62)});j(b,.0022,F,7),C(r(-.029,.2235),u,[[0,.0042],[.002,.0072],[.006,.0078],[.011,.0066],[.029,.0088],[.047,.0066],[.052,.0078],[.056,.0072],[.058,.0042]],g0+.5,14)}{let{x:a,y:v,z:x,r:e,h:c}=ne,u=[a,v,x];q=2,C(u,[0,1,0],[[.001,0,F],[.001,e*.88,F],[.001,e*.88],[.0045,e*.965],[.012,e*.992],[c*.5,e],[c*.93,e*1.003],[c*.97,e*1.022],[c,e*1.028],[c+.0014,e*1.008],[c+.0014,e*1.008,J],[c*.97,e*.975,J],[c*.62,e*.968,J],[c*.6,e*.968,J]],K,52),q=3,C([a,v+c*.66,x],[0,1,0],[[.0016,e*.968],[4e-4,e*.95],[0,e*.72],[0,e*.4],[0,0]],re,36),q=2;let r=[.9,0,.43],g=(i,z,w)=>[a+r[0]*i-r[2]*z,v+w,x+r[2]*i+r[0]*z];for(let i of[-1,1]){j(Array.from({length:15},(z,w)=>{let d=R*w/14;return g(i*(e+.0015+.024*_(d)**.7),E(d)*.026,c*.7+.006*_(d))}),z=>.0034+8e-4*_(R*z),E0,8);for(let z of[-.026,.026])C(g(i*e*.965,z,c*.7),[r[0]*i,0,r[2]*i],[[0,.0088],[.003,.0086],[.0046,.007],[.005,.004],[.0062,.0034],[.0068,0]],E0,12)}q=41;let H=[.34,-.94],b=(i,z)=>[a+H[0]*i+.01,v+z,x+H[1]*i];j([b(-.02,c*.54),b(-.012,c*.6),b(0,c*.69),b(.05,c*.92),b(e*.985,c*1.075),b(.13,c*1.31),b(.176,c*1.55),b(.18,c*1.57)],i=>[.013,.012,.0058,.0044,.0045,.005,.0056,.002][Math.round(i*7)],g0,9,I(i=>i<.2?.35:.8),[0,1,0])}{let{x:a,y:v,z:x,r:e,h:c}=ie,u=[a,v,x];q=4,C(u,[0,1,0],[[0,0],[0,e*.84],[.002,e*.875],[.01,e*.9],[c*.3,e*.965],[c*.62,e],[c*.86,e*.985],[c*.915,e*.955],[c*.94,e*.985],[c*.975,e*1.045],[c,e*1.03],[c*1.008,e*.975],[c*.99,e*.915],[c*.9,e*.885],[c*.52,e*.9],[c*.5,0]],U0,44);for(let m of[-1,1])j(Array.from({length:9},(k,P)=>{let G=R*P/8;return[a+m*(e*.97+.013*_(G)),v+c*.7+E(G)*.017,x+.006*m]}),k=>.005+.0014*Z(E(R*k)),U0,8,I(1.5));let r=(m,k,P,G,S,B,D=g0)=>{q=42+m;let U=l0([_(P)*_(k),E(k),E(P)*_(k)*.55]).normalize(),r0=S.length-1,Q=[a-U.x*.05,v+c*.55,x-U.z*.045];return j(Array.from({length:r0+1},(l,y)=>Q.map((h,p)=>h+U.toArray()[p]*G*S[y][0])),l=>S[Math.round(l*r0)][1],D,12,I(B)),[Q,U,G]},g=m=>[[0,.0044],[.3,.0042],[.6,.0046],[.7,.006],[.76,m*.62],[.82,m*.93],[.88,m],[.94,m*.82],[.98,m*.45],[1,.001]],H=m=>m<.64?.92:.3;r(0,.3,-1.35,.245,g(.019),H),r(1,.13,-1.9,.268,g(.0215),H),r(2,.1,1.2,.262,[[0,.0044],[.55,.0044],[.68,.0058],[.72,.015],[.75,.0185],[.97,.0205],[.995,.0195],[1,.01]],m=>m<.4?.92:.17),r(3,.27,2,.24,g(.0165),H);let[b,i]=r(4,.3,1.35,.125,[[0,.005],[.1,.0062],[.75,.0052],[.88,.0072],[.97,.0068],[1,.003]],1,H0),[z,w]=v0(i),d=b.map((m,k)=>m+i.toArray()[k]*.122);for(let m=0;m<5;m++){let k=m*R/5+.2;j(Array.from({length:19},(P,G)=>{let S=G/18,B=-E(R*S)*(.0048+.0195*_(R*S)**.75),D=.094*_(R*S)**.8;return d.map((U,r0)=>U+i.toArray()[r0]*D+(z.toArray()[r0]*E(k)+w.toArray()[r0]*_(k))*B)}),85e-5,H0,4)}}{let{x:a,y:v,z:x,turn:e,a:c,b:u,h:r}=le,g=E(e),H=_(e);i0=([l,y,h])=>[a+g*l+H*h,v+y,x-H*l+g*h],q=5;let b=[[0,.004,0],[.002,.001,0],[r-.003,0,0],[r-8e-4,.001,0],[r,.0034,0],[r,.0034,0],[r,.06,0],[r,.094,1]];a0(b.length-1,56,(l,y,h,p)=>{let A=l*f0,L=5.5,s0=E(A),V=_(A),X=1/(Z(s0)**L+Z(V)**L)**(1/L),[Y,z0]=b[p],w0=o0(0,c-z0)*X*s0*(p===7?0:1),P0=o0(0,u-z0)*X*V*(p===7?0:1);t0([w0,Y,P0],w0,P0,ce)});let i=.092,z=.066,w=.071,d=.034,m=-.052,k=-.016,P=(l,y,h=1)=>{let p=E(l),A=_(l);return[(A<0?-.1*(1-Z(p)**3)*0:A**.92*w)*y*h,Z(p)**.82*Math.sign(p)*z*y*h]};q=6;let G=30,S=40,B=(l,y)=>{let h=Z((l+.012)*.86+y*.5),p=Z((l+.012)*.5-y*.86);return G0(h,p)};a0(G,S,(l,y,h,p)=>{let A=u0(-i,d,1-(1-y)**1),L=o0(0,1-(Z(A)/i)**2.5)**.5,[s0,V]=P(l*f0,L),X=o0(0,_(l*f0)),Y=B(A,V),z0=X>.25?-.0052*Math.exp(-((Y/.005)**2))+.003*Math.exp(-(((Y-.0105)/.0045)**2)):0,w0=.0016*_(A*90+1)*E(V*80)*X;t0([m+A,r+o0(0,s0+(z0+w0)*G0(1,L*1.6)),k+V],Y,X,W0)});let D=o0(0,1-(d/i)**2.5)**.5,U=(l,y,h)=>a0(3,S,(p,A,L,s0)=>{let[V,X]=P(p*f0,D,h),Y=[1,.955,.5,0][s0];t0(l(w*.42+(V-w*.42)*Y,X*Y),Y,p,y)});U((l,y)=>[m+d,r+l,k+y],_0,1);let r0=(l,y)=>{U((h,p)=>l(y,h,p),_0,.99),U((h,p)=>l(0,h,p),_0,.99),a0(1,S,(h,p,A,L)=>{let[s0,V]=P(h*f0,D,.99);t0(l(L*y,s0,V),.02,.7,W0)})};r0((l,y,h)=>[.028+y*.985,r+4e-4+l,.004+h*.92],.0105);{let y=E(.19),h=_(.19);r0((p,A,L)=>[.066+(A*y-p*h)*.985+.004,r+.001+A*h*.92+p*y,-.022+L*.92+A*.1],.0105)}q=7;let Q=.079;j([[-.11,r+.0062,Q],[-.108,r+.0062,Q],[-.075,r+.0064,Q],[-.03,r+.0066,Q-.001],[-.01,r+.0064,Q],[-.0085,r+.0064,Q]],l=>[.004,.0078,.0072,.008,.0074,.0058][Math.round(l*5)],g0+.5,10,I(.62),[0,1,0]);{let y=n.length/3;for(let h=0;h<=14;h++){let p=h/14,A=u0(-.009,.142,p),L=.0092*(1-.75*o0(0,p-.82)/.18*o0(0,p-.82)/.18);[[-L*.55,.003],[L,2e-4],[L,0],[-L*.55,.0014]].forEach(([V,X],Y)=>t0([A,r+.0042*(1-p*.55)+X,Q+V],Y/3,p,H0))}for(let h=0;h<14;h++)for(let p=0;p<4;p++){let A=y+h*4+p,L=y+h*4+(p+1)%4;T.push(A,L,L+4,A,L+4,A+4)}}for(let l=0;l<18;l++){q=60+l;let y=l*2.4,h=[.018+.03*b0(l)-.02*b0(l+9),r,.052*E(y)+.012],p=9e-4+.0015*b0(l+20)**2;C(h,[b0(l)-.5,1,b0(l+5)-.5],[[0,p*.5],[p*.7,p],[p*1.6,0]],_0,5)}i0=l=>l}let c0=new B0;c0.setAttribute("position",new $0(n,3)),c0.setAttribute("made",new $0(f,3)),c0.setAttribute("own",new $0(O,1)),c0.setIndex(T),c0.computeVertexNormals(),c0.computeBoundingSphere();let m0=new C0({side:T0});m0.name="cookware",m0.userData.noTone=!0,m0.customProgramCacheKey=()=>"cookware",m0.onBeforeCompile=a=>{a.uniforms.potInv=t,a.vertexShader=`uniform mat4 potInv; attribute vec3 made; attribute float own; varying vec4 vPot; varying vec3 vPotAt, vPotN, vPotEye;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPot = vec4(made, own); vPotN = normal; vPotAt = position; vPotEye = (potInv * vec4(cameraPosition, 1.)).xyz;`),a.fragmentShader=`varying vec4 vPot; varying vec3 vPotAt, vPotN, vPotEye;
`+me+he+a.fragmentShader.replace("#include <color_fragment>",`
 diffuseColor.rgb = cooked(vPotAt, vPotEye, normalize(vPotN + vec3(0., .0001, 0.)), vPot);`)};let O0=new M0(c0,m0);return O0.name="The cookware",O0}var ve=`

vec3 ckStory(vec3 c, vec3 n, vec3 look, vec3 key, vec3 pane, float gloss, float deep) {
  float turn = smoothstep(-.02, .38, dot(n, key)), grey = dot(c, vec3(.30, .59, .11)), out_ = 1. - clamp(-dot(look, n), 0., 1.); vec3 shade = max(mix(vec3(grey), c, 1.16), vec3(0.)) * vec3(.56, .47, .58);
  vec3 o = mix(shade, c * vec3(1.08, 1.02, .92), turn) * (.88 + .16 * n.y); o += (c * .8 + .05) * vec3(.62, .80, .95) * smoothstep(.52, .92, out_) * smoothstep(-.35, .55, dot(n, pane)) * .75;
  float mark = dot(n, normalize(normalize(key + pane * .6) - look)); return (o + gloss * vec3(1., .96, .86) * (smoothstep(.974, .990, mark) * .55 + smoothstep(.78, 1., mark) * .13)) * deep; }
`,me=A0+ve+F0+`
float ckHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float ckNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(ckHash(i), ckHash(i + vec2(1., 0.)), u.x), mix(ckHash(i + vec2(0., 1.)), ckHash(i + 1.), u.x), u.y); }

vec3 ckRoom(vec3 p, vec3 r, float rough) { float s = .10 + rough * .6; vec3 c = mix(vec3(.150, .085, .045), vec3(.560, .440, .290), smoothstep(-.22 - s, -.06 + s, r.y)); c = mix(c, vec3(.230, .140, .072), smoothstep(.52 - s, .62 + s, r.y)); return c + glazeLight(p, r, rough) * .62; }
vec3 ckGrain(vec3 q, vec3 dark, vec3 pale, float id) { float w = ckNoise(vec2(q.x * 30. + id, q.z * 260.)) * .6 + ckNoise(vec2(q.x * 12., q.z * 90.) + id) * .4; return mix(dark, pale, w); }
`,he=`
vec3 cooked(vec3 p, vec3 eye, vec3 n, vec4 m) {
  vec3 look = normalize(p - eye), c = vec3(.4), flat_ = cross(dFdx(p), dFdy(p)); if (dot(flat_, look) > 0.) flat_ = -flat_; if (dot(n, flat_) < 0.) n = -n;
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0014, .0048, px), shine = 0., rough = .3, metal = 0., thin = 0.; vec2 round_ = vec2(cos(m.x * 6.28318), sin(m.x * 6.28318));
  vec3 axis = id > 19. && id < 30. ? vec3(0., 0., 1.) : vec3(0., 1., 0.);
  if (kind < .5) {
    vec2 q = part > .1 ? p.xy / .0112 : vec2(m.x * 40., m.y / .0115); vec2 i, f; float best = 9.; for (int a = -1; a < 2; a++) for (int b2 = -1; b2 < 2; b2++) { vec2 w = floor(q) + vec2(float(a), float(b2)), o = q - w - .5 - .62 * (vec2(ckHash(w + id), ckHash(w + 9. + id)) - .5); if (dot(o, o) < best) { best = dot(o, o); i = w; f = o; } }
   
    vec3 t = normalize(cross(n, abs(n.y) > .9 ? vec3(0., 0., 1.) : axis) + vec3(.0001)), b = cross(n, t); n = normalize(n + (t * f.x + b * f.y + .20 * (t * (ckHash(i + 3.) - .5) + b * (ckHash(i + 5.) - .5))) * .085 * near);
    float old = ckNoise(p.xy * 38. + p.z * 21.); c = mix(vec3(.590, .205, .072), vec3(.720, .300, .120), old); c *= 1. + near * (.16 * (ckHash(i + 21.) - .5) + .26 * dot(f, vec2(-.55, .80)) * smoothstep(.55, .25, best) - .10 * smoothstep(.22, .42, best)); c = mix(c, vec3(.330, .130, .070), .45 * smoothstep(.62, .92, ckNoise(p.xy * 60. + p.z * 44. + 5.))); metal = 1.; rough = .17; }
  else if (kind < 1.5) { c = vec3(.500, .440, .350) * (.88 + .16 * ckNoise(p.xz * 70. + p.y * 50.)); c = mix(c, vec3(.420, .330, .240), .5 * smoothstep(.55, .9, ckNoise(p.xy * 34. + p.z * 30.))); metal = 1.; rough = .34; }
  else if (kind < 2.5) { c = vec3(.030, .029, .030) * (.8 + .5 * ckNoise(p.xy * 160. + p.z * 90.)); shine = .05; rough = .34; }
  else if (kind < 3.5) {
    c = mix(vec3(.022, .115, .300), vec3(.040, .190, .430), .5 + .5 * n.y); vec2 q = vec2(m.x * 74., m.y * 190.), i = floor(q); float s = ckHash(i + 3.); c = mix(c, vec3(.52, .58, .62), .60 * near * step(.93, s) * (1. - smoothstep(.10, .24, length(fract(q) - .3 - .4 * vec2(ckHash(i), ckHash(i + 7.)))))); shine = .055; rough = .08; }
  else if (kind < 4.5) { c = vec3(.700, .700, .690); metal = 1.; rough = .30; if (id > 45.) c *= 1.35; else { c = mix(vec3(.500, .570, .640), vec3(.900, .960, 1.), smoothstep(.16, .30, m.x)); rough = .16; } }
  else if (kind < 5.5) { c = part > .1 ? mix(vec3(.055, .024, .012), vec3(.135, .060, .026), ckNoise(vec2(m.x * 9., m.y * 220.))) : ckGrain(p.yxz * vec3(1., 1., 1.) + id * .37, vec3(.330, .180, .075), vec3(.640, .420, .215), id) * (id > 44.5 ? .72 : id > 43.5 ? 1.05 : id > 42.5 ? .80 : 1.); shine = part > .1 ? .035 : .014; rough = .40; if (id > 40.5 && id < 41.5 && p.y < 1.0915) c *= .5; }
  else if (kind < 6.5) {
    float h = (p.y - .950) / .128; bool in_ = h > .48 && dot(normalize(p.xz - vec2(5.080, -7.282) + .00001), n.xz) < -.2 || h < .56 && n.y > .9; float bare = 1. - smoothstep(.085, .10, h + .012 * sin(m.x * 25.) + .010 * ckNoise(round_ * 5.)); c = mix(vec3(.560, .500, .390), vec3(.650, .600, .480), ckNoise(round_ * 7. + h * 5.)); c = mix(c, vec3(.760, .690, .550), .6);
    float w = .030 + .010 * ckNoise(round_ * 4. + 8.), at = .60 + .010 * sin(m.x * 12.566 + 1.), band = smoothstep(w + .012, w, abs(h - at)); c = mix(c, vec3(.045, .095, .210), band * (.62 + .38 * ckNoise(vec2(m.x * 9., h * 160.)))); band = smoothstep(.012, .006, abs(h - .50 - .008 * sin(m.x * 12.566))); c = mix(c, vec3(.060, .115, .230), .8 * band); c = mix(c, vec3(.400, .270, .150), bare); shine = .045 * (1. - bare); rough = .16; if (in_) shine *= .2; if (in_) c = vec3(.560, .500, .390) * .30 + .55 * smoothstep(.70, 1., h); }
  else if (kind < 7.5) {
    float f = ckNoise(p.xz * 60.), g = ckNoise(p.xz * 210. + p.y * 160.), split = (1. - smoothstep(.0030, .0062, m.x)) * smoothstep(.25, .45, m.y) * (id > 5.5 && id < 6.5 ? 1. : 0.); c = mix(vec3(.350, .135, .034), vec3(.560, .270, .080), .55 * f + .45 * g); c = mix(c, vec3(.215, .070, .018), .65 * smoothstep(.0040, .0085, m.x) * (1. - smoothstep(.0100, .0170, m.x)) * m.y); c = mix(c, vec3(.700, .490, .235) * (.82 + .3 * g), split);
    c = mix(c, vec3(.790, .720, .590), .62 * smoothstep(.38, .78, f + .30 * (g - .5)) * smoothstep(.30, .75, m.y) * (1. - split)); shine = .012; rough = .5; n = normalize(n + .30 * near * (vec3(g, ckNoise(p.zx * 230.), ckNoise(p.xz * 190. + 7.)) - .5)); }
  else if (kind < 8.5) { vec2 q = (abs(n.y) > .7 ? p.xz : p.zy) * 330.; float hole = ckNoise(q) * .55 + ckNoise(q * 2.3 + 4.) * .45, near2 = 1. - smoothstep(.0016, .0060, px); c = vec3(.770, .640, .430) * (.94 + .10 * hole); c = mix(c, vec3(.520, .370, .195), near2 * .75 * smoothstep(.58, .82, hole)); c *= .93 + .12 * ckNoise(q * .16); c = mix(c, vec3(.420, .190, .060), smoothstep(.955, .985, m.x) * (id > 59. ? 0. : 1.)); thin = .1; }
  else if (kind < 9.5) { float w = ckNoise(vec2(m.x * 9., m.y * 60.) + 3.), g = ckNoise(vec2(m.x * 26., m.y * 420.)); c = mix(vec3(.270, .135, .050), vec3(.500, .300, .130), .5 * w + .5 * g); vec2 q = mat2(.93, .37, -.37, .93) * m.xy; c *= 1. - .22 * near * smoothstep(.80, .90, ckNoise(vec2(q.x * 700., q.y * 22.))) * step(.017, p.y - .950); shine = .018; rough = .42;
    vec2 l = vec2(m.x + .052, m.y + .016); c *= 1. - .55 * (1. - smoothstep(.86, 1.16, length(l / vec2(.092, .066)))) * smoothstep(.115, .080, l.x) * step(.0175, p.y - .950); }
  else if (kind < 10.5) {
    vec2 q = p.xz - vec2(5.850, -6.952); float r = length(q), a = atan(q.y, q.x), f = ckNoise(q * 90.); c = mix(vec3(.420, .100, .020), vec3(.560, .185, .036), f); c = mix(c, vec3(.300, .050, .012), smoothstep(.074, .085, r)); float curl = abs(r - .012 - .0062 * mod(a + 3.14159 + 1., 6.28318)); c = mix(c, vec3(.800, .640, .420), .85 * (1. - smoothstep(.0014, .0036, curl + .002 * f)) * step(r, .050));
    vec2 k = q * 150., i = floor(k); float s = ckHash(i + 2.); vec2 o = fract(k) - .5 - .5 * (vec2(ckHash(i + 4.), ckHash(i + 6.)) - .5); if (s > .84) c = mix(c, vec3(.090, .190, .030), 1. - smoothstep(.14, .24, length(o * mat2(cos(s * 90.), sin(s * 90.), -sin(s * 90.), cos(s * 90.)) * vec2(.7, 1.6)))); n = vec3(0., 1., 0.); n.xz += .05 * (vec2(f, ckNoise(q * 80. + 9.)) - .5); n = normalize(n); shine = .050; rough = .08; c *= .72 + .28 * smoothstep(.086, .060, r); }
  else { c = vec3(.780, .520, .190); metal = 1.; rough = .24; }

  vec3 key = normalize(vec3(3.4, 2.9, -2.6) - p), pane = normalize(vec3(4.9, 1.9, -7.55) - p);

  float gas = max(1. - smoothstep(.086, .096, length(p.xz - vec2(5.470, -7.212))), 1. - smoothstep(.090, .100, length(p.xz - vec2(5.850, -6.952)))) * smoothstep(1.0580, 1.0390, p.y) * smoothstep(1.0300, 1.0370, p.y); vec3 lit_ = vec3(.010, .065, .150) * gas * (.30 + .70 * max(-n.y, 0.));
  if (metal > .5) return gouacheMetal(c, p, n, look, key, pane, kind > .5 && kind < 1.5 ? (id < 19. ? .60 : .92) : 1.) + lit_;
  return gouache(c, p, n, look, key, pane, kind < 2.5 ? .2 : min(shine * 9., .7), 1.) + lit_;
}
`;export{xe as a,ue as b,Y0 as c,ze as d,A0 as e,we as f,F0 as g,se as h,ne as i,Te as j,Ce as k,ve as l,me as m,$e as n,qe as o,oe as p,te as q,_e as r,$ as s,Ae as t,Ge as u};
