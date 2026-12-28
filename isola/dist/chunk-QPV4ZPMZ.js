import{a as U,b as W,k as P,t as H,w as M}from"./chunk-36OXBVQX.js";import{O as j,S as V,T as G,o as m,p as z,q as L,s as q,t as T}from"./chunk-DKML5324.js";import{C as K,Tb as B,w as Q}from"./chunk-ZGNZQBAB.js";var Y=e=>[e>>16&255,e>>8&255,e&255].map(o=>o/255),$=(e,o,t)=>e.map((a,s)=>a+(o[s]-a)*t),x=(e,{foot:o,deep:t,shade:a,...s})=>{let r=Object.fromEntries(["zen","high","mid","low","glow","lit","dark","rim","shore","near","mist"].map(c=>[c,Y(s[c])]));return{at:e,own:0,rake:0,tips:0,turf:0,wall:[1,1,1],foot:o===void 0?$(r.low,r.glow,.3):Y(o),deep:t===void 0?$(r.high,r.zen,.4):Y(t),shade:a||s.mul,...s,...r}},b=[x(0,{w:0,zen:2054802,high:3110827,mid:6003386,low:11843772,glow:16769710,warm:0,lit:16638916,dark:7300736,rim:16771532,back:0,shore:5921408,near:5139838,mist:15260875,mul:[1,1,1],sat:1,lift:[0,0,0],stars:0,moon:0,fog:0,disc:0,clear:0,path:0}),x(.118,{w:1,zen:4161182,deep:9417653,high:14208942,mid:16238485,low:16760958,foot:16764794,glow:16768919,warm:.95,lit:16765600,dark:9074324,rim:16773312,back:.6,shore:7759244,near:5597291,mist:16370581,mul:[1.42,.93,.43],shade:[.6,.64,.58],wall:[1.18,1.04,1.06],sat:1.04,lift:[.004,.004,.004],stars:0,moon:0,fog:.06,disc:1,clear:.3,path:1,rake:.72,tips:.8}),x(.185,{w:1,zen:3032446,high:7039646,mid:14256784,low:16752492,glow:16754785,warm:1,lit:16355200,dark:6244220,rim:16761477,back:.92,shore:4864618,near:5723006,mist:15178376,mul:[.42,.33,.37],sat:.92,lift:[.004,.003,.007],stars:0,moon:0,fog:.07,disc:1,clear:.9,path:1}),x(.24,{w:1,zen:2241642,high:4803722,mid:10511760,low:15633526,glow:16751208,warm:.84,lit:13593736,dark:4536940,rim:16226950,back:.85,shore:3616860,near:4276080,mist:11565198,turf:.6,mul:[.165,.205,.3],sat:.82,lift:[.003,.003,.008],stars:.04,moon:0,fog:.06,disc:1,clear:.7,path:.5}),x(.272,{w:1,zen:1846626,deep:3557258,high:7035800,mid:12151950,low:15959663,foot:16752742,glow:16751718,warm:.8,lit:11821439,dark:3880809,rim:15765630,back:.7,shore:3156824,near:3816556,mist:11038864,mul:[.168,.206,.318],shade:[.12,.158,.27],wall:[1.42,1.08,1.16],sat:.8,lift:[.003,.003,.008],stars:.22,moon:0,fog:.06,disc:.5,clear:.45,path:.25,rake:.35,tips:.1,turf:1}),x(.31,{w:1,zen:1320016,high:2242666,mid:4675722,low:10451606,glow:13994630,warm:.46,lit:6970510,dark:2895968,rim:10189730,back:.5,shore:2303822,near:2503254,mist:6251144,turf:.6,mul:[.078,.136,.226],sat:.74,lift:[.002,.003,.008],stars:.45,moon:0,fog:.05,disc:0,clear:.2,path:0}),x(.4,{w:1,zen:858684,high:1255244,mid:2047072,low:4019314,glow:6120584,warm:.1,lit:4610690,dark:1780044,rim:7176612,back:.2,shore:1318202,near:1583688,mist:3821424,mul:[.052,.104,.188],sat:.62,lift:[.002,.004,.009],stars:1,moon:.9,fog:.04,disc:0,clear:.45,path:.55}),x(.5,{w:1,zen:661555,deep:927046,high:1390168,mid:2050667,low:3499391,foot:5144462,glow:10730692,warm:.06,lit:8363184,dark:2045280,rim:14871524,back:.15,shore:1320515,near:1718870,mist:4878727,mul:[.096,.212,.312],shade:[.062,.142,.238],sat:.72,lift:[.002,.005,.011],stars:.9,moon:1,fog:.05,disc:0,clear:.4,path:1,rake:.5,tips:.16}),x(.53,{w:1,zen:925250,high:1519958,mid:2642031,low:5010056,glow:11123908,warm:.1,lit:9676986,dark:2373726,rim:14082010,back:.1,shore:1450815,near:1848144,mist:5600396,mul:[.07,.132,.218],sat:.64,lift:[.002,.004,.009],stars:.8,moon:1,fog:.05,disc:0,clear:.3,path:1,rake:.5,tips:.16}),x(.635,{w:1,zen:1057098,high:1915494,mid:3826307,low:8032420,glow:11973822,warm:.15,lit:8360880,dark:2767718,rim:12174546,back:.1,shore:2108496,near:2243676,mist:7506082,mul:[.088,.142,.222],sat:.64,lift:[.002,.004,.009],stars:.75,moon:.8,fog:.16,disc:0,clear:.1,path:.5}),x(.7,{w:1,zen:2506616,high:5337758,mid:10200504,low:14924212,glow:16236710,warm:.5,lit:13083576,dark:5660560,rim:15647679,back:.4,shore:5857674,near:5008774,mist:13221067,mul:[.27,.285,.37],sat:.76,lift:[.004,.005,.009],stars:.1,moon:.35,fog:.62,disc:0,clear:.2,path:.1}),x(.757,{w:1,zen:4157350,deep:7444159,high:11121615,mid:14924998,low:16501176,foot:16769974,glow:16767142,warm:.88,lit:16234416,dark:8026014,rim:16770760,back:.62,shore:8290208,near:6123899,mist:15979468,mul:[.82,.72,.62],shade:[.48,.55,.62],wall:[2.05,1.52,1.72],sat:.88,lift:[.006,.006,.01],stars:0,moon:.06,fog:.72,disc:1,clear:.75,path:.9,rake:.55,tips:.34}),x(.81,{w:1,zen:4554672,high:9615560,mid:15389624,low:16768162,glow:16770476,warm:.88,lit:16768696,dark:9669547,rim:16773842,back:.45,shore:9146283,near:6255744,mist:16507586,mul:[.9,.76,.64],sat:.96,lift:[.004,.004,.004],stars:0,moon:0,fog:.5,disc:1,clear:.7,path:1}),x(.845,{w:1,zen:2253728,deep:6003652,high:8369100,mid:13227465,low:15980202,glow:16772024,warm:.74,lit:13877195,dark:4345228,rim:16775394,back:.6,shore:3359098,near:4680058,mist:15130063,mul:[.92,.82,.68],shade:[.5,.6,.68],sat:.99,lift:[.001,.001,.003],stars:0,moon:0,fog:.07,disc:1,clear:.6,path:.95}),x(.88,{w:1,zen:3505328,high:7318986,mid:11719380,low:15787724,glow:16773320,warm:.42,lit:16773852,dark:9674938,rim:16776174,back:.12,shore:8359854,near:5205115,mist:15920344,mul:[1.03,.99,.89],sat:1,lift:[0,0,0],stars:0,moon:0,fog:.1,disc:1,clear:.3,path:.6}),x(.94,{w:.8,zen:2320546,high:4624315,mid:8961485,low:14212306,glow:16773328,warm:.1,lit:16773340,dark:9147054,rim:16775920,back:0,shore:7240862,near:4877180,mist:15657692,mul:[1.01,1,.97],sat:1,lift:[0,0,0],stars:0,moon:0,fog:.02,disc:0,clear:0,path:.1})],ee=x(0,{zen:2054802,high:3110827,mid:6265530,low:11117748,glow:16769710,lit:15973781,dark:7038082,rim:16440504,shore:4145010,near:2051176,mist:15260875,w:1,own:1,warm:.1,back:0,mul:[1,1,1],sat:1,lift:[0,0,0],stars:0,moon:0,fog:0,disc:0,clear:0,path:0}),d=e=>e-Math.floor(e),oe=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e));function Ge(e,o={},t=0){e=d(e);let a=b.length-1;for(;b[a].at>e;)a--;let s=b[a],r=b[(a+1)%b.length],c=a+1===b.length?1:r.at,u=(e-s.at)/(c-s.at),l=.5*u+.5*oe(u);for(let n in s){if(n==="at")continue;let g=s[n],A=r[n];if(typeof g=="number")o[n]=g+(A-g)*l;else{let y=o[n]||=[0,0,0];for(let h=0;h<3;h++)y[h]=g[h]+(A[h]-g[h])*l}}if(t>0){let n=a===0?1-l:a+1===b.length?l:0,g=t*n,A=b[0];if(o.w+=t*((1-s.w)*(1-l)*(a?1:0)+(1-r.w)*l*(a+1<b.length?1:0)),g>0){for(let y in A)if(y!=="at")if(typeof A[y]=="number")o[y]+=(ee[y]-A[y])*g;else for(let h=0;h<3;h++)o[y][h]+=(ee[y][h]-A[y][h])*g}}return o}function v(e,o){if(o<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(o<=e[t][0]){let[a,s]=e[t-1],[r,c]=e[t];return s+(c-s)*(o-a)/(r-a)}return e.at(-1)[1]}var pe=[[0,40],[.05,21],[.09,14.2],[.14,7.4],[.185,1.9],[.205,-.4],[.25,-4.5],[.5,-14],[.715,-4.5],[.738,-.4],[.757,2.2],[.82,7.4],[.88,15],[.95,27],[1,40]],he=[[.35,-4],[.385,-.6],[.43,4.6],[.5,10.6],[.58,14.6],[.66,15.8],[.76,15]],Ye=e=>v(pe,d(e)),Je=e=>v(he,d(e)),Ce=(e,[o,t])=>(e=d(e),v([[0,o-9],[.205,o],[.25,o+2],[.715,t-2],[.738,t],[.82,t+1.6],[.9,t+6],[1,t+15]],e)),Xe=(e,[o,t])=>{e=d(e);let a=o*.45+t*.55;return v([[.35,a-7],[.385,a-5],[.58,a+4],[.76,a+13]],e)},Ze=["painting","sunset","moon","sunrise"],ve=[[0,1],[.045,0],[.095,0],[.125,.75],[.17,.55],[.2,0],[.43,0],[.5,.55],[.6,.45],[.655,0],[.738,0],[.757,.35],[.815,.7],[.88,.7],[.903,0],[.932,0],[.952,.8],[1,1]],ye=[[0,0],[.055,0],[.114,.86],[.158,.86],[.215,0],[.715,0],[.757,.86],[.88,.86],[.93,0],[1,0]],Qe=e=>v(ye,d(e)),we=[[0,0],[.205,0],[.25,1],[.705,1],[.74,0],[1,0]],Ke=e=>v(we,d(e)),ge=[[0,0],[.045,0],[.1,1],[.185,1],[.235,0],[1,0]],Be=e=>v(ge,d(e)),be=[[0,0],[.775,0],[.825,1],[.875,1],[.935,0],[1,0]],je=e=>v(be,d(e)),Ve=e=>v(ve,d(e)),ze=[[.05,.09],[.24,.4],[.665,.735],[.905,.93]];function $e(e){e=d(e);for(let o=0;o<4;o++){let[t,a]=ze[o];if(e<t)return{from:o%4,to:o%4,k:0};if(e<a)return{from:o,to:(o+1)%4,k:oe((e-t)/(a-t))}}return{from:0,to:0,k:0}}var J=[{name:"sunrise",at:.757},{name:"morning",at:.845},{name:"afternoon",at:0},{name:"golden hour",at:.118},{name:"dusk",at:.272},{name:"night",at:.5}],eo=(e,o)=>d(o-e+.44)-.44,oo=e=>1.35+.35*Math.abs(e);function to({from:e,d:o,v:t=0,T:a},s){let r=Math.min(1,s/a),c=1-r;return r===1?e+o:e+t*a*r*c*c*c+o*r*r*r*(r*(6*r-15)+10)}var S=J.map(e=>d(e.at-J[0].at)).concat(1),Le=e=>{let t=s=>{let r=(s+6)%6;return(e[r+1]-e[r])/(S[r+1]-S[r])},a=s=>2/(1/t(s-1)+1/t(s));return s=>{let r=0;for(;r<5&&s>=S[r+1];)r++;let c=S[r+1]-S[r],u=(s-S[r])/c,l=u*u,n=l*u;return(2*n-3*l+1)*e[r]+(n-2*l+u)*c*a(r)+(3*l-2*n)*e[r+1]+(n-l)*c*a(r+1)}},ke=Le([0,1,2,3,4,5,6]),ao=e=>{let o=ke(d(e-J[0].at));return o>5.5?o-6:o};var R=[[4.579,1.861,-5.275,1.27,1.15],[5.319,1.861,-5.274,1.27,1.15],[1.216,.681,-.622,.95,.75],[1.526,2.625,-5.606,1.5,1.2],[2.086,3.725,-.666,1.45,.95],[5.848,2.265,-1.426,1.46,1.25],[-.52,3.315,.149,1.05,.7],[.55,1.896,.194,1.05,.7],[-4.314,1.608,-.7,1.05,.7],[-3.401,2.17,-7.187,1.15,.7],[-.821,1.969,-7.215,1.15,.7],[-.62,1.34,-4.83,1.1,.75],[-2.56,1.216,-7.112,1.1,.75],[-3.86,3.3,-4.7,1.6,1.1]],Ae=[-.36,.19,.91],qe=[-.24,.055,-.97],Se=[-.34,.36,-.87],Re=[-.3,.46,-.83],De=[[0,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}],[.118,{base:[.93,.725,.505],win:[1.1,.84,.5],gold:[1.3,.9,.4],lamp:.3}],[.185,{base:[.64,.5,.455],win:[.78,.5,.48],gold:[.6,.28,.12],lamp:.6}],[.225,{base:[.36,.3,.345],win:[.6,.43,.58],gold:[0,0,0],lamp:.85}],[.272,{base:[.202,.2,.294],win:[.42,.32,.56],gold:[0,0,0],lamp:1}],[.36,{base:[.134,.172,.318],win:[.22,.27,.49],gold:[0,0,0],lamp:1}],[.5,{base:[.12,.166,.322],win:[.195,.275,.49],gold:[.16,.26,.42],lamp:1}],[.64,{base:[.152,.188,.332],win:[.24,.31,.5],gold:[.12,.19,.3],lamp:1}],[.7,{base:[.56,.48,.51],win:[.62,.6,.78],gold:[0,0,0],lamp:.6}],[.757,{base:[.92,.72,.69],win:[1.04,.7,.66],gold:[1.04,.51,.41],lamp:.28}],[.845,{base:[.95,.95,.95],win:[1,1,.98],gold:[.86,.74,.5],lamp:0}],[.92,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}],[1,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}]],He=e=>{let o=Math.hypot(...e);return e.map(t=>t/o)};function co(e){let o=d(e),t=(c,u)=>v(De.map(([l,n])=>[l,u===void 0?n[c]:n[c][u]]),o),a=c=>[0,1,2].map(u=>t(c,u)),s=Math.min(1,Math.max(0,(o-.757)/.088)),r=o<.3?Ae:o<.7?Re:qe.map((c,u)=>c+(Se[u]-c)*s);return{base:a("base"),win:a("win"),gold:a("gold"),lamp:t("lamp"),ray:He(r)}}var p=e=>{let o=String(+e.toFixed(4));return o.includes(".")?o:o+"."},I=e=>`vec4(${e.map(p).join(",")})`,E=e=>`vec3(${e.map(p).join(",")})`,w=(e,o)=>`${e}[${o.length}](${o.join(",")})`,te=([e,o,t,a,s])=>{let r=(o+t)/2,c=(t-o)/2,u=(a+s)/2,l=(s-a)/2,n=.07;return e==="back"||e==="front"?[[r,u,e==="back"?m.back-n:m.front+n],[c,l,n]]:[[e==="east"?m.east+n:m.west-n,u,r],[n,l,c]]},ae=e=>{let o=L.filter(t=>t[0]===e).map(([,t,a,s,r])=>[t,s,a,r]);for(;o.length<5;)o.push([90,0,91,1]);return o.map(I)},N=[[4.14,-5.68,5.76,-4.7,.94],[4.98,-2.12,6.52,-1.22,.86],[-2.4,-6.3,-1.12,-5.54,.91],[-2.62,-.56,-1.24,.386,.747]],_=[[-2.14,2.8,-.22,3.225,-.8,.62],[-1.498,2.972,-.302,3.45,-2.03,.3],[-1.49,2.98,-.31,3.12,-2.03,.6]],re=-.02,ie=[[-1.135,3.14,-2.03],[.365,.045,.29]],F={loft:-.1,room:.995,dais:[3.005,-3.095]},Te=L.filter(e=>e[0]==="back").indexOf(q),se=`
uniform vec3 uRoomBase,uRoomWin,uRoomGold,uRoomRay; uniform float uRoomLamp,uRoomFire;
const vec4 LAMP_AT[${R.length}]=${w("vec4",R.map(e=>I([e[0],e[1],e[2],e[3]*e[3]])))}; const float LAMP_UP[${R.length}]=${w("float",R.map(e=>p(e[4])))};
const vec3 WIN_AT[${L.length}]=${w("vec3",L.map(e=>E(te(e)[0])))}; const vec3 WIN_HALF[${L.length}]=${w("vec3",L.map(e=>E(te(e)[1])))};
const vec4 SUN_FRONT[5]=${w("vec4",ae("front"))}; const vec4 SUN_BACK[5]=${w("vec4",ae("back"))};
const vec4 TOP_AT[${N.length}]=${w("vec4",N.map(e=>I(e.slice(0,4))))}; const float TOP_Y[${N.length}]=${w("float",N.map(e=>p(e[4])))};
const vec4 STAND_AT[${_.length}]=${w("vec4",_.map(e=>I(e.slice(0,4))))}; const vec2 STAND_Z[${_.length}]=${w("vec2",_.map(e=>`vec2(${p(e[4])},${p(e[5])})`))};

float hourPast(vec3 a,vec3 b){ float s=(a.y-2.72)*(b.y-2.72); if(s>=0.) return 1.; float x=mix(a.x,b.x,(2.72-a.y)/(b.y-a.y)); return smoothstep(${p(re-.36)},${p(re)},x); }


uniform vec4 uCat;
bool hourCat(float a,vec3 q){ return a>.54&&a<.90&&distance(q,uCat.xyz)<uCat.w; }
vec3 hourCatWay(vec3 q,float a){ vec3 s=uRoomRay, r=q-uCat.xyz-vec3(0.,-.04,0.); r=normalize(r-s*dot(r,s)+vec3(1e-4,0.,0.)); float f=clamp((a-.72)/.16,-1.,1.); return r*sqrt(1.-f*f)+s*f; }
float hourSunIn(vec3 q,vec3 n){

  float up_=q.y-(q.y>2.72&&q.x<${p(F.loft)}?2.80:q.y>.50&&(q.x<${p(F.room)}||q.x>${p(F.dais[0])}&&q.z>${p(F.dais[1])})?.52:.10);
  { vec3 d=abs(q-${E(ie[0])})-${E(ie[1])}; if(max(d.x,max(d.y,d.z))<0.&&n.y>.70) n=normalize(mix(n,vec3(0.,1.,0.),.90)); }
  vec3 s=uRoomRay; float t=((s.z>0.?${p(m.front)}:${p(m.back)})-q.z)/s.z; if(t<-.16) return 0.; t=max(t,0.); vec3 h=q+s*t; float soft=.020+.015*t, fine=.010+.0085*t, bar_=.78*(1.-.7*smoothstep(3.,8.,t)), on=0.;
  for(int i=0;i<5;i++){ vec4 w=s.z>0.?SUN_FRONT[i]:SUN_BACK[i]; vec2 lo=smoothstep(w.xy-soft,w.xy+soft,h.xy), hi=1.-smoothstep(w.zw-soft,w.zw+soft,h.xy); float in_=lo.x*lo.y*hi.x*hi.y;
    if(in_>.003){ float c=abs(h.x-.5*(w.x+w.z)), u=w.z-w.x>1.5?min(c,abs(c-.25*(w.z-w.x))):c, v=abs(h.y-.5*(w.y+w.w)-.028); on+=in_*(1.-(s.z<0.&&i==${Te}?0.:bar_)*max(1.-smoothstep(.010,.016+fine,u),1.-smoothstep(.010,.016+fine,v))); } }
  if(on<.003) return 0.; on*=hourPast(q,h);
  for(int i=0;i<${N.length};i++){ float up=(TOP_Y[i]-q.y)/s.y, e=.02+.03*up; if(up>.02){ vec2 p=q.xz+s.xz*up; vec4 w=TOP_AT[i]; vec2 a=smoothstep(w.xy-e,w.xy+e,p)*(1.-smoothstep(w.zw-e,w.zw+e,p)); on*=1.-.80*a.x*a.y; } }
  for(int i=0;i<${_.length};i++){ float to=(STAND_Z[i].x-q.z)/s.z, e=.015+.035*to; if(to>.0&&to<t){ vec2 p=q.xy+s.xy*to; vec4 w=STAND_AT[i]; vec2 a=smoothstep(w.xy-e,w.xy+e,p)*(1.-smoothstep(w.zw-e,w.zw+e,p)); on*=1.-STAND_Z[i].y*a.x*a.y; } }
  on*=mix(smoothstep(.01,.10,up_),1.,smoothstep(.4,.8,n.y));
  return on*mix(.35,1.,smoothstep(.0,.6,t))*(t<.12?1.:mix(smoothstep(-.10,.55,dot(n,s)),smoothstep(.02,.24,dot(n,s)),smoothstep(.96,.995,abs(n.y)))); }

float hourWash(float v,vec3 q){ if(v<.02) return v; float a=v+((hourNoise(q*1.3)-.5)*.10+(hourNoise(q*4.7+3.)-.5)*.045)*smoothstep(.10,.40,v)*(1.-.5*smoothstep(.70,.95,v));
  float laid=.26*smoothstep(.02,.30,a)+.30*smoothstep(.36,.48,a)+.32*smoothstep(.62,.76,a); return mix(v,laid,.62*smoothstep(.02,.20,v)); }
vec3 hourRoomLight(vec3 c,vec3 q,vec3 n){
  float near_=0., low=1.-smoothstep(.03,.34,hourLuma(c)); for(int i=0;i<${L.length};i++){ vec3 d=max(abs(q-WIN_AT[i])-WIN_HALF[i],0.); near_=max(near_,1./(1.+dot(d,d)*7.)); }
  vec3 by=mix(uRoomBase,uRoomWin,near_*near_);
  by+=uRoomBase*low*.55*(1.-hourLuma(uRoomBase));

  if(uRoomLamp>.004){ float pool=0., fire=0., wide=0., paper=0.; for(int i=0;i<${R.length};i++){ vec3 d=LAMP_AT[i].xyz-q; float r2=dot(d,d), r=sqrt(r2), f_=LAMP_AT[i].w/(LAMP_AT[i].w+r2*.95), k=LAMP_UP[i]*(1.95*exp(-r2/(LAMP_AT[i].w*1.20))+.42*f_*f_); paper+=exp(-r2*70.); wide+=LAMP_UP[i]/(1.+dot(d*d,vec3(.22,.70,.22)));
    if(k>.012){ float own_=smoothstep(.10,.32,r); k*=mix(1.,.34+.80*clamp((dot(n,d)+.35)/(r+.35),0.,1.),own_)*(1.-.55*own_*smoothstep(.05,.95,-d.y/max(r,.001)))*hourPast(q,LAMP_AT[i].xyz); } if(i==${R.length-1}) fire=k; else pool+=k; }
    pool=hourWash(1.-exp(-pool*1.05),q); fire=hourWash(fire,q+7.); by+=uRoomLamp*((1.-pool)*(1.-exp(-wide*.45))*vec3(.115,.066,.028)+pool*vec3(1.20,.815,.390)+fire*mix(1.,uRoomFire,.35)*vec3(1.00,.43,.13)+min(paper,1.)*vec3(.34,.36,.26)); }
  if(uRoomGold.x+uRoomGold.z>.004) by+=uRoomGold*hourSunIn(q,n)*mix(2.5,.58,smoothstep(.05,.55,hourLuma(c)));
  return c*by; }
`;var ce="data:image/webp;base64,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";var X=`
vec3 hourLin(vec3 c){ c=max(c,0.); return mix(pow((c+.055)/1.055,vec3(2.4)),c/12.92,vec3(lessThanEqual(c,vec3(.04045)))); }
vec3 hourPic(vec3 c){ c=max(c,0.); return mix(pow(c,vec3(1./2.4))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308)))); }
float hourLuma(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
`,bo=`
vec3 hourRound(sampler2D t,vec2 uv){ vec2 n=vec2(textureSize(t,1)),q=uv*n-.5,f=fract(q),i=q-f,f2=f*f,f3=f2*f;
  vec2 a=(1.-f)*(1.-f)*(1.-f)/6.,b=(4.-6.*f2+3.*f3)/6.,d=f3/6.,c=1.-a-b-d,lo=a+b,hi=c+d; vec4 at=vec4(i-.5+b/lo,i+1.5+d/hi)/vec4(n,n);
  return (textureLod(t,at.xy,1.).rgb*lo.x+textureLod(t,at.zy,1.).rgb*hi.x)*lo.y+(textureLod(t,at.xw,1.).rgb*lo.x+textureLod(t,at.zw,1.).rgb*hi.x)*hi.y; }
`,xe=`
uniform vec3 uLandMul, uLandShade, uLandLift; uniform float uLandSat;
vec3 hourLand(vec3 c){ float l=hourLuma(c), most=max(c.r,max(c.g,c.b)), grey=1.-smoothstep(.22,.50,(most-min(c.r,min(c.g,c.b)))/max(most,.001)), late=1.-smoothstep(.14,.45,hourLuma(uLandMul));

  return (mix(vec3(l),c,uLandSat)*mix(uLandShade,uLandMul,smoothstep(.015,.23,l))+uLandLift*(.35+l))*(1.+late*grey*exp(-l*4.)*vec3(.80,1.05,1.35)); }
`,Z=`
float hourHash(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float hourNoise(vec3 p){ vec3 i=floor(p),u=fract(p); u=u*u*(3.-2.*u);
  return mix(mix(mix(hourHash(i),hourHash(i+vec3(1.,0.,0.)),u.x),mix(hourHash(i+vec3(0.,1.,0.)),hourHash(i+vec3(1.,1.,0.)),u.x),u.y),
             mix(mix(hourHash(i+vec3(0.,0.,1.)),hourHash(i+vec3(1.,0.,1.)),u.x),mix(hourHash(i+vec3(0.,1.,1.)),hourHash(i+1.),u.x),u.y),u.z); }



float hourTurn(vec3 v){ return atan(dot(v.xz,vec2(.789,.615)),dot(v.xz,vec2(-.615,.789)))*.15915494; }
float hourRing(float turns,float n,float drift,vec3 q){ vec3 p=vec3(turns*n+drift,q.yz),i=floor(p),u=fract(p); u=u*u*(3.-2.*u); vec2 a=vec2(i.x,i.x+1.); a+=q.x-n*floor(a/n+.5);
  return mix(mix(mix(hourHash(vec3(a.x,i.yz)),hourHash(vec3(a.y,i.yz)),u.x),mix(hourHash(vec3(a.x,i.y+1.,i.z)),hourHash(vec3(a.y,i.y+1.,i.z)),u.x),u.y),
             mix(mix(hourHash(vec3(a.x,i.y,i.z+1.)),hourHash(vec3(a.y,i.y,i.z+1.)),u.x),mix(hourHash(vec3(a.x,i.yz+1.)),hourHash(vec3(a.y,i.yz+1.)),u.x),u.y),u.z); }
`,Ne=`uniform vec3 uDeep,uFoot;

vec3 hourAirAt(float e,vec3 d,vec3 sun,out float toward){
  vec3 c=mix(uFoot,uLow,min(e/2.5,1.)); c=mix(c,uMid,clamp((e-2.5)/4.,0.,1.)); c=mix(c,uHigh,clamp((e-6.5)/6.5,0.,1.)); c=mix(c,uDeep,clamp((e-13.)/10.,0.,1.)); c=mix(c,uZen,smoothstep(23.,50.,e));
  float side=dot(normalize(d.xz+1e-5),normalize(sun.xz)); toward=smoothstep(-.35,1.,side);
  c*=mix(vec3(1.),vec3(.86,.90,1.02),uHour.y*(1.-toward));
  vec3 s=normalize(vec3(sun.x,max(sun.y,-.02),sun.z)); float r2=dot(d-s,d-s), low=exp(-e/5.)*smoothstep(.70,1.,side);
  return mix(c,uGlow,uHour.y*clamp(.62*exp(-r2/.0247)+.30*exp(-r2/.147)+.30*low,0.,.94));
}
vec3 hourAir(vec3 d,vec3 sun,out float toward){ return hourAirAt(asin(clamp(d.y,0.,1.))*57.29578,d,sun,toward); }
`,fe=`
uniform vec3 uZen,uHigh,uMid,uLow,uGlow,uLit,uDark,uRim,uShore,uHourSun,uHourMoon;
uniform vec4 uHour;
uniform vec4 uLamps;
uniform vec4 uStar;
uniform mat3 uWheel;
uniform sampler2D uForm;
uniform float uDrift;
`+X+Z+`

float hourStars(vec3 d,float n,float share,float px){
  vec3 q=d*n,id=floor(q); float h=hourHash(id+7.3); if(h>share)return 0.;
  vec3 at=id+.5+.32*(vec3(hourHash(id+1.7),hourHash(id+4.1),hourHash(id+9.2))*2.-1.);
  float off=length(cross(d,normalize(at))), size=max(.00072,.62*px), k=h/share;
  float twinkle=.80+.20*sin(uLamps.w*(1.1+2.3*k)+40.*k);
  return exp(-off*off/(size*size))*mix(.25,1.,k*k*k)*twinkle*min(1.,.00072/size+.35);
}

vec2 hourOff(vec3 d,vec3 s){ vec3 f=-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]); float a=dot(d,f),b=dot(s,f); if(a<.05||b<.05)return vec2(9.);
  vec3 q=mat3(viewMatrix)*(d/a-s/b); return q.xy; }
`+Ne+`
vec3 hourBrushed(vec3 d,vec3 sun,out float toward){ float e=asin(clamp(d.y,0.,1.))*57.29578, az=hourTurn(d);
  return hourAirAt(max(0.,e+(.35+.10*e)*(hourRing(az,72.,0.,vec3(0.,e*1.15,2.5))-.5+.5*(hourRing(az,210.,0.,vec3(0.,e*3.6,7.5))-.5))),d,sun,toward); }



vec2 hourWay(vec3 d){
  vec3 side=normalize(vec3(d.z,0.,-d.x)), sun=normalize(uHourSun), moon=normalize(uHourMoon); float hold=uLamps.y*(1.-uHour.y);
  vec2 a=vec2(dot(sun,side),max(sun.y,-.01)-d.y*.6), b=vec2(dot(moon,side),moon.y-d.y); a/=sqrt(dot(a,a)+.012); b/=sqrt(dot(b,b)+.012); return a*(1.-hold)+b*hold; }

vec3 hourSky(vec3 plate,vec3 way,float stroke,vec3 form){
  vec3 d=normalize(way), sun=normalize(uHourSun), moon=normalize(uHourMoon), was=hourPic(plate);
  float px=max(length(fwidth(d)),1e-5), toward;
  vec3 air=hourBrushed(d,sun,toward); air*=1.+stroke;

  float k=smoothstep(-.36,-.05,was.r-was.b); vec3 blue=mix(vec3(.47,.64,.75),vec3(.24,.49,.69),clamp((d.y-.07)/.17,0.,1.));
  was=clamp(blue+(was-blue)/max(k,.35),0.,1.);

  float lum=dot(was,vec3(.299,.587,.114)), light=smoothstep(.46,.70,lum), wash=clamp((lum-.775)*5.5-(was.r-was.b-.21)*1.2,-1.,1.)*light;
  float dSun=length(d-sun), dMoon=length(d-moon), low=1.-smoothstep(.035,.125,d.y);

  vec2 flat_=normalize(d.xz+1e-5)-normalize(sun.xz); float near_=exp(-dot(flat_,flat_)/.050);
  float melt=uHour.w*low*near_*(1.-.75*smoothstep(.46,.62,hourRing(hourTurn(d),57.,0.,vec3(0.,d.y*95.,3.))*.72+.28*hourRing(hourTurn(d),195.,0.,vec3(0.,d.y*210.,8.)))); k*=1.-.80*melt;
  float back=uHour.z*mix(.55,1.,toward), side=clamp(dot(form.xy*2.-1.,hourWay(d)),-1.,1.), turn=side*.95+wash*.55;

  vec3 cloud=mix(mix(uDark,uLit,mix(.54,.44,back)),uLit,smoothstep(-.52,-.20,turn)); cloud=mix(cloud,mix(uLit,uRim,.85),smoothstep(.06,.34,turn)); cloud*=1.+.10*wash;
  cloud=mix(uDark*(1.+1.1*clamp(lum-.43,-.16,.12)),cloud,light);
  cloud=mix(cloud,uRim,light*max(side,0.)*(.45*exp(-dSun*dSun/.16)*uHour.y+.30*exp(-dMoon*dMoon/.12)*uLamps.y));

  float ember=uHour.y*(1.-smoothstep(-.02,.05,sun.y))*exp(-pow(max(d.y,0.)/.085,2.))*toward*toward; cloud=mix(cloud,mix(uRim,uGlow,.45),.66*ember*smoothstep(.45,.70,light));
  float edge=smoothstep(.12,.5,form.z)*max(side,0.)*mix(.25,1.,light);
  float close=uHour.y*exp(-dSun*dSun/.10)+uLamps.y*.95*exp(-dMoon*dMoon/.060);
  cloud=mix(cloud,uRim,edge*clamp(.55+close,0.,.95));
  cloud=mix(cloud,uGlow,.55*uHour.y*exp(-dSun*dSun/.016));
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
`,ne=e=>`vec3(${[e>>16,e>>8&255,e&255].map(o=>(o/255).toFixed(4)).join(",")})`,_e=`float hourDomeLuma(float t){ vec3 c=${ne(H[0][1])};
${H.slice(1).map(([e,o],t)=>`  c=mix(c,${ne(o)},clamp((t-${H[t][0].toFixed(2)})/${(e-H[t][0]).toFixed(2)},0.,1.));`).join(`
`)}
  return hourLuma(c); }
`;function k(e,o,t,a=o){if(e.split(o).length!==2)throw new Error("hours: the shader has changed at: "+a.slice(0,70));return e.replace(o,()=>t)}var Me="sampledDiffuseColor.rgb=paintedSun(vSkyDirection,cloudWash(skyJoin(c,suv),vv),uSkyShift);",Ee="diffuseColor.rgb = paintedSun(vDomeDirection, domeBlue(1.0 - vUv.y, gl_FragCoord.xy), 0.);",de=`#include <colorspace_fragment>
 gl_FragColor.a=0.;`,C=.3105,Fe=[.139,.13,.184],me="vec2 suv = skySway(vec2(vMapUv.x, vv));",ue="vec4 sampledDiffuseColor = texture2D(map,suv);",Ie="vec3 soft=texture2D(map,suv,1.55).rgb;",D=null,Oe=()=>(D||(D=new B().load(ce),D.wrapS=Q,D.generateMipmaps=!1,D.minFilter=K),D);function zo(e,o){e.uniforms&&(e.uniforms.uForm={value:Oe()});let t=e.fragmentShader,a=t.indexOf(me),s=t.indexOf(ue);if(a<0||s<a)throw new Error("hours: the shader has changed at: "+me);let r=t.slice(a,s);t=t.slice(0,a)+`float sails=step(${C},vv), haze_=(1.-smoothstep(0.,vv>${C}?.026:.012,abs(vv-${C})))*clamp(abs(fract(uDrift+.5)-.5)*120.,0.,1.); vec2 gx=dFdx(vec2(vMapUv.x,vv)),gy=dFdy(vec2(vMapUv.x,vv)),suv=seatUv(vMapUv.x+uDrift*sails,vv);
         `+t.slice(s),t=k(t,ue,"vec4 sampledDiffuseColor=textureGrad(map,suv,gx,gy); "),t=k(t,Ie,"vec3 soft=c;"),t=k(t,Me,`const vec3 haze=vec3(${Fe}); c=mix(c,haze,haze_);
         vec3 hour=hourSky(cloudWash(skyJoin(c,suv),vv),vSkyDirection,0.,textureLod(uForm,suv,0.).rgb);
         if(uHour.x<.999){ vec2 own=seatUv(vMapUv.x,vv); vec3 day=textureGrad(map,own,gx,gy).rgb; day+=clamp(day-textureGrad(map,own,gx*2.93,gy*2.93).rgb,-.085,.085)*.62*smoothstep(-.25,.06,day.r-day.b)*smoothstep(.27,.37,vv);
           hour=mix(paintedSun(vSkyDirection,cloudWash(skyJoin(day,own),vv),uSkyShift),hour,uHour.x); }
         sampledDiffuseColor.rgb=hour;`);let c="void main() {";t=k(t,c,`vec2 seatUv(float u_,float vv){
${r.replaceAll("vMapUv.x","u_")}
 return suv; }
${c}`),e.fragmentShader=fe+t,o&&(e.fragmentShader=k(e.fragmentShader,"#include <colorspace_fragment>",de))}function Lo(e){e.fragmentShader=fe+_e+k(e.fragmentShader,Ee,`vec3 day=domeBlue(1.0-vUv.y,gl_FragCoord.xy);
   float mark=hourLuma(hourPic(day))-hourDomeLuma(1.0-vUv.y);
   diffuseColor.rgb=mix(paintedSun(vDomeDirection,day,0.),hourSky(vec3(.02,.10,.30),vDomeDirection,.9*mark,vec3(.5,.5,0.)),uHour.x);`),e.fragmentShader=k(e.fragmentShader,"#include <colorspace_fragment>",de)}var Ue=[["if (uShOn > 0.5) {","if (uShOn > 0.01) {"],["col *= 1.0 + ripple;",`col *= 1.0 + ripple;
      if(uHour.x>.01){ vec2 run=vWorld.xz-wd*uTime*3.1, over=vec2(dot(run,wd),dot(run,vec2(-wd.y,wd.x))); float gust=vnoise(over*vec2(.021,.0125)+uTime*.016), paw=smoothstep(.54,.70,gust)*smoothstep(4.,16.,d)*(1.-smoothstep(500.,1100.,d));
        if(paw>.003){ float fine=vnoise(vec2(across*.55-uTime*.9,depth*2.6-uTime*1.3)), broad=vnoise(vec2(across*.16-uTime*.5,depth*.62-uTime*.7)), show=mix(broad,fine,VIS(.38,depthPx)); col=mix(col,mix(uLakeNear,uLakeFar,.35+.30*show),.42*paw*(.55+.9*show)*uHour.x); } }`],["litSun = sum / float(n);","litSun = mix(1.0, sum / float(n), uShOn);"],["smoothstep(0.0, 900.0, d));",`smoothstep(0.0, 900.0, d));
      base=mix(base,mix(uLakeNear,uLakeFar,smoothstep(20.,900.,d)),uHour.x);`],["vec3 refl = textureLod(tDiffuse, vec2(st.x, min(st.y - 0.5 * vs, yTop)), lod).rgb * 0.5;","vec4 seen = textureLod(tDiffuse, vec2(st.x, min(st.y - 0.5 * vs, yTop)), lod) * 0.5;"],["refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop)), lod).rgb * 0.3;","seen += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop)), lod) * 0.3;"],["refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop)), lod).rgb * 0.2;",`seen += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop)), lod) * 0.2;
      vec3 refl = mix(seen.rgb,hourLand(seen.rgb),clamp(seen.a,0.,1.));`],["refl = mix(vec3(rl), refl, 0.84) * vec3(0.94, 0.97, 1.02);","refl = mix(vec3(rl), refl, mix(.84,1.06,uHour.x)) * mix(vec3(0.94, 0.97, 1.02),vec3(1.17,1.16,1.16),uHour.x);"],["refl += max(mix(0.28, 0.19, solid) - rl2, 0.0);","refl += max(mix(0.28, 0.19, solid)*uLake.x - rl2, 0.0);"],["vec3 glow = mix(vec3(0.680, 0.620, 0.550), refl, 0.25);","vec3 glow = mix(mix(vec3(0.680, 0.620, 0.550),uLakeGlow,uHour.x), refl, mix(.25,.62,uHour.x));"],["col = mix(col, meltTo, smoothstep(1400.0, 2500.0, d));","col = mix(col, mix(mix(meltTo,uLakeGlow,uHour.x),refl,.72*uHour.x), smoothstep(1400.0, 2500.0, d));"],["float cloudStrokes = 1.0;","float cloudStrokes = 1.0 - uHour.x;"],["/ 0.47), 0.72 * open * (1.0 - 0.75 * peach));","/ 0.47), 0.72 * open * (1.0 - 0.75 * peach) * (1.0 - uHour.x));"],["vec3 sandW=lakeBed(vWorld.xz,.045+.17*max(coast,0.)+.016*coast*coast,slant,litSun,uTime,bent,floorX,floorY);",`vec3 sandW=lakeBed(vWorld.xz,.045+.17*max(coast,0.)+.016*coast*coast,slant,litSun,uTime,bent,floorX,floorY);
        vec3 bed_=hourPic(hourLand(hourLin(sandW))); float grey_=dot(bed_,vec3(.299,.587,.114)); bed_=mix(mix(vec3(grey_),bed_,.70)*.90,uLakeNear*(.35+1.1*grey_),.30); sandW=mix(sandW,bed_,uHour.x);`],["transmission=.92*tide*","transmission=.92*(1.-uHour.x)*tide*"],["col=mix(col,vec3(.79,.79,.73)*mix(","col=mix(col,mix(vec3(1.),mix(uLakeFoam,uLakeNear*1.4+.10,.72),uHour.x)*vec3(.79,.79,.73)*mix("],["col=mix(col,back_*mix(.86,1.,litSun),","col=mix(col,mix(back_,uLakeNear*1.25+.06,.72*uHour.x)*mix(.86,1.,litSun),"],["col += glaze * (vec3(","col += uLake.x * glaze * (vec3("],["col+=nearRipple*(vec3(","col+=uLake.x*nearRipple*(vec3("],["col += vec3(.058,.051,.037)*wash;","col += uLake.x*vec3(.058,.051,.037)*wash;"],["back_ = vec3(.735,.800,.820);","back_ = mix(uLakeFoam,uLakeGlow,.35); back_ = mix(vec3(.735,.800,.820),back_+uLakeSpark*.42*pow(max(1.-dot(back_,vec3(.299,.587,.114)),0.),2.),uHour.x);"],["col = mix(col, vec3(0.816,0.792,0.741), streak","col = mix(col, mix(vec3(0.816,0.792,0.741),uLakeGlow,uHour.x), streak"],["smoothstep(0.8, 1.9, ang)","smoothstep(mix(.8,.2,uHour.x), mix(1.9,.9,uHour.x), ang)"],["* smoothstep(0.0, 0.08, Ls.y)","* mix(smoothstep(0.0, 0.08, Ls.y),1.,uHour.x)*uLake.y"],["float likely = exp(","float likely = uLake.y*exp("],["col = mix(col, vec3(1.0, 0.93, 0.76), uGlitter.z * pr + uGlitter.w * glint);",`if(uHour.x<.01) col=mix(col,vec3(1.0,0.93,0.76),uGlitter.z*pr+uGlitter.w*glint);
        else {

          vec2 eye_=vWorld.xz-cameraPosition.xz, g_=vec2(dot(eye_,vec2(-gn.y,gn.x)),dot(eye_,gn)); float off=degrees(atan(g_.x,max(g_.y,.001))), dep=max(ang,.04), dn_=min(dep,6.), rows=log2(dn_/.10)*5.2+max(dep-6.,0.)*1.25+.10*sin(off*.5+uTime*.16), road=0., px_=max(fwidth(rows),1e-4);

          for(int i=0;i<2;i++){ float r=rows+float(i)*.5, row_=floor(r), id=row_+float(i)*57., rm=row_+.5-float(i)*.5, dc=rm<30.71 ? .10*exp2(rm/5.2) : 6.+(rm-30.71)/1.25, k1=hash(vec2(id,3.1)), long_=mix(1.0,3.2,k1)*(.62+.42*min(dc,6.)), run_=9.*hash(vec2(id,7.7))+uTime*(.05*k1-.02), u=off/long_+run_, cell=floor(u), a1=hash(vec2(cell,id)), a2=hash(vec2(cell+4.3,id*1.7)), a3=hash(vec2(cell*1.3,id+8.1));
            float at_=(fract(u)-.5)/mix(.24,.48,a2), mid_=(cell+.5-run_)*long_, wide_=1.25+.62*dc, env=exp(-mid_*mid_/(wide_*wide_)), blink=.72+.28*sin(uTime*(.5+.9*a2)+40.*a3), tip=max(0.,1.-at_*at_), wave=off/(.10+.16*min(dc,6.));
            float broke=.72+.28*sin(wave*(2.1+a2)+30.*a3+uTime*.5)*sin(wave*.83+17.*a2), thick=mix(.13,.27,a3)*mix(1.,.55,smoothstep(.8,6.,dc))*tip*broke, soft_=max(px_,.012+.050*smoothstep(1.,8.,dc)), y_=abs(fract(r)-.5-.05*(a1-.5)*at_*at_-.018*sin(wave*1.3+9.*a3));
            road=max(road,clamp((thick-y_)/soft_+.5,0.,1.)*smoothstep(0.,.22,tip)*step(a1+.004,env*mix(1.6,.85,smoothstep(.6,7.,dc))*(1.-smoothstep(10.,26.,dc)))*blink*(.70+.30*env)); }
          float sheen=exp(-off*off/(4.+8.*dep))*mix(.62,.24,smoothstep(.3,5.,dep));
          col=mix(col,uLakeSpark,clamp((sheen*(1.-.6*road)+.92*road)*uLake.y*uHour.x*litSun*step(0.,g_.y),0.,.95));
        }`],["col+=mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)","col+=uLake.x*mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)"]],We=`uniform vec4 uHour, uLake; uniform vec3 uLakeNear,uLakeFar,uLakeGlow,uLakeSpark,uLakeFoam;
`+X+xe+Z,ko=e=>We+Ue.reduce((o,[t,a])=>k(o,t,a),e),Ao=`uniform mat4 uUnproject,uTurn; varying vec2 vUv; varying vec3 vRay;
void main(){ vUv=uv; vec4 q=uUnproject*vec4(position.xy,1.,1.); vec3 r=q.xyz/q.w; vRay=mat3(uTurn)*(r/-r.z); gl_Position=vec4(position.xy,0.,1.); }
`,i=e=>{let o=String(+e.toFixed(4));return o.includes(".")?o:o+"."},f={front:{at:[2.229,1.146],r:.104},rear:{at:[1.466,1.622],r:.118,foot:1.432},lap:.0022},le=e=>[e.x,e.y+.1,e.z].map(i).join(","),O=e=>`vec2(${e.map(i).join(",")})`,Pe=`
float hourRoom(vec3 q,float eye_){
  float back=.12*step(${i(m.back)},eye_), front=.12*step(eye_,${i(m.front)});
  float pane=step(${i(m.front+z+.01)},q.z)*step(length(q.xy-${O(f.front.at)}),${f.front.r+f.lap})+step(q.z,${i(m.back-z-.01)})*step(${f.rear.foot},q.y)*step(q.y<${f.rear.at[1]}?abs(q.x-${f.rear.at[0]}):length(q.xy-${O(f.rear.at)}),${f.rear.r+f.lap});
  return step(${i(m.west-z-.01)},q.x)*step(q.x,${i(m.east+z+.01)})*step(${i(m.back-z-.01)}-back,q.z)*step(q.z,${i(m.front+z+.01)}+front)*step(${i(T.up[0])}*q.y+${i(T.up[1])}*abs(q.z-(${i(T.ridge)})),${i(T.sheet+.04)})*(1.-min(1.,pane)); }
`,qo=`precision highp float;
varying vec2 vUv; varying vec3 vRay;
uniform sampler2D tWorld,tDepth; uniform vec2 uLens; uniform vec3 uEye,uHourSun,uLampAt,uGlow,uRim,uMistCol; uniform vec4 uHour,uMist,uRake; uniform mat4 uToRoom; uniform vec3 uWall,uMid,uLow; uniform float uRoomOn,uEvening,uMorning; uniform vec4 uFall[16],uStep; uniform vec3 uFrameLit;
`+X+xe+Z+Pe+se+V+`
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy), last=textureSize(tWorld,0)-1;
  vec4 c=texelFetch(tWorld,at,0); float land=clamp(c.a,0.,1.), indoors=0., pane_=0.; vec3 at_=uEye;
  if(uRoomOn>.5){ float z=texelFetch(tDepth,at,0).r, zl=uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)); at_=uEye+vRay*zl; indoors=hourRoom((uToRoom*vec4(at_,1.)).xyz,(uToRoom*vec4(uEye,1.)).z); }


  if(indoors>.5&&land>.004){ vec3 q=(uToRoom*vec4(at_,1.)).xyz;
    if(q.z<${i(m.back-.02)}&&q.x>${i(q[1])}&&q.x<${i(q[2])}&&q.y>${i(q[3])}&&q.y<${i(q[4])}){ pane_=abs(q.z-(${i(m.back-G.at[1]+.002)}))<.006&&abs(q.x-(${i(G.at[0])}))<.036?2.:land<.996||q.z<${i(m.back-j.to+.006)}?1.:0.; if(pane_>.5) indoors=0.;
      if(pane_>1.5&&min(texelFetch(tWorld,ivec2(at.x,max(at.y-1,0)),0).a,texelFetch(tWorld,ivec2(at.x,max(at.y-2,0)),0).a)<.3) pane_=1.; } }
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
    vec3 mine=c.rgb, other=vec3(0.), p=uEye; float zl=1.; if(uHour.x>.01){ float z=texelFetch(tDepth,at,0).r; zl=uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)); p=uEye+vRay*zl;
      if(pane_>.5){ zl=vRay.y<-.001?min((.6-uEye.y)/vRay.y,400.):400.; p=uEye+vRay*zl; } }
    if(pane_>1.5){ other=steamOf(uFrameLit); mine=max((c.rgb-(1.-land)*other)/land,0.); }
    else if(land<.996){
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

      if(uRake.w>.003){ float ground_=1.-smoothstep(2.6,3.4,p.y), green_=smoothstep(.93,1.00,mine.g/max(mine.r,.001))*smoothstep(1.05,1.35,mine.g/max(mine.b,.001))*ground_;
        float up_=smoothstep(.12,.33,l), drawn_=pow(clamp(l/mix(.075,.250,up_),.10,2.6),mix(1.02,.85,up_)), yard_=1.-smoothstep(15.,27.,length(p.xz-vec2(1.5,-3.5))); vec3 turf_=mix(vec3(.0112,.0212,.0268),vec3(.054,.090,.062),up_)*drawn_;
        turf_*=mix(vec3(1.),mix(vec3(.50,.54,.56),vec3(.50,.58,.51)*mix(.80,1.22,smoothstep(.20,.50,l)),up_),yard_);
        int o_=max(2,last.y/200); float open_=max(1.-texelFetch(tWorld,ivec2(at.x,min(at.y+o_,last.y)),0).a,.6*(1.-texelFetch(tWorld,ivec2(at.x,min(at.y+2*o_,last.y)),0).a));
        turf_=mix(turf_,hourLin(vec3(.788,.541,.525))*(.25+.75*smoothstep(.05,.35,l)),.40*open_*smoothstep(9.,16.,zl)*smoothstep(.10,.34,l)*smoothstep(.34,.66,hourNoise(vec3(ac*.8,al*.8,2.5))));
        lit=mix(lit,turf_,green_*uRake.w);
        float sand_=smoothstep(1.06,1.18,mine.r/max(mine.g,.001))*smoothstep(1.05,1.3,mine.g/max(mine.b,.001))*smoothstep(.12,.26,l)*(1.-smoothstep(1.2,1.9,p.y)); lit*=mix(vec3(1.),vec3(1.80,1.34,1.08),sand_*uRake.w*step(9.,length(p.xz-vec2(1.5,-3.5)))); }

      vec3 q=(uToRoom*vec4(p,1.)).xyz; float most=max(mine.r,max(mine.g,mine.b)), plain=1.-smoothstep(.50,.80,(most-min(mine.r,min(mine.g,mine.b)))/max(most,.001));
      if(uToRoom[3][3]>.5 && q.y>.12 && q.y<9.6){
        float walls=step(-5.1,q.x)*step(q.x,8.)*step(-7.9,q.z)*step(q.z,.9)*(1.-smoothstep(6.9,7.5,q.y))*(1.-step(1.62,q.x)*step(q.x,2.88)*step(q.y,1.70)*step(-.5,q.z))
          *(1.-step(q.z,-7.83)*step(2.7,q.y)*step(min(abs(abs(q.x-${i(U[0])})-${i(W)}),abs(abs(q.x-(${i(U[1])}))-${i(W)})),.30));


        vec3 sky=uWall; float gate=1.-smoothstep(.12,.34,l);
        if(uWall.r>1.5&&q.x>-5.){ float dawn=smoothstep(1.5,2.,uWall.r), rear=smoothstep(-.12,.12,min(q.x+4.984,7.916-q.x)-q.z-7.83), either=max(rear,smoothstep(.0,.24,q.x-q.z-7.172)), brush=hourNoise(q*vec3(.55,1.7,.55))+.22*hourNoise(q*vec3(3.,9.,3.));
          sky=mix(sky,mix(vec3(1.88,1.55,1.62),mix(mix(vec3(1.32,1.09,1.05),vec3(1.50,1.13,.97),smoothstep(.0,.05,brush-.30-.075*q.x)),vec3(1.14,1.09,1.42),smoothstep(-.05,.05,q.y-3.5+1.3*(brush-.6))),rear),dawn*either);
          gate=mix(gate,1.-smoothstep(.40,.70,l),dawn*either); }
        lit*=mix(vec3(1.),sky,walls*plain*gate);





        if(uMorning>.001){
          float front_=smoothstep(-.12,.12,min(q.x+4.984,7.916-q.x)-(.744-q.z))*step(-1.,q.z)*step(q.y,4.42), east_=(1.-front_)*smoothstep(6.6,7.3,q.x), up_=clamp(q.y/4.3,0.,1.);
          vec3 sky_=mix(mix(vec3(1.45,1.74,2.12),vec3(1.50,1.67,2.52),smoothstep(.02,.44,up_)),vec3(1.55,1.66,2.02),smoothstep(.40,1.,up_));
          front_*=mix(1.,.22,(1.-smoothstep(.60,.68,q.z))*step(-4.3,q.x)*step(q.x,7.2));
          lit*=mix(vec3(1.),mix(sky_,mix(vec3(1.22,1.56,1.34),vec3(1.36,1.42,1.66),smoothstep(.0,.55,up_)),east_),(front_+east_)*walls*plain*(1.-smoothstep(.20,.46,l))*uMorning);
        }
        if(uEvening>.001){
          float ends=q.x+4.984, face_=smoothstep(-.12,.12,min(ends,7.916-q.x)-(.744-q.z))*step(-1.,q.z), up_=smoothstep(.6,4.1,q.y), rake_=exp(-max(ends,0.)*.75);
          vec3 dim=mix(mix(vec3(1.13,.99,1.36),vec3(1.02,.99,1.72),up_),vec3(1.24,1.04,.90),.90*rake_);
          float on=walls*plain*face_*step(q.y,4.42); lit*=mix(vec3(1.),dim,on*uEvening);
          lit*=mix(vec3(1.),vec3(1.20,1.01,.80),walls*plain*(1.-face_)*(1.-smoothstep(-4.4,-3.6,q.x))*uEvening*smoothstep(.16,.32,l)*(1.-.75*smoothstep(.55,1.,hourLuma(uLandMul))));
          float under=smoothstep(3.98,4.36,q.y)*step(q.y,4.42)*on*.22;
          float eave=step(.80,q.z)*smoothstep(4.02,4.14,q.y)*(1.-smoothstep(4.52,4.60,q.y))*plain, verge=(1.-smoothstep(-5.09,-5.03,q.x))*step(3.9,q.y);
          lit+=hourLin(uGlow)*vec3(1.,.70,.42)*(under+.19*eave*(.45+.55*exp(-max(ends,0.)*.22))+.21*verge)*(.18+smoothstep(0.,.10,l))*min(1.,hourLuma(uLandMul)*1.6)*uEvening;
        }
        vec2 by=abs(q.xz-vec2(q.x>1.7?${i(M[1][0])}:${i(M[0][0])},${i(M[0][1])})); float stack=step(max(by.x,by.y),mix(.388,.56,smoothstep(8.02,8.42,q.y)))*step(7.45,q.y)*(1.-smoothstep(1.6,2.1,mine.r/max(mine.g,.001))*step(.02,l));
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
        bool ahead_=q.z>-3.5; vec3 to=(ahead_?vec3(${le(P.front)}):vec3(${le(P.rear)}))-q; float r=length(to);
        if(r<4.6){ to/=max(r,.02); vec3 n=mat3(uToRoom)*(face0/max(length(face0),1e-9)); float turned=clamp(abs(dot(n,to)),0.,1.);
          float hood=1.-.86*smoothstep(-.02,.62,-to.y-.10), fall=(1./(.075+2.2*r*r)+1.35*exp(-r*r*.58))*(1.-smoothstep(2.6,4.6,r));
         
          lit+=mix(mine,vec3(l),.30)*vec3(1.,.50,.165)*fall*hood*(.42+.58*turned)*uStep.z*.50; }
        float pane=ahead_?(1.-smoothstep(${i(f.front.r-.01)},${i(f.front.r)},length(q.xy-${O(f.front.at)})))*step(${i(m.front+z)},q.z)*step(q.z,1.05)
          :step(${i(f.rear.foot)},q.y)*step(q.y<${i(f.rear.at[1])}?abs(q.x-${i(f.rear.at[0])}):length(q.xy-${O(f.rear.at)}),${i(f.rear.r)})*step(q.z,-7.45)*step(-8.1,q.z);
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
`;export{d as a,Ge as b,Ye as c,Je as d,Ce as e,Xe as f,Ze as g,Qe as h,Ke as i,Be as j,je as k,Ve as l,$e as m,J as n,eo as o,oo as p,to as q,ao as r,co as s,X as t,bo as u,xe as v,Ne as w,k as x,zo as y,Lo as z,ko as A,Ao as B,qo as C};
