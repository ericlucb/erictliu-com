import{b as ee,c as ie,d as pe,e as he}from"./chunk-W2XEYC4S.js";import{b as re,c as ne,d as ce}from"./chunk-RIQX45GO.js";import{a as oe,b as ae,j as se}from"./chunk-LJEYVS3K.js";import{e as Jt,f as Qt,i as te}from"./chunk-LLQYM3Q5.js";import{C as vt,F as Dt,J as gt,eb as _t,ja as Vt,ka as Et,pa as et,ta as Yt,ua as Xt,x as Pt,xa as Zt,z as Kt}from"./chunk-BKRRXTZK.js";var qt={value:null},Tt=1.25,Ot=.307,Re=`

void lay(vec2 uv,vec2 n,float long_,float wide,float seed,float share,vec2 tone,float high,inout vec4 got){
  vec2 q=uv*n,c=floor(q); float px=n.x/1024.;
  for(int j=-2;j<=1;j++)for(int i=-3;i<=3;i++){
    vec2 o=c+vec2(float(i),float(j)); vec4 h=h4(mod(o,n)+seed), g=h4(mod(o,n)+seed+53.); if(h.w>share)continue;
    float l=long_*n.x/n.y*(.62+.62*h.z), a=(h.x+h.y-1.)*.22+(g.x-.5)*.08; vec2 r=(q-o-vec2(g.y,h.y))/n*n.x; r=vec2(cos(a)*r.x-sin(a)*r.y,sin(a)*r.x+cos(a)*r.y);
    float t=r.y/l; if(t<0.||t>1.)continue;
    float w=wide*(.65+.6*g.z)*(1.-t*t*t)*mix(.45,1.,smoothstep(0.,.4,t)), x=r.x-(h.z-.5)*.24*l*t*t;
    float in_=1.-smoothstep(-px,px,abs(x)-w); if(in_<=0.)continue;
    float side=smoothstep(-px,px,x-.12*w), v=mix(tone.x,tone.y,h.w/share)*mix(.62,1.,smoothstep(.0,.55,t))*mix(.86,1.10,side);
    got=mix(got,vec4(v,high+.10*g.y+.10*t,g.x,1.),in_);
  }
}
vec4 paint(vec2 uv){
  vec4 got=vec4(.17,.0,.5,1.);
  lay(uv,vec2(30.,9.),1.7,.30,11.,1.,vec2(.18,.27),.04,got);
  lay(uv,vec2(34.,10.),1.7,.27,71.,1.,vec2(.20,.32),.12,got);
  lay(uv,vec2(31.,9.),1.7,.23,131.,1.,vec2(.26,.42),.25,got);
  lay(uv,vec2(29.,8.),1.7,.18,251.,.86,vec2(.36,.56),.42,got);
  lay(uv,vec2(24.,8.),1.6,.13,371.,.80,vec2(.46,.70),.60,got);
  lay(uv,vec2(19.,7.),1.5,.095,491.,.62,vec2(.66,.98),.78,got);
  return vec4(clamp(got.rgb,0.,1.),1.);
}`;function No(t,o=1024){let r=ae(t,Re,o,"sod");return r.linked().then(()=>{qt.value=r.paint().texture})}var{sin:le,cos:$t,tan:Bt,abs:Gt,min:wt,max:fe}=Math,F=(t,o,r)=>new Yt(t,o,r),ot=.3176,yt=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([t,o])=>({y:-.1575,z:t,w:o,t:.0605,l:1.0776})),me=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((t,o)=>({...t,l:1.063-.004*o})),C={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},P={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},q={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},K={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},De=90,qe=ie;function Ao(t=F(1,1,1),o=!1,r=()=>q.foot,e=null){let{piece:g,laid:i,iron:l,bolt:x,mesh:h}=pe(t,o,De),p=["","seat0","seat1","seat2","slat0","slat1","slat2","upright0","upright1","rail0","rail1","leg0","leg1","leg2","leg3","stretcher0","stretcher1"],d=(s,n,w,f,b,y,k)=>e?.[p[s]]?i(s,n,w,f,e[p[s]],b,y,k):g(s,n,w,f,b,y,k),m=F(1,0,0),c=F(0,$t(ot),-le(ot));yt.forEach((s,n)=>d(1+n,F(-s.l+.004*n,s.y,s.z),F(s.l-.003*n,s.y,s.z),F(0,0,1),s.w,s.t,{r:.014,rows:26,dark:(w,f,b,y)=>{let k=y>.3?n<2:y<-.3?n>0:!1,M=(f+s.t)/(2*s.t);return(k?1-.72*wt(1,M*1.8):1)*(f>0?.72:1)}})),me.forEach((s,n)=>d(4+n,F(-s.l,s.y,s.z),F(s.l,s.y,s.z),c,s.w,s.t,{r:.014,rows:n?26:46,dark:(w,f,b,y)=>y<-.3&&n<2?.62:y>.3&&n>0?.8:1}));for(let s of[-1,1]){let n=Bt(ot),w=f=>F(s*C.x,f,C.z0-n*1.013*f);d(s>0?7:8,w(C.y[0]),w(C.y[1]),m,C.w,C.t,{rows:14,r:.013,dark:(f,b,y,k,M)=>((C.y[0]+C.y[1])/2+y*$t(ot)<-.1?.72:1)*(M<-.3||M>.3?1:.94)}),d(s>0?9:10,F(s*P.x,P.y,P.z[0]),F(s*P.x,P.y,P.z[1]),m,P.w,P.t,{rows:8,dark:()=>.62}),q.z.forEach(([f,b],y)=>{let k=N=>F(s*q.x,N,f+b*(q.from-N)),M=()=>{let N=q.foot;for(let z=0;z<4;z++)N=fe(q.foot-.6,wt(q.foot,r(s*q.x,f+b*(q.from-N))-.05));return N},E=M(),A=k(q.top).distanceTo(k(E))/2;d(11+y*2+(s>0?0:1),k(q.top),k(E),m,q.w,q.t,{rows:8,r:.013,dark:(N,z,T)=>.66+.34*wt(1,(T+A)/.1)})}),d(s>0?15:16,F(s*K.x,K.y,K.z[0]),F(s*K.x,K.y,K.z[1]),m,K.w,K.t,{rows:7,r:.01,caps:[0,0],dark:(f,b,y)=>Gt(y)>.3?.6+.34*wt(1,fe(0,(Gt(y)-.342+.373*b)/.01)):.7+.3*wt(1,(.2875-Gt(y)-.055)/.05)})}let u=(s,n,w,f=0)=>{if(!e?.bolt)return x(s,n,w);l(s,n,w,e.bolt),f&&l(s.clone().addScaledVector(n,-f),n.clone().negate(),w+40,e.nut)},v=0,_=F(0,le(ot),$t(ot));for(let s of[-1,1]){for(let[n,w]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let f of w)u(F(s*(.872+.006*qe(v)),yt[n].y+yt[n].t-4e-4,yt[n].z+f),F(0,1,0),v++,2*yt[n].t+2*P.t-8e-4);me.forEach((n,w)=>{for(let f of w<2?[-.055,.055]:[0]){let b=F(s*C.x,n.y,n.z).addScaledVector(c,f).addScaledVector(_,n.t-4e-4),y=F(s*C.x,b.y,C.z0-Bt(ot)*1.013*b.y);u(b,_,v++,C.t-y.sub(b).dot(_))}});for(let n of[-.288])for(let[w,f]of q.z)u(F(s*(q.x+q.w-4e-4),n,w+f*(q.from-n)),F(s,0,0),v++,q.x+q.w-P.x+P.w-8e-4);if(e)u(F(s*(C.x+C.w-4e-4),P.y,C.z0-Bt(ot)*1.013*P.y),F(s,0,0),v++,C.x+C.w-P.x+P.w-8e-4);else for(let n of[-.119,.426])u(F(s*(q.x+q.w-4e-4),K.y,n),F(s,0,0),v++)}e?.peg&&We(e,i);let a=h();return a.computeBoundingSphere(),a.boundingBox=new Xt(F(-1.081,-.841,-.567),F(1.08,.839,.564)).applyMatrix4(new Zt().makeScale(1/t.x,1/t.y,1/t.z)),a}var Oe=17,$e=21,V={at:[26.8,-2.3],along:[.789,.615],front:[-.615,.789],feet:[[-.8925,-.208],[.8925,-.208],[-.8925,.514],[.8925,.514]],scuff:{z:.92,along:.62,front:.24}},Be=.45,Ge=.66;var Z=t=>t.toFixed(4),de=`
float benchWear(vec2 p){
  vec2 d=p-vec2(${V.at.map(Z)}); vec2 q=vec2(dot(d,vec2(${V.along.map(Z)})),dot(d,vec2(${V.front.map(Z)})));
  float w=0.;${V.feet.map(([t,o])=>` w=max(w,${Z(Be)}*(1.-smoothstep(.05,.13,length(q-vec2(${Z(t)},${Z(o)})))));`).join("")}
  return max(w,${Z(Ge)}*(1.-smoothstep(.35,1.,length(vec2(q.x/${Z(V.scuff.along)},(q.y-${Z(V.scuff.z)})/${Z(V.scuff.front)})))));
}
`;function We(t,o){let r=0,e=(K.z[0]+K.z[1])/2,g=t.stretcher0.marks.tenon;for(let i of[-1,1])q.z.forEach(([l,x],h)=>{let p=F(i*q.x,K.y,l+x*(q.from-K.y)),d=F(0,-1,x).normalize(),m=F(0,0,h?1:-1),c=t.peg.hl;o(Oe+r,p.clone().add(F(-c,0,0)),p.clone().add(F(c,0,0)),F(0,1,0),t.peg,.0112,.0112,{dark:(s,n)=>Math.hypot(s,n)>.0088?.55:.94});let u=F(i*K.x,K.y,e+g[h]),v=t.wedge.hl,_=F(1,0,0).cross(d).normalize(),a=u.clone().addScaledVector(_.dot(m)>0?_:_.negate(),.0015-.0075);o($e+r,a.clone().addScaledVector(d,-v),a.clone().addScaledVector(d,v),F(1,0,0),t.wedge,.0021,.0075,{dark:()=>.8}),r++})}var So=he+`

float bnCut(float at,float v){ float w=max(fwidth(v)*.75,.006); return smoothstep(at-w,at+w,v); }
vec3 benchOak(vec4 o,vec4 h,vec3 n,float sun){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz));
  if(id>89.5){

    float rust=smoothstep(.42,.70,bnNoise(vec2(cos(o.z),sin(o.z))*o.y*160.+id*7.)),rim=smoothstep(.0165,.0195,o.y),rr=clamp(o.y/.0185,0.,1.);
    float lit=smoothstep(-.15,.95,dot(normalize(n),normalize(vec3(.45,.80,.35))));
    vec3 c=mix(vec3(.205,.182,.158),vec3(.250,.130,.062),.60*rust); c*=.46+.95*lit;

    vec2 ra=vec2(cos(o.z),sin(o.z))*o.y; float bloom=smoothstep(.52,.70,.6*bnNoise(ra*95.+id*3.)+.4*bnNoise(ra*310.+id)+.20*smoothstep(.60,1.,rr)-.10);
    c=mix(c,vec3(.235,.128,.068)*(.62+.70*lit),bloom*.80);
    return mix(c,vec3(.040,.026,.016),.55*rim);
  }
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),arris=max(h.x-abs(o.y),h.y-abs(o.z)); arris=min(arris,max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));



  float slat_=step(3.5,id)*step(id,6.5);
  vec2 heart=mix(h.xy*vec2((own.x-.5)*2.2,own.y>.5?1.3+own.x:-1.3-own.x),h.xy*vec2((own.x-.5)*1.2,-2.5-.6*own.x),slat_),q=o.yz-heart-.014*vec2(bnNoise(vec2(o.x*1.9+id,1.))-.5,bnNoise(vec2(o.x*1.6,id+4.))-.5);
  float r=length(q),space=(.0125+.0050*own.y)*(1.-.35*slat_),turn=r/space+1.1*bnNoise(vec2(r*55.,id*3.))+.5*bnNoise(vec2(o.x*2.3,r*30.+id)),ring=pow(.5+.5*sin(6.2832*turn),2.2)*(1.-smoothstep(.30,.95,fwidth(turn)));
  float s=o.y+o.z*1.37+id*.37,coarse=smoothstep(.20,.80,bnNoise(vec2(o.x*2.6+id*5.,s*33.))),fibre=bnNoise(vec2(o.x*8.5,s*135.)),broad=bnNoise(vec2(o.x*1.1+id*2.,s*13.)); coarse=mix(coarse,.5,end); fibre=mix(fibre,bnNoise(o.yz*340.+id),end); broad=mix(broad,.6,end);


  float pull=.60*bnNoise(vec2(o.x*.75+id*5.,s*44.))+.40*bnNoise(vec2(o.x*1.9+id*2.,s*104.)),close=1.-smoothstep(.0028,.0095,length(fwidth(o.yz))),grain=.5+.5*sin(6.2832*turn);
  float laid=mix(mix(mix(.62,1.,bnCut(.43,pull)),1.42,bnCut(.58,pull)),1.08,.50*slat_);
  laid=mix(laid,1.06,.34*close*step(id,6.5)*(1.-slat_));
  float cutEnd=mix(mix(.74,1.04,bnCut(.34,grain)),1.26,bnCut(.80,grain)*bnCut(.45,bnNoise(o.yz*38.+id))); laid=mix(laid,cutEnd,end);
  vec3 c=mix(vec3(.098,.0600,.0325),vec3(.152,.0920,.0400),sun),drawn=c*laid*.88*mix(vec3(.96,.98,1.08),vec3(1.05,1.,.92),bnCut(.43,pull));
  c*=.66+.36*coarse+.34*broad; c*=1.-.26*ring*(1.-.4*end)-.05; c*=1.-.30*(1.-end)*(1.-smoothstep(.26,.34,.7*bnNoise(vec2(o.x*1.9+id*2.,s*24.))+.3*bnNoise(vec2(o.x*4.1,s*57.+id))));
  c=mix(c,c*vec3(1.16,.96,.78),smoothstep(.45,.85,bnNoise(vec2(o.x*.9+id*3.,s*7.))));
  c=mix(c,drawn,close);

  float lane=s*31.+.45*bnNoise(vec2(o.x*3.1,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),at=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.34*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-at));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/31.,w=.0017*gone; c*=1.-.80*step(.66,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.12; float a=atan(q.y,q.x); for(int k=0;k<5;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=.0014*smoothstep(.0,.05,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.70*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.35,bnNoise(vec2(r*17.,f*9.+id))); } e*=.80+.34*bnNoise(o.yz*210.+id); c=mix(c,mix(e,drawn*min(vec3(1.),e/max(c*1.12,vec3(.0001))),close*.75),end); }

  float open=smoothstep(.30,.85,n.y),silver=mix(smoothstep(.40,.76,fibre*.5+coarse*.5),.85*bnCut(.52,.6*pull+.4*bnNoise(vec2(o.x*1.7+id,s*49.))),close)*(.26+.50*open)*(1.-.60*close);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.42,1.34,1.22),silver*.62);


  float sky_=smoothstep(.55,.92,n.y)*(1.-end),gr=dot(c,vec3(.3,.6,.1)),ends_=smoothstep(.35,.90,abs(o.x)/max(h.z,.01));
  vec3 grey=vec3(.372,.352,.318)*(.80+(.26-.12*slat_)*coarse+.06*slat_+.22*(fibre-.5)+.10*(broad-.5))*(1.-.30*ring)*mix(vec3(1.),vec3(.80,.66,.52),1.-bnCut(.40,pull));
  c=mix(c,grey,sky_*(.58+.20*smoothstep(.35,.65,broad)+.14*ends_));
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
  float worn_=0.;
  if(id<3.5){ float place=(1.-smoothstep(.60,.96,abs(o.x)))*(.64+.36*exp(-pow((abs(o.x)-.46)/.22,2.))),board=id>2.5?1.:id>1.5?.78:.46,front=id>2.5?.62+.38*smoothstep(-h.x,h.x*.8,o.y):1.;
    float sat=place*board*front*smoothstep(.55,.90,n.y); worn_=smoothstep(.08,.70,sat);

    float g_=dot(c,vec3(.3,.6,.1)); c=mix(c,mix(c,vec3(g_)*vec3(1.56,1.44,1.24)+vec3(.044,.034,.018),.55),worn_); }


  if(end<.99){ float fr=fract(turn),fw=max(fwidth(turn),1e-4),dm=min(fr,1.-fr)*px/fw*(1.+.5*(bnNoise(vec2(o.x*5.,turn))-.5)),      /* (how far from the ring's edge in metres: a line a millimetre wide however shallow the face cuts the ring; measured in rings, a flat-sawn top had drawn it a finger wide and soft) */
      late=1.-smoothstep(.00045+.00030*slat_,.00045+.00030*slat_+px*.9,dm),keep=(1.-smoothstep(.22,.50,fw))*mix(1.,smoothstep(6.,22.,fw/max(px,1e-6)),slat_);      /* (and on a slat none where its face runs along a ring, the rings spread wide: there a line had drawn the ring's outline, an eye) */
    c*=1.-(.50+.12*slat_)*late*keep*(1.-end)*(1.-.45*worn_);

    float side2=sign(fr-.5)*sign(dot(n,normalize(vec3(.45,.80,.35)))+.2),lip=(1.-smoothstep(.0012,.0012+px*1.2,dm))*(1.-late);
    c*=1.+.16*side2*lip*keep*(1.-end)*(1.-.55*worn_); }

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
`;var Ce=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],Ue=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),At=new Set(Ce.filter(t=>!Ue.has(t))),xe=[...At].map(t=>{let o="LOOK_"+t.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var H=.05,S=800,$=720,U=-12,I=-20,{smoothstep:O}=Vt,ge=.34;function mt(t,o){return(o===2?.1:.16)*Math.sin(.38*t+o*2.1)+.05*Math.sin(t*1.05+.7)}function ue(t,o){return o===1?.34+.07*Math.sin(t*.5+1):o===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var G=1.75,ct=t=>(t-U)/H-.5,it=t=>(t-I)/H-.5;function je(t,o,r,e,g){let{a:i,b:l,u:x,v:h,len:p,s0:d}=t,m=i+p*x,c=l+p*h,u=Math.max(0,Math.floor(ct(Math.min(i,m)-G))),v=Math.min(S-1,Math.ceil(ct(Math.max(i,m)+G))),_=Math.max(0,Math.floor(it(Math.min(l,c)-G))),a=Math.min($-1,Math.ceil(it(Math.max(l,c)+G)));for(let s=_;s<=a;s++){let n=I+(s+.5)*H-l;for(let w=u,f=s*S+u;w<=v;w++,f++){let b=U+(w+.5)*H-i,y=Math.max(0,Math.min(p,b*x+n*h)),k=b-y*x,M=n-y*h,E=k*k+M*M;E>=o[f]||(o[f]===G*G&&g.push(f),o[f]=E,r[f]=n*x-b*h<0?-1:1,e[f]=d+y)}}}function ve(t,o,r,e,g){let i=Math.max(r,Math.min(e,t[o]));t[o]=Math.round(t[o]+(i-t[o])*g)}function Pe(t,o,r,e,g,i,l){let x=r-mt(e,g),h=e*10,p=Math.min(l[0].length-1,Math.floor(h)),d=Math.min(l[0].length-1,p+1),m=l[x<0?0:1],c=m[p]+(m[d]-m[p])*(h-p)-Math.abs(x)+.038+.045*Math.sin(2.3*e+(x<0?1.7:4.1)+g)+.03*Math.sin(3.9*e+(x<0?0:2.6)),u=O(e,0,.5)*(1-O(e,i-2.4,i-.8))*(1-O(Math.abs(r),1.35,1.7));if(u<=0)return;let v=O(c,-.18,.33),_=O(c,.12,.5),a=255*.66*v,s=255*.84*Math.sqrt(v);ve(t,2*o,a*(1-.22*_),a+255*.34*_,u),ve(t,2*o+1,s*(1-.1*_),s+255*(.16*_+.24*O(c,-.6,-.1)*(1-v)),u)}function Ke(t,o,r,e){let g=Math.ceil(r*10)+1,i=[new Float32Array(g),new Float32Array(g)],l=24,x=1.2/l;for(let h=0,p=0;h<g;h++){let d=Math.min(r-1e-4,h*.1);for(;p<o.length-1&&d>=o[p].s0+o[p].len;)p++;let m=o[p],c=d-m.s0,u=mt(d,e);for(let v=0;v<2;v++)for(let _=0;_<l;_++){let a=u+(v?1:-1)*(_+.5)*x,s=2*(Math.round(it(m.b+c*m.v+a*m.u))*S+Math.round(ct(m.a+c*m.u-a*m.v)));.69*t[s]+.31*t[s+1]>255*ge&&(i[v][h]+=x)}}return i.map(h=>h.map((p,d)=>{let m=0,c=0;for(let u=-24;u<=24;u++){let v=Math.exp(-u*u/160);m+=v*h[Math.max(0,Math.min(g-1,d+u))],c+=v}return m/c}))}function Ve(t,o){let r=new Float32Array(S*$).fill(G*G),e=new Float32Array(S*$),g=new Float32Array(S*$);for(let i of[0,2]){let l=0,x=o[i],h=[],p=x.slice(1).map(([m,c],u)=>{let[v,_]=x[u],a=Math.hypot(m-v,c-_),s=l;return l+=a,{a:v,b:_,u:(m-v)/a,v:(c-_)/a,len:a,s0:s}}),d=Ke(t,p,l,i);for(let m of p)je(m,r,e,g,h);for(let m of h){let c=Math.sqrt(r[m]);r[m]=G*G,(c<1.1||t[2*m+1])&&Pe(t,m,e[m]*c,g[m],i,l,d)}}}function _e(t){let o=367,r=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,e=new Float32Array(S*$*2);function g(c,u,v,_,a){let s=(c-U)/H-.5,n=(u-I)/H-.5;for(let w=Math.max(0,Math.ceil(n-11));w<=Math.min($-1,n+11);w++)for(let f=Math.max(0,Math.ceil(s-11));f<=Math.min(S-1,s+11);f++){let b=(f-s)*H,y=(w-n)*H,k=b*v+y*_,M=y*v-b*_,E=1-k*k*20-M*M*64,A=1-k*k*3.45-M*M*5.4,N=2*(w*S+f);E>0&&(e[N]+=a*E*E),A>0&&(e[N+1]+=a*A*A)}}for(let[c,u]of t.entries()){let v=0,_=u.slice(1).map(([n,w],f)=>{let[b,y]=u[f],k=n-b,M=w-y,E=Math.hypot(k,M);return v+=E,{x:b,z:y,u:k/E,v:M/E,start:v-E,end:v}}),a=[132,48,138][c],s=[4.3,3.1,1.35][c];for(let n=0;n<a;n++){let w=n%9===0,f=(r()+r()+r()-1.5)*.78+(w?(n%2?1:-1)*1.13:0),b=6.283*r(),y=.51+.21*r(),k=n%2?1:-1,M=0,E=v-r()**2*s;for(let A=r()*y;A<E;A+=y+.11*(r()-.5)){for(;A>_[M].end;)M++;let N=_[M],z=A-N.start,T=c===1?0:1-O(A,.15,2.2),L=ue(A,c)+.3*T,D=f+.19*Math.sin(b+A*1.12)+.13*(r()-.5),R=mt(A,c)+L*D+k*(.068+.042*r()),X=N.x+z*N.u-R*N.v,ht=N.z+z*N.v+R*N.u;g(X,ht,N.u,N.v,(w?.72:1)*(1-O(A,E-.85,E))),k=-k}}if(c===0){for(let[n,w,f]of[[3.2,1.6,1],[7.9,2.1,-1],[12.6,1.4,1],[17.5,1.9,-1],[22.8,1.5,1]])if(!(n+w>v-1))for(let b=0;b<16;b++){let y=0,k=b%2?1:-1,M=.1*(r()-.5);for(let E=n+.3*r();E<n+w;E+=.55+.1*r()){for(;E>_[y].end;)y++;let A=_[y],N=E-A.start,z=Math.sin(Math.PI*(E-n)/w),T=mt(E,c)+f*(.5*ue(E,c)+.12+.42*z+M)+k*.07;g(A.x+N*A.u-T*A.v,A.z+N*A.v+T*A.u,A.u,A.v,.34*z),k=-k}}}}let i=new Uint8Array(e.length);for(let c=0;c<e.length;c+=2)e[c+1]&&(i[c]=Math.round(255*(1-Math.exp(-.154*e[c]))),i[c+1]=Math.round(255*(1-Math.exp(-.027*e[c+1]))));Ve(i,t);for(let c=Math.floor((11-I)/H);c<$;c++){let u=I+(c+.5)*H;for(let v=Math.floor((9-U)/H);v<(12-U)/H;v++){let _=U+(v+.5)*H,a=ce(_,u);if(!a)continue;let s=2*(c*S+v);i[s]=Math.max(i[s],Math.round(255*.73*a)),i[s+1]=Math.max(i[s+1],Math.round(255*.84*Math.sqrt(a)))}}{let c=t[1],u=0,v=0;for(let _=1;_<c.length;_++)u+=Math.hypot(c[_][0]-c[_-1][0],c[_][1]-c[_-1][1]);for(let _=1;_<c.length;_++){let[a,s]=c[_-1],n=Math.hypot(c[_][0]-a,c[_][1]-s),w=(c[_][0]-a)/n,f=(c[_][1]-s)/n,b=(k,M,E)=>Math.max(0,Math.floor((Math.min(k,k+E*n)-1-M)/H)),y=(k,M,E,A)=>Math.min(A-1,Math.ceil((Math.max(k,k+E*n)+1-M)/H));for(let k=b(s,I,f);k<=y(s,I,f,$);k++)for(let M=b(a,U,w);M<=y(a,U,w,S);M++){let E=U+(M+.5)*H-a,A=I+(k+.5)*H-s,N=Math.max(0,Math.min(n,E*w+A*f)),z=A*w-E*f,T=E*w+A*f-N,L=v+N,D=Math.hypot(z-mt(L,1),T),R=(1-O(D,.04,.27+.05*Math.sin(L*.9+1)+.03*Math.sin(L*2.7)))*(1-O(L,u-2.5,u-1.9));if(R<=0)continue;let X=2*(k*S+M);i[X]=Math.max(i[X],Math.round(255*.66*R)),i[X+1]=Math.max(i[X+1],Math.round(255*.84*Math.sqrt(R)))}v+=n}}we(t,(c,u)=>{i[2*c]=Math.max(i[2*c],Math.round(255*.66*u)),i[2*c+1]=Math.max(i[2*c+1],Math.round(255*.84*Math.sqrt(u)))}),e=null;let l=Ye(i,t),x=new _t(l,S,$,gt);x.minFilter=x.magFilter=vt,x.needsUpdate=!0;let h=new et(U,I,H*S,H*$);function p(c,u,v=0){let _=(c-U)/H-.5,a=(u-I)/H-.5,s=Math.floor(_),n=Math.floor(a);if(s<0||n<0||s>=S-1||n>=$-1)return 0;let w=(n*S+s)*2+v,f=w+2*S;return((i[w]*(1-_+s)+i[w+2]*(_-s))*(1-a+n)+(i[f]*(1-_+s)+i[f+2]*(_-s))*(a-n))/255}function d(c,u){let v=Math.max(0,Math.min(S-1.001,(c-U)/H-.5)),_=Math.max(0,Math.min($-1.001,(u-I)/H-.5)),a=Math.floor(v),s=Math.floor(_),n=4*(s*S+a)+2,w=n+4*S,f=v-a,b=_-s;return(((l[n]*(1-f)+l[n+4]*f)*(1-b)+(l[w]*(1-f)+l[w+4]*f)*b)/255-.5)*2*bt}function m(c){for(let u=1;u<$-2;u++)for(let v=1,_=4*(u*S+1)+2;v<S-2;v++,_+=4){let a=l[_]-127.5,s=l[_+4]-127.5,n=l[_+4*S]-127.5;if(a<0==s<0&&a<0==n<0)continue;let w=a<0!=s<0,f=w?a/(a-s):a/(a-n),b=U+(v+.5+(w?f:0))*H,y=I+(u+.5+(w?0:f))*H,k=d(b+.05,y)-d(b-.05,y),M=d(b,y+.05)-d(b,y-.05),E=Math.hypot(k,M);E>.02&&c(b,y,k/E,M/E)}}return{texture:x,frame:h,sample:p,edge:d,rims:m}}var bt=.36,St=(t,o)=>{let r=Math.imul(t,374761393)+Math.imul(o,668265263)|0;return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296};function nt(t,o){let r=Math.floor(t),e=Math.floor(o),g=O(t-r,0,1),i=O(o-e,0,1),l=(x,h,p)=>x+(h-x)*p;return l(l(St(r,e),St(r+1,e),g),l(St(r,e+1),St(r+1,e+1),g),i)}function Ye(t,o){let r=S*$,e=new Uint8Array(r),g=a=>.69*t[2*a]+.31*t[2*a+1]-255*ge;for(let a=0;a<r;a++)e[a]=g(a)>0?1:0;let i=new Uint8Array(r);for(let a=0;a<r;a++){if(!t[2*a+1]||i[a])continue;let s=e[a],n=[a];i[a]=1;let w=!1;for(let f=0;f<n.length;f++)for(let b of[-1,1,-S,S]){let y=n[f]+b;if(!(y<0||y>=r)){if(!t[2*y+1]){w=!0;continue}!i[y]&&e[y]===s&&(i[y]=1,n.push(y))}}if(n.length<(s?160:60)&&(s||!w))for(let f of n)e[f]=2+(s?0:1)}let l=Math.fround(bt+.3),x=Math.fround((l/H)**2),h=new Float32Array(r).fill(x),p=Math.ceil(l/H),d=a=>e[a]===1||e[a]===3,m=[];for(let a=2;a<$-2;a++)for(let s=2,n=a*S+2;s<S-2;s++,n++)if(!(!t[2*n+1]&&!t[2*n+3]&&!t[2*(n+S)+1]))for(let w of[1,S]){if(d(n)===d(n+w))continue;let f=Math.abs(g(n)),b=Math.abs(g(n+w)),y=e[n]<2&&e[n+w]<2?f/Math.max(f+b,1e-6):.5,k=s+(w===1?y:0),M=a+(w===1?0:y);for(let E=Math.max(2,Math.ceil(M-p));E<=Math.min($-3,M+p);E++){let A=(E-M)*(E-M),N=Math.sqrt(Math.max(0,p*p-A));for(let z=Math.max(2,Math.ceil(k-N)),T=E*S+z;z<=Math.min(S-3,k+N);z++,T++){let L=(z-k)*(z-k)+A;L<h[T]&&(h[T]===x&&m.push(T),h[T]=L)}}}for(let a=0;a<r;a++){let s=h[a]===x?l:Math.sqrt(h[a])*H;h[a]=d(a)?s:-s}let{ways:c,bench:u}=Ze(o),v=h.slice();for(let a=0;a<2;a++)for(let[s,n,w]of[[h,v,1],[v,h,S]])for(let f of m)n[f]=.375*s[f]+.25*(s[f-w]+s[f+w])+.0625*(s[f-2*w]+s[f+2*w]);for(let a of m)u[a]>-9&&(h[a]=.06*h[a]+.94*u[a]);for(let a of m){let s=U+(a%S+.5)*H,n=I+(Math.floor(a/S)+.5)*H;Math.abs(h[a])<l-.02&&(h[a]+=(u[a]>-9?.55:1)*(.115*(nt(s*1.55+3,n*1.55)-.5)+.085*(nt(s*3.7,n*3.7+9)-.5)+.045*(nt(s*7.3+5,n*7.3)-.5))-(u[a]>-9?.25:1)*(.045+.15*O(nt(s*.83+17,n*.83+5),.44,.7))-(u[a]>-9?.13:.05)*O(nt(s*1.9+31,n*1.9+11),.48,.86)+(u[a]>-9?.35:1)*(.05+.15*(nt(s*.31+41,n*.31+7)-.5+.45*(nt(s*.67+13,n*.67+29)-.5)))),u[a]>-9&&(h[a]=Math.max(h[a],u[a]-.045))}{let a=o[0],s=[];for(let n=1;n<a.length;n++){let[w,f]=a[n-1],[b,y]=a[n];Math.max(f,y)>7.9&&Math.min(f,y)<13.7&&s.push([w,f,b-w,y-f])}for(let n of m){let w=U+(n%S+.5)*H,f=I+(Math.floor(n/S)+.5)*H;if(f<7.9||f>13.7||w<9.2||w>11.8)continue;let b=9;for(let[k,M,E,A]of s){let N=Math.max(0,Math.min(1,((w-k)*E+(f-M)*A)/(E*E+A*A)));b=Math.min(b,Math.hypot(w-k-E*N,f-M-A*N))}let y=O(f,7.9,8.5)*(1-O(f,13.3,13.7));y>0&&(h[n]=Math.max(h[n],(.26+.025*Math.sin(f*5.1)-b)*y-(1-y)*9))}}we(o,(a,s,n,w)=>{h[a]=w?h[a]+(n-h[a])*w:Math.max(h[a],n)});let _=new Uint8Array(4*r);for(let a=0;a<r;a++)_[4*a]=t[2*a],_[4*a+1]=t[2*a+1],_[4*a+2]=Math.round(255*Math.max(0,Math.min(1,.5+h[a]/(2*bt)))),_[4*a+3]=c[a];return _}function we(t,o){let r=(x,h,p,d,m)=>{for(let c=Math.ceil(it(p));c<=it(d);c++)for(let u=Math.ceil(ct(x));u<=ct(h);u++)m(c*S+u,U+(u+.5)*H,I+(c+.5)*H)};r(.9,4.6,-2.8,.1,(x,h,p)=>{let d=.6436*h-.7654*(p+1)-2.23,m=.7654*h+.6436*(p+1);if(m<1.02||m>3)return;let c=Math.min(.67-.33*O(m,1.36,2.45)+.035*Math.sin(5.3*m+(d<0?1.2:4))-Math.abs(d),2.95-m);c>-.3&&o(x,O(c,-.16,.16),c,0)});let e=t[2],g=0,i=e.reduce((x,[h,p],d)=>d?x+Math.hypot(h-e[d-1][0],p-e[d-1][1]):0,0),l=new Map;for(let x=1;x<e.length;x++){let[h,p]=e[x-1],d=Math.hypot(e[x][0]-h,e[x][1]-p),m=(e[x][0]-h)/d,c=(e[x][1]-p)/d;g+d>i-4.2&&r(Math.min(h,h+d*m)-1.1,Math.max(h,h+d*m)+1.1,Math.min(p,p+d*c)-1.1,Math.max(p,p+d*c)+1.1,(u,v,_)=>{let a=v-h,s=_-p,n=Math.max(0,Math.min(d,a*m+s*c)),w=Math.hypot(a-n*m,s-n*c),f=l.get(u);w<1.1&&!(f&&f[0]<=w)&&l.set(u,[w,g+n,s*m-a*c])}),g+=d}for(let[x,[h,p,d]]of l){let m=O(p,i-4,i-3);if(m>0){let c=.37+.03*Math.sin(2.1*p)+.02*Math.sin(5.3*p+(d<0?1:3))-h;o(x,m*O(c,-.16,.16),c,m)}}}var Xe=(t,o)=>(.245+.055*Math.sin(t*.9+1)+.02*Math.sin(t*2.7))*(1-.54*O(t,o-10,o-3.6));function Ze(t){let o=new Float32Array(S*$).fill(G*G),r=new Uint8Array(S*$),e=new Float32Array(S*$).fill(-10),g=new Float32Array(2*S*$);for(let[i,l]of t.entries()){let x=0,h=l.reduce((p,[d,m],c)=>c?p+Math.hypot(d-l[c-1][0],m-l[c-1][1]):0,0);for(let p=1;p<l.length;p++){let[d,m]=l[p-1],c=Math.hypot(l[p][0]-d,l[p][1]-m),u=(l[p][0]-d)/c,v=(l[p][1]-m)/c,_=d+c*u,a=m+c*v,s=[u*u-v*v,2*u*v],n=Math.max(0,Math.floor(ct(Math.min(d,_)-G))),w=Math.min(S-1,Math.ceil(ct(Math.max(d,_)+G))),f=Math.max(0,Math.floor(it(Math.min(m,a)-G))),b=Math.min($-1,Math.ceil(it(Math.max(m,a)+G)));for(let y=f;y<=b;y++)for(let k=n,M=y*S+n;k<=w;k++,M++){let E=U+(k+.5)*H-d,A=I+(y+.5)*H-m,N=Math.max(0,Math.min(c,E*u+A*v)),z=(E-N*u)**2+(A-N*v)**2;if(z<G*G){let T=((1-z/(G*G))/(z+.03))**2*(i===1?O(x+N,.3,2.8):1);g[2*M]+=T*s[0],g[2*M+1]+=T*s[1]}if(z<o[M]){o[M]=z;let T=x+N;e[M]=i===1&&T>.9?Xe(T,h)-Math.hypot(A*u-E*v-mt(T,1),E*u+A*v-N+Math.max(0,T-h+2.6)):-10}}x+=c}}for(let i=0;i<r.length;i++)(g[2*i]||g[2*i+1])&&(r[i]=Math.round((.5*Math.atan2(g[2*i+1],g[2*i])/Math.PI+1)%1*255));return{ways:r,bench:e}}var Ft=(t,o,r)=>{let e=Math.imul(t,374761393)+Math.imul(o,668265263)+Math.imul(r,1274126177)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},dt=(t,o,r)=>{let e=Math.floor(t),g=Math.floor(o),i=t-e,l=o-g,x=i*i*(3-2*i),h=l*l*(3-2*l),p=(d,m,c)=>d+(m-d)*c;return p(p(Ft(e,g,r),Ft(e+1,g,r),x),p(Ft(e,g+1,r),Ft(e+1,g+1,r),x),h)};function Je(t,o){let r=.7*dt(.16*t+.077*o,.16*o-.077*t,1)+.22*dt(.61*t-.34*o,.61*o+.34*t,2)+.08*dt(.9*t+1.25*o,.9*o-1.25*t,3);return[Math.min(1,Math.max(0,(r-.5)*1.8+.5)),dt(.31*t-.2*o,.31*o+.2*t,4)]}var xt=[25.7,-.95,3.85],ye=[[24.14,-1.56,.13],[24.47,-1.93,.1],[24.33,-1.27,.08],[24.66,-1.58,.07],[23.93,-1.97,.06],[23.72,.12,.1],[23.9,-.05,.08],[23.5,-.05,.06],[23.92,.31,.05],[25.02,1.02,.09],[24.86,.9,.07],[25.27,.86,.05]],be={r:xt[2]+.2+.12+.01,slope:1.7*(1-.62)-.01};function Qe(t,o){let r=t-xt[0],e=o-xt[1],g=(.8*r+.6*e)/1.9,i=.8*e-.6*r,l=Math.atan2(i,g),x=(u,v,_)=>_*Math.exp(-(((l-u)/v)**2)),h=xt[2]+.2*Math.sin(7*l+.4)+.12*Math.sin(13*l+2)-x(1.62,.2,1.05)-x(.72,.34,.85)-x(2.8,.22,.8),p=Math.hypot(g,i)-h,d=-1/0;for(let u=0;u<ye.length;u++){let[v,_,a]=ye[u],s=t-v,n=o-_;d=Math.max(d,a*(1+.18*Math.sin(3*Math.atan2(n,s)+2*u))-Math.hypot(s,n))}let m=Math.min(1,x(1.62,.2,1)+x(.72,.34,1)+x(2.8,.22,1)),c=1.7*(1-.62*m);return Math.max(c*p,.75*d)}function to(t,o){let r=.866*t+.5*o,e=.866*o-.5*t,g=e+1.5*Math.sin(.13*r+.6)+.5*Math.sin(.41*r+.25*e),i=Math.round(g/8.4),l=Math.abs(g-8.4*i),x=Math.min(1.5,l-1.7-.62*Math.sin(.17*r+2.1*i+.9)),h=t-xt[0],p=o-xt[1],d=Math.hypot((.8*h+.6*p)/1.9,.8*p-.6*h)-be.r;return .5+.5*Math.max(-1.5,d>0&&be.slope*d>x+1e-6?x:Math.min(x,Qe(t,o)))}function eo(t,o){let r=Math.min(1,Math.max(0,(to(t,o)-.4)/.2));return r*r*(3-2*r)}var B=2.25;function Do(t,o){return .215*(.7+.5*Je(t,o)[0])*(.85+.15*eo(t,o))}var qo=1.02,Me=(t,o)=>.62*(dt(.23*t+.11*o,.23*o-.11*t,1)-.5)+.38*(dt(.61*t-.34*o,.61*o+.34*t,2)-.5);var oo=[{at:[[4.3,-.45],[5.55,-3.2],[7.4,-6.15],[9.05,-7.55]],half:.42,most:.54},{at:[[9.26,-7.75],[11.4,-7.32],[13.58,-6.88]],half:.5,most:.48},{at:[[23.3,-.45],[25.05,-1.3],[26.15,-1.58]],half:.42,most:.54}],j=t=>t.toFixed(3),ao=([t,o])=>`d_=min(d_,trailSeg(q_,vec2(${j(t[0])},${j(t[1])}),vec2(${j(o[0])},${j(o[1])})));`,so=({at:t,half:o,most:r})=>{let e=t.slice(1).map((l,x)=>ao([t[x],l])).join(""),g=t[0],i=t[t.length-1];return`  { float d_=1e3;${e} float e_=min(length(p-vec2(${j(g[0])},${j(g[1])})),length(p-vec2(${j(i[0])},${j(i[1])})));
    float w_=${j(o)}*(.70+.60*gpNoise(p*.70+17.)); float c_=1.-smoothstep(0.,w_,d_+.06*(gpNoise(p*8.5+3.)-.5));
    w=max(w,${j(r)}*c_*smoothstep(.05,1.,e_)*(.32+.68*smoothstep(.28,.70,gpNoise(p*.95+11.)+.35*(gpNoise(p*2.8+4.)-.5)))); }`},ke=de+`
float trailSeg(vec2 p,vec2 a,vec2 b){ vec2 ab=b-a; float t=clamp(dot(p-a,ab)/dot(ab,ab),0.,1.); return length(p-a-ab*t); }
float lawnWear(vec2 p){
  float w=benchWear(p);
  { vec2 d_=p-vec2(${V.at.map(j)}), r_=vec2(dot(d_,vec2(${V.along.map(j)})),dot(d_,vec2(${V.front.map(j)})));
    w=max(w,.50*(1.-smoothstep(.85,2.1,length(vec2(r_.x/${j(V.scuff.along)},(r_.y-${j(V.scuff.z)})/${j(V.scuff.front)}))+.35*(gpNoise(p*3.1+8.)-.5)))); }
  vec2 q_=p+.28*vec2(gpNoise(p*.55+31.)-.5,gpNoise(p*.55+47.)-.5)+.07*vec2(gpNoise(p*2.3+5.)-.5,gpNoise(p*2.3+13.)-.5);
${oo.map(so).join(`
`)}
  return w;
}
`;var Vo=At.has("ground"),Ee=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Te=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Ae=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function ro(t,{N:o,x0:r,z0:e,cw:g,ch:i}){let x=7.839999999999999;for(let h of[Ee,Ae,Te])for(let p=1;p<h.length;p++){let[d,m]=h[p-1],[c,u]=h[p],v=c-d,_=u-m,a=v*v+_*_,s=Math.max(0,Math.floor((Math.min(d,c)-2.8-r)/g)),n=Math.min(o-1,Math.ceil((Math.max(d,c)+2.8-r)/g)),w=Math.max(0,Math.floor((Math.min(m,u)-2.8-e)/i)),f=Math.min(o-1,Math.ceil((Math.max(m,u)+2.8-e)/i));for(let b=w;b<=f;b++){let y=e+b*i-m;for(let k=s;k<=n;k++){let M=r+k*g-d,E=Math.max(0,Math.min(1,(M*v+y*_)/a)),A=M-E*v,N=y-E*_,z=A*A+N*N;if(z>=x)continue;let T=(b*o+k)*4;t[T]=Math.max(t[T],Math.round(255*(1-tt(1.6,2.8,Math.sqrt(z)))))}}}}var tt=(t,o,r)=>{let e=Math.min(Math.max((r-t)/(o-t),0),1);return e*e*(3-2*e)};function no(t,o){let r=Math.sin(t*127.1+o*311.7)*43758.5453;return r-Math.floor(r)}function Wt(t,o,r,e=0,g=0){let{N:i,x0:l,z0:x,cw:h,ch:p}=t;function d(v,_,a,s){let n=new Int32Array(i),w=new Float64Array(i),f=Math.floor(v*a+s);for(let b=0;b<i;b++){let y=(v+b*_)*a+s,k=Math.floor(y),M=y-k;n[b]=k-f,w[b]=M*M*(3-2*M)}return{first:f,index:n,weight:w,n:n[i-1]+2}}let m=d(l,h,o,e),c=d(x,p,r,g),u=new Float64Array(m.n*c.n);for(let v=0;v<c.n;v++)for(let _=0;_<m.n;_++)u[_+v*m.n]=no(m.first+_,c.first+v);return(v,_)=>{let a=m.index[v]+c.index[_]*m.n,s=m.weight[v],n=c.weight[_],w=u[a]*(1-s)+u[a+1]*s,f=u[a+m.n]*(1-s)+u[a+m.n+1]*s;return w*(1-n)+f*n}}var Mt={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function Ne(t,o){let r=t-Mt.x,e=o-Mt.z,[g,i]=Mt.turn,l=-(r*.866+e*.5)/Math.max(Math.hypot(r,e),.01);if(l<=0)return 0;let x=Math.hypot(Math.max(Math.abs(r*g-e*i)-Mt.half[0],0),Math.max(Math.abs(r*i+e*g)-Mt.half[1],0));return tt(0,.5,l)*(1-tt(6,14,x))}function co({N:t,cw:o,ch:r,h:e},g,i,l){let x=(o+r)*.25,h=Math.max(o,r);for(let p=0,d=0;p<t;p++)for(let m=0;m<t;m++,d++){let c=l[d]-i[d],u=Math.abs(c),v=c-Math.sign(c)*Math.min(x,u*.5);if(u<2*h&&m>0&&m<t-1&&p>0&&p<t-1){let _=(e[d+1]-e[d-1])/(2*o),a=(e[d+t]-e[d-t])/(2*r),s=Math.sqrt(_*_+a*a);if(s>.001){let n=Math.max(-u,Math.min(u,(g-e[d])/s));v+=(n-v)*(1-tt(h,2*h,u))}}l[d]=Math.max(-8,Math.min(8,v))}return l}function Yo(t,o=.02,r={}){let{N:e,x0:g,z0:i,cw:l,ch:x,h}=t,p=Math.hypot(l,x),d=N=>{let z=new Float32Array(e*e);for(let T=0;T<e*e;T++)z[T]=N(T)?1e9:0;for(let T=0;T<e;T++)for(let L=0;L<e;L++){let D=T*e+L;if(!z[D])continue;let R=z[D];L>0&&(R=Math.min(R,z[D-1]+l)),T>0&&(R=Math.min(R,z[D-e]+x),L>0&&(R=Math.min(R,z[D-e-1]+p)),L<e-1&&(R=Math.min(R,z[D-e+1]+p))),z[D]=R}for(let T=e-1;T>=0;T--)for(let L=e-1;L>=0;L--){let D=T*e+L;if(!z[D])continue;let R=z[D];L<e-1&&(R=Math.min(R,z[D+1]+l)),T<e-1&&(R=Math.min(R,z[D+e]+x),L<e-1&&(R=Math.min(R,z[D+e+1]+p)),L>0&&(R=Math.min(R,z[D+e-1]+p))),z[D]=R}return z},m=d(N=>h[N]>o),c=d(N=>!(h[N]>o)),u=co(t,o,m,c),v=new Uint8Array(e*e*4);ro(v,t);let _=Wt(t,.075,.15,1.3,2.1),a=Wt(t,.17,.3,5,9),s=At.has("band")?Wt(t,.3,.3):null,n=Math.max(1,Math.round(1.12/l)),w=Math.max(1,Math.round(.65/x)),f=e+n,b=new Float32Array(f*(e+w)).fill(9),y=(N,z)=>{let T=z*f+N;return b[T]<9?b[T]:b[T]=Me(g+N*l,i+z*x)},k=(N,z)=>Math.max(-.17,Math.min(.12,.95*(y(N,z)-y(N+n,z+w))+.18*y(N,z)));for(let N=0;N<e;N++)for(let z=0;z<e;z++){let T=N*e+z,L=g+z*l,D=i+N*x,R=Math.max(z-1,0),X=Math.min(z+1,e-1),ht=Math.max(N-1,0),at=Math.min(N+1,e-1),st=(h[N*e+X]-h[N*e+R])/((X-R)*l),lt=(h[at*e+z]-h[ht*e+z])/((at-ht)*x),Lt=Math.sqrt(st*st+1+lt*lt),rt=(-st*.84+.242-lt*.485)/Lt,Q=Math.min(Math.max(1+.85*(rt/.242-1),.75),1.3);Q=1+(Q-1)*(1-Ne(L,D));let ft=.62*(_(z,N)-.5)+.38*(a(z,N)-.5);if(ft=Math.tanh(4*ft)*.5,Q*=1+.3*ft,m[T]&&(Q*=(1.08-.23*tt(2.5,9,m[T]))*(1+k(z,N)*(1-Ne(L,D)))),s){let zt=Math.hypot(15.3,5.4),It=((L-11.5)*15.3+(D- -7.7)*5.4)/(zt*zt),Fe=-5.4/zt,He=15.3/zt,jt=(L-11.5)*Fe+(D- -7.7)*He+2.5*(s(z,N)-.5),Le=tt(-1,1.5,jt)*(1-tt(4,14,jt))*tt(-.1,.1,It)*(1-tt(.92,1.12,It));Q*=1-.52*Le}let Rt=Math.min(1,Math.max(0,.5+(Q-1)/.84));v[T*4+1]=Math.round(Math.min(m[T]/6,1)*255),v[T*4+2]=Math.round(Rt*255),v[T*4+3]=Math.round((.5+u[T]/16)*255)}let M=new _t(v,e,e,gt,Dt);M.magFilter=vt,M.minFilter=vt,M.generateMipmaps=!1,M.wrapS=M.wrapT=Pt,M.flipY=!1,M.needsUpdate=!0;let E=new et(g-.5*l,i-.5*x,e*l,e*x),A=_e([io,po,ho]);return{tex:M,wear:A,uniforms:{uTurf:{value:null},uLateSun:Jt,uHourAt:Qt,uSodTile:qt,uBedTile:oe.bed,uTread:{value:A.texture},uTreadFrame:{value:A.frame},uWalkStones:{value:null},uWalkStoneBox:{value:new et(0,0,1,1)},uTreeFoot:{value:new Et(r.trunk?.[0]??-1e3,r.trunk?.[2]??-1e3)},uStoneFrame:{value:new et},uStoneHalf:{value:new Et},uHomeFrame:{value:new et},uHomeHalf:{value:new Et},uGround:{value:M},uGroundBox:{value:E}}}}function Ut(t){let o=[];for(let r=0;r+1<t.length;r++){let e=t[Math.max(r-1,0)],g=t[r],i=t[r+1],l=t[Math.min(r+2,t.length-1)],x=Math.max(1,Math.ceil(Math.hypot(i[0]-g[0],i[1]-g[1])/.8));for(let h=0;h<x;h++){let p=h/x,d=p*p,m=d*p;o.push([0,1].map(c=>.5*(2*g[c]+(-e[c]+i[c])*p+(2*e[c]-5*g[c]+4*i[c]-l[c])*d+(-e[c]+3*g[c]-3*i[c]+l[c])*m)))}}return o.push(t[t.length-1]),o}var io=Ut(Ee),po=Ut(Ae),ho=Ut(Te),Xo=xe,lo={x:[3.04,6.36],z:[.8,1.62]},fo={x:[.44,1.3],z:[.8,1.35]},ze=({x:t,z:o})=>`min(min(h_.x-(${t[0].toFixed(2)}),${t[1].toFixed(2)}-h_.x),min(${o[1].toFixed(2)}-h_.y,h_.y-${(o[0]-.4).toFixed(2)}))`,Zo=ee+`
#define WALK_REACH ${(2*bt).toFixed(3)}
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox; uniform float uLateSun,uHourAt;
${te}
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


float bedLine(vec2 p){ vec2 h_=vec2(.6436*p.x-.7654*(p.y+1.),.7654*p.x+.6436*(p.y+1.)); return max(${ze(lo)},${ze(fo)})-(.08+.05*(gpNoise(h_*4.7+19.)-.5)+.025*(gpNoise(h_*13.+3.)-.5)); }
float bedBand(vec2 p,float b){ return b-(.13+.05*(gpNoise(p*9.3+27.)-.5)); }
vec3 bedEarth(vec3 c,vec2 p){ float b_=bedLine(p); if(b_<-.05)return c;
  float l_=dot(c,vec3(.2126,.7152,.0722)), cr_=gpNoise(p*52.+5.)*.6+.4*gpNoise(p*130.+9.), cl_=smoothstep(.58,.78,gpNoise(p*27.+41.))*gpNoise(p*71.+2.);
  float in_=smoothstep(-.026,.006,b_+.022*(cr_-.5))*(1.-.40*smoothstep(-.012,.04,bedBand(p,b_)+.02*(cr_-.5)));
  return mix(c,l_*vec3(1.36,.88,.58)*(.40+.52*cr_)*(1.+1.1*cl_),in_); }
${ke}#ifndef TURF_VIBE
#define TURF_VIBE 1.
#endif




float turfMassFrom(float here,vec2 p,float soft){
  vec2 q=vec2(.80*p.x+.60*p.y,.80*p.y-.60*p.x);
  float v=here+.15*(gpNoise(q*vec2(1.1,2.3))-.5)+.09*(gpNoise(q*vec2(4.1,8.3)+3.)-.5);


  float crown_=1.-smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))), wide_=soft+.26*(1.-crown_);
  return 1.-(1.-smoothstep(.5-wide_,.5+wide_,v))*mix(.26,.94,crown_)*(1.-.62*uLateSun);
}
float turfMass(vec2 p,float soft){ return turfMassFrom(texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).a,p,soft); }

float turfAloft(vec2 p,float y){ vec2 out_=max(abs(cameraPosition.xz-uGroundBox.xy-.5*uGroundBox.zw)-.5*uGroundBox.zw,0.); float eye=cameraPosition.y-texture2D(uTurf,(cameraPosition.xz-uGroundBox.xy)/uGroundBox.zw).r, r=(cameraPosition.y-y)/max(distance(cameraPosition,vec3(p.x,y,p.y)),.01); return smoothstep(1.85,4.2,eye)*mix(mix(.30,1.,smoothstep(4.2,8.5,eye)),1.,smoothstep(.25,.80,r))*mix(1.,mix(.78,1.,smoothstep(4.2,7.5,eye)),smoothstep(.55,.95,r))*(1.-smoothstep(8.,40.,length(out_))); }


uniform sampler2D uSodTile;
vec2 sod(vec2 p,float w){


  float leaf_=1.-smoothstep(.009,.032,w), dabs_=smoothstep(.007,.016,w)*(1.-smoothstep(.026,.10,w)), lod=log2(max(w,1e-5)*${(.52*1024/Tt).toFixed(1)}); vec2 got=vec2(0.);
  if(leaf_>.01){
    vec3 a=textureLod(uSodTile,vec2(${Math.sin(B).toFixed(4)}*p.x-(${Math.cos(B).toFixed(4)})*p.y,${Math.cos(B).toFixed(4)}*p.x+${Math.sin(B).toFixed(4)}*p.y)/${Tt.toFixed(2)},lod).rgb;
    got=leaf_*(a.rb-vec2(${Ot.toFixed(3)},.5));
  }
  if(dabs_>.01){ float bend=gpNoise(p*.31+4.), some=smoothstep(.26,.60,gpNoise(p*.62+vec2(23.,7.))); vec2 b=p+1.9*(bend-.5)*vec2(${Math.sin(B+.3).toFixed(4)},${(-Math.cos(B+.3)).toFixed(4)});
    got.x+=.80*dabs_*(.35+.65*some)*(textureLod(uSodTile,vec2(${Math.sin(B+.3).toFixed(4)}*b.x-(${Math.cos(B+.3).toFixed(4)})*b.y,${Math.cos(B+.3).toFixed(4)}*b.x+${Math.sin(B+.3).toFixed(4)}*b.y)/${(Tt*4.3).toFixed(2)}+.11,lod-2.1).r-${Ot.toFixed(3)}); }
  return got;
}

float byDay(){ return 1.-smoothstep(.015,.085,uHourAt)+smoothstep(.90,.985,uHourAt); }

float standing(vec2 p){ return (1.-smoothstep(.15,.24,uHourAt)+smoothstep(.62,.74,uHourAt))*smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))); }
float greenSun(vec2 p){ return byDay()*smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))); }

vec3 poolSun(vec3 c,float day_){ return c*mix(1.,clamp(pow(.215/max(dot(c,vec3(.2126,.7152,.0722)),.02),.75),.70,1.6),day_); }


vec3 turfGreens(vec2 p){ float v=.76*gpNoise(p*.235+vec2(11.3,4.7))+.24*gpNoise(p*.61+vec2(3.,19.)); return mix(vec3(.90,.95,.96),vec3(1.05,1.02,.92),smoothstep(.30,.68,v)); }
vec3 turfSecond(vec2 p,float m){ return mix(mix(vec3(1.),mix(vec3(.66,.82,.96),vec3(.80,.89,.86),greenSun(p)),m*smoothstep(.47,.61,gpNoise(p*.155+vec2(2.6,5.1))+.10*(gpNoise(p*.9+3.)-.5))),turfGreens(p),standing(p)); }


vec3 campDusk(vec2 p,vec3 c){ float dusk_=atDusk(uHourAt); if(dusk_<.003)return c; float far_=length((p-vec2(42.45,-12.6))*vec2(1.,.62)); if(far_>7.)return c;
  return c/(1.+7.5*dusk_*(1.-smoothstep(3.2,6.4,far_+1.6*(gpNoise(p*.9+15.)-.5)))*mix(.40*turfMass(p,.10),dot(c,vec3(.2126,.7152,.0722)),.35)); }

float duskLoose(vec2 p){ return smoothstep(.27,.55,gpNoise(vec2(dot(p,vec2(${Math.cos(B).toFixed(3)},${Math.sin(B).toFixed(3)}))*.55,dot(p,vec2(${(-Math.sin(B)).toFixed(3)},${Math.cos(B).toFixed(3)}))*1.35)+27.)); }
vec3 sodDusk(vec2 p,vec3 c){ float dusk_=atDusk(uHourAt); if(dusk_<.003||c.g<c.r)return c; float l=dot(c,vec3(.2126,.7152,.0722)), loose=duskLoose(p), deep_=1.-smoothstep(.05,.20,l);
  return mix(c*(1.+dusk_*deep_*(.72+.55*loose)*smoothstep(.008,.034,l)),vec3(.34,.33,.44)*(.35+3.*l),.26*dusk_*loose*smoothstep(.040,.085,l)*deep_); }
vec3 turfAir(vec2 p,float m){ float rim=smoothstep(.42,.92,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-.75*fullNight(uHourAt)); return mix(mix(vec3(.93,.945,.90),vec3(1.,.97,.86),greenSun(p)),mix(mix(vec3(1.34,1.34,1.72),vec3(1.12,1.08,1.16),greenSun(p)),mix(vec3(.96,1.03,1.48),vec3(.94,.96,.96),greenSun(p)),m),rim); }
#ifndef TURF_THIN
#define TURF_THIN 0.
#endif

vec2 bankLie(vec2 p){ vec2 e=(p-vec2(14.,-1.))*vec2(.0357,.0588); vec2 q=vec2(atan(e.y,e.x),length(e))*22.; q=vec2(q.x-.35*q.y,1.45*q.y); return vec2(${Math.sin(B).toFixed(4)}*q.x+(${Math.cos(B).toFixed(4)})*q.y,${Math.sin(B).toFixed(4)}*q.y-(${Math.cos(B).toFixed(4)})*q.x); }
float walkEdge(vec2 p);
vec3 turfMasses(vec3 c,vec2 p,float worn,float w,vec4 lawn){
  float k=(1.-smoothstep(.55,.90,worn))*(1.-smoothstep(.55,1.9,w))*(1.-smoothstep(58.,86.,distance(cameraPosition.xz,p))); if(k<.01)return c;
  float m=turfMassFrom(lawn.a,p,.045+.16*min(w,1.)); float day_=greenSun(p); m=mix(m,1.,.82*day_);


  float close_=1.-smoothstep(.007,.017,w), edge_=TURF_THIN*smoothstep(.62,.78,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-smoothstep(.60,.80,abs(dot(normalize(p-vec2(14.,-1.)+1e-4),vec2(${Math.cos(B).toFixed(4)},${Math.sin(B).toFixed(4)}))))); vec2 leaf=vec2(0.);
  if(edge_<.99)leaf=sod(p,w); if(edge_>.01)leaf=mix(leaf,sod(bankLie(p),w),edge_); leaf.x*=1.-mix(.55,.78,TURF_THIN)*close_;
  leaf.x*=1.-.80*turfAloft(p,lawn.r);

  leaf.x*=1.+mix(1.25,.62,close_)*day_;
  leaf.x*=1.-.72*standing(p)*smoothstep(.10,.50,lawn.g)*(1.-smoothstep(.45,.80,worn))*(1.-smoothstep(.10,.34,w));
  leaf.x*=1.-.50*smoothstep(-.80,-.30,walkEdge(p)+.10*(gpNoise(p*3.1+41.)-.5));
  vec3 brush=1.+leaf.x*mix(vec3(1.55,1.30,.92),vec3(1.75,1.35,.70),m)+leaf.y*vec3(.10,.02,-.10);
  return c*mix(vec3(1.),mix(vec3(.33,.53,.50),vec3(1.33,1.39,.88)*mix(1.,.77,day_),m)*turfSecond(p,m)*turfAir(p,m)*max(brush,.12),k);
}
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  vec4 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw);
  float aloft_=turfAloft(p,lawn.r);
  float sod_=smoothstep(-.34,-.06,walkEdge(p)); worn*=sod_;
  c=poolSun(c,greenSun(p)*(1.-smoothstep(.10,.40,worn)));
  c=turfMasses(c,p,worn,pixel,lawn);
  float under=.90*smoothstep(-.45,.25,lawn.g)*smoothstep(.045,.20,lawn.r)*mix(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)),1.,.84*(1.-smoothstep(.045,.160,pixel)))*(1.-.72*smoothstep(.06,.34,worn))*(1.-.65*aloft_);
  c*=mix(vec3(1.),mix(mix(vec3(.46,.54,.50),vec3(.38,.47,.45),TURF_THIN),vec3(.58,.63,.60),smoothstep(.004,.010,pixel)),(1.-.72*smoothstep(.50,.80,length((p-vec2(14.,-1.))*vec2(.0357,.0588))))*standing(p)*mix(.85,1.,TURF_THIN)*smoothstep(-.12,.08,lawn.g)*(1.-smoothstep(.0095,.026,pixel))*(1.-smoothstep(.02,.20,worn))*(1.-aloft_));
  return c*mix(vec3(1.),mix(vec3(.35,.49,.56),vec3(.74,.79,.54),greenSun(p))-TURF_THIN*vec3(.08,.12,.11),under);
}
float gpNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.99,78.23)))*43758.55), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.99,78.23)))*43758.55), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.99,78.23)))*43758.55), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.99,78.23)))*43758.55); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }


vec2 coastPoint(vec2 xz){ return xz-.5*uGroundBox.zw/vec2(textureSize(uGround,0)); }
vec4 groundMask(vec2 xz){ return texture2D(uGround, (xz - uGroundBox.xy) / uGroundBox.zw); }


uniform sampler2D uTread;
uniform sampler2D uWalkStones; uniform vec4 uWalkStoneBox;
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

      if(rear){ c=mix(c,flecks,dirt*(.27+.55*tooth.b)); c*=1.+.39*dirt*(tooth.g-.5); c*=1.-.39*soft; }
      c*=1.-(rear?.5:.30)*tight;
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

float earthLaid=0., earthSun=1.; float strawFine=0.;


float treadHeight(vec2 p,vec2 way){ return .64*gpNoise(vec2(dot(p,way)*.85,dot(p,vec2(-way.y,way.x))*2.2)+7.)+.36*gpNoise(p*3.1+2.); }
vec3 trodEarth(vec2 p,float rim,float pressure,vec4 wash,vec4 crumbs){
  vec2 ray=vec2(.866,.500), way=p.x<0.?vec2(.12,.99):p.x>11.6&&p.y<4.?vec2(.99,-.10):normalize(mix(vec2(.80,.60),vec2(.10,1.),smoothstep(1.,6.,p.y)));
  float h=treadHeight(p,way), away=treadHeight(p+ray*.15,way)-h, core=smoothstep(.20,.95,pressure+.12*(wash.r-.5));

  vec3 earth=mix(vec3(.430,.262,.130),vec3(.735,.508,.272),smoothstep(.18,.78,.48*core+.34*(1.-h)+.16*crumbs.r))*(.93+.14*wash.r);
  earth*=1.+clamp(-1.90*away,-.24,.19)*mix(.30,1.,earthSun);

  earth*=mix(vec3(1.),vec3(1.22,1.13,.96),earthSun*smoothstep(.42,.72,gpNoise(p*.62+vec2(3.,11.))));
  earth*=mix(vec3(.68,.65,.66),vec3(1.),smoothstep(.46,.88,rim+.14*(crumbs.g-.5)));

  float creep=1.-smoothstep(.58,.94,rim+.16*(crumbs.g-.5));
  if(creep>.01){ float mound=gpNoise(p*2.3+40.); creep*=smoothstep(.64,.84,mound+.10*(crumbs.r-.5));
    if(creep>.01){ float lit=clamp(.55-2.8*(gpNoise((p+ray*.07)*2.3+40.)-mound),0.,1.)*mix(.55,1.,earthSun), nap=smoothstep(.22,.80,.55*gpNoise(p*23.+5.)+.45*gpNoise(p*57.));
      earth=mix(earth,mix(vec3(.098,.128,.030),vec3(.300,.330,.074),.52*lit+.48*nap)*mix(.72,1.,smoothstep(.15,.70,creep)),.88*smoothstep(.08,.62,creep)); } }
  return earth;
}



vec3 earthEye=vec3(0.,1.,0.);
float earthHigh=1.;
vec3 pathLots(vec2 p){ vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }

#ifndef WORN_TRAIL
#define WORN_TRAIL 1.
#endif
float walkEdge(vec2 p){ return (texture2D(uTread,(p-uTreadFrame.xy)/uTreadFrame.zw).b-.5)*WALK_REACH+WORN_TRAIL*(.060*(gpNoise(p*6.5+vec2(61.,17.))-.5)+.035*(gpNoise(p*15.+vec2(9.,44.))-.5)); }
#ifndef WALK_ROAD
#define WALK_ROAD 1.
#endif
float wornBand(vec2 p){ float r_=(texture2D(uTread,(p-uTreadFrame.xy)/uTreadFrame.zw).b-.5)*WALK_REACH; return WORN_TRAIL*smoothstep(-.35,-.02,r_+.04*(gpNoise(p*2.2+5.)-.5))*smoothstep(-.36,-.33,r_); }
vec2 walkWay(vec2 p){ float a=3.14159265*texture2D(uTread,(p-uTreadFrame.xy)/uTreadFrame.zw).a; return vec2(cos(a),sin(a)); }

vec3 walkPull(vec2 p,float size,float seed,float hair,float px,float stray){
  vec2 c=floor(p/size), mid=(c+.5)*size; vec3 h=pathLots(c+seed); vec2 way=walkWay(mid), d=p-mid-(h.xy-.5)*.24*size;
  float a=(h.z-.5)*stray, u=way.x*cos(a)-way.y*sin(a), v=way.x*sin(a)+way.y*cos(a); vec2 q=vec2(dot(d,vec2(u,v)),dot(d,vec2(-v,u)))/size;
  float t=q.x/.44, wide=(.034+.060*h.x)*sqrt(max(0.,1.-t*t))*(1.+.5*stray*sin(9.*t+6.*h.y)), k=.7*px/size+.004;
  float side=q.y+.09*stray*sin(4.*t+9.*h.z), dry=smoothstep(-.35,.95,t), streak=gpNoise(vec2(side*58.+17.*h.x,t*1.6+9.*h.y));
  return vec3(smoothstep(-k,k,wide-abs(side)+.05*hair)*smoothstep(-.10-6.*k,.10+6.*k,streak+.30-1.05*dry*dry),dot(d,vec2(.866,.5))/size,h.x*.61+h.z*.39);
}

vec2 walkSweep(vec2 p,float size,float seed,float hair,float px){
  vec2 c=floor(p/size), mid=(c+.5)*size; vec3 h=pathLots(c+seed); vec2 way=walkWay(mid), d=(p-mid)/size; float a=(h.z-.5)*.16, u=way.x*cos(a)-way.y*sin(a), v=way.x*sin(a)+way.y*cos(a); vec2 q=vec2(dot(d,vec2(u,v)),dot(d,vec2(-v,u)));
  float slot=floor(q.y/.155); if(slot<-2.||slot>1.)return vec2(0.); vec3 g=pathLots(c+seed+7.*slot+31.); float t=(q.x-(g.x-.5)*.18)/(.20+.09*g.y); if(abs(t)>1.)return vec2(0.);
  float side=q.y-(slot+.5)*.155-(g.z-.5)*.08+.007*sin(2.6*t+6.*g.x), wide=(.011+.017*g.y)*sqrt(1.-t*t), k=.7*px/size+.0015, dry=abs(t), streak=gpNoise(vec2(side*190.+17.*g.x,t*2.2+9.*g.z));
  return vec2(smoothstep(-k,k,wide-abs(side)+.012*hair)*smoothstep(-.12,.12,streak+.34-1.0*dry*dry),fract(g.x*7.+g.z*3.)); }

vec4 walkGrit(vec2 p,float cell,float some,float seed,float px){
  vec2 c=floor(p/cell); vec3 h=pathLots(c+seed); if(h.z>some)return vec4(0.); vec3 g=pathLots(c+seed+71.3);
  float r=cell*mix(.075,.185,g.x*g.x), co=cos(6.283*g.y), si=sin(6.283*g.y), k=.75*px; vec2 d=p-(c+.5+(h.xy-.5)*.40)*cell, e=vec2(co*d.x+si*d.y,co*d.y-si*d.x)*vec2(.80,1.22), s=d+vec2(.866,.5)*r*.46, f=vec2(co*s.x+si*s.y,co*s.y-si*s.x)*vec2(.84,1.20);
  float w=atan(e.y,e.x), round_=r*(1.+.12*cos(2.*w+6.*g.z)+.08*cos(3.*w+9.*h.x)), body=1.-smoothstep(round_-k,round_+k,length(e)), cast_=1.-smoothstep(r-k,r+k,length(f)), off=length(d-vec2(.866,.5)*r*.40), lit=1.-smoothstep(r*1.02-k,r*1.02+k,off), top=1.-smoothstep(r*.52-k,r*.52+k,length(d-vec2(.866,.5)*r*.30)+.10*r*sin(4.*w));
  vec3 stone=g.z<.40?vec3(.700,.560,.380):g.z<.64?vec3(.580,.510,.420):g.z<.86?vec3(.610,.440,.310):vec3(.450,.430,.420);
  return mix(vec4(vec3(.300,.190,.130),.52*cast_),vec4(stone*mix(vec3(.62,.58,.62),vec3(1.02,.99,.93),lit)*(1.+.13*top),1.),body);
}



const vec3 EARTH_GOLD=vec3(1.15,1.08,.84);
vec3 walkShade(vec2 p){ return mix(vec3(.670,.615,.705),vec3(1.),max(turfMass(p,.09),smoothstep(58.,86.,distance(cameraPosition.xz,p)))); }
vec3 walkEarth(vec2 p,float in_,float px,vec2 out_){
  vec4 brush=texture2D(uGardenBrush,vec2(p.x+.46*p.y,p.y-.42*p.x)*.83); float fine=1.-smoothstep(.004,.014,px), hair=fine*(brush.g-.5)+.4*(brush.r-.5), by_=1.-smoothstep(.008,.026,px);

  float sway=gpNoise(p*1.15+7.), inward=in_+.11*(sway-.5)+.030*hair, dry_=gpNoise(p*1.9+19.)+.12*hair;
  vec3 c=mix(vec3(.455,.300,.205),vec3(.655,.425,.232),smoothstep(-.01,.13,inward+.05*(dry_-.5))); c=mix(c,vec3(.640,.395,.285),.65*smoothstep(.52,.68,gpNoise(p*1.45+43.)+.10*hair));
  c=mix(c,vec3(.800,.590,.340),smoothstep(.09,.25,inward)*mix(.25,.95,smoothstep(.36,.60,dry_)));

  float dab=gpNoise(p*vec2(6.3,7.1)+29.)+.16*hair; c*=mix(vec3(1.),vec3(.865,.830,.830),(1.-smoothstep(.26,.46,dab))*by_); c*=mix(vec3(1.),vec3(1.10,1.085,1.04),smoothstep(.54,.74,dab)*by_);
  { float crumb=gpNoise(p*19.+3.)+.5*(gpNoise(p*47.+9.)-.5)+.12*hair, close_=1.-smoothstep(.005,.016,px); c*=mix(vec3(1.),vec3(.925,.900,.900),(1.-smoothstep(.22,.42,crumb))*close_); c*=mix(vec3(1.),vec3(1.05,1.043,1.025),smoothstep(.58,.76,crumb)*close_); }

  if(by_>.01){ vec2 cell=floor(p/.46), mid=(cell+.5)*.46; vec3 h=pathLots(cell+151.); vec2 way=walkWay(mid), d=p-mid-(h.xy-.5)*.12, q=vec2(dot(d,way)/.100,dot(d,vec2(-way.y,way.x))/.045); float r2=dot(q,q)*(1.+.35*(dab-.5));
    if(h.z<.42&&r2<2.6){ float hollow=1.-smoothstep(.25,1.15,r2), slope=dot(d,vec2(.866,.5))/.10; c*=1.+by_*smoothstep(.02,.08,in_)*(-.20*hollow*(1.+.8*slope)+.12*smoothstep(.7,1.2,r2)*(1.-smoothstep(1.3,2.4,r2))*clamp(-slope+.3,0.,1.)); } }

  float here=smoothstep(.40,.52,gpNoise(p*1.55+61.)+.10*hair), aside=1.-smoothstep(.05,.17,in_), few=max(here*mix(.80,1.,aside),mix(.34,.55,aside));
  if(by_>.01){ float mid_=by_*smoothstep(.04,.11,in_); vec2 l=walkSweep(p+.07,1.30,71.,hair,px), n=walkSweep(p+vec2(.71,.58),1.17,23.,hair,px); c*=mix(vec3(1.),l.y>.30?vec3(1.12,1.12,1.10):vec3(.94,.925,.925),l.x*mid_); c*=mix(vec3(1.),n.y>.40?vec3(1.11,1.11,1.09):vec3(.945,.93,.93),n.x*mid_); }
  if(by_*few>.01){ vec3 b=walkPull(p+.13,.135,19.,hair,px,.6); few*=.62;
     c*=mix(vec3(1.),b.z>.48?vec3(1.15,1.13,1.08):vec3(.830,.790,.815),b.x*by_*few); }

  float tread=smoothstep(.235,.285,in_+.17*(gpNoise(p*1.3+71.)-.5)+.05*(gpNoise(p*5.1+3.)-.5)+.03*hair)*smoothstep(.19,.38,gpNoise(p*.83+29.)+.10*hair); c=mix(c,vec3(.850,.655,.405),.55*tread);
  vec2 low_=(p-vec2(10.42,7.38))*mat2(.86,-.51,.51,.86)*vec2(1.9,3.7); float dip=length(low_)+.75*(gpNoise(p*3.4+7.)-.5)+.25*(gpNoise(p*9.+2.)-.5)+.12*hair; if(dip<1.2){ float in2=1.-smoothstep(.50,.88,dip); c*=mix(vec3(1.),vec3(1.10,1.09,1.06),(1.-smoothstep(1.02,1.16,dip))*(1.-in2)); c*=mix(vec3(1.),vec3(.760,.725,.755),in2)*(1.-.10*(1.-smoothstep(.10,.50,dip))); }

  c*=mix(vec3(1.),vec3(1.07,1.05,.99),earthSun*smoothstep(.44,.64,gpNoise(p*.62+vec2(3.,11.))+.12*hair));

  if(px<.013){ float seen=1.-smoothstep(.007,.013,px); vec4 k=walkGrit(p+.31,.135,.42*aside*smoothstep(.02,.05,in_),113.,px); c=mix(c,vec3(.660,.450,.262)*(.28+1.35*k.g),k.a*seen*.92);
    vec4 b=walkGrit(p+vec2(.13,.07),.29,.15*smoothstep(.06,.13,in_),211.,px); c=mix(c,vec3(.760,.590,.410)*(.42+1.02*b.g),b.a*seen*.85); }

  if(px<.0085){ float big=1.-smoothstep(.0045,.0085,px); vec4 g=walkGrit(p,.066,.05+.16*few*aside,5.,px); g.a*=big; c=mix(c,mix(c*(.35+1.15*g.g),g.rgb,.35),g.a); }
  if(px<.0042){ float small=1.-smoothstep(.0022,.0042,px); vec4 g=walkGrit(p+.017,.024,.06+.20*few,31.,px); g.a*=small; c=mix(c,c*(.45+1.10*g.g),g.a*.92);
    c*=1.+small*(.10*(brush.a-.12)+.13*(gpNoise(p*vec2(170.,190.))-.5)); }
  return c*walkShade(p);
}



#ifndef SAND_DAY
#define SAND_DAY vec3(.712,.588,.322)
#endif
vec3 earthLate(vec3 e,vec2 p,float bleach){ float patch_=gpNoise(p*.95+vec2(17.,5.))+.35*(gpNoise(p*2.7+33.)-.5);
  vec3 warm=vec3(.88,.71,.60)*mix(vec3(.86,.83,.84),vec3(1.08,1.07,1.04),smoothstep(.30,.72,patch_));

  float low_=smoothstep(.04,.12,uHourAt)*(1.-smoothstep(.26,.32,uHourAt))+smoothstep(.70,.78,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  vec3 own=e*mix(warm,vec3(1.),smoothstep(58.,86.,distance(cameraPosition.xz,p)));

  own=mix(own,vec3(.70,.575,.375)*(.78+.44*clamp(dot(e,vec3(.30,.55,.15))/.48,0.,1.4)),bleach*(1.-.55*(1.-smoothstep(.30,.72,patch_))));
  own=mix(own,vec3(dot(own,vec3(.30,.55,.15)))*vec3(1.04,.96,1.02),.48*low_)*(1.-low_*(.12+.10*(1.-smoothstep(.30,.72,patch_))));

  { float big_=gpNoise(p*.21+vec2(5.,29.)), l_=clamp(dot(e,vec3(.30,.55,.15))/.50,.30,1.5); float dmp_=smoothstep(.62,.90,gpNoise(p*.62+vec2(41.,3.))+.30*(gpNoise(p*1.9+8.)-.5)); vec3 sandAt_=mix(vec3(.40,.33,.19),SAND_DAY,max(byDay(),.5*smoothstep(.04,.10,uHourAt)*(1.-smoothstep(.17,.24,uHourAt))));
    own=mix(own,sandAt_*(.93+.12*big_)*mix(vec3(1.),vec3(.88,.85,.81),.55*dmp_)*min(pow(l_,mix(.10,l_<1.?.12:.30,byDay())),1.10),1.);
  }
  own=mix(own,vec3(dot(own,vec3(.30,.55,.15)))*vec3(1.04,.96,1.02),.48*low_)*(1.-low_*(.12+.10*(1.-smoothstep(.30,.72,patch_))));

  own*=mix(vec3(1.),vec3(1.12,1.02,.84),earthSun*smoothstep(.06,.11,uHourAt)*(1.-smoothstep(.19,.25,uHourAt)));
  return own*mix(vec3(1.),vec3(.80,.60,.50),fullNight(uHourAt)); }



float vergeLots(vec2 p){ vec2 c=floor(p/.62); vec3 h=pathLots(c+307.); if(h.z<.78)return 0.; float d=length(p-(c+.5+(h.xy-.5)*.56)*.62)*(1.+.5*(gpNoise(p*21.)-.5)); return .17*(1.-smoothstep(.02,.13,d)); }
float vergeAt(vec2 p,float edge){ edge+=vergeLots(p); float end_=1.-smoothstep(.35,1.35,length(p-vec2(23.7,-.65)));
  return smoothstep(mix(.040-mix(.09,.23,smoothstep(.32,.68,gpNoise(p*.83+47.))),-.022,end_),mix(.095,.070,end_),edge+.05*(gpNoise(p*3.3+8.)-.5)); }

float stonePress(vec2 p){
  float k=0.; vec2 cell=(p-uWalkStoneBox.xy)/.05-.5;
  for(int i=0;i<4;i++){ vec2 c=floor(cell)+vec2(i-2*(i/2),i/2)+.5; vec4 st=texture2D(uWalkStones,c*.05/uWalkStoneBox.zw); if(st.b>0.){ float r=st.b*.20, d=length(p-uWalkStoneBox.xy-c*.05-(st.rg*2.-1.)*.40); k=max(k,1.-smoothstep(r*.85,r+.34,d)); } }
  return k;
}
float vergeBare(vec2 p,float worn){ return worn+.62*(.66*gpNoise(p*9.)+.34*gpNoise(p*27.+4.)-.5); }

vec3 walkNear(vec3 turf,vec2 p,float edge,float px,out float soil){
  soil=0.; if(edge<-.30)return turf;


  { float rag_=smoothstep(.007,.020,px); if(rag_>.0){ edge+=rag_*(.085*(gpNoise(p*8.1+31.)-.5)+.045*(gpNoise(p*19.3+7.)-.5)+.05*(gpNoise(p*2.9+53.)-.5));

    vec2 q_=(p-uTreadFrame.xy)/uTreadFrame.zw, e_=vec2(.05)/uTreadFrame.zw; float b_=texture2D(uTread,q_).b; vec2 g_=vec2(texture2D(uTread,q_+vec2(e_.x,0.)).b-b_,texture2D(uTread,q_+vec2(0.,e_.y)).b-b_), n_=g_/max(length(g_),1e-6);
    float al_=dot(p,vec2(-n_.y,n_.x)), tip_=gpNoise(vec2(al_*mix(31.,17.,smoothstep(.012,.030,px)),dot(p,n_)*2.+7.))*(.55+.45*gpNoise(p*4.3+11.));
    edge-=rag_*.11*tip_*tip_; } }
  float press_=stonePress(p);
  turf*=1.-.22*smoothstep(-.27,-.06,edge)*(1.-smoothstep(.010,.030,px))*(1.-press_);
  turf*=mix(vec3(1.),vec3(1.30,1.14,.82),press_*press_);
  { float g_=byDay()*wornBand(p), l_=dot(turf,vec3(.2126,.7152,.0722)); turf*=mix(vec3(1.),vec3(1.06,1.05,1.03),.55*g_); turf*=mix(vec3(1.),vec3(1.12,1.10,1.06),WORN_TRAIL*byDay()*max(g_,.8*smoothstep(.04,.40,vergeAt(p,edge)))); }
  turf*=mix(vec3(1.),vec3(.80,.87,.94),.85*smoothstep(-.34,-.12,edge));
  float worn=vergeAt(p,edge); if(worn<.01)return turf;
  float fine=1.-smoothstep(.008,.026,px), k=.16+5.*px; vec2 e=vec2(.07,0.), g=vec2(walkEdge(p+e.xy)-walkEdge(p-e.xy),walkEdge(p+e.yx)-walkEdge(p-e.yx))/.14, out_=g/max(length(g),.05); float sun=dot(out_,vec2(.866,.500));

  float bare=mix(worn-.13,vergeBare(p,worn),fine)+fine*.16*(gpNoise(p*61.)-.5); soil=smoothstep(.5-k,.5+k,bare);
  turf*=mix(vec3(1.),vec3(1.30,1.12,.80),.75*worn*(1.-worn*.4)*(1.-.85*byDay()));
  if(soil<.004)return turf;
  turf=mix(turf,vec3(.215,.180,.085)*walkShade(p),mix(.88,.22+.38*smoothstep(.30,.75,gpNoise(p*1.7+23.)+.25*(gpNoise(p*6.3)-.5)),1.-byDay())*(1.-.75*byDay())*smoothstep(.14,.46,soil));
  float high=fine>.01?smoothstep(.5-k,.5+k,vergeBare(p+vec2(.0208,.0120),worn)):soil, lots=gpNoise(p*1.9+13.);
  vec3 c=walkEarth(p,edge,px,out_);

  float lip=4.*soil*(1.-soil); c=mix(c,vec3(.250,.165,.120),.50*lip*fine*smoothstep(.20,.60,lots));
  float shade=max(.85*clamp(1.6*(soil-high),0.,1.)*fine,(1.-smoothstep(.0,.05+.11*lots,edge+.030*(gpNoise(p*9.+3.)-.5)))*mix(.30,.92,smoothstep(.30,-.35,sun)));

  float low_=smoothstep(.06,.14,uHourAt)*(1.-smoothstep(.27,.32,uHourAt))+smoothstep(.72,.80,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  if(low_>.01){ float reach_=low_*smoothstep(.10,-.45,sun)*(.12+.20*lots), finger_=.16*(gpNoise(p*vec2(9.3,8.1)+21.)-.5)+.07*(gpNoise(p*27.+5.)-.5);
    shade=max(shade,.80*low_*(1.-smoothstep(reach_*.55,reach_,edge+finger_))*earthSun); }
  shade=max(shade,.62*fine*(1.-smoothstep(.45,1.,soil))*smoothstep(.10,.55,gpNoise(p*2.3+17.))); c*=mix(vec3(1.),vec3(.600,.565,.735),shade*mix(.45,1.,earthSun));
  float mid_=smoothstep(.05,.27,edge+.10*(gpNoise(p*1.3+91.)-.5));
  vec3 bare_=earthLate(c,p,mid_*.85);
  bare_*=mix(1.,mix(.94,1.04,smoothstep(.02,.24,edge+.06*(gpNoise(p*.9+3.)-.5))),WORN_TRAIL*byDay());
  bare_*=mix(vec3(1.),vec3(.80,.77,.74),.70*byDay()*smoothstep(.80,.98,press_));


  if(WALK_ROAD>0.){ bare_*=mix(1.,.95+.08*gpNoise(p*.55+33.)+.03*(gpNoise(p*2.1+7.)-.5),WALK_ROAD);

    { float cl_=1.-smoothstep(.006,.020,px), mid2_=smoothstep(.08,.30,edge), al_=dot(p,vec2(-out_.y,out_.x)), ac_=dot(p,out_);
      float crumb_=.55*gpNoise(p*38.+3.)+.45*gpNoise(p*91.+11.)-.5, hand_=gpNoise(p*4.6+19.)-.5;
      float scuff_=smoothstep(.70,.86,gpNoise(vec2(al_*2.2,ac_*11.)+41.))*smoothstep(.40,.70,gpNoise(p*.9+5.));
      bare_*=1.+cl_*(.11*crumb_*(1.-.45*mid2_)+.07*hand_)+.04*hand_*(1.-cl_);
      bare_*=mix(vec3(1.),vec3(1.06,1.05,1.03),.55*scuff_*cl_)*(1.+.025*mid2_*cl_); }
    float nigh_=1.-smoothstep(.012,.032,px), gr_=WALK_ROAD*nigh_*smoothstep(.80,.88,gpNoise(p*vec2(53.,47.))+.10*(gpNoise(p*9.)-.5))*mix(.30,1.,1.-smoothstep(.08,.22,edge));
    bare_*=mix(vec3(1.),gpNoise(p*31.+7.)>.5?vec3(1.10,1.09,1.07):vec3(.82,.81,.82),.60*gr_);


    if(nigh_>.01){ float flock_=smoothstep(.35,.75,gpNoise(p*2.6+61.)); for(int k_=0;k_<2;k_++){ float sz_=k_==0?.075:.17; vec2 c_=floor(p/sz_), q_=p/sz_-c_; vec3 h_=pathLots(c_+float(73+k_*29)); float dens_=mix(.30,.75,1.-smoothstep(.04,.20,edge))*mix(.35,1.,flock_); if(h_.z>dens_*(k_==0?.85:.30+.55*flock_))continue;
      vec2 o_=q_-(.25+.5*h_.xy); float r_=k_==0?.08+.20*fract(h_.z*11.3)*fract(h_.y*5.9):.12+.12*fract(h_.z*5.1), a_=6.283*fract(h_.y*3.1); o_=vec2(cos(a_)*o_.x-sin(a_)*o_.y,sin(a_)*o_.x+cos(a_)*o_.y);
      float d_=length(o_*vec2(1.,1.25+.45*fract(h_.x*3.7)))/r_*(1.+.30*(gpNoise((q_+c_)*9.+h_.xy*17.)-.5));
      float sunk_=fract(h_.x*13.)<.40?smoothstep(-.70,.30,dot(o_/r_,vec2(.70,-.70))):1.;
      float st_=(1.-smoothstep(.62,1.,d_))*sunk_, up_=clamp(dot(o_/r_,vec2(-.55,-.65)),-1.,1.), sh_=(1.-smoothstep(.55,1.08,length((o_-vec2(.24,.20)*r_)/r_)))*(1.-st_);
      vec3 tone_=mix(bare_*vec3(1.02,1.04,1.10),vec3(.70,.68,.64),fract(h_.y*7.7)<.25?.70:.40)*(.84+.40*up_)*mix(.82,1.,smoothstep(-.20,.60,up_+.4*(1.-d_)));
      bare_=mix(bare_,bare_*.80,.62*sh_*nigh_);
      bare_=mix(bare_,tone_,st_*nigh_); } } }



  { float d_=byDay(), cl2_=1.-smoothstep(.008,.022,px), band_=1.-smoothstep(.015,.085,edge+.025*(gpNoise(p*7.+3.)-.5)), mid3_=smoothstep(.13,.30,edge+.07*(gpNoise(p*1.2+19.)-.5));
    bare_*=mix(vec3(1.),vec3(1.055,1.050,1.035),.85*d_*mid3_);
    bare_*=mix(1.,.90+.10*smoothstep(.35,.65,gpNoise(p*14.+7.)),d_*band_*cl2_);
    if(cl2_*band_*d_>.01){ for(int k2=0;k2<2;k2++){ float sz2=k2==0?.045:.085; vec2 c2=floor(p/sz2), q2=p/sz2-c2; vec3 h2=pathLots(c2+float(211+k2*37)); if(h2.z>(k2==0?.75:.45)*band_)continue;
      vec2 o2=q2-(.25+.5*h2.xy); float r2=k2==0?.14+.16*fract(h2.z*9.1):.16+.12*fract(h2.z*4.3), d2=length(o2*vec2(1.,1.2+.4*fract(h2.x*5.3)))/r2*(1.+.35*(gpNoise((q2+c2)*7.+h2.xy*13.)-.5));
      float body2=1.-smoothstep(.70,1.,d2), top2=clamp(dot(o2/r2,vec2(-.60,-.62)),-1.,1.), sh2=(1.-smoothstep(.75,1.25,length((o2-vec2(.30,.22)*r2)/r2)))*(1.-body2);
      bare_=mix(bare_,bare_*.74,.65*sh2*cl2_); bare_=mix(bare_,bare_*vec3(.96,.93,.90)*mix(.66,1.12,smoothstep(-.4,.6,top2)),body2*cl2_); } }
    float g3=smoothstep(.74,.86,gpNoise(p*vec2(83.,79.))+.25*(gpNoise(p*11.)-.5)+.12*band_-.10*mid3_)*(1.-smoothstep(.004,.012,px))*d_;
    bare_*=mix(vec3(1.),gpNoise(p*47.+3.)>.5?vec3(1.12,1.11,1.08):vec3(.74,.73,.75),.70*g3); }
  { float sc_=WORN_TRAIL*byDay()*(1.-smoothstep(.0,.10,edge))*smoothstep(.55,.80,gpNoise(p*vec2(23.,19.))+.35*(gpNoise(p*61.)-.5))*(1.-smoothstep(.016,.040,px)); bare_=mix(bare_,turf,.45*sc_); }
  return mix(turf,bare_,soil);
}
float dirtSkin(vec2 p){ return .66*gpNoise(p*vec2(1.7,2.1))+.34*gpNoise(p*4.9+5.); }

vec3 lawnWorn(vec3 c,vec2 p,float px){ float w_=lawnWear(p); if(w_<.004)return c;
  float s_=.78*smoothstep(.60,1.,w_+.34*(gpNoise(p*23.+5.)-.5)+.16*(gpNoise(p*67.)-.5))*(1.-smoothstep(.075,.170,px));
  vec3 g_=c; c*=mix(vec3(1.),vec3(1.17,1.11,.93),smoothstep(0.,.55,w_)*(.50+.50*gpNoise(p*5.1+9.)));
  return s_>.002?mix(c,mix(walkEarth(p,.02+.06*w_,px,vec2(0.,1.)),g_*vec3(.78,.60,.40),.45),s_):c; }
vec3 groundDirt(vec3 c,vec2 xz,float footprint){
  c=lawnWorn(bedEarth(c,xz),xz,footprint);
  if(groundMask(xz).r<.004)return c;

  float far=smoothstep(.075,.170,footprint); vec3 close=c; float bared=0.;
  if(far<1.){ close=walkNear(c,xz,walkEdge(xz),footprint,bared); if(far<=0.){ earthLaid=bared; return close; } }
  vec2 tr=footTraffic(xz);
  if(tr.y<.002)return mix(close,c,far);
  vec2 paper=vec2(xz.x+.46*xz.y,xz.y-.42*xz.x);
  vec4 wash=texture2D(uGardenBrush,paper*vec2(.24,.41));
  vec4 crumbs=texture2D(uGardenBrush,paper.yx*vec2(.71,.86)+.13*wash.r);

  float nap=.5+.25*(crumbs.r-.5), high=.388+.45*(wash.r-.5);

  float calm=1.-smoothstep(.12,.50,footprint);
  float soil=pathEarth(tr,high), trod=pathEarth(tr,.5);
  float pressure=dot(tr,vec2(.7,.3));
  float broken=(crumbs.r-.5)*.88+(crumbs.g-.5)*.46+.39*(nap-.5);
  float middle=4.*soil*(1.-soil);


  soil=clamp(soil+middle*broken+.53*middle*(wash.b-crumbs.b),0.,1.);

  float line=max(.018,footprint*2.2), rim=trod+1.9*trod*(1.-trod)*(.70*(gpNoise(xz*vec2(1.5,1.9)+31.)-.5)+.40*(crumbs.r-.5)+.24*(crumbs.g-.5)+.20*(wash.b-crumbs.b));
  soil=mix(soil,smoothstep(.45-2.*line,.45+2.*line,rim),.90*calm);
  float dust=smoothstep(.36,.82,pressure+.16*(wash.r-.5));
  float bank=gpNoise(xz*vec2(2.6,3.9));
  float clay=smoothstep(.30,.69,.67*wash.r+.33*bank);
  vec3 pigment=mix(vec3(.55,.325,.172),vec3(.80,.545,.282),clay);
  float dry=smoothstep(.3291,.5709,bank+.19*(crumbs.g-.5));
  pigment=mix(pigment,vec3(.91,.665,.372),dry*dust*.50);
  pigment*=EARTH_GOLD;
  vec3 e=mix(vec3(.522,.365,.142),pigment,.76);
  e*=.83+.245*dust+.23*(wash.g-.5)+.14*(bank-.5);
  e+=vec3(.215,.17,.101)*(crumbs.a+.54*wash.b)+vec3(.21,.15,.08)*crumbs.b;


  float matting=smoothstep(.025,.52,tr.y+.09*broken);
  vec3 turf=c*mix(1.,.61+.78*nap,matting);
  vec3 straw=mix(turf,vec3(.54,.373,.105),.51+.32*(wash.r-.5));
  turf=mix(turf,straw,matting*(.74+.23*broken));
  turf+=vec3(.23,.155,.051)*matting*(crumbs.a+wash.b);


  float tuft=smoothstep(.30,.67,crumbs.b+.57*wash.b+.32*nap);
  turf=mix(turf,c*vec3(.86,.96,.87),tuft*matting);

  turf=mix(turf,mix(c,c*vec3(1.16,1.04,.80)+vec3(.020,.012,.0),smoothstep(.01,.30,trod+.12*(crumbs.g-.5))),.86*calm);
  e=mix(e,mix(turf,e,mix(.74,1.,calm)),1.-dust);


  vec3 sprouts=mix(c*vec3(.66,.84,.65),vec3(.45,.478,.098),crumbs.g);
  e=mix(e,sprouts,tuft*(1.-dust)*.79*(1.-calm));
  e*=1.-.23*middle*smoothstep(.33,.83,bank+.23*broken);

  if(calm>.01){ e=mix(e,trodEarth(xz,rim,pressure,wash,crumbs)*walkShade(xz),calm*smoothstep(.20,.60,soil)); }
  earthLaid=mix(bared,soil,far);
  return mix(close,mix(turf,earthLate(e,xz,0.),soil*(1.-.16*fullNight(uHourAt))),far);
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
    float straw=smoothstep(.055,.65,tr.y)*strawFine;
    float l=dot(c,vec3(.2126,.7152,.0722));
    c=mix(c,vec3(1.35*l+.095,1.02*l+.035,.46*l+.016),straw*.79);
  }
  #ifdef LOOK_PATCH

  float pv = (g.b - 0.5) * 2.0;
  c *= 1.0 + 0.42 * pv;
  c *= mix(vec3(1.0), pv < 0.0 ? vec3(0.90, 0.98, 1.14) : vec3(1.04, 1.01, 0.90), abs(pv));
  #endif

  float yellow_=c.r/max(c.g,.001); c.r=mix(c.r,c.g*(.68+.30*(yellow_-.68)),step(.68,yellow_)*smoothstep(1.04,.92,yellow_)*(1.-smoothstep(58.,86.,length(cameraPosition.xz-xz))));



  { float hue_=gpNoise(xz*.24+vec2(3.,11.))+.40*(gpNoise(xz*.61+vec2(27.,5.))-.5), k_=TURF_VIBE*mix(.45,1.,byDay())*(1.-fullNight(uHourAt)), l_=dot(c,vec3(.2126,.7152,.0722));
    c=mix(c,(l_*1.12+.035)*vec3(1.10,1.13,.50),.50*k_*smoothstep(.52,.82,hue_)*smoothstep(.16,.34,l_)); c=mix(c,l_*vec3(.62,1.06,.78),.34*k_*(1.-smoothstep(.12,.50,hue_))); }
  return c;
}
`,J=.05,kt=.4,Ct=.2;function Jo(t){let r=Math.min(...t.map(p=>p.x))-.5,e=Math.min(...t.map(p=>p.z))-.5,g=Math.ceil((Math.max(...t.map(p=>p.x))+.5-r)/J),i=Math.ceil((Math.max(...t.map(p=>p.z))+.5-e)/J),l=new Uint8Array(g*i*4),x=kt-.001;for(let p of t){let d=Math.min(Ct,p.reach??p.r*1.3),m=Math.max(0,Math.floor((p.x-x-r)/J)),c=Math.min(g-1,Math.floor((p.x+x-r)/J)),u=Math.max(0,Math.floor((p.z-x-e)/J)),v=Math.min(i-1,Math.floor((p.z+x-e)/J));for(let _=u;_<=v;_++)for(let a=m;a<=c;a++){let s=r+(a+.5)*J,n=e+(_+.5)*J,w=p.x-s,f=p.z-n;if(Math.abs(w)>x||Math.abs(f)>x)continue;let b=(_*g+a)*4,y=(M,E)=>M-E-(M<.036?.5:0),k=y(Math.hypot(w,f),d);if(l[b+2]){let M=(l[b]/255*2-1)*kt,E=(l[b+1]/255*2-1)*kt;if(y(Math.hypot(M,E),l[b+2]/255*Ct)<=k)continue}l[b]=Math.round((w/kt*.5+.5)*255),l[b+1]=Math.round((f/kt*.5+.5)*255),l[b+2]=Math.max(1,Math.min(255,Math.ceil(d/Ct*255))),l[b+3]=255}}let h=new _t(l,g,i,gt,Dt);return h.magFilter=h.minFilter=Kt,h.generateMipmaps=!1,h.flipY=!1,h.needsUpdate=!0,h.name="walk-stones",{texture:h,box:new et(r,e,g*J,i*J)}}var{abs:ut,min:W,max:pt,sqrt:Se}=Math,mo={x:2.229,z:1.014,w:1.4,d:.62},Ht=mo;function Y(t,o,r,e){let g=pt(ut(t)-r,0),i=pt(ut(o)-e,0);return Se(g*g+i*i)}function xo(t,o){let{x:[r,e],z:[g,i]}=se,l=Y(t-(r+e)*.5,o-(g+i)*.5,(e-r)*.5,(i-g)*.5),x=Y(t-Ht.x,o-Ht.z,Ht.w*.5+.045,Ht.d*.5+.048),h=Y(t-1.466,o+8.19,.94,.54),p=.02+Y(t-1.466,o+8.395,.918,.295),d=W(ut(t+1.921),ut(t-5.838)),m=.074+Y(d,o-.927,.524,.208);return W(l,x,h,p,m)}function uo(t,o,r,e){if(!e||t<-9||t>-2||r<-11||r>-5)return 0;let g=e[0]*t+e[8]*r+e[12]-1.466,i=e[2]*t+e[10]*r+e[14]+8.38,l=W(1,Y(g,i,1.04,.485)/.53);return W(0,.026-(o+e[13]))*(1-l*l*(3-2*l))}function oa(t,o,r,e,g,i,l,x){if(o>=.6)return uo(t,o,r,e);let h=g(t,r);if(h>=.25)return 0;let p=h-o,d=W(1,(.25-h)/.1),m=d*d*(3-2*d);if(i){let c=1-.54*m;for(let u=l;u<l+2;u++){let v=i.getX(u),_=i.getZ(u),a=i.getY(u);(v*x.x)**2+(_*x.z)**2>.11**2||i.setXYZ(u,v*c,a+W(0,-.016/x.y-a)*m,_*c)}}return(p-pt(.012,W(.023,p)))*m}function vo(t,o,r,e){let g=1/0;if(r&&t>-16&&t<14&&o>-19&&o<14&&(g=xo(r[0]*t+r[8]*o+r[12],r[2]*t+r[10]*o+r[14])),o>6&&o<22&&t>4&&t<17&&(g=W(g,.96*pt(0,ne(t,o)))),o<-10&&t<0&&t>-17){let i=t+7.86,l=o+19.78;g=W(g,Y(.849*i+.529*l,.529*i-.849*l,.622,2.778))}if(t>18&&t<35&&o>-10&&o<6){let i=t-26.71,l=o+2.185,x=ut(.788*i+.6157*l),h=ut(.6157*i-.788*l);g=W(g,Y(x-.882,h-.338,.112,.111),.249+Y(x,h,.954,.37))}if(t>2&&t<21&&o>-15&&o<0&&(g=W(g,Y(t-8.956,o+8.255,.109,.105),Y(t-14.102,o+7.162,.109,.105))),e&&t>34){let i=t-e.x,l=o-e.z;g=W(g,Y(i,l,.27,.75),Y(i-e.rug.f,l-e.rug.r,e.rug.halfF+.03,e.rug.halfR+.03),Y(i-e.creel.f,l-e.creel.r,.34,.34))}return g}function go(t,o){return .5+.31*Math.sin(2.32*t+2.83*o+.41*Math.sin(1.1*o-.3*t))+.19*Math.sin(4.17*t-5.16*o)}function aa(t,o,r,e,g){let i=t.attributes.position,l=t.attributes._height??t.attributes._height4,x=e?.tex?.image,h=e?.uniforms.uGroundBox.value,p=x?.data,d=x?.width,m=x?.height,c=o.x,u=o.z;return(v,_,a,s,n,w=0)=>{let f=vo(v,a,r,g),b=1/0;if(p&&_<.6){let T=(v-h.x)*d/h.z-1,L=(a-h.y)*m/h.w-1,D=Math.floor(T),R=Math.floor(L),X=T-D,ht=L-R;if(D>=0&&D<d-1&&R>=0&&R<m-1){let at=4*(D+R*d)+3,st=at+4*d,lt=p[at]+(p[at+4]-p[at])*X,Lt=p[st]+(p[st+4]-p[st])*X,rt=8-(lt+(Lt-lt)*ht)*(16/255);if(rt<2.3){if(rt<.044)return 0;let Q=re(v,a),ft=go(v,a),Rt=.075+.403*Q-(.6-.36*Q)*ft,Nt=rt-Rt;if(Nt<.133)return 0;f=W(f,Nt*(.85+.15*W(1,Nt/.75))),b=.22+.205*ft+.54*rt}else f=W(f,rt)}}if(f<.035)return 0;if(f>5.84||(f-.39)*w>.68)return 32767;let y=0,k=0;for(let T=s;T<s+n;T++){let L=i.getX(T)*c,D=i.getZ(T)*u;y=pt(y,L*L+D*D),k=pt(k,l.getX(T))}let M=Se(y),E=.367*k,A=f-.022,N=M+E,z=A<N?A/N:(A-E)/pt(1e-4,M);return b<1/0&&(k>b&&(z=W(z,b/k)),k*W(1,z)<.115)||z<.081?0:W(32767,Math.floor(z*(32767/8)))}}export{No as a,Ao as b,So as c,At as d,mt as e,ue as f,_e as g,bt as h,nt as i,Je as j,to as k,eo as l,B as m,Do as n,qo as o,Vo as p,Yo as q,io as r,po as s,ho as t,Xo as u,lo as v,fo as w,Zo as x,J as y,kt as z,Ct as A,Jo as B,mo as C,uo as D,oa as E,vo as F,go as G,aa as H};
