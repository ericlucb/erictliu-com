import{a as F}from"./chunk-ILLF2WU5.js";import{p as g}from"./chunk-IRFNJGJF.js";import{ta as v}from"./chunk-BKRRXTZK.js";var{sin:i,cos:z,PI:_,min:j,max:$,abs:X,exp:E,hypot:Y}=Math,V=_*2,U=(t,e,s)=>t+(e-t)*s,B=(t,e,s)=>{let b=j(1,$(0,(s-t)/(e-t)));return b*b*(3-2*b)},G=t=>t-V*Math.round(t/V),J=0,Q=1,M=2,L=8,N=F.log.len/2,t0=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],A={x:-.21,long:.22,wide:.56},h={x:-.43,a:.98,r:.044,out:.036},e0=(t,e)=>E(-(((t-A.x)/A.long)**4)-(e/A.wide)**4);function O(t,e){e=G(e);let s=$(0,t),b=j(N-t,N+t),q=$(0,-z(e)),p=e0(t,e),c=F.log.r+.01*s+.055*s*s+.026*q*q-.01*B(-.35,-.72,t);for(let[d,w,l]of t0)c+=w*B(.2,.76,t)**1.35*E(-((G(e-d)/l)**2));c+=.011*z(e-.8)*(1-2.1*(t/N)**2),c+=(1-p)*(.0048*i(3*e+1.3+t*2.1)+.0036*i(5*e-t*3.4)+.0042*i(11*e+1.8*i(t*5.1+e)+t*2.3)*(.55+.45*i(t*6.3+e*3)))-.0065*p;let r=Y((t-h.x)*.9,G(e-h.a)*F.log.r)/.1;return c+=.03*E(-r*r),c-.009*B(.022,0,b)}var o0=[[-.35,-1.22,.2,.3,.024],[-.42,-1.92,.07,.2,.015],[-.505,-.86,.05,.2,.014],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.602,-.42,.078,.5,.024],[.594,-1.35,.082,.4,.021]];function a0(t,e,s){let b=s?38:8,q=s?64:16;t.id=0,t.net(b,q,(p,c)=>{let r=2*c-1,d=N*(s?Math.sign(r)*(1-(1-X(r))**1.25):r),w=_-p*V;t.put(e(d,w,O(d,w)),d,w,J)});for(let p of[-1,1])t.id=p<0?0:1,t.net(s?3:1,s?64:16,(c,r)=>{let d=c*V*p-_,w=O(p*N,d)*r;t.put(e(p*(N+.003*(1-r*r)),d,w),r,d,Q)});{let p=s?16:6,c=O(h.x,h.a)-.04,r=new v(...e(h.x,h.a,c)),d=new v(...e(h.x-.03,h.a-.1,c+.1)).sub(r).normalize(),w=.04+h.out;t.id=2,t.turned(r.toArray(),d.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[w-.005,h.r],[w,h.r-.004]],J,p,y=>1+.05*i(3*y+1)+.03*i(5*y)),t.id=3;let[l,T]=c0(d);t.net(s?2:1,p,(y,k)=>{let m=y*V,n=(h.r-.004)*k*(1+.05*i(3*m+1)+.03*i(5*m)),o=r.clone().addScaledVector(d,w+.002*(1-k)).addScaledVector(l,z(m)*n).addScaledVector(T,i(m)*n);t.put(o.toArray(),k,m,Q+.5)})}s&&o0.forEach(([p,c,r,d,w],l)=>{t.id=l;let T=5,y=20,k=o=>1+.12*i(2*o+l*2.1)+.08*i(5*o+l)+.07*i(9*o+l*1.7)+.05*i(14*o+l*3.3),m=(o,a)=>{let x=a*k(o),f=$(-N+.004,j(N-.004,p+r*x*z(o))),u=c+d*x*i(o),C=w*(1-a**2.4)*(.8+.12*i(f*61+l)+.12*i(u*15+f*23))-.004*a**4;return[f,u,C]};t.net(T,y,(o,a)=>{let[x,f,u]=m(-o*V,a);t.put(e(x,f,O(x,f)+u),1-a,g(l*7.7+o*y),M)});let n=Math.round(20+200*r);for(let o=0;o<n;o++){let a=(o+.6*g(o+l*31))/n*V,x=.72+.26*g(o*3.1+l),[f,u,C]=m(a,x),S=O(f,u)+C,H=.013+.014*g(o*5.3+l*3),K=.0034+.0022*g(o*9.1),R=new v(...e(f,u,S-.002)),D=new v(...e(f,u,S+.01)).sub(R).normalize(),P=new v(...e(f+.012*z(a),u+.05*i(a),S)).sub(R).normalize(),W=D.clone().cross(P).normalize(),Z=R.clone().addScaledVector(P,H*.78).addScaledVector(D,H*.55);Z.y-=H*.3;let I=t.count;t.put(R.clone().addScaledVector(W,K).toArray(),.3,g(o),M+.5),t.put(R.clone().addScaledVector(W,-K).toArray(),.3,g(o),M+.5),t.put(Z.toArray(),.95,g(o),M+.5),t.index.push(I,I+1,I+2)}})}var c0=t=>{let e=new v(0,0,1).addScaledVector(t,-t.z).normalize();return[e,new v().crossVectors(t,e)]};function i0(t,e,s){let b=new v(-i(e.rod.az),0,z(e.rod.az)),q=s?8:4;e.rests.forEach((p,c)=>{let r=new v(p.f,p.g+p.h,p.r),d=c?[-.055,.035]:[-.02,.03],w=p.h+.1,l=c?1:1.25,T=s?c?9:5:2,y=Array.from({length:T+1},(m,n)=>{let o=n/T,a=1-o,x=i(_*o)*w*.03;return[r.x+d[0]*a+x*i(o*6+c*2),r.y-.01-w*a,r.z+d[1]*a+x*z(o*5+c)]}),k=m=>1+(s?.16*E(-(((m-.46)/.05)**2))+.22*B(.86,1,m):0);t.id=10+c,t.cord(y,m=>U(.0148,.0112,m)*k(m),L,q);for(let[m,n,o]of[[-1,c?.105:.058,1],[1,c?.072:.074,1.12]]){let a=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*n],[.03+.012*n*8,n]].map(([u,C])=>{let S=r.clone().addScaledVector(b,m*u*o*l);return S.y+=C,S.toArray()});t.id=12+c*2+(m>0?1:0),t.cord(s?a:[a[0],a[2],a[4]],u=>U(.0104,.0064,u),L,q);let x=new v(...a[4]),f=x.clone().sub(new v(...a[3])).normalize();s&&t.turned(x.toArray(),f.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],L+.5,q)}if(c&&s){let n=new v(...y[5]);t.id=17,t.cord([n.toArray(),[n.x-.012,n.y+.013,n.z-.016],[n.x-.02,n.y+.03,n.z-.025]],o=>U(.0075,.005,o),L,6),t.turned([n.x-.02,n.y+.03,n.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],L+.5,6)}})}var p0=`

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

  vec3 c = mix(mix(vec3(.056, .076, .028), vec3(.122, .160, .042), smoothstep(.05, .50, t)), vec3(.330, .352, .088), smoothstep(.58, 1.02, t));

  float thin = tip > 0. ? .30 * smoothstep(.3, .7, tuft) : (1. - smoothstep(.04, .45, up)) * smoothstep(.22, .66, bed * .6 + tuft * .4 + .25 * (1. - up));
  return mix(c, mix(vec3(.150, .142, .072), vec3(.200, .205, .092), tuft), .62 * thin); }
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
      c *= 1. - .35 * smoothstep(${(N-.012).toFixed(3)}, ${N.toFixed(3)}, abs(x));
    }
  } else if (kind < 1.5) {
    bool stub = part > .25; float R = stub ? .034 : .262, rr = m.x, a = m.y; vec2 w = rr * R * vec2(sin(a), cos(a)), q = w - vec2(.10, .07) * R * (1. - rr); float r = length(q) / R, t = atan(q.y, q.x), many = stub ? 5. : 15.;
    float wave = r + .020 * sin(3. * t + 1.) * r + .030 * (cwNoise(w * 13. / R * .262) - .5), turns = wave * many + .7 * cwNoise(vec2(wave * 9., 1.));
    c = mix(vec3(.390, .232, .112), vec3(.660, .480, .280), smoothstep(.08, .84, r)); float line = .5 + .5 * sin(6.2832 * turns), wt = fwidth(turns);
    float drawn = cwCut(.66 + .22 * (cwNoise(vec2(t * 5., floor(turns) * 3.)) - .5), line, wt, 2.2); c *= 1. - .17 * mix(line * line, drawn, near) * (1. - smoothstep(.30, .95, wt));
    c *= 1. - .13 * near * cwCut(.70, cwNoise(vec2(t * 34. + 3., r * 5.)), px / max(r * R, .01), 34.);
    c *= .87 + .26 * cwNoise(w * vec2(9., 31.)); c = mix(c, vec3(.560, .500, .400), .26 * smoothstep(.35, .8, cwNoise(w * 11. + id * 5.)));

    if (!stub) { float wx = smoothstep(.30, .85, cwNoise(w * 7. + id * 5.)); c = mix(c, mix(vec3(.205, .190, .162), vec3(.250, .232, .200), wx) * (.92 + .15 * line) * (.90 + .16 * cwNoise(vec2(w.x * 8. / R, w.y * 1.6 / R + id))) * (1. - .10 * smoothstep(.1, -.9, w.y / R)), .88 * smoothstep(.0, .16, r));
      c *= 1. - .55 * smoothstep(.80, .90, r) * (1. - smoothstep(.90, .93, r)) * (.6 + .4 * cwNoise(vec2(t * 6., 3.))); }
    for (int k = 0; k < 4; k++) { float f = float(k), at_ = 1.571 * (f + .8 * cwHash(vec2(f, id + 1.))), off = abs(mod(t - at_ + 3.1416 + .10 * (cwNoise(vec2(r * 7., f + id * 9.)) - .5), 6.2832) - 3.1416) * r * R, reach = (stub ? .22 : .08) + .50 * cwHash(vec2(f, id + 7.)), wide = (stub ? .0036 : .0050) * smoothstep(reach, 1.05, r), inn = (1. - smoothstep(wide, wide + .0008 + px, off)) * step(.0002, wide); c *= 1. - .74 * inn;
      if (!stub && k == 0) c = mix(c, vec3(.104, .134, .052) * (.8 + .4 * cwNoise(vec2(r * 40., t * 9.))), mix(.30, 1., near) * smoothstep(.45, .75, r) * (1. - smoothstep(wide * 1.4, wide * 1.4 + .0012 + px, off)) * step(.0002, wide)); }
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
`;export{O as a,a0 as b,i0 as c,p0 as d};
