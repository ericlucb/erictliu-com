import{b as Nt,f as zt}from"./chunk-GO7AXKKM.js";import{a as Tt}from"./chunk-ORRF3XD4.js";import{B as yt,F as qt,H as kt,Ya as ct,fa as _t,ga as it,ka as Z,t as Mt,y as ot}from"./chunk-HVZF5DDO.js";var Vt=t=>Math.min(1,Math.max(0,t));function L(t){let e=Vt(t);return e*e*(3-2*e)}function ye(t,e,a,o,f=.02){let r=a-f;if(!t||r<-.05||r>.055)return a;let h=(e-t.x0)/t.cw-.5,d=(o-t.z0)/t.ch-.5,x=Math.floor(h),s=Math.floor(d),m=t.N;if(x<2||x>=m-3||s<2||s>=m-3)return a;let n=h-x,i=d-s,l=0;for(let p=0,u=x-2+m*(s-2);p<6;p++,u+=m){let v=p===0?1-i:p===1?4-3*i:p===2?6-2*i:p===3?4+2*i:p===4?1+3*i:i,N=t.h;l+=v*((1-n)*N[u]+(4-3*n)*N[u+1]+(6-2*n)*N[u+2]+(4+2*n)*N[u+3]+(1+3*n)*N[u+4]+n*N[u+5])}let c=l/256-a;return a+Math.max(-.011,Math.min(.011,c))*L((.054-r)/.035)*L((r+.05)/.031)*L((.036-Math.abs(c))/.02)}function Et(t,e){let a=Math.sqrt(Math.min((t-10.75)**2+(e-15.08)**2,(t+8.9)**2+(e+18.1)**2)),o=.57*Math.sin(.63*t+.42*e)+.43*Math.sin(1.37*e-.89*t+1.6);return 1-L((a-1.16)/1.81)*(1-.68*L((o-.22)/.69))}function Dt(t,e){let a=L((e-13.55)/1.67),o=10.6-.29*L((e-11.45)/2.75)+.06*a;return Math.abs(t-o)-(.27+.13*a)}function Ft(t,e){return Math.max(11.85-e,e-15.66,Dt(t,e))}function Wt(t,e){let a=t<10.45?1.7:4.4,o=L((e-12.2)/.9);return Dt(t,e)+o*(.085*Math.sin(2.7*e+a)+.045*Math.sin(6.1*e+2.3*a))-.4*L((e-14.05)/1.05)}function St(t,e){return L((e-11.65)/1.3)*L((15.7-e)/.45)*(1-L(Wt(t,e)/.31))}function qe(t){return .02+.0027*Math.sin(.89*t)+.00125*Math.sin(1.53*t+.52)+55e-5*Math.sin(.49*t+2.2)}var J={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},Xt=`
const vec2 pierCentre=vec2(${J.centre}), pierAxis=vec2(${J.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${J.end[0]}*pair,abs(q.y)-mix(${J.middle},${J.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${J.mooring}))*.76);
}
`,Yt=Xt+`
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
`,Ht=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,ke=`${Ht}float turfRim(vec2 q,float y,float some){
  float h=y-.02; if(h>.115)return 1.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 1.;
  float inset=mix(d,max(h*24.,0.),.36), lip=smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5);
  return smoothstep(.46,.60,lip+.10*(some-.5));
}
`,_e=`
${Yt}
uniform float uSea, uBankTime;
${Ht}
float shoreHash(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }


vec3 laidSand(vec2 q,float way,float in_,float px){
  vec2 pull=vec2(way*.62+.55*gpNoise(q*.8),in_*4.6+.60*gpNoise(q*1.3+3.)); float w=clamp(3.2*px,.004,.30), hair=gpNoise(vec2(way*6.1,in_*61.)+pull)-.5, fine=1.-smoothstep(.002,.009,px);
  float a=.72*gpNoise(pull)+.28*gpNoise(vec2(way*3.3,in_*13.)+5.)+.05*hair*fine, b=.66*gpNoise(pull*vec2(1.6,2.2)+9.)+.34*gpNoise(vec2(way*5.7,in_*19.)+31.)+.10*hair*fine, r=gpNoise(pull*vec2(.8,1.3)+23.)+.06*hair*fine;
  vec3 c=mix(vec3(.655,.446,.232),vec3(.728,.512,.262),smoothstep(.5-w,.5+w,a)); c=mix(c,vec3(.700,.462,.292),.62*smoothstep(.57-w,.57+w,r)); c=mix(c,vec3(.812,.610,.352),.72*smoothstep(.61-w,.61+w,b));

  float bend=1.-smoothstep(.0016,.0042,px); if(bend>.01) for(int k=0;k<3;k++){ float f=float(k),lane=in_*mix(13.,29.,f*.5)+.8*gpNoise(q*1.7+f*9.)+f*.37,row=floor(lane),at=way*mix(1.9,3.7,f*.5)+shoreHash(vec2(row,f))*17.+.3*gpNoise(q*5.+f),cell=floor(at),has=shoreHash(vec2(cell+f*7.,row)); if(has<.46)continue;
    float u=abs(fract(at)-.5)*2./(.45+.5*fract(has*7.)),body=.23*max(0.,1.-u*u)*(.6+.8*gpNoise(vec2(at*9.,row))),off=abs(fract(lane)-.5+.24*(gpNoise(vec2(at*2.3,row+f))-.5)),k_=.9*px*mix(13.,29.,f*.5)+.012; float on_=smoothstep(-k_,k_,body-off)*step(.004,body);
    vec3 pull_=has<.64?c*vec3(.86,.83,.82):has<.82?c*vec3(1.02,.93,.93):c*vec3(1.12,1.13,1.10); c=mix(c,pull_,.85*bend*on_); }
  return c*(1.+.09*hair*fine);
}

vec4 beachStones(vec2 q,float px){
  vec4 o=vec4(0.); float few=smoothstep(.47,.62,gpNoise(q*.83+41.)); if(px>.009||few<.02)return o; vec2 g=q/.115,c0=floor(g); float k=max(.0005,.6*px);
  for(int j=0;j<=1;j++)for(int i=0;i<=1;i++){ vec2 c=c0+vec2(float(i),float(j))-step(fract(g),vec2(.5)), h=vec2(shoreHash(c+3.1),shoreHash(c+17.7)); float has=shoreHash(c+29.3); if(has>.26*few)continue;
    float turn=6.283*shoreHash(c+57.1),size=mix(.006,.021,h.x*h.y+.25*h.x),co=cos(turn),si=sin(turn); vec2 d=q-(c+.5+.5*(h-.5))*.115; vec2 e=vec2(co*d.x+si*d.y,co*d.y-si*d.x)*vec2(.78,1.15);
    vec2 s=d+vec2(.866,.5)*size*.55; vec2 f=vec2(co*s.x+si*s.y,co*s.y-si*s.x)*vec2(.78,1.15); float round_=size*(1.+.13*sin(2.*atan(e.y,e.x)+turn)+.07*sin(3.*atan(e.y,e.x)+5.*turn));
    float body=1.-smoothstep(round_-k,round_+k,length(e)),cast_=1.-smoothstep(size-k,size+k,length(f)),lit=smoothstep(-k,k,dot(d,vec2(.866,.5))+size*.50+.10*size*sin(turn+9.*d.x/size));
    vec3 tone=mix(vec3(.700,.660,.610),vec3(.800,.700,.590),h.y)*mix(vec3(.76,.73,.80),vec3(1.08),lit); float shell=step(.62,fract(has*91.7))*step(.0085,size); if(shell>.5){ float rib=abs(fract(atan(e.y,e.x+size*.8)*5.)-.5); tone=mix(vec3(.930,.850,.740),vec3(.890,.700,.610),h.y)*mix(vec3(.86,.83,.88),vec3(1.05),lit)*(1.-.22*smoothstep(.16,.30,rib)*(1.-smoothstep(.0008,.0022,px))); } if(cast_*(1.-body)>o.a)o=vec4(vec3(.330,.215,.150),cast_*.62*(1.-body)); o=mix(o,vec4(tone,1.),body); }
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
    if(stand>.0&&sward<.99&&bare>.06){

      float crumb=.5*gpNoise(q*9.)+.5*gpNoise(q*23.+3.), high=kept*smoothstep(.36,.68,gpNoise(q*.95+13.))*(1.-smoothstep(.05,.22,dot(footTraffic(q),vec2(.5)))), face=high*smoothstep(-.012-2.*px,.012+2.*px,bare-mix(.46,.27,high)+.22*(crumb-.5));
      float hang=gpNoise(vec2(round_*13.+2.4*gpNoise(q*3.1),bare*5.)), root=(1.-smoothstep(.012,.050+1.2*px,abs(hang-.5)))*smoothstep(.15,.24,bare)*step(.42,gpNoise(q*1.7+21.));
      vec3 earth=mix(vec3(.200,.142,.078),vec3(.330,.232,.128),smoothstep(.49-3.*px,.51+3.*px,crumb))*(1.-.40*smoothstep(.40-lw,.40+lw,bare));
      beach=mix(beach,earth,stand*.90*face); beach=mix(beach,mix(vec3(.330,.225,.130),vec3(.120,.075,.045),step(.55,gpNoise(q*5.+2.))),stand*.62*root*high); }

    beach=mix(beach,mix(vec3(.105,.120,.040),vec3(.205,.165,.075),smoothstep(.45,.36,bare)),stand*.92*smoothstep(.390-lw,.390+lw,bare)*(1.-sward));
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

    float some_=smoothstep(.50,.58,gpNoise(vec2(round_*.55,7.)))*(1.-smoothstep(.004,.010,px))*step(.05,inset)*step(inset,.36); if(some_>0.) for(int k=0;k<2;k++){ float f=float(k),at_=round_*(2.3+1.3*f)+.5*gpNoise(q*3.+f)+f*.4,has_=shoreHash(vec2(floor(at_),3.+f)),u_=abs(fract(at_)-.5)*2.; if(has_<.40)continue;
      float hw=.0052*max(0.,1.-u_*u_*1.6)*(.45+1.1*gpNoise(vec2(round_*29.,f))),off_=abs(inset-.17-.07*has_-.075*(gpNoise(vec2(round_*5.5,has_*9.))-.5)-.022*(gpNoise(vec2(round_*21.,has_*5.))-.5)),weed=some_*step(.0004,hw)*(1.-smoothstep(hw-.5*px,hw+.9*px,off_)); shore=mix(shore,mix(vec3(.150,.135,.055),vec3(.290,.225,.090),step(.5,gpNoise(vec2(round_*17.,has_)))),.88*weed*stand); }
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
`;var Zt=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],Jt=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),ft=new Set(Zt.filter(t=>!Jt.has(t))),Rt=[...ft].map(t=>{let e="LOOK_"+t.toUpperCase();return`#ifndef ${e}
#define ${e}
#endif
`}).join("");var F=.05,H=800,O=720,A=-12,C=-20,{smoothstep:P}=_t,te=.34;function ht(t,e){return(e===2?.1:.16)*Math.sin(.38*t+e*2.1)+.05*Math.sin(t*1.05+.7)}function ee(t,e){return e===1?.34+.07*Math.sin(t*.5+1):e===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var U=1.75,xt=t=>(t-A)/F-.5,dt=t=>(t-C)/F-.5;function oe(t,e,a,o,f){let{a:r,b:h,u:d,v:x,len:s,s0:m}=t,n=r+s*d,i=h+s*x,l=Math.max(0,Math.floor(xt(Math.min(r,n)-U))),c=Math.min(H-1,Math.ceil(xt(Math.max(r,n)+U))),p=Math.max(0,Math.floor(dt(Math.min(h,i)-U))),u=Math.min(O-1,Math.ceil(dt(Math.max(h,i)+U)));for(let v=p;v<=u;v++){let N=C+(v+.5)*F-h;for(let E=l,g=v*H+l;E<=c;E++,g++){let M=A+(E+.5)*F-r,q=Math.max(0,Math.min(s,M*d+N*x)),y=M-q*d,k=N-q*x,R=y*y+k*k;R>=e[g]||(e[g]===U*U&&f.push(g),e[g]=R,a[g]=N*d-M*x<0?-1:1,o[g]=m+q)}}}function Bt(t,e,a,o,f){let r=Math.max(a,Math.min(o,t[e]));t[e]=Math.round(t[e]+(r-t[e])*f)}function ae(t,e,a,o,f,r,h){let d=a-ht(o,f),x=o*10,s=Math.min(h[0].length-1,Math.floor(x)),m=Math.min(h[0].length-1,s+1),n=h[d<0?0:1],i=n[s]+(n[m]-n[s])*(x-s)-Math.abs(d)+.038+.045*Math.sin(2.3*o+(d<0?1.7:4.1)+f)+.03*Math.sin(3.9*o+(d<0?0:2.6)),l=P(o,0,.5)*(1-P(o,r-2.4,r-.8))*(1-P(Math.abs(a),1.35,1.7));if(l<=0)return;let c=P(i,-.18,.33),p=P(i,.12,.5),u=255*.66*c,v=255*.84*Math.sqrt(c);Bt(t,2*e,u*(1-.22*p),u+255*.34*p,l),Bt(t,2*e+1,v*(1-.1*p),v+255*(.16*p+.24*P(i,-.6,-.1)*(1-c)),l)}function se(t,e,a,o){let f=Math.ceil(a*10)+1,r=[new Float32Array(f),new Float32Array(f)],h=24,d=1.2/h;for(let x=0,s=0;x<f;x++){let m=Math.min(a-1e-4,x*.1);for(;s<e.length-1&&m>=e[s].s0+e[s].len;)s++;let n=e[s],i=m-n.s0,l=ht(m,o);for(let c=0;c<2;c++)for(let p=0;p<h;p++){let u=l+(c?1:-1)*(p+.5)*d,v=2*(Math.round(dt(n.b+i*n.v+u*n.u))*H+Math.round(xt(n.a+i*n.u-u*n.v)));.69*t[v]+.31*t[v+1]>255*te&&(r[c][x]+=d)}}return r.map(x=>x.map((s,m)=>{let n=0,i=0;for(let l=-24;l<=24;l++){let c=Math.exp(-l*l/160);n+=c*x[Math.max(0,Math.min(f-1,m+l))],i+=c}return n/i}))}function re(t,e){let a=new Float32Array(H*O).fill(U*U),o=new Float32Array(H*O),f=new Float32Array(H*O);for(let r of[0,2]){let h=0,d=e[r],x=[],s=d.slice(1).map(([n,i],l)=>{let[c,p]=d[l],u=Math.hypot(n-c,i-p),v=h;return h+=u,{a:c,b:p,u:(n-c)/u,v:(i-p)/u,len:u,s0:v}}),m=se(t,s,h,r);for(let n of s)oe(n,a,o,f,x);for(let n of x){let i=Math.sqrt(a[n]);a[n]=U*U,(i<1.1||t[2*n+1])&&ae(t,n,o[n]*i,f[n],r,h,m)}}}function Gt(t){let e=367,a=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(H*O*2);function f(s,m,n,i,l){let c=(s-A)/F-.5,p=(m-C)/F-.5;for(let u=Math.max(0,Math.ceil(p-11));u<=Math.min(O-1,p+11);u++)for(let v=Math.max(0,Math.ceil(c-11));v<=Math.min(H-1,c+11);v++){let N=(v-c)*F,E=(u-p)*F,g=N*n+E*i,M=E*n-N*i,q=1-g*g*20-M*M*64,y=1-g*g*3.45-M*M*5.4,k=2*(u*H+v);q>0&&(o[k]+=l*q*q),y>0&&(o[k+1]+=l*y*y)}}for(let[s,m]of t.entries()){let n=0,i=m.slice(1).map(([p,u],v)=>{let[N,E]=m[v],g=p-N,M=u-E,q=Math.hypot(g,M);return n+=q,{x:N,z:E,u:g/q,v:M/q,start:n-q,end:n}}),l=[132,48,138][s],c=[4.3,3.1,1.35][s];for(let p=0;p<l;p++){let u=p%9===0,v=(a()+a()+a()-1.5)*.78+(u?(p%2?1:-1)*1.13:0),N=6.283*a(),E=.51+.21*a(),g=p%2?1:-1,M=0,q=n-a()**2*c;for(let y=a()*E;y<q;y+=E+.11*(a()-.5)){for(;y>i[M].end;)M++;let k=i[M],R=y-k.start,B=s===1?0:1-P(y,.15,2.2),_=ee(y,s)+.3*B,b=v+.19*Math.sin(N+y*1.12)+.13*(a()-.5),w=ht(y,s)+_*b+g*(.068+.042*a()),T=k.x+R*k.u-w*k.v,z=k.z+R*k.v+w*k.u;f(T,z,k.u,k.v,(u?.72:1)*(1-P(y,q-.85,q))),g=-g}}}let r=new Uint8Array(o.length);for(let s=0;s<o.length;s+=2)o[s+1]&&(r[s]=Math.round(255*(1-Math.exp(-.154*o[s]))),r[s+1]=Math.round(255*(1-Math.exp(-.027*o[s+1]))));re(r,t);for(let s=Math.floor((11-C)/F);s<O;s++){let m=C+(s+.5)*F;for(let n=Math.floor((9-A)/F);n<(12-A)/F;n++){let i=A+(n+.5)*F,l=St(i,m);if(!l)continue;let c=2*(s*H+n);r[c]=Math.max(r[c],Math.round(255*.73*l)),r[c+1]=Math.max(r[c+1],Math.round(255*.84*Math.sqrt(l)))}}{let s=t[1],m=0,n=0;for(let i=1;i<s.length;i++)m+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);for(let i=1;i<s.length;i++){let[l,c]=s[i-1],p=Math.hypot(s[i][0]-l,s[i][1]-c),u=(s[i][0]-l)/p,v=(s[i][1]-c)/p,N=(g,M,q)=>Math.max(0,Math.floor((Math.min(g,g+q*p)-1-M)/F)),E=(g,M,q,y)=>Math.min(y-1,Math.ceil((Math.max(g,g+q*p)+1-M)/F));for(let g=N(c,C,v);g<=E(c,C,v,O);g++)for(let M=N(l,A,u);M<=E(l,A,u,H);M++){let q=A+(M+.5)*F-l,y=C+(g+.5)*F-c,k=Math.max(0,Math.min(p,q*u+y*v)),R=y*u-q*v,B=q*u+y*v-k,_=n+k,b=Math.hypot(R-ht(_,1),B),w=(1-P(b,.04,.27+.05*Math.sin(_*.9+1)+.03*Math.sin(_*2.7)))*(1-P(_,m-3.4,m-1.4));if(w<=0)continue;let T=2*(g*H+M);r[T]=Math.max(r[T],Math.round(255*.66*w)),r[T+1]=Math.max(r[T+1],Math.round(255*.84*Math.sqrt(w)))}n+=p}}o=null;let h=new ct(r,H,O,kt);h.minFilter=h.magFilter=ot,h.needsUpdate=!0;let d=new Z(A,C,F*H,F*O);function x(s,m,n=0){let i=(s-A)/F-.5,l=(m-C)/F-.5,c=Math.floor(i),p=Math.floor(l);if(c<0||p<0||c>=H-1||p>=O-1)return 0;let u=(p*H+c)*2+n,v=u+2*H;return((r[u]*(1-i+c)+r[u+2]*(i-c))*(1-l+p)+(r[v]*(1-i+c)+r[v+2]*(i-c))*(l-p))/255}return{texture:h,frame:d,sample:x}}var pt=(t,e,a)=>{let o=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(a,1274126177)|0;return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},Q=(t,e,a)=>{let o=Math.floor(t),f=Math.floor(e),r=t-o,h=e-f,d=r*r*(3-2*r),x=h*h*(3-2*h),s=(m,n,i)=>m+(n-m)*i;return s(s(pt(o,f,a),pt(o+1,f,a),d),s(pt(o,f+1,a),pt(o+1,f+1,a),d),x)};function Lt(t,e){let a=.7*Q(.16*t+.077*e,.16*e-.077*t,1)+.22*Q(.61*t-.34*e,.61*e+.34*t,2)+.08*Q(.9*t+1.25*e,.9*e-1.25*t,3);return[Math.min(1,Math.max(0,(a-.5)*1.8+.5)),Q(.31*t-.2*e,.31*e+.2*t,4)]}function De(t,e){let a=Lt(t,e)[0],o=.465+(a-Lt(t+.866*2.4,e+.5*2.4)[0])+.62*(a-.5),f=Math.min(1,Math.max(0,(o-.4)/.2));return f*f*(3-2*f)}var At=(t,e)=>.62*(Q(.23*t+.11*e,.23*e-.11*t,1)-.5)+.38*(Q(.61*t-.34*e,.61*e+.34*t,2)-.5);var Le=ft.has("ground"),Ct=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Pt=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Ut=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function ne(t,{N:e,x0:a,z0:o,cw:f,ch:r}){let d=7.839999999999999;for(let x of[Ct,Ut,Pt])for(let s=1;s<x.length;s++){let[m,n]=x[s-1],[i,l]=x[s],c=i-m,p=l-n,u=c*c+p*p,v=Math.max(0,Math.floor((Math.min(m,i)-2.8-a)/f)),N=Math.min(e-1,Math.ceil((Math.max(m,i)+2.8-a)/f)),E=Math.max(0,Math.floor((Math.min(n,l)-2.8-o)/r)),g=Math.min(e-1,Math.ceil((Math.max(n,l)+2.8-o)/r));for(let M=E;M<=g;M++){let q=o+M*r-n;for(let y=v;y<=N;y++){let k=a+y*f-m,R=Math.max(0,Math.min(1,(k*c+q*p)/u)),B=k-R*c,_=q-R*p,b=B*B+_*_;if(b>=d)continue;let w=(M*e+y)*4;t[w]=Math.max(t[w],Math.round(255*(1-$(1.6,2.8,Math.sqrt(b)))))}}}}var $=(t,e,a)=>{let o=Math.min(Math.max((a-t)/(e-t),0),1);return o*o*(3-2*o)};function ie(t,e){let a=Math.sin(t*127.1+e*311.7)*43758.5453;return a-Math.floor(a)}function vt(t,e,a,o=0,f=0){let{N:r,x0:h,z0:d,cw:x,ch:s}=t;function m(c,p,u,v){let N=new Int32Array(r),E=new Float64Array(r),g=Math.floor(c*u+v);for(let M=0;M<r;M++){let q=(c+M*p)*u+v,y=Math.floor(q),k=q-y;N[M]=y-g,E[M]=k*k*(3-2*k)}return{first:g,index:N,weight:E,n:N[r-1]+2}}let n=m(h,x,e,o),i=m(d,s,a,f),l=new Float64Array(n.n*i.n);for(let c=0;c<i.n;c++)for(let p=0;p<n.n;p++)l[p+c*n.n]=ie(n.first+p,i.first+c);return(c,p)=>{let u=n.index[c]+i.index[p]*n.n,v=n.weight[c],N=i.weight[p],E=l[u]*(1-v)+l[u+1]*v,g=l[u+n.n]*(1-v)+l[u+n.n+1]*v;return E*(1-N)+g*N}}var at={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function Ot(t,e){let a=t-at.x,o=e-at.z,[f,r]=at.turn,h=-(a*.866+o*.5)/Math.max(Math.hypot(a,o),.01);if(h<=0)return 0;let d=Math.hypot(Math.max(Math.abs(a*f-o*r)-at.half[0],0),Math.max(Math.abs(a*r+o*f)-at.half[1],0));return $(0,.5,h)*(1-$(6,14,d))}function ce({N:t,cw:e,ch:a,h:o},f,r,h){let d=(e+a)*.25,x=Math.max(e,a);for(let s=0,m=0;s<t;s++)for(let n=0;n<t;n++,m++){let i=h[m]-r[m],l=Math.abs(i),c=i-Math.sign(i)*Math.min(d,l*.5);if(l<2*x&&n>0&&n<t-1&&s>0&&s<t-1){let p=(o[m+1]-o[m-1])/(2*e),u=(o[m+t]-o[m-t])/(2*a),v=Math.sqrt(p*p+u*u);if(v>.001){let N=Math.max(-l,Math.min(l,(f-o[m])/v));c+=(N-c)*(1-$(x,2*x,l))}}h[m]=Math.max(-8,Math.min(8,c))}return h}function Ae(t,e=.02,a={}){let{N:o,x0:f,z0:r,cw:h,ch:d,h:x}=t,s=Math.hypot(h,d),m=_=>{let b=new Float32Array(o*o);for(let w=0;w<o*o;w++)b[w]=_(w)?1e9:0;for(let w=0;w<o;w++)for(let T=0;T<o;T++){let z=w*o+T;if(!b[z])continue;let D=b[z];T>0&&(D=Math.min(D,b[z-1]+h)),w>0&&(D=Math.min(D,b[z-o]+d),T>0&&(D=Math.min(D,b[z-o-1]+s)),T<o-1&&(D=Math.min(D,b[z-o+1]+s))),b[z]=D}for(let w=o-1;w>=0;w--)for(let T=o-1;T>=0;T--){let z=w*o+T;if(!b[z])continue;let D=b[z];T<o-1&&(D=Math.min(D,b[z+1]+h)),w<o-1&&(D=Math.min(D,b[z+o]+d),T<o-1&&(D=Math.min(D,b[z+o+1]+s)),T>0&&(D=Math.min(D,b[z+o-1]+s))),b[z]=D}return b},n=m(_=>x[_]>e),i=m(_=>!(x[_]>e)),l=ce(t,e,n,i),c=new Uint8Array(o*o*4);ne(c,t);let p=vt(t,.075,.15,1.3,2.1),u=vt(t,.17,.3,5,9),v=ft.has("band")?vt(t,.3,.3):null,N=Math.max(1,Math.round(1.12/h)),E=Math.max(1,Math.round(.65/d)),g=o+N,M=new Float32Array(g*(o+E)).fill(9),q=(_,b)=>{let w=b*g+_;return M[w]<9?M[w]:M[w]=At(f+_*h,r+b*d)},y=(_,b)=>Math.max(-.17,Math.min(.12,.95*(q(_,b)-q(_+N,b+E))+.18*q(_,b)));for(let _=0;_<o;_++)for(let b=0;b<o;b++){let w=_*o+b,T=f+b*h,z=r+_*d,D=Math.max(b-1,0),et=Math.min(b+1,o-1),st=Math.max(_-1,0),j=Math.min(_+1,o-1),K=(x[_*o+et]-x[_*o+D])/((et-D)*h),X=(x[j*o+b]-x[st*o+b])/((j-st)*d),lt=Math.sqrt(K*K+1+X*X),V=(-K*.84+.242-X*.485)/lt,I=Math.min(Math.max(1+.85*(V/.242-1),.75),1.3);I=1+(I-1)*(1-Ot(T,z));let Y=.62*(p(b,_)-.5)+.38*(u(b,_)-.5);if(Y=Math.tanh(4*Y)*.5,I*=1+.3*Y,n[w]&&(I*=(1.08-.23*$(2.5,9,n[w]))*(1+y(b,_)*(1-Ot(T,z)))),v){let nt=Math.hypot(15.3,5.4),bt=((T-11.5)*15.3+(z- -7.7)*5.4)/(nt*nt),$t=-5.4/nt,jt=15.3/nt,wt=(T-11.5)*$t+(z- -7.7)*jt+2.5*(v(b,_)-.5),Kt=$(-1,1.5,wt)*(1-$(4,14,wt))*$(-.1,.1,bt)*(1-$(.92,1.12,bt));I*=1-.52*Kt}let ut=Math.min(1,Math.max(0,.5+(I-1)/.84));c[w*4+1]=Math.round(Math.min(n[w]/6,1)*255),c[w*4+2]=Math.round(ut*255),c[w*4+3]=Math.round((.5+l[w]/16)*255)}let k=new ct(c,o,o,qt,yt);k.magFilter=ot,k.minFilter=ot,k.generateMipmaps=!1,k.wrapS=k.wrapT=Mt,k.flipY=!1,k.needsUpdate=!0;let R=new Z(f-.5*h,r-.5*d,o*h,o*d),B=Gt([fe,he,pe]);return{tex:k,wear:B,uniforms:{uTurf:{value:null},uBedTile:Tt.bed,uTread:{value:B.texture},uTreadFrame:{value:B.frame},uTreeFoot:{value:new it(a.trunk?.[0]??-1e3,a.trunk?.[2]??-1e3)},uStoneFrame:{value:new Z},uStoneHalf:{value:new it},uHomeFrame:{value:new Z},uHomeHalf:{value:new it},uGround:{value:k},uGroundBox:{value:R}}}}function gt(t){let e=[];for(let a=0;a+1<t.length;a++){let o=t[Math.max(a-1,0)],f=t[a],r=t[a+1],h=t[Math.min(a+2,t.length-1)],d=Math.max(1,Math.ceil(Math.hypot(r[0]-f[0],r[1]-f[1])/.8));for(let x=0;x<d;x++){let s=x/d,m=s*s,n=m*s;e.push([0,1].map(i=>.5*(2*f[i]+(-o[i]+r[i])*s+(2*o[i]-5*f[i]+4*r[i]-h[i])*m+(-o[i]+3*f[i]-3*r[i]+h[i])*n)))}}return e.push(t[t.length-1]),e}var fe=gt(Ct),he=gt(Ut),pe=gt(Pt),Oe=Rt,Ce=Nt+`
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
`;var{abs:tt,min:S,max:W,sqrt:It}=Math,me={x:2.229,z:1.014,w:1.4,d:.62},mt=me;function G(t,e,a,o){let f=W(tt(t)-a,0),r=W(tt(e)-o,0);return It(f*f+r*r)}function le(t,e){let{x:[a,o],z:[f,r]}=zt,h=G(t-(a+o)*.5,e-(f+r)*.5,(o-a)*.5,(r-f)*.5),d=G(t-mt.x,e-mt.z,mt.w*.5+.045,mt.d*.5+.048),x=G(t-1.466,e+8.19,.94,.54),s=.048+G(t-1.466,e+8.708,1.036,.298),m=S(tt(t+1.921),tt(t-5.838)),n=.074+G(m,e-.927,.524,.208);return S(h,d,x,s,n)}function ue(t,e,a,o){if(!o||t<-9||t>-2||a<-11||a>-5)return 0;let f=o[0]*t+o[8]*a+o[12]-1.466,r=o[2]*t+o[10]*a+o[14]+8.38,h=S(1,G(f,r,1.04,.485)/.53);return S(0,.026-(e+o[13]))*(1-h*h*(3-2*h))}function $e(t,e,a,o,f,r,h,d){if(e>=.6)return ue(t,e,a,o);let x=f(t,a);if(x>=.25)return 0;let s=x-e,m=S(1,(.25-x)/.1),n=m*m*(3-2*m);if(r){let i=1-.54*n;for(let l=h;l<h+2;l++){let c=r.getX(l),p=r.getZ(l),u=r.getY(l);(c*d.x)**2+(p*d.z)**2>.11**2||r.setXYZ(l,c*i,u+S(0,-.016/d.y-u)*n,p*i)}}return(s-W(.012,S(.023,s)))*n}function xe(t,e,a,o){let f=1/0;if(a&&t>-16&&t<14&&e>-19&&e<14&&(f=le(a[0]*t+a[8]*e+a[12],a[2]*t+a[10]*e+a[14])),e>6&&e<22&&t>4&&t<17&&(f=S(f,.96*W(0,Ft(t,e)))),e<-10&&t<0&&t>-17){let r=t+7.86,h=e+19.78;f=S(f,G(.849*r+.529*h,.529*r-.849*h,.622,2.778))}if(t>18&&t<35&&e>-10&&e<6){let r=t-26.71,h=e+2.185,d=tt(.788*r+.6157*h),x=tt(.6157*r-.788*h);f=S(f,G(d-.882,x-.338,.112,.111),.249+G(d,x,.954,.37))}if(t>2&&t<21&&e>-15&&e<0&&(f=S(f,G(t-8.956,e+8.255,.109,.105),G(t-14.102,e+7.162,.109,.105))),o&&t>34){let r=t-o.x,h=e-o.z;f=S(f,G(r,h,.27,.75),G(r-o.rug.f,h-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),G(r-o.creel.f,h-o.creel.r,.34,.34))}return f}function de(t,e){return .5+.31*Math.sin(2.32*t+2.83*e+.41*Math.sin(1.1*e-.3*t))+.19*Math.sin(4.17*t-5.16*e)}function je(t,e,a,o,f){let r=t.attributes.position,h=t.attributes._height??t.attributes._height4,d=o?.tex?.image,x=o?.uniforms.uGroundBox.value,s=d?.data,m=d?.width,n=d?.height,i=e.x,l=e.z;return(c,p,u,v,N,E=0)=>{let g=xe(c,u,a,f),M=1/0;if(s&&p<.6){let w=(c-x.x)*m/x.z-1,T=(u-x.y)*n/x.w-1,z=Math.floor(w),D=Math.floor(T),et=w-z,st=T-D;if(z>=0&&z<m-1&&D>=0&&D<n-1){let j=4*(z+D*m)+3,K=j+4*m,X=s[j]+(s[j+4]-s[j])*et,lt=s[K]+(s[K+4]-s[K])*et,V=8-(X+(lt-X)*st)*(16/255);if(V<2.3){if(V<.044)return 0;let I=Et(c,u),Y=de(c,u),ut=.075+.403*I-(.6-.36*I)*Y,rt=V-ut;if(rt<.133)return 0;g=S(g,rt*(.85+.15*S(1,rt/.75))),M=.22+.205*Y+.54*V}else g=S(g,V)}}if(g<.035)return 0;if(g>5.84||(g-.39)*E>.68)return 32767;let q=0,y=0;for(let w=v;w<v+N;w++){let T=r.getX(w)*i,z=r.getZ(w)*l;q=W(q,T*T+z*z),y=W(y,h.getX(w))}let k=It(q),R=.367*y,B=g-.022,_=k+R,b=B<_?B/_:(B-R)/W(1e-4,k);return M<1/0&&(y>M&&(b=S(b,M/y)),y*S(1,b)<.115)||b<.081?0:S(32767,Math.floor(b*(32767/8)))}}export{ye as a,Et as b,qe as c,J as d,Xt as e,Yt as f,ke as g,_e as h,ft as i,ht as j,ee as k,Lt as l,De as m,Le as n,Ae as o,fe as p,he as q,pe as r,Oe as s,Ce as t,me as u,ue as v,$e as w,xe as x,de as y,je as z};
