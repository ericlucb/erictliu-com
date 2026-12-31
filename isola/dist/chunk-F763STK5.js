import{K as co,O as no,P as Z}from"./chunk-XIMKWRPA.js";import{C as Q,a as X,b as J,m as P,u as W,x as G}from"./chunk-C66ADTDD.js";import{a as n,b as _,c as y,e as T,f as D}from"./chunk-EKPHVTLO.js";import{j as O}from"./chunk-GQKRDBMF.js";import{B as io,Rb as mo,v as ro}from"./chunk-JSTL4IB7.js";var j=o=>[o>>16&255,o>>8&255,o&255].map(e=>e/255),lo=(o,e,t)=>o.map((a,m)=>a+(e[m]-a)*t),f=(o,{foot:e,deep:t,shade:a,...m})=>{let r=Object.fromEntries(["zen","high","mid","low","glow","lit","dark","rim","shore","near","mist"].map(c=>[c,j(m[c])]));return{at:o,own:0,rake:0,tips:0,turf:0,wall:[1,1,1],foot:e===void 0?lo(r.low,r.glow,.3):j(e),deep:t===void 0?lo(r.high,r.zen,.4):j(t),shade:a||m.mul,...m,...r}},E=[f(0,{w:0,zen:2054802,high:3110827,mid:6003386,low:11843772,glow:16769710,warm:0,lit:16638916,dark:7300736,rim:16771532,back:0,shore:5921408,near:5139838,mist:15260875,mul:[1,1,1],sat:1,lift:[0,0,0],stars:0,moon:0,fog:0,disc:0,clear:0,path:0}),f(.118,{w:1,zen:4161182,deep:9417653,high:14208942,mid:16238485,low:16760958,foot:16764794,glow:16768919,warm:.95,lit:16765600,dark:9074324,rim:16773312,back:.6,shore:7759244,near:6315894,mist:16370581,mul:[1.42,.93,.43],shade:[.6,.64,.58],wall:[1.18,1.04,1.06],sat:1.04,lift:[.004,.004,.004],stars:0,moon:0,fog:.06,disc:1,clear:.3,path:1,rake:.72,tips:.8}),f(.185,{w:1,zen:3032446,high:7039646,mid:14256784,low:16752492,glow:16754785,warm:1,lit:16355200,dark:6244220,rim:16761477,back:.92,shore:4864618,near:5723006,mist:15178376,mul:[.42,.33,.37],sat:.92,lift:[.004,.003,.007],stars:0,moon:0,fog:.07,disc:1,clear:.9,path:1}),f(.24,{w:1,zen:2241642,high:4803722,mid:10511760,low:15633526,glow:16751208,warm:.84,lit:13593736,dark:4536940,rim:16226950,back:.85,shore:3616860,near:4276080,mist:11565198,turf:.6,mul:[.165,.205,.3],sat:.82,lift:[.003,.003,.008],stars:.04,moon:0,fog:.06,disc:1,clear:.7,path:.5}),f(.272,{w:1,zen:1846626,deep:3557258,high:7035800,mid:12151950,low:15959663,foot:16752742,glow:16751718,warm:.8,lit:11821439,dark:3880809,rim:15765630,back:.7,shore:3156824,near:3816556,mist:11038864,mul:[.168,.206,.318],shade:[.12,.158,.27],wall:[1.42,1.08,1.16],sat:.8,lift:[.003,.003,.008],stars:.22,moon:0,fog:.06,disc:.5,clear:.45,path:.25,rake:.35,tips:.1,turf:1}),f(.31,{w:1,zen:1320016,high:2242666,mid:4675722,low:10451606,glow:13994630,warm:.46,lit:6970510,dark:2895968,rim:10189730,back:.5,shore:2303822,near:2503254,mist:6251144,turf:.6,mul:[.078,.136,.226],sat:.74,lift:[.002,.003,.008],stars:.45,moon:0,fog:.05,disc:0,clear:.2,path:0}),f(.4,{w:1,zen:858684,high:1255244,mid:2047072,low:4019314,glow:6120584,warm:.1,lit:4610690,dark:1780044,rim:7176612,back:.2,shore:1318202,near:1583688,mist:3821424,mul:[.052,.104,.188],sat:.62,lift:[.002,.004,.009],stars:1,moon:.9,fog:.04,disc:0,clear:.45,path:.55}),f(.5,{w:1,zen:661555,deep:927046,high:1390168,mid:2050667,low:3499391,foot:5144462,glow:10730692,warm:.06,lit:8363184,dark:2045280,rim:14871524,back:.15,shore:1320515,near:1718870,mist:4878727,mul:[.096,.212,.312],shade:[.062,.142,.238],sat:.72,lift:[.002,.005,.011],stars:.9,moon:1,fog:.05,disc:0,clear:.4,path:1,rake:.5,tips:.16}),f(.53,{w:1,zen:925250,high:1519958,mid:2642031,low:5010056,glow:11123908,warm:.1,lit:9676986,dark:2373726,rim:14082010,back:.1,shore:1450815,near:1848144,mist:5600396,mul:[.07,.132,.218],sat:.64,lift:[.002,.004,.009],stars:.8,moon:1,fog:.05,disc:0,clear:.3,path:1,rake:.5,tips:.16}),f(.635,{w:1,zen:1057098,high:1915494,mid:3826307,low:8032420,glow:11973822,warm:.15,lit:8360880,dark:2767718,rim:12174546,back:.1,shore:2108496,near:2243676,mist:7506082,mul:[.088,.142,.222],sat:.64,lift:[.002,.004,.009],stars:.75,moon:.8,fog:.16,disc:0,clear:.1,path:.5}),f(.7,{w:1,zen:2506616,high:5337758,mid:10200504,low:14924212,glow:16236710,warm:.5,lit:13083576,dark:5660560,rim:15647679,back:.4,shore:5857674,near:5008774,mist:13221067,mul:[.27,.285,.37],sat:.76,lift:[.004,.005,.009],stars:.1,moon:.35,fog:.62,disc:0,clear:.2,path:.1}),f(.757,{w:1,zen:4157350,deep:7444159,high:11121615,mid:14924998,low:16501176,foot:16769974,glow:16767142,warm:.88,lit:16234416,dark:8026014,rim:16770760,back:.62,shore:8290208,near:6844558,mist:15979468,mul:[.82,.72,.62],shade:[.48,.55,.62],wall:[2.05,1.52,1.72],sat:.88,lift:[.006,.006,.01],stars:0,moon:.06,fog:.72,disc:1,clear:.75,path:.9,rake:.55,tips:.34}),f(.81,{w:1,zen:4554672,high:9615560,mid:15389624,low:16768162,glow:16770476,warm:.88,lit:16768696,dark:9669547,rim:16773842,back:.45,shore:9146283,near:6780556,mist:16507586,mul:[.9,.76,.64],wall:[1.52,1.28,1.24],sat:.96,lift:[.004,.004,.004],stars:0,moon:0,fog:.5,disc:1,clear:.7,path:1}),f(.845,{w:1,zen:2253728,deep:6003652,high:8369100,mid:13227465,low:15980202,glow:16772024,warm:.74,lit:13877195,dark:4345228,rim:16775394,back:.6,shore:3359098,near:4875641,mist:15130063,mul:[.92,.82,.68],shade:[.5,.6,.68],wall:[1.4,1.15,.92],sat:.99,lift:[.001,.001,.003],stars:0,moon:0,fog:.07,disc:1,clear:.6,path:.95}),f(.88,{w:1,zen:3505328,high:7318986,mid:11719380,low:15787724,glow:16773320,warm:.42,lit:16773852,dark:9674938,rim:16776174,back:.12,shore:8359854,near:5205115,mist:15920344,mul:[1.03,.99,.89],sat:1,lift:[0,0,0],stars:0,moon:0,fog:.1,disc:1,clear:.3,path:.6}),f(.94,{w:.8,zen:2320546,high:4624315,mid:8961485,low:14212306,glow:16773328,warm:.1,lit:16773340,dark:9147054,rim:16775920,back:0,shore:7240862,near:4877180,mist:15657692,mul:[1.01,1,.97],sat:1,lift:[0,0,0],stars:0,moon:0,fog:.02,disc:0,clear:0,path:.1})],uo=f(0,{zen:2054802,high:3110827,mid:6265530,low:11117748,glow:16769710,lit:15973781,dark:7038082,rim:16440504,shore:4145010,near:2051176,mist:15260875,w:1,own:1,warm:.1,back:0,mul:[1,1,1],sat:1,lift:[0,0,0],stars:0,moon:0,fog:0,disc:0,clear:0,path:0}),h=o=>o-Math.floor(o),xo=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o));function oe(o,e={},t=0){o=h(o);let a=E.length-1;for(;E[a].at>o;)a--;let m=E[a],r=E[(a+1)%E.length],c=a+1===E.length?1:r.at,u=(o-m.at)/(c-m.at),x=.5*u+.5*xo(u);for(let l in m){if(l==="at")continue;let k=m[l],M=r[l];if(typeof k=="number")e[l]=k+(M-k)*x;else{let z=e[l]||=[0,0,0];for(let d=0;d<3;d++)z[d]=k[d]+(M[d]-k[d])*x}}if(t>0){let l=a===0?1-x:a+1===E.length?x:0,k=t*l,M=E[0];if(e.w+=t*((1-m.w)*(1-x)*(a?1:0)+(1-r.w)*x*(a+1<E.length?1:0)),k>0){for(let z in M)if(z!=="at")if(typeof M[z]=="number")e[z]+=(uo[z]-M[z])*k;else for(let d=0;d<3;d++)e[z][d]+=(uo[z][d]-M[z][d])*k}}return e}function w(o,e){if(e<=o[0][0])return o[0][1];for(let t=1;t<o.length;t++)if(e<=o[t][0]){let[a,m]=o[t-1],[r,c]=o[t];return m+(c-m)*(e-a)/(r-a)}return o.at(-1)[1]}var Lo=[[0,40],[.05,21],[.09,14.2],[.14,7.4],[.185,1.9],[.205,-.4],[.25,-4.5],[.5,-14],[.715,-4.5],[.738,-.4],[.757,2.2],[.82,7.4],[.88,15],[.95,27],[1,40]],Ro=[[.35,-4],[.385,-.6],[.43,4.6],[.5,10.6],[.58,14.6],[.66,15.8],[.76,15]],ee=o=>w(Lo,h(o)),te=o=>w(Ro,h(o)),ae=(o,[e,t])=>(o=h(o),w([[0,e-9],[.205,e],[.25,e+2],[.715,t-2],[.738,t],[.82,t+1.6],[.9,t+6],[1,t+15]],o)),se=(o,[e,t])=>{o=h(o);let a=e*.45+t*.55;return w([[.35,a-7],[.385,a-5],[.58,a+4],[.76,a+13]],o)},re=["painting","sunset","moon","sunrise"],ko=[[0,1],[.045,0],[.095,0],[.125,.75],[.17,.55],[.2,0],[.43,0],[.5,.55],[.6,.45],[.655,0],[.738,0],[.757,.35],[.815,.7],[.88,.7],[.903,0],[.932,0],[.952,.8],[1,1]],Eo=[[0,0],[.055,0],[.114,.86],[.158,.86],[.215,0],[.715,0],[.757,.86],[.88,.86],[.93,0],[1,0]],ie=o=>w(Eo,h(o)),Ao=[[0,0],[.205,0],[.25,1],[.705,1],[.74,0],[1,0]],me=o=>w(Ao,h(o)),So=[[0,0],[.045,0],[.1,1],[.185,1],[.235,0],[1,0]],ce=o=>w(So,h(o)),Mo=[[0,0],[.775,0],[.825,1],[.875,1],[.935,0],[1,0]],ne=o=>w(Mo,h(o)),le=o=>w(ko,h(o)),To=[[.05,.09],[.24,.4],[.665,.735],[.905,.93]];function ue(o){o=h(o);for(let e=0;e<4;e++){let[t,a]=To[e];if(o<t)return{from:e%4,to:e%4,k:0};if(o<a)return{from:e,to:(e+1)%4,k:xo((o-t)/(a-t))}}return{from:0,to:0,k:0}}var oo=[{name:"sunrise",at:.757},{name:"morning",at:.845},{name:"afternoon",at:0},{name:"golden hour",at:.118},{name:"dusk",at:.272},{name:"night",at:.5}],xe=(o,e)=>h(e-o+.44)-.44,fe=o=>1.35+.35*Math.abs(o);function pe({from:o,d:e,v:t=0,T:a},m){let r=Math.min(1,m/a),c=1-r;return r===1?o+e:o+t*a*r*c*c*c+e*r*r*r*(r*(6*r-15)+10)}var N=oo.map(o=>h(o.at-oo[0].at)).concat(1),Ho=o=>{let t=m=>{let r=(m+6)%6;return(o[r+1]-o[r])/(N[r+1]-N[r])},a=m=>2/(1/t(m-1)+1/t(m));return m=>{let r=0;for(;r<5&&m>=N[r+1];)r++;let c=N[r+1]-N[r],u=(m-N[r])/c,x=u*u,l=x*u;return(2*l-3*x+1)*o[r]+(l-2*x+u)*c*a(r)+(3*x-2*l)*o[r+1]+(l-x)*c*a(r+1)}},No=Ho([0,1,2,3,4,5,6]),he=o=>{let e=No(h(o-oo[0].at));return e>5.5?e-6:e};var H=[[4.579,1.861,-5.275,1.6,1.05],[5.319,1.861,-5.274,1.6,1.05],[1.216,.681,-.622,.95,.75],[1.526,2.625,-5.606,1.5,1.2],[2.086,3.725,-.666,1.45,.95],[5.848,2.265,-1.426,1.46,1.25],[-.52,3.315,.149,1.15,.9],[.55,1.896,.194,1.05,.7],[-4.314,1.608,-.7,1.05,.7],[-3.401,2.17,-7.187,1.15,.7],[-.821,1.969,-7.215,1.15,.7],[-.62,1.34,-4.83,1.1,.75],[-2.56,1.216,-7.112,1.1,.75],[-3.86,3.3,-4.7,1.6,1.1]],R={top:3.225,hem:2.98,foot:-2.18,sides:[-1.55,-.058]},v={ridge:-3.519,up:[.86205,.5068],sheet:5.5174,foot:5.4222},eo={mid:[(R.foot-.205)/2,(R.sides[0]+R.sides[1])/2],half:[(-.205-R.foot)/2,(R.sides[1]-R.sides[0])/2]},Fo=[-.983,.184,.02],q=y.find(o=>o[0]==="west"),g={x:[-4.622,-3.61],z:[-2.93,-.71],lamp:8,up:1.35},Do=[-.36,.19,.91],Oo=[-.24,.055,-.97],Po=[-.34,.36,-.87],Wo=[-.3,.46,-.83],Io=[[0,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}],[.118,{base:[.93,.725,.505],win:[1.1,.84,.5],gold:[1.3,.9,.4],lamp:.3}],[.185,{base:[.64,.5,.455],win:[.78,.5,.48],gold:[.6,.28,.12],lamp:.6}],[.225,{base:[.36,.3,.345],win:[.6,.43,.58],gold:[0,0,0],lamp:.85}],[.272,{base:[.202,.2,.294],win:[.42,.32,.56],gold:[0,0,0],lamp:1}],[.36,{base:[.134,.172,.318],win:[.22,.27,.49],gold:[0,0,0],lamp:1}],[.5,{base:[.12,.166,.322],win:[.195,.275,.49],gold:[.16,.26,.42],lamp:1}],[.64,{base:[.152,.188,.332],win:[.24,.31,.5],gold:[.12,.19,.3],lamp:1}],[.7,{base:[.56,.48,.51],win:[.62,.6,.78],gold:[0,0,0],lamp:.6}],[.757,{base:[.875,.765,.775],win:[1,.8,.79],gold:[.76,.51,.43],lamp:.16}],[.845,{base:[.95,.95,.95],win:[1,1,.98],gold:[.86,.74,.5],lamp:0}],[.92,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}],[1,{base:[1,1,1],win:[1,1,1],gold:[0,0,0],lamp:0}]],Yo=o=>{let e=Math.hypot(...o);return o.map(t=>t/e)};function we(o){let e=h(o),t=(c,u)=>w(Io.map(([x,l])=>[x,u===void 0?l[c]:l[c][u]]),e),a=c=>[0,1,2].map(u=>t(c,u)),m=Math.min(1,Math.max(0,(e-.757)/.088)),r=e<.3?Do:e<.7?Wo:Oo.map((c,u)=>c+(Po[u]-c)*m);return{base:a("base"),win:a("win"),gold:a("gold"),lamp:t("lamp"),ray:Yo(r)}}var i=o=>{let e=String(+o.toFixed(4));return e.includes(".")?e:e+"."},C=o=>`vec4(${o.map(i).join(",")})`,b=o=>`vec2(${o.map(i).join(",")})`,I=o=>`vec3(${o.map(i).join(",")})`,L=(o,e)=>`${o}[${e.length}](${e.join(",")})`,fo=([o,e,t,a,m])=>{let r=(e+t)/2,c=(t-e)/2,u=(a+m)/2,x=(m-a)/2,l=.07;return o==="back"||o==="front"?[[r,u,o==="back"?n.back-l:n.front+l],[c,x,l]]:[[o==="east"?n.east+l:n.west-l,u,r],[l,x,c]]},po=o=>{let e=y.filter(t=>t[0]===o).map(([,t,a,m,r])=>[t,m,a,r]);for(;e.length<5;)e.push([90,0,91,1]);return e.map(C)},Y=[[4.14,-5.68,5.76,-4.7,.94],[4.98,-2.12,6.52,-1.22,.86],[-2.4,-6.3,-1.12,-5.54,.91],[-2.62,-.56,-1.24,.386,.747]],K=[[-2.14,2.8,-.22,3.225,-.8,.62],[-1.498,2.972,-.302,3.45,-2.03,.3],[-1.49,2.98,-.31,3.12,-2.03,.6]],U=-.02,ho=[[-1.135,3.14,-2.03],[.365,.045,.29]],B={loft:-.1,room:.995,dais:[3.005,-3.095]},Ko=y.filter(o=>o[0]==="back").indexOf(T),vo=`
uniform vec3 uRoomBase,uRoomWin,uRoomGold,uRoomRay; uniform float uRoomLamp,uRoomFire;
const vec4 LAMP_AT[${H.length}]=${L("vec4",H.map(o=>C([o[0],o[1],o[2],o[3]*o[3]])))}; const float LAMP_UP[${H.length}]=${L("float",H.map(o=>i(o[4])))};
const vec3 WIN_AT[${y.length}]=${L("vec3",y.map(o=>I(fo(o)[0])))}; const vec3 WIN_HALF[${y.length}]=${L("vec3",y.map(o=>I(fo(o)[1])))};
const vec4 SUN_FRONT[5]=${L("vec4",po("front"))}; const vec4 SUN_BACK[5]=${L("vec4",po("back"))};
const vec4 TOP_AT[${Y.length}]=${L("vec4",Y.map(o=>C(o.slice(0,4))))}; const float TOP_Y[${Y.length}]=${L("float",Y.map(o=>i(o[4])))};
const vec4 STAND_AT[${K.length}]=${L("vec4",K.map(o=>C(o.slice(0,4))))}; const vec2 STAND_Z[${K.length}]=${L("vec2",K.map(o=>`vec2(${i(o[4])},${i(o[5])})`))};

float hourPast(vec3 a,vec3 b){ float s=(a.y-2.72)*(b.y-2.72); if(s>=0.) return 1.; float x=mix(a.x,b.x,(2.72-a.y)/(b.y-a.y)); return smoothstep(${i(U-.36)},${i(U)},x); }


uniform vec4 uCat;
bool hourCat(float a,vec3 q){ return a>.54&&a<.90&&distance(q,uCat.xyz)<uCat.w; }
vec3 hourCatWay(vec3 q,float a){ vec3 s=uRoomRay, r=q-uCat.xyz-vec3(0.,-.04,0.); r=normalize(r-s*dot(r,s)+vec3(1e-4,0.,0.)); float f=clamp((a-.72)/.16,-1.,1.); return r*sqrt(1.-f*f)+s*f; }
float hourSunIn(vec3 q,vec3 n){

  float up_=q.y-(q.y>2.72&&q.x<${i(B.loft)}?2.80:q.y>.50&&(q.x<${i(B.room)}||q.x>${i(B.dais[0])}&&q.z>${i(B.dais[1])})?.52:.10);

  { vec2 v=(q.xz-${b(eo.mid)})/${b(eo.half)}; if(max(abs(v.x),abs(v.y))<1.08&&q.y>${i(R.hem-.04)}&&q.y<${i(R.top+.2)}){ vec2 w=sign(v)*pow(abs(v),vec2(7.))/${b(eo.half)}; vec3 out_=normalize(vec3(w.x,0.,w.y)+vec3(0.,1e-4,0.));
    n=normalize(mix(n,normalize(mix(out_,vec3(0.,1.,0.),smoothstep(${i(R.top-.17)},${i(R.top-.02)},q.y))),.86)); } }
  { vec3 d=abs(q-${I(ho[0])})-${I(ho[1])}; if(max(d.x,max(d.y,d.z))<0.&&n.y>.70) n=normalize(mix(n,vec3(0.,1.,0.),.90)); }
  vec3 s=uRoomRay; float t=((s.z>0.?${i(n.front)}:${i(n.back)})-q.z)/s.z; if(t<-.16) return 0.; t=max(t,0.); vec3 h=q+s*t; float soft=.020+.015*t, fine=.010+.0085*t, bar_=.78*(1.-.7*smoothstep(3.,8.,t)), on=0.;
  for(int i=0;i<5;i++){ vec4 w=s.z>0.?SUN_FRONT[i]:SUN_BACK[i]; vec2 lo=smoothstep(w.xy-soft,w.xy+soft,h.xy), hi=1.-smoothstep(w.zw-soft,w.zw+soft,h.xy); float in_=lo.x*lo.y*hi.x*hi.y;
    if(in_>.003){ float c=abs(h.x-.5*(w.x+w.z)), u=w.z-w.x>1.5?min(c,abs(c-.25*(w.z-w.x))):c, v=abs(h.y-.5*(w.y+w.w)-.028); on+=in_*(1.-(s.z<0.&&i==${Ko}?0.:bar_)*max(1.-smoothstep(.010,.016+fine,u),1.-smoothstep(.010,.016+fine,v))); } }
  if(on<.003) return 0.; on*=hourPast(q,h);
  for(int i=0;i<${Y.length};i++){ float up=(TOP_Y[i]-q.y)/s.y, e=.02+.03*up; if(up>.02){ vec2 p=q.xz+s.xz*up; vec4 w=TOP_AT[i]; vec2 a=smoothstep(w.xy-e,w.xy+e,p)*(1.-smoothstep(w.zw-e,w.zw+e,p)); on*=1.-.80*a.x*a.y; } }
  for(int i=0;i<${K.length};i++){ float to=(STAND_Z[i].x-q.z)/s.z, e=.015+.035*to; if(to>.0&&to<t){ vec2 p=q.xy+s.xy*to; vec4 w=STAND_AT[i]; vec2 a=smoothstep(w.xy-e,w.xy+e,p)*(1.-smoothstep(w.zw-e,w.zw+e,p)); on*=1.-STAND_Z[i].y*a.x*a.y; } }
  on*=mix(smoothstep(.01,.10,up_),1.,smoothstep(.4,.8,n.y));
  return on*mix(.35,1.,smoothstep(.0,.6,t))*(t<.12?1.:mix(smoothstep(-.10,.55,dot(n,s)),smoothstep(.02,.24,dot(n,s)),smoothstep(.96,.995,abs(n.y)))); }

float hourWash(float v,vec3 q){ if(v<.02) return v; float a=v+((hourNoise(q*1.3)-.5)*.10+(hourNoise(q*4.7+3.)-.5)*.045)*smoothstep(.10,.40,v)*(1.-.5*smoothstep(.70,.95,v));
  float laid=.26*smoothstep(.02,.30,a)+.30*smoothstep(.36,.48,a)+.32*smoothstep(.62,.76,a); return mix(v,laid,.62*smoothstep(.02,.20,v)); }

float hourUnder(vec3 q,vec3 l,vec4 w,float y){ vec2 p=mix(q.xz,l.xz,(y-q.y)/(l.y-q.y)), a=smoothstep(w.xy-.05,w.xy+.05,p)*(1.-smoothstep(w.zw-.05,w.zw+.05,p)); return a.x*a.y; }


float hourMoon(vec3 q,vec3 n){
  const vec3 s=${I(Fo)}; float t=(${i(n.west)}-q.x)/s.x; vec3 h=q+s*t; float e=.03+.018*t;
  vec2 lo=smoothstep(${b([q[1],q[3]])}-e,${b([q[1],q[3]])}+e,h.zy), hi=1.-smoothstep(${b([q[2],q[4]])}-e,${b([q[2],q[4]])}+e,h.zy);
  return lo.x*lo.y*hi.x*hi.y*max(smoothstep(-.02,.17,dot(n,s)),smoothstep(3.08,3.17,q.y))*(1.-.30*(1.-smoothstep(.012,.02+e,abs(h.z+${i(-(q[1]+q[2])/2)})))); }
vec3 hourStairs(vec3 q,vec3 n){
  vec3 d=LAMP_AT[${g.lamp}].xyz-q; float r=length(d), t=max(q.y-2.72,0.)/max(q.y-LAMP_AT[${g.lamp}].y,.01), e=.05+.22*t; vec2 p=q.xz+d.xz*t;
  vec2 in_=smoothstep(${b([g.x[0]-.3,g.z[0]])}-vec2(0.,e),${b([g.x[0]-.2,g.z[0]])}+vec2(0.,e),p)*(1.-smoothstep(${b([g.x[1],g.z[1]+.14])}-e,${b([g.x[1],g.z[1]+.14])}+e,p));
  float warm=hourWash(clamp(${i(g.up)}*in_.x*in_.y*(.25+.75*clamp((dot(n,d)+.45*r)/(1.2*r),0.,1.))*exp(-max(r-1.,0.)*.80),0.,1.),q);
  vec3 w=WIN_AT[${y.findIndex(o=>o[0]==="west")}]-q; float far=length(w), sky=exp(-far*.42)*(.45+.55*clamp(dot(n,w)/far+.3,0.,1.));
  float end=smoothstep(-2.2,-3.0,q.x), roof=smoothstep(-.25,-.55,n.y);
  return (warm*(1.-.80*roof)*vec3(.96,.74,.46)*smoothstep(1.90,2.80,q.y)+sky*smoothstep(2.50,2.80,q.y)*vec3(.150,.135,.190)*(1.-roof))*mix(smoothstep(-1.2,-2.4,q.x),1.,end); }

float hourRoof(vec3 q,vec3 n){ float up=${i(v.up[0])}*q.y+${i(v.up[1])}*abs(q.z+${i(-v.ridge)}); return mix(1.,.56,1.-smoothstep(${i(v.foot+.055)},${i(v.sheet-.012)},up))*mix(1.18,.66,smoothstep(4.15,5.35,q.y+.10*sin(q.x*1.3))); }
vec3 hourRoomLight(vec3 c,vec3 q,vec3 n){
  float near_=0., low=1.-smoothstep(.03,.34,hourLuma(c)); for(int i=0;i<${y.length};i++){ vec3 d=max(abs(q-WIN_AT[i])-WIN_HALF[i],0.); near_=max(near_,1./(1.+dot(d,d)*7.)); }
  float kit_=smoothstep(2.9,3.4,q.x)*smoothstep(-4.0,-4.6,q.z)*(q.y<2.76?1.:0.)*smoothstep(.55,.95,uRoomLamp);
  vec3 by=mix(uRoomBase,uRoomWin,near_*near_*(1.-.65*kit_));
  by+=uRoomBase*low*.55*(1.-hourLuma(uRoomBase));

  if(uRoomLamp>.004){ float pool=0., fire=0., wide=0., paper=0., open_=0.; for(int i=0;i<${H.length};i++){ vec3 d=LAMP_AT[i].xyz-q; float r2=dot(d,d), r=sqrt(r2), f_=LAMP_AT[i].w/(LAMP_AT[i].w+r2*.95), k=LAMP_UP[i]*(1.95*exp(-r2/(LAMP_AT[i].w*1.20))+.42*f_*f_); paper+=exp(-r2*70.); wide+=LAMP_UP[i]/(1.+dot(d*d,vec3(.22,.70,.22)));
    if(i<2) k*=mix(1.,exp(-max(r-1.05,0.)*1.55),smoothstep(2.9,3.4,q.x)*smoothstep(-4.0,-4.6,q.z)*smoothstep(.55,.95,uRoomLamp));
    if(i<2&&q.y<.24) k*=1.-.62*hourUnder(q,LAMP_AT[i].xyz,TOP_AT[0],TOP_Y[0]); else if(i==5&&q.y<.70&&n.y>.5) k*=1.-.62*hourUnder(q,LAMP_AT[i].xyz,TOP_AT[1],TOP_Y[1]); float full_=0.; if(k>.012){ float own_=smoothstep(.10,.32,r), past=hourPast(q,LAMP_AT[i].xyz); full_=k*past; k*=mix(1.,.34+.80*clamp((dot(n,d)+.35)/(r+.35),0.,1.),own_)*(1.-.55*own_*smoothstep(.05,.95,-d.y/max(r,.001)))*past; } if(i==${H.length-1}) fire=k; else { pool+=k; open_+=full_; } }

    open_=max(1.-exp(-open_*1.05),.001); pool=(1.-exp(-pool*1.05))*hourWash(open_,q)/open_; fire=hourWash(fire,q+7.); by*=mix(1.,.66,kit_*(1.-pool))*(1.-.34*kit_*smoothstep(1.95,2.65,q.y));
    by+=uRoomLamp*((1.-pool)*(1.-exp(-wide*.45))*vec3(.115,.066,.028)+pool*vec3(1.20,.815,.390)+fire*mix(1.,uRoomFire,.35)*vec3(1.00,.43,.13)+min(paper,1.)*vec3(.34,.36,.26)); }
  if(uRoomLamp>.004&&q.y>(q.x<-3.62?1.9:2.76)&&q.x<-1.2&&q.z>-4.2) by+=uRoomLamp*hourStairs(q,n)*smoothstep(-4.2,-3.4,q.z);


  if(uRoomLamp>.004&&q.y>2.76&&q.x<${i(U+.3)}){ float eave=smoothstep(${i(v.foot-1.1)},${i(v.foot-.25)},${i(v.up[0])}*q.y+${i(v.up[1])}*abs(q.z+${i(-v.ridge)}))*(1.-smoothstep(.0,.25,n.y)), into=smoothstep(${i(U+.3)},${i(U-.4)},q.x);
    float close=0.; for(int i=0;i<${H.length};i++){ vec3 d=LAMP_AT[i].xyz-q; close=max(close,exp(-dot(d,d)/(.55*LAMP_AT[i].w))*hourPast(q,LAMP_AT[i].xyz)); }
    by*=mix(1.,.42-.20*eave,uRoomLamp*into*(1.-close)); }
  if(uRoomGold.x+uRoomGold.z>.004) by+=uRoomGold*hourSunIn(q,n)*mix(2.5,.58,smoothstep(.05,.55,hourLuma(c)));
  if(uRoomGold.z>uRoomGold.x&&q.y>2.76&&q.x<-.16&&q.x>-2.9&&q.z<-.6&&q.z>-1.8) by+=uRoomGold*vec3(2.7,3.1,4.0)*hourMoon(q,n);
  if(uRoomLamp>.004&&${i(v.up[0])}*q.y+${i(v.up[1])}*abs(q.z+${i(-v.ridge)})>${i(v.foot-.2)}&&n.y<-.3) by*=mix(1.,hourRoof(q,n),uRoomLamp);
  vec3 r=c*by;

  if(uRoomLamp>.004&&q.y>2.76&&q.x<-2.6&&q.z<-5.5){ float l=dot(r,vec3(.2126,.7152,.0722)), warm=clamp((r.r-r.b)/max(r.r,.004),0.,1.), at=smoothstep(-2.6,-3.3,q.x)*smoothstep(-5.5,-6.1,q.z);
    r=mix(r,mix(vec3(l),r,.62)*vec3(.985,1.,.84),uRoomLamp*at*smoothstep(.18,.48,warm)); }
  return r; }
`;var yo="data:image/webp;base64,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";var A=y[0],ao=`
vec3 hourLin(vec3 c){ c=max(c,0.); return mix(pow((c+.055)/1.055,vec3(2.4)),c/12.92,vec3(lessThanEqual(c,vec3(.04045)))); }
vec3 hourPic(vec3 c){ c=max(c,0.); return mix(pow(c,vec3(1./2.4))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308)))); }
float hourLuma(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
`,Ne=`
vec3 hourRound(sampler2D t,vec2 uv){ vec2 n=vec2(textureSize(t,1)),q=uv*n-.5,f=fract(q),i=q-f,f2=f*f,f3=f2*f;
  vec2 a=(1.-f)*(1.-f)*(1.-f)/6.,b=(4.-6.*f2+3.*f3)/6.,d=f3/6.,c=1.-a-b-d,lo=a+b,hi=c+d; vec4 at=vec4(i-.5+b/lo,i+1.5+d/hi)/vec4(n,n);
  return (textureLod(t,at.xy,1.).rgb*lo.x+textureLod(t,at.zy,1.).rgb*hi.x)*lo.y+(textureLod(t,at.xw,1.).rgb*lo.x+textureLod(t,at.zw,1.).rgb*hi.x)*hi.y; }
`,zo=`
uniform vec3 uLandMul, uLandShade, uLandLift; uniform float uLandSat;
vec3 hourLand(vec3 c){ float l=hourLuma(c), most=max(c.r,max(c.g,c.b)), grey=1.-smoothstep(.22,.50,(most-min(c.r,min(c.g,c.b)))/max(most,.001)), late=1.-smoothstep(.14,.45,hourLuma(uLandMul));

  return (mix(vec3(l),c,uLandSat)*mix(uLandShade,uLandMul,smoothstep(.015,.23,l))+uLandLift*(.35+l))*(1.+late*grey*exp(-l*4.)*vec3(.80,1.05,1.35)); }
`,so=`
float hourHash(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float hourNoise(vec3 p){ vec3 i=floor(p),u=fract(p); u=u*u*(3.-2.*u);
  return mix(mix(mix(hourHash(i),hourHash(i+vec3(1.,0.,0.)),u.x),mix(hourHash(i+vec3(0.,1.,0.)),hourHash(i+vec3(1.,1.,0.)),u.x),u.y),
             mix(mix(hourHash(i+vec3(0.,0.,1.)),hourHash(i+vec3(1.,0.,1.)),u.x),mix(hourHash(i+vec3(0.,1.,1.)),hourHash(i+1.),u.x),u.y),u.z); }



float hourTurn(vec3 v){ return atan(dot(v.xz,vec2(.789,.615)),dot(v.xz,vec2(-.615,.789)))*.15915494; }
float hourRing(float turns,float n,float drift,vec3 q){ vec3 p=vec3(turns*n+drift,q.yz),i=floor(p),u=fract(p); u=u*u*(3.-2.*u); vec2 a=vec2(i.x,i.x+1.); a+=q.x-n*floor(a/n+.5);
  return mix(mix(mix(hourHash(vec3(a.x,i.yz)),hourHash(vec3(a.y,i.yz)),u.x),mix(hourHash(vec3(a.x,i.y+1.,i.z)),hourHash(vec3(a.y,i.y+1.,i.z)),u.x),u.y),
             mix(mix(hourHash(vec3(a.x,i.y,i.z+1.)),hourHash(vec3(a.y,i.y,i.z+1.)),u.x),mix(hourHash(vec3(a.x,i.yz+1.)),hourHash(vec3(a.y,i.yz+1.)),u.x),u.y),u.z); }
`,Uo=`uniform vec3 uDeep,uFoot;

vec3 hourAirAt(float e,vec3 d,vec3 sun,out float toward){
  vec3 c=mix(uFoot,uLow,min(e/2.5,1.)); c=mix(c,uMid,clamp((e-2.5)/4.,0.,1.)); c=mix(c,uHigh,clamp((e-6.5)/6.5,0.,1.)); c=mix(c,uDeep,clamp((e-13.)/10.,0.,1.)); c=mix(c,uZen,smoothstep(23.,50.,e));
  float side=dot(normalize(d.xz+1e-5),normalize(sun.xz)); toward=smoothstep(-.35,1.,side);
  c*=mix(vec3(1.),vec3(.86,.90,1.02),uHour.y*(1.-toward));
  vec3 s=normalize(vec3(sun.x,max(sun.y,-.02),sun.z)); float r2=dot(d-s,d-s), low=exp(-e/5.)*smoothstep(.70,1.,side);
  return mix(c,uGlow,uHour.y*clamp(.62*exp(-r2/.0247)+.30*exp(-r2/.147)+.30*low,0.,.94));
}
vec3 hourAir(vec3 d,vec3 sun,out float toward){ return hourAirAt(asin(clamp(d.y,0.,1.))*57.29578,d,sun,toward); }
`,_o=`
uniform vec3 uZen,uHigh,uMid,uLow,uGlow,uLit,uDark,uRim,uShore,uHourSun,uHourMoon;
uniform vec4 uHour;
uniform vec4 uLamps;
uniform vec4 uStar;
uniform mat3 uWheel;
uniform sampler2D uForm;
uniform float uDrift;
`+ao+so+`

float hourStars(vec3 d,float n,float share,float px){
  vec3 q=d*n,id=floor(q); float h=hourHash(id+7.3); if(h>share)return 0.;
  vec3 at=id+.5+.32*(vec3(hourHash(id+1.7),hourHash(id+4.1),hourHash(id+9.2))*2.-1.);
  float off=length(cross(d,normalize(at))), size=max(.00072,.62*px), k=h/share;
  float twinkle=.80+.20*sin(uLamps.w*(1.1+2.3*k)+40.*k);
  return exp(-off*off/(size*size))*mix(.25,1.,k*k*k)*twinkle*min(1.,.00072/size+.35);
}

vec2 hourOff(vec3 d,vec3 s){ vec3 f=-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]); float a=dot(d,f),b=dot(s,f); if(a<.05||b<.05)return vec2(9.);
  vec3 q=mat3(viewMatrix)*(d/a-s/b); return q.xy; }
`+Uo+`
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

  float dSun=length(d-sun), dMoon=length(d-moon); vec3 cloud=vec3(0.);
  if(k>0.){
  was=clamp(blue+(was-blue)/max(k,.35),0.,1.);

  float lum=dot(was,vec3(.299,.587,.114)), light=smoothstep(.46,.70,lum), wash=clamp((lum-.775)*5.5-(was.r-was.b-.21)*1.2,-1.,1.)*light;
  float low=1.-smoothstep(.035,.125,d.y);

  vec2 flat_=normalize(d.xz+1e-5)-normalize(sun.xz); float near_=exp(-dot(flat_,flat_)/.050);
  float melt=uHour.w*low*near_; if(melt>0.) melt*=(1.-.75*smoothstep(.46,.62,hourRing(hourTurn(d),57.,0.,vec3(0.,d.y*95.,3.))*.72+.28*hourRing(hourTurn(d),195.,0.,vec3(0.,d.y*210.,8.)))); k*=1.-.80*melt;
  float back=uHour.z*mix(.55,1.,toward), side=clamp(dot(form.xy*2.-1.,hourWay(d)),-1.,1.), turn=side*.95+wash*.55;

  cloud=mix(mix(uDark,uLit,mix(.54,.44,back)),uLit,smoothstep(-.52,-.20,turn)); cloud=mix(cloud,mix(uLit,uRim,.85),smoothstep(.06,.34,turn)); cloud*=1.+.10*wash;
  cloud=mix(uDark*(1.+1.1*clamp(lum-.43,-.16,.12)),cloud,light);
  cloud=mix(cloud,uRim,light*max(side,0.)*(.45*exp(-dSun*dSun/.16)*uHour.y+.30*exp(-dMoon*dMoon/.12)*uLamps.y));

  float ember=uHour.y*(1.-smoothstep(-.02,.05,sun.y))*exp(-pow(max(d.y,0.)/.085,2.))*toward*toward; cloud=mix(cloud,mix(uRim,uGlow,.45),.66*ember*smoothstep(.45,.70,light));
  float edge=smoothstep(.12,.5,form.z)*max(side,0.)*mix(.25,1.,light);
  float close=uHour.y*exp(-dSun*dSun/.10)+uLamps.y*.95*exp(-dMoon*dMoon/.060);
  cloud=mix(cloud,uRim,edge*clamp(.55+close,0.,.95));
  cloud=mix(cloud,uGlow,.55*uHour.y*exp(-dSun*dSun/.016));
  cloud=mix(cloud,air,.34*exp(-max(d.y,0.)/.045)*uHour.x);
  }

  vec3 open=air; float shown=1.-smoothstep(.0,.55,k);
  if(uLamps.z>.002&&d.y>.015&&shown>0.){
    float up=smoothstep(.015,.17,d.y), many=0.; 
    vec3 w=uWheel*d, band=vec3(-0.8620,-0.4735,-0.1810); float way_=dot(w,normalize(band)), rift=0., river=0.; if(way_*way_<.2){ rift=smoothstep(.40,.66,hourNoise(w*vec3(7.,7.,7.)+11.)*.65+.35*hourNoise(w*19.))*exp(-way_*way_/.004); river=exp(-way_*way_/.013)*(.55+.60*hourNoise(w*6.+3.)*(.5+hourNoise(w*17.)))*(1.-.62*rift); }
    many=hourStars(w,46.,.26,px)*1.35+hourStars(w.yzx,21.,.14,px*1.25)*1.9+hourStars(w.zxy,104.,.20+.22*river,px)*.60;
    open+=shown*uLamps.z*up*(many*mix(vec3(.82,.89,1.),vec3(1.,.93,.80),step(.72,hourHash(floor(w*46.))))+river*vec3(.190,.225,.250)*smoothstep(.55,1.,uLamps.z));
  }
  if(uStar.w>.002&&shown>0.){ float off=length(d-uStar.xyz),s=max(.0017,1.3*px); open+=shown*uStar.w*(vec3(1.,.97,.88)*exp(-off*off/(s*s))+vec3(.40,.42,.46)*exp(-off/.0042)); }
  if(uLamps.y>.002&&d.y>-.01){
    vec2 q=hourOff(d,moon)/.0185; float r=length(q), on=1.-smoothstep(1.-1.2*px/.0185,1.+1.2*px/.0185,r);
    float ring=.30*exp(-dMoon*dMoon/.0021)+.17*exp(-dMoon*dMoon/.020);
    open+=uLamps.y*ring*vec3(.62,.72,.80)*(1.-.75*on);
    if(on>0.){ vec2 m=vec2(.83*q.x-.55*q.y,.55*q.x+.83*q.y); float seas=smoothstep(.34,.74,hourNoise(vec3(m*1.9+8.35,2.4))*.66+.34*hourNoise(vec3(m*4.7+1.3,7.5)));
    vec3 face_=mix(vec3(.995,.975,.900),vec3(.880,.888,.862),.42*seas)*(1.-.10*r*r);
    open=mix(open,max(face_,min(open*1.03+.10,vec3(1.))),on*min(1.,uLamps.y*1.7)); }
    cloud+=uLamps.y*.55*ring*vec3(.62,.70,.76);
  }
  vec3 c=mix(open,cloud,k);

  if(uLamps.x>.002&&dSun<.2){
    float size=mix(.0262,.0205,smoothstep(.0,.22,sun.y)); vec2 q=hourOff(d,sun); float rs=length(q*vec2(1.,1.+.09*(1.-smoothstep(0.,.05,sun.y))))/size, feather=max(.13,2.2*px/size), on=1.-smoothstep(1.-feather,1.+.35*feather,rs);
    vec3 disc=mix(mix(vec3(1.,.69,.44),vec3(1.,.925,.68),smoothstep(-size,size*.8,q.y)),vec3(1.,.975,.84),smoothstep(.02,.20,sun.y));
    disc=max(disc,mix(uGlow,vec3(1.,.985,.88),.72));
    disc=mix(disc,vec3(1.,.995,.955),.75*(1.-smoothstep(.0,.85,rs)));
    float veil=clamp(1.-.94*smoothstep(.12,.70,k),0.,1.);
    c=mix(c,uGlow+vec3(.03,.05,.05),uLamps.x*.72*exp(-dSun*dSun/.0030)*(.25+.75*veil));
    c=mix(c,mix(disc,uGlow,.35),uLamps.x*.55*exp(-max(rs-1.,0.)/.22)*(1.-on*veil)*(.55+.45*veil));
    c=mix(c,disc,min(1.,uLamps.x*1.9)*on*veil);
  }

  if(d.y<.036){
    float az=hourTurn(d), e=d.y, soft=max(1.2*px,.0006);
    float one=.0014+.0066*pow(hourRing(az,50.,0.,vec3(40.,2.5,.5)),2.)+.0014*hourRing(az,377.,0.,vec3(0.,6.5,.5))+.0010*hourRing(az,1634.,0.,vec3(0.,8.5,.5));
    float first=1.-smoothstep(one-soft,one+soft,e);
    vec3 lit_=uGlow*(.35*uHour.y*exp(-dSun*dSun/.02)); float foot_=1.-smoothstep(.0,.006,e);
    if(first<1.){
    float three=.0085+.0185*smoothstep(.25,.85,hourRing(az,17.,0.,vec3(0.,1.5,.5)))*hourRing(az,47.,0.,vec3(0.,4.5,.5))+.0032*hourRing(az,133.,0.,vec3(0.,9.5,.5))+.0006*hourRing(az,900.,0.,vec3(0.,3.5,.5));
    float two=.0040+.0105*hourRing(az,31.,0.,vec3(0.,1.5,.5))*hourRing(az,82.,0.,vec3(0.,4.5,.5))+.0032*hourRing(az,170.,0.,vec3(0.,9.5,.5))+.0008*hourRing(az,1194.,0.,vec3(0.,3.5,.5));
    c=mix(c,mix(mix(uShore,uLow,.70)+lit_*.6,uFoot,.5*(1.-smoothstep(.002,.018,e))),(1.-smoothstep(three-soft,three+soft,e))*.92);
    c=mix(c,mix(uShore,uLow,.42)+lit_*.5+(uFoot-uShore)*.16*foot_,1.-smoothstep(two-soft,two+soft,e)); }
    c=mix(c,mix(mix(uShore,uLow,.10)+lit_*.25,uLow,.42*(1.-smoothstep(-.0005,.0030,e))),first);
  }
  c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
  return hourLin(c);
}
`,wo=o=>`vec3(${[o>>16,o>>8&255,o&255].map(e=>(e/255).toFixed(4)).join(",")})`,Go=`float hourDomeLuma(float t){ vec3 c=${wo(W[0][1])};
${W.slice(1).map(([o,e],t)=>`  c=mix(c,${wo(e)},clamp((t-${W[t][0].toFixed(2)})/${(o-W[t][0]).toFixed(2)},0.,1.));`).join(`
`)}
  return hourLuma(c); }
`;function S(o,e,t,a=e){if(o.split(e).length!==2)throw new Error("hours: the shader has changed at: "+a.slice(0,70));return o.replace(e,()=>t)}var Bo="sampledDiffuseColor.rgb=paintedSun(vSkyDirection,cloudWash(c,vv),uSkyShift);",Co="diffuseColor.rgb = paintedSun(vDomeDirection, domeBlue(1.0 - vUv.y, gl_FragCoord.xy), 0.);",qo=`#include <colorspace_fragment>
 gl_FragColor.a=0.;`,to=.3105,Vo=[.139,.13,.184],go="vec2 suv = skySway(vec2(vMapUv.x, vv));",bo="vec4 sampledDiffuseColor = texture2D(map,suv);",$o="vec3 soft=texture2D(map,suv,1.55).rgb;",F=null,Xo=()=>(F||(F=new mo().load(yo),F.wrapS=ro,F.generateMipmaps=!1,F.minFilter=io),F);function Fe(o,e){o.uniforms&&(o.uniforms.uForm={value:Xo()});let t=o.fragmentShader,a=t.indexOf(go),m=t.indexOf(bo);if(a<0||m<a)throw new Error("hours: the shader has changed at: "+go);let r=t.slice(a,m);t=t.slice(0,a)+`float sails=step(${to},vv), haze_=(1.-smoothstep(0.,vv>${to}?.026:.012,abs(vv-${to})))*clamp(abs(fract(uDrift+.5)-.5)*120.,0.,1.); vec2 gx=dFdx(vec2(vMapUv.x,vv)),gy=dFdy(vec2(vMapUv.x,vv)),suv=seatUv(vMapUv.x+uDrift*sails,vv);
         `+t.slice(m),t=S(t,bo,"vec4 sampledDiffuseColor=textureGrad(map,suv,gx,gy); "),t=S(t,$o,"vec3 soft=c;"),t=S(t,Bo,`const vec3 haze=vec3(${Vo}); c=mix(c,haze,haze_);
         vec3 hour=hourSky(cloudWash(c,vv),vSkyDirection,0.,textureLod(uForm,suv,0.).rgb);
         if(uHour.x<.999){ vec2 own=seatUv(vMapUv.x,vv); vec3 day=textureGrad(map,own,gx,gy).rgb; day+=clamp(day-textureGrad(map,own,gx*2.93,gy*2.93).rgb,-.085,.085)*.62*smoothstep(-.25,.06,day.r-day.b)*smoothstep(.27,.37,vv);
           hour=mix(paintedSun(vSkyDirection,cloudWash(day,vv),uSkyShift),hour,uHour.x); }
         sampledDiffuseColor.rgb=hour;`);let c="void main() {";t=S(t,c,`vec2 seatUv(float u_,float vv){
${r.replaceAll("vMapUv.x","u_")}
 return suv; }
${c}`),o.fragmentShader=_o+t,e&&(o.fragmentShader=S(o.fragmentShader,"#include <colorspace_fragment>",qo))}function De(o){o.fragmentShader=_o+Go+S(o.fragmentShader,Co,`vec3 day=domeBlue(1.0-vUv.y,gl_FragCoord.xy);
   float mark=hourLuma(hourPic(day))-hourDomeLuma(1.0-vUv.y);
   vec3 hour=hourSky(vec3(.02,.10,.30),vDomeDirection,.9*mark,vec3(.5,.5,0.)); if(uHour.x<1.) hour=mix(paintedSun(vDomeDirection,day,0.),hour,uHour.x); diffuseColor.rgb=hour;`),o.fragmentShader=S(o.fragmentShader,"#include <colorspace_fragment>",qo)}var Jo=[["if (uShOn > 0.5) {","if (uShOn > 0.01) {"],["col *= 1.0 + ripple;",`col *= 1.0 + ripple;
      if(uHour.x>.01){ vec2 run=vWorld.xz-wd*uTime*3.1, over=vec2(dot(run,wd),dot(run,vec2(-wd.y,wd.x))); float gust=vnoise(over*vec2(.021,.0125)+uTime*.016), paw=smoothstep(.54,.70,gust)*smoothstep(4.,16.,d)*(1.-smoothstep(500.,1100.,d));
        if(paw>.003){ float fine=vnoise(vec2(across*.55-uTime*.9,depth*2.6-uTime*1.3)), broad=vnoise(vec2(across*.16-uTime*.5,depth*.62-uTime*.7)), show=mix(broad,fine,VIS(.38,depthPx)); col=mix(col,mix(uLakeNear,uLakeFar,.35+.30*show),.42*paw*(.55+.9*show)*uHour.x); } }`],["litSun = sum / float(n);","litSun = mix(1.0, sum / float(n), uShOn);"],["smoothstep(0.0, 900.0, d));",`smoothstep(0.0, 900.0, d));
      base=mix(base,mix(uLakeNear,uLakeFar,smoothstep(20.,900.,d)),uHour.x);`],["vec3 refl = textureLod(tDiffuse, vec2(st.x, min(st.y - 0.5 * vs, yTop)), lod).rgb * 0.5;","vec4 seen = textureLod(tDiffuse, vec2(st.x, min(st.y - 0.5 * vs, yTop)), lod) * 0.5;"],["refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop)), lod).rgb * 0.3;","seen += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop)), lod) * 0.3;"],["refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop)), lod).rgb * 0.2;",`seen += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop)), lod) * 0.2;
      vec3 refl = mix(seen.rgb,hourLand(seen.rgb),clamp(seen.a,0.,1.));`],["refl = mix(vec3(rl), refl, 0.84) * vec3(0.94, 0.97, 1.02);","refl = mix(vec3(rl), refl, mix(.84,1.06,uHour.x)) * mix(vec3(0.94, 0.97, 1.02),vec3(1.17,1.16,1.16),uHour.x);"],["refl += max(mix(0.28, 0.19, solid) - rl2, 0.0);","refl += max(mix(0.28, 0.19, solid)*uLake.x - rl2, 0.0);"],["smoothstep(0.42, 0.62, ang) * exp(","mix(smoothstep(0.42, 0.62, ang),smoothstep(-.15,1.15,ang),uHour.x) * exp("],["vec3 glow = mix(vec3(0.680, 0.620, 0.550), refl, 0.25);","vec3 glow = mix(mix(vec3(0.680, 0.620, 0.550),uLakeGlow,uHour.x), refl, mix(.25,.62,uHour.x));"],["col = mix(col, meltTo, smoothstep(1400.0, 2500.0, d));","col = mix(col, mix(mix(meltTo,uLakeGlow,uHour.x),refl,.72*uHour.x), mix(smoothstep(1400.0, 2500.0, d), pow(smoothstep(140., 2300., d), .8), uHour.x));"],["vec3 lake_ = vec3(0.), thing = vec3(0.);",`lod=max(lod,3.4*uHour.x*(1.-smoothstep(.40,1.7,ang)));
      vec3 lake_ = vec3(0.), thing = vec3(0.);`],["float cloudStrokes = 1.0;","float cloudStrokes = 1.0 - uHour.x;"],["/ 0.47), 0.72 * open * (1.0 - 0.75 * peach));","/ 0.47), 0.72 * open * (1.0 - 0.75 * peach) * (1.0 - uHour.x));"],["vec3 sandW=lakeBed(vWorld.xz,.045+.17*max(coast,0.)+.016*coast*coast,slant,litSun,uTime,bent,floorX,floorY);",`vec3 sandW=lakeBed(vWorld.xz,.045+.17*max(coast,0.)+.016*coast*coast,slant,litSun,uTime,bent,floorX,floorY);
        vec3 bed_=hourPic(hourLand(hourLin(sandW))); float grey_=dot(bed_,vec3(.299,.587,.114)); bed_=mix(mix(vec3(grey_),bed_,.70)*.90,uLakeNear*(.35+1.1*grey_),.42-.22*smoothstep(.62,.72,dot(uLakeGlow,vec3(.299,.587,.114)))); sandW=mix(sandW,bed_,uHour.x);`],["transmission=.92*tide*","transmission=.92*(1.-uHour.x)*tide*"],["col=mix(col,vec3(.79,.79,.73)*mix(","col=mix(col,mix(vec3(1.),mix(uLakeFoam,uLakeNear*1.4+.10,.72),uHour.x)*vec3(.79,.79,.73)*mix("],["col=mix(col,back_*mix(.86,1.,litSun),","col=mix(col,mix(back_,uLakeNear*1.25+.06,.72*uHour.x)*mix(.86,1.,litSun),"],["col *= 1. + layNear;",`float low_=uHour.y*uHour.x*smoothstep(.62,.72,dot(uLakeGlow,vec3(.299,.587,.114)));
      col*=1.+layNear*(1.-.55*low_);
      if(low_>.01){ float up_=clamp(layNear/.15,0.,1.); col=mix(col,uLakeNear*(1.+1.1*layNear),.42*low_*smoothstep(1.,3.4,coast)*smoothstep(7.,14.,ang)); col=mix(col,mix(uLakeGlow,uLakeNear,.22),.62*low_*up_); }`],["col += glaze * (vec3(","col += uLake.x * glaze * (vec3("],["col+=nearRipple*(vec3(","col+=uLake.x*nearRipple*(vec3("],["col += vec3(.058,.051,.037)*wash;","col += uLake.x*vec3(.058,.051,.037)*wash;"],["back_ = vec3(.735,.800,.820);","back_ = mix(uLakeFoam,uLakeGlow,.35); back_ = mix(vec3(.735,.800,.820),back_+uLakeSpark*.42*pow(max(1.-dot(back_,vec3(.299,.587,.114)),0.),2.),uHour.x);"],["col = mix(col, vec3(0.816,0.792,0.741), streak","col = mix(col, mix(vec3(0.816,0.792,0.741),uLakeGlow,uHour.x), streak"],["smoothstep(0.8, 1.9, ang)","smoothstep(mix(.8,.2,uHour.x), mix(1.9,.9,uHour.x), ang)"],["* smoothstep(0.0, 0.08, Ls.y)","* mix(smoothstep(0.0, 0.08, Ls.y),1.,uHour.x)*uLake.y"],["float likely = exp(","float likely = uLake.y*exp("],["col = mix(col, vec3(1.0, 0.93, 0.76), uGlitter.z * pr + uGlitter.w * glint);",`if(uHour.x<.01) col=mix(col,vec3(1.0,0.93,0.76),uGlitter.z*pr+uGlitter.w*glint);
        else {


          vec2 eye_=vWorld.xz-cameraPosition.xz, side_=vec2(-gn.y,gn.x), g_=vec2(dot(eye_,side_),dot(eye_,gn)), w_=vec2(dot(vWorld.xz,side_),dot(vWorld.xz,gn)); float off=degrees(atan(g_.x,max(g_.y,.001))), dep=max(ang,.04), dc=min(dep,6.), road=0., lv=log2(max(length(eye_),1.)*.085/.5);

          for(int i=0;i<2;i++){ float L0=floor(lv)+float(i), share=i==0?1.-fract(lv):fract(lv), sp=.5*exp2(L0), r=w_.y/sp+.05*sin(w_.x/sp*.3+uTime*.16), px_=max(fwidth(r),1e-4), row_=floor(r), id=row_+L0*57., k1=hash(vec2(id,3.1)), dRow=sp/.085;
            float longW=mix(1.1,3.6,k1)*(.62+.42*min(degrees(atan(cameraPosition.y,dRow)),6.))*.01745*dRow, run_=9.*hash(vec2(id,7.7)), u=w_.x/longW+run_, cell=floor(u), a1=hash(vec2(cell,id)), a2=hash(vec2(cell+4.3,id*1.7)), a3=hash(vec2(cell*1.3,id+8.1));
            float at_=(fract(u)-.5)/mix(.24,.48,a2), mid_=degrees(atan((cell+.5-run_)*longW-dot(cameraPosition.xz,side_),max(g_.y,.001))), wide_=1.25+.62*dc, env=exp(-mid_*mid_/(wide_*wide_)), life=.5+.5*sin(uTime*(.16+.22*a2)+40.*a3), blink=.55+.45*life, tip=max(0.,1.-at_*at_/(.35+.65*life)), wave=w_.x/(.30*longW);
            float broke=.70+.30*sin(wave*(2.1+a2)+30.*a3)*sin(wave*.83+17.*a2), thick=mix(.21,.36,a3)*mix(1.,.66,smoothstep(1.5,6.,dc))*mix(1.,.55,smoothstep(6.,12.,dep))*tip*broke, soft_=max(px_,.012+.050*smoothstep(1.,8.,dc)), y_=abs(fract(r)-.5-.05*(a1-.5)*at_*at_-.018*sin(wave*1.3+9.*a3));
            float there=env*mix(1.6,.85,smoothstep(.6,7.,dc))*(1.-smoothstep(10.,26.,dep));
            road=max(road,clamp((thick-y_)/soft_+.5,0.,1.)*smoothstep(0.,.22,tip)*smoothstep(a1-.30,a1+.30,there*share*(i==0?1.5:2.6)*mix(1.,2.4,smoothstep(2.,6.,dc)))*blink*(.70+.30*env)); }
          road*=smoothstep(.70,.90,dot(normalize(eye_+vec2(1e-6,0.)),gn));
          float sheen=exp(-off*off/(4.+8.*dep))*mix(.62,.24,smoothstep(.3,5.,dep));
          col=mix(col,uLakeSpark,clamp((sheen*(1.-.6*road)+.92*road)*uLake.y*uHour.x*litSun*step(0.,g_.y),0.,.95));
        }`],["col+=mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)","col+=uLake.x*mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)"]],Zo=`uniform vec4 uHour, uLake; uniform vec3 uLakeNear,uLakeFar,uLakeGlow,uLakeSpark,uLakeFoam;
`+ao+zo+so,Oe=o=>Zo+Jo.reduce((e,[t,a])=>S(e,t,a),o),Pe=`uniform mat4 uUnproject,uTurn; varying vec2 vUv; varying vec3 vRay;
void main(){ vUv=uv; vec4 q=uUnproject*vec4(position.xy,1.,1.); vec3 r=q.xyz/q.w; vRay=mat3(uTurn)*(r/-r.z); gl_Position=vec4(position.xy,0.,1.); }
`,s=o=>{let e=String(+o.toFixed(4));return e.includes(".")?e:e+"."},p={front:Q(O[0]),rear:Q(O[1]),lap:.0022},V=o=>[o.x,o.y+.1,o.z].map(s).join(","),$=o=>`vec2(${o.map(s).join(",")})`,Qo=`
float hourRoom(vec3 q,float eye_){
  float back=.12*step(${s(n.back)},eye_), front=.12*step(eye_,${s(n.front)});
  float pane=step(${s(n.front+_+.01)},q.z)*step(length(q.xy-${$(p.front.at)}),${p.front.r+p.lap})+step(q.z,${s(n.back-_-.01)})*step(${p.rear.foot},q.y)*step(q.y<${p.rear.at[1]}?abs(q.x-${p.rear.at[0]}):length(q.xy-${$(p.rear.at)}),${p.rear.r+p.lap});
  return step(${s(n.west-_-.01)},q.x)*step(q.x,${s(n.east+_+.01)})*step(${s(n.back-_-.01)}-back,q.z)*step(q.z,${s(n.front+_+.01)}+front)*step(${s(D.up[0])}*q.y+${s(D.up[1])}*abs(q.z-(${s(D.ridge)})),${s(D.sheet+.04)})*(1.-min(1.,pane)); }
`,jo=`
float windowFall(float from,float along,float wide,float cross_,float torn){
  if(from<.02||from>3.9) return 0.;
  float t=(from-.1)/3.4, side=along-.30*from, half_=wide*(.92+.26*from), soft=.16+.17*from;
  float in_=smoothstep(half_+soft,half_-soft,abs(side)+.26*torn), long_=smoothstep(.02,.22,from+.12*torn)*pow(clamp(1.-t+.16*torn,0.,1.),1.25);
  float bar=max(1.-smoothstep(.03+.012*from,.08+.045*from,abs(side+.05*torn)),1.-smoothstep(.04,.17,abs(from-1.32+.10*torn)));
  return in_*long_*(1.-.80*bar*cross_);
}`,We=`precision highp float;
varying vec2 vUv; varying vec3 vRay;
uniform sampler2D tWorld,tDepth; uniform vec2 uLens; uniform vec3 uEye,uHourSun,uLampAt,uGlow,uRim,uMistCol; uniform vec4 uHour,uMist,uRake; uniform mat4 uToRoom; uniform vec3 uWall,uMid,uLow; uniform float uRoomOn,uEvening,uMorning,uStill; uniform vec4 uFall[16],uPane[16],uStep; uniform vec3 uFaces; uniform vec3 uFrameLit;
`+ao+zo+so+Qo+vo+no+jo+`
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy), last=textureSize(tWorld,0)-1;
  vec4 c=texelFetch(tWorld,at,0); float land=clamp(c.a,0.,1.), indoors=0., pane_=0.; vec3 at_=uEye;
  if(uRoomOn>.5){ float z=texelFetch(tDepth,at,0).r, zl=uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)); at_=uEye+vRay*zl; indoors=hourRoom((uToRoom*vec4(at_,1.)).xyz,(uToRoom*vec4(uEye,1.)).z); }


  if(indoors>.5&&land>.004){ vec3 q=(uToRoom*vec4(at_,1.)).xyz;
    if(q.z<${s(n.back-.02)}&&q.x>${s(T[1])}&&q.x<${s(T[2])}&&q.y>${s(T[3])}&&q.y<${s(T[4])}){ pane_=abs(q.z-(${s(n.back-Z.at[1]+.002)}))<.006&&abs(q.x-(${s(Z.at[0])}))<.036?2.:land<.996||q.z<${s(n.back-co.to+.006)}?1.:0.; if(pane_>.5) indoors=0.;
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

      if(uEvening>.003){ float green_=smoothstep(.93,1.00,mine.g/max(mine.r,.001))*smoothstep(1.05,1.35,mine.g/max(mine.b,.001))*(1.-smoothstep(2.6,3.4,p.y))*smoothstep(-.30,-.02,uEye.y); lit=mix(lit,hourLuma(lit)*vec3(1.16,1.03,.17),mix(.26,.52,smoothstep(.10,.36,l))*green_*uEvening); }


      float dry_=smoothstep(-.30,-.02,uEye.y);
      if(uRake.w*dry_>.003){ float ground_=(1.-smoothstep(2.6,3.4,p.y))*dry_, green_=smoothstep(.93,1.00,mine.g/max(mine.r,.001))*smoothstep(1.05,1.35,mine.g/max(mine.b,.001))*ground_;
        if(uToRoom[3][3]>.5){ vec3 h=abs((uToRoom*vec4(p,1.)).xyz-vec3(1.466,0.,-3.55)); green_*=max(step(6.48,h.x),step(4.31,h.z)); }
        float up_=smoothstep(.12,.33,l), drawn_=pow(clamp(l/mix(.075,.250,up_),.10,2.6),mix(1.02,.85,up_)), yard_=1.-smoothstep(15.,27.,length(p.xz-vec2(1.5,-3.5))); vec3 turf_=mix(vec3(.0106,.0236,.0158),vec3(.049,.093,.043),up_)*drawn_;
        turf_*=mix(vec3(1.),mix(vec3(.50,.54,.56),vec3(.50,.58,.51)*mix(.74,.92,smoothstep(.20,.50,l)),up_),yard_);

        turf_*=mix(1.,mix(.38,.70,smoothstep(.17,.44,l)),(1.-yard_)*smoothstep(3.6,6.6,length((p.xz-vec2(42.45,-12.6))*vec2(1.,.62))));
        int o_=max(2,last.y/200); float open_=max(1.-texelFetch(tWorld,ivec2(at.x,min(at.y+o_,last.y)),0).a,.6*(1.-texelFetch(tWorld,ivec2(at.x,min(at.y+2*o_,last.y)),0).a));
        turf_=mix(turf_,hourLin(vec3(.788,.541,.525))*(.25+.75*smoothstep(.05,.35,l)),.40*open_*smoothstep(9.,16.,zl)*smoothstep(.10,.34,l)*smoothstep(.34,.66,hourNoise(vec3(ac*.8,al*.8,2.5))));

        float feet_=(1.-smoothstep(6.,16.,zl))*green_; if(feet_>.01){ ivec2 r_=ivec2(max(3,last.y/150),0); float far_=l*1.45+.01, round_=.25*(min(hourLuma(texelFetch(tWorld,clamp(at+r_.xy,ivec2(0),last),0).rgb),far_)+min(hourLuma(texelFetch(tWorld,clamp(at-r_.xy,ivec2(0),last),0).rgb),far_)+min(hourLuma(texelFetch(tWorld,clamp(at+r_.yx,ivec2(0),last),0).rgb),far_)+min(hourLuma(texelFetch(tWorld,clamp(at-r_.yx,ivec2(0),last),0).rgb),far_));
         
          float own_=clamp(l/max(round_,.01)-1.,-.5,.8); turf_*=1.+feet_*.8*own_*vec3(1.,1.,1.10); }
        lit=mix(lit,turf_,green_*uRake.w);
        float sand_=smoothstep(1.06,1.18,mine.r/max(mine.g,.001))*smoothstep(1.05,1.3,mine.g/max(mine.b,.001))*smoothstep(.12,.26,l)*(1.-smoothstep(1.2,1.9,p.y))*dry_; lit*=mix(vec3(1.),vec3(1.55,1.22,1.04),sand_*uRake.w); }

      float late_=max(uRake.w,uStill)*dry_; if(late_>.003 && p.y>3.4){ float leaf_=smoothstep(3.4,4.6,p.y)*(1.-smoothstep(8.5,10.,length(p.xz-vec2(30.,-2.5))))*smoothstep(.98,1.08,mine.g/max(mine.r,.001))*smoothstep(.80,1.02,mine.g/max(mine.b,.001));
        lit=mix(lit,hourLuma(lit)*mix(vec3(.66,1.14,.55),vec3(.46,1.17,.88),uStill),.85*leaf_*late_); }

      float still_=uStill*dry_; if(still_>.003){ float by_=(1.-smoothstep(15.,27.,length(p.xz-vec2(1.5,-3.5))))*(1.-smoothstep(2.6,3.4,p.y)); if(uToRoom[3][3]>.5){ vec3 h=abs((uToRoom*vec4(p,1.)).xyz-vec3(1.466,0.,-3.55)); by_*=max(step(6.48,h.x),step(4.31,h.z)); }
        lit*=mix(vec3(1.),vec3(.62,.61,.73),still_*by_*smoothstep(.93,1.00,mine.g/max(mine.r,.001))*smoothstep(1.05,1.35,mine.g/max(mine.b,.001))*smoothstep(.06,.38,l)); }


      vec3 q=(uToRoom*vec4(p,1.)).xyz; float most=max(mine.r,max(mine.g,mine.b)), plain=1.-smoothstep(.50,.80,(most-min(mine.r,min(mine.g,mine.b)))/max(most,.001));
      if(uToRoom[3][3]>.5 && q.y>-.25 && q.y<9.6){
        float walls=smoothstep(-.06,.14,q.y)*step(-5.1,q.x)*step(q.x,8.)*step(-7.9,q.z)*step(q.z,.9)*(1.-smoothstep(6.9,7.5,q.y))*(1.-step(1.62,q.x)*step(q.x,2.88)*step(q.y,${s(O[0].y[1]+O[0].cased)})*step(-.5,q.z))
          *(1.-step(q.z,-7.83)*step(2.7,q.y)*step(min(abs(abs(q.x-${s(X[0])})-${s(J)}),abs(abs(q.x-(${s(X[1])}))-${s(J)})),.30));


        vec3 sky=uWall; float gate=1.-smoothstep(.12,.34,l);
        if(uWall.r>1.5&&q.x>-5.){ float dawn=smoothstep(1.5,2.,uWall.r), rear=smoothstep(-.12,.12,min(q.x+4.984,7.916-q.x)-q.z-7.83), either=max(rear,smoothstep(.0,.24,q.x-q.z-7.172)), brush=hourNoise(q*vec3(.55,1.7,.55))+.22*hourNoise(q*vec3(3.,9.,3.));
          sky=mix(sky,mix(vec3(1.88,1.55,1.62),mix(mix(vec3(1.32,1.09,1.05),vec3(1.50,1.13,.97),smoothstep(.0,.05,brush-.30-.075*q.x)),vec3(1.20,1.09,1.32),smoothstep(-.08,.08,q.y-3.62+.9*(hourNoise(vec3(q.x*.55,7.,q.z*.55))-.5)+.16*(hourNoise(vec3(q.x*3.1,3.,q.z*3.1))-.5))),rear),dawn*either);
          gate=mix(gate,1.-smoothstep(.40,.70,l),dawn*either); }
        lit*=mix(vec3(1.),sky,walls*plain*gate);


        float late_=walls*plain*(1.-smoothstep(.18,.40,hourLuma(uLandShade)))*(1.-smoothstep(-.12,.12,min(q.x+4.984,7.916-q.x)-(.744-q.z))*step(-1.,q.z));
        if(late_>.003 && uHour.x>.5){ float brush=hourNoise(q*vec3(.7,1.9,.7))-.5+1.1*(l-.10);
          vec3 wash=mix(mix(vec3(1.36,1.42,1.40),vec3(1.26,1.06,1.03),smoothstep(-.09,.09,q.y-.75+.8*brush)),vec3(.88,.86,.98),smoothstep(-.10,.10,q.y-3.3+2.*brush));
          lit*=mix(vec3(1.),wash,late_); }





        if(uMorning>.001){
          float front_=smoothstep(-.12,.12,min(q.x+4.984,7.916-q.x)-(.744-q.z))*step(-1.,q.z)*step(q.y,4.42), east_=(1.-front_)*smoothstep(6.6,7.3,q.x), up_=clamp(q.y/4.3,0.,1.);
          vec3 sky_=mix(mix(vec3(1.45,1.74,2.12),vec3(1.50,1.67,2.52),smoothstep(.02,.44,up_)),vec3(1.55,1.66,2.02),smoothstep(.40,1.,up_));
          front_*=mix(1.,.22,(1.-smoothstep(.60,.68,q.z))*step(-4.3,q.x)*step(q.x,7.2));
          lit*=mix(vec3(1.),mix(sky_,mix(vec3(1.22,1.56,1.34),vec3(1.36,1.42,1.66),smoothstep(.0,.55,up_)),east_),(front_+east_)*walls*plain*(1.-smoothstep(.20,.46,l))*uMorning);
        }
        if(uEvening>.001){
          float ends=q.x+4.984, face_=smoothstep(-.12,.12,ends-(.744-q.z))*smoothstep(-.05,.03,7.916-q.x-(.744-q.z))*step(-1.,q.z), up_=smoothstep(.6,4.1,q.y), rake_=exp(-max(ends,0.)*.75);
          vec3 dim=mix(mix(vec3(1.13,.99,1.36),vec3(1.02,.99,1.72),up_),vec3(1.24,1.04,.90),.90*rake_);
          float on=walls*plain*face_*step(q.y,4.42); lit*=mix(vec3(1.),dim,on*uEvening);
          lit*=mix(vec3(1.),vec3(1.20,1.01,.80),walls*plain*(1.-face_)*(1.-smoothstep(-4.4,-3.6,q.x))*uEvening*smoothstep(.16,.32,l)*(1.-.75*smoothstep(.55,1.,hourLuma(uLandMul))));
          float under=smoothstep(3.98,4.36,q.y)*step(q.y,4.42)*on*.22;
          float eave=step(.80,q.z)*smoothstep(4.02,4.14,q.y)*(1.-smoothstep(4.52,4.60,q.y))*plain, verge=(1.-smoothstep(-5.09,-5.03,q.x))*step(3.9,q.y);
          lit+=hourLin(uGlow)*vec3(1.,.70,.42)*(under+.19*eave*(.45+.55*exp(-max(ends,0.)*.22))+.21*verge)*(.18+smoothstep(0.,.10,l))*min(1.,hourLuma(uLandMul)*1.6)*uEvening*dry_;
        }
        vec2 by=abs(q.xz-vec2(q.x>1.7?${s(G[1][0])}:${s(G[0][0])},${s(G[0][1])})); float stack=step(max(by.x,by.y),mix(.388,.56,smoothstep(8.02,8.42,q.y)))*step(7.45,q.y)*(1.-smoothstep(1.6,2.1,mine.r/max(mine.g,.001))*step(.02,l));
        float lime=.72+.36*hourNoise(q*vec3(3.1,2.3,3.1))+.30*hourNoise(q*vec3(17.,11.,17.));
        float dark_=1.-smoothstep(.18,.40,hourLuma(uLandShade));
        lit+=stack*(1.-smoothstep(.05,.17,l))*uLandShade*mix(mix(vec3(.125,.066,.046),vec3(.050,.040,.050),uMorning),vec3(.074,.046,.048),dark_)*lime*(.35+1.15*smoothstep(0.,.045,l)); }

      vec3 hung=p-vec3(11.5,2.3,-7.7); float late=1.-smoothstep(.25,.75,hourLuma(uLandMul));
      float cloth=max(smoothstep(1.20,1.55,mine.r/max(mine.g,.001)),smoothstep(.42,.66,mine.b/max(mine.g,.001)));
      if(dot(hung,hung)<10.2 && p.y>1.0 && zl<60. && cloth>0.){ vec3 plain_=mix(vec3(l),mine,uLandSat)*mix(uLandShade,uLandMul,smoothstep(.015,.23,l));
        lit=mix(lit,plain_*(.72+.56*smoothstep(.16,.62,l/max(max(mine.r,mine.b),.02)*max(l,.12)))+hourLin(mix(uMid,uLow,.55))*l*.30,late*cloth*smoothstep(.02,.08,l)); }

      vec2 camp=p.xz-vec2(42.2,-13.); if(dot(camp,camp)<11. && p.y<2.2){ float thing_=step(mine.g,max(mine.r,mine.b)*1.03); lit+=(1.-smoothstep(.02,.12,l))*thing_*uLandShade*vec3(.105,.060,.032)*(.40+1.1*smoothstep(0.,.05,l))*(1.-.85*uStill);

        lit*=1.+thing_*uStill*(1.-smoothstep(5.,11.,dot(camp,camp)))*vec3(1.00,.92,.86)*(1.25*smoothstep(.05,.30,l)*(1.-.75*smoothstep(.34,.60,l))-.22*(1.-smoothstep(.0,.07,l))); }

      float after_=1.-smoothstep(.18,.40,hourLuma(uLandShade));
      if(uToRoom[3][3]>.5 && uStep.x>.003 && q.y<.95 && q.x>-14. && q.x<17. && q.z>-16. && q.z<9.){ float warm_=0., thrown_=0., blades_=hourNoise(vec3(q.x*9.+q.z*3.,q.y*6.,q.z*4.-q.x*2.))-.5+1.1*(l-.10);
        for(int i=0;i<16;i++){ vec4 f=uFall[i]; float s=length(f.zw); if(s<.003) continue; vec2 n=f.zw/s, e=q.xz-f.xy; float out_=dot(e,n), along=dot(e,vec2(-n.y,n.x)), side=along/(.50+.34*max(out_,0.)); bool low_=uPane[i].y<2.8; if(low_&&after_>.003) thrown_=max(thrown_,uPane[i].w*windowFall(out_,along,uPane[i].x,1.,blades_)); warm_+=(low_?1.-.85*after_:1.)*s*exp(-side*side)*smoothstep(-.05,.9,out_)*exp(-max(out_,0.)*.48); }
        if(after_>.003&&uStep.z>.003){ vec3 at_=q.z>-3.5?vec3(${V(P.front)}):vec3(${V(P.rear)}); float o_=q.z>-3.5?q.z-.72:-7.8-q.z; vec2 r_=vec2(q.x-at_.x,o_-.35); float pool_=1.-smoothstep(.15,1.55,length(r_*vec2(1.,.85))+.22*blades_); thrown_=max(thrown_,.55*uStep.y*pool_*pool_*smoothstep(-.05,.25,o_)); }
        warm_*=1.-smoothstep(.10,.80,q.y); thrown_*=after_*(1.-smoothstep(.12,.32,q.y));
        lit=mix(lit,max(lit,hourLin(mix(vec3(.480,.425,.250),vec3(.660,.585,.380),thrown_))*(.15+.95*smoothstep(.0,.42,l))),thrown_*.64);
        lit+=mix(mine,vec3(l),.35)*hourLin(vec3(1.,.80,.50))*warm_*.36; }


      bool fore_=q.z>.3&&q.y<4.5, aft_=q.z<-7.4&&q.y<4.5;
      if(uToRoom[3][3]>.5 && uStep.x>.003 && after_>.003 && q.y>-.4 && q.y<7. && (fore_||aft_||abs(q.x-1.47)>6.1) && max(abs(q.x-1.47)-6.5,abs(q.z+3.55)-4.4)<.95){
        int from_=fore_?0:aft_?int(uFaces.y):int(uFaces.x), to_=fore_?int(uFaces.x):aft_?int(uFaces.z):int(uFaces.y); vec4 near_=vec4(9.); vec3 lamp_=vec3(0.); float glow_=0.;
        for(int i=from_;i<to_;i++){ vec4 f=uFall[i], w=uPane[i]; float s=abs(f.z)+abs(f.w), out_=dot(q.xz-f.xy,f.zw)/max(s,.001), side=max(abs(dot(q.xz-f.xy,vec2(-f.w,f.z)))/max(s,.001)-w.x,0.), up=q.y-w.y;
          if(s<.003||out_<-.15||out_>1.9||side>.95) continue; float d=length(vec2(side,max(up-w.z,0.)*2.1+max(-up-w.z,0.)*.62)); vec2 e_=vec2(abs(dot(q.xz-f.xy,vec2(-f.w,f.z)))/max(s,.001)/(w.x+.30),up/(w.z+(up<0.?.42:.22))); float r_=length(e_);
          glow_=max(glow_,w.w*after_*(1.-smoothstep(.24,.30,out_))*smoothstep(.0,.05,d)*exp(-r_*r_*1.7)*(1.-smoothstep(1.,1.8,r_)));
          if(d<near_.w){ near_=vec4(side,up,out_,d); lamp_=vec3(w.z,w.w*after_,w.x); } }
        if(near_.w<1.1){ float torn=hourNoise(q*vec3(7.,12.,7.))-.5+.6*(l-.12), d=near_.w, out_=near_.z, tall=lamp_.x, under=max(-near_.y-tall,0.);
          float tips=smoothstep(.24,.30,out_)*step(out_,.75)*exp(-5.*d-2.2*(out_-.19));
          lit+=mix(mine,vec3(l),.62)*vec3(1.,.80,.40)*glow_*1.10+lamp_.y*mix(mine,vec3(l),.25)*vec3(1.,.56,.22)*(tips*smoothstep(.03,.30,l)*.75); } }


      vec3 face0=cross(dFdx(p),dFdy(p));
      if(uToRoom[3][3]>.5 && uStep.z>.003 && q.y>-.2 && q.y<4.3){
        bool ahead_=q.z>-3.5; vec3 to=(ahead_?vec3(${V(P.front)}):vec3(${V(P.rear)}))-q; float r=length(to);
        if(r<4.6){ to/=max(r,.02); vec3 n=mat3(uToRoom)*(face0/max(length(face0),1e-9)); float turned=clamp(abs(dot(n,to)),0.,1.);
          float hood=1.-.86*smoothstep(-.02,.62,-to.y-.10), fall=(1./(.075+2.2*r*r)+1.35*exp(-r*r*.58))*(1.-smoothstep(2.6,4.6,r));
         
          lit+=mix(mine,vec3(l),.30)*vec3(1.,.50,.165)*fall*hood*(.42+.58*turned)*uStep.z*.50; }
        float pane=ahead_?(1.-smoothstep(${s(p.front.r-.01)},${s(p.front.r)},length(q.xy-${$(p.front.at)})))*step(${s(n.front+_)},q.z)*step(q.z,1.05)
          :step(${s(p.rear.foot)},q.y)*step(q.y<${s(p.rear.at[1])}?abs(q.x-${s(p.rear.at[0])}):length(q.xy-${$(p.rear.at)}),${s(p.rear.r)})*step(q.z,-7.45)*step(-8.1,q.z);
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
    float m=1.-exp(-uMist.x*.016*seen*(.10+2.2*smoothstep(.28,.80,bank))*smoothstep(10.,75.,t)); m*=smoothstep(-.30,-.02,uEye.y);
    m*=1.-.78*uHour.y*exp(-(1.-dot(ray,normalize(uHourSun)))/.0011)*step(-.002,ray.y);
    vec3 mist=mix(uMistCol,uGlow,.45*uHour.y*pow(max(dot(ray,normalize(uHourSun)),0.),24.));
    c.rgb=mix(c.rgb,hourLin(mist),clamp(m,0.,.94)*uMist.z);
  }

  if(uRoomOn>.5&&uRoomLamp>.004&&(indoors<.5||(uToRoom*vec4(at_,1.)).z<${s(n.back-.05)})){ vec3 e_=(uToRoom*vec4(uEye,1.)).xyz, d_=mat3(uToRoom)*vRay;
    if(e_.z>${s(n.back)}&&e_.x>3.0&&d_.z<-.01){ float t_=(${s(n.back-_)}-e_.z)/d_.z; vec3 w_=e_+d_*t_; vec2 k_=smoothstep(vec2(${s(A[1])},${s(A[3])}),vec2(${s(A[1]+.04)},${s(A[3]+.04)}),w_.xy)*(1.-smoothstep(vec2(${s(A[2]-.04)},${s(A[4]-.04)}),vec2(${s(A[2])},${s(A[4])}),w_.xy));
    if(k_.x*k_.y>0.){ vec3 dn_=normalize(d_), lg_=vec3(0.); for(int i=0;i<2;i++){ vec3 L=LAMP_AT[i].xyz; L.z=2.*${s(n.back-_)}-L.z; float a_=1.-dot(dn_,normalize(L-e_)); lg_+=vec3(1.,.62,.26)*(1.0*exp(-a_/.00012)+.12*exp(-a_/.0009)+.014*exp(-a_/.006)); }
      c.rgb=mix(c.rgb,vec3(.010,.015,.032)+c.rgb*.18+lg_,k_.x*k_.y*.82*smoothstep(.55,.95,uRoomLamp)); } } }
  c.rgb=hourLin(hourPic(c.rgb)+uHour.x*(fract(52.9829189*fract(dot(gl_FragCoord.xy+17.,vec2(.06711056,.00583715))))-.5)/255.);
  gl_FragColor=vec4(c.rgb,1.);
}
`;export{h as a,oe as b,ee as c,te as d,ae as e,se as f,re as g,ie as h,me as i,ce as j,ne as k,le as l,ue as m,oo as n,xe as o,fe as p,pe as q,he as r,we as s,ao as t,Ne as u,zo as v,Uo as w,S as x,Fe as y,De as z,Oe as A,Pe as B,We as C};
