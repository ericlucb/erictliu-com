import{i as rt}from"./chunk-UVQSF2E7.js";import{a as st}from"./chunk-3P6HR4XO.js";import{A as tt,E as et,G as ot,Xa as K,ea as at,fa as $,ja as F,s as Z,x as O}from"./chunk-2KHC4XDT.js";var kt=t=>Math.min(1,Math.max(0,t));function D(t){let o=kt(t);return o*o*(3-2*o)}function Ut(t,o,a,e,z=.02){let h=a-z;if(!t||h<-.05||h>.055)return a;let w=(o-t.x0)/t.cw-.5,k=(e-t.z0)/t.ch-.5,g=Math.floor(w),r=Math.floor(k),f=t.N;if(g<2||g>=f-3||r<2||r>=f-3)return a;let c=w-g,s=k-r,v=0;for(let p=0,x=g-2+f*(r-2);p<6;p++,x+=f){let b=p===0?1-s:p===1?4-3*s:p===2?6-2*s:p===3?4+2*s:p===4?1+3*s:s,d=t.h;v+=b*((1-c)*d[x]+(4-3*c)*d[x+1]+(6-2*c)*d[x+2]+(4+2*c)*d[x+3]+(1+3*c)*d[x+4]+c*d[x+5])}let n=v/256-a;return a+Math.max(-.011,Math.min(.011,n))*D((.054-h)/.035)*D((h+.05)/.031)*D((.036-Math.abs(n))/.02)}function $t(t,o){let a=Math.sqrt(Math.min((t-10.75)**2+(o-15.08)**2,(t+8.9)**2+(o+18.1)**2)),e=.57*Math.sin(.63*t+.42*o)+.43*Math.sin(1.37*o-.89*t+1.6);return 1-D((a-1.16)/1.81)*(1-.68*D((e-.22)/.69))}function nt(t,o){let a=D((o-13.55)/1.67),e=10.6-.29*D((o-11.45)/2.75)+.06*a;return Math.abs(t-e)-(.27+.13*a)}function Kt(t,o){return Math.max(11.85-o,o-15.66,nt(t,o))}function zt(t,o){let a=t<10.45?1.7:4.4,e=D((o-12.2)/.9);return nt(t,o)+e*(.085*Math.sin(2.7*o+a)+.045*Math.sin(6.1*o+2.3*a))-.4*D((o-14.05)/1.05)}function it(t,o){return D((o-11.65)/1.3)*D((15.7-o)/.45)*(1-D(zt(t,o)/.31))}function Vt(t){return .02+.0027*Math.sin(.89*t)+.00125*Math.sin(1.53*t+.52)+55e-5*Math.sin(.49*t+2.2)}var R={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},Tt=`
const vec2 pierCentre=vec2(${R.centre}), pierAxis=vec2(${R.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${R.end[0]}*pair,abs(q.y)-mix(${R.middle},${R.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${R.mooring}))*.76);
}
`,_t=Tt+`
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

float pierHollow(vec2 p){
  vec2 d=p-pierCentre,eye=cameraPosition.xz-pierCentre;
  if(dot(d,d)>10.24||dot(eye,eye)>72.)return 0.;
  vec2 q=pierFrame(d),foot=pierFoot(q);
  foot.x*=mix(1.,.64,step(1.26,abs(q.x)));
  float off=min(length(foot),mooringFoot(q)),wide=.205+.045*sin(q.x*23.+q.y*17.);
  return (.62*(1.-smoothstep(.080,wide,off))+.38*(1.-smoothstep(.086,.118,off)))*(1.-smoothstep(20.,72.,dot(eye,eye)));
}
`,ct=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,It=`${ct}float turfRim(vec2 q,float y,float some){
  float h=y-.02; if(h>.115)return 1.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 1.;
  float inset=mix(d,max(h*24.,0.),.36), lip=smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5);
  return smoothstep(.46,.60,lip+.10*(some-.5));
}
`,Wt=`
${_t}
uniform float uSea, uBankTime;
${ct}vec3 paintBank(vec3 c,vec3 p,float px){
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

  float stand=1.-smoothstep(9.,20.,distance(cameraPosition.xz,q)), rise=p.y-uSea, round_=atan(q.y+1.,q.x-10.)*25.; calm=mix(calm,.97,stand*step(.01,calm));
  if(calm>.01){
    float line=max(.022,px*2.2), skin=dirtSkin(q+.10*vec2(gpNoise(q*4.3),gpNoise(q*4.3+17.)))+.09*(pebble.r-.5);
    beach=mix(vec3(.590,.390,.196),vec3(.770,.540,.276),smoothstep(.50-line,.50+line,skin))*(.93+.14*pool.r);
    beach=mix(mix(vec3(.262,.214,.106),vec3(.352,.284,.140),smoothstep(.46-line,.46+line,skin)),beach,max(smoothstep(.10,.62,cove),.62*stand));
    float tide=.21+.10*(gpNoise(q*1.9)-.5)+.05*(pool.g-.5), damp_=1.-smoothstep(tide-.05-px,tide+.05+px,inset);
    damp_*=1.-stand; beach*=mix(vec3(1.),vec3(.64,.65,.66),damp_);

    float lip=smoothstep(-.27,.27,inset-reach+.16*(pool.r-.5))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5)+.045*(pebble.g-.5);
    float bare=lip;

    if(stand>.0&&lip>.14&&lip<.86)lip-=stand*(.44*max(sodLay(vec2(.81*q.x-.59*q.y,.59*q.x+.81*q.y)/.064+5.7,.05+px/.064),.8*sodLay(vec2(.45*q.x+.89*q.y,-.89*q.x+.45*q.y)/.049+2.9,.05+px/.049))-.19);
    float sward=smoothstep(.50-2.*line,.50+2.*line,lip), under=smoothstep(.22,.50,lip)*(1.-sward);
    beach*=1.-vec3(.30,.27,.30)*under*(1.-.6*damp_);
    if(stand>.0&&sward<.99&&bare>.06){

      float crumb=.5*gpNoise(q*9.)+.5*gpNoise(q*23.+3.), high=smoothstep(.36,.68,gpNoise(q*.95+13.))*(1.-smoothstep(.05,.22,dot(footTraffic(q),vec2(.5)))), face=high*smoothstep(-.10,.10,bare-mix(.42,.17,high)+.24*(crumb-.5));
      float hang=gpNoise(vec2(round_*13.+2.4*gpNoise(q*3.1),bare*5.)), root=(1.-smoothstep(.012,.050+1.2*px,abs(hang-.5)))*smoothstep(.15,.24,bare)*step(.42,gpNoise(q*1.7+21.));
      vec3 earth=mix(vec3(.200,.142,.078),vec3(.330,.232,.128),smoothstep(.38,.62,crumb))*(1.-.52*smoothstep(.28,.50,bare));
      beach=mix(beach,earth,stand*.90*face); beach=mix(beach,mix(vec3(.330,.225,.130),vec3(.120,.075,.045),step(.55,gpNoise(q*5.+2.))),stand*.62*root*high); }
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

  if(stand>.0&&rise<.043){ float under_=1.-smoothstep(-.007,.0005,rise), wet_=1.-smoothstep(.002,.034,rise+.016*(gpNoise(q*1.9)-.5)); shore*=1.-vec3(.40,.39,.36)*stand*wet_*(1.-under_); shore=mix(shore,vec3(.400,.352,.222)*(.90+.20*pool.r),stand*.92*under_); }
  c=shore*(1.-vec3(.48,.42,.34)*pierContact(q));
  float above=(p.y-uSea)*25.;
  float crest=sin(1.53*uBankTime+.52+.82*sin(.74*q.x-.57*q.y)+1.08*(pool.g-.5));
  float line=.021+.034*crest+.043*(pebble.r-.5);
  float film=1.-smoothstep(.0,.053+.50*px,abs(above-line));
  float flakes=smoothstep(.48,.84,pool.r+.34*crest+.47*(pebble.r-.5));
  float lap=1.-smoothstep(.0,.19,above), by=1.-smoothstep(9.,20.,distance(cameraPosition.xz,q));
  c=mix(c,vec3(.195,.241,.197),lap*.37*(1.-.86*by));
  c=mix(c,vec3(.81,.802,.697),(1.-by)*film*(.012+.28*flakes)/(1.+px*5.));


  if(by>.0&&abs(above+.05)<.21){
    float way=atan(q.y+1.,q.x-10.)*25., swell_=.5+.5*sin(.66*uBankTime-.80*way+3.*gpNoise(vec2(way*.45,3.)));
    float press=.58*gpNoise(vec2(way*1.1+3.,uBankTime*.10))+.42*gpNoise(vec2(way*3.1,uBankTime*.14+7.));
    float at_=above+.012-.040*swell_-.075*(gpNoise(q*2.6)-.5)-.030*(gpNoise(q*9.)-.5), wide=.012+.088*smoothstep(.34,.74,press)*(.45+.55*swell_);
    float gap=smoothstep(.36,.50,.55*gpNoise(vec2(way*5.2+11.,uBankTime*.12))+.45*press), hair=gpNoise(vec2(way*9.+5.,at_*46.+2.*press));
    float body=smoothstep(-wide,0.,at_); body*=mix(.45+.75*smoothstep(.25,.80,hair),1.,body);
    c=mix(c,vec3(.83,.82,.73),by*.58*gap*(.45+.55*swell_)*(.55+.45*smoothstep(.30,.65,press))*min(body,1.)*(1.-smoothstep(.004,.016+.4*px,at_)));
  }
  return c*(1.-vec3(.56,.52,.44)*pierHollow(q));
}
`;var Dt=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],St=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),V=new Set(Dt.filter(t=>!St.has(t))),pt=[...V].map(t=>{let o="LOOK_"+t.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var _=.05,S=800,H=720,B=-12,P=-20,{smoothstep:lt}=at;function Lt(t,o){return(o===2?.1:.16)*Math.sin(.38*t+o*2.1)+.05*Math.sin(t*1.05+.7)}function Nt(t,o){return o===1?.34+.07*Math.sin(t*.5+1):o===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}function mt(t){let o=367,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,e=new Float32Array(S*H*2);function z(r,f,c,s,v){let n=(r-B)/_-.5,p=(f-P)/_-.5;for(let x=Math.max(0,Math.ceil(p-11));x<=Math.min(H-1,p+11);x++)for(let b=Math.max(0,Math.ceil(n-11));b<=Math.min(S-1,n+11);b++){let d=(b-n)*_,T=(x-p)*_,q=d*c+T*s,m=T*c-d*s,i=1-q*q*20-m*m*64,l=1-q*q*3.45-m*m*5.4,u=2*(x*S+b);i>0&&(e[u]+=v*i*i),l>0&&(e[u+1]+=v*l*l)}}for(let[r,f]of t.entries()){let c=0,s=f.slice(1).map(([p,x],b)=>{let[d,T]=f[b],q=p-d,m=x-T,i=Math.hypot(q,m);return c+=i,{x:d,z:T,u:q/i,v:m/i,start:c-i,end:c}}),v=[132,48,138][r],n=[4.3,3.1,1.35][r];for(let p=0;p<v;p++){let x=p%9===0,b=(a()+a()+a()-1.5)*.78+(x?(p%2?1:-1)*1.13:0),d=6.283*a(),T=.51+.21*a(),q=p%2?1:-1,m=0,i=c-a()**2*n;for(let l=a()*T;l<i;l+=T+.11*(a()-.5)){for(;l>s[m].end;)m++;let u=s[m],M=l-u.start,y=r===1?0:1-lt(l,.15,2.2),L=Nt(l,r)+.3*y,N=b+.19*Math.sin(d+l*1.12)+.13*(a()-.5),E=Lt(l,r)+L*N+q*(.068+.042*a()),G=u.x+M*u.u-E*u.v,C=u.z+M*u.v+E*u.u;z(G,C,u.u,u.v,(x?.72:1)*(1-lt(l,i-.85,i))),q=-q}}}let h=new Uint8Array(e.length);for(let r=0;r<e.length;r+=2)e[r+1]&&(h[r]=Math.round(255*(1-Math.exp(-.154*e[r]))),h[r+1]=Math.round(255*(1-Math.exp(-.027*e[r+1]))));for(let r=Math.floor((11-P)/_);r<H;r++){let f=P+(r+.5)*_;for(let c=Math.floor((9-B)/_);c<(12-B)/_;c++){let s=B+(c+.5)*_,v=it(s,f);if(!v)continue;let n=2*(r*S+c);h[n]=Math.max(h[n],Math.round(255*.73*v)),h[n+1]=Math.max(h[n+1],Math.round(255*.84*Math.sqrt(v)))}}e=null;let w=new K(h,S,H,ot);w.minFilter=w.magFilter=O,w.needsUpdate=!0;let k=new F(B,P,_*S,_*H);function g(r,f,c=0){let s=(r-B)/_-.5,v=(f-P)/_-.5,n=Math.floor(s),p=Math.floor(v);if(n<0||p<0||n>=S-1||p>=H-1)return 0;let x=(p*S+n)*2+c,b=x+2*S;return((h[x]*(1-s+n)+h[x+2]*(s-n))*(1-v+p)+(h[b]*(1-s+n)+h[b+2]*(s-n))*(v-p))/255}return{texture:w,frame:k,sample:g}}var oe=V.has("ground"),ft=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],ht=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],xt=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Ft(t,{N:o,x0:a,z0:e,cw:z,ch:h}){let k=7.839999999999999;for(let g of[ft,xt,ht])for(let r=1;r<g.length;r++){let[f,c]=g[r-1],[s,v]=g[r],n=s-f,p=v-c,x=n*n+p*p,b=Math.max(0,Math.floor((Math.min(f,s)-2.8-a)/z)),d=Math.min(o-1,Math.ceil((Math.max(f,s)+2.8-a)/z)),T=Math.max(0,Math.floor((Math.min(c,v)-2.8-e)/h)),q=Math.min(o-1,Math.ceil((Math.max(c,v)+2.8-e)/h));for(let m=T;m<=q;m++){let i=e+m*h-c;for(let l=b;l<=d;l++){let u=a+l*z-f,M=Math.max(0,Math.min(1,(u*n+i*p)/x)),y=u-M*n,L=i-M*p,N=y*y+L*L;if(N>=k)continue;let E=(m*o+l)*4;t[E]=Math.max(t[E],Math.round(255*(1-A(1.6,2.8,Math.sqrt(N)))))}}}}var A=(t,o,a)=>{let e=Math.min(Math.max((a-t)/(o-t),0),1);return e*e*(3-2*e)};function Rt(t,o){let a=Math.sin(t*127.1+o*311.7)*43758.5453;return a-Math.floor(a)}function j(t,o,a,e=0,z=0){let{N:h,x0:w,z0:k,cw:g,ch:r}=t;function f(n,p,x,b){let d=new Int32Array(h),T=new Float64Array(h),q=Math.floor(n*x+b);for(let m=0;m<h;m++){let i=(n+m*p)*x+b,l=Math.floor(i),u=i-l;d[m]=l-q,T[m]=u*u*(3-2*u)}return{first:q,index:d,weight:T,n:d[h-1]+2}}let c=f(w,g,o,e),s=f(k,r,a,z),v=new Float64Array(c.n*s.n);for(let n=0;n<s.n;n++)for(let p=0;p<c.n;p++)v[p+n*c.n]=Rt(c.first+p,s.first+n);return(n,p)=>{let x=c.index[n]+s.index[p]*c.n,b=c.weight[n],d=s.weight[p],T=v[x]*(1-b)+v[x+1]*b,q=v[x+c.n]*(1-b)+v[x+c.n+1]*b;return T*(1-d)+q*d}}function Ht({N:t,cw:o,ch:a,h:e},z,h,w){let k=(o+a)*.25,g=Math.max(o,a);for(let r=0,f=0;r<t;r++)for(let c=0;c<t;c++,f++){let s=w[f]-h[f],v=Math.abs(s),n=s-Math.sign(s)*Math.min(k,v*.5);if(v<2*g&&c>0&&c<t-1&&r>0&&r<t-1){let p=(e[f+1]-e[f-1])/(2*o),x=(e[f+t]-e[f-t])/(2*a),b=Math.sqrt(p*p+x*x);if(b>.001){let d=Math.max(-v,Math.min(v,(z-e[f])/b));n+=(d-n)*(1-A(g,2*g,v))}}w[f]=Math.max(-8,Math.min(8,n))}return w}function ae(t,o=.02,a={}){let{N:e,x0:z,z0:h,cw:w,ch:k,h:g}=t,r=Math.hypot(w,k),f=m=>{let i=new Float32Array(e*e);for(let l=0;l<e*e;l++)i[l]=m(l)?1e9:0;for(let l=0;l<e;l++)for(let u=0;u<e;u++){let M=l*e+u;if(!i[M])continue;let y=i[M];u>0&&(y=Math.min(y,i[M-1]+w)),l>0&&(y=Math.min(y,i[M-e]+k),u>0&&(y=Math.min(y,i[M-e-1]+r)),u<e-1&&(y=Math.min(y,i[M-e+1]+r))),i[M]=y}for(let l=e-1;l>=0;l--)for(let u=e-1;u>=0;u--){let M=l*e+u;if(!i[M])continue;let y=i[M];u<e-1&&(y=Math.min(y,i[M+1]+w)),l<e-1&&(y=Math.min(y,i[M+e]+k),u<e-1&&(y=Math.min(y,i[M+e+1]+r)),u>0&&(y=Math.min(y,i[M+e-1]+r))),i[M]=y}return i},c=f(m=>g[m]>o),s=f(m=>!(g[m]>o)),v=Ht(t,o,c,s),n=new Uint8Array(e*e*4);Ft(n,t);let p=j(t,.075,.15,1.3,2.1),x=j(t,.17,.3,5,9),b=V.has("band")?j(t,.3,.3):null;for(let m=0;m<e;m++)for(let i=0;i<e;i++){let l=m*e+i,u=z+i*w,M=h+m*k,y=Math.max(i-1,0),L=Math.min(i+1,e-1),N=Math.max(m-1,0),E=Math.min(m+1,e-1),G=(g[m*e+L]-g[m*e+y])/((L-y)*w),C=(g[E*e+i]-g[N*e+i])/((E-N)*k),bt=Math.sqrt(G*G+1+C*C),gt=(-G*.84+.242-C*.485)/bt,I=Math.min(Math.max(1+.85*(gt/.242-1),.75),1.3),W=.62*(p(i,m)-.5)+.38*(x(i,m)-.5);if(W=Math.tanh(4*W)*.5,I*=1+.3*W,b){let U=Math.hypot(15.3,5.4),Q=((u-11.5)*15.3+(M- -7.7)*5.4)/(U*U),wt=-5.4/U,Mt=15.3/U,X=(u-11.5)*wt+(M- -7.7)*Mt+2.5*(b(i,m)-.5),qt=A(-1,1.5,X)*(1-A(4,14,X))*A(-.1,.1,Q)*(1-A(.92,1.12,Q));I*=1-.52*qt}let yt=Math.min(1,Math.max(0,.5+(I-1)/.84));n[l*4+1]=Math.round(Math.min(c[l]/6,1)*255),n[l*4+2]=Math.round(yt*255),n[l*4+3]=Math.round((.5+v[l]/16)*255)}let d=new K(n,e,e,et,tt);d.magFilter=O,d.minFilter=O,d.generateMipmaps=!1,d.wrapS=d.wrapT=Z,d.flipY=!1,d.needsUpdate=!0;let T=new F(z-.5*w,h-.5*k,e*w,e*k),q=mt([ut,dt,vt]);return{tex:d,wear:q,uniforms:{uTurf:{value:null},uBedTile:st.bed,uTread:{value:q.texture},uTreadFrame:{value:q.frame},uTreeFoot:{value:new $(a.trunk?.[0]??-1e3,a.trunk?.[2]??-1e3)},uStoneFrame:{value:new F},uStoneHalf:{value:new $},uHomeFrame:{value:new F},uHomeHalf:{value:new $},uGround:{value:d},uGroundBox:{value:T}}}}function Y(t){let o=[];for(let a=0;a+1<t.length;a++){let e=t[Math.max(a-1,0)],z=t[a],h=t[a+1],w=t[Math.min(a+2,t.length-1)],k=Math.max(1,Math.ceil(Math.hypot(h[0]-z[0],h[1]-z[1])/.8));for(let g=0;g<k;g++){let r=g/k,f=r*r,c=f*r;o.push([0,1].map(s=>.5*(2*z[s]+(-e[s]+h[s])*r+(2*e[s]-5*z[s]+4*h[s]-w[s])*f+(-e[s]+3*z[s]-3*h[s]+w[s])*c)))}}return o.push(t[t.length-1]),o}var J=t=>t.slice(1).reduce((o,a,e)=>o+Math.hypot(a[0]-t[e][0],a[1]-t[e][1]),0),ut=Y(ft),dt=Y(xt),vt=Y(ht),re=J(ut),se=J(dt),ne=J(vt),ie=pt,ce=rt+`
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

float soleDeep(vec2 f){ return 1.-smoothstep(.30,1.30,min(min(length((f-vec2(.055,.006))/vec2(.066,.043)),length((f+vec2(.075,.004))/vec2(.040,.031))),length((f-vec2(-.012,.014))/vec2(.070,.022)))); }
vec2 soleMark(vec2 p,vec2 ray){
  vec2 way=p.x<0.?vec2(.12,.99):p.x>11.6&&p.y<4.?vec2(.99,-.10):normalize(mix(vec2(.80,.60),vec2(.10,1.),smoothstep(1.,6.,p.y))), side=vec2(-way.y,way.x);
  vec2 q=vec2(dot(p,way),dot(p,side)), pace=vec2(.40,.26); q.x+=.20*mod(floor(q.y/pace.y),2.); vec2 i=floor(q/pace);
  vec3 h=fract(sin(vec3(dot(i,vec2(12.71,31.17)),dot(i,vec2(26.95,18.33)),dot(i,vec2(41.92,37.19))))*43758.55); if(h.x>.30)return vec2(0.);
  vec2 f=(fract(q/pace)-.5)*pace-(h.yz-.5)*vec2(.08,.06); float turn=(h.y-.5)*.5, hand=h.z>.5?1.:-1.; f=vec2(f.x+turn*f.y,(f.y-turn*f.x)*hand);
  vec2 lean=vec2(dot(ray,way),dot(ray,side)); lean=.040*vec2(lean.x+turn*lean.y,(lean.y-turn*lean.x)*hand);
  float in_=soleDeep(f); return vec2(in_,soleDeep(f+lean)-in_)*(.45+.55*h.y);
}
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
    float by_=1.-smoothstep(6.,14.,distance(cameraPosition.xz,xz)), ease_=line+.020*by_;
    float skin=dirtSkin(q)+.20*(dust-.5)+(.10*(crumbs.r-.5)+.07*(crumbs.g-.5))*(1.-.55*by_), worn=smoothstep(.50-ease_,.50+ease_,skin), hollow=1.-smoothstep(.335-line,.335+line,skin);
    vec3 laid=mix(vec3(.600,.375,.180),vec3(.795,.530,.258),worn)*(1.-.15*hollow)*(.90+.20*wash.r+.12*(crumbs.g-.5));
    laid*=1.+clamp(5.5*(dirtSkin(q-ray*.022)-dirtSkin(q+ray*.022)),-.13,.13)*mix(.25,1.,earthSun)*(1.-smoothstep(.0,.16,abs(skin-.50)));
#ifndef EASED
    if(by_>.0&&soil>.5){ vec2 sole=soleMark(xz,ray); laid*=1.+by_*smoothstep(.5,.9,soil)*(clamp(.42*sole.y,-.17,.17)*mix(.35,1.,earthSun)-.12*sole.x); }
#endif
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
`;export{Ut as a,$t as b,Kt as c,Vt as d,R as e,Tt as f,_t as g,It as h,Wt as i,V as j,Lt as k,Nt as l,oe as m,ft as n,ht as o,xt as p,ae as q,ut as r,dt as s,vt as t,ie as u,ce as v};
