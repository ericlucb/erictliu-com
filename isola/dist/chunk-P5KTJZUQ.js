import{b as Wt,c as jt,d as It}from"./chunk-NXZV3RCW.js";import{d as Bt,g as $t}from"./chunk-DEZC4QKS.js";import{a as Gt,b as Ut}from"./chunk-CHUQR7GX.js";import{e as Lt,f as Rt,i as Ot}from"./chunk-67JL7QMW.js";import{B as rt,E as _t,I as nt,db as ct,ia as qt,ja as dt,oa as V,w as Ht,y as Dt}from"./chunk-JSTL4IB7.js";var kt={value:null},vt=1.25,Tt=.307,re=`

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
}`;function Ge(t,a=1024){kt.value=Ut(t,re,a,"sod").paint().texture}var ne=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],ce=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),xt=new Set(ne.filter(t=>!ce.has(t))),Ct=[...xt].map(t=>{let a="LOOK_"+t.toUpperCase();return`#ifndef ${a}
#define ${a}
#endif
`}).join("");var A=.05,N=800,R=720,U=-12,$=-20,{smoothstep:L}=qt,Vt=.34;function ht(t,a){return(a===2?.1:.16)*Math.sin(.38*t+a*2.1)+.05*Math.sin(t*1.05+.7)}function he(t,a){return a===1?.34+.07*Math.sin(t*.5+1):a===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var B=1.75,X=t=>(t-U)/A-.5,J=t=>(t-$)/A-.5;function fe(t,a,r,e,p){let{a:n,b:i,u:d,v:h,len:c,s0:u}=t,f=n+c*d,s=i+c*h,v=Math.max(0,Math.floor(X(Math.min(n,f)-B))),x=Math.min(N-1,Math.ceil(X(Math.max(n,f)+B))),M=Math.max(0,Math.floor(J(Math.min(i,s)-B))),o=Math.min(R-1,Math.ceil(J(Math.max(i,s)+B)));for(let l=M;l<=o;l++){let m=$+(l+.5)*A-i;for(let w=v,g=l*N+v;w<=x;w++,g++){let b=U+(w+.5)*A-n,_=Math.max(0,Math.min(c,b*d+m*h)),T=b-_*d,y=m-_*h,S=T*T+y*y;S>=a[g]||(a[g]===B*B&&p.push(g),a[g]=S,r[g]=m*d-b*h<0?-1:1,e[g]=u+_)}}}function Pt(t,a,r,e,p){let n=Math.max(r,Math.min(e,t[a]));t[a]=Math.round(t[a]+(n-t[a])*p)}function le(t,a,r,e,p,n,i){let d=r-ht(e,p),h=e*10,c=Math.min(i[0].length-1,Math.floor(h)),u=Math.min(i[0].length-1,c+1),f=i[d<0?0:1],s=f[c]+(f[u]-f[c])*(h-c)-Math.abs(d)+.038+.045*Math.sin(2.3*e+(d<0?1.7:4.1)+p)+.03*Math.sin(3.9*e+(d<0?0:2.6)),v=L(e,0,.5)*(1-L(e,n-2.4,n-.8))*(1-L(Math.abs(r),1.35,1.7));if(v<=0)return;let x=L(s,-.18,.33),M=L(s,.12,.5),o=255*.66*x,l=255*.84*Math.sqrt(x);Pt(t,2*a,o*(1-.22*M),o+255*.34*M,v),Pt(t,2*a+1,l*(1-.1*M),l+255*(.16*M+.24*L(s,-.6,-.1)*(1-x)),v)}function pe(t,a,r,e){let p=Math.ceil(r*10)+1,n=[new Float32Array(p),new Float32Array(p)],i=24,d=1.2/i;for(let h=0,c=0;h<p;h++){let u=Math.min(r-1e-4,h*.1);for(;c<a.length-1&&u>=a[c].s0+a[c].len;)c++;let f=a[c],s=u-f.s0,v=ht(u,e);for(let x=0;x<2;x++)for(let M=0;M<i;M++){let o=v+(x?1:-1)*(M+.5)*d,l=2*(Math.round(J(f.b+s*f.v+o*f.u))*N+Math.round(X(f.a+s*f.u-o*f.v)));.69*t[l]+.31*t[l+1]>255*Vt&&(n[x][h]+=d)}}return n.map(h=>h.map((c,u)=>{let f=0,s=0;for(let v=-24;v<=24;v++){let x=Math.exp(-v*v/160);f+=x*h[Math.max(0,Math.min(p-1,u+v))],s+=x}return f/s}))}function me(t,a){let r=new Float32Array(N*R).fill(B*B),e=new Float32Array(N*R),p=new Float32Array(N*R);for(let n of[0,2]){let i=0,d=a[n],h=[],c=d.slice(1).map(([f,s],v)=>{let[x,M]=d[v],o=Math.hypot(f-x,s-M),l=i;return i+=o,{a:x,b:M,u:(f-x)/o,v:(s-M)/o,len:o,s0:l}}),u=pe(t,c,i,n);for(let f of c)fe(f,r,e,p,h);for(let f of h){let s=Math.sqrt(r[f]);r[f]=B*B,(s<1.1||t[2*f+1])&&le(t,f,e[f]*s,p[f],n,i,u)}}}function Kt(t){let a=367,r=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,e=new Float32Array(N*R*2);function p(s,v,x,M,o){let l=(s-U)/A-.5,m=(v-$)/A-.5;for(let w=Math.max(0,Math.ceil(m-11));w<=Math.min(R-1,m+11);w++)for(let g=Math.max(0,Math.ceil(l-11));g<=Math.min(N-1,l+11);g++){let b=(g-l)*A,_=(w-m)*A,T=b*x+_*M,y=_*x-b*M,S=1-T*T*20-y*y*64,E=1-T*T*3.45-y*y*5.4,F=2*(w*N+g);S>0&&(e[F]+=o*S*S),E>0&&(e[F+1]+=o*E*E)}}for(let[s,v]of t.entries()){let x=0,M=v.slice(1).map(([m,w],g)=>{let[b,_]=v[g],T=m-b,y=w-_,S=Math.hypot(T,y);return x+=S,{x:b,z:_,u:T/S,v:y/S,start:x-S,end:x}}),o=[132,48,138][s],l=[4.3,3.1,1.35][s];for(let m=0;m<o;m++){let w=m%9===0,g=(r()+r()+r()-1.5)*.78+(w?(m%2?1:-1)*1.13:0),b=6.283*r(),_=.51+.21*r(),T=m%2?1:-1,y=0,S=x-r()**2*l;for(let E=r()*_;E<S;E+=_+.11*(r()-.5)){for(;E>M[y].end;)y++;let F=M[y],k=E-F.start,z=s===1?0:1-L(E,.15,2.2),H=he(E,s)+.3*z,q=g+.19*Math.sin(b+E*1.12)+.13*(r()-.5),D=ht(E,s)+H*q+T*(.068+.042*r()),j=F.x+k*F.u-D*F.v,tt=F.z+k*F.v+D*F.u;p(j,tt,F.u,F.v,(w?.72:1)*(1-L(E,S-.85,S))),T=-T}}}let n=new Uint8Array(e.length);for(let s=0;s<e.length;s+=2)e[s+1]&&(n[s]=Math.round(255*(1-Math.exp(-.154*e[s]))),n[s+1]=Math.round(255*(1-Math.exp(-.027*e[s+1]))));me(n,t);for(let s=Math.floor((11-$)/A);s<R;s++){let v=$+(s+.5)*A;for(let x=Math.floor((9-U)/A);x<(12-U)/A;x++){let M=U+(x+.5)*A,o=It(M,v);if(!o)continue;let l=2*(s*N+x);n[l]=Math.max(n[l],Math.round(255*.73*o)),n[l+1]=Math.max(n[l+1],Math.round(255*.84*Math.sqrt(o)))}}{let s=t[1],v=0,x=0;for(let M=1;M<s.length;M++)v+=Math.hypot(s[M][0]-s[M-1][0],s[M][1]-s[M-1][1]);for(let M=1;M<s.length;M++){let[o,l]=s[M-1],m=Math.hypot(s[M][0]-o,s[M][1]-l),w=(s[M][0]-o)/m,g=(s[M][1]-l)/m,b=(T,y,S)=>Math.max(0,Math.floor((Math.min(T,T+S*m)-1-y)/A)),_=(T,y,S,E)=>Math.min(E-1,Math.ceil((Math.max(T,T+S*m)+1-y)/A));for(let T=b(l,$,g);T<=_(l,$,g,R);T++)for(let y=b(o,U,w);y<=_(o,U,w,N);y++){let S=U+(y+.5)*A-o,E=$+(T+.5)*A-l,F=Math.max(0,Math.min(m,S*w+E*g)),k=E*w-S*g,z=S*w+E*g-F,H=x+F,q=Math.hypot(k-ht(H,1),z),D=(1-L(q,.04,.27+.05*Math.sin(H*.9+1)+.03*Math.sin(H*2.7)))*(1-L(H,v-2.5,v-1.9));if(D<=0)continue;let j=2*(T*N+y);n[j]=Math.max(n[j],Math.round(255*.66*D)),n[j+1]=Math.max(n[j+1],Math.round(255*.84*Math.sqrt(D)))}x+=m}}Yt(t,(s,v)=>{n[2*s]=Math.max(n[2*s],Math.round(255*.66*v)),n[2*s+1]=Math.max(n[2*s+1],Math.round(255*.84*Math.sqrt(v)))}),e=null;let i=ue(n,t),d=new ct(i,N,R,nt);d.minFilter=d.magFilter=rt,d.needsUpdate=!0;let h=new V(U,$,A*N,A*R);function c(s,v,x=0){let M=(s-U)/A-.5,o=(v-$)/A-.5,l=Math.floor(M),m=Math.floor(o);if(l<0||m<0||l>=N-1||m>=R-1)return 0;let w=(m*N+l)*2+x,g=w+2*N;return((n[w]*(1-M+l)+n[w+2]*(M-l))*(1-o+m)+(n[g]*(1-M+l)+n[g+2]*(M-l))*(o-m))/255}function u(s,v){let x=Math.max(0,Math.min(N-1.001,(s-U)/A-.5)),M=Math.max(0,Math.min(R-1.001,(v-$)/A-.5)),o=Math.floor(x),l=Math.floor(M),m=4*(l*N+o)+2,w=m+4*N,g=x-o,b=M-l;return(((i[m]*(1-g)+i[m+4]*g)*(1-b)+(i[w]*(1-g)+i[w+4]*g)*b)/255-.5)*2*ft}function f(s){for(let v=1;v<R-2;v++)for(let x=1,M=4*(v*N+1)+2;x<N-2;x++,M+=4){let o=i[M]-127.5,l=i[M+4]-127.5,m=i[M+4*N]-127.5;if(o<0==l<0&&o<0==m<0)continue;let w=o<0!=l<0,g=w?o/(o-l):o/(o-m),b=U+(x+.5+(w?g:0))*A,_=$+(v+.5+(w?0:g))*A,T=u(b+.05,_)-u(b-.05,_),y=u(b,_+.05)-u(b,_-.05),S=Math.hypot(T,y);S>.02&&s(b,_,T/S,y/S)}}return{texture:d,frame:h,sample:c,edge:u,rims:f}}var ft=.36,Mt=(t,a)=>{let r=Math.imul(t,374761393)+Math.imul(a,668265263)|0;return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296};function it(t,a){let r=Math.floor(t),e=Math.floor(a),p=L(t-r,0,1),n=L(a-e,0,1),i=(d,h,c)=>d+(h-d)*c;return i(i(Mt(r,e),Mt(r+1,e),p),i(Mt(r,e+1),Mt(r+1,e+1),p),n)}function ue(t,a){let r=N*R,e=new Uint8Array(r),p=o=>.69*t[2*o]+.31*t[2*o+1]-255*Vt;for(let o=0;o<r;o++)e[o]=p(o)>0?1:0;let n=new Uint8Array(r);for(let o=0;o<r;o++){if(!t[2*o+1]||n[o])continue;let l=e[o],m=[o];n[o]=1;let w=!1;for(let g=0;g<m.length;g++)for(let b of[-1,1,-N,N]){let _=m[g]+b;if(!(_<0||_>=r)){if(!t[2*_+1]){w=!0;continue}!n[_]&&e[_]===l&&(n[_]=1,m.push(_))}}if(m.length<(l?160:60)&&(l||!w))for(let g of m)e[g]=2+(l?0:1)}let i=Math.fround(ft+.3),d=Math.fround((i/A)**2),h=new Float32Array(r).fill(d),c=Math.ceil(i/A),u=o=>e[o]===1||e[o]===3,f=[];for(let o=2;o<R-2;o++)for(let l=2,m=o*N+2;l<N-2;l++,m++)if(!(!t[2*m+1]&&!t[2*m+3]&&!t[2*(m+N)+1]))for(let w of[1,N]){if(u(m)===u(m+w))continue;let g=Math.abs(p(m)),b=Math.abs(p(m+w)),_=e[m]<2&&e[m+w]<2?g/Math.max(g+b,1e-6):.5,T=l+(w===1?_:0),y=o+(w===1?0:_);for(let S=Math.max(2,Math.ceil(y-c));S<=Math.min(R-3,y+c);S++){let E=(S-y)*(S-y),F=Math.sqrt(Math.max(0,c*c-E));for(let k=Math.max(2,Math.ceil(T-F)),z=S*N+k;k<=Math.min(N-3,T+F);k++,z++){let H=(k-T)*(k-T)+E;H<h[z]&&(h[z]===d&&f.push(z),h[z]=H)}}}for(let o=0;o<r;o++){let l=h[o]===d?i:Math.sqrt(h[o])*A;h[o]=u(o)?l:-l}let{ways:s,bench:v}=ve(a),x=h.slice();for(let o=0;o<2;o++)for(let[l,m,w]of[[h,x,1],[x,h,N]])for(let g of f)m[g]=.375*l[g]+.25*(l[g-w]+l[g+w])+.0625*(l[g-2*w]+l[g+2*w]);for(let o of f)v[o]>-9&&(h[o]=.06*h[o]+.94*v[o]);for(let o of f){let l=U+(o%N+.5)*A,m=$+(Math.floor(o/N)+.5)*A;Math.abs(h[o])<i-.02&&(h[o]+=(v[o]>-9?.55:1)*(.115*(it(l*1.55+3,m*1.55)-.5)+.085*(it(l*3.7,m*3.7+9)-.5)+.045*(it(l*7.3+5,m*7.3)-.5))-(v[o]>-9?.25:1)*(.045+.15*L(it(l*.83+17,m*.83+5),.44,.7))-(v[o]>-9?.13:.05)*L(it(l*1.9+31,m*1.9+11),.48,.86)),v[o]>-9&&(h[o]=Math.max(h[o],v[o]-.045))}{let o=a[0],l=[];for(let m=1;m<o.length;m++){let[w,g]=o[m-1],[b,_]=o[m];Math.max(g,_)>7.9&&Math.min(g,_)<13.7&&l.push([w,g,b-w,_-g])}for(let m of f){let w=U+(m%N+.5)*A,g=$+(Math.floor(m/N)+.5)*A;if(g<7.9||g>13.7||w<9.2||w>11.8)continue;let b=9;for(let[T,y,S,E]of l){let F=Math.max(0,Math.min(1,((w-T)*S+(g-y)*E)/(S*S+E*E)));b=Math.min(b,Math.hypot(w-T-S*F,g-y-E*F))}let _=L(g,7.9,8.5)*(1-L(g,13.3,13.7));_>0&&(h[m]=Math.max(h[m],(.26+.025*Math.sin(g*5.1)-b)*_-(1-_)*9))}}Yt(a,(o,l,m,w)=>{h[o]=w?h[o]+(m-h[o])*w:Math.max(h[o],m)});let M=new Uint8Array(4*r);for(let o=0;o<r;o++)M[4*o]=t[2*o],M[4*o+1]=t[2*o+1],M[4*o+2]=Math.round(255*Math.max(0,Math.min(1,.5+h[o]/(2*ft)))),M[4*o+3]=s[o];return M}function Yt(t,a){let r=(d,h,c,u,f)=>{for(let s=Math.ceil(J(c));s<=J(u);s++)for(let v=Math.ceil(X(d));v<=X(h);v++)f(s*N+v,U+(v+.5)*A,$+(s+.5)*A)};r(.9,4.6,-2.8,.1,(d,h,c)=>{let u=.6436*h-.7654*(c+1)-2.23,f=.7654*h+.6436*(c+1);if(f<1.02||f>3)return;let s=Math.min(.67-.33*L(f,1.36,2.45)+.035*Math.sin(5.3*f+(u<0?1.2:4))-Math.abs(u),2.95-f);s>-.3&&a(d,L(s,-.16,.16),s,0)});let e=t[2],p=0,n=e.reduce((d,[h,c],u)=>u?d+Math.hypot(h-e[u-1][0],c-e[u-1][1]):0,0),i=new Map;for(let d=1;d<e.length;d++){let[h,c]=e[d-1],u=Math.hypot(e[d][0]-h,e[d][1]-c),f=(e[d][0]-h)/u,s=(e[d][1]-c)/u;p+u>n-4.2&&r(Math.min(h,h+u*f)-1.1,Math.max(h,h+u*f)+1.1,Math.min(c,c+u*s)-1.1,Math.max(c,c+u*s)+1.1,(v,x,M)=>{let o=x-h,l=M-c,m=Math.max(0,Math.min(u,o*f+l*s)),w=Math.hypot(o-m*f,l-m*s),g=i.get(v);w<1.1&&!(g&&g[0]<=w)&&i.set(v,[w,p+m,l*f-o*s])}),p+=u}for(let[d,[h,c,u]]of i){let f=L(c,n-4,n-3);if(f>0){let s=.37+.03*Math.sin(2.1*c)+.02*Math.sin(5.3*c+(u<0?1:3))-h;a(d,f*L(s,-.16,.16),s,f)}}}var de=(t,a)=>(.245+.055*Math.sin(t*.9+1)+.02*Math.sin(t*2.7))*(1-.54*L(t,a-10,a-3.6));function ve(t){let a=new Float32Array(N*R).fill(B*B),r=new Uint8Array(N*R),e=new Float32Array(N*R).fill(-10),p=new Float32Array(2*N*R);for(let[n,i]of t.entries()){let d=0,h=i.reduce((c,[u,f],s)=>s?c+Math.hypot(u-i[s-1][0],f-i[s-1][1]):0,0);for(let c=1;c<i.length;c++){let[u,f]=i[c-1],s=Math.hypot(i[c][0]-u,i[c][1]-f),v=(i[c][0]-u)/s,x=(i[c][1]-f)/s,M=u+s*v,o=f+s*x,l=[v*v-x*x,2*v*x],m=Math.max(0,Math.floor(X(Math.min(u,M)-B))),w=Math.min(N-1,Math.ceil(X(Math.max(u,M)+B))),g=Math.max(0,Math.floor(J(Math.min(f,o)-B))),b=Math.min(R-1,Math.ceil(J(Math.max(f,o)+B)));for(let _=g;_<=b;_++)for(let T=m,y=_*N+m;T<=w;T++,y++){let S=U+(T+.5)*A-u,E=$+(_+.5)*A-f,F=Math.max(0,Math.min(s,S*v+E*x)),k=(S-F*v)**2+(E-F*x)**2;if(k<B*B){let z=((1-k/(B*B))/(k+.03))**2*(n===1?L(d+F,.3,2.8):1);p[2*y]+=z*l[0],p[2*y+1]+=z*l[1]}if(k<a[y]){a[y]=k;let z=d+F;e[y]=n===1&&z>.9?de(z,h)-Math.hypot(E*v-S*x-ht(z,1),S*v+E*x-F+Math.max(0,z-h+2.6)):-10}}d+=s}}for(let n=0;n<r.length;n++)(p[2*n]||p[2*n+1])&&(r[n]=Math.round((.5*Math.atan2(p[2*n+1],p[2*n])/Math.PI+1)%1*255));return{ways:r,bench:e}}var gt=(t,a,r)=>{let e=Math.imul(t,374761393)+Math.imul(a,668265263)+Math.imul(r,1274126177)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},at=(t,a,r)=>{let e=Math.floor(t),p=Math.floor(a),n=t-e,i=a-p,d=n*n*(3-2*n),h=i*i*(3-2*i),c=(u,f,s)=>u+(f-u)*s;return c(c(gt(e,p,r),gt(e+1,p,r),d),c(gt(e,p+1,r),gt(e+1,p+1,r),d),h)};function xe(t,a){let r=.7*at(.16*t+.077*a,.16*a-.077*t,1)+.22*at(.61*t-.34*a,.61*a+.34*t,2)+.08*at(.9*t+1.25*a,.9*a-1.25*t,3);return[Math.min(1,Math.max(0,(r-.5)*1.8+.5)),at(.31*t-.2*a,.31*a+.2*t,4)]}var Ft=[25.7,-.95,3.85],Me=[[23.72,.12,.27],[25.02,1.02,.22],[24.3,-1.75,.42]];function ge(t,a){let r=t-Ft[0],e=a-Ft[1],p=(.8*r+.6*e)/1.9,n=.8*e-.6*r,i=Math.atan2(n,p),d=(u,f,s)=>s*Math.exp(-(((i-u)/f)**2)),h=Ft[2]+.2*Math.sin(7*i+.4)+.12*Math.sin(13*i+2)-d(1.62,.2,1.05)-d(.72,.34,.85)-d(2.8,.22,.8),c=Math.hypot(p,n)-h;return 1.7*Math.max(c,...Me.map(([u,f,s],v)=>{let x=t-u,M=a-f;return s*(1+.22*Math.sin(3*Math.atan2(M,x)+v))-Math.hypot(x,M)}))}function we(t,a){let r=.866*t+.5*a,e=.866*a-.5*t,p=e+1.5*Math.sin(.13*r+.6)+.5*Math.sin(.41*r+.25*e),n=Math.round(p/8.4),i=Math.abs(p-8.4*n);return .5+.5*Math.max(-1.5,Math.min(1.5,i-1.7-.62*Math.sin(.17*r+2.1*n+.9),ge(t,a)))}function ye(t,a){let r=Math.min(1,Math.max(0,(we(t,a)-.4)/.2));return r*r*(3-2*r)}var O=2.25;function Ie(t,a){return .215*(.7+.5*xe(t,a)[0])*(.85+.15*ye(t,a))}var Ce=1.02,Zt=(t,a)=>.62*(at(.23*t+.11*a,.23*a-.11*t,1)-.5)+.38*(at(.61*t-.34*a,.61*a+.34*t,2)-.5);var to=xt.has("ground"),Jt=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Qt=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],te=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function be(t,{N:a,x0:r,z0:e,cw:p,ch:n}){let d=7.839999999999999;for(let h of[Jt,te,Qt])for(let c=1;c<h.length;c++){let[u,f]=h[c-1],[s,v]=h[c],x=s-u,M=v-f,o=x*x+M*M,l=Math.max(0,Math.floor((Math.min(u,s)-2.8-r)/p)),m=Math.min(a-1,Math.ceil((Math.max(u,s)+2.8-r)/p)),w=Math.max(0,Math.floor((Math.min(f,v)-2.8-e)/n)),g=Math.min(a-1,Math.ceil((Math.max(f,v)+2.8-e)/n));for(let b=w;b<=g;b++){let _=e+b*n-f;for(let T=l;T<=m;T++){let y=r+T*p-u,S=Math.max(0,Math.min(1,(y*x+_*M)/o)),E=y-S*x,F=_-S*M,k=E*E+F*F;if(k>=d)continue;let z=(b*a+T)*4;t[z]=Math.max(t[z],Math.round(255*(1-P(1.6,2.8,Math.sqrt(k)))))}}}}var P=(t,a,r)=>{let e=Math.min(Math.max((r-t)/(a-t),0),1);return e*e*(3-2*e)};function _e(t,a){let r=Math.sin(t*127.1+a*311.7)*43758.5453;return r-Math.floor(r)}function zt(t,a,r,e=0,p=0){let{N:n,x0:i,z0:d,cw:h,ch:c}=t;function u(x,M,o,l){let m=new Int32Array(n),w=new Float64Array(n),g=Math.floor(x*o+l);for(let b=0;b<n;b++){let _=(x+b*M)*o+l,T=Math.floor(_),y=_-T;m[b]=T-g,w[b]=y*y*(3-2*y)}return{first:g,index:m,weight:w,n:m[n-1]+2}}let f=u(i,h,a,e),s=u(d,c,r,p),v=new Float64Array(f.n*s.n);for(let x=0;x<s.n;x++)for(let M=0;M<f.n;M++)v[M+x*f.n]=_e(f.first+M,s.first+x);return(x,M)=>{let o=f.index[x]+s.index[M]*f.n,l=f.weight[x],m=s.weight[M],w=v[o]*(1-l)+v[o+1]*l,g=v[o+f.n]*(1-l)+v[o+f.n+1]*l;return w*(1-m)+g*m}}var lt={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function Xt(t,a){let r=t-lt.x,e=a-lt.z,[p,n]=lt.turn,i=-(r*.866+e*.5)/Math.max(Math.hypot(r,e),.01);if(i<=0)return 0;let d=Math.hypot(Math.max(Math.abs(r*p-e*n)-lt.half[0],0),Math.max(Math.abs(r*n+e*p)-lt.half[1],0));return P(0,.5,i)*(1-P(6,14,d))}function ke({N:t,cw:a,ch:r,h:e},p,n,i){let d=(a+r)*.25,h=Math.max(a,r);for(let c=0,u=0;c<t;c++)for(let f=0;f<t;f++,u++){let s=i[u]-n[u],v=Math.abs(s),x=s-Math.sign(s)*Math.min(d,v*.5);if(v<2*h&&f>0&&f<t-1&&c>0&&c<t-1){let M=(e[u+1]-e[u-1])/(2*a),o=(e[u+t]-e[u-t])/(2*r),l=Math.sqrt(M*M+o*o);if(l>.001){let m=Math.max(-v,Math.min(v,(p-e[u])/l));x+=(m-x)*(1-P(h,2*h,v))}}i[u]=Math.max(-8,Math.min(8,x))}return i}function eo(t,a=.02,r={}){let{N:e,x0:p,z0:n,cw:i,ch:d,h}=t,c=Math.hypot(i,d),u=F=>{let k=new Float32Array(e*e);for(let z=0;z<e*e;z++)k[z]=F(z)?1e9:0;for(let z=0;z<e;z++)for(let H=0;H<e;H++){let q=z*e+H;if(!k[q])continue;let D=k[q];H>0&&(D=Math.min(D,k[q-1]+i)),z>0&&(D=Math.min(D,k[q-e]+d),H>0&&(D=Math.min(D,k[q-e-1]+c)),H<e-1&&(D=Math.min(D,k[q-e+1]+c))),k[q]=D}for(let z=e-1;z>=0;z--)for(let H=e-1;H>=0;H--){let q=z*e+H;if(!k[q])continue;let D=k[q];H<e-1&&(D=Math.min(D,k[q+1]+i)),z<e-1&&(D=Math.min(D,k[q+e]+d),H<e-1&&(D=Math.min(D,k[q+e+1]+c)),H>0&&(D=Math.min(D,k[q+e-1]+c))),k[q]=D}return k},f=u(F=>h[F]>a),s=u(F=>!(h[F]>a)),v=ke(t,a,f,s),x=new Uint8Array(e*e*4);be(x,t);let M=zt(t,.075,.15,1.3,2.1),o=zt(t,.17,.3,5,9),l=xt.has("band")?zt(t,.3,.3):null,m=Math.max(1,Math.round(1.12/i)),w=Math.max(1,Math.round(.65/d)),g=e+m,b=new Float32Array(g*(e+w)).fill(9),_=(F,k)=>{let z=k*g+F;return b[z]<9?b[z]:b[z]=Zt(p+F*i,n+k*d)},T=(F,k)=>Math.max(-.17,Math.min(.12,.95*(_(F,k)-_(F+m,k+w))+.18*_(F,k)));for(let F=0;F<e;F++)for(let k=0;k<e;k++){let z=F*e+k,H=p+k*i,q=n+F*d,D=Math.max(k-1,0),j=Math.min(k+1,e-1),tt=Math.max(F-1,0),K=Math.min(F+1,e-1),Y=(h[F*e+j]-h[F*e+D])/((j-D)*i),et=(h[K*e+k]-h[tt*e+k])/((K-tt)*d),yt=Math.sqrt(Y*Y+1+et*et),Z=(-Y*.84+.242-et*.485)/yt,C=Math.min(Math.max(1+.85*(Z/.242-1),.75),1.3);C=1+(C-1)*(1-Xt(H,q));let ot=.62*(M(k,F)-.5)+.38*(o(k,F)-.5);if(ot=Math.tanh(4*ot)*.5,C*=1+.3*ot,f[z]&&(C*=(1.08-.23*P(2.5,9,f[z]))*(1+T(k,F)*(1-Xt(H,q)))),l){let ut=Math.hypot(15.3,5.4),Et=((H-11.5)*15.3+(q- -7.7)*5.4)/(ut*ut),oe=-5.4/ut,ae=15.3/ut,At=(H-11.5)*oe+(q- -7.7)*ae+2.5*(l(k,F)-.5),se=P(-1,1.5,At)*(1-P(4,14,At))*P(-.1,.1,Et)*(1-P(.92,1.12,Et));C*=1-.52*se}let bt=Math.min(1,Math.max(0,.5+(C-1)/.84));x[z*4+1]=Math.round(Math.min(f[z]/6,1)*255),x[z*4+2]=Math.round(bt*255),x[z*4+3]=Math.round((.5+v[z]/16)*255)}let y=new ct(x,e,e,nt,_t);y.magFilter=rt,y.minFilter=rt,y.generateMipmaps=!1,y.wrapS=y.wrapT=Ht,y.flipY=!1,y.needsUpdate=!0;let S=new V(p-.5*i,n-.5*d,e*i,e*d),E=Kt([Te,Fe,ze]);return{tex:y,wear:E,uniforms:{uTurf:{value:null},uLateSun:Lt,uHourAt:Rt,uSodTile:kt,uBedTile:Gt.bed,uTread:{value:E.texture},uTreadFrame:{value:E.frame},uWalkStones:{value:null},uWalkStoneBox:{value:new V(0,0,1,1)},uTreeFoot:{value:new dt(r.trunk?.[0]??-1e3,r.trunk?.[2]??-1e3)},uStoneFrame:{value:new V},uStoneHalf:{value:new dt},uHomeFrame:{value:new V},uHomeHalf:{value:new dt},uGround:{value:y},uGroundBox:{value:S}}}}function Nt(t){let a=[];for(let r=0;r+1<t.length;r++){let e=t[Math.max(r-1,0)],p=t[r],n=t[r+1],i=t[Math.min(r+2,t.length-1)],d=Math.max(1,Math.ceil(Math.hypot(n[0]-p[0],n[1]-p[1])/.8));for(let h=0;h<d;h++){let c=h/d,u=c*c,f=u*c;a.push([0,1].map(s=>.5*(2*p[s]+(-e[s]+n[s])*c+(2*e[s]-5*p[s]+4*n[s]-i[s])*u+(-e[s]+3*p[s]-3*n[s]+i[s])*f)))}}return a.push(t[t.length-1]),a}var Te=Nt(Jt),Fe=Nt(te),ze=Nt(Qt),oo=Ct,ao=Bt+`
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
    got=leaf_*(a.rb-vec2(${Tt.toFixed(3)},.5));
  }
  if(dabs_>.01){ float bend=gpNoise(p*.31+4.), some=smoothstep(.26,.60,gpNoise(p*.62+vec2(23.,7.))); vec2 b=p+1.9*(bend-.5)*vec2(${Math.sin(O+.3).toFixed(4)},${(-Math.cos(O+.3)).toFixed(4)});
    got.x+=.80*dabs_*(.35+.65*some)*(textureLod(uSodTile,vec2(${Math.sin(O+.3).toFixed(4)}*b.x-(${Math.cos(O+.3).toFixed(4)})*b.y,${Math.cos(O+.3).toFixed(4)}*b.x+${Math.sin(O+.3).toFixed(4)}*b.y)/${(vt*4.3).toFixed(2)}+.11,lod-2.1).r-${Tt.toFixed(3)}); }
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



#ifndef SAND_DAY
#define SAND_DAY vec3(.68,.575,.41)
#endif
vec3 earthLate(vec3 e,vec2 p,float bleach){ float patch_=gpNoise(p*.95+vec2(17.,5.))+.35*(gpNoise(p*2.7+33.)-.5);
  vec3 warm=vec3(.88,.71,.60)*mix(vec3(.86,.83,.84),vec3(1.08,1.07,1.04),smoothstep(.30,.72,patch_));

  float low_=smoothstep(.04,.12,uHourAt)*(1.-smoothstep(.26,.32,uHourAt))+smoothstep(.70,.78,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  vec3 own=e*mix(warm,vec3(1.),smoothstep(58.,86.,distance(cameraPosition.xz,p)));

  own=mix(own,vec3(.70,.575,.375)*(.78+.44*clamp(dot(e,vec3(.30,.55,.15))/.48,0.,1.4)),bleach*(1.-.55*(1.-smoothstep(.30,.72,patch_))));
  own=mix(own,vec3(dot(own,vec3(.30,.55,.15)))*vec3(1.04,.96,1.02),.48*low_)*(1.-low_*(.12+.10*(1.-smoothstep(.30,.72,patch_))));

  { float big_=gpNoise(p*.21+vec2(5.,29.)), l_=clamp(dot(e,vec3(.30,.55,.15))/.50,.30,1.5); own=mix(own,SAND_DAY*(.95+.10*big_)*pow(l_,.30),byDay()); }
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
  float worn=vergeAt(p,edge); if(worn<.01)return turf;
  float fine=1.-smoothstep(.008,.026,px), k=.16+5.*px; vec2 e=vec2(.07,0.), g=vec2(walkEdge(p+e.xy)-walkEdge(p-e.xy),walkEdge(p+e.yx)-walkEdge(p-e.yx))/.14, out_=g/max(length(g),.05); float sun=dot(out_,vec2(.866,.500));

  float bare=mix(worn-.13,vergeBare(p,worn),fine)+fine*.16*(gpNoise(p*61.)-.5); soil=smoothstep(.5-k,.5+k,bare);
  turf*=mix(vec3(1.),vec3(1.30,1.12,.80),.75*worn*(1.-worn*.4)*(1.-.85*byDay()));
  if(soil<.004)return turf;
  turf=mix(turf,vec3(.215,.180,.085)*walkShade(p),.88*(1.-.75*byDay())*smoothstep(.02,.42,soil));
  float high=fine>.01?smoothstep(.5-k,.5+k,vergeBare(p+vec2(.0208,.0120),worn)):soil, lots=gpNoise(p*1.9+13.);
  vec3 c=walkEarth(p,edge,px,out_);

  float lip=4.*soil*(1.-soil); c=mix(c,vec3(.250,.165,.120),.50*lip*fine*smoothstep(.20,.60,lots));
  float shade=max(.85*clamp(1.6*(soil-high),0.,1.)*fine,(1.-smoothstep(.0,.05+.11*lots,edge+.030*(gpNoise(p*9.+3.)-.5)))*mix(.30,.92,smoothstep(.30,-.35,sun)));

  float low_=smoothstep(.06,.14,uHourAt)*(1.-smoothstep(.27,.32,uHourAt))+smoothstep(.72,.80,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  if(low_>.01){ float reach_=low_*smoothstep(.10,-.45,sun)*(.12+.20*lots), finger_=.16*(gpNoise(p*vec2(9.3,8.1)+21.)-.5)+.07*(gpNoise(p*27.+5.)-.5);
    shade=max(shade,.80*low_*(1.-smoothstep(reach_*.55,reach_,edge+finger_))*earthSun); }
  shade=max(shade,.62*fine*(1.-smoothstep(.45,1.,soil))*smoothstep(.10,.55,gpNoise(p*2.3+17.))); c*=mix(vec3(1.),vec3(.600,.565,.735),shade*mix(.45,1.,earthSun));
  return mix(turf,earthLate(c,p,smoothstep(.05,.27,edge+.10*(gpNoise(p*1.3+91.)-.5))*.85),soil);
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
`,I=.05,pt=.4,St=.2;function so(t){let r=Math.min(...t.map(c=>c.x))-.5,e=Math.min(...t.map(c=>c.z))-.5,p=Math.ceil((Math.max(...t.map(c=>c.x))+.5-r)/I),n=Math.ceil((Math.max(...t.map(c=>c.z))+.5-e)/I),i=new Uint8Array(p*n*4),d=pt-.001;for(let c of t){let u=Math.min(St,c.reach??c.r*1.3),f=Math.max(0,Math.floor((c.x-d-r)/I)),s=Math.min(p-1,Math.floor((c.x+d-r)/I)),v=Math.max(0,Math.floor((c.z-d-e)/I)),x=Math.min(n-1,Math.floor((c.z+d-e)/I));for(let M=v;M<=x;M++)for(let o=f;o<=s;o++){let l=r+(o+.5)*I,m=e+(M+.5)*I,w=c.x-l,g=c.z-m;if(Math.abs(w)>d||Math.abs(g)>d)continue;let b=(M*p+o)*4,_=(y,S)=>y-S-(y<.036?.5:0),T=_(Math.hypot(w,g),u);if(i[b+2]){let y=(i[b]/255*2-1)*pt,S=(i[b+1]/255*2-1)*pt;if(_(Math.hypot(y,S),i[b+2]/255*St)<=T)continue}i[b]=Math.round((w/pt*.5+.5)*255),i[b+1]=Math.round((g/pt*.5+.5)*255),i[b+2]=Math.max(1,Math.min(255,Math.ceil(u/St*255))),i[b+3]=255}}let h=new ct(i,p,n,nt,_t);return h.magFilter=h.minFilter=Dt,h.generateMipmaps=!1,h.flipY=!1,h.needsUpdate=!0,h.name="walk-stones",{texture:h,box:new V(r,e,p*I,n*I)}}var{abs:st,min:G,max:Q,sqrt:ee}=Math,Se={x:2.229,z:1.014,w:1.4,d:.62},wt=Se;function W(t,a,r,e){let p=Q(st(t)-r,0),n=Q(st(a)-e,0);return ee(p*p+n*n)}function Ne(t,a){let{x:[r,e],z:[p,n]}=$t,i=W(t-(r+e)*.5,a-(p+n)*.5,(e-r)*.5,(n-p)*.5),d=W(t-wt.x,a-wt.z,wt.w*.5+.045,wt.d*.5+.048),h=W(t-1.466,a+8.19,.94,.54),c=.048+W(t-1.466,a+8.708,1.036,.298),u=G(st(t+1.921),st(t-5.838)),f=.074+W(u,a-.927,.524,.208);return G(i,d,h,c,f)}function Ee(t,a,r,e){if(!e||t<-9||t>-2||r<-11||r>-5)return 0;let p=e[0]*t+e[8]*r+e[12]-1.466,n=e[2]*t+e[10]*r+e[14]+8.38,i=G(1,W(p,n,1.04,.485)/.53);return G(0,.026-(a+e[13]))*(1-i*i*(3-2*i))}function io(t,a,r,e,p,n,i,d){if(a>=.6)return Ee(t,a,r,e);let h=p(t,r);if(h>=.25)return 0;let c=h-a,u=G(1,(.25-h)/.1),f=u*u*(3-2*u);if(n){let s=1-.54*f;for(let v=i;v<i+2;v++){let x=n.getX(v),M=n.getZ(v),o=n.getY(v);(x*d.x)**2+(M*d.z)**2>.11**2||n.setXYZ(v,x*s,o+G(0,-.016/d.y-o)*f,M*s)}}return(c-Q(.012,G(.023,c)))*f}function Ae(t,a,r,e){let p=1/0;if(r&&t>-16&&t<14&&a>-19&&a<14&&(p=Ne(r[0]*t+r[8]*a+r[12],r[2]*t+r[10]*a+r[14])),a>6&&a<22&&t>4&&t<17&&(p=G(p,.96*Q(0,jt(t,a)))),a<-10&&t<0&&t>-17){let n=t+7.86,i=a+19.78;p=G(p,W(.849*n+.529*i,.529*n-.849*i,.622,2.778))}if(t>18&&t<35&&a>-10&&a<6){let n=t-26.71,i=a+2.185,d=st(.788*n+.6157*i),h=st(.6157*n-.788*i);p=G(p,W(d-.882,h-.338,.112,.111),.249+W(d,h,.954,.37))}if(t>2&&t<21&&a>-15&&a<0&&(p=G(p,W(t-8.956,a+8.255,.109,.105),W(t-14.102,a+7.162,.109,.105))),e&&t>34){let n=t-e.x,i=a-e.z;p=G(p,W(n,i,.27,.75),W(n-e.rug.f,i-e.rug.r,e.rug.halfF+.03,e.rug.halfR+.03),W(n-e.creel.f,i-e.creel.r,.34,.34))}return p}function He(t,a){return .5+.31*Math.sin(2.32*t+2.83*a+.41*Math.sin(1.1*a-.3*t))+.19*Math.sin(4.17*t-5.16*a)}function ho(t,a,r,e,p){let n=t.attributes.position,i=t.attributes._height??t.attributes._height4,d=e?.tex?.image,h=e?.uniforms.uGroundBox.value,c=d?.data,u=d?.width,f=d?.height,s=a.x,v=a.z;return(x,M,o,l,m,w=0)=>{let g=Ae(x,o,r,p),b=1/0;if(c&&M<.6){let z=(x-h.x)*u/h.z-1,H=(o-h.y)*f/h.w-1,q=Math.floor(z),D=Math.floor(H),j=z-q,tt=H-D;if(q>=0&&q<u-1&&D>=0&&D<f-1){let K=4*(q+D*u)+3,Y=K+4*u,et=c[K]+(c[K+4]-c[K])*j,yt=c[Y]+(c[Y+4]-c[Y])*j,Z=8-(et+(yt-et)*tt)*(16/255);if(Z<2.3){if(Z<.044)return 0;let C=Wt(x,o),ot=He(x,o),bt=.075+.403*C-(.6-.36*C)*ot,mt=Z-bt;if(mt<.133)return 0;g=G(g,mt*(.85+.15*G(1,mt/.75))),b=.22+.205*ot+.54*Z}else g=G(g,Z)}}if(g<.035)return 0;if(g>5.84||(g-.39)*w>.68)return 32767;let _=0,T=0;for(let z=l;z<l+m;z++){let H=n.getX(z)*s,q=n.getZ(z)*v;_=Q(_,H*H+q*q),T=Q(T,i.getX(z))}let y=ee(_),S=.367*T,E=g-.022,F=y+S,k=E<F?E/F:(E-S)/Q(1e-4,y);return b<1/0&&(T>b&&(k=G(k,b/T)),T*G(1,k)<.115)||k<.081?0:G(32767,Math.floor(k*(32767/8)))}}export{Ge as a,xt as b,ht as c,he as d,Kt as e,it as f,xe as g,we as h,ye as i,O as j,Ie as k,Ce as l,to as m,eo as n,Te as o,Fe as p,ze as q,oo as r,ao as s,I as t,pt as u,St as v,so as w,Se as x,Ee as y,io as z,Ae as A,He as B,ho as C};
