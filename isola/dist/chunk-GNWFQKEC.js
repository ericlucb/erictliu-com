import{K as ne,L as re,M as ce,Q as O,R as se,p as te}from"./chunk-XY67QCLS.js";import{a as s,b as z,e as ee,h as S,m as l}from"./chunk-6RH3W3SI.js";import{c as oe,i as B}from"./chunk-JGX6IF5S.js";import{Wa as j,ka as X,sa as Z}from"./chunk-JSTL4IB7.js";var R=(s.cheeks[0]+s.cheeks[1])/2,W=(s.cheeks[1]-s.cheeks[0])/2,A=s.pitch,ae=.1,L=[s.cheeks[0]+ae,s.cheeks[1]-ae],$=.035,E=n=>s.eave-$+A*(W-Math.abs(n-R)),K=(n,e=l.sheet)=>(e-l.up[1]*Math.abs(n-l.ridge))/l.up[0],G=(n,e=l.sheet)=>l.ridge-(e-l.up[0]*E(n))/l.up[1],x=(n,e,o,r)=>[n,e,o,r],ke=[x(-1,0,0,-L[0]),x(1,0,0,L[1]),x(A,1,0,s.eave-$+A*W+A*R),x(-A,1,0,s.eave-$+A*W-A*R),x(0,0,-1,-(S.back-.08)),x(0,-l.up[0],l.up[1],-(l.foot-.035)+l.up[1]*l.ridge)],Ce=[x(-1,0,0,-L[0]),x(1,0,0,L[1]),x(0,-1,0,-3.97),x(0,0,-1,-(s.face-.03)),x(0,0,1,S.back+.03)],I={z:G(R,l.foot)-.045,deep:.09,high:.12};function Te(n,e=ke){if(!z)return 0;n.updateMatrixWorld();let o=n.matrixWorld,r=new X().setFromMatrix4(o).transpose(),c=[o.elements[12],o.elements[13],o.elements[14]],m=e.map(([y,v,b,w])=>{let g=[y,v,b];return[...[0,1,2].map(d=>r.elements[d]*y+r.elements[d+3]*v+r.elements[d+6]*b),w-(g[0]*c[0]+g[1]*c[1]+g[2]*c[2])]});return ee(n.geometry,[m])}var U=0,be=2,Be=oe(function*(e){if(!z)return new j;let o=B(),[r,c]=L,m=S.back,y=(t,a,p,k)=>o.put(t,a,p,k);yield;for(let t of[r,c]){let a=G(t),p=E(t);o.net(1,6,(k,h)=>{let f=m+(a-m)*k,C=K(f)-.02;y([t,h?p+$+.02:C,f],f,h?p:C,U)})}let[v,b]=s.x,w=s.head,g=K(m)-.03;for(let[t,a,p]of[[r,v,g],[b,c,g],[v,b,w]])o.net(1,4,(k,h)=>{let f=t+(a-t)*k;y([f,h?E(f)+$+.02:p,m-.002],f,h,U)});yield;for(let t of[-1,1]){let a=t<0?r:c;o.net(8,6,(p,k)=>{let h=a+(R-a)*p,f=m-.01+(G(h)+.03-m+.01)*k;y([h,E(h),f],Math.abs(h-R),f,U)})}let H=(t,a,p=be)=>{let[k,h,f]=t,[C,fe,ue]=a;for(let[J,ve]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]])o.net(1,1,(xe,ge)=>{let M=[0,0,0],T=[xe*2-1,ge*2-1],Q=[0,1,2].filter(ye=>ye!==J);M[J]=ve,M[Q[0]]=T[0],M[Q[1]]=T[1],y([k+M[0]*C,h+M[1]*fe,f+M[2]*ue],T[0],T[1],p)})},d=G(r);for(let[t,a]of[[r,1],[c,-1]])H([t+a*.035,E(t)-.045*A-.035,(m+d)/2],[.035,.035,(d-m)/2]);let _=I.z,P=K(_,l.foot)-I.high/2+.01;return H([R,P,_],[(c-r)/2,I.high/2,I.deep/2]),yield,yield*o.making("The dormer from inside","dormer-room",e,we,"dormerAt")}),D=n=>{let e=String(+n.toFixed(4));return e.includes(".")?e:e+"."},we=`
float drHash(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453); }
float drNoise(vec2 q){ vec2 i=floor(q), g=fract(q); g=g*g*(3.-2.*g); return mix(mix(drHash(i),drHash(i+vec2(1.,0.)),g.x),mix(drHash(i+vec2(0.,1.)),drHash(i+1.),g.x),g.y); }
vec3 dormerAt(vec3 p, vec3 eye, vec3 n, vec4 m){
  vec3 look=normalize(p-eye); if(dot(n,look)>0.) n=-n; float kind=floor(m.z+.001);

  vec3 win=vec3(${D(R)},${D((s.sill+s.head)/2)},${D(S.back-.05)}), d=win-p; float r=length(d), toward=clamp(dot(n,d/r)*.6+.4,0.,1.), back=clamp((p.z-(${D(S.back)}))/1.8,0.,1.);
  float light=(.74+.48*toward*exp(-r*.55))*(1.-.22*back)+.12*clamp(-n.y,0.,1.);
  vec3 c;
  if(kind<.5){ float w=drNoise(p.zy*vec2(7.,5.))*.6+drNoise(p.zy*31.)*.4; c=vec3(.800,.640,.430)*(.95+.07*w); }
  else if(kind<1.5){ float u=m.x, run=m.y, board=floor(u/.115), seam=smoothstep(.0035,.0,abs(fract(u/.115)-.5)*.115-.0545+.0035), grain=drNoise(vec2(run*18.,u*90.+board*7.))*.6+drNoise(vec2(run*3.,board*5.3))*.4;
    c=vec3(.600,.300,.110)*(.86+.22*grain)*(.90+.12*drHash(vec2(board,3.)))*(1.-.35*seam); }
  else { float grain=drNoise(p.zx*vec2(14.,60.)); c=vec3(.360,.165,.060)*(.88+.20*grain); }
  return c*light; }
`;var{sin:ze,cos:pe}=Math,ie=0,Ae=1,Ee=2,Re=3,qe=4,i={x:-1.26,y:3.77,z:z?s.face-.1:-7.98,r:.036,rod:4.4,open:2.42},q={top:i.y-.072,long:.09,half:.0125},F={value:new Z},me=[.77,.6];function He(n){let{eye:[e,o,r]}=se(n),c=(r-i.z)/(r-O.z[0]),m=O.y[1]-(z?s.head-4.08:0);return F.value.set(e+(O.x[0]+(O.x[1]-O.x[0])*me[0]-e)*c-i.x,o+(m-o)*me[1]*c-i.y,0)}function Ye(n){globalThis.innerHeight&&He(innerWidth/innerHeight);let e=B(),{x:o,y:r,z:c,r:m,open:y}=i,v=r+m,b=z?E(o+F.value.x)-.015-F.value.y:i.rod;e.id=1,e.cord([[o,b,c],[o,(b+v)/2,c],[o,v+.004,c]],.0011,ie,5),e.id=2,e.turned([o,v+.0095,c],[0,-1,0],[[0,4e-4],[.0012,.0034],[.004,.0046],[.0068,.0034],[.008,8e-4]],Re,12),e.id=3,e.cord([[o,v,c],[o,r-.02,c],[o,q.top,c]],8e-4,ie,5),e.id=4,e.turned([o,r-.012,c],[0,-1,0],[[0,4e-4],[8e-4,.0024],[.003,.003],[.052,.003],[.0545,.0022],[.0552,4e-4]],Ee,10),e.id=5,e.net(10,4,(t,a)=>{let p=t*2-1;e.put([o+p*q.half,q.top-a*q.long,c+.0016*p*p],t,a,Ae)});let w=[];for(let t=0;t<=20;t++){let a=.045+(y-.045)*t/20;w.push([m-pe(a)*m,ze(a)*m])}let[g,H]=w[20];w.push([g+.0016,H+4e-4],[g+.0021,H-.001],[g+.001,H-.0022]),e.id=6,e.turned([o,v,c],[0,-1,0],w,qe,36);let d=e.mesh("The wind chime","wind-chime",n,te+_e,"chimeAt"),_=d.material,P=_.onBeforeCompile;return Object.assign(_,{transparent:!0}),d.renderOrder=2,_.onBeforeCompile=t=>{P(t),t.uniforms.uAir=ne,t.uniforms.uBreath=re,t.uniforms.uHang=F,t.vertexShader=Ne+t.vertexShader.replace(`#include <begin_vertex>
`,`#include <begin_vertex>
 transformed = chimeSwung(transformed, made.y, made.z) + uHang; vHandEye -= uHang;
`),t.fragmentShader=t.fragmentShader.replace("vHand);",`vHand);
 diffuseColor.a *= chimeSeen;`)},ce(d),d.geometry.computeBoundingSphere(),d.geometry.boundingSphere.radius+=.45,d}var u=n=>{let e=String(+n.toFixed(4));return e.includes(".")?e:e+"."},de=z?E(i.x)-.015:i.rod,le=(i.rod-q.top+q.long)/(de-q.top+q.long),Ne=`
uniform float uAir, uBreath; uniform vec3 uHang;
vec3 chimeSwung(vec3 p, float down, float kind) {
  float gust = .50 + .50 * sin(uAir * .43 + 1.) * sin(uAir * .29);
  if (kind > .5 && kind < 1.5) {
    float turn = 1.05 * sin(uAir * .83) + .55 * sin(uAir * 1.91 + .7) * gust + 1.35 * uBreath * sin(uAir * 1.37), s = p.x - ${u(i.x)}, q = p.z - ${u(i.z)}, c = cos(turn), e = sin(turn);
    p.x = ${u(i.x)} + s * c + q * e; p.z = ${u(i.z)} - s * e + q * c;
    p.z += down * down * (.030 * gust + .010 * sin(uAir * 3.1 - down * 4.)); p.x += down * down * .018 * sin(uAir * 1.3 - down * 2.);
  }
  float h = max(0., ${u(de)} - p.y), a = .040 * sin(uAir * 1.55) * (.4 + .6 * gust) + .034 * uBreath * sin(uAir * 2.45), b = .022 + .034 * gust * (.7 + .3 * sin(uAir * 1.21 + .4)); b += .052 * uBreath * (.75 + .25 * sin(uAir * 1.9)); a *= ${u(le)}; b *= ${u(le)};
  return p + h * vec3(a, .5 * (a * a + b * b), b);
}
`,_e=`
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

  vec3 q = (p - BELL) / ${u(i.r)}; vec3 far = q - 2. * dot(q, look) * look; vec4 near_ = bellPaint(normalize(q)), back = bellPaint(normalize(far)); if (far.y < ${u(pe(i.open))}) back.a = 0.;
  float lit = .56 + .30 * smoothstep(-.9, .8, q.y), fres = pow(1. - face, 3.2);
  float over = eye.z > p.z ? 1. : .6; vec3 c = near_.rgb * lit * day; float a = near_.a; vec3 behind = back.rgb * (lit + .22) * day; back.a *= .80; float whole = a + back.a * (1. - a); c = (c * a + behind * back.a * (1. - a)) / max(whole, .001);
  vec3 sky = mix(vec3(.62, .80, .92), vec3(1.05, .98, .88), smoothstep(-.3, .9, q.y)); float rim = .07 + .78 * fres; c = mix(c, sky, rim * (1. - .45 * whole) ); whole = whole + rim * (1. - whole);

  vec3 r = reflect(look, n); vec2 w = vec2(dot(q, normalize(vec3(-.62, .52, .58))), 0.); float pane = smoothstep(.930, .945, w.x) * (1. - .75 * smoothstep(.020, .010, abs(q.y - .52 - .18 * q.x))); float lamp = smoothstep(.986, .991, dot(q, normalize(vec3(.60, .28, .74)))), low = smoothstep(.02, .0, abs(q.y + .60)) * smoothstep(.2, .9, q.x) * .5;
  float shine = clamp(.85 * pane + .9 * lamp + low, 0., 1.) * over; c = mix(c, vec3(1.16, 1.14, 1.06), shine); whole = whole + shine * (1. - whole); chimeSeen = clamp(whole, 0., 1.); return c;
}
`;var Y=(n,e,o)=>{let r=Math.min(1,Math.max(0,(o-n)/(e-n)));return r*r*(3-2*r)},N={z:-5.62,x:[-4.64,-1.86],floor:2.3,clothes:-2.36},V={clothes:.4,rope:.24},he=[.1,1.15],Me=2;function Je(n,e,o){if(!(o>N.floor))return 0;let r=1-Y(he[0],e>N.z?Me:he[1],Math.abs(e-N.z)),c=1-Y(N.x[1],N.x[1]+.5,n);return r*c*(V.rope+(V.clothes-V.rope)*(1-Y(N.clothes,N.clothes+.3,n)))}export{L as a,Ce as b,Te as c,Be as d,He as e,Ye as f,Je as g};
