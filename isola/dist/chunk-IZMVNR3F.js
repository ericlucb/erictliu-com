var k=e=>Math.min(1,Math.max(0,e));function s(e){let o=k(e);return o*o*(3-2*o)}function H(e,o,t,a,g=.02){let h=t-g;if(!e||h<-.05||h>.055)return t;let x=(o-e.x0)/e.cw-.5,d=(a-e.z0)/e.ch-.5,f=Math.floor(x),m=Math.floor(d),v=e.N;if(f<2||f>=v-3||m<2||m>=v-3)return t;let n=x-f,r=d-m,u=0;for(let i=0,c=f-2+v*(m-2);i<6;i++,c+=v){let y=i===0?1-r:i===1?4-3*r:i===2?6-2*r:i===3?4+2*r:i===4?1+3*r:r,p=e.h;u+=y*((1-n)*p[c]+(4-3*n)*p[c+1]+(6-2*n)*p[c+2]+(4+2*n)*p[c+3]+(1+3*n)*p[c+4]+n*p[c+5])}let b=u/256-t;return t+Math.max(-.011,Math.min(.011,b))*s((.054-h)/.035)*s((h+.05)/.031)*s((.036-Math.abs(b))/.02)}function M(e,o){let t=Math.sqrt(Math.min((e-10.75)**2+(o-15.08)**2,(e+8.9)**2+(o+18.1)**2)),a=.57*Math.sin(.63*e+.42*o)+.43*Math.sin(1.37*o-.89*e+1.6);return 1-s((t-1.16)/1.81)*(1-.68*s((a-.22)/.69))}function q(e,o){let t=s((o-13.55)/1.67),a=10.6-.29*s((o-11.45)/2.75)+.06*t;return Math.abs(e-a)-(.27+.13*t)}function z(e,o){return Math.max(11.85-o,o-15.66,q(e,o))}function w(e,o){let t=e<10.45?1.7:4.4,a=s((o-12.2)/.9);return q(e,o)+a*(.085*Math.sin(2.7*o+t)+.045*Math.sin(6.1*o+2.3*t))-.4*s((o-14.05)/1.05)}function F(e,o){return s((o-11.65)/1.3)*s((15.7-o)/.45)*(1-s(w(e,o)/.31))}function L(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var l={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},N=`
const vec2 pierCentre=vec2(${l.centre}), pierAxis=vec2(${l.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${l.end[0]}*pair,abs(q.y)-mix(${l.middle},${l.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${l.mooring}))*.76);
}
`,S=N+`

float pierContact(vec2 p,float torn){
  vec2 d=p-pierCentre;
  if(dot(d,d)>10.24)return 0.;
  vec2 q=pierFrame(d),foot=pierFoot(q);
  foot.x*=mix(1.,.64,step(1.26,abs(q.x)));
  float nearPost=1.-smoothstep(.087,.239,min(length(foot),mooringFoot(q)));
  float off=length(max(abs(q)-vec2(2.42,.31),0.)), covered=1.-smoothstep(.024,.46,off);
  float k=.012+2.*torn, cut=1.-smoothstep(-k,k,off-.13-.05*sin(q.x*5.3+1.7*sin(q.x*2.9))-.022*sin(q.x*17.+2.*sin(q.y*13.))); covered=mix(cut*.85,covered,smoothstep(.012,.04,torn));
  vec2 eye=cameraPosition.xz-pierCentre;
  return min(1.,.39*covered+.76*nearPost)*(1.-smoothstep(64.,676.,dot(eye,eye)));
}


vec3 pierStones(vec3 bed,vec2 p,float lit,float e,vec2 sun){
  sun=normalize(sun+1e-5); vec2 way=vec2(.88*sun.x+.47*sun.y,.88*sun.y-.47*sun.x);
  for(int i=0;i<3;i++){
    vec3 s=i==0?vec3(-10.20,-20.55,.170):i==1?vec3(-10.62,-20.28,.085):vec3(-9.86,-21.12,.115);
    vec2 d=p-s.xy; if(dot(d,d)>.36)continue;
    d=vec2(.88*d.x+.47*d.y,(.88*d.y-.47*d.x)*1.45); float a=atan(d.y,d.x),r=s.z*(1.+.13*sin(2.*a+s.x*7.)+.08*sin(3.*a+s.y*3.)),k=e+.006;
    vec2 u=d+way*.62*s.z; float under=1.-smoothstep(-k,k,length(u*vec2(.86,1.05))-r);
    bed*=1.-vec3(.32,.27,.22)*under*mix(.4,1.,lit);
    float on=1.-smoothstep(-k,k,length(d)-r),side=smoothstep(-k,k,dot(d,way)+.14*s.z+.10*s.z*sin((d.y*way.x-d.x*way.y)/s.z*5.));
    bed=mix(bed,mix(bed*vec3(.76,.82,.88),bed*mix(vec3(1.04,1.09,1.12),vec3(1.75,1.58,1.46),lit),side),on*.88);
  }
  return bed;
}

float pierHollow(vec2 p){
  vec2 d=p-pierCentre,eye=cameraPosition.xz-pierCentre;
  if(dot(d,d)>10.24||dot(eye,eye)>72.)return 0.;
  vec2 q=pierFrame(d),foot=pierFoot(q);
  foot.x*=mix(1.,.64,step(1.26,abs(q.x)));
  float off=min(length(foot),mooringFoot(q)),wide=.205+.045*sin(q.x*23.+q.y*17.);
  return (.62*(1.-smoothstep(.080,wide,off))+.38*(1.-smoothstep(.086,.118,off)))*(1.-smoothstep(20.,72.,dot(eye,eye)));
}
`,_=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,P=`${_}float turfRag(vec2 q){ return .30*(gpNoise(q*11.+3.)-.5)+.16*(gpNoise(q*29.+11.)-.5); }
float turfLip(vec2 q,float y){
  float h=y-.02; if(h>.115)return 9.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 9.;
  float inset=mix(d,max(h*24.,0.),.36);
  return smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5)+turfRag(q);
}
float turfRim(vec2 q,float y,float some){ return smoothstep(.46,.60,turfLip(q,y)+.10*(some-.5)); }
`,T={value:{x:0,y:0,z:0,w:0}},A=`
${S}
uniform float uSea, uBankTime; uniform vec4 uBankLight;
${_}
float shoreHash(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }


vec3 laidSand(vec2 q,float way,float in_,float px){

  float turn_=in_+.16*abs(sin(way*.95+2.*gpNoise(q*.6+17.)))+.10*(gpNoise(q*2.1+29.)-.5); vec2 pull=vec2(way*1.45+1.1*gpNoise(q*1.1),turn_*2.5+.95*gpNoise(q*1.7+3.)); float w=clamp(3.2*px,.004,.30), hair=gpNoise(q*39.+pull)-.5, fine=1.-smoothstep(.002,.009,px);
  float a=.72*gpNoise(pull)+.28*gpNoise(q*7.3+5.)+.05*hair*fine, b=.66*gpNoise(pull*vec2(1.6,2.2)+9.)+.34*gpNoise(q*10.7+31.)+.10*hair*fine, r=gpNoise(pull*vec2(.8,1.3)+23.)+.06*hair*fine;
  vec3 c=mix(vec3(.545,.362,.196),vec3(.712,.498,.258),smoothstep(.5-w,.5+w,a)); c=mix(c,vec3(.690,.446,.292),.60*smoothstep(.62-w,.62+w,r)); c=mix(c,vec3(.870,.690,.440),.80*smoothstep(.66-w,.66+w,b));

  float bend=1.-smoothstep(.0045,.0075,px); if(bend>.01) for(int k=0;k<(px>.0030?1:3);k++){ float f=float(k),lane=in_*mix(13.,29.,f*.5)+2.6*gpNoise(q*2.3+f*9.)+f*.37,row=floor(lane),at=way*mix(3.1,5.7,f*.5)+shoreHash(vec2(row,f))*17.+.3*gpNoise(q*5.+f),cell=floor(at),has=shoreHash(vec2(cell+f*7.,row)); if(has<.74)continue;
    float u=abs(fract(at)-.5)*2./(.45+.5*fract(has*7.)),body=.23*max(0.,1.-u*u)*(.6+.8*gpNoise(vec2(at*9.,row))),off=abs(fract(lane)-.5+.24*(gpNoise(vec2(at*2.3,row+f))-.5)),k_=.9*px*mix(13.,29.,f*.5)+.012; float on_=smoothstep(-k_,k_,body-off)*step(.004,body);
    vec3 pull_=has<.84?c*vec3(.86,.83,.82):has<.91?c*vec3(1.02,.93,.93):c*vec3(1.12,1.13,1.10); c=mix(c,pull_,.85*bend*on_); }

  float seen_=1.-smoothstep(.0007,.0019,px); if(seen_>.01){ vec2 g=q/.0085,cell=floor(g); float has=shoreHash(cell),r=length(fract(g)-.5-.5*(vec2(shoreHash(cell+7.3),shoreHash(cell+13.9))-.5)),k_=.5*px/.0085+.04; if(has>.80)c*=mix(1.,has>.93?1.22:.70,seen_*(1.-smoothstep(.20-k_,.20+k_,r))); }
  return c*(1.+.09*hair*fine);
}




vec4 beachStones(vec2 q,float px,float rise){
  vec4 o=vec4(0.); float strand=1.-smoothstep(.010,.055,rise+.012*(gpNoise(q*2.1+5.)-.5)), few=max(smoothstep(.41,.58,gpNoise(q*.83+41.)),.85*strand*smoothstep(.30,.55,gpNoise(q*.37+11.))); if(px>.009||few<.02)return o;
  float along_=atan(q.y+1.,q.x-10.)+1.5708; vec2 g=q/.115,c0=floor(g); float k=max(.0005,.6*px);
  for(int j=0;j<=1;j++)for(int i=0;i<=1;i++){ vec2 c=c0+vec2(float(i),float(j))-step(fract(g),vec2(.5)), h=vec2(shoreHash(c+3.1),shoreHash(c+17.7)); float has=shoreHash(c+29.3); if(has>.32*few)continue;
    float lies_=step(.35,shoreHash(c+71.3))*strand, turn=mix(6.283*shoreHash(c+57.1),along_+.5*(shoreHash(c+57.1)-.5),lies_),size=mix(.006,.021,h.x*h.y+.25*h.x)*mix(.80,1.30,strand),co=cos(turn),si=sin(turn); vec2 d=q-(c+.5+.5*(h-.5))*.115; vec2 e=vec2(co*d.x+si*d.y,co*d.y-si*d.x)*vec2(.78,1.15);
    vec2 s=d+vec2(.866,.5)*size*.26; vec2 f=vec2(co*s.x+si*s.y,co*s.y-si*s.x)*vec2(.78,1.15); float round_=size*(1.+.13*sin(2.*atan(e.y,e.x)+turn)+.07*sin(3.*atan(e.y,e.x)+5.*turn));
    float body=1.-smoothstep(round_-k,round_+k,length(e)),cast_=1.-smoothstep(size*1.02-2.5*k-.0015,size*1.02+2.5*k+.0015,length(f)),lit=smoothstep(-.50*size-k,.40*size+k,dot(d,vec2(.866,.5))+size*.50+.10*size*sin(turn+9.*d.x/size));
    float kind_=fract(h.y*13.7); vec3 tone=(kind_<.34?vec3(.560,.545,.520):kind_<.58?vec3(.455,.460,.470):kind_<.86?vec3(.690,.600,.480):vec3(.780,.740,.680))*(.92+.16*h.x)*mix(vec3(.74,.72,.80),vec3(1.08),lit); float shell=step(.90,fract(has*91.7))*step(.0085,size)*(1.-strand); if(shell>.5){ float rib=abs(fract(atan(e.y,e.x+size*.8)*5.)-.5); tone=mix(vec3(.930,.850,.740),vec3(.890,.700,.610),h.y)*mix(vec3(.86,.83,.88),vec3(1.05),lit)*(1.-.22*smoothstep(.16,.30,rib)*(1.-smoothstep(.0008,.0022,px))); } if(cast_*(1.-body)>o.a)o=vec4(vec3(.330,.215,.150),cast_*.48*(1.-body)); o=mix(o,vec4(tone,1.),body); }
  return o*(1.-smoothstep(.0045,.009,px));
}
const vec2 STEPS_FROM=vec2(15.9,-18.93), STEPS_ALONG=vec2(1.,0.); const float STEPS_BOW=-.012;

vec3 trodden(vec2 q,float px){
  vec2 o=q-STEPS_FROM; float s=dot(o,STEPS_ALONG); if(s<-.2||s>3.9||px>.012)return vec3(1.); float t=dot(o,vec2(-STEPS_ALONG.y,STEPS_ALONG.x))-STEPS_BOW*s*(3.7-s), n=floor(s/.53+.5), side=mod(n,2.)*2.-1.; vec2 a=vec2(s-n*.53,t-side*.075); a.y-=side*.12*a.x;
  float k=.0012+.8*px, waist=.040+.012*smoothstep(-.02,.09,a.x)-.010*(1.-smoothstep(.0,.05,abs(a.x+.03))), r=length(vec2(max(abs(a.x)-.085,0.),a.y))-waist+.010*(gpNoise(q*31.)-.5);
  float in_=1.-smoothstep(-k,k,r), lit=smoothstep(-k,k,dot(a,vec2(dot(STEPS_ALONG,vec2(.866,.5)),dot(vec2(-STEPS_ALONG.y,STEPS_ALONG.x),vec2(.866,.5))))+.012), rim=(1.-smoothstep(.007-k,.007+k,abs(r-.006)))*(1.-in_)*(1.-lit);
  return mix(mix(vec3(1.),vec3(1.12,1.12,1.10),rim),mix(vec3(.88,.85,.85),vec3(.63,.59,.61),lit),in_);
}

vec4 letFall(vec2 q,float along,float off,float px){
  vec4 o=vec4(0.); float k=max(.0008,.6*px),here=smoothstep(.50,.56,gpNoise(vec2(along*.33,23.))+.30*(1.-smoothstep(1.5,4.5,abs(along-24.)))),fade=1.-smoothstep(.014,.026,px); if(fade<.01)return o;

  vec2 qx=dFdx(q),qy=dFdy(q),a_=vec2(-(q.y+1.),q.x-10.); a_*=25./dot(a_,a_); float dt=qx.x*qy.y-qx.y*qy.x; vec2 g_=vec2(dFdx(off)*qy.y-dFdy(off)*qx.y,dFdy(off)*qx.x-dFdx(off)*qy.x)/(abs(dt)<1e-12?1e-12:dt); float kt=a_.x*g_.y-a_.y*g_.x; if(abs(kt)<.25)return o;
  if(here>.01&&off<.62)for(int j=0;j<3;j++){ float f=float(j),step_=.21+.10*f,n=floor(along/step_),h=shoreHash(vec2(n,31.+f)),g=shoreHash(vec2(n,47.+f)),t=shoreHash(vec2(n,59.+f)); if(h>.52*here)continue;
    vec2 d=vec2(along-(n+.5+.36*(g-.5))*step_,off-.22-.12*(gpNoise(vec2(along*.7,3.))-.5)-.10*(t-.5)); d=vec2(g_.y*d.x-a_.y*d.y,a_.x*d.y-g_.x*d.x)/kt; float turn=2.6*(t-.5),co=cos(turn),si=sin(turn); vec2 e=vec2(co*d.x+si*d.y,co*d.y-si*d.x);
    if(j<2||g>.55){ float size=mix(.012,.046,g*g*g),a=atan(e.y*1.5,e.x),r=length(e*vec2(.80,1.35))-size*(1.+.10*sin(2.*a+7.*t)+.06*sin(3.*a+19.*h)),body=1.-smoothstep(-k,k,r),shade_=1.-smoothstep(-2.5*k-.0015,2.5*k+.0015,length((e+vec2(.34,-.24)*size)*vec2(.80,1.25))-1.10*size),lit=smoothstep(-.55*size-k,.45*size+k,dot(e,vec2(.8,-.6))+.30*size+.12*size*sin(5.*a));
      if(shade_*.45*(1.-body)>o.a)o=vec4(vec3(.330,.215,.150),shade_*.45); float kd_=fract(t*7.3+h*3.1); vec3 st_=kd_<.40?mix(vec3(.470,.395,.300),vec3(.590,.465,.320),t):kd_<.70?vec3(.500,.495,.480):kd_<.88?vec3(.400,.405,.420):vec3(.640,.560,.450); o=mix(o,vec4(st_*mix(vec3(.62,.60,.68),vec3(1.08),lit),1.),body); }
    else{ float len=.12+.12*t,u=e.x/len,r=abs(e.y-.020*u*u+.006*sin(u*5.+9.*t)),w=max(.0046,.45*px)*(1.-.7*abs(u)),body=(1.-smoothstep(w-.3*px,w+.8*px,r))*step(abs(u),1.); o=mix(o,vec4(mix(vec3(.300,.205,.095),vec3(.640,.480,.220),step(.5,t)),1.),.9*body); } }
  return vec4(o.rgb,o.a*fade);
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

  float lowSun_=smoothstep(.04,.12,uHourAt)*(1.-smoothstep(.19,.25,uHourAt))+smoothstep(.70,.78,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  clay=mix(clay,vec3(dot(clay,vec3(.30,.55,.15)))*vec3(1.04,.98,1.00),.80*lowSun_)*(1.-.12*lowSun_);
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
    if(stand>.0){ vec4 lies=beachStones(q,px,rise); lies.a*=smoothstep(.003,.007,rise); beach=mix(beach,mix(laidSand(q,round_,inset,px)*trodden(q,px),lies.rgb,lies.a),stand); }

    float lip=smoothstep(-.27,.27,inset-reach+.16*(pool.r-.5))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5)+.045*(pebble.g-.5)+min(0.,.30*(gpNoise(q*11.+3.)-.5)+.16*(gpNoise(q*29.+11.)-.5))*(1.-smoothstep(.008,.03,px));

    if(stand>.0&&q.y>11.65&&q.y<15.7&&q.x>9.&&q.x<12.)lip-=stand*(1.-smoothstep(.75,1.45,d))*1.1*smoothstep(-.01,.07,walkEdge(q));
    float bare=lip;

    if(stand>.0&&lip>.14&&lip<.86)lip-=stand*(.19*max(sodLay(vec2(.81*q.x-.59*q.y,.59*q.x+.81*q.y)/.038+5.7,.05+px/.038),.8*sodLay(vec2(.45*q.x+.89*q.y,-.89*q.x+.45*q.y)/.029+2.9,.05+px/.029))-.085);
    float lw=mix(2.*line,max(.010,2.2*px),stand), sward=smoothstep(.50-max(lw,.03*stand),.50+max(lw,.03*stand),lip), under=smoothstep(.22,.50,mix(bare,lip,.25))*(1.-sward);

    float reach_=.36-.16*gpNoise(q*1.7+3.)+.05*(gpNoise(q*11.)-.5); under=mix(under,smoothstep(reach_-lw,reach_+lw,mix(bare,lip,.10))*(1.-sward)*1.15,stand);

    float kept=mix(1.,smoothstep(.60,.70,gpNoise(q*1.05+51.)+.20*(gpNoise(q*3.7)-.5)),stand); under*=mix(1.,.05+.95*kept,stand);
    beach*=1.-mix(vec3(.30,.27,.30),vec3(.40,.44,.38),stand)*under*(1.-.6*damp_);
    if(stand>.0&&sward<.99&&bare>.06){

      float crumb=.5*gpNoise(q*9.)+.5*gpNoise(q*23.+3.), high=kept*smoothstep(.36,.68,gpNoise(q*.95+13.))*(1.-smoothstep(.05,.22,dot(footTraffic(q),vec2(.5)))), face=high*smoothstep(-.012-2.*px,.012+2.*px,bare-mix(.46,.27,high)+.22*(crumb-.5));
      float hang=gpNoise(vec2(round_*13.+2.4*gpNoise(q*3.1),bare*5.)), root=(1.-smoothstep(.012,.050+1.2*px,abs(hang-.5)))*smoothstep(.15,.24,bare)*step(.42,gpNoise(q*1.7+21.));
      vec3 earth=mix(vec3(.200,.142,.078),vec3(.330,.232,.128),smoothstep(.49-3.*px,.51+3.*px,crumb))*(1.-.40*smoothstep(.40-lw,.40+lw,bare));
      beach=mix(beach,earth,stand*.90*face); beach=mix(beach,mix(vec3(.330,.225,.130),vec3(.120,.075,.045),step(.55,gpNoise(q*5.+2.))),stand*.62*root*high); }

    beach=mix(beach,c*mix(vec3(.60,.70,.56),vec3(.76,.82,.66),smoothstep(.50,.42,bare)),stand*.94*smoothstep(.396-lw,.396+lw,bare)*(1.-sward));


    vec3 young=mix(mix(beach,c*vec3(.62,.66,.48),.42),c,smoothstep(.58,1.02,lip+.10*(gpNoise(q*6.1+13.)-.5)));

    young*=mix(vec3(1.),vec3(1.30,1.20,.92),stand*(1.-smoothstep(.575-lw,.575+lw,lip+.06*(gpNoise(q*13.)-.5)))*smoothstep(.46,.50+3.*px,gpNoise(q*1.3+27.)));
    beach=mix(beach,vec3(dot(beach,vec3(.30,.55,.15)))*vec3(1.04,.98,1.00),.80*lowSun_)*(1.-.12*lowSun_);
    young=mix(young,vec3(dot(young,vec3(.30,.55,.15)))*vec3(1.04,.98,1.00),.50*lowSun_*(1.-smoothstep(.58,1.02,lip)))*(1.-.08*lowSun_*(1.-smoothstep(.58,1.02,lip)));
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

  if(stand>.0&&rise<.043){ float rk=.0003+.045*px, under_=1.-smoothstep(-rk,rk,rise+.0030-.0045*gpNoise(q*3.1+7.)), wet_=1.-smoothstep(.002,.034,rise+.016*(gpNoise(q*1.9)-.5));



    float bow=abs(sin(round_*.86+1.7*gpNoise(q*.55+5.))), mark=.0075+.0075*bow+.0022*(gpNoise(q*7.)-.5), reached=1.-smoothstep(mark-rk,mark+rk,rise), before=1.-smoothstep(-rk,rk,rise-mark-.0040-.0060*abs(sin(round_*.61+2.+1.3*gpNoise(q*.4))));
    shore=mix(shore,mix(vec3(.640,.428,.236),vec3(.470,.430,.370),.80*lowSun_),.72*reached*stand*(1.-under_));
    shore*=1.-(vec3(.07,.07,.06)*wet_+vec3(.04,.05,.06)*before+vec3(.24,.28,.31)*reached)*stand*(1.-under_);

    float some_=smoothstep(.50,.58,gpNoise(vec2(round_*.55,7.)))*(1.-smoothstep(.004,.010,px))*step(.05,inset)*step(inset,.36); if(some_>0.) for(int k=0;k<2;k++){ float f=float(k),at_=round_*(2.3+1.3*f)+.5*gpNoise(q*3.+f)+f*.4,has_=shoreHash(vec2(floor(at_),3.+f)),u_=abs(fract(at_)-.5)*2.; if(has_<.40)continue;
      float hw=.0052*max(0.,1.-u_*u_*1.6)*(.45+1.1*gpNoise(vec2(round_*29.,f))),off_=abs(inset-.17-.07*has_-.075*(gpNoise(vec2(round_*5.5,has_*9.))-.5)-.022*(gpNoise(vec2(round_*21.,has_*5.))-.5)),weed=some_*step(.0004,hw)*(1.-smoothstep(hw-.5*px,hw+.9*px,off_)); shore=mix(shore,mix(vec3(.150,.135,.055),vec3(.290,.225,.090),step(.5,gpNoise(vec2(round_*17.,has_)))),.88*weed*stand); }
    if(rise>-.006){ vec4 let_=letFall(q,round_,inset,px); shore=mix(shore,let_.rgb,let_.a*stand); }
    float slant=1.-abs(normalize(cameraPosition-p).y), shine=reached*(1.-smoothstep(.001,mark,rise))*(1.-under_)*stand;
    shore=mix(shore,vec3(.350,.390,.375),shine*(.02+.26*slant*slant*slant)); shore=mix(shore,vec3(.400,.352,.222)*(.90+.20*pool.r),stand*.92*under_); }
  c=shore*(1.-vec3(.48,.42,.34)*pierContact(q,px));
  float above=(p.y-uSea)*25.;
  float crest=sin(1.53*uBankTime+.52+.82*sin(.74*q.x-.57*q.y)+1.08*(pool.g-.5));
  float line=.021+.034*crest+.043*(pebble.r-.5);
  float film=1.-smoothstep(.0,.053+.50*px,abs(above-line));
  float flakes=smoothstep(.48,.84,pool.r+.34*crest+.47*(pebble.r-.5));
  float lap=1.-smoothstep(.0,.19,above), by=1.-smoothstep(9.,20.,distance(cameraPosition.xz,q));
  c=mix(c,vec3(.195,.241,.197),lap*.37*(1.-.86*by));
  c=mix(c,vec3(.81,.802,.697),(1.-by)*film*(.012+.28*flakes)/(1.+px*5.));



  if(by>.0&&abs(above)<.16&&px<.03){ float way=atan(q.y+1.,q.x-10.)*25.,n=floor(way/1.3),t=shoreHash(vec2(n,83.)),u=(way-(n+.5+.4*(t-.5))*1.3)/(.10+.16*t),st=clamp(length(vec2(dFdx(above),dFdy(above)))/max(px,.00001),.35,3.),w=.017*(1.-u*u)*(.75+.35*sin(u*4.+t*20.)),r=abs(above+.035-.02*sin(u*2.4+t*9.))/st,k_=.001+.6*px;
    if(shoreHash(vec2(n,71.))<.40&&abs(u)<1.)c=mix(c,vec3(.880,.862,.800),by*.94*(1.-smoothstep(w-k_,w+k_,r))*smoothstep(0.,.004,w)*(1.-smoothstep(.018,.03,px))); }
  if(by>.0&&abs(above+.05)<.25){
    float way=atan(q.y+1.,q.x-10.)*25., swell_=.5+.5*sin(.66*uBankTime-.80*way+3.*gpNoise(vec2(way*.45,3.))), k_=.0010+.9*px*2., sway=.075*(gpNoise(q*2.6)-.5)+.030*(gpNoise(q*9.)-.5), tear=gpNoise(vec2(way*23.,above*21.))-.5, steep=clamp(length(vec2(dFdx(above),dFdy(above)))/max(px,.00001),.35,3.);
    for(int k=0;k<2;k++){ float f=float(k), run=way*mix(1.55,2.3,f)+f*.43+.35*gpNoise(vec2(way*.9,f*7.)), cell=floor(run), has=shoreHash(vec2(cell,11.+f)), press=gpNoise(vec2(way*.62+f*5.,uBankTime*.09+f*3.)), want=smoothstep(.44-.12*uBankLight.w,.62-.12*uBankLight.w,press); if(has>want*.86)continue;
      float long_=.55+.45*fract(has*13.7), u=(fract(run)-.5)*2./long_, body=max(0.,1.-u*u), thick=steep*mix(.030,.016,f)*(.35+.65*fract(has*31.3))*(.55+.45*swell_)*body*(.62+.76*gpNoise(vec2(way*11.,has*9.)));
      float lie=above+.012-.040*swell_-sway+f*.105+(fract(has*57.1)-.5)*.030+.022*u*(fract(has*7.9)-.5)*2., in_=thick*(1.+1.3*tear)-abs(lie+.5*thick*tear);
      c=mix(c,mix(mix(vec3(.880,.875,.810),vec3(.700,.735,.690),f),uBankLight.rgb*(1.-.25*f),uBankLight.w),by*mix(.88,.50,f)*smoothstep(-k_,k_,in_)*smoothstep(.0,.004+.5*px,thick)); }

    float at_=above+.012-.040*swell_-sway; c=mix(c,c*vec3(.90,.94,.98)+vec3(.030,.040,.040),by*smoothstep(-k_,k_,at_+.09)*step(at_,0.)*.8);
  }
  return c*(1.-vec3(.56,.52,.44)*pierHollow(q));
}
`;export{H as a,M as b,z as c,F as d,L as e,l as f,N as g,S as h,P as i,T as j,A as k};
