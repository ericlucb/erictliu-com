import{i as st}from"./chunk-IKWTTWGJ.js";import{a as nt}from"./chunk-4HZYMVG5.js";import{C as et,G as ot,I as at,Za as K,ga as rt,ha as $,la as G,u as tt,z as P}from"./chunk-DLDDRSCC.js";var zt=t=>Math.min(1,Math.max(0,t));function D(t){let o=zt(t);return o*o*(3-2*o)}function Ut(t,o,i,e,z=.02){let x=i-z;if(!t||x<-.05||x>.055)return i;let q=(o-t.x0)/t.cw-.5,k=(e-t.z0)/t.ch-.5,w=Math.floor(q),r=Math.floor(k),f=t.N;if(w<2||w>=f-3||r<2||r>=f-3)return i;let p=q-w,a=k-r,u=0;for(let c=0,l=w-2+f*(r-2);c<6;c++,l+=f){let b=c===0?1-a:c===1?4-3*a:c===2?6-2*a:c===3?4+2*a:c===4?1+3*a:a,v=t.h;u+=b*((1-p)*v[l]+(4-3*p)*v[l+1]+(6-2*p)*v[l+2]+(4+2*p)*v[l+3]+(1+3*p)*v[l+4]+p*v[l+5])}let n=u/256-i;return i+Math.max(-.011,Math.min(.011,n))*D((.054-x)/.035)*D((x+.05)/.031)*D((.036-Math.abs(n))/.02)}function $t(t,o){let i=Math.sqrt(Math.min((t-10.75)**2+(o-15.08)**2,(t+8.9)**2+(o+18.1)**2)),e=.57*Math.sin(.63*t+.42*o)+.43*Math.sin(1.37*o-.89*t+1.6);return 1-D((i-1.16)/1.81)*(1-.68*D((e-.22)/.69))}function it(t,o){let i=D((o-13.55)/1.67),e=10.6-.29*D((o-11.45)/2.75)+.06*i;return Math.abs(t-e)-(.27+.13*i)}function Kt(t,o){return Math.max(11.85-o,o-15.66,it(t,o))}function Tt(t,o){let i=t<10.45?1.7:4.4,e=D((o-12.2)/.9);return it(t,o)+e*(.085*Math.sin(2.7*o+i)+.045*Math.sin(6.1*o+2.3*i))-.4*D((o-14.05)/1.05)}function ct(t,o){return D((o-11.65)/1.3)*D((15.7-o)/.45)*(1-D(Tt(t,o)/.31))}function Vt(t){return .02+.0027*Math.sin(.89*t)+.00125*Math.sin(1.53*t+.52)+55e-5*Math.sin(.49*t+2.2)}var A={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},_t=`
const vec2 pierCentre=vec2(${A.centre}), pierAxis=vec2(${A.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${A.end[0]}*pair,abs(q.y)-mix(${A.middle},${A.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${A.mooring}))*.76);
}
`,Et=_t+`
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
`,pt=`float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
`,It=`${pt}float turfRim(vec2 q,float y,float some){
  float h=y-.02; if(h>.115)return 1.;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.); if(d>1.64&&h>.025)return 1.;
  float inset=mix(d,max(h*24.,0.),.36), lip=smoothstep(-.27,.27,inset-.10-.43*sandCove(q))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5);
  return smoothstep(.46,.60,lip+.10*(some-.5));
}
`,Wt=`
${Et}
uniform float uSea, uBankTime;
${pt}vec3 paintBank(vec3 c,vec3 p,float px){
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

    if(stand>.0&&lip>.14&&lip<.86)lip-=stand*(.25*max(sodLay(vec2(.81*q.x-.59*q.y,.59*q.x+.81*q.y)/.038+5.7,.05+px/.038),.8*sodLay(vec2(.45*q.x+.89*q.y,-.89*q.x+.45*q.y)/.029+2.9,.05+px/.029))-.11);
    float sward=smoothstep(.50-2.*line,.50+2.*line,lip), under=smoothstep(.22,.50,mix(bare,lip,.25))*(1.-sward);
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
`;var Nt=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],Dt=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),V=new Set(Nt.filter(t=>!Dt.has(t))),mt=[...V].map(t=>{let o="LOOK_"+t.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var _=.05,L=800,B=720,R=-12,H=-20,{smoothstep:I}=rt;function ht(t,o){return(o===2?.1:.16)*Math.sin(.38*t+o*2.1)+.05*Math.sin(t*1.05+.7)}function St(t,o){return o===1?.34+.07*Math.sin(t*.5+1):o===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}function lt(t){let o=367,i=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,e=new Float32Array(L*B*2);function z(r,f,p,a,u){let n=(r-R)/_-.5,c=(f-H)/_-.5;for(let l=Math.max(0,Math.ceil(c-11));l<=Math.min(B-1,c+11);l++)for(let b=Math.max(0,Math.ceil(n-11));b<=Math.min(L-1,n+11);b++){let v=(b-n)*_,T=(l-c)*_,g=v*p+T*a,m=T*p-v*a,s=1-g*g*20-m*m*64,h=1-g*g*3.45-m*m*5.4,d=2*(l*L+b);s>0&&(e[d]+=u*s*s),h>0&&(e[d+1]+=u*h*h)}}for(let[r,f]of t.entries()){let p=0,a=f.slice(1).map(([c,l],b)=>{let[v,T]=f[b],g=c-v,m=l-T,s=Math.hypot(g,m);return p+=s,{x:v,z:T,u:g/s,v:m/s,start:p-s,end:p}}),u=[132,48,138][r],n=[4.3,3.1,1.35][r];for(let c=0;c<u;c++){let l=c%9===0,b=(i()+i()+i()-1.5)*.78+(l?(c%2?1:-1)*1.13:0),v=6.283*i(),T=.51+.21*i(),g=c%2?1:-1,m=0,s=p-i()**2*n;for(let h=i()*T;h<s;h+=T+.11*(i()-.5)){for(;h>a[m].end;)m++;let d=a[m],y=h-d.start,M=r===1?0:1-I(h,.15,2.2),E=St(h,r)+.3*M,F=b+.19*Math.sin(v+h*1.12)+.13*(i()-.5),N=ht(h,r)+E*F+g*(.068+.042*i()),S=d.x+y*d.u-N*d.v,O=d.z+y*d.v+N*d.u;z(S,O,d.u,d.v,(l?.72:1)*(1-I(h,s-.85,s))),g=-g}}}let x=new Uint8Array(e.length);for(let r=0;r<e.length;r+=2)e[r+1]&&(x[r]=Math.round(255*(1-Math.exp(-.154*e[r]))),x[r+1]=Math.round(255*(1-Math.exp(-.027*e[r+1]))));for(let r=Math.floor((11-H)/_);r<B;r++){let f=H+(r+.5)*_;for(let p=Math.floor((9-R)/_);p<(12-R)/_;p++){let a=R+(p+.5)*_,u=ct(a,f);if(!u)continue;let n=2*(r*L+p);x[n]=Math.max(x[n],Math.round(255*.73*u)),x[n+1]=Math.max(x[n+1],Math.round(255*.84*Math.sqrt(u)))}}{let r=t[1],f=0,p=0;for(let a=1;a<r.length;a++)f+=Math.hypot(r[a][0]-r[a-1][0],r[a][1]-r[a-1][1]);for(let a=1;a<r.length;a++){let[u,n]=r[a-1],c=Math.hypot(r[a][0]-u,r[a][1]-n),l=(r[a][0]-u)/c,b=(r[a][1]-n)/c,v=(g,m,s)=>Math.max(0,Math.floor((Math.min(g,g+s*c)-1-m)/_)),T=(g,m,s,h)=>Math.min(h-1,Math.ceil((Math.max(g,g+s*c)+1-m)/_));for(let g=v(n,H,b);g<=T(n,H,b,B);g++)for(let m=v(u,R,l);m<=T(u,R,l,L);m++){let s=R+(m+.5)*_-u,h=H+(g+.5)*_-n,d=Math.max(0,Math.min(c,s*l+h*b)),y=h*l-s*b,M=s*l+h*b-d,E=p+d,F=Math.hypot(y-ht(E,1),M),N=(1-I(F,.04,.27+.05*Math.sin(E*.9+1)+.03*Math.sin(E*2.7)))*(1-I(E,f-3.4,f-1.4));if(N<=0)continue;let S=2*(g*L+m);x[S]=Math.max(x[S],Math.round(255*.66*N)),x[S+1]=Math.max(x[S+1],Math.round(255*.84*Math.sqrt(N)))}p+=c}}e=null;let q=new K(x,L,B,at);q.minFilter=q.magFilter=P,q.needsUpdate=!0;let k=new G(R,H,_*L,_*B);function w(r,f,p=0){let a=(r-R)/_-.5,u=(f-H)/_-.5,n=Math.floor(a),c=Math.floor(u);if(n<0||c<0||n>=L-1||c>=B-1)return 0;let l=(c*L+n)*2+p,b=l+2*L;return((x[l]*(1-a+n)+x[l+2]*(a-n))*(1-u+c)+(x[b]*(1-a+n)+x[b+2]*(a-n))*(u-c))/255}return{texture:q,frame:k,sample:w}}var oe=V.has("ground"),ft=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],xt=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],ut=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Ft(t,{N:o,x0:i,z0:e,cw:z,ch:x}){let k=7.839999999999999;for(let w of[ft,ut,xt])for(let r=1;r<w.length;r++){let[f,p]=w[r-1],[a,u]=w[r],n=a-f,c=u-p,l=n*n+c*c,b=Math.max(0,Math.floor((Math.min(f,a)-2.8-i)/z)),v=Math.min(o-1,Math.ceil((Math.max(f,a)+2.8-i)/z)),T=Math.max(0,Math.floor((Math.min(p,u)-2.8-e)/x)),g=Math.min(o-1,Math.ceil((Math.max(p,u)+2.8-e)/x));for(let m=T;m<=g;m++){let s=e+m*x-p;for(let h=b;h<=v;h++){let d=i+h*z-f,y=Math.max(0,Math.min(1,(d*n+s*c)/l)),M=d-y*n,E=s-y*c,F=M*M+E*E;if(F>=k)continue;let N=(m*o+h)*4;t[N]=Math.max(t[N],Math.round(255*(1-C(1.6,2.8,Math.sqrt(F)))))}}}}var C=(t,o,i)=>{let e=Math.min(Math.max((i-t)/(o-t),0),1);return e*e*(3-2*e)};function Rt(t,o){let i=Math.sin(t*127.1+o*311.7)*43758.5453;return i-Math.floor(i)}function Y(t,o,i,e=0,z=0){let{N:x,x0:q,z0:k,cw:w,ch:r}=t;function f(n,c,l,b){let v=new Int32Array(x),T=new Float64Array(x),g=Math.floor(n*l+b);for(let m=0;m<x;m++){let s=(n+m*c)*l+b,h=Math.floor(s),d=s-h;v[m]=h-g,T[m]=d*d*(3-2*d)}return{first:g,index:v,weight:T,n:v[x-1]+2}}let p=f(q,w,o,e),a=f(k,r,i,z),u=new Float64Array(p.n*a.n);for(let n=0;n<a.n;n++)for(let c=0;c<p.n;c++)u[c+n*p.n]=Rt(p.first+c,a.first+n);return(n,c)=>{let l=p.index[n]+a.index[c]*p.n,b=p.weight[n],v=a.weight[c],T=u[l]*(1-b)+u[l+1]*b,g=u[l+p.n]*(1-b)+u[l+p.n+1]*b;return T*(1-v)+g*v}}function Ht({N:t,cw:o,ch:i,h:e},z,x,q){let k=(o+i)*.25,w=Math.max(o,i);for(let r=0,f=0;r<t;r++)for(let p=0;p<t;p++,f++){let a=q[f]-x[f],u=Math.abs(a),n=a-Math.sign(a)*Math.min(k,u*.5);if(u<2*w&&p>0&&p<t-1&&r>0&&r<t-1){let c=(e[f+1]-e[f-1])/(2*o),l=(e[f+t]-e[f-t])/(2*i),b=Math.sqrt(c*c+l*l);if(b>.001){let v=Math.max(-u,Math.min(u,(z-e[f])/b));n+=(v-n)*(1-C(w,2*w,u))}}q[f]=Math.max(-8,Math.min(8,n))}return q}function ae(t,o=.02,i={}){let{N:e,x0:z,z0:x,cw:q,ch:k,h:w}=t,r=Math.hypot(q,k),f=m=>{let s=new Float32Array(e*e);for(let h=0;h<e*e;h++)s[h]=m(h)?1e9:0;for(let h=0;h<e;h++)for(let d=0;d<e;d++){let y=h*e+d;if(!s[y])continue;let M=s[y];d>0&&(M=Math.min(M,s[y-1]+q)),h>0&&(M=Math.min(M,s[y-e]+k),d>0&&(M=Math.min(M,s[y-e-1]+r)),d<e-1&&(M=Math.min(M,s[y-e+1]+r))),s[y]=M}for(let h=e-1;h>=0;h--)for(let d=e-1;d>=0;d--){let y=h*e+d;if(!s[y])continue;let M=s[y];d<e-1&&(M=Math.min(M,s[y+1]+q)),h<e-1&&(M=Math.min(M,s[y+e]+k),d<e-1&&(M=Math.min(M,s[y+e+1]+r)),d>0&&(M=Math.min(M,s[y+e-1]+r))),s[y]=M}return s},p=f(m=>w[m]>o),a=f(m=>!(w[m]>o)),u=Ht(t,o,p,a),n=new Uint8Array(e*e*4);Ft(n,t);let c=Y(t,.075,.15,1.3,2.1),l=Y(t,.17,.3,5,9),b=V.has("band")?Y(t,.3,.3):null;for(let m=0;m<e;m++)for(let s=0;s<e;s++){let h=m*e+s,d=z+s*q,y=x+m*k,M=Math.max(s-1,0),E=Math.min(s+1,e-1),F=Math.max(m-1,0),N=Math.min(m+1,e-1),S=(w[m*e+E]-w[m*e+M])/((E-M)*q),O=(w[N*e+s]-w[F*e+s])/((N-F)*k),gt=Math.sqrt(S*S+1+O*O),Mt=(-S*.84+.242-O*.485)/gt,W=Math.min(Math.max(1+.85*(Mt/.242-1),.75),1.3),j=.62*(c(s,m)-.5)+.38*(l(s,m)-.5);if(j=Math.tanh(4*j)*.5,W*=1+.3*j,b){let U=Math.hypot(15.3,5.4),X=((d-11.5)*15.3+(y- -7.7)*5.4)/(U*U),yt=-5.4/U,qt=15.3/U,Z=(d-11.5)*yt+(y- -7.7)*qt+2.5*(b(s,m)-.5),kt=C(-1,1.5,Z)*(1-C(4,14,Z))*C(-.1,.1,X)*(1-C(.92,1.12,X));W*=1-.52*kt}let wt=Math.min(1,Math.max(0,.5+(W-1)/.84));n[h*4+1]=Math.round(Math.min(p[h]/6,1)*255),n[h*4+2]=Math.round(wt*255),n[h*4+3]=Math.round((.5+u[h]/16)*255)}let v=new K(n,e,e,ot,et);v.magFilter=P,v.minFilter=P,v.generateMipmaps=!1,v.wrapS=v.wrapT=tt,v.flipY=!1,v.needsUpdate=!0;let T=new G(z-.5*q,x-.5*k,e*q,e*k),g=lt([dt,vt,bt]);return{tex:v,wear:g,uniforms:{uTurf:{value:null},uBedTile:nt.bed,uTread:{value:g.texture},uTreadFrame:{value:g.frame},uTreeFoot:{value:new $(i.trunk?.[0]??-1e3,i.trunk?.[2]??-1e3)},uStoneFrame:{value:new G},uStoneHalf:{value:new $},uHomeFrame:{value:new G},uHomeHalf:{value:new $},uGround:{value:v},uGroundBox:{value:T}}}}function J(t){let o=[];for(let i=0;i+1<t.length;i++){let e=t[Math.max(i-1,0)],z=t[i],x=t[i+1],q=t[Math.min(i+2,t.length-1)],k=Math.max(1,Math.ceil(Math.hypot(x[0]-z[0],x[1]-z[1])/.8));for(let w=0;w<k;w++){let r=w/k,f=r*r,p=f*r;o.push([0,1].map(a=>.5*(2*z[a]+(-e[a]+x[a])*r+(2*e[a]-5*z[a]+4*x[a]-q[a])*f+(-e[a]+3*z[a]-3*x[a]+q[a])*p)))}}return o.push(t[t.length-1]),o}var Q=t=>t.slice(1).reduce((o,i,e)=>o+Math.hypot(i[0]-t[e][0],i[1]-t[e][1]),0),dt=J(ft),vt=J(ut),bt=J(xt),re=Q(dt),se=Q(vt),ne=Q(bt),ie=mt,ce=st+`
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
  float r=dot(d,d), at_=distance(cameraPosition.xz,p);
  if(at_<20.)r*=mix(.35+1.9*gpNoise(p*11.),1.,smoothstep(9.,20.,at_));
  float dark=.5*(1.-smoothstep(.0,.008,r))+.29*(1.-smoothstep(.0003,.095,r));
  return c*(1.-dark*vec3(.96,1.,.83));
}

float earthLaid=0., earthSun=1.;


float treadHeight(vec2 p,vec2 way){ return .64*gpNoise(vec2(dot(p,way)*.85,dot(p,vec2(-way.y,way.x))*2.2)+7.)+.36*gpNoise(p*3.1+2.); }
vec3 trodEarth(vec2 p,float rim,float pressure,vec4 wash,vec4 crumbs,float px){
  vec2 ray=vec2(.866,.500), way=p.x<0.?vec2(.12,.99):p.x>11.6&&p.y<4.?vec2(.99,-.10):normalize(mix(vec2(.80,.60),vec2(.10,1.),smoothstep(1.,6.,p.y)));
  float h=treadHeight(p,way), away=treadHeight(p+ray*.15,way)-h, core=smoothstep(.20,.95,pressure+.12*(wash.r-.5));

  vec3 earth=mix(vec3(.430,.262,.130),vec3(.735,.508,.272),smoothstep(.18,.78,.48*core+.34*(1.-h)+.16*crumbs.r))*(.93+.14*wash.r);
  earth*=1.+clamp(-1.90*away,-.24,.19)*mix(.30,1.,earthSun);

  earth*=mix(vec3(1.),vec3(1.22,1.13,.96),earthSun*smoothstep(.42,.72,gpNoise(p*.62+vec2(3.,11.))));
  float close=1.-smoothstep(.003,.009,px);
  if(close>.0) earth*=1.+close*(.15*(gpNoise(p*49.+1.5*crumbs.rg)-.5));
  earth*=mix(vec3(.68,.65,.66),vec3(1.),smoothstep(.46,.88,rim+.14*(crumbs.g-.5)));

  float creep=1.-smoothstep(.56,.98,rim+.34*(crumbs.g-.5));
  if(creep>.01) creep*=smoothstep(.50,.64,gpNoise(p*1.15+40.)+.24*(crumbs.r-.5));
  if(creep>.01) earth=mix(earth,mix(vec3(.085,.120,.024),vec3(.262,.315,.066),smoothstep(.24,.82,.62*gpNoise(p*26.+5.)+.38*gpNoise(p*61.)))*mix(.80,1.,earthSun)*mix(.62,1.,smoothstep(.20,.75,creep)),.90*smoothstep(.20,.52,creep));
  return earth;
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

  float calm=1.-smoothstep(.12,.50,footprint);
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


  if(calm>.01){ e=mix(e,trodEarth(xz,rim,pressure,wash,crumbs,footprint),calm*smoothstep(.20,.60,soil)); lip*=mix(1.,.40+1.10*crumbs.b+.35*wash.r,calm); }
  e*=mix(vec3(1.),vec3(.58,.60,.72),.80*lip);
  earthLaid=soil;
  return mix(turf,e,soil);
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
`;export{Ut as a,$t as b,Kt as c,Vt as d,A as e,_t as f,Et as g,It as h,Wt as i,V as j,ht as k,St as l,oe as m,ft as n,xt as o,ut as p,ae as q,dt as r,vt as s,bt as t,ie as u,ce as v};
