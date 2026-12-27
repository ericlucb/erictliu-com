import{d as j0}from"./chunk-MBX5C3RE.js";import{Ba as A0,Ca as K0,Da as V0,g as U0,oa as q0,xa as W0}from"./chunk-3CJ6TN35.js";var O0=[[2,.55,-1.98,3.355,.35,.535],[2,.55,-1.92,1.185,.35,.485],[2,.55,2.23,3.455,.35,.535],[2,.55,5.84,1.14,.35,.49],[2,.55,5.85,3.42,.35,.53],[2,-7.59,-1.63,3.45,.48,.6],[2,-7.59,4.665,1.45,.935,.48],[2,-7.59,4.67,3.45,.48,.6],[0,7.72,-3.52,5.57,.38,.55]],g0=c=>c.toFixed(3),Pe=`
float sheenSpan(float x, float half_, float soft) { return smoothstep(-soft, soft, x + half_) - smoothstep(-soft, soft, x - half_); }



float sheenOpen(vec3 p, vec3 r, float rough) {
  float up = (2.78 - p.y) / (r.y + .00001), soft = .05 + max(up, 0.) * rough * .45; return up > 0. ? smoothstep(.9 - soft, .9 + soft, p.x + r.x * up) : 1.;
}
vec3 floorSheen(vec3 p, vec3 eye, vec2 tilt, float rough) {
  vec3 look = p - eye; float far_ = length(look); look /= max(far_, .001);
  vec3 r = normalize(vec3(look.x + tilt.x, abs(look.y), look.z + tilt.y));
  float face = clamp(abs(look.y), 0., 1.), turned = .035 + .72 * pow(1. - face, 5.);
  float got = 0., t, flat_ = 1. / max(length(r.xz), .001); vec2 h, soft;
  ${O0.map(([c,o,d,w,G,k])=>`
  t = (${g0(o)} - p.${c?"z":"x"}) / (r.${c?"z":"x"} + ${o>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${c?"x":"z"} + r.${c?"x":"z"} * t, p.y + r.y * t); soft = vec2(.05) + t * rough * vec2(.22, .55);
    got += smoothstep(.16, .56, abs(r.${c?"z":"x"}) * flat_) * sheenSpan(h.x - ${g0(d)}, ${g0(G)}, soft.x) * sheenSpan(h.y - ${g0(w)}, ${g0(k)}, soft.y)${w>2.78?" * sheenOpen(p, r, rough)":""}; }`).join("")}
  return vec3(.84, .93, 1.) * (got * turned);
}
`;var se={x_appliance:[.045,.34],x_gloss_black:[.05,.022,0,.06],x_wood_dark_v:[.026,.42],x_paint:[.022,.36],x_scene:[.045,.06,.96],tansu_0:[.02,.4],piano_0:[.028,.27],x_iron:[.03,.42],chabudai_0:[.024,.34]},ae=new Set(["chabudai_0","tansu_0","piano_0","x_wood_dark_v"]),ne="mix(vec3(.80, .52, .27), .92 * outgoingLight / max(max(outgoingLight.r, outgoingLight.g), .02), .72)",re=[[1.526,2.6,-5.605,1],[2.086,3.7,-.665,1],[5.85,2.24,-1.425,1],[4.575,1.84,-5.285,.8],[5.315,1.84,-5.285,.8],[-4.314,1.6,-.7,.7],[-3.514,4.205,-6.6,.9],[.55,1.89,.194,.7],[-3.402,2.18,-7.2,.9],[-.822,1.96,-7.2,.9],[-4,3.32,-4.7,.8]],y0=[[0,-9,0],[0,-9,0]],Ce={pantry:{coat:[.026,.4],not:[[[7.1,1.7,-5.3],[7.5,1.9,-4.87]],[[7.1,.6,-4.2],[7.5,.95,-3.8]]]},kitchen:{coat:[.045,.24],not:[[[.7,0,-7.7],[2.3,.3,-7.3]],y0]},washroom:{coat:[.055,.15],not:[[[-3.6,.5,-7.4],[-3.1,1.1,-6.9]],y0]},pulls:{coat:[.16,.24],not:[y0,y0]},table:{coat:[.05,.18],not:[[[-9,-9,-9],[9,.835,9]],y0]}},m0={y:2.78,x:.9},S0=[-3.1,2.6,-5.4],ie=([c,o,d])=>c<S0[0]&&o<S0[1]&&d<S0[2],C=c=>c.toFixed(3),P0=`
float glazeSpan(float x, float half_, float soft) { return smoothstep(-soft, soft, x + half_) - smoothstep(-soft, soft, x - half_); }
bool glazeShut(vec3 p, vec3 r, float t) {
  float up = (${C(m0.y)} - p.y) / (r.y + (r.y < 0. ? -.00001 : .00001));
  return up > .0 && up < t && p.x + r.x * up < ${C(m0.x)};
}
float glazeOpen(vec3 p, vec3 r, float rough, float above) {
  if ((p.y < ${C(m0.y)}) != (above > .5)) return 1.;
  float up = (${C(m0.y)} - p.y) / (r.y + (r.y < 0. ? -.00001 : .00001)), soft = .015 + max(up, 0.) * rough * .3;
  return up > 0. ? smoothstep(${C(m0.x)} - soft, ${C(m0.x)} + soft, p.x + r.x * up) : 1.;
}
vec3 glazeLight(vec3 p, vec3 r, float rough) {
  float got = 0., t; vec2 h, soft; vec3 lamp = vec3(0.), d; bool cell = all(lessThan(p, vec3(${S0.map(C).join(", ")})));
  if (!cell) {  ${O0.map(([c,o,d,w,G,k])=>`
  t = (${C(o)} - p.${c?"z":"x"}) / (r.${c?"z":"x"} + ${o>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${c?"x":"z"} + r.${c?"x":"z"} * t, p.y + r.y * t) - vec2(${C(d)}, ${C(w)}); soft = vec2(.012 + t * rough * .30);
    if (abs(h.x) < ${C(G)} + soft.x && abs(h.y) < ${C(k)} + soft.y)
      got += glazeOpen(p, r, rough, ${w>m0.y?"1.":"0."}) * glazeSpan(h.x, ${C(G)}, soft.x) * glazeSpan(h.y, ${C(k)}, soft.y) * (1. - glazeSpan(h.x, .022, soft.x)) * (1. - glazeSpan(h.y, .022, soft.y)) * (.72 + .28 * smoothstep(-${C(k)}, ${C(k)}, h.y)); }`).join("")}
  }
  float tight = 2. / (.0009 + rough * rough * rough * .55);
  ${re.map(([c,o,d,w])=>`
  if (${ie([c,o,d])?"":"!"}cell) { d = vec3(${C(c)}, ${C(o)}, ${C(d)}) - p; t = length(d); d /= t;
  if (dot(r, d) > .6 && !glazeShut(p, d, t)) lamp += vec3(1., .66, .36) * (smoothstep(.60, .88, dot(r, d)) * mix(.42, 1., smoothstep(.10, .60, t)) * ${C(w)} * exp((dot(r, d) - 1.) * tight / (1. + .02 * tight / t)) / (.35 + .30 * t)); }`).join("")}
  return vec3(.80, .92, 1.) * got * 5.2 + lamp * 7.5 * (1. - .75 * rough);
}
vec3 glazed(vec3 p, vec3 eye, vec3 n, vec3 coat, float light) {
  vec3 a = abs(n); if (coat.z > .5) n = a.x > max(a.y, a.z) ? vec3(n.x, 0., 0.) : a.y > a.z ? vec3(0., n.y, 0.) : vec3(0., 0., n.z);
  vec3 look = normalize(p - eye); n = normalize(n); if (dot(n, look) > 0.) n = -n;
  float face = clamp(-dot(n, look), 0., 1.), turned = coat.x + (1. - coat.x) * pow(1. - face, 5.) * (1. - .8 * coat.y);
  return glazeLight(p + n * .004, reflect(look, n), coat.y) * turned * (.12 + .88 * smoothstep(.004, .09, light));
}
`,pe=`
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
  float down = r.y < -.001 ? (.52 - p.y) / r.y : 60.; if (down < t) { vec3 q = p + r * down; vec3 board = vec3(.170, .080, .033) * (.8 + .3 * fract(floor(q.z / .11) * .618)); float rug = inside(q.x, -2.95, -.85, .02) * inside(q.z, -6.6, -4.9, .02); c = vec4(mix(board, vec3(.260, .050, .022), rug), 1.); }
  if (r.z > .001) {
    vec3 q = p + r * ((-4.45 - p.z) / r.z); float side = abs(q.x + 1.925), roll = .74 + .26 * smoothstep(.96, 1.34, q.y); vec3 linen = vec3(.545, .372, .210);
    before(c, linen * .62, padded(q.xy, vec4(-2.695, .66, -1.155, 1.32), .03, soft)); vec2 in_ = vec2(side - .377, q.y - 1.18) / vec2(.367, .205); vec3 stuffed = linen * roll * (1. - .30 * smoothstep(.55, 1.05, max(abs(in_.x), abs(in_.y)))); float throw_ = inside(q.x, -2.50, -2.09, .006) * step(1.115, q.y);
    stuffed = mix(stuffed, mix(vec3(.075, .270, .205), vec3(.480, .270, .130), .8 * smoothstep(.030, .012, abs(q.y - 1.165))) * roll, throw_); before(c, stuffed, padded(vec2(side, q.y), vec4(.010, .96, .744, 1.385), .060, soft));
    q = p + r * ((-4.62 - p.z) / r.z); before(c, vec3(.560, .270, .040) * (.72 + .34 * smoothstep(.98, 1.24, q.y)), padded(q.xy, vec4(-1.62, .985, -1.21, 1.245), .035, soft)); vec2 ik = vec2(fract((q.x + 2.60) / .125) - .5, fract((q.y - .98) / .125) - .5); before(c, mix(vec3(.600, .520, .390), vec3(.130, .230, .300), .8 - .8 * smoothstep(.16, .40, abs(ik.x) * 1.5 + abs(ik.y))) * (.76 + .28 * smoothstep(.98, 1.30, q.y)), padded(q.xy, vec4(-2.63, .985, -2.24, 1.300), .035, soft));
    q = p + r * ((-5.085 - p.z) / r.z); before(c, linen * mix(.46, .86, smoothstep(.80, 1.0, q.y)), padded(vec2(side, q.y), vec4(.006, .820, .750, .985), .045, soft)); before(c, linen * .50, padded(q.xy, vec4(-2.83, .64, -1.02, .826), .02, soft)); before(c, linen * mix(.46, .80, smoothstep(.66, .92, q.y)), padded(vec2(side, q.y), vec4(.766, .62, .902, .950), .02, soft)); { float roll_ = length(vec2(side - .8335, q.y - .948)); before(c, linen * (.66 + .34 * smoothstep(.88, 1.04, q.y)) * (1. - .22 * smoothstep(.062, .096, roll_)), 1. - smoothstep(.099 - soft, .099 + soft, roll_)); }
    q = p + r * ((-5.10 - p.z) / r.z); before(c, vec3(.300, .135, .050), padded(q.xy, vec4(-.844, 1.030, -.396, 1.071), .01, soft)); before(c, vec3(.230, .100, .038), padded(vec2(abs(q.x + .620), q.y), vec4(.170, .53, .205, 1.04), .01, soft)); vec2 lamp = q.xy - vec2(-.620, 1.215); before(c, vec3(.760, .620, .420), 1. - smoothstep(.052, .062, length(lamp))); before(c, vec3(2.4, 1.5, .62), 1. - smoothstep(.010, .030, length((lamp - vec2(0., .115)) * vec2(1., .55)))); }
  { float a = r.y < -.001 ? (.910 - p.y) / r.y : 60.; vec3 q = p + r * a; before(c, vec3(.400, .185, .068) * (.86 + .20 * fract(floor(q.z / .15) * .618)), step(a, down) * inside(q.x, -2.40, -1.12, .006) * inside(q.z, -6.30, -5.54, .006)); a = r.z > .001 ? (-6.30 - p.z) / r.z : 60.; q = p + r * a; before(c, vec3(.240, .105, .040), step(a, down) * inside(q.x, -2.38, -1.14, .006) * inside(q.y, .76, .910, .004)); }
  return c;
}
`,Z0={x_appliance:{from:-6.752,to:-6.785}},le=({from:c,to:o})=>`if (vGlazeAt.z > ${C(c)} && vGlazeAt.x > 5.26 && vGlazeAt.x < 6.06 && vGlazeAt.y < .95) { vec2 in_ = min(vGlazeAt.xy - vec2(5.270, .186), vec2(6.050, .938) - vGlazeAt.xy); outgoingLight *= vec3(1.07, .985, .775) * mix(vec3(.93, .89, .82), vec3(1.), smoothstep(.0, .075, min(in_.x, in_.y))); }

        { vec2 rim_ = abs(vGlazeAt.xy - vec2(5.660, .460)) - vec2(.340, .220); float out_ = max(rim_.x, rim_.y); if (out_ < .012 && vGlazeAt.z > -6.7460) outgoingLight = min(outgoingLight, mix(vec3(.150, .108, .062), vec3(4.), max(smoothstep(.0008, .0060, out_), smoothstep(.0012, .0040, -out_) * step(-6.7318, vGlazeAt.z)))); }
        outgoingLight *= mix(vec3(1.), vec3(.0100, .0074, .0050), 1. - smoothstep(${C(o)}, ${C(c)}, vGlazeAt.z));`;function Fe(c,o,d=se[c.name],w=1,G=null,k=ae.has(c.name)){if(!d||c.userData.glazed)return c;c.userData.glazed=!0;let j=Z0[c.name]?le(Z0[c.name]):"";c.userData.finish=(c.userData.finish?c.userData.finish+"-":"")+"glaze"+(G?"-batch":"")+(k?"-oiled":"")+(j?"-gap":""),d[3]&&c.color.multiplyScalar(d[3]);let Z=c.onBeforeCompile,U=c.customProgramCacheKey?.bind(c),O=U?U():"",J={value:{x:d[0],y:d[1],z:d[2]||0,w:d[3]||1}},F=G&&{value:new Float32Array(G.flat(2))},W=G?`
        for (int i = 0; i < 4; i += 2) if (all(greaterThan(vGlazeAt, uPlain[i])) && all(lessThan(vGlazeAt, uPlain[i + 1]))) light = -1.;`:"";return c.onBeforeCompile=(B,s0)=>{Z?.call(c,B,s0),B.uniforms.glazeInv=o,B.uniforms.uCoat=J,B.uniforms.uGlazeGain={value:w},F&&(B.uniforms.uPlain=F),B.vertexShader=`uniform mat4 glazeInv; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+B.vertexShader.replace("#include <project_vertex>",`
      { mat4 g = glazeInv * modelMatrix; vGlazeAt = (g * vec4(transformed, 1.)).xyz; vGlazeN = mat3(g) * normal; vGlazeEye = (glazeInv * vec4(cameraPosition, 1.)).xyz; }
      #include <project_vertex>`),B.fragmentShader=(F?`uniform vec3 uPlain[4];
`:"")+`uniform vec4 uCoat; uniform float uGlazeGain; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+P0+(d[3]?pe:"")+B.fragmentShader.replace("#include <opaque_fragment>",`
      ${j}
      { vec3 coat = ${c.userData.coat||"uCoat.xyz"}, bend = fwidth(vGlazeN); float was = coat.y; coat.y = min(1., sqrt(coat.y * coat.y + min(.20, .5 * dot(bend, bend))));
        float light = dot(outgoingLight, vec3(.3, .6, .1));
        #if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
          light = max(light, dot(diffuse * vColor.rgb, vec3(.3, .6, .1)));
        #endif${W}
        ${d[3]?`vec4 kept = vec4(0.); float bare = 1.; { vec3 look = normalize(vGlazeAt - vGlazeEye), n = normalize(vGlazeN); if (dot(n, look) > 0.) n = -n; if (vGlazeAt.y > .6) { kept = darkRoom(vGlazeAt, reflect(look, n)); bare = 1. - kept.a; outgoingLight += kept.rgb * KEPT_WARM * (.24 + 1.2 * dot(kept.rgb, vec3(.333))) * (.026 + .5 * pow(1. - clamp(-dot(n, look), 0., 1.), 5.)) * uGlazeGain; } }
        `:""}        if (light >= 0.) outgoingLight += ${k?ne+" * ":""}glazed(vGlazeAt, vGlazeEye, vGlazeN, coat, light / uCoat.w) * ${d[3]?"bare * ":""}(uGlazeGain * (1. - fract(coat.z)) * was / max(coat.y, .001));
      }
      #include <opaque_fragment>`)},c.customProgramCacheKey=()=>`${O}|glaze${G?"-batch":""}${k?"-oiled":""}${j?"-gap":""}`,c}var J0=`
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
`;var{sin:M,cos:R,PI:t0,min:M0,max:i0,abs:a0,hypot:Y0,sqrt:fe}=Math,h0=t0*2,b0=(c,o,d)=>c+(o-c)*d,o0=0,r0=1,X=2,T0=3,C0=4,z0=5,Q0=6,X0=7,N0=8,ve=9,me=10,F0=11,he={x:5.47,y:1.0385,z:-7.212,r:.084},de={x:5.85,y:1.0385,z:-6.952,r:.088,h:.076},xe={x:5.08,y:.95,z:-7.282,r:.063,h:.128},ue={x:6.22,y:.95,z:-7.052,turn:.0997,a:.172,b:.094,h:.018},ge=[[4.65,1.985,-5.4625,.066,1],[5.25,1.985,-5.4625,.066,1],[3.2695,1.0525,-7.351,.076,-1],[3.5695,1.0525,-7.351,.076,1]],ye={y:1.326,r:.004},k0={y:2.2,z:-5.48,r:.022},We=(c,o,d,w)=>c==="brass_pan_01"||c==="utensil_crock_0"||c==="bread_board_0"||c.startsWith("vintage_electric_kettle")||c==="brass_pot_02"&&w<-6.5||c==="x_iron"&&a0(w+5.48)<.006&&d>2.125&&d<2.185&&(a0(o-4.65)<.006||a0(o-5.25)<.006),w0=c=>{let o=M(c*127.1+311.7)*43758.5453;return o-Math.floor(o)};function Ke(c){let o=[],d=[],w=[],G=[],k=0,j=a=>a,Z=(a,y,z,e)=>{let n=j(a);return o.push(n[0],n[1],n[2]),d.push(y,z,e),w.push(k),o.length/3-1},U=(a,y,z)=>{let e=o.length/3;for(let n=0;n<=a;n++)for(let _=0;_<=y;_++)z(_/y,n/a,_,n);for(let n=0;n<a;n++)for(let _=0;_<y;_++){let r=e+n*(y+1)+_;G.push(r,r+1,r+y+2,r,r+y+2,r+y+1)}},O=a=>new q0(...a),J=(a,y=[.31,.17,.93])=>{let z=O(y),e=z.addScaledVector(a,-a.dot(z)).normalize();return[e,new q0().crossVectors(a,e)]},F=(a,y,z,e,n,_=null)=>{let r=O(y).normalize(),[p,u]=J(r,a0(r.z)>.9?[1,0,0]:[0,0,1]),l=0;U(z.length-1,n,(t,v,x,h)=>{let[g,q,E]=z[h];!x&&h&&(l+=Y0(g-z[h-1][0],q-z[h-1][1]));let S=t*h0,H=q*(_?_(S,h/(z.length-1)):1),P=R(S)*H,N=M(S)*H;Z([a[0]+r.x*g+p.x*P+u.x*N,a[1]+r.y*g+p.y*P+u.y*N,a[2]+r.z*g+p.z*P+u.z*N],t,l,E??e)})},W=(a,y,z,e=6,n=null,_)=>{let r=a.length-1,p=new q0,u=0,l=null;U(r,e,(t,v,x,h)=>{x||(p.copy(O(a[M0(r,h+1)])).sub(O(a[i0(0,h-1)])).normalize(),l=J(p,_),h&&(u+=Y0(...a[h].map((P,N)=>P-a[h-1][N]))));let g=t*h0,q=(typeof y=="function"?y(h/r):y)*(n?n(g,h/r):1),E=R(g)*q,S=M(g)*q,H=a[h];Z([H[0]+l[0].x*E+l[1].x*S,H[1]+l[0].y*E+l[1].y*S,H[2]+l[0].z*E+l[1].z*S],t,u,z)})},B=a=>(y,z)=>{let e=typeof a=="function"?a(z):a;return 1/fe((R(y)/e)**2+M(y)**2)};ge.forEach(([a,y,z,e,n],_)=>{k=20+_;let r=e/.066,p=.036*r,u=[a,y,z+n*p/2],l=[0,0,-n];F(u,l,[[0,0,o0+.5],[0,e*.36,o0+.5],[0,e*.7,o0+.5],[.0012,e*.755,o0+.5],[.0012,e*.755,o0],[.0045,e*.8,o0],[p*.5,e*.9,o0],[p*.92,e*.985,o0],[p*.97,e*1.012,o0],[p,e*1.018,o0],[p+.0012,e,o0],[p+.0012,e,r0],[p*.95,e*.965,r0],[p*.5,e*.872,r0],[.006,e*.765,r0],[.0034,e*.7,r0],[.003,e*.36,r0],[.003,0,r0]],o0,40);let t=_<2,v=t?2.158:ye.y,x=z-n*(p/2-.003)*.96,h=x+(t?.003:.002),g=y+e*.93;W([[a,g-.012,x-n*-.004],[a,g+.002,x],[a,g+.016,h],[a,b0(g,v,.5),h],[a,v-.016,h],[a,v-.0085,h]],q=>[.0085,.0085,.0058,.0046,.005,.0066][Math.round(q*5)]*(t?.92:1),X,10,B(.26)),F([a,v,h-.0014],[0,0,1],[[0,.0088],[0,.0088],[0,.005],[0,.005],[.0028,.005],[.0028,.005],[.0028,.0088],[.0028,.0088],[0,.0088]],X,18);for(let q of[-.0042,.0042])F([a+q*r,g-.004,x+.0012],[0,0,1],[[0,.0024],[.0012,.0023],[.002,.0014],[.0022,0]],F0,8);t&&W(Array.from({length:23},(q,E)=>{let S=E/22,H=k0.r+.0026;if(S<.5){let I=t0*(1.12-S*2*1.12);return[a,k0.y+M(I)*H,k0.z+R(I)*H]}let P=(S-.5)*2,N=t0+i0(0,P-.35)/.65*t0*1.25;return P<.35?[a,b0(k0.y,v+2e-4,P/.35),b0(k0.z+H,h-.007,(P/.35)**2.6)]:[a,v-2e-4+M(N)*.007*1.02,h+R(N)*.007]}),.0019,X,6,null,[1,0,0])});{let{x:a,y,z,r:e}=he,n=[a,y,z],_=[-.93,0,.36],r=(t,v,x=0)=>[a+_[0]*t-_[2]*x,y+v,z+_[2]*t+_[0]*x];k=1,F(n,[0,1,0],[[0,0,X],[0,.078,X],[.0012,.0805,X],[.0045,.0815,X],[.0045,.0815],[.012,e],[.028,e*.995],[.046,e*.955],[.066,e*.87],[.086,e*.745],[.102,e*.622],[.113,e*.548],[.118,e*.535],[.118,e*.535,X],[.12,e*.56,X],[.1222,e*.552,X],[.1222,e*.552,T0],[.1262,e*.5],[.133,e*.39],[.1385,e*.245],[.1405,e*.13],[.1412,.004]],T0,44),F([a,y+.1405,z],[0,1,0],[[0,.0062],[.003,.0046],[.007,.005],[.011,.0092],[.016,.0104],[.02,.0082],[.0225,.003],[.0228,0]],z0+.5,16);let p=[[.06,.04],[.08,.05],[.095,.066],[.105,.085],[.114,.105],[.127,.121],[.141,.128]].map(([t,v])=>r(t,v)),u=[.02,.0175,.0142,.0118,.0102,.0092,.0098];W(p,t=>u[Math.round(t*6)],T0,14),W([r(.139,.1272),r(.1425,.1288),r(.143,.129),r(.139,.1275)],t=>[.01,.0105,.0082,.0076][Math.round(t*3)],X,14);for(let t of[-1,1])F(r(t*.046,.112),[_[0]*t,.55,_[2]*t],[[0,.0085],[.003,.0078],[.006,.005],[.0075,0]],X,10);let l=Array.from({length:25},(t,v)=>{let x=t0*v/24;return r(R(x)*.0545*(1+.1*M(x)),.1155+.108*M(x)**.62)});W(l,.0022,X,7),F(r(-.029,.2235),_,[[0,.0042],[.002,.0072],[.006,.0078],[.011,.0066],[.029,.0088],[.047,.0066],[.052,.0078],[.056,.0072],[.058,.0042]],z0+.5,14)}{let{x:a,y,z,r:e,h:n}=de,_=[a,y,z];k=2,F(_,[0,1,0],[[.001,0,X],[.001,e*.88,X],[.001,e*.88],[.0045,e*.965],[.012,e*.992],[n*.5,e],[n*.93,e*1.003],[n*.97,e*1.022],[n,e*1.028],[n+.0014,e*1.008],[n+.0014,e*1.008,r0],[n*.97,e*.975,r0],[n*.62,e*.968,r0],[n*.6,e*.968,r0]],o0,52),k=3,F([a,y+n*.66,z],[0,1,0],[[.0016,e*.968],[4e-4,e*.95],[0,e*.72],[0,e*.4],[0,0]],me,36),k=2;let r=[.9,0,.43],p=(t,v,x)=>[a+r[0]*t-r[2]*v,y+x,z+r[2]*t+r[0]*v];for(let t of[-1,1]){W(Array.from({length:15},(v,x)=>{let h=t0*x/14;return p(t*(e+.0015+.024*M(h)**.7),R(h)*.026,n*.7+.006*M(h))}),v=>.0034+8e-4*M(t0*v),F0,8);for(let v of[-.026,.026])F(p(t*e*.965,v,n*.7),[r[0]*t,0,r[2]*t],[[0,.0088],[.003,.0086],[.0046,.007],[.005,.004],[.0062,.0034],[.0068,0]],F0,12)}k=41;let u=[.34,-.94],l=(t,v)=>[a+u[0]*t+.01,y+v,z+u[1]*t];W([l(-.02,n*.54),l(-.012,n*.6),l(0,n*.69),l(.05,n*.92),l(e*.985,n*1.075),l(.13,n*1.31),l(.176,n*1.55),l(.18,n*1.57)],t=>[.013,.012,.0058,.0044,.0045,.005,.0056,.002][Math.round(t*7)],z0,9,B(t=>t<.2?.35:.8),[0,1,0])}{let{x:a,y,z,r:e,h:n}=xe,_=[a,y,z];k=4,F(_,[0,1,0],[[0,0],[0,e*.84],[.002,e*.875],[.01,e*.9],[n*.3,e*.965],[n*.62,e],[n*.86,e*.985],[n*.915,e*.955],[n*.94,e*.985],[n*.975,e*1.045],[n,e*1.03],[n*1.008,e*.975],[n*.99,e*.915],[n*.9,e*.885],[n*.52,e*.9],[n*.5,0]],Q0,44);for(let g of[-1,1])W(Array.from({length:9},(q,E)=>{let S=t0*E/8;return[a+g*(e*.97+.013*M(S)),y+n*.7+R(S)*.017,z+.006*g]}),q=>.005+.0014*a0(R(t0*q)),Q0,8,B(1.5));let r=(g,q,E,S,H,P,N=z0)=>{k=42+g;let I=O([M(E)*M(q),R(q),R(E)*M(q)*.55]).normalize(),Y=H.length-1,D=[a-I.x*.05,y+n*.55,z-I.z*.045];return W(Array.from({length:Y+1},(s,b)=>D.map((i,f)=>i+I.toArray()[f]*S*H[b][0])),s=>H[Math.round(s*Y)][1],N,12,B(P)),[D,I,S]},p=g=>[[0,.0044],[.3,.0042],[.6,.0046],[.7,.006],[.76,g*.62],[.82,g*.93],[.88,g],[.94,g*.82],[.98,g*.45],[1,.001]],u=g=>g<.64?.92:.3;r(0,.3,-1.35,.245,p(.019),u),r(1,.13,-1.9,.268,p(.0215),u),r(2,.1,1.2,.262,[[0,.0044],[.55,.0044],[.68,.0058],[.72,.015],[.75,.0185],[.97,.0205],[.995,.0195],[1,.01]],g=>g<.4?.92:.17),r(3,.27,2,.24,p(.0165),u);let[l,t]=r(4,.3,1.35,.125,[[0,.005],[.1,.0062],[.75,.0052],[.88,.0072],[.97,.0068],[1,.003]],1,C0),[v,x]=J(t),h=l.map((g,q)=>g+t.toArray()[q]*.122);for(let g=0;g<5;g++){let q=g*t0/5+.2;W(Array.from({length:19},(E,S)=>{let H=S/18,P=-R(t0*H)*(.0048+.0195*M(t0*H)**.75),N=.094*M(t0*H)**.8;return h.map((I,Y)=>I+t.toArray()[Y]*N+(v.toArray()[Y]*R(q)+x.toArray()[Y]*M(q))*P)}),85e-5,C0,4)}}{let{x:a,y,z,turn:e,a:n,b:_,h:r}=ue,p=R(e),u=M(e);j=([s,b,i])=>[a+p*s+u*i,y+b,z-u*s+p*i],k=5;let l=[[0,.004,0],[.002,.001,0],[r-.003,0,0],[r-8e-4,.001,0],[r,.0034,0],[r,.0034,0],[r,.06,0],[r,.094,1]];U(l.length-1,56,(s,b,i,f)=>{let A=s*h0,L=5.5,V=R(A),K=M(A),e0=1/(a0(V)**L+a0(K)**L)**(1/L),[Q,l0]=l[f],u0=i0(0,n-l0)*e0*V*(f===7?0:1),v0=i0(0,_-l0)*e0*K*(f===7?0:1);Z([u0,Q,v0],u0,v0,ve)});let t=.092,v=.066,x=.071,h=.034,g=-.052,q=-.016,E=(s,b,i=1)=>{let f=R(s),A=M(s);return[(A<0?-.1*(1-a0(f)**3)*0:A**.92*x)*b*i,a0(f)**.82*Math.sign(f)*v*b*i]};k=6;let S=30,H=40,P=(s,b)=>{let i=a0((s+.012)*.86+b*.5),f=a0((s+.012)*.5-b*.86);return M0(i,f)};U(S,H,(s,b,i,f)=>{let A=b0(-t,h,1-(1-b)**1),L=i0(0,1-(a0(A)/t)**2.5)**.5,[V,K]=E(s*h0,L),e0=i0(0,M(s*h0)),Q=P(A,K),l0=e0>.25?-.0052*Math.exp(-((Q/.005)**2))+.003*Math.exp(-(((Q-.0105)/.0045)**2)):0,u0=.0016*M(A*90+1)*R(K*80)*e0;Z([g+A,r+i0(0,V+(l0+u0)*M0(1,L*1.6)),q+K],Q,e0,X0)});let N=i0(0,1-(h/t)**2.5)**.5,I=(s,b,i)=>U(3,H,(f,A,L,V)=>{let[K,e0]=E(f*h0,N,i),Q=[1,.955,.5,0][V];Z(s(x*.42+(K-x*.42)*Q,e0*Q),Q,f,b)});I((s,b)=>[g+h,r+s,q+b],N0,1);let Y=(s,b)=>{I((i,f)=>s(b,i,f),N0,.99),I((i,f)=>s(0,i,f),N0,.99),U(1,H,(i,f,A,L)=>{let[V,K]=E(i*h0,N,.99);Z(s(L*b,V,K),.02,.7,X0)})};Y((s,b,i)=>[.028+b*.985,r+4e-4+s,.004+i*.92],.0105);{let b=R(.19),i=M(.19);Y((f,A,L)=>[.066+(A*b-f*i)*.985+.004,r+.001+A*i*.92+f*b,-.022+L*.92+A*.1],.0105)}k=7;let D=.079;W([[-.11,r+.0062,D],[-.108,r+.0062,D],[-.075,r+.0064,D],[-.03,r+.0066,D-.001],[-.01,r+.0064,D],[-.0085,r+.0064,D]],s=>[.004,.0078,.0072,.008,.0074,.0058][Math.round(s*5)],z0+.5,10,B(.62),[0,1,0]);{let b=o.length/3;for(let i=0;i<=14;i++){let f=i/14,A=b0(-.009,.142,f),L=.0092*(1-.75*i0(0,f-.82)/.18*i0(0,f-.82)/.18);[[-L*.55,.003],[L,2e-4],[L,0],[-L*.55,.0014]].forEach(([K,e0],Q)=>Z([A,r+.0042*(1-f*.55)+e0,D+K],Q/3,f,C0))}for(let i=0;i<14;i++)for(let f=0;f<4;f++){let A=b+i*4+f,L=b+i*4+(f+1)%4;G.push(A,L,L+4,A,L+4,A+4)}}for(let s=0;s<18;s++){k=60+s;let b=s*2.4,i=[.018+.03*w0(s)-.02*w0(s+9),r,.052*R(b)+.012],f=9e-4+.0015*w0(s+20)**2;F(i,[w0(s)-.5,1,w0(s+5)-.5],[[0,f*.5],[f*.7,f],[f*1.6,0]],N0,5)}j=s=>s}let s0=new K0;s0.setAttribute("position",new A0(o,3)),s0.setAttribute("made",new A0(d,3)),s0.setAttribute("own",new A0(w,1)),s0.setIndex(G),s0.computeVertexNormals(),s0.computeBoundingSphere();let f0=new W0({side:U0});f0.name="cookware",f0.userData.noTone=!0,f0.customProgramCacheKey=()=>"cookware",f0.onBeforeCompile=a=>{a.uniforms.potInv=c,a.vertexShader=`uniform mat4 potInv; attribute vec3 made; attribute float own; varying vec4 vPot; varying vec3 vPotAt, vPotN, vPotEye;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPot = vec4(made, own); vPotN = normal; vPotAt = position; vPotEye = (potInv * vec4(cameraPosition, 1.)).xyz;`),a.fragmentShader=`varying vec4 vPot; varying vec3 vPotAt, vPotN, vPotEye;
`+I0+ze+a.fragmentShader.replace("#include <color_fragment>",`
 diffuseColor.rgb = cooked(vPotAt, vPotEye, normalize(vPotN + vec3(0., .0001, 0.)), vPot);`)};let E0=new V0(s0,f0);return E0.name="The cookware",E0}var be=`

vec3 ckStory(vec3 c, vec3 n, vec3 look, vec3 key, vec3 pane, float gloss, float deep) {
  float turn = smoothstep(-.02, .38, dot(n, key)), grey = dot(c, vec3(.30, .59, .11)), out_ = 1. - clamp(-dot(look, n), 0., 1.); vec3 shade = max(mix(vec3(grey), c, 1.16), vec3(0.)) * vec3(.56, .47, .58);
  vec3 o = mix(shade, c * vec3(1.08, 1.02, .92), turn) * (.88 + .16 * n.y); o += (c * .8 + .05) * vec3(.62, .80, .95) * smoothstep(.52, .92, out_) * smoothstep(-.35, .55, dot(n, pane)) * .75;
  float mark = dot(n, normalize(normalize(key + pane * .6) - look)); return (o + gloss * vec3(1., .96, .86) * (smoothstep(.974, .990, mark) * .55 + smoothstep(.78, 1., mark) * .13)) * deep; }
`,I0=P0+be+J0+`
float ckHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float ckNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(ckHash(i), ckHash(i + vec2(1., 0.)), u.x), mix(ckHash(i + vec2(0., 1.)), ckHash(i + 1.), u.x), u.y); }

vec3 ckRoom(vec3 p, vec3 r, float rough) { float s = .10 + rough * .6; vec3 c = mix(vec3(.150, .085, .045), vec3(.560, .440, .290), smoothstep(-.22 - s, -.06 + s, r.y)); c = mix(c, vec3(.230, .140, .072), smoothstep(.52 - s, .62 + s, r.y)); return c + glazeLight(p, r, rough) * .62; }
vec3 ckGrain(vec3 q, vec3 dark, vec3 pale, float id) { float w = ckNoise(vec2(q.x * 30. + id, q.z * 260.)) * .6 + ckNoise(vec2(q.x * 12., q.z * 90.) + id) * .4; return mix(dark, pale, w); }
`,ze=`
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
`;var{sin:_0,cos:ee,PI:B0,max:D0,hypot:ke}=Math,d0=1,we=.05,_e=.2,$e=.35,qe=.5,oe=.65,p0=.8,c0={back:-7.432,front:.394,east:7.566,west:-4.634},Ye=.151,L0=[["back",3.706,5.626,.94,1.96,2],["back",4.156,5.176,2.82,4.08,1],["back",-2.144,-1.124,2.82,4.08,1],["front",-2.302,-1.541,.667,1.7,1],["front",5.458,6.218,.624,1.657,1],["front",-2.359,-1.598,2.795,3.918,1],["front",1.849,2.609,2.894,4.017,1],["front",5.471,6.232,2.858,3.981,1],["east",-3.929,-3.109,4.99,6.15,1],["west",-1.412,-.944,3.159,3.934,1]],x0={top:2.8,edge:.98},te=(c,o,d,w)=>c==="back"?[o,d,c0.back-w]:c==="front"?[o,d,c0.front+w]:c==="east"?[c0.east+w,d,o]:[c0.west-w,d,o],Ae=(c,o,d)=>c==="back"?[o,c0.back-d]:c==="front"?[o,d-c0.front]:c==="east"?[d,o-c0.east]:[d,c0.west-o],Qe=(c,o,d,w)=>c==="x_wood_v"&&L0.some(([G,k,j,Z,U,O])=>{let[J,F]=Ae(G,o,w);return F>(O>1?-.006:-.064)&&F<.205&&J>k-.076&&J<j+.076&&d<U+.01&&d>Z-(O>1?.01:.156)}),Se=[[[-.058,.001],[-.058,-.012]],[[-.058,-.012],[-.0565,-.0155],[-.053,-.017],[-.0495,-.0155],[-.048,-.012]],[[-.048,-.012],[-.046,-.0135]],[[-.046,-.0135],[-.012,-.0135]],[[-.012,-.0135],[-.009,-.0175],[-.003,-.019],[.006,-.018],[.013,-.0135],[.016,-.007],[.018,.002]]],Ne=[[[-.058,.001],[-.058,-.004]],[[-.058,-.004],[-.056,-.005],[.01,-.005]],[[.01,-.005],[.016,-.003],[.018,.002]]],Le=[[[.018,.002],[.018,.114]]],Ge=[[[.017,.113],[.047,.113]],[[.047,.113],[.0525,.1145],[.056,.119]],[[.056,.119],[.056,.147]],[[.056,.147],[.078,.147]]],He=[[[.0595,.146],[.0595,.1235]],[[.0595,.1235],[.0605,.1215],[.0625,.1205]],[[.0625,.1205],[.09,.1205]],[[.09,.1205],[.0925,.1235]],[[.0925,.1235],[.0965,.1245],[.0995,.128],[.1015,.134]],[[.1015,.134],[.1015,.1505]]];function Xe(c){let o=j0();return L0.forEach(([d,w,G,k,j,Z],U)=>{let O=(p,u,l,t,v,x)=>o.put(te(d,p,u,l),t,v,x),J=Z===1,F=d==="west",W=([p,u,l,t],v,x,{foot:h=null,least:g=[-1,-1],down:q=!1}={})=>v.forEach((E,S)=>{let H=s=>p+D0(s,g[0]),P=s=>u-D0(s,g[1]),N=s=>h??l+(q&&s<.018?-.004:s),I=s=>t-s,Y=S*.011,D=(s,b)=>{o.id=U*8+s;let i=Y;o.net(E.length-1,1,(f,A,L,V)=>{let[K,e0]=E[V];V&&(i+=L?0:ke(K-E[V-1][0],e0-E[V-1][1]));let[Q,l0]=b(K,L);O(Q,l0,e0,s<2?l0:Q,i,x)})};D(0,(s,b)=>[H(s),b?I(s):N(s)]),D(1,(s,b)=>[P(s),b?I(s):N(s)]),D(2,(s,b)=>[b?P(s):H(s),I(s)]),h===null&&D(3,(s,b)=>[b?P(s):H(s),N(s)])}),B=[w,G,k,j],s0=J?{foot:k}:{};W(B,F?Ne:Se,we,s0),W(B,Le,_e,s0);let f0=(w+G)/2;if((J?[B]:[[w,f0+.023,k,j],[f0-.023,G,k,j]]).forEach((p,u)=>{let[l,t,v,x]=p;W(p,Ge,$e,{down:J,least:J?void 0:u?[.023,-1]:[-1,.023]}),W(p,He,qe);let h=(l+t)/2,g=(v+x)/2+.028,q=.0995,E=(i,f,A,L)=>{o.id=U*8+(i?4:5),[[[-.011,.1505],[-.011,.14]],[[-.011,.14],[-.0095,.1345],[-.0065,.129],[-.0045,.1262]],[[-.0045,.1262],[.0045,.1262]],[[.0045,.1262],[.0065,.129],[.0095,.1345],[.011,.14]],[[.011,.14],[.011,.1505]]].forEach((V,K)=>o.net(V.length-1,1,(e0,Q,l0,u0)=>{let[v0,R0]=V[u0],$0=l0?L:A;i?O(f+v0,$0,R0,$0,v0+K*.007,oe):O($0,f+v0,R0,$0,v0+K*.007,oe)}))};E(!0,h,v+q,x-q),E(!1,g,l+q,h-.0045),E(!1,g,h+.0045,t-q);let S=J||!u?1:-1,H=S>0?l+.058:t-.058,P=S>0?t-.0765:l+.0765,N=(i,f,A)=>te(d,i,f,A),I=N(0,0,-1).map((i,f)=>i-N(0,0,0)[f]);o.id=100+U;for(let i of[v+(x-v)*.2,x-(x-v)*.2])o.turned(N(H,i-.031,.1175),[0,1,0],[[0,6e-4],[.004,.0033],[.0074,.0022],[.0076,.0046],[.0544,.0046],[.0546,.0022],[.058,.0033],[.062,6e-4]],d0,7);let Y=g-.105;o.turned(N(P,Y,.1206),I,[[0,.0115],[.0026,.0112],[.004,.0062],[.013,.0054],[.0165,.0052],[.0182,4e-4]],d0,11),o.cord([[0,.004],[5e-4,-.012],[.001,-.03],[0,-.048],[-.002,-.062],[-.004,-.071],[-.0045,-.078]].map(([i,f],A)=>N(P-i*S,Y+f,.1075-[0,.001,.002,.003,.005,.008,.009][A])),i=>.0036+9e-4*_0(i*9)+(i>.8?.0022*_0((i-.8)/.2*B0*.86):0),d0,7),o.cord([[0,0],[.012,.001],[.022,.0025],[.031,.002]].map(([i,f])=>N(P+i*S,Y+f,.109)),i=>.0042-.0016*i,d0,6);let D=h-.115*S,s=v+.0765,b=Math.min(.23,(t-l)*.4);o.turned(N(D,s,.1206),I,[[0,.007],[.0026,.0066],[.0032,.0042],[.0104,.0046],[.013,.0055],[.0138,4e-4]],d0,8),o.cord(Array.from({length:9},(i,f)=>{let A=[0,.3,.6,.86,.9,.93,.96,.98,1][f],L=D0(0,(A-.86)/.14);return N(D+S*(A*b-L*L*.006),s+.0125*_0(L*B0*.75),.112-.004*L)}),i=>.0024+.0028*(1-i**8),d0+.5,6,i=>1/Math.sqrt((ee(i)/1.25)**2+(_0(i)/.5)**2),N(0,1,0).map((i,f)=>i-N(0,0,0)[f])),o.turned(N(D+S*b*.52,s-.01,.112),[0,1,0],[[0,.0052],[.0034,.005],[.0036,.003],[.0165,.0028],[.018,3e-4]],d0,6)}),!J)return;if(F){o.id=U*8+6;let p=k+.003,u=w-.058,l=G+.058;o.net(1,1,(t,v)=>{let x=t?G-.017:w+.017,h=v?.1145:0;O(x,p,h,x,h,p0)}),o.net(1,1,(t,v)=>{let x=t?l:u,h=v?0:-.0055;O(x,p,h,x,h,p0)}),o.net(1,1,(t,v)=>O(t?l:u,v?p-.058:p,-.0055,t?l:u,-.044-v*.058,p0));return}o.id=U*8+6;let a=k+.003,y=Array.from({length:8},(p,u)=>{let l=u/7*B0;return[-.044-.0185*_0(l),a-.02+.02*ee(l)-(u===7?.002:0)]}),z=w-.072,e=G+.072;o.net(1,1,(p,u)=>{let l=p?G-.017:w+.017,t=u?.1145:0;O(l,a,t,l,t,p0)}),o.net(1,1,(p,u)=>{let l=p?e:z,t=u?0:-.044;O(l,a,t,l,t,p0)}),o.net(7,1,(p,u,l,t)=>O(p?e:z,y[t][1],y[t][0],p?e:z,-.044-t*.009,p0)),o.net(1,1,(p,u)=>O(p?e:z,y[7][1],u?0:-.044,p?e:z,.2+u*.044,p0));for(let p of[z,e])o.net(7,1,(u,l,t,v)=>{let[x,h]=y[v];O(p,h,t?0:x,.31+x,h,p0)});if(k-.04<x0.top&&G<x0.edge)return;o.id=U*8+7;let n=[[-.04,-.0165],[-.128,-.0165]],_=[[-.128,-.0165],[-.132,-.019],[-.139,-.019],[-.144,-.015],[-.147,-.008],[-.148,.001]],r=[w-.046,G+.046];for(let p of[n,_])o.net(p.length-1,1,(u,l,t,v)=>O(r[t],k+p[v][0],p[v][1],r[t],p[v][0],p0+.1));for(let p of r)o.net(6,1,(u,l,t,v)=>{let[x,h]=[...n,..._.slice(1)][v];O(p,k+x,t?.001:h,x,h,p0+.1)})}),o.mesh("The casements","casements",c,I0+ce()+Ee,"casement")}var Ee=`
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
`;var Oe=.55,G0={front:[.23,.184,.12],east:[.196,.156,.102],back:[.123,.134,.143],west:[.184,.147,.096]},n0=c=>{let o=String(+c.toFixed(4));return o.includes(".")?o:o+"."};var H0=c=>L0.filter(([o])=>o===c).map(([o,d,w,G,k])=>{let j=(o==="front"||o==="back")&&d<x0.edge,Z=G>x0.top-.1;return`spillOf(q, vec4(${[(d+w)/2,(G+k)/2,(w-d)/2,(k-G)/2].map(n0).join(", ")}))${j?Z?` * step(${n0(x0.top)}, q.y)`:` * step(q.y, ${n0(x0.top)})`:""}`}).join(" + "),ce=()=>`
float spillOf(vec2 q, vec4 w) { vec2 d = max(abs(q - w.xy) - w.zw, 0.); float k = max(0., 1. - dot(d, d) * ${n0(1/Oe**2)}); k *= k * k; return k * k; }
vec3 windowSpill(vec3 p) {
  vec2 q = p.xy;
  if (p.z > ${n0(c0.front-.16)}) return vec3(${G0.front.map(n0).join(", ")}) * min(1., ${H0("front")});
  if (p.z < ${n0(c0.back+.16)}) return vec3(${G0.back.map(n0).join(", ")}) * min(1., ${H0("back")});
  q = p.zy;
  if (p.x > ${n0(c0.east-.16)}) return vec3(${G0.east.map(n0).join(", ")}) * min(1., ${H0("east")});
  if (p.x < ${n0(c0.west+.16)}) return vec3(${G0.west.map(n0).join(", ")}) * min(1., ${H0("west")});
  return vec3(0.);
}
`;var T={ridge:-3.519,up:[.86205,.5068],board:.2063,boards:22,sheet:5.5174,foot:5.4222,from:-4.119,bay:.56,wide:.09,rafters:21},$={under:2.74,from:-4.634,to:-.1,board:4.534/24,edge:[2.751,2.777],joist:-6.958,bay:.52,wide:.092,foot:2.55},m=c=>{let o=String(+c.toFixed(5));return/\./.test(o)?o:o+"."},co=`
float roofHeight(vec3 p){ return ${m(T.up[0])}*p.y+${m(T.up[1])}*abs(p.z-(${m(T.ridge)})); }
float roofHash(vec2 q){ return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); }

bool roofBoard(vec3 p, vec3 n, out vec3 at, out vec2 own){
  at=vec3(0.); own=vec2(0.); if(p.y<4.09||abs(n.y)<.8||abs(n.y)>.92||abs(roofHeight(p)-${m(T.sheet)})>.012) return false;
  float a=abs(p.z-(${m(T.ridge)}))/${m(T.up[0]*T.board)}, row=floor(a), side=p.z>${m(T.ridge)}?37.:0.;
  float along=(p.x-(${m(T.from+T.wide/2)}))/${m(T.bay)}+floor(4.*roofHash(vec2(row,side)));
  at=vec3(a-row,row,floor(along*.25)); own=vec2(roofHash(vec2(row+side,at.z)),roofHash(vec2(at.z+7.,row+side))); return true;
}
vec3 roofBoarding(vec3 c, vec3 p, vec3 at, vec2 own, vec3 grain){
  float foot=fwidth(abs(p.z-(${m(T.ridge)}))/${m(T.up[0])})+1e-5;
  float d=min(at.x,1.-at.x)*${m(T.board)}-(grain.b-.45)*.0012;
  float gap=clamp((.0022-d)/foot+.5,0.,1.)*min(1.,.0044/foot), ease=(1.-smoothstep(.0022,.0135+foot,d))*min(1.,.0135/foot);
  c*=mix(vec3(1.),mix(vec3(.86,.85,.82),vec3(1.10,1.09,1.05),own.x)*mix(vec3(1.02,.99,.95),vec3(.99,1.01,1.03),own.y),.8);

  float bay=mod(p.x-(${m(T.from)}),${m(T.bay)}), near=min(max(bay-${m(T.wide)},0.),${m(T.bay)}-bay);
  c*=(1.-.24*exp(-near*near/.0030))*(1.-.70*(1.-smoothstep(0.,.004+.7*fwidth(p.x),near)));
  return c*(1.-.17*ease)*(1.-.62*gap);
}

vec3 lampGone(vec3 c, vec3 p, float k){
  vec3 d=p-vec3(-3.300,4.300,-6.620); float r=length(d)/.249, own=smoothstep(-3.50,-3.44,p.x)*(1.-smoothstep(-3.03,-2.97,p.x)); if(r>9.) return c;
  c/=1.+k*mix(.25,1.,own)*pow(max(r,.6),-3.)*(1.-smoothstep(4.,7.,r));

  float l=max(dot(c,vec3(.2126,.7152,.0722)),.0001), over=max(l/.034,1.); return mix(c,min(l,.034)*pow(over,.24)*mix(c/l,vec3(2.24,.70,.125),max(min(1.,.6*(over-1.)),1.-smoothstep(1.5,4.5,r))),1.-smoothstep(5.,9.,r)); }

vec3 rafterArris(vec3 c, vec3 p, vec3 n, vec3 grain){
  if(p.y<3.99||p.y>6.41) return c;
  float h=roofHeight(p)-${m(T.foot)}, x=mod(p.x-(${m(T.from)})+.02,${m(T.bay)})-.02; if(h<-.006||h>.125||x<-.004||x>${m(T.wide+.004)}) return c;
  float d=1.; if(abs(n.x)>.9) d=h; else if(abs(n.y)>.8&&abs(n.y)<.92&&h<.02) d=min(x,${m(T.wide)}-x); else return c;
  float foot=length(vec2(fwidth(h),fwidth(p.x)))+1e-5, wave=.004*sin(p.z*5.3+floor((p.x+4.2)/${m(T.bay)})*2.1)+.003*sin(p.z*13.7+p.x*9.);
  float k=1.-smoothstep(.003,.017+foot,max(d,0.)+wave*.7+.004*smoothstep(.35,.75,grain.b));
  c=mix(c,c*vec3(1.50,1.42,1.30),.62*k*min(1.,.017/foot));
  return abs(n.x)>.9?c*(1.-.26*smoothstep(.030,.092,h))*(1.-.80*smoothstep(.090-.5*foot,.097,h)):c;
}
bool loftBoard(vec3 p, vec3 n, out vec3 at, out vec2 own){
  at=vec3(0.); own=vec2(0.); if(abs(p.y-${m($.under)})>.004||abs(n.y)<.9||p.x>${m($.to+.01)}) return false;
  float a=(p.x-(${m($.from)}))/${m($.board)}, row=floor(a), along=(p.z-(${m($.joist+$.wide/2)}))/${m($.bay)}+floor(5.*roofHash(vec2(row,91.)));
  at=vec3(a-row,row,floor(along*.2)); own=vec2(roofHash(vec2(row+53.,at.z)),roofHash(vec2(at.z+7.,row+53.))); return true;
}
vec3 loftBoarding(vec3 c, vec3 p, vec3 at, vec2 own, vec3 grain){
  float foot=fwidth(p.x)+1e-5, d=min(at.x,1.-at.x)*${m($.board)}-(grain.b-.45)*.0012;
  float gap=clamp((.0022-d)/foot+.5,0.,1.)*min(1.,.0044/foot), ease=(1.-smoothstep(.0022,.0135+foot,d))*min(1.,.0135/foot);
  float bay=mod(p.z-(${m($.joist)}),${m($.bay)}), near=min(max(bay-${m($.wide)},0.),${m($.bay)}-bay);
  c*=mix(vec3(1.),mix(vec3(.86,.85,.82),vec3(1.10,1.09,1.05),own.x)*mix(vec3(1.02,.99,.95),vec3(.99,1.01,1.03),own.y),.8);
  c*=(1.-.24*exp(-near*near/.0030))*(1.-.60*(1.-smoothstep(0.,.004+.7*fwidth(p.z),near)));
  return c*(1.-.17*ease)*(1.-.62*gap);
}

vec3 loftEdge(vec3 c, vec3 p, vec3 grain){
  if(abs(p.x-(${m($.to)}))>.003||p.y<${m($.edge[0])}||p.y>${m($.edge[1])}) return c;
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
  if(p.y>2.48&&p.y<${m($.under+.02)}&&p.x<${m($.to-.001)}) {
    c*=vec3(1.27,1.11,.90);
    float z=mod(p.z-(${m($.joist)})+.02,${m($.bay)})-.02; bool joist=p.y>${m($.foot-.003)}&&z>-.004&&z<${m($.wide+.004)}&&abs(n.x)<.5; float wide=max(length(dFdx(p)),length(dFdy(p)));
    c=joist?hewn(c,p.x,abs(n.y)>.7?z:p.y-${m($.foot)},floor((p.z+7.2)/${m($.bay)}),wide):hewn(c,p.z,abs(n.y)>.7?p.x+4.7:p.y-2.4,40.,wide);
    c*=vec3(.86,.89,1.02);
  }
  if(p.y<${m($.foot-.01)}||p.y>${m($.under+.02)}||p.x>${m($.to-.001)}||p.x<${m($.from-.01)}) return c;
  float h=p.y-${m($.foot)}, z=mod(p.z-(${m($.joist)})+.02,${m($.bay)})-.02; if(z<-.004||z>${m($.wide+.004)}) return c;
  float d=1.; if(abs(n.z)>.9) d=h; else if(abs(n.y)>.9&&h<.02) d=min(z,${m($.wide)}-z); else return c;
  float foot=length(vec2(fwidth(p.y),fwidth(p.z)))+1e-5, wave=.004*sin(p.x*5.3+floor((p.z+7.2)/${m($.bay)})*2.1)+.003*sin(p.x*13.7+p.z*9.);
  float k=1.-smoothstep(.003,.017+foot,max(d,0.)+wave*.7+.004*smoothstep(.35,.75,grain.b));
  c=mix(c,c*vec3(1.50,1.42,1.30),.55*k*min(1.,.017/foot));
  return abs(n.z)>.9?c*(1.-.30*smoothstep(.05,.18,h))*(1.-.70*smoothstep(.184-.5*foot,.192,h)):c;
}
`;var ao={value:{x:0,y:0}},no={value:0},ro=[0,1,2].map(()=>({value:[0,0,0,0]})),io={value:1},po=`if(uSunDown.x>.001&&abs(normalize(cross(dFdx(roomPoint),dFdy(roomPoint))).y)>.9&&(abs(roomPoint.y-.10)<.02||abs(roomPoint.y-.52)<.02||abs(roomPoint.y-2.812)<.03)){
            vec3 sunLit=max(lightMapTexel.rgb,vec3(.001)); float sunFull=dot(sunLit,vec3(.2126,.7152,.0722)), sunMost=roomPoint.y>1.||roomPoint.x<1.?.046:.068;
            outgoingLight*=mix(vec3(1.),min(sunFull,sunMost+.008*(1.-exp(-(sunFull-sunMost)/.05)))*mix(sunLit/sunFull,vec3(1.06,.995,.92),smoothstep(.09,.30,sunFull))/sunLit,uSunDown.x*smoothstep(sunMost,sunMost+.01,sunFull)); }`;export{ce as a,Pe as b,ne as c,Ce as d,P0 as e,Fe as f,J0 as g,he as h,de as i,We as j,Ke as k,be as l,I0 as m,c0 as n,Ye as o,L0 as p,Qe as q,Xe as r,T as s,co as t,ao as u,no as v,ro as w,io as x,po as y};
