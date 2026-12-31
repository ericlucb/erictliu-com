import{c as et,d as tt,e as ot,p as Oe,q as De,r as $e,z as st}from"./chunk-YZJCKD5E.js";import{a as Qe,f as we}from"./chunk-UK5VXGQW.js";import{Ca as Ce,Ga as ye,Ha as ze,Ia as Se,ia as Ze,sa as ge,ta as Je}from"./chunk-JSTL4IB7.js";var Re=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],at=[3.215,3.375],ke=[3.24,3.296],xt=.112,St=({foot:c,lean:f},v)=>[c[0]+f[0]*(v-c[1]),c[2]+f[1]*(v-c[1])],he=c=>c.toFixed(4),rt=({foot:c,lean:f})=>`vec2(${he(c[0])}, ${he(c[2])}) + vec2(${he(f[0])}, ${he(f[1])}) * (p.y - ${he(c[1])})`,At=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 p) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${rt(Re[1])} : ${rt(Re[0])}); float r = length(d), up = p.y - (second > .5 ? ${he(Re[1].ground)} : ${he(Re[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${he(xt)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${he(at[0])}, p.y) * step(p.y, ${he(at[1])}) * smoothstep(.081, .085, r);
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
  k *= 1. - .42 * exp(-max(${he(ke[0])} - p.y, 0.) / .016) * step(p.y, ${he((ke[0]+ke[1])/2)}) - .20 * exp(-max(p.y - ${he(ke[1])}, 0.) / .007) * step(${he((ke[0]+ke[1])/2)}, p.y);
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
`;function Rt(c,f){let v=[],s=[],y=new ge,r=e=>.6436*(e.x+1.75)-.7654*(e.z+4.387),g=-1/0;if(c.traverse(e=>{if(!e.isMesh||!e.geometry.attributes.position?.array)return;let k=e.material?.name||"";if(k===f.materials.roofPaint1||k===f.materials.roofPaint2){e.updateWorldMatrix(!0,!1);let l=e.geometry.attributes.position,u=e.matrixWorld,m=u.elements,z=m[1]===0&&m[9]===0;if(v.push({p:l,world:u,upright:z}),z)for(let U=0;U<l.count;U++)g=Math.max(g,l.getY(U)*m[5]+m[13]);else for(let U=0;U<l.count;U++)g=Math.max(g,y.fromBufferAttribute(l,U).applyMatrix4(u).y)}else k.startsWith(f.prefixes.houseChimney)&&(e.updateWorldMatrix(!0,!1),s.push(r(new Je().setFromObject(e).getCenter(y))))}),!Number.isFinite(g))return null;let t=[],b=[],d=g-.08,n=1/0,p=-1/0;for(let{p:e,world:k,upright:l}of v){let u=k.elements;for(let m=0;m<e.count;m++){if(l&&e.getY(m)*u[5]+u[13]<=d||(y.fromBufferAttribute(e,m).applyMatrix4(k),y.y<=d))continue;let z=r(y);t.push({x:y.x,y:y.y,z:y.z,a:z}),n=Math.min(n,z),p=Math.max(p,z)}}for(let e=n+.8;e<=p-.8;e+=.3){if(s.some(m=>Math.abs(m-e)<1))continue;let k=new ge,l=0,u=-1/0;for(let m of t)Math.abs(m.a-e)>=.06||(k.add(m),u=Math.max(u,m.y),l++);l&&b.push(k.divideScalar(l).setY(u))}return{spots:b,yaw:Math.atan2(.7654,.6436)}}var nt=`
float wsHash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wsNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); vec2 e = vec2(0., 1.);
  return mix(mix(mix(wsHash(i), wsHash(i + e.yxx), u.x), mix(wsHash(i + e.xyx), wsHash(i + e.yyx), u.x), u.y), mix(mix(wsHash(i + e.xxy), wsHash(i + e.yxy), u.x), mix(wsHash(i + e.xyy), wsHash(i + 1.), u.x), u.y), u.z); }
`;var{sin:Ae,cos:Ne,PI:Be,max:ct,sqrt:vt}=Math,qe=2*Be;function He(c){let f=[],v=c()*qe,s=(r,g,t)=>{let b=vt(1-g*g);f.push([b*Ne(r),g,b*Ae(r),t])};s(v,.9+.08*c(),.68+.13*c());let y=6+Math.floor(c()*1.99);for(let r=0;r<y;r++)s(v+(r+.7*(c()-.5))/y*qe,-.02+.32*c(),.8+.18*c());for(let r=0;r<4;r++)s(v+.6+(r+.8*(c()-.5))/4*qe,.48+.24*c(),.77+.11*c());for(let r=0;r<2;r++)s(c()*qe,.05+.8*c(),.9+.06*c());return f}function gt(c,f,v,s,y=15){let r=0,g=0,t=0;for(let[b,d,n,p]of c){let e=ct(0,(b*f+d*v+n*s)/p);r+=e**y,e>g?(t=g,g=e):e>t&&(t=e)}return[r**(-1/y),ct(0,1-(g-t)/g/.1)]}var lt=-.06;function Pe(c,f,v,s,y,r){let g=(d,n,p)=>{let e=Ne(n)*Ne(d),k=Ae(n),l=Ne(n)*Ae(d),[u,m]=gt(c,e,k,l),z=1+.012*Ae(9*e+5*k+c[0][3]*40)*Ae(7*l-8*k+c[1][3]*50);y(e*u*z,k*u*z,l*u*z,m,p)};for(let d=0;d<v;d++)for(let n=0;n<f;n++)g((n+d%2*.5)/f*qe,lt+(Be/2-lt)*d/v,d);g(0,Be/2,v);for(let d=0;d+1<v;d++)for(let n=0;n<f;n++){let p=(n+1)%f,e=s+d*f;d%2?r.push(e+n,e+f+n,e+f+p,e+n,e+f+p,e+p):r.push(e+n,e+f+n,e+p,e+p,e+f+n,e+f+p)}let t=s+(v-1)*f,b=s+v*f;for(let d=0;d<f;d++)r.push(t+d,b,t+(d+1)%f)}var ft=`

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
`;var ht=`

const vec3 SHORE_SUN = vec3(.840, .242, .485);

#ifdef CRAG_WALK
#define MOSS_SPREAD .72
#else
#define MOSS_SPREAD .86
#endif

float shoreLichen(vec3 q, float px, out float tone, out float heart) {
  const float S = .034; vec3 at = q / S, base = floor(at - .5); float best = 0.; tone = 0.; heart = 0.;
  for (int k = 0; k < 8; k++) { vec3 c = base + vec3(float(k & 1), float((k >> 1) & 1), float(k >> 2)); float h = wsHash(c + 31.7); if (h > .55) continue;
    float g = wsHash(c.yzx + 3.1), rr = (.10 + .24 * fract(h * 37.1 / .55)) * S; vec3 v = (at - c - .5 - .55 * (vec3(g, fract(g * 9.7), fract(h * 23.3)) - .5)) * S; float d = length(v);

    float lobe = rr * (1. + .55 * (wsNoise(v / max(d, 1e-5) * 3.6 + h * 40.) - .5) + .30 * (wsNoise(v / max(d, 1e-5) * 9. + g * 30.) - .5)), aa = .7 * px + .0003, in_ = 1. - smoothstep(lobe - aa, lobe + aa, d);
    if (in_ > best) { best = in_; tone = fract(g * 5.3 + h * 11.); heart = 1. - smoothstep(.30 * lobe, .62 * lobe, d); } }
  return best;
}

float shoreMoss(vec3 q) { return .50 * wsNoise(q * 8.5 + 3.) + .28 * wsNoise(q * 21. + 7.) + .18 * wsNoise(q * 57. + 1.) + .09 * wsNoise(q * 140. + 5.); }
vec3 shorePaint(vec3 p, vec3 n, vec3 m, float dry, float foot, float crack) {
  float small = 1. - smoothstep(.050, .068, m.y), id = m.x * 91., px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0010, .0034, px); vec3 q = p + id;
  float cloud = wsNoise(q * vec3(6.5, 9., 6.5)), hair = close > 0. ? wsNoise(q * vec3(90., 430., 90.)) - .5 : 0.;

  float kind = fract(m.x * 7.31); vec3 body = (kind < .55 ? vec3(.665, .615, .535) : kind < .84 ? vec3(.670, .645, .595) : vec3(.680, .605, .540)) * (.93 + .14 * fract(m.x * 5.3)); body = mix(body, vec3(.700, .665, .590), .5 * small);

  float size = m.y * mix(.27, .52, small) + .003, held = 1. - smoothstep(.22, .60, px / size); vec3 dab = vec3(.5, .5, 1.);
  if (held > 0.) dab = cragDabs((q + .16 * size * (vec3(wsNoise(q / size * 2.7), wsNoise(q / size * 2.3 + 9.), cloud) - .5)) / (size * vec3(1.25, .80, 1.25)));
  float over = .5 * (1. - smoothstep(0., 1.4 * px / size, dab.z)), h = mix(.5, mix(dab.x, dab.y, over), held);
  float fsize = size * .36, fheld = 1. - smoothstep(.20, .50, px / fsize); vec3 fdab = vec3(.5, .5, 1.); if (fheld > 0.) fdab = cragDabs((q + .22 * fsize * (wsNoise(q / fsize * 1.9) - .5)) / (fsize * vec3(1.5, .66, 1.5)) + 19.);
  float fover = .5 * (1. - smoothstep(0., 1.4 * px / fsize, fdab.z)), fh = mix(.5, mix(fdab.x, fdab.y, fover), fheld), some = cragSome(dab.xy, over, 17.3, .42);

  float sun = dot(n, SHORE_SUN) + .46 * max(n.y, 0.), L = sun + mix(.24, .55, small) * (h - .5) + .10 * (cloud - .5) + .18 * small + .20 * (fh - .5) * some, w = .035 + .32 * (1. - held);
  float lit = smoothstep(.27 - w, .27 + w, L), high = smoothstep(.76 - w, .76 + w, L), low = 1. - smoothstep(-.08 - 2.4 * w, -.08 + 2.4 * w, L);
  vec3 c = body * mix(vec3(.865, .850, .865), vec3(1.13, 1.07, .950), lit); c *= mix(vec3(1.), vec3(.820, .810, .850), low * (1. - .35 * small)); c *= mix(vec3(1.), vec3(1.10, 1.08, 1.02), high);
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


  float has = step(.62, fract(m.x * 3.7)) * (1. - small) * (1. - lapped) * smoothstep(.03, .06, dry) * smoothstep(.15, .55, n.y);
  if (has > 0.) { float base_ = .60 * smoothstep(.10, .62, crack) + .30 * (n.y - .75) - .25 * m.z, field = MOSS_SPREAD * shoreMoss(q) + base_, sunward = MOSS_SPREAD * shoreMoss(q + .006 * SHORE_SUN) + base_;
    float soft = 1.2 * fwidth(field) + .003, moss = smoothstep(.56 - soft, .56 + soft, field) * has, deep = smoothstep(.58, .80, field), tuck = smoothstep(.56 - soft, .56 + soft, field) * (1. - smoothstep(.585, .63, field)), tuft = close > 0. ? wsNoise(q * 150. + 9.) : .5;
    vec3 mc = mix(vec3(.180, .230, .085), vec3(.380, .445, .150), lit) * mix(.74, 1.14, deep) * (.84 + .30 * smoothstep(.35, .75, wsNoise(q * 38. + 2.))) * (.90 + .22 * tuft);
    mc *= 1. + clamp(7. * (sunward - field), -.28, .30);
    c = mix(c, mc, .88 * moss); }

  if (near > 0. && small < 1. && dry > .03) { float tone, heart, lich = shoreLichen(q, px, tone, heart) * near * (1. - small) * smoothstep(.03, .07, dry) * smoothstep(.0, .35, n.y + .15) * step(.30, fract(m.x * 2.9));
    vec3 lc = tone < .60 ? vec3(.600, .660, .470) : tone < .85 ? vec3(.700, .720, .640) : vec3(.780, .540, .230); lc *= mix(.82, 1.06, lit); lc = mix(lc, lc * vec3(.80, .78, .66), .6 * heart);
    c = mix(c, lc, .72 * lich); }

  vec3 eye = normalize(cameraPosition - p); float spec = dot(reflect(-eye, n), SHORE_SUN), glint = near * smoothstep(.988, .995, spec + .006 * (h - .5)), sheen = pow(1. - max(dot(eye, n), 0.), 3.);
  c = mix(c, vec3(1.0, .975, .930), .60 * glint * wet * lapped); c = mix(c, vec3(.700, .760, .820), .30 * sheen * wet * (1. - lit) * mix(.4, 1., lapped));

  float k = .0006 + .7 * px, back = (1. - lit) * (1. - wet) * (1. - smoothstep(.24 * m.y - k * 3., .24 * m.y + k * 3. + .004, foot + .05 * m.y * (h - .5))); c += vec3(.060, .048, .032) * back + vec3(.018, .026, .032) * (1. - lit) * (1. - smoothstep(.0, .12, dry));

#ifdef CRAG_WALK

  float lip = foot - .006 * m.y / .06 * (.6 + .8 * wsNoise(q * 23. + 4.)) - .004 * (cloud - .5), lk = .7 * px + .0006;
  float lap = 1. - smoothstep(.004 - lk, .004 + lk, lip), damp_ = (1. - lap) * (1. - smoothstep(.004, .016, lip));
  c = mix(c * mix(1., .70, damp_), vec3(.520, .460, .375) * mix(.86, 1.06, lit), lap);
  return c;
#else
  return c * mix(.62, 1., smoothstep(-.002, mix(.016, .20 * m.y, small) + px, foot + .008 * (cloud - .5) * (1. - small)));
#endif
}
`;var{sin:xe,cos:me,PI:yt,hypot:fe,abs:Te,max:Le}=Math,ne=2*yt,te=[10,-1],Me={near:620,far:1e3,last:88,big:96},dt=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],wt=.008,mt=9,bt=8,I=28;function pt(c,f){if(dt.some(([y,r,g])=>fe(c-y,f-r)<g))return 0;let v=c-we.centre[0],s=f-we.centre[1];return Te(v*we.axis[0]+s*we.axis[1])<3.4&&Te(s*we.axis[0]-v*we.axis[1])<.95?0:1}var Ie=c=>c>.115?"great":c>.06?"lesser":c>=.022?"small":"grit";function Ot(c,f,v=()=>!1,s=!1,y=null,r=null){let g=7610,t=()=>{g=g+1831565813|0;let i=Math.imul(g^g>>>15,1|g);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},b=[],d=[],n=[],p=[],e=[],k=[],l=[],u=[],m=(i,o)=>{let h=c(i,o);return h??null},z=0,U=0,oe=0;function N(i,o,h,S,x=.72,E=!1,A=!1){let L=m(i,o),G=t()*.3,O=.62+.28*t(),D=.56+.34*t(),$=(z*.618034+.21)%1,J=He(t);if(L===null||L<f-.34||L>f+.3||v(i,o,h)||!A&&!pt(i,o)||k.some(([_,B,a])=>fe(i-_,o-B)<x*(h+a)))return!1;k.push([i,o,h]);let le=oe++;if(E)return z++,!0;let re=h>.115,de=h>.06,pe=re?s?26:34:de?s?12:22:s||h<.022?8:12,W=re?s?7:11:de?s?5:7:s||h<.022?3:5,ie=me(S),ue=xe(S),ae=b.length/3,q=!re&&h>.05&&!A&&Te(L-f)<wt,C=h>.13&&!A||q?new Array(I).fill(0):null,K=(_,B,a,w)=>{let M=h*_,V=h*O*a,X=i+ie*M-ue*V,T=o+ue*M+ie*V,H=L-(A?.3:q?.36:.24)*h+h*D*(B+G*_*.5);if(b.push(X,H,T),C){let Z=Math.round((Math.atan2(T-o,X-i)/ne+1)*I)%I;C[Z]=Math.max(C[Z],fe(X-i,T-o))}d.push(h),n.push($,w),p.push(H-(m(X,T)??L))};if(r){let _=r[Ie(h)][s?"p":"d"],B=_[(le*7+(le>>4))%_.length],{pos:a,nrm:w,edge:M,crack:V}=B;B.hi??=a.reduce((T,H,Z)=>Z%3===1?Math.max(T,H):T,-9);let X=D*B.hi;re&&X>.62&&(D*=.62/X),D*B.hi>.45&&(G=Math.min(G,.08));for(let T=0;T<M.length;T++){K(a[T*3],a[T*3+1],a[T*3+2],M[T]);let H=w[T*3]/h-w[T*3+1]*G*.5/h,Z=w[T*3+1]/(h*D),ee=w[T*3+2]/(h*O),_e=fe(H,Z,ee)||1;l.push((ie*H-ue*ee)/_e,Z/_e,(ue*H+ie*ee)/_e),u.push(V[T])}for(let T of B.index)e.push(ae+T)}else{Pe(J,pe,W,ae,K,e);for(let _=ae;_<b.length/3;_++)l.push(0,1,0),u.push(0)}if(q){let _=b.length/3,B=Math.atan2(o-te[1],i-te[0]);for(let a=0;a<I;a++)C[a]||(C[a]=(C[(a+I-1)%I]+C[(a+1)%I])/2||h*.8);for(let a=0;a<2;a++)for(let w=0;w<I;w++){let M=w/I*ne,V=Le(0,-(me(M)*.866+xe(M)*.5)),X=a?C[w]*(.62+.3*Math.min(1,2.5*V))+.42*h*V:C[w]*.5,T=me(M-B),H=a&&T>0?Le(X,X+(C[w]*.92+.03-X)*Math.min(1,3*T)):X,Z=i+me(M)*H,ee=o+xe(M)*H;b.push(Z,(m(Z,ee)??L)+.003,ee),d.push(h),n.push(-3-.4*T,a),p.push(V),l.push(0,1,0),u.push(0)}for(let a=0;a<I;a++){let w=_+a,M=_+(a+1)%I;e.push(w,M,w+I,M,M+I,w+I)}}else if(C){let _=b.length/3,B=Math.atan2(o-te[1],i-te[0]);for(let a=0;a<I;a++)C[a]||(C[a]=(C[(a+I-1)%I]+C[(a+1)%I])/2||h*.8);for(let a=0;a<4;a++)for(let w=0;w<I;w++){let M=w/I*ne,V=[-.6,0,.5,1][a],X=Le(0,-(me(M)*.866+xe(M)*.5)),T=C[w]*(a?.96:.66)+Le(0,V)*(.022+.1*h+.42*h*X),H=i+me(M)*T,Z=o+xe(M)*T,ee=m(H,Z)??L;b.push(H,ee+.0045,Z),d.push(h),n.push(-1.5-.49*me(M-B),V),p.push(X),l.push(0,1,0),u.push(0)}for(let a=0;a<3;a++)for(let w=0;w<I;w++){let M=_+a*I+w,V=_+a*I+(w+1)%I;e.push(M,V,M+I,V,V+I,M+I)}}return z++,re&&U++,!0}let R=i=>{let o=me(i),h=xe(i),S=12,x=12;for(;x<60;){let E=m(te[0]+o*x,te[1]+h*x);if(E===null||E<f)break;S=x,x+=.4}if(x>=60)return null;for(let E=0;E<9;E++){let A=(S+x)/2,L=m(te[0]+o*A,te[1]+h*A);L!==null&&L>=f?S=A:x=A}return[te[0]+o*S,te[1]+h*S]},j=y?[-1,1].map(i=>Math.atan2(y.z+i*3.1-te[1],y.x+1.4-te[0])):[],F=i=>j.slice(0,2).some(o=>Te(Math.atan2(xe(i-o),me(i-o)))<.26);for(let i=0;i<mt;i++){let o=(i+.5+.62*(t()-.5))/mt*ne;(!y||!F(o))&&j.push(o)}for(let i of j){let o=R(i),h=R(i+.015);if(!o||!h)continue;let S=fe(h[0]-o[0],h[1]-o[1])||1,x=[(h[0]-o[0])/S,(h[1]-o[1])/S],E=[x[1],-x[0]],A=Math.atan2(x[1],x[0]),L=($,J)=>[o[0]+x[0]*$+E[0]*J,o[1]+x[1]*$+E[1]*J],G=.135+.055*t(),O=t()<.5?-1:1,D=-.2+.2*t();if(N(...L(0,D),G,A+.8*(t()-.5))){N(...L(O*G*(1.34+.3*t()),D+.02+.16*t()),G*(.62+.22*t()),A+1.4*(t()-.5)),N(...L(-O*G*(1.2+.4*t()),D+.12+.18*t()),G*(.4+.2*t()),t()*ne),t()<.75&&N(...L(O*G*(1.9+.8*t()),.1+.4*t()),G*(.38+.22*t()),t()*ne),t()<.6&&N(...L(-O*G*(2.6+1.6*t()),.28+.5*t()),G*(.45+.25*t()),t()*ne);for(let $=0;$<4;$++){let J=(t()+t()+t()-1.5)*1.5;N(...L(J,.02+.6*t()),.022+.042*t()*t()+.012*t(),t()*ne,.9,s&&$%2>0)}}}let ce=0;for(let[i,o,h]of k.filter(([,,S])=>S>.13))for(let S=0;S<bt;S++){let x=t()*ne,E=h*(.86+.75*t()),A=.009+.012*t(),L=i+me(x)*E,G=o+xe(x)*E,O=t()*ne,D=z,$=s&&S%2>0;N(L,G,A,O,.3,$)&&(k.pop(),z=D,$||ce++)}{let i=k.length?j.map(o=>Math.atan2(xe(o),me(o))).sort((o,h)=>o-h):[];i.forEach((o,h)=>{let S=i[h+1]??i[0]+ne,x=R(o),E=R(S),A=R((o+S)/2);if(!x||!E||!A||fe(x[0]-A[0],x[1]-A[1])+fe(E[0]-A[0],E[1]-A[1])<11)return;let L=(J,le,re,de)=>{let pe=o+(S-o)*J,W=R(pe),ie=R(pe+.015),ue=t()*ne;if(!W||!ie||F(pe))return!1;let ae=fe(ie[0]-W[0],ie[1]-W[1])||1;return N(W[0]+(ie[1]-W[1])/ae*re,W[1]-(ie[0]-W[0])/ae*re,le,ue,de)},G=.5+.12*(t()-.5),O=.078+.034*t(),D=-.16+.16*t(),$=O/fe(x[0]-E[0],x[1]-E[1]);L(G,O,D,.72),L(G+1.5*$,O*(.52+.2*t()),D+.05,.72),L(G-1.3*$,O*(.34+.16*t()),D+.1+.1*t(),.72);for(let J of[.24])L(J+.08*(t()-.5),.04+.03*t(),-.18+.3*t(),1)})}let ve=(i,o)=>k.filter(([h,S])=>fe(i-h,o-S)<4),Y=(i,o)=>ve(i,o).length<13&&ve(i,o).every(([h,S])=>ve(h,S).length<14);for(let[i,o]of dt){let h=Math.atan2(o-te[1],i-te[0]);for(let S=0;S<4;S++){let x=S%3?1:-1,E=x*(.75+1.7*t()*t()),A=R(h+E/20),L=.026+.03*t(),G=-.16+.46*t(),O=t()*ne;if(A){let D=fe(A[0]-te[0],A[1]-te[1]),$=A[0]+(A[0]-te[0])/D*G,J=A[1]+(A[1]-te[1])/D*G;Y($,J)&&N($,J,L,O,1.1,s&&S%2>0,!0)}}}for(let[i,o,h]of[[-1.93,-.1,.135],[-1.918,.06,.082],[-1.944,.17,.05]]){let S=R(i),x=t()*ne;S&&N(S[0]+me(i)*o,S[1]+xe(i)*o,h,x)}let Q=0;if(r){let i=9311,o=()=>{i=i+1831565813|0;let x=Math.imul(i^i>>>15,1|i);return x=x+Math.imul(x^x>>>7,61|x)^x,((x^x>>>14)>>>0)/4294967296},h=r.small[s?"p":"d"],S=r.grit[s?"p":"d"];for(let x of j){let E=R(x),A=R(x+.015);if(!E||!A)continue;let L=fe(A[0]-E[0],A[1]-E[1])||1,G=[(A[0]-E[0])/L,(A[1]-E[1])/L],O=[G[1],-G[0]],D=o()<.5?-1:1,$=-.16+.2*o(),J=D*(.75+.6*o()),le=[E[0]+O[0]*$+G[0]*J,E[1]+O[1]*$+G[1]*J],re=[];for(let de=0;de<40&&re.length<(s?7:10);de++){let pe=re.length<3,W=pe?.032+.018*o():.014+.012*o(),ie=o()*ne,ue=(pe?.1:.26)*Math.sqrt(o()),ae=le[0]+me(ie)*ue*1.4,q=le[1]+xe(ie)*ue,C=m(ae,q);if(C===null||C>f+.035||C<f+.003||v(ae,q,W)||!pt(ae,q)||re.some(([H,Z,ee])=>fe(ae-H,q-Z)<.92*(W+ee))||k.some(([H,Z,ee])=>fe(ae-H,q-Z)<W+ee))continue;re.push([ae,q,W]);let K=pe?h:S,_=K[(Q*5+3)%K.length],B=o()*ne,a=me(B),w=xe(B),M=.6+.25*o(),V=.58+.24*o(),X=(Q*.414214+.63)%1,T=b.length/3;for(let H=0;H<_.edge.length;H++){let Z=_.pos[H*3],ee=_.pos[H*3+1],_e=_.pos[H*3+2],Ue=W*Z,Ye=W*M*_e,Ve=ae+a*Ue-w*Ye,Ke=q+w*Ue+a*Ye,je=C-.34*W+W*V*ee;b.push(Ve,je,Ke),d.push(W),n.push(X,_.edge[H]),p.push(je-(m(Ve,Ke)??C));let Ee=_.nrm[H*3]/W,Xe=_.nrm[H*3+1]/(W*V),Fe=_.nrm[H*3+2]/(W*M),Ge=fe(Ee,Xe,Fe)||1;l.push((a*Ee-w*Fe)/Ge,Xe/Ge,(w*Ee+a*Fe)/Ge),u.push(_.crack[H])}for(let H of _.index)e.push(T+H);Q++}}}let se=new ze;for(let[i,o,h]of[["position",b,3],["girth",d,1],["worn",n,2],["foot",p,1],["crack",u,1]])se.setAttribute(i,new ye(o,h));if(se.setIndex(e),se.computeVertexNormals(),r){let i=se.attributes.normal;for(let o=0;o<i.count;o++)n[o*2]>-.5&&i.setXYZ(o,l[o*3],l[o*3+1],l[o*3+2])}let P=new Se(se,new Ce);return P.name="shore_stones",P.userData.stones=z,P.userData.boulders=U,P.userData.grit=ce,P.userData.lain=k,P.userData.made=!!r,P.userData.pebbles=Q,We(P.material,f,!!r),P}function We(c,f,v=!1){c.customProgramCacheKey=()=>"crag-dark"+(v?"-made":""),c.onBeforeCompile=s=>{s.vertexShader=`attribute float girth, foot, crack; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal; vCrack = crack;
      { float away = distance(position, cameraPosition), last = mix(${(Me.far/Me.last).toFixed(2)}, ${(Me.far/Me.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Me.near}., ${Me.far}., away * max(1. / girth, last)); }`),s.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+(v?`#define CRAG_SHORE
`:"")+nt+ft+(v?ht:"")+s.fragmentShader.replace("#include <color_fragment>",`
      if (vCrag.x < -2.5) diffuseColor.rgb = cragContact(vCragAt, vCrag.z, vCrag.w, (-3. - vCrag.x) / .4); else if (vCrag.x < -.5) diffuseColor.rgb = cragHollow(vCragAt, vCrag.z, vCrag.w, (-1.5 - vCrag.x) / .49, vCragAt.y - .0045 - (${f.toFixed(4)})); else
      { diffuseColor.rgb = ${v?"shorePaint":"cragPaint"}(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), ${v?".12":"mix(.62, .92, smoothstep(.05, .10, vCrag.y))"})), vCrag.xyz, vCragAt.y - (${f.toFixed(4)}), vCrag.w${v?", vCrack":""});
      ${v?`
        float cpx = fwidth(vCrack) + .02;
        #ifdef CRAG_WALK

        diffuseColor.rgb = mix(diffuseColor.rgb * mix(1., .62, smoothstep(.50 - cpx, .50 + cpx, vCrack)), vec3(.600, .545, .460), .85 * smoothstep(.70 - cpx, .70 + cpx, vCrack));
        #else
        diffuseColor.rgb *= mix(vec3(1.), vec3(.42, .38, .46), smoothstep(.62 - cpx, .62 + cpx, vCrack)) * mix(1., 1.07, smoothstep(.30, .42, vCrack) * (1. - smoothstep(.48, .62, vCrack)));
        #endif

        diffuseColor.rgb *= mix(vec3(.74, .72, .70), vec3(1.), smoothstep(.012, .034, vCrag.y)) * mix(vec3(.88, .87, .86), vec3(1.), smoothstep(.034, .065, vCrag.y));`:""} }`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb *= mix(vec3(.40, .40, .49), vec3(1.), sceneVisibility);`)}}var{smoothstep:be}=Ze,ut=[];for(let[c,f]of[Oe,De,$e].entries()){let v=0;for(let s=1;s<f.length;s++){let[y,r]=f[s-1],g=f[s][0]-y,t=f[s][1]-r,b=Math.hypot(g,t);ut.push({x:y,z:r,along:v,route:c,len:b,u:g/b,v:t/b}),v+=b}}function kt(c,f){let v=f===1?1:be(c,1.14,2.4),s=f===0?be(c,13,16):f===1?be(c,14,16):be(c,10,12);return v*(1-s)}function Mt(c,f){let v=2,s,y,r;for(let p of ut){let e=c-p.x,k=f-p.z;if(Math.abs(e)>2||Math.abs(k)>2)continue;let l=e*p.u+k*p.v,u=k*p.u-e*p.v,m=Math.max(0,Math.min(l,p.len)),z=(l-m)**2+u*u;z>=v||(v=z,s=p,y=m,r=u)}if(!s)return 0;let g=s.route,t=s.along+y,b=Math.abs((r<0?-1:1)*Math.sqrt(v)-et(t,g))/tt(t,g),d=1-be(b,.22,1.13),n=be(b,.75,1.16)*(1-be(b,1.16,1.86));return kt(t,g)*(-.072*d+n*(.023+.012*Math.sin(t*4.3)))}function _t(c,f,v,s){c.updateWorldMatrix(!0,!1);let y=c.geometry,r=y.attributes.position,g=y.index.array,t=c.matrixWorld,b=new ge(0,1,0).transformDirection(t),d=new ge().setFromMatrixScale(t);if(b.y<.999)throw Error("Expected upright island");let n=new Float32Array(r.count*3),p=new Uint8Array(r.count),e=new ge,k=new Map;for(let l=0;l<r.count;l++){if(e.fromBufferAttribute(r,l).applyMatrix4(t),e.y<.09&&e.y>-.04){let u=Qe(v,e.x,e.y,e.z,s);u!==e.y&&(r.setY(l,r.getY(l)+(u-e.y)/d.y),e.y=u)}if(e.x>-12&&e.x<28&&e.z>-19&&e.z<16&&e.y>.14){let u=Mt(e.x,e.z)+st(e.x,e.y,e.z,f);u!==0&&(r.setY(l,r.getY(l)+u/d.y),e.y+=u,p[l]=1)}v&&e.y<.17&&e.y>-.058&&(e.z>13&&e.z<18&&e.x>8&&e.x<14||e.z<-16&&e.z>-21&&e.x>-11&&e.x<-6)&&(p[l]=1),e.toArray(n,l*3)}r.needsUpdate=!0;for(let l=0;l<g.length;l+=3){if(!(p[g[l]]||p[g[l+1]]||p[g[l+2]]))continue;let u=3*g[l],m=3*g[l+1],z=3*g[l+2],U=n[u],oe=n[u+2],N=n[m]-U,R=n[m+2]-oe,j=n[z]-U,F=n[z+2]-oe,ce=N*F-R*j;if(Math.abs(ce)<1e-7)continue;let ve={i:u,j:m,l:z,x:U,z:oe,u:N,v:R,a:j,b:F,det:ce};for(let Y=Math.floor(U+Math.min(0,N,j));Y<=U+Math.max(0,N,j);Y++)for(let Q=Math.floor(oe+Math.min(0,R,F));Q<=oe+Math.max(0,R,F);Q++){let se=128*Y+Q;k.has(se)||k.set(se,[]),k.get(se).push(ve)}}return(l,u)=>{for(let m of k.get(Math.floor(l)*128+Math.floor(u))||[]){let z=l-m.x,U=u-m.z,oe=(z*m.b-U*m.a)/m.det,N=(U*m.u-z*m.v)/m.det;if(oe>=-1e-5&&N>=-1e-5&&oe+N<=1.00001){let R=n[m.i+1],j=n[m.j+1]-R,F=n[m.l+1]-R;return{y:R+oe*j+N*F,sx:(j*m.b-F*m.v)/m.det,sz:(F*m.u-j*m.a)/m.det}}}}}var Ct=[11,3,3];function zt(c,f,v=1880){let s=()=>(v=Math.imul(v,1664525)+1013904223>>>0)/4294967296,y=[],r=[],g=[],t=[[],[],[]];f((d,n,p,e)=>y.push([d,n,p,e,(Math.imul(Math.round(d*200),73856093)^Math.imul(Math.round(n*200),19349663))>>>0])),y.sort((d,n)=>d[4]%9973-n[4]%9973||d[0]-n[0]);let b=(d,n,p,e,k=.8,l=null)=>{if(l)for(let u=0;u<14&&c(d,n)<.012;u++)d+=l[0]*.01,n+=l[1]*.01;c(d,n)<(p>.03?.01:-.07)||c(d,n)>.19||r.some(u=>Math.hypot(u.x-d,u.z-n)<k*(p+u.r))||r.push({x:d,z:n,r:p,turn:e,flat:.6+.2*s(),tall:.6+.2*s(),tip:.22*(s()-.5),lead:l})};for(let d of y){let[n,p]=d;if(p>10.6||p<-15.2||Math.hypot(n-2.4,p+1.85)<1.1||Math.hypot(n+5.1,p+7.15)<1.3||Math.hypot(n-23.7,p+.65)<2.2)continue;let e=t[p<-2.5?2:n>10.9&&p<6?1:0];e.length<110&&e.push(d)}for(let[d,n]of Ct.entries())for(let p=0;p<n;p++){let e=-1,k;for(let F of t[d]){let ce=Math.min(4,...g.map(([ve,Y])=>Math.hypot(ve-F[0],Y-F[1])))*(.62+.38*(F[4]%997/997));ce>e&&(e=ce,k=F)}let[l,u,m,z]=k;for(let F=0;F<24&&c(l,u)<.1;F++)l+=m*.01,u+=z*.01;let U=Math.atan2(m,-z),oe=p%4===1,N=(oe?.108:.058)+.02*s(),R=s()<.5?-1:1,j=(F,ce)=>[l-z*F+m*ce,u+m*F+z*ce];g.push([l,u]),b(...j(0,.004+.024*s()+(oe?.035:0)),N,U+.5*(s()-.5),.8,[m,z]),oe&&r.length&&r[r.length-1].r===N&&Object.assign(r[r.length-1],{flat:.72,tall:.5,tip:.05}),b(...j(R*N*(1.28+.25*s()),.02+.03*s()),N*(.56+.16*s()),U+1.3*(s()-.5)),b(...j(-R*N*(1.16+.3*s()),.03+.04*s()),N*(.34+.14*s()),6.28*s()),s()<.5&&b(...j(R*N*(2.1+.6*s()),.02+.05*s()),N*(.3+.12*s()),6.28*s());for(let F=0;F<4;F++)b(...j((s()+s()-1)*.24,.05+.085*s()),.007+.007*s(),6.28*s(),1.1)}return r}function Vt(c,f,v,s,y=ot([Oe,De,$e]),r=null){let g=_t(c,f,v,s),t=[],b=[],d=[],n=[],p=[],e=[],k=[],l=[],u=[],m=[],z=0,U=5190,oe=()=>(U=Math.imul(U,1664525)+1013904223>>>0)/4294967296;y.stones=zt(y.edge,y.rims);for(let Y of y.stones){let{x:Q,z:se,r:P,turn:i,flat:o,tall:h,tip:S}=Y,x=g(Q,se),E=He(oe);if(!x||Math.abs(x.sx)+Math.abs(x.sz)>.65)continue;let A=(++z*.618034+.21)%1,[L,G]=P>.05?[14,5]:P>.028?[10,3]:P>.015?[7,2]:[5,2],O=t.length/3,D=Math.cos(i),$=Math.sin(i),J=S,le=h,re=(q,C,K,_)=>{let B=P*q,a=P*o*K,w=Q+D*B-$*a,M=se+$*B+D*a,V=x.y+x.sx*(w-Q)+x.sz*(M-se),X=V-(r?.31:.2)*P+P*le*(C+J*q*.5);t.push(w,X,M),n.push(P>.05?P*1.35:P),d.push(A,_),p.push(X-V)};if(r){let q=r[Ie(P)],C=q.d.length?q.d:q.p,K=C[(z*7+(z>>4))%C.length],_=K.pos,B=K.nrm;K.hi??=_.reduce((a,w,M)=>M%3===1?Math.max(a,w):a,-9),P>.05&&le*K.hi>.62&&(le*=.62/(le*K.hi)),le*K.hi>.45&&(J=Math.min(J,.08));for(let a=0;a<K.edge.length;a++){re(_[a*3],_[a*3+1],_[a*3+2],K.edge[a]);let w=B[a*3]/P-B[a*3+1]*J*.5/P,M=B[a*3+1]/(P*le),V=B[a*3+2]/(P*o),X=D*w-$*V,T=$*w+D*V,H=X-x.sx*M,Z=T-x.sz*M,ee=Math.hypot(H,M,Z)||1;e.push(H/ee,M/ee,Z/ee),k.push(K.crack[a])}for(let a of K.index)b.push(O+a)}else{Pe(E,L,G,O,re,b);for(let q=O;q<t.length/3;q++)e.push(0,0,0),k.push(0)}Y.reach=Math.max(...Array.from({length:t.length/3-O},(q,C)=>Math.hypot(t[3*(O+C)]-Q,t[3*(O+C)+2]-se))),Y.top=Math.max(...Array.from({length:t.length/3-O},(q,C)=>t[3*(O+C)+1]));let de=P>.05?12:P>.015?8:5,pe=l.length/3,W=P*(r?le*.3:h*.52),ie=Q-.866*W*.85,ue=se-.5*W*.85,ae=(q,C,K)=>{let _=g(q,C);l.push(q,(_?_.y:x.y)+.003,C),u.push(K,Math.max(0,Math.min(1,(y.edge(q,C)+.012)/.02)))};ae(ie,ue,0);for(let q=0;q<de;q++){let C=q/de*2*Math.PI,K=1.08,_=Math.cos(C)*P*K,B=Math.sin(C)*P*o*K,a=D*_-$*B,w=$*_+D*B,M=Math.max(0,-(a*.866+w*.5))/P*.8*W;ae(ie+a-.866*M,ue+w-.5*M,1)}for(let q=0;q<de;q++)m.push(pe,pe+1+(q+1)%de,pe+1+q)}let N=new ze;for(let[Y,Q,se]of[["position",t,3],["girth",n,1],["worn",d,2],["foot",p,1],["crack",k,1]])N.setAttribute(Y,new ye(Q,se));N.setIndex(b),r?N.setAttribute("normal",new ye(e,3)):N.computeVertexNormals();let R=new Se(N,new Ce);R.name="path_shale",We(R.material,-1,!!r);let j=R.material.onBeforeCompile;R.material.customProgramCacheKey=()=>"crag-by-the-walk"+(r?"-made":""),R.userData.made=!!r,R.material.onBeforeCompile=(Y,Q)=>{j(Y,Q),Y.fragmentShader=(r?`#define CRAG_WALK
`:"")+Y.fragmentShader.replace("gl_FragColor.rgb *= mix(vec3(.40, .40, .49), vec3(1.), sceneVisibility);","gl_FragColor.rgb *= mix(vec3(.70, .72, .84), vec3(1.), sceneVisibility);      // (in shade a walk stone is a cooler mid grey, lighter than the turf's shade: at .40 they had been black, Eric's standing rule)").replace("#include <alphamap_fragment>",(r?`diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.81,.77,.71),vec3(.54,.50,.44),.18);      // (the Blender set keeps its own light and shade: drawn halfway to the earth it was a blank white)
`:`diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.,.96,.90),vec3(.66,.63,.58),.55);
`)+"#include <alphamap_fragment>")};let F=new ze;F.setAttribute("position",new ye(l,3)),F.setAttribute("spot",new ye(u,2)),F.setIndex(m);let ce=new Ce({color:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});ce.customProgramCacheKey=()=>"walk-stone-shade",ce.onBeforeCompile=Y=>{Y.vertexShader=`attribute vec2 spot; varying vec2 vSpot;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=spot;`),Y.fragmentShader=`varying vec2 vSpot;
`+Y.fragmentShader.replace("#include <color_fragment>","float k_=max(fwidth(vSpot.x),.02); diffuseColor=vec4(.075,.040,.034,vSpot.y*.34*(1.-smoothstep(.20,1.,vSpot.x+.5*k_)));      // (small and soft: a hard dark rim had made each stone a hollow, Eric 30 December)")};let ve=new Se(F,ce);return ve.name="path_shale_shade",ve.renderOrder=1,R.add(ve),R.userData.count=z,R.userData.laid=y.stones.filter(Y=>Y.top!==void 0),R}export{Re as a,St as b,At as c,Rt as d,Ot as e,Mt as f,Vt as g};
