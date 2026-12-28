import{d as te,i as oe,j as qt}from"./chunk-P6D3HHVS.js";import{a as ee}from"./chunk-LNWIJK54.js";import{B as Vt,Ba as vt,Ca as Jt,Da as Qt,F as jt,H as Kt,Ya as kt,fa as Mt,g as Ut,ga as bt,ka as ft,oa as at,pa as Yt,t as It,va as Xt,xa as Zt,y as xt}from"./chunk-HVZF5DDO.js";var _t=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],Tt=[3.215,3.375],Fe=.112,to=({foot:t,lean:e},r)=>[t[0]+e[0]*(r-t[1]),t[2]+e[1]*(r-t[1])],C=t=>t.toFixed(4),ae=({foot:t,lean:e})=>`vec2(${C(t[0])}, ${C(t[2])}) + vec2(${C(e[0])}, ${C(e[1])}) * (p.y - ${C(t[1])})`,eo=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 p) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${ae(_t[1])} : ${ae(_t[0])}); float r = length(d), up = p.y - (second > .5 ? ${C(_t[1].ground)} : ${C(_t[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${C(Fe)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${C(Tt[0])}, p.y) * step(p.y, ${C(Tt[1])}) * smoothstep(.081, .085, r);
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
  k *= 1. - .42 * exp(-max(${C(Tt[0])} - p.y, 0.) / .016) * step(p.y, ${C(Tt[0])});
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
`;var Se=t=>Math.min(1,Math.max(0,t));function G(t){let e=Se(t);return e*e*(3-2*e)}function re(t,e,r,o,p=.02){let n=r-p;if(!t||n<-.05||n>.055)return r;let h=(e-t.x0)/t.cw-.5,x=(o-t.z0)/t.ch-.5,d=Math.floor(h),c=Math.floor(x),m=t.N;if(d<2||d>=m-3||c<2||c>=m-3)return r;let s=h-d,a=x-c,u=0;for(let l=0,f=d-2+m*(c-2);l<6;l++,f+=m){let v=l===0?1-a:l===1?4-3*a:l===2?6-2*a:l===3?4+2*a:l===4?1+3*a:a,b=t.h;u+=v*((1-s)*b[f]+(4-3*s)*b[f+1]+(6-2*s)*b[f+2]+(4+2*s)*b[f+3]+(1+3*s)*b[f+4]+s*b[f+5])}let i=u/256-r;return r+Math.max(-.011,Math.min(.011,i))*G((.054-n)/.035)*G((n+.05)/.031)*G((.036-Math.abs(i))/.02)}function se(t,e){let r=Math.sqrt(Math.min((t-10.75)**2+(e-15.08)**2,(t+8.9)**2+(e+18.1)**2)),o=.57*Math.sin(.63*t+.42*e)+.43*Math.sin(1.37*e-.89*t+1.6);return 1-G((r-1.16)/1.81)*(1-.68*G((o-.22)/.69))}function ne(t,e){let r=G((e-13.55)/1.67),o=10.6-.29*G((e-11.45)/2.75)+.06*r;return Math.abs(t-o)-(.27+.13*r)}function ie(t,e){return Math.max(11.85-e,e-15.66,ne(t,e))}function Ae(t,e){let r=t<10.45?1.7:4.4,o=G((e-12.2)/.9);return ne(t,e)+o*(.085*Math.sin(2.7*e+r)+.045*Math.sin(6.1*e+2.3*r))-.4*G((e-14.05)/1.05)}function ce(t,e){return G((e-11.65)/1.3)*G((15.7-e)/.45)*(1-G(Ae(t,e)/.31))}function ao(t){return .02+.0027*Math.sin(.89*t)+.00125*Math.sin(1.53*t+.52)+55e-5*Math.sin(.49*t+2.2)}var mt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},Ee=`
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
`,He=Ee+`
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
`,he=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,ro=`${he}float turfRim(vec2 q,float y,float some){
  float h=y-.02; if(h>.115)return 1.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 1.;
  float inset=mix(d,max(h*24.,0.),.36), lip=smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5);
  return smoothstep(.46,.60,lip+.10*(some-.5));
}
`,so=`
${He}
uniform float uSea, uBankTime;
${he}vec3 paintBank(vec3 c,vec3 p,float px){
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

  if(stand>.0&&rise<.043){ float under_=1.-smoothstep(-.007,.0005,rise), wet_=1.-smoothstep(.002,.034,rise+.016*(gpNoise(q*1.9)-.5));


    float mark=.0145+.010*(gpNoise(q*1.15+5.)-.5)+.0035*(gpNoise(q*6.)-.5), reached=1.-smoothstep(mark-.0022,mark+.0022+.05*px,rise);
    shore*=1.-(vec3(.12,.12,.11)*wet_+vec3(.29,.32,.36)*reached)*stand*(1.-under_);
    float slant=1.-abs(normalize(cameraPosition-p).y), shine=reached*(1.-smoothstep(.001,mark,rise))*(1.-under_)*stand;
    shore=mix(shore,vec3(.350,.390,.375),shine*(.03+.50*slant*slant*slant)); shore=mix(shore,vec3(.400,.352,.222)*(.90+.20*pool.r),stand*.92*under_); }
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
    float at_=above+.012-.040*swell_-.075*(gpNoise(q*2.6)-.5)-.030*(gpNoise(q*9.)-.5), wide=.010+.052*smoothstep(.34,.74,press)*(.45+.55*swell_);
    float gap=smoothstep(.36,.50,.55*gpNoise(vec2(way*5.2+11.,uBankTime*.12))+.45*press), hair=gpNoise(vec2(way*9.+5.,at_*46.+2.*press));
    float body=smoothstep(-wide,0.,at_); body*=mix(.45+.75*smoothstep(.25,.80,hair),1.,body);
    c=mix(c,vec3(.80,.81,.74),by*.36*gap*(.45+.55*swell_)*(.55+.45*smoothstep(.30,.65,press))*min(body,1.)*(1.-smoothstep(.004,.016+.4*px,at_)));
  }
  return c*(1.-vec3(.56,.52,.44)*pierHollow(q));
}
`;function io(t,e){let r=[],o=[],p=new at,n=a=>.6436*(a.x+1.75)-.7654*(a.z+4.387),h=-1/0;if(t.traverse(a=>{if(!a.isMesh||!a.geometry.attributes.position?.array)return;let u=a.material?.name||"";if(u===e.materials.roofPaint1||u===e.materials.roofPaint2){a.updateWorldMatrix(!0,!1);let i=a.geometry.attributes.position,l=a.matrixWorld,f=l.elements,v=f[1]===0&&f[9]===0;if(r.push({p:i,world:l,upright:v}),v)for(let b=0;b<i.count;b++)h=Math.max(h,i.getY(b)*f[5]+f[13]);else for(let b=0;b<i.count;b++)h=Math.max(h,p.fromBufferAttribute(i,b).applyMatrix4(l).y)}else u.startsWith(e.prefixes.houseChimney)&&(a.updateWorldMatrix(!0,!1),o.push(n(new Yt().setFromObject(a).getCenter(p))))}),!Number.isFinite(h))return null;let x=[],d=[],c=h-.08,m=1/0,s=-1/0;for(let{p:a,world:u,upright:i}of r){let l=u.elements;for(let f=0;f<a.count;f++){if(i&&a.getY(f)*l[5]+l[13]<=c||(p.fromBufferAttribute(a,f).applyMatrix4(u),p.y<=c))continue;let v=n(p);x.push({x:p.x,y:p.y,z:p.z,a:v}),m=Math.min(m,v),s=Math.max(s,v)}}for(let a=m+.8;a<=s-.8;a+=.3){if(o.some(f=>Math.abs(f-a)<1))continue;let u=new at,i=0,l=-1/0;for(let f of x)Math.abs(f.a-a)>=.06||(u.add(f),l=Math.max(l,f.y),i++);i&&d.push(u.divideScalar(i).setY(l))}return{spots:d,yaw:Math.atan2(.7654,.6436)}}var Re=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],Le=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),zt=new Set(Re.filter(t=>!Le.has(t))),fe=[...zt].map(t=>{let e="LOOK_"+t.toUpperCase();return`#ifndef ${e}
#define ${e}
#endif
`}).join("");var H=.05,B=800,P=720,O=-12,I=-20,{smoothstep:V}=Mt,Be=.34;function rt(t,e){return(e===2?.1:.16)*Math.sin(.38*t+e*2.1)+.05*Math.sin(t*1.05+.7)}function Nt(t,e){return e===1?.34+.07*Math.sin(t*.5+1):e===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var j=1.75,Et=t=>(t-O)/H-.5,Ht=t=>(t-I)/H-.5;function De(t,e,r,o,p){let{a:n,b:h,u:x,v:d,len:c,s0:m}=t,s=n+c*x,a=h+c*d,u=Math.max(0,Math.floor(Et(Math.min(n,s)-j))),i=Math.min(B-1,Math.ceil(Et(Math.max(n,s)+j))),l=Math.max(0,Math.floor(Ht(Math.min(h,a)-j))),f=Math.min(P-1,Math.ceil(Ht(Math.max(h,a)+j)));for(let v=l;v<=f;v++){let b=I+(v+.5)*H-h;for(let M=u,g=v*B+u;M<=i;M++,g++){let w=O+(M+.5)*H-n,k=Math.max(0,Math.min(c,w*x+b*d)),_=w-k*x,T=b-k*d,E=_*_+T*T;E>=e[g]||(e[g]===j*j&&p.push(g),e[g]=E,r[g]=b*x-w*d<0?-1:1,o[g]=m+k)}}}function me(t,e,r,o,p){let n=Math.max(r,Math.min(o,t[e]));t[e]=Math.round(t[e]+(n-t[e])*p)}function We(t,e,r,o,p,n,h){let x=r-rt(o,p),d=o*10,c=Math.min(h[0].length-1,Math.floor(d)),m=Math.min(h[0].length-1,c+1),s=h[x<0?0:1],a=s[c]+(s[m]-s[c])*(d-c)-Math.abs(x)+.038+.045*Math.sin(2.3*o+(x<0?1.7:4.1)+p)+.03*Math.sin(3.9*o+(x<0?0:2.6)),u=V(o,0,.5)*(1-V(o,n-2.4,n-.8))*(1-V(Math.abs(r),1.35,1.7));if(u<=0)return;let i=V(a,-.18,.33),l=V(a,.12,.5),f=255*.66*i,v=255*.84*Math.sqrt(i);me(t,2*e,f*(1-.22*l),f+255*.34*l,u),me(t,2*e+1,v*(1-.1*l),v+255*(.16*l+.24*V(a,-.6,-.1)*(1-i)),u)}function Ce(t,e,r,o){let p=Math.ceil(r*10)+1,n=[new Float32Array(p),new Float32Array(p)],h=24,x=1.2/h;for(let d=0,c=0;d<p;d++){let m=Math.min(r-1e-4,d*.1);for(;c<e.length-1&&m>=e[c].s0+e[c].len;)c++;let s=e[c],a=m-s.s0,u=rt(m,o);for(let i=0;i<2;i++)for(let l=0;l<h;l++){let f=u+(i?1:-1)*(l+.5)*x,v=2*(Math.round(Ht(s.b+a*s.v+f*s.u))*B+Math.round(Et(s.a+a*s.u-f*s.v)));.69*t[v]+.31*t[v+1]>255*Be&&(n[i][d]+=x)}}return n.map(d=>d.map((c,m)=>{let s=0,a=0;for(let u=-24;u<=24;u++){let i=Math.exp(-u*u/160);s+=i*d[Math.max(0,Math.min(p-1,m+u))],a+=i}return s/a}))}function Ge(t,e){let r=new Float32Array(B*P).fill(j*j),o=new Float32Array(B*P),p=new Float32Array(B*P);for(let n of[0,2]){let h=0,x=e[n],d=[],c=x.slice(1).map(([s,a],u)=>{let[i,l]=x[u],f=Math.hypot(s-i,a-l),v=h;return h+=f,{a:i,b:l,u:(s-i)/f,v:(a-l)/f,len:f,s0:v}}),m=Ce(t,c,h,n);for(let s of c)De(s,r,o,p,d);for(let s of d){let a=Math.sqrt(r[s]);r[s]=j*j,(a<1.1||t[2*s+1])&&We(t,s,o[s]*a,p[s],n,h,m)}}}function le(t){let e=367,r=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(B*P*2);function p(c,m,s,a,u){let i=(c-O)/H-.5,l=(m-I)/H-.5;for(let f=Math.max(0,Math.ceil(l-11));f<=Math.min(P-1,l+11);f++)for(let v=Math.max(0,Math.ceil(i-11));v<=Math.min(B-1,i+11);v++){let b=(v-i)*H,M=(f-l)*H,g=b*s+M*a,w=M*s-b*a,k=1-g*g*20-w*w*64,_=1-g*g*3.45-w*w*5.4,T=2*(f*B+v);k>0&&(o[T]+=u*k*k),_>0&&(o[T+1]+=u*_*_)}}for(let[c,m]of t.entries()){let s=0,a=m.slice(1).map(([l,f],v)=>{let[b,M]=m[v],g=l-b,w=f-M,k=Math.hypot(g,w);return s+=k,{x:b,z:M,u:g/k,v:w/k,start:s-k,end:s}}),u=[132,48,138][c],i=[4.3,3.1,1.35][c];for(let l=0;l<u;l++){let f=l%9===0,v=(r()+r()+r()-1.5)*.78+(f?(l%2?1:-1)*1.13:0),b=6.283*r(),M=.51+.21*r(),g=l%2?1:-1,w=0,k=s-r()**2*i;for(let _=r()*M;_<k;_+=M+.11*(r()-.5)){for(;_>a[w].end;)w++;let T=a[w],E=_-T.start,A=c===1?0:1-V(_,.15,2.2),z=Nt(_,c)+.3*A,y=v+.19*Math.sin(b+_*1.12)+.13*(r()-.5),q=rt(_,c)+z*y+g*(.068+.042*r()),F=T.x+E*T.u-q*T.v,S=T.z+E*T.v+q*T.u;p(F,S,T.u,T.v,(f?.72:1)*(1-V(_,k-.85,k))),g=-g}}}let n=new Uint8Array(o.length);for(let c=0;c<o.length;c+=2)o[c+1]&&(n[c]=Math.round(255*(1-Math.exp(-.154*o[c]))),n[c+1]=Math.round(255*(1-Math.exp(-.027*o[c+1]))));Ge(n,t);for(let c=Math.floor((11-I)/H);c<P;c++){let m=I+(c+.5)*H;for(let s=Math.floor((9-O)/H);s<(12-O)/H;s++){let a=O+(s+.5)*H,u=ce(a,m);if(!u)continue;let i=2*(c*B+s);n[i]=Math.max(n[i],Math.round(255*.73*u)),n[i+1]=Math.max(n[i+1],Math.round(255*.84*Math.sqrt(u)))}}{let c=t[1],m=0,s=0;for(let a=1;a<c.length;a++)m+=Math.hypot(c[a][0]-c[a-1][0],c[a][1]-c[a-1][1]);for(let a=1;a<c.length;a++){let[u,i]=c[a-1],l=Math.hypot(c[a][0]-u,c[a][1]-i),f=(c[a][0]-u)/l,v=(c[a][1]-i)/l,b=(g,w,k)=>Math.max(0,Math.floor((Math.min(g,g+k*l)-1-w)/H)),M=(g,w,k,_)=>Math.min(_-1,Math.ceil((Math.max(g,g+k*l)+1-w)/H));for(let g=b(i,I,v);g<=M(i,I,v,P);g++)for(let w=b(u,O,f);w<=M(u,O,f,B);w++){let k=O+(w+.5)*H-u,_=I+(g+.5)*H-i,T=Math.max(0,Math.min(l,k*f+_*v)),E=_*f-k*v,A=k*f+_*v-T,z=s+T,y=Math.hypot(E-rt(z,1),A),q=(1-V(y,.04,.27+.05*Math.sin(z*.9+1)+.03*Math.sin(z*2.7)))*(1-V(z,m-3.4,m-1.4));if(q<=0)continue;let F=2*(g*B+w);n[F]=Math.max(n[F],Math.round(255*.66*q)),n[F+1]=Math.max(n[F+1],Math.round(255*.84*Math.sqrt(q)))}s+=l}}o=null;let h=new kt(n,B,P,Kt);h.minFilter=h.magFilter=xt,h.needsUpdate=!0;let x=new ft(O,I,H*B,H*P);function d(c,m,s=0){let a=(c-O)/H-.5,u=(m-I)/H-.5,i=Math.floor(a),l=Math.floor(u);if(i<0||l<0||i>=B-1||l>=P-1)return 0;let f=(l*B+i)*2+s,v=f+2*B;return((n[f]*(1-a+i)+n[f+2]*(a-i))*(1-u+l)+(n[v]*(1-a+i)+n[v+2]*(a-i))*(u-l))/255}return{texture:h,frame:x,sample:d}}var Ft=(t,e,r)=>{let o=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(r,1274126177)|0;return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},lt=(t,e,r)=>{let o=Math.floor(t),p=Math.floor(e),n=t-o,h=e-p,x=n*n*(3-2*n),d=h*h*(3-2*h),c=(m,s,a)=>m+(s-m)*a;return c(c(Ft(o,p,r),Ft(o+1,p,r),x),c(Ft(o,p+1,r),Ft(o+1,p+1,r),x),d)};function lo(t,e){let r=.42*lt(.23*t+.11*e,.23*e-.11*t,1)+.33*lt(.61*t-.34*e,.61*e+.34*t,2)+.25*lt(.9*t+1.25*e,.9*e-1.25*t,3);return[Math.min(1,Math.max(0,(r-.5)*1.9+.5)),lt(.31*t-.2*e,.31*e+.2*t,4)]}var pe=(t,e)=>.62*(lt(.23*t+.11*e,.23*e-.11*t,1)-.5)+.38*(lt(.61*t-.34*e,.61*e+.34*t,2)-.5);var yo=zt.has("ground"),de=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],xe=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],ve=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Oe(t,{N:e,x0:r,z0:o,cw:p,ch:n}){let x=7.839999999999999;for(let d of[de,ve,xe])for(let c=1;c<d.length;c++){let[m,s]=d[c-1],[a,u]=d[c],i=a-m,l=u-s,f=i*i+l*l,v=Math.max(0,Math.floor((Math.min(m,a)-2.8-r)/p)),b=Math.min(e-1,Math.ceil((Math.max(m,a)+2.8-r)/p)),M=Math.max(0,Math.floor((Math.min(s,u)-2.8-o)/n)),g=Math.min(e-1,Math.ceil((Math.max(s,u)+2.8-o)/n));for(let w=M;w<=g;w++){let k=o+w*n-s;for(let _=v;_<=b;_++){let T=r+_*p-m,E=Math.max(0,Math.min(1,(T*i+k*l)/f)),A=T-E*i,z=k-E*l,y=A*A+z*z;if(y>=x)continue;let q=(w*e+_)*4;t[q]=Math.max(t[q],Math.round(255*(1-Q(1.6,2.8,Math.sqrt(y)))))}}}}var Q=(t,e,r)=>{let o=Math.min(Math.max((r-t)/(e-t),0),1);return o*o*(3-2*o)};function Pe(t,e){let r=Math.sin(t*127.1+e*311.7)*43758.5453;return r-Math.floor(r)}function Rt(t,e,r,o=0,p=0){let{N:n,x0:h,z0:x,cw:d,ch:c}=t;function m(i,l,f,v){let b=new Int32Array(n),M=new Float64Array(n),g=Math.floor(i*f+v);for(let w=0;w<n;w++){let k=(i+w*l)*f+v,_=Math.floor(k),T=k-_;b[w]=_-g,M[w]=T*T*(3-2*T)}return{first:g,index:b,weight:M,n:b[n-1]+2}}let s=m(h,d,e,o),a=m(x,c,r,p),u=new Float64Array(s.n*a.n);for(let i=0;i<a.n;i++)for(let l=0;l<s.n;l++)u[l+i*s.n]=Pe(s.first+l,a.first+i);return(i,l)=>{let f=s.index[i]+a.index[l]*s.n,v=s.weight[i],b=a.weight[l],M=u[f]*(1-v)+u[f+1]*v,g=u[f+s.n]*(1-v)+u[f+s.n+1]*v;return M*(1-b)+g*b}}var gt={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function ue(t,e){let r=t-gt.x,o=e-gt.z,[p,n]=gt.turn,h=-(r*.866+o*.5)/Math.max(Math.hypot(r,o),.01);if(h<=0)return 0;let x=Math.hypot(Math.max(Math.abs(r*p-o*n)-gt.half[0],0),Math.max(Math.abs(r*n+o*p)-gt.half[1],0));return Q(0,.5,h)*(1-Q(6,14,x))}function $e({N:t,cw:e,ch:r,h:o},p,n,h){let x=(e+r)*.25,d=Math.max(e,r);for(let c=0,m=0;c<t;c++)for(let s=0;s<t;s++,m++){let a=h[m]-n[m],u=Math.abs(a),i=a-Math.sign(a)*Math.min(x,u*.5);if(u<2*d&&s>0&&s<t-1&&c>0&&c<t-1){let l=(o[m+1]-o[m-1])/(2*e),f=(o[m+t]-o[m-t])/(2*r),v=Math.sqrt(l*l+f*f);if(v>.001){let b=Math.max(-u,Math.min(u,(p-o[m])/v));i+=(b-i)*(1-Q(d,2*d,u))}}h[m]=Math.max(-8,Math.min(8,i))}return h}function Mo(t,e=.02,r={}){let{N:o,x0:p,z0:n,cw:h,ch:x,h:d}=t,c=Math.hypot(h,x),m=z=>{let y=new Float32Array(o*o);for(let q=0;q<o*o;q++)y[q]=z(q)?1e9:0;for(let q=0;q<o;q++)for(let F=0;F<o;F++){let S=q*o+F;if(!y[S])continue;let N=y[S];F>0&&(N=Math.min(N,y[S-1]+h)),q>0&&(N=Math.min(N,y[S-o]+x),F>0&&(N=Math.min(N,y[S-o-1]+c)),F<o-1&&(N=Math.min(N,y[S-o+1]+c))),y[S]=N}for(let q=o-1;q>=0;q--)for(let F=o-1;F>=0;F--){let S=q*o+F;if(!y[S])continue;let N=y[S];F<o-1&&(N=Math.min(N,y[S+1]+h)),q<o-1&&(N=Math.min(N,y[S+o]+x),F<o-1&&(N=Math.min(N,y[S+o+1]+c)),F>0&&(N=Math.min(N,y[S+o-1]+c))),y[S]=N}return y},s=m(z=>d[z]>e),a=m(z=>!(d[z]>e)),u=$e(t,e,s,a),i=new Uint8Array(o*o*4);Oe(i,t);let l=Rt(t,.075,.15,1.3,2.1),f=Rt(t,.17,.3,5,9),v=zt.has("band")?Rt(t,.3,.3):null,b=Math.max(1,Math.round(1.12/h)),M=Math.max(1,Math.round(.65/x)),g=o+b,w=new Float32Array(g*(o+M)).fill(9),k=(z,y)=>{let q=y*g+z;return w[q]<9?w[q]:w[q]=pe(p+z*h,n+y*x)},_=(z,y)=>Math.max(-.17,Math.min(.12,.95*(k(z,y)-k(z+b,y+M))+.18*k(z,y)));for(let z=0;z<o;z++)for(let y=0;y<o;y++){let q=z*o+y,F=p+y*h,S=n+z*x,N=Math.max(y-1,0),K=Math.min(y+1,o-1),it=Math.max(z-1,0),$=Math.min(z+1,o-1),Y=(d[z*o+K]-d[z*o+N])/((K-N)*h),X=(d[$*o+y]-d[it*o+y])/(($-it)*x),tt=Math.sqrt(Y*Y+1+X*X),U=(-Y*.84+.242-X*.485)/tt,R=Math.min(Math.max(1+.85*(U/.242-1),.75),1.3);R=1+(R-1)*(1-ue(F,S));let D=.62*(l(y,z)-.5)+.38*(f(y,z)-.5);if(D=Math.tanh(4*D)*.5,R*=1+.3*D,s[q]&&(R*=(1.08-.23*Q(2.5,9,s[q]))*(1+_(y,z)*(1-ue(F,S)))),v){let yt=Math.hypot(15.3,5.4),Pt=((F-11.5)*15.3+(S- -7.7)*5.4)/(yt*yt),Te=-5.4/yt,ze=15.3/yt,$t=(F-11.5)*Te+(S- -7.7)*ze+2.5*(v(y,z)-.5),Ne=Q(-1,1.5,$t)*(1-Q(4,14,$t))*Q(-.1,.1,Pt)*(1-Q(.92,1.12,Pt));R*=1-.52*Ne}let Z=Math.min(1,Math.max(0,.5+(R-1)/.84));i[q*4+1]=Math.round(Math.min(s[q]/6,1)*255),i[q*4+2]=Math.round(Z*255),i[q*4+3]=Math.round((.5+u[q]/16)*255)}let T=new kt(i,o,o,jt,Vt);T.magFilter=xt,T.minFilter=xt,T.generateMipmaps=!1,T.wrapS=T.wrapT=It,T.flipY=!1,T.needsUpdate=!0;let E=new ft(p-.5*h,n-.5*x,o*h,o*x),A=le([Bt,Dt,Wt]);return{tex:T,wear:A,uniforms:{uTurf:{value:null},uBedTile:ee.bed,uTread:{value:A.texture},uTreadFrame:{value:A.frame},uTreeFoot:{value:new bt(r.trunk?.[0]??-1e3,r.trunk?.[2]??-1e3)},uStoneFrame:{value:new ft},uStoneHalf:{value:new bt},uHomeFrame:{value:new ft},uHomeHalf:{value:new bt},uGround:{value:T},uGroundBox:{value:E}}}}function Lt(t){let e=[];for(let r=0;r+1<t.length;r++){let o=t[Math.max(r-1,0)],p=t[r],n=t[r+1],h=t[Math.min(r+2,t.length-1)],x=Math.max(1,Math.ceil(Math.hypot(n[0]-p[0],n[1]-p[1])/.8));for(let d=0;d<x;d++){let c=d/x,m=c*c,s=m*c;e.push([0,1].map(a=>.5*(2*p[a]+(-o[a]+n[a])*c+(2*o[a]-5*p[a]+4*n[a]-h[a])*m+(-o[a]+3*p[a]-3*n[a]+h[a])*s)))}}return e.push(t[t.length-1]),e}var Bt=Lt(de),Dt=Lt(ve),Wt=Lt(xe),bo=fe,ko=qt+`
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
  if(close>.0) earth*=1.+close*(.08*(gpNoise(p*49.+1.5*crumbs.rg)-.5));

  float seen_=1.-smoothstep(.006,.020,px);
  if(seen_>.0){ vec2 q=vec2(dot(p,way),dot(p,vec2(-way.y,way.x))); q.y+=.10*sin(q.x*1.9+2.*q.y); float w=.03+px*9.;
    float pale=gpNoise(q*vec2(1.7,9.5)+3.)+.22*(gpNoise(q*vec2(9.,61.))-.5), deep=gpNoise(q*vec2(2.3,13.)+21.)+.22*(gpNoise(q*vec2(8.,53.)+9.)-.5);
    earth*=mix(vec3(1.),vec3(1.085,1.075,1.05),seen_*smoothstep(.60-w,.60+w,pale))*mix(vec3(1.),vec3(.900,.880,.890),seen_*smoothstep(.62-w,.62+w,deep)); }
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
`;var{abs:pt,min:L,max:st,sqrt:ge}=Math,Ue={x:2.229,z:1.014,w:1.4,d:.62},St=Ue;function W(t,e,r,o){let p=st(pt(t)-r,0),n=st(pt(e)-o,0);return ge(p*p+n*n)}function Ie(t,e){let{x:[r,o],z:[p,n]}=te,h=W(t-(r+o)*.5,e-(p+n)*.5,(o-r)*.5,(n-p)*.5),x=W(t-St.x,e-St.z,St.w*.5+.045,St.d*.5+.048),d=W(t-1.466,e+8.19,.94,.54),c=.048+W(t-1.466,e+8.708,1.036,.298),m=L(pt(t+1.921),pt(t-5.838)),s=.074+W(m,e-.927,.524,.208);return L(h,x,d,c,s)}function Ct(t,e,r,o){if(!o||t<-9||t>-2||r<-11||r>-5)return 0;let p=o[0]*t+o[8]*r+o[12]-1.466,n=o[2]*t+o[10]*r+o[14]+8.38,h=L(1,W(p,n,1.04,.485)/.53);return L(0,.026-(e+o[13]))*(1-h*h*(3-2*h))}function zo(t,e,r,o,p,n,h,x){if(e>=.6)return Ct(t,e,r,o);let d=p(t,r);if(d>=.25)return 0;let c=d-e,m=L(1,(.25-d)/.1),s=m*m*(3-2*m);if(n){let a=1-.54*s;for(let u=h;u<h+2;u++){let i=n.getX(u),l=n.getZ(u),f=n.getY(u);(i*x.x)**2+(l*x.z)**2>.11**2||n.setXYZ(u,i*a,f+L(0,-.016/x.y-f)*s,l*a)}}return(c-st(.012,L(.023,c)))*s}function Ve(t,e,r,o){let p=1/0;if(r&&t>-16&&t<14&&e>-19&&e<14&&(p=Ie(r[0]*t+r[8]*e+r[12],r[2]*t+r[10]*e+r[14])),e>6&&e<22&&t>4&&t<17&&(p=L(p,.96*st(0,ie(t,e)))),e<-10&&t<0&&t>-17){let n=t+7.86,h=e+19.78;p=L(p,W(.849*n+.529*h,.529*n-.849*h,.622,2.778))}if(t>18&&t<35&&e>-10&&e<6){let n=t-26.71,h=e+2.185,x=pt(.788*n+.6157*h),d=pt(.6157*n-.788*h);p=L(p,W(x-.882,d-.338,.112,.111),.249+W(x,d,.954,.37))}if(t>2&&t<21&&e>-15&&e<0&&(p=L(p,W(t-8.956,e+8.255,.109,.105),W(t-14.102,e+7.162,.109,.105))),o&&t>34){let n=t-o.x,h=e-o.z;p=L(p,W(n,h,.27,.75),W(n-o.rug.f,h-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),W(n-o.creel.f,h-o.creel.r,.34,.34))}return p}function je(t,e){return .5+.31*Math.sin(2.32*t+2.83*e+.41*Math.sin(1.1*e-.3*t))+.19*Math.sin(4.17*t-5.16*e)}function No(t,e,r,o,p){let n=t.attributes.position,h=t.attributes._height??t.attributes._height4,x=o?.tex?.image,d=o?.uniforms.uGroundBox.value,c=x?.data,m=x?.width,s=x?.height,a=e.x,u=e.z;return(i,l,f,v,b,M=0)=>{let g=Ve(i,f,r,p),w=1/0;if(c&&l<.6){let q=(i-d.x)*m/d.z-1,F=(f-d.y)*s/d.w-1,S=Math.floor(q),N=Math.floor(F),K=q-S,it=F-N;if(S>=0&&S<m-1&&N>=0&&N<s-1){let $=4*(S+N*m)+3,Y=$+4*m,X=c[$]+(c[$+4]-c[$])*K,tt=c[Y]+(c[Y+4]-c[Y])*K,U=8-(X+(tt-X)*it)*(16/255);if(U<2.3){if(U<.044)return 0;let R=se(i,f),D=je(i,f),Z=.075+.403*R-(.6-.36*R)*D,J=U-Z;if(J<.133)return 0;g=L(g,J*(.85+.15*L(1,J/.75))),w=.22+.205*D+.54*U}else g=L(g,U)}}if(g<.035)return 0;if(g>5.84||(g-.39)*M>.68)return 32767;let k=0,_=0;for(let q=v;q<v+b;q++){let F=n.getX(q)*a,S=n.getZ(q)*u;k=st(k,F*F+S*S),_=st(_,h.getX(q))}let T=ge(k),E=.367*_,A=g-.022,z=T+E,y=A<z?A/z:(A-E)/st(1e-4,T);return w<1/0&&(_>w&&(y=L(y,w/_)),_*L(1,y)<.115)||y<.081?0:L(32767,Math.floor(y*(32767/8)))}}var{sin:ut,cos:dt,PI:Gt,abs:we,max:wt,sqrt:ye}=Math,Ke=2*Gt,Ye=(t,e=.04)=>.5*(t+ye(t*t+e));function Me({lobes:t,deep:e,lean:r=0,off:o,big:p}){let n=p?[0,1,2,3].map(h=>{let x=t[0]+h*1.62+.5*ut(t[1]+h*2),d=h?.16+.34*we(ut(t[2]+h*1.7)):.93,c=ye(1-d*d);return[c*dt(x),d,c*ut(x),(h?.84:.93)+.08*ut(t[1]*3+h*2.3)]}):[];return(h,x)=>{let d=dt(x),c=ut(x),m=p?.86:.92,s=wt(0,d)**m,a=1+e[0]*.7*dt(2*h+t[0])+.5*e[1]*dt(3*h+t[1]+c)+(p?e[2]*.5*dt(5*h+t[2]+2*c):0),u=s*dt(h)*a+o[0]*.6*wt(0,c)*(1-wt(0,c)**3),i=Math.sign(c)*we(c)**m,l=s*ut(h)*a+o[1]*.6*wt(0,c)*(1-wt(0,c)**3);for(let[f,v,b,M]of n){let g=Ye(u*f+i*v+l*b-M)*.8;u-=f*g,i-=v*g,l-=b*g}return[u,i*(1+r*u*.55),l]}}function be(t,e,r,o,p,n,h=1){let x=(m,s,a)=>p(...t(m,s),a);for(let m=0;m<r;m++)for(let s=0;s<e;s++)x((s+m%2*.5)/e*Ke,-.34+(Gt/2+.34)*(m/r)**h,m);x(0,Gt/2,r);for(let m=0;m+1<r;m++)for(let s=0;s<e;s++){let a=(s+1)%e,u=o+m*e;m%2?n.push(u+s,u+e+s,u+e+a,u+s,u+e+a,u+a):n.push(u+s,u+e+s,u+a,u+a,u+e+s,u+e+a)}let d=o+(r-1)*e,c=o+r*e;for(let m=0;m<e;m++)n.push(d+m,c,d+(m+1)%e)}var ke=`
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
`;var{smoothstep:nt}=Mt,Ot=[];for(let[t,e]of[Bt,Dt,Wt].entries()){let r=0;for(let o=1;o<e.length;o++){let[p,n]=e[o-1],h=e[o][0]-p,x=e[o][1]-n,d=Math.hypot(h,x);Ot.push({x:p,z:n,along:r,route:t,len:d,u:h/d,v:x/d}),r+=d}}function _e(t,e){let r=e===1?1:nt(t,1.14,2.4),o=e===0?nt(t,13,16):e===1?nt(t,14,16):nt(t,10,12);return r*(1-o)}function Xe(t,e){let r=2,o,p,n;for(let s of Ot){let a=t-s.x,u=e-s.z;if(Math.abs(a)>2||Math.abs(u)>2)continue;let i=a*s.u+u*s.v,l=u*s.u-a*s.v,f=Math.max(0,Math.min(i,s.len)),v=(i-f)**2+l*l;v>=r||(r=v,o=s,p=f,n=l)}if(!o)return 0;let h=o.route,x=o.along+p,d=Math.abs((n<0?-1:1)*Math.sqrt(r)-rt(x,h))/Nt(x,h),c=1-nt(d,.22,1.13),m=nt(d,.75,1.16)*(1-nt(d,1.16,1.86));return _e(x,h)*(-.072*c+m*(.023+.012*Math.sin(x*4.3)))}function Ze(t,e,r,o){t.updateWorldMatrix(!0,!1);let p=t.geometry,n=p.attributes.position,h=p.index.array,x=t.matrixWorld,d=new at(0,1,0).transformDirection(x),c=new at().setFromMatrixScale(x);if(d.y<.999)throw Error("Expected upright island");let m=new Float32Array(n.count*3),s=new Uint8Array(n.count),a=new at,u=new Map;for(let i=0;i<n.count;i++){if(a.fromBufferAttribute(n,i).applyMatrix4(x),a.y<.09&&a.y>-.04){let l=re(r,a.x,a.y,a.z,o);l!==a.y&&(n.setY(i,n.getY(i)+(l-a.y)/c.y),a.y=l)}if(a.x>-12&&a.x<28&&a.z>-19&&a.z<16&&a.y>.14){let l=Xe(a.x,a.z)+Ct(a.x,a.y,a.z,e);l!==0&&(n.setY(i,n.getY(i)+l/c.y),a.y+=l,s[i]=1)}r&&a.y<.17&&a.y>-.058&&(a.z>13&&a.z<18&&a.x>8&&a.x<14||a.z<-16&&a.z>-21&&a.x>-11&&a.x<-6)&&(s[i]=1),a.toArray(m,i*3)}n.needsUpdate=!0;for(let i=0;i<h.length;i+=3){if(!(s[h[i]]||s[h[i+1]]||s[h[i+2]]))continue;let l=3*h[i],f=3*h[i+1],v=3*h[i+2],b=m[l],M=m[l+2],g=m[f]-b,w=m[f+2]-M,k=m[v]-b,_=m[v+2]-M,T=g*_-w*k;if(Math.abs(T)<1e-7)continue;let E={i:l,j:f,l:v,x:b,z:M,u:g,v:w,a:k,b:_,det:T};for(let A=Math.floor(b+Math.min(0,g,k));A<=b+Math.max(0,g,k);A++)for(let z=Math.floor(M+Math.min(0,w,_));z<=M+Math.max(0,w,_);z++){let y=128*A+z;u.has(y)||u.set(y,[]),u.get(y).push(E)}}return(i,l)=>{for(let f of u.get(Math.floor(i)*128+Math.floor(l))||[]){let v=i-f.x,b=l-f.z,M=(v*f.b-b*f.a)/f.det,g=(b*f.u-v*f.v)/f.det;if(M>=-1e-5&&g>=-1e-5&&M+g<=1.00001){let w=m[f.i+1],k=m[f.j+1]-w,_=m[f.l+1]-w;return{y:w+M*k+g*_,sx:(k*f.b-_*f.v)/f.det,sz:(_*f.u-k*f.a)/f.det}}}}}function qe([t,e,r],o){let p=Math.atan2(r,t),n=1+.075*Math.cos(3*p+o)+.035*Math.cos(5*p+2.3*o);return[t*n,e>0?e**.34*(1+.1*Math.sin(2.1*t+o)*Math.cos(1.7*r-o)):e,r*n]}function Je(t,e=.022){let r=0;for(let o of[.12,.35,.7])for(let p=0;p<16;p++)r=Math.max(r,t(p/16*2*Math.PI,o)+.007);return Math.min(e,r)}function Do(t,e,r,o){let p=Ze(t,e,r,o),n=1366,h=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,x=[],d=[],c=[],m=[],s=[],a=new Xt,u=0;function i(M,g,w,k,_,T,E,A=!1,z=!1){let y=p(M,g);if(!y||Math.abs(y.sx)+Math.abs(y.sz)>.65)return;a.set(E);let q=Math.cos(_),F=Math.sin(_);for(let R=0,D=1+5*(w>.12?9:6);R<D;R++)h();if(z)return;let S=Math.imul(Math.round(M*991),73856093)^Math.imul(Math.round(g*991),19349663)|1,N=()=>(S=Math.imul(S,1664525)+1013904223>>>0)/4294967296,K=w>.12,it=K?22:w>=.03?14:7,$=K?6:w>=.03?4:2,Y=x.length/3,X=++u*.618034%1,tt=Me({lobes:[N()*6.28,N()*6.28,N()*6.28],deep:[.05+.09*N(),.03+.05*N(),.04*N()],lean:(N()-.5)*.5,off:[(N()-.5)*.3,(N()-.5)*.3],big:K}),U=6.28*X;A&&(y.y+=Je((R,D)=>{let[Z,J,et]=qe(tt(R,D),U),ot=q*w*Z-F*k*et,ct=F*w*Z+q*k*et,ht=p(M+ot,g+ct);return ht?ht.y-(y.y+y.sx*ot+y.sz*ct+T*J):-1})),be(A?(R,D)=>qe(tt(R,D),U):tt,it,$,Y,(R,D,Z,J)=>{let et=q*w*R-F*k*Z,ot=F*w*R+q*k*Z,ct=y.y+y.sx*et+y.sz*ot,ht=J===0?p(M+et,g+ot):null;x.push(M+et,ht?Math.min(ht.y,ct)-.012-.05*w:ct+T*D,g+ot),d.push(a.r,a.g,a.b),m.push(A?-w:w),s.push(X,A?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(J/$)**.62)):D)},c,A?.62:1)}let l=[13351324,14272682,13812907,12629151,14864297,13283468];for(let M of Ot){let g=h()*M.len,w=M.along+g,k=M.route;if(_e(w,k)<.78||h()<.25)continue;let _=h()<.5?-1:1,T=.62+h()*.51,E=rt(w,k)+_*Nt(w,k)*T,A=M.x+M.u*g-M.v*E,z=M.z+M.v*g+M.u*E,y=Math.atan2(M.v,M.u),q=h()<.39?.082+h()*.046:.04+h()*.034;i(A,z,q*1.12,q*(.8+.26*h()),y+h()*2-1,.009+.055*q,l[Math.floor(h()*5)],!0,q>.12&&T>1)}let f=new Jt;f.setAttribute("position",new vt(x,3)),f.setAttribute("color",new vt(d,3)),f.setAttribute("girth",new vt(m,1)),f.setAttribute("worn",new vt(s,2)),f.setIndex(c),f.computeVertexNormals();let v=new Qt(f,new Zt({vertexColors:!0,side:Ut}));v.name="path_shale";let b=v.material;return b.customProgramCacheKey=()=>"worn-path-pale",b.onBeforeCompile=M=>{M.uniforms.uGardenBrush=oe(),M.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),M.fragmentShader=qt+`varying vec3 vWorn,vWornAt,vWornN;
`+ke+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},v}export{_t as a,to as b,eo as c,se as d,ao as e,mt as f,Ee as g,He as h,ro as i,so as j,io as k,zt as l,rt as m,Nt as n,lo as o,yo as p,Mo as q,Bt as r,Dt as s,Wt as t,bo as u,ko as v,ke as w,Ue as x,Ct as y,zo as z,Ve as A,je as B,No as C,Xe as D,Do as E};
