import{d as Z0}from"./chunk-MBX5C3RE.js";import{Ba as S0,Ca as j0,Da as V0,g as W0,oa as A0,xa as K0}from"./chunk-3CJ6TN35.js";var P0=[[2,.55,-1.98,3.355,.35,.535],[2,.55,-1.92,1.185,.35,.485],[2,.55,2.23,3.455,.35,.535],[2,.55,5.84,1.14,.35,.49],[2,.55,5.85,3.42,.35,.53],[2,-7.59,-1.63,3.45,.48,.6],[2,-7.59,4.665,1.45,.935,.48],[2,-7.59,4.67,3.45,.48,.6],[0,7.72,-3.52,5.57,.38,.55]],y0=a=>a.toFixed(3),Me=`
float sheenSpan(float x, float half_, float soft) { return smoothstep(-soft, soft, x + half_) - smoothstep(-soft, soft, x - half_); }



float sheenOpen(vec3 p, vec3 r, float rough) {
  float up = (2.78 - p.y) / (r.y + .00001), soft = .05 + max(up, 0.) * rough * .45; return up > 0. ? smoothstep(.9 - soft, .9 + soft, p.x + r.x * up) : 1.;
}
vec3 floorSheen(vec3 p, vec3 eye, vec2 tilt, float rough) {
  vec3 look = p - eye; float far_ = length(look); look /= max(far_, .001);
  vec3 r = normalize(vec3(look.x + tilt.x, abs(look.y), look.z + tilt.y));
  float face = clamp(abs(look.y), 0., 1.), turned = .035 + .72 * pow(1. - face, 5.);
  float got = 0., t, flat_ = 1. / max(length(r.xz), .001); vec2 h, soft;
  ${P0.map(([a,o,x,$,G,w])=>`
  t = (${y0(o)} - p.${a?"z":"x"}) / (r.${a?"z":"x"} + ${o>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${a?"x":"z"} + r.${a?"x":"z"} * t, p.y + r.y * t); soft = vec2(.05) + t * rough * vec2(.22, .55);
    got += smoothstep(.16, .56, abs(r.${a?"z":"x"}) * flat_) * sheenSpan(h.x - ${y0(x)}, ${y0(G)}, soft.x) * sheenSpan(h.y - ${y0($)}, ${y0(w)}, soft.y)${$>2.78?" * sheenOpen(p, r, rough)":""}; }`).join("")}
  return vec3(.84, .93, 1.) * (got * turned);
}
`;var se={x_appliance:[.045,.34],x_gloss_black:[.05,.022,0,.06],x_wood_dark_v:[.026,.42],x_paint:[.022,.36],x_scene:[.045,.06,.96],tansu_0:[.02,.4],piano_0:[.028,.27],x_iron:[.03,.42],chabudai_0:[.024,.34]},ne=new Set(["chabudai_0","tansu_0","piano_0","x_wood_dark_v"]),re="mix(vec3(.80, .52, .27), .92 * outgoingLight / max(max(outgoingLight.r, outgoingLight.g), .02), .72)",ie=[[1.526,2.6,-5.605,1],[2.086,3.7,-.665,1],[5.85,2.24,-1.425,1],[4.575,1.84,-5.285,.8],[5.315,1.84,-5.285,.8],[-4.314,1.6,-.7,.7],[-3.514,4.205,-6.6,.9],[.55,1.89,.194,.7],[-3.402,2.18,-7.2,.9],[-.822,1.96,-7.2,.9],[-4,3.32,-4.7,.8]],b0=[[0,-9,0],[0,-9,0]],Be={pantry:{coat:[.026,.4],not:[[[7.1,1.7,-5.3],[7.5,1.9,-4.87]],[[7.1,.6,-4.2],[7.5,.95,-3.8]]]},kitchen:{coat:[.045,.24],not:[[[.7,0,-7.7],[2.3,.3,-7.3]],b0]},washroom:{coat:[.055,.15],not:[[[-3.6,.5,-7.4],[-3.1,1.1,-6.9]],b0]},pulls:{coat:[.16,.24],not:[b0,b0]},table:{coat:[.05,.18],not:[[[-9,-9,-9],[9,.835,9]],b0]}},h0={y:2.78,x:.9},N0=[-3.1,2.6,-5.4],le=([a,o,x])=>a<N0[0]&&o<N0[1]&&x<N0[2],C=a=>a.toFixed(3),M0=`
float glazeSpan(float x, float half_, float soft) { return smoothstep(-soft, soft, x + half_) - smoothstep(-soft, soft, x - half_); }
bool glazeShut(vec3 p, vec3 r, float t) {
  float up = (${C(h0.y)} - p.y) / (r.y + (r.y < 0. ? -.00001 : .00001));
  return up > .0 && up < t && p.x + r.x * up < ${C(h0.x)};
}
float glazeOpen(vec3 p, vec3 r, float rough, float above) {
  if ((p.y < ${C(h0.y)}) != (above > .5)) return 1.;
  float up = (${C(h0.y)} - p.y) / (r.y + (r.y < 0. ? -.00001 : .00001)), soft = .015 + max(up, 0.) * rough * .3;
  return up > 0. ? smoothstep(${C(h0.x)} - soft, ${C(h0.x)} + soft, p.x + r.x * up) : 1.;
}
vec3 glazeLight(vec3 p, vec3 r, float rough) {
  float got = 0., t; vec2 h, soft; vec3 lamp = vec3(0.), d; bool cell = all(lessThan(p, vec3(${N0.map(C).join(", ")})));
  if (!cell) {  ${P0.map(([a,o,x,$,G,w])=>`
  t = (${C(o)} - p.${a?"z":"x"}) / (r.${a?"z":"x"} + ${o>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${a?"x":"z"} + r.${a?"x":"z"} * t, p.y + r.y * t) - vec2(${C(x)}, ${C($)}); soft = vec2(.012 + t * rough * .30);
    if (abs(h.x) < ${C(G)} + soft.x && abs(h.y) < ${C(w)} + soft.y)
      got += glazeOpen(p, r, rough, ${$>h0.y?"1.":"0."}) * glazeSpan(h.x, ${C(G)}, soft.x) * glazeSpan(h.y, ${C(w)}, soft.y) * (1. - glazeSpan(h.x, .022, soft.x)) * (1. - glazeSpan(h.y, .022, soft.y)) * (.72 + .28 * smoothstep(-${C(w)}, ${C(w)}, h.y)); }`).join("")}
  }
  float tight = 2. / (.0009 + rough * rough * rough * .55);
  ${ie.map(([a,o,x,$])=>`
  if (${le([a,o,x])?"":"!"}cell) { d = vec3(${C(a)}, ${C(o)}, ${C(x)}) - p; t = length(d); d /= t;
  if (dot(r, d) > .6 && !glazeShut(p, d, t)) lamp += vec3(1., .66, .36) * (smoothstep(.60, .88, dot(r, d)) * mix(.42, 1., smoothstep(.10, .60, t)) * ${C($)} * exp((dot(r, d) - 1.) * tight / (1. + .02 * tight / t)) / (.35 + .30 * t)); }`).join("")}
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
`,J0={x_appliance:{from:-6.752,to:-6.785}},fe=({from:a,to:o})=>`if (vGlazeAt.z > ${C(a)} && vGlazeAt.x > 5.26 && vGlazeAt.x < 6.06 && vGlazeAt.y < .95) { vec2 in_ = min(vGlazeAt.xy - vec2(5.270, .186), vec2(6.050, .938) - vGlazeAt.xy); outgoingLight *= vec3(1.07, .985, .775) * mix(vec3(.93, .89, .82), vec3(1.), smoothstep(.0, .075, min(in_.x, in_.y))); }

        { vec2 rim_ = abs(vGlazeAt.xy - vec2(5.660, .460)) - vec2(.340, .220); float out_ = max(rim_.x, rim_.y); if (out_ < .012 && vGlazeAt.z > -6.7460) outgoingLight = min(outgoingLight, mix(vec3(.150, .108, .062), vec3(4.), max(smoothstep(.0008, .0060, out_), smoothstep(.0012, .0040, -out_) * step(-6.7318, vGlazeAt.z)))); }
        outgoingLight *= mix(vec3(1.), vec3(.0100, .0074, .0050), 1. - smoothstep(${C(o)}, ${C(a)}, vGlazeAt.z));`;function Fe(a,o,x=se[a.name],$=1,G=null,w=ne.has(a.name)){if(!x||a.userData.glazed)return a;a.userData.glazed=!0;let V=J0[a.name]?fe(J0[a.name]):"";a.userData.finish=(a.userData.finish?a.userData.finish+"-":"")+"glaze"+(G?"-batch":"")+(w?"-oiled":"")+(V?"-gap":""),x[3]&&a.color.multiplyScalar(x[3]);let Z=a.onBeforeCompile,U=a.customProgramCacheKey?.bind(a),O=U?U():"",J={value:{x:x[0],y:x[1],z:x[2]||0,w:x[3]||1}},B=G&&{value:new Float32Array(G.flat(2))},W=G?`
        for (int i = 0; i < 4; i += 2) if (all(greaterThan(vGlazeAt, uPlain[i])) && all(lessThan(vGlazeAt, uPlain[i + 1]))) light = -1.;`:"";return a.onBeforeCompile=(I,a0)=>{Z?.call(a,I,a0),I.uniforms.glazeInv=o,I.uniforms.uCoat=J,I.uniforms.uGlazeGain={value:$},B&&(I.uniforms.uPlain=B),I.vertexShader=`uniform mat4 glazeInv; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+I.vertexShader.replace("#include <project_vertex>",`
      { mat4 g = glazeInv * modelMatrix; vGlazeAt = (g * vec4(transformed, 1.)).xyz; vGlazeN = mat3(g) * normal; vGlazeEye = (glazeInv * vec4(cameraPosition, 1.)).xyz; }
      #include <project_vertex>`),I.fragmentShader=(B?`uniform vec3 uPlain[4];
`:"")+`uniform vec4 uCoat; uniform float uGlazeGain; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+M0+(x[3]?pe:"")+I.fragmentShader.replace("#include <opaque_fragment>",`
      ${V}
      { vec3 coat = ${a.userData.coat||"uCoat.xyz"}, bend = fwidth(vGlazeN); float was = coat.y; coat.y = min(1., sqrt(coat.y * coat.y + min(.20, .5 * dot(bend, bend))));
        float light = dot(outgoingLight, vec3(.3, .6, .1));
        #if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
          light = max(light, dot(diffuse * vColor.rgb, vec3(.3, .6, .1)));
        #endif${W}
        ${x[3]?`vec4 kept = vec4(0.); float bare = 1.; { vec3 look = normalize(vGlazeAt - vGlazeEye), n = normalize(vGlazeN); if (dot(n, look) > 0.) n = -n; if (vGlazeAt.y > .6) { kept = darkRoom(vGlazeAt, reflect(look, n)); bare = 1. - kept.a; outgoingLight += kept.rgb * KEPT_WARM * (.24 + 1.2 * dot(kept.rgb, vec3(.333))) * (.026 + .5 * pow(1. - clamp(-dot(n, look), 0., 1.), 5.)) * uGlazeGain; } }
        `:""}        if (light >= 0.) outgoingLight += ${w?re+" * ":""}glazed(vGlazeAt, vGlazeEye, vGlazeN, coat, light / uCoat.w) * ${x[3]?"bare * ":""}(uGlazeGain * (1. - fract(coat.z)) * was / max(coat.y, .001));
      }
      #include <opaque_fragment>`)},a.customProgramCacheKey=()=>`${O}|glaze${G?"-batch":""}${w?"-oiled":""}${V?"-gap":""}`,a}var Y0=`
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
`;var{sin:M,cos:R,PI:t0,min:T0,max:i0,abs:s0,hypot:Q0,sqrt:ve}=Math,d0=t0*2,z0=(a,o,x)=>a+(o-a)*x,o0=0,r0=1,X=2,C0=3,B0=4,k0=5,X0=6,ee=7,L0=8,me=9,he=10,F0=11,de={x:5.47,y:1.0385,z:-7.212,r:.084},xe={x:5.85,y:1.0385,z:-6.952,r:.088,h:.076},ue={x:5.08,y:.95,z:-7.282,r:.063,h:.128},ge={x:6.22,y:.95,z:-7.052,turn:.0997,a:.172,b:.094,h:.018},ye=[[4.65,1.985,-5.4625,.066,1],[5.25,1.985,-5.4625,.066,1],[3.2695,1.0525,-7.351,.076,-1],[3.5695,1.0525,-7.351,.076,1]],be={y:1.326,r:.004},w0={y:2.2,z:-5.48,r:.022},Ke=(a,o,x,$)=>a==="brass_pan_01"||a==="utensil_crock_0"||a==="bread_board_0"||a.startsWith("vintage_electric_kettle")||a==="brass_pot_02"&&$<-6.5||a==="x_iron"&&s0($+5.48)<.006&&x>2.125&&x<2.185&&(s0(o-4.65)<.006||s0(o-5.25)<.006),$0=a=>{let o=M(a*127.1+311.7)*43758.5453;return o-Math.floor(o)};function je(a){let o=[],x=[],$=[],G=[],w=0,V=n=>n,Z=(n,b,k,e)=>{let r=V(n);return o.push(r[0],r[1],r[2]),x.push(b,k,e),$.push(w),o.length/3-1},U=(n,b,k)=>{let e=o.length/3;for(let r=0;r<=n;r++)for(let _=0;_<=b;_++)k(_/b,r/n,_,r);for(let r=0;r<n;r++)for(let _=0;_<b;_++){let i=e+r*(b+1)+_;G.push(i,i+1,i+b+2,i,i+b+2,i+b+1)}},O=n=>new A0(...n),J=(n,b=[.31,.17,.93])=>{let k=O(b),e=k.addScaledVector(n,-n.dot(k)).normalize();return[e,new A0().crossVectors(n,e)]},B=(n,b,k,e,r,_=null)=>{let i=O(b).normalize(),[p,g]=J(i,s0(i.z)>.9?[1,0,0]:[0,0,1]),f=0;U(k.length-1,r,(t,m,u,h)=>{let[y,q,H]=k[h];!u&&h&&(f+=Q0(y-k[h-1][0],q-k[h-1][1]));let S=t*d0,E=q*(_?_(S,h/(k.length-1)):1),P=R(S)*E,N=M(S)*E;Z([n[0]+i.x*y+p.x*P+g.x*N,n[1]+i.y*y+p.y*P+g.y*N,n[2]+i.z*y+p.z*P+g.z*N],t,f,H??e)})},W=(n,b,k,e=6,r=null,_)=>{let i=n.length-1,p=new A0,g=0,f=null;U(i,e,(t,m,u,h)=>{u||(p.copy(O(n[T0(i,h+1)])).sub(O(n[i0(0,h-1)])).normalize(),f=J(p,_),h&&(g+=Q0(...n[h].map((P,N)=>P-n[h-1][N]))));let y=t*d0,q=(typeof b=="function"?b(h/i):b)*(r?r(y,h/i):1),H=R(y)*q,S=M(y)*q,E=n[h];Z([E[0]+f[0].x*H+f[1].x*S,E[1]+f[0].y*H+f[1].y*S,E[2]+f[0].z*H+f[1].z*S],t,g,k)})},I=n=>(b,k)=>{let e=typeof n=="function"?n(k):n;return 1/ve((R(b)/e)**2+M(b)**2)};ye.forEach(([n,b,k,e,r],_)=>{w=20+_;let i=e/.066,p=.036*i,g=[n,b,k+r*p/2],f=[0,0,-r];B(g,f,[[0,0,o0+.5],[0,e*.36,o0+.5],[0,e*.7,o0+.5],[.0012,e*.755,o0+.5],[.0012,e*.755,o0],[.0045,e*.8,o0],[p*.5,e*.9,o0],[p*.92,e*.985,o0],[p*.97,e*1.012,o0],[p,e*1.018,o0],[p+.0012,e,o0],[p+.0012,e,r0],[p*.95,e*.965,r0],[p*.5,e*.872,r0],[.006,e*.765,r0],[.0034,e*.7,r0],[.003,e*.36,r0],[.003,0,r0]],o0,40);let t=_<2,m=t?2.158:be.y,u=k-r*(p/2-.003)*.96,h=u+(t?.003:.002),y=b+e*.93;W([[n,y-.012,u-r*-.004],[n,y+.002,u],[n,y+.016,h],[n,z0(y,m,.5),h],[n,m-.016,h],[n,m-.0085,h]],q=>[.0085,.0085,.0058,.0046,.005,.0066][Math.round(q*5)]*(t?.92:1),X,10,I(.26)),B([n,m,h-.0014],[0,0,1],[[0,.0088],[0,.0088],[0,.005],[0,.005],[.0028,.005],[.0028,.005],[.0028,.0088],[.0028,.0088],[0,.0088]],X,18);for(let q of[-.0042,.0042])B([n+q*i,y-.004,u+.0012],[0,0,1],[[0,.0024],[.0012,.0023],[.002,.0014],[.0022,0]],F0,8);t&&W(Array.from({length:23},(q,H)=>{let S=H/22,E=w0.r+.0026;if(S<.5){let F=t0*(1.12-S*2*1.12);return[n,w0.y+M(F)*E,w0.z+R(F)*E]}let P=(S-.5)*2,N=t0+i0(0,P-.35)/.65*t0*1.25;return P<.35?[n,z0(w0.y,m+2e-4,P/.35),z0(w0.z+E,h-.007,(P/.35)**2.6)]:[n,m-2e-4+M(N)*.007*1.02,h+R(N)*.007]}),.0019,X,6,null,[1,0,0])});{let{x:n,y:b,z:k,r:e}=de,r=[n,b,k],_=[-.93,0,.36],i=(t,m,u=0)=>[n+_[0]*t-_[2]*u,b+m,k+_[2]*t+_[0]*u];w=1,B(r,[0,1,0],[[0,0,X],[0,.078,X],[.0012,.0805,X],[.0045,.0815,X],[.0045,.0815],[.012,e],[.028,e*.995],[.046,e*.955],[.066,e*.87],[.086,e*.745],[.102,e*.622],[.113,e*.548],[.118,e*.535],[.118,e*.535,X],[.12,e*.56,X],[.1222,e*.552,X],[.1222,e*.552,C0],[.1262,e*.5],[.133,e*.39],[.1385,e*.245],[.1405,e*.13],[.1412,.004]],C0,44),B([n,b+.1405,k],[0,1,0],[[0,.0062],[.003,.0046],[.007,.005],[.011,.0092],[.016,.0104],[.02,.0082],[.0225,.003],[.0228,0]],k0+.5,16);let p=[[.06,.04],[.08,.05],[.095,.066],[.105,.085],[.114,.105],[.127,.121],[.141,.128]].map(([t,m])=>i(t,m)),g=[.02,.0175,.0142,.0118,.0102,.0092,.0098];W(p,t=>g[Math.round(t*6)],C0,14),W([i(.139,.1272),i(.1425,.1288),i(.143,.129),i(.139,.1275)],t=>[.01,.0105,.0082,.0076][Math.round(t*3)],X,14);for(let t of[-1,1])B(i(t*.046,.112),[_[0]*t,.55,_[2]*t],[[0,.0085],[.003,.0078],[.006,.005],[.0075,0]],X,10);let f=Array.from({length:25},(t,m)=>{let u=t0*m/24;return i(R(u)*.0545*(1+.1*M(u)),.1155+.108*M(u)**.62)});W(f,.0022,X,7),B(i(-.029,.2235),_,[[0,.0042],[.002,.0072],[.006,.0078],[.011,.0066],[.029,.0088],[.047,.0066],[.052,.0078],[.056,.0072],[.058,.0042]],k0+.5,14)}{let{x:n,y:b,z:k,r:e,h:r}=xe,_=[n,b,k];w=2,B(_,[0,1,0],[[.001,0,X],[.001,e*.88,X],[.001,e*.88],[.0045,e*.965],[.012,e*.992],[r*.5,e],[r*.93,e*1.003],[r*.97,e*1.022],[r,e*1.028],[r+.0014,e*1.008],[r+.0014,e*1.008,r0],[r*.97,e*.975,r0],[r*.62,e*.968,r0],[r*.6,e*.968,r0]],o0,52),w=3,B([n,b+r*.66,k],[0,1,0],[[.0016,e*.968],[4e-4,e*.95],[0,e*.72],[0,e*.4],[0,0]],he,36),w=2;let i=[.9,0,.43],p=(t,m,u)=>[n+i[0]*t-i[2]*m,b+u,k+i[2]*t+i[0]*m];for(let t of[-1,1]){W(Array.from({length:15},(m,u)=>{let h=t0*u/14;return p(t*(e+.0015+.024*M(h)**.7),R(h)*.026,r*.7+.006*M(h))}),m=>.0034+8e-4*M(t0*m),F0,8);for(let m of[-.026,.026])B(p(t*e*.965,m,r*.7),[i[0]*t,0,i[2]*t],[[0,.0088],[.003,.0086],[.0046,.007],[.005,.004],[.0062,.0034],[.0068,0]],F0,12)}w=41;let g=[.34,-.94],f=(t,m)=>[n+g[0]*t+.01,b+m,k+g[1]*t];W([f(-.02,r*.54),f(-.012,r*.6),f(0,r*.69),f(.05,r*.92),f(e*.985,r*1.075),f(.13,r*1.31),f(.176,r*1.55),f(.18,r*1.57)],t=>[.013,.012,.0058,.0044,.0045,.005,.0056,.002][Math.round(t*7)],k0,9,I(t=>t<.2?.35:.8),[0,1,0])}{let{x:n,y:b,z:k,r:e,h:r}=ue,_=[n,b,k];w=4,B(_,[0,1,0],[[0,0],[0,e*.84],[.002,e*.875],[.01,e*.9],[r*.3,e*.965],[r*.62,e],[r*.86,e*.985],[r*.915,e*.955],[r*.94,e*.985],[r*.975,e*1.045],[r,e*1.03],[r*1.008,e*.975],[r*.99,e*.915],[r*.9,e*.885],[r*.52,e*.9],[r*.5,0]],X0,44);for(let y of[-1,1])W(Array.from({length:9},(q,H)=>{let S=t0*H/8;return[n+y*(e*.97+.013*M(S)),b+r*.7+R(S)*.017,k+.006*y]}),q=>.005+.0014*s0(R(t0*q)),X0,8,I(1.5));let i=(y,q,H,S,E,P,N=k0)=>{w=42+y;let F=O([M(H)*M(q),R(q),R(H)*M(q)*.55]).normalize(),Y=E.length-1,D=[n-F.x*.05,b+r*.55,k-F.z*.045];return W(Array.from({length:Y+1},(s,z)=>D.map((l,v)=>l+F.toArray()[v]*S*E[z][0])),s=>E[Math.round(s*Y)][1],N,12,I(P)),[D,F,S]},p=y=>[[0,.0044],[.3,.0042],[.6,.0046],[.7,.006],[.76,y*.62],[.82,y*.93],[.88,y],[.94,y*.82],[.98,y*.45],[1,.001]],g=y=>y<.64?.92:.3;i(0,.3,-1.35,.245,p(.019),g),i(1,.13,-1.9,.268,p(.0215),g),i(2,.1,1.2,.262,[[0,.0044],[.55,.0044],[.68,.0058],[.72,.015],[.75,.0185],[.97,.0205],[.995,.0195],[1,.01]],y=>y<.4?.92:.17),i(3,.27,2,.24,p(.0165),g);let[f,t]=i(4,.3,1.35,.125,[[0,.005],[.1,.0062],[.75,.0052],[.88,.0072],[.97,.0068],[1,.003]],1,B0),[m,u]=J(t),h=f.map((y,q)=>y+t.toArray()[q]*.122);for(let y=0;y<5;y++){let q=y*t0/5+.2;W(Array.from({length:19},(H,S)=>{let E=S/18,P=-R(t0*E)*(.0048+.0195*M(t0*E)**.75),N=.094*M(t0*E)**.8;return h.map((F,Y)=>F+t.toArray()[Y]*N+(m.toArray()[Y]*R(q)+u.toArray()[Y]*M(q))*P)}),85e-5,B0,4)}}{let{x:n,y:b,z:k,turn:e,a:r,b:_,h:i}=ge,p=R(e),g=M(e);V=([s,z,l])=>[n+p*s+g*l,b+z,k-g*s+p*l],w=5;let f=[[0,.004,0],[.002,.001,0],[i-.003,0,0],[i-8e-4,.001,0],[i,.0034,0],[i,.0034,0],[i,.06,0],[i,.094,1]];U(f.length-1,56,(s,z,l,v)=>{let A=s*d0,L=5.5,j=R(A),K=M(A),e0=1/(s0(j)**L+s0(K)**L)**(1/L),[Q,p0]=f[v],g0=i0(0,r-p0)*e0*j*(v===7?0:1),m0=i0(0,_-p0)*e0*K*(v===7?0:1);Z([g0,Q,m0],g0,m0,me)});let t=.092,m=.066,u=.071,h=.034,y=-.052,q=-.016,H=(s,z,l=1)=>{let v=R(s),A=M(s);return[(A<0?-.1*(1-s0(v)**3)*0:A**.92*u)*z*l,s0(v)**.82*Math.sign(v)*m*z*l]};w=6;let S=30,E=40,P=(s,z)=>{let l=s0((s+.012)*.86+z*.5),v=s0((s+.012)*.5-z*.86);return T0(l,v)};U(S,E,(s,z,l,v)=>{let A=z0(-t,h,1-(1-z)**1),L=i0(0,1-(s0(A)/t)**2.5)**.5,[j,K]=H(s*d0,L),e0=i0(0,M(s*d0)),Q=P(A,K),p0=e0>.25?-.0052*Math.exp(-((Q/.005)**2))+.003*Math.exp(-(((Q-.0105)/.0045)**2)):0,g0=.0016*M(A*90+1)*R(K*80)*e0;Z([y+A,i+i0(0,j+(p0+g0)*T0(1,L*1.6)),q+K],Q,e0,ee)});let N=i0(0,1-(h/t)**2.5)**.5,F=(s,z,l)=>U(3,E,(v,A,L,j)=>{let[K,e0]=H(v*d0,N,l),Q=[1,.955,.5,0][j];Z(s(u*.42+(K-u*.42)*Q,e0*Q),Q,v,z)});F((s,z)=>[y+h,i+s,q+z],L0,1);let Y=(s,z)=>{F((l,v)=>s(z,l,v),L0,.99),F((l,v)=>s(0,l,v),L0,.99),U(1,E,(l,v,A,L)=>{let[j,K]=H(l*d0,N,.99);Z(s(L*z,j,K),.02,.7,ee)})};Y((s,z,l)=>[.028+z*.985,i+4e-4+s,.004+l*.92],.0105);{let z=R(.19),l=M(.19);Y((v,A,L)=>[.066+(A*z-v*l)*.985+.004,i+.001+A*l*.92+v*z,-.022+L*.92+A*.1],.0105)}w=7;let D=.079;W([[-.11,i+.0062,D],[-.108,i+.0062,D],[-.075,i+.0064,D],[-.03,i+.0066,D-.001],[-.01,i+.0064,D],[-.0085,i+.0064,D]],s=>[.004,.0078,.0072,.008,.0074,.0058][Math.round(s*5)],k0+.5,10,I(.62),[0,1,0]);{let z=o.length/3;for(let l=0;l<=14;l++){let v=l/14,A=z0(-.009,.142,v),L=.0092*(1-.75*i0(0,v-.82)/.18*i0(0,v-.82)/.18);[[-L*.55,.003],[L,2e-4],[L,0],[-L*.55,.0014]].forEach(([K,e0],Q)=>Z([A,i+.0042*(1-v*.55)+e0,D+K],Q/3,v,B0))}for(let l=0;l<14;l++)for(let v=0;v<4;v++){let A=z+l*4+v,L=z+l*4+(v+1)%4;G.push(A,L,L+4,A,L+4,A+4)}}for(let s=0;s<18;s++){w=60+s;let z=s*2.4,l=[.018+.03*$0(s)-.02*$0(s+9),i,.052*R(z)+.012],v=9e-4+.0015*$0(s+20)**2;B(l,[$0(s)-.5,1,$0(s+5)-.5],[[0,v*.5],[v*.7,v],[v*1.6,0]],L0,5)}V=s=>s}let a0=new j0;a0.setAttribute("position",new S0(o,3)),a0.setAttribute("made",new S0(x,3)),a0.setAttribute("own",new S0($,1)),a0.setIndex(G),a0.computeVertexNormals(),a0.computeBoundingSphere();let f0=new K0({side:W0});f0.name="cookware",f0.userData.noTone=!0,f0.customProgramCacheKey=()=>"cookware",f0.onBeforeCompile=n=>{n.uniforms.potInv=a,n.vertexShader=`uniform mat4 potInv; attribute vec3 made; attribute float own; varying vec4 vPot; varying vec3 vPotAt, vPotN, vPotEye;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPot = vec4(made, own); vPotN = normal; vPotAt = position; vPotEye = (potInv * vec4(cameraPosition, 1.)).xyz;`),n.fragmentShader=`varying vec4 vPot; varying vec3 vPotAt, vPotN, vPotEye;
`+I0+ke+n.fragmentShader.replace("#include <color_fragment>",`
 diffuseColor.rgb = cooked(vPotAt, vPotEye, normalize(vPotN + vec3(0., .0001, 0.)), vPot);`)};let O0=new V0(a0,f0);return O0.name="The cookware",O0}var ze=`

vec3 ckStory(vec3 c, vec3 n, vec3 look, vec3 key, vec3 pane, float gloss, float deep) {
  float turn = smoothstep(-.02, .38, dot(n, key)), grey = dot(c, vec3(.30, .59, .11)), out_ = 1. - clamp(-dot(look, n), 0., 1.); vec3 shade = max(mix(vec3(grey), c, 1.16), vec3(0.)) * vec3(.56, .47, .58);
  vec3 o = mix(shade, c * vec3(1.08, 1.02, .92), turn) * (.88 + .16 * n.y); o += (c * .8 + .05) * vec3(.62, .80, .95) * smoothstep(.52, .92, out_) * smoothstep(-.35, .55, dot(n, pane)) * .75;
  float mark = dot(n, normalize(normalize(key + pane * .6) - look)); return (o + gloss * vec3(1., .96, .86) * (smoothstep(.974, .990, mark) * .55 + smoothstep(.78, 1., mark) * .13)) * deep; }
`,I0=M0+ze+Y0+`
float ckHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float ckNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(ckHash(i), ckHash(i + vec2(1., 0.)), u.x), mix(ckHash(i + vec2(0., 1.)), ckHash(i + 1.), u.x), u.y); }

vec3 ckRoom(vec3 p, vec3 r, float rough) { float s = .10 + rough * .6; vec3 c = mix(vec3(.150, .085, .045), vec3(.560, .440, .290), smoothstep(-.22 - s, -.06 + s, r.y)); c = mix(c, vec3(.230, .140, .072), smoothstep(.52 - s, .62 + s, r.y)); return c + glazeLight(p, r, rough) * .62; }
vec3 ckGrain(vec3 q, vec3 dark, vec3 pale, float id) { float w = ckNoise(vec2(q.x * 30. + id, q.z * 260.)) * .6 + ckNoise(vec2(q.x * 12., q.z * 90.) + id) * .4; return mix(dark, pale, w); }
`,ke=`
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
`;var{sin:_0,cos:oe,PI:D0,max:R0,hypot:we}=Math,x0=1,$e=.05,_e=.2,qe=.35,Ae=.5,te=.65,l0=.8,c0={back:-7.432,front:.394,east:7.566,west:-4.634},Qe=.151,G0=[["back",3.706,5.626,.94,1.96,2],["back",4.156,5.176,2.82,4.08,1],["back",-2.144,-1.124,2.82,4.08,1],["front",-2.302,-1.541,.667,1.7,1],["front",5.458,6.218,.624,1.657,1],["front",-2.359,-1.598,2.795,3.918,1],["front",1.849,2.609,2.894,4.017,1],["front",5.471,6.232,2.858,3.981,1],["east",-3.929,-3.109,4.99,6.15,1],["west",-1.412,-.944,3.159,3.934,1]],u0={top:2.8,edge:.98},ce=(a,o,x,$)=>a==="back"?[o,x,c0.back-$]:a==="front"?[o,x,c0.front+$]:a==="east"?[c0.east+$,x,o]:[c0.west-$,x,o],Se=(a,o,x)=>a==="back"?[o,c0.back-x]:a==="front"?[o,x-c0.front]:a==="east"?[x,o-c0.east]:[x,c0.west-o],Xe=(a,o,x,$)=>a==="x_wood_v"&&G0.some(([G,w,V,Z,U,O])=>{let[J,B]=Se(G,o,$);return B>(O>1?-.006:-.064)&&B<.205&&J>w-.076&&J<V+.076&&x<U+.01&&x>Z-(O>1?.01:.156)}),Ne=[[[-.058,.001],[-.058,-.012]],[[-.058,-.012],[-.0565,-.0155],[-.053,-.017],[-.0495,-.0155],[-.048,-.012]],[[-.048,-.012],[-.046,-.0135]],[[-.046,-.0135],[-.012,-.0135]],[[-.012,-.0135],[-.009,-.0175],[-.003,-.019],[.006,-.018],[.013,-.0135],[.016,-.007],[.018,.002]]],Le=[[[-.058,.001],[-.058,-.004]],[[-.058,-.004],[-.056,-.005],[.01,-.005]],[[.01,-.005],[.016,-.003],[.018,.002]]],Ge=[[[.018,.002],[.018,.114]]],Ee=[[[.017,.113],[.047,.113]],[[.047,.113],[.0525,.1145],[.056,.119]],[[.056,.119],[.056,.147]],[[.056,.147],[.078,.147]]],He=[[[.0595,.146],[.0595,.1235]],[[.0595,.1235],[.0605,.1215],[.0625,.1205]],[[.0625,.1205],[.09,.1205]],[[.09,.1205],[.0925,.1235]],[[.0925,.1235],[.0965,.1245],[.0995,.128],[.1015,.134]],[[.1015,.134],[.1015,.1505]]];function eo(a){let o=Z0();return G0.forEach(([x,$,G,w,V,Z],U)=>{let O=(p,g,f,t,m,u)=>o.put(ce(x,p,g,f),t,m,u),J=Z===1,B=x==="west",W=([p,g,f,t],m,u,{foot:h=null,least:y=[-1,-1],down:q=!1}={})=>m.forEach((H,S)=>{let E=s=>p+R0(s,y[0]),P=s=>g-R0(s,y[1]),N=s=>h??f+(q&&s<.018?-.004:s),F=s=>t-s,Y=S*.011,D=(s,z)=>{o.id=U*8+s;let l=Y;o.net(H.length-1,1,(v,A,L,j)=>{let[K,e0]=H[j];j&&(l+=L?0:we(K-H[j-1][0],e0-H[j-1][1]));let[Q,p0]=z(K,L);O(Q,p0,e0,s<2?p0:Q,l,u)})};D(0,(s,z)=>[E(s),z?F(s):N(s)]),D(1,(s,z)=>[P(s),z?F(s):N(s)]),D(2,(s,z)=>[z?P(s):E(s),F(s)]),h===null&&D(3,(s,z)=>[z?P(s):E(s),N(s)])}),I=[$,G,w,V],a0=J?{foot:w}:{};W(I,B?Le:Ne,$e,a0),W(I,Ge,_e,a0);let f0=($+G)/2;if((J?[I]:[[$,f0+.023,w,V],[f0-.023,G,w,V]]).forEach((p,g)=>{let[f,t,m,u]=p;W(p,Ee,qe,{down:J,least:J?void 0:g?[.023,-1]:[-1,.023]}),W(p,He,Ae);let h=(f+t)/2,y=(m+u)/2+.028,q=.0995,H=(l,v,A,L)=>{o.id=U*8+(l?4:5),[[[-.011,.1505],[-.011,.14]],[[-.011,.14],[-.0095,.1345],[-.0065,.129],[-.0045,.1262]],[[-.0045,.1262],[.0045,.1262]],[[.0045,.1262],[.0065,.129],[.0095,.1345],[.011,.14]],[[.011,.14],[.011,.1505]]].forEach((j,K)=>o.net(j.length-1,1,(e0,Q,p0,g0)=>{let[m0,U0]=j[g0],q0=p0?L:A;l?O(v+m0,q0,U0,q0,m0+K*.007,te):O(q0,v+m0,U0,q0,m0+K*.007,te)}))};H(!0,h,m+q,u-q),H(!1,y,f+q,h-.0045),H(!1,y,h+.0045,t-q);let S=J||!g?1:-1,E=S>0?f+.058:t-.058,P=S>0?t-.0765:f+.0765,N=(l,v,A)=>ce(x,l,v,A),F=N(0,0,-1).map((l,v)=>l-N(0,0,0)[v]);o.id=100+U;for(let l of[m+(u-m)*.2,u-(u-m)*.2])o.turned(N(E,l-.031,.1175),[0,1,0],[[0,6e-4],[.004,.0033],[.0074,.0022],[.0076,.0046],[.0544,.0046],[.0546,.0022],[.058,.0033],[.062,6e-4]],x0,7);let Y=y-.105;o.turned(N(P,Y,.1206),F,[[0,.0115],[.0026,.0112],[.004,.0062],[.013,.0054],[.0165,.0052],[.0182,4e-4]],x0,11),o.cord([[0,.004],[5e-4,-.012],[.001,-.03],[0,-.048],[-.002,-.062],[-.004,-.071],[-.0045,-.078]].map(([l,v],A)=>N(P-l*S,Y+v,.1075-[0,.001,.002,.003,.005,.008,.009][A])),l=>.0036+9e-4*_0(l*9)+(l>.8?.0022*_0((l-.8)/.2*D0*.86):0),x0,7),o.cord([[0,0],[.012,.001],[.022,.0025],[.031,.002]].map(([l,v])=>N(P+l*S,Y+v,.109)),l=>.0042-.0016*l,x0,6);let D=h-.115*S,s=m+.0765,z=Math.min(.23,(t-f)*.4);o.turned(N(D,s,.1206),F,[[0,.007],[.0026,.0066],[.0032,.0042],[.0104,.0046],[.013,.0055],[.0138,4e-4]],x0,8),o.cord(Array.from({length:9},(l,v)=>{let A=[0,.3,.6,.86,.9,.93,.96,.98,1][v],L=R0(0,(A-.86)/.14);return N(D+S*(A*z-L*L*.006),s+.0125*_0(L*D0*.75),.112-.004*L)}),l=>.0024+.0028*(1-l**8),x0+.5,6,l=>1/Math.sqrt((oe(l)/1.25)**2+(_0(l)/.5)**2),N(0,1,0).map((l,v)=>l-N(0,0,0)[v])),o.turned(N(D+S*z*.52,s-.01,.112),[0,1,0],[[0,.0052],[.0034,.005],[.0036,.003],[.0165,.0028],[.018,3e-4]],x0,6)}),!J)return;if(B){o.id=U*8+6;let p=w+.003,g=$-.058,f=G+.058;o.net(1,1,(t,m)=>{let u=t?G-.017:$+.017,h=m?.1145:0;O(u,p,h,u,h,l0)}),o.net(1,1,(t,m)=>{let u=t?f:g,h=m?0:-.0055;O(u,p,h,u,h,l0)}),o.net(1,1,(t,m)=>O(t?f:g,m?p-.058:p,-.0055,t?f:g,-.044-m*.058,l0));return}o.id=U*8+6;let n=w+.003,b=Array.from({length:8},(p,g)=>{let f=g/7*D0;return[-.044-.0185*_0(f),n-.02+.02*oe(f)-(g===7?.002:0)]}),k=$-.072,e=G+.072;o.net(1,1,(p,g)=>{let f=p?G-.017:$+.017,t=g?.1145:0;O(f,n,t,f,t,l0)}),o.net(1,1,(p,g)=>{let f=p?e:k,t=g?0:-.044;O(f,n,t,f,t,l0)}),o.net(7,1,(p,g,f,t)=>O(p?e:k,b[t][1],b[t][0],p?e:k,-.044-t*.009,l0)),o.net(1,1,(p,g)=>O(p?e:k,b[7][1],g?0:-.044,p?e:k,.2+g*.044,l0));for(let p of[k,e])o.net(7,1,(g,f,t,m)=>{let[u,h]=b[m];O(p,h,t?0:u,.31+u,h,l0)});if(w-.04<u0.top&&G<u0.edge)return;o.id=U*8+7;let r=[[-.04,-.0165],[-.128,-.0165]],_=[[-.128,-.0165],[-.132,-.019],[-.139,-.019],[-.144,-.015],[-.147,-.008],[-.148,.001]],i=[$-.046,G+.046];for(let p of[r,_])o.net(p.length-1,1,(g,f,t,m)=>O(i[t],w+p[m][0],p[m][1],i[t],p[m][0],l0+.1));for(let p of i)o.net(6,1,(g,f,t,m)=>{let[u,h]=[...r,..._.slice(1)][m];O(p,w+u,t?.001:h,u,h,l0+.1)})}),o.mesh("The casements","casements",a,I0+ae()+Oe,"casement")}var Oe=`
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
`;var Pe=.55,E0={front:[.23,.184,.12],east:[.196,.156,.102],back:[.123,.134,.143],west:[.184,.147,.096]},n0=a=>{let o=String(+a.toFixed(4));return o.includes(".")?o:o+"."};var H0=a=>G0.filter(([o])=>o===a).map(([o,x,$,G,w])=>{let V=(o==="front"||o==="back")&&x<u0.edge,Z=G>u0.top-.1;return`spillOf(q, vec4(${[(x+$)/2,(G+w)/2,($-x)/2,(w-G)/2].map(n0).join(", ")}))${V?Z?` * step(${n0(u0.top)}, q.y)`:` * step(q.y, ${n0(u0.top)})`:""}`}).join(" + "),ae=()=>`
float spillOf(vec2 q, vec4 w) { vec2 d = max(abs(q - w.xy) - w.zw, 0.); float k = max(0., 1. - dot(d, d) * ${n0(1/Pe**2)}); k *= k * k; return k * k; }
vec3 windowSpill(vec3 p) {
  vec2 q = p.xy;
  if (p.z > ${n0(c0.front-.16)}) return vec3(${E0.front.map(n0).join(", ")}) * min(1., ${H0("front")});
  if (p.z < ${n0(c0.back+.16)}) return vec3(${E0.back.map(n0).join(", ")}) * min(1., ${H0("back")});
  q = p.zy;
  if (p.x > ${n0(c0.east-.16)}) return vec3(${E0.east.map(n0).join(", ")}) * min(1., ${H0("east")});
  if (p.x < ${n0(c0.west+.16)}) return vec3(${E0.west.map(n0).join(", ")}) * min(1., ${H0("west")});
  return vec3(0.);
}
`;var T={ridge:-3.519,up:[.86205,.5068],board:.2063,boards:22,sheet:5.5174,foot:5.4222,from:-4.119,bay:.56,wide:.09,rafters:21},d={under:2.74,from:-4.634,to:-.1,board:4.534/24,edge:[2.751,2.777],joist:-6.958,bay:.52,wide:.092,foot:2.55},c=a=>{let o=String(+a.toFixed(5));return/\./.test(o)?o:o+"."},v0={beam:[-.21,2.49],well:[-2.82,-.78],across:[[-2.92,-2.82],[-.78,-.618]],canopy:[-2.616,2.124,-1.244,2.246]},ao=`
float seatBox(vec2 q, vec4 b){ vec2 d=max(max(b.xy-q,q-b.zw),0.); return length(d); }
vec3 loftSeats(vec3 p, bool gable){
  if(p.y<1.85||p.y>${c(d.under+.01)}||p.x>.25) return vec3(1.);
  float d; vec2 q=gable?vec2(p.z,p.y):p.xy;
  if(gable){ if(p.x>-4.5) return vec3(1.);
    float k=clamp(floor((p.z-(${c(d.joist)})+${c((d.bay-d.wide)/2)})/${c(d.bay)}),0.,14.), a=${c(d.joist)}+k*${c(d.bay)}; bool well=p.z>${c(v0.well[0]-.05)}&&p.z<${c(v0.well[1]+.05)};
    d=min(${v0.across.map(([a,o])=>`seatBox(q,vec4(${c(a)},${c(d.foot)},${c(o)},2.76))`).join(",")});
    d=min(d,min(seatBox(q,vec4(-7.5,${c(d.under)},${c(v0.well[0])},2.80)),seatBox(q,vec4(${c(v0.well[1])},${c(d.under)},.5,2.80))));
    if(!well) d=min(d,seatBox(q,vec4(a,${c(d.foot)},a+${c(d.wide)},2.76))); }
  else d=min(seatBox(q,vec4(-4.7,p.z>-3.5?${c(d.foot)}:${c(d.under)},${c(d.to)},2.80)),seatBox(q,vec4(${c(v0.beam[0])},${c(v0.beam[1])},${c(d.to)},2.80)));
  if(!gable&&p.z>0.) d=min(d,seatBox(q,vec4(${v0.canopy.map(c).join(",")})));
  return 1.-vec3(.36,.41,.47)*exp(-d/.024)-vec3(.11,.125,.14)*exp(-d/.095);
}
`,so=`
float roofHeight(vec3 p){ return ${c(T.up[0])}*p.y+${c(T.up[1])}*abs(p.z-(${c(T.ridge)})); }
float roofHash(vec2 q){ return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); }

bool roofBoard(vec3 p, vec3 n, out vec3 at, out vec2 own){
  at=vec3(0.); own=vec2(0.); if(p.y<4.09||abs(n.y)<.8||abs(n.y)>.92||abs(roofHeight(p)-${c(T.sheet)})>.012) return false;
  float a=abs(p.z-(${c(T.ridge)}))/${c(T.up[0]*T.board)}, row=floor(a), side=p.z>${c(T.ridge)}?37.:0.;
  float along=(p.x-(${c(T.from+T.wide/2)}))/${c(T.bay)}+floor(4.*roofHash(vec2(row,side)));
  at=vec3(a-row,row,floor(along*.25)); own=vec2(roofHash(vec2(row+side,at.z)),roofHash(vec2(at.z+7.,row+side))); return true;
}
vec3 roofBoarding(vec3 c, vec3 p, vec3 at, vec2 own, vec3 grain){
  float foot=fwidth(abs(p.z-(${c(T.ridge)}))/${c(T.up[0])})+1e-5;
  float d=min(at.x,1.-at.x)*${c(T.board)}-(grain.b-.45)*.0012;
  float gap=clamp((.0022-d)/foot+.5,0.,1.)*min(1.,.0044/foot), ease=(1.-smoothstep(.0022,.0135+foot,d))*min(1.,.0135/foot);
  c*=mix(vec3(1.),mix(vec3(.86,.85,.82),vec3(1.10,1.09,1.05),own.x)*mix(vec3(1.02,.99,.95),vec3(.99,1.01,1.03),own.y),.8);

  float bay=mod(p.x-(${c(T.from)}),${c(T.bay)}), near=min(max(bay-${c(T.wide)},0.),${c(T.bay)}-bay);
  c*=(1.-.24*exp(-near*near/.0030))*(1.-.70*(1.-smoothstep(0.,.004+.7*fwidth(p.x),near)));
  return c*(1.-.17*ease)*(1.-.62*gap);
}

vec3 lampGone(vec3 c, vec3 p, float k){
  vec3 d=p-vec3(-3.300,4.300,-6.620); float r=length(d)/.249, own=smoothstep(-3.50,-3.44,p.x)*(1.-smoothstep(-3.03,-2.97,p.x)); if(r>9.) return c;
  c/=1.+k*mix(.25,1.,own)*pow(max(r,.6),-3.)*(1.-smoothstep(4.,7.,r));

  float l=max(dot(c,vec3(.2126,.7152,.0722)),.0001), over=max(l/.034,1.); return mix(c,min(l,.034)*pow(over,.24)*mix(c/l,vec3(2.24,.70,.125),max(min(1.,.6*(over-1.)),1.-smoothstep(1.5,4.5,r))),1.-smoothstep(5.,9.,r)); }

vec3 rafterArris(vec3 c, vec3 p, vec3 n, vec3 grain){
  if(p.y<3.99||p.y>6.41) return c;
  float h=roofHeight(p)-${c(T.foot)}, x=mod(p.x-(${c(T.from)})+.02,${c(T.bay)})-.02; if(h<-.006||h>.125||x<-.004||x>${c(T.wide+.004)}) return c;
  float d=1.; if(abs(n.x)>.9) d=h; else if(abs(n.y)>.8&&abs(n.y)<.92&&h<.02) d=min(x,${c(T.wide)}-x); else return c;
  float foot=length(vec2(fwidth(h),fwidth(p.x)))+1e-5, wave=.004*sin(p.z*5.3+floor((p.x+4.2)/${c(T.bay)})*2.1)+.003*sin(p.z*13.7+p.x*9.);
  float k=1.-smoothstep(.003,.017+foot,max(d,0.)+wave*.7+.004*smoothstep(.35,.75,grain.b));
  c=mix(c,c*vec3(1.50,1.42,1.30),.62*k*min(1.,.017/foot));
  return abs(n.x)>.9?c*(1.-.26*smoothstep(.030,.092,h))*(1.-.80*smoothstep(.090-.5*foot,.097,h)):c;
}
bool loftBoard(vec3 p, vec3 n, out vec3 at, out vec2 own){
  at=vec3(0.); own=vec2(0.); if(abs(p.y-${c(d.under)})>.004||abs(n.y)<.9||p.x>${c(d.to+.01)}) return false;
  float a=(p.x-(${c(d.from)}))/${c(d.board)}, row=floor(a), along=(p.z-(${c(d.joist+d.wide/2)}))/${c(d.bay)}+floor(5.*roofHash(vec2(row,91.)));
  at=vec3(a-row,row,floor(along*.2)); own=vec2(roofHash(vec2(row+53.,at.z)),roofHash(vec2(at.z+7.,row+53.))); return true;
}
vec3 loftBoarding(vec3 c, vec3 p, vec3 at, vec2 own, vec3 grain){
  float foot=fwidth(p.x)+1e-5, d=min(at.x,1.-at.x)*${c(d.board)}-(grain.b-.45)*.0012;
  float gap=clamp((.0022-d)/foot+.5,0.,1.)*min(1.,.0044/foot), ease=(1.-smoothstep(.0022,.0135+foot,d))*min(1.,.0135/foot);
  float bay=mod(p.z-(${c(d.joist)}),${c(d.bay)}), near=min(max(bay-${c(d.wide)},0.),${c(d.bay)}-bay);
  c*=mix(vec3(1.),mix(vec3(.86,.85,.82),vec3(1.10,1.09,1.05),own.x)*mix(vec3(1.02,.99,.95),vec3(.99,1.01,1.03),own.y),.8);
  c*=(1.-.24*exp(-near*near/.0030))*(1.-.60*(1.-smoothstep(0.,.004+.7*fwidth(p.z),near)));
  return c*(1.-.17*ease)*(1.-.62*gap);
}

vec3 loftEdge(vec3 c, vec3 p, vec3 grain){
  if(abs(p.x-(${c(d.to)}))>.003||p.y<${c(d.edge[0])}||p.y>${c(d.edge[1])}) return c;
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
  if(p.y>2.48&&p.y<${c(d.under+.02)}&&p.x<${c(d.to-.001)}) {
    c*=vec3(1.27,1.11,.90);
    float z=mod(p.z-(${c(d.joist)})+.02,${c(d.bay)})-.02; bool joist=p.y>${c(d.foot-.003)}&&z>-.004&&z<${c(d.wide+.004)}&&abs(n.x)<.5; float wide=max(length(dFdx(p)),length(dFdy(p)));
    c=joist?hewn(c,p.x,abs(n.y)>.7?z:p.y-${c(d.foot)},floor((p.z+7.2)/${c(d.bay)}),wide):hewn(c,p.z,abs(n.y)>.7?p.x+4.7:p.y-2.4,40.,wide);
    c*=vec3(.86,.89,1.02);
  }
  if(p.y<${c(d.foot-.01)}||p.y>${c(d.under+.02)}||p.x>${c(d.to-.001)}||p.x<${c(d.from-.01)}) return c;
  float h=p.y-${c(d.foot)}, z=mod(p.z-(${c(d.joist)})+.02,${c(d.bay)})-.02; if(z<-.004||z>${c(d.wide+.004)}) return c;
  float d=1.; if(abs(n.z)>.9) d=h; else if(abs(n.y)>.9&&h<.02) d=min(z,${c(d.wide)}-z); else return c;
  float foot=length(vec2(fwidth(p.y),fwidth(p.z)))+1e-5, wave=.004*sin(p.x*5.3+floor((p.z+7.2)/${c(d.bay)})*2.1)+.003*sin(p.x*13.7+p.z*9.);
  float k=1.-smoothstep(.003,.017+foot,max(d,0.)+wave*.7+.004*smoothstep(.35,.75,grain.b));
  c=mix(c,c*vec3(1.50,1.42,1.30),.55*k*min(1.,.017/foot));
  return abs(n.z)>.9?c*(1.-.30*smoothstep(.05,.18,h))*(1.-.70*smoothstep(.184-.5*foot,.192,h)):c;
}
`;var ro={value:{x:0,y:0}},io={value:0},lo=[0,1,2].map(()=>({value:[0,0,0,0]})),po={value:1},fo=`if(uSunDown.x>.001&&abs(normalize(cross(dFdx(roomPoint),dFdy(roomPoint))).y)>.9&&(abs(roomPoint.y-.10)<.02||abs(roomPoint.y-.52)<.02||abs(roomPoint.y-2.812)<.03)){
            vec3 sunLit=max(lightMapTexel.rgb,vec3(.001)); float sunFull=dot(sunLit,vec3(.2126,.7152,.0722)), sunMost=roomPoint.y>1.||roomPoint.x<1.?.046:.068;
            outgoingLight*=mix(vec3(1.),min(sunFull,sunMost+.008*(1.-exp(-(sunFull-sunMost)/.05)))*mix(sunLit/sunFull,vec3(1.06,.995,.92),smoothstep(.09,.30,sunFull))/sunLit,uSunDown.x*smoothstep(sunMost,sunMost+.01,sunFull)); }`;export{ae as a,Me as b,re as c,Be as d,M0 as e,Fe as f,Y0 as g,de as h,xe as i,Ke as j,je as k,ze as l,I0 as m,c0 as n,Qe as o,G0 as p,Xe as q,eo as r,T as s,ao as t,so as u,ro as v,io as w,lo as x,po as y,fo as z};
