import{c as Xt,h as Zt,i as Mt}from"./chunk-M4LJYVAQ.js";import{a as Jt}from"./chunk-BAVQYEY7.js";import{B as Pt,Ba as xt,Ca as Kt,Da as Yt,F as $t,H as Ut,Ya as bt,fa as wt,g as Gt,ga as yt,ka as ht,oa as at,pa as It,t as Ot,va as Vt,xa as jt,y as dt}from"./chunk-3CJ6TN35.js";var kt=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],qt=[3.215,3.375],be=.112,Ve=({foot:t,lean:e},a)=>[t[0]+e[0]*(a-t[1]),t[2]+e[1]*(a-t[1])],G=t=>t.toFixed(4),Qt=({foot:t,lean:e})=>`vec2(${G(t[0])}, ${G(t[2])}) + vec2(${G(e[0])}, ${G(e[1])}) * (p.y - ${G(t[1])})`,je=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 p) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${Qt(kt[1])} : ${Qt(kt[0])}); float r = length(d), up = p.y - (second > .5 ? ${G(kt[1].ground)} : ${G(kt[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${G(be)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${G(qt[0])}, p.y) * step(p.y, ${G(qt[1])}) * smoothstep(.081, .085, r);
  if (inLash > .5) {
    float lay = sin((turn * 44. + p.y * 58.) * 6.2831853), seen = 1. - smoothstep(.0022, .0060, px);
    return c * vec3(.965, .92, .84) * (1. + seen * (.20 * lay - .10));
  }

  float h = p.y + second * 3.7, sway = wRound(vec2(turn * 4., h * 1.3), 4.), t = turn + .012 * (sway - .5), dab = .66 * wRound(vec2(t * 15., h * 2.1), 15.) + .34 * wRound(vec2(t * 34., h * 4.6 + 9.), 34.), hair = mix(.5, wRound(vec2(t * 96., h * 9.), 96.), 1. - smoothstep(.0012, .0045, px));
  float t2 = t + .013; vec2 out_ = d / max(r, .001); float edge = .66 * wRound(vec2(t2 * 15., h * 2.1), 15.) + .34 * wRound(vec2(t2 * 34., h * 4.6 + 9.), 34.) - dab, faces = dot(out_, vec2(.866, .500));
  float soft = .02 + 14. * px, cleft = 1. - smoothstep(.375 - soft, .375 + soft, dab), pale = smoothstep(.54 - 2. * soft, .54 + 2. * soft, dab);
  vec3 k = c; float lum = dot(k, vec3(.3, .55, .15));
  k = mix(k * vec3(.80, .66, .52), vec3(lum) * vec3(.98, .90, .78), .22 + .34 * pale + .30 * (sway - .3)); k *= mix(.82, 1.17, pale) * (1. + .16 * (hair - .5)); k = mix(k, k * vec3(.46, .40, .46), .80 * cleft);
  k *= 1. + clamp(2.6 * edge * dot(vec2(-out_.y, out_.x), vec2(.866, .500)), -.20, .24); k *= mix(vec3(.76, .79, .92), vec3(1.12, 1.03, .90), smoothstep(-.45, .65, faces));
  k *= 1. - .42 * exp(-max(${G(qt[0])} - p.y, 0.) / .016) * step(p.y, ${G(qt[0])});
  k = mix(k, vec3(lum) * vec3(1.42, 1.22, .94), .62 * smoothstep(3.40, 3.56, p.y + .10 * (dab - .5)));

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
`;var Me=t=>Math.min(1,Math.max(0,t));function O(t){let e=Me(t);return e*e*(3-2*e)}function te(t,e,a,o,u=.02){let i=a-u;if(!t||i<-.05||i>.055)return a;let f=(e-t.x0)/t.cw-.5,g=(o-t.z0)/t.ch-.5,d=Math.floor(f),c=Math.floor(g),p=t.N;if(d<2||d>=p-3||c<2||c>=p-3)return a;let s=f-d,r=g-c,l=0;for(let m=0,h=d-2+p*(c-2);m<6;m++,h+=p){let w=m===0?1-r:m===1?4-3*r:m===2?6-2*r:m===3?4+2*r:m===4?1+3*r:r,M=t.h;l+=w*((1-s)*M[h]+(4-3*s)*M[h+1]+(6-2*s)*M[h+2]+(4+2*s)*M[h+3]+(1+3*s)*M[h+4]+s*M[h+5])}let n=l/256-a;return a+Math.max(-.011,Math.min(.011,n))*O((.054-i)/.035)*O((i+.05)/.031)*O((.036-Math.abs(n))/.02)}function ee(t,e){let a=Math.sqrt(Math.min((t-10.75)**2+(e-15.08)**2,(t+8.9)**2+(e+18.1)**2)),o=.57*Math.sin(.63*t+.42*e)+.43*Math.sin(1.37*e-.89*t+1.6);return 1-O((a-1.16)/1.81)*(1-.68*O((o-.22)/.69))}function oe(t,e){let a=O((e-13.55)/1.67),o=10.6-.29*O((e-11.45)/2.75)+.06*a;return Math.abs(t-o)-(.27+.13*a)}function re(t,e){return Math.max(11.85-e,e-15.66,oe(t,e))}function ke(t,e){let a=t<10.45?1.7:4.4,o=O((e-12.2)/.9);return oe(t,e)+o*(.085*Math.sin(2.7*e+a)+.045*Math.sin(6.1*e+2.3*a))-.4*O((e-14.05)/1.05)}function ae(t,e){return O((e-11.65)/1.3)*O((15.7-e)/.45)*(1-O(ke(t,e)/.31))}function Ye(t){return .02+.0027*Math.sin(.89*t)+.00125*Math.sin(1.53*t+.52)+55e-5*Math.sin(.49*t+2.2)}var mt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},qe=`
const vec2 pierCentre=vec2(${mt.centre}), pierAxis=vec2(${mt.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${mt.end[0]}*pair,abs(q.y)-mix(${mt.middle},${mt.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${mt.mooring}))*.76);
}
`,_e=qe+`
float pierContact(vec2 p){
  vec2 d=p-pierCentre;
  if(dot(d,d)>10.24)return 0.;
  vec2 q=pierFrame(d),foot=pierFoot(q);
  foot.x*=mix(1.,.64,step(1.26,abs(q.x)));
  float nearPost=1.-smoothstep(.087,.239,min(length(foot),mooringFoot(q)));
  float covered=1.-smoothstep(.024,.46,length(max(abs(q)-vec2(2.42,.31),0.)));
  vec2 eye=cameraPosition.xz-pierCentre;
  return min(1.,.39*covered+.76*nearPost)*(1.-smoothstep(64.,676.,dot(eye,eye)));
}

float pierHollow(vec2 p){
  vec2 d=p-pierCentre,eye=cameraPosition.xz-pierCentre;
  if(dot(d,d)>10.24||dot(eye,eye)>72.)return 0.;
  vec2 q=pierFrame(d),foot=pierFoot(q);
  foot.x*=mix(1.,.64,step(1.26,abs(q.x)));
  float off=min(length(foot),mooringFoot(q)),wide=.205+.045*sin(q.x*23.+q.y*17.);
  return (.62*(1.-smoothstep(.080,wide,off))+.38*(1.-smoothstep(.086,.118,off)))*(1.-smoothstep(20.,72.,dot(eye,eye)));
}
`,se=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,Xe=`${se}float turfRim(vec2 q,float y,float some){
  float h=y-.02; if(h>.115)return 1.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 1.;
  float inset=mix(d,max(h*24.,0.),.36), lip=smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5);
  return smoothstep(.46,.60,lip+.10*(some-.5));
}
`,Ze=`
${_e}
uniform float uSea, uBankTime;
${se}vec3 paintBank(vec3 c,vec3 p,float px){
  float h=p.y-.02;
  if(h>.115||h<-.10)return c;
  vec2 q=p.xz;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.);
  if(d>1.64 && h>.025)return c;
  vec2 warp=vec2(q.x+.37*q.y,q.y-.26*q.x);
  vec4 pool=texture2D(uGardenBrush,warp*vec2(.28,.4));
  vec4 pebble=texture2D(uGardenBrush,warp.yx*vec2(.69,.94)+pool.g*.13);
  float grit=.388+.45*(pebble.r-.5);
  float silt=smoothstep(.23,.76,.55*pool.r+.25*grit+.2*pebble.g);
  float erosion=.58*(pool.g-.5)+.266*(pebble.r-.5)+.24*(grit-.5);
  float inset=mix(d,max(h*24.,0.),.36);
  float cove=sandCove(q);
  float dry=smoothstep(.04,.51,inset+erosion);
  float reach=.10+.43*cove;
  float grass=smoothstep(-.27,.27,inset-reach+.69*erosion+.26*(pool.r-.5));
  float light=1.+.25*(pool.g-.5)+.18*(grit-.5)+.21*(pebble.g-.5);
  vec3 wet=mix(vec3(.102,.099,.062),vec3(.28,.248,.115),silt);
  vec3 sand=mix(vec3(.41,.299,.147),vec3(.626,.485,.243),silt);
  vec3 moss=mix(vec3(.067,.129,.058),vec3(.275,.319,.085),silt);
  vec3 clay=mix(wet,sand,dry*(.30+.70*cove));
  vec3 bank=mix(clay,moss,grass)*light+vec3(.155,.139,.062)*(pebble.b+.34*pebble.a);
  vec3 turf=mix(c*vec3(.68,.81,.76),c,smoothstep(.03,.085,h));
  vec3 shore=mix(bank,turf,grass*smoothstep(.14,.70,inset));


  vec3 beach=c; float calm=(1.-smoothstep(.022,.075,px))*mix(.62,.94,cove);

  float stand=1.-smoothstep(9.,20.,distance(cameraPosition.xz,q)), rise=p.y-uSea, round_=atan(q.y+1.,q.x-10.)*25.; calm=mix(calm,.97,stand*step(.01,calm));
  if(calm>.01){
    float line=max(.022,px*2.2), skin=dirtSkin(q+.10*vec2(gpNoise(q*4.3),gpNoise(q*4.3+17.)))+.09*(pebble.r-.5);
    beach=mix(vec3(.590,.390,.196),vec3(.770,.540,.276),smoothstep(.50-line,.50+line,skin))*(.93+.14*pool.r);
    beach=mix(mix(vec3(.262,.214,.106),vec3(.352,.284,.140),smoothstep(.46-line,.46+line,skin)),beach,max(smoothstep(.10,.62,cove),.62*stand));
    float tide=.21+.10*(gpNoise(q*1.9)-.5)+.05*(pool.g-.5), damp_=1.-smoothstep(tide-.05-px,tide+.05+px,inset);
    damp_*=1.-stand; beach*=mix(vec3(1.),vec3(.64,.65,.66),damp_);

    float lip=smoothstep(-.27,.27,inset-reach+.16*(pool.r-.5))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5)+.045*(pebble.g-.5);
    float bare=lip;

    if(stand>.0&&lip>.14&&lip<.86)lip-=stand*(.25*max(sodLay(vec2(.81*q.x-.59*q.y,.59*q.x+.81*q.y)/.038+5.7,.05+px/.038),.8*sodLay(vec2(.45*q.x+.89*q.y,-.89*q.x+.45*q.y)/.029+2.9,.05+px/.029))-.11);
    float sward=smoothstep(.50-2.*line,.50+2.*line,lip), under=smoothstep(.22,.50,mix(bare,lip,.25))*(1.-sward);
    beach*=1.-vec3(.30,.27,.30)*under*(1.-.6*damp_);
    if(stand>.0&&sward<.99&&bare>.06){

      float crumb=.5*gpNoise(q*9.)+.5*gpNoise(q*23.+3.), high=smoothstep(.36,.68,gpNoise(q*.95+13.))*(1.-smoothstep(.05,.22,dot(footTraffic(q),vec2(.5)))), face=high*smoothstep(-.10,.10,bare-mix(.42,.17,high)+.24*(crumb-.5));
      float hang=gpNoise(vec2(round_*13.+2.4*gpNoise(q*3.1),bare*5.)), root=(1.-smoothstep(.012,.050+1.2*px,abs(hang-.5)))*smoothstep(.15,.24,bare)*step(.42,gpNoise(q*1.7+21.));
      vec3 earth=mix(vec3(.200,.142,.078),vec3(.330,.232,.128),smoothstep(.38,.62,crumb))*(1.-.52*smoothstep(.28,.50,bare));
      beach=mix(beach,earth,stand*.90*face); beach=mix(beach,mix(vec3(.330,.225,.130),vec3(.120,.075,.045),step(.55,gpNoise(q*5.+2.))),stand*.62*root*high); }
    vec3 young=mix(c*vec3(1.02,1.0,.84),c,smoothstep(.50,.86,lip));
    shore=mix(shore,mix(beach,young,sward),calm);
  }
  if(q.y>11.65 && q.y<15.7 && q.x>9. && q.x<12.){


    vec2 tr=footTraffic(q);
    float worn=smoothstep(.075,.57,dot(tr,vec2(.84,.16))+.36*tr.x*erosion);
    vec3 damp=mix(wet,sand,.24)*light+vec3(.148,.122,.077)*pebble.b;
    damp=mix(damp,beach,calm);
    vec3 trail=mix(damp,c,smoothstep(-.03,.65,inset+.31*erosion*(1.-.75*calm)-.10*calm));
    shore=mix(shore,trail,worn);
  }

  if(stand>.0&&rise<.043){ float under_=1.-smoothstep(-.007,.0005,rise), wet_=1.-smoothstep(.002,.034,rise+.016*(gpNoise(q*1.9)-.5)); shore*=1.-vec3(.40,.39,.36)*stand*wet_*(1.-under_); shore=mix(shore,vec3(.400,.352,.222)*(.90+.20*pool.r),stand*.92*under_); }
  c=shore*(1.-vec3(.48,.42,.34)*pierContact(q));
  float above=(p.y-uSea)*25.;
  float crest=sin(1.53*uBankTime+.52+.82*sin(.74*q.x-.57*q.y)+1.08*(pool.g-.5));
  float line=.021+.034*crest+.043*(pebble.r-.5);
  float film=1.-smoothstep(.0,.053+.50*px,abs(above-line));
  float flakes=smoothstep(.48,.84,pool.r+.34*crest+.47*(pebble.r-.5));
  float lap=1.-smoothstep(.0,.19,above), by=1.-smoothstep(9.,20.,distance(cameraPosition.xz,q));
  c=mix(c,vec3(.195,.241,.197),lap*.37*(1.-.86*by));
  c=mix(c,vec3(.81,.802,.697),(1.-by)*film*(.012+.28*flakes)/(1.+px*5.));


  if(by>.0&&abs(above+.05)<.21){
    float way=atan(q.y+1.,q.x-10.)*25., swell_=.5+.5*sin(.66*uBankTime-.80*way+3.*gpNoise(vec2(way*.45,3.)));
    float press=.58*gpNoise(vec2(way*1.1+3.,uBankTime*.10))+.42*gpNoise(vec2(way*3.1,uBankTime*.14+7.));
    float at_=above+.012-.040*swell_-.075*(gpNoise(q*2.6)-.5)-.030*(gpNoise(q*9.)-.5), wide=.012+.088*smoothstep(.34,.74,press)*(.45+.55*swell_);
    float gap=smoothstep(.36,.50,.55*gpNoise(vec2(way*5.2+11.,uBankTime*.12))+.45*press), hair=gpNoise(vec2(way*9.+5.,at_*46.+2.*press));
    float body=smoothstep(-wide,0.,at_); body*=mix(.45+.75*smoothstep(.25,.80,hair),1.,body);
    c=mix(c,vec3(.83,.82,.73),by*.58*gap*(.45+.55*swell_)*(.55+.45*smoothstep(.30,.65,press))*min(body,1.)*(1.-smoothstep(.004,.016+.4*px,at_)));
  }
  return c*(1.-vec3(.56,.52,.44)*pierHollow(q));
}
`;function Qe(t,e){let a=[],o=[],u=new at,i=r=>.6436*(r.x+1.75)-.7654*(r.z+4.387),f=-1/0;if(t.traverse(r=>{if(!r.isMesh||!r.geometry.attributes.position?.array)return;let l=r.material?.name||"";if(l===e.materials.roofPaint1||l===e.materials.roofPaint2){r.updateWorldMatrix(!0,!1);let n=r.geometry.attributes.position,m=r.matrixWorld,h=m.elements,w=h[1]===0&&h[9]===0;if(a.push({p:n,world:m,upright:w}),w)for(let M=0;M<n.count;M++)f=Math.max(f,n.getY(M)*h[5]+h[13]);else for(let M=0;M<n.count;M++)f=Math.max(f,u.fromBufferAttribute(n,M).applyMatrix4(m).y)}else l.startsWith(e.prefixes.houseChimney)&&(r.updateWorldMatrix(!0,!1),o.push(i(new It().setFromObject(r).getCenter(u))))}),!Number.isFinite(f))return null;let g=[],d=[],c=f-.08,p=1/0,s=-1/0;for(let{p:r,world:l,upright:n}of a){let m=l.elements;for(let h=0;h<r.count;h++){if(n&&r.getY(h)*m[5]+m[13]<=c||(u.fromBufferAttribute(r,h).applyMatrix4(l),u.y<=c))continue;let w=i(u);g.push({x:u.x,y:u.y,z:u.z,a:w}),p=Math.min(p,w),s=Math.max(s,w)}}for(let r=p+.8;r<=s-.8;r+=.3){if(o.some(h=>Math.abs(h-r)<1))continue;let l=new at,n=0,m=-1/0;for(let h of g)Math.abs(h.a-r)>=.06||(l.add(h),m=Math.max(m,h.y),n++);n&&d.push(l.divideScalar(n).setY(m))}return{spots:d,yaw:Math.atan2(.7654,.6436)}}var ze=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],Te=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),_t=new Set(ze.filter(t=>!Te.has(t))),ne=[..._t].map(t=>{let e="LOOK_"+t.toUpperCase();return`#ifndef ${e}
#define ${e}
#endif
`}).join("");var H=.05,E=800,U=720,$=-12,I=-20,{smoothstep:V}=wt,Fe=.34;function st(t,e){return(e===2?.1:.16)*Math.sin(.38*t+e*2.1)+.05*Math.sin(t*1.05+.7)}function zt(t,e){return e===1?.34+.07*Math.sin(t*.5+1):e===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var j=1.75,Nt=t=>(t-$)/H-.5,Et=t=>(t-I)/H-.5;function Se(t,e,a,o,u){let{a:i,b:f,u:g,v:d,len:c,s0:p}=t,s=i+c*g,r=f+c*d,l=Math.max(0,Math.floor(Nt(Math.min(i,s)-j))),n=Math.min(E-1,Math.ceil(Nt(Math.max(i,s)+j))),m=Math.max(0,Math.floor(Et(Math.min(f,r)-j))),h=Math.min(U-1,Math.ceil(Et(Math.max(f,r)+j)));for(let w=m;w<=h;w++){let M=I+(w+.5)*H-f;for(let k=l,y=w*E+l;k<=n;k++,y++){let x=$+(k+.5)*H-i,v=Math.max(0,Math.min(c,x*g+M*d)),b=x-v*g,q=M-v*d,z=b*b+q*q;z>=e[y]||(e[y]===j*j&&u.push(y),e[y]=z,a[y]=M*g-x*d<0?-1:1,o[y]=p+v)}}}function ie(t,e,a,o,u){let i=Math.max(a,Math.min(o,t[e]));t[e]=Math.round(t[e]+(i-t[e])*u)}function Ae(t,e,a,o,u,i,f){let g=a-st(o,u),d=o*10,c=Math.min(f[0].length-1,Math.floor(d)),p=Math.min(f[0].length-1,c+1),s=f[g<0?0:1],r=s[c]+(s[p]-s[c])*(d-c)-Math.abs(g)+.038+.045*Math.sin(2.3*o+(g<0?1.7:4.1)+u)+.03*Math.sin(3.9*o+(g<0?0:2.6)),l=V(o,0,.5)*(1-V(o,i-2.4,i-.8))*(1-V(Math.abs(a),1.35,1.7));if(l<=0)return;let n=V(r,-.18,.33),m=V(r,.12,.5),h=255*.66*n,w=255*.84*Math.sqrt(n);ie(t,2*e,h*(1-.22*m),h+255*.34*m,l),ie(t,2*e+1,w*(1-.1*m),w+255*(.16*m+.24*V(r,-.6,-.1)*(1-n)),l)}function He(t,e,a,o){let u=Math.ceil(a*10)+1,i=[new Float32Array(u),new Float32Array(u)],f=24,g=1.2/f;for(let d=0,c=0;d<u;d++){let p=Math.min(a-1e-4,d*.1);for(;c<e.length-1&&p>=e[c].s0+e[c].len;)c++;let s=e[c],r=p-s.s0,l=st(p,o);for(let n=0;n<2;n++)for(let m=0;m<f;m++){let h=l+(n?1:-1)*(m+.5)*g,w=2*(Math.round(Et(s.b+r*s.v+h*s.u))*E+Math.round(Nt(s.a+r*s.u-h*s.v)));.69*t[w]+.31*t[w+1]>255*Fe&&(i[n][d]+=g)}}return i.map(d=>d.map((c,p)=>{let s=0,r=0;for(let l=-24;l<=24;l++){let n=Math.exp(-l*l/160);s+=n*d[Math.max(0,Math.min(u-1,p+l))],r+=n}return s/r}))}function Ne(t,e){let a=new Float32Array(E*U).fill(j*j),o=new Float32Array(E*U),u=new Float32Array(E*U);for(let i of[0,2]){let f=0,g=e[i],d=[],c=g.slice(1).map(([s,r],l)=>{let[n,m]=g[l],h=Math.hypot(s-n,r-m),w=f;return f+=h,{a:n,b:m,u:(s-n)/h,v:(r-m)/h,len:h,s0:w}}),p=He(t,c,f,i);for(let s of c)Se(s,a,o,u,d);for(let s of d){let r=Math.sqrt(a[s]);a[s]=j*j,(r<1.1||t[2*s+1])&&Ae(t,s,o[s]*r,u[s],i,f,p)}}}function ce(t){let e=367,a=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(E*U*2);function u(c,p,s,r,l){let n=(c-$)/H-.5,m=(p-I)/H-.5;for(let h=Math.max(0,Math.ceil(m-11));h<=Math.min(U-1,m+11);h++)for(let w=Math.max(0,Math.ceil(n-11));w<=Math.min(E-1,n+11);w++){let M=(w-n)*H,k=(h-m)*H,y=M*s+k*r,x=k*s-M*r,v=1-y*y*20-x*x*64,b=1-y*y*3.45-x*x*5.4,q=2*(h*E+w);v>0&&(o[q]+=l*v*v),b>0&&(o[q+1]+=l*b*b)}}for(let[c,p]of t.entries()){let s=0,r=p.slice(1).map(([m,h],w)=>{let[M,k]=p[w],y=m-M,x=h-k,v=Math.hypot(y,x);return s+=v,{x:M,z:k,u:y/v,v:x/v,start:s-v,end:s}}),l=[132,48,138][c],n=[4.3,3.1,1.35][c];for(let m=0;m<l;m++){let h=m%9===0,w=(a()+a()+a()-1.5)*.78+(h?(m%2?1:-1)*1.13:0),M=6.283*a(),k=.51+.21*a(),y=m%2?1:-1,x=0,v=s-a()**2*n;for(let b=a()*k;b<v;b+=k+.11*(a()-.5)){for(;b>r[x].end;)x++;let q=r[x],z=b-q.start,_=c===1?0:1-V(b,.15,2.2),S=zt(b,c)+.3*_,T=w+.19*Math.sin(M+b*1.12)+.13*(a()-.5),F=st(b,c)+S*T+y*(.068+.042*a()),A=q.x+z*q.u-F*q.v,R=q.z+z*q.v+F*q.u;u(A,R,q.u,q.v,(h?.72:1)*(1-V(b,v-.85,v))),y=-y}}}let i=new Uint8Array(o.length);for(let c=0;c<o.length;c+=2)o[c+1]&&(i[c]=Math.round(255*(1-Math.exp(-.154*o[c]))),i[c+1]=Math.round(255*(1-Math.exp(-.027*o[c+1]))));Ne(i,t);for(let c=Math.floor((11-I)/H);c<U;c++){let p=I+(c+.5)*H;for(let s=Math.floor((9-$)/H);s<(12-$)/H;s++){let r=$+(s+.5)*H,l=ae(r,p);if(!l)continue;let n=2*(c*E+s);i[n]=Math.max(i[n],Math.round(255*.73*l)),i[n+1]=Math.max(i[n+1],Math.round(255*.84*Math.sqrt(l)))}}{let c=t[1],p=0,s=0;for(let r=1;r<c.length;r++)p+=Math.hypot(c[r][0]-c[r-1][0],c[r][1]-c[r-1][1]);for(let r=1;r<c.length;r++){let[l,n]=c[r-1],m=Math.hypot(c[r][0]-l,c[r][1]-n),h=(c[r][0]-l)/m,w=(c[r][1]-n)/m,M=(y,x,v)=>Math.max(0,Math.floor((Math.min(y,y+v*m)-1-x)/H)),k=(y,x,v,b)=>Math.min(b-1,Math.ceil((Math.max(y,y+v*m)+1-x)/H));for(let y=M(n,I,w);y<=k(n,I,w,U);y++)for(let x=M(l,$,h);x<=k(l,$,h,E);x++){let v=$+(x+.5)*H-l,b=I+(y+.5)*H-n,q=Math.max(0,Math.min(m,v*h+b*w)),z=b*h-v*w,_=v*h+b*w-q,S=s+q,T=Math.hypot(z-st(S,1),_),F=(1-V(T,.04,.27+.05*Math.sin(S*.9+1)+.03*Math.sin(S*2.7)))*(1-V(S,p-3.4,p-1.4));if(F<=0)continue;let A=2*(y*E+x);i[A]=Math.max(i[A],Math.round(255*.66*F)),i[A+1]=Math.max(i[A+1],Math.round(255*.84*Math.sqrt(F)))}s+=m}}o=null;let f=new bt(i,E,U,Ut);f.minFilter=f.magFilter=dt,f.needsUpdate=!0;let g=new ht($,I,H*E,H*U);function d(c,p,s=0){let r=(c-$)/H-.5,l=(p-I)/H-.5,n=Math.floor(r),m=Math.floor(l);if(n<0||m<0||n>=E-1||m>=U-1)return 0;let h=(m*E+n)*2+s,w=h+2*E;return((i[h]*(1-r+n)+i[h+2]*(r-n))*(1-l+m)+(i[w]*(1-r+n)+i[w+2]*(r-n))*(l-m))/255}return{texture:f,frame:g,sample:d}}var co=_t.has("ground"),fe=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],he=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],me=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Ee(t,{N:e,x0:a,z0:o,cw:u,ch:i}){let g=7.839999999999999;for(let d of[fe,me,he])for(let c=1;c<d.length;c++){let[p,s]=d[c-1],[r,l]=d[c],n=r-p,m=l-s,h=n*n+m*m,w=Math.max(0,Math.floor((Math.min(p,r)-2.8-a)/u)),M=Math.min(e-1,Math.ceil((Math.max(p,r)+2.8-a)/u)),k=Math.max(0,Math.floor((Math.min(s,l)-2.8-o)/i)),y=Math.min(e-1,Math.ceil((Math.max(s,l)+2.8-o)/i));for(let x=k;x<=y;x++){let v=o+x*i-s;for(let b=w;b<=M;b++){let q=a+b*u-p,z=Math.max(0,Math.min(1,(q*n+v*m)/h)),_=q-z*n,S=v-z*m,T=_*_+S*S;if(T>=g)continue;let F=(x*e+b)*4;t[F]=Math.max(t[F],Math.round(255*(1-et(1.6,2.8,Math.sqrt(T)))))}}}}var et=(t,e,a)=>{let o=Math.min(Math.max((a-t)/(e-t),0),1);return o*o*(3-2*o)};function Re(t,e){let a=Math.sin(t*127.1+e*311.7)*43758.5453;return a-Math.floor(a)}function Rt(t,e,a,o=0,u=0){let{N:i,x0:f,z0:g,cw:d,ch:c}=t;function p(n,m,h,w){let M=new Int32Array(i),k=new Float64Array(i),y=Math.floor(n*h+w);for(let x=0;x<i;x++){let v=(n+x*m)*h+w,b=Math.floor(v),q=v-b;M[x]=b-y,k[x]=q*q*(3-2*q)}return{first:y,index:M,weight:k,n:M[i-1]+2}}let s=p(f,d,e,o),r=p(g,c,a,u),l=new Float64Array(s.n*r.n);for(let n=0;n<r.n;n++)for(let m=0;m<s.n;m++)l[m+n*s.n]=Re(s.first+m,r.first+n);return(n,m)=>{let h=s.index[n]+r.index[m]*s.n,w=s.weight[n],M=r.weight[m],k=l[h]*(1-w)+l[h+1]*w,y=l[h+s.n]*(1-w)+l[h+s.n+1]*w;return k*(1-M)+y*M}}var vt={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function Le(t,e){let a=t-vt.x,o=e-vt.z,[u,i]=vt.turn,f=-(a*.866+o*.5)/Math.max(Math.hypot(a,o),.01);if(f<=0)return 0;let g=Math.hypot(Math.max(Math.abs(a*u-o*i)-vt.half[0],0),Math.max(Math.abs(a*i+o*u)-vt.half[1],0));return et(0,.5,f)*(1-et(6,14,g))}function Be({N:t,cw:e,ch:a,h:o},u,i,f){let g=(e+a)*.25,d=Math.max(e,a);for(let c=0,p=0;c<t;c++)for(let s=0;s<t;s++,p++){let r=f[p]-i[p],l=Math.abs(r),n=r-Math.sign(r)*Math.min(g,l*.5);if(l<2*d&&s>0&&s<t-1&&c>0&&c<t-1){let m=(o[p+1]-o[p-1])/(2*e),h=(o[p+t]-o[p-t])/(2*a),w=Math.sqrt(m*m+h*h);if(w>.001){let M=Math.max(-l,Math.min(l,(u-o[p])/w));n+=(M-n)*(1-et(d,2*d,l))}}f[p]=Math.max(-8,Math.min(8,n))}return f}function fo(t,e=.02,a={}){let{N:o,x0:u,z0:i,cw:f,ch:g,h:d}=t,c=Math.hypot(f,g),p=x=>{let v=new Float32Array(o*o);for(let b=0;b<o*o;b++)v[b]=x(b)?1e9:0;for(let b=0;b<o;b++)for(let q=0;q<o;q++){let z=b*o+q;if(!v[z])continue;let _=v[z];q>0&&(_=Math.min(_,v[z-1]+f)),b>0&&(_=Math.min(_,v[z-o]+g),q>0&&(_=Math.min(_,v[z-o-1]+c)),q<o-1&&(_=Math.min(_,v[z-o+1]+c))),v[z]=_}for(let b=o-1;b>=0;b--)for(let q=o-1;q>=0;q--){let z=b*o+q;if(!v[z])continue;let _=v[z];q<o-1&&(_=Math.min(_,v[z+1]+f)),b<o-1&&(_=Math.min(_,v[z+o]+g),q<o-1&&(_=Math.min(_,v[z+o+1]+c)),q>0&&(_=Math.min(_,v[z+o-1]+c))),v[z]=_}return v},s=p(x=>d[x]>e),r=p(x=>!(d[x]>e)),l=Be(t,e,s,r),n=new Uint8Array(o*o*4);Ee(n,t);let m=Rt(t,.075,.15,1.3,2.1),h=Rt(t,.17,.3,5,9),w=_t.has("band")?Rt(t,.3,.3):null;for(let x=0;x<o;x++)for(let v=0;v<o;v++){let b=x*o+v,q=u+v*f,z=i+x*g,_=Math.max(v-1,0),S=Math.min(v+1,o-1),T=Math.max(x-1,0),F=Math.min(x+1,o-1),A=(d[x*o+S]-d[x*o+_])/((S-_)*f),R=(d[F*o+v]-d[T*o+v])/((F-T)*g),L=Math.sqrt(A*A+1+R*R),Z=(-A*.84+.242-R*.485)/L,K=Math.min(Math.max(1+.85*(Z/.242-1),.75),1.3);K=1+(K-1)*(1-Le(q,z));let P=.62*(m(v,x)-.5)+.38*(h(v,x)-.5);if(P=Math.tanh(4*P)*.5,K*=1+.3*P,w){let W=Math.hypot(15.3,5.4),X=((q-11.5)*15.3+(z- -7.7)*5.4)/(W*W),Q=-5.4/W,rt=15.3/W,tt=(q-11.5)*Q+(z- -7.7)*rt+2.5*(w(v,x)-.5),ye=et(-1,1.5,tt)*(1-et(4,14,tt))*et(-.1,.1,X)*(1-et(.92,1.12,X));K*=1-.52*ye}let ot=Math.min(1,Math.max(0,.5+(K-1)/.84));n[b*4+1]=Math.round(Math.min(s[b]/6,1)*255),n[b*4+2]=Math.round(ot*255),n[b*4+3]=Math.round((.5+l[b]/16)*255)}let M=new bt(n,o,o,$t,Pt);M.magFilter=dt,M.minFilter=dt,M.generateMipmaps=!1,M.wrapS=M.wrapT=Ot,M.flipY=!1,M.needsUpdate=!0;let k=new ht(u-.5*f,i-.5*g,o*f,o*g),y=ce([Tt,Ft,St]);return{tex:M,wear:y,uniforms:{uTurf:{value:null},uBedTile:Jt.bed,uTread:{value:y.texture},uTreadFrame:{value:y.frame},uTreeFoot:{value:new yt(a.trunk?.[0]??-1e3,a.trunk?.[2]??-1e3)},uStoneFrame:{value:new ht},uStoneHalf:{value:new yt},uHomeFrame:{value:new ht},uHomeHalf:{value:new yt},uGround:{value:M},uGroundBox:{value:k}}}}function Lt(t){let e=[];for(let a=0;a+1<t.length;a++){let o=t[Math.max(a-1,0)],u=t[a],i=t[a+1],f=t[Math.min(a+2,t.length-1)],g=Math.max(1,Math.ceil(Math.hypot(i[0]-u[0],i[1]-u[1])/.8));for(let d=0;d<g;d++){let c=d/g,p=c*c,s=p*c;e.push([0,1].map(r=>.5*(2*u[r]+(-o[r]+i[r])*c+(2*o[r]-5*u[r]+4*i[r]-f[r])*p+(-o[r]+3*u[r]-3*i[r]+f[r])*s)))}}return e.push(t[t.length-1]),e}var Bt=t=>t.slice(1).reduce((e,a,o)=>e+Math.hypot(a[0]-t[o][0],a[1]-t[o][1]),0),Tt=Lt(fe),Ft=Lt(me),St=Lt(he),ho=Bt(Tt),mo=Bt(Ft),po=Bt(St),lo=ne,uo=Mt+`
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox;
uniform sampler2D uTurf;



float sodLay(vec2 p,float soft){
  vec2 i=floor(p),f=fract(p)-.5;
  vec3 h=fract(sin(vec3(dot(i,vec2(12.71,31.17)),dot(i,vec2(26.95,18.33)),dot(i,vec2(41.92,37.19))))*43758.55);
  float a=(h.x-.5)*2.6,ca=cos(a),sa=sin(a);
  f-=(h.yz-.5)*.26; f=vec2(ca*f.x-sa*f.y,sa*f.x+ca*f.y);
  float t=clamp((f.y+.44)/.88,0.,1.),bend=(h.y-.5)*.34*t*t;
  return (1.-smoothstep(-soft,soft,abs(f.x-bend)-.150*(1.-t)*(.75+.5*h.z)))*(.30+.70*t)*(.72+.28*h.x);
}
vec3 turfSod(vec3 c,vec2 p,float worn,float w){
  float d=distance(cameraPosition.xz,p),k=(1.-smoothstep(4.,10.,d))*(1.-smoothstep(.55,.90,worn));
  if(k<.01)return c;
  float v=max(sodLay(vec2(.92*p.x-.39*p.y,.39*p.x+.92*p.y)/.050,.05+w/.050),max(.80*sodLay(vec2(.62*p.x+.78*p.y,-.78*p.x+.62*p.y)/.036+7.3,.05+w/.036),.55*sodLay(vec2(-.35*p.x+.94*p.y,-.94*p.x-.35*p.y)/.068+3.1,.05+w/.068)));
  k*=1.-smoothstep(.008,.026,w);

  float bare=smoothstep(.06,.30,worn);
  return c*mix(vec3(1.),mix(mix(vec3(.60,.70,.72),vec3(.36,.56,.46),bare),mix(vec3(1.62,1.46,1.02),vec3(1.70,1.86,1.25),bare),v),k);
}
#ifndef TURF_THIN
#define TURF_THIN 0.
#endif
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  c=turfSod(c,p,worn,pixel);
  vec2 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).rg;
  float under=smoothstep(-.45,.25,lawn.g)*smoothstep(.045,.20,lawn.r)*(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)))*(1.-.72*smoothstep(.06,.34,worn));
  return c*mix(vec3(1.),vec3(.50,.60,.62)+TURF_THIN*vec3(.16,.14,.13),under);
}
float gpNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.99,78.23)))*43758.55), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.99,78.23)))*43758.55), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.99,78.23)))*43758.55), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.99,78.23)))*43758.55); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }


vec2 coastPoint(vec2 xz){ return xz-.5*uGroundBox.zw/vec2(textureSize(uGround,0)); }
vec4 groundMask(vec2 xz){ return texture2D(uGround, (xz - uGroundBox.xy) / uGroundBox.zw); }


uniform sampler2D uTread;
uniform sampler2D uBedTile;
uniform vec4 uTreadFrame;
vec2 footTraffic(vec2 p){
  return texture2D(uTread,(p-uTreadFrame.xy)/uTreadFrame.zw).rg;
}
float pathEarth(vec2 traffic,float h){
  float wear=dot(traffic,vec2(.69,.31));
  float tooth=(h-.5)*.31*smoothstep(.025,.23,wear);
  return smoothstep(.120,.585,wear+tooth);
}


float groundBladeScale(vec2 root,float camDist,out float footSink,out float bladeWidth){
  float k=1.;
  float narrow=.5;
  footSink=0.;
  if(groundMask(root).r>.004){
    vec2 tr=footTraffic(root);
    float pressure=dot(tr,vec2(.33,.67));
    float seed=fract(sin(dot(root,vec2(91.7,47.3)))*15731.7);
    float keep=1.-smoothstep(.19,.63,pressure+.14*(tr.x-.35));
    float pressed=smoothstep(.0,.61,sqrt(pressure)*(.89+.21*seed));
    narrow+=.27*pressed;
    k=step(seed,keep)*mix(1.,.074+.076*seed,pressed);

    footSink=-.069*smoothstep(.23,.69,pressure);
  }
  #ifdef LOOK_LAWN
  k*=mix(1.,.89,smoothstep(45.,110.,camDist));
  #endif


  vec2 offset=root-uTreeFoot;
  float d2=dot(offset,offset);
  if(d2<7.3){
    float fringe=fract(sin(dot(root,vec2(41.35,37.12)))*8311.5);
    k*=mix(.30+.30*fringe,1.,smoothstep(.79,3.76+2.73*fringe,d2));
  }
  k*=1.+.105*smoothstep(24.,72.,camDist);
  bladeWidth=mix(1.,k,narrow);


  k*=1.-.50*smoothstep(60.,112.,camDist);
  return k;
}


vec3 gardenContact(vec3 c,vec2 p) {
  if(uStoneHalf.x>.01&&p.x> -9.&&p.x<4.&&p.y<-.45&&p.y> -10.){
    vec2 axis=uStoneFrame.zw, delta=p-uStoneFrame.xy;
    vec2 q=vec2(dot(delta,axis),dot(delta,vec2(-axis.y,axis.x)));


    bool rear=q.y< -5.;
    if(rear)q+=vec2(.763,9.422);
    vec2 size=rear?vec2(.896,.284):uStoneHalf;
    vec2 edge=abs(q)-size;
    if(max(edge.x,edge.y)<.36){
      vec4 tooth=texture2D(uGardenBrush,q*vec2(2.63,3.04));
      float gap=length(max(edge+.037,vec2(0.)))-.037;
      float dirt=1.-smoothstep(.021,.237,gap+.115*(tooth.r-.5));
      float soft=1.-smoothstep(.0,.215,gap);
      float tight=1.-smoothstep(.0,.062,gap);
      float apex=1.-smoothstep(-.006,.019,gap);
      vec3 flecks=mix(vec3(.123,.073,.039),vec3(.337,.293,.181),tooth.g);
      c=mix(c,flecks,dirt*(.27+.55*tooth.b));
      c*=1.+.39*dirt*(tooth.g-.5);
      c*=1.-.39*soft;
      c*=1.-.5*tight;
      return c*(1.-.426*apex);
    }
  }
  if (p.x<8.4||p.x>28.2||p.y>-.8||p.y< -8.8)return c;
  vec2 d;
  if(p.x>25.1){
    vec2 b=p-vec2(26.71,-2.185);
    d=abs(abs(vec2(dot(b,vec2(.788,.6157)),dot(b,vec2(.6157,-.788))))-vec2(.883,.351))-vec2(.065,.058);
  }else if(p.x<14.66&&p.y< -6.68){
    d=vec2(length(p-(p.x<11.?vec2(8.956,-8.255):vec2(14.102,-7.162)))-.068,0.);
  }else return c;
  d=max(d,vec2(0.));
  float r=dot(d,d), at_=distance(cameraPosition.xz,p);
  if(at_<20.)r*=mix(.35+1.9*gpNoise(p*11.),1.,smoothstep(9.,20.,at_));
  float dark=.5*(1.-smoothstep(.0,.008,r))+.29*(1.-smoothstep(.0003,.095,r));
  return c*(1.-dark*vec3(.96,1.,.83));
}

float earthLaid=0., earthSun=1.;


float treadHeight(vec2 p,vec2 way){ return .64*gpNoise(vec2(dot(p,way)*.85,dot(p,vec2(-way.y,way.x))*2.2)+7.)+.36*gpNoise(p*3.1+2.); }
vec3 trodEarth(vec2 p,float rim,float pressure,vec4 wash,vec4 crumbs,float px){
  vec2 ray=vec2(.866,.500), way=p.x<0.?vec2(.12,.99):p.x>11.6&&p.y<4.?vec2(.99,-.10):normalize(mix(vec2(.80,.60),vec2(.10,1.),smoothstep(1.,6.,p.y)));
  float h=treadHeight(p,way), away=treadHeight(p+ray*.15,way)-h, core=smoothstep(.20,.95,pressure+.12*(wash.r-.5));

  vec3 earth=mix(vec3(.430,.262,.130),vec3(.735,.508,.272),smoothstep(.18,.78,.48*core+.34*(1.-h)+.16*crumbs.r))*(.93+.14*wash.r);
  earth*=1.+clamp(-1.90*away,-.24,.19)*mix(.30,1.,earthSun);

  earth*=mix(vec3(1.),vec3(1.22,1.13,.96),earthSun*smoothstep(.42,.72,gpNoise(p*.62+vec2(3.,11.))));
  float close=1.-smoothstep(.003,.009,px);
  if(close>.0) earth*=1.+close*(.15*(gpNoise(p*49.+1.5*crumbs.rg)-.5));
  earth*=mix(vec3(.68,.65,.66),vec3(1.),smoothstep(.46,.88,rim+.14*(crumbs.g-.5)));

  float creep=1.-smoothstep(.58,.94,rim+.16*(crumbs.g-.5));
  if(creep>.01){ float mound=gpNoise(p*2.3+40.); creep*=smoothstep(.64,.84,mound+.10*(crumbs.r-.5));
    if(creep>.01){ float lit=clamp(.55-2.8*(gpNoise((p+ray*.07)*2.3+40.)-mound),0.,1.)*mix(.55,1.,earthSun), nap=smoothstep(.22,.80,.55*gpNoise(p*23.+5.)+.45*gpNoise(p*57.));
      earth=mix(earth,mix(vec3(.098,.128,.030),vec3(.300,.330,.074),.52*lit+.48*nap)*mix(.72,1.,smoothstep(.15,.70,creep)),.88*smoothstep(.08,.62,creep)); } }
  return earth;
}
float dirtSkin(vec2 p){ return .66*gpNoise(p*vec2(1.7,2.1))+.34*gpNoise(p*4.9+5.); }
vec3 groundDirt(vec3 c,vec2 xz,float footprint){
  if(groundMask(xz).r<.004)return c;
  vec2 tr=footTraffic(xz);
  if(tr.y<.002)return c;
  vec2 paper=vec2(xz.x+.46*xz.y,xz.y-.42*xz.x);
  vec4 wash=texture2D(uGardenBrush,paper*vec2(.24,.41));
  vec4 crumbs=texture2D(uGardenBrush,paper.yx*vec2(.71,.86)+.13*wash.r);

  float nap=.5+.25*(crumbs.r-.5), high=.388+.45*(wash.r-.5);
  float nearDirt=1.-smoothstep(.012,.047,footprint);

  float calm=1.-smoothstep(.12,.50,footprint);
  float soil=pathEarth(tr,high), trod=pathEarth(tr,.5);
  float pressure=dot(tr,vec2(.7,.3));
  float broken=(crumbs.r-.5)*.88+(crumbs.g-.5)*.46+.39*(nap-.5);
  float middle=4.*soil*(1.-soil);


  soil=clamp(soil+middle*broken+.53*middle*(wash.b-crumbs.b),0.,1.);
  soil=mix(soil,smoothstep(.34,.66,soil+.22*(crumbs.g-.5)),.75*nearDirt);

  float line=max(.018,footprint*2.2), rim=trod+1.9*trod*(1.-trod)*(.70*(gpNoise(xz*vec2(1.5,1.9)+31.)-.5)+.40*(crumbs.r-.5)+.24*(crumbs.g-.5)+.20*(wash.b-crumbs.b));

  float fringe=(1.-smoothstep(4.,9.,distance(cameraPosition.xz,xz)))*step(.12,rim)*step(rim,.80);
  if(fringe>.01) rim-=fringe*(.26*max(sodLay(vec2(.81*xz.x-.59*xz.y,.59*xz.x+.81*xz.y)/.062+5.7,.05+footprint/.062),.8*sodLay(vec2(.45*xz.x+.89*xz.y,-.89*xz.x+.45*xz.y)/.047+2.9,.05+footprint/.047))-.07);
  soil=mix(soil,smoothstep(.45-2.*line,.45+2.*line,rim),.90*calm);

  float lip=calm*nearDirt*smoothstep(.45,.45+line,rim)*(1.-smoothstep(.47,.74,rim+.10*(crumbs.r-.5)));
  float dust=smoothstep(.36,.82,pressure+.16*(wash.r-.5));
  float bank=gpNoise(xz*vec2(2.6,3.9));

  float edge_=mix(.195,.045,nearDirt), bristle=nearDirt*(.30*(crumbs.r-.5)+.16*(crumbs.g-.5));
  float clay=smoothstep(.495-edge_,.495+edge_,.67*wash.r+.33*bank+bristle);
  vec3 pigment=mix(vec3(.55,.325,.172),vec3(.80,.545,.282),clay);
  float dry=smoothstep(.45-.62*edge_,.45+.62*edge_,bank+.19*(crumbs.g-.5)+bristle);
  pigment=mix(pigment,vec3(.91,.665,.372),dry*dust*.50);
  vec3 e=mix(vec3(.522,.365,.142),pigment,.76);
  e*=.83+.245*dust+.23*(wash.g-.5)+.14*(bank-.5);
  e*=1.+nearDirt*(.19*(crumbs.g-.5)+.13*smoothstep(.57,.82,high));
  e+=vec3(.215,.17,.101)*(crumbs.a+.54*mix(wash.b,.5*crumbs.b,nearDirt))+vec3(.21,.15,.08)*crumbs.b*mix(1.,.6,nearDirt);


  float matting=smoothstep(mix(.025,.15,nearDirt),mix(.52,.36,nearDirt),tr.y+.09*broken+.55*bristle);
  vec3 turf=c*mix(1.,.61+.78*nap,matting);
  vec3 straw=mix(turf,vec3(.54,.373,.105),.51+.32*(wash.r-.5));
  turf=mix(turf,straw,matting*(.74+.23*broken));
  turf+=vec3(.23,.155,.051)*matting*(crumbs.a+wash.b);


  float tuft=smoothstep(.30,.67,crumbs.b+.57*wash.b+.32*nap);
  turf=mix(turf,c*vec3(.86,.96,.87),tuft*matting);

  turf=mix(turf,mix(c,c*vec3(1.16,1.04,.80)+vec3(.020,.012,.0),smoothstep(.01,.30,trod+.12*(crumbs.g-.5))),.86*calm);
  e=mix(e,mix(turf,e,mix(.74,1.,calm)),1.-dust);


  vec3 sprouts=mix(c*vec3(.66,.84,.65),vec3(.45,.478,.098),crumbs.g);
  e=mix(e,sprouts,tuft*(1.-dust)*mix(.79,.0,max(calm,.67*nearDirt)));
  e*=1.-.23*middle*smoothstep(.33,.83,bank+.23*broken);


  if(calm>.01){ e=mix(e,trodEarth(xz,rim,pressure,wash,crumbs,footprint),calm*smoothstep(.20,.60,soil)); lip*=mix(1.,(.30+1.10*crumbs.b+.35*wash.r)*mix(.22,1.,smoothstep(.34,.70,bank)),calm); }
  e*=mix(vec3(1.),vec3(.58,.60,.72),.80*lip);
  earthLaid=soil;
  return mix(turf,e,soil);
}

vec3 groundPaint(vec3 c, vec2 xz){
  vec4 g = groundMask(xz);
  vec2 fromTrunk=xz-uTreeFoot;
  float r2=dot(fromTrunk,fromTrunk);
  if(r2<5.2) {
    float shade=1.-smoothstep(.56,2.48+1.23*gpNoise(xz*4.),r2);
    c=mix(c,vec3(.25,.205,.078)*(.8+.46*gpNoise(xz*9.)),shade*.39);
  }
  if (g.r > .004) {
    vec2 tr=footTraffic(xz);
    float straw=smoothstep(.055,.65,tr.y);
    float l=dot(c,vec3(.2126,.7152,.0722));
    c=mix(c,vec3(1.35*l+.095,1.02*l+.035,.46*l+.016),straw*.79);
  }
  #ifdef LOOK_PATCH

  float pv = (g.b - 0.5) * 2.0;
  c *= 1.0 + 0.42 * pv;
  c *= mix(vec3(1.0), pv < 0.0 ? vec3(0.90, 0.98, 1.14) : vec3(1.04, 1.01, 0.90), abs(pv));
  #endif
  return c;
}
`;var{abs:pt,min:N,max:nt,sqrt:pe}=Math,De={x:2.229,z:1.014,w:1.4,d:.62},At=De;function B(t,e,a,o){let u=nt(pt(t)-a,0),i=nt(pt(e)-o,0);return pe(u*u+i*i)}function We(t,e){let{x:[a,o],z:[u,i]}=Xt,f=B(t-(a+o)*.5,e-(u+i)*.5,(o-a)*.5,(i-u)*.5),g=B(t-At.x,e-At.z,At.w*.5+.045,At.d*.5+.048),d=B(t-1.466,e+8.19,.94,.54),c=.048+B(t-1.466,e+8.708,1.036,.298),p=N(pt(t+1.921),pt(t-5.838)),s=.074+B(p,e-.927,.524,.208);return N(f,g,d,c,s)}function Dt(t,e,a,o){if(!o||t<-9||t>-2||a<-11||a>-5)return 0;let u=o[0]*t+o[8]*a+o[12]-1.466,i=o[2]*t+o[10]*a+o[14]+8.38,f=N(1,B(u,i,1.04,.485)/.53);return N(0,.026-(e+o[13]))*(1-f*f*(3-2*f))}function wo(t,e,a,o,u,i,f,g){if(e>=.6)return Dt(t,e,a,o);let d=u(t,a);if(d>=.25)return 0;let c=d-e,p=N(1,(.25-d)/.1),s=p*p*(3-2*p);if(i){let r=1-.54*s;for(let l=f;l<f+2;l++){let n=i.getX(l),m=i.getZ(l),h=i.getY(l);(n*g.x)**2+(m*g.z)**2>.11**2||i.setXYZ(l,n*r,h+N(0,-.016/g.y-h)*s,m*r)}}return(c-nt(.012,N(.023,c)))*s}function Ce(t,e,a,o){let u=1/0;if(a&&t>-16&&t<14&&e>-19&&e<14&&(u=We(a[0]*t+a[8]*e+a[12],a[2]*t+a[10]*e+a[14])),e>6&&e<22&&t>4&&t<17&&(u=N(u,.96*nt(0,re(t,e)))),e<-10&&t<0&&t>-17){let i=t+7.86,f=e+19.78;u=N(u,B(.849*i+.529*f,.529*i-.849*f,.622,2.778))}if(t>18&&t<35&&e>-10&&e<6){let i=t-26.71,f=e+2.185,g=pt(.788*i+.6157*f),d=pt(.6157*i-.788*f);u=N(u,B(g-.882,d-.338,.112,.111),.249+B(g,d,.954,.37))}if(t>2&&t<21&&e>-15&&e<0&&(u=N(u,B(t-8.956,e+8.255,.109,.105),B(t-14.102,e+7.162,.109,.105))),o&&t>34){let i=t-o.x,f=e-o.z;u=N(u,B(i,f,.27,.75),B(i-o.rug.f,f-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),B(i-o.creel.f,f-o.creel.r,.34,.34))}return u}function Ge(t,e){return .5+.31*Math.sin(2.32*t+2.83*e+.41*Math.sin(1.1*e-.3*t))+.19*Math.sin(4.17*t-5.16*e)}function yo(t,e,a,o,u){let i=t.attributes.position,f=t.attributes._height??t.attributes._height4,g=o?.tex?.image,d=o?.uniforms.uGroundBox.value,c=g?.data,p=g?.width,s=g?.height,r=e.x,l=e.z;return(n,m,h,w,M,k=0)=>{let y=Ce(n,h,a,u),x=1/0;if(c&&m<.6){let F=(n-d.x)*p/d.z-1,A=(h-d.y)*s/d.w-1,R=Math.floor(F),L=Math.floor(A),Z=F-R,K=A-L;if(R>=0&&R<p-1&&L>=0&&L<s-1){let P=4*(R+L*p)+3,ot=P+4*p,ct=c[P]+(c[P+4]-c[P])*Z,ft=c[ot]+(c[ot+4]-c[ot])*Z,Y=8-(ct+(ft-ct)*K)*(16/255);if(Y<2.3){if(Y<.044)return 0;let D=ee(n,h),C=Ge(n,h),J=.075+.403*D-(.6-.36*D)*C,W=Y-J;if(W<.133)return 0;y=N(y,W*(.85+.15*N(1,W/.75))),x=.22+.205*C+.54*Y}else y=N(y,Y)}}if(y<.035)return 0;if(y>5.84||(y-.39)*k>.68)return 32767;let v=0,b=0;for(let F=w;F<w+M;F++){let A=i.getX(F)*r,R=i.getZ(F)*l;v=nt(v,A*A+R*R),b=nt(b,f.getX(F))}let q=pe(v),z=.367*b,_=y-.022,S=q+z,T=_<S?_/S:(_-z)/nt(1e-4,q);return x<1/0&&(b>x&&(T=N(T,x/b)),b*N(1,T)<.115)||T<.081?0:N(32767,Math.floor(T*(32767/8)))}}var{sin:lt,cos:ut,PI:Wt,abs:le,max:gt,sqrt:ue}=Math,Oe=2*Wt,Pe=(t,e=.04)=>.5*(t+ue(t*t+e));function de({lobes:t,deep:e,lean:a=0,off:o,big:u}){let i=u?[0,1,2,3].map(f=>{let g=t[0]+f*1.62+.5*lt(t[1]+f*2),d=f?.16+.34*le(lt(t[2]+f*1.7)):.93,c=ue(1-d*d);return[c*ut(g),d,c*lt(g),(f?.84:.93)+.08*lt(t[1]*3+f*2.3)]}):[];return(f,g)=>{let d=ut(g),c=lt(g),p=u?.86:.92,s=gt(0,d)**p,r=1+e[0]*.7*ut(2*f+t[0])+.5*e[1]*ut(3*f+t[1]+c)+(u?e[2]*.5*ut(5*f+t[2]+2*c):0),l=s*ut(f)*r+o[0]*.6*gt(0,c)*(1-gt(0,c)**3),n=Math.sign(c)*le(c)**p,m=s*lt(f)*r+o[1]*.6*gt(0,c)*(1-gt(0,c)**3);for(let[h,w,M,k]of i){let y=Pe(l*h+n*w+m*M-k)*.8;l-=h*y,n-=w*y,m-=M*y}return[l,n*(1+a*l*.55),m]}}function xe(t,e,a,o,u,i,f=1){let g=(p,s,r)=>u(...t(p,s),r);for(let p=0;p<a;p++)for(let s=0;s<e;s++)g((s+p%2*.5)/e*Oe,-.34+(Wt/2+.34)*(p/a)**f,p);g(0,Wt/2,a);for(let p=0;p+1<a;p++)for(let s=0;s<e;s++){let r=(s+1)%e,l=o+p*e;p%2?i.push(l+s,l+e+s,l+e+r,l+s,l+e+r,l+r):i.push(l+s,l+e+s,l+r,l+r,l+e+s,l+e+r)}let d=o+(a-1)*e,c=o+a*e;for(let p=0;p<e;p++)i.push(d+p,c,d+(p+1)%e)}var ve=`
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
`;var{smoothstep:it}=wt,Ct=[];for(let[t,e]of[Tt,Ft,St].entries()){let a=0;for(let o=1;o<e.length;o++){let[u,i]=e[o-1],f=e[o][0]-u,g=e[o][1]-i,d=Math.hypot(f,g);Ct.push({x:u,z:i,along:a,route:t,len:d,u:f/d,v:g/d}),a+=d}}function we(t,e){let a=e===1?1:it(t,1.14,2.4),o=e===0?it(t,13,16):e===1?it(t,14,16):it(t,10,12);return a*(1-o)}function $e(t,e){let a=2,o,u,i;for(let s of Ct){let r=t-s.x,l=e-s.z;if(Math.abs(r)>2||Math.abs(l)>2)continue;let n=r*s.u+l*s.v,m=l*s.u-r*s.v,h=Math.max(0,Math.min(n,s.len)),w=(n-h)**2+m*m;w>=a||(a=w,o=s,u=h,i=m)}if(!o)return 0;let f=o.route,g=o.along+u,d=Math.abs((i<0?-1:1)*Math.sqrt(a)-st(g,f))/zt(g,f),c=1-it(d,.22,1.13),p=it(d,.75,1.16)*(1-it(d,1.16,1.86));return we(g,f)*(-.072*c+p*(.023+.012*Math.sin(g*4.3)))}function Ue(t,e,a,o){t.updateWorldMatrix(!0,!1);let u=t.geometry,i=u.attributes.position,f=u.index.array,g=t.matrixWorld,d=new at(0,1,0).transformDirection(g),c=new at().setFromMatrixScale(g);if(d.y<.999)throw Error("Expected upright island");let p=new Float32Array(i.count*3),s=new Uint8Array(i.count),r=new at,l=new Map;for(let n=0;n<i.count;n++){if(r.fromBufferAttribute(i,n).applyMatrix4(g),r.y<.09&&r.y>-.04){let m=te(a,r.x,r.y,r.z,o);m!==r.y&&(i.setY(n,i.getY(n)+(m-r.y)/c.y),r.y=m)}if(r.x>-12&&r.x<28&&r.z>-19&&r.z<16&&r.y>.14){let m=$e(r.x,r.z)+Dt(r.x,r.y,r.z,e);m!==0&&(i.setY(n,i.getY(n)+m/c.y),r.y+=m,s[n]=1)}a&&r.y<.17&&r.y>-.058&&(r.z>13&&r.z<18&&r.x>8&&r.x<14||r.z<-16&&r.z>-21&&r.x>-11&&r.x<-6)&&(s[n]=1),r.toArray(p,n*3)}i.needsUpdate=!0;for(let n=0;n<f.length;n+=3){if(!(s[f[n]]||s[f[n+1]]||s[f[n+2]]))continue;let m=3*f[n],h=3*f[n+1],w=3*f[n+2],M=p[m],k=p[m+2],y=p[h]-M,x=p[h+2]-k,v=p[w]-M,b=p[w+2]-k,q=y*b-x*v;if(Math.abs(q)<1e-7)continue;let z={i:m,j:h,l:w,x:M,z:k,u:y,v:x,a:v,b,det:q};for(let _=Math.floor(M+Math.min(0,y,v));_<=M+Math.max(0,y,v);_++)for(let S=Math.floor(k+Math.min(0,x,b));S<=k+Math.max(0,x,b);S++){let T=128*_+S;l.has(T)||l.set(T,[]),l.get(T).push(z)}}return(n,m)=>{for(let h of l.get(Math.floor(n)*128+Math.floor(m))||[]){let w=n-h.x,M=m-h.z,k=(w*h.b-M*h.a)/h.det,y=(M*h.u-w*h.v)/h.det;if(k>=-1e-5&&y>=-1e-5&&k+y<=1.00001){let x=p[h.i+1],v=p[h.j+1]-x,b=p[h.l+1]-x;return{y:x+k*v+y*b,sx:(v*h.b-b*h.v)/h.det,sz:(b*h.u-v*h.a)/h.det}}}}}function ge([t,e,a],o){let u=Math.atan2(a,t),i=1+.075*Math.cos(3*u+o)+.035*Math.cos(5*u+2.3*o);return[t*i,e>0?e**.34*(1+.1*Math.sin(2.1*t+o)*Math.cos(1.7*a-o)):e,a*i]}function Ie(t,e=.022){let a=0;for(let o of[.12,.35,.7])for(let u=0;u<16;u++)a=Math.max(a,t(u/16*2*Math.PI,o)+.007);return Math.min(e,a)}function So(t,e,a,o){let u=Ue(t,e,a,o),i=1366,f=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,g=[],d=[],c=[],p=[],s=[],r=new Vt,l=0;function n(k,y,x,v,b,q,z,_=!1,S=!1){let T=u(k,y);if(!T||Math.abs(T.sx)+Math.abs(T.sz)>.65)return;r.set(z);let F=Math.cos(b),A=Math.sin(b);for(let D=0,C=1+5*(x>.12?9:6);D<C;D++)f();if(S)return;let R=Math.imul(Math.round(k*991),73856093)^Math.imul(Math.round(y*991),19349663)|1,L=()=>(R=Math.imul(R,1664525)+1013904223>>>0)/4294967296,Z=x>.12,K=Z?22:x>=.03?14:7,P=Z?6:x>=.03?4:2,ot=g.length/3,ct=++l*.618034%1,ft=de({lobes:[L()*6.28,L()*6.28,L()*6.28],deep:[.05+.09*L(),.03+.05*L(),.04*L()],lean:(L()-.5)*.5,off:[(L()-.5)*.3,(L()-.5)*.3],big:Z}),Y=6.28*ct;_&&(T.y+=Ie((D,C)=>{let[J,W,X]=ge(ft(D,C),Y),Q=F*x*J-A*v*X,rt=A*x*J+F*v*X,tt=u(k+Q,y+rt);return tt?tt.y-(T.y+T.sx*Q+T.sz*rt+q*W):-1})),xe(_?(D,C)=>ge(ft(D,C),Y):ft,K,P,ot,(D,C,J,W)=>{let X=F*x*D-A*v*J,Q=A*x*D+F*v*J,rt=T.y+T.sx*X+T.sz*Q,tt=W===0?u(k+X,y+Q):null;g.push(k+X,tt?Math.min(tt.y,rt)-.012-.05*x:rt+q*C,y+Q),d.push(r.r,r.g,r.b),p.push(_?-x:x),s.push(ct,_?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(W/P)**.62)):C)},c,_?.62:1)}let m=[13351324,14272682,13812907,12629151,14864297,13283468];for(let k of Ct){let y=f()*k.len,x=k.along+y,v=k.route;if(we(x,v)<.78||f()<.25)continue;let b=f()<.5?-1:1,q=.62+f()*.51,z=st(x,v)+b*zt(x,v)*q,_=k.x+k.u*y-k.v*z,S=k.z+k.v*y+k.u*z,T=Math.atan2(k.v,k.u),F=f()<.39?.082+f()*.046:.04+f()*.034;n(_,S,F*1.12,F*(.8+.26*f()),T+f()*2-1,.009+.055*F,m[Math.floor(f()*5)],!0,F>.12&&q>1)}let h=new Kt;h.setAttribute("position",new xt(g,3)),h.setAttribute("color",new xt(d,3)),h.setAttribute("girth",new xt(p,1)),h.setAttribute("worn",new xt(s,2)),h.setIndex(c),h.computeVertexNormals();let w=new Yt(h,new jt({vertexColors:!0,side:Gt}));w.name="path_shale";let M=w.material;return M.customProgramCacheKey=()=>"worn-path-pale",M.onBeforeCompile=k=>{k.uniforms.uGardenBrush=Zt(),k.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),k.fragmentShader=Mt+`varying vec3 vWorn,vWornAt,vWornN;
`+ve+k.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn.z<0.?vec3(vWorn.x,.9,-vWorn.z):vWorn,${Number.isFinite(o)?o.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."}));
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

      diffuseColor.rgb=mix(rock,rock*(vWorn.z<0.?vec3(1.58,1.36,1.08):vec3(1.42,1.30,1.10))+vec3(.030,.024,.014)*step(0.,vWorn.z),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})),k=vWorn.z<0.?1.:clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},w}export{kt as a,Ve as b,je as c,ee as d,Ye as e,mt as f,qe as g,_e as h,Xe as i,Ze as j,Qe as k,_t as l,st as m,zt as n,co as o,fo as p,Tt as q,Ft as r,St as s,lo as t,uo as u,ve as v,De as w,Dt as x,wo as y,Ce as z,Ge as A,yo as B,$e as C,So as D};
