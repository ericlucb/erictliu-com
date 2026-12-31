import{F as ee,G as oe,H as te,L as M,M as ne,p as j}from"./chunk-7VQ5CX22.js";import{a as s,b as z,e as X,h as N,m as l}from"./chunk-6RH3W3SI.js";import{c as Z,i as T}from"./chunk-JGX6IF5S.js";import{Wa as Q,ka as V,sa as J}from"./chunk-JSTL4IB7.js";var q=(s.cheeks[0]+s.cheeks[1])/2,W=(s.cheeks[1]-s.cheeks[0])/2,A=s.pitch,re=.1,O=[s.cheeks[0]+re,s.cheeks[1]-re],L=.035,E=r=>s.eave-L+A*(W-Math.abs(r-q)),P=(r,e=l.sheet)=>(e-l.up[1]*Math.abs(r-l.ridge))/l.up[0],D=(r,e=l.sheet)=>l.ridge-(e-l.up[0]*E(r))/l.up[1],x=(r,e,t,c)=>[r,e,t,c],ve=[x(-1,0,0,-O[0]),x(1,0,0,O[1]),x(A,1,0,s.eave-L+A*W+A*q),x(-A,1,0,s.eave-L+A*W-A*q),x(0,0,-1,-(N.back-.08)),x(0,-l.up[0],l.up[1],-(l.foot-.035)+l.up[1]*l.ridge)],Ne=[x(-1,0,0,-O[0]),x(1,0,0,O[1]),x(0,-1,0,-3.97),x(0,0,-1,-(s.face-.03)),x(0,0,1,N.back+.03)],B={z:D(q,l.foot)-.045,deep:.09,high:.12};function Me(r,e=ve){if(!z)return 0;r.updateMatrixWorld();let t=r.matrixWorld,c=new V().setFromMatrix4(t).transpose(),n=[t.elements[12],t.elements[13],t.elements[14]],m=e.map(([y,v,b,w])=>{let g=[y,v,b];return[...[0,1,2].map(d=>c.elements[d]*y+c.elements[d+3]*v+c.elements[d+6]*b),w-(g[0]*n[0]+g[1]*n[1]+g[2]*n[2])]});return X(r.geometry,[m])}var K=0,xe=2,Oe=Z(function*(e){if(!z)return new Q;let t=T(),[c,n]=O,m=N.back,y=(o,a,p,k)=>t.put(o,a,p,k);yield;for(let o of[c,n]){let a=D(o),p=E(o);t.net(1,6,(k,f)=>{let h=m+(a-m)*k,$=P(h)-.02;y([o,f?p+L+.02:$,h],h,f?p:$,K)})}let[v,b]=s.x,w=s.head,g=P(m)-.03;for(let[o,a,p]of[[c,v,g],[b,n,g],[v,b,w]])t.net(1,4,(k,f)=>{let h=o+(a-o)*k;y([h,f?E(h)+L+.02:p,m-.002],h,f,K)});yield;for(let o of[-1,1]){let a=o<0?c:n;t.net(8,6,(p,k)=>{let f=a+(q-a)*p,h=m-.01+(D(f)+.03-m+.01)*k;y([f,E(f),h],Math.abs(f-q),h,K)})}let H=(o,a,p=xe)=>{let[k,f,h]=o,[$,le,pe]=a;for(let[U,de]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]])t.net(1,1,(fe,he)=>{let S=[0,0,0],C=[fe*2-1,he*2-1],Y=[0,1,2].filter(ue=>ue!==U);S[U]=de,S[Y[0]]=C[0],S[Y[1]]=C[1],y([k+S[0]*$,f+S[1]*le,h+S[2]*pe],C[0],C[1],p)})},d=D(c);for(let[o,a]of[[c,1],[n,-1]])H([o+a*.035,E(o)-.045*A-.035,(m+d)/2],[.035,.035,(d-m)/2]);let _=B.z,G=P(_,l.foot)-B.high/2+.01;return H([q,G,_],[(n-c)/2,B.high/2,B.deep/2]),yield,yield*t.making("The dormer from inside","dormer-room",e,ge,"dormerAt")}),I=r=>{let e=String(+r.toFixed(4));return e.includes(".")?e:e+"."},ge=`
float drHash(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453); }
float drNoise(vec2 q){ vec2 i=floor(q), g=fract(q); g=g*g*(3.-2.*g); return mix(mix(drHash(i),drHash(i+vec2(1.,0.)),g.x),mix(drHash(i+vec2(0.,1.)),drHash(i+1.),g.x),g.y); }
vec3 dormerAt(vec3 p, vec3 eye, vec3 n, vec4 m){
  vec3 look=normalize(p-eye); if(dot(n,look)>0.) n=-n; float kind=floor(m.z+.001);

  vec3 win=vec3(${I(q)},${I((s.sill+s.head)/2)},${I(N.back-.05)}), d=win-p; float r=length(d), toward=clamp(dot(n,d/r)*.6+.4,0.,1.), back=clamp((p.z-(${I(N.back)}))/1.8,0.,1.);
  float light=(.74+.48*toward*exp(-r*.55))*(1.-.22*back)+.12*clamp(-n.y,0.,1.);
  vec3 c;
  if(kind<.5){ float w=drNoise(p.zy*vec2(7.,5.))*.6+drNoise(p.zy*31.)*.4; c=vec3(.800,.640,.430)*(.95+.07*w); }
  else if(kind<1.5){ float u=m.x, run=m.y, board=floor(u/.115), seam=smoothstep(.0035,.0,abs(fract(u/.115)-.5)*.115-.0545+.0035), grain=drNoise(vec2(run*18.,u*90.+board*7.))*.6+drNoise(vec2(run*3.,board*5.3))*.4;
    c=vec3(.600,.300,.110)*(.86+.22*grain)*(.90+.12*drHash(vec2(board,3.)))*(1.-.35*seam); }
  else { float grain=drNoise(p.zx*vec2(14.,60.)); c=vec3(.360,.165,.060)*(.88+.20*grain); }
  return c*light; }
`;var{sin:ye,cos:ie}=Math,ce=0,ke=1,be=2,we=3,ze=4,i={x:-1.26,y:3.77,z:z?s.face-.1:-7.98,r:.036,rod:4.4,open:2.42},R={top:i.y-.072,long:.09,half:.0125},F={value:new J},se=[.77,.6];function Ae(r){let{eye:[e,t,c]}=ne(r),n=(c-i.z)/(c-M.z[0]),m=M.y[1]-(z?s.head-4.08:0);return F.value.set(e+(M.x[0]+(M.x[1]-M.x[0])*se[0]-e)*n-i.x,t+(m-t)*se[1]*n-i.y,0)}function Ge(r){globalThis.innerHeight&&Ae(innerWidth/innerHeight);let e=T(),{x:t,y:c,z:n,r:m,open:y}=i,v=c+m,b=z?E(t+F.value.x)-.015-F.value.y:i.rod;e.id=1,e.cord([[t,b,n],[t,(b+v)/2,n],[t,v+.004,n]],.0011,ce,5),e.id=2,e.turned([t,v+.0095,n],[0,-1,0],[[0,4e-4],[.0012,.0034],[.004,.0046],[.0068,.0034],[.008,8e-4]],we,12),e.id=3,e.cord([[t,v,n],[t,c-.02,n],[t,R.top,n]],8e-4,ce,5),e.id=4,e.turned([t,c-.012,n],[0,-1,0],[[0,4e-4],[8e-4,.0024],[.003,.003],[.052,.003],[.0545,.0022],[.0552,4e-4]],be,10),e.id=5,e.net(10,4,(o,a)=>{let p=o*2-1;e.put([t+p*R.half,R.top-a*R.long,n+.0016*p*p],o,a,ke)});let w=[];for(let o=0;o<=20;o++){let a=.045+(y-.045)*o/20;w.push([m-ie(a)*m,ye(a)*m])}let[g,H]=w[20];w.push([g+.0016,H+4e-4],[g+.0021,H-.001],[g+.001,H-.0022]),e.id=6,e.turned([t,v,n],[0,-1,0],w,ze,36);let d=e.mesh("The wind chime","wind-chime",r,j+qe,"chimeAt"),_=d.material,G=_.onBeforeCompile;return Object.assign(_,{transparent:!0}),d.renderOrder=2,_.onBeforeCompile=o=>{G(o),o.uniforms.uAir=ee,o.uniforms.uBreath=oe,o.uniforms.uHang=F,o.vertexShader=Ee+o.vertexShader.replace(`#include <begin_vertex>
`,`#include <begin_vertex>
 transformed = chimeSwung(transformed, made.y, made.z) + uHang; vHandEye -= uHang;
`),o.fragmentShader=o.fragmentShader.replace("vHand);",`vHand);
 diffuseColor.a *= chimeSeen;`)},te(d),d.geometry.computeBoundingSphere(),d.geometry.boundingSphere.radius+=.45,d}var u=r=>{let e=String(+r.toFixed(4));return e.includes(".")?e:e+"."},me=z?E(i.x)-.015:i.rod,ae=(i.rod-R.top+R.long)/(me-R.top+R.long),Ee=`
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
`,qe=`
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
`;export{O as a,Ne as b,Me as c,Oe as d,Ae as e,Ge as f};
