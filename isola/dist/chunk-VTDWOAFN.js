import{Aa as $0,Ba as F0,Ca as M0,g as C0,na as w0,wa as B0}from"./chunk-XK5EEZDS.js";var S0=[[2,.55,-1.98,3.355,.35,.535],[2,.55,-1.92,1.185,.35,.485],[2,.55,2.23,3.455,.35,.535],[2,.55,5.84,1.14,.35,.49],[2,.55,5.85,3.42,.35,.53],[2,-7.59,-1.63,3.45,.48,.6],[2,-7.59,4.665,1.45,.935,.48],[2,-7.59,4.67,3.45,.48,.6],[0,7.72,-3.52,5.57,.38,.55]],h0=t=>t.toFixed(3),de=`
float sheenSpan(float x, float half_, float soft) { return smoothstep(-soft, soft, x + half_) - smoothstep(-soft, soft, x - half_); }



float sheenOpen(vec3 p, vec3 r, float rough) {
  float up = (2.78 - p.y) / (r.y + .00001), soft = .05 + max(up, 0.) * rough * .45; return up > 0. ? smoothstep(.9 - soft, .9 + soft, p.x + r.x * up) : 1.;
}
vec3 floorSheen(vec3 p, vec3 eye, vec2 tilt, float rough) {
  vec3 look = p - eye; float far_ = length(look); look /= max(far_, .001);
  vec3 r = normalize(vec3(look.x + tilt.x, abs(look.y), look.z + tilt.y));
  float face = clamp(abs(look.y), 0., 1.), turned = .035 + .72 * pow(1. - face, 5.);
  float got = 0., t, flat_ = 1. / max(length(r.xz), .001); vec2 h, soft;
  ${S0.map(([t,r,p,O,T,_])=>`
  t = (${h0(r)} - p.${t?"z":"x"}) / (r.${t?"z":"x"} + ${r>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${t?"x":"z"} + r.${t?"x":"z"} * t, p.y + r.y * t); soft = vec2(.05) + t * rough * vec2(.22, .55);
    got += smoothstep(.16, .56, abs(r.${t?"z":"x"}) * flat_) * sheenSpan(h.x - ${h0(p)}, ${h0(T)}, soft.x) * sheenSpan(h.y - ${h0(O)}, ${h0(_)}, soft.y)${O>2.78?" * sheenOpen(p, r, rough)":""}; }`).join("")}
  return vec3(.84, .93, 1.) * (got * turned);
}
`;var R0=[{y:.537,x:[-3.16,-.74],z:[-6.7,-3.9],rim:.14,kind:"stripe"},{y:.537,x:[4.5,7.2],z:[-2.5,-.34],rim:.16,kind:"kilim"},{y:2.817,x:[-3.4,-1.32],z:[-5.92,-3.3],rim:.036,kind:"rush"},{y:2.817,x:[-2.36,-.26],z:[-7.32,-6],rim:.1,kind:"blanket"},{y:2.817,x:[-2.3,-.4],z:[-2.75,-1.62],rim:.1,kind:"pile"}],V0=["kilim","stripe","pile","rush","blanket"],x0=[[.205,.05,.032],[.026,.034,.062],[.47,.375,.245],[.33,.15,.042],[.1,.024,.02]],e0={oat:[.42,.345,.235],moss:[.176,.2,.122],blue:[.17,.205,.222],ivory:[.52,.44,.305],heather:[.285,.24,.165],rush:[.42,.362,.215],bound:[.085,.11,.07],slate:[.105,.148,.178]},A0=[[.17,.47,"moss"],[.58,.73,"blue"],[.84,1.14,"moss"]],F=t=>t.toFixed(3),W=t=>`vec3(${t.map(F).join(", ")})`,ge=`
float rugHash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float rugCell(vec2 i) { vec3 q = fract(vec3(i.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float rugNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(rugCell(i), rugCell(i + vec2(1., 0.)), u.x), mix(rugCell(i + vec2(0., 1.)), rugCell(i + 1.), u.x), u.y); }

float rugThread = 1.;

vec3 rugWool(vec3 p, float foot, vec3 plain) {
  vec4 at = vec4(0.); float rim = 0., kind = 0.;
  ${R0.map(({y:t,x:r,z:p,rim:O,kind:T})=>`if (abs(p.y - ${F(t)}) < .020 && p.x > ${F(r[0]-.003)} && p.x < ${F(r[1]+.003)} && p.z > ${F(p[0]-.003)} && p.z < ${F(p[1]+.003)}) {
    at = vec4(${F((r[0]+r[1])/2)}, ${F((p[0]+p[1])/2)}, ${F((r[1]-r[0])/2)}, ${F((p[1]-p[0])/2)}); rim = ${F(O)}; kind = ${F(V0.indexOf(T))}; }`).join(`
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
      ${A0.map(([t,r,p])=>`c = mix(c, ${W(e0[p])}, smoothstep(${F(t)} - w, ${F(t)} + w, s) * (1. - smoothstep(${F(r)} - w, ${F(r)} + w, s)));`).join(`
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
`;var I0=t=>`vec3(${e0[t].map(r=>r.toFixed(3)).join(", ")})`,Z0={x_appliance:[.045,.34],x_gloss_black:[.05,.022,0,.06],x_wood_dark_v:[.026,.42],x_paint:[.022,.36],x_scene:[.045,.06,.96],tansu_0:[.02,.4],piano_0:[.028,.27],x_iron:[.03,.42],chabudai_0:[.024,.34]},Y0=new Set(["chabudai_0","tansu_0","piano_0","x_wood_dark_v"]),J0="mix(vec3(.80, .52, .27), .92 * outgoingLight / max(max(outgoingLight.r, outgoingLight.g), .02), .72)",Q0=[[1.526,2.6,-5.605,1],[2.086,3.7,-.665,1],[5.85,2.24,-1.425,1],[4.575,1.84,-5.285,.8],[5.315,1.84,-5.285,.8],[-4.314,1.6,-.7,.7],[-3.514,4.205,-6.6,.9],[.55,1.89,.194,.7],[-3.402,2.18,-7.2,.9],[-.822,1.96,-7.2,.9],[-4,3.32,-4.7,.8]],d0=[[0,-9,0],[0,-9,0]],ke={pantry:{coat:[.026,.4],not:[[[7.1,1.7,-5.3],[7.5,1.9,-4.87]],[[7.1,.6,-4.2],[7.5,.95,-3.8]]]},kitchen:{coat:[.045,.24],not:[[[.7,0,-7.7],[2.3,.3,-7.3]],d0]},washroom:{coat:[.055,.15],not:[[[-3.6,.5,-7.4],[-3.1,1.1,-6.9]],d0]},pulls:{coat:[.16,.24],not:[d0,d0]},table:{coat:[.05,.18],not:[[[-9,-9,-9],[9,.835,9]],d0]}},p0={y:2.78,x:.9},_0=[-3.1,2.6,-5.4],X0=([t,r,p])=>t<_0[0]&&r<_0[1]&&p<_0[2],N=t=>t.toFixed(3),G0=`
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
  float got = 0., t; vec2 h, soft; vec3 lamp = vec3(0.), d; bool cell = all(lessThan(p, vec3(${_0.map(N).join(", ")})));
  if (!cell) {  ${S0.map(([t,r,p,O,T,_])=>`
  t = (${N(r)} - p.${t?"z":"x"}) / (r.${t?"z":"x"} + ${r>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${t?"x":"z"} + r.${t?"x":"z"} * t, p.y + r.y * t) - vec2(${N(p)}, ${N(O)}); soft = vec2(.012 + t * rough * .30);
    if (abs(h.x) < ${N(T)} + soft.x && abs(h.y) < ${N(_)} + soft.y)
      got += glazeOpen(p, r, rough, ${O>p0.y?"1.":"0."}) * glazeSpan(h.x, ${N(T)}, soft.x) * glazeSpan(h.y, ${N(_)}, soft.y) * (1. - glazeSpan(h.x, .022, soft.x)) * (1. - glazeSpan(h.y, .022, soft.y)) * (.72 + .28 * smoothstep(-${N(_)}, ${N(_)}, h.y)); }`).join("")}
  }
  float tight = 2. / (.0009 + rough * rough * rough * .55);
  ${Q0.map(([t,r,p,O])=>`
  if (${X0([t,r,p])?"":"!"}cell) { d = vec3(${N(t)}, ${N(r)}, ${N(p)}) - p; t = length(d); d /= t;
  if (dot(r, d) > .6 && !glazeShut(p, d, t)) lamp += vec3(1., .66, .36) * (smoothstep(.60, .88, dot(r, d)) * mix(.42, 1., smoothstep(.10, .60, t)) * ${N(O)} * exp((dot(r, d) - 1.) * tight / (1. + .02 * tight / t)) / (.35 + .30 * t)); }`).join("")}
  return vec3(.80, .92, 1.) * got * 5.2 + lamp * 7.5 * (1. - .75 * rough);
}
vec3 glazed(vec3 p, vec3 eye, vec3 n, vec3 coat, float light) {
  vec3 a = abs(n); if (coat.z > .5) n = a.x > max(a.y, a.z) ? vec3(n.x, 0., 0.) : a.y > a.z ? vec3(0., n.y, 0.) : vec3(0., 0., n.z);
  vec3 look = normalize(p - eye); n = normalize(n); if (dot(n, look) > 0.) n = -n;
  float face = clamp(-dot(n, look), 0., 1.), turned = coat.x + (1. - coat.x) * pow(1. - face, 5.) * (1. - .8 * coat.y);
  return glazeLight(p + n * .004, reflect(look, n), coat.y) * turned * (.12 + .88 * smoothstep(.004, .09, light));
}
`,ee=`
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
    ${A0.map(([t,r,p])=>`wool = mix(wool, ${I0(p)}, inside(s, ${t.toFixed(3)}, ${r.toFixed(3)}, .02));`).join(" ")} c = vec4(mix(board, wool * .62, rug), 1.); }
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
`,D0={x_appliance:{from:-6.752,to:-6.785}},oe=({from:t,to:r})=>`if (vGlazeAt.z > ${N(t)} && vGlazeAt.x > 5.26 && vGlazeAt.x < 6.06 && vGlazeAt.y < .95) { vec2 in_ = min(vGlazeAt.xy - vec2(5.270, .186), vec2(6.050, .938) - vGlazeAt.xy); outgoingLight *= vec3(1.07, .985, .775) * mix(vec3(.93, .89, .82), vec3(1.), smoothstep(.0, .075, min(in_.x, in_.y))); }

        { vec2 rim_ = abs(vGlazeAt.xy - vec2(5.660, .460)) - vec2(.340, .220); float out_ = max(rim_.x, rim_.y); if (out_ < .012 && vGlazeAt.z > -6.7460) outgoingLight = min(outgoingLight, mix(vec3(.150, .108, .062), vec3(4.), max(smoothstep(.0008, .0060, out_), smoothstep(.0012, .0040, -out_) * step(-6.7318, vGlazeAt.z)))); }
        outgoingLight *= mix(vec3(1.), vec3(.0100, .0074, .0050), 1. - smoothstep(${N(r)}, ${N(t)}, vGlazeAt.z));`;function we(t,r,p=Z0[t.name],O=1,T=null,_=Y0.has(t.name)){if(!p||t.userData.glazed)return t;t.userData.glazed=!0;let i0=D0[t.name]?oe(D0[t.name]):"";t.userData.finish=(t.userData.finish?t.userData.finish+"-":"")+"glaze"+(T?"-batch":"")+(_?"-oiled":"")+(i0?"-gap":""),p[3]&&t.color.multiplyScalar(p[3]);let t0=t.onBeforeCompile,c0=t.customProgramCacheKey?.bind(t),l0=c0?c0():"",v0={value:{x:p[0],y:p[1],z:p[2]||0,w:p[3]||1}},C=T&&{value:new Float32Array(T.flat(2))},j=T?`
        for (int i = 0; i < 4; i += 2) if (all(greaterThan(vGlazeAt, uPlain[i])) && all(lessThan(vGlazeAt, uPlain[i + 1]))) light = -1.;`:"";return t.onBeforeCompile=(M,a0)=>{t0?.call(t,M,a0),M.uniforms.glazeInv=r,M.uniforms.uCoat=v0,M.uniforms.uGlazeGain={value:O},C&&(M.uniforms.uPlain=C),M.vertexShader=`uniform mat4 glazeInv; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+M.vertexShader.replace("#include <project_vertex>",`
      { mat4 g = glazeInv * modelMatrix; vGlazeAt = (g * vec4(transformed, 1.)).xyz; vGlazeN = mat3(g) * normal; vGlazeEye = (glazeInv * vec4(cameraPosition, 1.)).xyz; }
      #include <project_vertex>`),M.fragmentShader=(C?`uniform vec3 uPlain[4];
`:"")+`uniform vec4 uCoat; uniform float uGlazeGain; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+G0+(p[3]?ee:"")+M.fragmentShader.replace("#include <opaque_fragment>",`
      ${i0}
      { vec3 coat = ${t.userData.coat||"uCoat.xyz"}, bend = fwidth(vGlazeN); float was = coat.y; coat.y = min(1., sqrt(coat.y * coat.y + min(.20, .5 * dot(bend, bend))));
        float light = dot(outgoingLight, vec3(.3, .6, .1));
        #if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
          light = max(light, dot(diffuse * vColor.rgb, vec3(.3, .6, .1)));
        #endif${j}
        ${p[3]?`vec4 kept = vec4(0.); float bare = 1.; { vec3 look = normalize(vGlazeAt - vGlazeEye), n = normalize(vGlazeN); if (dot(n, look) > 0.) n = -n; if (vGlazeAt.y > .6) { kept = darkRoom(vGlazeAt, reflect(look, n)); bare = 1. - kept.a; outgoingLight += kept.rgb * KEPT_WARM * (.24 + 1.2 * dot(kept.rgb, vec3(.333))) * (.026 + .5 * pow(1. - clamp(-dot(n, look), 0., 1.), 5.)) * uGlazeGain; } }
        `:""}        if (light >= 0.) outgoingLight += ${_?J0+" * ":""}glazed(vGlazeAt, vGlazeEye, vGlazeN, coat, light / uCoat.w) * ${p[3]?"bare * ":""}(uGlazeGain * (1. - fract(coat.z)) * was / max(coat.y, .001));
      }
      #include <opaque_fragment>`)},t.customProgramCacheKey=()=>`${l0}|glaze${T?"-batch":""}${_?"-oiled":""}${i0?"-gap":""}`,t}var _e={back:-7.432,front:.394,east:7.566,west:-4.634},qe=.151,te=[["back",3.706,5.626,.94,1.96,2],["back",4.156,5.176,2.82,4.08,1],["back",-2.144,-1.124,2.82,4.08,1],["front",-2.302,-1.541,.667,1.7,1],["front",5.458,6.218,.624,1.657,1],["front",-2.359,-1.598,2.795,3.918,1],["front",1.849,2.609,2.894,4.017,1],["front",5.471,6.232,2.858,3.981,1],["east",-3.929,-3.109,4.99,6.15,1],["west",-1.412,-.944,3.159,3.934,1]],ce=2,Ne=te[ce],$={ridge:-3.519,up:[.86205,.5068],board:.2063,boards:22,sheet:5.5174,foot:5.4222,from:-4.119,bay:.56,wide:.09,rafters:21};var n={under:2.74,from:-4.634,to:-.1,board:4.534/24,edge:[2.751,2.777],joist:-6.958,bay:.52,wide:.092,foot:2.55},o=t=>{let r=String(+t.toFixed(5));return/\./.test(r)?r:r+"."},n0={beam:[-.21,2.49],well:[-2.82,-.78],across:[[-2.92,-2.82],[-.78,-.618]],canopy:[-2.622,2.206,-1.238,2.232]},Ge=`
float seatBox(vec2 q, vec4 b){ vec2 d=max(max(b.xy-q,q-b.zw),0.); return length(d); }
vec3 loftSeats(vec3 p, bool gable){
  if(p.y<1.85||p.y>${o(n.under+.01)}||p.x>.25) return vec3(1.);
  float d; vec2 q=gable?vec2(p.z,p.y):p.xy;
  if(gable){ if(p.x>-4.5) return vec3(1.);
    float k=clamp(floor((p.z-(${o(n.joist)})+${o((n.bay-n.wide)/2)})/${o(n.bay)}),0.,14.), a=${o(n.joist)}+k*${o(n.bay)}; bool well=p.z>${o(n0.well[0]-.05)}&&p.z<${o(n0.well[1]+.05)};
    d=min(${n0.across.map(([t,r])=>`seatBox(q,vec4(${o(t)},${o(n.foot)},${o(r)},2.76))`).join(",")});
    d=min(d,min(seatBox(q,vec4(-7.5,${o(n.under)},${o(n0.well[0])},2.80)),seatBox(q,vec4(${o(n0.well[1])},${o(n.under)},.5,2.80))));
    if(!well) d=min(d,seatBox(q,vec4(a,${o(n.foot)},a+${o(n.wide)},2.76))); }
  else d=min(seatBox(q,vec4(-4.7,p.z>-3.5?${o(n.foot)}:${o(n.under)},${o(n.to)},2.80)),seatBox(q,vec4(${o(n0.beam[0])},${o(n0.beam[1])},${o(n.to)},2.80)));
  if(!gable&&p.z>0.) d=min(d,seatBox(q,vec4(${n0.canopy.map(o).join(",")})));
  return 1.-vec3(.36,.41,.47)*exp(-d/.024)-vec3(.11,.125,.14)*exp(-d/.095);
}
`,Le=`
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
  at=vec3(0.); own=vec2(0.); if(abs(p.y-${o(n.under)})>.004||abs(n.y)<.9||p.x>${o(n.to+.01)}) return false;
  float a=(p.x-(${o(n.from)}))/${o(n.board)}, row=floor(a), along=(p.z-(${o(n.joist+n.wide/2)}))/${o(n.bay)}+floor(5.*roofHash(vec2(row,91.)));
  at=vec3(a-row,row,floor(along*.2)); own=vec2(roofHash(vec2(row+53.,at.z)),roofHash(vec2(at.z+7.,row+53.))); return true;
}
vec3 loftBoarding(vec3 c, vec3 p, vec3 at, vec2 own, vec3 grain){
  float foot=fwidth(p.x)+1e-5, d=min(at.x,1.-at.x)*${o(n.board)}-(grain.b-.45)*.0012;
  float gap=clamp((.0022-d)/foot+.5,0.,1.)*min(1.,.0044/foot), ease=(1.-smoothstep(.0022,.0135+foot,d))*min(1.,.0135/foot);
  float bay=mod(p.z-(${o(n.joist)}),${o(n.bay)}), near=min(max(bay-${o(n.wide)},0.),${o(n.bay)}-bay);
  c*=mix(vec3(1.),mix(vec3(.86,.85,.82),vec3(1.10,1.09,1.05),own.x)*mix(vec3(1.02,.99,.95),vec3(.99,1.01,1.03),own.y),.8);
  c*=(1.-.24*exp(-near*near/.0030))*(1.-.60*(1.-smoothstep(0.,.004+.7*fwidth(p.z),near)));
  return c*(1.-.17*ease)*(1.-.62*gap);
}

vec3 loftEdge(vec3 c, vec3 p, vec3 grain){
  if(abs(p.x-(${o(n.to)}))>.003||p.y<${o(n.edge[0])}||p.y>${o(n.edge[1])}) return c;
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
  if(p.y>2.48&&p.y<${o(n.under+.02)}&&p.x<${o(n.to-.001)}) {
    c*=vec3(1.27,1.11,.90);
    float z=mod(p.z-(${o(n.joist)})+.02,${o(n.bay)})-.02; bool joist=p.y>${o(n.foot-.003)}&&z>-.004&&z<${o(n.wide+.004)}&&abs(n.x)<.5; float wide=max(length(dFdx(p)),length(dFdy(p)));
    c=joist?hewn(c,p.x,abs(n.y)>.7?z:p.y-${o(n.foot)},floor((p.z+7.2)/${o(n.bay)}),wide):hewn(c,p.z,abs(n.y)>.7?p.x+4.7:p.y-2.4,40.,wide);
    c*=vec3(.86,.89,1.02);
  }
  if(p.y<${o(n.foot-.01)}||p.y>${o(n.under+.02)}||p.x>${o(n.to-.001)}||p.x<${o(n.from-.01)}) return c;
  float h=p.y-${o(n.foot)}, z=mod(p.z-(${o(n.joist)})+.02,${o(n.bay)})-.02; if(z<-.004||z>${o(n.wide+.004)}) return c;
  float d=1.; if(abs(n.z)>.9) d=h; else if(abs(n.y)>.9&&h<.02) d=min(z,${o(n.wide)}-z); else return c;
  float foot=length(vec2(fwidth(p.y),fwidth(p.z)))+1e-5, wave=.004*sin(p.x*5.3+floor((p.z+7.2)/${o(n.bay)})*2.1)+.003*sin(p.x*13.7+p.z*9.);
  float k=1.-smoothstep(.003,.017+foot,max(d,0.)+wave*.7+.004*smoothstep(.35,.75,grain.b));
  c=mix(c,c*vec3(1.50,1.42,1.30),.55*k*min(1.,.017/foot));
  return abs(n.z)>.9?c*(1.-.30*smoothstep(.05,.18,h))*(1.-.70*smoothstep(.184-.5*foot,.192,h)):c;
}
`;var j0=`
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
`,Ee=`
vec3 onionPaper(float u, float r, float id, bool red, float near) {
  float w = u + .010 * sin(r * 6. + id) + .005 * sin(r * 17. + id * 3.), k = w * 24., lane = floor(k), paper = ckNoise(vec2(u * 7. + id * 3., r * 4.)), tear = r - .30 - .42 * ckNoise(vec2(u * 6. + id * 7., 2.)), bare = step(.52, ckNoise(vec2(u * 2.6 + id, 7.))) * smoothstep(.0, .010, tear) * smoothstep(.86, .80, r + .06 * paper);
  vec3 old = red ? mix(vec3(.230, .022, .070), vec3(.430, .060, .130), paper) : mix(vec3(.430, .170, .036), vec3(.700, .345, .090), paper), young = red ? vec3(.540, .110, .230) : vec3(.830, .520, .190), c = mix(old, young, bare);
  float v = abs(fract(k) - .5), live = smoothstep(.30, .42, ckNoise(vec2(lane * 3.1 + id, r * 5.))), thin = mix(.10, .045, abs(r - .5) * 2.); c = mix(c, c * vec3(.50, .40, .36), .72 * live * smoothstep(thin + .06, thin, v)); c = mix(c, c * 1.22 + .02, .5 * near * smoothstep(.36, .46, v) * step(.45, ckHash(vec2(lane, id))));
  c = mix(c, red ? vec3(.700, .420, .420) : vec3(.900, .690, .400), .75 * near * smoothstep(.018, .004, abs(tear - .004)) * step(.52, ckNoise(vec2(u * 2.6 + id, 7.))) * step(r, .82));
  c = mix(c, vec3(.620, .440, .225) * (.75 + .5 * ckNoise(vec2(u * 40., r * 9.))), smoothstep(.74, .88, r + .10 * (paper - .5))); return mix(c, vec3(.270, .185, .105), smoothstep(.075, .030, r)); }
`;var{sin:q,cos:E,PI:R,min:L0,max:o0,abs:Z,hypot:U0,sqrt:ae}=Math,f0=R*2,u0=(t,r,p)=>t+(r-t)*p,K=0,J=1,D=2,H0=3,E0=4,g0=5,W0=6,K0=7,q0=8,se=9,re=10,O0=11,N0={x:5.47,y:1.0385,z:-7.212,r:.084},ne={x:5.85,y:1.0385,z:-6.952,r:.088,h:.076},ie={x:5.08,y:.95,z:-7.282,r:.063,h:.128},le={x:6.22,y:.95,z:-7.052,turn:.0997,a:.172,b:.094,h:.018},pe=[[4.65,1.985,-5.4625,.066,1],[5.25,1.985,-5.4625,.066,1],[3.2695,1.0525,-7.351,.076,-1],[3.5695,1.0525,-7.351,.076,1]],fe={y:1.326,r:.004},y0={y:2.2,z:-5.48,r:.022},ve=[[1.62,.01,.0052],[2.02,.0068,.0034],[2.72,.011,.0044],[1.2,.06,.0028],[1.88,.1275,.0024],[.7,.009,.0046]],Be=(t,r,p,O)=>t==="brass_pan_01"||t==="utensil_crock_0"||t==="bread_board_0"||t.startsWith("vintage_electric_kettle")||t==="brass_pot_02"&&O<-6.5||t==="x_iron"&&Z(O+5.48)<.006&&p>2.125&&p<2.185&&(Z(r-4.65)<.006||Z(r-5.25)<.006),b0=t=>{let r=q(t*127.1+311.7)*43758.5453;return r-Math.floor(r)};function Fe(t){let r=[],p=[],O=[],T=[],_=0,i0=c=>c,t0=(c,v,x,e)=>{let a=i0(c);return r.push(a[0],a[1],a[2]),p.push(v,x,e),O.push(_),r.length/3-1},c0=(c,v,x)=>{let e=r.length/3;for(let a=0;a<=c;a++)for(let u=0;u<=v;u++)x(u/v,a/c,u,a);for(let a=0;a<c;a++)for(let u=0;u<v;u++){let s=e+a*(v+1)+u;T.push(s,s+1,s+v+2,s,s+v+2,s+v+1)}},l0=c=>new w0(...c),v0=(c,v=[.31,.17,.93])=>{let x=l0(v),e=x.addScaledVector(c,-c.dot(x)).normalize();return[e,new w0().crossVectors(c,e)]},C=(c,v,x,e,a,u=null)=>{let s=l0(v).normalize(),[g,H]=v0(s,Z(s.z)>.9?[1,0,0]:[0,0,1]),b=0;c0(x.length-1,a,(i,z,k,d)=>{let[m,w,P]=x[d];!k&&d&&(b+=U0(m-x[d-1][0],w-x[d-1][1]));let G=i*f0,S=w*(u?u(G,d/(x.length-1)):1),B=E(G)*S,I=q(G)*S;t0([c[0]+s.x*m+g.x*B+H.x*I,c[1]+s.y*m+g.y*B+H.y*I,c[2]+s.z*m+g.z*B+H.z*I],i,b,P??e)})},j=(c,v,x,e=6,a=null,u)=>{let s=c.length-1,g=new w0,H=0,b=null;c0(s,e,(i,z,k,d)=>{k||(g.copy(l0(c[L0(s,d+1)])).sub(l0(c[o0(0,d-1)])).normalize(),b=v0(g,u),d&&(H+=U0(...c[d].map((B,I)=>B-c[d-1][I]))));let m=i*f0,w=(typeof v=="function"?v(d/s):v)*(a?a(m,d/s):1),P=E(m)*w,G=q(m)*w,S=c[d];t0([S[0]+b[0].x*P+b[1].x*G,S[1]+b[0].y*P+b[1].y*G,S[2]+b[0].z*P+b[1].z*G],i,H,x)})},M=c=>(v,x)=>{let e=typeof c=="function"?c(x):c;return 1/ae((E(v)/e)**2+q(v)**2)};pe.forEach(([c,v,x,e,a],u)=>{_=20+u;let s=e/.066,g=.036*s,H=[c,v,x+a*g/2],b=[0,0,-a];C(H,b,[[0,0,K+.5],[0,e*.36,K+.5],[0,e*.7,K+.5],[.0012,e*.755,K+.5],[.0012,e*.755,K],[.0045,e*.8,K],[g*.5,e*.9,K],[g*.92,e*.985,K],[g*.97,e*1.012,K],[g,e*1.018,K],[g+.0012,e,K],[g+.0012,e,J],[g*.95,e*.965,J],[g*.5,e*.872,J],[.006,e*.765,J],[.0034,e*.7,J],[.003,e*.36,J],[.003,0,J]],K,40);let i=u<2,z=i?2.158:fe.y,k=x-a*(g/2-.003)*.96,d=k+(i?.003:.002),m=v+e*.93;j([[c,m-.012,k-a*-.004],[c,m+.002,k],[c,m+.016,d],[c,u0(m,z,.5),d],[c,z-.016,d],[c,z-.0085,d]],w=>[.0085,.0085,.0058,.0046,.005,.0066][Math.round(w*5)]*(i?.92:1),D,10,M(.26)),C([c,z,d-.0014],[0,0,1],[[0,.0088],[0,.0088],[0,.005],[0,.005],[.0028,.005],[.0028,.005],[.0028,.0088],[.0028,.0088],[0,.0088]],D,18);for(let w of[-.0042,.0042])C([c+w*s,m-.004,k+.0012],[0,0,1],[[0,.0024],[.0012,.0023],[.002,.0014],[.0022,0]],O0,8);i&&j(Array.from({length:23},(w,P)=>{let G=P/22,S=y0.r+.0026;if(G<.5){let U=R*(1.12-G*2*1.12);return[c,y0.y+q(U)*S,y0.z+E(U)*S]}let B=(G-.5)*2,I=R+o0(0,B-.35)/.65*R*1.25;return B<.35?[c,u0(y0.y,z+2e-4,B/.35),u0(y0.z+S,d-.007,(B/.35)**2.6)]:[c,z-2e-4+q(I)*.007*1.02,d+E(I)*.007]}),.0019,D,6,null,[1,0,0])});{let{x:c,y:v,z:x,r:e}=N0,a=[c,v,x],u=[-.93,0,.36],s=(i,z,k=0)=>[c+u[0]*i-u[2]*k,v+z,x+u[2]*i+u[0]*k];_=1,C(a,[0,1,0],[[0,0,D],[0,.078,D],[.0012,.0805,D],[.0045,.0815,D],[.0045,.0815],[.012,e],[.028,e*.995],[.046,e*.955],[.066,e*.87],[.086,e*.745],[.102,e*.622],[.113,e*.548],[.118,e*.535],[.118,e*.535,D],[.12,e*.56,D],[.1222,e*.552,D],[.1222,e*.552,H0],[.1262,e*.5],[.133,e*.39],[.1385,e*.245],[.1405,e*.13],[.1412,.004]],H0,44),C([c,v+.1405,x],[0,1,0],[[0,.0062],[.003,.0046],[.007,.005],[.011,.0092],[.016,.0104],[.02,.0082],[.0225,.003],[.0228,0]],g0+.5,16);let g=[[.06,.04],[.08,.05],[.095,.066],[.105,.085],[.114,.105],[.127,.121],[.141,.128]].map(([i,z])=>s(i,z)),H=[.02,.0175,.0142,.0118,.0102,.0092,.0098];j(g,i=>H[Math.round(i*6)],H0,14),j([s(.139,.1272),s(.1425,.1288),s(.143,.129),s(.139,.1275)],i=>[.01,.0105,.0082,.0076][Math.round(i*3)],D,14);for(let i of[-1,1])C(s(i*.046,.112),[u[0]*i,.55,u[2]*i],[[0,.0085],[.003,.0078],[.006,.005],[.0075,0]],D,10);let b=Array.from({length:25},(i,z)=>{let k=R*z/24;return s(E(k)*.0545*(1+.1*q(k)),.1155+.108*q(k)**.62)});j(b,.0022,D,7),C(s(-.029,.2235),u,[[0,.0042],[.002,.0072],[.006,.0078],[.011,.0066],[.029,.0088],[.047,.0066],[.052,.0078],[.056,.0072],[.058,.0042]],g0+.5,14)}{let{x:c,y:v,z:x,r:e,h:a}=ne,u=[c,v,x];_=2,C(u,[0,1,0],[[.001,0,D],[.001,e*.88,D],[.001,e*.88],[.0045,e*.965],[.012,e*.992],[a*.5,e],[a*.93,e*1.003],[a*.97,e*1.022],[a,e*1.028],[a+.0014,e*1.008],[a+.0014,e*1.008,J],[a*.97,e*.975,J],[a*.62,e*.968,J],[a*.6,e*.968,J]],K,52),_=3,C([c,v+a*.66,x],[0,1,0],[[.0016,e*.968],[4e-4,e*.95],[0,e*.72],[0,e*.4],[0,0]],re,36),_=2;let s=[.9,0,.43],g=(i,z,k)=>[c+s[0]*i-s[2]*z,v+k,x+s[2]*i+s[0]*z];for(let i of[-1,1]){j(Array.from({length:15},(z,k)=>{let d=R*k/14;return g(i*(e+.0015+.024*q(d)**.7),E(d)*.026,a*.7+.006*q(d))}),z=>.0034+8e-4*q(R*z),O0,8);for(let z of[-.026,.026])C(g(i*e*.965,z,a*.7),[s[0]*i,0,s[2]*i],[[0,.0088],[.003,.0086],[.0046,.007],[.005,.004],[.0062,.0034],[.0068,0]],O0,12)}_=41;let H=[.34,-.94],b=(i,z)=>[c+H[0]*i+.01,v+z,x+H[1]*i];j([b(-.02,a*.54),b(-.012,a*.6),b(0,a*.69),b(.05,a*.92),b(e*.985,a*1.075),b(.13,a*1.31),b(.176,a*1.55),b(.18,a*1.57)],i=>[.013,.012,.0058,.0044,.0045,.005,.0056,.002][Math.round(i*7)],g0,9,M(i=>i<.2?.35:.8),[0,1,0])}{let{x:c,y:v,z:x,r:e,h:a}=ie,u=[c,v,x];_=4,C(u,[0,1,0],[[0,0],[0,e*.84],[.002,e*.875],[.01,e*.9],[a*.3,e*.965],[a*.62,e],[a*.86,e*.985],[a*.915,e*.955],[a*.94,e*.985],[a*.975,e*1.045],[a,e*1.03],[a*1.008,e*.975],[a*.99,e*.915],[a*.9,e*.885],[a*.52,e*.9],[a*.5,0]],W0,44);for(let m of[-1,1])j(Array.from({length:9},(w,P)=>{let G=R*P/8;return[c+m*(e*.97+.013*q(G)),v+a*.7+E(G)*.017,x+.006*m]}),w=>.005+.0014*Z(E(R*w)),W0,8,M(1.5));let s=(m,w,P,G,S,B,I=g0)=>{_=42+m;let U=l0([q(P)*q(w),E(w),E(P)*q(w)*.55]).normalize(),s0=S.length-1,Q=[c-U.x*.05,v+a*.55,x-U.z*.045];return j(Array.from({length:s0+1},(l,y)=>Q.map((h,f)=>h+U.toArray()[f]*G*S[y][0])),l=>S[Math.round(l*s0)][1],I,12,M(B)),[Q,U,G]},g=m=>[[0,.0044],[.3,.0042],[.6,.0046],[.7,.006],[.76,m*.62],[.82,m*.93],[.88,m],[.94,m*.82],[.98,m*.45],[1,.001]],H=m=>m<.64?.92:.3;s(0,.3,-1.35,.245,g(.019),H),s(1,.13,-1.9,.268,g(.0215),H),s(2,.1,1.2,.262,[[0,.0044],[.55,.0044],[.68,.0058],[.72,.015],[.75,.0185],[.97,.0205],[.995,.0195],[1,.01]],m=>m<.4?.92:.17),s(3,.27,2,.24,g(.0165),H);let[b,i]=s(4,.3,1.35,.125,[[0,.005],[.1,.0062],[.75,.0052],[.88,.0072],[.97,.0068],[1,.003]],1,E0),[z,k]=v0(i),d=b.map((m,w)=>m+i.toArray()[w]*.122);for(let m=0;m<5;m++){let w=m*R/5+.2;j(Array.from({length:19},(P,G)=>{let S=G/18,B=-E(R*S)*(.0048+.0195*q(R*S)**.75),I=.094*q(R*S)**.8;return d.map((U,s0)=>U+i.toArray()[s0]*I+(z.toArray()[s0]*E(w)+k.toArray()[s0]*q(w))*B)}),85e-5,E0,4)}}{let{x:c,y:v,z:x,turn:e,a,b:u,h:s}=le,g=E(e),H=q(e);i0=([l,y,h])=>[c+g*l+H*h,v+y,x-H*l+g*h],_=5;let b=[[0,.004,0],[.002,.001,0],[s-.003,0,0],[s-8e-4,.001,0],[s,.0034,0],[s,.0034,0],[s,.06,0],[s,.094,1]];c0(b.length-1,56,(l,y,h,f)=>{let A=l*f0,L=5.5,r0=E(A),V=q(A),X=1/(Z(r0)**L+Z(V)**L)**(1/L),[Y,z0]=b[f],k0=o0(0,a-z0)*X*r0*(f===7?0:1),T0=o0(0,u-z0)*X*V*(f===7?0:1);t0([k0,Y,T0],k0,T0,se)});let i=.092,z=.066,k=.071,d=.034,m=-.052,w=-.016,P=(l,y,h=1)=>{let f=E(l),A=q(l);return[(A<0?-.1*(1-Z(f)**3)*0:A**.92*k)*y*h,Z(f)**.82*Math.sign(f)*z*y*h]};_=6;let G=30,S=40,B=(l,y)=>{let h=Z((l+.012)*.86+y*.5),f=Z((l+.012)*.5-y*.86);return L0(h,f)};c0(G,S,(l,y,h,f)=>{let A=u0(-i,d,1-(1-y)**1),L=o0(0,1-(Z(A)/i)**2.5)**.5,[r0,V]=P(l*f0,L),X=o0(0,q(l*f0)),Y=B(A,V),z0=X>.25?-.0052*Math.exp(-((Y/.005)**2))+.003*Math.exp(-(((Y-.0105)/.0045)**2)):0,k0=.0016*q(A*90+1)*E(V*80)*X;t0([m+A,s+o0(0,r0+(z0+k0)*L0(1,L*1.6)),w+V],Y,X,K0)});let I=o0(0,1-(d/i)**2.5)**.5,U=(l,y,h)=>c0(3,S,(f,A,L,r0)=>{let[V,X]=P(f*f0,I,h),Y=[1,.955,.5,0][r0];t0(l(k*.42+(V-k*.42)*Y,X*Y),Y,f,y)});U((l,y)=>[m+d,s+l,w+y],q0,1);let s0=(l,y)=>{U((h,f)=>l(y,h,f),q0,.99),U((h,f)=>l(0,h,f),q0,.99),c0(1,S,(h,f,A,L)=>{let[r0,V]=P(h*f0,I,.99);t0(l(L*y,r0,V),.02,.7,K0)})};s0((l,y,h)=>[.028+y*.985,s+4e-4+l,.004+h*.92],.0105);{let y=E(.19),h=q(.19);s0((f,A,L)=>[.066+(A*y-f*h)*.985+.004,s+.001+A*h*.92+f*y,-.022+L*.92+A*.1],.0105)}_=7;let Q=.079;j([[-.11,s+.0062,Q],[-.108,s+.0062,Q],[-.075,s+.0064,Q],[-.03,s+.0066,Q-.001],[-.01,s+.0064,Q],[-.0085,s+.0064,Q]],l=>[.004,.0078,.0072,.008,.0074,.0058][Math.round(l*5)],g0+.5,10,M(.62),[0,1,0]);{let y=r.length/3;for(let h=0;h<=14;h++){let f=h/14,A=u0(-.009,.142,f),L=.0092*(1-.75*o0(0,f-.82)/.18*o0(0,f-.82)/.18);[[-L*.55,.003],[L,2e-4],[L,0],[-L*.55,.0014]].forEach(([V,X],Y)=>t0([A,s+.0042*(1-f*.55)+X,Q+V],Y/3,f,E0))}for(let h=0;h<14;h++)for(let f=0;f<4;f++){let A=y+h*4+f,L=y+h*4+(f+1)%4;T.push(A,L,L+4,A,L+4,A+4)}}for(let l=0;l<18;l++){_=60+l;let y=l*2.4,h=[.018+.03*b0(l)-.02*b0(l+9),s,.052*E(y)+.012],f=9e-4+.0015*b0(l+20)**2;C(h,[b0(l)-.5,1,b0(l+5)-.5],[[0,f*.5],[f*.7,f],[f*1.6,0]],q0,5)}i0=l=>l}let a0=new F0;a0.setAttribute("position",new $0(r,3)),a0.setAttribute("made",new $0(p,3)),a0.setAttribute("own",new $0(O,1)),a0.setIndex(T),a0.computeVertexNormals(),a0.computeBoundingSphere();let m0=new B0({side:C0});m0.name="cookware",m0.userData.noTone=!0,m0.customProgramCacheKey=()=>"cookware",m0.onBeforeCompile=c=>{c.uniforms.potInv=t,c.vertexShader=`uniform mat4 potInv; attribute vec3 made; attribute float own; varying vec4 vPot; varying vec3 vPotAt, vPotN, vPotEye;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPot = vec4(made, own); vPotN = normal; vPotAt = position; vPotEye = (potInv * vec4(cameraPosition, 1.)).xyz;`),c.fragmentShader=`varying vec4 vPot; varying vec3 vPotAt, vPotN, vPotEye;
`+he+xe+c.fragmentShader.replace("#include <color_fragment>",`
 diffuseColor.rgb = cooked(vPotAt, vPotEye, normalize(vPotN + vec3(0., .0001, 0.)), vPot);`)};let P0=new M0(a0,m0);return P0.name="The cookware",P0}var me=`

vec3 ckStory(vec3 c, vec3 n, vec3 look, vec3 key, vec3 pane, float gloss, float deep) {
  float turn = smoothstep(-.02, .38, dot(n, key)), grey = dot(c, vec3(.30, .59, .11)), out_ = 1. - clamp(-dot(look, n), 0., 1.); vec3 shade = max(mix(vec3(grey), c, 1.16), vec3(0.)) * vec3(.56, .47, .58);
  vec3 o = mix(shade, c * vec3(1.08, 1.02, .92), turn) * (.88 + .16 * n.y); o += (c * .8 + .05) * vec3(.62, .80, .95) * smoothstep(.52, .92, out_) * smoothstep(-.35, .55, dot(n, pane)) * .75;
  float mark = dot(n, normalize(normalize(key + pane * .6) - look)); return (o + gloss * vec3(1., .96, .86) * (smoothstep(.974, .990, mark) * .55 + smoothstep(.78, 1., mark) * .13)) * deep; }
`,he=G0+me+j0+`
float ckHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float ckNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(ckHash(i), ckHash(i + vec2(1., 0.)), u.x), mix(ckHash(i + vec2(0., 1.)), ckHash(i + 1.), u.x), u.y); }

vec3 ckRoom(vec3 p, vec3 r, float rough) { float s = .10 + rough * .6; vec3 c = mix(vec3(.150, .085, .045), vec3(.560, .440, .290), smoothstep(-.22 - s, -.06 + s, r.y)); c = mix(c, vec3(.230, .140, .072), smoothstep(.52 - s, .62 + s, r.y)); return c + glazeLight(p, r, rough) * .62; }
vec3 ckGrain(vec3 q, vec3 dark, vec3 pale, float id) { float w = ckNoise(vec2(q.x * 30. + id, q.z * 260.)) * .6 + ckNoise(vec2(q.x * 12., q.z * 90.) + id) * .4; return mix(dark, pale, w); }
`,xe=`
vec3 cooked(vec3 p, vec3 eye, vec3 n, vec4 m) {
  vec3 look = normalize(p - eye), c = vec3(.4), flat_ = cross(dFdx(p), dFdy(p)); if (dot(flat_, look) > 0.) flat_ = -flat_; if (dot(n, flat_) < 0.) n = -n;
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0014, .0048, px), shine = 0., rough = .3, metal = 0., thin = 0.; vec2 round_ = vec2(cos(m.x * 6.28318), sin(m.x * 6.28318));
  vec3 key = normalize(vec3(3.4, 2.9, -2.6) - p), pane = normalize(vec3(4.9, 1.9, -7.55) - p);
  vec3 axis = id > 19. && id < 30. ? vec3(0., 0., 1.) : vec3(0., 1., 0.);
  if (kind < .5) {
    vec2 q = part > .1 ? p.xy / .0150 : vec2(m.x * 32., m.y / .0150), i = vec2(0.), f = i; float best = 9.; for (int a = -1; a < 2; a++) for (int b2 = -1; b2 < 2; b2++) { vec2 w = floor(q) + vec2(float(a), float(b2)), o = q - w - .5 - .92 * (vec2(ckHash(w + id), ckHash(w + 9. + id)) - .5); if (dot(o, o) < best) { best = dot(o, o); i = w; f = o; } }
    vec3 t = normalize(cross(n, abs(n.y) > .9 ? vec3(0., 0., 1.) : axis) + vec3(.0001)), b = cross(n, t); float tone = ckHash(i + 21.), old = ckNoise(p.xy * 30. + p.z * 21.); n = normalize(n + (t * (ckHash(i + 3.) - .5) + b * (ckHash(i + 5.) - .5)) * (part > .1 ? .045 : .13) * near);
    c = mix(vec3(.640, .225, .080), vec3(.760, .330, .130), .35 * old + .65 * floor(tone * 3.) * .5 * near + .30 * (1. - near)); c = mix(c, vec3(.930, .520, .270), .34 * near * smoothstep(.10, .06, abs(length(f) - .34) + .10 * step(dot(f, vec2(-.6, .8)), .12)));
    c = mix(c, vec3(.520, .130, .110), .50 * smoothstep(.52, .60, ckNoise(p.xy * 26. + p.z * 34. + 5.) + .12 * (tone - .5))); metal = 1.; rough = .17; }
  else if (kind < 1.5) { c = vec3(.500, .440, .350) * (.88 + .16 * ckNoise(p.xz * 70. + p.y * 50.)); c = mix(c, vec3(.420, .330, .240), .5 * smoothstep(.55, .9, ckNoise(p.xy * 34. + p.z * 30.))); metal = 1.; rough = .34; }
  else if (kind < 2.5) { c = vec3(.030, .029, .030) * (.8 + .5 * ckNoise(p.xy * 160. + p.z * 90.)); shine = .05; rough = .34; }
  else if (kind < 3.5) {
    vec2 r_ = p.xz - vec2(${N0.x.toFixed(3)}, ${N0.z.toFixed(3)}); float h = p.y - ${N0.y.toFixed(4)}, a = atan(r_.y, r_.x), body = step(length(r_), .0850), lay = ckNoise(vec2(a * 2.2, h * 95.) + 3.) * .6 + ckNoise(round_ * 2. + h * 22.) * .4; c = mix(vec3(.020, .105, .285), vec3(.045, .215, .455), smoothstep(.30, .66, lay + .18 * n.y)); c = mix(c, vec3(.070, .290, .520), .34 * smoothstep(.60, .68, lay + .20 * n.y));
    vec2 q = vec2(m.x * 74., m.y * 190.), i = floor(q); float s = ckHash(i + 3.); c = mix(c, vec3(.60, .64, .64), .70 * near * step(.93, s) * (1. - smoothstep(.14, .22, length(fract(q) - .3 - .4 * vec2(ckHash(i), ckHash(i + 7.))))));
    c = mix(c, vec3(.120, .080, .070), .55 * body * smoothstep(.030, .010, h + .016 * ckNoise(vec2(a * 7., 2.))));

    vec3 to = normalize(normalize(key + pane * .9) - look), sd = normalize(cross(to, vec3(0., 1., 0.))), up_ = cross(sd, to); vec2 w = vec2(dot(n, sd), dot(n, up_)) + .012 * vec2(sin(h * 190.), sin(a * 9.)); float pane_ = smoothstep(.150, .135, abs(w.x)) * smoothstep(.215, .195, abs(w.y)) * smoothstep(.012, .020, abs(w.x)) * smoothstep(.014, .024, abs(w.y)) * step(dot(look, n), -.05); c = mix(c, vec3(.560, .720, .800), body * pane_ * (.62 + .30 * smoothstep(.40, .55, ckNoise(vec2(a * 14., h * 120.)))));
    float chip = 9., rag = .0022 * (ckNoise(vec2(a * 60., h * 700.)) - .5); ${ve.map(([t,r,p])=>`chip = min(chip, length(vec2((a - ${t.toFixed(3)}) * .084, (h - ${r.toFixed(4)}) * 1.25)) - ${p.toFixed(4)});`).join(" ")} chip += rag; c = mix(c, vec3(.640, .650, .620), body * smoothstep(.0015, .0009, chip)); if (body > .5 && chip < .0002) c = mix(vec3(.050, .040, .040), vec3(.190, .085, .045), smoothstep(.45, .60, ckNoise(vec2(a * 50., h * 500.)))); }
  else if (kind < 4.5) { c = vec3(.700, .700, .690); metal = 1.; rough = .30; if (id > 45.) c *= 1.35; else { c = mix(vec3(.500, .570, .640), vec3(.900, .960, 1.), smoothstep(.16, .30, m.x)); rough = .16; } }
  else if (kind < 5.5) { c = part > .1 ? mix(vec3(.055, .024, .012), vec3(.135, .060, .026), ckNoise(vec2(m.x * 9., m.y * 220.))) : ckGrain(p.yxz * vec3(1., 1., 1.) + id * .37, vec3(.330, .180, .075), vec3(.640, .420, .215), id) * (id > 44.5 ? .72 : id > 43.5 ? 1.05 : id > 42.5 ? .80 : 1.); shine = part > .1 ? .035 : .014; rough = .40; if (id > 40.5 && id < 41.5 && p.y < 1.0915) c *= .5; }
  else if (kind < 6.5) {
    float h = (p.y - .950) / .128; bool in_ = h > .48 && dot(normalize(p.xz - vec2(5.080, -7.282) + .00001), n.xz) < -.2 || h < .56 && n.y > .9; float bare = 1. - smoothstep(.085, .10, h + .012 * sin(m.x * 25.) + .010 * ckNoise(round_ * 5.)); c = mix(vec3(.560, .500, .390), vec3(.650, .600, .480), ckNoise(round_ * 7. + h * 5.)); c = mix(c, vec3(.760, .690, .550), .6);
    float w = .030 + .010 * ckNoise(round_ * 4. + 8.), at = .60 + .010 * sin(m.x * 12.566 + 1.), band = smoothstep(w + .012, w, abs(h - at)); c = mix(c, vec3(.045, .095, .210), band * (.62 + .38 * ckNoise(vec2(m.x * 9., h * 160.)))); band = smoothstep(.012, .006, abs(h - .50 - .008 * sin(m.x * 12.566))); c = mix(c, vec3(.060, .115, .230), .8 * band); c = mix(c, vec3(.400, .270, .150), bare); shine = .045 * (1. - bare); rough = .16; if (in_) shine *= .2; if (in_) c = vec3(.560, .500, .390) * .30 + .55 * smoothstep(.70, 1., h); }
  else if (kind < 7.5) {
    float f = ckNoise(p.xz * 46. + p.y * 30.), g = ckNoise(p.xz * 190. + p.y * 160.), whole = id > 5.5 && id < 6.5 ? 1. : 0., open_ = whole * smoothstep(.25, .32, m.y), split = smoothstep(.0056, .0048, m.x + .0014 * (g - .5)) * open_, ear = smoothstep(.0048, .0056, m.x) * smoothstep(.0105, .0085, m.x + .0030 * (f - .5)) * open_, ring_ = abs(fract((p.y - .9680) / .0098 + .30 * f + .10 * g) - .5);
    c = mix(vec3(.330, .118, .028), vec3(.590, .270, .070), smoothstep(.36, .58, f + .20 * m.y - .10)); c = mix(c, vec3(.700, .370, .110), .6 * smoothstep(.60, .66, f + .14 * (g - .5))); c = mix(c, vec3(.225, .070, .020), .55 * near * smoothstep(.70, .76, g)); c = mix(c, vec3(.180, .058, .018), .85 * ear);
    c = mix(c, vec3(.830, .750, .600), .80 * smoothstep(.17, .13, ring_ + .16 * smoothstep(.62, .40, ckNoise(p.xz * 74. + p.y * 60. + 9.)) + .07 * g) * smoothstep(.10, .35, m.y) * (1. - split) * (1. - ear * .8));
    c = mix(c, mix(vec3(.640, .400, .160), vec3(.840, .640, .350), smoothstep(.40, .55, ckNoise(vec2(m.x * 900., (p.x + p.z) * 130.)))), split); shine = .012; rough = .5; }
  else if (kind < 8.5) {
    vec2 q = (abs(n.y) > .7 ? p.xz : p.zy) * 105. + .5 * ckNoise(p.xz * 90.); float near2 = 1. - smoothstep(.0012, .0040, px), hole = 0., lip = 0.; c = mix(vec3(.780, .640, .410), vec3(.860, .745, .530), smoothstep(.40, .56, ckNoise(q * .42)));
    for (int k = 0; k < 2; k++) { vec2 i = floor(q), o = fract(q) - .5 - .36 * (vec2(ckHash(i + id), ckHash(i + 7.)) - .5); float s = ckHash(i + 13.), g = s * 6.; o = mat2(cos(g), sin(g), -sin(g), cos(g)) * o; float r = length(o * vec2(1., 1.5)) - .36 * s * s; hole = max(hole, smoothstep(.03, -.02, r) * step(.30, s)); lip = max(lip, smoothstep(.09, .04, r) * step(.30, s)); q = q * 2.1 + 5.; }
    c = mix(c, vec3(.930, .840, .650), .6 * near2 * lip); c = mix(c, vec3(.600, .420, .210), .80 * near2 * hole); if (id < 59.) { float in_ = m.x + .030 * (ckNoise(p.xz * 160.) - .5); c = mix(c, vec3(.720, .460, .190), .55 * smoothstep(.860, .930, in_)); c = mix(c, vec3(.380, .150, .042), smoothstep(.945, .960, in_)); } thin = .1; }
  else if (kind < 9.5) { float w = ckNoise(vec2(m.x * 9., m.y * 60.) + 3.), g = ckNoise(vec2(m.x * 26., m.y * 420.)); c = mix(vec3(.270, .135, .050), vec3(.500, .300, .130), .5 * w + .5 * g); vec2 q = mat2(.93, .37, -.37, .93) * m.xy; c *= 1. - .22 * near * smoothstep(.80, .90, ckNoise(vec2(q.x * 700., q.y * 22.))) * step(.017, p.y - .950); shine = .018; rough = .42;
    vec2 l = vec2(m.x + .052, m.y + .016); c *= 1. - .55 * (1. - smoothstep(.86, 1.16, length(l / vec2(.092, .066)))) * smoothstep(.115, .080, l.x) * step(.0175, p.y - .950); }
  else if (kind < 10.5) {
    vec2 q = p.xz - vec2(5.850, -6.952); float r = length(q), a = atan(q.y, q.x), f = ckNoise(q * 90.); c = mix(vec3(.420, .100, .020), vec3(.560, .185, .036), f); c = mix(c, vec3(.300, .050, .012), smoothstep(.074, .085, r)); float curl = abs(r - .012 - .0062 * mod(a + 3.14159 + 1., 6.28318)); c = mix(c, vec3(.800, .640, .420), .85 * (1. - smoothstep(.0014, .0036, curl + .002 * f)) * step(r, .050));
    vec2 k = q * 150., i = floor(k); float s = ckHash(i + 2.); vec2 o = fract(k) - .5 - .5 * (vec2(ckHash(i + 4.), ckHash(i + 6.)) - .5); if (s > .84) c = mix(c, vec3(.090, .190, .030), 1. - smoothstep(.14, .24, length(o * mat2(cos(s * 90.), sin(s * 90.), -sin(s * 90.), cos(s * 90.)) * vec2(.7, 1.6)))); n = vec3(0., 1., 0.); n.xz += .05 * (vec2(f, ckNoise(q * 80. + 9.)) - .5); n = normalize(n); shine = .050; rough = .08; c *= .72 + .28 * smoothstep(.086, .060, r); }
  else { c = vec3(.780, .520, .190); metal = 1.; rough = .24; }


  float gas = max(1. - smoothstep(.086, .096, length(p.xz - vec2(5.470, -7.212))), 1. - smoothstep(.090, .100, length(p.xz - vec2(5.850, -6.952)))) * smoothstep(1.0580, 1.0390, p.y) * smoothstep(1.0300, 1.0370, p.y); vec3 lit_ = vec3(.010, .065, .150) * gas * (.30 + .70 * max(-n.y, 0.));
  if (metal > .5) return gouacheMetal(c, p, n, look, key, pane, kind > .5 && kind < 1.5 ? (id < 19. ? .60 : .92) : 1.) + lit_;
  return gouache(c, p, n, look, key, pane, kind < 2.5 ? .2 : min(shine * 9., .7), 1.) + lit_;
}
`;export{S0 as a,de as b,ge as c,J0 as d,ke as e,G0 as f,we as g,j0 as h,Ee as i,N0 as j,ne as k,Be as l,Fe as m,me as n,he as o,_e as p,qe as q,te as r,ce as s,Ne as t,$ as u,Ge as v,Le as w};
