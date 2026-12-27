import{i as at}from"./chunk-UVQSF2E7.js";import{a as st}from"./chunk-3P6HR4XO.js";import{A as tt,E as et,G as ot,Xa as K,ea as rt,fa as $,ja as H,s as Z,x as O}from"./chunk-2KHC4XDT.js";var zt=t=>Math.min(1,Math.max(0,t));function E(t){let o=zt(t);return o*o*(3-2*o)}function Pt(t,o,r,e,q=.02){let h=r-q;if(!t||h<-.05||h>.055)return r;let w=(o-t.x0)/t.cw-.5,z=(e-t.z0)/t.ch-.5,b=Math.floor(w),a=Math.floor(z),p=t.N;if(b<2||b>=p-3||a<2||a>=p-3)return r;let c=w-b,s=z-a,v=0;for(let l=0,u=b-2+p*(a-2);l<6;l++,u+=p){let g=l===0?1-s:l===1?4-3*s:l===2?6-2*s:l===3?4+2*s:l===4?1+3*s:s,d=t.h;v+=g*((1-c)*d[u]+(4-3*c)*d[u+1]+(6-2*c)*d[u+2]+(4+2*c)*d[u+3]+(1+3*c)*d[u+4]+c*d[u+5])}let n=v/256-r;return r+Math.max(-.011,Math.min(.011,n))*E((.054-h)/.035)*E((h+.05)/.031)*E((.036-Math.abs(n))/.02)}function $t(t,o){let r=Math.sqrt(Math.min((t-10.75)**2+(o-15.08)**2,(t+8.9)**2+(o+18.1)**2)),e=.57*Math.sin(.63*t+.42*o)+.43*Math.sin(1.37*o-.89*t+1.6);return 1-E((r-1.16)/1.81)*(1-.68*E((e-.22)/.69))}function nt(t,o){let r=E((o-13.55)/1.67),e=10.6-.29*E((o-11.45)/2.75)+.06*r;return Math.abs(t-e)-(.27+.13*r)}function Kt(t,o){return Math.max(11.85-o,o-15.66,nt(t,o))}function qt(t,o){let r=t<10.45?1.7:4.4,e=E((o-12.2)/.9);return nt(t,o)+e*(.085*Math.sin(2.7*o+r)+.045*Math.sin(6.1*o+2.3*r))-.4*E((o-14.05)/1.05)}function it(t,o){return E((o-11.65)/1.3)*E((15.7-o)/.45)*(1-E(qt(t,o)/.31))}function Vt(t){return .02+.0027*Math.sin(.89*t)+.00125*Math.sin(1.53*t+.52)+55e-5*Math.sin(.49*t+2.2)}var _={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},Tt=`
const vec2 pierCentre=vec2(${_.centre}), pierAxis=vec2(${_.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${_.end[0]}*pair,abs(q.y)-mix(${_.middle},${_.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${_.mooring}))*.76);
}
`,Dt=Tt+`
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
${Dt}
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
  c=mix(c,vec3(.81,.802,.697),film*(.012+.28*flakes)/(1.+px*5.));
  return c*(1.-vec3(.56,.52,.44)*pierHollow(q));
}
`;var Et=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],St=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),V=new Set(Et.filter(t=>!St.has(t))),lt=[...V].map(t=>{let o="LOOK_"+t.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var D=.05,S=800,G=720,A=-12,U=-20,{smoothstep:mt}=rt;function Lt(t,o){return(o===2?.1:.16)*Math.sin(.38*t+o*2.1)+.05*Math.sin(t*1.05+.7)}function Rt(t,o){return o===1?.34+.07*Math.sin(t*.5+1):o===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}function ft(t){let o=367,r=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,e=new Float32Array(S*G*2);function q(a,p,c,s,v){let n=(a-A)/D-.5,l=(p-U)/D-.5;for(let u=Math.max(0,Math.ceil(l-11));u<=Math.min(G-1,l+11);u++)for(let g=Math.max(0,Math.ceil(n-11));g<=Math.min(S-1,n+11);g++){let d=(g-n)*D,T=(u-l)*D,k=d*c+T*s,f=T*c-d*s,i=1-k*k*20-f*f*64,m=1-k*k*3.45-f*f*5.4,x=2*(u*S+g);i>0&&(e[x]+=v*i*i),m>0&&(e[x+1]+=v*m*m)}}for(let[a,p]of t.entries()){let c=0,s=p.slice(1).map(([l,u],g)=>{let[d,T]=p[g],k=l-d,f=u-T,i=Math.hypot(k,f);return c+=i,{x:d,z:T,u:k/i,v:f/i,start:c-i,end:c}}),v=[132,48,138][a],n=[4.3,3.1,1.35][a];for(let l=0;l<v;l++){let u=l%9===0,g=(r()+r()+r()-1.5)*.78+(u?(l%2?1:-1)*1.13:0),d=6.283*r(),T=.51+.21*r(),k=l%2?1:-1,f=0,i=c-r()**2*n;for(let m=r()*T;m<i;m+=T+.11*(r()-.5)){for(;m>s[f].end;)f++;let x=s[f],y=m-x.start,M=a===1?0:1-mt(m,.15,2.2),L=Rt(m,a)+.3*M,R=g+.19*Math.sin(d+m*1.12)+.13*(r()-.5),F=Lt(m,a)+L*R+k*(.068+.042*r()),N=x.x+y*x.u-F*x.v,C=x.z+y*x.v+F*x.u;q(N,C,x.u,x.v,(u?.72:1)*(1-mt(m,i-.85,i))),k=-k}}}let h=new Uint8Array(e.length);for(let a=0;a<e.length;a+=2)e[a+1]&&(h[a]=Math.round(255*(1-Math.exp(-.154*e[a]))),h[a+1]=Math.round(255*(1-Math.exp(-.027*e[a+1]))));for(let a=Math.floor((11-U)/D);a<G;a++){let p=U+(a+.5)*D;for(let c=Math.floor((9-A)/D);c<(12-A)/D;c++){let s=A+(c+.5)*D,v=it(s,p);if(!v)continue;let n=2*(a*S+c);h[n]=Math.max(h[n],Math.round(255*.73*v)),h[n+1]=Math.max(h[n+1],Math.round(255*.84*Math.sqrt(v)))}}e=null;let w=new K(h,S,G,ot);w.minFilter=w.magFilter=O,w.needsUpdate=!0;let z=new H(A,U,D*S,D*G);function b(a,p,c=0){let s=(a-A)/D-.5,v=(p-U)/D-.5,n=Math.floor(s),l=Math.floor(v);if(n<0||l<0||n>=S-1||l>=G-1)return 0;let u=(l*S+n)*2+c,g=u+2*S;return((h[u]*(1-s+n)+h[u+2]*(s-n))*(1-v+l)+(h[g]*(1-s+n)+h[g+2]*(s-n))*(v-l))/255}return{texture:w,frame:z,sample:b}}var oe=V.has("ground"),pt=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],ht=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],ut=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Ht(t,{N:o,x0:r,z0:e,cw:q,ch:h}){let z=7.839999999999999;for(let b of[pt,ut,ht])for(let a=1;a<b.length;a++){let[p,c]=b[a-1],[s,v]=b[a],n=s-p,l=v-c,u=n*n+l*l,g=Math.max(0,Math.floor((Math.min(p,s)-2.8-r)/q)),d=Math.min(o-1,Math.ceil((Math.max(p,s)+2.8-r)/q)),T=Math.max(0,Math.floor((Math.min(c,v)-2.8-e)/h)),k=Math.min(o-1,Math.ceil((Math.max(c,v)+2.8-e)/h));for(let f=T;f<=k;f++){let i=e+f*h-c;for(let m=g;m<=d;m++){let x=r+m*q-p,y=Math.max(0,Math.min(1,(x*n+i*l)/u)),M=x-y*n,L=i-y*l,R=M*M+L*L;if(R>=z)continue;let F=(f*o+m)*4;t[F]=Math.max(t[F],Math.round(255*(1-B(1.6,2.8,Math.sqrt(R)))))}}}}var B=(t,o,r)=>{let e=Math.min(Math.max((r-t)/(o-t),0),1);return e*e*(3-2*e)};function _t(t,o){let r=Math.sin(t*127.1+o*311.7)*43758.5453;return r-Math.floor(r)}function j(t,o,r,e=0,q=0){let{N:h,x0:w,z0:z,cw:b,ch:a}=t;function p(n,l,u,g){let d=new Int32Array(h),T=new Float64Array(h),k=Math.floor(n*u+g);for(let f=0;f<h;f++){let i=(n+f*l)*u+g,m=Math.floor(i),x=i-m;d[f]=m-k,T[f]=x*x*(3-2*x)}return{first:k,index:d,weight:T,n:d[h-1]+2}}let c=p(w,b,o,e),s=p(z,a,r,q),v=new Float64Array(c.n*s.n);for(let n=0;n<s.n;n++)for(let l=0;l<c.n;l++)v[l+n*c.n]=_t(c.first+l,s.first+n);return(n,l)=>{let u=c.index[n]+s.index[l]*c.n,g=c.weight[n],d=s.weight[l],T=v[u]*(1-g)+v[u+1]*g,k=v[u+c.n]*(1-g)+v[u+c.n+1]*g;return T*(1-d)+k*d}}function Gt({N:t,cw:o,ch:r,h:e},q,h,w){let z=(o+r)*.25,b=Math.max(o,r);for(let a=0,p=0;a<t;a++)for(let c=0;c<t;c++,p++){let s=w[p]-h[p],v=Math.abs(s),n=s-Math.sign(s)*Math.min(z,v*.5);if(v<2*b&&c>0&&c<t-1&&a>0&&a<t-1){let l=(e[p+1]-e[p-1])/(2*o),u=(e[p+t]-e[p-t])/(2*r),g=Math.sqrt(l*l+u*u);if(g>.001){let d=Math.max(-v,Math.min(v,(q-e[p])/g));n+=(d-n)*(1-B(b,2*b,v))}}w[p]=Math.max(-8,Math.min(8,n))}return w}function re(t,o=.02,r={}){let{N:e,x0:q,z0:h,cw:w,ch:z,h:b}=t,a=Math.hypot(w,z),p=f=>{let i=new Float32Array(e*e);for(let m=0;m<e*e;m++)i[m]=f(m)?1e9:0;for(let m=0;m<e;m++)for(let x=0;x<e;x++){let y=m*e+x;if(!i[y])continue;let M=i[y];x>0&&(M=Math.min(M,i[y-1]+w)),m>0&&(M=Math.min(M,i[y-e]+z),x>0&&(M=Math.min(M,i[y-e-1]+a)),x<e-1&&(M=Math.min(M,i[y-e+1]+a))),i[y]=M}for(let m=e-1;m>=0;m--)for(let x=e-1;x>=0;x--){let y=m*e+x;if(!i[y])continue;let M=i[y];x<e-1&&(M=Math.min(M,i[y+1]+w)),m<e-1&&(M=Math.min(M,i[y+e]+z),x<e-1&&(M=Math.min(M,i[y+e+1]+a)),x>0&&(M=Math.min(M,i[y+e-1]+a))),i[y]=M}return i},c=p(f=>b[f]>o),s=p(f=>!(b[f]>o)),v=Gt(t,o,c,s),n=new Uint8Array(e*e*4);Ht(n,t);let l=j(t,.075,.15,1.3,2.1),u=j(t,.17,.3,5,9),g=V.has("band")?j(t,.3,.3):null;for(let f=0;f<e;f++)for(let i=0;i<e;i++){let m=f*e+i,x=q+i*w,y=h+f*z,M=Math.max(i-1,0),L=Math.min(i+1,e-1),R=Math.max(f-1,0),F=Math.min(f+1,e-1),N=(b[f*e+L]-b[f*e+M])/((L-M)*w),C=(b[F*e+i]-b[R*e+i])/((F-R)*z),gt=Math.sqrt(N*N+1+C*C),bt=(-N*.84+.242-C*.485)/gt,I=Math.min(Math.max(1+.85*(bt/.242-1),.75),1.3),W=.62*(l(i,f)-.5)+.38*(u(i,f)-.5);if(W=Math.tanh(4*W)*.5,I*=1+.3*W,g){let P=Math.hypot(15.3,5.4),Q=((x-11.5)*15.3+(y- -7.7)*5.4)/(P*P),wt=-5.4/P,yt=15.3/P,X=(x-11.5)*wt+(y- -7.7)*yt+2.5*(g(i,f)-.5),kt=B(-1,1.5,X)*(1-B(4,14,X))*B(-.1,.1,Q)*(1-B(.92,1.12,Q));I*=1-.52*kt}let Mt=Math.min(1,Math.max(0,.5+(I-1)/.84));n[m*4+1]=Math.round(Math.min(c[m]/6,1)*255),n[m*4+2]=Math.round(Mt*255),n[m*4+3]=Math.round((.5+v[m]/16)*255)}let d=new K(n,e,e,et,tt);d.magFilter=O,d.minFilter=O,d.generateMipmaps=!1,d.wrapS=d.wrapT=Z,d.flipY=!1,d.needsUpdate=!0;let T=new H(q-.5*w,h-.5*z,e*w,e*z),k=ft([xt,dt,vt]);return{tex:d,wear:k,uniforms:{uTurf:{value:null},uBedTile:st.bed,uTread:{value:k.texture},uTreadFrame:{value:k.frame},uTreeFoot:{value:new $(r.trunk?.[0]??-1e3,r.trunk?.[2]??-1e3)},uStoneFrame:{value:new H},uStoneHalf:{value:new $},uHomeFrame:{value:new H},uHomeHalf:{value:new $},uGround:{value:d},uGroundBox:{value:T}}}}function Y(t){let o=[];for(let r=0;r+1<t.length;r++){let e=t[Math.max(r-1,0)],q=t[r],h=t[r+1],w=t[Math.min(r+2,t.length-1)],z=Math.max(1,Math.ceil(Math.hypot(h[0]-q[0],h[1]-q[1])/.8));for(let b=0;b<z;b++){let a=b/z,p=a*a,c=p*a;o.push([0,1].map(s=>.5*(2*q[s]+(-e[s]+h[s])*a+(2*e[s]-5*q[s]+4*h[s]-w[s])*p+(-e[s]+3*q[s]-3*h[s]+w[s])*c)))}}return o.push(t[t.length-1]),o}var J=t=>t.slice(1).reduce((o,r,e)=>o+Math.hypot(r[0]-t[e][0],r[1]-t[e][1]),0),xt=Y(pt),dt=Y(ut),vt=Y(ht),ae=J(xt),se=J(dt),ne=J(vt),ie=lt,ce=at+`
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
`;export{Pt as a,$t as b,Kt as c,Vt as d,_ as e,Tt as f,Dt as g,It as h,Wt as i,V as j,Lt as k,Rt as l,oe as m,pt as n,ht as o,ut as p,re as q,xt as r,dt as s,vt as t,ie as u,ce as v};
