import{a as Ei,b as Tc,c as Eu,d as Rc,e as _u,f as Co,g as Mn,h as zu,i as ku,j as Tu,k as Au}from"./chunk-N2VNEKLB.js";import{a as Zf,c as Qf,d as Mu,e as Pu,g as Iu}from"./chunk-YY37LU4E.js";import{b as xd,c as gd}from"./chunk-AAEIPFEF.js";import{a as Li,b as Lc,c as Ru}from"./chunk-GXFXNJZB.js";import{a as ou,b as xo,d as Lu,e as Hu,f as ma,g as Du,h as Bu,i as Wu,j as Nu,k as Cu,l as or,m as En,n as _n,o as Hc,p as Ou,q as pa,r as Fu,s as qu}from"./chunk-TVDCDIBO.js";import{a as If,b as Gf,c as Uf,d as Vf,e as $f,f as jf,g as Kf,h as Xf,i as Yf,j as fa,k as as,l as iu,m as cu,n as lu,o as du,p as mu,q as pu,r as zi,s as ki,v as hu,x as bu,y as Su}from"./chunk-MWITUXPY.js";import{b as vu,e as xu,f as Qe,g as gu,h as yu,i as Ti,j as wu}from"./chunk-CKWHSMU4.js";import{A as Zu,B as Wc,C as Qu,D as Ju,E as ed,F as Pi,I as td,M as od,N as nd,O as rd,Q as ad,S as ha,T as vd,U as Nc,V as Fi,W as Cc,a as ut,b as nu,c as ru,d as tr,e as ua,f as da,g as Ai,i as Ri,j as Hi,k as Gu,l as Uu,m as Di,n as Bi,o as Vu,p as Wi,q as zn,r as Dc,s as $u,t as Bc,u as Ni,v as Ci,w as ju,x as Ku,y as Xu,z as Yu}from"./chunk-ORSCAXDW.js";import{b as sd,d as id,f as Oi,g as cd,h as ld,i as fd,j as ud,k as dd,l as md,m as pd,n as hd}from"./chunk-VKGYSRG6.js";import{b as er,c as Jo,d as Mi}from"./chunk-Y4SVL2SA.js";import{a as Ne,b as Et,c as ia}from"./chunk-YXEPBY2X.js";import{a as Sn,b as bi,c as au,d as kc,e as No,f as gt,g as su,h as Qo}from"./chunk-JJUJDVXS.js";import"./chunk-5IDW2WSM.js";import{a as Ft,b as _i,c as ss,d as Ac,e as fu,f as uu}from"./chunk-3U6JVE7L.js";import{a as Ut,d as ca}from"./chunk-GTVTSKTJ.js";import{a as la,b as rs,c as Jf,d as Si,e as eu,f as tu}from"./chunk-TZBA7WIT.js";import{$a as Df,A as na,Aa as Ve,B as gf,Ba as Oe,C as yf,Ca as _e,D as Qn,E as ra,Ea as zf,Fa as ft,Fb as Cf,G as wf,Ga as xi,Gb as Pf,Ha as kf,Ia as Ot,Ja as Wo,Jb as Of,La as Tf,Lb as Ff,M as bf,Ma as gi,Na as yi,Oa as wn,Ob as qf,Pa as Af,Qa as Rf,Qb as Le,Ra as bn,Sa as Lf,Ta as ns,W as hi,X as Sf,Xa as Jn,Y as Zo,Za as Hf,ab as Bf,ba as vi,c as ff,ca as zc,e as uf,ea as _o,fa as Ae,g as je,ga as Mf,gb as Wf,i as df,ja as ct,jb as Nf,k as mf,ka as aa,m as pf,ma as Mt,na as K,nb as wi,o as hf,oa as Ze,pa as yn,q as vf,qa as Ef,r as xf,ra as Ee,s as pi,ta as sa,u as ta,ua as Pe,wa as lt,x as vo,xa as os,ya as ge,z as oa,za as _f}from"./chunk-XK5EEZDS.js";import"./chunk-WOT6VMZA.js";var{sin:va,cos:is,abs:dx,PI:yd}=Math,cs={x:1.466,y:2.511,z:-8.026,pitch:.36},Pc={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function wd(){let e=ia({lod:!0}),t=5260085,o=8743241;function n(r,i,m,f,p,c,d,u=0){let l=[];for(let v of[-1,1])for(let E of[-1,1])for(let w of[-1,1]){let b=E*p*.5,y=w*c*.5;l.push(Ne(r+v*f*.5,i+b*is(u)-y*va(u),m+y*is(u)+b*va(u)))}function x(v,E,w,b,y){let g=e.point(l[v],d,y),M=e.point(l[E],d,y);e.face(g,M,e.point(l[w],d,y),e.point(l[b],d,y))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let r of If)for(let i of[-1,1]){let m=r+i*Gf,f=Kf(m);for(let p=0;p<5;p++){let[c,d]=Xf(m,p),u=f+c,l=Vf+d-c;n(m+(p-2)*Uf,u+l*.5,$f+.0305,.097,l,.061,a[(p+(i===1?2:0))%5])}for(let p of jf){let c=f+p;n(m,c,-7.901,.5,.079,.039,7633766),n(m,c+.038,-7.926,.5,.009,.009,10921346),n(m-i*.117,c,-7.926,.31,.028,.011,t),e.tube(Ne(m-i*.267,c-.038,-7.92),Ne(m-i*.267,c+.038,-7.92),.014,.014,t,7);for(let d of[0,.19])e.blob(m-i*d,c,-7.935,.01,.01,.005,10059869,0,4)}}let s=cs.x;for(let r of[-1,1]){let i=s+.643*r;n(i,2.33,-7.837,.063,.394,.081,6902584),n(i,2.449,-8.046,.058,.062,.47,8020550,-cs.pitch),n(i,2.321,-8.036,.064,.063,.428,o,.56)}for(let r=0;r<10;r++){let i=s+(r-4.5)*.165,m=.011*is(r*1.35)-.016*va(r*yd/9);n(i,cs.y+m*.4,cs.z,.163,.044,.598+.016*va(r*3),[8744275,9599835,9008734][r%3],-cs.pitch)}n(s,2.373,-8.289,1.683,.079,.054,7757896),n(s,2.417,-8.302,1.695,.019,.058,10127725);for(let r of Pc.x){n(r,.706,-7.806,.062,.3,.052,6046258),n(r,.836,-7.964,.056,.04,.3,6703670);let i=7,m=.021,f=[];for(let p=0;p<=i;p++){let c=p/i*yd/2,d=.232,u=.594+d*va(c),l=-7.826-.25*(1-is(c)),x=Ne(0,.25*va(c),d*is(c)).normalize(),v=.019+.007*dx(2*p/i-1);f.push([-1,1].map(E=>[-1,1].map(w=>Ne(r+w*m,u+E*v*x.y,l+E*v*x.z))))}for(let p=0;p<i;p++){let[c,d]=[f[p],f[p+1]],u=6440757,l=.62+.4*p/i,x=(v,E,w,b,y)=>e.face(e.point(v,u,y),e.point(E,u,y),e.point(w,u,y),e.point(b,u,y));x(c[0][0],c[0][1],d[0][0],d[0][1],1.25-l*.5),x(c[1][1],c[1][0],d[1][1],d[1][0],l),x(c[0][1],c[1][1],d[0][1],d[1][1],.88),x(c[1][0],c[0][0],d[1][0],d[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var qi=1e-4,kn=48;function bd(e,t,o=[]){let n=new Int16Array(e*4);for(let r=0;r<e;r++)n[r*4+3]=1;let a=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:r},i)=>r.forEach((m,f)=>{a[m]=i,s[m]=f})),t.forEach(({ids:r,at:i},m)=>{let f=r.map(i),p=0,c=0;for(let[M,_]of f)p=Math.max(p,M),c=Math.max(c,_);let d=new Float32Array(kn).fill(-1),u=new Float32Array(kn).fill(9),l=new Float32Array(kn).fill(-9),x=(M,_)=>Math.min(kn-1,Math.max(0,Math.floor(M/_*kn))),v=(M,_)=>{let h=x(M,p),z=x(_,c);d[h]=Math.max(d[h],_),u[z]=Math.min(u[z],M),l[z]=Math.max(l[z],M)};for(let[M,_]of f)v(M,_);for(let M=0;M<o.length;M++){let _=o[M],h=o[M%3===2?M-2:M+1];if(_>h||a[_]!==m||a[h]!==m)continue;let[z,S]=f[s[_]],[k,T]=f[s[h]],H=Math.ceil(2*kn*Math.max(Math.abs(k-z)/p,Math.abs(T-S)/c));for(let N=1;N<H;N++)v(z+(k-z)*N/H,S+(T-S)*N/H)}let E=M=>M.map((_,h)=>{let z=[M[h-1],_,M[h+1]].filter(S=>S!==void 0&&Math.abs(S-_)<.03);return z.reduce((S,k)=>S+k,0)/z.length}),w=E(d),b=E(u),y=E(l),g=(M,_,h)=>{let z=Math.min(kn-1,Math.max(0,_/h*kn-.5)),S=Math.floor(z),k=Math.min(kn-1,S+1);return Math.abs(M[S]-M[k])>.05?M[x(_,h)]:M[S]+(M[k]-M[S])*(z-S)};f.forEach(([M,_],h)=>{let z=Math.max(0,Math.min(g(w,M,p)-_,M-g(b,_,c),g(y,_,c)-M)),S=r[h]*4;n[S]=M/qi,n[S+1]=_/qi,n[S+2]=z/qi,n[S+3]=m+2})}),n}var mx=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${Qf}
vec3 washed(vec4 q) {
  if (q.w < 1.5) return linePosts(vec3(.325, .250, .130), q.xyz);
  float own = floor(q.w + .5);
  vec2 p = q.xy; float hem = q.z, px = max(length(fwidth(p)), .00005), shirt = own < 3.5 || own > 5.5 && own < 6.5 ? 1. : 0.;


  float wash = wNoise(p * 5.5 + own * 7.) * .65 + wNoise(p * 13. + own) * .35 - .5;
  vec3 k = own < 2.5 ? vec3(.800, .545, .095) : own > 5.5 && own < 6.5 ? vec3(.630, .212, .176) : .74 * mix(vec3(.965, .995, 1.045), vec3(1.030, 1.000, .925), smoothstep(.42, .86, .74 + .22 * wash));
  k *= 1. + (own < 2.5 || own > 5.5 && own < 6.5 ? .10 : .035) * wash;

  float some = 1. - smoothstep(.0009, .0034, px), all_ = 1. - smoothstep(.00022, .00050, px);
  float warp_ = wNoise(vec2(p.x * 860., p.y * 7. + own)), weft = wNoise(vec2(p.x * 7. + own, p.y * 860.));
  k *= 1. + some * (.13 * (warp_ - .5) + .13 * (weft - .5)) + all_ * .10 * sin(p.x * 5400.) * sin(p.y * 5400.);

  vec3 blue = vec3(.36, .50, .66);
  if (own > 4.5 && own < 5.5) { float b = max(wBand(hem, .078, .0065, px), .8 * wBand(hem, .098, .0018, px)); k = mix(k, k * blue, b * .75); }
  if (own > 6.5 && own < 7.5) { float b = max(max(wBand(p.y, .850, .0035, px), wBand(p.y, .864, .0035, px)), wBand(p.y, .878, .0035, px)); k = mix(k, k * vec3(.80, .43, .36), b * .70); }

  float wide = shirt > .5 ? .015 : .025, run = p.x + p.y, sewn = wide - .0035;
  float in_ = 1. - smoothstep(wide - .5 * px - .0004, wide + .5 * px + .0004, hem), valley = exp(-pow((hem - wide - .0012) / max(.0016, px * .7), 2.));
  k *= 1. - .045 * in_ - .20 * valley * min(1., .0022 / px + .25);
  float dash = smoothstep(.10, .22, abs(fract(run / .0062) - .5)), thread = wBand(hem, sewn, .00065, px) * (1. - smoothstep(.0008, .0022, px));
  k *= 1. - thread * mix(.34, -.06, dash);
  k *= 1. + .06 * (1. - smoothstep(.0008, .0024, hem)) - .05 * in_ * (wNoise(vec2(run * 85., own)) - .35);
  return clamp(k, 0., 1.);
}
`;function Sd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(n,a)=>{t?.call(e,n,a),n.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${qi}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),n.fragmentShader=`varying highp vec4 vCloth;
`+mx+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-posts",e}var{sin:Sr,cos:xa,PI:zd,min:Mr,max:ya,abs:ga,hypot:Md,asin:px,floor:hx}=Math,Oc=zd*2,Fc=(e,t,o)=>{let n=Mr(1,ya(0,(o-e)/(t-e)));return n*n*(3-2*n)},Ht={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},vx=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ii=e=>{let t=Mr(21.9999,ya(0,(e+2.75)/.25)),o=hx(t),n=t-o,a=f=>vx[Mr(22,ya(0,f))],[s,r,i,m]=[a(o-1),a(o),a(o+1),a(o+2)];return r+.5*n*(i-s+n*(2*s-5*r+4*i-m+n*(3*(r-i)+m-s)))},qc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Tn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},xx=(e,t,o)=>{let n=e-Ht.mid[0],a=o-Ht.mid[1],s=n*Ht.along[0]+a*Ht.along[1];return[s,n*Ht.across[0]+a*Ht.across[1]-Ht.off,t-Ii(s)]},Gi=(e,t,o)=>[Ht.mid[0]+e*Ht.along[0]+(t+Ht.off)*Ht.across[0],o+Ii(e),Ht.mid[1]+e*Ht.along[1]+(t+Ht.off)*Ht.across[1]];function kd(e,t){let o=e.attributes.position,n=o.count,a=new Uint8Array(n),s=[];for(let r=0;r<n;r++){let[i,m,f]=xx(o.getX(r),o.getY(r),o.getZ(r));if(ga(i)>2.6||f<-.2||f>.075||ga(m)>.11)continue;let p=qc[0];for(let v of qc)ga(v[0]-i)<ga(p[0]-i)&&(p=v);let c=ga(i-p[0]),d=t(r),u=i>2.262||i<-2.475,l=(!d||u)&&Md(m,f)<(u?.024:.0175),x=!d&&c<.034&&f>.004;if(l||x){a[r]=1;let v=Mr(1,.0028/ya(1e-4,Md(m,f))),E=c<(u?.3:.17)?p[0]+Math.sign(i-p[0])*Mr(c,.016):i;o.setXYZ(r,...Gi(E,m*v,f*v))}else{let v=(1-Fc(.013,.062,c))*(1-Fc(-.08,-.165,f));if(v>0){let E=ya(-Tn.nip,Mr(Tn.nip,m*.16));o.setXYZ(r,...Gi(i,m+(E-m)*v,f))}}!d&&c<(ga(i)>2.45?.07:.3)&&s.push(r)}return o.needsUpdate=!0,{strays:s,gone:a,thin:r=>{let i=r.array,m=[];for(let f=0;f<i.length;f+=3)a[i[f]]&&a[i[f+1]]&&a[i[f+2]]||m.push(i[f],i[f+1],i[f+2]);return new ge(new i.constructor(m),1)}}}var Ed=0,_d=1,gx=2,yx=3;function wx(){let e=ca(),t=Tn.r,o=r=>{let i=r?14:6;qc.forEach(([p,c,d],u)=>{e.id=u;let l=1+.05*Sr(u*5.1),x=xa(c),v=Sr(c),E=xa(d),w=Sr(d);e.shift=([g,M,_])=>{let h=g*x-_*v,z=g*v+_*x;return Gi(p+h,M*E-z*w,M*w+z*E+Ii(p)-Ii(p+h))};let b=Tn.head*l,y=r?[[b,1e-4],[b-6e-4,.004],[b-.0024,.0073],[b-.0054,.0094],[b-.0086,.0098],[b-.0118,.0088],[b-.0142,.007],[b-.0162,.0064],[b-.0184,.0067],[b-.022,.008],[.019,t],[.015,t],[Tn.crotch,t]]:[[b,1e-4],[b-.004,.0088],[b-.01,.0096],[b-.016,.0064],[Tn.crotch,t]];e.net(y.length-1,i,(g,M,_,h)=>{let[z,S]=y[h],k=g*Oc;e.put([S*xa(k),S*Sr(k),z],g,z,Ed)}),r&&e.net(3,i,(g,M,_,h)=>{let z=g*Oc,S=t+[2e-4,.001,.001,2e-4][h];e.put([S*xa(z),S*Sr(z),[.0108,.011,.0182,.0184][h]],g,h/3,gx)});for(let g of[-1,1]){let M=r?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],_=(h,z)=>{let S=Tn.crotch+(Tn.foot*l-Tn.crotch)*h,k=t*(1-.1*h)*(h>.9?Math.sqrt(ya(.1,1-((h-.9)/.108)**2)):1),T=.004+.003*Fc(.55,1,h),H=px(Mr(.94,.003/k)),N=H+(zd-2*H)*z;return[k*xa(N),g*(T+k*Sr(N)-.003),S]};e.net(M.length-1,r?10:4,(h,z,S,k)=>e.put(_(M[k],h),.5+g*(.05+.4*h),_(M[k],h)[2],Ed)),e.net(M.length-1,1,(h,z,S,k)=>e.put(_(M[k],h),h,_(M[k],h)[2],_d)),r&&e.net(1,10,(h,z)=>{let S=_(1,h),k=_(1,.5);e.put(z?[0,(S[1]+k[1])/2,S[2]-8e-4]:S,h,z,_d)})}}),e.shift=p=>p,e.id=20;let m=r?150:40,f=r?9:4;e.net(m,f,(p,c)=>{let d=Ht.end*(2*c-1),u=p*Oc;e.put(Gi(d,Ht.r*xa(u),Ht.r*Sr(u)),p,d,yx)})};o(!0);let n=e.index.length;o(!1);let a=e.mesh("","",null,"","").geometry,s=a.index.array;return{geometry:a,near:new ge(s.slice(0,n),1),far:new ge(s.slice(n),1)}}var bx=`
float pgHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float pgNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(pgHash(i), pgHash(i + vec2(1., 0.)), u.x), mix(pgHash(i + vec2(0., 1.)), pgHash(i + 1.), u.x), u.y); }
vec3 linePegs(vec3 p, vec4 m) {
  float id = floor(m.w + .5), kind = m.z, px = max(length(fwidth(p)), .00004);
  if (kind > 2.5) {
    float lay = fract(m.y * 75. + m.x * 3.), seen = 1. - smoothstep(.0016, .0052, px), strand = 4. * lay * (1. - lay), hair = pgNoise(vec2((m.y * 75. + m.x * 3.) * 6., m.y * 900. - m.x * 40.));
    vec3 c = mix(vec3(.300, .195, .098), vec3(.430, .320, .190), pgNoise(vec2(m.y * 9., 2.)) * .6 + .4 * smoothstep(.2, .8, sin(m.x * 6.2831853) * .5 + .5));
    return c * mix(.86, .34 + .76 * sqrt(max(strand, 0.)), seen) * mix(1., .84 + .32 * hair, seen);
  }
  if (kind > 1.5) { float e = abs(m.y * 2. - 1.); vec3 c = mix(vec3(.235, .230, .215), vec3(.200, .095, .040), .75 * smoothstep(.50, .78, pgNoise(p.xz * 520. + p.y * 700. + id * 9.))); return c * (.78 + .5 * smoothstep(.75, .95, e)); }

  float tone = pgHash(vec2(id, 4.)), turn = kind > .5 ? m.x * .3 : m.x, fine = 1. - smoothstep(.0006, .0020, px);
  float line = pgNoise(vec2(turn * 46. + id * 13., m.y * 38.)), hairs = pgNoise(vec2(turn * 150. + id * 5., m.y * 110.)), fleck = smoothstep(.80, .93, pgNoise(vec2(turn * 80. + id * 3., m.y * 420.)));
  vec3 c = mix(vec3(.330, .185, .080), vec3(.520, .350, .185), .30 + .45 * tone + .35 * (line - .5)); c = mix(c, vec3(dot(c, vec3(.3, .55, .15))) * vec3(1.10, 1.02, .90), .18 + .42 * pgHash(vec2(id, 9.)) * smoothstep(.0, .045, m.y));
  c *= 1. + fine * (.22 * (hairs - .5) - .24 * fleck); c *= mix(1., .80, smoothstep(-.050, -.072, m.y)); c *= .72 + .28 * smoothstep(.0066, .0100, abs(m.y - .0066) + (kind > .5 ? .004 : .0085));
  return kind > .5 ? c * .52 : c;
}
`;function Td(e){let{geometry:t,near:o,far:n}=wx(),a=new lt({side:je,fog:!0});t.setIndex(o),t.computeBoundingSphere(),a.name="line-pegs",e(a);let s=a.onBeforeCompile,r=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(m,f)=>{s.call(a,m,f),m.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),m.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+bx+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>r()+"|line-pegs";let i=new _e(t,a);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:o,far:n,on:"near"},i}var Ui=.5,nr=8;function Sx(e,t,o){let[n,a,s]=t,r=Array.from({length:Math.ceil((o-a)/Ui)},()=>[]);for(let c=0;c<e.count;c++){let d=e.getY(c);if(d<=a||d>=o)continue;let u=e.getX(c),l=e.getZ(c);Math.hypot(u-n,l-s)<4&&r[Math.floor((d-a)/Ui)]?.push(u,l)}let i=[],m=n,f=s,p=1;return r.forEach((c,d)=>{for(let u=0;u<4;u++){let l=[];for(let E=0;E<c.length;E+=2)Math.hypot(c[E]-m,c[E+1]-f)<p*1.45+.08&&l.push(c[E],c[E+1]);if(l.length<16)return;let x=E=>{let w=l.filter((b,y)=>y%2===E).sort((b,y)=>b-y);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};m=x(0),f=x(1);let v=[];for(let E=0;E<l.length;E+=2)v.push(Math.hypot(l[E]-m,l[E+1]-f));p=v.sort((E,w)=>E-w)[v.length>>1]}i.push([m,a+(d+.5)*Ui,f,p])}),i}function Ad(e,t,o){let n=Sx(e,t,o);if(n.length<4)return null;let[a,s]=[n[0],n[n.length-1]];n.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),n.push([s[0],s[1]+Ui,s[2],s[3]*.8]);let r=[],i=[];return n.forEach(([m,f,p,c],d)=>{for(let u=0;u<nr;u++){let l=u/nr*Math.PI*2;if(r.push(m+c*Math.cos(l),f,p+c*Math.sin(l)),!d)continue;let x=(d-1)*nr+u,v=(d-1)*nr+(u+1)%nr;i.push(x,x+nr,v,v,x+nr,v+nr)}}),Ld("Trunk shade",r,i)}function Rd({garments:e,rest:t}){if(!e.length)return null;let o=[],n=[],a=new Set;for(let{patch:f,binding:p}of e){let{nx:c,ny:d}=f,u=o.length/3,l=new Set;for(let{id:x,keys:v,blend:E}of p)a.add(x),E>.3&&l.add(v[0]);o.push(...f.rest);for(let x=0;x<d-1;x++)for(let v=0;v<c-1;v++){let E=x*c+v;l.has(E)&&n.push(u+E,u+E+c,u+E+1,u+E+1,u+E+c,u+E+c+1)}}let s=t.length/3,r=[[],[]],i=1/0,m=-1/0;for(let f=0;f<s;f++)i=Math.min(i,t[f*3]),m=Math.max(m,t[f*3]);for(let f=0;f<s;f++){let p=t[f*3];!a.has(f)&&(p-i<.16||m-p<.16)&&r[p-i<.16?0:1].push(f)}for(let f of r){if(f.length<8)continue;let p=w=>{let b=f.map(y=>t[y*3+w]).sort((y,g)=>y-g);return[b[Math.floor(b.length*.05)],b[Math.floor(b.length*.95)],b[0],b[b.length-1]]},[c,d]=p(0),[,,u,l]=p(1),[x,v]=p(2),E=o.length/3;for(let w of[u,l])o.push(c,w,x,d,w,x,d,w,v,c,w,v);for(let w=0;w<4;w++){let b=(w+1)%4;n.push(E+w,E+w+4,E+b,E+b,E+w+4,E+b+4)}n.push(E+4,E+7,E+5,E+5,E+7,E+6)}return Ld("Laundry shade",o,n)}function Ld(e,t,o){let n=new Oe;n.setAttribute("position",new Ve(t,3)),n.setIndex(o);let a=new _e(n,new lt({colorWrite:!1,depthWrite:!1,side:je}));return a.name=e,a.castShadow=!0,a.userData.shadowStatic=!0,a}function Hd(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Dd=`
  vec2 ray=dIn.xy*(.8/2.6)/dIn.z;
  ray/=max(1.,length(ray)*.29);
  vec2 cq=vec2(xr,yUp)+ray*.097;


  float cut=uDrape;
  if(cut<0.){
    vec2 outFront=vec2(.766,.643);
    float rear=dot(wc.xz-vec2(0.,-1.),outFront);
    cut=abs(dot(n.xz,outFront))<.5?3.:wc.y>3.68?1.:rear<-3.52?2.:0.;
  }
  bool pair=cut==0.;
  float cafe=float(cut==2.), upstairs=float(cut==1.), sidePanel=float(cut==3.);
  float rodY=pair?.974:mix(.953,.708,cafe);
  float tie=.37+.08*wid;
  float pleat,phase,clothEdge,ridge;
  if(pair){


    float axis=.5+.019*(wid-.5);
    float hand=cq.x<axis?-1.:1.;
    float panel=fract(wid+.19*hand);
    tie+=.012*(panel-.5);
    float rise=cq.y-tie;
    float pinch=1.-smoothstep(.006,.145,abs(rise));
    float slack=(.070+.016*panel)*max(rise,0.)-(.084+.018*panel)*min(rise,0.)-.015*pinch;
    clothEdge=abs(cq.x-axis)-.226-.016*(panel-.5)+slack;


    pleat=clothEdge*(1.-3.*slack);
    phase=pleat*(62.+7.*panel)+.79*sin(pleat*20.+panel*5.+.29*rise)+.09+.9*panel;
    ridge=sin(phase);
  } else {
    float tuck=1.-smoothstep(.0,.57,abs(cq.y-tie));
    float part=mix(.012+.027*wid+.017*(1.-cq.y),.018+.018*wid,cafe);
    float axis=.5+.013*sin(4.7*cq.y+wid*4.)+.038*upstairs*(wid-.5);
    float span=mix(abs(cq.x-axis)-part,.56-.19*tuck-cq.x,sidePanel);
    pleat=span*(1.+sidePanel*tuck*.58);
    phase=pleat*63.+.42*sin(pleat*23.+wid*5.)+wid*3.;
    ridge=sin(phase);
    cq+=ray*ridge*.013;
    clothEdge=mix(abs(cq.x-axis)-part,.56-.19*tuck-cq.x,sidePanel);
  }
  float pixel=clamp(max(fwidth(cq.x),fwidth(cq.y)),pair?.0018:.004,.08);
  float fine=1.-smoothstep(.007,.034,pixel);
  float hem=cq.y-.061-(pair?.004:.007)*ridge-.006*cos(cq.x*16.+wid*5.);
  float cov=smoothstep(-pixel,pixel,min(min(clothEdge,hem),rodY+.011*ridge-cq.y));

  float hollow=.5-.5*ridge;
  float form=pair?.152-.40*hollow*hollow:.21*ridge;
  form+=(pair?.050:.078)*sin(phase*2.+(pair?.34:-1.));
  float fold=.83+form*(1.-smoothstep(.019,.065,pixel));
  float weave=wcNoise(vec2(pleat*65.,cq.y*18.));
  float thread=cos(pleat*(pair?613.:447.)+.7*ridge)*cos(cq.y*(pair?594.:329.));
  float threadFade=1.-smoothstep(pair?.0010:.003,pair?.0030:.008,pixel);
  vec3 cloth=vec3(.946,.842,.686)*fold;
  cloth*=.919+.162*weave+.045*thread*threadFade;
  cloth*=mix(vec3(.65,.69,.77),vec3(1.),smoothstep(-.10,.45,facing));
  cloth*=.63+.37*smoothstep(.0,.048,clothEdge);
  vec3 dye=vec3(.365,.523,.471);
  float seam=min(abs(clothEdge-.027),min(abs(hem-.047),abs(hem-.064)));
  if(pair){
    cloth+=vec3(-.018,.004,.039)*hollow*hollow*fine;
    float lipLight=1.-smoothstep(.001,.006,abs(clothEdge-.009));
    cloth*=1.+.28*fine*lipLight;
    cloth*=mix(vec3(1.),dye,.58*fine*(1.-smoothstep(.001,.006,seam)));
    if(abs(cq.y-tie)<.095 && fine>0.){

      float dx=clothEdge-.053-.005*sign(cq.x-.5);
      float tape=cq.y-tie-.002*ridge-.05*clothEdge+.005*(1.-smoothstep(.0,.056,abs(dx)));
      float wrap=abs(dx-.29*tape);
      float turn=max(wrap-.009,abs(tape+.16*dx)-.012);
      float band=1.-smoothstep(.0075-.6*pixel,.0075+.6*pixel,abs(tape));
      float drop=max(.0,-tape);
      vec2 ends=abs(vec2(dx-.30*drop,dx+.27*drop))-.006;
      ends=max(ends,vec2(drop-.054+.34*dx,drop-.035-.42*dx));
      float tail=1.-smoothstep(.0,.005,max(tape,min(ends.x,ends.y)));
      float shadeTie=min(abs(tape+.011),turn);
      cloth*=1.-.34*fine*(1.-smoothstep(.003,.022,shadeTie));
      cloth*=mix(vec3(1.),dye*vec3(1.08,1.04,.95),max(tail,band)*fine);
      cloth=mix(cloth,dye*vec3(1.16,1.,.87)*(.96-22.*wrap+10.*tape),fine*(1.-smoothstep(.0,.005,turn)));
    }
  } else {
    vec2 check=smoothstep(vec2(.0),vec2(.35),cos(vec2(pleat,cq.y)*80.));
    cloth*=mix(vec3(1.),dye,cafe*.43*(check.x+check.y)*fine);
    cloth*=mix(vec3(1.),dye,.78*fine*(1.-smoothstep(.003,.010,seam)));
    float sash=abs(cq.y-tie-.002*ridge-.064*clothEdge);
    float band=sidePanel*(1.-smoothstep(.013,.020,sash));
    cloth*=mix(vec3(1.),dye,band);
  }
  cloth*=.82+.18*smoothstep(.035,.055,hem);
  roomC=roomC*1.9+vec3(.05,.035,.015);
  vec3 glassC=mix(roomC,cloth,cov*.96);
  float railY=abs(cq.y-rodY-.012);
  glassC=mix(glassC,vec3(.115,.069,.032),1.-smoothstep(.004,.009+pixel,railY));
`;var Bd=`
const float SHELF = .415;
float ksHash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
vec3 kitchenShelf(vec3 c, vec2 m, float own, float soft) {
  soft = max(soft, .008); float e = soft * .5, at = m.x + own * 3.7, n = floor(at / .185), pick = ksHash(n + floor(own * 97.)), more = ksHash(n * 1.7 + 4.); vec2 p = vec2((fract(at / .185) - .5) * .185 + .02 * (more - .5), m.y - SHELF);
  vec3 lit = vec3(1.16, 1.04, .86), a = vec3(0.); float in_ = 0.;
  if (pick < .42) {
    float r = .078 + .012 * more, d = length(p - vec2(0., r)); in_ = 1. - smoothstep(r - e, r + e, d);
    a = mix(vec3(.50, .45, .36), vec3(.13, .20, .27), (1. - smoothstep(.004, .010 + e, abs(d - r * .74))) * .75); a *= .86 + 1.8 * (p.y - r);
  } else if (pick < .86) {
    float h = .098 + .050 * more, w = .040 + .016 * ksHash(n + 9.), x = abs(p.x) - w * (1. - .45 * smoothstep(h * .62, h, p.y)); in_ = (1. - smoothstep(-e, e, x)) * smoothstep(-e, e, p.y) * (1. - smoothstep(h - e, h + e, p.y));
    a = more < .34 ? vec3(.34, .125, .050) : more < .67 ? vec3(.15, .20, .125) : vec3(.42, .35, .24); a *= 1.12 - 6. * abs(p.x + .012); a += vec3(.10, .085, .06) * (1. - smoothstep(.0, .012 + e, abs(p.x + w * .45)));
  }
  float under = 1. - smoothstep(.0, .085, SHELF - .030 - m.y), board = smoothstep(SHELF - .030 - e, SHELF - .030 + e, m.y) * (1. - smoothstep(SHELF - e, SHELF + e, m.y));
  c *= 1. - .34 * under * step(m.y, SHELF - .015); c *= 1. - .30 * (1. - smoothstep(.0, .055, length(max(abs(p - vec2(.012, .06)) - vec2(.045, .055), 0.)))) * step(.0, p.y) * step(pick, .86);
  c = mix(c, a * lit, in_); return mix(c, vec3(.135, .078, .040) * (1. + 3. * smoothstep(SHELF - .013, SHELF, m.y)), board);
}
`;var An=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Er=16,to={rect:{value:Array.from({length:Er},()=>new ct(0,0,-1,-1))},no:{value:new Float32Array(Er)},span:{value:Array.from({length:4},()=>new Ae(0,0))},kind:{value:new Float32Array(Er)},n:0},ls=[];function Wd(e,t=!1,o=-3.52,n=1.47){if(to.n>=Er)return;let a=e.max.x-e.min.x,s=e.max.z-e.min.z,r={rect:null,wall:0,kind:t?1:0,no:to.n++};s<a?(r.rect=[e.min.x,e.min.y,e.max.x,e.max.y],r.wall=e.min.z>o?0:1):(r.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],r.wall=e.min.x<n?2:3),ls.push(r),ls.sort((i,m)=>i.wall-m.wall||i.no-m.no),ls.forEach((i,m)=>{to.rect.value[m].fromArray(i.rect),to.kind.value[m]=i.kind,to.no.value[m]=i.no}),to.span.value.forEach((i,m)=>i.set(ls.filter(f=>f.wall<m).length,ls.filter(f=>f.wall<=m).length))}var Nd=`uniform vec4 uHwOpen[${Er}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Er}], uHwOpenKind[${Er}];
`,Cd=`{
  float near=uShLite>1.5?0.:.62;
  if(near>0.){
    vec2 q=vPlasterLocal.xy; float h=vPlasterLocal.z;
    float gable=wall;
    float along=mix(q.x,q.y,gable);
    float wallId=gable>.5 ? (q.x<.5*(uWearBounds.x+uWearBounds.z)?2.:3.) : (q.y<.5*(uWearBounds.y+uWearBounds.w)?0.:1.);


    float quiet=wallId<.5 ? 1. : gable*(1.-smoothstep(.06,.52,q.y-uWearBounds.y));
    vec2 wp=vec2(along+wallId*23.7,h);
    vec3 W=vec3(1.);

    float m1=hwNoise(wp*vec2(1.5,1.9)), m2=hwNoise(wp*vec2(.55,.70)+5.3);
    vec2 brush=vec2(wp.x,wp.y+.08*wp.x+.16*m1);
    float dry=hwNoise(brush*vec2(7.,28.));
    float skip=hwNoise(brush*vec2(2.8,9.)+.27*dry);
    float detail=1.-smoothstep(.014,.05,length(fwidth(wp)));
    float scuff=hwNoise(brush*vec2(16.,48.)+.32*dry);



    float brushwork=.019*(m1-.5)+.029*(m2-.5)+.021*(skip-.5)
         +detail*(.033*(scuff-.5)+.023*(dry-.5));
    W*=1.+brushwork;
    if(wallId>.5){
      float wash=.44*m1+.31*m2+.17*skip+.08*dry;
      float rim=1.-smoothstep(.004,.042,abs(wash-.413));
      float chalk=smoothstep(.525,.672,wash);
      vec3 coat=vec3(.046,.044,.04)*chalk-vec3(.029,.038,.04)*rim*detail*skip;
      coat+=brushwork*1.65+.048*(m2-.5);
      W+=coat*(1.+.51*gable)*(1.-quiet);
    }

    float hg=h-.06;
    float rag=hwNoise(vec2(along*1.9+wallId*7.,.5));
    float damp=1.-smoothstep(-.05,.38+.30*rag,hg);
    W*=mix(vec3(1.),vec3(.50,.55,.62),damp*mix(.68,.90,quiet));

    W*=mix(vec3(.58,.66,.62),vec3(1.),max(smoothstep(-.02,.13+.13*rag,h),smoothstep(.02,.09,fwidth(h))));

    float top=.72+.34*hwNoise(vec2(along*1.25+wallId*3.,2.));
    float splash=(1.-smoothstep(top-.38,top,hg))*(.50+.50*hwNoise(wp*vec2(3.1,4.7)+2.));
    W*=mix(vec3(1.),vec3(.80,.73,.62),splash*mix(.404,.29,quiet));


    float eaveH=4.39, gTop=mix(8.165-.812*abs(q.y-3.52),4.39,meld);
    float underTop=mix(eaveH,gTop,gable)-h;
    float overhang=(1.-smoothstep(0.,mix(1.1,.65,gable*(1.-meld)),underTop));
    W*=mix(vec3(1.),vec3(.42,.45,.56),overhang*sqrt(overhang));

    under_=underTop; rain_=(wallId==1.?.34:.62)*(1.-smoothstep(.0,1.35,underTop)); worn_=.8*meld*(1.-smoothstep(.9,2.1,h));


    if(wallId<.5){

      float dx=along<2.?along+1.921:along-5.838;
      float y=h+(along<2.?0.:.043);
      vec2 stop=max(vec2(0.),abs(vec2(dx,y-.49))-vec2(.478,.103));
      float kneeDist=length(max(vec2(0.),abs(vec2(abs(dx)-.322,y-.331))-vec2(.025,.082)));
      float shade=.37*(1.-smoothstep(.0,.114,length(stop)));
      shade+=.21*(1.-smoothstep(.02,.21,length(stop+vec2(.019,.029))));
      shade+=.32*(1.-smoothstep(.0,.067,kneeDist));
      W*=1.-vec3(.93,1.,.91)*shade;
    }
    float apron=0., reveal=0., lip=0., sill=0., streak=0.;
    vec2 own=uHwOpenSpan[int(wallId+.5)];
    for(int i=int(own.x+.5);i<int(own.y+.5);i++){
      vec4 r=uHwOpen[i];
      vec2 c=.5*(r.xy+r.zw), e=.5*(r.zw-r.xy);
      vec2 d=abs(vec2(along,h)-c)-e;
      if(d.x>.32||d.y>(h>c.y?.46:1.48)) continue;
      float sd=length(max(d,0.))+min(max(d.x,d.y),0.);
      reveal=max(reveal,(1.-smoothstep(.0,.075,sd))*step(0.,sd)*mix(.75,1.,step(c.y,h)));



      vec2 under=vec2(along,h)-c+vec2(.056,.059);
      vec2 surround=abs(under)-e-vec2(.067,.091);
      float falloff=length(max(vec2(0.),surround));
      apron=max(apron,(1.-smoothstep(.0,.142,falloff))*step(0.,sd));
      float outside=sd-mix(.038,.085,uHwOpenKind[i])+.012*(dry-.5);
      lip=max(lip,1.-smoothstep(.001,.022,abs(outside)));
      worn_=max(worn_,1.-smoothstep(.06,.26,sd));
      {
        float no_=uHwOpenNo[i], up_=mod(no_,3.)<1.5?1.:-1., side_o=mod(no_,2.)<.5?1.:-1.; vec2 go=vec2(.50*side_o,.866*up_), o_=vec2(along,h)-c-vec2(e.x*side_o,e.y*up_); float t_=dot(o_,go), wide=max(fwidth(along),.0012);
        float off_=dot(o_,vec2(go.y,-go.x))+.011*sin(t_*27.+no_)+.005*sin(t_*83.+no_*2.3)+.03*sin(t_*7.+no_*1.7);
        float far_=.40+.16*fract(no_*.37), fork_=off_-.42*max(0.,t_-.17-.05*fract(no_*.71));
        crack_=max(crack_,max(1.-smoothstep(.3*wide,1.1*wide,abs(off_)),.7*(1.-smoothstep(.2*wide,.9*wide,abs(fork_)))*step(.17,t_)*(1.-smoothstep(.26,.36,t_)))*step(0.,t_)*(1.-smoothstep(.55*far_,far_,t_))*(1.-.75*smoothstep(.003,.010,wide))*(1.-smoothstep(.012,.022,wide))); }
      if(uHwOpenKind[i]>.5) continue;
      { float down=r.y-.09-h; rain_=max(rain_,step(0.,down)*(1.-smoothstep(.1,1.25,down))*(1.-smoothstep(e.x+.02,e.x+.14,abs(along-c.x)))*(wallId==1.?mix(.30,1.,smoothstep(e.x-.26,e.x-.06,abs(along-c.x))):1.)); }
      if(wallId<.5) continue;
      float x=along-c.x, below=r.y-.07-h;
      float inX=1.-smoothstep(e.x+.03,e.x+.11,abs(x));
      sill=max(sill,inX*step(0.,below)*(1.-smoothstep(0.,.20,below)));
      if(below>0. && below<1.4 && abs(x)<e.x+.16){
        float wob=x+.010*sin(below*7.+c.x*3.);
        float k=floor(wob/.09), f=fract(wob/.09);
        float hk=hwHash(vec2(k+uHwOpenNo[i]*13.,c.y));
        float len=.25+.65*hwHash(vec2(k,uHwOpenNo[i]+.5));
        float col=smoothstep(.05,.50,f)*(1.-smoothstep(.50,.95,f))*step(.72,hk)*(1.-smoothstep(.0,len,below));

        float endD=abs(abs(x)-e.x-.015);
        float ends=(1.-smoothstep(.01,.075,endD))*(1.-smoothstep(.0,.55+.45*hwHash(vec2(sign(x)+uHwOpenNo[i],2.)),below));
        streak=max(streak,max(col*.55,ends)*(1.-smoothstep(e.x+.10,e.x+.16,abs(x))));
      }
    }
    W*=mix(vec3(1.),vec3(.68,.72,.81),apron*.72);
    W*=mix(vec3(1.),vec3(.48,.49,.57),reveal*.89);
    W+=vec3(.13,.11,.086)*lip*(.4+.6*skip)*(1.-smoothstep(.012,.055,fwidth(along)));
    W*=mix(vec3(1.),vec3(.44,.46,.53),sill*.85);
    W*=mix(vec3(1.),vec3(.72,.68,.62),streak*.42*(1.-.8*gable)*(1.-.55*uNoSun));
    float exposed=max(splash,max(streak,sill));
    float chip=(.49*skip+.3*dry+.21*m1)+.25*exposed;
    if(wallId>.5) W*=mix(vec3(1.),mix(vec3(.84,.67,.57),vec3(.86,.85,.86),gable),smoothstep(.767,.88,chip)*detail*(.16+.52*exposed)*(1.-quiet));
    W*=mix(vec3(1.),vec3(.72,.78,.93),.55*overhang+.32*reveal);


    if(wallId==1.){
      float grain=hwNoise(wp*vec2(5.,12.));
      float mineral=hwNoise(wp*vec2(2.2,3.4)+grain*.32);
      float tide=1.-smoothstep(.046,.375,hg+.145*(mineral-.5));
      float rub=smoothstep(.49,.77,.48*mineral+.33*dry+.19*grain);
      W*=mix(vec3(1.),vec3(.914,.819,.726),tide*(.4+.64*rub));
      W+=vec3(.058,.054,.041)*rub*splash;


      float frameDist=min(abs(along-4.6655),abs(along+1.6345));
      vec2 shutter=max(abs(vec2(frameDist-.857,h-3.435))-vec2(.241,.62),0.);
      vec2 hood=max(abs(vec2(along-1.466,h-2.417))-vec2(.774,.064),0.);
      float contact=.24*(1.-smoothstep(0.,.126,length(shutter)));
      contact+=.35*(1.-smoothstep(.01,.236,length(hood)));
      float boxWidth=1.-smoothstep(.90,1.11,abs(along-4.666));
      contact+=.32*boxWidth*(1.-smoothstep(.045,.272,abs(h-.923)));
      W*=1.-contact*vec3(1.,.96,.83);

      float drain=abs(abs(along-4.666)-.816+.024*(grain-.5));
      float trail=(1.-smoothstep(.001,.084,drain))*(1.-smoothstep(.12,.58,.86-h));
      W*=mix(vec3(1.),vec3(.76,.78,.73),trail*step(h,.86)*(.24+.31*skip));
    }
    outgoingLight*=mix(vec3(1.),W,near);
  }
}`,Pd=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,Od=`{
  float near=uShLite>1.5?0.:.80;
  if(near>0.){
    vec3 rl=vRoofLocal;
    float rear=step(rl.z,-3.52);
    float t=(rl.y-mix(4.451,4.436,rear))/mix(.3768,.3775,rear);
    float colI=floor((rl.x+5.246+.134)/.2685), courseI=floor(t-.03), f=fract(t-.03);
    vec2 id=vec2(colI,courseI);
    float h1=hwHash(id+.5), h2=hwHash(id+vec2(31.7,7.3)), h3=hwHash(id+vec2(5.1,63.2));
    vec3 R=vec3(1.);
    vec3 alb=max(diffuseColor.rgb,vec3(.03));


    float batch=hwFbm(vec2(rl.x*.55,t*.42)+rear*9.);
    vec3 hue=mix(vec3(.727,.308,.115),vec3(.62,.30,.155),smoothstep(.35,.70,batch));
    hue/=dot(hue,vec3(.2126,.7152,.0722));
    R*=mix(vec3(1.),dot(alb,vec3(.2126,.7152,.0722))*hue/alb,.40);



    float kiln=hwNoise(vec2(rl.x*.94+.2*t,t*.73)+rear*13.);
    float glaze=smoothstep(.33,.71,.62*batch+.38*kiln);
    R*=mix(vec3(.79,.53,.52),vec3(1.19,1.06,.91),glaze);
    float foot=1.-smoothstep(.12,.45,fwidth(t)), whole=1.-smoothstep(.25,.80,max(fwidth(t),fwidth(rl.x)/.2685));


    float px=max(length(dFdx(rl)),length(dFdy(rl))), held=1.-smoothstep(.030,.085,px), sx=fract((rl.x+5.246+.134)/.2685);

    vec4 s=vec4(.694,.424,.22,.5); if(held>.0) s=textureLod(uWoodTile,vec2(f*.60,sx*.2685)/1.7+vec2(h1*7.,h2*5.),log2(max(sqrt(length(dFdx(rl))*length(dFdy(rl)))*float(textureSize(uWoodTile,0).x)/1.7,1.)));
    float stroke=clamp(.5+1.5*(s.r-.694),0.,1.); if(held<1.) stroke=mix(hwNoise(vec2(rl.x*8.,t*2.6)),stroke,held);
    float hair=(s.a-.5)*(1.-smoothstep(.0015,.0065,px)), kt=px/.0504, seam=f+mix(.075*(stroke-.5),.09*(s.r-.6)+.10*hair,held);
    if(held>.0){ vec3 q=s.rgb+.07*hair; float tone=floor(h1*3.999), wf=max(.008,px*1.6);
      vec3 T=mix(vec3(.90,.86,.88),vec3(1.07,1.055,1.02),woodCoat(q.r,kt,.52))*mix(vec3(1.),vec3(.76,.69,.80),.85*woodCoat(q.g,kt,.34))*mix(vec3(1.),vec3(1.27,1.25,1.16),woodCoat(q.b,kt,.22));
      T*=tone<.5?vec3(1.09,1.01,.90):tone<1.5?vec3(.85,.80,.90):tone<2.5?vec3(1.13,1.12,1.02):vec3(.96,.95,1.02); T*=mix(vec3(1.),vec3(1.20,1.34,1.52),step(.93,h2));
      T*=mix(vec3(1.),vec3(1.30,1.27,1.14),smoothstep(wf,-wf,f-.045-.05*(s.g-.4))*woodCoat(q.r+.18*(h2-.5),kt,.52));
      T*=1.+.07*hair; R*=mix(vec3(1.),T/vec3(.945,.917,.920),held); }


    float across=(rl.x+5.246)/.2685;
    float row=fract(across+.018*(stroke-.5));
    float arc=cos(6.28318*row);
    float edge=smoothstep(.61,.99,abs(row-.5)*2.);
    float rollOff=1.-smoothstep(.22,.94,fwidth(across));
    R*=mix(vec3(1.),vec3(.40,.33,.38),held*rollOff*smoothstep(.86,.96,abs(sx-.5)*2.+.12*(s.g-.42)));
    R*=1.+rollOff*(.102*arc+.067*sin(6.28318*row)-.079*edge)*(.72+.35*kiln);
    { float ws=max(.012,px*2.); R*=mix(mix(vec3(1.),vec3(.66,.599,.68),smoothstep(.76,.998,seam)*foot*(.79+.21*stroke)),mix(vec3(1.),vec3(.56,.47,.62),smoothstep(.850-ws,.850+ws,seam))*mix(vec3(1.),vec3(.52,.45,.54),smoothstep(.945-ws,.945+ws,seam)),held); }
    R+=vec3(.27,.202,.132)*(1.-smoothstep(.01,.124,seam))*foot*(.22+.78*stroke)*(1.-.7*held);
    float clayWash=clamp(.5+.9*(batch-kiln),0.,1.);
    R*=mix(vec3(.91,.85,.84),vec3(1.044,1.039,1.07),smoothstep(.32,.71,clayWash));
    R*=1.+(h1-.5)*.078*whole+(stroke-.5)*.155*foot;
    R*=mix(vec3(1.045,.985,.93),vec3(.95,.975,1.02),mix(.5,h2,whole));

    float lifted=step(.93,h3);
    R*=1.+lifted*(hwHash(id+9.9)-.45)*.34*whole;


    vec2 sp=vec2(rl.x,t*.596);

    if(held>.0){ float family=smoothstep(.66,.90,hwNoise(sp*vec2(.62,.75)+vec2(rear*11.+4.,2.))-.14*kiln);
      if(family>.0){ vec2 cell=floor(sp/.17), cf=fract(sp/.17)-.5; float lh=hwHash(cell+vec2(rear*7.,3.)), rad=.08+.30*hwHash(cell+4.4)*family; vec2 off=cf-.36*(vec2(hwHash(cell+1.7),hwHash(cell+8.3))-.5);
        float in_=rad-length(off)+.30*(s.g-.42)+.22*(s.b-.22)+.3*hair, w=max(.02,px/.17); vec3 crust=mix(vec3(.50,.36,.16),vec3(.40,.35,.20),step(.5,hwHash(cell+6.6)))*(.80+.30*smoothstep(-w,w,s.r-.62))*mix(1.,.42,rear);
        R=mix(R,crust/alb,.62*held*smoothstep(.0,.3,family)*step(lh,.16+.34*family)*smoothstep(-w,w,in_)); } }
    float zone=(1.-smoothstep(.3,2.6,t))+.8*smoothstep(8.4,9.9,t);
    float dens=zone*mix(.50,1.,rear);
    if(dens>=.05){
    float lodge=max(smoothstep(.45,.95,f),1.-smoothstep(.10,.30,min(sx,1.-sx)));
    float clump=hwFbm(sp*vec2(3.3,4.1)+vec2(rear*17.,0.))+.22*lodge;
    float moss=smoothstep(1.01-.30*dens,1.12-.30*dens,clump)*step(.08,dens);
    vec3 mossC=mix(vec3(.060,.070,.018),vec3(.150,.140,.036),stroke);

    vec2 cell=floor(sp/.18), cf=fract(sp/.18);
    float lh=hwHash(cell+vec2(rear*7.,3.));
    vec2 ctr=.3+.4*vec2(hwHash(cell+1.7),hwHash(cell+8.3));
    float rad=.16+.20*hwHash(cell+4.4);
    float rr=length(cf-ctr)+.10*(hwNoise((cell+cf)*7.)-.5);
    float lich=(1.-smoothstep(rad*.55,rad,rr))*step(.985-.14*dens,lh)*step(.05,dens);
    R*=mix(vec3(1.),mix(vec3(1.10,1.32,1.50),vec3(1.0,1.18,1.42),hwHash(cell+6.6)),lich*.32);
    R=mix(R,mossC/alb,moss*.48);
    }
    outgoingLight*=mix(vec3(1.),R,near);
  }
}`,Fd=`{
  vec3 cl=vChimneyLocal;
  float around=cl.x+cl.z*1.3;
  float rag=hwNoise(vec2(around*3.1,1.));
  float soot=smoothstep(8.50+.30*rag,8.95,cl.y);

  float footprint=fwidth(cl.y);
  float cap=1.-smoothstep(.034,.163,footprint);
  float lip=1.-smoothstep(.008,.068+footprint*.55,abs(cl.y-8.985));
  outgoingLight*=1.+cap*(.028-.233*lip);
  float run=smoothstep(.50,.70,hwNoise(vec2(around*8.,.0)))*(1.-smoothstep(0.,.35+.45*hwNoise(vec2(around*5.,3.)),8.85-cl.y));
  soot=max(soot,run*.55);
  outgoingLight*=mix(vec3(1.),vec3(.26,.23,.22),soot*.35*cap);
}`;var fs={sun:{value:null},live:{value:0}},Mx="vec3(.765,0.,.644)",wa=as.front,qd=.744,ht=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},Id={day:[-.86,-1.42],low:[1.15,-.52]},Po={rafter:-6.91+(No[0].x[0]+No[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},Ic=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ht(wa.x)},${ht(wa.y+.457)}), tip=top+lean*${ht(wa.z-qd)}, q=p-vec2(${ht(wa.x)},${ht(wa.y)})-lean*${ht(wa.z-qd)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${Id.day.map(ht)}),vec2(${Id.low.map(ht)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${ht(Po.lip)}?-1.:p.y-(${ht(Po.tiles)}-${ht(Po.lip)}*down)+.020*abs(sin((p.x-lean.x*${ht(Po.lip)})*14.6));
  float t=(${ht(Po.under)}-p.y)/down; if(t>past&&t<${ht(Po.out)}+.02){ float x=(p.x-lean.x*t-${ht(Po.rafter)})/${ht(Po.bay)}; in_=max(in_,min(${ht(Po.half)}-abs(fract(x+.5)-.5)*${ht(Po.bay)},(${ht(Po.out)}-t)*down)); }
  vec2 own=uHwOpenSpan[0], here=p-lean*z;
  for(int i=int(own.x+.5);i<int(own.y+.5);i++){ vec4 r=uHwOpen[i]; float door=uHwOpenKind[i]; vec2 off=abs(here-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>.75) continue;
    float jamb=mix(.041,.098,door);
    if(max(off.x,off.y)<.0&&z<.05){ vec2 out_=p-lean*.055; in_=max(in_,max(max(r.x-out_.x,out_.x-r.z),out_.y-r.w)); }
    else in_=max(in_,thrown(p,r+vec4(-jamb,-.045,jamb,.06),past,.055,lean));
    in_=max(in_,thrown(p,r+vec4(vec2(-jamb-.057,0.),jamb+.057,.122)+vec4(0.,r.w-r.y+mix(.080,.076,door),0.,0.),past,mix(.112,.162,door),lean));

    if(door<.5&&r.y<1.2){ vec2 c=vec2(.5*(r.x+r.z),r.y), q=p-c;
      in_=max(in_,thrown(q,vec4(-.505,-.260,.505,-.050),past,.316,lean));
      in_=max(in_,thrown(vec2(abs(q.x-lean.x*.10)-.322,q.y),vec4(-.022,-.375,.022,-.25),past,.16,vec2(.02,lean.y)));
      vec2 heart=lean*.20+vec2(0.,.020), h=(q-heart)/vec2(.66,.27); float heap=1.-dot(h,h); if(heap>-.3&&past<.2) in_=max(in_,max(leafShade(q,.075,heart,vec2(.66,.27)),.10*(heap-.45))); }
  }
  float soft=max(.0022,.62*px); return max(smoothstep(-soft,soft,in_),z<.02?lampShade(p,lean,soft):0.)*(1.-smoothstep(.014,.040,px));
}


float sideShade(vec2 p, float wall, vec3 to, float px){
  vec2 lean=vec2(clamp(-2.4*to.x/max(to.z,.30),-1.25,1.25),-.80); float down=.80;
  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  float in_=wall<1.5?p.y-(4.36-.34*down)+.020*abs(sin((p.x-lean.x*.34)*14.6)):p.y-(8.12-.812*abs(p.x-lean.x*.38-3.52)-.38*down)+.010*abs(sin(p.x*11.));
  vec2 own=uHwOpenSpan[int(wall+.5)];
  for(int i=int(own.x+.5);i<int(own.y+.5);i++){ vec4 r=uHwOpen[i]; float door=uHwOpenKind[i]; vec2 off=abs(p-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>1.3) continue;
    float jamb=mix(.050,.098,door); in_=max(in_,thrown(p,r+vec4(-jamb,-.045,jamb,.06),.004,.060,lean));
    in_=max(in_,thrown(p,vec4(r.x-jamb-.05,r.w+.076,r.z+jamb+.05,r.w+.122),.004,.13,lean));
    if(door<.5) in_=max(in_,thrown(p,vec4(r.x-jamb-.05,r.y-.115,r.z+jamb+.05,r.y-.070),.004,.17,lean));
    if(wall<1.5&&door<.5&&r.y>2.4){ float c=.5*(r.x+r.z); in_=max(in_,max(thrown(p,vec4(c-1.10,2.815,c-.615,4.055),.004,.075,lean),thrown(p,vec4(c+.615,2.815,c+1.10,4.055),.004,.075,lean))); }
  }
  if(wall<1.5) in_=max(in_,thrown(p,vec4(.692,2.353,2.240,2.481),.004,.52,lean));
  float soft=max(.0022,.62*px); return smoothstep(-soft,soft,in_)*(1.-smoothstep(.014,.040,px)); }

vec3 castTone(float c, float h){ return mix(vec3(1.),mix(vec3(.375,.355,.485),vec3(.315,.335,.565),smoothstep(.4,3.9,h)),c); }
`;function ba(e,t=.744,o="1."){let n=e.onBeforeCompile,a=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(s,r)=>{n.call(e,s,r),Object.assign(s.uniforms,{uCastSun:fs.sun,uCastLive:fs.live,uCastLow:er,uCastNone:Jo,...s.uniforms.uHwOpen?{}:{uHwOpen:to.rect,uHwOpenSpan:to.span,uHwOpenKind:to.kind}}),s.vertexShader=`varying vec3 vCastAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),s.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(s.fragmentShader)?"":An)+Ic+s.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ht(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${Mx},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${o};
        if(sun_>.02) outgoingLight*=castTone(castShade(vCastAt.xy,vCastAt.z-${ht(t)},px_,uCastLow)*sun_,vCastAt.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>a()+"-cast",e}var qt=`
uniform sampler2D uWoodTile;
float woodCoat(float f, float k, float mean){ float w=clamp(.75*k,.004,.6); return mix(smoothstep(.5-w,.5+w,f),mean,smoothstep(.12,.45,w)); }

vec3 woodPaint(vec3 c, vec2 g, float id, float bare, float px){
  vec2 s=vec2(1./2.6,1./.66), at=g*s+vec2(id*.371,id*.617); vec4 t=textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s);
  float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195; vec3 f=t.rgb+.30*hair*fine;
  float body=woodCoat(f.r,k,.52), deep=woodCoat(f.g,k,.34), dry=woodCoat(f.b,k,.22);
  c*=mix(vec3(.80,.78,.80),vec3(1.10,1.09,1.05),body); c*=mix(vec3(1.),vec3(.72,.66,.64),deep*.80);
  vec3 lifted=c*vec3(1.34,1.30,1.20), board=vec3(.420,.248,.118)*(1.+.55*hair*fine);
  c=mix(c,mix(lifted,board,step(.001,bare)*woodCoat(t.g*.6+t.b*.4+.24*hair-.22+.30*bare,k,.3*bare)),dry*.85);
  float gap=smoothstep(.060,.0,abs(f.g-.475)); c*=1.-.22*gap*fine;
  return c*(1.+.26*hair*fine); }
`;var us={tile:{value:null},on:{value:0}},Ex=`
const vec2 N = vec2(7., 3.), SIZE = vec2(1.05, 2.1);

float ropes(vec2 uv, vec2 n, float seed) {
  vec2 q = uv * n, c = floor(q), S = n / SIZE, near = vec2(0.); float d = 9., m = 9.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 o = c + vec2(float(i), float(j)); vec4 h = h4(mod(o, n) + seed); vec2 r = o + .5 + (h.xy - .5) * vec2(.72, .95) - q; float l = dot(r, r); if (l < d) { d = l; near = r; } }
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec2 o = c + vec2(float(i), float(j)); vec4 h = h4(mod(o, n) + seed); vec2 r = o + .5 + (h.xy - .5) * vec2(.72, .95) - q, a = r - near; if (dot(a, a) < .0001) continue; vec2 g = a * S; float l = length(g), e = dot(.5 * (r + near), a) / l; m = min(m, e + .07 * (1. - smoothstep(.62, .94, abs(g.x) / l))); }
  return m;
}

float coat(float was, vec2 w, vec2 n, float seed, float much, float fibre) {
  vec2 q = w * n, c = floor(q); float tone = was, top = -1.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = h4(mod(o, n) + seed), k = h4(mod(o, n) + seed + 53.); if (h.z > much || k.w < top) continue;
    vec2 r = (q - o - .5 - (h.xy - .5) * vec2(.8, .9)) / n * SIZE; r.x += (k.x - .5) * .16 * r.y; float along = abs(r.y) / (SIZE.y / n.y * mix(.46, .72, k.y)), wide = SIZE.x / n.x * mix(.34, .66, k.z) * (1. - pow(min(along, 1.), 2.6));
    float in_ = min(wide - abs(r.x), .2 * (1. - along)) + (r.x > 0. ? .0100 : .0025) * fibre, melt = r.x > 0. && fract(k.x * 7.3) < .4 ? min(.030, .7 * wide) : .0012; if (along > 1. || in_ < -.0012) continue;
    tone = mix(tone, .2 + .3 * floor(2.999 * h.w), smoothstep(-.0012, melt, in_)); top = k.w; }
  return tone;
}
vec4 paint(vec2 uv) {
  #define R(p, a, b, s) (n1((p) * vec2(a, b), vec2(a, b), s) - .5)

  vec2 w = uv + vec2(.115, .0) * R(uv, 2., 3., 301.) + vec2(.052, .012) * R(uv, 5., 8., 307.) + vec2(.0100, .0) * R(uv, 17., 22., 311.);
  float hair = R(w, 128., 9., 331.), fibre = 1.2 * R(w, 53., 13., 333.) + .8 * hair;
  float tone = coat(coat(.5, w, vec2(5., 3.), 401., 1.1, fibre), w, vec2(9., 3.), 433., .85, fibre);
  tone = coat(coat(tone, w, vec2(8., 1.), 451., .38, fibre), w, vec2(17., 5.), 467., .42, fibre);

  float press = smoothstep(-.22, .24, R(uv, 6., 7., 317.) + .5 * R(uv, 13., 17., 319.)), big = ropes(w, N, 341.), cleft = 1. - smoothstep(-.0015, .0020, big + .0040 * fibre - mix(-.012, .0170, press));
  float slim = (1. - smoothstep(-.0012, .0016, ropes(w + vec2(.004, 0.) * hair, vec2(17., 5.), 353.) + .0030 * fibre + .0060 - .0120 * smoothstep(.02, .24, R(uv, 9., 6., 321.))));

  float lip = smoothstep(.030, .004, big) * press;
  return vec4(tone, coat(.5, w + vec2(.31, .17), vec2(29., 11.), 499., .34, fibre), max(cleft, .45 * slim), lip);
}
`;async function Gd(e,t){let o=rs(e,Ex,t,"bark");await e.compileAsync(o.scene,o.camera),us.tile.value=o.paint(!0,t<1024?2:8).texture,us.on.value=1}var Sa={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Ma=e=>e.toFixed(2),Ud=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Ma(Sa.wide[0])}, ${Ma(Sa.wide[1])}, smoothstep(${Ma(Sa.from[0])}, ${Ma(Sa.from[1])}, meets));
  return smoothstep(${Sa.behind.map(Ma)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${Sa.to.map(Ma)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,Vd=`
uniform sampler2D uBarkTile; uniform float uBarkOn; float barkSun = 0.;
vec4 barkRead(vec2 at, vec2 gx, vec2 gy) { return textureGrad(uBarkTile, at, gx, gy); }
vec4 barkSkin(vec3 p, vec3 px, vec3 py, vec3 n, vec3 sun, float facing, float seen, float own, float away) {
  float bend = max(p.y - 4.55, 0.); bend = bend * bend / (bend + .55); vec2 d = p.xz - (own > .5 ? vec2(36., 0.) : vec2(29.366 + .1173 * p.y + .5557 * bend, -3.074 - .0151 * p.y + .1805 * bend));
  float r = max(length(d), .02), low = own > .5 ? 0. : 1. - smoothstep(1.5, 2.5, p.y), turns = own > .5 ? 1. : 2.; vec2 R = d / r, T = vec2(-R.y, R.x), scale = vec2(turns / (6.2831853 * r), 1. / 2.1);
  vec2 at = vec2(turns * atan(d.y, d.x) / 6.2831853 + .035 * p.y, (p.y - low * (r - .36)) / 2.1), gx = scale * vec2(dot(T, px.xz), px.y - low * dot(R, px.xz)), gy = scale * vec2(dot(T, py.xz), py.y - low * dot(R, py.xz));
  bool lite = uShLite > .5; float out_ = low * (lite ? smoothstep(.49, .55, r) : smoothstep(.50, .57, r));
  vec4 s = out_ < 1. ? barkRead(at, gx, gy) : vec4(.5);
  if (out_ > 0.) {
    float flank = lite ? smoothstep(.54, .60, abs(dot(n.xz, T))) * smoothstep(.74, .80, r) : smoothstep(.42, .72, abs(dot(n.xz, T))) * smoothstep(.62, .92, r);
    vec4 a = flank < 1. ? barkRead(at * vec2(2., .7) + vec2(.37, .11), gx * vec2(2., .7), gy * vec2(2., .7)) : vec4(.5);
    if (flank > 0.) a = mix(a, barkRead(vec2(p.y / 1.05, -r / 2.1) + .53, vec2(px.y / 1.05, -dot(R, px.xz) / 2.1), vec2(py.y / 1.05, -dot(R, py.xz) / 2.1)), flank);
    s = mix(s, a, out_); }



  float round_ = smoothstep(-.12, .8, dot(R, sun.xz)); facing = mix(facing, min(round_, facing + .35), .66 * (1. - out_) * (1. - own));
  float roam = .13 * sin(p.y * 2.3 + 1.7 * sin(p.y * .83)) + .07 * sin(p.y * 6.1 + 2.2 * sin(p.y * 1.9));
  float lie = facing + roam + .62 * (s.r - .5) + .30 * (s.g - .5), soft = clamp(fwidth(facing), .004, .14), in_ = (.45 * smoothstep(.42 - soft, .42 + soft, lie + .22 * (s.g - .5)) + .55 * smoothstep(.56 - soft, .56 + soft, lie)) * smoothstep(.34, .62, seen + .16 * (s.r - .5)), high = in_ * smoothstep(1.12 - soft, 1.12 + soft, lie + .25 * s.a);
  float tone = clamp(s.r + .40 * (s.g - .5), 0., 1.);
  vec3 shade = mix(mix(vec3(.112, .074, .094), vec3(.270, .198, .184), smoothstep(.22, .48, tone)), vec3(.440, .372, .356), smoothstep(.52, .78, tone));
  vec3 light = mix(mix(vec3(.200, .100, .058), vec3(.345, .198, .096), smoothstep(.22, .48, tone)), vec3(.470, .300, .156), smoothstep(.52, .78, tone)); light = mix(light, vec3(.565, .392, .218), high);
  shade += vec3(.004, .040, -.010) * (1. - smoothstep(1.2, 2.6, p.y)) * (1. - own);
  vec3 c = mix(shade, light, in_); float deep = s.b;
  c = mix(c, mix(vec3(.030, .018, .034), vec3(.066, .030, .030), in_), .94 * deep); barkSun = in_ * (1. - .75 * deep);
  return vec4(c, deep);
}
`;var ds={tile:{value:null},on:{value:0}},_x=`
const vec2 N = vec2(7., 9.);
vec4 coat(vec2 uv) {
  vec2 at = uv + .030 * (vec2(n1(uv * 9., vec2(9.), 445.), n1(uv * 9., vec2(9.), 447.)) - .5) + .0045 * (vec2(n1(uv * 41., vec2(41.), 455.), n1(uv * 41., vec2(41.), 457.)) - .5), q = at * N, c = floor(q);
  float h = 1. + 1.4 * n1(uv * vec2(3., 4.), vec2(3., 4.), 401.), tone = .5, warm = .5;
  for (int k = 0; k < 4; k++) for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 g = h4(mod(o, N) + 411.); if (int(g.x * 4.) != k) continue; vec4 r = h4(mod(o, N) + 431.);
    vec2 d = (q - o - .5 - .6 * (g.yz - .5)) * 3. / N; float a = .22 + (g.w - .5) * .80, s = sin(a), t = cos(a); d = vec2(d.x * t + d.y * s, d.y * t - d.x * s); float drag = .6 * n1(vec2(d.x * 1.6 + 9. * r.x, d.y * 17. + 31. * r.y), vec2(997.), 463.) + .4 * n1(vec2(d.x * 3.1 + 7. * r.z, d.y * 61. + 17. * r.x), vec2(997.), 465.) - .5; d /= vec2(.25 + .11 * r.x, .16 + .07 * r.y);
    float l = pow(pow(abs(d.x), 4.) + pow(abs(d.y), 4.), .25), soft = mix(.62, .13, smoothstep(-.5, .7, d.y * (r.z > .3 ? 1. : -1.))), in_ = 1. - smoothstep(1. - soft, 1.03, l + (.12 + .42 * smoothstep(.3, .9, abs(d.x))) * drag);
    if (in_ <= 0.) continue;
    h = mix(h, 1. + .28 * float(k) + .3 * r.w + .5 * d.y, in_); tone = mix(tone, .5 + .80 * (sqrt(r.y) - .66) + .14 * d.y + .46 * drag, in_ * .74); warm = mix(warm, .5 + .95 * (r.w - .5) + .16 * drag, in_ * .85);
  }
  float tooth = .5 * n1(at * vec2(181., 211.), vec2(181., 211.), 441.) + .5 * n1(at * vec2(71., 97.), vec2(71., 97.), 443.) - .5; return vec4(h + .07 * tooth, clamp(tone + .30 * tooth, 0., 1.), clamp(warm, 0., 1.), 1.);
}
vec4 paint(vec2 uv) { vec4 a = coat(uv); float h = clamp(a.x / 5., 0., 1.) * 255.; return vec4(floor(h) / 255., fract(h), a.y, a.z); }
`,zx=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function $d(e,t){let o=rs(e,_x,t,"coat-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),a=rs(e,zx,t,"trowel",n.texture);await e.compileAsync(a.scene,a.camera),ds.tile.value=a.paint().texture,n.dispose(),ds.on.value=1}function jd(e,t,o=0){let n=new Int32Array(t*t),a=n.length,s=0,r=0,i=0;for(;i<a;){for(;r<24;)s|=(e[o++]|0)<<24-r,r+=8;let m=s>>>28,f=i+16<a?i+16:a;for(s<<=4,r-=4;i<f;i++){let p=0,c;for(;r<24;)s|=(e[o++]|0)<<24-r,r+=8;for(;(c=Math.clz32(~s))>=r;)for(p+=r,s=r=0;r<24;)s|=(e[o++]|0)<<24-r,r+=8;for(p+=c,s=s<<c<<1,r-=c+1;r<24;)s|=(e[o++]|0)<<24-r,r+=8;let d=m?p<<m|s>>>32-m:p;s<<=m,r-=m;let u=i%t;n[i]=(d&1?-(d+1>>1):d>>1)+(i<t?u?n[i-1]:0:u?n[i-1]+n[i-t]-n[i-t-1]:n[i-t])}}return n}function Kd(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),n=new Uint8Array(e,4+t),a=jd(n,o.island.N),s=jd(n,o.ground.N,o.island.bytes),r=({N:i,x0:m,z0:f,cw:p,ch:c},d)=>{let u=new Float32Array(a.length);for(let l=0;l<u.length;l++)u[l]=(a[l]+(d?d[l]:0))/o.scale;return{N:i,x0:m,z0:f,cw:p,ch:c,h:u}};return{island:r(o.island),ground:r(o.ground,s),profile:o.profile}}function Xd(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!kx(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function kx(e,t){return t.every((o,n)=>{let a=t[(n+1)%t.length];return(a[0]-o[0])*(e[1]-o[1])-(a[1]-o[1])*(e[0]-o[0])>=-1e-7})}var Yd=`
  uniform int uBoatPointCount;
  uniform vec3 uBoatPlanes[32];
  uniform vec2 uBoatCenter, uBoatAxis;
  uniform float uBoatHeave, uBoatRoll, uBoatPitch;
  bool insideBoat(vec3 p, out float contact, out float wet) {
    contact=0.; wet=0.; float px=max(fwidth(p.x),fwidth(p.z));
    vec2 r=p.xz-uBoatCenter;
    if (uBoatPointCount < 3 || dot(r,r)>4.) return false;

    vec2 across=vec2(uBoatAxis.y,-uBoatAxis.x);
    vec2 slope=across*uBoatRoll + uBoatAxis*uBoatPitch;
    float lift=(uBoatHeave-(p.y-.02)+dot(slope,r))/(1.+dot(slope,slope));
    r-=slope*lift;
    vec2 dir=r/max(.0001,length(r));
    float side=abs(dot(dir,across)), end=1.-smoothstep(0.,.275,side);



    float along2=1.-side*side, up=max(lift,0.);
    float flare=lift>0. ? .50+.70*along2+6.5*up : .34+.46*along2;
    vec2 q=r+dir*(.013+lift*flare+end*(.040+.66*up));
    float gap=-2.;
    for (int i=0; i<32; i++) {
      if (i >= uBoatPointCount) break;
      vec3 plane=uBoatPlanes[i];
      gap=max(gap,dot(q,plane.xy)-plane.z);
    }
    contact=(1.-smoothstep(.022,.124,gap))*(1.-smoothstep(9.,26.,distance(p,cameraPosition)));

    wet=(1.-smoothstep(.022,.040+.9*px,gap))*(1.-smoothstep(.10,.34,px));
    return gap<0.;
  }
`;var Qd=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function Zd(e){let t=new Uint8Array(e),o=new DataView(e),n=A=>o.getUint32(A,!0),a=n(48),s=n(64);if(n(12)||n(44)!==1||t[a+12]!==163||o.getUint16(a+10,!0)!==40||n(32)>1||n(36)!==1)throw new Error("not an opaque ETC1S picture");let r=n(20),i=n(24),m=n(40),f=0,p=0,c=0,d=0,u=(A,W)=>{f=A,p=A+W,c=d=0},l=A=>{for(;d<A;)c|=(f<p?t[f++]:0)<<d,d+=8;let W=c&(1<<A)-1;return c>>>=A,d-=A,W},x=A=>{for(;d<16;)c|=(f<p?t[f++]:0)<<d,d+=8;let W=A.of[c&A.mask],R=W>>>16;return c>>>=R,d-=R,W&65535},v=A=>{let W=0,R=0,B;do B=l(A+1),W|=(B&(1<<A)-1)<<R,R+=A;while(B>>A);return W},E=A=>{let W=Math.max(1,...A),R=new Uint32Array(1<<W),B=new Uint32Array(18),D=new Uint32Array(18);for(let L of A)L&&B[L]++;for(let L=1;L<17;L++)D[L+1]=D[L]+B[L]<<1;return A.forEach((L,C)=>{if(!L)return;let P=D[L]++,q=0;for(let Y=0;Y<L;Y++)q=q<<1|P&1,P>>=1;for(;q<R.length;q+=1<<L)R[q]=L<<16|C}),{of:R,mask:R.length-1}},w=()=>{let A=l(14);if(!A)return null;let W=new Array(21).fill(0),R=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],B=l(5);for(let C=0;C<B;C++)W[R[C]]=l(3);let D=E(W),L=new Array(A).fill(0);for(let C=0;C<A;){let P=x(D);if(P<17)L[C++]=P;else if(P===17)C+=l(3)+3;else if(P===18)C+=l(7)+11;else{let q=P===19?l(2)+3:l(7)+7,Y=L[C-1];for(;q-- >0;)L[C++]=Y}}return E(L)},b=o.getUint16(s,!0),y=o.getUint16(s+2,!0),g=[n(s+4),n(s+8),n(s+12)],M=s+20+20*m,_=new Uint32Array(b),h=new Uint32Array(y);u(M,g[0]);{let A=[w(),w(),w()],W=w(),R=l(1),B=[16,16,16],D=0;for(let L=0;L<b;L++){D=D+x(W)&7;for(let C=0;C<(R?1:3);C++)B[C]=B[C]+x(A[B[C]<=9?0:B[C]<=21?1:2])&31;R&&(B[1]=B[2]=B[0]),_[L]=(B[0]<<3|B[1]<<11|B[2]<<19|(D<<5|D<<2|3)<<24)>>>0}}u(M+g[0],g[1]);{if(l(2))throw new Error("a shared palette");let A=l(1),W=A?null:w(),R=[0,0,0,0],B=[3,2,0,1];for(let D=0;D<y;D++){let L=0;for(let C=0;C<4;C++){let P=R[C]=A||!D?l(8):x(W)^R[C];for(let q=0;q<4;q++){let Y=B[P>>2*q&3],j=4*q+C,$=j&7,ne=j>>3;L|=(Y&1)<<8*(3-ne)+$|Y>>1<<8*(1-ne)+$}}h[D]=L>>>0}}u(M+g[0]+g[1],g[2]);let z=w(),S=w(),k=w(),T=w(),H=l(13),N=[];for(let A=0;A<m;A++){let W=Math.max(1,r>>A),R=Math.max(1,i>>A),B=W+3>>2,D=R+3>>2,L=new Uint32Array(2*B*D),C=new Uint32Array(H),P=s+20+20*A,q=H>>1,Y=0,j=0,$=0,ne=0,X=0,oe=new Uint16Array(B),J=new Uint8Array(B+1);u(n(80+24*A)+n(P+4),n(P+8));for(let ae=0,ce=0;ae<D;ae++){let re=0;for(let ee=0;ee<B;ee++){ee&1||(ae&1?j=J[ee]:(ne?(ne--,j=$):(j=x(z),j===256?(ne=v(4)+2,j=$):$=j),J[ee]=j>>4));let I=j&3,Z=oe[ee];j>>=2,I===1?X=Z:I===2?X=re:I===3&&(X+=x(S),X>=b&&(X-=b)),re=Z,oe[ee]=X;let F;if(Y)Y--,F=y;else if(F=x(k),F===y+H){let O=x(T);Y=(O===63?v(7):O)+2,F=y}if(F>=y){let O=F-y;F=C[O],O&&(C[O]=C[O>>1],C[O>>1]=F)}else C[q++]=F,q===H&&(q=H>>1);L[ce++]=_[X],L[ce++]=h[F]}}N.push({data:new Uint8Array(L.buffer),width:W,height:R})}return{width:r,height:i,levels:N,srgb:t[a+13]===1&&t[a+14]===2}}var Vi=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(o=>o(Zd(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${Zd.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:o})=>{let[n,a]=this.#o.shift();o.wrong?a(new Error(o.wrong)):n(o)},this.#e.onerror=o=>{for(let[,n]of this.#o.splice(0))n(new Error(o.message||"the pictures' worker stopped"))}),new Promise((o,n)=>{this.#o.push([o,n]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:o,height:n,levels:a,srgb:s}=await this.#r(t),r=new Wf(a,o,n,bf,na);return r.minFilter=a.length>1?oa:vo,r.magFilter=vo,r.generateMipmaps=!1,r.needsUpdate=!0,r.colorSpace=s?Zo:Sf,r}load(t,o,n,a){fetch(t).then(s=>{if(!s.ok)throw new Error(t+" "+s.status);return s.arrayBuffer()}).then(s=>this._createTexture(s)).then(s=>o?.(s)).catch(s=>a?.(s))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var rr=.02,Ea=9.8,Jd=new K(.84,.24,.485).normalize(),Tx=`
  uniform float uPhase, uAmp, uFlex;
  attribute vec3 mark; varying vec3 vW, vN, vMark; varying vec2 vFlank;
  void main() {
    vMark = mark; vFlank = position.zy;
    vec3 p = position, n = normal;
    float u = clamp(.5 - p.z, 0., 1.);

    float env = .03 + .97 * u * u, ph = uPhase - u * 6.2832;
    float wave = uAmp * env * sin(ph), dWave = uAmp * (1.94 * u * sin(ph) - env * 6.2832 * cos(ph));

    float bend = uFlex * ((u - .45) * (u - .45) - .2), dBend = uFlex * 2. * (u - .45);
    float g = wave + bend, dg = -(dWave + dBend);
    p.x += g;
    n = normalize(vec3(n.x, n.y, n.z - dg * n.x));
    vec4 w = modelMatrix * vec4(p, 1.);
    vW = w.xyz; vN = normalize(mat3(modelMatrix) * n);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,Ax=`
  uniform vec3 uSun; uniform float uSea, uWet;
  varying vec3 vW, vN, vMark; varying vec2 vFlank;
  void main() {
    if (vW.y < uSea - .004) discard;
    vec3 V = normalize(cameraPosition - vW), N = normalize(vN); if (dot(N, V) < 0.) N = -N;

    bool fin = vMark.z > 1.5 && vMark.z < 2.5, eye = vMark.z > 2.5; float px = fwidth(vFlank.x) + fwidth(vFlank.y), near = 1. - smoothstep(.006, .022, px), head = smoothstep(.29, .34, vFlank.x) * (fin ? 0. : 1.);
    float lay = .0042 * sin(vFlank.x * 31. + 2. * sin(vFlank.x * 13.)) + .0022 * sin(vFlank.x * 83. + vFlank.y * 160.), y = vFlank.y + lay;
    vec3 wash = mix(vec3(.66, .61, .50), vec3(.330, .430, .460), smoothstep(-.044, -.022, y)); wash = mix(wash, vec3(.030, .072, .098), smoothstep(.010 + .012 * head, .024 + .016 * head, y));
    float bars = smoothstep(.2, .9, sin((y + .5) * 6.28318 * 62.)) * (1. - smoothstep(.05, .10, abs(y - .012))) * (1. - head); wash *= 1. - .22 * bars * near;
    float plate = .322 + .020 * sin((vFlank.y + .07) * 22.), gill = 1. - smoothstep(.0015, .0045 + px, abs(vFlank.x - plate)); gill *= 1. - smoothstep(.040, .062, abs(vFlank.y + .004));
    float lips = (1. - smoothstep(.0010, .0030 + px, abs(vFlank.y + .0045 + .10 * (.5 - vFlank.x)))) * smoothstep(.462, .470, vFlank.x);
    wash = mix(wash, wash * vec3(1.12, 1.02, .84) + vec3(.03, .025, .005), head * smoothstep(.02, -.03, vFlank.y) * .8); wash *= (1. - .55 * gill * max(near, .4)) * (1. - .7 * lips);
    if (fin) { float ray = abs(fract(vMark.y * 9.) - .5) * 2.; wash = mix(wash, mix(vec3(.080, .115, .130), vec3(.22, .25, .24), vMark.x), smoothstep(.0, .45, vMark.x)) * (1. - .28 * near * smoothstep(.62, .95, ray)); }
    if (eye) { float soft = clamp(px / .0125, .02, .4), q = vMark.x; wash = mix(vec3(.010, .012, .020), vec3(.62, .52, .24), smoothstep(.50 - soft, .50 + soft, q)); wash = mix(wash, vec3(.05, .06, .07), smoothstep(.84 - soft, .96, q)); }
    vec3 albedo = wash;

    float flank=(vMark.z<1.5?1.:0.)*(1.-smoothstep(.27,.33,vFlank.x))*(1.-smoothstep(.31,.45,-vFlank.x))*(1.-smoothstep(.002,.022,abs(y+.012)));
    vec2 scales=vFlank*vec2(42.,64.); float visibleScale=1.-smoothstep(.19,.48,max(fwidth(scales.x),fwidth(scales.y))), arc=cos(6.28318*scales.x+1.4*sin(scales.y*6.28318));
    albedo+=vec3(.060,.082,.088)*flank*(1.+.36*visibleScale*arc);
    vec3 sky = vec3(.55, .66, .82), sea = vec3(.34, .42, .46), sun = vec3(1., .91, .76) * 1.3;
    float d = max(dot(N, uSun), 0.); d = mix(d, .16 + .62 * smoothstep(.20, .30, d + lay * 3.) + .22 * smoothstep(.62, .72, d), .7 * (1. - head));
    vec3 c = albedo * (mix(sea, sky, N.y * .5 + .5) * 1.05 + sun * d);
    float lum = dot(albedo, vec3(.3, .55, .15));
    float spec = pow(max(dot(N, normalize(uSun + V)), 0.), 60.) * (.5 + 1.5 * lum) * uWet;
    float fres = pow(1. - max(dot(N, V), 0.), 4.);
    c += sun * spec + sky * fres * .36 * uWet;
    if (eye) c += vec3(.9) * smoothstep(.93, .97, dot(N, normalize(V + vec3(.10, .75, .10))));
    c += flank * uWet * vec3(.28,.235,.15) * smoothstep(.54,.94,dot(reflect(-V,N),uSun));
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }`,em=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,tm=11,Rx=`
  uniform float uS, uR0, uR1, uH, uSeed, uPx;
  varying vec4 vC; varying vec3 vO; varying float vPix;
  float h1(float n) { return fract(sin(n * 127.1 + uSeed * 311.7) * 43758.5453); }
  void main() {
    float id = position.z, v = position.y; vec3 p; vPix = 1.;
    if (id < -.5) {
      float a = position.x * 3.14159265, up = uS * (2.1 - 9.4 * uS) * (.55 + .30 * sin(a * 2. + uSeed * 40.) + .20 * sin(a * 5. + uSeed * 17.));
      vO = vec3(cos(a), .3, sin(a)); float r = mix(uR0, uR1, min(1., uS * 9.)) + v * max(up, 0.) * .55; p = vec3(vO.x * r, v * max(up, 0.) * uH * 2.6, vO.z * r); vC = vec4(position.x, v, id, uS / .19);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); return;
    }
    float a = (id + .85 * h1(id)) * 6.2831853 / ${tm.toFixed(1)}, big = h1(id + 20.), V = sqrt(19.6 * uH * mix(.22, 1.15, big * big)), lean = mix(.20, .52, h1(id + 40.)), T = .05 + .07 * h1(id + 60.), late = (1. - v) * min(uS, T), s = uS - late, k = 1. - .72 * late / T;
    vO = vec3(cos(a), 0., sin(a)); float out_ = lean * (.35 + 1.15 * v * v); vec3 go = (vO * out_ + vec3(-vO.z, 0., vO.x) * (h1(id + 80.) - .5) * .5 * v + vec3(0., 1., 0.)) * V * k; p = vO * uR1 * .8 + go * s - vec3(0., 4.9 * s * s, 0.);
    vec4 w = modelViewMatrix * vec4(p, 1.); vec3 run = mat3(modelViewMatrix) * (go - vec3(0., 9.8 * s, 0.) + vO * .001); vec2 n = normalize(vec2(run.y, -run.x) + 1e-5);
    float wide = (.016 + .020 * big) * mix(1., .16, pow(v, .55)) * (1. - .5 * smoothstep(.08, .40, uS)) * (1. + 1.3 * smoothstep(.84, .93, v)) * (1. - smoothstep(.93, 1., v)) * smoothstep(0., .03, uS), least = .8 * uPx * -w.z; vPix = min(1., wide / least); w.xy += n * position.x * max(wide, least);
    vC = vec4(position.x, v, id, p.y); gl_Position = projectionMatrix * w;
  }`,Lx=`
  uniform float uS, uSeed; uniform vec3 uSun;
  varying vec4 vC; varying vec3 vO; varying float vPix;
  ${em}
  void main() {
    float a_, lit, px = fwidth(vC.y) + 1e-4;
    if (vC.z < -.5) {
      float n = vn3(vec3(vO.x * 3.2, vO.z * 3.2, uSeed * 19.)), top = .45 + .55 * n, lip = 1. - smoothstep(.10, .16 + px, top - vC.y);
      lit = smoothstep(-.1, .1, dot(vO, uSun)); a_ = smoothstep(0., px, top - vC.y) * smoothstep(.30, .42, n + .25 * (1. - vC.w)) * mix(.20, .62, lip) * (1. - smoothstep(.55, 1., vC.w));
    } else {
      float e = vC.x, n = vn3(vec3(vC.y * 7., vC.z * 5.3, uSeed * 23.)), part = smoothstep(.10, .42, uS) * (.35 + .65 * vC.y), body = smoothstep(part - .10, part + .10, n + .12) * smoothstep(1., .7, abs(e));
      vec3 side = normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0])); lit = smoothstep(-.12, .12, e * sign(dot(side, uSun)) + .35 * dot(vO, uSun) + .15);
      a_ = body * mix(.26, .74, max(lit * .8, smoothstep(.80, .90, vC.y))) * smoothstep(-.004, .006, vC.w) * vPix;
    }
    if (a_ < .02) discard;
    vec3 c = mix(vec3(.52, .70, .76), vec3(1., .95, .84), lit);
    gl_FragColor = vec4(c * c, a_);
    #include <colorspace_fragment>
  }`;function Hx(){let e=[],t=[],o=(a,s,r)=>{let i=e.length/3;for(let m=0;m<=s;m++)for(let f=0;f<=a;f++)e.push(f/a*2-1,m/s,r);for(let m=0;m<s;m++)for(let f=0;f<a;f++){let p=i+m*(a+1)+f;t.push(p,p+1,p+a+1,p+1,p+a+2,p+a+1)}};o(40,2,-1);for(let a=0;a<tm;a++)o(2,14,a);let n=new Oe;return n.setAttribute("position",new Ve(e,3)),n.setIndex(t),n}var Dx=`
  attribute vec3 aP0, aV0; attribute float aT0, aSize;
  uniform float uT, uPx, uSea;
  varying vec2 vQ; varying float vA;
  void main() {
    float s = uT - aT0;
    vec3 v = aV0 + vec3(0., -9.8, 0.) * s, p = aP0 + aV0 * s + vec3(0., -4.9, 0.) * s * s;
    float alive = step(0., s) * step(s, 1.6) * step(uSea - .01, p.y);
    vec4 pv = viewMatrix * vec4(p, 1.);
    vec3 vv = mat3(viewMatrix) * v;
    vec2 dir = vv.xy / max(length(vv.xy), 1e-4);
    vec2 perp = vec2(dir.y, -dir.x);
    float size = aSize * (1. - .45 * clamp(s / 1.2, 0., 1.));
    float minW = 1.6 * uPx * -pv.z;
    float w = max(size * .7, minW), len = max(size + length(v) * .016, minW);
    pv.xy += dir * position.y * len * .5 + perp * position.x * w * .5;
    vQ = position.xy; vA = alive * min(1., size / max(minW, 1e-4) + .35);
    gl_Position = projectionMatrix * pv;
    if (alive < .5) gl_Position = vec4(2., 2., 2., 1.);
  }`,Bx=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.20,.38,.48), vec3(.92,.84,.66), step(-.05, vQ.y + .5 * vQ.x)), a);
    #include <colorspace_fragment>
  }`,Wx=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Nx=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Cx=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${em}
  void main() {

    float r = length(vQ), g = atan(vQ.y, vQ.x), px = fwidth(r) + 1e-4, a = 0., n = 0.;
    for (int i = 0; i < 2; i++) {
      float k = float(i), go = clamp(uAge * (1. + .25 * k) - .10 * k, 0., 1.), way = mix(.16, .90 - .30 * k, sqrt(go)) + .030 * sin(g * 3. + uSeed * 30. + k) + .016 * sin(g * 7. - uSeed * 19.);
      n = vn3(vec3(cos(g + k) * 1.1, sin(g + k) * 1.1, uSeed * 40. + k * 9.)) - .26 * go * smoothstep(.45, .75, vn3(vec3(cos(g) * 3.1, sin(g) * 3.1, uSeed * 23. + k * 4.))); float on = n - mix(.30, .56, go) - .17 * k, thick = .034 * mix(.34, 1., abs(dot(normalize(cameraPosition.xz - vW.xz), vQ / max(r, .01)))) * smoothstep(0., .30, on) * (1. - .45 * go) * (.35 + 1.3 * vn3(vec3(cos(g) * 2.4, sin(g) * 2.4 + k * 5., uSeed * 7.)));
      a = max(a, (1. - smoothstep(thick - px, thick + px, abs(r - way))) * smoothstep(0., .03, on) * step(.001, go) * (1. - .35 * k)); }
    a *= uOpacity * (1. - smoothstep(.55, 1., uAge)) * smoothstep(0., .04, uAge);
    if (a < .02) discard;
    gl_FragColor = vec4(vec3(.80, .79, .70), a * .50);
    #include <colorspace_fragment>
  }`;function om({scene:e,camera:t,rand:o=Math.random}){let n=(F,O)=>F+(O-F)*o(),a=0,s=[0,1,2].map(()=>{let F={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:Jd},uSea:{value:rr},uWet:{value:1}},O=new _e(new Oe,new ft({uniforms:F,vertexShader:Tx,fragmentShader:Ax,side:je,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:F,leap:null}}),r=s[0].mesh,i=!1;function m(F){for(let O of s)O.mesh.geometry=F;i=!0}let f=Hx(),p={value:.001},c=Array.from({length:6},()=>{let F={uS:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uSun:{value:Jd},uPx:p},O=new _e(f,new ft({uniforms:F,vertexShader:Rx,fragmentShader:Lx,transparent:!0,depthWrite:!1,side:je,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:F,t0:-1e9,life:1}}),d=new wi(.5,40).rotateX(-Math.PI/2),u=Array.from({length:6},()=>{let F={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new K}},O=new _e(d,new ft({uniforms:F,vertexShader:Nx,fragmentShader:Cx,transparent:!0,depthWrite:!1,fog:!1}));return O.visible=!1,O.frustumCulled=!1,O.renderOrder=-1,e.add(O),{mesh:O,u:F,t0:-1e9,life:1,r:.5}}),l=new Wo(1,1),x={value:1},v=Array.from({length:8},()=>{let F={uAge:{value:0},uOpacity:{value:.2},uDay:x},O=new _e(l,new ft({uniforms:F,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Wx,transparent:!0,depthWrite:!1,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:F,t0:-1e9,life:1.3,p:new K,size:.4}}),E=160,w=new Oe,b=new Float32Array(E*12),y=[];for(let F=0;F<E;F++){b.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],F*12);let O=F*4;y.push(O,O+1,O+2,O,O+2,O+3)}w.setAttribute("position",new ge(b,3)),w.setIndex(y),w.userData.dynamic=!0;let g=new ge(new Float32Array(E*12),3),M=new ge(new Float32Array(E*12),3),_=new ge(new Float32Array(E*4).fill(-1e9),1),h=new ge(new Float32Array(E*4),1);w.setAttribute("aP0",g),w.setAttribute("aV0",M),w.setAttribute("aT0",_),w.setAttribute("aSize",h);let z={uT:{value:0},uPx:p,uSea:{value:rr}},S=new _e(w,new ft({uniforms:z,vertexShader:Dx,fragmentShader:Bx,transparent:!0,depthWrite:!1,side:je,fog:!1}));S.frustumCulled=!1,S.visible=!1,e.add(S);let k=0,T=-1;function H(F,O,U,ie=a){let de=k;k=(k+1)%E;for(let me=de*4;me<de*4+4;me++)g.setXYZ(me,F.x,F.y,F.z),M.setXYZ(me,O.x,O.y,O.z),_.setX(me,ie),h.setX(me,U);g.needsUpdate=M.needsUpdate=_.needsUpdate=h.needsUpdate=!0,T=Math.max(T,ie+1.7)}let N=null,A=0,W=[-1e9,-1e9,-1e9,-1e9];function R(F){N=F}let B=F=>F.reduce((O,U)=>a-U.t0>U.life?U:a-O.t0>a-U.t0?O:U,F[0]),D=new K,L=new K;function C(F,O,U,ie,de=0){let me=U?1+.6*de:.45,Q=U?.8:.5,se=B(c);se.t0=a,se.life=Q,se.mesh.position.set(F,rr-.01,O),se.mesh.visible=!0,se.u.uR0.value=U?.08:.04,se.u.uR1.value=U?.15*me:.08,se.u.uH.value=U?n(.29,.38)*me:n(.17,.24),se.u.uSeed.value=o();let ue=B(u);ue.t0=a+(U?.13:.07),ue.life=U?3.2:2,ue.r=U?.55*me:.3,ue.mesh.position.set(F,rr+.004,O),ue.u.uSeed.value=o(),ue.u.uC.value.set(F,rr,O);let xe=Math.round(U?n(22,34)*Math.min(me,1.4):n(8,12)),Se=se.u.uR1.value;for(let Me=0;Me<xe;Me++){let Re=n(0,Math.PI*2),He=n(55,80)*Math.PI/180,ke=U?n(1.5,3):n(1.1,2.2);D.set(F+Math.cos(Re)*Se*.8,rr+n(.02,.12),O+Math.sin(Re)*Se*.8),L.set(Math.cos(Re)*Math.cos(He)*ke+ie.x*.15,Math.sin(He)*ke,Math.sin(Re)*Math.cos(He)*ke+ie.z*.15),H(D,L,n(.015,.03),a+(U?.06:0)+n(0,.05))}if(U){let Me=B(v);Me.t0=a,Me.life=n(.7,1),Me.size=n(.35,.5)*me,Me.p.set(F,rr+n(.1,.2),O),Me.u.uOpacity.value=n(.03,.05)}if(N){let Me=A;A=(A+1)%4,N[Me].set(F,O,0,U?1:.6),W[Me]=a}}let P=new Mt,q=new Mt,Y=new Ee,j=new K(0,1,0),$=new K(0,0,1),ne=new K,X=new K,oe=new K;function J(F,O,U=n(0,Math.PI*2)){let ie=i&&s.find(We=>!We.leap);if(!ie)return!1;let de=n(.5,.66),me=n(.4,.75),Q=.55*de,se=me+Q,ue=Math.sqrt(2*se/Ea),xe=2*ue,Se=Ea*ue,Me=n(1.7,2.6),Re=Me/xe,He=(Se-Math.sqrt(Se*Se-2*Ea*Q))/Ea,ke=o()<.55?n(.6,1):n(0,.3);return ie.leap={t0:a,L:de,dur:xe,vy:Se,vh:Re,dir:new K(Math.cos(U),0,Math.sin(U)),x0:F,z0:O,depth:Q,tOut:He,tIn:xe-He,roll:(o()<.5?-1:1)*(.15+.75*ke),slap:ke,kick:o()<.5?-1:1,phase:n(0,6.28),crossed:0},ie.mesh.scale.setScalar(de),ie.mesh.visible=!0,!0}let ae=[];function ce(F){if(!i)return!1;let O=a,U=n(0,Math.PI*2),ie=null;for(let de of F){let me=de===ie;ie=de,me||(U=n(0,Math.PI*2)),ae.push({at:O,x:de.x+(me?n(-1.6,1.6):0),z:de.z+(me?n(-1.6,1.6):0),a:U+n(-.5,.5)}),O+=me?n(.25,1.1):n(.4,2.2)}return!0}function re(F,O,U){return U.set(F.x0+F.dir.x*F.vh*O,rr-F.depth+F.vy*O-.5*Ea*O*O,F.z0+F.dir.z*F.vh*O)}function ee(F,O){let U=F.leap,ie=a-U.t0,de=F.u;if(ie>U.dur+.25){F.leap=null,F.mesh.visible=!1;return}re(U,ie,F.mesh.position);let me=Math.max(0,ie-.05);X.set(U.dir.x*U.vh,U.vy-Ea*me,U.dir.z*U.vh),Y.lookAt(X,ne,j),P.setFromRotationMatrix(Y);let Q=Math.min(1,Math.max(0,(ie-U.tOut)/Math.max(U.tIn-U.tOut,.01)));P.multiply(q.setFromAxisAngle($,U.roll*(Q*Q*(3-2*Q)))),F.mesh.quaternion.copy(P);let se=ie-U.tOut,ue=ie<U.tOut?1:Math.exp(-Math.max(0,se)/.12);U.phase+=O*(ie<U.tOut?8:5)*6.2832,de.uPhase.value=U.phase,de.uAmp.value=.1*ue+.012,de.uFlex.value=U.kick*.5*(.15*I(.55,.95,Q)-.1*Math.exp(-Math.max(0,se)/.1)*(ie>U.tOut?1:0)),se>0&&se<.22&&o()<Math.min(1,O*50)&&(F.mesh.localToWorld(oe.set(0,0,-.42)),H(oe,X.clone().multiplyScalar(.5).add(L.set(n(-.4,.4),n(-.2,.5),n(-.4,.4))),n(.025,.045))),U.crossed===0&&ie>=U.tOut&&(U.crossed=1,re(U,U.tOut,D),C(D.x,D.z,!1,X)),U.crossed===1&&ie>=U.tIn&&(U.crossed=2,re(U,U.tIn,D),C(D.x,D.z,!0,X,U.slap))}function I(F,O,U){let ie=Math.min(1,Math.max(0,(U-F)/(O-F)));return ie*ie*(3-2*ie)}function Z(F){a+=F;for(let O=ae.length-1;O>=0;O--)if(a>=ae[O].at){let U=ae.splice(O,1)[0];J(U.x,U.z,U.a)}for(let O of s)O.leap&&ee(O,F);for(let O of c){let U=(a-O.t0)/O.life;O.mesh.visible=U>=0&&U<=1,O.mesh.visible&&(O.u.uS.value=a-O.t0)}for(let O of u){let U=(a-O.t0)/O.life;O.mesh.visible=U>=0&&U<=1,O.mesh.visible&&(O.u.uAge.value=U,O.mesh.scale.setScalar(2*O.r*(.45+.55*(1-Math.pow(1-Math.min(1,U*3),2)))))}for(let O of v){let U=(a-O.t0)/O.life;O.mesh.visible=U>=0&&U<=1,O.mesh.visible&&(O.u.uAge.value=U,O.mesh.position.copy(O.p).y+=.12*U*O.life,O.mesh.quaternion.copy(t.quaternion),O.mesh.scale.setScalar(O.size*(.7+.6*U)))}if(S.visible=a<T,z.uT.value=a,S.visible&&(p.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),N)for(let O=0;O<4;O++){let U=a-W[O];U>4.5?N[O].w=0:N[O].z=U}}return{fish:r,fishes:s.map(F=>F.mesh),setBody:m,setRipples:R,setDay(F){x.value=F},start:J,school:ce,update:Z,splash:C,parts:{crowns:c,foams:u,mists:v,drops:S},get active(){return ae.length>0||s.some(F=>F.leap)},get ready(){return i}}}var{sin:_a,cos:ms,PI:za,min:_r,max:zr,hypot:Px,abs:am}=Math,Gc=2*za,Ox=(e,t,o)=>e+(t-e)*o,Fx=.4,qx=.02,Ix=1.15,Gx=new Ee;var Vt=6,ka=7,nm=[.9,1.02,1.08,1.04,.92,.66],Ux=.088,rm={full:[0,3,1,4,0,2,5,Vt,Vt,Vt,Vt,Vt,ka,ka],light:[0,3,1,4,2,Vt,Vt,Vt,ka,ka]},Vx=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],$x=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],jx=(e,t)=>{let o=e.length-1,n=_r(o-1e-6,zr(0,t*o)),a=Math.floor(n),s=n-a,r=i=>e[zr(0,_r(o,i))];return[0,1].map(i=>{let m=r(a-1)[i],f=r(a)[i],p=r(a+1)[i],c=r(a+2)[i];return .5*(2*f+(p-m)*s+(2*m-5*f+4*p-c)*s*s+(3*f-m-3*p+c)*s*s*s)})};function Kx(e,t,o){let n=jx(t?$x:Vx,o),a=(i,m)=>zr(0,1-am(o-i)/m),s=zr(0,_r(1,(n[0]-.35)/.3)),r=1;return e===1&&(r+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(r+=s*(t?.022*ms(o*Gc*11)+(e===2?0:.1*a(.5,.06)):.016*ms(o*Gc*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(r-=t?.05:.03*a(.4,.2)),[n[0]*r,n[1]*r]}function Xx(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},o={pos:[],nor:[],part:[],ink:[],index:[]},n=(r,i,m,f,p)=>(r.pos.push(...i),r.nor.push(...m),r.part.push(...f),r.ink.push(...p),r.pos.length/3-1);e.forEach((r,i)=>{let m=i*7%10/10,f=(c,d)=>c.forEach(([u,l,x,v,E],w)=>{let b=c[zr(0,w-1)],y=c[_r(c.length-1,w+1)],g=-(y[1]-b[1])/(am(y[0]-b[0])+1e-6);for(let M=0;M<d;M++){let _=M/d*Gc,h=Px(1,g),z=n(t,[l*ms(_),v+x*_a(_),u],[ms(_)/h,_a(_)/h,g/h],[i,0,m,r],E);if(w){let S=z-d,k=z-M+(M+1)%d;t.index.push(S,k-d,z,k-d,k,z)}}}),p=(c,d,u)=>c.forEach((l,x)=>{let v=n(t,[l[0]-d,l[1],l[2]],[0,1,0],[i,0,m,r],u);n(t,[l[0]+d,l[1]+d,l[2]],[0,1,0],[i,0,m,r],u),x&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(r<6){let c=Ux*nm[r],d=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][r],u=d.map(x=>x*.42),l=nm[r];f([[-.03,3e-4,3e-4,0,u],[-.0285,.0026,.0024,0,u],[-.024,.0033,.003,0,u],[-.0205,.0024,.0024,0,u],[-.016,.0044,.0044,4e-4,d],[-.008,.0054,.0052,6e-4,d],[-.001,.004,.004,0,d],[.004,.0032,.0031,0,u],[.014,.0036,.0034,-4e-4,u],[.026,.0026,.0025,-.0012,u],[.035,4e-4,4e-4,-.002,u]].map(([x,v,E,w,b])=>[x*l,v*l,E*l,w*l,b]),8);for(let x of[-1,1]){p([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(v=>v.map(E=>E*l)),42e-5*l,[.1,.075,.055]),p([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(v=>v.map(E=>E*l)),.0011*l,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])p([[x*.003,-.003,v],[x*.009,-.004,v-.003],[x*.012,-.013,v-.001]].map(E=>E.map(w=>w*l)),4e-4*l,[.08,.06,.045])}for(let x of[-1,1])for(let v of[1,0]){let w=[.34,.72,1],b=v?5e-4:-.0085,y=n(t,[x*.0028*l,.0016,b*l],[0,1,0],[i,x*(1+v),0,r],[0,0,0]),g=w.map(M=>Array.from({length:27},(_,h)=>{let[z,S]=Kx(r,v,h/26).map(T=>T*M),k=.055*_a(_r(1,z)*za)+(v?0:.01);return n(t,[x*(.0028*l+z*c),.0016+k*c,b*l-S*c],[-x*.16*ms(_r(1,z)*za),1,0],[i,x*(1+v),M,r],[z,S,h/26])}));for(let M=0;M<26;M++){t.index.push(y,g[0][M],g[0][M+1]);for(let _ of[0,1])t.index.push(g[_][M],g[_+1][M],g[_][M+1],g[_][M+1],g[_+1][M],g[_+1][M+1])}}}else if(r===Vt){let c=[.016,.014,.013],d=[.62,.37,.03],u=[.72,.68,.58];f([[-.018,3e-4,3e-4,-.001,c],[-.0172,.0034,.0032,-.001,c],[-.0135,.0043,.0042,-6e-4,c],[-.0112,.004,.004,0,d],[-.0085,.0068,.0066,8e-4,d],[-.0062,.0077,.0075,.001,c],[-.001,.0076,.0074,8e-4,c],[.0015,.0066,.0064,4e-4,d],[.004,.008,.0076,2e-4,d],[.0058,.0085,.0081,0,c],[.011,.0084,.0079,-8e-4,c],[.0128,.0078,.0074,-.0012,u],[.0168,.0052,.005,-.0024,u],[.019,4e-4,4e-4,-.0032,u]],10);for(let l of[-1,1]){p([[l*.0012,.0016,-.0168],[l*.0036,.0052,-.0205],[l*.0052,.0034,-.0238]],45e-5,c),[-.008,-.004,.001].forEach((x,v)=>p([[l*.0045,-.004,x],[l*.0085,-.0075,x+.001+.002*v],[l*.0075,-.0125,x+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:c));for(let x of[0,1])a(i,l,x,x?.0125:.0185,x?.0052:.0068,[l*.0052,.0062,x?-.001:-.004],r,.28)}}else{let c=[.1,.3,.06],d=[.02,.2,.52],u=[.012,.022,.03],l=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,l],[-.032,.0048,.0036,0,l],[-.0285,.0062,.0046,0,l],[-.025,.005,.004,0,l],[-.0238,.0022,.0022,0,u],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,u]];for(let v=0;v<=18;v++){let E=v/18;x.push([E*.078,Ox(.0032,.0021,E**.6)*(1+.22*zr(0,E-.8)*5),.0024,-.0016*_a(E*za*.9)-.004*E*E,v%2?d:v%4?[.016,.11,.3]:u])}x.push([.08,3e-4,3e-4,-.004,u]),f(x,8);for(let v of[-1,1]){p([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,u);for(let E of[0,1])a(i,v,E,.064,E?.0185:.015,[v*.003,.0062,E?-.005:-.015],r,E?-.1:.1)}}});function a(r,i,m,f,p,c,d,u){let l=d===Vt?7:12,x=-1;for(let v=0;v<=l;v++){let E=v/l,w=p*(d===Vt?_a(za*(.08+.88*E))**.7:_r(1,.22+3.2*E)**.7*(1-zr(0,(E-.72)/.28)**2.2)**.5*(m?1-.25*E:.78+.22*E)),b=-u*f*E,y=[.38,-.62].map(g=>n(o,[c[0]+i*E*f,c[1]+.04*f*_a(E*za),c[2]+b-g*w],[0,1,0],[r,i*(1+m),E,d],[E*f,g*w,g>0?0:1]));x>=0&&o.index.push(x,x+1,y[0],x+1,y[1],y[0]),x=y[0]}}let s=r=>{let i=new Oe;for(let[m,f,p]of[["position",3,r.pos],["normal",3,r.nor],["part",4,r.part],["ink",3,r.ink]])i.setAttribute(m,new Ve(p,f));return i.setIndex(r.index),i.boundingSphere=new yn(new K,1e4),i};return{solid:s(t),clear:s(o)}}var Yx=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,sm=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,Zx=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
float wpHash(vec2 p) { return fract(sin(dot(p, vec2(27.1, 91.7))) * 43758.5); }
vec3 wingPaint(float kind, vec2 q, float r, float u, float hind, float under, float px) {
  float ang = atan(q.y + .10, q.x + .02), line = abs(fract(ang * 5.6 + .20 * q.x) - .5) * length(q + vec2(.02, .10)) / 5.6, vein = (1. - smoothstep(.0035, .0055 + px, line)) * smoothstep(.20, .42, length(q)) * (1. - smoothstep(.010, .035, px));
  float dust = mix(.55, 1., 1. - smoothstep(.10 - px, .115 + px, length(q) + .012 * sin(ang * 30.))) * (1. - smoothstep(.185 - px, .200 + px, length(q) + .020 * sin(ang * 23.))), rim = smoothstep(.17, .24, u) * (1. - smoothstep(.76, .82, u)), edge = r * rim, scale = .93 + .14 * wpHash(floor(q * 95.)) * (1. - smoothstep(.004, .012, px)); vec3 c;
  if (kind < .5) { c = vec3(.80, .78, .69); if (hind < .5) { c = mix(c, vec3(.075, .070, .066), smoothstep(.292 + px, .280 - px, length(q - vec2(1.00, .66)) + .014 * sin(ang * 46.)) * .92); c = mix(c, vec3(.060, .056, .052), max(wpSpot(q, vec2(.60, .265), vec2(.062, .056), px), .85 * wpSpot(q, vec2(.60, .065), vec2(.054, .046), px))); } else c = mix(c, vec3(.075, .070, .066), .85 * wpSpot(q, vec2(.50, .015), vec2(.060, .040), px)); c = mix(c, vec3(.36, .35, .33), dust * .7); c = mix(c, vec3(.76, .72, .38), under * (.35 + .45 * hind)); c *= 1. - .16 * vein; }
  else if (kind < 1.5) { c = mix(vec3(.80, .74, .085), vec3(.66, .70, .22), under * .8); c = mix(c, vec3(.62, .17, .015), hind < .5 ? wpSpot(q, vec2(.50, .25), vec2(.030), px) : wpSpot(q, vec2(.42, -.20), vec2(.036), px)); c *= 1. - .22 * vein; c = mix(c, vec3(.42, .22, .05), smoothstep(.955, .99, edge) * .6); c *= 1. - .25 * dust; }
  else if (kind < 2.5) { vec3 night = vec3(.022, .016, .014); c = mix(night, vec3(.075, .045, .026), dust); vec3 red = vec3(.74, .105, .018);
    if (hind < .5) { vec2 d = q - vec2(.36, .335); float along = dot(d, normalize(vec2(.46, -.36))), off = dot(d, normalize(vec2(.36, .46))) + .05 * sin(along * 5.2); c = mix(c, red, smoothstep(.056 + px, .050, abs(off)) * smoothstep(-.02, .02, along) * smoothstep(.60, .57, along)); float w = max(wpSpot(q, vec2(.655, .455), vec2(.036, .066), px), max(wpSpot(q, vec2(.800, .505), vec2(.030, .026), px), max(wpSpot(q, vec2(.855, .440), vec2(.022), px), wpSpot(q, vec2(.850, .355), vec2(.024), px)))); c = mix(c, vec3(.82, .80, .76), w); }
    else { float band = smoothstep(.815, .845, edge) * smoothstep(.36, .42, u) * (1. - smoothstep(.70, .76, u)); c = mix(c, red, band); c = mix(c, night, band * wpSpot(vec2(fract(u * 14.) - .5, (r - .915) * 5.), vec2(0.), vec2(.24), .06)); }
    c = mix(c, mix(vec3(.060, .046, .036), vec3(.17, .13, .10), wpHash(floor(q * 26.))), under * (hind < .5 ? .35 : .92)); }
  else if (kind < 3.5) { c = vec3(.36, .050, .016); c = mix(c, vec3(.11, .040, .022), dust * .8); c = mix(c, vec3(.060, .044, .036), smoothstep(.86, .93, edge)); vec2 e = hind < .5 ? vec2(.800, .455) : vec2(.565, -.125), d = (q - e) / (hind < .5 ? vec2(.150, .155) : vec2(.150, .150)); float l = length(d), a = px / .15;
    if (hind < .5) { float bars = max(wpSpot(q, vec2(.32, .255), vec2(.060, .075), px), wpSpot(q, vec2(.56, .425), vec2(.075, .070), px)); c = mix(c, vec3(.020, .015, .014), bars); c = mix(c, vec3(.74, .52, .15), max(wpSpot(q, vec2(.445, .355), vec2(.045, .060), px), wpSpot(q, vec2(.680, .500), vec2(.045, .055), px)));
      c = mix(c, vec3(.76, .54, .16), smoothstep(1.02 + a, 1.02 - a, l)); c = mix(c, mix(vec3(.30, .045, .030), vec3(.14, .13, .42), smoothstep(-.2, .7, d.x + .3 * d.y)), smoothstep(.80 + a, .80 - a, l)); c = mix(c, vec3(.035, .018, .020), smoothstep(.40 + a, .40 - a, length(d - vec2(-.12, .02)))); float dots = wpSpot(vec2(fract((u - .36) * 26.) - .5, (r - .80) * 9.), vec2(0.), vec2(.17), .08) * smoothstep(.44, .46, u) * smoothstep(.62, .60, u); c = mix(c, vec3(.66, .68, .80), dots * .85); }
    else { c = mix(c, vec3(.60, .50, .36), smoothstep(1.06 + a, 1.06 - a, l) * .9); c = mix(c, vec3(.016, .014, .020), smoothstep(.90 + a, .90 - a, l)); c = mix(c, vec3(.115, .175, .62), smoothstep(.60 + a, .56 - a, length(d - vec2(.02, .03)))); c = mix(c, vec3(.03, .03, .07), smoothstep(.24 + a, .20, length((d - vec2(.0, .02)) * vec2(.7, 1.6)))); }
    c = mix(c, mix(vec3(.020, .016, .015), vec3(.055, .042, .034), wpHash(floor(vec2(q.x * 8., q.y * 60.)))), under * .95); }
  else if (kind < 4.5) { c = mix(vec3(.72, .155, .018), vec3(.80, .33, .045), smoothstep(.62, .85, r) * .6); vec3 ink = vec3(.022, .017, .016), gold = vec3(.80, .56, .15);
    if (hind < .5) { float k = max(wpSpot(q, vec2(.270, .225), vec2(.060, .075), px), max(wpSpot(q, vec2(.500, .390), vec2(.056, .085), px), wpSpot(q, vec2(.735, .505), vec2(.050, .080), px))), g = max(wpSpot(q, vec2(.385, .315), vec2(.052, .060), px), wpSpot(q, vec2(.620, .455), vec2(.052, .060), px)); c = mix(mix(c, gold, g), ink, k); c = mix(c, vec3(.82, .80, .74), wpSpot(q, vec2(.815, .545), vec2(.030, .036), px)); c = mix(c, ink, max(wpSpot(q, vec2(.655, .235), vec2(.036), px), max(wpSpot(q, vec2(.640, .110), vec2(.036), px), wpSpot(q, vec2(.425, .055), vec2(.075, .050), px)))); }
    else c = mix(ink * 1.6, c, smoothstep(.44, .50, r + .05 * sin(u * 30.)));
    float hem = smoothstep(.845, .870, edge); c = mix(c, ink, hem); c = mix(c, vec3(.16, .30, .74), hem * wpSpot(vec2(fract(u * 17.) - .5, (r - .915) * 7.), vec2(0.), vec2(.30, .26), .06) * smoothstep(.30, .36, u)); c = mix(c, vec3(.20, .13, .08), smoothstep(.965, .975, edge)); c *= 1. - .30 * dust; c = mix(c, mix(vec3(.045, .036, .030), vec3(.24, .18, .11), smoothstep(.45, .55, r) * (.5 + .5 * wpHash(floor(q * 30.)))), under * .92); }
  else { c = mix(vec3(.130, .200, .660), vec3(.215, .330, .820), smoothstep(.1, .8, r)); c = mix(c, vec3(.34, .46, .84), dust * .4); c *= 1. - .30 * vein; c = mix(c, vec3(.030, .032, .060), smoothstep(.915, .930, edge)); c = mix(c, vec3(.82, .82, .80), smoothstep(.945, .957, edge)); vec3 low = mix(vec3(.36, .30, .235), vec3(.20, .27, .36), dust); vec2 g = vec2(u * 19., r * 4.6), i = floor(g), f = fract(g) - .5; float dot_ = step(1., i.y) * step(.18, u) * step(u, .82); low = mix(low, vec3(.80, .78, .72), dot_ * smoothstep(.40, .33, length(f))); low = mix(low, i.y > 3. - hind * .1 ? vec3(.62, .20, .03) : vec3(.02), dot_ * smoothstep(.24, .18, length(f))); c = mix(c, low, under); }
  c *= 1. - .10 * vein * step(1.5, kind); return c * scale;
}`,Qx=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${sm}
${Zx}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Jx=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${sm}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function im({scene:e,phone:t=!1}){let o=t?rm.light:rm.full,n=o.length,a=Array.from({length:n},()=>new ct),s=Array.from({length:n},()=>new ct),r={value:0},i={value:1},{solid:m,clear:f}=Xx(o),p={flyAt:{value:a},flyHow:{value:s},flyClock:r,flyAll:i},c=(g,M,_)=>{let h=new _e(g,new ft({uniforms:p,vertexShader:Yx(n),fragmentShader:M,side:je,fog:!1,..._}));return h.frustumCulled=!1,h.visible=!1,h.matrixAutoUpdate=!1,e.add(h),h},d=c(m,Qx,{}),u=c(f,Jx,{transparent:!0,depthWrite:!1});d.name="insects",u.name="insect_wings",u.renderOrder=3;let l=g=>o.flatMap((M,_)=>(g==="butterfly"?M<6:M===g)?[_]:[]);function x(g,M,_,h,z,S,k,T,H=1){a[g].set(M,_,h,z),s[g].set(S,k,T,H)}let v=new Ee,E=new Ot,w=new yn,b=g=>(w.radius=Fx,w.center.set(g.x,g.y,g.z),E.intersectsSphere(w)?!0:(w.center.y=2*qx-g.y,E.intersectsSphere(w)));function y(g){let M=!1,_=!1;if(i.value>0){g.updateWorldMatrix(!0,!1);let h=v.copy(g.projectionMatrix).elements;for(let z of[0,5,8,9])h[z]/=Ix;E.setFromProjectionMatrix(v.multiply(Gx.copy(g.matrixWorld).invert()));for(let z=0;z<n&&!(M&&_);z++)s[z].w>0&&!(M&&o[z]<Vt)&&b(a[z])&&(M=!0,_||=o[z]>=Vt)}d.visible=M,u.visible=_}return{mesh:d,wings:u,roll:o,of:l,pose:x,at:a,how:s,clock:r,all:i,held:!1,away:g=>{s[g].w=0},look:y,show(){let g=i.value>0;d.visible=g&&s.some(M=>M.w>0),u.visible=g&&o.some((M,_)=>M>=Vt&&s[_].w>0)}}}var{sin:go,cos:ar,PI:Vc,min:e5,max:t5,abs:$c,hypot:cm,sqrt:fm}=Math,Ta=2*Vc,o5=(e,t,o)=>e+(t-e)*o,$i=[36,52],en=.02,jc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],n5=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],r5=(e,t)=>{let o=e-Qe.centre[0],n=t-Qe.centre[1];return $c(o*Qe.axis[0]+n*Qe.axis[1])<5.5&&$c(n*Qe.axis[0]-o*Qe.axis[1])<2.4},lm=[-.72,-.17];function um(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[];for(let a of jc){let s=[];for(let r=0;r<9e3&&s.length<a.pads;r++){let i=o()*Ta,m=a.r*fm(o()),f=a.at[0]+ar(i)*m*1.25,p=a.at[1]+go(i)*m,c=o()*Ta,d=o(),u=e(f,p);if(u==null||u<lm[0]||u>lm[1]||n5.some(([x,v,E])=>cm(f-x,p-v)<E)||r5(f,p))continue;let l=.085+.085*d**1.3;s.some(x=>cm(x[0]-f,x[2]-p)<.98*(x[3]+l))||s.push([f,u,p,l,c,d])}n.push(...s)}return{pads:n}}function dm(e,{level:t,time:o},n=!1){let a=um(e).pads,s=[],r=[],i=[],m=[],f=n?16:22,p=(x,v,E)=>(s.push(...x),r.push(v[0],v[1]),i.push(...E),s.length/3-1);for(let[x,,v,E,w,b]of a){let y=b>.82?.02:.004,g=[0,.5,.86,1],M=s.length/3;g.forEach((_,h)=>{for(let z=0;z<=f;z++){let S=w+.2+(Ta-.4)*z/f,k=1+.03*go(S*5+b*30)+.02*go(S*9),T=E*_*(h?k:0),H=h?1:0;p([x+ar(S)*T*H,en+.007+y*_**4*(1+.5*go(S*3+b*9))+.0025*_*_*go(S*4+b*20),v+go(S)*T*H],[x,v],[b*.9,(S-w)/Ta,_])}});for(let _=0;_<g.length-1;_++)for(let h=0;h<f;h++){let z=M+_*(f+1)+h;_&&m.push(z,z+1,z+f+1),m.push(z+1,z+f+2,z+f+1)}}let c=a.filter((x,v)=>v%4===1&&x[5]<.8);c.forEach(([x,,v,E,w,b],y)=>{let g=w+3,M=x+ar(g)*E*1.05,_=v+go(g)*E*1.05,h=.07+.02*(b*7.3%1),z=y%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([k,T,H,N,A],W)=>{for(let R=0;R<k;R++){let B=w+(R+W*.37)/k*Ta,D=h*T,L=o5(1.35,H,z),C=ar(B),P=go(B),q=s.length/3;for(let Y=0;Y<=3;Y++)for(let j=-1;j<=1;j++){let $=Y/3,ne=N/.024*.3*h*go(Vc*e5(1,.12+$*.8))**.8*(Y===3?.1:1)*j,X=D*go(L)*$+D*.22*$*$-D*.16*(1-$c(j))*go(Vc*$);p([M+C*(D*ar(L)*$+.006)-P*ne,en+.012+.004*W+X,_+P*(D*ar(L)*$+.006)+C*ne],[x,v],[A+b*.9,j,$])}for(let Y=0;Y<3;Y++)for(let j=0;j<2;j++){let $=q+Y*3+j;m.push($,$+1,$+3,$+1,$+4,$+3)}}}),z===1)for(let k=0;k<14;k++){let T=k*2.4,H=.004+.016*fm(k/14),N=ar(T),A=go(T),W=en+.03+.014*(1-k/20),R=s.length/3;p([M+N*H*.5-A*.002,en+.018,_+A*H*.5+N*.002],[x,v],[3,0,0]),p([M+N*H*.5+A*.002,en+.018,_+A*H*.5-N*.002],[x,v],[3,0,0]),p([M+N*H*1.3,W,_+A*H*1.3],[x,v],[3,0,1]),m.push(R,R+1,R+2)}});let d=new Oe;d.setAttribute("position",new Ve(s,3)),d.setAttribute("floats",new Ve(r,2)),d.setAttribute("made",new Ve(i,3)),d.setIndex(m),d.computeVertexNormals();{let x=d.attributes.normal;for(let v=0;v<x.count;v++)x.getY(v)<0&&x.setXYZ(v,-x.getX(v),-x.getY(v),-x.getZ(v))}let u=new lt({side:je});u.name="water_lilies",u.customProgramCacheKey=()=>"water-lilies",u.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:o}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${en.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(en-.05).toFixed(3)}, floats.y), smoothstep(${$i[0].toFixed(1)}, ${$i[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",a5)};let l=new _e(d,u);return l.name="water_lilies",l.userData.pads=a.length,l.userData.flowers=c.length,d.computeBoundingSphere(),l}var Uc={toward:[-.866,-.5],run:1.02};function mm(e,{level:t},o=!1){let n=o?9:14,a=[],s=[],r=[];for(let[p,,c,d,u]of um(e).pads){let l=t5(.03,en-e(p,c)),x=l*Uc.run;for(let[v,E,w,b,y,g]of[[-.012,-.008,1.02,1.2,0,.34],[Uc.toward[0]*x,Uc.toward[1]*x,.84,1.1+.35*l,l/1.33,.52*Math.exp(-l*.9)]]){let M=a.length/3,_=p+v,h=c+E,z=(S,k,T)=>{a.push(_+ar(k)*d*S,en+.0035,h+go(k)*d*S),s.push(y,T)};z(0,0,g);for(let[S,k]of[[w*.82,g],[w*b,0]])for(let T=0;T<n;T++)z(S,u+T/n*Ta,k);for(let S=0;S<n;S++){let k=M+1+S,T=M+1+(S+1)%n;r.push(M,T,k,k,T,k+n,T,T+n,k+n)}}}let i=new Oe;i.setAttribute("position",new Ve(a,3)),i.setAttribute("shade",new Ve(s,2)),i.setIndex(r),i.computeBoundingSphere();let m=new ft({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:je,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${en.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${($i[0]*.7).toFixed(1)}, ${$i[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),f=new _e(i,m);return f.name="lily_shade",f.renderOrder=2,f}var a5=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;function Kc(e,t,o,n,a){let s=t*o-e*n,r=e*o+t*n-a,i=.5+.5*Math.sin(.4*r+1.35*Math.sin(.19*s+.6*Math.sin(.05*r))+.8*Math.sin(.083*s-.021*a+1.7));return i*i*(1.5-.5*i)}function Xc(e,t,o,n,a,s){let r=Kc(t,o,n,a,s*1.7),i=.5+1.15*r,m=.95*r-.12,f=i*Math.sin(m),p=i*Math.cos(m),c=e[0],d=e[1];return e[0]=c*p-d*f,e[1]=c*f+d*p,e}var ps=.02,Aa={c:new K(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function pm(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var Dt=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function s5(e,t={},{side:o=je,blending:n=df}={}){return new ft({uniforms:{uColor:{value:new Pe},uColor2:{value:new Pe},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:n,fog:!1})}function hm({scene:e,camera:t,groundY:o,still:n=!1,lightTier:a=!1,wind:s=null,seed:r=Math.random()*1e9|0}){let i=pm(r),m=(G,V)=>G+(V-G)*i(),f=0,p=new K,c=new K;function d(G,V,te=.7){t.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let fe=Math.atan2(p.x,p.z)+(i()-.5)*te,pe=m(G,V);return new K(t.position.x+Math.sin(fe)*pe,0,t.position.z+Math.cos(fe)*pe)}let u=im({scene:e,phone:a}),l=u.of("butterfly").map(G=>({id:G,ph:i()*10,pos:new K,vel:new K,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1,beat:i()*6.28,pace:[26,21,23,21,25,31][u.roll[G]],lift:0,nod:0,bank:0,up:0,glide:0,calm:m(1,4),kick:0,next:0,sink:0})),x={x:0,z:0,c:0};function v(G,V){let te=s?.();return x.c=te?Kc(G,V,te.x,te.y,te.z):0,x.x=te?te.x*(.08+.42*x.c):0,x.z=te?te.y*(.08+.42*x.c):0,x}function E(G,V,te){let fe=u.roll[G.id],pe=fe===1||fe>1&&fe<5;G.calm-=V,pe&&G.calm<0&&te<.6&&(G.glide=m(.3,.8),G.calm=m(1.6,5)+G.glide),G.glide=Math.max(0,G.glide-V),G.glide||(G.beat+=V*G.pace*(.82+.45*te+.1*Math.sin(f*1.3+G.ph)));let be=Math.sin(G.beat+.55*Math.sin(G.beat)),De=G.glide>0,Ue=De?.34+.05*Math.sin(f*9+G.ph)+.1*x.c:.6+.7*be;return G.open+=(Ue-G.open)*(De?Math.min(1,V*14):Math.min(1,V*60)),G.sink+=((De?1:0)-G.sink)*Math.min(1,V*5),G.lift=De?0:-.013*Math.sin(G.beat+.55*Math.sin(G.beat)-.5),G.nod=De?-.05:.09*Math.cos(G.beat),be}let w=[],b={x0:-14,x1:38,z0:-20,z1:18},y=()=>!1;function g(G,V,te){for(let fe=0;fe<30;fe++){let pe=G?new K(G.x+m(-te,te),0,G.z+m(-te,te)):new K(m(b.x0,b.x1),0,m(b.z0,b.z1));if(!(G&&Math.hypot(pe.x-G.x,pe.z-G.z)<V)&&o(pe.x,pe.z)>.25&&!y(pe.x,pe.z))return pe}return null}let M=!1,_=!1,h=m(15,35);function z(G){let V=l[0],te=G?new K(G.x,0,G.z):g(d(5,8,.3),0,1.5);return te?(V.pos.set(te.x,o(te.x,te.z)+V.h,te.z),V.goal=g(te,1,3),_=!0,!0):!1}let S=(G,V)=>(G[0]-V[0])**2+(G[1]-V[1])**2+(G[2]-V[2])**2;function k(G,V){let te=V?[V]:w.filter(fe=>fe[3]>1&&(fe[0]-G.pos.x)**2+(fe[2]-G.pos.z)**2<49&&!l.some(pe=>pe!==G&&pe.perch&&S(pe.perch,fe)<.06));return te.length?(G.perch=V||te[Math.floor(i()*te.length)],G.sat=0,G.stay=m(9,26),!0):!1}let T=[0,1,0],H={lean:0,pitch:0};function N([G,V,te],fe){let pe=Math.cos(fe),be=Math.sin(fe);return H.lean=-Math.asin(Math.max(-1,Math.min(1,pe*G-be*te))),H.pitch=Math.atan2(be*G+pe*te,V),H}function A(G,V,te,fe){let pe=G.perch,be=pe[4]?.n||T,De=pe[0]+.013*be[0],Ue=pe[1]+.013*be[1],vt=pe[2]+.013*be[2],Lt=c.set(De-G.pos.x,0,vt-G.pos.z),dt=Lt.length(),xt=0,ho=0,Bo=0;if(v(G.pos.x,G.pos.z),G.sat){G.sat+=V,G.pos.lerp(c.set(De,Ue,vt),Math.min(1,V*5)),Bo=1,G.sat>G.shift&&(G.turn=G.yaw+m(-1.1,1.1),G.shift=G.sat+m(2.5,7)),W(G,G.turn??G.yaw,V*1.6);let eo=.16+1.3*Dt(-.1,.75,Math.sin(te*.55)+.35*Math.sin(te*1.9))*(1-.75*Dt(.55,.95,x.c));G.open+=(eo-G.open)*Math.min(1,V*3.2),(G.sat>G.stay||t.position.distanceToSquared(G.pos)<.12)&&(G.perch=null,G.rest=0,G.goal=g(G.pos,2,6)||g()||G.goal,G.vel.set(0,0,.6),G.lift=G.nod=0,G.beat=1.2,G.up=.9)}else{let eo=Math.min(1.1,.22+dt*.9),ts=Math.atan2(Lt.z,Lt.x)+Math.min(1,dt)*(.8*Math.sin(te*.9)+.5*Math.sin(te*2.3));G.vel.lerp(c.set(Math.cos(ts)*eo,0,Math.sin(ts)*eo),Math.min(1,V*4)),dt<.25?(G.pos.x+=(De-G.pos.x)*Math.min(1,V*3.5),G.pos.z+=(vt-G.pos.z)*Math.min(1,V*3.5)):(G.pos.addScaledVector(G.vel,V),G.pos.x+=.5*x.x*V,G.pos.z+=.5*x.z*V);let mi=Ue+Math.min(.7,dt*.6)+.06*Math.sin(te*3.1)*Math.min(1,dt);G.pos.y+=(mi-G.pos.y)*Math.min(1,V*3),G.vel.lengthSq()>1e-4&&dt>.12&&W(G,Math.atan2(-G.vel.x,-G.vel.z),V*7),G.glide=0,G.calm=Math.max(G.calm,.5),E(G,V,.5);let br=Math.min(1,dt*6);xt=G.lift*br,ho=G.nod*br+.22*(1-br),Bo=1-Dt(.02,.25,dt+Math.abs(Ue-G.pos.y)),dt<.02&&Math.abs(Ue-G.pos.y)<.02&&(G.sat=.001,G.turn=G.yaw,G.shift=m(2,5))}let gn=Dt(.12,0,Math.hypot(De-G.pos.x,vt-G.pos.z)+Math.abs(Ue-G.pos.y)),wr=N(be,G.yaw);u.sit?.(G.id,G.perch&&pe[4]?.root?pe[4]:null,Bo),u.pose(G.id,G.pos.x,G.pos.y+xt,G.pos.z,G.yaw,gn*wr.lean+.03*Math.sin(te*1.3),gn*wr.pitch+(1-gn)*(.1+ho),G.open,fe)}let W=(G,V,te)=>{G.yaw+=Math.atan2(Math.sin(V-G.yaw),Math.cos(V-G.yaw))*Math.min(1,te)},R=u.of(Vt).map(G=>({id:G,from:null,to:null,t0:0,fly:1,hold:1,ph:i()*9,yaw:0})),B=14,D=4,L=G=>S([t.position.x,t.position.y,t.position.z],G),C=()=>w[Math.floor(i()*w.length)];function P(G){let V=G.to||C(),te=null;if(!G.to||L(V)>B*B)for(let fe=0;fe<40;fe++){let pe=C(),be=L(pe);if(be>D*D&&be<B*B){V=pe;break}}for(let fe=0;fe<60;fe++){let pe=C(),be=S(pe,V);be>.004&&be<9&&!R.some(De=>De.to===pe)&&(!te||be<S(te,V)&&i()<.85)&&(te=pe)}G.from=V,G.to=te||V,G.t0=f,G.fly=.7+Math.sqrt(S(G.from,G.to))/.85,G.hold=m(1.2,5)}function q(G){if(!w.length||n&&!Y){for(let V of R)u.away(V.id);return}for(let V of R){let te=V.to&&f-V.t0>V.fly&&(t.position.x-V.to[0])**2+(t.position.y-V.to[1])**2+(t.position.z-V.to[2])**2<.16;(!V.to||te||f-V.t0>V.fly+V.hold)&&P(V);let fe=V.from,pe=V.to,be=Math.min(1,(f-V.t0)/V.fly),De=Dt(0,.86,be),Ue=Dt(0,.22,be)*(1-Dt(.8,1,be)),vt=f*1.7+V.ph,Lt=pe[0]-fe[0],dt=pe[2]-fe[2],xt=be>=1,ho=Math.max(0,f-V.t0-V.fly),Bo=fe[4]?.n||T,gn=pe[4]?.n||T;!xt&&be>.04&&be<.8&&Lt*Lt+dt*dt>1e-4&&W(V,Math.atan2(-Lt,-dt)+.35*Math.sin(vt*2.1),G*7);let wr=xt?1.1*Math.sin(ho*.9+V.ph)*Dt(0,1.2,ho):0,eo=xt?1:Dt(.86,1,be),ts=N(xt||eo?gn:Bo,V.yaw+wr),mi=xt?1:Math.max(eo,1-Dt(0,.1,be)),br=[0,1,2].map(_c=>Bo[_c]+(gn[_c]-Bo[_c])*De),Ec=.0115+.1*Ue;v(V.to[0],V.to[2]);let cf=Ue*.05,lx=fe[0]+Lt*De+br[0]*Ec+cf*Math.sin(vt*3.1)+Ue*.1*x.x*x.c,fx=fe[1]+(pe[1]-fe[1])*De+br[1]*Ec+Ue*(.03+.035*Math.sin(vt*2.3)),ux=fe[2]+dt*De+br[2]*Ec+cf*Math.cos(vt*2.7)+Ue*.1*x.z*x.c,lf=be<.5?fe:pe;u.sit?.(V.id,lf[4]?.root?lf[4]:null,be<.5?1-Dt(0,.22,be):Dt(.75,1,be)),u.pose(V.id,lx,fx,ux,V.yaw+wr,mi*ts.lean+Ue*.16*Math.sin(vt*3.1+.8),mi*ts.pitch+(xt?.2+.1*Math.sin(ho*5.2)*Dt(-.2,.5,Math.sin(ho*1.3)):-.12*Ue),xt?Dt(.22,0,ho):1)}}let Y=!1,j=new K;function $(G){if(M||(M=!0,l.forEach(V=>{let te=g();te&&(V.pos.set(te.x,o(te.x,te.z)+.85,te.z),V.goal=g(te,2,8))})),n&&!_){l.forEach(V=>u.away(V.id));return}if(!n&&f>=h){let V=l[Math.floor(i()*l.length)],te=g(d(4,9,.5),0,1.5);te&&(V.goal=te),h=f+m(30,70)}l.forEach((V,te)=>{if(!V.goal)return;let fe=f+V.ph,pe=V.perch,be=!n||V===l[0]||V.stay>1e5?1:0;if(pe){A(V,G,fe,be);return}v(V.pos.x,V.pos.z),u.sit?.(V.id,null);let De=c.set(V.goal.x-V.pos.x,0,V.goal.z-V.pos.z),Ue=De.length();if(Ue<.6&&(V.rest+=G,V.rest>m(.5,3))){if(w.length&&i()<.3&&k(V))return;V.goal=i()<.75?g(V.pos,2,7)||V.goal:g()||V.goal,V.rest=0}(V.next-=G)<0&&(V.next=m(.25,1.3),V.kick=m(-1,1),V.up=m(-.1,.28));let vt=Math.atan2(De.z,De.x)+.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+te)+V.kick,Lt=(Ue<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));if(V.vel.lerp(j.set(Math.cos(vt)*Lt+x.x,0,Math.sin(vt)*Lt+x.z),Math.min(1,G*3.6)),y(V.pos.x,V.pos.z)){let eo=g();eo&&(V.pos.set(eo.x,o(eo.x,eo.z)+V.h,eo.z),V.goal=g(eo,2,8)||eo)}else y(V.pos.x+V.vel.x*G,V.pos.z+V.vel.z*G)?(V.vel.multiplyScalar(-.6),V.goal=g(V.pos,2,7)||g()||V.goal):V.pos.addScaledVector(V.vel,G);y(V.goal.x,V.goal.z)&&(V.goal=g(V.pos,2,7)||g()||V.goal);let dt=o(V.pos.x,V.pos.z);!(dt>.1)&&V.goal&&(V.goal=g(V.pos,0,4)||g());let ho=Math.max(dt,.02)+V.h+.26*Math.sin(fe*.8+te)+(V.up||0)-.22*V.sink,Bo=ho-V.pos.y;E(V,G,Dt(-.15,.45,Bo)),V.pos.y+=Bo*Math.min(1,G*(V.glide?1.6:3.4));let gn=V.yaw;V.vel.lengthSq()>.001&&W(V,Math.atan2(-(V.vel.x-x.x),-(V.vel.z-x.z)),G*9);let wr=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(V.yaw-gn),Math.cos(V.yaw-gn))/Math.max(G,.004)*.16));V.bank=(V.bank||0)+(wr-(V.bank||0))*Math.min(1,G*7),u.pose(V.id,V.pos.x,V.pos.y+V.lift,V.pos.z,V.yaw,V.bank+.06*Math.sin(fe*1.7),.12+V.nod+.25*Math.max(-.4,Math.min(.6,Bo)),V.open,be)})}let ne=u.of(ka).map(G=>({id:G,pos:new K,yaw:0,from:new K,to:new K,t0:0,hold:0})),X=null,oe=m(8,18);function J(){t.getWorldDirection(p);let G=jc.filter(({at:[V,te]})=>{let fe=V-t.position.x,pe=te-t.position.z,be=Math.hypot(fe,pe);return be>2&&be<24&&(fe*p.x+pe*p.z)/be>.3});if(G.length){let{at:[V,te]}=G[Math.floor(i()*G.length)];return new K(V,ps,te)}for(let V=0;V<24;V++){let te=d(3,16,1.1),fe=o(te.x,te.z);if(fe>-.25&&fe<.18)return te.y=Math.max(fe,ps),te}return null}function ae(G){let V=G||J();if(!V)return!1;let te=i()<.6?1:2;return X={t0:f,dur:m(26,48),c:V,n:te},ne.forEach((fe,pe)=>{let be=m(0,6.283);fe.to.set(V.x+m(-1,1),V.y+m(.9,1.4),V.z+m(-1,1)),fe.from.set(fe.to.x+7*Math.cos(be),fe.to.y+1.2,fe.to.z+7*Math.sin(be)),fe.t0=f,fe.dur=1.3,fe.hold=m(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,pe>=te&&u.away(fe.id)}),!0}let ce=0;function re(){let G=Math.min(.1,Math.max(0,f-ce));if(ce=f,!X){!n&&f>=oe&&!ae()&&(oe=f+10);return}let V=f-X.t0;if(V>X.dur){X=null,ne.forEach(te=>u.away(te.id)),oe=f+m(14,40);return}ne.forEach((te,fe)=>{if(fe>=X.n)return;let pe=(f-te.t0)/te.dur;if(pe>=1&&f-te.t0>te.dur+te.hold){te.from.copy(te.pos);let xt=X.c;te.to.set(xt.x+m(-2.2,2.2),0,xt.z+m(-2.2,2.2)),te.to.y=Math.max(o(te.to.x,te.to.z),ps)+m(.85,1.5),V>X.dur-2&&(te.to.y+=6),te.t0=f,te.dur=.24+.1*te.to.distanceTo(te.from),te.hold=i()<.3?m(.12,.4):m(.7,2.6),te.look=m(-1.1,1.1)}let be=1-Math.pow(1-Math.min(1,pe),2.4),De=Dt(1,1.6,pe);te.pos.lerpVectors(te.from,te.to,be),v(te.pos.x,te.pos.z);let Ue=f*(1.3+.23*fe)+fe*2.1;te.pos.x+=De*(.1*x.x+.05*Math.sin(Ue)),te.pos.z+=De*(.1*x.z+.05*Math.sin(Ue*.81+1)),te.pos.y+=De*(.035*Math.sin(Ue*1.37)+.008*Math.sin(f*11+fe));let vt=te.to.x-te.from.x,Lt=te.to.z-te.from.z;if(vt*vt+Lt*Lt>1e-6){let xt=Math.atan2(-vt,-Lt)+(pe>1.35?te.look:0);te.yaw+=Math.atan2(Math.sin(xt-te.yaw),Math.cos(xt-te.yaw))*(1-Math.exp(-G*(pe>1?5:14)))}let dt=pe>0&&pe<1.2?Math.sin(pe/1.2*6.283):0;u.pose(te.id,te.pos.x,te.pos.y,te.pos.z,te.yaw,.12*Math.sin(f*2.1+fe)*De,-.3*dt,1,Math.max(0,Math.min(1,V/.25,(X.dur-V)/.8)))})}let ee=om({scene:e,camera:t,rand:i}),I=m(4,7),Z=new Ot,F=new Ee,O=new K(10,ps+.4,0),U=(G,V)=>{let te=o(G,V);return te===0||te<-.2},ie=[0,1,2,3,4,5,6,7].map(G=>[7*Math.cos(G*Math.PI/4),7*Math.sin(G*Math.PI/4)]),de=[10.75,15.08],me=G=>U(G.x,G.z)&&Math.hypot(G.x-de[0],G.z-de[1])>20&&ie.every(([V,te])=>o(G.x+V,G.z+te)<.05),Q=G=>[0,1,2,3,4,5,6,7].some(V=>{let te=V*Math.PI/4;return[11,16,21].some(fe=>o(G.x+Math.cos(te)*fe,G.z+Math.sin(te)*fe)>.05)});function se(){for(let G=0;G<80;G++){let V=new K(m(-40,62),ps+.4,m(-38,48)),te=V.distanceTo(t.position);if(Z.containsPoint(V)&&te>8&&te<O.distanceTo(t.position)+4&&me(V)&&Q(V))return V}for(let G=0;G<24;G++){let V=d(12,40,.8);if(me(V))return V}return null}function ue(G){t.updateMatrixWorld(),F.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Z.setFromProjectionMatrix(F);let V=G||se();if(!V)return!1;let te=i()<.35?1:i()<.55?2:3,fe=[V];for(let pe=1;pe<te;pe++)fe.push(i()<.45?fe[pe-1]:se()||fe[pe-1]);return ee.school(fe)}let xe=!1;function Se(G){if(xe=G,G)for(let V of[...ee.fishes,...Object.values(ee.parts).flat().map(te=>te.mesh)])V&&(V.visible=!1)}function Me(G){xe||(ee.update(G),!ee.active&&!n&&f>=I&&(I=f+(ue()?m(12,22):2)))}let Re=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,He=Array.from({length:5},()=>{let G=s5(Re),V=new _e(new Wo(.13,.21),G);return V.visible=!1,e.add(V),{l:V,m:G,st:null}}),ke=m(60,180);function We(G){let V=He.find(be=>!be.st);if(!V)return;let te=m(0,Math.PI*2),fe=Aa.r*Math.sqrt(i()),pe=G||new K(Aa.c.x+Math.cos(te)*fe,m(Aa.y0,Aa.y1),Aa.c.z+Math.sin(te)*fe);V.st={t0:f,p0:pe.clone(),fall:m(.55,.85),sway:m(.25,.5),per:m(1.3,2.2),ph:m(0,6),a:m(0,6.283),turn:m(-1.1,1.1),tilt:m(.7,1.15),drift:new Ae(m(-.1,.12),m(-.12,.12)),gone:new Ae,landed:-1,lie:new Mt},V.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),V.l.visible=!0,V.l.position.copy(pe)}let pt=0,rt=new K,St=new K(0,1,0),lo=new Mt,Jt=new Mt().setFromAxisAngle(new K(1,0,0),-Math.PI/2);function po(){let G=Math.min(.1,Math.max(0,f-pt));pt=f,!n&&f>=ke&&(t.position.distanceTo(Aa.c)<70&&We(),ke=f+m(120,300)),He.forEach(V=>{let te=V.st;if(!te)return;let fe=f-te.t0;if(te.landed<0){let pe=te.p0.y-te.fall*fe;v(V.l.position.x,V.l.position.z),te.gone.x+=(te.drift.x+1.5*x.x)*G,te.gone.y+=(te.drift.y+1.5*x.z)*G;let be=fe*6.283/te.per+te.ph,De=Math.sin(be),Ue=Dt(0,.8,fe),vt=Math.cos(te.a+.25*fe*te.turn),Lt=Math.sin(te.a+.25*fe*te.turn),dt=te.p0.x+te.gone.x+te.sway*Ue*De*vt,xt=te.p0.z+te.gone.y+te.sway*Ue*De*Lt,ho=o(dt,xt)+.03;pe+=.45*te.sway*Ue*De*De,V.l.position.set(dt,Math.max(pe,ho),xt),V.l.quaternion.setFromAxisAngle(rt.set(-Lt,0,vt),te.tilt*Ue*(De+.18*Math.sin(be*2.7))).multiply(lo.setFromAxisAngle(St,te.ph+te.turn*fe+.5*De)).multiply(Jt),pe<=ho&&(te.landed=f,te.lie.setFromAxisAngle(rt,m(-.25,.25)).multiply(lo).multiply(Jt))}else{let pe=(f-te.landed)/6;V.l.quaternion.slerp(te.lie,1-Math.exp(-G*9)),V.m.uniforms.uAlpha.value=1-Dt(.5,1,pe),pe>1&&(V.st=null,V.l.visible=!1,V.m.uniforms.uAlpha.value=1)}})}let Pt=null,yr=null,vn=null,Xo=!1,xn=!1,Kn=!1,Yo=m(6,12),Xn={get flying(){return Xo},get gulls(){return Pt},others:!1,day(G){Pt?.day(G)},lit(G){Xn.by=G,Pt?.lit(G)},by:null},si=()=>{yr||=Ft(()=>import("./island-gulls-JJO3M2VK.js"),"the gulls").then(({createIslandGulls:G})=>{Pt=G({scene:e,camera:t,phone:a,rand:i,...vn}),Pt.lit(Xn.by)}).catch(G=>console.warn("the gulls did not load; none fly",G))};function ea(){if(!(!vn||n&&!Kn)){if(!Pt){(xn||f>Yo-4)&&si();return}!Xo&&Pt.ready&&(xn||f>=Yo&&!xe&&!Xn.others)&&(xn=!1,Xo=!0,Pt.start(f)),!Pt.update(f,Xn.others)&&Xo&&(Xo=!1,Yo=f+m(25,50))}}for(let G of[u.mesh,u.wings])G.userData.soon=!0;function ii(G){ee.setRipples(G)}let Yn=null,ci=null,es=!1;function Ke(){let G=t.position,V=(!n||es)&&!xe&&G.x>0&&G.x<42&&G.y<9&&Math.abs(G.z)<21;V&&Zn(),Yn?.update(f,V)}function Zn(){return ci||=Ft(()=>import("./seeds-ZIUALKT2.js"),"the seeds").then(({createSeeds:G,SEEDS:V})=>{let te=pm(361),fe=[];for(let pe=0;pe<V[a?"light":"full"];pe++){let be=12+17*te(),De=15*te()-8,Ue=o(be,De);Ue>.2&&fe.push(be,Ue+.22,De)}return fe.length?(Yn=G(fe,{wind:s,all:u.all}),Yn.points.visible=!1,e.add(Yn.points),Yn.points):null}).catch(G=>(console.warn("no seeds fly",G),null))}function li(G){u.held||(u.clock.value=f%512,$(G),q(G),re(),u.show())}function fi(G){n||(f+=G),Ke(),li(G),Me(n?0:G),po(),ea()}function ui(G,V){G==="seeds"?(es=!0,Ke()):G==="butterflies"?z(V&&new K(...V)):G==="bees"?Y=!0:G==="settle"?l.forEach((te,fe)=>{let pe=w.filter(De=>De[3]>1);V&&pe.sort((De,Ue)=>S(De,V)-S(Ue,V));let be=pe.at((fe*5+3)%11);be&&(_=!0,te.goal=new K(be[0],be[1],be[2]),te.pos.set(be[0],be[1]+.012,be[2]),te.yaw=fe*2.1,k(te,be),te.sat=.001,te.stay=1e6,te.pos.y=be[1])}):G==="dragonflies"?ae(V&&new K(...V)):G==="fish"?ue(V&&new K(...V)):G==="leaf"?We(V&&new K(...V)):G==="flock"?(xn=Kn=!0,ea()):G==="gull"&&(Kn=!0,si(),Pt?.visit.now(f))}function di(G){f+=G,Ke(),li(G),Me(G),po(),ea()}return{update:fi,show:ui,step:di,sow:Zn,setRipples:ii,setQuiet:Se,overPost(G){vn=G},setKeepOut(G){y=G},setPerches(G){w=G},insects:u,get t(){return f},leap:ee,parts:{flies:l,darters:ne,bees:R,fish:ee.fish,leaves:He,flock:Xn}}}var vm=`



attribute float _tree_id;
uniform highp sampler2D uTreeTab; uniform float uTreeTabW;
vec4 treeRow(int k) { int i = int(_tree_id + 0.5) * 5 + k; int w = int(uTreeTabW); return texelFetch(uTreeTab, ivec2(i - (i / w) * w, i / w), 0); }
#define _broot (treeRow(0).xyz)
#define _bmeta (vec3(treeRow(0).w, treeRow(1).xy))
#define _sroot (vec3(treeRow(1).zw, treeRow(2).x))
#define _smeta (treeRow(2).yzw)
mat3 windRotation(vec2 bend,float angle) {
 float magnitude=length(bend);
 if(magnitude<1e-7)return mat3(1.0);
 vec3 axis=vec3(bend.y,0.0,-bend.x)/magnitude;
 float c=cos(angle),s=sin(angle),t=1.0-c;
 float x=axis.x,z=axis.z;
 return mat3(t*x*x+c,s*z,t*x*z,-s*z,c,s*x,t*x*z,-s*x,t*z*z+c);
}
mat3 branchRotation(vec3 meta,float gain) {
 float mode=meta.x*4.999;
 int i=int(floor(mode));
 vec2 bend=mix(uBranch[i],uBranch[i+1],fract(mode));
 float magnitude=length(bend)*gain;

 float angle=magnitude/sqrt(1.0+magnitude*magnitude/(.30*.30));
 return windRotation(bend,angle*meta.y*meta.z);
}


uniform vec3 uGustDir;
float treeGust(vec3 at,float late) {
 float along=dot(at.xz,uGustDir.xy), over=dot(at.xz,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z-.22*(at.y-uTreeBase-7.)+late;
 float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
 return crest*crest*(1.5-.5*crest)*smoothstep(.25,1.3,uFlutter);
}

mat3 boughRotation() {
 float g=treeGust(_broot,2.6)-.20*treeGust(_broot,5.2);
 return windRotation(uGustDir.xy,.085*g*_bmeta.y*_bmeta.z)*branchRotation(_bmeta,.55);
}
mat3 shootRotation() {
 float own=6.2832*fract(dot(_sroot,vec3(3.7,1.9,5.3))), g=treeGust(_sroot,1.1)*(1.+.12*sin(uWt*1.4+own))-.22*treeGust(_sroot,3.6);
 return windRotation(uGustDir.xy,.12*g*_smeta.y*_smeta.z)*branchRotation(_smeta,.85);
}
vec3 moveBranch(vec3 point) {
 point=_sroot+shootRotation()*(point-_sroot);
 return _broot+boughRotation()*(point-_broot);
}
vec3 treeAnchor(vec3 point) {


 return _bmeta.z>.5?_broot:point;
}
mat3 trunkRotation(float y) {
 float height=max(uTreeH-.35,.5);
 float h=clamp((y-uTreeBase-.35)/height,0.0,1.0);
 return windRotation(uTrunk,2.0*length(uTrunk)/height*h);
}
vec3 moveTrunk(vec3 point,vec3 anchor) {
 float height=max(uTreeH-.35,.5);
 float h=clamp((anchor.y-uTreeBase-.35)/height,0.0,1.0);
 float angle=2.0*length(uTrunk)/height;
 vec3 shift=vec3(0.0);
 if(angle>.0001) {

   float arc=angle*h;
   float sideways=height*(2.0*sin(arc*.5)*sin(arc*.5))/angle;
   vec2 direction=normalize(uTrunk);
   shift=vec3(direction.x*sideways,height*(sin(arc)/angle-h),direction.y*sideways);
 }
 return anchor+shift+trunkRotation(anchor.y)*(point-anchor);
}
`;function ji(e,t){let[o,n]=t.transition,a=Math.max(0,Math.min(1,(e-o)/(n-o)));return e*(1-t.reduction*a*a*(3-2*a))}function i5(e,t,o){let n=o.originalGround,a=Math.max(0,Math.min(n.N-1,(e-n.x0)/n.cw-.5)),s=Math.max(0,Math.min(n.N-1,(t-n.z0)/n.ch-.5)),r=Math.min(n.N-2,Math.floor(a)),i=Math.min(n.N-2,Math.floor(s)),m=a-r,f=s-i,p=n.h[i*n.N+r],c=n.h[i*n.N+r+1],d=n.h[(i+1)*n.N+r],u=n.h[(i+1)*n.N+r+1];return(p+(c-p)*m)*(1-f)+(d+(u-d)*m)*f}function xm(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[s,r]of Object.entries(o.offsets)){let i=e.getObjectByName(s);if(!i)throw Error("Missing grounded landmark: "+s);let m=new t.Vector3(0,r,0);if(i.parent){let f=i.parent.matrixWorld.clone().invert();m.applyMatrix3(new t.Matrix3().setFromMatrix4(f))}i.position.add(m)}e.updateMatrixWorld(!0);let n=e.getObjectByName("WEB_island");if(!n)throw Error("Missing island");let a=new t.Vector3;n.traverse(s=>{if(!s.isMesh)return;let r=s.material.name==="WEB_island_mat",i=s.matrixWorld.clone().invert(),m=s.geometry.attributes.position;for(let f=0;f<m.count;f++){if(a.fromBufferAttribute(m,f).applyMatrix4(s.matrixWorld),r)a.y=ji(a.y,o);else{let p=i5(a.x,a.z,o);a.y+=ji(p,o)-p}a.applyMatrix4(i),m.setXYZ(f,a.x,a.y,a.z)}m.needsUpdate=!0,r&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}var Yc={full:-.015,phone:-.05},gm=`

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  return clamp(mix(.115*(p.x-30.2)+.115*(p.y-9.9),.24*(p.x-32.7)+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.46,.38);
}

float crownLit(vec3 p,float side,float clump,float r,float fine){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=textureLod(uGardenBrush,vec2(dot(xy,vec2(.86,-.51))*.060,dot(xy,vec2(.51,.86))*.33),0.);
  float lit=.74*clump+.30*side+crownWhole(p)-.09+1.10*(stroke.r-.5)+.05*(r-.5);
  return lit+fine*(fine>0.?mix(.08,1.,smoothstep(-.62,-.06,lit)):1.);
}

vec3 crownBelly(vec3 p,float side,float clump,float sky,float r){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 dab=textureLod(uGardenBrush,vec2(dot(xy,vec2(.94,.34))*.21+.37*clump,dot(xy,vec2(-.34,.94))*.33),0.);
  float top=smoothstep(-.05,.75,sky+.35*(dab.g-.5)+.14*(r-.5)),turned=smoothstep(.42,.72,dab.g+.14*(r-.5)+.10*clump),cool=(1.-smoothstep(27.2,30.4,p.x+.35*max(p.y-11.,0.)))*(1.-smoothstep(-.2,.6,side));
  vec3 belly=mix(vec3(.0125,.0165,.0065),mix(vec3(.046,.058,.022),vec3(.034,.079,.054),cool),turned);


  float behind=1.-smoothstep(-.50,-.05,side);
  return mix(belly,mix(belly*.72,mix(vec3(.076,.098,.032),vec3(.047,.109,.060),cool),.76*top),behind);
}
`,ym=`
vec3 crownTone(vec3 belly,float lit){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));
  return mix(c,vec3(.455,.440,.060),smoothstep(.38,.52,lit));
}
`;var hs=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},vs={from:.1,leaves:.78,light:.7,first:.18};var S6=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,o])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),o]),wm=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,bm=wm+`
float leafUnder(vec3 at){
  float steep=smoothstep(${hs(vs.from)},${hs(vs.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,Sm=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,Mm=wm+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${hs(vs.from)},${hs(vs.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${hs(vs.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Em=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,c5=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
float canopyTransmission(vec3 p,vec3 sun) {
  float thickness=0.;
  for(int i=0;i<6;i++) {
    vec3 offset=p-uCanopyC[i], o=vec3(dot(offset,uCanopyRight),offset.y,dot(offset,uCanopyDepth))/uCanopyR[i], d=vec3(dot(sun,uCanopyRight),sun.y,dot(sun,uCanopyDepth))/uCanopyR[i];
    float a=dot(d,d),b=dot(o,d),c=dot(o,o)-1.,disc=b*b-a*c; if(disc>0.) thickness+=max(0.,(-b+sqrt(disc))/a-max(.12,(-b-sqrt(disc))/a)); }
  return exp(-thickness*.78);
}

float crownThin(vec3 p,vec3 way) {
  vec3 a=vec3(30.6,10.,-2.9)-p, b=vec3(32.7,14.1,-3.)-p, u=cross(a,way), v=cross(b,way);
  return exp(-2.5*exp(-dot(u,u)/4.2)*smoothstep(-1.9,.9,dot(a,way))-1.7*exp(-dot(v,v)/1.7)*smoothstep(-1.2,.6,dot(b,way)));
}

float canopySkin(vec3 p) {
  float r=9.; for(int i=0;i<6;i++) { vec3 offset=p-uCanopyC[i]; r=min(r,length(vec3(dot(offset,uCanopyRight),offset.y,dot(offset,uCanopyDepth))/uCanopyR[i])); }
  return smoothstep(.35,1.1,r);
}
`,l5=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), near=1.-smoothstep(14.,56.,away), against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.40*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${e.toFixed(3)}));
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?crownThrough(thin,shell,clump,sky,paint.r,r2):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seed,treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,f5=e=>`{
  float across=vLeafOwn.x, along=vLeafOwn.y, seed=vLeafOwn.z, near=vLeafLie.y, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), r3=fract(seed*91.7+.13), px=max(fwidth(along),.0005), lit=vLeafShade.w;

  ${e?"float sunny=vLeafLie.w;":"float sunny=1.; if(near>0.) sunny=meadowShadowFast();"}
  lit-=near*.18*(1.-smoothstep(.28,.62,sunny));

  float drawn=1.-smoothstep(.022,.085,px), pale=.5, line=0.;
  if(drawn>0.) {
    float hand=r3<.5?-1.:1., wave=.10*sin(along*(7.+6.*r2)+across*2.6+seed*61.)+.045*sin(along*23.+across*5.+seed*29.)*(.3+r1)+.016*sin(along*61.-across*9.);
    pale=mix(.5,smoothstep(-1.6*px-.02,1.6*px+.02,hand*across*(.30+.40*r1)+(along-.40-.30*r2)*(1.7*r3-.55)+wave),drawn);
    lit+=.13*(pale-.5);
    float rib=drawn*(1.-smoothstep(.006,.020,px));
    if(rib>0.) { float s=abs(across); line=rib*(1.-smoothstep(.030,.030+3.*px+.012,s-.030*(1.-along))); float v=fract((along-.42*s)*6.5+.3*r1), vein=(1.-smoothstep(.0,.05+7.*px,abs(v-.5)-.012))*smoothstep(.98,.70,s)*smoothstep(.95,.75,along);
      lit+=.16*line+rib*.055*vein; }
  }
  vec3 col=crownTone(vLeafShade.rgb,lit); float value=smoothstep(.03,.62,sqrt(dot(col,vec3(.2126,.7152,.0722))));
  if(near>0.) {
    if(vLeafThrough.y>-.2) col=crownUnder(col,value,vLeafThrough.y,vLeafThrough.x+.16*(pale-.5),r1,r2);
    col*=1.+near*(.14*(r2-.5)+.16*(pale-.5));
    col*=mix(vec3(1.),mix(vec3(.84,.97,1.02),vec3(1.10,1.06,.84),pale),near);
    col*=1.+near*(1.-smoothstep(-.50,-.05,lit))*(.42*(pale-.5)+.36*(r1-.5)+.34*line);

    col=mix(col,mix(vec3(.030,.052,.010),vec3(.345,.372,.044),smoothstep(.25,.85,value))*(.80+.36*r2),vLeafLie.x*smoothstep(.10,.50,value)*.45);

    col+=near*(1.-smoothstep(.30,.75,value))*vLeafLie.z*(.4+1.2*pale)*vec3(.006,.015,.010);
    col*=1.+.22*near*(1.-smoothstep(.22,.55,value));
  }

  col+=(1.-near)*(1.-smoothstep(.30,.75,value))*vec3(.005,.014,.010);

  if(vLeafOwn.w>0.) {
    float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
    col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vLeafOwn.w*smoothstep(.55,.92,fract(seed*61.7))*(1.-.45*(1.-near)));
    col*=1.+.24*vLeafOwn.w*shown;
  }

  if(vLeafThrough.w>0.) {
    float thin=vLeafThrough.z; vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.72+.36*r1+.30*(pale-.5));
    col=mix(col,max(col,glow),vLeafThrough.w*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
  }
  outgoingLight=col;
}
`;function _m(e,{volume:t,sun:o,live:n,points:a,read:s,asked:r}){Object.assign(e.uniforms,{uOilSun:o,uOilLive:n,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(a?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+Em+c5+gm+bm+Sm+(a?r:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("#include <project_vertex>",()=>l5(a?Yc.phone:Yc.full,a)+`
#include <project_vertex>`),e.fragmentShader=(a?"":s)+Em+ym+Mm+e.fragmentShader.replace("#include <opaque_fragment>",()=>f5(a)+`
#include <opaque_fragment>`)}var oo=512,u5={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},d5=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],zm=e=>e-oo*Math.round(e/oo);function m5(e,t){let{ground:o,tones:n,knots:a,cracks:s,worn:r=0,bare:i}=u5[t],m=756,f=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,p=(u,l)=>u+(l-u)*f(),c=(u,l)=>{let x=l;for(let[v,E,w]of a){let b=zm(u-v)/(w*3.4),y=zm(l-E);x+=Math.sign(y||1)*w*1.05*Math.exp(-b*b)*Math.exp(-Math.abs(y)/(w*1.7))}return x},d=(u,l,x)=>{for(let v of[-oo,0,oo])for(let E of[-oo,0,oo])if(!(u.every(([w,b])=>w+v<-20||b+E<-20)||u.every(([w])=>w+v>oo+20)||u.every(([,w])=>w+E>oo+20))){e.beginPath(),u.forEach(([w,b],y)=>e.lineTo(w+v,b+E-l(y)/2));for(let w=u.length-1;w>=0;w--)e.lineTo(u[w][0]+v,u[w][1]+E+l(w)/2*x);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,oo,oo);for(let[u,l,x,v,E,w]of d5)for(let b=0;b<u;b++){let y=f()*oo,g=f()*oo,M=p(l,x),_=p(v,E),h=(f()-.5)*5,z=9;e.fillStyle=`rgba(${n[Math.floor(f()*n.length)]},${(w*p(.55,1)).toFixed(2)})`,d(Array.from({length:z+1},(S,k)=>{let T=y+(k/z-.5)*M;return[T,c(T,g+h*(k/z-.5))]}),S=>_*Math.sin(Math.PI*(.06+.88*S/z))**.6,1)}for(let u=0;u<r;u++){let l=f()*oo,x=f()*oo,v=p(40,120),E=p(3,14);for(let w=0;w<26;w++){let b=f()+f()-1,y=f()+f()-1,g=p(10,62)*(1-.5*Math.abs(y)),M=p(.5,1.7),_=l+b*v,h=x+y*E;e.fillStyle=`rgba(${i[Math.floor(f()*i.length)]},${p(.35,.8).toFixed(2)})`,d(Array.from({length:6},(z,S)=>[_+(S/5-.5)*g,h+(f()-.5)*.7]),z=>M*Math.sin(Math.PI*(.08+.84*z/5)),1)}}for(let[u,l,x]of a)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(u+v*.4,l,x*v*.22,x*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[u,l,x]of s){let v=0,E=26,w=Array.from({length:E+1},(y,g)=>{let M=u+(g/E-.5)*x;return f()<.34&&(v+=(f()-.5)*3.4),[M,c(M,l+v+(g/E-.5)*9)]}),b=w.map((y,g)=>Math.max(.35,Math.sin(Math.PI*g/E)*p(.8,2.5)));d(w,y=>b[y],1)}}var Zc={};function km(e){if(Zc[e])return Zc[e];let t=document.createElement("canvas");t.width=t.height=oo,m5(t.getContext("2d"),e);let o=Zc[e]=new Nf(t);return o.name="painted "+e,o.wrapS=o.wrapT=xf,o.colorSpace=Zo,o}var Qc={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Jc=new Map,el=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Qc);function Tm(e,t){let o=e.attributes[t],n=e.userData.treeRows;if(o)return o;if(!n||!(t in Qc))return null;let a=Qc[t],{rows:s,ids:r}=n,i=(m,f)=>s[r.getX(m)*20+a+f];return{count:r.count,getX:m=>i(m,0),getY:m=>i(m,1),getZ:m=>i(m,2)}}function Am(e,t,o){if(Jc.get(t)?.rows!==o){let a=Math.ceil(o.length/4/1024),s=new Float32Array(1024*a*4);s.set(o);let r=new Jn(s,1024,a,ra,yf);r.magFilter=r.minFilter=ta,r.needsUpdate=!0,Jc.set(t,{rows:o,uniforms:{uTreeTab:{value:r},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:o,ids:e.attributes._tree_id}}var tl=e=>e.userData.treeRows?Jc.get(e.userData.treeTable).uniforms:null;var Bt=[29.507,1.114,-3.097],Rm=6.75,ol=[.96,.94,.87],nl=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},p5=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function Lm(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),a=([c,d])=>new Uint8Array(t,4+o+c,d),s={count:n.count,levels:[]};p5.forEach(([c,d,,u],l)=>{let x=new Uint8Array(n.count*u);e.decodeVertexBuffer(x,n.count,u,a(n.streams[l])),s[c]=new d(x.buffer)});for(let c of n.levels){let d=new Uint8Array(c[2]*2);e.decodeIndexBuffer(d,c[2],2,a(c)),s.levels.push({index:new Uint16Array(d.buffer),error:c[3]})}let[r,i]=n.box,m=s.position,f=new Float32Array(n.count*3),p=new Float32Array(n.count);for(let c=0;c<n.count;c++){for(let d=0;d<3;d++)f[c*3+d]=r[d]+m[c*4+d]/65535*i[d];p[c]=m[c*4+3]/65535}return{...s,position:f,sky:p}}function Hm(e,t,o){let n=new Oe,a=new Float32Array(t.count*2),s=new Uint8Array(t.count*4);for(let p=0;p<t.count;p++){let[c,d,u]=[t.position[p*3],t.position[p*3+1],t.position[p*3+2]],l=.095*(d-1.1)+.85*Math.max(0,d-5);a[p*2]=.62*(c-l)-.74*(u-.12*Math.max(0,d-5)),a[p*2+1]=.16*d;for(let x=0;x<3;x++)s[p*4+x]=Math.min(255,Math.round(ol[x]*nl(d)*(.42+.62*t.sky[p])*255));s[p*4+3]=255}n.setAttribute("position",new ge(t.position,3)),n.setAttribute("normal",new ge(t.normal,4,!0)),n.setAttribute("uv",new ge(a,2)),n.setAttribute("color",new ge(s,4,!0)),n.setAttribute("_tree_id",new ge(new Float32Array(t.count),1));let[r,i,m]=t.levels.map(p=>new ge(p.index,1));n.setIndex(o?i:r),n.computeBoundingSphere(),n.boundingSphere.radius+=1;let f=new _e(n,e.material);return f.name="The foot of the tree",f.customDepthMaterial=e.customDepthMaterial,f.castShadow=f.receiveShadow=!0,Object.assign(f.userData,{treeBark:!0,keepPainted:!0,lod:{near:o?i:r,far:m,on:"near"}}),f}var rl=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],h5=[0,3,4,0,4,1,0,7,6,0,1,7],v5=[0,3,1,0,1,6],x5=.72,Ra=[rl,h5,v5],Rn=rl.length,Dm=Rn/3;function Bm(e,t){let o=0,n=e.length*Dm;for(;o<n;){let a=o+n>>1;e[a/Dm|0]>t?n=a:o=a+1}return o*3}function Wm(e,t,o){let n=e.index.array,a=n.length/Rn;if(!a||a>65536||!Number.isInteger(a))return null;let s=new Uint32Array(a),r=new Float32Array(a);for(let l=0;l<a;l++){let x=l*Rn,v=n[x];for(let w=1;w<Rn;w++)if(n[x+w]!==v+rl[w])return null;let E=Math.min(4095,Math.max(0,t(v)*4096|0));s[l]=E<<16|l}s.sort();for(let l=0;l<a;l++)r[l]=t(n[(s[l]&65535)*Rn]);let i=Bm(r,o),m=i/Rn,f=[],p=0,c=Math.ceil(m*x5),d=l=>l===2?c:m;Ra.forEach((l,x)=>{f.push(p),p+=d(x)*l.length});let u=new n.constructor(p);for(let l=0;l<m;l++){let x=n[(s[l]&65535)*Rn];Ra.forEach((v,E)=>{if(l<d(E))for(let w=0;w<v.length;w++)u[f[E]+l*v.length+w]=x+v[w]})}return e.setIndex(new e.index.constructor(u,1)),{split:i,seeds:r,at:f,lasts:c}}function al(e,{split:t,seeds:o,at:n,lasts:a},s,r,i){let m=Bm(o,s)/Rn,f=i?2:Math.min(2,Math.floor(r)),p=Ra[f].length,c=f<2&&m*Rn===t?Math.floor(m*(r-f)):0;f===2?e.setDrawRange(n[2],Math.min(m,a)*p):e.setDrawRange(n[f]+c*p,(m-c)*p+(c?Math.min(c,f===1?a:c)*Ra[f+1].length:0))}var{sin:kr,cos:Xi,min:Yi,max:La,abs:cl,hypot:Zi,PI:Nm,exp:g5,log:C6,floor:Cm,round:xs}=Math,Qi=(e,t=0,o=1)=>Yi(o,La(t,e)),Ln=(e,t,o)=>e+(t-e)*o,sl=1/2048,il=[[7,9],[6,8],[6,8]],Pm=[.165,.285],y5=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ys=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ws=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],no=e=>{let t=Zi(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Fm(e,t){let o=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),a=new Uint8Array(n.points*8),s=new Uint8Array(n.chains*8);e.decodeVertexBuffer(a,n.points,8,new Uint8Array(t,4+o,n.a)),e.decodeVertexBuffer(s,n.chains,8,new Uint8Array(t,4+o+n.a,n.b));let r=new Int16Array(a.buffer),i=new Uint16Array(s.buffer),m=[],f=0;for(let p=0;p<n.chains;p++){let c=[];for(let d=0;d<i[p*4];d++,f++)c.push([r[f*4]*sl+Bt[0]+1.5,r[f*4+1]*sl+Bt[1]+9,r[f*4+2]*sl+Bt[2],.001*g5(r[f*4+3]/4096)]);m.push({P:c,row:i[p*4+1],leafy:i[p*4+2]>0,hand:i[p*4+2]-1,lobe:i[p*4+3]})}return{lobes:n.lobes,rows:n.rows,chains:m}}var Ki=no([.84,.242,.485]);function w5(e,t,o,n,a){let s=y5(n*7919+17),r=e.P,i=r.length,m=r[i-1],f=u=>{let l=Yi(u*(i-1),i-1.001),x=Cm(l);return[0,1,2].map(v=>Ln(r[x][v],r[x+1][v],l-x))},p=s()<.5?1:-1,c=no([(m[0]-t[0])/t[3]**2,(m[1]-t[1])/t[4]**2,(m[2]-t[2])/t[5]**2]),d=Ln(.82,1.18,s());for(let u=0;u<3;u++){let l=u>0,x=il[u][0]+Cm(s()*(il[u][1]-il[u][0]+1)),v=l?Ln(.16,.44,s())+.3*(u-1):.3,E=f(v),w=l?E:f(.7),b=l?m:f(1),y=no([0,1,2].map(N=>(w[N]-o[N])/o[3])),g=no([0,1,2].map(N=>y[N]*.7+c[N]*.7)),M=no([0,1,2].map(N=>g[N]+Ki[N]*.22+(N===1?.42:0)+(s()-.5)*.5)),_=no([0,1,2].map(N=>b[N]-E[N])),h=[0,1,2].map(N=>_[N]*(l?.35:1)+g[N]*.25+(N===1?-.42:0)+(N===0?.16:0)),S=(N=>{let A=ws(N,M);return no(N.map((W,R)=>W-M[R]*A))})(h),k=ys(M,S),T=l?no(S.map((N,A)=>N*.55+k[A]*p*(u===1?.85:-.85))):S,H=ys(M,T);for(let N=0;N<x;N++){let A=N===x-1,W=N/(x-1),R=A?0:N%2?1:-1,B=l?(W-.5)*2.1:R*Ln(1.02,.52,W),D=l?E.map((ne,X)=>ne+T[X]*.035*s()):f(Ln(v,1,W)),L=(s()-.5)*.75,C=Xi(B+(s()-.5)*.26),P=kr(B+(s()-.5)*.26),q=no([0,1,2].map(ne=>T[ne]*C+H[ne]*P+M[ne]*(.04+.1*s())+(ne===1?-.16:0))),Y=[0,1,2].map(ne=>M[ne]-H[ne]*(R*.12+L)+(s()-.5)*.22),j=ws(Y,q),$=no(Y.map((ne,X)=>ne-q[X]*j));a({at:D,axis:q,normal:$,long:Ln(Pm[0],Pm[1],s())*d*(A?1.15:1-.16*cl(W-.45)),wide:Ln(.28,.37,s()),seed:s(),bend:Ln(.15,.6,s()),fold:Ln(.06,.26,s()),out:g,mid:w})}}}var Om=no([Ki[0],Ki[1]+.75,Ki[2]]),b5=(e,t)=>{let o=9;for(let n of t)o=Yi(o,Zi((e[0]-n[0])/n[3],(e[1]-n[1])/n[4],(e[2]-n[2])/n[5]));return Qi((.9-o)/.34)},S5=(e,t,o)=>{let n=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],a=o?[0,1,2].map(s=>(e[s]-o[s])/o[3]):[0,0,0];return Qi(ws(n,Om)*.85+ws(a,Om)*.72,-1,1)},M5=no([-.7,.7,-.1]),E5=(e,t)=>Qi(ws([0,1,2].map(o=>(e[o]-t[o])/t[o+3]),M5),-1,1),_5=(e,t)=>xs((t*.5+.5)*255)*4+e,gs={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function z5(e,t){let o=[];for(let n of e)if(n.leafy){let a=o[n.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[n.lobe]},s=n.P.at(-1);for(let r=0;r<3;r++)a.s[r]+=s[r];a.n++,a.tips.push(s)}return o.map(n=>{let a=n.s.map(m=>m/n.n),s=n.lobe,r=no([0,1,2].map(m=>(a[m]-s[m])/s[m+3]**2)),i=.3;for(let m of n.tips)i=La(i,Zi(m[0]-a[0],m[1]-a[1],m[2]-a[2]));return[...a.map((m,f)=>m-r[f]*.22*i-(f===1?.06:0)),i+.06]})}function k5({chains:e,lobes:t,rows:o},n=1){let a=[],s=z5(e,t);e.forEach((x,v)=>{x.leafy&&w5(x,t[x.lobe],s[x.hand],v,E=>{E.seed<=n&&a.push({...E,row:x.row,lobe:t[x.lobe],hand:s[x.hand]})})});let r=a.length,i=Ra[0],m=gs.along.length,f=new Float32Array(r*m*3),p=new Int8Array(r*m*4),c=new Uint16Array(r*m*2),d=new Uint16Array(r*m),u=new Uint32Array(r*i.length),l=new Float32Array((o.length+r)*20);return o.forEach((x,v)=>l.set(x,v*20)),a.forEach((x,v)=>{let{at:E,axis:w,normal:b,long:y,wide:g,bend:M,fold:_}=x,h=ys(w,b),z=o.length+v,S=z*20,k=b5(x.mid,t);l.set(o[x.row],S),l.set(E,S+12),l.set(w,S+15),l[S+18]=x.seed,l[S+19]=_5(La(-1,S5(x.mid,x.lobe,x.hand)-.95*k),La(-1,E5(x.mid,x.lobe)-.55*k));for(let T=0;T<m;T++){let H=v*m+T,N=gs.along[T],A=gs.across[T],W=M*N,R=Xi(W),B=kr(W),D=y*g*cl(A),L=Math.sign(A);for(let C=0;C<3;C++)f[H*3+C]=E[C]+y*N*(w[C]*R-b[C]*B*.55)+h[C]*L*D*Xi(_)+b[C]*D*kr(_),p[H*4+C]=xs(Qi((b[C]*R+w[C]*B)*.94-h[C]*L*kr(_),-1,1)*127);c[H*2]=xs((A*.5+.5)*65535),c[H*2+1]=xs(N*65535),d[H]=z}for(let T=0;T<i.length;T++)u[v*i.length+T]=v*m+i[T]}),{n:r,position:f,normal:p,uv:c,id:d,index:u,table:l}}function T5({chains:e},t=!1){let o=[],n=[],a=[],s=[],r=[],i=[],m=[],f=[],p=0;for(let c of e){let d=c.P[0][3],u=t?d>.1?9:d>.045?6:d>.016?4:3:d>.1?14:d>.045?9:d>.016?6:3,l=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,x=l.length,v=null,E=0;for(let w=0;w<x;w++){let b=l[La(0,w-1)],y=l[Yi(x-1,w+1)],g=no([y[0]-b[0],y[1]-b[1],y[2]-b[2]]);v||(v=cl(g[1])<.9?[0,1,0]:[1,0,0]);let M=no(ys(g,v)),_=ys(M,g);v=_,w&&(E+=Zi(l[w][0]-l[w-1][0],l[w][1]-l[w-1][1],l[w][2]-l[w-1][2]));for(let h=0;h<=u;h++){let z=h/u*2*Nm,S=Xi(z),k=kr(z),T=l[w][3]*(d>.045?1+.07*kr(3*z+E*1.7)+.05*kr(5*z-E*2.3):1);for(let H=0;H<3;H++){let N=M[H]*S+_[H]*k;o.push(l[w][H]+N*T),n.push(xs(N*127))}n.push(0),a.push(h/u*2*Nm*La(.05,d)*.97,E*.16),s.push(c.row),r.push(l[w][3]),i.push(36+S*d,9.6+E*1.05+c.row*1.3,k*d)}if(w)for(let h=0;h<u;h++){let z=p+(w-1)*(u+1)+h,S=z+u+1,k=[z,z+1,S,S,z+1,S+1];m.push(...k),d>.02&&f.push(...k)}}p+=x*(u+1)}return{position:Float32Array.from(o),normal:Int8Array.from(n),uv:Float32Array.from(a),id:Uint16Array.from(s),girth:Float32Array.from(r),grain:Float32Array.from(i),near:Uint32Array.from(m),far:Uint32Array.from(f)}}function qm(e,{keep:t,phone:o}){let n=k5(e,t),a=T5(e,o),s=new Oe,r=new Oe,i=(m,f,p,c,d=!1)=>m.setAttribute(f,new ge(p,c,d));i(s,"position",a.position,3),i(s,"normal",a.normal,4,!0),i(s,"uv",a.uv,2),i(s,"_tree_id",a.id,1),i(s,"_girth",a.girth,1),i(s,"color",Uint8Array.from({length:a.girth.length*4},(m,f)=>f%4===3?255:ol[f%4]*255*nl(a.position[(f>>2)*3+1])),4,!0),i(s,"_grain",a.grain,3),s.setIndex(new ge(a.near,1)),i(r,"position",n.position,3),i(r,"normal",n.normal,4,!0),i(r,"uv",n.uv,2,!0),i(r,"_tree_id",n.id,1),r.setIndex(new ge(n.index,1));for(let m of[s,r])Am(m,"crown",n.table),m.computeBoundingBox(),m.computeBoundingSphere();return{wood:s,leaf:r,far:new ge(a.far,1),box:new Ze(new K(...Bt)).union(s.boundingBox).union(r.boundingBox),leaves:n.n}}var Im=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],Gm=4.5,Um=2600;function A5(e,t,o,n){let a=e.length/3,s=[],r=new Uint32Array(33),i=o,m=f=>{let p=e[f*3]-t.x,c=e[f*3+1]-t.y,d=e[f*3+2]-t.z;return p*p+c*c+d*d};for(let f=0;f<a;f++){let p=Math.sqrt(m(f))/o;p<1&&r[Math.floor(p*32)+1]++}for(let f=1,p=0;f<33;f++)if(p+=r[f],p>n){i=o*(f-1)/32;break}for(let f=0;f<a;f++)m(f)<i*i&&s.push(f);return s}function Vm(e){let t=e.geometry,o=gs.along.length,{rows:n,ids:a}=t.userData.treeRows,s=a.count/o,r=new Float32Array(s*3);for(let d=0;d<s;d++){let u=a.getX(d*o)*20+12;for(let l=0;l<3;l++)r[d*3+l]=n[u+l]}let i=new Oe,m=new ge(new Uint32Array(Um*Im.length),1);Object.assign(i.attributes,t.attributes),i.userData={...t.userData,dynamic:!0},i.setIndex(m),i.boundingSphere=t.boundingSphere,i.boundingBox=t.boundingBox,i.setDrawRange(0,0);let f=new _e(i,e.material),p=new K,c=new K(1e6,0,0);return f.name="leaf rims",f.visible=!1,f.castShadow=!1,f.receiveShadow=e.receiveShadow,f.renderOrder=e.renderOrder,e.add(f),{mesh:f,update(d){if(e.worldToLocal(p.copy(d.position)),p.distanceTo(i.boundingSphere.center)>i.boundingSphere.radius+Gm){f.visible=!1,c.x=1e6;return}if(p.distanceToSquared(c)<.04)return;c.copy(p);let u=A5(r,p,Gm,Um),l=m.array,x=0;for(let v of u)for(let E of Im)l[x++]=v*o+E;i.setDrawRange(0,x),f.visible=x>0,m.clearUpdateRanges(),m.addUpdateRange(0,x),m.needsUpdate=!0}}}var{sin:at,cos:on,PI:Ms,min:Es,max:t0,abs:R5,exp:o0,hypot:L5}=Math,Tr=Ms*2,ll=(e,t,o)=>e+(t-e)*o,e0=(e,t,o)=>{let n=Es(1,t0(0,(o-e)/(t-e)));return n*n*(3-2*n)},fl=e=>e-Tr*Math.round(e/Tr),$m=0,jm=1,Ji=2,bs=8,Ss=9,ul=10,ko=Co.log.len/2,H5=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],Ha={x:-.21,long:.22,wide:.56},zo={x:-.43,a:.98,r:.044,out:.036},D5=(e,t)=>o0(-(((e-Ha.x)/Ha.long)**4)-(t/Ha.wide)**4);function tn(e,t){t=fl(t);let o=t0(0,e),n=Es(ko-e,ko+e),a=t0(0,-on(t)),s=D5(e,t),r=Co.log.r+.01*o+.055*o*o+.026*a*a-.01*e0(-.35,-.72,e);for(let[m,f,p]of H5)r+=f*e0(.2,.76,e)**1.35*o0(-((fl(t-m)/p)**2));r+=.011*on(t-.8)*(1-2.1*(e/ko)**2),r+=(1-s)*(.0048*at(3*t+1.3+e*2.1)+.0036*at(5*t-e*3.4)+.0042*at(11*t+1.8*at(e*5.1+t)+e*2.3)*(.55+.45*at(e*6.3+t*3)))-.0065*s;let i=L5((e-zo.x)*.9,fl(t-zo.a)*Co.log.r)/.1;return r+=.03*o0(-i*i),r-.009*e0(.022,0,n)}var B5=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Km(e,t,o){let n=o?38:8,a=o?64:16;e.id=0,e.net(n,a,(s,r)=>{let i=2*r-1,m=ko*(o?Math.sign(i)*(1-(1-R5(i))**1.25):i),f=Ms-s*Tr;e.put(t(m,f,tn(m,f)),m,f,$m)});for(let s of[-1,1])e.id=s<0?0:1,e.net(o?3:1,o?64:16,(r,i)=>{let m=r*Tr*s-Ms,f=tn(s*ko,m)*i;e.put(t(s*(ko+.003*(1-i*i)),m,f),i,m,jm)});{let s=o?16:6,r=tn(zo.x,zo.a)-.04,i=new K(...t(zo.x,zo.a,r)),m=new K(...t(zo.x-.03,zo.a-.1,r+.1)).sub(i).normalize(),f=.04+zo.out;e.id=2,e.turned(i.toArray(),m.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[f-.005,zo.r],[f,zo.r-.004]],$m,s,d=>1+.05*at(3*d+1)+.03*at(5*d)),e.id=3;let[p,c]=W5(m);e.net(o?2:1,s,(d,u)=>{let l=d*Tr,x=(zo.r-.004)*u*(1+.05*at(3*l+1)+.03*at(5*l)),v=i.clone().addScaledVector(m,f+.002*(1-u)).addScaledVector(p,on(l)*x).addScaledVector(c,at(l)*x);e.put(v.toArray(),u,l,jm+.5)})}o&&B5.forEach(([s,r,i,m,f],p)=>{e.id=p;let c=5,d=20,u=v=>1+.13*at(3*v+p*2.1)+.09*at(5*v+p)+.05*at(8*v+p*1.7),l=(v,E)=>{let w=E*u(v),b=t0(-ko+.004,Es(ko-.004,s+i*w*on(v))),y=r+m*w*at(v),g=f*(1-E**2.4)*(.8+.12*at(b*61+p)+.12*at(y*15+b*23))-.004*E**4;return[b,y,g]};e.net(c,d,(v,E)=>{let[w,b,y]=l(-v*Tr,E);e.put(t(w,b,tn(w,b)+y),1-E,Ut(p*7.7+v*d),Ji)});let x=Math.round(20+200*i);for(let v=0;v<x;v++){let E=(v+.6*Ut(v+p*31))/x*Tr,w=.72+.26*Ut(v*3.1+p),[b,y,g]=l(E,w),M=tn(b,y)+g,_=.013+.014*Ut(v*5.3+p*3),h=.0034+.0022*Ut(v*9.1),z=new K(...t(b,y,M-.002)),S=new K(...t(b,y,M+.01)).sub(z).normalize(),k=new K(...t(b+.012*on(E),y+.05*at(E),M)).sub(z).normalize(),T=S.clone().cross(k).normalize(),H=z.clone().addScaledVector(k,_*.78).addScaledVector(S,_*.55);H.y-=_*.3;let N=e.count;e.put(z.clone().addScaledVector(T,h).toArray(),.3,Ut(v),Ji+.5),e.put(z.clone().addScaledVector(T,-h).toArray(),.3,Ut(v),Ji+.5),e.put(H.toArray(),.95,Ut(v),Ji+.5),e.index.push(N,N+1,N+2)}})}var W5=e=>{let t=new K(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new K().crossVectors(e,t)]};function Xm(e,t,o){for(let a=0;a<7;a++){let s=-.55+2.7*(a/6)+.2*(Ut(a)-.5),r=.13+.08*Ut(a*3+1),i=.15+.07*Ut(a*5+2),m=[on(s),at(s)],f=10,p=d=>{let u=t[0]+m[0]*r*d,l=t[1]+m[1]*r*d;return new K(u,o(t[0],t[1])-.01+i*(1.62*d-1.02*d*d),l)};e.id=a;let c=new K(-m[1],0,m[0]);for(let d of[-1,1])for(let u=1;u<=f;u++){let l=.1+.88*u/f,x=p(l),v=p(Es(1,l+.085)).sub(x),E=.056*at(Ms*Es(1,.18+.82*l))**.7+.004,w=e.count,b=x.clone().addScaledVector(c,d*E).addScaledVector(v,.9);b.y-=E*.3;let y=.5+.5*Ut(u+a*11);e.put(x.toArray(),l,y*.55,Ss),e.put(x.clone().add(v).toArray(),l,y*.7,Ss),e.put(b.toArray(),l,y,Ss),d<0?e.index.push(w,w+1,w+2):e.index.push(w+1,w,w+2)}}}function Ym(e,t,o){t.forEach(([n,a,s,r,i,m],f)=>{for(let p=0;p<m;p++){let c=M=>Ut(f*17.3+p*5.9+M),d=n+.05*(c(1)-.5),u=a+.05*(c(2)-.5),l=Math.atan2(r,s)+2.3*(c(3)-.5),x=i*1.3*(.5+.62*c(4)),v=x*(.22+.55*c(5)),E=.0044+.0034*c(6),w=l+1.57+.8*(c(7)-.5),b=o(d,u)-.008,y=e.count,g=(M,_,h,z)=>e.put([d+on(l)*v*M+on(w)*E*h*z,b+x*_,u+at(l)*v*M+at(w)*E*h*z],_,c(8),ul);e.id=f+p;for(let[M,_,h]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let z of[-1,1])g(M,_,h,z);g(1,1-.12*c(9),0,1),e.index.push(y,y+1,y+2,y+1,y+3,y+2,y+2,y+3,y+4,y+3,y+5,y+4,y+4,y+5,y+6)}})}function Zm(e,t,o){let n=new K(-at(t.rod.az),0,on(t.rod.az)),a=o?8:4;t.rests.forEach((s,r)=>{let i=new K(s.f,s.g+s.h,s.r),m=r?[-.055,.035]:[-.02,.03],f=s.h+.1,p=r?1:1.25,c=o?r?9:5:2,d=Array.from({length:c+1},(l,x)=>{let v=x/c,E=1-v,w=at(Ms*v)*f*.03;return[i.x+m[0]*E+w*at(v*6+r*2),i.y-.01-f*E,i.z+m[1]*E+w*on(v*5+r)]}),u=l=>1+(o?.16*o0(-(((l-.46)/.05)**2))+.22*e0(.86,1,l):0);e.id=10+r,e.cord(d,l=>ll(.0148,.0112,l)*u(l),bs,a);for(let[l,x,v]of[[-1,r?.105:.058,1],[1,r?.072:.074,1.12]]){let E=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([y,g])=>{let M=i.clone().addScaledVector(n,l*y*v*p);return M.y+=g,M.toArray()});e.id=12+r*2+(l>0?1:0),e.cord(o?E:[E[0],E[2],E[4]],y=>ll(.0104,.0064,y),bs,a);let w=new K(...E[4]),b=w.clone().sub(new K(...E[3])).normalize();o&&e.turned(w.toArray(),b.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],bs+.5,a)}if(r&&o){let x=new K(...d[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],v=>ll(.0075,.005,v),bs,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],bs+.5,6)}})}var Qm=`

float cwCut(float edge, float x, float px, float grain) { float w = .025 + px * grain; return smoothstep(edge - w, edge + w, x); }

float cwBark(vec2 q) {
  float broad = abs(cwNoise(q * vec2(5.2, 33.) + 9.) - .5) * 2., fine = abs(cwNoise(q * vec2(15., 71.) + 31.) - .5) * 2.;
  return .70 * smoothstep(.03, .40, broad) + .30 * smoothstep(0., .40, fine); }
vec3 cwOak(vec2 q, vec2 sun, float px, float near) {
  float slow = cwNoise(q * vec2(3.1, 5.) + 3.), dab = cwNoise(q * vec2(9., 54.) + 17.); vec2 w = q + vec2(0., .022 * (slow - .5));

  float torn = cwNoise(q * vec2(46., 260.) + 7.) - .5, chip = cwNoise(q * vec2(120., 640.)) - .5; w += near * vec2(.010 * torn, .0022 * chip);
  float h = cwBark(w), soft = 4. * px, rise = h - cwBark(w + sun * .0080), hn = h + (.26 * torn + .10 * chip) * near;
  float cleft = mix(1. - smoothstep(.12 - soft, .56 + soft, h), 1. - .30 * cwCut(.24, hn, px, 60.) - .70 * cwCut(.40, hn, px, 60.), near);
  float back = mix(smoothstep(.50, .96, h), .45 * cwCut(.66, hn, px, 60.) + .55 * cwCut(.90, hn, px, 60.), near); rise = mix(rise, .42 * cwCut(.16, rise + .22 * torn, px, 90.) - .34 * cwCut(.16, -rise + .22 * torn, px, 90.), near);
  dab = mix(dab, cwCut(.56, dab + .30 * torn, px, 60.), near);
  vec3 c = mix(vec3(.150, .098, .068), vec3(.268, .192, .130), back); c *= mix(vec3(.88, .95, 1.10), vec3(1.10, 1.02, .90), smoothstep(.25, .75, slow)) * (.86 + .28 * dab);
  c = mix(c, vec3(.062, .038, .034), cleft * .92);
  c += vec3(.240, .165, .085) * clamp(rise * 1.3, 0., .8) * mix(.35, 1., near); return c * (1. + .80 * clamp(rise, -.5, 0.)); }
vec3 cwMoss(vec3 p, vec3 n, float up, float r, float tip, float near) {
  float tuft = cwNoise(vec2(p.x + p.y * .8, p.z - p.y * .5) * 120.), bed = cwNoise(vec2(p.x - p.y, p.z) * 27.), fine = mix(.5, cwNoise(vec2(p.x + p.y * .6, p.z + p.y * .7) * 330.), near);
  float t = .10 + .42 * smoothstep(-.2, .95, n.y) + .20 * up + .55 * (tuft - .5) * mix(.5, 1., near) + .34 * (bed - .5) + .22 * (fine - .5) + tip * (.26 + .18 * r);
  return mix(mix(vec3(.052, .076, .020), vec3(.158, .204, .046), smoothstep(0., .45, t)), vec3(.370, .400, .092), smoothstep(.42, .95, t)); }
vec3 cwLog(vec3 p, vec3 n, vec4 m, float kind, float part, float id, float px, float near) {
  vec3 c; float belly = smoothstep(-.85, .55, n.y);
  if (kind < .5) {
    bool stub = id > 1.5; float x = stub ? m.y + 3. : m.x, a = stub ? m.x * 1.2 : m.y; vec2 q = vec2(x, a * .250), sun = normalize(vec2(.485, .84 * cos(a) - .242 * sin(a)));
    c = cwOak(q, stub ? vec2(0., 1.) : sun, px, near);
    if (!stub) {
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${Ha.x.toFixed(3)})) / ${Ha.long.toFixed(3)}, da = a / ${Ha.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.) + vec2(0., near * .5 * cwNoise(q * vec2(14., 9.)))); { float hair = cwNoise(q * vec2(7., 420.)); grain = mix(grain, .16 + .34 * cwCut(.40, grain, px, 90.) + .30 * cwCut(.62, grain, px, 90.) - .30 * cwCut(.72, hair, px, 420.), near); rub = mix(rub, cwCut(.45, rub + .5 * (cwNoise(q * vec2(30., 240.)) - .5), px, 60.), near); } vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + mix(.45, .62, near) * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(ko-.012).toFixed(3)}, ${ko.toFixed(3)}, abs(x));
    }
  } else if (kind < 1.5) {
    bool stub = part > .25; float R = stub ? .034 : .262, rr = m.x, a = m.y; vec2 w = rr * R * vec2(sin(a), cos(a)), q = w - vec2(.10, .07) * R * (1. - rr); float r = length(q) / R, t = atan(q.y, q.x), many = stub ? 5. : 15.;
    float wave = r + .020 * sin(3. * t + 1.) * r + .030 * (cwNoise(w * 13. / R * .262) - .5), turns = wave * many + .7 * cwNoise(vec2(wave * 9., 1.));
    c = mix(vec3(.390, .232, .112), vec3(.660, .480, .280), smoothstep(.08, .84, r)); float line = .5 + .5 * sin(6.2832 * turns), wt = fwidth(turns);
    float drawn = cwCut(.66 + .22 * (cwNoise(vec2(t * 5., floor(turns) * 3.)) - .5), line, wt, 2.2); c *= 1. - .27 * mix(line * line, drawn, near) * (1. - smoothstep(.30, .95, wt));
    c *= 1. - .13 * near * cwCut(.70, cwNoise(vec2(t * 34. + 3., r * 5.)), px / max(r * R, .01), 34.);
    c *= .87 + .26 * cwNoise(w * vec2(9., 31.)); c = mix(c, vec3(.560, .500, .400), .26 * smoothstep(.35, .8, cwNoise(w * 11. + id * 5.)));
    for (int k = 0; k < 4; k++) { float f = float(k), at_ = 1.571 * (f + .8 * cwHash(vec2(f, id + 1.))), off = abs(mod(t - at_ + 3.1416 + .10 * (cwNoise(vec2(r * 7., f + id * 9.)) - .5), 6.2832) - 3.1416) * r * R, reach = .22 + .50 * cwHash(vec2(f, id + 7.)), wide = .0036 * smoothstep(reach, 1.05, r); c *= 1. - .74 * (1. - smoothstep(wide, wide + .0008 + px, off)) * step(.0002, wide); }
    float rind = rr + .012 * sin(a * 11. + 2. * sin(a * 3.)) + .010 * sin(a * 23.); float bark = smoothstep(.905 - px * 3., .915 + px * 3., rind), quick = smoothstep(.86, .905, rind) * (1. - bark);
    c = mix(c, vec3(.300, .178, .090), quick * .75); return mix(c, mix(vec3(.130, .082, .058), vec3(.330, .236, .155), smoothstep(.93, 1., rind) * cwNoise(vec2(a * 9., rr * 60.))), bark) * mix(.72, 1.06, smoothstep(-1., .7, cos(a) * rr));
  } else if (kind < 2.5) return cwMoss(p, n, m.x, m.y, part * 2. * m.x, near) * mix(.62, 1., belly);
  else if (kind < 8.5) {
    if (part > .25) return vec3(.640, .470, .280) * (.82 + .30 * cwNoise(vec2(m.y * 900., m.x * 9.)));
    float ring = cwNoise(vec2(m.y * 60. + id * 9., m.x * 2.)), long_ = cwNoise(vec2(m.y * 9. + id * 3., m.x * 15.)); c = mix(vec3(.120, .076, .052), vec3(.290, .204, .134), .30 + .75 * (long_ - .2)); c *= 1. - .30 * smoothstep(.62, .80, ring); c = mix(c, vec3(.190, .215, .070), .55 * smoothstep(.62, .80, cwNoise(vec2(m.y * 14. + id, m.x * 3.))));
    c *= mix(.62, 1.12, smoothstep(-.5, .9, .5 * n.y + .8 * n.x)); return c;
  } else if (kind > 9.5) {
    return mix(mix(vec3(.070, .135, .022), vec3(.265, .375, .054), smoothstep(.02, .55, m.x)), mix(vec3(.440, .520, .092), vec3(.620, .585, .115), m.y), smoothstep(.45, 1., m.x) * .85);
  } else { c = mix(vec3(.130, .205, .042), vec3(.420, .520, .112), m.y * .8 + .28 * m.x * m.y); return c * (.62 + .48 * smoothstep(0., .45, m.x)); }
  return c * mix(vec3(.50, .58, .66), vec3(1.10, 1.03, .92), belly);
}
`;var{sin:sr,cos:dl,tan:N5,max:hl,min:ml,abs:pl,hypot:C5,atan2:P5}=Math,O5=(e,t,o)=>{let n=ml(1,hl(0,(o-e)/(t-e)));return n*n*(3-2*n)},$t={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Jm=(e,t)=>{let o=0;for(let n of[-.034,0,.034])for(let a of[-.15,0,.15])o=hl(o,tn(e+n,t+a)-.1*pl(n)-.012*pl(a));return o};function vl(e,t,o){let n=(o-.5)*2*$t.half+.03*dl(t*9),a=pl(n),s=Math.sign(n),r=$t.from+$t.wide*t+.012*sr(o*5.2+t*3)*(1-.4*t),i=ml(t,1-t)<.004||ml(o,1-o)<.004?-.0055:0,m=t*6.2832,f=s>0?1.1:3.4,p=O5(.75,1.95,a),c=(.0022+.0165*p)*(.62*sr(m*3.35+f+.7*sr(m*1.3+f))+.38*sr(m*6.2+f*2+1.1*o)),d=.0046*sr(m*1.6+n*2.1)*sr(m*.9-n*1.7+1),u=.0105+.0125*p+c+d+i,l,x;if(a<=$t.turn){let v=Jm(r,n)+u;l=v*sr(n),x=v*dl(n)}else{let v=Jm(r,s*$t.turn),E=(a-$t.turn)*$t.down;l=s*v*sr($t.turn)+s*u*(1+.5*p)+s*.05*E*E,x=v*dl($t.turn)-E;let w=P5(l,x),b=tn(r,w)+.005+hl(0,u*.5),y=C5(l,x);y<b&&(l*=b/y,x>0&&(x*=b/y))}return Ne(l,x+e.axisY+r*N5(e.pitch),r)}var F5=Ne(.8,.55,.24).normalize(),e2=e=>{let t=e.dot(F5)*.5+.5;return .56+.78*t*t*(3-2*t)},{sin:ro,cos:yo,PI:t2}=Math,xl=24,q5=5.5/xl;function I5({net:e,log:t}){let o=Ne(yo(e.up),ro(e.up),0),n=Ne(0,ro(t.pitch),yo(t.pitch));n.addScaledVector(o,-n.dot(o)).normalize();let a=Ne(e.butt.f,e.butt.y,e.butt.r),s=i=>a.clone().addScaledVector(o,i),r=e.hoop*.5;return{axis:o,across:n,normal:o.clone().cross(n),on:s,r,center:s(e.handle+r)}}var G5=.33;function _s({axis:e,across:t,center:o,r:n},a,s){s=Math.max(0,s);let r=Ne(e.x,0,e.z).normalize(),i=Math.min(1,s*1.25),m=e.clone().lerp(r,i*i*(3-2*i)),f=n*(1-.1*s)*Math.sqrt(1-.972*s**3.2),p=o.clone().addScaledVector(m,f*yo(a)).addScaledVector(t,f*ro(a));return p.y-=G5*s**.92+.01*ro(3*a+1)*s,p}function o2(e,t,o=[]){let n=I5(t),{axis:a,across:s,normal:r,on:i,r:m,center:f}=n,{handle:p}=t.net,c=[.31,.56,.83],d=v=>.0065*ro(t2*v)*ro(3.1*v+.6),u=v=>{let E=ro(v*127.1)*43758.5453;return E-Math.floor(E)};e.grid(10,21,(v,E)=>{let w=Et*v,b=Math.round(v*10)%10,y=c.reduce((z,S,k)=>z+.0032*Math.exp(-(((E-S)/.03)**2))*(.45+.55*yo(w-k*2.2)),0),g=.0162-.0038*E+y,M=i((p+.02)*E).addScaledVector(s,g*yo(w)+d(E)).addScaledVector(r,g*ro(w)),_=.5*u(b*7.3)+.3*u(b*3.1+Math.floor(E*5+b*.37))+.2*u(b+Math.floor(E*13)*1.7),h=c.reduce((z,S,k)=>z+Math.exp(-(((E-S)/.022)**2))*Math.max(0,yo(w-k*2.2))**3,0);o[e.point(M,11039807,(.74+.46*_)*(1-.52*Math.min(1,h))*(.86+.16*Math.min(1,Math.abs(E-.42)*3))*e2(s.clone().multiplyScalar(yo(w)).addScaledVector(r,ro(w))))]=[p*E-20,.015*w]}),e.tube(i(-.004),i(.225),.0205,.019,6241831,12),e.tube(i(-.01),i(.004),.017,.0215,12159566,12);for(let v=0;v<5;v++)e.tube(i(.226+v*.0052),i(.2312+v*.0052),.0198,.0198,v%2?13214052:14333564,10,!1);for(let v of[-1,1])e.tube(i(p-.125).addScaledVector(s,v*.012),i(p+.012).addScaledVector(s,v*.026),.0085,.0115,11040069,8);for(let v=0;v<9;v++)e.tube(i(p-.108+v*.006),i(p-.1022+v*.006),.0225,.0228,v%2?13214052:14663044,10,!1);e.grid(48,8,(v,E)=>{let w=Et*E,b=-Et*v,y=m+.0125*yo(b),g=f.clone().addScaledVector(a,y*yo(w)).addScaledVector(s,y*ro(w)).addScaledVector(r,.0125*ro(b)),M=.5+.5*ro(b*2+.7),_=u(Math.round(v*8)*5.1+Math.floor(E*9+v*3));o[e.point(g,11369029,(.76+.22*M+.2*_)*e2(a.clone().multiplyScalar(yo(b)*yo(w)).addScaledVector(s,yo(b)*ro(w)).addScaledVector(r,ro(b))))]=[m*w-18,-.0125*b]});let l=12;for(let v of[-1,1])for(let E=0;E<xl;E++)e.grid(l,1,(w,b,y,g)=>{let M=Et*(E/xl+v*q5*b),_=_s(n,M,b),h=_s(n,M+v*.04,Math.min(1,b+.02)).sub(_s(n,M,b-.02)).normalize(),z=Ne(_.x-f.x,.15,_.z-f.z).normalize(),S=h.clone().cross(z).normalize();_.addScaledVector(S,(w-.5)*.0044).addScaledVector(z,v*.001),g===0&&_.lerp(f.clone().addScaledVector(a,m*yo(M)).addScaledVector(s,m*ro(M)),.8),e.point(_,v>0?13216626:11242071,1-.34*b)},E%2?!1:[1,5]);let x=_s(n,0,1).add(_s(n,t2,1)).multiplyScalar(.5);e.blob(x.x,x.y+.004,x.z,.046,.008,.046,11769184,0,8)}var{sin:fo,cos:Oo}=Math,zs=-.23,n2=11102266,Ar=13933150,U5=6109732,Hn=14265176,V5=7027234;function r2(e,t,o,n){let a=t.yaw+.27,s=t.f+.012,r=t.r-.095,i=o(s,r),m=(l,x,v)=>{let E=l*Oo(a)-v*fo(a),w=l*fo(a)+v*Oo(a);return Ne(s+E,i+x+E*Math.tan(t.tiltF)+w*Math.tan(t.tiltR),r+w)},f=(l,x)=>{let v=e.mark().vertex;x();for(let E=v;E<e.mark().vertex;E++)n[E]=[-1,l]},p=0;function c(l,x,v,E,w,b,y,{tilt:g=0,coat:M=null,far:_=!0}={}){let h=[],z=[E,w,b],S=z.indexOf(Math.max(E,w,b));M===null&&p++;for(let k of[-.5,.5])for(let T of[-.5,.5])for(let H of[-.5,.5])h.push(m(l+k*E*Oo(g)-T*w*fo(g),x+T*w*Oo(g)+k*E*fo(g),v+H*b));for(let[k,T,H,N,A]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[k,T,H,N].map(W=>{let R=e.point(h[W],y,A),B=[W&4?.5:-.5,W&2?.5:-.5,W&1?.5:-.5].map((D,L)=>D*z[L]);return n[R]=M===null?[B[S]-20-p*.37%5,B[0]+B[1]+B[2]-B[S]+p*.119]:[-1,M],R}),_)}let d=(l,x)=>[.176-fo(zs)*l+Oo(zs)*x,.216+Oo(zs)*l+fo(zs)*x],u=(l,x,v,E,w,b,y,g)=>c(...d(l,x),v,w,E,b,y,{tilt:zs,...g});c(0,.012,0,.3,.02,.508,U5),c(0,.15,0,.284,.01,.49,8015665);for(let l of[-1,1]){for(let x=0;x<2;x++)c(.151*l,.054+x*.1075,0,.02,.1055,.506,[10247989,n2][x]);c(0,.1075,.256*l,.29,.213,.02,10641976),c(.151*l,.2195,0,.027,.011,.536,Ar),c(0,.2195,.2565*l,.276,.011,.024,Ar);for(let x of[-1,1])for(let v=0;v<6;v++){let E=.0205+v*.0352;v%2?c(.1555*x,E,.2565*l,.0125,.0335,.0205,8145963,{far:!1}):c(.151*x,E,.261*l,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])f(2,()=>{c(.147*x,.0195,.2675*l,.034,.037,.003,Hn,{coat:2,far:!1}),c(.1625*x,.0195,.252*l,.003,.037,.034,Hn,{coat:2,far:!1})});c(.1625,.196,.165*l,.003,.036,.052,Hn,{coat:2,far:!1}),f(2,()=>e.tube(m(.1665,.2205,.165*l-.028),m(.1665,.2205,.165*l+.028),.0062,.0062,Hn,8))}u(.15,0,0,.262,.014,.492,n2);for(let l of[-1,1]){u(.15,0,.2555*l,.3,.03,.025,Ar);for(let x of[.014,.286])u(x,.0165,.2505*l,.034,.003,.039,Hn,{coat:2,far:!1})}u(.0115,0,0,.023,.03,.488,Ar),u(.2885,0,0,.023,.03,.488,Ar),f(3,()=>e.grid(12,6,(l,x)=>{let v=-l*Et,E=(x-.5)*.172,w=.0105+.03*fo(Math.PI*x)**.55,b=.0062+.003*fo(Math.PI*x)**2,[y,g]=d(.158+1.5*b*Oo(v),w+b*fo(v));e.point(m(y,g,E),V5,.92+.22*fo(v))}));for(let l of[-1,1])u(.158,.01,.086*l,.03,.006,.024,Hn,{coat:2,far:!1});c(-.163,.186,0,.004,.046,.04,Hn,{coat:2}),f(2,()=>{e.tube(m(-.166,.176,0),m(-.173,.176,0),.0072,.006,Hn,8)}),u(.3,-.006,0,.026,.004,.034,Hn,{coat:2,far:!1}),c(-.012,.186,.018,.276,.062,.01,Ar),c(-.02,.18,.136,.01,.05,.226,Ar);for(let[l,x,v,E]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let w=e.mark().vertex;e.grid(9,14,(b,y,g,M)=>{let[_,h]=[[1e-4,.156],[.054,.156],[.055,.164],[.047,.1652],[.044,.214],[.047,.2428],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][M],z=-b*Et;e.point(m(l+_*Oo(z),h,x+_*fo(z)),M===3||M===4||M===5?v:M===9?3810327:E,.94+.1*Oo(z))}),e.tube(m(l+.046,.18,x),m(l+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([l,x],v)=>{let E=v===2?.03:.034,w=v===2?1.12:.92,b=[[.004,0,9398850],[.0045,.05,9398850],[.0062,.0525,16181448],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.0992,16181448],[.0238,.0998,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],y=e.mark().vertex;e.grid(b.length-1,10,(g,M,_,h)=>{let[z,S,k]=b[h],T=-g*Et;e.point(m(l+w*z*Oo(T),.158+.0238*w+w*z*fo(T),E+w*S+.012),k,.96+.06*fo(T))});for(let g=y;g<e.mark().vertex;g++)n[g]=[-1,3]}),u(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([l,x,v,E],w)=>{let b=(y,g,M)=>{let[_,h]=d(x+y,-.0112-g);return m(_,h,l+M)};e.tube(b(-.017,.004,0),b(.016,.006,.002),.0032,.006,v,5,!1);for(let y=0;y<5;y++){let g=-.9+y*.45,M=e.point(b(.01,.004,0),E,.82);e.point(b(.012-.036*Oo(g),.013+.005*(y%2),.038*fo(g)),E,1.12),e.point(b(.002,.006,.012*(y<2?-1:1)),E,.95),e.face(M,M+1,M+2,void 0,!1)}})}var $5=`
float slub(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  vec4 h=fract(sin(vec4(dot(i,vec2(41.3,289.1)),dot(i+vec2(1.,0.),vec2(41.3,289.1)),dot(i+vec2(0.,1.),vec2(41.3,289.1)),dot(i+1.,vec2(41.3,289.1))))*15731.7);
  return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y)-.5; }
float yarn(vec2 metres,float count,float k){
  vec2 p=metres*count, w=max(fwidth(p),1e-4);
  vec2 seen=1.-smoothstep(vec2(.25),vec2(.75),w), far=1.-smoothstep(vec2(.4),vec2(1.6),w*.25);
  vec2 lie=cos((fract(p)-.5)*3.14159);
  float over=mod(floor(p.x)+floor(p.y),2.);
  float knit=(mix(lie.x,lie.y,over)-.64)*min(seen.x,seen.y);
  float dye=slub(vec2(p.x*.25,p.y*.021))*far.x+slub(vec2(p.x*.019+7.,p.y*.25))*far.y;
  return 1.+k*(1.5*knit+1.1*dye);
}
`,tt={f:-1.21,r:-.865,halfF:.568,halfR:.824},j5={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},K5=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],gl=.235,Rr=.0135;function s2(e,t,o,n){let a=ia({lod:!0}),{sin:s,cos:r,hypot:i,min:m,max:f,exp:p,PI:c}=Math,d=[],u=(ee,I,Z,F)=>{let O=a.grid(ee,I,Z,F);return d.push([O,ee,I]),O},l=(ee,I)=>t(e.x+ee,e.z+I),{hat:x,mug:v,kettle:E,book:w}=j5,b=(ee,I,Z)=>{let F=m(1,f(0,(Z-ee)/(I-ee)));return F*F*(3-2*F)},y=[o.kit.f+.012,o.kit.r-.095],g=o.kit.yaw+.27,M=(ee,I)=>{let Z=0;for(let[de,me,Q]of[x,v,E,w])Z=f(Z,1-b(Q,Q+.1,i(ee-de,I-me)));let F=ee-y[0],O=I-y[1],U=F*r(g)+O*s(g),ie=O*r(g)-F*s(g);return f(Z,1-b(0,.09,i(f(0,Math.abs(U)-.165),f(0,Math.abs(ie)-.27))))},_=(ee,I)=>{let Z=1-M(ee,I),F=m(tt.halfF-Math.abs(ee-tt.f),tt.halfR-Math.abs(I-tt.r)),O=.0205+.0022*s(11*ee+7*I)+.0016*s(17*I-9*ee);for(let[U,ie,de,me,Q,se]of K5){let ue=de-U,xe=me-ie,Se=i(ue,xe),Me=((ee-U)*ue+(I-ie)*xe)/(Se*Se),Re=((ee-U)*xe-(I-ie)*ue)/Se+.018*s(Me*5+U*9);Me>-.15&&Me<1.15&&(O+=Z*Q*p(-Re*Re/(se*se*(Re>0?.6:1.5)))*s(c*m(1,f(0,(Me+.15)/1.3)))**.8)}return l(ee,I)+O-.0095*(1-b(0,.055,F))};function h(ee,I){let Z=tt.f+tt.halfF*(2*I-1)+.03*(2*ee-1)+.014*s(ee*13+I*4),F=tt.r+tt.halfR*(2*ee-1)-.03*(2*I-1)+.012*s(17*I+ee*3),O=0,U=(gl-2*tt.halfF*(1-I)-2*tt.halfR*(1-ee))/Math.SQRT2;if(U>0){let ie=m(c,U/Rr),de=Rr*s(ie)-f(0,U-c*Rr),me=U-de;O=Rr*(1-r(ie))+.006*b(c*Rr,.11,U),Z-=me/Math.SQRT2,F-=me/Math.SQRT2}return Ne(Z,_(Z,F)+O,F)}let z=[],S=(ee,I)=>{let Z=a.mark().vertex;I();for(let F=Z;F<a.mark().vertex;F++)z[F]=[-1,ee]};a.grid(28,40,(ee,I)=>{z[a.point(h(ee,I),16048049,.97+.03*s(9*ee+I*7))]=[ee,I]});for(let ee of[0,1])for(let I=0;I<49;I++){let Z=(I+.5)/49,F=.026+.007*s(I*17);a.grid(2,1,(O,U)=>{let ie=h(Z+(O-.5)*.0085*(1-.45*U)+.004*s(I*5)*U,ee+(2*ee-1)*F*U);ie.y-=.007*U,a.point(ie,I%3?14796439:12878945,1-.23*U)})}let k=[0,.012],T=[0,.007];for(let ee=1;ee<30;ee++)k.push(.012+.976*ee/30);k.push(.988,1);for(let ee=1;ee<28;ee++)T.push(.007+.986*ee/28);T.push(.993,1),a.grid(T.length-1,k.length-1,(ee,I,Z,F)=>{let O=vl(o.log,k[Z],T[F]);z[a.point(O,16777215,1)]=[k[Z]-3,T[F]]});for(let ee of[0,1])for(let I=0;I<31;I++){let Z=vl(o.log,.012+.976*(I+.5)/31,ee),F=ee?1:-1;a.grid(1,2,(O,U)=>{let ie=Z.clone(),de=O*Et;ie.x+=F*(.003+.006*U*s(I*7))+.0062*(1-.25*U)*r(de),ie.y+=.004-U*(.05+.008*s(I*5)),ie.z+=.0072*(1-.25*U)*s(de)+.008*s(I*3)*U,a.point(ie,I%4?15521448:6263440,1.04-.2*U)})}let[H,N]=x,A=_(H,N),W=(l(H+.18,N)-l(H-.18,N))/.36,R=(l(H,N+.18)-l(H,N-.18))/.36;function B(ee,I,Z){let F=I*r(ee),O=I*1.065*s(ee);return Ne(H+F,A+Z+F*W+O*R,N+O)}u(16,40,(ee,I,Z,F)=>{let O=Et*ee,U=.233*I*(1+.029*s(3*O)+.016*r(5*O)),ie=.01+I*I*(.022+.019*s(2*O+.6)+.017*s(O*3));a.point(B(O,U,ie),F===16?13080658:15779444,(F%2?.92:1)*(.88+.06*s(11*O)+.13*I)*(1-.24*b(.8,.52,I)*b(.44,.52,I))),z[a.mark().vertex-1]=[.233*I-9,1.2*ee]});let D=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],L=0;u(D.length-1,36,(ee,I,Z,F)=>{let[O,U]=D[F],ie=-Et*ee;!Z&&F&&(L+=i(O-D[F-1][0],U-D[F-1][1]));let de=a.point(B(ie,O*(1+.027*s(3*ie)),U+.003*r(2*ie)),F===1||F===2?9913399:15251816,.89+.085*s(ie*19)+.08*r(ie*5)+.1*I);F>2&&(z[de]=[L-8.7,1.2*ee])});for(let ee of[-1,1])a.grid(7,2,(I,Z)=>{let F=2.53+ee*Z*.42;a.point(B(F,.117+.021*(I-.5)+.062*Z,.061-.017*Z+.009*s(5*Z)),11227201,.9+.17*s(Z*4))});let[C,P]=v,q=_(C,P)-.002,Y=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];S(1,()=>{u(Y.length-1,28,(ee,I,Z,F)=>{let[O,U]=Y[F],ie=-Et*ee;a.point(Ne(C+O*r(ie),q+U,P+O*s(ie)),F>=11?9061660:F>=5&&F<=8?3431268:16773072,F<9?.96+.08*r(ie)+.04*s(ie):F<11?.7:.78+.16*r(ie))}),u(12,8,(ee,I)=>{let Z=I*3.5-.18,F=-ee*Et,O=.034+.0075*r(F);a.point(Ne(C+.0075*1.45*s(F),q+.058+O*r(Z),P+.054+O*s(Z)),16771013,.94+.08*r(F))})}),Y5(a,w,_,z),o2(a,o,z),r2(a,o.kit,_,z),S(1,()=>Z5(a,u,E[0],_(E[0],E[1])-.002,E[1]));let j=a.finish("Tea on the fishing bank"),$=j.geometry.attributes.normal,ne=new K,X=new K;for(let[ee,I,Z]of d)for(let F=0;F<=I;F++){let O=ee+F*(Z+1),U=O+Z;ne.fromBufferAttribute($,O).add(X.fromBufferAttribute($,U)).normalize(),$.setXYZ(O,ne.x,ne.y,ne.z),$.setXYZ(U,ne.x,ne.y,ne.z)}j.position.set(e.x,0,e.z),j.castShadow=!0;let oe=new Float32Array(j.geometry.attributes.position.count*2).fill(-1);z.forEach((ee,I)=>oe.set(ee,2*I)),j.geometry.setAttribute("blanket",new ge(oe,2));let J=j.material;n(J);let ae=J.onBeforeCompile,ce=J.customProgramCacheKey.bind(J),re=(ee,I,Z)=>`near_=max(near_,1.-smoothstep(0.,${Z.toFixed(3)},length(vBankAt-vec2(${ee[0].toFixed(3)},${ee[1].toFixed(3)}))-${I.toFixed(3)}));`;return J.onBeforeCompile=(ee,I)=>{ae.call(J,ee,I),ee.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),ee.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+$5+X5+ee.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*tt.halfR).toFixed(3)},${(2*tt.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*tt.halfF).toFixed(3)},${(2*tt.halfR).toFixed(3)}); float crease=${gl.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Rr*1.6*Math.SQRT2).toFixed(4)},${(Rr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(gl-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${re(x,.205,.085)} ${re(v,.05,.05)} ${re(E,.1,.085)}
        { vec2 q=vBankAt-vec2(${y.map(Z=>Z.toFixed(3)).join(",")}); q=vec2((${r(g).toFixed(4)})*q.x+(${s(g).toFixed(4)})*q.y,(${r(g).toFixed(4)})*q.y-(${s(g).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${w[0].toFixed(3)},${w[1].toFixed(3)}); q=vec2((${r(Da).toFixed(4)})*q.x+(${s(Da).toFixed(4)})*q.y,(${r(Da).toFixed(4)})*q.y-(${s(Da).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
        diffuseColor.rgb*=mix(vec3(1.),vec3(.40,.37,.45),near_*near_*(3.-2.*near_)*.9);
        { vec3 n=normalize(vBankN); if(n.y<0.)n=-n; diffuseColor.rgb*=mix(vec3(.72,.75,.86),vec3(1.04,1.01,.97),smoothstep(.78,.99,n.y))*(1.+.42*dot(n.xz,vec2(.87,.50))); }
      }else if(vBlanket.x<-10.){
        diffuseColor.rgb=boxWood(diffuseColor.rgb,vBlanket,length(fwidth(vBankAt)));
      }else if(vBlanket.x<-6.){

        vec2 p=(vBlanket+vec2(9.,0.))*vec2(111.,111.), w=max(fwidth(p),1e-4);
        float near_=1.-smoothstep(.22,.7,max(w.x,w.y)), row=fract(p.x)-.5;
        float strand=abs(fract(p.y*1.4+abs(row)*1.3+floor(p.x)*.37)-.5);
        diffuseColor.rgb*=1.+near_*(.30*(strand-.25)*2.-.34*smoothstep(.34,.5,abs(row))+.05)+.10*slub(vec2(p.x*.9,p.y*.22));
      }else if(vBlanket.x<-1.5){
        diffuseColor.rgb=throwWool(vBlanket+vec2(3.,0.),normalize(vBankN),normalize(vBankEye));
      }else if(vBlanket.y>.5){
        diffuseColor.rgb=bankGloss(diffuseColor.rgb,normalize(vBankN),normalize(vBankEye),vBlanket.y);
      }`)},J.customProgramCacheKey=()=>ce()+"-blanket",j}var a2=(2*$t.half-2*$t.turn)*$t.down+2*$t.turn*.262,X5=`

float cut(float edge,float x,float px,float grain){ float w=.022+px*grain; return smoothstep(edge-w,edge+w,x); }

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));

  float near_=1.-smoothstep(.0014,.0045,px); hair*=1.-near_*.4;
  float b_=.52*(cut(-.10,broad+.30*hair,px,90.)+cut(.10,broad+.30*hair,px,90.)-1.)*.62, d_=.30*(cut(.10,dab+.25*hair,px,210.)-.35)*.8;
  vec3 c=base*(1.+mix(.52*broad+.30*dab,b_+d_,near_)+.26*hair); broad=mix(broad,.30*cut(.10,broad+.30*hair,px,90.),near_); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${$t.wide.toFixed(2)},${a2.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${a2.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${$t.wide.toFixed(2)}-m.x);
  float e=px.y+.0012, s=px.x+.0012;
  float wash=clamp(.5+.9*slub(vec2(m.x*23.,m.y*4.))+.7*slub(vec2(m.x*5.,m.y*31.)+9.),0.,1.), pw=max(px.x,px.y), nearW=1.-smoothstep(.0014,.0045,pw);

  { float w_=wash+.34*slub(m*vec2(190.,30.))+.30*slub(m*vec2(30.,190.)+5.); wash=mix(wash,.14+.36*cut(.36,w_,pw,60.)+.36*cut(.68,w_,pw,60.),nearW); }
  vec3 teal=mix(vec3(.055,.196,.222),vec3(.108,.300,.318),wash), cream=vec3(.86,.72,.46), ochre=vec3(.72,.36,.078), c=teal;
  c=mix(c,cream,smoothstep(.0215-s,.0215+s,side_)*(1.-smoothstep(.0365-s,.0365+s,side_)));
  c=mix(c,cream,max(smoothstep(.050-e,.050+e,end)*(1.-smoothstep(.074-e,.074+e,end)),smoothstep(.083-e,.083+e,end)*(1.-smoothstep(.089-e,.089+e,end))));
  c=mix(c,ochre,smoothstep(.104-e,.104+e,end)*(1.-smoothstep(.129-e,.129+e,end)));
  c*=yarn(m,190.,.26); if(dot(n,eye)<0.)n=-n; float turned=1.-max(0.,dot(n,eye));
  c*=mix(vec3(.60,.70,.86),vec3(1.12,1.06,.98),smoothstep(-.45,.85,n.y+.35*n.x))*(1.+.46*n.z); return c+vec3(.060,.082,.076)*turned*turned; }

vec3 bankGloss(vec3 c,vec3 n,vec3 eye,float kind){
  if(dot(n,eye)<0.)n=-n; float h=max(0.,dot(n,normalize(eye+vec3(.840,.242,.485)))), edge=pow(1.-max(0.,dot(n,eye)),3.), up=.5+.5*n.y;
  if(kind<1.5)return c*mix(vec3(.74,.78,.90),vec3(1.05,1.02,.97),smoothstep(.12,.85,up+.25*n.x))+vec3(1.,.93,.78)*(.17*smoothstep(.966,.971,h)+.30*smoothstep(.988,.991,h))-c*vec3(.20,.15,.07)*(1.-smoothstep(.40,.43,up+.42*dot(n,vec3(.840,.0,.485))))+vec3(.10,.15,.18)*edge;
  if(kind<2.5)return c*mix(vec3(.42,.34,.30),vec3(1.34,1.26,1.08),smoothstep(.25,.95,up+.30*n.x))+vec3(1.,.82,.48)*.75*smoothstep(.90,.985,h);
  return c*mix(.74,1.06,up)+vec3(.95,.72,.50)*.20*smoothstep(.86,.985,h); }
`,Da=.62;function Y5(e,[t,o],n,a){let{sin:s,cos:r}=Math,i=r(Da),m=s(Da),f=(d,u,l)=>{let x=t+d*i-l*m,v=o+d*m+l*i;return Ne(x,n(t,o)+u,v)},p=(d,u)=>{let l=Math.abs(d);return[.08*d*(1-.03*l),u+.034*(1-l**1.7)-.004*l]},c=e.mark().vertex;e.grid(1,12,(d,u)=>{let[l,x]=p(2*d-1,.01);e.point(f(l,x,(u-.5)*.205),Math.abs(d-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*d-1)))});for(let d of[-1,1])e.grid(1,12,(u,l)=>{let[x,v]=p(d*(2*u-1),.01-.0032*l);e.point(f(x,v,d*.1025),5003312,.85)}),e.grid(1,12,(u,l)=>{let[x,v]=p(.94*d*(2*u-1),.0068-.0062*l);e.point(f(x,Math.max(8e-4,v-.012*l*(1-(2*u-1)**2)),d*.0985),15917757,1-.22*l)}),e.grid(1,1,(u,l)=>{let x=d*(.36+.3*u),[v,E]=p(x,.0106);e.point(f(v,E,d*(l-.5)*.12),14267754,1)});for(let d=c;d<e.mark().vertex;d++)a[d]=[-1,0];e.grid(5,1,(d,u)=>e.point(f(.01+(d-.5)*.007+.02*u*u,.014*(1-u)+.002,.1+.055*u),11026479,1.05-.2*u))}function Z5(e,t,o,n,a){let{sin:s,cos:r}=Math,i=15785138,m=3693920,f=7619623,p=[[1e-4,.002,m],[.09,0,m],[.112,.006,m],[.117,.011,m],[.1185,.0125,i],[.133,.04,i],[.139,.074,i],[.139,.107,i],[.1345,.142,i],[.124,.172,i],[.108,.191,i],[.099,.1965,i],[.1025,.2,m],[.1035,.205,m],[.1005,.21,m],[.0985,.2112,i],[.062,.229,i],[.03,.2345,i],[0,.235,i]];t(p.length-1,32,(c,d,u,l)=>{let[x,v,E]=p[l],w=-c*Et;e.point(Ne(o+x*r(w),n+v,a+x*s(w)),E,.97+.06*r(w)+.03*s(2*w))}),e.tube(Ne(o,n+.228,a),Ne(o,n+.256,a),.015,.019,f),e.blob(o,n+.261,a,.035,.015,.035,f),t(12,12,(c,d)=>{let u=c*Et,l=.052-.032*d+.006*d**12;e.point(Ne(o-.091-.144*d+.69*l*s(u),n+.073+.13*d-.021*s(Et*d)+.73*l*s(u),a+l*r(u)),d>.95?m:i,.98+.04*s(u))}),e.tube(Ne(o-.235,n+.203,a),Ne(o-.237,n+.205,a),.019,.019,3944484),t(28,8,(c,d)=>{let u=Math.PI*d,l=-Et*c,x=d>.33&&d<.67,v=x?.0155:.0055;e.point(Ne(o+r(l)*v,n+.15+(.209+v*s(l))*s(u),a+(.132+v*s(l))*r(u)),x?f:m,.95+.12*s(l))});for(let c of[-1,1])e.tube(Ne(o,n+.15,a+c*.131),Ne(o,n+.15,a+c*.143),.0115,.0095,m,8,!1)}var{sin:_t,cos:jt,PI:To,min:r0,max:Sl,abs:yl}=Math,nn=To*2,ir=(e,t,o)=>new K(e,t,o),a0=(e,t,o)=>e+(t-e)*o,n0=3,wl=4,Q5=5,i2=6,bl=7,Ml={r:.24,rim:.375,lid:.05,stakes:28,rows:29},cr=e=>{let t=e/Ml.rim;return a0(.176,.214,t)+.064*_t(To*r0(1,t**.8))**.9-.006};function J5(e){let t=[],o=(m,f)=>{let p=0;for(let c=1.2;c<2.2;c+=.1)p=Sl(p,tn(m,f*c)*_t(c));return f*p};for(let[m,f,p,c]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([o(m,f),m,f,.5*(Ut(m*9)-.5),p,c]);for(let[m,f]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([m,ko+.03,.2,1,f,6]);let{f:n,r:a,halfF:s,halfR:r}=tt,i=.022;for(let[m,f,p]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(f===0?[n-s-i,a+m*r,1,.2,p,7]:f===1?[n+m*s,a-r-i,.2,1,p,7]:[n+m*s,a+r+i,.1,-1,p,6]);for(let[m,f]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*jt(m),e.creel.r+.205*_t(m),jt(m),_t(m),f,7]);return t}function eg(e,t=()=>e.creel.y){let o=ca(),n=e.log.pitch,a=ir(0,_t(n),jt(n)),s=ir(0,jt(n),-_t(n)),r=ir(0,e.log.axisY,0),i=(M,_,h)=>{let z=r.clone().addScaledVector(a,M).addScaledVector(s,h*jt(_));return z.x+=h*_t(_),[z.x,z.y,z.z]},m=e.creel,f=ir(jt(m.yaw),Math.tan(m.tiltF),_t(m.yaw)).normalize(),p=ir(-_t(m.yaw),Math.tan(m.tiltR),jt(m.yaw)).normalize(),c=p.clone().cross(f).normalize(),d=f.clone().cross(c).normalize(),u=d.clone().cross(c),l=(M,_,h)=>{let z=ir(m.f,m.y,m.r).addScaledVector(d,_*jt(M)).addScaledVector(c,h).addScaledVector(u,_*_t(M));return[z.x,z.y,z.z]},x=Math.atan2(-u.x*.85-u.z*-.3,-d.x*.85-d.z*-.3),v=M=>{Km(o,i,M),M&&(Xm(o,[.265,-.61],t),Ym(o,J5(e),t)),Zm(o,e,M);let{rim:_,stakes:h,rows:z}=Ml;o.id=0,o.net(M?6:3,M?28:12,(k,T)=>{let H=a0(.004,_,T);o.put(l(-k*nn,cr(H)-.0085,H),k,T,M?Q5:n0+.5)});let S=k=>_+.01+Ml.lid*(1-(k/.222)**2);if(!M)o.net(3,12,(k,T)=>{let H=.226*(1-T);o.put(l(-k*nn,H,S(H)),k,T,n0+.5)});else{let k=(_-.016)/z,T=2,H=2,N=(R,B,D,L,C,P)=>{o.id=R,o.net(T,L,(q,Y)=>{let j=q*nn,$=jt(To*(h*q+R)),ne=(Y-.5)*To,[X,oe,J,ae]=D,ce=P*$;o.put(l(-j,X(oe)+(J?ce+.0052*jt(ne):C*_t(ne)*.5),oe+(J?_t(ne)*C*.56:0)+(J?0:ce+.005*jt(ne))),q*X(oe)*nn,Y,n0+.49*(.5+.5*$))})};for(let R=0;R<z;R++)N(R,0,[cr,.01+k*(R+.5),1,0],h*H,k,.0042);for(let R=0;R<h;R++){let B=-R/h*nn;o.id=R,o.cord(Array.from({length:6},(D,L)=>{let C=.004+(_-.004)*L/5;return l(B,cr(C),C)}),.004,wl,4)}for(let[R,B,D,L]of[[cr(_)-.001,_+.001,.0068,15],[.224,_+.014,.0056,14]])for(let C=0;C<3;C++)o.id=40+C,o.cord(Array.from({length:57},(P,q)=>{let Y=q/56*nn,j=Y*L+C*nn/3;return l(-Y,R+D*.72*jt(j),B+D*.72*_t(j))}),D*.78,wl,3);for(let R=0;R<12;R++){let B=.216-R*.0172;o.id=60+R,o.net(2,h*H,(D,L)=>{let C=D*nn,P=jt(To*(h*D+R)),q=(L-.5)*To,Y=Sl(.002,B+_t(q)*.0098);o.put(l(C,Y,S(B)+.0034*P*r0(1,B/.06)+.0046*jt(q)+(B-Y)*.3),D*B*nn,L,n0+.49*(.5+.5*P))})}for(let R=0;R<2;R++)o.id=80+R,o.cord(Array.from({length:33},(B,D)=>{let L=D/32,C=.01+.056*_t(To*L)**.62,P=(L-.5)*.17,q=L*26+R*To,Y=x+To/2,j=.0052*jt(q),$=S(yl(P))-.008+C+.0052*_t(q);return l(Y+Math.atan2(j,P),Math.hypot(P,j),$)}),.0052,wl,5);let A=(R,B,D,L)=>{o.id=L;let C=R.length-1,P=0,q=R.map(Y=>ir(...Y));o.net(C,5,(Y,j,$,ne)=>{let X=q[r0(C,ne+1)].clone().sub(q[Sl(0,ne-1)]).normalize(),oe=ir(m.f,m.y+.2,m.r),J=q[ne].clone().sub(oe);J.addScaledVector(X,-J.dot(X)).normalize();let ae=X.clone().cross(J);!$&&ne&&(P+=q[ne].distanceTo(q[ne-1]));let[ce,re]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][$],ee=q[ne].clone().addScaledVector(ae,ce*B).addScaledVector(J,re);o.put([ee.x,ee.y,ee.z],P,ce,D)})},W=[];for(let R=0;R<=26;R++){let B=a0(-.222,.222,R/26);W.push(l(B<0?x+To:x,yl(B),S(yl(B))+.0105))}for(let R of[-.017,0,.02,.045,.073,.099,.121]){let B=_-R;W.push(l(x,cr(r0(B,_))+(R<.005?.015:.0118)+(R>.11?.003:0),B))}A(W,.0135,i2,0);{let R=_-.063,B=cr(R)+.015,D=.0205/B,L=[[-D,-.0125],[D,-.0125],[D,.0125],[-D,.0125],[-D,-.0125]];o.id=0,o.cord(L.map(([C,P])=>l(x+C,B,R+P)),.0021,bl,6),o.cord([[-D*.1,.0125],[0,0],[D*.05,-.014]].map(([C,P])=>l(x+C,B+.0022,R+P)),.0014,bl,5)}A(Array.from({length:41},(R,B)=>{let D=B/40,L=x+a0(-1.62,1.5,D),C=_-.017-.225*_t(To*D)**.75-.018*D;return l(L,cr(C)+.011+.006*_t(To*D),C)}),.0125,i2,1);for(let[R,B]of[[x-1.62,_-.017],[x+1.5,_-.035]])o.id=1,o.cord(Array.from({length:17},(D,L)=>{let C=L/16*nn;return l(R+jt(C)*.0165/.22,cr(B)+.0125,B+_t(C)*.0165)}),.0023,bl,6)}};v(!0);let E=o.index.length;v(!1);let w=o.mesh("","",null,"","").geometry,b=w.attributes.made,y=w.attributes.normal;for(let M=0;M<b.count;M++)b.getZ(M)>=Ss&&y.setXYZ(M,.46,.8,.39);let g=w.index.array;return{geometry:w,near:new ge(g.slice(0,E),1),far:new ge(g.slice(E),1)}}var tg=` if (made.z > ${ul-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function c2(e,t,o,n,a={value:0}){let{geometry:s,near:r,far:i}=eg(t,n),m=new lt({side:je,fog:!0});s.setIndex(r),m.name="log-and-creel",o(m);let f=m.onBeforeCompile,p=m.customProgramCacheKey.bind(m);m.onBeforeCompile=(d,u)=>{f.call(m,d,u),d.uniforms.uTuftTime=a,d.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+tg+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),d.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+og+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},m.customProgramCacheKey=()=>p()+"|log-and-creel";let c=new _e(s,m);return c.name="The log and the creel",c.position.set(e.x,0,e.z),c.castShadow=!0,c.receiveShadow=!1,c.userData.lod={near:r,far:i,on:"near"},c}var og=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${Qm}vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < 2.5 || kind > 7.5) return cwLog(p, n, m, kind, part, id, px, near);
  if (kind < 3.5) {
    if (part > .495) { float row = floor(p.y * 80.); return vec3(.330, .195, .085) * (.72 + .30 * cwHash(vec2(row, 1.))); }
    float front = part / .49, tone = cwHash(vec2(id, 3.)), along = m.x, fibre = cwNoise(vec2(along * 22. + id * 7., m.y * 9.)), fine = cwNoise(vec2(along * 90. + id, m.y * 26.)); bool stained = (id > 5.5 && id < 8.5) || (id > 21.5 && id < 24.5) || (id > 65.5 && id < 67.5);
    fibre = mix(fibre, cwCut(.50, fibre, px, 200.), near * .8); c = mix(vec3(.400, .235, .095), vec3(.590, .390, .180), tone * .6 + fibre * .4); if (stained) c = mix(vec3(.175, .080, .034), vec3(.270, .130, .055), tone * .5 + fibre * .5); c *= .90 + .20 * fine * near; float round_ = 1. - pow(abs(m.y * 2. - 1.), 2.6);
    front = mix(smoothstep(.06, .62, front), .46 * cwCut(.13, front + .10 * (fine - .5), px, 40.) + .54 * cwCut(.36, front + .16 * (fibre - .5), px, 40.), near); return c * mix(vec3(.34, .32, .38), vec3(1.06), front) * mix(.40, 1., mix(.72, round_, near)); }
  if (kind < 4.5) { float fibre = cwNoise(vec2(m.y * 40. + id * 5., m.x * 6.)); return mix(vec3(.300, .165, .066), vec3(.500, .315, .140), fibre * .6 + .4 * cwHash(vec2(id, 8.))) * (id > 39.5 ? 1. : .62); }
  if (kind < 5.5) return vec3(.050, .028, .014);
  if (kind < 6.5) { float e = abs(m.y), stitch = smoothstep(.10, .0, abs(e - .70) - .045) * step(.35, fract(m.x * 130.)); c = vec3(.210, .092, .036) * (.74 + .34 * cwNoise(p.xz * 260. + p.y * 190.) + .20 * cwNoise(vec2(m.x * 30., m.y * 3.))); c *= 1. - .40 * smoothstep(.86, 1., e); if (id < .5) for (int k = 0; k < 4; k++) c *= 1. - .85 * (1. - smoothstep(.0016, .0016 + px, length(vec2(m.x - .545 - .020 * float(k), m.y * .0135)))); return mix(c, vec3(.560, .420, .230), stitch * near * .8); }
  return mix(vec3(.330, .200, .060), vec3(.950, .700, .300), pow(clamp(dot(n, normalize(vec3(.84, .52, .30))) * .5 + .5, 0., 1.), 3.));
}
`;var ng=e=>.8*Math.min(1,5/Math.max(e,.1)),qe={x:42.45,z:-12.6},rn={x0:qe.x-4.5,x1:qe.x+9.5,z0:qe.z-12,z1:qe.z+12},s0=Co.log.len/2,It={f:.42,r:.32,w:.28},Ba={f:2.6,r:.15,w:.45},ks=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,rg=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${qe.x.toFixed(3)}, ${qe.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-s0).toFixed(3)}), vec2(0.0, ${s0.toFixed(3)})) - ${(Co.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${ks(Mn.creel)}), dKit = length(q - ${ks(Mn.kit)});
  float dPath = stationSeg(q, vec2(${It.f}, 0.0), vec2(${Ba.f}, ${Ba.r})) - ${Ba.w};
  vec2 rug = abs(q - ${ks(tt)}) - vec2(${tt.halfF}, ${tt.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${It.f}, ${-It.r}), vec2(${It.f}, ${It.r})) - ${It.w},
              min(dRug,min(dCreel - ${(Co.creel.w/2+.02).toFixed(3)}, dKit - ${(Co.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Lr=(e,t,o,n,a,s)=>{let r=a-o,i=s-n,m=Math.max(0,Math.min(1,((e-o)*r+(t-n)*i)/(r*r+i*i)));return Math.hypot(e-o-r*m,t-n-i*m)};function El(e,t){let o=e-qe.x,n=t-qe.z,a=Lr(o,n,0,-s0,0,s0)-Co.log.r-.04,s=Math.hypot(o-Mn.creel.f,n-Mn.creel.r),r=Math.hypot(o-Mn.kit.f,n-Mn.kit.r),i=Math.max(Math.abs(o-tt.f)-tt.halfF,Math.abs(n-tt.r)-tt.halfR),m=Lr(o,n,It.f,-It.r,It.f,It.r)-It.w;return{things:Math.min(a,s-Co.creel.w/2-.02,i),feet:m,edge:Math.min(a-.75,Lr(o,n,It.f,0,Ba.f,Ba.r)-Ba.w,s-.6,r-.8,i-.28,Lr(o,n,-2.55,.32,-.08,.58)-.24)}}function ag(e,t){let o=Lr(e,t,It.f,-It.r,It.f,It.r)-It.w,n=Lr(e,t,-.21,.55,2.3,-.09)-.18,a=Lr(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(o,n,a)+.08)/.5)))}var sg="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",l2="// STATION_ROOT_SCALE";function f2({scene:e,light:t,water:o=.02,time:n={value:0}}){let a=(g,M,_)=>new K(qe.x+g,M,qe.z+_),s=[],i=Math.ceil((rn.x1-rn.x0)/.5),m=Math.ceil((rn.z1-rn.z0)/.5),f=Array.from({length:i*m},()=>[]),p=(g,M)=>[Math.floor((g-rn.x0)/.5),Math.floor((M-rn.z0)/.5)];function c(g){let M=g.geometry.attributes.position,_=g.geometry.index;if(!M)return;g.updateWorldMatrix(!0,!1);let h=[new K,new K,new K],z=_?_.count:M.count;for(let S=0;S<z;S+=3){for(let L=0;L<3;L++)h[L].fromBufferAttribute(M,_?_.getX(S+L):S+L).applyMatrix4(g.matrixWorld);let k=Math.min(h[0].x,h[1].x,h[2].x),T=Math.max(h[0].x,h[1].x,h[2].x),H=Math.min(h[0].z,h[1].z,h[2].z),N=Math.max(h[0].z,h[1].z,h[2].z);if(T<rn.x0||k>rn.x1||N<rn.z0||H>rn.z1)continue;let A=s.length;s.push(h.map(L=>[L.x,L.y,L.z]));let[W,R]=p(k,H),[B,D]=p(T,N);for(let L=Math.max(0,W);L<=Math.min(i-1,B);L++)for(let C=Math.max(0,R);C<=Math.min(m-1,D);C++)f[C*i+L].push(A)}}function d(g,M,_=!1){let[h,z]=p(g,M);if(h<0||z<0||h>=i||z>=m)return _?o:null;let S=-1/0,k=1/0,T=o;for(let H of f[z*i+h]){let[N,A,W]=s[H],R=(A[2]-W[2])*(N[0]-W[0])+(W[0]-A[0])*(N[2]-W[2]);if(Math.abs(R)>1e-12){let B=((A[2]-W[2])*(g-W[0])+(W[0]-A[0])*(M-W[2]))/R,D=((W[2]-N[2])*(g-W[0])+(N[0]-W[0])*(M-W[2]))/R,L=1-B-D;B>=-1e-6&&D>=-1e-6&&L>=-1e-6&&(S=Math.max(S,B*N[1]+D*A[1]+L*W[1]))}if(_)for(let B of s[H]){let D=(B[0]-g)**2+(B[2]-M)**2;D<k&&(k=D,T=B[1])}}return S>-1/0?S:_?T:null}let u=(g,M)=>d(g,M,!0),l=(g,M=16777215)=>{let _=new lt({map:g,color:M,side:je,fog:!0});return t(_),_},x=(g,M)=>{let _=[],h=[],z=[],S=[],k=new K,T=new Mf;for(let W of M)W.updateMatrixWorld(!0),W.traverse(R=>{if(!R.isMesh)return;let{position:B,normal:D,color:L}=R.geometry.attributes,C=_.length/3,P=R.material.color;T.getNormalMatrix(R.matrixWorld);for(let q=0;q<B.count;q++)_.push(...k.fromBufferAttribute(B,q).applyMatrix4(R.matrixWorld)),h.push(...k.fromBufferAttribute(D,q).applyMatrix3(T).normalize()),z.push(P.r*(L?L.getX(q):1),P.g*(L?L.getY(q):1),P.b*(L?L.getZ(q):1));for(let q of R.geometry.index.array)S.push(C+q);R.geometry.dispose()});let H=new Oe;H.setIndex(S),H.setAttribute("position",new Ve(_,3)),H.setAttribute("normal",new Ve(h,3)),H.setAttribute("color",new Ve(z,3));let N=l(null);N.vertexColors=!0;let A=new _e(H,N);return A.name=g,A},v=new wn;v.name="fishing_station";async function E(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let g=zu((R,B)=>u(qe.x+R,qe.z+B),o);v.add(y.seat=c2(qe,g,t,(R,B)=>u(qe.x+R,qe.z+B),n));let M=Au(y.finish);M.draw((R,B)=>{let D=g.rod.at(R);return B.set(qe.x+D.f,D.y,qe.z+D.r)});let _=[[.1,.03],...ku.map(R=>[R,Tu(R)+.004])].map(([R,B])=>{let D=g.rod.at(R);return a(D.f,D.y-B,D.r)}),h=new Bf(new Oe().setFromPoints([..._,...g.line.pts.map(R=>a(R.f,R.y,R.r))]),new Df({color:15920868,transparent:!0,opacity:.8,fog:!0})),z=a(g.line.pts[0].f,g.line.pts[0].y,g.line.pts[0].r),S=new K;h.onBeforeRender=(R,B,D)=>{h.material.opacity=ng(S.setFromMatrixPosition(D.matrixWorld).distanceTo(z))};let k=new _e(_u(12),new lt({color:16777215})),T=g.line.pts[1];k.scale.setScalar(Rc),k.position.copy(a(T.f,T.y-Eu*Rc,T.r));let H=M.group.children[0];M.group.remove(H);let N=x("rod_fittings",[M.group,k]);for(let R of[H,N])R.castShadow=!0;H.frustumCulled=!0,v.add(H,N,h),y.resting=[H,N,h];let A=[],W=[];for(let R of s){let B=R.map(D=>ag(D[0]-qe.x,D[2]-qe.z));if(!(Math.max(...B)<.01&&!R.some(D=>Math.abs(D[0]-qe.x)<2.2&&Math.abs(D[2]-qe.z)<2.1)))for(let D=0;D<3;D++)A.push(R[D][0],R[D][1]+.012,R[D][2]),W.push(B[D])}if(A.length){let R=new Oe;R.setAttribute("position",new Ve(A,3)),R.setAttribute("aWorn",new Ve(W,1)),R.computeVertexNormals();let B=new lt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(B);let D=B.onBeforeCompile,L=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(P,q)=>{D.call(B,P,q),P.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),P.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+P.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${qe.x},${qe.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${ks(tt)}) - vec2(${tt.halfF},${tt.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${ks(Mn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},B.customProgramCacheKey=()=>L()+"|worn";let C=new _e(R,B);C.renderOrder=1,v.add(C)}return y.picnic=s2(qe,u,g,t),v.add(y.picnic),e.add(v),y.picnic.updateWorldMatrix(!0,!1),y.layout=g,console.info(`station: seat ${g.seat.y.toFixed(2)} m (${(g.seat.y-u(qe.x,qe.z)).toFixed(2)} over the turf), log pitched ${(g.log.pitch*57.3).toFixed(1)} deg, net at ${(g.net.up*57.3).toFixed(0)} deg, rod ${(g.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),g}function w(g,M=()=>null){let _=0,h=(z,S)=>{if(!z||z.userData.station)return;z.userData.station=!0;let k=z.onBeforeCompile,T=z.customProgramCacheKey.bind(z);z.onBeforeCompile=(H,N)=>{k.call(z,H,N);for(let[A,W]of S){if(!H.vertexShader.includes(A)){console.warn("station: meadow anchor missing in",z.name||z.type,A);continue}H.vertexShader=H.vertexShader.replace(A,A+W)}H.vertexShader=rg+H.vertexShader,S[0][0]===l2&&H.fragmentShader?.includes("vEntryRest")&&(H.fragmentShader=H.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${qe.x}, ${qe.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},z.customProgramCacheKey=()=>T()+"|station",z.needsUpdate=!0,_++};return g.traverse(z=>{if(!z.isMesh)return;let S=z.material?.name||"";if(/blade/i.test(S))for(let k of[z.material,M(z.material)])h(k,[[l2,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[sg," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]])}),_}let y={finish:{material:g=>new lt({...g,fog:!0}),light:t},sampleGround:c,build:E,clearMeadow:w,ground:u,turfAt:d,group:v,layout:null,resting:[],SEAT:qe,footprint:{...qe,rug:tt,creel:Mn.creel}};return y}var u2=`
#define _leaf_pivot (treeRow(3).xyz)
#define _leaf_axis (vec3(treeRow(3).w, treeRow(4).xy))
#define _leaf_seed (treeRow(4).z)
mat3 leafAxisRotation(vec3 axis,float angle) {
 float c=cos(angle),s=sin(angle),t=1.0-c;
 float x=axis.x,y=axis.y,z=axis.z;
 return mat3(t*x*x+c,t*x*y+s*z,t*x*z-s*y,
             t*x*y-s*z,t*y*y+c,t*y*z+s*x,
             t*x*z+s*y,t*y*z-s*x,t*z*z+c);
}
mat3 leafMotion() {
 float seed=_leaf_seed;
 vec3 vein=normalize(_leaf_axis+vec3(1e-8));
 vec3 crossAxis=normalize(cross(vein,abs(vein.y)<.9?vec3(0,1,0):vec3(1,0,0)));
  float phase=dot(_sroot,vec3(2.9,1.7,2.3))+seed*1.6;
  float rate=1.7+1.4*fract(dot(_sroot,vec3(.37,.61,.23)));
  float gust=.62+.38*wnoise(_leaf_pivot.xz*.43+vec2(uWt*.32,-uWt*.11));
 float crest=treeGust(_leaf_pivot,0.), free=fract(seed*61.7);
 float amplitude=min(.22,max(0.0,uFlutter)*.050)*gust*(.30+.70*free)*(.45+1.1*crest);
 float flutter=sin(uWt*rate+phase)*.65+sin(uWt*(rate*1.731)+phase*.37)*.35;
 float twist=sin(uWt*(1.3+1.7*fract(seed*93.1))+phase*1.31)*.8
            +sin(uWt*3.7+phase*2.9)*.2;

 vec3 down=cross(vein,vec3(uGustDir.x,.10,uGustDir.y)); float reach=length(down);
 float stream=crest*reach*(.12+.24*free), roll=crest*(.10+.62*smoothstep(.72,.97,free))*(fract(seed*7.7)<.5?-1.:1.);
 return leafAxisRotation(down/max(reach,1e-4),stream)*leafAxisRotation(crossAxis,amplitude*flutter)*leafAxisRotation(vein,amplitude*.65*twist+roll);
}
`;var{sin:d2,cos:_l,tan:ig,abs:cg,min:i0,max:lg}=Math,st=(e,t,o)=>new K(e,t,o),Wa=.3176,c0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),m2=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Dn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},lr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},zt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Bn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},fg=90,ug=tr;function p2(e=st(1,1,1),t=!1,o=()=>zt.foot){let{piece:n,bolt:a,mesh:s}=ua(e,t,fg),r=st(1,0,0),i=st(0,_l(Wa),-d2(Wa));c0.forEach((c,d)=>n(1+d,st(-c.l+.004*d,c.y,c.z),st(c.l-.003*d,c.y,c.z),st(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(u,l,x,v)=>{let E=v>.3?d<2:v<-.3?d>0:!1,w=(l+c.t)/(2*c.t);return(E?1-.72*i0(1,w*1.8):1)*(l>0?.72:1)}})),m2.forEach((c,d)=>n(4+d,st(-c.l,c.y,c.z),st(c.l,c.y,c.z),i,c.w,c.t,{r:.014,rows:d?26:46,dark:(u,l,x,v)=>v<-.3&&d<2?.62:v>.3&&d>0?.8:1}));for(let c of[-1,1]){let d=ig(Wa),u=l=>st(c*Dn.x,l,Dn.z0-d*1.013*l);n(c>0?7:8,u(Dn.y[0]),u(Dn.y[1]),r,Dn.w,Dn.t,{rows:14,r:.013,dark:(l,x,v,E,w)=>((Dn.y[0]+Dn.y[1])/2+v*_l(Wa)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),n(c>0?9:10,st(c*lr.x,lr.y,lr.z[0]),st(c*lr.x,lr.y,lr.z[1]),r,lr.w,lr.t,{rows:8,dark:()=>.62}),zt.z.forEach(([l,x],v)=>{let E=g=>st(c*zt.x,g,l+x*(zt.from-g)),w=()=>{let g=zt.foot;for(let M=0;M<4;M++)g=lg(zt.foot-.6,i0(zt.foot,o(c*zt.x,l+x*(zt.from-g))-.05));return g},b=w(),y=E(zt.top).distanceTo(E(b))/2;n(11+v*2+(c>0?0:1),E(zt.top),E(b),r,zt.w,zt.t,{rows:8,r:.013,dark:(g,M,_)=>.66+.34*i0(1,(_+y)/.1)})}),n(c>0?15:16,st(c*Bn.x,Bn.y,Bn.z[0]),st(c*Bn.x,Bn.y,Bn.z[1]),r,Bn.w,Bn.t,{rows:7,r:.01,caps:[0,0],dark:(l,x,v)=>.7+.3*i0(1,(.2875-cg(v)-.055)/.05)})}let m=0,f=st(0,d2(Wa),_l(Wa));for(let c of[-1,1]){for(let[d,u]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let l of u)a(st(c*(.872+.006*ug(m)),c0[d].y+c0[d].t-4e-4,c0[d].z+l),st(0,1,0),m++);m2.forEach((d,u)=>{for(let l of u<2?[-.055,.055]:[0])a(st(c*Dn.x,d.y,d.z).addScaledVector(i,l).addScaledVector(f,d.t-4e-4),f,m++)});for(let d of[-.288])for(let[u,l]of zt.z)a(st(c*(zt.x+zt.w-4e-4),d,u+l*(zt.from-d)),st(c,0,0),m++);for(let d of[-.119,.426])a(st(c*(zt.x+zt.w-4e-4),Bn.y,d),st(c,0,0),m++)}let p=s();return p.computeBoundingSphere(),p.boundingBox=new Ze(st(-1.081,-.841,-.567),st(1.08,.839,.564)).applyMatrix4(new Ee().makeScale(1/e.x,1/e.y,1/e.z)),p}var h2=da+`

float bnCut(float at,float v){ float w=max(fwidth(v)*.75,.006); return smoothstep(at-w,at+w,v); }
vec3 benchOak(vec4 o,vec4 h,vec3 n,float sun){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px);
  if(id>89.5){
    float rust=smoothstep(.42,.70,bnNoise(vec2(cos(o.z),sin(o.z))*o.y*160.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.112,.118,.118),vec3(.120,.062,.028),.60*rust); c*=.62+.62*smoothstep(-.1,1.,dot(n,normalize(vec3(.45,.80,.35)))); return c*(1.-.70*rim);
  }
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),arris=max(h.x-abs(o.y),h.y-abs(o.z)); arris=min(arris,max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));

  vec2 heart=h.xy*vec2((own.x-.5)*2.2,own.y>.5?1.3+own.x:-1.3-own.x),q=o.yz-heart-.014*vec2(bnNoise(vec2(o.x*1.9+id,1.))-.5,bnNoise(vec2(o.x*1.6,id+4.))-.5);
  float r=length(q),space=.0125+.0050*own.y,turn=r/space+1.1*bnNoise(vec2(r*55.,id*3.))+.5*bnNoise(vec2(o.x*2.3,r*30.+id)),ring=pow(.5+.5*sin(6.2832*turn),2.2)*(1.-smoothstep(.30,.95,fwidth(turn)));
  float s=o.y+o.z*1.37+id*.37,coarse=smoothstep(.20,.80,bnNoise(vec2(o.x*2.6+id*5.,s*33.))),fibre=bnNoise(vec2(o.x*8.5,s*135.)),broad=bnNoise(vec2(o.x*1.1+id*2.,s*13.)); coarse=mix(coarse,.5,end); fibre=mix(fibre,bnNoise(o.yz*340.+id),end); broad=mix(broad,.6,end);


  float pull=.62*bnNoise(vec2(o.x*1.25+id*5.,s*27.))+.38*bnNoise(vec2(o.x*3.3+id*2.,s*74.)),joint=.7*bnNoise(vec2(o.x*1.1+id*7.,s*46.))+.3*bnNoise(vec2(o.x*4.7,s*19.+id)),close=1.-smoothstep(.0020,.0070,length(fwidth(o.yz))),grain=.5+.5*sin(6.2832*turn);
  float laid=mix(mix(.50,.96,bnCut(.42,pull)),1.52,bnCut(.60,pull)); laid*=1.-.58*bnCut(.71,joint);
  float cutEnd=mix(mix(.74,1.04,bnCut(.34,grain)),1.26,bnCut(.80,grain)*bnCut(.45,bnNoise(o.yz*38.+id))); laid=mix(laid,cutEnd,end);
  vec3 c=mix(vec3(.098,.0600,.0325),vec3(.152,.0920,.0400),sun),drawn=c*laid*mix(.76,.90,end)*mix(vec3(.90,.97,1.12),vec3(1.05,1.,.92),bnCut(.41,pull));
  c*=.66+.36*coarse+.34*broad; c*=1.+near*.26*(fibre-.5); c*=1.-.26*ring*(1.-.4*end)-.05; c*=1.-.30*(1.-end)*(1.-smoothstep(.26,.34,.7*bnNoise(vec2(o.x*1.9+id*2.,s*24.))+.3*bnNoise(vec2(o.x*4.1,s*57.+id))));
  float stroke=.62*bnNoise(vec2(o.x*1.5+id*3.,s*52.))+.38*bnNoise(vec2(o.x*3.4+id,s*117.)),ss=.02+px*9.; stroke=mix(smoothstep(.56-ss,.56+ss,stroke)-.8*(1.-smoothstep(.36-ss,.36+ss,stroke)),0.,end); c*=1.+near*.20*stroke;
  c=mix(c,c*vec3(1.16,.96,.78),smoothstep(.45,.85,bnNoise(vec2(o.x*.9+id*3.,s*7.))));
  c=mix(c,drawn,close);

  float lane=s*31.+.45*bnNoise(vec2(o.x*3.1,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),at=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.34*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-at));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/31.,w=.0017*gone; c*=1.-.80*step(.66,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.12; float a=atan(q.y,q.x); for(int k=0;k<5;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=.0014*smoothstep(.0,.05,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.70*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.35,bnNoise(vec2(r*17.,f*9.+id))); } e*=.80+.34*bnNoise(o.yz*210.+id); c=mix(c,mix(e,drawn*min(vec3(1.),e/max(c*1.12,vec3(.0001))),close*.75),end); }

  float open=smoothstep(.30,.85,n.y),silver=mix(smoothstep(.40,.76,fibre*.5+coarse*.5),.85*bnCut(.52,.6*pull+.4*bnNoise(vec2(o.x*1.7+id,s*49.))),close)*(.26+.50*open)*(1.-.45*close);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.42,1.34,1.22),silver*.62);
  float rub=1.-smoothstep(.0035,.0130+.011*bnNoise(vec2(o.x*13.,s*9.+id)),arris),bare=.30+.70*smoothstep(.20,.80,bnNoise(vec2(o.x*4.5+id*9.,s*4.))+.10*(coarse-.5));
  c=mix(c,vec3(.318,.222,.108)*(.72+.40*coarse+.24*(fibre-.5)),rub*bare*mix(.84,.84*bnCut(.42,rub*bare+.25*(pull-.5)),close));
  
  float low=smoothstep(-.60,-1.02,(id>10.5&&id<14.5)?-.23-(o.x+h.z)*.92:0.),moss=smoothstep(.46,.72,bnNoise(vec2(o.x*21.,s*17.))*.6+bnNoise(vec2(o.x*70.,s*61.))*.4+.22*low+.10*(1.-h.w));
  c=mix(c,vec3(.090,.098,.030)*(.7+.6*fibre),moss*(.10+.52*low+.30*(1.-h.w)));
  return c*mix(.34,1.,smoothstep(.2,1.,h.w));
}


float benchEdge(vec4 o,vec4 h){
  float id=floor(o.w+.5); if(id>16.5||h.w<.5)return 0.;
  float px=length(fwidth(o.xyz)),w=max(.0095,px*.62),top=id<3.5?h.y+o.z:id<6.5?h.x-o.y:9.,side=id<6.5?h.z-o.x:h.x-o.y;
  if(id>6.5&&id<8.5&&o.z<.02)side=9.;
  float broken=.35+.65*smoothstep(.20,.80,bnNoise(vec2(o.x*3.1+id*7.,id*3.1+o.y*4.))),far=smoothstep(.004,.030,px);
  float v=id<6.5?w:min(w,h.x*.62);
  return max(1.-smoothstep(w*.45,w,top),.85*(1.-smoothstep(v*.45,v,side)))*mix(broken*(1.-smoothstep(.006,.019,min(max(h.x-abs(o.y),h.y-abs(o.z)),max(h.z-abs(o.x),min(h.x-abs(o.y),h.y-abs(o.z)))))),.68,far);
}
`;function v2(e,t,o,n,a){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+h2+n+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Hr,sin:l0,cos:x2,pow:g2,max:Na}=Math;function w2(e){let t=0;for(let o=0;o<e.count;o++){if(Hr(e.getY(o))>.002)continue;let n=e.getX(o),a=e.getZ(o),s=gt.x[n<0?0:1],r=gt.z[a<0?0:1];Hr(n-s)>.17||Hr(a-r)>.13||(e.setX(o,s+(n<0?.082:-.082)),e.setZ(o,r+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var b2={reach:.215,drop:.046},dg=(e,t)=>Na(0,1+(e*.83+t*1.17)/b2.reach);function S2(e,t,o){let r=[],i=[];function m(u,l,x,v,E){let w=u*e*.5,b=l*o*.5,y=Hr(w),g=Hr(b),M=.082,_=Na(0,y-e*.5+M),h=Na(0,g-o*.5+M),z=1-M/Na(M,Math.sqrt(_*_+h*h)),S=Math.exp(-10*(w-.034)*(w-.034)),k=g2(Na(0,l),6),T=(L,C)=>Na(0,1-Hr(w-L)/C),H=k*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),N=.0016*l0(17*w+7*b)+.0012*l0(4*w-22*b+.7),A=g2(Hr(u),6),W=t*.5-v+N-.007*S-.003*k-H*E-b2.drop*dg(w-e*.5,b-o*.5)*(v<.1?1:0),R=.001*x2(32*w+3*b)+.001*l0(12*w+7*b),B=w-u*(x+_*z)-u*A*(.006+.003*x2(14*b)+.001*l0(19*b+W*74)),D=b-l*(x+h*z)-k*(.006+.01*S+R+H*E*.69);return r.push(B,W,D),r.length/3-1}for(let u=0;u<=16;u++)for(let l=0;l<=36;l++){let x=m(2*l/36-1,2*u/16-1,.034,0,0);!l||!u||(l===1&&u===1||l===36&&u===16?i.push(x-37-1,x-1,x,x-37-1,x,x-37):i.push(x-37-1,x-1,x-37,x-37,x-1,x))}let f=[];for(let u=0;u<36;u++)f.push(u);for(let u=0;u<16;u++)f.push(u*37+36);for(let u=36;u>0;u--)f.push(592+u);for(let u=16;u>0;u--)f.push(u*37);let p=f;for(let[u,l,x]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let v=f.map(E=>m(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,u,l,x));for(let E=0;E<v.length;E++){let w=(E+1)%v.length;i.push(p[E],p[w],v[E],p[w],v[w],v[E])}p=v}let c=m(0,0,0,t,0);for(let u=0;u<p.length;u++)i.push(p[u],p[(u+1)%p.length],c);let d=new Oe;return d.setAttribute("position",new Ve(r,3)),d.setIndex(i),d.computeVertexNormals(),d}var y2=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(o=>{let n=String(o);return/\./.test(n)?n:n+"."}).join(",")})`).join(",")})`,mg=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],pg=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function M2(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=n=>{t(n),n.vertexShader=`varying vec3 vStone;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),n.uniforms.uWoodTile=ut,n.fragmentShader=qt+`varying vec3 vStone;

      float cutPlane(vec2 p,vec3 at[8],float px){
        float a=9.,b=9.; vec3 s=at[0],t=at[0];
        for(int i=0;i<8;i++){ vec2 e=p-at[i].xy; float d=dot(e,e)+.05*at[i].z; if(d<a){ b=a; t=s; a=d; s=at[i]; } else if(d<b){ b=d; t=at[i]; } }
        float in_=(b-a)/(2.*max(length(s.xy-t.xy),.05)); return mix(s.z,t.z,.5-.5*smoothstep(0.,max(.0016,1.3*px),in_));
      }

      vec2 chips(vec2 p){ vec2 c=floor(p),f=fract(p); float a=9.,b=9.,tone=.5; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)), h=fract(sin(vec2(dot(c+g,vec2(127.1,311.7)),dot(c+g,vec2(269.5,183.3))))*43758.5453); vec2 e=g+.12+.76*h-f; float d=abs(e.x)*.72+abs(e.y)*.72+.45*dot(e,e); if(d<a){ b=a; a=d; tone=fract(h.x*7.13+h.y*3.71); } else if(d<b) b=d; }
        return vec2(tone,b-a); }
      float drawn(float d,float px){ float w=max(.0012,.8*px); return smoothstep(-w,w,d); }
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 p=vStone-vec3(2.229,.075,1.014);
        float px=max(length(dFdx(vStone)),length(dFdy(vStone))), front=drawn(-p.y-.024-.006*sin(p.x*9.),px);

        vec2 on_=vec2(p.x+.12*p.z,1.25*p.z-.10*p.x), down_=vec2(p.x-.45*p.y,1.1*p.y+.30*p.x+.6), gx=mix(dFdx(on_),dFdx(down_),step(.5,front)), gy=mix(dFdy(on_),dFdy(down_),step(.5,front));
        vec4 t=textureGrad(uWoodTile,(front>.5?down_:on_)/1.35+.17,clamp(gx,-px,px)/1.35,clamp(gy,-px,px)/1.35);
        float fine_=1.-smoothstep(.0012,.0050,px), hair=(t.a-.5)*fine_, k=px/.040; vec3 f=t.rgb+.20*hair;
        vec2 torn=.050*(t.rg-.5)+.012*hair;
        float body=woodCoat(f.r,k,.52), deep=woodCoat(f.g,k,.34), dry=woodCoat(f.b,k,.22);
        const vec3 TREAD[8]=${y2(mg)}, FRONT[8]=${y2(pg)};
        float top_=cutPlane(p.xz+torn,TREAD,px), side_=cutPlane(p.xy+torn,FRONT,px);

        vec3 tread=mix(vec3(.425,.368,.318),vec3(.560,.484,.376),drawn(top_-.55,.0));
        vec2 h=(p.xz-vec2(.010,.085))/vec2(.560,.205); float bowl=1.-length(h)+.9*torn.x+.7*torn.y;
        float kept=smoothstep(.30,.62,t.g+.35*sin(4.*h.x+1.3)+.2), in_=mix(smoothstep(-.10,.34,bowl),drawn(bowl*.2,px),kept), rim=kept*in_*drawn(.030-bowl*.2,px), side_of=dot(normalize(h+1e-4),vec2(.42,.91));
        tread=mix(tread,mix(vec3(.560,.486,.380),vec3(.640,.558,.432),body),in_*.58);
        tread*=mix(vec3(1.),side_of>0.?vec3(.84,.83,.89):vec3(1.09,1.08,1.04),rim*smoothstep(.10,.55,abs(side_of)));
        tread*=mix(vec3(1.),vec3(.915,.915,.945),deep*(1.-.8*in_))*mix(vec3(1.),vec3(1.10,1.09,1.05),dry);

        vec3 riser=mix(mix(vec3(.178,.152,.188),vec3(.232,.198,.222),drawn(side_-.32,.0)),mix(vec3(.292,.248,.252),vec3(.362,.306,.286),drawn(side_-.76,.0)),drawn(side_-.52,.0));
        riser*=mix(vec3(1.),vec3(.86,.86,.93),deep)*mix(vec3(1.),vec3(1.12,1.10,1.06),dry);
        vec3 stone=mix(tread,riser,front);

        { vec2 q_=(front>.5?vec2(p.x+.4*p.y,1.35*p.y):vec2(p.x+.25*p.z,1.45*p.z-.2*p.x))+.35*torn; vec2 big=chips(q_*vec2(9.5,12.)+3.), small=chips(q_*vec2(23.,31.)+11.);
          float hold=1.-smoothstep(.004,.016,px), keep=mix(mix(.34,.10,in_),1.,front), w1=px*13., w2=px*32.;
          vec3 k1=big.x<.24?vec3(.80,.82,.93):big.x<.44?vec3(.90,.83,.76):big.x>.84?vec3(1.15,1.13,1.08):vec3(1.), k2=small.x<.20?vec3(.86,.87,.95):small.x>.86?vec3(1.13,1.12,1.07):small.x>.74?vec3(.95,.89,.83):vec3(1.);
          stone*=mix(vec3(1.),k1,hold*keep*smoothstep(-.01,.03+w1,big.y))*mix(vec3(1.),k2,(1.-smoothstep(.0025,.008,px))*keep*smoothstep(-.02,.05+w2,small.y)); }

        float lip=min(max(p.z-.262-.5*torn.y,abs(p.x)-.655),.022-.018*t.g+p.y)+.008*(t.b-.4); stone=mix(stone,vec3(.690,.606,.474)*(.92+.12*body),drawn(lip,px)*(.30+.60*drawn(f.r-.46,.02))*step(-.20,p.z));
        float gone=dot(p.xz-vec2(.7,.31),vec2(.83,1.17))+.215+.35*torn.x; float knock=drawn(gone*.7,px)*drawn(.072+p.y+.5*torn.y,px);
        stone=mix(stone,mix(vec3(.470,.392,.330),vec3(.610,.520,.420),drawn(gone-.095+.8*torn.y,px)),knock); stone*=1.-.34*drawn(.0045-abs(gone*.7),px)*drawn(.072+p.y,px)*fine_;

        float line=p.x+.481*p.z+.321+.009*sin(p.z*29.)+.30*torn.x, wide=.0016+.0022*t.b;
        stone*=1.-.55*smoothstep(.009,.183,p.z)*(1.-smoothstep(wide,wide+max(.0014,px),abs(line)))*min(1.,wide/px);

        float wet=-p.y-.088+.60*torn.x+.018*sin(p.x*7.+1.); stone=mix(stone,stone*vec3(.56,.57,.66),drawn(wet,px)*front);
        float moss=max(-p.y-.127+.012*sin(p.x*11.)+.10*(t.b-.42)+.05*(t.g-.5),.012-abs(p.z+.292+.4*torn.x)-.030*(1.-smoothstep(.25,.62,abs(p.x+.05)))+.030*(t.g-.35));
        stone=mix(stone,mix(vec3(.052,.078,.034),vec3(.125,.155,.050),drawn(t.a+.5*t.b-.72,.03)),drawn(moss,px)*.90);
        stone*=1.-.42*(1.-smoothstep(-.300,-.215,p.z));
        stone*=1.+.13*hair;
        diffuseColor.rgb=stone;
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var E2=`
vec3 stepOak(vec3 p,vec3 c) {
  float x=p.x-1.466, a=abs(x);
  bool high=p.y>.138||p.z> -8.101;
  float top=high?.25:.135;
  float y=top-p.y;
  float pitch=high?.18:.19666;
  float depth=-p.z-(high?7.67:8.1);
  float board=clamp(floor(depth/pitch),0.,2.);
  float across=depth-pitch*(board+.5);
  float gap=pitch*.5-abs(across);
  float end=(high?.757:.918)-a;
  float i=board+(high?4.:0.);


  float rim=smoothstep(.002,.011,y);
  vec2 paper=vec2(x,across+sign(across)*y*rim)+i*vec2(.305,.219);
  float endFace=smoothstep(-.005,.005,.006-end);
  float apron=smoothstep(.048,.057,y);
  vec2 section=vec2(p.z,y)+.12*i;
  paper=mix(paper,vec2(x,y-.25),apron);
  paper=mix(paper,section,endFace);
  vec3 grain=texture2D(uTimber,paper*vec2(.583,1.48)).rgb;
  vec3 split=texture2D(uTimber,paper*vec2(1.6,3.36)).rgb;
  float knots=smoothstep(.19,.295,grain.r);
  float wear=(1.-smoothstep(.17,.605,a+.063*split.b))*(1.-rim);
  float k=.792+1.043*(grain.r-.417)+.63*(split.r-.46)-.437*grain.g-.19*split.g;
  vec3 timber=mix(vec3(.184,.099,.051),vec3(.218,.153,.095),.53+.42*sin(7.7*i));
  timber*=vec3(.91,.938,1.)*k*(.75+.25*knots);
  vec3 oak=timber+.23*c;
  vec4 water=texture2D(uGardenBrush,paper*vec2(1.23,1.97));
  float frost=smoothstep(.54,.82,water.r+.114*grain.g);
  oak*=.89+.21*water.g;
  oak=mix(oak,oak*vec3(.79,.905,1.21)+vec3(.039,.04,.038),.69*frost);
  oak+=vec3(.04,.026,.017)*water.b;
  oak=mix(oak,oak*1.14+vec3(.061,.051,.03),wear);
  float seam=(1.-smoothstep(.001,.009,gap))*(1.-rim);
  float bright=(1.-smoothstep(.0,.005,abs(gap-.012)))*(1.-rim);
  float front=1.-smoothstep(.008,.021,pitch*.5-across);
  float polish=.55+.68*split.b-.21*grain.g;
  oak*=1.-.64*seam-.29*rim;
  oak+=vec3(.098,.077,.04)*(bright+.53*front)*polish;
  if(endFace>.01){
    vec2 q=vec2(across+.096*cos(i),y+.112+.042*sin(i));
    float rings=sin(431.*length(q)+3.*split.r);
    vec3 cut=vec3(.26,.168,.092)*(.59+.59*split.r+.23*rings);
    oak=mix(oak,cut*(.84-.31*rim),endFace);
  }
  float boundary=1.-smoothstep(.001,.008,gap);
  oak*=1.-.54*boundary*(1.-apron);
  float pins=length(vec2(end-.064,across-.021*cos(12.*i)));
  float polishPin=(1.-smoothstep(.004,.008,pins))*(1.-rim);
  float seat=1.-smoothstep(.007,.018,pins);
  vec3 tack=vec3(.108,.068,.027)+vec3(.49,.322,.15)*smoothstep(-.004,.004,across-.021*cos(12.*i));
  oak=mix(oak*(1.-.69*seat),tack,polishPin);

  float crown=.46+.39*smoothstep(.054,.099,y);
  vec3 skirt=mix(vec3(.144,.079,.047),vec3(.096,.065,.048),split.b);
  oak=mix(oak,skirt*(.61+.92*grain.r-.54*grain.g+.047*water.r)*crown,apron);
  float dry=smoothstep(-.018,.123,p.y+.039*(grain.r-.5));
  float stop=high?abs(p.z+7.805):length(max(vec2(a-.733,-p.z-8.202),vec2(0.)));

  vec2 boot=max(abs(vec2(p.x-.665,p.z+8.385))-vec2(.070,.105),vec2(0.));
  if(!high)oak*=1.-.62*(1.-smoothstep(.004,.075,length(boot)))*(1.-apron);
  return oak*(.34+.66*dry)*(.35+.65*smoothstep(.0,.126,stop));
}`;var hg=`
float woHash(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float woNoise(vec2 p){ vec2 i=floor(p),u=fract(p); u=u*u*(3.-2.*u); return mix(mix(woHash(i),woHash(i+vec2(1.,0.)),u.x),mix(woHash(i+vec2(0.,1.)),woHash(i+1.),u.x),u.y); }
vec3 wornOak(vec3 crisp,vec3 soft,vec2 uv,vec3 p,vec3 n){
  float px=length(fwidth(p)), near=1.-smoothstep(.003,.014,px);
  vec3 c=mix(soft,crisp,.34);

  bool box=p.x>3.62&&p.x<5.72&&p.y>.50&&p.y<1.115&&p.z<-7.766, knee=box&&p.y<.82; float seam=0.;
  if(box){
    float cut=knee?floor(p.x*2.)*.37:step(.957,p.y)*.61+step(1.080,p.y)*.23; uv=(knee?vec2(p.y-.55*p.z,p.x+.35*p.z):vec2(p.x+cut*7.,p.y+.8*p.z))/3.+cut;
    c=mix(vec3(.072,.041,.025),mix(soft,crisp,.12),knee?0.:.55);
    float fine=1.-smoothstep(.0008,.0030,px), pore=woNoise(vec2(uv.x*96.,uv.y*2700.)), ring=woNoise(vec2(uv.x*7.,uv.y*330.+2.*woNoise(uv*vec2(9.,24.))));
    c*=(.86+.30*ring)*(1.-.42*fine*smoothstep(.60,.86,pore));
    if(!knee){ float d=abs(p.y-.957); seam=1.-smoothstep(.0012,.0026+px,d); c*=1.+.30*fine*(1.-smoothstep(.001,.004,abs(p.y-.9525))); }
  }
  float wash=woNoise(uv*vec2(5.,21.)+3.), bristle=woNoise(vec2(uv.x*17.+wash,uv.y*190.)), hair=woNoise(vec2(uv.x*46.,uv.y*620.));
  float grey=dot(c,vec3(.30,.59,.11));
  c=mix(c*vec3(1.24,1.03,.84),vec3(grey)*vec3(1.42,1.34,1.22),.55*smoothstep(.46,.80,wash*.72+bristle*.28));
  c*=.80+.34*bristle+.12*(hair-.5)*near;
  c*=1.-.46*near*smoothstep(.80,.90,bristle)*smoothstep(.40,.62,woNoise(vec2(uv.x*9.,uv.y*190.+7.)));
  c*=1.+.34*smoothstep(.45,.95,n.y);
  c*=1.-.72*seam;

  if(p.x>3.62&&p.x<5.72&&p.y>.82&&p.y<1.115&&p.z<-7.95){
    float foot=smoothstep(.98,.85,p.y); c*=mix(vec3(1.),vec3(.70,.73,.66),foot*(.55+.45*woNoise(vec2(p.x*7.,p.y*16.))));
    c*=1.-.34*smoothstep(1.00,1.075,p.y)*(1.-smoothstep(1.075,1.082,p.y)); c*=1.+.42*smoothstep(1.080,1.086,p.y)*woNoise(vec2(p.x*24.,2.));
  }

  if(box&&p.y>.82&&p.z>=-7.95){
    float pull=woNoise(vec2(p.x*5.,1.7))*.6+woNoise(vec2(p.x*19.,4.1))*.4, edge=1.088-.034*pull, rub=smoothstep(edge-.0012-px*.7,edge+.0012+px*.7,p.y);
    c*=mix(vec3(1.18,1.16,1.12),vec3(2.35,2.20,1.95),rub); c*=1.+.30*rub*smoothstep(1.103,1.105+px,p.y);
  }
  return c;
}`,vg=`




vec2 rearGrain(vec3 p,out vec2 cut){
  cut=vec2(.073,1.);
  float pitch=0., at=0.;
  if(p.y>2.40&&p.y<2.66&&abs(p.x-1.466)<.83&&p.z> -8.272){ pitch=.165; at=(p.x-1.466)/pitch; cut.x=.18; }
  if(pitch==0.){
    vec2 grain=p.xy+vec2(.6,.34)*p.z;
    return p.y<2.25&&abs(p.x-1.466)<.69||p.y<.812&&p.x>3.5?grain.yx:grain;
  }
  float n=floor(at), edge=(.5-abs(at-n-.5))*pitch, foot=fwidth(p.x)+1e-5;
  cut.y=(1.-.62*(1.-smoothstep(.0010,.0030+foot,edge))/(1.+foot*180.))*(1.+.17*(1.-smoothstep(.003,.0085,abs(edge-.0065)))*step(foot,.006));
  return vec2(p.z+.27*n,p.x+.41*n);
}
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function f0(e,t,o,n,a,s=null,r=!1){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),r&&(i.uniforms.uTimber=Ai(),i.uniforms.uWoodTile=ut,i.vertexShader=`varying vec3 vPlank;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),i.fragmentShader=`uniform mat4 modelMatrix;
`+fa+Ri+E2+vg+hg+qt+Yf+`varying vec3 vPlank;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(shutterAt(vPlank)){ diffuseColor.rgb=shutterPaint(diffuseColor.rgb,vPlank,vGardenNormal);
        }else if(vPlank.z < -7.5 && vPlank.y>.26){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
          vec2 pull=along;
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))pull=vMapUv*3.;
          #endif

          { float px=length(fwidth(vPlank)); vec4 t=textureLod(uWoodTile,vec2(pull.x/2.2,pull.y/.55)+.37,log2(max(px*float(textureSize(uWoodTile,0).x)/.55,1.))); vec3 f=t.rgb+.22*(t.a-.5); float k=px/.030;
            diffuseColor.rgb*=vec3(.86,.82,.79)*mix(vec3(1.),vec3(.66,.60,.58),woodCoat(f.g,k,.34))*mix(vec3(1.),vec3(1.28,1.24,1.17),woodCoat(f.b,k,.22)); }
        }`)),r&&(i.uniforms.uGardenBrush=Sn()),s&&(i.uniforms.uSillFlowerDetail={value:s},i.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),i.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+i.fragmentShader),i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+i.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),i.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+n+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${r?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${s?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+r}var{cos:xg,sin:u0,PI:gg}=Math,yg=1.09;function _2(){let e=ia({lod:!0}),t=[],o=new Pe,n=new Pe,a=Ne(0,0,0),s=(d,u,l)=>o.set(d).lerp(n.set(u),l),r=[{vertex:0,near:0,far:0}],i=0,m=0;function f(d,u,l=1,x=0,v=0,E=0,w=0){let b=e.point(a.set(d.x+i,d.y-m,d.z),u,l);return t.push(Math.round(127*x),Math.round(127*v),E,Math.round(125*u0(w*19.3))),b}e.grid(3,24,(d,u)=>{f(Ne(3.71+1.91*d,yg+.007*u0(gg*u)+.0035*u0(41*d+4*u)+.003*xg(29*u+23*d),-8.178+.332*u),s(4140828,5915949,Math.min(1,u*1.55)),.62+.17*u0(31*d+6*u),2*d-1,u,-85,0)},[3,3]);for(let[d,u]of[[Lc,0],[5.838,.043]])r.push(e.mark()),i=d-Lc,m=u,Ru(e,f,s);let p=e.finish("The boxes under the windows");return p.geometry.setAttribute("floret",new _f(new Int8Array(t),4,!0)),wg(p,r,e.mark()),p}function wg(e,t,o){let n=e.geometry,a=n.attributes.position,s=Ne(0,0,0),r=Ne(0,0,0),{near:i,far:m}=e.userData.lod,f=new Ee,p=new Ot;for(let l=0;l<t.length;l++){let x=t[l],v=(t[l+1]??o).vertex;x.box=new Ze;for(let E=x.vertex;E<v;E++)x.box.expandByPoint(s.fromBufferAttribute(a,E));x.box.expandByScalar(.1),x.wide=x.box.clone().expandByScalar(.15)}let c=!1,d=!1,u=null;e.onBeforeRender=(l,x,v)=>{if(n.drawRange.start||n.drawRange.count!==1/0||v.isArrayCamera||n.index!==i&&n.index!==m)return;r.setFromMatrixPosition(v.matrixWorld);let E=n.index===i?"near":"far";E==="near"&&t.every(_=>_.box.getCenter(s).applyMatrix4(e.matrixWorld).distanceToSquared(r)>36)&&(E="far",n.setIndex(m),d=!0),f.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),p.setFromProjectionMatrix(f);let w=0,b=t.length;u||=Li(new Ee);let y=!e.userData.seenThrough?.()&&u.from(s.copy(r).applyMatrix4(f.copy(e.matrixWorld).invert())),g=_=>!p.intersectsBox(_.box)||y&&u.self.hides(_.wide);for(;w<b&&g(t[w]);)w++;for(;b>w+1&&g(t[b-1]);)b--;if(!w&&b===t.length)return;let M=(t[w]??o)[E];n.setDrawRange(M,(t[b]??o)[E]-M),c=!0},e.onAfterRender=()=>{d&&n.setIndex(i),c&&n.setDrawRange(0,1/0),d=c=!1}}function z2(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=n=>{t(n),n.uniforms.uGardenBrush=Sn(),n.uniforms.uWoodTile=ut,n.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),n.fragmentShader=bi+qt+`varying vec4 vFloret;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>o()+"-window-box"}var k2=xo.has("house");function T2(e,t,o,n,a,s,r=!1){let i=m=>new t.Color(...m.map(f=>f/255)).convertSRGBToLinear();e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uTrowelTile:ds.tile,uTrowelOn:ds.on,uStackTile:ut,uNoSun:Jo,uStackHour:Mi,uChimneySun:o,uChimneyLive:s,uChimneyLit:{value:i(r?[103,106,98]:k2?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(r?[43,47,43]:k2?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(r?[147,151,149]:[197,177,151])},uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),m.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),m.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+An+(r?"":Su)+a+m.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${r?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${r?"":Fd+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+r}var A2=`
uniform float uSkimSea, uSkimTime;
float rippleWeb(vec2 p,float t){
  vec2 q=p+vec2(.37*sin(1.3*p.y+.9*t)+.15*sin(3.7*p.y-1.3*t),.34*sin(1.6*p.x-.8*t)+.14*sin(3.1*p.x+1.1*t));
  float a=1.-abs(sin(1.9*q.x+.7*q.y+.5*t)), b=1.-abs(sin(.8*q.x-2.3*q.y-.4*t));
  float thread=a*a*a+.7*b*b*b, calm=.5+.5*sin(.63*p.x+.41*p.y+.23*t)*sin(.37*p.x-.71*p.y-.17*t+1.);
  return clamp(thread,0.,1.2)*(.12+.88*smoothstep(.30,.85,calm));
}
vec3 waterLight(vec3 c,vec3 at,vec3 n,vec3 key,float over){
  float up=at.y-uSkimSea, faces=max(0.,dot(n,vec3(key.x,-key.y,key.z)))+.42*max(0.,-n.y);
  float on=over*faces*smoothstep(-.02,.05,up)*exp(-1.15*max(up,0.));
  if(on<.01)return c;
  vec2 way=normalize(key.xz); float far=length(cameraPosition-at), web=mix(rippleWeb(3.1*(at.xz-way*up*1.7),uSkimTime),.20,smoothstep(6.,20.,far));
  return c*(1.+on*(.26+1.75*web)*vec3(1.,1.12,1.02))+on*web*vec3(.012,.026,.024);
}
`;var R2=`
uniform vec4 uHomeFrame; uniform vec2 uHomeHalf;
vec3 wallFoot(vec3 c,vec2 p,float px){
  if(uStoneHalf.x<.01||uHomeHalf.x<.01) return c;
  vec2 d=p-uStoneFrame.xy, q=vec2(dot(d,uStoneFrame.zw),dot(d,vec2(-uStoneFrame.w,uStoneFrame.z))); vec2 half_=uStoneHalf; if(q.y<-5.){ q+=vec2(.763,9.422); half_=vec2(.896,.284); }
  if(abs(q.x)>1.75||abs(q.y)>1.1) return c;
  d=p-uHomeFrame.xy; vec2 o=abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf-.42; float wall=max(o.x,o.y), stone=length(max(abs(q)-half_+.06,vec2(0.)))-.06, soft=max(.004,.8*px), size=float(textureSize(uGardenBrush,0).x);
  vec4 t=textureLod(uGardenBrush,q*vec2(.83,1.3),log2(max(px*size*1.3,1.))), u=textureLod(uGardenBrush,q.yx*vec2(3.1,2.3)+.3,log2(max(px*size*3.1,1.)));
  float rag=.20*(t.r-.5)+.05*(u.r-.5)+.035*sin(q.x*5.3+2.+3.*q.y), along=max(abs(q.x)-half_.x,0.);
  float bed=max(.150+rag-stone,.300-.62*along+rag-wall)*step(-.12,wall), on=smoothstep(-soft,soft,bed)*(1.-.75*earthLaid); if(on<.01) return c;
  float seam=min(stone,abs(wall));
  vec3 loam=mix(vec3(.150,.100,.066),vec3(.212,.143,.088),smoothstep(-.04-px,.04+px,t.g-.5+.22*(u.g-.5)));
  loam*=mix(vec3(1.),vec3(1.16,1.13,1.06),smoothstep(.02,.06+px,.5*u.b+.9*t.b-.80))*mix(vec3(.60,.66,.84),vec3(1.),earthSun);
  loam*=mix(vec3(1.),vec3(.60,.56,.68),smoothstep(-soft,soft,.050+.060*(t.b-.5)-seam));
  float cushion=gpNoise(q*vec2(2.3,3.1)+60.)+.12*(u.r-.5); loam=mix(loam,mix(vec3(.044,.082,.036),vec3(.090,.142,.046),smoothstep(-.03,.05+px,.5*(u.g-.5)+.8*(cushion-.72)))*mix(vec3(.62,.72,.80),vec3(1.),earthSun),smoothstep(.61-px,.64+px,cushion));
  return mix(c,loam*(1.-.26*smoothstep(.026,.0,bed)*smoothstep(.02,.008,px)),on);
}
`;var d0=4,m0=[128,64],bg=.68,{min:Ts,max:zl}=Math;function Sg(){let[e,t]=m0,o=e*d0,n=new Uint8Array(o*t*2),a=977,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<d0;r++){let i=new Float32Array(e*t),m=new Float32Array(e*t),f=26,p=Array.from({length:f},(c,d)=>{let u=(d+.5)/f-.5;return{order:s(),x:.5+.54*u+.05*(s()-.5),h:(1-1.5*u*u)*(.48+.47*s()),lean:.32*u+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((c,d)=>c.order-d.order);for(let c of p)for(let d=0;d<t;d++){let u=(d+.5)/t,l=u/c.h;if(l>=1)break;let x=(c.x+c.lean*l*l)*e,v=c.w*e*(1-l**2.2)*(.7+.3*Ts(1,l*4)),E=Ts(1,zl(0,(.06+.84*l)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let w=zl(0,Math.floor(x-v-1));w<=Ts(e-1,Math.ceil(x+v+1));w++){let b=Ts(1,zl(0,v+.5-Math.abs(w+.5-x)))*Ts(1,.15+5*l),y=d*e+w;i[y]=i[y]*(1-b)+E*b,m[y]+=(1-m[y])*b}}for(let c=0;c<t;c++)for(let d=0;d<e;d++){let u=(c*o+r*e+d)*2;n[u]=Math.round(255*i[c*e+d]),n[u+1]=Math.round(255*m[c*e+d])}}return n}var kl=null;function D2(){if(kl)return kl;let e=new Jn(Sg(),m0[0]*d0,m0[1],wf,na);return e.wrapS=e.wrapT=pi,e.magFilter=vo,e.minFilter=oa,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",kl={value:e}}var Tl=.37,L2=.145,H2=.56,Al=2,B2=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${L2.toFixed(3)}/rate,${(Tl*Al).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(m0[0]/H2).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${Al-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/Al).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Tl).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Tl.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${L2.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${H2.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/d0).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/bg).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,W2=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var uo={half:55,near:200,far:700},N2={tan:.012,max:.5},p0=e=>e.toFixed(4),C2=.85,As="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",O2=`

float sceneDepth(vec2 uv){return dot(textureLod(uShMap,uv,0.),vec4(255./256.)/vec4(16777216.,65536.,256.,1.));}





float sceneBilinear(vec2 uv,vec3 c,vec2 slope,float k){
 vec2 p=(uv*uShSize-.5)/k,b=(floor(p)*k+.5)/uShSize,f=fract(p),q=b+vec2(k)/uShSize;
 float shK=4096./uShSize.x,cap=.0008*shK*k;
 vec4 z=c.z+clamp(slope.x*(vec4(b.x,q.x,b.x,q.x)-c.x)+slope.y*(vec4(b.y,b.y,q.y,q.y)-c.y),-cap,cap)-.00013*shK;
 vec4 s=step(z,vec4(sceneDepth(b),sceneDepth(vec2(q.x,b.y)),sceneDepth(vec2(b.x,q.y)),sceneDepth(q)));
 return mix(mix(s.x,s.y,f.x),mix(s.z,s.w,f.x),f.y);
}

float sceneFilter(vec3 c,vec2 slope,float k){
 bool lake=uShLite>1.5;
 vec2 r=lake?vec2(0.):vec2(1.5*k)/uShSize;float v=0.;int taps=lake?1:4;
 for(int i=0;i<taps;i++){
  v+=sceneBilinear(c.xy+r,c,slope,k);
  r=i==1?vec2(r.x,-r.y):-r;
 }
 return mix(1.,v/float(taps),uShOn);
}



vec3 sceneCell(vec2 at){vec4 q=floor(texelFetch(uShNear,clamp(ivec2(at*vec2(textureSize(uShNear,0))),ivec2(0),textureSize(uShNear,0)-1),0)*255.+.5);float hi=floor(q.g/16.);return vec3((q.r*16.+hi)/4096.,((q.g-16.*hi)*256.+q.b)/4096.,q.a);}
float sceneSure(vec3 c,vec2 slope){
 vec3 cell=sceneCell(c.xy);float lean=abs(slope.x)+abs(slope.y);bool lite=uShLite>.5;
 if(c.z+min(max(lite?.0043:.0061,5.3/uShSize.x),max(lite?.0023:.0046,4.5/uShSize.x)*lean)<cell.x)return 1.;
 return c.z-min(.0066,.006*lean)-.00055>cell.y?1.-uShOn:-1.;
}
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${C2.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(C2/(2*uo.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${p0(2*uo.half)}/uShSize.x,rFar=${p0(N2.max)}/texM;
 float n=0.,dz=0.,dmin=1.;


 bool lite=uShLite>.5;vec2 way=lite?vec2(.5):vec2(1.,0.);int taps=uShLite>1.5?-1:lite?4:8;
 for(int i=0;i<=taps;i++){
  vec2 o=i==taps?vec2(0.):way*rFar,uv=c.xy+o/uShSize;
  float cap=.0008*shK*max(1.,length(o)/2.5),z=c.z+clamp(dot(slope,uv-c.xy),-cap,cap)-.00013*shK,d=sceneDepth(uv);
  if(d<z){n+=1.;dz+=z-d;dmin=min(dmin,z-d);}
  way=!lite&&i==3?vec2(.424):vec2(-way.y,way.x);
 }


 float k0=1.,also=0.;
 if(n>.5){


  float w=mix(dmin,dz/n,.25)*${p0(uo.far-uo.near)}*${p0(N2.tan)}/texM;
  float k=clamp(w/2.5,1.,max(1.,rFar/2.5)),lk=log2(k),l0=floor(lk),fk=lk-l0;
  k0=exp2(l0);also=fk;

  if(lite){also=smoothstep(.2,.8,fk);if(also>.998){k0*=2.;also=0.;}}
 }
 float v=0.;
 for(int i=0;i<2;i++){
  float one=sceneFilter(c,slope,k0);v=i==0?one:mix(v,one,also);
  if(also<.002)break;
  k0*=2.;
 }
 return v;
}
#endif
`,ao=or+bi+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${O2}vec3 sceneShadeTint(float lit){
#ifdef LOOK_SHADE

 return mix(vec3(1.),vec3(.90,.99,1.26),.65*(1.-clamp(lit,0.,1.)));
#else
 return vec3(1.);
#endif
}
float meadowShadow();

float shFaces=1.;

float shNear=0.;

float meadowShadowFast(){
 if(uShLite<.5)return meadowShadow();
 if(uShOn<.01)return 1.;
 vec3 c=vShCoord.xyz/vShCoord.w;
 vec3 dx=dFdx(c),dy=dFdy(c);float det=dx.x*dy.y-dx.y*dy.x;
 vec2 slope=abs(det)>1e-10?vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/det:vec2(0.);
 if(shFaces<=0.)return 1.;
 if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
 return scenePcf(c,slope,1.);
}


vec3 shRest=vec3(0.);
float meadowShadow(vec3 plane){
#ifdef IQ_INDOORS
 return 0.;
#endif
 if(uShOn<.01)return 1.;
 vec3 c=vShCoord.xyz/vShCoord.w;
 vec3 dx=dFdx(c),dy=dFdy(c);float det=dx.x*dy.y-dx.y*dy.x;
 vec2 slope=abs(det)>1e-10?vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/det:vec2(0.);
 if(shRest.z>.5)slope=mix(shRest.xy,slope,smoothstep(1e-10,4e-10,abs(det)));
 if(plane.z>0.)slope=mix(slope,plane.xy,plane.z);
 if(shFaces<=0.)return 1.;
 if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
 #ifdef LOOK_SOFT
 if(shNear<.5||uShLite<.5)return sceneSoft(c,slope);
 #endif
 if(shNear>.5)return sceneFilter(c,slope,1.);
 return scenePcf(c,slope,1.);
}
float meadowShadow(){return meadowShadow(vec3(0.));}




vec3 sceneTurfTint(float lit){
#ifdef LOOK_SHADE
 return mix(vec3(1.),vec3(.70,1.03,1.46),1.-clamp(lit,0.,1.));
#else
 return vec3(1.);
#endif
}


vec3 sceneTurfSoft(vec3 c){
 vec3 knee=vec3(.318,.380,1.), over=max(c-knee,0.);
 vec3 soft=min(c,knee)+over/(1.+over*vec3(2.35,1.5,0.)); soft.b+=.055*over.r;
 return soft;
}


vec3 sceneMeadowPigment(vec3 c,vec2 p){
 float l=dot(c,vec3(.2126,.7152,.0722));
 float pigmentRegion=.5+.26*sin(p.x*.29+p.y*.13)+.18*sin(p.y*.43-p.x*.16);
 vec3 hue=mix(vec3(1.02,.98,.78),vec3(1.12,.98,.65),clamp(pigmentRegion,0.,1.));
 vec3 earthy=mix(vec3(l),c,.75)*hue;


 float sunny=smoothstep(.22,.84,pigmentRegion);
 vec3 outC=earthy*(.88-.10*smoothstep(.28,.75,l))*mix(vec3(.82,.91,.98),vec3(1.16,1.035,.87),sunny);
#ifdef LOOK_GRASS

 float lo=dot(outC,vec3(.2126,.7152,.0722));
 outC=max(vec3(0.),vec3(lo)+(outC-vec3(lo))*1.12)*vec3(1.12,1.0,.78);
 outC*=lo/max(dot(outC,vec3(.2126,.7152,.0722)),1e-4);
#endif

 vec4 pool=texture2D(uGardenBrush,vec2(p.x+.32*p.y,p.y-.21*p.x)*vec2(.082,.135));
 float gold=smoothstep(.27,.75,pool.r+.14*(sunny-.5));
 vec3 stains=mix(vec3(.62,.89,1.30),vec3(1.14,1.045,.74)*vec3(.79,.955,.80),gold);
 outC*=mix(stains,mix(vec3(.93,.955,.80),vec3(1.10,1.045,.66),gold),.42)*(.87+.25*pool.g);

 return outC+vec3(.085,.100,.016)*pool.b+vec3(.115,.130,.020)*pool.a;
}

float sceneShadowContrast(float sunlight){return mix(.70,1.,smoothstep(0.,.85,sunlight));}
#ifdef LOOK_SHADOW


float sceneTurfLight(float visibility){return mix(.47,1.,visibility)*sceneShadowContrast(visibility);}
#else
float sceneTurfLight(float visibility){return mix(.62,1.,visibility)*sceneShadowContrast(visibility);}
#endif
float sceneFacing(vec3 n,vec3 sun){return smoothstep(-.12,.8,dot(normalize(n),normalize(sun)));}
float sceneSurfaceLight(float facing,float visibility){return (.62+.46*facing*visibility)*sceneShadowContrast(facing*visibility);}
`,Mg=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, vec3 n, float shade, float low, float foot, float grain, float cleft) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)), up = smoothstep(-.10, .75, n.y); if (.55 * patches + .56 * low - .60 * up + .40 * (shade - .56) + .16 * cleft < .72) return vec4(0.);
  float lobes = mossNoise(p * vec3(13., 9., 13.) + 7.), torn = mossNoise(p * vec3(47., 30., 47.)), fine = 1. - smoothstep(.004, .014, foot);
  float bed = .55 * patches + .56 * low - .60 * up + .40 * (shade - .56) + .16 * cleft + .13 * (lobes - .5) + .12 * fine * (torn - .5) + .10 * (grain - .5);

  float thick = smoothstep(.72, 1.02, bed - .10 * (lobes - .5)); vec2 d = p.xz - vec2(29.507, -3.097); float r = length(d);
  vec2 q = vec2(atan(d.y, d.x) * 7.0028175, (p.y + .6 * r) / .062), c = floor(q), at = vec2(0.); float best = 1., own = 0.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec3 k = vec3(mod(o.x, 44.), o.y, 3.); if (mossHash(k) > thick) continue;
    float a = mossHash(k + 17.3), b = mossHash(k + 41.9), wide = .50 + .38 * a; vec2 s = (q - o - .5 - .7 * (vec2(a, b) - .5)) / wide; float e = length(s * vec2(1., 1.12)) + .30 * fine * (torn - .5); if (e < best) { best = e; at = s; own = b; } }
  float aa = clamp(foot / .035, .02, .5), here = 1. - smoothstep(1. - aa, 1., best), bedded = smoothstep(.62, .62 + max(.05, aa), thick), top = at.y + .30 * at.x + .45 * (torn - .5) * fine + .25 * (own - .5);
  vec3 cushion = mix(vec3(.030, .054, .022), vec3(.074, .110, .030), smoothstep(-.42 - aa, -.30 + aa, top)); cushion = mix(cushion, vec3(.150, .186, .046), smoothstep(.26 - aa, .38 + aa, top));
  return vec4(mix(vec3(.022, .040, .020), cushion, here), max(here, bedded));
}

vec4 barkSod(vec3 p, float high, float grain, float foot) {
  float soft = max(.03, 5. * foot), torn = mossNoise(p * vec3(15., 5., 15.)), nap = mix(.5, mossNoise(p * vec3(52., 13., 52.)), 1. - smoothstep(.006, .016, foot));
  float edge = high + .34 * (torn - .5) + .30 * (nap - .5) + .12 * (grain - .5) - .10;
  return vec4(mix(vec3(.060, .104, .028), vec3(.128, .186, .042), smoothstep(.5 - soft, .5 + soft, .55 * nap + .45 * torn + .5 * (.8 - high))), smoothstep(.5 - 2. * soft, .5 + 2. * soft, edge));
}
`,Eg=`
vec3 barkWay(vec3 p) {
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), low = 1. - smoothstep(1.6, 2.9, p.y), fork = clamp(p.y - 5.15, 0., 4.);
  vec2 lean = vec2(.14 * p.y + .70 * fork, -.02 * p.y + .13 * fork), foot = .42 * out_ / r + vec2(29.507, -3.097), way = mix(p.xz, foot, low) - lean;
  return vec3(way.x, p.y * (1. + .22 * min(fork, 1.)) - 1.1 * low * max(r - .35, 0.), way.y);
}
float barkFace(vec3 q) { return .64 * mossNoise(q * vec3(15., .95, 15.)) + .36 * mossNoise(q * vec3(29., 2.1, 29.) + 11.); }


float barkPlate(vec3 q, vec3 spread, float out_) {
  float d = out_ < 1. ? abs(mossNoise(q * vec3(19., 1.35, 19.) + 41.) - .5) : 0.; return out_ > 0. ? mix(d, abs(mossNoise((q + spread) * vec3(19., 2.1, 19.) + 41.) - .5), out_) : d; }
vec3 barkNear(vec3 c, vec3 p, vec3 q, vec3 sun, float px, float lit) {
  float near = 1. - smoothstep(.0068, .0185, px); if (near <= 0.) return c;
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), root = smoothstep(.62, .98, r) * (1. - smoothstep(1.6, 2.9, p.y)); vec3 spread = vec3(out_.x, 0., out_.y) * (1.75 / r);
  vec3 bent = q + vec3(.016, 0., .016) * (mossNoise(q * vec3(31., 9., 31.)) - .5); float d = barkPlate(bent, spread, root), worn = mossNoise(q * vec3(9., 2.6, 9.) + 17.);
  float wide = mix(.018, .072, smoothstep(.25, .75, worn)) + .022 * root, seam = 1. - smoothstep(wide * .35, wide + 9. * px, d);
  float rise = smoothstep(0., .17, d) - smoothstep(0., .17, barkPlate(bent + vec3(sun.x, .12, sun.z) * .0075, spread, root));
  float check = 1. - smoothstep(.012, .034 + 9. * px, abs(mossNoise(q * vec3(23., 12.5, 23.) + 63.) - .5)); check *= smoothstep(.45, .70, worn) * smoothstep(.03, .10, d);
  c *= 1. + near * clamp((2.2 + .6 * root) * rise, -.42, .38) * (.55 + .45 * lit);
  return mix(c, c * vec3(.30, .27, .32), near * max(seam * .92, check * .55));
}


vec3 barkFar(vec3 c, vec3 q, vec3 sun, float px, float lit) {
  float on = smoothstep(.0062, .0115, px) * (1. - smoothstep(.024, .042, px)); if (on <= 0.) return c;
  vec3 b = q + vec3(.030, 0., .030) * (mossNoise(q * vec3(11., 3.4, 11.) + 5.) - .5), f = vec3(9.5, .74, 9.5);
  float n = mossNoise(b * f + 53.) - .5, press = smoothstep(.30, .72, mossNoise(q * vec3(5., 1.7, 5.) + 71.)), wide = mix(.002, .050, press), seam = (1. - smoothstep(wide, wide + 3.4 * px, abs(n))) * mix(.45, 1., press);
  float rise = smoothstep(0., .20, abs(n)) - smoothstep(0., .20, abs(mossNoise((b + vec3(sun.x, .1, sun.z) * .016) * f + 53.) - .5));
  c *= 1. + on * clamp(1.7 * rise, -.30, .30) * (.55 + .45 * lit);
  return mix(c, c * vec3(.27, .22, .28), on * .90 * seam);
}
vec3 barkPaint(vec3 p, vec3 sun, float px, float lit) {
  float sway = mossNoise(p * vec3(1.9, .75, 1.9)); vec3 q = barkWay(p) + vec3(.09, 0., -.07) * (sway - .5);
  float near = 1. - smoothstep(.004, .020, px), hair = near > 0. ? mix(.5, mossNoise(q * vec3(76., 5.5, 76.) + 3.), near) : .5, soft = .013 + 4. * px;
  float face = barkFace(q), h = face + .07 * (hair - .5) + .10 * (sway - .5), cleft = 1. - smoothstep(.400 - soft, .400 + soft, h), plate = smoothstep(.560 - 2. * soft, .560 + 2. * soft, h);
  float crack = px > .032 ? 0. : (1. - smoothstep(.245 - 1.6 * soft, .245 + 1.6 * soft, mossNoise(q * vec3(24., .80, 24.) + 29.) + .10 * (hair - .5))) * (1. - smoothstep(.010, .032, px));
  vec3 c = mix(vec3(.238, .158, .104), vec3(.352, .246, .160), plate); c = mix(c, vec3(.112, .071, .055), max(cleft * .84, crack * .74));
  if (px < .030) { float lip = face - barkFace(q + vec3(sun.x, 0., sun.z) * .009); c *= 1. + clamp(2.4 * lip, -.24, .26) * (1. - smoothstep(.006, .030, px)) * (.45 + .55 * lit); }
  c = barkFar(c, q, sun, px, lit);
  return barkNear(c * mix(vec3(.94, .97, 1.07), vec3(1.06, 1.01, .93), smoothstep(.3, .7, sway)) * (1. + .15 * (hair - .5)), p, q, sun, px, lit);
}
`,P2="vec3(.97815,0.,.20791)",Ca=`
#ifdef SHADE_AT_POINTS
${or}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${O2}
float pointShadeFast(vec3 c){ return uShOn<.01||min(min(c.x,c.y),c.z)<0.||max(max(c.x,c.y),c.z)>1.?1.:scenePcf(c,vec2(0.),1.); }
float pointShade(vec3 c){
 if(uShOn<.01||min(min(c.x,c.y),c.z)<0.||max(max(c.x,c.y),c.z)>1.)return 1.;
 #ifdef LOOK_SOFT
 return sceneSoft(c,vec2(0.));
 #else
 return scenePcf(c,vec2(0.),1.);
 #endif
}
#endif
`;function wo(e,t,o,n,{wind:a=!1,turf:s=!1,glass:r=!1,roof:i=!1,bark:m=!1,soft:f=!1,stiff:p=!1,skim:c=!1,trim:d=!1,returns:u=!1,leafy:l=!1,low:x=!1,houseCentre:v=null,bank:E=null,ground:w=null,sward:b=!1,breeze:y=null}={}){let g=!!e.userData.glints,M=e.onBeforeCompile,_=e.customProgramCacheKey.bind(e);e.onBeforeCompile=h=>{M(h),(s||m||d)&&(h.uniforms.uGardenBrush=Sn()),i&&(h.uniforms.uLimeTile=la.lime),i&&(h.uniforms.uWoodTile=ut),h.vertexShader=h.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(h.uniforms,{uSceneSun:t,uSceneLive:n,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d&&(h.uniforms.uHouseCentre={value:v},h.uniforms.uTimber=Ai()),s&&w&&Object.assign(h.uniforms,w.uniforms),b&&=!!(s&&w&&E&&y),b&&(h.uniforms.uSward=D2(),h.uniforms.uGustDir=y.gust,h.uniforms.uWindMean=y.spd),s&&w&&E&&Object.assign(h.uniforms,{uSea:E.level,uBankTime:E.time});let z=c&&E;z&&Object.assign(h.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let S=s&&w&&!a;h.vertexShader=(b?W2:"")+(S?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+As+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+h.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${b?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${p?"+uSceneSun*.9":""},1.);`}
   ${S?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(p||c)&&(h.vertexShader=`uniform vec3 uSceneSun;
`+h.vertexShader),m&&(h.vertexShader=`varying vec3 vWoodRest;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),h.fragmentShader=`varying vec3 vWoodRest;
`+Mg+Eg+Vd+Ud+h.fragmentShader,h.uniforms.uBarkTile=us.tile,h.uniforms.uBarkOn=us.on);let k=s&&w?`uniform mat4 uShMatrix;
  float apronShadow(vec2 p){
    { vec3 g=vSceneNormal.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+vSceneNormal.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+vSceneNormal.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
      if(abs(g.z)>1e-9)shRest=vec3(-g.xy/g.z,1.); }
    vec2 d=p-uStoneFrame.xy;
    float r2=dot(d,d);
    if(uShLite<.5||uShSize.x>1024.||r2>=7.){



      d=p+vec2(9.19,17.67);



      d-=vec2(2.99,-2.73)*clamp(dot(d,vec2(2.99,-2.73))/16.393,0.,1.);
      r2=dot(d,d);
      vec3 plane=vec3(0.);
      if(r2<7.){
        vec3 n=cross(uShMatrix[0].xyz,uShMatrix[2].xyz);
        if(abs(n.z)>1e-7)plane=vec3(-n.xy/n.z,1.-smoothstep(2.2,7.,r2));
      }
      if(plane.z>0.&&uShOn>.01){
        vec3 c=vShCoord.xyz/vShCoord.w; float crisp=scenePcf(c,plane.xy,1.);
        return plane.z>.999?crisp:mix(meadowShadow(plane),crisp,plane.z);
      }
      return meadowShadow(plane);
    }
    if(uShOn<.01)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    float closeTap=mix(1.,sceneBilinear(c.xy,c,vec2(0.),1.),uShOn);
    if(r2<2.2)return closeTap;
    return mix(closeTap,meadowShadow(),smoothstep(2.2,7.,r2));
  }
`:"",T=c?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",H=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${m?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${s||m||l||g?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${i?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&w?"apronShadow(vSceneGround)":c?"timberShadow()":m||p?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${b?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${s&&w?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&w&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${m?`{ sceneVisibility*=1.-uSceneLive*trunkShade(vSceneWorld,sceneKey); float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


      vec3 p=vWoodRest;


      vec2 ridges=vec2(p.x-.63*p.z,p.y);
      vec4 splitBark=texture2D(uGardenBrush,ridges*vec2(3.4,.45));
      float foot=1.-smoothstep(1.1,2.18,vSceneWorld.y+.37*splitBark.g);
      vec2 grain=vec2(p.y+.17*p.x,p.x+.69*p.z-.15*p.y);
      vec4 wood=texture2D(uGardenBrush,grain*vec2(.48,1.26));
      float beside=1.-smoothstep(9.,24.,distance(cameraPosition,vSceneWorld));
      vec4 moss=vec4(0.); if(beside<1.)moss=texture2D(uGardenBrush,vec2(p.x-.68*p.z,p.y)*.64);
      float light=smoothstep(.06,.83,f+.30*(wood.r-.5));
      vec3 glaze=mix(vec3(.70,.79,1.27),vec3(1.34,1.11,.85),light);
      outgoingLight*=glaze*(.81+.39*wood.g+.18*(wood.r-.5));
      outgoingLight+=vec3(.098,.075,.052)*wood.b*.2;
      float fleck=(.12+.55*moss.b+.42*moss.a)*smoothstep(.48,.75,moss.r+.18*wood.r);
      outgoingLight=mix(outgoingLight,vec3(.255,.32,.135),fleck*.79*(1.-beside));
      outgoingLight+=vec3(.09,.064,.037)*wood.a*.2;
      outgoingLight*=.69+.46*splitBark.g+.21*splitBark.r;
      outgoingLight=mix(outgoingLight,vec3(.178,.158,.063),foot*(.34+.15*splitBark.g));
      float intimate=1.-smoothstep(5.,23.,distance(cameraPosition,vSceneWorld)), laid=.94*(1.-smoothstep(30.,55.,distance(cameraPosition,vSceneWorld)));
      if(laid<.93) {
        vec3 q=barkWay(p); float broad=.60*mossNoise(q*vec3(5.2,.55,5.2)+3.)+.40*mossNoise(q*vec3(12.,1.3,12.)+7.);
        float away=1.-smoothstep(-.10,.16,dot(normalize(vSceneNormal),normalize(vec3(.88,.12,.30)))+1.9*(broad-.5)-.20), roofed=smoothstep(6.1,8.0,p.y+1.6*(broad-.5));
        vec3 far=mix(vec3(1.08,1.05,1.02)*mix(.80,1.10,smoothstep(.34,.60,broad)),vec3(.43,.44,.50),away); far*=mix(vec3(1.),vec3(.50,.52,.50),roofed);
        outgoingLight*=mix(vec3(1.),far,1.-laid/.94);
      }
      #ifdef HAS_GIRTH
      laid*=smoothstep(.012,.035,vGirth);
      #endif

      vec3 px_=dFdx(p),py_=dFdy(p); float away_=distance(cameraPosition,vSceneWorld), hand=uBarkOn*(1.-smoothstep(11.,19.,away_)), deep=0.;
      #ifdef HAS_GIRTH
      float own=step(vGirth,.9); hand*=own>.5?smoothstep(.055,.10,vGirth):1.;
      #else
      float own=0.;
      #endif
      if(laid>0.){ vec3 bark=hand<1.?barkPaint(p,sceneKey,length(fwidth(p)),light):vec3(0.);
        if(hand>0.){ vec4 hewn=barkSkin(p,px_,py_,normalize(vSceneNormal),sceneKey,sceneFacing(vSceneNormal,sceneKey),sceneVisibility,own,away_); bark=mix(bark,hewn.rgb,hand); deep=hewn.a*hand; f=mix(f,barkSun,hand); }
        outgoingLight=mix(outgoingLight,mix(bark*vec3(1.10,1.06,1.)*mix(vec3(1.),glaze,.80*(1.-hand)),vec3(.178,.158,.063),foot*.30*(1.-hand)),laid); }

      float housed=smoothstep(6.0,7.9,vSceneWorld.y)*laid/.94; outgoingLight*=mix(vec3(1.),vec3(.46,.50,.50),housed); f*=1.-.8*housed;
      if(intimate>.0) {
        float scale=1.-smoothstep(.005,.046,length(fwidth(p)));

        vec3 cut=p-vec3(29.70,5.36,-3.06), up=vec3(-.3600,.9253,.1200); float end=dot(cut,up);
        if(abs(end)<.30&&dot(cut,cut)<.16) {
          float ring=length(cut-end*up)+.012*(wood.r-.5), cap=smoothstep(.30,.62,dot(normalize(vSceneNormal),up))*(1.-smoothstep(.25,.32,ring))*smoothstep(-.24,-.16,end);
          float fibre=mossNoise(p*vec3(62.,9.,62.)); vec3 heart=mix(vec3(.300,.190,.112),vec3(.560,.395,.235),fibre)*(1.+.13*sin(250.*ring)*scale)*mix(1.,.66,smoothstep(.13,.24,ring));
          outgoingLight=mix(outgoingLight,heart,cap*intimate*.88);
        }
      }
      if(beside>0.){ float grain=mix(.5,mossNoise(barkWay(p)*vec3(47.,5.5,47.)+19.),1.-smoothstep(.008,.022,length(fwidth(p)))); vec4 cushion=barkMoss(p,normalize(vSceneNormal),1.-smoothstep(-.35,.45,dot(normalize(vSceneNormal),vec3(.840,.242,.485))),1.-smoothstep(1.35,2.5,vSceneWorld.y),length(fwidth(p)),grain,deep);

        float under=dot(outgoingLight,vec3(.3,.6,.1));
        outgoingLight=mix(outgoingLight,cushion.rgb*(.62+2.3*min(under,.30)),cushion.a*beside*.96);
        #ifdef USE_COLOR_ALPHA

        float sod=vSceneWorld.y<2.2?1.-vColor.a:0.; outgoingLight*=mix(vec3(1.),vec3(.40,.36,.44),beside*smoothstep(.0,.55,sod)*(1.-.55*f));
        if(sod>.02){ vec4 turf_=barkSod(p,sod,grain,length(fwidth(p))); outgoingLight*=1.-.38*beside*turf_.a*(1.-smoothstep(.5,.6,turf_.a)); outgoingLight=mix(outgoingLight,turf_.rgb*(.55+2.2*min(dot(outgoingLight,vec3(.3,.6,.1)),.30)),smoothstep(.5,1.,turf_.a)*beside); }
        #endif
      }
      outgoingLight *= mix(1.,(.46+.80*f)*sceneShadowContrast(f),uSceneLive);

      vec3 look=normalize(vSceneWorld-cameraPosition), skin=normalize(vSceneNormal); if(dot(skin,look)>0.)skin=-skin;
      float graze=1.-min(1.,-dot(skin,look)), against=max(0.,dot(look,sceneKey));
      float rim=smoothstep(.58,1.,graze)*smoothstep(-.42,.12,dot(skin,sceneKey))*against*against*mix(.6,1.,sceneVisibility)*(1.-smoothstep(14.,38.,distance(cameraPosition,vSceneWorld)));
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:f?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition, toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${P2})*sign(dot(sceneKey,${P2}))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:l?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${x?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${x?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&w?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${u?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

      vec2 run_=vec2(along_,vSceneWorld.y+.3*dot(vSceneWorld.xz,vec2(.765,.644))); float pull_=hwNoise(run_*vec2(1.7,31.))*.65+hwNoise(run_*vec2(4.3,83.))*.35;
      outgoingLight*=mix(vec3(1.),mix(vec3(.42,.32,.25),vec3(.20,.145,.11),smoothstep(.44,.56,pull_)),1.-smoothstep(.007,.036,length(fwidth(run_)))); }`:""}
   ${d?`{ vec3 tn=normalize(vSceneNormal);
      vec2 toCentre=normalize(uHouseCentre.xz-vSceneWorld.xz);
      float under=(1.-smoothstep(-.5,-.05,tn.y));
      float inward=smoothstep(.35,.8,dot(normalize(tn.xz+vec2(1e-5)),toCentre))*(1.-smoothstep(.6,.9,abs(tn.y)));
      outgoingLight *= mix(1.,.28,max(under,inward));
      vec4 rake=texture2D(uGardenBrush,vec2(vSceneWorld.x+.54*vSceneWorld.z,vSceneWorld.y)*vec2(.39,2.3));
      vec2 eave=vec2(dot(vec2(.644,-.765),vSceneWorld.xz),dot(vec2(.765,.644),vSceneWorld.xz));
      vec2 board=vec2(eave.x+eave.y,vSceneWorld.y+.29*eave.y);
      float joint=abs(fract(board.x*.382+.21)-.5);
      float seam=1.-smoothstep(.001,.002+max(fwidth(board.x)*.5,.001),joint);
      vec3 grain=texture2D(uTimber,board*vec2(.36,1.4)).rgb;
      outgoingLight=timberFinish(outgoingLight,board,.59);
      outgoingLight=mix(outgoingLight,vec3(.18,.117,.069),.22+.18*rake.r);
      vec2 wornUV=vec2(board.x*.62,vSceneWorld.y*4.8);
      vec3 salt=texture2D(uGardenBrush,wornUV*.38).rgb;
      float knot=length(vec2((fract(board.x*.52)-.5)*7.,(fract(vSceneWorld.y*2.1+.3)-.5)*10.));
      float age=smoothstep(.37,.69,salt.r+.16*grain.g);
      outgoingLight*=.49+.69*grain.r-.24*grain.g-.41*seam;
      outgoingLight*=1.-.33*(1.-smoothstep(.08,.96,knot+.18*grain.r));
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.71,.81,.76),age);
      outgoingLight+=(1.-.9*under)*vec3(.061,.049,.036)*smoothstep(.65,.83,salt.b+grain.g*.5);


      float nearTrim=1.-smoothstep(.007,.036,length(fwidth(board)));
      float endSplit=1.-smoothstep(.0,.12,joint);
      float thread=fract(11.*vSceneWorld.y+.16*grain.g+.12*sin(eave.x*4.));
      float split=1.-smoothstep(.015,.096,abs(thread-.5));
      outgoingLight*=1.-nearTrim*(.49*split*endSplit+.19*salt.g);
      outgoingLight*=.76+.37*rake.g+.13*rake.r;
      outgoingLight+=(1.-.8*under)*vec3(.102,.078,.047)*rake.b;
      outgoingLight *= mix(vec3(.71,.57,.43),vec3(.94,.84,.74),smoothstep(.15,.85,tn.y));
      outgoingLight *= mix(vec3(1.),mix(vec3(.62,.51,.41),vec3(.34,.25,.19),smoothstep(.52,.70,salt.g+.25*(grain.r-.5))),nearTrim*(1.-under));
      outgoingLight *= mix(vec3(1.),vec3(.36,.30,.28),under*nearTrim); }`:""}
   ${i?`{

    float hewn=1.-smoothstep(.075,.20,length(fwidth(vRoofLocal.xz)));
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.99,.22,hewn)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${xo.has("house")?Pd:""}

    ${Od}
    { vec3 along=normalize(cross(vec3(0.,1.,0.),vSlopeNormal)), up=cross(vSlopeNormal,along);
      if(uShLite<1.5)outgoingLight*=clay(vec2(u*sign(vSlopeNormal.z),v),vec2(dot(sceneKey,along),dot(sceneKey,up)),oldLight);


      vec3 tn=normalize(vSceneNormal); float turned=(1.-smoothstep(-.06,.22,dot(normalize(vSlopeNormal),sceneKey)))*uSceneLive
        *smoothstep(.01,.10,dot(normalize(cameraPosition-vSceneWorld),normalize(vSlopeNormal)));
      float crown=clamp(dot(tn,normalize(vSlopeNormal)),0.,1.), roll=dot(tn,along);
      float open=mix(smoothstep(.35,1.,crown)*(1.+.55*roll),.72,1.-hewn);
      outgoingLight*=mix(vec3(1.),vec3(1.42,1.20,1.10)+open*vec3(1.10,.92,1.02),turned); }



    if(dot(cameraPosition-vSceneWorld,vSlopeNormal)<0. && vRoofLocal.y>5.1 && abs(vRoofLocal.x-1.466)<6.45)
      outgoingLight=vec3(.03,.016,.012);
   }`:""}
   ${z?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,N=r?"vec2 q = vGlassUv;":"#include <opaque_fragment>";h.fragmentShader=(b?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(d?Ri+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal;"+Hi+An+Si+eu+qt:"")+(u&&!i?An:"")+`
`+ao+(s&&w?En+R2:"")+(s&&w&&E?wu:"")+(b?B2:"")+(z?A2:"")+k+T+h.fragmentShader.replace(N,H+N)},e.customProgramCacheKey=()=>_()+"-scene-light-v713b-"+(i?"hw-":"")+(p?"stiff-":"")+(c?"skim-":"")+(l?"leafy-":"")+(x?"low-":"")+(g?"glints-":"")+(b?"sward-":"")+(u?"returns-":"")+[a,s,r,i,m,f,d,!!w,!!(s&&w&&E)].join("-"),e.needsUpdate=!0}function F2(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var h0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,q2=ao.slice(ao.indexOf("vec3 sceneTurfTint("),ao.indexOf("float sceneFacing("));function I2(e,t,o,n,a){let s=[],r=[],i=[],m=[],f=[-1,1],p=2477,c=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296;function d(u,l){let x=vu(u,l),v=Fu(u,l);if(x>.46||c()+.92*x>1.13*v-.28||pa(u,l,o,n)<.63)return;let E=e(u-.18,l)-e(u+.18,l),w=e(u,l-.18)-e(u,l+.18),b=Math.atan2(w,E),y=b+.8*(c()-.5),g=Math.cos(b),M=Math.sin(b),_=.62+.25*v+.36*c(),h=new Pe(6260064),z=new Pe(13752944).lerp(new Pe(10009956),c());for(let S=0;S<4;S++){let k=y+(S-1.5)*.69+.46*(c()-.5),T=Math.cos(k),H=Math.sin(k),N=(c()-.5)*.11,A=.34+.16*c(),W=u-g*A-M*N,R=l-M*A+g*N,B=e(W,R),D=B-.017;if(!(B>.062))continue;let L=_*(.094+.097*c()),C=_*(.154+.184*c()),P=_*(.0042+.0034*c()),q=(.95+.2*c())*L,Y=Math.min(.57,Math.sqrt(2.2*q)),j=z.clone().multiplyScalar(.85+.32*c()),$=h.clone().lerp(j,.26),ne=h.clone().lerp(j,.61),X=s.length/3,oe=S%2?.6:-.6,J=(ae,ce,re,ee,I)=>{let Z=re+oe*ae*(1-I)*.28;s.push(W+T*ae-H*Z,D+ce+oe*re,R+H*ae+T*Z);let F=re<0?.89:1.06;r.push(ee.r*F,ee.g*F,ee.b),i.push(W,D,R,I*Y)};for(let ae of f)J(0,0,ae*P*.12,h,0);for(let ae of f)J(.23*C,.41*L,ae*P*.89,$,.33);for(let ae of f)J(.56*C,.755*L,ae*P*.53,ne,.66);J(C,q,0,j,1);for(let ae=X;ae<X+4;ae+=2)m.push(ae,ae+2,ae+1,ae+1,ae+2,ae+3);m.push(X+4,X+6,X+5)}}if(a){let{N:u,x0:l,z0:x,cw:v,ch:E,h:w}=a,b=.0225;for(let y=0;y<u-1;y++)for(let g=0;g<u-1;g++){let M=g+u*y,_=w[M],h=w[M+1],z=w[M+u],S=l+(g+.5)*v,k=x+(y+.5)*E;_<b!=h<b&&d(S+v*(b-_)/(h-_),k),_<b!=z<b&&d(S,k+E*(b-_)/(z-_))}}return Rs(s,r,i,m,t,"path_grass")}function Rs(e,t,o,n,a,s,r=null){let i=new Oe;i.setAttribute("position",new Ve(e,3)),i.setAttribute("color",new Ve(t,3)),i.setAttribute("baseAndT",new Ve(o,4)),i.setIndex(n);let m=new Float32Array(e.length);for(let c=1;c<m.length;c+=3)m[c]=1;i.setAttribute("normal",new ge(m,3));let f=new lt({side:je,vertexColors:!0});f.customProgramCacheKey=()=>r?"verge-near-"+r:"verge",f.onBeforeCompile=c=>{c.fragmentShader&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(c.uniforms,{field:a.uTex,fieldMin:a.uMin,fieldSize:a.uSize,lean:a.uLean}),c.vertexShader=`attribute vec4 baseAndT;
      uniform sampler2D field;
      uniform vec2 fieldMin,fieldSize;
      uniform float lean;
    `+c.vertexShader.replace("#include <begin_vertex>",`
      vec3 base=baseAndT.xyz;
      float reach=baseAndT.w;

      vec2 bow=texture2D(field,(base.xz-fieldMin)/fieldSize).rg*lean;
      bow*=inversesqrt(1.+dot(bow,bow)/.032);
      vec3 transformed=position;
      transformed.xz+=bow*reach*reach;
${r?`      transformed.xz=mix(transformed.xz,base.xz,smoothstep(${r[0].toFixed(1)},${r[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let p=new _e(i,f);return p.name=s,p}var{sin:Wn,cos:Dr,PI:V2,hypot:_g,sqrt:zg}=Math,Rl=2*V2,G2=[9,17],U2=[6,18],kg=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function Tg([e,t,o,n]){let a=e?Nu:Wu,s=Math.min(a.length-2,Math.floor(t*(a.length-1))),r=a[s],i=a[s+1],m=_g(i[0]-r[0],i[1]-r[1])||1,f=o*(Lu(t*18,e)*.92+.2+n);return[r[0]-(i[1]-r[1])/m*f,r[1]+(i[0]-r[0])/m*f]}var Ll=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function $2(e,t,o=()=>!1,n=!1){let a=764,s=()=>{a=a+1831565813|0;let l=Math.imul(a^a>>>15,1|a);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296},r=[],i=[],m=[],f=[],p=(l,x,v,E,w,b)=>(r.push(l,x,v),i.push(...E),m.push(...w,b),r.length/3-1),c=0,d=0;for(let l of kg){let[x,v]=Tg(l),E=l[4],w=Math.round(E*E*(n?520:1050));for(let b=0;b<w;b++){let y=zg((b+.5)/w),g=b*2.39996+.5*s(),M=1+.22*Wn(3*g+x)+.12*Wn(5*g+v),_=x+E*y*M*Dr(g)*1.2,h=v+E*y*M*Wn(g),z=e(_,h);if(z==null||z<.1||o(_,h,.06))continue;let S=y<.8&&s()<.035,k=(S?.12:.02+.058*(1-y*y))*(.8+.4*s()),T=[_,z,h],H=s()*Rl,N=.86+.28*s(),A=s()<.1?1:0,W=.035*Dr(H),R=.035*Wn(H),B=_+W,D=z+k,L=h+R,C=p(_-.0022*Wn(H),z-.01,h+.0022*Dr(H),[.05,.11,.035],T,0),P=p(_+.0022*Wn(H),z-.01,h-.0022*Dr(H),[.05,.11,.035],T,0),q=p(B,D,L,[.17,.3,.09],T,.5);if(f.push(C,P,q),S){d++;let ae=.0125,ce=3,re=7,ee=r.length/3;for(let I=0;I<=ce;I++)for(let Z=0;Z<re;Z++){let F=I/ce*V2*.92,O=Z/re*Rl+I*.45,U=ae*Wn(F+.06)*(1+.2*((Z+I)%2)),ie=I/ce;p(B+U*Dr(O),D+ae*(1-Dr(F))-.004,L+U*Wn(O),[.52+.28*ie,.42+.32*ie,.36+.26*ie],T,.5)}for(let I=0;I<ce;I++)for(let Z=0;Z<re;Z++){let F=ee+I*re+Z,O=ee+I*re+(Z+1)%re;f.push(F,O,F+re,O,O+re,F+re)}continue}c++;let Y=(.036+.017*s())*(1-.18*y),j=.1+.22*s(),$=ma(_,h),ne=(ae,ce,re)=>[ae*N*(.4+.34*$),ce*N*(.58+.3*$),re*N*(.95+.1*$)],X=ne(.145,.265,.06),oe=ne(.262+.05*A,.425,.1-.02*A),J=ne(.34,.49,.19);for(let ae=0;ae<3;ae++){let ce=H+ae/3*Rl+.12*(s()-.5),re=Dr(ce),ee=Wn(ce),I=(O,U,ie,de)=>p(B+Y*(re*U-ee*O),D+Y*ie,L+Y*(ee*U+re*O),de,T,.5),Z=r.length/3,F=I(0,.52,j*.52-.1,J);for(let[O,U]of Ll)I(O,U,j*U+.22*Math.abs(O)-.16*U*U,U<.05?X:oe);for(let O=0;O<Ll.length;O++)f.push(F,Z+1+O,Z+1+(O+1)%Ll.length)}}}let u=Rs(r,i,m,f,t,"path_clover",n?U2:G2);return u.userData.within=(n?U2:G2)[1],u.userData.leaves=c,u.userData.heads=d,u}var fr={x:-7.86,z:-19.78,half:[.622,2.778]};function Ag(e,t){let o=e-fr.x,n=t-fr.z;return Math.hypot(Dl(0,Cn(.849*o+.529*n)-fr.half[0]),Dl(0,Cn(.529*o-.849*n)-fr.half[1]))}function Rg(e,t,o){let n=Ag(e,t),a=Nn(1,Dl(0,(o-.036)/.014));if(n<.01||n>.72||!a)return 0;for(let[s,r]of Cu)if((e-s)**2+(t-r)**2<.52**2)return 0;return a*(.8+.2*Nn(1,n/.45))}var{min:Nn,max:Dl,abs:Cn,sin:Fo,cos:an,sqrt:v0,PI:x0}=Math,Lg=.62;function Hl(e,t){return Cn(e-_n.x)<_n.w/2+.2&&t>0||Cn(e-1.466)<1.16&&t<-7?0:t>0&&Nn(Cn(e+1.921),Cn(e-5.838))<.62?.55:1}var Hg=[new Pe(9075524),new Pe(15519882)],g0=[new Pe(2050616),new Pe(4160076)],Dg=[new Pe(2906680),new Pe(7117388)],Bg=[new Pe(3959354),new Pe(10927458)],Br=(e,t,o)=>{let n=ma(e,t);return o<.25+.62*(1-n)?o<.55*(1-n)?g0:Dg:Bg},Wg=[28,44];function Ls(e,t,o=t){let n=[],a=[],s=[],r=[],i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function m(p,c,d,u,l,x,v,E,[w,b],y,g=!1){let M=n.length/3,_=-l,h=u,z=.86+.28*i(),S=(H,N)=>{let A=E*H*H,W=v*N*(H<.01?.45:1),R=w.clone().lerp(b,g?Nn(1,H*1.7):H**1.2);n.push(p+u*A+_*W,c+x*H*(1-.13*H*E/x),d+l*A+h*W);let B=z*(N<0?.9:1.05)*(.78+.22*Nn(1,H*2.4));a.push(R.r*B,R.g*B,R.b*B),s.push(p,c,d,H*y)},k=g?t?[[0,1],[.36,1],[.76,.66]]:[[0,1],[.2,.84],[.42,1],[.66,.86],[.86,.46]]:o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[H,N]of k)S(H,-N),S(H,N);S(1,0);let T=M+k.length*2-2;for(let H=M;H<T;H+=2)r.push(H,H+2,H+1,H+1,H+2,H+3);r.push(T,T+2,T+1)}return{rand:i,blade:m,sown:(p,c,d=t?Wg:null)=>{let u=Rs(n,a,s,r,p,c,d),l=u.geometry.index;return u.userData.lod={near:l,far:new ge(new l.array.constructor(0),1),on:"near"},u}}}function j2(e,t,o,n=!1,a=!1,s=[]){let r=new Ee().fromArray(o).invert(),i=new K,m=new K,{rand:f,blade:p,sown:c}=Ls(4127,n,!0),{x:[d,u],z:[l,x]}=gt,v=(b,y,g,M,_,h,z,S,k=!0)=>{i.set(b,0,y).applyMatrix4(r);let T=e(i.x,i.z),H=T+Hc(i.x,T,i.z,o)-.03;m.set(g,0,M).transformDirection(r),p(i.x,H,i.z,m.x,m.z,_,h*(n?1.25:1),_*z,S??Br(i.x,i.z,f()),Nn(.42,v0(_)*.62),k)};for(let[b,y,g,M,_,h,z]of[[d,x,1,0,0,1,u-d],[d,l,1,0,0,-1,u-d],[d,l,0,1,-1,0,x-l],[u,l,0,1,1,0,x-l]]){let S=(T,H)=>[b+g*T+_*H,y+M*T+h*H],k=T=>.5+.3*Fo(T*2.3+b*3+y)+.2*Fo(T*5.9+y*2);for(let T=-.04;T<z+.04;T+=(n?.05:.03)*(.5+f())){let[H,N]=S(T,.005+.1*f()),A=Hl(H,N),W=(f()-.5)*2.5,R=k(T);A&&v(H,N,_*an(W)+g*Fo(W),h*an(W)+M*Fo(W),.07+.115*R*R*(.4+f())+.035*f(),.01+.008*f(),.45+.6*f(),f()<.72?g0:null)}for(let T=.3*f();T<z;T+=.3+1.05*f()*f()+.25*f()){let[H,N]=S(T,.03+.1*f()),A=Hl(H,N),W=f()*f(),R=3+Math.round(5*W+1.5*f()),B=(.18+.24*W)*(.55+.45*A),D=f()<.12,L=(f()-.5)*.9;if(A)for(let C=0;C<R;C++){let P=(C+.5)/R-.5,q=L+P*x0*.8+(f()-.5)*.3,Y=D&&C===1,j=B*(1-.9*P*P)*(.78+.4*f())*(Y?1.3:1),$=.1*P*(1+W);v(H+g*$,N+M*$,_*an(q)+g*Fo(q),h*an(q)+M*Fo(q),j,Y?.0032:.0085+.0065*f(),Y?.22:.42+.8*Cn(P)+.25*f(),Y?Hg:null,!Y)}}for(let T=0,H=Math.round(z*(n?9:14));T<H;T++){let N=-.5+(z+1)*f(),A=.12+Lg*f(),[W,R]=S(N,A),B=2*x0*f(),D=f();!Hl(W,R)||h>0&&Cn(W-_n.x)<_n.w/2+.4+.5*A||h<0&&Cn(W-1.466)<1.3||v(W,R,an(B),Fo(B),(.13+.15*D)*(.7+.55*A),.0075+.006*D,.4+.6*f(),null)}}let E=5167,w=()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296;if(n)for(let b=0;b<110;b++){let y=b%2?1:-1,g=b%10<2,M=g?.78+.46*w():.955+.36*w(),_=1.466+y*M,h=l-.012-(g?.045:.72)*w(),z=w()*(g?.3:1.1),S=w();i.set(_,0,h).applyMatrix4(r);let k=e(i.x,i.z),T=k+Hc(i.x,k,i.z,o)-.03,H=.1+.1*S;m.set(y*an(z),0,-Math.abs(Fo(z))).transformDirection(r),p(i.x,T,i.z,m.x,m.z,H,(.0065+.005*S)*1.45,H*(.35+.55*w()),Br(i.x,i.z,w()),Nn(.42,v0(H)*.62),!0)}if(a)for(let b=0,y=n?1700:2500;b<y;b++){let g=(2*f()-1)*(fr.half[0]+.8),M=(2*f()-1)*(fr.half[1]+.8),_=fr.x+.849*g+.529*M,h=fr.z+.529*g-.849*M,z=2*x0*f(),S=f(),k=f(),T=f(),H=e(_,h),N=Rg(_,h,H);if(!N)continue;let A=N*(.1+.13*k);p(_,H-.012,h,an(z),Fo(z),A,(.0058+.005*k)*(n?1.3:1),A*(.4+.6*T),Br(_,h,S),Nn(.42,v0(A)*.62),!0)}for(let[b,,y]of s)for(let g=0,M=n?20:28;g<M;g++){let _=2*x0*(g+f())/M,h=.08+.115*f()*f(),z=b+h*an(_),S=y+h*Fo(_),k=(.07+.12*f())*(1.1-1.6*(h-.08))*(.88+.24*an(_-3.6)),T=f();p(z,e(z,S)-.03,S,an(_+.5*(f()-.5)),Fo(_+.5*(f()-.5)),k,(.0062+.0056*f())*(n?1.25:1),k*(.36+.6*f()),Br(z,S,T),Nn(.42,v0(k)*.62),!0)}return c(t,"wall_grass")}var{hypot:Hs,min:Wr,max:Ds,sqrt:K2}=Math,X2=[.866,.5],Ng=[12,20],Cg=[new Pe(1057819),new Pe(2905401)],Pg=[new Pe(8747584),new Pe(14206592)];function Og(e,t,o,n=.045){let a=[],s=new Float32Array(e.length/3).fill(NaN),r=m=>{if(s[m]!==s[m]){let f=e[m*3+1];s[m]=f>Bt[1]+1.2?9:f-(o(e[m*3],e[m*3+2])??f-9)}return s[m]},i=0;for(let m=0;m<t.length;m+=3){let f=[t[m],t[m+1],t[m+2]],p=f.map(r);if(Wr(...p)>.012||Ds(...p)<.012)continue;let c=[];for(let g=0;g<3;g++){let M=f[g],_=f[(g+1)%3],h=p[g]-.012,z=p[(g+1)%3]-.012;if(h<0==z<0)continue;let S=h/(h-z);c.push([0,1,2].map(k=>e[M*3+k]+S*(e[_*3+k]-e[M*3+k])))}if(c.length<2)continue;let[d,u,l]=f.map(g=>[e[g*3],e[g*3+1],e[g*3+2]]),x=u.map((g,M)=>g-d[M]),v=l.map((g,M)=>g-d[M]),E=x[1]*v[2]-x[2]*v[1],w=x[0]*v[1]-x[1]*v[0],b=Hs(E,w);if(b<1e-9)continue;E/=b,w/=b;let y=Hs(c[1][0]-c[0][0],c[1][2]-c[0][2]);for(i+=y;i>=n;i-=n){let g=y?Wr(1,Ds(0,1-i/y)):0;a.push([c[0][0]+g*(c[1][0]-c[0][0]),c[0][2]+g*(c[1][2]-c[0][2]),E,w])}}return a}function Y2(e,t,o,n=!1){let{rand:a,blade:s,sown:r}=Ls(8271,n),i=Og(e.geometry.attributes.position.array,e.geometry.index.array,t,n?.085:.044);for(let[f,p,c,d]of i){let u=Hs(f-Bt[0],p-Bt[2]),l=Wr(1,Ds(0,(u-.75)/.8)),x=c*X2[0]+d*X2[1],v=1+(a()<.45+.55*l?1:0)+(a()<.55*l?1:0);if(!(a()<.26*(1-l)))for(let E=0;E<v;E++){let w=.004+.05*a()*a(),b=.05*(a()-.5),y=f+c*w-d*b,g=p+d*w+c*b,M=t(y,g);if(M==null)continue;let _=a()<.16+.34*l?-1:1,h=(a()-.5)*1.5,z=Hs(_,h),S=(c*_-d*h)/z,k=(d*_+c*h)/z,T=(.06+.075*a()+.05*l*a())*(_<0?.85:1),H=(.006+.0048*a())*(n?1.3:1);s(y,M-.012,g,S,k,T,H,T*(.4+.55*a()),a()<.015?Pg:x+.5*(a()-.5)>.05?Br(y,g,.62*a()):a()<.6?Cg:g0,Wr(.3,K2(T)*.5),!0)}}for(let f=0,p=n?44:120;f<p;f++){let c=6.2832*a(),d=.55+1.42*a()**.7,u=Bt[0]+d*Math.cos(c),l=Bt[2]+d*Math.sin(c),x=3+(a()*3|0),v=6.2832*a(),E=a();for(let w=0;w<x;w++){let b=v+(w/x-.5)*2.4+.3*a(),y=u+.035*Math.cos(b),g=l+.035*Math.sin(b),M=t(y,g),_=(.075+.085*E)*(.75+.5*a());M!=null&&s(y,M-.012,g,Math.cos(b),Math.sin(b),_,(.007+.005*a())*(n?1.3:1),_*(.45+.5*a()),Br(y,g,.75*a()),Wr(.3,K2(_)*.5),!0)}}let m=r(o,"root_grass",Ng);return m.userData.points=i.length,m}function Z2(e,t){let o=e.geometry.attributes.position,n=e.geometry.attributes.color;for(let a=0;a<o.count;a++){let s=o.getY(a);if(s>Bt[1]+.9)continue;let r=t(o.getX(a),o.getZ(a));if(r==null)continue;let i=Wr(1,Ds(0,(Hs(o.getX(a)-Bt[0],o.getZ(a)-Bt[2])-.5)/.6));n.setW(a,Wr(1,Ds(0,(s-r)/(.13+.07*i))))}n.needsUpdate=!0}var y0=(e,t,o)=>[new Pe(e).multiplyScalar(o),new Pe(t).multiplyScalar(o)],Fg=[y0(7314508,10668902,1.16),y0(6789200,9224028,1.12)],qg=[y0(6263372,8829278,1.06),y0(5803084,7777368,1.04)],{min:Q2,max:Bl,sin:Ig,cos:Gg,sqrt:Ug,PI:Vg}=Math,Pa={f:[-3.1,3.2],r:[-3.2,2.6]},J2=e=>Q2(1,Bl(0,(e-.06)/.05));function $g(e,t,o){let{things:n,feet:a,edge:s}=El(e,t),r=J2(o);return n<.015||s>.16||!r?0:(.66+.34*Q2(1,Bl(0,(s+.3)/.55)))*(a<0?.55:1)}function ep(e,t,o=!1){let{rand:n,blade:a,sown:s}=Ls(7841,!0),r=o?8200:14500;for(let i=0;i<r;i++){let m=qe.x+Pa.f[0]+(Pa.f[1]-Pa.f[0])*n(),f=qe.z+Pa.r[0]+(Pa.r[1]-Pa.r[0])*n(),p=2*Vg*n(),c=n(),d=n(),u=n(),l=n(),x=n(),v=e(m,f),E=v==null?0:$g(m,f,v);if(!E||x>J2(v)||l>1.1-4*Bl(0,El(m,f).edge))continue;let w=E*(.065+.065*d);a(m,v-.006,f,Gg(p),Ig(p),w,(.0046+.0036*d)*(o?1.4:1),w*(.36+.6*u),(ma(m,f)>.3+.4*c?Fg:qg)[u>.5?0:1],.3*Ug(w),!0)}return s(t,"camp_grass")}var tp=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var jg=xo.has("house"),op={front:4.24,rear:4.28};function np(e,t,o,n,a,s,r){let i=f=>new t.Color(...f.map(p=>p/255)).convertSRGBToLinear(),m={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:i(o.lit_srgb)},uFrontLit:{value:i(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:i(o.shade_srgb)},uRearShade:{value:i(o.rear_shade_srgb)},uPlasterMedian:{value:i(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:n,uPlasterLive:r,uWallSun:er,uNoSun:Jo,uLimeTile:la.lime,uWallTile:ut,uShMatrix:a.matrix,uShMap:a.map,uShNear:a.near,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:to.rect,uHwOpenSpan:to.span,uHwOpenNo:to.no,uHwOpenKind:to.kind};fs.sun=n,fs.live=r,e.onBeforeCompile=f=>{Object.assign(f.uniforms,m),f.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),f.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+Hi+Si+An+Nd+fa+tp+ru+Ic+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+f.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 n=normalize(vPlasterNormal);


      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(n,radial)<0.) n=-n;





      float meld=0.;



      float wall=step(.5,vWallAxis);
      float edge_;
      vec3 square, corner45;
      {
        vec2 q=vPlasterLocal.xy;
        float dxE=min(abs(q.x-uWearBounds.x),abs(q.x-uWearBounds.z));
        float dyE=min(abs(q.y-uWearBounds.y),abs(q.y-uWearBounds.w));
        vec3 other=vec3(n.z,0.,-n.x);
        if(dot(other,radial)<0.) other=-other;
        float was=wall;
        if(max(dxE,dyE)<.56) wall=step(dxE,dyE);
        if(was!=wall){ vec3 t=n; n=other; other=t; }
        float dCorner=wall>.5 ? dyE : dxE;



        meld=1.-smoothstep(.088,.50,dCorner); edge_=dCorner;
        square=n; corner45=normalize(n+other);
        n=normalize(mix(n,other,.5*meld));
      }


      float long_=wall>.5?.5*meld:1.-.5*meld;
      vec3 key=normalize(mix(vec3(.840,.242,.485),uPlasterSun,uPlasterLive));
      float facing=smoothstep(-.04,.72,dot(n,key));


      float behind=step(.5*(uWearBounds.y+uWearBounds.w),vPlasterLocal.y);
      facing=mix(facing,mix(smoothstep(-.04,.72,dot(square,key)),smoothstep(-.04,.72,dot(corner45,key)),meld),behind);


      float dim_=uNoSun, back_=0.;
      { float mine_=smoothstep(-.04,.72,dot(square,key)), next_=smoothstep(-.04,.72,dot(corner45*1.41421-square,key)); back_=behind*(1.-smoothstep(.02,.22,max(mine_,next_))); dim_=max(uNoSun,back_); facing=mix(facing,mix(mine_,next_,.5*meld),dim_);
        meld=mix(meld,1.-smoothstep(.088,.30,edge_),back_); }





      vec2 toEdge=.5*(uWearBounds.zw-uWearBounds.xy)-abs(vPlasterLocal.xy-.5*(uWearBounds.xy+uWearBounds.zw));
      float turn=(1.-smoothstep(.10,.50,toEdge.x))*(1.-smoothstep(.10,.50,toEdge.y));


      float skim=1.-smoothstep(.20,.45,abs(dot(square,key))), texel=1./(length(vec3(uShMatrix[0].x,uShMatrix[1].x,uShMatrix[2].x))*float(textureSize(uShMap,0).x));
      plasterSh=vShCoord+uShMatrix*vec4(n*max(.025,4.*texel*skim)+corner45*.12*turn,0.);
      shFaces=facing; shNear=1.; float visibility=mix(1.,meadowShadow(vec3(0.,0.,min(1.,4.*turn))),uPlasterLive);

      visibility*=1.-min(1.,2.*turn)*smoothstep(4.36,4.50,vPlasterLocal.z);
      float light=facing*visibility;

      if(uShLite<1.5&&meld>0.) light=mix(light,turnedLight(light,vPlasterLocal),(1.-uNoSun)*smoothstep(.0,.15,meld)*(1.-smoothstep(.014,.030,length(fwidth(vPlasterLocal.xy)))));

      float round_soft=meld; if(uShLite<1.5&&meld>0.&&meld<1.){ meld=mix(meld,turnedLight(meld,vPlasterLocal),(1.-dim_)*(1.-.75*behind)*(1.-smoothstep(.014,.030,length(fwidth(vPlasterLocal.xy))))); long_=wall>.5?.5*meld:1.-.5*meld; }

      float cast_=0.; if(uShLite<1.5&&wall<.5&&vPlasterLocal.y<.5*(uWearBounds.y+uWearBounds.w)&&light>.02){ vec2 at_=vec2(vPlasterLocal.x,vPlasterLocal.z); float px_=max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal)));
        cast_=castShade(at_,0.,px_,uWallSun)*(1.-smoothstep(.0,.8,round_soft))*smoothstep(.0,.5,light); }
      else if(uShLite<1.5&&light>.10&&uNoSun<.99){ float id_=wall>.5?(vPlasterLocal.x<.5*(uWearBounds.x+uWearBounds.z)?2.:3.):1.; vec2 al_=(id_>2.5?1.:-1.)*vec2(square.z,-square.x);
        cast_=sideShade(vec2(wall>.5?vPlasterLocal.y:vPlasterLocal.x,vPlasterLocal.z),id_,vec3(dot(key.xz,al_),key.y,dot(key,square)),max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal))))*(1.-smoothstep(.0,.8,round_soft))*smoothstep(.10,.5,light)*(1.-uNoSun); }
      vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uPlasterMedian,vec3(.52),vec3(1.45)),.88);


      vec2 q=vPlasterLocal.xy;
      float edge=min(min(length(q-uWearBounds.xy),length(q-uWearBounds.zy)),
                     min(length(q-uWearBounds.zw),length(q-uWearBounds.xw)));
      float corner=1.-smoothstep(.025,.34,edge);
      float foot=1.-smoothstep(.02,.72,vPlasterLocal.z);
      float exposed=1.-smoothstep(.76,.97,dot(diffuseColor.rgb/uPlasterMedian,vec3(.3333)));
      pigment*=1.-exposed*(.18*corner+.085*foot);


      pigment=mix(pigment,mix(vec3(1.),pigment,uSideTextureStrength),vQuietSide);

      if(uGablePaint>.5){
        vec3 old=(diffuseColor.rgb/uGableMedian-vec3(1.));
        pigment=clamp(vec3(1.)+old*.55,vec3(.80),vec3(1.22));
      }




      pigment=mix(pigment,vec3(1.),.85*meld);
      pigment=max(pigment,vec3(.84));
      vec3 shade=mix(uPlasterShade,uRearShade,smoothstep(uWearBounds.w-.54,uWearBounds.w-.05,vPlasterLocal.y));
      float front=1.-smoothstep(uWearBounds.y+.05,uWearBounds.y+.20,vPlasterLocal.y);
      vec3 lit=mix(uPlasterLit,uFrontLit,front);
      pigment=mix(pigment,vec3(1.),.54*front);




      float around=behind*mix(mix(1.,meld,wall),mix(1.-.5*meld,.5*meld,wall),back_);
      pigment=mix(pigment,vec3(1.),.59*around);
      shade+=vec3(.128,.105,.086)*around;



      float nearEave=(1.-smoothstep(.06,.42,4.39-vPlasterLocal.z))*step(vPlasterLocal.z,4.43);
      float longWall=1.-smoothstep(.10,.24,min(abs(vPlasterLocal.y-uWearBounds.y),abs(vPlasterLocal.y-uWearBounds.w)));
      float eaveOcclusion=1.-.30*nearEave*longWall;



      float skyFill=smoothstep(.05,4.25,vPlasterLocal.z);
      vec3 bounce=mix(vec3(.204,.165,.111),vec3(.174,.17,.179),skyFill);
      float wrap=.82+.18*max(0.,dot(n,key));


      vec3 fill=mix(shade,lit,.065)+bounce*wrap;


      float meadow=exp(-max(vPlasterLocal.z,0.)*.62), above=smoothstep(.9,5.2,vPlasterLocal.z); above=mix(above,max(above,.62),uNoSun);
      vec3 seen=mix(mix(vec3(1.),vec3(1.15,1.09,.76),meadow*(1.-.5*behind*long_)*(1.-.85*uNoSun)),vec3(.84,.96,1.23),above*(1.-.35*behind*long_));
      fill*=mix(vec3(1.),seen/dot(seen,vec3(.2126,.7152,.0722))*(1.+.10*meadow),.85);


      float wash_=wall*(1.-meld), up_=clamp(vPlasterLocal.z/5.6,0.,1.);
      vec3 clear_=mix(mix(vec3(1.20,1.10,.56),vec3(1.09,.925,1.13),smoothstep(.02,.40,up_)),vec3(.82,.96,1.40),smoothstep(.42,1.,up_)), eye_=vec3(.2126,.7152,.0722);
      fill=mix(fill,dot(fill,eye_)*mix(1.62,1.12,step(.5*(uWearBounds.x+uWearBounds.z),q.x))*clear_/dot(clear_,eye_),.85*wash_);
      outgoingLight=mix(fill,lit,light)*pigment*sceneShadowContrast(light)*eaveOcclusion;

      float rain_=0., worn_=0., crack_=0., under_=9.;
      ${Cd}
      vec3 lamp_=porchLight(vec3(q.x,vPlasterLocal.z,-vPlasterLocal.y),vec3(0.,0.,-1.),1./gl_FragCoord.w)*(behind*long_*(1.-.8*light))*vec3(.60,.54,.46)*mix(vec3(1.),pigment,.5); outgoingLight+=lamp_;

      vec2 coat_; { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        coat_=vec2(round_,vPlasterLocal.z); }


      float shaded=1.-uWallSun*light;

      float slate_=mix(wall*(1.-meld),wall>.5?1.-.25*meld:.75*meld,dim_);
      if(slate_>0.){ float own=slate_*shaded; vec2 side_=vec2(q.y-uWearBounds.y+(q.x>.5*(uWearBounds.x+uWearBounds.z)?17.:0.),vPlasterLocal.z);
        outgoingLight*=mix(vec3(1.),vec3(.35,.393,.382)*mix(vec3(1.),vec3(1.46,1.53,1.64),mix(sideDabs(side_,max(fwidth(side_.x),fwidth(side_.y))),.4,meld*dim_)),own); }

      outgoingLight*=mix(vec3(1.),vec3(.775,.815,.885),behind*long_);


      { float near_=max(.42*around,wall*(1.-meld))*(1.-light)*(1.-smoothstep(.0,.05,dot(lamp_,eye_)));
        vec3 air_=mix(mix(vec3(1.20,1.10,.70),vec3(1.02,.96,1.13),smoothstep(.0,.36,up_)),vec3(.86,.97,1.34),smoothstep(.24,1.,up_));

        vec3 far_air=mix(mix(vec3(1.13,1.14,.63),vec3(1.0,.985,1.10),smoothstep(.0,.42,up_)),vec3(.80,.97,1.46),smoothstep(.20,.95,up_)); float afar_=smoothstep(.012,.042,length(fwidth(vPlasterLocal)));

        air_=mix(air_,uShLite<1.5?mix(vec3(.90,1.0,1.17),far_air,.25+.75*afar_):far_air,wall*(1.-meld));
        outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*air_/dot(air_,eye_),.80*near_+(uShLite<1.5?.12*wall*(1.-meld)*near_*(1.-afar_):0.)); }


      if(uShLite<1.5) outgoingLight*=paintedWall(coat_,vec2(dot(key,vec3(n.z,0.,-n.x)),key.y),light*(1.-.7*cast_)*(1.-uNoSun),max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal))),rain_*(1.-.45*uNoSun),worn_,crack_,vec4(wall*(1.-meld)*(1.-.62*uNoSun),.85*behind*long_*(1.-smoothstep(.0,.05,dot(lamp_,eye_))),under_,uNoSun*(1.-behind)*long_*(1.-smoothstep(.0,.05,dot(lamp_,eye_)))));
      if(cast_>0.) outgoingLight*=castTone(cast_,vPlasterLocal.z);


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${jg?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${op.rear},${op.front},front),4.16,smoothstep(.055,.14,fw));
        float band=smoothstep(eaveEdge-fw,eaveEdge+fw,zb)*step(zb,4.43)*longWall;
        outgoingLight=mix(outgoingLight,mix(vec3(.034,.019,.011),vec3(.100,.052,.020),smoothstep(.055,.14,fw)),band*.88);
        if(uGablePaint>.5){


          float own=(1.-meld)*shaded;
          outgoingLight*=mix(vec3(1.),vec3(.86,.90,.97),own);
          float dab=smoothstep(1.06,1.38,dot(pigment,vec3(1./3.)));
          outgoingLight=mix(outgoingLight,vec3(.097,.107,.110),dab*own*.75);
        }
        float footW=1.-smoothstep(.02,.24,vPlasterLocal.z);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.0,.84,.55),footW*.85);
      }`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Kg={z:.958,top:4.55},Xg={z:.99,top:4.538};function rp({v:e,tri:t,grain:o}){let n=No[0],a=(n.x[0]+n.x[1])/2,s=9794382,r=7096885,i=(d,u,l,x,v)=>{t(d,u,l,v),t(d,l,x,v)};function m(d,u,l,x,v,E,w,b,y,g,M=!1){let _=S=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,T])=>{let H=k*v/2,N=T*E/2,A=d(u+H,l+N,x+S);return A.uv=M?[N+l,H+u+S,.8]:[H+u,N+l+S,.8],A}),h=_(0),z=_(w);o(S=>S.uv),i(...z,b),i(...h.slice().reverse(),y);for(let S=0;S<4;S++){let k=(S+1)%4;i(h[S],h[k],z[k],z[S],S===2?g:y)}o(null)}function f(d,u){let l=-6.91+.558*u,x=4.218,v=.683*u,E=(h,z=0)=>{let S=.043-z;return[d(l-S,x+z,h),d(l+S,x+z,h),d(l+S,x+.144,h),d(l-S,x+.144,h)]},w=E(.01),b=E(.244),y=E(.25,.005);for(let h of[0,1,3]){let z=(h+1)%4;o(S=>[S.z+v,(h?S.y:S.x)+.59*v,.8]),i(w[h],w[z],b[z],b[h],r),i(b[h],b[z],y[z],y[h],s)}let g=.33*Math.sin(u*2.64);o(h=>{let z=h.x-a-l,S=z/.038+g;return[v+1.6*z,.37*v+.87*(h.y-x)-.016*S*S,.9]});let M=y[0],_=y[3];for(let h=1;h<=4;h++){let z=y[0].clone().lerp(y[1],h/4),S=y[3].clone().lerp(y[2],h/4);i(M,z,S,_,s),M=z,_=S}o(null)}function p(){let d=(u,l,x)=>e(a+u,l,n.hinge[1]+x);for(let u=0;u<23;u++)f(d,u);c(e,Kg)}function c(d,{z:u,top:l}){let x=-5.355,v=0;for(;x<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-x),w=l+.006*Math.sin(v*1.73),b=.004*Math.sin(v*3.1+.6);m(d,x+E/2,(w+l-.08)/2,u-.03+b,E+.001,w-l+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),x+=E,v++}m(d,1.465,l-.041,u-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:p,rear:()=>c((d,u,l)=>e(2.93-d,u,-7.025-l),Xg)}}function ap(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),n=e.getY(t),a=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;n>a&&n>4.3&&e.setY(t,a)}}var Pn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Oa={v:.508,height:.056,run:.42};function sp(e){let{position:t,uv:o}=e.attributes,n=e.index,a=new Set,s=new Set;for(let i=0;i<n.count;i+=3){let m=[n.getX(i),n.getX(i+1),n.getX(i+2)],f=m.every(p=>(t.getX(p)<-4.95||t.getX(p)>7.87)&&t.getY(p)>4.3&&o.getY(p)>.74&&o.getY(p)<.775);m.forEach(p=>(f?a:s).add(p))}let r=0;for(let i of a)if(!s.has(i)){let m=t.getX(i),f=t.getY(i),p=t.getZ(i),c=f+.8167*Math.abs(p+3.5125)-8.057,d=Math.min(1,Math.max(0,m<0?-4.98-m:m-7.91)/.4);o.setXY(i,p*Oa.run,Oa.v+Oa.height*Math.min(1,Math.max(0,d>.9?.5+c*3.2:d*.5))),r++}return{count:r,shared:a.size-r}}function ip(e){let{position:t,uv:o}=e.attributes,n=e.index,a=d=>{let u=t.getX(d),l=t.getY(d),x=t.getZ(d);return(u<Pn.x[0]||u>Pn.x[1])&&l>Pn.y[0]&&l<Pn.y[1]&&x>Pn.z[0]&&x<Pn.z[1]},s=d=>t.getX(d)>7.89&&t.getY(d)>.004&&t.getY(d)<.09&&t.getZ(d)>-5.85&&t.getZ(d)<-4.57,r=d=>t.getX(d)>7.88&&t.getX(d)<7.915&&t.getZ(d)>.705&&t.getZ(d)<.74&&t.getY(d)>3.9&&t.getY(d)<4.74,i=new Set,m=new Set,f=0,p=0;for(let d=0;d<n.count;d+=3){let u=[n.getX(d),n.getX(d+1),n.getX(d+2)];if(u.every(s)){for(let x=1;x<3;x++)n.setX(d+x,u[0]);f++}if(u.every(r)){for(let x=1;x<3;x++)n.setX(d+x,u[0]);p++}let l=u.every(a)?i:m;u.forEach(x=>l.add(x))}let c=0;for(let d of i)if(!m.has(d)){let u=t.getX(d),l=t.getY(d),x=t.getZ(d);o.setXY(d,(u+x)*Oa.run,Oa.v+Oa.height*(l-Pn.y[0])/(Pn.y[1]-Pn.y[0])),c++}return{count:c,shared:i.size-c,planks:f,ribbons:p}}function cp(e,t,o,n=[],a=!1){let s=(w,b,y)=>new e.Vector3(w,b,y),r=[],i=[],m=[],f=null;function p(w,b,y,g){let M=new e.Color(g);for(let _ of[w,b,y])r.push(_.x,_.y,_.z),i.push(M.r,M.g,M.b),f?m.push(...f(_)):m.push(0,0,0)}function c(w,b,y,g){let M=b.clone().sub(w).normalize(),_=M.clone().cross(Math.abs(M.z)<.9?s(0,0,1):s(0,1,0)).normalize(),h=M.clone().cross(_),z=S=>_.clone().multiplyScalar(y*Math.cos(S*Math.PI/3)).addScaledVector(h,y*Math.sin(S*Math.PI/3));for(let S=0;S<6;S++){let k=z(S),T=z(S+1),H=w.clone().add(k),N=b.clone().add(k),A=w.clone().add(T),W=b.clone().add(T);p(H,A,N,g),p(A,W,N,g),p(b,N,W,g)}}function d(w){let b=new e.BufferGeometry;b.setAttribute("position",new e.Float32BufferAttribute(r,3)),b.setAttribute("color",new e.Float32BufferAttribute(i,3)),b.computeVertexNormals(),b.computeBoundingBox(),b.computeBoundingSphere();let y=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});b.setAttribute("mill",new e.Float32BufferAttribute(m,3)),y.customProgramCacheKey=()=>"painted-sills",y.onBeforeCompile=M=>{M.uniforms.uWoodTile=ut,M.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),M.fragmentShader=qt+`varying vec3 vMill;
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(y),ba(y);let g=new e.Mesh(b,y);return g.name=w,g.userData.doorHardware=!1,g.userData.houseWarp=!0,g.userData.keepPainted=!0,g.receiveShadow=!0,o.add(g),g}let u=w=>{let b=w.geometry.boundingBox;return b.max.x-b.min.x<b.max.z-b.min.z?"gable":b.min.z>-3.52?"front":"rear"},l=0;function x(w,b,y,{door:g,pair:M,wall:_,underEave:h,sunk:z=0}){let S=b/2,k=y/2,T=g?.092:.066,H=[4601385,11045210,7760717,11835493,5589042];function N(B,D,L,C,P,q,Y,j=H){let $=P/2,ne=Math.min(.011,$*.42),X=[[-$,q],[-$,Y-ne],[-$+ne,Y],[$-ne,Y],[$,Y-ne],[$,q]],oe=++l*.381;function J(re){return X.map(([ee,I])=>{let Z=B?w(D+ee,L+re,I):w(D+re,L+ee,I);return Z.boardUV=[re+oe,ee+I*.46+oe*.37,1],Z})}let ae=J((B?-1:1)*C/2),ce=J((B?1:-1)*C/2);f=re=>re.boardUV;for(let re=0;re<5;re++)p(ae[re],ae[re+1],ce[re],j[re]),p(ce[re],ae[re+1],ce[re+1],j[re]),re>0&&re<5&&(p(ae[0],ae[re],ae[re+1],6047541),p(ce[0],ce[re],ce[re+1],7559744));f=null}let A=[3615524,7821113,5325358,8874305,4272676],W=S+(g?.006:-.025),R=2*(W+T);for(let B of[-1,1]){let D=B*(W+T/2);N(!0,D,0,y,T,-.028,.053-z),N(!0,B*(W+.008),0,y,.016,.049,.067,A);for(let L of[k-.072,.082-k])c(w(D,L,.05),w(D,L,.058),.007,5193004)}if(h)_==="front"?(N(!1,0,k+.028,R,.056,-.026,.065),l+=2,N(!1,0,k+.064,R+.056,.022,.008,.094,A)):(l+=3,N(!1,0,k+.069,R+.104,.022,.008,.118,A));else{if(N(!1,0,k+.031,R,.062,-.026,.064),N(!1,0,k+.069,R+.044,.018,-.019,.077,A),N(!1,0,k+.095,R+.106,.034,-.025,g?.16:.108),M&&N(!0,0,0,y,.082,-.012,.063),g||M)return;N(!1,0,k+.117,R+.119,.013,.008,.116,A)}for(let B of[-k*.685,k*.67]){let D=W-.011;c(w(D,B-.042,.071),w(D,B+.042,.071),.012,5784622),c(w(D,B+.028,.071),w(D,B+.043,.071),.013,12095838)}if(_==="front"){N(!1,0,-k-.026,R,.055,-.026,.053);return}N(!1,0,-k-.063,R-.071,.072,-.032,.054,A),N(!1,0,-k-.015,R+.102,.049,-.036,.157),N(!1,0,-k-.047,R+.067,.017,.021,.135,A);for(let B of[-1,1]){let D=B*(S-.053),L=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],C=Y=>L.map(([j,$])=>w(D+Y*.025,j-k,$)),P=C(-1),q=C(1);for(let Y=1;Y<P.length;Y++)p(P[Y-1],q[Y-1],P[Y],5323305),p(q[Y],q[Y-1],P[Y],6769974),Y>1&&(p(P[0],P[Y-1],P[Y],5654063),p(q[0],q[Y-1],q[Y],8480330))}}let v=rp({v:s,tri:p,grain:w=>{f=w}}),E={};for(let w of[...n].sort((b,y)=>u(b).localeCompare(u(y)))){let H=function(A,W,R,B,D){let L=R*.5,C=[[-B,-.003],[-B,D-.005],[-B*.65,D],[B*.65,D],[B,D-.005],[B,-.003]],P=C.map(([j,$])=>A?T(W+j,-L,$):T(-L,W+j,$)),q=C.map(([j,$])=>A?T(W+j,L,$):T(L,W+j,$)),Y=A?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let j=0;j<5;j++)p(P[j],P[j+1],q[j],Y[j]),p(q[j],P[j+1],q[j+1],Y[j])},b=u(w),y=E[b]??={start:r.length/3,count:0};if(!y.count&&a&&b!=="gable"){b==="front"?v.porch():v.rear();let A=No[b==="front"?0:1];x((W,R,B)=>s((A.x[0]+A.x[1])/2+A.side*W,(A.y[0]+A.y[1])/2+R,A.hinge[1]+A.side*B),A.x[1]-A.x[0],A.y[1]-A.y[0],{door:!0,sunk:b==="rear"?.035:0})}let g=w.geometry.boundingBox,M=g.getCenter(s()),_=g.getSize(s()),h=_.z>_.x,z=h?s(Math.sign(M.x-1.47),0,0):s(0,0,Math.sign(M.z+3.52)),S=s(0,1,0).cross(z),k=Math.max(_.x,_.z),T=(A,W,R)=>M.clone().addScaledVector(S,A).addScaledVector(z,R).setY(M.y+W);c(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),c(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),H(!0,0,.94*_.y,.016*k,.026),H(!1,0,.91*k,.009*_.y,.02);for(let A of[-1,1])H(!0,A*.452*k,.94*_.y,.012*k,.022),H(!1,A*.462*_.y,.92*k,.008*_.y,.023);b==="rear"&&M.y<2.4&&M.x>3?M.x<4.666&&x((A,W,R)=>T(A-k*.5,W,R),2*k,_.y,{pair:!0}):x(T,k,_.y,{wall:b,underEave:!h&&M.y>2.4}),y.count=r.length/3-y.start}r.length&&(d("window_beads").userData.sashRanges=E)}var{sin:qo,cos:Nr,PI:sn,min:Fa,max:w0,hypot:lp}=Math,Wl=2*sn,dp=100,mp=200,Yg={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Ie=Yg,Nl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},pp=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function hp(e,t){let[o,n]=pp(t),a=(f,p,c)=>[t.x[0]+f,t.y[0]+p,t.hinge[1]+t.side*c],s=[],r=e.count;e.shift=f=>{let p=a(...f);return s.push(p),p};function i(f,p){let c=e.index.length,d=a(...f);p();let u=0;for(let l=c;l<e.index.length;l+=3){let[x,v,E]=[0,1,2].map(w=>s[e.index[l+w]-r].map((b,y)=>b-d[y]));u+=x[0]*(v[1]*E[2]-v[2]*E[1])+x[1]*(v[2]*E[0]-v[0]*E[2])+x[2]*(v[0]*E[1]-v[1]*E[0])}if(u<0)for(let l=c;l<e.index.length;l+=3){let x=e.index[l+1];e.index[l+1]=e.index[l+2],e.index[l+2]=x}}function m(f,[p,c],d,u,{r:l=.005,id:x=1,kind:v=Ie.wood,edges:E=[v,v],rows:w=4,dip:b=0,ends:y=!0}={}){let g=(d[0]+d[1])/2,M=(d[1]-d[0])/2,_=(p+c)/2,h=(N,A)=>b&&A>g?b*w0(0,1-((N-_)/(.4*(c-p)))**2)**2:0,z=(N,A,W)=>{let R=A-h(N,A);return f==="y"?[A,N,W]:[N,R,W]},S=l>0,k=S?[[[d[0]+l,u[1]],[d[1]-l,u[1]],v],[[d[1]-l,u[1]],[d[1],u[1]-l],Ie.arris],[[d[1],u[1]-l],[d[1],u[0]+l],E[1]],[[d[1],u[0]+l],[d[1]-l,u[0]],Ie.arris],[[d[1]-l,u[0]],[d[0]+l,u[0]],v],[[d[0]+l,u[0]],[d[0],u[0]+l],Ie.arris],[[d[0],u[0]+l],[d[0],u[1]-l],E[0]],[[d[0],u[1]-l],[d[0]+l,u[1]],Ie.arris]]:[[[d[0],u[1]],[d[1],u[1]],v],[[d[1],u[1]],[d[1],u[0]],E[1]],[[d[1],u[0]],[d[0],u[0]],v],[[d[0],u[0]],[d[0],u[1]],E[0]]],T=([N,A])=>[Fa(d[1]-l,w0(d[0]+l,N)),Fa(u[1]-l,w0(u[0]+l,A))],H=S?[[p,p+l,1,0],[p+l,c-l,w],[c-l,c,1,1]]:[[p,c,w]];e.id=x,i(z(_,g,(u[0]+u[1])/2),()=>{for(let[N,A,W]of k)for(let[R,B,D,L]of H)e.net(D,1,(C,P)=>{let q=[N[0]+(A[0]-N[0])*C,N[1]+(A[1]-N[1])*C],Y=R+(B-R)*P;(L===0&&P===0||L===1&&P===1)&&(q=T(q)),e.put(z(Y,...q),Y-_,q[0]-g,L===void 0?W:Ie.arris)});if(y)for(let N of[p,c])e.net(1,1,(A,W)=>e.put(z(N,d[0]+l+A*2*(M-l),u[0]+l+W*(u[1]-u[0]-2*l)),A*2*M,W*(u[1]-u[0]),Ie.end));if(y){let N=e.index.length;for(let A=N-6;A<N;A+=3){let W=e.index[A+1];e.index[A+1]=e.index[A+2],e.index[A+2]=W}}})}return{W:o,H:n,at:a,solid:i,stock:m}}function fp(e,t,o){let{a:n,y:a,w:s,tall:r}=e,i=s+o;if(!r)return Array.from({length:t+1},(p,c)=>[n+i*Nr(c/t*Wl),a+i*qo(c/t*Wl)]);let m=Array.from({length:t-5},(p,c)=>[n+i*Nr(c/(t-6)*sn),a+.04+i*qo(c/(t-6)*sn)]),f=a-r-o;return[...m,m.at(-1),[n-i,f],[n-i,f],[n+i,f],[n+i,f],m[0]]}function Zg(e,t,o){let n=Nl[t.id],{W:a,H:s,solid:r,stock:i}=hp(e,t),m=-kc,f=0;n.planks.forEach((v,E)=>{let w=E===n.planks.length-1,b=w?a:f+v,y=.0011*qo(E*2.4+1);i("y",[.004,s],[f,b],[m-y,y],{r:o?.0058:0,id:E+1,edges:[E?Ie.dark:Ie.wood,w?Ie.wood:Ie.dark],rows:4}),f=b});for(let[v,E]of n.straps.entries()){i("a",[.046,a-.046],[E-n.ledge,E+n.ledge],[m-.03,m+.001],{r:o?.009:0,id:8+v,rows:4});let w=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],b=o?w:w.filter((y,g)=>[0,1,4,6,9,11,13].includes(g));if(e.id=20+v,r([.11,E,-.002],()=>{for(let y=0;y<(o?4:1);y++)e.net(b.length-1,1,(g,M,_,h)=>{let[z,S]=b[h],k=Fa(.0042,S*.45),T=.0062-.0016*z/.23,H=o?[[-S,-.002],[-S+k,T],[0,T+(z>.176?.0036:.0012)],[S-k,T],[S,-.002]][y+_]:[_?S:-S,.005];e.put([z,E+H[0],H[1]],z,H[0],Ie.iron)})}),r([0,E,0],()=>e.turned([0,E,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Ie.iron,o?8:5)),o)for(let y of[.046,.118])r([y,E,.004],()=>e.turned([y,E,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Ie.iron,7));if(o)for(let y=0;y<5;y++){let g=.105+y*(a-.21)/4;r([g,E,m-.029],()=>e.turned([g,E,m-.029],[0,0,-1],[[0,.008],[.0046,0]],Ie.iron,6))}}let{light:p}=n,c=o?p.tall?30:28:14;for(let[v,E]of[[.001,1],[m-.001,-1]]){e.id=30+E;let w=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],b=0,y=w.map(([h])=>fp(p,c,h));r([p.a,p.y,v],()=>e.net(w.length-1,y[0].length-1,(h,z,S,k)=>{S||(b=k?b+lp(w[k][0]-w[k-1][0],w[k][1]-w[k-1][1]):0),e.put([...y[k][S],v+E*w[k][1]],h*(p.tall?1.05:.75),b,Ie.turned)}));let g=fp(p,c,.001),M=v+E*.003;r([p.a,p.y,v-E*.02],()=>{let h=e.put([p.a,p.y,M],0,0,Ie.pane),z=g.map(([S,k])=>e.put([S,k,M],S-p.a,k-p.y,Ie.pane));for(let S=1;S<z.length;S++)e.index.push(h,z[S-1],z[S])});let _=(h,z,S)=>i(h,z,[S-.0055,S+.0055],E>0?[M-.002,M+.0105]:[M-.0105,M+.002],{r:o?.003:0,id:40,kind:Ie.turned,rows:1,ends:!1});p.tall?(_("y",[p.y-p.tall,p.y+.04+p.w],p.a),_("a",[p.a-p.w,p.a+p.w],p.y+.012)):(_("y",[p.y-p.w,p.y+p.w],p.a),_("a",[p.a-p.w,p.a+p.w],p.y))}let[d,u]=n.hand;for(let[v,E]of[[.001,1],[m-.001,-1]]){e.id=50;let w=(b,y)=>1+(y<.45?(n.ring?.115:.05)*Nr((n.ring?4:6)*b):0);if(r([d,u,v],()=>e.turned([d,u,v],[0,0,E],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Ie.iron,o?20:8,w)),o){let b=u-.118;r([d,b,v],()=>e.turned([d,b,v],[0,0,E],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Ie.iron,18,y=>1/lp(Nr(y)/.62,qo(y)/1.25)*1)),r([d,b,v],()=>e.turned([d,b+.006,v+E*.0046],[0,0,E],[[0,.0058],[2e-4,0]],Ie.dark,10)),r([d,b,v],()=>e.net(1,1,(y,g)=>e.put([d+(y-.5)*(.004+.004*(1-g)),b-.013+g*.018,v+E*.0048],0,0,Ie.dark)))}if(e.id=50+dp,r([d,u,v+E*.019],()=>e.turned([d,u,v+E*.019],[0,0,E],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Ie.iron,o?12:6)),n.ring){let y=o?20:10,g=Array.from({length:y+1},(M,_)=>{let h=_/y*Wl+sn/2;return[d+.046*Nr(h),u-.046+.006+.046*qo(h),v+E*(.03-.012*(1-qo(h)))]});r([d,u-.046,v+E*.03],()=>e.cord(g,M=>.0056+.0026*qo(sn*M)**4,Ie.iron,o?6:4,null,[0,0,1]))}else{let b=o?15:6,y=Array.from({length:b+1},(g,M)=>{let _=M/b,h=w0(0,_-.8)/.2;return[d-.15*Fa(_/.8,1)-.013*qo(h*sn*.9),u+.01*qo(_*sn)-.005*_-.016*(1-Nr(h*sn*.9)),v+E*(.034+.01*qo(Fa(1,_*2.2)*sn/2))]});r([d-.07,u,v+E*.04],()=>e.cord(y,g=>g<.001||g>.999?4e-4:.0118-.0052*g+.0022*qo(sn*Fa(1,g/.8))**2,Ie.iron,o?8:5,g=>1+.16*Nr(2*g),[0,0,1]))}}let l=m-.003,x=u+.064;if(i("a",[a-.315,a-.031],[x-.0085,x+.0085],[l-.0085,l],{r:o?.0022:0,id:60+mp,kind:Ie.iron,rows:2}),e.id=61,o){r([a-.315,x,m],()=>e.turned([a-.305,x,m],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Ie.iron,12));let v=a-.165;r([v,x+.012,m-.008],()=>e.cord([[v,x-.024,m+.002],[v,x-.024,m-.012],[v,x-.016,m-.0185],[v,x+.032,m-.0185],[v,x+.04,m-.012],[v,x+.04,m+.002]],.0048,Ie.iron,6,null,[1,0,0]))}}function Qg(e,t,o){let n=Nl[t.id],{W:a,solid:s,stock:r}=hp(e,t),i=-kc,m=n.hand[1]+.064;r("a",[-.055,a+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:Ie.sill,rows:o?16:6,dip:o?.0085:.006}),o&&(e.id=71,r("y",[m-.038,m+.034],[a-.0275,a-.024],[i-.036,i-.004],{r:.001,id:71,kind:Ie.iron,rows:1}),r("y",[m-.02,m-.009],[a-.04,a-.026],[i-.03,i-.003],{r:.002,id:71,kind:Ie.iron,rows:1}),s([a-.038,m,i-.016],()=>e.cord([[a-.036,m-.014,i-.016],[a-.043,m-.008,i-.016],[a-.046,m+.006,i-.016]],p=>.0045-.0015*p,Ie.iron,5,null,[0,0,1])));let f=as[t.id];e.shift=p=>p,iu(e,f,t.side,o)}function vp(e,t,o){let n=ca();t(n,e,!0);let a=n.index.length;t(n,e,!1);let s=n.geometry(),r=s.index.array,i=new ge(r.slice(0,a),1),m=new ge(r.slice(a),1);return s.setIndex(i),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:i,far:null,on:"near",fine:[{error:o,index:m}]}}}var Jg=e=>vp(e,Zg,.006),ey=e=>vp(e,Qg,.006),ty=`
uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorLight; uniform vec4 uDoorHand; uniform vec2 uDoorStraps; uniform vec3 uDoorPale, uDoorDeep, uDoorMoves, uDoorLamp; uniform sampler2D uWindowSky; uniform mat4 uDoorHome; varying vec3 vDoorWorld;
varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
float drHash(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float drNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(drHash(i),drHash(i+vec2(1.,0.)),f.x),mix(drHash(i+vec2(0.,1.)),drHash(i+1.),f.x),f.y); }

vec3 drOak(vec2 g,float id,vec3 pale,vec3 deep,float fine){
  float own=drHash(vec2(id,3.7)), run=drNoise(vec2(g.x*.9+id*7.1,g.y*9.+id)), px=max(length(dFdx(vDoorP)),length(dFdy(vDoorP)));
  vec3 c=mix(deep,pale,clamp(.40+.42*(own-.3)+.55*(run-.5),0.,1.)); c*=mix(vec3(1.07,.99,.86),vec3(.95,1.,1.10),drHash(vec2(id,9.1)));
  return woodPaint(c,g,id,0.,px);
}
float drBox(vec2 p,vec2 b){ vec2 d=abs(p)-b; return length(max(d,0.))+min(max(d.x,d.y),0.); }

float drLight(vec2 p){ vec2 q=p-uDoorLight.xy; if(uDoorLight.w<.001)return length(q)-uDoorLight.z; q.y-=.04; return q.y>0.?length(q)-uDoorLight.z:drBox(q+vec2(0.,.5*(uDoorLight.w+.04-uDoorLight.z)),vec2(uDoorLight.z,.5*(uDoorLight.w+.04+uDoorLight.z))); }

float drContact(vec2 p,float outer){
  vec2 s=p+vec2(.0025,.0055)*outer; float k=0.;
  for(int i=0;i<2;i++){ float y=i==0?uDoorStraps.x:uDoorStraps.y;
    if(outer>.5){ float w=mix(.030,.011,clamp(s.x/.168,0.,1.)); vec2 e=(s-vec2(.201,y))/vec2(.034,.026);
      k=max(k,1.-smoothstep(-.002,.015,min(drBox(s-vec2(.084,y),vec2(.084,w)),(length(e)-1.)*.026))); }
    else k=max(k,.8*(1.-smoothstep(0.,.030,drBox(s-vec2(.5*uDoorSize.x,y),vec2(.5*uDoorSize.x-.046,uDoorHand.w))))); }
  k=max(k,1.-smoothstep(.026,.052,drLight(s)));
  vec2 h=s-uDoorHand.xy; k=max(k,1.-smoothstep(.040,.064,length(h)));
  k=max(k,.9*(1.-smoothstep(-.002,.013,drBox(h+vec2(0.,.118),vec2(.012,.028)))));
  if(uDoorHand.z>.5)k=max(k,.55*(1.-smoothstep(.006,.020,abs(length(h+vec2(0.,.040))-.046))));
  else k=max(k,.55*(1.-smoothstep(.006,.024,drBox(h+vec2(.075,.004),vec2(.085,.004)))));
  if(outer<.5)k=max(k,.7*(1.-smoothstep(0.,.014,drBox(s-vec2(uDoorSize.x-.17,uDoorHand.y+.064),vec2(.14,.0085)))));
  return k;
}



vec3 drSky(vec3 far){
  float v=(far.y/max(length(far.xz),.001)/.747+.216134)/(.548344+.216134); v=v<.717?v:.717+(v-.717)/1.22; vec2 uv=skySway(vec2(atan(far.x,far.z)*.15915494,clamp(v,.16,.97)));
  return cloudWash(skyJoin(textureGrad(uWindowSky,uv,vec2(.0002,0.),vec2(0.,.0018)).rgb,uv),v);
}
vec3 drOut(vec3 P,vec3 r,vec3 far){
  bool rear=uDoorAt.w<0.; float ahead=max(r.z,.06), az=r.x/ahead, y=r.y/length(vec2(r.x,ahead));
  if(y>0.)return drSky(far);
  float ground=rear?-.40:-.10, t=(P.y-ground)/max(-r.y,.004); vec2 at=P.xz+r.xz*t;
  float shore=rear?8.4-.085*(at.x-2.2)*(at.x-2.2):mix(23.,10.5,smoothstep(-9.,3.,at.x)); shore=max(shore,3.)+.22*(drNoise(vec2(az*70.,2.))-.5);
  if(at.y>shore){
    vec2 w=vec2(az,1.)/(.010-y); float band=drNoise(vec2(w.x*.55,w.y*.95)), run=smoothstep(.68,.82,drNoise(vec2(w.x*.8+7.,w.y*1.9)));
    vec3 c=mix(vec3(.084,.168,.226),vec3(.066,.130,.172),smoothstep(.0,.20,-y)); c*=.88+.26*band; c=mix(c,vec3(.42,.36,.31),.34*run*smoothstep(.0,.03,-y));
    return mix(c,vec3(.095,.160,.150),.8*smoothstep(3.2,.2,at.y-shore));
  }
  float tuft=drNoise(vec2(at.x*9.,at.y*3.)), blade=drNoise(vec2(az*150.,y*36.)), broad=drNoise(at*vec2(.7,.5)+4.);
  vec3 grass=rear?mix(vec3(.030,.060,.009),vec3(.120,.160,.022),.35*tuft+.30*broad+.55*smoothstep(3.6,5.2,at.x)):mix(vec3(.085,.145,.022),vec3(.215,.275,.046),.55*broad+.45*tuft); grass*=.80+.42*blade;
  float bend=clamp((at.y-3.6)/3.1,0.,1.6), mid=rear?1.5+2.7*bend*sqrt(bend):1.80+.14*sin(at.y*.9), wide=(rear?.37:.30)+.13*(drNoise(at*2.3)-.5);
  vec3 path=(rear?vec3(.190,.130,.066):vec3(.330,.205,.092))*(.74+.46*drNoise(at*vec2(5.,2.)));
  return mix(grass,path,smoothstep(.10,-.06,abs(at.x-mid)-wide));
}

vec3 drPane(vec2 g,vec3 p,vec3 e,float outer,float open){
  vec2 q=g/uDoorLight.z; vec2 pane=vec2(q.x>0.?1.:-1.,g.y>.012*step(.001,uDoorLight.w)?1.:-1.); float own=drHash(pane+uDoorLight.xy*9.);
  vec2 look=q-clamp(e.xy/max(abs(e.z),.25),-1.4,1.4)*.55+.10*vec2(sin(q.y*7.+own*6.),sin(q.x*6.+own*9.));
  float rim=max(0.,-drLight(uDoorLight.xy+g)), shade=smoothstep(.0,.030,rim);
  if(outer>.5){
    vec3 room=mix(vec3(.040,.021,.011),vec3(.66,.300,.080),.92*exp(-1.9*dot(look-vec2(.28,-.30),look-vec2(.28,-.30))));
    room*=.82+.36*own;
    float up=smoothstep(-.7,1.3,look.y+.45*look.x+.3*(own-.5));
    vec3 sky=mix(vec3(.17,.24,.29),vec3(.56,.66,.70),up);
    float face=1.-abs(e.z), k=mix(.03+.26*up*up,.72,face*face)+.35*open;
    vec3 c=mix(room,sky,clamp(k,0.,1.));
    float gleam=smoothstep(.13,.02,abs(look.x*.72+look.y-.30-.25*own))+.5*smoothstep(.05,.01,abs(look.x*.72+look.y+.05-.25*own));
    return (c+.13*gleam)*mix(.30,1.,shade);
  }


  vec3 far=normalize(vDoorWorld-cameraPosition)+vec3(.003*sin(q.y*5.+own*6.),.003*sin(q.x*6.+own*9.),.003*sin(q.y*4.+own*3.)), at=(uDoorHome*vec4(vDoorWorld,1.)).xyz, r=normalize(mat3(uDoorHome)*far); r.z*=uDoorAt.w;
  vec3 day=drOut(vec3(at.xy,(at.z-uDoorAt.z)*uDoorAt.w),r,far)*1.24+.022*vec3(.94,1.,1.05)*smoothstep(.10,.02,abs(look.x*.72+look.y-.2-.3*own));
  return day*mix(.62,1.,shade);
}
${cu}

vec3 doorPaint(vec3 p,vec4 m,vec3 n,vec3 e,float px,out float shine,out float lit){
  float kind=m.z, id=m.w, outer=smoothstep(-.044,-.010,p.z), fine=1.-smoothstep(.0012,.0060,px); shine=0.; lit=0.;
  if(kind>2.5&&kind<3.5||kind>8.5&&kind<9.5){
    float beat=drNoise(p.xy*140.+p.z*90.), warm=drNoise(p.xy*23.+p.z*17.+id);
    shine=.55+.5*beat*fine;
    if(kind>8.5){ shine=.8; float run=drNoise(vec2(p.x*74.+p.z*96.,p.y*13.+id)),pool=drNoise(p.xy*31.+p.z*44.); return mix(mix(vec3(.225,.110,.052),vec3(.330,.168,.080),warm),vec3(.176,.196,.146),.34*smoothstep(.34,.96,.55*run+.45*pool)*smoothstep(-.2,.7,n.y)); }
    return mix(vec3(.046,.041,.039),vec3(.090,.062,.043),smoothstep(.35,.8,warm))*(1.+.45*fine*(beat-.5));
  }
  if(kind>6.5&&kind<7.5)return vec3(.030,.017,.010);
  if(kind>3.5&&kind<4.5){ lit=1.; return drPane(m.xy,p,e,step(-.02,p.z),uDoorMoves.x); }
  if(kind>7.5&&kind<8.5){ lit=1.; return lampGlass(p,m,n,e,px); }
  if(kind>4.5&&kind<5.5){ shine=.10; vec3 deep=mix(vec3(.170,.066,.020),uDoorDeep*.52,outer); float way=length(n.xy); vec2 in_=normalize(uDoorLight.xy-p.xy+1e-4);
    return drOak(m.yx*vec2(1.,.4)+m.xy*vec2(.6,0.),id,deep*1.55,deep*.9,fine)*(1.+.34*n.y-.26*n.x)*mix(1.,.80,way*smoothstep(.2,.9,dot(normalize(n.xy+1e-4),in_))); }
  vec3 pale=mix(vec3(.440,.198,.066),uDoorPale,outer), deep=mix(vec3(.265,.098,.026),uDoorDeep,outer);
  if(kind>9.5){ pale=vec3(.330,.215,.115); deep=vec3(.180,.105,.050); }
  vec3 c=drOak(m.xy,id,pale,deep,fine);
  if(kind>1.5&&kind<2.5)c=drOak(m.yx,id,pale*.9,deep*.8,fine);
  if(kind>9.5){
    float mid=1.-smoothstep(.16,.44,abs(m.x)+.06*(drNoise(m.xy*vec2(9.,40.))-.5));
    return c*mix(vec3(.62,.60,.58),vec3(1.32,1.29,1.22),mid);
  }
  float rub=drNoise(vec2(m.x*7.+id*3.,id)), near=1.-smoothstep(.004,.016,px);
  if(kind>.5&&kind<1.5)c=mix(c,pale*vec3(1.22,1.18,1.12),near*(.30+.55*smoothstep(.3,.7,rub)));

  if(id<5.5&&outer>.5&&abs(n.z)<.97&&abs(n.x)>.2&&p.x>.012&&p.x<uDoorSize.x-.012)c=mix(c*.30,vec3(.030,.018,.011),.72);

  float foot=1.-smoothstep(.03,.30+.22*drNoise(vec2(p.x*24.,1.)),p.y), l=dot(c,vec3(.2126,.7152,.0722));
  c=mix(c,l*vec3(1.13,1.,.78),.50*foot*outer);
  c*=1.-.40*(1.-smoothstep(.0,.075+.05*rub,p.y));
  c*=1.+.17*(1.-smoothstep(.05,.21,length((p.xy-uDoorHand.xy)*vec2(1.,.75))));
  c*=1.-.16*smoothstep(uDoorSize.y-.16,uDoorSize.y,p.y)*outer;
  float flat_=smoothstep(.6,.9,abs(n.z));
  float onBoard=outer>.5?1.:smoothstep(-.050,-.0465,p.z);
  return c*(1.-.56*flat_*onBoard*drContact(p.xy,step(.5,outer)));
}

`;function up(e,t,o,n,a=null,s={}){let r=Nl[e.id],[i,m]=pp(e),f=as[e.id],p=(x,v,E,w)=>({value:new ct(x,v,E,w)}),c=new lt({name:o?"door "+e.id+" still":e.paint}),d={uDoorAt:p(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Ae(i,m)},uDoorLight:p(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:p(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new Ae(...r.straps)},uDoorPale:{value:new K(...r.pale)},uDoorDeep:{value:new K(...r.deep)},uDoorLamp:{value:new K(f.x,f.y,f.z)},uDoorMoves:n,uDoorHome:{value:new Ee},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...s};c.onBeforeCompile=x=>{a&&(a.updateWorldMatrix(!0,!1),d.uDoorHome.value.copy(a.matrixWorld).invert()),Object.assign(x.uniforms,d,{uWoodTile:ut}),x.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+x.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${dp}.?0.:own<${mp}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),x.fragmentShader=fa+qt+zi+ki+ty+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},c.customProgramCacheKey=()=>"the doors",t(c);let u=c.onBeforeCompile,l=c.customProgramCacheKey.bind(c);return c.onBeforeCompile=(x,v)=>{u(x,v),x.fragmentShader=x.fragmentShader.replace("#include <opaque_fragment>",`
      {
        bool sill=vDoor.w>69.5&&vDoor.w<70.5;
        float roomSide=(sill?1.-smoothstep(-.040,-.012,vDoorP.z):vDoor.w>79.?0.:1.-smoothstep(-.044,-.012,vDoorP.z))*(1.-smoothstep(.10,.75,uDoorMoves.x));
        vec3 room=diffuseColor.rgb*vec3(.985,.985,.945)*(.86+.26*drN.y+.10*abs(drN.z)-.10*drN.x);
        if(sill)room*=vec3(.60,.52,.44)*mix(1.,.42,smoothstep(-.092,-.046,vDoorP.z));
        float sun=1.-roomSide, day=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
        outgoingLight=mix(outgoingLight,room,roomSide);

        if(drShine>.01){ vec3 ray=reflect(-drE,drN); float strip=smoothstep(.10,.55,ray.y)*(1.-smoothstep(.62,.95,ray.y)), graze=pow(1.-clamp(abs(dot(drN,drE)),0.,1.),3.);
          vec3 spark=mix(vec3(.95,.62,.30),mix(vec3(.50,.62,.74),vec3(1.15,.92,.62),day),sun);
          outgoingLight+=drShine*spark*(.105*strip+.10*graze+.30*pow(max(0.,dot(ray,normalize(vec3(.169,.242,.955)))),18.)*mix(.35,1.,day)); }
        if(uDoorAt.w<0.)outgoingLight+=diffuseColor.rgb*porchLight(vec3(uDoorAt.xy+vDoorP.xy,uDoorAt.z-vDoorP.z),vec3(drN.xy,-drN.z),length(vDoorEye))*(vDoor.w>79.?.6:1.9)*sun*(1.-.8*uDoorMoves.x);
        if(drLit>.5)outgoingLight=diffuseColor.rgb*mix(1.,.86+.16*day,step(vDoor.w,79.));
      }
      #include <opaque_fragment>`)},c.customProgramCacheKey=()=>l()+"-doors",ba(c,.744,"(1.-smoothstep(.02,.20,uDoorMoves.x))"),c}function xp(e,t,o,n,a){let s={value:new K},r=Jg(t),i=ey(t);e.geometry.dispose(),e.geometry=r.geometry,e.material=up(t,o,!1,s,n,a);let m=new _e(i.geometry,up(t,o,!0,s,n,a));m.name="IQ_door_"+t.id;for(let[f,p]of[[e,r.lod],[m,i.lod]])Object.assign(f.userData,{lod:p,houseWarp:!0,keepPainted:!0,basic:f.material,doorMoves:s.value,doorHardware:f!==e}),f.receiveShadow=!0;return e.userData.beside=m,n.add(m),[e,m]}var{sin:Bs,cos:b0,PI:Cl,max:gp,sqrt:oy}=Math,Ws=2*Cl;function wp(e){let t=[],o=e()*Ws,n=(s,r,i)=>{let m=oy(1-r*r);t.push([m*b0(s),r,m*Bs(s),i])};n(o,.9+.08*e(),.68+.13*e());let a=6+Math.floor(e()*1.99);for(let s=0;s<a;s++)n(o+(s+.7*(e()-.5))/a*Ws,-.02+.32*e(),.8+.18*e());for(let s=0;s<4;s++)n(o+.6+(s+.8*(e()-.5))/4*Ws,.48+.24*e(),.77+.11*e());for(let s=0;s<2;s++)n(e()*Ws,.05+.8*e(),.9+.06*e());return t}function ny(e,t,o,n,a=15){let s=0,r=0,i=0;for(let[m,f,p,c]of e){let d=gp(0,(m*t+f*o+p*n)/c);s+=d**a,d>r?(i=r,r=d):d>i&&(i=d)}return[s**(-1/a),gp(0,1-(r-i)/r/.1)]}var yp=-.06;function bp(e,t,o,n,a,s){let r=(f,p,c)=>{let d=b0(p)*b0(f),u=Bs(p),l=b0(p)*Bs(f),[x,v]=ny(e,d,u,l),E=1+.012*Bs(9*d+5*u+e[0][3]*40)*Bs(7*l-8*u+e[1][3]*50);a(d*x*E,u*x*E,l*x*E,v,c)};for(let f=0;f<o;f++)for(let p=0;p<t;p++)r((p+f%2*.5)/t*Ws,yp+(Cl/2-yp)*f/o,f);r(0,Cl/2,o);for(let f=0;f+1<o;f++)for(let p=0;p<t;p++){let c=(p+1)%t,d=n+f*t;f%2?s.push(d+p,d+t+p,d+t+c,d+p,d+t+c,d+c):s.push(d+p,d+t+p,d+c,d+c,d+t+p,d+t+c)}let i=n+(o-1)*t,m=n+o*t;for(let f=0;f<t;f++)s.push(i+f,m,i+(f+1)%t)}var Sp=`

vec3 cragDabs(vec3 q) {
  vec3 base = floor(q - .5); float d1 = 9., d2 = 9., h1 = 0., h2 = 0.;
  for (int k = 0; k < 8; k++) { vec3 c = base + vec3(float(k & 1), float((k >> 1) & 1), float(k >> 2)); float h = wsHash(c), g = wsHash(c.zxy + 7.7); vec3 to = q - c - .5 - .62 * (vec3(h, g, fract(h * 7.13 + g * 3.7)) - .5); float d = dot(to, to);
    if (d < d1) { d2 = d1; h2 = h1; d1 = d; h1 = h; } else if (d < d2) { d2 = d; h2 = h; } }
  return vec3(h1, h2, sqrt(d2) - sqrt(d1));
}

float cragPick(vec2 two, float over, float k) { return mix(fract(two.x * k), fract(two.y * k), over); }
float cragSome(vec2 two, float over, float k, float t) { return mix(step(t, fract(two.x * k)), step(t, fract(two.y * k)), over); }
vec3 cragPaint(vec3 p, vec3 n, vec3 m, float dry, float foot) {
  float small = 1. - smoothstep(.050, .068, m.y), id = m.x * 91., px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0010, .0034, px); vec3 q = p + id;
  float cloud = wsNoise(q * vec3(6.5, 9., 6.5)), hair = close > 0. ? wsNoise(q * vec3(90., 430., 90.)) - .5 : 0.;

  float kind = fract(m.x * 7.31); kind = mix(kind, kind < .74 ? .20 : .90, small);
  vec3 body = (kind < .48 ? vec3(.700, .625, .500) : kind < .78 ? vec3(.665, .645, .585) : vec3(.700, .560, .470)) * (.92 + .16 * fract(m.x * 5.3)); body = mix(body, vec3(.780, .690, .550), .55 * small);

  float size = m.y * mix(.27, .52, small) + .003, held = 1. - smoothstep(.22, .60, px / size); vec3 dab = vec3(.5, .5, 1.);
  if (held > 0.) dab = cragDabs((q + .16 * size * (vec3(wsNoise(q / size * 2.7), wsNoise(q / size * 2.3 + 9.), cloud) - .5)) / (size * vec3(1.25, .80, 1.25)));
  float over = .5 * (1. - smoothstep(0., 1.4 * px / size, dab.z)), h = mix(.5, mix(dab.x, dab.y, over), held);

  float fsize = size * .36, fheld = 1. - smoothstep(.20, .50, px / fsize); vec3 fdab = vec3(.5, .5, 1.); if (fheld > 0.) fdab = cragDabs((q + .22 * fsize * (wsNoise(q / fsize * 1.9) - .5)) / (fsize * vec3(1.5, .66, 1.5)) + 19.);
  float fover = .5 * (1. - smoothstep(0., 1.4 * px / fsize, fdab.z)), fh = mix(.5, mix(fdab.x, fdab.y, fover), fheld), some = cragSome(dab.xy, over, 17.3, .42);

  float sun = dot(n, vec3(.840, .242, .485)) + .46 * max(n.y, 0.), L = sun + mix(.26, .62, small) * (h - .5) + .10 * (cloud - .5) + .20 * small + .22 * (fh - .5) * some, w = .035 + 1.6 * (1. - held) * .2;
  float lit = smoothstep(.27 - w, .27 + w, L), high = smoothstep(.74 - w, .74 + w, L), low = 1. - smoothstep(-.10 - w, -.10 + w, L);
  vec3 c = body * mix(mix(vec3(.850, .815, .830), vec3(.960, .930, .930), small), vec3(1.12, 1.08, 1.0), lit); c *= mix(vec3(1.), vec3(.470, .460, .590), low * (1. - .4 * small)); c *= mix(vec3(1.), vec3(.50, .47, .56), .85 * held * (1. - lit) * (1. - small) * cragSome(dab.xy, over, 29.7, .64));
  c *= mix(vec3(1.), vec3(1.200, 1.170, 1.080), high);
  c *= 1. + held * (.17 - .06 * small) * (cragPick(dab.xy, over, 5.7) - .5);
  c *= 1. + fheld * (.10 + .16 * some) * (cragPick(fdab.xy, fover, 7.9) - .5); c = mix(c, c * mix(vec3(.90, .96, 1.10), vec3(1.10, 1.0, .88), cragSome(fdab.xy, fover, 5.3, .5)), .75 * fheld * cragSome(fdab.xy, fover, 11.9, .62));
  c *= 1. + .20 * hair * close;

  float grain = 1. - smoothstep(.0011, .0026, px); if (grain > 0.) { float g1 = wsNoise(q * 118. + 3.), g2 = wsNoise(q * 260. + 17.); c = mix(c, c * vec3(.72, .68, .70), .75 * grain * (smoothstep(.785, .815, g1) + smoothstep(.83, .86, g2))); c = mix(c, c * vec3(1.24, 1.22, 1.18), .8 * grain * smoothstep(.215, .185, g1)); }

  float along = dot(q, normalize(vec3(sin(id * 2.3), .55, cos(id * 3.1)))) - id * .37 + .030 * (cloud - .5) + .005 * (wsNoise(q * 31.) - .5), vein_ = abs(mod(along, .19) - .095), wide = .0030 * smoothstep(.32, .52, wsNoise(q * 14. + 3.)), has = fract(m.x * 11.7);
  float vein = near * (1. - small) * (1. - smoothstep(wide, wide + .0006 + .7 * px, vein_)) * step(.0004, wide); c = mix(c, mix(vec3(.560, .560, .600), vec3(.880, .820, .700), lit), .80 * vein * step(.66, has)); c *= 1. - .48 * vein * step(has, .30);

  float worn_ = near * smoothstep(.62 - w, .62 + w, m.z + .7 * (cragPick(dab.xy, over, 3.3) - .5)) * smoothstep(-.1, .2, n.y); c = mix(c, mix(vec3(.500, .500, .550), vec3(.930, .840, .690), lit), .42 * worn_);

  float moss = step(.62, fract(m.x * 3.7)) * (1. - small) * smoothstep(.55, .65 + .2 * (1. - held), .24 * cragPick(dab.xy, over, 13.7) + .30 * cragPick(fdab.xy, fover, 13.7) + .50 * wsNoise(q * 11.) - 1.2 * foot + .10 + .22 * (1. - smoothstep(.015, .055, dry))) * smoothstep(.03, .05, dry); c = mix(c, mix(vec3(.150, .190, .070), vec3(.340, .370, .120), lit) * (.72 + .56 * cragPick(fdab.xy, fover, 4.1)), .88 * moss);

  float crust = near * (1. - small) * smoothstep(.04, .06, dry) * smoothstep(.76, .84, .55 * cragPick(fdab.xy, fover, 23.1) + .60 * wsNoise(q * 15. + 40.)); c = mix(c, mix(vec3(.560, .580, .450), vec3(.690, .500, .220), step(.62, wsNoise(q * 7. + 5.))) * mix(.80, 1.12, lit), .62 * crust * fheld);

  float k = .0006 + .7 * px, edge = dry - .012 * (cloud - .5) - .006 * (wsNoise(q * 30.) - .5), wet = 1. - smoothstep(.013 - k, .013 + k, edge); c *= 1. + .13 * (1. - wet) * (1. - smoothstep(.020 - k, .020 + k, edge)) * near;
  c = mix(c, c * mix(vec3(.44, .46, .48), vec3(.72, .72, .72), small), wet);
  float ring = .0030 * smoothstep(.46, .66, wsNoise(vec3(q.xz * 17., id))); c = mix(c, vec3(.860, .855, .800), .80 * near * step(.0004, ring) * (1. - smoothstep(ring, ring + k, abs(dry - .003))));

  float back = (1. - lit) * (1. - wet) * (1. - smoothstep(.24 * m.y - k * 3., .24 * m.y + k * 3. + .004, foot + .05 * m.y * (h - .5))); c += vec3(.075, .056, .034) * back + vec3(.018, .026, .030) * (1. - lit) * (1. - smoothstep(.0, .12, dry));

  return c * mix(.55, 1., smoothstep(-.002, mix(.016, .20 * m.y, small) + px, foot + .008 * (cloud - .5) * (1. - small)));
}


vec3 cragHollow(vec3 p, float t, float lee, float sea, float dry) {
  if (dry < -.003) discard; float px = max(length(fwidth(p.xz)), .00005); if (px > .012) discard;
  float k = clamp(12. * px, .02, .3), rough = wsNoise(vec3(p.xz * 19., 2.)) - .5, slow = wsNoise(vec3(p.xz * 6.5, 21.)) - .5, fine = wsNoise(vec3(p.xz * 61., 5.)) - .5, edge = t + .20 * rough + .10 * fine, over = smoothstep(-.0005, .0070, dry);
  float line = (.050 + .10 * slow) * smoothstep(.02, .30, lee + .30 * slow) - .26 * (1. - smoothstep(.02, .30, lee + .30 * slow)), shade = .70 * smoothstep(.18, .62, lee) * over, scoop = (.62 + .5 * slow) * smoothstep(.40, .95, sea + .5 * slow) * over;
  float foot_ = 1. - smoothstep(line - k, line + k, t + .10 * fine), shade_ = step(.02, shade) * (1. - smoothstep(shade - k, shade + k, edge + .34 * t * (wsNoise(vec3(p.x * 95. - p.z * 55., p.x * 26. + p.z * 45., 8.)) - .45))), scoop_ = step(.02, scoop) * (1. - smoothstep(scoop - k, scoop + k, edge));

  float torn = wsNoise(vec3(p.xz * 27., 9.)), light = .20 * smoothstep(.47, .66, torn) * (.5 + wsNoise(vec3(p.xz * 83., 4.))), foam = step(.02, light) * (1. - smoothstep(light - k, light + k, abs(t - .20 + .4 * (.26 * rough + .16 * fine)))) * (1. - smoothstep(.0012, .0022, dry)) * smoothstep(.30, .62, sea) * (1. - shade_);
  if (max(max(dry < .0004 ? 0. : max(foot_, shade_), scoop_ * step(.0004, dry)), foam) < .5) discard;
  vec3 c = mix(vec3(.470, .325, .195), vec3(.525, .365, .215), step(.5, wsNoise(vec3(p.x * 34. + p.z * 21., p.z * 9. - p.x * 15., 3.))));
  c = mix(c, vec3(.300, .200, .140), shade_); c = mix(c, vec3(.150, .100, .078), foot_); return mix(c, vec3(.880, .870, .800), .9 * foam);
}
`;var{sin:Cr,cos:ur,PI:ry,hypot:cn,abs:Pl,max:Mp}=Math,Ao=2*ry,Kt=[10,-1],qa={near:620,far:1e3,last:88,big:96},_p=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Ep=9,ay=8,Xt=28;function sy(e,t){if(_p.some(([a,s,r])=>cn(e-a,t-s)<r))return 0;let o=e-Qe.centre[0],n=t-Qe.centre[1];return Pl(o*Qe.axis[0]+n*Qe.axis[1])<3.4&&Pl(n*Qe.axis[0]-o*Qe.axis[1])<.95?0:1}function zp(e,t,o=()=>!1,n=!1,a=null){let s=7610,r=()=>{s=s+1831565813|0;let z=Math.imul(s^s>>>15,1|s);return z=z+Math.imul(z^z>>>7,61|z)^z,((z^z>>>14)>>>0)/4294967296},i=[],m=[],f=[],p=[],c=[],d=[],u=(z,S)=>{let k=e(z,S);return k??null},l=0,x=0;function v(z,S,k,T,H=.72,N=!1,A=!1){let W=u(z,S),R=r()*.3,B=.62+.28*r(),D=.56+.34*r(),L=(l*.618034+.21)%1,C=wp(r);if(W===null||W<t-.34||W>t+.3||o(z,S,k)||!A&&!sy(z,S)||d.some(([J,ae,ce])=>cn(z-J,S-ae)<H*(k+ce)))return!1;if(d.push([z,S,k]),N)return l++,!0;let P=k>.115,q=k>.06,Y=P?n?26:34:q?n?12:22:n||k<.022?8:12,j=P?n?7:11:q?n?5:7:n||k<.022?3:5,$=ur(T),ne=Cr(T),X=i.length/3,oe=k>.13&&!A?new Array(Xt).fill(0):null;if(bp(C,Y,j,X,(J,ae,ce,re)=>{let ee=k*J,I=k*B*ce,Z=z+$*ee-ne*I,F=S+ne*ee+$*I,O=W-(A?.3:.24)*k+k*D*(ae+R*J*.5);if(i.push(Z,O,F),oe){let U=Math.round((Math.atan2(F-S,Z-z)/Ao+1)*Xt)%Xt;oe[U]=Math.max(oe[U],cn(Z-z,F-S))}m.push(k),f.push(L,re),p.push(O-(u(Z,F)??W))},c),oe){let J=i.length/3,ae=Math.atan2(S-Kt[1],z-Kt[0]);for(let ce=0;ce<Xt;ce++)oe[ce]||(oe[ce]=(oe[(ce+Xt-1)%Xt]+oe[(ce+1)%Xt])/2||k*.8);for(let ce=0;ce<4;ce++)for(let re=0;re<Xt;re++){let ee=re/Xt*Ao,I=[-.6,0,.5,1][ce],Z=Mp(0,-(ur(ee)*.866+Cr(ee)*.5)),F=oe[re]*(ce?.96:.66)+Mp(0,I)*(.022+.1*k+.42*k*Z),O=z+ur(ee)*F,U=S+Cr(ee)*F,ie=u(O,U)??W;i.push(O,ie+.0045,U),m.push(k),f.push(-1.5-.49*ur(ee-ae),I),p.push(Z)}for(let ce=0;ce<3;ce++)for(let re=0;re<Xt;re++){let ee=J+ce*Xt+re,I=J+ce*Xt+(re+1)%Xt;c.push(ee,I,ee+Xt,I,I+Xt,ee+Xt)}}return l++,P&&x++,!0}let E=z=>{let S=ur(z),k=Cr(z),T=12,H=12;for(;H<60;){let N=u(Kt[0]+S*H,Kt[1]+k*H);if(N===null||N<t)break;T=H,H+=.4}if(H>=60)return null;for(let N=0;N<9;N++){let A=(T+H)/2,W=u(Kt[0]+S*A,Kt[1]+k*A);W!==null&&W>=t?T=A:H=A}return[Kt[0]+S*T,Kt[1]+k*T]},w=a?[-1,1].map(z=>Math.atan2(a.z+z*3.1-Kt[1],a.x+1.4-Kt[0])):[],b=z=>w.slice(0,2).some(S=>Pl(Math.atan2(Cr(z-S),ur(z-S)))<.26);for(let z=0;z<Ep;z++){let S=(z+.5+.62*(r()-.5))/Ep*Ao;(!a||!b(S))&&w.push(S)}for(let z of w){let S=E(z),k=E(z+.015);if(!S||!k)continue;let T=cn(k[0]-S[0],k[1]-S[1])||1,H=[(k[0]-S[0])/T,(k[1]-S[1])/T],N=[H[1],-H[0]],A=Math.atan2(H[1],H[0]),W=(L,C)=>[S[0]+H[0]*L+N[0]*C,S[1]+H[1]*L+N[1]*C],R=.135+.055*r(),B=r()<.5?-1:1,D=-.2+.2*r();if(v(...W(0,D),R,A+.8*(r()-.5))){v(...W(B*R*(1.34+.3*r()),D+.02+.16*r()),R*(.62+.22*r()),A+1.4*(r()-.5)),v(...W(-B*R*(1.2+.4*r()),D+.12+.18*r()),R*(.4+.2*r()),r()*Ao),r()<.75&&v(...W(B*R*(1.9+.8*r()),.1+.4*r()),R*(.38+.22*r()),r()*Ao),r()<.6&&v(...W(-B*R*(2.6+1.6*r()),.28+.5*r()),R*(.45+.25*r()),r()*Ao);for(let L=0;L<4;L++){let C=(r()+r()+r()-1.5)*1.5;v(...W(C,.02+.6*r()),.022+.042*r()*r()+.012*r(),r()*Ao,.9,n&&L%2>0)}}}let y=0;for(let[z,S,k]of d.filter(([,,T])=>T>.13))for(let T=0;T<ay;T++){let H=r()*Ao,N=k*(.86+.75*r()),A=.009+.012*r(),W=z+ur(H)*N,R=S+Cr(H)*N,B=r()*Ao,D=l,L=n&&T%2>0;v(W,R,A,B,.3,L)&&(d.pop(),l=D,L||y++)}{let z=d.length?w.map(S=>Math.atan2(Cr(S),ur(S))).sort((S,k)=>S-k):[];z.forEach((S,k)=>{let T=z[k+1]??z[0]+Ao,H=E(S),N=E(T),A=E((S+T)/2);if(!H||!N||!A||cn(H[0]-A[0],H[1]-A[1])+cn(N[0]-A[0],N[1]-A[1])<11)return;let W=(C,P,q,Y)=>{let j=S+(T-S)*C,$=E(j),ne=E(j+.015),X=r()*Ao;if(!$||!ne||b(j))return!1;let oe=cn(ne[0]-$[0],ne[1]-$[1])||1;return v($[0]+(ne[1]-$[1])/oe*q,$[1]-(ne[0]-$[0])/oe*q,P,X,Y)},R=.5+.12*(r()-.5),B=.078+.034*r(),D=-.16+.16*r(),L=B/cn(H[0]-N[0],H[1]-N[1]);W(R,B,D,.72),W(R+1.5*L,B*(.52+.2*r()),D+.05,.72),W(R-1.3*L,B*(.34+.16*r()),D+.1+.1*r(),.72);for(let C of[.24])W(C+.08*(r()-.5),.04+.03*r(),-.18+.3*r(),1)})}let g=(z,S)=>d.filter(([k,T])=>cn(z-k,S-T)<4),M=(z,S)=>g(z,S).length<13&&g(z,S).every(([k,T])=>g(k,T).length<14);for(let[z,S]of _p){let k=Math.atan2(S-Kt[1],z-Kt[0]);for(let T=0;T<6;T++){let H=T%3?1:-1,N=H*(.75+1.7*r()*r()),A=E(k+N/20),W=.026+.03*r(),R=-.16+.46*r(),B=r()*Ao;if(A){let D=cn(A[0]-Kt[0],A[1]-Kt[1]),L=A[0]+(A[0]-Kt[0])/D*R,C=A[1]+(A[1]-Kt[1])/D*R;M(L,C)&&v(L,C,W,B,1.1,n&&T%2>0,!0)}}}let _=new Oe;for(let[z,S,k]of[["position",i,3],["girth",m,1],["worn",f,2],["foot",p,1]])_.setAttribute(z,new Ve(S,k));_.setIndex(c),_.computeVertexNormals();let h=new _e(_,new lt);return h.name="shore_stones",h.userData.stones=l,h.userData.boulders=x,h.userData.grit=y,h.userData.lain=d,iy(h.material,t),h}function iy(e,t){e.customProgramCacheKey=()=>"crag-dark",e.onBeforeCompile=o=>{o.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(qa.far/qa.last).toFixed(2)}, ${(qa.far/qa.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${qa.near}., ${qa.far}., away * max(1. / girth, last)); }`),o.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+Pu+Sp+o.fragmentShader.replace("#include <color_fragment>",`
      if (vCrag.x < -.5) diffuseColor.rgb = cragHollow(vCragAt, vCrag.z, vCrag.w, (-1.5 - vCrag.x) / .49, vCragAt.y - .0045 - (${t.toFixed(4)})); else
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), mix(.62, .92, smoothstep(.05, .10, vCrag.y)))), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb *= mix(vec3(.40, .40, .49), vec3(1.), sceneVisibility);`)}}function Ns(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,f])=>f.isInterleavedBufferAttribute||f.isInstancedBufferAttribute||f.isGLBufferAttribute||!f.array||f.count!==o))return e;let n=t.map(([,f])=>({bytes:new Uint8Array(f.array.buffer,f.array.byteOffset,f.array.byteLength),size:f.itemSize*f.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),s=a.length-1,r=new(o>65535?Uint32Array:Uint16Array)(o),i=[],m=(f,p)=>{for(let{bytes:c,size:d}of n)for(let u=0,l=f*d,x=p*d;u<d;u++)if(c[l+u]!==c[x+u])return!1;return!0};for(let f=0;f<o;f++){let p=2166136261;for(let{bytes:d,size:u}of n)for(let l=f*u,x=l+u;l<x;l++)p=Math.imul(p^d[l],16777619);let c=(p^p>>>15)&s;for(;a[c]>=0&&!m(f,i[a[c]]);)c=c+1&s;a[c]<0&&(a[c]=i.length,i.push(f)),r[f]=a[c]}if(i.length>o*.9)return e;for(let[f,p]of t){let c=new p.array.constructor(i.length*p.itemSize);i.forEach((d,u)=>c.set(p.array.subarray(d*p.itemSize,(d+1)*p.itemSize),u*p.itemSize)),e.setAttribute(f,new ge(c,p.itemSize,p.normalized))}return e.setIndex(new ge(r,1)),e}function Ol(e,t){let o=new Oe;for(let[n,a]of Object.entries(e.attributes)){let s=a.itemSize,r=new a.array.constructor(t.length*3*s);t.forEach((i,m)=>r.set(a.array.subarray(i*s,(i+3)*s),m*3*s)),o.setAttribute(n,new ge(r,s,a.normalized))}return o}function kp(e,t,o,n){let a=new _e(t,o);a.name=n,a.castShadow=e.castShadow,a.receiveShadow=e.receiveShadow,a.userData={...e.userData},a.position.copy(e.position),a.quaternion.copy(e.quaternion),a.scale.copy(e.scale),e.parent.add(a)}function Tp({planks:e,house:t,slab:o,light:n,rear:a}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),r=new K;i(),a&&m(),Ns(e.geometry);function i(){let f=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),p=f.attributes.position,c=[],d=-1e9,u=1e9;for(let E=0;E<p.count;E+=3){if([0,1,2].every(y=>(r.fromBufferAttribute(p,E+y).applyMatrix4(s),Pc.old(r.x,r.y,r.z))))continue;let w=0,b=0;for(let y=0;y<3;y++)r.fromBufferAttribute(p,E+y).applyMatrix4(s),w+=r.x/3,b+=r.z/3;if(!(w>1.3&&w<3.16&&b>.62&&b<1.56)){c.push(E);continue}for(let y=0;y<3;y++)r.fromBufferAttribute(p,E+y).applyMatrix4(e.matrixWorld),d=Math.max(d,r.y),u=Math.min(u,r.y)}if(d<=-1e8)return;e.geometry.dispose(),e.geometry=Ol(f,c),u-=.23;let l=d-u,x=S2(o.w,l,o.d);x.applyMatrix4(new Ee().makeBasis(o.x,new K(0,1,0),o.z).setPosition(o.at.x,u+l/2,o.at.z)),x.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();n(v),M2(v),kp(e,x,v,"IQ_door_step_stone")}function m(){let f=e.geometry.index?e.geometry.toNonIndexed():e.geometry,p=f.attributes.position,c=[],d=[];for(let v=0;v<p.count;v+=3){let E=0,w=0,b=0,y=1e9;for(let M=0;M<3;M++)r.fromBufferAttribute(p,v+M).applyMatrix4(s),E+=r.x/3,w+=r.y/3,b+=r.z/3,y=Math.min(y,r.y);(E>a.x[0]-.08&&E<a.x[1]+.08&&b>a.hinge[1]-.105&&b<a.hinge[1]+.035&&y>a.y[0]-.025&&w>a.y[0]+.01?d:c).push(v)}if(!d.length)return;let u=Ol(f,c),l=Ol(f,d);for(let v of[u,l])v.computeBoundingSphere(),v.computeBoundingBox();f!==e.geometry&&f.dispose(),e.geometry.dispose(),e.geometry=u;let x=e.material.clone();x.onBeforeCompile=e.material.onBeforeCompile,x.customProgramCacheKey=e.material.customProgramCacheKey,x.color.multiply(new Pe(...a.tint)),x.name=e.material.name+"_frame",kp(e,l,x,"IQ_rear_door_frame"),Ns(l)}}function Ap(e,t){let o=e.index,n=e.attributes.position;if(!o)return 0;let a=new Map,s=[],r=new Int32Array(n.count);for(let b=0;b<n.count;b++){let y=[n.getX(b),n.getY(b),n.getZ(b)],g=y.map(M=>Math.round(M*1e4)).join();a.has(g)||(a.set(g,s.length),s.push(y)),r[b]=a.get(g)}let i=s.length,m=(b,y)=>b<y?b*i+y:y*i+b,f=new Map;for(let b=0;b<o.count;b+=3)for(let y=0;y<3;y++){let g=r[o.getX(b+y)],M=r[o.getX(b+(y+1)%3)];g!==M&&f.set(m(g,M),(f.get(m(g,M))||0)+1)}let p=[...f].filter(([,b])=>b===1).map(([b])=>[Math.floor(b/i),b%i]),c=[...new Set(p.flat())],d=new Map;for(let[b,y]of p){let g=s[b],M=s[y].map((z,S)=>z-g[S]),_=Math.hypot(...M);if(_<2*.004)continue;let h=[];for(let z of c){let S=[s[z][0]-g[0],s[z][1]-g[1],s[z][2]-g[2]],k=(S[0]*M[0]+S[1]*M[1]+S[2]*M[2])/_/_;k*_<.004||(1-k)*_<.004||Math.hypot(S[0]-k*M[0],S[1]-k*M[1],S[2]-k*M[2])<.001&&h.push(z)}h.length&&d.set(m(b,y),h)}if(!d.size)return 0;let u=[],l=[...r],x=[],v=b=>s[l[b]],E=b=>{for(let y=0;y<3;y++){let g=b[y],M=b[(y+1)%3],_=b[(y+2)%3],h=v(g),z=v(M),S=d.get(m(l[g],l[M]))||d.get(b.cut?.[y]);if(!S)continue;let k=z.map((C,P)=>C-h[P]),T=k[0]**2+k[1]**2+k[2]**2,H=C=>((s[C][0]-h[0])*k[0]+(s[C][1]-h[1])*k[1]+(s[C][2]-h[2])*k[2])/T,N=S.map(C=>[H(C),C]).filter(([C])=>C>1e-4&&C<1-1e-4).sort((C,P)=>C[0]-P[0]);if(!N.length)continue;let[A,W]=N[N.length>>1],R=n.count+u.length,B=b.cut?.[y]??m(l[g],l[M]);u.push([g,M,A]),l.push(W);let D=[g,R,_],L=[R,M,_];D.cut=[B,void 0,b.cut?.[(y+2)%3]],L.cut=[B,b.cut?.[(y+1)%3],void 0],E(D),E(L);return}x.push(b[0],b[1],b[2])};for(let b=0;b<o.count;b+=3)E([o.getX(b),o.getX(b+1),o.getX(b+2)]);let w=n.count+u.length;for(let[b,y]of Object.entries(e.attributes)){let g=y.itemSize,M=new t(new y.array.constructor(w*g),g,y.normalized);for(let _=0;_<n.count;_++)for(let h=0;h<g;h++)M.setComponent(_,h,y.getComponent(_,h));u.forEach(([_,h,z],S)=>{let k=n.count+S;for(let T=0;T<g;T++)M.setComponent(k,T,b==="position"?s[l[k]][T]:M.getComponent(_,T)*(1-z)+M.getComponent(h,T)*z)}),e.setAttribute(b,M)}return e.setIndex(new t(new(w>65535?Uint32Array:Uint16Array)(x),1)),u.length}function Rp(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let n=new Map,a=Int32Array.from({length:o.count},(p,c)=>c),s=p=>{for(;a[p]!==p;)p=a[p]=a[a[p]];return p};for(let p=0;p<o.count;p++){let c=[o.getX(p),o.getY(p),o.getZ(p)].map(d=>Math.round(d*1e3)).join();n.has(c)?a[s(p)]=s(n.get(c)):n.set(c,p)}for(let p=0;p<t.count;p+=3){let c=s(t.getX(p));a[s(t.getX(p+1))]=c,a[s(t.getX(p+2))]=c}let r=new Map;for(let p=0;p<t.count;p+=3){let c=s(t.getX(p)),d=r.get(c)||r.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);d.n++;for(let u=0;u<3;u++){let l=t.getX(p+u);[o.getX(l),o.getY(l),o.getZ(l)].forEach((x,v)=>{d.lo[v]=Math.min(d.lo[v],x),d.hi[v]=Math.max(d.hi[v],x)})}}let i=p=>{let c=r.get(p),[d,u,l]=c.hi.map((x,v)=>x-c.lo[v]);return c.n<=24&&d<.4&&l<.4&&d>.1&&l>.1&&u>4},m=[];for(let p=0;p<t.count;p+=3)i(s(t.getX(p)))||m.push(t.getX(p),t.getX(p+1),t.getX(p+2));let f=(t.count-m.length)/3;return f&&e.setIndex(new t.constructor(new t.array.constructor(m),1)),f}var Lp={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Fl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var S0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Pr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var le={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var M0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Hp=[],Dp=e=>{Hp.push(e)},Bp=!1,Wp=()=>{Bp=!0},kt=e=>{for(let t of Hp)t(e);M0&&!Bp&&window.parent.postMessage({isola:"v1",...e},location.origin)},my={opening:!1};function Np(e,t,o){return new Promise(n=>{let a=null,s=!1,r=()=>{clearTimeout(i),removeEventListener("message",m),n(a)},i=setTimeout(()=>{s||r()},2500);function m(f){f.origin!==location.origin||!f.data||(f.data.isola==="ack"?(s=!0,my.opening=!!f.data.opening):f.data.isola==="go"&&(f.data.world instanceof Blob&&(a=f.data.world),r()))}addEventListener("message",m),kt({type:"hello",glb:e,build:t,bytes:o})})}var Il="isola-back",py=10*6e4,Cp=()=>{try{return globalThis.sessionStorage}catch{return null}},ql=e=>Math.round(e*1e4)/1e4,E0=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function Pp(e,t=Cp(),o=Date.now()){if(!E0(e?.eye,3)||!E0([e.yaw,e.pitch],2))return!1;try{return t.setItem(Il,JSON.stringify({...e,eye:e.eye.map(ql),yaw:ql(e.yaw),pitch:ql(e.pitch),t:o})),!0}catch{return!1}}function Op(e=Cp(),t=Date.now()){let o=null;try{o=JSON.parse(e.getItem(Il)),e.removeItem(Il)}catch{return null}return o&&E0(o.eye,3)&&E0([o.yaw,o.pitch],2)&&t-o.t>=0&&t-o.t<py?{eye:o.eye,yaw:o.yaw,pitch:o.pitch,hour:Number.isFinite(o.hour)?o.hour:0,inside:!!o.inside,bench:!!o.bench}:null}function Fp({camera:e,fly:t,free:o}){let n=null;return{step(){if(!o())return;let a=e.position;n||={eye:[0,0,0]},n.eye[0]=a.x,n.eye[1]=a.y,n.eye[2]=a.z,n.yaw=t.yaw,n.pitch=t.pitch,n.inside=!!globalThis.HOUSE_WALK?.within},get last(){return n}}}async function qp(e,{lookat:t,house:o,hours:n,stall:a=60,second:s=1e3}){let r=!1,i,m,f=async()=>{if(e.inside&&(await o.load(),r||o.state!=="ready"))return!1;let[c,d,u]=e.eye,l=Math.cos(e.pitch);if(t(c,d,u,c-Math.sin(e.yaw)*l,d+Math.sin(e.pitch),u-Math.cos(e.yaw)*l),e.hour){let x=await n();if(r)return!0;x?.set(e.hour)}return!0},p=new Promise(c=>{i=Di(a,()=>c(!1),s);let d=-1;m=setInterval(()=>{o.progress!==d&&(d=o.progress,i.heard())},s/4)});try{return await Promise.race([f(),p])}catch(c){return console.warn("not back where one was",c),!1}finally{r=!0,clearInterval(m),i.end()}}function Ip(e){let t=e.geometry,{position:o,uv:n}=t.attributes;if(n?.count!==288||o.count!==n.count)return null;let a=Array.from({length:32},()=>new K),s=new Uint8Array(32),r=new K,i=new ge(new Float32Array(n.count*3),3);for(let l=0;l<n.count;l++){let x=Math.round(31*n.getX(l));if(x<0||x>31)return null;n.getY(l)<.99&&(a[x].add(r.fromBufferAttribute(o,l).applyMatrix4(e.matrixWorld)),s[x]++)}if(s.some(l=>l!==8))return null;let m=new K(.006,0,.06),f=new Float32Array(32),p=new K,c=0,d=0,u=0;for(let l=0;l<a.length;l++){let x=Math.max(0,(l-2)/29),v=4*x*(1-x);a[l].multiplyScalar(1/s[l]).addScaledVector(m,_o.smoothstep(x,.9,1)),l&&(r.subVectors(a[l],a[l-1]),f[l]=f[l-1]+r.length(),r.normalize(),p.addScaledVector(r,x-d),c+=r.y*(v-u)),d=x,u=v}if(Math.abs(c)<.01)return null;for(let l=0;l<n.count;l++){let x=Math.round(31*n.getX(l));i.setXYZ(l,Math.max(0,(x-2)/29),f[x],n.getY(l))}return t.setAttribute("cord",i),{eye:a[2],sag:p.divideScalar(c),tie:m}}var Gp=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Up=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var Vp="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!qt.includes(Vp))throw new Error("shore-wood: the read in wood-brush.js has changed");var _0=qt.replace(Vp,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:Or,cos:z0,PI:Cs,abs:Ro,min:yt,max:ot,hypot:Ps,floor:Ul,sign:hy}=Math,Xe=(e,t,o)=>new K(e,t,o),$p={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},vy=1,xy=2,jp=3,gy=4,Kp=5,yy=6,Xp=7,Yp=8,Zp=9,Qp=10,wy=11,by=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Sy={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Ia=e=>e<=0?0:e>=12?13:e+.5,My=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Jp=(e,t,o,n,a)=>t+.5*a*(o-e+a*(2*e-5*t+4*o-n+a*(3*(t-o)+n-e))),Fs=(e,t)=>{if(e<0){let n=Fs(0,t),a=Fs(1,t);return n.map((s,r)=>2*s-a[r])}if(e>12){let n=Fs(12,t),a=Fs(11,t);return n.map((s,r)=>2*s-a[r])}if(e===0||e===12){let n=Sy[e?1:-1][t];return[n[0],.0175,n[1]]}let o=by[Ro(e-6)][t];return[My[e],o[0],o[1]]},Ey=Array.from({length:7},(e,t)=>Array.from({length:15},(o,n)=>Fs(n-1,t))),Io=(e,t)=>{let o=yt(12.99999,ot(0,t*13)),n=yt(11,ot(0,o<1.5?0:Ul(o-.5))),a=Ia(n),s=Ia(n+1),r=s-a,i=(o-a)/r,m=Ey[e],f=(p,c)=>{let d=p?Ia(p)-Ia(p-1):1.5,u=p<12?Ia(p+1)-Ia(p):1.5,l=(m[p+1][c]-m[p][c])/d,x=(m[p+2][c]-m[p+1][c])/u;return(l*u+x*d)/(d+u)};return[0,1,2].map(p=>{let c=m[n+1][p],d=m[n+2][p],u=f(n,p)*r,l=f(n+1,p)*r,x=i*i,v=x*i;return(2*v-3*x+1)*c+(v-2*x+i)*u+(3*x-2*v)*d+(v-x)*l})},_y=(e,t)=>e<0?Io(0,t).map((o,n)=>2*o-Io(1,t)[n]):e>6?Io(6,t).map((o,n)=>2*o-Io(5,t)[n]):Io(e,t),Fn=(e,t)=>{let o=yt(5,Ul(t)),n=t-o,a=[-1,0,1,2].map(s=>_y(o+s,e));return[0,1,2].map(s=>Jp(a[0][s],a[1][s],a[2][s],a[3][s],n))},qs=(e,t)=>{let n=Fn(ot(0,e-.004),t),a=Fn(yt(1,e+.004),t),s=Fn(e,ot(0,t-.05)),r=Fn(e,yt(6,t+.05)),i=Xe(a[0]-n[0],a[2]-n[2],a[1]-n[1]);return Xe(r[0]-s[0],r[2]-s[2],r[1]-s[1]).cross(i).normalize().multiplyScalar(-1)},Gl=e=>{let t=0,o=1;for(let n=0;n<24;n++){let a=(t+o)/2;Io(4,a)[0]<e?t=a:o=a}return(t+o)/2},Fr=.027,k0=(e,t,o=Fr)=>{let n=Fn(e,t),a=qs(e,t);return Xe(n[0]-a.x*o,n[2]-a.y*o,ot(.004,n[1]-a.z*o))},Os=e=>{let t=0,o=1;for(let n=0;n<24;n++){let a=(t+o)/2;Io(6,a)[0]<e?t=a:o=a}return Io(6,(t+o)/2)},wt={x:.48,w:.05,y:.058,t:.0175},eh=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],th=wt.y+wt.t+.018;function oh(e=!1){let{put:t,index:o,mesh:n}=ua(Xe(1,1,1),e,900),[a,s]=$p.c,[r,i]=$p.axis,m=(w,b)=>b?Xe(w.x*r-w.z*i,w.y,w.x*i+w.z*r):Xe(a+w.x*r-w.z*i,.02+w.y,s+w.x*i+w.z*r),f=(w,b,y,g,M)=>M?o.push(w,y,b,w,g,y):o.push(w,b,y,w,y,g),p=(w,b)=>w*20+b,c=(w,b,y=0)=>{let g=ot(0,yt(1,(Os(ot(-1.2,yt(1.2,w)))[2]-b)/.2)),M=b<wt.y-.01?.3*ot(0,1-ot(0,Ro(Ro(w)-wt.x)-wt.w)/.07):0,_=.26*ot(0,yt(1,(Ro(w)-.8)/.25));return ot(.25,1-.38*g-M-_*(.4+.6*g))},d=e?26:46,u=.0062;for(let w of[1,-1])for(let b=0;b<6;b++)for(let y of[0,1]){let g=e?[0,.5,1]:[0,.33,.67,1],M=[],_=y?[...g.map(h=>[h,-Fr-u*.8*(1-h),0]),[1,-Fr-u*.8,1]]:[[0,-.001,1],[0,u-.0014,1],...g.map(h=>[h+(h?0:.02),u*(1-h),0])];for(let[h,z,S]of _){let k=[];for(let T=0;T<=d;T++){let H=T/d,N=H,A=yt(6,b+h),W=Fn(N,A),R=qs(N,A),B=yt(1,yt(N,1-N)*14),D=y?z:z*B,L=Xe(W[0]+R.x*D,W[2]+R.y*D,ot(y?.003:0,W[1]+R.z*D)),C=Xe(0,1,0).addScaledVector(R,-R.y).normalize(),P=y?S?C.clone():R.clone().multiplyScalar(-1):S?C.clone().multiplyScalar(-1).addScaledVector(R,.35):R.clone();P.normalize(),L.z*=w,P.z*=w;let q=W[0],Y=(h-.5)*2,j=Ps(...Io(b+1,N).map(($,ne)=>$-Io(b,N)[ne]))/2;k.push(t(m(L),m(P,1),[q,Y*j,S?1:0,p(y?xy:vy,b+(w<0?6:0))],[j,1,1.2,y?c(q,W[2])*(S?.62:1):S?.5:1]))}M.push(k)}for(let h=0;h+1<M.length;h++){if(!y&&h===1)continue;let z=y&&h===M.length-2?w>0:w>0!=!!y;for(let S=0;S<d;S++)f(M[h][S],M[h+1][S],M[h+1][S+1],M[h][S+1],z)}}function l(w,b,y,g,M,{r:_=.004,caps:h=[1,1],shade:z=()=>1,h:S=null}={}){let k=e?1:2,T=4*(k+1),H=[],N=[];for(let L=0;L<=b;L++)N.push(y(L/b));let A=0,W=N.map(([L,C],P)=>{let q=N[ot(0,P-1)][0],Y=N[yt(b,P+1)][0],j=Y.clone().sub(q).normalize(),$=C.clone().addScaledVector(j,-C.dot(j)).normalize();return[L,j,$,j.clone().cross($)]}),R=N.reduce((L,C,P)=>L+(P?C[0].distanceTo(N[P-1][0]):0),0),B=(L,C)=>{let[P,q,Y,j]=W[L],[$,ne]=S?S(L/b):[g,M],X=[],oe=yt(_,$*.8,ne*.8),J=C?oe*.45:0;for(let ae=0;ae<4;ae++)for(let ce=0;ce<=k;ce++){let re=(ae+ce/k)*Cs/2,ee=[1,-1,-1,1][ae],I=[1,1,-1,-1][ae],Z=z0(re),F=Or(re),O=ee*($-oe-J)+Z*oe,U=I*(ne-oe-J)+F*oe,ie=P.clone().addScaledVector(Y,O).addScaledVector(j,U),de=Y.clone().multiplyScalar(Z).addScaledVector(j,F).addScaledVector(q,C*.8).normalize();X.push(t(m(ie),m(de,1),[A-R/2,O,U,w],[$,ne,R/2,z(ie,de)]))}return X},D=yt(.0035,R/b*.3);for(let L=0;L<=b;L++)if(L&&(A+=N[L][0].distanceTo(N[L-1][0])),L===0&&h[0])H.push(B(0,-1)),W[0][0]=W[0][0].clone().addScaledVector(W[0][1],D),H.push(B(0,0));else if(L===b&&h[1]){let C=W[b][0].clone();W[b][0]=C.clone().addScaledVector(W[b][1],-D),H.push(B(b,0)),W[b][0]=C,H.push(B(b,1))}else H.push(B(L,0));for(let L=0;L+1<H.length;L++)for(let C=0;C<T;C++)f(H[L][C],H[L][(C+1)%T],H[L+1][(C+1)%T],H[L+1][C]);for(let L of[0,1])if(h[L]){let C=H[L?H.length-1:0],[P,q]=W[L?b:0],Y=q.clone().multiplyScalar(L?1:-1),j=t(m(P),m(Y,1),[(L?1:-1)*R/2,0,0,w],[g,M,R/2,z(P,Y)]);for(let $=0;$<T;$++)L?o.push(j,C[$],C[($+1)%T]):o.push(j,C[($+1)%T],C[$])}}let x=Xe(0,0,1),v=Xe(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],b=w.length-1,y=_=>{let h=yt(b-1e-6,_*b),z=Ul(h),S=h-z,k=H=>w[ot(0,yt(b,H))];return[0,1].map(H=>Jp(k(z-1)[H],k(z)[H],k(z+1)[H],k(z+2)[H],S))},g=_=>.026+.012*ot(0,yt(1,(Ro(_)-.8)/.3)),M=_=>{let h=y(ot(0,_-.01)),z=y(yt(1,_+.01)),S=Ps(z[0]-h[0],z[1]-h[1]);return[-(z[1]-h[1])/S,(z[0]-h[0])/S]};l(p(Xp,0),e?40:70,_=>{let h=y(_),z=M(_),S=g(h[0]);return[Xe(h[0]+z[0]*S,h[1]+z[1]*S,0),x]},.0175,.03,{r:.006,h:_=>[.0175+.002*ot(0,Ro(_-.5)*2-.93)/.07,g(y(_)[0])]});for(let _ of[1,-1])l(p(Xp,_>0?1:2),9,h=>{let z=_>0?1:0,S=h*5.9+.05,k=Fn(z,S);return[Xe(k[0]-_*(.04-.006*h),k[2]+.012*(1-h),0),x]},.023,.016,{r:.004,shade:h=>c(h.x,h.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,b)=>{let y=Gl(w);l(p(jp,b),e?18:30,g=>{let M=g*2-1,_=Ro(M)*5.88,h=k0(y,_,Fr+.0085);if(_<.9){let z=k0(y,.9,Fr+.0085);h.y=ot(h.y,z.y)}return h.z*=hy(M)||1,Ro(M)<.02&&(h.z=0),[h,Xe(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:g=>c(g.x,g.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,b],y)=>{let g=M=>-.0585+.078*M*M+.002*Or(y*2.1);l(p(gy,y),e?6:12,M=>{let _=(M*2-1)*b;return[Xe(_+.008*Or(y*3),g(_),w*(1-.1*(_/b)**2)),x]},.048,.0065,{r:.0035,shade:(M,_)=>c(M.x,M.y+.03)*(_.y<-.3?.5:1)*(1-.22*ot(0,(Ro(M.z)-.2)/.06))})});for(let w of[1,-1])l(p(jp,w>0?10:11),e?10:18,b=>{let y=(b*2-1)*.74,g=Gl(y),M=3,_=6;for(let z=0;z<18;z++){let S=(M+_)/2;Fn(g,S)[2]<.029?M=S:_=S}let h=k0(g,M,Fr+.021);return h.y=.029,h.z*=w,[h,v]},.0125,.0065,{r:.003,shade:b=>c(b.x,b.y)});for(let w of[1,-1]){let b=Gl(w*wt.x),y=4,g=6;for(let _=0;_<18;_++){let h=(y+g)/2;Fn(b,h)[2]<wt.y?y=h:g=h}let M=k0(b,y,Fr+.004).z;l(p(Yp,w>0?1:0),12,_=>[Xe(w*wt.x,wt.y+.003*z0((_-.5)*Cs),(_*2-1)*M),Xe(1,0,0)],wt.w,wt.t,{r:.006,shade:(_,h)=>(h.y<-.3?.42:1)*(1-.34*ot(0,(Ro(_.z)-.28)/.13))});for(let _ of[1,-1]){let h=Os(w*wt.x);l(p(Yp,2+(w>0?2:0)+(_>0?1:0)),6,z=>{let S=z*Cs/2,k=h[2]-wt.y-.012;return[Xe(w*wt.x,wt.y+wt.t+.004+k*(1-z0(S))*.92,_*(M-.004-.07*(1-Or(S))+.01*z)),Xe(1,0,0)]},.0095,.009,{r:.003,h:z=>[.0095,.007+.009*Or(z*Cs)],shade:()=>.86})}}for(let w of[1,-1]){let b=(y,g,M)=>{let _=y,h=Io(6,_),z=qs(_,5.9),S=Ps(z.x,z.z)||1,k=Xe(z.x/S,0,z.z/S);return Xe(h[0]+k.x*g,h[2]+M,ot(.012,h[1]+k.z*g)*w)};l(p(Kp,w>0?0:1),e?30:54,y=>{let g=qs(y,5.9),M=Ps(g.x,g.z)||1;return[b(y,-.0145,.0275),Xe(g.x/M,.12,w*g.z/M)]},.0295,.0265,{r:.007,shade:(y,g)=>{let M=g.z*w<-.3;return g.y<-.4?.5:M?.74:1}}),l(p(yy,w>0?0:1),e?30:54,y=>{let g=qs(y,5.8),M=Ps(g.x,g.z)||1;return[b(y,.0065,-.0165),Xe(0,1,0).addScaledVector(Xe(g.x/M,0,w*g.z/M),-.12)]},.0125,.0085,{r:.006,shade:(y,g)=>g.y<-.4?.72:1})}for(let[w,b,y]of[[1,.945,1.225],[-1,.93,1.262]]){let g=e?5:9,M=e?4:8,_=S=>ot(.003,Os(w*S)[1]-.03),h=(S,k)=>Os(w*S)[2]+.03+.008*(1-k*k),z=[];for(let S=0;S<=g;S++){let k=b+(y-b)*S/g,T=[];for(let H=0;H<=M;H++){let N=H/M*2-1,A=S===0?.035*(1-N*N):.035*(1-N*N)*(1-S/g)**2;T.push(t(m(Xe(w*(k+A),h(k,N),N*_(k))),m(Xe(0,1,.06*N).normalize(),1),[w*(k+A),N*_(k),0,p(Zp,w>0?0:1)],[_(k),1,1.3,1-.3*ot(0,Ro(N)-.72)/.28]))}z.push(T)}for(let S=0;S<g;S++)for(let k=0;k<M;k++)f(z[S][k],z[S][k+1],z[S+1][k+1],z[S+1][k],w<0);l(p(Zp,w>0?2:3),e?6:12,S=>{let k=S*2-1;return[Xe(w*(b+.035*(1-k*k)),h(b,k)-.01,k*(_(b)+.006)),v]},.0125,.007,{r:.004,shade:(S,k)=>k.y<-.3?.5:.95})}for(let w of[1,-1]){let y=Os(.15),g=y[2]+.054,M=w*(y[1]-.016);l(p(Kp,w>0?2:3),4,h=>[Xe(.15+(h-.5)*.17,g+.0045,M),x],.023,.0085,{r:.005});let _=h=>{let z=(h-.5)*1.36*Cs;return Xe(.15+.024*Or(z)*(1+.1*Ro(h-.5)*2),g+.052-.03*z0(z),M)};l(p(Qp,0),e?9:16,h=>[_(h),x],.0052,.0046,{r:.0044}),l(p(Qp,1),2,h=>[Xe(.15,g+.008+.016*h,M),x],.0064,.0064,{r:.006})}return eh.forEach(([w,b,y,g],M)=>l(p(wy,M),e?9:22,_=>[Xe(w+(y-w)*_,th+.002*Or(_*3.1),b+(g-b)*_),x],.015,.015,{r:.0145,shade:(_,h)=>h.y<-.5?.55:1,h:_=>{let h=ot(0,yt(1,(_-.7)/.13)),z=h*h*(3-2*h),S=ot(0,(_-.965)/.035);return[(.0125+.0025*yt(1,_/.08))*(1-z)+.05*z*(1-.22*S*S),.015*(1-z)+.0052*z]}})),n()}var On=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},zy=[.17,-.92],nh=_0+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${zy.map(On)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${On(wt.y+wt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${On(wt.w)}-abs(abs(q.x)-${On(wt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${On(th)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${eh.map(([e,t,o,n])=>`{ float f=(q.x-(${On(e)}))/${On(o-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${On(t)})-(${On(n-t)})*f)); }`).join(`
    `)} }
  return in_;
}
vec3 boatPaint(vec4 o,vec4 h,vec4 hull,vec3 way){
  float code=floor(o.w+.5),kind=floor(code/20.),n=code-kind*20.,px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0010,.0050,px),fine=1.-smoothstep(.0025,.0090,px);
  float s=o.y+o.z*1.31, soft=max(.0007,.6*px);
  bool skin_=kind==1.||kind==2.;
  float ex=h.x-abs(o.y),ez=skin_||kind==9.&&n<1.5?1.:h.y-abs(o.z),edge=skin_?h.x+o.y:min(max(ex,ez),1.);

  float slow=bnNoise(vec2(o.x*2.7+code*7.3,code*.37+s*3.)), rag=bnNoise(vec2(o.x*31.+code*3.,s*60.));
  if(kind==10.){ float rust=smoothstep(.52,.60,bnNoise(o.xy*160.+code)),rubbed=smoothstep(.50,.62,o.y/max(h.x,.001)+.3*(rag-.5)); return mix(mix(vec3(.100,.092,.088),vec3(.150,.074,.036),rust*.7),vec3(.330,.316,.290),.65*rubbed*near)*mix(.5,1.,h.w); }

  vec3 c; float bare=0., ply=1.;
  if(kind==1.){ c=vec3(.800,.690,.440); bare=.12; }
  else if(kind==2.) c=mix(vec3(.330,.176,.078),vec3(.268,.142,.070),step(.5,fract(n*.5+.2)));
  else if(kind==3.) c=vec3(.440,.250,.112);
  else if(kind==4.) c=mix(vec3(.500,.322,.168),vec3(.430,.270,.146),fract(n*.618+.2));
  else if(kind==5.) c=vec3(.600,.385,.165);
  else if(kind==6.) c=vec3(.420,.150,.034);
  else if(kind==7.) c=vec3(.360,.158,.040);
  else if(kind==8.) c=vec3(.430,.212,.080);
  else if(kind==9.){ c=vec3(.740,.650,.430); bare=.12; ply=n<1.5?.55:.8; }
  else { c=vec3(.640,.420,.190); float along=o.x/max(h.z,.01)*.5+.5, collar=step(.345,along)*step(along,.415), blade=smoothstep(.798,.800,along+.008*(rag-.5)); c=mix(c,vec3(.230,.108,.052),collar); c=mix(c,vec3(.760,.660,.430),blade); bare=.34*blade; ply=1.-.6*collar;
    c*=1.-.42*(1.-smoothstep(.0006,.0014+px,abs(abs(along-.38)-.035)*2.*h.z))*fine; }
  vec3 flat_=c; c=mix(c,woodPaint(c,vec2(o.x*(kind==1.?.8:1.15),s*(kind==1.?.9:1.35)),code*.413,bare,px*1.2),ply);
  if(!skin_||kind==2.) c*=1.+.20*(bnNoise(vec2(o.x*9.+code,s*430.))-.5)*near;

  float hard=smoothstep(.0,.0032+.0030*rag+.7*px,max(0.,skin_?edge:min(ex,1.)>.9?ez:edge)), rubbed=(1.-hard)*smoothstep(.40,.46,slow)*(kind==11.?0.:1.);
  if(!skin_) c=mix(c,(kind==4.?vec3(.700,.520,.320):kind==11.?c*1.3:vec3(.800,.580,.310)),rubbed*(kind==5.||kind==8.?.72:.50)*fine);
  if(kind==4.){ float tread=(1.-smoothstep(.12,.40,abs(o.x)+.10*(slow-.5)))*step(.5,way.y); c=mix(c,vec3(.560,.440,.300),.55*tread*smoothstep(.40,.46,bnNoise(vec2(o.x*5.+code,s*46.))+.10*(rag-.5))); }
  if(kind==8.){ float sat=exp(-5.*o.x*o.x); c=mix(c,vec3(.620,.400,.215),.42*sat*smoothstep(.42,.48,bnNoise(vec2(o.x*4.+code,s*40.)))); }
  if(kind==5.){
    float silver=smoothstep(.55,.60,bnNoise(vec2(o.x*2.9+code*2.,s*19.))+.12*(rag-.5)); c=mix(c,vec3(.600,.490,.335),.42*silver);
    if(n<1.5&&o.z>0.){ float cut=abs(abs(o.x+.04)-.41+o.y*1.6)/1.89; c*=1.-.55*(1.-smoothstep(.0006,.0014+px*.7,cut))*fine;
      vec2 q=vec2((fract(o.x/.19+.5)-.5)*.19,o.y); float d=length(q); c=mix(c,vec3(.360,.185,.066),(1.-smoothstep(.0052,.0056+px*.6,d))*.75*fine); c*=1.-.40*near*(1.-smoothstep(0.,.0011,abs(d-.0057)))*step(-.2,q.y/.0057); }
  }
  if(kind==9.&&n<1.5){ float seam=abs(fract(o.y/.052+.5)-.5)*.052; c*=mix(.93,1.05,fract(floor(o.y/.052+.5)*.618+.3)); c*=1.-.62*(1.-smoothstep(.0010,.0018+px*.6,seam)); }

  if(skin_){
    float bay=abs(fract(o.x/.19)-.5)*.19,d=length(vec2(bay,edge-.010)),on=step(abs(o.x),.93)*(1.-step(.5,o.z));
    c=mix(c,kind==1.?vec3(.470,.330,.190):vec3(.480,.230,.095),on*(1.-smoothstep(.0030,.0036+px*.6,d))*near*.8); c*=1.-.30*on*near*(1.-smoothstep(.0,.0014,abs(d-.0040)))*step(edge-.010,.001);
    float under=h.x-o.y, band=(kind==1.?.0065:.0045)+.0045*slow+.0020*(rag-.5);
    if(kind==1.) c=mix(c,c*vec3(.50,.45,.50),(1.-smoothstep(band-soft,band+soft,under))*(1.-.55*smoothstep(.004,.012,px)));
    else c*=1.-.46*(1.-smoothstep(band-soft,band+soft,edge))*(1.-.5*smoothstep(.004,.012,px));
    c=mix(c,flat_*(kind==1.?vec3(1.20,1.22,1.28):vec3(1.7,1.62,1.5)),(1.-smoothstep(.0014-.5*soft,.0024+soft,kind==1.?edge:under))*(1.-step(.5,o.z))*.62*fine*smoothstep(.30,.36,slow));
  }

  float lit=1.;
  if(kind==1.||kind==6.||kind==7.){ float face=dot(way,normalize(vec3(-.17,.55,.92)))+.10*(bnNoise(vec2(o.x*6.+code,s*24.))-.5)+.05*(rag-.5), w=max(.012,1.5*fwidth(face)); lit=smoothstep(.10-w,.10+w,face); }

  else { vec3 at=vec3(hull.x,hull.w,hull.y); float in_=shadeInBoat(at,kind); lit=1.-smoothstep(-soft,soft,in_); float turn=dot(way,normalize(vec3(-.17,.75,.92))); lit*=smoothstep(-.02,.06,turn+.05*(rag-.5)); }
  float day=(1.-uBoatNone)*(1.-.7*uBoatLow)*(1.-.70*smoothstep(.008,.034,px));
  c*=mix(vec3(1.),mix(kind==1.?vec3(.640,.660,.800):vec3(.500,.455,.560),kind==1.?vec3(1.03,1.01,.98):vec3(1.20,1.14,1.02),lit),day);

  if(kind==2.||kind==3.||kind==4.){ float mark=hull.w+.030+.016*(slow-.5)+.006*(rag-.5); c*=mix(vec3(1.),vec3(.76,.74,.72),1.-smoothstep(-soft,soft,mark+.012)); }
  if(kind==1.){

    float hh=hull.z+.0040*(slow-.5)+.0030*(rag-.5)+.002*sin(28.*hull.x+17.*hull.y), k=soft+.0010;
    c*=mix(vec3(1.),vec3(.76,.77,.74),1.-smoothstep(.036-k,.036+k,hh+.018*(bnNoise(vec2(o.x*11.,3.))-.5)));
    c=mix(c,vec3(.250,.262,.130)*(.8+.5*rag),.62*(1.-smoothstep(.017-k,.017+k,hh))*smoothstep(.0,.02,.02+px));
    c*=mix(vec3(1.),vec3(.42,.44,.46),1.-smoothstep(.0085-k,.0085+k+.5*px,hh)); c+=vec3(.150,.170,.165)*near*(1.-smoothstep(.0008,.0016,abs(hh-.0105)))*smoothstep(.45,.52,slow);
    float keel=1.-smoothstep(-.047,-.041,hull.w); c=mix(c,vec3(.290,.092,.012),keel);
    float run=smoothstep(.80,.84,bnNoise(vec2(o.x*74.+1.6*slow,1.7+hull.w*4.)))*smoothstep(.015,.085,hull.w); c*=1.-.15*run*vec3(.5,.8,1.)*fine;
  }
  return c*mix(.62,1.,smoothstep(.2,1.,h.w));
}
`;var Je={c:{value:new K(0,.02,0)},axis:{value:new Ae(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function rh(e,t={value:.02}){Je.level=t,e.then(o=>{Je.c.value.set(o.center[0],.02,o.center[1]);let n=0,a=[1,0];for(let s of o.polygon)for(let r of o.polygon){let i=r[0]-s[0],m=r[1]-s[1],f=i*i+m*m;f>n&&(n=f,a=[i,m])}Je.axis.value.set(a[0],a[1]).normalize(),Je.ready=!0}).catch(()=>{})}var Ga=e=>2*Math.PI/e;function ah(e,t=Je.level.value){Je.heave.value=t-.02+.02*Math.sin(e*Ga(4.3))+.008*Math.sin(e*Ga(3.1)+1.3),Je.roll.value=.021*Math.sin(e*Ga(4.7)+.7)+.009*Math.sin(e*Ga(3.3)),Je.pitch.value=.012*Math.sin(e*Ga(3.9)+2)+.005*Math.sin(e*Ga(5)+.4)}function sh(e,t,o){t.updateWorldMatrix(!0,!1);let n=o&&Ip(t),a={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=r=>{s&&s.call(e,r),Object.assign(r.uniforms,{uBoatC:Je.c,uBoatAxis:Je.axis,uBoatHeave:Je.heave,uBoatRoll:Je.roll,uBoatPitch:Je.pitch,uBoatInv:a}),n&&Object.assign(r.uniforms,{uEye:{value:n.eye},uSag:{value:n.sag},uTie:{value:n.tie}}),o||Object.assign(r.uniforms,{uBoatSea:Je.level,uWoodTile:ut,uBoatLow:er,uBoatNone:Jo});let i=n?"varying vec3 vLay;":o?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";r.vertexShader=i+(n?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${n?Gp:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),r.fragmentShader=i+(o?"":da+nh)+r.fragmentShader.replace("#include <opaque_fragment>",(n?Up:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(n?"mooring":o?"rope":"hull-brushed")}var{sin:qn,cos:T0,PI:ky,abs:A0,min:Ty,max:Ay}=Math,ln=(e,t,o)=>new K(e,t,o),Vl=ky*2,mo={s:[-2.735,2.7],t:.446,top:.342,thick:.058},fn={t:.335,w:.083,y:[.118,.283]},Yt={t:.372,w:.078,y:[.34,.418]},un={r:.086,top:.876,foot:-1.25},dn={r:.097,top:.868,tie:.735},$l={s:.092,t:.052,foot:-1.15},bo={s:.128,w:.04,y:[.04,.116],t:.7},dr={s:-2.894,w:.146,t:.392,top:.186},ch=200,jl=150,Kl=100,Ry=()=>{let e=[],[t,o]=mo.s,n=29,a=t,s=Array.from({length:n},(m,f)=>.15+.062*tr(f+3)),r=Array.from({length:n-1},(m,f)=>.007+.01*tr(f+71)),i=(o-t-r.reduce((m,f)=>m+f,0))/s.reduce((m,f)=>m+f,0);return s.forEach((m,f)=>{e.push({s:a+m*i/2,w:m*i/2,k:f}),a+=m*i+(r[f]||0)}),e};function lh(e=!1){let{piece:t,bolt:o,put:n,index:a,mesh:s}=ua(ln(1,1,1),e,ch),[r,i]=Qe.centre,[m,f]=Qe.axis,p=ln(m,0,f),c=ln(-f,0,m),d=ln(0,1,0),u=(b,y,g)=>ln(r+m*b-f*y,g,i+f*b+m*y),l=1;for(let b of[-1,1])t(l++,u(mo.s[0]+.035,b*fn.t,(fn.y[0]+fn.y[1])/2),u(mo.s[1]-.04,b*fn.t,(fn.y[0]+fn.y[1])/2),d,(fn.y[1]-fn.y[0])/2,fn.w,{rows:14,r:.012,dark:(y,g)=>y>.02?.62:g*b>0?.8:.92});l=10;for(let{s:b,w:y,k:g}of Ry()){let M=z=>tr(g*7+z)-.5,_=mo.top-mo.thick/2+.004*M(1),h=mo.t;t(l++,u(b+.006*M(2),-h+.02*M(3),_+.003*M(4)),u(b-.006*M(2),h+.02*M(5),_-.003*M(4)),p,y,mo.thick/2,{rows:9,r:.009,dark:(z,S,k,T)=>A0(k)>h-.014?.5:(A0(T)>.5?.5:1)*(S>0?.55:1)})}l=50;for(let b of[-1,1]){let y=b<0?.42:-.36,g=(Yt.y[0]+Yt.y[1])/2;for(let[M,_]of[[mo.s[0]-.012,y-.004],[y+.004,mo.s[1]+.012]]){let h=tr(l*3)-.5;t(l++,u(M,b*Yt.t+.006*h,g),u(_,b*Yt.t-.006*h,g+.003*h),c,Yt.w,(Yt.y[1]-Yt.y[0])/2,{rows:16,r:.013,dark:(S,k)=>k>.01?.66:1});let z=Math.round((_-M)/.85);for(let S=0;S<z;S++)o(u(M+(_-M)*(S+.5)/z+.05*(tr(l*5+S)-.5),b*Yt.t,Yt.y[1]-6e-4),d,l*9+S-450)}}l=60;for(let b of[-1,1])for(let y of[-1,1])t(l++,u(b*Qe.end[0],y*Qe.end[1],$l.foot),u(b*Qe.end[0],y*Qe.end[1],fn.y[0]+.004),p,$l.s,$l.t,{rows:6,r:.012,dark:(g,M,_)=>_>.52?.62:1});for(let b of[-1,1])t(l++,u(b*bo.s,-bo.t-.012*b,(bo.y[0]+bo.y[1])/2),u(b*bo.s,bo.t-.01*b,(bo.y[0]+bo.y[1])/2),p,bo.w,(bo.y[1]-bo.y[0])/2,{rows:9,r:.01,dark:(y,g,M)=>A0(M)<.44?.52:1});let x=60;for(let b of[-1,1])for(let y of[-1,1])o(u(b*(bo.s+bo.w-4e-4),y*Qe.middle,.078),p.clone().multiplyScalar(b),x++);l=66,t(l++,u(mo.s[0]+.023,-.417,.112),u(mo.s[0]+.023,.417,.112),d,.171,.02,{rows:4,r:.006,dark:b=>b>.15?.5:b<-.02?.7:.88}),t(l++,u(dr.s,-dr.t,dr.top-.12),u(dr.s-.008,dr.t-.012,dr.top-.124),p,dr.w,.12,{rows:4,r:.017,wear:1.4,dark:(b,y)=>b>dr.w-.03?.56:y>.02?.74:1}),l=Kl;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((b,y)=>t(l++,u(0,b*Qe.middle,un.foot),u(v[y][0],b*Qe.middle+v[y][1],un.top-.02*y),p,un.r,un.r,{round:!0,taper:.045,rows:14,r:.014,dark:(g,M,_)=>{let h=(un.foot+un.top)/2+_;return h<.42&&h>.1&&M*b<0?.74:1}}));let[E,w]=Qe.mooring;t(l++,u(E,w,un.foot),u(E-.004,w+.006,dn.top),p,dn.r,dn.r,{round:!0,taper:.03,rows:14,r:.016,dark:(b,y,g)=>{let M=(un.foot+dn.top)/2+g;return A0(M-dn.tie+.03)<.075?.66:1}});{let y=e?40:76,g=e?5:8,M=dn.r*.985+.0135*.82,_=2.62,h=Math.atan2(.48-w,2.645-E),z=[],S=0,k=null,T=null;for(let A=0;A<=y;A++){let W=A/y,R=h-W*_*Vl,B=ln(E+T0(R)*(M+.004*qn(W*40)),w+qn(R)*(M+.004*qn(W*40)),dn.tie-.003-W*_*.0135*1.92+.004*qn(R*2+1));z.push(B)}{let A=z[y],W=h-_*Vl,R=ln(T0(W),qn(W),0),B=ln(qn(W),-T0(W),0);for(let D=1;D<=10;D++){let L=D/10;z.push(A.clone().addScaledVector(R,.016*qn(L*2.4)).addScaledVector(B,.04*qn(L*1.6)).add(ln(0,0,-.19*L*(.45+.55*L))))}}let H=[];z.forEach((A,W)=>{let R=u(A.x,A.y,A.z),B=z[Ty(W+1,z.length-1)],D=z[Ay(W-1,0)],L=u(B.x,B.y,B.z).sub(u(D.x,D.y,D.z)).normalize(),C=ln(0,0,0);T=(T||d.clone()).addScaledVector(L,-(T||d).dot(L)).normalize(),C.crossVectors(L,T),k&&(S+=R.distanceTo(k)),k=R;let P=W===z.length-1,q=W>z.length-3?1.22:1;for(let Y=0;Y<g;Y++){let j=Y/g*Vl,$=T.clone().multiplyScalar(T0(j)).addScaledVector(C,qn(j));H.push(n(R.clone().addScaledVector($,.0135*(P?.55:q)),$,[S,j,0,jl],[.0135,.0135,1,W<y?.86:1]))}});for(let A=0;A+1<z.length;A++)for(let W=0;W<g;W++){let R=H[A*g+W],B=H[A*g+(W+1)%g],D=H[(A+1)*g+W],L=H[(A+1)*g+(W+1)%g];a.push(R,B,D,B,L,D)}let N=(z.length-1)*g;for(let A=1;A+1<g;A++)a.push(H[N],H[N+A+1],H[N+A])}return s()}var ih=[.04,-.92],Ly=_0+`
uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${ih[0]},${ih[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Yt.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Yt.t-Yt.w).toFixed(4)}+lean.y*up),${(Yt.t-Yt.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${Qe.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(un.top-.02).toFixed(3)}-y)); if(q.y<${Qe.middle}) in_=max(in_,${un.r}-length(a-lean*t));
  a=q-vec2(${Qe.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${dn.top.toFixed(3)}-y)); if(q.y<${Qe.mooring[1]}) in_=max(in_,${dn.r}+.012*step(abs(t-${(dn.tie-mo.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${ch-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${jl-.5}&&id<${jl+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${Kl-.5}&&id<${Kl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0004,.0014,endd),turnA=atan(o.z,o.y);
  float arris=round_?endd:min(max(h.x-abs(o.y),h.y-abs(o.z)),max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));

  float s=round_?(abs(turnA)+.42*sin(turnA))*h.x+id*.7:o.y+o.z*1.37+id*.37;
  float slow=bnNoise(vec2(o.x*1.9+id*5.,s*9.)),rag=bnNoise(vec2(o.x*23.+id,s*70.)),coarse=bnNoise(vec2(o.x*2.3+id*5.,s*31.));

  vec3 tan_=vec3(.440,.300,.166),silver=vec3(.385,.345,.275),c=mix(tan_,silver,clamp(.10+.72*own.y+(kerb?-.12:0.),0.,1.))*(plank?.66+.50*own.x:round_?.86+.12*own.x:.80+.26*own.x);
  if(end<.99) c=mix(c,woodPaint(c,vec2(o.x*(round_?.9:1.),s*(round_?1.2:1.25)),own.x*7.+id*.31,0.,px*1.15),.86);
  c*=1.+near*.20*(bnNoise(vec2(o.x*7.5,s*240.))-.5)*(1.-end);

  float late=round_?1.-smoothstep(.27,.43,.75*bnNoise(vec2(o.x*2.1+id,s*30.))+.25*bnNoise(vec2(o.x*4.3,s*71.+id))):0.; c*=1.-.16*late*(1.-end)*fine;
  float vein=s*41.+1.6*bnNoise(vec2(o.x*1.9+id,s*6.)), line=abs(fract(vein)-.5), here=step(.55,bnHash(vec2(floor(vein),id)))*smoothstep(.38,.44,bnNoise(vec2(o.x*3.1+floor(vein)*3.7,id))); if(!round_) c*=1.-.34*here*(1.-end)*(1.-smoothstep(.035,.035+max(.05,41.*px),line))*fine;

  float lane=s*27.+.5*bnNoise(vec2(o.x*2.9,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),mid=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.30*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-mid));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/27.,w=.0019*gone; c*=1.-.70*step(.80,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0004+px*.7,slit))/(1.+px*140.);


  float split=1.-smoothstep(.0012,.0036,px);
  if(end>.01){ vec2 heart=round_?h.xy*(own-.5)*.35:h.xy*vec2((own.x-.5)*2.,own.y>.5?1.4+own.x:-1.4-own.x),q=o.yz-heart-.010*vec2(bnNoise(o.yz*21.+id)-.5,bnNoise(o.zy*19.+id+4.)-.5);
    float r=length(q),space=.0095+.0045*own.y,turn=r/space+1.9*bnNoise(vec2(r*38.,id*3.))+.5*bnNoise(o.yz*26.+id),wt=max(.06,1.2*fwidth(turn)),ring=smoothstep(.62-wt,.62+wt,fract(turn))*(1.-smoothstep(.93,1.,fract(turn))); ring=mix(ring,.3,smoothstep(.25,.6,fwidth(turn)));
    vec3 e=mix(tan_,silver,.55+.3*own.y)*(plank?.70:round_?1.02:.92)*(1.-.30*ring*smoothstep(.22,.50,bnNoise(o.yz*vec2(31.,37.)+id*2.)))*(.90+.22*bnNoise(o.yz*vec2(90.,110.)+id));
    float a=atan(q.y,q.x); for(int k=0;k<(round_?6:2);k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=(round_?.0026:.0014)*smoothstep(.0,.06,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-(round_?.72:.52*split)*(1.-smoothstep(open_,open_+.0005+px*.7,off))*step(.30,bnNoise(vec2(r*15.,f*9.+id))); }
    c=mix(c,e,end); }

  if(!round_){ vec2 kc=vec2(floor(o.x*1.7+id*3.3),0.),kd=vec2(o.x-(kc.x+.5-id*3.3+.5*(bnHash(kc+id)-.5))/1.7,o.y-(bnHash(kc+id+4.)-.5)*1.5*h.x); float kr=length(kd*vec2(.72,1.))*(1.+.16*(rag-.5)),big=.008+.010*bnHash(kc+id+9.),has2=step(.66,bnHash(kc+id+2.))*(1.-end)*step(abs(o.z),h.y+.01)*step(h.y-.012,abs(o.z));
    c=mix(c,vec3(.170,.096,.050)*(.8+.5*step(.5,fract(kr*330.))*near),has2*(1.-smoothstep(big-soft,big+soft,kr))*.72); c*=1.-.26*has2*step(big,kr)*(1.-smoothstep(big*1.5-soft,big*1.5+soft,kr)); }

  if(!round_){ float wide=.0030+.0085*slow, found=bnNoise(vec2(o.x*3.1+id,o.y*6.+o.z*5.+id)); c=mix(c,mix(vec3(.620,.470,.290),vec3(.560,.500,.390),own.y),(1.-smoothstep(wide-soft,wide+soft,arris))*smoothstep(.34,.40,found)*(kerb?.80:.58)*(1.-.6*end)*step(-.2,n.y)); }
  else c=mix(c,silver*1.22,(1.-smoothstep(.010,.012+soft,endd+.008*(rag-.5)))*(1.-end)*.55);

  if(plank){ vec2 nl=vec2(abs(o.x)-.262-.010*(own.x-.5),abs(o.y)-.56*h.x); float d=length(nl),up=step(.5,n.y),tear=(1.-smoothstep(.0030,.0034+soft,abs(nl.y+.001*(rag-.5))+.045*abs(nl.x)))*smoothstep(.0,.004,abs(nl.x)); c*=1.-up*vec3(.18,.34,.44)*tear*fine;
    c=mix(c,vec3(.074,.060,.054),up*(1.-smoothstep(.0044,.0048+px*.6,d))); c=mix(c,vec3(.330,.290,.250),up*near*(1.-smoothstep(.0010,.0016,length(nl*sign(vec2(o.x,o.y))+vec2(.0012,-.0014))))); }

  vec2 q=pierFrame(at.xz-pierCentre); float day=(1.-uPierNone)*(1.-.75*uPierLow)*(1.-.75*smoothstep(.008,.034,px));
  float face=dot(normalize(n),normalize(vec3(.66,.60,.42)))+(round_?.16:.06)*(slow-.5)+.05*(rag-.5),fw=max(.012,1.5*fwidth(face)),lit=smoothstep(.16-fw,.16+fw,face); if(round_) lit=.45*lit+.55*smoothstep(.52-fw,.52+fw,face);
  if(at.y<${(mo.top+.012).toFixed(3)}&&at.y>${(mo.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.590,.560,.635):vec3(.560,.545,.690),vec3(1.12,1.08,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(Yt.t-Yt.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));


  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine);

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.135:.082,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow));
  c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.085,.105,.048),vec3(.165,.190,.066),smoothstep(.50,.56,rag)),weed*.78);
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7);
  return c*shade;
}
`;function fh(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=n=>{o.call(e,n),Object.assign(n.uniforms,{uPierSea:t,uWoodTile:ut,uPierLow:er,uPierNone:Jo,uPierHour:Mi}),n.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),n.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+gu+da+Ly+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-last-light"}function uh(e,t){let{geometry:o}=e,{position:n,normal:a}=o.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let r=1.538,i=.31,m=r+i,f=0;for(let p=0;p<n.count;p++){let c=n.getY(p)*s[5]+s[13];if(c>m||c<r-.002)continue;let d=n.getX(p)*s[0]+n.getZ(p)*s[8]+s[12],u=n.getX(p)*s[2]+n.getZ(p)*s[10]+s[14],l=r-t(d,u)+.045;if(!(l<=0||l>.61)){if(n.setY(p,n.getY(p)-l*(m-c)/(i*s[5])),a){let x=a.getX(p),v=a.getY(p)/(1+l/i),E=a.getZ(p),w=1/Math.max(1e-4,Math.sqrt(x*x+v*v+E*E));a.setXYZ(p,x*w,v*w,E*w)}f++}}return f&&(n.needsUpdate=!0,a&&(a.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),f}function mh(e,t,o,n,a,s){let r=e.position,i=e._root3q,m=n.elements,f=r.array,p=i.array;if(!(f instanceof Int16Array&&r.normalized&&p instanceof Int16Array))return()=>null;let c=r.isInterleavedBufferAttribute?r.data.stride:r.itemSize,d=r.offset||0,u=o.x/32767,l=o.y/32767,x=o.z/32767,v=m[0]/32767,E=m[5]/32767,w=m[10]/32767,b=a<=2.04?[2.04]:[1,4,8];function y(g,M,_,h,z,S,k){for(let T=g;T<M;T++){let H=t[T],N=t[T+1];if(H===N)continue;let A=p[H*4+3]*(8/32767);if(!A)continue;let W=m[12]+p[H*4]*v,R=m[13]+p[H*4+1]*E,B=m[14]+p[H*4+2]*w,D=(p[4*H]+32768>>11)*32+(p[4*H+2]+32768>>11),L=_[D];if(!L){L=new Float64Array(2+b.length*4);for(let X=0;X<L.length;X+=2)L[X]=1/0,L[X+1]=-1/0;_[D]=L,L.number=h.push(L)-1}k[T-g]=L.number,z[0]=Math.min(z[0],W),z[2]=Math.min(z[2],B),S[0]=Math.max(S[0],W),S[2]=Math.max(S[2],B);let C=0,P=0,q=0,Y=0,j=0,$=0;for(let X=H*c+d,oe=N*c+d;X<oe;X+=c){let J=f[X],ae=f[X+2];C=Math.min(C,J),P=Math.max(P,J),q=Math.min(q,ae),Y=Math.max(Y,ae);let ce=f[X+1];j=Math.min(j,ce),$=Math.max($,ce)}let ne=l*Math.min(1,A);L[0]=Math.min(L[0],R+j*ne),L[1]=Math.max(L[1],R+$*ne);for(let X=0;X<b.length;X++){let oe=Math.min(A,b[X]),J=2+X*4;L[J]=Math.min(L[J],W+C*u*oe),L[J+1]=Math.max(L[J+1],W+P*u*oe),L[J+2]=Math.min(L[J+2],B+q*x*oe),L[J+3]=Math.max(L[J+3],B+Y*x*oe)}}}return(g,M)=>{let _=[],h=b.map(()=>[]),z=[1/0,0,1/0],S=[-1/0,0,-1/0],k=new Uint16Array(M-g);y(g,M,[],_,z,S,k);for(let T of _)for(let H=0;H<b.length;H++){let N=new Ze,A=2+H*4;N.min.set(T[A]-.39,T[0]-.19,T[A+2]-.39),N.max.set(T[A+1]+.39,T[1]+.02,T[A+3]+.39),h[H].push(N)}return{min:z,max:S,groups:h,knobs:s,tileOf:k}}}var dh=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),ph={path_shale:.08,path_grass:.07,rod_fittings:.08},Is=[],Ua=new yn;function hh(e){return Is.length=0,e.traverse(t=>{t.isMesh&&(ph[t.name]||t.userData.within)&&Is.push(t)}),Is}function Xl(e,t,o){let n=e.geometry;return n.boundingSphere||n.computeBoundingSphere(),Ua.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(Ua.center.x-t.x,Ua.center.z-t.z)-Ua.radius>e.userData.within:Ua.center.distanceTo(t)-Ua.radius>ph[e.name]*o}function vh(e,t,o,n=()=>null,a=()=>[],s=null,r=()=>null,i=()=>null){let m=new Ee,f=new Ot,p=[],c=new Ee,d=new Ot,u=new K,l=new Ae,x=0,v=[];function E(S,k,T,H){let N=v[x-1]||={at:new Ee().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return k&&N.look&&N.at.equals(S)&&N.block===T&&N.bank===H&&(!T||T.solid)||(N.n++,N.at.copy(S),N.look=k,N.block=T,N.bank=H),N.n}let w=Pi(new Ee),b=new Map;function y(S,k){if(!S||!k)return S||k||null;let T=b.get(k);return(!T||T.bank!==S)&&b.set(k,T={bank:S,hides:H=>S.hides(H)||k.hides(H)}),T}function g(){for(;p.length;)p.pop().isolaOccluded=!1}function M(S,k=!1){if(s)for(let T of s.bodies)T.mesh.isolaRanges=!k&&S>0&&T.shown?.[S-1]||null;for(let T of t)T.mesh.isolaRanges=S>0&&T.runs?.[S-1]?.live?T.runs[S-1]:null}let _=e.onBeforeRender,h=e.onAfterShadows,z=e.onAfterRender;return e.onBeforeRender=function(S,k,T){_.apply(this,arguments),x++;let H=o.bladeView!==!1&&!o.lodRangeOff&&T.isPerspectiveCamera&&!T.isArrayCamera;H&&f.setFromProjectionMatrix(m.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));let N=H&&o.houseHides!==!1?n(T):null,A=H&&o.bankHides!==!1?i(T):null,W=y(A,N),R=o.bankBodies!==!1&&A?.things||null,B=H&&s?r(T):null,D=E(m,H,N,A);for(let P of t){let{mesh:q,c:Y,width:j}=P;if(!Y.cells)continue;let $=(P.runs||=[])[x-1]||={starts:new Int32Array(Y.cells.first.length),counts:new Int32Array(Y.cells.first.length),count:0,live:!1};if($.live=!o.lodRangeOff,!$.live||!q.visible||q.isolaOccluded)continue;let ne=Y.cells.groups[j];($.sight!==D||$.boxes!==ne||$.culled!==q.frustumCulled||!Qu($.pass,P.pass))&&(Ju(P,ne,H&&q.frustumCulled?f:null,q.frustumCulled?W:null,$),$.sight=D,$.boxes=ne,$.culled=q.frustumCulled,$.pass=P.pass),!$.count&&H&&q.frustumCulled&&(q.isolaOccluded=!0,p.push(q))}let L=null;if(s)for(let P of s.bodies){let{mesh:q}=P,Y=P.shown||=[];H&&P.frame&&P.frame!==L&&(L=P.frame,d.setFromProjectionMatrix(c.copy(P.frame).invert().premultiply(m)),S?.getDrawingBufferSize&&o.roomLevels!==!1?(u.setFromMatrixPosition(T.matrixWorld).applyMatrix4(P.frame),u.grain=td.px/(.5*T.projectionMatrix.elements[5]*S.getDrawingBufferSize(l).y)):u.grain=0),H&&q.userData.early&&q.visible&&q.onBeforeRender(S,k,T);let j=H&&o.bodyRuns!==!1&&q.visible&&!q.isolaOccluded?s.pass(P,x-1,P.frame?d:f,P.indoors?B:y(P.frame||dh(q)?null:R,P.house&&N?.solid?o.houseSelf===!1?null:N.self||null:N),P.frame?u:null,B||N&&!N.solid?0:D):null;Y[x-1]=j,j&&!j.count&&(q.isolaOccluded=!0,p.push(q))}if(H&&Is.length&&S?.getDrawingBufferSize&&o.faint!==!1){u.setFromMatrixPosition(T.matrixWorld);let P=.5*Math.abs(T.projectionMatrix.elements[5])*(S.getRenderTarget()?.height||S.getDrawingBufferSize(l).y);for(let q of Is)q.visible&&!q.isolaOccluded&&Xl(q,u,P)&&(q.isolaOccluded=!0,p.push(q))}let C=y(R,N?.solid?N:null);if(C)for(let{mesh:P,drift:q}of a())(C===N||!dh(P))&&P.visible&&!P.isolaOccluded&&P.geometry.boundingBox&&C.hides(w.local(P,q))&&(P.isolaOccluded=!0,p.push(P));M(x,!0)},e.onAfterShadows=function(){g(),M(x),h&&h.apply(this,arguments)},e.onAfterRender=function(){z&&z.apply(this,arguments),x=Math.max(0,x-1),M(x)},()=>{g(),x=0,M(0)}}var Hy=e=>e!==0&&(e&1)===0,xh=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,gh=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function yh(e,t,o,n,a,s){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let r=n+Math.min(e.getY(t),e.getY(t+1))*s.y-a;if(!(r>.05&&r<.8))return 0;for(let i=t;i<t+2;i++)e.setY(i,e.getY(i)-(r+.02)/s.y);return r}function wh(e,t,o,n,a){let s=1/0,r=-1/0;for(let m=t;m<t+o;m++){let f=e.getY(m);f<s&&(s=f),f>r&&(r=f)}let i=n+s*a;return i>.03&&i<1&&(r-s)*a>.02?i+.02:0}function bh(e,t,o,n,a){if(!(n>.05&&n<1))return 0;let s=1/0,r=-1/0;for(let i=t;i<t+o;i++){let m=e.getY(i);m<s&&(s=m),m>r&&(r=m)}if(n+s*a>.06||(r-s)*a<.02)return 0;for(let i=t;i<t+o;i++)e.setY(i,e.getY(i)+n/a);return n}function Sh(e,t,o){let n=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<t.length;a++){let s=3*(t[a]+o[a]-2),r=s+3,i=s-6,m=s-3,f=0,p=0;for(let d=0;d<3;d++){let u=e[s+d]+e[r+d]-e[i+d]-e[m+d],l=e[r+d]-e[s+d];f+=u*u/4,p+=l*l}let c=Math.min(.8,.9*Math.sqrt(p)/Math.max(1,Math.sqrt(f)));for(let d=0;d<3;d++){let u=(e[s+d]+e[r+d])/2,l=u+c*(u-(e[i+d]+e[m+d])/2),x=.03*(e[r+d]-e[s+d]);e[s+d]=n(l-x),e[r+d]=n(l+x)}}}var Dy=.27,By=.23,Yl=.22;function Mh(e,t,o,n){let a=0,s=[0,0,0,0];for(let r=o;r<n;){if(!Hy(t[r*4+3])){r++;continue}let i=r*3;r+=8;let m=0,f=0,p=!1,c=0,d=0,u=0,l=0,x=0,v=0;for(let g=0;g<4;g++){let M=i+g*6,_=e[M+3]-e[M],h=e[M+4]-e[M+1],z=e[M+5]-e[M+2],S=(e[M]+e[M+3])/2,k=(e[M+1]+e[M+4])/2,T=(e[M+2]+e[M+5])/2;s[g]=Math.sqrt(_*_+h*h+z*z),s[g]>f&&(f=s[g]),g&&(m+=Math.sqrt((S-l)**2+(k-x)**2+(T-v)**2),_*c+h*d+z*u<0&&(p=!0)),c=_,d=h,u=z,l=S,x=k,v=T}if(!m||!p&&f<=Dy*m&&s[3]<=Yl*1.6*f)continue;a++;let E=Math.min(1,By*m/f),w=0,b=0,y=0;for(let g=0;g<4;g++){let M=i+g*6,_=(e[M+3]-e[M])*w+(e[M+4]-e[M+1])*b+(e[M+5]-e[M+2])*y<0?-1:1,h=_*.5*E*(g===3&&s[3]>Yl*f?Yl*f/s[3]:1);for(let z=0;z<3;z++){let S=(e[M+z]+e[M+z+3])/2,k=h*(e[M+z+3]-e[M+z]);e[M+z]=Math.round(S-k),e[M+z+3]=Math.round(S+k)}w=e[M+3]-e[M],b=e[M+4]-e[M+1],y=e[M+5]-e[M+2]}}return a}async function Eh(e,t,o,n){let a=new Uint32Array(e.count+1),s=new Uint16Array(e.count),r=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await n();let m=e.getX(i);a[i+1]=a[i]+m,s[i]=Math.round(t.getX(i)*65535),(!o||s[i]<32768||s[i]===65535)&&(r+=m)}return{fileStart:a,bph:s,capacity:r}}async function _h(e,t,o,n,a=!1){let s=e.position,r=e.color,i=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!r?.normalized||!i?.normalized||s.itemSize!==3||r.itemSize!==3||i.itemSize!==4||s.data?.stride!==4||r.data?.stride!==4||s.offset||r.offset||i.isInterleavedBufferAttribute||s.count!==r.count||s.count!==i.count||!(s.array instanceof Int16Array&&r.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let m=s.array,f=r.array,p=i.array,c=t.length-1,d=t[c],u=a||d===s.count,l=u?m:new Int16Array(3*d),x=u?f:new Uint8Array(4*d);function v(E,w){let b=3*t[E],y=4*t[E];for(let g=E;g<w;g++){let M=4*t[g+1];for(let _=4*o[g];y<M;_+=4)l[b++]=m[_],l[b++]=m[_+1],l[b++]=m[_+2],x[y++]=f[_],x[y++]=f[_+1],x[y++]=f[_+2],x[y++]=p[_]}}for(let E=0;E<c;E+=8192)E&&await n(),v(E,Math.min(E+8192,c));return{position:new ge(l.subarray(0,3*d),3,!0),paint(E,w,b){let y=new Lf(x.subarray(4*w,4*b),4);E.setAttribute("color",new ns(y,3,0,!0)),E.setAttribute("_height4",new ns(y,1,3,!0))}}}var Wy=2.823529411764706,Ny=2,Cy=130,Zl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function zh(e,t,o=0,n=65536){let{nb:a,cnt:s,pat:r,root:i,phase:m,pos:f,hf:p,col:c}=e,d=new Uint32Array(a+1),u=new Map,l=new Map;for(let g=0;g<a;g++)d[g+1]=d[g]+s[g];let x=g=>r[g]*16+s[g],v=(g,M)=>(g+512)*1024+M+512,E=g=>[i[g*3]*1,i[g*3+2]*.68];for(let g=0;g<a;g++)if(m[g]<t){let[M,_]=E(g),h=v(Math.floor(M/256),Math.floor(_/256)),z=u.get(h);z||u.set(h,z=[]),z.push(g),z=l.get(x(g)),z||l.set(x(g),z=[]),z.push(g)}let w=new Float32Array(a);for(let g=0;g<a;g++)if(m[g]<t){let M=255;for(let _=d[g];_<d[g+1];_++)M=Math.min(M,p[_*4]);w[g]=M*Wy}let b=(g,M,_)=>{let h=i[g*3+1]*.033,z=Math.floor(M/256),S=Math.floor(_/256),k=0,T=0;for(let H=z-1;H<=z+1;H++)for(let N=S-1;N<=S+1;N++)for(let A of u.get(v(H,N))||[]){if(w[A]>600)continue;let W=i[A*3]*1-M,R=i[A*3+2]*.68-_,B=1/(W*W+R*R+900);k+=B*(i[A*3+1]*.033-w[A]),T+=B}return T?h-k/T:0},y=0;for(let g=0;g<a;g++){if(m[g]<t||m[g]>=n)continue;let[M,_]=E(g),h=Zl(o+g),z=Zl(o+g+1540483477),S=h*6.283185307179586,k=380+380*z,T=M+k*Math.cos(S),H=_+k*Math.sin(S),N=x(g),A=-1,W=1/0,R=Math.floor(T/256),B=Math.floor(H/256),D=b(g,M,_);if(D>Cy)continue;for(let $=0;$<=3&&($-1)*256<W;$++)for(let ne=R-$;ne<=R+$;ne++)for(let X=B-$;X<=B+$;X++)if(Math.max(Math.abs(ne-R),Math.abs(X-B))===$)for(let oe of u.get(v(ne,X))||[]){if(x(oe)!==N)continue;let J=Math.hypot(i[oe*3]*1-T,i[oe*3+2]*.68-H)+Ny*Math.abs(w[oe]-D);J<W&&(W=J,A=oe)}if(A<0){let $=l.get(N);if(!$)continue;A=$[Math.floor(z*$.length)]}let L=(Zl(o+g+461845907)-.5)*.9,C=Math.cos(L),P=Math.sin(L),q=d[g]*4,Y=d[A]*4,j=s[g]*4;for(let $=0;$<j;$+=4){let ne=f[Y+$],X=f[Y+$+2];f[q+$]=Math.round(C*ne+P*X),f[q+$+1]=f[Y+$+1],f[q+$+2]=Math.round(C*X-P*ne),p[q+$]=p[Y+$],c[q+$]=c[Y+$],c[q+$+1]=c[Y+$+1],c[q+$+2]=c[Y+$+2]}y++}return y}var t1="ISOLA_meadow_codec",Py=843271497,Jl=11,R0=1<<Jl,kh=1<<23,L0=64,e1=L0+88,Oy=0,Fy=1,qy=11,Iy=12,Gy=13,Uy=14,Vy=24,Lh=32,Hh=Lh+128,Dh=Hh+64,Bh=Dh+48,Th=Bh+8;var Ah=e=>e>>>1^-(e&1),$y=255/720,Wh=8192,N0=32768,jy=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function H0(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function B0(e,t,o,n){return Math.round((o-(e[t]+e[t+1])*.5)*n)}function D0(e,t,o,n,a){let s=B0(e,t,o,a),r=o-.5-s*n,i=o+.5-s*n,m=r>e[t]?r:e[t],f=i<e[t+1]?i:e[t+1];return m<f?(e[t]=m,e[t+1]=f,!0):(e[t]=r,e[t+1]=i,!1)}var Ky=(e,t)=>e>>t&1&&e>>t+1===0;function Ql(e,t,o,n,a,s,r){let i=new Float64Array(2),m=!1;for(let f=0;f<o;f++){if(Ky(r,f))continue;if(!m){H0(i,0,e[(t+f)*4+n]),m=!0;continue}let p=e[(t+f)*4+n],c=B0(i,0,p,s),d=Math.round(c*a+i[0]),u=Math.round(c*a+i[1]);if(p!==d&&(p!==u||u===d)||!D0(i,0,p,a,s))return 0}return 1}function Xy(e,t,o){let n=255;for(let s=0;s<o;s++)e[(t+s)*4]<n&&(n=e[(t+s)*4]);let a=0;for(let s=0;s<o;s++)e[(t+s)*4]===n&&(a|=1<<s);return a}function Yy(e,t,o,n){let{nb:a,cnt:s,pat:r,root:i}=o,m=0,f=0,p=0;for(let d=0;d<a;d++){if(n.upTo&&o.phase[d]>=n.upTo)continue;let u=s[d]=e.res(Oy,8,s[d]);r[d]=e.res(Fy+(u<9?u:9),0,r[d]),m=i[d*3]=e.res(qy,m,i[d*3]),f=i[d*3+1]=e.res(Iy,f,i[d*3+1]),p=i[d*3+2]=e.res(Gy,p,i[d*3+2])}let c=new Uint32Array(a+1);for(let d=0;d<a;d++)c[d+1]=c[d]+s[d];Rh(e,o,n,c,!0),t&&Rh(t,o,n,c,!1)}function Rh(e,t,o,n,a){let{nb:s,cnt:r,pat:i,phase:m,pos:f,hf:p,col:c}=t,d=e.enc,u=o.w,l=o.cw,x=o.cs,v=[o.step[0],o.step[2],o.step[1]],E=v.map(S=>1/S),w=new Float64Array(24),b=new Float64Array(32),y=new Float64Array(6),g=new Float64Array(3),M=[];for(let S of Object.keys(u)){let k=new Float64Array(256);u[S].forEach((T,H)=>{T&&T.forEach((N,A)=>N.forEach((W,R)=>{k[(H*4+A)*8+R]=W}))}),M[S]=k}let _=128,h=128,z=128;for(let S=0;S<s;S++){if(m[S]<Wh!==a)continue;let k=n[S],T=r[S],H=i[S],N=H===0&&T===8?0:1,A=M[H],W=l[H],R=e.res(Uy+(T<9?T:9),3,d?Xy(p,k,T):0),B=e.res(Vy+N,5,d?Ql(f,k,T,0,v[0],E[0],R)|Ql(f,k,T,1,v[1],E[1],R)<<1|Ql(f,k,T,2,v[2],E[2],R)<<2:0),D=0,L=0,C=0,P=!1;for(let j=0;j<T;j++){let $=(k+j)*4,ne=R>>j&1,X=ne&&R>>j+1===0,oe=Lh+(N*8+(j<7?j:7))*8;if(X)f[$]=e.res(oe+6,-D,f[$]),f[$+2]=e.res(oe+6,-C,f[$+2]),f[$+1]=e.res(oe+6,-L,f[$+1]);else{if(j===0)g[0]=0,g[1]=0,g[2]=0;else if(A){let re=w[0],ee=w[1],I=w[2],Z=j*32;for(let F=1;F<j;F++){let O=b[F*4],U=b[F*4+1],ie=b[F*4+2],de=A[Z+F-1],me=A[Z+8+F-1];re+=de*O-me*ie,I+=de*ie+me*O,ee+=A[Z+16+F-1]*U+A[Z+24+F-1]*b[F*4+3]}g[0]=re,g[1]=ee,g[2]=I}else g[0]=w[(j-1)*3],g[1]=w[(j-1)*3+1],g[2]=w[(j-1)*3+2];for(let re=0;re<3;re++){let ee=$+re;if(P&&B>>re&1){let I=v[re],Z=e.res(oe+3+re,B0(y,re*2,g[re],E[re]),d?B0(y,re*2,f[ee],E[re]):0),F=Z*I+y[re*2],O=Z*I+y[re*2+1],U=Math.round(F),ie=Math.round(O);if(U===ie)f[ee]=U;else{let de=(U+.5-F)/(O-F),me=de<0?0:de>=1?7:Math.floor(de*8);f[ee]=U+e.res(Bh+me,0,f[ee]-U)}}else f[ee]=e.res(oe+re,Math.round(g[re]),f[ee])}}let J=f[$],ae=f[$+1],ce=f[$+2];if(w[j*3]=J,w[j*3+1]=ae,w[j*3+2]=ce,j){let re=J-w[0],ee=ce-w[2];b[j*4]=re,b[j*4+1]=ae-w[1],b[j*4+2]=ee,b[j*4+3]=Math.sqrt(re*re+ee*ee)}ne&&(D+=J,L+=ae,C+=ce),!X&&(P?(B&1&&D0(y,0,J,v[0],E[0]),B&2&&D0(y,2,ae,v[1],E[1]),B&4&&D0(y,4,ce,v[2],E[2])):(H0(y,0,J),H0(y,2,ae),H0(y,4,ce),P=!0))}let q=-1;for(let j=0;j<T;j++){let $=(k+j)*4,ne=R>>j&1,X=Hh+(N*8+(j<7?j:7))*4,oe;if(ne&&q>=0)oe=e.res(X,q,p[$]);else{let J=-1,ae=-1;for(let re=j-1;re>=0;re--){let ee=p[(k+re)*4];if(ee>0&&ee<255){J=re;break}ae<0&&(ae=re)}let ce=J>=0?1:2;if(J<0&&(J=ae),J>=0){let re=Math.round(p[(k+J)*4]+$y*(w[j*3+1]-w[J*3+1]));re=re<0?0:re>255?255:re,oe=e.res(X+ce,re,p[$])}else oe=e.res(X+3,0,p[$])}p[$]=oe,ne&&q<0&&(q=oe)}let Y=k*4;for(let j=0;j<T;j++){let $=(k+j)*4,ne=N*8+(j<7?j:7),X=Dh+ne*3,oe=W&&W[j],J,ae,ce;if(j===0)J=h,ae=_,ce=z;else if(oe){let O=c[Y],U=c[Y+1],ie=c[Y+2],de=oe[0],me=oe[1],Q=oe[2];ae=O+de[j-1],J=U+me[j-1],ce=ie+Q[j-1];for(let se=1;se<j;se++){let ue=Y+se*4;ae+=de[se-1]*(c[ue]-O),J+=me[se-1]*(c[ue+1]-U),ce+=Q[se-1]*(c[ue+2]-ie)}}else ae=c[$-4],J=c[$-3],ce=c[$-2];let re=e.res(X+1,Math.round(J),c[$+1]),ee=re-J,I=x[ne],Z=e.res(X,Math.round(ae+I[0]*ee),c[$]),F=e.res(X+2,Math.round(ce+I[1]*ee),c[$+2]);c[$]=Z,c[$+1]=re,c[$+2]=F,j===0&&(_=Z,h=re,z=F)}}}function Nh(e){let t=0,o=()=>{let r=0,i=0,m;do m=e[t++],r+=(m&127)*2**i,i+=7;while(m&128);return r},n=new Uint32Array(Th*e1),a=new Uint8Array(Th*R0),s=o();for(let r=0;r<s;r++){let i=o(),m=o(),f=0,p=0;for(let c=0;c<m;c++){f+=o();let d=o();n[i*e1+f]=d|p<<16,a.fill(f,i*R0+p,i*R0+p+d),p+=d}}return{fc:n,lut:a}}var W0=class{constructor(t,o,n){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=n,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let n=this.x,a=n&R0-1,s=this.lut[t<<Jl|a],r=this.fc[t*e1+s];if(n=(r&65535)*(n>>>Jl)+a-(r>>>16),n<kh){let f=this.buf;do n=(n<<8|f[this.p++])>>>0;while(n<kh)}if(this.x=n,s<L0)return o+Ah(s);let i=s-L0,m=i>>2;return o+Ah(((4|i&3)<<m|this.raw(m))+L0-4)}};function Ch(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==Py)throw new Error("meadow codec: not a packed meadow (or an older one)");let n=o.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));return a.body=8+n,a}function Zy(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Ph(e,t,o,n,a,s=!1){let r=Zy(o.nb,o.nv);for(let i=0;i<o.nb;i++)r.phase[i]=jy(o.b0+i);return Yy(new W0(e,n.rans,n.bits),a?new W0(e,a.rans,a.bits):null,r,t),s&&!a&&zh(r,Wh,o.b0,s===!0?65536:s),Qy(r)}var Oh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Qy(e){let{nb:t}=e,o=new Int16Array(t*4),n=new Uint16Array(t*2),a=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let r=0;r<t;r++)o[r*4]=e.root[r*3],o[r*4+1]=e.root[r*3+1],o[r*4+2]=e.root[r*3+2],n[r*2]=e.phase[r],a[r*4]=e.cnt[r],s[r*4]=e.pat[r];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:n.buffer,count:a.buffer,pattern:s.buffer}}function o1(e,t,o,n){let a=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+n.a,r={rans:a.subarray(s,s+n.aRans),bits:a.subarray(s+n.aRans,s+n.aRans+n.aBits)},i=null;if(o){let m=o instanceof Uint8Array?o:new Uint8Array(o);i={rans:m.subarray(n.b,n.b+n.bRans),bits:m.subarray(n.b+n.bRans,n.b+n.bRans+n.bBits)}}return{a:r,b:i}}function n1(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function Fh({o:e,mat:t,name:o,table:n,meshes:a,homeInverse:s,groundY:r,ground:i,footprint:m,half:f,maxWidth:p,knobs:c,rootQuant:d,windify:u,breathe:l,expanded:x}){let v=e.geometry,E=n.geometry||n.children[0]?.geometry,w=v.userData||{};kt({type:"stage",stage:"expanding"});let b=w.patterns||[],y={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},g=!!v.attributes.color,M=y.root.count,_=v.attributes.position.count,h=performance.now();n.updateWorldMatrix(!0,!1);let z=(n.geometry?n:n.children[0]).matrixWorld,S=new K,k=Uint16Array.from({length:M},(Q,se)=>y.pat.getX(se)),T=b.map(Q=>Q.join()===Ci),H=b.map(Q=>Q.length/3),N=b.map(Q=>Q.join()===Ci?ju:Q),A=qu(v,e.scale,s,i,m),W=f,{fileStart:R,bph:B,capacity:D}=await Eh(y.cnt,y.ph,W,l),L=new Int16Array(D*4),C=g?null:new Uint8Array(D*3),P=new Uint16Array(D),q=0,Y=b.map(Q=>gh(Math.max(...Q)+1,Q,Ci)),j=[],$=[],ne=new Uint32Array(M+1),X=new Float32Array(M*3);for(let Q=0;Q<M;Q++){(Q&16383)===0&&Q&&await l({type:"stage",stage:"expanding",frac:.6*Q/M});let se=Math.round(y.root.getX(Q)*32767),ue=Math.round(y.root.getY(Q)*32767),xe=Math.round(y.root.getZ(Q)*32767);S.set(se,ue,xe).divideScalar(32767).applyMatrix4(z),X[Q*3]=S.x,X[Q*3+1]=S.y,X[Q*3+2]=S.z;let Se=R[Q+1]-R[Q],Me=B[Q];if(ne[Q]=q,B[Q]=Me===65535?0:Me,W&&B[Q]>=N0)continue;let Re=A(S.x,S.y,S.z,R[Q],Se,B[Q]/65535),He=Re?Se:W?0:Se&1;if(!He)continue;let ke=Re?Ou(S.x,S.y,S.z,s,r,v.attributes.position,R[Q],e.scale):0;Re&&!Y[k[Q]]&&(ke-=wh(v.attributes.position,R[Q],Se,S.y+ke-r(S.x,S.z),e.scale.y)),Re&&Y[k[Q]]&&(j.push(q),$.push(Se),yh(v.attributes.position,R[Q],Se,S.y,r(S.x,S.z),e.scale)),Re&&(ke-=bh(v.attributes.position,R[Q],Se,S.y+ke-r(S.x,S.z),e.scale.y));let We=ue+Math.round(ke*(32767/z.elements[5])),pt=xh(Re,Se===8&&T[k[Q]]);for(let rt=0;rt<He;rt++){let St=(q+rt)*4;L[St]=se,L[St+1]=We,L[St+2]=xe,L[St+3]=pt,P[q+rt]=Me}if(C){let rt=Math.round(y.col.getX(Q)*255),St=Math.round(y.col.getY(Q)*255),lo=Math.round(y.col.getZ(Q)*255);for(let Jt=0;Jt<He;Jt++)C[(q+Jt)*3]=rt,C[(q+Jt)*3+1]=St,C[(q+Jt)*3+2]=lo}q+=He}ne[M]=q,R[M]!==_&&console.warn("meadow repack: vertex count mismatch",R[M],_);let oe=Q=>ne[Q+1]>ne[Q]&&L[ne[Q]*4+3]!==0;{let Q=new K,se=new Mt,ue=new K;z.decompose(Q,se,ue),Math.abs(se.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),d.c.value.copy(Q),d.h.value.copy(ue)}v.attributes._height&&!v.attributes._height4&&(v.setAttribute("_height4",v.attributes._height),v.deleteAttribute("_height"));let J={},ae=Q=>{let se=Q.isInterleavedBufferAttribute?Q.data.array:Q.array,ue=Q.itemSize,xe=Q.isInterleavedBufferAttribute?Q.data.stride:ue,Se=Q.isInterleavedBufferAttribute?Q.offset:0,Me=new se.constructor(q*ue);for(let Re=0;Re<M;Re++){let He=ne[Re+1]-ne[Re];if(!He)continue;let ke=ne[Re]*ue,We=R[Re]*xe+Se;for(let pt=0;pt<He;pt++,ke+=ue,We+=xe)for(let rt=0;rt<ue;rt++)Me[ke+rt]=se[We+rt]}return new ge(Me,ue,Q.normalized)},ce=await _h(v.attributes,ne,R,l,!W);if(ce){J.position=ce.position,Sh(ce.position.array,j,$);for(let Q=0;Q<M;Q+=32768)Mh(ce.position.array,L,ne[Q],ne[Math.min(M,Q+32768)]),await l()}else for(let[Q,se]of Object.entries(v.attributes))J[Q]=q<_?ae(se):se;W&&await l(),J._root3q=new ge(L.subarray(0,q*4),4,!0),J._phase=new ge(P.subarray(0,q),1,!0),C&&(J.color=new ge(C.subarray(0,q*3),3,!0));let re=(Q,se,ue)=>Q.isInterleavedBufferAttribute?new ns(Q.data,Q.itemSize,Q.offset+se*Q.data.stride,Q.normalized):new ge(Q.array.subarray(se*Q.itemSize,ue*Q.itemSize),Q.itemSize,Q.normalized),ee=E.userData||{},I=mh(J,ne,e.scale,z,p,c),Z=ee.bladeChunks&&ee.bladeChunks.length?ee.bladeChunks:[{bladeStart:0,bladeCount:M}],F=(Q,se)=>S.set(Q[se],Q[se+1],Q[se+2]).divideScalar(32767).applyMatrix4(z).toArray().map(Math.fround),O=(Q,se,ue)=>{if(!Q.runs)return U(se,ue);let xe=Math.ceil(Q.bladeCount/4),Se=Q.runs.slice(Math.floor((se-Q.bladeStart)/xe),Math.ceil((ue-Q.bladeStart)/xe)),Me=Se.map(He=>F(He,0)),Re=Se.map(He=>F(He,3));return{min:[0,1,2].map(He=>Math.min(...Me.map(ke=>ke[He]))),max:[0,1,2].map(He=>Math.max(...Re.map(ke=>ke[He])))}};function U(Q,se){let ue=1/0,xe=1/0,Se=1/0,Me=-1/0,Re=-1/0,He=-1/0;for(let ke=Q*3;ke<se*3;ke+=3){let We=X[ke],pt=X[ke+1],rt=X[ke+2];ue=Math.min(ue,We),xe=Math.min(xe,pt),Se=Math.min(Se,rt),Me=Math.max(Me,We),Re=Math.max(Re,pt),He=Math.max(He,rt)}return{min:[ue,xe,Se],max:[Me,Re,He]}}let ie=[];for(let Q=0;Q<Z.length;Q++){let se=Z[Q],ue=se.bladeStart+se.bladeCount,{min:xe,max:Se}=O(se,se.bladeStart,ue),Me=se.max?[0,1,2].map(We=>Math.max(se.max[We]-Se[We],xe[We]-se.min[We],0)):[1,1,1],Re=Math.ceil(se.bladeCount/4),He=W?ne:R,ke=se.bladeStart;for(;ke<ue;){let We=ke,pt=0;for(;We<ue&&We-ke<Re;){let Ke=He[We+1]-He[We];if(pt+Ke>65535)break;pt+=Ke,We++}We===ke&&(We=ke+1);let rt=1048576,St=I(ke,We),{tileOf:lo}=St,Jt=new Float64Array(We-ke),po=0,Pt=0,yr=0;for(let Ke=ke;Ke<We;Ke++)oe(Ke)&&(Jt[po++]=(lo[Ke-ke]*65536+B[Ke])*rt+(Ke-ke),Pt+=H[k[Ke]]||0,yr+=N[k[Ke]]?.length||0);Jt.subarray(0,po).sort();let vn=new Uint16Array(Pt*3+yr),Xo=new Float32Array(po),xn=new Uint32Array(po),Kn=new Uint32Array(po),Yo=Pt*3,Xn=ne[ke],si=ne[We],ea=0,ii=0,Yn=Yo;St.first=new Uint32Array(St.groups[0].length+1).fill(po),delete St.tileOf;for(let Ke=0;Ke<po;Ke++){let Zn=ke+Jt[Ke]%rt,li=B[Zn];for(;ii<=lo[Zn-ke];)St.first[ii++]=Ke;let fi=b[k[Zn]],ui=ne[Zn]-Xn;for(let G=0;G<fi.length;G++)vn[ea++]=ui+fi[G];Xo[Ke]=Math.fround(li/65535),xn[Ke]=ea;let di=N[k[Zn]];for(let G=0;G<di.length;G++)vn[Yn++]=ui+di[G];Kn[Ke]=Yn}let{min:ci,max:es}=O(se,ke,We);for(let Ke=0;Ke<3;Ke++)ci[Ke]-=Me[Ke],es[Ke]+=Me[Ke];ie.push({vA:Xn,vB:si,index:vn,min:ci,max:es,lodR1:Xo,lodEnd:xn,slimEnd:Kn,whole:Yo,cells:St}),ke=We}await l({type:"stage",stage:"expanding",frac:.6+.4*(Q+1)/Z.length})}n.removeFromParent(),E.dispose(),x(),console.info(`meadow repack: ${M} blades, ${q+" of "+_+(W?" verts (phone: half the blades)":" verts")}, ${b.length} patterns, ${ie.length} sub-chunks (uint16) expanded in ${(performance.now()-h).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let de=new K;e.matrixWorld.decompose(new K,new Mt,de),t.vertexColors=!0,t.needsUpdate=!0,u(t,"blade",!0,de.toArray(),!0,!0,!0);let me=[];ie.forEach((Q,se)=>{let ue=new Oe;for(let[Me,Re]of Object.entries(J))ue.setAttribute(Me,re(Re,Q.vA,Q.vB));ce&&ce.paint(ue,Q.vA,Q.vB),ue.setIndex(new ge(Q.index,1)),Q.index=null;let xe=new Ze;xe.min.set(...Q.min).divide(e.scale),xe.max.set(...Q.max).divide(e.scale),ue.boundingBox=xe,ue.boundingSphere=xe.getBoundingSphere(new yn),ue.userData=v.userData;let Se;se===0?(Se=e,e.geometry=ue):(Se=new _e(ue,e.material),Se.name=e.name+"_c"+se,Se.userData=e.userData,Se.castShadow=e.castShadow,Se.receiveShadow=e.receiveShadow,e.parent.add(Se),Se.position.copy(e.position),Se.quaternion.copy(e.quaternion),Se.scale.copy(e.scale),a.push(Se)),me.push(Se),zn.push({mesh:Se,c:Q})}),v.dispose(),console.info(`blades: ${me.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:o,cast:!1,receive:!0,response:"meadow"}}var Gs=-3.52,qh=.812,C0=.28,Jy=.015,{abs:e4,floor:Ih,max:t4,min:Gh,round:Uh}=Math;function o4(e){let t=gt.x[0]+.12,o=gt.x[1]-.12,n=Gh(Gs-gt.z[0],gt.z[1]-Gs)-.12,a=Uh((o-t)/C0),s=Uh((n-.06)/C0),r=new K,i=[],m=[],f=[0,1].map(()=>new Float32Array((a+1)*(s+1)).fill(1/0));for(let[p,c]of e)for(let d=0;d<p.count;d++){r.fromBufferAttribute(p,d).applyMatrix4(c);let u=e4(r.z-Gs),l=Ih((r.x-t)/C0),x=Ih((u-.06)/C0),v=r.y+qh*u,E=f[r.z>Gs?1:0];for(let w of[l,l+1])for(let b of[x,x+1])w>=0&&w<=a&&b>=0&&b<=s&&(E[b*(a+1)+w]=Gh(E[b*(a+1)+w],v))}return f.forEach((p,c)=>{let d=i.length/3,u=0;for(let l of p)l<1/0&&(u=t4(u,l));if(u)for(let l=0;l<=s;l++)for(let x=0;x<=a;x++){let v=p[l*(a+1)+x],E=.06+(n-.06)*l/s;if(i.push(t+(o-t)*x/a,(v<1/0?v:u-.25)-qh*E-Jy,Gs+(c?E:-E)),x&&l){let w=d+l*(a+1)+x;m.push(w,w-1,w-a-1,w-1,w-a-2,w-a-1)}}}),{pos:i,index:m}}function Vh(e,t,o){let n=new Ee().copy(o.matrixWorld).invert(),a=[];e.traverse(f=>{let p=f.material?.name,c=f.isMesh&&f.geometry.attributes.position;c&&(p===t.materials.roofPaint1||p===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(f.updateWorldMatrix(!0,!1),a.push([c,n.clone().multiply(f.matrixWorld)]))});let{pos:s,index:r}=o4(a);if(!r.length)return null;let i=new Oe;i.setAttribute("position",new Ve(s,3)),i.setAttribute("normal",new Ve(s.map((f,p)=>p%3===1?1:0),3)),i.setIndex(r);let m=new _e(i,new lt({color:3809557,side:je}));return m.name="The boards under the tiles",m.userData.houseWarp=m.userData.keepPainted=!0,o.add(m),m}var n4=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:n,y:a,z:s},constant:r})=>n*(n>0?t.x:o.x)+a*(a>0?t.y:o.y)+s*(s>0?t.z:o.z)+r>=1e-6),r1=128,Xh=2400,$h=2;function r4(e,t=Xh){let o=e.geometry,n=o?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&n&&!n.isGLBufferAttribute&&(n.isInterleavedBufferAttribute?n.data.array:n.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:n.count)>=t*3)}var a4=new Ee;function jh(e,t,o,n=e.geometry.attributes.position,a=null){let s=(a?a4.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,r=t?t.length:n.count,i=n.isInterleavedBufferAttribute?n.data.array:n.array,m=n.isInterleavedBufferAttribute?n.data.stride:n.itemSize,f=n.offset||0,p=n.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,c=[];for(let d=0;d<r;d+=r1*3){let u=new Ze,{min:l,max:x}=u;for(let v=d,E=Math.min(r,d+r1*3);v<E;v++){let w=(t?t[v]:v)*m+f,b=i[w]*p,y=i[w+1]*p,g=i[w+2]*p,M=s[0]*b+s[4]*y+s[8]*g+s[12],_=s[1]*b+s[5]*y+s[9]*g+s[13],h=s[2]*b+s[6]*y+s[10]*g+s[14];M<l.x&&(l.x=M),M>x.x&&(x.x=M),_<l.y&&(l.y=_),_>x.y&&(x.y=_),h<l.z&&(l.z=h),h>x.z&&(x.z=h)}c.push(u.expandByScalar(o))}return c}function Yh(){let e=[],t=new WeakSet,o=[],n={};function a(c,d=.02,u=!1){if(t.has(c)||!r4(c,u||c.userData.houseWarp?1:Xh))return null;t.add(c),c.updateWorldMatrix(!0,!1);let l=c.geometry,x=new Map,v=c.matrixWorld.clone(),E=u?.isMatrix4?o.find(b=>b.equals(u))||o[o.push(u.clone())-1]:null;for(let b of new Set([l.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(y=>y.index)])){if(b===void 0||b&&!b.array)continue;let y=jh(c,b?b.array:null,d,void 0,E),g=new Ze;for(let M of y)g.union(M),E&&(M.room=!0,M.slack=Math.max(0,d-.02));x.set(b||n,{boxes:y,all:g,bytes:b?b.array.BYTES_PER_ELEMENT:1,count:b?b.count:l.attributes.position.count})}let w={mesh:c,g:l,at:v,levels:x,runs:[],stray:d,indoors:!!u,frame:E,house:!!c.userData.houseWarp,own:c.onBeforeRender!==sa.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...x.values()].map(b=>b.boxes.length))};return e.push(w),w}function s(c,d=null){let u=e.find(E=>E.mesh===c),l=c.userData.lod,x=c.geometry.attributes.position;if(!u||!l||!u.at.equals(c.matrixWorld))return;let v=d?{array:d,itemSize:3,count:d.length/3}:x;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let E of[l.near,l.far,...(l.fine||[]).map(w=>w.index)])if(E?.array&&!u.levels.has(E)){let w=jh(c,E.array,u.stray,v,u.frame),b=new Ze;for(let y of w)b.union(y),u.frame&&(y.room=!0,y.slack=Math.max(0,u.stray-.02));u.levels.set(E,{boxes:w,all:b,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),w.length>u.most&&(u.most=w.length,u.runs.length=0)}}}function r(c,d,{whole:u,ranges:l,boxes:x,levels:v},E){let w=e.find(g=>g.mesh===c);if(!w||!w.frame||w.own||!w.levels.has(c.geometry.index))return!1;let b=[],y=new Ze;for(let g=0;g<x.length;g+=6){let M=new Ze;M.min.fromArray(x,g),M.max.fromArray(x,g+3),M.expandByScalar(w.stray),M.room=!0,M.slack=Math.max(0,w.stray-.02),b.push(M),y.union(M)}return w.levels.set(d,{boxes:b,all:y,bytes:d.array.BYTES_PER_ELEMENT,count:u,ranges:l,levels:v,errors:E}),b.length>w.most&&(w.most=b.length,w.runs.length=0),c.geometry.setIndex(d),c.geometry.setDrawRange(0,u),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function m(c,d,u,l,x=null,v=0){let{mesh:E,g:w,at:b}=c,y=E.geometry===w?c.levels.get(w.index||n):null;if(!y||!E.frustumCulled||!b.equals(E.matrixWorld))return null;let{count:g}=y,M=c.runs[d]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},_=Math.max(0,w.drawRange.start),h=Math.min(g,_+w.drawRange.count),z=x?x.grain:0;return v&&M.sight===v&&M.level===y&&M.block===l&&M.grain===z&&M.from===_&&M.upto===h?M.said:(M.sight=v,M.level=y,M.block=l,M.grain=z,M.from=_,M.upto=h,M.said=f(c,y,M,u,l,x,_,h))}function f(c,d,u,l,x,v,E,w){let{boxes:b,bytes:y}=d;if(u.count=u.drawn=0,!l.intersectsBox(d.all))return u;let g=n4(l,d.all);if(x?.apart?.(d.all)&&(x=null),c.own)return b.some(S=>(g||l.intersectsBox(S))&&!(x&&x.hides(S)))?null:i;if(d.ranges){let{ranges:S,levels:k,errors:T}=d,H=0,N=-1;for(let A=0;A<b.length;A++){let W=b[A];if(!(g||l.intersectsBox(W))||x&&x.hides(W))continue;let R=0;if(v){let L=Math.max(W.min.x-v.x,0,v.x-W.max.x),C=Math.max(W.min.y-v.y,0,v.y-W.max.y),P=Math.max(W.min.z-v.z,0,v.z-W.max.z),q=Math.sqrt(L*L+C*C+P*P)*v.grain;for(;R<T.length&&T[R]<=q;)R++}let B=S[(A*k+R)*2],D=S[(A*k+R)*2+1];D&&(B===N?u.counts[H-1]+=D:(u.starts[H]=B*y,u.counts[H++]=D),N=B+D,u.drawn+=D)}return u.count=H,u}let M=r1*3,_=0,h=-$h-2,z=0;for(let S=Math.floor(E/M),k=Math.min(b.length,Math.ceil(w/M));S<k;S++){if(!(g||l.intersectsBox(b[S]))||x&&x.hides(b[S]))continue;let T=Math.max(E,S*M),H=Math.min(w,(S+1)*M);_&&S-h<=$h+1?u.counts[_-1]+=H-z:(u.starts[_]=T*y,u.counts[_++]=H-T),h=S,z=H}u.count=_;for(let S=0;S<_;S++)u.drawn+=u.counts[S];return u}return{add:a,boxesNow:c=>e.find(u=>u.mesh===c&&!u.frame)?.levels.get(c.geometry.index||n)?.boxes||null,has:c=>e.some(d=>d.mesh===c),levelsOf:s,graded:r,pass:m,bodies:e}}var Kh={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function qr(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Kh[e.name])return Kh[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:mr,abs:Zh,asin:Qh,atan2:Jh,cos:s4,floor:ev,hypot:tv,max:Ir,min:Va,sin:i4,tan:ov}=Math,a1=.5*mr/180,s1=.4,c4=.3,nv=3200,rv=-.4,av=.3;function sv(e){let{N:t,x0:o,z0:n,cw:a,ch:s,h:r}=e,i=new Float32Array(t*t).fill(-9);for(let p=0;p<t-1;p++)for(let c=0;c<t-1;c++){let d=p*t+c;i[d]=Va(r[d],r[d+1],r[d+t],r[d+t+1])}let m=o+t*a,f=n+t*s;return function(c,d){let u=c.matrixWorld.elements,l=c.projectionMatrixInverse.elements,x=u[12],v=u[13],E=u[14],w=Jh(-u[10],-u[8]),b=0,y=0,g=-mr/2,M=mr/2;if(!(v>1))return!0;for(let T=0;T<16;T++){let H=T%4/2-1,N=[H,1,-H,-1][T>>2],A=[-1,H,1,-H][T>>2],W=l[0]*N+l[8]*1+l[12],R=l[5]*A+l[9]*1+l[13],B=u[0]*W+u[4]*R-u[8],D=u[1]*W+u[5]*R-u[9],L=u[2]*W+u[6]*R-u[10],C=Qh(D/tv(B,D,L));if(Zh(C)>1.35)return!0;let P=Jh(L,B)-w;P>mr&&(P-=2*mr),P<-mr&&(P+=2*mr),b=Va(b,P),y=Ir(y,P),g=Ir(g,C),M=Va(M,C)}if(Zh(Qh(-u[9]))>1.2||y-b>mr)return!0;if(M=Ir(M-.06,-1.5),g+=.06,b-=a1,y+=a1,M>=0)return!1;let _=Ir(0,(v-av)/ov(-M)-s1),h=g<-.002?Va(nv,(v-rv)/ov(-g)):nv,z=-1,S=0,k=0;for(let T=w+b;;T+=a1){let H=s4(T),N=i4(T),A=_;for(;A<h;A+=s1){let R=x+H*A,B=E+N*A;if(R<o||B<n||R>=m||B>=f||!(i[Ir(0,ev((B-n)/s-.5))*t+Ir(0,ev((R-o)/a-.5))]>c4))break}let W=A<h?Ir(.1,A-s1):h;if(z>=0&&(W<h||z<h)){if(!d)return!0;let R=Va(W,z);for(let B of[rv,av])for(let D of[R,h])for(let[L,C]of[[H,N],[S,k]]){if(!d.through(x+L*D,B,E+C*D))return!0;let P=Va(1,2*c.near/tv(D,B-v));if(d.through(x+L*D*P,v+(B-v)*P,E+C*D*P))return!0}}if(z=W,S=H,k=N,T>w+y)return!1}}}var{abs:P0,atan2:O0,ceil:iv,cos:i1,floor:Us,max:Vs,min:l4,PI:c1,sin:l1,sqrt:cv}=Math,F0=(e,t)=>cv(e*e+t*t),So=300,$a=.5,f4=84,pr=iv(f4/$a),u4=.06,d4=.1,f1=.06,m4=.2,p4=0;function lv(e,t=.02){let{N:o,x0:n,z0:a,cw:s,ch:r,h:i}=e,m=new Float32Array(So*pr),f=new Float32Array(So),p=NaN,c=0,d=0,u=0,l=2*c1/So,x=0,v=!0,E=0,w=new Float64Array(o*o).fill(-9);for(let k=0;k<o-1;k++)for(let T=0;T<o-1;T++){let H=k*o+T;w[H]=l4(i[H],i[H+1],i[H+o],i[H+o+1])}let b=new Float64Array(pr),y=new Float64Array(pr),g=new Int32Array(So);function M(k){g[k]=E;let T=o-1,H=t+u4,N=i1(u+k*l),A=l1(u+k*l),W=-1/0,R=v,B=0;for(let D=0,L=k*pr;D<pr;D++,L++){let C=b[D],P=Us((p+N*C-n)/s-.5),q=Us((d+A*C-a)/r-.5),Y=P<0||q<0||P>=T||q>=T?-9:w[q*o+P];if(Y<H)W=-1/0,R=!1;else{let j=(Y-d4-c)/y[D];j>W&&(W=j),R&&(B=y[D])}m[L]=W}f[k]=B}function _(k){if(!(k.y<t-.2))return!1;if(P0(k.x-p)+P0(k.y-c)+P0(k.z-d)<f1)return!0;p=k.x,c=k.y,d=k.z,E=++p4;let T=n+o*s,H=a+o*r;if(x=Us(F0(Vs(n-p,0,p-T),Vs(a-d,0,d-H))/$a)*$a,v=x<4,u=-c1,l=2*c1/So,!v){let N=O0((a+H)/2-d,(n+T)/2-p),A=i1(N),W=l1(N),R=0;for(let B of[n-p,T-p])for(let D of[a-d,H-d])R=Vs(R,P0(O0(A*D-W*B,A*B+W*D)));u=N-R,l=2*R/(So-1)}for(let N=0;N<pr;N++)b[N]=x+(N+.5)*$a,y[N]=x+(N+1)*$a;return!0}function h(k){return k.bank>>1!==E&&(k.bank=E*2+(S(k)?1:0)),(k.bank&1)===1}let z={hides(k){return k.rim>>1!==E&&(k.rim=E*2+(S(k,m4)?1:0)),(k.rim&1)===1}};function S({min:k,max:T},H=0){let N=Vs(k.x-p,0,p-T.x),A=Vs(k.z-d,0,d-T.z),W=F0(N,A)-f1,R=Us((W-x)/$a)-2;if(R<0||R>=pr)return!1;let B=(k.x+T.x)/2-p,D=(k.z+T.z)/2-d,L=O0(D,B),C=F0(T.x-k.x,T.z-k.z)/2,P=F0(B,D);if(P<2*C)return!1;let q=C/cv(P*P-C*C),Y=P+C,j=(T.y+H-c+f1)/W,$=v?L-u:O0(l1(L-u-l*So/2),i1(L-u-l*So/2))+l*So/2,ne=Us(($-q)/l)-1,X=iv(($+q)/l)+1;if(!v&&(ne<0||X>=So))return!1;for(let oe=ne;oe<=X;oe++){let J=(oe%So+So)%So;if(g[J]!==E&&M(J),!(m[J*pr+R]>j)||f[J]&&Y>f[J]-1)return!1}return!0}return{from:_,hides:h,things:z}}function h4(e,t){let o=e.index.array,n=o.length/3,a=new Float32Array(n);for(let p=0;p<n;p++)a[p]=t(o[p*3]);let s=4096,r=new Uint32Array(s+1),i=p=>Math.min(s-1,Math.max(0,p*s|0));for(let p=0;p<n;p++)r[i(a[p])+1]++;for(let p=0;p<s;p++)r[p+1]+=r[p];let m=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),f=new Float32Array(n);for(let p=0;p<n;p++){let c=r[i(a[p])]++;m[c*3]=o[p*3],m[c*3+1]=o[p*3+1],m[c*3+2]=o[p*3+2],f[c]=a[p]}return e.setIndex(new ge(m,1)),f}var v4=(e,t)=>{let o=0,n=e.length;for(;o<n;){let a=o+n>>1;e[a]>t?n=a:o=a+1}return o*3},$s=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)};function fv({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:n=1,far:a=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:o}},r=null,i=null,m=e,f=o,p=null,c=0;function d(x,v,E=!1){let w=x.geometry.index.count;if(p=E?Wm(x.geometry,v,e):null,i=p?null:h4(x.geometry,v),r=x,u(m,f),p){let b=null,y=x.geometry;x.onBeforeShadow=()=>{b={...y.drawRange},al(y,p,m,1,!0)},x.onAfterShadow=()=>{b&&y.setDrawRange(b.start,b.count),b=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/w*100).toFixed(0)} %`)}function u(x,v,E=!1){s.uLeafKeep.value=x,s.uLeafScale.value=v,p?al(r.geometry,p,x,c,E):r&&r.geometry.setDrawRange(0,v4(i,x))}function l(x,v=0){if(c=a?$s(10,17,x)+$s(18,30,x):$s(Math.max(10,.017*v),Math.max(18,.034*v),x)+$s(Math.max(28,.049*v),Math.max(52,.096*v),x),f=o*(1+.15*Math.min(c,1)+.33*Math.max(c-1,0)),a){let E=$s(a.from,a.to,x);m=e+(a.keep-e)*E,f=Math.min(f,1.5)*(1+((a.scale||1)-1)*E)}return m}return{uniforms:s,attach:d,update:l,main:()=>u(m,f),mirror:()=>u(Math.min(t,m*(t/e)),a?f:n,!0),keep:e}}var uv=!1;function In(e,t=!0){t&&!uv&&(uv=!0,kt({type:"error",message:e}));let o=document.getElementById("loading");o||(o=document.createElement("div"),o.id="loading",document.body.appendChild(o)),o.style.opacity=1,o.classList.add("failed"),o.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),o.appendChild(n)}function dv(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function mv(e,t=()=>!1){addEventListener("error",()=>{dv()&&In("The island could not load.")}),addEventListener("unhandledrejection",()=>{dv()&&In("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),In("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function pv(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}function hv(e,{phone:t,still:o,off:n,plain:a,ktx2Code:s,withTextures:r,decodeWorkers:i,room:m,letGo:f}){let p=t?2131348:2154468,c,d=!1;e.prefetch=()=>{if(d||o||!window.caches||document.hidden||navigator.connection?.saveData)return;d=!0;let u=Gu(t);t&&s().catch(()=>{}),c=caches.open("isola-world").then(async l=>{if(await l.match(u))return null;let x=await fetch(u,{priority:"low"});if(!x.ok)return null;let v=0,w=await(x.body&&typeof TransformStream=="function"?new Response(x.body.pipeThrough(new TransformStream({transform(b,y){v+=b.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(v/p,1))),y.enqueue(b)}}))):x).blob();return w.size!==p?null:(l.put(u,new Response(w)).catch(()=>{}),w)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||n)return;e.state="loading",e.t0=performance.now();let u=e.T={};e.progress=0;let l=c;c=null;let x,v=a;try{x=i();let E=import("./interior-32SIMCGO.js");E.catch(()=>{}),t&&(v=await r());let{loadInterior:w}=await E;await w({...m(),approaching:l,loader:v,phone:t,marks:u,onProgress:b=>{e.T===u&&e.state==="loading"&&(e.progress=Math.max(e.progress,b))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Qo().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",Qo().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,f()),x?.(),v!==a&&v.ktx2Loader.dispose()}}}var q0=8;function vv({groundY:e,every:t=.2,radius:o=.7,fade:n=1.5}){let a=Array.from({length:q0},()=>new ct(0,0,-1e4,0)),s={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new ct(1,1,-1,-1)}},r=-1e9,i=NaN,m=NaN,f=()=>{for(let c of a)c.set(0,0,-1e4,0);r=-1e9};function p(c,d){if(s.uPartNow.value=d,Math.hypot(c.x-i,c.z-m)>2.5&&f(),i=c.x,m=c.z,c.y-e(c.x,c.z)>2.6)a[0].w=0;else{if(d-r>t&&a[0].w>0&&Math.hypot(c.x-a[1].x,c.z-a[1].y)>.05){for(let l=q0-1;l>1;l--)a[l].copy(a[l-1]);a[1].set(c.x,c.z,d,1),r=d}a[0].set(c.x,c.z,d,1)}let u=s.uPartBox.value;u.set(1e9,1e9,-1e9,-1e9);for(let l of a)l.w>0&&d-l.z<n&&(u.x=Math.min(u.x,l.x-o),u.y=Math.min(u.y,l.y-o),u.z=Math.max(u.z,l.x+o),u.w=Math.max(u.w,l.y+o))}return{uniforms:s,update:p,clear:f,on:s.uPartOn}}var I0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${q0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${q0-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w; }
  }
  return push;
}
`;var xv=3,Wt=1,d1={desk:2.65,phone:3.1},y4=(e,t="desk")=>Math.pow(d1[t]/Math.max(e,d1[t]),1.45),u1=26,w4={desk:[[2.4,7],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2]]},gv={desk:1700,phone:800},b4=e=>w4[e].map(([t,o],n,a)=>{let s=n?a[n-1][0]:0;return{to:t,pairs:o,from:s,blades:Math.ceil(gv[e]*y4(s,e))}});function yv(e,t,o,n=320){let a=new Uint16Array(n*n*4),s=os.toHalfFloat;for(let i=0,m=0;i<n;i++)for(let f=0;f<n;f++){let p=e.x+(f+.5)/n*e.z,c=e.y+(i+.5)/n*e.w,d=t(p,c);a[m++]=s(d),a[m++]=s(d>-.06?Math.max(-.5,Math.min(1,o(p,c))):-.5);let[u,l]=Hu(p,c);a[m++]=s(u),a[m++]=s(l)}let r=new Jn(a,n,n,ra,Qn);return r.magFilter=r.minFilter=vo,r.generateMipmaps=!1,r.needsUpdate=!0,r.name="turf-map",r}var S4=`
uniform float uMost, uReach, uPx, uFull;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying vec2 vEdge; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }

void bladeAt(float t,vec2 way,float bend,vec2 blown,float pairs,out vec3 lies,out vec3 look){
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); lies=vec3(lie,max(t*(1.-.10*bend*t-.24*bend*bend*t*t)*sqrt(max(1.-.42*dot(lie,lie),.05)),.04*t));
  look=vec3(pairs<2.5?1.08*(1.-t):(1.-pow(t,2.4))*mix(.46,1.,smoothstep(0.,.40,t)),smoothstep(.04,.64,t),t*t);
}
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vEdge=vec2(0.); vAcross=side;

  // blades in five stand loose, and the rest belong to one of the square's ${u1} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${u1}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${u1}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
  vec2 root=aSquare.xy+fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910))+.10*(h.xy-.5);
  vec2 stand=root;
  if(g.z>.26){ stand=heart; from=wide*pow(h.x,.62)*vec2(cos(turn),sin(turn)); root=heart+from; } else { from=vec2(0.); tuft=vec3(h.y,h.z,.55*g.x+.15); }
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(uFull/max(length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r)),uFull),1.45);


  #ifdef EASED
  float grow=clamp((share-rank)/(.90*share),0.,1.)*(1.-smoothstep(.55,1.,d/uReach)), seen=smoothstep(0.,.56,grow);
  #else
  float grow=clamp((share-rank)/(.55*share),0.,1.)*(1.-smoothstep(.55,1.,d/uReach)), seen=smoothstep(0.,.7,grow);
  #endif
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x, over_=0.; vec2 off_=vec2(0.);

  if(worn>.004){ vec2 rise_=vec2(dot(footTraffic(root+vec2(.12,0.)),vec2(.69,.31)),dot(footTraffic(root+vec2(0.,.12)),vec2(.69,.31)))-worn; float steep=length(rise_); over_=smoothstep(.004,.030,steep); off_=rise_/max(steep,1e-4); }
  if(worn>.002){ if(worn>.165+.050*tough)return; held=mix(1.,.55,smoothstep(.010,.150,worn))*(.80+.40*tuft.y); sink=-.05*smoothstep(.23,.69,worn); }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10), draw=.45*fract(tuft.y*5.31+t2.z)+.55*fract(h.x*7.31+g.y*3.7);

  float kind=fract(t2.y*7.13+t2.x*3.1), fine_=step(.52,kind)*step(kind,.74), arch=step(.74,kind)*step(kind,.86)*(1.-smoothstep(.0,.004,worn)), leaf=step(.93,kind);

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.180+.085*h.x)*(.54+.72*tuft.z*tuft.z+.22*tuft.x)*(.62+.66*swell)*mix(.74,1.12,hill)*held*(1.-.34*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.78,1.,smoothstep(.05,.36,soil.r))*mix(.55,1.,rim);
  L*=mix(.54,1.,draw)*(1.-.26*fine_+.30*arch-.52*leaf)*mix(.80,1.,mass);

  float low_=fract(g.z*41.7+h.x*3.1);
  #ifdef EASED
  L*=mix(.52,1.,smoothstep(0.,.42,low_));
  #else
  L*=mix(.50,1.,smoothstep(0.,.34,low_));
  #endif

  if(L<mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;

  float a=6.2831853*(soil.a+.30*(t2.x-.5)+.40*(h.z-.5)); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.85*out_*smoothstep(.0,.05,length(from))+.001);
  float bend=.30+.62*h.y*h.y+.34*tuft.x+.42*arch;

  if(over_>0.){ way=normalize(mix(way,off_,.30*over_)+.001); bend*=1.-.35*over_; }

  if(soil.g<.34){ vec2 e=vec2(.16,0.), free=vec2(texture2D(uTurf,(root+e.xy-uGroundBox.xy)/uGroundBox.zw).g,texture2D(uTurf,(root+e.yx-uGroundBox.xy)/uGroundBox.zw).g)-soil.g; float near_=1.-smoothstep(.12,.34,soil.g); way=normalize(mix(way,free/max(length(free),1e-4),.80*near_)+.001); }

  vec4 air=texture2D(uGrassTex,(root-uGrassMin)/uGrassSize); float speed=air.b;
  float along=dot(root,uGustDir.xy), over=dot(root,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7)); crest*=crest*(1.5-.5*crest);
  float gust=crest*smoothstep(.45,1.05,speed/max(uWindMean*.62,.25))*smoothstep(.3,1.2,uWindMean)*min(uGrassLean*.1,1.);
  vec2 blown=air.rg*uGrassLean*(1.04+.68*h.y)*(1.+.7*gust); blown*=inversesqrt(1.+dot(blown,blown)/(.36*.36));

  float beat=uWt*(1.5+h.x)+6.2831853*h.y; blown+=(uGustDir.xy*sin(beat)+vec2(-uGustDir.y,uGustDir.x)*.25*sin(beat*.79+1.3))*min(uGrassFlut*speed,.12)*.24*(.15+1.1*gust)+partPush(root)*.62;
  blown*=min(1.,.80/max(length(blown),1e-4));
  #ifdef EASED

  vec3 lies, look; float own_=floor(position.z*.01), pairs=mod(own_,10.), next=floor(own_*.1), to=mod(position.z,100.); bladeAt(t,way,bend,blown,pairs,lies,look);
  if(next>1.){ float m=smoothstep(.40*to,.97*to,d); if(m>0.){ float n=next-1., a=min(floor(t*n+.001),n-1.)/n; vec3 l0,k0,l1,k1; bladeAt(a,way,bend,blown,next,l0,k0); bladeAt(a+1./n,way,bend,blown,next,l1,k1); a=(t-a)*n; lies=mix(lies,mix(l0,l1,a),m); look=mix(look,mix(k0,k1,a),m); } }
  vec3 at=vec3(root.x+L*lies.x,soil.r+sink-.014+L*lies.z,root.y+L*lies.y);
  #else
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); float down=dot(lie,lie), up=t*(1.-.10*bend*t-.24*bend*bend*t*t);
  vec3 at=vec3(root.x+L*lie.x,soil.r+sink-.014+L*max(up*sqrt(max(1.-.42*down,.05)),.04*t),root.y+L*lie.y);
  #endif

  vec2 v=off/max(length(off),.01), cross_=vec2(-v.y,v.x), flat_=vec2(-way.y,way.x); flat_*=dot(flat_,cross_)<0.?-1.:1.;
  float broad=max(.0074*(.62+.62*h.z*h.z+.26*tuft.y)*(1.-.34*fine_+.12*arch+.75*leaf)*min(inversesqrt(share),2.3),.58*uPx*d);
  #ifdef EASED
  broad*=1.45*mix(look.x,2.*sqrt(t*(1.-t)),leaf);
  #else
  broad*=1.06*mix((1.-t*t*t)*mix(.46,1.,smoothstep(0.,.40,t)),2.*sqrt(t*(1.-t)),leaf);
  #endif
  broad*=grow*(2.-grow)*(1.+.40*over_)*mix(.38,1.,smoothstep(.03,.17,L));

  float bare=smoothstep(.13,.32,worn)*(1.-smoothstep(.02,.36,t)); broad*=1.-.25*bare;
  broad=max(broad,.55*uPx*d*step(t,.97)*smoothstep(0.,.5,grow));
  at.xz+=normalize(mix(flat_,cross_,.62))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.990,h.x)*.55*mass*mass);
  vec2 sod_=root-off_*.34*over_; c=groundPaint(sceneMeadowPigment(c,sod_),sod_);

  float light_=smoothstep(.60,.66,mix(.80,1.,mass)*draw), mid_=smoothstep(.39,.45,draw+.06*mass);
  float deep=smoothstep(.04,.64,t), thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach)), most=mix(.86,1.,thick)*seen;
  #ifdef EASED
  deep=look.y;
  #endif
  vec3 tone=mix(mix(mix(vec3(.28,.58,.80),vec3(.33,.60,.68),mass),mix(vec3(.38,.76,.98),vec3(.70,1.,.92),mass),mid_),mix(vec3(.51,.96,1.13),vec3(1.13,1.38,1.08),mass),light_);

  c*=mix(mix(vec3(.38,.63,.88),vec3(.76,.98,1.10),mass)*mix(vec3(.70,.80,.82),vec3(1.),smoothstep(3.,13.,d)),mix(mix(vec3(.13,.29,.42),vec3(.17,.36,.42),mass),tone,deep),most); c=mix(c,vec3(.36,.285,.125),.55*bare);
  c+=vec3(.052,.046,.010)*light_*mass*t*t*seen;
  vEdge=vec2(step(.72,fract(h.y*5.17+h.z))*light_,.55+.45*light_)*seen*smoothstep(.12,.40,t);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*through*through*through*t;
  c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit));
}
`,M4=`
varying vec3 vC; varying vec2 vEdge; varying float vAcross;
void main(){

  float w=max(fwidth(vAcross),1e-4), fold=smoothstep(-w,w,vAcross-.08), rim=smoothstep(-w,w,vAcross-.58);
  gl_FragColor=vec4(vC*(1.-.13*vEdge.y*(1.-fold)+.42*vEdge.x*rim),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,E4=[],G0=[],_4=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function z4(e,t,o,n,a){for(let s=0;s<e.length;s++){let{normal:r,constant:i}=e[s];if(!(r.x*(t+(r.x>0?Wt+.35:-.35))+r.y*(r.y>0?a+.35:n)+r.z*(o+(r.z>0?Wt+.35:-.35))+i>0))return!1}return!0}function k4(e,t){let o=e.image.width,n=e.image.data,a=os.fromHalfFloat,s=u=>Math.floor((t.x+(u+.5)/o*t.z)/Wt),r=u=>Math.floor((t.y+(u+.5)/o*t.w)/Wt),i=s(0),m=r(0),f=s(o-1)-i+1,p=r(o-1)-m+1,c=new Float64Array(f*p).fill(1/0),d=new Float64Array(f*p).fill(-1/0);for(let u=0;u<o;u++)for(let l=0;l<o;l++){let x=(u*o+l)*4,v=a(n[x]);if(a(n[x+1])<=0||v<.05)continue;let E=(s(l)-i)*p+r(u)-m;c[E]=Math.min(c[E],v),d[E]=Math.max(d[E],v)}return{a:i,c:m,w:f,h:p,low:c,high:d}}function T4(e,t,o,n,a){let{a:s,c:r,w:i,h:m,low:f,high:p}=n,c=o.at(-1).to,d=0,u=Math.max(s,Math.floor((e.x-c)/Wt)),l=Math.min(s+i-1,Math.floor((e.x+c)/Wt)),x=Math.max(r,Math.floor((e.z-c)/Wt)),v=Math.min(r+m-1,Math.floor((e.z+c)/Wt));for(let E=u;E<=l;E++)for(let w=x;w<=v;w++){let b=E*Wt,y=w*Wt,g=Math.max(b-e.x,0,e.x-b-Wt),M=Math.max(y-e.z,0,e.z-y-Wt);if(g*g+M*M>c*c*1.0001)continue;let _=(E-s)*m+w-r,h=f[_],z=p[_];if(z<h)continue;let S=Math.max(h-e.y,0,e.y-z),k=Math.sqrt(g*g+S*S+M*M);if(k>=c||t&&!z4(t,b,y,h,z))continue;let T=E4[d]||={x:.5,z:.5,d:.5,level:0},H=0;for(;H<o.length&&!(k<o[H].to);)H++;T.x=b,T.z=y,T.d=k,T.level=H,G0[d++]=T}G0.length=d,G0.sort(_4);for(let E=0;E<d;E++)a(G0[E]);return d}function wv(e,t,o,n){t.uTurf.value=o;let a=b4(e),s=new wn,r=new Ee,i=new Ot,m=new Ae;s.name="fine_turf";let f=new ft({side:je,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:or+En+Ti+I0()+Ca+q2+h0+S4,fragmentShader:M4,uniforms:{...t,uMost:{value:gv[e]},uReach:{value:a.at(-1).to},uFull:{value:d1[e]},uPx:{value:.001}}});f.name="fine turf";let p=k4(o,n),c=(w,b)=>(Math.round(w/Wt)-p.a)*p.h+Math.round(b/Wt)-p.c,d=a.map((w,b)=>{let y=new Ff,g=a[b+1],M=e==="phone"?w.to+100*w.pairs+(g&&g.pairs<w.pairs?1e3*g.pairs:0):0,_=e==="phone"?1:{3:1.14,4:1.03}[w.pairs]||1,h=[],z=[],S=Math.ceil(Math.PI*((w.to/Wt+1.5)**2-Math.max(0,w.from/Wt-1)**2));for(let H=0;H<w.pairs;H++){let N=e==="phone"?H/(w.pairs-1):1-(1-H/(w.pairs-1))**1.3;h.push(N,-_,M,N,_,M),H&&(z.push(H*2-2,H*2-1,H*2),H<w.pairs-1&&z.push(H*2-1,H*2+1,H*2))}y.setAttribute("position",new Ve(h,3)),y.setIndex(z);let k=new Hf(new Float32Array(S*4),4,!1,w.blades);k.setUsage(vi),y.setAttribute("aSquare",k),y.instanceCount=0;let T=new _e(y,f);return T.name="fine_turf",T.frustumCulled=T.castShadow=T.matrixAutoUpdate=!1,T.raycast=()=>{},T.renderOrder=-1,T.layers.set(xv),s.add(T),{m:T,g:y,squares:k,most:S,count:0,blades:w.blades}}),u=()=>{for(let w of d)w.m.visible=w.count>0,w.g.instanceCount=w.count*w.blades,w.count&&(w.squares.clearUpdateRanges(),w.squares.addUpdateRange(0,w.count*4),w.squares.needsUpdate=!0)},l=({x:w,z:b,level:y})=>{let g=d[y];if(g.count>=g.most)return;let M=Math.sin(w*12.9898+b*78.233)*43758.5453,_=g.squares.array,h=g.count++*4;_[h]=w,_[h+1]=b,_[h+2]=M-Math.floor(M),_[h+3]=g.blades},x=new Map,v=(w,b)=>{let y=c(w,b),g=x.get(y);return g||x.set(y,g=new Ze(new K(w-.35,p.low[y]-.05,b-.35),new K(w+Wt+.35,p.high[y]+.5,b+Wt+.35))),g},E={group:s,levels:a,material:f,on:!0,squares:0,update(w,b){if(s.visible=E.on&&w.position.y<24,!!s.visible){w.layers.enable(xv),w.updateMatrixWorld(),i.setFromProjectionMatrix(r.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),b.getDrawingBufferSize(m),f.uniforms.uPx.value=2/(w.projectionMatrix.elements[5]*m.y);for(let y of d)y.count=0;E.squares=T4(w.position,i.planes,a,p,l),u()}},cut(w){if(!(!w||!s.visible)){E.squares=0;for(let b of d){let y=b.squares.array,g=0;for(let M=0;M<b.count;M++){let _=M*4;w.hides(v(y[_],y[_+1]))||(g!==M&&y.copyWithin(g*4,_,_+4),g++)}b.count=g,E.squares+=g}u()}}};return E}function A4(e){let t={},o=[];for(let[n,[a,s,r]]of Object.entries(Oh)){let i=a*s,m=r==="b",f=new Uint8Array((m?e.nb:e.nv)*i);o.push({name:n,dst:f,stride:i,blade:m}),t[n]=f.buffer}return{views:t,put(n,a){let s=e.segments[n];for(let{name:r,dst:i,stride:m,blade:f}of o)i.set(new Uint8Array(a[r]),(f?s.b0:s.v0)*m)}}}var bv=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function R4(e,t,{workerUrl:o,workers:n=4,twins:a=!1}={}){let s=Ch(e),r=s.segments,i=Math.min(r.length,n),m=A4(s),f=async()=>{let d=Nh(n1(s,e));for(let[u,l]of r.entries()){await new Promise(E=>setTimeout(E,0));let{a:x,b:v}=o1(s,e,t,l);m.put(u,Ph(d,s.params,l,x,v,a))}return{header:s,views:m.views}};if(!o||i<1||typeof Worker>"u")return f();let p=[],c;try{await new Promise((d,u)=>{let l=0,x=0;c=Di(15,()=>u(new Error("the workers say nothing")));let v=E=>{if(l>=r.length)return;let w=l++,{a:b,b:y}=o1(s,e,t,r[w]),g={i:w,seg:r[w],params:s.params,twins:a,a:bv(b),b:bv(y)};E.tables||(g.tables=n1(s,e).slice(),E.tables=!0),E.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let E=0;E<i;E++){let w=new Worker(o,{type:"module"});w.onmessage=({data:b})=>{if(c.heard(),b.error){u(new Error("meadow worker: "+b.error));return}try{m.put(b.i,b.views)}catch(y){u(y);return}++x===r.length?d():v(w)},w.onerror=b=>u(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),p.push(w),v(w)}})}catch(d){return console.warn("meadow: decoding on the main thread ("+d.message+")"),f()}finally{c?.end();for(let d of p)d.terminate()}return{header:s,views:m.views}}var U0=class{constructor(t,o){this.name=t1,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[t1];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(n=>{let a=performance.now();return R4(n,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-a,s))})),this.decoded.then(n=>n.views[o.stream])):null}};var hr=e=>+(e/1048576).toFixed(1),V0="isola-visit";function Sv(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function L4(e){let t=new Set,o=0,n={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let s=a.geometry,r=0;for(let m of Object.values(s.attributes)){let f=m.isInterleavedBufferAttribute?m.data:m;t.has(f)||(t.add(f),r+=(m.isInterleavedBufferAttribute?f.stride*f.count:m.count*m.itemSize)*Sv(m))}s.index&&!t.has(s.index)&&(t.add(s.index),r+=s.index.count*Sv(s.index)),o+=r;let i=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";n[i]=(n[i]||0)+r}),{bytes:o,by:n}}function H4(e,t=[]){let o=new Set,n=0,a=[],s=r=>{if(!r||!r.isTexture||r.isRenderTargetTexture||o.has(r)||!r.image)return;o.add(r);let i=r.image,m=i.width||0,f=i.height||0;if(!m||!f)return;let p=m*f*(r.isCompressedTexture?1:4)*(r.generateMipmaps||r.isCompressedTexture&&r.mipmaps&&r.mipmaps.length>1?4/3:1);n+=p,a.push({name:r.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:m,h:f,mb:hr(p)})};e.traverse(r=>{let i=r.material?[].concat(r.material):[];for(let m of i){for(let f of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(m[f]);if(m.uniforms)for(let f of Object.values(m.uniforms))s(f&&f.value)}});for(let r of t)s(r);return a.sort((r,i)=>i.mb-r.mb),{bytes:n,list:a}}function Mv(e){let{renderer:t,scene:o}=e,n=[],a=!1,s=null;try{let p=localStorage.getItem(V0);(p==="loading"||p==="ready")&&(s="died while "+p),localStorage.setItem(V0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(V0,"left")}catch{}});let r=null,i=-1e9,m=(p=!0)=>{let c=performance.now();(p||!r||c-i>1e4)&&(r={geo:L4(o),tex:H4(o,e.extraTextures||[])},i=c);let{geo:d,tex:u}=r,l=(e.targets?e.targets():[]).map(M=>({...M,mb:hr(M.w*M.h*M.bpp)})),x=+l.reduce((M,_)=>M+_.mb,0).toFixed(1),v=n.slice().sort((M,_)=>M-_),E=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,w=performance.memory?hr(performance.memory.usedJSHeapSize):null,b=e.load?e.load():{},y=M=>b[M]===void 0?null:Math.round(b[M]-b.t0),g=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[g.width,g.height],css:[innerWidth,innerHeight],geometryMB:hr(d.bytes),geometryBy:Object.fromEntries(Object.entries(d.by).sort((M,_)=>_[1]-M[1]).slice(0,12).map(([M,_])=>[M,hr(_)])),texturesMB:hr(u.bytes),textures:u.list.slice(0,12),targetsMB:x,targets:l,totalMB:+(hr(d.bytes)+hr(u.bytes)+x+(w||0)).toFixed(0),heapMB:w,frame:E,programs:(t.info.programs||[]).length,load:{fetched:y("fetched"),parsed:y("parsed"),meadow:y("meadow"),visited:y("visited"),ready:y("ready"),meadowFetched:y("meadowFetched"),meadowReady:y("meadowReady")},ready:a,lastVisit:s}};window.STATS=()=>m(!0);let f=null;if(e.overlay){f=document.createElement("pre"),f.id="stats",f.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(f);let p=()=>{let c=m(!1),d=c.tier||{};f.textContent=[`${c.build}  ${d.memory?"phone tier":"desktop tier"}${d.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${d.applied&&d.applied.length?"  ladder "+JSON.stringify(d.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(p,1e3),setTimeout(p,100)}return{frame(p){p>0&&p<500&&(n.push(p),n.length>240&&n.shift())},ready(){a=!0;try{localStorage.setItem(V0,"ready")}catch{}},snapshot:m}}var D4=.7,Ev=.7,_v=1.3,B4=1.5,m1=.25,W4=[2,3];function zv({camera:e,grid:t,eye:o=1.8,pad:n=D4}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:n,room:1,close:!1,hold:!1};function s(l){let v=l.geometry.attributes.position;l.updateWorldMatrix(!0,!1);let E=new K,w=new Ze().setFromObject(l),b={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let y=0;y<v.count;y++){E.fromBufferAttribute(v,y).applyMatrix4(l.matrixWorld);let g=Math.min(111,Math.max(0,Math.floor((E.x-b.x0)/b.cw))),_=Math.min(111,Math.max(0,Math.floor((E.z-b.z0)/b.ch)))*112+g;E.y>b.h[_]&&(b.h[_]=E.y)}for(let y=0;y<6;y++){let g=b.h.slice();for(let M=0;M<112;M++)for(let _=0;_<112;_++){let h=M*112+_;if(g[h]>-1e8)continue;let z=-1e9;for(let[S,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let T=_+S,H=M+k;if(T<0||H<0||T>=112||H>=112)continue;let N=g[H*112+T];N>z&&(z=N)}z>-1e8&&(b.h[h]=z)}}for(let y=0;y<12544;y++)b.h[y]<-1e8&&(b.h[y]=0);a.grid=b}function r(l,x){let v=a.grid;if(!v)return 0;let E=(l-v.x0)/v.cw-.5,w=(x-v.z0)/v.ch-.5;if(E<-1||w<-1||E>v.N||w>v.N)return 0;let b=Math.min(v.N-2,Math.max(0,Math.floor(E))),y=Math.min(v.N-2,Math.max(0,Math.floor(w))),g=Math.min(1,Math.max(0,E-b)),M=Math.min(1,Math.max(0,w-y)),_=v.h,h=v.N,z=_[y*h+b]*(1-g)+_[y*h+b+1]*g,S=_[(y+1)*h+b]*(1-g)+_[(y+1)*h+b+1]*g;return z*(1-M)+S*M}let i=new K,m=new K;function f(l,x,v){l.updateWorldMatrix(!0,!1),l.geometry.computeBoundingBox();let E=new K;l.matrixWorld.decompose(new K,new Mt,E);let w=l.geometry.boundingBox.clone();w.min.x-=x/E.x,w.max.x+=x/E.x,w.min.y-=x/E.y,w.max.y+=x/E.y,w.min.z-=x/E.z,w.max.z+=x/E.z,a.boxes.push({mat:l.matrixWorld.clone(),inv:l.matrixWorld.clone().invert(),bb:w,tag:v})}function p(l,x){l.updateWorldMatrix(!0,!1);let v=l.geometry.attributes.position,E=new K,w=[],b=0,y=0,g=-1e9;for(let N=0;N<v.count;N+=Math.max(1,Math.floor(v.count/2e3)))E.fromBufferAttribute(v,N).applyMatrix4(l.matrixWorld),w.push([E.x,E.z]),b+=E.x,y+=E.z,g=Math.max(g,E.y);b/=w.length,y/=w.length;let M=0,_=0,h=0;for(let[N,A]of w)M+=(N-b)**2,_+=(N-b)*(A-y),h+=(A-y)**2;let z=.5*Math.atan2(2*_,M-h),S=Math.cos(z),k=Math.sin(z),T=1e9,H=-1e9;for(let[N,A]of w){let W=(N-b)*S+(A-y)*k;T=Math.min(T,W),H=Math.max(H,W)}a.lines.push({ax:b+S*T,az:y+k*T,bx:b+S*H,bz:y+k*H,r:x,top:g+x})}function c(l,x){let v=l.dot(x);v<0&&l.addScaledVector(x,-v)}function d(l){let x=1e9;for(let E of a.boxes)x=Math.min(x,E.bb.clampPoint(i.copy(l).applyMatrix4(E.inv),i).applyMatrix4(E.mat).distanceTo(l));for(let E of a.lines){let w=E.bx-E.ax,b=E.bz-E.az,y=Math.min(1,Math.max(0,((l.x-E.ax)*w+(l.z-E.az)*b)/(w*w+b*b||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(l.x-E.ax-y*w,l.z-E.az-y*b)-E.r),Math.max(0,l.y-E.top)))}let v=a.trunk;return v&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(l.x-v.x,l.z-v.z)-v.r),Math.max(0,l.y-v.top)))),x}function u(l,x=!1){let v=e.position;if(!x)for(let g of a.boxes){if(i.copy(v).applyMatrix4(g.inv),!g.bb.containsPoint(i))continue;let M=[i.x-g.bb.min.x,g.bb.max.x-i.x,1/0,g.bb.max.y-i.y,i.z-g.bb.min.z,g.bb.max.z-i.z],_=0;for(let h=1;h<6;h++)M[h]<M[_]&&(_=h);_===0?i.x=g.bb.min.x:_===1?i.x=g.bb.max.x:_===3?i.y=g.bb.max.y:_===4?i.z=g.bb.min.z:i.z=g.bb.max.z,v.copy(i.applyMatrix4(g.mat)),l&&(m.set(_===0?-1:_===1?1:0,_===3?1:0,_===4?-1:_===5?1:0).transformDirection(g.mat),c(l,m))}for(let g of a.lines){if(v.y>g.top)continue;let M=g.bx-g.ax,_=g.bz-g.az,h=M*M+_*_||1,z=Math.min(1,Math.max(0,((v.x-g.ax)*M+(v.z-g.az)*_)/h)),S=v.x-(g.ax+z*M),k=v.z-(g.az+z*_),T=Math.hypot(S,k);if(T<g.r){let H=g.r/Math.max(T,1e-4);v.x=g.ax+z*M+S*H,v.z=g.az+z*_+k*H,l&&T>1e-4&&c(l,m.set(S/T,0,k/T))}}let E=a.trunk;if(E&&v.y<E.top){let g=v.x-E.x,M=v.z-E.z,_=Math.hypot(g,M);if(_<E.r){let h=E.r/Math.max(_,1e-4);v.x=E.x+g*h,v.z=E.z+M*h,l&&_>1e-4&&c(l,m.set(g/_,0,M/_))}}if(x)return;let w=d(v);a.close=w<W4[a.close?1:0];let b=a.close?Math.min(e.near,m1):a.was&&!a.hold?B4:e.near;a.was=a.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let y=Math.max(1.2,r(v.x,v.z)+a.eye);v.y<y&&(v.y=y,l&&l.y<0&&(l.y=0))}return{COLLIDE:a,solid:d,groundY:r,registerBox:f,registerLine:p,buildGroundGrid:s,collideCamera:u}}function N4(e,t){e?.addEventListener("animationend",o=>{o.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}function kv({camera:e,controls:t,canvas:o,hud:n,stickEl:a,collideCamera:s,fov0:r,touchFirst:i,onHeroKey:m,groundY:f=null,locked:p=()=>!1}){let c=n,d=0,u={on:!0,vel:new K,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:r,push:{f:0,r:0}};function l(){let R=new K;e.getWorldDirection(R),u.pitch=Math.asin(_o.clamp(R.y,-1,1)),u.yaw=Math.atan2(-R.x,-R.z),u.roll=0,u.vel.set(0,0,0),u.lookX=u.lookY=0}let x={f:0,r:0},v=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."),N4(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let w=R=>{R.pointerId===u.dragId&&(u.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",R=>{if(!(p()||!u.on||R.button>1)&&(R.pointerType==="touch"&&E(),!u.drag)){u.drag=!0,u.dragId=R.pointerId,u.lastX=R.clientX,u.lastY=R.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(R.pointerId)}catch{}}}),addEventListener("pointermove",R=>{if(p()||!u.on||!u.drag||R.pointerId!==u.dragId)return;let B=R.pointerType==="touch"?.003:.0016,D=L=>Math.max(-150,Math.min(150,L));u.lookX-=D(R.clientX-u.lastX)*B,u.lookY-=D(R.clientY-u.lastY)*B,u.lastX=R.clientX,u.lastY=R.clientY}),addEventListener("pointerup",w),addEventListener("pointercancel",w),o.addEventListener("lostpointercapture",w),o.addEventListener("contextmenu",R=>{R.preventDefault(),u.drag&&w({pointerId:u.dragId})});let b=a.querySelector(".knob"),y={id:-1,cx:0,cy:0,R:40};function g(R){let B=R.clientX-y.cx,D=R.clientY-y.cy,L=Math.hypot(B,D),C=Math.min(L/y.R,1),P=L>0?B/L:0,q=L>0?D/L:0,Y=C<.12?0:(C-.12)/.88;x.r=P*Y,x.f=-q*Y,b.style.transform=`translate(${(P*C*y.R).toFixed(1)}px, ${(q*C*y.R).toFixed(1)}px)`}function M(R){R&&R.pointerId!==y.id||(y.id=-1,x.f=x.r=0,a.classList.remove("live"),b.style.transform="")}a.addEventListener("pointerdown",R=>{if(p()||y.id>=0)return;E();let B=a.getBoundingClientRect();y.cx=B.left+B.width/2,y.cy=B.top+B.height/2,y.id=R.pointerId,a.classList.add("live");try{a.setPointerCapture(R.pointerId)}catch{}g(R),R.preventDefault()}),a.addEventListener("pointermove",R=>{R.pointerId===y.id&&g(R)}),a.addEventListener("pointerup",M),a.addEventListener("pointercancel",M),a.addEventListener("lostpointercapture",M),i&&E();function _(R){if(p())return;let D=R>0&&Math.abs(u.lookX)+Math.abs(u.lookY)<1e-7&&!W()?1:1-Math.exp(-R*14),L=u.lookX*D,C=u.lookY*D;u.lookX-=L,u.lookY-=C,u.yaw+=L,u.pitch=_o.clamp(u.pitch+C,-1.25,1.25);let P=u.yaw,q=u.pitch,Y=Math.cos(q);u.push.f=(S.w?1:0)-(S.s?1:0)+x.f,u.push.r=(S.d?1:0)-(S.a?1:0)+x.r;let j=u.ground,$=j&&j.update(e.position,R),ne=!!($&&$.walk),X=ne?T.set(-Math.sin(P),0,-Math.cos(P)):T.set(-Math.sin(P)*Y,Math.sin(q),-Math.cos(P)*Y),oe=H.set(Math.cos(P),0,-Math.sin(P)),J=N.set(0,0,0);S.w&&J.add(X),S.s&&J.sub(X),S.d&&J.add(oe),S.a&&J.sub(oe),(x.f||x.r)&&J.addScaledVector(X,x.f).addScaledVector(oe,x.r);let ae=J.lengthSq()>0,ce=f?f(e.position.x,e.position.z):0,re=ce>.15?1-Math.min(1,Math.max(0,(e.position.y-ce-6)/14)):0,ee=$?$.speed:18,I=ee+(Math.min(ee,9)-ee)*re;if(ae){let F=J.length();J.multiplyScalar(I*Math.min(F,1)/F)}let Z=ae?4:6;if(ae&&(d+=R,d>=.65&&c.classList.add("used")),u.vel.lerp(J,1-Math.exp(-R*Z)),!ae&&u.vel.lengthSq()<1e-4&&u.vel.set(0,0,0),e.position.addScaledVector(u.vel,R),ne)j.constrain(e.position,u.vel,R);else{e.position.y<1.2&&(e.position.y=1.2,u.vel.y<0&&(u.vel.y=0));let F=e.position.x-14.5,O=e.position.z,U=Math.hypot(F,O);U>300&&(e.position.x=14.5+F*300/U,e.position.z=O*300/U)}u.roll=0,e.rotation.set(q,P,0,"YXZ"),j?.guiding||s(u.vel,ne),t.target.copy(e.position).addScaledVector(X,60)}let h=new Set(["w","a","s","d"]);function z(R){return R instanceof Element&&!!R.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",R=>{if(p()||R.repeat||R.isComposing||R.metaKey||R.ctrlKey||R.altKey||z(R.target))return;let B=R.key.toLowerCase();if(B==="h"){u.ground?.guiding||m();return}h.has(B)&&(S[B]=!0,c.querySelector(`[data-key="${B}"]`).classList.add("held"),R.preventDefault())}),addEventListener("keyup",R=>{let B=R.key.toLowerCase();h.has(B)&&(S[B]=!1,c.querySelector(`[data-key="${B}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function k(){for(let R in S)S[R]=!1;c.querySelectorAll(".held").forEach(R=>R.classList.remove("held")),u.drag=!1,document.body.classList.remove("dragging"),u.lookX=u.lookY=0,u.vel.set(0,0,0),M()}addEventListener("blur",k),addEventListener("focusin",R=>{z(R.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let T=new K,H=new K,N=new K;function A(R){if(p()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),H.set(-T.z,0,T.x);let B=Math.max(t.getDistance(),8)*.2*R;N.set(0,0,0),S.w&&N.addScaledVector(T,B),S.s&&N.addScaledVector(T,-B),S.d&&N.addScaledVector(H,B),S.a&&N.addScaledVector(H,-B),e.position.add(N),t.target.add(N);let D=t.target.x-14.5,L=t.target.z,C=Math.hypot(D,L);if(C>260){let P=260/C,q=new K(D*(P-1),0,L*(P-1));t.target.add(q),e.position.add(q)}}function W(){return S.w||S.a||S.s||S.d||!!(x.f||x.r)||u.drag||u.vel.lengthSq()>1e-4||Math.abs(u.lookX)+Math.abs(u.lookY)>1e-4}return{FLY:u,MOVE:x,KEYS:S,syncFromCamera:l,fly:_,walk:A,releaseMovement:k,enableTouch:E,active:W,get touchActive(){return v}}}function Tv({renderer:e,q:t,touchFirst:o,dev:n,knobs:a,mirrorTarget:s,onDprChange:r,light:i=!1,hooks:m={}}){let f=o||t.get("tier")==="phone"||i;f&&(a.shadow=2048),n&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let p=A=>Math.min(A,i?1:f?1.5:2),c=p(devicePixelRatio),d=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,u=d(),l=f?2e6:42e5,x=A=>{let W=innerWidth*innerHeight*A*A;return W>l?A*Math.sqrt(l/W):A},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:f?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,x(u)),r()}function b(A){u=A,w()}let y,g=!1;function M(){clearTimeout(y),g=!1,y=setTimeout(()=>{g=innerWidth>0&&innerHeight>0},100)}function _(){return g?(g=!1,w(),!0):!1}function h(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=p(devicePixelRatio),u=Math.min(d(),E),M(),h()},{once:!0})}h();function z(A){let W=[];if(A.dpr!==void 0){if(A.dpr>=u)return null;let R=E;E=A.dpr,b(Math.min(u,E)),W.push(()=>{E=R,b(Math.min(d(),E))})}if(A.mirror){let R=s();if(!R)return null;let B=R.width;R.setSize(A.mirror,A.mirror),W.push(()=>R.setSize(B,B))}if(A.shadow){let R=a.shadow;a.shadow=Math.min(a.shadow||4096,A.shadow),W.push(()=>{a.shadow=R})}if(A.mirrorHalf){let R=a.mirrorHalf;a.mirrorHalf=!0,W.push(()=>{a.mirrorHalf=R})}if(A.shadowHold){let R=a.shadowHold;a.shadowHold=!0,W.push(()=>{a.shadowHold=R})}if(A.kuwHalf&&m.kuwHalf){let R=m.kuwHalf(!0);W.push(()=>m.kuwHalf(R))}if(A.samples!==void 0&&m.samples){let R=m.samples(A.samples);W.push(()=>m.samples(R))}if(A.bladeNear!==void 0&&m.bladeNear){let R=m.bladeNear(A.bladeNear);W.push(()=>m.bladeNear(R))}return v.applied.push(A),console.info("tier: "+JSON.stringify(A)+" (late frames)"),()=>{for(let R of W)R();v.applied.splice(v.applied.lastIndexOf(A),1),console.info("tier: back from "+JSON.stringify(A))}}let S=2e3,k=1e4;function T(A){return A.sort((W,R)=>W-R),A[Math.floor(A.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let A=[],W=0,R=performance.now(),B=D=>{let L=D-R;R=D,L>0&&L<200&&(A.push(L),W+=L),W>=S&&A.length>=30&&(v.period=Math.min(v.period,T(A)),A.length=0,W=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(B)};requestAnimationFrame(D=>{R=D,requestAnimationFrame(B)})}function H(A,W,R=20){if(A>=200||(v.dts.push(A),v.span+=A,v.span<S||v.dts.length<30))return;let B=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,T(B));let D=Math.max(1.5*v.period,R),L=0;for(let P of B)P>D&&L++;if(v.late=L/B.length,v.late>.2){if(v.calm=0,W-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let P=v.step++,q=z(v.ladder[P]);if(q){v.undo.push({i:P,undo:q}),v.lastDown=W;break}}return}v.calm=v.late<.02?v.calm+S:0;let C=v.undo[v.undo.length-1];v.calm<k||!C||(v.ups[C.i]||0)>=2||(v.undo.pop(),C.undo(),v.step=C.i,v.ups[C.i]=(v.ups[C.i]||0)+1,v.calm=0,v.lastStepUp=W)}return{memory:f,light:i,TIER:v,get dpr(){return u},fitDpr:x,applyDpr:b,tierApply:z,tierStep:H,wholeLadder:()=>{for(let A of v.ladder)z(A);v.step=v.ladder.length},requestResize:M,resizeForFrame:_,get resizePending(){return g}}}function p1(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function Av(e){let o=new Uint8Array(131072),n=30263;function a(c,d){let u=new Float32Array(c*d);for(let l=0;l<u.length;l++)n=Math.imul(n,1664525)+1013904223>>>0,u[l]=n/4294967296-.5;return(l,x)=>{let v=l*c/256,E=x*d/256,w=Math.floor(v),b=Math.floor(E),y=v-w,g=E-b,M=_=>u[_*c+w]*(1-y)+u[_*c+(w+1)%c]*y;return M(b)*(1-g)+M((b+1)%d)*g}}let s=a(256,256),r=a(108,132),i=a(36,95),m=a(21,18),f=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let d=0;d<256;d++){let u=2*(c*256+d),l=i(d,c);o[u]=f(.54*s(d,c)+.67*r(d,c)+.38*l),o[u+1]=f(1.08*m(d,c)+.46*l)}let p=new e.DataTexture(o,256,256,e.RGFormat);return p.wrapS=p.wrapT=e.RepeatWrapping,p.minFilter=p.magFilter=e.LinearFilter,p.needsUpdate=!0,p}var h1=8,v1=12,C4=2;function P4(e,t,o=0,n=0,a=t){return e?Math.min(t,Math.ceil(t*(1-e/v1))+1+Math.ceil((o*1.3+n/4)*a)):t}var x1=(e,t=0)=>e+C4+2+t;function Rv(e,t){let o=!!e.createQuery,n=e.ANY_SAMPLES_PASSED,a=new ft({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new bn,r=[],i=new Ee,m=new Ee,f=new K,p=new K,c=new Mt,d=new Mt,u=new K,l=0,x=0,v=!1,E=!1,w=new Ee,b=new Ee;for(let y=0;o&&y<h1;y++){let g=new _e(new Wo(2,2/v1).translate(0,1-(2*y+1)/v1,0),a);g.frustumCulled=!1,g.renderOrder=y,g.onBeforeRender=()=>{e.beginQuery(n,r[y]||=e.createQuery())},g.onAfterRender=()=>e.endQuery(n),s.add(g)}return{scene:s,get clear(){return l},line(y,g){if(!o)return g;if(v&&e.getQueryParameter(r[h1-1],e.QUERY_RESULT_AVAILABLE)){for(v=!1,l=0;!E&&l<h1&&!e.getQueryParameter(r[l],e.QUERY_RESULT);)l++;i.copy(w),m.copy(b),x=l?4:20}if(!l)return g;i.decompose(f,c,u),y.matrixWorld.decompose(p,d,u);let M=c.angleTo(d),_=f.distanceTo(p),h=.5*g*Math.abs(y.projectionMatrix.elements[5]);return M>.2||_>2||!m.equals(y.projectionMatrix)?(l=0,E=v,x=Math.min(x,4),g):P4(l,g,M,_,h)},ask(y){return!o||v||e.isContextLost()||x-- >0?!1:(v=!0,E=!1,w.copy(y.matrixWorld),b.copy(y.projectionMatrix),!0)}}}function Lv({renderer:e,samples:t,halfKuwahara:o=!1}){let n=new aa(2,2,{minFilter:vo,magFilter:vo,colorSpace:Zo,samples:t});n.depthTexture=new gi(2,2),n.depthTexture.type=gf;let a=new bn,s=new Tf(-1,1,1,-1,0,1),r=new ft({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Av(Le)},tDiffuse:{value:n.texture},tDepth:{value:n.depthTexture},tBox:{value:null},uRes:{value:new Ae(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D tDiffuse;
      uniform sampler2D tDepth, tPaper;
      uniform sampler2D tBox;
      uniform vec2 uRes;
      uniform float uRadius;
      uniform float uGrain;
      uniform float uMix;
      uniform float uEdge;
      uniform float uSat;
      uniform float uCel;
      uniform float uSepia;
      uniform float uTime;
      uniform float uNear;
      uniform float uFar;
      float luma(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
      void main(){
        vec2 px = 1.0 / uRes;



        ivec2 at = ivec2(gl_FragCoord.xy), last = ivec2(uRes) - 1;
        vec3 raw = texelFetch(tDiffuse,min(at,last),0).rgb;
        float dz=texelFetch(tDepth,min(at,last),0).r;
        float zLin=uNear*uFar/(uFar-dz*(uFar-uNear));
        if (zLin >= 2100.) {
          gl_FragColor = vec4(raw, 1.0);
          #include <colorspace_fragment>
          return;
        }
        #if FAST


        vec2 two = 2. * px;
        vec4 b0 = texture2D(tBox, vUv - two), b1 = texture2D(tBox, vUv + vec2(two.x, -two.y)), b2 = texture2D(tBox, vUv + vec2(-two.x, two.y)), b3 = texture2D(tBox, vUv + two);
        vec3 d0 = raw - b0.rgb, d1 = raw - b1.rgb, d2 = raw - b2.rgb, d3 = raw - b3.rgb;


        vec4 w = .0015 / (.0015 + vec4(b0.a, b1.a, b2.a, b3.a) + .62 * vec4(dot(d0,d0), dot(d1,d1), dot(d2,d2), dot(d3,d3)));
        w *= w;
        vec3 wash = (b0.rgb * w.x + b1.rgb * w.y + b2.rgb * w.z + b3.rgb * w.w) / max(w.x + w.y + w.z + w.w, 1e-10);
        #else
        float r = uRadius;
        vec3 mean[4]; vec3 sq[4]; float vr[4];
        for (int k = 0; k < 4; k++){ mean[k] = vec3(0.0); sq[k] = vec3(0.0); vr[k] = 0.0; }
        vec2 off[4];
        off[0] = vec2(-r, -r); off[1] = vec2(0.0, -r);
        off[2] = vec2(-r, 0.0); off[3] = vec2(0.0, 0.0);
        float n = (r + 1.0) * (r + 1.0);
        if (uMix > .001) {
        for (int k = 0; k < 4; k++){
          vec2 mid = clamp(vUv + (off[k] + .5 * r) * px, .5 * px, 1. - .5 * px);
          for (float i = 0.0; i <= 8.0; i += 1.0){
            if (i > r) break;
            for (float j = 0.0; j <= 8.0; j += 1.0){
              if (j > r) break;
              vec3 c = texture2D(tDiffuse, mid + (vec2(i, j) - .5 * r) * px).rgb;
              mean[k] += c; sq[k] += c * c;
            }
          }
        }
        for (int k = 0; k < 4; k++){
          mean[k] /= n; sq[k] = abs(sq[k] / n - mean[k] * mean[k]);
          vr[k] = sq[k].r + sq[k].g + sq[k].b;
        }
        }
        vec3 wash = vec3(0.);
        float sum = 0.;
        for (int k=0; k<4; k++) {
          vec3 d = raw-mean[k];
          float w = .0015 / (.0015+vr[k]+.62*dot(d,d));
          wash += mean[k]*w*w;
          sum += w*w;
        }
        wash = uMix > .001 ? wash / max(sum,1e-10) : raw;
        #endif



        vec3 x0=texelFetch(tDiffuse,ivec2(max(at.x-1,0),at.y),0).rgb;
        vec3 x1=texelFetch(tDiffuse,ivec2(min(at.x+1,last.x),at.y),0).rgb;
        vec3 y0=texelFetch(tDiffuse,ivec2(at.x,max(at.y-1,0)),0).rgb;
        vec3 y1=texelFetch(tDiffuse,ivec2(at.x,min(at.y+1,last.y)),0).rgb;
        vec3 around=.25*(x0+x1+y0+y1);
        float value=luma(raw);
        float ax=luma(x1-x0), ay=luma(y1-y0);
        float slope=length(vec2(ax,ay));
        float delta=luma(around)-value;
        float spot=smoothstep(.018,.122,abs(delta)-.38*slope);
        vec2 paper=texelFetch(tPaper,at&255,0).rg-.5;
        float strength=clamp(uMix*8.,0.,1.);
        float tooth=paper.x*uGrain, pool=paper.y*uGrain;
        float nearMask=1.-smoothstep(58.,128.,zLin);
        float edge=smoothstep(.018,.24,slope);

        float weight=clamp(uMix*(2.85-2.24*edge+pool*16.),0.,1.);
        vec3 result=mix(raw,wash,weight);
        result=mix(result,around,strength*(.46*spot+.165*edge));


        float darkSide=smoothstep(-.022,.052,delta);
        float ink=uEdge*nearMask*edge*(.18+.67*darkSide)*(1.+pool*12.);
        result*=1.-vec3(.51,.63,.69)*ink;
        result+=vec3(.008,.007,.005)*(1.-darkSide)*edge*nearMask*strength;

        #if CEL
        {
          float lc = luma(result);
          float lq = floor(lc * 4.0 + 0.5) / 4.0;
          vec3 toon = result * (lq + 0.02) / (lc + 0.02);
          result = mix(result, toon, uCel);
        }
        #endif

        result *= 1.+(1.85*tooth+.78*pool)*(1.-.50*value);
        result += max(0.,tooth)*vec3(.11,.10,.092)*nearMask;
        float l = luma(result);
        result = mix(vec3(l), result, uSat);



        if (uSepia > 0.001) {
          vec3 sep = vec3(
            dot(result, vec3(0.393, 0.769, 0.189)),
            dot(result, vec3(0.349, 0.686, 0.168)),
            dot(result, vec3(0.272, 0.534, 0.131)));
          result = mix(result, min(sep, vec3(1.0)), uSepia);
        }




        float bgMask = smoothstep(1800.0, 2100.0, zLin);
        result = mix(result, raw, bgMask);





        vec3 afternoon = result * vec3(1.075, 1.018, .935);
        result = mix(afternoon * (luma(result) / max(luma(afternoon), .00001)), raw, bgMask);
        gl_FragColor = vec4(result, 1.0);



        #include <colorspace_fragment>
      }`});a.add(new _e(new Wo(2,2),r));let i=new ft({defines:{FAST:0,CEL:0},uniforms:r.uniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),m=new bn;m.add(new _e(new Wo(2,2),i));let f=Rv(e.getContext(),{tDepth:r.uniforms.tDepth,uNear:r.uniforms.uNear,uFar:r.uniforms.uFar}),p=0;function c(L,C,P){let q=e.autoClear;L.scissorTest=!1,e.setRenderTarget(L),e.clear(),L.scissor.set(0,0,L.width,Math.min(P,L.height)),L.scissorTest=!0,e.setRenderTarget(L),e.autoClear=!1,e.render(C,s),e.autoClear=q,L.scissorTest=!1}let d=o,u,l;function x(){let L=d?vo:ta,C={type:Qn,minFilter:L,magFilter:L,depthBuffer:!1,generateMipmaps:!1};u?.dispose(),l?.dispose(),u=new aa(2,2,{...C,minFilter:ta,magFilter:ta}),l=new aa(2,2,C)}x();let v=new ft({glslVersion:zc,uniforms:{tA:{value:null},uStep:{value:new Ae}},vertexShader:`varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oMean;
      void main(){
        vec3 m = vec3(0.0); float s = 0.0;
        for (int i = -2; i <= 2; i++){
          vec3 c = texture2D(tA, vUv + float(i) * uStep).rgb;
          m += c; s += dot(c, c);
        }
        m *= 0.2;
        oMean = vec4(m, max(s * 0.2 - dot(m, m), 0.0));
      }`}),E=new ft({glslVersion:zc,uniforms:{tA:{value:null},uStep:{value:new Ae}},vertexShader:v.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),w=new bn,b=new bn;w.add(new _e(new Wo(2,2),v)),b.add(new _e(new Wo(2,2),E));let y=(()=>{let L=e.getContext();return!!(L.getExtension("EXT_color_buffer_float")||L.getExtension("EXT_color_buffer_half_float"))})();y||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function g(){let L=e.getPixelRatio(),C=Math.floor(innerWidth*L),P=Math.floor(innerHeight*L);n.setSize(C,P);let q=d?.5:1;u.setSize(Math.ceil(C*q),Math.ceil(P*q)),l.setSize(u.width,u.height),r.uniforms.tDepth.value=n.depthTexture,r.uniforms.uRes.value.set(C,P)}g();let M=null,_=L=>{M=L},h=null,z=L=>{h=L},S=[],k=L=>{S.push(L)};function T(L,C,P){H(L,C,P),h?.(n,C);for(let q of S)q(n,C)}function H(L,C,P){r.uniforms.uNear.value=C.near,r.uniforms.uFar.value=C.far,e.setRenderTarget(n),e.render(L,C);let q=M?M(n,C):n.texture;r.uniforms.tDiffuse.value=q;let Y=y&&!P.kuwLoop&&r.uniforms.uRadius.value===4&&r.uniforms.uMix.value>.001,j=r.uniforms.uCel.value>.001?1:0,$=Y&&!d&&!j&&P.skyline!==!1,ne=$?f.line(C,n.height):n.height,X=p===2?ne:n.height,oe=X<n.height;if(T.line=X/n.height,Y){let ee=v.uniforms;ee.tA.value=q,ee.uStep.value.set(1/n.width,0),oe?c(u,w,x1(X,3)):(e.setRenderTarget(u),e.render(w,s)),E.uniforms.tA.value=u.texture,E.uniforms.uStep.value.set(0,1/u.height),oe?c(l,b,x1(X)):(e.setRenderTarget(l),e.render(b,s)),r.uniforms.tBox.value=l.texture}let J=r.defines;(J.FAST!==+Y||J.CEL!==j)&&(J.FAST=+Y,J.CEL=j,r.needsUpdate=!0),e.setRenderTarget(null),ne<n.height&&!p&&(p=1,e.compileAsync(m,s).then(()=>{p=2},()=>{}));let ae=$&&f.ask(C);if(!oe&&!ae)return e.render(a,s);let ce=e.autoClear,re=e.getPixelRatio();e.clear(),e.autoClear=!1,ae&&e.render(f.scene,s),oe&&(e.setScissorTest(!0),e.setScissor(0,0,n.width,(X+.5)/re)),e.render(a,s),oe&&(e.setScissor(0,(X+.5)/re,n.width,n.height),e.render(m,s),e.setScissorTest(!1)),e.autoClear=ce}async function N(L,C,P=null,q=[]){let Y=e.getRenderTarget(),j=L.fog;try{e.setRenderTarget(n);let $=P?e.compileAsync(A(P),C,L):e.compileAsync(L,C),ne=null;try{L.fog=null,ne=q.length&&e.compileAsync(A(q),C,L)}finally{L.fog=j}let X=y&&Promise.all([w,b].map(J=>e.compileAsync(J,s)));e.setRenderTarget(null),r.defines.FAST=+y;let oe=e.compileAsync(a,s);await Promise.all([$,ne,X,oe])}finally{e.setRenderTarget(Y)}}let A=L=>({traverse:C=>L.forEach(C),traverseVisible(){}});function W(L,C,P){let q=e.getRenderTarget();try{e.setRenderTarget(n),e.compile(A([L]),P,C)}finally{e.setRenderTarget(q)}}function R(L){n.samples!==L&&(n.samples=L,n.dispose())}function B(L){d!==!!L&&(d=!!L,x(),g())}return{material:r,skyline:f,resize:g,render:T,setDay:_,setOver:z,addOver:k,prepare:N,prepareOne:W,targets:()=>[{name:"painterly "+n.samples+"x",w:n.width,h:n.height,bpp:8*(n.samples+1)},{name:"kuwahara",w:u.width,h:u.height,bpp:16}],setSamples:R,setKuwaharaHalf:B,get kuwaharaHalf(){return d},get samples(){return n.samples},get target(){return n}}}function $0(e,t,o){let n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function Hv(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let n=Math.max(o.x-t.x,0,t.x-o.x-o.z),a=Math.max(o.y-t.z,0,t.z-o.y-o.w),s=Math.hypot(n,a);return s<=8?1:1-$0(8,32,s)*(1-$0(.06,.16,(t.y-.02)/s))}function Dv(e,t,o,n){let a=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!a?.data||!s||t.y>10||t.y<.5)return o;let{width:r,height:i,data:m}=a,f=(t.x-s.x)*r/s.z-1,p=(t.z-s.y)*i/s.w-1;if(!(f>=-.5&&p>=-.5&&f<r-1&&p<i-1))return o;let c=Math.max(0,f),d=Math.max(0,p),u=Math.floor(c),l=Math.floor(d),x=c-u,v=d-l,E=4*(u+l*r)+3,w=E+4*r,b=m[E]+(m[E+4]-m[E])*x,y=m[w]+(m[w+4]-m[w])*x,g=8-(b+(y-b)*v)*(16/255),M=$0(2.9,6.3,g)*(1-$0(5.5,10,t.y));return o+(Math.min(n?.085:.13,o)-o)*M}var js=class e extends _e{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new xi;let n=this,a=o.color!==void 0?new Pe(o.color):new Pe(8355711),s=o.textureWidth||512,r=o.textureHeight||512,i=o.clipBias||0,m=o.shader||e.ReflectorShader,f=o.multisample!==void 0?o.multisample:4,p=new kf,c=new K,d=new K,u=new K,l=new Ee,x=new K(0,0,-1),v=new ct,E=new K,w=new K,b=new ct,y=new Ee,g=new Ee,M=this.camera,_=new aa(s,r,{samples:f,type:Qn}),h=new Ee;this.projectionInverse=h,o.soft&&(_.texture.generateMipmaps=!0,_.texture.minFilter=oa,_.depthTexture=new gi(s,r));let z=new ft({name:m.name!==void 0?m.name:"unspecified",uniforms:zf.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});z.uniforms.tDiffuse.value=_.texture,z.uniforms.color.value=a,z.uniforms.textureMatrix.value=y,this.material=z,this.onBeforeRender=function(S,k,T){if(n.holdAll&&!n.holdDirection||(d.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(T.matrixWorld),l.extractRotation(n.matrixWorld),c.set(0,0,1),c.applyMatrix4(l),E.subVectors(d,u),E.dot(c)>0))return;if(E.reflect(c).negate(),E.add(d),l.extractRotation(T.matrixWorld),x.set(0,0,-1),x.applyMatrix4(l),x.add(u),w.subVectors(d,x),w.reflect(c).negate(),w.add(d),M.position.copy(E),n.holdAll){M.updateMatrixWorld(),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(g),y.multiply(M.matrixWorldInverse),y.multiply(n.matrixWorld);return}if(M.up.set(0,1,0),M.up.applyMatrix4(l),M.up.reflect(c),M.lookAt(w),M.far=T.far,M.updateMatrixWorld(),M.projectionMatrix.copy(T.projectionMatrix),M.projectionMatrix.elements[8]*=-1,n.margin>1){let B=M.projectionMatrix.elements,D=n.margin;B[0]/=D,B[5]/=D,B[8]/=D,B[9]/=D}{let B=M.projectionMatrix.elements,D=B[14]/(B[10]-1),L=6e4;B[10]=-(L+D)/(L-D),B[14]=-2*L*D/(L-D)}g.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(M.projectionMatrix),y.multiply(M.matrixWorldInverse),y.multiply(n.matrixWorld),p.setFromNormalAndCoplanarPoint(c,d),p.applyMatrix4(M.matrixWorldInverse),v.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let H=M.projectionMatrix;if(b.x=(Math.sign(v.x)+H.elements[8])/H.elements[0],b.y=(Math.sign(v.y)+H.elements[9])/H.elements[5],b.z=-1,b.w=(1+H.elements[10])/H.elements[14],v.multiplyScalar(2/v.dot(b)),H.elements[2]=v.x,H.elements[6]=v.y,H.elements[10]=v.z+1-i,H.elements[14]=v.w,n.holdTexture)return;h.copy(H).invert(),n.visible=!1;let N=S.getRenderTarget(),A=S.xr.enabled,W=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(_),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(k,M),S.xr.enabled=A,S.shadowMap.autoUpdate=W,S.setRenderTarget(N);let R=T.viewport;R!==void 0&&S.state.viewport(R),n.visible=!0},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),n.material.dispose()}}};js.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Bv(e){let t=null,o=!1,n=!1,a=!1,s=0,r=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(n=a=!1,s=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=n&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(i){t||i<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(n=o=!0,e.beginQuery(r,t),s=i+(a?75:240)))},end(){o&&(e.endQuery(r),o=!1)}}}function Wv(e,t,o,n,a=!1){return e&&o>=0&&o<(t?330:a?125:n?63:32)}function Nv({renderer:e,camera:t,scene:o,memoryTier:n,time:a,shadow:s,boatWaterline:r,sun:i,dev:m=[],ground:f=null,seen:p=null,mirror:{MIRROR:c,MIRROR_KEEP:d,LOD:u,knobs:l,applyBladeLod:x,skip:v=[],leaf:E=null,holdFrame:w=null,lods:b=null}}){let y=new js(new wi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:n&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});y.margin=n?1.12:1;{let B=e.getContext();!B.getExtension("EXT_color_buffer_float")&&!B.getExtension("EXT_color_buffer_half_float")&&(y.getRenderTarget().texture.type=na)}y.rotation.x=-Math.PI/2,y.position.set(14.5,.02,0);let g=y.material;g.uniforms.uSwell={value:new ct};let M=y.userData.swell=xd(g.uniforms.uSwell.value);g.uniforms.uTime=a,g.uniforms.uAway={value:0},Object.assign(g.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShNear:s.near,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),g.uniforms.uBoatPointCount={value:0},g.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new K)},g.uniforms.uBoatCenter={value:new Ae},r.then(B=>{O4(B).forEach((D,L)=>g.uniforms.uBoatPlanes.value[L].set(...D)),g.uniforms.uBoatCenter.value.set(...B.center),g.uniforms.uBoatPointCount.value=B.polygon.length}).catch(B=>console.error(B));let _=y.getRenderTarget();y.userData.mirror={width:512,setSize(B){this.width=B,this.shape()},shape(){let B=n?Math.sqrt(_o.clamp(t.aspect,.4,2.5)):1,D=4*Math.round(this.width*B/4),L=4*Math.round(this.width/B/4);(D!==_.width||L!==_.height)&&_.setSize(D,L)}};let h=Bv(e.getContext()),z=-1/0;Object.assign(g.uniforms,{tMirrorDepth:{value:_.depthTexture},uMirrorProjInv:{value:y.projectionInverse},uMirrorRad:{value:new Ae(1,1)},uMirrorSize:{value:new Ae(_.width,_.height)},uSoft:{value:new Ae(.008,1)}}),g.uniforms.uSun=i;let S=Array.from({length:6},()=>new ct(0,0,0,0));g.uniforms.uRip={value:S},g.uniforms.uGlitter={value:new ct(.1,1.05,.14,.78)},Object.assign(g.uniforms,{uBoatAxis:Je.axis,uBoatHeave:Je.heave,uBoatRoll:Je.roll,uBoatPitch:Je.pitch}),g.uniforms.uCamF={value:new Ae(0,-1)},g.uniforms.uVfov={value:_o.degToRad(t.fov)},g.uniforms.uCamPitch={value:0},f&&Object.assign(g.uniforms,f.uniforms,{uBedTile:la.bed}),n&&(g.defines=Object.assign(g.defines||{},{CHEAP_WATER:""}));for(let B of m)g.defines=Object.assign(g.defines||{},{["WDEV_"+B.toUpperCase()]:""});y.updateMatrixWorld(!0),g.uniforms.uSeaWorldInverse={value:y.matrixWorld.clone().invert()},g.polygonOffset=!1,f&&(g.blending=mf,g.blendSrcAlpha=pf,g.blendDstAlpha=hf),g.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${f?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
    uniform mat4 textureMatrix;
    uniform mat4 uSeaWorldInverse;
    uniform vec2 uCamF;
    varying vec4 vUvR;
    varying vec3 vWorld;
    varying vec2 vHorizon, vWaterSlope;
    void main() {
      vUvR = textureMatrix * vec4(position, 1.0);



      vHorizon = (textureMatrix * vec4(mat3(uSeaWorldInverse) * vec3(uCamF.x, 0.0, uCamF.y), 0.0)).yw;
      vec3 normalSh=cross(uShMatrix[0].xyz,uShMatrix[2].xyz);
      vWaterSlope=abs(normalSh.z)>1e-7 ? -normalSh.xy/normalSh.z : vec2(0.);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorld = wp.xyz;
      vShCoord=uShMatrix*wp;
      ${f?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*uo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,g.fragmentShader=`
    ${ao}
    ${f?`#define WATER_GROUND
`+En+tu:""}
    ${Yd}
    ${yu}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${As}
    uniform mat4 uMirrorProjInv;
    uniform vec2 uMirrorRad, uMirrorSize, uSoft;
    uniform vec3 uSun;
    uniform vec4 uGlitter;
    uniform mat4 textureMatrix;
    uniform mat4 uSeaWorldInverse;
    uniform float uTime;
    uniform vec4 uRip[6];
    uniform vec2 uCamF;
    uniform float uVfov;
    uniform float uAway;
    uniform float uCamPitch;
    varying vec4 vUvR;
    varying vec3 vWorld;
    varying vec2 vHorizon, vWaterSlope;
    varying vec4 vWaterShadow;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
    float vnoise(vec2 p){
      vec2 i = floor(p), f = fract(p);
      f = f*f*(3.0-2.0*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
                 mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
    }
    #ifdef WATER_GROUND



    float coastFine(vec2 xz) {
      ivec2 size=textureSize(uGround,0);
      vec2 q=clamp((xz-uGroundBox.xy)/uGroundBox.zw*vec2(size)-.5,vec2(0.),vec2(size-1));
      ivec2 lo=ivec2(q), hi=min(lo+1,size-1);
      vec2 u=fract(q);
      float a=mix(texelFetch(uGround,lo,0).a,texelFetch(uGround,ivec2(hi.x,lo.y),0).a,u.x);
      float b=mix(texelFetch(uGround,ivec2(lo.x,hi.y),0).a,texelFetch(uGround,hi,0).a,u.x);
      return (mix(a,b,u.y)-.5)*16.;
    }
    #endif










    vec3 lin2srgb(vec3 c){ c = max(c, 0.0); return mix(pow(c, vec3(1.0/2.4))*1.055 - 0.055, c*12.92, vec3(lessThanEqual(c, vec3(0.0031308)))); }
    vec3 srgb2lin(vec3 c){ c = max(c, 0.0); return mix(pow((c + 0.055)/1.055, vec3(2.4)), c/12.92, vec3(lessThanEqual(c, vec3(0.04045)))); }
    ${gd}
    void main() {


      float rise=vWorld.y-.02, hullShade, hullWet;
      bool inBoat = insideBoat(vWorld,hullShade,hullWet);


      vec2 fromPier=vWorld.xz-pierCentre;
      float moored=1.-smoothstep(5.5,8.,length(fromPier)), offing=length(fromPier), chop=.5, fray=0.;
      offing=(1.-smoothstep(45.,80.,offing))*smoothstep(.766,.906,dot(fromPier,vec2(.139,-.990))/max(offing,1.));
      float d = length(vWorld.xz - vec2(14.5, 0.0));















      vec2 wd = normalize(vec2(0.92, 0.39));
      vec2 rel = vWorld.xz - vec2(14.5, 0.0);
      float across = dot(rel, wd);
      float depth  = dot(rel, vec2(-wd.y, wd.x));



      depth += (vnoise(vec2(across*0.025, depth*0.06) + 2.1) - 0.5) * 6.0;







      vec3 toP = vWorld - cameraPosition;
      float ang = degrees(atan(max(-toP.y, 0.0), max(length(toP.xz), 1.0)));

      float acrossPx = max(fwidth(across), 1e-5);
      float depthPx  = max(fwidth(depth), 1e-5);
      float planePx  = max(max(fwidth(vWorld.x), fwidth(vWorld.z)), 1e-5);

      #define VIS(period, px) smoothstep(6.0, 12.0, (period) / (px))
      const vec2 bandFreq = vec2(0.045, 0.28);
      const vec2 wobFreq  = vec2(0.055, 0.22);
      const float f2 = 1.1;


      vec3 base = mix(vec3(0.307,0.429,0.493), vec3(0.576,0.530,0.490),
                      smoothstep(0.0, 900.0, d));



      float v1 = VIS(4.5, depthPx), v2 = VIS(1.1, depthPx), v3 = VIS(0.6, depthPx);
      float resolved = smoothstep(1.6,4.5,1.72/depthPx);
      float rowWeight = smoothstep(1.8,4.3,.96/depthPx);
      float bandWeight = VIS(3.6,depthPx), foldWeight = VIS(.34,planePx);
      bool drawRow = rowWeight>0. || (ang>9. && foldWeight>0.);
      bool drawStroke = drawRow || resolved>0. || bandWeight>0.;
      float n1=.5, n2=.5, n3=.5;
      if (drawStroke || v1>0.) n1 = vnoise(vec2(across*wobFreq.x, depth*wobFreq.y) + uTime*0.10);
      #ifndef CHEAP_WATER
      if (drawRow || v2>0.) n2 = vnoise(vec2(across*0.120, depth*0.90) - uTime*0.14);
      if (v3>0.) n3 = vnoise(vec2(across*0.90, depth*1.60) + vec2(uTime*0.90, uTime*0.25));
      #endif






      float vr1 = VIS(2.5, depthPx), vr2 = VIS(0.9, planePx);
      float nearW = 1.0 - smoothstep(120.0, 700.0, d);
      float r1=.5, r2=.5;
      #ifndef CHEAP_WATER
      if (vr1>0. && nearW>0.) r1 = vnoise(vec2(across * 0.12, depth * 0.40) + vec2(uTime * 0.30, 0.0));
      if (vr2>0. && nearW>0.) r2 = vnoise(vWorld.xz * 1.10 - wd * uTime * 0.70 + 7.0);
      #endif


      float ripple = ((r1 - 0.5) * 0.03 * vr1 + (r2 - 0.5) * 0.03 * vr2) * nearW;




      vec2 wob = vec2((n1-0.5)*0.005*v1 + (r2-0.5)*0.003*vr2*nearW + (n3-0.5)*0.0035*v3,
                      (n1-0.5)*0.011*v1 + (n2-0.5)*0.005*v2 + (r1-0.5)*0.006*vr1*nearW + (n3-0.5)*0.006*v3);


      float sway=-wob.x;
      wob.x+=((n1-.5)*.036*v1+(r1-.5)*.014*vr1)*(1.-smoothstep(60.,105.,length(cameraPosition.xz-vec2(14.5,0.))));
      sway+=wob.x; offing*=1.-smoothstep(60.,105.,length(cameraPosition.xz-vec2(14.5,0.)));


      vec3 reflected=normalize(vec3(toP.x,-toP.y,toP.z));
      vec3 cottage=vec3(-1.75,4.,-4.39)-vWorld;
      vec3 miss=(cottage-reflected*max(0.,dot(reflected,cottage)))/vec3(8.5,5.,8.5);
      float shelter=1.-smoothstep(.6,2.8,dot(miss,miss));
      wob*=1.-.63*shelter; sway*=1.-.63*shelter;


      for (int i = 0; i < 6; i++) {
        vec4 rp = uRip[i];
        if (rp.w > 0.) {
          vec2 dv = vWorld.xz - rp.xy;
          float front = .05 + .40 * rp.z, width = .07 + .09 * rp.z;

          float extent=front+5.*width, r2s=dot(dv,dv);
          if (r2s>extent*extent) continue;
          float r=sqrt(r2s), delta=(r-front)/width;
          float env = exp(-delta*delta-rp.z/1.6) / sqrt(max(r, .2));
          float w = sin((r - front) * 38.) * env * rp.w;
          wob += dv / max(r, .01) * w * .012;
          ripple += w * .05;
        }
      }














      #ifdef WDEV_COMP
      float eRad = radians(ang);
      float hEye = max(cameraPosition.y - vWorld.y, 0.05);
      float D = max(length(toP.xz), 0.1);







      float gate = (1.0 - smoothstep(10.0, 22.0, hEye)) * (1.0 - smoothstep(0.14, 0.30, eRad));
      float expand = 6.0 * min(eRad, 0.12) * gate;
      float D2 = hEye / tan(min(eRad * (1.0 + expand), 1.5));
      vec3 P2 = vec3(cameraPosition.x + toP.x * (D2 / D), vWorld.y, cameraPosition.z + toP.z * (D2 / D));
      vec2 islq = (P2.xz - vec2(14.5, 0.0)) / vec2(36.0, 26.0);
      #ifndef WDEV_NOELLIPSE
      P2 = mix(vWorld, P2, smoothstep(1.0, 1.15, length(islq)));
      #endif
      vec4 uv2 = textureMatrix * (uSeaWorldInverse * vec4(P2, 1.0));
      vec2 st2 = uv2.xy / max(uv2.w, 1e-4);
      #else
      vec2 st2 = vUvR.xy / max(vUvR.w, 1e-4);
      #endif





      vec2 st = vec2(clamp(st2.x, 0.002, 0.998), max(st2.y, 0.002)) + wob;



      float yh = vHorizon.x / vHorizon.y;


      float paws = 0.0;
      #ifndef CHEAP_WATER
      float detail = VIS(0.9, depthPx);
      if(detail>0.){
        float band2 = vnoise(vec2(across*.04 - uTime*.038, depth*f2 - uTime*.185) + 5.3);
        paws = smoothstep(0.35, 0.65, band2) * detail;
      }
      #endif
      #ifdef WDEV_NOPAWS
      paws = 0.0;
      #endif
      float sm = 1.0 + 1.2 * paws * (1.-.55*shelter);



      float yTop = yh - 0.0015;

      #ifdef WATER_GROUND


      vec2 beyond = max(abs(vWorld.xz-uGroundBox.xy-.5*uGroundBox.zw)-.5*uGroundBox.zw,0.);
      float extension=length(beyond);
      vec2 coastUV=coastPoint(vWorld.xz);
      float shoreD=(groundMask(coastUV).a-.5)*16. + extension;
      if (shoreD<4.8 && shoreD>-.8 && ang>1.8) {
        float nearCoast=(1.-smoothstep(3.,4.8,shoreD))*smoothstep(-.8,-.5,shoreD);
        shoreD=mix(shoreD,coastFine(coastUV)+extension,nearCoast*smoothstep(1.8,5.,ang));
      }


      shoreD+=rise*(28.8-550.*rise)-.048;
      float coast=max(shoreD,0.);
      #endif
      #ifdef LOOK_ROWS











      float crest = 0.0, trough = 0.0, lip = 0.0;
      float wv = (1.0 - smoothstep(6.0, 30.0, ang));
      {
        vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
        float hk = atan(fwd.z, fwd.x) / 0.39269908;
        float k0 = floor(hk), tk = smoothstep(0.25, 0.75, fract(hk));



        vec2 drift = (.52*wd + .76*vec2(-wd.y,wd.x))*uTime;
        for (int f = 0; f < 2; f++) {
          float wf = f == 0 ? 1.0 - tk : tk;
          if (wf <= 0.0) continue;
          float a = (k0 + float(f)) * 0.39269908;
          float kf = mod(k0 + float(f), 8.0);
          vec2 nn = vec2(cos(a), sin(a));
          vec2 tangent = vec2(-nn.y, nn.x);
          vec2 rest = vec2(dot(rel,nn),dot(rel,tangent));
          vec2 flow = vec2(dot(drift,nn),dot(drift,tangent));
          float dPx = max(fwidth(rest.x), 1e-5);

          if (moored > 0.) { vec2 u = rest - .3*flow; float seen = smoothstep(1.5, 4., .67/dPx), fine = smoothstep(2.5, 5., .20/dPx);
            chop += wf*seen*(mix(vnoise(vec2(u.y*.45, u.x*1.5)+3.1), vnoise(vec2(u.y*.62, u.x*4.4)+8.7), fine) - .5); }
          if (wv<=0.) continue;
          float c = 0.0, tr = 0.0, edge = 0.0;
          for (int o = 0; o < 4; o++) {
            float P = 0.50 * pow(3.55, float(o));
            float v = smoothstep(4.8, 8.4, P / dPx) * (1.0 - smoothstep(26.0, 65.0, P / dPx));
            if (v <= 0.0) continue;
            vec2 sd = vec2(9.3 + 3.1 * float(o) + 17.0 * kf, 4.7 * float(o) + 1.3 * kf);



            float rootP = sqrt(P);
            float Lr = 4.6 * rootP;
            vec2 p = rest - flow * (.18 * rootP);
            if (offing > 0.) fray += (.55*vnoise(vec2(p.y/(2.6*Lr), 2.3*p.x/P) + sd) + .45*vnoise(vec2(p.y/(1.7*Lr), 6.1*p.x/P) + sd.yx) - .5) * v * wf;



            float bend = vnoise(vec2((rest.y+p.y)/(4.2*Lr), (rest.x+p.x)/(6.*P)) + sd) - .5;
            float y = p.x/P + .57*bend;
            float row = floor(y), fy = fract(y);
            float hr = hash(vec2(row, sd.x));
            float L = Lr * (0.4 + 1.6 * hr);
            float xs = p.y/L + 7.13*hr + .18*bend, fx = fract(xs);
            vec2 id = vec2(floor(xs), row);
            float hc = hash(id + sd), ht = hash(id.yx + sd.yx + 3.7);
            float taper = smoothstep(0.0, 0.22, fx) * (1.0 - smoothstep(0.62, 1.0, fx));
            float head = smoothstep(.08,.55,hc)*taper*smoothstep(.02,.14,fy)*v;
            c += head * (1. - smoothstep(.26,.40,fy));


            edge += head*(1.-smoothstep(.14,.23,fy))*smoothstep(.43,.91,ht)
                  * smoothstep(9.,17.,P/dPx);
            tr += smoothstep(0.15, 0.65, ht) * taper * smoothstep(0.54, 0.64, fy) * (1.0 - smoothstep(0.76, 0.90, fy)) * v;
          }
          lip += min(1.,edge)*wf;
          crest += clamp(c, 0.0, 1.0) * wf; trough += clamp(tr, 0.0, 1.0) * wf;
        }
      }
      if (wv>0.) wv *= mix(0.63, 1.0, smoothstep(0.30, 0.70, vnoise(rel / 34.0 + 2.9)));
      #ifdef WATER_GROUND
      wv *= mix(0.25, 1.0, smoothstep(0.5, 7.0, coast));
      #endif
      crest *= wv; trough *= wv; lip *= wv;
      float by = moored*smoothstep(5., 11., ang);
      st.y -= 0.024 * crest * (1.-.8*shelter) * (1.-by); sm *= 1.-by;
      #endif

      vec3 heave = vec3(0.), back_ = vec3(.735,.800,.820);
      if (uSwell.x > 0.) {
        #ifdef WATER_GROUND
        heave = swellAt(vWorld.xz, coast, planePx);
        #endif
        st.y = clamp(st.y - .020*heave.x*smoothstep(.3,4.,ang), .002, max(yTop, .002));
      }






      float ashore = 1.0 - smoothstep(60.0, 105.0, length(cameraPosition.xz - vec2(14.5, 0.0)));
      float lod = 0.0, vs = 0.0;



      float solid = 0.0, z0 = 0.0, near_ = 0.0, tall = 0.0; vec2 own = vec2(0.);
      if (max(moored, offing) > 0.) {


        vec2 at0 = vec2(st.x, min(st.y, yTop)), at1 = at0 + vec2(moored*((chop-.5)*.0065 - sway), 0.), at2 = at0 + vec2(.11*offing*fray, 0.);
        if (moored > 0.) {



          own = vec2(at1.x, min(at1.y + by*(chop-.5)*.009, yTop)); vec2 wide = uMirrorRad*uMirrorSize, in_ = vec2(0.); wide *= 2.9/sqrt(wide.x*wide.y);
          vec4 ray = uMirrorProjInv * vec4(own*2. - 1., -1., 1.), deeper = 2.*uMirrorProjInv[2];
          ivec2 last = ivec2(uMirrorSize) - 1; float reach = length(toP), fall = max(-toP.y, 0.)/reach, n = 12.;
          for (int i = 0; i < 12; i++) {
            if (i == 5 && (near_ < .01 || near_ > 4.99)) { n = 5.; break; }
            float j = float(11 - i), a = .7 + j*2.39996323; vec2 off = wide*sqrt((j + .5)/12.)*vec2(cos(a), sin(a));
            float z = texelFetch(tMirrorDepth, clamp(ivec2(own*uMirrorSize + off), ivec2(0), last), 0).r;
            if (z > .99999) continue;
            vec4 q = ray + deeper*z; float far_ = max(length(q.xyz/q.w) - reach, 0.), w = 1. - smoothstep(2., 13., far_);
            near_ += w; tall += w*far_*fall; in_ += w*off;
          }
          own += 1.3*in_/max(near_, 1e-4)/uMirrorSize; tall /= max(near_, 1e-4); near_ /= n;
        }
        bool close0 = texture2D(tMirrorDepth, at0).r < .99999, close2 = texture2D(tMirrorDepth, at2).r < .99999;
        st.x = close0 || near_ > 0. ? at1.x : close2 ? at0.x : at2.x;
      }
      #ifndef WDEV_NOSOFT
      {
        vec2 sd = vec2(st.x, min(st.y, yTop));
        float z = texture2D(tMirrorDepth, sd).r; z0 = z;


        float drawn = .10*(crest - .8*trough + .7*(n1 - .5)*v1)*(1. - offing)*ashore;
        if (z > .99999 && moored <= 0. && abs(drawn) > .0015) { vec2 to_ = vec2(clamp(sd.x + drawn, .002, .998), sd.y); if (texture2D(tMirrorDepth, to_).r > .99999) st.x = to_.x; }
        vec4 pv = uMirrorProjInv * vec4(sd * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
        float dW = length(toP);
        float dObj = z > 0.99999 ? 1e6 : max(length(pv.xyz / pv.w), dW);
        float th = uSoft.x * (1.0 - dW / dObj);
        float room = max(yTop - sd.y, 0.0);
        lod = log2(clamp(th * uMirrorRad.x * uMirrorSize.x, 1.0, max(room * uMirrorSize.y, 1.0)));
        vs = min(th * uMirrorRad.y * uSoft.y, room);
        if (ang > 5.0 && moored < 1.) {


          vec3 zs = vec3(texture2D(tMirrorDepth, vec2(st.x, min(st.y - 0.5 * vs, yTop))).r,
                         texture2D(tMirrorDepth, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop))).r,
                         texture2D(tMirrorDepth, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop))).r);
          float close = 1.0 - smoothstep(2.0, 13.0, dObj - dW);
          solid = dot(vec3(lessThan(zs, vec3(0.99999))), vec3(0.5, 0.3, 0.2)) * close * smoothstep(5.0, 11.0, ang);
        }
        solid *= 1. - moored;
      }
      #endif

      vec3 lake_ = vec3(0.), thing = vec3(0.); float solid0 = solid;
      for (int look = 0; look < 2; look++) {
      if (look > 0) { if (near_ <= 0.) break; st = own; sm = 0.; lod = near_ > .99 ? 1.2 : 0.; vs = 2.*lod/uMirrorSize.y; solid = 1.; }
      vec3 refl = textureLod(tDiffuse, vec2(st.x, min(st.y - 0.5 * vs, yTop)), lod).rgb * 0.5;
      refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop)), lod).rgb * 0.3;
      refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop)), lod).rgb * 0.2;
      refl = lin2srgb(refl);
      float rl = dot(refl, vec3(0.299,0.587,0.114));
      refl = mix(vec3(rl), refl, 0.84) * vec3(0.94, 0.97, 1.02);






      refl *= mix(mix(0.85, 0.72, smoothstep(1.0, 5.0, ang)), 0.90, solid);
      float rl2 = dot(refl, vec3(0.299,0.587,0.114));
      refl += max(mix(0.28, 0.19, solid) - rl2, 0.0);
      if (look > 0) thing = refl; else lake_ = refl;
      }
      vec3 refl = lake_; solid = solid0;



      float peach = 0.0;
      #if defined(LOOK_ROWS) && !defined(WDEV_NOSOFT)
      float cloudStrokes = 1.0;
      float laid = cloudStrokes * ashore * smoothstep(0.99995, 0.99999, z0) * (1.0 - smoothstep(16.0, 34.0, ang));
      if (laid > 0.0) {
        float lit = refl.r - refl.b + 0.6 * (dot(refl, vec3(0.299,0.587,0.114)) - 0.42);
        peach = laid * smoothstep(0.02, 0.20, lit + 0.24 * crest - 0.26 * trough + 0.30 * (n1 - 0.5) * v1)
              * mix(0.42, 1.0, clamp(1.7 * crest, 0.0, 1.0)) * (0.82 - 0.45 * smoothstep(4.0, 20.0, ang));
        refl = mix(refl, mix(vec3(0.27,0.43,0.52), vec3(0.86,0.665,0.560), peach), 0.85 * laid);
      }
      #endif







      float kAng = mix(0.92, 0.39, smoothstep(0.45, 5.0, ang)) * mix(1.0, 0.55, smoothstep(6.0, 30.0, ang));





      float k = kAng * (0.88 + 0.10 * paws)
              * (1.0 - 0.5 * smoothstep(1200.0, 2500.0, d));
      k = mix(k, 0.60, solid);








      float shoreM = 12.0, litSun = 1.0;
      #if defined(LOOK_SHALLOWS) && defined(WATER_GROUND)
      shoreM = coast;
      #endif
      #ifdef LOOK_SHADE
      if (uShOn > 0.5) {
        vec3 c = vShCoord.xyz / vShCoord.w;
        if (c.x > vWaterShadow.x && c.x < vWaterShadow.z && c.y > vWaterShadow.y && c.y < vWaterShadow.w && c.z > 0.0 && c.z < 1.0) {
          const float BOX = ${(2*uo.half).toFixed(1)};
          float rM = mix(0.06, 1.3, smoothstep(0.4, 9.0, shoreM));
          vec2 bend = (vec2(vnoise(vWorld.xz * 0.8 + uTime * 0.30), vnoise(vWorld.zx * 0.8 - uTime * 0.26 + 5.1)) - 0.5) * (0.24 / BOX);
          vec2 stray = shadeWander(vWorld.xz); bend += stray.x * uShMatrix[0].xy + stray.y * uShMatrix[2].xy;


          bool still = uShLite > 0.5; float a0 = still ? 0.7 : 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

          float sure = sceneSureWide(c, c.xy + bend, 0.98 * rM / BOX + 1. / uShSize.x);
          int n = 12; float sum = 0.0;
          if (sure < 0.0) for (int i = 0; i < 12; i++) {
            if (still && i == 5 && (sum < 0.02 || sum > 4.98)) { n = 5; break; }
            float at = still ? float(11 - i) : float(i), r = sqrt((at + 0.5) / 12.0), a = a0 + at * 2.39996323;
            sum += sceneBilinear(c.xy + bend + (rM / BOX) * r * vec2(cos(a), sin(a)), c, vWaterSlope, 1.0);
          }
          else { n = 1; sum = sure; }
          litSun = sum / float(n);
        }
      }




      float bodyLit = mix(litSun, 1.0, 0.65 * smoothstep(3.0, 20.0, shoreM));


      float skyFill=.76*smoothstep(4.5,11.,ang)*smoothstep(1.8,10.,shoreM);
      bodyLit=mix(bodyLit,1.,skyFill);
      base *= mix(mix(vec3(0.50, 0.57, 0.72), vec3(1.0), bodyLit), vec3(1.0), 1.0 - smoothstep(1.0, 4.5, ang));
      #endif
      vec3 col = mix(base, refl, k);


      float run=across-.74*uTime;
      float grain=.5;
      if(ang>2.5 && planePx<.15) {
        float resolvedGrain=smoothstep(2.5,6.,ang)*(1.-smoothstep(.06,.15,planePx));
        grain+=resolvedGrain*(vnoise(vec2(run*1.77,depth*2.75-uTime*.5)+21.6)-.5);
      }
      float transmission=0.;
      #if defined(LOOK_SHALLOWS) && defined(WATER_GROUND)
      vec2 floorX=dFdx(vWorld.xz), floorY=dFdy(vWorld.xz);
      if (coast < 7.8 && shoreD > -.62) {



        float wob2 = 0.8 * (vnoise(vWorld.xz * 0.6 + vec2(.17,-.13)*uTime) - 0.5);
        float tide = smoothstep(-.62,-.012,shoreD);
        float shallow = (1. - smoothstep(1.0,6.2,coast+1.9*wob2)) * tide;

        vec3 V0=normalize(vWorld-cameraPosition);
        vec2 slant=V0.xz/max(-V0.y,.30)*.55;
        vec2 bent=vec2(vnoise(vWorld.xz*2.3+uTime*.41),vnoise(vWorld.zx*2.3-uTime*.37+4.7))-.5;
        vec3 sandW=lakeBed(vWorld.xz,.045+.17*max(coast,0.)+.016*coast*coast,slant,litSun,uTime,bent,floorX,floorY);
        float see = smoothstep(2.5, 14.0, ang);
        col = mix(col, sandW, .88 * shallow * see);


        float lap=1.-smoothstep(0.,.19,abs(shoreD+.16*wob2));
        float bend=.82*sin(.74*vWorld.x-.57*vWorld.z);
        float swash=sin(shoreD*5.8+1.53*uTime+.52+bend+1.62*wob2+1.28*(grain-.5));


        float fringe=shoreD+.13*(grain-.5)+.12*wob2+.027*swash;
        transmission=.92*tide*(1.-smoothstep(.035,.395,fringe))
                   *smoothstep(1.,8.,ang)*VIS(1.2,planePx);
        float lace=smoothstep(.78,.997,swash)*smoothstep(-.19,.26,wob2+.52*(grain-.5))
                  *(1.-smoothstep(.32,2.3,coast))*VIS(.65,planePx)*see;
        float film=lap*smoothstep(.26,.86,grain+.38*wob2+.22*swash);

        if (uSwell.x>0.) { float edge_=smoothstep(-.16,.02,shoreD)*(1.-smoothstep(.02,.40,shoreD+.12*wob2))*(.35+.65*smoothstep(.34,.70,grain+.35*wob2)); col=mix(col,back_*mix(.86,1.,litSun),.62*uSwell.x*uSwell.z*edge_); transmission*=1.-.6*uSwell.x*uSwell.z*edge_; }
        col=mix(col,vec3(.79,.79,.73)*mix(vec3(.47,.53,.62),vec3(1.),litSun),tide*(film*.22*(.2+.8*see)+lace*.20)*mix(.45,1.,litSun));
      }
      #endif


      if (near_ > 0.) {

        vec2 at_ = vec2(across*4.6 - .05*uTime, depth*17. + 1.6*vnoise(vec2(across*3.7, depth*2.1)));
        float torn = .8*vnoise(at_) + .2*vnoise(at_*vec2(2.7, 2.1) + 7.), edge_ = max(.11, 9.*fwidth(depth)), high = smoothstep(.0, .42, tall), cut_ = mix(-.02, .74, high);
        torn = smoothstep(cut_ - edge_, cut_ + edge_, torn);
        col = mix(col, mix(thing*mix(.96, .74, smoothstep(.42, .78, dot(thing, vec3(.3,.59,.11)))), base, .14), near_*by*mix(.86, .58, high)*mix(mix(.70, .06, high), 1., torn));
      }


      float crossWind = abs(dot(normalize(toP.xz + 1e-5), wd));
      float strokeWeight = smoothstep(1.4, 4.0, ang) * (1.0 - smoothstep(14.0, 28.0, ang))
                         * (1.0 - smoothstep(0.55, 0.95, crossWind)) * nearW;


      float swell = depth - .237*uTime + .46*(n1-.5);
      float stroke=.5;
      if(drawStroke) stroke = vnoise(vec2(run*.08, swell*.58) + 19.7);
      ripple += (stroke - 0.5) * 0.17 * resolved * strokeWeight;


      float row=.5;
      if(drawRow) row = vnoise(vec2(run*.21 + n1*.24, depth*1.05 + n2*.35 - uTime*.32) + 12.1);
      float warmCrest = smoothstep(.46,.81,row) * smoothstep(.28,.74,stroke);
      float glaze = strokeWeight * rowWeight;
      col += glaze * (vec3(.078,.050,.024)*warmCrest - vec3(.029,.018,.004)*(1.-row));
      ripple += (row-.5)*.15*glaze;



      if(ang>9. && foldWeight>0.) {
        float nearRipple=smoothstep(9.,30.,ang)*foldWeight*nearW;
        nearRipple*=1.-.70*smoothstep(.66,.97,crossWind);
        float fold=sin(17.4*(depth-.17*uTime) + 4.5*row + 3.7*stroke + 4.4*(grain-.5));
        float sheen=smoothstep(.32,.86,grain)*smoothstep(.63,.98,fold);
        col+=nearRipple*(vec3(.032,.042,.048)*sheen + (grain-.55)*.022);
        ripple+=nearRipple*.029*fold*(.22+.78*grain);
      }
      col *= 1.0 + ripple;





      float glowW = 0.95 * smoothstep(0.42, 0.62, ang) * exp(-max(ang - 0.62, 0.0) / 1.9);
      vec3 glow = mix(vec3(0.680, 0.620, 0.550), refl, 0.25);
      col = mix(col, glow, glowW);



      vec2 current = vec2(across-.46*uTime, swell+.33*(stroke-.5));
      float band=.5;
      if(bandWeight>0.) band = vnoise(current*bandFreq + 3.7);


      float wash = (band-.5)*bandWeight*smoothstep(.9,3.6,ang)*nearW;
      col += vec3(.058,.051,.037)*wash;
      float streak = smoothstep(0.62, 0.86, band) * bandWeight;
      #ifdef LOOK_ROWS
      { vec3 fw = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
        streak *= 1.0 - 0.8 * smoothstep(0.55, 0.92, abs(dot(normalize(fw.xz + 1e-5), wd))); }
      #endif
      col = mix(col, vec3(0.816,0.792,0.741), streak*0.037*(1.0-smoothstep(200.0,900.0,d)));



      #ifndef CHEAP_WATER
      if (d<250.) {
        float mottle = (vnoise(vWorld.xz*2.1 - wd*uTime*.47 + 11.0) - 0.5) * (1.0 - smoothstep(80.0, 250.0, d));
        col *= 1.0 + mottle*0.04;
      }
      #endif

      vec3 meltTo = vec3(0.600,0.570,0.540);



      if (ashore > 0.0) {
        float open = ashore * smoothstep(6.0, 95.0, d) * (1.0 - smoothstep(6.0, 16.0, ang));
        float wash1 = vnoise(vWorld.xz * vec2(0.0062, 0.0088) - wd * uTime * 0.004 + 5.3), wash2 = vnoise(vWorld.xz * vec2(0.019, 0.027) - wd * uTime * 0.011 + 1.9);
        float lay = (wash1 - 0.5) * VIS(150.0, depthPx) + (wash2 - 0.5) * 0.7 * VIS(48.0, depthPx);
        vec3 lake = mix(vec3(0.236,0.424,0.556), vec3(0.398,0.572,0.690), clamp(0.20 + 0.55 * smoothstep(250.0, 2200.0, d) + 0.75 * lay, 0.0, 1.0));
        col = mix(col, lake * (0.55 + 0.45 * dot(col, vec3(0.299,0.587,0.114)) / 0.47), 0.72 * open * (1.0 - 0.75 * peach));
        meltTo = mix(meltTo, vec3(0.478,0.610,0.692), 0.85 * ashore);
      }
      if (uSwell.x > 0.) {
        col = mix(col, back_, .46*heave.y*mix(.70,1.,litSun)) * (1. - .19*heave.z);
      }
      col = mix(col, meltTo, smoothstep(1400.0, 2500.0, d));
      #ifdef LOOK_SHADE

      { float graze = 1.0 - smoothstep(1.0, 4.5, ang);
        col *= mix(mix(vec3(1.0), vec3(0.80, 0.86, 0.94), graze), vec3(1.0), litSun); }
      #else
      litSun = meadowShadowFast();
      col*=mix(.96,1.,litSun);
      #endif
      #ifndef WDEV_NOGLITTER








      {
        vec2 gn = normalize(uSun.xz + vec2(1e-6, 0.0)), rx = dFdx(rel), ry = dFdy(rel);
        vec2 g = vec2(dot(rel, vec2(-gn.y, gn.x)), dot(rel, gn));
        vec2 gPx = max(vec2(length(rx), length(ry)), vec2(1e-5));
        vec3 V = normalize(cameraPosition - vWorld), Ls = normalize(uSun);
        vec3 H = normalize(V + Ls);
        vec2 sl = H.xz / max(H.y, 1e-3);
        float pr = exp(-dot(sl, sl) / (2.0 * uGlitter.x * uGlitter.x)) * smoothstep(0.0, 0.08, Ls.y)
                 * litSun * (1.0 - smoothstep(1200.0, 2400.0, d));
        float glint = 0.0;
        if (pr > 0.002) {
          float large = max(1.0, 0.00055 * length(cameraPosition - vWorld) / gPx.x);
          vec2 lv = log2(gPx * large * vec2(20.0, 5.0)), cs = exp2(ceil(lv)), seam = smoothstep(0.0, 0.07, fract(lv)) * smoothstep(1.0, 0.93, fract(lv));
          vec2 q = g / cs; float shift = hash(vec2(floor(q.y), cs.y)); q.x += shift;
          vec2 id = floor(q) + vec2(0.0, 0.37 * log2(cs.y)), fr = fract(q) - 0.5;
          float h1 = hash(id + 1.7), h2 = hash(id.yx + 5.1), h3 = hash(id * 1.31 + 9.3), h4 = hash(id * 0.71 + 23.1);
          float row = smoothstep(0.30, 0.72, vnoise(vec2(id.x * 0.21, id.y * 0.43 + uTime * 0.05)));
          float ph = fract(uTime * (0.45 + 0.55 * h2) + h3), flash = smoothstep(0.0, 0.16, ph) * (1.0 - smoothstep(0.30, 0.56, ph));
          vec2 dc = fr - (vec2(h2, h3) - 0.5) * vec2(0.16, 0.45);
          float along = min(1.0, abs(dc.x) / mix(0.20, 0.42, h4)), thick = mix(0.10, 0.24, h4) * (1.0 - along * along);
          float dab = clamp((thick - abs(dc.y)) * cs.y / gPx.y + 0.5, 0.0, 1.0) * step(along, 0.999);
          vec2 mid = (floor(q) + 0.5 - vec2(shift, 0.0)) * cs, at = vec2(-gn.y, gn.x) * mid.x + gn * mid.y + vec2(14.5, 0.0);
          vec3 Hm = normalize(normalize(cameraPosition - vec3(at.x, vWorld.y, at.y)) + Ls);
          float likely = exp(-dot(Hm.xz, Hm.xz) / max(Hm.y * Hm.y, 1e-6) / (2.0 * uGlitter.x * uGlitter.x)) * litSun;
          glint = step(h1, likely * uGlitter.y * mix(0.25, 1.5, row)) * flash * dab * mix(0.45, 1.0, h2) * seam.x * seam.y * smoothstep(0.8, 1.9, ang);
        }
        col = mix(col, vec3(1.0, 0.93, 0.76), uGlitter.z * pr + uGlitter.w * glint);
      }
      #endif
      col*=(1.-vec3(.31,.245,.17)*pierContact(vWorld.xz))*(1.-vec3(.28,.24,.18)*pierHollow(vWorld.xz));
      #ifdef LOOK_ROWS


      float gold=smoothstep(-.06,.15,refl.r-refl.b);
      col*=1.-vec3(.161,.134,.102)*trough;
      float lightEdge = smoothstep(2.6,8.,ang) * (1.-.75*shelter);
      col+=mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)
          * (.58*crest + lightEdge*(.21*crest+1.25*lip));
      #endif
      if (inBoat) discard;
      col*=(1.-vec3(.25,.18,.12)*hullShade)*(1.-vec3(.68,.60,.50)*hullWet);
      gl_FragColor = vec4(srgb2lin(col), (1.-transmission)*(1.-uAway*(1.-smoothstep(14.,30.,length(toP.xz)))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let B=y.onBeforeRender,D=new Ot,L=new Ee,C=[],P=y.userData.mirrored={seen:!0};y.drawMirror=function(...Y){if(l.noMirror)return;let j=l.mirrorHoldMode!=="texture";y.holdAll=T&&j,y.holdDirection=l.mirrorHoldMode==="direction",y.holdTexture=T&&!j,T||y.userData.mirror.shape();let $=()=>{B.apply(this,Y);let J=y.camera.projectionMatrix.elements;g.uniforms.uMirrorRad.value.set(J[0]/2,J[5]/2),g.uniforms.uMirrorSize.value.set(_.width,_.height)};if(T){(!y.holdAll||y.holdDirection)&&$();return}H.copy(t.matrixWorld),N.copy(t.projectionMatrix),z=performance.now(),b&&b.mirror(),c.value=1;let ne=s.lite.value;ne&&l.mirrorPlain!==!1&&(s.lite.value=2);let X=d.value;l.mirrorKeep===void 0&&(d.value=Dv(f,t.position,X,n));let oe=l.mirrorKeep===void 0?Hv(f,t.position):0;x(t,d.value,u.value>=.5,l.lodRangeOff,!0,oe),E&&E.mirror();for(let J of v)C.push(J.visible),J.visible=!1;try{$()}finally{c.value=0,s.lite.value=ne,d.value=X;for(let J=v.length-1;J>=0;J--)v[J].visible=C.pop();E&&E.main(),b&&b.main(),x(t,1,u.value>=.5,l.lodRangeOff)}};let q=o.onAfterShadows;o.onAfterShadows=function(Y,j,$){q&&q.apply(this,arguments),!($!==t||!y.visible)&&(L.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),D.setFromProjectionMatrix(L),(!y.frustumCulled||D.intersectsObject(y))&&(!p||(P.seen=p($)))&&y.drawMirror(Y,j,$))},y.onBeforeRender=function(Y,j,$){$===t&&h.begin(performance.now())},y.onAfterRender=function(Y,j,$){$===t&&h.end()}}y.renderOrder=1,o.add(y);let k=new K,T=!1,H=new Ee,N=new Ee,A=()=>l.mirrorHold!==void 0&&l.mirrorHold!==null?!!l.mirrorHold:(l.mirrorHalf!==void 0?l.mirrorHalf:n)&&!l.mirrorEveryFrame&&!!(w?w():(W++&1)===1),W=0;function R(B,D,L=!1,C=null){let P=C?Math.hypot(B.position.x-C.x,B.position.z-C.z):1/0,q=L?0:_o.smoothstep(P,3.2,6.4);D.value=y.position.y=.02+q*(xu(g.uniforms.uTime.value)-.02)+M.tick(g.uniforms.uTime.value),y.updateMatrixWorld(),g.uniforms.uSeaWorldInverse.value.copy(y.matrixWorld).invert(),B.updateWorldMatrix(!0,!1);let Y=H.equals(B.matrixWorld)&&N.equals(B.projectionMatrix),j=h.update(Y),$=performance.now()-z;l.mirrorHold!=null||l.mirrorEveryFrame||l.mirrorHalf===!1?T=A()&&(l.mirrorHold!=null||Y):T=Wv(Y,j,$,n,A()),!(T&&l.mirrorHoldMode!=="texture")&&(B.getWorldDirection(k),y.material.uniforms.uCamPitch.value=Math.min(Math.max(-k.y,0),1),y.material.uniforms.uVfov.value=_o.degToRad(B.fov),k.y=0,k.lengthSq()>1e-6&&(k.normalize(),y.material.uniforms.uCamF.value.set(k.x,k.z)))}return{mesh:y,updateCamera:R,ripples:S,swell:M}}function O4({polygon:e,center:t}){return e.map(([o,n],a)=>{let[s,r]=e[(a+1)%e.length],i=Math.hypot(s-o,r-n);if(!i)return[0,0,1];let m=(r-n)/i,f=(o-s)/i;return[m,f,m*(o-t[0])+f*(n-t[1])]})}var j0=.008333333333333333,g1=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Cv(e,t,o,n){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:n}}function Ov(){return{remainder:0,trunk:Cv(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Cv(.56*(.53+.3*g1(t)),.6+.12*g1(t+9),.3136*(.95+.35*g1(t+3)),2.2))}}function Pv(e,t,o,n){let a=Math.hypot(...t),s=e.drag*a/(1+a*a/36),r=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=s*t[i]-r*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(o?.[i]||0),e.v[i]+=e.a[i]*n,e.d[i]+=e.v[i]*n}function Fv(e,t,o,n){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=j0;)Pv(e.trunk,o,null,j0),e.branches.forEach((a,s)=>Pv(a,n[s],e.trunk.a,j0)),e.remainder-=j0}var Ks={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function qv({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new Ae,bbox:null,dynamics:Ov(),uTrunk:{value:new Ae},uBranch:{value:Array.from({length:6},()=>new Ae)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Ae},uWidth:{value:12},init(r){this.bbox?this.bbox.union(r):this.bbox=r.clone(),r=this.bbox,this.base=r.min.y,this.height=r.max.y-r.min.y,this.cx=(r.min.x+r.max.x)/2,this.cz=(r.min.z+r.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(r.max.x-r.min.x,r.max.z-r.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(r){let i=e();i.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let m=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let f=Array.from({length:6},(p,c)=>{let d=c*2.39996323;return i.at(this.cx+Math.cos(d)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(d)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Fv(this.dynamics,r,m,f),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((p,c)=>p.fromArray(this.dynamics.branches[c].d))}},n={centers:{value:Ks.centers.map(r=>new K(r[0],r[1],r[2]))},radii:{value:Ks.radii.map(r=>new K(...r))},right:{value:new K(...Ks.right)},depth:{value:new K(...Ks.depth)}};return{Tree:o,TREE_VOLUME:n,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Iv({scene:e,oilSun:t,plasterLive:o,visibleSunOn:n,shadow:a,knobs:s}){let r=new wn,i={base:new K(-.84,-.242,-.485).normalize(),light:null,t:.5};{let d=new Of("#ffedd2",.55);d.castShadow=!0,d.shadow.mapSize.set(4096,4096);let u=d.shadow.camera;u.left=-uo.half,u.right=uo.half,u.top=uo.half,u.bottom=-uo.half,u.near=uo.near,u.far=uo.far,d.shadow.bias=-8e-5,d.shadow.normalBias=.055;let l=new sa;l.position.set(8,2,0),r.add(l),d.target=l,r.add(d),r.add(new Pf("#f4f2e8","#aeb492",.45)),i.light=d,m(.5)}function m(d){i.t=d;let u=(d-.5)*Math.PI*.85,l=i.base.clone().applyAxisAngle(new K(0,1,0),u);t.value.copy(l).negate(),i.light.position.copy(l.multiplyScalar(-420)).add(i.light.target.position)}function f(d){o.value=d?1:0,n.value=d?1:0,d?e.add(r):e.remove(r)}function p(){if(!i.light)return;let d=s.shadow||4096;if(d!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(d,d),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let u=4096/d;i.light.shadow.bias=-8e-5*u,i.light.shadow.normalBias=.055*u}}function c(){i.light&&(i.light.shadow.map&&(a.map.value=i.light.shadow.map.texture,a.matrix.value.copy(i.light.shadow.matrix),a.size.value.copy(i.light.shadow.mapSize)),a.on.value=r.parent===e&&i.light.shadow.map?a.strength??1:0)}return{SUN:i,sunRig:r,placeSun:m,setLiveLight:f,updateShadowMapSize:p,updateShadowUniforms:c}}var q4=18/36;function K0(e){return 2*Math.atan(q4/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(K0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Gv=-.135;function I4(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(Gv+t*(-.2068-Gv))*o}var G4=.122;function Uv({canvas:e}){let t=new xi(K0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:G4,hold:1};function n(){t.setViewOffset(innerWidth,innerHeight,I4(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}n();let a=new K(3,4.45,120),s=new K(8,4.45,0);t.position.copy(a);let r=null,i=null,m={target:s.clone(),update(){r?.update()},getDistance:()=>t.position.distanceTo(m.target)};e.style.touchAction="none";let f=()=>i||=import("./OrbitControls-CBRGK2CX.js").then(({OrbitControls:w})=>{let b=new w(t,e);b.target=m.target,b.enableDamping=!0,b.dampingFactor=.06,b.minDistance=6,b.maxDistance=320,b.maxPolarAngle=Math.PI*.495,b.enabled=!p.on,r=b}),p=null,c=()=>{};function d(w){p=w.FLY,c=()=>w.syncFromCamera()}function u(w,b,y,g,M,_){return t.position.set(w,b,y),t.lookAt(g,M,_),c(),{eye:t.position.toArray(),yaw:p.yaw,pitch:p.pitch}}function l(w){if(p.on=w==="fly",p.on)m.update(),c(),r&&(r.enabled=!1);else{let y=new K;t.getWorldDirection(y),m.target.copy(t.position).addScaledVector(y,60),t.rotation.z=0,t.fov=p.fov0,n(),r?(r.enabled=!0,r.update()):f().catch(g=>{i=null,console.error("the orbit camera did not load",g)})}let b=document.getElementById("c-cam");b&&b.value!==w&&(b.value=w)}function x(){r&&(r.enabled=!1),t.position.copy(a),m.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=p.fov0=K0(t.aspect),n(),t.updateProjectionMatrix(),p.on=!0,c();let w=document.getElementById("c-cam");w&&(w.value="fly")}let v=1.33;function E(){x(),t.position.lerpVectors(s,a,v),m.target.copy(s)}return{camera:t,controls:m,heroFov:K0,HORIZON:o,applyHorizon:n,HERO_POS:a,HERO_TARGET:s,DEFAULT_PULLBACK:v,LOOKAT:u,setCamMode:l,restoreHero:x,restoreDefault:E,bindFly:d}}var so=.008333333333333333,U4=so*so,y1=Math.exp(-1.1*so),V4=28,Xs=class{constructor({nx:t,ny:o,positions:n,pins:a}){this.nx=t,this.ny=o,this.rest=Float64Array.from(n),this.x=Float64Array.from(n),this.previous=Float64Array.from(n),this.velocity=new Float64Array(n.length),this.inv=new Float64Array(n.length/3).fill(1);for(let f of a)this.inv[f]=0;this.pins=a;let s=[];this.accumulator=0,this.time=0;let r=(f,p,c)=>{let d=Math.hypot(...[0,1,2].map(u=>n[f*3+u]-n[p*3+u]));s.push({a:f,b:p,length:d,compliance:c})};for(let f=0;f<o;f++)for(let p=0;p<t;p++){let c=f*t+p;p+1<t&&r(c,c+1,1e-8),f+1<o&&r(c,c+t,1e-8),p+1<t&&f+1<o&&(r(c,c+t+1,5e-8),r(c+1,c+t,5e-8)),p+2<t&&r(c,c+2,2e-4),f+2<o&&r(c,c+2*t,2e-4)}let i=s.filter(f=>this.inv[f.a]+this.inv[f.b]>0),m=i.length;this.ends=new Int32Array(m*2),this.length=new Float64Array(m),this.alpha=new Float64Array(m),this.lambda=new Float64Array(m),this.share=new Float64Array(m),this.give=new Float64Array(m*2),i.forEach((f,p)=>{this.give[p*2]=this.inv[f.a],this.give[p*2+1]=this.inv[f.b],this.ends[p*2]=f.a*3,this.ends[p*2+1]=f.b*3,this.length[p]=f.length,this.alpha[p]=f.compliance/U4,this.share[p]=1/(this.inv[f.a]+this.inv[f.b]+this.alpha[p])}),this.taut=s.filter(f=>f.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let f=0;f<this.inv.length;f++){let p=a[0],c=1/0;for(let d of a){let u=Math.hypot(...[0,1,2].map(l=>n[f*3+l]-n[d*3+l]));u<c&&(c=u,p=d)}this.tetherPin[f]=p*3,this.tetherLength[f]=c*1.015}}step(t,o,n=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=so;)this.substep(o,n),this.accumulator-=so}substep(t,o){let{x:n,previous:a,velocity:s,inv:r,rest:i,nx:m,ny:f}=this,p=r.length;a.set(n),this.time+=so;let c=this.time*2.6,d=this.time*4.3,u=this.time*7.1;for(let _=0,h=0,z=0;_<p;_++,++z===m&&(z=0,h++)){let S=_*3;if(!r[_]){n[S]=i[S],n[S+1]=i[S+1],n[S+2]=i[S+2],s[S]=s[S+1]=s[S+2]=0;continue}let k=z>0?S-3:S,T=z+1<m?S+3:S,H=h>0?S-3*m:S,N=h+1<f?S+3*m:S,A=a[T]-a[k],W=a[T+1]-a[k+1],R=a[T+2]-a[k+2],B=a[N]-a[H],D=a[N+1]-a[H+1],L=a[N+2]-a[H+2],C=W*L-R*D,P=R*B-A*L,q=A*D-W*B,Y=Math.sqrt(C*C+P*P+q*q)||1;C/=Y,P/=Y,q/=Y;let j=t(a[S],a[S+1],a[S+2]),$=j[0],ne=j[1],X=$-s[S],oe=-s[S+1],J=ne-s[S+2],ae=X*C+oe*P+J*q,ce=Math.sqrt($*$+ne*ne),re=Math.max(0,Math.min(1,(3.5-ce)/1.5)),ee=1+3*re*re*(3-2*re),I=i[S]*.72+i[S+2]*.61,Z=re*Math.min(1.3,ce*1.35)*(.95*Math.sin(c+I+i[S+1]*.65)+.28*Math.sin(d+I*1.7-i[S+1]*1.2)+.95*(h/f)*(h/f)*Math.sin(u-I*9+h*.8)),F=ae+Z,O=Math.max(-28,Math.min(28,1.05*ee*F*Math.abs(F))),U=(.06+.18*Math.min(10,Math.sqrt(X*X+oe*oe+J*J)))*(1+.4*re);s[S]=(s[S]+(O*C+U*(X-ae*C))*so)*y1,s[S+1]=(s[S+1]+(O*P+U*(oe-ae*P)-9.81)*so)*y1,s[S+2]=(s[S+2]+(O*q+U*(J-ae*q))*so)*y1,n[S]+=s[S]*so,n[S+1]+=s[S+1]*so,n[S+2]+=s[S+2]*so}let{ends:l,give:x,length:v,alpha:E,lambda:w,share:b,tetherPin:y,tetherLength:g}=this,M=v.length;w.fill(0);for(let _=0;_<V4;_++){for(let h=0;h<M;h++){let z=l[h*2],S=l[h*2+1],k=n[S]-n[z],T=n[S+1]-n[z+1],H=n[S+2]-n[z+2],N=Math.sqrt(k*k+T*T+H*H)||1e-9,A=(v[h]-N-E[h]*w[h])*b[h];w[h]+=A;let W=A/N,R=x[h*2]*W,B=x[h*2+1]*W;n[z]-=R*k,n[z+1]-=R*T,n[z+2]-=R*H,n[S]+=B*k,n[S+1]+=B*T,n[S+2]+=B*H}for(let h=0;h<p;h++)if(r[h]){let z=h*3,S=y[h],k=g[h],T=n[z]-i[S],H=n[z+1]-i[S+1],N=n[z+2]-i[S+2],A=T*T+H*H+N*N;if(A>k*k){let W=k/Math.sqrt(A);n[z]=i[S]+T*W,n[z+1]=i[S+1]+H*W,n[z+2]=i[S+2]+N*W}n[z+1]<o&&(n[z+1]=o)}}for(let _=0;_<p;_++)if(r[_]){let h=_*3;s[h]=(n[h]-a[h])/so,s[h+1]=(n[h+1]-a[h+1])/so,s[h+2]=(n[h+2]-a[h+2])/so}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(o=>this.x[t.a*3+o]-this.x[t.b*3+o]))/t.length))}};function Vv(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),$4(e)}function $4(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Ee).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new Ze().setFromObject(e)}function $v(e,t){let o=new Map,n=[],a=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[r,i,m]=[t[s]*3,t[s+1]*3,t[s+2]*3],f=(c,d,u)=>e[c+u]-e[d+u],p=[0,1,2].map(c=>{let d=(c+1)%3,u=(c+2)%3;return f(m,i,d)*f(r,i,u)-f(m,i,u)*f(r,i,d)});for(let c of[r,i,m])for(let d=0;d<3;d++)a[c+d]+=p[d]}for(let s=0;s<a.length;s+=3){let r=1/(Math.hypot(a[s],a[s+1],a[s+2])||1);a[s]*=r,a[s+1]*=r,a[s+2]*=r}for(let s=0;s<e.length/3;s++){let r=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),i=o.get(r);if(!i){o.set(r,[[s]]);continue}let m=i.find(([f])=>a[f*3]*a[s*3]+a[f*3+1]*a[s*3+1]+a[f*3+2]*a[s*3+2]>.15);m?m.push(s):i.push([s])}for(let s of o.values())for(let r of s)r.length>1&&n.push(r.length,...r);return Int32Array.from(n)}function jv(e,t){for(let o=0;o<t.length;o+=t[o]+1){let n=0,a=0,s=0,r=o+1+t[o];for(let m=o+1;m<r;m++){let f=t[m]*3;n+=e[f],a+=e[f+1],s+=e[f+2]}let i=1/(Math.sqrt(n*n+a*a+s*s)||1);n*=i,a*=i,s*=i;for(let m=o+1;m<r;m++){let f=t[m]*3;e[f]=n,e[f+1]=a,e[f+2]=s}}}function j4(e){return e.garments.map(({patch:t,binding:o})=>{let n=new Int32Array(o.length),a=new Int32Array(4*n.length),s=new Float64Array(a.length),r=new Float64Array(n.length);for(let i=0;i<n.length;i++){let m=o[i];n[i]=m.id,r[i]=m.blend,a.set(m.keys,i*4),s.set(m.weights,i*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:n,keys:a,weights:s,blend:r}})}var K4=1/30;function Kv(e,t,o=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(n){let a=this.bind(n);for(;!a.next().done;);},async prepare(n,a){let s=this.bind(n),r=performance.now();for(;!s.next().done;)performance.now()-r<4||(await a(),r=performance.now())},*bind(n){let a=n.geometry,s=a.attributes.position,r=Float32Array.from(s.array),i=s.count;n.updateWorldMatrix(!0,!1);for(let A=0;A<i;A++)r[A*3+1]=-s.getZ(A),r[A*3+2]=s.getY(A);let m=n.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),f=new e.Vector3(1,0,0).transformDirection(m),p=new e.Vector3(f.z,0,-f.x),c=A=>.208+.12*A*A,d=new Uint8Array(i),u=Int32Array.from({length:i},(A,W)=>W),l=A=>{for(;u[A]!==A;)u[A]=u[u[A]],A=u[A];return A},x=(A,W)=>{d[A]&&d[W]&&(u[l(A)]=l(W))},v=new Map;for(let A=0;A<i;A++){A%2048||(yield);let W=r[A*3],R=r[A*3+2];if(d[A]=Math.abs(W)<.858&&R<c(W)-.012,!d[A])continue;let B=W>.704?1:0,D=Math.round(W*1e4),L=Math.round(r[A*3+1]*1e4),C=Math.round(R*1e4),P=Math.abs(D)<5e4&&Math.abs(L)<5e4&&Math.abs(C)<5e4?(((D+5e4)*100001+(L+5e4))*100001+(C+5e4))*2+B:`${D},${L},${C},${B}`;v.has(P)?x(A,v.get(P)):v.set(P,A)}let E=a.index?.array||Uint32Array.from({length:i},(A,W)=>W);for(let A=0;A<E.length;A+=3)for(let W=0;W<3;W++){!W&&!(A%6144)&&(yield);let R=E[A+W],B=E[A+(W+1)%3];r[R*3]>.704==r[B*3]>.704&&x(R,B)}let w=new Map;for(let A=0;A<i;A++){if(A%4096||(yield),!d[A])continue;let W=l(A);w.has(W)||w.set(W,[]),w.get(W).push(A)}let b=[...w.values()].filter(A=>A.length>150),y=.004,g=.003,M=new Map,_=new Uint8Array(i),h=(A,W,R)=>Math.abs(A)<5e4&&Math.abs(W)<5e4&&Math.abs(R)<5e4?((A+5e4)*100001+(W+5e4))*100001+(R+5e4):`${A},${W},${R}`,z=0;for(let A=0;A<b.length;A++)for(let W of b[A]){z++%1024||(yield),_[W]=1;let R=h(Math.floor(r[W*3]/y),Math.floor(r[W*3+1]/y),Math.floor(r[W*3+2]/y));M.has(R)||M.set(R,[]),M.get(R).push({id:W,garment:A})}for(let A=0;A<i;A++)if(d[A]&&!_[A]){z++%384||(yield);let W=r[A*3],R=r[A*3+1],B=r[A*3+2],D=Math.floor(W/y),L=Math.floor(R/y),C=Math.floor(B/y),P=-1,q=g*g;for(let Y=-1;Y<=1;Y++)for(let j=-1;j<=1;j++)for(let $=-1;$<=1;$++)for(let ne of M.get(h(D+Y,L+j,C+$))||[]){let X=ne.id*3,oe=W-r[X],J=R-r[X+1],ae=B-r[X+2],ce=oe*oe+J*J+ae*ae;ce<q&&(q=ce,P=ne.garment)}P>=0&&b[P].push(A)}yield,Vv(n),a.computeBoundingSphere(),n.boundingSphere=a.boundingSphere.clone(),n.boundingSphere.radius+=3,n.frustumCulled=!0;let S=new Int8Array(i).fill(-1);b.forEach((A,W)=>{for(let R of A)S[R]=W});let k=this.line=kd(a,A=>S[A]>=0);a.index&&a.setIndex(k.thin(a.index)),this.position=a.attributes.position,this.normal=a.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let T=[];for(let A of b){let W=1/0,R=-1/0,B=1/0;for(let ne of A)W=Math.min(W,r[ne*3]),R=Math.max(R,r[ne*3]),B=Math.min(B,r[ne*3+2]);let D=m.getMaxScaleOnAxis(),L=(R-W)*D,C=Math.max(5,Math.ceil(L/.09)+1),P=Math.max(5,Math.ceil((c((W+R)/2)-B)*D/.09)+1),q=[],Y=new e.Vector3;for(let ne=0;ne<P;ne++)for(let X=0;X<C;X++){let oe=W+(R-W)*X/(C-1),J=ne/(P-1);Y.set(oe,0,c(oe)+(B-c(oe))*J).applyMatrix4(m),q.push(...Y.toArray())}let j=new Xs({nx:C,ny:P,positions:q,pins:[0,C-1]}),$=[];for(let ne of A){z++%1024||(yield);let X=r[ne*3],oe=r[ne*3+2],J=Math.max(0,Math.min(C-1.00001,(X-W)/(R-W)*(C-1))),ae=Math.max(0,Math.min(P-1.00001,(c(X)-oe)/(c(X)-B)*(P-1))),ce=Math.floor(J),re=Math.floor(ae),ee=J-ce,I=ae-re,Z=[re*C+ce,re*C+ce+1,(re+1)*C+ce,(re+1)*C+ce+1],F=[(1-ee)*(1-I),ee*(1-I),(1-ee)*I,ee*I],O=(c(X)-oe)*D,U=Math.min(1,Math.max(0,(O-.03)/.09));$.push({id:ne,keys:Z,weights:F,blend:U})}this.garments.push({patch:j,binding:$,normal:p}),T.push({ids:A,w:(R-W)*D,x:(W+R)/2,at:ne=>[(r[ne*3]-W)*D,(c(r[ne*3])-r[ne*3+2])*D]})}yield;let H=bd(i,T.sort((A,W)=>A.x-W.x),a.index?.array),N=T.map(A=>{let W=Math.ceil(A.w*100)+1,R=new Float64Array(W),B=new Uint16Array(W);for(let D of A.ids)if(H[D*4+1]<900){let C=Math.min(W-1,Math.floor(H[D*4]/100));R[C]+=H[D*4+2],B[C]++}return D=>{let L=D*100-.5,C=Math.floor(L),P=q=>{for(let Y=0;Y<9;Y++)for(let j of[q-Y,q+Y])if(j>=0&&j<W&&B[j])return R[j]/B[j];return 0};return P(C)+(P(C+1)-P(C))*(L-C)}});for(let A of k.strays){let W=-1,R=null,B=.1;T.forEach((D,L)=>{let C=D.at(A),P=Math.max(-C[0],C[0]-D.w,0);(P<B||P===B&&W>=0&&D.w<T[W].w)&&(B=P,W=L,R=[Math.min(D.w,Math.max(0,C[0])),Math.max(0,C[1])])}),W>=0&&(H[A*4]=R[0]*1e4,H[A*4+1]=R[1]*1e4,H[A*4+2]=N[W](R[0]),H[A*4+3]=W+2)}a.setAttribute("aCloth",new e.BufferAttribute(H,4)),this.mesh=n,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((A,W)=>A+W.binding.length,0),"bound vertices"),o&&typeof Worker<"u"&&this.startWorker(o)},startWorker(n){let a;try{a=new Worker(n.url,{type:"module"})}catch(p){console.warn("cloth worker unavailable, solving on the main thread",p);return}let s=this.mesh.geometry,r=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(p,c)=>c);a.onmessage=p=>{let c=p.data;if(c.type==="ready"){this.affected=c.affected,this.normal.array.set(c.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(c.type==="result"){let d=new Float32Array(c.data),u=d.length,l=this.from;if(!this.to)this.from=d.slice();else if(this.alpha===1)this.from=this.to;else{let E=this.from,w=this.to,b=this.alpha;for(let y=0;y<u;y++)E[y]+=(w[y]-E[y])*b;l=w}let x=performance.now(),v=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=d,this.alpha=0,this.blendDt=Math.max(c.dt||0,Math.min(v,.25),.001),this.buffer=l?l.buffer:null,this.inFlight=!1,this.lastMaxStretch=c.maxStretch}},a.onerror=p=>{console.warn("cloth worker failed, solving on the main thread",p.message||p),this.worker=null,this.workerReady=!1,this.inFlight=!1};let i=Float32Array.from(this.rest),m=j4(this),f=[r.buffer,i.buffer];for(let p of m)f.push(p.keys.buffer,p.weights.buffer,p.blend.buffer,p.ids.buffer);a.postMessage({type:"init",rest:i,index:r,garments:m,dir:n.dir,top:n.top},f),this.worker=a,this.cfg=n},step(n){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+n,K4);let r=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(r&&this.ran>8)){let[i,m]=this.cfg.state(),f=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:i,adv:m,buffer:f},f?[f]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+n/this.blendDt),r)return;let i=this.from,m=this.to,f=this.alpha,p=this.position.array,c=this.normal.array,d=this.affected;for(let u=0;u<d.length;u++){let l=d[u]*3,x=u*6;p[l]=i[x]+(m[x]-i[x])*f,p[l+1]=i[x+1]+(m[x+1]-i[x+1])*f,p[l+2]=i[x+2]+(m[x+2]-i[x+2])*f;let v=i[x+3]+(m[x+3]-i[x+3])*f,E=i[x+4]+(m[x+4]-i[x+4])*f,w=i[x+5]+(m[x+5]-i[x+5])*f,b=Math.sqrt(v*v+E*E+w*w)||1;c[l]=v/b,c[l+1]=E/b,c[l+2]=w/b}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let a=this.position.array,s=this.normal.array;for(let{patch:r,binding:i}of this.garments){r.step(n,t);for(let{id:m,keys:f,weights:p,blend:c}of i)for(let d=0;d<3;d++){let u=0;for(let l=0;l<4;l++)u+=(r.x[f[l]*3+d]-r.rest[f[l]*3+d])*p[l];a[m*3+d]=this.rest[m*3+d]+u*c,s[m*3+d]=this.restNormal[m*3+d]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),jv(this.normal.array,this.joined||=$v(this.rest,this.mesh.geometry.index.array))}}}function Xv({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:n=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new K(.9207,.3903,0)}},s=e;function r(y,g){let M=Math.sin(y*127.1+g*311.7)*43758.5453;return M-Math.floor(M)}let i=new Float64Array(256*6).fill(NaN);function m(y,g,M){i[y]=g,i[y+1]=M,i[y+2]=r(g,M),i[y+3]=r(g+1,M),i[y+4]=r(g,M+1),i[y+5]=r(g+1,M+1)}function f(y,g){let M=((g&15)*16+(y&15))*6;return(i[M]!==y||i[M+1]!==g)&&m(M,y,g),M+2}function p(y,g){let M=Math.floor(y),_=Math.floor(g),h=y-M,z=g-_;h=h*h*(3-2*h),z=z*z*(3-2*z);let S=f(M,_),k=i[S],T=i[S+1],H=i[S+2],N=i[S+3];return(k*(1-h)+T*h)*(1-z)+(H*(1-h)+N*h)*z}let c=new Float64Array(8),d=(y,g)=>{c[y]=i[g],c[y+1]=i[g+1],c[y+2]=i[g+2],c[y+3]=i[g+3]},u=os.toHalfFloat;function l(){let y=0,g=0;for(;y===0;)y=Math.random();for(;g===0;)g=Math.random();return Math.sqrt(-2*Math.log(y))*Math.cos(2*Math.PI*g)}let x={x:NaN,y:NaN,z:NaN},v={dir:new Ae(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(y){let M=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*y+M*Math.sqrt(y)*l(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*y,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(y,g,M,_){return x.x=y,x.y=g,x.z=M,this.atPoint(x,_)},atPoint({x:y,y:g,z:M},_){let h=this.dir,z=y*h.x+M*h.y-this.adv,S=-y*h.y+M*h.x,k=p(z*.04,S*.1),T=p(z*.17+7.3,S*.24-3.1),H=.45+1*k+.35*(T-.5),N=.55+.45*Math.min(Math.max((g-s+.4)/5,0),1),A=this.U*H*N,W=(T-.5)*.45,R=Math.cos(W),B=Math.sin(W);return _.x=A*(h.x*R-h.y*B),_.y=A*(h.x*B+h.y*R),_}},E={W:n[0],H:n[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Ae},uSize:{value:new Ae(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(y){this.box=y;let g=this.W*this.H;this.d=new Float32Array(g*2),this.v=new Float32Array(g*2),this.w0=new Float32Array(g);for(let M=0;M<this.H;M++)for(let _=0;_<this.W;_++)this.w0[M*this.W+_]=2*Math.PI*(1.15+.09*(p(_*.11,M*.13)-.5));this.data=new Uint16Array(g*4),this.tex=new Jn(this.data,this.W,this.H,ra,Qn),this.tex.minFilter=this.tex.magFilter=vo,this.tex.wrapS=this.tex.wrapT=pi,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(y.min.x,y.min.z),this.uSize.value.set(y.max.x-y.min.x,y.max.z-y.min.z)},step(y){if(!this.box)return;let{W:g,H:M,d:_,v:h,w0:z,data:S}=this,k=this.uSize.value.x/g,T=this.uSize.value.y/M,H=this.uMin.value.x,N=this.uMin.value.y,A=.38,W=.7,R=.16,B=3,D=v.dir.x,L=v.dir.y,C=v.adv,P=v.U,q=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),Y=.35,j=(1-Y)*1.05*v.mean*v.mean*q*q,$=W*j*D,ne=W*j*L,X=W*Y,oe=NaN,J=NaN,ae=NaN,ce=NaN;for(let re=0;re<M;re++){let ee=N+(re+.5)*T,I=ee*L,Z=ee*D;for(let F=0;F<g;F++){let O=re*g+F,U=O*2,ie=H+(F+.5)*k,de=ie*D+I-C,me=-ie*L+Z,Q=de*.04,se=me*.1,ue=Math.floor(Q),xe=Math.floor(se);Q-=ue,se-=xe,Q=Q*Q*(3-2*Q),se=se*se*(3-2*se),(ue!==oe||xe!==J)&&(oe=ue,J=xe,d(0,f(ue,xe)));let Se=(c[0]*(1-Q)+c[1]*Q)*(1-se)+(c[2]*(1-Q)+c[3]*Q)*se;Q=de*.17+7.3,se=me*.24-3.1,ue=Math.floor(Q),xe=Math.floor(se),Q-=ue,se-=xe,Q=Q*Q*(3-2*Q),se=se*se*(3-2*se),(ue!==ae||xe!==ce)&&(ae=ue,ce=xe,d(4,f(ue,xe)));let Me=(c[4]*(1-Q)+c[5]*Q)*(1-se)+(c[6]*(1-Q)+c[7]*Q)*se,Re=P*(.45+1*Se+.35*(Me-.5))*q,He=(Me-.5)*.45,ke=Math.cos(He),We=Math.sin(He),pt=Re*(D*ke-L*We),rt=Re*(D*We+L*ke),St=Math.sqrt(pt*pt+rt*rt),lo=z[O],Jt=F>0?U-2:U,po=F<g-1?U+2:U,Pt=re>0?U-2*g:U,yr=re<M-1?U+2*g:U,vn=_[Jt]+_[po]+_[Pt]+_[yr]-4*_[U],Xo=_[Jt+1]+_[po+1]+_[Pt+1]+_[yr+1]-4*_[U+1],xn=$+X*St*pt-lo*lo*_[U]-2*A*lo*h[U]+B*vn,Kn=ne+X*St*rt-lo*lo*_[U+1]-2*A*lo*h[U+1]+B*Xo;h[U]+=xn*y,h[U+1]+=Kn*y,_[U]+=h[U]*y,_[U+1]+=h[U+1]*y;let Yo=Math.sqrt(_[U]*_[U]+_[U+1]*_[U+1]);Yo>R&&(_[U]*=R/Yo,_[U+1]*=R/Yo),S[O*4]=u(_[U]),S[O*4+1]=u(_[U+1]),S[O*4+2]=u(St)}}this.tex.needsUpdate=!0}},w=new Ae,b=Kv(Le,(y,g,M)=>(v.at(y,g,M,w),Xc([w.x,w.y],y,M,v.dir.x,v.dir.y,v.adv)),o?null:{url:t,dir:v.dir.toArray(),top:s,state:()=>[v.U,v.adv]});return{WIND:a,Wind:v,Grass:E,Cloth:b}}function Yv({onReport:e,onEnd:t}){let o=document.getElementById("loading"),n=o&&o.querySelector(".fill"),a=o&&o.querySelector(".pct"),s=-1,r=0,i=0,m=0,f="loading",p=u=>{if(!Number.isFinite(u))return;r=Math.max(r,Math.min(1,u));let l=r===1?100:Math.min(99,Math.round(r*100));l!==s&&(s=l,o?.report?.(l),n&&(n.style.transform="scaleX("+l/100+")"),a&&(a.textContent=l+"%"),o&&o.setAttribute("aria-valuenow",String(l)))},c=u=>{Number.isFinite(u)&&(i=Math.max(i,u),p(i))},d=u=>{clearInterval(m),m=setInterval(()=>{if(r>=u-5e-4){clearInterval(m);return}p(Math.max(i,r+(u-r)*.08))},120)};return p(.02),e(u=>{if(u.type==="progress"&&u.total)c(.02+.43*Math.min(1,u.loaded/u.total));else if(u.type==="stage"){let l={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[u.stage];l&&typeof u.frac=="number"?(clearInterval(m),c(l[0]+(l[1]-l[0])*Math.min(1,u.frac))):l&&(c(l[0]),d(u.stage==="warming"?.855:l[1]))}else u.type==="ready"&&(clearInterval(m),c(1))}),addEventListener("message",u=>{u.origin!==location.origin||u.source!==window.parent||!u.data||f==="done"||u.data.isola==="progress"&&typeof u.data.f=="number"&&c(Math.min(.99,u.data.f))}),{ready(){f!=="done"&&(f="done",clearInterval(m),t())},get state(){return f}}}var Zv=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),w1=e=>Math.atan2(Math.sin(e),Math.cos(e)),X4=1.9;function Qv({camera:e,canvas:t,FLY:o,moving:n,groundY:a,trunk:s,onChange:r,enabled:i,lens:m=()=>{}}){let f={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},p=(I=innerWidth/innerHeight)=>{let Z=Zv((I-.5)/1.1),F=f.tall,O=f.wide,U=F.fov+(O.fov-F.fov)*Z,ie=2*Math.atan(Math.tan(f.open*Math.PI/180)/I)*180/Math.PI;return{fov:Math.min(U,Math.max(32,ie)),pitch:F.pitch+(O.pitch-F.pitch)*Z}},c=0,d=null,u=()=>d?d.lens(innerWidth/innerHeight):p(),l=I=>{I===c&&!I||(c=I,m(I,u().fov,f.near))},x=null,v=[],E="free",w=null,b=new qf,y=new Ae;function g(I){I.updateWorldMatrix(!0,!1);let Z=I.geometry;Z.boundingBox||Z.computeBoundingBox();let F=Z.boundingBox.clone(),O=Z.attributes.position,U=-1/0,ie=new K,de=(F.max.x-F.min.x)*.2,me=(F.min.z+F.max.z)/2;if(O&&O.array)for(let xe=0;xe<O.count;xe++)ie.fromBufferAttribute(O,xe),Math.abs(ie.x)<de&&ie.z>me&&ie.y>U&&(U=ie.y);Number.isFinite(U)||(U=F.min.y+(F.max.y-F.min.y)*.4);let Q=I.matrixWorld.clone(),se=new K(0,U,me+(F.max.z-me)*.15).applyMatrix4(Q),ue=new K().setFromMatrixColumn(Q,2);ue.y=0,ue.normalize(),x={mat:Q,inv:Q.clone().invert(),bb:F,seat:se,fwd:ue}}function M(I,Z=0){I.updateWorldMatrix(!0,!1);let F=I.geometry;F.boundingBox||F.computeBoundingBox();let O=F.boundingBox.clone();Z&&O.expandByScalar(-Z),v.push({inv:I.matrixWorld.clone().invert(),bb:O})}let _=new K,h=new K,z=new Ze,S=new Ef,k=new K;function T(I,Z,F,O,U){if(_.copy(F.origin).applyMatrix4(I),h.copy(F.direction).transformDirection(I),z.copy(Z),O){let ie=new K().setFromMatrixColumn(U,0).length(),de=new K().setFromMatrixColumn(U,1).length(),me=new K().setFromMatrixColumn(U,2).length();z.min.x-=O/ie,z.max.x+=O/ie,z.min.y-=O/de,z.max.y+=O/de,z.min.z-=O/me,z.max.z+=O/me}return S.set(_,h),S.intersectBox(z,k)?k.applyMatrix4(I.clone().invert()).distanceTo(F.origin):1/0}function H(I,Z,F){if(!x||!i())return!1;let O=t.getBoundingClientRect();y.set((I-O.left)/O.width*2-1,-((Z-O.top)/O.height)*2+1),e.updateMatrixWorld(),b.setFromCamera(y,e);let U=b.ray,ie=x.seat.distanceTo(U.origin),de=O.height/2/Math.tan(e.fov*Math.PI/360),me=Math.max(.05,(F?14:4)*ie/de),Q=T(x.inv,x.bb,U,me,x.mat);if(!Number.isFinite(Q))return!1;for(let se of v)if(T(se.inv,se.bb,U,0,null)<Q-.3)return!1;if(s()){let se=s(),ue=U.origin.x-se.x,xe=U.origin.z-se.z,Se=U.direction.x,Me=U.direction.z,Re=Se*Se+Me*Me,He=2*(ue*Se+xe*Me),ke=ue*ue+xe*xe-.6*.6,We=He*He-4*Re*ke;if(Re>1e-9&&We>0){let pt=(-He-Math.sqrt(We))/(2*Re);if(pt>0&&pt<Q-.3&&U.origin.y+U.direction.y*pt<se.top)return!1}}return!0}let N=(I,Z,F,O=new K)=>O.set(x.seat.x+x.fwd.x*F-x.fwd.z*I,x.seat.y+Z,x.seat.z+x.fwd.z*F+x.fwd.x*I),A=()=>Math.atan2(-x.fwd.x,-x.fwd.z);function W(I,Z,F=new K){N(0,f.up+Math.sin(Z)*f.nod,f.ahead,F);let O=f.lean+f.dip*Zv((-Z-.15)/.75);return F.x+=Math.sin(I)*O,F.z+=Math.cos(I)*O,F}let R=()=>{let I=A(),{pitch:Z}=p();return{pos:W(I,Z),yaw:I,pitch:Z}};function B(){let I=new K;x.mat.decompose(new K,new Mt,I);let Z=x.seat.clone().applyMatrix4(x.inv),F=N(0,0,(x.bb.max.z-Z.z)*I.z+X4+.35),O=s();if(O){let U=F.x-O.x,ie=F.z-O.z,de=Math.hypot(U,ie);if(de<O.r+.2){let me=(O.r+.2)/Math.max(de,.001);F.x=O.x+U*me,F.z=O.z+ie*me}}return F.y=Math.max(1.2,a(F.x,F.z)+1.8),{pos:F,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let D=I=>(I=Math.pow(I,.85),I*I*I*(I*(6*I-15)+10));function L(I){let Z=0;for(let me=1;me<I.length;me++)Z+=Math.hypot(I[me].x-I[me-1].x,I[me].z-I[me-1].z);let F=Math.min(600,Math.max(8,Math.ceil(Z/.08))),O=Z/F,U=[I[0]],ie=1,de=0;for(let me=1;me<F;me++){let Q=I[ie-1],se=I[ie],ue=Math.hypot(se.x-Q.x,se.z-Q.z);for(;me*O-de>ue&&ie<I.length-1;)de+=ue,ie++,Q=se,se=I[ie],ue=Math.hypot(se.x-Q.x,se.z-Q.z);let xe=(me*O-de)/(ue||1);U.push({x:Q.x+(se.x-Q.x)*xe,z:Q.z+(se.z-Q.z)*xe})}if(U.push(I.at(-1)),I.length>2)for(let me=Math.ceil(2*(.4/O)**2)+6;me--;){let Q=U[0];for(let se=1;se<F;se++){let ue=U[se];U[se]={x:ue.x*.5+(Q.x+U[se+1].x)*.25,z:ue.z*.5+(Q.z+U[se+1].z)*.25},Q=ue}}return{p:U,L:Z}}let C=.8,P=new K;function q(I,Z,F,O,U=w1(Z.yaw-o.yaw)){let ie=(O==="seated"?o.vel:P).clone().setY(0).clampLength(0,3);P.set(0,0,0),w={lens:c,T:F,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:U,end:Z,way:F?L([{x:e.position.x,z:e.position.z},...I,{x:Z.pos.x,z:Z.pos.z}]):null,coast:ie,t:0,next:O}}function Y(I){let Z=I.x-x.seat.x,F=I.z-x.seat.z,O=x.fwd,U=-Z*O.z+F*O.x,ie=Z*O.x+F*O.z,de=s(),me=U<0?-1:1,Q=[];if(ie<.9&&!(Math.abs(U)<1.2&&ie>.2)){if(de){let se=N(me*2.1,0,-.3),ue=se.x-I.x,xe=se.z-I.z,Se=Math.min(1,Math.max(0,((de.x-I.x)*ue+(de.z-I.z)*xe)/(ue*ue+xe*xe||1)));Math.hypot(I.x+ue*Se-de.x,I.z+xe*Se-de.z)<1.1&&(me=-me)}(Math.abs(U)<1.6||ie<-.6)&&Q.push(N(me*2.15,0,-.3)),Q.push(N(me*1.35,0,.95))}else ie>1.1&&Q.push(N(Math.max(-.5,Math.min(.5,U)),0,.9));return{list:Q,way:me}}function j(){let{list:I,way:Z}=Y(e.position),F=R(),O=w1(F.yaw-o.yaw);Math.abs(O)>2.6&&O*Z>0&&(O-=Z*2*Math.PI);let U=0,ie=e.position;for(let de of[...I,F.pos])U+=Math.hypot(de.x-ie.x,de.z-ie.z),ie=de;q(I,F,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(U,.62),2.2+.75*Math.abs(O))),"seated",O)}function $(I,Z=null){if(!(!(x||Z)||E==="in"||E==="seated")){if(d=Z,E="in",r(!0),d){let F=d.pose(innerWidth/innerHeight),O=w1(F.yaw-o.yaw);q([],F,I?0:d.lasts(e.position.distanceTo(F.pos),Math.abs(O)),"seated",O),I&&X(0);return}I?(q([],R(),0,"seated"),X(0)):j()}}function ne(){if(E!=="seated"&&E!=="in")return;if(d){q([],d.out(o),d.up,"free"),E="out",r(!1);return}let I=E==="seated"||e.position.distanceTo(x.seat)<1.6,Z=B(),F=I?[]:Y(e.position).list;q(F,Z,I?1.7:2.2,"free"),E="out",r(!1)}function X(I){if(E!=="free"){if((E==="seated"||E==="in")&&n()&&ne(),o.vel.set(0,0,0),w){let Z=w;Z.t=Math.min(Z.T,Z.t+I);let F=Z.T>0?Z.t/Z.T:1,O=D(F),{from:U,end:ie}=Z;if(F<1){let{p:de}=Z.way,me=Z.t<C?Z.t*(1-Z.t/C)**3:0,Q=O*(de.length-1),se=Math.min(de.length-2,Math.floor(Q)),ue=Q-se;P.copy(e.position),e.position.set(de[se].x+(de[se+1].x-de[se].x)*ue+Z.coast.x*me,U.y+(ie.pos.y-U.y)*O,de[se].z+(de[se+1].z-de[se].z)*ue+Z.coast.z*me),I>0&&P.subVectors(e.position,P).divideScalar(I),o.yaw=U.yaw+Z.turn*O,o.pitch=U.pitch+(ie.pitch-U.pitch)*O}else e.position.copy(ie.pos),o.yaw=U.yaw+Z.turn,o.pitch=ie.pitch,P.set(0,0,0);o.lookX=o.lookY=0,l(Z.lens+((Z.next==="seated"?1:0)-Z.lens)*O),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),Z.t>=Z.T&&(E=Z.next,w=null,d&&(E==="free"?d=null:d.settle()));return}E==="seated"&&(l(1),d?d.keep(o,I,e.position):(o.pitch=Math.max(f.down,Math.min(f.high,o.pitch)),W(o.yaw,o.pitch,e.position)),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let oe=null,J=null,ae=0,ce=0,re=!1;t.addEventListener("pointerdown",I=>{I.isPrimary&&I.button===0&&(J={id:I.pointerId,x:I.clientX,y:I.clientY,t:performance.now()})}),addEventListener("pointerup",I=>{let Z=J;if(J=null,!Z||I.pointerId!==Z.id)return;let F=I.pointerType!=="mouse",O=F?12:6;Math.hypot(I.clientX-Z.x,I.clientY-Z.y)>O||performance.now()-Z.t>600||(E==="free"&&H(I.clientX,I.clientY,F)?$(!1):E==="free"&&oe&&(y.set(I.clientX/innerWidth*2-1,1-I.clientY/innerHeight*2),e.updateMatrixWorld(),b.setFromCamera(y,e),oe.hit(b.ray)&&$(!1,oe)))}),t.addEventListener("pointermove",I=>{if(I.pointerType!=="mouse"||I.buttons){re&&ee(!1);return}let Z=I.clientX,F=I.clientY,O=()=>{ae=performance.now(),ee(E==="free"&&H(Z,F,!1))};clearTimeout(ce),performance.now()-ae>60?O():ce=setTimeout(O,60)}),t.addEventListener("pointerleave",()=>ee(!1));function ee(I){I!==re&&(re=I,document.body.classList.toggle("over-bench",I))}return{addBench:g,addOccluder:M,get offer(){return oe},set offer(I){oe=I},tick:X,sit:$,stand:ne,pose:R,headAt:W,holds:()=>E!=="free",release(){E!=="free"&&(E="free",w=null,l(0),r(!1),d=null)},refit(){c&&m(c,u().fov,f.near)},lens:p,get state(){return E},get place(){return d},ready:()=>!!x&&i(),far:I=>x?Math.hypot(I.x-x.seat.x,I.z-x.seat.z):1/0,get info(){return x&&{seat:x.seat.toArray(),fwd:x.fwd.toArray(),ground:a(x.seat.x,x.seat.z)}},LOOK:f}}function Jv(e,t){let o=e.matrixWorld.clone().invert(),n=new Ee,a=Pi(o),s=new Ot,r=new Ze,i=new K,m=new K,f=[],p=new WeakMap;function c(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),n.multiplyMatrices(o,v.matrixWorld),i.setFromMatrixPosition(n);let E=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!E||i.y<.2||i.y>3.2)return 0;let w=t.z[E>0?1:0];if(Math.abs(i.z-w)>5)return 0;n.multiply(v.projectionMatrixInverse);for(let b=0;b<4;b++)if(m.set(b&1?1:-1,b&2?1:-1,-1).applyMatrix4(n),(m.z-w)*E<.1||(m.sub(i),m.z*E>=0)||(m.multiplyScalar((w-.4*E-i.z)/m.z).add(i),!(m.x>t.x[0]+.6&&m.x<t.x[1]-.6&&m.y>-.35&&m.y<3.3)))return 0;return E}function d(v){v?.visible&&(v.visible=!1,f.push(v))}function u(v,E){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let w=p.get(v);w||(v.updateWorldMatrix(!0,!1),w=v.geometry.boundingBox.clone().applyMatrix4(n.multiplyMatrices(o,v.matrixWorld)),p.set(v,w)),(E>0?w.max.z<t.z[1]-1.5:w.min.z>t.z[0]+1.5)&&d(v)}function l(v,E,w,b){let y=c(v);if(y){if(d(E),b){n.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(n);let g=t.z[y>0?1:0],M=(_,h)=>{!_.visible||!_.geometry.boundingBox||(r.copy(a.local(_,h)),y>0?r.min.z=Math.max(r.min.z,g-.45):r.max.z=Math.min(r.max.z,g+.45),(r.isEmpty()||!s.intersectsBox(r))&&a.omit(_))};for(let{mesh:_,drift:h}of b)M(_,h);for(let _ of w)M(_.mesh,1.05);return}for(let g of w)u(g.mesh,y)}}function x(){for(a.end();f.length;)f.pop().visible=!0}return{covered:c,begin:l,end:x}}var e3=[.003,.006],b1=6e3;function t3({camera:e,size:t=512,share:o=.05,knobs:n={}}){let a=[],s=[],r=new K,i=new K;function m(c,d=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),a.some(u=>u.o===c)||a.push({o:c,least:d})}function f(){if(n.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/o;for(let{o:d,least:u}of a){let l=d.geometry,x=l.index,v=l.boundingSphere;d.getWorldScale(i);let E=r.copy(v.center).applyMatrix4(d.matrixWorld).distanceTo(e.position)-v.radius*Math.max(i.x,i.y,i.z),w=x;for(let{error:b,index:y}of d.userData.lod?.fine||[])y.count<w.count&&(b<=u||E>b*c)&&(w=y);w!==x&&(s.push(d,x),l.setIndex(w))}}function p(){for(;s.length;){let c=s.pop();s.pop().geometry.setIndex(c)}}return{add:m,mirror:f,main:p,list:a}}var S1=5e4,o3=e=>e.isInterleavedBufferAttribute?e.data:e,M1=e=>{let t=e.getWorldScale(new K);return Math.max(t.x,t.y,t.z)||1};function n3(e,t){let o=new Set;for(let a of t){for(let s of Object.values(a.geometry.attributes))o.add(o3(s));a.geometry.index&&o.add(a.geometry.index)}let n=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(s=>o.has(o3(s)))&&n.push(a)}),n}function r3(e,t,{workerUrl:o,ratio:n=.2,error:a=.03,far:s=null,farOnly:r=[],keep:i=new Set}){return new Promise((m,f)=>{let p;try{p=new Worker(o,{type:"module"})}catch(v){f(v);return}let c=[],d=performance.now(),u=0,l=(v,E,w,b)=>{let y=v.geometry,g=y.index,M=y.attributes.position;if(!g||!g.array||!M||y.groups.length)return;let _=M.count,h=new Float32Array(_*3);for(let S=0;S<_;S++)h[S*3]=M.getX(S),h[S*3+1]=M.getY(S),h[S*3+2]=M.getZ(S);let z=new Uint32Array(g.array);c.push({id:u,o:v,level:E,before:z.length/3,n:_}),p.postMessage({id:u++,index:z,positions:h,target:Math.max(3,Math.floor(z.length*w/3)*3),error:b/M1(v),lock:E==="near"},[z.buffer,h.buffer])};for(let v of e)l(v,"near",v.userData.lightenRatio||n,v.userData.lightenError||a),s&&l(v,"far",s.ratio,s.error);if(s)for(let v of r)l(v,"far",s.ratio,s.error);if(!c.length){p.terminate(),m([]);return}let x=new Map;p.onerror=v=>{p.terminate(),f(v.error||new Error(v.message))},p.onmessage=({data:{id:v,index:E}})=>{if(x.set(v,E),x.size<c.length)return;p.terminate();for(let y of t)y.geometry.dispose();let w=new Map;for(let y of c){let g=x.get(y.id),M=new ge(y.n<=65536?new Uint16Array(g):g,1),_=y.o.userData.lod||(y.o.userData.lod={near:y.o.geometry.index,far:null,on:"near"});y.level==="near"?(y.o.geometry.setIndex(M),_.near=M):_.far=M;let h=w.get(y.o)||w.set(y.o,[y.o.name,y.before,y.before,y.before]).get(y.o);h[y.level==="near"?2:3]=g.length/3}for(let y of t)i.has(y.geometry)||ha(y,new Set);let b=[...w.values()];b.forEach(y=>y.push(Math.round(performance.now()-d))),m(b)}})}function X0(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,n=o.count,a=new Float32Array(n*3);for(let s=0;s<n;s++)a[s*3]=o.getX(s),a[s*3+1]=o.getY(s),a[s*3+2]=o.getZ(s);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n,scale:M1(t)}})}function a3(e,{workerUrl:t,ratio:o=.04,error:n=.4,fine:a=null,later:s=r=>r()}){return new Promise((r,i)=>{let m;try{m=new Worker(t,{type:"module"})}catch(u){i(u);return}let f=performance.now(),p=new Map,c=[];for(let u of e)if(u.before=u.index.length/3,o&&c.push({j:u,ratio:o,error:n}),a)for(let l of a.errors)c.push({j:u,ratio:0,error:l,fine:!0});let d=c.length;if(!d){m.terminate(),r([]);return}m.onerror=u=>{m.terminate(),i(u.error||new Error(u.message))},m.onmessage=({data:{id:u,index:l}})=>{let{j:x,error:v,fine:E}=c[u],w=new ge(x.n<=65536?new Uint16Array(l):l,1),b=p.get(x)||p.set(x,[x.o.name,x.before,0]).get(x),y=x.o.userData.lod||(x.o.userData.lod={near:x.o.geometry.index,far:null,on:"near"});if(E?((b.fine||={})[v]=l.length/3,l.length<y.near.count/2&&((y.fine||=[]).push({error:v,index:w}),y.fine.sort((g,M)=>g.error-M.error))):(y.far=w,b[2]=l.length/3),--d===0){if(m.terminate(),a)for(let{o:M}of e){let{near:_,fine:h}=M.userData.lod;h&&s(()=>z1(M,a.moving.includes(M)?h.at(-1).index:_))}let g=[...p.values()];g.forEach(M=>M.push(Math.round(performance.now()-f))),r(g)}},c.forEach(({j:u,ratio:l,error:x},v)=>{let E=c[v+1]?.j!==u,w=E?u.index:u.index.slice(),b=E?u.positions:u.positions.slice();m.postMessage({id:v,index:w,positions:b,target:Math.max(3,Math.floor(u.before*l)*3),error:x/u.scale,lock:!1},[w.buffer,b.buffer]),E&&(u.index=u.positions=null)})})}var Y4=e=>{let t=e.getWorldScale(new K),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(n=>n/o)};function E1(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,n=o.attributes.position.count,a=s=>{let r=new Float32Array(n*s.itemSize);for(let i=0,m=0;i<n;i++)for(let f=0;f<s.itemSize;f++)r[m++]=s.getComponent(i,f);return r};return{o:t,n,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:a(o.attributes.position),scale:M1(t),stretch:Y4(t),attributes:Object.keys(o.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:o.attributes[s].itemSize,array:a(o.attributes[s])}))}})}function Ys(e,t=3e3,o=()=>!1){let n=new Map,a=[];e.traverse(r=>{r.isMesh&&n.set(r.geometry,(n.get(r.geometry)||0)+1)});let s=r=>{for(;r;r=r.parent)if(r.userData.graded)return!0;return!1};return e.traverse(r=>{let i=r.geometry;!r.isMesh||!r.frustumCulled||/grass/.test(r.name)||r.isSkinnedMesh||r.isInstancedMesh||r.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(r.material)||!i.index||(r.userData.lod?.near||i.index).count<t*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||r.onBeforeRender!==sa.prototype.onBeforeRender||n.get(i)>1||i.userData.dynamic||r.userData.dynamic||r.userData.lod?.fine||Object.values(i.attributes).some(m=>m.isInstancedBufferAttribute||m.usage===vi)||s(r)||o(r)||a.push(r)}),a}function _1(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:n=()=>{}}){return new Promise((a,s)=>{if(!e.length){a([]);return}let r;try{r=new Worker(t,{type:"module"})}catch(c){s(c);return}let i=[],m=performance.now(),f=0,p=()=>{let{o:c,index:d,positions:u,attributes:l,scale:x,stretch:v}=e[f];r.postMessage({mesh:{index:d,positions:u,attributes:l,scale:x,stretch:v,errors:o,keep:c.userData.keepThin??.5}})};r.onerror=c=>{r.terminate(),s(c.error||new Error(c.message))},r.onmessage=({data:c})=>{let d=e[f],u=d.o.userData.lod||={near:d.o.geometry.index,far:null,on:"near"},l=u.near.count,x=[d.o.name,d.index.length/3,l/3];c.forEach((v,E)=>{v.length>l/1.5||(l=v.length,x.push(l/3),(u.fine||=[]).push({error:o[E],index:new ge(d.n<=65536?new Uint16Array(v):v,1)}))}),i.push(x),n(d),d.index=d.positions=d.attributes=null,++f<e.length?p():(r.terminate(),i.ms=Math.round(performance.now()-m),a(i))},p()})}function z1(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function s3(e=!1){let t=[],o=new Float64Array(16);return{add:n=>{t.push(n)},get waiting(){return t.length},look({matrixWorld:{elements:n}}){let a=0;for(let s=0;s<16;s++)a=Math.max(a,Math.abs(n[s]-o[s])),o[s]=n[s];if(e||a>.002)for(;t.length;)t.shift()()}}}function Gr({at:e=80,back:t=65}){let o=[],n=new K,a=new K;function s(d){d.geometry.boundingSphere||d.geometry.computeBoundingSphere(),o.push(d)}let r=!1;function i(d){r=!1;for(let u of o){let l=u.userData.lod;if(!l||!l.far)continue;n.copy(u.geometry.boundingSphere.center).applyMatrix4(u.matrixWorld),u.getWorldScale(a);let x=n.distanceTo(d.position)-u.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);l.on==="near"&&x>e?(u.geometry.setIndex(l.far),l.on="far",r=!0):l.on==="far"&&x<t&&(u.geometry.setIndex(l.near),l.on="near",r=!0)}}function m(d){return i(d),r}function f(){for(let d of o){let u=d.userData.lod;u&&u.far&&u.on==="near"&&d.geometry.setIndex(u.far)}}function p(){for(let d of o){let u=d.userData.lod;if(u&&u.far&&u.on==="near"){let l=u.drawn||u.near;d.geometry.index!==l&&d.geometry.setIndex(l)}}}function c(d,u,l=1/3){for(let x of o){let v=x.userData.lod;if(!v.fine)continue;n.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(a);let E=n.distanceTo(d.position)-x.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),w=v.on==="far"?v.far:v.near;for(let{error:b,index:y}of v.fine)y.count<w.count&&E>(v.drawn===y?.9:1)*b*u/l&&(w=y);v.drawn=w,x.geometry.index!==w&&x.geometry.setIndex(w)}}return{add:s,update:m,meshes:o,mirror:f,main:p,eye:c}}var jn=typeof WebAssembly=="object"&&Tc.supported,Uo=jn?Tc:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;jn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Ho="v893",j1="v797",S3,Z4=new Promise(e=>{S3=e}),Be=new URLSearchParams(location.search).has("dev");Be&&document.body.classList.add("dev");var M3=Promise.resolve(Lp).then(Xd),ze=new URLSearchParams(location.search),Eo=matchMedia("(hover: none) and (pointer: coarse)").matches,Ge={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ge;Ge.slim=Ku;var Kr=ze.has("capture")?null:Op(),K1=M0&&!Kr;Kr&&Wp();var{WORLD_URL:E3,GLB_URL:_3,GLB_ABS:D1,GLB_BYTES:i3,halfMeadow:Q4,MEADOW_URL:J4,MEADOW_ABS:ew,MEADOW_SOURCE:vc,MEADOW_REST_URL:tw,MEADOW_REST_ABS:z3}=Uu(ze,Be,Eo&&jn);window.WORLD_URL=E3;var Qr=Yv({onReport:Dp,onEnd:()=>{Vo.readyAt||(Vo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),M0?1800:300)}}),X1,k3=new Promise(e=>{X1=e}),T3=async e=>{let t=K1?await Np(D1,Ho,i3):null;return Ft(()=>Bi({url:_3,abs:D1,blob:t,size:i3,asked:e,cache:!E3&&!Be&&!t?"background":!1},(o,n)=>{kt({type:"progress",loaded:o,total:n}),n-o<25e4&&X1()}),"the island",_i)},A3=e=>(console.error("island_world.glb failed to load",e),In("The island could not load."),null),ow=performance.now(),R3=null,c3=K1?null:new Promise(e=>{R3=e}),Y1=K1?null:T3(R3).catch(A3),L3=du(Ho),nw=Eo&&!(Be&&ze.has("phonesky"))?pu(!0,j1):null;c3&&await Promise.race([c3,new Promise(e=>setTimeout(e,100))]);var we=(()=>{try{return new Af({powerPreference:Eo?"high-performance":"default",antialias:ze.has("aa"),preserveDrawingBuffer:ze.has("capture")})}catch(e){throw In("This browser could not start WebGL 2 for the island."),e}})();we.debug.checkShaderErrors=Be;Y1||=T3().catch(A3);var B1=()=>Ft(Ac(()=>import("./ktx2-loader-R4Y56P4A.js"),"the texture reader"),"the texture reader",_i),H3=/island_world_phone/.test(_3),lc=Qd(we),D3=async(e,t)=>lc?new Vi:Object.assign(new(await e).KTX2Loader().setWorkerLimit(Mc).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(we),{early:t}),Z1=H3&&!lc?B1():null,rw=Z1&&mu();for(let e of[Z1,window.GRIDS_FETCH])e?.catch(()=>{});Eo&&p1(we,4);Jf(we,{size:Eo?512:1024});nu(we,Eo?512:1024);ou(we);mv(we,()=>Qr.state!=="done"?!1:(F1.last&&!(Kr&&performance.now()-Te.ready<6e4)&&Pp({...F1.last,hour:jo?.turn??0,bench:$e.state!=="free"&&!$e.place}),!0));we.shadowMap.enabled=!0;we.shadowMap.type=ff;var aw=e=>Ft(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),Vn=!Eo&&!ze.get("tier")&&!ze.has("capture")?await ss(aw({glContext:we.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,Q1=!!(Vn&&Vn.type==="BENCHMARK"&&Vn.tier<=1),sw=Q1||!jn;jn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Vn&&console.info(`gpu: ${Vn.gpu||"?"} rank ${Vn.tier} (${Vn.type})${Vn.fps?" (~"+Vn.fps+" fps in the table)":""}${Q1?" - the light tier":""}`);var B3=!1,Ko=Tv({renderer:we,q:ze,touchFirst:Eo,dev:Be,knobs:Ge,mirrorTarget:()=>Do&&Do.userData.mirror,onDprChange:()=>{B3&&Ct.resize()},light:sw,hooks:{samples:e=>{let t=Ct.samples;return Ct.setSamples(e),t},kuwHalf:e=>{let t=Ct.kuwaharaHalf;return Ct.setKuwaharaHalf(e),t},bladeNear:e=>{let t=ri.value;return ri.value=e,Ni({near:e,far:wc.value,from:Zr.value.x,to:Zr.value.y,feet:bc.value}),t}}}),ve=Ko.memory,Vo=Ko.TIER;ve&&p1(we,4);window.TIER=Vo;window.applyDpr=Ko.applyDpr;Object.assign(we.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});we.setDrawingBufferSize(innerWidth,innerHeight,Ko.fitDpr(Ko.dpr));addEventListener("resize",Ko.requestResize);we.toneMapping=vf;we.outputColorSpace=Zo;document.getElementById("app").appendChild(we.domElement);var ye=new bn;ze.has("noorder")||ad(Le,we,ye);var W1=null,Tt=Yh(),W3=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:$r?.from(e.position)?$r:null},iw=vh(ye,zn,Ge,W3,()=>I1,Tt,e=>Ge.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>W1?.from(e.position)?W1:null);ye.background=new Pe("#8b95ab");ye.fog=new Rf("#98a0b2",900,3400);var N1={value:null},ai={value:new K(.84,.242,.485).normalize()},J1={value:1},l3=window.GRIDS_FETCH,gr=await Ft(Ac(async()=>{let e=l3||fetch("./world-grids.bin?v="+Ho);l3=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return Kd(await t.arrayBuffer())},"the ground"),"the ground",_i).catch(e=>{throw In("The island could not load."),e});W1=lv(gr.island);var cw=sv(gr.island),Qa={...gr.profile,originalGround:gr.ground},io=Du?Bu(gr.island,.02,{trunk:Bt}):null,N3=Qa.offsets[le.nodes.house],Fe={state:"idle",pending:!1,door:null,load:()=>{}},bt={value:1};for(let e of Object.values(S0.views))for(let t of["eye","target"])e[t][1]+=N3;var Yr=[],xc={value:uu(new Cf,"./interior-warm.webp?v="+j1,"the room's paint")};ve&&(xc.value.userData.halved=!0);Yr.push(xc.value);xc.value.colorSpace=Zo;var Jr=ze.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,lw=!ve&&(!Jr||Be||ze.has("capture")),co=hu({scene:ye,build:j1,plate:nw,phone:ve&&!(Be&&ze.get("phonesky")==="0"),visibleSun:ai,visibleSunOn:J1,billow:lw,still:Jr,halve:e=>{ve?Fi(e,1024):Be&&ze.get("sky")==="half"&&Fi(e,1024)}});Yr.push(co.panoTex);co.billowTex&&Yr.push(co.billowTex);N1.value=co.panoTex;window.SKY=co;var C3=Uv({canvas:we.domElement}),{camera:he,controls:ef,heroFov:P3,HORIZON:tf,applyHorizon:gc,LOOKAT:fc,setCamMode:O3,restoreHero:of,restoreDefault:F3}=C3,nf=e=>(...t)=>($e.release(),e(...t));window.LOOKAT=nf(fc);window.restoreHero=nf(of);window.restoreDefault=nf(F3);var{COLLIDE:Lo,groundY:it,registerBox:f3,registerLine:fw,buildGroundGrid:uw,collideCamera:q3}=zv({camera:he,grid:gr.island}),uc=vv({groundY:it});window.COLLIDE=Lo;window.groundY=it;var $o=kv({camera:he,controls:ef,groundY:it,locked:()=>Fe.pending,canvas:we.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{$e.holds()||q3(e,t)},fov0:P3(innerWidth/innerHeight),touchFirst:Eo,onHeroKey:()=>{$e.release(),of()}});C3.bindFly($o);var{FLY:Qt,MOVE:C1,fly:I3,walk:G3}=$o;await new Promise(e=>setTimeout(e,0));var Zt=hm({scene:ye,camera:he,groundY:it,still:Jr,lightTier:ve,wind:()=>Rt.gust.value});window.LIFE=Zt;await new Promise(e=>setTimeout(e,0));var U3=[],dc=null,k1=(e,...t)=>{dc?dc[e](...t):U3.push([e,t])},dw=()=>Ft(()=>import("./songbird-UCGORMRF.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:ye,camera:he,groundY:it,obstacles:Lo,still:ze.has("capture"),calm:Jr&&!ze.has("capture"),sunward:ai,visitor:()=>({seated:$e.state==="seated"&&!$e.place||mt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:Qr.state==="done"}),hour:()=>jo?.dark?1:0});for(let[o,n]of U3)t[o](...n);t.root.visible=t.shade.visible=!1;{let o=[];for(let n of[t.root,t.shade])n.traverse(a=>a.isMesh&&o.push(a));await Ct.prepare(ye,he,o)}window.SONGBIRD=dc=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=C1;var $e=Qv({camera:he,canvas:we.domElement,FLY:Qt,groundY:it,trunk:()=>Lo.trunk,moving:()=>$o.KEYS.w||$o.KEYS.a||$o.KEYS.s||$o.KEYS.d||!!(C1.f||C1.r),enabled:()=>Qr.state==="done"&&Qt.on&&!Fe.pending,lens:(e,t,o)=>{tf.hold=1-e;{let n=window.HOUSE_WALK?.within?.08:Lo.close?m1:1.5;he.near=n+(o-n)*Math.min(1,e*2.4)}he.fov=Qt.fov0+(t-Qt.fov0)*e,gc()},onChange:e=>{document.body.classList.toggle("seated",e),$e.place?($e.place.dim(e),pw()):mw(e)}});Be&&(window.OPENING=Qr,window.SEAT=$e);var jo=null,P1=null;function mw(e){jo?jo.sit(e):e&&rf()}function rf(){return $n?P1||=Ft(()=>import("./hours-BBSQUFUW.js"),"the hours").then(({createHours:e})=>{let t=[];return ye.traverse(o=>{o.material?.name?.startsWith(le.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&t.push(o)}),e({renderer:we,scene:ye,camera:he,sky:co,sea:Do,sun:Xr,oilSun:nt,shadow:Ce,post:Ct,seat:$e,groundY:it,panes:t,home:ye.getObjectByName(le.nodes.house),house:()=>window.HOUSE_WALK,warpAt:xo.has("warp")?o=>Q3(o,ti):null,life:Zt,phone:ve,still:Jr})}).then(e=>(jo=e,Be&&(window.HOURS=e),e.sit(!$e.place&&($e.state==="in"||$e.state==="seated")),e)).catch(e=>{P1=null,console.warn("the hours did not load",e)}):null}var mc=null,u3=null;function pw(){let e=$e.place;$n&&(u3||=Ft(()=>import("./loft-sights-XIAIQM2W.js"),"the loft's sights").then(({createLoftSights:t})=>{mc=t({renderer:we,scene:ye,camera:he,sea:Do,post:Ct,groundY:it,still:Jr,pose:e.pose(innerWidth/innerHeight),hour:()=>jo?.turn??0,sails:()=>((jo?.on?jo.U.uDrift.value:0)+co.shift.value)*2*Math.PI,swell:co.grown,plate:co.panoTex,leaper:Zt?.leap,phone:ve}),Be&&(window.LOFTDAY=mc)}).catch(t=>{u3=null,console.warn("the loft's sights did not load",t)}))}var T1=null,d3=!1,A1=null,m3=!1;function hw(){let e=window.HOUSE_WALK?.foot>2.6;e&&!m3&&(m3=!0,Ft(()=>import("./loft-seat-C5UJ2JQ6.js"),"the seat in the loft").then(n=>{A1=n.loftSeat({walk:window.HOUSE_WALK,still:Jr,free:()=>Qr.state==="done"&&!Fe.pending,taken:()=>!!mt?.busy||Qo().asks}),Be&&(window.LOFTSEAT=A1)}).catch(n=>console.warn("no cushions to sit on",n)));let t=$e.place||(e?A1:null),o=(t||$e).far(he.position);if(!t&&o<16&&!P1&&$e.ready()&&!ze.has("capture")&&rf(),T1)return T1.near(o,t);d3||!(t||o<16&&$e.ready())||(d3=!0,Ft(()=>import("./bench-prompt-XFBJIW7L.js"),"the words by the bench").then(({createBenchPrompt:n})=>{T1=n({seat:$e,touch:Eo,taken:()=>!!mt?.busy||!!window.HOUSE_WALK?.walking||Qo().asks||!!document.querySelector(".seat-chip.on")})}).catch(n=>console.warn("no words by the bench",n)))}var O1=!1,F1=Fp({camera:he,fly:Qt,free:()=>Qr.state==="done"&&Qt.on&&$e.state==="free"&&!mt?.busy&&!Fe.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),rc=null,ac=null,hn=null,Y0=[],Nt=[Zt.insects.mesh,Zt.insects.wings],q1,I1=[],$r=null,Z0=null,vr=Gr({at:38,back:32}),sc=Gr({at:54,back:51}),Js=Gr(ve?{at:45,back:40}:{at:90,back:80}),mn=ve&&jn&&!ze.has("fulldetail")?[]:null,vw=ve&&jn&&!ze.has("fulldetail"),jr=!ve&&jn&&!(Be&&ze.get("mirrorlod")==="0")?[]:null,Q0=jr?t3({camera:he,knobs:Ge}):null,p3=[.003,.01],V3=jr?Gr({at:1/0,back:-1/0}):null,yc=ve&&!ze.has("fullmeadow"),Mo=[],Do=null,$n=null,$3=ji(2.45,Qa),{WIND:Rt,Wind:ni,Grass:At,Cloth:Ye}=Xv({islandTop:$3,clothWorkerUrl:new URL("./cloth-worker.js?v="+Ho,import.meta.url).href,syncCloth:ze.has("syncCloth"),field:ve?[96,48]:[160,80]}),{Tree:Gt,TREE_VOLUME:xw,BARK_DECL:gw,BARK_GIRTH:yw}=qv({wind:()=>ni,collide:Lo}),ww=L3.crown,bw=L3.foot,Sw={value:new Pe(.269,.1863,.1262)},h3=null,pn=null,j3=null,Ja=fv(ve?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),wc={value:ve?.06:.25},Zr={value:new Ae(ve?6:5,ve?60:38)},ri={value:ve?.2:1},K3={value:ve?2.04:1e3},bc={value:ve?.26:0};Ni({near:ri.value,far:wc.value,from:Zr.value.x,to:Zr.value.y,feet:bc.value});var Sc=$u[ve?"phone":"desk"],X3={value:new Ae(...Sc.bare)},Y3={value:new ct(...Sc.kin)},Mw={value:new Ae(...Sc.rise)};Bc(Sc.bare);Be&&(window.NEARGRASS={BARE:X3,KIN:Y3,setBare:Bc,near:e=>{ri.value=e,Ni({near:e,far:wc.value,from:Zr.value.x,to:Zr.value.y,feet:bc.value})}});var Gn=ve?Gr({at:80,back:65}):null,ic=ve?Gr({at:1/0,back:-1/0}):null,Zs=null,ei=s3(ze.has("capture"));window.CROWN=pn;var xr={level:{value:.02}};rh(M3,xr.level);var ti=new Ze,nt=ai,Ce={map:{value:null},near:{value:null},matrix:{value:new Ee},size:{value:new Ae(2048,2048)},on:{value:0},lite:{value:ve&&!ze.has("fulldetail")&&!(Be&&ze.get("shlite")==="0")?1:0}},Z3={value:0},pc={value:1},af={value:ve?.35:.25},G1={c:{value:new K},h:{value:new K(1,1,1)}},Xa=null,Go={c:{value:new ct(0,0,1,0)},half:{value:new Ae(0,0)},hc:{value:new ct(0,0,1,0)},hh:{value:new Ae(0,0)}};function Q3(e,t){let o=[.6436,-.7654],n=[-.7654,-.6436],a=e.x+1.75,s=e.z+4.387,r=a*o[0]+s*o[1],i=a*n[0]+s*n[1],m=t.max.y-t.min.y,f=Math.min(1,Math.max(0,(e.y-t.min.y)/m)),p=(b,y,g)=>{let M=Math.min(1,Math.max(0,(g-b)/(y-b)));return M*M*(3-2*M)},c=r/6.87,d=i/4.63,u=b=>Math.min(1.2,Math.max(-1.2,b)),l=-.16*(1-c*c)*p(.45,1,f)+.045*Math.sin(c*5.1+1.3)*p(.4,.62,f),x=.055*f*(.6+.4*Math.sin(c*2.3+.7))*u(d),v=.04*f*(.6+.4*Math.sin(d*2.9+2.1))*u(c),E=n[0]*x+o[0]*v+.018*Math.sin(e.y*1.7+r*.9)*f,w=n[1]*x+o[1]*v+.018*Math.sin(e.y*1.3+i*1.1)*f;return new K(E,l,w)}var Ew={value:Pr.points.slice(0,-1).map((e,t)=>new ct(...e,...Pr.points[t+1]))},_w=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${As}
  ${h0}
  vec2 shDab = vec2(0.);
  uniform float uWt;
  uniform float uMirror;
  uniform float uLod, uLodFar, uLodNear, uLodFeet, uWidenMax; uniform vec2 uLodRamp;
  uniform vec4 uKin; uniform vec2 uBare, uRise;
  uniform float uMirrorKeep, uMirrorScale;
  uniform vec4 uStepC;
  uniform vec2 uStepHalf;
  uniform vec4 uHouseC;
  uniform vec2 uHouseHalf;
  uniform sampler2D uGrassTex;
  uniform vec2 uGrassMin, uGrassSize;
  uniform float uGrassLean, uGrassFlut;
  uniform vec2 uTrunk;
  uniform vec2 uBranch[6];
  uniform float uTreeBase, uTreeH, uFlutter, uTreeW, uLeafScale;
  uniform vec2 uTreeC;
  const float ISLAND_TOP = ${$3.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float bloomPhase(float time, float seed, float offset) {
    return time * (1.30 + 0.70 * seed) + 6.2831853 * offset;
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,v3=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,zw=`
  #ifndef BLADE_FAR
  if (vBladeNear > .001) {
    float e = abs(vBladeSide - .5) * 2.;



    float keepW = mix(.84, 0., smoothstep(.02, .42, vBladeAlong)) * mix(.42, 1., smoothstep(-.005, .055, vBladeAlong));


    float fw = max(fwidth(e), .002), kw = mix(1. + 1.5 * fw, keepW, vBladeNear), a = 1. - smoothstep(kw - 1.5 * fw, kw, e);

    float wide = min(kw, 1.) / max(length(vec2(dFdx(vBladeSide), dFdy(vBladeSide))), 1e-4);
    a *= mix(1., smoothstep(1.7, 2.5, wide), vBladeNear);
    if (a < .02) discard;
    diffuseColor.a *= a;


    vec4 stain=texture2D(uGardenBrush,vec2(vEntryRest.x-.63*vEntryRest.y,vEntryRest.y)*1.78);
    float tip=smoothstep(.06,.385,vBladeAlong);
    vec3 stroke=diffuseColor.rgb*mix(vec3(1.02,1.06,1.05),vec3(1.12,1.10,.94),tip)*(.95+.10*stain.r);
    stroke+=vec3(.095,.105,.035)*tip*tip;

    float through=max(0.,dot(normalize(vBladeW-cameraPosition),normalize(uBladeSun)));
    stroke+=stroke*vec3(.12,.20,.04)*through*through*through*tip;
    diffuseColor.rgb=mix(diffuseColor.rgb,stroke,vBladeNear);
    vec3 dpx = dFdx(vBladeW), dpy = dFdy(vBladeW);
    float a11 = dot(dpx, dpx), a12 = dot(dpx, dpy), a22 = dot(dpy, dpy), det = a11 * a22 - a12 * a12;
    if (det > 1e-14) {
      vec2 sxy = vec2(dFdx(vBladeSide), dFdy(vBladeSide));
      vec3 across = dpx * (a22 * sxy.x - a12 * sxy.y) + dpy * (a11 * sxy.y - a12 * sxy.x);
      float fold = -(vBladeSide - .5) * 2. * dot(normalize(across + 1e-9), normalize(uBladeSun));
      diffuseColor.rgb *= 1. + vBladeNear * (clamp(.30 * fold, -.09, .09));
    }
  }
  #endif`,kw=ve?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.)vDeep*=mix(vec3(1.),mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),here_); }`,Tw="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function ja(e,t,o=!1,n=[1,1,1],a=!1,s=!1,r=!1,i=null){let[m,f,p]=n.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{if((t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=Sn()),c.uniforms.uWt=Rt.t,t==="blade"&&(c.uniforms.uWindMean=Rt.spd,c.uniforms.uGustDir=Rt.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&i&&Object.assign(c.uniforms,i),c.uniforms.uMirror=Z3,c.uniforms.uLod=pc,c.uniforms.uLodFar=wc,c.uniforms.uLodNear=ri,c.uniforms.uLodFeet=bc,c.uniforms.uLodRamp=Zr,c.uniforms.uWidenMax=K3,c.uniforms.uBare=X3,c.uniforms.uKin=Y3,c.uniforms.uRise=Mw,c.uniforms.uMirrorKeep=af,c.uniforms.uMirrorScale=Xu,c.uniforms.uStepC=Go.c,c.uniforms.uStepHalf=Go.half,c.uniforms.uHouseC=Go.hc,c.uniforms.uHouseHalf=Go.hh,io&&t==="blade"&&(Object.assign(c.uniforms,io.uniforms),c.vertexShader=or+En+Ti+c.vertexShader,c.fragmentShader=or+En+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(c.vertexShader=u2+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=vm+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&o&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="cut"){let d=ve?`#define SHADE_AT_POINTS
`:"";c.vertexShader=d+(d&&Ca)+hn.CUT_VERT+c.vertexShader,c.fragmentShader=d+hn.CUT_FRAG+hn.CUT_GLSL+c.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&a&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&s&&r?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=G1.c,c.uniforms.uRootH=G1.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=At.uLean,c.uniforms.uGrassFlut=At.uFlut,c.uniforms.uGrassTex=At.uTex,c.uniforms.uGrassMin=At.uMin,c.uniforms.uGrassSize=At.uSize,c.uniforms.uTrunk=Gt.uTrunk,c.uniforms.uBranch=Gt.uBranch,t==="tree"&&(c.uniforms.uGustDir=Rt.gust),c.uniforms.uTreeBase=Gt.uBase,c.uniforms.uTreeH=Gt.uHeight,c.uniforms.uFlutter=Gt.uFlutter,c.uniforms.uTreeC=Gt.uCentre,c.uniforms.uTreeW=Gt.uWidth,c.uniforms.uLeafScale=Ja.uniforms.uLeafScale,c.uniforms.uShMatrix=Ce.matrix,c.uniforms.uShMap=Ce.map,c.uniforms.uShNear=Ce.near,c.uniforms.uShSize=Ce.size,c.uniforms.uShOn=Ce.on,c.uniforms.uShLite=Ce.lite,(t==="blade"||t==="cut")&&(Object.assign(c.uniforms,uc.uniforms),c.vertexShader=`#define HAS_PART
`+I0()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=nt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+v3+Ca+c.vertexShader,c.fragmentShader=v3+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=Ew,c.uniforms.uRearEntryBounds={value:new ct(Math.min(...Pr.points.map(d=>d[0]))-.6,Math.min(...Pr.points.map(d=>d[1]))-.6,Math.max(...Pr.points.map(d=>d[0]))+.6,Math.max(...Pr.points.map(d=>d[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
`+c.vertexShader,c.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+c.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        }
        ${t==="cut"?hn.CUT_PAINT:""}
        #include <alphatest_fragment>`),c.fragmentShader=ao+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 ${t==="blade"?`diffuseColor.rgb=sceneMeadowPigment(diffuseColor.rgb,vEntryRest);



         #ifdef LOOK_LAWN


         { float lf = smoothstep(45., 110., length(cameraPosition.xz - vEntryRest));
           diffuseColor.rgb*=mix(mix(.72,.97,lf),mix(1.22,1.03,lf),clamp(vBladeH,0.,1.)); }
         #else
         diffuseColor.rgb*=mix(.72,1.22,clamp(vBladeH,0.,1.));
         #endif
         #ifdef LOOK_GROUND
         diffuseColor.rgb=groundPaint(diffuseColor.rgb,vEntryRest);
         #endif
         ${zw}
         diffuseColor.rgb*=vDeep;
         ${Tw}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),c.vertexShader=_w+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        #ifdef ROOT_REL
        float clearance=8.*_root3q.w;
        float hem=min(1.,clearance);
        transformed*=hem;
        #ifdef LOOK_GROUND
        float footSink, bladeWidth;
        float gk = groundBladeScale(_root, length(cameraPosition.xz - _root),footSink,bladeWidth);


        float pasture=.5+.5*sin(.74*_root.x+.48*_root.y)*sin(.58*_root.y-.32*_root.x);
        gk*=.659+.152*pasture;
        bladeWidth*=(.773+.099*pasture);

        { float away_=length(cameraPosition.xz-_root), kin=smoothstep(uKin.z,uKin.w,away_), rise=smoothstep(uRise.x,uRise.y,away_); gk*=mix(uKin.x,1.,rise); bladeWidth*=mix(uKin.y,1.,kin)*mix(1.+.55*kin,1.,rise); }

        if(_root3.y<.135){ float off_=length(cameraPosition.xz-_root); if(off_<16.) bladeWidth*=mix(smoothstep(.02,.30,turfRim(_root,_root3.y,.5)),1.,smoothstep(9.,16.,off_)); }
        transformed *= gk < .02 ? vec3(0.) : vec3(bladeWidth,gk,bladeWidth);
        #endif
        // STATION_ROOT_SCALE
        #ifdef BLADE_NEAR

        vBladeAlong=length(transformed*vec3(${m}, ${f}, ${p}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${f};
        #endif
        transformed += _root3 / vec3(${m}, ${f}, ${p});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${o?"_leaf_pivot":"wpos"});
             ${o?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?hn.cutSway(m,f,p):`



                 #ifdef HAS_HEIGHT




                 float hf = clamp(_height, 0.0, 1.0);
                 #else
                 float hf = smoothstep(ISLAND_TOP - 0.35, ISLAND_TOP + 0.65, wpos.y);
                 float treadDistance=1000.;
                 for(int i=0;i<8;i++) {
                   vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
                   float t=clamp(dot(wpos.xz-a,v)/max(dot(v,v),.00001),0.,1.);
                   treadDistance=min(treadDistance,length(wpos.xz-(a+t*v)));
                 }
                 float compressed=1.-smoothstep(.30,1.05,treadDistance);
                 transformed.y-=hf*.72*.78*compressed/${f};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${f};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${t==="blade"?kw:""}
                 #ifdef ROOT_REL
                 hf *= hem;
                 #endif
                 #if defined(BLADE_NEAR) && !defined(ROOT_REL)
                 vBladeAlong = hf * 1.6;
                 #endif
                 #if defined(LOOK_GROUND) && defined(ROOT_REL)
                 hf *= gk;
                 #endif
                 float sh = hf * sqrt(hf);








                 #ifdef HAS_PHASE
                 float r1 = fract(_phase);
                 float r2 = fract(sin(r1 * 78.233 + 1.7) * 43758.5453);
                 #else







                 float r1 = wnoise(wpos.xz * 0.35);
                 float r2 = wnoise(wpos.zx * 0.29 + 11.7);
                 #endif
                 const float TAU = 6.2831853;
                 #if defined(HAS_ROOT) && defined(HAS_PHASE)








                 float lodDist = length(cameraPosition.xz - _root);
                 #ifdef ROOT_REL


                 shDab = (shadeWander(_root)
                        + .42 * (vec2(r1, r2) - .5)) * smoothstep(1., 5., clearance);
                 #endif
                 float keep = mix(1.0, mix(uLodNear, uLodFar, smoothstep(uLodRamp.x, uLodRamp.y, lodDist)), uLod);
                 float widest = uWidenMax;
                 if (uLodFeet > uLodNear) {
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Dc[0].toFixed(1)}, ${Dc[1].toFixed(1)}, lodDist)), uLod);
                   widest = mix(1.4, uWidenMax, smoothstep(2., 13., lodDist));
                 }



                 float fade=1.-keep, widthShare=keep;
                 if (uMirror > 0.5) {
                   widthShare=min(keep,uMirrorKeep);
                   float farShare=min(uMirrorKeep,.085);
                   keep=min(keep,mix(uMirrorKeep,farShare,smoothstep(2.6,8.,lodDist*uMirrorScale)));
                   fade=widthShare-keep;
                 }
                 if (uMirror < .5) { float come=smoothstep(uBare.x,uBare.y,lodDist)*uLod+1.-uLod; keep*=come; fade=max(fade,1.-come); }
                 if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${ve?".36":".18"}*keep)), keep-r1) : 1.;
                 float spread=min(1.0/widthShare,widest);
                 #ifdef ROOT_REL
                 spread=min(spread,max(1.,clearance));
                 #else



                 vec2 sd = _root - uStepC.xy;
                 vec2 sl = vec2(dot(sd, uStepC.zw), dot(sd, vec2(-uStepC.w, uStepC.z)));
                 if (abs(sl.x) < uStepHalf.x && abs(sl.y) < uStepHalf.y) transformed.xyz = vec3(0.0, -1.0e4, 0.0);



                 vec2 hRoot0 = _root - uHouseC.xy, hEye0 = cameraPosition.xz - uHouseC.xy;
                 vec2 hRoot = vec2(dot(hRoot0, uHouseC.zw), dot(hRoot0, vec2(-uHouseC.w, uHouseC.z))), hEye = vec2(dot(hEye0, uHouseC.zw), dot(hEye0, vec2(-uHouseC.w, uHouseC.z)));
                 if (all(lessThan(abs(hRoot), uHouseHalf)) && all(lessThan(abs(hEye), uHouseHalf + 5.4))) transformed.xyz = vec3(0.0, -1.0e4, 0.0);
                 #endif
                 if(uMirror<.5) spread*=mix(.45,1.,smoothstep(uBare.x,1.9*uBare.y,lodDist));
                 vec2 fromRoot=(wpos.xz-_root)*(spread*grow-1.);
                 transformed.x += fromRoot.x / ${m};
                 transformed.z += fromRoot.y / ${p};
                 #endif


















                 float hgt = hf * 0.72 + 0.02;
                 float cap = hgt * (.28 + .107 * r2);








                 vGust = 0.;
                 float bow = 1.;
                 if (uMirror < 0.5) {
                   #if defined(HAS_ROOT) && defined(HAS_PHASE)
                   vec2 at = _root;
                   #else
                   vec2 at = wpos.xz;
                   #endif
                   float along = dot(at, uGustDir.xy), over = dot(at, vec2(-uGustDir.y, uGustDir.x)), run = along - uGustDir.z;
                   float crest = .5 + .5 * sin(.400 * run + 1.35 * sin(.19 * over + .6 * sin(.05 * run)) + .8 * sin(.083 * over - .021 * uGustDir.z + 1.7));
                   crest *= crest * (1.5 - .5 * crest);
                   vGust = crest * smoothstep(.45, 1.05, spd / max(uWindMean * .62, .25)) * smoothstep(.3, 1.2, uWindMean) * min(uGrassLean * .1, 1.) * (1. - smoothstep(55., 105., distance(cameraPosition.xz, at)));
                   bow += .7 * vGust;
                 }
                 vec2 leanW = lean * sh * uGrassLean * (1.04 + 0.68 * r2) * bow;
                 leanW *= inversesqrt(1.0 + dot(leanW, leanW) / (cap * cap));







                 vec2 flut = vec2(0.0);
                 if (uMirror < 0.5) {
                   float ll = length(lean);
                   vec2 wdir = ll > 1e-5 ? lean / ll : vec2(1.0, 0.0);
                   vec2 wperp = vec2(-wdir.y, wdir.x);
                   float t1 = uWt * (1.5 + r1) + TAU * r2;
                   flut = (wdir * sin(t1)
                         + wperp * (.25 * sin(t1 * 0.79 + TAU * r1 + 1.3))) * uGrassFlut * spd * sh * .33 * (.15 + 1.1 * vGust);
                   float fc = .067 * hgt;
                   flut *= inversesqrt(1.0 + dot(flut, flut) / (fc * fc));
                 }
                 vec2 dspW = leanW + flut;
                 #ifdef HAS_PART
                 if (uMirror < 0.5) {
                   #ifdef HAS_ROOT
                   dspW += partPush(_root) * (0.40 * hgt);
                   #else
                   dspW += partPush(wpos.xz) * (0.40 * hgt);
                   #endif
                 }
                 #endif
                 dspW *= min(1.0, 0.5 * hgt / max(length(dspW), 1e-5));
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${f};
                 vec2 dsp = dspW / vec2(${m}, ${p});`}
             transformed.x += dsp.x;
             transformed.z += dsp.y;`}
        vShCoord = uShMatrix * vec4((modelMatrix * vec4(transformed, 1.0)).xyz + vec3(shDab.x, 0., shDab.y), 1.0);
        #ifdef SHADE_AT_POINTS
        ${t==="cut"?"if(vCutDeep>.5)":""} vShade = pointShade(vShCoord.xyz / vShCoord.w);
        #endif
        #ifdef BLADE_NEAR
        vBladeW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vBladeSide = float(gl_VertexID & 1);
        vBladeNear = uMirror < 0.5 ? 1.0 - smoothstep(2.8, 6.4, distance(cameraPosition, vBladeW)) : 0.0;
        #endif
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var Mc=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Uo.useWorkers?.(Mc);var U1=1,Aw=()=>{U1++===0&&Uo.useWorkers?.(Mc);let e=!0;return()=>{e&&--U1===0&&Uo.useWorkers?.(0),e=!1}},J3=new MessageChannel,ex=[];J3.port1.onmessage=()=>ex.shift()();var Un=()=>new Promise(e=>{ex.push(e),J3.port2.postMessage(0)}),V1=0,J0=async e=>{performance.now()-V1<4||(e&&kt(e),await Un(),V1=performance.now())},Te={t0:ow,tiles:0};if(Be){let e=(t,o,n)=>{let a=t[o];a&&(t[o]=function(...s){let r=performance.now();Te[n+"First"]||(Te[n+"First"]=r),Te[n+"N"]=(Te[n+"N"]||0)+1;let i=a.apply(this,s);return i&&i.then?i.then(m=>(Te[n+"Last"]=performance.now(),m)):i})};e(Uo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var hc=new Ei().setMeshoptDecoder(Uo),Ya=H3?await D3(Z1,rw):null;Ya&&(hc.setKTX2Loader(Ya),Ya.init&&fu(Ya));var et=ze.get("fish")!=="0"?f2({scene:ye,time:Rt.t,light:e=>wo(e,nt,Ce,bt)}):null;et&&Nt.push(et.group);var mt=null,Rw=Be&&ze.has("meadowrest")&&!vc&&!yc,tx=yc&&!vc?Q4():{url:J4,abs:ew},ox=()=>Promise.all([Bi({...tx,cache:"background"},()=>{}),Rw?Bi({url:tw,abs:z3,cache:"background"},()=>{}):null]);async function x3([e,t],o){Te.meadowFetched=performance.now();let n={rest:t,twins:t?0:yc?N0:65536,workerUrl:new URL("./meadow-worker.js?v="+Ho,import.meta.url).href,workers:o},a=vc?hc:new Ei().register(s=>n.plugin=new U0(s,n));try{let s=await a.parseAsync(e,"./");return n.plugin&&(Te.meadowDecode=Math.round(n.plugin.ms)),Te.meadowParsed=performance.now(),s}finally{n.rest=null}}var ec,Za=null;k3.then(()=>{Za=ox(),Za.catch(()=>{})});var cc=await Y1;Y1=null;kt({type:"stage",stage:"decoding"});Te.fetched=performance.now();cc&&(X1(),await k3);cc&&hc.parse(cc,"./",async e=>{cc=null,Te.parsed=performance.now(),!vc&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!ze.has("interior")&&!navigator.connection?.saveData&&(ec=Za.then(h=>x3(h,1)),ec.catch(()=>{}),Za=null),await Z4,kt({type:"stage",stage:"building",frac:0}),await Un();let t=e.scene;e=null,xm(t,Le,Qa);let o=t.getObjectByName(le.nodes.house);o?.updateWorldMatrix(!0,!1);let n=o?.matrixWorld.clone().invert().elements,a={},s=new Map;{let h=[];t.traverse(z=>{z.isMesh&&z.userData.lodOf!==void 0&&h.push(z)});for(let z of h){let S=s.get(z.userData.lodOf)||{};z.userData.error?(S.fine||=[]).push({error:z.userData.error,index:z.geometry.index}):S[z.userData.lodLevel]=z.geometry.index,s.set(z.userData.lodOf,S),z.removeFromParent()}h.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let r=h=>{let z=h;for(;z.parent;)z=z.parent;return z},i=async h=>{if(!h.isMesh)return;let z=h.geometry.userData&&h.geometry.userData.quant;if(z&&!h.geometry.userData.dequantized){h.geometry.userData.dequantized=!0;let X=performance.now();for(let[ae,ce]of Object.entries(z)){let re=performance.now(),ee=ae==="POSITION"?"position":ae==="TEXCOORD_0"?"uv":ae.startsWith("TEXCOORD_")?"uv"+ae.slice(9):ae.toLowerCase(),I=h.geometry.attributes[ee];if(!I)continue;let Z=I.isInterleavedBufferAttribute?I.data.array:I.array;if(!(Z instanceof Int16Array))continue;let F=I.itemSize,O=I.count,U=new Float32Array(O*F),ie=I.isInterleavedBufferAttribute?I.data.stride:F,de=I.isInterleavedBufferAttribute?I.offset:0,me=ce.c,Q=ce.h.map(se=>se/32767);for(let se=0;se<O;se+=16384){se&&await J0();let ue=Math.min(O,se+16384);for(let xe=se,Se=de+se*ie;xe<ue;xe++,Se+=ie)for(let Me=0;Me<F;Me++){let Re=Z[Se+Me];U[xe*F+Me]=me[Me]+Q[Me]*(Re<-32767?-32767:Re)}}h.geometry.setAttribute(ee,new ge(U,F)),Be&&(Te.dequantDetail=Te.dequantDetail||[]).push([h.name,ae,+(performance.now()-re).toFixed(1),I.isInterleavedBufferAttribute?"IL":"BA"])}let oe=h.material?.name;if(oe===le.materials.houseRoofBoards&&w2(h.geometry.attributes.position),oe===le.materials.houseRoofBoards&&(ip(h.geometry),sp(h.geometry)),(oe===le.materials.houseRoofBoards||oe===le.materials.houseRoofEdgeTrim||oe?.startsWith(le.prefixes.housePlaster))&&ap(h.geometry.attributes.position),oe?.startsWith(le.prefixes.housePlaster)){let ae=Rp(h.geometry);Be&&ae&&(Te.posts=ae),Ap(h.geometry,ge)}let J=performance.now();h.geometry.boundingBox=null,h.geometry.boundingSphere=null,h.geometry.attributes._tree_id||h.geometry.computeBoundingSphere(),Be&&(Te.dequant=Te.dequant||[]).push([h.name,Math.round(performance.now()-X),"sphere",Math.round(performance.now()-J)])}if(h.material?.name?.endsWith(le.substrings.oil)){if(!pn){h.visible=!1;return}h.geometry=h.material.name.includes(le.substrings.leaf)?pn.leaf:pn.wood;for(let X=h;X&&X!==t;X=X.parent)X.position.set(0,0,0),X.quaternion.identity(),X.scale.set(1,1,1),X.updateMatrix();h.updateWorldMatrix(!0,!1)}if(h.name.includes(le.substrings.clothes)){let X=h.geometry.attributes.normal;if(X&&!(X.array instanceof Float32Array)){let oe=new Float32Array(X.count*3);for(let J=0;J<X.count;J++)for(let ae=0;ae<3;ae++)oe[J*3+ae]=X.getComponent(J,ae);h.geometry.setAttribute("normal",new ge(oe,3))}}if(h.name.includes(le.substrings.bench)){h.position.set(26.8,h.position.y,-2.3),h.updateWorldMatrix(!0,!1),h.geometry.dispose();let X=h.matrixWorld.elements,oe=h.scale;h.geometry=p2(oe,ve,(J,ae)=>it(X[0]*J/oe.x+X[8]*ae/oe.z+X[12],X[2]*J/oe.x+X[10]*ae/oe.z+X[14])-X[13])}h.name.includes(le.substrings.clothes)&&uh(h,it),h.material?.name===le.materials.pier&&(h.geometry.dispose(),h.geometry=lh(ve)),h.material?.name===le.materials.boat&&(h.geometry.dispose(),h.geometry=oh(ve));let S=h.material,k=S&&(S.emissiveMap||S.map)||null;k&&(k.colorSpace=Zo,h.userData.uniformPlaster=!!S?.name?.startsWith(le.prefixes.housePlaster),S?.name?.startsWith(le.prefixes.housePart)&&(k.anisotropy=Math.min(8,we.capabilities.getMaxAnisotropy()))),xo.has("warp")&&S?.name?.startsWith(le.prefixes.housePart)&&(h.userData.houseWarp=!0,h.updateWorldMatrix(!0,!1),h.geometry.boundingBox||h.geometry.computeBoundingBox(),ti.union(h.geometry.boundingBox.clone().applyMatrix4(h.matrixWorld))),h.geometry.attributes.color_1&&(h.geometry.setAttribute("color",h.geometry.attributes.color_1),h.geometry.deleteAttribute("color_1"));let T=!!h.geometry.attributes.color,H=!!S?.name?.includes(le.substrings.bark),N=!!S?.name?.includes(le.substrings.leaf),A=!!S?.name?.endsWith(le.substrings.oil)&&(H||N);A&&N&&(k=null);let W=Object.keys(le.pictures).find(X=>k?.name===le.pictures[X]);W&&(k=km(W),k.anisotropy=Math.min(8,we.capabilities.getMaxAnisotropy()));let R=N;if(!R&&S?.name?.includes(le.substrings.petal)){h.visible=!1;return}if(h.name===le.nodes.water){$n=Nv({renderer:we,camera:he,scene:ye,memoryTier:ve,time:Rt.t,shadow:Ce,boatWaterline:M3,sun:nt,dev:Be&&ze.get("wdev")?ze.get("wdev").split(","):[],ground:io,seen:X=>Ge.lakeSeen===!1||cw(X,!window.HOUSE_WALK?.ajar&&$r?.from(X.position)?$r:null),mirror:{MIRROR:Z3,MIRROR_KEEP:af,LOD:pc,knobs:Ge,applyBladeLod:Wc,skip:Mo,leaf:Ja,holdFrame:()=>($1&1)===1,lods:Gn||Q0}}),Do=$n.mesh,Zt.setRipples($n.ripples),h.visible=!1,h.userData.replaced=!0;return}let B=new lt({map:k,vertexColors:R||H?T:T&&!k,side:je,fog:!0});B.name=S?.name||"",S?.name===le.materials.pier&&fh(B,xr.level),S?.userData.tint&&B.color.setRGB(...S.userData.tint);let D=S?.name===le.materials.housePaintRetint||S?.name===le.materials.houseRearDoor;if((D||S?.name?.startsWith(le.prefixes.houseWindow)&&h.geometry.attributes.position.count===4)&&(h.geometry.boundingBox||h.geometry.computeBoundingBox(),Wd(h.geometry.boundingBox,D)),(S?.name===le.materials.boat||S?.name===le.materials.rope)&&sh(B,h,S.name===le.materials.rope),S?.name===le.materials.rope&&Mo.push(h),!k&&!T&&S&&B.color.copy(S.emissive&&S.emissive.getHex()?S.emissive:S.color),R&&(h.renderOrder=1),R&&(h.userData.treeCards=!0),H&&(h.userData.treeBark=!0),S?.name?.startsWith(le.prefixes.houseWindow)){h.geometry.boundingBox||h.geometry.computeBoundingBox();let X=Hd(h.geometry.boundingBox);h.geometry.attributes.position.count>4&&(B.polygonOffset=!0,B.polygonOffsetFactor=1,B.polygonOffsetUnits=0,h.renderOrder=.5),B.onBeforeCompile=oe=>{oe.uniforms.uWindowSky=N1,oe.uniforms.uSkyShift=co.shift,oe.uniforms.uSkyNear=co.near,oe.uniforms.uVisibleSun=ai,oe.uniforms.uVisibleSunOn=J1;let J=S0.materials[S.name]||{reflection:1,blur:1};oe.uniforms.uGlazing={value:new Ae(J.reflection,J.blur)},oe.uniforms.uRoomPaint=xc,oe.uniforms.uWoodTile=ut,oe.uniforms.uDrape={value:X},oe.uniforms.uRoomSettings={value:new Ae(J.interior||0,J.roomVariation||0)},oe.uniforms.uBlindOpening={value:J.blindOpening||0},oe.uniforms.uFrontDaylight={value:J.frontDaylight||0},oe.uniforms.uRoomSun=nt,oe.uniforms.uFrontGlazing={value:J.frontGlazing||0},oe.uniforms.uSideCurtains={value:J.sideCurtains||0},oe.uniforms.uGlazingLift={value:J.lift||0},oe.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),oe.fragmentShader=lu+zi+ki+Bd+qt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+oe.fragmentShader.replace("#include <opaque_fragment>",`
          vec2 q = vGlassUv;

          if(uFrontDaylight>0.) q.y=1.-q.y;
          float px = smoothstep(.060,.074,q.x)*(1.0-smoothstep(.468,.485,q.x))
                   + smoothstep(.530,.549,q.x)*(1.0-smoothstep(.928,.946,q.x));
          float py = smoothstep(.039,.056,q.y)*(1.0-smoothstep(.480,.497,q.y))
                   + smoothstep(.517,.534,q.y)*(1.0-smoothstep(.937,.955,q.y));
          vec3 eye = normalize(cameraPosition-vGlassWorld);
          vec3 n = normalize(vGlassNormal);
          n = dot(n,eye) < 0. ? -n : n;
          vec2 paneId=step(vec2(.5),q);
          vec3 acrossGlass=normalize(cross(vec3(0,1,0),n));
          float ripple=sin(q.y*18.+paneId.x*1.8)*.005+sin(q.x*23.+paneId.y*2.3)*.003;
          vec3 glassNormal=normalize(n+acrossGlass*ripple+vec3(0,sin(q.y*13.)*.003,0));
          vec3 ray = reflect(-eye,glassNormal);
          float u = fract(atan(ray.x,ray.z)/6.28318530718);
          float v = (ray.y/max(length(ray.xz),.001)/.747+.216134)/(.548344+.216134);
          v = v < .717 ? v : .717+(v-.717)/1.22;
          vec2 envUv = skySway(vec2(u,clamp(v,.16,.97)));
          vec3 sky = texture2D(uWindowSky,envUv).rgb*.5;
          sky += texture2D(uWindowSky,envUv+vec2(.0025,.004)*uGlazing.y).rgb*.25;
          sky += texture2D(uWindowSky,envUv-vec2(.0025,.004)*uGlazing.y).rgb*.25;
          sky=paintedSun(ray,cloudWash(skyJoin(sky,envUv),v),uSkyShift);
          sky=mix(sky,vec3(.62,.68,.78),uGlazingLift);
          float fresnel = .177+.40*pow(1.0-abs(dot(n,eye)),5.0);


          float exposedGlass = smoothstep(.60,.88,diffuseColor.b/max(diffuseColor.r,.001));


          vec3 across=normalize(cross(vec3(0,1,0),n));
          float faceOn=max(.28,abs(dot(eye,n)));
          vec2 roomShift=vec2(dot(eye,across),eye.y)/faceOn;
          vec2 roomUv=vec2((q.x-.50)*1.8,q.y)*.76+vec2(.12,.12);
          if(uBlindOpening>0.0) roomUv=q*.76+vec2(.12,.12);
          if(uFrontDaylight>0. && uBlindOpening>0.) roomUv=vec2(q.x,q.y/max(uBlindOpening,.001))*.76+vec2(.12,.12);
          if(uSideCurtains>0.) roomUv=vec2((q.x-.5)*1.6+.5,q.y*.86+.07);
          roomUv-=clamp(roomShift,vec2(-1.6),vec2(1.6))*.09;
          roomUv.x+=uRoomSettings.y;
          vec3 room=texture2D(uRoomPaint,clamp(roomUv,vec2(.025),vec2(.975))).rgb;
          float opening=smoothstep(.51,.54,q.x);
          if(uBlindOpening>0.0) opening=1.0-smoothstep(uBlindOpening-.015,uBlindOpening,q.y);

          if(uSideCurtains>0.) {


            float edge=.155+.155*pow(clamp(abs(q.y-.535)/.46,0.,1.),.70);
            opening=smoothstep(edge,edge+.025,q.x)*(1.-smoothstep(1.-edge-.025,1.-edge,q.x));
          }
          float roomMask=px*py*opening*uRoomSettings.x;


          float roomSun=max(0.,dot(n,normalize(uRoomSun)));
          vec3 daylightRoom=room*(.95+.30*roomSun)+vec3(.105,.067,.035);
          vec3 roomLight=mix(room*.62,daylightRoom,uFrontDaylight);
          if(uFrontGlazing>0.) {

            float cloth=(1.-opening*uSideCurtains)*px*py;
            vec3 linen=outgoingLight*1.08;
            float tone=dot(linen,vec3(.2126,.7152,.0722));
            linen=mix(linen,vec3(tone)*vec3(1.06,1.0,.90),.28);
            outgoingLight=mix(outgoingLight,linen,cloth);

            roomLight=room*.56+vec3(.16,.125,.075);
          }
          outgoingLight=mix(outgoingLight,roomLight,roomMask*.34);
          exposedGlass=mix(exposedGlass,opening,uRoomSettings.x);
          float sheen = mix(.22,1.0,exposedGlass)*uGlazing.x;
          float reflectionWeight=clamp(fresnel*sheen,0.,.56);
          if(uFrontGlazing>0.) {


            reflectionWeight=clamp((.46+.34*pow(1.-abs(dot(n,eye)),5.))*uGlazing.x,0.,.72);
          }

          float slant=q.x*.41+q.y+.17*dot(eye,across)+.041*paneId.x;
          float shine=(1.-smoothstep(.012,.095,abs(slant-.897)));
          outgoingLight = mix(outgoingLight,sky*.92,px*py*reflectionWeight);
          outgoingLight+=shine*vec3(.072,.079,.081)*px*py;
          {

            vec2 pane=fract(vec2(q.x,uFrontDaylight>0.?q.y:1.-q.y)*2.);
            float film=(1.-smoothstep(.0,.30,pane.y))*(.45+.55*(1.-smoothstep(.0,.32,min(pane.x,1.-pane.x))));
            film*=.75+.25*sin(pane.x*23.+q.y*7.);
            outgoingLight*=mix(vec3(1.),vec3(.66,.64,.58),film*px*py*.384); }
          ${xo.has("house")?`{






            vec2 dqx=dFdx(q), dqy=dFdy(q); float dq=dqx.x*dqy.y-dqx.y*dqy.x;
            vec3 dPu=(dFdx(vGlassWorld)*dqy.y-dFdy(vGlassWorld)*dqx.y)/dq, dPv=(dFdy(vGlassWorld)*dqx.x-dFdx(vGlassWorld)*dqy.x)/dq;
            vec3 wc=vGlassWorld-dPu*(q.x-.5)-dPv*(q.y-.5);
            float wid=fract(sin(dot(wc,vec3(1.31,2.17,.73)))*7.3+dot(wc,vec3(.37,.61,.29)));
            vec3 sunL=normalize(uRoomSun); vec3 acrossW=normalize(cross(vec3(0,1,0),n));
            float facing=dot(n,sunL), slide=dot(acrossW,sunL);
            float w=clamp(.06+.55*abs(slide)/max(facing,.12),.06,.62)*(.85+.3*wid);
            float sx=dot(dFdx(vGlassWorld),acrossW)*dFdx(q.x)+dot(dFdy(vGlassWorld),acrossW)*dFdy(q.x);
            float xr=sx>=0.?q.x:1.-q.x;
            float xs=slide>0.?xr:1.-xr;
            float yUp=uFrontDaylight>0.?q.y:1.-q.y;
            float jamb=smoothstep(1.-w-.07,1.-w+.07,xs);
            float lintel=smoothstep(.80-.10*wid,.95,yUp)*.75;
            float shade=max(max(jamb,lintel),1.-smoothstep(-.05,.12,facing));
            float edgeIn=min(min(q.x,1.-q.x),min(yUp,1.-yUp));
            shade=max(shade,(1.-smoothstep(.0,.16,edgeIn))*.45);








            float kitchen=float(uDrape==2.), tall=mix(1.6,1.16,kitchen), wide=mix(1.6,10.,kitchen);
            vec3 dir=-eye, p0=vec3((2.*xr-1.)/wide,(2.*yUp-1.)/tall,0.);
            vec3 dIn=vec3(dot(dir,acrossW)/(wide*.425),dir.y/(tall*.575),max(dot(eye,n),.05)/2.6);

            vec3 tb=(1.-sign(dIn)*p0)/max(abs(dIn),vec3(.00001)); float tHit=min(min(tb.x,tb.y),1./dIn.z);
            vec3 hit=p0+dIn*tHit;
            vec2 sc=1./(1.+hit.z*(1./vec2(.86,.60)-1.));
            vec2 roomUv=vec2(.43+hit.x*sc.x*(hit.x>0.?.57:.43),.75+hit.y*sc.y*(hit.y>0.?.25:.75));
            vec3 roomC=texture2D(uRoomPaint,clamp(roomUv,vec2(.01),vec2(.99))).rgb*(.32+.14*wid);


            float openSky=(1.-.54*hit.z)*(.46+.54*yUp);
            float spill=max(0.,facing)*(1.-max(jamb,lintel))*(1.-.68*hit.z);
            roomC *= 1.22+.45*openSky+.33*spill;
            roomC += vec3(.041,.053,.063)*openSky+vec3(.062,.044,.023)*spill*(1.-yUp);
            roomC+=kitchen*vec3(.34,.185,.060)*exp(-2.6*dot(hit.xy*vec2(2.,1.)-vec2(.10,.55),hit.xy*vec2(2.,1.)-vec2(.10,.55)))*(.35+.65*hit.z);
            if(kitchen>.5&&hit.z>.995) roomC=kitchenShelf(roomC,hit.xy*vec2(4.25,.67),wid,1.7*fwidth(q.x));
            ${Dd}

            glassC=mix(glassC,glassC*vec3(.49,.43,.37),shade*mix(.56,.78,max(jamb,lintel)));

            float refl=clamp((.16+.42*pow(1.-abs(dot(n,eye)),5.))*uGlazing.x*(1.-.35*cov),0.,.56);
            glassC=mix(glassC,sky,refl);



            { float sl=xr*.9-yUp*.55+1.6*dot(reflect(-eye,n),acrossW)+.25*wid;
              float gl=(1.-smoothstep(.0,.07,abs(fract(sl*.8)-.5)))*.10+(1.-smoothstep(.0,.02,abs(fract(sl*.8+.09)-.5)))*.06;
              glassC+=vec3(1.,.96,.88)*gl*(.55+.45*smoothstep(.0,.5,facing)); }
            glassC*=.94+.12*wcNoise(q*vec2(90.,120.));



            vec2 lo=mix(vec2(.060,.039),vec2(.530,.517),paneId);
            vec2 hi=mix(vec2(.485,.497),vec2(.946,.955),paneId);
            vec2 d=min(q-lo,hi-q);
            float edge=min(d.x,d.y);
            float top=uFrontDaylight>0.?hi.y-q.y:q.y-lo.y;
            float detail=(1.-smoothstep(.011,.05,max(fwidth(q.x),fwidth(q.y))));
            float lip=1.-smoothstep(.003,.012,abs(edge-.014));
            float bar=1.-smoothstep(.004,.064,top);
            glassC*=1.-detail*(.29*bar+.22*(1.-smoothstep(.0,.032,edge)));
            glassC+=detail*lip*(.065+.22*refl)*mix(vec3(.82,.85,.94),sky,.31);
            float bead=1.-smoothstep(.001,.008,abs(edge+.009));
            outgoingLight*=1.-detail*.34*(1.-smoothstep(.002,.013,abs(edge)));
            outgoingLight+=vec3(.13,.098,.054)*bead*detail*(.62+.38*fold);
            {
              vec2 g_=vec2(q.x*.85,q.y*1.15); float level_=max(step(q.y,.056),step(.937,q.y)); level_=max(level_,step(abs(q.y-.507),.03)); outgoingLight=mix(woodPaint(vec3(.150,.092,.048),mix(g_.yx,g_,level_),floor(wid*7.)+level_,0.,length(vec2(dFdx(g_.x),dFdy(g_.y))))*(.62+.62*max(0.,facing)),outgoingLight,px*py); }
            outgoingLight=mix(outgoingLight,glassC,px*py); }`:""}
          #include <opaque_fragment>`)},B.customProgramCacheKey=()=>"painted-window-glass-v368d",ba(B)}h.userData.uniformPlaster&&np(B,Le,Fl,nt,Ce,ao,bt);let L=!!S?.name?.startsWith(le.prefixes.houseChimney),C=!!S?.name?.startsWith(le.prefixes.houseFlashing);L&&(h.geometry.dispose(),h.geometry=bu(ve)),(L||C)&&T2(B,Le,nt,Ce,ao,bt,C);let P=h.name.includes(le.substrings.bench);P&&v2(B,nt,Ce,ao,bt);let q=!!S?.name?.startsWith(le.prefixes.houseGarden);if(q&&f0(B,nt,Ce,ao,bt,null,S.name===le.materials.doorStep),S?.name?.startsWith(le.materials.houseSillFlowers)&&(h.visible=!1,h.userData.replaced=!0),h.material=B,h.userData.basic=B,h.userData.oilTree=A,h.userData.keepPainted=q||P||L||C||h.userData.uniformPlaster||T&&!k||!A&&(H||N),Y0.push(h),F2(h.name,S?.name)){if(h.castShadow=!(ve&&(H||h.name.includes(le.substrings.clothes))),h.receiveShadow=!0,ve&&(H||h.name.includes(le.substrings.clothes))&&Mo.push(h),ve&&H&&(h.userData.lightenRatio=.1,h.userData.lightenError=.06),ve&&h.name.includes(le.substrings.clothes)&&(h.userData.lightenRatio=.3),h.name.includes(le.substrings.house)?(f3(h,Lo.pad,"house"),$e.addOccluder(h)):h.name.includes(le.substrings.bench)&&f3(h,Lo.pad),h.name.includes(le.substrings.bench)){let X=new K(1,0,0).transformDirection(h.matrixWorld),oe=new K(0,0,1).transformDirection(h.matrixWorld),J=h.geometry.boundingBox.getCenter(new K).applyMatrix4(h.matrixWorld),ae=h.geometry.attributes.position,ce=new K,re=-1e9;for(let I=0;I<ae.count;I++)re=Math.max(re,ce.fromBufferAttribute(ae,I).applyMatrix4(h.matrixWorld).y);let ee=new Map;for(let I=0;I<ae.count;I++){if(ce.fromBufferAttribute(ae,I).applyMatrix4(h.matrixWorld),ce.y<re-.12)continue;let Z=ce.clone().sub(J).dot(X),F=Math.round(Z/.05),O=ee.get(F);(!O||ce.y>O.y)&&ee.set(F,{a:F*.05,y:ce.y,f:ce.clone().sub(J).dot(oe)})}k1("setPerch",{c:J,along:X,front:oe,bins:[...ee.values()].sort((I,Z)=>I.a-Z.a)})}else h.name.includes(le.substrings.clothes)&&fw(h,Ev);h.name.includes(le.substrings.bench)&&$e.addBench(h)}else h.receiveShadow=!0;if(A&&N&&(h.receiveShadow=!0),h.name===le.nodes.meadow||h.parent?.name===le.nodes.meadow){let X=r(h).getObjectByName(le.nodes.meadowTable);if(!(X&&(X.geometry||X.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return Fh({o:h,mat:B,name:S?.name,table:X,meshes:Y0,homeInverse:n,groundY:it,ground:io,footprint:et?.footprint,half:yc,maxWidth:K3.value,knobs:Ge,rootQuant:G1,windify:ja,breathe:J0,expanded:()=>{Te.meadow=performance.now()}})}if(h.name===le.nodes.meadowTable||h.parent?.name===le.nodes.meadowTable){h.visible=!1;return}if(h.parent&&h.parent.name===le.nodes.island&&k){if(io){let X=Iu(h,n,gr.island,xr.level.value);wo(X.material,nt,Ce,bt,{leafy:!0,low:!0}),ye.add(X),Nt.push(X)}et&&et.sampleGround(h),Lo.grid||setTimeout(()=>{Lo.grid||uw(h)},1500)}else if(h.name===le.nodes.tree||H){Gt.init(pn.box),Lo.trunk={x:Bt[0]+.2,z:Bt[2]+.03,r:_v,top:Gt.base+.55*Gt.height};let X=tl(h.geometry);ja(B,"tree",!1,[1,1,1],!1,!1,!1,X);let oe=new yi({depthPacking:hi,side:je});ja(oe,"tree",!1,[1,1,1],!1,!1,!1,X),oe.customProgramCacheKey=()=>"wood-depth-v755";{let J=B.onBeforeCompile;B.onBeforeCompile=ae=>{J(ae),ae.uniforms.uBarkFlat=Sw,ae.vertexShader=gw+ae.vertexShader.replace("#include <project_vertex>",yw+"#include <project_vertex>"),ae.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ae.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}h.customDepthMaterial=oe}else if(R){let X=tl(h.geometry);ja(B,"tree",el(h.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,X);let oe=B.onBeforeCompile;if(B.onBeforeCompile=J=>{oe(J),A&&_m(J,{volume:xw,sun:nt,live:bt,points:ve,read:ao,asked:Ca})},A){let J=new yi({depthPacking:hi,side:je});ja(J,"tree",el(h.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,X),J.customProgramCacheKey=()=>"leaf-depth-"+h.name,h.customDepthMaterial=J}B.customProgramCacheKey=()=>"treecards-"+h.name,console.log(`tree cards: ${h.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${Gt.height.toFixed(1)} m x ${Gt.uWidth.value.toFixed(1)} m`)}else h.name.includes(le.substrings.clothes)&&(h.userData.shadowDynamic=!0,Sd(B),Ye.pending=h);let Y=T&&!k&&!q&&!(S?.name||"").startsWith(le.prefixes.housePart),j=h.userData.uniformPlaster||L||C||P||q||R||Y;j||wo(B,nt,Ce,bt,{wind:h.name===le.nodes.tree||H,turf:h.parent?.name===le.nodes.island,glass:!!S?.name?.startsWith(le.prefixes.houseWindow),roof:S?.name===le.materials.roofPaint1||S?.name===le.materials.roofPaint2,bark:H,soft:h.name.includes(le.substrings.clothes),stiff:ve&&h.name.includes(le.substrings.clothes),skim:S?.name===le.materials.boat||S?.name===le.materials.pier,returns:S?.name===le.materials.houseEavesFront,trim:S?.name===le.materials.houseRoofEdgeTrim,houseCentre:new K(...Fl.center),ground:h.parent?.name===le.nodes.island?io:null,bank:{level:xr.level,time:Rt.t},sward:ve,breeze:Rt}),h.userData.keepPainted=!0,h.userData.shadowRole={material:S?.name,cast:h.castShadow,receive:h.receiveShadow,response:R?"translucent canopy":Y?"meadow":j?"authored sun/fill":"shared sun/fill"};let $=h.geometry.userData.lod&&s.get(h.geometry.userData.lod.id),ne=h.userData.uniformPlaster?"walls":S?.name===le.materials.roofPaint1?"roof":null;if(ne){a[ne]=h;let X=h.geometry.attributes.position;for(let oe of new Set([h.geometry.index,$?.near,$?.far]))oe?.array&&nd(oe.array,J=>X.getZ(J)+3.52)}od(a.roof,a.walls),S?.name===le.materials.ground&&B.side===je&&(B.side=uf,B.shadowSide=je,rd(h,B,Le)),$&&Gn?$.near?h.userData.lodPending={near:$.near,far:$.far||null,fine:$.fine}:$.far&&(h.userData.lod={near:h.geometry.index,far:$.far,on:"near"},Gn.add(h)):mn&&!$&&!Y&&!R&&h.geometry.index&&h.geometry.index.count>=S1*3&&mn.push(h),jr&&!Y&&!R&&h.geometry.index&&h.geometry.index.count>=S1*3&&jr.push(h)},m=await ss(ww,"the crown's wood");m&&await Uo.ready,pn=m&&qm(Fm(Uo,m),{keep:ve?Ja.keep:1,phone:ve});let f=[];t.traverse(h=>{h.isMesh&&f.push(h)});let p=[],c=performance.now();for(let h=0;h<f.length;h++){let z=f[h];performance.now()-c>4&&(kt({type:"stage",stage:"building",frac:h/f.length}),await Un(),c=performance.now()),V1=performance.now();let S=performance.now();await i(z),Be&&p.push([z.name,Math.round(performance.now()-S)])}Be&&(Te.visits=p.sort((h,z)=>z[1]-h[1]).slice(0,8)),Te.visited=performance.now(),ye.add(t),Nt.push(t),Fe.doors=(()=>{let h=t.getObjectByName(le.nodes.house);return h?No.map(z=>h.localToWorld(new K(...z.at))):[]})(),o&&(Fe.view=Jv(o,gt)),Fe.door=Fe.doors[0]||null;{let h=t.getObjectByName(le.nodes.house);if(h){h.updateWorldMatrix(!0,!1);let z=h.matrixWorld.clone().invert(),S=new K;Zt.setKeepOut((k,T)=>(S.set(k,h.matrixWorld.elements[13],T).applyMatrix4(z),S.x>-5.3&&S.x<8.32&&S.z>-8.18&&S.z<1.16))}}hv(Fe,{phone:vw,still:ze.has("capture"),off:ze.has("nohouse"),plain:hc,ktx2Code:()=>lc?Promise.resolve():B1(),decodeWorkers:Aw,letGo:()=>$o.releaseMovement(),withTextures:async()=>new Ei().setMeshoptDecoder(Uo).setKTX2Loader(await D3(lc||B1())),room:()=>({yieldTask:Un,THREE:Le,scene:ye,still:Tt,levelsWorker:ze.has("nolevels")?null:new URL("./simplify-worker.js?v="+Ho,import.meta.url).href,root:t,collide:Lo,memoryTier:ve,lookat:fc,pose:ze.get("interior"),renderer:we,camera:he,fly:Qt,clipAlso:[le.nodes.meadow,le.nodes.island],roof:{box:ti,names:le}})}),(ze.has("interior")||Be&&ze.has("scroll"))&&Fe.load();let d=()=>{--U1===0&&Uo.useWorkers?.(0),Ya&&Ya.dispose()},u=async()=>{let h=S=>kt({type:"stage",stage:"warming",frac:S}),z;for(let S=0;S<2;S++)try{h(.035),z=await(ec||(Za||ox()).then(k=>x3(k,Mc)));break}catch(k){console.warn("meadow load",k),await Promise.allSettled([Wi(tx.abs),Wi(z3)])}finally{ec=Za=null}if(d(),!z){pv("The meadow could not load.");return}{h(.09);let S=z.scene;z=null,S.userData.terrainProfile!==Qa.version&&console.warn("meadow: terrain profile "+S.userData.terrainProfile+" vs the core's "+Qa.version);let k=[];S.traverse(T=>{T.isMesh&&k.push(T)});for(let T of k)await J0(),await i(T);if(h(.19),et&&et.clearMeadow(S,Yu),ha(S,new Set),zn.length&&!ze.has("capture")){S.updateMatrixWorld(!0);let T=zn[0].mesh,H=Zu().filter(N=>N!==T.material).map(N=>sd(T,N));await Oi(Le,we,ye,S,H,"meadow",null,N=>h(.19+.19*N)).catch(N=>console.warn("meadow staging",N)),vd(S)}ye.add(S),Nt.push(S),Te.meadowReady=performance.now(),Vu().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let h=null,z=null;if(t.traverse(k=>{k.isMesh&&k.userData.treeBark&&(h=k),k.isMesh&&k.userData.treeCards&&(z=k)}),z&&pn){let k=Tm(z.geometry,"_leaf_seed");Ja.attach(z,T=>k.getX(T),!0),j3=Vm(z)}h&&pn&&(h.userData.lod={near:h.geometry.index,far:pn.far,on:"near"},vr.add(h),z1(h,pn.far));let S=h&&await ss(bw,"the tree's foot");if(S&&(await Uo.ready,h3=Hm(h,Lm(Uo,S),ve)),h&&!h.castShadow){let k=Ad(h.geometry.attributes.position,[31.38,Rm+.5,-3.01],10.5);k&&(ye.add(k),Mo.push(k))}}Te.twigs=performance.now(),await Un();let l=Mu(t,le);if(l){if(xo.has("warp"))for(let h of l.spots)h.add(Q3(h,ti));k1("setRoof",l.spots,l.yaw)}t.traverse(h=>{h.isMesh&&h.material?.name===le.materials.chimneyFlue&&h.material.color.setHex(1971729)});{let h=t.getObjectByName(le.nodes.house),z=null;if(t.traverse(S=>{S.isMesh&&S.material?.name===le.materials.doorStep&&(z=S)}),h){h.updateWorldMatrix(!0,!1);let S,k,T=[];h.traverse(q=>{q.material?.name?.startsWith(le.prefixes.houseWindow)&&q.geometry.attributes.position.count===4&&T.push(q),q.material?.name===le.materials.houseRearDoor&&(S=q),q.material?.name===le.materials.housePaintRetint&&(k=q)}),Vh(t,le,h);let H=_2(),N=Z0=wd();for(let q of[H,N])f0(q.material,nt,Ce,ao,bt,null,q===N),q.userData.houseWarp=!0,q.castShadow=!0,q.userData.keepPainted=!0,h.add(q),vr.add(q);H.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,z2(H.material);let A=q=>wo(q,nt,Ce,bt);cp(Le,A,h,T,!0);{let q=h.getObjectByName("window_beads");q&&Ns(q.geometry)}[k,S].forEach((q,Y)=>{if(q)for(let j of xp(q,No[Y],A,h,{uWindowSky:N1,uSkyShift:co.shift,uSkyNear:co.near}))ic?.add(j)});let{w:W,d:R}=_n,B=h.localToWorld(new K(_n.x,0,_n.z)),D=new K(1,0,0).transformDirection(h.matrixWorld),L=new K(0,0,1).transformDirection(h.matrixWorld),C=new Ae(D.x,D.z).normalize();Go.c.value.set(B.x,B.z,C.x,C.y),Go.half.value.set(W/2+.06,R/2+.06),io&&(io.uniforms.uStoneFrame.value.copy(Go.c.value),io.uniforms.uStoneHalf.value.set(W/2,R/2));let P=h.localToWorld(new K((gt.x[0]+gt.x[1])/2,0,(gt.z[0]+gt.z[1])/2));Go.hc.value.set(P.x,P.z,C.x,C.y),Go.hh.value.set((gt.x[1]-gt.x[0])/2-.42,(gt.z[1]-gt.z[0])/2-.42),io&&(io.uniforms.uHomeFrame.value.copy(Go.hc.value),io.uniforms.uHomeHalf.value.copy(Go.hh.value)),z&&Tp({planks:z,house:h,slab:{w:W,d:R,at:B,x:D,z:L},light:q=>f0(q,nt,Ce,ao,bt),rear:No.find(q=>q.tint&&q.frame===le.materials.doorStep)})}}Be&&console.info("shadow audit "+JSON.stringify(Y0.map(h=>({name:h.name,...h.userData.shadowRole,movingDepth:!!h.customDepthMaterial}))));{let h=t.getObjectByName(le.nodes.island),z=new Ze().setFromObject(h||t);At.init(z)}if(window.S=ye,window.RENDERER=we,window.CAM=he,window.CTRL=ef,window.PHYS={Wind:ni,Grass:At,Tree:Gt,Cloth:Ye,Part:uc},sx(!0),Te.halve0=performance.now(),ve){let h=[];Nc(ye,z=>h.push(z),Yr);for(let z of h)Fi(z,1024)&&await J0()}Te.halve=performance.now();let x=mn&&mn.length?n3(ye,mn):[],v=jr&&jr.length?X0(jr):null,E=h=>!!h.material?.name?.includes(le.substrings.bark),w=h=>!!h.userData.sashRanges||(h.name===le.nodes.island||h.parent?.name===le.nodes.island)&&!h.userData.lod?.far||!!h.geometry.attributes._leaf_pivot||!!h.geometry.attributes._root3q||h===Ye.mesh||h===Ye.pending;if(Gn&&jn&&!ze.has("fulldetail")){Zs=E1(Ys(ye,1500,w));for(let{o:h}of Zs)(E(h)||h.name===le.nodes.island||h.parent?.name===le.nodes.island)&&(h.userData.keepThin=0)}let b=h=>!(h.userData.sashRanges||h.userData.lod||h.userData.within||qr(h,le)>.25||h.name.includes(le.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(z=>h.geometry.attributes[z])||h===Ye.mesh||h===Ye.pending),y=Q0?X0(Ys(ye,b1,h=>!b(h))):null;q1=ed(Y0,le),I1=[...q1],Z0&&(Z0.geometry.computeBoundingBox(),I1.push({mesh:Z0,drift:.35}));{let h=t.getObjectByName(le.nodes.house);h&&(h.updateWorldMatrix(!0,!1),$r=Li(h.matrixWorld))}ye.traverse(h=>{let z=qr(h,le);z&&Tt.add(h,z)});let g=ha(ye,new Set([(Ye.mesh||Ye.pending)&&(Ye.mesh||Ye.pending).geometry,...x.map(h=>h.geometry)]));if(console.info(`memory: ${(g/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Te.release=performance.now(),xo.has("warp")){let h=ti,z={uHB0:{value:h.min.clone()},uHB1:{value:h.max.clone()}},S=T=>{Object.assign(T.uniforms,z);let H=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
`+T.vertexShader.replace("#include <project_vertex>",`
          { vec3 w = (modelMatrix * vec4(transformed, 1.0)).xyz;
            vec2 c = vec2(-1.750, -4.387);
            vec2 A = vec2(.6436, -.7654), Bv = vec2(-.7654, -.6436);
            float la = dot(w.xz - c, A), lb = dot(w.xz - c, Bv);
            float hA = 6.87, hB = 4.63;
            float H = uHB1.y - uHB0.y, h = clamp((w.y - uHB0.y) / H, 0., 1.);
            float u = la / hA, v = lb / hB;
            vec3 d = vec3(0.);
            d.y -= .16 * (1. - u * u) * smoothstep(.45, 1., h);
            d.y += .045 * sin(u * 5.1 + 1.3) * smoothstep(.40, .62, h);
            vec2 out2 = Bv * clamp(v, -1.2, 1.2) * (.055 * h * (.6 + .4 * sin(u * 2.3 + .7)))
                      + A * clamp(u, -1.2, 1.2) * (.040 * h * (.6 + .4 * sin(v * 2.9 + 2.1)));
            d.xz += out2 + .018 * vec2(sin(w.y * 1.7 + la * .9), sin(w.y * 1.3 + lb * 1.1)) * h;
            transformed += inverse(mat3(modelMatrix)) * d;${H?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},k=T=>{if(T.userData.warped)return;T.userData.warped=!0;let H=T.onBeforeCompile,N=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(A,W)=>{H&&H(A,W),S(A)},T.customProgramCacheKey=()=>N()+"-warp",T.needsUpdate=!0};ye.traverse(T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let H of Array.isArray(T.material)?T.material:[T.material])k(H);T.castShadow&&(T.customDepthMaterial?k(T.customDepthMaterial):(T.customDepthMaterial=new yi({depthPacking:hi}),k(T.customDepthMaterial),T.userData.shadowStatic=!0))}})}let M=h3;M&&(ye.add(M),Nt.push(M),Tt.add(M,1),vr.add(M));let _=null;if(io&&xo.has("grass")){let h=I2(it,At,n,et?.footprint,gr.island);wo(h.material,nt,Ce,bt,{leafy:!0}),ye.add(h),Nt.push(h),Tt.add(h,qr(h,le));{let k=$2(it,At,(T,H,N)=>pa(T,H,n,et?.footprint)<N,ve);wo(k.material,nt,Ce,bt,{turf:!0}),ye.add(k),Nt.push(k),Tt.add(k,.2),Mo.push(k)}if(ze.get("turf")!=="0"){let k=io.uniforms.uGroundBox.value;Xa=wv(ve?"phone":"desk",{...io.uniforms,...uc.uniforms,uGardenBrush:Sn(),uTurfSun:nt,uWt:Rt.t,uWindMean:Rt.spd,uGustDir:Rt.gust,uGrassLean:At.uLean,uGrassFlut:At.uFlut,uGrassTex:At.uTex,uGrassMin:At.uMin,uGrassSize:At.uSize,uShMatrix:Ce.matrix,uShMap:Ce.map,uShNear:Ce.near,uShSize:Ce.size,uShOn:Ce.on,uShLite:Ce.lite},yv(k,it,(T,H)=>pa(T,H,n,et?.footprint)),k),ye.add(Xa.group),Nt.push(Xa.group),Be&&(window.TURF=Xa)}let z=n&&j2(it,At,n,ve,!0,Zf.map(k=>k.foot));if(z&&(wo(z.material,nt,Ce,bt,{turf:!0}),ye.add(z),Nt.push(z),Js.add(z),Tt.add(z,qr(z,le))),n&&(_=Ft(()=>import("./door-corner-OLR7MU3Q.js"),"the flowers by the door",3).catch(k=>(console.warn("the flowers by the door did not load",k),null))),M){Z2(M,it);let k=Y2(M,it,At,ve);wo(k.material,nt,Ce,bt,{turf:!0}),ye.add(k),Nt.push(k),Js.add(k),Tt.add(k,qr(k,le)),ve&&Mo.push(k)}let S=et&&ep((k,T)=>et?.ground(k,T)??it(k,T),At,ve);S&&(wo(S.material,nt,Ce,bt,{turf:!0}),ye.add(S),Nt.push(S),Js.add(S),Tt.add(S,qr(S,le)),ve&&Mo.push(S));{let k=zp(it,xr.level.value,(T,H,N)=>pa(T,H,n,et?.footprint)<N,ve,et?.SEAT);wo(k.material,nt,Ce,bt),ye.add(k),Nt.push(k),Tt.add(k,.05),ve&&Mo.push(k)}{let k=dm(it,{level:xr.level,time:Rt.t},ve);wo(k.material,nt,Ce,bt,{leafy:!0}),ye.add(k),Nt.push(k),k.userData.lod={near:k.geometry.index,far:new ge(new k.geometry.index.array.constructor(0),1),on:"near"},sc.add(k),Mo.push(k);let T=mm(it,{level:xr.level},ve);T.userData.lod={near:T.geometry.index,far:k.userData.lod.far,on:"near"},ye.add(T),Nt.push(T),sc.add(T),Mo.push(T)}}(async()=>{kt({type:"stage",stage:"warming"});let h=Promise.resolve(null);et&&(h=et.build().catch(D=>(console.error("station failed",D),null)));try{await u()}catch(D){console.error("meadow",D),In("The meadow could not load.");return}if(hn=await ss(_,"the flowers by the door")){rc=hn.doorCorner(n,it,ve,()=>!!window.HOUSE_WALK?.ajar);let[D]=rc.meshes;ja(D.material,"cut"),ye.add(D),Nt.push(D),Be&&(window.CORNER=rc),ac=hn.meadowDrifts(it,D.material,{light:ve,local:n,camp:et?.footprint});let[L]=ac.meshes;ye.add(L),Nt.push(L),Be&&Object.assign(window,{DRIFTS:ac,FLOWERS:hn.flowersStanding}),await Promise.race([Ft(()=>import("./perches-AFJ3EJPT.js"),"where the bees sit").then(C=>C.flowersFor(Zt,hn.flowersStanding(),At,Rt.t)).catch(C=>console.warn("no bee sits on the flowers",C)),new Promise(C=>setTimeout(C,1500))])}let z=await h;et&&z&&(vr.add(et.picnic),vr.add(et.seat)),await Un(),vr.update(he),Js.update(he),sc.update(he);let S=(Gn&&!ze.has("fulldetail")?hh(ye):[]).filter(D=>Xl(D,he.position,.5*we.domElement.height*Math.abs(he.projectionMatrix.elements[5]))),k=fd(Le,ye,he,{hides:$r?.from(he.position)?(D,L)=>!L.userData.houseWarp&&$r.hides(D):null,boxes:D=>Tt.boxesNow(D)});try{await Ct.prepare(ye,he,k.now,ud(we,ye,Xr.light))}catch(D){console.warn("compileAsync",D)}Te.compiled=performance.now();let T=[];if(Nc(ye,D=>{!D.isDataTexture&&!D.isVideoTexture&&!D.isCubeTexture&&D.version&&D.image?.width&&D.image?.height&&D.image.complete!==!1&&T.push(D)}),await cd(we,T,D=>kt({type:"stage",stage:"warming",frac:.415+.15*D})),Te.uploaded=performance.now(),Te.programs=await md(we,Un),Te.bindings=performance.now(),!ze.has("capture")){let D=f.filter(L=>L.visible&&!L.isSkinnedMesh&&!L.geometry.userData.dynamic&&!Array.isArray(L.material)&&L.geometry.attributes.position?.count>=16e3);if(D.length){let L=C=>kt({type:"stage",stage:"warming",frac:.565+.185*C});await Oi(Le,we,ye,new wn,D,"island",null,L).catch(C=>console.warn("island staging",C))}}Te.staged=performance.now(),kt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(D=>requestAnimationFrame(D));let H=performance.now();sf(),Te.warm=[Math.round(performance.now()-H)],kt({type:"stage",stage:"warming",frac:.94});let N=ld(we.getContext());if(Ye.pending){let D=Ye.pending;await Ye.prepare(D,Un),Ye.pending=null;let L=Td(P=>wo(P,nt,Ce,bt));if(await Ct.prepare(ye,he,[L]),ye.add(L),Nt.push(L),vr.add(L),ve&&(L.castShadow=!1,Mo.push(L)),!D.castShadow){let P=Rd(Ye);P&&(ye.add(P),Mo.push(P))}let C=D.userData.lodPending;if(C&&Gn){D.userData.lodPending=null;for(let q of["near","far"])C[q]&&(C[q]=Ye.line.thin(C[q]));let P=ze.has("fulldetail")?null:C.fine?.map(({error:q,index:Y})=>({error:q,index:Ye.line.thin(Y)}));D.userData.lod={near:C.near,far:C.far,on:"near",...P&&{fine:P}},D.geometry.setIndex(C.near),Gn.add(D),P&&ic?.add(D)}}await N,kt({type:"stage",stage:"warming",frac:1}),await Un(),Te.warmed=performance.now(),Cc(ye,we,Yr),setTimeout(()=>Cc(ye,we,Yr),15e3),Te.ready=performance.now(),setTimeout(()=>Gd(we,Eo?512:1024).catch(D=>console.warn("the bark",D)).then(()=>(Te.bark=performance.now(),Zt.sow().then(D=>dd(we,[...k.later,D].filter(Boolean),L=>Ct.prepareOne(L,ye,he))))).then(D=>{Te.allPrograms=[D,performance.now()]},D=>console.warn("later shaders",D)).then(()=>S.length&&Oi(Le,we,ye,new wn,S,"far off")).then(()=>$d(we,Eo?512:1024)).catch(D=>console.warn("the close tiles",D)).then(()=>{Te.tiles=performance.now()}),250),!ze.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let D=document.querySelector("meta[name=rooms]")?.getAttribute("content");D&&!ze.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:D,fetchPriority:"low"}))},4e3),et&&et.layout&&k1("setCamp",et.SEAT,et.layout),dw(),et&&z&&Ft(()=>import("./host-CEOR7U6X.js"),"the fishing seat").then(({createSeat:D})=>{mt=D({renderer:we,camera:he,scene:ye,station:et,sea:Do,pano:co.panoTex,warm:L=>Ct.prepare(ye,he,L),lens:(L,C,P)=>{tf.hold=1-L,he.near=1.5+(P-1.5)*L,he.fov=Qt.fov0+(C-Qt.fov0)*L,gc()},onChange:L=>{Zt.setQuiet(L),L?$o.releaseMovement():$o.syncFromCamera()}}),Be&&(window.FISHSEAT=mt),mt&&ze.get("fish")==="seat"&&mt.sit()}).catch(D=>console.warn("the fishing seat did not load",D)),et&&Be&&(window.STATION=et);let A=(D,L)=>Math.round(Te[L]-Te[D]);console.info(`load: fetch ${A("t0","fetched")} ms, parse ${A("fetched","parsed")} ms, build ${A("parsed","visited")} ms, finish ${A("visited","ready")} ms (warm-up included)`),window.T_LOAD=Te,O1=!!Kr;let W=Kr&&await qp(Kr,{lookat:fc,house:Fe,hours:rf});O1=!1;let R=document.getElementById("loading");if(R.style.opacity=0,setTimeout(()=>R.remove(),700),kt({type:"ready"}),rx.ready(),Qr.ready(),W&&Kr.bench&&$e.sit(!0),Be&&ze.get("off")){let D=new Set(ze.get("off").split(","));if(D.has("post")&&ax(!1),D.has("mirror")&&(Ge.noMirror=!0),D.has("shadow")&&(we.shadowMap.enabled=!1),D.has("meadow"))for(let{mesh:L}of zn)L.visible=!1;D.has("tree")&&ye.traverse(L=>{L.isMesh&&L.geometry.attributes._tree_id&&(L.visible=!1)}),D.has("water")&&Do&&(Do.visible=!1),console.info("off: "+[...D].join(", "))}if(Ft(()=>import("./fish-body-NRF3JP45.js"),"the fish").then(({fishGeometry:D})=>Zt.leap.setBody(D())).catch(D=>console.warn("the fish did not load; none leaps",D)),v){for(let D of v)Tt.has(D.o)&&(D.corners=D.positions.slice());Te.lightenPending=!0,a3(v,{workerUrl:new URL("./simplify-worker.js?v="+Ho,import.meta.url).href,ratio:0,later:ei.add,fine:{errors:p3,moving:[Ye.mesh,Ye.pending]}}).then(D=>{Te.mirrorFar=D;for(let L of v)L.o.userData.lod&&(Q0.add(L.o,p3.at(-1)),ei.add(()=>V3.add(L.o))),L.corners&&(Tt.levelsOf(L.o,L.corners),L.corners=null);console.info("mirror levels (desktop): "+D.map(L=>`${L[0]} ${L[1]} -> ${L[2]}`).join("; ")+` in ${D[0]?D[0][3]:0} ms`)},D=>console.warn("mirror levels failed; the mirror keeps every triangle",D)).then(()=>{let D=X0(Ys(ye,b1,L=>!b(L)||y.some(C=>C.o===L)).filter(L=>L.geometry.attributes.position.array));return _1([...y,...D].map(L=>({...L,attributes:[]})),{errors:e3,workerUrl:new URL("./simplify-worker.js?v="+Ho,import.meta.url).href,each:L=>{Tt.has(L.o)&&Tt.levelsOf(L.o,L.positions),L.o.userData.lod.fine&&Q0.add(L.o)}})}).then(D=>{Te.lake=D,console.info("the lake's levels (desktop): "+D.map(L=>L.join(" ")).join("; ")+` in ${D.ms} ms`)},D=>console.warn("no levels for the lake; it keeps every triangle",D)).finally(()=>{Te.lightenPending=!1})}let B=()=>{if(!Zs)return;let D=Ys(ye,1500,L=>w(L)||Zs.some(C=>C.o===L)).filter(L=>L.geometry.attributes.position.array);_1([...Zs,...E1(D)],{workerUrl:new URL("./simplify-worker.js?v="+Ho,import.meta.url).href,each:L=>{L.o.userData.lod.fine&&ei.add(()=>ic.add(L.o)),Tt.has(L.o)&&Tt.levelsOf(L.o,L.positions)}}).then(L=>{Te.eyeLevels=L,console.info("eye levels (phone): "+L.map(C=>C.join(" ")).join("; ")+` in ${L.ms} ms`)},L=>console.warn("no eye levels; the near ones stay",L))};if(mn?.length||B(),mn&&mn.length){Te.lightenPending=!0;let D=(Ye.mesh||Ye.pending)&&(Ye.mesh||Ye.pending).geometry;r3(mn,x,{workerUrl:new URL("./simplify-worker.js?v="+Ho,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([D])}).then(L=>{Te.lightened=L;for(let C of mn)C.userData.lod&&(ei.add(()=>Gn.add(C)),Tt.levelsOf(C));console.info("lightened (phone): "+L.map(C=>`${C[0]} ${C[1]} -> ${C[2]} near / ${C[3]} far tris`).join("; ")+` in ${L[0]?L[0][4]:0} ms`)},L=>{console.warn("lightening failed; the phone keeps every triangle",L),ha(ye,new Set([(Ye.mesh||Ye.pending)&&(Ye.mesh||Ye.pending).geometry]))}).finally(()=>{Te.lightenPending=!1,Te.lighten=performance.now(),B()})}if(Vo.readyAt||(Vo.readyAt=performance.now()),ve){let D=new Ot,L=new Ee,C=new yn;Ye.seen=()=>{let P=Ye.mesh;return!P||P.castShadow||!P.visible?!!P&&P.castShadow:(P.geometry.boundingSphere||P.geometry.computeBoundingSphere(),C.copy(P.geometry.boundingSphere).applyMatrix4(P.matrixWorld),C.radius+=1,L.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),D.setFromProjectionMatrix(L),D.intersectsSphere(C))}}ze.get("tier")==="phone"&&Ko.wholeLadder()})()},e=>{Wi(D1),console.error("island_world.glb failed to parse",e),In("The island could not load.")});var nx=!0,Ct=Lv({renderer:we,samples:Be&&+ze.get("msaa")||(ve&&!Q1?4:2),halfKuwahara:!1});B3=!0;id(Ct.target);Zt.overPost({renderer:we,post:Ct});Be&&(window.POST=Ct);var rx=Mv({renderer:we,scene:ye,extraTextures:Yr,build:Ho,overlay:ze.has("stats"),tier:()=>({memory:ve,touch:document.body.classList.contains("touch"),applied:Vo.applied,ladderOn:Vo.on}),load:()=>Te,targets:()=>{let e=we.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...Ct.targets()),Do){let o=Do.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return Xr.light&&Xr.light.shadow.map&&t.push({name:"shadow",w:Xr.light.shadow.mapSize.x,h:Xr.light.shadow.mapSize.y,bpp:8}),oi.cache&&t.push({name:"shadow cache",w:oi.cache.width,h:oi.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Rt.on=!1);F3();function ax(e){nx=e}var{SUN:Xr,placeSun:Lw,setLiveLight:sx,updateShadowMapSize:Hw,updateShadowUniforms:Dw}=Iv({scene:ye,oilSun:nt,plasterLive:bt,visibleSunOn:J1,shadow:Ce,knobs:Ge}),oi=au({renderer:we,light:Xr.light,knobs:Ge,on:Ce.on,near:Ce.near,lite:Ce.lite.value>.5});Be&&(window.SHADOW_CACHE=oi);{let e=we.shadowMap,t=e.render,o=Gt,n=new Ae,a=o.uBranch.value.map(()=>new Ae);e.render=function(...s){if(!(ve&&Ge.shadowHold&&Ge.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let r=o.uFlutter.value,i=[Je.heave.value,Je.roll.value,Je.pitch.value];n.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((m,f)=>{a[f].copy(m),m.set(0,0)}),o.uFlutter.value=0,Je.heave.value=Je.roll.value=Je.pitch.value=0;try{return t.apply(this,s)}finally{o.uTrunk.value.copy(n),o.uBranch.value.forEach((m,f)=>m.copy(a[f])),o.uFlutter.value=r,[Je.heave.value,Je.roll.value,Je.pitch.value]=i}}}if(Be){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:K,MathUtils:_o,camera:he,FLY:Qt,setCamMode:O3,restoreHero:of,LOOKAT:fc,HOME_DROP:N3,postMat:Ct.material,Wind:ni,WIND:Rt,placeSun:Lw,HORIZON:tf,applyHorizon:gc,COLLIDE:Lo,groundY:it,windowVariants:S0,TERRAIN_PROFILE:Qa,setPainterly:ax,setLiveLight:sx,VISIBLE_SUN:ai,BUILD:Ho})}var Bw=document.getElementById("fps"),R1=0,L1=performance.now(),Vr=performance.now(),Ur=0,Qs=0,Ka=Eo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Vr=performance.now()},{passive:!0});var g3=0,tc=performance.now(),H1=new K;function ix(){if(!Fe.door||Fe.state==="ready"||Fe.pending||ze.has("nohouse"))return;he.getWorldDirection(H1);let e=!1;for(let t of Fe.doors){let o=t.x-he.position.x,n=t.z-he.position.z,a=Math.hypot(o,n);a>30||Math.abs(he.position.y-t.y)>3||(Fe.state==="idle"&&a<20&&Fe.prefetch(),a<4.5&&o*H1.x+n*H1.z>.35*a&&(e=!0))}Fe.byDoor=e,e?Qo().show(Fe.state==="failed"?"try again":su.in,()=>{Qt.on||O3("fly"),$o.releaseMovement(),Fe.pending=!0,Qo().show("0%",null),Fe.state==="failed"&&(Fe.state="idle"),Fe.load()}):Qo().hide()}var oc=pd(we.getContext()),y3={position:new K,rotation:new Mt,projection:new Ee,w:0,h:0,remember(){this.position.copy(he.position),this.rotation.copy(he.quaternion),this.projection.copy(he.projectionMatrix),this.w=we.domElement.width,this.h=we.domElement.height},unchanged(){return this.w===we.domElement.width&&this.h===we.domElement.height&&this.position.distanceToSquared(he.position)<1e-8&&1-Math.abs(this.rotation.dot(he.quaternion))<1e-10&&this.projection.equals(he.projectionMatrix)}};we.setAnimationLoop(hd(e=>{if(!Te.ready||O1)return;let t=window.SCROLL;if(t?.busy&&(Vr=performance.now(),t.inside)){Qs=Ur=0,tc=Vr,t.frame(e);return}let o=oc.ready(),n=performance.now(),a=Fe.pending&&Fe.state==="loading";if(a&&(Qo().show(Math.min(99,Math.round(100*Fe.progress))+"%",null),(!o||!Ko.resizePending)&&y3.unchanged()&&(oc.slow||Fe.view?.covered(he)))){Qs=Ur=0,tc=n;return}($o.active()||mt&&mt.moving)&&(Vr=n);let s=!(mt&&mt.busy)&&!jo?.busy&&!mc?.day.on&&n-Vr>(Ka?2e4:2e3),r=Ge.dragFps!==!1&&n-Vr<400,m=s&&window.HOUSE_WALK?.cat?.inAction()?Ka?1e3/30:1e3/60:Ka?1e3/20:1e3/30,f=a?1e3/12:s?m:Ka&&!r?1e3/30:0;if(Be&&(window.__rest={idle:s,minInterval:f,sinceInput:Math.round(n-Vr),touch:Ka}),e>0||(e=n),f||(Ur=0),f){if(e<Ur-4)return;Ur=e-Ur>f?e+f:Ur+f}let p=performance.now(),c=Qs?e-Qs:p-tc;Qs=e;let d=c/1e3,u=Math.min(d,s?1/15:1/30),l=Math.min(d,.1);Vo.on&&Vo.readyAt&&p-Vo.readyAt>3e3&&!s&&!a&&Ko.tierStep(c,p,Ka?40:20),Vo.readyAt&&rx.frame(c),tc=p,Rt.on&&(g3+=u,ni.step(u),At.step(u),Gt.step(u),Ye.step(u)),Rt.t.value=g3,co.update(l),Zt.parts.flock.others=$e.state!=="free"||!!jo?.busy,Zt.update(l),dc?.update(l),o&&cx(),mt&&mt.busy?mt.tick(l):(Qt.on?I3(l):G3(l),ix(),$e.tick(l)),F1.step(),jo?.tick(l),mc?.tick(l,$e.place?$e.state:"free"),uc.update(he.position,p/1e3),p-L1>=500&&(Bw.textContent=`${Math.round(R1*1e3/(p-L1))} fps \xB7 wind ${ni.U.toFixed(1)} m/s`,R1=0,L1=p),!Qt.on&&!(mt&&mt.busy)&&(ef.update(),q3(null)),mt&&mt.near(he.position),hw(),o&&(R1++,sf(e),t?.busy&&t.after(u),Fe.state==="loading"||Fe.state==="idle"&&Fe.byDoor?(y3.remember(),oc.submitted()):oc.clear())}));var nc=!0,w3=-1,b3=0,$1=0;function cx(){Ko.resizeForFrame()&&(he.aspect=innerWidth/innerHeight,Qt.fov0=P3(he.aspect),mt?.busy||(he.fov=Qt.fov0),gc(),$e.refit())}function sf(e=performance.now()){Ko.resizePending&&cx(),window.HOUSE_WALK?.cat?.advance(e),$1++,ei.look(he);let t=.5*we.domElement.height*Math.abs(he.projectionMatrix.elements[5]),o=Ja.update(Math.hypot(he.position.x-Gt.cx,he.position.z-Gt.cz),t);if(Ja.main(),j3?.update(he),ve){let r=Gn.update(he),i=performance.now();(Ge.shadowHold&&Ge.shadowEveryFrame!==!0?r||oi.stats.away||Math.abs(o-w3)>.05||i-b3>4e3:Ge.shadowEveryFrame!==!1||($1&1)===1)&&(nc=!0,w3=o,b3=i),we.shadowMap.autoUpdate=!1,we.shadowMap.needsUpdate=nc,nc=!1}vr.update(he)&&(nc=!0),Ge.eyeLevel!==!1&&(V3||ic)?.eye(he,t,Ge.eyePx),Js.update(he),sc.update(he),Ge.insectSight!==!1?Zt.insects.look(he):Zt.insects.show(),rc?.update(he,t),ac?.update(he,t),$n&&($n.swell.want=$e.place?.swell&&($e.state==="seated"||$e.state==="in")?1:0),$n&&$n.updateCamera(he,xr.level,mt?.busy,mt&&et.SEAT),Hw(),Dw(),ah(Rt.t.value),pc.value=Ge.lodOff?0:1,Ge.mirrorKeep!==void 0&&(af.value=Ge.mirrorKeep),Wc(he,1,pc.value>=.5,Ge.lodRangeOff),Xa?.update(he,we);let n=window.HOUSE_WALK,a=(n?n.byClosedWall:Fe.byDoor)&&Ge.doorView!==!1&&Fe.view,s=Ge.roomView!==!1&&n?.windows;try{let r=Ge.sightLines===!1?null:q1;a&&a.begin(he,Do,zn,r),s&&s.begin(he,n.doors,we.shadowMap,Nt,Do,zn,Ge.roomInMirror?null:Mo,Ge.roomRanges!==!1,r,Fe.view,Ge.storeys!==!1?n.storeys:null),Ge.turfCut!==!1&&Xa?.cut(W3(he)),nx?Ct.render(ye,he,Ge):we.render(ye,he)}finally{iw(),s&&s.end(),a&&a.end()}}window.RENDER_ONCE=sf;Be&&(window.BODIES=Tt);window.STEP=e=>{Qt.on?I3(e):G3(e),ix()};window.HOUSE=Fe;S3();
