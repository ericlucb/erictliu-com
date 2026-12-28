import{a as te,b as qt}from"./chunk-KFDHCNLK.js";import{d as oe}from"./chunk-FOX5AVG2.js";import{a as ee}from"./chunk-LNWIJK54.js";import{B as jt,Ba as vt,Ca as Jt,Da as Qt,F as Vt,H as Kt,Ya as kt,fa as bt,g as Ut,ga as Mt,ka as ht,oa as at,pa as Yt,t as It,va as Xt,xa as Zt,y as xt}from"./chunk-HVZF5DDO.js";var _t=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],zt=[3.215,3.375],Se=.112,eo=({foot:t,lean:e},s)=>[t[0]+e[0]*(s-t[1]),t[2]+e[1]*(s-t[1])],G=t=>t.toFixed(4),ae=({foot:t,lean:e})=>`vec2(${G(t[0])}, ${G(t[2])}) + vec2(${G(e[0])}, ${G(e[1])}) * (p.y - ${G(t[1])})`,oo=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 p) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${ae(_t[1])} : ${ae(_t[0])}); float r = length(d), up = p.y - (second > .5 ? ${G(_t[1].ground)} : ${G(_t[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${G(Se)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${G(zt[0])}, p.y) * step(p.y, ${G(zt[1])}) * smoothstep(.081, .085, r);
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
  k *= 1. - .42 * exp(-max(${G(zt[0])} - p.y, 0.) / .016) * step(p.y, ${G(zt[0])});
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
`;var Fe=t=>Math.min(1,Math.max(0,t));function C(t){let e=Fe(t);return e*e*(3-2*e)}function se(t,e,s,o,l=.02){let n=s-l;if(!t||n<-.05||n>.055)return s;let f=(e-t.x0)/t.cw-.5,x=(o-t.z0)/t.ch-.5,d=Math.floor(f),c=Math.floor(x),p=t.N;if(d<2||d>=p-3||c<2||c>=p-3)return s;let r=f-d,a=x-c,u=0;for(let m=0,h=d-2+p*(c-2);m<6;m++,h+=p){let v=m===0?1-a:m===1?4-3*a:m===2?6-2*a:m===3?4+2*a:m===4?1+3*a:a,M=t.h;u+=v*((1-r)*M[h]+(4-3*r)*M[h+1]+(6-2*r)*M[h+2]+(4+2*r)*M[h+3]+(1+3*r)*M[h+4]+r*M[h+5])}let i=u/256-s;return s+Math.max(-.011,Math.min(.011,i))*C((.054-n)/.035)*C((n+.05)/.031)*C((.036-Math.abs(i))/.02)}function re(t,e){let s=Math.sqrt(Math.min((t-10.75)**2+(e-15.08)**2,(t+8.9)**2+(e+18.1)**2)),o=.57*Math.sin(.63*t+.42*e)+.43*Math.sin(1.37*e-.89*t+1.6);return 1-C((s-1.16)/1.81)*(1-.68*C((o-.22)/.69))}function ne(t,e){let s=C((e-13.55)/1.67),o=10.6-.29*C((e-11.45)/2.75)+.06*s;return Math.abs(t-o)-(.27+.13*s)}function ie(t,e){return Math.max(11.85-e,e-15.66,ne(t,e))}function Ae(t,e){let s=t<10.45?1.7:4.4,o=C((e-12.2)/.9);return ne(t,e)+o*(.085*Math.sin(2.7*e+s)+.045*Math.sin(6.1*e+2.3*s))-.4*C((e-14.05)/1.05)}function ce(t,e){return C((e-11.65)/1.3)*C((15.7-e)/.45)*(1-C(Ae(t,e)/.31))}function so(t){return .02+.0027*Math.sin(.89*t)+.00125*Math.sin(1.53*t+.52)+55e-5*Math.sin(.49*t+2.2)}var lt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},Ee=`
const vec2 pierCentre=vec2(${lt.centre}), pierAxis=vec2(${lt.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${lt.end[0]}*pair,abs(q.y)-mix(${lt.middle},${lt.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${lt.mooring}))*.76);
}
`,Re=Ee+`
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
`,fe=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,ro=`${fe}float turfRim(vec2 q,float y,float some){
  float h=y-.02; if(h>.115)return 1.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 1.;
  float inset=mix(d,max(h*24.,0.),.36), lip=smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5);
  return smoothstep(.46,.60,lip+.10*(some-.5));
}
`,no=`
${Re}
uniform float uSea, uBankTime;
${fe}
float shoreHash(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }


vec3 laidSand(vec2 q,float way,float in_,float px){
  vec2 pull=vec2(way*.62+.55*gpNoise(q*.8),in_*4.6+.60*gpNoise(q*1.3+3.)); float w=clamp(5.*px,.012,.30), hair=gpNoise(vec2(way*6.1,in_*61.)+pull)-.5, fine=1.-smoothstep(.002,.009,px);
  float a=.72*gpNoise(pull)+.28*gpNoise(vec2(way*3.3,in_*13.)+5.)+.05*hair*fine, b=.66*gpNoise(pull*vec2(1.6,2.2)+9.)+.34*gpNoise(vec2(way*5.7,in_*19.)+31.)+.10*hair*fine, r=gpNoise(pull*vec2(.8,1.3)+23.)+.06*hair*fine;
  vec3 c=mix(vec3(.655,.446,.232),vec3(.728,.512,.262),smoothstep(.5-w,.5+w,a)); c=mix(c,vec3(.700,.462,.292),.62*smoothstep(.57-w,.57+w,r)); c=mix(c,vec3(.812,.610,.352),.72*smoothstep(.61-w,.61+w,b));

  float bend=1.-smoothstep(.0016,.0042,px); if(bend>.01) for(int k=0;k<3;k++){ float f=float(k),lane=in_*mix(13.,29.,f*.5)+.8*gpNoise(q*1.7+f*9.)+f*.37,row=floor(lane),at=way*mix(1.9,3.7,f*.5)+shoreHash(vec2(row,f))*17.+.3*gpNoise(q*5.+f),cell=floor(at),has=shoreHash(vec2(cell+f*7.,row)); if(has<.46)continue;
    float u=abs(fract(at)-.5)*2./(.45+.5*fract(has*7.)),body=.23*max(0.,1.-u*u)*(.6+.8*gpNoise(vec2(at*9.,row))),off=abs(fract(lane)-.5+.24*(gpNoise(vec2(at*2.3,row+f))-.5)),k_=.9*px*mix(13.,29.,f*.5)+.012; float on_=smoothstep(-k_,k_,body-off)*step(.004,body);
    vec3 pull_=has<.64?c*vec3(.86,.83,.82):has<.82?c*vec3(1.02,.93,.93):c*vec3(1.12,1.13,1.10); c=mix(c,pull_,.85*bend*on_); }
  return c*(1.+.09*hair*fine);
}

vec4 beachStones(vec2 q,float px){
  vec4 o=vec4(0.); float few=smoothstep(.56,.66,gpNoise(q*.83+41.)); if(px>.009||few<.02)return o; vec2 g=q/.115,c0=floor(g); float k=max(.0005,.6*px);
  for(int j=0;j<=1;j++)for(int i=0;i<=1;i++){ vec2 c=c0+vec2(float(i),float(j))-step(fract(g),vec2(.5)), h=vec2(shoreHash(c+3.1),shoreHash(c+17.7)); float has=shoreHash(c+29.3); if(has>.26*few)continue;
    float turn=6.283*shoreHash(c+57.1),size=mix(.006,.021,h.x*h.y+.25*h.x),co=cos(turn),si=sin(turn); vec2 d=q-(c+.5+.5*(h-.5))*.115; vec2 e=vec2(co*d.x+si*d.y,co*d.y-si*d.x)*vec2(.78,1.15);
    vec2 s=d+vec2(.866,.5)*size*.55; vec2 f=vec2(co*s.x+si*s.y,co*s.y-si*s.x)*vec2(.78,1.15); float round_=size*(1.+.13*sin(2.*atan(e.y,e.x)+turn)+.07*sin(3.*atan(e.y,e.x)+5.*turn));
    float body=1.-smoothstep(round_-k,round_+k,length(e)),cast_=1.-smoothstep(size-k,size+k,length(f)),lit=smoothstep(-k,k,dot(d,vec2(.866,.5))+size*.28+.10*size*sin(turn+9.*d.x/size));
    vec3 tone=mix(vec3(.700,.660,.610),vec3(.800,.700,.590),h.y)*mix(vec3(.62,.60,.72),vec3(1.10),lit); if(cast_*(1.-body)>o.a)o=vec4(vec3(.330,.215,.150),cast_*.62*(1.-body)); o=mix(o,vec4(tone,1.),body); }
  return o*(1.-smoothstep(.0045,.009,px));
}
vec3 paintBank(vec3 c,vec3 p,float px){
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
    if(stand>.0){ vec4 lies=beachStones(q,px); lies.a*=smoothstep(.003,.007,rise); beach=mix(beach,mix(laidSand(q,round_,inset,px),lies.rgb,lies.a),stand); }

    float lip=smoothstep(-.27,.27,inset-reach+.16*(pool.r-.5))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5)+.045*(pebble.g-.5);

    if(stand>.0&&q.y>11.65&&q.y<15.7&&q.x>9.&&q.x<12.)lip-=stand*(1.-smoothstep(.75,1.45,d))*1.1*smoothstep(.02,.22,dot(footTraffic(q),vec2(.84,.16)));
    float bare=lip;

    if(stand>.0&&lip>.14&&lip<.86)lip-=stand*(.25*max(sodLay(vec2(.81*q.x-.59*q.y,.59*q.x+.81*q.y)/.038+5.7,.05+px/.038),.8*sodLay(vec2(.45*q.x+.89*q.y,-.89*q.x+.45*q.y)/.029+2.9,.05+px/.029))-.11);
    float lw=mix(2.*line,max(.010,2.2*px),stand), sward=smoothstep(.50-lw,.50+lw,lip), under=smoothstep(.22,.50,mix(bare,lip,.25))*(1.-sward);

    float reach_=.36-.16*gpNoise(q*1.7+3.)+.05*(gpNoise(q*11.)-.5); under=mix(under,smoothstep(reach_-lw,reach_+lw,mix(bare,lip,.10))*(1.-sward)*1.15,stand);

    float kept=mix(1.,smoothstep(.36,.54,gpNoise(q*.62+51.)+.16*(gpNoise(q*3.7)-.5)),stand); under*=mix(1.,.16+.84*kept,stand);
    beach*=1.-mix(vec3(.30,.27,.30),vec3(.40,.44,.38),stand)*under*(1.-.6*damp_);

    beach=mix(beach,mix(vec3(.105,.120,.040),vec3(.205,.165,.075),smoothstep(.62,.44,bare)),stand*.92*smoothstep(.390-lw,.390+lw,bare)*(1.-sward));
    if(stand>.0&&sward<.99&&bare>.06){

      float crumb=.5*gpNoise(q*9.)+.5*gpNoise(q*23.+3.), high=kept*smoothstep(.36,.68,gpNoise(q*.95+13.))*(1.-smoothstep(.05,.22,dot(footTraffic(q),vec2(.5)))), face=high*smoothstep(-.012-2.*px,.012+2.*px,bare-mix(.46,.27,high)+.22*(crumb-.5));
      float hang=gpNoise(vec2(round_*13.+2.4*gpNoise(q*3.1),bare*5.)), root=(1.-smoothstep(.012,.050+1.2*px,abs(hang-.5)))*smoothstep(.15,.24,bare)*step(.42,gpNoise(q*1.7+21.));
      vec3 earth=mix(vec3(.200,.142,.078),vec3(.330,.232,.128),smoothstep(.49-3.*px,.51+3.*px,crumb))*(1.-.40*smoothstep(.40-lw,.40+lw,bare));
      beach=mix(beach,earth,stand*.90*face); beach=mix(beach,mix(vec3(.330,.225,.130),vec3(.120,.075,.045),step(.55,gpNoise(q*5.+2.))),stand*.62*root*high); }
    vec3 young=mix(c*vec3(1.02,1.0,.84),c,smoothstep(.50,.86,lip));

    young*=mix(vec3(1.),vec3(1.30,1.20,.92),stand*(1.-smoothstep(.575-lw,.575+lw,lip+.06*(gpNoise(q*13.)-.5)))*smoothstep(.46,.50+3.*px,gpNoise(q*1.3+27.)));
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



    float bow=abs(sin(round_*.86+1.7*gpNoise(q*.55+5.))), rk=.0003+.045*px, mark=.0125+.0075*bow+.0022*(gpNoise(q*7.)-.5), reached=1.-smoothstep(mark-rk,mark+rk,rise), before=1.-smoothstep(-rk,rk,rise-mark-.0040-.0060*abs(sin(round_*.61+2.+1.3*gpNoise(q*.4))));
    shore*=1.-(vec3(.07,.07,.06)*wet_+vec3(.07,.08,.09)*before+vec3(.20,.23,.27)*reached)*stand*(1.-under_);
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

    float at_=above+.012-.040*swell_-.075*(gpNoise(q*2.6)-.5)-.030*(gpNoise(q*9.)-.5), hold=.60*press+.40*gpNoise(vec2(way*4.3+11.,uBankTime*.12));
    float wide=.056*max(0.,hold-.445)*(.55+.45*swell_), k_=.0014+.85*px; float in_=wide-abs(at_+.4*wide*(gpNoise(vec2(way*13.,5.))-.5));
    c=mix(c,vec3(.880,.875,.810),by*.84*smoothstep(-k_,k_,in_)*smoothstep(.0,.004+.5*px,wide));

    c=mix(c,c*vec3(.90,.94,.98)+vec3(.030,.040,.040),by*smoothstep(-k_,k_,at_+.09+.05*(press-.5))*step(at_,0.)*.8);
  }
  return c*(1.-vec3(.56,.52,.44)*pierHollow(q));
}
`;function co(t,e){let s=[],o=[],l=new at,n=a=>.6436*(a.x+1.75)-.7654*(a.z+4.387),f=-1/0;if(t.traverse(a=>{if(!a.isMesh||!a.geometry.attributes.position?.array)return;let u=a.material?.name||"";if(u===e.materials.roofPaint1||u===e.materials.roofPaint2){a.updateWorldMatrix(!0,!1);let i=a.geometry.attributes.position,m=a.matrixWorld,h=m.elements,v=h[1]===0&&h[9]===0;if(s.push({p:i,world:m,upright:v}),v)for(let M=0;M<i.count;M++)f=Math.max(f,i.getY(M)*h[5]+h[13]);else for(let M=0;M<i.count;M++)f=Math.max(f,l.fromBufferAttribute(i,M).applyMatrix4(m).y)}else u.startsWith(e.prefixes.houseChimney)&&(a.updateWorldMatrix(!0,!1),o.push(n(new Yt().setFromObject(a).getCenter(l))))}),!Number.isFinite(f))return null;let x=[],d=[],c=f-.08,p=1/0,r=-1/0;for(let{p:a,world:u,upright:i}of s){let m=u.elements;for(let h=0;h<a.count;h++){if(i&&a.getY(h)*m[5]+m[13]<=c||(l.fromBufferAttribute(a,h).applyMatrix4(u),l.y<=c))continue;let v=n(l);x.push({x:l.x,y:l.y,z:l.z,a:v}),p=Math.min(p,v),r=Math.max(r,v)}}for(let a=p+.8;a<=r-.8;a+=.3){if(o.some(h=>Math.abs(h-a)<1))continue;let u=new at,i=0,m=-1/0;for(let h of x)Math.abs(h.a-a)>=.06||(u.add(h),m=Math.max(m,h.y),i++);i&&d.push(u.divideScalar(i).setY(m))}return{spots:d,yaw:Math.atan2(.7654,.6436)}}var Be=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],De=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),Tt=new Set(Be.filter(t=>!De.has(t))),he=[...Tt].map(t=>{let e="LOOK_"+t.toUpperCase();return`#ifndef ${e}
#define ${e}
#endif
`}).join("");var E=.05,D=800,P=720,O=-12,I=-20,{smoothstep:j}=bt,Le=.34;function st(t,e){return(e===2?.1:.16)*Math.sin(.38*t+e*2.1)+.05*Math.sin(t*1.05+.7)}function Nt(t,e){return e===1?.34+.07*Math.sin(t*.5+1):e===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var V=1.75,At=t=>(t-O)/E-.5,Et=t=>(t-I)/E-.5;function We(t,e,s,o,l){let{a:n,b:f,u:x,v:d,len:c,s0:p}=t,r=n+c*x,a=f+c*d,u=Math.max(0,Math.floor(At(Math.min(n,r)-V))),i=Math.min(D-1,Math.ceil(At(Math.max(n,r)+V))),m=Math.max(0,Math.floor(Et(Math.min(f,a)-V))),h=Math.min(P-1,Math.ceil(Et(Math.max(f,a)+V)));for(let v=m;v<=h;v++){let M=I+(v+.5)*E-f;for(let b=u,w=v*D+u;b<=i;b++,w++){let g=O+(b+.5)*E-n,k=Math.max(0,Math.min(c,g*x+M*d)),_=g-k*x,z=M-k*d,A=_*_+z*z;A>=e[w]||(e[w]===V*V&&l.push(w),e[w]=A,s[w]=M*x-g*d<0?-1:1,o[w]=p+k)}}}function le(t,e,s,o,l){let n=Math.max(s,Math.min(o,t[e]));t[e]=Math.round(t[e]+(n-t[e])*l)}function Ge(t,e,s,o,l,n,f){let x=s-st(o,l),d=o*10,c=Math.min(f[0].length-1,Math.floor(d)),p=Math.min(f[0].length-1,c+1),r=f[x<0?0:1],a=r[c]+(r[p]-r[c])*(d-c)-Math.abs(x)+.038+.045*Math.sin(2.3*o+(x<0?1.7:4.1)+l)+.03*Math.sin(3.9*o+(x<0?0:2.6)),u=j(o,0,.5)*(1-j(o,n-2.4,n-.8))*(1-j(Math.abs(s),1.35,1.7));if(u<=0)return;let i=j(a,-.18,.33),m=j(a,.12,.5),h=255*.66*i,v=255*.84*Math.sqrt(i);le(t,2*e,h*(1-.22*m),h+255*.34*m,u),le(t,2*e+1,v*(1-.1*m),v+255*(.16*m+.24*j(a,-.6,-.1)*(1-i)),u)}function Ce(t,e,s,o){let l=Math.ceil(s*10)+1,n=[new Float32Array(l),new Float32Array(l)],f=24,x=1.2/f;for(let d=0,c=0;d<l;d++){let p=Math.min(s-1e-4,d*.1);for(;c<e.length-1&&p>=e[c].s0+e[c].len;)c++;let r=e[c],a=p-r.s0,u=st(p,o);for(let i=0;i<2;i++)for(let m=0;m<f;m++){let h=u+(i?1:-1)*(m+.5)*x,v=2*(Math.round(Et(r.b+a*r.v+h*r.u))*D+Math.round(At(r.a+a*r.u-h*r.v)));.69*t[v]+.31*t[v+1]>255*Le&&(n[i][d]+=x)}}return n.map(d=>d.map((c,p)=>{let r=0,a=0;for(let u=-24;u<=24;u++){let i=Math.exp(-u*u/160);r+=i*d[Math.max(0,Math.min(l-1,p+u))],a+=i}return r/a}))}function Oe(t,e){let s=new Float32Array(D*P).fill(V*V),o=new Float32Array(D*P),l=new Float32Array(D*P);for(let n of[0,2]){let f=0,x=e[n],d=[],c=x.slice(1).map(([r,a],u)=>{let[i,m]=x[u],h=Math.hypot(r-i,a-m),v=f;return f+=h,{a:i,b:m,u:(r-i)/h,v:(a-m)/h,len:h,s0:v}}),p=Ce(t,c,f,n);for(let r of c)We(r,s,o,l,d);for(let r of d){let a=Math.sqrt(s[r]);s[r]=V*V,(a<1.1||t[2*r+1])&&Ge(t,r,o[r]*a,l[r],n,f,p)}}}function pe(t){let e=367,s=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(D*P*2);function l(c,p,r,a,u){let i=(c-O)/E-.5,m=(p-I)/E-.5;for(let h=Math.max(0,Math.ceil(m-11));h<=Math.min(P-1,m+11);h++)for(let v=Math.max(0,Math.ceil(i-11));v<=Math.min(D-1,i+11);v++){let M=(v-i)*E,b=(h-m)*E,w=M*r+b*a,g=b*r-M*a,k=1-w*w*20-g*g*64,_=1-w*w*3.45-g*g*5.4,z=2*(h*D+v);k>0&&(o[z]+=u*k*k),_>0&&(o[z+1]+=u*_*_)}}for(let[c,p]of t.entries()){let r=0,a=p.slice(1).map(([m,h],v)=>{let[M,b]=p[v],w=m-M,g=h-b,k=Math.hypot(w,g);return r+=k,{x:M,z:b,u:w/k,v:g/k,start:r-k,end:r}}),u=[132,48,138][c],i=[4.3,3.1,1.35][c];for(let m=0;m<u;m++){let h=m%9===0,v=(s()+s()+s()-1.5)*.78+(h?(m%2?1:-1)*1.13:0),M=6.283*s(),b=.51+.21*s(),w=m%2?1:-1,g=0,k=r-s()**2*i;for(let _=s()*b;_<k;_+=b+.11*(s()-.5)){for(;_>a[g].end;)g++;let z=a[g],A=_-z.start,F=c===1?0:1-j(_,.15,2.2),T=Nt(_,c)+.3*F,y=v+.19*Math.sin(M+_*1.12)+.13*(s()-.5),q=st(_,c)+T*y+w*(.068+.042*s()),H=z.x+A*z.u-q*z.v,S=z.z+A*z.v+q*z.u;l(H,S,z.u,z.v,(h?.72:1)*(1-j(_,k-.85,k))),w=-w}}}let n=new Uint8Array(o.length);for(let c=0;c<o.length;c+=2)o[c+1]&&(n[c]=Math.round(255*(1-Math.exp(-.154*o[c]))),n[c+1]=Math.round(255*(1-Math.exp(-.027*o[c+1]))));Oe(n,t);for(let c=Math.floor((11-I)/E);c<P;c++){let p=I+(c+.5)*E;for(let r=Math.floor((9-O)/E);r<(12-O)/E;r++){let a=O+(r+.5)*E,u=ce(a,p);if(!u)continue;let i=2*(c*D+r);n[i]=Math.max(n[i],Math.round(255*.73*u)),n[i+1]=Math.max(n[i+1],Math.round(255*.84*Math.sqrt(u)))}}{let c=t[1],p=0,r=0;for(let a=1;a<c.length;a++)p+=Math.hypot(c[a][0]-c[a-1][0],c[a][1]-c[a-1][1]);for(let a=1;a<c.length;a++){let[u,i]=c[a-1],m=Math.hypot(c[a][0]-u,c[a][1]-i),h=(c[a][0]-u)/m,v=(c[a][1]-i)/m,M=(w,g,k)=>Math.max(0,Math.floor((Math.min(w,w+k*m)-1-g)/E)),b=(w,g,k,_)=>Math.min(_-1,Math.ceil((Math.max(w,w+k*m)+1-g)/E));for(let w=M(i,I,v);w<=b(i,I,v,P);w++)for(let g=M(u,O,h);g<=b(u,O,h,D);g++){let k=O+(g+.5)*E-u,_=I+(w+.5)*E-i,z=Math.max(0,Math.min(m,k*h+_*v)),A=_*h-k*v,F=k*h+_*v-z,T=r+z,y=Math.hypot(A-st(T,1),F),q=(1-j(y,.04,.27+.05*Math.sin(T*.9+1)+.03*Math.sin(T*2.7)))*(1-j(T,p-3.4,p-1.4));if(q<=0)continue;let H=2*(w*D+g);n[H]=Math.max(n[H],Math.round(255*.66*q)),n[H+1]=Math.max(n[H+1],Math.round(255*.84*Math.sqrt(q)))}r+=m}}o=null;let f=new kt(n,D,P,Kt);f.minFilter=f.magFilter=xt,f.needsUpdate=!0;let x=new ht(O,I,E*D,E*P);function d(c,p,r=0){let a=(c-O)/E-.5,u=(p-I)/E-.5,i=Math.floor(a),m=Math.floor(u);if(i<0||m<0||i>=D-1||m>=P-1)return 0;let h=(m*D+i)*2+r,v=h+2*D;return((n[h]*(1-a+i)+n[h+2]*(a-i))*(1-u+m)+(n[v]*(1-a+i)+n[v+2]*(a-i))*(u-m))/255}return{texture:f,frame:x,sample:d}}var Ht=(t,e,s)=>{let o=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(s,1274126177)|0;return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},pt=(t,e,s)=>{let o=Math.floor(t),l=Math.floor(e),n=t-o,f=e-l,x=n*n*(3-2*n),d=f*f*(3-2*f),c=(p,r,a)=>p+(r-p)*a;return c(c(Ht(o,l,s),Ht(o+1,l,s),x),c(Ht(o,l+1,s),Ht(o+1,l+1,s),x),d)};function me(t,e){let s=.7*pt(.16*t+.077*e,.16*e-.077*t,1)+.22*pt(.61*t-.34*e,.61*e+.34*t,2)+.08*pt(.9*t+1.25*e,.9*e-1.25*t,3);return[Math.min(1,Math.max(0,(s-.5)*1.8+.5)),pt(.31*t-.2*e,.31*e+.2*t,4)]}function mo(t,e){let s=me(t,e)[0],o=.465+(s-me(t+.866*2.4,e+.5*2.4)[0])+.62*(s-.5),l=Math.min(1,Math.max(0,(o-.4)/.2));return l*l*(3-2*l)}var ue=(t,e)=>.62*(pt(.23*t+.11*e,.23*e-.11*t,1)-.5)+.38*(pt(.61*t-.34*e,.61*e+.34*t,2)-.5);var bo=Tt.has("ground"),xe=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],ve=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],we=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Pe(t,{N:e,x0:s,z0:o,cw:l,ch:n}){let x=7.839999999999999;for(let d of[xe,we,ve])for(let c=1;c<d.length;c++){let[p,r]=d[c-1],[a,u]=d[c],i=a-p,m=u-r,h=i*i+m*m,v=Math.max(0,Math.floor((Math.min(p,a)-2.8-s)/l)),M=Math.min(e-1,Math.ceil((Math.max(p,a)+2.8-s)/l)),b=Math.max(0,Math.floor((Math.min(r,u)-2.8-o)/n)),w=Math.min(e-1,Math.ceil((Math.max(r,u)+2.8-o)/n));for(let g=b;g<=w;g++){let k=o+g*n-r;for(let _=v;_<=M;_++){let z=s+_*l-p,A=Math.max(0,Math.min(1,(z*i+k*m)/h)),F=z-A*i,T=k-A*m,y=F*F+T*T;if(y>=x)continue;let q=(g*e+_)*4;t[q]=Math.max(t[q],Math.round(255*(1-Q(1.6,2.8,Math.sqrt(y)))))}}}}var Q=(t,e,s)=>{let o=Math.min(Math.max((s-t)/(e-t),0),1);return o*o*(3-2*o)};function $e(t,e){let s=Math.sin(t*127.1+e*311.7)*43758.5453;return s-Math.floor(s)}function Rt(t,e,s,o=0,l=0){let{N:n,x0:f,z0:x,cw:d,ch:c}=t;function p(i,m,h,v){let M=new Int32Array(n),b=new Float64Array(n),w=Math.floor(i*h+v);for(let g=0;g<n;g++){let k=(i+g*m)*h+v,_=Math.floor(k),z=k-_;M[g]=_-w,b[g]=z*z*(3-2*z)}return{first:w,index:M,weight:b,n:M[n-1]+2}}let r=p(f,d,e,o),a=p(x,c,s,l),u=new Float64Array(r.n*a.n);for(let i=0;i<a.n;i++)for(let m=0;m<r.n;m++)u[m+i*r.n]=$e(r.first+m,a.first+i);return(i,m)=>{let h=r.index[i]+a.index[m]*r.n,v=r.weight[i],M=a.weight[m],b=u[h]*(1-v)+u[h+1]*v,w=u[h+r.n]*(1-v)+u[h+r.n+1]*v;return b*(1-M)+w*M}}var wt={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function de(t,e){let s=t-wt.x,o=e-wt.z,[l,n]=wt.turn,f=-(s*.866+o*.5)/Math.max(Math.hypot(s,o),.01);if(f<=0)return 0;let x=Math.hypot(Math.max(Math.abs(s*l-o*n)-wt.half[0],0),Math.max(Math.abs(s*n+o*l)-wt.half[1],0));return Q(0,.5,f)*(1-Q(6,14,x))}function Ue({N:t,cw:e,ch:s,h:o},l,n,f){let x=(e+s)*.25,d=Math.max(e,s);for(let c=0,p=0;c<t;c++)for(let r=0;r<t;r++,p++){let a=f[p]-n[p],u=Math.abs(a),i=a-Math.sign(a)*Math.min(x,u*.5);if(u<2*d&&r>0&&r<t-1&&c>0&&c<t-1){let m=(o[p+1]-o[p-1])/(2*e),h=(o[p+t]-o[p-t])/(2*s),v=Math.sqrt(m*m+h*h);if(v>.001){let M=Math.max(-u,Math.min(u,(l-o[p])/v));i+=(M-i)*(1-Q(d,2*d,u))}}f[p]=Math.max(-8,Math.min(8,i))}return f}function Mo(t,e=.02,s={}){let{N:o,x0:l,z0:n,cw:f,ch:x,h:d}=t,c=Math.hypot(f,x),p=T=>{let y=new Float32Array(o*o);for(let q=0;q<o*o;q++)y[q]=T(q)?1e9:0;for(let q=0;q<o;q++)for(let H=0;H<o;H++){let S=q*o+H;if(!y[S])continue;let N=y[S];H>0&&(N=Math.min(N,y[S-1]+f)),q>0&&(N=Math.min(N,y[S-o]+x),H>0&&(N=Math.min(N,y[S-o-1]+c)),H<o-1&&(N=Math.min(N,y[S-o+1]+c))),y[S]=N}for(let q=o-1;q>=0;q--)for(let H=o-1;H>=0;H--){let S=q*o+H;if(!y[S])continue;let N=y[S];H<o-1&&(N=Math.min(N,y[S+1]+f)),q<o-1&&(N=Math.min(N,y[S+o]+x),H<o-1&&(N=Math.min(N,y[S+o+1]+c)),H>0&&(N=Math.min(N,y[S+o-1]+c))),y[S]=N}return y},r=p(T=>d[T]>e),a=p(T=>!(d[T]>e)),u=Ue(t,e,r,a),i=new Uint8Array(o*o*4);Pe(i,t);let m=Rt(t,.075,.15,1.3,2.1),h=Rt(t,.17,.3,5,9),v=Tt.has("band")?Rt(t,.3,.3):null,M=Math.max(1,Math.round(1.12/f)),b=Math.max(1,Math.round(.65/x)),w=o+M,g=new Float32Array(w*(o+b)).fill(9),k=(T,y)=>{let q=y*w+T;return g[q]<9?g[q]:g[q]=ue(l+T*f,n+y*x)},_=(T,y)=>Math.max(-.17,Math.min(.12,.95*(k(T,y)-k(T+M,y+b))+.18*k(T,y)));for(let T=0;T<o;T++)for(let y=0;y<o;y++){let q=T*o+y,H=l+y*f,S=n+T*x,N=Math.max(y-1,0),K=Math.min(y+1,o-1),it=Math.max(T-1,0),$=Math.min(T+1,o-1),Y=(d[T*o+K]-d[T*o+N])/((K-N)*f),X=(d[$*o+y]-d[it*o+y])/(($-it)*x),tt=Math.sqrt(Y*Y+1+X*X),U=(-Y*.84+.242-X*.485)/tt,R=Math.min(Math.max(1+.85*(U/.242-1),.75),1.3);R=1+(R-1)*(1-de(H,S));let L=.62*(m(y,T)-.5)+.38*(h(y,T)-.5);if(L=Math.tanh(4*L)*.5,R*=1+.3*L,r[q]&&(R*=(1.08-.23*Q(2.5,9,r[q]))*(1+_(y,T)*(1-de(H,S)))),v){let yt=Math.hypot(15.3,5.4),Pt=((H-11.5)*15.3+(S- -7.7)*5.4)/(yt*yt),Te=-5.4/yt,Ne=15.3/yt,$t=(H-11.5)*Te+(S- -7.7)*Ne+2.5*(v(y,T)-.5),He=Q(-1,1.5,$t)*(1-Q(4,14,$t))*Q(-.1,.1,Pt)*(1-Q(.92,1.12,Pt));R*=1-.52*He}let Z=Math.min(1,Math.max(0,.5+(R-1)/.84));i[q*4+1]=Math.round(Math.min(r[q]/6,1)*255),i[q*4+2]=Math.round(Z*255),i[q*4+3]=Math.round((.5+u[q]/16)*255)}let z=new kt(i,o,o,Vt,jt);z.magFilter=xt,z.minFilter=xt,z.generateMipmaps=!1,z.wrapS=z.wrapT=It,z.flipY=!1,z.needsUpdate=!0;let A=new ht(l-.5*f,n-.5*x,o*f,o*x),F=pe([Dt,Lt,Wt]);return{tex:z,wear:F,uniforms:{uTurf:{value:null},uBedTile:ee.bed,uTread:{value:F.texture},uTreadFrame:{value:F.frame},uTreeFoot:{value:new Mt(s.trunk?.[0]??-1e3,s.trunk?.[2]??-1e3)},uStoneFrame:{value:new ht},uStoneHalf:{value:new Mt},uHomeFrame:{value:new ht},uHomeHalf:{value:new Mt},uGround:{value:z},uGroundBox:{value:A}}}}function Bt(t){let e=[];for(let s=0;s+1<t.length;s++){let o=t[Math.max(s-1,0)],l=t[s],n=t[s+1],f=t[Math.min(s+2,t.length-1)],x=Math.max(1,Math.ceil(Math.hypot(n[0]-l[0],n[1]-l[1])/.8));for(let d=0;d<x;d++){let c=d/x,p=c*c,r=p*c;e.push([0,1].map(a=>.5*(2*l[a]+(-o[a]+n[a])*c+(2*o[a]-5*l[a]+4*n[a]-f[a])*p+(-o[a]+3*l[a]-3*n[a]+f[a])*r)))}}return e.push(t[t.length-1]),e}var Dt=Bt(xe),Lt=Bt(we),Wt=Bt(ve),ko=he,qo=qt+`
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
float gpNoise(vec2 p);



float turfMass(vec2 p,float soft){
  vec2 at=(p-uGroundBox.xy)/uGroundBox.zw, sun=vec2(.866,.500)*2.4/uGroundBox.zw, q=vec2(.80*p.x+.60*p.y,.80*p.y-.60*p.x);
  float here=texture2D(uTurf,at).b, v=.465+1.0*(here-texture2D(uTurf,at+sun).b)+.62*(here-.5)+.15*(gpNoise(q*vec2(1.1,2.3))-.5)+.09*(gpNoise(q*vec2(4.1,8.3)+3.)-.5);
  return smoothstep(.5-soft,.5+soft,v);
}

float massDab(vec2 p,float lean,float soft){
  vec2 i=floor(p),f=fract(p)-.5; vec3 h=fract(sin(vec3(dot(i,vec2(12.71,31.17)),dot(i,vec2(26.95,18.33)),dot(i,vec2(41.92,37.19))))*43758.55);
  float a=lean+(h.x-.5)*1.1,ca=cos(a),sa=sin(a); f-=(h.yz-.5)*.30; f=vec2(ca*f.x-sa*f.y,sa*f.x+ca*f.y);
  float t=clamp((f.y+.42)/.84,0.,1.),bend=(h.y-.5)*.40*t*t; return (1.-smoothstep(-soft,soft,abs(f.x-bend)-.17*sqrt(max(t,.0))*(1.-t*t)*(.8+.5*h.z)))*smoothstep(0.,.25,t)*(h.x*2.-1.);
}
vec3 turfMasses(vec3 c,vec2 p,float worn,float w){
  float k=(1.-smoothstep(.55,.90,worn))*(1.-smoothstep(.55,1.9,w))*(1.-smoothstep(58.,86.,distance(cameraPosition.xz,p))); if(k<.01)return c;
  float m=turfMass(p,.045+.16*min(w,1.)), lie=6.2831853*texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).a;

  float fine=1.-smoothstep(.020,.075,w), dabs=fine>.0?fine*(.70*massDab(vec2(.92*p.x-.39*p.y,.39*p.x+.92*p.y)/.21,lie,.03+w/.21)+.40*massDab(vec2(.62*p.x+.78*p.y,.62*p.y-.78*p.x)/.13+7.3,lie,.03+w/.13)):0.;
  return c*mix(vec3(1.),mix(vec3(.40,.66,.94),vec3(.80,1.02,1.16),m)*(1.+dabs*mix(vec3(.38,.32,.22),vec3(.18,.15,.07),m)),k);
}
#ifndef TURF_THIN
#define TURF_THIN 0.
#endif
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  c=turfMasses(c,p,worn,pixel);
  vec2 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).rg;
  float under=smoothstep(-.45,.25,lawn.g)*smoothstep(.045,.20,lawn.r)*(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)))*(1.-.72*smoothstep(.06,.34,worn));
  return c*mix(vec3(1.),vec3(.60,.72,.74)+TURF_THIN*vec3(.12,.10,.09),under);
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
`;var{abs:mt,min:B,max:rt,sqrt:ge}=Math,Ie={x:2.229,z:1.014,w:1.4,d:.62},St=Ie;function W(t,e,s,o){let l=rt(mt(t)-s,0),n=rt(mt(e)-o,0);return ge(l*l+n*n)}function je(t,e){let{x:[s,o],z:[l,n]}=oe,f=W(t-(s+o)*.5,e-(l+n)*.5,(o-s)*.5,(n-l)*.5),x=W(t-St.x,e-St.z,St.w*.5+.045,St.d*.5+.048),d=W(t-1.466,e+8.19,.94,.54),c=.048+W(t-1.466,e+8.708,1.036,.298),p=B(mt(t+1.921),mt(t-5.838)),r=.074+W(p,e-.927,.524,.208);return B(f,x,d,c,r)}function Gt(t,e,s,o){if(!o||t<-9||t>-2||s<-11||s>-5)return 0;let l=o[0]*t+o[8]*s+o[12]-1.466,n=o[2]*t+o[10]*s+o[14]+8.38,f=B(1,W(l,n,1.04,.485)/.53);return B(0,.026-(e+o[13]))*(1-f*f*(3-2*f))}function No(t,e,s,o,l,n,f,x){if(e>=.6)return Gt(t,e,s,o);let d=l(t,s);if(d>=.25)return 0;let c=d-e,p=B(1,(.25-d)/.1),r=p*p*(3-2*p);if(n){let a=1-.54*r;for(let u=f;u<f+2;u++){let i=n.getX(u),m=n.getZ(u),h=n.getY(u);(i*x.x)**2+(m*x.z)**2>.11**2||n.setXYZ(u,i*a,h+B(0,-.016/x.y-h)*r,m*a)}}return(c-rt(.012,B(.023,c)))*r}function Ve(t,e,s,o){let l=1/0;if(s&&t>-16&&t<14&&e>-19&&e<14&&(l=je(s[0]*t+s[8]*e+s[12],s[2]*t+s[10]*e+s[14])),e>6&&e<22&&t>4&&t<17&&(l=B(l,.96*rt(0,ie(t,e)))),e<-10&&t<0&&t>-17){let n=t+7.86,f=e+19.78;l=B(l,W(.849*n+.529*f,.529*n-.849*f,.622,2.778))}if(t>18&&t<35&&e>-10&&e<6){let n=t-26.71,f=e+2.185,x=mt(.788*n+.6157*f),d=mt(.6157*n-.788*f);l=B(l,W(x-.882,d-.338,.112,.111),.249+W(x,d,.954,.37))}if(t>2&&t<21&&e>-15&&e<0&&(l=B(l,W(t-8.956,e+8.255,.109,.105),W(t-14.102,e+7.162,.109,.105))),o&&t>34){let n=t-o.x,f=e-o.z;l=B(l,W(n,f,.27,.75),W(n-o.rug.f,f-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),W(n-o.creel.f,f-o.creel.r,.34,.34))}return l}function Ke(t,e){return .5+.31*Math.sin(2.32*t+2.83*e+.41*Math.sin(1.1*e-.3*t))+.19*Math.sin(4.17*t-5.16*e)}function Ho(t,e,s,o,l){let n=t.attributes.position,f=t.attributes._height??t.attributes._height4,x=o?.tex?.image,d=o?.uniforms.uGroundBox.value,c=x?.data,p=x?.width,r=x?.height,a=e.x,u=e.z;return(i,m,h,v,M,b=0)=>{let w=Ve(i,h,s,l),g=1/0;if(c&&m<.6){let q=(i-d.x)*p/d.z-1,H=(h-d.y)*r/d.w-1,S=Math.floor(q),N=Math.floor(H),K=q-S,it=H-N;if(S>=0&&S<p-1&&N>=0&&N<r-1){let $=4*(S+N*p)+3,Y=$+4*p,X=c[$]+(c[$+4]-c[$])*K,tt=c[Y]+(c[Y+4]-c[Y])*K,U=8-(X+(tt-X)*it)*(16/255);if(U<2.3){if(U<.044)return 0;let R=re(i,h),L=Ke(i,h),Z=.075+.403*R-(.6-.36*R)*L,J=U-Z;if(J<.133)return 0;w=B(w,J*(.85+.15*B(1,J/.75))),g=.22+.205*L+.54*U}else w=B(w,U)}}if(w<.035)return 0;if(w>5.84||(w-.39)*b>.68)return 32767;let k=0,_=0;for(let q=v;q<v+M;q++){let H=n.getX(q)*a,S=n.getZ(q)*u;k=rt(k,H*H+S*S),_=rt(_,f.getX(q))}let z=ge(k),A=.367*_,F=w-.022,T=z+A,y=F<T?F/T:(F-A)/rt(1e-4,z);return g<1/0&&(_>g&&(y=B(y,g/_)),_*B(1,y)<.115)||y<.081?0:B(32767,Math.floor(y*(32767/8)))}}var{sin:ut,cos:dt,PI:Ct,abs:ye,max:gt,sqrt:be}=Math,Ye=2*Ct,Xe=(t,e=.04)=>.5*(t+be(t*t+e));function Me({lobes:t,deep:e,lean:s=0,off:o,big:l}){let n=l?[0,1,2,3].map(f=>{let x=t[0]+f*1.62+.5*ut(t[1]+f*2),d=f?.16+.34*ye(ut(t[2]+f*1.7)):.93,c=be(1-d*d);return[c*dt(x),d,c*ut(x),(f?.84:.93)+.08*ut(t[1]*3+f*2.3)]}):[];return(f,x)=>{let d=dt(x),c=ut(x),p=l?.86:.92,r=gt(0,d)**p,a=1+e[0]*.7*dt(2*f+t[0])+.5*e[1]*dt(3*f+t[1]+c)+(l?e[2]*.5*dt(5*f+t[2]+2*c):0),u=r*dt(f)*a+o[0]*.6*gt(0,c)*(1-gt(0,c)**3),i=Math.sign(c)*ye(c)**p,m=r*ut(f)*a+o[1]*.6*gt(0,c)*(1-gt(0,c)**3);for(let[h,v,M,b]of n){let w=Xe(u*h+i*v+m*M-b)*.8;u-=h*w,i-=v*w,m-=M*w}return[u,i*(1+s*u*.55),m]}}function ke(t,e,s,o,l,n,f=1){let x=(p,r,a)=>l(...t(p,r),a);for(let p=0;p<s;p++)for(let r=0;r<e;r++)x((r+p%2*.5)/e*Ye,-.34+(Ct/2+.34)*(p/s)**f,p);x(0,Ct/2,s);for(let p=0;p+1<s;p++)for(let r=0;r<e;r++){let a=(r+1)%e,u=o+p*e;p%2?n.push(u+r,u+e+r,u+e+a,u+r,u+e+a,u+a):n.push(u+r,u+e+r,u+a,u+a,u+e+r,u+e+a)}let d=o+(s-1)*e,c=o+s*e;for(let p=0;p<e;p++)n.push(d+p,c,d+(p+1)%e)}var qe=`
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
`;var{smoothstep:nt}=bt,Ot=[];for(let[t,e]of[Dt,Lt,Wt].entries()){let s=0;for(let o=1;o<e.length;o++){let[l,n]=e[o-1],f=e[o][0]-l,x=e[o][1]-n,d=Math.hypot(f,x);Ot.push({x:l,z:n,along:s,route:t,len:d,u:f/d,v:x/d}),s+=d}}function ze(t,e){let s=e===1?1:nt(t,1.14,2.4),o=e===0?nt(t,13,16):e===1?nt(t,14,16):nt(t,10,12);return s*(1-o)}function Ze(t,e){let s=2,o,l,n;for(let r of Ot){let a=t-r.x,u=e-r.z;if(Math.abs(a)>2||Math.abs(u)>2)continue;let i=a*r.u+u*r.v,m=u*r.u-a*r.v,h=Math.max(0,Math.min(i,r.len)),v=(i-h)**2+m*m;v>=s||(s=v,o=r,l=h,n=m)}if(!o)return 0;let f=o.route,x=o.along+l,d=Math.abs((n<0?-1:1)*Math.sqrt(s)-st(x,f))/Nt(x,f),c=1-nt(d,.22,1.13),p=nt(d,.75,1.16)*(1-nt(d,1.16,1.86));return ze(x,f)*(-.072*c+p*(.023+.012*Math.sin(x*4.3)))}function Je(t,e,s,o){t.updateWorldMatrix(!0,!1);let l=t.geometry,n=l.attributes.position,f=l.index.array,x=t.matrixWorld,d=new at(0,1,0).transformDirection(x),c=new at().setFromMatrixScale(x);if(d.y<.999)throw Error("Expected upright island");let p=new Float32Array(n.count*3),r=new Uint8Array(n.count),a=new at,u=new Map;for(let i=0;i<n.count;i++){if(a.fromBufferAttribute(n,i).applyMatrix4(x),a.y<.09&&a.y>-.04){let m=se(s,a.x,a.y,a.z,o);m!==a.y&&(n.setY(i,n.getY(i)+(m-a.y)/c.y),a.y=m)}if(a.x>-12&&a.x<28&&a.z>-19&&a.z<16&&a.y>.14){let m=Ze(a.x,a.z)+Gt(a.x,a.y,a.z,e);m!==0&&(n.setY(i,n.getY(i)+m/c.y),a.y+=m,r[i]=1)}s&&a.y<.17&&a.y>-.058&&(a.z>13&&a.z<18&&a.x>8&&a.x<14||a.z<-16&&a.z>-21&&a.x>-11&&a.x<-6)&&(r[i]=1),a.toArray(p,i*3)}n.needsUpdate=!0;for(let i=0;i<f.length;i+=3){if(!(r[f[i]]||r[f[i+1]]||r[f[i+2]]))continue;let m=3*f[i],h=3*f[i+1],v=3*f[i+2],M=p[m],b=p[m+2],w=p[h]-M,g=p[h+2]-b,k=p[v]-M,_=p[v+2]-b,z=w*_-g*k;if(Math.abs(z)<1e-7)continue;let A={i:m,j:h,l:v,x:M,z:b,u:w,v:g,a:k,b:_,det:z};for(let F=Math.floor(M+Math.min(0,w,k));F<=M+Math.max(0,w,k);F++)for(let T=Math.floor(b+Math.min(0,g,_));T<=b+Math.max(0,g,_);T++){let y=128*F+T;u.has(y)||u.set(y,[]),u.get(y).push(A)}}return(i,m)=>{for(let h of u.get(Math.floor(i)*128+Math.floor(m))||[]){let v=i-h.x,M=m-h.z,b=(v*h.b-M*h.a)/h.det,w=(M*h.u-v*h.v)/h.det;if(b>=-1e-5&&w>=-1e-5&&b+w<=1.00001){let g=p[h.i+1],k=p[h.j+1]-g,_=p[h.l+1]-g;return{y:g+b*k+w*_,sx:(k*h.b-_*h.v)/h.det,sz:(_*h.u-k*h.a)/h.det}}}}}function _e([t,e,s],o){let l=Math.atan2(s,t),n=1+.075*Math.cos(3*l+o)+.035*Math.cos(5*l+2.3*o);return[t*n,e>0?e**.34*(1+.1*Math.sin(2.1*t+o)*Math.cos(1.7*s-o)):e,s*n]}function Qe(t,e=.022){let s=0;for(let o of[.12,.35,.7])for(let l=0;l<16;l++)s=Math.max(s,t(l/16*2*Math.PI,o)+.007);return Math.min(e,s)}function Wo(t,e,s,o){let l=Je(t,e,s,o),n=1366,f=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,x=[],d=[],c=[],p=[],r=[],a=new Xt,u=0;function i(b,w,g,k,_,z,A,F=!1,T=!1){let y=l(b,w);if(!y||Math.abs(y.sx)+Math.abs(y.sz)>.65)return;a.set(A);let q=Math.cos(_),H=Math.sin(_);for(let R=0,L=1+5*(g>.12?9:6);R<L;R++)f();if(T)return;let S=Math.imul(Math.round(b*991),73856093)^Math.imul(Math.round(w*991),19349663)|1,N=()=>(S=Math.imul(S,1664525)+1013904223>>>0)/4294967296,K=g>.12,it=K?22:g>=.03?14:7,$=K?6:g>=.03?4:2,Y=x.length/3,X=++u*.618034%1,tt=Me({lobes:[N()*6.28,N()*6.28,N()*6.28],deep:[.05+.09*N(),.03+.05*N(),.04*N()],lean:(N()-.5)*.5,off:[(N()-.5)*.3,(N()-.5)*.3],big:K}),U=6.28*X;F&&(y.y+=Qe((R,L)=>{let[Z,J,et]=_e(tt(R,L),U),ot=q*g*Z-H*k*et,ct=H*g*Z+q*k*et,ft=l(b+ot,w+ct);return ft?ft.y-(y.y+y.sx*ot+y.sz*ct+z*J):-1})),ke(F?(R,L)=>_e(tt(R,L),U):tt,it,$,Y,(R,L,Z,J)=>{let et=q*g*R-H*k*Z,ot=H*g*R+q*k*Z,ct=y.y+y.sx*et+y.sz*ot,ft=J===0?l(b+et,w+ot):null;x.push(b+et,ft?Math.min(ft.y,ct)-.012-.05*g:ct+z*L,w+ot),d.push(a.r,a.g,a.b),p.push(F?-g:g),r.push(X,F?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(J/$)**.62)):L)},c,F?.62:1)}let m=[13351324,14272682,13812907,12629151,14864297,13283468];for(let b of Ot){let w=f()*b.len,g=b.along+w,k=b.route;if(ze(g,k)<.78||f()<.25)continue;let _=f()<.5?-1:1,z=.62+f()*.51,A=st(g,k)+_*Nt(g,k)*z,F=b.x+b.u*w-b.v*A,T=b.z+b.v*w+b.u*A,y=Math.atan2(b.v,b.u),q=f()<.39?.082+f()*.046:.04+f()*.034;i(F,T,q*1.12,q*(.8+.26*f()),y+f()*2-1,.009+.055*q,m[Math.floor(f()*5)],!0,q>.12&&z>1)}let h=new Jt;h.setAttribute("position",new vt(x,3)),h.setAttribute("color",new vt(d,3)),h.setAttribute("girth",new vt(p,1)),h.setAttribute("worn",new vt(r,2)),h.setIndex(c),h.computeVertexNormals();let v=new Qt(h,new Zt({vertexColors:!0,side:Ut}));v.name="path_shale";let M=v.material;return M.customProgramCacheKey=()=>"worn-path-pale",M.onBeforeCompile=b=>{b.uniforms.uGardenBrush=te(),b.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),b.fragmentShader=qt+`varying vec3 vWorn,vWornAt,vWornN;
`+qe+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},v}export{_t as a,eo as b,oo as c,re as d,so as e,lt as f,Ee as g,Re as h,ro as i,no as j,co as k,Tt as l,st as m,Nt as n,me as o,mo as p,bo as q,Mo as r,Dt as s,Lt as t,Wt as u,ko as v,qo as w,qe as x,Ie as y,Gt as z,No as A,Ve as B,Ke as C,Ho as D,Ze as E,Wo as F};
