import{c as Jt,d as Qt,e as te,p as Gt,q as $t,r as Ot,z as ee}from"./chunk-HDNLGRJM.js";import{a as Kt,f as yt}from"./chunk-RI5BW4AO.js";import{Ca as _t,Ga as bt,Ha as zt,Ia as Ct,ia as Xt,sa as gt,ta as Zt}from"./chunk-JSTL4IB7.js";var qt=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],oe=[3.215,3.375],kt=[3.24,3.296],ue=.112,Se=({foot:c,lean:n},x)=>[c[0]+n[0]*(x-c[1]),c[2]+n[1]*(x-c[1])],lt=c=>c.toFixed(4),se=({foot:c,lean:n})=>`vec2(${lt(c[0])}, ${lt(c[2])}) + vec2(${lt(n[0])}, ${lt(n[1])}) * (p.y - ${lt(c[1])})`,Ae=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 p) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${se(qt[1])} : ${se(qt[0])}); float r = length(d), up = p.y - (second > .5 ? ${lt(qt[1].ground)} : ${lt(qt[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${lt(ue)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${lt(oe[0])}, p.y) * step(p.y, ${lt(oe[1])}) * smoothstep(.081, .085, r);
  if (inLash > .5) {
    float lay = sin((turn * 44. + p.y * 58.) * 6.2831853), seen = 1. - smoothstep(.0022, .0060, px);
    return c * vec3(.965, .92, .84) * (1. + seen * (.20 * lay - .10));
  }

  float h = p.y + second * 3.7, sway = wRound(vec2(turn * 4., h * 1.3), 4.), t = turn + .012 * (sway - .5), dab = .66 * wRound(vec2(t * 15., h * 2.1), 15.) + .34 * wRound(vec2(t * 34., h * 4.6 + 9.), 34.), hair = mix(.5, wRound(vec2(t * 96., h * 9.), 96.), 1. - smoothstep(.0012, .0045, px));
  float t2 = t + .013; vec2 out_ = d / max(r, .001); float edge = .66 * wRound(vec2(t2 * 15., h * 2.1), 15.) + .34 * wRound(vec2(t2 * 34., h * 4.6 + 9.), 34.) - dab, faces = dot(out_, vec2(.866, .500));
  float soft = .012 + 8. * px, cleft = 1. - smoothstep(.375 - soft, .375 + soft, dab), pale = smoothstep(.54 - 2. * soft, .54 + 2. * soft, dab);
  vec3 k = c; float lum = dot(k, vec3(.3, .55, .15));
  k = mix(k * vec3(.80, .66, .52), vec3(lum) * vec3(.98, .90, .78), .22 + .34 * pale + .30 * (sway - .3)); k *= mix(.82, 1.17, pale) * (1. + .16 * (hair - .5)); k = mix(k, k * vec3(.46, .40, .46), .80 * cleft);
  k *= 1. + clamp(2.6 * edge * dot(vec2(-out_.y, out_.x), vec2(.866, .500)), -.20, .24); k *= mix(vec3(.76, .79, .92), vec3(1.12, 1.03, .90), smoothstep(-.45, .65, faces));
  k *= 1. - .42 * exp(-max(${lt(kt[0])} - p.y, 0.) / .016) * step(p.y, ${lt((kt[0]+kt[1])/2)}) - .20 * exp(-max(p.y - ${lt(kt[1])}, 0.) / .007) * step(${lt((kt[0]+kt[1])/2)}, p.y);
  k = mix(k, vec3(lum) * vec3(1.42, 1.22, .94), .62 * smoothstep(3.40, 3.56, p.y + .10 * (dab - .5)));

  float g1 = wRound(vec2(t * 26. + .8 * sway, h * 1.7 + 5.), 26.), g2 = wRound(vec2(t * 58., h * 2.9 + 21.), 58.), fine = 1. - smoothstep(.0016, .0052, px), wide = max(.0007, .55 * px);
  float s1 = abs(fract(g1 * 3.) - .5) * .0072, s2 = abs(g2 - .5) * .0100, ink = max(1. - smoothstep(wide * .5, wide * 1.7, s1), .75 * (1. - smoothstep(wide * .5, wide * 1.6, s2)));
  k *= 1. - .30 * fine * ink * (.45 + .55 * smoothstep(.25, .6, wRound(vec2(t * 9., h * 5.), 9.))); k *= 1. + .13 * fine * smoothstep(.62, .80, g2) * pale;

  float col = floor(round_ * 9.), row = floor(p.y / .83 + .5 * mod(col, 2.)); vec2 id = vec2(col + 11. * second, row);
  float some = wHash(id + 3.1), where = wHash(id + 7.7), len = .13 + .24 * wHash(id + 1.3), along = fract(p.y / .83 + .5 * mod(col, 2.)), taper = clamp(1. - abs(along - .5) / len, 0., 1.);
  float off = ((fract(round_ * 9.) - .28 - .44 * where) / 9. + .0040 * sin(p.y * 19. + 40. * some)) * 6.2831853 * .078, half_ = .0034 * sqrt(taper) * step(.42, some);
  float w = max(px * .7, .0004), split = (1. - smoothstep(half_ - w, half_ + w, abs(off))) * step(.0003, half_) * min(1., half_ / w), lip = (1. - smoothstep(0., .003 + w, abs(off - half_ - .002))) * step(.0003, half_);
  k *= 1. + .16 * lip; k *= 1. - .74 * split;

  float lee = smoothstep(-.1, .9, dot(d / max(r, .001), normalize(vec2(-.55, -.83)))), patch_ = .62 * wRound(vec2(turn * 7., h * 9.), 7.) + .22 * wRound(vec2(turn * 21., h * 26.), 21.);
  float damp = 1. - smoothstep(.10, .62, up + .20 * (sway - .5) + .10 * (patch_ - .4)); k *= mix(vec3(1.), vec3(.36, .36, .28), damp);
  k = mix(k, vec3(.060, .078, .018) * (.6 + 1.1 * patch_), .75 * damp * smoothstep(.34, .60, patch_ + .18 * lee));

  float top_ = smoothstep(.70, .90, abs(normalize(cross(dx, dy)).y)) * step(3.3, p.y);
  float ring = .5 + .5 * sin(r * 460. + 2. * sin(turn * 6.2831853 * 3.)), ray = smoothstep(.93, .99, cos(turn * 6.2831853 * 5. + 9. * r)) * smoothstep(.006, .03, r);
  k = mix(k, vec3(lum) * vec3(.74, .69, .60) * (1. + (.26 * ring - .13) * (1. - smoothstep(.0012, .003, px))) * (1. - .6 * ray), top_);
  return clamp(k, 0., 1.);
}
`;function Re(c,n){let x=[],s=[],y=new gt,l=t=>.6436*(t.x+1.75)-.7654*(t.z+4.387),u=-1/0;if(c.traverse(t=>{if(!t.isMesh||!t.geometry.attributes.position?.array)return;let b=t.material?.name||"";if(b===n.materials.roofPaint1||b===n.materials.roofPaint2){t.updateWorldMatrix(!0,!1);let i=t.geometry.attributes.position,d=t.matrixWorld,m=d.elements,_=m[1]===0&&m[9]===0;if(x.push({p:i,world:d,upright:_}),_)for(let q=0;q<i.count;q++)u=Math.max(u,i.getY(q)*m[5]+m[13]);else for(let q=0;q<i.count;q++)u=Math.max(u,y.fromBufferAttribute(i,q).applyMatrix4(d).y)}else b.startsWith(n.prefixes.houseChimney)&&(t.updateWorldMatrix(!0,!1),s.push(l(new Zt().setFromObject(t).getCenter(y))))}),!Number.isFinite(u))return null;let e=[],w=[],p=u-.08,r=1/0,h=-1/0;for(let{p:t,world:b,upright:i}of x){let d=b.elements;for(let m=0;m<t.count;m++){if(i&&t.getY(m)*d[5]+d[13]<=p||(y.fromBufferAttribute(t,m).applyMatrix4(b),y.y<=p))continue;let _=l(y);e.push({x:y.x,y:y.y,z:y.z,a:_}),r=Math.min(r,_),h=Math.max(h,_)}}for(let t=r+.8;t<=h-.8;t+=.3){if(s.some(m=>Math.abs(m-t)<1))continue;let b=new gt,i=0,d=-1/0;for(let m of e)Math.abs(m.a-t)>=.06||(b.add(m),d=Math.max(d,m.y),i++);i&&w.push(b.divideScalar(i).setY(d))}return{spots:w,yaw:Math.atan2(.7654,.6436)}}var re=`
float wsHash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wsNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); vec2 e = vec2(0., 1.);
  return mix(mix(mix(wsHash(i), wsHash(i + e.yxx), u.x), mix(wsHash(i + e.xyx), wsHash(i + e.yyx), u.x), u.y), mix(mix(wsHash(i + e.xxy), wsHash(i + e.yxy), u.x), mix(wsHash(i + e.xyy), wsHash(i + 1.), u.x), u.y), u.z); }
`;var{sin:St,cos:Rt,PI:Bt,max:ce,sqrt:xe}=Math,At=2*Bt;function Nt(c){let n=[],x=c()*At,s=(l,u,e)=>{let w=xe(1-u*u);n.push([w*Rt(l),u,w*St(l),e])};s(x,.9+.08*c(),.68+.13*c());let y=6+Math.floor(c()*1.99);for(let l=0;l<y;l++)s(x+(l+.7*(c()-.5))/y*At,-.02+.32*c(),.8+.18*c());for(let l=0;l<4;l++)s(x+.6+(l+.8*(c()-.5))/4*At,.48+.24*c(),.77+.11*c());for(let l=0;l<2;l++)s(c()*At,.05+.8*c(),.9+.06*c());return n}function ve(c,n,x,s,y=15){let l=0,u=0,e=0;for(let[w,p,r,h]of c){let t=ce(0,(w*n+p*x+r*s)/h);l+=t**y,t>u?(e=u,u=t):t>e&&(e=t)}return[l**(-1/y),ce(0,1-(u-e)/u/.1)]}var ie=-.06;function Ht(c,n,x,s,y,l){let u=(p,r,h)=>{let t=Rt(r)*Rt(p),b=St(r),i=Rt(r)*St(p),[d,m]=ve(c,t,b,i),_=1+.012*St(9*t+5*b+c[0][3]*40)*St(7*i-8*b+c[1][3]*50);y(t*d*_,b*d*_,i*d*_,m,h)};for(let p=0;p<x;p++)for(let r=0;r<n;r++)u((r+p%2*.5)/n*At,ie+(Bt/2-ie)*p/x,p);u(0,Bt/2,x);for(let p=0;p+1<x;p++)for(let r=0;r<n;r++){let h=(r+1)%n,t=s+p*n;p%2?l.push(t+r,t+n+r,t+n+h,t+r,t+n+h,t+h):l.push(t+r,t+n+r,t+h,t+h,t+n+r,t+n+h)}let e=s+(x-1)*n,w=s+x*n;for(let p=0;p<n;p++)l.push(e+p,w,e+(p+1)%n)}var ne=`

#ifdef CRAG_SHORE
#define CRAG_LAP .04
#define CRAG_FOAM .55
#else
#define CRAG_LAP .20
#define CRAG_FOAM .9
#endif

vec3 cragDabs(vec3 q) {
  vec3 base = floor(q - .5); float d1 = 9., d2 = 9., h1 = 0., h2 = 0.;
  for (int k = 0; k < 8; k++) { vec3 c = base + vec3(float(k & 1), float((k >> 1) & 1), float(k >> 2)); float h = wsHash(c), g = wsHash(c.zxy + 7.7); vec3 to = q - c - .5 - .62 * (vec3(h, g, fract(h * 7.13 + g * 3.7)) - .5); float d = dot(to, to);
    if (d < d1) { d2 = d1; h2 = h1; d1 = d; h1 = h; } else if (d < d2) { d2 = d; h2 = h; } }
  return vec3(h1, h2, sqrt(d2) - sqrt(d1));
}

float cragPick(vec2 two, float over, float k) { return mix(fract(two.x * k), fract(two.y * k), over); }
float cragSome(vec2 two, float over, float k, float t) { return mix(step(t, fract(two.x * k)), step(t, fract(two.y * k)), over); }
vec3 cragPaint(vec3 p, vec3 n, vec3 m, float dry, float foot) {
  float small = 1. - smoothstep(.050, .068, m.y), id = m.x * 91., px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0010, .0034, px); vec3 q = p + id;
  float cloud = wsNoise(q * vec3(6.5, 9., 6.5)), hair = close > 0. ? wsNoise(q * vec3(90., 430., 90.)) - .5 : 0.;

  float kind = fract(m.x * 7.31); kind = mix(kind, kind < .74 ? .20 : .90, small);
  vec3 body = (kind < .48 ? vec3(.700, .625, .500) : kind < .78 ? vec3(.665, .645, .585) : vec3(.700, .560, .470)) * (.92 + .16 * fract(m.x * 5.3)); body = mix(body, vec3(.780, .690, .550), .55 * small);

  float size = m.y * mix(.27, .52, small) + .003, held = 1. - smoothstep(.22, .60, px / size); vec3 dab = vec3(.5, .5, 1.);
  if (held > 0.) dab = cragDabs((q + .16 * size * (vec3(wsNoise(q / size * 2.7), wsNoise(q / size * 2.3 + 9.), cloud) - .5)) / (size * vec3(1.25, .80, 1.25)));
  float over = .5 * (1. - smoothstep(0., 1.4 * px / size, dab.z)), h = mix(.5, mix(dab.x, dab.y, over), held);

  float fsize = size * .36, fheld = 1. - smoothstep(.20, .50, px / fsize); vec3 fdab = vec3(.5, .5, 1.); if (fheld > 0.) fdab = cragDabs((q + .22 * fsize * (wsNoise(q / fsize * 1.9) - .5)) / (fsize * vec3(1.5, .66, 1.5)) + 19.);
  float fover = .5 * (1. - smoothstep(0., 1.4 * px / fsize, fdab.z)), fh = mix(.5, mix(fdab.x, fdab.y, fover), fheld), some = cragSome(dab.xy, over, 17.3, .42);

  float sun = dot(n, vec3(.840, .242, .485)) + .46 * max(n.y, 0.), L = sun + mix(.26, .62, small) * (h - .5) + .10 * (cloud - .5) + .20 * small + .22 * (fh - .5) * some, w = .035 + 1.6 * (1. - held) * .2;
  float lit = smoothstep(.27 - w, .27 + w, L), high = smoothstep(.74 - w, .74 + w, L), low = 1. - smoothstep(-.10 - w, -.10 + w, L);
  vec3 c = body * mix(mix(vec3(.850, .815, .830), vec3(.960, .930, .930), small), vec3(1.12, 1.08, 1.0), lit); c *= mix(vec3(1.), vec3(.470, .460, .590), low * (1. - .4 * small)); c *= mix(vec3(1.), vec3(.50, .47, .56), .85 * held * (1. - lit) * (1. - small) * cragSome(dab.xy, over, 29.7, .64));
  c *= mix(vec3(1.), vec3(1.200, 1.170, 1.080), high);
  c *= 1. + held * (.17 - .06 * small) * (cragPick(dab.xy, over, 5.7) - .5);
  c *= 1. + fheld * (.10 + .16 * some) * (cragPick(fdab.xy, fover, 7.9) - .5); c = mix(c, c * mix(vec3(.90, .96, 1.10), vec3(1.10, 1.0, .88), cragSome(fdab.xy, fover, 5.3, .5)), .75 * fheld * cragSome(fdab.xy, fover, 11.9, .62));
  c *= 1. + .20 * hair * close;

  float grain = 1. - smoothstep(.0011, .0026, px); if (grain > 0.) { float g1 = wsNoise(q * 118. + 3.), g2 = wsNoise(q * 260. + 17.); c = mix(c, c * vec3(.72, .68, .70), .75 * grain * (smoothstep(.785, .815, g1) + smoothstep(.83, .86, g2))); c = mix(c, c * vec3(1.24, 1.22, 1.18), .8 * grain * smoothstep(.215, .185, g1)); }

  float along = dot(q, normalize(vec3(sin(id * 2.3), .55, cos(id * 3.1)))) - id * .37 + .030 * (cloud - .5) + .005 * (wsNoise(q * 31.) - .5), vein_ = abs(mod(along, .19) - .095), wide = .0030 * smoothstep(.32, .52, wsNoise(q * 14. + 3.)), has = fract(m.x * 11.7);
  float vein = near * (1. - small) * (1. - smoothstep(wide, wide + .0006 + .7 * px, vein_)) * step(.0004, wide); c = mix(c, mix(vec3(.560, .560, .600), vec3(.880, .820, .700), lit), .80 * vein * step(.66, has)); c *= 1. - .48 * vein * step(has, .30);

  float worn_ = near * smoothstep(.62 - w, .62 + w, m.z + .7 * (cragPick(dab.xy, over, 3.3) - .5)) * smoothstep(-.1, .2, n.y); c = mix(c, mix(vec3(.500, .500, .550), vec3(.930, .840, .690), lit), .42 * worn_);

  float moss = step(.62, fract(m.x * 3.7)) * (1. - small) * smoothstep(.55, .65 + .2 * (1. - held), .24 * cragPick(dab.xy, over, 13.7) + .30 * cragPick(fdab.xy, fover, 13.7) + .50 * wsNoise(q * 11.) - 1.2 * foot + .10 + .22 * (1. - smoothstep(.015, .055, dry))) * smoothstep(.03, .05, dry); c = mix(c, mix(vec3(.150, .190, .070), vec3(.340, .370, .120), lit) * (.72 + .56 * cragPick(fdab.xy, fover, 4.1)), .88 * moss);

  float crust = near * (1. - small) * smoothstep(.04, .06, dry) * smoothstep(.76, .84, .55 * cragPick(fdab.xy, fover, 23.1) + .60 * wsNoise(q * 15. + 40.)); c = mix(c, mix(vec3(.560, .580, .450), vec3(.690, .500, .220), step(.62, wsNoise(q * 7. + 5.))) * mix(.80, 1.12, lit), .62 * crust * fheld);

  float k = .0006 + .7 * px, edge = dry - .012 * (cloud - .5) - .006 * (wsNoise(q * 30.) - .5), wet = 1. - smoothstep(.013 - k, .013 + k, edge); c *= 1. + .13 * (1. - wet) * (1. - smoothstep(.020 - k, .020 + k, edge)) * near;
  c = mix(c, c * mix(vec3(.44, .46, .48), vec3(.72, .72, .72), small), wet);
  float ring = max(.0040, .55 * px) * smoothstep(.50, .62, wsNoise(vec3(q.xz * 21., id))); c = mix(c, vec3(.860, .855, .800), .80 * near * step(.0004, ring) * (1. - smoothstep(ring, ring + k, abs(dry - .003))));

  float back = (1. - lit) * (1. - wet) * (1. - smoothstep(.24 * m.y - k * 3., .24 * m.y + k * 3. + .004, foot + .05 * m.y * (h - .5))); c += vec3(.075, .056, .034) * back + vec3(.018, .026, .030) * (1. - lit) * (1. - smoothstep(.0, .12, dry));

  return c * mix(.55, 1., smoothstep(-.002, mix(.016, .20 * m.y, small) + px, foot + .008 * (cloud - .5) * (1. - small)));
}



vec3 cragContact(vec3 p, float t, float lee, float lake) {
  float px = max(length(fwidth(p.xz)), .00005); if (px > .016) discard;
  float edge = t + .13 * (wsNoise(vec3(p.xz * 47., 4.)) - .5) + .07 * (wsNoise(vec3(p.xz * 130., 6.)) - .5);
  float some = wsNoise(vec3(p.xz * 26., 13.)), thick = .034 * smoothstep(.62, .74, some) * smoothstep(.10, .45, lake); if (thick > .004 && abs(t - .86 + .16 * (wsNoise(vec3(p.xz * 11., 8.)) - .5)) < thick) return vec3(.640, .610, .540);
  if (edge > .90 * smoothstep(-.02, .22, lee)) discard;
  return mix(vec3(.185, .130, .092), vec3(.300, .215, .145), step(.70 - .16 * lee, edge));
}
vec3 cragHollow(vec3 p, float t, float lee, float sea, float dry) {
  if (dry < -.003) discard; float px = max(length(fwidth(p.xz)), .00005); if (px > .012) discard;
  float k = clamp(12. * px, .02, .3), rough = wsNoise(vec3(p.xz * 19., 2.)) - .5, slow = wsNoise(vec3(p.xz * 6.5, 21.)) - .5, fine = wsNoise(vec3(p.xz * 61., 5.)) - .5, edge = t + .20 * rough + .10 * fine, over = smoothstep(-.0005, .0070, dry);
  float line = (.050 + .10 * slow) * smoothstep(.02, .30, lee + .30 * slow) - .26 * (1. - smoothstep(.02, .30, lee + .30 * slow)), shade = .52 * smoothstep(.26, .70, lee) * over, scoop = (.62 + .5 * slow) * smoothstep(.40, .95, sea + .5 * slow) * over;
  float foot_ = 1. - smoothstep(line - k, line + k, t + .10 * fine), shade_ = step(.02, shade) * (1. - smoothstep(shade - k, shade + k, edge + .34 * t * (wsNoise(vec3(p.x * 95. - p.z * 55., p.x * 26. + p.z * 45., 8.)) - .45))), scoop_ = step(.02, scoop) * (1. - smoothstep(scoop - k, scoop + k, edge));

  float torn = wsNoise(vec3(p.xz * 27., 9.)), light = .20 * smoothstep(.47, .66, torn) * (.5 + wsNoise(vec3(p.xz * 83., 4.))), foam = step(.02, light) * (1. - smoothstep(light - k, light + k, abs(t - CRAG_LAP + .4 * (.26 * rough + .16 * fine)))) * (1. - smoothstep(.0012, .0022, dry)) * smoothstep(.30, .62, sea) * (1. - shade_);
  if (max(max(dry < .0004 ? 0. : max(foot_, shade_), scoop_ * step(.0004, dry)), foam) < .5) discard;
  vec3 c = mix(vec3(.470, .325, .195), vec3(.525, .365, .215), step(.5, wsNoise(vec3(p.x * 34. + p.z * 21., p.z * 9. - p.x * 15., 3.))));
  c = mix(c, vec3(.372, .262, .172), shade_); c = mix(c, vec3(.150, .100, .078), foot_); return mix(c, vec3(.880, .870, .800), CRAG_FOAM * foam);
}
`;var le=`

const vec3 SHORE_SUN = vec3(.840, .242, .485);

float shoreLichen(vec3 q, float px, out float tone, out float heart) {
  const float S = .034; vec3 at = q / S, base = floor(at - .5); float best = 0.; tone = 0.; heart = 0.;
  for (int k = 0; k < 8; k++) { vec3 c = base + vec3(float(k & 1), float((k >> 1) & 1), float(k >> 2)); float h = wsHash(c + 31.7); if (h > .55) continue;
    float g = wsHash(c.yzx + 3.1), rr = (.10 + .24 * fract(h * 37.1 / .55)) * S; vec3 v = (at - c - .5 - .55 * (vec3(g, fract(g * 9.7), fract(h * 23.3)) - .5)) * S; float d = length(v);

    float lobe = rr * (1. + .55 * (wsNoise(v / max(d, 1e-5) * 3.6 + h * 40.) - .5) + .30 * (wsNoise(v / max(d, 1e-5) * 9. + g * 30.) - .5)), aa = .7 * px + .0003, in_ = 1. - smoothstep(lobe - aa, lobe + aa, d);
    if (in_ > best) { best = in_; tone = fract(g * 5.3 + h * 11.); heart = 1. - smoothstep(.30 * lobe, .62 * lobe, d); } }
  return best;
}
vec3 shorePaint(vec3 p, vec3 n, vec3 m, float dry, float foot) {
  float small = 1. - smoothstep(.050, .068, m.y), id = m.x * 91., px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0010, .0034, px); vec3 q = p + id;
  float cloud = wsNoise(q * vec3(6.5, 9., 6.5)), hair = close > 0. ? wsNoise(q * vec3(90., 430., 90.)) - .5 : 0.;

  float kind = fract(m.x * 7.31); vec3 body = (kind < .55 ? vec3(.665, .615, .535) : kind < .84 ? vec3(.670, .645, .595) : vec3(.680, .605, .540)) * (.93 + .14 * fract(m.x * 5.3)); body = mix(body, vec3(.700, .665, .590), .5 * small);

  float size = m.y * mix(.27, .52, small) + .003, held = 1. - smoothstep(.22, .60, px / size); vec3 dab = vec3(.5, .5, 1.);
  if (held > 0.) dab = cragDabs((q + .16 * size * (vec3(wsNoise(q / size * 2.7), wsNoise(q / size * 2.3 + 9.), cloud) - .5)) / (size * vec3(1.25, .80, 1.25)));
  float over = .5 * (1. - smoothstep(0., 1.4 * px / size, dab.z)), h = mix(.5, mix(dab.x, dab.y, over), held);
  float fsize = size * .36, fheld = 1. - smoothstep(.20, .50, px / fsize); vec3 fdab = vec3(.5, .5, 1.); if (fheld > 0.) fdab = cragDabs((q + .22 * fsize * (wsNoise(q / fsize * 1.9) - .5)) / (fsize * vec3(1.5, .66, 1.5)) + 19.);
  float fover = .5 * (1. - smoothstep(0., 1.4 * px / fsize, fdab.z)), fh = mix(.5, mix(fdab.x, fdab.y, fover), fheld), some = cragSome(dab.xy, over, 17.3, .42);

  float sun = dot(n, SHORE_SUN) + .46 * max(n.y, 0.), L = sun + mix(.24, .55, small) * (h - .5) + .10 * (cloud - .5) + .18 * small + .20 * (fh - .5) * some, w = .035 + .32 * (1. - held);
  float lit = smoothstep(.27 - w, .27 + w, L), high = smoothstep(.76 - w, .76 + w, L), low = 1. - smoothstep(-.08 - w, -.08 + w, L);
  vec3 c = body * mix(vec3(.840, .845, .895), vec3(1.13, 1.07, .950), lit); c *= mix(vec3(1.), vec3(.700, .740, .870), low * (1. - .35 * small)); c *= mix(vec3(1.), vec3(1.10, 1.08, 1.02), high);
  c *= 1. + held * (.16 - .05 * small) * (cragPick(dab.xy, over, 5.7) - .5);
  c *= 1. + fheld * (.09 + .14 * some) * (cragPick(fdab.xy, fover, 7.9) - .5); c = mix(c, c * mix(vec3(.93, .97, 1.07), vec3(1.07, 1.0, .91), cragSome(fdab.xy, fover, 5.3, .5)), .6 * fheld * cragSome(fdab.xy, fover, 11.9, .62));
  c *= 1. + .14 * hair * close;

  float grain = 1. - smoothstep(.0011, .0026, px); if (grain > 0.) { float g1 = wsNoise(q * 118. + 3.), g2 = wsNoise(q * 260. + 17.); c = mix(c, c * vec3(.80, .78, .80), .6 * grain * (smoothstep(.785, .815, g1) + smoothstep(.83, .86, g2))); c = mix(c, c * vec3(1.16, 1.14, 1.10), .6 * grain * smoothstep(.215, .185, g1)); }

  float along = dot(q, normalize(vec3(sin(id * 2.3), .55, cos(id * 3.1)))) - id * .37 + .030 * (cloud - .5) + .005 * (wsNoise(q * 31.) - .5), vein_ = abs(mod(along, .19) - .095), wide = .0026 * smoothstep(.32, .52, wsNoise(q * 14. + 3.));
  float vein = near * (1. - small) * (1. - smoothstep(wide, wide + .0006 + .7 * px, vein_)) * step(.0004, wide); c = mix(c, mix(vec3(.640, .650, .700), vec3(.900, .860, .770), lit), .70 * vein * step(.66, fract(m.x * 11.7)));

  float worn_ = near * smoothstep(.62 - w, .62 + w, m.z + .7 * (cragPick(dab.xy, over, 3.3) - .5)) * smoothstep(-.1, .2, n.y); c = mix(c, mix(vec3(.600, .610, .680), vec3(.920, .860, .740), lit), .34 * worn_);

  float bed = dry - foot, lapped = 1. - smoothstep(-.008, -.001, bed);
  float damp = mix(.010 + .06 * m.y, .03 + .30 * m.y, lapped), up = (dry + damp * .35 * (cloud - .5) + .006 * (wsNoise(q * 23.) - .5)) / damp, wet = 1. - smoothstep(0., 1., up); wet *= wet * (3. - 2. * wet);
  c = mix(c, c * mix(vec3(.60, .60, .62), vec3(.50, .50, .53), lapped) * mix(vec3(1.), vec3(1.05, .98, .92), lit), wet);

  float moss = step(.75, fract(m.x * 3.7)) * (1. - small) * (1. - lapped) * fheld * cragSome(fdab.xy, fover, 13.7, .45) * smoothstep(.58, .66, .45 * cragPick(fdab.xy, fover, 21.3) + .45 * wsNoise(q * 17.) - .8 * foot / m.y + .25) * smoothstep(.04, .07, dry);
  c = mix(c, mix(vec3(.230, .260, .120), vec3(.420, .440, .190), lit) * (.80 + .40 * cragPick(fdab.xy, fover, 4.1)), .75 * moss);

  if (near > 0. && small < 1. && dry > .03) { float tone, heart, lich = shoreLichen(q, px, tone, heart) * near * (1. - small) * smoothstep(.03, .07, dry) * smoothstep(.0, .35, n.y + .15) * step(.30, fract(m.x * 2.9));
    vec3 lc = tone < .60 ? vec3(.600, .660, .470) : tone < .85 ? vec3(.700, .720, .640) : vec3(.780, .540, .230); lc *= mix(.82, 1.06, lit); lc = mix(lc, lc * vec3(.80, .78, .66), .6 * heart);
    c = mix(c, lc, .72 * lich); }

  vec3 eye = normalize(cameraPosition - p); float spec = dot(reflect(-eye, n), SHORE_SUN), glint = near * smoothstep(.988, .995, spec + .006 * (h - .5)), sheen = pow(1. - max(dot(eye, n), 0.), 3.);
  c = mix(c, vec3(1.0, .975, .930), .60 * glint * wet * lapped); c = mix(c, vec3(.700, .760, .820), .30 * sheen * wet * (1. - lit) * mix(.4, 1., lapped));

  float k = .0006 + .7 * px, back = (1. - lit) * (1. - wet) * (1. - smoothstep(.24 * m.y - k * 3., .24 * m.y + k * 3. + .004, foot + .05 * m.y * (h - .5))); c += vec3(.060, .048, .032) * back + vec3(.018, .026, .032) * (1. - lit) * (1. - smoothstep(.0, .12, dry));

  return c * mix(.62, 1., smoothstep(-.002, mix(.016, .20 * m.y, small) + px, foot + .008 * (cloud - .5) * (1. - small)));
}
`;var{sin:dt,cos:ft,PI:ge,hypot:it,abs:Tt,max:Pt}=Math,st=2*ge,Q=[10,-1],Mt={near:620,far:1e3,last:88,big:96},he=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],ye=.008,fe=9,we=8,$=28;function me(c,n){if(he.some(([y,l,u])=>it(c-y,n-l)<u))return 0;let x=c-yt.centre[0],s=n-yt.centre[1];return Tt(x*yt.axis[0]+s*yt.axis[1])<3.4&&Tt(s*yt.axis[0]-x*yt.axis[1])<.95?0:1}var be=c=>c>.115?"great":c>.06?"lesser":c>=.022?"small":"grit";function $e(c,n,x=()=>!1,s=!1,y=null,l=null){let u=7610,e=()=>{u=u+1831565813|0;let a=Math.imul(u^u>>>15,1|u);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296},w=[],p=[],r=[],h=[],t=[],b=[],i=[],d=[],m=(a,o)=>{let f=c(a,o);return f??null},_=0,q=0,tt=0;function S(a,o,f,z,g=.72,R=!1,M=!1){let C=m(a,o),N=e()*.3,D=.62+.28*e(),Y=.56+.34*e(),I=(_*.618034+.21)%1,Z=Nt(e);if(C===null||C<n-.34||C>n+.3||x(a,o,f)||!M&&!me(a,o)||b.some(([H,mt,v])=>it(a-H,o-mt)<g*(f+v)))return!1;b.push([a,o,f]);let xt=tt++;if(R)return _++,!0;let rt=f>.115,U=f>.06,V=rt?s?26:34:U?s?12:22:s||f<.022?8:12,P=rt?s?7:11:U?s?5:7:s||f<.022?3:5,j=ft(z),ct=dt(z),X=w.length/3,et=!rt&&f>.05&&!M&&Tt(C-n)<ye,L=f>.13&&!M||et?new Array($).fill(0):null,vt=(H,mt,v,A)=>{let F=f*H,K=f*D*v,E=a+j*F-ct*K,ot=o+ct*F+j*K,G=C-(M?.3:et?.36:.24)*f+f*Y*(mt+N*H*.5);if(w.push(E,G,ot),L){let J=Math.round((Math.atan2(ot-o,E-a)/st+1)*$)%$;L[J]=Math.max(L[J],it(E-a,ot-o))}p.push(f),r.push(I,A),h.push(G-(m(E,ot)??C))};if(l){let H=l[be(f)][s?"p":"d"],mt=H[(xt*7+(xt>>4))%H.length],{pos:v,nrm:A,edge:F,crack:K}=mt;for(let E=0;E<F.length;E++){vt(v[E*3],v[E*3+1],v[E*3+2],F[E]);let ot=A[E*3]/f-A[E*3+1]*N*.5/f,G=A[E*3+1]/(f*Y),J=A[E*3+2]/(f*D),nt=it(ot,G,J)||1;i.push((j*ot-ct*J)/nt,G/nt,(ct*ot+j*J)/nt),d.push(K[E])}for(let E of mt.index)t.push(X+E)}else{Ht(Z,V,P,X,vt,t);for(let H=X;H<w.length/3;H++)i.push(0,1,0),d.push(0)}if(et){let H=w.length/3,mt=Math.atan2(o-Q[1],a-Q[0]);for(let v=0;v<$;v++)L[v]||(L[v]=(L[(v+$-1)%$]+L[(v+1)%$])/2||f*.8);for(let v=0;v<2;v++)for(let A=0;A<$;A++){let F=A/$*st,K=Pt(0,-(ft(F)*.866+dt(F)*.5)),E=v?L[A]*(.62+.3*Math.min(1,2.5*K))+.42*f*K:L[A]*.5,ot=ft(F-mt),G=v&&ot>0?Pt(E,E+(L[A]*.92+.03-E)*Math.min(1,3*ot)):E,J=a+ft(F)*G,nt=o+dt(F)*G;w.push(J,(m(J,nt)??C)+.003,nt),p.push(f),r.push(-3-.4*ot,v),h.push(K),i.push(0,1,0),d.push(0)}for(let v=0;v<$;v++){let A=H+v,F=H+(v+1)%$;t.push(A,F,A+$,F,F+$,A+$)}}else if(L){let H=w.length/3,mt=Math.atan2(o-Q[1],a-Q[0]);for(let v=0;v<$;v++)L[v]||(L[v]=(L[(v+$-1)%$]+L[(v+1)%$])/2||f*.8);for(let v=0;v<4;v++)for(let A=0;A<$;A++){let F=A/$*st,K=[-.6,0,.5,1][v],E=Pt(0,-(ft(F)*.866+dt(F)*.5)),ot=L[A]*(v?.96:.66)+Pt(0,K)*(.022+.1*f+.42*f*E),G=a+ft(F)*ot,J=o+dt(F)*ot,nt=m(G,J)??C;w.push(G,nt+.0045,J),p.push(f),r.push(-1.5-.49*ft(F-mt),K),h.push(E),i.push(0,1,0),d.push(0)}for(let v=0;v<3;v++)for(let A=0;A<$;A++){let F=H+v*$+A,K=H+v*$+(A+1)%$;t.push(F,K,F+$,K,K+$,F+$)}}return _++,rt&&q++,!0}let T=a=>{let o=ft(a),f=dt(a),z=12,g=12;for(;g<60;){let R=m(Q[0]+o*g,Q[1]+f*g);if(R===null||R<n)break;z=g,g+=.4}if(g>=60)return null;for(let R=0;R<9;R++){let M=(z+g)/2,C=m(Q[0]+o*M,Q[1]+f*M);C!==null&&C>=n?z=M:g=M}return[Q[0]+o*z,Q[1]+f*z]},O=y?[-1,1].map(a=>Math.atan2(y.z+a*3.1-Q[1],y.x+1.4-Q[0])):[],k=a=>O.slice(0,2).some(o=>Tt(Math.atan2(dt(a-o),ft(a-o)))<.26);for(let a=0;a<fe;a++){let o=(a+.5+.62*(e()-.5))/fe*st;(!y||!k(o))&&O.push(o)}for(let a of O){let o=T(a),f=T(a+.015);if(!o||!f)continue;let z=it(f[0]-o[0],f[1]-o[1])||1,g=[(f[0]-o[0])/z,(f[1]-o[1])/z],R=[g[1],-g[0]],M=Math.atan2(g[1],g[0]),C=(I,Z)=>[o[0]+g[0]*I+R[0]*Z,o[1]+g[1]*I+R[1]*Z],N=.135+.055*e(),D=e()<.5?-1:1,Y=-.2+.2*e();if(S(...C(0,Y),N,M+.8*(e()-.5))){S(...C(D*N*(1.34+.3*e()),Y+.02+.16*e()),N*(.62+.22*e()),M+1.4*(e()-.5)),S(...C(-D*N*(1.2+.4*e()),Y+.12+.18*e()),N*(.4+.2*e()),e()*st),e()<.75&&S(...C(D*N*(1.9+.8*e()),.1+.4*e()),N*(.38+.22*e()),e()*st),e()<.6&&S(...C(-D*N*(2.6+1.6*e()),.28+.5*e()),N*(.45+.25*e()),e()*st);for(let I=0;I<4;I++){let Z=(e()+e()+e()-1.5)*1.5;S(...C(Z,.02+.6*e()),.022+.042*e()*e()+.012*e(),e()*st,.9,s&&I%2>0)}}}let W=0;for(let[a,o,f]of b.filter(([,,z])=>z>.13))for(let z=0;z<we;z++){let g=e()*st,R=f*(.86+.75*e()),M=.009+.012*e(),C=a+ft(g)*R,N=o+dt(g)*R,D=e()*st,Y=_,I=s&&z%2>0;S(C,N,M,D,.3,I)&&(b.pop(),_=Y,I||W++)}{let a=b.length?O.map(o=>Math.atan2(dt(o),ft(o))).sort((o,f)=>o-f):[];a.forEach((o,f)=>{let z=a[f+1]??a[0]+st,g=T(o),R=T(z),M=T((o+z)/2);if(!g||!R||!M||it(g[0]-M[0],g[1]-M[1])+it(R[0]-M[0],R[1]-M[1])<11)return;let C=(Z,xt,rt,U)=>{let V=o+(z-o)*Z,P=T(V),j=T(V+.015),ct=e()*st;if(!P||!j||k(V))return!1;let X=it(j[0]-P[0],j[1]-P[1])||1;return S(P[0]+(j[1]-P[1])/X*rt,P[1]-(j[0]-P[0])/X*rt,xt,ct,U)},N=.5+.12*(e()-.5),D=.078+.034*e(),Y=-.16+.16*e(),I=D/it(g[0]-R[0],g[1]-R[1]);C(N,D,Y,.72),C(N+1.5*I,D*(.52+.2*e()),Y+.05,.72),C(N-1.3*I,D*(.34+.16*e()),Y+.1+.1*e(),.72);for(let Z of[.24])C(Z+.08*(e()-.5),.04+.03*e(),-.18+.3*e(),1)})}let at=(a,o)=>b.filter(([f,z])=>it(a-f,o-z)<4),B=(a,o)=>at(a,o).length<13&&at(a,o).every(([f,z])=>at(f,z).length<14);for(let[a,o]of he){let f=Math.atan2(o-Q[1],a-Q[0]);for(let z=0;z<4;z++){let g=z%3?1:-1,R=g*(.75+1.7*e()*e()),M=T(f+R/20),C=.026+.03*e(),N=-.16+.46*e(),D=e()*st;if(M){let Y=it(M[0]-Q[0],M[1]-Q[1]),I=M[0]+(M[0]-Q[0])/Y*N,Z=M[1]+(M[1]-Q[1])/Y*N;B(I,Z)&&S(I,Z,C,D,1.1,s&&z%2>0,!0)}}}for(let[a,o,f]of[[-1.93,-.1,.135],[-1.918,.06,.082],[-1.944,.17,.05]]){let z=T(a),g=e()*st;z&&S(z[0]+ft(a)*o,z[1]+dt(a)*o,f,g)}let ut=0;if(l){let a=9311,o=()=>{a=a+1831565813|0;let g=Math.imul(a^a>>>15,1|a);return g=g+Math.imul(g^g>>>7,61|g)^g,((g^g>>>14)>>>0)/4294967296},f=l.small[s?"p":"d"],z=l.grit[s?"p":"d"];for(let g of O){let R=T(g),M=T(g+.015);if(!R||!M)continue;let C=it(M[0]-R[0],M[1]-R[1])||1,N=[(M[0]-R[0])/C,(M[1]-R[1])/C],D=[N[1],-N[0]],Y=o()<.5?-1:1,I=-.16+.2*o(),Z=Y*(.75+.6*o()),xt=[R[0]+D[0]*I+N[0]*Z,R[1]+D[1]*I+N[1]*Z],rt=[];for(let U=0;U<40&&rt.length<(s?7:10);U++){let V=rt.length<3,P=V?.032+.018*o():.014+.012*o(),j=o()*st,ct=(V?.1:.26)*Math.sqrt(o()),X=xt[0]+ft(j)*ct*1.4,et=xt[1]+dt(j)*ct,L=m(X,et);if(L===null||L>n+.035||L<n+.003||x(X,et,P)||!me(X,et)||rt.some(([G,J,nt])=>it(X-G,et-J)<.92*(P+nt))||b.some(([G,J,nt])=>it(X-G,et-J)<P+nt))continue;rt.push([X,et,P]);let vt=V?f:z,H=vt[(ut*5+3)%vt.length],mt=o()*st,v=ft(mt),A=dt(mt),F=.6+.25*o(),K=.58+.24*o(),E=(ut*.414214+.63)%1,ot=w.length/3;for(let G=0;G<H.edge.length;G++){let J=H.pos[G*3],nt=H.pos[G*3+1],de=H.pos[G*3+2],It=P*J,Ut=P*F*de,Wt=X+v*It-A*Ut,Yt=et+A*It+v*Ut,Vt=L-.34*P+P*K*nt;w.push(Wt,Vt,Yt),p.push(P),r.push(E,H.edge[G]),h.push(Vt-(m(Wt,Yt)??L));let Lt=H.nrm[G*3]/P,jt=H.nrm[G*3+1]/(P*K),Ft=H.nrm[G*3+2]/(P*F),Et=it(Lt,jt,Ft)||1;i.push((v*Lt-A*Ft)/Et,jt/Et,(A*Lt+v*Ft)/Et),d.push(H.crack[G])}for(let G of H.index)t.push(ot+G);ut++}}}let ht=new zt;for(let[a,o,f]of[["position",w,3],["girth",p,1],["worn",r,2],["foot",h,1],["crack",d,1]])ht.setAttribute(a,new bt(o,f));if(ht.setIndex(t),ht.computeVertexNormals(),l){let a=ht.attributes.normal;for(let o=0;o<a.count;o++)r[o*2]>-.5&&a.setXYZ(o,i[o*3],i[o*3+1],i[o*3+2])}let pt=new Ct(ht,new _t);return pt.name="shore_stones",pt.userData.stones=_,pt.userData.boulders=q,pt.userData.grit=W,pt.userData.lain=b,pt.userData.made=!!l,pt.userData.pebbles=ut,Dt(pt.material,n,!!l),pt}function Dt(c,n,x=!1){c.customProgramCacheKey=()=>"crag-dark"+(x?"-made":""),c.onBeforeCompile=s=>{s.vertexShader=`attribute float girth, foot, crack; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal; vCrack = crack;
      { float away = distance(position, cameraPosition), last = mix(${(Mt.far/Mt.last).toFixed(2)}, ${(Mt.far/Mt.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Mt.near}., ${Mt.far}., away * max(1. / girth, last)); }`),s.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+(x?`#define CRAG_SHORE
`:"")+re+ne+(x?le:"")+s.fragmentShader.replace("#include <color_fragment>",`
      if (vCrag.x < -2.5) diffuseColor.rgb = cragContact(vCragAt, vCrag.z, vCrag.w, (-3. - vCrag.x) / .4); else if (vCrag.x < -.5) diffuseColor.rgb = cragHollow(vCragAt, vCrag.z, vCrag.w, (-1.5 - vCrag.x) / .49, vCragAt.y - .0045 - (${n.toFixed(4)})); else
      { diffuseColor.rgb = ${x?"shorePaint":"cragPaint"}(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), ${x?".12":"mix(.62, .92, smoothstep(.05, .10, vCrag.y))"})), vCrag.xyz, vCragAt.y - (${n.toFixed(4)}), vCrag.w);
      ${x?`
        float cpx = fwidth(vCrack) + .02; diffuseColor.rgb *= mix(vec3(1.), vec3(.42, .38, .46), smoothstep(.62 - cpx, .62 + cpx, vCrack)) * mix(1., 1.07, smoothstep(.30, .42, vCrack) * (1. - smoothstep(.48, .62, vCrack)));

        diffuseColor.rgb *= mix(vec3(.74, .72, .70), vec3(1.), smoothstep(.012, .034, vCrag.y)) * mix(vec3(.88, .87, .86), vec3(1.), smoothstep(.034, .065, vCrag.y));`:""} }`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb *= mix(vec3(.40, .40, .49), vec3(1.), sceneVisibility);`)}}var{smoothstep:wt}=Xt,pe=[];for(let[c,n]of[Gt,$t,Ot].entries()){let x=0;for(let s=1;s<n.length;s++){let[y,l]=n[s-1],u=n[s][0]-y,e=n[s][1]-l,w=Math.hypot(u,e);pe.push({x:y,z:l,along:x,route:c,len:w,u:u/w,v:e/w}),x+=w}}function ke(c,n){let x=n===1?1:wt(c,1.14,2.4),s=n===0?wt(c,13,16):n===1?wt(c,14,16):wt(c,10,12);return x*(1-s)}function Me(c,n){let x=2,s,y,l;for(let h of pe){let t=c-h.x,b=n-h.z;if(Math.abs(t)>2||Math.abs(b)>2)continue;let i=t*h.u+b*h.v,d=b*h.u-t*h.v,m=Math.max(0,Math.min(i,h.len)),_=(i-m)**2+d*d;_>=x||(x=_,s=h,y=m,l=d)}if(!s)return 0;let u=s.route,e=s.along+y,w=Math.abs((l<0?-1:1)*Math.sqrt(x)-Jt(e,u))/Qt(e,u),p=1-wt(w,.22,1.13),r=wt(w,.75,1.16)*(1-wt(w,1.16,1.86));return ke(e,u)*(-.072*p+r*(.023+.012*Math.sin(e*4.3)))}function _e(c,n,x,s){c.updateWorldMatrix(!0,!1);let y=c.geometry,l=y.attributes.position,u=y.index.array,e=c.matrixWorld,w=new gt(0,1,0).transformDirection(e),p=new gt().setFromMatrixScale(e);if(w.y<.999)throw Error("Expected upright island");let r=new Float32Array(l.count*3),h=new Uint8Array(l.count),t=new gt,b=new Map;for(let i=0;i<l.count;i++){if(t.fromBufferAttribute(l,i).applyMatrix4(e),t.y<.09&&t.y>-.04){let d=Kt(x,t.x,t.y,t.z,s);d!==t.y&&(l.setY(i,l.getY(i)+(d-t.y)/p.y),t.y=d)}if(t.x>-12&&t.x<28&&t.z>-19&&t.z<16&&t.y>.14){let d=Me(t.x,t.z)+ee(t.x,t.y,t.z,n);d!==0&&(l.setY(i,l.getY(i)+d/p.y),t.y+=d,h[i]=1)}x&&t.y<.17&&t.y>-.058&&(t.z>13&&t.z<18&&t.x>8&&t.x<14||t.z<-16&&t.z>-21&&t.x>-11&&t.x<-6)&&(h[i]=1),t.toArray(r,i*3)}l.needsUpdate=!0;for(let i=0;i<u.length;i+=3){if(!(h[u[i]]||h[u[i+1]]||h[u[i+2]]))continue;let d=3*u[i],m=3*u[i+1],_=3*u[i+2],q=r[d],tt=r[d+2],S=r[m]-q,T=r[m+2]-tt,O=r[_]-q,k=r[_+2]-tt,W=S*k-T*O;if(Math.abs(W)<1e-7)continue;let at={i:d,j:m,l:_,x:q,z:tt,u:S,v:T,a:O,b:k,det:W};for(let B=Math.floor(q+Math.min(0,S,O));B<=q+Math.max(0,S,O);B++)for(let ut=Math.floor(tt+Math.min(0,T,k));ut<=tt+Math.max(0,T,k);ut++){let ht=128*B+ut;b.has(ht)||b.set(ht,[]),b.get(ht).push(at)}}return(i,d)=>{for(let m of b.get(Math.floor(i)*128+Math.floor(d))||[]){let _=i-m.x,q=d-m.z,tt=(_*m.b-q*m.a)/m.det,S=(q*m.u-_*m.v)/m.det;if(tt>=-1e-5&&S>=-1e-5&&tt+S<=1.00001){let T=r[m.i+1],O=r[m.j+1]-T,k=r[m.l+1]-T;return{y:T+tt*O+S*k,sx:(O*m.b-k*m.v)/m.det,sz:(k*m.u-O*m.a)/m.det}}}}}var ze=[11,3,3];function Ce(c,n,x=1880){let s=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,y=[],l=[],u=[],e=[[],[],[]];n((p,r,h,t)=>y.push([p,r,h,t,(Math.imul(Math.round(p*200),73856093)^Math.imul(Math.round(r*200),19349663))>>>0])),y.sort((p,r)=>p[4]%9973-r[4]%9973||p[0]-r[0]);let w=(p,r,h,t,b=.8,i=null)=>{if(i)for(let d=0;d<14&&c(p,r)<.012;d++)p+=i[0]*.01,r+=i[1]*.01;c(p,r)<(h>.03?.01:-.07)||c(p,r)>.19||l.some(d=>Math.hypot(d.x-p,d.z-r)<b*(h+d.r))||l.push({x:p,z:r,r:h,turn:t,flat:.6+.2*s(),tall:.6+.2*s(),tip:.22*(s()-.5),lead:i})};for(let p of y){let[r,h]=p;if(h>10.6||h<-15.2||Math.hypot(r-2.4,h+1.85)<1.1||Math.hypot(r+5.1,h+7.15)<1.3||Math.hypot(r-23.7,h+.65)<2.2)continue;let t=e[h<-2.5?2:r>10.9&&h<6?1:0];t.length<110&&t.push(p)}for(let[p,r]of ze.entries())for(let h=0;h<r;h++){let t=-1,b;for(let k of e[p]){let W=Math.min(4,...u.map(([at,B])=>Math.hypot(at-k[0],B-k[1])))*(.62+.38*(k[4]%997/997));W>t&&(t=W,b=k)}let[i,d,m,_]=b;for(let k=0;k<24&&c(i,d)<.1;k++)i+=m*.01,d+=_*.01;let q=Math.atan2(m,-_),tt=h%4===1,S=(tt?.108:.058)+.02*s(),T=s()<.5?-1:1,O=(k,W)=>[i-_*k+m*W,d+m*k+_*W];u.push([i,d]),w(...O(0,.004+.024*s()+(tt?.035:0)),S,q+.5*(s()-.5),.8,[m,_]),tt&&l.length&&l[l.length-1].r===S&&Object.assign(l[l.length-1],{flat:.72,tall:.5,tip:.05}),w(...O(T*S*(1.28+.25*s()),.02+.03*s()),S*(.56+.16*s()),q+1.3*(s()-.5)),w(...O(-T*S*(1.16+.3*s()),.03+.04*s()),S*(.34+.14*s()),6.28*s()),s()<.5&&w(...O(T*S*(2.1+.6*s()),.02+.05*s()),S*(.3+.12*s()),6.28*s());for(let k=0;k<4;k++)w(...O((s()+s()-1)*.24,.05+.085*s()),.007+.007*s(),6.28*s(),1.1)}return l}function Ve(c,n,x,s,y=te([Gt,$t,Ot])){let l=_e(c,n,x,s),u=[],e=[],w=[],p=[],r=[],h=[],t=[],b=[],i=0,d=5190,m=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296;y.stones=Ce(y.edge,y.rims);for(let k of y.stones){let{x:W,z:at,r:B,turn:ut,flat:ht,tall:pt,tip:a}=k,o=l(W,at),f=Nt(m);if(!o||Math.abs(o.sx)+Math.abs(o.sz)>.65)continue;let z=(++i*.618034+.21)%1,[g,R]=B>.05?[14,5]:B>.028?[10,3]:B>.015?[7,2]:[5,2],M=u.length/3,C=Math.cos(ut),N=Math.sin(ut);Ht(f,g,R,M,(U,V,P,j)=>{let ct=B*U,X=B*ht*P,et=W+C*ct-N*X,L=at+N*ct+C*X,vt=o.y+o.sx*(et-W)+o.sz*(L-at),H=vt-.2*B+B*pt*(V+a*U*.5);u.push(et,H,L),p.push(B>.05?B*1.35:B),w.push(z,j),r.push(H-vt)},e),k.reach=Math.max(...Array.from({length:u.length/3-M},(U,V)=>Math.hypot(u[3*(M+V)]-W,u[3*(M+V)+2]-at)));let D=B>.05?12:B>.015?8:5,Y=h.length/3,I=B*pt*.52,Z=W-.866*I*.85,xt=at-.5*I*.85,rt=(U,V,P)=>{let j=l(U,V);h.push(U,(j?j.y:o.y)+.003,V),t.push(P,Math.max(0,Math.min(1,(y.edge(U,V)+.012)/.02)))};rt(Z,xt,0);for(let U=0;U<D;U++){let V=U/D*2*Math.PI,P=1.08,j=Math.cos(V)*B*P,ct=Math.sin(V)*B*ht*P,X=C*j-N*ct,et=N*j+C*ct,L=Math.max(0,-(X*.866+et*.5))/B*.8*I;rt(Z+X-.866*L,xt+et-.5*L,1)}for(let U=0;U<D;U++)b.push(Y,Y+1+(U+1)%D,Y+1+U)}let _=new zt;for(let[k,W,at]of[["position",u,3],["girth",p,1],["worn",w,2],["foot",r,1]])_.setAttribute(k,new bt(W,at));_.setIndex(e),_.computeVertexNormals();let q=new Ct(_,new _t);q.name="path_shale",Dt(q.material,-1);let tt=q.material.onBeforeCompile;q.material.customProgramCacheKey=()=>"crag-by-the-walk",q.material.onBeforeCompile=(k,W)=>{tt(k,W),k.fragmentShader=k.fragmentShader.replace("gl_FragColor.rgb *= mix(vec3(.40, .40, .49), vec3(1.), sceneVisibility);","gl_FragColor.rgb *= mix(vec3(.70, .72, .84), vec3(1.), sceneVisibility);      // (in shade a walk stone is a cooler mid grey, lighter than the turf's shade: at .40 they had been black, Eric's standing rule)").replace("#include <alphamap_fragment>",`diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.,.96,.90),vec3(.66,.63,.58),.55);
#include <alphamap_fragment>`)};let S=new zt;S.setAttribute("position",new bt(h,3)),S.setAttribute("spot",new bt(t,2)),S.setIndex(b);let T=new _t({color:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});T.customProgramCacheKey=()=>"walk-stone-shade",T.onBeforeCompile=k=>{k.vertexShader=`attribute vec2 spot; varying vec2 vSpot;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=spot;`),k.fragmentShader=`varying vec2 vSpot;
`+k.fragmentShader.replace("#include <color_fragment>","float k_=max(fwidth(vSpot.x),.02); diffuseColor=vec4(.075,.040,.034,vSpot.y*.34*(1.-smoothstep(.20,1.,vSpot.x+.5*k_)));      // (small and soft: a hard dark rim had made each stone a hollow, Eric 30 December)")};let O=new Ct(S,T);return O.name="path_shale_shade",O.renderOrder=1,q.add(O),q.userData.count=i,q}export{qt as a,Se as b,Ae as c,Re as d,$e as e,Me as f,Ve as g};
