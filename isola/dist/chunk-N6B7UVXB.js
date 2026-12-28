import{a as ct,b as lt,k as ut,t as Te,w as Ye}from"./chunk-56UZVZ5E.js";import{p as Z,q as de,r as pe,t as Wt,u as Ae}from"./chunk-VTDWOAFN.js";import{Aa as _e,Ba as Le,Ca as $t,Fa as Se,Ja as Ft,La as Ot,Lb as Dt,Oa as je,Ra as it,Y as rt,Za as Me,_a as Ke,ba as ze,fa as Mt,g as Ie,ja as Tt,k as Ue,ka as st,l as Ve,m as Be,na as oe,o as ke,ra as At,ua as nt,x as at}from"./chunk-XK5EEZDS.js";var mt=e=>[e>>16&255,e>>8&255,e&255].map(o=>o/255),Nt=(e,o,t)=>e.map((n,f)=>n+(o[f]-n)*t),te=(e,{foot:o,deep:t,shade:n,...f})=>{let x=Object.fromEntries(["zen","high","mid","low","glow","lit","dark","rim","shore","near","mist"].map(b=>[b,mt(f[b])]));return{at:e,rake:0,tips:0,wall:[1,1,1],foot:o===void 0?Nt(x.low,x.glow,.3):mt(o),deep:t===void 0?Nt(x.high,x.zen,.4):mt(t),shade:n||f.mul,...f,...x}},Ee=[te(0,{w:0,zen:2054802,high:3110827,mid:6003386,low:11843772,glow:16769710,warm:0,lit:16638916,dark:7300736,rim:16771532,back:0,shore:5921408,near:5139838,mist:15260875,mul:[1,1,1],sat:1,lift:[0,0,0],stars:0,moon:0,fog:0,disc:0,clear:0,path:0}),te(.118,{w:1,zen:4161182,deep:9417653,high:14208942,mid:16238485,low:16760958,foot:16764794,glow:16768919,warm:.95,lit:16765600,dark:9074324,rim:16773312,back:.6,shore:7759244,near:5209996,mist:16370581,mul:[1.42,.93,.43],shade:[.6,.64,.58],wall:[1.18,1.04,1.06],sat:1.04,lift:[.004,.004,.004],stars:0,moon:0,fog:.06,disc:1,clear:.3,path:1,rake:.72,tips:.8}),te(.185,{w:1,zen:3032446,high:7039646,mid:14256784,low:16752492,glow:16754785,warm:1,lit:16355200,dark:6244220,rim:16761477,back:.92,shore:4864618,near:5723006,mist:15178376,mul:[.42,.33,.37],sat:.92,lift:[.004,.003,.007],stars:0,moon:0,fog:.07,disc:1,clear:.9,path:1}),te(.24,{w:1,zen:2241642,high:4803722,mid:10511760,low:15633526,glow:16751208,warm:.84,lit:13593736,dark:4536940,rim:16226950,back:.85,shore:3616860,near:4276080,mist:11565198,mul:[.165,.205,.3],sat:.82,lift:[.003,.003,.008],stars:.04,moon:0,fog:.06,disc:1,clear:.7,path:.5}),te(.272,{w:1,zen:1846626,deep:3557258,high:7035800,mid:12151950,low:15959663,foot:16752742,glow:16751718,warm:.8,lit:11821439,dark:3880809,rim:15765630,back:.7,shore:3156824,near:3816556,mist:11038864,mul:[.168,.206,.318],shade:[.12,.158,.27],wall:[1.42,1.08,1.16],sat:.8,lift:[.003,.003,.008],stars:.22,moon:0,fog:.06,disc:.5,clear:.45,path:.25,rake:.35,tips:.1}),te(.31,{w:1,zen:1320016,high:2242666,mid:4675722,low:10451606,glow:13994630,warm:.46,lit:6970510,dark:2895968,rim:10189730,back:.5,shore:2303822,near:2503254,mist:6251144,mul:[.078,.136,.226],sat:.74,lift:[.002,.003,.008],stars:.45,moon:0,fog:.05,disc:0,clear:.2,path:0}),te(.4,{w:1,zen:858684,high:1255244,mid:2047072,low:4019314,glow:6120584,warm:.1,lit:4610690,dark:1780044,rim:7176612,back:.2,shore:1318202,near:1583688,mist:3821424,mul:[.052,.104,.188],sat:.62,lift:[.002,.004,.009],stars:1,moon:.9,fog:.04,disc:0,clear:.45,path:.55}),te(.5,{w:1,zen:661555,deep:927046,high:1390168,mid:2050667,low:3499391,foot:5144462,glow:10730692,warm:.06,lit:8363184,dark:2045280,rim:14871524,back:.15,shore:1320515,near:1718870,mist:4878727,mul:[.096,.212,.312],shade:[.062,.142,.238],sat:.72,lift:[.002,.005,.011],stars:.9,moon:1,fog:.05,disc:0,clear:.4,path:1,rake:.5,tips:.16}),te(.53,{w:1,zen:925250,high:1519958,mid:2642031,low:5010056,glow:11123908,warm:.1,lit:9676986,dark:2373726,rim:14082010,back:.1,shore:1450815,near:1848144,mist:5600396,mul:[.07,.132,.218],sat:.64,lift:[.002,.004,.009],stars:.8,moon:1,fog:.05,disc:0,clear:.3,path:1,rake:.5,tips:.16}),te(.635,{w:1,zen:1057098,high:1915494,mid:3826307,low:8032420,glow:11973822,warm:.15,lit:8360880,dark:2767718,rim:12174546,back:.1,shore:2108496,near:2243676,mist:7506082,mul:[.088,.142,.222],sat:.64,lift:[.002,.004,.009],stars:.75,moon:.8,fog:.16,disc:0,clear:.1,path:.5}),te(.7,{w:1,zen:2506616,high:5337758,mid:10200504,low:14924212,glow:16236710,warm:.5,lit:13083576,dark:5660560,rim:15647679,back:.4,shore:5857674,near:5008774,mist:13221067,mul:[.27,.285,.37],sat:.76,lift:[.004,.005,.009],stars:.1,moon:.35,fog:.62,disc:0,clear:.2,path:.1}),te(.757,{w:1,zen:4157350,deep:7444159,high:11121615,mid:14924998,low:16501176,foot:16769974,glow:16767142,warm:.88,lit:16234416,dark:8026014,rim:16770760,back:.62,shore:8290208,near:6261400,mist:15979468,mul:[.82,.72,.62],shade:[.48,.55,.62],wall:[2.05,1.52,1.72],sat:.88,lift:[.006,.006,.01],stars:0,moon:.06,fog:.72,disc:1,clear:.75,path:.9,rake:.55,tips:.34}),te(.81,{w:1,zen:4554672,high:9615560,mid:15389624,low:16768162,glow:16770476,warm:.88,lit:16768696,dark:9669547,rim:16773842,back:.45,shore:9146283,near:6984356,mist:16507586,mul:[.9,.76,.64],sat:.96,lift:[.004,.004,.004],stars:0,moon:0,fog:.5,disc:1,clear:.7,path:1}),te(.88,{w:1,zen:3505328,high:7318986,mid:11719380,low:15787724,glow:16773320,warm:.42,lit:16773852,dark:9674938,rim:16776174,back:.12,shore:8359854,near:6263716,mist:15920344,mul:[1.03,.99,.89],sat:1,lift:[0,0,0],stars:0,moon:0,fog:.1,disc:1,clear:.3,path:.6}),te(.94,{w:.8,zen:2320546,high:4624315,mid:8961485,low:14212306,glow:16773328,warm:.1,lit:16773340,dark:9147054,rim:16775920,back:0,shore:7240862,near:5604506,mist:15657692,mul:[1.01,1,.97],sat:1,lift:[0,0,0],stars:0,moon:0,fog:.02,disc:0,clear:0,path:.1})],Q=e=>e-Math.floor(e),Pt=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e));function bo(e,o={}){e=Q(e);let t=Ee.length-1;for(;Ee[t].at>e;)t--;let n=Ee[t],f=Ee[(t+1)%Ee.length],x=t+1===Ee.length?1:f.at,b=(e-n.at)/(x-n.at),H=.5*b+.5*Pt(b);for(let q in n){if(q==="at")continue;let _=n[q],z=f[q];if(typeof _=="number")o[q]=_+(z-_)*H;else{let I=o[q]||=[0,0,0];for(let O=0;O<3;O++)I[O]=_[O]+(z[O]-_[O])*H}}return o}function se(e,o){if(o<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(o<=e[t][0]){let[n,f]=e[t-1],[x,b]=e[t];return f+(b-f)*(o-n)/(x-n)}return e.at(-1)[1]}var w0=[[0,40],[.05,21],[.09,14.2],[.14,7.4],[.185,1.9],[.205,-.4],[.25,-4.5],[.5,-14],[.715,-4.5],[.738,-.4],[.757,2.2],[.82,7.4],[.88,15],[.95,27],[1,40]],g0=[[.35,-4],[.385,-.6],[.43,4.6],[.5,10.6],[.58,14.6],[.66,15.8],[.76,15]],zo=e=>se(w0,Q(e)),ko=e=>se(g0,Q(e)),_o=(e,[o,t])=>(e=Q(e),se([[0,o-9],[.205,o],[.25,o+2],[.715,t-2],[.738,t],[.82,t+1.6],[.9,t+6],[1,t+15]],e)),Lo=(e,[o,t])=>{e=Q(e);let n=o*.45+t*.55;return se([[.35,n-7],[.385,n-5],[.58,n+4],[.76,n+13]],e)},Eo=["painting","sunset","moon","sunrise"],b0=[[0,1],[.045,0],[.095,0],[.125,.75],[.17,.55],[.2,0],[.43,0],[.5,.55],[.6,.45],[.655,0],[.738,0],[.757,.35],[.815,.7],[.88,.7],[.903,0],[.932,0],[.952,.8],[1,1]],z0=[[0,0],[.055,0],[.114,.86],[.158,.86],[.215,0],[.715,0],[.757,.86],[.88,.86],[.93,0],[1,0]],Ro=e=>se(z0,Q(e)),k0=[[0,0],[.205,0],[.25,1],[.705,1],[.74,0],[1,0]],qo=e=>se(k0,Q(e)),_0=[[0,0],[.045,0],[.1,1],[.185,1],[.235,0],[1,0]],Ho=e=>se(_0,Q(e)),L0=[[0,0],[.775,0],[.825,1],[.875,1],[.935,0],[1,0]],So=e=>se(L0,Q(e)),Mo=e=>se(b0,Q(e)),E0=[[.05,.09],[.24,.4],[.665,.735],[.905,.93]];function To(e){e=Q(e);for(let o=0;o<4;o++){let[t,n]=E0[o];if(e<t)return{from:o%4,to:o%4,k:0};if(e<n)return{from:o,to:(o+1)%4,k:Pt((e-t)/(n-t))}}return{from:0,to:0,k:0}}var ft=[{name:"sunrise",at:.757},{name:"morning",at:.845},{name:"afternoon",at:0},{name:"golden hour",at:.118},{name:"dusk",at:.272},{name:"night",at:.5}],Ao=(e,o)=>Q(o-e+.44)-.44,$o=e=>1.35+.35*Math.abs(e);function Fo({from:e,d:o,v:t=0,T:n},f){let x=Math.min(1,f/n),b=1-x;return x===1?e+o:e+t*n*x*b*b*b+o*x*x*x*(x*(6*x-15)+10)}var Re=ft.map(e=>Q(e.at-ft[0].at)).concat(1),R0=e=>{let t=f=>{let x=(f+6)%6;return(e[x+1]-e[x])/(Re[x+1]-Re[x])},n=f=>2/(1/t(f-1)+1/t(f));return f=>{let x=0;for(;x<5&&f>=Re[x+1];)x++;let b=Re[x+1]-Re[x],H=(f-Re[x])/b,q=H*H,_=q*H;return(2*_-3*q+1)*e[x]+(_-2*q+H)*b*n(x)+(3*q-2*_)*e[x+1]+(_-q)*b*n(x+1)}},q0=R0([0,1,2,3,4,5,6]),Oo=e=>{let o=q0(Q(e-ft[0].at));return o>5.5?o-6:o};var qe=[[4.579,1.861,-5.275,1.27,1.15],[5.319,1.861,-5.274,1.27,1.15],[1.216,.681,-.622,.95,.75],[1.526,2.625,-5.606,1.5,1.2],[2.086,3.725,-.666,1.45,.95],[5.848,2.265,-1.426,1.46,1.25],[-.52,3.315,.149,1.05,.7],[.55,1.896,.194,1.05,.7],[-4.314,1.608,-.7,1.05,.7],[-3.401,2.17,-7.187,1.15,.7],[-.821,1.969,-7.215,1.15,.7],[-.62,1.34,-4.83,1.1,.75],[-2.56,1.216,-7.112,1.1,.75],[-3.86,3.3,-4.7,1.6,1.1]],H0=[-.36,.19,.91],S0=[-.24,.055,-.97],M0=[-.34,.36,-.87],T0=[-.3,.46,-.83],A0=[[0,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}],[.118,{base:[.93,.725,.505],win:[1.1,.84,.5],gold:[1.3,.9,.4],lamp:.3}],[.185,{base:[.64,.5,.455],win:[.78,.5,.48],gold:[.6,.28,.12],lamp:.6}],[.225,{base:[.36,.3,.345],win:[.6,.43,.58],gold:[0,0,0],lamp:.85}],[.272,{base:[.202,.2,.294],win:[.42,.32,.56],gold:[0,0,0],lamp:1}],[.36,{base:[.134,.172,.318],win:[.22,.27,.49],gold:[0,0,0],lamp:1}],[.5,{base:[.12,.166,.322],win:[.195,.275,.49],gold:[.16,.26,.42],lamp:1}],[.64,{base:[.152,.188,.332],win:[.24,.31,.5],gold:[.12,.19,.3],lamp:1}],[.7,{base:[.56,.48,.51],win:[.62,.6,.78],gold:[0,0,0],lamp:.6}],[.757,{base:[.92,.72,.69],win:[1.04,.7,.66],gold:[1.04,.51,.41],lamp:.28}],[.845,{base:[.95,.95,.95],win:[1,1,.98],gold:[.86,.74,.5],lamp:0}],[.92,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}],[1,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}]],$0=e=>{let o=Math.hypot(...e);return e.map(t=>t/o)};function Po(e){let o=Q(e),t=(b,H)=>se(A0.map(([q,_])=>[q,H===void 0?_[b]:_[b][H]]),o),n=b=>[0,1,2].map(H=>t(b,H)),f=Math.min(1,Math.max(0,(o-.757)/.088)),x=o<.3?H0:o<.7?T0:S0.map((b,H)=>b+(M0[H]-b)*f);return{base:n("base"),win:n("win"),gold:n("gold"),lamp:t("lamp"),ray:$0(x)}}var ae=e=>{let o=String(+e.toFixed(4));return o.includes(".")?o:o+"."},Je=e=>`vec4(${e.map(ae).join(",")})`,Ze=e=>`vec3(${e.map(ae).join(",")})`,le=(e,o)=>`${e}[${o.length}](${o.join(",")})`,Ct=([e,o,t,n,f])=>{let x=(o+t)/2,b=(t-o)/2,H=(n+f)/2,q=(f-n)/2,_=.07;return e==="back"||e==="front"?[[x,H,e==="back"?Z.back-_:Z.front+_],[b,q,_]]:[[e==="east"?Z.east+_:Z.west-_,H,x],[_,q,b]]},Gt=e=>{let o=pe.filter(t=>t[0]===e).map(([,t,n,f,x])=>[t,f,n,x]);for(;o.length<5;)o.push([90,0,91,1]);return o.map(Je)},$e=[[4.14,-5.68,5.76,-4.7,.94],[4.98,-2.12,6.52,-1.22,.86],[-2.4,-6.3,-1.12,-5.54,.91],[-2.62,-.56,-1.24,.386,.747]],Fe=[[-2.14,2.8,-.22,3.225,-.8,.62],[-1.498,2.972,-.302,3.45,-2.03,.3],[-1.49,2.98,-.31,3.12,-2.03,.6]],It=-.02,Ut=[[-1.135,3.14,-2.03],[.365,.045,.29]],Xe={loft:-.1,room:.995,dais:[3.005,-3.095]},F0=pe.filter(e=>e[0]==="back").indexOf(Wt),Vt=`
uniform vec3 uRoomBase,uRoomWin,uRoomGold,uRoomRay; uniform float uRoomLamp,uRoomFire; uniform vec4 uCatHip,uCatChest,uCatHead;
const vec4 LAMP_AT[${qe.length}]=${le("vec4",qe.map(e=>Je([e[0],e[1],e[2],e[3]*e[3]])))}; const float LAMP_UP[${qe.length}]=${le("float",qe.map(e=>ae(e[4])))};
const vec3 WIN_AT[${pe.length}]=${le("vec3",pe.map(e=>Ze(Ct(e)[0])))}; const vec3 WIN_HALF[${pe.length}]=${le("vec3",pe.map(e=>Ze(Ct(e)[1])))};
const vec4 SUN_FRONT[5]=${le("vec4",Gt("front"))}; const vec4 SUN_BACK[5]=${le("vec4",Gt("back"))};
const vec4 TOP_AT[${$e.length}]=${le("vec4",$e.map(e=>Je(e.slice(0,4))))}; const float TOP_Y[${$e.length}]=${le("float",$e.map(e=>ae(e[4])))};
const vec4 STAND_AT[${Fe.length}]=${le("vec4",Fe.map(e=>Je(e.slice(0,4))))}; const vec2 STAND_Z[${Fe.length}]=${le("vec2",Fe.map(e=>`vec2(${ae(e[4])},${ae(e[5])})`))};

float hourPast(vec3 a,vec3 b){ float s=(a.y-2.72)*(b.y-2.72); if(s>=0.) return 1.; float x=mix(a.x,b.x,(2.72-a.y)/(b.y-a.y)); return smoothstep(${ae(It-.36)},${ae(It)},x); }
vec3 hourRound(vec3 q,vec3 a,vec3 b){ vec3 ab=b-a; return q-a-ab*clamp(dot(q-a,ab)/max(dot(ab,ab),.0001),0.,1.); }
float hourSunIn(vec3 q,vec3 n){

  float up_=q.y-(q.y>2.72&&q.x<${ae(Xe.loft)}?2.80:q.y>.50&&(q.x<${ae(Xe.room)}||q.x>${ae(Xe.dais[0])}&&q.z>${ae(Xe.dais[1])})?.52:.10);
  if(uCatHip.w>.5&&dot(q-uCatChest.xyz,q-uCatChest.xyz)<.25){ vec3 a=hourRound(q,uCatHip.xyz,uCatChest.xyz), b=hourRound(q,uCatChest.xyz,uCatHead.xyz); if(dot(b,b)<dot(a,a)) a=b;
    float d=length(a); n=normalize(mix(n,a/max(d,.001),(1.-smoothstep(.15,.21,d))*smoothstep(.004,.012,up_))); }
  { vec3 d=abs(q-${Ze(Ut[0])})-${Ze(Ut[1])}; if(max(d.x,max(d.y,d.z))<0.&&n.y>.70) n=normalize(mix(n,vec3(0.,1.,0.),.90)); }
  vec3 s=uRoomRay; float t=((s.z>0.?${ae(Z.front)}:${ae(Z.back)})-q.z)/s.z; if(t<-.16) return 0.; t=max(t,0.); vec3 h=q+s*t; float soft=.020+.015*t, fine=.010+.0085*t, bar_=.78*(1.-.7*smoothstep(3.,8.,t)), on=0.;
  for(int i=0;i<5;i++){ vec4 w=s.z>0.?SUN_FRONT[i]:SUN_BACK[i]; vec2 lo=smoothstep(w.xy-soft,w.xy+soft,h.xy), hi=1.-smoothstep(w.zw-soft,w.zw+soft,h.xy); float in_=lo.x*lo.y*hi.x*hi.y;
    if(in_>.003){ float c=abs(h.x-.5*(w.x+w.z)), u=w.z-w.x>1.5?min(c,abs(c-.25*(w.z-w.x))):c, v=abs(h.y-.5*(w.y+w.w)-.028); on+=in_*(1.-(s.z<0.&&i==${F0}?0.:bar_)*max(1.-smoothstep(.010,.016+fine,u),1.-smoothstep(.010,.016+fine,v))); } }
  if(on<.003) return 0.; on*=hourPast(q,h);
  for(int i=0;i<${$e.length};i++){ float up=(TOP_Y[i]-q.y)/s.y, e=.02+.03*up; if(up>.02){ vec2 p=q.xz+s.xz*up; vec4 w=TOP_AT[i]; vec2 a=smoothstep(w.xy-e,w.xy+e,p)*(1.-smoothstep(w.zw-e,w.zw+e,p)); on*=1.-.80*a.x*a.y; } }
  for(int i=0;i<${Fe.length};i++){ float to=(STAND_Z[i].x-q.z)/s.z, e=.015+.035*to; if(to>.0&&to<t){ vec2 p=q.xy+s.xy*to; vec4 w=STAND_AT[i]; vec2 a=smoothstep(w.xy-e,w.xy+e,p)*(1.-smoothstep(w.zw-e,w.zw+e,p)); on*=1.-STAND_Z[i].y*a.x*a.y; } }
  on*=mix(smoothstep(.01,.10,up_),1.,smoothstep(.4,.8,n.y));
  return on*mix(.35,1.,smoothstep(.0,.6,t))*(t<.12?1.:mix(smoothstep(-.10,.55,dot(n,s)),smoothstep(.02,.24,dot(n,s)),smoothstep(.96,.995,abs(n.y)))); }

float hourWash(float v,vec3 q){ if(v<.02) return v; float a=v+((hourNoise(q*1.3)-.5)*.10+(hourNoise(q*4.7+3.)-.5)*.045)*smoothstep(.10,.40,v)*(1.-.5*smoothstep(.70,.95,v));
  float laid=.26*smoothstep(.02,.30,a)+.30*smoothstep(.36,.48,a)+.32*smoothstep(.62,.76,a); return mix(v,laid,.62*smoothstep(.02,.20,v)); }
vec3 hourRoomLight(vec3 c,vec3 q,vec3 n){
  float near_=0., low=1.-smoothstep(.03,.34,hourLuma(c)); for(int i=0;i<${pe.length};i++){ vec3 d=max(abs(q-WIN_AT[i])-WIN_HALF[i],0.); near_=max(near_,1./(1.+dot(d,d)*7.)); }
  vec3 by=mix(uRoomBase,uRoomWin,near_*near_);
  by+=uRoomBase*low*.55*(1.-hourLuma(uRoomBase));

  if(uRoomLamp>.004){ float pool=0., fire=0., wide=0., paper=0.; for(int i=0;i<${qe.length};i++){ vec3 d=LAMP_AT[i].xyz-q; float r2=dot(d,d), r=sqrt(r2), f_=LAMP_AT[i].w/(LAMP_AT[i].w+r2*.95), k=LAMP_UP[i]*(1.95*exp(-r2/(LAMP_AT[i].w*1.20))+.42*f_*f_); paper+=exp(-r2*70.); wide+=LAMP_UP[i]/(1.+dot(d*d,vec3(.22,.70,.22)));
    if(k>.012){ float own_=smoothstep(.10,.32,r); k*=mix(1.,.34+.80*clamp((dot(n,d)+.35)/(r+.35),0.,1.),own_)*(1.-.55*own_*smoothstep(.05,.95,-d.y/max(r,.001)))*hourPast(q,LAMP_AT[i].xyz); } if(i==${qe.length-1}) fire=k; else pool+=k; }
    pool=hourWash(1.-exp(-pool*1.05),q); fire=hourWash(fire,q+7.); by+=uRoomLamp*((1.-pool)*(1.-exp(-wide*.45))*vec3(.115,.066,.028)+pool*vec3(1.20,.815,.390)+fire*mix(1.,uRoomFire,.35)*vec3(1.00,.43,.13)+min(paper,1.)*vec3(.34,.36,.26)); }
  if(uRoomGold.x+uRoomGold.z>.004) by+=uRoomGold*hourSunIn(q,n)*mix(2.5,.58,smoothstep(.05,.55,hourLuma(c)));
  return c*by; }
`;var ve=`
vec3 hourLin(vec3 c){ c=max(c,0.); return mix(pow((c+.055)/1.055,vec3(2.4)),c/12.92,vec3(lessThanEqual(c,vec3(.04045)))); }
vec3 hourPic(vec3 c){ c=max(c,0.); return mix(pow(c,vec3(1./2.4))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308)))); }
float hourLuma(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
`,O0=`
vec3 hourRound(sampler2D t,vec2 uv){ vec2 n=vec2(textureSize(t,1)),q=uv*n-.5,f=fract(q),i=q-f,f2=f*f,f3=f2*f;
  vec2 a=(1.-f)*(1.-f)*(1.-f)/6.,b=(4.-6.*f2+3.*f3)/6.,d=f3/6.,c=1.-a-b-d,lo=a+b,hi=c+d; vec4 at=vec4(i-.5+b/lo,i+1.5+d/hi)/vec4(n,n);
  return (textureLod(t,at.xy,1.).rgb*lo.x+textureLod(t,at.zy,1.).rgb*hi.x)*lo.y+(textureLod(t,at.xw,1.).rgb*lo.x+textureLod(t,at.zw,1.).rgb*hi.x)*hi.y; }
`,Zt=`
uniform vec3 uLandMul, uLandShade, uLandLift; uniform float uLandSat;
vec3 hourLand(vec3 c){ float l=hourLuma(c), most=max(c.r,max(c.g,c.b)), grey=1.-smoothstep(.22,.50,(most-min(c.r,min(c.g,c.b)))/max(most,.001)), late=1.-smoothstep(.14,.45,hourLuma(uLandMul));

  return (mix(vec3(l),c,uLandSat)*mix(uLandShade,uLandMul,smoothstep(.015,.23,l))+uLandLift*(.35+l))*(1.+late*grey*exp(-l*4.)*vec3(.80,1.05,1.35)); }
`,dt=`
float hourHash(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float hourNoise(vec3 p){ vec3 i=floor(p),u=fract(p); u=u*u*(3.-2.*u);
  return mix(mix(mix(hourHash(i),hourHash(i+vec3(1.,0.,0.)),u.x),mix(hourHash(i+vec3(0.,1.,0.)),hourHash(i+vec3(1.,1.,0.)),u.x),u.y),
             mix(mix(hourHash(i+vec3(0.,0.,1.)),hourHash(i+vec3(1.,0.,1.)),u.x),mix(hourHash(i+vec3(0.,1.,1.)),hourHash(i+1.),u.x),u.y),u.z); }



float hourTurn(vec3 v){ return atan(dot(v.xz,vec2(.789,.615)),dot(v.xz,vec2(-.615,.789)))*.15915494; }
float hourRing(float turns,float n,float drift,vec3 q){ vec3 p=vec3(turns*n+drift,q.yz),i=floor(p),u=fract(p); u=u*u*(3.-2.*u); vec2 a=vec2(i.x,i.x+1.); a+=q.x-n*floor(a/n+.5);
  return mix(mix(mix(hourHash(vec3(a.x,i.yz)),hourHash(vec3(a.y,i.yz)),u.x),mix(hourHash(vec3(a.x,i.y+1.,i.z)),hourHash(vec3(a.y,i.y+1.,i.z)),u.x),u.y),
             mix(mix(hourHash(vec3(a.x,i.y,i.z+1.)),hourHash(vec3(a.y,i.y,i.z+1.)),u.x),mix(hourHash(vec3(a.x,i.yz+1.)),hourHash(vec3(a.y,i.yz+1.)),u.x),u.y),u.z); }
`,D0=`uniform vec3 uDeep,uFoot;

vec3 hourAirAt(float e,vec3 d,vec3 sun,out float toward){
  vec3 c=mix(uFoot,uLow,min(e/2.5,1.)); c=mix(c,uMid,clamp((e-2.5)/4.,0.,1.)); c=mix(c,uHigh,clamp((e-6.5)/6.5,0.,1.)); c=mix(c,uDeep,clamp((e-13.)/10.,0.,1.)); c=mix(c,uZen,smoothstep(23.,50.,e));
  float side=dot(normalize(d.xz+1e-5),normalize(sun.xz)); toward=smoothstep(-.35,1.,side);
  c*=mix(vec3(1.),vec3(.86,.90,1.02),uHour.y*(1.-toward));
  vec3 s=normalize(vec3(sun.x,max(sun.y,-.02),sun.z)); float r2=dot(d-s,d-s), low=exp(-e/5.)*smoothstep(.70,1.,side);
  return mix(c,uGlow,uHour.y*clamp(.62*exp(-r2/.0247)+.30*exp(-r2/.147)+.30*low,0.,.94));
}
vec3 hourAir(vec3 d,vec3 sun,out float toward){ return hourAirAt(asin(clamp(d.y,0.,1.))*57.29578,d,sun,toward); }
`,Xt=`
uniform vec3 uZen,uHigh,uMid,uLow,uGlow,uLit,uDark,uRim,uShore,uHourSun,uHourMoon;
uniform vec4 uHour;
uniform vec4 uLamps;
uniform vec4 uStar;
uniform mat3 uWheel;
uniform float uDrift;
`+ve+dt+O0+`

float hourStars(vec3 d,float n,float share,float px){
  vec3 q=d*n,id=floor(q); float h=hourHash(id+7.3); if(h>share)return 0.;
  vec3 at=id+.5+.32*(vec3(hourHash(id+1.7),hourHash(id+4.1),hourHash(id+9.2))*2.-1.);
  float off=length(cross(d,normalize(at))), size=max(.00072,.62*px), k=h/share;
  float twinkle=.80+.20*sin(uLamps.w*(1.1+2.3*k)+40.*k);
  return exp(-off*off/(size*size))*mix(.25,1.,k*k*k)*twinkle*min(1.,.00072/size+.35);
}

vec2 hourOff(vec3 d,vec3 s){ vec3 f=-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]); float a=dot(d,f),b=dot(s,f); if(a<.05||b<.05)return vec2(9.);
  vec3 q=mat3(viewMatrix)*(d/a-s/b); return q.xy; }
`+D0+`
vec3 hourBrushed(vec3 d,vec3 sun,out float toward){ float e=asin(clamp(d.y,0.,1.))*57.29578, az=hourTurn(d);
  return hourAirAt(max(0.,e+(.35+.10*e)*(hourRing(az,72.,0.,vec3(0.,e*1.15,2.5))-.5+.5*(hourRing(az,210.,0.,vec3(0.,e*3.6,7.5))-.5))),d,sun,toward); }



float hourMass(sampler2D t,vec2 at,float lod){ vec3 c=hourPic(textureLod(t,at,lod).rgb); return smoothstep(-.235,-.02,c.r-c.b); }

vec2 hourPuffs(vec2 at){ float sail_=at.x; vec2 n=vec2(hourRing(sail_,126.,0.,vec3(0.,at.y*15.,2.5)),hourRing(sail_,330.,0.,vec3(0.,at.y*39.,6.5))); return 1.-abs(2.*n-1.); }

vec2 hourWay(vec3 d){
  vec3 side=normalize(vec3(d.z,0.,-d.x)), sun=normalize(uHourSun), moon=normalize(uHourMoon); float hold=uLamps.y*(1.-uHour.y);
  vec2 a=vec2(dot(sun,side),max(sun.y,-.01)-d.y*.6), b=vec2(dot(moon,side),moon.y-d.y); a/=sqrt(dot(a,a)+.012); b/=sqrt(dot(b,b)+.012); return a*(1.-hold)+b*hold; }


float hourBlue(sampler2D t,vec2 at,float lod){ vec3 c=hourPic(textureLod(t,at,lod).rgb); return c.r-c.b; }
vec2 hourInside(sampler2D t,vec2 at){ vec2 e=vec2(1./8192.,1./1024.); float lod=3.+log2(float(textureSize(t,0).x)/8192.), here=hourBlue(t,at,lod);
  vec2 g=vec2(hourBlue(t,at+vec2(7.,0.)*e,lod),hourBlue(t,at+vec2(0.,7.)*e,lod))-here; float l=length(g); if(l<.05) return vec2(0.);
  return vec2(smoothstep(.36,.90,hourLuma(hourPic(textureLod(t,at+g/l*13.*e,max(0.,lod-2.)).rgb))),smoothstep(.05,.13,l)*smoothstep(.12,.22,-hourBlue(t,at-g/l*9.*e,max(0.,lod-2.)))); }
vec4 hourForm(sampler2D t,vec2 at,vec2 to){
  float all=log2(float(textureSize(t,0).x)/4096.); vec2 deg=vec2(1./360.,1./45.);
  vec2 one=hourPuffs(at), two=hourPuffs(at+(to+vec2(0.,.7))*.6*deg), off_=(vec2(one.x+.6*one.y,one.x*.8+one.y)-.8)*vec2(1.9,1.5)*deg;
  return vec4(1.-hourMass(t,at+to*2.7*deg+off_,all+4.6),1.-hourMass(t,at+to*.9*deg+off_*.4,all+2.6),dot(one-two,vec2(1.,.45)),hourMass(t,at,all+4.)); }



const vec3 HEADS[18]=vec3[18](
  vec3(-150.,395.,112.),vec3(95.,400.,140.),vec3(-40.,505.,122.),vec3(165.,540.,104.),vec3(-165.,500.,92.),vec3(40.,590.,130.),
  vec3(-110.,390.,120.),vec3(85.,410.,118.),vec3(-15.,505.,112.),vec3(105.,520.,92.),vec3(-60.,585.,96.),vec3(20.,560.,150.),
  vec3(20.,430.,120.),vec3(-110.,455.,100.),vec3(110.,490.,92.),vec3(-20.,530.,100.),vec3(-95.,590.,96.),vec3(40.,560.,130.));
const vec3 BANKS=vec3(8030.,6590.,3850.);
vec3 hourBillow(vec2 at,vec2 to){
  float x=1e4; int bank=0; for(int i=0;i<3;i++){ float e=(fract(at.x-BANKS[i]/8192.+.5)-.5)*8192.; if(abs(e)<abs(x)){ x=e; bank=i; } }
  if(abs(x)>330.) return vec3(0.);
  float sail_=at.x; vec2 p=vec2(x,at.y*1024.);

  float big=abs(2.*hourRing(sail_,132.,0.,vec3(0.,at.y*16.5,11.5))-1.), small=abs(2.*hourRing(sail_,330.,0.,vec3(0.,at.y*41.,4.5))-1.), dry=hourRing(sail_,640.,0.,vec3(0.,at.y*64.,14.5))-.5, found=smoothstep(.36,.60,hourRing(sail_,62.,0.,vec3(0.,at.y*7.5,8.5)));
  vec2 lamp=normalize(vec2(to.x*.8,.75)); float sum=0., left=1., hollow=0., crown=0.;
  for(int j=0;j<6;j++){ vec3 h=HEADS[bank*6+j]; vec2 n=(p-h.xy)/(h.z*(.85+.30*big+.08*small)); float r=length(n), low_=smoothstep(.45,-.35,n.y/max(r,.01)), on=left*(1.-smoothstep(.975-.42*low_,1.015+.10*low_,r));
    sum+=on*max(hollow,.72*smoothstep(-.05,1.05,-dot(n,lamp))); crown+=on*(1.-hollow)*smoothstep(.62,.90,r+.35*dry)*smoothstep(.25,.75,dot(n,lamp)/max(r,.01)); left-=on; hollow=max(hollow*.9,(.25+.75*found)*exp(-max(r-1.,0.)*3.4)*smoothstep(-.35,.45,dot(n,lamp)/max(r,.01))); }
  return vec3(1.-sum/max(1.-left,.01)+.18*dry,(1.-left)*(1.-smoothstep(270.,330.,abs(x))),crown); }


vec3 hourSky(vec3 plate,vec3 soft,vec3 edge_,vec3 way,float stroke,vec4 turned,vec3 body,vec2 inside){
  vec3 d=normalize(way), sun=normalize(uHourSun), moon=normalize(uHourMoon), was=hourPic(plate), blur=hourPic(soft), rnd=hourPic(edge_);
  float px=max(length(fwidth(d)),1e-5), toward;
  vec3 air=hourBrushed(d,sun,toward); air*=1.+stroke;

  float k=smoothstep(-.170,-.030,rnd.r-rnd.b), kSoft=smoothstep(-.235,-.085,blur.r-blur.b);

  float steep=smoothstep(.030,.085,fwidth(rnd.r-rnd.b)*.00093/px)*(1.-smoothstep(.80,.97,turned.w)), light=mix(smoothstep(.36,.90,hourLuma(rnd)),1.,max(steep,(1.-smoothstep(.95,1.,turned.w))*smoothstep(.45,.53,hourLuma(rnd))*(1.-smoothstep(.12,.26,rnd.r-rnd.b))));
  light=mix(light,inside.x,inside.y);
  float dSun=length(d-sun), dMoon=length(d-moon), low=1.-smoothstep(.035,.125,d.y);

  vec2 flat_=normalize(d.xz+1e-5)-normalize(sun.xz); float near_=exp(-dot(flat_,flat_)/.050);
  float melt=uHour.w*low*near_*(1.-.75*smoothstep(.46,.62,hourRing(hourTurn(d),57.,0.,vec3(0.,d.y*95.,3.))*.72+.28*hourRing(hourTurn(d),195.,0.,vec3(0.,d.y*210.,8.)))); k*=1.-.80*melt; kSoft*=1.-.80*melt;

  float back=uHour.z*mix(.55,1.,toward), under=1.-smoothstep(.02,.20,d.y);
  float face=mix(light,mix(.10,.70,under)*(1.-.55*light)+.22*light,back);

  float own_=max(smoothstep(.03,.16,min(was.r-was.b,rnd.r-rnd.b)),smoothstep(.97,1.,turned.w));
  float turn_=(turned.x*.8+turned.y*.45)*mix(.55,1.,light)+turned.z*.12+clamp(hourLuma(was-blur)*own_,-.08,.08)*1.6, sided=mix(1.,smoothstep(.12,.55,turned.y),uHour.x), full_=smoothstep(.52,.68,turn_), bright_=smoothstep(.18,.36,turn_)*.42+full_*.58;

  float hold=uLamps.y*(1.-uHour.y), fore=smoothstep(-.55,.45,mix(dot(normalize(d.xz+1e-5),normalize(sun.xz)),dot(normalize(d.xz+1e-5),normalize(moon.xz)),hold));
  face=mix(face,face*mix(.80,.52,fore)+.07*face*smoothstep(-.10,.26,turned.z)+mix(.26,.62,fore)*bright_,uHour.x*.9); full_*=mix(.35,1.,fore);

  float dim=max(uHour.z,uLamps.y*.55), at_=mix(.30,.80,smoothstep(.15,.95,dim)), lo_=mix(.44,.08,dim), hi_=mix(.93,.50,dim), lit_=body.x+.45*(1.-smoothstep(.55,.97,turned.w)), part=.5*smoothstep(at_-.34,at_-.04,lit_)+.5*smoothstep(at_-.02,at_+.30,lit_);
  face=mix(face,max(mix(lo_,hi_,part)+mix(.10,.34,max(uHour.z,uLamps.y*.8))*body.z*part,face*full_),body.y*light*uHour.x);
  vec3 cloud=mix(uDark,uLit,face);
  cloud=mix(cloud,uRim,full_*(.16+.40*exp(-dSun*dSun/.16)*uHour.y+.34*exp(-dMoon*dMoon/.12)*uLamps.y)*uHour.x);

  float ember=uHour.y*(1.-smoothstep(-.02,.05,sun.y))*exp(-pow(max(d.y,0.)/.085,2.))*toward*toward; cloud=mix(cloud,mix(uRim,uGlow,.45),.66*ember*smoothstep(.45,.70,light));
  float edge=clamp((k-kSoft)*2.4,0.,1.);
  float close=uHour.y*exp(-dSun*dSun/.10)+uLamps.y*.95*exp(-dMoon*dMoon/.060);
  cloud=mix(cloud,uRim,sided*edge*clamp(.25*back+close,0.,.92));
  cloud=mix(cloud,uGlow,.55*uHour.y*exp(-dSun*dSun/.016));
  cloud+=mix(was-blur,max(was-blur,.07),inside.y)*.55*mix(.35,1.,hourLuma(cloud))*smoothstep(.80,1.,k)*(1.-steep)*max(own_,inside.y);


  cloud=mix(cloud,mix(uLit,uRim,.45*back),(.26+.40*max(back,close))*steep*sided);
  cloud=mix(cloud,mix(uLit,uRim,.35+.65*back),(1.-smoothstep(.55,1.,k))*.85*mix(sided,1.,min(1.,melt*2.)));
  cloud=mix(cloud,air,.34*exp(-max(d.y,0.)/.045)*uHour.x);


  vec3 open=air; float shown=1.-smoothstep(.0,.55,k);
  if(uLamps.z>.002&&d.y>0.){
    float up=smoothstep(.015,.17,d.y), many=0.; 
    vec3 w=uWheel*d, band=vec3(-0.8620,-0.4735,-0.1810); float way_=dot(w,normalize(band)), rift=smoothstep(.40,.66,hourNoise(w*vec3(7.,7.,7.)+11.)*.65+.35*hourNoise(w*19.))*exp(-way_*way_/.004), river=exp(-way_*way_/.013)*(.55+.60*hourNoise(w*6.+3.)*(.5+hourNoise(w*17.)))*(1.-.62*rift);
    many=hourStars(w,46.,.26,px)*1.35+hourStars(w.yzx,21.,.14,px*1.25)*1.9+hourStars(w.zxy,104.,.20+.22*river,px)*.60;
    open+=shown*uLamps.z*up*(many*mix(vec3(.82,.89,1.),vec3(1.,.93,.80),step(.72,hourHash(floor(w*46.))))+river*vec3(.190,.225,.250)*smoothstep(.55,1.,uLamps.z));
  }
  if(uStar.w>.002){ float off=length(d-uStar.xyz),s=max(.0017,1.3*px); open+=shown*uStar.w*(vec3(1.,.97,.88)*exp(-off*off/(s*s))+vec3(.40,.42,.46)*exp(-off/.0042)); }
  if(uLamps.y>.002&&d.y>-.01){
    vec2 q=hourOff(d,moon)/.0185; float r=length(q), on=1.-smoothstep(1.-1.2*px/.0185,1.+1.2*px/.0185,r);
    vec2 m=vec2(.83*q.x-.55*q.y,.55*q.x+.83*q.y); float seas=smoothstep(.34,.74,hourNoise(vec3(m*1.9+8.35,2.4))*.66+.34*hourNoise(vec3(m*4.7+1.3,7.5)));
    vec3 face_=mix(vec3(.995,.975,.900),vec3(.880,.888,.862),.42*seas)*(1.-.10*r*r);
    float ring=.30*exp(-dMoon*dMoon/.0021)+.17*exp(-dMoon*dMoon/.020);
    open+=uLamps.y*ring*vec3(.62,.72,.80)*(1.-.75*on);
    open=mix(open,max(face_,min(open*1.03+.10,vec3(1.))),on*min(1.,uLamps.y*1.7));
    cloud+=uLamps.y*.55*ring*vec3(.62,.70,.76);
  }
  vec3 c=mix(open,cloud,k);

  if(uLamps.x>.002&&dSun<.2){
    float size=mix(.0262,.0205,smoothstep(.0,.22,sun.y)); vec2 q=hourOff(d,sun); float on=1.-smoothstep(size-1.1*px,size+1.1*px,length(q*vec2(1.,1.+.09*(1.-smoothstep(0.,.05,sun.y)))));
    vec3 disc=mix(mix(vec3(1.,.69,.44),vec3(1.,.925,.68),smoothstep(-size,size*.8,q.y)),vec3(1.,.975,.84),smoothstep(.02,.20,sun.y));
    disc=max(disc,mix(uGlow,vec3(1.,.985,.88),.72));
    float veil=clamp(1.-.46*smoothstep(.15,.95,k),0.,1.);
    c=mix(c,uGlow+vec3(.03,.05,.05),uLamps.x*.72*exp(-dSun*dSun/.0030)*(.25+.75*veil));
    c=mix(c,disc,min(1.,uLamps.x*1.9)*on*veil);
  }

  if(d.y<.036){
    float az=hourTurn(d), e=d.y, soft=max(1.2*px,.0006);
    float three=.0085+.0185*smoothstep(.25,.85,hourRing(az,17.,0.,vec3(0.,1.5,.5)))*hourRing(az,47.,0.,vec3(0.,4.5,.5))+.0032*hourRing(az,133.,0.,vec3(0.,9.5,.5))+.0006*hourRing(az,900.,0.,vec3(0.,3.5,.5));
    float two=.0040+.0105*hourRing(az,31.,0.,vec3(0.,1.5,.5))*hourRing(az,82.,0.,vec3(0.,4.5,.5))+.0032*hourRing(az,170.,0.,vec3(0.,9.5,.5))+.0008*hourRing(az,1194.,0.,vec3(0.,3.5,.5));
    float one=.0014+.0066*pow(hourRing(az,50.,0.,vec3(40.,2.5,.5)),2.)+.0014*hourRing(az,377.,0.,vec3(0.,6.5,.5))+.0010*hourRing(az,1634.,0.,vec3(0.,8.5,.5));
    vec3 lit_=uGlow*(.35*uHour.y*exp(-dSun*dSun/.02)); float foot_=1.-smoothstep(.0,.006,e);
    c=mix(c,mix(mix(uShore,uLow,.70)+lit_*.6,uFoot,.5*(1.-smoothstep(.002,.018,e))),(1.-smoothstep(three-soft,three+soft,e))*.92);
    c=mix(c,mix(uShore,uLow,.42)+lit_*.5+(uFoot-uShore)*.16*foot_,1.-smoothstep(two-soft,two+soft,e)); c=mix(c,mix(mix(uShore,uLow,.10)+lit_*.25,uLow,.42*(1.-smoothstep(-.0005,.0030,e))),1.-smoothstep(one-soft,one+soft,e));
  }
  c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
  return hourLin(c);
}
`,Bt=e=>`vec3(${[e>>16,e>>8&255,e&255].map(o=>(o/255).toFixed(4)).join(",")})`,W0=`float hourDomeLuma(float t){ vec3 c=${Bt(Te[0][1])};
${Te.slice(1).map(([e,o],t)=>`  c=mix(c,${Bt(o)},clamp((t-${Te[t][0].toFixed(2)})/${(e-Te[t][0]).toFixed(2)},0.,1.));`).join(`
`)}
  return hourLuma(c); }
`;function he(e,o,t,n=o){if(e.split(o).length!==2)throw new Error("hours: the shader has changed at: "+n.slice(0,70));return e.replace(o,()=>t)}var N0="sampledDiffuseColor.rgb=paintedSun(vSkyDirection,cloudWash(skyJoin(c,suv),vv),uSkyShift);",P0="diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);",Jt=`#include <colorspace_fragment>
 gl_FragColor.a=0.;`,xt=.3105,C0=[.139,.13,.184],jt="vec2 suv = skySway(vec2(vMapUv.x, vv));",Kt="vec4 sampledDiffuseColor = texture2D(map,suv);",G0="vec3 soft=texture2D(map,suv,1.55).rgb;";function Yo(e,o){let t=e.fragmentShader,n=t.indexOf(jt),f=t.indexOf(Kt);if(n<0||f<n)throw new Error("hours: the shader has changed at: "+jt);let x=t.slice(n,f);t=t.slice(0,n)+`float sails=step(${xt},vv), haze_=(1.-smoothstep(0.,vv>${xt}?.026:.012,abs(vv-${xt})))*clamp(abs(fract(uDrift+.5)-.5)*120.,0.,1.); vec2 gx=dFdx(vec2(vMapUv.x,vv)),gy=dFdy(vec2(vMapUv.x,vv)),suv=seatUv(vMapUv.x+uDrift*sails,vv);
         `+t.slice(f),t=he(t,Kt,"vec4 sampledDiffuseColor=textureGrad(map,suv,gx,gy); vec3 edge_=hourRound(map,suv);"),t=he(t,G0,"vec3 soft=textureGrad(map,suv,gx*2.93,gy*2.93).rgb;"),t=he(t,N0,`const vec3 haze=vec3(${C0}); vec3 out_=textureGrad(map,suv,gx*18.4,gy*18.4).rgb; out_=mix(out_,haze,haze_); c=mix(c,haze,haze_); edge_=mix(edge_,haze,haze_);
         vec2 way_=hourWay(normalize(vSkyDirection)); vec4 form_=uHour.x>0.?hourForm(map,suv,way_):vec4(0.); vec3 hour=hourSky(cloudWash(skyJoin(c,suv),vv),cloudWash(skyJoin(out_,suv),vv),cloudWash(skyJoin(edge_,suv),vv),vSkyDirection,0.,form_,uHour.x>0.?hourBillow(suv,way_):vec3(0.),uHour.x>0.?hourInside(map,suv):vec2(0.));
         if(uHour.x<.999){ vec2 own=seatUv(vMapUv.x,vv); vec3 day=textureGrad(map,own,gx,gy).rgb; day+=clamp(day-textureGrad(map,own,gx*2.93,gy*2.93).rgb,-.085,.085)*.62*smoothstep(-.25,.06,day.r-day.b)*smoothstep(.27,.37,vv);
           hour=mix(paintedSun(vSkyDirection,cloudWash(skyJoin(day,own),vv),uSkyShift),hour,uHour.x); }
         sampledDiffuseColor.rgb=hour;`);let b="void main() {";t=he(t,b,`vec2 seatUv(float u_,float vv){
${x.replaceAll("vMapUv.x","u_")}
 return suv; }
${b}`),e.fragmentShader=Xt+t,o&&(e.fragmentShader=he(e.fragmentShader,"#include <colorspace_fragment>",Jt))}function Zo(e){e.fragmentShader=Xt+W0+he(e.fragmentShader,P0,`vec3 day=domeBlue(1.0-vUv.y,gl_FragCoord.xy);
   float mark=hourLuma(hourPic(day))-hourDomeLuma(1.0-vUv.y);
   diffuseColor.rgb=mix(day,hourSky(vec3(.02,.10,.30),vec3(.02,.10,.30),vec3(.02,.10,.30),vDomeDirection,.9*mark,vec4(0.),vec3(0.),vec2(0.)),uHour.x);`),e.fragmentShader=he(e.fragmentShader,"#include <colorspace_fragment>",Jt)}var I0=[["if (uShOn > 0.5) {","if (uShOn > 0.01) {"],["col *= 1.0 + ripple;",`col *= 1.0 + ripple;
      if(uHour.x>.01){ vec2 run=vWorld.xz-wd*uTime*3.1, over=vec2(dot(run,wd),dot(run,vec2(-wd.y,wd.x))); float gust=vnoise(over*vec2(.021,.0125)+uTime*.016), paw=smoothstep(.54,.70,gust)*smoothstep(4.,16.,d)*(1.-smoothstep(500.,1100.,d));
        if(paw>.003){ float fine=vnoise(vec2(across*.55-uTime*.9,depth*2.6-uTime*1.3)), broad=vnoise(vec2(across*.16-uTime*.5,depth*.62-uTime*.7)), show=mix(broad,fine,VIS(.38,depthPx)); col=mix(col,mix(uLakeNear,uLakeFar,.35+.30*show),.42*paw*(.55+.9*show)*uHour.x); } }`],["litSun = sum / float(n);","litSun = mix(1.0, sum / float(n), uShOn);"],["smoothstep(0.0, 900.0, d));",`smoothstep(0.0, 900.0, d));
      base=mix(base,mix(uLakeNear,uLakeFar,smoothstep(20.,900.,d)),uHour.x);`],["vec3 refl = textureLod(tDiffuse, vec2(st.x, min(st.y - 0.5 * vs, yTop)), lod).rgb * 0.5;","vec4 seen = textureLod(tDiffuse, vec2(st.x, min(st.y - 0.5 * vs, yTop)), lod) * 0.5;"],["refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop)), lod).rgb * 0.3;","seen += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop)), lod) * 0.3;"],["refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop)), lod).rgb * 0.2;",`seen += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop)), lod) * 0.2;
      vec3 refl = mix(seen.rgb,hourLand(seen.rgb),clamp(seen.a,0.,1.));`],["refl = mix(vec3(rl), refl, 0.84) * vec3(0.94, 0.97, 1.02);","refl = mix(vec3(rl), refl, mix(.84,1.06,uHour.x)) * mix(vec3(0.94, 0.97, 1.02),vec3(1.17,1.16,1.16),uHour.x);"],["refl += max(mix(0.28, 0.19, solid) - rl2, 0.0);","refl += max(mix(0.28, 0.19, solid)*uLake.x - rl2, 0.0);"],["vec3 glow = mix(vec3(0.680, 0.620, 0.550), refl, 0.25);","vec3 glow = mix(mix(vec3(0.680, 0.620, 0.550),uLakeGlow,uHour.x), refl, mix(.25,.62,uHour.x));"],["col = mix(col, meltTo, smoothstep(1400.0, 2500.0, d));","col = mix(col, mix(mix(meltTo,uLakeGlow,uHour.x),refl,.72*uHour.x), smoothstep(1400.0, 2500.0, d));"],["float cloudStrokes = 1.0;","float cloudStrokes = 1.0 - uHour.x;"],["/ 0.47), 0.72 * open * (1.0 - 0.75 * peach));","/ 0.47), 0.72 * open * (1.0 - 0.75 * peach) * (1.0 - uHour.x));"],["vec3 sandW=lakeBed(vWorld.xz,.045+.17*max(coast,0.)+.016*coast*coast,slant,litSun,uTime,bent,floorX,floorY);",`vec3 sandW=lakeBed(vWorld.xz,.045+.17*max(coast,0.)+.016*coast*coast,slant,litSun,uTime,bent,floorX,floorY);
        sandW=mix(sandW,hourPic(hourLand(hourLin(sandW))),uHour.x);`],["transmission=.92*tide*","transmission=.92*(1.-uHour.x)*tide*"],["col=mix(col,vec3(.79,.79,.73)*mix(","col=mix(col,mix(vec3(1.),uLakeFoam,uHour.x)*vec3(.79,.79,.73)*mix("],["col += glaze * (vec3(","col += uLake.x * glaze * (vec3("],["col+=nearRipple*(vec3(","col+=uLake.x*nearRipple*(vec3("],["col += vec3(.058,.051,.037)*wash;","col += uLake.x*vec3(.058,.051,.037)*wash;"],["back_ = vec3(.735,.800,.820);","back_ = mix(uLakeFoam,uLakeGlow,.35); back_ = mix(vec3(.735,.800,.820),back_+uLakeSpark*.42*pow(max(1.-dot(back_,vec3(.299,.587,.114)),0.),2.),uHour.x);"],["col = mix(col, vec3(0.816,0.792,0.741), streak","col = mix(col, mix(vec3(0.816,0.792,0.741),uLakeGlow,uHour.x), streak"],["smoothstep(0.8, 1.9, ang)","smoothstep(mix(.8,.2,uHour.x), mix(1.9,.9,uHour.x), ang)"],["* smoothstep(0.0, 0.08, Ls.y)","* mix(smoothstep(0.0, 0.08, Ls.y),1.,uHour.x)*uLake.y"],["float likely = exp(","float likely = uLake.y*exp("],["col = mix(col, vec3(1.0, 0.93, 0.76), uGlitter.z * pr + uGlitter.w * glint);",`if(uHour.x<.01) col=mix(col,vec3(1.0,0.93,0.76),uGlitter.z*pr+uGlitter.w*glint);
        else {

          vec2 eye_=vWorld.xz-cameraPosition.xz, g_=vec2(dot(eye_,vec2(-gn.y,gn.x)),dot(eye_,gn)); float off=degrees(atan(g_.x,max(g_.y,.001))), dep=max(ang,.04), rows=log2(dep/.10)*5.2+.10*sin(off*.5+uTime*.16), road=0., px_=max(fwidth(rows),1e-4);
          for(int i=0;i<2;i++){ float r=rows+float(i)*.5, id=floor(r)+float(i)*57., k1=hash(vec2(id,3.1)), long_=mix(.8,2.4,k1)*(.62+.42*dep), u=off/long_+9.*hash(vec2(id,7.7))+uTime*(.05*k1-.02), cell=floor(u), a1=hash(vec2(cell,id)), a2=hash(vec2(cell+4.3,id*1.7)), a3=hash(vec2(cell*1.3,id+8.1));
            float wide_=1.25+.62*dep, env=exp(-off*off/(wide_*wide_)), blink=.72+.28*sin(uTime*(.5+.9*a2)+40.*a3), at_=abs(fract(u)-.5)/mix(.24,.47,a2), thick=mix(.10,.24,a3)*mix(1.,.62,smoothstep(.8,5.,dep))*sqrt(max(0.,1.-at_*at_));
            road=max(road,clamp((thick-abs(fract(r)-.5))/px_+.5,0.,1.)*step(at_,.999)*step(a1,env*mix(1.35,.95,smoothstep(.6,6.,dep)))*blink*(.70+.30*env)); }
          float sheen=exp(-off*off/(4.+8.*dep))*mix(.62,.24,smoothstep(.3,5.,dep));
          col=mix(col,uLakeSpark,clamp((sheen*(1.-.6*road)+.92*road)*uLake.y*uHour.x*litSun*step(0.,g_.y),0.,.95));
        }`],["col+=mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)","col+=uLake.x*mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)"]],U0=`uniform vec4 uHour, uLake; uniform vec3 uLakeNear,uLakeFar,uLakeGlow,uLakeSpark,uLakeFoam;
`+ve+Zt+dt,Xo=e=>U0+I0.reduce((o,[t,n])=>he(o,t,n),e),Jo=`uniform mat4 uUnproject,uTurn; varying vec2 vUv; varying vec3 vRay;
void main(){ vUv=uv; vec4 q=uUnproject*vec4(position.xy,1.,1.); vec3 r=q.xyz/q.w; vRay=mat3(uTurn)*(r/-r.z); gl_Position=vec4(position.xy,0.,1.); }
`,B=e=>{let o=String(+e.toFixed(4));return o.includes(".")?o:o+"."},X={front:{at:[2.229,1.146],r:.104},rear:{at:[1.466,1.622],r:.118,foot:1.432},lap:.0022},Yt=e=>[e.x,e.y+.1,e.z].map(B).join(","),Qe=e=>`vec2(${e.map(B).join(",")})`,V0=`
float hourRoom(vec3 q,float eye_){
  float back=.12*step(${B(Z.back)},eye_), front=.12*step(eye_,${B(Z.front)});
  float pane=step(${B(Z.front+de+.01)},q.z)*step(length(q.xy-${Qe(X.front.at)}),${X.front.r+X.lap})+step(q.z,${B(Z.back-de-.01)})*step(${X.rear.foot},q.y)*step(q.y<${X.rear.at[1]}?abs(q.x-${X.rear.at[0]}):length(q.xy-${Qe(X.rear.at)}),${X.rear.r+X.lap});
  return step(${B(Z.west-de-.01)},q.x)*step(q.x,${B(Z.east+de+.01)})*step(${B(Z.back-de-.01)}-back,q.z)*step(q.z,${B(Z.front+de+.01)}+front)*step(${B(Ae.up[0])}*q.y+${B(Ae.up[1])}*abs(q.z-(${B(Ae.ridge)})),${B(Ae.sheet+.04)})*(1.-min(1.,pane)); }
`,Qo=`precision highp float;
varying vec2 vUv; varying vec3 vRay;
uniform sampler2D tWorld,tDepth; uniform vec2 uLens; uniform vec3 uEye,uHourSun,uLampAt,uGlow,uRim,uMistCol; uniform vec4 uHour,uMist,uRake; uniform mat4 uToRoom; uniform vec3 uWall,uMid,uLow; uniform float uRoomOn,uEvening,uMorning; uniform vec4 uFall[16],uStep;
`+ve+Zt+dt+V0+Vt+`
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy), last=textureSize(tWorld,0)-1;
  vec4 c=texelFetch(tWorld,at,0); float land=clamp(c.a,0.,1.), indoors=0.; vec3 at_=uEye;
  if(uRoomOn>.5){ float z=texelFetch(tDepth,at,0).r, zl=uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)); at_=uEye+vRay*zl; indoors=hourRoom((uToRoom*vec4(at_,1.)).xyz,(uToRoom*vec4(uEye,1.)).z); }
  if(indoors>.5){

    float z0=texelFetch(tDepth,at,0).r, zl=uLens.x*uLens.y/(uLens.y-z0*(uLens.y-uLens.x));
    vec3 q=(uToRoom*vec4(at_,1.)).xyz, dx=dFdx(vRay), dy=dFdy(vRay), n=vec3(0.,1.,0.);
    if(uRoomGold.x+uRoomGold.z>.004||uRoomLamp>.004){ vec4 z4=vec4(texelFetch(tDepth,ivec2(max(at.x-1,0),at.y),0).r,texelFetch(tDepth,ivec2(min(at.x+1,last.x),at.y),0).r,texelFetch(tDepth,ivec2(at.x,max(at.y-1,0)),0).r,texelFetch(tDepth,ivec2(at.x,min(at.y+1,last.y)),0).r);
      z4=uLens.x*uLens.y/(uLens.y-z4*(uLens.y-uLens.x)); vec3 a=abs(z4.x-zl)<abs(z4.y-zl)?vRay*zl-(vRay-dx)*z4.x:(vRay+dx)*z4.y-vRay*zl, b=abs(z4.z-zl)<abs(z4.w-zl)?vRay*zl-(vRay-dy)*z4.z:(vRay+dy)*z4.w-vRay*zl;
      n=normalize(mat3(uToRoom)*cross(a,b)); }
    c.rgb=mix(c.rgb,hourRoomLight(c.rgb,q,n),land);
  }
  else if(land>.004){
    vec3 mine=c.rgb, other=vec3(0.), p=uEye; float zl=1.; if(uHour.x>.01){ float z=texelFetch(tDepth,at,0).r; zl=uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)); p=uEye+vRay*zl; }
    if(land<.996){
      vec4 a=texelFetch(tWorld,ivec2(max(at.x-1,0),at.y),0),b=texelFetch(tWorld,ivec2(min(at.x+1,last.x),at.y),0),e=texelFetch(tWorld,ivec2(at.x,max(at.y-1,0)),0),f=texelFetch(tWorld,ivec2(at.x,min(at.y+1,last.y)),0);
      vec4 o=a; if(b.a<o.a)o=b; if(e.a<o.a)o=e; if(f.a<o.a)o=f;
      other=o.a<land?o.rgb:c.rgb;
      land=mix(1.,land,1.-smoothstep(.30,.80,o.a));
      mine=clamp((c.rgb-(1.-land)*other)/max(land,.12),0.,1.);
    }
    vec3 ray=normalize(vRay); float ahead=max(dot(ray,normalize(uHourSun)),0.), toLamp=max(dot(ray,normalize(uLampAt)),0.), l=hourLuma(mine);
    vec3 lit=hourLand(mine);
    if(uHour.x>.01){

      vec2 s2=normalize(uLampAt.xz+1e-5); float al=dot(p.xz,s2), ac=dot(p.xz,vec2(-s2.y,s2.x)), low_=1.-smoothstep(1.2,2.6,p.y);
      float bars=hourNoise(vec3(ac*.62+.6*hourNoise(vec3(al*.21,ac*.3,4.)),al*.050,1.5))*.62+.38*hourNoise(vec3(ac*1.35,al*.17,6.5)); bars=smoothstep(.45,.57,bars);
      lit*=mix(vec3(1.),mix(uLandShade/max(uLandMul,vec3(.02)),vec3(1.12),bars),uRake.x*low_*(1.-smoothstep(60.,140.,zl))*smoothstep(11.,21.,length(p.xz-vec2(-2.,-4.))));

      vec3 q=(uToRoom*vec4(p,1.)).xyz; float most=max(mine.r,max(mine.g,mine.b)), plain=1.-smoothstep(.50,.80,(most-min(mine.r,min(mine.g,mine.b)))/max(most,.001));
      if(uToRoom[3][3]>.5 && q.y>.12 && q.y<9.6){
        float walls=step(-5.1,q.x)*step(q.x,8.)*step(-7.9,q.z)*step(q.z,.9)*(1.-smoothstep(6.9,7.5,q.y))*(1.-step(1.62,q.x)*step(q.x,2.88)*step(q.y,1.70)*step(-.5,q.z))
          *(1.-step(q.z,-7.83)*step(2.7,q.y)*step(min(abs(abs(q.x-${B(ct[0])})-${B(lt)}),abs(abs(q.x-(${B(ct[1])}))-${B(lt)})),.30));
        lit*=mix(vec3(1.),uWall,walls*plain*(1.-smoothstep(.12,.34,l)));





        if(uMorning>.001){
          float front_=smoothstep(-.12,.12,min(q.x+4.984,7.916-q.x)-(.744-q.z))*step(-1.,q.z)*step(q.y,4.42), east_=(1.-front_)*smoothstep(6.6,7.3,q.x), up_=clamp(q.y/4.3,0.,1.);
          vec3 sky_=mix(mix(vec3(1.45,1.74,2.12),vec3(1.50,1.67,2.52),smoothstep(.02,.44,up_)),vec3(1.55,1.66,2.02),smoothstep(.40,1.,up_));
          front_*=mix(1.,.22,(1.-smoothstep(.60,.68,q.z))*step(-4.3,q.x)*step(q.x,7.2));
          lit*=mix(vec3(1.),mix(sky_,mix(vec3(1.22,1.56,1.34),vec3(1.36,1.42,1.66),smoothstep(.0,.55,up_)),east_),(front_+east_)*walls*plain*(1.-smoothstep(.20,.46,l))*uMorning);
        }
        if(uEvening>.001){
          float ends=q.x+4.984, face_=smoothstep(-.12,.12,ends-(.744-q.z))*step(-1.,q.z), up_=smoothstep(.6,4.1,q.y), rake_=exp(-max(ends,0.)*.75);
          vec3 dim=mix(mix(vec3(1.13,.99,1.36),vec3(1.02,.99,1.72),up_),vec3(1.24,1.04,.90),.90*rake_);
          float on=walls*plain*face_*step(q.y,4.42); lit*=mix(vec3(1.),dim,on*uEvening);
          lit*=mix(vec3(1.),vec3(1.20,1.01,.80),walls*plain*(1.-face_)*(1.-smoothstep(-4.4,-3.6,q.x))*uEvening*smoothstep(.16,.32,l)*(1.-.75*smoothstep(.55,1.,hourLuma(uLandMul))));
          float under=smoothstep(3.98,4.36,q.y)*step(q.y,4.42)*on*.22;
          float eave=step(.80,q.z)*smoothstep(4.02,4.14,q.y)*(1.-smoothstep(4.52,4.60,q.y))*plain, verge=(1.-smoothstep(-5.09,-5.03,q.x))*step(3.9,q.y);
          lit+=hourLin(uGlow)*vec3(1.,.70,.42)*(under+.19*eave*(.45+.55*exp(-max(ends,0.)*.22))+.21*verge)*(.18+smoothstep(0.,.10,l))*min(1.,hourLuma(uLandMul)*1.6)*uEvening;
        }
        vec2 by=abs(q.xz-vec2(q.x>1.7?${B(Ye[1][0])}:${B(Ye[0][0])},${B(Ye[0][1])})); float stack=step(max(by.x,by.y),mix(.388,.56,smoothstep(8.02,8.42,q.y)))*step(7.45,q.y)*(1.-smoothstep(1.6,2.1,mine.r/max(mine.g,.001))*step(.02,l));
        float lime=.72+.36*hourNoise(q*vec3(3.1,2.3,3.1))+.30*hourNoise(q*vec3(17.,11.,17.));
        float dark_=1.-smoothstep(.18,.40,hourLuma(uLandShade));
        lit+=stack*(1.-smoothstep(.05,.17,l))*uLandShade*mix(vec3(.125,.066,.046),vec3(.074,.046,.048),dark_)*lime*(.35+1.15*smoothstep(0.,.045,l)); }

      vec3 hung=p-vec3(11.5,2.3,-7.7); float late=1.-smoothstep(.25,.75,hourLuma(uLandMul));
      float cloth=max(smoothstep(1.20,1.55,mine.r/max(mine.g,.001)),smoothstep(.42,.66,mine.b/max(mine.g,.001)));
      if(dot(hung,hung)<10.2 && p.y>1.0 && zl<60. && cloth>0.){ float r_=clamp(.16*float(last.y)/(zl*1.1),2.,60.), m=0., n=0.;
        for(int i=0;i<8;i++){ float t=float(i)*.785398; vec4 k=texelFetch(tWorld,clamp(at+ivec2(vec2(cos(t),sin(t))*r_*(i%2==0?1.:.55)),ivec2(0),last),0); float on=step(.99,k.a); m+=on*hourLuma(k.rgb); n+=on; }
        float fold=n>2.5?clamp(l/max(m/n,.004),.45,1.7):1.; vec3 plain_=mix(vec3(l),mine,uLandSat)*mix(uLandShade,uLandMul,smoothstep(.015,.23,l));
        lit=mix(lit,plain_*pow(fold,1.7)+hourLin(mix(uMid,uLow,.55))*(.35+.65*fold*fold)*l*.30,late*cloth*smoothstep(.02,.08,l)); }

      vec2 camp=p.xz-vec2(42.2,-13.); if(dot(camp,camp)<11. && p.y<2.2) lit+=(1.-smoothstep(.02,.12,l))*step(mine.g,max(mine.r,mine.b)*1.03)*uLandShade*vec3(.105,.060,.032)*(.40+1.1*smoothstep(0.,.05,l));

      if(uToRoom[3][3]>.5 && uStep.x>.003 && q.y<.95 && q.x>-14. && q.x<17. && q.z>-16. && q.z<9.){ float warm_=0.;
        for(int i=0;i<16;i++){ vec4 f=uFall[i]; float s=length(f.zw); if(s<.003) continue; vec2 n=f.zw/s, e=q.xz-f.xy; float out_=dot(e,n), side=dot(e,vec2(-n.y,n.x))/(.50+.34*max(out_,0.)); warm_+=s*exp(-side*side)*smoothstep(-.05,.9,out_)*exp(-max(out_,0.)*.48); }
warm_*=1.-smoothstep(.10,.80,q.y);
        lit+=mix(mine,vec3(l),.35)*hourLin(vec3(1.,.80,.50))*warm_*.36; }


      vec3 face0=cross(dFdx(p),dFdy(p));
      if(uToRoom[3][3]>.5 && uStep.z>.003 && q.y>-.2 && q.y<4.3){
        bool ahead_=q.z>-3.5; vec3 to=(ahead_?vec3(${Yt(ut.front)}):vec3(${Yt(ut.rear)}))-q; float r=length(to);
        if(r<4.6){ to/=max(r,.02); vec3 n=mat3(uToRoom)*(face0/max(length(face0),1e-9)); float turned=clamp(abs(dot(n,to)),0.,1.);
          float hood=1.-.86*smoothstep(-.02,.62,-to.y-.10), fall=(1./(.075+2.2*r*r)+1.35*exp(-r*r*.58))*(1.-smoothstep(2.6,4.6,r));
         
          lit+=mix(mine,vec3(l),.30)*vec3(1.,.50,.165)*fall*hood*(.42+.58*turned)*uStep.z*.50; }
        float pane=ahead_?(1.-smoothstep(${B(X.front.r-.01)},${B(X.front.r)},length(q.xy-${Qe(X.front.at)})))*step(${B(Z.front+de)},q.z)*step(q.z,1.05)
          :step(${B(X.rear.foot)},q.y)*step(q.y<${B(X.rear.at[1])}?abs(q.x-${B(X.rear.at[0])}):length(q.xy-${Qe(X.rear.at)}),${B(X.rear.r)})*step(q.z,-7.45)*step(-8.1,q.z);
        if(pane>0.) lit=mix(lit,vec3(1.,.50,.135)*(.34+.62*smoothstep(.01,.30,l)),pane*uStep.y*.94); }
      int o=max(2,last.y/330); float about=(hourLuma(texelFetch(tWorld,ivec2(at.x,max(at.y-o,0)),0).rgb)+hourLuma(texelFetch(tWorld,ivec2(max(at.x-o,0),at.y),0).rgb)+hourLuma(texelFetch(tWorld,ivec2(min(at.x+o,last.x),at.y),0).rgb))/3.;
      float tip=clamp((l-about)*7.-.10,0.,1.); lit+=hourLin(mix(uGlow,uRim,uRake.z))*tip*1.6*uRake.y*smoothstep(1.5,7.,zl)*pow(toLamp,3.)*(.25+.75*mix(1.,bars,low_));
    }
    lit+=hourLin(uGlow)*uHour.y*pow(ahead,7.)*l*l*1.6*smoothstep(-.05,.02,uHourSun.y);
    lit*=mix(vec3(1.),vec3(.943,.996,1.084),uHour.x);
    c.rgb=land*lit+(1.-land)*other;
  }
  if(uMist.x>.001 && indoors<.5){
    float z=texelFetch(tDepth,at,0).r, zl=uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)), len=length(vRay);
    vec3 ray=vRay/len; float t=min(zl*len,2600.), h=uMist.y, up=ray.y/h; if(ray.y<0.) t=min(t,max(uEye.y,.3)/-ray.y);
    float seen=exp(-uEye.y/h)*(abs(up*t)<.001?t:(1.-exp(-up*t))/up);
    float turn_=hourTurn(ray), far=log2(max(t,1.));
    float bank=hourRing(turn_,21.,uMist.w*.010,vec3(0.,far*2.6,uMist.w*.012))*.62+.38*hourRing(turn_,75.,-uMist.w*.016,vec3(0.,far*7.,5.));
    float m=1.-exp(-uMist.x*.016*seen*(.10+2.2*smoothstep(.28,.80,bank))*smoothstep(10.,75.,t));
    m*=1.-.78*uHour.y*exp(-(1.-dot(ray,normalize(uHourSun)))/.0011)*step(-.002,ray.y);
    vec3 mist=mix(uMistCol,uGlow,.45*uHour.y*pow(max(dot(ray,normalize(uHourSun)),0.),24.));
    c.rgb=mix(c.rgb,hourLin(mist),clamp(m,0.,.94)*uMist.z);
  }
  c.rgb=hourLin(hourPic(c.rgb)+uHour.x*(fract(52.9829189*fract(dot(gl_FragCoord.xy+17.,vec2(.06711056,.00583715))))-.5)/255.);
  gl_FragColor=vec4(c.rgb,1.);
}
`;var{min:Qt,max:B0,ceil:pt,sin:j0,cos:K0,sqrt:ht}=Math,Y0=`attribute vec4 beat,pose; uniform float uTwin; attribute vec4 cell,mid;
vec4 aloft(vec3 p){ vec4 v=viewMatrix*vec4(p,1.),q=projectionMatrix*v; if(uTwin>.5)return cameraPosition.y>0.?vec4(2.,2.,2.,1.):q; return vec4(cell.xy+(q.xy/q.w-mid.xy)*cell.zw,(-v.z-mid.z)/mid.w*.9,1.); }
`,Z0=`attribute vec4 cell,mid,air; attribute vec3 span; varying vec2 vUv; varying vec4 vAir; varying vec3 vSpan;
void main(){ vec2 c=position.xy; vUv=(cell.xy+c*span.xy*cell.zw)*.5+.5; vAir=air; vSpan=vec3(mid.z-.5*mid.w,0.,0.); gl_Position=vec4(mid.xy+c*span.xy,0.,1.); }
`,X0=`precision highp float; varying vec2 vUv; varying vec4 vAir; varying vec3 vSpan; uniform sampler2D tSheet,tDepth; uniform vec2 uLens;
`+ve+`
void main(){ vec2 a=.25*fwidth(vUv); vec4 c=.25*(textureLod(tSheet,vUv+a,0.)+textureLod(tSheet,vUv-a,0.)+textureLod(tSheet,vUv+vec2(a.x,-a.y),0.)+textureLod(tSheet,vUv+vec2(-a.x,a.y),0.)); if(c.a<.004)discard;
 ivec2 at=ivec2(gl_FragCoord.xy),last=textureSize(tDepth,0)-1; float s=0.; for(int i=0;i<5;i++){ ivec2 o=i==0?ivec2(0):i==1?ivec2(1,0):i==2?ivec2(-1,0):i==3?ivec2(0,1):ivec2(0,-1); float d=texelFetch(tDepth,clamp(at+o,ivec2(0),last),0).r; s+=step(vSpan.x,uLens.x*uLens.y/(uLens.y-d*(uLens.y-uLens.x)))*(i==0?.4:.15); }
 vec3 rgb=mix(c.rgb/c.a,vAir.rgb,vAir.a); c.a*=s; gl_FragColor=vec4(hourPic(rgb)*c.a,c.a); }
`,e0={side:Ie,fog:!1,transparent:!0,blending:Ue,blendSrc:Be,blendDst:ke},Oe=new oe,vt=new oe,t0=new oe,De=new oe,J0=new nt(0);function o0(e,o,t,{whole:n=46,phone:f=!1}={}){let x=new je,b=new it,H=new it,q=new Ot(-1,1,1,-1,0,1);x.name=e.name,b.matrixWorldAutoUpdate=!1;let _=(a,i=4)=>{let m=new Me(new Float32Array(a*i),i);return m.setUsage(ze),m},z=a=>new Se({name:e.name+(a?", in the lake":""),uniforms:{...t,uTwin:{value:+a}},vertexShader:Y0+e.vertex,fragmentShader:`precision highp float;
`+ve+e.fragment,...e0,...a?{blendSrcAlpha:Ve,blendDstAlpha:ke}:{}}),I=z(!1),O=(a,i,m)=>{let u=e.geometry(a),d={beat:_(o),pose:_(o),cell:_(o),mid:_(o)};for(let A in d)u.setAttribute(A,d[A]);let c=new Ke(u,i,o);return c.name=e.name,c.frustumCulled=!1,c.visible=!1,c.instanceMatrix.setUsage(ze),m.add(c),{m:c,...d,n:0}},k=[O(0,I,b),O(1,I,b)],v=O(0,z(!0),x),S=new Dt,y=new Ft(2,2),L={cell:_(o),mid:_(o),air:_(o),span:_(o,3)};S.setIndex(y.index),S.setAttribute("position",y.attributes.position);for(let a in L)S.setAttribute(a,L[a]);let T={tSheet:{value:null},tDepth:{value:null},uLens:{value:new Mt}},F=new $t(S,new Se({name:e.name+", laid on the picture",uniforms:T,vertexShader:Z0,fragmentShader:X0,depthTest:!1,depthWrite:!1,...e0}));F.frustumCulled=!1,H.add(F);let R=0,g=null,W=0,j=Array.from({length:o},()=>({far:0,size:1,on:1,x:0,y:0,d:0,rx:0,ry:0,px:0,cx:0,cy:0})),N=[],p=new nt,E=new Tt,r=f?1024:2048,s=()=>{g?.dispose(),g=null};function l(a,i,m=null,u=0,d=1/0){if(!R||!x.visible)return g&&++W>600&&s(),0;W=0;let c=i.projectionMatrix.elements;N.length=0,i.updateMatrixWorld();for(let h=0;h<R;h++){let M=j[h];De.fromArray(v.m.instanceMatrix.array,h*16+12).applyMatrix4(i.matrixWorldInverse);let C=M.size*e.reach;if(M.d=-De.z,M.d<C*1.6||M.d<u||M.d>=d)continue;De.applyMatrix4(i.projectionMatrix),M.x=De.x,M.y=De.y;let U=1.06*C/ht(M.d*M.d-C*C)+1e-4;M.rx=U*c[0]*ht(1+(M.x/c[0])**2)+3/a.width,M.ry=U*c[5]*ht(1+(M.y/c[5])**2)+3/a.height,!(Math.abs(M.x)-M.rx>1||Math.abs(M.y)-M.ry>1)&&(M.px=M.rx*a.width,M.i=h,N.push(M))}if(!N.length)return 0;N.sort((h,M)=>M.ry-h.ry);let A=2,w=0;for(let h=0;h<12;h++,A*=.84){let M=0,C=0,U=0;for(let P of N)P.w=Qt(r,pt(P.rx*a.width*A)+4),P.h=Qt(r,pt(P.ry*a.height*A)+4),M+P.w>r&&(M=0,C+=U,U=0),P.cx=M,P.cy=C,M+=P.w,U=B0(U,P.h);if(w=C+U,w<=r)break}if(w>r)return 0;w=pt(w/128)*128,g?g.height<w&&g.setSize(r,w):g=new st(r,w,{minFilter:at,magFilter:at,colorSpace:rt,samples:4,generateMipmaps:!1});for(let h of k)h.n=0;N.sort((h,M)=>M.d-h.d);let $=0;for(let h of N){let M=k[h.px*1.5>n?1:0],C=M.n++,U=(h.cx+h.w/2)/r*2-1,P=(h.cy+h.h/2)/g.height*2-1,K=(h.w-4)/r/h.rx,J=(h.h-4)/g.height/h.ry,Y=h.size*e.reach;for(let ce=0;ce<16;ce++)M.m.instanceMatrix.array[C*16+ce]=v.m.instanceMatrix.array[h.i*16+ce];for(let ce of["beat","pose"])for(let ge=0;ge<4;ge++)M[ce].array[C*4+ge]=v[ce].array[h.i*4+ge];M.cell.setXYZW(C,U,P,K,J),M.mid.setXYZW(C,h.x,h.y,h.d,Y),L.cell.setXYZW($,U,P,K,J),L.mid.setXYZW($,h.x,h.y,h.d,Y),L.span.setXYZ($,h.rx,h.ry,0),m?m(h.d,E):E.set(0,0,0,0),L.air.setXYZW($++,E.x,E.y,E.z,E.w)}for(let h of k)h.m.count=h.n,h.m.visible=h.n>0,h.n&&(h.m.instanceMatrix.needsUpdate=h.beat.needsUpdate=h.pose.needsUpdate=h.cell.needsUpdate=h.mid.needsUpdate=!0);for(let h in L)L[h].needsUpdate=!0;S.instanceCount=$;let{renderer:D}=l,G=D.autoClear,V=D.getClearAlpha();return D.getClearColor(p),D.setClearColor(J0,0),D.autoClear=!0,g.viewport.set(0,0,r,g.height),D.setRenderTarget(g),D.render(b,i),T.tSheet.value=g.texture,T.tDepth.value=a.depthTexture,T.uLens.value.set(i.near,i.far),D.setClearColor(p,V),D.autoClear=!1,D.setRenderTarget(null),D.render(H,q),D.autoClear=G,$}return{mesh:x,stage:b,parts:k,draw:l,light:t,get shown(){return R},get sheet(){return g},get triangles(){return k.reduce((a,i)=>a+i.n*i.m.geometry.index.count/3,0)},begin(){R=0},end(){v.m.count=R,v.m.visible=R>0,R&&(v.m.instanceMatrix.needsUpdate=v.beat.needsUpdate=v.pose.needsUpdate=!0)},put(a,i,m,u,d,c,A,w,$=0,D=0,G=0,V=0){if(R>=o||w<=.01)return;Oe.copy(i).normalize(),vt.set(Oe.z,0,-Oe.x).normalize(),t0.crossVectors(Oe,vt);let h=K0(m),M=j0(m),C=v.m.instanceMatrix.array,U=R*16;j[R].size=u;for(let P=0;P<3;P++){let K=vt.getComponent(P),J=t0.getComponent(P);C[U+P]=(K*h+J*M)*u,C[U+4+P]=(J*h-K*M)*u,C[U+8+P]=Oe.getComponent(P)*u,C[U+12+P]=a.getComponent(P)}C[U+3]=C[U+7]=C[U+11]=0,C[U+15]=1,v.beat.setXYZW(R,d,c,A,w),v.pose.setXYZW(R++,$,D,G,V)},async prepare(a,i,m=null,u=null){l.renderer=a;let d=a.getRenderTarget(),c=[],A={traverse:w=>k.forEach($=>w($.m)),traverseVisible(){}};try{let w=g||(g=new st(16,16,{colorSpace:rt,samples:4}));a.setRenderTarget(w),c.push(a.compileAsync(A,q,b)),a.setRenderTarget(null),c.push(a.compileAsync(H,q)),s(),m&&(a.setRenderTarget(i),c.push(a.compileAsync({traverse:$=>$(v.m),traverseVisible(){}},u,m)))}finally{a.setRenderTarget(d)}await Promise.all(c)},dispose:s}}var{sin:He,cos:et,max:fe,min:bt,hypot:a0,sqrt:wt,PI:gt,abs:r0}=Math,We=(e,o)=>{let t=0;for(;t<e.length-2&&o>e[t+1][0];)t++;let n=e[fe(0,t-1)],f=e[t],x=e[t+1],b=e[bt(e.length-1,t+2)],H=x[0]-f[0],q=bt(1,fe(0,(o-f[0])/H)),_=q*q,z=_*q;return f.slice(1).map((I,O)=>{let k=O+1,v=(x[k]-I)/H,S=n===f?v:(I-n[k])/(f[0]-n[0]),y=x===b?v:(b[k]-x[k])/(b[0]-x[0]),L=(R,g)=>R*g<=0?0:2*R*g/(R+g),T=n===f?v:L(S,v),F=x===b?v:L(v,y);return I*(2*z-3*_+1)+T*H*(z-2*_+q)+x[k]*(3*_-2*z)+F*H*(z-_)})},Q0=[{rings:8,sides:6,bill:1,st:7,ch:2,arm:1,k:3,tail:2},{rings:19,sides:14,bill:5,st:12,ch:4,arm:8,k:5,tail:8}];function s0({BODY:e,BILL:o,STUB:t,EYE:n,HALF:f,WRIST:x,WING:b,HAND:H,ARM:q,FAN:_,FEET:z,TIGHT:I,UNEVEN:O=0},k=1){let v=Q0[k],S=[],y=[],L=[],T=[],F=[],R=0,g=(r,s,l,a=[0,0,0,0])=>{let i=a0(...s)||1;return S.push(...r),y.push(s[0]/i,s[1]/i,s[2]/i),L.push(...l),T.push(...a),R++},W=(r,s,l)=>{for(let a=0;a<l;a++)F.push(r+a,r+a+1,s+a,r+a+1,s+a+1,s+a)},j=(r,s,l,a,i=null)=>{let m=-1;for(let u=0;u<=s;u++){let d=i?i[u]:r[0][0]+(r.at(-1)[0]-r[0][0])*u/s,c=.003,[A,w,$,D=0]=We(r,d),G=We(r,d-c),V=We(r,d+c),h=(V[0]-G[0])/(2*c),M=(V[1]-G[1])/(2*c),C=(V[2]-G[2])/(2*c),U=R;for(let P=0;P<=l;P++){let K=P/l*2*gt,J=He(K),Y=et(K);g([J*w,A+Y*$,d],[J*$,Y*w,-(J*J*M*$+Y*(h+Y*C)*w)],[a,D,Y,u/s])}m>=0&&W(m,U,l),m=U}},N=null;if(I&&k)for(N=e.map(r=>r[0]);N.length<22;){let r=0;for(let s=1;s<N.length-1;s++)N[s+1]-N[s]>N[r+1]-N[r]&&(r=s);N.splice(r+1,0,(N[r]+N[r+1])/2)}if(j(e,N?21:v.rings,v.sides,0,N),v.bill>1)j(o,v.bill,8,1);else{let r=g([-t[0],t[1],t[2]],[-1,.4,.2],[1,0,.5,0]),s=g([t[0],t[1],t[2]],[1,.4,.2],[1,0,.5,0]),l=g([0,t[3],t[2]],[0,-1,.2],[1,0,-.8,0]),a=g([0,t[4],t[5]],[0,.2,1],[1,0,0,1]);F.push(r,a,s,s,a,l,l,a,r)}if(k)for(let r of[1,-1]){let[l,a,i]=n,m=(c,A)=>{let[w,$,D]=We(e,A);return $*wt(fe(0,1-((c-w)/D)**2))},u=(c,A,w)=>g([r*(m(c,A)+.001+.0016*(1-w)),c,A],[r,.15,.25],[2,0,w,0]),d=u(l,a,0);for(let c=0;c<9;c++){let A=c/9*2*gt;u(l+He(A)*i*.92,a+et(A)*i,1)}for(let c=0;c<9;c++)F.push(d,d+1+c,d+1+(c+1)%9)}let p=(r,s,l,a,i,m,u=k)=>{let d=a0(s[0]-r[0],s[1]-r[1]),c=(s[0]-r[0])/d,A=(s[1]-r[1])/d,w=u?2:1,$=-1;for(let D=0;D<=v.k;D++){let G=1-(1-D/v.k)**1.7,V=l*bt(1,.6+1.6*G)*wt(fe(0,1-fe(0,(G-a)/(1-a))**2.2))+3e-4,h=R;for(let M=0;M<=w;M++){let C=M/w*2-1;m(r[0]+(s[0]-r[0])*G-A*V*C,r[1]+(s[1]-r[1])*G+c*V*C,i+(1-r0(C))*l*.07,G,C)}$>=0&&W($,h,w),$=h}};for(let r of[1,-1]){for(let a of[1,-1]){let i=-1;for(let m=0;m<=v.st;m++){let u=b.at(-1)[0]*m/v.st,[d,c,A]=We(b,u),w=R;for(let $=0;$<=v.ch;$++){let D=($/v.ch)**1.35,G=wt(D)*(1-D)*2.6,V=A*(a>0?G:-.4*G)+(d-c)*.1*4*D*(1-D)*(1-u),h=a>0?.34-.62*D**.7:-.2+.3*D;g([r*u,V,d+(c-d)*D],[0,a,h],[3,D,a,u],[r*fe(u,5e-4),V,1,0])}i>=0&&(r*a>0?W(i,w,v.ch):W(w,i,v.ch)),i=w}}let s=(a,i,m,u,d,c,A,w)=>p([m[0]*f,m[1]],[u[0]*f,u[1]],d,c,A,($,D,G,V,h)=>g([r*$/f,G,D],[0,1,.12*h],[a,i,V,h],[r*fe($/f,5e-4),G,1,w*V*V])),l=v.arm;if(k)for(let a=0;a<l;a++){let i=.015+(x+.045)*a/(l-1);s(4,a/(l-1),[i,.02],[i+.012+.02*a/l,q[0]+(q[1]-q[0])*(a/l)**2+O*He(a*2.4)*He(a*1.1+.6)],.5*(x+.06)*f/l*1.25,.8,.0016*(a%2)+6e-4*a,.008)}else for(let[a,i]of[[0,.24],[.24,.5]]){let m=g([r*a,0,0],[0,1,0],[4,a*2,.2,0],[r*fe(a,5e-4),0,1,0]),u=g([r*i,0,0],[0,1,0],[4,i*2,.2,0],[r*i,0,1,0]),d=g([r*a,0,q[0]],[0,1,0],[4,a*2,1,0],[r*fe(a,5e-4),0,1,.008]),c=g([r*i,0,q[1]],[0,1,0],[4,i*2,1,0],[r*i,0,1,.008]);F.push(m,u,d,u,c,d)}H.forEach(([a,i,m,u,d],c)=>{(k||c%2||c===0)&&s(5,c/7,[a,i],[m,u],d*(k?1:1.75),.56,-9e-4*c+.004,.016+.006*c)})}for(let r=0;r<v.tail;r++){let s=(r+.5)/v.tail*2-1;p([0,0],[0,-1],(k?_.wide:_.wide*2.5)/_.long,.78,0,(l,a,i,m,u)=>g([s*.06,_.y-.0022*r0(s)+i*.1,0],[0,1,.1],[6,s,m,u],[l*_.long,a*_.long*(1-.07*s*s),0,0]),0)}if(k)for(let r of[1,-1]){let s=-1;for(let[l,a,i,m]of z){let u=R;for(let d=0;d<=6;d++){let c=d/6*2*gt;g([r*.02+He(c)*i,a+et(c)*m,l],[He(c)*m,et(c)*i,0],[7,0,0,0])}s>=0&&W(u,s,6),s=u}}let E=new Le;for(let[r,s,l]of[["position",S,3],["normal",y,3],["mark",L,4],["wing",T,4]])E.setAttribute(r,new _e(s,l));return E.setIndex(F),E}var eo=({root:e,long:o,wide:t="position.z",fold:n="",lift:f="beat.z",hand:x="pose.w"})=>` if(wing.z>.5){ float side=sign(wing.x),s=abs(wing.x),up=max(cos(ph-.35),0.)*deep,a=0.,w=0.; vOut=s; vec2 q=vec2(0.); float back=0.;
  for(int i=0;i<10;i++){ float k=(float(i)+.5)/10.*s;
   a=mix(.34,-.13,smoothstep(.20,.62,k))+${f}*(1.-.9*k)-.12*smoothstep(.72,1.,k)+deep*(sin(ph-1.15*k)*(.82+.38*k)+.06)-up*.85*smoothstep(.30,.72,k);
   w=(${x}+up*1.25)*smoothstep(.22,.74,k)-(.35*${x}+up*.42)*smoothstep(.0,.34,k)*(1.-smoothstep(.34,.60,k)); ${n}q+=vec2(cos(a),sin(a))*cos(w)*(s/10.)*${o}; back+=sin(w)*(s/10.)*${o}; }
  vec3 L=vec3(cos(a),sin(a),0.),U=vec3(-sin(a),cos(a),0.),span=cos(w)*L-vec3(0.,0.,sin(w)),fwd=vec3(0.,0.,cos(w))+sin(w)*L; float twist=deep*.26*cos(ph-.7*s)*s-.05;
  float air=wing.w*(.6-deep*3.4*cos(ph-1.1)); p=${e}+vec3(q,-back)+fwd*${t}+U*(wing.y-position.z*twist*step(.0,s)+air); n=span*normal.x+U*normal.y+fwd*(normal.z+twist*normal.y); p.x*=side; n.x*=side; }`,n0=({HALF:e,ROOT:o,FAN:t,HEAD:n})=>`attribute vec4 mark,wing; varying vec3 vN,vP,vO; varying vec4 vMark; varying float vOut,vOn;
void main(){ vec3 p=position,n=normal; vMark=mark; vOn=beat.w; vOut=0.; vO=position; float ph=beat.x,deep=beat.y;
${eo({root:`vec3(${o[0].toFixed(3)},${o[1].toFixed(3)},0.)`,long:e.toFixed(3)})}
 else if(mark.x>5.5&&mark.x<6.5){ float a=position.x/.06,t=a*(.15+.85*pose.z),c=cos(t),d=sin(t); p.x=c*wing.x-d*wing.y+a*.022; p.z=${t.from.toFixed(3)}+c*wing.y; p.y+=.10*wing.y*deep*sin(ph-1.6); }
 float body=1.-smoothstep(${n[0].toFixed(3)},${n[1].toFixed(3)},p.z)*step(wing.z,.5); p.y-=deep*sin(ph-.45)*.045*body;
 if(wing.z<.5&&position.z>${n[2].toFixed(3)}&&mark.x<2.5){ float k=smoothstep(${n[2].toFixed(3)},${n[3].toFixed(3)},position.z),a=pose.x*k,b=pose.y*k; vec3 o=vec3(0.,${n[4].toFixed(3)},${n[5].toFixed(3)}); p-=o; p.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*p.yz; n.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*n.yz; p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz; n.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*n.xz; p+=o; }
 mat4 m=modelMatrix*instanceMatrix; vec4 q=m*vec4(p,1.); vN=mat3(m)*n; vP=q.xyz; gl_Position=aloft(q.xyz); }
`,i0=e=>`uniform vec3 uAmb,uKey,uKeyAt,uAir; uniform float uHaze; varying vec3 vN,vP,vO; varying vec4 vMark; varying float vOut,vOn;
float dab(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec4 h=fract(sin(vec4(i.x+i.y*57.,i.x+1.+i.y*57.,i.x+(i.y+1.)*57.,i.x+1.+(i.y+1.)*57.))*43758.5453); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
float cut(float at,float x){ float w=.75*fwidth(x)+1e-4; return smoothstep(at-w,at+w,x); }
void main(){ if(vOn<.01)discard; 
 vec3 n=normalize(vN),to=cameraPosition-vP,dye=vec3(1.); float far_=length(to),kind=vMark.x,thin=0.,open_=1.,wet=0.; to/=far_; bool under=dot(n,to)<0.; if(kind>2.5&&under)n=-n; bool top=kind>3.5?!under:vMark.z>0.;
 float px=fwidth(vO.z)+fwidth(vMark.w), fine=1.-smoothstep(.02,.10,px), brush=dab(vec2(vMark.w*23.+vMark.y*7.,vMark.z*9.+vO.z*70.))-.5;
${e}
 vec3 paint=hourLin(dye); float d=dot(n,uKeyAt)+(kind>2.5&&top?.10:0.)+.035*brush*fine, e1=max(fwidth(d),.02), lit=.34*smoothstep(-e1,e1,d-.10)+.66*smoothstep(-e1,e1,d-.34), sky=.5+.5*n.y; if(kind<.5)open_=mix(1.,.86,cut(.55,-vMark.z)*(1.-lit));
 vec3 air=max(uAmb,uAir*.62)*(1.+.38*(1.-smoothstep(.06,.24,uKeyAt.y))*smoothstep(.45,.95,dye.g)), c=paint*(air*mix(vec3(.80,.86,1.08)*(.74+.32*smoothstep(.30,.52,sky)),vec3(1.06),lit)*open_+uKey*lit*.92);

 float d2=dot(-n,uKeyAt); c+=paint*uKey*vec3(1.06,.92,.70)*thin*(1.-lit)*.50*smoothstep(.0,.35,d2);
 vec3 h=normalize(to+uKeyAt); c+=wet*(uKey*.6+air*.4)*smoothstep(.90,.97,dot(n,normalize(to+vec3(.12,.80,.12))))+wet*.25*uKey*smoothstep(.95,.99,dot(n,h));
 c=mix(c,uAir,1.-exp(-far_*uHaze)); gl_FragColor=vec4(c*vOn,vOn); }
`;var{sin:Ne,max:_t,min:tt,PI:to,abs:zt,sign:oo}=Math,ao=[[-.232,.012,.004,.003,0],[-.224,.012,.021,.009,0],[-.182,.009,.034,.022,0],[-.118,.001,.052,.044,.4],[-.045,-.008,.068,.065,1],[.03,-.014,.076,.078,1],[.092,-.01,.071,.075,1],[.138,.003,.057,.06,.6],[.174,.02,.0465,.049,0],[.206,.033,.0435,.045,0],[.238,.039,.042,.043,0],[.264,.037,.0345,.0355,0],[.281,.033,.0225,.024,0],[.29,.031,.0115,.0135,0]],ro=[[.28,.0315,.011,.0128],[.305,.03,.0076,.0102],[.327,.0275,.0064,.0098],[.342,.023,.0046,.0082],[.351,.017,.002,.004],[.353,.0135,6e-4,.001]],so=.74,no=.43,io=.84,co=[[0,.086,-.072,.026],[.12,.096,-.07,.024],[.28,.12,-.058,.02],[.43,.138,-.04,.016],[.55,.118,-.03,.012],[.68,.072,-.034,.009],[.79,.022,-.05,.007],[.87,-.018,-.058,.004]],lo=[[.46,.02,.52,-.15,.0225],[.5,.03,.59,-.16,.022],[.55,.03,.665,-.171,.0215],[.6,.03,.74,-.18,.0205],[.645,.03,.815,-.186,.0195],[.68,.035,.885,-.184,.0185],[.71,.04,.95,-.17,.0172],[.735,.046,1,-.142,.0165]],c0={BODY:ao,BILL:ro,STUB:[.011,.036,.28,.019,.018,.352],EYE:[.05,.247,.0088],HALF:so,WRIST:no,WING:co,HAND:lo,ARM:[-.128,-.148],UNEVEN:.012,ROOT:[.03,.028],FAN:{from:-.196,y:.011,long:.15,wide:.0185},HEAD:[.1,.22,.12,.24,.012,.165],FEET:[[-.08,-.05,.007,.007],[-.13,-.041,.0042,.0042],[-.18,-.026,.0042,.0042],[-.2,-.022,.0062,.0046],[-.222,-.017,.0125,.0026],[-.244,-.013,.0145,.0016],[-.25,-.012,.008,8e-4]]},uo=(e=1)=>s0(c0,e),mo=` const vec3 WHITE=vec3(.975,.970,.950),GREY=vec3(.560,.640,.725),PALE=vec3(.665,.735,.800),INK=vec3(.135,.150,.200);
 if(kind<.5){ float b=vMark.z+.16*brush; dye=mix(WHITE,GREY,cut(.36,b*step(.001,vMark.y)+(vMark.y-1.)*.75)); }
 else if(kind<1.5){ dye=mix(vec3(.96,.78,.30),vec3(.90,.62,.22),cut(.02,-vMark.z)); dye=mix(dye,vec3(.80,.24,.16),cut(.50,vMark.w)*(1.-cut(.74,vMark.w))*cut(.42,-vMark.z)); dye*=1.-.45*fine*(1.-smoothstep(.03,.10,abs(vMark.z-.12))); wet=.3; }
 else if(kind<2.5){ dye=mix(vec3(.07,.06,.08),vec3(.30,.20,.17),cut(.86,vMark.z)); wet=1.; }
 else if(kind<3.5){ float k=vMark.y,s=vMark.w; thin=.35*k;
  if(top){ dye=mix(GREY,WHITE,1.-cut(.045,k+.02*brush)); for(int r=0;r<2;r++){ float R=float(r),row=.40+.30*R,w=s+.020*sin(s*31.+R*2.),c=w*(9.-2.*R)+.37*R,own=fract(sin(floor(c)*12.99+R*7.)*437.5),e=abs(fract(c)-.5)*2.,x=k-row+.050*(own-.5)-(.030+.040*own)*(1.-e*e)*step(s,.90); dye=mix(dye,PALE,.50*smoothstep(-.050,-.004,x)*(1.-cut(0.,x))*fine*step(.35,own)); dye*=1.-(.05+.07*own)*cut(0.,x)*(1.-smoothstep(.02,.16,x)); } dye=mix(dye,INK,cut(.80,s+.16*k)); }
  else { dye=mix(WHITE,PALE,.85*cut(.50+.05*brush,k)*cut(.04,s)); float c=s*15.,e=abs(fract(c)-.5)*2.; dye*=1.-.12*fine*cut(.50,k)*smoothstep(.80,1.,e); dye=mix(dye,INK*1.7,cut(.82,s+.10*k)); } }
 else if(kind<4.5){ float k=vMark.z,e=vMark.w; thin=.5+.4*k; dye=mix(top?GREY:PALE*1.06,WHITE,cut(.80-.05*e*e+.07*sin(vMark.y*37.)*sin(vMark.y*11.+1.),k)); dye*=1.-.13*(1.-smoothstep(.10,.50,k)); dye*=1.-.10*fine*(1.-smoothstep(0.,.35,1.-e))*step(k,.97); dye*=1.-.12*fine*(1.-smoothstep(.02,.09,abs(e))); }
 else if(kind<5.5){ float q=vMark.y,k=vMark.z,e=vMark.w; thin=.45+.4*k; float black=cut(mix(.97,.34,smoothstep(.12,.9,q))+.05*e+.03*brush,k)*step(.10,q); dye=mix(top?GREY:PALE,top?INK:INK*1.75,black); dye*=1.-.20*fine*(1.-black)*(1.-smoothstep(0.,.35,1.-e)); dye=mix(dye,dye*1.5+.045,fine*black*smoothstep(.62,.98,e)); dye*=1.-.30*fine*(1.-smoothstep(.02,.08,abs(e)));
  dye=mix(dye,WHITE,max(cut(mix(.86,.955,q),k)*step(q,.95),step(.80,q)*cut(.70,k)*(1.-cut(q>.95?.93:.80,k)))); }
 else if(kind<6.5){ float e=vMark.w; thin=.6; dye=WHITE; dye*=1.-.13*fine*(1.-smoothstep(0.,.40,1.-e)); dye*=1.-.09*fine*(1.-smoothstep(.02,.10,abs(e))); }
 else if(kind<7.5){ dye=vec3(.93,.60,.56); }
 else { float k=vMark.y,q=vMark.z,b=k+.10*q-.10*q*q+.02*brush; dye=GREY; for(int r=0;r<2;r++){ float R=float(r),x=k-.26-.17*R-.05*sin(q*9.+R*2.); dye*=1.-.09*fine*cut(0.,x)*(1.-smoothstep(.01,.09,x)); }
  dye=mix(dye,WHITE,cut(.90,q)*cut(.22,k)*(1.-cut(.62,k))); dye=mix(dye,WHITE,cut(.585,b)); dye=mix(dye,INK,cut(.635,b)); float e=fract((k-.70)*10.); dye=mix(dye,WHITE,cut(.72,e)*cut(.70,k)*cut(.30,q)*(1.-cut(.62,q))); dye=mix(dye,WHITE,cut(.985,k)); }
`,fo={name:"gull",geometry:uo,vertex:n0(c0),fragment:i0(mo),reach:io},na=(e,o,t)=>o0(fo,e,o,t),kt=(e,o,t)=>(t=tt(1,_t(0,(t-e)/(o-e))),t*t*(3-2*t)),ye=(e,o)=>{let t=Ne(e*127.1+o*311.7)*43758.5453;return t-Math.floor(t)},xo={phase:0,deep:0,lift:0,aside:0,down:0,tail:0,drawn:0};function ia(e,o,t=0,n=0,f=xo){let x=9.5+4*ye(o,1),b=e/x+ye(o,2),H=Math.floor(b),q=(b-H)*x,_=1.9+2.2*ye(o+H,3),z=2.05+.2*ye(o,4),I=_t(kt(.1,.8,q)*(1-kt(_,_+.9,q)),n),O=2*to*z*e+6.28*ye(o,5);f.phase=O+.28*Ne(O),f.deep=.5*I+.01,f.lift=.035*Ne(e*.83+o*2.1)+.025*Ne(e*1.9+o)-.05*I,f.drawn=.1+(1-I)*(.16+.13*Ne(e*.37+o*1.7))+.12*tt(1,zt(t));let k=v=>{let S=e/(2.3+.6*ye(o,6))+o*.37+v,y=Math.floor(S),L=(ye(y+o*7,8+v)-.5)*2,T=(ye(y+1+o*7,8+v)-.5)*2;return L+(T-L)*kt(.8,.95,S-y)};return f.aside=.62*k(0)**3*1.2+.22*oo(t)*tt(1,zt(t)*1.5),f.down=.2+.22*_t(0,k(1)),f.tail=.16+.5*tt(1,zt(t))+.3*I*n,f}var{sin:ne,cos:ie,max:me,min:we,hypot:po,sqrt:Lt,PI:Pe}=Math,xe=e=>[e>>16&255,e>>8&255,e&255].map(o=>o/255),re=(e,o,t)=>(t=we(1,me(0,(t-e)/(o-e))),t*t*(3-2*t)),ee=(e,o,t)=>e.map((n,f)=>n+(o[f]-n)*t),ue=(e,o)=>{let t=0;for(;t<e.length-2&&o>e[t+1][0];)t++;let n=e[me(0,t-1)],f=e[t],x=e[t+1],b=e[we(e.length-1,t+2)],H=x[0]-f[0],q=we(1,me(0,(o-f[0])/H)),_=q*q,z=_*q;return f.slice(1).map((I,O)=>{O++;let k=(L,T,F)=>T*F<=0?0:Math.sign(L)*we(Math.abs(L),3*we(Math.abs(T),Math.abs(F))),v=(x[O]-I)/H,S=f===n?v:k((x[O]-n[O])/(x[0]-n[0]),(I-n[O])/(f[0]-n[0]),v),y=x===b?v:k((b[O]-I)/(b[0]-f[0]),v,(b[O]-x[O])/(b[0]-x[0]));return I*(2*z-3*_+1)+S*H*(z-2*_+q)+x[O]*(3*_-2*z)+y*H*(z-_)})},Et={swallow:{half:.756,far:[-.33,-.19,.02,.14,.215,.285,.335,.375],still:[.18,.28],body:[[-.33,.008,.022,.012,2898524,15127485],[-.24,.004,.046,.034,2898524,15325380],[-.1,-.002,.068,.062,3360110,15391174],[.04,-.004,.082,.08,3360110,15126712],[.14,0,.078,.078,3360110,14465178],[.195,.007,.067,.069,3360110,2765912],[.228,.012,.062,.064,3360110,9061424],[.28,.018,.056,.058,3360110,11031866],[.318,.019,.043,.045,7620670,11031866],[.34,.015,.023,.022,2896456,8012852],[.35,.013,.014,.011,2500666,2500666],[.375,.01,.003,.003,2500666,2500666]],eye:[.31,.031,.0435,.0085],root:[.04,.034,.02],wrist:.2,end:.29,front:[[0,.1],[.1,.135],[.2,.155],[.25,.125],[.29,.085]],thick:.015,back:[[0,-.13],[.1,-.112],[.2,-.095]],curl:-.5,hand:[[0,.22,.2,.033],[.35,.54,.275,.033],[.65,.9,.375,.03],[.85,1.13,.47,.025],[1,1.26,.515,.019]],tail:{n:6,from:-.3,y:.01,long:.15,fork:.42,spread:.36,w:.0215,dye:2502732,tip:2502732},dye:{arm:3360110,row:3096420,pale:4413578,flight:2567490,tip:2567490,under:9078148,lining:14206642}},owl:{half:.56,far:[-.175,-.1,0,.085,.135,.175,.205,.238],still:[.1,.15],fore:!0,body:[[-.175,.004,.02,.012,15129796,16183263],[-.13,.002,.036,.028,14471090,16446954],[-.06,-.003,.05,.046,13615264,16513006],[.02,-.005,.058,.058,13154454,16513006],[.085,-.002,.055,.057,13549470,16578800],[.12,.003,.052,.055,14076074,16578800],[.165,.007,.067,.066,14471090,16644593],[.193,.004,.0665,.0655,9072976,11570268],[.2,.003,.061,.061,16776436,16776436],[.212,.001,.044,.048,16776436,16775920],[.221,-.004,.019,.03,16775920,16511196],[.23,-.012,.0075,.016,15785144,15125924],[.238,-.022,.0015,.004,14731684,14204824]],eye:[.2185,.0125,.0235,.011],root:[.036,.028,.045],wrist:.25,end:.37,front:[[0,.098],[.1,.118],[.2,.142],[.25,.148],[.31,.126],[.37,.086]],thick:.018,back:[[0,-.118],[.12,-.12],[.25,-.112]],hand:[[0,.1,.225,.0265],[.35,.32,.24,.0265],[.65,.58,.24,.025],[.85,.8,.22,.0225],[1,.98,.19,.019]],tail:{n:8,from:-.15,y:.006,long:.11,spread:.42,w:.0195,dye:14339504,tip:15722192},dye:{arm:13154454,row:12364682,pale:15327176,flight:12166786,tip:11048826,under:16513264,lining:16644851},bars:!0,feet:{at:[-.05,-.046],back:-.292,y:-.014,out:.015,r:.0062,web:.01,dye:15721158}}},ho=[{sides:5,arm:3,round:4,fly:4,fingers:5,k:2,rows:[],tail:2},{rings:17,sides:8,arm:6,round:6,fly:7,fingers:8,k:3,rows:[[.5,6,.6]],tail:6},{rings:27,sides:12,arm:7,round:7,fly:9,fingers:10,k:4,rows:[[.52,9,.56],[.24,8,.52]],tail:0}];function Rt(e,o=2){let t=Et[e],n=ho[o],f=[],x=[],b=[],H=[],q=[],_=[],z=Object.fromEntries(Object.entries(t.dye).map(([p,E])=>[p,xe(E)])),I=0,O=(p,E,r,s,l=[0,0,0,0])=>{let a=po(...E)||1;return f.push(...p),x.push(E[0]/a,E[1]/a,E[2]/a),b.push(...r),H.push(...s),q.push(...l),I++},k=(p,E,r)=>{for(let s=0;s<r;s++)_.push(p+s,E+s,p+s+1,p+s+1,E+s,E+s+1)};{let p=t.body,E=o?[]:[...t.far];if(o)for(let a=0;a<=n.rings;a++)E.push(p[0][0]+(p.at(-1)[0]-p[0][0])*(1-(1-a/n.rings)**1.45));let r=t.fore?-1:p.findIndex(a=>a[2]<p[me(0,p.indexOf(a)-1)][2]&&xe(a[4])[0]-xe(a[4])[2]>.3),s=p.map(([a,i,m,u,d,c])=>[a,i,m,u,...xe(d),...xe(c)]);if(o&&r>0){let a=p[r][0],i=1;for(let m=1;m<E.length-2;m++)Math.abs(E[m]-a)<Math.abs(E[i]-a)&&(i=m);E[i]=a-4e-4,E[i+1]=a}E.sort((a,i)=>a-i);let l=-1;E.forEach((a,i)=>{let[m,u,d,...c]=ue(s,a),A=.004,w=ue(s,a-A),$=ue(s,a+A),D=($[0]-w[0])/(2*A),G=($[1]-w[1])/(2*A),V=($[2]-w[2])/(2*A),h=I,M=r>0&&a>=p[r][0];for(let C=0;C<=n.sides;C++){let U=C/n.sides*2*Pe,P=ne(U),K=ie(U),J=re(-.3,.42,K);O([P*u,m+K*d,a],[P*d,K*u,-(P*P*G*d+K*(D+K*V)*u)],ee(c.slice(3),c.slice(0,3),J),[i/E.length,C/n.sides,M?4:1])}l>=0&&k(l,h,n.sides),l=h})}if(o&&t.fore)for(let p of[1,-1]){let[E,r,s,l]=t.eye,a=o>1?10:6,i=O([p*s,r,E+l*.5],[p*.15,.1,1],[0,0,0],[0,0,5]);for(let m=0;m<a;m++){let u=m/a*2*Pe;O([p*s+ie(u)*l*.86,r+ne(u)*l,E-l*.15-p*ie(u)*l*.55],[ie(u),ne(u),.6],[0,0,0],[1,0,5])}for(let m=0;m<a;m++)_.push(i,i+1+m,i+1+(m+1)%a)}else if(o)for(let p of[1,-1]){let[E,r,s,l]=t.eye,a=O([p*(s+l*.35),r,E],[p,.15,.1],[0,0,0],[0,0,5]),i=o>1?10:6;for(let m=0;m<i;m++){let u=m/i*2*Pe;O([p*(s-l*.1-.15*l*me(0,ne(u))),r+ne(u)*l,E+ie(u)*l],[p*.5,ne(u),ie(u)],[0,0,0],[1,0,5])}for(let m=0;m<i;m++)_.push(a,a+1+m,a+1+(m+1)%i)}let v=(p,E)=>{let[r,s,l]=ue(t.body,E);return r+l*Lt(me(0,1-(p/s)**2))},S=(p,[E,r,s],l,a,i,m,u,d,c,A={})=>{let{k:w=n.k,sharp:$=2.6,curl:D=0,dip:G=0,paint:V=2,lone:h=0}=A,M=-1,C=E,U=s,P=l,K=o?2:1;for(let J=0;J<=w;J++){let Y=J/w,ce=i*we(1,.55+2.2*Y)*Lt(me(0,1-me(0,(Y-.42)/.58)**$))+4e-4,ge=I,Ht=ie(P),St=ne(P);for(let Ge=0;Ge<=K;Ge++){let be=K>1?Ge-1:Ge*2-1;O([p*(C+Ht*ce*be),r+G*Y+(be?0:i*.1)-(be<0?.0012:0),U+St*ce*be],[p*Ht*be*.22,1,St*be*.22],u.call?u(Y):ee(m,u,Y),[Y,be*.5+.5,V+h],[p,d[0],d[1],c*Y*Y])}M>=0&&k(M,ge,K),M=ge,P+=D/w,C+=ne(P)*a/w,U-=ie(P)*a/w}},[y,L,T]=t.root,F=p=>ue(t.front,we(t.end,me(0,p)))[0],R=p=>re(t.wrist-.035,t.wrist+.035,p),g=p=>re(-.02,.045,p),W=p=>F(p)-ue(t.back,we(t.wrist,p))[0],j=t.hand.map(p=>p);for(let p of[1,-1]){{let r=-1;for(let s=0;s<=n.arm;s++){let l=s/n.arm,a=-.022+(t.end+.022)*l,i=F(a),m=W(a)*(a>t.wrist?.34*(1-.72*re(t.wrist,t.end,a)):.5-.16*re(0,t.wrist,a)),u=t.thick*(1-.72*l),d=I;for(let c=0;c<=n.round;c++){let A=c/n.round*2*Pe,w=.5-.5*ie(A),$=ne(A),D=$*u*(Lt(me(0,w))*(1-w)*2.3+.08),G=u*.9*(1-w*w);O([p*(y+a),L+D*($>0?1:.55)+G*.5,T+i-m*w],[0,$*1+.001,w<.5?(.5-w)*1.6:-.05],$>=0?ee(z.arm,z.row,w*.6):z.lining,[l,w,$>=0?3:3.2],[p,g(a),R(a),0])}r>=0&&k(r,d,n.round),r=d}}let E=(r,s,l)=>[y+r,L+l,T+F(r)-W(r)*s];for(let r=0;r<n.fly;r++){let s=r/(n.fly-1),l=.012+(t.wrist-.016)*s,a=E(l,.3,.001*r-.002),i=T+ue(t.back,l)[0];S(p,a,.06+.1*s,(a[2]-i)*(1+.03*(r%2)),t.wrist/n.fly*.94,ee(z.flight,z.row,.55*(1-s)**2),z.black?m=>ee(ee(z.flight,z.row,.5),z.tip,re(.8,.9,m)):ee(z.flight,z.pale,.2),[g(l),R(l)*.5],.01,{sharp:5})}for(let r=n.fingers-1;r>=0;r--){let s=r/(n.fingers-1),l=t.wrist+(t.end-t.wrist)*s,[a,i,m]=ue(j,s),u=z.black&&re(.38,.62,s),d=.1+.1*(1-s);S(p,[y+l-.004,L-.0014*r+.003,T+F(l)-W(t.wrist)*d],a,i,m*(o?1:1.35),z.flight,z.black?c=>ee(ee(z.flight,z.black,u*re(.45-.3*s,.62-.22*s,c)),z.tip,c>.93?.9:u*.85*(s>.8?re(.7,.76,c)*(1-re(.8,.86,c)):0)):ee(z.flight,z.tip,.9),[1,re(-.35,.1,s)],.016+.04*s,{sharp:2.4-.8*s,curl:(t.curl??.16)*s,k:n.k+1})}if(n.rows.forEach(([r,s,l],a)=>{for(let i=0;i<s;i++){let m=i/(s-1),u=.006+(t.wrist-.012)*m,d=W(u);S(p,E(u,r-.24,.0075+.0055*a+8e-4*i),.07+.1*m,d*l*(.84+.03*(i%2)),t.wrist/s*.98,ee(z.row,z.arm,.4*a),ee(z.row,z.pale,.42),[g(u),R(u)*.7],.004,{k:3,sharp:5})}if(!a||o>1)for(let i=0;i<5;i++){let m=(4-i)/4,u=t.wrist+(t.end-t.wrist)*m*.92,[d,c]=ue(j,m);S(p,[y+u,L+.0065+.004*a-5e-4*i,T+F(u)-.012-.012*(1-m)],d*.96,c*(.4-.13*a),.015-.003*m,z.black?z.arm:ee(z.row,z.flight,.45),z.black?z.row:ee(z.flight,z.row,.5),[1,re(-.35,.1,m)],.004,{k:3})}}),o)for(let r=0;r<3;r++){let s=y*(.42+.34*r),l=T+.055-.022*r;S(p,[s,v(s,l-.02)+.004,l],-.04+.07*r,t.half*(.26+.02*(r%2)),t.half*.036,z.row,ee(z.row,z.pale,.6),[.1+.25*r,0],.003,{k:4,dip:v(s,l-t.half*.24)-v(s,l-.02)-.002})}}{let{n:p,from:E,y:r,long:s,fork:l=0,spread:a,w:i,dye:m,tip:u}=t.tail,d=n.tail||p,c=xe(m),A=xe(u);for(let w=0;w<d;w++){let $=(w+.5)/d*2-1,D=$<0?-1:1,G=l&&!o?1:Math.abs($)*(l?p/(p-1):1);S(D,[G*.026,r-.0045*G,E],G*a,l?s+(l-s)*G**2.4:s*(1-.1*G),i*(o>1?1:l?1.2:p/d*.8)*(l?1-.45*G:1),c,V=>ee(c,A,re(.72,.84,V)),[0,0],.004,{k:o?4:2,sharp:l?1.6:4,curl:l?-.18*G:0})}}if(o&&t.feet){let{at:[p,E],back:r,y:s,out:l,r:a,web:i,dye:m}=t.feet,u=xe(m);for(let d of[1,-1]){let c=-1,A=o>1?6:4;[[0,a*1.5,a*1.5],[.45,a,a],[.6,a*1.25,a*.9],[.78,i*.7,a*.55],[.95,i,a*.4],[1,i*.3,a*.2]].forEach(([w,$,D])=>{let G=I;for(let V=0;V<=A;V++){let h=V/A*2*Pe;O([d*l+ne(h)*$,E+(s-E)*w+ie(h)*D,p+(r-p)*w],[ne(h)*D,ie(h)*$,0],u,[w,V/A,6])}c>=0&&k(c,G,A),c=G})}}let N=new Le;for(let[p,E,r]of[["position",f,3],["normal",x,3],["dye",b,3],["mark",H,3],["hold",q,4]])N.setAttribute(p,new _e(E,r));return N.setIndex(_),N}var l0=e=>{let o=f=>f.toFixed(4),t=`vec2(${o(e.root[0])},${o(e.root[1])})`,n=`vec3(${o(e.wrist)},0.,${o(e.root[2]+ue(e.front,e.wrist)[0]-.02)})`;return`uniform float uPx; attribute vec3 dye,mark; attribute vec4 hold,beat,pose; varying vec3 vN,vDye,vP,vMark,vO; varying float vOn;
vec2 turn(vec2 p,float a){ float c=cos(a),s=sin(a); return vec2(c*p.x-s*p.y,s*p.x+c*p.y); }
void main(){ vec3 p=position,n=normal; vDye=dye; vMark=mark; vO=position; vOn=beat.w; float side=hold.x, rise=cos(beat.x), late=cos(beat.x-.45), d=beat.y;
 if(hold.y>0.){ p.x*=side; n.x*=side; vec3 body=p,bn=n; float up=max(late,0.), fold=d*up*(1.+.5*up), a1=beat.z+d*(sin(beat.x)*.92+.10), a2=-beat.z*1.7-d*(.66*late+.06)-.08;
  p.y+=hold.w*(.5+pose.z)*d*3.2*(-rise)+hold.w*.5;
  vec3 q=p-vec3(${t},0.); vec3 h=q-${n}, hn=n; float swing=-.95*fold, tip=.34*d*rise;
  h.yz=turn(h.yz,tip); hn.yz=turn(hn.yz,tip); h.xz=turn(h.xz,swing); hn.xz=turn(hn.xz,swing); h.xy=turn(h.xy,a2); hn.xy=turn(hn.xy,a2); h+=${n}; q=mix(q,h,hold.z); n=normalize(mix(n,hn,hold.z));
  float gather=.30*fold*(1.-.4*hold.z), pitch=.12*d*rise; q.xz=turn(q.xz,gather); n.xz=turn(n.xz,gather); q.yz=turn(q.yz,pitch); n.yz=turn(n.yz,pitch); q.xy=turn(q.xy,a1); n.xy=turn(n.xy,a1); q.x*=1.-.07*fold;
  p=mix(body,q+vec3(${t},0.),hold.y); n=normalize(mix(bn,n,hold.y)); p.x*=side; n.x*=side; }
 p.y-=d*sin(beat.x-.45)*${o(e.half*.055)}*(1.-.85*smoothstep(${o(e.still[0])},${o(e.still[1])},position.z)*step(hold.y,.001));
 mat4 m=modelMatrix*instanceMatrix; vec4 q=m*vec4(p,1.); vN=mat3(m)*n;
 if(mark.z>2.9&&mark.z<3.3)q.xyz+=normalize(vN)*hold.y*max(0.,.62*uPx*distance(q.xyz,cameraPosition)-${o(e.thick*.5)}*(1.-.72*mark.x)*length(m[1].xyz));
 vP=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }
`},u0=e=>`uniform vec3 uAmb,uKey,uKeyAt,uAir,uAloft; uniform float uHaze; varying vec3 vN,vDye,vP,vMark,vO; varying float vOn;
float dab(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec4 h=fract(sin(vec4(i.x+i.y*57.,i.x+1.+i.y*57.,i.x+(i.y+1.)*57.,i.x+1.+(i.y+1.)*57.))*43758.5453); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
void main(){ if(vOn<.01)discard; vec3 n=normalize(vN),dye=vDye,to=cameraPosition-vP; float far_=length(to); to/=far_; float s=vMark.x,v=vMark.y,k=vMark.z,px=fwidth(vO.x)+fwidth(vO.y)+fwidth(vO.z), fine=1.-smoothstep(.004,.022,px), sheet=step(1.5,k)*step(k,2.5), wing=sheet+step(2.5,k)*step(k,3.5), wet=0.;
 bool under=dot(n,to)<0.; if(under)n=-n; if(under&&sheet>.5)dye=mix(dye,${(t=>`vec3(${xe(t).map(n=>n.toFixed(4)).join(",")})`)(e.dye.under)},${e.dye.black?"smoothstep(.30,.62,dot(dye,vec3(.333)))*.85":".62"});
 float brush=dab(vO.xz*vec2(70.,46.)+k*9.+vO.y*50.)*.6+dab(vO.xz*vec2(150.,190.)+vO.y*90.)*.4-.5;
 if(sheet>.5){ float e=abs(v-.5)*2.; dye*=mix(1.,mix(.82,1.07,smoothstep(.05,.75,s)),fine); dye=mix(dye,dye*1.10+.05,fine*max(smoothstep(.62,.95,e),smoothstep(.88,.98,s))*.8); dye*=1.-.22*fine*(1.-smoothstep(.02,.10,e));${e.bars?" dye*=1.-(under?.05:.20)*fine*smoothstep(.35,.85,sin(s*26.+1.))*smoothstep(.95,.5,e);":""} }
 if(k>3.5&&k<4.5){ float g=abs(v-.5)*2.; dye*=1.-.4*fine*(1.-smoothstep(.012,.035,abs(g-.50))); wet=.35; }
 if(k>4.5&&k<5.5){ dye=mix(vec3(.05,.045,.06),vec3(.20,.16,.14),smoothstep(.70,.95,s)); wet=1.; }
 dye*=1.+.12*brush*(k>3.5&&k<5.5?.2:1.);

 vec3 lin=hourLin(dye);${e.shade?` lin*=mix(vec3(${e.shade.join(",")}),vec3(1.),smoothstep(-.70,.30,n.y));`:""} float d=dot(n,uKeyAt)+brush*.20*fine, lit=.62*smoothstep(-.10,.22,d)+.38*smoothstep(.30,.75,d), up=n.y+brush*.22*fine, top=.45*smoothstep(-.80,-.10,up)+.55*smoothstep(.02,.72,up);
 vec3 c=lin*(uAmb*mix(.46,1.14,top)+uKey*lit); c+=uKey*lin*wing*${e.shade?".14":".42"}*max(-dot(n,uKeyAt),0.);
 float rim=pow(max(1.-abs(dot(n,to)),0.),2.6); c+=(uKey*.40*max(dot(-to,uKeyAt)+.2,0.)+uAir*.05)*rim*(k>3.5?.4:1.);
 vec3 h=normalize(to+uKeyAt); c+=wet*fine*(uKey*.7+uAmb*.25)*pow(max(dot(n,h),0.),60.)+uAmb*.8*smoothstep(.95,.985,dot(n,normalize(to+vec3(.10,.75,.10))))*step(4.5,k)*step(k,5.5);
 c=mix(c,mix(uAir,uAloft,smoothstep(.05,.26,-to.y)),1.-exp(-far_*uHaze)); gl_FragColor=vec4(c*vOn,vOn); }
`;var{sin:p0,cos:h0,max:m0,min:v0,hypot:f0,PI:vo}=Math,ot=e=>[e>>16&255,e>>8&255,e&255].map(o=>o/255),x0=(e,o)=>{for(let t=1;t<e.length;t++)if(o<=e[t][0]){let[n,f]=e[t-1],[x,b]=e[t];return f+(b-f)*(o-n)/(x-n)}return e.at(-1)[1]},y0={heron:{half:.93,wrist:.44,root:[.055,.035,.06],lead:[[0,.15],[.2,.185],[.44,.215],[.7,.165],[.88,.07],[1,-.055]],trail:[[0,-.19],[.25,-.205],[.5,-.175],[.72,-.165],[.88,-.17],[.96,-.15],[1,-.085]],wing:[8229564,2438236,7637691],body:[[-.37,0,.012,.008,8688816],[-.3,.004,.04,.017,9215160],[-.17,0,.068,.052,9741762],[-.02,-.004,.083,.08,10662604],[.13,0,.078,.082,11845844],[.22,0,.058,.068,13225683]],neck:[[.22,0,.052,.062,13225683],[.315,-.04,.04,.058,14080732],[.395,-.05,.032,.046,14606817],[.43,0,.026,.032,14869731],[.425,.052,.024,.027,15001316],[.47,.088,.027,.029,15527660],[.53,.092,.03,.03,15790574],[.58,.086,.017,.018,14271628],[.66,.08,.01,.012,14200924],[.76,.072,.003,.003,12160840]],long:[[.22,.02],[.321,.045],[.381,.127],[.419,.225],[.47,.297],[.585,.323],[.64,.325],[.69,.32],[.77,.312],[.87,.302]],crest:[[.545,.112,2764870],[.47,.114,2764870],[.375,.098,2764870]],legs:{hip:[-.2,-.03],to:[-.8,-.045],r:.018,foot:.024,dye:7168592}}};function yo(e){let o=y0[e],t=[],n=[],f=[],x=[],b=[],H=[],q=(k,v,S,y=[0,0,0,0],L=[0,0,0])=>{t.push(...k);let T=f0(...v)||1;return n.push(v[0]/T,v[1]/T,v[2]/T),f.push(...S),x.push(...y),b.push(...L),t.length/3-1},_=(k,v,S=null,y=8)=>{let L=t.length/3,T=(F,R)=>{let g=F[m0(0,R-1)],W=F[v0(F.length-1,R+1)],j=f0(W[0]-g[0],W[1]-g[1])||1;return[(W[0]-g[0])/j,(W[1]-g[1])/j]};k.forEach(([F,R,g,W,j],N)=>{let[p,E]=T(k,N),r=S&&S[N],[s,l]=r?T(S,N):[0,0],a=ot(j);for(let i=0;i<=y;i++){let m=i/y*2*vo,u=h0(m),d=p0(m),c=[u*g,R+d*W*p,F-d*W*E],A=r?[u*g,r[1]+d*W*s,r[0]-d*W*l]:c;q(c,[u/g,d*p/W,-d*E/W],a,[0,0,0,v],A.map((w,$)=>w-c[$]))}});for(let F=0;F<k.length-1;F++)for(let R=0;R<y;R++){let g=L+F*(y+1)+R,W=g+y+1;H.push(g,g+1,W,g+1,W+1,W)}};if(_(o.body,0),o.neck&&_(o.neck,2,o.long),o.crest){let k=ot(o.crest[0][2]),v=t.length/3;o.crest.forEach(([S,y],L)=>{let T=.01*(1-L/o.crest.length),F=o.long?[0,.228,.11]:[0,0,0];for(let R of[-1,1])q([R*T,y+.004*R,S],[0,1,.2],k,[0,0,0,2],F)});for(let S=0;S<o.crest.length-1;S++){let y=v+S*2;H.push(y,y+1,y+2,y+1,y+3,y+2)}}if(o.legs){let{hip:k,to:v,r:S,foot:y,dye:L}=o.legs,T=ot(L);for(let F of[-1,1]){let R=t.length/3;[0,.5,.86,.92,1].forEach((g,W)=>{let j=W>2?y*(W>3?.3:1):S;for(let N of[[-1,0],[0,1],[1,0],[0,-1]])q([F*.032+N[0]*j,k[1]+(v[1]-k[1])*g+N[1]*j*.7,k[0]+(v[0]-k[0])*g],[N[0],N[1],0],T,[0,0,0,3])});for(let g=0;g<4;g++)for(let W=0;W<4;W++){let j=R+g*4+W,N=R+g*4+(W+1)%4;H.push(j,j+4,N,N,j+4,N+4)}}}let z=14,I=3;for(let k of[1,-1]){let v=t.length/3;for(let S=0;S<=z;S++){let y=S/z,L=x0(o.lead,y),T=x0(o.trail,y);for(let F=0;F<=I;F++){let R=F/I,g=L+(T-L)*R;q([k*(o.root[0]*.6+y*o.half),o.root[1]+.3*(L-T)*R*(1-R)*(1-.6*y),g],[0,1,0],[1,1,1],[k*m0(y,5e-4),R,L-T,1])}}for(let S=0;S<z;S++)for(let y=0;y<I;y++){let L=v+S*(I+1)+y,T=L+I+1;k>0?H.push(L,L+1,T,L+1,T+1,T):H.push(L,T,L+1,L+1,T,T+1)}}let O=new Le;for(let[k,v,S]of[["position",t,3],["normal",n,3],["dye",f,3],["wing",x,4],["far",b,3]])O.setAttribute(k,new _e(v,S));return O.setIndex(H),O}var wo=e=>`attribute vec3 dye,far; attribute vec4 wing,beat,pose; varying vec3 vN,vDye,vP; varying vec3 vWing; varying float vOn;
void main(){ vec3 p=position,n=normal; vDye=dye; vWing=vec3(0.); vOn=beat.w; float rise=cos(beat.x);
 if(wing.w>2.5){ float a=pose.y*1.25,c=cos(a),s=sin(a); vec2 h=vec2(${(e.legs?.hip[1]??0).toFixed(3)},${(e.legs?.hip[0]??0).toFixed(3)}),q=p.yz-h; p.yz=h+vec2(c*q.x+s*q.y,-s*q.x+c*q.y); n.yz=vec2(c*n.y+s*n.z,-s*n.y+c*n.z); }
 else if(wing.w>1.5)p+=far*pose.x;
 else if(wing.w>.5){ float side=sign(wing.x),s=abs(wing.x),w=${e.wrist.toFixed(3)},L=${e.half.toFixed(3)}*(1.-.66*pose.w),up=max(rise,0.),fold=beat.y*up;
  float a1=beat.z+beat.y*(sin(beat.x)*.92+.10), a2=a1-beat.z*1.7-beat.y*(.62*rise+.10)-.10;
  float out_=min(s,w)*L*(1.-.10*fold), hand=max(s-w,0.)*L*(1.-.34*fold);
  vec2 q=vec2(cos(a1),sin(a1))*out_+vec2(cos(a2),sin(a2))*hand; float a=s<w?mix(0.,a1,smoothstep(0.,.10,s)):mix(a1,a2,smoothstep(w,w+.12,s));
  float back=wing.y*wing.z*(1.-.25*pose.w); p.x=side*(${(e.root[0]*.6).toFixed(4)}+q.x); p.y+=q.y+back*pose.z*(-rise)*beat.y*(.25+.9*s); p.z-=hand*fold*.62+max(s-w,0.)*L*.12;
  p.z+=.05*L*beat.y*(-sin(beat.x))*s; n=normalize(vec3(-side*sin(a),cos(a),.35*(wing.y-.4)-pose.z*rise*beat.y*.6)); vWing=vec3(s,wing.y,1.); }
 p.y-=beat.y*sin(beat.x-.45)*${(e.half*.055).toFixed(4)};
 mat4 m=modelMatrix*instanceMatrix; vec4 q=m*vec4(p,1.); vN=mat3(m)*n; vP=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }
`,go=e=>{let o=t=>`vec3(${ot(t).map(n=>n.toFixed(4)).join(",")})`;return`uniform vec3 uAmb,uKey,uKeyAt,uAir; uniform float uHaze; varying vec3 vN,vDye,vP,vWing; varying float vOn;
void main(){ if(vOn<.01)discard; bool top=gl_FrontFacing; vec3 n=normalize(vN),dye=vDye; vec3 to=cameraPosition-vP; float far_=length(to); to/=far_;
 if(vWing.z>.5){ if(!top)n=-n; float s=vWing.x,c=vWing.y,px=fwidth(c)+fwidth(s);
  float flight=smoothstep(.40-.5*px,.52+.5*px,c+.42*smoothstep(${(e.wrist-.06).toFixed(2)},${(e.wrist+.16).toFixed(2)},s));
  dye=top?mix(${o(e.wing[0])},${o(e.wing[1])},flight):${o(e.wing[2])}*mix(1.,.80,flight);
  float vane=abs(fract(s*19.-c*.8)-.5); dye*=1.-.16*flight*smoothstep(.36,.5,vane)*(1.-smoothstep(.01,.05,fwidth(s)));${e.tip?`
  dye=mix(dye,${o(e.tip)},smoothstep(.76,.86,s));`:""} }
 else if(!top)n=-n;
 vec3 lin=hourLin(dye); float d=dot(n,uKeyAt); float sky=smoothstep(-.45,-.25,n.y)*.5+smoothstep(.25,.45,n.y)*.5; vec3 c=lin*(uAmb*mix(vec3(.42,.52,.80),vec3(1.08),sky)+uKey*.75*smoothstep(.05,.45,d)); c+=uKey*lin*vec3(.70,.82,1.15)*vWing.z*.26*max(-d,0.);
 float rim=pow(max(1.-abs(dot(n,to)),0.),3.)*max(dot(-to,uKeyAt),0.); c+=uKey*.12*rim;
 c=mix(c,uAir,1.-exp(-far_*uHaze)); gl_FragColor=vec4(c*vOn,vOn); }
`},fa=()=>({uAmb:{value:new oe},uKey:{value:new oe},uKeyAt:{value:new oe(0,1,0)},uAir:{value:new oe},uAloft:{value:new oe},uHaze:{value:8e-4},uPx:{value:1/1200}}),Ce=new oe,qt=new oe,d0=new oe,xa=new At;function da(e,o,t,{eye:n=null,near:f=null,own:x=9,phone:b=!1}={}){let H=Et[e],q=H||y0[e],_=`precision highp float;
`+ve+(H?u0(q):go(q)),z=new je;z.name=e;let I=new Se({name:"the hours' "+e,uniforms:t,vertexShader:H?l0(q):wo(q),fragmentShader:_,side:Ie,transparent:!0,depthWrite:!0,fog:!1,blending:Ue,blendSrc:Be,blendDst:ke,blendSrcAlpha:Ve,blendDstAlpha:ke}),O=(y,L)=>{let T=new Me(new Float32Array(L*4),4),F=new Me(new Float32Array(L*4),4),R=new Ke(y,I,L);return T.setUsage(ze),F.setUsage(ze),y.setAttribute("beat",T),y.setAttribute("pose",F),R.instanceMatrix.setUsage(ze),R.name=e,R.frustumCulled=!1,R.visible=!1,z.add(R),{m:R,beat:T,pose:F,most:L,n:0}},k=H?[O(Rt(e,0),o),...f?[O(Rt(e,b?1:2),v0(f.most,x))]:[]]:[O(yo(e),o)],v=new Uint8Array(o),S=0;return{mesh:z,parts:k,get shown(){return S},get triangles(){return k.reduce((y,L)=>y+L.n*L.m.geometry.index.count/3,0)},begin(){S=0;for(let y of k)y.n=0},put(y,L,T,F,R,g,W,j,N=0,p=0,E=.5,r=0){if(S>=o||j<=.01)return;let s=S++,l=k[0];if(k[1]&&n){let c=y.distanceTo(n)/(F*q.half);v[s]=f.n<f.most&&k[1].n<k[1].most&&c<(v[s]?64:60)?1:0,v[s]&&(f.n++,l=k[1])}let a=l.n++;Ce.copy(L).normalize(),qt.set(Ce.z,0,-Ce.x).normalize(),d0.crossVectors(Ce,qt);let i=h0(T),m=p0(T),u=l.m.instanceMatrix.array,d=a*16;for(let c=0;c<3;c++){let A=qt.getComponent(c),w=d0.getComponent(c);u[d+c]=(A*i+w*m)*F,u[d+4+c]=(w*i-A*m)*F,u[d+8+c]=Ce.getComponent(c)*F,u[d+12+c]=y.getComponent(c)}u[d+3]=u[d+7]=u[d+11]=0,u[d+15]=1,l.beat.setXYZW(a,R,g,W,j),l.pose.setXYZW(a,N,p,E,H?s:r)},end(){for(let y of k)y.m.count=y.n,y.m.visible=y.n>0,y.n&&(y.m.instanceMatrix.needsUpdate=y.beat.needsUpdate=y.pose.needsUpdate=!0)}}}export{Q as a,bo as b,zo as c,ko as d,_o as e,Lo as f,Eo as g,Ro as h,qo as i,Ho as j,So as k,Mo as l,To as m,ft as n,Ao as o,$o as p,Fo as q,Oo as r,Po as s,ve as t,O0 as u,D0 as v,he as w,Yo as x,Zo as y,Xo as z,Jo as A,Qo as B,o0 as C,We as D,s0 as E,eo as F,n0 as G,i0 as H,so as I,c0 as J,mo as K,na as L,ia as M,fa as N,da as O};
