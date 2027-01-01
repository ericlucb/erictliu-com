import{Ca as X,Ga as V,Ha as J,Ia as Q,g as Y,sa as M}from"./chunk-JSTL4IB7.js";function*ke(e,o,r,v){let d=[0,1,2].map(s=>Math.ceil((r[s]-o[s])/v)+1),[p,i]=d,u=new Float32Array(d[0]*d[1]*d[2]),t=(s,c,x)=>s+p*(c+i*x);for(let s=0;s<d[2];s+=3)for(let c=0;c<i;c+=3){c%12===0&&(yield);for(let x=0;x<p;x+=3){let h=e(o[0]+(x+1)*v,o[1]+(c+1)*v,o[2]+(s+1)*v),f=Math.abs(h)>v*5;for(let z=s;z<Math.min(s+3,d[2]);z++)for(let g=c;g<Math.min(c+3,i);g++)for(let b=x;b<Math.min(x+3,p);b++)u[t(b,g,z)]=f?h:e(o[0]+b*v,o[1]+g*v,o[2]+z*v)}}yield;let a=[],l=[],n=new Int32Array(u.length).fill(-1);for(let s=0;s<d[2]-1;s++,yield)for(let c=0;c<i-1;c++)for(let x=0;x<p-1;x++){let h=t(x,c,s),f=0;for(let g=0;g<8;g++)u[h+(g&1)+(g>>1&1)*p+(g>>2)*p*i]<0&&f++;if(!f||f===8)continue;f=0;let z=[0,0,0];for(let g=0;g<3;g++){let b=(g+1)%3,y=(g+2)%3;for(let $=0;$<4;$++){let q=[x,c,s];q[b]+=$&1,q[y]+=$>>1;let A=u[t(q[0],q[1],q[2])];q[g]++;let S=u[t(q[0],q[1],q[2])];if(A<0==S<0)continue;let G=A/(A-S);q[g]+=G-1;for(let w=0;w<3;w++)z[w]+=q[w];f++}}n[h]=a.length,a.push(z.map((g,b)=>o[b]+g/f*v))}let m=[1,p,p*i];for(let s=1;s<d[2]-1;s++,yield)for(let c=1;c<i-1;c++)for(let x=1;x<p-1;x++){let h=t(x,c,s);for(let f=0;f<3;f++){let z=u[h]<0;if(z===u[h+m[f]]<0)continue;let g=m[(f+1)%3],b=m[(f+2)%3],y=[n[h],n[h-g],n[h-g-b],n[h-b]];z||y.reverse(),l.push(y[0],y[1],y[2],y[0],y[2],y[3])}}return{points:a,index:l}}function Se(e,o=null,r=1){let v=e.length-1,d=e.map(f=>Float64Array.from(f)),p=Array.from({length:v},(f,z)=>{let g=e[z],b=e[z+1],y=b[0]-g[0],$=b[1]-g[1],q=b[2]-g[2];return Float64Array.of(y,$,q,y*y+$*$+q*q)}),i=[0,1,2].map(f=>(Math.min(...e.map(z=>z[f]))+Math.max(...e.map(z=>z[f])))/2),[u,t,a]=i,l=Math.max(...e.map(f=>Math.hypot(f[0]-u,f[1]-t,f[2]-a)+f[3]))+1e-6,n=o?.75:1,m=r**.5,s=o?n:1/m,[c,x,h]=o||[0,0,0];return(f,z,g,b=9)=>{let y=f-u,$=z-t,q=g-a,A=b/s+l;if(A>0&&y*y+$*$+q*q>A*A)return 9;let S=9;for(let G=0;G<v;G++){let w=d[G],H=p[G],I=Math.max(0,Math.min(1,((f-w[0])*H[0]+(z-w[1])*H[1]+(g-w[2])*H[2])/H[3])),T=f-w[0]-H[0]*I,C=z-w[1]-H[1]*I,O=g-w[2]-H[2]*I;if(o){let U=T*c+C*x+O*h;T+=c*U*(r-1),C+=x*U*(r-1),O+=h*U*(r-1),S=Math.min(S,(Math.sqrt(T*T+C*C+O*O)-(w[3]+(d[G+1][3]-w[3])*I))*n)}else T*=r,S=Math.min(S,(Math.sqrt(T*T+C*C+O*O)-w[3]-(d[G+1][3]-w[3])*I)/m)}return S}}var ee=(e,o,r=.004)=>{for(let v=0;v<2;v++){let[d,p,i]=o,u=e(d,p,i),t=[e(d+r,p,i)-e(d-r,p,i),e(d,p+r,i)-e(d,p-r,i),e(d,p,i+r)-e(d,p,i-r)].map(n=>n/(2*r)),a=Math.max(.25,t[0]*t[0]+t[1]*t[1]+t[2]*t[2]),l=Math.max(-.01,Math.min(.01,u/a));for(let n=0;n<3;n++)o[n]-=t[n]*l}return o},P=e=>{let o;do o=e.next();while(!o.done);return o.value},fe=e=>Object.assign((...o)=>P(e(...o)),{turns:e});function*Ge(e,{points:o,index:r},v=3,d=.6){let p=o.map(()=>new Set);for(let i=0;i<r.length;i+=3)for(let u=0;u<3;u++){let t=r[i+u],a=r[i+(u+1)%3];p[t].add(a),p[a].add(t)}for(let i=0;i<v;i++){let u=o.map(t=>[...t]);for(let[t,a]of o.entries()){t%128===127&&(yield);let l=p[t];if(l.size){for(let n=0;n<3;n++){let m=0;for(let s of l)m+=u[s][n];a[n]+=(m/l.size-a[n])*d}ee(e,a)}}yield}return{points:o,index:r}}function*Ae(e,{points:o,index:r},v){let d=new Map,p=[],i=(u,t)=>{let a=u<t?u*65536+t:t*65536+u;if(d.has(a))return d.get(a);let l=o[u].map((m,s)=>(m+o[t][s])/2),n=-1;return Math.abs(e(...l))>v&&(n=o.length,o.push(ee(e,l))),d.set(a,n),n};for(let u=0;u<r.length;u+=3){u%900===897&&(yield);let t=[r[u],r[u+1],r[u+2]],a=[0,1,2].map(n=>i(t[n],t[(n+1)%3])),l=a.filter(n=>n>=0).length;if(l===0)p.push(...t);else if(l===3)p.push(t[0],a[0],a[2],a[0],t[1],a[1],a[2],a[1],t[2],a[0],a[1],a[2]);else{let n=l===1?a.findIndex(f=>f>=0):(a.findIndex(f=>f<0)+1)%3,[m,s,c]=[0,1,2].map(f=>t[(n+f)%3]),x=a[n],h=a[(n+1)%3];l===1?p.push(m,x,c,x,s,c):p.push(x,s,h,m,x,h,m,h,c)}}return{points:o,index:p}}var W=[[2,.55,-1.98,3.355,.35,.535],[2,.55,-1.92,1.185,.35,.485],[2,.55,2.23,3.455,.35,.535],[2,.55,5.84,1.14,.35,.49],[2,.55,5.85,3.42,.35,.53],[2,-7.59,-1.63,3.45,.48,.6],[2,-7.59,4.665,1.45,.935,.48],[2,-7.59,4.67,3.45,.48,.6],[0,7.72,-3.52,5.57,.38,.55]],R=e=>e.toFixed(3),Le=`
float sheenSpan(float x, float half_, float soft) { return smoothstep(-soft, soft, x + half_) - smoothstep(-soft, soft, x - half_); }



float sheenOpen(vec3 p, vec3 r, float rough) {
  float up = (2.78 - p.y) / (r.y + .00001), soft = .05 + max(up, 0.) * rough * .45; return up > 0. ? smoothstep(.9 - soft, .9 + soft, p.x + r.x * up) : 1.;
}
vec3 floorSheen(vec3 p, vec3 eye, vec2 tilt, float rough) {
  vec3 look = p - eye; float far_ = length(look); look /= max(far_, .001);
  vec3 r = normalize(vec3(look.x + tilt.x, abs(look.y), look.z + tilt.y));
  float face = clamp(abs(look.y), 0., 1.), turned = .035 + .72 * pow(1. - face, 5.);
  float got = 0., t, flat_ = 1. / max(length(r.xz), .001); vec2 h, soft;
  ${W.map(([e,o,r,v,d,p])=>`
  t = (${R(o)} - p.${e?"z":"x"}) / (r.${e?"z":"x"} + ${o>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${e?"x":"z"} + r.${e?"x":"z"} * t, p.y + r.y * t); soft = vec2(.05) + t * rough * vec2(.22, .55);
    got += smoothstep(.16, .56, abs(r.${e?"z":"x"}) * flat_) * sheenSpan(h.x - ${R(r)}, ${R(d)}, soft.x) * sheenSpan(h.y - ${R(v)}, ${R(p)}, soft.y)${v>2.78?" * sheenOpen(p, r, rough)":""}; }`).join("")}
  return vec3(.84, .93, 1.) * (got * turned);
}
`;var pe=[{y:.537,x:[-3.16,-.74],z:[-6.7,-3.9],rim:.14,kind:"stripe"},{y:.537,x:[4.5,7.2],z:[-2.5,-.34],rim:.16,kind:"kilim"},{y:2.817,x:[-3.4,-1.32],z:[-5.92,-3.3],rim:.036,kind:"rush"},{y:2.817,x:[-2.36,-.26],z:[-7.32,-6],rim:.1,kind:"blanket"}],me=["kilim","stripe","rush","blanket"],D=[[.205,.05,.032],[.026,.034,.062],[.47,.375,.245],[.33,.15,.042],[.1,.024,.02]],E={oat:[.42,.345,.235],moss:[.176,.2,.122],blue:[.17,.205,.222],ivory:[.52,.44,.305],heather:[.285,.24,.165],rush:[.42,.362,.215],bound:[.085,.11,.07],slate:[.105,.148,.178]},K=[[.17,.47,"moss"],[.58,.73,"blue"],[.84,1.14,"moss"]],de=[[-2.86,-4.7],[-2.12,-5.4],[-2.12,-4]],ve=[[-1.9,-6.52],[-1.22,-6.7]],xe=[-2.12,-4.7,.38,.38],k=e=>e.toFixed(3),L=e=>`vec3(${e.map(k).join(", ")})`,Me=`
float rugHash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float rugCell(vec2 i) { vec3 q = fract(vec3(i.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float rugNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(rugCell(i), rugCell(i + vec2(1., 0.)), u.x), mix(rugCell(i + vec2(0., 1.)), rugCell(i + 1.), u.x), u.y); }

vec3 rugLaid(vec2 p, vec4 b, float r) { vec2 d = abs(p - b.xy) - b.zw + r; float o = length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; return mix(vec3(.70, .77, .82), vec3(1.), smoothstep(-.02, .055, o)) * (1. - .06 * smoothstep(.10, .0, abs(o - .075))); }

float rugThread = 1.;

vec3 rugWool(vec3 p, float foot, vec3 plain) {
  vec4 at = vec4(0.); float rim = 0., kind = 0.;
  ${pe.map(({y:e,x:o,z:r,rim:v,kind:d})=>`if (abs(p.y - ${k(e)}) < .020 && p.x > ${k(o[0]-.003)} && p.x < ${k(o[1]+.003)} && p.z > ${k(r[0]-.003)} && p.z < ${k(r[1]+.003)}) {
    at = vec4(${k((o[0]+o[1])/2)}, ${k((r[0]+r[1])/2)}, ${k((o[1]-o[0])/2)}, ${k((r[1]-r[0])/2)}); rim = ${k(v)}; kind = ${k(me.indexOf(d))}; }`).join(`
  else `)}
  if (rim == 0.) return plain;
  const vec3 field = ${L(D[0])}, dark = ${L(D[1])}, pale = ${L(D[2])}, warm = ${L(D[3])}, deep = ${L(D[4])};
  vec2 q = p.xz - at.xy, half_ = at.zw;
  if (half_.x > half_.y) { q = q.yx; half_ = half_.yx; }

  q += (kind > 1.5 ? .0012 : .0035) * vec2(sin(q.y * 9. + at.x) + .5 * sin(q.y * 31.), sin(q.x * 8. + at.y) + .5 * sin(q.x * 27.));
  vec2 a = half_ - abs(q); a = max(a, 0.); float d = min(a.x, a.y), w = max(foot * .8, .0012), near = 1. - smoothstep(.0016, .0060, foot);
  vec3 c = field;

  float row = q.y / .061, k = floor(row); float drift = mix(rugHash(k + at.x), rugHash(k + 1. + at.x), smoothstep(.2, .8, row - k)) - .5;
  if (kind > 1.5 && kind < 2.5) {

    rugThread = .10; float rib = q.y / .0105, i = floor(rib), in_ = abs(rib - i - .5) * 2., far = smoothstep(.30, .85, foot / .0105), at_ = rugHash(i + 3.), joint = step(q.x, (rugHash(i + 71.) - .5) * 1.5), kin = fract(at_ + joint * .618);
    vec3 dyed = mix(vec3(1.), vec3(.91, .965, .84), smoothstep(.80, .84, kin)); dyed = mix(dyed, vec3(1.055, 1.01, .92), smoothstep(.12, .08, kin)); dyed *= .955 + .09 * fract(kin * 7.3);
    float sheaf = rugNoise(vec2(q.x * 1.3 + 4., q.y * 21.)) - .5, broad = rugNoise(q * vec2(1.1, 2.3) + 7.), lit_ = smoothstep(-3.5, -6.0, p.z + .30 * (broad - .5));
    c = ${L(E.rush)} * mix(vec3(.93, .97, .90), vec3(1.07, 1.05, 1.02), lit_) * mix(vec3(1.), vec3(.93, .97, .89), smoothstep(.40, .66, broad)) * (1. + .08 * sheaf);
    c *= mix(dyed, vec3(.985, .995, .960), far) * mix(1. - .24 * smoothstep(.45, 1., in_) + .05 * smoothstep(.5, .0, in_), .955, far) * (1. - .06 * near * smoothstep(.80, 1., abs(fract(q.x / .034) - .5) * 2.));
    c *= mix(.74, 1., smoothstep(-.002, .012, d - rim + .004)) * (1. - .05 * smoothstep(.05, .0, d - rim)); c *= rugLaid(p.xz, vec4(${xe.map(k).join(", ")}), .0) * ${de.map(([e,o])=>`rugLaid(p.xz, vec4(${k(e)}, ${k(o)}, .235, .235), .06)`).join(" * ")};
    return c; }
  if (kind > .5) {
    if (kind < 1.5) {
      float s = abs(q.y); c = ${L(E.oat)};
      ${K.map(([e,o,r])=>`c = mix(c, ${L(E[r])}, smoothstep(${k(e)} - w, ${k(e)} + w, s) * (1. - smoothstep(${k(o)} - w, ${k(o)} + w, s)));`).join(`
      `)} }
    else {
      float rib = q.y / .0125, i = floor(rib), in_ = abs(rib - i - .5) * 2., far = smoothstep(.30, .85, foot / .0125), kin = rugHash(i + 5.), bands = rugNoise(vec2(q.x * .8 + 2., q.y * 7.)), lit_ = smoothstep(-6.1, -7.2, p.z + .25 * (bands - .5));
      c = ${L(E.slate)} * mix(vec3(.93, .95, .98), vec3(1.06, 1.05, 1.02), lit_) * mix(vec3(1.), vec3(.86, .92, .96), smoothstep(.42, .62, bands)); c *= mix(.94 + .12 * kin, 1., far) * mix(1. - .20 * smoothstep(.45, 1., in_), .955, far); c = mix(c, c * vec3(1.09, 1.07, 1.01), smoothstep(.84, .88, kin) * (1. - far));
      float line = max((1. - smoothstep(.0085 - w * .5, .0085 + w * .5, abs(a.y - .150))) * min(1., .016 / w), (1. - smoothstep(.0045 - w * .5, .0045 + w * .5, abs(a.y - .182))) * min(1., .009 / w)); c = mix(c, ${L(E.oat)} * (1. - .16 * (1. - far) * smoothstep(.45, 1., in_)), .80 * line * (.80 + .30 * rugNoise(q * vec2(38., 9.))));
      c *= ${ve.map(([e,o])=>`rugLaid(p.xz, vec4(${k(e)}, ${k(o)}, .235, .235), .06)`).join(" * ")}; }
    c *= 1. + .10 * (rugNoise(q * vec2(5., 60.)) - .5) + .10 * near * (rugNoise(q * vec2(40., 420.)) - .5);
    c *= mix(.80, 1., smoothstep(0., .012, a.x)); }
  else if (d > rim) {
    vec2 room = 2. * (half_ - rim), n = max(floor(room / vec2(.400, .480) + .5), 1.), s = room / n, u = (q + half_ - rim) / s, i = floor(u);
    vec2 l = abs(u - i - .5) * s, reach = s * .46; float st = reach.x / 7.;
    float across = mix((floor(l.x / st) + .5) * st, l.x, smoothstep(.15, .5, foot / st)), m = l.y / reach.y + across / reach.x, e = w / reach.y;
    bool odd = mod(i.x + i.y, 2.) > .5;

    c = mix(mix(field, pale, .72), c, smoothstep(.80 - e, .80 + e, m));
    c = mix(mix(field, odd ? dark : warm, .62), c, smoothstep(.66 - e, .66 + e, m));
    c = mix(mix(field, pale, .72), c, smoothstep(.17 - e, .17 + e, m));
  } else {
    float on = rim - .062, in_ = d - .036, run = a.x < a.y ? q.y : q.x, len_ = 2. * (a.x < a.y ? half_.y : half_.x) - .072, n = floor(len_ / .150 + .5);
    float tri = abs(fract(run / len_ * n) - .5) * 2., v = clamp(in_ / on, 0., 1.);
    c = mix(mix(field, warm, .55), mix(field, dark, .60), smoothstep(-1., 1., (tri - v) * on / w));
    c = mix(c, pale, (1. - smoothstep(.0045 - w * .5, .0045 + w * .5, abs(d - .030))) * min(1., .006 / w));
    c = mix(c, pale, (1. - smoothstep(.0055 - w * .5, .0055 + w * .5, abs(d - rim + .012))) * min(1., .008 / w));
    c = mix(deep, c, smoothstep(.022 - w, .022 + w, d));
  }
  if (a.y < .040 && kind < 2.5) {
    float s = q.x / .0125, id = floor(s), lean = (rugHash(id + at.y) - .5) * .7, strand = abs(fract(s) - .5 + lean * (1. - a.y / .040) * .5);
    float thread = 1. - smoothstep(.27, .27 + max(foot / .0125, .10), strand), knot = 1. - smoothstep(.003, .006, abs(a.y - .033));
    c = mix(pale * vec3(.10, .09, .08), pale * (.78 + .35 * rugHash(id)), mix(max(thread, knot), .62, smoothstep(.3, 1., foot / .0125)));
  }
  return c * (1. + (kind < .5 ? .16 : .08) * drift);
}
`;var te=e=>`vec3(${E[e].map(o=>o.toFixed(3)).join(", ")})`,ue={x_appliance:[.045,.34],x_gloss_black:[.05,.022,0,.06],x_wood_dark_v:[.026,.42],x_paint:[.022,.36],x_scene:[.045,.06,.96],tansu_0:[.02,.4],piano_0:[.028,.27],x_iron:[.03,.42],chabudai_0:[.006,.6,.8]},he=new Set(["chabudai_0","tansu_0","piano_0","x_wood_dark_v"]),ge="mix(vec3(.80, .52, .27), .92 * outgoingLight / max(max(outgoingLight.r, outgoingLight.g), .02), .72)",ye=[[1.526,2.6,-5.605,1],[2.086,3.7,-.665,1],[5.85,2.24,-1.425,1],[4.575,1.84,-5.285,.8],[5.315,1.84,-5.285,.8],[-4.314,1.6,-.7,.7],[-3.514,4.205,-6.6,.9],[.55,1.89,.194,.7],[-3.402,2.18,-7.2,.9],[-.822,1.96,-7.2,.9],[-4,3.32,-4.7,.8]],F=[[0,-9,0],[0,-9,0]],Oe={pantry:{coat:[.026,.4],not:[[[7.1,1.7,-5.3],[7.5,1.9,-4.87]],[[7.1,.6,-4.2],[7.5,.95,-3.8]]]},kitchen:{coat:[.045,.24],not:[[[.7,0,-7.7],[2.3,.3,-7.3]],F]},washroom:{coat:[.055,.15],not:[[[-3.6,.5,-7.4],[-3.1,1.1,-6.9]],F]},pulls:{coat:[.16,.24],not:[F,F]},table:{coat:[.05,.18],not:[[[-9,-9,-9],[9,.835,9]],F]}},N={y:2.78,x:.9},B=[-3.1,2.6,-5.4],ze=([e,o,r])=>e<B[0]&&o<B[1]&&r<B[2],_=e=>e.toFixed(3),ae={value:{x:0,y:0}},be=`
uniform vec2 uGlazeHour;
float glazeSpan(float x, float half_, float soft) { return smoothstep(-soft, soft, x + half_) - smoothstep(-soft, soft, x - half_); }
bool glazeShut(vec3 p, vec3 r, float t) {
  float up = (${_(N.y)} - p.y) / (r.y + (r.y < 0. ? -.00001 : .00001));
  return up > .0 && up < t && p.x + r.x * up < ${_(N.x)};
}
float glazeOpen(vec3 p, vec3 r, float rough, float above) {
  if ((p.y < ${_(N.y)}) != (above > .5)) return 1.;
  float up = (${_(N.y)} - p.y) / (r.y + (r.y < 0. ? -.00001 : .00001)), soft = .015 + max(up, 0.) * rough * .3;
  return up > 0. ? smoothstep(${_(N.x)} - soft, ${_(N.x)} + soft, p.x + r.x * up) : 1.;
}
vec3 glazeLight(vec3 p, vec3 r, float rough) {
  float got = 0., t; vec2 h, soft; vec3 lamp = vec3(0.), d; bool cell = all(lessThan(p, vec3(${B.map(_).join(", ")})));
  if (!cell) {  ${W.map(([e,o,r,v,d,p])=>`
  t = (${_(o)} - p.${e?"z":"x"}) / (r.${e?"z":"x"} + ${o>0?"":"-"}.00001);
  if (t > 0.) { h = vec2(p.${e?"x":"z"} + r.${e?"x":"z"} * t, p.y + r.y * t) - vec2(${_(r)}, ${_(v)}); soft = vec2(.012 + t * rough * .30);
    if (abs(h.x) < ${_(d)} + soft.x && abs(h.y) < ${_(p)} + soft.y)
      got += glazeOpen(p, r, rough, ${v>N.y?"1.":"0."}) * glazeSpan(h.x, ${_(d)}, soft.x) * glazeSpan(h.y, ${_(p)}, soft.y) * (1. - glazeSpan(h.x, .022, soft.x)) * (1. - glazeSpan(h.y, .022, soft.y)) * (.72 + .28 * smoothstep(-${_(p)}, ${_(p)}, h.y)); }`).join("")}
  }
  float tight = 2. / (.0009 + rough * rough * rough * .55);
  ${ye.map(([e,o,r,v])=>`
  if (${ze([e,o,r])?"":"!"}cell) { d = vec3(${_(e)}, ${_(o)}, ${_(r)}) - p; t = length(d); d /= t;
  if (dot(r, d) > .6 && !glazeShut(p, d, t)) lamp += vec3(1., .66, .36) * (smoothstep(.60, .88, dot(r, d)) * mix(.42, 1., smoothstep(.10, .60, t)) * ${_(v)} * exp((dot(r, d) - 1.) * tight / (1. + .02 * tight / t)) / (.35 + .30 * t)); }`).join("")}
  return mix(vec3(.80, .92, 1.) * 5.2, vec3(.10, .15, .30) * .9, uGlazeHour.x) * got + lamp * 7.5 * (1. - .75 * rough) * (1. + 1.6 * uGlazeHour.y) * mix(vec3(1.), vec3(1.08, .92, .72), uGlazeHour.y);
}
vec3 glazed(vec3 p, vec3 eye, vec3 n, vec3 coat, float light) {
  vec3 a = abs(n); if (coat.z > .5) n = a.x > max(a.y, a.z) ? vec3(n.x, 0., 0.) : a.y > a.z ? vec3(0., n.y, 0.) : vec3(0., 0., n.z);
  vec3 look = normalize(p - eye); n = normalize(n); if (dot(n, look) > 0.) n = -n;
  float face = clamp(-dot(n, look), 0., 1.), turned = coat.x + (1. - coat.x) * pow(1. - face, 5.) * (1. - .8 * coat.y);
  return glazeLight(p + n * .004, reflect(look, n), coat.y) * turned * (.12 + .88 * smoothstep(.004, .09, light));
}
`,qe=`
const vec3 KEPT_WARM = vec3(1.10, .80, .46);
float inside(float v, float a, float b, float s) { return smoothstep(a - s, a + s, v) * (1. - smoothstep(b - s, b + s, v)); }
float padded(vec2 q, vec4 b, float r, float s) { vec2 d = abs(q - .5 * (b.xy + b.zw)) - .5 * (b.zw - b.xy) + r; return 1. - smoothstep(-s, s, length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r); }
void before(inout vec4 c, vec3 cloth, float on) { c = mix(c, vec4(cloth, 1.), on); }
vec4 darkRoom(vec3 p, vec3 r) {
  float t = r.z > .001 ? (.394 - p.z) / r.z : 60., soft = .020; vec3 h = p + r * t; vec4 c = vec4(mix(vec3(.130, .056, .024), vec3(.440, .325, .190), smoothstep(1.27, 1.31, h.y)) * (.62 + .38 * smoothstep(-4.6, -1., h.x)), 0.); c.rgb = mix(c.rgb, vec3(.050, .024, .012), inside(h.y, 1.255, 1.300, .006)); c.rgb = mix(vec3(.085, .046, .024), c.rgb, smoothstep(.51, .56, h.y));
  c.rgb = mix(c.rgb, vec3(.62, .54, .39) * (.80 + .20 * sin(h.x * 95.)), inside(h.y, .66, 1.76, .02) * inside(abs(h.x + 1.921), .36, .60, .02));
  c.rgb = mix(c.rgb, vec3(.036, .050, .030), padded(h.xy, vec4(1.58, .05, 2.88, 1.79), .01, soft)); c.rgb = mix(c.rgb, vec3(.120, .062, .028) * (.8 + .3 * fract(floor(h.x / .18) * .618)), padded(h.xy, vec4(1.68, .05, 2.78, 1.67), .01, soft));
  c.rgb = mix(c.rgb, vec3(.620, .310, .036), padded(h.xy, vec4(3.25, .89, 3.71, 1.70), .10, soft)); c.rgb = mix(c.rgb, vec3(.400, .270, .120), 1. - smoothstep(.17, .19, length(h.xy - vec2(3.96, 1.74))));
  { float a = r.z > .001 ? (-.70 - p.z) / r.z : 60.; vec3 q = p + r * a; float on = padded(q.xy, vec4(-.62, .50, .88, 1.79), .02, soft); vec3 wood = mix(vec3(.170, .070, .028), vec3(.090, .036, .016), inside(q.y, 1.10, 1.16, .01)); wood = mix(wood, vec3(.560, .500, .400), inside(q.y, 1.065, 1.095, .006) * inside(q.x, -.52, .78, .01)); before(c, wood, on * step(0., a)); }
  float up = r.y > .001 ? (2.62 - p.y) / r.y : 60.; if (up < t) { vec3 q = p + r * up; float beam = smoothstep(.10, .14, abs(fract(q.x / .62 + .3) - .5) * .62); float under = 1. - smoothstep(.88, .92, q.x); c = mix(c, vec4(mix(vec3(.030, .014, .006), vec3(.095, .046, .019), beam), 1.), under); }
  float down = r.y < -.001 ? (.52 - p.y) / r.y : 60.; if (down < t) { vec3 q = p + r * down; vec3 board = vec3(.170, .080, .033) * (.8 + .3 * fract(floor(q.z / .11) * .618)); float rug = inside(q.x, -3.16, -.74, .02) * inside(q.z, -6.70, -3.90, .02), s = abs(q.z + 5.30); vec3 wool = ${te("oat")};
    ${K.map(([e,o,r])=>`wool = mix(wool, ${te(r)}, inside(s, ${e.toFixed(3)}, ${o.toFixed(3)}, .02));`).join(" ")} c = vec4(mix(board, wool * .62, rug), 1.); }
  if (r.z > .001) {
    vec3 q = p + r * ((-4.45 - p.z) / r.z); float side = abs(q.x + 1.925), roll = .74 + .26 * smoothstep(.96, 1.34, q.y); vec3 linen = vec3(.545, .372, .210);
    before(c, linen * .62, padded(q.xy, vec4(-2.695, .66, -1.155, 1.32), .03, soft)); vec2 in_ = vec2(side - .377, q.y - 1.18) / vec2(.367, .205); vec3 stuffed = linen * roll * (1. - .30 * smoothstep(.55, 1.05, max(abs(in_.x), abs(in_.y)))); float throw_ = inside(q.x, -2.555, -2.04, .006) * step(1.115, q.y);
    stuffed = mix(stuffed, mix(vec3(.075, .270, .205), vec3(.480, .270, .130), .8 * smoothstep(.030, .012, abs(q.y - 1.165))) * roll, throw_); before(c, stuffed, padded(vec2(side, q.y), vec4(.010, .96, .744, 1.385), .060, soft));
    q = p + r * ((-4.62 - p.z) / r.z); before(c, vec3(.560, .270, .040) * (.72 + .34 * smoothstep(.98, 1.24, q.y)), padded(q.xy, vec4(-1.62, .985, -1.21, 1.245), .035, soft)); vec2 ik = vec2(fract((q.x + 2.60) / .125) - .5, fract((q.y - .98) / .125) - .5); before(c, mix(vec3(.600, .520, .390), vec3(.130, .230, .300), .8 - .8 * smoothstep(.16, .40, abs(ik.x) * 1.5 + abs(ik.y))) * (.76 + .28 * smoothstep(.98, 1.30, q.y)), padded(q.xy, vec4(-2.63, .985, -2.24, 1.300), .035, soft));
    q = p + r * ((-5.085 - p.z) / r.z); before(c, linen * mix(.46, .86, smoothstep(.80, 1.0, q.y)), padded(vec2(side, q.y), vec4(.006, .820, .750, .985), .045, soft)); before(c, linen * .50, padded(q.xy, vec4(-2.83, .64, -1.02, .826), .02, soft)); before(c, linen * mix(.46, .80, smoothstep(.66, .92, q.y)), padded(vec2(side, q.y), vec4(.766, .62, .902, .950), .02, soft)); { float roll_ = length(vec2(side - .8335, q.y - .948)); before(c, linen * (.66 + .34 * smoothstep(.88, 1.04, q.y)) * (1. - .22 * smoothstep(.062, .096, roll_)), 1. - smoothstep(.099 - soft, .099 + soft, roll_)); }
    q = p + r * ((-5.10 - p.z) / r.z); before(c, vec3(.300, .135, .050), padded(q.xy, vec4(-.844, 1.030, -.396, 1.071), .01, soft)); before(c, vec3(.230, .100, .038), padded(vec2(abs(q.x + .620), q.y), vec4(.170, .53, .205, 1.04), .01, soft)); vec2 lamp = q.xy - vec2(-.620, 1.215); before(c, vec3(.760, .620, .420), 1. - smoothstep(.052, .062, length(lamp))); before(c, vec3(2.4, 1.5, .62), 1. - smoothstep(.010, .030, length((lamp - vec2(0., .115)) * vec2(1., .55)))); }
  { float a = r.y < -.001 ? (.910 - p.y) / r.y : 60.; vec3 q = p + r * a; before(c, vec3(.400, .185, .068) * (.86 + .20 * fract(floor(q.z / .15) * .618)), step(a, down) * inside(q.x, -2.40, -1.12, .006) * inside(q.z, -6.30, -5.54, .006)); a = r.z > .001 ? (-6.30 - p.z) / r.z : 60.; q = p + r * a; before(c, vec3(.240, .105, .040), step(a, down) * inside(q.x, -2.38, -1.14, .006) * inside(q.y, .76, .910, .004)); }
  return c;
}
`,oe={x_appliance:{from:-6.752,to:-6.785}},_e=({from:e,to:o})=>`if (vGlazeAt.z > ${_(e)} && vGlazeAt.x > 5.26 && vGlazeAt.x < 6.06 && vGlazeAt.y < .95) { vec2 in_ = min(vGlazeAt.xy - vec2(5.270, .186), vec2(6.050, .938) - vGlazeAt.xy); outgoingLight *= vec3(1.07, .985, .775) * mix(vec3(.93, .89, .82), vec3(1.), smoothstep(.0, .075, min(in_.x, in_.y))); }

        { vec2 rim_ = abs(vGlazeAt.xy - vec2(5.660, .460)) - vec2(.340, .220); float out_ = max(rim_.x, rim_.y); if (out_ < .012 && vGlazeAt.z > -6.7460) outgoingLight = min(outgoingLight, mix(vec3(.150, .108, .062), vec3(4.), max(smoothstep(.0008, .0060, out_), smoothstep(.0012, .0040, -out_) * step(-6.7318, vGlazeAt.z)))); }
        outgoingLight *= mix(vec3(1.), vec3(.0100, .0074, .0050), 1. - smoothstep(${_(o)}, ${_(e)}, vGlazeAt.z));`;function Ie(e,o,r=ue[e.name],v=1,d=null,p=he.has(e.name)){if(!r||e.userData.glazed)return e;e.userData.glazed=!0;let i=oe[e.name]?_e(oe[e.name]):"";e.userData.finish=(e.userData.finish?e.userData.finish+"-":"")+"glaze"+(d?"-batch":"")+(p?"-oiled":"")+(i?"-gap":""),r[3]&&e.color.multiplyScalar(r[3]);let u=e.onBeforeCompile,t=e.customProgramCacheKey?.bind(e),a=t?t():"",l={value:{x:r[0],y:r[1],z:r[2]||0,w:r[3]||1}},n=d&&{value:new Float32Array(d.flat(2))},m=d?`
        for (int i = 0; i < 4; i += 2) if (all(greaterThan(vGlazeAt, uPlain[i])) && all(lessThan(vGlazeAt, uPlain[i + 1]))) light = -1.;`:"";return e.onBeforeCompile=(s,c)=>{u?.call(e,s,c),s.uniforms.glazeInv=o,s.uniforms.uCoat=l,s.uniforms.uGlazeGain={value:v},n&&(s.uniforms.uPlain=n),s.vertexShader=`uniform mat4 glazeInv; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+s.vertexShader.replace("#include <project_vertex>",`
      { mat4 g = glazeInv * modelMatrix; vGlazeAt = (g * vec4(transformed, 1.)).xyz; vGlazeN = mat3(g) * normal; vGlazeEye = (glazeInv * vec4(cameraPosition, 1.)).xyz; }
      #include <project_vertex>`),s.fragmentShader=(n?`uniform vec3 uPlain[4];
`:"")+`uniform vec4 uCoat; uniform float uGlazeGain; varying vec3 vGlazeAt, vGlazeEye, vGlazeN;
`+be+(r[3]?qe:"")+s.fragmentShader.replace("#include <opaque_fragment>",`
      ${i}
      { vec3 coat = ${e.userData.coat||"uCoat.xyz"}, bend = fwidth(vGlazeN); float was = coat.y; coat.y = min(1., sqrt(coat.y * coat.y + min(.20, .5 * dot(bend, bend))));
        float light = dot(outgoingLight, vec3(.3, .6, .1));
        #if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
          light = max(light, dot(diffuse * vColor.rgb, vec3(.3, .6, .1)));
        #endif${m}
        ${r[3]?`vec4 kept = vec4(0.); float bare = 1.; { vec3 look = normalize(vGlazeAt - vGlazeEye), n = normalize(vGlazeN); if (dot(n, look) > 0.) n = -n; if (vGlazeAt.y > .6) { kept = darkRoom(vGlazeAt, reflect(look, n)); bare = 1. - kept.a; outgoingLight += kept.rgb * KEPT_WARM * (.24 + 1.2 * dot(kept.rgb, vec3(.333))) * (.026 + .5 * pow(1. - clamp(-dot(n, look), 0., 1.), 5.)) * uGlazeGain; } }
        `:""}        if (light >= 0.) outgoingLight += ${p?ge+" * ":""}glazed(vGlazeAt, vGlazeEye, vGlazeN, coat, light / uCoat.w) * ${r[3]?"bare * ":""}(uGlazeGain * (1. - fract(coat.z)) * was / max(coat.y, .001));
      }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${a}|glaze${d?"-batch":""}${p?"-oiled":""}${i?"-gap":""}`,e}var{sin:j,cos:Z,PI:le,min:re,max:$e,abs:ne,hypot:se,sqrt:we}=Math,ie=le*2,Ve=e=>{let o=j(e*127.1+311.7)*43758.5453;return o-Math.floor(o)},Pe=e=>(o,r)=>{let v=typeof e=="function"?e(r):e;return 1/we((Z(o)/v)**2+j(o)**2)},ce=(e,o=[.31,.17,.93])=>{let r=new M(...o),v=r.addScaledVector(e,-e.dot(r)).normalize();return[v,new M().crossVectors(e,v)]};function Be(){let e=[],o=[],r=[],v=[],d=[],p=t=>new M(...t),i={id:0,shift:t=>t,index:v,get count(){return e.length/3}};i.join=(t,a)=>{d.push([t,a])},i.put=(t,a,l,n)=>{let m=i.shift(t);return e.push(m[0],m[1],m[2]),o.push(a,l,n),r.push(i.id),e.length/3-1},i.net=(t,a,l)=>{let n=e.length/3;for(let m=0;m<=t;m++)for(let s=0;s<=a;s++)l(s/a,m/t,s,m);for(let m=0;m<t;m++)for(let s=0;s<a;s++){let c=n+m*(a+1)+s;v.push(c,c+1,c+a+2,c,c+a+2,c+a+1)}};let u=(t,a)=>{let l=e.length/3;for(let n=0;n<=t;n++)d.push([l+n*(a+1),l+n*(a+1)+a])};return i.turned=(t,a,l,n,m,s=null)=>{let c=p(a).normalize(),[x,h]=ce(c,ne(c.z)>.9?[1,0,0]:[0,0,1]),f=0;u(l.length-1,m),i.net(l.length-1,m,(z,g,b,y)=>{let[$,q,A]=l[y];!b&&y&&(f+=se($-l[y-1][0],q-l[y-1][1]));let S=z*ie,G=q*(s?s(S,y/(l.length-1)):1),w=Z(S)*G,H=j(S)*G;i.put([t[0]+c.x*$+x.x*w+h.x*H,t[1]+c.y*$+x.y*w+h.y*H,t[2]+c.z*$+x.z*w+h.z*H],z,f,A??n)})},i.cord=(t,a,l,n=6,m=null,s)=>{let c=t.length-1,x=new M,h=0,f=null;u(c,n),i.net(c,n,(z,g,b,y)=>{b||(x.copy(p(t[re(c,y+1)])).sub(p(t[$e(0,y-1)])).normalize(),f=ce(x,s),y&&(h+=se(...t[y].map((w,H)=>w-t[y-1][H]))));let $=z*ie,q=(typeof a=="function"?a(y/c):a)*(m?m($,y/c):1),A=Z($)*q,S=j($)*q,G=t[y];i.put([G[0]+f[0].x*A+f[1].x*S,G[1]+f[0].y*A+f[1].y*S,G[2]+f[0].z*A+f[1].z*S],z,h,l)})},i.blade=(t,a,l,n,m,s=0,c=2)=>{let x=p(t),h=p(a).sub(x),f=p(l).normalize(),z=new M().crossVectors(h,f).normalize();i.net(c,2,(g,b)=>{let y=n*j(le*re(1,b*.94+.03))**.8*(g*2-1),$=x.clone().addScaledVector(h,b).addScaledVector(f,y).addScaledVector(z,s*(4*b*(1-b))+ne(g*2-1)*n*.35);i.put($.toArray(),g,b,m)})},i.geometry=()=>P(i.shaping()),i.shaping=function*(){yield;let t=new J;t.setAttribute("position",new V(e,3)),t.setAttribute("made",new V(o,3)),t.setAttribute("own",new V(r,1)),t.setIndex(v),yield,t.computeVertexNormals(),yield;let a=t.attributes.normal,l=new M;for(let[n,m]of d)l.set(a.getX(n)+a.getX(m),a.getY(n)+a.getY(m),a.getZ(n)+a.getZ(m)),l.lengthSq()>.01&&(l.normalize(),a.setXYZ(n,l.x,l.y,l.z),a.setXYZ(m,l.x,l.y,l.z));return t.computeBoundingSphere(),t},i.mesh=(...t)=>P(i.making(...t)),i.making=function*(t,a,l,n,m){let s=yield*i.shaping(),c=new X({side:Y});c.name=a,c.userData.noTone=!0,c.customProgramCacheKey=()=>a,c.onBeforeCompile=h=>{h.uniforms.handInv=l,n.includes("uGlazeHour")&&(h.uniforms.uGlazeHour=ae),h.vertexShader=`uniform mat4 handInv; attribute vec3 made; attribute float own; varying vec4 vHand; varying vec3 vHandAt, vHandN, vHandEye;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vHand = vec4(made, own); vHandN = normal; vHandAt = position; vHandEye = (handInv * vec4(cameraPosition, 1.)).xyz;`),h.fragmentShader=`varying vec4 vHand; varying vec3 vHandAt, vHandN, vHandEye;
`+n+h.fragmentShader.replace("#include <color_fragment>",`
 diffuseColor.rgb = `+m+"(vHandAt, vHandEye, normalize(vHandN + vec3(0., .0001, 0.)), vHand);")};let x=new Q(s,c);return x.name=t,x},i}export{ke as a,Se as b,fe as c,Ge as d,Ae as e,W as f,Le as g,pe as h,Me as i,ge as j,Oe as k,ae as l,be as m,qe as n,Ie as o,Ve as p,Pe as q,ce as r,Be as s};
