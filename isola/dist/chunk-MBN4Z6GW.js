import{b as Bt}from"./chunk-VEGBX3Z5.js";import{b as $t,c as It,d as jt}from"./chunk-NXZV3RCW.js";import{c as Gt,d as Ut,k as Wt}from"./chunk-Z5LKI4CN.js";import{e as Ht,f as qt,i as Ot}from"./chunk-LLQYM3Q5.js";import{B as ct,E as bt,I as it,db as ht,ia as Lt,ja as dt,oa as P,w as Rt,y as Dt}from"./chunk-JSTL4IB7.js";var kt={value:null},vt=1.25,Nt=.307,ne=`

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
}`;function Ue(t,a=1024){let r=Ut(t,ne,a,"sod");return r.linked().then(()=>{kt.value=r.paint().texture})}var ce=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],ie=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),xt=new Set(ce.filter(t=>!ie.has(t))),Ct=[...xt].map(t=>{let a="LOOK_"+t.toUpperCase();return`#ifndef ${a}
#define ${a}
#endif
`}).join("");var E=.05,S=800,q=720,U=-12,W=-20,{smoothstep:H}=Lt,Vt=.34;function st(t,a){return(a===2?.1:.16)*Math.sin(.38*t+a*2.1)+.05*Math.sin(t*1.05+.7)}function Kt(t,a){return a===1?.34+.07*Math.sin(t*.5+1):a===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var B=1.75,J=t=>(t-U)/E-.5,Q=t=>(t-W)/E-.5;function fe(t,a,r,e,d){let{a:n,b:i,u:x,v:h,len:c,s0:g}=t,f=n+c*x,s=i+c*h,m=Math.max(0,Math.floor(J(Math.min(n,f)-B))),v=Math.min(S-1,Math.ceil(J(Math.max(n,f)+B))),u=Math.max(0,Math.floor(Q(Math.min(i,s)-B))),o=Math.min(q-1,Math.ceil(Q(Math.max(i,s)+B)));for(let l=u;l<=o;l++){let p=W+(l+.5)*E-i;for(let _=m,M=l*S+m;_<=v;_++,M++){let w=U+(_+.5)*E-n,b=Math.max(0,Math.min(c,w*x+p*h)),N=w-b*x,y=p-b*h,T=N*N+y*y;T>=a[M]||(a[M]===B*B&&d.push(M),a[M]=T,r[M]=p*x-w*h<0?-1:1,e[M]=g+b)}}}function Pt(t,a,r,e,d){let n=Math.max(r,Math.min(e,t[a]));t[a]=Math.round(t[a]+(n-t[a])*d)}function pe(t,a,r,e,d,n,i){let x=r-st(e,d),h=e*10,c=Math.min(i[0].length-1,Math.floor(h)),g=Math.min(i[0].length-1,c+1),f=i[x<0?0:1],s=f[c]+(f[g]-f[c])*(h-c)-Math.abs(x)+.038+.045*Math.sin(2.3*e+(x<0?1.7:4.1)+d)+.03*Math.sin(3.9*e+(x<0?0:2.6)),m=H(e,0,.5)*(1-H(e,n-2.4,n-.8))*(1-H(Math.abs(r),1.35,1.7));if(m<=0)return;let v=H(s,-.18,.33),u=H(s,.12,.5),o=255*.66*v,l=255*.84*Math.sqrt(v);Pt(t,2*a,o*(1-.22*u),o+255*.34*u,m),Pt(t,2*a+1,l*(1-.1*u),l+255*(.16*u+.24*H(s,-.6,-.1)*(1-v)),m)}function le(t,a,r,e){let d=Math.ceil(r*10)+1,n=[new Float32Array(d),new Float32Array(d)],i=24,x=1.2/i;for(let h=0,c=0;h<d;h++){let g=Math.min(r-1e-4,h*.1);for(;c<a.length-1&&g>=a[c].s0+a[c].len;)c++;let f=a[c],s=g-f.s0,m=st(g,e);for(let v=0;v<2;v++)for(let u=0;u<i;u++){let o=m+(v?1:-1)*(u+.5)*x,l=2*(Math.round(Q(f.b+s*f.v+o*f.u))*S+Math.round(J(f.a+s*f.u-o*f.v)));.69*t[l]+.31*t[l+1]>255*Vt&&(n[v][h]+=x)}}return n.map(h=>h.map((c,g)=>{let f=0,s=0;for(let m=-24;m<=24;m++){let v=Math.exp(-m*m/160);f+=v*h[Math.max(0,Math.min(d-1,g+m))],s+=v}return f/s}))}function me(t,a){let r=new Float32Array(S*q).fill(B*B),e=new Float32Array(S*q),d=new Float32Array(S*q);for(let n of[0,2]){let i=0,x=a[n],h=[],c=x.slice(1).map(([f,s],m)=>{let[v,u]=x[m],o=Math.hypot(f-v,s-u),l=i;return i+=o,{a:v,b:u,u:(f-v)/o,v:(s-u)/o,len:o,s0:l}}),g=le(t,c,i,n);for(let f of c)fe(f,r,e,d,h);for(let f of h){let s=Math.sqrt(r[f]);r[f]=B*B,(s<1.1||t[2*f+1])&&pe(t,f,e[f]*s,d[f],n,i,g)}}}function Yt(t){let a=367,r=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,e=new Float32Array(S*q*2);function d(s,m,v,u,o){let l=(s-U)/E-.5,p=(m-W)/E-.5;for(let _=Math.max(0,Math.ceil(p-11));_<=Math.min(q-1,p+11);_++)for(let M=Math.max(0,Math.ceil(l-11));M<=Math.min(S-1,l+11);M++){let w=(M-l)*E,b=(_-p)*E,N=w*v+b*u,y=b*v-w*u,T=1-N*N*20-y*y*64,F=1-N*N*3.45-y*y*5.4,z=2*(_*S+M);T>0&&(e[z]+=o*T*T),F>0&&(e[z+1]+=o*F*F)}}for(let[s,m]of t.entries()){let v=0,u=m.slice(1).map(([p,_],M)=>{let[w,b]=m[M],N=p-w,y=_-b,T=Math.hypot(N,y);return v+=T,{x:w,z:b,u:N/T,v:y/T,start:v-T,end:v}}),o=[132,48,138][s],l=[4.3,3.1,1.35][s];for(let p=0;p<o;p++){let _=p%9===0,M=(r()+r()+r()-1.5)*.78+(_?(p%2?1:-1)*1.13:0),w=6.283*r(),b=.51+.21*r(),N=p%2?1:-1,y=0,T=v-r()**2*l;for(let F=r()*b;F<T;F+=b+.11*(r()-.5)){for(;F>u[y].end;)y++;let z=u[y],k=F-z.start,A=s===1?0:1-H(F,.15,2.2),R=Kt(F,s)+.3*A,L=M+.19*Math.sin(w+F*1.12)+.13*(r()-.5),D=st(F,s)+R*L+N*(.068+.042*r()),I=z.x+k*z.u-D*z.v,et=z.z+k*z.v+D*z.u;d(I,et,z.u,z.v,(_?.72:1)*(1-H(F,T-.85,T))),N=-N}}if(s===0){for(let[p,_,M]of[[3.2,1.6,1],[7.9,2.1,-1],[12.6,1.4,1],[17.5,1.9,-1],[22.8,1.5,1]])if(!(p+_>v-1))for(let w=0;w<16;w++){let b=0,N=w%2?1:-1,y=.1*(r()-.5);for(let T=p+.3*r();T<p+_;T+=.55+.1*r()){for(;T>u[b].end;)b++;let F=u[b],z=T-F.start,k=Math.sin(Math.PI*(T-p)/_),A=st(T,s)+M*(.5*Kt(T,s)+.12+.42*k+y)+N*.07;d(F.x+z*F.u-A*F.v,F.z+z*F.v+A*F.u,F.u,F.v,.34*k),N=-N}}}}let n=new Uint8Array(e.length);for(let s=0;s<e.length;s+=2)e[s+1]&&(n[s]=Math.round(255*(1-Math.exp(-.154*e[s]))),n[s+1]=Math.round(255*(1-Math.exp(-.027*e[s+1]))));me(n,t);for(let s=Math.floor((11-W)/E);s<q;s++){let m=W+(s+.5)*E;for(let v=Math.floor((9-U)/E);v<(12-U)/E;v++){let u=U+(v+.5)*E,o=jt(u,m);if(!o)continue;let l=2*(s*S+v);n[l]=Math.max(n[l],Math.round(255*.73*o)),n[l+1]=Math.max(n[l+1],Math.round(255*.84*Math.sqrt(o)))}}{let s=t[1],m=0,v=0;for(let u=1;u<s.length;u++)m+=Math.hypot(s[u][0]-s[u-1][0],s[u][1]-s[u-1][1]);for(let u=1;u<s.length;u++){let[o,l]=s[u-1],p=Math.hypot(s[u][0]-o,s[u][1]-l),_=(s[u][0]-o)/p,M=(s[u][1]-l)/p,w=(N,y,T)=>Math.max(0,Math.floor((Math.min(N,N+T*p)-1-y)/E)),b=(N,y,T,F)=>Math.min(F-1,Math.ceil((Math.max(N,N+T*p)+1-y)/E));for(let N=w(l,W,M);N<=b(l,W,M,q);N++)for(let y=w(o,U,_);y<=b(o,U,_,S);y++){let T=U+(y+.5)*E-o,F=W+(N+.5)*E-l,z=Math.max(0,Math.min(p,T*_+F*M)),k=F*_-T*M,A=T*_+F*M-z,R=v+z,L=Math.hypot(k-st(R,1),A),D=(1-H(L,.04,.27+.05*Math.sin(R*.9+1)+.03*Math.sin(R*2.7)))*(1-H(R,m-2.5,m-1.9));if(D<=0)continue;let I=2*(N*S+y);n[I]=Math.max(n[I],Math.round(255*.66*D)),n[I+1]=Math.max(n[I+1],Math.round(255*.84*Math.sqrt(D)))}v+=p}}Zt(t,(s,m)=>{n[2*s]=Math.max(n[2*s],Math.round(255*.66*m)),n[2*s+1]=Math.max(n[2*s+1],Math.round(255*.84*Math.sqrt(m)))}),e=null;let i=ue(n,t),x=new ht(i,S,q,it);x.minFilter=x.magFilter=ct,x.needsUpdate=!0;let h=new P(U,W,E*S,E*q);function c(s,m,v=0){let u=(s-U)/E-.5,o=(m-W)/E-.5,l=Math.floor(u),p=Math.floor(o);if(l<0||p<0||l>=S-1||p>=q-1)return 0;let _=(p*S+l)*2+v,M=_+2*S;return((n[_]*(1-u+l)+n[_+2]*(u-l))*(1-o+p)+(n[M]*(1-u+l)+n[M+2]*(u-l))*(o-p))/255}function g(s,m){let v=Math.max(0,Math.min(S-1.001,(s-U)/E-.5)),u=Math.max(0,Math.min(q-1.001,(m-W)/E-.5)),o=Math.floor(v),l=Math.floor(u),p=4*(l*S+o)+2,_=p+4*S,M=v-o,w=u-l;return(((i[p]*(1-M)+i[p+4]*M)*(1-w)+(i[_]*(1-M)+i[_+4]*M)*w)/255-.5)*2*ft}function f(s){for(let m=1;m<q-2;m++)for(let v=1,u=4*(m*S+1)+2;v<S-2;v++,u+=4){let o=i[u]-127.5,l=i[u+4]-127.5,p=i[u+4*S]-127.5;if(o<0==l<0&&o<0==p<0)continue;let _=o<0!=l<0,M=_?o/(o-l):o/(o-p),w=U+(v+.5+(_?M:0))*E,b=W+(m+.5+(_?0:M))*E,N=g(w+.05,b)-g(w-.05,b),y=g(w,b+.05)-g(w,b-.05),T=Math.hypot(N,y);T>.02&&s(w,b,N/T,y/T)}}return{texture:x,frame:h,sample:c,edge:g,rims:f}}var ft=.36,gt=(t,a)=>{let r=Math.imul(t,374761393)+Math.imul(a,668265263)|0;return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296};function X(t,a){let r=Math.floor(t),e=Math.floor(a),d=H(t-r,0,1),n=H(a-e,0,1),i=(x,h,c)=>x+(h-x)*c;return i(i(gt(r,e),gt(r+1,e),d),i(gt(r,e+1),gt(r+1,e+1),d),n)}function ue(t,a){let r=S*q,e=new Uint8Array(r),d=o=>.69*t[2*o]+.31*t[2*o+1]-255*Vt;for(let o=0;o<r;o++)e[o]=d(o)>0?1:0;let n=new Uint8Array(r);for(let o=0;o<r;o++){if(!t[2*o+1]||n[o])continue;let l=e[o],p=[o];n[o]=1;let _=!1;for(let M=0;M<p.length;M++)for(let w of[-1,1,-S,S]){let b=p[M]+w;if(!(b<0||b>=r)){if(!t[2*b+1]){_=!0;continue}!n[b]&&e[b]===l&&(n[b]=1,p.push(b))}}if(p.length<(l?160:60)&&(l||!_))for(let M of p)e[M]=2+(l?0:1)}let i=Math.fround(ft+.3),x=Math.fround((i/E)**2),h=new Float32Array(r).fill(x),c=Math.ceil(i/E),g=o=>e[o]===1||e[o]===3,f=[];for(let o=2;o<q-2;o++)for(let l=2,p=o*S+2;l<S-2;l++,p++)if(!(!t[2*p+1]&&!t[2*p+3]&&!t[2*(p+S)+1]))for(let _ of[1,S]){if(g(p)===g(p+_))continue;let M=Math.abs(d(p)),w=Math.abs(d(p+_)),b=e[p]<2&&e[p+_]<2?M/Math.max(M+w,1e-6):.5,N=l+(_===1?b:0),y=o+(_===1?0:b);for(let T=Math.max(2,Math.ceil(y-c));T<=Math.min(q-3,y+c);T++){let F=(T-y)*(T-y),z=Math.sqrt(Math.max(0,c*c-F));for(let k=Math.max(2,Math.ceil(N-z)),A=T*S+k;k<=Math.min(S-3,N+z);k++,A++){let R=(k-N)*(k-N)+F;R<h[A]&&(h[A]===x&&f.push(A),h[A]=R)}}}for(let o=0;o<r;o++){let l=h[o]===x?i:Math.sqrt(h[o])*E;h[o]=g(o)?l:-l}let{ways:s,bench:m}=ve(a),v=h.slice();for(let o=0;o<2;o++)for(let[l,p,_]of[[h,v,1],[v,h,S]])for(let M of f)p[M]=.375*l[M]+.25*(l[M-_]+l[M+_])+.0625*(l[M-2*_]+l[M+2*_]);for(let o of f)m[o]>-9&&(h[o]=.06*h[o]+.94*m[o]);for(let o of f){let l=U+(o%S+.5)*E,p=W+(Math.floor(o/S)+.5)*E;Math.abs(h[o])<i-.02&&(h[o]+=(m[o]>-9?.55:1)*(.115*(X(l*1.55+3,p*1.55)-.5)+.085*(X(l*3.7,p*3.7+9)-.5)+.045*(X(l*7.3+5,p*7.3)-.5))-(m[o]>-9?.25:1)*(.045+.15*H(X(l*.83+17,p*.83+5),.44,.7))-(m[o]>-9?.13:.05)*H(X(l*1.9+31,p*1.9+11),.48,.86)+(m[o]>-9?.35:1)*(.05+.15*(X(l*.31+41,p*.31+7)-.5+.45*(X(l*.67+13,p*.67+29)-.5)))),m[o]>-9&&(h[o]=Math.max(h[o],m[o]-.045))}{let o=a[0],l=[];for(let p=1;p<o.length;p++){let[_,M]=o[p-1],[w,b]=o[p];Math.max(M,b)>7.9&&Math.min(M,b)<13.7&&l.push([_,M,w-_,b-M])}for(let p of f){let _=U+(p%S+.5)*E,M=W+(Math.floor(p/S)+.5)*E;if(M<7.9||M>13.7||_<9.2||_>11.8)continue;let w=9;for(let[N,y,T,F]of l){let z=Math.max(0,Math.min(1,((_-N)*T+(M-y)*F)/(T*T+F*F)));w=Math.min(w,Math.hypot(_-N-T*z,M-y-F*z))}let b=H(M,7.9,8.5)*(1-H(M,13.3,13.7));b>0&&(h[p]=Math.max(h[p],(.26+.025*Math.sin(M*5.1)-w)*b-(1-b)*9))}}Zt(a,(o,l,p,_)=>{h[o]=_?h[o]+(p-h[o])*_:Math.max(h[o],p)});let u=new Uint8Array(4*r);for(let o=0;o<r;o++)u[4*o]=t[2*o],u[4*o+1]=t[2*o+1],u[4*o+2]=Math.round(255*Math.max(0,Math.min(1,.5+h[o]/(2*ft)))),u[4*o+3]=s[o];return u}function Zt(t,a){let r=(x,h,c,g,f)=>{for(let s=Math.ceil(Q(c));s<=Q(g);s++)for(let m=Math.ceil(J(x));m<=J(h);m++)f(s*S+m,U+(m+.5)*E,W+(s+.5)*E)};r(.9,4.6,-2.8,.1,(x,h,c)=>{let g=.6436*h-.7654*(c+1)-2.23,f=.7654*h+.6436*(c+1);if(f<1.02||f>3)return;let s=Math.min(.67-.33*H(f,1.36,2.45)+.035*Math.sin(5.3*f+(g<0?1.2:4))-Math.abs(g),2.95-f);s>-.3&&a(x,H(s,-.16,.16),s,0)});let e=t[2],d=0,n=e.reduce((x,[h,c],g)=>g?x+Math.hypot(h-e[g-1][0],c-e[g-1][1]):0,0),i=new Map;for(let x=1;x<e.length;x++){let[h,c]=e[x-1],g=Math.hypot(e[x][0]-h,e[x][1]-c),f=(e[x][0]-h)/g,s=(e[x][1]-c)/g;d+g>n-4.2&&r(Math.min(h,h+g*f)-1.1,Math.max(h,h+g*f)+1.1,Math.min(c,c+g*s)-1.1,Math.max(c,c+g*s)+1.1,(m,v,u)=>{let o=v-h,l=u-c,p=Math.max(0,Math.min(g,o*f+l*s)),_=Math.hypot(o-p*f,l-p*s),M=i.get(m);_<1.1&&!(M&&M[0]<=_)&&i.set(m,[_,d+p,l*f-o*s])}),d+=g}for(let[x,[h,c,g]]of i){let f=H(c,n-4,n-3);if(f>0){let s=.37+.03*Math.sin(2.1*c)+.02*Math.sin(5.3*c+(g<0?1:3))-h;a(x,f*H(s,-.16,.16),s,f)}}}var de=(t,a)=>(.245+.055*Math.sin(t*.9+1)+.02*Math.sin(t*2.7))*(1-.54*H(t,a-10,a-3.6));function ve(t){let a=new Float32Array(S*q).fill(B*B),r=new Uint8Array(S*q),e=new Float32Array(S*q).fill(-10),d=new Float32Array(2*S*q);for(let[n,i]of t.entries()){let x=0,h=i.reduce((c,[g,f],s)=>s?c+Math.hypot(g-i[s-1][0],f-i[s-1][1]):0,0);for(let c=1;c<i.length;c++){let[g,f]=i[c-1],s=Math.hypot(i[c][0]-g,i[c][1]-f),m=(i[c][0]-g)/s,v=(i[c][1]-f)/s,u=g+s*m,o=f+s*v,l=[m*m-v*v,2*m*v],p=Math.max(0,Math.floor(J(Math.min(g,u)-B))),_=Math.min(S-1,Math.ceil(J(Math.max(g,u)+B))),M=Math.max(0,Math.floor(Q(Math.min(f,o)-B))),w=Math.min(q-1,Math.ceil(Q(Math.max(f,o)+B)));for(let b=M;b<=w;b++)for(let N=p,y=b*S+p;N<=_;N++,y++){let T=U+(N+.5)*E-g,F=W+(b+.5)*E-f,z=Math.max(0,Math.min(s,T*m+F*v)),k=(T-z*m)**2+(F-z*v)**2;if(k<B*B){let A=((1-k/(B*B))/(k+.03))**2*(n===1?H(x+z,.3,2.8):1);d[2*y]+=A*l[0],d[2*y+1]+=A*l[1]}if(k<a[y]){a[y]=k;let A=x+z;e[y]=n===1&&A>.9?de(A,h)-Math.hypot(F*m-T*v-st(A,1),T*m+F*v-z+Math.max(0,A-h+2.6)):-10}}x+=s}}for(let n=0;n<r.length;n++)(d[2*n]||d[2*n+1])&&(r[n]=Math.round((.5*Math.atan2(d[2*n+1],d[2*n])/Math.PI+1)%1*255));return{ways:r,bench:e}}var Mt=(t,a,r)=>{let e=Math.imul(t,374761393)+Math.imul(a,668265263)+Math.imul(r,1274126177)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},rt=(t,a,r)=>{let e=Math.floor(t),d=Math.floor(a),n=t-e,i=a-d,x=n*n*(3-2*n),h=i*i*(3-2*i),c=(g,f,s)=>g+(f-g)*s;return c(c(Mt(e,d,r),Mt(e+1,d,r),x),c(Mt(e,d+1,r),Mt(e+1,d+1,r),x),h)};function xe(t,a){let r=.7*rt(.16*t+.077*a,.16*a-.077*t,1)+.22*rt(.61*t-.34*a,.61*a+.34*t,2)+.08*rt(.9*t+1.25*a,.9*a-1.25*t,3);return[Math.min(1,Math.max(0,(r-.5)*1.8+.5)),rt(.31*t-.2*a,.31*a+.2*t,4)]}var Tt=[25.7,-.95,3.85],ge=[[23.72,.12,.27],[25.02,1.02,.22]],Me=[[24.14,-1.56,.13],[24.47,-1.93,.1],[24.33,-1.27,.08],[24.66,-1.58,.07],[23.93,-1.97,.06]];function _e(t,a){let r=t-Tt[0],e=a-Tt[1],d=(.8*r+.6*e)/1.9,n=.8*e-.6*r,i=Math.atan2(n,d),x=(f,s,m)=>m*Math.exp(-(((i-f)/s)**2)),h=Tt[2]+.2*Math.sin(7*i+.4)+.12*Math.sin(13*i+2)-x(1.62,.2,1.05)-x(.72,.34,.85)-x(2.8,.22,.8),c=Math.hypot(d,n)-h,g=Math.max(...Me.map(([f,s,m],v)=>{let u=t-f,o=a-s;return m*(1+.18*Math.sin(3*Math.atan2(o,u)+2*v))-Math.hypot(u,o)}));return Math.max(1.7*Math.max(c,...ge.map(([f,s,m],v)=>{let u=t-f,o=a-s;return m*(1+.22*Math.sin(3*Math.atan2(o,u)+v))-Math.hypot(u,o)})),.75*g)}function we(t,a){let r=.866*t+.5*a,e=.866*a-.5*t,d=e+1.5*Math.sin(.13*r+.6)+.5*Math.sin(.41*r+.25*e),n=Math.round(d/8.4),i=Math.abs(d-8.4*n);return .5+.5*Math.max(-1.5,Math.min(1.5,i-1.7-.62*Math.sin(.17*r+2.1*n+.9),_e(t,a)))}function ye(t,a){let r=Math.min(1,Math.max(0,(we(t,a)-.4)/.2));return r*r*(3-2*r)}var O=2.25;function Ce(t,a){return .215*(.7+.5*xe(t,a)[0])*(.85+.15*ye(t,a))}var Ke=1.02,Xt=(t,a)=>.62*(rt(.23*t+.11*a,.23*a-.11*t,1)-.5)+.38*(rt(.61*t-.34*a,.61*a+.34*t,2)-.5);var eo=xt.has("ground"),Qt=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],te=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],ee=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function be(t,{N:a,x0:r,z0:e,cw:d,ch:n}){let x=7.839999999999999;for(let h of[Qt,ee,te])for(let c=1;c<h.length;c++){let[g,f]=h[c-1],[s,m]=h[c],v=s-g,u=m-f,o=v*v+u*u,l=Math.max(0,Math.floor((Math.min(g,s)-2.8-r)/d)),p=Math.min(a-1,Math.ceil((Math.max(g,s)+2.8-r)/d)),_=Math.max(0,Math.floor((Math.min(f,m)-2.8-e)/n)),M=Math.min(a-1,Math.ceil((Math.max(f,m)+2.8-e)/n));for(let w=_;w<=M;w++){let b=e+w*n-f;for(let N=l;N<=p;N++){let y=r+N*d-g,T=Math.max(0,Math.min(1,(y*v+b*u)/o)),F=y-T*v,z=b-T*u,k=F*F+z*z;if(k>=x)continue;let A=(w*a+N)*4;t[A]=Math.max(t[A],Math.round(255*(1-K(1.6,2.8,Math.sqrt(k)))))}}}}var K=(t,a,r)=>{let e=Math.min(Math.max((r-t)/(a-t),0),1);return e*e*(3-2*e)};function ke(t,a){let r=Math.sin(t*127.1+a*311.7)*43758.5453;return r-Math.floor(r)}function zt(t,a,r,e=0,d=0){let{N:n,x0:i,z0:x,cw:h,ch:c}=t;function g(v,u,o,l){let p=new Int32Array(n),_=new Float64Array(n),M=Math.floor(v*o+l);for(let w=0;w<n;w++){let b=(v+w*u)*o+l,N=Math.floor(b),y=b-N;p[w]=N-M,_[w]=y*y*(3-2*y)}return{first:M,index:p,weight:_,n:p[n-1]+2}}let f=g(i,h,a,e),s=g(x,c,r,d),m=new Float64Array(f.n*s.n);for(let v=0;v<s.n;v++)for(let u=0;u<f.n;u++)m[u+v*f.n]=ke(f.first+u,s.first+v);return(v,u)=>{let o=f.index[v]+s.index[u]*f.n,l=f.weight[v],p=s.weight[u],_=m[o]*(1-l)+m[o+1]*l,M=m[o+f.n]*(1-l)+m[o+f.n+1]*l;return _*(1-p)+M*p}}var pt={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function Jt(t,a){let r=t-pt.x,e=a-pt.z,[d,n]=pt.turn,i=-(r*.866+e*.5)/Math.max(Math.hypot(r,e),.01);if(i<=0)return 0;let x=Math.hypot(Math.max(Math.abs(r*d-e*n)-pt.half[0],0),Math.max(Math.abs(r*n+e*d)-pt.half[1],0));return K(0,.5,i)*(1-K(6,14,x))}function Ne({N:t,cw:a,ch:r,h:e},d,n,i){let x=(a+r)*.25,h=Math.max(a,r);for(let c=0,g=0;c<t;c++)for(let f=0;f<t;f++,g++){let s=i[g]-n[g],m=Math.abs(s),v=s-Math.sign(s)*Math.min(x,m*.5);if(m<2*h&&f>0&&f<t-1&&c>0&&c<t-1){let u=(e[g+1]-e[g-1])/(2*a),o=(e[g+t]-e[g-t])/(2*r),l=Math.sqrt(u*u+o*o);if(l>.001){let p=Math.max(-m,Math.min(m,(d-e[g])/l));v+=(p-v)*(1-K(h,2*h,m))}}i[g]=Math.max(-8,Math.min(8,v))}return i}function oo(t,a=.02,r={}){let{N:e,x0:d,z0:n,cw:i,ch:x,h}=t,c=Math.hypot(i,x),g=z=>{let k=new Float32Array(e*e);for(let A=0;A<e*e;A++)k[A]=z(A)?1e9:0;for(let A=0;A<e;A++)for(let R=0;R<e;R++){let L=A*e+R;if(!k[L])continue;let D=k[L];R>0&&(D=Math.min(D,k[L-1]+i)),A>0&&(D=Math.min(D,k[L-e]+x),R>0&&(D=Math.min(D,k[L-e-1]+c)),R<e-1&&(D=Math.min(D,k[L-e+1]+c))),k[L]=D}for(let A=e-1;A>=0;A--)for(let R=e-1;R>=0;R--){let L=A*e+R;if(!k[L])continue;let D=k[L];R<e-1&&(D=Math.min(D,k[L+1]+i)),A<e-1&&(D=Math.min(D,k[L+e]+x),R<e-1&&(D=Math.min(D,k[L+e+1]+c)),R>0&&(D=Math.min(D,k[L+e-1]+c))),k[L]=D}return k},f=g(z=>h[z]>a),s=g(z=>!(h[z]>a)),m=Ne(t,a,f,s),v=new Uint8Array(e*e*4);be(v,t);let u=zt(t,.075,.15,1.3,2.1),o=zt(t,.17,.3,5,9),l=xt.has("band")?zt(t,.3,.3):null,p=Math.max(1,Math.round(1.12/i)),_=Math.max(1,Math.round(.65/x)),M=e+p,w=new Float32Array(M*(e+_)).fill(9),b=(z,k)=>{let A=k*M+z;return w[A]<9?w[A]:w[A]=Xt(d+z*i,n+k*x)},N=(z,k)=>Math.max(-.17,Math.min(.12,.95*(b(z,k)-b(z+p,k+_))+.18*b(z,k)));for(let z=0;z<e;z++)for(let k=0;k<e;k++){let A=z*e+k,R=d+k*i,L=n+z*x,D=Math.max(k-1,0),I=Math.min(k+1,e-1),et=Math.max(z-1,0),V=Math.min(z+1,e-1),Y=(h[z*e+I]-h[z*e+D])/((I-D)*i),ot=(h[V*e+k]-h[et*e+k])/((V-et)*x),wt=Math.sqrt(Y*Y+1+ot*ot),Z=(-Y*.84+.242-ot*.485)/wt,C=Math.min(Math.max(1+.85*(Z/.242-1),.75),1.3);C=1+(C-1)*(1-Jt(R,L));let at=.62*(u(k,z)-.5)+.38*(o(k,z)-.5);if(at=Math.tanh(4*at)*.5,C*=1+.3*at,f[A]&&(C*=(1.08-.23*K(2.5,9,f[A]))*(1+N(k,z)*(1-Jt(R,L)))),l){let ut=Math.hypot(15.3,5.4),St=((R-11.5)*15.3+(L- -7.7)*5.4)/(ut*ut),ae=-5.4/ut,se=15.3/ut,Et=(R-11.5)*ae+(L- -7.7)*se+2.5*(l(k,z)-.5),re=K(-1,1.5,Et)*(1-K(4,14,Et))*K(-.1,.1,St)*(1-K(.92,1.12,St));C*=1-.52*re}let yt=Math.min(1,Math.max(0,.5+(C-1)/.84));v[A*4+1]=Math.round(Math.min(f[A]/6,1)*255),v[A*4+2]=Math.round(yt*255),v[A*4+3]=Math.round((.5+m[A]/16)*255)}let y=new ht(v,e,e,it,bt);y.magFilter=ct,y.minFilter=ct,y.generateMipmaps=!1,y.wrapS=y.wrapT=Rt,y.flipY=!1,y.needsUpdate=!0;let T=new P(d-.5*i,n-.5*x,e*i,e*x),F=Yt([Te,ze,Ae]);return{tex:y,wear:F,uniforms:{uTurf:{value:null},uLateSun:Ht,uHourAt:qt,uSodTile:kt,uBedTile:Gt.bed,uTread:{value:F.texture},uTreadFrame:{value:F.frame},uWalkStones:{value:null},uWalkStoneBox:{value:new P(0,0,1,1)},uTreeFoot:{value:new dt(r.trunk?.[0]??-1e3,r.trunk?.[2]??-1e3)},uStoneFrame:{value:new P},uStoneHalf:{value:new dt},uHomeFrame:{value:new P},uHomeHalf:{value:new dt},uGround:{value:y},uGroundBox:{value:T}}}}function Ft(t){let a=[];for(let r=0;r+1<t.length;r++){let e=t[Math.max(r-1,0)],d=t[r],n=t[r+1],i=t[Math.min(r+2,t.length-1)],x=Math.max(1,Math.ceil(Math.hypot(n[0]-d[0],n[1]-d[1])/.8));for(let h=0;h<x;h++){let c=h/x,g=c*c,f=g*c;a.push([0,1].map(s=>.5*(2*d[s]+(-e[s]+n[s])*c+(2*e[s]-5*d[s]+4*n[s]-i[s])*g+(-e[s]+3*d[s]-3*n[s]+i[s])*f)))}}return a.push(t[t.length-1]),a}var Te=Ft(Qt),ze=Ft(ee),Ae=Ft(te),ao=Ct,so=Bt+`
#define WALK_REACH ${(2*ft).toFixed(3)}
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox; uniform float uLateSun,uHourAt;
${Ot}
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
#ifndef TURF_VIBE
#define TURF_VIBE 1.
#endif




float turfMassFrom(float here,vec2 p,float soft){
  vec2 q=vec2(.80*p.x+.60*p.y,.80*p.y-.60*p.x);
  float v=here+.15*(gpNoise(q*vec2(1.1,2.3))-.5)+.09*(gpNoise(q*vec2(4.1,8.3)+3.)-.5);


  float crown_=1.-smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))), wide_=soft+.26*(1.-crown_);
  return 1.-(1.-smoothstep(.5-wide_,.5+wide_,v))*mix(.26,.94,crown_)*(1.-.62*uLateSun);
}
float turfMass(vec2 p,float soft){ return turfMassFrom(texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).a,p,soft); }


uniform sampler2D uSodTile;
vec2 sod(vec2 p,float w){


  float leaf_=1.-smoothstep(.009,.032,w), dabs_=smoothstep(.007,.016,w)*(1.-smoothstep(.026,.10,w)), lod=log2(max(w,1e-5)*${(.52*1024/vt).toFixed(1)}); vec2 got=vec2(0.);
  if(leaf_>.01){
    vec3 a=textureLod(uSodTile,vec2(${Math.sin(O).toFixed(4)}*p.x-(${Math.cos(O).toFixed(4)})*p.y,${Math.cos(O).toFixed(4)}*p.x+${Math.sin(O).toFixed(4)}*p.y)/${vt.toFixed(2)},lod).rgb;
    got=leaf_*(a.rb-vec2(${Nt.toFixed(3)},.5));
  }
  if(dabs_>.01){ float bend=gpNoise(p*.31+4.), some=smoothstep(.26,.60,gpNoise(p*.62+vec2(23.,7.))); vec2 b=p+1.9*(bend-.5)*vec2(${Math.sin(O+.3).toFixed(4)},${(-Math.cos(O+.3)).toFixed(4)});
    got.x+=.80*dabs_*(.35+.65*some)*(textureLod(uSodTile,vec2(${Math.sin(O+.3).toFixed(4)}*b.x-(${Math.cos(O+.3).toFixed(4)})*b.y,${Math.cos(O+.3).toFixed(4)}*b.x+${Math.sin(O+.3).toFixed(4)}*b.y)/${(vt*4.3).toFixed(2)}+.11,lod-2.1).r-${Nt.toFixed(3)}); }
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

float duskLoose(vec2 p){ return smoothstep(.27,.55,gpNoise(vec2(dot(p,vec2(${Math.cos(O).toFixed(3)},${Math.sin(O).toFixed(3)}))*.55,dot(p,vec2(${(-Math.sin(O)).toFixed(3)},${Math.cos(O).toFixed(3)}))*1.35)+27.)); }
vec3 sodDusk(vec2 p,vec3 c){ float dusk_=atDusk(uHourAt); if(dusk_<.003||c.g<c.r)return c; float l=dot(c,vec3(.2126,.7152,.0722)), loose=duskLoose(p), deep_=1.-smoothstep(.05,.20,l);
  return mix(c*(1.+dusk_*deep_*(.72+.55*loose)*smoothstep(.008,.034,l)),vec3(.34,.33,.44)*(.35+3.*l),.26*dusk_*loose*smoothstep(.040,.085,l)*deep_); }
vec3 turfAir(vec2 p,float m){ float rim=smoothstep(.42,.92,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-.75*fullNight(uHourAt)); return mix(mix(vec3(.93,.945,.90),vec3(1.,.97,.86),greenSun(p)),mix(mix(vec3(1.34,1.34,1.72),vec3(1.12,1.08,1.16),greenSun(p)),mix(vec3(.96,1.03,1.48),vec3(.94,.96,.96),greenSun(p)),m),rim); }
#ifndef TURF_THIN
#define TURF_THIN 0.
#endif

vec2 bankLie(vec2 p){ vec2 e=(p-vec2(14.,-1.))*vec2(.0357,.0588); vec2 q=vec2(atan(e.y,e.x),length(e))*22.; q=vec2(q.x-.35*q.y,1.45*q.y); return vec2(${Math.sin(O).toFixed(4)}*q.x+(${Math.cos(O).toFixed(4)})*q.y,${Math.sin(O).toFixed(4)}*q.y-(${Math.cos(O).toFixed(4)})*q.x); }
vec3 turfMasses(vec3 c,vec2 p,float worn,float w,vec4 lawn){
  float k=(1.-smoothstep(.55,.90,worn))*(1.-smoothstep(.55,1.9,w))*(1.-smoothstep(58.,86.,distance(cameraPosition.xz,p))); if(k<.01)return c;
  float m=turfMassFrom(lawn.a,p,.045+.16*min(w,1.)); float day_=greenSun(p); m=mix(m,1.,.82*day_);


  float close_=1.-smoothstep(.007,.017,w), edge_=TURF_THIN*smoothstep(.62,.78,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-smoothstep(.60,.80,abs(dot(normalize(p-vec2(14.,-1.)+1e-4),vec2(${Math.cos(O).toFixed(4)},${Math.sin(O).toFixed(4)}))))); vec2 leaf=vec2(0.);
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
uniform sampler2D uWalkStones; uniform vec4 uWalkStoneBox;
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

#ifndef WORN_TRAIL
#define WORN_TRAIL 1.
#endif
float walkEdge(vec2 p){ return (texture2D(uTread,(p-uTreadFrame.xy)/uTreadFrame.zw).b-.5)*WALK_REACH+WORN_TRAIL*(.060*(gpNoise(p*6.5+vec2(61.,17.))-.5)+.035*(gpNoise(p*15.+vec2(9.,44.))-.5)); }
#ifndef WALK_ROAD
#define WALK_ROAD 1.
#endif
float wornBand(vec2 p){ float r_=(texture2D(uTread,(p-uTreadFrame.xy)/uTreadFrame.zw).b-.5)*WALK_REACH; return WORN_TRAIL*smoothstep(-.35,-.02,r_+.04*(gpNoise(p*2.2+5.)-.5))*smoothstep(-.36,-.33,r_); }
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



#ifndef SAND_DAY
#define SAND_DAY vec3(.40,.33,.19)
#endif
vec3 earthLate(vec3 e,vec2 p,float bleach){ float patch_=gpNoise(p*.95+vec2(17.,5.))+.35*(gpNoise(p*2.7+33.)-.5);
  vec3 warm=vec3(.88,.71,.60)*mix(vec3(.86,.83,.84),vec3(1.08,1.07,1.04),smoothstep(.30,.72,patch_));

  float low_=smoothstep(.04,.12,uHourAt)*(1.-smoothstep(.26,.32,uHourAt))+smoothstep(.70,.78,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  vec3 own=e*mix(warm,vec3(1.),smoothstep(58.,86.,distance(cameraPosition.xz,p)));

  own=mix(own,vec3(.70,.575,.375)*(.78+.44*clamp(dot(e,vec3(.30,.55,.15))/.48,0.,1.4)),bleach*(1.-.55*(1.-smoothstep(.30,.72,patch_))));
  own=mix(own,vec3(dot(own,vec3(.30,.55,.15)))*vec3(1.04,.96,1.02),.48*low_)*(1.-low_*(.12+.10*(1.-smoothstep(.30,.72,patch_))));

  { float big_=gpNoise(p*.21+vec2(5.,29.)), l_=clamp(dot(e,vec3(.30,.55,.15))/.50,.30,1.5); float dmp_=smoothstep(.35,.75,gpNoise(p*.62+vec2(41.,3.))+.30*(gpNoise(p*1.9+8.)-.5)); own=mix(own,SAND_DAY*(.93+.12*big_)*mix(vec3(1.),vec3(.86,.83,.78),.75*dmp_)*min(pow(l_,.10),1.04),1.);
  }
  own=mix(own,vec3(dot(own,vec3(.30,.55,.15)))*vec3(1.04,.96,1.02),.48*low_)*(1.-low_*(.12+.10*(1.-smoothstep(.30,.72,patch_))));
  return own*mix(vec3(1.),vec3(.80,.60,.50),fullNight(uHourAt)); }



float vergeLots(vec2 p){ vec2 c=floor(p/.62); vec3 h=pathLots(c+307.); if(h.z<.78)return 0.; float d=length(p-(c+.5+(h.xy-.5)*.56)*.62)*(1.+.5*(gpNoise(p*21.)-.5)); return .17*(1.-smoothstep(.02,.13,d)); }
float vergeAt(vec2 p,float edge){ edge+=vergeLots(p); float end_=1.-smoothstep(.35,1.35,length(p-vec2(23.7,-.65)));
  return smoothstep(mix(.040-mix(.09,.23,smoothstep(.32,.68,gpNoise(p*.83+47.))),-.022,end_),mix(.095,.070,end_),edge+.05*(gpNoise(p*3.3+8.)-.5)); }

float stonePress(vec2 p){
  float k=0.; vec2 cell=(p-uWalkStoneBox.xy)/.05-.5;
  for(int i=0;i<4;i++){ vec2 c=floor(cell)+vec2(i-2*(i/2),i/2)+.5; vec4 st=texture2D(uWalkStones,c*.05/uWalkStoneBox.zw); if(st.b>0.){ float r=st.b*.20, d=length(p-uWalkStoneBox.xy-c*.05-(st.rg*2.-1.)*.40); k=max(k,1.-smoothstep(r*.85,r+.34,d)); } }
  return k;
}
float vergeBare(vec2 p,float worn){ return worn+.62*(.66*gpNoise(p*9.)+.34*gpNoise(p*27.+4.)-.5); }

vec3 walkNear(vec3 turf,vec2 p,float edge,float px,out float soil){
  soil=0.; if(edge<-.30)return turf;
  float press_=stonePress(p);
  turf*=1.-.22*smoothstep(-.27,-.06,edge)*(1.-smoothstep(.010,.030,px))*(1.-press_);
  turf*=mix(vec3(1.),vec3(1.30,1.14,.82),press_*press_);
  { float g_=byDay()*wornBand(p), l_=dot(turf,vec3(.2126,.7152,.0722)); turf*=mix(vec3(1.),vec3(1.06,1.05,1.03),.55*g_); turf*=mix(vec3(1.),vec3(1.12,1.10,1.06),WORN_TRAIL*byDay()*max(g_,.8*smoothstep(.04,.40,vergeAt(p,edge)))); }
  turf*=mix(vec3(1.),vec3(.80,.87,.94),.85*smoothstep(-.34,-.12,edge));
  float worn=vergeAt(p,edge); if(worn<.01)return turf;
  float fine=1.-smoothstep(.008,.026,px), k=.16+5.*px; vec2 e=vec2(.07,0.), g=vec2(walkEdge(p+e.xy)-walkEdge(p-e.xy),walkEdge(p+e.yx)-walkEdge(p-e.yx))/.14, out_=g/max(length(g),.05); float sun=dot(out_,vec2(.866,.500));

  float bare=mix(worn-.13,vergeBare(p,worn),fine)+fine*.16*(gpNoise(p*61.)-.5); soil=smoothstep(.5-k,.5+k,bare);
  turf*=mix(vec3(1.),vec3(1.30,1.12,.80),.75*worn*(1.-worn*.4)*(1.-.85*byDay()));
  if(soil<.004)return turf;
  turf=mix(turf,vec3(.215,.180,.085)*walkShade(p),mix(.88,.22+.38*smoothstep(.30,.75,gpNoise(p*1.7+23.)+.25*(gpNoise(p*6.3)-.5)),1.-byDay())*(1.-.75*byDay())*smoothstep(.14,.46,soil));
  float high=fine>.01?smoothstep(.5-k,.5+k,vergeBare(p+vec2(.0208,.0120),worn)):soil, lots=gpNoise(p*1.9+13.);
  vec3 c=walkEarth(p,edge,px,out_);

  float lip=4.*soil*(1.-soil); c=mix(c,vec3(.250,.165,.120),.50*lip*fine*smoothstep(.20,.60,lots));
  float shade=max(.85*clamp(1.6*(soil-high),0.,1.)*fine,(1.-smoothstep(.0,.05+.11*lots,edge+.030*(gpNoise(p*9.+3.)-.5)))*mix(.30,.92,smoothstep(.30,-.35,sun)));

  float low_=smoothstep(.06,.14,uHourAt)*(1.-smoothstep(.27,.32,uHourAt))+smoothstep(.72,.80,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  if(low_>.01){ float reach_=low_*smoothstep(.10,-.45,sun)*(.12+.20*lots), finger_=.16*(gpNoise(p*vec2(9.3,8.1)+21.)-.5)+.07*(gpNoise(p*27.+5.)-.5);
    shade=max(shade,.80*low_*(1.-smoothstep(reach_*.55,reach_,edge+finger_))*earthSun); }
  shade=max(shade,.62*fine*(1.-smoothstep(.45,1.,soil))*smoothstep(.10,.55,gpNoise(p*2.3+17.))); c*=mix(vec3(1.),vec3(.600,.565,.735),shade*mix(.45,1.,earthSun));
  float mid_=smoothstep(.05,.27,edge+.10*(gpNoise(p*1.3+91.)-.5));
  vec3 bare_=earthLate(c,p,mid_*.85);
  bare_*=mix(1.,mix(.86,1.05,smoothstep(.02,.24,edge+.06*(gpNoise(p*.9+3.)-.5))),WORN_TRAIL*byDay());


  if(WALK_ROAD>0.){ bare_*=mix(1.,.95+.08*gpNoise(p*.55+33.)+.03*(gpNoise(p*2.1+7.)-.5),WALK_ROAD);

    { float cl_=1.-smoothstep(.006,.020,px), mid2_=smoothstep(.08,.30,edge), al_=dot(p,vec2(-out_.y,out_.x)), ac_=dot(p,out_);
      float crumb_=.55*gpNoise(p*38.+3.)+.45*gpNoise(p*91.+11.)-.5, hand_=gpNoise(p*4.6+19.)-.5;
      float scuff_=smoothstep(.70,.86,gpNoise(vec2(al_*2.2,ac_*11.)+41.))*smoothstep(.40,.70,gpNoise(p*.9+5.));
      bare_*=1.+cl_*(.11*crumb_*(1.-.45*mid2_)+.07*hand_)+.04*hand_*(1.-cl_);
      bare_*=mix(vec3(1.),vec3(1.06,1.05,1.03),.55*scuff_*cl_)*(1.+.025*mid2_*cl_); }
    float nigh_=1.-smoothstep(.012,.032,px), gr_=WALK_ROAD*nigh_*smoothstep(.80,.88,gpNoise(p*vec2(53.,47.))+.10*(gpNoise(p*9.)-.5))*mix(.30,1.,1.-smoothstep(.08,.22,edge));
    bare_*=mix(vec3(1.),gpNoise(p*31.+7.)>.5?vec3(1.10,1.09,1.07):vec3(.82,.81,.82),.60*gr_);


    if(nigh_>.01){ float flock_=smoothstep(.35,.75,gpNoise(p*2.6+61.)); for(int k_=0;k_<2;k_++){ float sz_=k_==0?.075:.17; vec2 c_=floor(p/sz_), q_=p/sz_-c_; vec3 h_=pathLots(c_+float(73+k_*29)); float dens_=mix(.30,.75,1.-smoothstep(.04,.20,edge))*mix(.35,1.,flock_); if(h_.z>dens_*(k_==0?.85:.30+.55*flock_))continue;
      vec2 o_=q_-(.25+.5*h_.xy); float r_=k_==0?.08+.20*fract(h_.z*11.3)*fract(h_.y*5.9):.12+.12*fract(h_.z*5.1), a_=6.283*fract(h_.y*3.1); o_=vec2(cos(a_)*o_.x-sin(a_)*o_.y,sin(a_)*o_.x+cos(a_)*o_.y);
      float d_=length(o_*vec2(1.,1.25+.45*fract(h_.x*3.7)))/r_*(1.+.30*(gpNoise((q_+c_)*9.+h_.xy*17.)-.5));
      float sunk_=fract(h_.x*13.)<.40?smoothstep(-.70,.30,dot(o_/r_,vec2(.70,-.70))):1.;
      float st_=(1.-smoothstep(.62,1.,d_))*sunk_, up_=clamp(dot(o_/r_,vec2(-.55,-.65)),-1.,1.), sh_=(1.-smoothstep(.70,1.30,length((o_-vec2(.32,.26)*r_)/r_)))*(1.-st_);
      vec3 tone_=mix(bare_*vec3(1.02,1.04,1.10),vec3(.70,.68,.64),fract(h_.y*7.7)<.25?.70:.40)*(.84+.40*up_)*mix(.82,1.,smoothstep(-.20,.60,up_+.4*(1.-d_)));
      bare_=mix(bare_,bare_*.70,.80*sh_*nigh_); bare_=mix(bare_,tone_,st_*nigh_); } } }
  { float sc_=WORN_TRAIL*byDay()*(1.-smoothstep(.0,.10,edge))*smoothstep(.55,.80,gpNoise(p*vec2(23.,19.))+.35*(gpNoise(p*61.)-.5))*(1.-smoothstep(.016,.040,px)); bare_=mix(bare_,turf,.45*sc_); }
  return mix(turf,bare_,soil);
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
  return mix(close,mix(turf,earthLate(e,xz,0.),soil*(1.-.16*fullNight(uHourAt))),far);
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


  { float hue_=gpNoise(xz*.24+vec2(3.,11.))+.40*(gpNoise(xz*.61+vec2(27.,5.))-.5), k_=TURF_VIBE*mix(.45,1.,byDay())*(1.-fullNight(uHourAt)), l_=dot(c,vec3(.2126,.7152,.0722));
    c=mix(c,(l_*1.12+.035)*vec3(1.10,1.13,.50),.58*k_*smoothstep(.58,.74,hue_)*smoothstep(.16,.34,l_)); c=mix(c,l_*vec3(.50,.94,.78),.58*k_*(1.-smoothstep(.28,.42,hue_))); }
  return c;
}
`,j=.05,lt=.4,At=.2;function ro(t){let r=Math.min(...t.map(c=>c.x))-.5,e=Math.min(...t.map(c=>c.z))-.5,d=Math.ceil((Math.max(...t.map(c=>c.x))+.5-r)/j),n=Math.ceil((Math.max(...t.map(c=>c.z))+.5-e)/j),i=new Uint8Array(d*n*4),x=lt-.001;for(let c of t){let g=Math.min(At,c.reach??c.r*1.3),f=Math.max(0,Math.floor((c.x-x-r)/j)),s=Math.min(d-1,Math.floor((c.x+x-r)/j)),m=Math.max(0,Math.floor((c.z-x-e)/j)),v=Math.min(n-1,Math.floor((c.z+x-e)/j));for(let u=m;u<=v;u++)for(let o=f;o<=s;o++){let l=r+(o+.5)*j,p=e+(u+.5)*j,_=c.x-l,M=c.z-p;if(Math.abs(_)>x||Math.abs(M)>x)continue;let w=(u*d+o)*4,b=(y,T)=>y-T-(y<.036?.5:0),N=b(Math.hypot(_,M),g);if(i[w+2]){let y=(i[w]/255*2-1)*lt,T=(i[w+1]/255*2-1)*lt;if(b(Math.hypot(y,T),i[w+2]/255*At)<=N)continue}i[w]=Math.round((_/lt*.5+.5)*255),i[w+1]=Math.round((M/lt*.5+.5)*255),i[w+2]=Math.max(1,Math.min(255,Math.ceil(g/At*255))),i[w+3]=255}}let h=new ht(i,d,n,it,bt);return h.magFilter=h.minFilter=Dt,h.generateMipmaps=!1,h.flipY=!1,h.needsUpdate=!0,h.name="walk-stones",{texture:h,box:new P(r,e,d*j,n*j)}}var{abs:nt,min:G,max:tt,sqrt:oe}=Math,Fe={x:2.229,z:1.014,w:1.4,d:.62},_t=Fe;function $(t,a,r,e){let d=tt(nt(t)-r,0),n=tt(nt(a)-e,0);return oe(d*d+n*n)}function Se(t,a){let{x:[r,e],z:[d,n]}=Wt,i=$(t-(r+e)*.5,a-(d+n)*.5,(e-r)*.5,(n-d)*.5),x=$(t-_t.x,a-_t.z,_t.w*.5+.045,_t.d*.5+.048),h=$(t-1.466,a+8.19,.94,.54),c=.048+$(t-1.466,a+8.708,1.036,.298),g=G(nt(t+1.921),nt(t-5.838)),f=.074+$(g,a-.927,.524,.208);return G(i,x,h,c,f)}function Ee(t,a,r,e){if(!e||t<-9||t>-2||r<-11||r>-5)return 0;let d=e[0]*t+e[8]*r+e[12]-1.466,n=e[2]*t+e[10]*r+e[14]+8.38,i=G(1,$(d,n,1.04,.485)/.53);return G(0,.026-(a+e[13]))*(1-i*i*(3-2*i))}function ho(t,a,r,e,d,n,i,x){if(a>=.6)return Ee(t,a,r,e);let h=d(t,r);if(h>=.25)return 0;let c=h-a,g=G(1,(.25-h)/.1),f=g*g*(3-2*g);if(n){let s=1-.54*f;for(let m=i;m<i+2;m++){let v=n.getX(m),u=n.getZ(m),o=n.getY(m);(v*x.x)**2+(u*x.z)**2>.11**2||n.setXYZ(m,v*s,o+G(0,-.016/x.y-o)*f,u*s)}}return(c-tt(.012,G(.023,c)))*f}function Re(t,a,r,e){let d=1/0;if(r&&t>-16&&t<14&&a>-19&&a<14&&(d=Se(r[0]*t+r[8]*a+r[12],r[2]*t+r[10]*a+r[14])),a>6&&a<22&&t>4&&t<17&&(d=G(d,.96*tt(0,It(t,a)))),a<-10&&t<0&&t>-17){let n=t+7.86,i=a+19.78;d=G(d,$(.849*n+.529*i,.529*n-.849*i,.622,2.778))}if(t>18&&t<35&&a>-10&&a<6){let n=t-26.71,i=a+2.185,x=nt(.788*n+.6157*i),h=nt(.6157*n-.788*i);d=G(d,$(x-.882,h-.338,.112,.111),.249+$(x,h,.954,.37))}if(t>2&&t<21&&a>-15&&a<0&&(d=G(d,$(t-8.956,a+8.255,.109,.105),$(t-14.102,a+7.162,.109,.105))),e&&t>34){let n=t-e.x,i=a-e.z;d=G(d,$(n,i,.27,.75),$(n-e.rug.f,i-e.rug.r,e.rug.halfF+.03,e.rug.halfR+.03),$(n-e.creel.f,i-e.creel.r,.34,.34))}return d}function De(t,a){return .5+.31*Math.sin(2.32*t+2.83*a+.41*Math.sin(1.1*a-.3*t))+.19*Math.sin(4.17*t-5.16*a)}function fo(t,a,r,e,d){let n=t.attributes.position,i=t.attributes._height??t.attributes._height4,x=e?.tex?.image,h=e?.uniforms.uGroundBox.value,c=x?.data,g=x?.width,f=x?.height,s=a.x,m=a.z;return(v,u,o,l,p,_=0)=>{let M=Re(v,o,r,d),w=1/0;if(c&&u<.6){let A=(v-h.x)*g/h.z-1,R=(o-h.y)*f/h.w-1,L=Math.floor(A),D=Math.floor(R),I=A-L,et=R-D;if(L>=0&&L<g-1&&D>=0&&D<f-1){let V=4*(L+D*g)+3,Y=V+4*g,ot=c[V]+(c[V+4]-c[V])*I,wt=c[Y]+(c[Y+4]-c[Y])*I,Z=8-(ot+(wt-ot)*et)*(16/255);if(Z<2.3){if(Z<.044)return 0;let C=$t(v,o),at=De(v,o),yt=.075+.403*C-(.6-.36*C)*at,mt=Z-yt;if(mt<.133)return 0;M=G(M,mt*(.85+.15*G(1,mt/.75))),w=.22+.205*at+.54*Z}else M=G(M,Z)}}if(M<.035)return 0;if(M>5.84||(M-.39)*_>.68)return 32767;let b=0,N=0;for(let A=l;A<l+p;A++){let R=n.getX(A)*s,L=n.getZ(A)*m;b=tt(b,R*R+L*L),N=tt(N,i.getX(A))}let y=oe(b),T=.367*N,F=M-.022,z=y+T,k=F<z?F/z:(F-T)/tt(1e-4,y);return w<1/0&&(N>w&&(k=G(k,w/N)),N*G(1,k)<.115)||k<.081?0:G(32767,Math.floor(k*(32767/8)))}}export{Ue as a,xt as b,st as c,Kt as d,Yt as e,ft as f,X as g,xe as h,we as i,ye as j,O as k,Ce as l,Ke as m,eo as n,oo as o,Te as p,ze as q,Ae as r,ao as s,so as t,j as u,lt as v,At as w,ro as x,Fe as y,Ee as z,ho as A,Re as B,De as C,fo as D};
