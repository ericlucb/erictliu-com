import{c as Q,d as X,i as dt,j as xt,k as vt,o as yt}from"./chunk-33GOISSH.js";import{a as ut}from"./chunk-CKWHSMU4.js";import{a as mt,b as ht}from"./chunk-EMWSMH7P.js";import{Aa as U,Ba as ft,Ca as pt,ea as at,g as rt,na as $,oa as ct,ua as it,wa as lt}from"./chunk-XK5EEZDS.js";var j=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],wt=[3.215,3.375],E=[3.24,3.296],Tt=.112,Ct=({foot:n,lean:o},f)=>[n[0]+o[0]*(f-n[1]),n[2]+o[1]*(f-n[1])],_=n=>n.toFixed(4),gt=({foot:n,lean:o})=>`vec2(${_(n[0])}, ${_(n[2])}) + vec2(${_(o[0])}, ${_(o[1])}) * (p.y - ${_(n[1])})`,Et=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 p) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${gt(j[1])} : ${gt(j[0])}); float r = length(d), up = p.y - (second > .5 ? ${_(j[1].ground)} : ${_(j[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${_(Tt)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${_(wt[0])}, p.y) * step(p.y, ${_(wt[1])}) * smoothstep(.081, .085, r);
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
  k *= 1. - .42 * exp(-max(${_(E[0])} - p.y, 0.) / .016) * step(p.y, ${_((E[0]+E[1])/2)}) - .20 * exp(-max(p.y - ${_(E[1])}, 0.) / .007) * step(${_((E[0]+E[1])/2)}, p.y);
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
`;function Pt(n,o){let f=[],a=[],h=new $,u=t=>.6436*(t.x+1.75)-.7654*(t.z+4.387),s=-1/0;if(n.traverse(t=>{if(!t.isMesh||!t.geometry.attributes.position?.array)return;let l=t.material?.name||"";if(l===o.materials.roofPaint1||l===o.materials.roofPaint2){t.updateWorldMatrix(!0,!1);let r=t.geometry.attributes.position,p=t.matrixWorld,e=p.elements,w=e[1]===0&&e[9]===0;if(f.push({p:r,world:p,upright:w}),w)for(let g=0;g<r.count;g++)s=Math.max(s,r.getY(g)*e[5]+e[13]);else for(let g=0;g<r.count;g++)s=Math.max(s,h.fromBufferAttribute(r,g).applyMatrix4(p).y)}else l.startsWith(o.prefixes.houseChimney)&&(t.updateWorldMatrix(!0,!1),a.push(u(new ct().setFromObject(t).getCenter(h))))}),!Number.isFinite(s))return null;let d=[],x=[],v=s-.08,c=1/0,i=-1/0;for(let{p:t,world:l,upright:r}of f){let p=l.elements;for(let e=0;e<t.count;e++){if(r&&t.getY(e)*p[5]+p[13]<=v||(h.fromBufferAttribute(t,e).applyMatrix4(l),h.y<=v))continue;let w=u(h);d.push({x:h.x,y:h.y,z:h.z,a:w}),c=Math.min(c,w),i=Math.max(i,w)}}for(let t=c+.8;t<=i-.8;t+=.3){if(a.some(e=>Math.abs(e-t)<1))continue;let l=new $,r=0,p=-1/0;for(let e of d)Math.abs(e.a-t)>=.06||(l.add(e),p=Math.max(p,e.y),r++);r&&x.push(l.divideScalar(r).setY(p))}return{spots:x,yaw:Math.atan2(.7654,.6436)}}var{sin:L,cos:P,PI:Z,abs:bt,max:V,sqrt:Mt}=Math,Ft=2*Z,$t=(n,o=.04)=>.5*(n+Mt(n*n+o));function kt({lobes:n,deep:o,lean:f=0,off:a,big:h}){let u=h?[0,1,2,3].map(s=>{let d=n[0]+s*1.62+.5*L(n[1]+s*2),x=s?.16+.34*bt(L(n[2]+s*1.7)):.93,v=Mt(1-x*x);return[v*P(d),x,v*L(d),(s?.84:.93)+.08*L(n[1]*3+s*2.3)]}):[];return(s,d)=>{let x=P(d),v=L(d),c=h?.86:.92,i=V(0,x)**c,t=1+o[0]*.7*P(2*s+n[0])+.5*o[1]*P(3*s+n[1]+v)+(h?o[2]*.5*P(5*s+n[2]+2*v):0),l=i*P(s)*t+a[0]*.6*V(0,v)*(1-V(0,v)**3),r=Math.sign(v)*bt(v)**c,p=i*L(s)*t+a[1]*.6*V(0,v)*(1-V(0,v)**3);for(let[e,w,g,m]of u){let b=$t(l*e+r*w+p*g-m)*.8;l-=e*b,r-=w*b,p-=g*b}return[l,r*(1+f*l*.55),p]}}function _t(n,o,f,a,h,u,s=1){let d=(c,i,t)=>h(...n(c,i),t);for(let c=0;c<f;c++)for(let i=0;i<o;i++)d((i+c%2*.5)/o*Ft,-.34+(Z/2+.34)*(c/f)**s,c);d(0,Z/2,f);for(let c=0;c+1<f;c++)for(let i=0;i<o;i++){let t=(i+1)%o,l=a+c*o;c%2?u.push(l+i,l+o+i,l+o+t,l+i,l+o+t,l+t):u.push(l+i,l+o+i,l+t,l+t,l+o+i,l+o+t)}let x=a+(f-1)*o,v=a+f*o;for(let c=0;c<o;c++)u.push(x+c,v,x+(c+1)%o)}var zt=`
float wsHash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wsNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); vec2 e = vec2(0., 1.);
  return mix(mix(mix(wsHash(i), wsHash(i + e.yxx), u.x), mix(wsHash(i + e.xyx), wsHash(i + e.yyx), u.x), u.y), mix(mix(wsHash(i + e.xxy), wsHash(i + e.yxy), u.x), mix(wsHash(i + e.xyy), wsHash(i + 1.), u.x), u.y), u.z); }

vec4 wornRock(vec3 tone, vec3 p, vec3 n, vec3 m, float sea) {
  float px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0009, .0030, px), up = m.y, rock = fract(m.x * 7.31), id = m.x * 91.; vec3 q = p + id;
  float cloud = wsNoise(q * 9.), mid = near > 0. ? wsNoise(q * 38.) : .5, fine = close > 0. ? wsNoise(q * 210.) : .5;
  vec3 c = tone * (.80 + .40 * cloud);
  if (rock < .40) {
    float grain = near > 0. ? wsNoise(q * 95.) : .5, mica = close > 0. ? wsNoise(q * 330. + 7.) : .5; c *= 1. + near * .42 * (grain - .5) + close * .22 * (fine - .5); c = mix(c, c * .50, close * smoothstep(.62, .84, mica) * .7); c = mix(c, c * 1.18 + .03, close * smoothstep(.66, .86, fine) * .6);
  } else if (rock < .74) {
    vec3 lie = normalize(vec3(sin(id), 1.6, cos(id * 1.7))); float d = dot(q, lie) + .010 * cloud + .003 * mid, bed = d * 48. + 3.2 * wsNoise(vec3(d * 17., id, 2.)); float soft_ = clamp(px * 62., .08, 1.);
    float line = smoothstep(.5 - soft_, .5 + soft_, abs(fract(bed) * 2. - 1.)) * wsHash(vec3(floor(bed + .5), 3., 9.)); c *= 1. - .34 * line * (1. - smoothstep(.35, .9, px * 62.)); c *= 1. + near * .16 * (mid - .5);
  } else {
    c *= vec3(.74, .76, .80) * (1. + near * .22 * (mid - .5)); vec3 lie = normalize(vec3(cos(id * 2.3), .8, sin(id * 1.3))); float d = abs(dot(q, lie) * 7. + .22 * cloud + .05 * mid - floor(dot(q, lie) * 7. + .22 * cloud + .05 * mid) - .5);
    float wide = .004 + .026 * wsNoise(q * 5. + 11.) * wsNoise(q * 23. + 4.) * 2.;
    c = mix(c, vec3(.66, .62, .55), (1. - smoothstep(wide * .6, wide + px * 7., d)) * .8 * step(.38, fract(m.x * 23.7)));
  }
  c *= 1. - close * .20 * smoothstep(.34, .20, wsNoise(q * 118. + 2.)) + close * .10 * (fine - .5);

  float dry = p.y - sea, high = smoothstep(.07, .14, dry) * smoothstep(.12, .17, m.z) * smoothstep(.25, .8, n.y);
  if (high > 0.) { vec3 w = q + .030 * vec3(mid, cloud, 1. - mid); float patch_ = .72 * wsNoise(w * 17.) + .46 * wsNoise(w * 53. + 5.) + .16 * (fine - .5), yolk = step(.66, wsNoise(q * 6. + 3.)); c = mix(c, mix(vec3(.40, .43, .33), vec3(.52, .34, .09), yolk) * (.78 + .44 * mid), high * smoothstep(.72, .80 + px * 21., patch_) * .72); }

  float edge = dry + .010 * (cloud - .5), reach = min(.026, m.z * .22), wet = 1. - smoothstep(reach * .75, reach * 1.35, edge), tide = smoothstep(reach * 1.2, reach * 1.6, edge) * (1. - smoothstep(reach * 1.7, reach * 2.6, edge)); c *= 1. + .20 * tide * near;
  return vec4(c, wet);
}
vec3 wornStone(vec3 tone, vec3 p, vec3 n, vec3 eye, vec3 m, float sea) {
  vec4 rock = wornRock(tone, p, n, m, sea); float wet = rock.w, dry = p.y - sea, reach = min(.026, m.z * .22);

  vec3 sun = vec3(.840, .242, .485); float lit = (.52 + .34 * n.y + .60 * smoothstep(-.10, 1., dot(n, sun))) * (.46 + .54 * smoothstep(-.22, .34, m.y));

  vec3 c = mix(rock.rgb, rock.rgb * vec3(.44, .47, .52), wet) * lit * (.62 + .38 * smoothstep(-.004, reach * .8, dry)); vec3 look = normalize(eye - p), mid_ = normalize(look + sun); float sheen = pow(max(dot(n, mid_), 0.), 40.) * .22 + .08 * pow(1. - max(dot(n, look), 0.), 4.);
  return c + wet * sheen * vec3(1., .86, .66);
}
`;var{smoothstep:q}=at,tt=[];for(let[n,o]of[dt,xt,vt].entries()){let f=0;for(let a=1;a<o.length;a++){let[h,u]=o[a-1],s=o[a][0]-h,d=o[a][1]-u,x=Math.hypot(s,d);tt.push({x:h,z:u,along:f,route:n,len:x,u:s/x,v:d/x}),f+=x}}function At(n,o){let f=o===1?1:q(n,1.14,2.4),a=o===0?q(n,13,16):o===1?q(n,14,16):q(n,10,12);return f*(1-a)}function qt(n,o){let f=2,a,h,u;for(let i of tt){let t=n-i.x,l=o-i.z;if(Math.abs(t)>2||Math.abs(l)>2)continue;let r=t*i.u+l*i.v,p=l*i.u-t*i.v,e=Math.max(0,Math.min(r,i.len)),w=(r-e)**2+p*p;w>=f||(f=w,a=i,h=e,u=p)}if(!a)return 0;let s=a.route,d=a.along+h,x=Math.abs((u<0?-1:1)*Math.sqrt(f)-Q(d,s))/X(d,s),v=1-q(x,.22,1.13),c=q(x,.75,1.16)*(1-q(x,1.16,1.86));return At(d,s)*(-.072*v+c*(.023+.012*Math.sin(d*4.3)))}function Nt(n,o,f,a){n.updateWorldMatrix(!0,!1);let h=n.geometry,u=h.attributes.position,s=h.index.array,d=n.matrixWorld,x=new $(0,1,0).transformDirection(d),v=new $().setFromMatrixScale(d);if(x.y<.999)throw Error("Expected upright island");let c=new Float32Array(u.count*3),i=new Uint8Array(u.count),t=new $,l=new Map;for(let r=0;r<u.count;r++){if(t.fromBufferAttribute(u,r).applyMatrix4(d),t.y<.09&&t.y>-.04){let p=ut(f,t.x,t.y,t.z,a);p!==t.y&&(u.setY(r,u.getY(r)+(p-t.y)/v.y),t.y=p)}if(t.x>-12&&t.x<28&&t.z>-19&&t.z<16&&t.y>.14){let p=qt(t.x,t.z)+yt(t.x,t.y,t.z,o);p!==0&&(u.setY(r,u.getY(r)+p/v.y),t.y+=p,i[r]=1)}f&&t.y<.17&&t.y>-.058&&(t.z>13&&t.z<18&&t.x>8&&t.x<14||t.z<-16&&t.z>-21&&t.x>-11&&t.x<-6)&&(i[r]=1),t.toArray(c,r*3)}u.needsUpdate=!0;for(let r=0;r<s.length;r+=3){if(!(i[s[r]]||i[s[r+1]]||i[s[r+2]]))continue;let p=3*s[r],e=3*s[r+1],w=3*s[r+2],g=c[p],m=c[p+2],b=c[e]-g,y=c[e+2]-m,M=c[w]-g,z=c[w+2]-m,T=b*z-y*M;if(Math.abs(T)<1e-7)continue;let N={i:p,j:e,l:w,x:g,z:m,u:b,v:y,a:M,b:z,det:T};for(let W=Math.floor(g+Math.min(0,b,M));W<=g+Math.max(0,b,M);W++)for(let F=Math.floor(m+Math.min(0,y,z));F<=m+Math.max(0,y,z);F++){let k=128*W+F;l.has(k)||l.set(k,[]),l.get(k).push(N)}}return(r,p)=>{for(let e of l.get(Math.floor(r)*128+Math.floor(p))||[]){let w=r-e.x,g=p-e.z,m=(w*e.b-g*e.a)/e.det,b=(g*e.u-w*e.v)/e.det;if(m>=-1e-5&&b>=-1e-5&&m+b<=1.00001){let y=c[e.i+1],M=c[e.j+1]-y,z=c[e.l+1]-y;return{y:y+m*M+b*z,sx:(M*e.b-z*e.v)/e.det,sz:(z*e.u-M*e.a)/e.det}}}}}function Wt([n,o,f],a){let h=Math.atan2(f,n),u=1+.075*Math.cos(3*h+a)+.035*Math.cos(5*h+2.3*a);return[n*u,o>0?o**.34*(1+.1*Math.sin(2.1*n+a)*Math.cos(1.7*f-a)):o,f*u]}function Bt(n,o=.022){let f=0;for(let a of[.12,.35,.7])for(let h=0;h<16;h++)f=Math.max(f,n(h/16*2*Math.PI,a)+.007);return Math.min(o,f)}function Kt(n,o,f,a){let h=Nt(n,o,f,a),u=1366,s=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,d=[],x=[],v=[],c=[],i=[],t=new it,l=0;function r(m,b,y,M,z,T,N,W=!1,F=!1){let k=h(m,b);if(!k||Math.abs(k.sx)+Math.abs(k.sz)>.65)return;t.set(N);let A=Math.cos(z),D=Math.sin(z);for(let R=0,S=1+5*(y>.12?9:6);R<S;R++)s();if(F)return;let ot=Math.imul(Math.round(m*991),73856093)^Math.imul(Math.round(b*991),19349663)|1,H=()=>(ot=Math.imul(ot,1664525)+1013904223>>>0)/4294967296,K=y>.12,Ht=K?22:y>=.03?14:7,et=K?6:y>=.03?4:2,Rt=d.length/3,st=++l*.618034%1,J=kt({lobes:[H()*6.28,H()*6.28,H()*6.28],deep:[.05+.09*H(),.03+.05*H(),.04*H()],lean:(H()-.5)*.5,off:[(H()-.5)*.3,(H()-.5)*.3],big:K}),nt=6.28*st;W&&(k.y+=Bt((R,S)=>{let[I,O,B]=Wt(J(R,S),nt),C=A*y*I-D*M*B,G=D*y*I+A*M*B,Y=h(m+C,b+G);return Y?Y.y-(k.y+k.sx*C+k.sz*G+T*O):-1})),_t(W?(R,S)=>Wt(J(R,S),nt):J,Ht,et,Rt,(R,S,I,O)=>{let B=A*y*R-D*M*I,C=D*y*R+A*M*I,G=k.y+k.sx*B+k.sz*C,Y=O===0?h(m+B,b+C):null;d.push(m+B,Y?Math.min(Y.y,G)-.012-.05*y:G+T*S,b+C),x.push(t.r,t.g,t.b),c.push(W?-y:y),i.push(st,W?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(O/et)**.62)):S)},v,W?.62:1)}let p=[13351324,14272682,13812907,12629151,14864297,13283468];for(let m of tt){let b=s()*m.len,y=m.along+b,M=m.route;if(At(y,M)<.78||s()<.25)continue;let z=s()<.5?-1:1,T=.62+s()*.51,N=Q(y,M)+z*X(y,M)*T,W=m.x+m.u*b-m.v*N,F=m.z+m.v*b+m.u*N,k=Math.atan2(m.v,m.u),A=s()<.39?.082+s()*.046:.04+s()*.034;r(W,F,A*1.12,A*(.8+.26*s()),k+s()*2-1,.009+.055*A,p[Math.floor(s()*5)],!0,A>.12&&T>1)}let e=new ft;e.setAttribute("position",new U(d,3)),e.setAttribute("color",new U(x,3)),e.setAttribute("girth",new U(c,1)),e.setAttribute("worn",new U(i,2)),e.setIndex(v),e.computeVertexNormals();let w=new pt(e,new lt({vertexColors:!0,side:rt}));w.name="path_shale";let g=w.material;return g.customProgramCacheKey=()=>"worn-path-pale",g.onBeforeCompile=m=>{m.uniforms.uGardenBrush=mt(),m.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),m.fragmentShader=ht+`varying vec3 vWorn,vWornAt,vWornN;
`+zt+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn.z<0.?vec3(vWorn.x,.9,-vWorn.z):vWorn,${Number.isFinite(a)?a.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(a)?a.toFixed(4):"-99."}));
      if(vWorn.z<0.)dust=0.;
      rock=mix(rock,vec3(.52,.37,.19)*(.7+.5*wash.g),.62*dust);


      if(vWorn.z<0.){
        vec3 n_=normalize(vWornN); float to=dot(n_.xz,vec2(.866,.500))/max(length(n_.xz),.05)*smoothstep(.02,.22,length(n_.xz)), away=smoothstep(.25,-.65,to), in_=vWorn.y+mix(.03,.12,away)*(wash.r-.5);
        float seam=(1.-smoothstep(.02,mix(.07,.17,away),in_))*mix(.42,.72,away), lip=smoothstep(.05,.14,in_)*(1.-smoothstep(.16,.44,in_)), id_=vWorn.x*61.;
        float broad=wsNoise(vec3(vWornAt.xz*13.,id_)), hollow=smoothstep(.40,.74,broad*.62+wash.b*.42), grown=smoothstep(.70,.78,wsNoise(vec3(vWornAt.xz*46.,id_+4.))*.62+broad*.42);
        rock=rock*mix(vec3(1.05,.98,.88),vec3(1.14,1.02,.80),fract(vWorn.x*5.7))*(.84+.34*broad);
        rock=mix(rock,vec3(.50,.375,.225)*(.74+.52*wash.g),.30+.45*hollow*smoothstep(.1,.5,in_));
        rock=mix(rock,vec3(.335,.350,.235)*(.8+.4*wash.g),.55*grown*smoothstep(.16,.40,in_)*step(.45,fract(vWorn.x*9.1)));
        rock*=1.+lip*mix(.06,-.10,away)-.20*(1.-away)*(1.-smoothstep(.04,.16,in_)); rock=mix(rock,rock*vec3(1.08,.98,.78),(1.-smoothstep(.2,.5,in_))*(1.-away));
        rock*=mix(vec3(1.04,.99,.86),vec3(1.24,1.21,1.12),smoothstep(.16,.42,in_)); { float v=dot(rock,vec3(.2126,.7152,.0722)); rock*=(min(v,.36)+.35*max(0.,v-.36))/max(v,.01); }
        rock=mix(rock,vec3(.215,.140,.074),seam);
      }

      diffuseColor.rgb=mix(rock,rock*(vWorn.z<0.?vec3(1.58,1.36,1.08):vec3(1.42,1.30,1.10))+vec3(.030,.024,.014)*step(0.,vWorn.z),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(a)?a.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(a)?a.toFixed(4):"-99."})),k=vWorn.z<0.?1.:clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},w}export{j as a,Ct as b,Et as c,Pt as d,zt as e,qt as f,Kt as g};
