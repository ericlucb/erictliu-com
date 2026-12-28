import{n as z,o as A,p as q,s,t as S}from"./chunk-SUQD3V4Y.js";import{o as b}from"./chunk-2T4DGRHC.js";import{d as w}from"./chunk-HLGINFE5.js";import{ta as k}from"./chunk-ZGNZQBAB.js";var{sin:C,cos:H}=Math,_=0,R=1,T=2,I=3,N=4,t={x:-1.26,y:3.77,z:-7.98,r:.036,rod:4.4,open:2.42},f={top:t.y-.072,long:.09,half:.0125},B={value:new k},E=[.77,.6];function M(m){let{eye:[e,n,c]}=S(m),i=(c-t.z)/(c-s.z[0]);return B.value.set(e+(s.x[0]+(s.x[1]-s.x[0])*E[0]-e)*i-t.x,n+(s.y[1]-n)*E[1]*i-t.y,0)}function V(m){globalThis.innerHeight&&M(innerWidth/innerHeight);let e=w(),{x:n,y:c,z:i,r:h,rod:g,open:L}=t,l=c+h;e.id=1,e.cord([[n,g,i],[n,(g+l)/2,i],[n,l+.004,i]],.0011,_,5),e.id=2,e.turned([n,l+.0095,i],[0,-1,0],[[0,4e-4],[.0012,.0034],[.004,.0046],[.0068,.0034],[.008,8e-4]],I,12),e.id=3,e.cord([[n,l,i],[n,c-.02,i],[n,f.top,i]],8e-4,_,5),e.id=4,e.turned([n,c-.012,i],[0,-1,0],[[0,4e-4],[8e-4,.0024],[.003,.003],[.052,.003],[.0545,.0022],[.0552,4e-4]],T,10),e.id=5,e.net(10,4,(o,p)=>{let y=o*2-1;e.put([n+y*f.half,f.top-p*f.long,i+.0016*y*y],o,p,R)});let d=[];for(let o=0;o<=20;o++){let p=.045+(L-.045)*o/20;d.push([h-H(p)*h,C(p)*h])}let[u,v]=d[20];d.push([u+.0016,v+4e-4],[u+.0021,v-.001],[u+.001,v-.0022]),e.id=6,e.turned([n,l,i],[0,-1,0],d,N,36);let a=e.mesh("The wind chime","wind-chime",m,b+P,"chimeAt"),x=a.material,$=x.onBeforeCompile;return Object.assign(x,{transparent:!0}),a.renderOrder=2,x.onBeforeCompile=o=>{$(o),o.uniforms.uAir=z,o.uniforms.uBreath=A,o.uniforms.uHang=B,o.vertexShader=O+o.vertexShader.replace(`#include <begin_vertex>
`,`#include <begin_vertex>
 transformed = chimeSwung(transformed, made.y, made.z) + uHang; vHandEye -= uHang;
`),o.fragmentShader=o.fragmentShader.replace("vHand);",`vHand);
 diffuseColor.a *= chimeSeen;`)},q(a),a.geometry.computeBoundingSphere(),a.geometry.boundingSphere.radius+=.45,a}var r=m=>{let e=String(+m.toFixed(4));return e.includes(".")?e:e+"."},O=`
uniform float uAir, uBreath; uniform vec3 uHang;
vec3 chimeSwung(vec3 p, float down, float kind) {
  float gust = .50 + .50 * sin(uAir * .43 + 1.) * sin(uAir * .29);
  if (kind > .5 && kind < 1.5) {
    float turn = 1.05 * sin(uAir * .83) + .55 * sin(uAir * 1.91 + .7) * gust + 1.35 * uBreath * sin(uAir * 1.37), s = p.x - ${r(t.x)}, q = p.z - ${r(t.z)}, c = cos(turn), e = sin(turn);
    p.x = ${r(t.x)} + s * c + q * e; p.z = ${r(t.z)} - s * e + q * c;
    p.z += down * down * (.030 * gust + .010 * sin(uAir * 3.1 - down * 4.)); p.x += down * down * .018 * sin(uAir * 1.3 - down * 2.);
  }
  float h = max(0., ${r(t.rod)} - p.y), a = .040 * sin(uAir * 1.55) * (.4 + .6 * gust) + .034 * uBreath * sin(uAir * 2.45), b = .022 + .034 * gust * (.7 + .3 * sin(uAir * 1.21 + .4)); b += .052 * uBreath * (.75 + .25 * sin(uAir * 1.9));
  return p + h * vec3(a, .5 * (a * a + b * b), b);
}
`,P=`
float chimeSeen = 1.;
const vec3 BELL = vec3(${r(t.x)}, ${r(t.y)}, ${r(t.z)});

vec4 bellPaint(vec3 q) {
  float g = atan(q.x, q.z) * .1591549 * 3. + .22, s = fract(g), k = floor(g), h = q.y;
  float top = -.42 + .62 * pow(s, 1.7) - .62 * smoothstep(.90, 1., s) * smoothstep(1.02, .90, s) + .03 * sin(s * 19. + k);
  float px = max(fwidth(h), .002), in_ = smoothstep(px, -px, h - top), deep = clamp((top - h) / .75, 0., 1.);
  float curl = length(vec2((s - .84) * 1.35, h - .02)); 
  vec3 c = mix(vec3(.110, .560, .600), vec3(.014, .150, .300), sqrt(deep)); c *= .86 + .28 * ckNoise(vec2(g * 7., h * 5. + s * 3.));
  float foam = in_ * smoothstep(.13, .02, top - h) + in_ * smoothstep(.035, .015, abs(curl - .13)) * .8 + in_ * .35 * smoothstep(.62, .70, ckNoise(vec2(s * 9. + k * 5., (top - h) * 26.))) * smoothstep(.5, .1, top - h);
  c = mix(c, vec3(.86, .93, .90), clamp(foam, 0., 1.)); float drop_ = smoothstep(.030, .016, length(vec2((s - .70) * 1.4, h - .30))) + smoothstep(.022, .010, length(vec2((s - .80) * 1.4, h - .40)));
  c = mix(c, vec3(.86, .93, .90), min(drop_, 1.) * (1. - in_)); return vec4(c, max(in_ * mix(.72, .90, clamp(foam + deep, 0., 1.)), .8 * min(drop_, 1.)));
}
vec3 chimeAt(vec3 p, vec3 eye, vec3 n, vec4 m) {
  if (eye.z < -7.432) discard; vec3 look = normalize(p - eye); if (dot(n, look) > 0.) n = -n; float face = clamp(-dot(n, look), 0., 1.), kind = floor(m.z + .5); vec3 day = vec3(.96, 1.02, 1.06), room = vec3(1.06, .95, .78);
  if (kind < .5) return vec3(.420, .100, .075) * (.72 + .25 * n.z);
  if (kind < 1.5) {
    float fibre = ckNoise(vec2(m.x * 9., m.y * 90.)) * .5 + ckNoise(vec2(m.x * 60., m.y * 30.)) * .5; vec3 c = mix(vec3(.840, .770, .640), vec3(.870, .470, .370), smoothstep(.55, 1., m.y) * .75) * (.93 + .12 * fibre);
    float stem = abs(m.x - .5 - .10 * sin(m.y * 4.6)), ink = smoothstep(.055, .025, stem) * smoothstep(.10, .16, m.y) * smoothstep(.74, .66, m.y); for (int i = 0; i < 4; i++) { float a = float(i), side = mod(a, 2.) * 2. - 1.; vec2 o = vec2(m.x - .5 - .10 * sin((.24 + a * .12) * 4.6) - side * .17, (m.y - .20 - a * .12) * 3.6); o.y += side * o.x * .7; ink = max(ink, smoothstep(1., .72, length(o / vec2(.17, .085)))); }
    c = mix(c, vec3(.060, .130, .120), .78 * ink); return c * (room * .42 + day * (.40 + .16 * abs(n.z))) + c * vec3(1., .86, .62) * .16; }
  if (kind < 3.5) { vec3 c = kind < 2.5 ? vec3(.240, .420, .430) : vec3(.560, .110, .060), r = reflect(look, n); return c * (.62 + .30 * max(n.y, 0.)) + ckRoom(p, r, .12) * (.06 + .5 * pow(1. - face, 4.)); }

  vec3 q = (p - BELL) / ${r(t.r)}; vec3 far = q - 2. * dot(q, look) * look; vec4 near_ = bellPaint(normalize(q)), back = bellPaint(normalize(far)); if (far.y < ${r(H(t.open))}) back.a = 0.;
  float lit = .56 + .30 * smoothstep(-.9, .8, q.y), fres = pow(1. - face, 3.2);
  float over = eye.z > p.z ? 1. : .6; vec3 c = near_.rgb * lit * day; float a = near_.a; vec3 behind = back.rgb * (lit + .22) * day; back.a *= .80; float whole = a + back.a * (1. - a); c = (c * a + behind * back.a * (1. - a)) / max(whole, .001);
  vec3 sky = mix(vec3(.62, .80, .92), vec3(1.05, .98, .88), smoothstep(-.3, .9, q.y)); float rim = .07 + .78 * fres; c = mix(c, sky, rim * (1. - .45 * whole) ); whole = whole + rim * (1. - whole);

  vec3 r = reflect(look, n); vec2 w = vec2(dot(q, normalize(vec3(-.62, .52, .58))), 0.); float pane = smoothstep(.930, .945, w.x) * (1. - .75 * smoothstep(.020, .010, abs(q.y - .52 - .18 * q.x))); float lamp = smoothstep(.986, .991, dot(q, normalize(vec3(.60, .28, .74)))), low = smoothstep(.02, .0, abs(q.y + .60)) * smoothstep(.2, .9, q.x) * .5;
  float shine = clamp(.85 * pane + .9 * lamp + low, 0., 1.) * over; c = mix(c, vec3(1.16, 1.14, 1.06), shine); whole = whole + shine * (1. - whole); chimeSeen = clamp(whole, 0., 1.); return c;
}
`;export{M as a,V as b};
