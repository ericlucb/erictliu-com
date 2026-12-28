import{m as B,n as F,o as R}from"./chunk-A3HMLKN7.js";import{m as N}from"./chunk-J2SWOZXG.js";import{d as $}from"./chunk-74I3YQ3O.js";import{d as _,e as H,f as O}from"./chunk-3332XDDO.js";import{oa as E}from"./chunk-HVZF5DDO.js";var y={x:[-2.072,-1.186],y:[3.04,3.93],z:[H.back-O-.002,-7.83],lap:.034},P=i=>{let e=String(+i.toFixed(5));return e.includes(".")?e:e+"."},C=P(y.z[0]-y.z[1]),[K,V,J,Q]=[...y.x,...y.y].map(P),L={side:.92,one:.93,foot:.93,off:.72},I={fov:50,pitch:-.08},T={fov:62,pitch:-.105};function D(i){let e=Math.min(1,Math.max(0,(i-.62)/.98));e=e*e*(3-2*e);let o=(p,k)=>p+(k-p)*e,a=o(T.fov,I.fov),t=o(T.pitch,I.pitch),n=Math.tan(a*Math.PI/360),l=n*i,{x:[d,c],y:[f],z:[,v]}=y,h=Math.min(L.off,(c-d)/2/(l*L.side));return{t:e,fov:a,pitch:t,high:n,side:l,eye:[Math.max((d+c)/2,c-L.one*l*h),f+h*Math.tan(Math.atan(L.foot*n)-t),v+h]}}var M=[[0,[.82,.72,.59]],[.118,[.87,.7,.53]],[.185,[.7,.47,.41]],[.272,[.46,.36,.41]],[.4,[.17,.21,.31]],[.5,[.2,.26,.35]],[.635,[.25,.29,.38]],[.757,[.82,.64,.56]],[.845,[.85,.74,.6]],[1,[.82,.72,.59]]];function G(i,e=[0,0,0]){i-=Math.floor(i);let o=1;for(;M[o][0]<i;)o++;let[a,t]=M[o-1],[n,l]=M[o],d=(i-a)/(n-a);for(let c=0;c<3;c++)e[c]=t[c]+(l[c]-t[c])*d;return e}var Z=[.735,.585,.415],ee=(i,e=[0,0,0])=>{let o=Math.min(1,i[1]/.69),a=.52+.48*o;for(let t=0;t<3;t++)e[t]=Z[t]*a*[1,.86+.14*o,.74+.26*o][t];return e};function de(i){let e=_(),{x:[o,a],y:[t,n],z:[l,d],lap:c}=y,f=(r,x,z)=>{e.id=z,e.net(6,1,(b,g)=>{let S=l+(d-l)*g,X=r[0]+(x[0]-r[0])*b,Y=r[1]+(x[1]-r[1])*b;e.put([X,Y,S],b,g,0)})};f([o,t],[o,n],0),f([a,n],[a,t],1),f([o,n],[a,n],2),f([a,t],[o,t],3);let v=(r,x,z,b)=>{e.id=b,e.net(1,1,(g,S)=>e.put([r[0]+(x[0]-r[0])*g+z[0]*S,r[1]+(x[1]-r[1])*g+z[1]*S,l],g,S,1))};v([o,t],[o,n],[-c,0],4),v([a,t],[a,n],[c,0],5),v([o-c,n],[a+c,n],[0,c],6),v([o-c,t],[a+c,t],[0,-.18],7);let h=e.mesh("The loft window's lining","loft-frame",i,`uniform vec3 uFrameLit, uFrameRoom; float frameSoft = 1.;
`+N+oe,"loftFrame"),p=h.material,k=p.onBeforeCompile,A={value:G(0)},s={value:[0,0,0]};return Object.assign(p,{transparent:!0,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:205}),h.renderOrder=1,p.onBeforeCompile=r=>{k(r),r.uniforms.uFrameLit=A,r.uniforms.uFrameRoom=s,r.fragmentShader=r.fragmentShader.replace("vHand);",`vHand);
 diffuseColor.a *= frameSoft;`)},h.onBeforeRender=()=>{ee(G($.value,A.value),s.value)},h}var oe=`
float frStroke(vec2 q, float cut) { float n = .62 * ckNoise(q) + .38 * ckNoise(q * vec2(2.7, 1.9) + 7.3); return smoothstep(cut - .07, cut + .07, n); }
vec3 loftFrame(vec3 p, vec3 eye, vec3 n, vec4 m) {
  if (eye.z < -7.432) discard;
  float id = floor(m.w + .5), up = id < 1.5 || id == 4. || id == 5. ? 1. : 0., along = (up > .5 ? p.y : p.x) + id * 3.7, flat_ = m.z < .5 ? 1. : 0.;
  float e = flat_ > .5 ? (1. - m.y) * ${C} : ${C} + m.y * .10, px = max(length(vec2(fwidth(along), fwidth(e))), .00001);

  vec2 k = id < .5 ? vec2((p.y - 3.225) / 2.1, e - .0205) : vec2(9.); float kr = length(k), bow = .0052 * exp(-kr * kr * 9000.) * sign(k.y + .0001);
  float run = e + bow + .0030 * (ckNoise(vec2(along * 3.1, id + e * 9.)) - .5) + .0011 * (ckNoise(vec2(along * 11., 4. + id)) - .5);

  float reach = id == 3. ? .060 : id == 2. ? .006 : id < .5 ? .0225 : .0165; reach *= .82 + .36 * ckNoise(vec2(along * 4.3, 2.2)) + .22 * (ckNoise(vec2(along * 38., e * 160.)) - .5);
  float soft = .0010 + px, lit = 1. - smoothstep(-soft, soft, e - reach);
  vec3 c0 = uFrameLit, light = c0 * vec3(1.06, 1.03, .97), shade = c0 * mix(vec3(.66, .61, .70), vec3(.61, .57, .68), smoothstep(.03, .08, e));

  float room = smoothstep(.075, .115, e + .055 * (ckNoise(vec2(along * 5.1, e * 60.)) - .5) + .02 * (ckNoise(vec2(along * 40., e * 220.)) - .5)); shade = mix(shade, uFrameRoom * (flat_ < .5 ? 1.04 : id == 3. ? .97 : .90), room); vec3 c = mix(shade, light, lit);

  float a1 = 1. - smoothstep(.30, .75, px * 190.), a2 = 1. - smoothstep(.30, .75, px * 520.);
  c *= 1. + .07 * (ckNoise(vec2(along * 7., run * 42.)) - .5);
  float dark1 = frStroke(vec2(along * 6.5, run * 185.), .60) * a1, pale1 = frStroke(vec2(along * 8.3 + 31., run * 150. + 5.), .63) * a1, dark2 = frStroke(vec2(along * 19., run * 500. + 11.), .62) * a2;
  c = mix(c, c * vec3(.86, .82, .82), .62 * dark1); c = mix(c, c * vec3(1.10, 1.09, 1.04), .62 * pale1); c = mix(c, c * vec3(.90, .87, .86), .50 * dark2);

  float row = run * 150., cell = floor(row), at = fract(row) - .5 + .5 * (ckNoise(vec2(cell * 5.1, along * 2.)) - .5), wide = .055 + .05 * ckNoise(vec2(along * 9., cell)), w1 = px * 150.;
  float line = (1. - smoothstep(wide, wide + max(w1, .06), abs(at))) * smoothstep(.46, .62, ckNoise(vec2(along * 5.2 + cell * 3.3, cell * 1.7))) * (1. - smoothstep(.35, .9, w1));
  c = mix(c, c * vec3(.70, .62, .62), .55 * line);
  float eyeOf = smoothstep(.0050, .0036, kr + .0012 * (ckNoise(vec2(atan(k.y, k.x) * 2., 3.)) - .5)); c = mix(c, c * vec3(.70, .60, .58), .75 * eyeOf); c = mix(c, c * vec3(.80, .74, .74), eyeOf * smoothstep(.0022, .0010, kr));

  float corner = up > .5 ? min(p.y - ${J}, ${Q} - p.y) : min(p.x - (${K}), ${V} - p.x); if (flat_ > .5) { float in_ = corner - .0035 * ckNoise(vec2(e * 90., id)); c = mix(c, c * vec3(.72, .67, .78), .80 * (1. - smoothstep(.004, .0135, in_))); c *= 1. - .45 * (1. - smoothstep(.0006, .0014 + px, corner)); }

  float rub = .0021 + .0019 * ckNoise(vec2(along * 13., 8.)) + .0024 * smoothstep(.62, .80, ckNoise(vec2(along * 23., 1.5))), rim = flat_ * (1. - smoothstep(rub, rub + .0006 + px, e)); c = mix(c, c0 * vec3(1.20, 1.16, 1.08), .85 * rim);
  if (id == 2.) c *= .86; if (flat_ > .5) frameSoft = smoothstep(0., 1.6, e / px);
  return pow(max(c, vec3(0.)), vec3(2.2));
}
`;var{sin:te,cos:U}=Math,j=0,ce=1,ne=2,ae=3,re=4,m={x:-1.26,y:3.77,z:-7.98,r:.036,rod:4.4,open:2.42},q={top:m.y-.072,long:.09,half:.0125},W={value:new E},w={tall:[.44,.6],wide:[.78,.7]};function ie(i){let{t:e,pitch:o,high:a,side:t,eye:n}=D(i),l=.26*e,d=n[2]-m.z+l,c=w.tall[0]+(w.wide[0]-w.tall[0])*e,f=w.tall[1]+(w.wide[1]-w.tall[1])*e;return W.value.set(n[0]+c*t*d-m.x,n[1]+d*Math.tan(Math.atan(f*a)+o)-m.y,-l)}function we(i){globalThis.innerHeight&&ie(innerWidth/innerHeight);let e=_(),{x:o,y:a,z:t,r:n,rod:l,open:d}=m,c=a+n;e.id=1,e.cord([[o,l,t],[o,(l+c)/2,t],[o,c+.004,t]],.0011,j,5),e.id=2,e.turned([o,c+.0095,t],[0,-1,0],[[0,4e-4],[.0012,.0034],[.004,.0046],[.0068,.0034],[.008,8e-4]],ae,12),e.id=3,e.cord([[o,c,t],[o,a-.02,t],[o,q.top,t]],8e-4,j,5),e.id=4,e.turned([o,a-.012,t],[0,-1,0],[[0,4e-4],[8e-4,.0024],[.003,.003],[.052,.003],[.0545,.0022],[.0552,4e-4]],ne,10),e.id=5,e.net(10,4,(s,r)=>{let x=s*2-1;e.put([o+x*q.half,q.top-r*q.long,t+.0016*x*x],s,r,ce)});let f=[];for(let s=0;s<=20;s++){let r=.045+(d-.045)*s/20;f.push([n-U(r)*n,te(r)*n])}let[v,h]=f[20];f.push([v+.0016,h+4e-4],[v+.0021,h-.001],[v+.001,h-.0022]),e.id=6,e.turned([o,c,t],[0,-1,0],f,re,36);let p=e.mesh("The wind chime","wind-chime",i,N+le,"chimeAt"),k=p.material,A=k.onBeforeCompile;return Object.assign(k,{transparent:!0}),p.renderOrder=2,k.onBeforeCompile=s=>{A(s),s.uniforms.uAir=B,s.uniforms.uBreath=F,s.uniforms.uHang=W,s.vertexShader=se+s.vertexShader.replace(`#include <begin_vertex>
`,`#include <begin_vertex>
 transformed = chimeSwung(transformed, made.y, made.z) + uHang; vHandEye -= uHang;
`),s.fragmentShader=s.fragmentShader.replace("vHand);",`vHand);
 diffuseColor.a *= chimeSeen;`)},R(p),p.geometry.computeBoundingSphere(),p.geometry.boundingSphere.radius+=.45,p}var u=i=>{let e=String(+i.toFixed(4));return e.includes(".")?e:e+"."},se=`
uniform float uAir, uBreath; uniform vec3 uHang;
vec3 chimeSwung(vec3 p, float down, float kind) {
  float gust = .50 + .50 * sin(uAir * .43 + 1.) * sin(uAir * .29);
  if (kind > .5 && kind < 1.5) {
    float turn = 1.05 * sin(uAir * .83) + .55 * sin(uAir * 1.91 + .7) * gust + 1.35 * uBreath * sin(uAir * 1.37), s = p.x - ${u(m.x)}, q = p.z - ${u(m.z)}, c = cos(turn), e = sin(turn);
    p.x = ${u(m.x)} + s * c + q * e; p.z = ${u(m.z)} - s * e + q * c;
    p.z += down * down * (.030 * gust + .010 * sin(uAir * 3.1 - down * 4.)); p.x += down * down * .018 * sin(uAir * 1.3 - down * 2.);
  }
  float h = max(0., ${u(m.rod)} - p.y), a = .040 * sin(uAir * 1.55) * (.4 + .6 * gust) + .034 * uBreath * sin(uAir * 2.45), b = .022 + .034 * gust * (.7 + .3 * sin(uAir * 1.21 + .4)); b += .052 * uBreath * (.75 + .25 * sin(uAir * 1.9));
  return p + h * vec3(a, .5 * (a * a + b * b), b);
}
`,le=`
float chimeSeen = 1.;
const vec3 BELL = vec3(${u(m.x)}, ${u(m.y)}, ${u(m.z)});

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

  vec3 q = (p - BELL) / ${u(m.r)}; vec3 far = q - 2. * dot(q, look) * look; vec4 near_ = bellPaint(normalize(q)), back = bellPaint(normalize(far)); if (far.y < ${u(U(m.open))}) back.a = 0.;
  float lit = .56 + .30 * smoothstep(-.9, .8, q.y), fres = pow(1. - face, 3.2);
  float over = eye.z > p.z ? 1. : .6; vec3 c = near_.rgb * lit * day; float a = near_.a; vec3 behind = back.rgb * (lit + .22) * day; back.a *= .80; float whole = a + back.a * (1. - a); c = (c * a + behind * back.a * (1. - a)) / max(whole, .001);
  vec3 sky = mix(vec3(.62, .80, .92), vec3(1.05, .98, .88), smoothstep(-.3, .9, q.y)); float rim = .07 + .78 * fres; c = mix(c, sky, rim * (1. - .45 * whole) ); whole = whole + rim * (1. - whole);

  vec3 r = reflect(look, n); vec2 w = vec2(dot(q, normalize(vec3(-.62, .52, .58))), 0.); float pane = smoothstep(.930, .945, w.x) * (1. - .75 * smoothstep(.020, .010, abs(q.y - .52 - .18 * q.x))); float lamp = smoothstep(.986, .991, dot(q, normalize(vec3(.60, .28, .74)))), low = smoothstep(.02, .0, abs(q.y + .60)) * smoothstep(.2, .9, q.x) * .5;
  float shine = clamp(.85 * pane + .9 * lamp + low, 0., 1.) * over; c = mix(c, vec3(1.16, 1.14, 1.06), shine); whole = whole + shine * (1. - whole); chimeSeen = clamp(whole, 0., 1.); return c;
}
`;export{D as a,de as b,ie as c,we as d};
