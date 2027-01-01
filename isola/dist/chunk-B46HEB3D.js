import{sa as y,ta as _}from"./chunk-JSTL4IB7.js";var u=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],R=[3.215,3.375],m=[3.24,3.296],H=.112,M=({foot:s,lean:i},h)=>[s[0]+i[0]*(h-s[1]),s[2]+i[1]*(h-s[1])],o=s=>s.toFixed(4),$=({foot:s,lean:i})=>`vec2(${o(s[0])}, ${o(s[2])}) + vec2(${o(i[0])}, ${o(i[1])}) * (p.y - ${o(s[1])})`,E=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 p) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${$(u[1])} : ${$(u[0])}); float r = length(d), up = p.y - (second > .5 ? ${o(u[1].ground)} : ${o(u[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${o(H)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${o(R[0])}, p.y) * step(p.y, ${o(R[1])}) * smoothstep(.081, .085, r);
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
  k *= 1. - .42 * exp(-max(${o(m[0])} - p.y, 0.) / .016) * step(p.y, ${o((m[0]+m[1])/2)}) - .20 * exp(-max(p.y - ${o(m[1])}, 0.) / .007) * step(${o((m[0]+m[1])/2)}, p.y);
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
`;function z(s,i){let h=[],v=[],p=new y,w=t=>.6436*(t.x+1.75)-.7654*(t.z+4.387),l=-1/0;if(s.traverse(t=>{if(!t.isMesh||!t.geometry.attributes.position?.array)return;let r=t.material?.name||"";if(r===i.materials.roofPaint1||r===i.materials.roofPaint2){t.updateWorldMatrix(!0,!1);let a=t.geometry.attributes.position,n=t.matrixWorld,e=n.elements,f=e[1]===0&&e[9]===0;if(h.push({p:a,world:n,upright:f}),f)for(let c=0;c<a.count;c++)l=Math.max(l,a.getY(c)*e[5]+e[13]);else for(let c=0;c<a.count;c++)l=Math.max(l,p.fromBufferAttribute(a,c).applyMatrix4(n).y)}else r.startsWith(i.prefixes.houseChimney)&&(t.updateWorldMatrix(!0,!1),v.push(w(new _().setFromObject(t).getCenter(p))))}),!Number.isFinite(l))return null;let g=[],k=[],b=l-.08,d=1/0,x=-1/0;for(let{p:t,world:r,upright:a}of h){let n=r.elements;for(let e=0;e<t.count;e++){if(a&&t.getY(e)*n[5]+n[13]<=b||(p.fromBufferAttribute(t,e).applyMatrix4(r),p.y<=b))continue;let f=w(p);g.push({x:p.x,y:p.y,z:p.z,a:f}),d=Math.min(d,f),x=Math.max(x,f)}}for(let t=d+.8;t<=x-.8;t+=.3){if(v.some(e=>Math.abs(e-t)<1))continue;let r=new y,a=0,n=-1/0;for(let e of g)Math.abs(e.a-t)>=.06||(r.add(e),n=Math.max(n,e.y),a++);a&&k.push(r.divideScalar(a).setY(n))}return{spots:k,yaw:Math.atan2(.7654,.6436)}}export{u as a,M as b,E as c,z as d};
