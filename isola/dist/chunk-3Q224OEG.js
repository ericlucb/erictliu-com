import{b as Ot,c as Rt,d as Gt}from"./chunk-33YAZ4MX.js";import{b as qt,f as Lt}from"./chunk-NUSC2J6X.js";import{c as Ht}from"./chunk-B2LZOGYZ.js";import{a as At,b as Dt}from"./chunk-B3OIH7K6.js";import{C as ot,F as Tt,J as lt,fb as mt,ja as Nt,ka as pt,pa as Q,x as Ft}from"./chunk-ZGNZQBAB.js";var yt={value:null},ut=1.25,kt=.307,Jt=`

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
}`;function qe(t,o=1024){yt.value=Dt(t,Jt,o,"sod").paint().texture}var Qt=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],te=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),dt=new Set(Qt.filter(t=>!te.has(t))),Bt=[...dt].map(t=>{let o="LOOK_"+t.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var L=.05,T=800,H=720,B=-12,U=-20,{smoothstep:G}=Nt,$t=.34;function rt(t,o){return(o===2?.1:.16)*Math.sin(.38*t+o*2.1)+.05*Math.sin(t*1.05+.7)}function oe(t,o){return o===1?.34+.07*Math.sin(t*.5+1):o===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var O=1.75,st=t=>(t-B)/L-.5,nt=t=>(t-U)/L-.5;function ae(t,o,r,e,h){let{a:s,b:c,u:v,v:m,len:x,s0:M}=t,p=s+x*v,n=c+x*m,u=Math.max(0,Math.floor(st(Math.min(s,p)-O))),i=Math.min(T-1,Math.ceil(st(Math.max(s,p)+O))),l=Math.max(0,Math.floor(nt(Math.min(c,n)-O))),a=Math.min(H-1,Math.ceil(nt(Math.max(c,n)+O)));for(let f=l;f<=a;f++){let d=U+(f+.5)*L-c;for(let y=u,g=f*T+u;y<=i;y++,g++){let E=B+(y+.5)*L-s,S=Math.max(0,Math.min(x,E*v+d*m)),z=E-S*v,k=d-S*m,F=z*z+k*k;F>=o[g]||(o[g]===O*O&&h.push(g),o[g]=F,r[g]=d*v-E*m<0?-1:1,e[g]=M+S)}}}function Ut(t,o,r,e,h){let s=Math.max(r,Math.min(e,t[o]));t[o]=Math.round(t[o]+(s-t[o])*h)}function re(t,o,r,e,h,s,c){let v=r-rt(e,h),m=e*10,x=Math.min(c[0].length-1,Math.floor(m)),M=Math.min(c[0].length-1,x+1),p=c[v<0?0:1],n=p[x]+(p[M]-p[x])*(m-x)-Math.abs(v)+.038+.045*Math.sin(2.3*e+(v<0?1.7:4.1)+h)+.03*Math.sin(3.9*e+(v<0?0:2.6)),u=G(e,0,.5)*(1-G(e,s-2.4,s-.8))*(1-G(Math.abs(r),1.35,1.7));if(u<=0)return;let i=G(n,-.18,.33),l=G(n,.12,.5),a=255*.66*i,f=255*.84*Math.sqrt(i);Ut(t,2*o,a*(1-.22*l),a+255*.34*l,u),Ut(t,2*o+1,f*(1-.1*l),f+255*(.16*l+.24*G(n,-.6,-.1)*(1-i)),u)}function se(t,o,r,e){let h=Math.ceil(r*10)+1,s=[new Float32Array(h),new Float32Array(h)],c=24,v=1.2/c;for(let m=0,x=0;m<h;m++){let M=Math.min(r-1e-4,m*.1);for(;x<o.length-1&&M>=o[x].s0+o[x].len;)x++;let p=o[x],n=M-p.s0,u=rt(M,e);for(let i=0;i<2;i++)for(let l=0;l<c;l++){let a=u+(i?1:-1)*(l+.5)*v,f=2*(Math.round(nt(p.b+n*p.v+a*p.u))*T+Math.round(st(p.a+n*p.u-a*p.v)));.69*t[f]+.31*t[f+1]>255*$t&&(s[i][m]+=v)}}return s.map(m=>m.map((x,M)=>{let p=0,n=0;for(let u=-24;u<=24;u++){let i=Math.exp(-u*u/160);p+=i*m[Math.max(0,Math.min(h-1,M+u))],n+=i}return p/n}))}function ne(t,o){let r=new Float32Array(T*H).fill(O*O),e=new Float32Array(T*H),h=new Float32Array(T*H);for(let s of[0,2]){let c=0,v=o[s],m=[],x=v.slice(1).map(([p,n],u)=>{let[i,l]=v[u],a=Math.hypot(p-i,n-l),f=c;return c+=a,{a:i,b:l,u:(p-i)/a,v:(n-l)/a,len:a,s0:f}}),M=se(t,x,c,s);for(let p of x)ae(p,r,e,h,m);for(let p of m){let n=Math.sqrt(r[p]);r[p]=O*O,(n<1.1||t[2*p+1])&&re(t,p,e[p]*n,h[p],s,c,M)}}}function Ct(t){let o=367,r=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,e=new Float32Array(T*H*2);function h(n,u,i,l,a){let f=(n-B)/L-.5,d=(u-U)/L-.5;for(let y=Math.max(0,Math.ceil(d-11));y<=Math.min(H-1,d+11);y++)for(let g=Math.max(0,Math.ceil(f-11));g<=Math.min(T-1,f+11);g++){let E=(g-f)*L,S=(y-d)*L,z=E*i+S*l,k=S*i-E*l,F=1-z*z*20-k*k*64,N=1-z*z*3.45-k*k*5.4,_=2*(y*T+g);F>0&&(e[_]+=a*F*F),N>0&&(e[_+1]+=a*N*N)}}for(let[n,u]of t.entries()){let i=0,l=u.slice(1).map(([d,y],g)=>{let[E,S]=u[g],z=d-E,k=y-S,F=Math.hypot(z,k);return i+=F,{x:E,z:S,u:z/F,v:k/F,start:i-F,end:i}}),a=[132,48,138][n],f=[4.3,3.1,1.35][n];for(let d=0;d<a;d++){let y=d%9===0,g=(r()+r()+r()-1.5)*.78+(y?(d%2?1:-1)*1.13:0),E=6.283*r(),S=.51+.21*r(),z=d%2?1:-1,k=0,F=i-r()**2*f;for(let N=r()*S;N<F;N+=S+.11*(r()-.5)){for(;N>l[k].end;)k++;let _=l[k],w=N-_.start,b=n===1?0:1-G(N,.15,2.2),q=oe(N,n)+.3*b,D=g+.19*Math.sin(E+N*1.12)+.13*(r()-.5),A=rt(N,n)+q*D+z*(.068+.042*r()),C=_.x+w*_.u-A*_.v,X=_.z+w*_.v+A*_.u;h(C,X,_.u,_.v,(y?.72:1)*(1-G(N,F-.85,F))),z=-z}}}let s=new Uint8Array(e.length);for(let n=0;n<e.length;n+=2)e[n+1]&&(s[n]=Math.round(255*(1-Math.exp(-.154*e[n]))),s[n+1]=Math.round(255*(1-Math.exp(-.027*e[n+1]))));ne(s,t);for(let n=Math.floor((11-U)/L);n<H;n++){let u=U+(n+.5)*L;for(let i=Math.floor((9-B)/L);i<(12-B)/L;i++){let l=B+(i+.5)*L,a=Gt(l,u);if(!a)continue;let f=2*(n*T+i);s[f]=Math.max(s[f],Math.round(255*.73*a)),s[f+1]=Math.max(s[f+1],Math.round(255*.84*Math.sqrt(a)))}}{let n=t[1],u=0,i=0;for(let l=1;l<n.length;l++)u+=Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1]);for(let l=1;l<n.length;l++){let[a,f]=n[l-1],d=Math.hypot(n[l][0]-a,n[l][1]-f),y=(n[l][0]-a)/d,g=(n[l][1]-f)/d,E=(z,k,F)=>Math.max(0,Math.floor((Math.min(z,z+F*d)-1-k)/L)),S=(z,k,F,N)=>Math.min(N-1,Math.ceil((Math.max(z,z+F*d)+1-k)/L));for(let z=E(f,U,g);z<=S(f,U,g,H);z++)for(let k=E(a,B,y);k<=S(a,B,y,T);k++){let F=B+(k+.5)*L-a,N=U+(z+.5)*L-f,_=Math.max(0,Math.min(d,F*y+N*g)),w=N*y-F*g,b=F*y+N*g-_,q=i+_,D=Math.hypot(w-rt(q,1),b),A=(1-G(D,.04,.27+.05*Math.sin(q*.9+1)+.03*Math.sin(q*2.7)))*(1-G(q,u-3.4,u-1.4));if(A<=0)continue;let C=2*(z*T+k);s[C]=Math.max(s[C],Math.round(255*.66*A)),s[C+1]=Math.max(s[C+1],Math.round(255*.84*Math.sqrt(A)))}i+=d}}e=null;let c=ce(s,t),v=new mt(c,T,H,lt);v.minFilter=v.magFilter=ot,v.needsUpdate=!0;let m=new Q(B,U,L*T,L*H);function x(n,u,i=0){let l=(n-B)/L-.5,a=(u-U)/L-.5,f=Math.floor(l),d=Math.floor(a);if(f<0||d<0||f>=T-1||d>=H-1)return 0;let y=(d*T+f)*2+i,g=y+2*T;return((s[y]*(1-l+f)+s[y+2]*(l-f))*(1-a+d)+(s[g]*(1-l+f)+s[g+2]*(l-f))*(a-d))/255}function M(n,u){let i=Math.max(0,Math.min(T-1.001,(n-B)/L-.5)),l=Math.max(0,Math.min(H-1.001,(u-U)/L-.5)),a=Math.floor(i),f=Math.floor(l),d=4*(f*T+a)+2,y=d+4*T,g=i-a,E=l-f;return(((c[d]*(1-g)+c[d+4]*g)*(1-E)+(c[y]*(1-g)+c[y+4]*g)*E)/255-.5)*2*ct}function p(n){for(let u=1;u<H-2;u++)for(let i=1,l=4*(u*T+1)+2;i<T-2;i++,l+=4){let a=c[l]-127.5,f=c[l+4]-127.5,d=c[l+4*T]-127.5;if(a<0==f<0&&a<0==d<0)continue;let y=a<0!=f<0,g=y?a/(a-f):a/(a-d),E=B+(i+.5+(y?g:0))*L,S=U+(u+.5+(y?0:g))*L,z=M(E+.05,S)-M(E-.05,S),k=M(E,S+.05)-M(E,S-.05),F=Math.hypot(z,k);F>.02&&n(E,S,z/F,k/F)}}return{texture:v,frame:m,sample:x,edge:M,rims:p}}var ct=.36,xt=(t,o)=>{let r=Math.imul(t,374761393)+Math.imul(o,668265263)|0;return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296};function at(t,o){let r=Math.floor(t),e=Math.floor(o),h=G(t-r,0,1),s=G(o-e,0,1),c=(v,m,x)=>v+(m-v)*x;return c(c(xt(r,e),xt(r+1,e),h),c(xt(r,e+1),xt(r+1,e+1),h),s)}function ce(t,o){let r=T*H,e=new Uint8Array(r),h=a=>.69*t[2*a]+.31*t[2*a+1]-255*$t;for(let a=0;a<r;a++)e[a]=h(a)>0?1:0;let s=new Uint8Array(r);for(let a=0;a<r;a++){if(!t[2*a+1]||s[a])continue;let f=e[a],d=[a];s[a]=1;let y=!1;for(let g=0;g<d.length;g++)for(let E of[-1,1,-T,T]){let S=d[g]+E;if(!(S<0||S>=r)){if(!t[2*S+1]){y=!0;continue}!s[S]&&e[S]===f&&(s[S]=1,d.push(S))}}if(d.length<(f?160:60)&&(f||!y))for(let g of d)e[g]=2+(f?0:1)}let c=Math.fround(ct+.3),v=Math.fround((c/L)**2),m=new Float32Array(r).fill(v),x=Math.ceil(c/L),M=a=>e[a]===1||e[a]===3,p=[];for(let a=2;a<H-2;a++)for(let f=2,d=a*T+2;f<T-2;f++,d++)if(!(!t[2*d+1]&&!t[2*d+3]&&!t[2*(d+T)+1]))for(let y of[1,T]){if(M(d)===M(d+y))continue;let g=Math.abs(h(d)),E=Math.abs(h(d+y)),S=e[d]<2&&e[d+y]<2?g/Math.max(g+E,1e-6):.5,z=f+(y===1?S:0),k=a+(y===1?0:S);for(let F=Math.max(2,Math.ceil(k-x));F<=Math.min(H-3,k+x);F++){let N=(F-k)*(F-k),_=Math.sqrt(Math.max(0,x*x-N));for(let w=Math.max(2,Math.ceil(z-_)),b=F*T+w;w<=Math.min(T-3,z+_);w++,b++){let q=(w-z)*(w-z)+N;q<m[b]&&(m[b]===v&&p.push(b),m[b]=q)}}}for(let a=0;a<r;a++){let f=m[a]===v?c:Math.sqrt(m[a])*L;m[a]=M(a)?f:-f}let{ways:n,bench:u}=ie(o),i=m.slice();for(let a=0;a<2;a++)for(let[f,d,y]of[[m,i,1],[i,m,T]])for(let g of p)d[g]=.375*f[g]+.25*(f[g-y]+f[g+y])+.0625*(f[g-2*y]+f[g+2*y]);for(let a of p)u[a]>-9&&(m[a]=.18*m[a]+.82*u[a]);for(let a of p){let f=B+(a%T+.5)*L,d=U+(Math.floor(a/T)+.5)*L;Math.abs(m[a])<c-.02&&(m[a]+=(u[a]>-9?.75:1)*(.115*(at(f*1.55+3,d*1.55)-.5)+.085*(at(f*3.7,d*3.7+9)-.5)+.045*(at(f*7.3+5,d*7.3)-.5))-(u[a]>-9?.25:1)*(.045+.15*G(at(f*.83+17,d*.83+5),.44,.7))-.13*G(at(f*1.9+31,d*1.9+11),.48,.86)),u[a]>-9&&(m[a]=Math.max(m[a],u[a]-.115))}let l=new Uint8Array(4*r);for(let a=0;a<r;a++)l[4*a]=t[2*a],l[4*a+1]=t[2*a+1],l[4*a+2]=Math.round(255*Math.max(0,Math.min(1,.5+m[a]/(2*ct)))),l[4*a+3]=n[a];return l}function ie(t){let o=new Float32Array(T*H).fill(O*O),r=new Uint8Array(T*H),e=new Float32Array(T*H).fill(-10),h=new Float32Array(2*T*H);for(let[s,c]of t.entries()){let v=0,m=c.reduce((x,[M,p],n)=>n?x+Math.hypot(M-c[n-1][0],p-c[n-1][1]):0,0);for(let x=1;x<c.length;x++){let[M,p]=c[x-1],n=Math.hypot(c[x][0]-M,c[x][1]-p),u=(c[x][0]-M)/n,i=(c[x][1]-p)/n,l=M+n*u,a=p+n*i,f=[u*u-i*i,2*u*i],d=Math.max(0,Math.floor(st(Math.min(M,l)-O))),y=Math.min(T-1,Math.ceil(st(Math.max(M,l)+O))),g=Math.max(0,Math.floor(nt(Math.min(p,a)-O))),E=Math.min(H-1,Math.ceil(nt(Math.max(p,a)+O)));for(let S=g;S<=E;S++)for(let z=d,k=S*T+d;z<=y;z++,k++){let F=B+(z+.5)*L-M,N=U+(S+.5)*L-p,_=Math.max(0,Math.min(n,F*u+N*i)),w=(F-_*u)**2+(N-_*i)**2;if(w<O*O){let b=((1-w/(O*O))/(w+.03))**2*(s===1?G(v+_,.3,2.8):1);h[2*k]+=b*f[0],h[2*k+1]+=b*f[1]}if(w<o[k]){o[k]=w;let b=v+_;e[k]=s===1&&b>.9?.235+.035*Math.sin(b*.9+1)+.02*Math.sin(b*2.7)-.3*G(b,m-3.2,m-1.2)-Math.hypot(N*u-F*i-rt(b,1),F*u+N*i-_):-10}}v+=n}}for(let s=0;s<r.length;s++)(h[2*s]||h[2*s+1])&&(r[s]=Math.round((.5*Math.atan2(h[2*s+1],h[2*s])/Math.PI+1)%1*255));return{ways:r,bench:e}}var vt=(t,o,r)=>{let e=Math.imul(t,374761393)+Math.imul(o,668265263)+Math.imul(r,1274126177)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},tt=(t,o,r)=>{let e=Math.floor(t),h=Math.floor(o),s=t-e,c=o-h,v=s*s*(3-2*s),m=c*c*(3-2*c),x=(M,p,n)=>M+(p-M)*n;return x(x(vt(e,h,r),vt(e+1,h,r),v),x(vt(e,h+1,r),vt(e+1,h+1,r),v),m)};function fe(t,o){let r=.7*tt(.16*t+.077*o,.16*o-.077*t,1)+.22*tt(.61*t-.34*o,.61*o+.34*t,2)+.08*tt(.9*t+1.25*o,.9*o-1.25*t,3);return[Math.min(1,Math.max(0,(r-.5)*1.8+.5)),tt(.31*t-.2*o,.31*o+.2*t,4)]}var bt=[25.7,-.95,3.85],he=[[23.72,.12,.27],[25.02,1.02,.22],[24.3,-1.75,.42]];function le(t,o){let r=t-bt[0],e=o-bt[1],h=(.8*r+.6*e)/1.9,s=.8*e-.6*r,c=Math.atan2(s,h),v=(M,p,n)=>n*Math.exp(-(((c-M)/p)**2)),m=bt[2]+.2*Math.sin(7*c+.4)+.12*Math.sin(13*c+2)-v(1.62,.2,1.05)-v(.72,.34,.85)-v(2.8,.22,.8),x=Math.hypot(h,s)-m;return 1.7*Math.max(x,...he.map(([M,p,n],u)=>{let i=t-M,l=o-p;return n*(1+.22*Math.sin(3*Math.atan2(l,i)+u))-Math.hypot(i,l)}))}function pe(t,o){let r=.866*t+.5*o,e=.866*o-.5*t,h=e+1.5*Math.sin(.13*r+.6)+.5*Math.sin(.41*r+.25*e),s=Math.round(h/8.4),c=Math.abs(h-8.4*s);return .5+.5*Math.max(-1.5,Math.min(1.5,c-1.7-.62*Math.sin(.17*r+2.1*s+.9),le(t,o)))}function me(t,o){let r=Math.min(1,Math.max(0,(pe(t,o)-.4)/.2));return r*r*(3-2*r)}var j=2.25;function Oe(t,o){return .215*(.7+.5*fe(t,o)[0])*(.85+.15*me(t,o))}var jt=(t,o)=>.62*(tt(.23*t+.11*o,.23*o-.11*t,1)-.5)+.38*(tt(.61*t-.34*o,.61*o+.34*t,2)-.5);var Pe=dt.has("ground"),Pt=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],It=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Wt=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function ue(t,{N:o,x0:r,z0:e,cw:h,ch:s}){let v=7.839999999999999;for(let m of[Pt,Wt,It])for(let x=1;x<m.length;x++){let[M,p]=m[x-1],[n,u]=m[x],i=n-M,l=u-p,a=i*i+l*l,f=Math.max(0,Math.floor((Math.min(M,n)-2.8-r)/h)),d=Math.min(o-1,Math.ceil((Math.max(M,n)+2.8-r)/h)),y=Math.max(0,Math.floor((Math.min(p,u)-2.8-e)/s)),g=Math.min(o-1,Math.ceil((Math.max(p,u)+2.8-e)/s));for(let E=y;E<=g;E++){let S=e+E*s-p;for(let z=f;z<=d;z++){let k=r+z*h-M,F=Math.max(0,Math.min(1,(k*i+S*l)/a)),N=k-F*i,_=S-F*l,w=N*N+_*_;if(w>=v)continue;let b=(E*o+z)*4;t[b]=Math.max(t[b],Math.round(255*(1-P(1.6,2.8,Math.sqrt(w)))))}}}}var P=(t,o,r)=>{let e=Math.min(Math.max((r-t)/(o-t),0),1);return e*e*(3-2*e)};function de(t,o){let r=Math.sin(t*127.1+o*311.7)*43758.5453;return r-Math.floor(r)}function _t(t,o,r,e=0,h=0){let{N:s,x0:c,z0:v,cw:m,ch:x}=t;function M(i,l,a,f){let d=new Int32Array(s),y=new Float64Array(s),g=Math.floor(i*a+f);for(let E=0;E<s;E++){let S=(i+E*l)*a+f,z=Math.floor(S),k=S-z;d[E]=z-g,y[E]=k*k*(3-2*k)}return{first:g,index:d,weight:y,n:d[s-1]+2}}let p=M(c,m,o,e),n=M(v,x,r,h),u=new Float64Array(p.n*n.n);for(let i=0;i<n.n;i++)for(let l=0;l<p.n;l++)u[l+i*p.n]=de(p.first+l,n.first+i);return(i,l)=>{let a=p.index[i]+n.index[l]*p.n,f=p.weight[i],d=n.weight[l],y=u[a]*(1-f)+u[a+1]*f,g=u[a+p.n]*(1-f)+u[a+p.n+1]*f;return y*(1-d)+g*d}}var it={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function Kt(t,o){let r=t-it.x,e=o-it.z,[h,s]=it.turn,c=-(r*.866+e*.5)/Math.max(Math.hypot(r,e),.01);if(c<=0)return 0;let v=Math.hypot(Math.max(Math.abs(r*h-e*s)-it.half[0],0),Math.max(Math.abs(r*s+e*h)-it.half[1],0));return P(0,.5,c)*(1-P(6,14,v))}function xe({N:t,cw:o,ch:r,h:e},h,s,c){let v=(o+r)*.25,m=Math.max(o,r);for(let x=0,M=0;x<t;x++)for(let p=0;p<t;p++,M++){let n=c[M]-s[M],u=Math.abs(n),i=n-Math.sign(n)*Math.min(v,u*.5);if(u<2*m&&p>0&&p<t-1&&x>0&&x<t-1){let l=(e[M+1]-e[M-1])/(2*o),a=(e[M+t]-e[M-t])/(2*r),f=Math.sqrt(l*l+a*a);if(f>.001){let d=Math.max(-u,Math.min(u,(h-e[M])/f));i+=(d-i)*(1-P(m,2*m,u))}}c[M]=Math.max(-8,Math.min(8,i))}return c}function Ie(t,o=.02,r={}){let{N:e,x0:h,z0:s,cw:c,ch:v,h:m}=t,x=Math.hypot(c,v),M=_=>{let w=new Float32Array(e*e);for(let b=0;b<e*e;b++)w[b]=_(b)?1e9:0;for(let b=0;b<e;b++)for(let q=0;q<e;q++){let D=b*e+q;if(!w[D])continue;let A=w[D];q>0&&(A=Math.min(A,w[D-1]+c)),b>0&&(A=Math.min(A,w[D-e]+v),q>0&&(A=Math.min(A,w[D-e-1]+x)),q<e-1&&(A=Math.min(A,w[D-e+1]+x))),w[D]=A}for(let b=e-1;b>=0;b--)for(let q=e-1;q>=0;q--){let D=b*e+q;if(!w[D])continue;let A=w[D];q<e-1&&(A=Math.min(A,w[D+1]+c)),b<e-1&&(A=Math.min(A,w[D+e]+v),q<e-1&&(A=Math.min(A,w[D+e+1]+x)),q>0&&(A=Math.min(A,w[D+e-1]+x))),w[D]=A}return w},p=M(_=>m[_]>o),n=M(_=>!(m[_]>o)),u=xe(t,o,p,n),i=new Uint8Array(e*e*4);ue(i,t);let l=_t(t,.075,.15,1.3,2.1),a=_t(t,.17,.3,5,9),f=dt.has("band")?_t(t,.3,.3):null,d=Math.max(1,Math.round(1.12/c)),y=Math.max(1,Math.round(.65/v)),g=e+d,E=new Float32Array(g*(e+y)).fill(9),S=(_,w)=>{let b=w*g+_;return E[b]<9?E[b]:E[b]=jt(h+_*c,s+w*v)},z=(_,w)=>Math.max(-.17,Math.min(.12,.95*(S(_,w)-S(_+d,w+y))+.18*S(_,w)));for(let _=0;_<e;_++)for(let w=0;w<e;w++){let b=_*e+w,q=h+w*c,D=s+_*v,A=Math.max(w-1,0),C=Math.min(w+1,e-1),X=Math.max(_-1,0),I=Math.min(_+1,e-1),W=(m[_*e+C]-m[_*e+A])/((C-A)*c),Y=(m[I*e+w]-m[X*e+w])/((I-X)*v),gt=Math.sqrt(W*W+1+Y*Y),V=(-W*.84+.242-Y*.485)/gt,K=Math.min(Math.max(1+.85*(V/.242-1),.75),1.3);K=1+(K-1)*(1-Kt(q,D));let J=.62*(l(w,_)-.5)+.38*(a(w,_)-.5);if(J=Math.tanh(4*J)*.5,K*=1+.3*J,p[b]&&(K*=(1.08-.23*P(2.5,9,p[b]))*(1+z(w,_)*(1-Kt(q,D)))),f){let ht=Math.hypot(15.3,5.4),St=((q-11.5)*15.3+(D- -7.7)*5.4)/(ht*ht),Zt=-5.4/ht,Xt=15.3/ht,Et=(q-11.5)*Zt+(D- -7.7)*Xt+2.5*(f(w,_)-.5),Yt=P(-1,1.5,Et)*(1-P(4,14,Et))*P(-.1,.1,St)*(1-P(.92,1.12,St));K*=1-.52*Yt}let wt=Math.min(1,Math.max(0,.5+(K-1)/.84));i[b*4+1]=Math.round(Math.min(p[b]/6,1)*255),i[b*4+2]=Math.round(wt*255),i[b*4+3]=Math.round((.5+u[b]/16)*255)}let k=new mt(i,e,e,lt,Tt);k.magFilter=ot,k.minFilter=ot,k.generateMipmaps=!1,k.wrapS=k.wrapT=Ft,k.flipY=!1,k.needsUpdate=!0;let F=new Q(h-.5*c,s-.5*v,e*c,e*v),N=Ct([ve,Me,ge]);return{tex:k,wear:N,uniforms:{uTurf:{value:null},uLateSun:Ht,uSodTile:yt,uBedTile:At.bed,uTread:{value:N.texture},uTreadFrame:{value:N.frame},uTreeFoot:{value:new pt(r.trunk?.[0]??-1e3,r.trunk?.[2]??-1e3)},uStoneFrame:{value:new Q},uStoneHalf:{value:new pt},uHomeFrame:{value:new Q},uHomeHalf:{value:new pt},uGround:{value:k},uGroundBox:{value:F}}}}function zt(t){let o=[];for(let r=0;r+1<t.length;r++){let e=t[Math.max(r-1,0)],h=t[r],s=t[r+1],c=t[Math.min(r+2,t.length-1)],v=Math.max(1,Math.ceil(Math.hypot(s[0]-h[0],s[1]-h[1])/.8));for(let m=0;m<v;m++){let x=m/v,M=x*x,p=M*x;o.push([0,1].map(n=>.5*(2*h[n]+(-e[n]+s[n])*x+(2*e[n]-5*h[n]+4*s[n]-c[n])*M+(-e[n]+3*h[n]-3*s[n]+c[n])*p)))}}return o.push(t[t.length-1]),o}var ve=zt(Pt),Me=zt(Wt),ge=zt(It),We=Bt,Ve=qt+`
#define WALK_REACH ${(2*ct).toFixed(3)}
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
  vec3 c=mix(warm,pale,smoothstep(.10,.30,inward)*(.30+.70*smoothstep(.34,.58,gpNoise(p*.74+19.)+.10*hair))); float side_=.05+.10*gpNoise(p*1.7+37.); c=mix(vec3(.585,.408,.262),c,smoothstep(side_-.025,side_+.035,in_+.03*hair));
  float lee=(1.-smoothstep(-.35,.25,sun))*smoothstep(.40,.60,gpNoise(p*.72+53.)+.12*(gpNoise(p*4.1+5.)-.5)); c=mix(deep,c,smoothstep(-.012,.030,in_+.03-lee*(.042+.110*gpNoise(p*1.9+5.))-.02*hair));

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
  float sod=(1.-smoothstep(.004,.016,px))*smoothstep(-.30,-.10,edge)*full; if(sod>.01){ vec3 tip=vec3(walkSod(p,out_,.078,3.,px),walkSod(p,out_,.066,47.,px),walkSod(p,out_,.051,83.,px)); turf*=1.+sod*dot(tip,vec3(.30,.26,.24))*vec3(1.,.86,.50);
    edge-=sod*max(tip.x,max(tip.y,tip.z))*mix(.004,.085,smoothstep(.38,.66,gpNoise(p*2.9+61.))); }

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
`;var{abs:et,min:R,max:Z,sqrt:Vt}=Math,we={x:2.229,z:1.014,w:1.4,d:.62},Mt=we;function $(t,o,r,e){let h=Z(et(t)-r,0),s=Z(et(o)-e,0);return Vt(h*h+s*s)}function ye(t,o){let{x:[r,e],z:[h,s]}=Lt,c=$(t-(r+e)*.5,o-(h+s)*.5,(e-r)*.5,(s-h)*.5),v=$(t-Mt.x,o-Mt.z,Mt.w*.5+.045,Mt.d*.5+.048),m=$(t-1.466,o+8.19,.94,.54),x=.048+$(t-1.466,o+8.708,1.036,.298),M=R(et(t+1.921),et(t-5.838)),p=.074+$(M,o-.927,.524,.208);return R(c,v,m,x,p)}function ke(t,o,r,e){if(!e||t<-9||t>-2||r<-11||r>-5)return 0;let h=e[0]*t+e[8]*r+e[12]-1.466,s=e[2]*t+e[10]*r+e[14]+8.38,c=R(1,$(h,s,1.04,.485)/.53);return R(0,.026-(o+e[13]))*(1-c*c*(3-2*c))}function Je(t,o,r,e,h,s,c,v){if(o>=.6)return ke(t,o,r,e);let m=h(t,r);if(m>=.25)return 0;let x=m-o,M=R(1,(.25-m)/.1),p=M*M*(3-2*M);if(s){let n=1-.54*p;for(let u=c;u<c+2;u++){let i=s.getX(u),l=s.getZ(u),a=s.getY(u);(i*v.x)**2+(l*v.z)**2>.11**2||s.setXYZ(u,i*n,a+R(0,-.016/v.y-a)*p,l*n)}}return(x-Z(.012,R(.023,x)))*p}function be(t,o,r,e){let h=1/0;if(r&&t>-16&&t<14&&o>-19&&o<14&&(h=ye(r[0]*t+r[8]*o+r[12],r[2]*t+r[10]*o+r[14])),o>6&&o<22&&t>4&&t<17&&(h=R(h,.96*Z(0,Rt(t,o)))),o<-10&&t<0&&t>-17){let s=t+7.86,c=o+19.78;h=R(h,$(.849*s+.529*c,.529*s-.849*c,.622,2.778))}if(t>18&&t<35&&o>-10&&o<6){let s=t-26.71,c=o+2.185,v=et(.788*s+.6157*c),m=et(.6157*s-.788*c);h=R(h,$(v-.882,m-.338,.112,.111),.249+$(v,m,.954,.37))}if(t>2&&t<21&&o>-15&&o<0&&(h=R(h,$(t-8.956,o+8.255,.109,.105),$(t-14.102,o+7.162,.109,.105))),e&&t>34){let s=t-e.x,c=o-e.z;h=R(h,$(s,c,.27,.75),$(s-e.rug.f,c-e.rug.r,e.rug.halfF+.03,e.rug.halfR+.03),$(s-e.creel.f,c-e.creel.r,.34,.34))}return h}function _e(t,o){return .5+.31*Math.sin(2.32*t+2.83*o+.41*Math.sin(1.1*o-.3*t))+.19*Math.sin(4.17*t-5.16*o)}function Qe(t,o,r,e,h){let s=t.attributes.position,c=t.attributes._height??t.attributes._height4,v=e?.tex?.image,m=e?.uniforms.uGroundBox.value,x=v?.data,M=v?.width,p=v?.height,n=o.x,u=o.z;return(i,l,a,f,d,y=0)=>{let g=be(i,a,r,h),E=1/0;if(x&&l<.6){let b=(i-m.x)*M/m.z-1,q=(a-m.y)*p/m.w-1,D=Math.floor(b),A=Math.floor(q),C=b-D,X=q-A;if(D>=0&&D<M-1&&A>=0&&A<p-1){let I=4*(D+A*M)+3,W=I+4*M,Y=x[I]+(x[I+4]-x[I])*C,gt=x[W]+(x[W+4]-x[W])*C,V=8-(Y+(gt-Y)*X)*(16/255);if(V<2.3){if(V<.044)return 0;let K=Ot(i,a),J=_e(i,a),wt=.075+.403*K-(.6-.36*K)*J,ft=V-wt;if(ft<.133)return 0;g=R(g,ft*(.85+.15*R(1,ft/.75))),E=.22+.205*J+.54*V}else g=R(g,V)}}if(g<.035)return 0;if(g>5.84||(g-.39)*y>.68)return 32767;let S=0,z=0;for(let b=f;b<f+d;b++){let q=s.getX(b)*n,D=s.getZ(b)*u;S=Z(S,q*q+D*D),z=Z(z,c.getX(b))}let k=Vt(S),F=.367*z,N=g-.022,_=k+F,w=N<_?N/_:(N-F)/Z(1e-4,k);return E<1/0&&(z>E&&(w=R(w,E/z)),z*R(1,w)<.115)||w<.081?0:R(32767,Math.floor(w*(32767/8)))}}export{qe as a,dt as b,rt as c,oe as d,Ct as e,at as f,fe as g,pe as h,me as i,j,Oe as k,Pe as l,Ie as m,ve as n,Me as o,ge as p,We as q,Ve as r,we as s,ke as t,Je as u,be as v,_e as w,Qe as x};
