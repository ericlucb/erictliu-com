var q=e=>Math.min(1,Math.max(0,e));function s(e){let t=q(e);return t*t*(3-2*t)}function z(e,t,o,a,w=.02){let p=o-w;if(!e||p<-.05||p>.055)return o;let x=(t-e.x0)/e.cw-.5,v=(a-e.z0)/e.ch-.5,f=Math.floor(x),m=Math.floor(v),d=e.N;if(f<2||f>=d-3||m<2||m>=d-3)return o;let c=x-f,n=v-m,_=0;for(let i=0,r=f-2+d*(m-2);i<6;i++,r+=d){let y=i===0?1-n:i===1?4-3*n:i===2?6-2*n:i===3?4+2*n:i===4?1+3*n:n,h=e.h;_+=y*((1-c)*h[r]+(4-3*c)*h[r+1]+(6-2*c)*h[r+2]+(4+2*c)*h[r+3]+(1+3*c)*h[r+4]+c*h[r+5])}let g=_/256-o;return o+Math.max(-.011,Math.min(.011,g))*s((.054-p)/.035)*s((p+.05)/.031)*s((.036-Math.abs(g))/.02)}function H(e,t){let o=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),a=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-s((o-1.16)/1.81)*(1-.68*s((a-.22)/.69))}function u(e,t){let o=s((t-13.55)/1.67),a=10.6-.29*s((t-11.45)/2.75)+.06*o;return Math.abs(e-a)-(.27+.13*o)}function L(e,t){return Math.max(11.85-t,t-15.66,u(e,t))}function k(e,t){let o=e<10.45?1.7:4.4,a=s((t-12.2)/.9);return u(e,t)+a*(.085*Math.sin(2.7*t+o)+.045*Math.sin(6.1*t+2.3*o))-.4*s((t-14.05)/1.05)}function A(e,t){return s((t-11.65)/1.3)*s((15.7-t)/.45)*(1-s(k(e,t)/.31))}function M(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var l={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},N=`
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
`,b=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,P=`${b}float turfRag(vec2 q){ return .30*(gpNoise(q*11.+3.)-.5)+.16*(gpNoise(q*29.+11.)-.5); }
float turfLip(vec2 q,float y){
  float h=y-.02; if(h>.115)return 9.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 9.;
  float inset=mix(d,max(h*24.,0.),.36);
  return smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5)+turfRag(q);
}
float turfRim(vec2 q,float y,float some){ return smoothstep(.46,.60,turfLip(q,y)+.10*(some-.5)); }
`,T={value:{x:0,y:0,z:0,w:0}},B=`
${S}
uniform float uSea, uBankTime; uniform vec4 uBankLight;
${b}
float shoreHash(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }

float lapN(float a,float y,float per){ float n=gpNoise(vec2(a,y)), w=.5*smoothstep(.40*per,.50*per,abs(a)); if(w>0.) n=mix(n,gpNoise(vec2(a-sign(a)*per,y)),w); return n; }
float lapNo(float a,float o,float y,float per){ float n=gpNoise(vec2(a+o,y)), w=.5*smoothstep(.40*per,.50*per,abs(a)); if(w>0.) n=mix(n,gpNoise(vec2(a-sign(a)*per+o,y)),w); return n; }



vec3 ashSand(vec3 c){ float l=dot(c,vec3(.30,.55,.15)); return mix(c,vec3(l)*vec3(1.07,1.0,.84)*1.12,.78); }
vec3 laidSand(vec2 q,float way,float in_,float px){

  float turn_=in_+.16*abs(sin(way*.95+2.*gpNoise(q*.6+17.)))+.10*(gpNoise(q*2.1+29.)-.5); vec2 pull=vec2(way*1.45+1.1*gpNoise(q*1.1),turn_*2.5+.95*gpNoise(q*1.7+3.)); float w=clamp(3.2*px,.004,.30), hair=gpNoise(q*39.+pull)-.5, fine=1.-smoothstep(.002,.009,px);
  float a=.72*gpNoise(pull)+.28*gpNoise(q*7.3+5.)+.05*hair*fine, b=.66*gpNoise(pull*vec2(1.6,2.2)+9.)+.34*gpNoise(q*10.7+31.)+.10*hair*fine, r=gpNoise(pull*vec2(.8,1.3)+23.)+.06*hair*fine;
  vec3 c=mix(vec3(.560,.520,.452),vec3(.700,.664,.588),smoothstep(.5-w,.5+w,a)); c=mix(c,vec3(.640,.618,.576),.60*smoothstep(.62-w,.62+w,r)); c=mix(c,vec3(.765,.735,.668),.70*smoothstep(.66-w,.66+w,b));

  float bend=1.-smoothstep(.0045,.0075,px); if(bend>.01) for(int k=0;k<(px>.0030?1:3);k++){ float f=float(k),lane=in_*mix(13.,29.,f*.5)+2.6*gpNoise(q*2.3+f*9.)+f*.37,row=floor(lane),at=way*mix(3.1,5.7,f*.5)+shoreHash(vec2(row,f))*17.+.3*gpNoise(q*5.+f),cell=floor(at),has=shoreHash(vec2(cell+f*7.,row)); if(has<.74)continue;
    float u=abs(fract(at)-.5)*2./(.45+.5*fract(has*7.)),body=.23*max(0.,1.-u*u)*(.6+.8*gpNoise(vec2(at*9.,row))),off=abs(fract(lane)-.5+.24*(gpNoise(vec2(at*2.3,row+f))-.5)),k_=.9*px*mix(13.,29.,f*.5)+.012; float on_=smoothstep(-k_,k_,body-off)*step(.004,body);
    vec3 pull_=has<.84?c*vec3(.86,.85,.84):has<.91?c*vec3(.95,.93,.91):c*vec3(1.12,1.12,1.10); c=mix(c,pull_,.85*bend*on_); }

  float seen_=1.-smoothstep(.0007,.0019,px); if(seen_>.01){ vec2 g=q/.0085,cell=floor(g); float has=shoreHash(cell),r=length(fract(g)-.5-.5*(vec2(shoreHash(cell+7.3),shoreHash(cell+13.9))-.5)),k_=.5*px/.0085+.04; if(has>.80)c*=mix(1.,has>.93?1.22:.70,seen_*(1.-smoothstep(.20-k_,.20+k_,r))); }
  c*=1.+.07*(gpNoise(q*57.+pull)-.5)*(1.-smoothstep(.0025,.0060,px));
  return ashSand(c*(1.+.09*hair*fine));
}




vec4 beachStones(vec2 q,float px,float rise){
  vec4 o=vec4(0.); float strand=1.-smoothstep(.010,.055,rise+.012*(gpNoise(q*2.1+5.)-.5)), few=max(smoothstep(.41,.58,gpNoise(q*.83+41.)),.85*strand*smoothstep(.30,.55,gpNoise(q*.37+11.))); if(px>.009||few<.02)return o;
  float along_=atan(q.y+1.,q.x-10.)+1.5708; vec2 g=q/.115,c0=floor(g); float k=max(.0005,.6*px);
  for(int j=0;j<=1;j++)for(int i=0;i<=1;i++){ vec2 c=c0+vec2(float(i),float(j))-step(fract(g),vec2(.5)), h=vec2(shoreHash(c+3.1),shoreHash(c+17.7)); float has=shoreHash(c+29.3); if(has>.32*few)continue;
    float lies_=step(.35,shoreHash(c+71.3))*strand, turn=mix(6.283*shoreHash(c+57.1),along_+.5*(shoreHash(c+57.1)-.5),lies_),size=mix(.006,.021,h.x*h.y+.25*h.x)*mix(.80,1.30,strand),co=cos(turn),si=sin(turn); vec2 d=q-(c+.5+.5*(h-.5))*.115; vec2 e=vec2(co*d.x+si*d.y,co*d.y-si*d.x)*vec2(.78,1.15);
    vec2 s=d+vec2(.866,.5)*size*.26; vec2 f=vec2(co*s.x+si*s.y,co*s.y-si*s.x)*vec2(.78,1.15); float round_=size*(1.+.13*sin(2.*atan(e.y,e.x)+turn)+.07*sin(3.*atan(e.y,e.x)+5.*turn));
    float body=1.-smoothstep(round_-k,round_+k,length(e)),cast_=1.-smoothstep(size*1.02-2.5*k-.0015,size*1.02+2.5*k+.0015,length(f)),lit=smoothstep(-.50*size-k,.40*size+k,dot(d,vec2(.866,.5))+size*.50+.10*size*sin(turn+9.*d.x/size));
    float kind_=fract(h.y*13.7); vec3 tone=(kind_<.34?vec3(.640,.628,.600):kind_<.58?vec3(.500,.500,.500):kind_<.86?vec3(.800,.770,.705):vec3(.860,.840,.800))*(.92+.16*h.x)*mix(vec3(.74,.72,.80),vec3(1.08),lit); float shell=step(.90,fract(has*91.7))*step(.0085,size)*(1.-strand); if(shell>.5){ float rib=abs(fract(atan(e.y,e.x+size*.8)*5.)-.5); tone=mix(vec3(.930,.850,.740),vec3(.890,.700,.610),h.y)*mix(vec3(.86,.83,.88),vec3(1.05),lit)*(1.-.22*smoothstep(.16,.30,rib)*(1.-smoothstep(.0008,.0022,px))); } if(cast_*(1.-body)>o.a)o=vec4(vec3(.330,.215,.150),cast_*.48*(1.-body)); o=mix(o,vec4(tone,1.),body); }
  return o*(1.-smoothstep(.0045,.009,px));
}


vec4 sandBits(vec2 q,float px){
  vec4 o=vec4(0.); if(px>.012)return o; vec2 g=q/.11,c0=floor(g); float k=max(.0004,.5*px);
  for(int j=0;j<=1;j++)for(int i=0;i<=1;i++){ vec2 c=c0+vec2(float(i),float(j))-step(fract(g),vec2(.5)); float has=shoreHash(c+83.1); if(has>.34*smoothstep(.20,.60,gpNoise(q*.9+61.)))continue;
    vec2 h=vec2(shoreHash(c+5.3),shoreHash(c+9.7)), d=q-(c+.5+.6*(h-.5))*.11; float shell=step(.72,fract(has*53.9)), sz=mix(.009,.020,h.x*h.x)*(1.+.3*shell), tu=6.283*h.y, co=cos(tu), si=sin(tu); vec2 e=vec2(co*d.x+si*d.y,co*d.y-si*d.x)/vec2(1.,mix(.62,.86,fract(h.x*7.3)));
    float body=1.-smoothstep(sz-k,sz+k,length(e)+(shell>.5?.35*sz*smoothstep(-.2*sz,.6*sz,-e.y):0.)), ribs=shell*(.5+.5*cos(atan(e.x,e.y+.6*sz)*14.)), cast_=(1.-smoothstep(sz-k,sz+1.8*k+.0012,length(d+vec2(.866,.5)*sz*.45)))*(1.-body), lit=smoothstep(-sz,sz,dot(d,vec2(.866,.5))+.3*sz);
    vec3 tone=shell>.5?mix(vec3(.90,.88,.84),vec3(.78,.75,.70),.35*ribs):(fract(has*31.7)<.6?vec3(.86,.83,.76):vec3(.66,.65,.63));
    float a_=max(body,.30*cast_); if(a_>o.a)o=vec4(mix(vec3(.50,.48,.46),tone*mix(.82,1.06,lit),body/max(a_,.001)),a_); }
  o.a*=1.-smoothstep(.007,.012,px); return o;
}
const vec2 STEPS_FROM=vec2(15.9,-18.93), STEPS_ALONG=vec2(1.,0.); const float STEPS_BOW=-.012;

vec3 trodden(vec2 q,float px){
  vec2 o=q-STEPS_FROM; float s=dot(o,STEPS_ALONG); if(s<-.2||s>3.9||px>.012)return vec3(1.); float t=dot(o,vec2(-STEPS_ALONG.y,STEPS_ALONG.x))-STEPS_BOW*s*(3.7-s), n=floor(s/.53+.5), side=mod(n,2.)*2.-1.; vec2 a=vec2(s-n*.53,t-side*.075); a.y-=side*.12*a.x;
  float k=.0012+.8*px, waist=.040+.012*smoothstep(-.02,.09,a.x)-.010*(1.-smoothstep(.0,.05,abs(a.x+.03))), r=length(vec2(max(abs(a.x)-.085,0.),a.y))-waist+.010*(gpNoise(q*31.)-.5);
  float in_=1.-smoothstep(-k,k,r), lit=smoothstep(-k,k,dot(a,vec2(dot(STEPS_ALONG,vec2(.866,.5)),dot(vec2(-STEPS_ALONG.y,STEPS_ALONG.x),vec2(.866,.5))))+.012), rim=(1.-smoothstep(.007-k,.007+k,abs(r-.006)))*(1.-in_)*(1.-lit);
  return mix(mix(vec3(1.),vec3(1.12,1.12,1.10),rim),mix(vec3(.88,.85,.85),vec3(.63,.59,.61),lit),in_);
}



float roundN(float a,float y,float per){ return mix(gpNoise(vec2(a,y)),gpNoise(vec2(a-sign(a)*per,y)),.5*smoothstep(.40*per,.50*per,abs(a))); }
float roundS(float a,float o,float per){ return mix(sin(a+o),sin(a-sign(a)*per+o),.5*smoothstep(.40*per,.50*per,abs(a))); }
vec4 letFall(vec2 q,float along,float off,float px){
  vec4 o=vec4(0.); float k=max(.0008,.6*px),here=smoothstep(.50,.56,roundN(along*.33,23.,51.8363)+.30*(1.-smoothstep(1.5,4.5,abs(along-24.)))),fade=1.-smoothstep(.014,.026,px); if(fade<.01)return o;

  vec2 qx=dFdx(q),qy=dFdy(q),a_=vec2(-(q.y+1.),q.x-10.); a_*=25./dot(a_,a_); float dt=qx.x*qy.y-qx.y*qy.x; vec2 g_=vec2(dFdx(off)*qy.y-dFdy(off)*qx.y,dFdy(off)*qx.x-dFdx(off)*qy.x)/(abs(dt)<1e-12?1e-12:dt); float kt=a_.x*g_.y-a_.y*g_.x; if(abs(kt)<.25)return o;
  if(here>.01&&off<.62)for(int j=0;j<3;j++){ float f=float(j),N_=floor(157.0796/(.21+.10*f)+.5),step_=157.0796/N_,n=floor(along/step_),m_=mod(n,N_),h=shoreHash(vec2(m_,31.+f)),g=shoreHash(vec2(m_,47.+f)),t=shoreHash(vec2(m_,59.+f));
    vec2 d=vec2(along-(n+.5+.36*(g-.5))*step_,off-.22-.12*(roundN(along*.7,3.,109.956)-.5)-.10*(t-.5)); d=vec2(g_.y*d.x-a_.y*d.y,a_.x*d.y-g_.x*d.x)/kt; float turn=2.6*(t-.5),co=cos(turn),si=sin(turn); vec2 e=vec2(co*d.x+si*d.y,co*d.y-si*d.x);
    if(j<2||g>.55){ float size=mix(.010,.030,g*g*g),
     a=atan(e.y*1.5,e.x),r=length(e*vec2(.80,1.35))-size*(1.+.10*sin(2.*a+7.*t)+.06*sin(3.*a+19.*h)),body=1.-smoothstep(-k,k,r),shade_=1.-smoothstep(-2.5*k-.0015,2.5*k+.0015,length((e+vec2(.34,-.24)*size)*vec2(.80,1.25))-1.10*size),lit=smoothstep(-.55*size-k,.45*size+k,dot(e,vec2(.8,-.6))+.30*size+.12*size*sin(5.*a));
      if(shade_*.45*(1.-body)>o.a)o=vec4(vec3(.330,.215,.150),shade_*.45); float kd_=fract(t*7.3+h*3.1); vec3 st_=kd_<.40?mix(vec3(.470,.395,.300),vec3(.590,.465,.320),t):kd_<.70?vec3(.500,.495,.480):kd_<.88?vec3(.400,.405,.420):vec3(.640,.560,.450); o=mix(o,vec4(st_*mix(vec3(.62,.60,.68),vec3(1.08),lit),1.),body); }

  }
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
  vec3 wet=mix(vec3(.108,.106,.094),vec3(.280,.268,.232),silt);
  vec3 sand=mix(vec3(.455,.428,.370),vec3(.655,.626,.556),silt);
  vec3 moss=mix(c*vec3(.74,.80,.66),c*vec3(.90,.94,.80),silt);
  vec3 clay=mix(mix(wet,sand,.78),sand,dry*(.30+.70*cove));

  float lowSun_=smoothstep(.04,.12,uHourAt)*(1.-smoothstep(.19,.25,uHourAt))+smoothstep(.70,.78,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  clay=mix(clay,vec3(dot(clay,vec3(.30,.55,.15)))*vec3(1.04,.98,1.00),.80*lowSun_)*(1.-.12*lowSun_);
  vec3 bank=mix(clay,moss,grass)*light+vec3(.155,.139,.062)*(pebble.b+.34*pebble.a);
  vec3 turf=mix(c*vec3(.68,.81,.76),c,smoothstep(.03,.085,h));
  vec3 shore=mix(bank,turf,grass*smoothstep(.14,.70,inset));


  vec3 beach=c; float calm=(1.-smoothstep(.022,.075,px))*mix(.62,.94,cove);


  float stand=(1.-smoothstep(9.,20.,distance(cameraPosition.xz,q)))*(1.-smoothstep(2.6,4.6,cameraPosition.y-p.y)), rise=p.y-uSea, round_=atan(q.y+1.,q.x-10.)*25.; calm=mix(calm,.97,stand*step(.01,calm));
  if(calm>.01){
    float line=max(.022,px*2.2), skin=dirtSkin(q+.10*vec2(gpNoise(q*4.3),gpNoise(q*4.3+17.)))+.09*(pebble.r-.5);
    beach=ashSand(mix(vec3(.600,.565,.495),vec3(.760,.728,.660),smoothstep(.50-line,.50+line,skin)))*(.93+.14*pool.r);
    beach=mix(mix(vec3(.285,.268,.232),vec3(.372,.352,.308),smoothstep(.46-line,.46+line,skin)),beach,max(smoothstep(.10,.62,cove),.62*stand));
    float tide=.21+.10*(gpNoise(q*1.9)-.5)+.05*(pool.g-.5), damp_=1.-smoothstep(tide-.05-px,tide+.05+px,inset);
    damp_*=1.-stand; beach*=mix(vec3(1.),vec3(.64,.65,.66),damp_);
    if(stand>.0){ vec4 lies=beachStones(q,px,rise); lies.a*=smoothstep(.003,.007,rise); vec4 bits_=sandBits(q,px); bits_.a*=smoothstep(.002,.005,rise); vec3 laid_=laidSand(q,round_,inset,px); float sw_=.5*smoothstep(73.83,78.54,abs(round_)); if(sw_>.001)laid_=mix(laid_,laidSand(q,round_-sign(round_)*157.0796,inset,px),sw_);      /* (read from both ends of the way round where it turns over, at the west: its pulls had been cut there on a line, roundN) */ beach=mix(beach,mix(mix(laid_*trodden(q,px),bits_.rgb,bits_.a),lies.rgb,lies.a),stand); }

    float lip=smoothstep(-.27,.27,inset-reach+.16*(pool.r-.5))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5)+.045*(pebble.g-.5)+min(0.,.30*(gpNoise(q*11.+3.)-.5)+.16*(gpNoise(q*29.+11.)-.5))*(1.-smoothstep(.008,.03,px));


    float wave_=gpNoise(q*.42+63.)+.25*(gpNoise(q*1.3+2.)-.5), bk_=1.-smoothstep(.22,.42,wave_), wn_=smoothstep(.30,.75,wave_), lipT_=lip; lip-=.42*bk_*(1.-smoothstep(.92,1.25,lip));

    if(stand>.0&&q.y>11.65&&q.y<15.7&&q.x>9.&&q.x<12.)lip-=stand*(1.-smoothstep(.75,1.45,d))*1.1*smoothstep(-.01,.07,walkEdge(q));
    lip+=stand*(.10*(gpNoise(q*23.+4.)-.5)+.06*(gpNoise(q*57.+9.)-.5));
    float bare=lip;

    if(stand>.0&&lip>.14&&lip<.86)lip-=stand*(.19*max(sodLay(vec2(.81*q.x-.59*q.y,.59*q.x+.81*q.y)/.038+5.7,.05+px/.038),.8*sodLay(vec2(.45*q.x+.89*q.y,-.89*q.x+.45*q.y)/.029+2.9,.05+px/.029))-.085);
    float lw=mix(2.*line,max(.010,2.2*px),stand), sw_=max(lw,.03*stand)+.025*stand, sward=smoothstep(.50-sw_,.50+sw_,lip), under=smoothstep(.22,.50,mix(bare,lip,.25))*(1.-sward);

    float reach_=.36-.16*gpNoise(q*1.7+3.)+.05*(gpNoise(q*11.)-.5); under=mix(under,smoothstep(reach_-lw,reach_+lw,mix(bare,lip,.10))*(1.-sward)*1.15,stand);

    float kept=mix(1.,smoothstep(.60,.70,gpNoise(q*1.05+51.)+.20*(gpNoise(q*3.7)-.5)),stand); under*=mix(1.,.05+.95*kept,stand);
    beach*=1.-mix(vec3(.30,.27,.30),vec3(.40,.44,.38),stand)*under*(1.-.6*damp_);
    if(stand>.0&&sward<.99&&bare>.06){

      float crumb=.5*gpNoise(q*9.)+.5*gpNoise(q*23.+3.), high=kept*smoothstep(.36,.68,gpNoise(q*.95+13.))*(1.-smoothstep(.05,.22,dot(footTraffic(q),vec2(.5)))), face=high*smoothstep(-.012-2.*px,.012+2.*px,bare-mix(.46,.27,high)+.22*(crumb-.5));
      float hang=roundN(round_*13.+2.4*gpNoise(q*3.1),bare*5.,2042.04), root=(1.-smoothstep(.012,.050+1.2*px,abs(hang-.5)))*smoothstep(.15,.24,bare)*step(.42,gpNoise(q*1.7+21.));
      vec3 earth=mix(vec3(.200,.142,.078),vec3(.330,.232,.128),smoothstep(.49-3.*px,.51+3.*px,crumb))*(1.-.40*smoothstep(.40-lw,.40+lw,bare));
      beach=mix(beach,earth,stand*.90*face); beach=mix(beach,mix(vec3(.330,.225,.130),vec3(.120,.075,.045),step(.55,gpNoise(q*5.+2.))),stand*.62*root*high); }

    beach=mix(beach,c*mix(vec3(.60,.70,.56),vec3(.76,.82,.66),smoothstep(.50,.42,bare)),stand*.94*smoothstep(.396-lw,.396+lw,bare)*(1.-sward));

    if(stand>.0&&bare>.20&&sward<.99){ float tf_=0.,hd_=0.; for(int k=0;k<2;k++){ float sz=k==0?.055:.095; vec2 g=q/sz+float(k)*7.3,cl=floor(g); float hs=shoreHash(cl+float(k)*3.1),want=smoothstep(.20,.48,bare)*(k==0?.80:.55); if(hs>want)continue;
      vec2 o=fract(g)-.5-.5*(vec2(shoreHash(cl+5.7),shoreHash(cl+9.1))-.5); float a_=atan(o.y,o.x),rr=(.16+.16*fract(hs*17.3))*(1.+.45*pow(abs(sin(a_*3.5+hs*20.)),3.)*.9),d_=length(o),k_=.7*px/sz+.02;
      float in_=1.-smoothstep(rr-k_,rr+k_,d_); if(in_>tf_){ tf_=in_; hd_=1.-smoothstep(.0,rr*.6,d_); } }
      beach=mix(beach,c*mix(vec3(.66,.74,.60),vec3(.86,.90,.72),1.-hd_)*vec3(1.,1.,.96),stand*.92*tf_); }


    if(stand>.0&&lipT_<.62&&p.y>.024){ vec2 g_=mat2(.83,-.56,.56,.83)*(q+.30*vec2(gpNoise(q*1.3+5.),gpNoise(q*1.3+19.)))*4.76, c_=floor(g_); float hs_=fract(sin(dot(c_,vec2(27.13,61.71)))*43758.55);
      vec2 o_=fract(g_)-.5-.45*(fract(hs_*vec2(13.7,29.3))-.5); float on_=step(hs_,.80*smoothstep(-.34-.50*wn_,.40,lipT_+.12*(gpNoise(q*1.9+7.)-.5))*smoothstep(mix(.050,.024,wn_),mix(.075,.040,wn_),p.y)), r_=.25+.06*fract(hs_*7.1), l_=length(o_)+.10*(gpNoise(q*31.)-.5), k_=.02+1.2*px*4.76;
      float earth_=on_*(1.-smoothstep(r_+.02-k_,r_+.10+k_,l_)), heart_=on_*(1.-smoothstep(.0,r_,l_)), foot_=on_*(1.-smoothstep(r_,r_+.24,length(o_-vec2(-.06,.05))));
      beach*=1.-.22*stand*foot_*(1.-earth_);
      beach=mix(beach,mix(vec3(.300,.262,.178),vec3(.205,.176,.118),heart_)*(.92+.16*pool.r),.85*stand*earth_); }




    vec2 ring_=normalize(q-vec2(10.,-1.)+1e-6);
    float wb_=(1.-smoothstep(.030,.075+.5*px,abs(inset-.25-.07*(gpNoise(ring_*22.5+11.)-.5))))*smoothstep(.60,.74,gpNoise(ring_*8.+29.))*(1.-smoothstep(.016,.028,px));
    if(wb_>.01){ vec2 l_=vec2(atan(q.y+1.,q.x-10.)*29.937045,1.6*inset);
      beach*=mix(vec3(1.),vec3(.90,.87,.82),.30*wb_*stand*smoothstep(.30,.62,gpNoise(q*4.+3.)));
      for(int k=0;k<8;k++){ int m_=k-4*(k/4); float f=float(k/4); vec2 ij_=vec2(float(m_-2*(m_/2)),float(m_/2)), cz=vec2(.15+.07*f,.10+.03*f), g=l_/cz+f*5.3, cl=floor(g)-step(fract(g),vec2(.5))+ij_; vec2 nm_=vec2(mod(cl.x,f<.5?1254.:855.),cl.y); float hs=shoreHash(nm_+19.+f*4.); if(hs>wb_*(f<.5?.24:.14))continue;
        vec2 o=(g-cl-.5-.5*(vec2(shoreHash(nm_+2.3),shoreHash(nm_+6.1))-.5))*cz; float rx=mix(.040,.075,fract(hs*23.1))*(1.+.35*f), ry=rx*mix(.50,.78,fract(hs*7.7));
        float e_=length(o/vec2(rx,ry))+.34*(gpNoise(q*31.+hs*9.)-.5)+.16*(gpNoise(q*73.+hs*3.)-.5), k_=1.2*px/ry+.06;
        float on_=1.-smoothstep(1.-k_,1.+k_,e_), foot_=(1.-smoothstep(1.,1.45+k_,e_))*(1.-on_);
        float mt_=gpNoise(q*57.+hs*5.), kd=fract(hs*13.1); vec3 wc=mix(kd<.6?vec3(.430,.385,.300):vec3(.375,.335,.250),vec3(.250,.215,.150),.75*smoothstep(.40,.80,mt_)); wc*=.90+.22*smoothstep(.35,.75,gpNoise(q*110.+hs*2.))*(1.-smoothstep(.004,.012,px));      /* (matted: the weed's own light and dark in it, seen near to) */
        wc=mix(wc,vec3(.780,.760,.700),step(.86,gpNoise(q*168.+hs*11.))*(1.-smoothstep(.004,.010,px))*.8);
        beach*=1.-.06*foot_*stand; beach=mix(beach,mix(beach,wc*(.94+.12*gpNoise(q*23.)),.70),.80*on_*stand); } }


    vec3 young=mix(mix(beach,c*vec3(.62,.66,.48),.42),c,smoothstep(.58,1.02,lipT_+.10*(gpNoise(q*6.1+13.)-.5)));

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



    float bow=abs(roundS(round_*.86,1.7*gpNoise(q*.55+5.),135.088)), mark=.0040+.0045*bow+.0018*(gpNoise(q*7.)-.5), reached=1.-smoothstep(mark-rk,mark+rk,rise), before=1.-smoothstep(-rk,rk,rise-mark-.0040-.0060*abs(sin(round_*.61+2.+1.3*gpNoise(q*.4))));


    float dryUp_=mark*(1.15+.50*gpNoise(q*1.7+3.))+.0025*(gpNoise(q*6.3)-.5), wetS_=(1.-smoothstep(.0,dryUp_,rise))*(1.-under_)*stand;
    shore=mix(shore,mix(ashSand(vec3(.590,.556,.490)),vec3(.470,.445,.400),.80*lowSun_),.30*wetS_);
    shore*=1.-(vec3(.04,.04,.035)*wet_+vec3(.22,.26,.32)*wetS_*(.55+.45*(1.-smoothstep(.0,mark,rise))))*stand*(1.-under_);
    { float damp_=(1.-smoothstep(.035,.115+.05*(roundN(round_*.7,5.,109.956)-.5),inset+.020*(gpNoise(q*4.7)-.5)))*step(.0,rise); shore*=1.-vec3(.15,.15,.14)*damp_*(1.-reached)*stand*(1.-under_); }

    if(rise>-.006){ vec4 let_=letFall(q,round_,inset,px); shore=mix(shore,let_.rgb,let_.a*stand); }
    float slant=1.-abs(normalize(cameraPosition-p).y), shine=reached*(1.-smoothstep(.001,mark,rise))*(1.-under_)*stand;
    shore=mix(shore,vec3(.350,.390,.375),shine*(.02+.26*slant*slant*slant));
    shore=mix(shore,shore*vec3(1.03,1.05,1.08)+vec3(.022,.026,.030)*(1.-uBankLight.w),wetS_*(1.-smoothstep(.0,mark*1.4,rise))*(.18+.42*slant*slant));
    shore=mix(shore,vec3(.400,.352,.222)*(.90+.20*pool.r),stand*.92*under_); }



  { float gold_=smoothstep(.04,.12,uHourAt)*(1.-smoothstep(.19,.25,uHourAt)), sandy_=1.-smoothstep(.030,.080,shore.g-shore.r);      /* (all of it but the turf's green: the pale bands are near neutral, and lay peach) */
    shore*=mix(vec3(1.),vec3(.90,.96,1.24),gold_*sandy_);


    shore*=1.-.28*gold_*sandy_*smoothstep(.36,.62,dot(shore,vec3(.30,.55,.15))); }
  c=shore*(1.-vec3(.48,.42,.34)*pierContact(q,px));
  float above=(p.y-uSea)*25.;
  float crest=sin(1.53*uBankTime+.52+.82*sin(.74*q.x-.57*q.y)+1.08*(pool.g-.5));




  float line=.040+.060*crest+.010*(gpNoise(q*.9+3.)-.5);
  float aA=max(fwidth(above),1e-4), half_=.026, hw=max(half_,.55*aA);
  float film=(1.-smoothstep(hw-.5*aA,hw+.5*aA,abs(above-line)))*min(1.,2.*half_/aA);
  float gaps=smoothstep(.30,.52,gpNoise(q*vec2(1.1,1.1)+vec2(.11,-.07)*uBankTime+5.)+.18*crest);
  float lap=1.-smoothstep(line-.02,line+1.60+.60*(gpNoise(q*.7+8.)-.5),above), by=1.-smoothstep(9.,20.,distance(cameraPosition.xz,q));
  float slantF=1.-abs(normalize(cameraPosition-p).y);
  vec3 dryC=c;
  c=mix(c,c*vec3(.78,.78,.80),lap*smoothstep(-.02,.0,above)*(1.-by));
  c=mix(c,mix(c,uBankLight.w>.5?uBankLight.rgb*.6:vec3(.62,.70,.74),.5),lap*(1.-by)*(.05+.20*slantF*slantF)*(1.-smoothstep(.0,.35,above-line)));
  vec3 foamC=min(vec3(1.),dryC*vec3(1.42,1.44,1.46)+.02);
  c=mix(c,foamC,(1.-by)*film*.90*gaps);



  if(by>.0&&abs(above+.04)<.34&&px<.05){
    float way=atan(q.y+1.,q.x-10.)*25., beat=(1.53*uBankTime+.52+.82*sin(.74*q.x-.57*q.y))/6.2832+.10, id=floor(beat), g=fract(beat);      /* (on the lake's own lap, water.js's swash, so the front rides the water's edge: on a clock of its own it lay a few centimetres up the sand, still, a chalk line) */
    float reach=.070+.130*lapN(way*.33,id*1.7+.3,51.8363), was=.070+.130*lapN(way*.33,(id-1.)*1.7+.3,51.8363);      /* (2 Jan, the lead: the front runs in and out where one sees it, a hand and more up the sand and back, slow and calm) */      /* (lapN: the way turns over on the west beach, z -1, and the swash was cut there on a line) */
    float run_=smoothstep(0.,.22,g)*(1.-smoothstep(.22,1.,g)), front=-.015+(reach+.015)*run_+.012*(lapN(way*6.,id,942.478)-.5);

    float top_=max(reach*smoothstep(0.,.22,g),was*(1.-smoothstep(.30,1.,g)))+.012+.05*(lapN(way*.8,7.,125.664)-.5)+.025*(gpNoise(q*7.3)-.5)+.012*(gpNoise(q*23.)-.5), wet=1.-smoothstep(top_-.022-.6*px,top_+.010+.6*px,above);      /* (and wet all the way under: the lake is clear there, and dry-looking sand under it put the edge out on the water) */
    c*=mix(vec3(1.),vec3(.86,.82,.77),wet*by);      /* (wet sand goes deeper and richer, not grey: neutral, beside the dry it read lilac) */      /* (wide here and narrow there, its top let go softly: of one width it was a ribbon) */

    float sheet=1.-smoothstep(front-.010-.6*px,front+.002+.6*px,above), deep_=clamp((front-above)/max(front+.06,.06),0.,1.);      /* (thicker toward the lake, as far as the lake: stopped short of it, the sand between read dry and the lace stood apart from the water) */
    c=mix(c,c*mix(vec3(.88,.92,.95),vec3(.80,.78,.78),uBankLight.w)+mix(.05*vec3(.45,.62,.72),.10*uBankLight.rgb,uBankLight.w),      /* (at the hours the grade warms the sand after this: blue under it came out a grey ribbon) */ by*sheet*mix(.12,.55,deep_*(2.-deep_))*(1.-.50*uBankLight.w));      /* (2 Jan, Eric: the lip was dirty: the skin clear, the sand through it a little deeper and cooler, not a blue-grey strip) */      /* (water, running on into the lake's own colour: as a shade of the sand it read as sand, and the lace on it as a chalk line up the beach) */      /* (a skin, no more: blue and dark, at the warm hour it was a grey ribbon drawn along the shore) */
    float fresh=smoothstep(front-.004,front+.012,above)*(1.-smoothstep(reach*smoothstep(0.,.22,g)-.01,reach*smoothstep(0.,.22,g)+.01,above))*smoothstep(.20,.32,g)*(1.-smoothstep(.45,1.,g));
    c=mix(c,c*vec3(.92,.95,.99)+vec3(.026,.034,.040),by*.75*fresh);

    float back_=front-above, dep=clamp(front+.008,.012,.10),      /* (as deep as the run is high, down to the lake's edge: below it the water hides it; shorter, the lace stood apart up the sand) */ x=clamp(back_/dep,0.,1.), alive=(1.-.75*smoothstep(.35,1.,g))*smoothstep(-.006,.0,back_)*(1.-smoothstep(.75*dep,dep,back_));      /* (as deep as it likes: of one depth all along, its back was a ruled line) */
    if(alive>.0&&px<.045){

      vec2 cg=vec2(way*37.9998,back_*88.+id*5.3+.05*uBankTime); cg+=.65*vec2(lapNo(cg.x*.45,3.,cg.y*.45+3.,2686.05),lapNo(cg.x*.45,11.,cg.y*.45+11.,2686.05))-.27; vec2 ci=floor(cg), fc=fract(cg);      /* (5969 cells to a turn, named round it (mod), so the lace goes on over the turn) */      /* (bent: straight, the borders were paving) */ float f1=8., f2=8., h1=0.;
      for(int yy=-1;yy<=1;yy++) for(int xx=-1;xx<=1;xx++){ vec2 o=vec2(float(xx),float(yy)), w_=vec2(mod(ci.x+o.x,5969.),ci.y+o.y), r=o+vec2(shoreHash(w_),shoreHash(w_+vec2(19.,7.)))*.86+.07-fc; float sk=shoreHash(w_+vec2(5.,29.)); r*=vec2(.70+.60*sk,1.30-.60*sk); float d=dot(r,r);      /* (each hole drawn out its own way: all round and of a size they were bubble-wrap) */
        if(d<f1){ f2=f1; f1=d; h1=shoreHash(w_+vec2(id*3.,41.)); } else if(d<f2) f2=d; }


      f1=sqrt(f1); float rh=mix(.20,.56,h1*h1*h1)+.36*x*x+.24*(lapNo(cg.x*.16,5.,cg.y*.30+5.,955.04)-.45), aa=fwidth(f1)*1.2+.004, holed=smoothstep(rh-aa,rh+aa,f1);
      float mass=lapNo(cg.x*.22,id*2.1,cg.y*.38+id*2.1,1313.18)+.6*lapNo(cg.x*.9,7.,cg.y*.9+7.,5372.1)-.30, keep=smoothstep(.20+.30*x+.12*smoothstep(.006,.02,px)-aa,.28+.30*x+.12*smoothstep(.006,.02,px)+aa,mass);      /* (where the pixels are coarse, as on a phone, less of the mass: thick there, it was a sheet of bubbles) */


      vec2 tg=cg; tg.y+=1.4*(lapNo(tg.x*.10,17.,tg.y*.10+17.,596.9)-.5);
      float n1=lapNo(tg.x*.16,23.,tg.y*.42+23.,955.04), n2=lapNo(tg.x*.34,31.,tg.y*.80+31.,2029.5);
      float n3=lapNo(tg.x*.70,41.,tg.y*1.6+41.,4178.3), ft=max(fwidth(tg.x)+fwidth(tg.y),1e-5);

      float s1=max(fwidth(n1)/(ft*.42),.55), s2=max(fwidth(n2)/(ft*.80),.55), s3=max(fwidth(n3)/(ft*1.6),.55);
      float r1=abs(n1-.5)/s1, r2=abs(n2-.5)/s2, r3=abs(n3-.5)/s3, a1=fwidth(r1)+.002, a2=fwidth(r2)+.002, a3=fwidth(r3)+.002, w1=mix(.040,.016,x), w2=mix(.026,.010,x), w3=mix(.016,.007,x);
      w1=max(w1,.85*a1); float c2=min(1.,w2/(.6*a2)), c3=min(1.,w3/(.6*a3)); w2=max(w2,.6*a2); w3=max(w3,.6*a3);
      float line1=1.-smoothstep(w1-a1,w1+a1,r1), line2=c2*(1.-smoothstep(w2-a2,w2+a2,r2))*smoothstep(.40,.15,r1), line3=c3*(1.-smoothstep(w3-a3,w3+a3,r3))*smoothstep(.36,.12,min(r1,r2));
      float thread=max(max(line1,.78*line2),.50*line3)*smoothstep(.10+.25*x,.30+.25*x,mass+.20), dot_=0.;
      float edge_=1.-smoothstep(.0,.004+px,back_);


      float gap_=smoothstep(.34,.56,lapN(way*2.3,id*2.9,361.283)+.30*(lapN(way*7.9,id*1.3+4.,1241.24)-.5)), rim_=1.-smoothstep(.0,.0022+.7*px,back_);
      float foam=max(thread*mix(.86,.0,x)*(1.-smoothstep(.45,.85,x))*mix(.55,1.,gap_),.90*rim_*gap_*(.75+.25*holed));
      c=mix(c,mix(vec3(.905,.900,.850),uBankLight.rgb,.45*uBankLight.w),by*alive*foam*(1.-smoothstep(.022,.045,px)));
    }
  }
  return c*(1.-vec3(.56,.52,.44)*pierHollow(q));
}
`;export{z as a,H as b,L as c,A as d,M as e,l as f,N as g,S as h,P as i,T as j,B as k};
