import{F as j,G as ee,H as oe,L as M,M as te,p as Z}from"./chunk-PB7V4VZL.js";import{a,b as R,e as Q,g as O,l as p}from"./chunk-LEGIMB3M.js";import{c as X,i as D}from"./chunk-JGX6IF5S.js";import{Wa as J,ka as Y,sa as V}from"./chunk-JSTL4IB7.js";var x=(a.cheeks[0]+a.cheeks[1])/2,K=(a.cheeks[1]-a.cheeks[0])/2,H=a.pitch,ne=.1,$=[a.cheeks[0]+ne,a.cheeks[1]-ne],ve=.035,z=r=>a.eave-ve+H*(K-Math.abs(r-x)),P=(r,e=p.sheet)=>(e-p.up[1]*Math.abs(r-p.ridge))/p.up[0],L=(r,e=p.sheet)=>p.ridge-(e-p.up[0]*z(r))/p.up[1],g=(r,e,o,c)=>[r,e,o,c],xe=[g(-1,0,0,-$[0]),g(1,0,0,$[1]),g(H,1,0,a.eave+H*K+H*x),g(-H,1,0,a.eave+H*K-H*x),g(0,0,-1,-(O.back-.08)),g(0,-p.up[0],p.up[1],-(p.foot-.035)+p.up[1]*p.ridge)],Me=[g(-1,0,0,-$[0]),g(1,0,0,$[1]),g(0,-1,0,-3.97),g(0,0,-1,-(a.face-.03)),g(0,0,1,O.back+.03)],I={z:L(x,p.foot)-.045,deep:.09,high:.12};function Le(r,e=xe){if(!R)return 0;r.updateMatrixWorld();let o=r.matrixWorld,c=new Y().setFromMatrix4(o).transpose(),t=[o.elements[12],o.elements[13],o.elements[14]],s=e.map(([b,v,A,E])=>{let y=[b,v,A];return[...[0,1,2].map(d=>c.elements[d]*b+c.elements[d+3]*v+c.elements[d+6]*A),E-(y[0]*t[0]+y[1]*t[1]+y[2]*t[2])]});return Q(r.geometry,[s])}var re=0,ge=1,ye=2,$e=X(function*(e){if(!R)return new J;let o=D(),[c,t]=$,s=O.back,b=(n,l,k,w)=>o.put(n,l,k,w);yield;for(let n of[c,t]){let l=L(n),k=z(n);o.net(1,6,(w,f)=>{let h=s+(l-s)*w,C=P(h)-.02;b([n,f?k+.01:C,h],h,f?k:C,re)})}let[v,A]=a.x,E=a.head,y=P(s)-.03;for(let[n,l,k]of[[c,v,y],[A,t,y],[v,A,E]])o.net(1,4,(w,f)=>{let h=n+(l-n)*w;b([h,f?z(h)+.01:k,s-.002],h,f,re)});yield;for(let n of[-1,1]){let l=n<0?c:t;o.net(8,6,(k,w)=>{let f=l+(x-l)*k,h=s-.01+(L(f)+.03-s+.01)*w;b([f,z(f),h],Math.abs(f-x),h,ge)})}let q=(n,l,k=ye)=>{let[w,f,h]=n,[C,le,pe]=l;for(let[W,de]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]])o.net(1,1,(fe,he)=>{let N=[0,0,0],T=[fe*2-1,he*2-1],U=[0,1,2].filter(ue=>ue!==W);N[W]=de,N[U[0]]=T[0],N[U[1]]=T[1],b([w+N[0]*C,f+N[1]*le,h+N[2]*pe],T[0],T[1],k)})},d=L(x),S=L(c);q([x,z(x)-.045,(s+d)/2],[.03,.045,(d-s)/2]);for(let[n,l]of[[c,1],[t,-1]])q([n+l*.035,z(n)-.045*H-.035,(s+S)/2],[.035,.035,(S-s)/2]);let B=I.z,m=P(B,p.foot)-I.high/2+.01;return q([x,m,B],[(t-c)/2,I.high/2,I.deep/2]),yield,yield*o.making("The dormer from inside","dormer-room",e,ke,"dormerAt")}),F=r=>{let e=String(+r.toFixed(4));return e.includes(".")?e:e+"."},ke=`
float drHash(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453); }
float drNoise(vec2 q){ vec2 i=floor(q), g=fract(q); g=g*g*(3.-2.*g); return mix(mix(drHash(i),drHash(i+vec2(1.,0.)),g.x),mix(drHash(i+vec2(0.,1.)),drHash(i+1.),g.x),g.y); }
vec3 dormerAt(vec3 p, vec3 eye, vec3 n, vec4 m){
  vec3 look=normalize(p-eye); if(dot(n,look)>0.) n=-n; float kind=floor(m.z+.001);

  vec3 win=vec3(${F(x)},${F((a.sill+a.head)/2)},${F(O.back-.05)}), d=win-p; float r=length(d), toward=clamp(dot(n,d/r)*.6+.4,0.,1.), back=clamp((p.z-(${F(O.back)}))/1.8,0.,1.);
  float light=(.74+.48*toward*exp(-r*.55))*(1.-.22*back)+.12*clamp(-n.y,0.,1.);
  vec3 c;
  if(kind<.5){ float w=drNoise(p.zy*vec2(7.,5.))*.6+drNoise(p.zy*31.)*.4; c=vec3(.800,.640,.430)*(.95+.07*w); }
  else if(kind<1.5){ float u=m.x, run=m.y, board=floor(u/.115), seam=smoothstep(.0035,.0,abs(fract(u/.115)-.5)*.115-.0545+.0035), grain=drNoise(vec2(run*18.,u*90.+board*7.))*.6+drNoise(vec2(run*3.,board*5.3))*.4;
    c=vec3(.600,.300,.110)*(.86+.22*grain)*(.90+.12*drHash(vec2(board,3.)))*(1.-.35*seam); }
  else { float grain=drNoise(p.zx*vec2(14.,60.)); c=vec3(.360,.165,.060)*(.88+.20*grain); }
  return c*light; }
`;var{sin:be,cos:ie}=Math,ce=0,we=1,ze=2,Ae=3,Ee=4,i={x:-1.26,y:3.77,z:R?a.face-.1:-7.98,r:.036,rod:4.4,open:2.42},_={top:i.y-.072,long:.09,half:.0125},G={value:new V},se=[.77,.6];function qe(r){let{eye:[e,o,c]}=te(r),t=(c-i.z)/(c-M.z[0]),s=M.y[1]-(R?a.head-4.08:0);return G.value.set(e+(M.x[0]+(M.x[1]-M.x[0])*se[0]-e)*t-i.x,o+(s-o)*se[1]*t-i.y,0)}function Ke(r){globalThis.innerHeight&&qe(innerWidth/innerHeight);let e=D(),{x:o,y:c,z:t,r:s,open:b}=i,v=c+s,A=R?z(o+G.value.x)-.015-G.value.y:i.rod;e.id=1,e.cord([[o,A,t],[o,(A+v)/2,t],[o,v+.004,t]],.0011,ce,5),e.id=2,e.turned([o,v+.0095,t],[0,-1,0],[[0,4e-4],[.0012,.0034],[.004,.0046],[.0068,.0034],[.008,8e-4]],Ae,12),e.id=3,e.cord([[o,v,t],[o,c-.02,t],[o,_.top,t]],8e-4,ce,5),e.id=4,e.turned([o,c-.012,t],[0,-1,0],[[0,4e-4],[8e-4,.0024],[.003,.003],[.052,.003],[.0545,.0022],[.0552,4e-4]],ze,10),e.id=5,e.net(10,4,(m,n)=>{let l=m*2-1;e.put([o+l*_.half,_.top-n*_.long,t+.0016*l*l],m,n,we)});let E=[];for(let m=0;m<=20;m++){let n=.045+(b-.045)*m/20;E.push([s-ie(n)*s,be(n)*s])}let[y,q]=E[20];E.push([y+.0016,q+4e-4],[y+.0021,q-.001],[y+.001,q-.0022]),e.id=6,e.turned([o,v,t],[0,-1,0],E,Ee,36);let d=e.mesh("The wind chime","wind-chime",r,Z+He,"chimeAt"),S=d.material,B=S.onBeforeCompile;return Object.assign(S,{transparent:!0}),d.renderOrder=2,S.onBeforeCompile=m=>{B(m),m.uniforms.uAir=j,m.uniforms.uBreath=ee,m.uniforms.uHang=G,m.vertexShader=Re+m.vertexShader.replace(`#include <begin_vertex>
`,`#include <begin_vertex>
 transformed = chimeSwung(transformed, made.y, made.z) + uHang; vHandEye -= uHang;
`),m.fragmentShader=m.fragmentShader.replace("vHand);",`vHand);
 diffuseColor.a *= chimeSeen;`)},oe(d),d.geometry.computeBoundingSphere(),d.geometry.boundingSphere.radius+=.45,d}var u=r=>{let e=String(+r.toFixed(4));return e.includes(".")?e:e+"."},me=R?z(i.x)-.015:i.rod,ae=(i.rod-_.top+_.long)/(me-_.top+_.long),Re=`
uniform float uAir, uBreath; uniform vec3 uHang;
vec3 chimeSwung(vec3 p, float down, float kind) {
  float gust = .50 + .50 * sin(uAir * .43 + 1.) * sin(uAir * .29);
  if (kind > .5 && kind < 1.5) {
    float turn = 1.05 * sin(uAir * .83) + .55 * sin(uAir * 1.91 + .7) * gust + 1.35 * uBreath * sin(uAir * 1.37), s = p.x - ${u(i.x)}, q = p.z - ${u(i.z)}, c = cos(turn), e = sin(turn);
    p.x = ${u(i.x)} + s * c + q * e; p.z = ${u(i.z)} - s * e + q * c;
    p.z += down * down * (.030 * gust + .010 * sin(uAir * 3.1 - down * 4.)); p.x += down * down * .018 * sin(uAir * 1.3 - down * 2.);
  }
  float h = max(0., ${u(me)} - p.y), a = .040 * sin(uAir * 1.55) * (.4 + .6 * gust) + .034 * uBreath * sin(uAir * 2.45), b = .022 + .034 * gust * (.7 + .3 * sin(uAir * 1.21 + .4)); b += .052 * uBreath * (.75 + .25 * sin(uAir * 1.9)); a *= ${u(ae)}; b *= ${u(ae)};
  return p + h * vec3(a, .5 * (a * a + b * b), b);
}
`,He=`
float chimeSeen = 1.;
const vec3 BELL = vec3(${u(i.x)}, ${u(i.y)}, ${u(i.z)});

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

  vec3 q = (p - BELL) / ${u(i.r)}; vec3 far = q - 2. * dot(q, look) * look; vec4 near_ = bellPaint(normalize(q)), back = bellPaint(normalize(far)); if (far.y < ${u(ie(i.open))}) back.a = 0.;
  float lit = .56 + .30 * smoothstep(-.9, .8, q.y), fres = pow(1. - face, 3.2);
  float over = eye.z > p.z ? 1. : .6; vec3 c = near_.rgb * lit * day; float a = near_.a; vec3 behind = back.rgb * (lit + .22) * day; back.a *= .80; float whole = a + back.a * (1. - a); c = (c * a + behind * back.a * (1. - a)) / max(whole, .001);
  vec3 sky = mix(vec3(.62, .80, .92), vec3(1.05, .98, .88), smoothstep(-.3, .9, q.y)); float rim = .07 + .78 * fres; c = mix(c, sky, rim * (1. - .45 * whole) ); whole = whole + rim * (1. - whole);

  vec3 r = reflect(look, n); vec2 w = vec2(dot(q, normalize(vec3(-.62, .52, .58))), 0.); float pane = smoothstep(.930, .945, w.x) * (1. - .75 * smoothstep(.020, .010, abs(q.y - .52 - .18 * q.x))); float lamp = smoothstep(.986, .991, dot(q, normalize(vec3(.60, .28, .74)))), low = smoothstep(.02, .0, abs(q.y + .60)) * smoothstep(.2, .9, q.x) * .5;
  float shine = clamp(.85 * pane + .9 * lamp + low, 0., 1.) * over; c = mix(c, vec3(1.16, 1.14, 1.06), shine); whole = whole + shine * (1. - whole); chimeSeen = clamp(whole, 0., 1.); return c;
}
`;export{$ as a,Me as b,Le as c,$e as d,qe as e,Ke as f};
