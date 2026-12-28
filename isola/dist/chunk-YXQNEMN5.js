import{a as it,b as ct,k as lt,t as He,w as Ye}from"./chunk-UAUA32H7.js";import{p as Z,q as pe,r as he,t as Dt,u as Me}from"./chunk-XIRMDXEC.js";import{Aa as Ve,Ba as Be,Ca as At,Fa as qe,Ja as $t,La as Ft,Lb as Ot,Oa as Ke,Ra as nt,Y as at,Za as Se,_a as je,ba as ze,fa as Ht,g as Ce,ja as Mt,k as Ge,ka as rt,l as Ue,m as Ie,na as te,o as ke,ra as Tt,ua as st,x as ot}from"./chunk-XK5EEZDS.js";var ut=e=>[e>>16&255,e>>8&255,e&255].map(a=>a/255),Wt=(e,a,t)=>e.map((c,d)=>c+(a[d]-c)*t),Q=(e,{foot:a,deep:t,shade:c,...d})=>{let x=Object.fromEntries(["zen","high","mid","low","glow","lit","dark","rim","shore","near","mist"].map(z=>[z,ut(d[z])]));return{at:e,rake:0,tips:0,wall:[1,1,1],foot:a===void 0?Wt(x.low,x.glow,.3):ut(a),deep:t===void 0?Wt(x.high,x.zen,.4):ut(t),shade:c||d.mul,...d,...x}},_e=[Q(0,{w:0,zen:2054802,high:3110827,mid:6003386,low:11843772,glow:16769710,warm:0,lit:16638916,dark:7300736,rim:16771532,back:0,shore:5921408,near:5139838,mist:15260875,mul:[1,1,1],sat:1,lift:[0,0,0],stars:0,moon:0,fog:0,disc:0,clear:0,path:0}),Q(.118,{w:1,zen:4161182,deep:9417653,high:14208942,mid:16238485,low:16760958,foot:16764794,glow:16768919,warm:.95,lit:16765600,dark:9074324,rim:16773312,back:.6,shore:7759244,near:5209996,mist:16370581,mul:[1.42,.93,.43],shade:[.6,.64,.58],wall:[1.18,1.04,1.06],sat:1.04,lift:[.004,.004,.004],stars:0,moon:0,fog:.06,disc:1,clear:.3,path:1,rake:.72,tips:.8}),Q(.185,{w:1,zen:3032446,high:7039646,mid:14256784,low:16752492,glow:16754785,warm:1,lit:16355200,dark:6244220,rim:16761477,back:.92,shore:4864618,near:5723006,mist:15178376,mul:[.42,.33,.37],sat:.92,lift:[.004,.003,.007],stars:0,moon:0,fog:.07,disc:1,clear:.9,path:1}),Q(.24,{w:1,zen:2241642,high:4803722,mid:10511760,low:15633526,glow:16751208,warm:.84,lit:13593736,dark:4536940,rim:16226950,back:.85,shore:3616860,near:4276080,mist:11565198,mul:[.165,.205,.3],sat:.82,lift:[.003,.003,.008],stars:.04,moon:0,fog:.06,disc:1,clear:.7,path:.5}),Q(.272,{w:1,zen:1846626,deep:3557258,high:7035800,mid:12151950,low:15959663,foot:16752742,glow:16751718,warm:.8,lit:11821439,dark:3880809,rim:15765630,back:.7,shore:3156824,near:3816556,mist:11038864,mul:[.168,.206,.318],shade:[.12,.158,.27],wall:[1.42,1.08,1.16],sat:.8,lift:[.003,.003,.008],stars:.22,moon:0,fog:.06,disc:.5,clear:.45,path:.25,rake:.35,tips:.1}),Q(.31,{w:1,zen:1320016,high:2242666,mid:4675722,low:10451606,glow:13994630,warm:.46,lit:6970510,dark:2895968,rim:10189730,back:.5,shore:2303822,near:2503254,mist:6251144,mul:[.078,.136,.226],sat:.74,lift:[.002,.003,.008],stars:.45,moon:0,fog:.05,disc:0,clear:.2,path:0}),Q(.4,{w:1,zen:858684,high:1255244,mid:2047072,low:4019314,glow:6120584,warm:.1,lit:4610690,dark:1780044,rim:7176612,back:.2,shore:1318202,near:1583688,mist:3821424,mul:[.052,.104,.188],sat:.62,lift:[.002,.004,.009],stars:1,moon:.9,fog:.04,disc:0,clear:.45,path:.55}),Q(.5,{w:1,zen:661555,deep:927046,high:1390168,mid:2050667,low:3499391,foot:5144462,glow:10730692,warm:.06,lit:8363184,dark:2045280,rim:14871524,back:.15,shore:1320515,near:1718870,mist:4878727,mul:[.096,.212,.312],shade:[.062,.142,.238],sat:.72,lift:[.002,.005,.011],stars:.9,moon:1,fog:.05,disc:0,clear:.4,path:1,rake:.5,tips:.16}),Q(.53,{w:1,zen:925250,high:1519958,mid:2642031,low:5010056,glow:11123908,warm:.1,lit:9676986,dark:2373726,rim:14082010,back:.1,shore:1450815,near:1848144,mist:5600396,mul:[.07,.132,.218],sat:.64,lift:[.002,.004,.009],stars:.8,moon:1,fog:.05,disc:0,clear:.3,path:1,rake:.5,tips:.16}),Q(.635,{w:1,zen:1057098,high:1915494,mid:3826307,low:8032420,glow:11973822,warm:.15,lit:8360880,dark:2767718,rim:12174546,back:.1,shore:2108496,near:2243676,mist:7506082,mul:[.088,.142,.222],sat:.64,lift:[.002,.004,.009],stars:.75,moon:.8,fog:.16,disc:0,clear:.1,path:.5}),Q(.7,{w:1,zen:2506616,high:5337758,mid:10200504,low:14924212,glow:16236710,warm:.5,lit:13083576,dark:5660560,rim:15647679,back:.4,shore:5857674,near:5008774,mist:13221067,mul:[.27,.285,.37],sat:.76,lift:[.004,.005,.009],stars:.1,moon:.35,fog:.62,disc:0,clear:.2,path:.1}),Q(.757,{w:1,zen:4157350,deep:7444159,high:11121615,mid:14924998,low:16501176,foot:16769974,glow:16767142,warm:.88,lit:16234416,dark:8026014,rim:16770760,back:.62,shore:8290208,near:6261400,mist:15979468,mul:[.82,.72,.62],shade:[.48,.55,.62],wall:[2.05,1.52,1.72],sat:.88,lift:[.006,.006,.01],stars:0,moon:.06,fog:.72,disc:1,clear:.75,path:.9,rake:.55,tips:.34}),Q(.81,{w:1,zen:4554672,high:9615560,mid:15389624,low:16768162,glow:16770476,warm:.88,lit:16768696,dark:9669547,rim:16773842,back:.45,shore:9146283,near:6984356,mist:16507586,mul:[.9,.76,.64],sat:.96,lift:[.004,.004,.004],stars:0,moon:0,fog:.5,disc:1,clear:.7,path:1}),Q(.845,{w:1,zen:2253728,deep:6003652,high:8369100,mid:13227465,low:15980202,glow:16772024,warm:.74,lit:13877195,dark:4345228,rim:16775394,back:.6,shore:3359098,near:3107464,mist:15130063,mul:[.92,.82,.68],shade:[.5,.6,.68],sat:.99,lift:[.001,.001,.003],stars:0,moon:0,fog:.07,disc:1,clear:.6,path:.95}),Q(.88,{w:1,zen:3505328,high:7318986,mid:11719380,low:15787724,glow:16773320,warm:.42,lit:16773852,dark:9674938,rim:16776174,back:.12,shore:8359854,near:6263716,mist:15920344,mul:[1.03,.99,.89],sat:1,lift:[0,0,0],stars:0,moon:0,fog:.1,disc:1,clear:.3,path:.6}),Q(.94,{w:.8,zen:2320546,high:4624315,mid:8961485,low:14212306,glow:16773328,warm:.1,lit:16773340,dark:9147054,rim:16775920,back:0,shore:7240862,near:5604506,mist:15657692,mul:[1.01,1,.97],sat:1,lift:[0,0,0],stars:0,moon:0,fog:.02,disc:0,clear:0,path:.1})],ee=e=>e-Math.floor(e),Nt=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e));function mo(e,a={}){e=ee(e);let t=_e.length-1;for(;_e[t].at>e;)t--;let c=_e[t],d=_e[(t+1)%_e.length],x=t+1===_e.length?1:d.at,z=(e-c.at)/(x-c.at),S=.5*z+.5*Nt(z);for(let q in c){if(q==="at")continue;let g=c[q],b=d[q];if(typeof g=="number")a[q]=g+(b-g)*S;else{let N=a[q]||=[0,0,0];for(let R=0;R<3;R++)N[R]=g[R]+(b[R]-g[R])*S}}return a}function ce(e,a){if(a<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(a<=e[t][0]){let[c,d]=e[t-1],[x,z]=e[t];return d+(z-d)*(a-c)/(x-c)}return e.at(-1)[1]}var m0=[[0,40],[.05,21],[.09,14.2],[.14,7.4],[.185,1.9],[.205,-.4],[.25,-4.5],[.5,-14],[.715,-4.5],[.738,-.4],[.757,2.2],[.82,7.4],[.88,15],[.95,27],[1,40]],f0=[[.35,-4],[.385,-.6],[.43,4.6],[.5,10.6],[.58,14.6],[.66,15.8],[.76,15]],fo=e=>ce(m0,ee(e)),xo=e=>ce(f0,ee(e)),po=(e,[a,t])=>(e=ee(e),ce([[0,a-9],[.205,a],[.25,a+2],[.715,t-2],[.738,t],[.82,t+1.6],[.9,t+6],[1,t+15]],e)),ho=(e,[a,t])=>{e=ee(e);let c=a*.45+t*.55;return ce([[.35,c-7],[.385,c-5],[.58,c+4],[.76,c+13]],e)},vo=["painting","sunset","moon","sunrise"],x0=[[0,1],[.045,0],[.095,0],[.125,.75],[.17,.55],[.2,0],[.43,0],[.5,.55],[.6,.45],[.655,0],[.738,0],[.757,.35],[.815,.7],[.88,.7],[.903,0],[.932,0],[.952,.8],[1,1]],d0=[[0,0],[.055,0],[.114,.86],[.158,.86],[.215,0],[.715,0],[.757,.86],[.88,.86],[.93,0],[1,0]],yo=e=>ce(d0,ee(e)),p0=[[0,0],[.205,0],[.25,1],[.705,1],[.74,0],[1,0]],wo=e=>ce(p0,ee(e)),h0=[[0,0],[.045,0],[.1,1],[.185,1],[.235,0],[1,0]],go=e=>ce(h0,ee(e)),v0=[[0,0],[.775,0],[.825,1],[.875,1],[.935,0],[1,0]],bo=e=>ce(v0,ee(e)),zo=e=>ce(x0,ee(e)),y0=[[.05,.09],[.24,.4],[.665,.735],[.905,.93]];function ko(e){e=ee(e);for(let a=0;a<4;a++){let[t,c]=y0[a];if(e<t)return{from:a%4,to:a%4,k:0};if(e<c)return{from:a,to:(a+1)%4,k:Nt((e-t)/(c-t))}}return{from:0,to:0,k:0}}var mt=[{name:"sunrise",at:.757},{name:"morning",at:.845},{name:"afternoon",at:0},{name:"golden hour",at:.118},{name:"dusk",at:.272},{name:"night",at:.5}],_o=(e,a)=>ee(a-e+.44)-.44,Lo=e=>1.35+.35*Math.abs(e);function Eo({from:e,d:a,v:t=0,T:c},d){let x=Math.min(1,d/c),z=1-x;return x===1?e+a:e+t*c*x*z*z*z+a*x*x*x*(x*(6*x-15)+10)}var Le=mt.map(e=>ee(e.at-mt[0].at)).concat(1),w0=e=>{let t=d=>{let x=(d+6)%6;return(e[x+1]-e[x])/(Le[x+1]-Le[x])},c=d=>2/(1/t(d-1)+1/t(d));return d=>{let x=0;for(;x<5&&d>=Le[x+1];)x++;let z=Le[x+1]-Le[x],S=(d-Le[x])/z,q=S*S,g=q*S;return(2*g-3*q+1)*e[x]+(g-2*q+S)*z*c(x)+(3*q-2*g)*e[x+1]+(g-q)*z*c(x+1)}},g0=w0([0,1,2,3,4,5,6]),Ro=e=>{let a=g0(ee(e-mt[0].at));return a>5.5?a-6:a};var Ee=[[4.579,1.861,-5.275,1.27,1.15],[5.319,1.861,-5.274,1.27,1.15],[1.216,.681,-.622,.95,.75],[1.526,2.625,-5.606,1.5,1.2],[2.086,3.725,-.666,1.45,.95],[5.848,2.265,-1.426,1.46,1.25],[-.52,3.315,.149,1.05,.7],[.55,1.896,.194,1.05,.7],[-4.314,1.608,-.7,1.05,.7],[-3.401,2.17,-7.187,1.15,.7],[-.821,1.969,-7.215,1.15,.7],[-.62,1.34,-4.83,1.1,.75],[-2.56,1.216,-7.112,1.1,.75],[-3.86,3.3,-4.7,1.6,1.1]],b0=[-.36,.19,.91],z0=[-.24,.055,-.97],k0=[-.34,.36,-.87],_0=[-.3,.46,-.83],L0=[[0,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}],[.118,{base:[.93,.725,.505],win:[1.1,.84,.5],gold:[1.3,.9,.4],lamp:.3}],[.185,{base:[.64,.5,.455],win:[.78,.5,.48],gold:[.6,.28,.12],lamp:.6}],[.225,{base:[.36,.3,.345],win:[.6,.43,.58],gold:[0,0,0],lamp:.85}],[.272,{base:[.202,.2,.294],win:[.42,.32,.56],gold:[0,0,0],lamp:1}],[.36,{base:[.134,.172,.318],win:[.22,.27,.49],gold:[0,0,0],lamp:1}],[.5,{base:[.12,.166,.322],win:[.195,.275,.49],gold:[.16,.26,.42],lamp:1}],[.64,{base:[.152,.188,.332],win:[.24,.31,.5],gold:[.12,.19,.3],lamp:1}],[.7,{base:[.56,.48,.51],win:[.62,.6,.78],gold:[0,0,0],lamp:.6}],[.757,{base:[.92,.72,.69],win:[1.04,.7,.66],gold:[1.04,.51,.41],lamp:.28}],[.845,{base:[.95,.95,.95],win:[1,1,.98],gold:[.86,.74,.5],lamp:0}],[.92,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}],[1,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}]],E0=e=>{let a=Math.hypot(...e);return e.map(t=>t/a)};function Mo(e){let a=ee(e),t=(z,S)=>ce(L0.map(([q,g])=>[q,S===void 0?g[z]:g[z][S]]),a),c=z=>[0,1,2].map(S=>t(z,S)),d=Math.min(1,Math.max(0,(a-.757)/.088)),x=a<.3?b0:a<.7?_0:z0.map((z,S)=>z+(k0[S]-z)*d);return{base:c("base"),win:c("win"),gold:c("gold"),lamp:t("lamp"),ray:E0(x)}}var oe=e=>{let a=String(+e.toFixed(4));return a.includes(".")?a:a+"."},Je=e=>`vec4(${e.map(oe).join(",")})`,Ze=e=>`vec3(${e.map(oe).join(",")})`,ue=(e,a)=>`${e}[${a.length}](${a.join(",")})`,Pt=([e,a,t,c,d])=>{let x=(a+t)/2,z=(t-a)/2,S=(c+d)/2,q=(d-c)/2,g=.07;return e==="back"||e==="front"?[[x,S,e==="back"?Z.back-g:Z.front+g],[z,q,g]]:[[e==="east"?Z.east+g:Z.west-g,S,x],[g,q,z]]},Ct=e=>{let a=he.filter(t=>t[0]===e).map(([,t,c,d,x])=>[t,d,c,x]);for(;a.length<5;)a.push([90,0,91,1]);return a.map(Je)},Te=[[4.14,-5.68,5.76,-4.7,.94],[4.98,-2.12,6.52,-1.22,.86],[-2.4,-6.3,-1.12,-5.54,.91],[-2.62,-.56,-1.24,.386,.747]],Ae=[[-2.14,2.8,-.22,3.225,-.8,.62],[-1.498,2.972,-.302,3.45,-2.03,.3],[-1.49,2.98,-.31,3.12,-2.03,.6]],Gt=-.02,Ut=[[-1.135,3.14,-2.03],[.365,.045,.29]],Xe={loft:-.1,room:.995,dais:[3.005,-3.095]},R0=he.filter(e=>e[0]==="back").indexOf(Dt),It=`
uniform vec3 uRoomBase,uRoomWin,uRoomGold,uRoomRay; uniform float uRoomLamp,uRoomFire;
const vec4 LAMP_AT[${Ee.length}]=${ue("vec4",Ee.map(e=>Je([e[0],e[1],e[2],e[3]*e[3]])))}; const float LAMP_UP[${Ee.length}]=${ue("float",Ee.map(e=>oe(e[4])))};
const vec3 WIN_AT[${he.length}]=${ue("vec3",he.map(e=>Ze(Pt(e)[0])))}; const vec3 WIN_HALF[${he.length}]=${ue("vec3",he.map(e=>Ze(Pt(e)[1])))};
const vec4 SUN_FRONT[5]=${ue("vec4",Ct("front"))}; const vec4 SUN_BACK[5]=${ue("vec4",Ct("back"))};
const vec4 TOP_AT[${Te.length}]=${ue("vec4",Te.map(e=>Je(e.slice(0,4))))}; const float TOP_Y[${Te.length}]=${ue("float",Te.map(e=>oe(e[4])))};
const vec4 STAND_AT[${Ae.length}]=${ue("vec4",Ae.map(e=>Je(e.slice(0,4))))}; const vec2 STAND_Z[${Ae.length}]=${ue("vec2",Ae.map(e=>`vec2(${oe(e[4])},${oe(e[5])})`))};

float hourPast(vec3 a,vec3 b){ float s=(a.y-2.72)*(b.y-2.72); if(s>=0.) return 1.; float x=mix(a.x,b.x,(2.72-a.y)/(b.y-a.y)); return smoothstep(${oe(Gt-.36)},${oe(Gt)},x); }


uniform vec4 uCat;
bool hourCat(float a,vec3 q){ return a>.54&&a<.90&&distance(q,uCat.xyz)<uCat.w; }
vec3 hourCatWay(vec3 q,float a){ vec3 s=uRoomRay, r=q-uCat.xyz-vec3(0.,-.04,0.); r=normalize(r-s*dot(r,s)+vec3(1e-4,0.,0.)); float f=clamp((a-.72)/.16,-1.,1.); return r*sqrt(1.-f*f)+s*f; }
float hourSunIn(vec3 q,vec3 n){

  float up_=q.y-(q.y>2.72&&q.x<${oe(Xe.loft)}?2.80:q.y>.50&&(q.x<${oe(Xe.room)}||q.x>${oe(Xe.dais[0])}&&q.z>${oe(Xe.dais[1])})?.52:.10);
  { vec3 d=abs(q-${Ze(Ut[0])})-${Ze(Ut[1])}; if(max(d.x,max(d.y,d.z))<0.&&n.y>.70) n=normalize(mix(n,vec3(0.,1.,0.),.90)); }
  vec3 s=uRoomRay; float t=((s.z>0.?${oe(Z.front)}:${oe(Z.back)})-q.z)/s.z; if(t<-.16) return 0.; t=max(t,0.); vec3 h=q+s*t; float soft=.020+.015*t, fine=.010+.0085*t, bar_=.78*(1.-.7*smoothstep(3.,8.,t)), on=0.;
  for(int i=0;i<5;i++){ vec4 w=s.z>0.?SUN_FRONT[i]:SUN_BACK[i]; vec2 lo=smoothstep(w.xy-soft,w.xy+soft,h.xy), hi=1.-smoothstep(w.zw-soft,w.zw+soft,h.xy); float in_=lo.x*lo.y*hi.x*hi.y;
    if(in_>.003){ float c=abs(h.x-.5*(w.x+w.z)), u=w.z-w.x>1.5?min(c,abs(c-.25*(w.z-w.x))):c, v=abs(h.y-.5*(w.y+w.w)-.028); on+=in_*(1.-(s.z<0.&&i==${R0}?0.:bar_)*max(1.-smoothstep(.010,.016+fine,u),1.-smoothstep(.010,.016+fine,v))); } }
  if(on<.003) return 0.; on*=hourPast(q,h);
  for(int i=0;i<${Te.length};i++){ float up=(TOP_Y[i]-q.y)/s.y, e=.02+.03*up; if(up>.02){ vec2 p=q.xz+s.xz*up; vec4 w=TOP_AT[i]; vec2 a=smoothstep(w.xy-e,w.xy+e,p)*(1.-smoothstep(w.zw-e,w.zw+e,p)); on*=1.-.80*a.x*a.y; } }
  for(int i=0;i<${Ae.length};i++){ float to=(STAND_Z[i].x-q.z)/s.z, e=.015+.035*to; if(to>.0&&to<t){ vec2 p=q.xy+s.xy*to; vec4 w=STAND_AT[i]; vec2 a=smoothstep(w.xy-e,w.xy+e,p)*(1.-smoothstep(w.zw-e,w.zw+e,p)); on*=1.-STAND_Z[i].y*a.x*a.y; } }
  on*=mix(smoothstep(.01,.10,up_),1.,smoothstep(.4,.8,n.y));
  return on*mix(.35,1.,smoothstep(.0,.6,t))*(t<.12?1.:mix(smoothstep(-.10,.55,dot(n,s)),smoothstep(.02,.24,dot(n,s)),smoothstep(.96,.995,abs(n.y)))); }

float hourWash(float v,vec3 q){ if(v<.02) return v; float a=v+((hourNoise(q*1.3)-.5)*.10+(hourNoise(q*4.7+3.)-.5)*.045)*smoothstep(.10,.40,v)*(1.-.5*smoothstep(.70,.95,v));
  float laid=.26*smoothstep(.02,.30,a)+.30*smoothstep(.36,.48,a)+.32*smoothstep(.62,.76,a); return mix(v,laid,.62*smoothstep(.02,.20,v)); }
vec3 hourRoomLight(vec3 c,vec3 q,vec3 n){
  float near_=0., low=1.-smoothstep(.03,.34,hourLuma(c)); for(int i=0;i<${he.length};i++){ vec3 d=max(abs(q-WIN_AT[i])-WIN_HALF[i],0.); near_=max(near_,1./(1.+dot(d,d)*7.)); }
  vec3 by=mix(uRoomBase,uRoomWin,near_*near_);
  by+=uRoomBase*low*.55*(1.-hourLuma(uRoomBase));

  if(uRoomLamp>.004){ float pool=0., fire=0., wide=0., paper=0.; for(int i=0;i<${Ee.length};i++){ vec3 d=LAMP_AT[i].xyz-q; float r2=dot(d,d), r=sqrt(r2), f_=LAMP_AT[i].w/(LAMP_AT[i].w+r2*.95), k=LAMP_UP[i]*(1.95*exp(-r2/(LAMP_AT[i].w*1.20))+.42*f_*f_); paper+=exp(-r2*70.); wide+=LAMP_UP[i]/(1.+dot(d*d,vec3(.22,.70,.22)));
    if(k>.012){ float own_=smoothstep(.10,.32,r); k*=mix(1.,.34+.80*clamp((dot(n,d)+.35)/(r+.35),0.,1.),own_)*(1.-.55*own_*smoothstep(.05,.95,-d.y/max(r,.001)))*hourPast(q,LAMP_AT[i].xyz); } if(i==${Ee.length-1}) fire=k; else pool+=k; }
    pool=hourWash(1.-exp(-pool*1.05),q); fire=hourWash(fire,q+7.); by+=uRoomLamp*((1.-pool)*(1.-exp(-wide*.45))*vec3(.115,.066,.028)+pool*vec3(1.20,.815,.390)+fire*mix(1.,uRoomFire,.35)*vec3(1.00,.43,.13)+min(paper,1.)*vec3(.34,.36,.26)); }
  if(uRoomGold.x+uRoomGold.z>.004) by+=uRoomGold*hourSunIn(q,n)*mix(2.5,.58,smoothstep(.05,.55,hourLuma(c)));
  return c*by; }
`;var ye=`
vec3 hourLin(vec3 c){ c=max(c,0.); return mix(pow((c+.055)/1.055,vec3(2.4)),c/12.92,vec3(lessThanEqual(c,vec3(.04045)))); }
vec3 hourPic(vec3 c){ c=max(c,0.); return mix(pow(c,vec3(1./2.4))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308)))); }
float hourLuma(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
`,q0=`
vec3 hourRound(sampler2D t,vec2 uv){ vec2 n=vec2(textureSize(t,1)),q=uv*n-.5,f=fract(q),i=q-f,f2=f*f,f3=f2*f;
  vec2 a=(1.-f)*(1.-f)*(1.-f)/6.,b=(4.-6.*f2+3.*f3)/6.,d=f3/6.,c=1.-a-b-d,lo=a+b,hi=c+d; vec4 at=vec4(i-.5+b/lo,i+1.5+d/hi)/vec4(n,n);
  return (textureLod(t,at.xy,1.).rgb*lo.x+textureLod(t,at.zy,1.).rgb*hi.x)*lo.y+(textureLod(t,at.xw,1.).rgb*lo.x+textureLod(t,at.zw,1.).rgb*hi.x)*hi.y; }
`,Yt=`
uniform vec3 uLandMul, uLandShade, uLandLift; uniform float uLandSat;
vec3 hourLand(vec3 c){ float l=hourLuma(c), most=max(c.r,max(c.g,c.b)), grey=1.-smoothstep(.22,.50,(most-min(c.r,min(c.g,c.b)))/max(most,.001)), late=1.-smoothstep(.14,.45,hourLuma(uLandMul));

  return (mix(vec3(l),c,uLandSat)*mix(uLandShade,uLandMul,smoothstep(.015,.23,l))+uLandLift*(.35+l))*(1.+late*grey*exp(-l*4.)*vec3(.80,1.05,1.35)); }
`,xt=`
float hourHash(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float hourNoise(vec3 p){ vec3 i=floor(p),u=fract(p); u=u*u*(3.-2.*u);
  return mix(mix(mix(hourHash(i),hourHash(i+vec3(1.,0.,0.)),u.x),mix(hourHash(i+vec3(0.,1.,0.)),hourHash(i+vec3(1.,1.,0.)),u.x),u.y),
             mix(mix(hourHash(i+vec3(0.,0.,1.)),hourHash(i+vec3(1.,0.,1.)),u.x),mix(hourHash(i+vec3(0.,1.,1.)),hourHash(i+1.),u.x),u.y),u.z); }



float hourTurn(vec3 v){ return atan(dot(v.xz,vec2(.789,.615)),dot(v.xz,vec2(-.615,.789)))*.15915494; }
float hourRing(float turns,float n,float drift,vec3 q){ vec3 p=vec3(turns*n+drift,q.yz),i=floor(p),u=fract(p); u=u*u*(3.-2.*u); vec2 a=vec2(i.x,i.x+1.); a+=q.x-n*floor(a/n+.5);
  return mix(mix(mix(hourHash(vec3(a.x,i.yz)),hourHash(vec3(a.y,i.yz)),u.x),mix(hourHash(vec3(a.x,i.y+1.,i.z)),hourHash(vec3(a.y,i.y+1.,i.z)),u.x),u.y),
             mix(mix(hourHash(vec3(a.x,i.y,i.z+1.)),hourHash(vec3(a.y,i.y,i.z+1.)),u.x),mix(hourHash(vec3(a.x,i.yz+1.)),hourHash(vec3(a.y,i.yz+1.)),u.x),u.y),u.z); }
`,S0=`uniform vec3 uDeep,uFoot;

vec3 hourAirAt(float e,vec3 d,vec3 sun,out float toward){
  vec3 c=mix(uFoot,uLow,min(e/2.5,1.)); c=mix(c,uMid,clamp((e-2.5)/4.,0.,1.)); c=mix(c,uHigh,clamp((e-6.5)/6.5,0.,1.)); c=mix(c,uDeep,clamp((e-13.)/10.,0.,1.)); c=mix(c,uZen,smoothstep(23.,50.,e));
  float side=dot(normalize(d.xz+1e-5),normalize(sun.xz)); toward=smoothstep(-.35,1.,side);
  c*=mix(vec3(1.),vec3(.86,.90,1.02),uHour.y*(1.-toward));
  vec3 s=normalize(vec3(sun.x,max(sun.y,-.02),sun.z)); float r2=dot(d-s,d-s), low=exp(-e/5.)*smoothstep(.70,1.,side);
  return mix(c,uGlow,uHour.y*clamp(.62*exp(-r2/.0247)+.30*exp(-r2/.147)+.30*low,0.,.94));
}
vec3 hourAir(vec3 d,vec3 sun,out float toward){ return hourAirAt(asin(clamp(d.y,0.,1.))*57.29578,d,sun,toward); }
`,Zt=`
uniform vec3 uZen,uHigh,uMid,uLow,uGlow,uLit,uDark,uRim,uShore,uHourSun,uHourMoon;
uniform vec4 uHour;
uniform vec4 uLamps;
uniform vec4 uStar;
uniform mat3 uWheel;
uniform float uDrift;
`+ye+xt+q0+`

float hourStars(vec3 d,float n,float share,float px){
  vec3 q=d*n,id=floor(q); float h=hourHash(id+7.3); if(h>share)return 0.;
  vec3 at=id+.5+.32*(vec3(hourHash(id+1.7),hourHash(id+4.1),hourHash(id+9.2))*2.-1.);
  float off=length(cross(d,normalize(at))), size=max(.00072,.62*px), k=h/share;
  float twinkle=.80+.20*sin(uLamps.w*(1.1+2.3*k)+40.*k);
  return exp(-off*off/(size*size))*mix(.25,1.,k*k*k)*twinkle*min(1.,.00072/size+.35);
}

vec2 hourOff(vec3 d,vec3 s){ vec3 f=-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]); float a=dot(d,f),b=dot(s,f); if(a<.05||b<.05)return vec2(9.);
  vec3 q=mat3(viewMatrix)*(d/a-s/b); return q.xy; }
`+S0+`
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
`,Vt=e=>`vec3(${[e>>16,e>>8&255,e&255].map(a=>(a/255).toFixed(4)).join(",")})`,H0=`float hourDomeLuma(float t){ vec3 c=${Vt(He[0][1])};
${He.slice(1).map(([e,a],t)=>`  c=mix(c,${Vt(a)},clamp((t-${He[t][0].toFixed(2)})/${(e-He[t][0]).toFixed(2)},0.,1.));`).join(`
`)}
  return hourLuma(c); }
`;function ve(e,a,t,c=a){if(e.split(a).length!==2)throw new Error("hours: the shader has changed at: "+c.slice(0,70));return e.replace(a,()=>t)}var M0="sampledDiffuseColor.rgb=paintedSun(vSkyDirection,cloudWash(skyJoin(c,suv),vv),uSkyShift);",T0="diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);",Xt=`#include <colorspace_fragment>
 gl_FragColor.a=0.;`,ft=.3105,A0=[.139,.13,.184],Bt="vec2 suv = skySway(vec2(vMapUv.x, vv));",Kt="vec4 sampledDiffuseColor = texture2D(map,suv);",$0="vec3 soft=texture2D(map,suv,1.55).rgb;";function Po(e,a){let t=e.fragmentShader,c=t.indexOf(Bt),d=t.indexOf(Kt);if(c<0||d<c)throw new Error("hours: the shader has changed at: "+Bt);let x=t.slice(c,d);t=t.slice(0,c)+`float sails=step(${ft},vv), haze_=(1.-smoothstep(0.,vv>${ft}?.026:.012,abs(vv-${ft})))*clamp(abs(fract(uDrift+.5)-.5)*120.,0.,1.); vec2 gx=dFdx(vec2(vMapUv.x,vv)),gy=dFdy(vec2(vMapUv.x,vv)),suv=seatUv(vMapUv.x+uDrift*sails,vv);
         `+t.slice(d),t=ve(t,Kt,"vec4 sampledDiffuseColor=textureGrad(map,suv,gx,gy); vec3 edge_=hourRound(map,suv);"),t=ve(t,$0,"vec3 soft=textureGrad(map,suv,gx*2.93,gy*2.93).rgb;"),t=ve(t,M0,`const vec3 haze=vec3(${A0}); vec3 out_=textureGrad(map,suv,gx*18.4,gy*18.4).rgb; out_=mix(out_,haze,haze_); c=mix(c,haze,haze_); edge_=mix(edge_,haze,haze_);
         vec2 way_=hourWay(normalize(vSkyDirection)); vec4 form_=uHour.x>0.?hourForm(map,suv,way_):vec4(0.); vec3 hour=hourSky(cloudWash(skyJoin(c,suv),vv),cloudWash(skyJoin(out_,suv),vv),cloudWash(skyJoin(edge_,suv),vv),vSkyDirection,0.,form_,uHour.x>0.?hourBillow(suv,way_):vec3(0.),uHour.x>0.?hourInside(map,suv):vec2(0.));
         if(uHour.x<.999){ vec2 own=seatUv(vMapUv.x,vv); vec3 day=textureGrad(map,own,gx,gy).rgb; day+=clamp(day-textureGrad(map,own,gx*2.93,gy*2.93).rgb,-.085,.085)*.62*smoothstep(-.25,.06,day.r-day.b)*smoothstep(.27,.37,vv);
           hour=mix(paintedSun(vSkyDirection,cloudWash(skyJoin(day,own),vv),uSkyShift),hour,uHour.x); }
         sampledDiffuseColor.rgb=hour;`);let z="void main() {";t=ve(t,z,`vec2 seatUv(float u_,float vv){
${x.replaceAll("vMapUv.x","u_")}
 return suv; }
${z}`),e.fragmentShader=Zt+t,a&&(e.fragmentShader=ve(e.fragmentShader,"#include <colorspace_fragment>",Xt))}function Co(e){e.fragmentShader=Zt+H0+ve(e.fragmentShader,T0,`vec3 day=domeBlue(1.0-vUv.y,gl_FragCoord.xy);
   float mark=hourLuma(hourPic(day))-hourDomeLuma(1.0-vUv.y);
   diffuseColor.rgb=mix(day,hourSky(vec3(.02,.10,.30),vec3(.02,.10,.30),vec3(.02,.10,.30),vDomeDirection,.9*mark,vec4(0.),vec3(0.),vec2(0.)),uHour.x);`),e.fragmentShader=ve(e.fragmentShader,"#include <colorspace_fragment>",Xt)}var F0=[["if (uShOn > 0.5) {","if (uShOn > 0.01) {"],["col *= 1.0 + ripple;",`col *= 1.0 + ripple;
      if(uHour.x>.01){ vec2 run=vWorld.xz-wd*uTime*3.1, over=vec2(dot(run,wd),dot(run,vec2(-wd.y,wd.x))); float gust=vnoise(over*vec2(.021,.0125)+uTime*.016), paw=smoothstep(.54,.70,gust)*smoothstep(4.,16.,d)*(1.-smoothstep(500.,1100.,d));
        if(paw>.003){ float fine=vnoise(vec2(across*.55-uTime*.9,depth*2.6-uTime*1.3)), broad=vnoise(vec2(across*.16-uTime*.5,depth*.62-uTime*.7)), show=mix(broad,fine,VIS(.38,depthPx)); col=mix(col,mix(uLakeNear,uLakeFar,.35+.30*show),.42*paw*(.55+.9*show)*uHour.x); } }`],["litSun = sum / float(n);","litSun = mix(1.0, sum / float(n), uShOn);"],["smoothstep(0.0, 900.0, d));",`smoothstep(0.0, 900.0, d));
      base=mix(base,mix(uLakeNear,uLakeFar,smoothstep(20.,900.,d)),uHour.x);`],["vec3 refl = textureLod(tDiffuse, vec2(st.x, min(st.y - 0.5 * vs, yTop)), lod).rgb * 0.5;","vec4 seen = textureLod(tDiffuse, vec2(st.x, min(st.y - 0.5 * vs, yTop)), lod) * 0.5;"],["refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop)), lod).rgb * 0.3;","seen += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop)), lod) * 0.3;"],["refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop)), lod).rgb * 0.2;",`seen += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop)), lod) * 0.2;
      vec3 refl = mix(seen.rgb,hourLand(seen.rgb),clamp(seen.a,0.,1.));`],["refl = mix(vec3(rl), refl, 0.84) * vec3(0.94, 0.97, 1.02);","refl = mix(vec3(rl), refl, mix(.84,1.06,uHour.x)) * mix(vec3(0.94, 0.97, 1.02),vec3(1.17,1.16,1.16),uHour.x);"],["refl += max(mix(0.28, 0.19, solid) - rl2, 0.0);","refl += max(mix(0.28, 0.19, solid)*uLake.x - rl2, 0.0);"],["vec3 glow = mix(vec3(0.680, 0.620, 0.550), refl, 0.25);","vec3 glow = mix(mix(vec3(0.680, 0.620, 0.550),uLakeGlow,uHour.x), refl, mix(.25,.62,uHour.x));"],["col = mix(col, meltTo, smoothstep(1400.0, 2500.0, d));","col = mix(col, mix(mix(meltTo,uLakeGlow,uHour.x),refl,.72*uHour.x), smoothstep(1400.0, 2500.0, d));"],["float cloudStrokes = 1.0;","float cloudStrokes = 1.0 - uHour.x;"],["/ 0.47), 0.72 * open * (1.0 - 0.75 * peach));","/ 0.47), 0.72 * open * (1.0 - 0.75 * peach) * (1.0 - uHour.x));"],["vec3 sandW=lakeBed(vWorld.xz,.045+.17*max(coast,0.)+.016*coast*coast,slant,litSun,uTime,bent,floorX,floorY);",`vec3 sandW=lakeBed(vWorld.xz,.045+.17*max(coast,0.)+.016*coast*coast,slant,litSun,uTime,bent,floorX,floorY);
        sandW=mix(sandW,hourPic(hourLand(hourLin(sandW))),uHour.x);`],["transmission=.92*tide*","transmission=.92*(1.-uHour.x)*tide*"],["col=mix(col,vec3(.79,.79,.73)*mix(","col=mix(col,mix(vec3(1.),uLakeFoam,uHour.x)*vec3(.79,.79,.73)*mix("],["col += glaze * (vec3(","col += uLake.x * glaze * (vec3("],["col+=nearRipple*(vec3(","col+=uLake.x*nearRipple*(vec3("],["col += vec3(.058,.051,.037)*wash;","col += uLake.x*vec3(.058,.051,.037)*wash;"],["back_ = vec3(.735,.800,.820);","back_ = mix(uLakeFoam,uLakeGlow,.35); back_ = mix(vec3(.735,.800,.820),back_+uLakeSpark*.42*pow(max(1.-dot(back_,vec3(.299,.587,.114)),0.),2.),uHour.x);"],["col = mix(col, vec3(0.816,0.792,0.741), streak","col = mix(col, mix(vec3(0.816,0.792,0.741),uLakeGlow,uHour.x), streak"],["smoothstep(0.8, 1.9, ang)","smoothstep(mix(.8,.2,uHour.x), mix(1.9,.9,uHour.x), ang)"],["* smoothstep(0.0, 0.08, Ls.y)","* mix(smoothstep(0.0, 0.08, Ls.y),1.,uHour.x)*uLake.y"],["float likely = exp(","float likely = uLake.y*exp("],["col = mix(col, vec3(1.0, 0.93, 0.76), uGlitter.z * pr + uGlitter.w * glint);",`if(uHour.x<.01) col=mix(col,vec3(1.0,0.93,0.76),uGlitter.z*pr+uGlitter.w*glint);
        else {

          vec2 eye_=vWorld.xz-cameraPosition.xz, g_=vec2(dot(eye_,vec2(-gn.y,gn.x)),dot(eye_,gn)); float off=degrees(atan(g_.x,max(g_.y,.001))), dep=max(ang,.04), dn_=min(dep,6.), rows=log2(dn_/.10)*5.2+max(dep-6.,0.)*1.25+.10*sin(off*.5+uTime*.16), road=0., px_=max(fwidth(rows),1e-4);
          for(int i=0;i<2;i++){ float r=rows+float(i)*.5, id=floor(r)+float(i)*57., k1=hash(vec2(id,3.1)), long_=mix(.8,2.4,k1)*(.62+.42*dn_), u=off/long_+9.*hash(vec2(id,7.7))+uTime*(.05*k1-.02), cell=floor(u), a1=hash(vec2(cell,id)), a2=hash(vec2(cell+4.3,id*1.7)), a3=hash(vec2(cell*1.3,id+8.1));
            float wide_=1.25+.62*dep, env=exp(-off*off/(wide_*wide_)), blink=.72+.28*sin(uTime*(.5+.9*a2)+40.*a3), at_=abs(fract(u)-.5)/mix(.24,.47,a2), thick=mix(.10,.24,a3)*mix(1.,.62,smoothstep(.8,5.,dep))*sqrt(max(0.,1.-at_*at_));
            road=max(road,clamp((thick-abs(fract(r)-.5))/px_+.5,0.,1.)*step(at_,.999)*step(a1,env*mix(1.35,.95,smoothstep(.6,6.,dep))*(1.-smoothstep(10.,26.,dep)))*blink*(.70+.30*env)); }
          float sheen=exp(-off*off/(4.+8.*dep))*mix(.62,.24,smoothstep(.3,5.,dep));
          col=mix(col,uLakeSpark,clamp((sheen*(1.-.6*road)+.92*road)*uLake.y*uHour.x*litSun*step(0.,g_.y),0.,.95));
        }`],["col+=mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)","col+=uLake.x*mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)"]],O0=`uniform vec4 uHour, uLake; uniform vec3 uLakeNear,uLakeFar,uLakeGlow,uLakeSpark,uLakeFoam;
`+ye+Yt+xt,Go=e=>O0+F0.reduce((a,[t,c])=>ve(a,t,c),e),Uo=`uniform mat4 uUnproject,uTurn; varying vec2 vUv; varying vec3 vRay;
void main(){ vUv=uv; vec4 q=uUnproject*vec4(position.xy,1.,1.); vec3 r=q.xyz/q.w; vRay=mat3(uTurn)*(r/-r.z); gl_Position=vec4(position.xy,0.,1.); }
`,I=e=>{let a=String(+e.toFixed(4));return a.includes(".")?a:a+"."},X={front:{at:[2.229,1.146],r:.104},rear:{at:[1.466,1.622],r:.118,foot:1.432},lap:.0022},jt=e=>[e.x,e.y+.1,e.z].map(I).join(","),Qe=e=>`vec2(${e.map(I).join(",")})`,D0=`
float hourRoom(vec3 q,float eye_){
  float back=.12*step(${I(Z.back)},eye_), front=.12*step(eye_,${I(Z.front)});
  float pane=step(${I(Z.front+pe+.01)},q.z)*step(length(q.xy-${Qe(X.front.at)}),${X.front.r+X.lap})+step(q.z,${I(Z.back-pe-.01)})*step(${X.rear.foot},q.y)*step(q.y<${X.rear.at[1]}?abs(q.x-${X.rear.at[0]}):length(q.xy-${Qe(X.rear.at)}),${X.rear.r+X.lap});
  return step(${I(Z.west-pe-.01)},q.x)*step(q.x,${I(Z.east+pe+.01)})*step(${I(Z.back-pe-.01)}-back,q.z)*step(q.z,${I(Z.front+pe+.01)}+front)*step(${I(Me.up[0])}*q.y+${I(Me.up[1])}*abs(q.z-(${I(Me.ridge)})),${I(Me.sheet+.04)})*(1.-min(1.,pane)); }
`,Io=`precision highp float;
varying vec2 vUv; varying vec3 vRay;
uniform sampler2D tWorld,tDepth; uniform vec2 uLens; uniform vec3 uEye,uHourSun,uLampAt,uGlow,uRim,uMistCol; uniform vec4 uHour,uMist,uRake; uniform mat4 uToRoom; uniform vec3 uWall,uMid,uLow; uniform float uRoomOn,uEvening,uMorning; uniform vec4 uFall[16],uStep;
`+ye+Yt+xt+D0+It+`
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy), last=textureSize(tWorld,0)-1;
  vec4 c=texelFetch(tWorld,at,0); float land=clamp(c.a,0.,1.), indoors=0.; vec3 at_=uEye;
  if(uRoomOn>.5){ float z=texelFetch(tDepth,at,0).r, zl=uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)); at_=uEye+vRay*zl; indoors=hourRoom((uToRoom*vec4(at_,1.)).xyz,(uToRoom*vec4(uEye,1.)).z); }
  if(indoors>.5){

    float z0=texelFetch(tDepth,at,0).r, zl=uLens.x*uLens.y/(uLens.y-z0*(uLens.y-uLens.x));
    vec3 q=(uToRoom*vec4(at_,1.)).xyz, dx=dFdx(vRay), dy=dFdy(vRay), n=vec3(0.,1.,0.);
    if(uRoomGold.x+uRoomGold.z>.004||uRoomLamp>.004){ vec4 z4=vec4(texelFetch(tDepth,ivec2(max(at.x-1,0),at.y),0).r,texelFetch(tDepth,ivec2(min(at.x+1,last.x),at.y),0).r,texelFetch(tDepth,ivec2(at.x,max(at.y-1,0)),0).r,texelFetch(tDepth,ivec2(at.x,min(at.y+1,last.y)),0).r);
      z4=uLens.x*uLens.y/(uLens.y-z4*(uLens.y-uLens.x)); vec3 a=abs(z4.x-zl)<abs(z4.y-zl)?vRay*zl-(vRay-dx)*z4.x:(vRay+dx)*z4.y-vRay*zl, b=abs(z4.z-zl)<abs(z4.w-zl)?vRay*zl-(vRay-dy)*z4.z:(vRay+dy)*z4.w-vRay*zl;
      n=normalize(mat3(uToRoom)*cross(a,b)); if(hourCat(land,q)){ float own=land;
        for(int i=0;i<4;i++){ float o=texelFetch(tWorld,clamp(at+ivec2(i<2?2*i-1:0,i<2?0:2*i-5),ivec2(0),last),0).a; if(o>.54&&o<own) own=o; } n=hourCatWay(q,own); land=1.; } }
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
          *(1.-step(q.z,-7.83)*step(2.7,q.y)*step(min(abs(abs(q.x-${I(it[0])})-${I(ct)}),abs(abs(q.x-(${I(it[1])}))-${I(ct)})),.30));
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
        vec2 by=abs(q.xz-vec2(q.x>1.7?${I(Ye[1][0])}:${I(Ye[0][0])},${I(Ye[0][1])})); float stack=step(max(by.x,by.y),mix(.388,.56,smoothstep(8.02,8.42,q.y)))*step(7.45,q.y)*(1.-smoothstep(1.6,2.1,mine.r/max(mine.g,.001))*step(.02,l));
        float lime=.72+.36*hourNoise(q*vec3(3.1,2.3,3.1))+.30*hourNoise(q*vec3(17.,11.,17.));
        float dark_=1.-smoothstep(.18,.40,hourLuma(uLandShade));
        lit+=stack*(1.-smoothstep(.05,.17,l))*uLandShade*mix(mix(vec3(.125,.066,.046),vec3(.050,.040,.050),uMorning),vec3(.074,.046,.048),dark_)*lime*(.35+1.15*smoothstep(0.,.045,l)); }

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
        bool ahead_=q.z>-3.5; vec3 to=(ahead_?vec3(${jt(lt.front)}):vec3(${jt(lt.rear)}))-q; float r=length(to);
        if(r<4.6){ to/=max(r,.02); vec3 n=mat3(uToRoom)*(face0/max(length(face0),1e-9)); float turned=clamp(abs(dot(n,to)),0.,1.);
          float hood=1.-.86*smoothstep(-.02,.62,-to.y-.10), fall=(1./(.075+2.2*r*r)+1.35*exp(-r*r*.58))*(1.-smoothstep(2.6,4.6,r));
         
          lit+=mix(mine,vec3(l),.30)*vec3(1.,.50,.165)*fall*hood*(.42+.58*turned)*uStep.z*.50; }
        float pane=ahead_?(1.-smoothstep(${I(X.front.r-.01)},${I(X.front.r)},length(q.xy-${Qe(X.front.at)})))*step(${I(Z.front+pe)},q.z)*step(q.z,1.05)
          :step(${I(X.rear.foot)},q.y)*step(q.y<${I(X.rear.at[1])}?abs(q.x-${I(X.rear.at[0])}):length(q.xy-${Qe(X.rear.at)}),${I(X.rear.r)})*step(q.z,-7.45)*step(-8.1,q.z);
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
`;var{min:Jt,max:W0,ceil:dt,sin:N0,cos:P0,sqrt:pt}=Math,C0=`attribute vec4 beat,pose; uniform float uTwin; attribute vec4 cell,mid;
vec4 aloft(vec3 p){ vec4 v=viewMatrix*vec4(p,1.),q=projectionMatrix*v; if(uTwin>.5)return cameraPosition.y>0.?vec4(2.,2.,2.,1.):q; return vec4(cell.xy+(q.xy/q.w-mid.xy)*cell.zw,(-v.z-mid.z)/mid.w*.9,1.); }
`,G0=`attribute vec4 cell,mid,air; attribute vec3 span; varying vec2 vUv; varying vec4 vAir; varying vec3 vSpan;
void main(){ vec2 c=position.xy; vUv=(cell.xy+c*span.xy*cell.zw)*.5+.5; vAir=air; vSpan=vec3(mid.z-.5*mid.w,0.,0.); gl_Position=vec4(mid.xy+c*span.xy,0.,1.); }
`,U0=`precision highp float; varying vec2 vUv; varying vec4 vAir; varying vec3 vSpan; uniform sampler2D tSheet,tDepth; uniform vec2 uLens;
`+ye+`
void main(){ vec2 a=.25*fwidth(vUv); vec4 c=.25*(textureLod(tSheet,vUv+a,0.)+textureLod(tSheet,vUv-a,0.)+textureLod(tSheet,vUv+vec2(a.x,-a.y),0.)+textureLod(tSheet,vUv+vec2(-a.x,a.y),0.)); if(c.a<.004)discard;
 ivec2 at=ivec2(gl_FragCoord.xy),last=textureSize(tDepth,0)-1; float s=0.; for(int i=0;i<5;i++){ ivec2 o=i==0?ivec2(0):i==1?ivec2(1,0):i==2?ivec2(-1,0):i==3?ivec2(0,1):ivec2(0,-1); float d=texelFetch(tDepth,clamp(at+o,ivec2(0),last),0).r; s+=step(vSpan.x,uLens.x*uLens.y/(uLens.y-d*(uLens.y-uLens.x)))*(i==0?.4:.15); }
 vec3 rgb=mix(c.rgb/c.a,vAir.rgb,vAir.a); c.a*=s; gl_FragColor=vec4(hourPic(rgb)*c.a,c.a); }
`,Qt={side:Ce,fog:!1,transparent:!0,blending:Ge,blendSrc:Ie,blendDst:ke},$e=new te,ht=new te,e0=new te,Fe=new te,I0=new st(0);function t0(e,a,t,{whole:c=46,phone:d=!1}={}){let x=new Ke,z=new nt,S=new nt,q=new Ft(-1,1,1,-1,0,1);x.name=e.name,z.matrixWorldAutoUpdate=!1;let g=(o,s=4)=>{let u=new Se(new Float32Array(o*s),s);return u.setUsage(ze),u},b=o=>new qe({name:e.name+(o?", in the lake":""),uniforms:{...t,uTwin:{value:+o}},vertexShader:C0+e.vertex,fragmentShader:`precision highp float;
`+ye+e.fragment,...Qt,...o?{blendSrcAlpha:Ue,blendDstAlpha:ke}:{}}),N=b(!1),R=(o,s,u)=>{let i=e.geometry(o),f={beat:g(a),pose:g(a),cell:g(a),mid:g(a)};for(let v in f)i.setAttribute(v,f[v]);let m=new je(i,s,a);return m.name=e.name,m.frustumCulled=!1,m.visible=!1,m.instanceMatrix.setUsage(ze),u.add(m),{m,...f,n:0}},A=[R(0,N,z),R(1,N,z)],_=R(0,b(!0),x);_.m.onBeforeRender=(o,s,u)=>{_.m.count=u.matrixWorld.elements[13]>0?0:C};let H=new Ot,W=new $t(2,2),O={cell:g(a),mid:g(a),air:g(a),span:g(a,3)};H.setIndex(W.index),H.setAttribute("position",W.attributes.position);for(let o in O)H.setAttribute(o,O[o]);let D={tSheet:{value:null},tDepth:{value:null},uLens:{value:new Ht}},P=new At(H,new qe({name:e.name+", laid on the picture",uniforms:D,vertexShader:G0,fragmentShader:U0,depthTest:!1,depthWrite:!1,...Qt}));P.frustumCulled=!1,S.add(P);let C=0,M=null,B=0,ie=Array.from({length:a},()=>({far:0,size:1,on:1,x:0,y:0,d:0,rx:0,ry:0,px:0,cx:0,cy:0})),V=[],p=new st,k=new Mt,l=d?1024:2048,r=()=>{M?.dispose(),M=null};function n(o,s,u=null,i=0,f=1/0){if(!C||!x.visible)return M&&++B>600&&r(),0;B=0;let m=s.projectionMatrix.elements;V.length=0,s.updateMatrixWorld();for(let h=0;h<C;h++){let E=ie[h];Fe.fromArray(_.m.instanceMatrix.array,h*16+12).applyMatrix4(s.matrixWorldInverse);let F=E.size*e.reach;if(E.d=-Fe.z,E.d<F*1.6||E.d<i||E.d>=f)continue;Fe.applyMatrix4(s.projectionMatrix),E.x=Fe.x,E.y=Fe.y;let U=1.06*F/pt(E.d*E.d-F*F)+1e-4;E.rx=U*m[0]*pt(1+(E.x/m[0])**2)+3/o.width,E.ry=U*m[5]*pt(1+(E.y/m[5])**2)+3/o.height,!(Math.abs(E.x)-E.rx>1||Math.abs(E.y)-E.ry>1)&&(E.px=E.rx*o.width,E.i=h,V.push(E))}if(!V.length)return 0;V.sort((h,E)=>E.ry-h.ry);let v=2,y=0;for(let h=0;h<12;h++,v*=.84){let E=0,F=0,U=0;for(let $ of V)$.w=Jt(l,dt($.rx*o.width*v)+4),$.h=Jt(l,dt($.ry*o.height*v)+4),E+$.w>l&&(E=0,F+=U,U=0),$.cx=E,$.cy=F,E+=$.w,U=W0(U,$.h);if(y=F+U,y<=l)break}if(y>l)return 0;y=dt(y/128)*128,M?M.height<y&&M.setSize(l,y):M=new rt(l,y,{minFilter:ot,magFilter:ot,colorSpace:at,samples:4,generateMipmaps:!1});for(let h of A)h.n=0;V.sort((h,E)=>E.d-h.d);let w=0;for(let h of V){let E=A[h.px*1.5>c?1:0],F=E.n++,U=(h.cx+h.w/2)/l*2-1,$=(h.cy+h.h/2)/M.height*2-1,K=(h.w-4)/l/h.rx,J=(h.h-4)/M.height/h.ry,Y=h.size*e.reach;for(let le=0;le<16;le++)E.m.instanceMatrix.array[F*16+le]=_.m.instanceMatrix.array[h.i*16+le];for(let le of["beat","pose"])for(let ge=0;ge<4;ge++)E[le].array[F*4+ge]=_[le].array[h.i*4+ge];E.cell.setXYZW(F,U,$,K,J),E.mid.setXYZW(F,h.x,h.y,h.d,Y),O.cell.setXYZW(w,U,$,K,J),O.mid.setXYZW(w,h.x,h.y,h.d,Y),O.span.setXYZ(w,h.rx,h.ry,0),u?u(h.d,k):k.set(0,0,0,0),O.air.setXYZW(w++,k.x,k.y,k.z,k.w)}for(let h of A)h.m.count=h.n,h.m.visible=h.n>0,h.n&&(h.m.instanceMatrix.needsUpdate=h.beat.needsUpdate=h.pose.needsUpdate=h.cell.needsUpdate=h.mid.needsUpdate=!0);for(let h in O)O[h].needsUpdate=!0;H.instanceCount=w;let{renderer:L}=n,T=L.autoClear,G=L.getClearAlpha();return L.getClearColor(p),L.setClearColor(I0,0),L.autoClear=!0,M.viewport.set(0,0,l,M.height),L.setRenderTarget(M),L.render(z,s),D.tSheet.value=M.texture,D.tDepth.value=o.depthTexture,D.uLens.value.set(s.near,s.far),L.setClearColor(p,G),L.autoClear=!1,L.setRenderTarget(null),L.render(S,q),L.autoClear=T,w}return{mesh:x,stage:z,parts:A,draw:n,light:t,get shown(){return C},get sheet(){return M},get triangles(){return A.reduce((o,s)=>o+s.n*s.m.geometry.index.count/3,0)},begin(){C=0},end(){_.m.count=C,_.m.visible=C>0,C&&(_.m.instanceMatrix.needsUpdate=_.beat.needsUpdate=_.pose.needsUpdate=!0)},put(o,s,u,i,f,m,v,y,w=0,L=0,T=0,G=0){if(C>=a||y<=.01)return;$e.copy(s).normalize(),ht.set($e.z,0,-$e.x).normalize(),e0.crossVectors($e,ht);let h=P0(u),E=N0(u),F=_.m.instanceMatrix.array,U=C*16;ie[C].size=i;for(let $=0;$<3;$++){let K=ht.getComponent($),J=e0.getComponent($);F[U+$]=(K*h+J*E)*i,F[U+4+$]=(J*h-K*E)*i,F[U+8+$]=$e.getComponent($)*i,F[U+12+$]=o.getComponent($)}F[U+3]=F[U+7]=F[U+11]=0,F[U+15]=1,_.beat.setXYZW(C,f,m,v,y),_.pose.setXYZW(C++,w,L,T,G)},async prepare(o,s,u=null,i=null){n.renderer=o;let f=o.getRenderTarget(),m=[],v={traverse:y=>A.forEach(w=>y(w.m)),traverseVisible(){}};try{let y=M||(M=new rt(16,16,{colorSpace:at,samples:4}));o.setRenderTarget(y),m.push(o.compileAsync(v,q,z)),o.setRenderTarget(null),m.push(o.compileAsync(S,q)),r(),u&&(o.setRenderTarget(s),m.push(o.compileAsync({traverse:w=>w(_.m),traverseVisible(){}},i,u)))}finally{o.setRenderTarget(f)}await Promise.all(m)},dispose:r}}var{sin:Re,cos:et,max:fe,min:gt,hypot:o0,sqrt:yt,PI:wt,abs:a0}=Math,Oe=(e,a)=>{let t=0;for(;t<e.length-2&&a>e[t+1][0];)t++;let c=e[fe(0,t-1)],d=e[t],x=e[t+1],z=e[gt(e.length-1,t+2)],S=x[0]-d[0],q=gt(1,fe(0,(a-d[0])/S)),g=q*q,b=g*q;return d.slice(1).map((N,R)=>{let A=R+1,_=(x[A]-N)/S,H=c===d?_:(N-c[A])/(d[0]-c[0]),W=x===z?_:(z[A]-x[A])/(z[0]-x[0]),O=(C,M)=>C*M<=0?0:2*C*M/(C+M),D=c===d?_:O(H,_),P=x===z?_:O(_,W);return N*(2*b-3*g+1)+D*S*(b-2*g+q)+x[A]*(3*g-2*b)+P*S*(b-g)})},V0=[{rings:8,sides:6,bill:1,st:7,ch:2,arm:1,k:3,tail:2},{rings:19,sides:14,bill:5,st:12,ch:4,arm:8,k:5,tail:8}];function r0({BODY:e,BILL:a,STUB:t,EYE:c,HALF:d,WRIST:x,WING:z,HAND:S,ARM:q,FAN:g,FEET:b,TIGHT:N,UNEVEN:R=0},A=1){let _=V0[A],H=[],W=[],O=[],D=[],P=[],C=0,M=(l,r,n,o=[0,0,0,0])=>{let s=o0(...r)||1;return H.push(...l),W.push(r[0]/s,r[1]/s,r[2]/s),O.push(...n),D.push(...o),C++},B=(l,r,n)=>{for(let o=0;o<n;o++)P.push(l+o,l+o+1,r+o,l+o+1,r+o+1,r+o)},ie=(l,r,n,o,s=null)=>{let u=-1;for(let i=0;i<=r;i++){let f=s?s[i]:l[0][0]+(l.at(-1)[0]-l[0][0])*i/r,m=.003,[v,y,w,L=0]=Oe(l,f),T=Oe(l,f-m),G=Oe(l,f+m),h=(G[0]-T[0])/(2*m),E=(G[1]-T[1])/(2*m),F=(G[2]-T[2])/(2*m),U=C;for(let $=0;$<=n;$++){let K=$/n*2*wt,J=Re(K),Y=et(K);M([J*y,v+Y*w,f],[J*w,Y*y,-(J*J*E*w+Y*(h+Y*F)*y)],[o,L,Y,i/r])}u>=0&&B(u,U,n),u=U}},V=null;if(N&&A)for(V=e.map(l=>l[0]);V.length<22;){let l=0;for(let r=1;r<V.length-1;r++)V[r+1]-V[r]>V[l+1]-V[l]&&(l=r);V.splice(l+1,0,(V[l]+V[l+1])/2)}if(ie(e,V?21:_.rings,_.sides,0,V),_.bill>1)ie(a,_.bill,8,1);else{let l=M([-t[0],t[1],t[2]],[-1,.4,.2],[1,0,.5,0]),r=M([t[0],t[1],t[2]],[1,.4,.2],[1,0,.5,0]),n=M([0,t[3],t[2]],[0,-1,.2],[1,0,-.8,0]),o=M([0,t[4],t[5]],[0,.2,1],[1,0,0,1]);P.push(l,o,r,r,o,n,n,o,l)}if(A)for(let l of[1,-1]){let[n,o,s]=c,u=(m,v)=>{let[y,w,L]=Oe(e,v);return w*yt(fe(0,1-((m-y)/L)**2))},i=(m,v,y)=>M([l*(u(m,v)+.001+.0016*(1-y)),m,v],[l,.15,.25],[2,0,y,0]),f=i(n,o,0);for(let m=0;m<9;m++){let v=m/9*2*wt;i(n+Re(v)*s*.92,o+et(v)*s,1)}for(let m=0;m<9;m++)P.push(f,f+1+m,f+1+(m+1)%9)}let p=(l,r,n,o,s,u,i=A)=>{let f=o0(r[0]-l[0],r[1]-l[1]),m=(r[0]-l[0])/f,v=(r[1]-l[1])/f,y=i?2:1,w=-1;for(let L=0;L<=_.k;L++){let T=1-(1-L/_.k)**1.7,G=n*gt(1,.6+1.6*T)*yt(fe(0,1-fe(0,(T-o)/(1-o))**2.2))+3e-4,h=C;for(let E=0;E<=y;E++){let F=E/y*2-1;u(l[0]+(r[0]-l[0])*T-v*G*F,l[1]+(r[1]-l[1])*T+m*G*F,s+(1-a0(F))*n*.07,T,F)}w>=0&&B(w,h,y),w=h}};for(let l of[1,-1]){for(let o of[1,-1]){let s=-1;for(let u=0;u<=_.st;u++){let i=z.at(-1)[0]*u/_.st,[f,m,v]=Oe(z,i),y=C;for(let w=0;w<=_.ch;w++){let L=(w/_.ch)**1.35,T=yt(L)*(1-L)*2.6,G=v*(o>0?T:-.4*T)+(f-m)*.1*4*L*(1-L)*(1-i),h=o>0?.34-.62*L**.7:-.2+.3*L;M([l*i,G,f+(m-f)*L],[0,o,h],[3,L,o,i],[l*fe(i,5e-4),G,1,0])}s>=0&&(l*o>0?B(s,y,_.ch):B(y,s,_.ch)),s=y}}let r=(o,s,u,i,f,m,v,y)=>p([u[0]*d,u[1]],[i[0]*d,i[1]],f,m,v,(w,L,T,G,h)=>M([l*w/d,T,L],[0,1,.12*h],[o,s,G,h],[l*fe(w/d,5e-4),T,1,y*G*G])),n=_.arm;if(A)for(let o=0;o<n;o++){let s=.015+(x+.045)*o/(n-1);r(4,o/(n-1),[s,.02],[s+.012+.02*o/n,q[0]+(q[1]-q[0])*(o/n)**2+R*Re(o*2.4)*Re(o*1.1+.6)],.5*(x+.06)*d/n*1.25,.8,.0016*(o%2)+6e-4*o,.008)}else for(let[o,s]of[[0,.24],[.24,.5]]){let u=M([l*o,0,0],[0,1,0],[4,o*2,.2,0],[l*fe(o,5e-4),0,1,0]),i=M([l*s,0,0],[0,1,0],[4,s*2,.2,0],[l*s,0,1,0]),f=M([l*o,0,q[0]],[0,1,0],[4,o*2,1,0],[l*fe(o,5e-4),0,1,.008]),m=M([l*s,0,q[1]],[0,1,0],[4,s*2,1,0],[l*s,0,1,.008]);P.push(u,i,f,i,m,f)}S.forEach(([o,s,u,i,f],m)=>{(A||m%2||m===0)&&r(5,m/7,[o,s],[u,i],f*(A?1:1.75),.56,-9e-4*m+.004,.016+.006*m)})}for(let l=0;l<_.tail;l++){let r=(l+.5)/_.tail*2-1;p([0,0],[0,-1],(A?g.wide:g.wide*2.5)/g.long,.78,0,(n,o,s,u,i)=>M([r*.06,g.y-.0022*a0(r)+s*.1,0],[0,1,.1],[6,r,u,i],[n*g.long,o*g.long*(1-.07*r*r),0,0]),0)}if(A)for(let l of[1,-1]){let r=-1;for(let[n,o,s,u]of b){let i=C;for(let f=0;f<=6;f++){let m=f/6*2*wt;M([l*.02+Re(m)*s,o+et(m)*u,n],[Re(m)*u,et(m)*s,0],[7,0,0,0])}r>=0&&B(i,r,6),r=i}}let k=new Be;for(let[l,r,n]of[["position",H,3],["normal",W,3],["mark",O,4],["wing",D,4]])k.setAttribute(l,new Ve(r,n));return k.setIndex(P),k}var B0=({root:e,long:a,wide:t="position.z",fold:c="",lift:d="beat.z",hand:x="pose.w"})=>` if(wing.z>.5){ float side=sign(wing.x),s=abs(wing.x),up=max(cos(ph-.35),0.)*deep,a=0.,w=0.; vOut=s; vec2 q=vec2(0.); float back=0.;
  for(int i=0;i<10;i++){ float k=(float(i)+.5)/10.*s;
   a=mix(.34,-.13,smoothstep(.20,.62,k))+${d}*(1.-.9*k)-.12*smoothstep(.72,1.,k)+deep*(sin(ph-1.15*k)*(.82+.38*k)+.06)-up*.85*smoothstep(.30,.72,k);
   w=(${x}+up*1.25)*smoothstep(.22,.74,k)-(.35*${x}+up*.42)*smoothstep(.0,.34,k)*(1.-smoothstep(.34,.60,k)); ${c}q+=vec2(cos(a),sin(a))*cos(w)*(s/10.)*${a}; back+=sin(w)*(s/10.)*${a}; }
  vec3 L=vec3(cos(a),sin(a),0.),U=vec3(-sin(a),cos(a),0.),span=cos(w)*L-vec3(0.,0.,sin(w)),fwd=vec3(0.,0.,cos(w))+sin(w)*L; float twist=deep*.26*cos(ph-.7*s)*s-.05;
  float air=wing.w*(.6-deep*3.4*cos(ph-1.1)); p=${e}+vec3(q,-back)+fwd*${t}+U*(wing.y-position.z*twist*step(.0,s)+air); n=span*normal.x+U*normal.y+fwd*(normal.z+twist*normal.y); p.x*=side; n.x*=side; }`,s0=({HALF:e,ROOT:a,FAN:t,HEAD:c})=>`attribute vec4 mark,wing; varying vec3 vN,vP,vO; varying vec4 vMark; varying float vOut,vOn;
void main(){ vec3 p=position,n=normal; vMark=mark; vOn=beat.w; vOut=0.; vO=position; float ph=beat.x,deep=beat.y;
${B0({root:`vec3(${a[0].toFixed(3)},${a[1].toFixed(3)},0.)`,long:e.toFixed(3)})}
 else if(mark.x>5.5&&mark.x<6.5){ float a=position.x/.06,t=a*(.15+.85*pose.z),c=cos(t),d=sin(t); p.x=c*wing.x-d*wing.y+a*.022; p.z=${t.from.toFixed(3)}+c*wing.y; p.y+=.10*wing.y*deep*sin(ph-1.6); }
 float body=1.-smoothstep(${c[0].toFixed(3)},${c[1].toFixed(3)},p.z)*step(wing.z,.5); p.y-=deep*sin(ph-.45)*.045*body;
 if(wing.z<.5&&position.z>${c[2].toFixed(3)}&&mark.x<2.5){ float k=smoothstep(${c[2].toFixed(3)},${c[3].toFixed(3)},position.z),a=pose.x*k,b=pose.y*k; vec3 o=vec3(0.,${c[4].toFixed(3)},${c[5].toFixed(3)}); p-=o; p.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*p.yz; n.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*n.yz; p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz; n.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*n.xz; p+=o; }
 mat4 m=modelMatrix*instanceMatrix; vec4 q=m*vec4(p,1.); vN=mat3(m)*n; vP=q.xyz; gl_Position=aloft(q.xyz); }
`,n0=e=>`uniform vec3 uAmb,uKey,uKeyAt,uAir; uniform float uHaze; varying vec3 vN,vP,vO; varying vec4 vMark; varying float vOut,vOn;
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
`;var{sin:De,max:kt,min:tt,PI:K0,abs:bt,sign:j0}=Math,Y0=[[-.232,.012,.004,.003,0],[-.224,.012,.021,.009,0],[-.182,.009,.034,.022,0],[-.118,.001,.052,.044,.4],[-.045,-.008,.068,.065,1],[.03,-.014,.076,.078,1],[.092,-.01,.071,.075,1],[.138,.003,.057,.06,.6],[.174,.02,.0465,.049,0],[.206,.033,.0435,.045,0],[.238,.039,.042,.043,0],[.264,.037,.0345,.0355,0],[.281,.033,.0225,.024,0],[.29,.031,.0115,.0135,0]],Z0=[[.28,.0315,.011,.0128],[.305,.03,.0076,.0102],[.327,.0275,.0064,.0098],[.342,.023,.0046,.0082],[.351,.017,.002,.004],[.353,.0135,6e-4,.001]],X0=.74,J0=.43,Q0=.84,eo=[[0,.086,-.072,.026],[.12,.096,-.07,.024],[.28,.12,-.058,.02],[.43,.138,-.04,.016],[.55,.118,-.03,.012],[.68,.072,-.034,.009],[.79,.022,-.05,.007],[.87,-.018,-.058,.004]],to=[[.46,.02,.52,-.15,.0225],[.5,.03,.59,-.16,.022],[.55,.03,.665,-.171,.0215],[.6,.03,.74,-.18,.0205],[.645,.03,.815,-.186,.0195],[.68,.035,.885,-.184,.0185],[.71,.04,.95,-.17,.0172],[.735,.046,1,-.142,.0165]],i0={BODY:Y0,BILL:Z0,STUB:[.011,.036,.28,.019,.018,.352],EYE:[.05,.247,.0088],HALF:X0,WRIST:J0,WING:eo,HAND:to,ARM:[-.128,-.148],UNEVEN:.012,ROOT:[.03,.028],FAN:{from:-.196,y:.011,long:.15,wide:.0185},HEAD:[.1,.22,.12,.24,.012,.165],FEET:[[-.08,-.05,.007,.007],[-.13,-.041,.0042,.0042],[-.18,-.026,.0042,.0042],[-.2,-.022,.0062,.0046],[-.222,-.017,.0125,.0026],[-.244,-.013,.0145,.0016],[-.25,-.012,.008,8e-4]]},oo=(e=1)=>r0(i0,e),ao=` const vec3 WHITE=vec3(.975,.970,.950),GREY=vec3(.560,.640,.725),PALE=vec3(.665,.735,.800),INK=vec3(.135,.150,.200);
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
`,ro={name:"gull",geometry:oo,vertex:s0(i0),fragment:n0(ao),reach:Q0},Xo=(e,a,t)=>t0(ro,e,a,t),zt=(e,a,t)=>(t=tt(1,kt(0,(t-e)/(a-e))),t*t*(3-2*t)),we=(e,a)=>{let t=De(e*127.1+a*311.7)*43758.5453;return t-Math.floor(t)},so={phase:0,deep:0,lift:0,aside:0,down:0,tail:0,drawn:0};function Jo(e,a,t=0,c=0,d=so){let x=9.5+4*we(a,1),z=e/x+we(a,2),S=Math.floor(z),q=(z-S)*x,g=1.9+2.2*we(a+S,3),b=2.05+.2*we(a,4),N=kt(zt(.1,.8,q)*(1-zt(g,g+.9,q)),c),R=2*K0*b*e+6.28*we(a,5);d.phase=R+.28*De(R),d.deep=.5*N+.01,d.lift=.035*De(e*.83+a*2.1)+.025*De(e*1.9+a)-.05*N,d.drawn=.1+(1-N)*(.16+.13*De(e*.37+a*1.7))+.12*tt(1,bt(t));let A=_=>{let H=e/(2.3+.6*we(a,6))+a*.37+_,W=Math.floor(H),O=(we(W+a*7,8+_)-.5)*2,D=(we(W+1+a*7,8+_)-.5)*2;return O+(D-O)*zt(.8,.95,H-W)};return d.aside=.62*A(0)**3*1.2+.22*j0(t)*tt(1,bt(t)*1.5),d.down=.2+.22*kt(0,A(1)),d.tail=.16+.5*tt(1,bt(t))+.3*N*c,d}var{sin:re,cos:se,max:me,min:de,hypot:no,sqrt:_t,PI:We}=Math,xe=e=>[e>>16&255,e>>8&255,e&255].map(a=>a/255),ae=(e,a,t)=>(t=de(1,me(0,(t-e)/(a-e))),t*t*(3-2*t)),j=(e,a,t)=>e.map((c,d)=>c+(a[d]-c)*t),ne=(e,a)=>{let t=0;for(;t<e.length-2&&a>e[t+1][0];)t++;let c=e[me(0,t-1)],d=e[t],x=e[t+1],z=e[de(e.length-1,t+2)],S=x[0]-d[0],q=de(1,me(0,(a-d[0])/S)),g=q*q,b=g*q;return d.slice(1).map((N,R)=>{R++;let A=(O,D,P)=>D*P<=0?0:Math.sign(O)*de(Math.abs(O),3*de(Math.abs(D),Math.abs(P))),_=(x[R]-N)/S,H=d===c?_:A((x[R]-c[R])/(x[0]-c[0]),(N-c[R])/(d[0]-c[0]),_),W=x===z?_:A((z[R]-N)/(z[0]-d[0]),_,(z[R]-x[R])/(z[0]-x[0]));return N*(2*b-3*g+1)+H*S*(b-2*g+q)+x[R]*(3*g-2*b)+W*S*(b-g)})},Lt={swallow:{half:.756,far:[-.33,-.19,.02,.14,.215,.285,.335,.375],still:[.18,.28],body:[[-.33,.008,.022,.012,2898524,15127485],[-.24,.004,.046,.034,2898524,15325380],[-.1,-.002,.068,.062,3360110,15391174],[.04,-.004,.082,.08,3360110,15126712],[.14,0,.078,.078,3360110,14465178],[.195,.007,.067,.069,3360110,2765912],[.228,.012,.062,.064,3360110,9061424],[.28,.018,.056,.058,3360110,11031866],[.318,.019,.043,.045,5915728,11031866],[.34,.015,.023,.022,2896456,8012852],[.35,.013,.014,.011,2500666,2500666],[.375,.01,.003,.003,2500666,2500666]],eye:[.31,.031,.0435,.0085],root:[.04,.034,.02],wrist:.2,end:.29,front:[[0,.1],[.1,.135],[.2,.155],[.25,.125],[.29,.085]],thick:.015,back:[[0,-.13],[.1,-.112],[.2,-.095]],curl:-.5,vane:.94,hand:[[0,.22,.2,.033],[.35,.54,.275,.033],[.65,.9,.375,.03],[.85,1.13,.47,.025],[1,1.26,.515,.019]],tail:{n:6,from:-.3,y:.01,long:.15,fork:.42,spread:.36,w:.0215,dye:2502732,tip:2502732},dye:{arm:3360110,row:3096420,pale:4413578,flight:2567490,tip:2567490,under:9078148,lining:14206642}},owl:{half:.56,far:[-.175,-.1,0,.085,.135,.175,.205,.238],still:[.1,.15],fore:!0,body:[[-.175,.004,.02,.012,15129796,16183263],[-.13,.002,.036,.028,14471090,16446954],[-.06,-.003,.05,.046,13615264,16513006],[.02,-.005,.058,.058,13154454,16513006],[.085,-.002,.055,.057,13549470,16578800],[.12,.003,.052,.055,14076074,16578800],[.165,.007,.067,.066,14471090,16644593],[.193,.004,.0665,.0655,9072976,11570268],[.2,.003,.061,.061,16776436,16776436],[.212,.001,.044,.048,16776436,16775920],[.221,-.004,.019,.03,16775920,16511196],[.23,-.012,.0075,.016,15785144,15125924],[.238,-.022,.0015,.004,14731684,14204824]],eye:[.2185,.0125,.0235,.011],root:[.036,.028,.045],wrist:.25,end:.37,front:[[0,.098],[.1,.118],[.2,.142],[.25,.148],[.31,.126],[.37,.086]],thick:.018,back:[[0,-.118],[.12,-.12],[.25,-.112]],hand:[[0,.1,.225,.0265],[.35,.32,.24,.0265],[.65,.58,.24,.025],[.85,.8,.22,.0225],[1,.98,.19,.019]],tail:{n:8,from:-.15,y:.006,long:.11,spread:.42,w:.0195,dye:14339504,tip:15722192},dye:{arm:13154454,row:12364682,pale:15327176,flight:12166786,tip:11048826,under:16513264,lining:16644851},bars:!0,feet:{at:[-.05,-.046],back:-.292,y:-.014,out:.015,r:.0062,web:.01,dye:15721158}}},io=[{sides:5,arm:3,round:4,fly:4,fingers:5,k:2,rows:[],tail:2},{rings:17,sides:8,arm:6,round:6,fly:7,fingers:8,k:3,rows:[[.5,6,.6]],tail:6},{rings:27,sides:12,arm:7,round:7,fly:9,fingers:10,k:4,rows:[[.52,9,.56],[.24,8,.52]],tail:0}];function Et(e,a=2){let t=Lt[e],c=io[a],d=[],x=[],z=[],S=[],q=[],g=[],b=Object.fromEntries(Object.entries(t.dye).map(([p,k])=>[p,xe(k)])),N=0,R=(p,k,l,r,n=[0,0,0,0])=>{let o=no(...k)||1;return d.push(...p),x.push(k[0]/o,k[1]/o,k[2]/o),z.push(...l),S.push(...r),q.push(...n),N++},A=(p,k,l)=>{for(let r=0;r<l;r++)g.push(p+r,k+r,p+r+1,p+r+1,k+r,k+r+1)};{let p=t.body,k=a?[]:[...t.far];if(a)for(let o=0;o<=c.rings;o++)k.push(p[0][0]+(p.at(-1)[0]-p[0][0])*(1-(1-o/c.rings)**1.45));let l=t.fore?-1:p.findIndex(o=>o[2]<p[me(0,p.indexOf(o)-1)][2]&&xe(o[4])[0]-xe(o[4])[2]>.3),r=p.map(([o,s,u,i,f,m])=>[o,s,u,i,...xe(f),...xe(m)]);if(a&&l>0){let o=p[l][0],s=1;for(let u=1;u<k.length-2;u++)Math.abs(k[u]-o)<Math.abs(k[s]-o)&&(s=u);k[s]=o-4e-4,k[s+1]=o}k.sort((o,s)=>o-s);let n=-1;k.forEach((o,s)=>{let[u,i,f,...m]=ne(r,o),v=.004,y=ne(r,o-v),w=ne(r,o+v),L=(w[0]-y[0])/(2*v),T=(w[1]-y[1])/(2*v),G=(w[2]-y[2])/(2*v),h=N,E=l>0&&o>=p[l][0];for(let F=0;F<=c.sides;F++){let U=F/c.sides*2*We,$=re(U),K=se(U),J=ae(-.3,.42,K);R([$*i,u+K*f,o],[$*f,K*i,-($*$*T*f+K*(L+K*G)*i)],j(m.slice(3),m.slice(0,3),J),[s/k.length,F/c.sides,E?4:1])}n>=0&&A(n,h,c.sides),n=h})}if(a&&t.fore)for(let p of[1,-1]){let[k,l,r,n]=t.eye,o=a>1?10:6,s=R([p*r,l,k+n*.5],[p*.15,.1,1],[0,0,0],[0,0,5]);for(let u=0;u<o;u++){let i=u/o*2*We;R([p*r+se(i)*n*.86,l+re(i)*n,k-n*.15-p*se(i)*n*.55],[se(i),re(i),.6],[0,0,0],[1,0,5])}for(let u=0;u<o;u++)g.push(s,s+1+u,s+1+(u+1)%o)}else if(a)for(let p of[1,-1]){let[k,l,r,n]=t.eye,o=R([p*(r+n*.35),l,k],[p,.15,.1],[0,0,0],[0,0,5]),s=a>1?10:6;for(let u=0;u<s;u++){let i=u/s*2*We;R([p*(r-n*.1-.15*n*me(0,re(i))),l+re(i)*n,k+se(i)*n],[p*.5,re(i),se(i)],[0,0,0],[1,0,5])}for(let u=0;u<s;u++)g.push(o,o+1+u,o+1+(u+1)%s)}let _=(p,k)=>{let[l,r,n]=ne(t.body,k);return l+n*_t(me(0,1-(p/r)**2))},H=(p,[k,l,r],n,o,s,u,i,f,m,v={})=>{let{k:y=c.k,sharp:w=2.6,curl:L=0,dip:T=0,paint:G=2,lone:h=0}=v,E=-1,F=k,U=r,$=n,K=a?2:1;for(let J=0;J<=y;J++){let Y=J/y,le=s*de(1,.55+2.2*Y)*_t(me(0,1-me(0,(Y-.42)/.58)**w))+4e-4,ge=N,qt=se($),St=re($);for(let Pe=0;Pe<=K;Pe++){let be=K>1?Pe-1:Pe*2-1;R([p*(F+qt*le*be),l+T*Y+(be?0:s*.1)-(be<0?.0012:0),U+St*le*be],[p*qt*be*.22,1,St*be*.22],i.call?i(Y):j(u,i,Y),[Y,be*.5+.5,G+h],[p,f[0],f[1],m*Y*Y])}E>=0&&A(E,ge,K),E=ge,$+=L/y,F+=re($)*o/y,U-=se($)*o/y}},[W,O,D]=t.root,P=p=>ne(t.front,de(t.end,me(0,p)))[0],C=p=>ae(t.wrist-.035,t.wrist+.035,p),M=p=>ae(-.02,.045,p),B=p=>P(p)-ne(t.back,de(t.wrist,p))[0],ie=t.hand.map(p=>p);for(let p of[1,-1]){{let r=-1;for(let n=0;n<=c.arm;n++){let o=n/c.arm,s=-.022+(t.end+.022)*o,u=P(s),i=B(s)*(s>t.wrist?.34*(1-.72*ae(t.wrist,t.end,s)):.5-.16*ae(0,t.wrist,s)),f=t.thick*(1-.72*o),m=N;for(let v=0;v<=c.round;v++){let y=v/c.round*2*We,w=.5-.5*se(y),L=re(y),T=L*f*(_t(me(0,w))*(1-w)*2.3+.08),G=f*.9*(1-w*w);R([p*(W+s),O+T*(L>0?1:.55)+G*.5,D+u-i*w],[0,L*1+.001,w<.5?(.5-w)*1.6:-.05],L>=0?j(b.arm,b.row,w*.6):b.lining,[o,w,L>=0?3:3.2],[p,M(s),C(s),0])}r>=0&&A(r,m,c.round),r=m}}let k=(r,n,o)=>[W+r,O+o,D+P(r)-B(r)*n];for(let r=0;r<(t.vane&&!a?0:c.fly);r++){let n=r/(c.fly-1),o=.012+(t.wrist-.016)*n,s=k(o,.3,.001*r-.002),u=D+ne(t.back,o)[0];H(p,s,.06+.1*n,(s[2]-u)*(t.vane?.9:1+.03*(r%2)),t.wrist/c.fly*.94,j(b.flight,b.row,.55*(1-n)**2),b.black?i=>j(j(b.flight,b.row,.5),b.tip,ae(.8,.9,i)):j(b.flight,b.pale,.2),[M(o),C(o)*.5],.01,{sharp:5})}let l=t.vane?a?6:0:c.fingers;for(let r=l-1;r>=0;r--){let n=r/(l-1),o=t.wrist+(t.end-t.wrist)*n,[s,u,i]=ne(ie,n),f=b.black&&ae(.38,.62,n),m=.1+.1*(1-n);H(p,[W+o-.004,O-.0014*r+.003,D+P(o)-B(t.wrist)*m],s,u*(t.vane?.97+.03*n:1),i*(t.vane?1.45-.35*n:a?1:1.35),b.flight,b.black?v=>j(j(b.flight,b.black,f*ae(.45-.3*n,.62-.22*n,v)),b.tip,v>.93?.9:f*.85*(n>.8?ae(.7,.76,v)*(1-ae(.8,.86,v)):0)):j(b.flight,b.tip,.9),[1,ae(-.35,.1,n)],.016+.04*n,{sharp:t.vane?5-2.4*n:2.4-.8*n,curl:(t.curl??.16)*n,k:c.k+1})}if(t.vane){let r=-1,n=a?5:4,o=a?9:8,s=a?t.vane:1,u=(i,f,m,v,y)=>{let w=N;for(let[L,T]of[[i,.12],[j(i,f,.5),.5],[f,.8]])R([p*L[0],L[1]-.0035,L[2]],[0,1,0],m,[T,.5+(T-.5)*.8,2],[p,v[0],v[1],y*T*T]);r>=0&&A(r,w,2),r=w};for(let i=0;i<n;i++){let f=i/n,m=.012+(t.wrist-.016)*f,v=k(m,.3,0),y=v[2]-D-ne(t.back,m)[0],w=.06+.1*f;u(v,[v[0]+re(w)*y,v[1],v[2]-se(w)*y],j(b.flight,b.row,.55*(1-f)**2),[M(m),C(m)*.5],.01)}for(let i=0;i<=o;i++){let f=i/o,m=t.wrist+(t.end-t.wrist)*f,[v,y]=ne(ie,f),w=v+(t.curl??.16)*f*.5,L=y*de(1,s+.02*f);u([W+m-.004,O+.003-.01*f,D+P(m)-B(t.wrist)*(.1+.1*(1-f))],[W+m-.004+re(w)*L,O+.003-.01*f,D+P(m)-B(t.wrist)*.1-se(w)*L],b.flight,[1,ae(-.35,.1,f)],.016+.04*f)}}if(c.rows.forEach(([r,n,o],s)=>{for(let u=0;u<n;u++){let i=u/(n-1),f=.006+(t.wrist-.012)*i,m=B(f);H(p,k(f,r-.24,.0075+.0055*s+8e-4*u),.07+.1*i,m*o*(.84+.03*(u%2)),t.wrist/n*.98,j(b.row,b.arm,.4*s),j(b.row,b.pale,.42),[M(f),C(f)*.7],.004,{k:3,sharp:5})}if(!s||a>1)for(let u=0;u<5;u++){let i=(4-u)/4,f=t.wrist+(t.end-t.wrist)*i*.92,[m,v]=ne(ie,i);H(p,[W+f,O+.0065+.004*s-5e-4*u,D+P(f)-.012-.012*(1-i)],m*.96,v*(.4-.13*s),.015-.003*i,b.black?b.arm:j(b.row,b.flight,.45),b.black?b.row:j(b.flight,b.row,.5),[1,ae(-.35,.1,i)],.004,{k:3})}}),a)for(let r=0;r<3;r++){let n=W*(.42+.34*r),o=D+.055-.022*r;H(p,[n,_(n,o-.02)+.004,o],-.04+.07*r,t.half*(.26+.02*(r%2)),t.half*.036,b.row,j(b.row,b.pale,.6),[.1+.25*r,0],.003,{k:4,dip:_(n,o-t.half*.24)-_(n,o-.02)-.002})}}{let{n:p,from:k,y:l,long:r,fork:n=0,spread:o,w:s,dye:u,tip:i}=t.tail,f=n&&!a?4:c.tail||p,m=xe(u),v=xe(i);for(let y=0;y<f;y++){let w=(y+.5)/f*2-1,L=w<0?-1:1,T=n&&!a?Math.abs(w)>.5?1:.42:Math.abs(w)*(n?p/(p-1):1);H(L,[T*.026,l-.0045*T,k],T*o,n?r+(n-r)*T**2.4:r*(1-.1*T),s*(a>1?1:n?1.2:p/f*.8)*(n?1-.45*T:1),m,G=>j(m,v,ae(.72,.84,G)),[0,0],.004,{k:a?4:2,sharp:n?1.6:4,curl:n?-.18*T:0})}}if(a&&t.feet){let{at:[p,k],back:l,y:r,out:n,r:o,web:s,dye:u}=t.feet,i=xe(u);for(let f of[1,-1]){let m=-1,v=a>1?6:4;[[0,o*1.5,o*1.5],[.45,o,o],[.6,o*1.25,o*.9],[.78,s*.7,o*.55],[.95,s,o*.4],[1,s*.3,o*.2]].forEach(([y,w,L])=>{let T=N;for(let G=0;G<=v;G++){let h=G/v*2*We;R([f*n+re(h)*w,k+(r-k)*y+se(h)*L,p+(l-p)*y],[re(h)*L,se(h)*w,0],i,[y,G/v,6])}m>=0&&A(m,T,v),m=T})}}let V=new Be;for(let[p,k,l]of[["position",d,3],["normal",x,3],["dye",z,3],["mark",S,3],["hold",q,4]])V.setAttribute(p,new Ve(k,l));return V.setIndex(g),V}var c0=e=>{let a=d=>d.toFixed(4),t=`vec2(${a(e.root[0])},${a(e.root[1])})`,c=`vec3(${a(e.wrist)},0.,${a(e.root[2]+ne(e.front,e.wrist)[0]-.02)})`;return`uniform float uPx; attribute vec3 dye,mark; attribute vec4 hold,beat,pose; varying vec3 vN,vDye,vP,vMark,vO; varying float vOn;
vec2 turn(vec2 p,float a){ float c=cos(a),s=sin(a); return vec2(c*p.x-s*p.y,s*p.x+c*p.y); }
void main(){ vec3 p=position,n=normal; vDye=dye; vMark=mark; vO=position; vOn=beat.w; float side=hold.x, rise=cos(beat.x), late=cos(beat.x-.45), d=beat.y;
 if(hold.y>0.){ p.x*=side; n.x*=side; vec3 body=p,bn=n; float up=max(late,0.), fold=d*up*(1.+.5*up), a1=beat.z+d*(sin(beat.x)*.92+.10), a2=-beat.z*1.7-d*(.66*late+.06)-.08;
  p.y+=hold.w*(.5+pose.z)*d*3.2*(-rise)+hold.w*.5;
  vec3 q=p-vec3(${t},0.); vec3 h=q-${c}, hn=n; float swing=-.95*fold, tip=.34*d*rise;
  h.yz=turn(h.yz,tip); hn.yz=turn(hn.yz,tip); h.xz=turn(h.xz,swing); hn.xz=turn(hn.xz,swing); h.xy=turn(h.xy,a2); hn.xy=turn(hn.xy,a2); h+=${c}; q=mix(q,h,hold.z); n=normalize(mix(n,hn,hold.z));
  float gather=.30*fold*(1.-.4*hold.z), pitch=.12*d*rise; q.xz=turn(q.xz,gather); n.xz=turn(n.xz,gather); q.yz=turn(q.yz,pitch); n.yz=turn(n.yz,pitch); q.xy=turn(q.xy,a1); n.xy=turn(n.xy,a1); q.x*=1.-.07*fold;
  p=mix(body,q+vec3(${t},0.),hold.y); n=normalize(mix(bn,n,hold.y)); p.x*=side; n.x*=side; }
 p.y-=d*sin(beat.x-.45)*${a(e.half*.055)}*(1.-.85*smoothstep(${a(e.still[0])},${a(e.still[1])},position.z)*step(hold.y,.001));
 mat4 m=modelMatrix*instanceMatrix; vec4 q=m*vec4(p,1.); vN=mat3(m)*n;
 if(mark.z>2.9&&mark.z<3.3)q.xyz+=normalize(vN)*hold.y*max(0.,.62*uPx*distance(q.xyz,cameraPosition)-${a(e.thick*.5)}*(1.-.72*mark.x)*length(m[1].xyz));
 vP=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }
`},l0=e=>`uniform vec3 uAmb,uKey,uKeyAt,uAir,uAloft; uniform float uHaze; varying vec3 vN,vDye,vP,vMark,vO; varying float vOn;
float dab(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec4 h=fract(sin(vec4(i.x+i.y*57.,i.x+1.+i.y*57.,i.x+(i.y+1.)*57.,i.x+1.+(i.y+1.)*57.))*43758.5453); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
void main(){ if(vOn<.01)discard; vec3 n=normalize(vN),dye=vDye,to=cameraPosition-vP; float far_=length(to); to/=far_; float s=vMark.x,v=vMark.y,k=vMark.z,px=fwidth(vO.x)+fwidth(vO.y)+fwidth(vO.z), fine=1.-smoothstep(.004,.022,px), sheet=step(1.5,k)*step(k,2.5), wing=sheet+step(2.5,k)*step(k,3.5), wet=0.;
 bool under=dot(n,to)<0.; if(under)n=-n; if(under&&sheet>.5)dye=mix(dye,${(t=>`vec3(${xe(t).map(c=>c.toFixed(4)).join(",")})`)(e.dye.under)},${e.dye.black?"smoothstep(.30,.62,dot(dye,vec3(.333)))*.85":".62"});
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
`;var{sin:co,cos:lo,min:uo}=Math,aa=()=>({uAmb:{value:new te},uKey:{value:new te},uKeyAt:{value:new te(0,1,0)},uAir:{value:new te},uAloft:{value:new te},uHaze:{value:8e-4},uPx:{value:1/1200}}),Ne=new te,Rt=new te,u0=new te,ra=new Tt;function sa(e,a,t,{eye:c=null,near:d=null,own:x=9,phone:z=!1}={}){let S=Lt[e],q=`precision highp float;
`+ye+l0(S),g=new Ke;g.name=e;let b=new qe({name:"the hours' "+e,uniforms:t,vertexShader:c0(S),fragmentShader:q,side:Ce,transparent:!0,depthWrite:!0,fog:!1,blending:Ge,blendSrc:Ie,blendDst:ke,blendSrcAlpha:Ue,blendDstAlpha:ke}),N=(H,W)=>{let O=new Se(new Float32Array(W*4),4),D=new Se(new Float32Array(W*4),4),P=new je(H,b,W);return O.setUsage(ze),D.setUsage(ze),H.setAttribute("beat",O),H.setAttribute("pose",D),P.instanceMatrix.setUsage(ze),P.name=e,P.frustumCulled=!1,P.visible=!1,g.add(P),{m:P,beat:O,pose:D,most:W,n:0}},R=[N(Et(e,0),a),...d?[N(Et(e,z?1:2),uo(d.most,x))]:[]],A=new Uint8Array(a),_=0;return{mesh:g,parts:R,get shown(){return _},get triangles(){return R.reduce((H,W)=>H+W.n*W.m.geometry.index.count/3,0)},begin(){_=0;for(let H of R)H.n=0},put(H,W,O,D,P,C,M,B,ie=0,V=0,p=.5){if(_>=a||B<=.01)return;let k=_++,l=R[0];if(R[1]&&c){let i=H.distanceTo(c)/(D*S.half);A[k]=d.n<d.most&&R[1].n<R[1].most&&i<(A[k]?64:60)?1:0,A[k]&&(d.n++,l=R[1])}let r=l.n++;Ne.copy(W).normalize(),Rt.set(Ne.z,0,-Ne.x).normalize(),u0.crossVectors(Ne,Rt);let n=lo(O),o=co(O),s=l.m.instanceMatrix.array,u=r*16;for(let i=0;i<3;i++){let f=Rt.getComponent(i),m=u0.getComponent(i);s[u+i]=(f*n+m*o)*D,s[u+4+i]=(m*n-f*o)*D,s[u+8+i]=Ne.getComponent(i)*D,s[u+12+i]=H.getComponent(i)}s[u+3]=s[u+7]=s[u+11]=0,s[u+15]=1,l.beat.setXYZW(r,P,C,M,B),l.pose.setXYZW(r,ie,V,p,k)},end(){for(let H of R)H.m.count=H.n,H.m.visible=H.n>0,H.n&&(H.m.instanceMatrix.needsUpdate=H.beat.needsUpdate=H.pose.needsUpdate=!0)}}}export{ee as a,mo as b,fo as c,xo as d,po as e,ho as f,vo as g,yo as h,wo as i,go as j,bo as k,zo as l,ko as m,mt as n,_o as o,Lo as p,Eo as q,Ro as r,Mo as s,ye as t,q0 as u,S0 as v,ve as w,Po as x,Co as y,Go as z,Uo as A,Io as B,t0 as C,Oe as D,r0 as E,B0 as F,s0 as G,n0 as H,X0 as I,i0 as J,ao as K,Xo as L,Jo as M,aa as N,sa as O};
