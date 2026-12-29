import{b as Gt,c as Ut,d as $t}from"./chunk-NXZV3RCW.js";import{d as Lt,g as Ot}from"./chunk-B57XIO7B.js";import{a as Rt,b as Dt}from"./chunk-S6VOK5HU.js";import{c as Et,d as qt,f as At}from"./chunk-RIU5VS4J.js";import{C as st,F as St,J as lt,gb as mt,ja as Ht,ka as pt,pa as et,x as zt}from"./chunk-R64ELLYF.js";var yt={value:null},ut=1.25,_t=.307,ee=`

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
}`;function Le(t,o=1024){yt.value=Dt(t,ee,o,"sod").paint().texture}var oe=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],ae=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),dt=new Set(oe.filter(t=>!ae.has(t))),Bt=[...dt].map(t=>{let o="LOOK_"+t.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var A=.05,S=800,D=720,$=-12,B=-20,{smoothstep:G}=Ht,jt=.34;function nt(t,o){return(o===2?.1:.16)*Math.sin(.38*t+o*2.1)+.05*Math.sin(t*1.05+.7)}function re(t,o){return o===1?.34+.07*Math.sin(t*.5+1):o===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var O=1.75,Z=t=>(t-$)/A-.5,X=t=>(t-B)/A-.5;function ne(t,o,r,e,d){let{a:n,b:i,u:x,v:h,len:f,s0:p}=t,c=n+f*x,s=i+f*h,m=Math.max(0,Math.floor(Z(Math.min(n,c)-O))),u=Math.min(S-1,Math.ceil(Z(Math.max(n,c)+O))),v=Math.max(0,Math.floor(X(Math.min(i,s)-O))),a=Math.min(D-1,Math.ceil(X(Math.max(i,s)+O)));for(let l=v;l<=a;l++){let g=B+(l+.5)*A-i;for(let w=m,M=l*S+m;w<=u;w++,M++){let N=$+(w+.5)*A-n,F=Math.max(0,Math.min(f,N*x+g*h)),T=N-F*x,_=g-F*h,z=T*T+_*_;z>=o[M]||(o[M]===O*O&&d.push(M),o[M]=z,r[M]=g*x-N*h<0?-1:1,e[M]=p+F)}}}function It(t,o,r,e,d){let n=Math.max(r,Math.min(e,t[o]));t[o]=Math.round(t[o]+(n-t[o])*d)}function ce(t,o,r,e,d,n,i){let x=r-nt(e,d),h=e*10,f=Math.min(i[0].length-1,Math.floor(h)),p=Math.min(i[0].length-1,f+1),c=i[x<0?0:1],s=c[f]+(c[p]-c[f])*(h-f)-Math.abs(x)+.038+.045*Math.sin(2.3*e+(x<0?1.7:4.1)+d)+.03*Math.sin(3.9*e+(x<0?0:2.6)),m=G(e,0,.5)*(1-G(e,n-2.4,n-.8))*(1-G(Math.abs(r),1.35,1.7));if(m<=0)return;let u=G(s,-.18,.33),v=G(s,.12,.5),a=255*.66*u,l=255*.84*Math.sqrt(u);It(t,2*o,a*(1-.22*v),a+255*.34*v,m),It(t,2*o+1,l*(1-.1*v),l+255*(.16*v+.24*G(s,-.6,-.1)*(1-u)),m)}function ie(t,o,r,e){let d=Math.ceil(r*10)+1,n=[new Float32Array(d),new Float32Array(d)],i=24,x=1.2/i;for(let h=0,f=0;h<d;h++){let p=Math.min(r-1e-4,h*.1);for(;f<o.length-1&&p>=o[f].s0+o[f].len;)f++;let c=o[f],s=p-c.s0,m=nt(p,e);for(let u=0;u<2;u++)for(let v=0;v<i;v++){let a=m+(u?1:-1)*(v+.5)*x,l=2*(Math.round(X(c.b+s*c.v+a*c.u))*S+Math.round(Z(c.a+s*c.u-a*c.v)));.69*t[l]+.31*t[l+1]>255*jt&&(n[u][h]+=x)}}return n.map(h=>h.map((f,p)=>{let c=0,s=0;for(let m=-24;m<=24;m++){let u=Math.exp(-m*m/160);c+=u*h[Math.max(0,Math.min(d-1,p+m))],s+=u}return c/s}))}function he(t,o){let r=new Float32Array(S*D).fill(O*O),e=new Float32Array(S*D),d=new Float32Array(S*D);for(let n of[0,2]){let i=0,x=o[n],h=[],f=x.slice(1).map(([c,s],m)=>{let[u,v]=x[m],a=Math.hypot(c-u,s-v),l=i;return i+=a,{a:u,b:v,u:(c-u)/a,v:(s-v)/a,len:a,s0:l}}),p=ie(t,f,i,n);for(let c of f)ne(c,r,e,d,h);for(let c of h){let s=Math.sqrt(r[c]);r[c]=O*O,(s<1.1||t[2*c+1])&&ce(t,c,e[c]*s,d[c],n,i,p)}}}function Ct(t){let o=367,r=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,e=new Float32Array(S*D*2);function d(s,m,u,v,a){let l=(s-$)/A-.5,g=(m-B)/A-.5;for(let w=Math.max(0,Math.ceil(g-11));w<=Math.min(D-1,g+11);w++)for(let M=Math.max(0,Math.ceil(l-11));M<=Math.min(S-1,l+11);M++){let N=(M-l)*A,F=(w-g)*A,T=N*u+F*v,_=F*u-N*v,z=1-T*T*20-_*_*64,H=1-T*T*3.45-_*_*5.4,k=2*(w*S+M);z>0&&(e[k]+=a*z*z),H>0&&(e[k+1]+=a*H*H)}}for(let[s,m]of t.entries()){let u=0,v=m.slice(1).map(([g,w],M)=>{let[N,F]=m[M],T=g-N,_=w-F,z=Math.hypot(T,_);return u+=z,{x:N,z:F,u:T/z,v:_/z,start:u-z,end:u}}),a=[132,48,138][s],l=[4.3,3.1,1.35][s];for(let g=0;g<a;g++){let w=g%9===0,M=(r()+r()+r()-1.5)*.78+(w?(g%2?1:-1)*1.13:0),N=6.283*r(),F=.51+.21*r(),T=g%2?1:-1,_=0,z=u-r()**2*l;for(let H=r()*F;H<z;H+=F+.11*(r()-.5)){for(;H>v[_].end;)_++;let k=v[_],y=H-k.start,b=s===1?0:1-G(H,.15,2.2),E=re(H,s)+.3*b,L=M+.19*Math.sin(N+H*1.12)+.13*(r()-.5),q=nt(H,s)+E*L+T*(.068+.042*r()),j=k.x+y*k.u-q*k.v,J=k.z+y*k.v+q*k.u;d(j,J,k.u,k.v,(w?.72:1)*(1-G(H,z-.85,z))),T=-T}}}let n=new Uint8Array(e.length);for(let s=0;s<e.length;s+=2)e[s+1]&&(n[s]=Math.round(255*(1-Math.exp(-.154*e[s]))),n[s+1]=Math.round(255*(1-Math.exp(-.027*e[s+1]))));he(n,t);for(let s=Math.floor((11-B)/A);s<D;s++){let m=B+(s+.5)*A;for(let u=Math.floor((9-$)/A);u<(12-$)/A;u++){let v=$+(u+.5)*A,a=$t(v,m);if(!a)continue;let l=2*(s*S+u);n[l]=Math.max(n[l],Math.round(255*.73*a)),n[l+1]=Math.max(n[l+1],Math.round(255*.84*Math.sqrt(a)))}}{let s=t[1],m=0,u=0;for(let v=1;v<s.length;v++)m+=Math.hypot(s[v][0]-s[v-1][0],s[v][1]-s[v-1][1]);for(let v=1;v<s.length;v++){let[a,l]=s[v-1],g=Math.hypot(s[v][0]-a,s[v][1]-l),w=(s[v][0]-a)/g,M=(s[v][1]-l)/g,N=(T,_,z)=>Math.max(0,Math.floor((Math.min(T,T+z*g)-1-_)/A)),F=(T,_,z,H)=>Math.min(H-1,Math.ceil((Math.max(T,T+z*g)+1-_)/A));for(let T=N(l,B,M);T<=F(l,B,M,D);T++)for(let _=N(a,$,w);_<=F(a,$,w,S);_++){let z=$+(_+.5)*A-a,H=B+(T+.5)*A-l,k=Math.max(0,Math.min(g,z*w+H*M)),y=H*w-z*M,b=z*w+H*M-k,E=u+k,L=Math.hypot(y-nt(E,1),b),q=(1-G(L,.04,.27+.05*Math.sin(E*.9+1)+.03*Math.sin(E*2.7)))*(1-G(E,m-3.4,m-1.4));if(q<=0)continue;let j=2*(T*S+_);n[j]=Math.max(n[j],Math.round(255*.66*q)),n[j+1]=Math.max(n[j+1],Math.round(255*.84*Math.sqrt(q)))}u+=g}}Kt(t,(s,m)=>{n[2*s]=Math.max(n[2*s],Math.round(255*.66*m)),n[2*s+1]=Math.max(n[2*s+1],Math.round(255*.84*Math.sqrt(m)))}),e=null;let i=fe(n,t),x=new mt(i,S,D,lt);x.minFilter=x.magFilter=st,x.needsUpdate=!0;let h=new et($,B,A*S,A*D);function f(s,m,u=0){let v=(s-$)/A-.5,a=(m-B)/A-.5,l=Math.floor(v),g=Math.floor(a);if(l<0||g<0||l>=S-1||g>=D-1)return 0;let w=(g*S+l)*2+u,M=w+2*S;return((n[w]*(1-v+l)+n[w+2]*(v-l))*(1-a+g)+(n[M]*(1-v+l)+n[M+2]*(v-l))*(a-g))/255}function p(s,m){let u=Math.max(0,Math.min(S-1.001,(s-$)/A-.5)),v=Math.max(0,Math.min(D-1.001,(m-B)/A-.5)),a=Math.floor(u),l=Math.floor(v),g=4*(l*S+a)+2,w=g+4*S,M=u-a,N=v-l;return(((i[g]*(1-M)+i[g+4]*M)*(1-N)+(i[w]*(1-M)+i[w+4]*M)*N)/255-.5)*2*ct}function c(s){for(let m=1;m<D-2;m++)for(let u=1,v=4*(m*S+1)+2;u<S-2;u++,v+=4){let a=i[v]-127.5,l=i[v+4]-127.5,g=i[v+4*S]-127.5;if(a<0==l<0&&a<0==g<0)continue;let w=a<0!=l<0,M=w?a/(a-l):a/(a-g),N=$+(u+.5+(w?M:0))*A,F=B+(m+.5+(w?0:M))*A,T=p(N+.05,F)-p(N-.05,F),_=p(N,F+.05)-p(N,F-.05),z=Math.hypot(T,_);z>.02&&s(N,F,T/z,_/z)}}return{texture:x,frame:h,sample:f,edge:p,rims:c}}var ct=.36,vt=(t,o)=>{let r=Math.imul(t,374761393)+Math.imul(o,668265263)|0;return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296};function rt(t,o){let r=Math.floor(t),e=Math.floor(o),d=G(t-r,0,1),n=G(o-e,0,1),i=(x,h,f)=>x+(h-x)*f;return i(i(vt(r,e),vt(r+1,e),d),i(vt(r,e+1),vt(r+1,e+1),d),n)}function fe(t,o){let r=S*D,e=new Uint8Array(r),d=a=>.69*t[2*a]+.31*t[2*a+1]-255*jt;for(let a=0;a<r;a++)e[a]=d(a)>0?1:0;let n=new Uint8Array(r);for(let a=0;a<r;a++){if(!t[2*a+1]||n[a])continue;let l=e[a],g=[a];n[a]=1;let w=!1;for(let M=0;M<g.length;M++)for(let N of[-1,1,-S,S]){let F=g[M]+N;if(!(F<0||F>=r)){if(!t[2*F+1]){w=!0;continue}!n[F]&&e[F]===l&&(n[F]=1,g.push(F))}}if(g.length<(l?160:60)&&(l||!w))for(let M of g)e[M]=2+(l?0:1)}let i=Math.fround(ct+.3),x=Math.fround((i/A)**2),h=new Float32Array(r).fill(x),f=Math.ceil(i/A),p=a=>e[a]===1||e[a]===3,c=[];for(let a=2;a<D-2;a++)for(let l=2,g=a*S+2;l<S-2;l++,g++)if(!(!t[2*g+1]&&!t[2*g+3]&&!t[2*(g+S)+1]))for(let w of[1,S]){if(p(g)===p(g+w))continue;let M=Math.abs(d(g)),N=Math.abs(d(g+w)),F=e[g]<2&&e[g+w]<2?M/Math.max(M+N,1e-6):.5,T=l+(w===1?F:0),_=a+(w===1?0:F);for(let z=Math.max(2,Math.ceil(_-f));z<=Math.min(D-3,_+f);z++){let H=(z-_)*(z-_),k=Math.sqrt(Math.max(0,f*f-H));for(let y=Math.max(2,Math.ceil(T-k)),b=z*S+y;y<=Math.min(S-3,T+k);y++,b++){let E=(y-T)*(y-T)+H;E<h[b]&&(h[b]===x&&c.push(b),h[b]=E)}}}for(let a=0;a<r;a++){let l=h[a]===x?i:Math.sqrt(h[a])*A;h[a]=p(a)?l:-l}let{ways:s,bench:m}=le(o),u=h.slice();for(let a=0;a<2;a++)for(let[l,g,w]of[[h,u,1],[u,h,S]])for(let M of c)g[M]=.375*l[M]+.25*(l[M-w]+l[M+w])+.0625*(l[M-2*w]+l[M+2*w]);for(let a of c)m[a]>-9&&(h[a]=.18*h[a]+.82*m[a]);for(let a of c){let l=$+(a%S+.5)*A,g=B+(Math.floor(a/S)+.5)*A;Math.abs(h[a])<i-.02&&(h[a]+=(m[a]>-9?.75:1)*(.115*(rt(l*1.55+3,g*1.55)-.5)+.085*(rt(l*3.7,g*3.7+9)-.5)+.045*(rt(l*7.3+5,g*7.3)-.5))-(m[a]>-9?.25:1)*(.045+.15*G(rt(l*.83+17,g*.83+5),.44,.7))-(m[a]>-9?.13:.05)*G(rt(l*1.9+31,g*1.9+11),.48,.86)),m[a]>-9&&(h[a]=Math.max(h[a],m[a]-.115))}Kt(o,(a,l,g,w)=>{h[a]=w?h[a]+(g-h[a])*w:Math.max(h[a],g)});let v=new Uint8Array(4*r);for(let a=0;a<r;a++)v[4*a]=t[2*a],v[4*a+1]=t[2*a+1],v[4*a+2]=Math.round(255*Math.max(0,Math.min(1,.5+h[a]/(2*ct)))),v[4*a+3]=s[a];return v}function Kt(t,o){let r=(x,h,f,p,c)=>{for(let s=Math.ceil(X(f));s<=X(p);s++)for(let m=Math.ceil(Z(x));m<=Z(h);m++)c(s*S+m,$+(m+.5)*A,B+(s+.5)*A)};r(.9,4.6,-2.8,.1,(x,h,f)=>{let p=.6436*h-.7654*(f+1)-2.23,c=.7654*h+.6436*(f+1);if(c<1.02||c>3)return;let s=Math.min(.67-.33*G(c,1.36,2.45)+.035*Math.sin(5.3*c+(p<0?1.2:4))-Math.abs(p),2.95-c);s>-.3&&o(x,G(s,-.16,.16),s,0)});let e=t[2],d=0,n=e.reduce((x,[h,f],p)=>p?x+Math.hypot(h-e[p-1][0],f-e[p-1][1]):0,0),i=new Map;for(let x=1;x<e.length;x++){let[h,f]=e[x-1],p=Math.hypot(e[x][0]-h,e[x][1]-f),c=(e[x][0]-h)/p,s=(e[x][1]-f)/p;d+p>n-4.2&&r(Math.min(h,h+p*c)-1.1,Math.max(h,h+p*c)+1.1,Math.min(f,f+p*s)-1.1,Math.max(f,f+p*s)+1.1,(m,u,v)=>{let a=u-h,l=v-f,g=Math.max(0,Math.min(p,a*c+l*s)),w=Math.hypot(a-g*c,l-g*s),M=i.get(m);w<1.1&&!(M&&M[0]<=w)&&i.set(m,[w,d+g,l*c-a*s])}),d+=p}for(let[x,[h,f,p]]of i){let c=G(f,n-4,n-3);if(c>0){let s=.37+.03*Math.sin(2.1*f)+.02*Math.sin(5.3*f+(p<0?1:3))-h;o(x,c*G(s,-.16,.16),s,c)}}}function le(t){let o=new Float32Array(S*D).fill(O*O),r=new Uint8Array(S*D),e=new Float32Array(S*D).fill(-10),d=new Float32Array(2*S*D);for(let[n,i]of t.entries()){let x=0,h=i.reduce((f,[p,c],s)=>s?f+Math.hypot(p-i[s-1][0],c-i[s-1][1]):0,0);for(let f=1;f<i.length;f++){let[p,c]=i[f-1],s=Math.hypot(i[f][0]-p,i[f][1]-c),m=(i[f][0]-p)/s,u=(i[f][1]-c)/s,v=p+s*m,a=c+s*u,l=[m*m-u*u,2*m*u],g=Math.max(0,Math.floor(Z(Math.min(p,v)-O))),w=Math.min(S-1,Math.ceil(Z(Math.max(p,v)+O))),M=Math.max(0,Math.floor(X(Math.min(c,a)-O))),N=Math.min(D-1,Math.ceil(X(Math.max(c,a)+O)));for(let F=M;F<=N;F++)for(let T=g,_=F*S+g;T<=w;T++,_++){let z=$+(T+.5)*A-p,H=B+(F+.5)*A-c,k=Math.max(0,Math.min(s,z*m+H*u)),y=(z-k*m)**2+(H-k*u)**2;if(y<O*O){let b=((1-y/(O*O))/(y+.03))**2*(n===1?G(x+k,.3,2.8):1);d[2*_]+=b*l[0],d[2*_+1]+=b*l[1]}if(y<o[_]){o[_]=y;let b=x+k;e[_]=n===1&&b>.9?.235+.035*Math.sin(b*.9+1)+.02*Math.sin(b*2.7)-.3*G(b,h-3.2,h-1.2)-Math.hypot(H*m-z*u-nt(b,1),z*m+H*u-k):-10}}x+=s}}for(let n=0;n<r.length;n++)(d[2*n]||d[2*n+1])&&(r[n]=Math.round((.5*Math.atan2(d[2*n+1],d[2*n])/Math.PI+1)%1*255));return{ways:r,bench:e}}var xt=(t,o,r)=>{let e=Math.imul(t,374761393)+Math.imul(o,668265263)+Math.imul(r,1274126177)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},ot=(t,o,r)=>{let e=Math.floor(t),d=Math.floor(o),n=t-e,i=o-d,x=n*n*(3-2*n),h=i*i*(3-2*i),f=(p,c,s)=>p+(c-p)*s;return f(f(xt(e,d,r),xt(e+1,d,r),x),f(xt(e,d+1,r),xt(e+1,d+1,r),x),h)};function pe(t,o){let r=.7*ot(.16*t+.077*o,.16*o-.077*t,1)+.22*ot(.61*t-.34*o,.61*o+.34*t,2)+.08*ot(.9*t+1.25*o,.9*o-1.25*t,3);return[Math.min(1,Math.max(0,(r-.5)*1.8+.5)),ot(.31*t-.2*o,.31*o+.2*t,4)]}var bt=[25.7,-.95,3.85],me=[[23.72,.12,.27],[25.02,1.02,.22],[24.3,-1.75,.42]];function ue(t,o){let r=t-bt[0],e=o-bt[1],d=(.8*r+.6*e)/1.9,n=.8*e-.6*r,i=Math.atan2(n,d),x=(p,c,s)=>s*Math.exp(-(((i-p)/c)**2)),h=bt[2]+.2*Math.sin(7*i+.4)+.12*Math.sin(13*i+2)-x(1.62,.2,1.05)-x(.72,.34,.85)-x(2.8,.22,.8),f=Math.hypot(d,n)-h;return 1.7*Math.max(f,...me.map(([p,c,s],m)=>{let u=t-p,v=o-c;return s*(1+.22*Math.sin(3*Math.atan2(v,u)+m))-Math.hypot(u,v)}))}function de(t,o){let r=.866*t+.5*o,e=.866*o-.5*t,d=e+1.5*Math.sin(.13*r+.6)+.5*Math.sin(.41*r+.25*e),n=Math.round(d/8.4),i=Math.abs(d-8.4*n);return .5+.5*Math.max(-1.5,Math.min(1.5,i-1.7-.62*Math.sin(.17*r+2.1*n+.9),ue(t,o)))}function ve(t,o){let r=Math.min(1,Math.max(0,(de(t,o)-.4)/.2));return r*r*(3-2*r)}var R=2.25;function Ue(t,o){return .215*(.7+.5*pe(t,o)[0])*(.85+.15*ve(t,o))}var $e=1.38,Pt=(t,o)=>.62*(ot(.23*t+.11*o,.23*o-.11*t,1)-.5)+.38*(ot(.61*t-.34*o,.61*o+.34*t,2)-.5);var Ze=dt.has("ground"),Vt=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Zt=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Xt=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function xe(t,{N:o,x0:r,z0:e,cw:d,ch:n}){let x=7.839999999999999;for(let h of[Vt,Xt,Zt])for(let f=1;f<h.length;f++){let[p,c]=h[f-1],[s,m]=h[f],u=s-p,v=m-c,a=u*u+v*v,l=Math.max(0,Math.floor((Math.min(p,s)-2.8-r)/d)),g=Math.min(o-1,Math.ceil((Math.max(p,s)+2.8-r)/d)),w=Math.max(0,Math.floor((Math.min(c,m)-2.8-e)/n)),M=Math.min(o-1,Math.ceil((Math.max(c,m)+2.8-e)/n));for(let N=w;N<=M;N++){let F=e+N*n-c;for(let T=l;T<=g;T++){let _=r+T*d-p,z=Math.max(0,Math.min(1,(_*u+F*v)/a)),H=_-z*u,k=F-z*v,y=H*H+k*k;if(y>=x)continue;let b=(N*o+T)*4;t[b]=Math.max(t[b],Math.round(255*(1-K(1.6,2.8,Math.sqrt(y)))))}}}}var K=(t,o,r)=>{let e=Math.min(Math.max((r-t)/(o-t),0),1);return e*e*(3-2*e)};function ge(t,o){let r=Math.sin(t*127.1+o*311.7)*43758.5453;return r-Math.floor(r)}function kt(t,o,r,e=0,d=0){let{N:n,x0:i,z0:x,cw:h,ch:f}=t;function p(u,v,a,l){let g=new Int32Array(n),w=new Float64Array(n),M=Math.floor(u*a+l);for(let N=0;N<n;N++){let F=(u+N*v)*a+l,T=Math.floor(F),_=F-T;g[N]=T-M,w[N]=_*_*(3-2*_)}return{first:M,index:g,weight:w,n:g[n-1]+2}}let c=p(i,h,o,e),s=p(x,f,r,d),m=new Float64Array(c.n*s.n);for(let u=0;u<s.n;u++)for(let v=0;v<c.n;v++)m[v+u*c.n]=ge(c.first+v,s.first+u);return(u,v)=>{let a=c.index[u]+s.index[v]*c.n,l=c.weight[u],g=s.weight[v],w=m[a]*(1-l)+m[a+1]*l,M=m[a+c.n]*(1-l)+m[a+c.n+1]*l;return w*(1-g)+M*g}}var it={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function Wt(t,o){let r=t-it.x,e=o-it.z,[d,n]=it.turn,i=-(r*.866+e*.5)/Math.max(Math.hypot(r,e),.01);if(i<=0)return 0;let x=Math.hypot(Math.max(Math.abs(r*d-e*n)-it.half[0],0),Math.max(Math.abs(r*n+e*d)-it.half[1],0));return K(0,.5,i)*(1-K(6,14,x))}function Me({N:t,cw:o,ch:r,h:e},d,n,i){let x=(o+r)*.25,h=Math.max(o,r);for(let f=0,p=0;f<t;f++)for(let c=0;c<t;c++,p++){let s=i[p]-n[p],m=Math.abs(s),u=s-Math.sign(s)*Math.min(x,m*.5);if(m<2*h&&c>0&&c<t-1&&f>0&&f<t-1){let v=(e[p+1]-e[p-1])/(2*o),a=(e[p+t]-e[p-t])/(2*r),l=Math.sqrt(v*v+a*a);if(l>.001){let g=Math.max(-m,Math.min(m,(d-e[p])/l));u+=(g-u)*(1-K(h,2*h,m))}}i[p]=Math.max(-8,Math.min(8,u))}return i}function Xe(t,o=.02,r={}){let{N:e,x0:d,z0:n,cw:i,ch:x,h}=t,f=Math.hypot(i,x),p=k=>{let y=new Float32Array(e*e);for(let b=0;b<e*e;b++)y[b]=k(b)?1e9:0;for(let b=0;b<e;b++)for(let E=0;E<e;E++){let L=b*e+E;if(!y[L])continue;let q=y[L];E>0&&(q=Math.min(q,y[L-1]+i)),b>0&&(q=Math.min(q,y[L-e]+x),E>0&&(q=Math.min(q,y[L-e-1]+f)),E<e-1&&(q=Math.min(q,y[L-e+1]+f))),y[L]=q}for(let b=e-1;b>=0;b--)for(let E=e-1;E>=0;E--){let L=b*e+E;if(!y[L])continue;let q=y[L];E<e-1&&(q=Math.min(q,y[L+1]+i)),b<e-1&&(q=Math.min(q,y[L+e]+x),E<e-1&&(q=Math.min(q,y[L+e+1]+f)),E>0&&(q=Math.min(q,y[L+e-1]+f))),y[L]=q}return y},c=p(k=>h[k]>o),s=p(k=>!(h[k]>o)),m=Me(t,o,c,s),u=new Uint8Array(e*e*4);xe(u,t);let v=kt(t,.075,.15,1.3,2.1),a=kt(t,.17,.3,5,9),l=dt.has("band")?kt(t,.3,.3):null,g=Math.max(1,Math.round(1.12/i)),w=Math.max(1,Math.round(.65/x)),M=e+g,N=new Float32Array(M*(e+w)).fill(9),F=(k,y)=>{let b=y*M+k;return N[b]<9?N[b]:N[b]=Pt(d+k*i,n+y*x)},T=(k,y)=>Math.max(-.17,Math.min(.12,.95*(F(k,y)-F(k+g,y+w))+.18*F(k,y)));for(let k=0;k<e;k++)for(let y=0;y<e;y++){let b=k*e+y,E=d+y*i,L=n+k*x,q=Math.max(y-1,0),j=Math.min(y+1,e-1),J=Math.max(k-1,0),P=Math.min(k+1,e-1),W=(h[k*e+j]-h[k*e+q])/((j-q)*i),Q=(h[P*e+y]-h[J*e+y])/((P-J)*x),Mt=Math.sqrt(W*W+1+Q*Q),V=(-W*.84+.242-Q*.485)/Mt,C=Math.min(Math.max(1+.85*(V/.242-1),.75),1.3);C=1+(C-1)*(1-Wt(E,L));let tt=.62*(v(y,k)-.5)+.38*(a(y,k)-.5);if(tt=Math.tanh(4*tt)*.5,C*=1+.3*tt,c[b]&&(C*=(1.08-.23*K(2.5,9,c[b]))*(1+T(y,k)*(1-Wt(E,L)))),l){let ft=Math.hypot(15.3,5.4),Ft=((E-11.5)*15.3+(L- -7.7)*5.4)/(ft*ft),Jt=-5.4/ft,Qt=15.3/ft,Nt=(E-11.5)*Jt+(L- -7.7)*Qt+2.5*(l(y,k)-.5),te=K(-1,1.5,Nt)*(1-K(4,14,Nt))*K(-.1,.1,Ft)*(1-K(.92,1.12,Ft));C*=1-.52*te}let wt=Math.min(1,Math.max(0,.5+(C-1)/.84));u[b*4+1]=Math.round(Math.min(c[b]/6,1)*255),u[b*4+2]=Math.round(wt*255),u[b*4+3]=Math.round((.5+m[b]/16)*255)}let _=new mt(u,e,e,lt,St);_.magFilter=st,_.minFilter=st,_.generateMipmaps=!1,_.wrapS=_.wrapT=zt,_.flipY=!1,_.needsUpdate=!0;let z=new et(d-.5*i,n-.5*x,e*i,e*x),H=Ct([we,ye,_e]);return{tex:_,wear:H,uniforms:{uTurf:{value:null},uLateSun:Et,uHourAt:qt,uSodTile:yt,uBedTile:Rt.bed,uTread:{value:H.texture},uTreadFrame:{value:H.frame},uTreeFoot:{value:new pt(r.trunk?.[0]??-1e3,r.trunk?.[2]??-1e3)},uStoneFrame:{value:new et},uStoneHalf:{value:new pt},uHomeFrame:{value:new et},uHomeHalf:{value:new pt},uGround:{value:_},uGroundBox:{value:z}}}}function Tt(t){let o=[];for(let r=0;r+1<t.length;r++){let e=t[Math.max(r-1,0)],d=t[r],n=t[r+1],i=t[Math.min(r+2,t.length-1)],x=Math.max(1,Math.ceil(Math.hypot(n[0]-d[0],n[1]-d[1])/.8));for(let h=0;h<x;h++){let f=h/x,p=f*f,c=p*f;o.push([0,1].map(s=>.5*(2*d[s]+(-e[s]+n[s])*f+(2*e[s]-5*d[s]+4*n[s]-i[s])*p+(-e[s]+3*d[s]-3*n[s]+i[s])*c)))}}return o.push(t[t.length-1]),o}var we=Tt(Vt),ye=Tt(Xt),_e=Tt(Zt),Ye=Bt,Je=Lt+`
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
    got=leaf_*(a.rb-vec2(${_t.toFixed(3)},.5));
  }
  if(dabs_>.01){ float bend=gpNoise(p*.31+4.), some=smoothstep(.26,.60,gpNoise(p*.62+vec2(23.,7.))); vec2 b=p+1.9*(bend-.5)*vec2(${Math.sin(R+.3).toFixed(4)},${(-Math.cos(R+.3)).toFixed(4)});
    got.x+=.80*dabs_*(.35+.65*some)*(textureLod(uSodTile,vec2(${Math.sin(R+.3).toFixed(4)}*b.x-(${Math.cos(R+.3).toFixed(4)})*b.y,${Math.cos(R+.3).toFixed(4)}*b.x+${Math.sin(R+.3).toFixed(4)}*b.y)/${(ut*4.3).toFixed(2)}+.11,lod-2.1).r-${_t.toFixed(3)}); }
  return got;
}

float byDay(){ return 1.-smoothstep(.015,.085,uHourAt)+smoothstep(.90,.985,uHourAt); }

float standing(vec2 p){ return (1.-smoothstep(.15,.24,uHourAt)+smoothstep(.62,.74,uHourAt))*smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))); }
float greenSun(vec2 p){ return byDay()*smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))); }

vec3 poolSun(vec3 c,float day_){ return c*mix(1.,clamp(pow(.215/max(dot(c,vec3(.2126,.7152,.0722)),.02),.75),.70,1.6),day_); }


vec3 turfGreens(vec2 p){ float v=.76*gpNoise(p*.235+vec2(11.3,4.7))+.24*gpNoise(p*.61+vec2(3.,19.)); return mix(mix(vec3(.66,.79,.90),vec3(.92,.95,.88),smoothstep(.28,.47,v)),vec3(1.13,1.07,.76),smoothstep(.51,.70,v)); }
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
`;var{abs:at,min:U,max:Y,sqrt:Yt}=Math,be={x:2.229,z:1.014,w:1.4,d:.62},gt=be;function I(t,o,r,e){let d=Y(at(t)-r,0),n=Y(at(o)-e,0);return Yt(d*d+n*n)}function ke(t,o){let{x:[r,e],z:[d,n]}=Ot,i=I(t-(r+e)*.5,o-(d+n)*.5,(e-r)*.5,(n-d)*.5),x=I(t-gt.x,o-gt.z,gt.w*.5+.045,gt.d*.5+.048),h=I(t-1.466,o+8.19,.94,.54),f=.048+I(t-1.466,o+8.708,1.036,.298),p=U(at(t+1.921),at(t-5.838)),c=.074+I(p,o-.927,.524,.208);return U(i,x,h,f,c)}function Te(t,o,r,e){if(!e||t<-9||t>-2||r<-11||r>-5)return 0;let d=e[0]*t+e[8]*r+e[12]-1.466,n=e[2]*t+e[10]*r+e[14]+8.38,i=U(1,I(d,n,1.04,.485)/.53);return U(0,.026-(o+e[13]))*(1-i*i*(3-2*i))}function oo(t,o,r,e,d,n,i,x){if(o>=.6)return Te(t,o,r,e);let h=d(t,r);if(h>=.25)return 0;let f=h-o,p=U(1,(.25-h)/.1),c=p*p*(3-2*p);if(n){let s=1-.54*c;for(let m=i;m<i+2;m++){let u=n.getX(m),v=n.getZ(m),a=n.getY(m);(u*x.x)**2+(v*x.z)**2>.11**2||n.setXYZ(m,u*s,a+U(0,-.016/x.y-a)*c,v*s)}}return(f-Y(.012,U(.023,f)))*c}function Fe(t,o,r,e){let d=1/0;if(r&&t>-16&&t<14&&o>-19&&o<14&&(d=ke(r[0]*t+r[8]*o+r[12],r[2]*t+r[10]*o+r[14])),o>6&&o<22&&t>4&&t<17&&(d=U(d,.96*Y(0,Ut(t,o)))),o<-10&&t<0&&t>-17){let n=t+7.86,i=o+19.78;d=U(d,I(.849*n+.529*i,.529*n-.849*i,.622,2.778))}if(t>18&&t<35&&o>-10&&o<6){let n=t-26.71,i=o+2.185,x=at(.788*n+.6157*i),h=at(.6157*n-.788*i);d=U(d,I(x-.882,h-.338,.112,.111),.249+I(x,h,.954,.37))}if(t>2&&t<21&&o>-15&&o<0&&(d=U(d,I(t-8.956,o+8.255,.109,.105),I(t-14.102,o+7.162,.109,.105))),e&&t>34){let n=t-e.x,i=o-e.z;d=U(d,I(n,i,.27,.75),I(n-e.rug.f,i-e.rug.r,e.rug.halfF+.03,e.rug.halfR+.03),I(n-e.creel.f,i-e.creel.r,.34,.34))}return d}function Ne(t,o){return .5+.31*Math.sin(2.32*t+2.83*o+.41*Math.sin(1.1*o-.3*t))+.19*Math.sin(4.17*t-5.16*o)}function ao(t,o,r,e,d){let n=t.attributes.position,i=t.attributes._height??t.attributes._height4,x=e?.tex?.image,h=e?.uniforms.uGroundBox.value,f=x?.data,p=x?.width,c=x?.height,s=o.x,m=o.z;return(u,v,a,l,g,w=0)=>{let M=Fe(u,a,r,d),N=1/0;if(f&&v<.6){let b=(u-h.x)*p/h.z-1,E=(a-h.y)*c/h.w-1,L=Math.floor(b),q=Math.floor(E),j=b-L,J=E-q;if(L>=0&&L<p-1&&q>=0&&q<c-1){let P=4*(L+q*p)+3,W=P+4*p,Q=f[P]+(f[P+4]-f[P])*j,Mt=f[W]+(f[W+4]-f[W])*j,V=8-(Q+(Mt-Q)*J)*(16/255);if(V<2.3){if(V<.044)return 0;let C=Gt(u,a),tt=Ne(u,a),wt=.075+.403*C-(.6-.36*C)*tt,ht=V-wt;if(ht<.133)return 0;M=U(M,ht*(.85+.15*U(1,ht/.75))),N=.22+.205*tt+.54*V}else M=U(M,V)}}if(M<.035)return 0;if(M>5.84||(M-.39)*w>.68)return 32767;let F=0,T=0;for(let b=l;b<l+g;b++){let E=n.getX(b)*s,L=n.getZ(b)*m;F=Y(F,E*E+L*L),T=Y(T,i.getX(b))}let _=Yt(F),z=.367*T,H=M-.022,k=_+z,y=H<k?H/k:(H-z)/Y(1e-4,_);return N<1/0&&(T>N&&(y=U(y,N/T)),T*U(1,y)<.115)||y<.081?0:U(32767,Math.floor(y*(32767/8)))}}export{Le as a,dt as b,nt as c,re as d,Ct as e,rt as f,pe as g,de as h,ve as i,R as j,Ue as k,$e as l,Ze as m,Xe as n,we as o,ye as p,_e as q,Ye as r,Je as s,be as t,Te as u,oo as v,Fe as w,Ne as x,ao as y};
