import{a as F}from"./chunk-ILLF2WU5.js";import{f as b}from"./chunk-JGX6IF5S.js";import{sa as v}from"./chunk-JSTL4IB7.js";var{sin:i,cos:z,PI:_,min:j,max:$,abs:X,exp:E,hypot:Y}=Math,V=_*2,U=(t,o,r)=>t+(o-t)*r,B=(t,o,r)=>{let N=j(1,$(0,(r-t)/(o-t)));return N*N*(3-2*N)},G=t=>t-V*Math.round(t/V),J=0,Q=1,M=2,L=8,g=F.log.len/2,t0=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],A={x:-.21,long:.22,wide:.56},h={x:-.43,a:.98,r:.044,out:.036},o0=(t,o)=>E(-(((t-A.x)/A.long)**4)-(o/A.wide)**4);function O(t,o){o=G(o);let r=$(0,t),N=j(g-t,g+t),q=$(0,-z(o)),d=o0(t,o),c=F.log.r+.01*r+.055*r*r+.026*q*q-.01*B(-.35,-.72,t);for(let[p,m,w]of t0)c+=m*B(.2,.76,t)**1.35*E(-((G(o-p)/w)**2));c+=.011*z(o-.8)*(1-2.1*(t/g)**2),c+=(1-d)*(.0048*i(3*o+1.3+t*2.1)+.0036*i(5*o-t*3.4)+.0042*i(11*o+1.8*i(t*5.1+o)+t*2.3)*(.55+.45*i(t*6.3+o*3)))-.0065*d;let s=Y((t-h.x)*.9,G(o-h.a)*F.log.r)/.1;return c+=.03*E(-s*s),c-.009*B(.022,0,N)}var e0=[[-.35,-1.22,.2,.3,.024],[-.42,-1.92,.07,.2,.015],[-.505,-.86,.05,.2,.014],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function a0(t,o,r){let N=r?38:8,q=r?64:16;t.id=0,t.net(N,q,(d,c)=>{let s=2*c-1,p=g*(r?Math.sign(s)*(1-(1-X(s))**1.25):s),m=_-d*V;t.put(o(p,m,O(p,m)),p,m,J)});for(let d of[-1,1])t.id=d<0?0:1,t.net(r?3:1,r?64:16,(c,s)=>{let p=c*V*d-_,m=O(d*g,p)*s;t.put(o(d*(g+.003*(1-s*s)),p,m),s,p,Q)});{let d=r?16:6,c=O(h.x,h.a)-.04,s=new v(...o(h.x,h.a,c)),p=new v(...o(h.x-.03,h.a-.1,c+.1)).sub(s).normalize(),m=.04+h.out;t.id=2,t.turned(s.toArray(),p.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[m-.005,h.r],[m,h.r-.004]],J,d,y=>1+.05*i(3*y+1)+.03*i(5*y)),t.id=3;let[w,T]=c0(p);t.net(r?2:1,d,(y,k)=>{let l=y*V,n=(h.r-.004)*k*(1+.05*i(3*l+1)+.03*i(5*l)),e=s.clone().addScaledVector(p,m+.002*(1-k)).addScaledVector(w,z(l)*n).addScaledVector(T,i(l)*n);t.put(e.toArray(),k,l,Q+.5)})}r&&e0.forEach(([d,c,s,p,m],w)=>{t.id=w;let T=5,y=20,k=e=>1+.12*i(2*e+w*2.1)+.08*i(5*e+w)+.07*i(9*e+w*1.7)+.05*i(14*e+w*3.3),l=(e,a)=>{let x=a*k(e),f=$(-g+.004,j(g-.004,d+s*x*z(e))),u=c+p*x*i(e),C=m*(1-a**2.4)*(.8+.12*i(f*61+w)+.12*i(u*15+f*23))-.004*a**4;return[f,u,C]};t.net(T,y,(e,a)=>{let[x,f,u]=l(-e*V,a);t.put(o(x,f,O(x,f)+u),1-a,b(w*7.7+e*y),M)});let n=Math.round(20+200*s);for(let e=0;e<n;e++){let a=(e+.6*b(e+w*31))/n*V,x=.72+.26*b(e*3.1+w),[f,u,C]=l(a,x),S=O(f,u)+C,H=.013+.014*b(e*5.3+w*3),K=.0034+.0022*b(e*9.1),R=new v(...o(f,u,S-.002)),D=new v(...o(f,u,S+.01)).sub(R).normalize(),P=new v(...o(f+.012*z(a),u+.05*i(a),S)).sub(R).normalize(),W=D.clone().cross(P).normalize(),Z=R.clone().addScaledVector(P,H*.78).addScaledVector(D,H*.55);Z.y-=H*.3;let I=t.count;t.put(R.clone().addScaledVector(W,K).toArray(),.3,b(e),M+.5),t.put(R.clone().addScaledVector(W,-K).toArray(),.3,b(e),M+.5),t.put(Z.toArray(),.95,b(e),M+.5),t.index.push(I,I+1,I+2)}})}var c0=t=>{let o=new v(0,0,1).addScaledVector(t,-t.z).normalize();return[o,new v().crossVectors(t,o)]};function i0(t,o,r){let N=new v(-i(o.rod.az),0,z(o.rod.az)),q=r?8:4;o.rests.forEach((d,c)=>{let s=new v(d.f,d.g+d.h,d.r),p=c?[-.055,.035]:[-.02,.03],m=d.h+.1,w=c?1:1.25,T=r?c?9:5:2,y=Array.from({length:T+1},(l,n)=>{let e=n/T,a=1-e,x=i(_*e)*m*.03;return[s.x+p[0]*a+x*i(e*6+c*2),s.y-.01-m*a,s.z+p[1]*a+x*z(e*5+c)]}),k=l=>1+(r?.16*E(-(((l-.46)/.05)**2))+.22*B(.86,1,l):0);t.id=10+c,t.cord(y,l=>U(.0148,.0112,l)*k(l),L,q);for(let[l,n,e]of[[-1,c?.105:.058,1],[1,c?.072:.074,1.12]]){let a=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*n],[.03+.012*n*8,n]].map(([u,C])=>{let S=s.clone().addScaledVector(N,l*u*e*w);return S.y+=C,S.toArray()});t.id=12+c*2+(l>0?1:0),t.cord(r?a:[a[0],a[2],a[4]],u=>U(.0104,.0064,u),L,q);let x=new v(...a[4]),f=x.clone().sub(new v(...a[3])).normalize();r&&t.turned(x.toArray(),f.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],L+.5,q)}if(c&&r){let n=new v(...y[5]);t.id=17,t.cord([n.toArray(),[n.x-.012,n.y+.013,n.z-.016],[n.x-.02,n.y+.03,n.z-.025]],e=>U(.0075,.005,e),L,6),t.turned([n.x-.02,n.y+.03,n.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],L+.5,6)}})}var d0=`

float cwCut(float edge, float x, float px, float grain) { float w = .025 + px * grain; return smoothstep(edge - w, edge + w, x); }

float cwBark(vec2 q) {
  float broad = abs(cwNoise(q * vec2(5.2, 33.) + 9.) - .5) * 2., fine = abs(cwNoise(q * vec2(15., 71.) + 31.) - .5) * 2.;
  return .70 * smoothstep(.03, .40, broad) + .30 * smoothstep(0., .40, fine); }
vec3 cwOak(vec2 q, vec2 sun, float px, float near) {
  float slow = cwNoise(q * vec2(3.1, 5.) + 3.), dab = cwNoise(q * vec2(9., 54.) + 17.); vec2 w = q + vec2(0., .022 * (slow - .5));

  float torn = cwNoise(q * vec2(46., 260.) + 7.) - .5, chip = cwNoise(q * vec2(120., 640.)) - .5; w += near * vec2(.010 * torn, .0022 * chip);
  float h = cwBark(w), soft = 4. * px, rise = h - cwBark(w + sun * .0080), hn = h + (.26 * torn + .10 * chip) * near;
  float cleft = mix(1. - smoothstep(.12 - soft, .56 + soft, h), 1. - .30 * cwCut(.24, hn, px, 60.) - .70 * cwCut(.40, hn, px, 60.), near);
  float back = mix(smoothstep(.50, .96, h), .45 * cwCut(.66, hn, px, 60.) + .55 * cwCut(.90, hn, px, 60.), near); rise = mix(rise, .42 * cwCut(.16, rise + .22 * torn, px, 90.) - .34 * cwCut(.16, -rise + .22 * torn, px, 90.), near);
  dab = mix(dab, cwCut(.56, dab + .30 * torn, px, 60.), near);
  vec3 c = mix(vec3(.150, .098, .068), vec3(.268, .192, .130), back); c *= mix(vec3(.88, .95, 1.10), vec3(1.10, 1.02, .90), smoothstep(.25, .75, slow)) * (.86 + .28 * dab);
  c = mix(c, vec3(.062, .038, .034), cleft * .92);
  c += vec3(.240, .165, .085) * clamp(rise * 1.3, 0., .8) * mix(.35, 1., near); return c * (1. + .80 * clamp(rise, -.5, 0.)); }
vec3 cwMoss(vec3 p, vec3 n, float up, float r, float tip, float near) {
  float tuft = cwNoise(vec2(p.x + p.y * .8, p.z - p.y * .5) * 120.), bed = cwNoise(vec2(p.x - p.y, p.z) * 27.), fine = mix(.5, cwNoise(vec2(p.x + p.y * .6, p.z + p.y * .7) * 330.), near);
  float t = .10 + .42 * smoothstep(-.2, .95, n.y) + .20 * up + .55 * (tuft - .5) * mix(.5, 1., near) + .34 * (bed - .5) + .22 * (fine - .5) + tip * (.26 + .18 * r);

  return mix(mix(vec3(.044, .064, .022), vec3(.122, .160, .042), smoothstep(.05, .50, t)), vec3(.330, .352, .088), smoothstep(.58, 1.02, t)); }
vec3 cwLog(vec3 p, vec3 n, vec4 m, float kind, float part, float id, float px, float near) {
  vec3 c; float belly = smoothstep(-.85, .55, n.y);
  if (kind < .5) {
    bool stub = id > 1.5; float x = stub ? m.y + 3. : m.x, a = stub ? m.x * 1.2 : m.y; vec2 q = vec2(x, a * .250), sun = normalize(vec2(.485, .84 * cos(a) - .242 * sin(a)));
    c = cwOak(q, stub ? vec2(0., 1.) : sun, px, near);
    if (!stub) {
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${A.x.toFixed(3)})) / ${A.long.toFixed(3)}, da = a / ${A.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.) + vec2(0., near * .5 * cwNoise(q * vec2(14., 9.)))); { float hair = cwNoise(q * vec2(7., 420.)); grain = mix(grain, .16 + .34 * cwCut(.40, grain, px, 90.) + .30 * cwCut(.62, grain, px, 90.) - .30 * cwCut(.72, hair, px, 420.), near); rub = mix(rub, cwCut(.45, rub + .5 * (cwNoise(q * vec2(30., 240.)) - .5), px, 60.), near); } vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + mix(.45, .62, near) * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(g-.012).toFixed(3)}, ${g.toFixed(3)}, abs(x));
    }
  } else if (kind < 1.5) {
    bool stub = part > .25; float R = stub ? .034 : .262, rr = m.x, a = m.y; vec2 w = rr * R * vec2(sin(a), cos(a)), q = w - vec2(.10, .07) * R * (1. - rr); float r = length(q) / R, t = atan(q.y, q.x), many = stub ? 5. : 15.;
    float wave = r + .020 * sin(3. * t + 1.) * r + .030 * (cwNoise(w * 13. / R * .262) - .5), turns = wave * many + .7 * cwNoise(vec2(wave * 9., 1.));
    c = mix(vec3(.390, .232, .112), vec3(.660, .480, .280), smoothstep(.08, .84, r)); float line = .5 + .5 * sin(6.2832 * turns), wt = fwidth(turns);
    float drawn = cwCut(.66 + .22 * (cwNoise(vec2(t * 5., floor(turns) * 3.)) - .5), line, wt, 2.2); c *= 1. - .17 * mix(line * line, drawn, near) * (1. - smoothstep(.30, .95, wt));
    c *= 1. - .13 * near * cwCut(.70, cwNoise(vec2(t * 34. + 3., r * 5.)), px / max(r * R, .01), 34.);
    c *= .87 + .26 * cwNoise(w * vec2(9., 31.)); c = mix(c, vec3(.560, .500, .400), .26 * smoothstep(.35, .8, cwNoise(w * 11. + id * 5.)));
    c = mix(c, vec3(.300, .262, .215), (stub ? 0. : .30) * smoothstep(.55, 1., r) * smoothstep(.4, .7, cwNoise(vec2(t * 3., r * 4.) + id)));
    for (int k = 0; k < 4; k++) { float f = float(k), at_ = 1.571 * (f + .8 * cwHash(vec2(f, id + 1.))), off = abs(mod(t - at_ + 3.1416 + .10 * (cwNoise(vec2(r * 7., f + id * 9.)) - .5), 6.2832) - 3.1416) * r * R, reach = .22 + .50 * cwHash(vec2(f, id + 7.)), wide = .0036 * smoothstep(reach, 1.05, r); c *= 1. - .74 * (1. - smoothstep(wide, wide + .0008 + px, off)) * step(.0002, wide); }
    float rind = rr + .012 * sin(a * 11. + 2. * sin(a * 3.)) + .010 * sin(a * 23.); float bark = smoothstep(.905 - px * 3., .915 + px * 3., rind), quick = smoothstep(.86, .905, rind) * (1. - bark);
    c = mix(c, vec3(.300, .178, .090), quick * .75); return mix(c, mix(vec3(.130, .082, .058), vec3(.330, .236, .155), smoothstep(.93, 1., rind) * cwNoise(vec2(a * 9., rr * 60.))), bark) * mix(.72, 1.06, smoothstep(-1., .7, cos(a) * rr));
  } else if (kind < 2.5) return cwMoss(p, n, m.x, m.y, part * 2. * m.x, near) * mix(.62, 1., belly);
  else {
    if (part > .25) return vec3(.640, .470, .280) * (.82 + .30 * cwNoise(vec2(m.y * 900., m.x * 9.)));
    float ring = cwNoise(vec2(m.y * 60. + id * 9., m.x * 2.)), long_ = cwNoise(vec2(m.y * 9. + id * 3., m.x * 15.)); c = mix(vec3(.120, .076, .052), vec3(.290, .204, .134), .30 + .75 * (long_ - .2)); c *= 1. - .30 * smoothstep(.62, .80, ring); c = mix(c, vec3(.190, .215, .070), .55 * smoothstep(.62, .80, cwNoise(vec2(m.y * 14. + id, m.x * 3.))));
    c *= mix(.62, 1.12, smoothstep(-.5, .9, .5 * n.y + .8 * n.x)); return c;
  }
  return c * mix(vec3(.50, .58, .66), vec3(1.10, 1.03, .92), belly);
}
`;export{O as a,a0 as b,i0 as c,d0 as d};
