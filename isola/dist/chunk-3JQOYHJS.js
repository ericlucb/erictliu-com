import{b as Ut,c as Gt,d as $t}from"./chunk-NXZV3RCW.js";import{d as Lt,g as Ot}from"./chunk-B57XIO7B.js";import{a as Rt,b as Dt}from"./chunk-S6VOK5HU.js";import{c as Et,d as qt,f as At}from"./chunk-RIU5VS4J.js";import{C as ot,F as St,J as lt,gb as mt,ja as Ht,ka as pt,pa as Q,x as zt}from"./chunk-R64ELLYF.js";var yt={value:null},ut=1.25,kt=.307,te=`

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
}`;function Ae(t,o=1024){yt.value=Dt(t,te,o,"sod").paint().texture}var ee=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],oe=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),dt=new Set(ee.filter(t=>!oe.has(t))),Bt=[...dt].map(t=>{let o="LOOK_"+t.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var L=.05,S=800,D=720,$=-12,B=-20,{smoothstep:G}=Ht,Ct=.34;function st(t,o){return(o===2?.1:.16)*Math.sin(.38*t+o*2.1)+.05*Math.sin(t*1.05+.7)}function se(t,o){return o===1?.34+.07*Math.sin(t*.5+1):o===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var O=1.75,rt=t=>(t-$)/L-.5,nt=t=>(t-B)/L-.5;function re(t,o,s,e,f){let{a:r,b:c,u:x,v:u,len:v,s0:g}=t,p=r+v*x,n=c+v*u,m=Math.max(0,Math.floor(rt(Math.min(r,p)-O))),i=Math.min(S-1,Math.ceil(rt(Math.max(r,p)+O))),l=Math.max(0,Math.floor(nt(Math.min(c,n)-O))),a=Math.min(D-1,Math.ceil(nt(Math.max(c,n)+O)));for(let h=l;h<=a;h++){let d=B+(h+.5)*L-c;for(let y=m,M=h*S+m;y<=i;y++,M++){let N=$+(y+.5)*L-r,F=Math.max(0,Math.min(v,N*x+d*u)),T=N-F*x,k=d-F*u,z=T*T+k*k;z>=o[M]||(o[M]===O*O&&f.push(M),o[M]=z,s[M]=d*x-N*u<0?-1:1,e[M]=g+F)}}}function It(t,o,s,e,f){let r=Math.max(s,Math.min(e,t[o]));t[o]=Math.round(t[o]+(r-t[o])*f)}function ne(t,o,s,e,f,r,c){let x=s-st(e,f),u=e*10,v=Math.min(c[0].length-1,Math.floor(u)),g=Math.min(c[0].length-1,v+1),p=c[x<0?0:1],n=p[v]+(p[g]-p[v])*(u-v)-Math.abs(x)+.038+.045*Math.sin(2.3*e+(x<0?1.7:4.1)+f)+.03*Math.sin(3.9*e+(x<0?0:2.6)),m=G(e,0,.5)*(1-G(e,r-2.4,r-.8))*(1-G(Math.abs(s),1.35,1.7));if(m<=0)return;let i=G(n,-.18,.33),l=G(n,.12,.5),a=255*.66*i,h=255*.84*Math.sqrt(i);It(t,2*o,a*(1-.22*l),a+255*.34*l,m),It(t,2*o+1,h*(1-.1*l),h+255*(.16*l+.24*G(n,-.6,-.1)*(1-i)),m)}function ce(t,o,s,e){let f=Math.ceil(s*10)+1,r=[new Float32Array(f),new Float32Array(f)],c=24,x=1.2/c;for(let u=0,v=0;u<f;u++){let g=Math.min(s-1e-4,u*.1);for(;v<o.length-1&&g>=o[v].s0+o[v].len;)v++;let p=o[v],n=g-p.s0,m=st(g,e);for(let i=0;i<2;i++)for(let l=0;l<c;l++){let a=m+(i?1:-1)*(l+.5)*x,h=2*(Math.round(nt(p.b+n*p.v+a*p.u))*S+Math.round(rt(p.a+n*p.u-a*p.v)));.69*t[h]+.31*t[h+1]>255*Ct&&(r[i][u]+=x)}}return r.map(u=>u.map((v,g)=>{let p=0,n=0;for(let m=-24;m<=24;m++){let i=Math.exp(-m*m/160);p+=i*u[Math.max(0,Math.min(f-1,g+m))],n+=i}return p/n}))}function ie(t,o){let s=new Float32Array(S*D).fill(O*O),e=new Float32Array(S*D),f=new Float32Array(S*D);for(let r of[0,2]){let c=0,x=o[r],u=[],v=x.slice(1).map(([p,n],m)=>{let[i,l]=x[m],a=Math.hypot(p-i,n-l),h=c;return c+=a,{a:i,b:l,u:(p-i)/a,v:(n-l)/a,len:a,s0:h}}),g=ce(t,v,c,r);for(let p of v)re(p,s,e,f,u);for(let p of u){let n=Math.sqrt(s[p]);s[p]=O*O,(n<1.1||t[2*p+1])&&ne(t,p,e[p]*n,f[p],r,c,g)}}}function jt(t){let o=367,s=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,e=new Float32Array(S*D*2);function f(n,m,i,l,a){let h=(n-$)/L-.5,d=(m-B)/L-.5;for(let y=Math.max(0,Math.ceil(d-11));y<=Math.min(D-1,d+11);y++)for(let M=Math.max(0,Math.ceil(h-11));M<=Math.min(S-1,h+11);M++){let N=(M-h)*L,F=(y-d)*L,T=N*i+F*l,k=F*i-N*l,z=1-T*T*20-k*k*64,H=1-T*T*3.45-k*k*5.4,b=2*(y*S+M);z>0&&(e[b]+=a*z*z),H>0&&(e[b+1]+=a*H*H)}}for(let[n,m]of t.entries()){let i=0,l=m.slice(1).map(([d,y],M)=>{let[N,F]=m[M],T=d-N,k=y-F,z=Math.hypot(T,k);return i+=z,{x:N,z:F,u:T/z,v:k/z,start:i-z,end:i}}),a=[132,48,138][n],h=[4.3,3.1,1.35][n];for(let d=0;d<a;d++){let y=d%9===0,M=(s()+s()+s()-1.5)*.78+(y?(d%2?1:-1)*1.13:0),N=6.283*s(),F=.51+.21*s(),T=d%2?1:-1,k=0,z=i-s()**2*h;for(let H=s()*F;H<z;H+=F+.11*(s()-.5)){for(;H>l[k].end;)k++;let b=l[k],w=H-b.start,_=n===1?0:1-G(H,.15,2.2),E=se(H,n)+.3*_,A=M+.19*Math.sin(N+H*1.12)+.13*(s()-.5),q=st(H,n)+E*A+T*(.068+.042*s()),C=b.x+w*b.u-q*b.v,X=b.z+w*b.v+q*b.u;f(C,X,b.u,b.v,(y?.72:1)*(1-G(H,z-.85,z))),T=-T}}}let r=new Uint8Array(e.length);for(let n=0;n<e.length;n+=2)e[n+1]&&(r[n]=Math.round(255*(1-Math.exp(-.154*e[n]))),r[n+1]=Math.round(255*(1-Math.exp(-.027*e[n+1]))));ie(r,t);for(let n=Math.floor((11-B)/L);n<D;n++){let m=B+(n+.5)*L;for(let i=Math.floor((9-$)/L);i<(12-$)/L;i++){let l=$+(i+.5)*L,a=$t(l,m);if(!a)continue;let h=2*(n*S+i);r[h]=Math.max(r[h],Math.round(255*.73*a)),r[h+1]=Math.max(r[h+1],Math.round(255*.84*Math.sqrt(a)))}}{let n=t[1],m=0,i=0;for(let l=1;l<n.length;l++)m+=Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1]);for(let l=1;l<n.length;l++){let[a,h]=n[l-1],d=Math.hypot(n[l][0]-a,n[l][1]-h),y=(n[l][0]-a)/d,M=(n[l][1]-h)/d,N=(T,k,z)=>Math.max(0,Math.floor((Math.min(T,T+z*d)-1-k)/L)),F=(T,k,z,H)=>Math.min(H-1,Math.ceil((Math.max(T,T+z*d)+1-k)/L));for(let T=N(h,B,M);T<=F(h,B,M,D);T++)for(let k=N(a,$,y);k<=F(a,$,y,S);k++){let z=$+(k+.5)*L-a,H=B+(T+.5)*L-h,b=Math.max(0,Math.min(d,z*y+H*M)),w=H*y-z*M,_=z*y+H*M-b,E=i+b,A=Math.hypot(w-st(E,1),_),q=(1-G(A,.04,.27+.05*Math.sin(E*.9+1)+.03*Math.sin(E*2.7)))*(1-G(E,m-3.4,m-1.4));if(q<=0)continue;let C=2*(T*S+k);r[C]=Math.max(r[C],Math.round(255*.66*q)),r[C+1]=Math.max(r[C+1],Math.round(255*.84*Math.sqrt(q)))}i+=d}}e=null;let c=he(r,t),x=new mt(c,S,D,lt);x.minFilter=x.magFilter=ot,x.needsUpdate=!0;let u=new Q($,B,L*S,L*D);function v(n,m,i=0){let l=(n-$)/L-.5,a=(m-B)/L-.5,h=Math.floor(l),d=Math.floor(a);if(h<0||d<0||h>=S-1||d>=D-1)return 0;let y=(d*S+h)*2+i,M=y+2*S;return((r[y]*(1-l+h)+r[y+2]*(l-h))*(1-a+d)+(r[M]*(1-l+h)+r[M+2]*(l-h))*(a-d))/255}function g(n,m){let i=Math.max(0,Math.min(S-1.001,(n-$)/L-.5)),l=Math.max(0,Math.min(D-1.001,(m-B)/L-.5)),a=Math.floor(i),h=Math.floor(l),d=4*(h*S+a)+2,y=d+4*S,M=i-a,N=l-h;return(((c[d]*(1-M)+c[d+4]*M)*(1-N)+(c[y]*(1-M)+c[y+4]*M)*N)/255-.5)*2*ct}function p(n){for(let m=1;m<D-2;m++)for(let i=1,l=4*(m*S+1)+2;i<S-2;i++,l+=4){let a=c[l]-127.5,h=c[l+4]-127.5,d=c[l+4*S]-127.5;if(a<0==h<0&&a<0==d<0)continue;let y=a<0!=h<0,M=y?a/(a-h):a/(a-d),N=$+(i+.5+(y?M:0))*L,F=B+(m+.5+(y?0:M))*L,T=g(N+.05,F)-g(N-.05,F),k=g(N,F+.05)-g(N,F-.05),z=Math.hypot(T,k);z>.02&&n(N,F,T/z,k/z)}}return{texture:x,frame:u,sample:v,edge:g,rims:p}}var ct=.36,vt=(t,o)=>{let s=Math.imul(t,374761393)+Math.imul(o,668265263)|0;return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296};function at(t,o){let s=Math.floor(t),e=Math.floor(o),f=G(t-s,0,1),r=G(o-e,0,1),c=(x,u,v)=>x+(u-x)*v;return c(c(vt(s,e),vt(s+1,e),f),c(vt(s,e+1),vt(s+1,e+1),f),r)}function he(t,o){let s=S*D,e=new Uint8Array(s),f=a=>.69*t[2*a]+.31*t[2*a+1]-255*Ct;for(let a=0;a<s;a++)e[a]=f(a)>0?1:0;let r=new Uint8Array(s);for(let a=0;a<s;a++){if(!t[2*a+1]||r[a])continue;let h=e[a],d=[a];r[a]=1;let y=!1;for(let M=0;M<d.length;M++)for(let N of[-1,1,-S,S]){let F=d[M]+N;if(!(F<0||F>=s)){if(!t[2*F+1]){y=!0;continue}!r[F]&&e[F]===h&&(r[F]=1,d.push(F))}}if(d.length<(h?160:60)&&(h||!y))for(let M of d)e[M]=2+(h?0:1)}let c=Math.fround(ct+.3),x=Math.fround((c/L)**2),u=new Float32Array(s).fill(x),v=Math.ceil(c/L),g=a=>e[a]===1||e[a]===3,p=[];for(let a=2;a<D-2;a++)for(let h=2,d=a*S+2;h<S-2;h++,d++)if(!(!t[2*d+1]&&!t[2*d+3]&&!t[2*(d+S)+1]))for(let y of[1,S]){if(g(d)===g(d+y))continue;let M=Math.abs(f(d)),N=Math.abs(f(d+y)),F=e[d]<2&&e[d+y]<2?M/Math.max(M+N,1e-6):.5,T=h+(y===1?F:0),k=a+(y===1?0:F);for(let z=Math.max(2,Math.ceil(k-v));z<=Math.min(D-3,k+v);z++){let H=(z-k)*(z-k),b=Math.sqrt(Math.max(0,v*v-H));for(let w=Math.max(2,Math.ceil(T-b)),_=z*S+w;w<=Math.min(S-3,T+b);w++,_++){let E=(w-T)*(w-T)+H;E<u[_]&&(u[_]===x&&p.push(_),u[_]=E)}}}for(let a=0;a<s;a++){let h=u[a]===x?c:Math.sqrt(u[a])*L;u[a]=g(a)?h:-h}let{ways:n,bench:m}=fe(o),i=u.slice();for(let a=0;a<2;a++)for(let[h,d,y]of[[u,i,1],[i,u,S]])for(let M of p)d[M]=.375*h[M]+.25*(h[M-y]+h[M+y])+.0625*(h[M-2*y]+h[M+2*y]);for(let a of p)m[a]>-9&&(u[a]=.18*u[a]+.82*m[a]);for(let a of p){let h=$+(a%S+.5)*L,d=B+(Math.floor(a/S)+.5)*L;Math.abs(u[a])<c-.02&&(u[a]+=(m[a]>-9?.75:1)*(.115*(at(h*1.55+3,d*1.55)-.5)+.085*(at(h*3.7,d*3.7+9)-.5)+.045*(at(h*7.3+5,d*7.3)-.5))-(m[a]>-9?.25:1)*(.045+.15*G(at(h*.83+17,d*.83+5),.44,.7))-(m[a]>-9?.13:.05)*G(at(h*1.9+31,d*1.9+11),.48,.86)),m[a]>-9&&(u[a]=Math.max(u[a],m[a]-.115))}let l=new Uint8Array(4*s);for(let a=0;a<s;a++)l[4*a]=t[2*a],l[4*a+1]=t[2*a+1],l[4*a+2]=Math.round(255*Math.max(0,Math.min(1,.5+u[a]/(2*ct)))),l[4*a+3]=n[a];return l}function fe(t){let o=new Float32Array(S*D).fill(O*O),s=new Uint8Array(S*D),e=new Float32Array(S*D).fill(-10),f=new Float32Array(2*S*D);for(let[r,c]of t.entries()){let x=0,u=c.reduce((v,[g,p],n)=>n?v+Math.hypot(g-c[n-1][0],p-c[n-1][1]):0,0);for(let v=1;v<c.length;v++){let[g,p]=c[v-1],n=Math.hypot(c[v][0]-g,c[v][1]-p),m=(c[v][0]-g)/n,i=(c[v][1]-p)/n,l=g+n*m,a=p+n*i,h=[m*m-i*i,2*m*i],d=Math.max(0,Math.floor(rt(Math.min(g,l)-O))),y=Math.min(S-1,Math.ceil(rt(Math.max(g,l)+O))),M=Math.max(0,Math.floor(nt(Math.min(p,a)-O))),N=Math.min(D-1,Math.ceil(nt(Math.max(p,a)+O)));for(let F=M;F<=N;F++)for(let T=d,k=F*S+d;T<=y;T++,k++){let z=$+(T+.5)*L-g,H=B+(F+.5)*L-p,b=Math.max(0,Math.min(n,z*m+H*i)),w=(z-b*m)**2+(H-b*i)**2;if(w<O*O){let _=((1-w/(O*O))/(w+.03))**2*(r===1?G(x+b,.3,2.8):1);f[2*k]+=_*h[0],f[2*k+1]+=_*h[1]}if(w<o[k]){o[k]=w;let _=x+b;e[k]=r===1&&_>.9?.235+.035*Math.sin(_*.9+1)+.02*Math.sin(_*2.7)-.3*G(_,u-3.2,u-1.2)-Math.hypot(H*m-z*i-st(_,1),z*m+H*i-b):-10}}x+=n}}for(let r=0;r<s.length;r++)(f[2*r]||f[2*r+1])&&(s[r]=Math.round((.5*Math.atan2(f[2*r+1],f[2*r])/Math.PI+1)%1*255));return{ways:s,bench:e}}var xt=(t,o,s)=>{let e=Math.imul(t,374761393)+Math.imul(o,668265263)+Math.imul(s,1274126177)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},tt=(t,o,s)=>{let e=Math.floor(t),f=Math.floor(o),r=t-e,c=o-f,x=r*r*(3-2*r),u=c*c*(3-2*c),v=(g,p,n)=>g+(p-g)*n;return v(v(xt(e,f,s),xt(e+1,f,s),x),v(xt(e,f+1,s),xt(e+1,f+1,s),x),u)};function le(t,o){let s=.7*tt(.16*t+.077*o,.16*o-.077*t,1)+.22*tt(.61*t-.34*o,.61*o+.34*t,2)+.08*tt(.9*t+1.25*o,.9*o-1.25*t,3);return[Math.min(1,Math.max(0,(s-.5)*1.8+.5)),tt(.31*t-.2*o,.31*o+.2*t,4)]}var _t=[25.7,-.95,3.85],pe=[[23.72,.12,.27],[25.02,1.02,.22],[24.3,-1.75,.42]];function me(t,o){let s=t-_t[0],e=o-_t[1],f=(.8*s+.6*e)/1.9,r=.8*e-.6*s,c=Math.atan2(r,f),x=(g,p,n)=>n*Math.exp(-(((c-g)/p)**2)),u=_t[2]+.2*Math.sin(7*c+.4)+.12*Math.sin(13*c+2)-x(1.62,.2,1.05)-x(.72,.34,.85)-x(2.8,.22,.8),v=Math.hypot(f,r)-u;return 1.7*Math.max(v,...pe.map(([g,p,n],m)=>{let i=t-g,l=o-p;return n*(1+.22*Math.sin(3*Math.atan2(l,i)+m))-Math.hypot(i,l)}))}function ue(t,o){let s=.866*t+.5*o,e=.866*o-.5*t,f=e+1.5*Math.sin(.13*s+.6)+.5*Math.sin(.41*s+.25*e),r=Math.round(f/8.4),c=Math.abs(f-8.4*r);return .5+.5*Math.max(-1.5,Math.min(1.5,c-1.7-.62*Math.sin(.17*s+2.1*r+.9),me(t,o)))}function de(t,o){let s=Math.min(1,Math.max(0,(ue(t,o)-.4)/.2));return s*s*(3-2*s)}var R=2.25;function Ue(t,o){return .215*(.7+.5*le(t,o)[0])*(.85+.15*de(t,o))}var Ge=1.38,Kt=(t,o)=>.62*(tt(.23*t+.11*o,.23*o-.11*t,1)-.5)+.38*(tt(.61*t-.34*o,.61*o+.34*t,2)-.5);var Ve=dt.has("ground"),Wt=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Vt=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Zt=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function ve(t,{N:o,x0:s,z0:e,cw:f,ch:r}){let x=7.839999999999999;for(let u of[Wt,Zt,Vt])for(let v=1;v<u.length;v++){let[g,p]=u[v-1],[n,m]=u[v],i=n-g,l=m-p,a=i*i+l*l,h=Math.max(0,Math.floor((Math.min(g,n)-2.8-s)/f)),d=Math.min(o-1,Math.ceil((Math.max(g,n)+2.8-s)/f)),y=Math.max(0,Math.floor((Math.min(p,m)-2.8-e)/r)),M=Math.min(o-1,Math.ceil((Math.max(p,m)+2.8-e)/r));for(let N=y;N<=M;N++){let F=e+N*r-p;for(let T=h;T<=d;T++){let k=s+T*f-g,z=Math.max(0,Math.min(1,(k*i+F*l)/a)),H=k-z*i,b=F-z*l,w=H*H+b*b;if(w>=x)continue;let _=(N*o+T)*4;t[_]=Math.max(t[_],Math.round(255*(1-K(1.6,2.8,Math.sqrt(w)))))}}}}var K=(t,o,s)=>{let e=Math.min(Math.max((s-t)/(o-t),0),1);return e*e*(3-2*e)};function xe(t,o){let s=Math.sin(t*127.1+o*311.7)*43758.5453;return s-Math.floor(s)}function bt(t,o,s,e=0,f=0){let{N:r,x0:c,z0:x,cw:u,ch:v}=t;function g(i,l,a,h){let d=new Int32Array(r),y=new Float64Array(r),M=Math.floor(i*a+h);for(let N=0;N<r;N++){let F=(i+N*l)*a+h,T=Math.floor(F),k=F-T;d[N]=T-M,y[N]=k*k*(3-2*k)}return{first:M,index:d,weight:y,n:d[r-1]+2}}let p=g(c,u,o,e),n=g(x,v,s,f),m=new Float64Array(p.n*n.n);for(let i=0;i<n.n;i++)for(let l=0;l<p.n;l++)m[l+i*p.n]=xe(p.first+l,n.first+i);return(i,l)=>{let a=p.index[i]+n.index[l]*p.n,h=p.weight[i],d=n.weight[l],y=m[a]*(1-h)+m[a+1]*h,M=m[a+p.n]*(1-h)+m[a+p.n+1]*h;return y*(1-d)+M*d}}var it={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function Pt(t,o){let s=t-it.x,e=o-it.z,[f,r]=it.turn,c=-(s*.866+e*.5)/Math.max(Math.hypot(s,e),.01);if(c<=0)return 0;let x=Math.hypot(Math.max(Math.abs(s*f-e*r)-it.half[0],0),Math.max(Math.abs(s*r+e*f)-it.half[1],0));return K(0,.5,c)*(1-K(6,14,x))}function ge({N:t,cw:o,ch:s,h:e},f,r,c){let x=(o+s)*.25,u=Math.max(o,s);for(let v=0,g=0;v<t;v++)for(let p=0;p<t;p++,g++){let n=c[g]-r[g],m=Math.abs(n),i=n-Math.sign(n)*Math.min(x,m*.5);if(m<2*u&&p>0&&p<t-1&&v>0&&v<t-1){let l=(e[g+1]-e[g-1])/(2*o),a=(e[g+t]-e[g-t])/(2*s),h=Math.sqrt(l*l+a*a);if(h>.001){let d=Math.max(-m,Math.min(m,(f-e[g])/h));i+=(d-i)*(1-K(u,2*u,m))}}c[g]=Math.max(-8,Math.min(8,i))}return c}function Ze(t,o=.02,s={}){let{N:e,x0:f,z0:r,cw:c,ch:x,h:u}=t,v=Math.hypot(c,x),g=b=>{let w=new Float32Array(e*e);for(let _=0;_<e*e;_++)w[_]=b(_)?1e9:0;for(let _=0;_<e;_++)for(let E=0;E<e;E++){let A=_*e+E;if(!w[A])continue;let q=w[A];E>0&&(q=Math.min(q,w[A-1]+c)),_>0&&(q=Math.min(q,w[A-e]+x),E>0&&(q=Math.min(q,w[A-e-1]+v)),E<e-1&&(q=Math.min(q,w[A-e+1]+v))),w[A]=q}for(let _=e-1;_>=0;_--)for(let E=e-1;E>=0;E--){let A=_*e+E;if(!w[A])continue;let q=w[A];E<e-1&&(q=Math.min(q,w[A+1]+c)),_<e-1&&(q=Math.min(q,w[A+e]+x),E<e-1&&(q=Math.min(q,w[A+e+1]+v)),E>0&&(q=Math.min(q,w[A+e-1]+v))),w[A]=q}return w},p=g(b=>u[b]>o),n=g(b=>!(u[b]>o)),m=ge(t,o,p,n),i=new Uint8Array(e*e*4);ve(i,t);let l=bt(t,.075,.15,1.3,2.1),a=bt(t,.17,.3,5,9),h=dt.has("band")?bt(t,.3,.3):null,d=Math.max(1,Math.round(1.12/c)),y=Math.max(1,Math.round(.65/x)),M=e+d,N=new Float32Array(M*(e+y)).fill(9),F=(b,w)=>{let _=w*M+b;return N[_]<9?N[_]:N[_]=Kt(f+b*c,r+w*x)},T=(b,w)=>Math.max(-.17,Math.min(.12,.95*(F(b,w)-F(b+d,w+y))+.18*F(b,w)));for(let b=0;b<e;b++)for(let w=0;w<e;w++){let _=b*e+w,E=f+w*c,A=r+b*x,q=Math.max(w-1,0),C=Math.min(w+1,e-1),X=Math.max(b-1,0),P=Math.min(b+1,e-1),W=(u[b*e+C]-u[b*e+q])/((C-q)*c),Y=(u[P*e+w]-u[X*e+w])/((P-X)*x),Mt=Math.sqrt(W*W+1+Y*Y),V=(-W*.84+.242-Y*.485)/Mt,j=Math.min(Math.max(1+.85*(V/.242-1),.75),1.3);j=1+(j-1)*(1-Pt(E,A));let J=.62*(l(w,b)-.5)+.38*(a(w,b)-.5);if(J=Math.tanh(4*J)*.5,j*=1+.3*J,p[_]&&(j*=(1.08-.23*K(2.5,9,p[_]))*(1+T(w,b)*(1-Pt(E,A)))),h){let ft=Math.hypot(15.3,5.4),Ft=((E-11.5)*15.3+(A- -7.7)*5.4)/(ft*ft),Yt=-5.4/ft,Jt=15.3/ft,Nt=(E-11.5)*Yt+(A- -7.7)*Jt+2.5*(h(w,b)-.5),Qt=K(-1,1.5,Nt)*(1-K(4,14,Nt))*K(-.1,.1,Ft)*(1-K(.92,1.12,Ft));j*=1-.52*Qt}let wt=Math.min(1,Math.max(0,.5+(j-1)/.84));i[_*4+1]=Math.round(Math.min(p[_]/6,1)*255),i[_*4+2]=Math.round(wt*255),i[_*4+3]=Math.round((.5+m[_]/16)*255)}let k=new mt(i,e,e,lt,St);k.magFilter=ot,k.minFilter=ot,k.generateMipmaps=!1,k.wrapS=k.wrapT=zt,k.flipY=!1,k.needsUpdate=!0;let z=new Q(f-.5*c,r-.5*x,e*c,e*x),H=jt([Me,we,ye]);return{tex:k,wear:H,uniforms:{uTurf:{value:null},uLateSun:Et,uHourAt:qt,uSodTile:yt,uBedTile:Rt.bed,uTread:{value:H.texture},uTreadFrame:{value:H.frame},uTreeFoot:{value:new pt(s.trunk?.[0]??-1e3,s.trunk?.[2]??-1e3)},uStoneFrame:{value:new Q},uStoneHalf:{value:new pt},uHomeFrame:{value:new Q},uHomeHalf:{value:new pt},uGround:{value:k},uGroundBox:{value:z}}}}function Tt(t){let o=[];for(let s=0;s+1<t.length;s++){let e=t[Math.max(s-1,0)],f=t[s],r=t[s+1],c=t[Math.min(s+2,t.length-1)],x=Math.max(1,Math.ceil(Math.hypot(r[0]-f[0],r[1]-f[1])/.8));for(let u=0;u<x;u++){let v=u/x,g=v*v,p=g*v;o.push([0,1].map(n=>.5*(2*f[n]+(-e[n]+r[n])*v+(2*e[n]-5*f[n]+4*r[n]-c[n])*g+(-e[n]+3*f[n]-3*r[n]+c[n])*p)))}}return o.push(t[t.length-1]),o}var Me=Tt(Wt),we=Tt(Zt),ye=Tt(Vt),Xe=Bt,Ye=Lt+`
#define WALK_REACH ${(2*ct).toFixed(3)}
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox; uniform float uLateSun,uHourAt;
${At}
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


  float leaf_=1.-smoothstep(.009,.032,w), dabs_=smoothstep(.007,.016,w)*(1.-smoothstep(.026,.10,w)), lod=log2(max(w,1e-5)*${(.52*1024/ut).toFixed(1)}); vec2 got=vec2(0.);
  if(leaf_>.01){
    vec3 a=textureLod(uSodTile,vec2(${Math.sin(R).toFixed(4)}*p.x-(${Math.cos(R).toFixed(4)})*p.y,${Math.cos(R).toFixed(4)}*p.x+${Math.sin(R).toFixed(4)}*p.y)/${ut.toFixed(2)},lod).rgb;
    got=leaf_*(a.rb-vec2(${kt.toFixed(3)},.5));
  }
  if(dabs_>.01){ float bend=gpNoise(p*.31+4.), some=smoothstep(.26,.60,gpNoise(p*.62+vec2(23.,7.))); vec2 b=p+1.9*(bend-.5)*vec2(${Math.sin(R+.3).toFixed(4)},${(-Math.cos(R+.3)).toFixed(4)});
    got.x+=.80*dabs_*(.35+.65*some)*(textureLod(uSodTile,vec2(${Math.sin(R+.3).toFixed(4)}*b.x-(${Math.cos(R+.3).toFixed(4)})*b.y,${Math.cos(R+.3).toFixed(4)}*b.x+${Math.sin(R+.3).toFixed(4)}*b.y)/${(ut*4.3).toFixed(2)}+.11,lod-2.1).r-${kt.toFixed(3)}); }
  return got;
}

float byDay(){ return 1.-smoothstep(.015,.085,uHourAt)+smoothstep(.90,.985,uHourAt); }

float standing(vec2 p){ return (1.-smoothstep(.15,.24,uHourAt)+smoothstep(.62,.74,uHourAt))*smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))); }
float greenSun(vec2 p){ return byDay()*smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))); }

vec3 poolSun(vec3 c,float day_){ return c*mix(1.,clamp(pow(.215/max(dot(c,vec3(.2126,.7152,.0722)),.02),.75),.70,1.6),day_); }

vec3 turfSecond(vec2 p,float m){ return mix(vec3(1.),mix(vec3(.66,.82,.96),vec3(.80,.89,.86),greenSun(p)),m*smoothstep(.47,.61,gpNoise(p*.155+vec2(2.6,5.1))+.10*(gpNoise(p*.9+3.)-.5))); }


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

vec2 sodLaid(vec2 p,float w,float close_){
  vec2 leaf=sod(p,w); if(close_>.01){ vec2 q=vec2(${Math.sin(R).toFixed(4)}*p.x-(${Math.cos(R).toFixed(4)})*p.y,${Math.cos(R).toFixed(4)}*p.x+${Math.sin(R).toFixed(4)}*p.y);

    float quiet_=1.; if(TURF_THIN>.5){ float a_=gpNoise(q*vec2(5.1,2.2)+9.), b_=gpNoise(q*vec2(4.3,1.3)+31.); quiet_=smoothstep(.26,.46,.6*b_+.4*a_); q+=vec2(.10*(b_-.5),.24*(a_-.5)); }
    leaf.x=mix(leaf.x,mix(.55,.22,TURF_THIN)*leaf.x+mix(.85,1.10,TURF_THIN)*max(mix(1.,.9,TURF_THIN)*sodLay(q/mix(vec2(.040,.165),vec2(.026,.150),TURF_THIN)+3.7,mix(.06,.045,TURF_THIN)+w/mix(.040,.030,TURF_THIN)),.85*sodLay(vec2(.97*q.x-.24*q.y,.24*q.x+.97*q.y)/mix(vec2(.030,.120),vec2(.020,.110),TURF_THIN)+11.3,mix(.07,.05,TURF_THIN)+w/mix(.030,.024,TURF_THIN)))*mix(1.,.35+.75*quiet_,TURF_THIN)-mix(.145,.165,TURF_THIN)*mix(.45,1.,quiet_),close_); }
  return leaf;
}
vec3 turfMasses(vec3 c,vec2 p,float worn,float w,vec4 lawn){
  float k=(1.-smoothstep(.55,.90,worn))*(1.-smoothstep(.55,1.9,w))*(1.-smoothstep(58.,86.,distance(cameraPosition.xz,p))); if(k<.01)return c;
  float m=turfMassFrom(lawn.a,p,.045+.16*min(w,1.)); float day_=greenSun(p); m=mix(m,1.,.82*day_);


  float close_=(1.-smoothstep(.007,.017,w))*byDay(), edge_=TURF_THIN*smoothstep(.62,.78,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-smoothstep(.60,.80,abs(dot(normalize(p-vec2(14.,-1.)+1e-4),vec2(${Math.cos(R).toFixed(4)},${Math.sin(R).toFixed(4)}))))); vec2 leaf=vec2(0.);
  if(edge_<.99)leaf=sodLaid(p,w,close_); if(edge_>.01)leaf=mix(leaf,sodLaid(bankLie(p),w,close_),edge_);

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
  c*=mix(vec3(1.),mix(mix(vec3(.46,.54,.50),vec3(.50,.56,.50),TURF_THIN),vec3(.58,.63,.60),smoothstep(.004,.010,pixel)),(1.-.72*smoothstep(.50,.80,length((p-vec2(14.,-1.))*vec2(.0357,.0588))))*standing(p)*mix(.85,1.,TURF_THIN)*smoothstep(-.10,.30,lawn.g)*(1.-smoothstep(.0095,.026,pixel))*(1.-smoothstep(.02,.20,worn)));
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
  vec4 brush=texture2D(uGardenBrush,vec2(p.x+.46*p.y,p.y-.42*p.x)*.83); float fine=1.-smoothstep(.004,.014,px), hair=fine*(brush.g-.5)+.4*(brush.r-.5), sun=dot(out_,vec2(.866,.500)), by_=1.-smoothstep(.008,.026,px);

  float sway=gpNoise(p*1.15+7.), inward=in_+.085*(sway-.5)+.030*hair; vec3 warm=vec3(.665,.440,.236), pale=vec3(.750,.540,.306), deep=vec3(.440,.300,.232);
  vec3 c=mix(warm,pale,smoothstep(.10,.30,inward)*(.30+.70*smoothstep(.34,.58,gpNoise(p*.74+19.)+.10*hair))); float side_=.05+.10*gpNoise(p*1.7+37.); c=mix(vec3(.585,.408,.262),c,smoothstep(side_-.025,side_+.035,in_+.03*hair));
  float lee=(1.-smoothstep(-.35,.25,sun))*smoothstep(.40,.60,gpNoise(p*.72+53.)+.12*(gpNoise(p*4.1+5.)-.5)); c=mix(deep,c,smoothstep(-.012,.030,in_+.03-lee*(.042+.110*gpNoise(p*1.9+5.))-.02*hair));

  float here=smoothstep(.40,.52,gpNoise(p*1.55+61.)+.10*hair), aside=1.-smoothstep(.05,.17,in_), few=max(here*mix(.80,1.,aside),mix(.34,.55,aside));
  if(by_>.01){ float mid_=by_*smoothstep(.04,.11,in_); vec2 l=walkSweep(p+.07,1.30,71.,hair,px), n=walkSweep(p+vec2(.71,.58),1.17,23.,hair,px); c*=mix(vec3(1.),l.y>.30?vec3(1.18,1.18,1.145):vec3(.86,.83,.83),l.x*mid_); c*=mix(vec3(1.),n.y>.40?vec3(1.17,1.17,1.135):vec3(.87,.84,.84),n.x*mid_); }
  if(by_*few>.01){ vec3 b=walkPull(p+.13,.135,19.,hair,px,.6); few*=.62;
     c*=mix(vec3(1.),b.z>.48?vec3(1.15,1.13,1.08):vec3(.830,.790,.815),b.x*by_*few); }

  float tread=smoothstep(.235,.285,in_+.17*(gpNoise(p*1.3+71.)-.5)+.05*(gpNoise(p*5.1+3.)-.5)+.03*hair)*smoothstep(.19,.38,gpNoise(p*.83+29.)+.10*hair); c=mix(c,vec3(.850,.655,.405),.78*tread);
  vec2 low_=(p-vec2(10.42,7.38))*mat2(.86,-.51,.51,.86)*vec2(1.9,3.7); float dip=length(low_)+.75*(gpNoise(p*3.4+7.)-.5)+.25*(gpNoise(p*9.+2.)-.5)+.12*hair; if(dip<1.2){ float in2=1.-smoothstep(.50,.88,dip); c*=mix(vec3(1.),vec3(1.10,1.09,1.06),(1.-smoothstep(1.02,1.16,dip))*(1.-in2)); c*=mix(vec3(1.),vec3(.760,.725,.755),in2)*(1.-.10*(1.-smoothstep(.10,.50,dip))); }

  c*=mix(vec3(1.),vec3(1.07,1.05,.99),earthSun*smoothstep(.44,.64,gpNoise(p*.62+vec2(3.,11.))+.12*hair));

  if(px<.013){ float seen=1.-smoothstep(.007,.013,px); vec4 k=walkGrit(p+.31,.135,.42*aside*smoothstep(.02,.05,in_),113.,px); c=mix(c,vec3(.660,.450,.262)*(.28+1.35*k.g),k.a*seen*.92);
    vec4 b=walkGrit(p+vec2(.13,.07),.29,.15*smoothstep(.06,.13,in_),211.,px); c=mix(c,vec3(.760,.590,.410)*(.42+1.02*b.g),b.a*seen*.85); }

  if(px<.0085){ float big=1.-smoothstep(.0045,.0085,px); vec4 g=walkGrit(p,.066,.16*few*aside,5.,px); g.a*=big; c=mix(c,g.rgb,g.a); }
  if(px<.0042){ float small=1.-smoothstep(.0022,.0042,px); vec4 g=walkGrit(p+.017,.024,.002+.10*few*aside,31.,px); g.a*=small; c=mix(c,g.rgb,g.a*.92);
    c*=1.+small*(.10*(brush.a-.12)+.13*(gpNoise(p*vec2(170.,190.))-.5)); }
  return c*walkShade(p);
}

float walkSod(vec2 p,vec2 out_,float size,float seed,float px,float edge){
  vec2 c=floor(p/size+.5); vec3 h=pathLots(c+seed); vec2 d=p-(c+(h.xy-.5)*.30)*size; float a=(h.z-.5)*1.5, co=cos(a), si=sin(a); vec2 u=vec2(co*out_.x-si*out_.y,si*out_.x+co*out_.y);
  float along=clamp(dot(d,u)/size/.84+.5,0.,1.), side=dot(d,vec2(-u.y,u.x))/size-(h.x-.5)*.34*along*along, k=.7*px/size+.02; return smoothstep(-k,k,.088*(1.-along*along)*(.7+.6*h.y)-abs(side))*step(.02,along)*mix(-.12,1.,along)*(.5+h.y)*(1.-smoothstep(-.006,.006,edge-dot(d+.42*size*u,out_)));
}

vec3 earthLate(vec3 e){ return e*mix(vec3(1.),vec3(.47,.60,.64),fullNight(uHourAt)); }

vec3 walkNear(vec3 turf,vec2 p,float edge,float px,out float soil){
  soil=0.; if(edge<-.30)return turf;
  float fine=1.-smoothstep(.006,.020,px); vec2 e=vec2(.07,0.);
  vec2 g=vec2(walkEdge(p+e.xy)-walkEdge(p-e.xy),walkEdge(p+e.yx)-walkEdge(p-e.yx))/.14; float steep=length(g), full=smoothstep(.15,.6,steep); vec2 out_=g/max(steep,.05);
  float sod=(1.-smoothstep(.004,.016,px))*smoothstep(-.30,-.10,edge)*full; if(sod>.01){ vec3 tip=vec3(walkSod(p,out_,.078,3.,px,edge),walkSod(p,out_,.066,47.,px,edge),walkSod(p,out_,.051,83.,px,edge)); turf*=1.+sod*dot(tip,vec3(.30,.26,.24))*vec3(1.,.86,.50);
    edge-=sod*max(tip.x,max(tip.y,tip.z))*mix(.004,.085,smoothstep(.38,.66,gpNoise(p*2.9+61.))); }

  float lots=gpNoise(p*1.9+13.)*.72+gpNoise(p*6.3+3.)*.28; edge+=.030*(gpNoise(p*11.)-.5)+fine*.012*(gpNoise(p*34.+5.)-.5)+fine*.005*(gpNoise(p*95.)-.5);

  float high=.034*smoothstep(.40,.60,lots)*full*(1.-smoothstep(.016,.05,px))*smoothstep(.12,.24,earthHigh), k=.62*px+.0006;
  vec2 tilt=earthEye.xz/max(earthEye.y,.28*length(earthEye.xz)+.01); float a=high*clamp(dot(out_,tilt),-2.,2.), top=edge+a;
  float lawn=1.-smoothstep(-k,k,top); if(lawn>.999)return turf*(1.+fine*(1.-smoothstep(.0,.014,-top))*vec3(.16,.12,.02)*smoothstep(.42,.60,lots)*(1.-fullNight(uHourAt)));
  vec3 c=walkEarth(p,edge,px,out_);

  float sun=dot(out_,vec2(.866,.500)), under=smoothstep(-.0025-k,.0025+k,edge+sun*high*2.5+.010*(gpNoise(p*17.+3.)-.5)*fine), crease=smoothstep(-k,.011+k,edge);
  c*=mix(vec3(1.),mix(vec3(.60,.585,.70),vec3(1.),under),mix(.45,1.,earthSun)); c*=mix(vec3(.66,.62,.66),vec3(1.),max(crease,1.-high*30.));

  float dark=(.008+.034*lots*lots)*smoothstep(.34,.56,lots)*full*smoothstep(.12,.24,earthHigh)*mix(1.7,.7,smoothstep(-.4,.3,sun))+.004*fine*(gpNoise(p*41.)-.5); c*=mix(vec3(.46,.38,.47),vec3(1.),max(smoothstep(-k,k,edge-dark),step(dark,.004)));

  float away=1.-smoothstep(-.45,-.10,sun), seen=1.-smoothstep(.0035,.0095,px); if(away*seen>.01&&edge>-.01&&edge<.16){ float far=edge/max(.35,-sun), across=dot(p,vec2(-.500,.866)), shade=0.;
    for(int i=0;i<2;i++){ float cell=i==0?.027:.019, x=(across+far*(i==0?.22:-.30))/cell+float(i)*.5, n=floor(x); vec3 h=pathLots(vec2(n,float(i)*17.+3.)); float long_=(.045+.115*h.x*h.y)*step(.24,h.z), wide=.30*(1.-far/max(long_,.001)); shade=max(shade,smoothstep(-k/cell,k/cell,wide-abs(x-n-.5+.16*(h.y-.5)))*step(far,long_)); }
    c*=mix(vec3(1.),vec3(.660,.600,.720),shade*away*seen*earthSun); }
  if(a>.0005){
    float up_=clamp(-edge/a,0.,1.), clod=gpNoise(p*46.)+.5*(gpNoise(p*103.+7.)-.5); vec3 cut=mix(vec3(.300,.182,.096),vec3(.205,.120,.066),smoothstep(.45,.55,up_*.8+.35*(clod-.5)+.1)); cut=mix(cut,cut*1.40,smoothstep(.62-.1,.62+.1,clod)*fine);
    cut*=mix(vec3(.86,.86,1.),vec3(1.38,1.26,1.05),smoothstep(-.2,.5,sun)*earthSun); float root=1.-smoothstep(.020,.045+9.*px,abs(gpNoise(vec2(p.x+p.y,p.x-p.y)*vec2(19.,37.)+3.*lots)-.5)); cut=mix(cut,vec3(.520,.380,.235),root*fine*.55*step(.66,gpNoise(p*4.3+21.)));

    float lap=smoothstep(.34,.45,.68*gpNoise(p*1.35+29.)+.32*gpNoise(p*5.3+9.)), down=1.-up_-lap*(.70+.75*gpNoise(p*39.+5.)); cut*=mix(vec3(1.),vec3(.58,.60,.68),fine);
    cut=mix(cut,turf*mix(.50,.95,up_)*(1.+.55*fine*walkSod(p,out_,.044,19.,px,-1.)),1.-smoothstep(-.10,.10,down));
    c=mix(cut,c,smoothstep(-k,k,edge)); }
  c=earthLate(c);
  float lost=fullNight(uHourAt)*smoothstep(.50,.66,gpNoise(p*1.25+83.)); if(lost>.01){ float reach=.02+.11*gpNoise(p*vec2(7.,8.3)+17.)+.05*gpNoise(p*23.+3.); c=mix(c,turf*.92,lost*(1.-smoothstep(.35*reach,reach,edge))*.86); }
  soil=1.-lawn; vec3 lip=turf*(1.+fine*vec3(.16,.12,.02)*smoothstep(.42,.60,lots)*(1.-fullNight(uHourAt))); return mix(c,lip,lawn);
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
  return mix(close,mix(turf,earthLate(e),soil*(1.-.16*fullNight(uHourAt))),far);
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
  return c;
}
`;var{abs:et,min:U,max:Z,sqrt:Xt}=Math,ke={x:2.229,z:1.014,w:1.4,d:.62},gt=ke;function I(t,o,s,e){let f=Z(et(t)-s,0),r=Z(et(o)-e,0);return Xt(f*f+r*r)}function _e(t,o){let{x:[s,e],z:[f,r]}=Ot,c=I(t-(s+e)*.5,o-(f+r)*.5,(e-s)*.5,(r-f)*.5),x=I(t-gt.x,o-gt.z,gt.w*.5+.045,gt.d*.5+.048),u=I(t-1.466,o+8.19,.94,.54),v=.048+I(t-1.466,o+8.708,1.036,.298),g=U(et(t+1.921),et(t-5.838)),p=.074+I(g,o-.927,.524,.208);return U(c,x,u,v,p)}function be(t,o,s,e){if(!e||t<-9||t>-2||s<-11||s>-5)return 0;let f=e[0]*t+e[8]*s+e[12]-1.466,r=e[2]*t+e[10]*s+e[14]+8.38,c=U(1,I(f,r,1.04,.485)/.53);return U(0,.026-(o+e[13]))*(1-c*c*(3-2*c))}function eo(t,o,s,e,f,r,c,x){if(o>=.6)return be(t,o,s,e);let u=f(t,s);if(u>=.25)return 0;let v=u-o,g=U(1,(.25-u)/.1),p=g*g*(3-2*g);if(r){let n=1-.54*p;for(let m=c;m<c+2;m++){let i=r.getX(m),l=r.getZ(m),a=r.getY(m);(i*x.x)**2+(l*x.z)**2>.11**2||r.setXYZ(m,i*n,a+U(0,-.016/x.y-a)*p,l*n)}}return(v-Z(.012,U(.023,v)))*p}function Te(t,o,s,e){let f=1/0;if(s&&t>-16&&t<14&&o>-19&&o<14&&(f=_e(s[0]*t+s[8]*o+s[12],s[2]*t+s[10]*o+s[14])),o>6&&o<22&&t>4&&t<17&&(f=U(f,.96*Z(0,Gt(t,o)))),o<-10&&t<0&&t>-17){let r=t+7.86,c=o+19.78;f=U(f,I(.849*r+.529*c,.529*r-.849*c,.622,2.778))}if(t>18&&t<35&&o>-10&&o<6){let r=t-26.71,c=o+2.185,x=et(.788*r+.6157*c),u=et(.6157*r-.788*c);f=U(f,I(x-.882,u-.338,.112,.111),.249+I(x,u,.954,.37))}if(t>2&&t<21&&o>-15&&o<0&&(f=U(f,I(t-8.956,o+8.255,.109,.105),I(t-14.102,o+7.162,.109,.105))),e&&t>34){let r=t-e.x,c=o-e.z;f=U(f,I(r,c,.27,.75),I(r-e.rug.f,c-e.rug.r,e.rug.halfF+.03,e.rug.halfR+.03),I(r-e.creel.f,c-e.creel.r,.34,.34))}return f}function Fe(t,o){return .5+.31*Math.sin(2.32*t+2.83*o+.41*Math.sin(1.1*o-.3*t))+.19*Math.sin(4.17*t-5.16*o)}function oo(t,o,s,e,f){let r=t.attributes.position,c=t.attributes._height??t.attributes._height4,x=e?.tex?.image,u=e?.uniforms.uGroundBox.value,v=x?.data,g=x?.width,p=x?.height,n=o.x,m=o.z;return(i,l,a,h,d,y=0)=>{let M=Te(i,a,s,f),N=1/0;if(v&&l<.6){let _=(i-u.x)*g/u.z-1,E=(a-u.y)*p/u.w-1,A=Math.floor(_),q=Math.floor(E),C=_-A,X=E-q;if(A>=0&&A<g-1&&q>=0&&q<p-1){let P=4*(A+q*g)+3,W=P+4*g,Y=v[P]+(v[P+4]-v[P])*C,Mt=v[W]+(v[W+4]-v[W])*C,V=8-(Y+(Mt-Y)*X)*(16/255);if(V<2.3){if(V<.044)return 0;let j=Ut(i,a),J=Fe(i,a),wt=.075+.403*j-(.6-.36*j)*J,ht=V-wt;if(ht<.133)return 0;M=U(M,ht*(.85+.15*U(1,ht/.75))),N=.22+.205*J+.54*V}else M=U(M,V)}}if(M<.035)return 0;if(M>5.84||(M-.39)*y>.68)return 32767;let F=0,T=0;for(let _=h;_<h+d;_++){let E=r.getX(_)*n,A=r.getZ(_)*m;F=Z(F,E*E+A*A),T=Z(T,c.getX(_))}let k=Xt(F),z=.367*T,H=M-.022,b=k+z,w=H<b?H/b:(H-z)/Z(1e-4,k);return N<1/0&&(T>N&&(w=U(w,N/T)),T*U(1,w)<.115)||w<.081?0:U(32767,Math.floor(w*(32767/8)))}}export{Ae as a,dt as b,st as c,se as d,jt as e,at as f,le as g,ue as h,de as i,R as j,Ue as k,Ge as l,Ve as m,Ze as n,Me as o,we as p,ye as q,Xe as r,Ye as s,ke as t,be as u,eo as v,Te as w,Fe as x,oo as y};
