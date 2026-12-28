import{b as Rt,c as Ht,d as Ot}from"./chunk-452HU5D6.js";import{b as St,f as Ft}from"./chunk-PKBABCNH.js";import{a as _t,b as zt}from"./chunk-W2ZQPU6R.js";import{A as Tt,E as kt,G as Dt,Xa as it,ea as Et,fa as st,ja as X,s as yt,x as tt}from"./chunk-XK5EEZDS.js";var pt={value:null},et=1.25,dt=.307,Vt=`

void lay(vec2 uv,float n,float long_,float wide,float seed,float share,vec2 tone,float high,inout vec4 got){
  vec2 q=uv*n,c=floor(q); float px=n/1024.;
  for(int j=-2;j<=1;j++)for(int i=-2;i<=2;i++){
    vec2 o=c+vec2(float(i),float(j)); vec4 h=h4(mod(o,n)+seed), g=h4(mod(o,n)+seed+53.); if(h.w>share)continue;
    float round_=step(.90,g.w), l=long_*(.62+.62*h.z)*mix(1.,.42,round_), a=(h.x+h.y-1.)*1.25+(g.x-.5)*.5; vec2 r=q-o-vec2(g.y,h.y); r=vec2(cos(a)*r.x-sin(a)*r.y,sin(a)*r.x+cos(a)*r.y);
    float t=r.y/l; if(t<0.||t>1.)continue;
    float w=wide*(.65+.6*g.z)*mix((1.-t*t*t)*mix(.45,1.,smoothstep(0.,.4,t)),2.1*sqrt(t*(1.-t)),round_), x=r.x-(h.z-.5)*1.5*l*t*t*.55;
    float in_=1.-smoothstep(-px,px,abs(x)-w); if(in_<=0.)continue;
    float side=smoothstep(-px,px,x-.12*w), v=mix(tone.x,tone.y,h.w/share)*mix(.62,1.,smoothstep(.0,.55,t))*mix(.86,1.10,side);
    got=mix(got,vec4(v,high+.10*g.y+.10*t,g.x,1.),in_);
  }
}
vec4 paint(vec2 uv){
  vec4 got=vec4(.17,.0,.5,1.);
  lay(uv,14.,1.7,.24,11.,1.,vec2(.18,.27),.04,got);
  lay(uv,17.,1.7,.21,71.,1.,vec2(.20,.32),.12,got);
  lay(uv,15.,1.6,.18,131.,1.,vec2(.26,.42),.25,got);
  lay(uv,14.,1.6,.135,251.,.86,vec2(.36,.56),.42,got);
  lay(uv,11.,1.35,.095,371.,.80,vec2(.46,.70),.60,got);
  lay(uv,9.,1.15,.070,491.,.62,vec2(.66,.98),.78,got);
  return vec4(clamp(got.rgb,0.,1.),1.);
}`;function we(t,o=1024){pt.value=zt(t,Vt,o,"sod").paint().texture}var Wt=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],Zt=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),ct=new Set(Wt.filter(t=>!Zt.has(t))),Nt=[...ct].map(t=>{let o="LOOK_"+t.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var R=.05,O=800,A=720,L=-12,B=-20,{smoothstep:U}=Et,Yt=.34;function ft(t,o){return(o===2?.1:.16)*Math.sin(.38*t+o*2.1)+.05*Math.sin(t*1.05+.7)}function Jt(t,o){return o===1?.34+.07*Math.sin(t*.5+1):o===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var C=1.75,xt=t=>(t-L)/R-.5,vt=t=>(t-B)/R-.5;function Qt(t,o,a,e,f){let{a:n,b:h,u:x,v:p,len:r,s0:u}=t,s=n+r*x,i=h+r*p,l=Math.max(0,Math.floor(xt(Math.min(n,s)-C))),c=Math.min(O-1,Math.ceil(xt(Math.max(n,s)+C))),m=Math.max(0,Math.floor(vt(Math.min(h,i)-C))),d=Math.min(A-1,Math.ceil(vt(Math.max(h,i)+C)));for(let v=m;v<=d;v++){let S=B+(v+.5)*R-h;for(let z=l,M=v*O+l;z<=c;z++,M++){let b=L+(z+.5)*R-n,T=Math.max(0,Math.min(r,b*x+S*p)),y=b-T*x,k=S-T*p,N=y*y+k*k;N>=o[M]||(o[M]===C*C&&f.push(M),o[M]=N,a[M]=S*x-b*p<0?-1:1,e[M]=u+T)}}}function qt(t,o,a,e,f){let n=Math.max(a,Math.min(e,t[o]));t[o]=Math.round(t[o]+(n-t[o])*f)}function te(t,o,a,e,f,n,h){let x=a-ft(e,f),p=e*10,r=Math.min(h[0].length-1,Math.floor(p)),u=Math.min(h[0].length-1,r+1),s=h[x<0?0:1],i=s[r]+(s[u]-s[r])*(p-r)-Math.abs(x)+.038+.045*Math.sin(2.3*e+(x<0?1.7:4.1)+f)+.03*Math.sin(3.9*e+(x<0?0:2.6)),l=U(e,0,.5)*(1-U(e,n-2.4,n-.8))*(1-U(Math.abs(a),1.35,1.7));if(l<=0)return;let c=U(i,-.18,.33),m=U(i,.12,.5),d=255*.66*c,v=255*.84*Math.sqrt(c);qt(t,2*o,d*(1-.22*m),d+255*.34*m,l),qt(t,2*o+1,v*(1-.1*m),v+255*(.16*m+.24*U(i,-.6,-.1)*(1-c)),l)}function ee(t,o,a,e){let f=Math.ceil(a*10)+1,n=[new Float32Array(f),new Float32Array(f)],h=24,x=1.2/h;for(let p=0,r=0;p<f;p++){let u=Math.min(a-1e-4,p*.1);for(;r<o.length-1&&u>=o[r].s0+o[r].len;)r++;let s=o[r],i=u-s.s0,l=ft(u,e);for(let c=0;c<2;c++)for(let m=0;m<h;m++){let d=l+(c?1:-1)*(m+.5)*x,v=2*(Math.round(vt(s.b+i*s.v+d*s.u))*O+Math.round(xt(s.a+i*s.u-d*s.v)));.69*t[v]+.31*t[v+1]>255*Yt&&(n[c][p]+=x)}}return n.map(p=>p.map((r,u)=>{let s=0,i=0;for(let l=-24;l<=24;l++){let c=Math.exp(-l*l/160);s+=c*p[Math.max(0,Math.min(f-1,u+l))],i+=c}return s/i}))}function oe(t,o){let a=new Float32Array(O*A).fill(C*C),e=new Float32Array(O*A),f=new Float32Array(O*A);for(let n of[0,2]){let h=0,x=o[n],p=[],r=x.slice(1).map(([s,i],l)=>{let[c,m]=x[l],d=Math.hypot(s-c,i-m),v=h;return h+=d,{a:c,b:m,u:(s-c)/d,v:(i-m)/d,len:d,s0:v}}),u=ee(t,r,h,n);for(let s of r)Qt(s,a,e,f,p);for(let s of p){let i=Math.sqrt(a[s]);a[s]=C*C,(i<1.1||t[2*s+1])&&te(t,s,e[s]*i,f[s],n,h,u)}}}function Gt(t){let o=367,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,e=new Float32Array(O*A*2);function f(r,u,s,i,l){let c=(r-L)/R-.5,m=(u-B)/R-.5;for(let d=Math.max(0,Math.ceil(m-11));d<=Math.min(A-1,m+11);d++)for(let v=Math.max(0,Math.ceil(c-11));v<=Math.min(O-1,c+11);v++){let S=(v-c)*R,z=(d-m)*R,M=S*s+z*i,b=z*s-S*i,T=1-M*M*20-b*b*64,y=1-M*M*3.45-b*b*5.4,k=2*(d*O+v);T>0&&(e[k]+=l*T*T),y>0&&(e[k+1]+=l*y*y)}}for(let[r,u]of t.entries()){let s=0,i=u.slice(1).map(([m,d],v)=>{let[S,z]=u[v],M=m-S,b=d-z,T=Math.hypot(M,b);return s+=T,{x:S,z,u:M/T,v:b/T,start:s-T,end:s}}),l=[132,48,138][r],c=[4.3,3.1,1.35][r];for(let m=0;m<l;m++){let d=m%9===0,v=(a()+a()+a()-1.5)*.78+(d?(m%2?1:-1)*1.13:0),S=6.283*a(),z=.51+.21*a(),M=m%2?1:-1,b=0,T=s-a()**2*c;for(let y=a()*z;y<T;y+=z+.11*(a()-.5)){for(;y>i[b].end;)b++;let k=i[b],N=y-k.start,q=r===1?0:1-U(y,.15,2.2),D=Jt(y,r)+.3*q,g=v+.19*Math.sin(S+y*1.12)+.13*(a()-.5),w=ft(y,r)+D*g+M*(.068+.042*a()),E=k.x+N*k.u-w*k.v,_=k.z+N*k.v+w*k.u;f(E,_,k.u,k.v,(d?.72:1)*(1-U(y,T-.85,T))),M=-M}}}let n=new Uint8Array(e.length);for(let r=0;r<e.length;r+=2)e[r+1]&&(n[r]=Math.round(255*(1-Math.exp(-.154*e[r]))),n[r+1]=Math.round(255*(1-Math.exp(-.027*e[r+1]))));oe(n,t);for(let r=Math.floor((11-B)/R);r<A;r++){let u=B+(r+.5)*R;for(let s=Math.floor((9-L)/R);s<(12-L)/R;s++){let i=L+(s+.5)*R,l=Ot(i,u);if(!l)continue;let c=2*(r*O+s);n[c]=Math.max(n[c],Math.round(255*.73*l)),n[c+1]=Math.max(n[c+1],Math.round(255*.84*Math.sqrt(l)))}}{let r=t[1],u=0,s=0;for(let i=1;i<r.length;i++)u+=Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1]);for(let i=1;i<r.length;i++){let[l,c]=r[i-1],m=Math.hypot(r[i][0]-l,r[i][1]-c),d=(r[i][0]-l)/m,v=(r[i][1]-c)/m,S=(M,b,T)=>Math.max(0,Math.floor((Math.min(M,M+T*m)-1-b)/R)),z=(M,b,T,y)=>Math.min(y-1,Math.ceil((Math.max(M,M+T*m)+1-b)/R));for(let M=S(c,B,v);M<=z(c,B,v,A);M++)for(let b=S(l,L,d);b<=z(l,L,d,O);b++){let T=L+(b+.5)*R-l,y=B+(M+.5)*R-c,k=Math.max(0,Math.min(m,T*d+y*v)),N=y*d-T*v,q=T*d+y*v-k,D=s+k,g=Math.hypot(N-ft(D,1),q),w=(1-U(g,.04,.27+.05*Math.sin(D*.9+1)+.03*Math.sin(D*2.7)))*(1-U(D,u-3.4,u-1.4));if(w<=0)continue;let E=2*(M*O+b);n[E]=Math.max(n[E],Math.round(255*.66*w)),n[E+1]=Math.max(n[E+1],Math.round(255*.84*Math.sqrt(w)))}s+=m}}e=null;let h=new it(n,O,A,Dt);h.minFilter=h.magFilter=tt,h.needsUpdate=!0;let x=new X(L,B,R*O,R*A);function p(r,u,s=0){let i=(r-L)/R-.5,l=(u-B)/R-.5,c=Math.floor(i),m=Math.floor(l);if(c<0||m<0||c>=O-1||m>=A-1)return 0;let d=(m*O+c)*2+s,v=d+2*O;return((n[d]*(1-i+c)+n[d+2]*(i-c))*(1-l+m)+(n[v]*(1-i+c)+n[v+2]*(i-c))*(l-m))/255}return{texture:h,frame:x,sample:p}}var ht=(t,o,a)=>{let e=Math.imul(t,374761393)+Math.imul(o,668265263)+Math.imul(a,1274126177)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Y=(t,o,a)=>{let e=Math.floor(t),f=Math.floor(o),n=t-e,h=o-f,x=n*n*(3-2*n),p=h*h*(3-2*h),r=(u,s,i)=>u+(s-u)*i;return r(r(ht(e,f,a),ht(e+1,f,a),x),r(ht(e,f+1,a),ht(e+1,f+1,a),x),p)};function Lt(t,o){let a=.7*Y(.16*t+.077*o,.16*o-.077*t,1)+.22*Y(.61*t-.34*o,.61*o+.34*t,2)+.08*Y(.9*t+1.25*o,.9*o-1.25*t,3);return[Math.min(1,Math.max(0,(a-.5)*1.8+.5)),Y(.31*t-.2*o,.31*o+.2*t,4)]}function De(t,o){let a=Lt(t,o)[0],e=.465+(a-Lt(t+.866*2.4,o+.5*2.4)[0])+.62*(a-.5),f=Math.min(1,Math.max(0,(e-.4)/.2));return f*f*(3-2*f)}var At=(t,o)=>.62*(Y(.23*t+.11*o,.23*o-.11*t,1)-.5)+.38*(Y(.61*t-.34*o,.61*o+.34*t,2)-.5);var Oe=ct.has("ground"),Ut=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Ct=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],jt=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function re(t,{N:o,x0:a,z0:e,cw:f,ch:n}){let x=7.839999999999999;for(let p of[Ut,jt,Ct])for(let r=1;r<p.length;r++){let[u,s]=p[r-1],[i,l]=p[r],c=i-u,m=l-s,d=c*c+m*m,v=Math.max(0,Math.floor((Math.min(u,i)-2.8-a)/f)),S=Math.min(o-1,Math.ceil((Math.max(u,i)+2.8-a)/f)),z=Math.max(0,Math.floor((Math.min(s,l)-2.8-e)/n)),M=Math.min(o-1,Math.ceil((Math.max(s,l)+2.8-e)/n));for(let b=z;b<=M;b++){let T=e+b*n-s;for(let y=v;y<=S;y++){let k=a+y*f-u,N=Math.max(0,Math.min(1,(k*c+T*m)/d)),q=k-N*c,D=T-N*m,g=q*q+D*D;if(g>=x)continue;let w=(b*o+y)*4;t[w]=Math.max(t[w],Math.round(255*(1-I(1.6,2.8,Math.sqrt(g)))))}}}}var I=(t,o,a)=>{let e=Math.min(Math.max((a-t)/(o-t),0),1);return e*e*(3-2*e)};function ae(t,o){let a=Math.sin(t*127.1+o*311.7)*43758.5453;return a-Math.floor(a)}function Mt(t,o,a,e=0,f=0){let{N:n,x0:h,z0:x,cw:p,ch:r}=t;function u(c,m,d,v){let S=new Int32Array(n),z=new Float64Array(n),M=Math.floor(c*d+v);for(let b=0;b<n;b++){let T=(c+b*m)*d+v,y=Math.floor(T),k=T-y;S[b]=y-M,z[b]=k*k*(3-2*k)}return{first:M,index:S,weight:z,n:S[n-1]+2}}let s=u(h,p,o,e),i=u(x,r,a,f),l=new Float64Array(s.n*i.n);for(let c=0;c<i.n;c++)for(let m=0;m<s.n;m++)l[m+c*s.n]=ae(s.first+m,i.first+c);return(c,m)=>{let d=s.index[c]+i.index[m]*s.n,v=s.weight[c],S=i.weight[m],z=l[d]*(1-v)+l[d+1]*v,M=l[d+s.n]*(1-v)+l[d+s.n+1]*v;return z*(1-S)+M*S}}var ot={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function Bt(t,o){let a=t-ot.x,e=o-ot.z,[f,n]=ot.turn,h=-(a*.866+e*.5)/Math.max(Math.hypot(a,e),.01);if(h<=0)return 0;let x=Math.hypot(Math.max(Math.abs(a*f-e*n)-ot.half[0],0),Math.max(Math.abs(a*n+e*f)-ot.half[1],0));return I(0,.5,h)*(1-I(6,14,x))}function ne({N:t,cw:o,ch:a,h:e},f,n,h){let x=(o+a)*.25,p=Math.max(o,a);for(let r=0,u=0;r<t;r++)for(let s=0;s<t;s++,u++){let i=h[u]-n[u],l=Math.abs(i),c=i-Math.sign(i)*Math.min(x,l*.5);if(l<2*p&&s>0&&s<t-1&&r>0&&r<t-1){let m=(e[u+1]-e[u-1])/(2*o),d=(e[u+t]-e[u-t])/(2*a),v=Math.sqrt(m*m+d*d);if(v>.001){let S=Math.max(-l,Math.min(l,(f-e[u])/v));c+=(S-c)*(1-I(p,2*p,l))}}h[u]=Math.max(-8,Math.min(8,c))}return h}function Ne(t,o=.02,a={}){let{N:e,x0:f,z0:n,cw:h,ch:x,h:p}=t,r=Math.hypot(h,x),u=D=>{let g=new Float32Array(e*e);for(let w=0;w<e*e;w++)g[w]=D(w)?1e9:0;for(let w=0;w<e;w++)for(let E=0;E<e;E++){let _=w*e+E;if(!g[_])continue;let F=g[_];E>0&&(F=Math.min(F,g[_-1]+h)),w>0&&(F=Math.min(F,g[_-e]+x),E>0&&(F=Math.min(F,g[_-e-1]+r)),E<e-1&&(F=Math.min(F,g[_-e+1]+r))),g[_]=F}for(let w=e-1;w>=0;w--)for(let E=e-1;E>=0;E--){let _=w*e+E;if(!g[_])continue;let F=g[_];E<e-1&&(F=Math.min(F,g[_+1]+h)),w<e-1&&(F=Math.min(F,g[_+e]+x),E<e-1&&(F=Math.min(F,g[_+e+1]+r)),E>0&&(F=Math.min(F,g[_+e-1]+r))),g[_]=F}return g},s=u(D=>p[D]>o),i=u(D=>!(p[D]>o)),l=ne(t,o,s,i),c=new Uint8Array(e*e*4);re(c,t);let m=Mt(t,.075,.15,1.3,2.1),d=Mt(t,.17,.3,5,9),v=ct.has("band")?Mt(t,.3,.3):null,S=Math.max(1,Math.round(1.12/h)),z=Math.max(1,Math.round(.65/x)),M=e+S,b=new Float32Array(M*(e+z)).fill(9),T=(D,g)=>{let w=g*M+D;return b[w]<9?b[w]:b[w]=At(f+D*h,n+g*x)},y=(D,g)=>Math.max(-.17,Math.min(.12,.95*(T(D,g)-T(D+S,g+z))+.18*T(D,g)));for(let D=0;D<e;D++)for(let g=0;g<e;g++){let w=D*e+g,E=f+g*h,_=n+D*x,F=Math.max(g-1,0),Q=Math.min(g+1,e-1),rt=Math.max(D-1,0),K=Math.min(D+1,e-1),$=(p[D*e+Q]-p[D*e+F])/((Q-F)*h),W=(p[K*e+g]-p[rt*e+g])/((K-rt)*x),ut=Math.sqrt($*$+1+W*W),P=(-$*.84+.242-W*.485)/ut,j=Math.min(Math.max(1+.85*(P/.242-1),.75),1.3);j=1+(j-1)*(1-Bt(E,_));let Z=.62*(m(g,D)-.5)+.38*(d(g,D)-.5);if(Z=Math.tanh(4*Z)*.5,j*=1+.3*Z,s[w]&&(j*=(1.08-.23*I(2.5,9,s[w]))*(1+y(g,D)*(1-Bt(E,_)))),v){let nt=Math.hypot(15.3,5.4),wt=((E-11.5)*15.3+(_- -7.7)*5.4)/(nt*nt),Kt=-5.4/nt,$t=15.3/nt,bt=(E-11.5)*Kt+(_- -7.7)*$t+2.5*(v(g,D)-.5),Pt=I(-1,1.5,bt)*(1-I(4,14,bt))*I(-.1,.1,wt)*(1-I(.92,1.12,wt));j*=1-.52*Pt}let lt=Math.min(1,Math.max(0,.5+(j-1)/.84));c[w*4+1]=Math.round(Math.min(s[w]/6,1)*255),c[w*4+2]=Math.round(lt*255),c[w*4+3]=Math.round((.5+l[w]/16)*255)}let k=new it(c,e,e,kt,Tt);k.magFilter=tt,k.minFilter=tt,k.generateMipmaps=!1,k.wrapS=k.wrapT=yt,k.flipY=!1,k.needsUpdate=!0;let N=new X(f-.5*h,n-.5*x,e*h,e*x),q=Gt([se,ie,ce]);return{tex:k,wear:q,uniforms:{uTurf:{value:null},uSodTile:pt,uBedTile:_t.bed,uTread:{value:q.texture},uTreadFrame:{value:q.frame},uTreeFoot:{value:new st(a.trunk?.[0]??-1e3,a.trunk?.[2]??-1e3)},uStoneFrame:{value:new X},uStoneHalf:{value:new st},uHomeFrame:{value:new X},uHomeHalf:{value:new st},uGround:{value:k},uGroundBox:{value:N}}}}function gt(t){let o=[];for(let a=0;a+1<t.length;a++){let e=t[Math.max(a-1,0)],f=t[a],n=t[a+1],h=t[Math.min(a+2,t.length-1)],x=Math.max(1,Math.ceil(Math.hypot(n[0]-f[0],n[1]-f[1])/.8));for(let p=0;p<x;p++){let r=p/x,u=r*r,s=u*r;o.push([0,1].map(i=>.5*(2*f[i]+(-e[i]+n[i])*r+(2*e[i]-5*f[i]+4*n[i]-h[i])*u+(-e[i]+3*f[i]-3*n[i]+h[i])*s)))}}return o.push(t[t.length-1]),o}var se=gt(Ut),ie=gt(jt),ce=gt(Ct),qe=Nt,Ge=St+`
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
float gpNoise(vec2 p);




float turfMassFrom(float here,vec2 p,float soft){
  vec2 at=(p-uGroundBox.xy)/uGroundBox.zw, sun=vec2(.866,.500)*2.4/uGroundBox.zw, q=vec2(.80*p.x+.60*p.y,.80*p.y-.60*p.x);
  float v=.465+1.0*(here-texture2D(uTurf,at+sun).b)+.62*(here-.5)+.15*(gpNoise(q*vec2(1.1,2.3))-.5)+.09*(gpNoise(q*vec2(4.1,8.3)+3.)-.5);
  return smoothstep(.5-soft,.5+soft,v);
}
float turfMass(vec2 p,float soft){ return turfMassFrom(texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).b,p,soft); }


uniform sampler2D uSodTile;
vec2 sod(vec2 p,float lie,float w){


  float leaf_=1.-smoothstep(.009,.032,w), dabs_=smoothstep(.007,.016,w)*(1.-smoothstep(.03,.13,w)), lod=log2(max(w,1e-5)*${(.52*1024/et).toFixed(1)}); vec2 got=vec2(0.);
  if(leaf_>.01){
    vec3 a=textureLod(uSodTile,vec2(.94*p.x+.34*p.y,.94*p.y-.34*p.x)/${et.toFixed(2)},lod).rgb, b=textureLod(uSodTile,vec2(.57*p.x-.82*p.y,.57*p.y+.82*p.x)/${(et*1.37).toFixed(3)}+.37,lod-.45).rgb;
    got=leaf_*(mix(a.rb,b.rb,smoothstep(-.03,.03,b.g-a.g+.5*(lie-.5)))-vec2(${dt.toFixed(3)},.5));
  }
  if(dabs_>.01)got.x+=.50*dabs_*(textureLod(uSodTile,vec2(.77*p.x+.64*p.y,.77*p.y-.64*p.x)/${(et*8.6).toFixed(2)}+.11,lod-3.1).r-${dt.toFixed(3)});
  return got;
}
vec3 turfMasses(vec3 c,vec2 p,float worn,float w,vec4 lawn){
  float k=(1.-smoothstep(.55,.90,worn))*(1.-smoothstep(.55,1.9,w))*(1.-smoothstep(58.,86.,distance(cameraPosition.xz,p))); if(k<.01)return c;
  float m=turfMassFrom(lawn.b,p,.045+.16*min(w,1.)); vec2 leaf=sod(p,lawn.a,w);

  vec3 brush=1.+leaf.x*mix(vec3(1.55,1.30,.92),vec3(1.75,1.35,.70),m)+leaf.y*vec3(.10,.02,-.10);
  return c*mix(vec3(1.),mix(vec3(.40,.66,.94),vec3(.84,1.02,1.02),m)*max(brush,.12),k);
}
#ifndef TURF_THIN
#define TURF_THIN 0.
#endif
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  vec4 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw);
  c=turfMasses(c,p,worn,pixel,lawn);
  float under=smoothstep(-.45,.25,lawn.g)*smoothstep(.045,.20,lawn.r)*(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)))*(1.-.72*smoothstep(.06,.34,worn));
  return c*mix(vec3(1.),vec3(.35,.49,.56)+TURF_THIN*vec3(.05,.05,.04),under);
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

float earthLaid=0., earthSun=1.;


float treadHeight(vec2 p,vec2 way){ return .64*gpNoise(vec2(dot(p,way)*.85,dot(p,vec2(-way.y,way.x))*2.2)+7.)+.36*gpNoise(p*3.1+2.); }
vec3 trodEarth(vec2 p,float rim,float pressure,vec4 wash,vec4 crumbs,float px){
  vec2 ray=vec2(.866,.500), way=p.x<0.?vec2(.12,.99):p.x>11.6&&p.y<4.?vec2(.99,-.10):normalize(mix(vec2(.80,.60),vec2(.10,1.),smoothstep(1.,6.,p.y)));
  float h=treadHeight(p,way), away=treadHeight(p+ray*.15,way)-h, core=smoothstep(.20,.95,pressure+.12*(wash.r-.5));

  vec3 earth=mix(vec3(.430,.262,.130),vec3(.735,.508,.272),smoothstep(.18,.78,.48*core+.34*(1.-h)+.16*crumbs.r))*(.93+.14*wash.r);
  earth*=1.+clamp(-1.90*away,-.24,.19)*mix(.30,1.,earthSun);

  earth*=mix(vec3(1.),vec3(1.22,1.13,.96),earthSun*smoothstep(.42,.72,gpNoise(p*.62+vec2(3.,11.))));
  float close=1.-smoothstep(.003,.009,px);
  if(close>.0) earth*=1.+close*(.08*(gpNoise(p*49.+1.5*crumbs.rg)-.5));

  float seen_=1.-smoothstep(.006,.020,px);
  if(seen_>.0){ vec2 q=vec2(dot(p,way),dot(p,vec2(-way.y,way.x))); q.y+=.10*sin(q.x*1.9+2.*q.y); float w=.03+px*9.;
    float pale=gpNoise(q*vec2(1.7,9.5)+3.)+.22*(gpNoise(q*vec2(9.,61.))-.5), deep=gpNoise(q*vec2(2.3,13.)+21.)+.22*(gpNoise(q*vec2(8.,53.)+9.)-.5);
    earth*=mix(vec3(1.),vec3(1.085,1.075,1.05),seen_*smoothstep(.60-w,.60+w,pale))*mix(vec3(1.),vec3(.900,.880,.890),seen_*smoothstep(.62-w,.62+w,deep)); }
  earth*=mix(vec3(.68,.65,.66),vec3(1.),smoothstep(.46,.88,rim+.14*(crumbs.g-.5)));

  float creep=1.-smoothstep(.58,.94,rim+.16*(crumbs.g-.5));
  if(creep>.01){ float mound=gpNoise(p*2.3+40.); creep*=smoothstep(.64,.84,mound+.10*(crumbs.r-.5));
    if(creep>.01){ float lit=clamp(.55-2.8*(gpNoise((p+ray*.07)*2.3+40.)-mound),0.,1.)*mix(.55,1.,earthSun), nap=smoothstep(.22,.80,.55*gpNoise(p*23.+5.)+.45*gpNoise(p*57.));
      earth=mix(earth,mix(vec3(.098,.128,.030),vec3(.300,.330,.074),.52*lit+.48*nap)*mix(.72,1.,smoothstep(.15,.70,creep)),.88*smoothstep(.08,.62,creep)); } }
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


  if(calm>.01){ e=mix(e,trodEarth(xz,rim,pressure,wash,crumbs,footprint),calm*smoothstep(.20,.60,soil)); lip*=mix(1.,(.30+1.10*crumbs.b+.35*wash.r)*mix(.22,1.,smoothstep(.34,.70,bank)),calm); }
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
`;var{abs:J,min:H,max:V,sqrt:It}=Math,fe={x:2.229,z:1.014,w:1.4,d:.62},mt=fe;function G(t,o,a,e){let f=V(J(t)-a,0),n=V(J(o)-e,0);return It(f*f+n*n)}function he(t,o){let{x:[a,e],z:[f,n]}=Ft,h=G(t-(a+e)*.5,o-(f+n)*.5,(e-a)*.5,(n-f)*.5),x=G(t-mt.x,o-mt.z,mt.w*.5+.045,mt.d*.5+.048),p=G(t-1.466,o+8.19,.94,.54),r=.048+G(t-1.466,o+8.708,1.036,.298),u=H(J(t+1.921),J(t-5.838)),s=.074+G(u,o-.927,.524,.208);return H(h,x,p,r,s)}function me(t,o,a,e){if(!e||t<-9||t>-2||a<-11||a>-5)return 0;let f=e[0]*t+e[8]*a+e[12]-1.466,n=e[2]*t+e[10]*a+e[14]+8.38,h=H(1,G(f,n,1.04,.485)/.53);return H(0,.026-(o+e[13]))*(1-h*h*(3-2*h))}function Ue(t,o,a,e,f,n,h,x){if(o>=.6)return me(t,o,a,e);let p=f(t,a);if(p>=.25)return 0;let r=p-o,u=H(1,(.25-p)/.1),s=u*u*(3-2*u);if(n){let i=1-.54*s;for(let l=h;l<h+2;l++){let c=n.getX(l),m=n.getZ(l),d=n.getY(l);(c*x.x)**2+(m*x.z)**2>.11**2||n.setXYZ(l,c*i,d+H(0,-.016/x.y-d)*s,m*i)}}return(r-V(.012,H(.023,r)))*s}function ue(t,o,a,e){let f=1/0;if(a&&t>-16&&t<14&&o>-19&&o<14&&(f=he(a[0]*t+a[8]*o+a[12],a[2]*t+a[10]*o+a[14])),o>6&&o<22&&t>4&&t<17&&(f=H(f,.96*V(0,Ht(t,o)))),o<-10&&t<0&&t>-17){let n=t+7.86,h=o+19.78;f=H(f,G(.849*n+.529*h,.529*n-.849*h,.622,2.778))}if(t>18&&t<35&&o>-10&&o<6){let n=t-26.71,h=o+2.185,x=J(.788*n+.6157*h),p=J(.6157*n-.788*h);f=H(f,G(x-.882,p-.338,.112,.111),.249+G(x,p,.954,.37))}if(t>2&&t<21&&o>-15&&o<0&&(f=H(f,G(t-8.956,o+8.255,.109,.105),G(t-14.102,o+7.162,.109,.105))),e&&t>34){let n=t-e.x,h=o-e.z;f=H(f,G(n,h,.27,.75),G(n-e.rug.f,h-e.rug.r,e.rug.halfF+.03,e.rug.halfR+.03),G(n-e.creel.f,h-e.creel.r,.34,.34))}return f}function le(t,o){return .5+.31*Math.sin(2.32*t+2.83*o+.41*Math.sin(1.1*o-.3*t))+.19*Math.sin(4.17*t-5.16*o)}function Ce(t,o,a,e,f){let n=t.attributes.position,h=t.attributes._height??t.attributes._height4,x=e?.tex?.image,p=e?.uniforms.uGroundBox.value,r=x?.data,u=x?.width,s=x?.height,i=o.x,l=o.z;return(c,m,d,v,S,z=0)=>{let M=ue(c,d,a,f),b=1/0;if(r&&m<.6){let w=(c-p.x)*u/p.z-1,E=(d-p.y)*s/p.w-1,_=Math.floor(w),F=Math.floor(E),Q=w-_,rt=E-F;if(_>=0&&_<u-1&&F>=0&&F<s-1){let K=4*(_+F*u)+3,$=K+4*u,W=r[K]+(r[K+4]-r[K])*Q,ut=r[$]+(r[$+4]-r[$])*Q,P=8-(W+(ut-W)*rt)*(16/255);if(P<2.3){if(P<.044)return 0;let j=Rt(c,d),Z=le(c,d),lt=.075+.403*j-(.6-.36*j)*Z,at=P-lt;if(at<.133)return 0;M=H(M,at*(.85+.15*H(1,at/.75))),b=.22+.205*Z+.54*P}else M=H(M,P)}}if(M<.035)return 0;if(M>5.84||(M-.39)*z>.68)return 32767;let T=0,y=0;for(let w=v;w<v+S;w++){let E=n.getX(w)*i,_=n.getZ(w)*l;T=V(T,E*E+_*_),y=V(y,h.getX(w))}let k=It(T),N=.367*y,q=M-.022,D=k+N,g=q<D?q/D:(q-N)/V(1e-4,k);return b<1/0&&(y>b&&(g=H(g,b/y)),y*H(1,g)<.115)||g<.081?0:H(32767,Math.floor(g*(32767/8)))}}export{we as a,ct as b,ft as c,Jt as d,Lt as e,De as f,Oe as g,Ne as h,se as i,ie as j,ce as k,qe as l,Ge as m,fe as n,me as o,Ue as p,ue as q,le as r,Ce as s};
