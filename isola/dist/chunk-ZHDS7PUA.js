import{ta as t}from"./chunk-VFDOUCKO.js";var e={value:new t(.84,.242,.485).normalize()},a=`float glintH(float p){ return fract(sin(p * 12.9898) * 43758.5453); }
float glintN(float p){ float i = floor(p), f = fract(p); return mix(glintH(i), glintH(i + 1.0), f * f * (3.0 - 2.0 * f)); }
float threadGlint(vec3 P, vec3 T, float d, float t, vec3 toSun){
  vec3 V = normalize(cameraPosition - P); T = normalize(T);
  float sheen = 1.0 - smoothstep(.0, .20, abs(dot(T, normalize(toSun + V))));
  float through = smoothstep(.55, .96, dot(-V, toSun)) * (1.0 - .6 * abs(dot(T, toSun)));

  float fw = fwidth(d), fine = mix(smoothstep(.40, .70, glintN(d * 90.0 - t * .9)), .40, smoothstep(.10, .40, fw * 90.0)), coarse = mix(.45 + .55 * glintN(d * 17.0 + 3.1), .70, smoothstep(.10, .40, fw * 17.0));
  float beads = fine * coarse;
  return max(sheen, .85 * through) * beads * smoothstep(0.0, .12, toSun.y);
}
`;export{e as a,a as b};
