import{b as Bt}from"./chunk-VEGBX3Z5.js";import{b as Ut,c as It,d as Ct}from"./chunk-QPGL2WM5.js";import{a as Gt,b as Wt,j as $t}from"./chunk-KM4HZ4M6.js";import{e as Ht,f as qt,i as Ot}from"./chunk-LLQYM3Q5.js";import{B as it,E as kt,I as ht,db as pt,ia as Rt,ja as vt,oa as K,w as Dt,y as Lt}from"./chunk-JSTL4IB7.js";var Nt={value:null},xt=1.25,zt=.307,he=`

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
}`;function Ie(t,a=1024){let s=Wt(t,he,a,"sod");return s.linked().then(()=>{Nt.value=s.paint().texture})}var pe=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],fe=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),_t=new Set(pe.filter(t=>!fe.has(t))),Pt=[..._t].map(t=>{let a="LOOK_"+t.toUpperCase();return`#ifndef ${a}
#define ${a}
#endif
`}).join("");var S=.05,E=800,q=720,W=-12,$=-20,{smoothstep:H}=Rt,Vt=.34;function st(t,a){return(a===2?.1:.16)*Math.sin(.38*t+a*2.1)+.05*Math.sin(t*1.05+.7)}function jt(t,a){return a===1?.34+.07*Math.sin(t*.5+1):a===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var B=1.75,J=t=>(t-W)/S-.5,Q=t=>(t-$)/S-.5;function me(t,a,s,e,d){let{a:n,b:h,u:m,v:i,len:c,s0:v}=t,f=n+c*m,r=h+c*i,u=Math.max(0,Math.floor(J(Math.min(n,f)-B))),_=Math.min(E-1,Math.ceil(J(Math.max(n,f)+B))),x=Math.max(0,Math.floor(Q(Math.min(h,r)-B))),o=Math.min(q-1,Math.ceil(Q(Math.max(h,r)+B)));for(let l=x;l<=o;l++){let p=$+(l+.5)*S-h;for(let M=u,g=l*E+u;M<=_;M++,g++){let w=W+(M+.5)*S-n,b=Math.max(0,Math.min(c,w*m+p*i)),N=w-b*m,y=p-b*i,z=N*N+y*y;z>=a[g]||(a[g]===B*B&&d.push(g),a[g]=z,s[g]=p*m-w*i<0?-1:1,e[g]=v+b)}}}function Kt(t,a,s,e,d){let n=Math.max(s,Math.min(e,t[a]));t[a]=Math.round(t[a]+(n-t[a])*d)}function ue(t,a,s,e,d,n,h){let m=s-st(e,d),i=e*10,c=Math.min(h[0].length-1,Math.floor(i)),v=Math.min(h[0].length-1,c+1),f=h[m<0?0:1],r=f[c]+(f[v]-f[c])*(i-c)-Math.abs(m)+.038+.045*Math.sin(2.3*e+(m<0?1.7:4.1)+d)+.03*Math.sin(3.9*e+(m<0?0:2.6)),u=H(e,0,.5)*(1-H(e,n-2.4,n-.8))*(1-H(Math.abs(s),1.35,1.7));if(u<=0)return;let _=H(r,-.18,.33),x=H(r,.12,.5),o=255*.66*_,l=255*.84*Math.sqrt(_);Kt(t,2*a,o*(1-.22*x),o+255*.34*x,u),Kt(t,2*a+1,l*(1-.1*x),l+255*(.16*x+.24*H(r,-.6,-.1)*(1-_)),u)}function de(t,a,s,e){let d=Math.ceil(s*10)+1,n=[new Float32Array(d),new Float32Array(d)],h=24,m=1.2/h;for(let i=0,c=0;i<d;i++){let v=Math.min(s-1e-4,i*.1);for(;c<a.length-1&&v>=a[c].s0+a[c].len;)c++;let f=a[c],r=v-f.s0,u=st(v,e);for(let _=0;_<2;_++)for(let x=0;x<h;x++){let o=u+(_?1:-1)*(x+.5)*m,l=2*(Math.round(Q(f.b+r*f.v+o*f.u))*E+Math.round(J(f.a+r*f.u-o*f.v)));.69*t[l]+.31*t[l+1]>255*Vt&&(n[_][i]+=m)}}return n.map(i=>i.map((c,v)=>{let f=0,r=0;for(let u=-24;u<=24;u++){let _=Math.exp(-u*u/160);f+=_*i[Math.max(0,Math.min(d-1,v+u))],r+=_}return f/r}))}function ve(t,a){let s=new Float32Array(E*q).fill(B*B),e=new Float32Array(E*q),d=new Float32Array(E*q);for(let n of[0,2]){let h=0,m=a[n],i=[],c=m.slice(1).map(([f,r],u)=>{let[_,x]=m[u],o=Math.hypot(f-_,r-x),l=h;return h+=o,{a:_,b:x,u:(f-_)/o,v:(r-x)/o,len:o,s0:l}}),v=de(t,c,h,n);for(let f of c)me(f,s,e,d,i);for(let f of i){let r=Math.sqrt(s[f]);s[f]=B*B,(r<1.1||t[2*f+1])&&ue(t,f,e[f]*r,d[f],n,h,v)}}}function Yt(t){let a=367,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,e=new Float32Array(E*q*2);function d(r,u,_,x,o){let l=(r-W)/S-.5,p=(u-$)/S-.5;for(let M=Math.max(0,Math.ceil(p-11));M<=Math.min(q-1,p+11);M++)for(let g=Math.max(0,Math.ceil(l-11));g<=Math.min(E-1,l+11);g++){let w=(g-l)*S,b=(M-p)*S,N=w*_+b*x,y=b*_-w*x,z=1-N*N*20-y*y*64,F=1-N*N*3.45-y*y*5.4,T=2*(M*E+g);z>0&&(e[T]+=o*z*z),F>0&&(e[T+1]+=o*F*F)}}for(let[r,u]of t.entries()){let _=0,x=u.slice(1).map(([p,M],g)=>{let[w,b]=u[g],N=p-w,y=M-b,z=Math.hypot(N,y);return _+=z,{x:w,z:b,u:N/z,v:y/z,start:_-z,end:_}}),o=[132,48,138][r],l=[4.3,3.1,1.35][r];for(let p=0;p<o;p++){let M=p%9===0,g=(s()+s()+s()-1.5)*.78+(M?(p%2?1:-1)*1.13:0),w=6.283*s(),b=.51+.21*s(),N=p%2?1:-1,y=0,z=_-s()**2*l;for(let F=s()*b;F<z;F+=b+.11*(s()-.5)){for(;F>x[y].end;)y++;let T=x[y],k=F-T.start,A=r===1?0:1-H(F,.15,2.2),D=jt(F,r)+.3*A,R=g+.19*Math.sin(w+F*1.12)+.13*(s()-.5),L=st(F,r)+D*R+N*(.068+.042*s()),I=T.x+k*T.u-L*T.v,et=T.z+k*T.v+L*T.u;d(I,et,T.u,T.v,(M?.72:1)*(1-H(F,z-.85,z))),N=-N}}if(r===0){for(let[p,M,g]of[[3.2,1.6,1],[7.9,2.1,-1],[12.6,1.4,1],[17.5,1.9,-1],[22.8,1.5,1]])if(!(p+M>_-1))for(let w=0;w<16;w++){let b=0,N=w%2?1:-1,y=.1*(s()-.5);for(let z=p+.3*s();z<p+M;z+=.55+.1*s()){for(;z>x[b].end;)b++;let F=x[b],T=z-F.start,k=Math.sin(Math.PI*(z-p)/M),A=st(z,r)+g*(.5*jt(z,r)+.12+.42*k+y)+N*.07;d(F.x+T*F.u-A*F.v,F.z+T*F.v+A*F.u,F.u,F.v,.34*k),N=-N}}}}let n=new Uint8Array(e.length);for(let r=0;r<e.length;r+=2)e[r+1]&&(n[r]=Math.round(255*(1-Math.exp(-.154*e[r]))),n[r+1]=Math.round(255*(1-Math.exp(-.027*e[r+1]))));ve(n,t);for(let r=Math.floor((11-$)/S);r<q;r++){let u=$+(r+.5)*S;for(let _=Math.floor((9-W)/S);_<(12-W)/S;_++){let x=W+(_+.5)*S,o=Ct(x,u);if(!o)continue;let l=2*(r*E+_);n[l]=Math.max(n[l],Math.round(255*.73*o)),n[l+1]=Math.max(n[l+1],Math.round(255*.84*Math.sqrt(o)))}}{let r=t[1],u=0,_=0;for(let x=1;x<r.length;x++)u+=Math.hypot(r[x][0]-r[x-1][0],r[x][1]-r[x-1][1]);for(let x=1;x<r.length;x++){let[o,l]=r[x-1],p=Math.hypot(r[x][0]-o,r[x][1]-l),M=(r[x][0]-o)/p,g=(r[x][1]-l)/p,w=(N,y,z)=>Math.max(0,Math.floor((Math.min(N,N+z*p)-1-y)/S)),b=(N,y,z,F)=>Math.min(F-1,Math.ceil((Math.max(N,N+z*p)+1-y)/S));for(let N=w(l,$,g);N<=b(l,$,g,q);N++)for(let y=w(o,W,M);y<=b(o,W,M,E);y++){let z=W+(y+.5)*S-o,F=$+(N+.5)*S-l,T=Math.max(0,Math.min(p,z*M+F*g)),k=F*M-z*g,A=z*M+F*g-T,D=_+T,R=Math.hypot(k-st(D,1),A),L=(1-H(R,.04,.27+.05*Math.sin(D*.9+1)+.03*Math.sin(D*2.7)))*(1-H(D,u-2.5,u-1.9));if(L<=0)continue;let I=2*(N*E+y);n[I]=Math.max(n[I],Math.round(255*.66*L)),n[I+1]=Math.max(n[I+1],Math.round(255*.84*Math.sqrt(L)))}_+=p}}Zt(t,(r,u)=>{n[2*r]=Math.max(n[2*r],Math.round(255*.66*u)),n[2*r+1]=Math.max(n[2*r+1],Math.round(255*.84*Math.sqrt(u)))}),e=null;let h=xe(n,t),m=new pt(h,E,q,ht);m.minFilter=m.magFilter=it,m.needsUpdate=!0;let i=new K(W,$,S*E,S*q);function c(r,u,_=0){let x=(r-W)/S-.5,o=(u-$)/S-.5,l=Math.floor(x),p=Math.floor(o);if(l<0||p<0||l>=E-1||p>=q-1)return 0;let M=(p*E+l)*2+_,g=M+2*E;return((n[M]*(1-x+l)+n[M+2]*(x-l))*(1-o+p)+(n[g]*(1-x+l)+n[g+2]*(x-l))*(o-p))/255}function v(r,u){let _=Math.max(0,Math.min(E-1.001,(r-W)/S-.5)),x=Math.max(0,Math.min(q-1.001,(u-$)/S-.5)),o=Math.floor(_),l=Math.floor(x),p=4*(l*E+o)+2,M=p+4*E,g=_-o,w=x-l;return(((h[p]*(1-g)+h[p+4]*g)*(1-w)+(h[M]*(1-g)+h[M+4]*g)*w)/255-.5)*2*ft}function f(r){for(let u=1;u<q-2;u++)for(let _=1,x=4*(u*E+1)+2;_<E-2;_++,x+=4){let o=h[x]-127.5,l=h[x+4]-127.5,p=h[x+4*E]-127.5;if(o<0==l<0&&o<0==p<0)continue;let M=o<0!=l<0,g=M?o/(o-l):o/(o-p),w=W+(_+.5+(M?g:0))*S,b=$+(u+.5+(M?0:g))*S,N=v(w+.05,b)-v(w-.05,b),y=v(w,b+.05)-v(w,b-.05),z=Math.hypot(N,y);z>.02&&r(w,b,N/z,y/z)}}return{texture:m,frame:i,sample:c,edge:v,rims:f}}var ft=.36,gt=(t,a)=>{let s=Math.imul(t,374761393)+Math.imul(a,668265263)|0;return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296};function X(t,a){let s=Math.floor(t),e=Math.floor(a),d=H(t-s,0,1),n=H(a-e,0,1),h=(m,i,c)=>m+(i-m)*c;return h(h(gt(s,e),gt(s+1,e),d),h(gt(s,e+1),gt(s+1,e+1),d),n)}function xe(t,a){let s=E*q,e=new Uint8Array(s),d=o=>.69*t[2*o]+.31*t[2*o+1]-255*Vt;for(let o=0;o<s;o++)e[o]=d(o)>0?1:0;let n=new Uint8Array(s);for(let o=0;o<s;o++){if(!t[2*o+1]||n[o])continue;let l=e[o],p=[o];n[o]=1;let M=!1;for(let g=0;g<p.length;g++)for(let w of[-1,1,-E,E]){let b=p[g]+w;if(!(b<0||b>=s)){if(!t[2*b+1]){M=!0;continue}!n[b]&&e[b]===l&&(n[b]=1,p.push(b))}}if(p.length<(l?160:60)&&(l||!M))for(let g of p)e[g]=2+(l?0:1)}let h=Math.fround(ft+.3),m=Math.fround((h/S)**2),i=new Float32Array(s).fill(m),c=Math.ceil(h/S),v=o=>e[o]===1||e[o]===3,f=[];for(let o=2;o<q-2;o++)for(let l=2,p=o*E+2;l<E-2;l++,p++)if(!(!t[2*p+1]&&!t[2*p+3]&&!t[2*(p+E)+1]))for(let M of[1,E]){if(v(p)===v(p+M))continue;let g=Math.abs(d(p)),w=Math.abs(d(p+M)),b=e[p]<2&&e[p+M]<2?g/Math.max(g+w,1e-6):.5,N=l+(M===1?b:0),y=o+(M===1?0:b);for(let z=Math.max(2,Math.ceil(y-c));z<=Math.min(q-3,y+c);z++){let F=(z-y)*(z-y),T=Math.sqrt(Math.max(0,c*c-F));for(let k=Math.max(2,Math.ceil(N-T)),A=z*E+k;k<=Math.min(E-3,N+T);k++,A++){let D=(k-N)*(k-N)+F;D<i[A]&&(i[A]===m&&f.push(A),i[A]=D)}}}for(let o=0;o<s;o++){let l=i[o]===m?h:Math.sqrt(i[o])*S;i[o]=v(o)?l:-l}let{ways:r,bench:u}=ge(a),_=i.slice();for(let o=0;o<2;o++)for(let[l,p,M]of[[i,_,1],[_,i,E]])for(let g of f)p[g]=.375*l[g]+.25*(l[g-M]+l[g+M])+.0625*(l[g-2*M]+l[g+2*M]);for(let o of f)u[o]>-9&&(i[o]=.06*i[o]+.94*u[o]);for(let o of f){let l=W+(o%E+.5)*S,p=$+(Math.floor(o/E)+.5)*S;Math.abs(i[o])<h-.02&&(i[o]+=(u[o]>-9?.55:1)*(.115*(X(l*1.55+3,p*1.55)-.5)+.085*(X(l*3.7,p*3.7+9)-.5)+.045*(X(l*7.3+5,p*7.3)-.5))-(u[o]>-9?.25:1)*(.045+.15*H(X(l*.83+17,p*.83+5),.44,.7))-(u[o]>-9?.13:.05)*H(X(l*1.9+31,p*1.9+11),.48,.86)+(u[o]>-9?.35:1)*(.05+.15*(X(l*.31+41,p*.31+7)-.5+.45*(X(l*.67+13,p*.67+29)-.5)))),u[o]>-9&&(i[o]=Math.max(i[o],u[o]-.045))}{let o=a[0],l=[];for(let p=1;p<o.length;p++){let[M,g]=o[p-1],[w,b]=o[p];Math.max(g,b)>7.9&&Math.min(g,b)<13.7&&l.push([M,g,w-M,b-g])}for(let p of f){let M=W+(p%E+.5)*S,g=$+(Math.floor(p/E)+.5)*S;if(g<7.9||g>13.7||M<9.2||M>11.8)continue;let w=9;for(let[N,y,z,F]of l){let T=Math.max(0,Math.min(1,((M-N)*z+(g-y)*F)/(z*z+F*F)));w=Math.min(w,Math.hypot(M-N-z*T,g-y-F*T))}let b=H(g,7.9,8.5)*(1-H(g,13.3,13.7));b>0&&(i[p]=Math.max(i[p],(.26+.025*Math.sin(g*5.1)-w)*b-(1-b)*9))}}Zt(a,(o,l,p,M)=>{i[o]=M?i[o]+(p-i[o])*M:Math.max(i[o],p)});let x=new Uint8Array(4*s);for(let o=0;o<s;o++)x[4*o]=t[2*o],x[4*o+1]=t[2*o+1],x[4*o+2]=Math.round(255*Math.max(0,Math.min(1,.5+i[o]/(2*ft)))),x[4*o+3]=r[o];return x}function Zt(t,a){let s=(m,i,c,v,f)=>{for(let r=Math.ceil(Q(c));r<=Q(v);r++)for(let u=Math.ceil(J(m));u<=J(i);u++)f(r*E+u,W+(u+.5)*S,$+(r+.5)*S)};s(.9,4.6,-2.8,.1,(m,i,c)=>{let v=.6436*i-.7654*(c+1)-2.23,f=.7654*i+.6436*(c+1);if(f<1.02||f>3)return;let r=Math.min(.67-.33*H(f,1.36,2.45)+.035*Math.sin(5.3*f+(v<0?1.2:4))-Math.abs(v),2.95-f);r>-.3&&a(m,H(r,-.16,.16),r,0)});let e=t[2],d=0,n=e.reduce((m,[i,c],v)=>v?m+Math.hypot(i-e[v-1][0],c-e[v-1][1]):0,0),h=new Map;for(let m=1;m<e.length;m++){let[i,c]=e[m-1],v=Math.hypot(e[m][0]-i,e[m][1]-c),f=(e[m][0]-i)/v,r=(e[m][1]-c)/v;d+v>n-4.2&&s(Math.min(i,i+v*f)-1.1,Math.max(i,i+v*f)+1.1,Math.min(c,c+v*r)-1.1,Math.max(c,c+v*r)+1.1,(u,_,x)=>{let o=_-i,l=x-c,p=Math.max(0,Math.min(v,o*f+l*r)),M=Math.hypot(o-p*f,l-p*r),g=h.get(u);M<1.1&&!(g&&g[0]<=M)&&h.set(u,[M,d+p,l*f-o*r])}),d+=v}for(let[m,[i,c,v]]of h){let f=H(c,n-4,n-3);if(f>0){let r=.37+.03*Math.sin(2.1*c)+.02*Math.sin(5.3*c+(v<0?1:3))-i;a(m,f*H(r,-.16,.16),r,f)}}}var _e=(t,a)=>(.245+.055*Math.sin(t*.9+1)+.02*Math.sin(t*2.7))*(1-.54*H(t,a-10,a-3.6));function ge(t){let a=new Float32Array(E*q).fill(B*B),s=new Uint8Array(E*q),e=new Float32Array(E*q).fill(-10),d=new Float32Array(2*E*q);for(let[n,h]of t.entries()){let m=0,i=h.reduce((c,[v,f],r)=>r?c+Math.hypot(v-h[r-1][0],f-h[r-1][1]):0,0);for(let c=1;c<h.length;c++){let[v,f]=h[c-1],r=Math.hypot(h[c][0]-v,h[c][1]-f),u=(h[c][0]-v)/r,_=(h[c][1]-f)/r,x=v+r*u,o=f+r*_,l=[u*u-_*_,2*u*_],p=Math.max(0,Math.floor(J(Math.min(v,x)-B))),M=Math.min(E-1,Math.ceil(J(Math.max(v,x)+B))),g=Math.max(0,Math.floor(Q(Math.min(f,o)-B))),w=Math.min(q-1,Math.ceil(Q(Math.max(f,o)+B)));for(let b=g;b<=w;b++)for(let N=p,y=b*E+p;N<=M;N++,y++){let z=W+(N+.5)*S-v,F=$+(b+.5)*S-f,T=Math.max(0,Math.min(r,z*u+F*_)),k=(z-T*u)**2+(F-T*_)**2;if(k<B*B){let A=((1-k/(B*B))/(k+.03))**2*(n===1?H(m+T,.3,2.8):1);d[2*y]+=A*l[0],d[2*y+1]+=A*l[1]}if(k<a[y]){a[y]=k;let A=m+T;e[y]=n===1&&A>.9?_e(A,i)-Math.hypot(F*u-z*_-st(A,1),z*u+F*_-T+Math.max(0,A-i+2.6)):-10}}m+=r}}for(let n=0;n<s.length;n++)(d[2*n]||d[2*n+1])&&(s[n]=Math.round((.5*Math.atan2(d[2*n+1],d[2*n])/Math.PI+1)%1*255));return{ways:s,bench:e}}var Mt=(t,a,s)=>{let e=Math.imul(t,374761393)+Math.imul(a,668265263)+Math.imul(s,1274126177)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},rt=(t,a,s)=>{let e=Math.floor(t),d=Math.floor(a),n=t-e,h=a-d,m=n*n*(3-2*n),i=h*h*(3-2*h),c=(v,f,r)=>v+(f-v)*r;return c(c(Mt(e,d,s),Mt(e+1,d,s),m),c(Mt(e,d+1,s),Mt(e+1,d+1,s),m),i)};function Me(t,a){let s=.7*rt(.16*t+.077*a,.16*a-.077*t,1)+.22*rt(.61*t-.34*a,.61*a+.34*t,2)+.08*rt(.9*t+1.25*a,.9*a-1.25*t,3);return[Math.min(1,Math.max(0,(s-.5)*1.8+.5)),rt(.31*t-.2*a,.31*a+.2*t,4)]}var nt=[25.7,-.95,3.85],Xt=[[24.14,-1.56,.13],[24.47,-1.93,.1],[24.33,-1.27,.08],[24.66,-1.58,.07],[23.93,-1.97,.06],[23.72,.12,.1],[23.9,-.05,.08],[23.5,-.05,.06],[23.92,.31,.05],[25.02,1.02,.09],[24.86,.9,.07],[25.27,.86,.05]],Jt={r:nt[2]+.2+.12+.01,slope:1.7*(1-.62)-.01};function we(t,a){let s=t-nt[0],e=a-nt[1],d=(.8*s+.6*e)/1.9,n=.8*e-.6*s,h=Math.atan2(n,d),m=(u,_,x)=>x*Math.exp(-(((h-u)/_)**2)),i=nt[2]+.2*Math.sin(7*h+.4)+.12*Math.sin(13*h+2)-m(1.62,.2,1.05)-m(.72,.34,.85)-m(2.8,.22,.8),c=Math.hypot(d,n)-i,v=-1/0;for(let u=0;u<Xt.length;u++){let[_,x,o]=Xt[u],l=t-_,p=a-x;v=Math.max(v,o*(1+.18*Math.sin(3*Math.atan2(p,l)+2*u))-Math.hypot(l,p))}let f=Math.min(1,m(1.62,.2,1)+m(.72,.34,1)+m(2.8,.22,1)),r=1.7*(1-.62*f);return Math.max(r*c,.75*v)}function ye(t,a){let s=.866*t+.5*a,e=.866*a-.5*t,d=e+1.5*Math.sin(.13*s+.6)+.5*Math.sin(.41*s+.25*e),n=Math.round(d/8.4),h=Math.abs(d-8.4*n),m=Math.min(1.5,h-1.7-.62*Math.sin(.17*s+2.1*n+.9)),i=t-nt[0],c=a-nt[1],v=Math.hypot((.8*i+.6*c)/1.9,.8*c-.6*i)-Jt.r;return .5+.5*Math.max(-1.5,v>0&&Jt.slope*v>m+1e-6?m:Math.min(m,we(t,a)))}function be(t,a){let s=Math.min(1,Math.max(0,(ye(t,a)-.4)/.2));return s*s*(3-2*s)}var O=2.25;function Ve(t,a){return .215*(.7+.5*Me(t,a)[0])*(.85+.15*be(t,a))}var Ye=1.02,Qt=(t,a)=>.62*(rt(.23*t+.11*a,.23*a-.11*t,1)-.5)+.38*(rt(.61*t-.34*a,.61*a+.34*t,2)-.5);var so=_t.has("ground"),oe=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],ae=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],se=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function ke(t,{N:a,x0:s,z0:e,cw:d,ch:n}){let m=7.839999999999999;for(let i of[oe,se,ae])for(let c=1;c<i.length;c++){let[v,f]=i[c-1],[r,u]=i[c],_=r-v,x=u-f,o=_*_+x*x,l=Math.max(0,Math.floor((Math.min(v,r)-2.8-s)/d)),p=Math.min(a-1,Math.ceil((Math.max(v,r)+2.8-s)/d)),M=Math.max(0,Math.floor((Math.min(f,u)-2.8-e)/n)),g=Math.min(a-1,Math.ceil((Math.max(f,u)+2.8-e)/n));for(let w=M;w<=g;w++){let b=e+w*n-f;for(let N=l;N<=p;N++){let y=s+N*d-v,z=Math.max(0,Math.min(1,(y*_+b*x)/o)),F=y-z*_,T=b-z*x,k=F*F+T*T;if(k>=m)continue;let A=(w*a+N)*4;t[A]=Math.max(t[A],Math.round(255*(1-j(1.6,2.8,Math.sqrt(k)))))}}}}var j=(t,a,s)=>{let e=Math.min(Math.max((s-t)/(a-t),0),1);return e*e*(3-2*e)};function Ne(t,a){let s=Math.sin(t*127.1+a*311.7)*43758.5453;return s-Math.floor(s)}function Tt(t,a,s,e=0,d=0){let{N:n,x0:h,z0:m,cw:i,ch:c}=t;function v(_,x,o,l){let p=new Int32Array(n),M=new Float64Array(n),g=Math.floor(_*o+l);for(let w=0;w<n;w++){let b=(_+w*x)*o+l,N=Math.floor(b),y=b-N;p[w]=N-g,M[w]=y*y*(3-2*y)}return{first:g,index:p,weight:M,n:p[n-1]+2}}let f=v(h,i,a,e),r=v(m,c,s,d),u=new Float64Array(f.n*r.n);for(let _=0;_<r.n;_++)for(let x=0;x<f.n;x++)u[x+_*f.n]=Ne(f.first+x,r.first+_);return(_,x)=>{let o=f.index[_]+r.index[x]*f.n,l=f.weight[_],p=r.weight[x],M=u[o]*(1-l)+u[o+1]*l,g=u[o+f.n]*(1-l)+u[o+f.n+1]*l;return M*(1-p)+g*p}}var lt={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function te(t,a){let s=t-lt.x,e=a-lt.z,[d,n]=lt.turn,h=-(s*.866+e*.5)/Math.max(Math.hypot(s,e),.01);if(h<=0)return 0;let m=Math.hypot(Math.max(Math.abs(s*d-e*n)-lt.half[0],0),Math.max(Math.abs(s*n+e*d)-lt.half[1],0));return j(0,.5,h)*(1-j(6,14,m))}function ze({N:t,cw:a,ch:s,h:e},d,n,h){let m=(a+s)*.25,i=Math.max(a,s);for(let c=0,v=0;c<t;c++)for(let f=0;f<t;f++,v++){let r=h[v]-n[v],u=Math.abs(r),_=r-Math.sign(r)*Math.min(m,u*.5);if(u<2*i&&f>0&&f<t-1&&c>0&&c<t-1){let x=(e[v+1]-e[v-1])/(2*a),o=(e[v+t]-e[v-t])/(2*s),l=Math.sqrt(x*x+o*o);if(l>.001){let p=Math.max(-u,Math.min(u,(d-e[v])/l));_+=(p-_)*(1-j(i,2*i,u))}}h[v]=Math.max(-8,Math.min(8,_))}return h}function ro(t,a=.02,s={}){let{N:e,x0:d,z0:n,cw:h,ch:m,h:i}=t,c=Math.hypot(h,m),v=T=>{let k=new Float32Array(e*e);for(let A=0;A<e*e;A++)k[A]=T(A)?1e9:0;for(let A=0;A<e;A++)for(let D=0;D<e;D++){let R=A*e+D;if(!k[R])continue;let L=k[R];D>0&&(L=Math.min(L,k[R-1]+h)),A>0&&(L=Math.min(L,k[R-e]+m),D>0&&(L=Math.min(L,k[R-e-1]+c)),D<e-1&&(L=Math.min(L,k[R-e+1]+c))),k[R]=L}for(let A=e-1;A>=0;A--)for(let D=e-1;D>=0;D--){let R=A*e+D;if(!k[R])continue;let L=k[R];D<e-1&&(L=Math.min(L,k[R+1]+h)),A<e-1&&(L=Math.min(L,k[R+e]+m),D<e-1&&(L=Math.min(L,k[R+e+1]+c)),D>0&&(L=Math.min(L,k[R+e-1]+c))),k[R]=L}return k},f=v(T=>i[T]>a),r=v(T=>!(i[T]>a)),u=ze(t,a,f,r),_=new Uint8Array(e*e*4);ke(_,t);let x=Tt(t,.075,.15,1.3,2.1),o=Tt(t,.17,.3,5,9),l=_t.has("band")?Tt(t,.3,.3):null,p=Math.max(1,Math.round(1.12/h)),M=Math.max(1,Math.round(.65/m)),g=e+p,w=new Float32Array(g*(e+M)).fill(9),b=(T,k)=>{let A=k*g+T;return w[A]<9?w[A]:w[A]=Qt(d+T*h,n+k*m)},N=(T,k)=>Math.max(-.17,Math.min(.12,.95*(b(T,k)-b(T+p,k+M))+.18*b(T,k)));for(let T=0;T<e;T++)for(let k=0;k<e;k++){let A=T*e+k,D=d+k*h,R=n+T*m,L=Math.max(k-1,0),I=Math.min(k+1,e-1),et=Math.max(T-1,0),V=Math.min(T+1,e-1),Y=(i[T*e+I]-i[T*e+L])/((I-L)*h),ot=(i[V*e+k]-i[et*e+k])/((V-et)*m),yt=Math.sqrt(Y*Y+1+ot*ot),Z=(-Y*.84+.242-ot*.485)/yt,P=Math.min(Math.max(1+.85*(Z/.242-1),.75),1.3);P=1+(P-1)*(1-te(D,R));let at=.62*(x(k,T)-.5)+.38*(o(k,T)-.5);if(at=Math.tanh(4*at)*.5,P*=1+.3*at,f[A]&&(P*=(1.08-.23*j(2.5,9,f[A]))*(1+N(k,T)*(1-te(D,R)))),l){let dt=Math.hypot(15.3,5.4),Et=((D-11.5)*15.3+(R- -7.7)*5.4)/(dt*dt),ne=-5.4/dt,ce=15.3/dt,St=(D-11.5)*ne+(R- -7.7)*ce+2.5*(l(k,T)-.5),ie=j(-1,1.5,St)*(1-j(4,14,St))*j(-.1,.1,Et)*(1-j(.92,1.12,Et));P*=1-.52*ie}let bt=Math.min(1,Math.max(0,.5+(P-1)/.84));_[A*4+1]=Math.round(Math.min(f[A]/6,1)*255),_[A*4+2]=Math.round(bt*255),_[A*4+3]=Math.round((.5+u[A]/16)*255)}let y=new pt(_,e,e,ht,kt);y.magFilter=it,y.minFilter=it,y.generateMipmaps=!1,y.wrapS=y.wrapT=Dt,y.flipY=!1,y.needsUpdate=!0;let z=new K(d-.5*h,n-.5*m,e*h,e*m),F=Yt([Te,Ae,Fe]);return{tex:y,wear:F,uniforms:{uTurf:{value:null},uLateSun:Ht,uHourAt:qt,uSodTile:Nt,uBedTile:Gt.bed,uTread:{value:F.texture},uTreadFrame:{value:F.frame},uWalkStones:{value:null},uWalkStoneBox:{value:new K(0,0,1,1)},uTreeFoot:{value:new vt(s.trunk?.[0]??-1e3,s.trunk?.[2]??-1e3)},uStoneFrame:{value:new K},uStoneHalf:{value:new vt},uHomeFrame:{value:new K},uHomeHalf:{value:new vt},uGround:{value:y},uGroundBox:{value:z}}}}function Ft(t){let a=[];for(let s=0;s+1<t.length;s++){let e=t[Math.max(s-1,0)],d=t[s],n=t[s+1],h=t[Math.min(s+2,t.length-1)],m=Math.max(1,Math.ceil(Math.hypot(n[0]-d[0],n[1]-d[1])/.8));for(let i=0;i<m;i++){let c=i/m,v=c*c,f=v*c;a.push([0,1].map(r=>.5*(2*d[r]+(-e[r]+n[r])*c+(2*e[r]-5*d[r]+4*n[r]-h[r])*v+(-e[r]+3*d[r]-3*n[r]+h[r])*f)))}}return a.push(t[t.length-1]),a}var Te=Ft(oe),Ae=Ft(se),Fe=Ft(ae),no=Pt,Ee={x:[3.04,6.36],z:[.8,1.62]},Se={x:[.44,1.3],z:[.8,1.35]},ee=({x:t,z:a})=>`min(min(h_.x-(${t[0].toFixed(2)}),${t[1].toFixed(2)}-h_.x),min(${a[1].toFixed(2)}-h_.y,h_.y-${(a[0]-.4).toFixed(2)}))`,co=Bt+`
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


float bedLine(vec2 p){ vec2 h_=vec2(.6436*p.x-.7654*(p.y+1.),.7654*p.x+.6436*(p.y+1.)); return max(${ee(Ee)},${ee(Se)})-(.08+.05*(gpNoise(h_*4.7+19.)-.5)+.025*(gpNoise(h_*13.+3.)-.5)); }
float bedBand(vec2 p,float b){ return b-(.13+.05*(gpNoise(p*9.3+27.)-.5)); }
vec3 bedEarth(vec3 c,vec2 p){ float b_=bedLine(p); if(b_<-.05)return c;
  float l_=dot(c,vec3(.2126,.7152,.0722)), cr_=gpNoise(p*52.+5.)*.6+.4*gpNoise(p*130.+9.), cl_=smoothstep(.58,.78,gpNoise(p*27.+41.))*gpNoise(p*71.+2.);
  float in_=smoothstep(-.026,.006,b_+.022*(cr_-.5))*(1.-.40*smoothstep(-.012,.04,bedBand(p,b_)+.02*(cr_-.5)));
  return mix(c,l_*vec3(1.36,.88,.58)*(.40+.52*cr_)*(1.+1.1*cl_),in_); }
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

float turfAloft(vec2 p,float y){ vec2 out_=max(abs(cameraPosition.xz-uGroundBox.xy-.5*uGroundBox.zw)-.5*uGroundBox.zw,0.); float eye=cameraPosition.y-texture2D(uTurf,(cameraPosition.xz-uGroundBox.xy)/uGroundBox.zw).r, r=(cameraPosition.y-y)/max(distance(cameraPosition,vec3(p.x,y,p.y)),.01); return smoothstep(1.85,4.2,eye)*mix(mix(.30,1.,smoothstep(4.2,8.5,eye)),1.,smoothstep(.25,.80,r))*mix(1.,mix(.78,1.,smoothstep(4.2,7.5,eye)),smoothstep(.55,.95,r))*(1.-smoothstep(8.,40.,length(out_))); }


uniform sampler2D uSodTile;
vec2 sod(vec2 p,float w){


  float leaf_=1.-smoothstep(.009,.032,w), dabs_=smoothstep(.007,.016,w)*(1.-smoothstep(.026,.10,w)), lod=log2(max(w,1e-5)*${(.52*1024/xt).toFixed(1)}); vec2 got=vec2(0.);
  if(leaf_>.01){
    vec3 a=textureLod(uSodTile,vec2(${Math.sin(O).toFixed(4)}*p.x-(${Math.cos(O).toFixed(4)})*p.y,${Math.cos(O).toFixed(4)}*p.x+${Math.sin(O).toFixed(4)}*p.y)/${xt.toFixed(2)},lod).rgb;
    got=leaf_*(a.rb-vec2(${zt.toFixed(3)},.5));
  }
  if(dabs_>.01){ float bend=gpNoise(p*.31+4.), some=smoothstep(.26,.60,gpNoise(p*.62+vec2(23.,7.))); vec2 b=p+1.9*(bend-.5)*vec2(${Math.sin(O+.3).toFixed(4)},${(-Math.cos(O+.3)).toFixed(4)});
    got.x+=.80*dabs_*(.35+.65*some)*(textureLod(uSodTile,vec2(${Math.sin(O+.3).toFixed(4)}*b.x-(${Math.cos(O+.3).toFixed(4)})*b.y,${Math.cos(O+.3).toFixed(4)}*b.x+${Math.sin(O+.3).toFixed(4)}*b.y)/${(xt*4.3).toFixed(2)}+.11,lod-2.1).r-${zt.toFixed(3)}); }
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
  leaf.x*=1.-.80*turfAloft(p,lawn.r);

  leaf.x*=1.+mix(1.25,.62,close_)*day_;
  leaf.x*=1.-.72*standing(p)*smoothstep(.10,.50,lawn.g)*(1.-smoothstep(.45,.80,worn))*(1.-smoothstep(.10,.34,w));
  vec3 brush=1.+leaf.x*mix(vec3(1.55,1.30,.92),vec3(1.75,1.35,.70),m)+leaf.y*vec3(.10,.02,-.10);
  return c*mix(vec3(1.),mix(vec3(.33,.53,.50),vec3(1.33,1.39,.88)*mix(1.,.77,day_),m)*turfSecond(p,m)*turfAir(p,m)*max(brush,.12),k);
}
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  vec4 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw);
  float aloft_=turfAloft(p,lawn.r);
  c=poolSun(c,greenSun(p)*(1.-smoothstep(.10,.40,worn)));
  c=turfMasses(c,p,worn,pixel,lawn);
  float under=.90*smoothstep(-.45,.25,lawn.g)*smoothstep(.045,.20,lawn.r)*mix(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)),1.,.84*(1.-smoothstep(.045,.160,pixel)))*(1.-.72*smoothstep(.06,.34,worn))*(1.-.65*aloft_);
  c*=mix(vec3(1.),mix(mix(vec3(.46,.54,.50),vec3(.38,.47,.45),TURF_THIN),vec3(.58,.63,.60),smoothstep(.004,.010,pixel)),(1.-.72*smoothstep(.50,.80,length((p-vec2(14.,-1.))*vec2(.0357,.0588))))*standing(p)*mix(.85,1.,TURF_THIN)*smoothstep(-.12,.08,lawn.g)*(1.-smoothstep(.0095,.026,pixel))*(1.-smoothstep(.02,.20,worn))*(1.-aloft_));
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
  if(by_>.01){ float mid_=by_*smoothstep(.04,.11,in_); vec2 l=walkSweep(p+.07,1.30,71.,hair,px), n=walkSweep(p+vec2(.71,.58),1.17,23.,hair,px); c*=mix(vec3(1.),l.y>.30?vec3(1.12,1.12,1.10):vec3(.94,.925,.925),l.x*mid_); c*=mix(vec3(1.),n.y>.40?vec3(1.11,1.11,1.09):vec3(.945,.93,.93),n.x*mid_); }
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
#define SAND_DAY vec3(.525,.449,.328)
#endif
vec3 earthLate(vec3 e,vec2 p,float bleach){ float patch_=gpNoise(p*.95+vec2(17.,5.))+.35*(gpNoise(p*2.7+33.)-.5);
  vec3 warm=vec3(.88,.71,.60)*mix(vec3(.86,.83,.84),vec3(1.08,1.07,1.04),smoothstep(.30,.72,patch_));

  float low_=smoothstep(.04,.12,uHourAt)*(1.-smoothstep(.26,.32,uHourAt))+smoothstep(.70,.78,uHourAt)*(1.-smoothstep(.90,.96,uHourAt));
  vec3 own=e*mix(warm,vec3(1.),smoothstep(58.,86.,distance(cameraPosition.xz,p)));

  own=mix(own,vec3(.70,.575,.375)*(.78+.44*clamp(dot(e,vec3(.30,.55,.15))/.48,0.,1.4)),bleach*(1.-.55*(1.-smoothstep(.30,.72,patch_))));
  own=mix(own,vec3(dot(own,vec3(.30,.55,.15)))*vec3(1.04,.96,1.02),.48*low_)*(1.-low_*(.12+.10*(1.-smoothstep(.30,.72,patch_))));

  { float big_=gpNoise(p*.21+vec2(5.,29.)), l_=clamp(dot(e,vec3(.30,.55,.15))/.50,.30,1.5); float dmp_=smoothstep(.62,.90,gpNoise(p*.62+vec2(41.,3.))+.30*(gpNoise(p*1.9+8.)-.5)); vec3 sandAt_=mix(vec3(.40,.33,.19),SAND_DAY,max(byDay(),.5*smoothstep(.04,.10,uHourAt)*(1.-smoothstep(.17,.24,uHourAt))));
    own=mix(own,sandAt_*(.93+.12*big_)*mix(vec3(1.),vec3(.88,.85,.81),.55*dmp_)*min(pow(l_,mix(.10,l_<1.?.12:.30,byDay())),1.10),1.);
  }
  own=mix(own,vec3(dot(own,vec3(.30,.55,.15)))*vec3(1.04,.96,1.02),.48*low_)*(1.-low_*(.12+.10*(1.-smoothstep(.30,.72,patch_))));

  own*=mix(vec3(1.),vec3(1.12,1.02,.84),earthSun*smoothstep(.06,.11,uHourAt)*(1.-smoothstep(.19,.25,uHourAt)));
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


  { float rag_=smoothstep(.007,.020,px); if(rag_>.0){ edge+=rag_*(.085*(gpNoise(p*8.1+31.)-.5)+.045*(gpNoise(p*19.3+7.)-.5)+.05*(gpNoise(p*2.9+53.)-.5));

    vec2 q_=(p-uTreadFrame.xy)/uTreadFrame.zw, e_=vec2(.05)/uTreadFrame.zw; float b_=texture2D(uTread,q_).b; vec2 g_=vec2(texture2D(uTread,q_+vec2(e_.x,0.)).b-b_,texture2D(uTread,q_+vec2(0.,e_.y)).b-b_), n_=g_/max(length(g_),1e-6);
    float al_=dot(p,vec2(-n_.y,n_.x)), tip_=gpNoise(vec2(al_*mix(31.,17.,smoothstep(.012,.030,px)),dot(p,n_)*2.+7.))*(.55+.45*gpNoise(p*4.3+11.));
    edge-=rag_*.11*tip_*tip_; } }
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
  bare_*=mix(1.,mix(.94,1.04,smoothstep(.02,.24,edge+.06*(gpNoise(p*.9+3.)-.5))),WORN_TRAIL*byDay());
  bare_*=mix(vec3(1.),vec3(.80,.77,.74),.70*byDay()*smoothstep(.80,.98,press_));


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
      float st_=(1.-smoothstep(.62,1.,d_))*sunk_, up_=clamp(dot(o_/r_,vec2(-.55,-.65)),-1.,1.), sh_=(1.-smoothstep(.55,1.08,length((o_-vec2(.24,.20)*r_)/r_)))*(1.-st_);
      vec3 tone_=mix(bare_*vec3(1.02,1.04,1.10),vec3(.70,.68,.64),fract(h_.y*7.7)<.25?.70:.40)*(.84+.40*up_)*mix(.82,1.,smoothstep(-.20,.60,up_+.4*(1.-d_)));
      bare_=mix(bare_,bare_*.80,.62*sh_*nigh_);
      bare_=mix(bare_,tone_,st_*nigh_); } } }



  { float d_=byDay(), cl2_=1.-smoothstep(.008,.022,px), band_=1.-smoothstep(.015,.085,edge+.025*(gpNoise(p*7.+3.)-.5)), mid3_=smoothstep(.13,.30,edge+.07*(gpNoise(p*1.2+19.)-.5));
    bare_*=mix(vec3(1.),vec3(1.055,1.050,1.035),.85*d_*mid3_);
    bare_*=mix(1.,.90+.10*smoothstep(.35,.65,gpNoise(p*14.+7.)),d_*band_*cl2_);
    if(cl2_*band_*d_>.01){ for(int k2=0;k2<2;k2++){ float sz2=k2==0?.045:.085; vec2 c2=floor(p/sz2), q2=p/sz2-c2; vec3 h2=pathLots(c2+float(211+k2*37)); if(h2.z>(k2==0?.75:.45)*band_)continue;
      vec2 o2=q2-(.25+.5*h2.xy); float r2=k2==0?.14+.16*fract(h2.z*9.1):.16+.12*fract(h2.z*4.3), d2=length(o2*vec2(1.,1.2+.4*fract(h2.x*5.3)))/r2*(1.+.35*(gpNoise((q2+c2)*7.+h2.xy*13.)-.5));
      float body2=1.-smoothstep(.70,1.,d2), top2=clamp(dot(o2/r2,vec2(-.60,-.62)),-1.,1.), sh2=(1.-smoothstep(.75,1.25,length((o2-vec2(.30,.22)*r2)/r2)))*(1.-body2);
      bare_=mix(bare_,bare_*.74,.65*sh2*cl2_); bare_=mix(bare_,bare_*vec3(.96,.93,.90)*mix(.66,1.12,smoothstep(-.4,.6,top2)),body2*cl2_); } }
    float g3=smoothstep(.74,.86,gpNoise(p*vec2(83.,79.))+.25*(gpNoise(p*11.)-.5)+.12*band_-.10*mid3_)*(1.-smoothstep(.004,.012,px))*d_;
    bare_*=mix(vec3(1.),gpNoise(p*47.+3.)>.5?vec3(1.12,1.11,1.08):vec3(.74,.73,.75),.70*g3); }
  { float sc_=WORN_TRAIL*byDay()*(1.-smoothstep(.0,.10,edge))*smoothstep(.55,.80,gpNoise(p*vec2(23.,19.))+.35*(gpNoise(p*61.)-.5))*(1.-smoothstep(.016,.040,px)); bare_=mix(bare_,turf,.45*sc_); }
  return mix(turf,bare_,soil);
}
float dirtSkin(vec2 p){ return .66*gpNoise(p*vec2(1.7,2.1))+.34*gpNoise(p*4.9+5.); }
vec3 groundDirt(vec3 c,vec2 xz,float footprint){
  c=bedEarth(c,xz);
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
`,C=.05,mt=.4,At=.2;function io(t){let s=Math.min(...t.map(c=>c.x))-.5,e=Math.min(...t.map(c=>c.z))-.5,d=Math.ceil((Math.max(...t.map(c=>c.x))+.5-s)/C),n=Math.ceil((Math.max(...t.map(c=>c.z))+.5-e)/C),h=new Uint8Array(d*n*4),m=mt-.001;for(let c of t){let v=Math.min(At,c.reach??c.r*1.3),f=Math.max(0,Math.floor((c.x-m-s)/C)),r=Math.min(d-1,Math.floor((c.x+m-s)/C)),u=Math.max(0,Math.floor((c.z-m-e)/C)),_=Math.min(n-1,Math.floor((c.z+m-e)/C));for(let x=u;x<=_;x++)for(let o=f;o<=r;o++){let l=s+(o+.5)*C,p=e+(x+.5)*C,M=c.x-l,g=c.z-p;if(Math.abs(M)>m||Math.abs(g)>m)continue;let w=(x*d+o)*4,b=(y,z)=>y-z-(y<.036?.5:0),N=b(Math.hypot(M,g),v);if(h[w+2]){let y=(h[w]/255*2-1)*mt,z=(h[w+1]/255*2-1)*mt;if(b(Math.hypot(y,z),h[w+2]/255*At)<=N)continue}h[w]=Math.round((M/mt*.5+.5)*255),h[w+1]=Math.round((g/mt*.5+.5)*255),h[w+2]=Math.max(1,Math.min(255,Math.ceil(v/At*255))),h[w+3]=255}}let i=new pt(h,d,n,ht,kt);return i.magFilter=i.minFilter=Lt,i.generateMipmaps=!1,i.flipY=!1,i.needsUpdate=!0,i.name="walk-stones",{texture:i,box:new K(s,e,d*C,n*C)}}var{abs:ct,min:G,max:tt,sqrt:re}=Math,De={x:2.229,z:1.014,w:1.4,d:.62},wt=De;function U(t,a,s,e){let d=tt(ct(t)-s,0),n=tt(ct(a)-e,0);return re(d*d+n*n)}function Le(t,a){let{x:[s,e],z:[d,n]}=$t,h=U(t-(s+e)*.5,a-(d+n)*.5,(e-s)*.5,(n-d)*.5),m=U(t-wt.x,a-wt.z,wt.w*.5+.045,wt.d*.5+.048),i=U(t-1.466,a+8.19,.94,.54),c=.02+U(t-1.466,a+8.395,.918,.295),v=G(ct(t+1.921),ct(t-5.838)),f=.074+U(v,a-.927,.524,.208);return G(h,m,i,c,f)}function Re(t,a,s,e){if(!e||t<-9||t>-2||s<-11||s>-5)return 0;let d=e[0]*t+e[8]*s+e[12]-1.466,n=e[2]*t+e[10]*s+e[14]+8.38,h=G(1,U(d,n,1.04,.485)/.53);return G(0,.026-(a+e[13]))*(1-h*h*(3-2*h))}function lo(t,a,s,e,d,n,h,m){if(a>=.6)return Re(t,a,s,e);let i=d(t,s);if(i>=.25)return 0;let c=i-a,v=G(1,(.25-i)/.1),f=v*v*(3-2*v);if(n){let r=1-.54*f;for(let u=h;u<h+2;u++){let _=n.getX(u),x=n.getZ(u),o=n.getY(u);(_*m.x)**2+(x*m.z)**2>.11**2||n.setXYZ(u,_*r,o+G(0,-.016/m.y-o)*f,x*r)}}return(c-tt(.012,G(.023,c)))*f}function He(t,a,s,e){let d=1/0;if(s&&t>-16&&t<14&&a>-19&&a<14&&(d=Le(s[0]*t+s[8]*a+s[12],s[2]*t+s[10]*a+s[14])),a>6&&a<22&&t>4&&t<17&&(d=G(d,.96*tt(0,It(t,a)))),a<-10&&t<0&&t>-17){let n=t+7.86,h=a+19.78;d=G(d,U(.849*n+.529*h,.529*n-.849*h,.622,2.778))}if(t>18&&t<35&&a>-10&&a<6){let n=t-26.71,h=a+2.185,m=ct(.788*n+.6157*h),i=ct(.6157*n-.788*h);d=G(d,U(m-.882,i-.338,.112,.111),.249+U(m,i,.954,.37))}if(t>2&&t<21&&a>-15&&a<0&&(d=G(d,U(t-8.956,a+8.255,.109,.105),U(t-14.102,a+7.162,.109,.105))),e&&t>34){let n=t-e.x,h=a-e.z;d=G(d,U(n,h,.27,.75),U(n-e.rug.f,h-e.rug.r,e.rug.halfF+.03,e.rug.halfR+.03),U(n-e.creel.f,h-e.creel.r,.34,.34))}return d}function qe(t,a){return .5+.31*Math.sin(2.32*t+2.83*a+.41*Math.sin(1.1*a-.3*t))+.19*Math.sin(4.17*t-5.16*a)}function mo(t,a,s,e,d){let n=t.attributes.position,h=t.attributes._height??t.attributes._height4,m=e?.tex?.image,i=e?.uniforms.uGroundBox.value,c=m?.data,v=m?.width,f=m?.height,r=a.x,u=a.z;return(_,x,o,l,p,M=0)=>{let g=He(_,o,s,d),w=1/0;if(c&&x<.6){let A=(_-i.x)*v/i.z-1,D=(o-i.y)*f/i.w-1,R=Math.floor(A),L=Math.floor(D),I=A-R,et=D-L;if(R>=0&&R<v-1&&L>=0&&L<f-1){let V=4*(R+L*v)+3,Y=V+4*v,ot=c[V]+(c[V+4]-c[V])*I,yt=c[Y]+(c[Y+4]-c[Y])*I,Z=8-(ot+(yt-ot)*et)*(16/255);if(Z<2.3){if(Z<.044)return 0;let P=Ut(_,o),at=qe(_,o),bt=.075+.403*P-(.6-.36*P)*at,ut=Z-bt;if(ut<.133)return 0;g=G(g,ut*(.85+.15*G(1,ut/.75))),w=.22+.205*at+.54*Z}else g=G(g,Z)}}if(g<.035)return 0;if(g>5.84||(g-.39)*M>.68)return 32767;let b=0,N=0;for(let A=l;A<l+p;A++){let D=n.getX(A)*r,R=n.getZ(A)*u;b=tt(b,D*D+R*R),N=tt(N,h.getX(A))}let y=re(b),z=.367*N,F=g-.022,T=y+z,k=F<T?F/T:(F-z)/tt(1e-4,y);return w<1/0&&(N>w&&(k=G(k,w/N)),N*G(1,k)<.115)||k<.081?0:G(32767,Math.floor(k*(32767/8)))}}export{Ie as a,_t as b,st as c,jt as d,Yt as e,ft as f,X as g,Me as h,ye as i,be as j,O as k,Ve as l,Ye as m,so as n,ro as o,Te as p,Ae as q,Fe as r,no as s,Ee as t,Se as u,co as v,C as w,mt as x,At as y,io as z,De as A,Re as B,lo as C,He as D,qe as E,mo as F};
