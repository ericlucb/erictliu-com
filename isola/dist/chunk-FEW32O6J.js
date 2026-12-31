import{a as i,b as O,d as te}from"./chunk-MBUEAWD5.js";import{F as Z,G as j,H as ee,L as M,M as oe,p as X}from"./chunk-XIMKWRPA.js";import{a as S,f as l}from"./chunk-EKPHVTLO.js";import{c as Q,i as T}from"./chunk-JGX6IF5S.js";import{Wa as J,ka as V,sa as Y}from"./chunk-JSTL4IB7.js";var v=(i.cheeks[0]+i.cheeks[1])/2,W=(i.cheeks[1]-i.cheeks[0])/2,q=i.pitch,ne=.1,L=[i.cheeks[0]+ne,i.cheeks[1]-ne],R=r=>i.eave+q*(W-Math.abs(r-v)),P=(r,e=l.sheet)=>(e-l.up[1]*Math.abs(r-l.ridge))/l.up[0],N=(r,e=l.sheet)=>l.ridge-(e-l.up[0]*R(r))/l.up[1],x=(r,e,o,c)=>[r,e,o,c],he=[x(-1,0,0,-L[0]),x(1,0,0,L[1]),x(q,1,0,i.eave+q*W+q*v),x(-q,1,0,i.eave+q*W-q*v),x(0,0,-1,-(S.back-.08)),x(0,-l.up[0],l.up[1],-(l.foot-.035)+l.up[1]*l.ridge)],Se=[x(-1,0,0,-L[0]),x(1,0,0,L[1]),x(0,-1,0,-3.97),x(0,0,-1,-(i.face-.03)),x(0,0,1,S.back+.03)],I={z:N(v,l.foot)-.045,deep:.09,high:.12};function Me(r,e=he){if(!O)return 0;r.updateMatrixWorld();let o=r.matrixWorld,c=new V().setFromMatrix4(o).transpose(),t=[o.elements[12],o.elements[13],o.elements[14]],s=e.map(([b,u,z,A])=>{let g=[b,u,z];return[...[0,1,2].map(d=>c.elements[d]*b+c.elements[d+3]*u+c.elements[d+6]*z),A-(g[0]*t[0]+g[1]*t[1]+g[2]*t[2])]});return te(r.geometry,[s])}var re=0,ue=1,ve=2,Oe=Q(function*(e){if(!O)return new J;let o=T(),[c,t]=L,s=S.back,b=(n,m,y,w)=>o.put(n,m,y,w);yield;for(let n of[c,t]){let m=N(n),y=R(n);o.net(1,6,(w,f)=>{let h=s+(m-s)*w,B=P(h)-.02;b([n,f?y+.01:B,h],h,f?y:B,re)})}let[u,z]=i.x,A=i.head,g=P(s)-.03;for(let[n,m,y]of[[c,u,g],[z,t,g],[u,z,A]])o.net(1,4,(w,f)=>{let h=n+(m-n)*w;b([h,f?R(h)+.01:y,s-.002],h,f,re)});yield;for(let n of[-1,1]){let m=n<0?c:t;o.net(8,6,(y,w)=>{let f=m+(v-m)*y,h=s-.01+(N(f)+.03-s+.01)*w;b([f,R(f),h],Math.abs(f-v),h,ue)})}let E=(n,m,y=ve)=>{let[w,f,h]=n,[B,ae,me]=m;for(let[K,le]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]])o.net(1,1,(pe,de)=>{let _=[0,0,0],C=[pe*2-1,de*2-1],U=[0,1,2].filter(fe=>fe!==K);_[K]=le,_[U[0]]=C[0],_[U[1]]=C[1],b([w+_[0]*B,f+_[1]*ae,h+_[2]*me],C[0],C[1],y)})},d=N(v),H=N(c);E([v,R(v)-.045,(s+d)/2],[.03,.045,(d-s)/2]);for(let[n,m]of[[c,1],[t,-1]])E([n+m*.035,R(n)-.045*q-.035,(s+H)/2],[.035,.035,(H-s)/2]);let $=I.z,a=P($,l.foot)-I.high/2+.01;return E([v,a,$],[(t-c)/2,I.high/2,I.deep/2]),yield,yield*o.making("The dormer from inside","dormer-room",e,xe,"dormerAt")}),D=r=>{let e=String(+r.toFixed(4));return e.includes(".")?e:e+"."},xe=`
float drHash(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453); }
float drNoise(vec2 q){ vec2 i=floor(q), g=fract(q); g=g*g*(3.-2.*g); return mix(mix(drHash(i),drHash(i+vec2(1.,0.)),g.x),mix(drHash(i+vec2(0.,1.)),drHash(i+1.),g.x),g.y); }
vec3 dormerAt(vec3 p, vec3 eye, vec3 n, vec4 m){
  vec3 look=normalize(p-eye); if(dot(n,look)>0.) n=-n; float kind=floor(m.z+.001);

  vec3 win=vec3(${D(v)},${D((i.sill+i.head)/2)},${D(S.back-.05)}), d=win-p; float r=length(d), toward=clamp(dot(n,d/r)*.6+.4,0.,1.), back=clamp((p.z-(${D(S.back)}))/1.8,0.,1.);
  float light=(.74+.48*toward*exp(-r*.55))*(1.-.22*back)+.12*clamp(-n.y,0.,1.);
  vec3 c;
  if(kind<.5){ float w=drNoise(p.zy*vec2(7.,5.))*.6+drNoise(p.zy*31.)*.4; c=vec3(.800,.640,.430)*(.95+.07*w); }
  else if(kind<1.5){ float u=m.x, run=m.y, board=floor(u/.115), seam=smoothstep(.0035,.0,abs(fract(u/.115)-.5)*.115-.0545+.0035), grain=drNoise(vec2(run*18.,u*90.+board*7.))*.6+drNoise(vec2(run*3.,board*5.3))*.4;
    c=vec3(.600,.300,.110)*(.86+.22*grain)*(.90+.12*drHash(vec2(board,3.)))*(1.-.35*seam); }
  else { float grain=drNoise(p.zx*vec2(14.,60.)); c=vec3(.360,.165,.060)*(.88+.20*grain); }
  return c*light; }
`;var{sin:ge,cos:se}=Math,ce=0,ye=1,ke=2,be=3,we=4,p={x:-1.26,y:3.77,z:O?i.face-.1:-7.98,r:.036,rod:4.4,open:2.42},F={top:p.y-.072,long:.09,half:.0125},G={value:new Y},ie=[.77,.6];function ze(r){let{eye:[e,o,c]}=oe(r),t=(c-p.z)/(c-M.z[0]);return G.value.set(e+(M.x[0]+(M.x[1]-M.x[0])*ie[0]-e)*t-p.x,o+(M.y[1]-o)*ie[1]*t-p.y,0)}function Fe(r){globalThis.innerHeight&&ze(innerWidth/innerHeight);let e=T(),{x:o,y:c,z:t,r:s,open:b}=p,u=c+s,z=O?R(o+G.value.x)-.015-G.value.y:p.rod;e.id=1,e.cord([[o,z,t],[o,(z+u)/2,t],[o,u+.004,t]],.0011,ce,5),e.id=2,e.turned([o,u+.0095,t],[0,-1,0],[[0,4e-4],[.0012,.0034],[.004,.0046],[.0068,.0034],[.008,8e-4]],be,12),e.id=3,e.cord([[o,u,t],[o,c-.02,t],[o,F.top,t]],8e-4,ce,5),e.id=4,e.turned([o,c-.012,t],[0,-1,0],[[0,4e-4],[8e-4,.0024],[.003,.003],[.052,.003],[.0545,.0022],[.0552,4e-4]],ke,10),e.id=5,e.net(10,4,(a,n)=>{let m=a*2-1;e.put([o+m*F.half,F.top-n*F.long,t+.0016*m*m],a,n,ye)});let A=[];for(let a=0;a<=20;a++){let n=.045+(b-.045)*a/20;A.push([s-se(n)*s,ge(n)*s])}let[g,E]=A[20];A.push([g+.0016,E+4e-4],[g+.0021,E-.001],[g+.001,E-.0022]),e.id=6,e.turned([o,u,t],[0,-1,0],A,we,36);let d=e.mesh("The wind chime","wind-chime",r,X+Ee,"chimeAt"),H=d.material,$=H.onBeforeCompile;return Object.assign(H,{transparent:!0}),d.renderOrder=2,H.onBeforeCompile=a=>{$(a),a.uniforms.uAir=Z,a.uniforms.uBreath=j,a.uniforms.uHang=G,a.vertexShader=Ae+a.vertexShader.replace(`#include <begin_vertex>
`,`#include <begin_vertex>
 transformed = chimeSwung(transformed, made.y, made.z) + uHang; vHandEye -= uHang;
`),a.fragmentShader=a.fragmentShader.replace("vHand);",`vHand);
 diffuseColor.a *= chimeSeen;`)},ee(d),d.geometry.computeBoundingSphere(),d.geometry.boundingSphere.radius+=.45,d}var k=r=>{let e=String(+r.toFixed(4));return e.includes(".")?e:e+"."},Ae=`
uniform float uAir, uBreath; uniform vec3 uHang;
vec3 chimeSwung(vec3 p, float down, float kind) {
  float gust = .50 + .50 * sin(uAir * .43 + 1.) * sin(uAir * .29);
  if (kind > .5 && kind < 1.5) {
    float turn = 1.05 * sin(uAir * .83) + .55 * sin(uAir * 1.91 + .7) * gust + 1.35 * uBreath * sin(uAir * 1.37), s = p.x - ${k(p.x)}, q = p.z - ${k(p.z)}, c = cos(turn), e = sin(turn);
    p.x = ${k(p.x)} + s * c + q * e; p.z = ${k(p.z)} - s * e + q * c;
    p.z += down * down * (.030 * gust + .010 * sin(uAir * 3.1 - down * 4.)); p.x += down * down * .018 * sin(uAir * 1.3 - down * 2.);
  }
  float h = max(0., ${k(p.rod)} - p.y), a = .040 * sin(uAir * 1.55) * (.4 + .6 * gust) + .034 * uBreath * sin(uAir * 2.45), b = .022 + .034 * gust * (.7 + .3 * sin(uAir * 1.21 + .4)); b += .052 * uBreath * (.75 + .25 * sin(uAir * 1.9));
  return p + h * vec3(a, .5 * (a * a + b * b), b);
}
`,Ee=`
float chimeSeen = 1.;
const vec3 BELL = vec3(${k(p.x)}, ${k(p.y)}, ${k(p.z)});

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

  vec3 q = (p - BELL) / ${k(p.r)}; vec3 far = q - 2. * dot(q, look) * look; vec4 near_ = bellPaint(normalize(q)), back = bellPaint(normalize(far)); if (far.y < ${k(se(p.open))}) back.a = 0.;
  float lit = .56 + .30 * smoothstep(-.9, .8, q.y), fres = pow(1. - face, 3.2);
  float over = eye.z > p.z ? 1. : .6; vec3 c = near_.rgb * lit * day; float a = near_.a; vec3 behind = back.rgb * (lit + .22) * day; back.a *= .80; float whole = a + back.a * (1. - a); c = (c * a + behind * back.a * (1. - a)) / max(whole, .001);
  vec3 sky = mix(vec3(.62, .80, .92), vec3(1.05, .98, .88), smoothstep(-.3, .9, q.y)); float rim = .07 + .78 * fres; c = mix(c, sky, rim * (1. - .45 * whole) ); whole = whole + rim * (1. - whole);

  vec3 r = reflect(look, n); vec2 w = vec2(dot(q, normalize(vec3(-.62, .52, .58))), 0.); float pane = smoothstep(.930, .945, w.x) * (1. - .75 * smoothstep(.020, .010, abs(q.y - .52 - .18 * q.x))); float lamp = smoothstep(.986, .991, dot(q, normalize(vec3(.60, .28, .74)))), low = smoothstep(.02, .0, abs(q.y + .60)) * smoothstep(.2, .9, q.x) * .5;
  float shine = clamp(.85 * pane + .9 * lamp + low, 0., 1.) * over; c = mix(c, vec3(1.16, 1.14, 1.06), shine); whole = whole + shine * (1. - whole); chimeSeen = clamp(whole, 0., 1.); return c;
}
`;export{L as a,Se as b,Me as c,Oe as d,ze as e,Fe as f};
