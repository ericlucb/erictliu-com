import{d as ee}from"./chunk-5FUD6VGY.js";import{Aa as Q0,Ba as X0,g as J0,ma as G0,va as Y0,za as L0}from"./chunk-2FOHT2NG.js";var C0=[[2,.55,-1.98,3.355,.35,.535],[2,.55,-1.92,1.185,.35,.485],[2,.55,2.23,3.455,.35,.535],[2,.55,5.84,1.14,.35,.49],[2,.55,5.85,3.42,.35,.53],[2,-7.59,-1.63,3.45,.48,.6],[2,-7.59,4.665,1.45,.935,.48],[2,-7.59,4.67,3.45,.48,.6],[0,7.72,-3.52,5.57,.38,.55]],z0=c=>c.toFixed(3),Ve=`
float sheenSpan(float x, float half_, float soft) { return smoothstep(-soft, soft, x + half_) - smoothstep(-soft, soft, x - half_); }



float sheenOpen(vec3 p, vec3 r, float rough) {
  float up = (2.78 - p.y) / (r.y + .00001), soft = .05 + max(up, 0.) * rough * .45; return up > 0. ? smoothstep(.9 - soft, .9 + soft, p.x + r.x * up) : 1.;
}
vec3 floorSheen(vec3 p, vec3 eye, vec2 tilt, float rough) {
  vec3 look = p - eye; float far_ = length(look); look /= max(far_, .001);
  vec3 r = normalize(vec3(look.x + tilt.x, abs(look.y), look.z + tilt.y));
  float face = clamp(abs(look.y), 0., 1.), turned = .035 + .72 * pow(1. - face, 5.);
  float got = 0., t, flat_ = 1. / max(length(r.xz), .001); vec2 h, soft;
  ${C0.map(([c,t,r,e,q,k])=>`
  t = (${z0(t)} - p.${c?"z":"x"}) / (r.${c?"z":"x"} + ${t>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${c?"x":"z"} + r.${c?"x":"z"} * t, p.y + r.y * t); soft = vec2(.05) + t * rough * vec2(.22, .55);
    got += smoothstep(.16, .56, abs(r.${c?"z":"x"}) * flat_) * sheenSpan(h.x - ${z0(r)}, ${z0(q)}, soft.x) * sheenSpan(h.y - ${z0(e)}, ${z0(k)}, soft.y)${e>2.78?" * sheenOpen(p, r, rough)":""}; }`).join("")}
  return vec3(.84, .93, 1.) * (got * turned);
}
`;var he={x_appliance:[.045,.34],x_gloss_black:[.05,.022,0,.06],x_wood_dark_v:[.026,.42],x_paint:[.022,.36],x_scene:[.045,.06,.96],tansu_0:[.02,.4],piano_0:[.028,.27],x_iron:[.03,.42],chabudai_0:[.024,.34]},ve=new Set(["chabudai_0","tansu_0","piano_0","x_wood_dark_v"]),me="mix(vec3(.80, .52, .27), .92 * outgoingLight / max(max(outgoingLight.r, outgoingLight.g), .02), .72)",de=[[1.526,2.6,-5.605,1],[2.086,3.7,-.665,1],[5.85,2.24,-1.425,1],[4.575,1.84,-5.285,.8],[5.315,1.84,-5.285,.8],[-4.314,1.6,-.7,.7],[-3.514,4.205,-6.6,.9],[.55,1.89,.194,.7],[-3.402,2.18,-7.2,.9],[-.822,1.96,-7.2,.9],[-4,3.32,-4.7,.8]],w0=[[0,-9,0],[0,-9,0]],Ze={pantry:{coat:[.026,.4],not:[[[7.1,1.7,-5.3],[7.5,1.9,-4.87]],[[7.1,.6,-4.2],[7.5,.95,-3.8]]]},kitchen:{coat:[.045,.24],not:[[[.7,0,-7.7],[2.3,.3,-7.3]],w0]},washroom:{coat:[.055,.15],not:[[[-3.6,.5,-7.4],[-3.1,1.1,-6.9]],w0]},pulls:{coat:[.16,.24],not:[w0,w0]},table:{coat:[.05,.18],not:[[[-9,-9,-9],[9,.835,9]],w0]}},u0={y:2.78,x:.9},O0=[-3.1,2.6,-5.4],xe=([c,t,r])=>c<O0[0]&&t<O0[1]&&r<O0[2],K=c=>c.toFixed(3),I0=`
float glazeSpan(float x, float half_, float soft) { return smoothstep(-soft, soft, x + half_) - smoothstep(-soft, soft, x - half_); }
bool glazeShut(vec3 p, vec3 r, float t) {
  float up = (${K(u0.y)} - p.y) / (r.y + (r.y < 0. ? -.00001 : .00001));
  return up > .0 && up < t && p.x + r.x * up < ${K(u0.x)};
}
float glazeOpen(vec3 p, vec3 r, float rough, float above) {
  if ((p.y < ${K(u0.y)}) != (above > .5)) return 1.;
  float up = (${K(u0.y)} - p.y) / (r.y + (r.y < 0. ? -.00001 : .00001)), soft = .015 + max(up, 0.) * rough * .3;
  return up > 0. ? smoothstep(${K(u0.x)} - soft, ${K(u0.x)} + soft, p.x + r.x * up) : 1.;
}
vec3 glazeLight(vec3 p, vec3 r, float rough) {
  float got = 0., t; vec2 h, soft; vec3 lamp = vec3(0.), d; bool cell = all(lessThan(p, vec3(${O0.map(K).join(", ")})));
  if (!cell) {  ${C0.map(([c,t,r,e,q,k])=>`
  t = (${K(t)} - p.${c?"z":"x"}) / (r.${c?"z":"x"} + ${t>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${c?"x":"z"} + r.${c?"x":"z"} * t, p.y + r.y * t) - vec2(${K(r)}, ${K(e)}); soft = vec2(.012 + t * rough * .30);
    if (abs(h.x) < ${K(q)} + soft.x && abs(h.y) < ${K(k)} + soft.y)
      got += glazeOpen(p, r, rough, ${e>u0.y?"1.":"0."}) * glazeSpan(h.x, ${K(q)}, soft.x) * glazeSpan(h.y, ${K(k)}, soft.y) * (1. - glazeSpan(h.x, .022, soft.x)) * (1. - glazeSpan(h.y, .022, soft.y)) * (.72 + .28 * smoothstep(-${K(k)}, ${K(k)}, h.y)); }`).join("")}
  }
  float tight = 2. / (.0009 + rough * rough * rough * .55);
  ${de.map(([c,t,r,e])=>`
  if (${xe([c,t,r])?"":"!"}cell) { d = vec3(${K(c)}, ${K(t)}, ${K(r)}) - p; t = length(d); d /= t;
  if (dot(r, d) > .6 && !glazeShut(p, d, t)) lamp += vec3(1., .66, .36) * (smoothstep(.60, .88, dot(r, d)) * mix(.42, 1., smoothstep(.10, .60, t)) * ${K(e)} * exp((dot(r, d) - 1.) * tight / (1. + .02 * tight / t)) / (.35 + .30 * t)); }`).join("")}
  return vec3(.80, .92, 1.) * got * 5.2 + lamp * 7.5 * (1. - .75 * rough);
}
vec3 glazed(vec3 p, vec3 eye, vec3 n, vec3 coat, float light) {
  vec3 a = abs(n); if (coat.z > .5) n = a.x > max(a.y, a.z) ? vec3(n.x, 0., 0.) : a.y > a.z ? vec3(0., n.y, 0.) : vec3(0., 0., n.z);
  vec3 look = normalize(p - eye); n = normalize(n); if (dot(n, look) > 0.) n = -n;
  float face = clamp(-dot(n, look), 0., 1.), turned = coat.x + (1. - coat.x) * pow(1. - face, 5.) * (1. - .8 * coat.y);
  return glazeLight(p + n * .004, reflect(look, n), coat.y) * turned * (.12 + .88 * smoothstep(.004, .09, light));
}
`,ue=`
const vec3 KEPT_WARM = vec3(1.10, .80, .46);
float inside(float v, float a, float b, float s) { return smoothstep(a - s, a + s, v) * (1. - smoothstep(b - s, b + s, v)); }
float padded(vec2 q, vec4 b, float r, float s) { vec2 d = abs(q - .5 * (b.xy + b.zw)) - .5 * (b.zw - b.xy) + r; return 1. - smoothstep(-s, s, length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r); }
void before(inout vec4 c, vec3 cloth, float on) { c = mix(c, vec4(cloth, 1.), on); }
vec4 darkRoom(vec3 p, vec3 r) {
  float t = r.z > .001 ? (.394 - p.z) / r.z : 60., soft = .012; vec3 h = p + r * t; vec4 c = vec4(mix(vec3(.130, .056, .024), vec3(.440, .325, .190), smoothstep(1.27, 1.31, h.y)) * (.62 + .38 * smoothstep(-4.6, -1., h.x)), 0.); c.rgb = mix(c.rgb, vec3(.050, .024, .012), inside(h.y, 1.255, 1.300, .006)); c.rgb = mix(vec3(.085, .046, .024), c.rgb, smoothstep(.51, .56, h.y));
  c.rgb = mix(c.rgb, vec3(.62, .54, .39) * (.80 + .20 * sin(h.x * 95.)), inside(h.y, .66, 1.76, .02) * inside(abs(h.x + 1.921), .36, .60, .02));
  c.rgb = mix(c.rgb, vec3(.036, .050, .030), padded(h.xy, vec4(1.58, .05, 2.88, 1.79), .01, soft)); c.rgb = mix(c.rgb, vec3(.120, .062, .028) * (.8 + .3 * fract(floor(h.x / .18) * .618)), padded(h.xy, vec4(1.68, .05, 2.78, 1.67), .01, soft));
  c.rgb = mix(c.rgb, vec3(.620, .310, .036), padded(h.xy, vec4(3.25, .89, 3.71, 1.70), .10, soft)); c.rgb = mix(c.rgb, vec3(.400, .270, .120), 1. - smoothstep(.17, .19, length(h.xy - vec2(3.96, 1.74))));
  { float a = r.z > .001 ? (-.70 - p.z) / r.z : 60.; vec3 q = p + r * a; float on = padded(q.xy, vec4(-.62, .50, .88, 1.79), .02, soft); vec3 wood = mix(vec3(.170, .070, .028), vec3(.090, .036, .016), inside(q.y, 1.10, 1.16, .01)); wood = mix(wood, vec3(.560, .500, .400), inside(q.y, 1.065, 1.095, .006) * inside(q.x, -.52, .78, .01)); before(c, wood, on * step(0., a)); }
  float up = r.y > .001 ? (2.62 - p.y) / r.y : 60.; if (up < t) { vec3 q = p + r * up; float beam = smoothstep(.10, .14, abs(fract(q.x / .62 + .3) - .5) * .62); float under = 1. - smoothstep(.88, .92, q.x); c = mix(c, vec4(mix(vec3(.030, .014, .006), vec3(.095, .046, .019), beam), 1.), under); }
  float down = r.y < -.001 ? (.52 - p.y) / r.y : 60.; if (down < t) { vec3 q = p + r * down; vec3 board = vec3(.170, .080, .033) * (.8 + .3 * fract(floor(q.z / .11) * .618)); float rug = inside(q.x, -2.95, -.85, .02) * inside(q.z, -6.6, -4.9, .02); c = vec4(mix(board, vec3(.260, .050, .022), rug), 1.); }
  if (r.z > .001) {
    vec3 q = p + r * ((-4.45 - p.z) / r.z); float side = abs(q.x + 1.925), roll = .74 + .26 * smoothstep(.96, 1.34, q.y); vec3 linen = vec3(.520, .400, .255);
    before(c, linen * .62, padded(q.xy, vec4(-2.695, .66, -1.155, 1.32), .03, soft)); vec2 in_ = vec2(side - .377, q.y - 1.18) / vec2(.367, .205); vec3 stuffed = linen * roll * (1. - .30 * smoothstep(.55, 1.05, max(abs(in_.x), abs(in_.y)))); float throw_ = inside(q.x, -2.50, -2.09, .006) * step(1.115, q.y), band = abs(fract(q.y / .062) - .5);
    stuffed = mix(stuffed, mix(vec3(.115, .165, .110), vec3(.430, .180, .080), step(.36, band) * step(q.y, 1.24)) * roll, throw_); before(c, stuffed, padded(vec2(side, q.y), vec4(.010, .96, .744, 1.385), .060, soft));
    q = p + r * ((-4.62 - p.z) / r.z); before(c, vec3(.560, .270, .040) * (.72 + .34 * smoothstep(.98, 1.24, q.y)), padded(q.xy, vec4(-1.62, .985, -1.21, 1.245), .035, soft)); vec2 ik = vec2(fract((q.x + 2.60) / .125) - .5, fract((q.y - .98) / .125) - .5); before(c, mix(vec3(.600, .560, .460), vec3(.070, .150, .300), 1. - smoothstep(.20, .34, abs(ik.x) * 1.5 + abs(ik.y))) * (.76 + .28 * smoothstep(.98, 1.30, q.y)), padded(q.xy, vec4(-2.63, .985, -2.24, 1.300), .035, soft));
    q = p + r * ((-5.085 - p.z) / r.z); before(c, linen * mix(.46, .86, smoothstep(.80, 1.0, q.y)), padded(vec2(side, q.y), vec4(.006, .820, .750, .985), .045, soft)); before(c, linen * .50, padded(q.xy, vec4(-2.83, .55, -1.02, .826), .02, soft)); before(c, linen * mix(.50, .92, smoothstep(.70, 1.06, q.y)), padded(vec2(side, q.y), vec4(.750, .55, .920, 1.050), .075, soft));
    q = p + r * ((-5.10 - p.z) / r.z); before(c, vec3(.300, .135, .050), padded(q.xy, vec4(-.844, 1.030, -.396, 1.071), .01, soft)); before(c, vec3(.230, .100, .038), padded(vec2(abs(q.x + .620), q.y), vec4(.170, .53, .205, 1.04), .01, soft)); vec2 lamp = q.xy - vec2(-.620, 1.215); before(c, vec3(.760, .620, .420), 1. - smoothstep(.052, .062, length(lamp))); before(c, vec3(2.4, 1.5, .62), 1. - smoothstep(.010, .030, length((lamp - vec2(0., .115)) * vec2(1., .55)))); }
  { float a = r.y < -.001 ? (.910 - p.y) / r.y : 60.; vec3 q = p + r * a; before(c, vec3(.400, .185, .068) * (.86 + .20 * fract(floor(q.z / .15) * .618)), step(a, down) * inside(q.x, -2.40, -1.12, .006) * inside(q.z, -6.30, -5.54, .006)); a = r.z > .001 ? (-6.30 - p.z) / r.z : 60.; q = p + r * a; before(c, vec3(.240, .105, .040), step(a, down) * inside(q.x, -2.38, -1.14, .006) * inside(q.y, .76, .910, .004)); }
  return c;
}
`,te={x_appliance:{from:-6.752,to:-6.785}},ge=({from:c,to:t})=>`if (vGlazeAt.z > ${K(c)} && vGlazeAt.x > 5.26 && vGlazeAt.x < 6.06 && vGlazeAt.y < .95) { vec2 in_ = min(vGlazeAt.xy - vec2(5.270, .186), vec2(6.050, .938) - vGlazeAt.xy); outgoingLight *= vec3(1.07, .985, .775) * mix(vec3(.93, .89, .82), vec3(1.), smoothstep(.0, .075, min(in_.x, in_.y))); }
        outgoingLight *= mix(vec3(1.), vec3(.0100, .0074, .0050), 1. - smoothstep(${K(t)}, ${K(c)}, vGlazeAt.z));`;function Je(c,t,r=he[c.name],e=1,q=null,k=ve.has(c.name)){if(!r||c.userData.glazed)return c;c.userData.glazed=!0;let h=te[c.name]?ge(te[c.name]):"";c.userData.finish=(c.userData.finish?c.userData.finish+"-":"")+"glaze"+(q?"-batch":"")+(k?"-oiled":"")+(h?"-gap":""),r[3]&&c.color.multiplyScalar(r[3]);let $=c.onBeforeCompile,_=c.customProgramCacheKey?.bind(c),g=_?_():"",N={value:{x:r[0],y:r[1],z:r[2]||0,w:r[3]||1}},T=q&&{value:new Float32Array(q.flat(2))},F=q?`
        for (int i = 0; i < 4; i += 2) if (all(greaterThan(vGlazeAt, uPlain[i])) && all(lessThan(vGlazeAt, uPlain[i + 1]))) light = -1.;`:"";return c.onBeforeCompile=(C,Z)=>{$?.call(c,C,Z),C.uniforms.glazeInv=t,C.uniforms.uCoat=N,C.uniforms.uGlazeGain={value:e},T&&(C.uniforms.uPlain=T),C.vertexShader=`uniform mat4 glazeInv; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+C.vertexShader.replace("#include <project_vertex>",`
      { mat4 g = glazeInv * modelMatrix; vGlazeAt = (g * vec4(transformed, 1.)).xyz; vGlazeN = mat3(g) * normal; vGlazeEye = (glazeInv * vec4(cameraPosition, 1.)).xyz; }
      #include <project_vertex>`),C.fragmentShader=(T?`uniform vec3 uPlain[4];
`:"")+`uniform vec4 uCoat; uniform float uGlazeGain; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+I0+(r[3]?ue:"")+C.fragmentShader.replace("#include <opaque_fragment>",`
      ${h}
      { vec3 coat = ${c.userData.coat||"uCoat.xyz"}, bend = fwidth(vGlazeN); float was = coat.y; coat.y = min(1., sqrt(coat.y * coat.y + min(.20, .5 * dot(bend, bend))));
        float light = dot(outgoingLight, vec3(.3, .6, .1));
        #if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
          light = max(light, dot(diffuse * vColor.rgb, vec3(.3, .6, .1)));
        #endif${F}
        ${r[3]?`vec4 kept = vec4(0.); float bare = 1.; { vec3 look = normalize(vGlazeAt - vGlazeEye), n = normalize(vGlazeN); if (dot(n, look) > 0.) n = -n; if (vGlazeAt.y > .6) { kept = darkRoom(vGlazeAt, reflect(look, n)); bare = 1. - kept.a; outgoingLight += kept.rgb * KEPT_WARM * (.24 + 1.5 * dot(kept.rgb, vec3(.333))) * (.034 + .5 * pow(1. - clamp(-dot(n, look), 0., 1.), 5.)) * uGlazeGain; } }
        `:""}        if (light >= 0.) outgoingLight += ${k?me+" * ":""}glazed(vGlazeAt, vGlazeEye, vGlazeN, coat, light / uCoat.w) * ${r[3]?"bare * ":""}(uGlazeGain * (1. - fract(coat.z)) * was / max(coat.y, .001));
      }
      #include <opaque_fragment>`)},c.customProgramCacheKey=()=>`${g}|glaze${q?"-batch":""}${k?"-oiled":""}${h?"-gap":""}`,c}var oe=`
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
`;var{sin:R,cos:j,PI:a0,min:B0,max:l0,abs:r0,hypot:ce,sqrt:ye}=Math,g0=a0*2,$0=(c,t,r)=>c+(t-c)*r,c0=0,p0=1,t0=2,F0=3,D0=4,_0=5,ae=6,se=7,H0=8,be=9,ke=10,R0=11,ze={x:5.47,y:1.0385,z:-7.212,r:.084},we={x:5.85,y:1.0385,z:-6.952,r:.088,h:.076},$e={x:5.08,y:.95,z:-7.282,r:.063,h:.128},_e={x:6.22,y:.95,z:-7.052,turn:.0997,a:.172,b:.094,h:.018},qe=[[4.65,1.985,-5.4625,.066,1],[5.25,1.985,-5.4625,.066,1],[3.2695,1.0525,-7.351,.076,-1],[3.5695,1.0525,-7.351,.076,1]],Ae={y:1.326,r:.004},q0={y:2.2,z:-5.48,r:.022},ot=(c,t,r,e)=>c==="brass_pan_01"||c==="utensil_crock_0"||c==="bread_board_0"||c.startsWith("vintage_electric_kettle")||c==="brass_pot_02"&&e<-6.5||c==="x_iron"&&r0(e+5.48)<.006&&r>2.125&&r<2.185&&(r0(t-4.65)<.006||r0(t-5.25)<.006),A0=c=>{let t=R(c*127.1+311.7)*43758.5453;return t-Math.floor(t)};function ct(c){let t=[],r=[],e=[],q=[],k=0,h=n=>n,$=(n,b,S,o)=>{let i=h(n);return t.push(i[0],i[1],i[2]),r.push(b,S,o),e.push(k),t.length/3-1},_=(n,b,S)=>{let o=t.length/3;for(let i=0;i<=n;i++)for(let G=0;G<=b;G++)S(G/b,i/n,G,i);for(let i=0;i<n;i++)for(let G=0;G<b;G++){let p=o+i*(b+1)+G;q.push(p,p+1,p+b+2,p,p+b+2,p+b+1)}},g=n=>new G0(...n),N=(n,b=[.31,.17,.93])=>{let S=g(b),o=S.addScaledVector(n,-n.dot(S)).normalize();return[o,new G0().crossVectors(n,o)]},T=(n,b,S,o,i,G=null)=>{let p=g(b).normalize(),[f,z]=N(p,r0(p.z)>.9?[1,0,0]:[0,0,1]),v=0;_(S.length-1,i,(a,d,y,u)=>{let[w,O,B]=S[u];!y&&u&&(v+=ce(w-S[u-1][0],O-S[u-1][1]));let E=a*g0,I=O*(G?G(E,u/(S.length-1)):1),D=j(E)*I,M=R(E)*I;$([n[0]+p.x*w+f.x*D+z.x*M,n[1]+p.y*w+f.y*D+z.y*M,n[2]+p.z*w+f.z*D+z.z*M],a,v,B??o)})},F=(n,b,S,o=6,i=null,G)=>{let p=n.length-1,f=new G0,z=0,v=null;_(p,o,(a,d,y,u)=>{y||(f.copy(g(n[B0(p,u+1)])).sub(g(n[l0(0,u-1)])).normalize(),v=N(f,G),u&&(z+=ce(...n[u].map((D,M)=>D-n[u-1][M]))));let w=a*g0,O=(typeof b=="function"?b(u/p):b)*(i?i(w,u/p):1),B=j(w)*O,E=R(w)*O,I=n[u];$([I[0]+v[0].x*B+v[1].x*E,I[1]+v[0].y*B+v[1].y*E,I[2]+v[0].z*B+v[1].z*E],a,z,S)})},C=n=>(b,S)=>{let o=typeof n=="function"?n(S):n;return 1/ye((j(b)/o)**2+R(b)**2)};qe.forEach(([n,b,S,o,i],G)=>{k=20+G;let p=o/.066,f=.036*p,z=[n,b,S+i*f/2],v=[0,0,-i];T(z,v,[[0,0,c0+.5],[0,o*.36,c0+.5],[0,o*.7,c0+.5],[.0012,o*.755,c0+.5],[.0012,o*.755,c0],[.0045,o*.8,c0],[f*.5,o*.9,c0],[f*.92,o*.985,c0],[f*.97,o*1.012,c0],[f,o*1.018,c0],[f+.0012,o,c0],[f+.0012,o,p0],[f*.95,o*.965,p0],[f*.5,o*.872,p0],[.006,o*.765,p0],[.0034,o*.7,p0],[.003,o*.36,p0],[.003,0,p0]],c0,40);let a=G<2,d=a?2.158:Ae.y,y=S-i*(f/2-.003)*.96,u=y+(a?.003:.002),w=b+o*.93;F([[n,w-.012,y-i*-.004],[n,w+.002,y],[n,w+.016,u],[n,$0(w,d,.5),u],[n,d-.016,u],[n,d-.0085,u]],O=>[.0085,.0085,.0058,.0046,.005,.0066][Math.round(O*5)]*(a?.92:1),t0,10,C(.26)),T([n,d,u-.0014],[0,0,1],[[0,.0088],[0,.0088],[0,.005],[0,.005],[.0028,.005],[.0028,.005],[.0028,.0088],[.0028,.0088],[0,.0088]],t0,18);for(let O of[-.0042,.0042])T([n+O*p,w-.004,y+.0012],[0,0,1],[[0,.0024],[.0012,.0023],[.002,.0014],[.0022,0]],R0,8);a&&F(Array.from({length:23},(O,B)=>{let E=B/22,I=q0.r+.0026;if(E<.5){let V=a0*(1.12-E*2*1.12);return[n,q0.y+R(V)*I,q0.z+j(V)*I]}let D=(E-.5)*2,M=a0+l0(0,D-.35)/.65*a0*1.25;return D<.35?[n,$0(q0.y,d+2e-4,D/.35),$0(q0.z+I,u-.007,(D/.35)**2.6)]:[n,d-2e-4+R(M)*.007*1.02,u+j(M)*.007]}),.0019,t0,6,null,[1,0,0])});{let{x:n,y:b,z:S,r:o}=ze,i=[n,b,S],G=[-.93,0,.36],p=(a,d,y=0)=>[n+G[0]*a-G[2]*y,b+d,S+G[2]*a+G[0]*y];k=1,T(i,[0,1,0],[[0,0,t0],[0,.078,t0],[.0012,.0805,t0],[.0045,.0815,t0],[.0045,.0815],[.012,o],[.028,o*.995],[.046,o*.955],[.066,o*.87],[.086,o*.745],[.102,o*.622],[.113,o*.548],[.118,o*.535],[.118,o*.535,t0],[.12,o*.56,t0],[.1222,o*.552,t0],[.1222,o*.552,F0],[.1262,o*.5],[.133,o*.39],[.1385,o*.245],[.1405,o*.13],[.1412,.004]],F0,44),T([n,b+.1405,S],[0,1,0],[[0,.0062],[.003,.0046],[.007,.005],[.011,.0092],[.016,.0104],[.02,.0082],[.0225,.003],[.0228,0]],_0+.5,16);let f=[[.06,.04],[.08,.05],[.095,.066],[.105,.085],[.114,.105],[.127,.121],[.141,.128]].map(([a,d])=>p(a,d)),z=[.02,.0175,.0142,.0118,.0102,.0092,.0098];F(f,a=>z[Math.round(a*6)],F0,14),F([p(.139,.1272),p(.1425,.1288),p(.143,.129),p(.139,.1275)],a=>[.01,.0105,.0082,.0076][Math.round(a*3)],t0,14);for(let a of[-1,1])T(p(a*.046,.112),[G[0]*a,.55,G[2]*a],[[0,.0085],[.003,.0078],[.006,.005],[.0075,0]],t0,10);let v=Array.from({length:25},(a,d)=>{let y=a0*d/24;return p(j(y)*.0545*(1+.1*R(y)),.1155+.108*R(y)**.62)});F(v,.0022,t0,7),T(p(-.029,.2235),G,[[0,.0042],[.002,.0072],[.006,.0078],[.011,.0066],[.029,.0088],[.047,.0066],[.052,.0078],[.056,.0072],[.058,.0042]],_0+.5,14)}{let{x:n,y:b,z:S,r:o,h:i}=we,G=[n,b,S];k=2,T(G,[0,1,0],[[.001,0,t0],[.001,o*.88,t0],[.001,o*.88],[.0045,o*.965],[.012,o*.992],[i*.5,o],[i*.93,o*1.003],[i*.97,o*1.022],[i,o*1.028],[i+.0014,o*1.008],[i+.0014,o*1.008,p0],[i*.97,o*.975,p0],[i*.62,o*.968,p0],[i*.6,o*.968,p0]],c0,52),k=3,T([n,b+i*.66,S],[0,1,0],[[.0016,o*.968],[4e-4,o*.95],[0,o*.72],[0,o*.4],[0,0]],ke,36),k=2;let p=[.9,0,.43],f=(a,d,y)=>[n+p[0]*a-p[2]*d,b+y,S+p[2]*a+p[0]*d];for(let a of[-1,1]){F(Array.from({length:15},(d,y)=>{let u=a0*y/14;return f(a*(o+.0015+.024*R(u)**.7),j(u)*.026,i*.7+.006*R(u))}),d=>.0034+8e-4*R(a0*d),R0,8);for(let d of[-.026,.026])T(f(a*o*.965,d,i*.7),[p[0]*a,0,p[2]*a],[[0,.0088],[.003,.0086],[.0046,.007],[.005,.004],[.0062,.0034],[.0068,0]],R0,12)}k=41;let z=[.34,-.94],v=(a,d)=>[n+z[0]*a+.01,b+d,S+z[1]*a];F([v(-.02,i*.54),v(-.012,i*.6),v(0,i*.69),v(.05,i*.92),v(o*.985,i*1.075),v(.13,i*1.31),v(.176,i*1.55),v(.18,i*1.57)],a=>[.013,.012,.0058,.0044,.0045,.005,.0056,.002][Math.round(a*7)],_0,9,C(a=>a<.2?.35:.8),[0,1,0])}{let{x:n,y:b,z:S,r:o,h:i}=$e,G=[n,b,S];k=4,T(G,[0,1,0],[[0,0],[0,o*.84],[.002,o*.875],[.01,o*.9],[i*.3,o*.965],[i*.62,o],[i*.86,o*.985],[i*.915,o*.955],[i*.94,o*.985],[i*.975,o*1.045],[i,o*1.03],[i*1.008,o*.975],[i*.99,o*.915],[i*.9,o*.885],[i*.52,o*.9],[i*.5,0]],ae,44);for(let w of[-1,1])F(Array.from({length:9},(O,B)=>{let E=a0*B/8;return[n+w*(o*.97+.013*R(E)),b+i*.7+j(E)*.017,S+.006*w]}),O=>.005+.0014*r0(j(a0*O)),ae,8,C(1.5));let p=(w,O,B,E,I,D,M=_0)=>{k=42+w;let V=g([R(B)*R(O),j(O),j(B)*R(O)*.55]).normalize(),X=I.length-1,W=[n-V.x*.05,b+i*.55,S-V.z*.045];return F(Array.from({length:X+1},(s,A)=>W.map((l,m)=>l+V.toArray()[m]*E*I[A][0])),s=>I[Math.round(s*X)][1],M,12,C(D)),[W,V,E]},f=w=>[[0,.0044],[.3,.0042],[.6,.0046],[.7,.006],[.76,w*.62],[.82,w*.93],[.88,w],[.94,w*.82],[.98,w*.45],[1,.001]],z=w=>w<.64?.92:.3;p(0,.3,-1.35,.245,f(.019),z),p(1,.13,-1.9,.268,f(.0215),z),p(2,.1,1.2,.262,[[0,.0044],[.55,.0044],[.68,.0058],[.72,.015],[.75,.0185],[.97,.0205],[.995,.0195],[1,.01]],w=>w<.4?.92:.17),p(3,.27,2,.24,f(.0165),z);let[v,a]=p(4,.3,1.35,.125,[[0,.005],[.1,.0062],[.75,.0052],[.88,.0072],[.97,.0068],[1,.003]],1,D0),[d,y]=N(a),u=v.map((w,O)=>w+a.toArray()[O]*.122);for(let w=0;w<5;w++){let O=w*a0/5+.2;F(Array.from({length:19},(B,E)=>{let I=E/18,D=-j(a0*I)*(.0048+.0195*R(a0*I)**.75),M=.094*R(a0*I)**.8;return u.map((V,X)=>V+a.toArray()[X]*M+(d.toArray()[X]*j(O)+y.toArray()[X]*R(O))*D)}),85e-5,D0,4)}}{let{x:n,y:b,z:S,turn:o,a:i,b:G,h:p}=_e,f=j(o),z=R(o);h=([s,A,l])=>[n+f*s+z*l,b+A,S-z*s+f*l],k=5;let v=[[0,.004,0],[.002,.001,0],[p-.003,0,0],[p-8e-4,.001,0],[p,.0034,0],[p,.0034,0],[p,.06,0],[p,.094,1]];_(v.length-1,56,(s,A,l,m)=>{let H=s*g0,P=5.5,Y=j(H),J=R(H),o0=1/(r0(Y)**P+r0(J)**P)**(1/P),[e0,v0]=v[m],k0=l0(0,i-v0)*o0*Y*(m===7?0:1),x0=l0(0,G-v0)*o0*J*(m===7?0:1);$([k0,e0,x0],k0,x0,be)});let a=.092,d=.066,y=.071,u=.034,w=-.052,O=-.016,B=(s,A,l=1)=>{let m=j(s),H=R(s);return[(H<0?-.1*(1-r0(m)**3)*0:H**.92*y)*A*l,r0(m)**.82*Math.sign(m)*d*A*l]};k=6;let E=30,I=40,D=(s,A)=>{let l=r0((s+.012)*.86+A*.5),m=r0((s+.012)*.5-A*.86);return B0(l,m)};_(E,I,(s,A,l,m)=>{let H=$0(-a,u,1-(1-A)**1),P=l0(0,1-(r0(H)/a)**2.5)**.5,[Y,J]=B(s*g0,P),o0=l0(0,R(s*g0)),e0=D(H,J),v0=o0>.25?-.0052*Math.exp(-((e0/.005)**2))+.003*Math.exp(-(((e0-.0105)/.0045)**2)):0,k0=.0016*R(H*90+1)*j(J*80)*o0;$([w+H,p+l0(0,Y+(v0+k0)*B0(1,P*1.6)),O+J],e0,o0,se)});let M=l0(0,1-(u/a)**2.5)**.5,V=(s,A,l)=>_(3,I,(m,H,P,Y)=>{let[J,o0]=B(m*g0,M,l),e0=[1,.955,.5,0][Y];$(s(y*.42+(J-y*.42)*e0,o0*e0),e0,m,A)});V((s,A)=>[w+u,p+s,O+A],H0,1);let X=(s,A)=>{V((l,m)=>s(A,l,m),H0,.99),V((l,m)=>s(0,l,m),H0,.99),_(1,I,(l,m,H,P)=>{let[Y,J]=B(l*g0,M,.99);$(s(P*A,Y,J),.02,.7,se)})};X((s,A,l)=>[.028+A*.985,p+4e-4+s,.004+l*.92],.0105);{let A=j(.19),l=R(.19);X((m,H,P)=>[.066+(H*A-m*l)*.985+.004,p+.001+H*l*.92+m*A,-.022+P*.92+H*.1],.0105)}k=7;let W=.079;F([[-.11,p+.0062,W],[-.108,p+.0062,W],[-.075,p+.0064,W],[-.03,p+.0066,W-.001],[-.01,p+.0064,W],[-.0085,p+.0064,W]],s=>[.004,.0078,.0072,.008,.0074,.0058][Math.round(s*5)],_0+.5,10,C(.62),[0,1,0]);{let A=t.length/3;for(let l=0;l<=14;l++){let m=l/14,H=$0(-.009,.142,m),P=.0092*(1-.75*l0(0,m-.82)/.18*l0(0,m-.82)/.18);[[-P*.55,.003],[P,2e-4],[P,0],[-P*.55,.0014]].forEach(([J,o0],e0)=>$([H,p+.0042*(1-m*.55)+o0,W+J],e0/3,m,D0))}for(let l=0;l<14;l++)for(let m=0;m<4;m++){let H=A+l*4+m,P=A+l*4+(m+1)%4;q.push(H,P,P+4,H,P+4,H+4)}}for(let s=0;s<18;s++){k=60+s;let A=s*2.4,l=[.018+.03*A0(s)-.02*A0(s+9),p,.052*j(A)+.012],m=9e-4+.0015*A0(s+20)**2;T(l,[A0(s)-.5,1,A0(s+5)-.5],[[0,m*.5],[m*.7,m],[m*1.6,0]],H0,5)}h=s=>s}let Z=new Q0;Z.setAttribute("position",new L0(t,3)),Z.setAttribute("made",new L0(r,3)),Z.setAttribute("own",new L0(e,1)),Z.setIndex(q),Z.computeVertexNormals(),Z.computeBoundingSphere();let n0=new Y0({side:J0});n0.name="cookware",n0.userData.noTone=!0,n0.customProgramCacheKey=()=>"cookware",n0.onBeforeCompile=n=>{n.uniforms.potInv=c,n.vertexShader=`uniform mat4 potInv; attribute vec3 made; attribute float own; varying vec4 vPot; varying vec3 vPotAt, vPotN, vPotEye;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPot = vec4(made, own); vPotN = normal; vPotAt = position; vPotEye = (potInv * vec4(cameraPosition, 1.)).xyz;`),n.fragmentShader=`varying vec4 vPot; varying vec3 vPotAt, vPotN, vPotEye;
`+U0+Ne+n.fragmentShader.replace("#include <color_fragment>",`
 diffuseColor.rgb = cooked(vPotAt, vPotEye, normalize(vPotN + vec3(0., .0001, 0.)), vPot);`)};let d0=new X0(Z,n0);return d0.name="The cookware",d0}var Se=`

vec3 ckStory(vec3 c, vec3 n, vec3 look, vec3 key, vec3 pane, float gloss, float deep) {
  float turn = smoothstep(-.02, .38, dot(n, key)), grey = dot(c, vec3(.30, .59, .11)), out_ = 1. - clamp(-dot(look, n), 0., 1.); vec3 shade = max(mix(vec3(grey), c, 1.16), vec3(0.)) * vec3(.56, .47, .58);
  vec3 o = mix(shade, c * vec3(1.08, 1.02, .92), turn) * (.88 + .16 * n.y); o += (c * .8 + .05) * vec3(.62, .80, .95) * smoothstep(.52, .92, out_) * smoothstep(-.35, .55, dot(n, pane)) * .75;
  float mark = dot(n, normalize(normalize(key + pane * .6) - look)); return (o + gloss * vec3(1., .96, .86) * (smoothstep(.974, .990, mark) * .55 + smoothstep(.78, 1., mark) * .13)) * deep; }
`,U0=I0+Se+oe+`
float ckHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float ckNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(ckHash(i), ckHash(i + vec2(1., 0.)), u.x), mix(ckHash(i + vec2(0., 1.)), ckHash(i + 1.), u.x), u.y); }

vec3 ckRoom(vec3 p, vec3 r, float rough) { float s = .10 + rough * .6; vec3 c = mix(vec3(.150, .085, .045), vec3(.560, .440, .290), smoothstep(-.22 - s, -.06 + s, r.y)); c = mix(c, vec3(.230, .140, .072), smoothstep(.52 - s, .62 + s, r.y)); return c + glazeLight(p, r, rough) * .62; }
vec3 ckGrain(vec3 q, vec3 dark, vec3 pale, float id) { float w = ckNoise(vec2(q.x * 30. + id, q.z * 260.)) * .6 + ckNoise(vec2(q.x * 12., q.z * 90.) + id) * .4; return mix(dark, pale, w); }
`,Ne=`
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
`;var{sin:S0,cos:ne,PI:K0,max:V0,hypot:Ge}=Math,y0=1,Le=.05,Oe=.2,He=.35,Ee=.5,re=.65,f0=.8,s0={back:-7.432,front:.394,east:7.566,west:-4.634},it=.151,E0=[["back",3.706,5.626,.94,1.96,2],["back",4.156,5.176,2.82,4.08,1],["back",-2.144,-1.124,2.82,4.08,1],["front",-2.302,-1.541,.667,1.7,1],["front",5.458,6.218,.624,1.657,1],["front",-2.359,-1.598,2.795,3.918,1],["front",1.849,2.609,2.894,4.017,1],["front",5.471,6.232,2.858,3.981,1],["east",-3.929,-3.109,4.99,6.15,1],["west",-1.412,-.944,3.159,3.934,1]],b0={top:2.8,edge:.98},ie=(c,t,r,e)=>c==="back"?[t,r,s0.back-e]:c==="front"?[t,r,s0.front+e]:c==="east"?[s0.east+e,r,t]:[s0.west-e,r,t],Me=(c,t,r)=>c==="back"?[t,s0.back-r]:c==="front"?[t,r-s0.front]:c==="east"?[r,t-s0.east]:[r,s0.west-t],pt=(c,t,r,e)=>c==="x_wood_v"&&E0.some(([q,k,h,$,_,g])=>{let[N,T]=Me(q,t,e);return T>(g>1?-.006:-.064)&&T<.205&&N>k-.076&&N<h+.076&&r<_+.01&&r>$-(g>1?.01:.156)}),Pe=[[[-.058,.001],[-.058,-.012]],[[-.058,-.012],[-.0565,-.0155],[-.053,-.017],[-.0495,-.0155],[-.048,-.012]],[[-.048,-.012],[-.046,-.0135]],[[-.046,-.0135],[-.012,-.0135]],[[-.012,-.0135],[-.009,-.0175],[-.003,-.019],[.006,-.018],[.013,-.0135],[.016,-.007],[.018,.002]]],Te=[[[-.058,.001],[-.058,-.004]],[[-.058,-.004],[-.056,-.005],[.01,-.005]],[[.01,-.005],[.016,-.003],[.018,.002]]],Ce=[[[.018,.002],[.018,.114]]],Ie=[[[.017,.113],[.047,.113]],[[.047,.113],[.0525,.1145],[.056,.119]],[[.056,.119],[.056,.147]],[[.056,.147],[.078,.147]]],Be=[[[.0595,.146],[.0595,.1235]],[[.0595,.1235],[.0605,.1215],[.0625,.1205]],[[.0625,.1205],[.09,.1205]],[[.09,.1205],[.0925,.1235]],[[.0925,.1235],[.0965,.1245],[.0995,.128],[.1015,.134]],[[.1015,.134],[.1015,.1505]]];function lt(c){let t=ee();return E0.forEach(([r,e,q,k,h,$],_)=>{let g=(f,z,v,a,d,y)=>t.put(ie(r,f,z,v),a,d,y),N=$===1,T=r==="west",F=([f,z,v,a],d,y,{foot:u=null,least:w=[-1,-1],down:O=!1}={})=>d.forEach((B,E)=>{let I=s=>f+V0(s,w[0]),D=s=>z-V0(s,w[1]),M=s=>u??v+(O&&s<.018?-.004:s),V=s=>a-s,X=E*.011,W=(s,A)=>{t.id=_*8+s;let l=X;t.net(B.length-1,1,(m,H,P,Y)=>{let[J,o0]=B[Y];Y&&(l+=P?0:Ge(J-B[Y-1][0],o0-B[Y-1][1]));let[e0,v0]=A(J,P);g(e0,v0,o0,s<2?v0:e0,l,y)})};W(0,(s,A)=>[I(s),A?V(s):M(s)]),W(1,(s,A)=>[D(s),A?V(s):M(s)]),W(2,(s,A)=>[A?D(s):I(s),V(s)]),u===null&&W(3,(s,A)=>[A?D(s):I(s),M(s)])}),C=[e,q,k,h],Z=N?{foot:k}:{};F(C,T?Te:Pe,Le,Z),F(C,Ce,Oe,Z);let n0=(e+q)/2;if((N?[C]:[[e,n0+.023,k,h],[n0-.023,q,k,h]]).forEach((f,z)=>{let[v,a,d,y]=f;F(f,Ie,He,{down:N,least:N?void 0:z?[.023,-1]:[-1,.023]}),F(f,Be,Ee);let u=(v+a)/2,w=(d+y)/2+.028,O=.0995,B=(l,m,H,P)=>{t.id=_*8+(l?4:5),[[[-.011,.1505],[-.011,.14]],[[-.011,.14],[-.0095,.1345],[-.0065,.129],[-.0045,.1262]],[[-.0045,.1262],[.0045,.1262]],[[.0045,.1262],[.0065,.129],[.0095,.1345],[.011,.14]],[[.011,.14],[.011,.1505]]].forEach((Y,J)=>t.net(Y.length-1,1,(o0,e0,v0,k0)=>{let[x0,Z0]=Y[k0],N0=v0?P:H;l?g(m+x0,N0,Z0,N0,x0+J*.007,re):g(N0,m+x0,Z0,N0,x0+J*.007,re)}))};B(!0,u,d+O,y-O),B(!1,w,v+O,u-.0045),B(!1,w,u+.0045,a-O);let E=N||!z?1:-1,I=E>0?v+.058:a-.058,D=E>0?a-.0765:v+.0765,M=(l,m,H)=>ie(r,l,m,H),V=M(0,0,-1).map((l,m)=>l-M(0,0,0)[m]);t.id=100+_;for(let l of[d+(y-d)*.2,y-(y-d)*.2])t.turned(M(I,l-.031,.1175),[0,1,0],[[0,6e-4],[.004,.0033],[.0074,.0022],[.0076,.0046],[.0544,.0046],[.0546,.0022],[.058,.0033],[.062,6e-4]],y0,7);let X=w-.105;t.turned(M(D,X,.1206),V,[[0,.0115],[.0026,.0112],[.004,.0062],[.013,.0054],[.0165,.0052],[.0182,4e-4]],y0,11),t.cord([[0,.004],[5e-4,-.012],[.001,-.03],[0,-.048],[-.002,-.062],[-.004,-.071],[-.0045,-.078]].map(([l,m],H)=>M(D-l*E,X+m,.1075-[0,.001,.002,.003,.005,.008,.009][H])),l=>.0036+9e-4*S0(l*9)+(l>.8?.0022*S0((l-.8)/.2*K0*.86):0),y0,7),t.cord([[0,0],[.012,.001],[.022,.0025],[.031,.002]].map(([l,m])=>M(D+l*E,X+m,.109)),l=>.0042-.0016*l,y0,6);let W=u-.115*E,s=d+.0765,A=Math.min(.23,(a-v)*.4);t.turned(M(W,s,.1206),V,[[0,.007],[.0026,.0066],[.0032,.0042],[.0104,.0046],[.013,.0055],[.0138,4e-4]],y0,8),t.cord(Array.from({length:9},(l,m)=>{let H=[0,.3,.6,.86,.9,.93,.96,.98,1][m],P=V0(0,(H-.86)/.14);return M(W+E*(H*A-P*P*.006),s+.0125*S0(P*K0*.75),.112-.004*P)}),l=>.0024+.0028*(1-l**8),y0+.5,6,l=>1/Math.sqrt((ne(l)/1.25)**2+(S0(l)/.5)**2),M(0,1,0).map((l,m)=>l-M(0,0,0)[m])),t.turned(M(W+E*A*.52,s-.01,.112),[0,1,0],[[0,.0052],[.0034,.005],[.0036,.003],[.0165,.0028],[.018,3e-4]],y0,6)}),!N)return;if(T){t.id=_*8+6;let f=k+.003,z=e-.058,v=q+.058;t.net(1,1,(a,d)=>{let y=a?q-.017:e+.017,u=d?.1145:0;g(y,f,u,y,u,f0)}),t.net(1,1,(a,d)=>{let y=a?v:z,u=d?0:-.0055;g(y,f,u,y,u,f0)}),t.net(1,1,(a,d)=>g(a?v:z,d?f-.058:f,-.0055,a?v:z,-.044-d*.058,f0));return}t.id=_*8+6;let n=k+.003,b=Array.from({length:8},(f,z)=>{let v=z/7*K0;return[-.044-.0185*S0(v),n-.02+.02*ne(v)-(z===7?.002:0)]}),S=e-.072,o=q+.072;t.net(1,1,(f,z)=>{let v=f?q-.017:e+.017,a=z?.1145:0;g(v,n,a,v,a,f0)}),t.net(1,1,(f,z)=>{let v=f?o:S,a=z?0:-.044;g(v,n,a,v,a,f0)}),t.net(7,1,(f,z,v,a)=>g(f?o:S,b[a][1],b[a][0],f?o:S,-.044-a*.009,f0)),t.net(1,1,(f,z)=>g(f?o:S,b[7][1],z?0:-.044,f?o:S,.2+z*.044,f0));for(let f of[S,o])t.net(7,1,(z,v,a,d)=>{let[y,u]=b[d];g(f,u,a?0:y,.31+y,u,f0)});if(k-.04<b0.top&&q<b0.edge)return;t.id=_*8+7;let i=[[-.04,-.0165],[-.128,-.0165]],G=[[-.128,-.0165],[-.132,-.019],[-.139,-.019],[-.144,-.015],[-.147,-.008],[-.148,.001]],p=[e-.046,q+.046];for(let f of[i,G])t.net(f.length-1,1,(z,v,a,d)=>g(p[a],k+f[d][0],f[d][1],p[a],f[d][0],f0+.1));for(let f of p)t.net(6,1,(z,v,a,d)=>{let[y,u]=[...i,...G.slice(1)][d];g(f,k+y,a?.001:u,y,u,f0+.1)})}),t.mesh("The casements","casements",c,U0+pe()+Fe,"casement")}var Fe=`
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
`;var De=.55,M0={front:[.23,.184,.12],east:[.196,.156,.102],back:[.123,.134,.143],west:[.184,.147,.096]},i0=c=>{let t=String(+c.toFixed(4));return t.includes(".")?t:t+"."};var P0=c=>E0.filter(([t])=>t===c).map(([t,r,e,q,k])=>{let h=(t==="front"||t==="back")&&r<b0.edge,$=q>b0.top-.1;return`spillOf(q, vec4(${[(r+e)/2,(q+k)/2,(e-r)/2,(k-q)/2].map(i0).join(", ")}))${h?$?` * step(${i0(b0.top)}, q.y)`:` * step(q.y, ${i0(b0.top)})`:""}`}).join(" + "),pe=()=>`
float spillOf(vec2 q, vec4 w) { vec2 d = max(abs(q - w.xy) - w.zw, 0.); float k = max(0., 1. - dot(d, d) * ${i0(1/De**2)}); k *= k * k; return k * k; }
vec3 windowSpill(vec3 p) {
  vec2 q = p.xy;
  if (p.z > ${i0(s0.front-.16)}) return vec3(${M0.front.map(i0).join(", ")}) * min(1., ${P0("front")});
  if (p.z < ${i0(s0.back+.16)}) return vec3(${M0.back.map(i0).join(", ")}) * min(1., ${P0("back")});
  q = p.zy;
  if (p.x > ${i0(s0.east-.16)}) return vec3(${M0.east.map(i0).join(", ")}) * min(1., ${P0("east")});
  if (p.x < ${i0(s0.west+.16)}) return vec3(${M0.west.map(i0).join(", ")}) * min(1., ${P0("west")});
  return vec3(0.);
}
`;var U={ridge:-3.519,up:[.86205,.5068],board:.2063,boards:22,sheet:5.5174,foot:5.4222,from:-4.119,bay:.56,wide:.09,rafters:21},L={under:2.74,from:-4.634,to:-.1,board:4.534/24,edge:[2.751,2.777],joist:-6.958,bay:.52,wide:.092,foot:2.55},x=c=>{let t=String(+c.toFixed(5));return/\./.test(t)?t:t+"."},mt=`
float roofHeight(vec3 p){ return ${x(U.up[0])}*p.y+${x(U.up[1])}*abs(p.z-(${x(U.ridge)})); }
float roofHash(vec2 q){ return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); }

bool roofBoard(vec3 p, vec3 n, out vec3 at, out vec2 own){
  at=vec3(0.); own=vec2(0.); if(p.y<4.09||abs(n.y)<.8||abs(n.y)>.92||abs(roofHeight(p)-${x(U.sheet)})>.012) return false;
  float a=abs(p.z-(${x(U.ridge)}))/${x(U.up[0]*U.board)}, row=floor(a), side=p.z>${x(U.ridge)}?37.:0.;
  float along=(p.x-(${x(U.from+U.wide/2)}))/${x(U.bay)}+floor(4.*roofHash(vec2(row,side)));
  at=vec3(a-row,row,floor(along*.25)); own=vec2(roofHash(vec2(row+side,at.z)),roofHash(vec2(at.z+7.,row+side))); return true;
}
vec3 roofBoarding(vec3 c, vec3 p, vec3 at, vec2 own, vec3 grain){
  float foot=fwidth(abs(p.z-(${x(U.ridge)}))/${x(U.up[0])})+1e-5;
  float d=min(at.x,1.-at.x)*${x(U.board)}-(grain.b-.45)*.0012;
  float gap=clamp((.0022-d)/foot+.5,0.,1.)*min(1.,.0044/foot), ease=(1.-smoothstep(.0022,.0135+foot,d))*min(1.,.0135/foot);
  c*=mix(vec3(1.),mix(vec3(.86,.85,.82),vec3(1.10,1.09,1.05),own.x)*mix(vec3(1.02,.99,.95),vec3(.99,1.01,1.03),own.y),.8);

  float bay=mod(p.x-(${x(U.from)}),${x(U.bay)}), near=min(max(bay-${x(U.wide)},0.),${x(U.bay)}-bay);
  c*=(1.-.24*exp(-near*near/.0030))*(1.-.70*(1.-smoothstep(0.,.004+.7*fwidth(p.x),near)));
  return c*(1.-.17*ease)*(1.-.62*gap);
}

vec3 lampGone(vec3 c, vec3 p, float k){ vec3 d=p-vec3(-3.300,4.300,-6.620); float r=length(d)/.249, own=smoothstep(-3.50,-3.44,p.x)*(1.-smoothstep(-3.03,-2.97,p.x)); return r>7.?c:c/(1.+k*mix(.25,1.,own)*pow(max(r,.6),-3.)*(1.-smoothstep(4.,7.,r))); }

vec3 rafterArris(vec3 c, vec3 p, vec3 n, vec3 grain){
  if(p.y<3.99||p.y>6.41) return c;
  float h=roofHeight(p)-${x(U.foot)}, x=mod(p.x-(${x(U.from)})+.02,${x(U.bay)})-.02; if(h<-.006||h>.125||x<-.004||x>${x(U.wide+.004)}) return c;
  float d=1.; if(abs(n.x)>.9) d=h; else if(abs(n.y)>.8&&abs(n.y)<.92&&h<.02) d=min(x,${x(U.wide)}-x); else return c;
  float foot=length(vec2(fwidth(h),fwidth(p.x)))+1e-5, wave=.004*sin(p.z*5.3+floor((p.x+4.2)/${x(U.bay)})*2.1)+.003*sin(p.z*13.7+p.x*9.);
  float k=1.-smoothstep(.003,.017+foot,max(d,0.)+wave*.7+.004*smoothstep(.35,.75,grain.b));
  c=mix(c,c*vec3(1.50,1.42,1.30),.62*k*min(1.,.017/foot));
  return abs(n.x)>.9?c*(1.-.26*smoothstep(.030,.092,h))*(1.-.80*smoothstep(.090-.5*foot,.097,h)):c;
}
bool loftBoard(vec3 p, vec3 n, out vec3 at, out vec2 own){
  at=vec3(0.); own=vec2(0.); if(abs(p.y-${x(L.under)})>.004||abs(n.y)<.9||p.x>${x(L.to+.01)}) return false;
  float a=(p.x-(${x(L.from)}))/${x(L.board)}, row=floor(a), along=(p.z-(${x(L.joist+L.wide/2)}))/${x(L.bay)}+floor(5.*roofHash(vec2(row,91.)));
  at=vec3(a-row,row,floor(along*.2)); own=vec2(roofHash(vec2(row+53.,at.z)),roofHash(vec2(at.z+7.,row+53.))); return true;
}
vec3 loftBoarding(vec3 c, vec3 p, vec3 at, vec2 own, vec3 grain){
  float foot=fwidth(p.x)+1e-5, d=min(at.x,1.-at.x)*${x(L.board)}-(grain.b-.45)*.0012;
  float gap=clamp((.0022-d)/foot+.5,0.,1.)*min(1.,.0044/foot), ease=(1.-smoothstep(.0022,.0135+foot,d))*min(1.,.0135/foot);
  float bay=mod(p.z-(${x(L.joist)}),${x(L.bay)}), near=min(max(bay-${x(L.wide)},0.),${x(L.bay)}-bay);
  c*=mix(vec3(1.),mix(vec3(.86,.85,.82),vec3(1.10,1.09,1.05),own.x)*mix(vec3(1.02,.99,.95),vec3(.99,1.01,1.03),own.y),.8);
  c*=(1.-.24*exp(-near*near/.0030))*(1.-.60*(1.-smoothstep(0.,.004+.7*fwidth(p.z),near)));
  return c*(1.-.17*ease)*(1.-.62*gap);
}

vec3 loftEdge(vec3 c, vec3 p, vec3 grain){
  if(abs(p.x-(${x(L.to)}))>.003||p.y<${x(L.edge[0])}||p.y>${x(L.edge[1])}) return c;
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
  if(p.y>2.48&&p.y<${x(L.under+.02)}&&p.x<${x(L.to-.001)}) {
    c*=vec3(1.27,1.11,.90);
    float z=mod(p.z-(${x(L.joist)})+.02,${x(L.bay)})-.02; bool joist=p.y>${x(L.foot-.003)}&&z>-.004&&z<${x(L.wide+.004)}&&abs(n.x)<.5; float wide=max(length(dFdx(p)),length(dFdy(p)));
    c=joist?hewn(c,p.x,abs(n.y)>.7?z:p.y-${x(L.foot)},floor((p.z+7.2)/${x(L.bay)}),wide):hewn(c,p.z,abs(n.y)>.7?p.x+4.7:p.y-2.4,40.,wide);
    c*=vec3(.86,.89,1.02);
  }
  if(p.y<${x(L.foot-.01)}||p.y>${x(L.under+.02)}||p.x>${x(L.to-.001)}||p.x<${x(L.from-.01)}) return c;
  float h=p.y-${x(L.foot)}, z=mod(p.z-(${x(L.joist)})+.02,${x(L.bay)})-.02; if(z<-.004||z>${x(L.wide+.004)}) return c;
  float d=1.; if(abs(n.z)>.9) d=h; else if(abs(n.y)>.9&&h<.02) d=min(z,${x(L.wide)}-z); else return c;
  float foot=length(vec2(fwidth(p.y),fwidth(p.z)))+1e-5, wave=.004*sin(p.x*5.3+floor((p.z+7.2)/${x(L.bay)})*2.1)+.003*sin(p.x*13.7+p.z*9.);
  float k=1.-smoothstep(.003,.017+foot,max(d,0.)+wave*.7+.004*smoothstep(.35,.75,grain.b));
  c=mix(c,c*vec3(1.50,1.42,1.30),.55*k*min(1.,.017/foot));
  return abs(n.z)>.9?c*(1.-.30*smoothstep(.05,.18,h))*(1.-.70*smoothstep(.184-.5*foot,.192,h)):c;
}
`;var{min:Re,max:j0,sin:m0,cos:Ue,PI:h0,abs:T0}=Math,W0=c=>(c=Re(1,j0(0,c)),c*c*(3-2*c)),Q=(c,t,r,e,q)=>W0((c-t)/(r-t))*(1-W0((c-e)/(q-e))),le={yawn:100,chatter:170,peek:60,smell:330,chime:420,knead:110,bask:240,pounce:210,wool:200,shake:150,tail:700,ball:320},xt=[{kind:"door",at:[1.47,-7],y:.1,yaw:h0,look:[1.47,.55,-8.6],gap:420,act:"sit"},{kind:"range",at:[5.62,-6.4],y:.1,yaw:h0,look:[5.5,1.16,-7.1],gap:560,act:"look"},{kind:"chime",at:[-1.22,-6.74],y:2.91,yaw:-2.76,look:[-1.47,3.72,-7.35],gap:760,act:"sit"}],Ke=[{kind:"sun",at:[-.38,-2.64],yaw:.72,far:.52,gap:560,act:"sleep",fav:.4},{kind:"sun",at:[3.42,-2.56],yaw:.69,far:.56,gap:560,act:"sleep",fav:.4}],ut=(c,t,r)=>r<.4||r>1?0:j0(...Ke.map(({at:e,far:q})=>1-W0((Math.hypot(c-e[0],t-e[1])-.45*q)/(.75*q)))),fe=class{constructor(t=0){this.last={},this.count={},this.name=null,this.t=0,this.long=1,this.side=1,this.born=t,this.out={k:0,yaw:0,pitch:0,tilt:0,reach:0,lid:0,mouth:0,hip:0,chst:0,beat:0,ears:0},this.keep={lid:0,mouth:0,hip:0,chst:0,beat:0,reach:0}}due(t,r,e=1){return!this.name&&r-(this.last[t]??this.born-700*le[t])>1e3*le[t]&&Math.random()<e}mark(t,r){this.last[t]=r,this.count[t]=(this.count[t]||0)+1}start(t,r,e,q=null){this.mark(t,r),Object.assign(this,{name:t,t:0,long:e,at:q,side:Math.random()<.5?1:-1,dart:[0,0],dartAt:0})}stop(){this.name=null}step(t,r){let e=this.out,q=this.keep;if(Object.assign(e,{k:0,yaw:0,pitch:0,tilt:0,reach:0,lid:0,mouth:0,hip:0,chst:0,beat:0,ears:0}),this.name){let h=this.t+=t,$=this.long,_=this.side;if(this.name==="yawn"){let g=Q(h,.35,1.05,1.45,2.05);e.mouth=g,e.lid=Q(h,.3,.8,1.75,2.7),e.k=Q(h,.1,.6,1.9,2.6),e.pitch=.06+.3*g,e.yaw=.1*_,e.tilt=.1*_*g,e.ears=-.6*g}else if(this.name==="chatter"){h>this.dartAt&&(this.dart=[(Math.random()-.5)*.44,(Math.random()-.35)*.2],this.dartAt=h+.45+Math.random()*1.1);let g=j0(Q(h,1.6,1.8,2.6,2.9),Q(h,3.7,3.9,4.5,4.8),Q(h,5.8,6,6.9,7.2));e.k=Q(h,0,.4,$-.8,$),e.yaw=this.dart[0],e.pitch=.1+this.dart[1],e.mouth=g*(.17+.15*m0(2*h0*7.5*h)),e.pitch+=.012*g*m0(2*h0*7.5*h),e.beat=e.k*m0(2*h0*1.15*h),e.ears=e.k,e.chst=.005*e.k,e.reach=.35*e.k}else if(this.name==="peek")e.k=Q(h,.05,.45,$-.4,$),e.reach=.8*e.k,e.chst=-.01*e.k,e.hip=-.004*e.k,e.ears=e.k,e.yaw=_*.72*(1-2*Q(h,$*.42,$*.62,$*.8,$*1.4)),e.pitch=-.05;else if(this.name==="smell"){e.k=Q(h,0,.7,$-.8,$);let g=Q(h%2.1,.1,.3,1.1,1.4);e.pitch=.1+.035*g*m0(2*h0*4.6*h),e.yaw=.1*m0(h*.9),e.reach=.45*e.k,e.lid=.48*e.k,e.ears=.4*e.k,e.mouth=.16*Q(h,$-1.5,$-1.35,$-1.1,$-.9)}else this.name==="chime"?(e.k=Q(h,0,.8,$-.9,$),e.yaw=.2*m0(2*h0*.42*h),e.pitch=.05*Ue(2*h0*.84*h),e.tilt=.1*m0(2*h0*.21*h),e.ears=e.k,e.beat=.35*e.k*m0(2*h0*.6*h)):this.name==="knead"?(e.lid=.62*Q(h,.3,1.2,$-.6,$),e.k=.8*Q(h,.3,1,$-.6,$),e.pitch=-.3,e.yaw=.05*m0(h)):this.name==="bask"&&(e.lid=.78*Q(h,.5,2.4,$-2,$),e.k=.6*Q(h,.5,2,$-2,$),e.pitch=.16,e.tilt=.1*_);r&&(this.name==="chatter"||this.name==="smell"||this.name==="chime")&&(e.yaw+=r[0],e.pitch+=r[1]),h>=$&&this.stop()}let k=Math.exp(-t/.12);for(let h in q)q[h]=T0(e[h])>=T0(q[h]*k)||h==="beat"&&this.name?e[h]:e[h]=q[h]*k;return e}};function gt(c,t){let r=[],k=(_,g,N,T,F)=>{for(let C=.05;C<.4;C+=.05)if(c.solid(_+T*C,g+F*C,N+.3))return C;return .4},h=0;for(let _=1;_<t.length;_++){let g=t[_-1],N=t[_],T=Math.hypot(N[0]-g[0],N[1]-g[1]);if(N[3]==="walk"&&T0(g[2]-N[2])<.02&&T>.01){let F=(N[0]-g[0])/T,C=(N[1]-g[1])/T;for(let Z=0;Z<T;Z+=.06){let n0=g[0]+F*Z,d0=g[1]+C*Z,n=k(n0,d0,N[2],C,-F),b=k(n0,d0,N[2],-C,F);r.push({s:h+Z,wide:n+b,both:n<.4&&b<.4,x:n0,z:d0})}}h+=T}let $=[];for(let _ of r){if(!_.both||_.wide>.72||_.s<.45||_.s>h-.45)continue;let g=r.filter(N=>T0(N.s-_.s)<.5);g.some(N=>N.wide<_.wide||N.wide===_.wide&&N.s<_.s)||g.some(N=>N.s<_.s-.12&&N.wide>_.wide+.14)&&g.some(N=>N.s>_.s+.12&&N.wide>_.wide+.14)&&$.push(_)}return $}export{pe as a,Ve as b,me as c,Ze as d,I0 as e,Je as f,oe as g,ze as h,we as i,ot as j,ct as k,Se as l,U0 as m,s0 as n,it as o,E0 as p,pt as q,lt as r,U as s,mt as t,xt as u,Ke as v,ut as w,fe as x,gt as y};
