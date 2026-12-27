import{d as oe}from"./chunk-RY3GLQPK.js";import{Ba as P0,Ca as X0,Da as ee,g as J0,oa as O0,xa as Q0}from"./chunk-3CJ6TN35.js";var F0=[[2,.55,-1.98,3.355,.35,.535],[2,.55,-1.92,1.185,.35,.485],[2,.55,2.23,3.455,.35,.535],[2,.55,5.84,1.14,.35,.49],[2,.55,5.85,3.42,.35,.53],[2,-7.59,-1.63,3.45,.48,.6],[2,-7.59,4.665,1.45,.935,.48],[2,-7.59,4.67,3.45,.48,.6],[0,7.72,-3.52,5.57,.38,.55]],_0=t=>t.toFixed(3),We=`
float sheenSpan(float x, float half_, float soft) { return smoothstep(-soft, soft, x + half_) - smoothstep(-soft, soft, x - half_); }



float sheenOpen(vec3 p, vec3 r, float rough) {
  float up = (2.78 - p.y) / (r.y + .00001), soft = .05 + max(up, 0.) * rough * .45; return up > 0. ? smoothstep(.9 - soft, .9 + soft, p.x + r.x * up) : 1.;
}
vec3 floorSheen(vec3 p, vec3 eye, vec2 tilt, float rough) {
  vec3 look = p - eye; float far_ = length(look); look /= max(far_, .001);
  vec3 r = normalize(vec3(look.x + tilt.x, abs(look.y), look.z + tilt.y));
  float face = clamp(abs(look.y), 0., 1.), turned = .035 + .72 * pow(1. - face, 5.);
  float got = 0., t, flat_ = 1. / max(length(r.xz), .001); vec2 h, soft;
  ${F0.map(([t,e,p,_,A,$])=>`
  t = (${_0(e)} - p.${t?"z":"x"}) / (r.${t?"z":"x"} + ${e>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${t?"x":"z"} + r.${t?"x":"z"} * t, p.y + r.y * t); soft = vec2(.05) + t * rough * vec2(.22, .55);
    got += smoothstep(.16, .56, abs(r.${t?"z":"x"}) * flat_) * sheenSpan(h.x - ${_0(p)}, ${_0(A)}, soft.x) * sheenSpan(h.y - ${_0(_)}, ${_0($)}, soft.y)${_>2.78?" * sheenOpen(p, r, rough)":""}; }`).join("")}
  return vec3(.84, .93, 1.) * (got * turned);
}
`;var he=[{y:.537,x:[-3.16,-.74],z:[-6.7,-3.9],rim:.14,kind:"stripe"},{y:.537,x:[4.5,7.2],z:[-2.5,-.34],rim:.16,kind:"kilim"},{y:2.817,x:[-3.4,-1.32],z:[-5.92,-3.3],rim:.036,kind:"rush"},{y:2.817,x:[-2.36,-.26],z:[-7.32,-6],rim:.1,kind:"blanket"},{y:2.817,x:[-2.3,-.4],z:[-2.75,-1.62],rim:.1,kind:"pile"}],de=["kilim","stripe","pile","rush","blanket"],q0=[[.205,.05,.032],[.026,.034,.062],[.47,.375,.245],[.33,.15,.042],[.1,.024,.02]],v0={oat:[.42,.345,.235],moss:[.176,.2,.122],blue:[.17,.205,.222],ivory:[.52,.44,.305],heather:[.285,.24,.165],rush:[.42,.362,.215],bound:[.085,.11,.07],slate:[.105,.148,.178]},D0=[[.17,.47,"moss"],[.58,.73,"blue"],[.84,1.14,"moss"]],Z=t=>t.toFixed(3),t0=t=>`vec3(${t.map(Z).join(", ")})`,Ke=`
float rugHash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float rugCell(vec2 i) { vec3 q = fract(vec3(i.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float rugNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(rugCell(i), rugCell(i + vec2(1., 0.)), u.x), mix(rugCell(i + vec2(0., 1.)), rugCell(i + 1.), u.x), u.y); }

float rugThread = 1.;

vec3 rugWool(vec3 p, float foot, vec3 plain) {
  vec4 at = vec4(0.); float rim = 0., kind = 0.;
  ${he.map(({y:t,x:e,z:p,rim:_,kind:A})=>`if (abs(p.y - ${Z(t)}) < .020 && p.x > ${Z(e[0]-.003)} && p.x < ${Z(e[1]+.003)} && p.z > ${Z(p[0]-.003)} && p.z < ${Z(p[1]+.003)}) {
    at = vec4(${Z((e[0]+e[1])/2)}, ${Z((p[0]+p[1])/2)}, ${Z((e[1]-e[0])/2)}, ${Z((p[1]-p[0])/2)}); rim = ${Z(_)}; kind = ${Z(de.indexOf(A))}; }`).join(`
  else `)}
  if (rim == 0.) return plain;
  const vec3 field = ${t0(q0[0])}, dark = ${t0(q0[1])}, pale = ${t0(q0[2])}, warm = ${t0(q0[3])}, deep = ${t0(q0[4])};
  vec2 q = p.xz - at.xy, half_ = at.zw;
  if (half_.x > half_.y) { q = q.yx; half_ = half_.yx; }

  q += (kind > 1.5 ? .0012 : .0035) * vec2(sin(q.y * 9. + at.x) + .5 * sin(q.y * 31.), sin(q.x * 8. + at.y) + .5 * sin(q.x * 27.));
  vec2 a = half_ - abs(q); a = max(a, 0.); float d = min(a.x, a.y), w = max(foot * .8, .0012), near = 1. - smoothstep(.0016, .0060, foot);
  vec3 c = field;

  float row = q.y / .061, k = floor(row); float drift = mix(rugHash(k + at.x), rugHash(k + 1. + at.x), smoothstep(.2, .8, row - k)) - .5;
  if (kind > 1.5 && kind < 2.5) {
    rugThread = 0.; float lean = rugNoise(q * vec2(3.1, 2.3) + 4.), tuft = rugCell(floor(q / .011 + .8 * rugNoise(q * 60.))) - .5, lock_ = rugNoise(q * vec2(46., 30.)) - .5, waver = .010 * (rugNoise(q * 24.) - .5);
    c = mix(${t0(v0.ivory)}, ${t0(v0.heather)}, .80 * smoothstep(.017 + w, .010, abs(d - .135 + waver)));
    c *= (.90 + .20 * smoothstep(.30, .70, lean)) * (1. + .24 * lock_ * near + .24 * tuft * (1. - smoothstep(.0020, .0050, foot))) * mix(.62, 1., smoothstep(0., .022, d));
    return c; }
  if (kind > 2.5 && kind < 3.5) {
    rugThread = .15; float stalk = q.y / .0075, i = floor(stalk), tone = rugHash(i + 3.) - .5, warp_ = abs(fract(q.x / .021) - .5) * 2.;
    c = ${t0(v0.rush)} * mix(vec3(1.), vec3(.88, .97, .80), smoothstep(.35, .75, rugNoise(q * vec2(.9, 2.6) + 7.)));
    c *= 1. + near * (.13 * tone - .10 * smoothstep(.55, 1., abs(fract(stalk) - .5) * 2.) - .07 * smoothstep(.80, 1., warp_)) + .05 * drift;
    c = mix(${t0(v0.bound)} * (.94 + .12 * rugNoise(q * 90.)), c, smoothstep(rim - w, rim + w, a.x)); c *= mix(.72, 1., smoothstep(.0, .008, abs(a.x - rim) + .002)) * mix(.70, 1., smoothstep(0., .010, a.y));
    return c; }
  if (kind > .5) {
    if (kind < 1.5) {
      float s = abs(q.y); c = ${t0(v0.oat)};
      ${D0.map(([t,e,p])=>`c = mix(c, ${t0(v0[p])}, smoothstep(${Z(t)} - w, ${Z(t)} + w, s) * (1. - smoothstep(${Z(e)} - w, ${Z(e)} + w, s)));`).join(`
      `)} }
    else {
      c = ${t0(v0.slate)}; float line = max((1. - smoothstep(.0085 - w * .5, .0085 + w * .5, abs(a.y - .150))) * min(1., .016 / w), (1. - smoothstep(.0045 - w * .5, .0045 + w * .5, abs(a.y - .182))) * min(1., .009 / w)); c = mix(c, ${t0(v0.oat)}, .85 * line); }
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
`;var te=t=>`vec3(${v0[t].map(e=>e.toFixed(3)).join(", ")})`,xe={x_appliance:[.045,.34],x_gloss_black:[.05,.022,0,.06],x_wood_dark_v:[.026,.42],x_paint:[.022,.36],x_scene:[.045,.06,.96],tansu_0:[.02,.4],piano_0:[.028,.27],x_iron:[.03,.42],chabudai_0:[.024,.34]},ue=new Set(["chabudai_0","tansu_0","piano_0","x_wood_dark_v"]),ge="mix(vec3(.80, .52, .27), .92 * outgoingLight / max(max(outgoingLight.r, outgoingLight.g), .02), .72)",ye=[[1.526,2.6,-5.605,1],[2.086,3.7,-.665,1],[5.85,2.24,-1.425,1],[4.575,1.84,-5.285,.8],[5.315,1.84,-5.285,.8],[-4.314,1.6,-.7,.7],[-3.514,4.205,-6.6,.9],[.55,1.89,.194,.7],[-3.402,2.18,-7.2,.9],[-.822,1.96,-7.2,.9],[-4,3.32,-4.7,.8]],S0=[[0,-9,0],[0,-9,0]],Je={pantry:{coat:[.026,.4],not:[[[7.1,1.7,-5.3],[7.5,1.9,-4.87]],[[7.1,.6,-4.2],[7.5,.95,-3.8]]]},kitchen:{coat:[.045,.24],not:[[[.7,0,-7.7],[2.3,.3,-7.3]],S0]},washroom:{coat:[.055,.15],not:[[[-3.6,.5,-7.4],[-3.1,1.1,-6.9]],S0]},pulls:{coat:[.16,.24],not:[S0,S0]},table:{coat:[.05,.18],not:[[[-9,-9,-9],[9,.835,9]],S0]}},b0={y:2.78,x:.9},T0=[-3.1,2.6,-5.4],be=([t,e,p])=>t<T0[0]&&e<T0[1]&&p<T0[2],M=t=>t.toFixed(3),R0=`
float glazeSpan(float x, float half_, float soft) { return smoothstep(-soft, soft, x + half_) - smoothstep(-soft, soft, x - half_); }
bool glazeShut(vec3 p, vec3 r, float t) {
  float up = (${M(b0.y)} - p.y) / (r.y + (r.y < 0. ? -.00001 : .00001));
  return up > .0 && up < t && p.x + r.x * up < ${M(b0.x)};
}
float glazeOpen(vec3 p, vec3 r, float rough, float above) {
  if ((p.y < ${M(b0.y)}) != (above > .5)) return 1.;
  float up = (${M(b0.y)} - p.y) / (r.y + (r.y < 0. ? -.00001 : .00001)), soft = .015 + max(up, 0.) * rough * .3;
  return up > 0. ? smoothstep(${M(b0.x)} - soft, ${M(b0.x)} + soft, p.x + r.x * up) : 1.;
}
vec3 glazeLight(vec3 p, vec3 r, float rough) {
  float got = 0., t; vec2 h, soft; vec3 lamp = vec3(0.), d; bool cell = all(lessThan(p, vec3(${T0.map(M).join(", ")})));
  if (!cell) {  ${F0.map(([t,e,p,_,A,$])=>`
  t = (${M(e)} - p.${t?"z":"x"}) / (r.${t?"z":"x"} + ${e>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${t?"x":"z"} + r.${t?"x":"z"} * t, p.y + r.y * t) - vec2(${M(p)}, ${M(_)}); soft = vec2(.012 + t * rough * .30);
    if (abs(h.x) < ${M(A)} + soft.x && abs(h.y) < ${M($)} + soft.y)
      got += glazeOpen(p, r, rough, ${_>b0.y?"1.":"0."}) * glazeSpan(h.x, ${M(A)}, soft.x) * glazeSpan(h.y, ${M($)}, soft.y) * (1. - glazeSpan(h.x, .022, soft.x)) * (1. - glazeSpan(h.y, .022, soft.y)) * (.72 + .28 * smoothstep(-${M($)}, ${M($)}, h.y)); }`).join("")}
  }
  float tight = 2. / (.0009 + rough * rough * rough * .55);
  ${ye.map(([t,e,p,_])=>`
  if (${be([t,e,p])?"":"!"}cell) { d = vec3(${M(t)}, ${M(e)}, ${M(p)}) - p; t = length(d); d /= t;
  if (dot(r, d) > .6 && !glazeShut(p, d, t)) lamp += vec3(1., .66, .36) * (smoothstep(.60, .88, dot(r, d)) * mix(.42, 1., smoothstep(.10, .60, t)) * ${M(_)} * exp((dot(r, d) - 1.) * tight / (1. + .02 * tight / t)) / (.35 + .30 * t)); }`).join("")}
  return vec3(.80, .92, 1.) * got * 5.2 + lamp * 7.5 * (1. - .75 * rough);
}
vec3 glazed(vec3 p, vec3 eye, vec3 n, vec3 coat, float light) {
  vec3 a = abs(n); if (coat.z > .5) n = a.x > max(a.y, a.z) ? vec3(n.x, 0., 0.) : a.y > a.z ? vec3(0., n.y, 0.) : vec3(0., 0., n.z);
  vec3 look = normalize(p - eye); n = normalize(n); if (dot(n, look) > 0.) n = -n;
  float face = clamp(-dot(n, look), 0., 1.), turned = coat.x + (1. - coat.x) * pow(1. - face, 5.) * (1. - .8 * coat.y);
  return glazeLight(p + n * .004, reflect(look, n), coat.y) * turned * (.12 + .88 * smoothstep(.004, .09, light));
}
`,ze=`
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
  float down = r.y < -.001 ? (.52 - p.y) / r.y : 60.; if (down < t) { vec3 q = p + r * down; vec3 board = vec3(.170, .080, .033) * (.8 + .3 * fract(floor(q.z / .11) * .618)); float rug = inside(q.x, -3.16, -.74, .02) * inside(q.z, -6.70, -3.90, .02), s = abs(q.z + 5.30); vec3 wool = ${te("oat")};
    ${D0.map(([t,e,p])=>`wool = mix(wool, ${te(p)}, inside(s, ${t.toFixed(3)}, ${e.toFixed(3)}, .02));`).join(" ")} c = vec4(mix(board, wool * .62, rug), 1.); }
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
`,ce={x_appliance:{from:-6.752,to:-6.785}},ke=({from:t,to:e})=>`if (vGlazeAt.z > ${M(t)} && vGlazeAt.x > 5.26 && vGlazeAt.x < 6.06 && vGlazeAt.y < .95) { vec2 in_ = min(vGlazeAt.xy - vec2(5.270, .186), vec2(6.050, .938) - vGlazeAt.xy); outgoingLight *= vec3(1.07, .985, .775) * mix(vec3(.93, .89, .82), vec3(1.), smoothstep(.0, .075, min(in_.x, in_.y))); }

        { vec2 rim_ = abs(vGlazeAt.xy - vec2(5.660, .460)) - vec2(.340, .220); float out_ = max(rim_.x, rim_.y); if (out_ < .012 && vGlazeAt.z > -6.7460) outgoingLight = min(outgoingLight, mix(vec3(.150, .108, .062), vec3(4.), max(smoothstep(.0008, .0060, out_), smoothstep(.0012, .0040, -out_) * step(-6.7318, vGlazeAt.z)))); }
        outgoingLight *= mix(vec3(1.), vec3(.0100, .0074, .0050), 1. - smoothstep(${M(e)}, ${M(t)}, vGlazeAt.z));`;function Qe(t,e,p=xe[t.name],_=1,A=null,$=ue.has(t.name)){if(!p||t.userData.glazed)return t;t.userData.glazed=!0;let Y=ce[t.name]?ke(ce[t.name]):"";t.userData.finish=(t.userData.finish?t.userData.finish+"-":"")+"glaze"+(A?"-batch":"")+($?"-oiled":"")+(Y?"-gap":""),p[3]&&t.color.multiplyScalar(p[3]);let J=t.onBeforeCompile,I=t.customProgramCacheKey?.bind(t),O=I?I():"",Q={value:{x:p[0],y:p[1],z:p[2]||0,w:p[3]||1}},B=A&&{value:new Float32Array(A.flat(2))},K=A?`
        for (int i = 0; i < 4; i += 2) if (all(greaterThan(vGlazeAt, uPlain[i])) && all(lessThan(vGlazeAt, uPlain[i + 1]))) light = -1.;`:"";return t.onBeforeCompile=(U,r0)=>{J?.call(t,U,r0),U.uniforms.glazeInv=e,U.uniforms.uCoat=Q,U.uniforms.uGlazeGain={value:_},B&&(U.uniforms.uPlain=B),U.vertexShader=`uniform mat4 glazeInv; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+U.vertexShader.replace("#include <project_vertex>",`
      { mat4 g = glazeInv * modelMatrix; vGlazeAt = (g * vec4(transformed, 1.)).xyz; vGlazeN = mat3(g) * normal; vGlazeEye = (glazeInv * vec4(cameraPosition, 1.)).xyz; }
      #include <project_vertex>`),U.fragmentShader=(B?`uniform vec3 uPlain[4];
`:"")+`uniform vec4 uCoat; uniform float uGlazeGain; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+R0+(p[3]?ze:"")+U.fragmentShader.replace("#include <opaque_fragment>",`
      ${Y}
      { vec3 coat = ${t.userData.coat||"uCoat.xyz"}, bend = fwidth(vGlazeN); float was = coat.y; coat.y = min(1., sqrt(coat.y * coat.y + min(.20, .5 * dot(bend, bend))));
        float light = dot(outgoingLight, vec3(.3, .6, .1));
        #if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
          light = max(light, dot(diffuse * vColor.rgb, vec3(.3, .6, .1)));
        #endif${K}
        ${p[3]?`vec4 kept = vec4(0.); float bare = 1.; { vec3 look = normalize(vGlazeAt - vGlazeEye), n = normalize(vGlazeN); if (dot(n, look) > 0.) n = -n; if (vGlazeAt.y > .6) { kept = darkRoom(vGlazeAt, reflect(look, n)); bare = 1. - kept.a; outgoingLight += kept.rgb * KEPT_WARM * (.24 + 1.2 * dot(kept.rgb, vec3(.333))) * (.026 + .5 * pow(1. - clamp(-dot(n, look), 0., 1.), 5.)) * uGlazeGain; } }
        `:""}        if (light >= 0.) outgoingLight += ${$?ge+" * ":""}glazed(vGlazeAt, vGlazeEye, vGlazeN, coat, light / uCoat.w) * ${p[3]?"bare * ":""}(uGlazeGain * (1. - fract(coat.z)) * was / max(coat.y, .001));
      }
      #include <opaque_fragment>`)},t.customProgramCacheKey=()=>`${O}|glaze${A?"-batch":""}${$?"-oiled":""}${Y?"-gap":""}`,t}var ae=`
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
`;var{sin:T,cos:j,PI:a0,min:U0,max:h0,abs:i0,hypot:se,sqrt:we}=Math,z0=a0*2,A0=(t,e,p)=>t+(e-t)*p,c0=0,f0=1,o0=2,W0=3,j0=4,N0=5,re=6,ne=7,C0=8,$e=9,_e=10,K0=11,qe={x:5.47,y:1.0385,z:-7.212,r:.084},Se={x:5.85,y:1.0385,z:-6.952,r:.088,h:.076},Ae={x:5.08,y:.95,z:-7.282,r:.063,h:.128},Ne={x:6.22,y:.95,z:-7.052,turn:.0997,a:.172,b:.094,h:.018},Ge=[[4.65,1.985,-5.4625,.066,1],[5.25,1.985,-5.4625,.066,1],[3.2695,1.0525,-7.351,.076,-1],[3.5695,1.0525,-7.351,.076,1]],Le={y:1.326,r:.004},G0={y:2.2,z:-5.48,r:.022},ao=(t,e,p,_)=>t==="brass_pan_01"||t==="utensil_crock_0"||t==="bread_board_0"||t.startsWith("vintage_electric_kettle")||t==="brass_pot_02"&&_<-6.5||t==="x_iron"&&i0(_+5.48)<.006&&p>2.125&&p<2.185&&(i0(e-4.65)<.006||i0(e-5.25)<.006),L0=t=>{let e=T(t*127.1+311.7)*43758.5453;return e-Math.floor(e)};function so(t){let e=[],p=[],_=[],A=[],$=0,Y=n=>n,J=(n,b,k,o)=>{let i=Y(n);return e.push(i[0],i[1],i[2]),p.push(b,k,o),_.push($),e.length/3-1},I=(n,b,k)=>{let o=e.length/3;for(let i=0;i<=n;i++)for(let S=0;S<=b;S++)k(S/b,i/n,S,i);for(let i=0;i<n;i++)for(let S=0;S<b;S++){let l=o+i*(b+1)+S;A.push(l,l+1,l+b+2,l,l+b+2,l+b+1)}},O=n=>new O0(...n),Q=(n,b=[.31,.17,.93])=>{let k=O(b),o=k.addScaledVector(n,-n.dot(k)).normalize();return[o,new O0().crossVectors(n,o)]},B=(n,b,k,o,i,S=null)=>{let l=O(b).normalize(),[f,g]=Q(l,i0(l.z)>.9?[1,0,0]:[0,0,1]),m=0;I(k.length-1,i,(c,v,x,d)=>{let[y,N,H]=k[d];!x&&d&&(m+=se(y-k[d-1][0],N-k[d-1][1]));let G=c*z0,E=N*(S?S(G,d/(k.length-1)):1),P=j(G)*E,L=T(G)*E;J([n[0]+l.x*y+f.x*P+g.x*L,n[1]+l.y*y+f.y*P+g.y*L,n[2]+l.z*y+f.z*P+g.z*L],c,m,H??o)})},K=(n,b,k,o=6,i=null,S)=>{let l=n.length-1,f=new O0,g=0,m=null;I(l,o,(c,v,x,d)=>{x||(f.copy(O(n[U0(l,d+1)])).sub(O(n[h0(0,d-1)])).normalize(),m=Q(f,S),d&&(g+=se(...n[d].map((P,L)=>P-n[d-1][L]))));let y=c*z0,N=(typeof b=="function"?b(d/l):b)*(i?i(y,d/l):1),H=j(y)*N,G=T(y)*N,E=n[d];J([E[0]+m[0].x*H+m[1].x*G,E[1]+m[0].y*H+m[1].y*G,E[2]+m[0].z*H+m[1].z*G],c,g,k)})},U=n=>(b,k)=>{let o=typeof n=="function"?n(k):n;return 1/we((j(b)/o)**2+T(b)**2)};Ge.forEach(([n,b,k,o,i],S)=>{$=20+S;let l=o/.066,f=.036*l,g=[n,b,k+i*f/2],m=[0,0,-i];B(g,m,[[0,0,c0+.5],[0,o*.36,c0+.5],[0,o*.7,c0+.5],[.0012,o*.755,c0+.5],[.0012,o*.755,c0],[.0045,o*.8,c0],[f*.5,o*.9,c0],[f*.92,o*.985,c0],[f*.97,o*1.012,c0],[f,o*1.018,c0],[f+.0012,o,c0],[f+.0012,o,f0],[f*.95,o*.965,f0],[f*.5,o*.872,f0],[.006,o*.765,f0],[.0034,o*.7,f0],[.003,o*.36,f0],[.003,0,f0]],c0,40);let c=S<2,v=c?2.158:Le.y,x=k-i*(f/2-.003)*.96,d=x+(c?.003:.002),y=b+o*.93;K([[n,y-.012,x-i*-.004],[n,y+.002,x],[n,y+.016,d],[n,A0(y,v,.5),d],[n,v-.016,d],[n,v-.0085,d]],N=>[.0085,.0085,.0058,.0046,.005,.0066][Math.round(N*5)]*(c?.92:1),o0,10,U(.26)),B([n,v,d-.0014],[0,0,1],[[0,.0088],[0,.0088],[0,.005],[0,.005],[.0028,.005],[.0028,.005],[.0028,.0088],[.0028,.0088],[0,.0088]],o0,18);for(let N of[-.0042,.0042])B([n+N*l,y-.004,x+.0012],[0,0,1],[[0,.0024],[.0012,.0023],[.002,.0014],[.0022,0]],K0,8);c&&K(Array.from({length:23},(N,H)=>{let G=H/22,E=G0.r+.0026;if(G<.5){let R=a0*(1.12-G*2*1.12);return[n,G0.y+T(R)*E,G0.z+j(R)*E]}let P=(G-.5)*2,L=a0+h0(0,P-.35)/.65*a0*1.25;return P<.35?[n,A0(G0.y,v+2e-4,P/.35),A0(G0.z+E,d-.007,(P/.35)**2.6)]:[n,v-2e-4+T(L)*.007*1.02,d+j(L)*.007]}),.0019,o0,6,null,[1,0,0])});{let{x:n,y:b,z:k,r:o}=qe,i=[n,b,k],S=[-.93,0,.36],l=(c,v,x=0)=>[n+S[0]*c-S[2]*x,b+v,k+S[2]*c+S[0]*x];$=1,B(i,[0,1,0],[[0,0,o0],[0,.078,o0],[.0012,.0805,o0],[.0045,.0815,o0],[.0045,.0815],[.012,o],[.028,o*.995],[.046,o*.955],[.066,o*.87],[.086,o*.745],[.102,o*.622],[.113,o*.548],[.118,o*.535],[.118,o*.535,o0],[.12,o*.56,o0],[.1222,o*.552,o0],[.1222,o*.552,W0],[.1262,o*.5],[.133,o*.39],[.1385,o*.245],[.1405,o*.13],[.1412,.004]],W0,44),B([n,b+.1405,k],[0,1,0],[[0,.0062],[.003,.0046],[.007,.005],[.011,.0092],[.016,.0104],[.02,.0082],[.0225,.003],[.0228,0]],N0+.5,16);let f=[[.06,.04],[.08,.05],[.095,.066],[.105,.085],[.114,.105],[.127,.121],[.141,.128]].map(([c,v])=>l(c,v)),g=[.02,.0175,.0142,.0118,.0102,.0092,.0098];K(f,c=>g[Math.round(c*6)],W0,14),K([l(.139,.1272),l(.1425,.1288),l(.143,.129),l(.139,.1275)],c=>[.01,.0105,.0082,.0076][Math.round(c*3)],o0,14);for(let c of[-1,1])B(l(c*.046,.112),[S[0]*c,.55,S[2]*c],[[0,.0085],[.003,.0078],[.006,.005],[.0075,0]],o0,10);let m=Array.from({length:25},(c,v)=>{let x=a0*v/24;return l(j(x)*.0545*(1+.1*T(x)),.1155+.108*T(x)**.62)});K(m,.0022,o0,7),B(l(-.029,.2235),S,[[0,.0042],[.002,.0072],[.006,.0078],[.011,.0066],[.029,.0088],[.047,.0066],[.052,.0078],[.056,.0072],[.058,.0042]],N0+.5,14)}{let{x:n,y:b,z:k,r:o,h:i}=Se,S=[n,b,k];$=2,B(S,[0,1,0],[[.001,0,o0],[.001,o*.88,o0],[.001,o*.88],[.0045,o*.965],[.012,o*.992],[i*.5,o],[i*.93,o*1.003],[i*.97,o*1.022],[i,o*1.028],[i+.0014,o*1.008],[i+.0014,o*1.008,f0],[i*.97,o*.975,f0],[i*.62,o*.968,f0],[i*.6,o*.968,f0]],c0,52),$=3,B([n,b+i*.66,k],[0,1,0],[[.0016,o*.968],[4e-4,o*.95],[0,o*.72],[0,o*.4],[0,0]],_e,36),$=2;let l=[.9,0,.43],f=(c,v,x)=>[n+l[0]*c-l[2]*v,b+x,k+l[2]*c+l[0]*v];for(let c of[-1,1]){K(Array.from({length:15},(v,x)=>{let d=a0*x/14;return f(c*(o+.0015+.024*T(d)**.7),j(d)*.026,i*.7+.006*T(d))}),v=>.0034+8e-4*T(a0*v),K0,8);for(let v of[-.026,.026])B(f(c*o*.965,v,i*.7),[l[0]*c,0,l[2]*c],[[0,.0088],[.003,.0086],[.0046,.007],[.005,.004],[.0062,.0034],[.0068,0]],K0,12)}$=41;let g=[.34,-.94],m=(c,v)=>[n+g[0]*c+.01,b+v,k+g[1]*c];K([m(-.02,i*.54),m(-.012,i*.6),m(0,i*.69),m(.05,i*.92),m(o*.985,i*1.075),m(.13,i*1.31),m(.176,i*1.55),m(.18,i*1.57)],c=>[.013,.012,.0058,.0044,.0045,.005,.0056,.002][Math.round(c*7)],N0,9,U(c=>c<.2?.35:.8),[0,1,0])}{let{x:n,y:b,z:k,r:o,h:i}=Ae,S=[n,b,k];$=4,B(S,[0,1,0],[[0,0],[0,o*.84],[.002,o*.875],[.01,o*.9],[i*.3,o*.965],[i*.62,o],[i*.86,o*.985],[i*.915,o*.955],[i*.94,o*.985],[i*.975,o*1.045],[i,o*1.03],[i*1.008,o*.975],[i*.99,o*.915],[i*.9,o*.885],[i*.52,o*.9],[i*.5,0]],re,44);for(let y of[-1,1])K(Array.from({length:9},(N,H)=>{let G=a0*H/8;return[n+y*(o*.97+.013*T(G)),b+i*.7+j(G)*.017,k+.006*y]}),N=>.005+.0014*i0(j(a0*N)),re,8,U(1.5));let l=(y,N,H,G,E,P,L=N0)=>{$=42+y;let R=O([T(H)*T(N),j(N),j(H)*T(N)*.55]).normalize(),X=E.length-1,W=[n-R.x*.05,b+i*.55,k-R.z*.045];return K(Array.from({length:X+1},(s,z)=>W.map((r,h)=>r+R.toArray()[h]*G*E[z][0])),s=>E[Math.round(s*X)][1],L,12,U(P)),[W,R,G]},f=y=>[[0,.0044],[.3,.0042],[.6,.0046],[.7,.006],[.76,y*.62],[.82,y*.93],[.88,y],[.94,y*.82],[.98,y*.45],[1,.001]],g=y=>y<.64?.92:.3;l(0,.3,-1.35,.245,f(.019),g),l(1,.13,-1.9,.268,f(.0215),g),l(2,.1,1.2,.262,[[0,.0044],[.55,.0044],[.68,.0058],[.72,.015],[.75,.0185],[.97,.0205],[.995,.0195],[1,.01]],y=>y<.4?.92:.17),l(3,.27,2,.24,f(.0165),g);let[m,c]=l(4,.3,1.35,.125,[[0,.005],[.1,.0062],[.75,.0052],[.88,.0072],[.97,.0068],[1,.003]],1,j0),[v,x]=Q(c),d=m.map((y,N)=>y+c.toArray()[N]*.122);for(let y=0;y<5;y++){let N=y*a0/5+.2;K(Array.from({length:19},(H,G)=>{let E=G/18,P=-j(a0*E)*(.0048+.0195*T(a0*E)**.75),L=.094*T(a0*E)**.8;return d.map((R,X)=>R+c.toArray()[X]*L+(v.toArray()[X]*j(N)+x.toArray()[X]*T(N))*P)}),85e-5,j0,4)}}{let{x:n,y:b,z:k,turn:o,a:i,b:S,h:l}=Ne,f=j(o),g=T(o);Y=([s,z,r])=>[n+f*s+g*r,b+z,k-g*s+f*r],$=5;let m=[[0,.004,0],[.002,.001,0],[l-.003,0,0],[l-8e-4,.001,0],[l,.0034,0],[l,.0034,0],[l,.06,0],[l,.094,1]];I(m.length-1,56,(s,z,r,h)=>{let q=s*z0,w=5.5,F=j(q),D=T(q),e0=1/(i0(F)**w+i0(D)**w)**(1/w),[V,n0]=m[h],p0=h0(0,i-n0)*e0*F*(h===7?0:1),m0=h0(0,S-n0)*e0*D*(h===7?0:1);J([p0,V,m0],p0,m0,$e)});let c=.092,v=.066,x=.071,d=.034,y=-.052,N=-.016,H=(s,z,r=1)=>{let h=j(s),q=T(s);return[(q<0?-.1*(1-i0(h)**3)*0:q**.92*x)*z*r,i0(h)**.82*Math.sign(h)*v*z*r]};$=6;let G=30,E=40,P=(s,z)=>{let r=i0((s+.012)*.86+z*.5),h=i0((s+.012)*.5-z*.86);return U0(r,h)};I(G,E,(s,z,r,h)=>{let q=A0(-c,d,1-(1-z)**1),w=h0(0,1-(i0(q)/c)**2.5)**.5,[F,D]=H(s*z0,w),e0=h0(0,T(s*z0)),V=P(q,D),n0=e0>.25?-.0052*Math.exp(-((V/.005)**2))+.003*Math.exp(-(((V-.0105)/.0045)**2)):0,p0=.0016*T(q*90+1)*j(D*80)*e0;J([y+q,l+h0(0,F+(n0+p0)*U0(1,w*1.6)),N+D],V,e0,ne)});let L=h0(0,1-(d/c)**2.5)**.5,R=(s,z,r)=>I(3,E,(h,q,w,F)=>{let[D,e0]=H(h*z0,L,r),V=[1,.955,.5,0][F];J(s(x*.42+(D-x*.42)*V,e0*V),V,h,z)});R((s,z)=>[y+d,l+s,N+z],C0,1);let X=(s,z)=>{R((r,h)=>s(z,r,h),C0,.99),R((r,h)=>s(0,r,h),C0,.99),I(1,E,(r,h,q,w)=>{let[F,D]=H(r*z0,L,.99);J(s(w*z,F,D),.02,.7,ne)})};X((s,z,r)=>[.028+z*.985,l+4e-4+s,.004+r*.92],.0105);{let z=j(.19),r=T(.19);X((h,q,w)=>[.066+(q*z-h*r)*.985+.004,l+.001+q*r*.92+h*z,-.022+w*.92+q*.1],.0105)}$=7;let W=.079;K([[-.11,l+.0062,W],[-.108,l+.0062,W],[-.075,l+.0064,W],[-.03,l+.0066,W-.001],[-.01,l+.0064,W],[-.0085,l+.0064,W]],s=>[.004,.0078,.0072,.008,.0074,.0058][Math.round(s*5)],N0+.5,10,U(.62),[0,1,0]);{let z=e.length/3;for(let r=0;r<=14;r++){let h=r/14,q=A0(-.009,.142,h),w=.0092*(1-.75*h0(0,h-.82)/.18*h0(0,h-.82)/.18);[[-w*.55,.003],[w,2e-4],[w,0],[-w*.55,.0014]].forEach(([D,e0],V)=>J([q,l+.0042*(1-h*.55)+e0,W+D],V/3,h,j0))}for(let r=0;r<14;r++)for(let h=0;h<4;h++){let q=z+r*4+h,w=z+r*4+(h+1)%4;A.push(q,w,w+4,q,w+4,q+4)}}for(let s=0;s<18;s++){$=60+s;let z=s*2.4,r=[.018+.03*L0(s)-.02*L0(s+9),l,.052*j(z)+.012],h=9e-4+.0015*L0(s+20)**2;B(r,[L0(s)-.5,1,L0(s+5)-.5],[[0,h*.5],[h*.7,h],[h*1.6,0]],C0,5)}Y=s=>s}let r0=new X0;r0.setAttribute("position",new P0(e,3)),r0.setAttribute("made",new P0(p,3)),r0.setAttribute("own",new P0(_,1)),r0.setIndex(A),r0.computeVertexNormals(),r0.computeBoundingSphere();let u0=new Q0({side:J0});u0.name="cookware",u0.userData.noTone=!0,u0.customProgramCacheKey=()=>"cookware",u0.onBeforeCompile=n=>{n.uniforms.potInv=t,n.vertexShader=`uniform mat4 potInv; attribute vec3 made; attribute float own; varying vec4 vPot; varying vec3 vPotAt, vPotN, vPotEye;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPot = vec4(made, own); vPotN = normal; vPotAt = position; vPotEye = (potInv * vec4(cameraPosition, 1.)).xyz;`),n.fragmentShader=`varying vec4 vPot; varying vec3 vPotAt, vPotN, vPotEye;
`+V0+He+n.fragmentShader.replace("#include <color_fragment>",`
 diffuseColor.rgb = cooked(vPotAt, vPotEye, normalize(vPotN + vec3(0., .0001, 0.)), vPot);`)};let I0=new ee(r0,u0);return I0.name="The cookware",I0}var Ee=`

vec3 ckStory(vec3 c, vec3 n, vec3 look, vec3 key, vec3 pane, float gloss, float deep) {
  float turn = smoothstep(-.02, .38, dot(n, key)), grey = dot(c, vec3(.30, .59, .11)), out_ = 1. - clamp(-dot(look, n), 0., 1.); vec3 shade = max(mix(vec3(grey), c, 1.16), vec3(0.)) * vec3(.56, .47, .58);
  vec3 o = mix(shade, c * vec3(1.08, 1.02, .92), turn) * (.88 + .16 * n.y); o += (c * .8 + .05) * vec3(.62, .80, .95) * smoothstep(.52, .92, out_) * smoothstep(-.35, .55, dot(n, pane)) * .75;
  float mark = dot(n, normalize(normalize(key + pane * .6) - look)); return (o + gloss * vec3(1., .96, .86) * (smoothstep(.974, .990, mark) * .55 + smoothstep(.78, 1., mark) * .13)) * deep; }
`,V0=R0+Ee+ae+`
float ckHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float ckNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(ckHash(i), ckHash(i + vec2(1., 0.)), u.x), mix(ckHash(i + vec2(0., 1.)), ckHash(i + 1.), u.x), u.y); }

vec3 ckRoom(vec3 p, vec3 r, float rough) { float s = .10 + rough * .6; vec3 c = mix(vec3(.150, .085, .045), vec3(.560, .440, .290), smoothstep(-.22 - s, -.06 + s, r.y)); c = mix(c, vec3(.230, .140, .072), smoothstep(.52 - s, .62 + s, r.y)); return c + glazeLight(p, r, rough) * .62; }
vec3 ckGrain(vec3 q, vec3 dark, vec3 pale, float id) { float w = ckNoise(vec2(q.x * 30. + id, q.z * 260.)) * .6 + ckNoise(vec2(q.x * 12., q.z * 90.) + id) * .4; return mix(dark, pale, w); }
`,He=`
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
`;var{sin:E0,cos:ie,PI:Z0,max:Y0,hypot:le}=Math,x0=1,Oe=.05,Pe=.2,Te=.35,pe=.5,fe=.65,d0=.8,s0={back:-7.432,front:.394,east:7.566,west:-4.634},po=.151,H0=[["back",3.706,5.626,.94,1.96,2],["back",4.156,5.176,2.82,4.08,1],["back",-2.144,-1.124,2.82,4.08,1],["front",-2.302,-1.541,.667,1.7,1],["front",5.458,6.218,.624,1.657,1],["front",-2.359,-1.598,2.795,3.918,1],["front",1.849,2.609,2.894,4.017,1],["front",5.471,6.232,2.858,3.981,1],["east",-3.929,-3.109,4.99,6.15,1],["west",-1.412,-.944,3.159,3.934,1]],w0={top:2.8,edge:.98},k0=(t,e,p,_)=>t==="back"?[e,p,s0.back-_]:t==="front"?[e,p,s0.front+_]:t==="east"?[s0.east+_,p,e]:[s0.west-_,p,e],me=2,fo=H0[me],Ce=(t,e,p)=>t==="back"?[e,s0.back-p]:t==="front"?[e,p-s0.front]:t==="east"?[p,e-s0.east]:[p,s0.west-e],mo=(t,e,p,_)=>t==="x_wood_v"&&H0.some(([A,$,Y,J,I,O])=>{let[Q,B]=Ce(A,e,_);return B>(O>1?-.006:-.064)&&B<.205&&Q>$-.076&&Q<Y+.076&&p<I+.01&&p>J-(O>1?.01:.156)}),Me=[[[-.058,.001],[-.058,-.012]],[[-.058,-.012],[-.0565,-.0155],[-.053,-.017],[-.0495,-.0155],[-.048,-.012]],[[-.048,-.012],[-.046,-.0135]],[[-.046,-.0135],[-.012,-.0135]],[[-.012,-.0135],[-.009,-.0175],[-.003,-.019],[.006,-.018],[.013,-.0135],[.016,-.007],[.018,.002]]],Be=[[[-.058,.001],[-.058,-.004]],[[-.058,-.004],[-.056,-.005],[.01,-.005]],[[.01,-.005],[.016,-.003],[.018,.002]]],Ie=[[[.018,.002],[.018,.114]]],Fe=[[[.017,.113],[.047,.113]],[[.047,.113],[.0525,.1145],[.056,.119]],[[.056,.119],[.056,.147]],[[.056,.147],[.078,.147]]],De=[[[.0595,.146],[.0595,.1235]],[[.0595,.1235],[.0605,.1215],[.0625,.1205]],[[.0625,.1205],[.09,.1205]],[[.09,.1205],[.0925,.1235]],[[.0925,.1235],[.0965,.1245],[.0995,.128],[.1015,.134]],[[.1015,.134],[.1015,.1505]]];function vo(t){let e=oe();return H0.forEach(([p,_,A,$,Y,J],I)=>{let O=(f,g,m,c,v,x)=>e.put(k0(p,f,g,m),c,v,x),Q=J===1,B=p==="west",K=([f,g,m,c],v,x,{foot:d=null,least:y=[-1,-1],down:N=!1}={})=>v.forEach((H,G)=>{let E=s=>f+Y0(s,y[0]),P=s=>g-Y0(s,y[1]),L=s=>d??m+(N&&s<.018?-.004:s),R=s=>c-s,X=G*.011,W=(s,z)=>{e.id=I*8+s;let r=X;e.net(H.length-1,1,(h,q,w,F)=>{let[D,e0]=H[F];F&&(r+=w?0:le(D-H[F-1][0],e0-H[F-1][1]));let[V,n0]=z(D,w);O(V,n0,e0,s<2?n0:V,r,x)})};W(0,(s,z)=>[E(s),z?R(s):L(s)]),W(1,(s,z)=>[P(s),z?R(s):L(s)]),W(2,(s,z)=>[z?P(s):E(s),R(s)]),d===null&&W(3,(s,z)=>[z?P(s):E(s),L(s)])}),U=[_,A,$,Y],r0=Q?{foot:$}:{};K(U,B?Be:Me,Oe,r0),K(U,Ie,Pe,r0);let u0=(_+A)/2;if((Q?[U]:[[_,u0+.023,$,Y],[u0-.023,A,$,Y]]).forEach((f,g)=>{let[m,c,v,x]=f;if(K(f,Fe,Te,{down:Q,least:Q?void 0:g?[.023,-1]:[-1,.023]}),I===me){[[[.048,.1205],[.0955,.1205],[.0985,.1213],[.1,.1235]],[[.1,.1235],[.1,.15]]].forEach((w,F)=>{e.id=I*8+F;let D=.03;e.net(w.length-1,1,(e0,V,n0,p0)=>{let[m0,$0]=w[p0];p0&&!n0&&(D+=le(m0-w[p0-1][0],$0-w[p0-1][1]));let y0=n0?x-.05:v+.05;O(m+m0,y0,$0,y0,D,pe)})});let r=(v+x)/2-.06,h=[0,1].map(w=>k0(p,0,0,-w)),q=h[1].map((w,F)=>w-h[0][F]);e.id=100+I,e.turned(k0(p,m+.0765,r,.1207),q,[[0,.0135],[.002,.0132],[.0028,.011],[.001,.0098],[4e-4,4e-4]],x0,16),e.cord([k0(p,m+.05,v+.057,.133),k0(p,(m+c)/2,v+.057,.133),k0(p,c-.05,v+.057,.133)],.0028,x0,6);return}K(f,De,pe);let d=(m+c)/2,y=(v+x)/2+.028,N=.0995,H=(r,h,q,w)=>{e.id=I*8+(r?4:5),[[[-.011,.1505],[-.011,.14]],[[-.011,.14],[-.0095,.1345],[-.0065,.129],[-.0045,.1262]],[[-.0045,.1262],[.0045,.1262]],[[.0045,.1262],[.0065,.129],[.0095,.1345],[.011,.14]],[[.011,.14],[.011,.1505]]].forEach((F,D)=>e.net(F.length-1,1,(e0,V,n0,p0)=>{let[m0,$0]=F[p0],y0=n0?w:q;r?O(h+m0,y0,$0,y0,m0+D*.007,fe):O(y0,h+m0,$0,y0,m0+D*.007,fe)}))};H(!0,d,v+N,x-N),H(!1,y,m+N,d-.0045),H(!1,y,d+.0045,c-N);let G=Q||!g?1:-1,E=G>0?m+.058:c-.058,P=G>0?c-.0765:m+.0765,L=(r,h,q)=>k0(p,r,h,q),R=L(0,0,-1).map((r,h)=>r-L(0,0,0)[h]);e.id=100+I;for(let r of[v+(x-v)*.2,x-(x-v)*.2])e.turned(L(E,r-.031,.1175),[0,1,0],[[0,6e-4],[.004,.0033],[.0074,.0022],[.0076,.0046],[.0544,.0046],[.0546,.0022],[.058,.0033],[.062,6e-4]],x0,7);let X=y-.105;e.turned(L(P,X,.1206),R,[[0,.0115],[.0026,.0112],[.004,.0062],[.013,.0054],[.0165,.0052],[.0182,4e-4]],x0,11),e.cord([[0,.004],[5e-4,-.012],[.001,-.03],[0,-.048],[-.002,-.062],[-.004,-.071],[-.0045,-.078]].map(([r,h],q)=>L(P-r*G,X+h,.1075-[0,.001,.002,.003,.005,.008,.009][q])),r=>.0036+9e-4*E0(r*9)+(r>.8?.0022*E0((r-.8)/.2*Z0*.86):0),x0,7),e.cord([[0,0],[.012,.001],[.022,.0025],[.031,.002]].map(([r,h])=>L(P+r*G,X+h,.109)),r=>.0042-.0016*r,x0,6);let W=d-.115*G,s=v+.0765,z=Math.min(.23,(c-m)*.4);e.turned(L(W,s,.1206),R,[[0,.007],[.0026,.0066],[.0032,.0042],[.0104,.0046],[.013,.0055],[.0138,4e-4]],x0,8),e.cord(Array.from({length:9},(r,h)=>{let q=[0,.3,.6,.86,.9,.93,.96,.98,1][h],w=Y0(0,(q-.86)/.14);return L(W+G*(q*z-w*w*.006),s+.0125*E0(w*Z0*.75),.112-.004*w)}),r=>.0024+.0028*(1-r**8),x0+.5,6,r=>1/Math.sqrt((ie(r)/1.25)**2+(E0(r)/.5)**2),L(0,1,0).map((r,h)=>r-L(0,0,0)[h])),e.turned(L(W+G*z*.52,s-.01,.112),[0,1,0],[[0,.0052],[.0034,.005],[.0036,.003],[.0165,.0028],[.018,3e-4]],x0,6)}),!Q)return;if(B){e.id=I*8+6;let f=$+.003,g=_-.058,m=A+.058;e.net(1,1,(c,v)=>{let x=c?A-.017:_+.017,d=v?.1145:0;O(x,f,d,x,d,d0)}),e.net(1,1,(c,v)=>{let x=c?m:g,d=v?0:-.0055;O(x,f,d,x,d,d0)}),e.net(1,1,(c,v)=>O(c?m:g,v?f-.058:f,-.0055,c?m:g,-.044-v*.058,d0));return}e.id=I*8+6;let n=$+.003,b=Array.from({length:8},(f,g)=>{let m=g/7*Z0;return[-.044-.0185*E0(m),n-.02+.02*ie(m)-(g===7?.002:0)]}),k=_-.072,o=A+.072;e.net(1,1,(f,g)=>{let m=f?A-.017:_+.017,c=g?.1145:0;O(m,n,c,m,c,d0)}),e.net(1,1,(f,g)=>{let m=f?o:k,c=g?0:-.044;O(m,n,c,m,c,d0)}),e.net(7,1,(f,g,m,c)=>O(f?o:k,b[c][1],b[c][0],f?o:k,-.044-c*.009,d0)),e.net(1,1,(f,g)=>O(f?o:k,b[7][1],g?0:-.044,f?o:k,.2+g*.044,d0));for(let f of[k,o])e.net(7,1,(g,m,c,v)=>{let[x,d]=b[v];O(f,d,c?0:x,.31+x,d,d0)});if($-.04<w0.top&&A<w0.edge)return;e.id=I*8+7;let i=[[-.04,-.0165],[-.128,-.0165]],S=[[-.128,-.0165],[-.132,-.019],[-.139,-.019],[-.144,-.015],[-.147,-.008],[-.148,.001]],l=[_-.046,A+.046];for(let f of[i,S])e.net(f.length-1,1,(g,m,c,v)=>O(l[c],$+f[v][0],f[v][1],l[c],f[v][0],d0+.1));for(let f of l)e.net(6,1,(g,m,c,v)=>{let[x,d]=[...i,...S.slice(1)][v];O(f,$+x,c?.001:d,x,d,d0+.1)})}),e.mesh("The casements","casements",t,V0+ve()+Re,"casement")}var Re=`
vec3 casement(vec3 p, vec3 eye, vec3 n, vec4 m) {
  vec3 look = normalize(p - eye), face = cross(dFdx(p), dFdy(p)); if (dot(face, look) > 0.) face = -face; if (dot(n, face) < 0.) n = -n;
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), side = mod(id, 8.), px = max(length(fwidth(p)), .00004), near = 1. - smoothstep(.0010, .0045, px); vec3 c;

  vec3 out_; float d; if (p.x > 7.45) { out_ = vec3(1., 0., 0.); d = p.x - 7.566; } else if (p.x < -4.50) { out_ = vec3(-1., 0., 0.); d = -4.634 - p.x; } else if (p.z > -3.) { out_ = vec3(0., 0., 1.); d = p.z - .394; } else { out_ = vec3(0., 0., -1.); d = -7.432 - p.z; }
  float turned = dot(n, out_), open_ = smoothstep(-.012, .100, d), warm = out_.z > .5 ? 1. : 0.;
  vec3 day = mix(vec3(.80, .90, 1.02), vec3(1.10, 1.00, .82), warm), room = vec3(1.04, .90, .70);

  vec3 lit = room * (.50 + .12 * max(-turned, 0.) + .10 * n.y) + day * (1. - abs(turned)) * mix(.10, .62, open_) * (.80 + .30 * n.y) + day * max(turned, 0.) * .6;
  vec3 r = reflect(look, n); float fres = pow(1. - clamp(-dot(look, n), 0., 1.), 5.);

  vec3 beyond = mix(ckRoom(p, r, .35), day * mix(.55, .95, smoothstep(-.1, .5, r.y)), smoothstep(.05, .45, dot(r, out_)));
  if (kind > .5) { vec3 tint = mix(vec3(.760, .500, .190), vec3(.420, .240, .095), smoothstep(.45, .85, ckNoise(p.xy * 70. + p.z * 90.)) * .6); if (part > .3) { float hole = abs(fract(m.y * 32.) - .5) / 32.; tint *= mix(1., .16, near * smoothstep(.0021, .0014, length(vec2(hole, (abs(fract(m.x + .25) * 2. - 1.) - .5) * .008))) * step(.02, m.y) * step(m.y, .17)); } return gouacheMetal(tint * .80, p, n, look, normalize(vec3(3.4, 2.6, -3.6) - p), out_, 1.); }

  float s = id * 7.31, u = m.x, v = m.y + .02 * ckNoise(vec2(u * 1.7, s)) + .004 * ckNoise(vec2(u * 6., s + 9.));
  float ring = v * 96. + 3. * ckNoise(vec2(u * .9 + s, v * 9.)), late = smoothstep(.55, .92, fract(ring)) * (1. - smoothstep(.92, 1., fract(ring))), fibre = ckNoise(vec2(u * 26. + s, v * 1500.)), blot = ckNoise(vec2(u * 2.3 + s, v * 14.));
  c = mix(vec3(.560, .365, .185), vec3(.690, .490, .275), .55 * blot + .45 * ckHash(vec2(id, 3.))); c = mix(c, vec3(.390, .215, .090), late * mix(.22, .46, near)); c *= 1. + (fibre - .5) * .20 * near;
  vec2 k = vec2(u * 1.35 + s, floor(v * 9.) + id); float knot = ckHash(floor(k)); if (knot > .86) { vec2 o = vec2((fract(k.x) - .5) / 1.35, (fract(v * 9.) - .5) / 9.); float q = length(o * vec2(1., 1.7)) / .0085; c = mix(c, vec3(.250, .115, .045), smoothstep(1.15, .75, q) * .8); c *= 1. - .25 * smoothstep(1.5, 1.05, q) * smoothstep(.8, 1.05, q); }

  float shade = 1., shine = .030, afar = smoothstep(.0009, .0024, px);
  if (part > .74) { c = mix(c, c * vec3(1.10, 1.09, 1.06) + .03, smoothstep(.0, .11, d) * .8); shine = .050; if (part > .85) lit *= mix(.55, 1., smoothstep(.0, .035, -m.y - .040)); else shade *= mix(.62, 1., smoothstep(.0, .016, .1135 - d)); }
  else if (part > .30 && part < .45) { shade *= mix(.60, 1., smoothstep(.0, .012, m.y)) * mix(1., mix(.16, .55, afar), smoothstep(.1175, .1240, d)); }
  else if (part > .15 && part < .30) shade *= mix(.60, 1., smoothstep(.0, .018, .1135 - d));
  else if (part > .45 && part < .60) { shade *= mix(1., mix(.30, .55, afar), smoothstep(.1215, .1270, d) * step(m.y, .012)); if (m.y < .06) shade *= 1. - .34 * afar * (1. - smoothstep(.0215, .0225 + 1.6 * px, m.y)); }
  c *= mix(vec3(1.), vec3(.62, .50, .40), 1. - shade) * shade;
  return c * lit * 1.18 + (shine + .30 * fres) * beyond * shade + windowSpill(p) * shade * (1. - smoothstep(.02, .11, d)) * step(turned, .2);
}
`;var Ue=.55,M0={front:[.23,.184,.12],east:[.196,.156,.102],back:[.123,.134,.143],west:[.184,.147,.096]},l0=t=>{let e=String(+t.toFixed(4));return e.includes(".")?e:e+"."};var B0=t=>H0.filter(([e])=>e===t).map(([e,p,_,A,$])=>{let Y=(e==="front"||e==="back")&&p<w0.edge,J=A>w0.top-.1;return`spillOf(q, vec4(${[(p+_)/2,(A+$)/2,(_-p)/2,($-A)/2].map(l0).join(", ")}))${Y?J?` * step(${l0(w0.top)}, q.y)`:` * step(q.y, ${l0(w0.top)})`:""}`}).join(" + "),ve=()=>`
float spillOf(vec2 q, vec4 w) { vec2 d = max(abs(q - w.xy) - w.zw, 0.); float k = max(0., 1. - dot(d, d) * ${l0(1/Ue**2)}); k *= k * k; return k * k; }
vec3 windowSpill(vec3 p) {
  vec2 q = p.xy;
  if (p.z > ${l0(s0.front-.16)}) return vec3(${M0.front.map(l0).join(", ")}) * min(1., ${B0("front")});
  if (p.z < ${l0(s0.back+.16)}) return vec3(${M0.back.map(l0).join(", ")}) * min(1., ${B0("back")});
  q = p.zy;
  if (p.x > ${l0(s0.east-.16)}) return vec3(${M0.east.map(l0).join(", ")}) * min(1., ${B0("east")});
  if (p.x < ${l0(s0.west+.16)}) return vec3(${M0.west.map(l0).join(", ")}) * min(1., ${B0("west")});
  return vec3(0.);
}
`;var C={ridge:-3.519,up:[.86205,.5068],board:.2063,boards:22,sheet:5.5174,foot:5.4222,from:-4.119,bay:.56,wide:.09,rafters:21},u={under:2.74,from:-4.634,to:-.1,board:4.534/24,edge:[2.751,2.777],joist:-6.958,bay:.52,wide:.092,foot:2.55},a=t=>{let e=String(+t.toFixed(5));return/\./.test(e)?e:e+"."},g0={beam:[-.21,2.49],well:[-2.82,-.78],across:[[-2.92,-2.82],[-.78,-.618]],canopy:[-2.622,2.206,-1.238,2.232]},go=`
float seatBox(vec2 q, vec4 b){ vec2 d=max(max(b.xy-q,q-b.zw),0.); return length(d); }
vec3 loftSeats(vec3 p, bool gable){
  if(p.y<1.85||p.y>${a(u.under+.01)}||p.x>.25) return vec3(1.);
  float d; vec2 q=gable?vec2(p.z,p.y):p.xy;
  if(gable){ if(p.x>-4.5) return vec3(1.);
    float k=clamp(floor((p.z-(${a(u.joist)})+${a((u.bay-u.wide)/2)})/${a(u.bay)}),0.,14.), a=${a(u.joist)}+k*${a(u.bay)}; bool well=p.z>${a(g0.well[0]-.05)}&&p.z<${a(g0.well[1]+.05)};
    d=min(${g0.across.map(([t,e])=>`seatBox(q,vec4(${a(t)},${a(u.foot)},${a(e)},2.76))`).join(",")});
    d=min(d,min(seatBox(q,vec4(-7.5,${a(u.under)},${a(g0.well[0])},2.80)),seatBox(q,vec4(${a(g0.well[1])},${a(u.under)},.5,2.80))));
    if(!well) d=min(d,seatBox(q,vec4(a,${a(u.foot)},a+${a(u.wide)},2.76))); }
  else d=min(seatBox(q,vec4(-4.7,p.z>-3.5?${a(u.foot)}:${a(u.under)},${a(u.to)},2.80)),seatBox(q,vec4(${a(g0.beam[0])},${a(g0.beam[1])},${a(u.to)},2.80)));
  if(!gable&&p.z>0.) d=min(d,seatBox(q,vec4(${g0.canopy.map(a).join(",")})));
  return 1.-vec3(.36,.41,.47)*exp(-d/.024)-vec3(.11,.125,.14)*exp(-d/.095);
}
`,yo=`
float roofHeight(vec3 p){ return ${a(C.up[0])}*p.y+${a(C.up[1])}*abs(p.z-(${a(C.ridge)})); }
float roofHash(vec2 q){ return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); }

bool roofBoard(vec3 p, vec3 n, out vec3 at, out vec2 own){
  at=vec3(0.); own=vec2(0.); if(p.y<4.09||abs(n.y)<.8||abs(n.y)>.92||abs(roofHeight(p)-${a(C.sheet)})>.012) return false;
  float a=abs(p.z-(${a(C.ridge)}))/${a(C.up[0]*C.board)}, row=floor(a), side=p.z>${a(C.ridge)}?37.:0.;
  float along=(p.x-(${a(C.from+C.wide/2)}))/${a(C.bay)}+floor(4.*roofHash(vec2(row,side)));
  at=vec3(a-row,row,floor(along*.25)); own=vec2(roofHash(vec2(row+side,at.z)),roofHash(vec2(at.z+7.,row+side))); return true;
}
vec3 roofBoarding(vec3 c, vec3 p, vec3 at, vec2 own, vec3 grain){
  float foot=fwidth(abs(p.z-(${a(C.ridge)}))/${a(C.up[0])})+1e-5;
  float d=min(at.x,1.-at.x)*${a(C.board)}-(grain.b-.45)*.0012;
  float gap=clamp((.0022-d)/foot+.5,0.,1.)*min(1.,.0044/foot), ease=(1.-smoothstep(.0022,.0135+foot,d))*min(1.,.0135/foot);
  c*=mix(vec3(1.),mix(vec3(.86,.85,.82),vec3(1.10,1.09,1.05),own.x)*mix(vec3(1.02,.99,.95),vec3(.99,1.01,1.03),own.y),.8);

  float bay=mod(p.x-(${a(C.from)}),${a(C.bay)}), near=min(max(bay-${a(C.wide)},0.),${a(C.bay)}-bay);
  c*=(1.-.24*exp(-near*near/.0030))*(1.-.70*(1.-smoothstep(0.,.004+.7*fwidth(p.x),near)));
  return c*(1.-.17*ease)*(1.-.62*gap);
}

vec3 lampGone(vec3 c, vec3 p, float k){
  vec3 d=p-vec3(-3.300,4.300,-6.620); float r=length(d)/.249, own=smoothstep(-3.50,-3.44,p.x)*(1.-smoothstep(-3.03,-2.97,p.x)); if(r>9.) return c;
  c/=1.+k*mix(.25,1.,own)*pow(max(r,.6),-3.)*(1.-smoothstep(4.,7.,r));

  float l=max(dot(c,vec3(.2126,.7152,.0722)),.0001), over=max(l/.034,1.); return mix(c,min(l,.034)*pow(over,.24)*mix(c/l,vec3(2.24,.70,.125),max(min(1.,.6*(over-1.)),1.-smoothstep(1.5,4.5,r))),1.-smoothstep(5.,9.,r)); }

vec3 rafterArris(vec3 c, vec3 p, vec3 n, vec3 grain){
  if(p.y<3.99||p.y>6.41) return c;
  float h=roofHeight(p)-${a(C.foot)}, x=mod(p.x-(${a(C.from)})+.02,${a(C.bay)})-.02; if(h<-.006||h>.125||x<-.004||x>${a(C.wide+.004)}) return c;
  float d=1.; if(abs(n.x)>.9) d=h; else if(abs(n.y)>.8&&abs(n.y)<.92&&h<.02) d=min(x,${a(C.wide)}-x); else return c;
  float foot=length(vec2(fwidth(h),fwidth(p.x)))+1e-5, wave=.004*sin(p.z*5.3+floor((p.x+4.2)/${a(C.bay)})*2.1)+.003*sin(p.z*13.7+p.x*9.);
  float k=1.-smoothstep(.003,.017+foot,max(d,0.)+wave*.7+.004*smoothstep(.35,.75,grain.b));
  c=mix(c,c*vec3(1.50,1.42,1.30),.62*k*min(1.,.017/foot));
  return abs(n.x)>.9?c*(1.-.26*smoothstep(.030,.092,h))*(1.-.80*smoothstep(.090-.5*foot,.097,h)):c;
}
bool loftBoard(vec3 p, vec3 n, out vec3 at, out vec2 own){
  at=vec3(0.); own=vec2(0.); if(abs(p.y-${a(u.under)})>.004||abs(n.y)<.9||p.x>${a(u.to+.01)}) return false;
  float a=(p.x-(${a(u.from)}))/${a(u.board)}, row=floor(a), along=(p.z-(${a(u.joist+u.wide/2)}))/${a(u.bay)}+floor(5.*roofHash(vec2(row,91.)));
  at=vec3(a-row,row,floor(along*.2)); own=vec2(roofHash(vec2(row+53.,at.z)),roofHash(vec2(at.z+7.,row+53.))); return true;
}
vec3 loftBoarding(vec3 c, vec3 p, vec3 at, vec2 own, vec3 grain){
  float foot=fwidth(p.x)+1e-5, d=min(at.x,1.-at.x)*${a(u.board)}-(grain.b-.45)*.0012;
  float gap=clamp((.0022-d)/foot+.5,0.,1.)*min(1.,.0044/foot), ease=(1.-smoothstep(.0022,.0135+foot,d))*min(1.,.0135/foot);
  float bay=mod(p.z-(${a(u.joist)}),${a(u.bay)}), near=min(max(bay-${a(u.wide)},0.),${a(u.bay)}-bay);
  c*=mix(vec3(1.),mix(vec3(.86,.85,.82),vec3(1.10,1.09,1.05),own.x)*mix(vec3(1.02,.99,.95),vec3(.99,1.01,1.03),own.y),.8);
  c*=(1.-.24*exp(-near*near/.0030))*(1.-.60*(1.-smoothstep(0.,.004+.7*fwidth(p.z),near)));
  return c*(1.-.17*ease)*(1.-.62*gap);
}

vec3 loftEdge(vec3 c, vec3 p, vec3 grain){
  if(abs(p.x-(${a(u.to)}))>.003||p.y<${a(u.edge[0])}||p.y>${a(u.edge[1])}) return c;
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
  if(p.y>2.48&&p.y<${a(u.under+.02)}&&p.x<${a(u.to-.001)}) {
    c*=vec3(1.27,1.11,.90);
    float z=mod(p.z-(${a(u.joist)})+.02,${a(u.bay)})-.02; bool joist=p.y>${a(u.foot-.003)}&&z>-.004&&z<${a(u.wide+.004)}&&abs(n.x)<.5; float wide=max(length(dFdx(p)),length(dFdy(p)));
    c=joist?hewn(c,p.x,abs(n.y)>.7?z:p.y-${a(u.foot)},floor((p.z+7.2)/${a(u.bay)}),wide):hewn(c,p.z,abs(n.y)>.7?p.x+4.7:p.y-2.4,40.,wide);
    c*=vec3(.86,.89,1.02);
  }
  if(p.y<${a(u.foot-.01)}||p.y>${a(u.under+.02)}||p.x>${a(u.to-.001)}||p.x<${a(u.from-.01)}) return c;
  float h=p.y-${a(u.foot)}, z=mod(p.z-(${a(u.joist)})+.02,${a(u.bay)})-.02; if(z<-.004||z>${a(u.wide+.004)}) return c;
  float d=1.; if(abs(n.z)>.9) d=h; else if(abs(n.y)>.9&&h<.02) d=min(z,${a(u.wide)}-z); else return c;
  float foot=length(vec2(fwidth(p.y),fwidth(p.z)))+1e-5, wave=.004*sin(p.x*5.3+floor((p.z+7.2)/${a(u.bay)})*2.1)+.003*sin(p.x*13.7+p.z*9.);
  float k=1.-smoothstep(.003,.017+foot,max(d,0.)+wave*.7+.004*smoothstep(.35,.75,grain.b));
  c=mix(c,c*vec3(1.50,1.42,1.30),.55*k*min(1.,.017/foot));
  return abs(n.z)>.9?c*(1.-.30*smoothstep(.05,.18,h))*(1.-.70*smoothstep(.184-.5*foot,.192,h)):c;
}
`;export{We as a,Ke as b,ge as c,Je as d,R0 as e,Qe as f,ae as g,qe as h,Se as i,ao as j,so as k,Ee as l,V0 as m,s0 as n,po as o,H0 as p,me as q,fo as r,mo as s,vo as t,ve as u,C as v,go as w,yo as x};
