import{b as Ht,c as Rt,d as Ot}from"./chunk-33YAZ4MX.js";import{b as Nt,f as qt}from"./chunk-627DJN4B.js";import{c as Lt}from"./chunk-Y4SVL2SA.js";import{a as At,b as Dt}from"./chunk-TZBA7WIT.js";import{A as Tt,E as ht,Xa as pt,ea as Et,fa as lt,ja as Q,s as St,x as ot}from"./chunk-XK5EEZDS.js";var yt={value:null},ut=1.25,kt=.307,Yt=`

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
}`;function Te(t,o=1024){yt.value=Dt(t,Yt,o,"sod").paint().texture}var Jt=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],Qt=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),mt=new Set(Jt.filter(t=>!Qt.has(t))),Gt=[...mt].map(t=>{let o="LOOK_"+t.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var L=.05,E=800,H=720,G=-12,U=-20,{smoothstep:B}=Et,Ut=.34;function at(t,o){return(o===2?.1:.16)*Math.sin(.38*t+o*2.1)+.05*Math.sin(t*1.05+.7)}function ee(t,o){return o===1?.34+.07*Math.sin(t*.5+1):o===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var R=1.75,rt=t=>(t-G)/L-.5,st=t=>(t-U)/L-.5;function oe(t,o,r,e,h){let{a:s,b:c,u:M,v:m,len:x,s0:g}=t,p=s+x*M,n=c+x*m,d=Math.max(0,Math.floor(rt(Math.min(s,p)-R))),f=Math.min(E-1,Math.ceil(rt(Math.max(s,p)+R))),l=Math.max(0,Math.floor(st(Math.min(c,n)-R))),a=Math.min(H-1,Math.ceil(st(Math.max(c,n)+R)));for(let i=l;i<=a;i++){let u=U+(i+.5)*L-c;for(let y=d,v=i*E+d;y<=f;y++,v++){let S=G+(y+.5)*L-s,F=Math.max(0,Math.min(x,S*M+u*m)),_=S-F*M,k=u-F*m,T=_*_+k*k;T>=o[v]||(o[v]===R*R&&h.push(v),o[v]=T,r[v]=u*M-S*m<0?-1:1,e[v]=g+F)}}}function Bt(t,o,r,e,h){let s=Math.max(r,Math.min(e,t[o]));t[o]=Math.round(t[o]+(s-t[o])*h)}function ae(t,o,r,e,h,s,c){let M=r-at(e,h),m=e*10,x=Math.min(c[0].length-1,Math.floor(m)),g=Math.min(c[0].length-1,x+1),p=c[M<0?0:1],n=p[x]+(p[g]-p[x])*(m-x)-Math.abs(M)+.038+.045*Math.sin(2.3*e+(M<0?1.7:4.1)+h)+.03*Math.sin(3.9*e+(M<0?0:2.6)),d=B(e,0,.5)*(1-B(e,s-2.4,s-.8))*(1-B(Math.abs(r),1.35,1.7));if(d<=0)return;let f=B(n,-.18,.33),l=B(n,.12,.5),a=255*.66*f,i=255*.84*Math.sqrt(f);Bt(t,2*o,a*(1-.22*l),a+255*.34*l,d),Bt(t,2*o+1,i*(1-.1*l),i+255*(.16*l+.24*B(n,-.6,-.1)*(1-f)),d)}function re(t,o,r,e){let h=Math.ceil(r*10)+1,s=[new Float32Array(h),new Float32Array(h)],c=24,M=1.2/c;for(let m=0,x=0;m<h;m++){let g=Math.min(r-1e-4,m*.1);for(;x<o.length-1&&g>=o[x].s0+o[x].len;)x++;let p=o[x],n=g-p.s0,d=at(g,e);for(let f=0;f<2;f++)for(let l=0;l<c;l++){let a=d+(f?1:-1)*(l+.5)*M,i=2*(Math.round(st(p.b+n*p.v+a*p.u))*E+Math.round(rt(p.a+n*p.u-a*p.v)));.69*t[i]+.31*t[i+1]>255*Ut&&(s[f][m]+=M)}}return s.map(m=>m.map((x,g)=>{let p=0,n=0;for(let d=-24;d<=24;d++){let f=Math.exp(-d*d/160);p+=f*m[Math.max(0,Math.min(h-1,g+d))],n+=f}return p/n}))}function se(t,o){let r=new Float32Array(E*H).fill(R*R),e=new Float32Array(E*H),h=new Float32Array(E*H);for(let s of[0,2]){let c=0,M=o[s],m=[],x=M.slice(1).map(([p,n],d)=>{let[f,l]=M[d],a=Math.hypot(p-f,n-l),i=c;return c+=a,{a:f,b:l,u:(p-f)/a,v:(n-l)/a,len:a,s0:i}}),g=re(t,x,c,s);for(let p of x)oe(p,r,e,h,m);for(let p of m){let n=Math.sqrt(r[p]);r[p]=R*R,(n<1.1||t[2*p+1])&&ae(t,p,e[p]*n,h[p],s,c,g)}}}function $t(t){let o=367,r=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,e=new Float32Array(E*H*2);function h(n,d,f,l,a){let i=(n-G)/L-.5,u=(d-U)/L-.5;for(let y=Math.max(0,Math.ceil(u-11));y<=Math.min(H-1,u+11);y++)for(let v=Math.max(0,Math.ceil(i-11));v<=Math.min(E-1,i+11);v++){let S=(v-i)*L,F=(y-u)*L,_=S*f+F*l,k=F*f-S*l,T=1-_*_*20-k*k*64,N=1-_*_*3.45-k*k*5.4,z=2*(y*E+v);T>0&&(e[z]+=a*T*T),N>0&&(e[z+1]+=a*N*N)}}for(let[n,d]of t.entries()){let f=0,l=d.slice(1).map(([u,y],v)=>{let[S,F]=d[v],_=u-S,k=y-F,T=Math.hypot(_,k);return f+=T,{x:S,z:F,u:_/T,v:k/T,start:f-T,end:f}}),a=[132,48,138][n],i=[4.3,3.1,1.35][n];for(let u=0;u<a;u++){let y=u%9===0,v=(r()+r()+r()-1.5)*.78+(y?(u%2?1:-1)*1.13:0),S=6.283*r(),F=.51+.21*r(),_=u%2?1:-1,k=0,T=f-r()**2*i;for(let N=r()*F;N<T;N+=F+.11*(r()-.5)){for(;N>l[k].end;)k++;let z=l[k],w=N-z.start,b=n===1?0:1-B(N,.15,2.2),A=ee(N,n)+.3*b,q=v+.19*Math.sin(S+N*1.12)+.13*(r()-.5),D=at(N,n)+A*q+_*(.068+.042*r()),C=z.x+w*z.u-D*z.v,X=z.z+w*z.v+D*z.u;h(C,X,z.u,z.v,(y?.72:1)*(1-B(N,T-.85,T))),_=-_}}}let s=new Uint8Array(e.length);for(let n=0;n<e.length;n+=2)e[n+1]&&(s[n]=Math.round(255*(1-Math.exp(-.154*e[n]))),s[n+1]=Math.round(255*(1-Math.exp(-.027*e[n+1]))));se(s,t);for(let n=Math.floor((11-U)/L);n<H;n++){let d=U+(n+.5)*L;for(let f=Math.floor((9-G)/L);f<(12-G)/L;f++){let l=G+(f+.5)*L,a=Ot(l,d);if(!a)continue;let i=2*(n*E+f);s[i]=Math.max(s[i],Math.round(255*.73*a)),s[i+1]=Math.max(s[i+1],Math.round(255*.84*Math.sqrt(a)))}}{let n=t[1],d=0,f=0;for(let l=1;l<n.length;l++)d+=Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1]);for(let l=1;l<n.length;l++){let[a,i]=n[l-1],u=Math.hypot(n[l][0]-a,n[l][1]-i),y=(n[l][0]-a)/u,v=(n[l][1]-i)/u,S=(_,k,T)=>Math.max(0,Math.floor((Math.min(_,_+T*u)-1-k)/L)),F=(_,k,T,N)=>Math.min(N-1,Math.ceil((Math.max(_,_+T*u)+1-k)/L));for(let _=S(i,U,v);_<=F(i,U,v,H);_++)for(let k=S(a,G,y);k<=F(a,G,y,E);k++){let T=G+(k+.5)*L-a,N=U+(_+.5)*L-i,z=Math.max(0,Math.min(u,T*y+N*v)),w=N*y-T*v,b=T*y+N*v-z,A=f+z,q=Math.hypot(w-at(A,1),b),D=(1-B(q,.04,.27+.05*Math.sin(A*.9+1)+.03*Math.sin(A*2.7)))*(1-B(A,d-3.4,d-1.4));if(D<=0)continue;let C=2*(_*E+k);s[C]=Math.max(s[C],Math.round(255*.66*D)),s[C+1]=Math.max(s[C+1],Math.round(255*.84*Math.sqrt(D)))}f+=u}}e=null;let c=ne(s,t),M=new pt(c,E,H,ht);M.minFilter=M.magFilter=ot,M.needsUpdate=!0;let m=new Q(G,U,L*E,L*H);function x(n,d,f=0){let l=(n-G)/L-.5,a=(d-U)/L-.5,i=Math.floor(l),u=Math.floor(a);if(i<0||u<0||i>=E-1||u>=H-1)return 0;let y=(u*E+i)*2+f,v=y+2*E;return((s[y]*(1-l+i)+s[y+2]*(l-i))*(1-a+u)+(s[v]*(1-l+i)+s[v+2]*(l-i))*(a-u))/255}function g(n,d){let f=Math.max(0,Math.min(E-1.001,(n-G)/L-.5)),l=Math.max(0,Math.min(H-1.001,(d-U)/L-.5)),a=Math.floor(f),i=Math.floor(l),u=4*(i*E+a)+2,y=u+4*E,v=f-a,S=l-i;return(((c[u]*(1-v)+c[u+4]*v)*(1-S)+(c[y]*(1-v)+c[y+4]*v)*S)/255-.5)*2*nt}function p(n){for(let d=1;d<H-2;d++)for(let f=1,l=4*(d*E+1)+2;f<E-2;f++,l+=4){let a=c[l]-127.5,i=c[l+4]-127.5,u=c[l+4*E]-127.5;if(a<0==i<0&&a<0==u<0)continue;let y=a<0!=i<0,v=y?a/(a-i):a/(a-u),S=G+(f+.5+(y?v:0))*L,F=U+(d+.5+(y?0:v))*L,_=g(S+.05,F)-g(S-.05,F),k=g(S,F+.05)-g(S,F-.05),T=Math.hypot(_,k);T>.02&&n(S,F,_/T,k/T)}}return{texture:M,frame:m,sample:x,edge:g,rims:p}}var nt=.36,dt=(t,o)=>{let r=Math.imul(t,374761393)+Math.imul(o,668265263)|0;return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296};function xt(t,o){let r=Math.floor(t),e=Math.floor(o),h=B(t-r,0,1),s=B(o-e,0,1),c=(M,m,x)=>M+(m-M)*x;return c(c(dt(r,e),dt(r+1,e),h),c(dt(r,e+1),dt(r+1,e+1),h),s)}function ne(t,o){let r=E*H,e=new Uint8Array(r),h=a=>.69*t[2*a]+.31*t[2*a+1]-255*Ut;for(let a=0;a<r;a++)e[a]=h(a)>0?1:0;let s=new Uint8Array(r);for(let a=0;a<r;a++){if(!t[2*a+1]||s[a])continue;let i=e[a],u=[a];s[a]=1;let y=!1;for(let v=0;v<u.length;v++)for(let S of[-1,1,-E,E]){let F=u[v]+S;if(!(F<0||F>=r)){if(!t[2*F+1]){y=!0;continue}!s[F]&&e[F]===i&&(s[F]=1,u.push(F))}}if(u.length<(i?160:60)&&(i||!y))for(let v of u)e[v]=2+(i?0:1)}let c=Math.fround(nt+.3),M=Math.fround((c/L)**2),m=new Float32Array(r).fill(M),x=Math.ceil(c/L),g=a=>e[a]===1||e[a]===3,p=[];for(let a=2;a<H-2;a++)for(let i=2,u=a*E+2;i<E-2;i++,u++)if(!(!t[2*u+1]&&!t[2*u+3]&&!t[2*(u+E)+1]))for(let y of[1,E]){if(g(u)===g(u+y))continue;let v=Math.abs(h(u)),S=Math.abs(h(u+y)),F=e[u]<2&&e[u+y]<2?v/Math.max(v+S,1e-6):.5,_=i+(y===1?F:0),k=a+(y===1?0:F);for(let T=Math.max(2,Math.ceil(k-x));T<=Math.min(H-3,k+x);T++){let N=(T-k)*(T-k),z=Math.sqrt(Math.max(0,x*x-N));for(let w=Math.max(2,Math.ceil(_-z)),b=T*E+w;w<=Math.min(E-3,_+z);w++,b++){let A=(w-_)*(w-_)+N;A<m[b]&&(m[b]===M&&p.push(b),m[b]=A)}}}for(let a=0;a<r;a++){let i=m[a]===M?c:Math.sqrt(m[a])*L;m[a]=g(a)?i:-i}let{ways:n,bench:d}=ce(o),f=m.slice();for(let a=0;a<2;a++)for(let[i,u,y]of[[m,f,1],[f,m,E]])for(let v of p)u[v]=.375*i[v]+.25*(i[v-y]+i[v+y])+.0625*(i[v-2*y]+i[v+2*y]);for(let a of p)d[a]>-9&&(m[a]=.18*m[a]+.82*d[a]);for(let a of p){let i=G+(a%E+.5)*L,u=U+(Math.floor(a/E)+.5)*L;Math.abs(m[a])<c-.02&&(m[a]+=(d[a]>-9?.55:1)*(.115*(xt(i*1.55+3,u*1.55)-.5)+.085*(xt(i*3.7,u*3.7+9)-.5)+.045*(xt(i*7.3+5,u*7.3)-.5))-(d[a]>-9?.25:1)*(.045+.15*B(xt(i*.83+17,u*.83+5),.44,.7)))}let l=new Uint8Array(4*r);for(let a=0;a<r;a++)l[4*a]=t[2*a],l[4*a+1]=t[2*a+1],l[4*a+2]=Math.round(255*Math.max(0,Math.min(1,.5+m[a]/(2*nt)))),l[4*a+3]=n[a];return l}function ce(t){let o=new Float32Array(E*H).fill(R*R),r=new Uint8Array(E*H),e=new Float32Array(E*H).fill(-10),h=new Float32Array(2*E*H);for(let[s,c]of t.entries()){let M=0,m=c.reduce((x,[g,p],n)=>n?x+Math.hypot(g-c[n-1][0],p-c[n-1][1]):0,0);for(let x=1;x<c.length;x++){let[g,p]=c[x-1],n=Math.hypot(c[x][0]-g,c[x][1]-p),d=(c[x][0]-g)/n,f=(c[x][1]-p)/n,l=g+n*d,a=p+n*f,i=[d*d-f*f,2*d*f],u=Math.max(0,Math.floor(rt(Math.min(g,l)-R))),y=Math.min(E-1,Math.ceil(rt(Math.max(g,l)+R))),v=Math.max(0,Math.floor(st(Math.min(p,a)-R))),S=Math.min(H-1,Math.ceil(st(Math.max(p,a)+R)));for(let F=v;F<=S;F++)for(let _=u,k=F*E+u;_<=y;_++,k++){let T=G+(_+.5)*L-g,N=U+(F+.5)*L-p,z=Math.max(0,Math.min(n,T*d+N*f)),w=(T-z*d)**2+(N-z*f)**2;if(w<R*R){let b=((1-w/(R*R))/(w+.03))**2*(s===1?B(M+z,.3,2.8):1);h[2*k]+=b*i[0],h[2*k+1]+=b*i[1]}if(w<o[k]){o[k]=w;let b=M+z;e[k]=s===1&&b>.9?.235+.035*Math.sin(b*.9+1)+.02*Math.sin(b*2.7)-.3*B(b,m-3.2,m-1.2)-Math.hypot(N*d-T*f-at(b,1),T*d+N*f-z):-10}}M+=n}}for(let s=0;s<r.length;s++)(h[2*s]||h[2*s+1])&&(r[s]=Math.round((.5*Math.atan2(h[2*s+1],h[2*s])/Math.PI+1)%1*255));return{ways:r,bench:e}}var vt=(t,o,r)=>{let e=Math.imul(t,374761393)+Math.imul(o,668265263)+Math.imul(r,1274126177)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},tt=(t,o,r)=>{let e=Math.floor(t),h=Math.floor(o),s=t-e,c=o-h,M=s*s*(3-2*s),m=c*c*(3-2*c),x=(g,p,n)=>g+(p-g)*n;return x(x(vt(e,h,r),vt(e+1,h,r),M),x(vt(e,h+1,r),vt(e+1,h+1,r),M),m)};function ie(t,o){let r=.7*tt(.16*t+.077*o,.16*o-.077*t,1)+.22*tt(.61*t-.34*o,.61*o+.34*t,2)+.08*tt(.9*t+1.25*o,.9*o-1.25*t,3);return[Math.min(1,Math.max(0,(r-.5)*1.8+.5)),tt(.31*t-.2*o,.31*o+.2*t,4)]}function fe(t,o){let r=.866*t+.5*o,e=.866*o-.5*t,h=e+1.5*Math.sin(.13*r+.6)+.5*Math.sin(.41*r+.25*e),s=Math.round(h/8.4),c=Math.abs(h-8.4*s);return .5+.5*Math.max(-1.5,Math.min(1.5,c-1.7-.62*Math.sin(.17*r+2.1*s+.9)))}function he(t,o){let r=Math.min(1,Math.max(0,(fe(t,o)-.4)/.2));return r*r*(3-2*r)}var j=2.25;function qe(t,o){return .215*(.7+.5*ie(t,o)[0])*(.85+.15*he(t,o))}var Ct=(t,o)=>.62*(tt(.23*t+.11*o,.23*o-.11*t,1)-.5)+.38*(tt(.61*t-.34*o,.61*o+.34*t,2)-.5);var Ce=mt.has("ground"),Kt=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],It=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Pt=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function le(t,{N:o,x0:r,z0:e,cw:h,ch:s}){let M=7.839999999999999;for(let m of[Kt,Pt,It])for(let x=1;x<m.length;x++){let[g,p]=m[x-1],[n,d]=m[x],f=n-g,l=d-p,a=f*f+l*l,i=Math.max(0,Math.floor((Math.min(g,n)-2.8-r)/h)),u=Math.min(o-1,Math.ceil((Math.max(g,n)+2.8-r)/h)),y=Math.max(0,Math.floor((Math.min(p,d)-2.8-e)/s)),v=Math.min(o-1,Math.ceil((Math.max(p,d)+2.8-e)/s));for(let S=y;S<=v;S++){let F=e+S*s-p;for(let _=i;_<=u;_++){let k=r+_*h-g,T=Math.max(0,Math.min(1,(k*f+F*l)/a)),N=k-T*f,z=F-T*l,w=N*N+z*z;if(w>=M)continue;let b=(S*o+_)*4;t[b]=Math.max(t[b],Math.round(255*(1-I(1.6,2.8,Math.sqrt(w)))))}}}}var I=(t,o,r)=>{let e=Math.min(Math.max((r-t)/(o-t),0),1);return e*e*(3-2*e)};function pe(t,o){let r=Math.sin(t*127.1+o*311.7)*43758.5453;return r-Math.floor(r)}function bt(t,o,r,e=0,h=0){let{N:s,x0:c,z0:M,cw:m,ch:x}=t;function g(f,l,a,i){let u=new Int32Array(s),y=new Float64Array(s),v=Math.floor(f*a+i);for(let S=0;S<s;S++){let F=(f+S*l)*a+i,_=Math.floor(F),k=F-_;u[S]=_-v,y[S]=k*k*(3-2*k)}return{first:v,index:u,weight:y,n:u[s-1]+2}}let p=g(c,m,o,e),n=g(M,x,r,h),d=new Float64Array(p.n*n.n);for(let f=0;f<n.n;f++)for(let l=0;l<p.n;l++)d[l+f*p.n]=pe(p.first+l,n.first+f);return(f,l)=>{let a=p.index[f]+n.index[l]*p.n,i=p.weight[f],u=n.weight[l],y=d[a]*(1-i)+d[a+1]*i,v=d[a+p.n]*(1-i)+d[a+p.n+1]*i;return y*(1-u)+v*u}}var ct={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function jt(t,o){let r=t-ct.x,e=o-ct.z,[h,s]=ct.turn,c=-(r*.866+e*.5)/Math.max(Math.hypot(r,e),.01);if(c<=0)return 0;let M=Math.hypot(Math.max(Math.abs(r*h-e*s)-ct.half[0],0),Math.max(Math.abs(r*s+e*h)-ct.half[1],0));return I(0,.5,c)*(1-I(6,14,M))}function ue({N:t,cw:o,ch:r,h:e},h,s,c){let M=(o+r)*.25,m=Math.max(o,r);for(let x=0,g=0;x<t;x++)for(let p=0;p<t;p++,g++){let n=c[g]-s[g],d=Math.abs(n),f=n-Math.sign(n)*Math.min(M,d*.5);if(d<2*m&&p>0&&p<t-1&&x>0&&x<t-1){let l=(e[g+1]-e[g-1])/(2*o),a=(e[g+t]-e[g-t])/(2*r),i=Math.sqrt(l*l+a*a);if(i>.001){let u=Math.max(-d,Math.min(d,(h-e[g])/i));f+=(u-f)*(1-I(m,2*m,d))}}c[g]=Math.max(-8,Math.min(8,f))}return c}function je(t,o=.02,r={}){let{N:e,x0:h,z0:s,cw:c,ch:M,h:m}=t,x=Math.hypot(c,M),g=z=>{let w=new Float32Array(e*e);for(let b=0;b<e*e;b++)w[b]=z(b)?1e9:0;for(let b=0;b<e;b++)for(let A=0;A<e;A++){let q=b*e+A;if(!w[q])continue;let D=w[q];A>0&&(D=Math.min(D,w[q-1]+c)),b>0&&(D=Math.min(D,w[q-e]+M),A>0&&(D=Math.min(D,w[q-e-1]+x)),A<e-1&&(D=Math.min(D,w[q-e+1]+x))),w[q]=D}for(let b=e-1;b>=0;b--)for(let A=e-1;A>=0;A--){let q=b*e+A;if(!w[q])continue;let D=w[q];A<e-1&&(D=Math.min(D,w[q+1]+c)),b<e-1&&(D=Math.min(D,w[q+e]+M),A<e-1&&(D=Math.min(D,w[q+e+1]+x)),A>0&&(D=Math.min(D,w[q+e-1]+x))),w[q]=D}return w},p=g(z=>m[z]>o),n=g(z=>!(m[z]>o)),d=ue(t,o,p,n),f=new Uint8Array(e*e*4);le(f,t);let l=bt(t,.075,.15,1.3,2.1),a=bt(t,.17,.3,5,9),i=mt.has("band")?bt(t,.3,.3):null,u=Math.max(1,Math.round(1.12/c)),y=Math.max(1,Math.round(.65/M)),v=e+u,S=new Float32Array(v*(e+y)).fill(9),F=(z,w)=>{let b=w*v+z;return S[b]<9?S[b]:S[b]=Ct(h+z*c,s+w*M)},_=(z,w)=>Math.max(-.17,Math.min(.12,.95*(F(z,w)-F(z+u,w+y))+.18*F(z,w)));for(let z=0;z<e;z++)for(let w=0;w<e;w++){let b=z*e+w,A=h+w*c,q=s+z*M,D=Math.max(w-1,0),C=Math.min(w+1,e-1),X=Math.max(z-1,0),P=Math.min(z+1,e-1),W=(m[z*e+C]-m[z*e+D])/((C-D)*c),Y=(m[P*e+w]-m[X*e+w])/((P-X)*M),gt=Math.sqrt(W*W+1+Y*Y),V=(-W*.84+.242-Y*.485)/gt,K=Math.min(Math.max(1+.85*(V/.242-1),.75),1.3);K=1+(K-1)*(1-jt(A,q));let J=.62*(l(w,z)-.5)+.38*(a(w,z)-.5);if(J=Math.tanh(4*J)*.5,K*=1+.3*J,p[b]&&(K*=(1.08-.23*I(2.5,9,p[b]))*(1+_(w,z)*(1-jt(A,q)))),i){let ft=Math.hypot(15.3,5.4),_t=((A-11.5)*15.3+(q- -7.7)*5.4)/(ft*ft),Vt=-5.4/ft,Zt=15.3/ft,Ft=(A-11.5)*Vt+(q- -7.7)*Zt+2.5*(i(w,z)-.5),Xt=I(-1,1.5,Ft)*(1-I(4,14,Ft))*I(-.1,.1,_t)*(1-I(.92,1.12,_t));K*=1-.52*Xt}let wt=Math.min(1,Math.max(0,.5+(K-1)/.84));f[b*4+1]=Math.round(Math.min(p[b]/6,1)*255),f[b*4+2]=Math.round(wt*255),f[b*4+3]=Math.round((.5+d[b]/16)*255)}let k=new pt(f,e,e,ht,Tt);k.magFilter=ot,k.minFilter=ot,k.generateMipmaps=!1,k.wrapS=k.wrapT=St,k.flipY=!1,k.needsUpdate=!0;let T=new Q(h-.5*c,s-.5*M,e*c,e*M),N=$t([me,de,xe]);return{tex:k,wear:N,uniforms:{uTurf:{value:null},uLateSun:Lt,uSodTile:yt,uBedTile:At.bed,uTread:{value:N.texture},uTreadFrame:{value:N.frame},uTreeFoot:{value:new lt(r.trunk?.[0]??-1e3,r.trunk?.[2]??-1e3)},uStoneFrame:{value:new Q},uStoneHalf:{value:new lt},uHomeFrame:{value:new Q},uHomeHalf:{value:new lt},uGround:{value:k},uGroundBox:{value:T}}}}function zt(t){let o=[];for(let r=0;r+1<t.length;r++){let e=t[Math.max(r-1,0)],h=t[r],s=t[r+1],c=t[Math.min(r+2,t.length-1)],M=Math.max(1,Math.ceil(Math.hypot(s[0]-h[0],s[1]-h[1])/.8));for(let m=0;m<M;m++){let x=m/M,g=x*x,p=g*x;o.push([0,1].map(n=>.5*(2*h[n]+(-e[n]+s[n])*x+(2*e[n]-5*h[n]+4*s[n]-c[n])*g+(-e[n]+3*h[n]-3*s[n]+c[n])*p)))}}return o.push(t[t.length-1]),o}var me=zt(Kt),de=zt(Pt),xe=zt(It),Ke=Gt,Ie=Nt+`
#define WALK_REACH ${(2*nt).toFixed(3)}
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox; uniform float uLateSun;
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
  return 1.-(1.-smoothstep(.5-soft,.5+soft,v))*(1.-.62*uLateSun);
}
float turfMass(vec2 p,float soft){ return turfMassFrom(texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).a,p,soft); }


uniform sampler2D uSodTile;
vec2 sod(vec2 p,float w){


  float leaf_=1.-smoothstep(.009,.032,w), dabs_=smoothstep(.007,.016,w)*(1.-smoothstep(.03,.13,w)), lod=log2(max(w,1e-5)*${(.52*1024/ut).toFixed(1)}); vec2 got=vec2(0.);
  if(leaf_>.01){
    vec3 a=textureLod(uSodTile,vec2(${Math.sin(j).toFixed(4)}*p.x-(${Math.cos(j).toFixed(4)})*p.y,${Math.cos(j).toFixed(4)}*p.x+${Math.sin(j).toFixed(4)}*p.y)/${ut.toFixed(2)},lod).rgb;
    got=leaf_*(a.rb-vec2(${kt.toFixed(3)},.5));
  }
  if(dabs_>.01){ float bend=gpNoise(p*.31+4.), some=smoothstep(.26,.60,gpNoise(p*.62+vec2(23.,7.))); vec2 b=p+1.9*(bend-.5)*vec2(${Math.sin(j+.3).toFixed(4)},${(-Math.cos(j+.3)).toFixed(4)});
    got.x+=.50*dabs_*some*(textureLod(uSodTile,vec2(${Math.sin(j+.3).toFixed(4)}*b.x-(${Math.cos(j+.3).toFixed(4)})*b.y,${Math.cos(j+.3).toFixed(4)}*b.x+${Math.sin(j+.3).toFixed(4)}*b.y)/${(ut*8.6).toFixed(2)}+.11,lod-3.1).r-${kt.toFixed(3)}); }
  return got;
}

vec3 turfSecond(vec2 p,float m){ return mix(vec3(1.),vec3(.66,.82,.96),m*smoothstep(.47,.61,gpNoise(p*.155+vec2(2.6,5.1))+.10*(gpNoise(p*.9+3.)-.5))); }
vec3 turfMasses(vec3 c,vec2 p,float worn,float w,vec4 lawn){
  float k=(1.-smoothstep(.55,.90,worn))*(1.-smoothstep(.55,1.9,w))*(1.-smoothstep(58.,86.,distance(cameraPosition.xz,p))); if(k<.01)return c;
  float m=turfMassFrom(lawn.a,p,.045+.16*min(w,1.)); vec2 leaf=sod(p,w);

  vec3 brush=1.+leaf.x*mix(vec3(1.55,1.30,.92),vec3(1.75,1.35,.70),m)+leaf.y*vec3(.10,.02,-.10);
  return c*mix(vec3(1.),mix(vec3(.33,.53,.50),vec3(1.33,1.39,.88),m)*turfSecond(p,m)*max(brush,.12),k);
}
#ifndef TURF_THIN
#define TURF_THIN 0.
#endif
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  vec4 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw);
  c=turfMasses(c,p,worn,pixel,lawn);
  float under=smoothstep(-.45,.25,lawn.g)*smoothstep(.045,.20,lawn.r)*(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)))*(1.-.72*smoothstep(.06,.34,worn));
  return c*mix(vec3(1.),vec3(.35,.49,.56)-TURF_THIN*vec3(.08,.12,.11),under);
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
  vec3 c=mix(warm,pale,smoothstep(.10,.30,inward)*(.30+.70*smoothstep(.34,.58,gpNoise(p*.74+19.)+.10*hair))); c=mix(deep,c,smoothstep(-.012,.030,in_-.105*mix(1.25,.22,smoothstep(-.5,.4,sun))*mix(.50,1.,smoothstep(.22,.66,gpNoise(p*1.9+5.)))-.012-.02*hair));

  float here=smoothstep(.40,.52,gpNoise(p*1.55+61.)+.10*hair), aside=1.-smoothstep(.05,.17,in_), few=max(here*mix(.80,1.,aside),mix(.34,.55,aside));
  if(by_>.01){ float mid_=by_*smoothstep(.04,.11,in_); vec2 l=walkSweep(p+.07,1.30,71.,hair,px), n=walkSweep(p+vec2(.71,.58),1.17,23.,hair,px); c*=mix(vec3(1.),l.y>.30?vec3(1.18,1.18,1.145):vec3(.86,.83,.83),l.x*mid_); c*=mix(vec3(1.),n.y>.40?vec3(1.17,1.17,1.135):vec3(.87,.84,.84),n.x*mid_); }
  if(by_*few>.01){ vec3 b=walkPull(p+.13,.135,19.,hair,px,.6); few*=.62;
     c*=mix(vec3(1.),b.z>.48?vec3(1.15,1.13,1.08):vec3(.830,.790,.815),b.x*by_*few); }

  c*=mix(vec3(1.),vec3(1.07,1.05,.99),earthSun*smoothstep(.44,.64,gpNoise(p*.62+vec2(3.,11.))+.12*hair));

  if(px<.0085){ float big=1.-smoothstep(.0045,.0085,px); vec4 g=walkGrit(p,.066,.16*few*aside,5.,px); g.a*=big; c=mix(c,g.rgb,g.a); }
  if(px<.0042){ float small=1.-smoothstep(.0022,.0042,px); vec4 g=walkGrit(p+.017,.024,.002+.10*few*aside,31.,px); g.a*=small; c=mix(c,g.rgb,g.a*.92);
    c*=1.+small*(.10*(brush.a-.12)+.13*(gpNoise(p*vec2(170.,190.))-.5)); }
  return c*walkShade(p);
}

float walkSod(vec2 p,vec2 out_,float size,float seed,float px){
  vec2 c=floor(p/size+.5); vec3 h=pathLots(c+seed); vec2 d=p-(c+(h.xy-.5)*.30)*size; float a=(h.z-.5)*1.5, co=cos(a), si=sin(a); vec2 u=vec2(co*out_.x-si*out_.y,si*out_.x+co*out_.y);
  float along=clamp(dot(d,u)/size/.84+.5,0.,1.), side=dot(d,vec2(-u.y,u.x))/size-(h.x-.5)*.34*along*along, k=.7*px/size+.02; return smoothstep(-k,k,.088*(1.-along*along)*(.7+.6*h.y)-abs(side))*step(.02,along)*mix(-.12,1.,along)*(.5+h.y);
}

vec3 walkNear(vec3 turf,vec2 p,float edge,float px,out float soil){
  soil=0.; if(edge<-.30)return turf;
  float fine=1.-smoothstep(.006,.020,px); vec2 e=vec2(.07,0.);
  vec2 g=vec2(walkEdge(p+e.xy)-walkEdge(p-e.xy),walkEdge(p+e.yx)-walkEdge(p-e.yx))/.14; float steep=length(g), full=smoothstep(.15,.6,steep); vec2 out_=g/max(steep,.05);
  float sod=(1.-smoothstep(.004,.016,px))*smoothstep(-.30,-.10,edge)*full; if(sod>.01)turf*=1.+sod*(.30*walkSod(p,out_,.078,3.,px)+.26*walkSod(p,out_,.066,47.,px)+.24*walkSod(p,out_,.051,83.,px))*vec3(1.,.86,.50);

  float lots=gpNoise(p*1.9+13.)*.72+gpNoise(p*6.3+3.)*.28; edge+=.030*(gpNoise(p*11.)-.5)+fine*.012*(gpNoise(p*34.+5.)-.5)+fine*.005*(gpNoise(p*95.)-.5);

  float high=.034*smoothstep(.40,.60,lots)*full*(1.-smoothstep(.016,.05,px))*smoothstep(.12,.24,earthHigh), k=.62*px+.0006;
  vec2 tilt=earthEye.xz/max(earthEye.y,.28*length(earthEye.xz)+.01); float a=high*clamp(dot(out_,tilt),-2.,2.), top=edge+a;
  float lawn=1.-smoothstep(-k,k,top); if(lawn>.999)return turf*(1.+fine*(1.-smoothstep(.0,.014,-top))*vec3(.16,.12,.02)*smoothstep(.42,.60,lots));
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
    c=mix(cut,c,smoothstep(-k,k,edge)); }
  soil=1.-lawn; vec3 lip=turf*(1.+fine*vec3(.16,.12,.02)*smoothstep(.42,.60,lots)); return mix(c,lip,lawn);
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
  return mix(close,mix(turf,e,soil),far);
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
`;var{abs:et,min:O,max:Z,sqrt:Wt}=Math,ve={x:2.229,z:1.014,w:1.4,d:.62},Mt=ve;function $(t,o,r,e){let h=Z(et(t)-r,0),s=Z(et(o)-e,0);return Wt(h*h+s*s)}function Me(t,o){let{x:[r,e],z:[h,s]}=qt,c=$(t-(r+e)*.5,o-(h+s)*.5,(e-r)*.5,(s-h)*.5),M=$(t-Mt.x,o-Mt.z,Mt.w*.5+.045,Mt.d*.5+.048),m=$(t-1.466,o+8.19,.94,.54),x=.048+$(t-1.466,o+8.708,1.036,.298),g=O(et(t+1.921),et(t-5.838)),p=.074+$(g,o-.927,.524,.208);return O(c,M,m,x,p)}function ge(t,o,r,e){if(!e||t<-9||t>-2||r<-11||r>-5)return 0;let h=e[0]*t+e[8]*r+e[12]-1.466,s=e[2]*t+e[10]*r+e[14]+8.38,c=O(1,$(h,s,1.04,.485)/.53);return O(0,.026-(o+e[13]))*(1-c*c*(3-2*c))}function Ze(t,o,r,e,h,s,c,M){if(o>=.6)return ge(t,o,r,e);let m=h(t,r);if(m>=.25)return 0;let x=m-o,g=O(1,(.25-m)/.1),p=g*g*(3-2*g);if(s){let n=1-.54*p;for(let d=c;d<c+2;d++){let f=s.getX(d),l=s.getZ(d),a=s.getY(d);(f*M.x)**2+(l*M.z)**2>.11**2||s.setXYZ(d,f*n,a+O(0,-.016/M.y-a)*p,l*n)}}return(x-Z(.012,O(.023,x)))*p}function we(t,o,r,e){let h=1/0;if(r&&t>-16&&t<14&&o>-19&&o<14&&(h=Me(r[0]*t+r[8]*o+r[12],r[2]*t+r[10]*o+r[14])),o>6&&o<22&&t>4&&t<17&&(h=O(h,.96*Z(0,Rt(t,o)))),o<-10&&t<0&&t>-17){let s=t+7.86,c=o+19.78;h=O(h,$(.849*s+.529*c,.529*s-.849*c,.622,2.778))}if(t>18&&t<35&&o>-10&&o<6){let s=t-26.71,c=o+2.185,M=et(.788*s+.6157*c),m=et(.6157*s-.788*c);h=O(h,$(M-.882,m-.338,.112,.111),.249+$(M,m,.954,.37))}if(t>2&&t<21&&o>-15&&o<0&&(h=O(h,$(t-8.956,o+8.255,.109,.105),$(t-14.102,o+7.162,.109,.105))),e&&t>34){let s=t-e.x,c=o-e.z;h=O(h,$(s,c,.27,.75),$(s-e.rug.f,c-e.rug.r,e.rug.halfF+.03,e.rug.halfR+.03),$(s-e.creel.f,c-e.creel.r,.34,.34))}return h}function ye(t,o){return .5+.31*Math.sin(2.32*t+2.83*o+.41*Math.sin(1.1*o-.3*t))+.19*Math.sin(4.17*t-5.16*o)}function Xe(t,o,r,e,h){let s=t.attributes.position,c=t.attributes._height??t.attributes._height4,M=e?.tex?.image,m=e?.uniforms.uGroundBox.value,x=M?.data,g=M?.width,p=M?.height,n=o.x,d=o.z;return(f,l,a,i,u,y=0)=>{let v=we(f,a,r,h),S=1/0;if(x&&l<.6){let b=(f-m.x)*g/m.z-1,A=(a-m.y)*p/m.w-1,q=Math.floor(b),D=Math.floor(A),C=b-q,X=A-D;if(q>=0&&q<g-1&&D>=0&&D<p-1){let P=4*(q+D*g)+3,W=P+4*g,Y=x[P]+(x[P+4]-x[P])*C,gt=x[W]+(x[W+4]-x[W])*C,V=8-(Y+(gt-Y)*X)*(16/255);if(V<2.3){if(V<.044)return 0;let K=Ht(f,a),J=ye(f,a),wt=.075+.403*K-(.6-.36*K)*J,it=V-wt;if(it<.133)return 0;v=O(v,it*(.85+.15*O(1,it/.75))),S=.22+.205*J+.54*V}else v=O(v,V)}}if(v<.035)return 0;if(v>5.84||(v-.39)*y>.68)return 32767;let F=0,_=0;for(let b=i;b<i+u;b++){let A=s.getX(b)*n,q=s.getZ(b)*d;F=Z(F,A*A+q*q),_=Z(_,c.getX(b))}let k=Wt(F),T=.367*_,N=v-.022,z=k+T,w=N<z?N/z:(N-T)/Z(1e-4,k);return S<1/0&&(_>S&&(w=O(w,S/_)),_*O(1,w)<.115)||w<.081?0:O(32767,Math.floor(w*(32767/8)))}}export{Te as a,mt as b,at as c,ee as d,$t as e,xt as f,ie as g,fe as h,he as i,j,qe as k,Ce as l,je as m,me as n,de as o,xe as p,Ke as q,Ie as r,ve as s,ge as t,Ze as u,we as v,ye as w,Xe as x};
