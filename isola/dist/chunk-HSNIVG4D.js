import{c as et,d as tt,e as ot,p as Ue,q as Ke,r as Ye,z as st}from"./chunk-WKYYNJAH.js";import{a as Je,f as ke}from"./chunk-UK5VXGQW.js";import{Ca as Re,Ga as be,Ha as Ne,Ia as Pe,ia as Ze,sa as we,ta as Qe}from"./chunk-JSTL4IB7.js";var Fe=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],at=[3.215,3.375],ze=[3.24,3.296],xt=.112,qt=({foot:f,lean:l},p)=>[f[0]+l[0]*(p-f[1]),f[2]+l[1]*(p-f[1])],he=f=>f.toFixed(4),rt=({foot:f,lean:l})=>`vec2(${he(f[0])}, ${he(f[2])}) + vec2(${he(l[0])}, ${he(l[1])}) * (p.y - ${he(f[1])})`,Rt=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 p) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${rt(Fe[1])} : ${rt(Fe[0])}); float r = length(d), up = p.y - (second > .5 ? ${he(Fe[1].ground)} : ${he(Fe[0].ground)});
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
  k *= 1. - .42 * exp(-max(${he(ze[0])} - p.y, 0.) / .016) * step(p.y, ${he((ze[0]+ze[1])/2)}) - .20 * exp(-max(p.y - ${he(ze[1])}, 0.) / .007) * step(${he((ze[0]+ze[1])/2)}, p.y);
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
`;function Pt(f,l){let p=[],a=[],b=new we,c=e=>.6436*(e.x+1.75)-.7654*(e.z+4.387),y=-1/0;if(f.traverse(e=>{if(!e.isMesh||!e.geometry.attributes.position?.array)return;let v=e.material?.name||"";if(v===l.materials.roofPaint1||v===l.materials.roofPaint2){e.updateWorldMatrix(!0,!1);let s=e.geometry.attributes.position,d=e.matrixWorld,m=d.elements,M=m[1]===0&&m[9]===0;if(p.push({p:s,world:d,upright:M}),M)for(let L=0;L<s.count;L++)y=Math.max(y,s.getY(L)*m[5]+m[13]);else for(let L=0;L<s.count;L++)y=Math.max(y,b.fromBufferAttribute(s,L).applyMatrix4(d).y)}else v.startsWith(l.prefixes.houseChimney)&&(e.updateWorldMatrix(!0,!1),a.push(c(new Qe().setFromObject(e).getCenter(b))))}),!Number.isFinite(y))return null;let t=[],u=[],g=y-.08,r=1/0,o=-1/0;for(let{p:e,world:v,upright:s}of p){let d=v.elements;for(let m=0;m<e.count;m++){if(s&&e.getY(m)*d[5]+d[13]<=g||(b.fromBufferAttribute(e,m).applyMatrix4(v),b.y<=g))continue;let M=c(b);t.push({x:b.x,y:b.y,z:b.z,a:M}),r=Math.min(r,M),o=Math.max(o,M)}}for(let e=r+.8;e<=o-.8;e+=.3){if(a.some(m=>Math.abs(m-e)<1))continue;let v=new we,s=0,d=-1/0;for(let m of t)Math.abs(m.a-e)>=.06||(v.add(m),d=Math.max(d,m.y),s++);s&&u.push(v.divideScalar(s).setY(d))}return{spots:u,yaw:Math.atan2(.7654,.6436)}}var it=`
float wsHash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wsNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); vec2 e = vec2(0., 1.);
  return mix(mix(mix(wsHash(i), wsHash(i + e.yxx), u.x), mix(wsHash(i + e.xyx), wsHash(i + e.yyx), u.x), u.y), mix(mix(wsHash(i + e.xxy), wsHash(i + e.yxy), u.x), mix(wsHash(i + e.xyy), wsHash(i + 1.), u.x), u.y), u.z); }
`;var{sin:He,cos:Ge,PI:je,max:ct,sqrt:vt}=Math,Le=2*je;function De(f){let l=[],p=f()*Le,a=(c,y,t)=>{let u=vt(1-y*y);l.push([u*Ge(c),y,u*He(c),t])};a(p,.9+.08*f(),.68+.13*f());let b=6+Math.floor(f()*1.99);for(let c=0;c<b;c++)a(p+(c+.7*(f()-.5))/b*Le,-.02+.32*f(),.8+.18*f());for(let c=0;c<4;c++)a(p+.6+(c+.8*(f()-.5))/4*Le,.48+.24*f(),.77+.11*f());for(let c=0;c<2;c++)a(f()*Le,.05+.8*f(),.9+.06*f());return l}function gt(f,l,p,a,b=15){let c=0,y=0,t=0;for(let[u,g,r,o]of f){let e=ct(0,(u*l+g*p+r*a)/o);c+=e**b,e>y?(t=y,y=e):e>t&&(t=e)}return[c**(-1/b),ct(0,1-(y-t)/y/.1)]}var lt=-.06;function Ie(f,l,p,a,b,c){let y=(g,r,o)=>{let e=Ge(r)*Ge(g),v=He(r),s=Ge(r)*He(g),[d,m]=gt(f,e,v,s),M=1+.012*He(9*e+5*v+f[0][3]*40)*He(7*s-8*v+f[1][3]*50);b(e*d*M,v*d*M,s*d*M,m,o)};for(let g=0;g<p;g++)for(let r=0;r<l;r++)y((r+g%2*.5)/l*Le,lt+(je/2-lt)*g/p,g);y(0,je/2,p);for(let g=0;g+1<p;g++)for(let r=0;r<l;r++){let o=(r+1)%l,e=a+g*l;g%2?c.push(e+r,e+l+r,e+l+o,e+r,e+l+o,e+o):c.push(e+r,e+l+r,e+o,e+o,e+l+r,e+l+o)}let t=a+(p-1)*l,u=a+p*l;for(let g=0;g<l;g++)c.push(t+g,u,t+(g+1)%l)}var ft=`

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
#elif defined(CRAG_MEADOW)
#define MOSS_SPREAD .76
#else
#define MOSS_SPREAD .86
#endif
#ifdef CRAG_MEADOW
#define MOSS_PICK 0.
#define LICHEN_PICK 0.
#else
#define MOSS_PICK .62
#define LICHEN_PICK .30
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


  float has = step(MOSS_PICK, fract(m.x * 3.7)) * (1. - small) * (1. - lapped) * smoothstep(.03, .06, dry) * smoothstep(.15, .55, n.y);
  if (has > 0.) { float base_ = .60 * smoothstep(.10, .62, crack) + .30 * (n.y - .75) - .25 * m.z, field = MOSS_SPREAD * shoreMoss(q) + base_, sunward = MOSS_SPREAD * shoreMoss(q + .006 * SHORE_SUN) + base_;
    float soft = 1.2 * fwidth(field) + .003, moss = smoothstep(.56 - soft, .56 + soft, field) * has, deep = smoothstep(.58, .80, field), tuck = smoothstep(.56 - soft, .56 + soft, field) * (1. - smoothstep(.585, .63, field)), tuft = close > 0. ? wsNoise(q * 150. + 9.) : .5;
    vec3 mc = mix(vec3(.180, .230, .085), vec3(.380, .445, .150), lit) * mix(.74, 1.14, deep) * (.84 + .30 * smoothstep(.35, .75, wsNoise(q * 38. + 2.))) * (.90 + .22 * tuft);
    mc *= 1. + clamp(7. * (sunward - field), -.28, .30);
    c = mix(c, mc, .88 * moss); }

  if (near > 0. && small < 1. && dry > .03) { float tone, heart, lich = shoreLichen(q, px, tone, heart) * near * (1. - small) * smoothstep(.03, .07, dry) * smoothstep(.0, .35, n.y + .15) * step(LICHEN_PICK, fract(m.x * 2.9));
    vec3 lc = tone < .60 ? vec3(.600, .660, .470) : tone < .85 ? vec3(.700, .720, .640) : vec3(.780, .540, .230); lc *= mix(.82, 1.06, lit); lc = mix(lc, lc * vec3(.80, .78, .66), .6 * heart);
    c = mix(c, lc, .72 * lich); }

  vec3 eye = normalize(cameraPosition - p); float spec = dot(reflect(-eye, n), SHORE_SUN), glint = near * smoothstep(.988, .995, spec + .006 * (h - .5)), sheen = pow(1. - max(dot(eye, n), 0.), 3.);
  c = mix(c, vec3(1.0, .975, .930), .60 * glint * wet * lapped); c = mix(c, vec3(.700, .760, .820), .30 * sheen * wet * (1. - lit) * mix(.4, 1., lapped));

  float k = .0006 + .7 * px, back = (1. - lit) * (1. - wet) * (1. - smoothstep(.24 * m.y - k * 3., .24 * m.y + k * 3. + .004, foot + .05 * m.y * (h - .5))); c += vec3(.060, .048, .032) * back + vec3(.018, .026, .032) * (1. - lit) * (1. - smoothstep(.0, .12, dry));

#ifdef CRAG_WALK

  float lip = foot - .006 * m.y / .06 * (.6 + .8 * wsNoise(q * 23. + 4.)) - .004 * (cloud - .5), lk = .7 * px + .0006;
  float lap = 1. - smoothstep(.004 - lk, .004 + lk, lip), damp_ = (1. - lap) * (1. - smoothstep(.004, .016, lip));

  c *= mix(.78, 1.10, smoothstep(.20, .88, n.y));
  c = mix(c * mix(1., .70, damp_), vec3(.520, .460, .375) * mix(.86, 1.06, lit), lap);
  return c;
#else
  return c * mix(.62, 1., smoothstep(-.002, mix(.016, .20 * m.y, small) + px, foot + .008 * (cloud - .5) * (1. - small)));
#endif
}
`;var{sin:ve,cos:me,PI:yt,hypot:le,abs:$e,max:Ee}=Math,ce=2*yt,wt=(f,l,p)=>{let a=Math.min(1,Ee(0,(p-f)/(l-f)));return a*a*(3-2*a)},se=[10,-1],Se={near:620,far:1e3,last:88,big:96},dt=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],bt=.008,mt=9,kt=8,U=28;function pt(f,l){if(dt.some(([b,c,y])=>le(f-b,l-c)<y))return 0;let p=f-ke.centre[0],a=l-ke.centre[1];return $e(p*ke.axis[0]+a*ke.axis[1])<3.4&&$e(a*ke.axis[0]-p*ke.axis[1])<.95?0:1}var Ve=f=>f>.115?"great":f>.06?"lesser":f>=.022?"small":"grit";function It(f,l,p=()=>!1,a=!1,b=null,c=null){let y=7610,t=()=>{y=y+1831565813|0;let h=Math.imul(y^y>>>15,1|y);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296},u=[],g=[],r=[],o=[],e=[],v=[],s=[],d=[],m=(h,n)=>{let x=f(h,n);return x??null},M=0,L=0,Y=0;function A(h,n,x,S,w=.72,T=!1,R=!1){let H=m(h,n),F=t()*.3,I=.62+.28*t(),$=.56+.34*t(),W=(M*.618034+.21)%1,te=De(t);if(H===null||H<l-.34||H>l+.3||p(h,n,x)||!R&&!pt(h,n)||v.some(([C,D,i])=>le(h-C,n-D)<w*(x+i)))return!1;v.push([h,n,x]);let fe=Y++;if(T)return M++,!0;let ne=x>.115,pe=x>.06,de=ne?a?26:34:pe?a?12:22:a||x<.022?8:12,K=ne?a?7:11:pe?a?5:7:a||x<.022?3:5,ie=me(S),ue=ve(S),re=u.length/3,N=!ne&&x>.05&&!R&&$e(H-l)<bt,z=x>.13&&!R||N?new Array(U).fill(0):null,Z=(C,D,i,k)=>{let _=x*C,X=x*I*i,Q=h+ie*_-ue*X,J=n+ue*_+ie*X,G=H-(R?.3:N?.36:.24)*x+x*$*(D+F*C*.5);if(u.push(Q,G,J),z){let B=Math.round((Math.atan2(J-n,Q-h)/ce+1)*U)%U;z[B]=Math.max(z[B],le(Q-h,J-n))}g.push(x),r.push(W,k),o.push(G-(m(Q,J)??H))};if(c){let C=c[Ve(x)][a?"p":"d"],D=C[(fe*7+(fe>>4))%C.length],{pos:i,nrm:k,edge:_,crack:X}=D;D.hi??=i.reduce((B,P,xe)=>xe%3===1?Math.max(B,P):B,-9);let Q=$*D.hi;ne&&Q>.62&&($*=.62/Q),$*D.hi>.45&&(F=Math.min(F,.08));let J=pe?D.soft??=Mt(D):{pos:i,nrm:k},G=H-(R?.3:N?.36:.24)*x;for(let B=0;B<_.length;B++){let P=B*3,xe=1-wt(l+.002,l+.03,G+x*$*(i[P+1]+F*i[P]*.5)),Oe=k[P]+(J.nrm[P]-k[P])*xe,Ae=k[P+1]+(J.nrm[P+1]-k[P+1])*xe,Te=k[P+2]+(J.nrm[P+2]-k[P+2])*xe;Z(i[P]+(J.pos[P]-i[P])*xe,i[P+1]+(J.pos[P+1]-i[P+1])*xe,i[P+2]+(J.pos[P+2]-i[P+2])*xe,_[B]*(1-.75*xe));let _e=Oe/x-Ae*F*.5/x,qe=Ae/(x*$),ye=Te/(x*I),Ce=le(_e,qe,ye)||1;s.push((ie*_e-ue*ye)/Ce,qe/Ce,(ue*_e+ie*ye)/Ce),d.push(X[B]*(1-.85*xe))}for(let B of D.index)e.push(re+B)}else{Ie(te,de,K,re,Z,e);for(let C=re;C<u.length/3;C++)s.push(0,1,0),d.push(0)}if(N){let C=u.length/3,D=Math.atan2(n-se[1],h-se[0]);for(let i=0;i<U;i++)z[i]||(z[i]=(z[(i+U-1)%U]+z[(i+1)%U])/2||x*.8);for(let i=0;i<2;i++)for(let k=0;k<U;k++){let _=k/U*ce,X=Ee(0,-(me(_)*.866+ve(_)*.5)),Q=i?z[k]*(.62+.3*Math.min(1,2.5*X))+.42*x*X:z[k]*.5,J=me(_-D),G=i&&J>0?Ee(Q,Q+(z[k]*.92+.03-Q)*Math.min(1,3*J)):Q,B=h+me(_)*G,P=n+ve(_)*G;u.push(B,(m(B,P)??H)+.003,P),g.push(x),r.push(-3-.4*J,i),o.push(X),s.push(0,1,0),d.push(0)}for(let i=0;i<U;i++){let k=C+i,_=C+(i+1)%U;e.push(k,_,k+U,_,_+U,k+U)}}else if(z){let C=u.length/3,D=Math.atan2(n-se[1],h-se[0]);for(let i=0;i<U;i++)z[i]||(z[i]=(z[(i+U-1)%U]+z[(i+1)%U])/2||x*.8);for(let i=0;i<4;i++)for(let k=0;k<U;k++){let _=k/U*ce,X=[-.6,0,.5,1][i],Q=Ee(0,-(me(_)*.866+ve(_)*.5)),J=z[k]*(i?.96:.66)+Ee(0,X)*(.022+.1*x+.42*x*Q),G=h+me(_)*J,B=n+ve(_)*J,P=m(G,B)??H;u.push(G,P+.0045,B),g.push(x),r.push(-1.5-.49*me(_-D),X),o.push(Q),s.push(0,1,0),d.push(0)}for(let i=0;i<3;i++)for(let k=0;k<U;k++){let _=C+i*U+k,X=C+i*U+(k+1)%U;e.push(_,X,_+U,X,X+U,_+U)}}return M++,ne&&L++,!0}let q=h=>{let n=me(h),x=ve(h),S=12,w=12;for(;w<60;){let T=m(se[0]+n*w,se[1]+x*w);if(T===null||T<l)break;S=w,w+=.4}if(w>=60)return null;for(let T=0;T<9;T++){let R=(S+w)/2,H=m(se[0]+n*R,se[1]+x*R);H!==null&&H>=l?S=R:w=R}return[se[0]+n*S,se[1]+x*S]},j=b?[-1,1].map(h=>Math.atan2(b.z+h*3.1-se[1],b.x+1.4-se[0])):[],E=h=>j.slice(0,2).some(n=>$e(Math.atan2(ve(h-n),me(h-n)))<.26);for(let h=0;h<mt;h++){let n=(h+.5+.62*(t()-.5))/mt*ce;(!b||!E(n))&&j.push(n)}for(let h of j){let n=q(h),x=q(h+.015);if(!n||!x)continue;let S=le(x[0]-n[0],x[1]-n[1])||1,w=[(x[0]-n[0])/S,(x[1]-n[1])/S],T=[w[1],-w[0]],R=Math.atan2(w[1],w[0]),H=(W,te)=>[n[0]+w[0]*W+T[0]*te,n[1]+w[1]*W+T[1]*te],F=.135+.055*t(),I=t()<.5?-1:1,$=-.2+.2*t();if(A(...H(0,$),F,R+.8*(t()-.5))){A(...H(I*F*(1.34+.3*t()),$+.02+.16*t()),F*(.62+.22*t()),R+1.4*(t()-.5)),A(...H(-I*F*(1.2+.4*t()),$+.12+.18*t()),F*(.4+.2*t()),t()*ce),t()<.75&&A(...H(I*F*(1.9+.8*t()),.1+.4*t()),F*(.38+.22*t()),t()*ce),t()<.6&&A(...H(-I*F*(2.6+1.6*t()),.28+.5*t()),F*(.45+.25*t()),t()*ce);for(let W=0;W<4;W++){let te=(t()+t()+t()-1.5)*1.5;A(...H(te,.02+.6*t()),.022+.042*t()*t()+.012*t(),t()*ce,.9,a&&W%2>0)}}}let ee=0;for(let[h,n,x]of v.filter(([,,S])=>S>.13))for(let S=0;S<kt;S++){let w=t()*ce,T=x*(.86+.75*t()),R=.009+.012*t(),H=h+me(w)*T,F=n+ve(w)*T,I=t()*ce,$=M,W=a&&S%2>0;A(H,F,R,I,.3,W)&&(v.pop(),M=$,W||ee++)}{let h=v.length?j.map(n=>Math.atan2(ve(n),me(n))).sort((n,x)=>n-x):[];h.forEach((n,x)=>{let S=h[x+1]??h[0]+ce,w=q(n),T=q(S),R=q((n+S)/2);if(!w||!T||!R||le(w[0]-R[0],w[1]-R[1])+le(T[0]-R[0],T[1]-R[1])<11)return;let H=(te,fe,ne,pe)=>{let de=n+(S-n)*te,K=q(de),ie=q(de+.015),ue=t()*ce;if(!K||!ie||E(de))return!1;let re=le(ie[0]-K[0],ie[1]-K[1])||1;return A(K[0]+(ie[1]-K[1])/re*ne,K[1]-(ie[0]-K[0])/re*ne,fe,ue,pe)},F=.5+.12*(t()-.5),I=.078+.034*t(),$=-.16+.16*t(),W=I/le(w[0]-T[0],w[1]-T[1]);H(F,I,$,.72),H(F+1.5*W,I*(.52+.2*t()),$+.05,.72),H(F-1.3*W,I*(.34+.16*t()),$+.1+.1*t(),.72);for(let te of[.24])H(te+.08*(t()-.5),.04+.03*t(),-.18+.3*t(),1)})}let ge=(h,n)=>v.filter(([x,S])=>le(h-x,n-S)<4),V=(h,n)=>ge(h,n).length<13&&ge(h,n).every(([x,S])=>ge(x,S).length<14);for(let[h,n]of dt){let x=Math.atan2(n-se[1],h-se[0]);for(let S=0;S<4;S++){let w=S%3?1:-1,T=w*(.75+1.7*t()*t()),R=q(x+T/20),H=.026+.03*t(),F=-.16+.46*t(),I=t()*ce;if(R){let $=le(R[0]-se[0],R[1]-se[1]),W=R[0]+(R[0]-se[0])/$*F,te=R[1]+(R[1]-se[1])/$*F;V(W,te)&&A(W,te,H,I,1.1,a&&S%2>0,!0)}}}for(let[h,n,x]of[[-1.93,-.1,.135],[-1.918,.06,.082],[-1.944,.17,.05]]){let S=q(h),w=t()*ce;S&&A(S[0]+me(h)*n,S[1]+ve(h)*n,x,w)}let oe=0;if(c){let h=9311,n=()=>{h=h+1831565813|0;let w=Math.imul(h^h>>>15,1|h);return w=w+Math.imul(w^w>>>7,61|w)^w,((w^w>>>14)>>>0)/4294967296},x=c.small[a?"p":"d"],S=c.grit[a?"p":"d"];for(let w of j){let T=q(w),R=q(w+.015);if(!T||!R)continue;let H=le(R[0]-T[0],R[1]-T[1])||1,F=[(R[0]-T[0])/H,(R[1]-T[1])/H],I=[F[1],-F[0]],$=n()<.5?-1:1,W=-.16+.2*n(),te=$*(.75+.6*n()),fe=[T[0]+I[0]*W+F[0]*te,T[1]+I[1]*W+F[1]*te],ne=[];for(let pe=0;pe<40&&ne.length<(a?7:10);pe++){let de=ne.length<3,K=de?.032+.018*n():.014+.012*n(),ie=n()*ce,ue=(de?.1:.26)*Math.sqrt(n()),re=fe[0]+me(ie)*ue*1.4,N=fe[1]+ve(ie)*ue,z=m(re,N);if(z===null||z>l+.035||z<l+.003||p(re,N,K)||!pt(re,N)||ne.some(([G,B,P])=>le(re-G,N-B)<.92*(K+P))||v.some(([G,B,P])=>le(re-G,N-B)<K+P))continue;ne.push([re,N,K]);let Z=de?x:S,C=Z[(oe*5+3)%Z.length],D=n()*ce,i=me(D),k=ve(D),_=.6+.25*n(),X=.58+.24*n(),Q=(oe*.414214+.63)%1,J=u.length/3;for(let G=0;G<C.edge.length;G++){let B=C.pos[G*3],P=C.pos[G*3+1],xe=C.pos[G*3+2],Oe=K*B,Ae=K*_*xe,Te=re+i*Oe-k*Ae,_e=N+k*Oe+i*Ae,qe=z-.34*K+K*X*P;u.push(Te,qe,_e),g.push(K),r.push(Q,C.edge[G]),o.push(qe-(m(Te,_e)??z));let ye=C.nrm[G*3]/K,Ce=C.nrm[G*3+1]/(K*X),Be=C.nrm[G*3+2]/(K*_),We=le(ye,Ce,Be)||1;s.push((i*ye-k*Be)/We,Ce/We,(k*ye+i*Be)/We),d.push(C.crack[G])}for(let G of C.index)e.push(J+G);oe++}}}let ae=new Ne;for(let[h,n,x]of[["position",u,3],["girth",g,1],["worn",r,2],["foot",o,1],["crack",d,1]])ae.setAttribute(h,new be(n,x));if(ae.setIndex(e),ae.computeVertexNormals(),c){let h=ae.attributes.normal;for(let n=0;n<h.count;n++)r[n*2]>-.5&&h.setXYZ(n,s[n*3],s[n*3+1],s[n*3+2])}let O=new Pe(ae,new Re);return O.name="shore_stones",O.userData.stones=M,O.userData.boulders=L,O.userData.grit=ee,O.userData.lain=v,O.userData.made=!!c,O.userData.pebbles=oe,Xe(O.material,l,!!c),O}function Mt({pos:f,index:l}){let p=f.length/3,a=new Map,b=new Int32Array(p);for(let o=0;o<p;o++){let e=`${Math.round(f[o*3]*2e3)},${Math.round(f[o*3+1]*2e3)},${Math.round(f[o*3+2]*2e3)}`;a.has(e)||a.set(e,o),b[o]=a.get(e)}let c=Array.from({length:p},()=>new Set),y=new Map,t=new Uint8Array(p);for(let o=0;o<l.length;o+=3)for(let e=0;e<3;e++){let v=b[l[o+e]],s=b[l[o+(e+1)%3]];if(v!==s){c[v].add(s),c[s].add(v);let d=Math.min(v,s)*p+Math.max(v,s);y.set(d,(y.get(d)??0)+1)}}for(let[o,e]of y)e===1&&(t[Math.floor(o/p)]=1,t[o%p]=1);let u=Float64Array.from(f);for(let o=0;o<16;o++){let e=o%2?-.53:.5,v=Float64Array.from(u);for(let s=0;s<p;s++){if(b[s]!==s||!c[s].size||t[s])continue;let d=0,m=0,M=0;for(let Y of c[s])d+=u[Y*3],m+=u[Y*3+1],M+=u[Y*3+2];let L=c[s].size;v[s*3]+=e*(d/L-u[s*3]),v[s*3+1]+=e*(m/L-u[s*3+1]),v[s*3+2]+=e*(M/L-u[s*3+2])}u=v}let g=new Float32Array(p*3),r=new Float32Array(p*3);for(let o=0;o<p;o++)for(let e=0;e<3;e++)g[o*3+e]=u[b[o]*3+e];for(let o=0;o<l.length;o+=3){let[e,v,s]=[l[o],l[o+1],l[o+2]].map(ee=>b[ee]*3),d=u[v]-u[e],m=u[v+1]-u[e+1],M=u[v+2]-u[e+2],L=u[s]-u[e],Y=u[s+1]-u[e+1],A=u[s+2]-u[e+2],q=m*A-M*Y,j=M*L-d*A,E=d*Y-m*L;for(let ee of[e,v,s])r[ee]+=q,r[ee+1]+=j,r[ee+2]+=E}for(let o=0;o<p;o++){let e=b[o]*3,v=le(r[e],r[e+1],r[e+2])||1;r[o*3]=r[e]/v,r[o*3+1]=r[e+1]/v,r[o*3+2]=r[e+2]/v}return{pos:g,nrm:r}}function Xe(f,l,p=!1){f.customProgramCacheKey=()=>"crag-dark"+(p?"-made":""),f.onBeforeCompile=a=>{a.vertexShader=`attribute float girth, foot, crack; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal; vCrack = crack;
      { float away = distance(position, cameraPosition), last = mix(${(Se.far/Se.last).toFixed(2)}, ${(Se.far/Se.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Se.near}., ${Se.far}., away * max(1. / girth, last)); }`),a.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN; varying float vCrack;
`+(p?`#define CRAG_SHORE
`:"")+it+ft+(p?ht:"")+a.fragmentShader.replace("#include <color_fragment>",`
      if (vCrag.x < -2.5) diffuseColor.rgb = cragContact(vCragAt, vCrag.z, vCrag.w, (-3. - vCrag.x) / .4); else if (vCrag.x < -.5) diffuseColor.rgb = cragHollow(vCragAt, vCrag.z, vCrag.w, (-1.5 - vCrag.x) / .49, vCragAt.y - .0045 - (${l.toFixed(4)})); else
      { diffuseColor.rgb = ${p?"shorePaint":"cragPaint"}(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), ${p?".12":"mix(.62, .92, smoothstep(.05, .10, vCrag.y))"})), vCrag.xyz, vCragAt.y - (${l.toFixed(4)}), vCrag.w${p?", vCrack":""});
      ${p?`
        float cpx = fwidth(vCrack) + .02;
        #ifdef CRAG_WALK

        diffuseColor.rgb = mix(diffuseColor.rgb * mix(1., .62, smoothstep(.50 - cpx, .50 + cpx, vCrack)), vec3(.600, .545, .460), .85 * smoothstep(.70 - cpx, .70 + cpx, vCrack));
        #else
        diffuseColor.rgb *= mix(vec3(1.), vec3(.42, .38, .46), smoothstep(.62 - cpx, .62 + cpx, vCrack)) * mix(1., 1.07, smoothstep(.30, .42, vCrack) * (1. - smoothstep(.48, .62, vCrack)));
        #endif

        diffuseColor.rgb *= mix(vec3(.74, .72, .70), vec3(1.), smoothstep(.012, .034, vCrag.y)) * mix(vec3(.88, .87, .86), vec3(1.), smoothstep(.034, .065, vCrag.y));`:""} }`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb *= mix(vec3(.40, .40, .49), vec3(1.), sceneVisibility);`)}}var{smoothstep:Me}=Ze,ut=[];for(let[f,l]of[Ue,Ke,Ye].entries()){let p=0;for(let a=1;a<l.length;a++){let[b,c]=l[a-1],y=l[a][0]-b,t=l[a][1]-c,u=Math.hypot(y,t);ut.push({x:b,z:c,along:p,route:f,len:u,u:y/u,v:t/u}),p+=u}}function _t(f,l){let p=l===1?1:Me(f,1.14,2.4),a=l===0?Me(f,13,16):l===1?Me(f,14,16):Me(f,10,12);return p*(1-a)}function Ct(f,l){let p=2,a,b,c;for(let o of ut){let e=f-o.x,v=l-o.z;if(Math.abs(e)>2||Math.abs(v)>2)continue;let s=e*o.u+v*o.v,d=v*o.u-e*o.v,m=Math.max(0,Math.min(s,o.len)),M=(s-m)**2+d*d;M>=p||(p=M,a=o,b=m,c=d)}if(!a)return 0;let y=a.route,t=a.along+b,u=Math.abs((c<0?-1:1)*Math.sqrt(p)-et(t,y))/tt(t,y),g=1-Me(u,.22,1.13),r=Me(u,.75,1.16)*(1-Me(u,1.16,1.86));return _t(t,y)*(-.072*g+r*(.023+.012*Math.sin(t*4.3)))}function zt(f,l,p,a){f.updateWorldMatrix(!0,!1);let b=f.geometry,c=b.attributes.position,y=b.index.array,t=f.matrixWorld,u=new we(0,1,0).transformDirection(t),g=new we().setFromMatrixScale(t);if(u.y<.999)throw Error("Expected upright island");let r=new Float32Array(c.count*3),o=new Uint8Array(c.count),e=new we,v=new Map;for(let s=0;s<c.count;s++){if(e.fromBufferAttribute(c,s).applyMatrix4(t),e.y<.09&&e.y>-.04){let d=Je(p,e.x,e.y,e.z,a);d!==e.y&&(c.setY(s,c.getY(s)+(d-e.y)/g.y),e.y=d)}if(e.x>-12&&e.x<28&&e.z>-19&&e.z<16&&e.y>.14){let d=Ct(e.x,e.z)+st(e.x,e.y,e.z,l);d!==0&&(c.setY(s,c.getY(s)+d/g.y),e.y+=d,o[s]=1)}p&&e.y<.17&&e.y>-.058&&(e.z>13&&e.z<18&&e.x>8&&e.x<14||e.z<-16&&e.z>-21&&e.x>-11&&e.x<-6)&&(o[s]=1),e.toArray(r,s*3)}c.needsUpdate=!0;for(let s=0;s<y.length;s+=3){if(!(o[y[s]]||o[y[s+1]]||o[y[s+2]]))continue;let d=3*y[s],m=3*y[s+1],M=3*y[s+2],L=r[d],Y=r[d+2],A=r[m]-L,q=r[m+2]-Y,j=r[M]-L,E=r[M+2]-Y,ee=A*E-q*j;if(Math.abs(ee)<1e-7)continue;let ge={i:d,j:m,l:M,x:L,z:Y,u:A,v:q,a:j,b:E,det:ee};for(let V=Math.floor(L+Math.min(0,A,j));V<=L+Math.max(0,A,j);V++)for(let oe=Math.floor(Y+Math.min(0,q,E));oe<=Y+Math.max(0,q,E);oe++){let ae=128*V+oe;v.has(ae)||v.set(ae,[]),v.get(ae).push(ge)}}return(s,d)=>{for(let m of v.get(Math.floor(s)*128+Math.floor(d))||[]){let M=s-m.x,L=d-m.z,Y=(M*m.b-L*m.a)/m.det,A=(L*m.u-M*m.v)/m.det;if(Y>=-1e-5&&A>=-1e-5&&Y+A<=1.00001){let q=r[m.i+1],j=r[m.j+1]-q,E=r[m.l+1]-q;return{y:q+Y*j+A*E,sx:(j*m.b-E*m.v)/m.det,sz:(E*m.u-j*m.a)/m.det}}}}}var St=[11,3,3];function At(f,l,p=1880){let a=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,b=[],c=[],y=[],t=[[],[],[]];l((g,r,o,e)=>b.push([g,r,o,e,(Math.imul(Math.round(g*200),73856093)^Math.imul(Math.round(r*200),19349663))>>>0])),b.sort((g,r)=>g[4]%9973-r[4]%9973||g[0]-r[0]);let u=(g,r,o,e,v=.8,s=null)=>{if(s)for(let d=0;d<14&&f(g,r)<.012;d++)g+=s[0]*.01,r+=s[1]*.01;f(g,r)<(o>.03?.01:-.07)||f(g,r)>.19||c.some(d=>Math.hypot(d.x-g,d.z-r)<v*(o+d.r))||c.push({x:g,z:r,r:o,turn:e,flat:.6+.2*a(),tall:.6+.2*a(),tip:.22*(a()-.5),lead:s})};for(let g of b){let[r,o]=g;if(o>10.6||o<-15.2||Math.hypot(r-2.4,o+1.85)<1.1||Math.hypot(r+5.1,o+7.15)<1.3||Math.hypot(r-23.7,o+.65)<2.2)continue;let e=t[o<-2.5?2:r>10.9&&o<6?1:0];e.length<110&&e.push(g)}for(let[g,r]of St.entries())for(let o=0;o<r;o++){let e=-1,v;for(let E of t[g]){let ee=Math.min(4,...y.map(([ge,V])=>Math.hypot(ge-E[0],V-E[1])))*(.62+.38*(E[4]%997/997));ee>e&&(e=ee,v=E)}let[s,d,m,M]=v;for(let E=0;E<24&&f(s,d)<.1;E++)s+=m*.01,d+=M*.01;let L=Math.atan2(m,-M),Y=o%4===1,A=(Y?.108:.058)+.02*a(),q=a()<.5?-1:1,j=(E,ee)=>[s-M*E+m*ee,d+m*E+M*ee];y.push([s,d]),u(...j(0,.004+.024*a()+(Y?.035:0)),A,L+.5*(a()-.5),.8,[m,M]),Y&&c.length&&c[c.length-1].r===A&&Object.assign(c[c.length-1],{flat:.72,tall:.5,tip:.05}),u(...j(q*A*(1.28+.25*a()),.02+.03*a()),A*(.56+.16*a()),L+1.3*(a()-.5)),u(...j(-q*A*(1.16+.3*a()),.03+.04*a()),A*(.34+.14*a()),6.28*a()),a()<.5&&u(...j(q*A*(2.1+.6*a()),.02+.05*a()),A*(.3+.12*a()),6.28*a());for(let E=0;E<4;E++)u(...j((a()+a()-1)*.24,.05+.085*a()),.007+.007*a(),6.28*a(),1.1)}return c}function Vt(f,l,p,a,b=ot([Ue,Ke,Ye]),c=null){let y=zt(f,l,p,a),t=[],u=[],g=[],r=[],o=[],e=[],v=[],s=[],d=[],m=[],M=0,L=5190,Y=()=>(L=Math.imul(L,1664525)+1013904223>>>0)/4294967296;b.stones=At(b.edge,b.rims);for(let V of b.stones){let{x:oe,z:ae,r:O,turn:h,flat:n,tall:x,tip:S}=V,w=y(oe,ae),T=De(Y);if(!w||Math.abs(w.sx)+Math.abs(w.sz)>.65)continue;let R=(++M*.618034+.21)%1,[H,F]=O>.05?[14,5]:O>.028?[10,3]:O>.015?[7,2]:[5,2],I=t.length/3,$=Math.cos(h),W=Math.sin(h),te=S,fe=x,ne=(N,z,Z,C)=>{let D=O*N,i=O*n*Z,k=oe+$*D-W*i,_=ae+W*D+$*i,X=w.y+w.sx*(k-oe)+w.sz*(_-ae),Q=X-(c?.31:.2)*O+O*fe*(z+te*N*.5);t.push(k,Q,_),r.push(O>.05?O*1.35:O),g.push(R,C),o.push(Q-X)};if(c){let N=c[Ve(O)],z=N.d.length?N.d:N.p,Z=z[(M*7+(M>>4))%z.length],C=Z.pos,D=Z.nrm;Z.hi??=C.reduce((i,k,_)=>_%3===1?Math.max(i,k):i,-9),O>.05&&fe*Z.hi>.62&&(fe*=.62/(fe*Z.hi)),fe*Z.hi>.45&&(te=Math.min(te,.08));for(let i=0;i<Z.edge.length;i++){ne(C[i*3],C[i*3+1],C[i*3+2],Z.edge[i]);let k=D[i*3]/O-D[i*3+1]*te*.5/O,_=D[i*3+1]/(O*fe),X=D[i*3+2]/(O*n),Q=$*k-W*X,J=W*k+$*X,G=Q-w.sx*_,B=J-w.sz*_,P=Math.hypot(G,_,B)||1;e.push(G/P,_/P,B/P),v.push(Z.crack[i])}for(let i of Z.index)u.push(I+i)}else{Ie(T,H,F,I,ne,u);for(let N=I;N<t.length/3;N++)e.push(0,0,0),v.push(0)}V.reach=Math.max(...Array.from({length:t.length/3-I},(N,z)=>Math.hypot(t[3*(I+z)]-oe,t[3*(I+z)+2]-ae))),V.top=Math.max(...Array.from({length:t.length/3-I},(N,z)=>t[3*(I+z)+1]));let pe=O>.05?12:O>.015?8:5,de=s.length/3,K=O*(c?fe*.3:x*.52),ie=oe-.866*K*.85,ue=ae-.5*K*.85,re=(N,z,Z)=>{let C=y(N,z);s.push(N,(C?C.y:w.y)+.003,z),d.push(Z,Math.max(0,Math.min(1,(b.edge(N,z)+.012)/.02)))};re(ie,ue,0);for(let N=0;N<pe;N++){let z=N/pe*2*Math.PI,Z=1.08,C=Math.cos(z)*O*Z,D=Math.sin(z)*O*n*Z,i=$*C-W*D,k=W*C+$*D,_=Math.max(0,-(i*.866+k*.5))/O*.8*K;re(ie+i-.866*_,ue+k-.5*_,1)}for(let N=0;N<pe;N++)m.push(de,de+1+(N+1)%pe,de+1+N)}let A=new Ne;for(let[V,oe,ae]of[["position",t,3],["girth",r,1],["worn",g,2],["foot",o,1],["crack",v,1]])A.setAttribute(V,new be(oe,ae));A.setIndex(u),c?A.setAttribute("normal",new be(e,3)):A.computeVertexNormals();let q=new Pe(A,new Re);q.name="path_shale",Xe(q.material,-1,!!c);let j=q.material.onBeforeCompile;q.material.customProgramCacheKey=()=>"crag-by-the-walk"+(c?"-made":""),q.userData.made=!!c,q.material.onBeforeCompile=(V,oe)=>{j(V,oe),V.fragmentShader=(c?`#define CRAG_WALK
`:"")+V.fragmentShader.replace("gl_FragColor.rgb *= mix(vec3(.40, .40, .49), vec3(1.), sceneVisibility);","gl_FragColor.rgb *= mix(vec3(.70, .72, .84), vec3(1.), sceneVisibility);      // (in shade a walk stone is a cooler mid grey, lighter than the turf's shade: at .40 they had been black, Eric's standing rule)").replace("#include <alphamap_fragment>",(c?`diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.81,.77,.71),vec3(.54,.50,.44),.18);      // (the Blender set keeps its own light and shade: drawn halfway to the earth it was a blank white)
`:`diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.,.96,.90),vec3(.66,.63,.58),.55);
`)+"#include <alphamap_fragment>")};let E=new Ne;E.setAttribute("position",new be(s,3)),E.setAttribute("spot",new be(d,2)),E.setIndex(m);let ee=new Re({color:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});ee.customProgramCacheKey=()=>"walk-stone-shade",ee.onBeforeCompile=V=>{V.vertexShader=`attribute vec2 spot; varying vec2 vSpot;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSpot=spot;`),V.fragmentShader=`varying vec2 vSpot;
`+V.fragmentShader.replace("#include <color_fragment>","float k_=max(fwidth(vSpot.x),.02); diffuseColor=vec4(.075,.040,.034,vSpot.y*.34*(1.-smoothstep(.20,1.,vSpot.x+.5*k_)));      // (small and soft: a hard dark rim had made each stone a hollow, Eric 30 December)")};let ge=new Pe(E,ee);return ge.name="path_shale_shade",ge.renderOrder=1,q.add(ge),q.userData.count=M,q.userData.laid=b.stones.filter(V=>V.top!==void 0),q}export{Fe as a,qt as b,Rt as c,Pt as d,Ve as e,It as f,Xe as g,Ct as h,Vt as i};
