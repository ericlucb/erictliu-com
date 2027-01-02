import{a as I,b as K,c as P}from"./chunk-KQRFYAIO.js";import{ta as G,ua as R,xa as j}from"./chunk-VFDOUCKO.js";var{sin:D,cos:A,tan:L,abs:W,min:q,max:U}=Math,t=(n,p,y)=>new G(n,p,y),w=.3176,$=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([n,p])=>({y:-.1575,z:n,w:p,t:.0605,l:1.0776})),X=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((n,p)=>({...n,l:1.063-.004*p})),r={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},l={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},s={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},h={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Y=90,Z=I;function io(n=t(1,1,1),p=!1,y=()=>s.foot,f=null){let{piece:O,laid:k,iron:B,bolt:M,mesh:T}=K(n,p,Y),S=["","seat0","seat1","seat2","slat0","slat1","slat2","upright0","upright1","rail0","rail1","leg0","leg1","leg2","leg3","stretcher0","stretcher1"],m=(o,e,i,a,d,c,x)=>f?.[S[o]]?k(o,e,i,a,f[S[o]],d,c,x):O(o,e,i,a,d,c,x),N=t(1,0,0),C=t(0,A(w),-D(w));$.forEach((o,e)=>m(1+e,t(-o.l+.004*e,o.y,o.z),t(o.l-.003*e,o.y,o.z),t(0,0,1),o.w,o.t,{r:.014,rows:26,dark:(i,a,d,c)=>{let x=c>.3?e<2:c<-.3?e>0:!1,H=(a+o.t)/(2*o.t);return(x?1-.72*q(1,H*1.8):1)*(a>0?.72:1)}})),X.forEach((o,e)=>m(4+e,t(-o.l,o.y,o.z),t(o.l,o.y,o.z),C,o.w,o.t,{r:.014,rows:e?26:46,dark:(i,a,d,c)=>c<-.3&&e<2?.62:c>.3&&e>0?.8:1}));for(let o of[-1,1]){let e=L(w),i=a=>t(o*r.x,a,r.z0-e*1.013*a);m(o>0?7:8,i(r.y[0]),i(r.y[1]),N,r.w,r.t,{rows:14,r:.013,dark:(a,d,c,x,H)=>((r.y[0]+r.y[1])/2+c*A(w)<-.1?.72:1)*(H<-.3||H>.3?1:.94)}),m(o>0?9:10,t(o*l.x,l.y,l.z[0]),t(o*l.x,l.y,l.z[1]),N,l.w,l.t,{rows:8,dark:()=>.62}),s.z.forEach(([a,d],c)=>{let x=z=>t(o*s.x,z,a+d*(s.from-z)),H=()=>{let z=s.foot;for(let F=0;F<4;F++)z=U(s.foot-.6,q(s.foot,y(o*s.x,a+d*(s.from-z))-.05));return z},V=H(),J=x(s.top).distanceTo(x(V))/2;m(11+c*2+(o>0?0:1),x(s.top),x(V),N,s.w,s.t,{rows:8,r:.013,dark:(z,F,Q)=>.66+.34*q(1,(Q+J)/.1)})}),m(o>0?15:16,t(o*h.x,h.y,h.z[0]),t(o*h.x,h.y,h.z[1]),N,h.w,h.t,{rows:7,r:.01,caps:[0,0],dark:(a,d,c)=>W(c)>.3?.6+.34*q(1,U(0,(W(c)-.342+.373*d)/.01)):.7+.3*q(1,(.2875-W(c)-.055)/.05)})}let u=(o,e,i,a=0)=>{if(!f?.bolt)return M(o,e,i);B(o,e,i,f.bolt),a&&B(o.clone().addScaledVector(e,-a),e.clone().negate(),i+40,f.nut)},v=0,g=t(0,D(w),A(w));for(let o of[-1,1]){for(let[e,i]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let a of i)u(t(o*(.872+.006*Z(v)),$[e].y+$[e].t-4e-4,$[e].z+a),t(0,1,0),v++,2*$[e].t+2*l.t-8e-4);X.forEach((e,i)=>{for(let a of i<2?[-.055,.055]:[0]){let d=t(o*r.x,e.y,e.z).addScaledVector(C,a).addScaledVector(g,e.t-4e-4),c=t(o*r.x,d.y,r.z0-L(w)*1.013*d.y);u(d,g,v++,r.t-c.sub(d).dot(g))}});for(let e of[-.288])for(let[i,a]of s.z)u(t(o*(s.x+s.w-4e-4),e,i+a*(s.from-e)),t(o,0,0),v++,s.x+s.w-l.x+l.w-8e-4);if(f)u(t(o*(r.x+r.w-4e-4),l.y,r.z0-L(w)*1.013*l.y),t(o,0,0),v++,r.x+r.w-l.x+l.w-8e-4);else for(let e of[-.119,.426])u(t(o*(s.x+s.w-4e-4),h.y,e),t(o,0,0),v++)}f?.peg&&ao(f,k);let E=T();return E.computeBoundingSphere(),E.boundingBox=new R(t(-1.081,-.841,-.567),t(1.08,.839,.564)).applyMatrix4(new j().makeScale(1/n.x,1/n.y,1/n.z)),E}var oo=17,eo=21,_={at:[26.8,-2.3],along:[.789,.615],front:[-.615,.789],feet:[[-.8925,-.208],[.8925,-.208],[-.8925,.514],[.8925,.514]],scuff:{z:.92,along:.62,front:.24}},to=.45,so=.66;var b=n=>n.toFixed(4),ro=`
float benchWear(vec2 p){
  vec2 d=p-vec2(${_.at.map(b)}); vec2 q=vec2(dot(d,vec2(${_.along.map(b)})),dot(d,vec2(${_.front.map(b)})));
  float w=0.;${_.feet.map(([n,p])=>` w=max(w,${b(to)}*(1.-smoothstep(.05,.13,length(q-vec2(${b(n)},${b(p)})))));`).join("")}
  return max(w,${b(so)}*(1.-smoothstep(.35,1.,length(vec2(q.x/${b(_.scuff.along)},(q.y-${b(_.scuff.z)})/${b(_.scuff.front)})))));
}
`;function ao(n,p){let y=0,f=(h.z[0]+h.z[1])/2,O=n.stretcher0.marks.tenon;for(let k of[-1,1])s.z.forEach(([B,M],T)=>{let S=t(k*s.x,h.y,B+M*(s.from-h.y)),m=t(0,-1,M).normalize(),N=t(0,0,T?1:-1),C=n.peg.hl;p(oo+y,S.clone().add(t(-C,0,0)),S.clone().add(t(C,0,0)),t(0,1,0),n.peg,.0112,.0112,{dark:(o,e)=>Math.hypot(o,e)>.0088?.55:.94});let u=t(k*h.x,h.y,f+O[T]),v=n.wedge.hl,g=t(1,0,0).cross(m).normalize(),E=u.clone().addScaledVector(g.dot(N)>0?g:g.negate(),.0015-.0075);p(eo+y,E.clone().addScaledVector(m,-v),E.clone().addScaledVector(m,v),t(1,0,0),n.wedge,.0021,.0075,{dark:()=>.8}),y++})}var lo=P+`

float bnCut(float at,float v){ float w=max(fwidth(v)*.75,.006); return smoothstep(at-w,at+w,v); }
vec3 benchOak(vec4 o,vec4 h,vec3 n,float sun){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz));
  if(id>89.5){

    float rust=smoothstep(.42,.70,bnNoise(vec2(cos(o.z),sin(o.z))*o.y*160.+id*7.)),rim=smoothstep(.0165,.0195,o.y),rr=clamp(o.y/.0185,0.,1.);
    float lit=smoothstep(-.15,.95,dot(normalize(n),normalize(vec3(.45,.80,.35))));
    vec3 c=mix(vec3(.170,.162,.152),vec3(.185,.118,.080),.55*rust); c*=.46+.95*lit;

    vec2 ra=vec2(cos(o.z),sin(o.z))*o.y; float bloom=smoothstep(.52,.70,.6*bnNoise(ra*95.+id*3.)+.4*bnNoise(ra*310.+id)+.20*smoothstep(.60,1.,rr)-.10);
    c=mix(c,vec3(.180,.112,.074)*(.62+.70*lit),bloom*.80);

    float pit=smoothstep(.66,.80,bnNoise(ra*900.+id*5.))*(1.-smoothstep(.0012,.0030,px)); c*=1.-.45*pit;
    return mix(c,vec3(.040,.026,.016),.55*rim);
  }
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),arris=max(h.x-abs(o.y),h.y-abs(o.z)); arris=min(arris,max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));



  float slat_=step(3.5,id)*step(id,6.5);
  vec2 heart=mix(h.xy*vec2((own.x-.5)*2.2,own.y>.5?1.3+own.x:-1.3-own.x),h.xy*vec2((own.x-.5)*1.2,-2.5-.6*own.x),slat_),q=o.yz-heart-.014*vec2(bnNoise(vec2(o.x*1.9+id,1.))-.5,bnNoise(vec2(o.x*1.6,id+4.))-.5);
  float r=length(q),space=(.0125+.0050*own.y)*(1.-.52*slat_),turn=r/space+1.1*bnNoise(vec2(r*55.,id*3.))+.5*bnNoise(vec2(o.x*2.3,r*30.+id)),ring=pow(.5+.5*sin(6.2832*turn),2.2)*(1.-smoothstep(.30,.95,fwidth(turn)));


  float twd=max(fwidth(turn),1e-4),tfr=fract(turn+.5*bnNoise(vec2(o.x*1.3,id*2.))),band=(1.-smoothstep(.27-.7*twd,.27+.7*twd,tfr))*smoothstep(-.7*twd,.7*twd,tfr-.01)*(1.-smoothstep(.22,.60,twd));
  float s=o.y+o.z*1.37+id*.37,coarse=smoothstep(.20,.80,bnNoise(vec2(o.x*2.6+id*5.,s*33.))),fibre=bnNoise(vec2(o.x*8.5,s*135.)),broad=bnNoise(vec2(o.x*1.1+id*2.,s*13.)); coarse=mix(coarse,.5,end); fibre=mix(fibre,bnNoise(o.yz*340.+id),end); broad=mix(broad,.6,end);


  float pull=.60*bnNoise(vec2(o.x*.75+id*5.,s*44.))+.40*bnNoise(vec2(o.x*1.9+id*2.,s*104.)),close=1.-smoothstep(.0028,.0095,length(fwidth(o.yz))),grain=.5+.5*sin(6.2832*turn);
  float laid=mix(mix(mix(.62,1.,bnCut(.43,pull)),1.42,bnCut(.58,pull)),1.08,.50*slat_);
  laid=mix(laid,1.06,.34*close*step(id,6.5)*(1.-slat_));
  laid=mix(laid,1.04,.62*step(id,6.5));
  float cutEnd=mix(mix(.74,1.04,bnCut(.34,grain)),1.26,bnCut(.80,grain)*bnCut(.45,bnNoise(o.yz*38.+id))); laid=mix(laid,cutEnd,end);
  vec3 c=mix(vec3(.098,.0600,.0325),vec3(.152,.0920,.0400),sun),drawn=c*laid*.88*mix(vec3(.96,.98,1.08),vec3(1.05,1.,.92),bnCut(.43,pull));
  c*=.66+.36*coarse+.34*mix(broad,.5,.75*step(id,6.5));
  c=mix(c,c*vec3(1.16,.96,.78),smoothstep(.45,.85,bnNoise(vec2(o.x*.9+id*3.,s*7.))));
  c=mix(c,drawn,close);

  float lane=s*31.+.45*bnNoise(vec2(o.x*3.1,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),at=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.34*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-at));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/31.,w=.0017*gone; c*=1.-.80*step(.66,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.12; float a=atan(q.y,q.x); for(int k=0;k<5;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=.0014*smoothstep(.0,.05,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.70*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.35,bnNoise(vec2(r*17.,f*9.+id))); } e*=.80+.34*bnNoise(o.yz*210.+id); c=mix(c,mix(e,drawn*min(vec3(1.),e/max(c*1.12,vec3(.0001))),close*.75),end); }

  float open=smoothstep(.30,.85,n.y),silver=mix(smoothstep(.40,.76,fibre*.5+coarse*.5),.85*bnCut(.52,.6*pull+.4*bnNoise(vec2(o.x*1.7+id,s*49.))),close)*(.26+.50*open)*(1.-.60*close);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.42,1.34,1.22),silver*.62);


  float sky_=smoothstep(.55,.92,n.y)*(1.-end),gr=dot(c,vec3(.3,.6,.1)),ends_=smoothstep(.35,.90,abs(o.x)/max(h.z,.01));
  float bd_=step(id,6.5); vec3 grey=vec3(.372,.352,.318)*(.80+(.26-.12*slat_-.13*bd_*(1.-slat_))*coarse+.06*slat_+.065*bd_*(1.-slat_)+.22*(fibre-.5)+(.10-.06*bd_)*(broad-.5))*(1.-.30*ring)*mix(vec3(1.),vec3(.80,.66,.52),1.-bnCut(.40,pull));
  c=mix(c,grey,sky_*(.58+.20*mix(smoothstep(.35,.65,broad),.5,.75*bd_)+.14*ends_));
  c=mix(c,grey*.92,(1.-sky_)*(1.-end)*smoothstep(-.35,.15,n.y)*(.40+.18*sun)*(.75+.5*smoothstep(.35,.65,broad)));

  if(n.y>.5&&ends_>.01&&!(id<3.5&&abs(o.y)/h.x>.55&&(id<2.5||o.y<0.)&&n.y<.9)){      /* (none on a face down into a joint) */ vec2 lp=vec2(o.x/.046,(o.y+id*.37)/.030); vec2 lc=floor(lp); float lh=bnHash(lc+id*1.3),la=atan(fract(lp.y)-.5,fract(lp.x)-.5);
    vec2 ld=(fract(lp)-.5-(vec2(bnHash(lc+7.1),bnHash(lc+3.3))-.5)*.30)*vec2(.046,.030); float rr=.0060+.0075*bnHash(lc+11.),lobe=rr*(1.+.07*sin(la*5.+lh*20.)+.05*sin(la*11.+lh*7.)+.10*(bnNoise(ld*700.+lc)-.5)),dl=length(ld);
    float cr=step(1.-.50*smoothstep(.78,.97,abs(o.x)/max(h.z,.01)),lh)*(1.-smoothstep(lobe-.0006-px*.6,lobe+px*.6,dl))*(1.-end);
    vec3 lic=mix(vec3(.380,.410,.330),vec3(.480,.505,.420),smoothstep(lobe*.45,lobe,dl))*(.92+.16*bnNoise(ld*1400.)); lic*=1.-.55*step(.82,bnHash(floor(ld*900.)+lc))*(1.-smoothstep(0.,lobe*.6,dl));
    float far_=1.-smoothstep(.0012,.0040,px); c=mix(c,lic,cr*.78*far_); c=mix(c,mix(c,vec3(.44,.46,.40),.22),sky_*ends_*(1.-far_)*.6); }
  float rub=1.-smoothstep(.0035,.0130+.011*bnNoise(vec2(o.x*13.,s*9.+id)),arris),bare=.30+.70*smoothstep(.20,.80,bnNoise(vec2(o.x*4.5+id*9.,s*4.))+.10*(coarse-.5));

  rub*=.25+.75*smoothstep(.80,.98,h.w);

  float gapSide=id<2.5?1.:id<3.5?step(o.y,0.):0.,gapF=gapSide*smoothstep(.50,.62,abs(o.y)/h.x)*(1.-smoothstep(.78,.94,n.y));      /* (over the rounded edge as well: its honey had been the pale line) */
  rub*=1.-gapF;
  c=mix(c,vec3(.318,.222,.108)*(.72+.40*coarse+.24*(fibre-.5)),rub*bare*mix(.84,.84*bnCut(.42,rub*bare+.25*(pull-.5)),close));
  c=mix(c,c*vec3(.90,.86,.82)*mix(.92,.60,smoothstep(.70,.05,n.y)),gapF);



  if(id<3.5&&n.y>.5){ float dl=abs(o.x)-.872,du=id>2.5?min(abs(o.y+.048),abs(o.y-.046)):abs(o.y),r=length(vec2(dl*.42,du))+.006*(bnNoise(o.xy*60.)-.5),spread=.040+.012*bnNoise(vec2(o.x*7.,id));
    float stain=1.-smoothstep(spread*.55,spread,r),edge=stain*smoothstep(spread*.35,spread*.85,r); c=mix(c,c*vec3(.52,.50,.53),.58*stain); c=mix(c,vec3(.250,.128,.060),.62*edge); float bleed=(1.-smoothstep(.012,.028,length(vec2(dl*.55,du))))*smoothstep(.0105,.0135,length(vec2(dl,du))); c=mix(c,vec3(.200,.098,.042),.55*bleed); }

  c=mix(c,c*vec3(.66,.60,.54),.75*end);
  float worn_=0.;
  if(id<3.5){ float place=(1.-smoothstep(.60,.96,abs(o.x)))*(.64+.36*exp(-pow((abs(o.x)-.46)/.22,2.))),board=id>2.5?1.:id>1.5?.78:.46,front=id>2.5?.62+.38*smoothstep(-h.x,h.x*.8,o.y):1.;
    float sat=place*board*front*smoothstep(.55,.90,n.y); worn_=smoothstep(.08,.70,sat);

    float g_=dot(c,vec3(.3,.6,.1)); c=mix(c,mix(c,vec3(g_)*vec3(1.56,1.44,1.24)+vec3(.044,.034,.018),.55),worn_); }


  if(end<.99){ float fr=fract(turn),fw=max(fwidth(turn),1e-4),dm=min(fr,1.-fr)*px/fw*(1.+.5*(bnNoise(vec2(o.x*5.,turn))-.5)),      /* (how far from the ring's edge in metres: a line a millimetre wide however shallow the face cuts the ring; measured in rings, a flat-sawn top had drawn it a finger wide and soft) */
      seatB=step(id,3.5),lw=.00045+.00030*slat_+.00040*seatB,late=1.-smoothstep(lw,lw+px*.9,dm),keep=(1.-smoothstep(.22,.50,fw))*mix(1.,smoothstep(6.,22.,fw/max(px,1e-6)),slat_);      /* (and on a slat none where its face runs along a ring, the rings spread wide: there a line had drawn the ring's outline, an eye) */
    c*=1.-(.50+.12*slat_+.10*seatB)*late*keep*(1.-end)*(1.-.45*worn_);

    float side2=sign(fr-.5)*sign(dot(n,normalize(vec3(.45,.80,.35)))+.2),lip=(1.-smoothstep(.0012,.0012+px*1.2,dm))*(1.-late);
    c*=1.+.16*side2*lip*keep*(1.-end)*(1.-.55*worn_); }


  if(id<6.5){ float fb=1.-smoothstep(.22,.60,twd); c*=1.-(.30+.10*slat_)*(band-.27*fb)*(1.-end)*(1.-.45*worn_); }


  if(id<6.5&&end<.5&&((id<3.5&&n.y>.6)||(slat_>.5&&o.z>h.y-.003))){ float ln=o.y/.0085+id*.71,lc3=floor(ln),hk=bnHash(vec2(lc3,id*1.3+.2)),cx=(bnHash(vec2(lc3+5.,id))*2.-1.)*h.z*.80,hl=.075+.225*bnHash(vec2(lc3+9.,id+1.)),
      tt=(o.x-cx)/hl,wd=.0014*pow(max(0.,1.-tt*tt),.6)*step(.70,hk),ctr=(lc3+.5+.30*(bnNoise(vec2(o.x*5.5,lc3+id*3.))-.5))*.0085,dd=abs(o.y+id*.71*.0085-ctr);
    c=mix(c,vec3(.060,.048,.038),.86*(1.-smoothstep(wd,wd+px*.8+.0001,dd))*step(.00004,wd)*(1.-.5*worn_)); }

  if(id<6.5){ float toEnd=h.z-abs(o.x),lane2=(o.y+o.z*.6)*38.+id*3.1,cl=floor(lane2),side_=step(0.,o.x),hh=bnHash(vec2(cl,id+side_*7.)),len=.025+.10*bnHash(vec2(cl+3.,id+side_)),
      wob=(fract(lane2)-.5-.22*(bnNoise(vec2(o.x*9.,cl))-.5))/38.,open_=.0017*(1.-smoothstep(0.,len*1.5,toEnd))*step(.42,hh),aa=px*.7+.0002;      /* (V1090: wider and longer, more of them: at a metre they had not read) */
    c*=1.-.80*(1.-smoothstep(open_,open_+aa,abs(wob)))*step(.00005,open_)*(1.-end);

    vec2 qa=o.yz-heart; float ang=atan(qa.y,qa.x)/6.2832*7.+id*1.7+side_*3.3,ca=floor(ang),hc=bnHash(vec2(ca,id+side_*5.)),ad=abs(fract(ang)-.5-.25*(bnNoise(vec2(length(qa)*60.,ca))-.5))*length(qa)*6.2832/7.;
    float rimw=smoothstep(.35,1.,length(qa)/max(length(heart)+max(h.x,h.y),.01)),wc=.0009*rimw*step(.45,hc);
    c*=1.-.78*end*(1.-smoothstep(wc,wc+px*.8+.0002,ad))*step(.00005,wc); }

  float open2=smoothstep(.80,.98,h.w),edge2=1.-smoothstep(.0015,.0095,arris);
  c=mix(c,c*1.26+vec3(.018,.016,.012),edge2*open2*(.35+.35*smoothstep(.3,.7,bnNoise(vec2(o.x*4.1+id,s*3.))))*(1.-.6*end)*smoothstep(-.3,.3,n.y+.4));

  c=mix(c,c*vec3(.56,.52,.48),(1.-smoothstep(.0020,.0110,arris))*(1.-open2)*(1.-end));

  if(id>3.5&&id<6.5&&o.z>h.y-.003){ float dl=abs(o.x)-.8797,yb=id<5.5?(abs(o.y-.055)<abs(o.y+.055)?.055:-.055):0.,dy=o.y-yb,r=length(vec2(dl,dy))+.004*(bnNoise(o.xy*70.)-.5);
    float spread=.024+.006*bnNoise(vec2(o.x*7.,id)),halo=(1.-smoothstep(spread*.55,spread,r))*smoothstep(.0150,.0185,r); c=mix(c,c*vec3(.62,.56,.52),.45*halo);
    float run=-dy-.016,wide=.0045*(1.-smoothstep(0.,.10,run))+.0008,wander_=dl-.0025*(bnNoise(vec2(o.y*30.,id))-.5),streak=step(0.,run)*(1.-smoothstep(wide*.5,wide,abs(wander_)))*(1.-smoothstep(.02,.11,run));
    c=mix(c,c*vec3(.70,.55,.44),.55*streak); }


  if(id>10.5&&id<14.5){ float up=h.z-o.x+.022*(bnNoise(vec2(o.y*40.+o.z*40.,id))-.5),damp=1.-smoothstep(.13,.30,up),tide=damp*smoothstep(.20,.29,up);
    c=mix(c,c*vec3(.50,.50,.42)+vec3(.006,.010,.002),.85*damp); c*=1.-.18*tide; c*=1.-.30*(1.-smoothstep(.04,.16,up)); }
  float low=smoothstep(-.60,-1.02,(id>10.5&&id<14.5)?-.23-(o.x+h.z)*.92:0.),moss=smoothstep(.46,.72,bnNoise(vec2(o.x*21.,s*17.))*.6+bnNoise(vec2(o.x*70.,s*61.))*.4+.22*low+.10*(1.-h.w));
  c=mix(c,vec3(.090,.098,.030)*(.7+.6*fibre),moss*(.10*(1.-close)+.52*low+.30*(1.-h.w)));
  return c*mix(.34,1.,smoothstep(.2,1.,h.w));
}


float benchEdge(vec4 o,vec4 h){
  float id=floor(o.w+.5); if(id>16.5||h.w<.5)return 0.;
  float px=length(fwidth(o.xyz)),w=max(.0095,px*.62),top=id<3.5?h.y+o.z:id<6.5?h.x-o.y:9.,side=id<6.5?h.z-o.x:h.x-o.y;
  if(id>6.5&&id<8.5&&o.z<.02)side=9.;
  float broken=.35+.65*smoothstep(.20,.80,bnNoise(vec2(o.x*3.1+id*7.,id*3.1+o.y*4.))),far=smoothstep(.004,.030,px);
  float v=id<6.5?w:min(w,h.x*.62);
  float joint=(id<2.5?1.:id<3.5?step(o.y,0.):0.)*smoothstep(.50,.62,abs(o.y)/h.x);
  return (1.-joint)*max(1.-smoothstep(w*.45,w,top),.85*(1.-smoothstep(v*.45,v,side)))*mix(broken*(1.-smoothstep(.006,.019,min(max(h.x-abs(o.y),h.y-abs(o.z)),max(h.z-abs(o.x),min(h.x-abs(o.y),h.y-abs(o.z)))))),.68,far);
}
`;export{io as a,_ as b,ro as c,lo as d};
