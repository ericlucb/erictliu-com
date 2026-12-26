import{c as Ut,h as It,i as gt}from"./chunk-LDSMBRW3.js";import{a as Vt}from"./chunk-62TTVELK.js";import{Aa as Pt,Ba as $t,D as Wt,F as Nt,Wa as vt,da as dt,ea as xt,g as Lt,ia as rt,ma as J,na as Gt,r as Dt,ta as Ct,va as Ot,w as mt,z as Bt,za as ht}from"./chunk-2FOHT2NG.js";var wt=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],Kt=[3.215,3.375],xe=.112,De=({foot:t,lean:e},s)=>[t[0]+e[0]*(s-t[1]),t[2]+e[1]*(s-t[1])],O=t=>t.toFixed(4),Yt=({foot:t,lean:e})=>`vec2(${O(t[0])}, ${O(t[2])}) + vec2(${O(e[0])}, ${O(e[1])}) * (p.y - ${O(t[1])})`,Be=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${Yt(wt[1])} : ${Yt(wt[0])}); float r = length(d), up = p.y - (second > .5 ? ${O(wt[1].ground)} : ${O(wt[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${O(xe)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${O(Kt[0])}, p.y) * step(p.y, ${O(Kt[1])}) * smoothstep(.081, .085, r);
  if (inLash > .5) {
    float lay = sin((turn * 44. + p.y * 58.) * 6.2831853), seen = 1. - smoothstep(.0022, .0060, px);
    vec3 rope = mix(c, calm * vec3(.93, .84, .68), .5); rope *= 1. + seen * (.20 * lay - .10); return mix(c, rope, near);
  }

  float h = p.y + second * 3.7, sway = wRound(vec2(turn * 4., h * 1.3), 4.), t = turn + .012 * (sway - .5), dab = .66 * wRound(vec2(t * 15., h * 2.1), 15.) + .34 * wRound(vec2(t * 34., h * 4.6 + 9.), 34.), hair = mix(.5, wRound(vec2(t * 96., h * 9.), 96.), 1. - smoothstep(.0012, .0045, px));
  float soft = .03 + 14. * px, cleft = 1. - smoothstep(.375 - soft, .375 + soft, dab), pale = smoothstep(.54 - 2. * soft, .54 + 2. * soft, dab);
  vec3 k = mix(c, calm, .85); float lum = dot(k, vec3(.3, .55, .15));
  k = mix(k * vec3(.84, .74, .62), vec3(lum) * vec3(.95, .91, .84), .34 + .30 * pale + .30 * (sway - .3)); k *= mix(.90, 1.13, pale) * (1. - .34 * cleft) * (1. + .14 * (hair - .5));

  float col = floor(round_ * 9.), row = floor(p.y / .83 + .5 * mod(col, 2.)); vec2 id = vec2(col + 11. * second, row);
  float some = wHash(id + 3.1), where = wHash(id + 7.7), len = .13 + .24 * wHash(id + 1.3), along = fract(p.y / .83 + .5 * mod(col, 2.)), taper = clamp(1. - abs(along - .5) / len, 0., 1.);
  float off = ((fract(round_ * 9.) - .28 - .44 * where) / 9. + .0040 * sin(p.y * 19. + 40. * some)) * 6.2831853 * .078, half_ = .0034 * sqrt(taper) * step(.42, some);
  float w = max(px * .7, .0004), split = (1. - smoothstep(half_ - w, half_ + w, abs(off))) * step(.0003, half_) * min(1., half_ / w), lip = (1. - smoothstep(0., .003 + w, abs(off - half_ - .002))) * step(.0003, half_);
  k *= 1. + .16 * lip; k *= 1. - .74 * split;

  float lee = smoothstep(-.1, .9, dot(d / max(r, .001), normalize(vec2(-.55, -.83)))), patch_ = .62 * wRound(vec2(turn * 7., h * 9.), 7.) + .22 * wRound(vec2(turn * 21., h * 26.), 21.);
  float damp = 1. - smoothstep(.10, .62, up + .20 * (sway - .5) + .10 * (patch_ - .4)); k *= mix(vec3(1.), vec3(.36, .36, .28), damp);
  k = mix(k, vec3(.060, .078, .018) * (.6 + 1.1 * patch_), .75 * damp * smoothstep(.34, .60, patch_ + .18 * lee));

  float top_ = smoothstep(.70, .90, abs(normalize(cross(dx, dy)).y)) * step(3.3, p.y);
  float ring = .5 + .5 * sin(r * 460. + 2. * sin(turn * 6.2831853 * 3.)), ray = smoothstep(.93, .99, cos(turn * 6.2831853 * 5. + 9. * r)) * smoothstep(.006, .03, r);
  k = mix(k, vec3(lum) * vec3(.74, .69, .60) * (1. + (.26 * ring - .13) * (1. - smoothstep(.0012, .003, px))) * (1. - .6 * ray), top_);
  return mix(c, clamp(k, 0., 1.), near);
}
`;var ve=t=>Math.min(1,Math.max(0,t));function G(t){let e=ve(t);return e*e*(3-2*e)}function jt(t,e,s,o,u=.02){let f=s-u;if(!t||f<-.05||f>.055)return s;let c=(e-t.x0)/t.cw-.5,w=(o-t.z0)/t.ch-.5,v=Math.floor(c),m=Math.floor(w),l=t.N;if(v<2||v>=l-3||m<2||m>=l-3)return s;let a=c-v,r=w-m,p=0;for(let h=0,i=v-2+l*(m-2);h<6;h++,i+=l){let y=h===0?1-r:h===1?4-3*r:h===2?6-2*r:h===3?4+2*r:h===4?1+3*r:r,b=t.h;p+=y*((1-a)*b[i]+(4-3*a)*b[i+1]+(6-2*a)*b[i+2]+(4+2*a)*b[i+3]+(1+3*a)*b[i+4]+a*b[i+5])}let n=p/256-s;return s+Math.max(-.011,Math.min(.011,n))*G((.054-f)/.035)*G((f+.05)/.031)*G((.036-Math.abs(n))/.02)}function Xt(t,e){let s=Math.sqrt(Math.min((t-10.75)**2+(e-15.08)**2,(t+8.9)**2+(e+18.1)**2)),o=.57*Math.sin(.63*t+.42*e)+.43*Math.sin(1.37*e-.89*t+1.6);return 1-G((s-1.16)/1.81)*(1-.68*G((o-.22)/.69))}function Zt(t,e){let s=G((e-13.55)/1.67),o=10.6-.29*G((e-11.45)/2.75)+.06*s;return Math.abs(t-o)-(.27+.13*s)}function Jt(t,e){return Math.max(11.85-e,e-15.66,Zt(t,e))}function ge(t,e){let s=t<10.45?1.7:4.4,o=G((e-12.2)/.9);return Zt(t,e)+o*(.085*Math.sin(2.7*e+s)+.045*Math.sin(6.1*e+2.3*s))-.4*G((e-14.05)/1.05)}function Qt(t,e){return G((e-11.65)/1.3)*G((15.7-e)/.45)*(1-G(ge(t,e)/.31))}function Ne(t){return .02+.0027*Math.sin(.89*t)+.00125*Math.sin(1.53*t+.52)+55e-5*Math.sin(.49*t+2.2)}var st={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},we=`
const vec2 pierCentre=vec2(${st.centre}), pierAxis=vec2(${st.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${st.end[0]}*pair,abs(q.y)-mix(${st.middle},${st.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${st.mooring}))*.76);
}
`,be=we+`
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
`,te=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,Ge=`${te}float turfRim(vec2 q,float y,float some){
  float h=y-.02; if(h>.115)return 1.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 1.;
  float inset=mix(d,max(h*24.,0.),.36), lip=smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5);
  return smoothstep(.46,.60,lip+.10*(some-.5));
}
`,Ce=`
${be}
uniform float uSea, uBankTime;
${te}vec3 paintBank(vec3 c,vec3 p,float px){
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
  if(calm>.01){
    float line=max(.022,px*2.2), skin=dirtSkin(q+.10*vec2(gpNoise(q*4.3),gpNoise(q*4.3+17.)))+.09*(pebble.r-.5);
    beach=mix(vec3(.590,.390,.196),vec3(.770,.540,.276),smoothstep(.50-line,.50+line,skin))*(.93+.14*pool.r);
    beach=mix(mix(vec3(.262,.214,.106),vec3(.352,.284,.140),smoothstep(.46-line,.46+line,skin)),beach,smoothstep(.10,.62,cove));
    float tide=.21+.10*(gpNoise(q*1.9)-.5)+.05*(pool.g-.5), damp_=1.-smoothstep(tide-.05-px,tide+.05+px,inset);
    beach*=mix(vec3(1.),vec3(.64,.65,.66),damp_);

    float lip=smoothstep(-.27,.27,inset-reach+.16*(pool.r-.5))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5)+.045*(pebble.g-.5);
    float sward=smoothstep(.50-2.*line,.50+2.*line,lip), under=smoothstep(.22,.50,lip)*(1.-sward);
    beach*=1.-vec3(.30,.27,.30)*under*(1.-.6*damp_);
    vec3 young=mix(c*vec3(1.02,1.0,.84),c,smoothstep(.50,.86,lip));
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
  c=shore*(1.-vec3(.48,.42,.34)*pierContact(q));
  float above=(p.y-uSea)*25.;
  float crest=sin(1.53*uBankTime+.52+.82*sin(.74*q.x-.57*q.y)+1.08*(pool.g-.5));
  float line=.021+.034*crest+.043*(pebble.r-.5);
  float film=1.-smoothstep(.0,.053+.50*px,abs(above-line));
  float flakes=smoothstep(.48,.84,pool.r+.34*crest+.47*(pebble.r-.5));
  float lap=1.-smoothstep(.0,.19,above);
  c=mix(c,vec3(.195,.241,.197),lap*.37);
  return mix(c,vec3(.81,.802,.697),film*(.012+.28*flakes)/(1.+px*5.));
}
`;function Pe(t,e){let s=[],o=[],u=new J,f=r=>.6436*(r.x+1.75)-.7654*(r.z+4.387),c=-1/0;if(t.traverse(r=>{if(!r.isMesh||!r.geometry.attributes.position?.array)return;let p=r.material?.name||"";if(p===e.materials.roofPaint1||p===e.materials.roofPaint2){r.updateWorldMatrix(!0,!1);let n=r.geometry.attributes.position,h=r.matrixWorld,i=h.elements,y=i[1]===0&&i[9]===0;if(s.push({p:n,world:h,upright:y}),y)for(let b=0;b<n.count;b++)c=Math.max(c,n.getY(b)*i[5]+i[13]);else for(let b=0;b<n.count;b++)c=Math.max(c,u.fromBufferAttribute(n,b).applyMatrix4(h).y)}else p.startsWith(e.prefixes.houseChimney)&&(r.updateWorldMatrix(!0,!1),o.push(f(new Gt().setFromObject(r).getCenter(u))))}),!Number.isFinite(c))return null;let w=[],v=[],m=c-.08,l=1/0,a=-1/0;for(let{p:r,world:p,upright:n}of s){let h=p.elements;for(let i=0;i<r.count;i++){if(n&&r.getY(i)*h[5]+h[13]<=m||(u.fromBufferAttribute(r,i).applyMatrix4(p),u.y<=m))continue;let y=f(u);w.push({x:u.x,y:u.y,z:u.z,a:y}),l=Math.min(l,y),a=Math.max(a,y)}}for(let r=l+.8;r<=a-.8;r+=.3){if(o.some(i=>Math.abs(i-r)<1))continue;let p=new J,n=0,h=-1/0;for(let i of w)Math.abs(i.a-r)>=.06||(p.add(i),h=Math.max(h,i.y),n++);n&&v.push(p.divideScalar(n).setY(h))}return{spots:v,yaw:Math.atan2(.7654,.6436)}}var ye=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],Me=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),bt=new Set(ye.filter(t=>!Me.has(t))),ee=[...bt].map(t=>{let e="LOOK_"+t.toUpperCase();return`#ifndef ${e}
#define ${e}
#endif
`}).join("");var W=.05,U=800,nt=720,at=-12,pt=-20,{smoothstep:oe}=dt;function yt(t,e){return(e===2?.1:.16)*Math.sin(.38*t+e*2.1)+.05*Math.sin(t*1.05+.7)}function Mt(t,e){return e===1?.34+.07*Math.sin(t*.5+1):e===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}function re(t){let e=367,s=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(U*nt*2);function u(m,l,a,r,p){let n=(m-at)/W-.5,h=(l-pt)/W-.5;for(let i=Math.max(0,Math.ceil(h-11));i<=Math.min(nt-1,h+11);i++)for(let y=Math.max(0,Math.ceil(n-11));y<=Math.min(U-1,n+11);y++){let b=(y-n)*W,M=(i-h)*W,k=b*a+M*r,d=M*a-b*r,x=1-k*k*20-d*d*64,g=1-k*k*3.45-d*d*5.4,z=2*(i*U+y);x>0&&(o[z]+=p*x*x),g>0&&(o[z+1]+=p*g*g)}}for(let[m,l]of t.entries()){let a=0,r=l.slice(1).map(([h,i],y)=>{let[b,M]=l[y],k=h-b,d=i-M,x=Math.hypot(k,d);return a+=x,{x:b,z:M,u:k/x,v:d/x,start:a-x,end:a}}),p=[132,48,138][m],n=[4.3,3.1,1.35][m];for(let h=0;h<p;h++){let i=h%9===0,y=(s()+s()+s()-1.5)*.78+(i?(h%2?1:-1)*1.13:0),b=6.283*s(),M=.51+.21*s(),k=h%2?1:-1,d=0,x=a-s()**2*n;for(let g=s()*M;g<x;g+=M+.11*(s()-.5)){for(;g>r[d].end;)d++;let z=r[d],T=g-z.start,_=m===1?0:1-oe(g,.15,2.2),A=Mt(g,m)+.3*_,q=y+.19*Math.sin(b+g*1.12)+.13*(s()-.5),S=yt(g,m)+A*q+k*(.068+.042*s()),R=z.x+T*z.u-S*z.v,F=z.z+T*z.v+S*z.u;u(R,F,z.u,z.v,(i?.72:1)*(1-oe(g,x-.85,x))),k=-k}}}let f=new Uint8Array(o.length);for(let m=0;m<o.length;m+=2)o[m+1]&&(f[m]=Math.round(255*(1-Math.exp(-.154*o[m]))),f[m+1]=Math.round(255*(1-Math.exp(-.027*o[m+1]))));for(let m=Math.floor((11-pt)/W);m<nt;m++){let l=pt+(m+.5)*W;for(let a=Math.floor((9-at)/W);a<(12-at)/W;a++){let r=at+(a+.5)*W,p=Qt(r,l);if(!p)continue;let n=2*(m*U+a);f[n]=Math.max(f[n],Math.round(255*.73*p)),f[n+1]=Math.max(f[n+1],Math.round(255*.84*Math.sqrt(p)))}}o=null;let c=new vt(f,U,nt,Nt);c.minFilter=c.magFilter=mt,c.needsUpdate=!0;let w=new rt(at,pt,W*U,W*nt);function v(m,l,a=0){let r=(m-at)/W-.5,p=(l-pt)/W-.5,n=Math.floor(r),h=Math.floor(p);if(n<0||h<0||n>=U-1||h>=nt-1)return 0;let i=(h*U+n)*2+a,y=i+2*U;return((f[i]*(1-r+n)+f[i+2]*(r-n))*(1-p+h)+(f[y]*(1-r+n)+f[y+2]*(r-n))*(p-h))/255}return{texture:c,frame:w,sample:v}}var Ze=bt.has("ground"),se=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],ne=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],ae=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function ke(t,{N:e,x0:s,z0:o,cw:u,ch:f}){let w=7.839999999999999;for(let v of[se,ae,ne])for(let m=1;m<v.length;m++){let[l,a]=v[m-1],[r,p]=v[m],n=r-l,h=p-a,i=n*n+h*h,y=Math.max(0,Math.floor((Math.min(l,r)-2.8-s)/u)),b=Math.min(e-1,Math.ceil((Math.max(l,r)+2.8-s)/u)),M=Math.max(0,Math.floor((Math.min(a,p)-2.8-o)/f)),k=Math.min(e-1,Math.ceil((Math.max(a,p)+2.8-o)/f));for(let d=M;d<=k;d++){let x=o+d*f-a;for(let g=y;g<=b;g++){let z=s+g*u-l,T=Math.max(0,Math.min(1,(z*n+x*h)/i)),_=z-T*n,A=x-T*h,q=_*_+A*A;if(q>=w)continue;let S=(d*e+g)*4;t[S]=Math.max(t[S],Math.round(255*(1-it(1.6,2.8,Math.sqrt(q)))))}}}}var it=(t,e,s)=>{let o=Math.min(Math.max((s-t)/(e-t),0),1);return o*o*(3-2*o)};function ze(t,e){let s=Math.sin(t*127.1+e*311.7)*43758.5453;return s-Math.floor(s)}function St(t,e,s,o=0,u=0){let{N:f,x0:c,z0:w,cw:v,ch:m}=t;function l(n,h,i,y){let b=new Int32Array(f),M=new Float64Array(f),k=Math.floor(n*i+y);for(let d=0;d<f;d++){let x=(n+d*h)*i+y,g=Math.floor(x),z=x-g;b[d]=g-k,M[d]=z*z*(3-2*z)}return{first:k,index:b,weight:M,n:b[f-1]+2}}let a=l(c,v,e,o),r=l(w,m,s,u),p=new Float64Array(a.n*r.n);for(let n=0;n<r.n;n++)for(let h=0;h<a.n;h++)p[h+n*a.n]=ze(a.first+h,r.first+n);return(n,h)=>{let i=a.index[n]+r.index[h]*a.n,y=a.weight[n],b=r.weight[h],M=p[i]*(1-y)+p[i+1]*y,k=p[i+a.n]*(1-y)+p[i+a.n+1]*y;return M*(1-b)+k*b}}function _e({N:t,cw:e,ch:s,h:o},u,f,c){let w=(e+s)*.25,v=Math.max(e,s);for(let m=0,l=0;m<t;m++)for(let a=0;a<t;a++,l++){let r=c[l]-f[l],p=Math.abs(r),n=r-Math.sign(r)*Math.min(w,p*.5);if(p<2*v&&a>0&&a<t-1&&m>0&&m<t-1){let h=(o[l+1]-o[l-1])/(2*e),i=(o[l+t]-o[l-t])/(2*s),y=Math.sqrt(h*h+i*i);if(y>.001){let b=Math.max(-p,Math.min(p,(u-o[l])/y));n+=(b-n)*(1-it(v,2*v,p))}}c[l]=Math.max(-8,Math.min(8,n))}return c}function Je(t,e=.02,s={}){let{N:o,x0:u,z0:f,cw:c,ch:w,h:v}=t,m=Math.hypot(c,w),l=d=>{let x=new Float32Array(o*o);for(let g=0;g<o*o;g++)x[g]=d(g)?1e9:0;for(let g=0;g<o;g++)for(let z=0;z<o;z++){let T=g*o+z;if(!x[T])continue;let _=x[T];z>0&&(_=Math.min(_,x[T-1]+c)),g>0&&(_=Math.min(_,x[T-o]+w),z>0&&(_=Math.min(_,x[T-o-1]+m)),z<o-1&&(_=Math.min(_,x[T-o+1]+m))),x[T]=_}for(let g=o-1;g>=0;g--)for(let z=o-1;z>=0;z--){let T=g*o+z;if(!x[T])continue;let _=x[T];z<o-1&&(_=Math.min(_,x[T+1]+c)),g<o-1&&(_=Math.min(_,x[T+o]+w),z<o-1&&(_=Math.min(_,x[T+o+1]+m)),z>0&&(_=Math.min(_,x[T+o-1]+m))),x[T]=_}return x},a=l(d=>v[d]>e),r=l(d=>!(v[d]>e)),p=_e(t,e,a,r),n=new Uint8Array(o*o*4);ke(n,t);let h=St(t,.075,.15,1.3,2.1),i=St(t,.17,.3,5,9),y=bt.has("band")?St(t,.3,.3):null;for(let d=0;d<o;d++)for(let x=0;x<o;x++){let g=d*o+x,z=u+x*c,T=f+d*w,_=Math.max(x-1,0),A=Math.min(x+1,o-1),q=Math.max(d-1,0),S=Math.min(d+1,o-1),R=(v[d*o+A]-v[d*o+_])/((A-_)*c),F=(v[S*o+x]-v[q*o+x])/((S-q)*w),H=Math.sqrt(R*R+1+F*F),I=(-R*.84+.242-F*.485)/H,j=Math.min(Math.max(1+.85*(I/.242-1),.75),1.3),C=.62*(h(x,d)-.5)+.38*(i(x,d)-.5);if(C=Math.tanh(4*C)*.5,j*=1+.3*C,y){let B=Math.hypot(15.3,5.4),$=((z-11.5)*15.3+(T- -7.7)*5.4)/(B*B),K=-5.4/B,Z=15.3/B,Y=(z-11.5)*K+(T- -7.7)*Z+2.5*(y(x,d)-.5),de=it(-1,1.5,Y)*(1-it(4,14,Y))*it(-.1,.1,$)*(1-it(.92,1.12,$));j*=1-.52*de}let X=Math.min(1,Math.max(0,.5+(j-1)/.84));n[g*4+1]=Math.round(Math.min(a[g]/6,1)*255),n[g*4+2]=Math.round(X*255),n[g*4+3]=Math.round((.5+p[g]/16)*255)}let b=new vt(n,o,o,Wt,Bt);b.magFilter=mt,b.minFilter=mt,b.generateMipmaps=!1,b.wrapS=b.wrapT=Dt,b.flipY=!1,b.needsUpdate=!0;let M=new rt(u-.5*c,f-.5*w,o*c,o*w),k=re([kt,zt,_t]);return{tex:b,wear:k,uniforms:{uTurf:{value:null},uBedTile:Vt.bed,uTread:{value:k.texture},uTreadFrame:{value:k.frame},uTreeFoot:{value:new xt(s.trunk?.[0]??-1e3,s.trunk?.[2]??-1e3)},uStoneFrame:{value:new rt},uStoneHalf:{value:new xt},uHomeFrame:{value:new rt},uHomeHalf:{value:new xt},uGround:{value:b},uGroundBox:{value:M}}}}function At(t){let e=[];for(let s=0;s+1<t.length;s++){let o=t[Math.max(s-1,0)],u=t[s],f=t[s+1],c=t[Math.min(s+2,t.length-1)],w=Math.max(1,Math.ceil(Math.hypot(f[0]-u[0],f[1]-u[1])/.8));for(let v=0;v<w;v++){let m=v/w,l=m*m,a=l*m;e.push([0,1].map(r=>.5*(2*u[r]+(-o[r]+f[r])*m+(2*o[r]-5*u[r]+4*f[r]-c[r])*l+(-o[r]+3*u[r]-3*f[r]+c[r])*a)))}}return e.push(t[t.length-1]),e}var Et=t=>t.slice(1).reduce((e,s,o)=>e+Math.hypot(s[0]-t[o][0],s[1]-t[o][1]),0),kt=At(se),zt=At(ae),_t=At(ne),Qe=Et(kt),to=Et(zt),eo=Et(_t),oo=ee,ro=gt+`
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
vec3 turfSod(vec3 c,vec2 p,float worn,float w){
  float d=distance(cameraPosition.xz,p),k=(1.-smoothstep(4.,10.,d))*(1.-smoothstep(.55,.90,worn));
  if(k<.01)return c;
  float v=max(sodLay(vec2(.92*p.x-.39*p.y,.39*p.x+.92*p.y)/.050,.05+w/.050),max(.80*sodLay(vec2(.62*p.x+.78*p.y,-.78*p.x+.62*p.y)/.036+7.3,.05+w/.036),.55*sodLay(vec2(-.35*p.x+.94*p.y,-.94*p.x-.35*p.y)/.068+3.1,.05+w/.068)));
  k*=1.-smoothstep(.008,.026,w);

  float bare=smoothstep(.06,.30,worn);
  return c*mix(vec3(1.),mix(mix(vec3(.60,.70,.72),vec3(.36,.56,.46),bare),mix(vec3(1.62,1.46,1.02),vec3(1.70,1.86,1.25),bare),v),k);
}
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  c=turfSod(c,p,worn,pixel);
  vec2 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).rg;
  float under=smoothstep(.0,.40,lawn.g)*smoothstep(.045,.20,lawn.r)*(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)))*(1.-.72*smoothstep(.06,.34,worn));
  return c*mix(vec3(1.),vec3(.50,.60,.62),under);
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
  float r=dot(d,d);
  float dark=.5*(1.-smoothstep(.0,.008,r))+.29*(1.-smoothstep(.0003,.095,r));
  return c*(1.-dark*vec3(.96,1.,.83));
}

float earthLaid=0., earthSun=1.;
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

  float calm=(1.-smoothstep(.040,.150,footprint))*(1.-smoothstep(26.,44.,length(cameraPosition.xz-xz)));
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


  if(calm>.01){
    vec2 ray=vec2(.866,.500);


    vec2 q=xz+.10*vec2(gpNoise(xz*4.3),gpNoise(xz*4.3+17.));
    float skin=dirtSkin(q)+.20*(dust-.5)+.10*(crumbs.r-.5)+.07*(crumbs.g-.5), worn=smoothstep(.50-line,.50+line,skin), hollow=1.-smoothstep(.335-line,.335+line,skin);
    vec3 laid=mix(vec3(.600,.375,.180),vec3(.795,.530,.258),worn)*(1.-.15*hollow)*(.90+.20*wash.r+.12*(crumbs.g-.5));
    laid*=1.+clamp(5.5*(dirtSkin(q-ray*.022)-dirtSkin(q+ray*.022)),-.13,.13)*mix(.25,1.,earthSun)*(1.-smoothstep(.0,.16,abs(skin-.50)));
    e=mix(e,laid,.88*calm*smoothstep(.25,.75,soil));
    float dent=gpNoise((xz+ray*.05)*5.3)-gpNoise((xz-ray*.05)*5.3)+.6*(gpNoise((xz+ray*.03)*11.7+3.)-gpNoise((xz-ray*.03)*11.7+3.));
    e*=1.+nearDirt*soil*clamp(-.42*dent*dust,-.20,.20)*mix(.25,1.,earthSun);
  }
  e*=mix(vec3(1.),vec3(.58,.60,.72),.80*lip);

  float across=smoothstep(50.,105.,length(cameraPosition.xz-xz));
  earthLaid=soil*(1.-across);
  return mix(turf,e*mix(vec3(1.),vec3(.60,.62,.50),across),soil*(1.-.30*across));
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
`;var{abs:ct,min:E,max:Q,sqrt:ie}=Math,Te={x:2.229,z:1.014,w:1.4,d:.62},Tt=Te;function L(t,e,s,o){let u=Q(ct(t)-s,0),f=Q(ct(e)-o,0);return ie(u*u+f*f)}function qe(t,e){let{x:[s,o],z:[u,f]}=Ut,c=L(t-(s+o)*.5,e-(u+f)*.5,(o-s)*.5,(f-u)*.5),w=L(t-Tt.x,e-Tt.z,Tt.w*.5+.045,Tt.d*.5+.048),v=L(t-1.466,e+8.19,.94,.54),m=.048+L(t-1.466,e+8.708,1.036,.298),l=E(ct(t+1.921),ct(t-5.838)),a=.074+L(l,e-.927,.524,.208);return E(c,w,v,m,a)}function Rt(t,e,s,o){if(!o||t<-9||t>-2||s<-11||s>-5)return 0;let u=o[0]*t+o[8]*s+o[12]-1.466,f=o[2]*t+o[10]*s+o[14]+8.38,c=E(1,L(u,f,1.04,.485)/.53);return E(0,.026-(e+o[13]))*(1-c*c*(3-2*c))}function io(t,e,s,o,u,f,c,w){if(e>=.6)return Rt(t,e,s,o);let v=u(t,s);if(v>=.25)return 0;let m=v-e,l=E(1,(.25-v)/.1),a=l*l*(3-2*l);if(f){let r=1-.54*a;for(let p=c;p<c+2;p++){let n=f.getX(p),h=f.getZ(p),i=f.getY(p);(n*w.x)**2+(h*w.z)**2>.11**2||f.setXYZ(p,n*r,i+E(0,-.016/w.y-i)*a,h*r)}}return(m-Q(.012,E(.023,m)))*a}function Se(t,e,s,o){let u=1/0;if(s&&t>-16&&t<14&&e>-19&&e<14&&(u=qe(s[0]*t+s[8]*e+s[12],s[2]*t+s[10]*e+s[14])),e>6&&e<22&&t>4&&t<17&&(u=E(u,.96*Q(0,Jt(t,e)))),e<-10&&t<0&&t>-17){let f=t+7.86,c=e+19.78;u=E(u,L(.849*f+.529*c,.529*f-.849*c,.622,2.778))}if(t>18&&t<35&&e>-10&&e<6){let f=t-26.71,c=e+2.185,w=ct(.788*f+.6157*c),v=ct(.6157*f-.788*c);u=E(u,L(w-.882,v-.338,.112,.111),.249+L(w,v,.954,.37))}if(t>2&&t<21&&e>-15&&e<0&&(u=E(u,L(t-8.956,e+8.255,.109,.105),L(t-14.102,e+7.162,.109,.105))),o&&t>34){let f=t-o.x,c=e-o.z;u=E(u,L(f,c,.27,.75),L(f-o.rug.f,c-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),L(f-o.creel.f,c-o.creel.r,.34,.34))}return u}function Ae(t,e){return .5+.31*Math.sin(2.32*t+2.83*e+.41*Math.sin(1.1*e-.3*t))+.19*Math.sin(4.17*t-5.16*e)}function co(t,e,s,o,u){let f=t.attributes.position,c=t.attributes._height??t.attributes._height4,w=o?.tex?.image,v=o?.uniforms.uGroundBox.value,m=w?.data,l=w?.width,a=w?.height,r=e.x,p=e.z;return(n,h,i,y,b,M=0)=>{let k=Se(n,i,s,u),d=1/0;if(m&&h<.6){let S=(n-v.x)*l/v.z-1,R=(i-v.y)*a/v.w-1,F=Math.floor(S),H=Math.floor(R),I=S-F,j=R-H;if(F>=0&&F<l-1&&H>=0&&H<a-1){let C=4*(F+H*l)+3,X=C+4*l,et=m[C]+(m[C+4]-m[C])*I,ot=m[X]+(m[X+4]-m[X])*I,P=8-(et+(ot-et)*j)*(16/255);if(P<2.3){if(P<.044)return 0;let D=Xt(n,i),N=Ae(n,i),V=.075+.403*D-(.6-.36*D)*N,B=P-V;if(B<.133)return 0;k=E(k,B*(.85+.15*E(1,B/.75))),d=.22+.205*N+.54*P}else k=E(k,P)}}if(k<.035)return 0;if(k>5.84||(k-.39)*M>.68)return 32767;let x=0,g=0;for(let S=y;S<y+b;S++){let R=f.getX(S)*r,F=f.getZ(S)*p;x=Q(x,R*R+F*F),g=Q(g,c.getX(S))}let z=ie(x),T=.367*g,_=k-.022,A=z+T,q=_<A?_/A:(_-T)/Q(1e-4,z);return d<1/0&&(g>d&&(q=E(q,d/g)),g*E(1,q)<.115)||q<.081?0:E(32767,Math.floor(q*(32767/8)))}}var{sin:ft,cos:lt,PI:Ft,abs:ce,max:ut,sqrt:fe}=Math,Ee=2*Ft,Re=(t,e=.04)=>.5*(t+fe(t*t+e));function le({lobes:t,deep:e,lean:s=0,off:o,big:u}){let f=u?[0,1,2,3].map(c=>{let w=t[0]+c*1.62+.5*ft(t[1]+c*2),v=c?.16+.34*ce(ft(t[2]+c*1.7)):.93,m=fe(1-v*v);return[m*lt(w),v,m*ft(w),(c?.84:.93)+.08*ft(t[1]*3+c*2.3)]}):[];return(c,w)=>{let v=lt(w),m=ft(w),l=u?.86:.92,a=ut(0,v)**l,r=1+e[0]*.7*lt(2*c+t[0])+.5*e[1]*lt(3*c+t[1]+m)+(u?e[2]*.5*lt(5*c+t[2]+2*m):0),p=a*lt(c)*r+o[0]*.6*ut(0,m)*(1-ut(0,m)**3),n=Math.sign(m)*ce(m)**l,h=a*ft(c)*r+o[1]*.6*ut(0,m)*(1-ut(0,m)**3);for(let[i,y,b,M]of f){let k=Re(p*i+n*y+h*b-M)*.8;p-=i*k,n-=y*k,h-=b*k}return[p,n*(1+s*p*.55),h]}}function me(t,e,s,o,u,f,c=1){let w=(l,a,r)=>u(...t(l,a),r);for(let l=0;l<s;l++)for(let a=0;a<e;a++)w((a+l%2*.5)/e*Ee,-.34+(Ft/2+.34)*(l/s)**c,l);w(0,Ft/2,s);for(let l=0;l+1<s;l++)for(let a=0;a<e;a++){let r=(a+1)%e,p=o+l*e;l%2?f.push(p+a,p+e+a,p+e+r,p+a,p+e+r,p+r):f.push(p+a,p+e+a,p+r,p+r,p+e+a,p+e+r)}let v=o+(s-1)*e,m=o+s*e;for(let l=0;l<e;l++)f.push(v+l,m,v+(l+1)%e)}var he=`
float wsHash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wsNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); vec2 e = vec2(0., 1.);
  return mix(mix(mix(wsHash(i), wsHash(i + e.yxx), u.x), mix(wsHash(i + e.xyx), wsHash(i + e.yyx), u.x), u.y), mix(mix(wsHash(i + e.xxy), wsHash(i + e.yxy), u.x), mix(wsHash(i + e.xyy), wsHash(i + 1.), u.x), u.y), u.z); }

vec4 wornRock(vec3 tone, vec3 p, vec3 n, vec3 m, float sea) {
  float px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0009, .0030, px), up = m.y, rock = fract(m.x * 7.31), id = m.x * 91.; vec3 q = p + id;
  float cloud = wsNoise(q * 9.), mid = near > 0. ? wsNoise(q * 38.) : .5, fine = close > 0. ? wsNoise(q * 210.) : .5;
  vec3 c = tone * (.80 + .40 * cloud);
  if (rock < .40) {
    float grain = near > 0. ? wsNoise(q * 95.) : .5, mica = close > 0. ? wsNoise(q * 330. + 7.) : .5; c *= 1. + near * .42 * (grain - .5) + close * .22 * (fine - .5); c = mix(c, c * .50, close * smoothstep(.62, .84, mica) * .7); c = mix(c, c * 1.18 + .03, close * smoothstep(.66, .86, fine) * .6);
  } else if (rock < .74) {
    vec3 lie = normalize(vec3(sin(id), 1.6, cos(id * 1.7))); float d = dot(q, lie) + .010 * cloud + .003 * mid, bed = d * 48. + 3.2 * wsNoise(vec3(d * 17., id, 2.)); float soft_ = clamp(px * 62., .08, 1.);
    float line = smoothstep(.5 - soft_, .5 + soft_, abs(fract(bed) * 2. - 1.)) * wsHash(vec3(floor(bed + .5), 3., 9.)); c *= 1. - .34 * line * (1. - smoothstep(.35, .9, px * 62.)); c *= 1. + near * .16 * (mid - .5);
  } else {
    c *= vec3(.74, .76, .80) * (1. + near * .22 * (mid - .5)); vec3 lie = normalize(vec3(cos(id * 2.3), .8, sin(id * 1.3))); float d = abs(dot(q, lie) * 7. + .22 * cloud + .05 * mid - floor(dot(q, lie) * 7. + .22 * cloud + .05 * mid) - .5);
    float wide = .004 + .026 * wsNoise(q * 5. + 11.) * wsNoise(q * 23. + 4.) * 2.;
    c = mix(c, vec3(.66, .62, .55), (1. - smoothstep(wide * .6, wide + px * 7., d)) * .8 * step(.38, fract(m.x * 23.7)));
  }
  c *= 1. - close * .20 * smoothstep(.34, .20, wsNoise(q * 118. + 2.)) + close * .10 * (fine - .5);

  float dry = p.y - sea, high = smoothstep(.07, .14, dry) * smoothstep(.12, .17, m.z) * smoothstep(.25, .8, n.y);
  if (high > 0.) { vec3 w = q + .030 * vec3(mid, cloud, 1. - mid); float patch_ = .72 * wsNoise(w * 17.) + .46 * wsNoise(w * 53. + 5.) + .16 * (fine - .5), yolk = step(.66, wsNoise(q * 6. + 3.)); c = mix(c, mix(vec3(.40, .43, .33), vec3(.52, .34, .09), yolk) * (.78 + .44 * mid), high * smoothstep(.72, .80 + px * 21., patch_) * .72); }

  float edge = dry + .010 * (cloud - .5), reach = min(.026, m.z * .22), wet = 1. - smoothstep(reach * .75, reach * 1.35, edge), tide = smoothstep(reach * 1.2, reach * 1.6, edge) * (1. - smoothstep(reach * 1.7, reach * 2.6, edge)); c *= 1. + .20 * tide * near;
  return vec4(c, wet);
}
vec3 wornStone(vec3 tone, vec3 p, vec3 n, vec3 eye, vec3 m, float sea) {
  vec4 rock = wornRock(tone, p, n, m, sea); float wet = rock.w, dry = p.y - sea, reach = min(.026, m.z * .22);

  vec3 sun = vec3(.840, .242, .485); float lit = (.52 + .34 * n.y + .60 * smoothstep(-.10, 1., dot(n, sun))) * (.46 + .54 * smoothstep(-.22, .34, m.y));

  vec3 c = mix(rock.rgb, rock.rgb * vec3(.44, .47, .52), wet) * lit * (.62 + .38 * smoothstep(-.004, reach * .8, dry)); vec3 look = normalize(eye - p), mid_ = normalize(look + sun); float sheen = pow(max(dot(n, mid_), 0.), 40.) * .22 + .08 * pow(1. - max(dot(n, look), 0.), 4.);
  return c + wet * sheen * vec3(1., .86, .66);
}
`;var{smoothstep:tt}=dt,Ht=[];for(let[t,e]of[kt,zt,_t].entries()){let s=0;for(let o=1;o<e.length;o++){let[u,f]=e[o-1],c=e[o][0]-u,w=e[o][1]-f,v=Math.hypot(c,w);Ht.push({x:u,z:f,along:s,route:t,len:v,u:c/v,v:w/v}),s+=v}}function ue(t,e){let s=e===1?1:tt(t,1.14,2.4),o=e===0?tt(t,13,16):e===1?tt(t,14,16):tt(t,10,12);return s*(1-o)}function Fe(t,e){let s=2,o,u,f;for(let a of Ht){let r=t-a.x,p=e-a.z;if(Math.abs(r)>2||Math.abs(p)>2)continue;let n=r*a.u+p*a.v,h=p*a.u-r*a.v,i=Math.max(0,Math.min(n,a.len)),y=(n-i)**2+h*h;y>=s||(s=y,o=a,u=i,f=h)}if(!o)return 0;let c=o.route,w=o.along+u,v=Math.abs((f<0?-1:1)*Math.sqrt(s)-yt(w,c))/Mt(w,c),m=1-tt(v,.22,1.13),l=tt(v,.75,1.16)*(1-tt(v,1.16,1.86));return ue(w,c)*(-.072*m+l*(.023+.012*Math.sin(w*4.3)))}function He(t,e,s,o){t.updateWorldMatrix(!0,!1);let u=t.geometry,f=u.attributes.position,c=u.index.array,w=t.matrixWorld,v=new J(0,1,0).transformDirection(w),m=new J().setFromMatrixScale(w);if(v.y<.999)throw Error("Expected upright island");let l=new Float32Array(f.count*3),a=new Uint8Array(f.count),r=new J,p=new Map;for(let n=0;n<f.count;n++){if(r.fromBufferAttribute(f,n).applyMatrix4(w),r.y<.09&&r.y>-.04){let h=jt(s,r.x,r.y,r.z,o);h!==r.y&&(f.setY(n,f.getY(n)+(h-r.y)/m.y),r.y=h)}if(r.x>-12&&r.x<28&&r.z>-19&&r.z<16&&r.y>.14){let h=Fe(r.x,r.z)+Rt(r.x,r.y,r.z,e);h!==0&&(f.setY(n,f.getY(n)+h/m.y),r.y+=h,a[n]=1)}s&&r.y<.17&&r.y>-.058&&(r.z>13&&r.z<18&&r.x>8&&r.x<14||r.z<-16&&r.z>-21&&r.x>-11&&r.x<-6)&&(a[n]=1),r.toArray(l,n*3)}f.needsUpdate=!0;for(let n=0;n<c.length;n+=3){if(!(a[c[n]]||a[c[n+1]]||a[c[n+2]]))continue;let h=3*c[n],i=3*c[n+1],y=3*c[n+2],b=l[h],M=l[h+2],k=l[i]-b,d=l[i+2]-M,x=l[y]-b,g=l[y+2]-M,z=k*g-d*x;if(Math.abs(z)<1e-7)continue;let T={i:h,j:i,l:y,x:b,z:M,u:k,v:d,a:x,b:g,det:z};for(let _=Math.floor(b+Math.min(0,k,x));_<=b+Math.max(0,k,x);_++)for(let A=Math.floor(M+Math.min(0,d,g));A<=M+Math.max(0,d,g);A++){let q=128*_+A;p.has(q)||p.set(q,[]),p.get(q).push(T)}}return(n,h)=>{for(let i of p.get(Math.floor(n)*128+Math.floor(h))||[]){let y=n-i.x,b=h-i.z,M=(y*i.b-b*i.a)/i.det,k=(b*i.u-y*i.v)/i.det;if(M>=-1e-5&&k>=-1e-5&&M+k<=1.00001){let d=l[i.i+1],x=l[i.j+1]-d,g=l[i.l+1]-d;return{y:d+M*x+k*g,sx:(x*i.b-g*i.v)/i.det,sz:(g*i.u-x*i.a)/i.det}}}}}function pe([t,e,s],o){let u=Math.atan2(s,t),f=1+.075*Math.cos(3*u+o)+.035*Math.cos(5*u+2.3*o);return[t*f,e>0?e**.34*(1+.1*Math.sin(2.1*t+o)*Math.cos(1.7*s-o)):e,s*f]}function Le(t,e=.022){let s=0;for(let o of[.12,.35,.7])for(let u=0;u<16;u++)s=Math.max(s,t(u/16*2*Math.PI,o)+.007);return Math.min(e,s)}function go(t,e,s,o){let u=He(t,e,s,o),f=1366,c=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,w=[],v=[],m=[],l=[],a=[],r=new Ct,p=0;function n(M,k,d,x,g,z,T,_=!1,A=!1){let q=u(M,k);if(!q||Math.abs(q.sx)+Math.abs(q.sz)>.65)return;r.set(T);let S=Math.cos(g),R=Math.sin(g);for(let D=0,N=1+5*(d>.12?9:6);D<N;D++)c();if(A)return;let F=Math.imul(Math.round(M*991),73856093)^Math.imul(Math.round(k*991),19349663)|1,H=()=>(F=Math.imul(F,1664525)+1013904223>>>0)/4294967296,I=d>.12,j=I?22:d>=.049?13:7,C=I?6:d>=.049?4:2,X=w.length/3,et=++p*.618034%1,ot=le({lobes:[H()*6.28,H()*6.28,H()*6.28],deep:[.05+.09*H(),.03+.05*H(),.04*H()],lean:(H()-.5)*.5,off:[(H()-.5)*.3,(H()-.5)*.3],big:I}),P=6.28*et;_&&(q.y+=Le((D,N)=>{let[V,B,$]=pe(ot(D,N),P),K=S*d*V-R*x*$,Z=R*d*V+S*x*$,Y=u(M+K,k+Z);return Y?Y.y-(q.y+q.sx*K+q.sz*Z+z*B):-1})),me(_?(D,N)=>pe(ot(D,N),P):ot,j,C,X,(D,N,V,B)=>{let $=S*d*D-R*x*V,K=R*d*D+S*x*V,Z=q.y+q.sx*$+q.sz*K,Y=B===0?u(M+$,k+K):null;w.push(M+$,Y?Math.min(Y.y,Z)-.012-.05*d:Z+z*N,k+K),v.push(r.r,r.g,r.b),l.push(_?-d:d),a.push(et,_?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(B/C)**.62)):N)},m,_?.62:1)}let h=[11310198,12493958,12034437,9865077,14401427,11702640];for(let M of Ht){let k=c()*M.len,d=M.along+k,x=M.route;if(ue(d,x)<.78||c()<.25)continue;let g=c()<.5?-1:1,z=.62+c()*.51,T=yt(d,x)+g*Mt(d,x)*z,_=M.x+M.u*k-M.v*T,A=M.z+M.v*k+M.u*T,q=Math.atan2(M.v,M.u),S=c()<.39?.122+c()*.1:.052+c()*.05;n(_,A,S*1.12,S*(.8+.26*c()),q+c()*2-1,.009+.055*S,h[Math.floor(c()*5)],!0,S>.12&&z>1)}let i=new Pt;i.setAttribute("position",new ht(w,3)),i.setAttribute("color",new ht(v,3)),i.setAttribute("girth",new ht(l,1)),i.setAttribute("worn",new ht(a,2)),i.setIndex(m),i.computeVertexNormals();let y=new $t(i,new Ot({vertexColors:!0,side:Lt}));y.name="path_shale";let b=y.material;return b.customProgramCacheKey=()=>"worn-path-v761",b.onBeforeCompile=M=>{M.uniforms.uGardenBrush=It(),M.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),M.fragmentShader=gt+`varying vec3 vWorn,vWornAt,vWornN;
`+he+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn.z<0.?vec3(vWorn.x,.9,-vWorn.z):vWorn,${Number.isFinite(o)?o.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."}));
      if(vWorn.z<0.)dust=0.;
      rock=mix(rock,vec3(.52,.37,.19)*(.7+.5*wash.g),.62*dust);


      if(vWorn.z<0.){
        vec3 n_=normalize(vWornN); float to=dot(n_.xz,vec2(.866,.500))/max(length(n_.xz),.05)*smoothstep(.02,.22,length(n_.xz)), away=smoothstep(.25,-.65,to), in_=vWorn.y+mix(.03,.12,away)*(wash.r-.5);
        float seam=(1.-smoothstep(.02,mix(.07,.17,away),in_))*mix(.42,.72,away), lip=smoothstep(.05,.14,in_)*(1.-smoothstep(.16,.44,in_)), id_=vWorn.x*61.;
        float broad=wsNoise(vec3(vWornAt.xz*13.,id_)), hollow=smoothstep(.40,.74,broad*.62+wash.b*.42), grown=smoothstep(.70,.78,wsNoise(vec3(vWornAt.xz*46.,id_+4.))*.62+broad*.42);
        rock=rock*mix(vec3(1.05,.98,.88),vec3(1.14,1.02,.80),fract(vWorn.x*5.7))*(.84+.34*broad);
        rock=mix(rock,vec3(.50,.375,.225)*(.74+.52*wash.g),.30+.45*hollow*smoothstep(.1,.5,in_));
        rock=mix(rock,vec3(.335,.350,.235)*(.8+.4*wash.g),.55*grown*smoothstep(.16,.40,in_)*step(.45,fract(vWorn.x*9.1)));
        rock*=1.+lip*mix(.06,-.10,away)-.20*(1.-away)*(1.-smoothstep(.04,.16,in_)); rock=mix(rock,rock*vec3(1.08,.98,.78),(1.-smoothstep(.2,.5,in_))*(1.-away));
        rock*=mix(vec3(1.04,.99,.86),vec3(1.24,1.21,1.12),smoothstep(.16,.42,in_)); { float v=dot(rock,vec3(.2126,.7152,.0722)); rock*=(min(v,.25)+.30*max(0.,v-.25))/max(v,.01); }
        rock=mix(rock,vec3(.215,.140,.074),seam);
      }

      diffuseColor.rgb=mix(rock,rock*(vWorn.z<0.?vec3(1.58,1.36,1.08):vec3(1.42,1.30,1.10))+vec3(.030,.024,.014)*step(0.,vWorn.z),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})),k=vWorn.z<0.?1.:clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},y}export{wt as a,De as b,Be as c,Xt as d,Ne as e,st as f,we as g,be as h,Ge as i,Ce as j,Pe as k,bt as l,yt as m,Mt as n,Ze as o,Je as p,kt as q,zt as r,_t as s,oo as t,ro as u,he as v,Te as w,Rt as x,io as y,Se as z,Ae as A,co as B,Fe as C,go as D};
