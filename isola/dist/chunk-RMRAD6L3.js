import{b as Ut,c as $t,d as jt}from"./chunk-NXZV3RCW.js";import{d as Rt,g as Bt}from"./chunk-LVMYNBVE.js";import{a as Ot,b as Gt}from"./chunk-CHUQR7GX.js";import{c as qt,d as Lt,f as Dt}from"./chunk-RIU5VS4J.js";import{B as st,E as bt,I as nt,db as ct,ia as Ht,ja as ut,oa as K,w as Nt,y as At}from"./chunk-JSTL4IB7.js";var kt={value:null},dt=1.25,_t=.307,ae=`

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
}`;function Oe(t,o=1024){kt.value=Gt(t,ae,o,"sod").paint().texture}var re=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],se=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),vt=new Set(re.filter(t=>!se.has(t))),Ct=[...vt].map(t=>{let o="LOOK_"+t.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var q=.05,S=800,D=720,U=-12,$=-20,{smoothstep:G}=Ht,Wt=.34;function ht(t,o){return(o===2?.1:.16)*Math.sin(.38*t+o*2.1)+.05*Math.sin(t*1.05+.7)}function ce(t,o){return o===1?.34+.07*Math.sin(t*.5+1):o===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var O=1.75,Y=t=>(t-U)/q-.5,J=t=>(t-$)/q-.5;function ie(t,o,s,e,p){let{a:n,b:i,u:d,v:c,len:f,s0:v}=t,h=n+f*d,r=i+f*c,m=Math.max(0,Math.floor(Y(Math.min(n,h)-O))),u=Math.min(S-1,Math.ceil(Y(Math.max(n,h)+O))),x=Math.max(0,Math.floor(J(Math.min(i,r)-O))),a=Math.min(D-1,Math.ceil(J(Math.max(i,r)+O)));for(let l=x;l<=a;l++){let M=$+(l+.5)*q-i;for(let w=m,g=l*S+m;w<=u;w++,g++){let F=U+(w+.5)*q-n,z=Math.max(0,Math.min(f,F*d+M*c)),T=F-z*d,b=M-z*c,E=T*T+b*b;E>=o[g]||(o[g]===O*O&&p.push(g),o[g]=E,s[g]=M*d-F*c<0?-1:1,e[g]=v+z)}}}function It(t,o,s,e,p){let n=Math.max(s,Math.min(e,t[o]));t[o]=Math.round(t[o]+(n-t[o])*p)}function he(t,o,s,e,p,n,i){let d=s-ht(e,p),c=e*10,f=Math.min(i[0].length-1,Math.floor(c)),v=Math.min(i[0].length-1,f+1),h=i[d<0?0:1],r=h[f]+(h[v]-h[f])*(c-f)-Math.abs(d)+.038+.045*Math.sin(2.3*e+(d<0?1.7:4.1)+p)+.03*Math.sin(3.9*e+(d<0?0:2.6)),m=G(e,0,.5)*(1-G(e,n-2.4,n-.8))*(1-G(Math.abs(s),1.35,1.7));if(m<=0)return;let u=G(r,-.18,.33),x=G(r,.12,.5),a=255*.66*u,l=255*.84*Math.sqrt(u);It(t,2*o,a*(1-.22*x),a+255*.34*x,m),It(t,2*o+1,l*(1-.1*x),l+255*(.16*x+.24*G(r,-.6,-.1)*(1-u)),m)}function fe(t,o,s,e){let p=Math.ceil(s*10)+1,n=[new Float32Array(p),new Float32Array(p)],i=24,d=1.2/i;for(let c=0,f=0;c<p;c++){let v=Math.min(s-1e-4,c*.1);for(;f<o.length-1&&v>=o[f].s0+o[f].len;)f++;let h=o[f],r=v-h.s0,m=ht(v,e);for(let u=0;u<2;u++)for(let x=0;x<i;x++){let a=m+(u?1:-1)*(x+.5)*d,l=2*(Math.round(J(h.b+r*h.v+a*h.u))*S+Math.round(Y(h.a+r*h.u-a*h.v)));.69*t[l]+.31*t[l+1]>255*Wt&&(n[u][c]+=d)}}return n.map(c=>c.map((f,v)=>{let h=0,r=0;for(let m=-24;m<=24;m++){let u=Math.exp(-m*m/160);h+=u*c[Math.max(0,Math.min(p-1,v+m))],r+=u}return h/r}))}function le(t,o){let s=new Float32Array(S*D).fill(O*O),e=new Float32Array(S*D),p=new Float32Array(S*D);for(let n of[0,2]){let i=0,d=o[n],c=[],f=d.slice(1).map(([h,r],m)=>{let[u,x]=d[m],a=Math.hypot(h-u,r-x),l=i;return i+=a,{a:u,b:x,u:(h-u)/a,v:(r-x)/a,len:a,s0:l}}),v=fe(t,f,i,n);for(let h of f)ie(h,s,e,p,c);for(let h of c){let r=Math.sqrt(s[h]);s[h]=O*O,(r<1.1||t[2*h+1])&&he(t,h,e[h]*r,p[h],n,i,v)}}}function Pt(t){let o=367,s=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,e=new Float32Array(S*D*2);function p(r,m,u,x,a){let l=(r-U)/q-.5,M=(m-$)/q-.5;for(let w=Math.max(0,Math.ceil(M-11));w<=Math.min(D-1,M+11);w++)for(let g=Math.max(0,Math.ceil(l-11));g<=Math.min(S-1,l+11);g++){let F=(g-l)*q,z=(w-M)*q,T=F*u+z*x,b=z*u-F*x,E=1-T*T*20-b*b*64,N=1-T*T*3.45-b*b*5.4,k=2*(w*S+g);E>0&&(e[k]+=a*E*E),N>0&&(e[k+1]+=a*N*N)}}for(let[r,m]of t.entries()){let u=0,x=m.slice(1).map(([M,w],g)=>{let[F,z]=m[g],T=M-F,b=w-z,E=Math.hypot(T,b);return u+=E,{x:F,z,u:T/E,v:b/E,start:u-E,end:u}}),a=[132,48,138][r],l=[4.3,3.1,1.35][r];for(let M=0;M<a;M++){let w=M%9===0,g=(s()+s()+s()-1.5)*.78+(w?(M%2?1:-1)*1.13:0),F=6.283*s(),z=.51+.21*s(),T=M%2?1:-1,b=0,E=u-s()**2*l;for(let N=s()*z;N<E;N+=z+.11*(s()-.5)){for(;N>x[b].end;)b++;let k=x[b],y=N-k.start,_=r===1?0:1-G(N,.15,2.2),A=ce(N,r)+.3*_,L=g+.19*Math.sin(F+N*1.12)+.13*(s()-.5),H=ht(N,r)+A*L+T*(.068+.042*s()),C=k.x+y*k.u-H*k.v,tt=k.z+y*k.v+H*k.u;p(C,tt,k.u,k.v,(w?.72:1)*(1-G(N,E-.85,E))),T=-T}}}let n=new Uint8Array(e.length);for(let r=0;r<e.length;r+=2)e[r+1]&&(n[r]=Math.round(255*(1-Math.exp(-.154*e[r]))),n[r+1]=Math.round(255*(1-Math.exp(-.027*e[r+1]))));le(n,t);for(let r=Math.floor((11-$)/q);r<D;r++){let m=$+(r+.5)*q;for(let u=Math.floor((9-U)/q);u<(12-U)/q;u++){let x=U+(u+.5)*q,a=jt(x,m);if(!a)continue;let l=2*(r*S+u);n[l]=Math.max(n[l],Math.round(255*.73*a)),n[l+1]=Math.max(n[l+1],Math.round(255*.84*Math.sqrt(a)))}}{let r=t[1],m=0,u=0;for(let x=1;x<r.length;x++)m+=Math.hypot(r[x][0]-r[x-1][0],r[x][1]-r[x-1][1]);for(let x=1;x<r.length;x++){let[a,l]=r[x-1],M=Math.hypot(r[x][0]-a,r[x][1]-l),w=(r[x][0]-a)/M,g=(r[x][1]-l)/M,F=(T,b,E)=>Math.max(0,Math.floor((Math.min(T,T+E*M)-1-b)/q)),z=(T,b,E,N)=>Math.min(N-1,Math.ceil((Math.max(T,T+E*M)+1-b)/q));for(let T=F(l,$,g);T<=z(l,$,g,D);T++)for(let b=F(a,U,w);b<=z(a,U,w,S);b++){let E=U+(b+.5)*q-a,N=$+(T+.5)*q-l,k=Math.max(0,Math.min(M,E*w+N*g)),y=N*w-E*g,_=E*w+N*g-k,A=u+k,L=Math.hypot(y-ht(A,1),_),H=(1-G(L,.04,.27+.05*Math.sin(A*.9+1)+.03*Math.sin(A*2.7)))*(1-G(A,m-2.5,m-1.9));if(H<=0)continue;let C=2*(T*S+b);n[C]=Math.max(n[C],Math.round(255*.66*H)),n[C+1]=Math.max(n[C+1],Math.round(255*.84*Math.sqrt(H)))}u+=M}}Kt(t,(r,m)=>{n[2*r]=Math.max(n[2*r],Math.round(255*.66*m)),n[2*r+1]=Math.max(n[2*r+1],Math.round(255*.84*Math.sqrt(m)))}),e=null;let i=pe(n,t),d=new ct(i,S,D,nt);d.minFilter=d.magFilter=st,d.needsUpdate=!0;let c=new K(U,$,q*S,q*D);function f(r,m,u=0){let x=(r-U)/q-.5,a=(m-$)/q-.5,l=Math.floor(x),M=Math.floor(a);if(l<0||M<0||l>=S-1||M>=D-1)return 0;let w=(M*S+l)*2+u,g=w+2*S;return((n[w]*(1-x+l)+n[w+2]*(x-l))*(1-a+M)+(n[g]*(1-x+l)+n[g+2]*(x-l))*(a-M))/255}function v(r,m){let u=Math.max(0,Math.min(S-1.001,(r-U)/q-.5)),x=Math.max(0,Math.min(D-1.001,(m-$)/q-.5)),a=Math.floor(u),l=Math.floor(x),M=4*(l*S+a)+2,w=M+4*S,g=u-a,F=x-l;return(((i[M]*(1-g)+i[M+4]*g)*(1-F)+(i[w]*(1-g)+i[w+4]*g)*F)/255-.5)*2*ft}function h(r){for(let m=1;m<D-2;m++)for(let u=1,x=4*(m*S+1)+2;u<S-2;u++,x+=4){let a=i[x]-127.5,l=i[x+4]-127.5,M=i[x+4*S]-127.5;if(a<0==l<0&&a<0==M<0)continue;let w=a<0!=l<0,g=w?a/(a-l):a/(a-M),F=U+(u+.5+(w?g:0))*q,z=$+(m+.5+(w?0:g))*q,T=v(F+.05,z)-v(F-.05,z),b=v(F,z+.05)-v(F,z-.05),E=Math.hypot(T,b);E>.02&&r(F,z,T/E,b/E)}}return{texture:d,frame:c,sample:f,edge:v,rims:h}}var ft=.36,xt=(t,o)=>{let s=Math.imul(t,374761393)+Math.imul(o,668265263)|0;return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296};function it(t,o){let s=Math.floor(t),e=Math.floor(o),p=G(t-s,0,1),n=G(o-e,0,1),i=(d,c,f)=>d+(c-d)*f;return i(i(xt(s,e),xt(s+1,e),p),i(xt(s,e+1),xt(s+1,e+1),p),n)}function pe(t,o){let s=S*D,e=new Uint8Array(s),p=a=>.69*t[2*a]+.31*t[2*a+1]-255*Wt;for(let a=0;a<s;a++)e[a]=p(a)>0?1:0;let n=new Uint8Array(s);for(let a=0;a<s;a++){if(!t[2*a+1]||n[a])continue;let l=e[a],M=[a];n[a]=1;let w=!1;for(let g=0;g<M.length;g++)for(let F of[-1,1,-S,S]){let z=M[g]+F;if(!(z<0||z>=s)){if(!t[2*z+1]){w=!0;continue}!n[z]&&e[z]===l&&(n[z]=1,M.push(z))}}if(M.length<(l?160:60)&&(l||!w))for(let g of M)e[g]=2+(l?0:1)}let i=Math.fround(ft+.3),d=Math.fround((i/q)**2),c=new Float32Array(s).fill(d),f=Math.ceil(i/q),v=a=>e[a]===1||e[a]===3,h=[];for(let a=2;a<D-2;a++)for(let l=2,M=a*S+2;l<S-2;l++,M++)if(!(!t[2*M+1]&&!t[2*M+3]&&!t[2*(M+S)+1]))for(let w of[1,S]){if(v(M)===v(M+w))continue;let g=Math.abs(p(M)),F=Math.abs(p(M+w)),z=e[M]<2&&e[M+w]<2?g/Math.max(g+F,1e-6):.5,T=l+(w===1?z:0),b=a+(w===1?0:z);for(let E=Math.max(2,Math.ceil(b-f));E<=Math.min(D-3,b+f);E++){let N=(E-b)*(E-b),k=Math.sqrt(Math.max(0,f*f-N));for(let y=Math.max(2,Math.ceil(T-k)),_=E*S+y;y<=Math.min(S-3,T+k);y++,_++){let A=(y-T)*(y-T)+N;A<c[_]&&(c[_]===d&&h.push(_),c[_]=A)}}}for(let a=0;a<s;a++){let l=c[a]===d?i:Math.sqrt(c[a])*q;c[a]=v(a)?l:-l}let{ways:r,bench:m}=ue(o),u=c.slice();for(let a=0;a<2;a++)for(let[l,M,w]of[[c,u,1],[u,c,S]])for(let g of h)M[g]=.375*l[g]+.25*(l[g-w]+l[g+w])+.0625*(l[g-2*w]+l[g+2*w]);for(let a of h)m[a]>-9&&(c[a]=.06*c[a]+.94*m[a]);for(let a of h){let l=U+(a%S+.5)*q,M=$+(Math.floor(a/S)+.5)*q;Math.abs(c[a])<i-.02&&(c[a]+=(m[a]>-9?.55:1)*(.115*(it(l*1.55+3,M*1.55)-.5)+.085*(it(l*3.7,M*3.7+9)-.5)+.045*(it(l*7.3+5,M*7.3)-.5))-(m[a]>-9?.25:1)*(.045+.15*G(it(l*.83+17,M*.83+5),.44,.7))-(m[a]>-9?.13:.05)*G(it(l*1.9+31,M*1.9+11),.48,.86)),m[a]>-9&&(c[a]=Math.max(c[a],m[a]-.045))}Kt(o,(a,l,M,w)=>{c[a]=w?c[a]+(M-c[a])*w:Math.max(c[a],M)});let x=new Uint8Array(4*s);for(let a=0;a<s;a++)x[4*a]=t[2*a],x[4*a+1]=t[2*a+1],x[4*a+2]=Math.round(255*Math.max(0,Math.min(1,.5+c[a]/(2*ft)))),x[4*a+3]=r[a];return x}function Kt(t,o){let s=(d,c,f,v,h)=>{for(let r=Math.ceil(J(f));r<=J(v);r++)for(let m=Math.ceil(Y(d));m<=Y(c);m++)h(r*S+m,U+(m+.5)*q,$+(r+.5)*q)};s(.9,4.6,-2.8,.1,(d,c,f)=>{let v=.6436*c-.7654*(f+1)-2.23,h=.7654*c+.6436*(f+1);if(h<1.02||h>3)return;let r=Math.min(.67-.33*G(h,1.36,2.45)+.035*Math.sin(5.3*h+(v<0?1.2:4))-Math.abs(v),2.95-h);r>-.3&&o(d,G(r,-.16,.16),r,0)});let e=t[2],p=0,n=e.reduce((d,[c,f],v)=>v?d+Math.hypot(c-e[v-1][0],f-e[v-1][1]):0,0),i=new Map;for(let d=1;d<e.length;d++){let[c,f]=e[d-1],v=Math.hypot(e[d][0]-c,e[d][1]-f),h=(e[d][0]-c)/v,r=(e[d][1]-f)/v;p+v>n-4.2&&s(Math.min(c,c+v*h)-1.1,Math.max(c,c+v*h)+1.1,Math.min(f,f+v*r)-1.1,Math.max(f,f+v*r)+1.1,(m,u,x)=>{let a=u-c,l=x-f,M=Math.max(0,Math.min(v,a*h+l*r)),w=Math.hypot(a-M*h,l-M*r),g=i.get(m);w<1.1&&!(g&&g[0]<=w)&&i.set(m,[w,p+M,l*h-a*r])}),p+=v}for(let[d,[c,f,v]]of i){let h=G(f,n-4,n-3);if(h>0){let r=.37+.03*Math.sin(2.1*f)+.02*Math.sin(5.3*f+(v<0?1:3))-c;o(d,h*G(r,-.16,.16),r,h)}}}var me=(t,o)=>(.245+.055*Math.sin(t*.9+1)+.02*Math.sin(t*2.7))*(1-.54*G(t,o-10,o-3.6));function ue(t){let o=new Float32Array(S*D).fill(O*O),s=new Uint8Array(S*D),e=new Float32Array(S*D).fill(-10),p=new Float32Array(2*S*D);for(let[n,i]of t.entries()){let d=0,c=i.reduce((f,[v,h],r)=>r?f+Math.hypot(v-i[r-1][0],h-i[r-1][1]):0,0);for(let f=1;f<i.length;f++){let[v,h]=i[f-1],r=Math.hypot(i[f][0]-v,i[f][1]-h),m=(i[f][0]-v)/r,u=(i[f][1]-h)/r,x=v+r*m,a=h+r*u,l=[m*m-u*u,2*m*u],M=Math.max(0,Math.floor(Y(Math.min(v,x)-O))),w=Math.min(S-1,Math.ceil(Y(Math.max(v,x)+O))),g=Math.max(0,Math.floor(J(Math.min(h,a)-O))),F=Math.min(D-1,Math.ceil(J(Math.max(h,a)+O)));for(let z=g;z<=F;z++)for(let T=M,b=z*S+M;T<=w;T++,b++){let E=U+(T+.5)*q-v,N=$+(z+.5)*q-h,k=Math.max(0,Math.min(r,E*m+N*u)),y=(E-k*m)**2+(N-k*u)**2;if(y<O*O){let _=((1-y/(O*O))/(y+.03))**2*(n===1?G(d+k,.3,2.8):1);p[2*b]+=_*l[0],p[2*b+1]+=_*l[1]}if(y<o[b]){o[b]=y;let _=d+k;e[b]=n===1&&_>.9?me(_,c)-Math.hypot(N*m-E*u-ht(_,1),E*m+N*u-k+Math.max(0,_-c+2.6)):-10}}d+=r}}for(let n=0;n<s.length;n++)(p[2*n]||p[2*n+1])&&(s[n]=Math.round((.5*Math.atan2(p[2*n+1],p[2*n])/Math.PI+1)%1*255));return{ways:s,bench:e}}var Mt=(t,o,s)=>{let e=Math.imul(t,374761393)+Math.imul(o,668265263)+Math.imul(s,1274126177)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},at=(t,o,s)=>{let e=Math.floor(t),p=Math.floor(o),n=t-e,i=o-p,d=n*n*(3-2*n),c=i*i*(3-2*i),f=(v,h,r)=>v+(h-v)*r;return f(f(Mt(e,p,s),Mt(e+1,p,s),d),f(Mt(e,p+1,s),Mt(e+1,p+1,s),d),c)};function de(t,o){let s=.7*at(.16*t+.077*o,.16*o-.077*t,1)+.22*at(.61*t-.34*o,.61*o+.34*t,2)+.08*at(.9*t+1.25*o,.9*o-1.25*t,3);return[Math.min(1,Math.max(0,(s-.5)*1.8+.5)),at(.31*t-.2*o,.31*o+.2*t,4)]}var Tt=[25.7,-.95,3.85],ve=[[23.72,.12,.27],[25.02,1.02,.22],[24.3,-1.75,.42]];function xe(t,o){let s=t-Tt[0],e=o-Tt[1],p=(.8*s+.6*e)/1.9,n=.8*e-.6*s,i=Math.atan2(n,p),d=(v,h,r)=>r*Math.exp(-(((i-v)/h)**2)),c=Tt[2]+.2*Math.sin(7*i+.4)+.12*Math.sin(13*i+2)-d(1.62,.2,1.05)-d(.72,.34,.85)-d(2.8,.22,.8),f=Math.hypot(p,n)-c;return 1.7*Math.max(f,...ve.map(([v,h,r],m)=>{let u=t-v,x=o-h;return r*(1+.22*Math.sin(3*Math.atan2(x,u)+m))-Math.hypot(u,x)}))}function Me(t,o){let s=.866*t+.5*o,e=.866*o-.5*t,p=e+1.5*Math.sin(.13*s+.6)+.5*Math.sin(.41*s+.25*e),n=Math.round(p/8.4),i=Math.abs(p-8.4*n);return .5+.5*Math.max(-1.5,Math.min(1.5,i-1.7-.62*Math.sin(.17*s+2.1*n+.9),xe(t,o)))}function ge(t,o){let s=Math.min(1,Math.max(0,(Me(t,o)-.4)/.2));return s*s*(3-2*s)}var R=2.25;function je(t,o){return .215*(.7+.5*de(t,o)[0])*(.85+.15*ge(t,o))}var Ce=1.02,Vt=(t,o)=>.62*(at(.23*t+.11*o,.23*o-.11*t,1)-.5)+.38*(at(.61*t-.34*o,.61*o+.34*t,2)-.5);var Je=vt.has("ground"),Xt=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Yt=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Jt=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function we(t,{N:o,x0:s,z0:e,cw:p,ch:n}){let d=7.839999999999999;for(let c of[Xt,Jt,Yt])for(let f=1;f<c.length;f++){let[v,h]=c[f-1],[r,m]=c[f],u=r-v,x=m-h,a=u*u+x*x,l=Math.max(0,Math.floor((Math.min(v,r)-2.8-s)/p)),M=Math.min(o-1,Math.ceil((Math.max(v,r)+2.8-s)/p)),w=Math.max(0,Math.floor((Math.min(h,m)-2.8-e)/n)),g=Math.min(o-1,Math.ceil((Math.max(h,m)+2.8-e)/n));for(let F=w;F<=g;F++){let z=e+F*n-h;for(let T=l;T<=M;T++){let b=s+T*p-v,E=Math.max(0,Math.min(1,(b*u+z*x)/a)),N=b-E*u,k=z-E*x,y=N*N+k*k;if(y>=d)continue;let _=(F*o+T)*4;t[_]=Math.max(t[_],Math.round(255*(1-P(1.6,2.8,Math.sqrt(y)))))}}}}var P=(t,o,s)=>{let e=Math.min(Math.max((s-t)/(o-t),0),1);return e*e*(3-2*e)};function ye(t,o){let s=Math.sin(t*127.1+o*311.7)*43758.5453;return s-Math.floor(s)}function zt(t,o,s,e=0,p=0){let{N:n,x0:i,z0:d,cw:c,ch:f}=t;function v(u,x,a,l){let M=new Int32Array(n),w=new Float64Array(n),g=Math.floor(u*a+l);for(let F=0;F<n;F++){let z=(u+F*x)*a+l,T=Math.floor(z),b=z-T;M[F]=T-g,w[F]=b*b*(3-2*b)}return{first:g,index:M,weight:w,n:M[n-1]+2}}let h=v(i,c,o,e),r=v(d,f,s,p),m=new Float64Array(h.n*r.n);for(let u=0;u<r.n;u++)for(let x=0;x<h.n;x++)m[x+u*h.n]=ye(h.first+x,r.first+u);return(u,x)=>{let a=h.index[u]+r.index[x]*h.n,l=h.weight[u],M=r.weight[x],w=m[a]*(1-l)+m[a+1]*l,g=m[a+h.n]*(1-l)+m[a+h.n+1]*l;return w*(1-M)+g*M}}var lt={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function Zt(t,o){let s=t-lt.x,e=o-lt.z,[p,n]=lt.turn,i=-(s*.866+e*.5)/Math.max(Math.hypot(s,e),.01);if(i<=0)return 0;let d=Math.hypot(Math.max(Math.abs(s*p-e*n)-lt.half[0],0),Math.max(Math.abs(s*n+e*p)-lt.half[1],0));return P(0,.5,i)*(1-P(6,14,d))}function be({N:t,cw:o,ch:s,h:e},p,n,i){let d=(o+s)*.25,c=Math.max(o,s);for(let f=0,v=0;f<t;f++)for(let h=0;h<t;h++,v++){let r=i[v]-n[v],m=Math.abs(r),u=r-Math.sign(r)*Math.min(d,m*.5);if(m<2*c&&h>0&&h<t-1&&f>0&&f<t-1){let x=(e[v+1]-e[v-1])/(2*o),a=(e[v+t]-e[v-t])/(2*s),l=Math.sqrt(x*x+a*a);if(l>.001){let M=Math.max(-m,Math.min(m,(p-e[v])/l));u+=(M-u)*(1-P(c,2*c,m))}}i[v]=Math.max(-8,Math.min(8,u))}return i}function Qe(t,o=.02,s={}){let{N:e,x0:p,z0:n,cw:i,ch:d,h:c}=t,f=Math.hypot(i,d),v=k=>{let y=new Float32Array(e*e);for(let _=0;_<e*e;_++)y[_]=k(_)?1e9:0;for(let _=0;_<e;_++)for(let A=0;A<e;A++){let L=_*e+A;if(!y[L])continue;let H=y[L];A>0&&(H=Math.min(H,y[L-1]+i)),_>0&&(H=Math.min(H,y[L-e]+d),A>0&&(H=Math.min(H,y[L-e-1]+f)),A<e-1&&(H=Math.min(H,y[L-e+1]+f))),y[L]=H}for(let _=e-1;_>=0;_--)for(let A=e-1;A>=0;A--){let L=_*e+A;if(!y[L])continue;let H=y[L];A<e-1&&(H=Math.min(H,y[L+1]+i)),_<e-1&&(H=Math.min(H,y[L+e]+d),A<e-1&&(H=Math.min(H,y[L+e+1]+f)),A>0&&(H=Math.min(H,y[L+e-1]+f))),y[L]=H}return y},h=v(k=>c[k]>o),r=v(k=>!(c[k]>o)),m=be(t,o,h,r),u=new Uint8Array(e*e*4);we(u,t);let x=zt(t,.075,.15,1.3,2.1),a=zt(t,.17,.3,5,9),l=vt.has("band")?zt(t,.3,.3):null,M=Math.max(1,Math.round(1.12/i)),w=Math.max(1,Math.round(.65/d)),g=e+M,F=new Float32Array(g*(e+w)).fill(9),z=(k,y)=>{let _=y*g+k;return F[_]<9?F[_]:F[_]=Vt(p+k*i,n+y*d)},T=(k,y)=>Math.max(-.17,Math.min(.12,.95*(z(k,y)-z(k+M,y+w))+.18*z(k,y)));for(let k=0;k<e;k++)for(let y=0;y<e;y++){let _=k*e+y,A=p+y*i,L=n+k*d,H=Math.max(y-1,0),C=Math.min(y+1,e-1),tt=Math.max(k-1,0),V=Math.min(k+1,e-1),Z=(c[k*e+C]-c[k*e+H])/((C-H)*i),et=(c[V*e+y]-c[tt*e+y])/((V-tt)*d),wt=Math.sqrt(Z*Z+1+et*et),X=(-Z*.84+.242-et*.485)/wt,W=Math.min(Math.max(1+.85*(X/.242-1),.75),1.3);W=1+(W-1)*(1-Zt(A,L));let ot=.62*(x(y,k)-.5)+.38*(a(y,k)-.5);if(ot=Math.tanh(4*ot)*.5,W*=1+.3*ot,h[_]&&(W*=(1.08-.23*P(2.5,9,h[_]))*(1+T(y,k)*(1-Zt(A,L)))),l){let mt=Math.hypot(15.3,5.4),Et=((A-11.5)*15.3+(L- -7.7)*5.4)/(mt*mt),te=-5.4/mt,ee=15.3/mt,St=(A-11.5)*te+(L- -7.7)*ee+2.5*(l(y,k)-.5),oe=P(-1,1.5,St)*(1-P(4,14,St))*P(-.1,.1,Et)*(1-P(.92,1.12,Et));W*=1-.52*oe}let yt=Math.min(1,Math.max(0,.5+(W-1)/.84));u[_*4+1]=Math.round(Math.min(h[_]/6,1)*255),u[_*4+2]=Math.round(yt*255),u[_*4+3]=Math.round((.5+m[_]/16)*255)}let b=new ct(u,e,e,nt,bt);b.magFilter=st,b.minFilter=st,b.generateMipmaps=!1,b.wrapS=b.wrapT=Nt,b.flipY=!1,b.needsUpdate=!0;let E=new K(p-.5*i,n-.5*d,e*i,e*d),N=Pt([ke,_e,Te]);return{tex:b,wear:N,uniforms:{uTurf:{value:null},uLateSun:qt,uHourAt:Lt,uSodTile:kt,uBedTile:Ot.bed,uTread:{value:N.texture},uTreadFrame:{value:N.frame},uWalkStones:{value:null},uWalkStoneBox:{value:new K(0,0,1,1)},uTreeFoot:{value:new ut(s.trunk?.[0]??-1e3,s.trunk?.[2]??-1e3)},uStoneFrame:{value:new K},uStoneHalf:{value:new ut},uHomeFrame:{value:new K},uHomeHalf:{value:new ut},uGround:{value:b},uGroundBox:{value:E}}}}function Ft(t){let o=[];for(let s=0;s+1<t.length;s++){let e=t[Math.max(s-1,0)],p=t[s],n=t[s+1],i=t[Math.min(s+2,t.length-1)],d=Math.max(1,Math.ceil(Math.hypot(n[0]-p[0],n[1]-p[1])/.8));for(let c=0;c<d;c++){let f=c/d,v=f*f,h=v*f;o.push([0,1].map(r=>.5*(2*p[r]+(-e[r]+n[r])*f+(2*e[r]-5*p[r]+4*n[r]-i[r])*v+(-e[r]+3*p[r]-3*n[r]+i[r])*h)))}}return o.push(t[t.length-1]),o}var ke=Ft(Xt),_e=Ft(Jt),Te=Ft(Yt),to=Ct,eo=Rt+`
#define WALK_REACH ${(2*ft).toFixed(3)}
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox; uniform float uLateSun,uHourAt;
${Dt}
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




float turfMassFrom(float here,vec2 p,float soft){
  vec2 q=vec2(.80*p.x+.60*p.y,.80*p.y-.60*p.x);
  float v=here+.15*(gpNoise(q*vec2(1.1,2.3))-.5)+.09*(gpNoise(q*vec2(4.1,8.3)+3.)-.5);


  float crown_=1.-smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))), wide_=soft+.26*(1.-crown_);
  return 1.-(1.-smoothstep(.5-wide_,.5+wide_,v))*mix(.26,.94,crown_)*(1.-.62*uLateSun);
}
float turfMass(vec2 p,float soft){ return turfMassFrom(texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).a,p,soft); }


uniform sampler2D uSodTile;
vec2 sod(vec2 p,float w){


  float leaf_=1.-smoothstep(.009,.032,w), dabs_=smoothstep(.007,.016,w)*(1.-smoothstep(.026,.10,w)), lod=log2(max(w,1e-5)*${(.52*1024/dt).toFixed(1)}); vec2 got=vec2(0.);
  if(leaf_>.01){
    vec3 a=textureLod(uSodTile,vec2(${Math.sin(R).toFixed(4)}*p.x-(${Math.cos(R).toFixed(4)})*p.y,${Math.cos(R).toFixed(4)}*p.x+${Math.sin(R).toFixed(4)}*p.y)/${dt.toFixed(2)},lod).rgb;
    got=leaf_*(a.rb-vec2(${_t.toFixed(3)},.5));
  }
  if(dabs_>.01){ float bend=gpNoise(p*.31+4.), some=smoothstep(.26,.60,gpNoise(p*.62+vec2(23.,7.))); vec2 b=p+1.9*(bend-.5)*vec2(${Math.sin(R+.3).toFixed(4)},${(-Math.cos(R+.3)).toFixed(4)});
    got.x+=.80*dabs_*(.35+.65*some)*(textureLod(uSodTile,vec2(${Math.sin(R+.3).toFixed(4)}*b.x-(${Math.cos(R+.3).toFixed(4)})*b.y,${Math.cos(R+.3).toFixed(4)}*b.x+${Math.sin(R+.3).toFixed(4)}*b.y)/${(dt*4.3).toFixed(2)}+.11,lod-2.1).r-${_t.toFixed(3)}); }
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

float duskLoose(vec2 p){ return smoothstep(.27,.55,gpNoise(vec2(dot(p,vec2(${Math.cos(R).toFixed(3)},${Math.sin(R).toFixed(3)}))*.55,dot(p,vec2(${(-Math.sin(R)).toFixed(3)},${Math.cos(R).toFixed(3)}))*1.35)+27.)); }
vec3 sodDusk(vec2 p,vec3 c){ float dusk_=atDusk(uHourAt); if(dusk_<.003||c.g<c.r)return c; float l=dot(c,vec3(.2126,.7152,.0722)), loose=duskLoose(p), deep_=1.-smoothstep(.05,.20,l);
  return mix(c*(1.+dusk_*deep_*(.72+.55*loose)*smoothstep(.008,.034,l)),vec3(.34,.33,.44)*(.35+3.*l),.26*dusk_*loose*smoothstep(.040,.085,l)*deep_); }
vec3 turfAir(vec2 p,float m){ float rim=smoothstep(.42,.92,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-.75*fullNight(uHourAt)); return mix(mix(vec3(.93,.945,.90),vec3(1.,.97,.86),greenSun(p)),mix(mix(vec3(1.34,1.34,1.72),vec3(1.12,1.08,1.16),greenSun(p)),mix(vec3(.96,1.03,1.48),vec3(.94,.96,.96),greenSun(p)),m),rim); }
#ifndef TURF_THIN
#define TURF_THIN 0.
#endif

vec2 bankLie(vec2 p){ vec2 e=(p-vec2(14.,-1.))*vec2(.0357,.0588); vec2 q=vec2(atan(e.y,e.x),length(e))*22.; q=vec2(q.x-.35*q.y,1.45*q.y); return vec2(${Math.sin(R).toFixed(4)}*q.x+(${Math.cos(R).toFixed(4)})*q.y,${Math.sin(R).toFixed(4)}*q.y-(${Math.cos(R).toFixed(4)})*q.x); }
vec3 turfMasses(vec3 c,vec2 p,float worn,float w,vec4 lawn){
  float k=(1.-smoothstep(.55,.90,worn))*(1.-smoothstep(.55,1.9,w))*(1.-smoothstep(58.,86.,distance(cameraPosition.xz,p))); if(k<.01)return c;
  float m=turfMassFrom(lawn.a,p,.045+.16*min(w,1.)); float day_=greenSun(p); m=mix(m,1.,.82*day_);


  float close_=1.-smoothstep(.007,.017,w), edge_=TURF_THIN*smoothstep(.62,.78,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-smoothstep(.60,.80,abs(dot(normalize(p-vec2(14.,-1.)+1e-4),vec2(${Math.cos(R).toFixed(4)},${Math.sin(R).toFixed(4)}))))); vec2 leaf=vec2(0.);
  if(edge_<.99)leaf=sod(p,w); if(edge_>.01)leaf=mix(leaf,sod(bankLie(p),w),edge_); leaf.x*=1.-mix(.55,.78,TURF_THIN)*close_;

  leaf.x*=1.+mix(1.25,.62,close_)*day_;
  leaf.x*=1.-.72*standing(p)*smoothstep(.10,.50,lawn.g)*(1.-smoothstep(.05,.20,worn))*(1.-smoothstep(.10,.34,w));
  vec3 brush=1.+leaf.x*mix(vec3(1.55,1.30,.92),vec3(1.75,1.35,.70),m)+leaf.y*vec3(.10,.02,-.10);
  return c*mix(vec3(1.),mix(vec3(.33,.53,.50),vec3(1.33,1.39,.88)*mix(1.,.77,day_),m)*turfSecond(p,m)*turfAir(p,m)*max(brush,.12),k);
}
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  vec4 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw);
  c=poolSun(c,greenSun(p)*(1.-smoothstep(.10,.40,worn)));
  c=turfMasses(c,p,worn,pixel,lawn);
  float under=.90*smoothstep(-.45,.25,lawn.g)*smoothstep(.045,.20,lawn.r)*mix(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)),1.,.84*(1.-smoothstep(.045,.160,pixel)))*(1.-.72*smoothstep(.06,.34,worn));
  c*=mix(vec3(1.),mix(mix(vec3(.46,.54,.50),vec3(.38,.47,.45),TURF_THIN),vec3(.58,.63,.60),smoothstep(.004,.010,pixel)),(1.-.72*smoothstep(.50,.80,length((p-vec2(14.,-1.))*vec2(.0357,.0588))))*standing(p)*mix(.85,1.,TURF_THIN)*smoothstep(-.12,.08,lawn.g)*(1.-smoothstep(.0095,.026,pixel))*(1.-smoothstep(.02,.20,worn)));
  return c*mix(vec3(1.),mix(vec3(.35,.49,.56),vec3(.74,.79,.54),greenSun(p))-TURF_THIN*vec3(.08,.12,.11),under);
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
float walkEdge(vec2 p){ return (texture2D(uTread,(p-uTreadFrame.xy)/uTreadFrame.zw).b-.5)*WALK_REACH; }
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
  if(by_>.01){ float mid_=by_*smoothstep(.04,.11,in_); vec2 l=walkSweep(p+.07,1.30,71.,hair,px), n=walkSweep(p+vec2(.71,.58),1.17,23.,hair,px); c*=mix(vec3(1.),l.y>.30?vec3(1.18,1.18,1.145):vec3(.86,.83,.83),l.x*mid_); c*=mix(vec3(1.),n.y>.40?vec3(1.17,1.17,1.135):vec3(.87,.84,.84),n.x*mid_); }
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



vec3 earthLate(vec3 e,vec2 p){ float patch_=gpNoise(p*.95+vec2(17.,5.))+.35*(gpNoise(p*2.7+33.)-.5);
  vec3 warm=vec3(.88,.71,.60)*mix(vec3(.86,.83,.84),vec3(1.08,1.07,1.04),smoothstep(.30,.72,patch_));

  float low_=smoothstep(.04,.12,uHourAt)*(1.-smoothstep(.26,.32,uHourAt))+smoothstep(.70,.78,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  vec3 own=e*mix(warm,vec3(1.),smoothstep(58.,86.,distance(cameraPosition.xz,p)));
  own=mix(own,vec3(dot(own,vec3(.30,.55,.15)))*vec3(1.04,.96,1.02),.48*low_)*(1.-low_*(.12+.10*(1.-smoothstep(.30,.72,patch_))));
  return own*mix(vec3(1.),vec3(.80,.60,.50),fullNight(uHourAt)); }



float vergeLots(vec2 p){ vec2 c=floor(p/.62); vec3 h=pathLots(c+307.); if(h.z<.78)return 0.; float d=length(p-(c+.5+(h.xy-.5)*.56)*.62)*(1.+.5*(gpNoise(p*21.)-.5)); return .17*(1.-smoothstep(.02,.13,d)); }
float vergeAt(vec2 p,float edge){ edge+=vergeLots(p); float end_=1.-smoothstep(.35,1.35,length(p-vec2(23.7,-.65)));
  return smoothstep(mix(.085-mix(.09,.23,smoothstep(.32,.68,gpNoise(p*.83+47.))),-.022,end_),mix(.150,.084,end_),edge+.07*(gpNoise(p*3.3+8.)-.5)); }
float vergeBare(vec2 p,float worn){ return worn+.62*(.66*gpNoise(p*9.)+.34*gpNoise(p*27.+4.)-.5); }

vec3 walkNear(vec3 turf,vec2 p,float edge,float px,out float soil){
  soil=0.; if(edge<-.30)return turf;
  turf*=1.-.22*smoothstep(-.27,-.06,edge)*(1.-smoothstep(.010,.030,px));
  float worn=vergeAt(p,edge); if(worn<.01)return turf;
  float fine=1.-smoothstep(.008,.026,px), k=.16+5.*px; vec2 e=vec2(.07,0.), g=vec2(walkEdge(p+e.xy)-walkEdge(p-e.xy),walkEdge(p+e.yx)-walkEdge(p-e.yx))/.14, out_=g/max(length(g),.05); float sun=dot(out_,vec2(.866,.500));

  float bare=mix(worn-.13,vergeBare(p,worn),fine)+fine*.16*(gpNoise(p*61.)-.5); soil=smoothstep(.5-k,.5+k,bare);
  turf*=mix(vec3(1.),vec3(1.30,1.12,.80),.75*worn*(1.-worn*.4));
  if(soil<.004)return turf;
  turf=mix(turf,vec3(.215,.180,.085)*walkShade(p),.88*smoothstep(.02,.42,soil));
  float high=fine>.01?smoothstep(.5-k,.5+k,vergeBare(p+vec2(.0208,.0120),worn)):soil, lots=gpNoise(p*1.9+13.);
  vec3 c=walkEarth(p,edge,px,out_);

  float lip=4.*soil*(1.-soil); c=mix(c,vec3(.250,.165,.120),.50*lip*fine*smoothstep(.20,.60,lots));
  float shade=max(.85*clamp(1.6*(soil-high),0.,1.)*fine,(1.-smoothstep(.0,.05+.11*lots,edge+.030*(gpNoise(p*9.+3.)-.5)))*mix(.30,.92,smoothstep(.30,-.35,sun)));

  float low_=smoothstep(.06,.14,uHourAt)*(1.-smoothstep(.27,.32,uHourAt))+smoothstep(.72,.80,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  if(low_>.01){ float reach_=low_*smoothstep(.10,-.45,sun)*(.12+.20*lots), finger_=.16*(gpNoise(p*vec2(9.3,8.1)+21.)-.5)+.07*(gpNoise(p*27.+5.)-.5);
    shade=max(shade,.80*low_*(1.-smoothstep(reach_*.55,reach_,edge+finger_))*earthSun); }
  shade=max(shade,.62*fine*(1.-smoothstep(.45,1.,soil))*smoothstep(.10,.55,gpNoise(p*2.3+17.))); c*=mix(vec3(1.),vec3(.600,.565,.735),shade*mix(.45,1.,earthSun));
  return mix(turf,earthLate(c,p),soil);
}
float dirtSkin(vec2 p){ return .66*gpNoise(p*vec2(1.7,2.1))+.34*gpNoise(p*4.9+5.); }
vec3 groundDirt(vec3 c,vec2 xz,float footprint){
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
  return mix(close,mix(turf,earthLate(e,xz),soil*(1.-.16*fullNight(uHourAt))),far);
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
  return c;
}
`,I=.1;function oo(t){let s=Math.min(...t.map(c=>c.x))-.3,e=Math.min(...t.map(c=>c.z))-.3,p=Math.ceil((Math.max(...t.map(c=>c.x))+.3-s)/I),n=Math.ceil((Math.max(...t.map(c=>c.z))+.3-e)/I),i=new Uint8Array(p*n*4);for(let c of t){let f=Math.max(0,Math.floor((c.x-c.r-.2-s)/I)),v=Math.min(p-1,Math.floor((c.x+c.r+.2-s)/I)),h=Math.max(0,Math.floor((c.z-c.r-.2-e)/I)),r=Math.min(n-1,Math.floor((c.z+c.r+.2-e)/I));for(let m=h;m<=r;m++)for(let u=f;u<=v;u++){let x=s+(u+.5)*I,a=e+(m+.5)*I,l=c.x-x,M=c.z-a;if(Math.abs(l)>.199||Math.abs(M)>.199)continue;let w=(m*p+u)*4,g=Math.hypot(l,M)-c.r;if(i[w+2]){let F=(i[w]/255*2-1)*.2,z=(i[w+1]/255*2-1)*.2;if(Math.hypot(F,z)-i[w+2]/255*.15<=g)continue}i[w]=Math.round((l/.2*.5+.5)*255),i[w+1]=Math.round((M/.2*.5+.5)*255),i[w+2]=Math.max(1,Math.min(255,Math.ceil(c.r/.15*255))),i[w+3]=255}}let d=new ct(i,p,n,nt,bt);return d.magFilter=d.minFilter=At,d.generateMipmaps=!1,d.flipY=!1,d.needsUpdate=!0,d.name="walk-stones",{texture:d,box:new K(s,e,p*I,n*I)}}var{abs:rt,min:B,max:Q,sqrt:Qt}=Math,ze={x:2.229,z:1.014,w:1.4,d:.62},gt=ze;function j(t,o,s,e){let p=Q(rt(t)-s,0),n=Q(rt(o)-e,0);return Qt(p*p+n*n)}function Fe(t,o){let{x:[s,e],z:[p,n]}=Bt,i=j(t-(s+e)*.5,o-(p+n)*.5,(e-s)*.5,(n-p)*.5),d=j(t-gt.x,o-gt.z,gt.w*.5+.045,gt.d*.5+.048),c=j(t-1.466,o+8.19,.94,.54),f=.048+j(t-1.466,o+8.708,1.036,.298),v=B(rt(t+1.921),rt(t-5.838)),h=.074+j(v,o-.927,.524,.208);return B(i,d,c,f,h)}function Ee(t,o,s,e){if(!e||t<-9||t>-2||s<-11||s>-5)return 0;let p=e[0]*t+e[8]*s+e[12]-1.466,n=e[2]*t+e[10]*s+e[14]+8.38,i=B(1,j(p,n,1.04,.485)/.53);return B(0,.026-(o+e[13]))*(1-i*i*(3-2*i))}function no(t,o,s,e,p,n,i,d){if(o>=.6)return Ee(t,o,s,e);let c=p(t,s);if(c>=.25)return 0;let f=c-o,v=B(1,(.25-c)/.1),h=v*v*(3-2*v);if(n){let r=1-.54*h;for(let m=i;m<i+2;m++){let u=n.getX(m),x=n.getZ(m),a=n.getY(m);(u*d.x)**2+(x*d.z)**2>.11**2||n.setXYZ(m,u*r,a+B(0,-.016/d.y-a)*h,x*r)}}return(f-Q(.012,B(.023,f)))*h}function Se(t,o,s,e){let p=1/0;if(s&&t>-16&&t<14&&o>-19&&o<14&&(p=Fe(s[0]*t+s[8]*o+s[12],s[2]*t+s[10]*o+s[14])),o>6&&o<22&&t>4&&t<17&&(p=B(p,.96*Q(0,$t(t,o)))),o<-10&&t<0&&t>-17){let n=t+7.86,i=o+19.78;p=B(p,j(.849*n+.529*i,.529*n-.849*i,.622,2.778))}if(t>18&&t<35&&o>-10&&o<6){let n=t-26.71,i=o+2.185,d=rt(.788*n+.6157*i),c=rt(.6157*n-.788*i);p=B(p,j(d-.882,c-.338,.112,.111),.249+j(d,c,.954,.37))}if(t>2&&t<21&&o>-15&&o<0&&(p=B(p,j(t-8.956,o+8.255,.109,.105),j(t-14.102,o+7.162,.109,.105))),e&&t>34){let n=t-e.x,i=o-e.z;p=B(p,j(n,i,.27,.75),j(n-e.rug.f,i-e.rug.r,e.rug.halfF+.03,e.rug.halfR+.03),j(n-e.creel.f,i-e.creel.r,.34,.34))}return p}function Ne(t,o){return .5+.31*Math.sin(2.32*t+2.83*o+.41*Math.sin(1.1*o-.3*t))+.19*Math.sin(4.17*t-5.16*o)}function co(t,o,s,e,p){let n=t.attributes.position,i=t.attributes._height??t.attributes._height4,d=e?.tex?.image,c=e?.uniforms.uGroundBox.value,f=d?.data,v=d?.width,h=d?.height,r=o.x,m=o.z;return(u,x,a,l,M,w=0)=>{let g=Se(u,a,s,p),F=1/0;if(f&&x<.6){let _=(u-c.x)*v/c.z-1,A=(a-c.y)*h/c.w-1,L=Math.floor(_),H=Math.floor(A),C=_-L,tt=A-H;if(L>=0&&L<v-1&&H>=0&&H<h-1){let V=4*(L+H*v)+3,Z=V+4*v,et=f[V]+(f[V+4]-f[V])*C,wt=f[Z]+(f[Z+4]-f[Z])*C,X=8-(et+(wt-et)*tt)*(16/255);if(X<2.3){if(X<.044)return 0;let W=Ut(u,a),ot=Ne(u,a),yt=.075+.403*W-(.6-.36*W)*ot,pt=X-yt;if(pt<.133)return 0;g=B(g,pt*(.85+.15*B(1,pt/.75))),F=.22+.205*ot+.54*X}else g=B(g,X)}}if(g<.035)return 0;if(g>5.84||(g-.39)*w>.68)return 32767;let z=0,T=0;for(let _=l;_<l+M;_++){let A=n.getX(_)*r,L=n.getZ(_)*m;z=Q(z,A*A+L*L),T=Q(T,i.getX(_))}let b=Qt(z),E=.367*T,N=g-.022,k=b+E,y=N<k?N/k:(N-E)/Q(1e-4,b);return F<1/0&&(T>F&&(y=B(y,F/T)),T*B(1,y)<.115)||y<.081?0:B(32767,Math.floor(y*(32767/8)))}}export{Oe as a,vt as b,ht as c,ce as d,Pt as e,it as f,de as g,Me as h,ge as i,R as j,je as k,Ce as l,Je as m,Qe as n,ke as o,_e as p,Te as q,to as r,eo as s,I as t,oo as u,ze as v,Ee as w,no as x,Se as y,Ne as z,co as A};
