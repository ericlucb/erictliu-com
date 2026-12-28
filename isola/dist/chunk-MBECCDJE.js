import{b as C0,h as g0,k as T0}from"./chunk-HDCE73Q4.js";import{n as W,o as c0,p as l0,r as le,s as w0}from"./chunk-MV5HTDP5.js";import{$a as ce,Ba as H0,Ca as E0,Ga as ne,Pa as ie,_a as W0,ca as R0,g as oe,k as te,l as ae,m as re,o as P0,oa as s0,sa as se}from"./chunk-HVZF5DDO.js";var G0=e=>[e>>16&255,e>>8&255,e&255].map(t=>t/255),ue=(e,t,o)=>e.map((a,s)=>a+(t[s]-a)*o),B=(e,{foot:t,deep:o,shade:a,...s})=>{let n=Object.fromEntries(["zen","high","mid","low","glow","lit","dark","rim","shore","near","mist"].map(v=>[v,G0(s[v])]));return{at:e,rake:0,tips:0,wall:[1,1,1],foot:t===void 0?ue(n.low,n.glow,.3):G0(t),deep:o===void 0?ue(n.high,n.zen,.4):G0(o),shade:a||s.mul,...s,...n}},d0=[B(0,{w:0,zen:2054802,high:3110827,mid:6003386,low:11843772,glow:16769710,warm:0,lit:16638916,dark:7300736,rim:16771532,back:0,shore:5921408,near:5139838,mist:15260875,mul:[1,1,1],sat:1,lift:[0,0,0],stars:0,moon:0,fog:0,disc:0,clear:0,path:0}),B(.118,{w:1,zen:4161182,deep:9417653,high:14208942,mid:16238485,low:16760958,foot:16764794,glow:16768919,warm:.95,lit:16765600,dark:9074324,rim:16773312,back:.6,shore:7759244,near:5209996,mist:16370581,mul:[1.42,.93,.43],shade:[.6,.64,.58],wall:[1.18,1.04,1.06],sat:1.04,lift:[.004,.004,.004],stars:0,moon:0,fog:.06,disc:1,clear:.3,path:1,rake:.72,tips:.8}),B(.185,{w:1,zen:3032446,high:7039646,mid:14256784,low:16752492,glow:16754785,warm:1,lit:16355200,dark:6244220,rim:16761477,back:.92,shore:4864618,near:5723006,mist:15178376,mul:[.42,.33,.37],sat:.92,lift:[.004,.003,.007],stars:0,moon:0,fog:.07,disc:1,clear:.9,path:1}),B(.24,{w:1,zen:2241642,high:4803722,mid:10511760,low:15633526,glow:16751208,warm:.84,lit:13593736,dark:4536940,rim:16226950,back:.85,shore:3616860,near:4276080,mist:11565198,mul:[.165,.205,.3],sat:.82,lift:[.003,.003,.008],stars:.04,moon:0,fog:.06,disc:1,clear:.7,path:.5}),B(.272,{w:1,zen:1846626,deep:3557258,high:7035800,mid:12151950,low:15959663,foot:16752742,glow:16751718,warm:.8,lit:11821439,dark:3880809,rim:15765630,back:.7,shore:3156824,near:3816556,mist:11038864,mul:[.168,.206,.318],shade:[.12,.158,.27],wall:[1.42,1.08,1.16],sat:.8,lift:[.003,.003,.008],stars:.22,moon:0,fog:.06,disc:.5,clear:.45,path:.25,rake:.35,tips:.1}),B(.31,{w:1,zen:1320016,high:2242666,mid:4675722,low:10451606,glow:13994630,warm:.46,lit:6970510,dark:2895968,rim:10189730,back:.5,shore:2303822,near:2503254,mist:6251144,mul:[.078,.136,.226],sat:.74,lift:[.002,.003,.008],stars:.45,moon:0,fog:.05,disc:0,clear:.2,path:0}),B(.4,{w:1,zen:858684,high:1255244,mid:2047072,low:4019314,glow:6120584,warm:.1,lit:4610690,dark:1780044,rim:7176612,back:.2,shore:1318202,near:1583688,mist:3821424,mul:[.052,.104,.188],sat:.62,lift:[.002,.004,.009],stars:1,moon:.9,fog:.04,disc:0,clear:.45,path:.55}),B(.5,{w:1,zen:661555,deep:927046,high:1390168,mid:2050667,low:3499391,foot:5144462,glow:10730692,warm:.06,lit:8363184,dark:2045280,rim:14871524,back:.15,shore:1320515,near:1718870,mist:4878727,mul:[.096,.212,.312],shade:[.062,.142,.238],sat:.72,lift:[.002,.005,.011],stars:.9,moon:1,fog:.05,disc:0,clear:.4,path:1,rake:.5,tips:.16}),B(.53,{w:1,zen:925250,high:1519958,mid:2642031,low:5010056,glow:11123908,warm:.1,lit:9676986,dark:2373726,rim:14082010,back:.1,shore:1450815,near:1848144,mist:5600396,mul:[.07,.132,.218],sat:.64,lift:[.002,.004,.009],stars:.8,moon:1,fog:.05,disc:0,clear:.3,path:1,rake:.5,tips:.16}),B(.635,{w:1,zen:1057098,high:1915494,mid:3826307,low:8032420,glow:11973822,warm:.15,lit:8360880,dark:2767718,rim:12174546,back:.1,shore:2108496,near:2243676,mist:7506082,mul:[.088,.142,.222],sat:.64,lift:[.002,.004,.009],stars:.75,moon:.8,fog:.16,disc:0,clear:.1,path:.5}),B(.7,{w:1,zen:2506616,high:5337758,mid:10200504,low:14924212,glow:16236710,warm:.5,lit:13083576,dark:5660560,rim:15647679,back:.4,shore:5857674,near:5008774,mist:13221067,mul:[.27,.285,.37],sat:.76,lift:[.004,.005,.009],stars:.1,moon:.35,fog:.62,disc:0,clear:.2,path:.1}),B(.757,{w:1,zen:4157350,deep:7444159,high:11121615,mid:14924998,low:16501176,foot:16769974,glow:16767142,warm:.88,lit:16234416,dark:8026014,rim:16770760,back:.62,shore:8290208,near:6261400,mist:15979468,mul:[.82,.72,.62],shade:[.48,.55,.62],wall:[2.05,1.52,1.72],sat:.88,lift:[.006,.006,.01],stars:0,moon:.06,fog:.72,disc:1,clear:.75,path:.9,rake:.55,tips:.34}),B(.81,{w:1,zen:4554672,high:9615560,mid:15389624,low:16768162,glow:16770476,warm:.88,lit:16768696,dark:9669547,rim:16773842,back:.45,shore:9146283,near:6984356,mist:16507586,mul:[.9,.76,.64],sat:.96,lift:[.004,.004,.004],stars:0,moon:0,fog:.5,disc:1,clear:.7,path:1}),B(.88,{w:1,zen:3505328,high:7318986,mid:11719380,low:15787724,glow:16773320,warm:.42,lit:16773852,dark:9674938,rim:16776174,back:.12,shore:8359854,near:6263716,mist:15920344,mul:[1.03,.99,.89],sat:1,lift:[0,0,0],stars:0,moon:0,fog:.1,disc:1,clear:.3,path:.6}),B(.94,{w:.8,zen:2320546,high:4624315,mid:8961485,low:14212306,glow:16773328,warm:.1,lit:16773340,dark:9147054,rim:16775920,back:0,shore:7240862,near:5604506,mist:15657692,mul:[1.01,1,.97],sat:1,lift:[0,0,0],stars:0,moon:0,fog:.02,disc:0,clear:0,path:.1})],U=e=>e-Math.floor(e),fe=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e));function ko(e,t={}){e=U(e);let o=d0.length-1;for(;d0[o].at>e;)o--;let a=d0[o],s=d0[(o+1)%d0.length],n=o+1===d0.length?1:s.at,v=(e-a.at)/(n-a.at),w=.5*v+.5*fe(v);for(let R in a){if(R==="at")continue;let _=a[R],x=s[R];if(typeof _=="number")t[R]=_+(x-_)*w;else{let F=t[R]||=[0,0,0];for(let H=0;H<3;H++)F[H]=_[H]+(x[H]-_[H])*w}}return t}function Y(e,t){if(t<=e[0][0])return e[0][1];for(let o=1;o<e.length;o++)if(t<=e[o][0]){let[a,s]=e[o-1],[n,v]=e[o];return s+(v-s)*(t-a)/(n-a)}return e.at(-1)[1]}var Fe=[[0,40],[.05,21],[.09,14.2],[.14,7.4],[.185,1.9],[.205,-.4],[.25,-4.5],[.5,-14],[.715,-4.5],[.738,-.4],[.757,2.2],[.82,7.4],[.88,15],[.95,27],[1,40]],Oe=[[.35,-4],[.385,-.6],[.43,4.6],[.5,10.6],[.58,14.6],[.66,15.8],[.76,15]],_o=e=>Y(Fe,U(e)),Lo=e=>Y(Oe,U(e)),qo=(e,[t,o])=>(e=U(e),Y([[0,t-9],[.205,t],[.25,t+2],[.715,o-2],[.738,o],[.82,o+1.6],[.9,o+6],[1,o+15]],e)),So=(e,[t,o])=>{e=U(e);let a=t*.45+o*.55;return Y([[.35,a-7],[.385,a-5],[.58,a+4],[.76,a+13]],e)},Ro=["painting","sunset","moon","sunrise"],De=[[0,1],[.045,0],[.095,0],[.125,.75],[.17,.55],[.2,0],[.43,0],[.5,.55],[.6,.45],[.655,0],[.738,0],[.757,.35],[.815,.7],[.88,.7],[.903,0],[.932,0],[.952,.8],[1,1]],Ne=[[0,0],[.055,0],[.114,.86],[.158,.86],[.215,0],[.715,0],[.757,.86],[.88,.86],[.93,0],[1,0]],Ho=e=>Y(Ne,U(e)),Pe=[[0,0],[.205,0],[.25,1],[.705,1],[.74,0],[1,0]],Eo=e=>Y(Pe,U(e)),We=[[0,0],[.045,0],[.1,1],[.185,1],[.235,0],[1,0]],To=e=>Y(We,U(e)),Ce=[[0,0],[.775,0],[.825,1],[.875,1],[.935,0],[1,0]],Ao=e=>Y(Ce,U(e)),Mo=e=>Y(De,U(e)),Ge=[[.05,.09],[.24,.4],[.665,.735],[.905,.93]];function $o(e){e=U(e);for(let t=0;t<4;t++){let[o,a]=Ge[t];if(e<o)return{from:t%4,to:t%4,k:0};if(e<a)return{from:t,to:(t+1)%4,k:fe((e-o)/(a-o))}}return{from:0,to:0,k:0}}var U0=[{name:"sunrise",at:.757},{name:"morning",at:.845},{name:"afternoon",at:0},{name:"golden hour",at:.118},{name:"dusk",at:.272},{name:"night",at:.5}],Fo=(e,t)=>U(t-e+.44)-.44,Oo=e=>1.35+.35*Math.abs(e);function Do({from:e,d:t,v:o=0,T:a},s){let n=Math.min(1,s/a),v=1-n;return n===1?e+t:e+o*a*n*v*v*v+t*n*n*n*(n*(6*n-15)+10)}var h0=U0.map(e=>U(e.at-U0[0].at)).concat(1),Ue=e=>{let o=s=>{let n=(s+6)%6;return(e[n+1]-e[n])/(h0[n+1]-h0[n])},a=s=>2/(1/o(s-1)+1/o(s));return s=>{let n=0;for(;n<5&&s>=h0[n+1];)n++;let v=h0[n+1]-h0[n],w=(s-h0[n])/v,R=w*w,_=R*w;return(2*_-3*R+1)*e[n]+(_-2*R+w)*v*a(n)+(3*R-2*_)*e[n+1]+(_-R)*v*a(n+1)}},Ie=Ue([0,1,2,3,4,5,6]),No=e=>{let t=Ie(U(e-U0[0].at));return t>5.5?t-6:t};var p0=[[4.579,1.861,-5.275,1.27,1.15],[5.319,1.861,-5.274,1.27,1.15],[1.216,.681,-.622,.95,.75],[1.526,2.625,-5.606,1.5,1.2],[2.086,3.725,-.666,1.45,.95],[5.848,2.265,-1.426,1.46,1.25],[-.52,3.315,.149,1.05,.7],[.55,1.896,.194,1.05,.7],[-4.314,1.608,-.7,1.05,.7],[-3.401,2.17,-7.187,1.15,.7],[-.821,1.969,-7.215,1.15,.7],[-.62,1.34,-4.83,1.1,.75],[-2.56,1.216,-7.112,1.1,.75],[-3.86,3.3,-4.7,1.6,1.1]],Be=[-.36,.19,.91],je=[-.24,.055,-.97],Ve=[-.34,.36,-.87],Ye=[-.3,.46,-.83],Ke=[[0,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}],[.118,{base:[.93,.725,.505],win:[1.1,.84,.5],gold:[1.3,.9,.4],lamp:.3}],[.185,{base:[.64,.5,.455],win:[.78,.5,.48],gold:[.6,.28,.12],lamp:.6}],[.225,{base:[.36,.3,.345],win:[.6,.43,.58],gold:[0,0,0],lamp:.85}],[.272,{base:[.202,.2,.294],win:[.42,.32,.56],gold:[0,0,0],lamp:1}],[.36,{base:[.134,.172,.318],win:[.22,.27,.49],gold:[0,0,0],lamp:1}],[.5,{base:[.12,.166,.322],win:[.195,.275,.49],gold:[.16,.26,.42],lamp:1}],[.64,{base:[.152,.188,.332],win:[.24,.31,.5],gold:[.12,.19,.3],lamp:1}],[.7,{base:[.56,.48,.51],win:[.62,.6,.78],gold:[0,0,0],lamp:.6}],[.757,{base:[.92,.72,.69],win:[1.04,.7,.66],gold:[1.04,.51,.41],lamp:.28}],[.845,{base:[.95,.95,.95],win:[1,1,.98],gold:[.86,.74,.5],lamp:0}],[.92,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}],[1,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}]],Ze=e=>{let t=Math.hypot(...e);return e.map(o=>o/t)};function Go(e){let t=U(e),o=(v,w)=>Y(Ke.map(([R,_])=>[R,w===void 0?_[v]:_[v][w]]),t),a=v=>[0,1,2].map(w=>o(v,w)),s=Math.min(1,Math.max(0,(t-.757)/.088)),n=t<.3?Be:t<.7?Ye:je.map((v,w)=>v+(Ve[w]-v)*s);return{base:a("base"),win:a("win"),gold:a("gold"),lamp:o("lamp"),ray:Ze(n)}}var j=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},$0=e=>`vec4(${e.map(j).join(",")})`,A0=e=>`vec3(${e.map(j).join(",")})`,e0=(e,t)=>`${e}[${t.length}](${t.join(",")})`,me=([e,t,o,a,s])=>{let n=(t+o)/2,v=(o-t)/2,w=(a+s)/2,R=(s-a)/2,_=.07;return e==="back"||e==="front"?[[n,w,e==="back"?W.back-_:W.front+_],[v,R,_]]:[[e==="east"?W.east+_:W.west-_,w,n],[_,R,v]]},xe=e=>{let t=l0.filter(o=>o[0]===e).map(([,o,a,s,n])=>[o,s,a,n]);for(;t.length<5;)t.push([90,0,91,1]);return t.map($0)},z0=[[4.14,-5.68,5.76,-4.7,.94],[4.98,-2.12,6.52,-1.22,.86],[-2.4,-6.3,-1.12,-5.54,.91],[-2.62,-.56,-1.24,.386,.747]],k0=[[-2.14,2.8,-.22,3.225,-.8,.62],[-1.498,2.972,-.302,3.45,-2.03,.3],[-1.49,2.98,-.31,3.12,-2.03,.6]],de=-.02,he=[[-1.135,3.14,-2.03],[.365,.045,.29]],M0={loft:-.1,room:.995,dais:[3.005,-3.095]},Je=l0.filter(e=>e[0]==="back").indexOf(le),pe=`
uniform vec3 uRoomBase,uRoomWin,uRoomGold,uRoomRay; uniform float uRoomLamp,uRoomFire; uniform vec4 uCatHip,uCatChest,uCatHead;
const vec4 LAMP_AT[${p0.length}]=${e0("vec4",p0.map(e=>$0([e[0],e[1],e[2],e[3]*e[3]])))}; const float LAMP_UP[${p0.length}]=${e0("float",p0.map(e=>j(e[4])))};
const vec3 WIN_AT[${l0.length}]=${e0("vec3",l0.map(e=>A0(me(e)[0])))}; const vec3 WIN_HALF[${l0.length}]=${e0("vec3",l0.map(e=>A0(me(e)[1])))};
const vec4 SUN_FRONT[5]=${e0("vec4",xe("front"))}; const vec4 SUN_BACK[5]=${e0("vec4",xe("back"))};
const vec4 TOP_AT[${z0.length}]=${e0("vec4",z0.map(e=>$0(e.slice(0,4))))}; const float TOP_Y[${z0.length}]=${e0("float",z0.map(e=>j(e[4])))};
const vec4 STAND_AT[${k0.length}]=${e0("vec4",k0.map(e=>$0(e.slice(0,4))))}; const vec2 STAND_Z[${k0.length}]=${e0("vec2",k0.map(e=>`vec2(${j(e[4])},${j(e[5])})`))};

float hourPast(vec3 a,vec3 b){ float s=(a.y-2.72)*(b.y-2.72); if(s>=0.) return 1.; float x=mix(a.x,b.x,(2.72-a.y)/(b.y-a.y)); return smoothstep(${j(de-.36)},${j(de)},x); }
vec3 hourRound(vec3 q,vec3 a,vec3 b){ vec3 ab=b-a; return q-a-ab*clamp(dot(q-a,ab)/max(dot(ab,ab),.0001),0.,1.); }
float hourSunIn(vec3 q,vec3 n){

  float up_=q.y-(q.y>2.72&&q.x<${j(M0.loft)}?2.80:q.y>.50&&(q.x<${j(M0.room)}||q.x>${j(M0.dais[0])}&&q.z>${j(M0.dais[1])})?.52:.10);
  if(uCatHip.w>.5&&dot(q-uCatChest.xyz,q-uCatChest.xyz)<.25){ vec3 a=hourRound(q,uCatHip.xyz,uCatChest.xyz), b=hourRound(q,uCatChest.xyz,uCatHead.xyz); if(dot(b,b)<dot(a,a)) a=b;
    float d=length(a); n=normalize(mix(n,a/max(d,.001),(1.-smoothstep(.15,.21,d))*smoothstep(.004,.012,up_))); }
  { vec3 d=abs(q-${A0(he[0])})-${A0(he[1])}; if(max(d.x,max(d.y,d.z))<0.&&n.y>.70) n=normalize(mix(n,vec3(0.,1.,0.),.90)); }
  vec3 s=uRoomRay; float t=((s.z>0.?${j(W.front)}:${j(W.back)})-q.z)/s.z; if(t<-.16) return 0.; t=max(t,0.); vec3 h=q+s*t; float soft=.020+.015*t, fine=.010+.0085*t, bar_=.78*(1.-.7*smoothstep(3.,8.,t)), on=0.;
  for(int i=0;i<5;i++){ vec4 w=s.z>0.?SUN_FRONT[i]:SUN_BACK[i]; vec2 lo=smoothstep(w.xy-soft,w.xy+soft,h.xy), hi=1.-smoothstep(w.zw-soft,w.zw+soft,h.xy); float in_=lo.x*lo.y*hi.x*hi.y;
    if(in_>.003){ float c=abs(h.x-.5*(w.x+w.z)), u=w.z-w.x>1.5?min(c,abs(c-.25*(w.z-w.x))):c, v=abs(h.y-.5*(w.y+w.w)-.028); on+=in_*(1.-(s.z<0.&&i==${Je}?0.:bar_)*max(1.-smoothstep(.010,.016+fine,u),1.-smoothstep(.010,.016+fine,v))); } }
  if(on<.003) return 0.; on*=hourPast(q,h);
  for(int i=0;i<${z0.length};i++){ float up=(TOP_Y[i]-q.y)/s.y, e=.02+.03*up; if(up>.02){ vec2 p=q.xz+s.xz*up; vec4 w=TOP_AT[i]; vec2 a=smoothstep(w.xy-e,w.xy+e,p)*(1.-smoothstep(w.zw-e,w.zw+e,p)); on*=1.-.80*a.x*a.y; } }
  for(int i=0;i<${k0.length};i++){ float to=(STAND_Z[i].x-q.z)/s.z, e=.015+.035*to; if(to>.0&&to<t){ vec2 p=q.xy+s.xy*to; vec4 w=STAND_AT[i]; vec2 a=smoothstep(w.xy-e,w.xy+e,p)*(1.-smoothstep(w.zw-e,w.zw+e,p)); on*=1.-STAND_Z[i].y*a.x*a.y; } }
  on*=mix(smoothstep(.01,.10,up_),1.,smoothstep(.4,.8,n.y));
  return on*mix(.35,1.,smoothstep(.0,.6,t))*(t<.12?1.:mix(smoothstep(-.10,.55,dot(n,s)),smoothstep(.02,.24,dot(n,s)),smoothstep(.96,.995,abs(n.y)))); }

float hourWash(float v,vec3 q){ if(v<.02) return v; float a=v+((hourNoise(q*1.3)-.5)*.10+(hourNoise(q*4.7+3.)-.5)*.045)*smoothstep(.10,.40,v)*(1.-.5*smoothstep(.70,.95,v));
  float laid=.26*smoothstep(.02,.30,a)+.30*smoothstep(.36,.48,a)+.32*smoothstep(.62,.76,a); return mix(v,laid,.62*smoothstep(.02,.20,v)); }
vec3 hourRoomLight(vec3 c,vec3 q,vec3 n){
  float near_=0., low=1.-smoothstep(.03,.34,hourLuma(c)); for(int i=0;i<${l0.length};i++){ vec3 d=max(abs(q-WIN_AT[i])-WIN_HALF[i],0.); near_=max(near_,1./(1.+dot(d,d)*7.)); }
  vec3 by=mix(uRoomBase,uRoomWin,near_*near_);
  by+=uRoomBase*low*.55*(1.-hourLuma(uRoomBase));

  if(uRoomLamp>.004){ float pool=0., fire=0., wide=0., paper=0.; for(int i=0;i<${p0.length};i++){ vec3 d=LAMP_AT[i].xyz-q; float r2=dot(d,d), r=sqrt(r2), f_=LAMP_AT[i].w/(LAMP_AT[i].w+r2*.95), k=LAMP_UP[i]*(1.95*exp(-r2/(LAMP_AT[i].w*1.20))+.42*f_*f_); paper+=exp(-r2*70.); wide+=LAMP_UP[i]/(1.+dot(d*d,vec3(.22,.70,.22)));
    if(k>.012){ float own_=smoothstep(.10,.32,r); k*=mix(1.,.34+.80*clamp((dot(n,d)+.35)/(r+.35),0.,1.),own_)*(1.-.55*own_*smoothstep(.05,.95,-d.y/max(r,.001)))*hourPast(q,LAMP_AT[i].xyz); } if(i==${p0.length-1}) fire=k; else pool+=k; }
    pool=hourWash(1.-exp(-pool*1.05),q); fire=hourWash(fire,q+7.); by+=uRoomLamp*((1.-pool)*(1.-exp(-wide*.45))*vec3(.115,.066,.028)+pool*vec3(1.20,.815,.390)+fire*mix(1.,uRoomFire,.35)*vec3(1.00,.43,.13)+min(paper,1.)*vec3(.34,.36,.26)); }
  if(uRoomGold.x+uRoomGold.z>.004) by+=uRoomGold*hourSunIn(q,n)*mix(2.5,.58,smoothstep(.05,.55,hourLuma(c)));
  return c*by; }
`;var _0=`
vec3 hourLin(vec3 c){ c=max(c,0.); return mix(pow((c+.055)/1.055,vec3(2.4)),c/12.92,vec3(lessThanEqual(c,vec3(.04045)))); }
vec3 hourPic(vec3 c){ c=max(c,0.); return mix(pow(c,vec3(1./2.4))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308)))); }
float hourLuma(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
`,Xe=`
vec3 hourRound(sampler2D t,vec2 uv){ vec2 n=vec2(textureSize(t,1)),q=uv*n-.5,f=fract(q),i=q-f,f2=f*f,f3=f2*f;
  vec2 a=(1.-f)*(1.-f)*(1.-f)/6.,b=(4.-6.*f2+3.*f3)/6.,d=f3/6.,c=1.-a-b-d,lo=a+b,hi=c+d; vec4 at=vec4(i-.5+b/lo,i+1.5+d/hi)/vec4(n,n);
  return (textureLod(t,at.xy,1.).rgb*lo.x+textureLod(t,at.zy,1.).rgb*hi.x)*lo.y+(textureLod(t,at.xw,1.).rgb*lo.x+textureLod(t,at.zw,1.).rgb*hi.x)*hi.y; }
`,we=`
uniform vec3 uLandMul, uLandShade, uLandLift; uniform float uLandSat;
vec3 hourLand(vec3 c){ float l=hourLuma(c), most=max(c.r,max(c.g,c.b)), grey=1.-smoothstep(.22,.50,(most-min(c.r,min(c.g,c.b)))/max(most,.001)), late=1.-smoothstep(.14,.45,hourLuma(uLandMul));

  return (mix(vec3(l),c,uLandSat)*mix(uLandShade,uLandMul,smoothstep(.015,.23,l))+uLandLift*(.35+l))*(1.+late*grey*exp(-l*4.)*vec3(.80,1.05,1.35)); }
`,B0=`
float hourHash(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float hourNoise(vec3 p){ vec3 i=floor(p),u=fract(p); u=u*u*(3.-2.*u);
  return mix(mix(mix(hourHash(i),hourHash(i+vec3(1.,0.,0.)),u.x),mix(hourHash(i+vec3(0.,1.,0.)),hourHash(i+vec3(1.,1.,0.)),u.x),u.y),
             mix(mix(hourHash(i+vec3(0.,0.,1.)),hourHash(i+vec3(1.,0.,1.)),u.x),mix(hourHash(i+vec3(0.,1.,1.)),hourHash(i+1.),u.x),u.y),u.z); }



float hourTurn(vec3 v){ return atan(dot(v.xz,vec2(.789,.615)),dot(v.xz,vec2(-.615,.789)))*.15915494; }
float hourRing(float turns,float n,float drift,vec3 q){ vec3 p=vec3(turns*n+drift,q.yz),i=floor(p),u=fract(p); u=u*u*(3.-2.*u); vec2 a=vec2(i.x,i.x+1.); a+=q.x-n*floor(a/n+.5);
  return mix(mix(mix(hourHash(vec3(a.x,i.yz)),hourHash(vec3(a.y,i.yz)),u.x),mix(hourHash(vec3(a.x,i.y+1.,i.z)),hourHash(vec3(a.y,i.y+1.,i.z)),u.x),u.y),
             mix(mix(hourHash(vec3(a.x,i.y,i.z+1.)),hourHash(vec3(a.y,i.y,i.z+1.)),u.x),mix(hourHash(vec3(a.x,i.yz+1.)),hourHash(vec3(a.y,i.yz+1.)),u.x),u.y),u.z); }
`,Qe=`uniform vec3 uDeep,uFoot;

vec3 hourAirAt(float e,vec3 d,vec3 sun,out float toward){
  vec3 c=mix(uFoot,uLow,min(e/2.5,1.)); c=mix(c,uMid,clamp((e-2.5)/4.,0.,1.)); c=mix(c,uHigh,clamp((e-6.5)/6.5,0.,1.)); c=mix(c,uDeep,clamp((e-13.)/10.,0.,1.)); c=mix(c,uZen,smoothstep(23.,50.,e));
  float side=dot(normalize(d.xz+1e-5),normalize(sun.xz)); toward=smoothstep(-.35,1.,side);
  c*=mix(vec3(1.),vec3(.86,.90,1.02),uHour.y*(1.-toward));
  vec3 s=normalize(vec3(sun.x,max(sun.y,-.02),sun.z)); float r2=dot(d-s,d-s), low=exp(-e/5.)*smoothstep(.70,1.,side);
  return mix(c,uGlow,uHour.y*clamp(.62*exp(-r2/.0247)+.30*exp(-r2/.147)+.30*low,0.,.94));
}
vec3 hourAir(vec3 d,vec3 sun,out float toward){ return hourAirAt(asin(clamp(d.y,0.,1.))*57.29578,d,sun,toward); }
`,ze=`
uniform vec3 uZen,uHigh,uMid,uLow,uGlow,uLit,uDark,uRim,uShore,uHourSun,uHourMoon;
uniform vec4 uHour;
uniform vec4 uLamps;
uniform vec4 uStar;
uniform mat3 uWheel;
uniform float uDrift;
`+_0+B0+Xe+`

float hourStars(vec3 d,float n,float share,float px){
  vec3 q=d*n,id=floor(q); float h=hourHash(id+7.3); if(h>share)return 0.;
  vec3 at=id+.5+.32*(vec3(hourHash(id+1.7),hourHash(id+4.1),hourHash(id+9.2))*2.-1.);
  float off=length(cross(d,normalize(at))), size=max(.00072,.62*px), k=h/share;
  float twinkle=.80+.20*sin(uLamps.w*(1.1+2.3*k)+40.*k);
  return exp(-off*off/(size*size))*mix(.25,1.,k*k*k)*twinkle*min(1.,.00072/size+.35);
}

vec2 hourOff(vec3 d,vec3 s){ vec3 f=-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]); float a=dot(d,f),b=dot(s,f); if(a<.05||b<.05)return vec2(9.);
  vec3 q=mat3(viewMatrix)*(d/a-s/b); return q.xy; }
`+Qe+`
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
`,ve=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>(t/255).toFixed(4)).join(",")})`,eo=`float hourDomeLuma(float t){ vec3 c=${ve(g0[0][1])};
${g0.slice(1).map(([e,t],o)=>`  c=mix(c,${ve(t)},clamp((t-${g0[o][0].toFixed(2)})/${(e-g0[o][0]).toFixed(2)},0.,1.));`).join(`
`)}
  return hourLuma(c); }
`;function u0(e,t,o,a=t){if(e.split(t).length!==2)throw new Error("hours: the shader has changed at: "+a.slice(0,70));return e.replace(t,()=>o)}var oo="sampledDiffuseColor.rgb=paintedSun(vSkyDirection,cloudWash(skyJoin(c,suv),vv),uSkyShift);",to="diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);",ke=`#include <colorspace_fragment>
 gl_FragColor.a=0.;`,I0=.3105,ao=[.139,.13,.184],ye="vec2 suv = skySway(vec2(vMapUv.x, vv));",be="vec4 sampledDiffuseColor = texture2D(map,suv);",ro="vec3 soft=texture2D(map,suv,1.55).rgb;";function Zo(e,t){let o=e.fragmentShader,a=o.indexOf(ye),s=o.indexOf(be);if(a<0||s<a)throw new Error("hours: the shader has changed at: "+ye);let n=o.slice(a,s);o=o.slice(0,a)+`float sails=step(${I0},vv), haze_=(1.-smoothstep(0.,vv>${I0}?.026:.012,abs(vv-${I0})))*clamp(abs(fract(uDrift+.5)-.5)*120.,0.,1.); vec2 gx=dFdx(vec2(vMapUv.x,vv)),gy=dFdy(vec2(vMapUv.x,vv)),suv=seatUv(vMapUv.x+uDrift*sails,vv);
         `+o.slice(s),o=u0(o,be,"vec4 sampledDiffuseColor=textureGrad(map,suv,gx,gy); vec3 edge_=hourRound(map,suv);"),o=u0(o,ro,"vec3 soft=textureGrad(map,suv,gx*2.93,gy*2.93).rgb;"),o=u0(o,oo,`const vec3 haze=vec3(${ao}); vec3 out_=textureGrad(map,suv,gx*18.4,gy*18.4).rgb; out_=mix(out_,haze,haze_); c=mix(c,haze,haze_); edge_=mix(edge_,haze,haze_);
         vec2 way_=hourWay(normalize(vSkyDirection)); vec4 form_=uHour.x>0.?hourForm(map,suv,way_):vec4(0.); vec3 hour=hourSky(cloudWash(skyJoin(c,suv),vv),cloudWash(skyJoin(out_,suv),vv),cloudWash(skyJoin(edge_,suv),vv),vSkyDirection,0.,form_,uHour.x>0.?hourBillow(suv,way_):vec3(0.),uHour.x>0.?hourInside(map,suv):vec2(0.));
         if(uHour.x<.999){ vec2 own=seatUv(vMapUv.x,vv); vec3 day=textureGrad(map,own,gx,gy).rgb; day+=clamp(day-textureGrad(map,own,gx*2.93,gy*2.93).rgb,-.085,.085)*.62*smoothstep(-.25,.06,day.r-day.b)*smoothstep(.27,.37,vv);
           hour=mix(paintedSun(vSkyDirection,cloudWash(skyJoin(day,own),vv),uSkyShift),hour,uHour.x); }
         sampledDiffuseColor.rgb=hour;`);let v="void main() {";o=u0(o,v,`vec2 seatUv(float u_,float vv){
${n.replaceAll("vMapUv.x","u_")}
 return suv; }
${v}`),e.fragmentShader=ze+o,t&&(e.fragmentShader=u0(e.fragmentShader,"#include <colorspace_fragment>",ke))}function Jo(e){e.fragmentShader=ze+eo+u0(e.fragmentShader,to,`vec3 day=domeBlue(1.0-vUv.y,gl_FragCoord.xy);
   float mark=hourLuma(hourPic(day))-hourDomeLuma(1.0-vUv.y);
   diffuseColor.rgb=mix(day,hourSky(vec3(.02,.10,.30),vec3(.02,.10,.30),vec3(.02,.10,.30),vDomeDirection,.9*mark,vec4(0.),vec3(0.),vec2(0.)),uHour.x);`),e.fragmentShader=u0(e.fragmentShader,"#include <colorspace_fragment>",ke)}var so=[["if (uShOn > 0.5) {","if (uShOn > 0.01) {"],["col *= 1.0 + ripple;",`col *= 1.0 + ripple;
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
        }`],["col+=mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)","col+=uLake.x*mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)"]],no=`uniform vec4 uHour, uLake; uniform vec3 uLakeNear,uLakeFar,uLakeGlow,uLakeSpark,uLakeFoam;
`+_0+we+B0,Xo=e=>no+so.reduce((t,[o,a])=>u0(t,o,a),e),Qo=`uniform mat4 uUnproject,uTurn; varying vec2 vUv; varying vec3 vRay;
void main(){ vUv=uv; vec4 q=uUnproject*vec4(position.xy,1.,1.); vec3 r=q.xyz/q.w; vRay=mat3(uTurn)*(r/-r.z); gl_Position=vec4(position.xy,0.,1.); }
`,O=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},C={front:{at:[2.229,1.146],r:.104},rear:{at:[1.466,1.622],r:.118,foot:1.432},lap:.0022},ge=e=>[e.x,e.y+.1,e.z].map(O).join(","),F0=e=>`vec2(${e.map(O).join(",")})`,io=`
float hourRoom(vec3 q,float eye_){
  float back=.12*step(${O(W.back)},eye_), front=.12*step(eye_,${O(W.front)});
  float pane=step(${O(W.front+c0+.01)},q.z)*step(length(q.xy-${F0(C.front.at)}),${C.front.r+C.lap})+step(q.z,${O(W.back-c0-.01)})*step(${C.rear.foot},q.y)*step(q.y<${C.rear.at[1]}?abs(q.x-${C.rear.at[0]}):length(q.xy-${F0(C.rear.at)}),${C.rear.r+C.lap});
  return step(${O(W.west-c0-.01)},q.x)*step(q.x,${O(W.east+c0+.01)})*step(${O(W.back-c0-.01)}-back,q.z)*step(q.z,${O(W.front+c0+.01)}+front)*step(${O(w0.up[0])}*q.y+${O(w0.up[1])}*abs(q.z-(${O(w0.ridge)})),${O(w0.sheet+.04)})*(1.-min(1.,pane)); }
`,et=`precision highp float;
varying vec2 vUv; varying vec3 vRay;
uniform sampler2D tWorld,tDepth; uniform vec2 uLens; uniform vec3 uEye,uHourSun,uLampAt,uGlow,uRim,uMistCol; uniform vec4 uHour,uMist,uRake; uniform mat4 uToRoom; uniform vec3 uWall,uMid,uLow; uniform float uRoomOn,uEvening,uMorning; uniform vec4 uFall[16],uStep;
`+_0+we+B0+io+pe+`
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
        float walls=step(-5.1,q.x)*step(q.x,8.)*step(-7.9,q.z)*step(q.z,.9)*(1.-smoothstep(6.9,7.5,q.y))*(1.-step(1.62,q.x)*step(q.x,2.88)*step(q.y,1.70)*step(-.5,q.z)); lit*=mix(vec3(1.),uWall,walls*plain*(1.-smoothstep(.12,.34,l)));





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
        vec2 by=abs(q.xz-vec2(q.x>1.7?${O(T0[1][0])}:${O(T0[0][0])},${O(T0[0][1])})); float stack=step(max(by.x,by.y),mix(.388,.56,smoothstep(8.02,8.42,q.y)))*step(7.45,q.y)*(1.-smoothstep(1.6,2.1,mine.r/max(mine.g,.001))*step(.02,l));
        float lime=.72+.36*hourNoise(q*vec3(3.1,2.3,3.1))+.30*hourNoise(q*vec3(17.,11.,17.));
        lit+=stack*(1.-smoothstep(.05,.17,l))*uLandShade*vec3(.200,.085,.050)*lime*(.35+1.15*smoothstep(0.,.045,l))*(1.+.7*(1.-smoothstep(.08,.40,hourLuma(uLandShade)))); }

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
        bool ahead_=q.z>-3.5; vec3 to=(ahead_?vec3(${ge(C0.front)}):vec3(${ge(C0.rear)}))-q; float r=length(to);
        if(r<4.6){ to/=max(r,.02); vec3 n=mat3(uToRoom)*(face0/max(length(face0),1e-9)); float turned=clamp(abs(dot(n,to)),0.,1.);
          float hood=1.-.86*smoothstep(-.02,.62,-to.y-.10), fall=(1./(.075+2.2*r*r)+1.35*exp(-r*r*.58))*(1.-smoothstep(2.6,4.6,r));
         
          lit+=mix(mine,vec3(l),.30)*vec3(1.,.50,.165)*fall*hood*(.42+.58*turned)*uStep.z*.50; }
        float pane=ahead_?(1.-smoothstep(${O(C.front.r-.01)},${O(C.front.r)},length(q.xy-${F0(C.front.at)})))*step(${O(W.front+c0)},q.z)*step(q.z,1.05)
          :step(${O(C.rear.foot)},q.y)*step(q.y<${O(C.rear.at[1])}?abs(q.x-${O(C.rear.at[0])}):length(q.xy-${F0(C.rear.at)}),${O(C.rear.r)})*step(q.z,-7.45)*step(-8.1,q.z);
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
`;var{sin:K,cos:Z,max:t0,min:f0,hypot:lo,sqrt:j0,PI:L0}=Math,n0=e=>[e>>16&255,e>>8&255,e&255].map(t=>t/255),V=(e,t,o)=>(o=f0(1,t0(0,(o-e)/(t-e))),o*o*(3-2*o)),I=(e,t,o)=>e.map((a,s)=>a+(t[s]-a)*o),o0=(e,t)=>{let o=0;for(;o<e.length-2&&t>e[o+1][0];)o++;let a=e[t0(0,o-1)],s=e[o],n=e[o+1],v=e[f0(e.length-1,o+2)],w=n[0]-s[0],R=f0(1,t0(0,(t-s[0])/w)),_=R*R,x=_*R;return s.slice(1).map((F,H)=>{H++;let L=(g,d,z)=>d*z<=0?0:Math.sign(g)*f0(Math.abs(g),3*f0(Math.abs(d),Math.abs(z))),A=(n[H]-F)/w,q=s===a?A:L((n[H]-a[H])/(n[0]-a[0]),(F-a[H])/(s[0]-a[0]),A),i=n===v?A:L((v[H]-F)/(v[0]-s[0]),A,(v[H]-n[H])/(v[0]-n[0]));return F*(2*x-3*_+1)+q*w*(x-2*_+R)+n[H]*(3*_-2*x)+i*w*(x-_)})},V0={goose:{half:.78,far:[-.36,-.21,.02,.2,.36,.575,.64,.6896,.69,.743],still:[.24,.56],body:[[-.36,.012,.026,.012,15855594,15855594],[-.31,.008,.05,.036,15855594,16052972],[-.22,0,.08,.07,9407110,15723748],[-.08,-.007,.102,.097,9143422,13222584],[.07,-.006,.101,.1,9538179,11906209],[.18,.002,.079,.083,9274749,11116178],[.27,.017,.052,.058,7695204,9537147],[.36,.034,.0355,.04,6116432,7629151],[.46,.047,.0285,.031,5064005,6050638],[.555,.057,.0275,.0295,4472127,5064006],[.6,.063,.0325,.0355,4209213,4669506],[.636,.065,.0345,.0375,4209213,4669506],[.664,.061,.03,.032,4866884,5326920],[.682,.056,.0225,.0245,15327958,15327958],[.69,.054,.02,.0215,13208154,11564106],[.708,.05,.015,.015,13208154,11564106],[.73,.045,.0125,.0085,13209442,11564106],[.743,.042,.0045,.0035,14272686,14272686]],eye:[.64,.0755,.0315,.0075],root:[.052,.034,.055],wrist:.345,end:.515,front:[[0,.115],[.12,.135],[.25,.168],[.345,.182],[.43,.15],[.515,.1]],thick:.02,back:[[0,-.15],[.14,-.135],[.28,-.105],[.345,-.095]],hand:[[0,.1,.215,.02],[.35,.42,.225,.019],[.65,.8,.25,.017],[.85,1.1,.272,.015],[1,1.28,.268,.0125]],tail:{n:8,from:-.325,y:.012,long:.15,spread:.5,w:.022,dye:5985623,tip:15657698},dye:{arm:10922156,row:9276558,pale:14276303,flight:3816002,tip:2894900,under:8750732,lining:10132125},feet:{at:[-.15,-.074],back:-.345,y:-.026,out:.024,r:.007,web:.018,dye:12088908}},gull:{half:.72,far:[-.245,-.13,.02,.15,.205,.26,.3096,.31,.37],still:[.16,.26],body:[[-.245,.005,.02,.01,16185075,16185075],[-.19,.003,.038,.028,16053747,16185075],[-.12,0,.051,.046,11976907,16053746],[0,-.002,.064,.062,10201271,15987953],[.09,0,.06,.061,10464442,16053490],[.15,.007,.048,.051,15001834,16185076],[.2,.018,.0385,.041,16250869,16250869],[.245,.031,.0375,.04,16316662,16250869],[.277,.034,.0345,.037,16316662,16250869],[.301,.029,.0245,.026,16184816,16184816],[.31,.026,.0135,.016,14530665,13607509],[.33,.022,.0085,.0118,14530665,13607509],[.35,.018,.0065,.011,14530665,12610124],[.365,.012,.0033,.0055,14200930,13212494],[.37,.008,8e-4,.0015,14200930,13212494]],shade:[.58,.7,.88],eye:[.274,.042,.0318,.0056],root:[.034,.026,.04],wrist:.32,end:.455,front:[[0,.08],[.12,.1],[.24,.14],[.32,.15],[.39,.108],[.455,.05]],thick:.015,back:[[0,-.105],[.14,-.098],[.27,-.07],[.32,-.058]],hand:[[0,.16,.15,.017],[.35,.5,.18,.016],[.65,.78,.226,.0145],[.85,.98,.272,.0128],[1,1.1,.298,.0105]],tail:{n:8,from:-.205,y:.006,long:.13,spread:.62,w:.02,dye:16185075,tip:16316662},dye:{arm:10201271,row:9675185,pale:11187906,flight:9412014,tip:16053489,under:12766424,lining:13424095,black:2434863},feet:{at:[-.09,-.044],back:-.235,y:-.022,out:.018,r:.0042,web:.012,dye:14264730}},swallow:{half:.756,far:[-.33,-.19,.02,.14,.215,.285,.335,.375],still:[.18,.28],body:[[-.33,.008,.022,.012,2898524,15127485],[-.24,.004,.046,.034,2898524,15325380],[-.1,-.002,.068,.062,3360110,15391174],[.04,-.004,.082,.08,3360110,15126712],[.14,0,.078,.078,3360110,14465178],[.195,.007,.067,.069,3360110,2765912],[.228,.012,.062,.064,3360110,9061424],[.28,.018,.056,.058,3360110,11031866],[.318,.019,.043,.045,7620670,11031866],[.34,.015,.023,.022,2896456,8012852],[.35,.013,.014,.011,2500666,2500666],[.375,.01,.003,.003,2500666,2500666]],eye:[.31,.031,.0435,.0085],root:[.04,.034,.02],wrist:.2,end:.29,front:[[0,.1],[.1,.135],[.2,.155],[.25,.125],[.29,.085]],thick:.015,back:[[0,-.13],[.1,-.112],[.2,-.095]],curl:-.5,hand:[[0,.22,.2,.033],[.35,.54,.275,.033],[.65,.9,.375,.03],[.85,1.13,.47,.025],[1,1.26,.515,.019]],tail:{n:6,from:-.3,y:.01,long:.15,fork:.42,spread:.36,w:.0215,dye:2502732,tip:2502732},dye:{arm:3360110,row:3096420,pale:4413578,flight:2567490,tip:2567490,under:9078148,lining:14206642}},owl:{half:.56,far:[-.175,-.1,0,.085,.135,.175,.205,.238],still:[.1,.15],fore:!0,body:[[-.175,.004,.02,.012,15129796,16183263],[-.13,.002,.036,.028,14471090,16446954],[-.06,-.003,.05,.046,13615264,16513006],[.02,-.005,.058,.058,13154454,16513006],[.085,-.002,.055,.057,13549470,16578800],[.12,.003,.052,.055,14076074,16578800],[.165,.007,.067,.066,14471090,16644593],[.193,.004,.0665,.0655,9072976,11570268],[.2,.003,.061,.061,16776436,16776436],[.212,.001,.044,.048,16776436,16775920],[.221,-.004,.019,.03,16775920,16511196],[.23,-.012,.0075,.016,15785144,15125924],[.238,-.022,.0015,.004,14731684,14204824]],eye:[.2185,.0125,.0235,.011],root:[.036,.028,.045],wrist:.25,end:.37,front:[[0,.098],[.1,.118],[.2,.142],[.25,.148],[.31,.126],[.37,.086]],thick:.018,back:[[0,-.118],[.12,-.12],[.25,-.112]],hand:[[0,.1,.225,.0265],[.35,.32,.24,.0265],[.65,.58,.24,.025],[.85,.8,.22,.0225],[1,.98,.19,.019]],tail:{n:8,from:-.15,y:.006,long:.11,spread:.42,w:.0195,dye:14339504,tip:15722192},dye:{arm:13154454,row:12364682,pale:15327176,flight:12166786,tip:11048826,under:16513264,lining:16644851},bars:!0,feet:{at:[-.05,-.046],back:-.292,y:-.014,out:.015,r:.0062,web:.01,dye:15721158}}},uo=[{sides:5,arm:3,round:4,fly:4,fingers:5,k:2,rows:[],tail:2},{rings:17,sides:8,arm:6,round:6,fly:7,fingers:8,k:3,rows:[[.5,6,.6]],tail:6},{rings:27,sides:12,arm:7,round:7,fly:9,fingers:10,k:4,rows:[[.52,9,.56],[.24,8,.52]],tail:0}];function Y0(e,t=2){let o=V0[e],a=uo[t],s=[],n=[],v=[],w=[],R=[],_=[],x=Object.fromEntries(Object.entries(o.dye).map(([c,b])=>[c,n0(b)])),F=0,H=(c,b,l,u,f=[0,0,0,0])=>{let r=lo(...b)||1;return s.push(...c),n.push(b[0]/r,b[1]/r,b[2]/r),v.push(...l),w.push(...u),R.push(...f),F++},L=(c,b,l)=>{for(let u=0;u<l;u++)_.push(c+u,b+u,c+u+1,c+u+1,b+u,b+u+1)};{let c=o.body,b=t?[]:[...o.far];if(t)for(let r=0;r<=a.rings;r++)b.push(c[0][0]+(c.at(-1)[0]-c[0][0])*(1-(1-r/a.rings)**1.45));let l=o.fore?-1:c.findIndex(r=>r[2]<c[t0(0,c.indexOf(r)-1)][2]&&n0(r[4])[0]-n0(r[4])[2]>.3),u=c.map(([r,h,m,p,k,T])=>[r,h,m,p,...n0(k),...n0(T)]);if(t&&l>0){let r=c[l][0],h=1;for(let m=1;m<b.length-2;m++)Math.abs(b[m]-r)<Math.abs(b[h]-r)&&(h=m);b[h]=r-4e-4,b[h+1]=r}b.sort((r,h)=>r-h);let f=-1;b.forEach((r,h)=>{let[m,p,k,...T]=o0(u,r),N=.004,M=o0(u,r-N),P=o0(u,r+N),J=(P[0]-M[0])/(2*N),G=(P[1]-M[1])/(2*N),X=(P[2]-M[2])/(2*N),a0=F,v0=l>0&&r>=c[l][0];for(let m0=0;m0<=a.sides;m0++){let y0=m0/a.sides*2*L0,Q=K(y0),r0=Z(y0),b0=V(-.3,.42,r0);H([Q*p,m+r0*k,r],[Q*k,r0*p,-(Q*Q*G*k+r0*(J+r0*X)*p)],I(T.slice(3),T.slice(0,3),b0),[h/b.length,m0/a.sides,v0?4:1])}f>=0&&L(f,a0,a.sides),f=a0})}if(t&&o.fore)for(let c of[1,-1]){let[b,l,u,f]=o.eye,r=t>1?10:6,h=H([c*u,l,b+f*.5],[c*.15,.1,1],[0,0,0],[0,0,5]);for(let m=0;m<r;m++){let p=m/r*2*L0;H([c*u+Z(p)*f*.86,l+K(p)*f,b-f*.15-c*Z(p)*f*.55],[Z(p),K(p),.6],[0,0,0],[1,0,5])}for(let m=0;m<r;m++)_.push(h,h+1+m,h+1+(m+1)%r)}else if(t)for(let c of[1,-1]){let[b,l,u,f]=o.eye,r=H([c*(u+f*.35),l,b],[c,.15,.1],[0,0,0],[0,0,5]),h=t>1?10:6;for(let m=0;m<h;m++){let p=m/h*2*L0;H([c*(u-f*.1-.15*f*t0(0,K(p))),l+K(p)*f,b+Z(p)*f],[c*.5,K(p),Z(p)],[0,0,0],[1,0,5])}for(let m=0;m<h;m++)_.push(r,r+1+m,r+1+(m+1)%h)}let A=(c,b)=>{let[l,u,f]=o0(o.body,b);return l+f*j0(t0(0,1-(c/u)**2))},q=(c,[b,l,u],f,r,h,m,p,k,T,N={})=>{let{k:M=a.k,sharp:P=2.6,curl:J=0,dip:G=0,paint:X=2,lone:a0=0}=N,v0=-1,m0=b,y0=u,Q=f,r0=t?2:1;for(let b0=0;b0<=M;b0++){let i0=b0/M,J0=h*f0(1,.55+2.2*i0)*j0(t0(0,1-t0(0,(i0-.42)/.58)**P))+4e-4,X0=F,Q0=Z(Q),ee=K(Q);for(let S0=0;S0<=r0;S0++){let x0=r0>1?S0-1:S0*2-1;H([c*(m0+Q0*J0*x0),l+G*i0+(x0?0:h*.1)-(x0<0?.0012:0),y0+ee*J0*x0],[c*Q0*x0*.22,1,ee*x0*.22],p.call?p(i0):I(m,p,i0),[i0,x0*.5+.5,X+a0],[c,k[0],k[1],T*i0*i0])}v0>=0&&L(v0,X0,r0),v0=X0,Q+=J/M,m0+=K(Q)*r/M,y0-=Z(Q)*r/M}},[i,g,d]=o.root,z=c=>o0(o.front,f0(o.end,t0(0,c)))[0],S=c=>V(o.wrist-.035,o.wrist+.035,c),y=c=>V(-.02,.045,c),E=c=>z(c)-o0(o.back,f0(o.wrist,c))[0],D=o.hand.map(c=>c);for(let c of[1,-1]){{let l=-1;for(let u=0;u<=a.arm;u++){let f=u/a.arm,r=-.022+(o.end+.022)*f,h=z(r),m=E(r)*(r>o.wrist?.34*(1-.72*V(o.wrist,o.end,r)):.5-.16*V(0,o.wrist,r)),p=o.thick*(1-.72*f),k=F;for(let T=0;T<=a.round;T++){let N=T/a.round*2*L0,M=.5-.5*Z(N),P=K(N),J=P*p*(j0(t0(0,M))*(1-M)*2.3+.08),G=p*.9*(1-M*M);H([c*(i+r),g+J*(P>0?1:.55)+G*.5,d+h-m*M],[0,P*1+.001,M<.5?(.5-M)*1.6:-.05],P>=0?I(x.arm,x.row,M*.6):x.lining,[f,M,P>=0?3:3.2],[c,y(r),S(r),0])}l>=0&&L(l,k,a.round),l=k}}let b=(l,u,f)=>[i+l,g+f,d+z(l)-E(l)*u];for(let l=0;l<a.fly;l++){let u=l/(a.fly-1),f=.012+(o.wrist-.016)*u,r=b(f,.3,.001*l-.002),h=d+o0(o.back,f)[0];q(c,r,.06+.1*u,(r[2]-h)*(1+.03*(l%2)),o.wrist/a.fly*.94,I(x.flight,x.row,.55*(1-u)**2),x.black?m=>I(I(x.flight,x.row,.5),x.tip,V(.8,.9,m)):I(x.flight,x.pale,.2),[y(f),S(f)*.5],.01,{sharp:5})}for(let l=a.fingers-1;l>=0;l--){let u=l/(a.fingers-1),f=o.wrist+(o.end-o.wrist)*u,[r,h,m]=o0(D,u),p=x.black&&V(.38,.62,u),k=.1+.1*(1-u);q(c,[i+f-.004,g-.0014*l+.003,d+z(f)-E(o.wrist)*k],r,h,m*(t?1:1.35),x.flight,x.black?T=>I(I(x.flight,x.black,p*V(.45-.3*u,.62-.22*u,T)),x.tip,T>.93?.9:p*.85*(u>.8?V(.7,.76,T)*(1-V(.8,.86,T)):0)):I(x.flight,x.tip,.9),[1,V(-.35,.1,u)],.016+.04*u,{sharp:2.4-.8*u,curl:(o.curl??.16)*u,k:a.k+1})}if(a.rows.forEach(([l,u,f],r)=>{for(let h=0;h<u;h++){let m=h/(u-1),p=.006+(o.wrist-.012)*m,k=E(p);q(c,b(p,l-.24,.0075+.0055*r+8e-4*h),.07+.1*m,k*f*(.84+.03*(h%2)),o.wrist/u*.98,I(x.row,x.arm,.4*r),I(x.row,x.pale,.42),[y(p),S(p)*.7],.004,{k:3,sharp:5})}if(!r||t>1)for(let h=0;h<5;h++){let m=(4-h)/4,p=o.wrist+(o.end-o.wrist)*m*.92,[k,T]=o0(D,m);q(c,[i+p,g+.0065+.004*r-5e-4*h,d+z(p)-.012-.012*(1-m)],k*.96,T*(.4-.13*r),.015-.003*m,x.black?x.arm:I(x.row,x.flight,.45),x.black?x.row:I(x.flight,x.row,.5),[1,V(-.35,.1,m)],.004,{k:3})}}),t)for(let l=0;l<3;l++){let u=i*(.42+.34*l),f=d+.055-.022*l;q(c,[u,A(u,f-.02)+.004,f],-.04+.07*l,o.half*(.26+.02*(l%2)),o.half*.036,x.row,I(x.row,x.pale,.6),[.1+.25*l,0],.003,{k:4,dip:A(u,f-o.half*.24)-A(u,f-.02)-.002})}}{let{n:c,from:b,y:l,long:u,fork:f=0,spread:r,w:h,dye:m,tip:p}=o.tail,k=a.tail||c,T=n0(m),N=n0(p);for(let M=0;M<k;M++){let P=(M+.5)/k*2-1,J=P<0?-1:1,G=f&&!t?1:Math.abs(P)*(f?c/(c-1):1);q(J,[G*.026,l-.0045*G,b],G*r,f?u+(f-u)*G**2.4:u*(1-.1*G),h*(t>1?1:f?1.2:c/k*.8)*(f?1-.45*G:1),T,X=>I(T,N,V(.72,.84,X)),[0,0],.004,{k:t?4:2,sharp:f?1.6:4,curl:f?-.18*G:0})}}if(t&&o.feet){let{at:[c,b],back:l,y:u,out:f,r,web:h,dye:m}=o.feet,p=n0(m);for(let k of[1,-1]){let T=-1,N=t>1?6:4;[[0,r*1.5,r*1.5],[.45,r,r],[.6,r*1.25,r*.9],[.78,h*.7,r*.55],[.95,h,r*.4],[1,h*.3,r*.2]].forEach(([M,P,J])=>{let G=F;for(let X=0;X<=N;X++){let a0=X/N*2*L0;H([k*f+K(a0)*P,b+(u-b)*M+Z(a0)*J,c+(l-c)*M],[K(a0)*J,Z(a0)*P,0],p,[M,X/N,6])}T>=0&&L(T,G,N),T=G})}}let $=new E0;for(let[c,b,l]of[["position",s,3],["normal",n,3],["dye",v,3],["mark",w,3],["hold",R,4]])$.setAttribute(c,new H0(b,l));return $.setIndex(_),$}var _e=e=>{let t=s=>s.toFixed(4),o=`vec2(${t(e.root[0])},${t(e.root[1])})`,a=`vec3(${t(e.wrist)},0.,${t(e.root[2]+o0(e.front,e.wrist)[0]-.02)})`;return`uniform float uPx; attribute vec3 dye,mark; attribute vec4 hold,beat,pose; varying vec3 vN,vDye,vP,vMark,vO; varying float vOn;
vec2 turn(vec2 p,float a){ float c=cos(a),s=sin(a); return vec2(c*p.x-s*p.y,s*p.x+c*p.y); }
void main(){ vec3 p=position,n=normal; vDye=dye; vMark=mark; vO=position; vOn=beat.w; float side=hold.x, rise=cos(beat.x), late=cos(beat.x-.45), d=beat.y;
 if(hold.y>0.){ p.x*=side; n.x*=side; vec3 body=p,bn=n; float up=max(late,0.), fold=d*up*(1.+.5*up), a1=beat.z+d*(sin(beat.x)*.92+.10), a2=-beat.z*1.7-d*(.66*late+.06)-.08;
  p.y+=hold.w*(.5+pose.z)*d*3.2*(-rise)+hold.w*.5;
  vec3 q=p-vec3(${o},0.); vec3 h=q-${a}, hn=n; float swing=-.95*fold, tip=.34*d*rise;
  h.yz=turn(h.yz,tip); hn.yz=turn(hn.yz,tip); h.xz=turn(h.xz,swing); hn.xz=turn(hn.xz,swing); h.xy=turn(h.xy,a2); hn.xy=turn(hn.xy,a2); h+=${a}; q=mix(q,h,hold.z); n=normalize(mix(n,hn,hold.z));
  float gather=.30*fold*(1.-.4*hold.z), pitch=.12*d*rise; q.xz=turn(q.xz,gather); n.xz=turn(n.xz,gather); q.yz=turn(q.yz,pitch); n.yz=turn(n.yz,pitch); q.xy=turn(q.xy,a1); n.xy=turn(n.xy,a1); q.x*=1.-.07*fold;
  p=mix(body,q+vec3(${o},0.),hold.y); n=normalize(mix(bn,n,hold.y)); p.x*=side; n.x*=side; }
 p.y-=d*sin(beat.x-.45)*${t(e.half*.055)}*(1.-.85*smoothstep(${t(e.still[0])},${t(e.still[1])},position.z)*step(hold.y,.001));
 mat4 m=modelMatrix*instanceMatrix; vec4 q=m*vec4(p,1.); vN=mat3(m)*n;
 if(mark.z>2.9&&mark.z<3.3)q.xyz+=normalize(vN)*hold.y*max(0.,.62*uPx*distance(q.xyz,cameraPosition)-${t(e.thick*.5)}*(1.-.72*mark.x)*length(m[1].xyz));
 vP=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }
`},Le=e=>`uniform vec3 uAmb,uKey,uKeyAt,uAir,uAloft; uniform float uHaze; varying vec3 vN,vDye,vP,vMark,vO; varying float vOn;
float dab(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec4 h=fract(sin(vec4(i.x+i.y*57.,i.x+1.+i.y*57.,i.x+(i.y+1.)*57.,i.x+1.+(i.y+1.)*57.))*43758.5453); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
void main(){ if(vOn<.01)discard; vec3 n=normalize(vN),dye=vDye,to=cameraPosition-vP; float far_=length(to); to/=far_; float s=vMark.x,v=vMark.y,k=vMark.z,px=fwidth(vO.x)+fwidth(vO.y)+fwidth(vO.z), fine=1.-smoothstep(.004,.022,px), sheet=step(1.5,k)*step(k,2.5), wing=sheet+step(2.5,k)*step(k,3.5), wet=0.;
 bool under=dot(n,to)<0.; if(under)n=-n; if(under&&sheet>.5)dye=mix(dye,${(o=>`vec3(${n0(o).map(a=>a.toFixed(4)).join(",")})`)(e.dye.under)},${e.dye.black?"smoothstep(.30,.62,dot(dye,vec3(.333)))*.85":".62"});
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
`;var{sin:Ee,cos:Te,max:qe,min:Ae,hypot:Se,PI:fo}=Math,O0=e=>[e>>16&255,e>>8&255,e&255].map(t=>t/255),Re=(e,t)=>{for(let o=1;o<e.length;o++)if(t<=e[o][0]){let[a,s]=e[o-1],[n,v]=e[o];return s+(v-s)*(t-a)/(n-a)}return e.at(-1)[1]},Me={heron:{half:.93,wrist:.44,root:[.055,.035,.06],lead:[[0,.15],[.2,.185],[.44,.215],[.7,.165],[.88,.07],[1,-.055]],trail:[[0,-.19],[.25,-.205],[.5,-.175],[.72,-.165],[.88,-.17],[.96,-.15],[1,-.085]],wing:[10925776,3094616,8425650],body:[[-.37,0,.012,.008,8688816],[-.3,.004,.04,.017,9215160],[-.17,0,.068,.052,9741762],[-.02,-.004,.083,.08,10662604],[.13,0,.078,.082,11845844],[.22,0,.058,.068,13225683]],neck:[[.22,0,.052,.062,13225683],[.315,-.04,.04,.058,14080732],[.395,-.05,.032,.046,14606817],[.43,0,.026,.032,14869731],[.425,.052,.024,.027,15001316],[.47,.088,.027,.029,15527660],[.53,.092,.03,.03,15790574],[.58,.086,.017,.018,14271628],[.66,.08,.01,.012,14200924],[.76,.072,.003,.003,12160840]],long:[[.22,.02],[.33,.07],[.45,.12],[.56,.16],[.66,.19],[.74,.215],[.79,.222],[.84,.218],[.92,.206],[1.02,.19]],crest:[[.545,.112,2764870],[.47,.114,2764870],[.375,.098,2764870]],legs:{hip:[-.2,-.03],to:[-.8,-.045],r:.012,foot:.02,dye:7168592}}};function mo(e){let t=Me[e],o=[],a=[],s=[],n=[],v=[],w=[],R=(L,A,q,i=[0,0,0,0],g=[0,0,0])=>{o.push(...L);let d=Se(...A)||1;return a.push(A[0]/d,A[1]/d,A[2]/d),s.push(...q),n.push(...i),v.push(...g),o.length/3-1},_=(L,A,q=null,i=8)=>{let g=o.length/3,d=(z,S)=>{let y=z[qe(0,S-1)],E=z[Ae(z.length-1,S+1)],D=Se(E[0]-y[0],E[1]-y[1])||1;return[(E[0]-y[0])/D,(E[1]-y[1])/D]};L.forEach(([z,S,y,E,D],$)=>{let[c,b]=d(L,$),l=q&&q[$],[u,f]=l?d(q,$):[0,0],r=O0(D);for(let h=0;h<=i;h++){let m=h/i*2*fo,p=Te(m),k=Ee(m),T=[p*y,S+k*E*c,z-k*E*b],N=l?[p*y,l[1]+k*E*u,l[0]-k*E*f]:T;R(T,[p/y,k*c/E,-k*b/E],r,[0,0,0,A],N.map((M,P)=>M-T[P]))}});for(let z=0;z<L.length-1;z++)for(let S=0;S<i;S++){let y=g+z*(i+1)+S,E=y+i+1;w.push(y,y+1,E,y+1,E+1,E)}};if(_(t.body,0),t.neck&&_(t.neck,2,t.long),t.crest){let L=O0(t.crest[0][2]),A=o.length/3;t.crest.forEach(([q,i],g)=>{let d=.01*(1-g/t.crest.length),z=t.long?[0,.118,.255]:[0,0,0];for(let S of[-1,1])R([S*d,i+.004*S,q],[0,1,.2],L,[0,0,0,2],z)});for(let q=0;q<t.crest.length-1;q++){let i=A+q*2;w.push(i,i+1,i+2,i+1,i+3,i+2)}}if(t.legs){let{hip:L,to:A,r:q,foot:i,dye:g}=t.legs,d=O0(g);for(let z of[-1,1]){let S=o.length/3;[0,.5,.86,.92,1].forEach((y,E)=>{let D=E>2?i*(E>3?.3:1):q;for(let $ of[[-1,0],[0,1],[1,0],[0,-1]])R([z*.032+$[0]*D,L[1]+(A[1]-L[1])*y+$[1]*D*.7,L[0]+(A[0]-L[0])*y],[$[0],$[1],0],d,[0,0,0,3])});for(let y=0;y<4;y++)for(let E=0;E<4;E++){let D=S+y*4+E,$=S+y*4+(E+1)%4;w.push(D,D+4,$,$,D+4,$+4)}}}let x=14,F=3;for(let L of[1,-1]){let A=o.length/3;for(let q=0;q<=x;q++){let i=q/x,g=Re(t.lead,i),d=Re(t.trail,i);for(let z=0;z<=F;z++){let S=z/F,y=g+(d-g)*S;R([L*(t.root[0]*.6+i*t.half),t.root[1]+.3*(g-d)*S*(1-S)*(1-.6*i),y],[0,1,0],[1,1,1],[L*qe(i,5e-4),S,g-d,1])}}for(let q=0;q<x;q++)for(let i=0;i<F;i++){let g=A+q*(F+1)+i,d=g+F+1;L>0?w.push(g,g+1,d,g+1,d+1,d):w.push(g,d,g+1,g+1,d,d+1)}}let H=new E0;for(let[L,A,q]of[["position",o,3],["normal",a,3],["dye",s,3],["wing",n,4],["far",v,3]])H.setAttribute(L,new H0(A,q));return H.setIndex(w),H}var xo=e=>`attribute vec3 dye,far; attribute vec4 wing,beat,pose; varying vec3 vN,vDye,vP; varying vec3 vWing; varying float vOn;
void main(){ vec3 p=position,n=normal; vDye=dye; vWing=vec3(0.); vOn=beat.w; float rise=cos(beat.x);
 if(wing.w>2.5){ float a=pose.y*1.25,c=cos(a),s=sin(a); vec2 h=vec2(${(e.legs?.hip[1]??0).toFixed(3)},${(e.legs?.hip[0]??0).toFixed(3)}),q=p.yz-h; p.yz=h+vec2(c*q.x+s*q.y,-s*q.x+c*q.y); n.yz=vec2(c*n.y+s*n.z,-s*n.y+c*n.z); }
 else if(wing.w>1.5)p+=far*pose.x;
 else if(wing.w>.5){ float side=sign(wing.x),s=abs(wing.x),w=${e.wrist.toFixed(3)},L=${e.half.toFixed(3)},up=max(rise,0.),fold=beat.y*up;
  float a1=beat.z+beat.y*(sin(beat.x)*.92+.10), a2=a1-beat.z*1.7-beat.y*(.62*rise+.10)-.10;
  float out_=min(s,w)*L*(1.-.10*fold), hand=max(s-w,0.)*L*(1.-.34*fold);
  vec2 q=vec2(cos(a1),sin(a1))*out_+vec2(cos(a2),sin(a2))*hand; float a=s<w?mix(0.,a1,smoothstep(0.,.10,s)):mix(a1,a2,smoothstep(w,w+.12,s));
  float back=wing.y*wing.z; p.x=side*(${(e.root[0]*.6).toFixed(4)}+q.x); p.y+=q.y+back*pose.z*(-rise)*beat.y*(.25+.9*s); p.z-=hand*fold*.62+max(s-w,0.)*L*.12;
  p.z+=.05*L*beat.y*(-sin(beat.x))*s; n=normalize(vec3(-side*sin(a),cos(a),.35*(wing.y-.4)-pose.z*rise*beat.y*.6)); vWing=vec3(s,wing.y,1.); }
 p.y-=beat.y*sin(beat.x-.45)*${(e.half*.055).toFixed(4)};
 mat4 m=modelMatrix*instanceMatrix; vec4 q=m*vec4(p,1.); vN=mat3(m)*n; vP=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }
`,ho=e=>{let t=o=>`vec3(${O0(o).map(a=>a.toFixed(4)).join(",")})`;return`uniform vec3 uAmb,uKey,uKeyAt,uAir; uniform float uHaze; varying vec3 vN,vDye,vP,vWing; varying float vOn;
void main(){ if(vOn<.01)discard; bool top=gl_FrontFacing; vec3 n=normalize(vN),dye=vDye; vec3 to=cameraPosition-vP; float far_=length(to); to/=far_;
 if(vWing.z>.5){ if(!top)n=-n; float s=vWing.x,c=vWing.y,px=fwidth(c)+fwidth(s);
  float flight=smoothstep(.40-.5*px,.52+.5*px,c+.42*smoothstep(${(e.wrist-.06).toFixed(2)},${(e.wrist+.16).toFixed(2)},s));
  dye=top?mix(${t(e.wing[0])},${t(e.wing[1])},flight):${t(e.wing[2])}*mix(1.,.80,flight);
  float vane=abs(fract(s*19.-c*.8)-.5); dye*=1.-.16*flight*smoothstep(.36,.5,vane)*(1.-smoothstep(.01,.05,fwidth(s)));${e.tip?`
  dye=mix(dye,${t(e.tip)},smoothstep(.76,.86,s));`:""} }
 else if(!top)n=-n;
 vec3 lin=hourLin(dye); float d=dot(n,uKeyAt); vec3 c=lin*(uAmb*(.72+.42*n.y)+uKey*max(d,0.)); c+=uKey*lin*vWing.z*.40*max(-d,0.);
 float rim=pow(max(1.-abs(dot(n,to)),0.),3.)*max(dot(-to,uKeyAt),0.); c+=uKey*.35*rim;
 c=mix(c,uAir,1.-exp(-far_*uHaze)); gl_FragColor=vec4(c*vOn,vOn); }
`},st=()=>({uAmb:{value:new s0},uKey:{value:new s0},uKeyAt:{value:new s0(0,1,0)},uAir:{value:new s0},uAloft:{value:new s0},uHaze:{value:8e-4},uPx:{value:1/1200}}),q0=new s0,K0=new s0,He=new s0,nt=new se;function it(e,t,o,{eye:a=null,near:s=null,own:n=9,phone:v=!1}={}){let w=V0[e],R=w||Me[e],_=`precision highp float;
`+_0+(w?Le(R):ho(R)),x=new ie;x.name=e;let F=new ne({name:"the hours' "+e,uniforms:o,vertexShader:w?_e(R):xo(R),fragmentShader:_,side:oe,transparent:!0,depthWrite:!0,fog:!1,blending:te,blendSrc:re,blendDst:P0,blendSrcAlpha:ae,blendDstAlpha:P0}),H=(i,g)=>{let d=new W0(new Float32Array(g*4),4),z=new W0(new Float32Array(g*4),4),S=new ce(i,F,g);return d.setUsage(R0),z.setUsage(R0),i.setAttribute("beat",d),i.setAttribute("pose",z),S.instanceMatrix.setUsage(R0),S.name=e,S.frustumCulled=!1,S.visible=!1,x.add(S),{m:S,beat:d,pose:z,most:g,n:0}},L=w?[H(Y0(e,0),t),...s?[H(Y0(e,v?1:2),Ae(s.most,n))]:[]]:[H(mo(e),t)],A=new Uint8Array(t),q=0;return{mesh:x,parts:L,get shown(){return q},get triangles(){return L.reduce((i,g)=>i+g.n*g.m.geometry.index.count/3,0)},begin(){q=0;for(let i of L)i.n=0},put(i,g,d,z,S,y,E,D,$=0,c=0,b=.5){if(q>=t||D<=.01)return;let l=q++,u=L[0];if(L[1]&&a){let k=i.distanceTo(a)/(z*R.half);A[l]=s.n<s.most&&L[1].n<L[1].most&&k<(A[l]?64:60)?1:0,A[l]&&(s.n++,u=L[1])}let f=u.n++;q0.copy(g).normalize(),K0.set(q0.z,0,-q0.x).normalize(),He.crossVectors(q0,K0);let r=Te(d),h=Ee(d),m=u.m.instanceMatrix.array,p=f*16;for(let k=0;k<3;k++){let T=K0.getComponent(k),N=He.getComponent(k);m[p+k]=(T*r+N*h)*z,m[p+4+k]=(N*r-T*h)*z,m[p+8+k]=q0.getComponent(k)*z,m[p+12+k]=i.getComponent(k)}m[p+3]=m[p+7]=m[p+11]=0,m[p+15]=1,u.beat.setXYZW(f,S,y,E,D),u.pose.setXYZW(f,$,c,b,l)},end(){for(let i of L)i.m.count=i.n,i.m.visible=i.n>0,i.n&&(i.m.instanceMatrix.needsUpdate=i.beat.needsUpdate=i.pose.needsUpdate=!0)}}}var D0=[{name:"afternoon",from:.93,acts:["swallows","gulls","fish","heron","geese"]},{name:"golden hour",from:.06,acts:["swallows","geese","train","fish","gulls","heron"]},{name:"dusk",from:.195,acts:["geese","heron","fish","train","isle"]},{name:"night",from:.385,acts:["star","fish","owl","train"]},{name:"sunrise",from:.655,acts:["rise","heron","geese","fish","train"]},{name:"morning",from:.8,acts:["gulls","swallows","fish","geese","heron","isle"]}],$e=new Set(["geese","heron","rise","train","isle","owl"]),lt={afternoon:"geese","golden hour":"sail",dusk:"train",night:"fisher",sunrise:"heron",morning:"gulls"},ut=new Set(["sail","fisher","heron"]),po={swallows:45,geese:90,heron:70,rise:60,gulls:45,fish:22,star:25,train:150,isle:280,owl:75},vo={star:[.325,.665],owl:[.32,.69],rise:[.665,.8],heron:[.7,1.32],isle:[.765,1.31],swallows:[.765,1.2],gulls:[.75,1.2],geese:[.655,1.31]},N0=[60,900],yo=20,bo=new Set(["train"]),go=6,Z0=[10,48],wo=e=>{e-=Math.floor(e);let t=D0[0];for(let o of D0)o!==D0[0]&&e>=o.from&&e<D0[0].from&&(t=o);return t},zo=(e,t)=>{let o=vo[e];return o?(t-=Math.floor(t),t>=o[0]&&t<=o[1]||t+1<=o[1]):!0};function ft({rand:e=Math.random,last:t=()=>8,begin:o=()=>!0}={}){let a=()=>Z0[0]+(Z0[1]-Z0[0])*e()**1.7,s=[],n={},v=new Set,w=0,R=N0[0]+N0[1]*e(),_=a(),x=1/0,F=null;function H(i){let g=[e(),e(),e(),e()],d={name:i,r:g,t:0,T:t(i,g)};return o(d)===!1?null:(s.push(d),d)}function L(i,g){let d=y=>(y!=="isle"||w>=R)&&!($e.has(y)&&n.isle&&w-n.isle[1]<yo)&&y!==F&&!(g&&$e.has(y))&&!s.some(E=>E.name===y)&&(!n[y]||w-n[y][1]>=po[y])&&zo(y,i),z=wo(i).acts.filter(d),S=Math.min(...z.map(y=>n[y]?.[0]??0));for(;z.length;){let y=z.map(b=>{let l=n[b];return(v.has(b)?go:1)*(l?Math.min(1,.2+(w-l[1])/300):1)/(1+(l?.[0]??0)-S)**2}),E=e()*y.reduce((b,l)=>b+l,0),D=0;for(;D<z.length-1&&(E-=y[D])>=0;)D++;let $=z.splice(D,1)[0],c=H($);if(!c){bo.has($)&&v.add($);continue}return v.delete($),(n[$]||=[0,w])[0]++,F=$,c}return null}function A(i,g=null){if(s.length=0,x=1/0,v.clear(),F=i,_=a(),!g)return!0;let d=H(i);return d?(d.t=g(d),_+=d.T-d.t,(n[i]||=[0,w])[0]++,!0):!1}function q(i,g,d=!1){w+=i;for(let S=s.length-1;S>=0;S--){let y=s[S];y.t+=i,y.t>=y.T&&(s.splice(S,1),(n[y.name]||=[0,0])[1]=w,y.name==="isle"&&(R=w+4*N0[0]+N0[1]*e()))}if(d)return x=1/0,s;if((x-=i)<=0&&(x=1/0,s.length===1&&L(g,!0)),(_-=i)>0||s.length)return s;let z=L(g,!1);return _=z?z.T+a():2,x=z&&z.T>20&&e()<.5?z.T*(.3+.4*e()):1/0,s}return{step:q,play:H,open:A,on:s,clear(){s.length=0,_=a(),x=1/0}}}export{U as a,ko as b,_o as c,Lo as d,qo as e,So as f,Ro as g,Ho as h,Eo as i,To as j,Ao as k,Mo as l,$o as m,U0 as n,Fo as o,Oo as p,Do as q,No as r,Go as s,_0 as t,Xe as u,Qe as v,u0 as w,Zo as x,Jo as y,Xo as z,Qo as A,et as B,st as C,it as D,lt as E,ut as F,wo as G,ft as H};
