import{Ca as P,D as ce,Fa as L,Ja as U,La as W,Ra as O,W as oe,ba as se,ea as C,h as Q,ia as N,ja as ae,k as X,m as K,ma as T,o as B,t as Z,ta as ie,w as ee,y as te}from"./chunk-EZHWHZDA.js";var Me=[-39.4,121.4],d={x0:28,x1:44,floor:1.6,loft:4.75,eaves:5.15,ridge:8.35,door:3.75,gap:[35.7,39.75],stair:[39.7,35.6],ladder:33.2,chimneys:[29.6,42.4],stack:9.55},y={x:70,top:14.1,limbs:[[70.2,75,4.95,.3],[64.9,69.9,6.75,.34],[70.1,75.6,8.6,.42],[65.6,69.9,10.4,.3],[70.1,73.7,12.15,.3],[67.9,72.2,14.1,.1]]},m={x0:12,x1:21.4,y:3.75,sag:.42},ge=[[39.2,47.4,15.3],[50.6,57,16.5],[60.4,66.6,15.9],[54.6,60,18.9],[46.6,53,21.2],[36.6,44.4,23.2]],be=[[93.7,.75],[96.7,.95],[99.9,.8],[103,1.05]],S={x0:-9.2,x1:3.9,y:.8},re={x0:-34.6,x1:-11.6,home:-12.2,half:1.55,y:.12},w={x0:-3,x1:92.6,top:28.6},_={x0:63.6,lip:97,pool:-3.05},$e=[24.4,1.45],q=c=>{let e=c.length,t=[],s=[];for(let o=0;o<e-1;o++)s.push((c[o+1][1]-c[o][1])/(c[o+1][0]-c[o][0]));t[0]=s[0],t[e-1]=s[e-2];for(let o=1;o<e-1;o++)t[o]=s[o-1]*s[o]<=0?0:2/(1/s[o-1]+1/s[o]);return o=>{if(o<=c[0][0])return c[0][1];if(o>=c[e-1][0])return c[e-1][1];let n=0,r=e-1;for(;r-n>1;){let u=n+r>>1;c[u][0]<=o?n=u:r=u}let a=c[r][0]-c[n][0],l=(o-c[n][0])/a,f=l*l,v=f*l;return(2*v-3*f+1)*c[n][1]+(v-2*f+l)*a*t[n]+(3*f-2*v)*c[r][1]+(v-f)*a*t[r]}},j=q([[-44,-7.6],[-34,-7.1],[-27,-6.7],[-21,-6.3],[-15,-4.7],[-10,-3.3],[-6,-2.1],[-3,-1.15],[0,-.3],[2,.3],[4.5,.85],[9,1.2],[14,1.35],[20,1.42],[26,1.45],[45,1.45],[50,1.5],[56,1.75],[62,2.05],[70,2.35],[76,2.05],[82,1.45],[86,.95],[89,.35],[91,-.35],[93.5,-1.6],[97,-3.1]]),ke=q([[96,-5.35],[99,-5.45],[103,-5.8],[110,-6.7],[118,-7.2],[130,-7.4]]),Te=c=>c<_.lip?j(c):ke(c),Se=q([[63.2,-2],[64.4,-2.35],[72,-2.45],[73.4,-2.7],[75.4,-4.6],[80,-5.2],[97,-5.35]]),le=q([[63.2,-1.6],[64.2,-.2],[67,.55],[70,.75],[74,.3],[78,-1.5],[81,-3.3],[90,-3.45],[97,-3.3]]),I=(c,e)=>c>_.x0&&c<_.lip&&e<(j(c)+Math.min(le(c),j(c)-.2))/2,ze=(c,e)=>I(c,e)?Se(c):Te(c),De=(c,e)=>I(c,e)?le(c):1/0,He=(c,e)=>I(c,e)?_.pool:0,Ae=c=>{let e=Math.abs((c-(w.x0+w.x1)/2)/((w.x1-w.x0)/2));return w.top*(1-e**2.1)+.35},Ce=(c,e,t,s)=>o=>e+(s-e)*(o-c)/(t-c);function Ke(){let c=[],e=(a,l,f,v,u)=>{let h={kind:a,x0:l,x1:f,y:typeof v=="function"?v:()=>v,...u};return c.push(h),h};e("deck",S.x0,S.x1,S.y);let t=d;e("floor",t.x0-.7,t.x1+.7,t.floor),e("floor",t.x0+.25,t.gap[0],t.loft),e("floor",t.gap[1],t.x1-.25,t.loft),e("stair",t.stair[1],t.stair[0],Ce(t.stair[1],t.loft,t.stair[0],t.floor),{up:!0}),e("roof",t.x0+.2,t.x1-.2,t.ridge);for(let a of t.chimneys)e("stack",a-.55,a+.55,t.stack);e("soft",29,31.9,t.loft+.62),e("wood",41,42.6,t.floor+.8),e("wood",29.2,31.4,t.floor+.92),e("soft",40.9,43.4,t.loft+.55),e("basket",13.3,14.3,1.9),e("wood",9.4,10.5,2),e("wood",48.6,49.7,2.15),e("stone",52.2,54.8,2.35),e("bench",60.7,63.1,2.62),e("log",84.9,87.2,1.52);for(let[a,l,f,v]of y.limbs){let u=a<y.x&&l>y.x;e("limb",a,l,u?h=>f-v*Math.abs(h-y.x):h=>f+v*Math.abs(h-y.x)/5)}for(let[a,l,f]of ge){let v=(a+l)/2,u=(l-a)/2;e("cloud",a,l,h=>f-.3*((h-v)/u)**4+.1*Math.sin(h*1.9+f))}let s=e("rope",m.x0,m.x1,0,{d:0,v:0,at:16.7});s.y=a=>Le(s,a);let o=be.map(([a,l])=>{let f=e("pad",a-l,a+l,0,{d:0,v:0,cx:a});return f.y=()=>.1-f.d,f}),n=e("boat",0,0,0,{x:re.home,v:0,d:0,dv:0,tilt:0});n.y=()=>re.y-n.d;let r=e("arc",w.x0,w.x1,Ae,{off:!0});return{all:c,rope:s,pads:o,boat:n,arc:r}}function Le(c,e){let t=(e-m.x0)/(m.x1-m.x0);if(t<=0||t>=1)return m.y;let s=Math.min(.97,Math.max(.03,(c.at-m.x0)/(m.x1-m.x0)));return m.y-m.sag*4*t*(1-t)-c.d*(t<s?t/s:(1-t)/(1-s))}var Be=[{kind:"ladder",x:d.ladder,y0:d.loft,y1:d.ridge,r:.55},{kind:"trunk",x:y.x,y0:2.35,y1:y.top,r:.75},{kind:"root",x:y.x,y0:-2.45,y1:2.35,r:.7},{kind:"ladder",x:S.x0+.35,y0:-2.2,y1:S.y,r:.5}],Ne=[[d.x0,d.door,d.ridge-.4],[d.x1,d.door,d.ridge-.4]],Pe=[{x:d.chimneys[1],r:.95,y0:d.stack-.2,y1:17.2,v:5.2,kind:"smoke"},{x:108.5,r:.9,y0:-7,y1:-.8,v:4.2,kind:"spring"}],Ue=[{x:-8.5,r:.75,face:-1,wide:.8},{x:61.9,r:1.1,face:1,wide:.72,lift:.57},{x:86.1,r:1,face:1,wide:.76,lift:.55},{x:70.2,r:1.3,y:14,face:1,wide:.62},{x:40.5,r:2.6,y:23.2,face:-1,wide:.6},{x:36,r:5.4,y:8.35,face:-1,wide:.78},{x:30.6,r:1.1,y:5.37,face:1,wide:1},{x:44.8,r:4,y:28,face:1,wide:.55}],R=[{name:"madder",c:11883066,x:17.2,y:4.55},{name:"orange",c:14060618,x:29.6,y:10.65},{name:"gold",c:15123046,x:42.2,y:6.35},{name:"leaf",c:9152092,x:70.2,y:16.1},{name:"lake",c:6267803,x:-21.4,y:-5.2},{name:"indigo",c:5930414,x:65.7,y:-1.35},{name:"plum",c:9857167,x:39.4,y:24.4}],We=(1<<R.length)-1;var i={PLAIN:0,ROUND:1,TURF:2,LEAF:3,CLOUD:4,LAKE:5,ROOF:6,PLASTER:7,WOOD:8,SEA:9,SKY:10,GLOW:11,HEM:12,CLOTH:13,BLADE:14,VEIL:15,ROOM:16,ROCK:17,ARC:18,WALL:19,GLASS:20,FAR:21,BRICK:22,SMOKE:23,FIRE:24},fe=`
attribute vec4 aCol; attribute vec4 aK;
uniform float uT; uniform vec4 uBody; uniform float uGust;
varying vec2 vW, vUv; varying vec4 vCol; flat varying vec4 vK;
void main() {
  vec2 p = position.xy; float s = aK.z;
  if (s > 0.) {
    float ph = p.x * .9 + aK.y * 6.3; p.x += s * (.16 * sin(uT * 1.25 + ph) + .09 * sin(uT * 2.9 + ph * 1.7) + .10 * uGust);
    vec2 d = p - uBody.xy - vec2(0., .45); float near = exp(-dot(d, d) * 1.5) * min(s, 1.1);
    p.x += near * (d.x < 0. ? -1. : 1.) * .42 + near * uBody.z * .035; p.y -= near * .30;
  }
  vW = p; vUv = uv; vCol = aCol; vK = aK; gl_Position = projectionMatrix * viewMatrix * vec4(p, 0., 1.);
}`,Oe=`
float h1(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float n2(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(h1(i), h1(i + vec2(1., 0.)), u.x), mix(h1(i + vec2(0., 1.)), h1(i + 1.), u.x), u.y); }
float fb(vec2 p) { return .55 * n2(p) + .30 * n2(p * 2.1 + 7.) + .15 * n2(p * 4.3 + 3.); }

float hatch(vec2 w) { float row = floor(w.y / ST); return h1(vec2(row, floor((w.x + h1(vec2(row, 7.)) * 9.) / (ST * 5.)))) * .8 + .2 * h1(floor(w / ST)); }
float steps(float v, float n, vec2 w) { return floor(clamp(v, 0., 1.) * n + .15 + .7 * hatch(w)) / n; }
vec3 ramp4(vec3 a, vec3 b, vec3 c, vec3 d, float t) { t = clamp(t, 0., 1.) * 3.; return t < 1. ? mix(a, b, t) : t < 2. ? mix(b, c, t - 1.) : mix(c, d, t - 2.); }
`,ne=`
precision highp float;
uniform float uT, uHour, uHigh, uOpen, uNight; uniform vec4 uBody; uniform float uLife[7]; uniform vec3 uBand[7]; uniform vec2 uSun; uniform vec3 uLamp[5];
varying vec2 vW, vUv; varying vec4 vCol; flat varying vec4 vK;
${Oe}
vec3 skyAt(float e, vec2 w) {
  float t = steps((e + uHigh * 7.) / 21., 16., vec2(w.x + (abs(fract(w.x * .8) - .5) - .25) * 2., w.y)) * 21.;
  vec3 c = mix(vec3(.93, .72, .50), vec3(.83, .73, .60), smoothstep(0., 1.4, t)); c = mix(c, vec3(.55, .67, .66), smoothstep(1., 3.4, t)); c = mix(c, vec3(.36, .55, .62), smoothstep(3., 6.4, t));
  c = mix(c, vec3(.25, .43, .56), smoothstep(6., 10.5, t)); c = mix(c, vec3(.17, .31, .46), smoothstep(10., 16., t)); c = mix(c, vec3(.11, .20, .35), smoothstep(15., 24., t));
  vec3 late = mix(vec3(.98, .66, .38), vec3(.86, .58, .47), smoothstep(0., 1.8, t)); late = mix(late, vec3(.60, .53, .57), smoothstep(1.4, 4.2, t)); late = mix(late, vec3(.35, .45, .57), smoothstep(3.6, 8., t)); late = mix(late, vec3(.18, .28, .44), smoothstep(7.4, 15., t));
  c = mix(c, late, uHour); return mix(c, c * vec3(.42, .46, .66), uNight * smoothstep(-2., 6., e));
}
vec3 greens(float t) { return t < .25 ? mix(vec3(.13, .23, .20), vec3(.20, .33, .23), t * 4.) : t < .5 ? mix(vec3(.20, .33, .23), vec3(.34, .46, .24), t * 4. - 1.) : t < .75 ? mix(vec3(.34, .46, .24), vec3(.52, .58, .28), t * 4. - 2.) : mix(vec3(.52, .58, .28), vec3(.77, .75, .38), t * 4. - 3.); }
vec3 lakeAt(vec2 w) {
  float d = -w.y, t = steps(d / 9., 12., w); vec3 c = mix(vec3(.44, .69, .66), vec3(.22, .49, .55), smoothstep(0., .30, t)); c = mix(c, vec3(.13, .33, .44), smoothstep(.24, .62, t)); c = mix(c, vec3(.08, .19, .31), smoothstep(.6, 1.05, t));
  float beam = n2(vec2((w.x + d * .55) * .55 + uT * .03, uT * .10)) * n2(vec2((w.x + d * .55) * 1.7 - uT * .05, 3. + uT * .07));
  c += vec3(.30, .32, .22) * smoothstep(.30, .62, beam) * exp(-d * .28) * .62 * step(.25, hatch(w + 3.));
  float row = floor(d / (ST * 2.)), dash = h1(vec2(row, floor((w.x + uT * (.10 + .1 * h1(vec2(row, 2.))) + 9. * h1(vec2(row, 5.))) * (.8 + 1.4 * h1(vec2(row, 8.)))))); c = mix(c, c * 1.10 + .012, step(.84, dash)); c = mix(c, c * .94, step(dash, .14));
  float hill = -5.3 - 1.1 * n2(vec2(w.x * .16, 4.)) + .5 * n2(vec2(w.x * .7, 9.)); c = mix(c, c * vec3(.74, .82, .86), step(w.y, hill) * .8); hill -= .9 * n2(vec2(w.x * .3 + 20., 1.)) + .1; return mix(c, c * vec3(.72, .8, .86), step(w.y, hill) * .8);
}
void main() {
  vec2 w = vW, uv_ = vUv; int kind = int(vK.x + .5); float seed = vK.y, glow = vK.w, a = vCol.a; vec3 c = vCol.rgb, day = mix(vec3(1.02, 1., .98), vec3(1.08, .93, .80), uHour) * mix(vec3(1.), vec3(.50, .55, .78), uNight);
  float g = h1(floor(w / ST) + seed);
  if (kind == ${i.PLAIN}) { c *= .96 + .08 * g; }
  else if (kind == ${i.ROUND}) {
    float v = uv_.y; c *= mix(.66, 1.16, steps(v, 5., w)); c *= .95 + .10 * g; }
  else if (kind == ${i.BLADE}) { c = mix(c * vec3(.50, .62, .66), c, smoothstep(.0, .75, uv_.y)); c *= .92 + .16 * h1(vec2(seed * 71., 3.)); }
  else if (kind == ${i.TURF}) {
    float d = uv_.y, top = w.y + d, n = fb(w * vec2(.9, 1.6)), tooth = (abs(fract(w.x * 1.9) - .5) - .25) * .16 + .22 * (n2(vec2(w.x * 2.6, 3.)) - .5); float q = d + tooth;
    vec3 soil = ramp4(vec3(.47, .33, .23), vec3(.37, .25, .20), vec3(.27, .19, .19), vec3(.16, .14, .19), steps((d - .8) / 7.5 + .16 * (n - .5), 9., w));
    float lay = d + .5 * n2(vec2(w.x * .25, 2.)) * 2.; soil *= 1. + .10 * (step(.5, fract(lay * .62)) - .5) + .12 * (step(.78, h1(vec2(floor(w.y / (ST * 2.)), floor(w.x * 1.3 + h1(vec2(floor(w.y / (ST * 2.)), 1.)) * 8.)))) - .3);
    vec2 sc = vec2(1.2, 1.15), ce = floor(w * sc), at = fract(w * sc) - .5; vec2 r = vec2(h1(ce + 3.), h1(ce + 9.)); float has = step(.70, h1(ce + 21.)) * smoothstep(1., 1.5, d); vec2 e = (at - (r - .5) * .5 * (1. - r.y * r.y)) / sc; float rad = .07 + .17 * r.y * r.y; float st = length(e * vec2(.8, 1.25)) - rad * (.9 + .2 * n2(w * 5.));
    if (st < 0. && has > 0.) { vec3 sto = mix(vec3(.45, .41, .39), vec3(.56, .47, .38), r.x); soil = sto * mix(.62, 1.10, steps(.55 + e.y / rad * .6 - e.x / rad * .25, 4., w)); } else if (st < ST * 1.3 && has > 0.) soil *= .68;
    vec3 turf = greens(.80 - steps(q / .8, 6., w) * .74 + .07 * (n - .5));
    c = q < .78 ? turf : soil;
    if (q >= .78 && q < 1.0) c = soil * .72;
    float hang = step(.72, h1(vec2(floor(w.x / ST), 4.))) * (.25 + .9 * h1(vec2(floor(w.x / ST), 8.))); if (d > .7 && d < .85 + hang) c = mix(c, vec3(.50, .47, .30), .55);
    float beach = (1. - smoothstep(.36, .84, top + .22 * (n - .5))) * (1. - smoothstep(.7, 1.5, d + .5 * (n - .5))); if (beach > hatch(w) * .9 + .04) { vec3 sand = mix(vec3(.79, .68, .50), vec3(.63, .50, .37), steps(d / .9 + .3 * (n - .5), 5., w)); float peb = h1(floor(w / (ST * 2.)) + 5.); sand *= peb > .93 ? 1.14 : peb < .08 ? .78 : 1.; c = sand; }
    float wetly = smoothstep(.2, -1.2, top); if (wetly > 0.) { float dp = clamp(-top / 7., 0., 1.); c = mix(c, c * vec3(.55, .80, .86), wetly * (.35 + .5 * dp)); c = mix(c, vec3(.12, .25, .34), (.30 * dp + .12) * wetly); if (d < .10 + .06 * n && top < .05) c *= 1.22; }
    if (d < ST * 1.6 && top > .7) c = mix(c, vec3(.83, .79, .42), .38);
  } else if (kind == ${i.LEAF}) {
    float r = length(uv_), lump = n2(w * 2.7 + seed) * .24 + n2(w * 7. + seed * 3.) * .26; float edge = 1.02 - lump; if (r > edge) discard;
    vec2 leaf = w * vec2(5.2, 6.4) + seed; leaf.x += .5 * step(.5, fract(leaf.y * .5)); float dab = h1(floor(leaf)); if (r > edge - .16 && dab < .42) discard;
    float lit = c.g * 1.12 - .06 + .30 * dot(uv_, vec2(.52, .74)) + .22 * (dab - .5) + .16 * (n2(w * 1.6 + seed) - .5); vec2 lf = fract(leaf); lit -= .07 * step(.74, lf.x);
    c = greens(steps(lit, 10., w));
  } else if (kind == ${i.CLOUD}) {
    float r = length(uv_), ang = atan(uv_.y, uv_.x), knob = abs(sin(ang * 2.5 + seed * 4.)) * .6 + abs(sin(ang * 5.5 + seed * 7.)) * .4, edge = .80 + .17 * knob + .05 * n2(w * 6. + seed); if (r > edge) discard;
    if (w.y < -vK.z + .10 * sin(w.x * 1.7 + seed) + .22 * (n2(vec2(w.x * 2.3, seed)) - .5)) discard;
    vec2 e = uv_ / edge; float z = sqrt(max(0., 1. - dot(e, e))), h = vCol.r + uv_.y * vCol.g, l = dot(vec3(e, z), normalize(vec3(.46, .66, .34)));
    vec2 q = w * vec2(2.1, 2.8) + seed; float curl = abs(n2(q) - .5) * 1.2 + abs(n2(q * 2.3) - .5) * .8;
    float t = h * .80 + l * .34 - .13 + (curl - .34) * .34; t = mix(t, t + .16, smoothstep(.62, .98, r / edge) * step(.1, e.x + e.y)); t = steps(t, 10., w);
    vec3 noon = t < .5 ? ramp4(vec3(.46, .47, .59), vec3(.60, .56, .63), vec3(.80, .68, .66), vec3(.95, .83, .72), t * 2.) : mix(vec3(.95, .83, .72), vec3(1., .97, .90), t * 2. - 1.);
    vec3 late = t < .5 ? ramp4(vec3(.36, .35, .51), vec3(.54, .42, .53), vec3(.83, .53, .48), vec3(.97, .69, .48), t * 2.) : mix(vec3(.97, .69, .48), vec3(1., .90, .72), t * 2. - 1.);
    c = mix(noon, late, uHour); c = mix(c, skyAt(5., w), vCol.b); c = mix(c, c * vec3(.50, .54, .80), uNight * .9); day = vec3(1.); glow = 0.;
  } else if (kind == ${i.LAKE}) { c = lakeAt(w); day = mix(vec3(1.), vec3(.55, .62, .85), uNight); }
  else if (kind == ${i.ROOF}) {
    vec2 q = uv_ / vec2(.40, .33); float row = floor(q.y); q.x += .5 * mod(row, 2.); vec2 id = floor(q), f = fract(q); float lip = .16 * (1. - pow(abs(f.x - .5) * 2., 2.)); float hh = h1(id + seed), under = 1. - smoothstep(lip, lip + .16, 1. - f.y);
    c = mix(vec3(.72, .37, .21), vec3(.86, .53, .30), hh); if (hh > .86) c = vec3(.60, .30, .20); if (hh < .10) c = vec3(.90, .64, .40); c *= .80 + .32 * (1. - f.y) + .10 * (n2(w * 1.1) - .5);
    c *= f.y < .13 ? .62 : 1.; if (abs(f.x) < .10) c *= .76; float moss = fb(w * vec2(.7, 1.1) + 40.); if (moss > .66) c = mix(c, vec3(.50, .52, .28), .55 * step(.4, h1(floor(w / ST) + 2.)));
    c *= 1. + .16 * steps(uv_.y / 3.2, 5., w);
  } else if (kind == ${i.PLASTER}) {
    float n = fb(w * vec2(1.1, 1.7) + 5.), t = steps(n, 7., w); c *= .84 + .26 * t; vec2 ce = floor(w * vec2(1.6, 2.6) + vec2(.5 * mod(floor(w.y * 2.6), 2.), 0.)); float bare = smoothstep(.60, .70, fb(w * .55 + 11.));
    if (bare > .5) { vec2 at = fract(w * vec2(1.6, 2.6) + vec2(.5 * mod(floor(w.y * 2.6), 2.), 0.)); float j = min(min(at.x, 1. - at.x) / 1.6, min(at.y, 1. - at.y) / 2.6); c = j < .035 ? c * .74 : c * (.80 + .20 * h1(ce)); }
    c = mix(c, vec3(.46, .50, .33), .55 * step(.35 + hatch(w) * .8, 1. - (w.y - 1.45) / .75 + .3 * n)); c *= 1. - .30 * step(uv_.y, .34 + .10 * (hatch(w) - .5));
  } else if (kind == ${i.ROOM}) {
    float n = fb(w * vec2(1.3, 2.) + 5.), l = .30; for (int i = 0; i < 5; i++) { vec2 d = (w - uLamp[i].xy) / uLamp[i].z; l += .74 * exp(-dot(d, d) * 1.6); }
    c = c * ramp4(vec3(.44, .36, .40), vec3(.68, .55, .47), vec3(.95, .80, .60), vec3(1.14, 1.01, .78), steps(l * .80 + .10 * (n - .5), 9., w)); day = vec3(1.); }
  else if (kind == ${i.WOOD}) {
    float bd = floor(uv_.y / .24), id = h1(vec2(bd, seed)), gr = n2(vec2(uv_.x * 1.6 + id * 30., uv_.y * 22.)), j = fract(uv_.y / .24); c *= .82 + .22 * id + .22 * (steps(gr, 5., w) - .5); if (j < ST / .24) c *= .66; if (fract(uv_.x / 2.3 + id * 7.) < ST * 1.1 / 2.3) c *= .66; }
  else if (kind == ${i.SEA}) {
    float v = max(-w.y, 0.), z = log2(1. + v * 2.2), row = floor(z * 6.5), hr = h1(vec2(row, 3.)), len = .35 + v * .50, dash = h1(vec2(row, floor((w.x + hr * 40. + uT * .05 * (hr + .4)) / len)));
    float re = n2(vec2(w.x * .23 + 7., 1.)) * .6 + .4 * n2(vec2(w.x * .7, 4.)); float t = steps(clamp(v / 4.6, 0., 1.), 10., w);
    vec3 far = mix(vec3(.62, .58, .56), vec3(.86, .61, .42), uHour), mid = mix(vec3(.36, .54, .58), vec3(.47, .48, .53), uHour), deep = mix(vec3(.21, .41, .48), vec3(.22, .33, .44), uHour);
    c = mix(far, mid, smoothstep(0., .22, t)); c = mix(c, deep, smoothstep(.2, .8, t)); c = mix(c, mix(vec3(.80, .70, .62), vec3(.93, .66, .47), uHour), smoothstep(.52, .86, re) * .55 * exp(-v * .45) * step(.35, dash));
    c *= dash > .78 ? 1.12 : dash < .20 ? .90 : 1.; float road = abs(w.x - uSun.x) / (.34 + v * .42); if (road < 1. && dash > .34 + .5 * road) c = mix(c, vec3(1., .80, .50), .80 - .4 * road);
    c = mix(c, c * vec3(.40, .46, .70), uNight); day = vec3(1.); }
  else if (kind == ${i.SKY}) {
    c = skyAt(w.y, w); vec2 s = w - uSun; float d = length(s), ray = .5 + .5 * sin(atan(s.y, s.x) * 24.); if (d < .62) c = mix(vec3(1., .84, .52), vec3(1., .95, .78), step(d, .46)); else { float hl = exp(-(d - .62) * mix(.55, .34, uHour)) * (.8 + .2 * ray * step(d, 2.4)); c = mix(c, vec3(1., .78, .48), .62 * steps(hl, 8., w)); }
    float st = h1(floor(w / (ST * 2.)) + 77.), seen = clamp(uNight + (uHigh - .55) * .9, 0., 1.) * smoothstep(2., 9., w.y); if (st > .9965) c = mix(c, vec3(.98, .93, .78), seen * (.55 + .45 * sin(uT * (1. + st * 300. - 298.) + st * 9e3)));
    day = vec3(1.); }
  else if (kind == ${i.FAR}) { c = mix(c, skyAt(.5, w), .45); c *= .93 + .14 * steps(fb(w * vec2(.8, 2.4)), 4., w); c = mix(c, c * vec3(.5, .55, .8), uNight); day = vec3(1.); }
  else if (kind == ${i.GLOW}) { float d = length(uv_); a *= steps(pow(clamp(1. - d, 0., 1.), 1.7), 9., w); if (a < .01) discard; gl_FragColor = vec4(c * a, a * .35); return; }
  else if (kind == ${i.HEM}) {
    vec2 far = uv_; float edge = min(far.x, far.y), run = far.x < far.y ? w.y : w.x, cell = (fract(run / 2.4 + .5) - .5) * 2.4; vec3 rust = vec3(.62, .30, .20), navy = vec3(.19, .25, .36), cream = vec3(.78, .70, .57), ochre = vec3(.72, .52, .27); vec2 d = vec2(cell, edge - 1.5); float m = abs(d.x) + abs(d.y), s = abs(abs(d.x) - 1.2) + abs(d.y);
    c = rust; if (m < 1.0) c = cream; if (m < .74) c = navy; if (m < .42) c = ochre; if (m < .16) c = rust; if (s < .28) c = cream; if (s < .12) c = navy; if (edge > 2.56) c = navy; if (abs(edge - 2.49) < .09) c = cream; if (edge < .36) c = navy; if (abs(edge - .48) < .09) c = ochre; c *= .90 + .16 * h1(vec2(floor(w.y / ST), 7.)) ; day = vec3(1.); }
  else if (kind == ${i.CLOTH}) {
    float p = floor(seed); vec2 q = uv_; vec3 b = c * vec3(.62, .60, .66); if (p < 1.5) { if (fract(q.y * 3.) < .28) c = b; } else if (p < 2.5) { c = mix(c, b, .5 * step(.5, fract(q.x * 2.4)) + .5 * step(.5, fract(q.y * 2.4))); } else if (p < 3.5) { vec2 f = abs(fract(q * 2.2) - .5); if (f.x + f.y < .24) c = b; if (f.x + f.y < .10) c = vec3(.90, .80, .58); }
    else if (p < 4.5) { vec2 id = floor(q * 2.3); float k = h1(id + 3.); c = k < .25 ? vec3(.70, .36, .27) : k < .5 ? vec3(.80, .66, .42) : k < .75 ? vec3(.36, .47, .54) : vec3(.86, .80, .68); vec2 f = fract(q * 2.3); if (min(f.x, f.y) < .12) c *= .72; } else if (p < 5.5) { if (length(fract(q * 3.) - .5) < .2) c = mix(c, vec3(1., .95, .84), .8); }
    c *= .82 + .30 * steps(.5 + .5 * sin(q.x * 7. + w.y * 1.4 + uT * vK.z * 0.), 4., w) * step(.5, fract(seed) * 2.) + (.1 - .1 * step(.5, fract(seed) * 2.)); c *= .96 + .07 * g; }
  else if (kind == ${i.VEIL}) {
    float lvl = vK.y, s = lvl + .035 * sin(w.x * 2.1 + uT * 1.4) + .025 * sin(w.x * 5.3 - uT * 2.1) + .09 * exp(-pow(w.x - uBody.x, 2.) * .8) * sin((w.x - uBody.x) * 7. - uT * 6.) * uBody.w; if (w.y > s) discard; float d = s - w.y;
    c = mix(vec3(.36, .62, .62), vec3(.12, .30, .42), smoothstep(0., 6., d)); a = .17 + .16 * smoothstep(1., 7., d); float dash = h1(vec2(floor(d / (ST * 2.)), floor(w.x * 1.1 + uT * .18 + h1(vec2(floor(d / (ST * 2.)), 1.)) * 6.)));
    if (d < ST * 2.) { c = vec3(.90, .92, .82); a = .82; } else if (d < .42 && dash > .66) { c = vec3(.74, .86, .80); a = .45; } }
  else if (kind == ${i.ROCK}) {
    float n = fb(w * vec2(1.2, 1.9) + seed), l = .12; for (int i = 3; i < 5; i++) { vec2 d = (w - uLamp[i].xy) / uLamp[i].z; l += .7 * exp(-dot(d, d)); } float rim = min(uv_.x, uv_.y) + .22 * (n2(w * 1.7) - .5), crack = step(.86, 1. - abs(n2(w * vec2(1.1, 1.7) + n) - .5) * 7.) ; l += .16 * (1. - smoothstep(.0, .5, rim));
    c = ramp4(vec3(.13, .15, .24), vec3(.22, .25, .34), vec3(.38, .40, .43), vec3(.62, .62, .52), steps(l + .42 * (n - .42), 10., w)); c *= 1. - .25 * crack; day = vec3(1.); }
  else if (kind == ${i.ARC}) { float b = clamp(uv_.y, 0., .999) * 7.; int i = int(b); float f = fract(b), along = vCol.r; float on = uLife[i]; if (along > on * 1.02 - .02 * h1(vec2(float(i), 3.))) discard; c = uBand[i]; float all = uLife[0] * uLife[1] * uLife[2] * uLife[3] * uLife[4] * uLife[5] * uLife[6]; a = mix(.60, 1., all);
    c *= .92 + .16 * step(.5, fract(uv_.x * .9 + float(i) * .37)); if (f < .12) c *= .82; c += vec3(.25, .22, .14) * all * smoothstep(.86, 1., sin(uv_.x * .35 - uT * .9 + float(i) * .25)); day = mix(vec3(1.), vec3(.8, .82, .95), uNight); }
  else if (kind == ${i.WALL}) { float n = fb(w * .35); c = vec3(.60, .48, .36) * (.78 + .24 * steps(n, 6., w)); c *= 1. - .55 * steps(clamp(1. - uv_.x / 1.6, 0., 1.), 8., w); day = vec3(1.); }
  else if (kind == ${i.GLASS}) { float t = uv_.x + uv_.y; c = mix(c, c * 1.5 + .08, step(.62, fract(t * 1.4 + .2)) * .5); vec3 lampy = vec3(.98, .78, .44); c = mix(c, lampy, clamp(uHour * .55 + uNight, 0., 1.) * (.62 + .3 * uv_.y)); day = vec3(1.); }
  else if (kind == ${i.BRICK}) { vec2 q = w * vec2(2.6, 4.6); q.x += .5 * mod(floor(q.y), 2.); vec2 f = fract(q); c *= .82 + .30 * h1(floor(q)); if (f.x < .12 || f.y < .2) c *= .70; c *= .88 + .22 * uv_.x; }
  else if (kind == ${i.SMOKE}) { float r = length(uv_), e = 1. - .35 * n2(w * 2.2 + seed * 7. + uT * .3); if (r > e) discard; float t = steps(.62 + .5 * uv_.y + .3 * uv_.x + .5 * (n2(w * 1.8 - uT * .2 + seed) - .5), 6., w); c = mix(vec3(.70, .64, .70), c, t); a *= .5 + .5 * step(hatch(w + 5.), 1.25 - r / e); }
  else if (kind == ${i.FIRE}) { float n = n2(vec2(uv_.x * 5. + seed, uv_.y * 3. - uT * 3.2)), h = (1. - uv_.y) - abs(uv_.x) * .9 - .55 * n; if (h < .0) discard; c = h > .42 ? vec3(1., .92, .62) : h > .2 ? vec3(1., .70, .30) : vec3(.90, .42, .18); glow = 1.; }

  if (vK.w < -.5) { float d = length((w - uBody.xy - vec2(0., 1.)) * vec2(1., 1.15)) / 24.; if (uOpen * 1.35 > d + .34 * h1(floor(w / (ST * 2.)) + 9.) && uOpen > .001) discard; if (uOpen * 1.35 > d + .34 * h1(floor(w / (ST * 2.)) + 9.) - .05 && uOpen > .001) c = mix(c, vec3(.96, .86, .62), .6); glow = 0.; }
  c *= mix(day, vec3(1.), clamp(glow, 0., 1.));
  gl_FragColor = vec4(c * a, a);
}`;var b=.046,A=[45,5],Y={sky:[.025,.05,1,2],far:[.09,.1,1,2],near:[.3,.24,1,5],isle:[1,1,1,5],live:[1,1,.5,5],front:[1,1,1,5]},g=Object.keys(Y),G=g.length,ve=1.75,{floor:de,ceil:E,min:k,max:_e}=Math,qe=`
precision highp float; precision highp int;
uniform sampler2D tCloth[${G}]; uniform vec4 uAt[${G}]; uniform vec4 uO[${G}]; uniform vec2 uMid; uniform float uPx, uFade, uDive; uniform vec3 uRipple, uDusk;
out vec4 outColor;
float h1(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }

float thread(vec2 q, float px, float silk) {
  vec2 c = floor(q), f = q - c; float own = h1(c), hank = h1(vec2(c.y, 7.)); float s = 1. + (own - .5) * .075 * silk + (hank - .5) * .060 * silk;
  float near = smoothstep(1.8, 4.6, px); if (near <= 0.) return s;
  float over = fract((q.x + floor(mod(c.y, 2.))) * .5), x = over * 2. - 1.; float bead = 1. - x * x; float round_ = 1. - pow(abs(f.y - .5) * 2., 2.6);
  float lit = (f.y - .46) * .34 + (bead - .62) * .20 + (round_ - .74) * .34; s += near * lit * silk;
  float fine = smoothstep(9., 22., px); if (fine > 0.) { float fib = h1(vec2(floor((f.y + .16 * sin(over * 3.14)) * 9.) + c.y * 9., floor(q.x * 1.5 + own))); s += fine * (.17 * (fib - .5) - .30 * smoothstep(.72, 1., abs(f.y - .5) * 2.) - .16 * smoothstep(.78, 1., abs(x))); }
  return s; }
float shade(sampler2D t, vec4 o, vec2 q, vec2 by, float lod) { return textureLod(t, (q - o.xy + by) * o.zw, lod).a; }
void main() {
  vec2 p = gl_FragCoord.xy - uMid; if (uRipple.y > 0.) { float r = length(p) * uRipple.z, w = r - uRipple.x; p += normalize(p + .001) * sin(w * 9.) * exp(-w * w * 3.) * uRipple.y / uRipple.z; }
  vec3 acc = vec3(0.); float left = 1.;
  { vec2 q = uAt[5].xy + p * uAt[5].z; vec4 c = texelFetch(tCloth[5], ivec2(floor(q) - uO[5].xy), 0); if (c.a > .004) { acc = c.rgb * thread(q, uPx, 1.); left = 1. - c.a; } }
  vec2 q = uAt[3].xy + p * uAt[3].z; float sh = 0.;
  if (left > .01) { vec2 k = uAt[4].xy + p * uAt[4].z; vec4 c = texelFetch(tCloth[4], ivec2(floor(k) - uO[4].xy), 0); if (c.a > .004) { float s = shade(tCloth[5], uO[5], q, vec2(-1.6, 2.4), 1.5); acc += left * c.rgb * thread(k, uPx * .5, .8) * (1. - .30 * s * step(.9, s)); left *= 1. - c.a; } }
  if (left > .01) { vec4 c = texelFetch(tCloth[3], ivec2(floor(q) - uO[3].xy), 0); if (c.a > .004) {
      vec2 k = uAt[4].xy + p * uAt[4].z; float s = max(.34 * shade(tCloth[4], uO[4], k, vec2(-3., 4.), 2.), .30 * smoothstep(.5, 1., shade(tCloth[5], uO[5], q, vec2(-2., 3.), 1.7)));
      acc += left * c.rgb * thread(q, uPx, 1.) * (1. - s); left *= 1. - c.a; } }
  if (left > .01) { float s = .26 * shade(tCloth[3], uO[3], q, vec2(-3.5, 5.), 2.4) + .10 * shade(tCloth[4], uO[4], uAt[4].xy + p * uAt[4].z, vec2(-9., 13.), 3.); vec2 k = uAt[2].xy + p * uAt[2].z; vec4 c = texelFetch(tCloth[2], ivec2(floor(k) - uO[2].xy), 0); if (c.a > .004) { acc += left * c.rgb * thread(k, uPx, .8) * (1. - s); left *= 1. - c.a; }
    if (left > .01) { s = max(s, .20 * shade(tCloth[2], uO[2], k, vec2(-4., 6.), 2.6)); vec2 j = uAt[1].xy + p * uAt[1].z; c = texelFetch(tCloth[1], ivec2(floor(j) - uO[1].xy), 0); if (c.a > .004) { acc += left * c.rgb * thread(j, uPx, .72) * (1. - s); left *= 1. - c.a; }
      if (left > .01) { s = max(s, .14 * shade(tCloth[1], uO[1], j, vec2(-4., 6.), 2.8)); j = uAt[0].xy + p * uAt[0].z; c = texelFetch(tCloth[0], ivec2(floor(j) - uO[0].xy), 0); acc += left * c.rgb * thread(j, uPx, .66) * (1. - s); } } }
  vec2 v = p / uMid; acc *= 1. - .16 * dot(v, v) * dot(v, v) * .5; acc *= uDusk;
  outColor = vec4(acc, uFade);
}`,Re=new ie,Ee="void main() { gl_Position = vec4(position.xy, 0., 1.); }",Fe="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",ue=class{constructor(e){this.r=e,this.eye={x:A[0],y:A[1],zoom:1,dive:1},this.sized="",this.targets={},this.scenes={},this.cam=new W(-1,1,1,-1,-1,1),this.u={uT:{value:0},uBody:{value:new N},uGust:{value:0},uHour:{value:0},uHigh:{value:0},uOpen:{value:0},uNight:{value:0},uLife:{value:R.map(()=>0)},uSun:{value:new C(48.4,1.5)},uBand:{value:R.map(({c:o})=>new T((o>>16)/255,(o>>8&255)/255,(o&255)/255))},uLamp:{value:[0,0,0,0,0].map(()=>new T(0,0,1))}};let t=o=>new L({name:"scroll-dyes",uniforms:{...this.u,ST:{value:o}},vertexShader:fe,fragmentShader:ne.replace("uniform float uT,","uniform float ST, uT,"),transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:X,blendSrc:K,blendDst:B,blendSrcAlpha:K,blendDstAlpha:B,toneMapped:!1});this.dye=t(b),this.silk=t(b/2);for(let o of g)this.scenes[o]=Object.assign(new O,{matrixAutoUpdate:!1});let s=()=>g.map(()=>new N);this.lay=new L({name:"scroll-lay",glslVersion:se,uniforms:{tCloth:{value:g.map(()=>null)},uAt:{value:s()},uO:{value:s()},uMid:{value:new C},uPx:{value:1},uFade:{value:1},uDive:{value:0},uRipple:{value:new T},uDusk:{value:new T(1,1,1)}},vertexShader:Ee,fragmentShader:qe,depthTest:!1,depthWrite:!1,blending:Q,toneMapped:!1}),this.quad=new P(new U(2,2),this.lay),this.quad.frustumCulled=!1,this.screen=new O,this.screen.add(this.quad),this.last=new C}add(e,t){return t.renderOrder=this.scenes[e].children.length,this.scenes[e].add(t),t}fit(e,t,s){let o=`${e} ${t} ${s}`;if(o===this.sized)return;this.sized=o,this.w=e,this.h=t,this.ratio=s;let n=k(e,t*1.15);this.css=_e(1.62,k(n/215,5))*(e>t?1:.98),this.cols=E(e/this.css*ve)+6,this.rows=E(t/this.css*ve)+6;for(let r of g){let a=1/Y[r][2],l=this.cols*a,f=this.rows*a,v=this.targets[r];if(v){v.setSize(l,f);continue}this.targets[r]=new ae(l,f,{format:ce,colorSpace:oe,depthBuffer:!1,samples:r==="sky"?0:4,magFilter:Z,minFilter:r==="sky"?ee:te,generateMipmaps:r!=="sky"}),this.targets[r].texture.name="scroll "+r}}get span(){let e=this.css/b*this.eye.zoom;return[this.w/e,this.h/e]}draw(e=null){let{r:t,eye:s,cam:o}=this,n=this.lay.uniforms,r=this.css/b*s.zoom*s.dive,a=this.w/r,l=this.h/r,f=t.autoClear,v=this.w*this.ratio,u=this.h*this.ratio;t.autoClear=!1;let h=t.getClearColor(Re),pe=t.getClearAlpha();t.setClearColor(0,0),g.forEach((F,M)=>{let[xe,me,ye,we]=Y[F],p=b*ye,V=A[0]+(s.x-A[0])*xe,J=we+(s.y-A[1])*me,x=this.targets[F],$=k(x.width,E(a/p)+5),z=k(x.height,E(l/p)+5),D=de((V-a/2)/p)-2,H=de((J-l/2)/p)-2;n.uAt.value[M].set(V/p,J/p,1/(r*p*this.ratio),0),n.uO.value[M].set(D,H,1/x.width,1/x.height),n.tCloth.value[M]=x.texture,o.left=D*p,o.right=(D+$)*p,o.bottom=H*p,o.top=(H+z)*p,o.updateProjectionMatrix(),x.viewport.set(0,0,$,z),x.scissor.set(0,0,k(x.width,$+16),k(x.height,z+16)),x.scissorTest=!0,t.setRenderTarget(x),t.clear(!0,!1,!1),t.render(this.scenes[F],o)}),n.uMid.value.set(v/2,u/2),n.uPx.value=r*b*this.ratio,t.setRenderTarget(e),t.render(this.screen,o),t.autoClear=f,t.setClearColor(h,pe)}materials(){return[this.dye,this.silk,this.lay]}async warm(){let{r:e}=this,t=[],s=e.getRenderTarget();for(let o of["isle","live"])e.setRenderTarget(this.targets[o]),t.push(e.compileAsync(this.scenes[o],this.cam));e.setRenderTarget(null),t.push(e.compileAsync(this.screen,this.cam)),e.setRenderTarget(s),await Promise.all(t)}dispose(){for(let e of g)this.targets[e]?.dispose(),this.scenes[e].traverse(t=>t.geometry?.dispose()),this.scenes[e].clear();this.quad.geometry.dispose();for(let e of this.materials())e.dispose();this.targets={},this.sized=""}},he=class{constructor(e){this.r=e,this.m=new L({name:"scroll-veil",uniforms:{t:{value:null},a:{value:1}},vertexShader:Fe,fragmentShader:"varying vec2 vUv; uniform sampler2D t; uniform float a; void main() { gl_FragColor = vec4(texture2D(t, vUv).rgb, a); }",transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.scene=new O,this.mesh=new P(new U(2,2),this.m),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.cam=new W(-1,1,1,-1,-1,1)}draw(e){let t=this.r,s=t.autoClear;t.autoClear=!1,this.m.uniforms.a.value=e,t.setRenderTarget(null),t.render(this.scene,this.cam),t.autoClear=s}dispose(){this.mesh.geometry.dispose(),this.m.dispose(),this.m.uniforms.t.value?.dispose()}};export{i as a,Me as b,d as c,y as d,m as e,ge as f,S as g,re as h,w as i,_ as j,$e as k,Te as l,Se as m,le as n,I as o,ze as p,De as q,He as r,Ae as s,Ke as t,Le as u,Be as v,Ne as w,Pe as x,Ue as y,R as z,We as A,ue as B,he as C};
