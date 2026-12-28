import{a as fi,b as fc,c as Vf}from"./chunk-UMAMZCYD.js";import{b as qf}from"./chunk-VV2F5MY5.js";import{a as si,b as cc,c as Nf,d as lc,e as Of,f as Ho,g as hn,h as Ff,i as If,j as Gf,k as Uf}from"./chunk-7Q4UKQSM.js";import{a as Zr,b as qa,c as bf,d as Sf,e as Mf,f as Ef,g as _f,h as zf,i as kf,j as Tf,m as Af,o as Hf,p as Pf}from"./chunk-PC7WT5SH.js";import{$ as vc,D as pu,E as hu,F as vu,H as xu,J as gu,L as yu,N as vi,O as wu,P as bu,Q as Su,R as Mu,S as Eu,T as _u,U as zu,V as ku,X as ta,Y as Tu,Z as hc,_ as xi,a as jn,aa as Au,b as Qr,ba as Ru,c as Jr,ca as gi,d as ci,da as Lu,ea as yi,f as li,g as di,h as gn,i as dc,j as ru,k as mc,l as mi,m as pi,n as au,o as su,p as iu,q as cu,r as lu,s as pc,t as fu,u as uu,v as du,w as hi,z as mu}from"./chunk-DXBTL2HH.js";import{b as Vn,c as $n}from"./chunk-74I3YQ3O.js";import{a as Fe,b as Jt,c as Kr}from"./chunk-HRRAS5X5.js";import{a as Do}from"./chunk-ALRS6A5L.js";import{a as qt,d as Xr}from"./chunk-7FTY4YFJ.js";import{a as pf,c as hf,d as Wf,e as Jf,g as nu}from"./chunk-AJFPX45S.js";import{b as Rf,c as Lf,d as Ye,e as Cf,f as Bf,g as ii,h as Df,i as co,k as $f,l as jf,m as ui,n as Kf,o as Xf,p as Yf,q as Zf,r as Qf,s as Kn,t as vn,u as xn,v as uc,w as eu,x as ea,y as tu,z as ou}from"./chunk-G5KLPSCM.js";import{a as Co,b as ri,c as yf,d as ic,e as Bo,f as xt,g as wf,h as $o}from"./chunk-GO7AXKKM.js";import{a as Yr,b as ur,c as vf,d as ai,e as xf,f as gf}from"./chunk-ORRF3XD4.js";import{A as Gr,Aa as X1,B as Ur,Ba as Ge,C as I1,Ca as Oe,D as G1,Da as _e,E as Gn,F as Vr,Fa as Y1,Ga as at,Gb as lf,H as U1,Ha as Js,Hb as ff,Ia as Z1,Ja as Pt,Ka as Lo,Kb as uf,Ma as Q1,Mb as df,N as V1,Na as ei,Oa as ti,Pa as mn,Pb as mf,Qa as J1,Ra as ef,Rb as Te,Sa as pn,Ta as tf,Ua as Fa,X as Zs,Y as $1,Ya as Un,Z as wo,_a as of,ab as nf,bb as rf,c as D1,ca as Qs,da as sc,e as H1,fa as bo,fb as af,g as $e,ga as Ee,ha as j1,hb as sf,i as P1,k as W1,ka as ft,kb as oi,la as $r,m as N1,na as bt,o as O1,oa as K,ob as ni,pa as Xe,pb as cf,qa as dn,r as F1,ra as K1,s as q1,sa as Me,t as Ys,ua as jr,v as Ir,va as Ne,xa as ut,y as io,ya as Oa,za as we}from"./chunk-HVZF5DDO.js";import"./chunk-WOT6VMZA.js";var{sin:jo,cos:oa,abs:o3,PI:Cu}=Math,Ia={x:1.466,y:2.511,z:-8.026,pitch:.36},xc={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function Bu(){let e=Kr({lod:!0}),t=5260085,n=8743241;function o(a,c,m,d,h,i,u,f=0){let l=[];for(let v of[-1,1])for(let E of[-1,1])for(let M of[-1,1]){let y=E*h*.5,g=M*i*.5;l.push(Fe(a+v*d*.5,c+y*oa(f)-g*jo(f),m+g*oa(f)+y*jo(f)))}function x(v,E,M,y,g){let S=e.point(l[v],u,g),w=e.point(l[E],u,g);e.face(S,w,e.point(l[M],u,g),e.point(l[y],u,g))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of[4.6655,-1.6345])for(let c of[-1,1]){let m=a+c*.857,d=2.815+.011*jo(6*m);for(let h=0;h<5;h++){let i=h*13+m,u=m+(h-2)*.099,f=d+.009*oa(i*4),l=1.277+.012*jo(i*7);o(u,f+l*.5,-7.854,.097,l,.061,r[(h+(c===1?2:0))%5]);for(let x=0;x<7;x++){let v=u+.043*jo(7*x+i),E=f+(x%2?1.276:0),M=(x%2?-1:1)*(.062+.057*jo(3*x+i)),y=-7.8856,g=e.point(Fe(v-.008,E,y),11442037),S=e.point(Fe(v+.006,E,y),11836280);e.face(g,S,e.point(Fe(v+.003,E+M,y),9011560))}}for(let h of[.19,1.071]){let i=d+h;o(m,i,-7.901,.5,.079,.039,7633766),o(m,i+.038,-7.926,.5,.009,.009,10921346),o(m-c*.117,i,-7.926,.31,.028,.011,t),e.tube(Fe(m-c*.267,i-.038,-7.92),Fe(m-c*.267,i+.038,-7.92),.014,.014,t,7);for(let u of[0,.19])e.blob(m-c*u,i,-7.935,.01,.01,.005,10059869,0,4)}}let s=Ia.x;for(let a of[-1,1]){let c=s+.643*a;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-Ia.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let c=s+(a-4.5)*.165,m=.011*oa(a*1.35)-.016*jo(a*Cu/9);o(c,Ia.y+m*.4,Ia.z,.163,.044,.598+.016*jo(a*3),[8744275,9599835,9008734][a%3],-Ia.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);for(let a of xc.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let c=7,m=.021,d=[];for(let h=0;h<=c;h++){let i=h/c*Cu/2,u=.232,f=.594+u*jo(i),l=-7.826-.25*(1-oa(i)),x=Fe(0,.25*jo(i),u*oa(i)).normalize(),v=.019+.007*o3(2*h/c-1);d.push([-1,1].map(E=>[-1,1].map(M=>Fe(a+M*m,f+E*v*x.y,l+E*v*x.z))))}for(let h=0;h<c;h++){let[i,u]=[d[h],d[h+1]],f=6440757,l=.62+.4*h/c,x=(v,E,M,y,g)=>e.face(e.point(v,f,g),e.point(E,f,g),e.point(M,f,g),e.point(y,f,g));x(i[0][0],i[0][1],u[0][0],u[0][1],1.25-l*.5),x(i[1][1],i[1][0],u[1][1],u[1][0],l),x(i[0][1],i[1][1],u[0][1],u[1][1],.88),x(i[1][0],i[0][0],u[1][0],u[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var wi=1e-4,yn=48;function Du(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let r=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:a},c)=>a.forEach((m,d)=>{r[m]=c,s[m]=d})),t.forEach(({ids:a,at:c},m)=>{let d=a.map(c),h=0,i=0;for(let[w,_]of d)h=Math.max(h,w),i=Math.max(i,_);let u=new Float32Array(yn).fill(-1),f=new Float32Array(yn).fill(9),l=new Float32Array(yn).fill(-9),x=(w,_)=>Math.min(yn-1,Math.max(0,Math.floor(w/_*yn))),v=(w,_)=>{let p=x(w,h),z=x(_,i);u[p]=Math.max(u[p],_),f[z]=Math.min(f[z],w),l[z]=Math.max(l[z],w)};for(let[w,_]of d)v(w,_);for(let w=0;w<n.length;w++){let _=n[w],p=n[w%3===2?w-2:w+1];if(_>p||r[_]!==m||r[p]!==m)continue;let[z,b]=d[s[_]],[k,A]=d[s[p]],C=Math.ceil(2*yn*Math.max(Math.abs(k-z)/h,Math.abs(A-b)/i));for(let W=1;W<C;W++)v(z+(k-z)*W/C,b+(A-b)*W/C)}let E=w=>w.map((_,p)=>{let z=[w[p-1],_,w[p+1]].filter(b=>b!==void 0&&Math.abs(b-_)<.03);return z.reduce((b,k)=>b+k,0)/z.length}),M=E(u),y=E(f),g=E(l),S=(w,_,p)=>{let z=Math.min(yn-1,Math.max(0,_/p*yn-.5)),b=Math.floor(z),k=Math.min(yn-1,b+1);return Math.abs(w[b]-w[k])>.05?w[x(_,p)]:w[b]+(w[k]-w[b])*(z-b)};d.forEach(([w,_],p)=>{let z=Math.max(0,Math.min(S(M,w,h)-_,w-S(y,_,i),S(g,_,i)-w)),b=a[p]*4;o[b]=w/wi,o[b+1]=_/wi,o[b+2]=z/wi,o[b+3]=m+2})}),o}var n3=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${hf}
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
`;function Hu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${wi}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+n3+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:dr,cos:na,PI:Ou,min:mr,max:aa,abs:ra,hypot:Pu,asin:r3,floor:a3}=Math,gc=Ou*2,yc=(e,t,n)=>{let o=mr(1,aa(0,(n-e)/(t-e)));return o*o*(3-2*o)},kt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},s3=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],bi=e=>{let t=mr(21.9999,aa(0,(e+2.75)/.25)),n=a3(t),o=t-n,r=d=>s3[mr(22,aa(0,d))],[s,a,c,m]=[r(n-1),r(n),r(n+1),r(n+2)];return a+.5*o*(c-s+o*(2*s-5*a+4*c-m+o*(3*(a-c)+m-s)))},wc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],wn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},i3=(e,t,n)=>{let o=e-kt.mid[0],r=n-kt.mid[1],s=o*kt.along[0]+r*kt.along[1];return[s,o*kt.across[0]+r*kt.across[1]-kt.off,t-bi(s)]},Si=(e,t,n)=>[kt.mid[0]+e*kt.along[0]+(t+kt.off)*kt.across[0],n+bi(e),kt.mid[1]+e*kt.along[1]+(t+kt.off)*kt.across[1]];function Fu(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),s=[];for(let a=0;a<o;a++){let[c,m,d]=i3(n.getX(a),n.getY(a),n.getZ(a));if(ra(c)>2.6||d<-.2||d>.075||ra(m)>.11)continue;let h=wc[0];for(let v of wc)ra(v[0]-c)<ra(h[0]-c)&&(h=v);let i=ra(c-h[0]),u=t(a),f=c>2.262||c<-2.475,l=(!u||f)&&Pu(m,d)<(f?.024:.0175),x=!u&&i<.034&&d>.004;if(l||x){r[a]=1;let v=mr(1,.0028/aa(1e-4,Pu(m,d))),E=i<(f?.3:.17)?h[0]+Math.sign(c-h[0])*mr(i,.016):c;n.setXYZ(a,...Si(E,m*v,d*v))}else{let v=(1-yc(.013,.062,i))*(1-yc(-.08,-.165,d));if(v>0){let E=aa(-wn.nip,mr(wn.nip,m*.16));n.setXYZ(a,...Si(c,m+(E-m)*v,d))}}!u&&i<(ra(c)>2.45?.07:.3)&&s.push(a)}return n.needsUpdate=!0,{strays:s,gone:r,thin:a=>{let c=a.array,m=[];for(let d=0;d<c.length;d+=3)r[c[d]]&&r[c[d+1]]&&r[c[d+2]]||m.push(c[d],c[d+1],c[d+2]);return new we(new c.constructor(m),1)}}}var Wu=0,Nu=1,c3=2,l3=3;function f3(){let e=Xr(),t=wn.r,n=a=>{let c=a?14:6;wc.forEach(([h,i,u],f)=>{e.id=f;let l=1+.05*dr(f*5.1),x=na(i),v=dr(i),E=na(u),M=dr(u);e.shift=([S,w,_])=>{let p=S*x-_*v,z=S*v+_*x;return Si(h+p,w*E-z*M,w*M+z*E+bi(h)-bi(h+p))};let y=wn.head*l,g=a?[[y,1e-4],[y-6e-4,.004],[y-.0024,.0073],[y-.0054,.0094],[y-.0086,.0098],[y-.0118,.0088],[y-.0142,.007],[y-.0162,.0064],[y-.0184,.0067],[y-.022,.008],[.019,t],[.015,t],[wn.crotch,t]]:[[y,1e-4],[y-.004,.0088],[y-.01,.0096],[y-.016,.0064],[wn.crotch,t]];e.net(g.length-1,c,(S,w,_,p)=>{let[z,b]=g[p],k=S*gc;e.put([b*na(k),b*dr(k),z],S,z,Wu)}),a&&e.net(3,c,(S,w,_,p)=>{let z=S*gc,b=t+[2e-4,.001,.001,2e-4][p];e.put([b*na(z),b*dr(z),[.0108,.011,.0182,.0184][p]],S,p/3,c3)});for(let S of[-1,1]){let w=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],_=(p,z)=>{let b=wn.crotch+(wn.foot*l-wn.crotch)*p,k=t*(1-.1*p)*(p>.9?Math.sqrt(aa(.1,1-((p-.9)/.108)**2)):1),A=.004+.003*yc(.55,1,p),C=r3(mr(.94,.003/k)),W=C+(Ou-2*C)*z;return[k*na(W),S*(A+k*dr(W)-.003),b]};e.net(w.length-1,a?10:4,(p,z,b,k)=>e.put(_(w[k],p),.5+S*(.05+.4*p),_(w[k],p)[2],Wu)),e.net(w.length-1,1,(p,z,b,k)=>e.put(_(w[k],p),p,_(w[k],p)[2],Nu)),a&&e.net(1,10,(p,z)=>{let b=_(1,p),k=_(1,.5);e.put(z?[0,(b[1]+k[1])/2,b[2]-8e-4]:b,p,z,Nu)})}}),e.shift=h=>h,e.id=20;let m=a?150:40,d=a?9:4;e.net(m,d,(h,i)=>{let u=kt.end*(2*i-1),f=h*gc;e.put(Si(u,kt.r*na(f),kt.r*dr(f)),h,u,l3)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new we(s.slice(0,o),1),far:new we(s.slice(o),1)}}var u3=`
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
`;function qu(e){let{geometry:t,near:n,far:o}=f3(),r=new ut({side:$e,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(m,d)=>{s.call(r,m,d),m.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),m.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+u3+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let c=new _e(t,r);return c.name="The line and its pegs",c.castShadow=!0,c.receiveShadow=!1,c.userData.keepPainted=!0,c.userData.lod={near:n,far:o,on:"near"},c}var Mi=.5,Xn=8;function d3(e,t,n){let[o,r,s]=t,a=Array.from({length:Math.ceil((n-r)/Mi)},()=>[]);for(let i=0;i<e.count;i++){let u=e.getY(i);if(u<=r||u>=n)continue;let f=e.getX(i),l=e.getZ(i);Math.hypot(f-o,l-s)<4&&a[Math.floor((u-r)/Mi)]?.push(f,l)}let c=[],m=o,d=s,h=1;return a.forEach((i,u)=>{for(let f=0;f<4;f++){let l=[];for(let E=0;E<i.length;E+=2)Math.hypot(i[E]-m,i[E+1]-d)<h*1.45+.08&&l.push(i[E],i[E+1]);if(l.length<16)return;let x=E=>{let M=l.filter((y,g)=>g%2===E).sort((y,g)=>y-g);return(M[Math.floor(M.length*.03)]+M[Math.floor(M.length*.97)])/2};m=x(0),d=x(1);let v=[];for(let E=0;E<l.length;E+=2)v.push(Math.hypot(l[E]-m,l[E+1]-d));h=v.sort((E,M)=>E-M)[v.length>>1]}c.push([m,r+(u+.5)*Mi,d,h])}),c}function Iu(e,t,n){let o=d3(e,t,n);if(o.length<4)return null;let[r,s]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([s[0],s[1]+Mi,s[2],s[3]*.8]);let a=[],c=[];return o.forEach(([m,d,h,i],u)=>{for(let f=0;f<Xn;f++){let l=f/Xn*Math.PI*2;if(a.push(m+i*Math.cos(l),d,h+i*Math.sin(l)),!u)continue;let x=(u-1)*Xn+f,v=(u-1)*Xn+(f+1)%Xn;c.push(x,x+Xn,v,v,x+Xn,v+Xn)}}),Uu("Trunk shade",a,c)}function Gu({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:d,binding:h}of e){let{nx:i,ny:u}=d,f=n.length/3,l=new Set;for(let{id:x,keys:v,blend:E}of h)r.add(x),E>.3&&l.add(v[0]);n.push(...d.rest);for(let x=0;x<u-1;x++)for(let v=0;v<i-1;v++){let E=x*i+v;l.has(E)&&o.push(f+E,f+E+i,f+E+1,f+E+1,f+E+i,f+E+i+1)}}let s=t.length/3,a=[[],[]],c=1/0,m=-1/0;for(let d=0;d<s;d++)c=Math.min(c,t[d*3]),m=Math.max(m,t[d*3]);for(let d=0;d<s;d++){let h=t[d*3];!r.has(d)&&(h-c<.16||m-h<.16)&&a[h-c<.16?0:1].push(d)}for(let d of a){if(d.length<8)continue;let h=M=>{let y=d.map(g=>t[g*3+M]).sort((g,S)=>g-S);return[y[Math.floor(y.length*.05)],y[Math.floor(y.length*.95)],y[0],y[y.length-1]]},[i,u]=h(0),[,,f,l]=h(1),[x,v]=h(2),E=n.length/3;for(let M of[f,l])n.push(i,M,x,u,M,x,u,M,v,i,M,v);for(let M=0;M<4;M++){let y=(M+1)%4;o.push(E+M,E+M+4,E+y,E+y,E+M+4,E+y+4)}o.push(E+4,E+7,E+5,E+5,E+7,E+6)}return Uu("Laundry shade",n,o)}function Uu(e,t,n){let o=new Oe;o.setAttribute("position",new Ge(t,3)),o.setIndex(n);let r=new _e(o,new ut({colorWrite:!1,depthWrite:!1,side:$e}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function Vu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var $u=`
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
`;var ju=`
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
`;var Tt={value:null},m3=`
float strokes(vec2 uv, vec2 N, float seed, float lean, vec2 big, float gaps) {
  vec2 at = uv + .026 * (vec2(n1(uv * 5., vec2(5.), seed + 1.), n1(uv * 5., vec2(5.), seed + 2.)) - .5) + .0085 * (vec2(n1(uv * 9., vec2(9.), seed + 3.), n1(uv * 9., vec2(9.), seed + 5.)) - .5) + .0042 * (vec2(n1(uv * 37., vec2(37.), seed + 7.), n1(uv * 37., vec2(37.), seed + 9.)) - .5), q = at * N, c = floor(q); float best = -1.;
  for (int j = -2; j <= 2; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 g = h4(mod(o, N) + seed), r = h4(mod(o, N) + seed + 19.); if (r.w < gaps) continue;
    vec2 d = (q - o - .5 - vec2(.45, .75) * (g.xy - .5)) / N * 5.4; float a = lean + (g.z - .5) * .30, s = sin(a), t = cos(a); d = vec2(d.x * t + d.y * s, d.y * t - d.x * s);
    vec2 size = big * vec2(mix(.55, 1.15, r.x), mix(.55, 1.30, r.y)); d.y += (g.w - .5) * .34 * d.x * d.x / size.x; vec2 e = d / size; if (max(abs(e.x), abs(e.y)) > 1.5) continue;
    float in_ = (1. - pow(pow(abs(e.x), 2.3) + pow(abs(e.y), 2.6), .41)) * size.y, firm = smoothstep(-.7, .3, e.y * (r.z > .4 ? 1. : -1.)), dry = smoothstep(.10, .95, e.x * (g.w > .5 ? 1. : -1.));
    float hair = .62 * n1(vec2(d.x * 1.3 + 31. * r.x, d.y * 13. + 17. * g.x), vec2(997.), seed + 11.) + .38 * n1(vec2(d.x * 2.2 + 7. * r.z, d.y * 27. + 31. * r.y), vec2(997.), seed + 13.) - .5;
    best = max(best, in_ * mix(.45, 1., firm) * mix(1., .6, dry) + hair * (.010 + .22 * dry * dry * (1. - smoothstep(1., 1.42, abs(e.x))) + .040 * (1. - firm))); }
  return clamp(.5 + best / .16, 0., 1.);
}
vec4 paint(vec2 uv) {

  vec2 b = uv + vec2(0., .016 * (n1(uv * vec2(3., 5.), vec2(3., 5.), 689.) - .5) + .008 * (n1(uv * vec2(9., 13.), vec2(9., 13.), 691.) - .5) + .0025 * (n1(uv * vec2(19., 23.), vec2(19., 23.), 693.) - .5));
  float hairs = .30 * n1(b * vec2(5., 61.), vec2(5., 61.), 701.) + .34 * n1(b * vec2(11., 143.), vec2(11., 143.), 703.) + .36 * n1(b * vec2(23., 307.), vec2(23., 307.), 705.);
  return vec4(strokes(uv, vec2(3., 10.), 611., -.03, vec2(1.20, .27), .0), strokes(uv, vec2(4., 10.), 641., .05, vec2(.80, .20), .25), strokes(uv, vec2(5., 9.), 671., -.09, vec2(.55, .13), .45), clamp(.5 + 1.5 * (hairs - .5), 0., 1.));
}`;function Ku(e,t){Tt.value=ur(e,m3,t,"wall",null).paint(!0,t>512?8:2).texture}var Xu=`
uniform sampler2D uWallTile;

float coat(float f, float k, float mean) { float w = clamp(.75 * k, .004, .6); return mix(smoothstep(.5 - w, .5 + w, f), mean, smoothstep(.10, .42, w)); }

vec2 turned(vec2 p) { return vec2(12. * p.x - 5. * p.y, 5. * p.x + 12. * p.y) / 21.6; }

float turnedLight(float light, vec3 p) {
  float w = max(.05, 1.2 * fwidth(light)), u = p.x - p.y, tear = .34 * (hwNoise(vec2(p.z * 1.7, u * .6)) - .5) + .15 * (hwNoise(vec2(p.z * 6.3 + 4., u * 1.5)) - .5) + .10 * (hwNoise(vec2(p.z * 34., u * 4.)) - .5), at = light + tear * smoothstep(.0, .2, light) * smoothstep(1., .8, light);
  return .5 * smoothstep(.28 - w, .28 + w, at) + .5 * smoothstep(.72 - w, .72 + w, at);
}

vec3 stands(vec3 f, float wide) { return smoothstep(vec3(.5 - wide), vec3(.5 + wide), f); }

vec3 paintedWall(vec2 p, vec2 sun, float lit, float px, float rain, float worn, float crack) {


  vec2 gx = clamp(dFdx(p), -px, px), gy = clamp(dFdy(p), -px, px), sx = turned(gx), sy = turned(gy);
  vec4 skin = textureGrad(uLimeTile, p / 1.6, gx / 1.6, gy / 1.6), far_ = textureGrad(uWallTile, p / 8.64 + vec2(.13, .37), gx / 8.64, gy / 8.64), dab = textureGrad(uWallTile, turned(p) + .21, sx, sy), run = textureLod(uWallTile, vec2(p.y / 9. + .3, p.x / 1.9636), log2(max(px * float(textureSize(uWallTile, 0).x) / 1.9636, 1.)));

  float round_ = p.x * .145444; vec3 broad = .46 + .38 * sin(vec3(11., 17., 23.) * round_ + vec3(1.9, 2.1, 1.7) * sin(vec3(1.3, 1.7, 1.1) * p.y + vec3(7., 5., -9.) * round_ + vec3(0., 2., 1.)) + vec3(0., 1., 4.));
  float fine = 1. - smoothstep(.0035, .012, px), mid = 1. - smoothstep(.006, .020, px), hair = dab.a - .5, tooth = (skin.a - .5) * .5 + (skin.b - .5) * .4;
  float away = smoothstep(.012, .042, px);
  float torn = .16 * hair * mid, k = px / .256, kk = px / .0492;
  vec3 at = far_.rgb + torn + vec3(0., .10 * (1. - lit), 0.); float a = coat(at.r, k, .52), b = coat(at.g, k, .34), c = coat(at.b, k, .22);

  vec3 found = smoothstep(vec3(.34, .30, .24), vec3(.62, .52, .40), broad.gbr) * mix(1., .66, smoothstep(.003, .009, px)); a = mix(.52, a, .18 + .82 * found.x); b = mix(.34, b, .15 + .85 * found.y); c = mix(.22, c, .25 + .75 * found.z);

  vec3 o = mix(vec3(.890, .880, .930), vec3(.900, .806, .770), lit);
  o = mix(o, mix(vec3(1.015, 1.005, .965), vec3(1.040, 1.012, .915), lit), a);
  o = mix(o, mix(vec3(.885, .910, 1.125), vec3(.868, .862, 1.010), lit), b * .74);
  o = mix(o, mix(vec3(1.105, 1.140, 1.200), vec3(1.066, 1.092, 1.070), lit), c * mix(.62, .46, smoothstep(.003, .009, px)));

  float laid = broad.r + .30 * (far_.r - .5) + .16 * (far_.g - .5) + .5 * torn, brim = .018 + 1.6 * px; laid = mix(smoothstep(.46 - brim, .46 + brim, laid), smoothstep(.15, .80, laid), .30);
  o *= mix(mix(vec3(.975, .978, 1.03), vec3(1.052, 1.006, .915), lit), mix(vec3(1.02, 1.02, .99), vec3(.946, .952, 1.030), lit), mix(laid, .5, .6 * away));

  vec3 rim = smoothstep(vec3(.040), vec3(.0), abs(at - .522)) - .9 * smoothstep(vec3(.036), vec3(.0), abs(at - .480));
  o *= 1. + dot(rim * found, vec3(.030, .022, .036)) * fine;

  o *= mix(vec3(1.), mix(vec3(.945, .955, 1.0), vec3(.962, .952, .958), lit), (.25 + .75 * found.y) * coat(run.g + .10 * (run.a - .5), px / .058, .34)) * mix(vec3(1.), mix(vec3(1.05, 1.06, 1.07), vec3(1.022, 1.026, 1.030), lit), (.25 + .75 * found.x) * coat(run.b + .10 * (run.a - .5), px / .058, .22));

  vec2 to = normalize(sun + vec2(.001, .22));
  { float turn_ = gx.x * gy.y - gx.y * gy.x; vec3 toward = (dFdx(at) * (to.x * gy.y - to.y * gy.x) + dFdy(at) * (gx.x * to.y - gx.y * to.x)) / (abs(turn_) < 1e-12 ? 1e-12 : turn_), band = 1. - smoothstep(vec3(0.), vec3(max(.045, 1.3 * k)), abs(at - .5));
    float up = dot(band * clamp(toward * -.256, -1., 1.), vec3(.75, .8, mix(.9, .30, smoothstep(.003, .009, px))) * found); o *= 1. + clamp(up, -1., 1.) * mix(.05, up > 0. ? .16 : .20, lit) * (1. - smoothstep(.0028, .0065, px)); }

  float busy = mix(.22, .85, smoothstep(.35, .75, far_.g + .4 * (far_.a - .5)) * (1. - .8 * smoothstep(.4, .7, far_.b)));
  vec3 d = dab.rgb + .16 * hair * fine; float da = coat(d.r, kk, .52), db = coat(d.g, kk, .34), dc = coat(d.b, kk, .22);
  o *= mix(vec3(1.), mix(mix(vec3(.950, .948, .930), vec3(.976, .966, .960), lit), mix(vec3(1.020, 1.025, 1.050), vec3(1.012, 1.014, 1.016), lit), da) * mix(vec3(1.), mix(vec3(.950, .945, 1.025), vec3(.972, .966, .992), lit), db)
    * mix(vec3(1.), mix(vec3(1.070, 1.085, 1.110), vec3(1.026, 1.031, 1.028), lit), dc), mix(.75, busy, lit));
  if (px < .005) { vec4 e = textureGrad(uWallTile, turned(p + to * max(.0035, 1.2 * px)) + .21, sx, sy); float wide = max(.07, kk), up = dot(stands(d, wide) - stands(e.rgb + .16 * hair * fine, wide), vec3(.6, .8, 1.)); o *= 1. + clamp(up, -1., 1.) * mix(.05, up > 0. ? .10 : .12, lit) * (.35 + busy) * (1. - smoothstep(.0025, .005, px)); }
  o *= 1. + fine * (.034 * hair + .020 * (far_.a - .5));

  float close = smoothstep(.0028, .0011, px);
  if (close > 0.) { vec4 t = textureLod(uWallTile, vec2(5. * p.x + 12. * p.y, 5. * p.y - 12. * p.x) / 6.17143 + .4, log2(max(px * float(textureSize(uWallTile, 0).x) / .4747, 1.))); vec3 u = t.rgb + .16 * (t.a - .5); float q = px / .0139;
    vec3 touch = mix(mix(vec3(.942, .936, .918), vec3(.958, .940, .930), lit), vec3(1.016, 1.020, 1.022), coat(u.r, q, .52)) * mix(vec3(1.), mix(vec3(.940, .935, 1.010), vec3(.955, .945, .972), lit), coat(u.g, q, .34))
      * mix(vec3(1.), mix(vec3(1.070, 1.082, 1.100), vec3(1.050, 1.058, 1.052), lit), coat(u.b, q, .22)); o *= mix(vec3(1.), touch * (1. + .07 * (t.a - .5)), close); }

  if (rain > .01) {

    float lot = .5 + .28 * sin(round_ * 53. + 2.1 * sin(round_ * 19. + 1.)) + .22 * sin(round_ * 131. + 1.7 * sin(round_ * 41.)), gather = smoothstep(.52, .86, lot);
    float thread = run.a + .30 * (run.r - .5) + .16 * (lot - .5), len = rain - .62 * (1. - gather) - .25 * (1. - smoothstep(.3, .8, run.b)), wet = gather * smoothstep(.0, .55, len) * mix(smoothstep(.54, .74, thread), .30, smoothstep(.5, 2., px / .012));

    float hang = rain + .62 * (lot - .62) + .34 * (run.b - .30) + .30 * (run.r - .5) + .26 * (far_.r - .5) + .12 * (run.a - .5), edge_ = .016 + px * 2. + .16 * (1. - rain); vec3 stain = mix(mix(vec3(.90, .92, .95), vec3(.935, .900, .880), lit), vec3(1.), .9 * away);
    o *= mix(vec3(1.), stain, smoothstep(.46 - edge_, .46 + edge_, hang)) * mix(vec3(1.), stain, smoothstep(.76 - edge_, .76 + edge_, hang)) * (1. - .04 * fine * smoothstep(.05, .0, abs(hang - .48)));
    o *= mix(vec3(1.), mix(vec3(.80, .84, .90), vec3(.830, .800, .790), lit), wet * (1. - .75 * away)); }

  float climb = .28 + .24 * (far_.r - .5) + .20 * (far_.g - .5) + .12 * (dab.r - .5) + .04 * hair, h = p.y - .04, soft = .006 + px;
  float low = smoothstep(climb + soft, climb - soft, h), high = smoothstep(climb * 1.55 + .16 + soft, climb * 1.55 + .16 - soft, h + .06 * (dab.g - .5));
  o *= mix(vec3(1.), mix(vec3(.88, .92, .90), vec3(.895, .842, .775), lit), high * (1. - .55 * away)) * mix(vec3(1.), mix(vec3(.80, .87, .80), vec3(.800, .760, .655), lit), low * (1. - .45 * away));

  float thin = coat(.55 * worn + .45 * dab.g + .30 * hair - .22, px / .13, worn * .4) * mix(.55, 1., fine); o *= mix(vec3(1.), mix(vec3(.90, .88, .92), vec3(.935, .880, .845), lit), thin * .85);
  o *= 1. - crack * vec3(.26, .30, .32);

  float rake = -dot((skin.rg - .5) / .9, mix(vec2(.06, .62), sun * 1.35 + vec2(0., .30), lit)); o *= 1. + clamp(rake, -.30, .24) * mix(.72, .45, close);
  return o * mix(vec3(1.), vec3(1., 1.06, 1.09), lit * away) / mix(vec3(.976, .993, 1.080), vec3(.948, .953, .975), lit);
}
`;var Yn=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,pr=16,jt={rect:{value:Array.from({length:pr},()=>new ft(0,0,-1,-1))},no:{value:new Float32Array(pr)},span:{value:Array.from({length:4},()=>new Ee(0,0))},kind:{value:new Float32Array(pr)},n:0},Ga=[];function Yu(e,t=!1,n=-3.52,o=1.47){if(jt.n>=pr)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:jt.n++};s<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),Ga.push(a),Ga.sort((c,m)=>c.wall-m.wall||c.no-m.no),Ga.forEach((c,m)=>{jt.rect.value[m].fromArray(c.rect),jt.kind.value[m]=c.kind,jt.no.value[m]=c.no}),jt.span.value.forEach((c,m)=>c.set(Ga.filter(d=>d.wall<m).length,Ga.filter(d=>d.wall<=m).length))}var Zu=`uniform vec4 uHwOpen[${pr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${pr}], uHwOpenKind[${pr}];
`,Qu=`{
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

    rain_=.62*(1.-smoothstep(.0,1.35,underTop)); worn_=.8*meld*(1.-smoothstep(.9,2.1,h));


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
      { float down=r.y-.09-h; rain_=max(rain_,step(0.,down)*(1.-smoothstep(.1,1.25,down))*(1.-smoothstep(e.x+.02,e.x+.14,abs(along-c.x)))); }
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
    W*=mix(vec3(1.),vec3(.72,.68,.62),streak*.42);
    float exposed=max(splash,max(streak,sill));
    float chip=(.49*skip+.3*dry+.21*m1)+.25*exposed;
    if(wallId>.5) W*=mix(vec3(1.),vec3(.84,.67,.57),smoothstep(.767,.88,chip)*detail*(.16+.52*exposed)*(1.-quiet));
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
}`,Ju=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,ed=`{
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
    float stroke=hwNoise(vec2(rl.x*8.,t*2.6));


    float tooth=hwNoise(vec2(rl.x*34.+stroke*.8,t*4.)+h2);
    float rake=hwNoise(vec2(rl.x*14.+stroke*.26,t*1.38)+3.);
    float fine=foot*(1.-smoothstep(.009,.037,fwidth(rl.x)));
    float seam=f+.075*(stroke-.5)+fine*.047*(tooth-.5);
    R*=1.+fine*((tooth-.5)*.17+(rake-.5)*.29);
    R+=vec3(.22,.17,.10)*fine*smoothstep(.61,.79,.53*rake+.47*tooth);


    float across=(rl.x+5.246)/.2685;
    float row=fract(across+.018*(stroke-.5));
    float arc=cos(6.28318*row);
    float edge=smoothstep(.61,.99,abs(row-.5)*2.);
    float rollOff=1.-smoothstep(.22,.94,fwidth(across));
    R*=1.+rollOff*(.102*arc+.067*sin(6.28318*row)-.079*edge)*(.72+.35*kiln);
    R*=mix(vec3(1.),vec3(.66,.599,.68),smoothstep(.76,.998,seam)*foot*(.79+.21*stroke));
    R+=vec3(.27,.202,.132)*(1.-smoothstep(.01,.124,seam))*foot*(.22+.78*stroke);
    float clayWash=hwNoise(vec2(rl.x*1.86+.44*t,t*.52)+3.);
    R*=mix(vec3(.91,.85,.84),vec3(1.044,1.039,1.07),smoothstep(.32,.71,clayWash));
    R*=1.+(h1-.5)*.078*whole+(stroke-.5)*.155*foot;
    R*=mix(vec3(1.045,.985,.93),vec3(.95,.975,1.02),mix(.5,h2,whole));

    float lifted=step(.93,h3);
    R*=1.+lifted*(hwHash(id+9.9)-.45)*.34*whole;


    vec2 sp=vec2(rl.x,t*.596);
    float sx=fract((rl.x+5.246+.134)/.2685);
    float zone=(1.-smoothstep(.3,2.6,t))+.8*smoothstep(8.4,9.9,t);
    float dens=zone*mix(.50,1.,rear);
    if(dens>=.05){
    float lodge=max(smoothstep(.45,.95,f),1.-smoothstep(.10,.30,min(sx,1.-sx)));
    float clump=hwFbm(sp*vec2(3.3,4.1)+vec2(rear*17.,0.))+.22*lodge;
    float moss=smoothstep(1.01-.30*dens,1.12-.30*dens,clump)*step(.08,dens);
    vec3 mossC=mix(vec3(.060,.070,.018),vec3(.150,.140,.036),hwNoise(sp*9.+3.));

    vec2 cell=floor(sp/.18), cf=fract(sp/.18);
    float lh=hwHash(cell+vec2(rear*7.,3.));
    vec2 ctr=.3+.4*vec2(hwHash(cell+1.7),hwHash(cell+8.3));
    float rad=.16+.20*hwHash(cell+4.4);
    float rr=length(cf-ctr)+.10*(hwNoise((cell+cf)*7.)-.5);
    float lich=(1.-smoothstep(rad*.55,rad,rr))*step(.985-.14*dens,lh)*step(.05,dens);
    R*=mix(vec3(1.),mix(vec3(1.10,1.32,1.50),vec3(1.0,1.18,1.42),hwHash(cell+6.6)),lich*.55);
    R=mix(R,mossC/alb,moss*.48);
    }
    outgoingLight*=mix(vec3(1.),R,near);
  }
}`,td=`{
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
}`;var Ua={sun:{value:null},live:{value:0}},p3="vec3(.765,0.,.644)",sa=qa.front,od=.744,pt=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},nd={day:[-.86,-1.42],low:[1.15,-.52]},Po={rafter:-6.91+(Bo[0].x[0]+Bo[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},bc=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${pt(sa.x)},${pt(sa.y+.457)}), tip=top+lean*${pt(sa.z-od)}, q=p-vec2(${pt(sa.x)},${pt(sa.y)})-lean*${pt(sa.z-od)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${nd.day.map(pt)}),vec2(${nd.low.map(pt)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${pt(Po.lip)}?-1.:p.y-(${pt(Po.tiles)}-${pt(Po.lip)}*down)+.020*abs(sin((p.x-lean.x*${pt(Po.lip)})*14.6));
  float t=(${pt(Po.under)}-p.y)/down; if(t>past&&t<${pt(Po.out)}+.02){ float x=(p.x-lean.x*t-${pt(Po.rafter)})/${pt(Po.bay)}; in_=max(in_,min(${pt(Po.half)}-abs(fract(x+.5)-.5)*${pt(Po.bay)},(${pt(Po.out)}-t)*down)); }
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

vec3 castTone(float c, float h){ return mix(vec3(1.),mix(vec3(.375,.355,.485),vec3(.315,.335,.565),smoothstep(.4,3.9,h)),c); }
`;function ia(e,t=.744,n="1."){let o=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(s,a)=>{o.call(e,s,a),Object.assign(s.uniforms,{uCastSun:Ua.sun,uCastLive:Ua.live,uCastLow:Vn,uCastNone:$n,...s.uniforms.uHwOpen?{}:{uHwOpen:jt.rect,uHwOpenSpan:jt.span,uHwOpenKind:jt.kind}}),s.vertexShader=`varying vec3 vCastAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),s.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(s.fragmentShader)?"":Yn)+bc+s.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${pt(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${p3},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(vCastAt.xy,vCastAt.z-${pt(t)},px_,uCastLow)*sun_,vCastAt.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>r()+"-cast",e}var lo=`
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
`;var Va={tile:{value:null},on:{value:0}},h3=`
const vec2 N = vec2(11., 4.), SIZE = vec2(1.05, 2.1);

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
    float in_ = min(wide - abs(r.x), .2 * (1. - along)) + (r.x > 0. ? .0100 : .0025) * fibre; if (along > 1. || in_ < -.0012) continue;
    tone = mix(tone, h.w, smoothstep(-.0012, .0012, in_)); top = k.w; }
  return tone;
}
vec4 paint(vec2 uv) {
  #define R(p, a, b, s) (n1((p) * vec2(a, b), vec2(a, b), s) - .5)

  vec2 w = uv + vec2(.115, .0) * R(uv, 2., 3., 301.) + vec2(.052, .012) * R(uv, 5., 8., 307.) + vec2(.0100, .0) * R(uv, 17., 22., 311.);
  float hair = R(w, 128., 9., 331.), fibre = 1.2 * R(w, 53., 13., 333.) + .8 * hair;
  float tone = coat(coat(coat(.5, w, vec2(7., 3.), 401., 1.1, fibre), w, vec2(13., 5.), 433., .72, fibre), w, vec2(23., 9.), 467., .40, fibre);

  float press = smoothstep(-.22, .24, R(uv, 6., 7., 317.) + .5 * R(uv, 13., 17., 319.)), big = ropes(w, N, 341.), cleft = 1. - smoothstep(-.0015, .0020, big + .0040 * fibre - mix(-.010, .0125, press));
  float slim = (1. - smoothstep(-.0012, .0016, ropes(w + vec2(.004, 0.) * hair, vec2(27., 7.), 353.) + .0030 * fibre + .0060 - .0120 * smoothstep(.02, .24, R(uv, 9., 6., 321.))));

  float lip = smoothstep(.030, .004, big) * press;
  return vec4(tone, coat(.5, w + vec2(.31, .17), vec2(37., 13.), 499., .55, fibre), max(cleft, .55 * slim), lip);
}
`;async function rd(e,t){let n=ur(e,h3,t,"bark");await e.compileAsync(n.scene,n.camera),Va.tile.value=n.paint(!0,t<1024?2:8).texture,Va.on.value=1}var ad=`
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

  float lie = facing + .62 * (s.r - .5) + .14 * (s.g - .5), soft = clamp(fwidth(facing), .004, .14), in_ = smoothstep(.46 - soft, .46 + soft, lie) * smoothstep(.34, .62, seen + .16 * (s.r - .5)), high = in_ * smoothstep(1.12 - soft, 1.12 + soft, lie + .25 * s.a);
  float tone = clamp(s.r + .40 * (s.g - .5), 0., 1.);
  vec3 shade = mix(mix(vec3(.150, .100, .112), vec3(.300, .222, .200), smoothstep(.0, .55, tone)), vec3(.440, .372, .356), smoothstep(.55, 1., tone));
  vec3 light = mix(mix(vec3(.210, .108, .056), vec3(.345, .198, .096), smoothstep(.0, .5, tone)), vec3(.460, .292, .150), smoothstep(.5, 1., tone)); light = mix(light, vec3(.565, .392, .218), high);
  shade += vec3(.004, .040, -.010) * (1. - smoothstep(1.2, 2.6, p.y)) * (1. - own);
  vec3 c = mix(shade, light, in_); float deep = s.b;
  c = mix(c, mix(vec3(.090, .058, .072), vec3(.150, .076, .052), in_), .86 * deep); barkSun = in_ * (1. - .75 * deep);
  return vec4(c, deep);
}
`;var $a={tile:{value:null},on:{value:0}},v3=`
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
`,x3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function sd(e,t){let n=ur(e,v3,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=ur(e,x3,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),$a.tile.value=r.paint().texture,o.dispose(),$a.on.value=1}function id(e,t,n=0){let o=new Int32Array(t*t),r=o.length,s=0,a=0,c=0;for(;c<r;){for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let m=s>>>28,d=c+16<r?c+16:r;for(s<<=4,a-=4;c<d;c++){let h=0,i;for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(;(i=Math.clz32(~s))>=a;)for(h+=a,s=a=0;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(h+=i,s=s<<i<<1,a-=i+1;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let u=m?h<<m|s>>>32-m:h;s<<=m,a-=m;let f=c%t;o[c]=(u&1?-(u+1>>1):u>>1)+(c<t?f?o[c-1]:0:f?o[c-1]+o[c-t]-o[c-t-1]:o[c-t])}}return o}function cd(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=id(o,n.island.N),s=id(o,n.ground.N,n.island.bytes),a=({N:c,x0:m,z0:d,cw:h,ch:i},u)=>{let f=new Float32Array(r.length);for(let l=0;l<f.length;l++)f[l]=(r[l]+(u?u[l]:0))/n.scale;return{N:c,x0:m,z0:d,cw:h,ch:i,h:f}};return{island:a(n.island),ground:a(n.ground,s),profile:n.profile}}function ld(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!g3(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function g3(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var fd=`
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
`;var dd=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function ud(e){let t=new Uint8Array(e),n=new DataView(e),o=L=>n.getUint32(L,!0),r=o(48),s=o(64);if(o(12)||o(44)!==1||t[r+12]!==163||n.getUint16(r+10,!0)!==40||o(32)>1||o(36)!==1)throw new Error("not an opaque ETC1S picture");let a=o(20),c=o(24),m=o(40),d=0,h=0,i=0,u=0,f=(L,H)=>{d=L,h=L+H,i=u=0},l=L=>{for(;u<L;)i|=(d<h?t[d++]:0)<<u,u+=8;let H=i&(1<<L)-1;return i>>>=L,u-=L,H},x=L=>{for(;u<16;)i|=(d<h?t[d++]:0)<<u,u+=8;let H=L.of[i&L.mask],R=H>>>16;return i>>>=R,u-=R,H&65535},v=L=>{let H=0,R=0,T;do T=l(L+1),H|=(T&(1<<L)-1)<<R,R+=L;while(T>>L);return H},E=L=>{let H=Math.max(1,...L),R=new Uint32Array(1<<H),T=new Uint32Array(18),B=new Uint32Array(18);for(let D of L)D&&T[D]++;for(let D=1;D<17;D++)B[D+1]=B[D]+T[D]<<1;return L.forEach((D,P)=>{if(!D)return;let U=B[D]++,O=0;for(let X=0;X<D;X++)O=O<<1|U&1,U>>=1;for(;O<R.length;O+=1<<D)R[O]=D<<16|P}),{of:R,mask:R.length-1}},M=()=>{let L=l(14);if(!L)return null;let H=new Array(21).fill(0),R=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],T=l(5);for(let P=0;P<T;P++)H[R[P]]=l(3);let B=E(H),D=new Array(L).fill(0);for(let P=0;P<L;){let U=x(B);if(U<17)D[P++]=U;else if(U===17)P+=l(3)+3;else if(U===18)P+=l(7)+11;else{let O=U===19?l(2)+3:l(7)+7,X=D[P-1];for(;O-- >0;)D[P++]=X}}return E(D)},y=n.getUint16(s,!0),g=n.getUint16(s+2,!0),S=[o(s+4),o(s+8),o(s+12)],w=s+20+20*m,_=new Uint32Array(y),p=new Uint32Array(g);f(w,S[0]);{let L=[M(),M(),M()],H=M(),R=l(1),T=[16,16,16],B=0;for(let D=0;D<y;D++){B=B+x(H)&7;for(let P=0;P<(R?1:3);P++)T[P]=T[P]+x(L[T[P]<=9?0:T[P]<=21?1:2])&31;R&&(T[1]=T[2]=T[0]),_[D]=(T[0]<<3|T[1]<<11|T[2]<<19|(B<<5|B<<2|3)<<24)>>>0}}f(w+S[0],S[1]);{if(l(2))throw new Error("a shared palette");let L=l(1),H=L?null:M(),R=[0,0,0,0],T=[3,2,0,1];for(let B=0;B<g;B++){let D=0;for(let P=0;P<4;P++){let U=R[P]=L||!B?l(8):x(H)^R[P];for(let O=0;O<4;O++){let X=T[U>>2*O&3],$=4*O+P,j=$&7,ne=$>>3;D|=(X&1)<<8*(3-ne)+j|X>>1<<8*(1-ne)+j}}p[B]=D>>>0}}f(w+S[0]+S[1],S[2]);let z=M(),b=M(),k=M(),A=M(),C=l(13),W=[];for(let L=0;L<m;L++){let H=Math.max(1,a>>L),R=Math.max(1,c>>L),T=H+3>>2,B=R+3>>2,D=new Uint32Array(2*T*B),P=new Uint32Array(C),U=s+20+20*L,O=C>>1,X=0,$=0,j=0,ne=0,Q=0,oe=new Uint16Array(T),ee=new Uint8Array(T+1);f(o(80+24*L)+o(U+4),o(U+8));for(let re=0,ce=0;re<B;re++){let ae=0;for(let te=0;te<T;te++){te&1||(re&1?$=ee[te]:(ne?(ne--,$=j):($=x(z),$===256?(ne=v(4)+2,$=j):j=$),ee[te]=$>>4));let F=$&3,V=oe[te];$>>=2,F===1?Q=V:F===2?Q=ae:F===3&&(Q+=x(b),Q>=y&&(Q-=y)),ae=V,oe[te]=Q;let N;if(X)X--,N=g;else if(N=x(k),N===g+C){let q=x(A);X=(q===63?v(7):q)+2,N=g}if(N>=g){let q=N-g;N=P[q],q&&(P[q]=P[q>>1],P[q>>1]=N)}else P[O++]=N,O===C&&(O=C>>1);D[ce++]=_[Q],D[ce++]=p[N]}}W.push({data:new Uint8Array(D.buffer),width:H,height:R})}return{width:a,height:c,levels:W,srgb:t[r+13]===1&&t[r+14]===2}}var Ei=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(n=>n(ud(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${ud.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:n})=>{let[o,r]=this.#o.shift();n.wrong?r(new Error(n.wrong)):o(n)},this.#e.onerror=n=>{for(let[,o]of this.#o.splice(0))o(new Error(n.message||"the pictures' worker stopped"))}),new Promise((n,o)=>{this.#o.push([n,o]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:n,height:o,levels:r,srgb:s}=await this.#r(t),a=new sf(r,n,o,V1,Ur);return a.minFilter=r.length>1?Gr:io,a.magFilter=io,a.generateMipmaps=!1,a.needsUpdate=!0,a.colorSpace=s?wo:$1,a}load(t,n,o,r){fetch(t).then(s=>{if(!s.ok)throw new Error(t+" "+s.status);return s.arrayBuffer()}).then(s=>this._createTexture(s)).then(s=>n?.(s)).catch(s=>r?.(s))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var bn=.02,ca=9.8,md=new K(.84,.24,.485).normalize(),y3=`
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
  }`,w3=`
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
  }`,pd=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,b3=`
  uniform float uAge, uR0, uR1, uH, uSeed;
  varying vec3 vW, vN; varying vec3 vC;
  void main() {
    float a = atan(position.z, position.x), v = position.y + .5;
    float rise = 1. - pow(1. - min(uAge / .26, 1.), 2.4), fall = smoothstep(.30, 1., uAge);
    float r = mix(uR0, uR1, .75 * rise + .25 * uAge) + v * v * uR1 * (.62 + .14 * sin(a * 3. + uSeed * 3.)) * (.5 + .5 * rise + .5 * fall);
    vec3 p = vec3(cos(a) * r, v * uH * rise * (1. - .72 * fall), sin(a) * r);
    vC = vec3(cos(a), v, sin(a)); vN = normalize(vec3(cos(a), .35 + .5 * v, sin(a)));
    vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,S3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying vec3 vC;
  ${pd}
  void main() {

    float a = atan(vC.z, vC.x), x = a * 1.27324 + .34 * sin(a * 2. + uSeed * 6.) + .55 * (h3(vec3(uSeed * 7., 2., 9.)) - .5) * vC.y, id = mod(floor(x), 8.), f = fract(x) - .5, own = h3(vec3(id * 3.1 + 1.7, uSeed * 23., 4.)), tall = smoothstep(.25, .95, own);
    f += .22 * (own - .5) + (own - .5) * .5 * vC.y; float px = fwidth(vC.y) + 1e-4, web = .26 + .13 * vn3(vec3(cos(a) * 1.7, sin(a) * 1.7, uSeed * 31.)) + .05 * vn3(vec3(cos(a) * 6., sin(a) * 6., uSeed * 11.)), thread = pow(max(0., 1. - abs(f) * (2.4 + 2. * uAge)), 2.6), hump = tall * thread;
    float top = web + .34 * hump, in_ = top - vC.y;
    float n = fbm3(vec3((vW.x - uC.x) * 13., (vW.y - uC.y) * 4. - uAge * 1.4, (vW.z - uC.z) * 13.) + uSeed * 17.), gone = 1.05 * smoothstep(.22, .78, uAge);
    float run = vn3(vec3(cos(a) * 9., sin(a) * 9., vC.y * 1.6 - uAge * 2. + uSeed * 13.)), stroke = smoothstep(.46, .54, run + .30 - .52 * vC.y / max(top, .1));
    float a_ = smoothstep(0., 1.3 * px, in_) * smoothstep(gone - .05, gone + .05, n + .30 * vC.y + .16), lip = max(stroke, (1. - smoothstep(.014, .022 + px, in_)) * smoothstep(.40, .52, run + .3 * hump));
    a_ *= smoothstep(-px, px, vC.y - .11 * smoothstep(.40, .75, vn3(vec3(cos(a) * 4., sin(a) * 4., uSeed * 7. + uAge * 2.)))) * mix(.22, .84, lip) * uOpacity;
    vec3 N = normalize(vN) * (gl_FrontFacing ? 1. : -1.); float lit = smoothstep(-.02, .10, dot(N, uSun) + .3 * (n - .5));
    vec3 c = mix(mix(vec3(.25, .43, .52), vec3(.50, .68, .70), lit), mix(vec3(.62, .73, .83), vec3(1., .95, .84), lit), lip);
    gl_FragColor = vec4(c * c, a_);
    #include <colorspace_fragment>
  }`,M3=`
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
    float w = max(size * .7, minW), len = max(size + length(v) * .03, minW);
    pv.xy += dir * position.y * len * .5 + perp * position.x * w * .5;
    vQ = position.xy; vA = alive * min(1., size / max(minW, 1e-4) + .35);
    gl_Position = projectionMatrix * pv;
    if (alive < .5) gl_Position = vec4(2., 2., 2., 1.);
  }`,E3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.20,.38,.48), vec3(.92,.84,.66), step(-.05, vQ.y + .5 * vQ.x)), a);
    #include <colorspace_fragment>
  }`,_3=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,z3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,k3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${pd}
  void main() {
    float r = length(vQ);
    vec2 q = (vW.xz - uC.xz);
    float n = fbm3(vec3(q * 7., uSeed * 9. + uAge * .6));
    float lace = vn3(vec3(q * 34., uSeed * 5.));
    float way = mix(.10, .74, sqrt(min(1., uAge * 1.6))), ring = abs(r - way) / mix(.42, .26, uAge);
    float thr = mix(.26, .92, uAge) + .42 * ring * ring;
    float a = smoothstep(thr, thr + .12, n + .16 * (lace - .5)) * smoothstep(.40, .56, lace + .16 * (1. - uAge)) * (1. - smoothstep(.86, 1., r)) * (1. - .6 * smoothstep(.25, 1., uAge)) * uOpacity;
    if (a < .02) discard;
    gl_FragColor = vec4(mix(vec3(.23,.43,.50),vec3(.82,.78,.66),smoothstep(.44,.60,lace)), a * .42);
    #include <colorspace_fragment>
  }`;function hd({scene:e,camera:t,rand:n=Math.random}){let o=(V,N)=>V+(N-V)*n(),r=0,s=[0,1,2].map(()=>{let V={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:md},uSea:{value:bn},uWet:{value:1}},N=new _e(new Oe,new at({uniforms:V,vertexShader:y3,fragmentShader:w3,side:$e,fog:!1}));return N.visible=!1,N.frustumCulled=!1,e.add(N),{mesh:N,u:V,leap:null}}),a=s[0].mesh,c=!1;function m(V){for(let N of s)N.mesh.geometry=V;c=!0}let d=new cf(1,1,1,48,8,!0),h=Array.from({length:6},()=>{let V={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:md},uC:{value:new K}},N=new _e(d,new at({uniforms:V,vertexShader:b3,fragmentShader:S3,transparent:!0,depthWrite:!1,side:$e,fog:!1}));return N.visible=!1,N.frustumCulled=!1,e.add(N),{mesh:N,u:V,t0:-1e9,life:1}}),i=new ni(.5,40).rotateX(-Math.PI/2),u=Array.from({length:6},()=>{let V={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new K}},N=new _e(i,new at({uniforms:V,vertexShader:z3,fragmentShader:k3,transparent:!0,depthWrite:!1,fog:!1}));return N.visible=!1,N.frustumCulled=!1,N.renderOrder=-1,e.add(N),{mesh:N,u:V,t0:-1e9,life:1,r:.5}}),f=new Lo(1,1),l={value:1},x=Array.from({length:8},()=>{let V={uAge:{value:0},uOpacity:{value:.2},uDay:l},N=new _e(f,new at({uniforms:V,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:_3,transparent:!0,depthWrite:!1,fog:!1}));return N.visible=!1,N.frustumCulled=!1,e.add(N),{mesh:N,u:V,t0:-1e9,life:1.3,p:new K,size:.4}}),v=160,E=new Oe,M=new Float32Array(v*12),y=[];for(let V=0;V<v;V++){M.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],V*12);let N=V*4;y.push(N,N+1,N+2,N,N+2,N+3)}E.setAttribute("position",new we(M,3)),E.setIndex(y),E.userData.dynamic=!0;let g=new we(new Float32Array(v*12),3),S=new we(new Float32Array(v*12),3),w=new we(new Float32Array(v*4).fill(-1e9),1),_=new we(new Float32Array(v*4),1);E.setAttribute("aP0",g),E.setAttribute("aV0",S),E.setAttribute("aT0",w),E.setAttribute("aSize",_);let p={uT:{value:0},uPx:{value:.001},uSea:{value:bn}},z=new _e(E,new at({uniforms:p,vertexShader:M3,fragmentShader:E3,transparent:!0,depthWrite:!1,side:$e,fog:!1}));z.frustumCulled=!1,z.visible=!1,e.add(z);let b=0,k=-1;function A(V,N,q,Y=r){let ie=b;b=(b+1)%v;for(let ue=ie*4;ue<ie*4+4;ue++)g.setXYZ(ue,V.x,V.y,V.z),S.setXYZ(ue,N.x,N.y,N.z),w.setX(ue,Y),_.setX(ue,q);g.needsUpdate=S.needsUpdate=w.needsUpdate=_.needsUpdate=!0,k=Math.max(k,Y+1.7)}let C=null,W=0,L=[-1e9,-1e9,-1e9,-1e9];function H(V){C=V}let R=V=>V.reduce((N,q)=>r-q.t0>q.life?q:r-N.t0>r-q.t0?N:q,V[0]),T=new K,B=new K;function D(V,N,q,Y,ie=0){let ue=q?1+.6*ie:.45,pe=q?.85:.5,Z=R(h);Z.t0=r,Z.life=pe,Z.mesh.position.set(V,bn-.01,N),Z.mesh.visible=!0,Z.u.uR0.value=q?.08:.04,Z.u.uR1.value=q?.15*ue:.08,Z.u.uH.value=q?o(.29,.38)*ue:o(.17,.24),Z.u.uSeed.value=n(),Z.u.uC.value.set(V,bn,N);let se=R(u);se.t0=r+(q?.13:.07),se.life=q?3.2:2,se.r=q?.55*ue:.3,se.mesh.position.set(V,bn+.004,N),se.u.uSeed.value=n(),se.u.uC.value.set(V,bn,N);let de=Math.round(q?o(22,34)*Math.min(ue,1.4):o(8,12)),xe=Z.u.uR1.value;for(let ve=0;ve<de;ve++){let Re=o(0,Math.PI*2),ke=o(55,80)*Math.PI/180,Ce=q?o(1.5,3):o(1.1,2.2);T.set(V+Math.cos(Re)*xe*.8,bn+o(.02,.12),N+Math.sin(Re)*xe*.8),B.set(Math.cos(Re)*Math.cos(ke)*Ce+Y.x*.15,Math.sin(ke)*Ce,Math.sin(Re)*Math.cos(ke)*Ce+Y.z*.15),A(T,B,o(.015,.03),r+(q?.06:0)+o(0,.05))}if(q){let ve=R(x);ve.t0=r,ve.life=o(.7,1),ve.size=o(.35,.5)*ue,ve.p.set(V,bn+o(.1,.2),N),ve.u.uOpacity.value=o(.03,.05)}if(C){let ve=W;W=(W+1)%4,C[ve].set(V,N,0,q?1:.6),L[ve]=r}}let P=new bt,U=new bt,O=new Me,X=new K(0,1,0),$=new K(0,0,1),j=new K,ne=new K,Q=new K;function oe(V,N,q=o(0,Math.PI*2)){let Y=c&&s.find(Le=>!Le.leap);if(!Y)return!1;let ie=o(.5,.66),ue=o(.4,.75),pe=.55*ie,Z=ue+pe,se=Math.sqrt(2*Z/ca),de=2*se,xe=ca*se,ve=o(1.7,2.6),Re=ve/de,ke=(xe-Math.sqrt(xe*xe-2*ca*pe))/ca,Ce=n()<.55?o(.6,1):o(0,.3);return Y.leap={t0:r,L:ie,dur:de,vy:xe,vh:Re,dir:new K(Math.cos(q),0,Math.sin(q)),x0:V,z0:N,depth:pe,tOut:ke,tIn:de-ke,roll:(n()<.5?-1:1)*(.15+.75*Ce),slap:Ce,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},Y.mesh.scale.setScalar(ie),Y.mesh.visible=!0,!0}let ee=[];function re(V){if(!c)return!1;let N=r,q=o(0,Math.PI*2),Y=null;for(let ie of V){let ue=ie===Y;Y=ie,ue||(q=o(0,Math.PI*2)),ee.push({at:N,x:ie.x+(ue?o(-1.6,1.6):0),z:ie.z+(ue?o(-1.6,1.6):0),a:q+o(-.5,.5)}),N+=ue?o(.25,1.1):o(.4,2.2)}return!0}function ce(V,N,q){return q.set(V.x0+V.dir.x*V.vh*N,bn-V.depth+V.vy*N-.5*ca*N*N,V.z0+V.dir.z*V.vh*N)}function ae(V,N){let q=V.leap,Y=r-q.t0,ie=V.u;if(Y>q.dur+.25){V.leap=null,V.mesh.visible=!1;return}ce(q,Y,V.mesh.position);let ue=Math.max(0,Y-.05);ne.set(q.dir.x*q.vh,q.vy-ca*ue,q.dir.z*q.vh),O.lookAt(ne,j,X),P.setFromRotationMatrix(O);let pe=Math.min(1,Math.max(0,(Y-q.tOut)/Math.max(q.tIn-q.tOut,.01)));P.multiply(U.setFromAxisAngle($,q.roll*(pe*pe*(3-2*pe)))),V.mesh.quaternion.copy(P);let Z=Y-q.tOut,se=Y<q.tOut?1:Math.exp(-Math.max(0,Z)/.12);q.phase+=N*(Y<q.tOut?8:5)*6.2832,ie.uPhase.value=q.phase,ie.uAmp.value=.1*se+.012,ie.uFlex.value=q.kick*.5*(.15*te(.55,.95,pe)-.1*Math.exp(-Math.max(0,Z)/.1)*(Y>q.tOut?1:0)),Z>0&&Z<.22&&n()<Math.min(1,N*50)&&(V.mesh.localToWorld(Q.set(0,0,-.42)),A(Q,ne.clone().multiplyScalar(.5).add(B.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),q.crossed===0&&Y>=q.tOut&&(q.crossed=1,ce(q,q.tOut,T),D(T.x,T.z,!1,ne)),q.crossed===1&&Y>=q.tIn&&(q.crossed=2,ce(q,q.tIn,T),D(T.x,T.z,!0,ne,q.slap))}function te(V,N,q){let Y=Math.min(1,Math.max(0,(q-V)/(N-V)));return Y*Y*(3-2*Y)}function F(V){r+=V;for(let N=ee.length-1;N>=0;N--)if(r>=ee[N].at){let q=ee.splice(N,1)[0];oe(q.x,q.z,q.a)}for(let N of s)N.leap&&ae(N,V);for(let N of h){let q=(r-N.t0)/N.life;N.mesh.visible=q>=0&&q<=1,N.mesh.visible&&(N.u.uAge.value=q)}for(let N of u){let q=(r-N.t0)/N.life;N.mesh.visible=q>=0&&q<=1,N.mesh.visible&&(N.u.uAge.value=q,N.mesh.scale.setScalar(2*N.r*(.45+.55*(1-Math.pow(1-Math.min(1,q*3),2)))))}for(let N of x){let q=(r-N.t0)/N.life;N.mesh.visible=q>=0&&q<=1,N.mesh.visible&&(N.u.uAge.value=q,N.mesh.position.copy(N.p).y+=.12*q*N.life,N.mesh.quaternion.copy(t.quaternion),N.mesh.scale.setScalar(N.size*(.7+.6*q)))}if(z.visible=r<k,p.uT.value=r,z.visible&&(p.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),C)for(let N=0;N<4;N++){let q=r-L[N];q>4.5?C[N].w=0:C[N].z=q}}return{fish:a,fishes:s.map(V=>V.mesh),setBody:m,setRipples:H,setDay(V){l.value=V},start:oe,school:re,update:F,splash:D,parts:{crowns:h,foams:u,mists:x,drops:z},get active(){return ee.length>0||s.some(V=>V.leap)},get ready(){return c}}}var{sin:la,cos:ja,PI:fa,min:hr,max:vr,hypot:T3,abs:gd}=Math,Sc=2*fa,A3=(e,t,n)=>e+(t-e)*n,R3=.4,L3=.02,C3=1.15,B3=new Me;var It=6,ua=7,vd=[.9,1.02,1.08,1.04,.92,.66],D3=.088,xd={full:[0,3,1,4,0,2,5,It,It,It,It,It,ua,ua],light:[0,3,1,4,2,It,It,It,ua,ua]},H3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],P3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],W3=(e,t)=>{let n=e.length-1,o=hr(n-1e-6,vr(0,t*n)),r=Math.floor(o),s=o-r,a=c=>e[vr(0,hr(n,c))];return[0,1].map(c=>{let m=a(r-1)[c],d=a(r)[c],h=a(r+1)[c],i=a(r+2)[c];return .5*(2*d+(h-m)*s+(2*m-5*d+4*h-i)*s*s+(3*d-m-3*h+i)*s*s*s)})};function N3(e,t,n){let o=W3(t?P3:H3,n),r=(c,m)=>vr(0,1-gd(n-c)/m),s=vr(0,hr(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=s*(t?.022*ja(n*Sc*11)+(e===2?0:.1*r(.5,.06)):.016*ja(n*Sc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function O3(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,c,m,d,h)=>(a.pos.push(...c),a.nor.push(...m),a.part.push(...d),a.ink.push(...h),a.pos.length/3-1);e.forEach((a,c)=>{let m=c*7%10/10,d=(i,u)=>i.forEach(([f,l,x,v,E],M)=>{let y=i[vr(0,M-1)],g=i[hr(i.length-1,M+1)],S=-(g[1]-y[1])/(gd(g[0]-y[0])+1e-6);for(let w=0;w<u;w++){let _=w/u*Sc,p=T3(1,S),z=o(t,[l*ja(_),v+x*la(_),f],[ja(_)/p,la(_)/p,S/p],[c,0,m,a],E);if(M){let b=z-u,k=z-w+(w+1)%u;t.index.push(b,k-u,z,k-u,k,z)}}}),h=(i,u,f)=>i.forEach((l,x)=>{let v=o(t,[l[0]-u,l[1],l[2]],[0,1,0],[c,0,m,a],f);o(t,[l[0]+u,l[1]+u,l[2]],[0,1,0],[c,0,m,a],f),x&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(a<6){let i=D3*vd[a],u=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],f=u.map(x=>x*.42),l=vd[a];d([[-.03,3e-4,3e-4,0,f],[-.0285,.0026,.0024,0,f],[-.024,.0033,.003,0,f],[-.0205,.0024,.0024,0,f],[-.016,.0044,.0044,4e-4,u],[-.008,.0054,.0052,6e-4,u],[-.001,.004,.004,0,u],[.004,.0032,.0031,0,f],[.014,.0036,.0034,-4e-4,f],[.026,.0026,.0025,-.0012,f],[.035,4e-4,4e-4,-.002,f]].map(([x,v,E,M,y])=>[x*l,v*l,E*l,M*l,y]),8);for(let x of[-1,1]){h([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(v=>v.map(E=>E*l)),42e-5*l,[.1,.075,.055]),h([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(v=>v.map(E=>E*l)),.0011*l,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])h([[x*.003,-.003,v],[x*.009,-.004,v-.003],[x*.012,-.013,v-.001]].map(E=>E.map(M=>M*l)),4e-4*l,[.08,.06,.045])}for(let x of[-1,1])for(let v of[1,0]){let M=[.34,.72,1],y=v?5e-4:-.0085,g=o(t,[x*.0028*l,.0016,y*l],[0,1,0],[c,x*(1+v),0,a],[0,0,0]),S=M.map(w=>Array.from({length:27},(_,p)=>{let[z,b]=N3(a,v,p/26).map(A=>A*w),k=.055*la(hr(1,z)*fa)+(v?0:.01);return o(t,[x*(.0028*l+z*i),.0016+k*i,y*l-b*i],[-x*.16*ja(hr(1,z)*fa),1,0],[c,x*(1+v),w,a],[z,b,p/26])}));for(let w=0;w<26;w++){t.index.push(g,S[0][w],S[0][w+1]);for(let _ of[0,1])t.index.push(S[_][w],S[_+1][w],S[_][w+1],S[_][w+1],S[_+1][w],S[_+1][w+1])}}}else if(a===It){let i=[.016,.014,.013],u=[.62,.37,.03],f=[.72,.68,.58];d([[-.018,3e-4,3e-4,-.001,i],[-.0172,.0034,.0032,-.001,i],[-.0135,.0043,.0042,-6e-4,i],[-.0112,.004,.004,0,u],[-.0085,.0068,.0066,8e-4,u],[-.0062,.0077,.0075,.001,i],[-.001,.0076,.0074,8e-4,i],[.0015,.0066,.0064,4e-4,u],[.004,.008,.0076,2e-4,u],[.0058,.0085,.0081,0,i],[.011,.0084,.0079,-8e-4,i],[.0128,.0078,.0074,-.0012,f],[.0168,.0052,.005,-.0024,f],[.019,4e-4,4e-4,-.0032,f]],10);for(let l of[-1,1]){h([[l*.0012,.0016,-.0168],[l*.0036,.0052,-.0205],[l*.0052,.0034,-.0238]],45e-5,i),[-.008,-.004,.001].forEach((x,v)=>h([[l*.0045,-.004,x],[l*.0085,-.0075,x+.001+.002*v],[l*.0075,-.0125,x+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:i));for(let x of[0,1])r(c,l,x,x?.0125:.0185,x?.0052:.0068,[l*.0052,.0062,x?-.001:-.004],a,.28)}}else{let i=[.1,.3,.06],u=[.02,.2,.52],f=[.012,.022,.03],l=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,l],[-.032,.0048,.0036,0,l],[-.0285,.0062,.0046,0,l],[-.025,.005,.004,0,l],[-.0238,.0022,.0022,0,f],[-.0215,.0046,.0048,2e-4,i],[-.014,.0062,.0068,8e-4,i],[-.007,.0052,.0056,4e-4,i],[-.003,.0034,.0034,0,f]];for(let v=0;v<=18;v++){let E=v/18;x.push([E*.078,A3(.0032,.0021,E**.6)*(1+.22*vr(0,E-.8)*5),.0024,-.0016*la(E*fa*.9)-.004*E*E,v%2?u:v%4?[.016,.11,.3]:f])}x.push([.08,3e-4,3e-4,-.004,f]),d(x,8);for(let v of[-1,1]){h([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,f);for(let E of[0,1])r(c,v,E,.064,E?.0185:.015,[v*.003,.0062,E?-.005:-.015],a,E?-.1:.1)}}});function r(a,c,m,d,h,i,u,f){let l=u===It?7:12,x=-1;for(let v=0;v<=l;v++){let E=v/l,M=h*(u===It?la(fa*(.08+.88*E))**.7:hr(1,.22+3.2*E)**.7*(1-vr(0,(E-.72)/.28)**2.2)**.5*(m?1-.25*E:.78+.22*E)),y=-f*d*E,g=[.38,-.62].map(S=>o(n,[i[0]+c*E*d,i[1]+.04*d*la(E*fa),i[2]+y-S*M],[0,1,0],[a,c*(1+m),E,u],[E*d,S*M,S>0?0:1]));x>=0&&n.index.push(x,x+1,g[0],x+1,g[1],g[0]),x=g[0]}}let s=a=>{let c=new Oe;for(let[m,d,h]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])c.setAttribute(m,new Ge(h,d));return c.setIndex(a.index),c.boundingSphere=new dn(new K,1e4),c};return{solid:s(t),clear:s(n)}}var F3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,yd=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,q3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
float wpHash(vec2 p) { return fract(sin(dot(p, vec2(27.1, 91.7))) * 43758.5); }
vec3 wingPaint(float kind, vec2 q, float r, float u, float hind, float under, float px) {
  float ang = atan(q.y + .10, q.x + .02), line = abs(fract(ang * 5.6 + .20 * q.x) - .5) * length(q + vec2(.02, .10)) / 5.6, vein = (1. - smoothstep(.0035, .0055 + px, line)) * smoothstep(.20, .42, length(q)) * (1. - smoothstep(.010, .035, px));
  float dust = 1. - smoothstep(.0, .30, length(q)), rim = smoothstep(.17, .24, u) * (1. - smoothstep(.76, .82, u)), edge = r * rim, scale = .93 + .14 * wpHash(floor(q * 95.)) * (1. - smoothstep(.004, .012, px)); vec3 c;
  if (kind < .5) { c = vec3(.80, .78, .69); if (hind < .5) { c = mix(c, vec3(.075, .070, .066), smoothstep(.34, .20, length(q - vec2(1.00, .66))) * .92); c = mix(c, vec3(.060, .056, .052), max(wpSpot(q, vec2(.60, .265), vec2(.062, .056), px), .85 * wpSpot(q, vec2(.60, .065), vec2(.054, .046), px))); } else c = mix(c, vec3(.075, .070, .066), .85 * wpSpot(q, vec2(.50, .015), vec2(.060, .040), px)); c = mix(c, vec3(.36, .35, .33), dust * .7); c = mix(c, vec3(.76, .72, .38), under * (.35 + .45 * hind)); c *= 1. - .16 * vein; }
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
}`,I3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${yd}
${q3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),G3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${yd}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function wd({scene:e,phone:t=!1}){let n=t?xd.light:xd.full,o=n.length,r=Array.from({length:o},()=>new ft),s=Array.from({length:o},()=>new ft),a={value:0},c={value:1},{solid:m,clear:d}=O3(n),h={flyAt:{value:r},flyHow:{value:s},flyClock:a,flyAll:c},i=(S,w,_)=>{let p=new _e(S,new at({uniforms:h,vertexShader:F3(o),fragmentShader:w,side:$e,fog:!1,..._}));return p.frustumCulled=!1,p.visible=!1,p.matrixAutoUpdate=!1,e.add(p),p},u=i(m,I3,{}),f=i(d,G3,{transparent:!0,depthWrite:!1});u.name="insects",f.name="insect_wings",f.renderOrder=3;let l=S=>n.flatMap((w,_)=>(S==="butterfly"?w<6:w===S)?[_]:[]);function x(S,w,_,p,z,b,k,A,C=1){r[S].set(w,_,p,z),s[S].set(b,k,A,C)}let v=new Me,E=new Pt,M=new dn,y=S=>(M.radius=R3,M.center.set(S.x,S.y,S.z),E.intersectsSphere(M)?!0:(M.center.y=2*L3-S.y,E.intersectsSphere(M)));function g(S){let w=!1,_=!1;if(c.value>0){S.updateWorldMatrix(!0,!1);let p=v.copy(S.projectionMatrix).elements;for(let z of[0,5,8,9])p[z]/=C3;E.setFromProjectionMatrix(v.multiply(B3.copy(S.matrixWorld).invert()));for(let z=0;z<o&&!(w&&_);z++)s[z].w>0&&!(w&&n[z]<It)&&y(r[z])&&(w=!0,_||=n[z]>=It)}u.visible=w,f.visible=_}return{mesh:u,wings:f,roll:n,of:l,pose:x,at:r,how:s,clock:a,all:c,held:!1,away:S=>{s[S].w=0},look:g,show(){let S=c.value>0;u.visible=S&&s.some(w=>w.w>0),f.visible=S&&n.some((w,_)=>w>=It&&s[_].w>0)}}}var{sin:fo,cos:Zn,PI:Ec,min:U3,max:V3,abs:_c,hypot:bd,sqrt:Md}=Math,da=2*Ec,$3=(e,t,n)=>e+(t-e)*n,_i=[36,52],Ko=.02,zc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],j3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],K3=(e,t)=>{let n=e-Ye.centre[0],o=t-Ye.centre[1];return _c(n*Ye.axis[0]+o*Ye.axis[1])<5.5&&_c(o*Ye.axis[0]-n*Ye.axis[1])<2.4},Sd=[-.72,-.17];function Ed(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of zc){let s=[];for(let a=0;a<9e3&&s.length<r.pads;a++){let c=n()*da,m=r.r*Md(n()),d=r.at[0]+Zn(c)*m*1.25,h=r.at[1]+fo(c)*m,i=n()*da,u=n(),f=e(d,h);if(f==null||f<Sd[0]||f>Sd[1]||j3.some(([x,v,E])=>bd(d-x,h-v)<E)||K3(d,h))continue;let l=.085+.085*u**1.3;s.some(x=>bd(x[0]-d,x[2]-h)<.98*(x[3]+l))||s.push([d,f,h,l,i,u])}o.push(...s)}return{pads:o}}function _d(e,{level:t,time:n},o=!1){let r=Ed(e).pads,s=[],a=[],c=[],m=[],d=o?16:22,h=(x,v,E)=>(s.push(...x),a.push(v[0],v[1]),c.push(...E),s.length/3-1);for(let[x,,v,E,M,y]of r){let g=y>.82?.02:.004,S=[0,.5,.86,1],w=s.length/3;S.forEach((_,p)=>{for(let z=0;z<=d;z++){let b=M+.2+(da-.4)*z/d,k=1+.03*fo(b*5+y*30)+.02*fo(b*9),A=E*_*(p?k:0),C=p?1:0;h([x+Zn(b)*A*C,Ko+.007+g*_**4*(1+.5*fo(b*3+y*9))+.0025*_*_*fo(b*4+y*20),v+fo(b)*A*C],[x,v],[y*.9,(b-M)/da,_])}});for(let _=0;_<S.length-1;_++)for(let p=0;p<d;p++){let z=w+_*(d+1)+p;_&&m.push(z,z+1,z+d+1),m.push(z+1,z+d+2,z+d+1)}}let i=r.filter((x,v)=>v%4===1&&x[5]<.8);i.forEach(([x,,v,E,M,y],g)=>{let S=M+3,w=x+Zn(S)*E*1.05,_=v+fo(S)*E*1.05,p=.07+.02*(y*7.3%1),z=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([k,A,C,W,L],H)=>{for(let R=0;R<k;R++){let T=M+(R+H*.37)/k*da,B=p*A,D=$3(1.35,C,z),P=Zn(T),U=fo(T),O=s.length/3;for(let X=0;X<=3;X++)for(let $=-1;$<=1;$++){let j=X/3,ne=W/.024*.3*p*fo(Ec*U3(1,.12+j*.8))**.8*(X===3?.1:1)*$,Q=B*fo(D)*j+B*.22*j*j-B*.16*(1-_c($))*fo(Ec*j);h([w+P*(B*Zn(D)*j+.006)-U*ne,Ko+.012+.004*H+Q,_+U*(B*Zn(D)*j+.006)+P*ne],[x,v],[L+y*.9,$,j])}for(let X=0;X<3;X++)for(let $=0;$<2;$++){let j=O+X*3+$;m.push(j,j+1,j+3,j+1,j+4,j+3)}}}),z===1)for(let k=0;k<14;k++){let A=k*2.4,C=.004+.016*Md(k/14),W=Zn(A),L=fo(A),H=Ko+.03+.014*(1-k/20),R=s.length/3;h([w+W*C*.5-L*.002,Ko+.018,_+L*C*.5+W*.002],[x,v],[3,0,0]),h([w+W*C*.5+L*.002,Ko+.018,_+L*C*.5-W*.002],[x,v],[3,0,0]),h([w+W*C*1.3,H,_+L*C*1.3],[x,v],[3,0,1]),m.push(R,R+1,R+2)}});let u=new Oe;u.setAttribute("position",new Ge(s,3)),u.setAttribute("floats",new Ge(a,2)),u.setAttribute("made",new Ge(c,3)),u.setIndex(m),u.computeVertexNormals();{let x=u.attributes.normal;for(let v=0;v<x.count;v++)x.getY(v)<0&&x.setXYZ(v,-x.getX(v),-x.getY(v),-x.getZ(v))}let f=new ut({side:$e});f.name="water_lilies",f.customProgramCacheKey=()=>"water-lilies",f.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Ko.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Ko-.05).toFixed(3)}, floats.y), smoothstep(${_i[0].toFixed(1)}, ${_i[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",X3)};let l=new _e(u,f);return l.name="water_lilies",l.userData.pads=r.length,l.userData.flowers=i.length,u.computeBoundingSphere(),l}var Mc={toward:[-.866,-.5],run:1.02};function zd(e,{level:t},n=!1){let o=n?9:14,r=[],s=[],a=[];for(let[h,,i,u,f]of Ed(e).pads){let l=V3(.03,Ko-e(h,i)),x=l*Mc.run;for(let[v,E,M,y,g,S]of[[-.012,-.008,1.02,1.2,0,.34],[Mc.toward[0]*x,Mc.toward[1]*x,.84,1.1+.35*l,l/1.33,.52*Math.exp(-l*.9)]]){let w=r.length/3,_=h+v,p=i+E,z=(b,k,A)=>{r.push(_+Zn(k)*u*b,Ko+.0035,p+fo(k)*u*b),s.push(g,A)};z(0,0,S);for(let[b,k]of[[M*.82,S],[M*y,0]])for(let A=0;A<o;A++)z(b,f+A/o*da,k);for(let b=0;b<o;b++){let k=w+1+b,A=w+1+(b+1)%o;a.push(w,A,k,k,A,k+o,A,A+o,k+o)}}}let c=new Oe;c.setAttribute("position",new Ge(r,3)),c.setAttribute("shade",new Ge(s,2)),c.setIndex(a),c.computeBoundingSphere();let m=new at({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:$e,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Ko.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(_i[0]*.7).toFixed(1)}, ${_i[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),d=new _e(c,m);return d.name="lily_shade",d.renderOrder=2,d}var X3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;function kc(e,t,n,o,r){let s=t*n-e*o,a=e*n+t*o-r,c=.5+.5*Math.sin(.4*a+1.35*Math.sin(.19*s+.6*Math.sin(.05*a))+.8*Math.sin(.083*s-.021*r+1.7));return c*c*(1.5-.5*c)}function Tc(e,t,n,o,r,s){let a=kc(t,n,o,r,s*1.7),c=.5+1.15*a,m=.95*a-.12,d=c*Math.sin(m),h=c*Math.cos(m),i=e[0],u=e[1];return e[0]=i*h-u*d,e[1]=i*d+u*h,e}var Ka=.02,ma={c:new K(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function kd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var At=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function Y3(e,t={},{side:n=$e,blending:o=P1}={}){return new at({uniforms:{uColor:{value:new Ne},uColor2:{value:new Ne},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Td({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:s=null,seed:a=Math.random()*1e9|0}){let c=kd(a),m=(G,I)=>G+(I-G)*c(),d=0,h=new K,i=new K;function u(G,I,J=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let fe=Math.atan2(h.x,h.z)+(c()-.5)*J,me=m(G,I);return new K(t.position.x+Math.sin(fe)*me,0,t.position.z+Math.cos(fe)*me)}let f=wd({scene:e,phone:r}),l=f.of("butterfly").map(G=>({id:G,ph:c()*10,pos:new K,vel:new K,goal:null,rest:0,h:.85,yaw:c()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1,beat:c()*6.28,pace:[26,21,23,21,25,31][f.roll[G]],lift:0,nod:0,bank:0,up:0,glide:0,calm:m(1,4),kick:0,next:0,sink:0})),x={x:0,z:0,c:0};function v(G,I){let J=s?.();return x.c=J?kc(G,I,J.x,J.y,J.z):0,x.x=J?J.x*(.08+.42*x.c):0,x.z=J?J.y*(.08+.42*x.c):0,x}function E(G,I,J){let fe=f.roll[G.id],me=fe===1||fe>1&&fe<5;G.calm-=I,me&&G.calm<0&&J<.6&&(G.glide=m(.3,.8),G.calm=m(1.6,5)+G.glide),G.glide=Math.max(0,G.glide-I),G.glide||(G.beat+=I*G.pace*(.82+.45*J+.1*Math.sin(d*1.3+G.ph)));let Se=Math.sin(G.beat+.55*Math.sin(G.beat)),Be=G.glide>0,De=Be?.34+.05*Math.sin(d*9+G.ph)+.1*x.c:.6+.7*Se;return G.open+=(De-G.open)*(Be?Math.min(1,I*14):Math.min(1,I*60)),G.sink+=((Be?1:0)-G.sink)*Math.min(1,I*5),G.lift=Be?0:-.013*Math.sin(G.beat+.55*Math.sin(G.beat)-.5),G.nod=Be?-.05:.09*Math.cos(G.beat),Se}let M=[],y={x0:-14,x1:38,z0:-20,z1:18},g=()=>!1;function S(G,I,J){for(let fe=0;fe<30;fe++){let me=G?new K(G.x+m(-J,J),0,G.z+m(-J,J)):new K(m(y.x0,y.x1),0,m(y.z0,y.z1));if(!(G&&Math.hypot(me.x-G.x,me.z-G.z)<I)&&n(me.x,me.z)>.25&&!g(me.x,me.z))return me}return null}let w=!1,_=!1,p=m(15,35);function z(G){let I=l[0],J=G?new K(G.x,0,G.z):S(u(5,8,.3),0,1.5);return J?(I.pos.set(J.x,n(J.x,J.z)+I.h,J.z),I.goal=S(J,1,3),_=!0,!0):!1}let b=(G,I)=>(G[0]-I[0])**2+(G[1]-I[1])**2+(G[2]-I[2])**2;function k(G,I){let J=M.filter(fe=>fe[3]>1&&!l.some(me=>me!==G&&me.perch&&b(me.perch,fe)<.06));return J.length?(G.perch=I||J[Math.floor(c()*J.length)],G.sat=0,G.stay=m(9,26),!0):!1}let A=[0,1,0],C={lean:0,pitch:0};function W([G,I,J],fe){let me=Math.cos(fe),Se=Math.sin(fe);return C.lean=-Math.asin(Math.max(-1,Math.min(1,me*G-Se*J))),C.pitch=Math.atan2(Se*G+me*J,I),C}function L(G,I,J,fe){let me=G.perch,Se=me[4]?.n||A,Be=me[0]+.013*Se[0],De=me[1]+.013*Se[1],lt=me[2]+.013*Se[2],zt=i.set(Be-G.pos.x,0,lt-G.pos.z),dt=zt.length(),vt=0,so=0,Ro=0;if(v(G.pos.x,G.pos.z),G.sat){G.sat+=I,G.pos.lerp(i.set(Be,De,lt),Math.min(1,I*5)),Ro=1,G.sat>G.shift&&(G.turn=G.yaw+m(-1.1,1.1),G.shift=G.sat+m(2.5,7)),H(G,G.turn??G.yaw,I*1.6);let $t=.16+1.3*At(-.1,.75,Math.sin(J*.55)+.35*Math.sin(J*1.9))*(1-.75*At(.55,.95,x.c));G.open+=($t-G.open)*Math.min(1,I*3.2),(G.sat>G.stay||t.position.distanceToSquared(G.pos)<.12)&&(G.perch=null,G.rest=0,G.goal=S(G.pos,2,6)||S()||G.goal,G.vel.set(0,0,.6),G.lift=G.nod=0,G.beat=1.2,G.up=.9)}else{let $t=Math.min(1.1,.22+dt*.9),Na=Math.atan2(zt.z,zt.x)+Math.min(1,dt)*(.8*Math.sin(J*.9)+.5*Math.sin(J*2.3));G.vel.lerp(i.set(Math.cos(Na)*$t,0,Math.sin(Na)*$t),Math.min(1,I*4)),dt<.25?(G.pos.x+=(Be-G.pos.x)*Math.min(1,I*3.5),G.pos.z+=(lt-G.pos.z)*Math.min(1,I*3.5)):(G.pos.addScaledVector(G.vel,I),G.pos.x+=.5*x.x*I,G.pos.z+=.5*x.z*I);let Xs=De+Math.min(.7,dt*.6)+.06*Math.sin(J*3.1)*Math.min(1,dt);G.pos.y+=(Xs-G.pos.y)*Math.min(1,I*3),G.vel.lengthSq()>1e-4&&dt>.12&&H(G,Math.atan2(-G.vel.x,-G.vel.z),I*7),G.glide=0,G.calm=Math.max(G.calm,.5),E(G,I,.5);let fr=Math.min(1,dt*6);vt=G.lift*fr,so=G.nod*fr+.22*(1-fr),Ro=1-At(.02,.25,dt+Math.abs(De-G.pos.y)),dt<.02&&Math.abs(De-G.pos.y)<.02&&(G.sat=.001,G.turn=G.yaw,G.shift=m(2,5))}let un=At(.12,0,Math.hypot(Be-G.pos.x,lt-G.pos.z)+Math.abs(De-G.pos.y)),lr=W(Se,G.yaw);f.sit?.(G.id,G.perch&&me[4]?.root?me[4]:null,Ro),f.pose(G.id,G.pos.x,G.pos.y+vt,G.pos.z,G.yaw,un*lr.lean+.03*Math.sin(J*1.3),un*lr.pitch+(1-un)*(.1+so),G.open,fe)}let H=(G,I,J)=>{G.yaw+=Math.atan2(Math.sin(I-G.yaw),Math.cos(I-G.yaw))*Math.min(1,J)},R=f.of(It).map(G=>({id:G,from:null,to:null,t0:0,fly:1,hold:1,ph:c()*9,yaw:0}));function T(G){let I=G.to||M[Math.floor(c()*M.length)],J=null;for(let fe=0;fe<14;fe++){let me=M[Math.floor(c()*M.length)],Se=b(me,I);Se>.004&&!R.some(Be=>Be.to===me)&&(!J||Se<b(J,I)&&c()<.85)&&(J=me)}G.from=I,G.to=J||I,G.t0=d,G.fly=.7+Math.sqrt(b(G.from,G.to))/.85,G.hold=m(1.2,5)}function B(G){if(!M.length||o&&!D){for(let I of R)f.away(I.id);return}for(let I of R){let J=I.to&&d-I.t0>I.fly&&(t.position.x-I.to[0])**2+(t.position.y-I.to[1])**2+(t.position.z-I.to[2])**2<.16;(!I.to||J||d-I.t0>I.fly+I.hold)&&T(I);let fe=I.from,me=I.to,Se=Math.min(1,(d-I.t0)/I.fly),Be=At(0,.86,Se),De=At(0,.22,Se)*(1-At(.8,1,Se)),lt=d*1.7+I.ph,zt=me[0]-fe[0],dt=me[2]-fe[2],vt=Se>=1,so=Math.max(0,d-I.t0-I.fly),Ro=fe[4]?.n||A,un=me[4]?.n||A;!vt&&Se>.04&&Se<.8&&zt*zt+dt*dt>1e-4&&H(I,Math.atan2(-zt,-dt)+.35*Math.sin(lt*2.1),G*7);let lr=vt?1.1*Math.sin(so*.9+I.ph)*At(0,1.2,so):0,$t=vt?1:At(.86,1,Se),Na=W(vt||$t?un:Ro,I.yaw+lr),Xs=vt?1:Math.max($t,1-At(0,.1,Se)),fr=[0,1,2].map(ac=>Ro[ac]+(un[ac]-Ro[ac])*Be),rc=.0115+.1*De;v(I.to[0],I.to[2]);let C1=De*.05,Jv=fe[0]+zt*Be+fr[0]*rc+C1*Math.sin(lt*3.1)+De*.1*x.x*x.c,e3=fe[1]+(me[1]-fe[1])*Be+fr[1]*rc+De*(.03+.035*Math.sin(lt*2.3)),t3=fe[2]+dt*Be+fr[2]*rc+C1*Math.cos(lt*2.7)+De*.1*x.z*x.c,B1=Se<.5?fe:me;f.sit?.(I.id,B1[4]?.root?B1[4]:null,Se<.5?1-At(0,.22,Se):At(.75,1,Se)),f.pose(I.id,Jv,e3,t3,I.yaw+lr,Xs*Na.lean+De*.16*Math.sin(lt*3.1+.8),Xs*Na.pitch+(vt?.2+.1*Math.sin(so*5.2)*At(-.2,.5,Math.sin(so*1.3)):-.12*De),vt?At(.22,0,so):1)}}let D=!1,P=new K;function U(G){if(w||(w=!0,l.forEach(I=>{let J=S();J&&(I.pos.set(J.x,n(J.x,J.z)+.85,J.z),I.goal=S(J,2,8))})),o&&!_){l.forEach(I=>f.away(I.id));return}if(!o&&d>=p){let I=l[Math.floor(c()*l.length)],J=S(u(4,9,.5),0,1.5);J&&(I.goal=J),p=d+m(30,70)}l.forEach((I,J)=>{if(!I.goal)return;let fe=d+I.ph,me=I.perch,Se=!o||I===l[0]||I.stay>1e5?1:0;if(me){L(I,G,fe,Se);return}v(I.pos.x,I.pos.z),f.sit?.(I.id,null);let Be=i.set(I.goal.x-I.pos.x,0,I.goal.z-I.pos.z),De=Be.length();if(De<.6&&(I.rest+=G,I.rest>m(.5,3))){if(M.length&&c()<.3&&k(I))return;I.goal=c()<.75?S(I.pos,2,7)||I.goal:S()||I.goal,I.rest=0}(I.next-=G)<0&&(I.next=m(.25,1.3),I.kick=m(-1,1),I.up=m(-.1,.28));let lt=Math.atan2(Be.z,Be.x)+.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+J)+I.kick,zt=(De<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));if(I.vel.lerp(P.set(Math.cos(lt)*zt+x.x,0,Math.sin(lt)*zt+x.z),Math.min(1,G*3.6)),g(I.pos.x,I.pos.z)){let $t=S();$t&&(I.pos.set($t.x,n($t.x,$t.z)+I.h,$t.z),I.goal=S($t,2,8)||$t)}else g(I.pos.x+I.vel.x*G,I.pos.z+I.vel.z*G)?(I.vel.multiplyScalar(-.6),I.goal=S(I.pos,2,7)||S()||I.goal):I.pos.addScaledVector(I.vel,G);g(I.goal.x,I.goal.z)&&(I.goal=S(I.pos,2,7)||S()||I.goal);let dt=n(I.pos.x,I.pos.z);!(dt>.1)&&I.goal&&(I.goal=S(I.pos,0,4)||S());let so=Math.max(dt,.02)+I.h+.26*Math.sin(fe*.8+J)+(I.up||0)-.22*I.sink,Ro=so-I.pos.y;E(I,G,At(-.15,.45,Ro)),I.pos.y+=Ro*Math.min(1,G*(I.glide?1.6:3.4));let un=I.yaw;I.vel.lengthSq()>.001&&H(I,Math.atan2(-(I.vel.x-x.x),-(I.vel.z-x.z)),G*9);let lr=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(I.yaw-un),Math.cos(I.yaw-un))/Math.max(G,.004)*.16));I.bank=(I.bank||0)+(lr-(I.bank||0))*Math.min(1,G*7),f.pose(I.id,I.pos.x,I.pos.y+I.lift,I.pos.z,I.yaw,I.bank+.06*Math.sin(fe*1.7),.12+I.nod+.25*Math.max(-.4,Math.min(.6,Ro)),I.open,Se)})}let O=f.of(ua).map(G=>({id:G,pos:new K,yaw:0,from:new K,to:new K,t0:0,hold:0})),X=null,$=m(8,18);function j(){t.getWorldDirection(h);let G=zc.filter(({at:[I,J]})=>{let fe=I-t.position.x,me=J-t.position.z,Se=Math.hypot(fe,me);return Se>2&&Se<24&&(fe*h.x+me*h.z)/Se>.3});if(G.length){let{at:[I,J]}=G[Math.floor(c()*G.length)];return new K(I,Ka,J)}for(let I=0;I<24;I++){let J=u(3,16,1.1),fe=n(J.x,J.z);if(fe>-.25&&fe<.18)return J.y=Math.max(fe,Ka),J}return null}function ne(G){let I=G||j();if(!I)return!1;let J=c()<.6?1:2;return X={t0:d,dur:m(26,48),c:I,n:J},O.forEach((fe,me)=>{let Se=m(0,6.283);fe.to.set(I.x+m(-1,1),I.y+m(.9,1.4),I.z+m(-1,1)),fe.from.set(fe.to.x+7*Math.cos(Se),fe.to.y+1.2,fe.to.z+7*Math.sin(Se)),fe.t0=d,fe.dur=1.3,fe.hold=m(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,me>=J&&f.away(fe.id)}),!0}let Q=0;function oe(){let G=Math.min(.1,Math.max(0,d-Q));if(Q=d,!X){!o&&d>=$&&!ne()&&($=d+10);return}let I=d-X.t0;if(I>X.dur){X=null,O.forEach(J=>f.away(J.id)),$=d+m(14,40);return}O.forEach((J,fe)=>{if(fe>=X.n)return;let me=(d-J.t0)/J.dur;if(me>=1&&d-J.t0>J.dur+J.hold){J.from.copy(J.pos);let vt=X.c;J.to.set(vt.x+m(-2.2,2.2),0,vt.z+m(-2.2,2.2)),J.to.y=Math.max(n(J.to.x,J.to.z),Ka)+m(.85,1.5),I>X.dur-2&&(J.to.y+=6),J.t0=d,J.dur=.24+.1*J.to.distanceTo(J.from),J.hold=c()<.3?m(.12,.4):m(.7,2.6),J.look=m(-1.1,1.1)}let Se=1-Math.pow(1-Math.min(1,me),2.4),Be=At(1,1.6,me);J.pos.lerpVectors(J.from,J.to,Se),v(J.pos.x,J.pos.z);let De=d*(1.3+.23*fe)+fe*2.1;J.pos.x+=Be*(.1*x.x+.05*Math.sin(De)),J.pos.z+=Be*(.1*x.z+.05*Math.sin(De*.81+1)),J.pos.y+=Be*(.035*Math.sin(De*1.37)+.008*Math.sin(d*11+fe));let lt=J.to.x-J.from.x,zt=J.to.z-J.from.z;if(lt*lt+zt*zt>1e-6){let vt=Math.atan2(-lt,-zt)+(me>1.35?J.look:0);J.yaw+=Math.atan2(Math.sin(vt-J.yaw),Math.cos(vt-J.yaw))*(1-Math.exp(-G*(me>1?5:14)))}let dt=me>0&&me<1.2?Math.sin(me/1.2*6.283):0;f.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.12*Math.sin(d*2.1+fe)*Be,-.3*dt,1,Math.max(0,Math.min(1,I/.25,(X.dur-I)/.8)))})}let ee=hd({scene:e,camera:t,rand:c}),re=m(4,7),ce=new Pt,ae=new Me,te=new K(10,Ka+.4,0),F=(G,I)=>{let J=n(G,I);return J===0||J<-.2},V=[0,1,2,3,4,5,6,7].map(G=>[7*Math.cos(G*Math.PI/4),7*Math.sin(G*Math.PI/4)]),N=[10.75,15.08],q=G=>F(G.x,G.z)&&Math.hypot(G.x-N[0],G.z-N[1])>20&&V.every(([I,J])=>n(G.x+I,G.z+J)<.05),Y=G=>[0,1,2,3,4,5,6,7].some(I=>{let J=I*Math.PI/4;return[11,16,21].some(fe=>n(G.x+Math.cos(J)*fe,G.z+Math.sin(J)*fe)>.05)});function ie(){for(let G=0;G<80;G++){let I=new K(m(-40,62),Ka+.4,m(-38,48)),J=I.distanceTo(t.position);if(ce.containsPoint(I)&&J>8&&J<te.distanceTo(t.position)+4&&q(I)&&Y(I))return I}for(let G=0;G<24;G++){let I=u(12,40,.8);if(q(I))return I}return null}function ue(G){t.updateMatrixWorld(),ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ce.setFromProjectionMatrix(ae);let I=G||ie();if(!I)return!1;let J=c()<.35?1:c()<.55?2:3,fe=[I];for(let me=1;me<J;me++)fe.push(c()<.45?fe[me-1]:ie()||fe[me-1]);return ee.school(fe)}let pe=!1;function Z(G){if(pe=G,G)for(let I of[...ee.fishes,...Object.values(ee.parts).flat().map(J=>J.mesh)])I&&(I.visible=!1)}function se(G){pe||(ee.update(G),!ee.active&&!o&&d>=re&&(re=d+(ue()?m(12,22):2)))}let de=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,xe=Array.from({length:5},()=>{let G=Y3(de),I=new _e(new Lo(.13,.21),G);return I.visible=!1,e.add(I),{l:I,m:G,st:null}}),ve=m(60,180);function Re(G){let I=xe.find(Se=>!Se.st);if(!I)return;let J=m(0,Math.PI*2),fe=ma.r*Math.sqrt(c()),me=G||new K(ma.c.x+Math.cos(J)*fe,m(ma.y0,ma.y1),ma.c.z+Math.sin(J)*fe);I.st={t0:d,p0:me.clone(),fall:m(.55,.85),sway:m(.25,.5),per:m(1.3,2.2),ph:m(0,6),a:m(0,6.283),turn:m(-1.1,1.1),tilt:m(.7,1.15),drift:new Ee(m(-.1,.12),m(-.12,.12)),gone:new Ee,landed:-1,lie:new bt},I.m.uniforms.uColor.value.set(c()<.6?"#7d9a3c":c()<.5?"#b7a640":"#a7863a"),I.l.visible=!0,I.l.position.copy(me)}let ke=0,Ce=new K,Le=new K(0,1,0),Pe=new bt,mt=new bt().setFromAxisAngle(new K(1,0,0),-Math.PI/2);function rt(){let G=Math.min(.1,Math.max(0,d-ke));ke=d,!o&&d>=ve&&(t.position.distanceTo(ma.c)<70&&Re(),ve=d+m(120,300)),xe.forEach(I=>{let J=I.st;if(!J)return;let fe=d-J.t0;if(J.landed<0){let me=J.p0.y-J.fall*fe;v(I.l.position.x,I.l.position.z),J.gone.x+=(J.drift.x+1.5*x.x)*G,J.gone.y+=(J.drift.y+1.5*x.z)*G;let Se=fe*6.283/J.per+J.ph,Be=Math.sin(Se),De=At(0,.8,fe),lt=Math.cos(J.a+.25*fe*J.turn),zt=Math.sin(J.a+.25*fe*J.turn),dt=J.p0.x+J.gone.x+J.sway*De*Be*lt,vt=J.p0.z+J.gone.y+J.sway*De*Be*zt,so=n(dt,vt)+.03;me+=.45*J.sway*De*Be*Be,I.l.position.set(dt,Math.max(me,so),vt),I.l.quaternion.setFromAxisAngle(Ce.set(-zt,0,lt),J.tilt*De*(Be+.18*Math.sin(Se*2.7))).multiply(Pe.setFromAxisAngle(Le,J.ph+J.turn*fe+.5*Be)).multiply(mt),me<=so&&(J.landed=d,J.lie.setFromAxisAngle(Ce,m(-.25,.25)).multiply(Pe).multiply(mt))}else{let me=(d-J.landed)/6;I.l.quaternion.slerp(J.lie,1-Math.exp(-G*9)),I.m.uniforms.uAlpha.value=1-At(.5,1,me),me>1&&(I.st=null,I.l.visible=!1,I.m.uniforms.uAlpha.value=1)}})}let et=null,ao=null,Ot=null,Ft=!1,yo=!1,ln=m(6,12),fn={get flying(){return Ft},get gulls(){return et},day(G){et?.day(G)},lit(G){fn.by=G,et?.lit(G)},by:null},Fr=()=>{ao||=Do(()=>import("./island-gulls-N5QTBA5P.js"),"the gulls").then(({createIslandGulls:G})=>{et=G({scene:e,camera:t,phone:r,rand:c,...Ot}),et.lit(fn.by)}).catch(G=>console.warn("the gulls did not load; none fly",G))};function In(){if(!(!Ot||o&&!yo)){if(!et){(yo||d>ln-4)&&Fr();return}!Ft&&et.ready&&(yo||d>=ln)&&(yo=!1,Ft=!0,et.start(d)),Ft&&(et.update(d)||(Ft=!1,ln=d+m(25,50)))}}for(let G of[f.mesh,f.wings])G.userData.soon=!0;function qr(G){ee.setRipples(G)}let Qt=null,Ha=!1;function Pa(){let G=t.position,I=(!o||Ha)&&!pe&&G.x>6&&G.x<39&&G.y<9&&Math.abs(G.z)<18;if(!Qt&&I){let J=kd(361),fe=[];for(let Se=0;Se<(r?44:92);Se++){let Be=12+17*J(),De=15*J()-8,lt=n(Be,De);lt>.2&&fe.push(Be,lt+.33,De)}if(!fe.length)return;let me=new Oe;me.setAttribute("position",new Ge(fe,3)),me.computeBoundingSphere(),me.boundingSphere.radius+=2.5,Qt=new af(me,new at({uniforms:{seconds:{value:d},gust:{value:new K(.92,.39,0)}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; uniform vec3 gust; varying float light;
          void main(){
            float k=position.x*23.+position.z*12.;
            float age=fract(k+seconds*(.065+.014*sin(k)));
            vec3 pos=position+vec3(gust.x*age*1.76+.19*sin(seconds+k), age*1.12+.11*sin(seconds*1.6+k),gust.y*age*1.76);
            vec4 eye=modelViewMatrix*vec4(pos,1.);
            float d=length(eye.xyz);
            light=smoothstep(0.,.22,age)*(1.-smoothstep(.62,1.,age))*(1.-smoothstep(4.,9.,d))
                  *(.34+.53*pow(max(0.,cos(k+seconds*1.8)),4.));
            gl_PointSize=clamp(8./max(d,1.),1.5,3.8);
            gl_Position=projectionMatrix*eye;
          }`,fragmentShader:`varying float light;
          void main(){
            float r=distance(gl_PointCoord,vec2(.5));
            gl_FragColor=vec4(1.,.83,.53,light*(1.-smoothstep(.08,.49,r)));
            #include <colorspace_fragment>
          }`})),Qt.name="meadow_seeds",e.add(Qt)}if(Qt){Qt.visible=I;let J=Qt.material.uniforms,fe=s?.();J.seconds.value=d,fe&&J.gust.value.copy(fe)}}function Wa(G){f.held||(f.clock.value=d%512,U(G),B(G),oe(),f.show())}function $s(G){o||(d+=G),Pa(),Wa(G),se(o?0:G),rt(),In()}function js(G,I){G==="seeds"?(Ha=!0,Pa()):G==="butterflies"?z(I&&new K(...I)):G==="bees"?D=!0:G==="settle"?l.forEach((J,fe)=>{let me=M.filter(Se=>Se[3]>1).at((fe*5+3)%11);me&&(_=!0,J.goal=new K(me[0],me[1],me[2]),J.pos.set(me[0],me[1]+.012,me[2]),J.yaw=fe*2.1,k(J,me),J.sat=.001,J.stay=1e6,J.pos.y=me[1])}):G==="dragonflies"?ne(I&&new K(...I)):G==="fish"?ue(I&&new K(...I)):G==="leaf"?Re(I&&new K(...I)):G==="flock"&&(yo=!0,In())}function Ks(G){d+=G,Pa(),Wa(G),se(G),rt(),In()}return{update:$s,show:js,step:Ks,setRipples:qr,setQuiet:Z,overPost(G){Ot=G},setKeepOut(G){g=G},setPerches(G){M=G},insects:f,get t(){return d},leap:ee,parts:{flies:l,darters:O,bees:R,fish:ee.fish,leaves:xe,flock:fn}}}var Ad=`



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
`;function zi(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function Z3(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),c=Math.min(o.N-2,Math.floor(s)),m=r-a,d=s-c,h=o.h[c*o.N+a],i=o.h[c*o.N+a+1],u=o.h[(c+1)*o.N+a],f=o.h[(c+1)*o.N+a+1];return(h+(i-h)*m)*(1-d)+(u+(f-u)*m)*d}function Rd(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,a]of Object.entries(n.offsets)){let c=e.getObjectByName(s);if(!c)throw Error("Missing grounded landmark: "+s);let m=new t.Vector3(0,a,0);if(c.parent){let d=c.parent.matrixWorld.clone().invert();m.applyMatrix3(new t.Matrix3().setFromMatrix4(d))}c.position.add(m)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let a=s.material.name==="WEB_island_mat",c=s.matrixWorld.clone().invert(),m=s.geometry.attributes.position;for(let d=0;d<m.count;d++){if(r.fromBufferAttribute(m,d).applyMatrix4(s.matrixWorld),a)r.y=zi(r.y,n);else{let h=Z3(r.x,r.z,n);r.y+=zi(h,n)-h}r.applyMatrix4(c),m.setXYZ(d,r.x,r.y,r.z)}m.needsUpdate=!0,a&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Ld(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(c,m,d,h,i,u){t.beginPath(),t.moveTo(c,m),t.lineTo(d,h),t.lineWidth=i,t.strokeStyle=u,t.stroke()}function s(c,m,d,h,i){let u=Math.hypot(d-c,h-m),f=(o()-.5)*i*.79;t.save(),t.translate(c,m),t.rotate(Math.atan2(h-m,d-c));let l=v=>f*4*v*(1-v),x=47+o()*24;for(let v of[-1,1]){let E=v<0?1.21:.85,M=i*(.84+.26*o()),y=w=>M*Math.pow(Math.sin(Math.PI*Math.pow(w,.86)),.74)*(1.14-.28*w);t.beginPath(),t.moveTo(0,0);for(let w=1;w<=20;w++){let _=w/20;t.lineTo(_*u,l(_)+v*y(_)*(w%2?.95+o()*.05:1))}t.quadraticCurveTo(u*.5,f*2,-1,0);let g=t.createLinearGradient(0,0,u,0),S=(w,_,p)=>"rgb("+x*E*w+","+x*E*_+","+x*E*p+")";g.addColorStop(0,S(1.34,1.96,1.05)),g.addColorStop(.56,S(1.9,2.36,1.09)),g.addColorStop(1,S(2.55,2.78,1.23)),t.fillStyle=g,t.fill(),t.save(),t.clip();for(let w=0;w<17;w++){let _=o()*.8,p=v*i*o()*.8;r(_*u,l(_)+p,(_+.25)*u,l(_+.25)+p+v*i*.4,.8+o()*5,w%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let w=1;w<5;w++){let _=w*.15;t.beginPath(),t.moveTo(_*u,l(_)),t.quadraticCurveTo((_+.073)*u,l(_)+v*y(_)*.65,(_+.26)*u,l(_+.26)+v*y(_+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(u*.5,f*2,u*.88,l(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let c=0;c<16;c++){t.save(),t.translate(c%4*192,Math.floor(c/4)*192);let m=(o()-.5)*29,d=c%3===0?2:3,h=i=>96+m*Math.sin((186-i)*.018);for(let i=186;i>83;i-=4)r(h(i),i,h(i-4),i-4,2.9,"#826533");for(let i=0;i<d;i++)for(let u of i%2?[1,-1]:[-1,1]){let f=i/(d-1),l=166-66*f-o()*12,x=(1-.24*f)*(.86+.22*o());s(h(l),l,96+u*84*x,l-(18+26*o()+24*f)*x,(17+7*o())*(1-.16*f))}s(h(88),88,70+o()*52,6+o()*12,17+o()*7),t.restore()}let a=new oi(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=wo,a.userData.bled=!0,a}var Kt=512,Q3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},J3=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Cd=e=>e-Kt*Math.round(e/Kt);function ex(e,t){let{ground:n,tones:o,knots:r,cracks:s,worn:a=0,bare:c}=Q3[t],m=756,d=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,h=(f,l)=>f+(l-f)*d(),i=(f,l)=>{let x=l;for(let[v,E,M]of r){let y=Cd(f-v)/(M*3.4),g=Cd(l-E);x+=Math.sign(g||1)*M*1.05*Math.exp(-y*y)*Math.exp(-Math.abs(g)/(M*1.7))}return x},u=(f,l,x)=>{for(let v of[-Kt,0,Kt])for(let E of[-Kt,0,Kt])if(!(f.every(([M,y])=>M+v<-20||y+E<-20)||f.every(([M])=>M+v>Kt+20)||f.every(([,M])=>M+E>Kt+20))){e.beginPath(),f.forEach(([M,y],g)=>e.lineTo(M+v,y+E-l(g)/2));for(let M=f.length-1;M>=0;M--)e.lineTo(f[M][0]+v,f[M][1]+E+l(M)/2*x);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,Kt,Kt);for(let[f,l,x,v,E,M]of J3)for(let y=0;y<f;y++){let g=d()*Kt,S=d()*Kt,w=h(l,x),_=h(v,E),p=(d()-.5)*5,z=9;e.fillStyle=`rgba(${o[Math.floor(d()*o.length)]},${(M*h(.55,1)).toFixed(2)})`,u(Array.from({length:z+1},(b,k)=>{let A=g+(k/z-.5)*w;return[A,i(A,S+p*(k/z-.5))]}),b=>_*Math.sin(Math.PI*(.06+.88*b/z))**.6,1)}for(let f=0;f<a;f++){let l=d()*Kt,x=d()*Kt,v=h(40,120),E=h(3,14);for(let M=0;M<26;M++){let y=d()+d()-1,g=d()+d()-1,S=h(10,62)*(1-.5*Math.abs(g)),w=h(.5,1.7),_=l+y*v,p=x+g*E;e.fillStyle=`rgba(${c[Math.floor(d()*c.length)]},${h(.35,.8).toFixed(2)})`,u(Array.from({length:6},(z,b)=>[_+(b/5-.5)*S,p+(d()-.5)*.7]),z=>w*Math.sin(Math.PI*(.08+.84*z/5)),1)}}for(let[f,l,x]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(f+v*.4,l,x*v*.22,x*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[f,l,x]of s){let v=0,E=26,M=Array.from({length:E+1},(g,S)=>{let w=f+(S/E-.5)*x;return d()<.34&&(v+=(d()-.5)*3.4),[w,i(w,l+v+(S/E-.5)*9)]}),y=M.map((g,S)=>Math.max(.35,Math.sin(Math.PI*S/E)*h(.8,2.5)));u(M,g=>y[g],1)}}var Ac={};function Bd(e){if(Ac[e])return Ac[e];let t=document.createElement("canvas");t.width=t.height=Kt,ex(t.getContext("2d"),e);let n=Ac[e]=new oi(t);return n.name="painted "+e,n.wrapS=n.wrapT=q1,n.colorSpace=wo,n}var Rc={full:-.095,phone:-.14},Dd=`

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  return clamp(mix(.17*(p.x-30.7)+.06*(p.y-10.4),.24*(p.x-32.7)+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.70,.50);
}
vec3 paintedCrown(vec3 p,float side,float clump,float sky,float r,float fine){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=texture2D(uGardenBrush,vec2(dot(xy,vec2(.83,-.55))*.085,dot(xy,vec2(.55,.83))*.36));
  float lit=.66*clump+.18*side+crownWhole(p)-.01+.66*(stroke.r-.5)+.16*(r-.5);
  lit+=fine*(fine>0.?mix(.08,1.,smoothstep(-.62,-.06,lit)):1.);

  vec4 dab=texture2D(uGardenBrush,vec2(dot(xy,vec2(.94,.34))*.21+.37*clump,dot(xy,vec2(-.34,.94))*.33));
  float top=smoothstep(-.05,.75,sky+.35*(dab.g-.5)+.14*(r-.5)),turned=smoothstep(.42,.72,dab.g+.14*(r-.5)+.10*clump),cool=(1.-smoothstep(27.2,30.4,p.x+.35*max(p.y-11.,0.)))*(1.-smoothstep(-.2,.6,side));
  vec3 belly=mix(vec3(.0125,.0165,.0065),mix(vec3(.046,.058,.022),vec3(.040,.076,.062),cool),turned);


  float behind=1.-smoothstep(-.50,-.05,side);
  belly=mix(belly,mix(belly*.72,mix(vec3(.076,.098,.032),vec3(.055,.106,.070),cool),.76*top),behind);
  vec3 c=mix(belly,vec3(.092,.107,.028),smoothstep(-.52,-.08,lit));
  c=mix(c,vec3(.285,.295,.052),smoothstep(-.06,.26,lit));
  return mix(c,vec3(.505,.462,.068),smoothstep(.28,.78,lit));
}
`;var Sn=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},Xa={from:.1,leaves:.78,light:.7,first:.18},tx=[27,2.9,0],ox=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),Hd=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,Pd=Hd+`
float leafUnder(vec3 at,float seed){
  float steep=smoothstep(${Sn(Xa.from)},${Sn(Xa.leaves)},normalize(at-cameraPosition).y)*inUnder(); if(steep<=0.) return 1.;
  float fine=1.-.30*(1.-smoothstep(7.5,8.9,at.y)); vec3 d=at-vec3(${tx.map(Sn).join(",")});
${ox.map(([e,t,n,o])=>`  { vec3 h=cross(d,vec3(${[e,t,n].map(Sn).join(",")})); fine*=smoothstep(${Sn(o)},${Sn(o+.1)},length(h)+.12*(seed-.5)); }`).join(`
`)}
  return mix(1.,fine,steep);
}
`,Wd=Hd+`
vec3 crownUnder(vec3 col,float value,float up,float thin,float shell,float clump,float sky,float stroke,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${Sn(Xa.from)},${Sn(Xa.light)},up)*in_;
  float through_=clamp(.46*thin+.26*shell+.20*clump+.20*sky+.62*(stroke-.5)+.30*(r2-.5)-.02,0.,1.);
  vec3 lit=mix(vec3(.020,.036,.010),vec3(.078,.122,.024),smoothstep(.08,.42,through_)); lit=mix(lit,vec3(.205,.272,.044),smoothstep(.42,.86,through_))*(.82+.36*r1);
  col=mix(col,max(col,lit),mix(${Sn(Xa.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.236,.335,.052)*(.74+.52*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Lc={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Cc=new Map,Ya=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Lc);function Nd(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Lc))return null;let r=Lc[t],{rows:s,ids:a}=o,c=(m,d)=>s[a.getX(m)*20+r+d];return{count:a.count,getX:m=>c(m,0),getY:m=>c(m,1),getZ:m=>c(m,2)}}function Od(e,t,n){if(Cc.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),s=new Float32Array(1024*r*4);s.set(n);let a=new Un(s,1024,r,Vr,G1);a.magFilter=a.minFilter=Ir,a.needsUpdate=!0,Cc.set(t,{rows:n,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Bc=e=>e.userData.treeRows?Cc.get(e.userData.treeTable).uniforms:null;var Rt=[29.507,1.114,-3.097],Fd=6.75,Dc=[.96,.94,.87],Hc=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},nx=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function qd(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([i,u])=>new Uint8Array(t,4+n+i,u),s={count:o.count,levels:[]};nx.forEach(([i,u,,f],l)=>{let x=new Uint8Array(o.count*f);e.decodeVertexBuffer(x,o.count,f,r(o.streams[l])),s[i]=new u(x.buffer)});for(let i of o.levels){let u=new Uint8Array(i[2]*2);e.decodeIndexBuffer(u,i[2],2,r(i)),s.levels.push({index:new Uint16Array(u.buffer),error:i[3]})}let[a,c]=o.box,m=s.position,d=new Float32Array(o.count*3),h=new Float32Array(o.count);for(let i=0;i<o.count;i++){for(let u=0;u<3;u++)d[i*3+u]=a[u]+m[i*4+u]/65535*c[u];h[i]=m[i*4+3]/65535}return{...s,position:d,sky:h}}function Id(e,t,n){let o=new Oe,r=new Float32Array(t.count*2),s=new Uint8Array(t.count*4);for(let h=0;h<t.count;h++){let[i,u,f]=[t.position[h*3],t.position[h*3+1],t.position[h*3+2]],l=.095*(u-1.1)+.85*Math.max(0,u-5);r[h*2]=.62*(i-l)-.74*(f-.12*Math.max(0,u-5)),r[h*2+1]=.16*u;for(let x=0;x<3;x++)s[h*4+x]=Math.min(255,Math.round(Dc[x]*Hc(u)*(.42+.62*t.sky[h])*255));s[h*4+3]=255}o.setAttribute("position",new we(t.position,3)),o.setAttribute("normal",new we(t.normal,4,!0)),o.setAttribute("uv",new we(r,2)),o.setAttribute("color",new we(s,4,!0)),o.setAttribute("_tree_id",new we(new Float32Array(t.count),1));let[a,c,m]=t.levels.map(h=>new we(h.index,1));o.setIndex(n?c:a),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let d=new _e(o,e.material);return d.name="The foot of the tree",d.customDepthMaterial=e.customDepthMaterial,d.castShadow=d.receiveShadow=!0,Object.assign(d.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?c:a,far:m,on:"near"}}),d}var{sin:Za,cos:Ai,min:Li,max:Qa,abs:Nc,hypot:Oc,PI:Gd,exp:rx,log:Tw,floor:ki,round:Fc}=Math,Ci=(e,t=0,n=1)=>Li(n,Qa(t,e)),pa=(e,t,n)=>e+(t-e)*n,Pc=1/2048,Wc=[8,12],Ud=[.4,.6],ax=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ja=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Ri=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Xo=e=>{let t=Oc(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function $d(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),s=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(s,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let a=new Int16Array(r.buffer),c=new Uint16Array(s.buffer),m=[],d=0;for(let h=0;h<o.chains;h++){let i=[];for(let u=0;u<c[h*4];u++,d++)i.push([a[d*4]*Pc+Rt[0]+1.5,a[d*4+1]*Pc+Rt[1]+9,a[d*4+2]*Pc+Rt[2],.001*rx(a[d*4+3]/4096)]);m.push({P:i,row:c[h*4+1],leafy:c[h*4+2]===1,lobe:c[h*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:m}}var Ti=Xo([.84,.242,.485]);function sx(e,t,n,o){let r=ax(n*7919+17),s=e.P,a=s.length,c=s[a-1],m=Wc[0]+ki(r()*(Wc[1]-Wc[0]+1)),d=Xo([(c[0]-t[0])/t[3]**2,(c[1]-t[1])/t[4]**2,(c[2]-t[2])/t[5]**2]),h=r()*6.28;for(let i=0;i<m;i++){let u=i===m-1,f=u?1:pa(.3,1,(i+.3+.5*r())/m),l=Li(f*(a-1),a-1.001),x=ki(l),v=s[x],E=s[x+1],M=[0,1,2].map(A=>pa(v[A],E[A],l-x)),y=Xo([E[0]-v[0],E[1]-v[1],E[2]-v[2]]),g=Xo(Ja(y,Nc(y[1])<.9?[0,1,0]:[1,0,0])),S=Ja(g,y),w=h+i*2.39996,_=u?.15:pa(1.15,.7,f),p=Xo([0,1,2].map(A=>y[A]*.9+(g[A]*Ai(w)+S[A]*Za(w))*_+d[A]*.55+(A===1?-.22:0)+(r()-.5)*.25)),z=[0,1,2].map(A=>d[A]*.62+Ti[A]*.3+(A===1?.62:0)+(r()-.5)*.85),b=Ri(z,p),k=Xo(z.map((A,C)=>A-p[C]*b));o({at:M,axis:p,normal:k,long:pa(Ud[0],Ud[1],r())*(u?1.08:1),cell:ki(r()*16),seed:r(),bend:pa(.1,.42,r()),fold:pa(.1,.34,r()),out:d})}}var ix=.58,Vd=Xo([Ti[0],Ti[1]+.75,Ti[2]]),cx=(e,t)=>{let n=9;for(let o of t)n=Li(n,Oc((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return Ci((.9-n)/.34)},lx=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(s=>(e[s]-n[s])/ix):[0,0,0];return Ci(Ri(o,Vd)*.52+Ri(r,Vd)*.86,-1,1)},fx=Xo([-.7,.7,-.1]),ux=(e,t)=>Ci(Ri([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),fx),-1,1),dx=(e,t)=>Fc((t*.5+.5)*255)*4+e,mx=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],px=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function hx({chains:e,lobes:t,rows:n},o=1){let r=[];e.forEach((f,l)=>{f.leafy&&sx(f,t[f.lobe],l,x=>{x.seed<=o&&r.push({...x,row:f.row,lobe:t[f.lobe]})})});let s=new Map;for(let f of r){let l=s.get(f.row)||[0,0,0,0];for(let x=0;x<3;x++)l[x]+=f.at[x];l[3]++,s.set(f.row,l)}for(let f of s.values())for(let l=0;l<3;l++)f[l]/=f[3];let a=r.length,c=new Float32Array(a*45),m=new Int8Array(a*60),d=new Uint16Array(a*30),h=new Uint16Array(a*15),i=new Uint32Array(a*48),u=new Float32Array((n.length+a)*20);return n.forEach((f,l)=>u.set(f,l*20)),r.forEach((f,l)=>{let{at:x,axis:v,normal:E,long:M,cell:y,bend:g,fold:S}=f,w=Ja(v,E),_=n.length+l,p=_*20;u.set(n[f.row],p),u.set(x,p+12),u.set(v,p+15),u[p+18]=f.seed;{let A=cx(x,t);u[p+19]=dx(Qa(-1,lx(x,f.lobe,s.get(f.row))-.95*A),Qa(-1,ux(x,f.lobe)-.55*A))}let z=M*.46,b=y%4/4,k=ki(y/4)/4;for(let A=0;A<5;A++){let C=A/4,W=g*C,L=Ai(W),H=Za(W),R=z*(1-.12*C);for(let T=0;T<3;T++){let B=l*15+mx[A][T],D=T-1,P=Nc(D)*S;for(let U=0;U<3;U++)c[B*3+U]=x[U]+M*C*(v[U]*L-E[U]*H*.55)+w[U]*D*R*Ai(S)+E[U]*P*R*.8,m[B*4+U]=Fc(Ci((E[U]*L+v[U]*H)*.92-w[U]*D*S,-1,1)*127);d[B*2]=(b+.004+.121*T)*65535,d[B*2+1]=(k+.246-.242*C)*65535,h[B]=_}}for(let A=0;A<48;A++)i[l*48+A]=l*15+px[A]}),{n:a,position:c,normal:m,uv:d,id:h,index:i,table:u}}function vx({chains:e},t=!1){let n=[],o=[],r=[],s=[],a=[],c=[],m=[],d=[],h=0;for(let i of e){let u=i.P[0][3],f=t?u>.1?9:u>.045?6:u>.016?4:3:u>.1?14:u>.045?9:u>.016?6:3,l=t&&i.leafy?[i.P[0],i.P.at(-1)]:i.P,x=l.length,v=null,E=0;for(let M=0;M<x;M++){let y=l[Qa(0,M-1)],g=l[Li(x-1,M+1)],S=Xo([g[0]-y[0],g[1]-y[1],g[2]-y[2]]);v||(v=Nc(S[1])<.9?[0,1,0]:[1,0,0]);let w=Xo(Ja(S,v)),_=Ja(w,S);v=_,M&&(E+=Oc(l[M][0]-l[M-1][0],l[M][1]-l[M-1][1],l[M][2]-l[M-1][2]));for(let p=0;p<=f;p++){let z=p/f*2*Gd,b=Ai(z),k=Za(z),A=l[M][3]*(u>.045?1+.07*Za(3*z+E*1.7)+.05*Za(5*z-E*2.3):1);for(let C=0;C<3;C++){let W=w[C]*b+_[C]*k;n.push(l[M][C]+W*A),o.push(Fc(W*127))}o.push(0),r.push(p/f*2*Gd*Qa(.05,u)*.97,E*.16),s.push(i.row),a.push(l[M][3]),c.push(36+b*u,9.6+E*1.05+i.row*1.3,k*u)}if(M)for(let p=0;p<f;p++){let z=h+(M-1)*(f+1)+p,b=z+f+1,k=[z,z+1,b,b,z+1,b+1];m.push(...k),u>.02&&d.push(...k)}}h+=x*(f+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(s),girth:Float32Array.from(a),grain:Float32Array.from(c),near:Uint32Array.from(m),far:Uint32Array.from(d)}}function jd(e,{keep:t,phone:n}){let o=hx(e,t),r=vx(e,n),s=new Oe,a=new Oe,c=(m,d,h,i,u=!1)=>m.setAttribute(d,new we(h,i,u));c(s,"position",r.position,3),c(s,"normal",r.normal,4,!0),c(s,"uv",r.uv,2),c(s,"_tree_id",r.id,1),c(s,"_girth",r.girth,1),c(s,"color",Uint8Array.from({length:r.girth.length*4},(m,d)=>d%4===3?255:Dc[d%4]*255*Hc(r.position[(d>>2)*3+1])),4,!0),c(s,"_grain",r.grain,3),s.setIndex(new we(r.near,1)),c(a,"position",o.position,3),c(a,"normal",o.normal,4,!0),c(a,"uv",o.uv,2,!0),c(a,"_tree_id",o.id,1),a.setIndex(new we(o.index,1));for(let m of[s,a])Od(m,"crown",o.table),m.computeBoundingBox(),m.computeBoundingSphere();return{wood:s,leaf:a,far:new we(r.far,1),box:new Xe(new K(...Rt)).union(s.boundingBox).union(a.boundingBox),sprays:o.n}}var{sin:st,cos:Zo,PI:os,min:ns,max:Hi,abs:xx,exp:Pi,hypot:gx}=Math,xr=os*2,qc=(e,t,n)=>e+(t-e)*n,Di=(e,t,n)=>{let o=ns(1,Hi(0,(n-e)/(t-e)));return o*o*(3-2*o)},Ic=e=>e-xr*Math.round(e/xr),Kd=0,Xd=1,Bi=2,es=8,ts=9,Gc=10,Mo=Ho.log.len/2,yx=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],ha={x:-.21,long:.22,wide:.56},So={x:-.43,a:.98,r:.044,out:.036},wx=(e,t)=>Pi(-(((e-ha.x)/ha.long)**4)-(t/ha.wide)**4);function Yo(e,t){t=Ic(t);let n=Hi(0,e),o=ns(Mo-e,Mo+e),r=Hi(0,-Zo(t)),s=wx(e,t),a=Ho.log.r+.01*n+.055*n*n+.026*r*r-.01*Di(-.35,-.72,e);for(let[m,d,h]of yx)a+=d*Di(.2,.76,e)**1.35*Pi(-((Ic(t-m)/h)**2));a+=.011*Zo(t-.8)*(1-2.1*(e/Mo)**2),a+=(1-s)*(.0048*st(3*t+1.3+e*2.1)+.0036*st(5*t-e*3.4)+.0042*st(11*t+1.8*st(e*5.1+t)+e*2.3)*(.55+.45*st(e*6.3+t*3)))-.0065*s;let c=gx((e-So.x)*.9,Ic(t-So.a)*Ho.log.r)/.1;return a+=.03*Pi(-c*c),a-.009*Di(.022,0,o)}var bx=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Yd(e,t,n){let o=n?38:8,r=n?64:16;e.id=0,e.net(o,r,(s,a)=>{let c=2*a-1,m=Mo*(n?Math.sign(c)*(1-(1-xx(c))**1.25):c),d=os-s*xr;e.put(t(m,d,Yo(m,d)),m,d,Kd)});for(let s of[-1,1])e.id=s<0?0:1,e.net(n?3:1,n?64:16,(a,c)=>{let m=a*xr*s-os,d=Yo(s*Mo,m)*c;e.put(t(s*(Mo+.003*(1-c*c)),m,d),c,m,Xd)});{let s=n?16:6,a=Yo(So.x,So.a)-.04,c=new K(...t(So.x,So.a,a)),m=new K(...t(So.x-.03,So.a-.1,a+.1)).sub(c).normalize(),d=.04+So.out;e.id=2,e.turned(c.toArray(),m.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[d-.005,So.r],[d,So.r-.004]],Kd,s,u=>1+.05*st(3*u+1)+.03*st(5*u)),e.id=3;let[h,i]=Sx(m);e.net(n?2:1,s,(u,f)=>{let l=u*xr,x=(So.r-.004)*f*(1+.05*st(3*l+1)+.03*st(5*l)),v=c.clone().addScaledVector(m,d+.002*(1-f)).addScaledVector(h,Zo(l)*x).addScaledVector(i,st(l)*x);e.put(v.toArray(),f,l,Xd+.5)})}n&&bx.forEach(([s,a,c,m,d],h)=>{e.id=h;let i=5,u=20,f=v=>1+.13*st(3*v+h*2.1)+.09*st(5*v+h)+.05*st(8*v+h*1.7),l=(v,E)=>{let M=E*f(v),y=Hi(-Mo+.004,ns(Mo-.004,s+c*M*Zo(v))),g=a+m*M*st(v),S=d*(1-E**2.4)*(.8+.12*st(y*61+h)+.12*st(g*15+y*23))-.004*E**4;return[y,g,S]};e.net(i,u,(v,E)=>{let[M,y,g]=l(-v*xr,E);e.put(t(M,y,Yo(M,y)+g),1-E,qt(h*7.7+v*u),Bi)});let x=Math.round(20+200*c);for(let v=0;v<x;v++){let E=(v+.6*qt(v+h*31))/x*xr,M=.72+.26*qt(v*3.1+h),[y,g,S]=l(E,M),w=Yo(y,g)+S,_=.013+.014*qt(v*5.3+h*3),p=.0034+.0022*qt(v*9.1),z=new K(...t(y,g,w-.002)),b=new K(...t(y,g,w+.01)).sub(z).normalize(),k=new K(...t(y+.012*Zo(E),g+.05*st(E),w)).sub(z).normalize(),A=b.clone().cross(k).normalize(),C=z.clone().addScaledVector(k,_*.78).addScaledVector(b,_*.55);C.y-=_*.3;let W=e.count;e.put(z.clone().addScaledVector(A,p).toArray(),.3,qt(v),Bi+.5),e.put(z.clone().addScaledVector(A,-p).toArray(),.3,qt(v),Bi+.5),e.put(C.toArray(),.95,qt(v),Bi+.5),e.index.push(W,W+1,W+2)}})}var Sx=e=>{let t=new K(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new K().crossVectors(e,t)]};function Zd(e,t,n){for(let r=0;r<7;r++){let s=-.55+2.7*(r/6)+.2*(qt(r)-.5),a=.13+.08*qt(r*3+1),c=.15+.07*qt(r*5+2),m=[Zo(s),st(s)],d=10,h=u=>{let f=t[0]+m[0]*a*u,l=t[1]+m[1]*a*u;return new K(f,n(t[0],t[1])-.01+c*(1.62*u-1.02*u*u),l)};e.id=r;let i=new K(-m[1],0,m[0]);for(let u of[-1,1])for(let f=1;f<=d;f++){let l=.1+.88*f/d,x=h(l),v=h(ns(1,l+.085)).sub(x),E=.056*st(os*ns(1,.18+.82*l))**.7+.004,M=e.count,y=x.clone().addScaledVector(i,u*E).addScaledVector(v,.9);y.y-=E*.3;let g=.5+.5*qt(f+r*11);e.put(x.toArray(),l,g*.55,ts),e.put(x.clone().add(v).toArray(),l,g*.7,ts),e.put(y.toArray(),l,g,ts),u<0?e.index.push(M,M+1,M+2):e.index.push(M+1,M,M+2)}}}function Qd(e,t,n){t.forEach(([o,r,s,a,c,m],d)=>{for(let h=0;h<m;h++){let i=w=>qt(d*17.3+h*5.9+w),u=o+.05*(i(1)-.5),f=r+.05*(i(2)-.5),l=Math.atan2(a,s)+2.3*(i(3)-.5),x=c*1.3*(.5+.62*i(4)),v=x*(.22+.55*i(5)),E=.0044+.0034*i(6),M=l+1.57+.8*(i(7)-.5),y=n(u,f)-.008,g=e.count,S=(w,_,p,z)=>e.put([u+Zo(l)*v*w+Zo(M)*E*p*z,y+x*_,f+st(l)*v*w+st(M)*E*p*z],_,i(8),Gc);e.id=d+h;for(let[w,_,p]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let z of[-1,1])S(w,_,p,z);S(1,1-.12*i(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function Jd(e,t,n){let o=new K(-st(t.rod.az),0,Zo(t.rod.az)),r=n?8:4;t.rests.forEach((s,a)=>{let c=new K(s.f,s.g+s.h,s.r),m=a?[-.055,.035]:[-.02,.03],d=s.h+.1,h=a?1:1.25,i=n?a?9:5:2,u=Array.from({length:i+1},(l,x)=>{let v=x/i,E=1-v,M=st(os*v)*d*.03;return[c.x+m[0]*E+M*st(v*6+a*2),c.y-.01-d*E,c.z+m[1]*E+M*Zo(v*5+a)]}),f=l=>1+(n?.16*Pi(-(((l-.46)/.05)**2))+.22*Di(.86,1,l):0);e.id=10+a,e.cord(u,l=>qc(.0148,.0112,l)*f(l),es,r);for(let[l,x,v]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let E=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([g,S])=>{let w=c.clone().addScaledVector(o,l*g*v*h);return w.y+=S,w.toArray()});e.id=12+a*2+(l>0?1:0),e.cord(n?E:[E[0],E[2],E[4]],g=>qc(.0104,.0064,g),es,r);let M=new K(...E[4]),y=M.clone().sub(new K(...E[3])).normalize();n&&e.turned(M.toArray(),y.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],es+.5,r)}if(a&&n){let x=new K(...u[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],v=>qc(.0075,.005,v),es,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],es+.5,6)}})}var em=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${ha.x.toFixed(3)})) / ${ha.long.toFixed(3)}, da = a / ${ha.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.) + vec2(0., near * .5 * cwNoise(q * vec2(14., 9.)))); { float hair = cwNoise(q * vec2(7., 420.)); grain = mix(grain, .16 + .34 * cwCut(.40, grain, px, 90.) + .30 * cwCut(.62, grain, px, 90.) - .30 * cwCut(.72, hair, px, 420.), near); rub = mix(rub, cwCut(.45, rub + .5 * (cwNoise(q * vec2(30., 240.)) - .5), px, 60.), near); } vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + mix(.45, .62, near) * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(Mo-.012).toFixed(3)}, ${Mo.toFixed(3)}, abs(x));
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
`;var{sin:Qn,cos:Uc,tan:Mx,max:jc,min:Vc,abs:$c,hypot:Ex,atan2:_x}=Math,zx=(e,t,n)=>{let o=Vc(1,jc(0,(n-e)/(t-e)));return o*o*(3-2*o)},Gt={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},tm=(e,t)=>{let n=0;for(let o of[-.034,0,.034])for(let r of[-.15,0,.15])n=jc(n,Yo(e+o,t+r)-.1*$c(o)-.012*$c(r));return n};function Kc(e,t,n){let o=(n-.5)*2*Gt.half+.03*Uc(t*9),r=$c(o),s=Math.sign(o),a=Gt.from+Gt.wide*t+.012*Qn(n*5.2+t*3)*(1-.4*t),c=Vc(t,1-t)<.004||Vc(n,1-n)<.004?-.0055:0,m=t*6.2832,d=s>0?1.1:3.4,h=zx(.75,1.95,r),i=(.0022+.0165*h)*(.62*Qn(m*3.35+d+.7*Qn(m*1.3+d))+.38*Qn(m*6.2+d*2+1.1*n)),u=.0046*Qn(m*1.6+o*2.1)*Qn(m*.9-o*1.7+1),f=.0105+.0125*h+i+u+c,l,x;if(r<=Gt.turn){let v=tm(a,o)+f;l=v*Qn(o),x=v*Uc(o)}else{let v=tm(a,s*Gt.turn),E=(r-Gt.turn)*Gt.down;l=s*v*Qn(Gt.turn)+s*f*(1+.5*h)+s*.05*E*E,x=v*Uc(Gt.turn)-E;let M=_x(l,x),y=Yo(a,M)+.005+jc(0,f*.5),g=Ex(l,x);g<y&&(l*=y/g,x>0&&(x*=y/g))}return Fe(l,x+e.axisY+a*Mx(e.pitch),a)}var{sin:eo,cos:Wo}=Math,rs=-.23,om=11102266,gr=13933150,kx=6109732,Mn=14265176,Tx=7027234;function nm(e,t,n,o){let r=t.yaw+.27,s=t.f+.012,a=t.r-.095,c=n(s,a),m=(l,x,v)=>{let E=l*Wo(r)-v*eo(r),M=l*eo(r)+v*Wo(r);return Fe(s+E,c+x+E*Math.tan(t.tiltF)+M*Math.tan(t.tiltR),a+M)},d=(l,x)=>{let v=e.mark().vertex;x();for(let E=v;E<e.mark().vertex;E++)o[E]=[-1,l]},h=0;function i(l,x,v,E,M,y,g,{tilt:S=0,coat:w=null,far:_=!0}={}){let p=[],z=[E,M,y],b=z.indexOf(Math.max(E,M,y));w===null&&h++;for(let k of[-.5,.5])for(let A of[-.5,.5])for(let C of[-.5,.5])p.push(m(l+k*E*Wo(S)-A*M*eo(S),x+A*M*Wo(S)+k*E*eo(S),v+C*y));for(let[k,A,C,W,L]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[k,A,C,W].map(H=>{let R=e.point(p[H],g,L),T=[H&4?.5:-.5,H&2?.5:-.5,H&1?.5:-.5].map((B,D)=>B*z[D]);return o[R]=w===null?[T[b]-20-h*.37%5,T[0]+T[1]+T[2]-T[b]+h*.119]:[-1,w],R}),_)}let u=(l,x)=>[.176-eo(rs)*l+Wo(rs)*x,.216+Wo(rs)*l+eo(rs)*x],f=(l,x,v,E,M,y,g,S)=>i(...u(l,x),v,M,E,y,g,{tilt:rs,...S});i(0,.012,0,.3,.02,.508,kx),i(0,.15,0,.284,.01,.49,8015665);for(let l of[-1,1]){for(let x=0;x<2;x++)i(.151*l,.054+x*.1075,0,.02,.1055,.506,[10247989,om][x]);i(0,.1075,.256*l,.29,.213,.02,10641976),i(.151*l,.2195,0,.027,.011,.536,gr),i(0,.2195,.2565*l,.276,.011,.024,gr);for(let x of[-1,1])for(let v=0;v<6;v++){let E=.0205+v*.0352;v%2?i(.1555*x,E,.2565*l,.0125,.0335,.0205,8145963,{far:!1}):i(.151*x,E,.261*l,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])d(2,()=>{i(.147*x,.0195,.2675*l,.034,.037,.003,Mn,{coat:2,far:!1}),i(.1625*x,.0195,.252*l,.003,.037,.034,Mn,{coat:2,far:!1})});i(.1625,.196,.165*l,.003,.036,.052,Mn,{coat:2,far:!1}),d(2,()=>e.tube(m(.1665,.2205,.165*l-.028),m(.1665,.2205,.165*l+.028),.0062,.0062,Mn,8))}f(.15,0,0,.262,.014,.492,om);for(let l of[-1,1]){f(.15,0,.2555*l,.3,.03,.025,gr);for(let x of[.014,.286])f(x,.0165,.2505*l,.034,.003,.039,Mn,{coat:2,far:!1})}f(.0115,0,0,.023,.03,.488,gr),f(.2885,0,0,.023,.03,.488,gr),d(3,()=>e.grid(12,6,(l,x)=>{let v=-l*Jt,E=(x-.5)*.172,M=.0105+.03*eo(Math.PI*x)**.55,y=.0062+.003*eo(Math.PI*x)**2,[g,S]=u(.158+1.5*y*Wo(v),M+y*eo(v));e.point(m(g,S,E),Tx,.92+.22*eo(v))}));for(let l of[-1,1])f(.158,.01,.086*l,.03,.006,.024,Mn,{coat:2,far:!1});i(-.163,.186,0,.004,.046,.04,Mn,{coat:2}),d(2,()=>{e.tube(m(-.166,.176,0),m(-.173,.176,0),.0072,.006,Mn,8)}),f(.3,-.006,0,.026,.004,.034,Mn,{coat:2,far:!1}),i(-.012,.186,.018,.276,.062,.01,gr),i(-.02,.18,.136,.01,.05,.226,gr);for(let[l,x,v,E]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let M=e.mark().vertex;e.grid(9,14,(y,g,S,w)=>{let[_,p]=[[1e-4,.156],[.054,.156],[.055,.164],[.047,.1652],[.044,.214],[.047,.2428],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][w],z=-y*Jt;e.point(m(l+_*Wo(z),p,x+_*eo(z)),w===3||w===4||w===5?v:w===9?3810327:E,.94+.1*Wo(z))}),e.tube(m(l+.046,.18,x),m(l+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([l,x],v)=>{let E=v===2?.03:.034,M=v===2?1.12:.92,y=[[.004,0,9398850],[.0045,.05,9398850],[.0062,.0525,16181448],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.0992,16181448],[.0238,.0998,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(y.length-1,10,(S,w,_,p)=>{let[z,b,k]=y[p],A=-S*Jt;e.point(m(l+M*z*Wo(A),.158+.0238*M+M*z*eo(A),E+M*b+.012),k,.96+.06*eo(A))});for(let S=g;S<e.mark().vertex;S++)o[S]=[-1,3]}),f(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([l,x,v,E],M)=>{let y=(g,S,w)=>{let[_,p]=u(x+g,-.0112-S);return m(_,p,l+w)};e.tube(y(-.017,.004,0),y(.016,.006,.002),.0032,.006,v,5,!1);for(let g=0;g<5;g++){let S=-.9+g*.45,w=e.point(y(.01,.004,0),E,.82);e.point(y(.012-.036*Wo(S),.013+.005*(g%2),.038*eo(S)),E,1.12),e.point(y(.002,.006,.012*(g<2?-1:1)),E,.95),e.face(w,w+1,w+2,void 0,!1)}})}var Ax=`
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
`,Je={f:-1.21,r:-.865,halfF:.568,halfR:.824},Rx={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},Lx=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Xc=.235,yr=.0135;function am(e,t,n,o){let r=Kr({lod:!0}),{sin:s,cos:a,hypot:c,min:m,max:d,exp:h,PI:i}=Math,u=[],f=(te,F,V,N)=>{let q=r.grid(te,F,V,N);return u.push([q,te,F]),q},l=(te,F)=>t(e.x+te,e.z+F),{hat:x,mug:v,kettle:E,book:M}=Rx,y=(te,F,V)=>{let N=m(1,d(0,(V-te)/(F-te)));return N*N*(3-2*N)},g=[n.kit.f+.012,n.kit.r-.095],S=n.kit.yaw+.27,w=(te,F)=>{let V=0;for(let[ue,pe,Z]of[x,v,E,M])V=d(V,1-y(Z,Z+.1,c(te-ue,F-pe)));let N=te-g[0],q=F-g[1],Y=N*a(S)+q*s(S),ie=q*a(S)-N*s(S);return d(V,1-y(0,.09,c(d(0,Math.abs(Y)-.165),d(0,Math.abs(ie)-.27))))},_=(te,F)=>{let V=1-w(te,F),N=m(Je.halfF-Math.abs(te-Je.f),Je.halfR-Math.abs(F-Je.r)),q=.0205+.0022*s(11*te+7*F)+.0016*s(17*F-9*te);for(let[Y,ie,ue,pe,Z,se]of Lx){let de=ue-Y,xe=pe-ie,ve=c(de,xe),Re=((te-Y)*de+(F-ie)*xe)/(ve*ve),ke=((te-Y)*xe-(F-ie)*de)/ve+.018*s(Re*5+Y*9);Re>-.15&&Re<1.15&&(q+=V*Z*h(-ke*ke/(se*se*(ke>0?.6:1.5)))*s(i*m(1,d(0,(Re+.15)/1.3)))**.8)}return l(te,F)+q-.0095*(1-y(0,.055,N))};function p(te,F){let V=Je.f+Je.halfF*(2*F-1)+.03*(2*te-1)+.014*s(te*13+F*4),N=Je.r+Je.halfR*(2*te-1)-.03*(2*F-1)+.012*s(17*F+te*3),q=0,Y=(Xc-2*Je.halfF*(1-F)-2*Je.halfR*(1-te))/Math.SQRT2;if(Y>0){let ie=m(i,Y/yr),ue=yr*s(ie)-d(0,Y-i*yr),pe=Y-ue;q=yr*(1-a(ie))+.006*y(i*yr,.11,Y),V-=pe/Math.SQRT2,N-=pe/Math.SQRT2}return Fe(V,_(V,N)+q,N)}let z=[],b=(te,F)=>{let V=r.mark().vertex;F();for(let N=V;N<r.mark().vertex;N++)z[N]=[-1,te]};r.grid(28,40,(te,F)=>{z[r.point(p(te,F),16048049,.97+.03*s(9*te+F*7))]=[te,F]});for(let te of[0,1])for(let F=0;F<49;F++){let V=(F+.5)/49,N=.026+.007*s(F*17);r.grid(2,1,(q,Y)=>{let ie=p(V+(q-.5)*.0085*(1-.45*Y)+.004*s(F*5)*Y,te+(2*te-1)*N*Y);ie.y-=.007*Y,r.point(ie,F%3?14796439:12878945,1-.23*Y)})}let k=[0,.012],A=[0,.007];for(let te=1;te<30;te++)k.push(.012+.976*te/30);k.push(.988,1);for(let te=1;te<28;te++)A.push(.007+.986*te/28);A.push(.993,1),r.grid(A.length-1,k.length-1,(te,F,V,N)=>{let q=Kc(n.log,k[V],A[N]);z[r.point(q,16777215,1)]=[k[V]-3,A[N]]});for(let te of[0,1])for(let F=0;F<31;F++){let V=Kc(n.log,.012+.976*(F+.5)/31,te),N=te?1:-1;r.grid(1,2,(q,Y)=>{let ie=V.clone(),ue=q*Jt;ie.x+=N*(.003+.006*Y*s(F*7))+.0062*(1-.25*Y)*a(ue),ie.y+=.004-Y*(.05+.008*s(F*5)),ie.z+=.0072*(1-.25*Y)*s(ue)+.008*s(F*3)*Y,r.point(ie,F%4?15521448:6263440,1.04-.2*Y)})}let[C,W]=x,L=_(C,W),H=(l(C+.18,W)-l(C-.18,W))/.36,R=(l(C,W+.18)-l(C,W-.18))/.36;function T(te,F,V){let N=F*a(te),q=F*1.065*s(te);return Fe(C+N,L+V+N*H+q*R,W+q)}f(16,40,(te,F,V,N)=>{let q=Jt*te,Y=.233*F*(1+.029*s(3*q)+.016*a(5*q)),ie=.01+F*F*(.022+.019*s(2*q+.6)+.017*s(q*3));r.point(T(q,Y,ie),N===16?13080658:15779444,(N%2?.92:1)*(.88+.06*s(11*q)+.13*F)*(1-.24*y(.8,.52,F)*y(.44,.52,F))),z[r.mark().vertex-1]=[.233*F-9,1.2*te]});let B=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],D=0;f(B.length-1,36,(te,F,V,N)=>{let[q,Y]=B[N],ie=-Jt*te;!V&&N&&(D+=c(q-B[N-1][0],Y-B[N-1][1]));let ue=r.point(T(ie,q*(1+.027*s(3*ie)),Y+.003*a(2*ie)),N===1||N===2?9913399:15251816,.89+.085*s(ie*19)+.08*a(ie*5)+.1*F);N>2&&(z[ue]=[D-8.7,1.2*te])});for(let te of[-1,1])r.grid(7,2,(F,V)=>{let N=2.53+te*V*.42;r.point(T(N,.117+.021*(F-.5)+.062*V,.061-.017*V+.009*s(5*V)),11227201,.9+.17*s(V*4))});let[P,U]=v,O=_(P,U)-.002,X=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];b(1,()=>{f(X.length-1,28,(te,F,V,N)=>{let[q,Y]=X[N],ie=-Jt*te;r.point(Fe(P+q*a(ie),O+Y,U+q*s(ie)),N>=11?9061660:N>=5&&N<=8?3431268:16773072,N<9?.96+.08*a(ie)+.04*s(ie):N<11?.7:.78+.16*a(ie))}),f(12,8,(te,F)=>{let V=F*3.5-.18,N=-te*Jt,q=.034+.0075*a(N);r.point(Fe(P+.0075*1.45*s(N),O+.058+q*a(V),U+.054+q*s(V)),16771013,.94+.08*a(N))})}),Bx(r,M,_,z),qf(r,n,z),nm(r,n.kit,_,z),b(1,()=>Dx(r,f,E[0],_(E[0],E[1])-.002,E[1]));let $=r.finish("Tea on the fishing bank"),j=$.geometry.attributes.normal,ne=new K,Q=new K;for(let[te,F,V]of u)for(let N=0;N<=F;N++){let q=te+N*(V+1),Y=q+V;ne.fromBufferAttribute(j,q).add(Q.fromBufferAttribute(j,Y)).normalize(),j.setXYZ(q,ne.x,ne.y,ne.z),j.setXYZ(Y,ne.x,ne.y,ne.z)}$.position.set(e.x,0,e.z),$.castShadow=!0;let oe=new Float32Array($.geometry.attributes.position.count*2).fill(-1);z.forEach((te,F)=>oe.set(te,2*F)),$.geometry.setAttribute("blanket",new we(oe,2));let ee=$.material;o(ee);let re=ee.onBeforeCompile,ce=ee.customProgramCacheKey.bind(ee),ae=(te,F,V)=>`near_=max(near_,1.-smoothstep(0.,${V.toFixed(3)},length(vBankAt-vec2(${te[0].toFixed(3)},${te[1].toFixed(3)}))-${F.toFixed(3)}));`;return ee.onBeforeCompile=(te,F)=>{re.call(ee,te,F),te.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+te.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),te.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+Ax+Cx+te.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*Je.halfR).toFixed(3)},${(2*Je.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*Je.halfF).toFixed(3)},${(2*Je.halfR).toFixed(3)}); float crease=${Xc.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(yr*1.6*Math.SQRT2).toFixed(4)},${(yr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(Xc-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${ae(x,.205,.085)} ${ae(v,.05,.05)} ${ae(E,.1,.085)}
        { vec2 q=vBankAt-vec2(${g.map(V=>V.toFixed(3)).join(",")}); q=vec2((${a(S).toFixed(4)})*q.x+(${s(S).toFixed(4)})*q.y,(${a(S).toFixed(4)})*q.y-(${s(S).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${M[0].toFixed(3)},${M[1].toFixed(3)}); q=vec2((${a(va).toFixed(4)})*q.x+(${s(va).toFixed(4)})*q.y,(${a(va).toFixed(4)})*q.y-(${s(va).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},ee.customProgramCacheKey=()=>ce()+"-blanket",$}var rm=(2*Gt.half-2*Gt.turn)*Gt.down+2*Gt.turn*.262,Cx=`

float cut(float edge,float x,float px,float grain){ float w=.022+px*grain; return smoothstep(edge-w,edge+w,x); }

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));

  float near_=1.-smoothstep(.0014,.0045,px); hair*=1.-near_*.4;
  float b_=.52*(cut(-.10,broad+.30*hair,px,90.)+cut(.10,broad+.30*hair,px,90.)-1.)*.62, d_=.30*(cut(.10,dab+.25*hair,px,210.)-.35)*.8;
  vec3 c=base*(1.+mix(.52*broad+.30*dab,b_+d_,near_)+.26*hair); broad=mix(broad,.30*cut(.10,broad+.30*hair,px,90.),near_); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${Gt.wide.toFixed(2)},${rm.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${rm.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${Gt.wide.toFixed(2)}-m.x);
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
`,va=.62;function Bx(e,[t,n],o,r){let{sin:s,cos:a}=Math,c=a(va),m=s(va),d=(u,f,l)=>{let x=t+u*c-l*m,v=n+u*m+l*c;return Fe(x,o(t,n)+f,v)},h=(u,f)=>{let l=Math.abs(u);return[.08*u*(1-.03*l),f+.034*(1-l**1.7)-.004*l]},i=e.mark().vertex;e.grid(1,12,(u,f)=>{let[l,x]=h(2*u-1,.01);e.point(d(l,x,(f-.5)*.205),Math.abs(u-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*u-1)))});for(let u of[-1,1])e.grid(1,12,(f,l)=>{let[x,v]=h(u*(2*f-1),.01-.0032*l);e.point(d(x,v,u*.1025),5003312,.85)}),e.grid(1,12,(f,l)=>{let[x,v]=h(.94*u*(2*f-1),.0068-.0062*l);e.point(d(x,Math.max(8e-4,v-.012*l*(1-(2*f-1)**2)),u*.0985),15917757,1-.22*l)}),e.grid(1,1,(f,l)=>{let x=u*(.36+.3*f),[v,E]=h(x,.0106);e.point(d(v,E,u*(l-.5)*.12),14267754,1)});for(let u=i;u<e.mark().vertex;u++)r[u]=[-1,0];e.grid(5,1,(u,f)=>e.point(d(.01+(u-.5)*.007+.02*f*f,.014*(1-f)+.002,.1+.055*f),11026479,1.05-.2*f))}function Dx(e,t,n,o,r){let{sin:s,cos:a}=Math,c=15785138,m=3693920,d=7619623,h=[[1e-4,.002,m],[.09,0,m],[.112,.006,m],[.117,.011,m],[.1185,.0125,c],[.133,.04,c],[.139,.074,c],[.139,.107,c],[.1345,.142,c],[.124,.172,c],[.108,.191,c],[.099,.1965,c],[.1025,.2,m],[.1035,.205,m],[.1005,.21,m],[.0985,.2112,c],[.062,.229,c],[.03,.2345,c],[0,.235,c]];t(h.length-1,32,(i,u,f,l)=>{let[x,v,E]=h[l],M=-i*Jt;e.point(Fe(n+x*a(M),o+v,r+x*s(M)),E,.97+.06*a(M)+.03*s(2*M))}),e.tube(Fe(n,o+.228,r),Fe(n,o+.256,r),.015,.019,d),e.blob(n,o+.261,r,.035,.015,.035,d),t(12,12,(i,u)=>{let f=i*Jt,l=.052-.032*u+.006*u**12;e.point(Fe(n-.091-.144*u+.69*l*s(f),o+.073+.13*u-.021*s(Jt*u)+.73*l*s(f),r+l*a(f)),u>.95?m:c,.98+.04*s(f))}),e.tube(Fe(n-.235,o+.203,r),Fe(n-.237,o+.205,r),.019,.019,3944484),t(28,8,(i,u)=>{let f=Math.PI*u,l=-Jt*i,x=u>.33&&u<.67,v=x?.0155:.0055;e.point(Fe(n+a(l)*v,o+.15+(.209+v*s(l))*s(f),r+(.132+v*s(l))*a(f)),x?d:m,.95+.12*s(l))});for(let i of[-1,1])e.tube(Fe(n,o+.15,r+i*.131),Fe(n,o+.15,r+i*.143),.0115,.0095,m,8,!1)}var{sin:St,cos:Ut,PI:Eo,min:Ni,max:Jc,abs:Yc}=Math,Qo=Eo*2,Jn=(e,t,n)=>new K(e,t,n),Oi=(e,t,n)=>e+(t-e)*n,Wi=3,Zc=4,Hx=5,sm=6,Qc=7,el={r:.24,rim:.375,lid:.05,stakes:28,rows:29},er=e=>{let t=e/el.rim;return Oi(.176,.214,t)+.064*St(Eo*Ni(1,t**.8))**.9-.006};function Px(e){let t=[],n=(m,d)=>{let h=0;for(let i=1.2;i<2.2;i+=.1)h=Jc(h,Yo(m,d*i)*St(i));return d*h};for(let[m,d,h,i]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([n(m,d),m,d,.5*(qt(m*9)-.5),h,i]);for(let[m,d]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([m,Mo+.03,.2,1,d,6]);let{f:o,r,halfF:s,halfR:a}=Je,c=.022;for(let[m,d,h]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(d===0?[o-s-c,r+m*a,1,.2,h,7]:d===1?[o+m*s,r-a-c,.2,1,h,7]:[o+m*s,r+a+c,.1,-1,h,6]);for(let[m,d]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*Ut(m),e.creel.r+.205*St(m),Ut(m),St(m),d,7]);return t}function Wx(e,t=()=>e.creel.y){let n=Xr(),o=e.log.pitch,r=Jn(0,St(o),Ut(o)),s=Jn(0,Ut(o),-St(o)),a=Jn(0,e.log.axisY,0),c=(w,_,p)=>{let z=a.clone().addScaledVector(r,w).addScaledVector(s,p*Ut(_));return z.x+=p*St(_),[z.x,z.y,z.z]},m=e.creel,d=Jn(Ut(m.yaw),Math.tan(m.tiltF),St(m.yaw)).normalize(),h=Jn(-St(m.yaw),Math.tan(m.tiltR),Ut(m.yaw)).normalize(),i=h.clone().cross(d).normalize(),u=d.clone().cross(i).normalize(),f=u.clone().cross(i),l=(w,_,p)=>{let z=Jn(m.f,m.y,m.r).addScaledVector(u,_*Ut(w)).addScaledVector(i,p).addScaledVector(f,_*St(w));return[z.x,z.y,z.z]},x=Math.atan2(-f.x*.85-f.z*-.3,-u.x*.85-u.z*-.3),v=w=>{Yd(n,c,w),w&&(Zd(n,[.265,-.61],t),Qd(n,Px(e),t)),Jd(n,e,w);let{rim:_,stakes:p,rows:z}=el;n.id=0,n.net(w?6:3,w?28:12,(k,A)=>{let C=Oi(.004,_,A);n.put(l(-k*Qo,er(C)-.0085,C),k,A,w?Hx:Wi+.5)});let b=k=>_+.01+el.lid*(1-(k/.222)**2);if(!w)n.net(3,12,(k,A)=>{let C=.226*(1-A);n.put(l(-k*Qo,C,b(C)),k,A,Wi+.5)});else{let k=(_-.016)/z,A=2,C=2,W=(R,T,B,D,P,U)=>{n.id=R,n.net(A,D,(O,X)=>{let $=O*Qo,j=Ut(Eo*(p*O+R)),ne=(X-.5)*Eo,[Q,oe,ee,re]=B,ce=U*j;n.put(l(-$,Q(oe)+(ee?ce+.0052*Ut(ne):P*St(ne)*.5),oe+(ee?St(ne)*P*.56:0)+(ee?0:ce+.005*Ut(ne))),O*Q(oe)*Qo,X,Wi+.49*(.5+.5*j))})};for(let R=0;R<z;R++)W(R,0,[er,.01+k*(R+.5),1,0],p*C,k,.0042);for(let R=0;R<p;R++){let T=-R/p*Qo;n.id=R,n.cord(Array.from({length:6},(B,D)=>{let P=.004+(_-.004)*D/5;return l(T,er(P),P)}),.004,Zc,4)}for(let[R,T,B,D]of[[er(_)-.001,_+.001,.0068,15],[.224,_+.014,.0056,14]])for(let P=0;P<3;P++)n.id=40+P,n.cord(Array.from({length:57},(U,O)=>{let X=O/56*Qo,$=X*D+P*Qo/3;return l(-X,R+B*.72*Ut($),T+B*.72*St($))}),B*.78,Zc,3);for(let R=0;R<12;R++){let T=.216-R*.0172;n.id=60+R,n.net(2,p*C,(B,D)=>{let P=B*Qo,U=Ut(Eo*(p*B+R)),O=(D-.5)*Eo,X=Jc(.002,T+St(O)*.0098);n.put(l(P,X,b(T)+.0034*U*Ni(1,T/.06)+.0046*Ut(O)+(T-X)*.3),B*T*Qo,D,Wi+.49*(.5+.5*U))})}for(let R=0;R<2;R++)n.id=80+R,n.cord(Array.from({length:33},(T,B)=>{let D=B/32,P=.01+.056*St(Eo*D)**.62,U=(D-.5)*.17,O=D*26+R*Eo,X=x+Eo/2,$=.0052*Ut(O),j=b(Yc(U))-.008+P+.0052*St(O);return l(X+Math.atan2($,U),Math.hypot(U,$),j)}),.0052,Zc,5);let L=(R,T,B,D)=>{n.id=D;let P=R.length-1,U=0,O=R.map(X=>Jn(...X));n.net(P,5,(X,$,j,ne)=>{let Q=O[Ni(P,ne+1)].clone().sub(O[Jc(0,ne-1)]).normalize(),oe=Jn(m.f,m.y+.2,m.r),ee=O[ne].clone().sub(oe);ee.addScaledVector(Q,-ee.dot(Q)).normalize();let re=Q.clone().cross(ee);!j&&ne&&(U+=O[ne].distanceTo(O[ne-1]));let[ce,ae]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][j],te=O[ne].clone().addScaledVector(re,ce*T).addScaledVector(ee,ae);n.put([te.x,te.y,te.z],U,ce,B)})},H=[];for(let R=0;R<=26;R++){let T=Oi(-.222,.222,R/26);H.push(l(T<0?x+Eo:x,Yc(T),b(Yc(T))+.0105))}for(let R of[-.017,0,.02,.045,.073,.099,.121]){let T=_-R;H.push(l(x,er(Ni(T,_))+(R<.005?.015:.0118)+(R>.11?.003:0),T))}L(H,.0135,sm,0);{let R=_-.063,T=er(R)+.015,B=.0205/T,D=[[-B,-.0125],[B,-.0125],[B,.0125],[-B,.0125],[-B,-.0125]];n.id=0,n.cord(D.map(([P,U])=>l(x+P,T,R+U)),.0021,Qc,6),n.cord([[-B*.1,.0125],[0,0],[B*.05,-.014]].map(([P,U])=>l(x+P,T+.0022,R+U)),.0014,Qc,5)}L(Array.from({length:41},(R,T)=>{let B=T/40,D=x+Oi(-1.62,1.5,B),P=_-.017-.225*St(Eo*B)**.75-.018*B;return l(D,er(P)+.011+.006*St(Eo*B),P)}),.0125,sm,1);for(let[R,T]of[[x-1.62,_-.017],[x+1.5,_-.035]])n.id=1,n.cord(Array.from({length:17},(B,D)=>{let P=D/16*Qo;return l(R+Ut(P)*.0165/.22,er(T)+.0125,T+St(P)*.0165)}),.0023,Qc,6)}};v(!0);let E=n.index.length;v(!1);let M=n.mesh("","",null,"","").geometry,y=M.attributes.made,g=M.attributes.normal;for(let w=0;w<y.count;w++)y.getZ(w)>=ts&&g.setXYZ(w,.46,.8,.39);let S=M.index.array;return{geometry:M,near:new we(S.slice(0,E),1),far:new we(S.slice(E),1)}}var Nx=` if (made.z > ${Gc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function im(e,t,n,o,r={value:0}){let{geometry:s,near:a,far:c}=Wx(t,o),m=new ut({side:$e,fog:!0});s.setIndex(a),m.name="log-and-creel",n(m);let d=m.onBeforeCompile,h=m.customProgramCacheKey.bind(m);m.onBeforeCompile=(u,f)=>{d.call(m,u,f),u.uniforms.uTuftTime=r,u.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Nx+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),u.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+Ox+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},m.customProgramCacheKey=()=>h()+"|log-and-creel";let i=new _e(s,m);return i.name="The log and the creel",i.position.set(e.x,0,e.z),i.castShadow=!0,i.receiveShadow=!1,i.userData.lod={near:a,far:c,on:"near"},i}var Ox=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${em}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var Fx=e=>.8*Math.min(1,5/Math.max(e,.1)),qe={x:42.45,z:-12.6},Jo={x0:qe.x-4.5,x1:qe.x+9.5,z0:qe.z-12,z1:qe.z+12},Fi=Ho.log.len/2,Wt={f:.42,r:.32,w:.28},xa={f:2.6,r:.15,w:.45},as=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,qx=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${qe.x.toFixed(3)}, ${qe.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Fi).toFixed(3)}), vec2(0.0, ${Fi.toFixed(3)})) - ${(Ho.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${as(hn.creel)}), dKit = length(q - ${as(hn.kit)});
  float dPath = stationSeg(q, vec2(${Wt.f}, 0.0), vec2(${xa.f}, ${xa.r})) - ${xa.w};
  vec2 rug = abs(q - ${as(Je)}) - vec2(${Je.halfF}, ${Je.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Wt.f}, ${-Wt.r}), vec2(${Wt.f}, ${Wt.r})) - ${Wt.w},
              min(dRug,min(dCreel - ${(Ho.creel.w/2+.02).toFixed(3)}, dKit - ${(Ho.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,wr=(e,t,n,o,r,s)=>{let a=r-n,c=s-o,m=Math.max(0,Math.min(1,((e-n)*a+(t-o)*c)/(a*a+c*c)));return Math.hypot(e-n-a*m,t-o-c*m)};function qi(e,t){let n=e-qe.x,o=t-qe.z,r=wr(n,o,0,-Fi,0,Fi)-Ho.log.r-.04,s=Math.hypot(n-hn.creel.f,o-hn.creel.r),a=Math.hypot(n-hn.kit.f,o-hn.kit.r),c=Math.max(Math.abs(n-Je.f)-Je.halfF,Math.abs(o-Je.r)-Je.halfR),m=wr(n,o,Wt.f,-Wt.r,Wt.f,Wt.r)-Wt.w;return{things:Math.min(r,s-Ho.creel.w/2-.02,c),feet:m,edge:Math.min(r-.75,wr(n,o,Wt.f,0,xa.f,xa.r)-xa.w,s-.6,a-.8,c-.28,wr(n,o,-2.55,.32,-.08,.58)-.24)}}function Ix(e,t){let n=wr(e,t,Wt.f,-Wt.r,Wt.f,Wt.r)-Wt.w,o=wr(e,t,-.21,.55,2.3,-.09)-.18,r=wr(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var Gx="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",cm="// STATION_ROOT_SCALE";function lm({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(S,w,_)=>new K(qe.x+S,w,qe.z+_),s=[],c=Math.ceil((Jo.x1-Jo.x0)/.5),m=Math.ceil((Jo.z1-Jo.z0)/.5),d=Array.from({length:c*m},()=>[]),h=(S,w)=>[Math.floor((S-Jo.x0)/.5),Math.floor((w-Jo.z0)/.5)];function i(S){let w=S.geometry.attributes.position,_=S.geometry.index;if(!w)return;S.updateWorldMatrix(!0,!1);let p=[new K,new K,new K],z=_?_.count:w.count;for(let b=0;b<z;b+=3){for(let D=0;D<3;D++)p[D].fromBufferAttribute(w,_?_.getX(b+D):b+D).applyMatrix4(S.matrixWorld);let k=Math.min(p[0].x,p[1].x,p[2].x),A=Math.max(p[0].x,p[1].x,p[2].x),C=Math.min(p[0].z,p[1].z,p[2].z),W=Math.max(p[0].z,p[1].z,p[2].z);if(A<Jo.x0||k>Jo.x1||W<Jo.z0||C>Jo.z1)continue;let L=s.length;s.push(p.map(D=>[D.x,D.y,D.z]));let[H,R]=h(k,C),[T,B]=h(A,W);for(let D=Math.max(0,H);D<=Math.min(c-1,T);D++)for(let P=Math.max(0,R);P<=Math.min(m-1,B);P++)d[P*c+D].push(L)}}function u(S,w,_=!1){let[p,z]=h(S,w);if(p<0||z<0||p>=c||z>=m)return _?n:null;let b=-1/0,k=1/0,A=n;for(let C of d[z*c+p]){let[W,L,H]=s[C],R=(L[2]-H[2])*(W[0]-H[0])+(H[0]-L[0])*(W[2]-H[2]);if(Math.abs(R)>1e-12){let T=((L[2]-H[2])*(S-H[0])+(H[0]-L[0])*(w-H[2]))/R,B=((H[2]-W[2])*(S-H[0])+(W[0]-H[0])*(w-H[2]))/R,D=1-T-B;T>=-1e-6&&B>=-1e-6&&D>=-1e-6&&(b=Math.max(b,T*W[1]+B*L[1]+D*H[1]))}if(_)for(let T of s[C]){let B=(T[0]-S)**2+(T[2]-w)**2;B<k&&(k=B,A=T[1])}}return b>-1/0?b:_?A:null}let f=(S,w)=>u(S,w,!0),l=(S,w=16777215)=>{let _=new ut({map:S,color:w,side:$e,fog:!0});return t(_),_},x=(S,w)=>{let _=[],p=[],z=[],b=[],k=new K,A=new j1;for(let H of w)H.updateMatrixWorld(!0),H.traverse(R=>{if(!R.isMesh)return;let{position:T,normal:B,color:D}=R.geometry.attributes,P=_.length/3,U=R.material.color;A.getNormalMatrix(R.matrixWorld);for(let O=0;O<T.count;O++)_.push(...k.fromBufferAttribute(T,O).applyMatrix4(R.matrixWorld)),p.push(...k.fromBufferAttribute(B,O).applyMatrix3(A).normalize()),z.push(U.r*(D?D.getX(O):1),U.g*(D?D.getY(O):1),U.b*(D?D.getZ(O):1));for(let O of R.geometry.index.array)b.push(P+O);R.geometry.dispose()});let C=new Oe;C.setIndex(b),C.setAttribute("position",new Ge(_,3)),C.setAttribute("normal",new Ge(p,3)),C.setAttribute("color",new Ge(z,3));let W=l(null);W.vertexColors=!0;let L=new _e(C,W);return L.name=S,L},v=new mn;v.name="fishing_station";async function E(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let S=Ff((R,T)=>f(qe.x+R,qe.z+T),n);v.add(g.seat=im(qe,S,t,(R,T)=>f(qe.x+R,qe.z+T),o));let w=Uf(g.finish);w.draw((R,T)=>{let B=S.rod.at(R);return T.set(qe.x+B.f,B.y,qe.z+B.r)});let _=[[.1,.03],...If.map(R=>[R,Gf(R)+.004])].map(([R,T])=>{let B=S.rod.at(R);return r(B.f,B.y-T,B.r)}),p=new rf(new Oe().setFromPoints([..._,...S.line.pts.map(R=>r(R.f,R.y,R.r))]),new nf({color:15920868,transparent:!0,opacity:.8,fog:!0})),z=r(S.line.pts[0].f,S.line.pts[0].y,S.line.pts[0].r),b=new K;p.onBeforeRender=(R,T,B)=>{p.material.opacity=Fx(b.setFromMatrixPosition(B.matrixWorld).distanceTo(z))};let k=new _e(Of(12),new ut({color:16777215})),A=S.line.pts[1];k.scale.setScalar(lc),k.position.copy(r(A.f,A.y-Nf*lc,A.r));let C=w.group.children[0];w.group.remove(C);let W=x("rod_fittings",[w.group,k]);for(let R of[C,W])R.castShadow=!0;C.frustumCulled=!0,v.add(C,W,p),g.resting=[C,W,p];let L=[],H=[];for(let R of s){let T=R.map(B=>Ix(B[0]-qe.x,B[2]-qe.z));if(!(Math.max(...T)<.01&&!R.some(B=>Math.abs(B[0]-qe.x)<2.2&&Math.abs(B[2]-qe.z)<2.1)))for(let B=0;B<3;B++)L.push(R[B][0],R[B][1]+.012,R[B][2]),H.push(T[B])}if(L.length){let R=new Oe;R.setAttribute("position",new Ge(L,3)),R.setAttribute("aWorn",new Ge(H,1)),R.computeVertexNormals();let T=new ut({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(T);let B=T.onBeforeCompile,D=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(U,O)=>{B.call(T,U,O),U.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),U.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+U.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${qe.x},${qe.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${as(Je)}) - vec2(${Je.halfF},${Je.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${as(hn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},T.customProgramCacheKey=()=>D()+"|worn";let P=new _e(R,T);P.renderOrder=1,v.add(P)}return g.picnic=am(qe,f,S,t),v.add(g.picnic),e.add(v),g.picnic.updateWorldMatrix(!0,!1),g.layout=S,console.info(`station: seat ${S.seat.y.toFixed(2)} m (${(S.seat.y-f(qe.x,qe.z)).toFixed(2)} over the turf), log pitched ${(S.log.pitch*57.3).toFixed(1)} deg, net at ${(S.net.up*57.3).toFixed(0)} deg, rod ${(S.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),S}function M(S,w=()=>null){let _=0,p=(z,b)=>{if(!z||z.userData.station)return;z.userData.station=!0;let k=z.onBeforeCompile,A=z.customProgramCacheKey.bind(z);z.onBeforeCompile=(C,W)=>{k.call(z,C,W);for(let[L,H]of b){if(!C.vertexShader.includes(L)){console.warn("station: meadow anchor missing in",z.name||z.type,L);continue}C.vertexShader=C.vertexShader.replace(L,L+H)}C.vertexShader=qx+C.vertexShader,b[0][0]===cm&&C.fragmentShader?.includes("vEntryRest")&&(C.fragmentShader=C.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${qe.x}, ${qe.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},z.customProgramCacheKey=()=>A()+"|station",z.needsUpdate=!0,_++};return S.traverse(z=>{if(!z.isMesh)return;let b=z.material?.name||"";if(/blade/i.test(b))for(let k of[z.material,w(z.material)])p(k,[[cm,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Gx," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]])}),_}let g={finish:{material:S=>new ut({...S,fog:!0}),light:t},sampleGround:i,build:E,clearMeadow:M,ground:f,turfAt:u,group:v,layout:null,resting:[],SEAT:qe,footprint:{...qe,rug:Je,creel:hn.creel}};return g}var fm=`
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
 float phase=seed*213.7;
 float rate=1.7+1.9*fract(seed*37.17);
 float gust=.62+.38*wnoise(_leaf_pivot.xz*.43+vec2(uWt*.32,seed*17.0));
 float crest=treeGust(_leaf_pivot,0.), free=fract(seed*61.7);
 float amplitude=min(.22,max(0.0,uFlutter)*.050)*gust*(.30+.70*free)*(.45+1.1*crest);
 float flutter=sin(uWt*rate+phase)*.65+sin(uWt*(rate*1.731)+phase*.37)*.35;
 float twist=sin(uWt*(1.3+1.7*fract(seed*93.1))+phase*1.31)*.8
            +sin(uWt*3.7+phase*2.9)*.2;

 vec3 down=cross(vein,vec3(uGustDir.x,.10,uGustDir.y)); float reach=length(down);
 float stream=crest*reach*(.12+.24*free), roll=crest*(.10+.62*smoothstep(.72,.97,free))*(fract(seed*7.7)<.5?-1.:1.);
 return leafAxisRotation(down/max(reach,1e-4),stream)*leafAxisRotation(crossAxis,amplitude*flutter)*leafAxisRotation(vein,amplitude*.65*twist+roll);
}
`;var{sin:um,cos:tl,tan:Ux,abs:Vx,min:Ii,max:$x}=Math,it=(e,t,n)=>new K(e,t,n),ga=.3176,Gi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),dm=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),En={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},tr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Mt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},_n={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},jx=90,Kx=jn;function mm(e=it(1,1,1),t=!1,n=()=>Mt.foot){let{piece:o,bolt:r,mesh:s}=Qr(e,t,jx),a=it(1,0,0),c=it(0,tl(ga),-um(ga));Gi.forEach((i,u)=>o(1+u,it(-i.l+.004*u,i.y,i.z),it(i.l-.003*u,i.y,i.z),it(0,0,1),i.w,i.t,{r:.014,rows:26,dark:(f,l,x,v)=>{let E=v>.3?u<2:v<-.3?u>0:!1,M=(l+i.t)/(2*i.t);return(E?1-.72*Ii(1,M*1.8):1)*(l>0?.72:1)}})),dm.forEach((i,u)=>o(4+u,it(-i.l,i.y,i.z),it(i.l,i.y,i.z),c,i.w,i.t,{r:.014,rows:u?26:46,dark:(f,l,x,v)=>v<-.3&&u<2?.62:v>.3&&u>0?.8:1}));for(let i of[-1,1]){let u=Ux(ga),f=l=>it(i*En.x,l,En.z0-u*1.013*l);o(i>0?7:8,f(En.y[0]),f(En.y[1]),a,En.w,En.t,{rows:14,r:.013,dark:(l,x,v,E,M)=>((En.y[0]+En.y[1])/2+v*tl(ga)<-.1?.72:1)*(M<-.3||M>.3?1:.94)}),o(i>0?9:10,it(i*tr.x,tr.y,tr.z[0]),it(i*tr.x,tr.y,tr.z[1]),a,tr.w,tr.t,{rows:8,dark:()=>.62}),Mt.z.forEach(([l,x],v)=>{let E=S=>it(i*Mt.x,S,l+x*(Mt.from-S)),M=()=>{let S=Mt.foot;for(let w=0;w<4;w++)S=$x(Mt.foot-.6,Ii(Mt.foot,n(i*Mt.x,l+x*(Mt.from-S))-.05));return S},y=M(),g=E(Mt.top).distanceTo(E(y))/2;o(11+v*2+(i>0?0:1),E(Mt.top),E(y),a,Mt.w,Mt.t,{rows:8,r:.013,dark:(S,w,_)=>.66+.34*Ii(1,(_+g)/.1)})}),o(i>0?15:16,it(i*_n.x,_n.y,_n.z[0]),it(i*_n.x,_n.y,_n.z[1]),a,_n.w,_n.t,{rows:7,r:.01,caps:[0,0],dark:(l,x,v)=>.7+.3*Ii(1,(.2875-Vx(v)-.055)/.05)})}let m=0,d=it(0,um(ga),tl(ga));for(let i of[-1,1]){for(let[u,f]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let l of f)r(it(i*(.872+.006*Kx(m)),Gi[u].y+Gi[u].t-4e-4,Gi[u].z+l),it(0,1,0),m++);dm.forEach((u,f)=>{for(let l of f<2?[-.055,.055]:[0])r(it(i*En.x,u.y,u.z).addScaledVector(c,l).addScaledVector(d,u.t-4e-4),d,m++)});for(let u of[-.288])for(let[f,l]of Mt.z)r(it(i*(Mt.x+Mt.w-4e-4),u,f+l*(Mt.from-u)),it(i,0,0),m++);for(let u of[-.119,.426])r(it(i*(Mt.x+Mt.w-4e-4),_n.y,u),it(i,0,0),m++)}let h=s();return h.computeBoundingSphere(),h.boundingBox=new Xe(it(-1.081,-.841,-.567),it(1.08,.839,.564)).applyMatrix4(new Me().makeScale(1/e.x,1/e.y,1/e.z)),h}var pm=Jr+`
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
  vec3 c=mix(vec3(.098,.0600,.0325),vec3(.152,.0920,.0400),sun);
  c*=.66+.36*coarse+.34*broad; c*=1.+near*.26*(fibre-.5); c*=1.-.26*ring*(1.-.4*end)-.05; c*=1.-.30*(1.-end)*(1.-smoothstep(.26,.34,.7*bnNoise(vec2(o.x*1.9+id*2.,s*24.))+.3*bnNoise(vec2(o.x*4.1,s*57.+id))));
  float stroke=.62*bnNoise(vec2(o.x*1.5+id*3.,s*52.))+.38*bnNoise(vec2(o.x*3.4+id,s*117.)),ss=.02+px*9.; stroke=mix(smoothstep(.56-ss,.56+ss,stroke)-.8*(1.-smoothstep(.36-ss,.36+ss,stroke)),0.,end); c*=1.+near*.20*stroke;
  c=mix(c,c*vec3(1.16,.96,.78),smoothstep(.45,.85,bnNoise(vec2(o.x*.9+id*3.,s*7.))));

  float lane=s*31.+.45*bnNoise(vec2(o.x*3.1,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),at=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.34*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-at));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/31.,w=.0017*gone; c*=1.-.80*step(.66,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.12; float a=atan(q.y,q.x); for(int k=0;k<5;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=.0014*smoothstep(.0,.05,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.70*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.35,bnNoise(vec2(r*17.,f*9.+id))); } e*=.80+.34*bnNoise(o.yz*210.+id); c=mix(c,e,end); }

  float open=smoothstep(.30,.85,n.y),silver=smoothstep(.40,.76,fibre*.5+coarse*.5)*(.26+.50*open);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.42,1.34,1.22),silver*.62);
  float rub=1.-smoothstep(.0035,.0130+.011*bnNoise(vec2(o.x*13.,s*9.+id)),arris),bare=.30+.70*smoothstep(.20,.80,bnNoise(vec2(o.x*4.5+id*9.,s*4.))+.10*(coarse-.5));
  c=mix(c,vec3(.318,.222,.108)*(.72+.40*coarse+.24*(fibre-.5)),rub*bare*.84);
  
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
`;function hm(e,t,n,o,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+pm+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:br,sin:ya,cos:vm,pow:xm,max:ss}=Math;function gm(e){let t=0;for(let n=0;n<e.count;n++){if(br(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),s=xt.x[o<0?0:1],a=xt.z[r<0?0:1];br(o-s)>.17||br(r-a)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function ym(e,t,n){let a=[],c=[],m=[];function d(l,x,v,E,M){let y=l*e*.5,g=x*n*.5,S=br(y),w=br(g),_=.082,p=ss(0,S-e*.5+_),z=ss(0,w-n*.5+_),b=1-_/ss(_,Math.sqrt(p*p+z*z)),k=Math.exp(-10*(y-.034)*(y-.034)),A=xm(ss(0,x),6),C=(U,O)=>ss(0,1-br(y-U)/O),W=A*(.023*C(-.49,.094)+.012*C(-.254,.042)+.027*C(.49,.061)+.009*C(.394,.092)),L=.0029*ya(17*y+7*g)+.002*ya(4*y-22*g+.7),H=xm(br(l),6),R=t*.5-E+L-.007*k-.003*A-W*M,T=.0023*vm(32*y+3*g)+.003*ya(12*y+7*g),B=y-l*(v+p*b)-l*H*(.006+.008*vm(14*g)+.002*ya(19*g+R*74)),D=g-x*(v+z*b)-A*(.006+.01*k+T+W*M*.69);a.push(B,R,D);let P=(.94+.027*ya(16*y+3*x)+.034*ya(3*y-8*g)+k*.106)*(1-.27*W/.024)*(1+.092*M);return c.push(.52*P,.437*P,.32*P),a.length/3-1}for(let l=0;l<=16;l++)for(let x=0;x<=36;x++){let v=d(2*x/36-1,2*l/16-1,.034,0,0);!x||!l||(x===1&&l===1||x===36&&l===16?m.push(v-37-1,v-1,v,v-37-1,v,v-37):m.push(v-37-1,v-1,v-37,v-37,v-1,v))}let h=[];for(let l=0;l<36;l++)h.push(l);for(let l=0;l<16;l++)h.push(l*37+36);for(let l=36;l>0;l--)h.push(592+l);for(let l=16;l>0;l--)h.push(l*37);let i=h;for(let[l,x,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let E=h.map(M=>d(2*(M%37)/36-1,2*Math.floor(M/37)/16-1,l,x,v));for(let M=0;M<E.length;M++){let y=(M+1)%E.length;m.push(i[M],i[y],E[M],i[y],E[y],E[M])}i=E}let u=d(0,0,0,t,0);for(let l=0;l<i.length;l++)m.push(i[l],i[(l+1)%i.length],u);let f=new Oe;return f.setAttribute("position",new Ge(a,3)),f.setAttribute("color",new Ge(c,3)),f.setIndex(m),f.computeVertexNormals(),f}function wm(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Co(),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=Tt,o.fragmentShader=lo+`varying vec3 vStone;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 p=vStone-vec3(2.229,.075,1.014);
        vec2 paper=vec2(p.x-.411*p.z-.634*p.y,p.z-.949*p.y+.113*p.x);
        vec4 mineral=texture2D(uGardenBrush,paper*vec2(.98,1.28)+.14);
        vec4 salt=texture2D(uGardenBrush,paper*vec2(2.13,3.26)+mineral.r*.048);
        float side=smoothstep(.008,.027,-p.y);
        float wear=(1.-smoothstep(.19,.67,abs(p.x)))*(1.-side);

        float line=p.x+.481*p.z+.321+.009*sin(p.z*29.)+.009*(salt.g-.5)+.048*(mineral.g-.5);
        float tip=smoothstep(.009,.183,p.z);
        float hair=fwidth(line);
        float fault=tip*(1.-smoothstep(.0005,.0029+hair,abs(line)))*.003/(.003+hair);
        float jamb=(1.-smoothstep(-.288,-.19,p.z));

        float px=max(length(dFdx(vStone)),length(dFdy(vStone))); vec2 face_=mix(vec2(p.x,p.z*1.15),vec2(p.x,p.y+.3),side);
        vec2 u_=vec2(face_.x+.35*face_.y,face_.y-.2*face_.x), fx=.4*dFdx(face_), fy=.4*dFdy(face_), gx_=.4*dFdx(u_), gy_=.4*dFdy(u_);
        vec4 t=textureGrad(uWoodTile,face_/2.1+.17,fx/2.1,fy/2.1), u=textureGrad(uWoodTile,u_/.74+.43,gx_/.74,gy_/.74); float k=px/.0622, kk=px/.0219, fine_=1.-smoothstep(.0015,.006,px); vec3 f=t.rgb+.18*(t.a-.5)*fine_, f2=u.rgb+.18*(u.a-.5)*fine_;
        vec3 stone=mix(vec3(.600,.515,.400),vec3(.292,.246,.240),smoothstep(-.012-.014*(t.g),.0,-p.y-.030));
        stone*=mix(vec3(.87,.87,.92),vec3(1.06,1.05,1.02),woodCoat(f.r,k,.52))*mix(vec3(1.),vec3(.82,.84,.92),woodCoat(f.g,k,.34))*mix(vec3(1.),vec3(1.13,1.12,1.07),woodCoat(f.b,k,.22));
        stone*=mix(vec3(.955,.955,.965),vec3(1.02),woodCoat(f2.r,kk,.52))*mix(vec3(1.),vec3(.93,.93,.95),woodCoat(f2.g,kk,.34))*mix(vec3(1.),vec3(1.09,1.08,1.05),woodCoat(f2.b,kk,.22));
        stone*=1.-.45*fault; stone=mix(stone,vec3(.120,.150,.060)*(.7+.7*f2.r),.55*woodCoat(.5+3.*(-p.y-.136+.050*(f2.g-.5)+.030*(f2.b-.5)-.02*wear),3.*px,.3)); stone*=1.-.40*jamb;
        diffuseColor.rgb=stone;
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var bm=`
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
}`;var Xx=`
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
  return c;
}`,Yx=`




vec2 rearGrain(vec3 p,out vec2 cut){
  cut=vec2(.073,1.);
  bool shutter=p.y>2.7&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262;
  float pitch=0., at=0.;
  if(shutter){
    cut.x=.24+.60*(1.-smoothstep(.01,.21,min(abs(p.y-2.815),abs(p.y-4.092))));
    if(p.z> -7.8885){ pitch=.099; at=(p.x-(p.x>1.5?4.6655:-1.6345))/pitch-8.157; }
  }else if(p.y>2.40&&p.y<2.66&&abs(p.x-1.466)<.83&&p.z> -8.272){ pitch=.165; at=(p.x-1.466)/pitch; cut.x=.18; }
  if(pitch==0.){
    vec2 grain=p.xy+vec2(.6,.34)*p.z;
    return p.y<2.25&&abs(p.x-1.466)<.69||p.y<.812&&p.x>3.5?grain.yx:grain;
  }
  float n=floor(at), edge=(.5-abs(at-n-.5))*pitch, foot=fwidth(p.x)+1e-5;
  cut.y=(1.-.62*(1.-smoothstep(.0010,.0030+foot,edge))/(1.+foot*180.))*(1.+.17*(1.-smoothstep(.003,.0085,abs(edge-.0065)))*step(foot,.006));
  return shutter?vec2(p.y+.31*n,p.x*1.4+.173*n):vec2(p.z+.27*n,p.x+.41*n);
}`;function Ui(e,t,n,o,r,s=null,a=!1){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(c.uniforms.uTimber=ci(),c.vertexShader=`varying vec3 vPlank;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),c.fragmentShader=`uniform mat4 modelMatrix;
`+Zr+li+bm+Yx+Xx+`varying vec3 vPlank;
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),a&&(c.uniforms.uGardenBrush=Co()),s&&(c.uniforms.uSillFlowerDetail={value:s},c.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),c.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+c.fragmentShader),c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),c.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+c.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),c.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+o+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${a?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${s?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+a}var{cos:Zx,sin:Vi,PI:Qx}=Math,Jx=1.09;function Sm(){let e=Kr({lod:!0}),t=[],n=new Ne,o=new Ne,r=Fe(0,0,0),s=(u,f,l)=>n.set(u).lerp(o.set(f),l),a=[{vertex:0,near:0,far:0}],c=0,m=0;function d(u,f,l=1,x=0,v=0,E=0,M=0){let y=e.point(r.set(u.x+c,u.y-m,u.z),f,l);return t.push(Math.round(127*x),Math.round(127*v),E,Math.round(125*Vi(M*19.3))),y}e.grid(3,24,(u,f)=>{d(Fe(3.71+1.91*u,Jx+.007*Vi(Qx*f)+.0035*Vi(41*u+4*f)+.003*Zx(29*f+23*u),-8.178+.332*f),s(4140828,5915949,Math.min(1,f*1.55)),.62+.17*Vi(31*u+6*f),2*u-1,f,-85,0)},[3,3]);for(let[u,f]of[[fc,0],[5.838,.043]])a.push(e.mark()),c=u-fc,m=f,Vf(e,d,s);let h=e.finish("The boxes under the windows");return h.geometry.setAttribute("floret",new X1(new Int8Array(t),4,!0)),e5(h,a,e.mark()),h}function e5(e,t,n){let o=e.geometry,r=o.attributes.position,s=Fe(0,0,0),a=Fe(0,0,0),{near:c,far:m}=e.userData.lod,d=new Me,h=new Pt;for(let l=0;l<t.length;l++){let x=t[l],v=(t[l+1]??n).vertex;x.box=new Xe;for(let E=x.vertex;E<v;E++)x.box.expandByPoint(s.fromBufferAttribute(r,E));x.box.expandByScalar(.1),x.wide=x.box.clone().expandByScalar(.15)}let i=!1,u=!1,f=null;e.onBeforeRender=(l,x,v)=>{if(o.drawRange.start||o.drawRange.count!==1/0||v.isArrayCamera||o.index!==c&&o.index!==m)return;a.setFromMatrixPosition(v.matrixWorld);let E=o.index===c?"near":"far";E==="near"&&t.every(_=>_.box.getCenter(s).applyMatrix4(e.matrixWorld).distanceToSquared(a)>36)&&(E="far",o.setIndex(m),u=!0),d.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),h.setFromProjectionMatrix(d);let M=0,y=t.length;f||=fi(new Me);let g=!e.userData.seenThrough?.()&&f.from(s.copy(a).applyMatrix4(d.copy(e.matrixWorld).invert())),S=_=>!h.intersectsBox(_.box)||g&&f.self.hides(_.wide);for(;M<y&&S(t[M]);)M++;for(;y>M+1&&S(t[y-1]);)y--;if(!M&&y===t.length)return;let w=(t[M]??n)[E];o.setDrawRange(w,(t[y]??n)[E]-w),i=!0},e.onAfterRender=()=>{u&&o.setIndex(c),i&&o.setDrawRange(0,1/0),u=i=!1}}function Mm(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Co(),o.uniforms.uWoodTile=Tt,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=ri+lo+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var Em=co.has("house");function _m(e,t,n,o,r,s,a=!1){let c=m=>new t.Color(...m.map(d=>d/255)).convertSRGBToLinear();e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uTrowelTile:$a.tile,uTrowelOn:$a.on,uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:c(a?[103,106,98]:Em?[152,120,92]:[169,155,128])},uChimneyShade:{value:c(a?[43,47,43]:Em?[54,41,26]:[49,54,45])},uChimneyMedian:{value:c(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),m.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Yn+(a?"":Pf)+r+m.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":td+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var zm=`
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
`;var $i=4,ji=[128,64],t5=.68,{min:is,max:ol}=Math;function o5(){let[e,t]=ji,n=e*$i,o=new Uint8Array(n*t*2),r=977,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<$i;a++){let c=new Float32Array(e*t),m=new Float32Array(e*t),d=26,h=Array.from({length:d},(i,u)=>{let f=(u+.5)/d-.5;return{order:s(),x:.5+.54*f+.05*(s()-.5),h:(1-1.5*f*f)*(.48+.47*s()),lean:.32*f+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((i,u)=>i.order-u.order);for(let i of h)for(let u=0;u<t;u++){let f=(u+.5)/t,l=f/i.h;if(l>=1)break;let x=(i.x+i.lean*l*l)*e,v=i.w*e*(1-l**2.2)*(.7+.3*is(1,l*4)),E=is(1,ol(0,(.06+.84*l)*(.72+.5*i.g)*(.35+.65*i.h/.9)));for(let M=ol(0,Math.floor(x-v-1));M<=is(e-1,Math.ceil(x+v+1));M++){let y=is(1,ol(0,v+.5-Math.abs(M+.5-x)))*is(1,.15+5*l),g=u*e+M;c[g]=c[g]*(1-y)+E*y,m[g]+=(1-m[g])*y}}for(let i=0;i<t;i++)for(let u=0;u<e;u++){let f=(i*n+a*e+u)*2;o[f]=Math.round(255*c[i*e+u]),o[f+1]=Math.round(255*m[i*e+u])}}return o}var nl=null;function Am(){if(nl)return nl;let e=new Un(o5(),ji[0]*$i,ji[1],U1,Ur);return e.wrapS=e.wrapT=Ys,e.magFilter=io,e.minFilter=Gr,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",nl={value:e}}var rl=.37,km=.145,Tm=.56,al=2,Rm=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${km.toFixed(3)}/rate,${(rl*al).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(ji[0]/Tm).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${al-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/al).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/rl).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${rl.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${km.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${Tm.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/$i).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/t5).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Lm=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var uo={half:55,near:200,far:700},Cm={tan:.012,max:.5},Ki=e=>e.toFixed(4),cs="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Dm=`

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


bool sceneClear(vec3 c){return c.z<.99&&textureLod(uShNear,c.xy,0.).r<=0.;}
float scenePcf(vec3 c,vec2 slope,float k){return sceneClear(c)?1.:sceneFilter(c,slope,k);}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 if(sceneClear(c))return 1.;
 float shK=4096./uShSize.x,texM=${Ki(2*uo.half)}/uShSize.x,rFar=${Ki(Cm.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Ki(uo.far-uo.near)}*${Ki(Cm.tan)}/texM;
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
`,Xt=Kn+ri+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Dm}vec3 sceneShadeTint(float lit){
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
`,n5=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, vec3 n, float shade, float low, float foot, float grain) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)), up = smoothstep(-.10, .75, n.y); if (.55 * patches + .42 * low + .20 * up * low + .40 * (shade - .56) < .70) return vec4(0.);
  float lobes = mossNoise(p * vec3(13., 9., 13.) + 7.), torn = mossNoise(p * vec3(47., 30., 47.)), soft = max(.012, 1.6 * foot), fine = 1. - smoothstep(.004, .014, foot);
  float bed = .55 * patches + .42 * low + .20 * up * low + .40 * (shade - .56) + .20 * (lobes - .5) + .12 * fine * (torn - .5) + .10 * (grain - .5), on = smoothstep(.84 - soft, .84 + soft, bed);
  float crown = smoothstep(.0, .5, n.y) * .30 + .55 * lobes + .46 * fine * (torn - .5) + .9 * (bed - .84);
  float dab = mossNoise(p * vec3(31., 19., 31.) + 3.), tip = fine * smoothstep(.62 - soft, .62 + soft, dab + .30 * (torn - .5));
  vec3 deep = mix(vec3(.052, .078, .024), vec3(.036, .064, .028), tip), lit = mix(vec3(.106, .143, .034), vec3(.158, .196, .046), tip);
  return vec4(mix(deep, lit, smoothstep(.46 - soft, .46 + soft, crown)), on);
}

vec4 barkSod(vec3 p, float high, float grain, float foot) {
  float soft = max(.03, 5. * foot), torn = mossNoise(p * vec3(15., 5., 15.)), nap = mix(.5, mossNoise(p * vec3(52., 13., 52.)), 1. - smoothstep(.006, .016, foot));
  float edge = high + .34 * (torn - .5) + .30 * (nap - .5) + .12 * (grain - .5) - .10;
  return vec4(mix(vec3(.060, .104, .028), vec3(.128, .186, .042), smoothstep(.5 - soft, .5 + soft, .55 * nap + .45 * torn + .5 * (.8 - high))), smoothstep(.5 - 2. * soft, .5 + 2. * soft, edge));
}
`,r5=`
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
`,Bm="vec3(.97815,0.,.20791)",ls=`
#ifdef SHADE_AT_POINTS
${Kn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Dm}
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
`;function mo(e,t,n,o,{wind:r=!1,turf:s=!1,glass:a=!1,roof:c=!1,bark:m=!1,soft:d=!1,stiff:h=!1,skim:i=!1,trim:u=!1,returns:f=!1,leafy:l=!1,low:x=!1,houseCentre:v=null,bank:E=null,ground:M=null,sward:y=!1,breeze:g=null}={}){let S=!!e.userData.glints,w=e.onBeforeCompile,_=e.customProgramCacheKey.bind(e);e.onBeforeCompile=p=>{w(p),(s||m||u)&&(p.uniforms.uGardenBrush=Co()),c&&(p.uniforms.uLimeTile=Yr.lime),p.vertexShader=p.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(p.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),u&&(p.uniforms.uHouseCentre={value:v},p.uniforms.uTimber=ci()),s&&M&&Object.assign(p.uniforms,M.uniforms),y&&=!!(s&&M&&E&&g),y&&(p.uniforms.uSward=Am(),p.uniforms.uGustDir=g.gust,p.uniforms.uWindMean=g.spd),s&&M&&E&&Object.assign(p.uniforms,{uSea:E.level,uBankTime:E.time});let z=i&&E;z&&Object.assign(p.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let b=s&&M&&!r;p.vertexShader=(y?Lm:"")+(b?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+cs+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(c?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+p.vertexShader.replace("#include <project_vertex>",`${c?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${y?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${c?".012":i?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""},1.);`}
   ${b?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(h||i)&&(p.vertexShader=`uniform vec3 uSceneSun;
`+p.vertexShader),m&&(p.vertexShader=`varying vec3 vWoodRest;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),p.fragmentShader=`varying vec3 vWoodRest;
`+n5+r5+ad+p.fragmentShader,p.uniforms.uBarkTile=Va.tile,p.uniforms.uBarkOn=Va.on);let k=s&&M?`uniform mat4 uShMatrix;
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
`:"",A=i?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",C=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${m?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${s||m||l||S?"":`shFaces=${c?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${c?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&M?"apronShadow(vSceneGround)":i?"timberShadow()":m||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${y?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${s&&M?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&M&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${m?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
      if(intimate>.0) {
        float scale=1.-smoothstep(.005,.046,length(fwidth(p)));

        vec3 cut=p-vec3(29.70,5.36,-3.06), up=vec3(-.3600,.9253,.1200); float end=dot(cut,up);
        if(abs(end)<.30&&dot(cut,cut)<.16) {
          float ring=length(cut-end*up)+.012*(wood.r-.5), cap=smoothstep(.30,.62,dot(normalize(vSceneNormal),up))*(1.-smoothstep(.25,.32,ring))*smoothstep(-.24,-.16,end);
          float fibre=mossNoise(p*vec3(62.,9.,62.)); vec3 heart=mix(vec3(.300,.190,.112),vec3(.560,.395,.235),fibre)*(1.+.13*sin(250.*ring)*scale)*mix(1.,.66,smoothstep(.13,.24,ring));
          outgoingLight=mix(outgoingLight,heart,cap*intimate*.88);
        }
      }
      if(beside>0.){ float grain=mix(.5,mossNoise(barkWay(p)*vec3(47.,5.5,47.)+19.),1.-smoothstep(.008,.022,length(fwidth(p)))); vec4 cushion=barkMoss(p,normalize(vSceneNormal),1.-smoothstep(-.35,.45,dot(normalize(vSceneNormal),sceneKey)),1.-smoothstep(1.35,2.5,vSceneWorld.y),length(fwidth(p)),grain);

        float under=dot(outgoingLight,vec3(.3,.6,.1));
        outgoingLight=mix(outgoingLight,cushion.rgb*(.62+2.3*min(under,.30)),cushion.a*beside*.96);
        #ifdef USE_COLOR_ALPHA

        float sod=vSceneWorld.y<2.2?1.-vColor.a:0.;
        if(sod>.02){ vec4 turf_=barkSod(p,sod,grain,length(fwidth(p))); outgoingLight*=1.-.38*beside*turf_.a*(1.-smoothstep(.5,.6,turf_.a)); outgoingLight=mix(outgoingLight,turf_.rgb*(.55+2.2*min(dot(outgoingLight,vec3(.3,.6,.1)),.30)),smoothstep(.5,1.,turf_.a)*beside); }
        #endif
      }
      outgoingLight *= mix(1.,(.46+.80*f)*sceneShadowContrast(f),uSceneLive);

      vec3 look=normalize(vSceneWorld-cameraPosition), skin=normalize(vSceneNormal); if(dot(skin,look)>0.)skin=-skin;
      float graze=1.-min(1.,-dot(skin,look)), against=max(0.,dot(look,sceneKey));
      float rim=smoothstep(.58,1.,graze)*smoothstep(-.42,.12,dot(skin,sceneKey))*against*against*mix(.6,1.,sceneVisibility)*(1.-smoothstep(14.,38.,distance(cameraPosition,vSceneWorld)));
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:d?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition, toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Bm})*sign(dot(sceneKey,${Bm}))*step(1.5,vCloth.w);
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
      ${s&&M?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${f?"{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); }":""}
   ${u?`{ vec3 tn=normalize(vSceneNormal);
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
      outgoingLight+=vec3(.061,.049,.036)*smoothstep(.65,.83,salt.b+grain.g*.5);


      float nearTrim=1.-smoothstep(.007,.036,length(fwidth(board)));
      float endSplit=1.-smoothstep(.0,.12,joint);
      float thread=fract(11.*vSceneWorld.y+.16*grain.g+.12*sin(eave.x*4.));
      float split=1.-smoothstep(.015,.096,abs(thread-.5));
      outgoingLight*=1.-nearTrim*(.49*split*endSplit+.19*salt.g);
      outgoingLight*=.76+.37*rake.g+.13*rake.r;
      outgoingLight+=vec3(.102,.078,.047)*rake.b;
      outgoingLight *= mix(vec3(.71,.57,.43),vec3(.94,.84,.74),smoothstep(.15,.85,tn.y)); }`:""}
   ${c?`{

    float hewn=1.-smoothstep(.075,.20,length(fwidth(vRoofLocal.xz)));
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.99,.22,hewn)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${co.has("house")?Ju:""}

    ${ed}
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
  `,W=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";p.fragmentShader=(y?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(u?li+" uniform vec3 uHouseCentre;":"")+(c?" varying vec3 vRoofLocal, vSlopeNormal;"+di+Yn+ai+xf:"")+`
`+Xt+(s&&M?vn:"")+(s&&M&&E?Df:"")+(y?Rm:"")+(z?zm:"")+k+A+p.fragmentShader.replace(W,C+W)},e.customProgramCacheKey=()=>_()+"-scene-light-v713b-"+(c?"hw-":"")+(h?"stiff-":"")+(i?"skim-":"")+(l?"leafy-":"")+(x?"low-":"")+(S?"glints-":"")+(y?"sward-":"")+(f?"returns-":"")+[r,s,a,c,m,d,u,!!M,!!(s&&M&&E)].join("-"),e.needsUpdate=!0}function Hm(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Xi=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Pm=Xt.slice(Xt.indexOf("vec3 sceneTurfTint("),Xt.indexOf("float sceneFacing("));function Wm(e,t,n,o,r){let s=[],a=[],c=[],m=[],d=[-1,1],h=2477,i=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function u(f,l){let x=Rf(f,l),v=tu(f,l);if(x>.46||i()+.92*x>1.13*v-.28||ea(f,l,n,o)<.63)return;let E=e(f-.18,l)-e(f+.18,l),M=e(f,l-.18)-e(f,l+.18),y=Math.atan2(M,E),g=y+.8*(i()-.5),S=Math.cos(y),w=Math.sin(y),_=.62+.25*v+.36*i(),p=new Ne(6260064),z=new Ne(13752944).lerp(new Ne(10009956),i());for(let b=0;b<4;b++){let k=g+(b-1.5)*.69+.46*(i()-.5),A=Math.cos(k),C=Math.sin(k),W=(i()-.5)*.11,L=.34+.16*i(),H=f-S*L-w*W,R=l-w*L+S*W,T=e(H,R),B=T-.017;if(!(T>.062))continue;let D=_*(.094+.097*i()),P=_*(.154+.184*i()),U=_*(.0042+.0034*i()),O=(.95+.2*i())*D,X=Math.min(.57,Math.sqrt(2.2*O)),$=z.clone().multiplyScalar(.85+.32*i()),j=p.clone().lerp($,.26),ne=p.clone().lerp($,.61),Q=s.length/3,oe=b%2?.6:-.6,ee=(re,ce,ae,te,F)=>{let V=ae+oe*re*(1-F)*.28;s.push(H+A*re-C*V,B+ce+oe*ae,R+C*re+A*V);let N=ae<0?.89:1.06;a.push(te.r*N,te.g*N,te.b),c.push(H,B,R,F*X)};for(let re of d)ee(0,0,re*U*.12,p,0);for(let re of d)ee(.23*P,.41*D,re*U*.89,j,.33);for(let re of d)ee(.56*P,.755*D,re*U*.53,ne,.66);ee(P,O,0,$,1);for(let re=Q;re<Q+4;re+=2)m.push(re,re+2,re+1,re+1,re+2,re+3);m.push(Q+4,Q+6,Q+5)}}if(r){let{N:f,x0:l,z0:x,cw:v,ch:E,h:M}=r,y=.0225;for(let g=0;g<f-1;g++)for(let S=0;S<f-1;S++){let w=S+f*g,_=M[w],p=M[w+1],z=M[w+f],b=l+(S+.5)*v,k=x+(g+.5)*E;_<y!=p<y&&u(b+v*(y-_)/(p-_),k),_<y!=z<y&&u(b,k+E*(y-_)/(z-_))}}return fs(s,a,c,m,t,"path_grass")}function fs(e,t,n,o,r,s,a=null){let c=new Oe;c.setAttribute("position",new Ge(e,3)),c.setAttribute("color",new Ge(t,3)),c.setAttribute("baseAndT",new Ge(n,4)),c.setIndex(o);let m=new Float32Array(e.length);for(let i=1;i<m.length;i+=3)m[i]=1;c.setAttribute("normal",new we(m,3));let d=new ut({side:$e,vertexColors:!0});d.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",d.onBeforeCompile=i=>{i.fragmentShader&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(i.uniforms,{field:r.uTex,fieldMin:r.uMin,fieldSize:r.uSize,lean:r.uLean}),i.vertexShader=`attribute vec4 baseAndT;
      uniform sampler2D field;
      uniform vec2 fieldMin,fieldSize;
      uniform float lean;
    `+i.vertexShader.replace("#include <begin_vertex>",`
      vec3 base=baseAndT.xyz;
      float reach=baseAndT.w;

      vec2 bow=texture2D(field,(base.xz-fieldMin)/fieldSize).rg*lean;
      bow*=inversesqrt(1.+dot(bow,bow)/.032);
      vec3 transformed=position;
      transformed.xz+=bow*reach*reach;
${a?`      transformed.xz=mix(transformed.xz,base.xz,smoothstep(${a[0].toFixed(1)},${a[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let h=new _e(c,d);return h.name=s,h}var{sin:zn,cos:Sr,PI:Fm,hypot:a5,sqrt:s5}=Math,sl=2*Fm,Nm=[9,17],Om=[6,18],i5=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function c5([e,t,n,o]){let r=e?Zf:Yf,s=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[s],c=r[s+1],m=a5(c[0]-a[0],c[1]-a[1])||1,d=n*($f(t*18,e)*.92+.2+o);return[a[0]-(c[1]-a[1])/m*d,a[1]+(c[0]-a[0])/m*d]}var il=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function qm(e,t,n=()=>!1,o=!1){let r=764,s=()=>{r=r+1831565813|0;let l=Math.imul(r^r>>>15,1|r);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296},a=[],c=[],m=[],d=[],h=(l,x,v,E,M,y)=>(a.push(l,x,v),c.push(...E),m.push(...M,y),a.length/3-1),i=0,u=0;for(let l of i5){let[x,v]=c5(l),E=l[4],M=Math.round(E*E*(o?520:1050));for(let y=0;y<M;y++){let g=s5((y+.5)/M),S=y*2.39996+.5*s(),w=1+.22*zn(3*S+x)+.12*zn(5*S+v),_=x+E*g*w*Sr(S)*1.2,p=v+E*g*w*zn(S),z=e(_,p);if(z==null||z<.1||n(_,p,.06))continue;let b=g<.8&&s()<.035,k=(b?.12:.02+.058*(1-g*g))*(.8+.4*s()),A=[_,z,p],C=s()*sl,W=.86+.28*s(),L=s()<.1?1:0,H=.035*Sr(C),R=.035*zn(C),T=_+H,B=z+k,D=p+R,P=h(_-.0022*zn(C),z-.01,p+.0022*Sr(C),[.05,.11,.035],A,0),U=h(_+.0022*zn(C),z-.01,p-.0022*Sr(C),[.05,.11,.035],A,0),O=h(T,B,D,[.17,.3,.09],A,.5);if(d.push(P,U,O),b){u++;let re=.0125,ce=3,ae=7,te=a.length/3;for(let F=0;F<=ce;F++)for(let V=0;V<ae;V++){let N=F/ce*Fm*.92,q=V/ae*sl+F*.45,Y=re*zn(N+.06)*(1+.2*((V+F)%2)),ie=F/ce;h(T+Y*Sr(q),B+re*(1-Sr(N))-.004,D+Y*zn(q),[.52+.28*ie,.42+.32*ie,.36+.26*ie],A,.5)}for(let F=0;F<ce;F++)for(let V=0;V<ae;V++){let N=te+F*ae+V,q=te+F*ae+(V+1)%ae;d.push(N,q,N+ae,q,q+ae,N+ae)}continue}i++;let X=(.036+.017*s())*(1-.18*g),$=.1+.22*s(),j=ui(_,p),ne=(re,ce,ae)=>[re*W*(.4+.34*j),ce*W*(.58+.3*j),ae*W*(.95+.1*j)],Q=ne(.145,.265,.06),oe=ne(.262+.05*L,.425,.1-.02*L),ee=ne(.34,.49,.19);for(let re=0;re<3;re++){let ce=C+re/3*sl+.12*(s()-.5),ae=Sr(ce),te=zn(ce),F=(q,Y,ie,ue)=>h(T+X*(ae*Y-te*q),B+X*ie,D+X*(te*Y+ae*q),ue,A,.5),V=a.length/3,N=F(0,.52,$*.52-.1,ee);for(let[q,Y]of il)F(q,Y,$*Y+.22*Math.abs(q)-.16*Y*Y,Y<.05?Q:oe);for(let q=0;q<il.length;q++)d.push(N,V+1+q,V+1+(q+1)%il.length)}}}let f=fs(a,c,m,d,t,"path_clover",o?Om:Nm);return f.userData.within=(o?Om:Nm)[1],f.userData.leaves=i,f.userData.heads=u,f}var or={x:-7.86,z:-19.78,half:[.622,2.778]};function l5(e,t){let n=e-or.x,o=t-or.z;return Math.hypot(ll(0,Tn(.849*n+.529*o)-or.half[0]),ll(0,Tn(.529*n-.849*o)-or.half[1]))}function f5(e,t,n){let o=l5(e,t),r=kn(1,ll(0,(n-.036)/.014));if(o<.01||o>.72||!r)return 0;for(let[s,a]of Qf)if((e-s)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*kn(1,o/.45))}var{min:kn,max:ll,abs:Tn,sin:No,cos:en,sqrt:Yi,PI:Zi}=Math,u5=.62;function cl(e,t){return Tn(e-xn.x)<xn.w/2+.2&&t>0||Tn(e-1.466)<1.16&&t<-7?0:t>0&&kn(Tn(e+1.921),Tn(e-5.838))<.62?.55:1}var d5=[new Ne(9075524),new Ne(15519882)],Qi=[new Ne(2050616),new Ne(4160076)],m5=[new Ne(2906680),new Ne(7117388)],p5=[new Ne(3959354),new Ne(10927458)],Mr=(e,t,n)=>{let o=ui(e,t);return n<.25+.62*(1-o)?n<.55*(1-o)?Qi:m5:p5},h5=[28,44];function us(e,t,n=t){let o=[],r=[],s=[],a=[],c=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function m(h,i,u,f,l,x,v,E,[M,y],g,S=!1){let w=o.length/3,_=-l,p=f,z=.86+.28*c(),b=(C,W)=>{let L=E*C*C,H=v*W*(C<.01?.45:1),R=M.clone().lerp(y,S?kn(1,C*1.7):C**1.2);o.push(h+f*L+_*H,i+x*C*(1-.13*C*E/x),u+l*L+p*H);let T=z*(W<0?.9:1.05)*(.78+.22*kn(1,C*2.4));r.push(R.r*T,R.g*T,R.b*T),s.push(h,i,u,C*g)},k=S?t?[[0,1],[.36,1],[.76,.66]]:[[0,1],[.2,.84],[.42,1],[.66,.86],[.86,.46]]:n?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[C,W]of k)b(C,-W),b(C,W);b(1,0);let A=w+k.length*2-2;for(let C=w;C<A;C+=2)a.push(C,C+2,C+1,C+1,C+2,C+3);a.push(A,A+2,A+1)}return{rand:c,blade:m,sown:(h,i,u=t?h5:null)=>{let f=fs(o,r,s,a,h,i,u),l=f.geometry.index;return f.userData.lod={near:l,far:new we(new l.array.constructor(0),1),on:"near"},f}}}function Im(e,t,n,o=!1,r=!1,s=[]){let a=new Me().fromArray(n).invert(),c=new K,m=new K,{rand:d,blade:h,sown:i}=us(4127,o,!0),{x:[u,f],z:[l,x]}=xt,v=(y,g,S,w,_,p,z,b,k=!0)=>{c.set(y,0,g).applyMatrix4(a);let A=e(c.x,c.z),C=A+uc(c.x,A,c.z,n)-.03;m.set(S,0,w).transformDirection(a),h(c.x,C,c.z,m.x,m.z,_,p*(o?1.25:1),_*z,b??Mr(c.x,c.z,d()),kn(.42,Yi(_)*.62),k)};for(let[y,g,S,w,_,p,z]of[[u,x,1,0,0,1,f-u],[u,l,1,0,0,-1,f-u],[u,l,0,1,-1,0,x-l],[f,l,0,1,1,0,x-l]]){let b=(A,C)=>[y+S*A+_*C,g+w*A+p*C],k=A=>.5+.3*No(A*2.3+y*3+g)+.2*No(A*5.9+g*2);for(let A=-.04;A<z+.04;A+=(o?.05:.03)*(.5+d())){let[C,W]=b(A,.005+.1*d()),L=cl(C,W),H=(d()-.5)*2.5,R=k(A);L&&v(C,W,_*en(H)+S*No(H),p*en(H)+w*No(H),.07+.115*R*R*(.4+d())+.035*d(),.01+.008*d(),.45+.6*d(),d()<.72?Qi:null)}for(let A=.3*d();A<z;A+=.3+1.05*d()*d()+.25*d()){let[C,W]=b(A,.03+.1*d()),L=cl(C,W),H=d()*d(),R=3+Math.round(5*H+1.5*d()),T=(.18+.24*H)*(.55+.45*L),B=d()<.12,D=(d()-.5)*.9;if(L)for(let P=0;P<R;P++){let U=(P+.5)/R-.5,O=D+U*Zi*.8+(d()-.5)*.3,X=B&&P===1,$=T*(1-.9*U*U)*(.78+.4*d())*(X?1.3:1),j=.1*U*(1+H);v(C+S*j,W+w*j,_*en(O)+S*No(O),p*en(O)+w*No(O),$,X?.0032:.0085+.0065*d(),X?.22:.42+.8*Tn(U)+.25*d(),X?d5:null,!X)}}for(let A=0,C=Math.round(z*(o?9:14));A<C;A++){let W=-.5+(z+1)*d(),L=.12+u5*d(),[H,R]=b(W,L),T=2*Zi*d(),B=d();!cl(H,R)||p>0&&Tn(H-xn.x)<xn.w/2+.4+.5*L||p<0&&Tn(H-1.466)<1.3||v(H,R,en(T),No(T),(.13+.15*B)*(.7+.55*L),.0075+.006*B,.4+.6*d(),null)}}let E=5167,M=()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296;if(o)for(let y=0;y<110;y++){let g=y%2?1:-1,S=y%10<2,w=S?.78+.46*M():.955+.36*M(),_=1.466+g*w,p=l-.012-(S?.045:.72)*M(),z=M()*(S?.3:1.1),b=M();c.set(_,0,p).applyMatrix4(a);let k=e(c.x,c.z),A=k+uc(c.x,k,c.z,n)-.03,C=.1+.1*b;m.set(g*en(z),0,-Math.abs(No(z))).transformDirection(a),h(c.x,A,c.z,m.x,m.z,C,(.0065+.005*b)*1.45,C*(.35+.55*M()),Mr(c.x,c.z,M()),kn(.42,Yi(C)*.62),!0)}if(r)for(let y=0,g=o?1700:2500;y<g;y++){let S=(2*d()-1)*(or.half[0]+.8),w=(2*d()-1)*(or.half[1]+.8),_=or.x+.849*S+.529*w,p=or.z+.529*S-.849*w,z=2*Zi*d(),b=d(),k=d(),A=d(),C=e(_,p),W=f5(_,p,C);if(!W)continue;let L=W*(.1+.13*k);h(_,C-.012,p,en(z),No(z),L,(.0058+.005*k)*(o?1.3:1),L*(.4+.6*A),Mr(_,p,b),kn(.42,Yi(L)*.62),!0)}for(let[y,,g]of s)for(let S=0,w=o?20:28;S<w;S++){let _=2*Zi*(S+d())/w,p=.08+.115*d()*d(),z=y+p*en(_),b=g+p*No(_),k=(.07+.12*d())*(1.1-1.6*(p-.08))*(.88+.24*en(_-3.6)),A=d();h(z,e(z,b)-.03,b,en(_+.5*(d()-.5)),No(_+.5*(d()-.5)),k,(.0062+.0056*d())*(o?1.25:1),k*(.36+.6*d()),Mr(z,b,A),kn(.42,Yi(k)*.62),!0)}return i(t,"wall_grass")}var{hypot:ds,min:Er,max:ms,sqrt:Gm}=Math,Um=[.866,.5],v5=[12,20],x5=[new Ne(8747584),new Ne(14206592)];function g5(e,t,n,o=.045){let r=[],s=new Float32Array(e.length/3).fill(NaN),a=m=>{if(s[m]!==s[m]){let d=e[m*3+1];s[m]=d>Rt[1]+1.2?9:d-(n(e[m*3],e[m*3+2])??d-9)}return s[m]},c=0;for(let m=0;m<t.length;m+=3){let d=[t[m],t[m+1],t[m+2]],h=d.map(a);if(Er(...h)>.012||ms(...h)<.012)continue;let i=[];for(let S=0;S<3;S++){let w=d[S],_=d[(S+1)%3],p=h[S]-.012,z=h[(S+1)%3]-.012;if(p<0==z<0)continue;let b=p/(p-z);i.push([0,1,2].map(k=>e[w*3+k]+b*(e[_*3+k]-e[w*3+k])))}if(i.length<2)continue;let[u,f,l]=d.map(S=>[e[S*3],e[S*3+1],e[S*3+2]]),x=f.map((S,w)=>S-u[w]),v=l.map((S,w)=>S-u[w]),E=x[1]*v[2]-x[2]*v[1],M=x[0]*v[1]-x[1]*v[0],y=ds(E,M);if(y<1e-9)continue;E/=y,M/=y;let g=ds(i[1][0]-i[0][0],i[1][2]-i[0][2]);for(c+=g;c>=o;c-=o){let S=g?Er(1,ms(0,1-c/g)):0;r.push([i[0][0]+S*(i[1][0]-i[0][0]),i[0][2]+S*(i[1][2]-i[0][2]),E,M])}}return r}function Vm(e,t,n,o=!1){let{rand:r,blade:s,sown:a}=us(8271,o),c=g5(e.geometry.attributes.position.array,e.geometry.index.array,t,o?.085:.044);for(let[d,h,i,u]of c){let f=ds(d-Rt[0],h-Rt[2]),l=Er(1,ms(0,(f-.75)/.8)),x=i*Um[0]+u*Um[1],v=1+(r()<.45+.55*l?1:0)+(r()<.55*l?1:0);if(!(r()<.26*(1-l)))for(let E=0;E<v;E++){let M=.004+.05*r()*r(),y=.05*(r()-.5),g=d+i*M-u*y,S=h+u*M+i*y,w=t(g,S);if(w==null)continue;let _=r()<.16+.34*l?-1:1,p=(r()-.5)*1.5,z=ds(_,p),b=(i*_-u*p)/z,k=(u*_+i*p)/z,A=(.06+.075*r()+.05*l*r())*(_<0?.85:1),C=(.006+.0048*r())*(o?1.3:1);s(g,w-.012,S,b,k,A,C,A*(.4+.55*r()),r()<.015?x5:x+.5*(r()-.5)>.05?Mr(g,S,.62*r()):Qi,Er(.3,Gm(A)*.5),!0)}}for(let d=0,h=o?44:120;d<h;d++){let i=6.2832*r(),u=.55+1.42*r()**.7,f=Rt[0]+u*Math.cos(i),l=Rt[2]+u*Math.sin(i),x=3+(r()*3|0),v=6.2832*r(),E=r();for(let M=0;M<x;M++){let y=v+(M/x-.5)*2.4+.3*r(),g=f+.035*Math.cos(y),S=l+.035*Math.sin(y),w=t(g,S),_=(.075+.085*E)*(.75+.5*r());w!=null&&s(g,w-.012,S,Math.cos(y),Math.sin(y),_,(.007+.005*r())*(o?1.3:1),_*(.45+.5*r()),Mr(g,S,.75*r()),Er(.3,Gm(_)*.5),!0)}}let m=a(n,"root_grass",v5);return m.userData.points=c.length,m}function $m(e,t){let n=e.geometry.attributes.position,o=e.geometry.attributes.color;for(let r=0;r<n.count;r++){let s=n.getY(r);if(s>Rt[1]+.9)continue;let a=t(n.getX(r),n.getZ(r));if(a==null)continue;let c=Er(1,ms(0,(ds(n.getX(r)-Rt[0],n.getZ(r)-Rt[2])-.5)/.6));o.setW(r,Er(1,ms(0,(s-a)/(.13+.07*c))))}o.needsUpdate=!0}var Km=e=>[[7314e3,11586674],[6525512,9680990]].map(([t,n])=>[new Ne(t).multiplyScalar(1+.5*e),new Ne(n).multiplyScalar(1+.7*e)]),y5=Km(.42),w5=Km(.06),{min:jm,max:fl,sin:b5,cos:S5,sqrt:M5,PI:E5}=Math,wa={f:[-3.1,3.2],r:[-3.2,2.6]};function _5(e,t,n){let{things:o,feet:r,edge:s}=qi(e,t),a=jm(1,fl(0,(n-.07)/.1));return o<.015||s>.16||!a?0:a*(.66+.34*jm(1,fl(0,(s+.3)/.55)))*(r<0?.55:1)}function Xm(e,t,n=!1){let{rand:o,blade:r,sown:s}=us(7841,!0),a=n?8200:14500;for(let c=0;c<a;c++){let m=qe.x+wa.f[0]+(wa.f[1]-wa.f[0])*o(),d=qe.z+wa.r[0]+(wa.r[1]-wa.r[0])*o(),h=2*E5*o(),i=o(),u=o(),f=o(),l=o(),x=e(m,d),v=x==null?0:_5(m,d,x);if(!v||l>1.1-4*fl(0,qi(m,d).edge))continue;let E=v*(.065+.065*u);r(m,x-.006,d,S5(h),b5(h),E,(.0064+.005*u)*(n?1.4:1),E*(.36+.6*f),(qi(m,d).edge<-.24+.16*l?y5:w5)[i>.45?0:1],.3*M5(E),!0)}return s(t,"camp_grass")}var Ym=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var z5=co.has("house"),Zm={front:4.24,rear:4.28};function Qm(e,t,n,o,r,s,a){let c=d=>new t.Color(...d.map(h=>h/255)).convertSRGBToLinear(),m={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:c(n.lit_srgb)},uFrontLit:{value:c(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:c(n.shade_srgb)},uRearShade:{value:c(n.rear_shade_srgb)},uPlasterMedian:{value:c(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:c([127,128,110])},uPlasterSun:o,uPlasterLive:a,uWallSun:Vn,uNoSun:$n,uLimeTile:Yr.lime,uWallTile:Tt,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:jt.rect,uHwOpenSpan:jt.span,uHwOpenNo:jt.no,uHwOpenKind:jt.kind};Ua.sun=o,Ua.live=a,e.onBeforeCompile=d=>{Object.assign(d.uniforms,m),d.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),d.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+di+ai+Yn+Zu+Zr+Ym+Xu+bc+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+d.fragmentShader.replace("#include <opaque_fragment>",`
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

      if(uShLite<1.5&&meld>0.) light=mix(light,turnedLight(light,vPlasterLocal),smoothstep(.0,.15,meld)*(1.-smoothstep(.014,.030,length(fwidth(vPlasterLocal.xy)))));

      float cast_=0.; if(uShLite<1.5&&wall<.5&&vPlasterLocal.y<.5*(uWearBounds.y+uWearBounds.w)&&light>.02){ vec2 at_=vec2(vPlasterLocal.x,vPlasterLocal.z); float px_=max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal)));
        cast_=castShade(at_,0.,px_,uWallSun)*(1.-smoothstep(.0,.8,meld))*smoothstep(.0,.5,light); }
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


      float meadow=exp(-max(vPlasterLocal.z,0.)*.62), above=smoothstep(.9,5.2,vPlasterLocal.z);
      vec3 seen=mix(mix(vec3(1.),vec3(1.15,1.09,.76),meadow*(1.-.5*behind*long_)),vec3(.84,.96,1.23),above*(1.-.35*behind*long_));
      fill*=mix(vec3(1.),seen/dot(seen,vec3(.2126,.7152,.0722))*(1.+.10*meadow),.85);


      float wash_=wall*(1.-meld), up_=clamp(vPlasterLocal.z/5.6,0.,1.);
      vec3 clear_=mix(mix(vec3(1.20,1.10,.56),vec3(1.09,.925,1.13),smoothstep(.02,.40,up_)),vec3(.82,.96,1.40),smoothstep(.42,1.,up_)), eye_=vec3(.2126,.7152,.0722);
      fill=mix(fill,dot(fill,eye_)*mix(1.62,1.12,step(.5*(uWearBounds.x+uWearBounds.z),q.x))*clear_/dot(clear_,eye_),.85*wash_);
      outgoingLight=mix(fill,lit,light)*pigment*sceneShadowContrast(light)*eaveOcclusion;

      float rain_=0., worn_=0., crack_=0.;
      ${Qu}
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

      outgoingLight*=mix(vec3(1.),vec3(.88,.825,.75),behind*long_);


      { float near_=max(.42*around,wall*(1.-meld))*(1.-light)*(1.-smoothstep(.0,.05,dot(lamp_,eye_)));
        vec3 air_=mix(mix(vec3(1.20,1.10,.70),vec3(1.02,.96,1.13),smoothstep(.0,.36,up_)),vec3(.86,.97,1.34),smoothstep(.24,1.,up_));

        air_=mix(air_,mix(mix(vec3(1.13,1.14,.63),vec3(1.0,.985,1.10),smoothstep(.0,.42,up_)),vec3(.80,.97,1.46),smoothstep(.20,.95,up_)),wall*(1.-meld));
        outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*air_/dot(air_,eye_),.80*near_); }

      if(uShLite<1.5) outgoingLight*=paintedWall(coat_,vec2(dot(key,vec3(n.z,0.,-n.x)),key.y),light*(1.-.7*cast_),max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal))),rain_,worn_,crack_);
      if(cast_>0.) outgoingLight*=castTone(cast_,vPlasterLocal.z);


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${z5?`{




        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${Zm.rear},${Zm.front},front),4.16,smoothstep(.055,.14,fw));
        float band=smoothstep(eaveEdge-fw,eaveEdge+fw,zb)*step(zb,4.43)*longWall;
        outgoingLight=mix(outgoingLight,vec3(.100,.052,.020),band*.88);
        if(uGablePaint>.5){


          float own=(1.-meld)*shaded;
          outgoingLight*=mix(vec3(1.),vec3(.86,.90,.97),own);
          float dab=smoothstep(1.06,1.38,dot(pigment,vec3(1./3.)));
          outgoingLight=mix(outgoingLight,vec3(.097,.107,.110),dab*own*.75);
        }
        float footW=1.-smoothstep(.02,.24,vPlasterLocal.z);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.0,.84,.55),footW*.85);
      }`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var k5={z:.958,top:4.55},T5={z:.99,top:4.538};function Jm({v:e,tri:t,grain:n}){let o=Bo[0],r=(o.x[0]+o.x[1])/2,s=9794382,a=7096885,c=(u,f,l,x,v)=>{t(u,f,l,v),t(u,l,x,v)};function m(u,f,l,x,v,E,M,y,g,S,w=!1){let _=b=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,A])=>{let C=k*v/2,W=A*E/2,L=u(f+C,l+W,x+b);return L.uv=w?[W+l,C+f+b,.8]:[C+f,W+l+b,.8],L}),p=_(0),z=_(M);n(b=>b.uv),c(...z,y),c(...p.slice().reverse(),g);for(let b=0;b<4;b++){let k=(b+1)%4;c(p[b],p[k],z[k],z[b],b===2?S:g)}n(null)}function d(u,f){let l=-6.91+.558*f,x=4.218,v=.683*f,E=(p,z=0)=>{let b=.043-z;return[u(l-b,x+z,p),u(l+b,x+z,p),u(l+b,x+.144,p),u(l-b,x+.144,p)]},M=E(.01),y=E(.244),g=E(.25,.005);for(let p of[0,1,3]){let z=(p+1)%4;n(b=>[b.z+v,(p?b.y:b.x)+.59*v,.8]),c(M[p],M[z],y[z],y[p],a),c(y[p],y[z],g[z],g[p],s)}let S=.33*Math.sin(f*2.64);n(p=>{let z=p.x-r-l,b=z/.038+S;return[v+1.6*z,.37*v+.87*(p.y-x)-.016*b*b,.9]});let w=g[0],_=g[3];for(let p=1;p<=4;p++){let z=g[0].clone().lerp(g[1],p/4),b=g[3].clone().lerp(g[2],p/4);c(w,z,b,_,s),w=z,_=b}n(null)}function h(){let u=(f,l,x)=>e(r+f,l,o.hinge[1]+x);for(let f=0;f<23;f++)d(u,f);i(e,k5)}function i(u,{z:f,top:l}){let x=-5.355,v=0;for(;x<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-x),M=l+.006*Math.sin(v*1.73),y=.004*Math.sin(v*3.1+.6);m(u,x+E/2,(M+l-.08)/2,f-.03+y,E+.001,M-l+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),x+=E,v++}m(u,1.465,l-.041,f-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>i((u,f,l)=>e(2.93-u,f,-7.025-l),T5)}}function e2(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var An={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},ba={v:.508,height:.056,run:.42};function t2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,s=new Set;for(let c=0;c<o.count;c+=3){let m=[o.getX(c),o.getX(c+1),o.getX(c+2)],d=m.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&n.getY(h)>.74&&n.getY(h)<.775);m.forEach(h=>(d?r:s).add(h))}let a=0;for(let c of r)if(!s.has(c)){let m=t.getX(c),d=t.getY(c),h=t.getZ(c),i=d+.8167*Math.abs(h+3.5125)-8.057,u=Math.min(1,Math.max(0,m<0?-4.98-m:m-7.91)/.4);n.setXY(c,h*ba.run,ba.v+ba.height*Math.min(1,Math.max(0,u>.9?.5+i*3.2:u*.5))),a++}return{count:a,shared:r.size-a}}function o2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=u=>{let f=t.getX(u),l=t.getY(u),x=t.getZ(u);return(f<An.x[0]||f>An.x[1])&&l>An.y[0]&&l<An.y[1]&&x>An.z[0]&&x<An.z[1]},s=u=>t.getX(u)>7.89&&t.getY(u)>.004&&t.getY(u)<.09&&t.getZ(u)>-5.85&&t.getZ(u)<-4.57,a=u=>t.getX(u)>7.88&&t.getX(u)<7.915&&t.getZ(u)>.705&&t.getZ(u)<.74&&t.getY(u)>3.9&&t.getY(u)<4.74,c=new Set,m=new Set,d=0,h=0;for(let u=0;u<o.count;u+=3){let f=[o.getX(u),o.getX(u+1),o.getX(u+2)];if(f.every(s)){for(let x=1;x<3;x++)o.setX(u+x,f[0]);d++}if(f.every(a)){for(let x=1;x<3;x++)o.setX(u+x,f[0]);h++}let l=f.every(r)?c:m;f.forEach(x=>l.add(x))}let i=0;for(let u of c)if(!m.has(u)){let f=t.getX(u),l=t.getY(u),x=t.getZ(u);n.setXY(u,(f+x)*ba.run,ba.v+ba.height*(l-An.y[0])/(An.y[1]-An.y[0])),i++}return{count:i,shared:c.size-i,planks:d,ribbons:h}}function n2(e,t,n,o=[],r=!1){let s=(M,y,g)=>new e.Vector3(M,y,g),a=[],c=[],m=[],d=null;function h(M,y,g,S){let w=new e.Color(S);for(let _ of[M,y,g])a.push(_.x,_.y,_.z),c.push(w.r,w.g,w.b),d?m.push(...d(_)):m.push(0,0,0)}function i(M,y,g,S){let w=y.clone().sub(M).normalize(),_=w.clone().cross(Math.abs(w.z)<.9?s(0,0,1):s(0,1,0)).normalize(),p=w.clone().cross(_),z=b=>_.clone().multiplyScalar(g*Math.cos(b*Math.PI/3)).addScaledVector(p,g*Math.sin(b*Math.PI/3));for(let b=0;b<6;b++){let k=z(b),A=z(b+1),C=M.clone().add(k),W=y.clone().add(k),L=M.clone().add(A),H=y.clone().add(A);h(C,L,W,S),h(L,H,W,S),h(y,W,H,S)}}function u(M){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(a,3)),y.setAttribute("color",new e.Float32BufferAttribute(c,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});y.setAttribute("mill",new e.Float32BufferAttribute(m,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=w=>{w.uniforms.uWoodTile=Tt,w.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),w.fragmentShader=lo+`varying vec3 vMill;
`+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.55,max(length(dFdx(vMill)),length(dFdy(vMill)))),vMill.z);`)},t(g),ia(g);let S=new e.Mesh(y,g);return S.name=M,S.userData.doorHardware=!1,S.userData.houseWarp=!0,S.userData.keepPainted=!0,S.receiveShadow=!0,n.add(S),S}let f=M=>{let y=M.geometry.boundingBox;return y.max.x-y.min.x<y.max.z-y.min.z?"gable":y.min.z>-3.52?"front":"rear"},l=0;function x(M,y,g,{door:S,pair:w,wall:_,underEave:p,sunk:z=0}){let b=y/2,k=g/2,A=S?.092:.066,C=[4601385,11045210,7760717,11835493,5589042];function W(T,B,D,P,U,O,X,$=C){let j=U/2,ne=Math.min(.011,j*.42),Q=[[-j,O],[-j,X-ne],[-j+ne,X],[j-ne,X],[j,X-ne],[j,O]],oe=++l*.381;function ee(ae){return Q.map(([te,F])=>{let V=T?M(B+te,D+ae,F):M(B+ae,D+te,F);return V.boardUV=[ae+oe,te+F*.46+oe*.37,1],V})}let re=ee((T?-1:1)*P/2),ce=ee((T?1:-1)*P/2);d=ae=>ae.boardUV;for(let ae=0;ae<5;ae++)h(re[ae],re[ae+1],ce[ae],$[ae]),h(ce[ae],re[ae+1],ce[ae+1],$[ae]),ae>0&&ae<5&&(h(re[0],re[ae],re[ae+1],6047541),h(ce[0],ce[ae],ce[ae+1],7559744));d=null}let L=[3615524,7821113,5325358,8874305,4272676],H=b+(S?.006:-.025),R=2*(H+A);for(let T of[-1,1]){let B=T*(H+A/2);W(!0,B,0,g,A,-.028,.053-z),W(!0,T*(H+.008),0,g,.016,.049,.067,L);for(let D of[k-.072,.082-k])i(M(B,D,.05),M(B,D,.058),.007,5193004)}if(p)_==="front"?(W(!1,0,k+.028,R,.056,-.026,.065),l+=2,W(!1,0,k+.064,R+.056,.022,.008,.094,L)):(l+=3,W(!1,0,k+.069,R+.104,.022,.008,.118,L));else{if(W(!1,0,k+.031,R,.062,-.026,.064),W(!1,0,k+.069,R+.044,.018,-.019,.077,L),W(!1,0,k+.095,R+.106,.034,-.025,S?.16:.108),w&&W(!0,0,0,g,.082,-.012,.063),S||w)return;W(!1,0,k+.117,R+.119,.013,.008,.116,L)}for(let T of[-k*.685,k*.67]){let B=H-.011;i(M(B,T-.042,.071),M(B,T+.042,.071),.012,5784622),i(M(B,T+.028,.071),M(B,T+.043,.071),.013,12095838)}if(_==="front"){W(!1,0,-k-.026,R,.055,-.026,.053);return}W(!1,0,-k-.063,R-.071,.072,-.032,.054,L),W(!1,0,-k-.015,R+.102,.049,-.036,.157),W(!1,0,-k-.047,R+.067,.017,.021,.135,L);for(let T of[-1,1]){let B=T*(b-.053),D=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],P=X=>D.map(([$,j])=>M(B+X*.025,$-k,j)),U=P(-1),O=P(1);for(let X=1;X<U.length;X++)h(U[X-1],O[X-1],U[X],5323305),h(O[X],O[X-1],U[X],6769974),X>1&&(h(U[0],U[X-1],U[X],5654063),h(O[0],O[X-1],O[X],8480330))}}let v=Jm({v:s,tri:h,grain:M=>{d=M}}),E={};for(let M of[...o].sort((y,g)=>f(y).localeCompare(f(g)))){let C=function(L,H,R,T,B){let D=R*.5,P=[[-T,-.003],[-T,B-.005],[-T*.65,B],[T*.65,B],[T,B-.005],[T,-.003]],U=P.map(([$,j])=>L?A(H+$,-D,j):A(-D,H+$,j)),O=P.map(([$,j])=>L?A(H+$,D,j):A(D,H+$,j)),X=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let $=0;$<5;$++)h(U[$],U[$+1],O[$],X[$]),h(O[$],U[$+1],O[$+1],X[$])},y=f(M),g=E[y]??={start:a.length/3,count:0};if(!g.count&&r&&y!=="gable"){y==="front"?v.porch():v.rear();let L=Bo[y==="front"?0:1];x((H,R,T)=>s((L.x[0]+L.x[1])/2+L.side*H,(L.y[0]+L.y[1])/2+R,L.hinge[1]+L.side*T),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:y==="rear"?.035:0})}let S=M.geometry.boundingBox,w=S.getCenter(s()),_=S.getSize(s()),p=_.z>_.x,z=p?s(Math.sign(w.x-1.47),0,0):s(0,0,Math.sign(w.z+3.52)),b=s(0,1,0).cross(z),k=Math.max(_.x,_.z),A=(L,H,R)=>w.clone().addScaledVector(b,L).addScaledVector(z,R).setY(w.y+H);i(A(-.038,.005,.036),A(.022,.005,.036),.009,6705206),i(A(.018,.005,.036),A(.03,.028,.04),.01,11962696),C(!0,0,.94*_.y,.016*k,.026),C(!1,0,.91*k,.009*_.y,.02);for(let L of[-1,1])C(!0,L*.452*k,.94*_.y,.012*k,.022),C(!1,L*.462*_.y,.92*k,.008*_.y,.023);y==="rear"&&w.y<2.4&&w.x>3?w.x<4.666&&x((L,H,R)=>A(L-k*.5,H,R),2*k,_.y,{pair:!0}):x(A,k,_.y,{wall:y,underEave:!p&&w.y>2.4}),g.count=a.length/3-g.start}a.length&&(u("window_beads").userData.sashRanges=E)}var{sin:Oo,cos:_r,PI:tn,min:Sa,max:Ji,hypot:r2}=Math,ul=2*tn,i2=100,c2=200,A5={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Ie=A5,dl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},l2=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function f2(e,t){let[n,o]=l2(t),r=(d,h,i)=>[t.x[0]+d,t.y[0]+h,t.hinge[1]+t.side*i],s=[],a=e.count;e.shift=d=>{let h=r(...d);return s.push(h),h};function c(d,h){let i=e.index.length,u=r(...d);h();let f=0;for(let l=i;l<e.index.length;l+=3){let[x,v,E]=[0,1,2].map(M=>s[e.index[l+M]-a].map((y,g)=>y-u[g]));f+=x[0]*(v[1]*E[2]-v[2]*E[1])+x[1]*(v[2]*E[0]-v[0]*E[2])+x[2]*(v[0]*E[1]-v[1]*E[0])}if(f<0)for(let l=i;l<e.index.length;l+=3){let x=e.index[l+1];e.index[l+1]=e.index[l+2],e.index[l+2]=x}}function m(d,[h,i],u,f,{r:l=.005,id:x=1,kind:v=Ie.wood,edges:E=[v,v],rows:M=4,dip:y=0,ends:g=!0}={}){let S=(u[0]+u[1])/2,w=(u[1]-u[0])/2,_=(h+i)/2,p=(W,L)=>y&&L>S?y*Ji(0,1-((W-_)/(.4*(i-h)))**2)**2:0,z=(W,L,H)=>{let R=L-p(W,L);return d==="y"?[L,W,H]:[W,R,H]},b=l>0,k=b?[[[u[0]+l,f[1]],[u[1]-l,f[1]],v],[[u[1]-l,f[1]],[u[1],f[1]-l],Ie.arris],[[u[1],f[1]-l],[u[1],f[0]+l],E[1]],[[u[1],f[0]+l],[u[1]-l,f[0]],Ie.arris],[[u[1]-l,f[0]],[u[0]+l,f[0]],v],[[u[0]+l,f[0]],[u[0],f[0]+l],Ie.arris],[[u[0],f[0]+l],[u[0],f[1]-l],E[0]],[[u[0],f[1]-l],[u[0]+l,f[1]],Ie.arris]]:[[[u[0],f[1]],[u[1],f[1]],v],[[u[1],f[1]],[u[1],f[0]],E[1]],[[u[1],f[0]],[u[0],f[0]],v],[[u[0],f[0]],[u[0],f[1]],E[0]]],A=([W,L])=>[Sa(u[1]-l,Ji(u[0]+l,W)),Sa(f[1]-l,Ji(f[0]+l,L))],C=b?[[h,h+l,1,0],[h+l,i-l,M],[i-l,i,1,1]]:[[h,i,M]];e.id=x,c(z(_,S,(f[0]+f[1])/2),()=>{for(let[W,L,H]of k)for(let[R,T,B,D]of C)e.net(B,1,(P,U)=>{let O=[W[0]+(L[0]-W[0])*P,W[1]+(L[1]-W[1])*P],X=R+(T-R)*U;(D===0&&U===0||D===1&&U===1)&&(O=A(O)),e.put(z(X,...O),X-_,O[0]-S,D===void 0?H:Ie.arris)});if(g)for(let W of[h,i])e.net(1,1,(L,H)=>e.put(z(W,u[0]+l+L*2*(w-l),f[0]+l+H*(f[1]-f[0]-2*l)),L*2*w,H*(f[1]-f[0]),Ie.end));if(g){let W=e.index.length;for(let L=W-6;L<W;L+=3){let H=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=H}}})}return{W:n,H:o,at:r,solid:c,stock:m}}function a2(e,t,n){let{a:o,y:r,w:s,tall:a}=e,c=s+n;if(!a)return Array.from({length:t+1},(h,i)=>[o+c*_r(i/t*ul),r+c*Oo(i/t*ul)]);let m=Array.from({length:t-5},(h,i)=>[o+c*_r(i/(t-6)*tn),r+.04+c*Oo(i/(t-6)*tn)]),d=r-a-n;return[...m,m.at(-1),[o-c,d],[o-c,d],[o+c,d],[o+c,d],m[0]]}function R5(e,t,n){let o=dl[t.id],{W:r,H:s,solid:a,stock:c}=f2(e,t),m=-ic,d=0;o.planks.forEach((v,E)=>{let M=E===o.planks.length-1,y=M?r:d+v,g=.0011*Oo(E*2.4+1);c("y",[.004,s],[d,y],[m-g,g],{r:n?.0058:0,id:E+1,edges:[E?Ie.dark:Ie.wood,M?Ie.wood:Ie.dark],rows:4}),d=y});for(let[v,E]of o.straps.entries()){c("a",[.046,r-.046],[E-o.ledge,E+o.ledge],[m-.03,m+.001],{r:n?.009:0,id:8+v,rows:4});let M=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],y=n?M:M.filter((g,S)=>[0,1,4,6,9,11,13].includes(S));if(e.id=20+v,a([.11,E,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(y.length-1,1,(S,w,_,p)=>{let[z,b]=y[p],k=Sa(.0042,b*.45),A=.0062-.0016*z/.23,C=n?[[-b,-.002],[-b+k,A],[0,A+(z>.176?.0036:.0012)],[b-k,A],[b,-.002]][g+_]:[_?b:-b,.005];e.put([z,E+C[0],C[1]],z,C[0],Ie.iron)})}),a([0,E,0],()=>e.turned([0,E,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Ie.iron,n?8:5)),n)for(let g of[.046,.118])a([g,E,.004],()=>e.turned([g,E,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Ie.iron,7));if(n)for(let g=0;g<5;g++){let S=.105+g*(r-.21)/4;a([S,E,m-.029],()=>e.turned([S,E,m-.029],[0,0,-1],[[0,.008],[.0046,0]],Ie.iron,6))}}let{light:h}=o,i=n?h.tall?30:28:14;for(let[v,E]of[[.001,1],[m-.001,-1]]){e.id=30+E;let M=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],y=0,g=M.map(([p])=>a2(h,i,p));a([h.a,h.y,v],()=>e.net(M.length-1,g[0].length-1,(p,z,b,k)=>{b||(y=k?y+r2(M[k][0]-M[k-1][0],M[k][1]-M[k-1][1]):0),e.put([...g[k][b],v+E*M[k][1]],p*(h.tall?1.05:.75),y,Ie.turned)}));let S=a2(h,i,.001),w=v+E*.003;a([h.a,h.y,v-E*.02],()=>{let p=e.put([h.a,h.y,w],0,0,Ie.pane),z=S.map(([b,k])=>e.put([b,k,w],b-h.a,k-h.y,Ie.pane));for(let b=1;b<z.length;b++)e.index.push(p,z[b-1],z[b])});let _=(p,z,b)=>c(p,z,[b-.0055,b+.0055],E>0?[w-.002,w+.0105]:[w-.0105,w+.002],{r:n?.003:0,id:40,kind:Ie.turned,rows:1,ends:!1});h.tall?(_("y",[h.y-h.tall,h.y+.04+h.w],h.a),_("a",[h.a-h.w,h.a+h.w],h.y+.012)):(_("y",[h.y-h.w,h.y+h.w],h.a),_("a",[h.a-h.w,h.a+h.w],h.y))}let[u,f]=o.hand;for(let[v,E]of[[.001,1],[m-.001,-1]]){e.id=50;let M=(y,g)=>1+(g<.45?(o.ring?.115:.05)*_r((o.ring?4:6)*y):0);if(a([u,f,v],()=>e.turned([u,f,v],[0,0,E],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Ie.iron,n?20:8,M)),n){let y=f-.118;a([u,y,v],()=>e.turned([u,y,v],[0,0,E],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Ie.iron,18,g=>1/r2(_r(g)/.62,Oo(g)/1.25)*1)),a([u,y,v],()=>e.turned([u,y+.006,v+E*.0046],[0,0,E],[[0,.0058],[2e-4,0]],Ie.dark,10)),a([u,y,v],()=>e.net(1,1,(g,S)=>e.put([u+(g-.5)*(.004+.004*(1-S)),y-.013+S*.018,v+E*.0048],0,0,Ie.dark)))}if(e.id=50+i2,a([u,f,v+E*.019],()=>e.turned([u,f,v+E*.019],[0,0,E],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Ie.iron,n?12:6)),o.ring){let g=n?20:10,S=Array.from({length:g+1},(w,_)=>{let p=_/g*ul+tn/2;return[u+.046*_r(p),f-.046+.006+.046*Oo(p),v+E*(.03-.012*(1-Oo(p)))]});a([u,f-.046,v+E*.03],()=>e.cord(S,w=>.0056+.0026*Oo(tn*w)**4,Ie.iron,n?6:4,null,[0,0,1]))}else{let y=n?15:6,g=Array.from({length:y+1},(S,w)=>{let _=w/y,p=Ji(0,_-.8)/.2;return[u-.15*Sa(_/.8,1)-.013*Oo(p*tn*.9),f+.01*Oo(_*tn)-.005*_-.016*(1-_r(p*tn*.9)),v+E*(.034+.01*Oo(Sa(1,_*2.2)*tn/2))]});a([u-.07,f,v+E*.04],()=>e.cord(g,S=>S<.001||S>.999?4e-4:.0118-.0052*S+.0022*Oo(tn*Sa(1,S/.8))**2,Ie.iron,n?8:5,S=>1+.16*_r(2*S),[0,0,1]))}}let l=m-.003,x=f+.064;if(c("a",[r-.315,r-.031],[x-.0085,x+.0085],[l-.0085,l],{r:n?.0022:0,id:60+c2,kind:Ie.iron,rows:2}),e.id=61,n){a([r-.315,x,m],()=>e.turned([r-.305,x,m],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Ie.iron,12));let v=r-.165;a([v,x+.012,m-.008],()=>e.cord([[v,x-.024,m+.002],[v,x-.024,m-.012],[v,x-.016,m-.0185],[v,x+.032,m-.0185],[v,x+.04,m-.012],[v,x+.04,m+.002]],.0048,Ie.iron,6,null,[1,0,0]))}}function L5(e,t,n){let o=dl[t.id],{W:r,solid:s,stock:a}=f2(e,t),c=-ic,m=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Ie.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[m-.038,m+.034],[r-.0275,r-.024],[c-.036,c-.004],{r:.001,id:71,kind:Ie.iron,rows:1}),a("y",[m-.02,m-.009],[r-.04,r-.026],[c-.03,c-.003],{r:.002,id:71,kind:Ie.iron,rows:1}),s([r-.038,m,c-.016],()=>e.cord([[r-.036,m-.014,c-.016],[r-.043,m-.008,c-.016],[r-.046,m+.006,c-.016]],h=>.0045-.0015*h,Ie.iron,5,null,[0,0,1])));let d=qa[t.id];e.shift=h=>h,bf(e,d,t.side,n)}function u2(e,t,n){let o=Xr();t(o,e,!0);let r=o.index.length;t(o,e,!1);let s=o.geometry(),a=s.index.array,c=new we(a.slice(0,r),1),m=new we(a.slice(r),1);return s.setIndex(c),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:c,far:null,on:"near",fine:[{error:n,index:m}]}}}var C5=e=>u2(e,R5,.006),B5=e=>u2(e,L5,.006),D5=`
uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorLight; uniform vec4 uDoorHand; uniform vec2 uDoorStraps; uniform vec3 uDoorPale, uDoorDeep, uDoorMoves, uDoorLamp;
varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
float drHash(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float drNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(drHash(i),drHash(i+vec2(1.,0.)),f.x),mix(drHash(i+vec2(0.,1.)),drHash(i+1.),f.x),f.y); }

vec3 drOak(vec2 g,float id,vec3 pale,vec3 deep,float fine){
  float own=drHash(vec2(id,3.7)), run=drNoise(vec2(g.x*.9+id*7.1,g.y*9.+id)), px=max(length(dFdx(vDoorP)),length(dFdy(vDoorP)));
  vec3 c=mix(deep,pale,clamp(.40+.42*(own-.3)+.55*(run-.5),0.,1.)); c*=mix(vec3(1.07,.99,.86),vec3(.95,1.,1.10),drHash(vec2(id,9.1)));
  return woodPaint(c,g,id,0.,px);
}
float drBox(vec2 p,vec2 b){ vec2 d=abs(p)-b; return length(max(d,0.))+min(max(d.x,d.y),0.); }

float drLight(vec2 p){ vec2 q=p-uDoorLight.xy; if(uDoorLight.w<.001)return length(q)-uDoorLight.z; q.y-=.04; return q.y>0.?length(q)-uDoorLight.z:drBox(q+vec2(0.,.5*(uDoorLight.w+.04)),vec2(uDoorLight.z,.5*(uDoorLight.w+.04))); }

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


vec3 drOut(vec3 P,vec3 r){
  bool rear=uDoorAt.w<0.; float ahead=max(r.z,.06), az=r.x/ahead, y=r.y/length(vec2(r.x,ahead));
  if(y>0.){
    vec3 c=mix(mix(vec3(.105,.290,.440),vec3(.040,.195,.415),smoothstep(.04,.20,y)),vec3(.016,.120,.323),smoothstep(.18,.50,y));
    float puff=1.-abs(2.*drNoise(vec2(az*13.,y*15.+3.))-1.), small=1.-abs(2.*drNoise(vec2(az*34.,y*38.))-1.);
    float heap=rear?.050+.120*exp(-pow((az+.56)/.15,2.))+.135*exp(-pow((az-.33)/.20,2.)):.075+.165*exp(-pow((az+.70)/.26,2.))+.110*exp(-pow((az-.32)/.15,2.));
    heap*=.70+.36*puff+.12*small; float in_=heap-y, k=smoothstep(-.004,.005,in_);
    vec3 body=rear?mix(vec3(.205,.165,.185),vec3(.860,.600,.420),smoothstep(.16,.62,.62*puff+.38*small-.30*smoothstep(.03,.12,in_)+.10)):mix(vec3(.205,.155,.195),vec3(.330,.250,.270),.6*puff);
    if(!rear)body=mix(body,vec3(.90,.72,.58),smoothstep(.014,.002,in_));
    c=mix(c,body,k); return mix(c,vec3(.125,.125,.205),.80*smoothstep(.022,.003,y));
  }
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

  vec3 r=normalize(-e+vec3(.004*sin(q.y*5.+own*6.),.003*sin(q.x*6.+own*9.),0.));
  vec3 day=drOut(vec3(uDoorAt.xy+p.xy,.05),r)*1.24+.022*vec3(.94,1.,1.05)*smoothstep(.10,.02,abs(look.x*.72+look.y-.2-.3*own));
  return day*mix(.62,1.,shade);
}
${Sf}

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

  float foot=1.-smoothstep(.03,.30+.22*drNoise(vec2(p.x*24.,1.)),p.y), l=dot(c,vec3(.2126,.7152,.0722));
  c=mix(c,l*vec3(1.13,1.,.78),.50*foot*outer);
  c*=1.-.40*(1.-smoothstep(.0,.075+.05*rub,p.y));
  c*=1.+.17*(1.-smoothstep(.05,.21,length((p.xy-uDoorHand.xy)*vec2(1.,.75))));
  c*=1.-.16*smoothstep(uDoorSize.y-.16,uDoorSize.y,p.y)*outer;
  float flat_=smoothstep(.6,.9,abs(n.z));
  float onBoard=outer>.5?1.:smoothstep(-.050,-.0465,p.z);
  return c*(1.-.56*flat_*onBoard*drContact(p.xy,step(.5,outer)));
}

`;function s2(e,t,n,o){let r=dl[e.id],[s,a]=l2(e),c=qa[e.id],m=(f,l,x,v)=>({value:new ft(f,l,x,v)}),d=new ut({name:n?"door "+e.id+" still":e.paint}),h={uDoorAt:m(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Ee(s,a)},uDoorLight:m(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:m(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new Ee(...r.straps)},uDoorPale:{value:new K(...r.pale)},uDoorDeep:{value:new K(...r.deep)},uDoorLamp:{value:new K(c.x,c.y,c.z)},uDoorMoves:o};d.onBeforeCompile=f=>{Object.assign(f.uniforms,h,{uWoodTile:Tt}),f.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${i2}.?0.:own<${c2}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),f.fragmentShader=Zr+lo+D5+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},d.customProgramCacheKey=()=>"the doors",t(d);let i=d.onBeforeCompile,u=d.customProgramCacheKey.bind(d);return d.onBeforeCompile=(f,l)=>{i(f,l),f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},d.customProgramCacheKey=()=>u()+"-doors",ia(d,.744,"(1.-smoothstep(.02,.20,uDoorMoves.x))"),d}function d2(e,t,n,o){let r={value:new K},s=C5(t),a=B5(t);e.geometry.dispose(),e.geometry=s.geometry,e.material=s2(t,n,!1,r);let c=new _e(a.geometry,s2(t,n,!0,r));c.name="IQ_door_"+t.id;for(let[m,d]of[[e,s.lod],[c,a.lod]])Object.assign(m.userData,{lod:d,houseWarp:!0,keepPainted:!0,basic:m.material,doorMoves:r.value,doorHardware:m!==e}),m.receiveShadow=!0;return e.userData.beside=c,o.add(c),[e,c]}var{sin:ps,cos:e0,PI:ml,max:m2,sqrt:H5}=Math,hs=2*ml;function h2(e){let t=[],n=e()*hs,o=(s,a,c)=>{let m=H5(1-a*a);t.push([m*e0(s),a,m*ps(s),c])};o(n,.9+.08*e(),.68+.13*e());let r=6+Math.floor(e()*1.99);for(let s=0;s<r;s++)o(n+(s+.7*(e()-.5))/r*hs,-.02+.32*e(),.8+.18*e());for(let s=0;s<4;s++)o(n+.6+(s+.8*(e()-.5))/4*hs,.48+.24*e(),.77+.11*e());for(let s=0;s<2;s++)o(e()*hs,.05+.8*e(),.9+.06*e());return t}function P5(e,t,n,o,r=15){let s=0,a=0,c=0;for(let[m,d,h,i]of e){let u=m2(0,(m*t+d*n+h*o)/i);s+=u**r,u>a?(c=a,a=u):u>c&&(c=u)}return[s**(-1/r),m2(0,1-(a-c)/a/.1)]}var p2=-.42;function v2(e,t,n,o,r,s){let a=(d,h,i)=>{let u=e0(h)*e0(d),f=ps(h),l=e0(h)*ps(d),[x,v]=P5(e,u,f,l),E=1+.012*ps(9*u+5*f+e[0][3]*40)*ps(7*l-8*f+e[1][3]*50);r(u*x*E,f*x*E,l*x*E,v,i)};for(let d=0;d<n;d++)for(let h=0;h<t;h++)a((h+d%2*.5)/t*hs,p2+(ml/2-p2)*d/n,d);a(0,ml/2,n);for(let d=0;d+1<n;d++)for(let h=0;h<t;h++){let i=(h+1)%t,u=o+d*t;d%2?s.push(u+h,u+t+h,u+t+i,u+h,u+t+i,u+i):s.push(u+h,u+t+h,u+i,u+i,u+t+h,u+t+i)}let c=o+(n-1)*t,m=o+n*t;for(let d=0;d<t;d++)s.push(c+d,m,c+(d+1)%t)}var x2=`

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
  vec3 c = body * mix(mix(vec3(.850, .815, .830), vec3(.960, .930, .930), small), vec3(1.12, 1.08, 1.0), lit); c *= mix(vec3(1.), vec3(.780, .790, .910), low * (1. - .5 * small)); c *= mix(vec3(1.), vec3(1.200, 1.170, 1.080), high);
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
  c = mix(c, c * mix(vec3(.66, .68, .70), vec3(.90, .90, .88), small), wet);
  float ring = .0030 * smoothstep(.46, .66, wsNoise(vec3(q.xz * 17., id))); c = mix(c, vec3(.860, .855, .800), .80 * near * step(.0004, ring) * (1. - smoothstep(ring, ring + k, abs(dry - .003))));

  float back = (1. - lit) * (1. - wet) * (1. - smoothstep(.24 * m.y - k * 3., .24 * m.y + k * 3. + .004, foot + .05 * m.y * (h - .5))); c += vec3(.075, .056, .034) * back + vec3(.018, .026, .030) * (1. - lit) * (1. - smoothstep(.0, .12, dry));

  return c * mix(.55, 1., smoothstep(-.002, mix(.016, .20 * m.y, small) + px, foot + .008 * (cloud - .5) * (1. - small)));
}
`;var{sin:t0,cos:o0,PI:W5,hypot:vs,abs:pl}=Math,nr=2*W5,to=[10,-1],Ma={near:620,far:1e3,last:88,big:96},y2=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],g2=9,N5=8;function O5(e,t){if(y2.some(([r,s,a])=>vs(e-r,t-s)<a))return 0;let n=e-Ye.centre[0],o=t-Ye.centre[1];return pl(n*Ye.axis[0]+o*Ye.axis[1])<3.4&&pl(o*Ye.axis[0]-n*Ye.axis[1])<.95?0:1}function w2(e,t,n=()=>!1,o=!1,r=null){let s=7610,a=()=>{s=s+1831565813|0;let z=Math.imul(s^s>>>15,1|s);return z=z+Math.imul(z^z>>>7,61|z)^z,((z^z>>>14)>>>0)/4294967296},c=[],m=[],d=[],h=[],i=[],u=[],f=(z,b)=>{let k=e(z,b);return k??null},l=0,x=0;function v(z,b,k,A,C=.72,W=!1,L=!1){let H=f(z,b),R=a()*.3,T=.62+.28*a(),B=.56+.34*a(),D=(l*.618034+.21)%1,P=h2(a);if(H===null||H<t-.34||H>t+.3||n(z,b,k)||!L&&!O5(z,b)||u.some(([oe,ee,re])=>vs(z-oe,b-ee)<C*(k+re)))return!1;if(u.push([z,b,k]),W)return l++,!0;let U=k>.115,O=k>.06,X=U?o?26:34:O?o?12:22:o?8:12,$=U?o?8:13:O?o?5:8:o?3:5,j=o0(A),ne=t0(A),Q=c.length/3;return v2(P,X,$,Q,(oe,ee,re,ce)=>{let ae=k*oe,te=k*T*re,F=z+j*ae-ne*te,V=b+ne*ae+j*te,N=H-(L?.3:.24)*k+k*B*(ee+R*oe*.5);c.push(F,N,V),m.push(k),d.push(D,ce),h.push(N-(f(F,V)??H))},i),l++,U&&x++,!0}let E=z=>{let b=o0(z),k=t0(z),A=12,C=12;for(;C<60;){let W=f(to[0]+b*C,to[1]+k*C);if(W===null||W<t)break;A=C,C+=.4}if(C>=60)return null;for(let W=0;W<9;W++){let L=(A+C)/2,H=f(to[0]+b*L,to[1]+k*L);H!==null&&H>=t?A=L:C=L}return[to[0]+b*A,to[1]+k*A]},M=r?[-1,1].map(z=>Math.atan2(r.z+z*3.1-to[1],r.x+1.4-to[0])):[],y=z=>M.slice(0,2).some(b=>pl(Math.atan2(t0(z-b),o0(z-b)))<.26);for(let z=0;z<g2;z++){let b=(z+.5+.62*(a()-.5))/g2*nr;(!r||!y(b))&&M.push(b)}for(let z of M){let b=E(z),k=E(z+.015);if(!b||!k)continue;let A=vs(k[0]-b[0],k[1]-b[1])||1,C=[(k[0]-b[0])/A,(k[1]-b[1])/A],W=[C[1],-C[0]],L=Math.atan2(C[1],C[0]),H=(D,P)=>[b[0]+C[0]*D+W[0]*P,b[1]+C[1]*D+W[1]*P],R=.135+.055*a(),T=a()<.5?-1:1,B=-.2+.2*a();if(v(...H(0,B),R,L+.8*(a()-.5))){v(...H(T*R*(1.34+.3*a()),B+.02+.16*a()),R*(.62+.22*a()),L+1.4*(a()-.5)),v(...H(-T*R*(1.2+.4*a()),B+.12+.18*a()),R*(.4+.2*a()),a()*nr),a()<.75&&v(...H(T*R*(1.9+.8*a()),.1+.4*a()),R*(.38+.22*a()),a()*nr),a()<.6&&v(...H(-T*R*(2.6+1.6*a()),.28+.5*a()),R*(.45+.25*a()),a()*nr);for(let D=0;D<7;D++){let P=(a()+a()+a()-1.5)*1.5;v(...H(P,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*nr,.9,o&&D%2>0)}}}let g=0;for(let[z,b,k]of u.filter(([,,A])=>A>.13))for(let A=0;A<N5;A++){let C=a()*nr,W=k*(.86+.75*a()),L=.009+.012*a(),H=z+o0(C)*W,R=b+t0(C)*W,T=a()*nr,B=l,D=o&&A%2>0;v(H,R,L,T,.3,D)&&(u.pop(),l=B,D||g++)}let S=(z,b)=>u.filter(([k,A])=>vs(z-k,b-A)<4),w=(z,b)=>S(z,b).length<13&&S(z,b).every(([k,A])=>S(k,A).length<14);for(let[z,b]of y2){let k=Math.atan2(b-to[1],z-to[0]);for(let A=0;A<6;A++){let C=A%3?1:-1,W=C*(.75+1.7*a()*a()),L=E(k+W/20),H=.026+.03*a(),R=-.16+.46*a(),T=a()*nr;if(L){let B=vs(L[0]-to[0],L[1]-to[1]),D=L[0]+(L[0]-to[0])/B*R,P=L[1]+(L[1]-to[1])/B*R;w(D,P)&&v(D,P,H,T,1.1,o&&A%2>0,!0)}}}let _=new Oe;for(let[z,b,k]of[["position",c,3],["girth",m,1],["worn",d,2],["foot",h,1]])_.setAttribute(z,new Ge(b,k));_.setIndex(i),_.computeVertexNormals();let p=new _e(_,new ut);return p.name="shore_stones",p.userData.stones=l,p.userData.boulders=x,p.userData.grit=g,p.userData.lain=u,F5(p.material,t),p}function F5(e,t){e.customProgramCacheKey=()=>"crag-dabs",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Ma.far/Ma.last).toFixed(2)}, ${(Ma.far/Ma.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Ma.near}., ${Ma.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+Jf+x2+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), mix(.62, .92, smoothstep(.05, .10, vCrag.y)))), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function xs(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,d])=>d.isInterleavedBufferAttribute||d.isInstancedBufferAttribute||d.isGLBufferAttribute||!d.array||d.count!==n))return e;let o=t.map(([,d])=>({bytes:new Uint8Array(d.array.buffer,d.array.byteOffset,d.array.byteLength),size:d.itemSize*d.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),c=[],m=(d,h)=>{for(let{bytes:i,size:u}of o)for(let f=0,l=d*u,x=h*u;f<u;f++)if(i[l+f]!==i[x+f])return!1;return!0};for(let d=0;d<n;d++){let h=2166136261;for(let{bytes:u,size:f}of o)for(let l=d*f,x=l+f;l<x;l++)h=Math.imul(h^u[l],16777619);let i=(h^h>>>15)&s;for(;r[i]>=0&&!m(d,c[r[i]]);)i=i+1&s;r[i]<0&&(r[i]=c.length,c.push(d)),a[d]=r[i]}if(c.length>n*.9)return e;for(let[d,h]of t){let i=new h.array.constructor(c.length*h.itemSize);c.forEach((u,f)=>i.set(h.array.subarray(u*h.itemSize,(u+1)*h.itemSize),f*h.itemSize)),e.setAttribute(d,new we(i,h.itemSize,h.normalized))}return e.setIndex(new we(a,1)),e}function hl(e,t){let n=new Oe;for(let[o,r]of Object.entries(e.attributes)){let s=r.itemSize,a=new r.array.constructor(t.length*3*s);t.forEach((c,m)=>a.set(r.array.subarray(c*s,(c+3)*s),m*3*s)),n.setAttribute(o,new we(a,s,r.normalized))}return n}function b2(e,t,n,o){let r=new _e(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function S2({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new K;c(),r&&m(),xs(e.geometry);function c(){let d=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),h=d.attributes.position,i=[],u=-1e9,f=1e9;for(let E=0;E<h.count;E+=3){if([0,1,2].every(g=>(a.fromBufferAttribute(h,E+g).applyMatrix4(s),xc.old(a.x,a.y,a.z))))continue;let M=0,y=0;for(let g=0;g<3;g++)a.fromBufferAttribute(h,E+g).applyMatrix4(s),M+=a.x/3,y+=a.z/3;if(!(M>1.3&&M<3.16&&y>.62&&y<1.56)){i.push(E);continue}for(let g=0;g<3;g++)a.fromBufferAttribute(h,E+g).applyMatrix4(e.matrixWorld),u=Math.max(u,a.y),f=Math.min(f,a.y)}if(u<=-1e8)return;e.geometry.dispose(),e.geometry=hl(d,i),f-=.23;let l=u-f,x=ym(n.w,l,n.d);x.applyMatrix4(new Me().makeBasis(n.x,new K(0,1,0),n.z).setPosition(n.at.x,f+l/2,n.at.z)),x.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();o(v),wm(v),b2(e,x,v,"IQ_door_step_stone")}function m(){let d=e.geometry.index?e.geometry.toNonIndexed():e.geometry,h=d.attributes.position,i=[],u=[];for(let v=0;v<h.count;v+=3){let E=0,M=0,y=0,g=1e9;for(let w=0;w<3;w++)a.fromBufferAttribute(h,v+w).applyMatrix4(s),E+=a.x/3,M+=a.y/3,y+=a.z/3,g=Math.min(g,a.y);(E>r.x[0]-.08&&E<r.x[1]+.08&&y>r.hinge[1]-.105&&y<r.hinge[1]+.035&&g>r.y[0]-.025&&M>r.y[0]+.01?u:i).push(v)}if(!u.length)return;let f=hl(d,i),l=hl(d,u);for(let v of[f,l])v.computeBoundingSphere(),v.computeBoundingBox();d!==e.geometry&&d.dispose(),e.geometry.dispose(),e.geometry=f;let x=e.material.clone();x.onBeforeCompile=e.material.onBeforeCompile,x.customProgramCacheKey=e.material.customProgramCacheKey,x.color.multiply(new Ne(...r.tint)),x.name=e.material.name+"_frame",b2(e,l,x,"IQ_rear_door_frame"),xs(l)}}function M2(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,s=[],a=new Int32Array(o.count);for(let y=0;y<o.count;y++){let g=[o.getX(y),o.getY(y),o.getZ(y)],S=g.map(w=>Math.round(w*1e4)).join();r.has(S)||(r.set(S,s.length),s.push(g)),a[y]=r.get(S)}let c=s.length,m=(y,g)=>y<g?y*c+g:g*c+y,d=new Map;for(let y=0;y<n.count;y+=3)for(let g=0;g<3;g++){let S=a[n.getX(y+g)],w=a[n.getX(y+(g+1)%3)];S!==w&&d.set(m(S,w),(d.get(m(S,w))||0)+1)}let h=[...d].filter(([,y])=>y===1).map(([y])=>[Math.floor(y/c),y%c]),i=[...new Set(h.flat())],u=new Map;for(let[y,g]of h){let S=s[y],w=s[g].map((z,b)=>z-S[b]),_=Math.hypot(...w);if(_<2*.004)continue;let p=[];for(let z of i){let b=[s[z][0]-S[0],s[z][1]-S[1],s[z][2]-S[2]],k=(b[0]*w[0]+b[1]*w[1]+b[2]*w[2])/_/_;k*_<.004||(1-k)*_<.004||Math.hypot(b[0]-k*w[0],b[1]-k*w[1],b[2]-k*w[2])<.001&&p.push(z)}p.length&&u.set(m(y,g),p)}if(!u.size)return 0;let f=[],l=[...a],x=[],v=y=>s[l[y]],E=y=>{for(let g=0;g<3;g++){let S=y[g],w=y[(g+1)%3],_=y[(g+2)%3],p=v(S),z=v(w),b=u.get(m(l[S],l[w]))||u.get(y.cut?.[g]);if(!b)continue;let k=z.map((P,U)=>P-p[U]),A=k[0]**2+k[1]**2+k[2]**2,C=P=>((s[P][0]-p[0])*k[0]+(s[P][1]-p[1])*k[1]+(s[P][2]-p[2])*k[2])/A,W=b.map(P=>[C(P),P]).filter(([P])=>P>1e-4&&P<1-1e-4).sort((P,U)=>P[0]-U[0]);if(!W.length)continue;let[L,H]=W[W.length>>1],R=o.count+f.length,T=y.cut?.[g]??m(l[S],l[w]);f.push([S,w,L]),l.push(H);let B=[S,R,_],D=[R,w,_];B.cut=[T,void 0,y.cut?.[(g+2)%3]],D.cut=[T,y.cut?.[(g+1)%3],void 0],E(B),E(D);return}x.push(y[0],y[1],y[2])};for(let y=0;y<n.count;y+=3)E([n.getX(y),n.getX(y+1),n.getX(y+2)]);let M=o.count+f.length;for(let[y,g]of Object.entries(e.attributes)){let S=g.itemSize,w=new t(new g.array.constructor(M*S),S,g.normalized);for(let _=0;_<o.count;_++)for(let p=0;p<S;p++)w.setComponent(_,p,g.getComponent(_,p));f.forEach(([_,p,z],b)=>{let k=o.count+b;for(let A=0;A<S;A++)w.setComponent(k,A,y==="position"?s[l[k]][A]:w.getComponent(_,A)*(1-z)+w.getComponent(p,A)*z)}),e.setAttribute(y,w)}return e.setIndex(new t(new(M>65535?Uint32Array:Uint16Array)(x),1)),f.length}function E2(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(h,i)=>i),s=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<n.count;h++){let i=[n.getX(h),n.getY(h),n.getZ(h)].map(u=>Math.round(u*1e3)).join();o.has(i)?r[s(h)]=s(o.get(i)):o.set(i,h)}for(let h=0;h<t.count;h+=3){let i=s(t.getX(h));r[s(t.getX(h+1))]=i,r[s(t.getX(h+2))]=i}let a=new Map;for(let h=0;h<t.count;h+=3){let i=s(t.getX(h)),u=a.get(i)||a.set(i,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(i);u.n++;for(let f=0;f<3;f++){let l=t.getX(h+f);[n.getX(l),n.getY(l),n.getZ(l)].forEach((x,v)=>{u.lo[v]=Math.min(u.lo[v],x),u.hi[v]=Math.max(u.hi[v],x)})}}let c=h=>{let i=a.get(h),[u,f,l]=i.hi.map((x,v)=>x-i.lo[v]);return i.n<=24&&u<.4&&l<.4&&u>.1&&l>.1&&f>4},m=[];for(let h=0;h<t.count;h+=3)c(s(t.getX(h)))||m.push(t.getX(h),t.getX(h+1),t.getX(h+2));let d=(t.count-m.length)/3;return d&&e.setIndex(new t.constructor(new t.array.constructor(m),1)),d}var _2={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var vl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var n0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var zr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var le={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Ea=new URLSearchParams(location.search).has("embed")&&window.parent!==window,z2=[],k2=e=>{z2.push(e)},Et=e=>{for(let t of z2)t(e);Ea&&window.parent.postMessage({isola:"v1",...e},location.origin)},$5={opening:!1};function T2(e,t,n){return new Promise(o=>{let r=null,s=!1,a=()=>{clearTimeout(c),removeEventListener("message",m),o(r)},c=setTimeout(()=>{s||a()},2500);function m(d){d.origin!==location.origin||!d.data||(d.data.isola==="ack"?(s=!0,$5.opening=!!d.data.opening):d.data.isola==="go"&&(d.data.world instanceof Blob&&(r=d.data.world),a()))}addEventListener("message",m),Et({type:"hello",glb:e,build:t,bytes:n})})}function A2(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new K),s=new Uint8Array(32),a=new K,c=new we(new Float32Array(o.count*3),3);for(let l=0;l<o.count;l++){let x=Math.round(31*o.getX(l));if(x<0||x>31)return null;o.getY(l)<.99&&(r[x].add(a.fromBufferAttribute(n,l).applyMatrix4(e.matrixWorld)),s[x]++)}if(s.some(l=>l!==8))return null;let m=new K(.006,0,.06),d=new Float32Array(32),h=new K,i=0,u=0,f=0;for(let l=0;l<r.length;l++){let x=Math.max(0,(l-2)/29),v=4*x*(1-x);r[l].multiplyScalar(1/s[l]).addScaledVector(m,bo.smoothstep(x,.9,1)),l&&(a.subVectors(r[l],r[l-1]),d[l]=d[l-1]+a.length(),a.normalize(),h.addScaledVector(a,x-u),i+=a.y*(v-f)),u=x,f=v}if(Math.abs(i)<.01)return null;for(let l=0;l<o.count;l++){let x=Math.round(31*o.getX(l));c.setXYZ(l,Math.max(0,(x-2)/29),d[x],o.getY(l))}return t.setAttribute("cord",c),{eye:r[2],sag:h.divideScalar(i),tie:m}}var R2=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,L2=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var C2="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!lo.includes(C2))throw new Error("shore-wood: the read in wood-brush.js has changed");var r0=lo.replace(C2,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:kr,cos:a0,PI:gs,abs:_o,min:gt,max:ot,hypot:ys,floor:gl,sign:j5}=Math,je=(e,t,n)=>new K(e,t,n),B2={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},K5=1,X5=2,D2=3,Y5=4,H2=5,Z5=6,P2=7,W2=8,N2=9,O2=10,Q5=11,J5=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],eg={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},_a=e=>e<=0?0:e>=12?13:e+.5,tg=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],F2=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),bs=(e,t)=>{if(e<0){let o=bs(0,t),r=bs(1,t);return o.map((s,a)=>2*s-r[a])}if(e>12){let o=bs(12,t),r=bs(11,t);return o.map((s,a)=>2*s-r[a])}if(e===0||e===12){let o=eg[e?1:-1][t];return[o[0],.0175,o[1]]}let n=J5[_o(e-6)][t];return[tg[e],n[0],n[1]]},og=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>bs(o-1,t))),Fo=(e,t)=>{let n=gt(12.99999,ot(0,t*13)),o=gt(11,ot(0,n<1.5?0:gl(n-.5))),r=_a(o),s=_a(o+1),a=s-r,c=(n-r)/a,m=og[e],d=(h,i)=>{let u=h?_a(h)-_a(h-1):1.5,f=h<12?_a(h+1)-_a(h):1.5,l=(m[h+1][i]-m[h][i])/u,x=(m[h+2][i]-m[h+1][i])/f;return(l*f+x*u)/(u+f)};return[0,1,2].map(h=>{let i=m[o+1][h],u=m[o+2][h],f=d(o,h)*a,l=d(o+1,h)*a,x=c*c,v=x*c;return(2*v-3*x+1)*i+(v-2*x+c)*f+(3*x-2*v)*u+(v-x)*l})},ng=(e,t)=>e<0?Fo(0,t).map((n,o)=>2*n-Fo(1,t)[o]):e>6?Fo(6,t).map((n,o)=>2*n-Fo(5,t)[o]):Fo(e,t),Ln=(e,t)=>{let n=gt(5,gl(t)),o=t-n,r=[-1,0,1,2].map(s=>ng(n+s,e));return[0,1,2].map(s=>F2(r[0][s],r[1][s],r[2][s],r[3][s],o))},Ss=(e,t)=>{let o=Ln(ot(0,e-.004),t),r=Ln(gt(1,e+.004),t),s=Ln(e,ot(0,t-.05)),a=Ln(e,gt(6,t+.05)),c=je(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return je(a[0]-s[0],a[2]-s[2],a[1]-s[1]).cross(c).normalize().multiplyScalar(-1)},xl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Fo(4,r)[0]<e?t=r:n=r}return(t+n)/2},Tr=.027,s0=(e,t,n=Tr)=>{let o=Ln(e,t),r=Ss(e,t);return je(o[0]-r.x*n,o[2]-r.y*n,ot(.004,o[1]-r.z*n))},ws=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Fo(6,r)[0]<e?t=r:n=r}return Fo(6,(t+n)/2)},yt={x:.48,w:.05,y:.058,t:.0175},q2=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],I2=yt.y+yt.t+.018;function G2(e=!1){let{put:t,index:n,mesh:o}=Qr(je(1,1,1),e,900),[r,s]=B2.c,[a,c]=B2.axis,m=(M,y)=>y?je(M.x*a-M.z*c,M.y,M.x*c+M.z*a):je(r+M.x*a-M.z*c,.02+M.y,s+M.x*c+M.z*a),d=(M,y,g,S,w)=>w?n.push(M,g,y,M,S,g):n.push(M,y,g,M,g,S),h=(M,y)=>M*20+y,i=(M,y,g=0)=>{let S=ot(0,gt(1,(ws(ot(-1.2,gt(1.2,M)))[2]-y)/.2)),w=y<yt.y-.01?.3*ot(0,1-ot(0,_o(_o(M)-yt.x)-yt.w)/.07):0,_=.26*ot(0,gt(1,(_o(M)-.8)/.25));return ot(.25,1-.38*S-w-_*(.4+.6*S))},u=e?26:46,f=.0062;for(let M of[1,-1])for(let y=0;y<6;y++)for(let g of[0,1]){let S=e?[0,.5,1]:[0,.33,.67,1],w=[],_=g?[...S.map(p=>[p,-Tr-f*.8*(1-p),0]),[1,-Tr-f*.8,1]]:[[0,-.001,1],[0,f-.0014,1],...S.map(p=>[p+(p?0:.02),f*(1-p),0])];for(let[p,z,b]of _){let k=[];for(let A=0;A<=u;A++){let C=A/u,W=C,L=gt(6,y+p),H=Ln(W,L),R=Ss(W,L),T=gt(1,gt(W,1-W)*14),B=g?z:z*T,D=je(H[0]+R.x*B,H[2]+R.y*B,ot(g?.003:0,H[1]+R.z*B)),P=je(0,1,0).addScaledVector(R,-R.y).normalize(),U=g?b?P.clone():R.clone().multiplyScalar(-1):b?P.clone().multiplyScalar(-1).addScaledVector(R,.35):R.clone();U.normalize(),D.z*=M,U.z*=M;let O=H[0],X=(p-.5)*2,$=ys(...Fo(y+1,W).map((j,ne)=>j-Fo(y,W)[ne]))/2;k.push(t(m(D),m(U,1),[O,X*$,b?1:0,h(g?X5:K5,y+(M<0?6:0))],[$,1,1.2,g?i(O,H[2])*(b?.62:1):b?.5:1]))}w.push(k)}for(let p=0;p+1<w.length;p++){if(!g&&p===1)continue;let z=g&&p===w.length-2?M>0:M>0!=!!g;for(let b=0;b<u;b++)d(w[p][b],w[p+1][b],w[p+1][b+1],w[p][b+1],z)}}function l(M,y,g,S,w,{r:_=.004,caps:p=[1,1],shade:z=()=>1,h:b=null}={}){let k=e?1:2,A=4*(k+1),C=[],W=[];for(let D=0;D<=y;D++)W.push(g(D/y));let L=0,H=W.map(([D,P],U)=>{let O=W[ot(0,U-1)][0],X=W[gt(y,U+1)][0],$=X.clone().sub(O).normalize(),j=P.clone().addScaledVector($,-P.dot($)).normalize();return[D,$,j,$.clone().cross(j)]}),R=W.reduce((D,P,U)=>D+(U?P[0].distanceTo(W[U-1][0]):0),0),T=(D,P)=>{let[U,O,X,$]=H[D],[j,ne]=b?b(D/y):[S,w],Q=[],oe=gt(_,j*.8,ne*.8),ee=P?oe*.45:0;for(let re=0;re<4;re++)for(let ce=0;ce<=k;ce++){let ae=(re+ce/k)*gs/2,te=[1,-1,-1,1][re],F=[1,1,-1,-1][re],V=a0(ae),N=kr(ae),q=te*(j-oe-ee)+V*oe,Y=F*(ne-oe-ee)+N*oe,ie=U.clone().addScaledVector(X,q).addScaledVector($,Y),ue=X.clone().multiplyScalar(V).addScaledVector($,N).addScaledVector(O,P*.8).normalize();Q.push(t(m(ie),m(ue,1),[L-R/2,q,Y,M],[j,ne,R/2,z(ie,ue)]))}return Q},B=gt(.0035,R/y*.3);for(let D=0;D<=y;D++)if(D&&(L+=W[D][0].distanceTo(W[D-1][0])),D===0&&p[0])C.push(T(0,-1)),H[0][0]=H[0][0].clone().addScaledVector(H[0][1],B),C.push(T(0,0));else if(D===y&&p[1]){let P=H[y][0].clone();H[y][0]=P.clone().addScaledVector(H[y][1],-B),C.push(T(y,0)),H[y][0]=P,C.push(T(y,1))}else C.push(T(D,0));for(let D=0;D+1<C.length;D++)for(let P=0;P<A;P++)d(C[D][P],C[D][(P+1)%A],C[D+1][(P+1)%A],C[D+1][P]);for(let D of[0,1])if(p[D]){let P=C[D?C.length-1:0],[U,O]=H[D?y:0],X=O.clone().multiplyScalar(D?1:-1),$=t(m(U),m(X,1),[(D?1:-1)*R/2,0,0,M],[S,w,R/2,z(U,X)]);for(let j=0;j<A;j++)D?n.push($,P[j],P[(j+1)%A]):n.push($,P[(j+1)%A],P[j])}}let x=je(0,0,1),v=je(0,1,0);{let M=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],y=M.length-1,g=_=>{let p=gt(y-1e-6,_*y),z=gl(p),b=p-z,k=C=>M[ot(0,gt(y,C))];return[0,1].map(C=>F2(k(z-1)[C],k(z)[C],k(z+1)[C],k(z+2)[C],b))},S=_=>.026+.012*ot(0,gt(1,(_o(_)-.8)/.3)),w=_=>{let p=g(ot(0,_-.01)),z=g(gt(1,_+.01)),b=ys(z[0]-p[0],z[1]-p[1]);return[-(z[1]-p[1])/b,(z[0]-p[0])/b]};l(h(P2,0),e?40:70,_=>{let p=g(_),z=w(_),b=S(p[0]);return[je(p[0]+z[0]*b,p[1]+z[1]*b,0),x]},.0175,.03,{r:.006,h:_=>[.0175+.002*ot(0,_o(_-.5)*2-.93)/.07,S(g(_)[0])]});for(let _ of[1,-1])l(h(P2,_>0?1:2),9,p=>{let z=_>0?1:0,b=p*5.9+.05,k=Ln(z,b);return[je(k[0]-_*(.04-.006*p),k[2]+.012*(1-p),0),x]},.023,.016,{r:.004,shade:p=>i(p.x,p.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((M,y)=>{let g=xl(M);l(h(D2,y),e?18:30,S=>{let w=S*2-1,_=_o(w)*5.88,p=s0(g,_,Tr+.0085);if(_<.9){let z=s0(g,.9,Tr+.0085);p.y=ot(p.y,z.y)}return p.z*=j5(w)||1,_o(w)<.02&&(p.z=0),[p,je(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:S=>i(S.x,S.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([M,y],g)=>{let S=w=>-.0585+.078*w*w+.002*kr(g*2.1);l(h(Y5,g),e?6:12,w=>{let _=(w*2-1)*y;return[je(_+.008*kr(g*3),S(_),M*(1-.1*(_/y)**2)),x]},.048,.0065,{r:.0035,shade:(w,_)=>i(w.x,w.y+.03)*(_.y<-.3?.5:1)*(1-.22*ot(0,(_o(w.z)-.2)/.06))})});for(let M of[1,-1])l(h(D2,M>0?10:11),e?10:18,y=>{let g=(y*2-1)*.74,S=xl(g),w=3,_=6;for(let z=0;z<18;z++){let b=(w+_)/2;Ln(S,b)[2]<.029?w=b:_=b}let p=s0(S,w,Tr+.021);return p.y=.029,p.z*=M,[p,v]},.0125,.0065,{r:.003,shade:y=>i(y.x,y.y)});for(let M of[1,-1]){let y=xl(M*yt.x),g=4,S=6;for(let _=0;_<18;_++){let p=(g+S)/2;Ln(y,p)[2]<yt.y?g=p:S=p}let w=s0(y,g,Tr+.004).z;l(h(W2,M>0?1:0),12,_=>[je(M*yt.x,yt.y+.003*a0((_-.5)*gs),(_*2-1)*w),je(1,0,0)],yt.w,yt.t,{r:.006,shade:(_,p)=>(p.y<-.3?.42:1)*(1-.34*ot(0,(_o(_.z)-.28)/.13))});for(let _ of[1,-1]){let p=ws(M*yt.x);l(h(W2,2+(M>0?2:0)+(_>0?1:0)),6,z=>{let b=z*gs/2,k=p[2]-yt.y-.012;return[je(M*yt.x,yt.y+yt.t+.004+k*(1-a0(b))*.92,_*(w-.004-.07*(1-kr(b))+.01*z)),je(1,0,0)]},.0095,.009,{r:.003,h:z=>[.0095,.007+.009*kr(z*gs)],shade:()=>.86})}}for(let M of[1,-1]){let y=(g,S,w)=>{let _=g,p=Fo(6,_),z=Ss(_,5.9),b=ys(z.x,z.z)||1,k=je(z.x/b,0,z.z/b);return je(p[0]+k.x*S,p[2]+w,ot(.012,p[1]+k.z*S)*M)};l(h(H2,M>0?0:1),e?30:54,g=>{let S=Ss(g,5.9),w=ys(S.x,S.z)||1;return[y(g,-.0145,.0275),je(S.x/w,.12,M*S.z/w)]},.0295,.0265,{r:.007,shade:(g,S)=>{let w=S.z*M<-.3;return S.y<-.4?.5:w?.74:1}}),l(h(Z5,M>0?0:1),e?30:54,g=>{let S=Ss(g,5.8),w=ys(S.x,S.z)||1;return[y(g,.0065,-.0165),je(0,1,0).addScaledVector(je(S.x/w,0,M*S.z/w),-.12)]},.0125,.0085,{r:.006,shade:(g,S)=>S.y<-.4?.72:1})}for(let[M,y,g]of[[1,.945,1.225],[-1,.93,1.262]]){let S=e?5:9,w=e?4:8,_=b=>ot(.003,ws(M*b)[1]-.03),p=(b,k)=>ws(M*b)[2]+.03+.008*(1-k*k),z=[];for(let b=0;b<=S;b++){let k=y+(g-y)*b/S,A=[];for(let C=0;C<=w;C++){let W=C/w*2-1,L=b===0?.035*(1-W*W):.035*(1-W*W)*(1-b/S)**2;A.push(t(m(je(M*(k+L),p(k,W),W*_(k))),m(je(0,1,.06*W).normalize(),1),[M*(k+L),W*_(k),0,h(N2,M>0?0:1)],[_(k),1,1.3,1-.3*ot(0,_o(W)-.72)/.28]))}z.push(A)}for(let b=0;b<S;b++)for(let k=0;k<w;k++)d(z[b][k],z[b][k+1],z[b+1][k+1],z[b+1][k],M<0);l(h(N2,M>0?2:3),e?6:12,b=>{let k=b*2-1;return[je(M*(y+.035*(1-k*k)),p(y,k)-.01,k*(_(y)+.006)),v]},.0125,.007,{r:.004,shade:(b,k)=>k.y<-.3?.5:.95})}for(let M of[1,-1]){let g=ws(.15),S=g[2]+.054,w=M*(g[1]-.016);l(h(H2,M>0?2:3),4,p=>[je(.15+(p-.5)*.17,S+.0045,w),x],.023,.0085,{r:.005});let _=p=>{let z=(p-.5)*1.36*gs;return je(.15+.024*kr(z)*(1+.1*_o(p-.5)*2),S+.052-.03*a0(z),w)};l(h(O2,0),e?9:16,p=>[_(p),x],.0052,.0046,{r:.0044}),l(h(O2,1),2,p=>[je(.15,S+.008+.016*p,w),x],.0064,.0064,{r:.006})}return q2.forEach(([M,y,g,S],w)=>l(h(Q5,w),e?9:22,_=>[je(M+(g-M)*_,I2+.002*kr(_*3.1),y+(S-y)*_),x],.015,.015,{r:.0145,shade:(_,p)=>p.y<-.5?.55:1,h:_=>{let p=ot(0,gt(1,(_-.7)/.13)),z=p*p*(3-2*p),b=ot(0,(_-.965)/.035);return[(.0125+.0025*gt(1,_/.08))*(1-z)+.05*z*(1-.22*b*b),.015*(1-z)+.0052*z]}})),o()}var Rn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},rg=[.17,-.92],U2=r0+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${rg.map(Rn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${Rn(yt.y+yt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${Rn(yt.w)}-abs(abs(q.x)-${Rn(yt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${Rn(I2)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${q2.map(([e,t,n,o])=>`{ float f=(q.x-(${Rn(e)}))/${Rn(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${Rn(t)})-(${Rn(o-t)})*f)); }`).join(`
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
`;var Ze={c:{value:new K(0,.02,0)},axis:{value:new Ee(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function V2(e,t={value:.02}){Ze.level=t,e.then(n=>{Ze.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let s of n.polygon)for(let a of n.polygon){let c=a[0]-s[0],m=a[1]-s[1],d=c*c+m*m;d>o&&(o=d,r=[c,m])}Ze.axis.value.set(r[0],r[1]).normalize(),Ze.ready=!0}).catch(()=>{})}var za=e=>2*Math.PI/e;function $2(e,t=Ze.level.value){Ze.heave.value=t-.02+.02*Math.sin(e*za(4.3))+.008*Math.sin(e*za(3.1)+1.3),Ze.roll.value=.021*Math.sin(e*za(4.7)+.7)+.009*Math.sin(e*za(3.3)),Ze.pitch.value=.012*Math.sin(e*za(3.9)+2)+.005*Math.sin(e*za(5)+.4)}function j2(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&A2(t),r={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=a=>{s&&s.call(e,a),Object.assign(a.uniforms,{uBoatC:Ze.c,uBoatAxis:Ze.axis,uBoatHeave:Ze.heave,uBoatRoll:Ze.roll,uBoatPitch:Ze.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(a.uniforms,{uBoatSea:Ze.level,uWoodTile:Tt,uBoatLow:Vn,uBoatNone:$n});let c=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";a.vertexShader=c+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?R2:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=c+(n?"":Jr+U2)+a.fragmentShader.replace("#include <opaque_fragment>",(o?L2:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:Cn,cos:i0,PI:ag,abs:c0,min:sg,max:ig}=Math,on=(e,t,n)=>new K(e,t,n),yl=ag*2,oo={s:[-2.735,2.7],t:.446,top:.342,thick:.058},nn={t:.335,w:.083,y:[.118,.283]},Vt={t:.372,w:.078,y:[.34,.418]},rn={r:.086,top:.876,foot:-1.25},an={r:.097,top:.868,tie:.735},wl={s:.092,t:.052,foot:-1.15},po={s:.128,w:.04,y:[.04,.116],t:.7},rr={s:-2.894,w:.146,t:.392,top:.186},X2=200,bl=150,Sl=100,cg=()=>{let e=[],[t,n]=oo.s,o=29,r=t,s=Array.from({length:o},(m,d)=>.15+.062*jn(d+3)),a=Array.from({length:o-1},(m,d)=>.007+.01*jn(d+71)),c=(n-t-a.reduce((m,d)=>m+d,0))/s.reduce((m,d)=>m+d,0);return s.forEach((m,d)=>{e.push({s:r+m*c/2,w:m*c/2,k:d}),r+=m*c+(a[d]||0)}),e};function Y2(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:s}=Qr(on(1,1,1),e,X2),[a,c]=Ye.centre,[m,d]=Ye.axis,h=on(m,0,d),i=on(-d,0,m),u=on(0,1,0),f=(y,g,S)=>on(a+m*y-d*g,S,c+d*y+m*g),l=1;for(let y of[-1,1])t(l++,f(oo.s[0]+.035,y*nn.t,(nn.y[0]+nn.y[1])/2),f(oo.s[1]-.04,y*nn.t,(nn.y[0]+nn.y[1])/2),u,(nn.y[1]-nn.y[0])/2,nn.w,{rows:14,r:.012,dark:(g,S)=>g>.02?.62:S*y>0?.8:.92});l=10;for(let{s:y,w:g,k:S}of cg()){let w=z=>jn(S*7+z)-.5,_=oo.top-oo.thick/2+.004*w(1),p=oo.t;t(l++,f(y+.006*w(2),-p+.02*w(3),_+.003*w(4)),f(y-.006*w(2),p+.02*w(5),_-.003*w(4)),h,g,oo.thick/2,{rows:9,r:.009,dark:(z,b,k,A)=>c0(k)>p-.014?.5:(c0(A)>.5?.5:1)*(b>0?.55:1)})}l=50;for(let y of[-1,1]){let g=y<0?.42:-.36,S=(Vt.y[0]+Vt.y[1])/2;for(let[w,_]of[[oo.s[0]-.012,g-.004],[g+.004,oo.s[1]+.012]]){let p=jn(l*3)-.5;t(l++,f(w,y*Vt.t+.006*p,S),f(_,y*Vt.t-.006*p,S+.003*p),i,Vt.w,(Vt.y[1]-Vt.y[0])/2,{rows:16,r:.013,dark:(b,k)=>k>.01?.66:1});let z=Math.round((_-w)/.85);for(let b=0;b<z;b++)n(f(w+(_-w)*(b+.5)/z+.05*(jn(l*5+b)-.5),y*Vt.t,Vt.y[1]-6e-4),u,l*9+b-450)}}l=60;for(let y of[-1,1])for(let g of[-1,1])t(l++,f(y*Ye.end[0],g*Ye.end[1],wl.foot),f(y*Ye.end[0],g*Ye.end[1],nn.y[0]+.004),h,wl.s,wl.t,{rows:6,r:.012,dark:(S,w,_)=>_>.52?.62:1});for(let y of[-1,1])t(l++,f(y*po.s,-po.t-.012*y,(po.y[0]+po.y[1])/2),f(y*po.s,po.t-.01*y,(po.y[0]+po.y[1])/2),h,po.w,(po.y[1]-po.y[0])/2,{rows:9,r:.01,dark:(g,S,w)=>c0(w)<.44?.52:1});let x=60;for(let y of[-1,1])for(let g of[-1,1])n(f(y*(po.s+po.w-4e-4),g*Ye.middle,.078),h.clone().multiplyScalar(y),x++);l=66,t(l++,f(oo.s[0]+.023,-.417,.112),f(oo.s[0]+.023,.417,.112),u,.171,.02,{rows:4,r:.006,dark:y=>y>.15?.5:y<-.02?.7:.88}),t(l++,f(rr.s,-rr.t,rr.top-.12),f(rr.s-.008,rr.t-.012,rr.top-.124),h,rr.w,.12,{rows:4,r:.017,wear:1.4,dark:(y,g)=>y>rr.w-.03?.56:g>.02?.74:1}),l=Sl;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((y,g)=>t(l++,f(0,y*Ye.middle,rn.foot),f(v[g][0],y*Ye.middle+v[g][1],rn.top-.02*g),h,rn.r,rn.r,{round:!0,taper:.045,rows:14,r:.014,dark:(S,w,_)=>{let p=(rn.foot+rn.top)/2+_;return p<.42&&p>.1&&w*y<0?.74:1}}));let[E,M]=Ye.mooring;t(l++,f(E,M,rn.foot),f(E-.004,M+.006,an.top),h,an.r,an.r,{round:!0,taper:.03,rows:14,r:.016,dark:(y,g,S)=>{let w=(rn.foot+an.top)/2+S;return c0(w-an.tie+.03)<.075?.66:1}});{let g=e?40:76,S=e?5:8,w=an.r*.985+.0135*.82,_=2.62,p=Math.atan2(.48-M,2.645-E),z=[],b=0,k=null,A=null;for(let L=0;L<=g;L++){let H=L/g,R=p-H*_*yl,T=on(E+i0(R)*(w+.004*Cn(H*40)),M+Cn(R)*(w+.004*Cn(H*40)),an.tie-.003-H*_*.0135*1.92+.004*Cn(R*2+1));z.push(T)}{let L=z[g],H=p-_*yl,R=on(i0(H),Cn(H),0),T=on(Cn(H),-i0(H),0);for(let B=1;B<=10;B++){let D=B/10;z.push(L.clone().addScaledVector(R,.016*Cn(D*2.4)).addScaledVector(T,.04*Cn(D*1.6)).add(on(0,0,-.19*D*(.45+.55*D))))}}let C=[];z.forEach((L,H)=>{let R=f(L.x,L.y,L.z),T=z[sg(H+1,z.length-1)],B=z[ig(H-1,0)],D=f(T.x,T.y,T.z).sub(f(B.x,B.y,B.z)).normalize(),P=on(0,0,0);A=(A||u.clone()).addScaledVector(D,-(A||u).dot(D)).normalize(),P.crossVectors(D,A),k&&(b+=R.distanceTo(k)),k=R;let U=H===z.length-1,O=H>z.length-3?1.22:1;for(let X=0;X<S;X++){let $=X/S*yl,j=A.clone().multiplyScalar(i0($)).addScaledVector(P,Cn($));C.push(o(R.clone().addScaledVector(j,.0135*(U?.55:O)),j,[b,$,0,bl],[.0135,.0135,1,H<g?.86:1]))}});for(let L=0;L+1<z.length;L++)for(let H=0;H<S;H++){let R=C[L*S+H],T=C[L*S+(H+1)%S],B=C[(L+1)*S+H],D=C[(L+1)*S+(H+1)%S];r.push(R,T,B,T,D,B)}let W=(z.length-1)*S;for(let L=1;L+1<S;L++)r.push(C[W],C[W+L+1],C[W+L])}return s()}var K2=[.04,-.92],lg=r0+`
uniform float uPierLow, uPierNone;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${K2[0]},${K2[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Vt.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Vt.t-Vt.w).toFixed(4)}+lean.y*up),${(Vt.t-Vt.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${Ye.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(rn.top-.02).toFixed(3)}-y)); if(q.y<${Ye.middle}) in_=max(in_,${rn.r}-length(a-lean*t));
  a=q-vec2(${Ye.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${an.top.toFixed(3)}-y)); if(q.y<${Ye.mooring[1]}) in_=max(in_,${an.r}+.012*step(abs(t-${(an.tie-oo.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${X2-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${bl-.5}&&id<${bl+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${Sl-.5}&&id<${Sl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
  if(at.y<${(oo.top+.012).toFixed(3)}&&at.y>${(oo.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.590,.560,.635):vec3(.560,.545,.690),vec3(1.12,1.08,.99),lit),day);
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(Vt.t-Vt.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));


  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine);

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.135:.082,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow));
  c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.085,.105,.048),vec3(.165,.190,.066),smoothstep(.50,.56,rag)),weed*.78);
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7);
  return c*shade;
}
`;function Z2(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:Tt,uPierLow:Vn,uPierNone:$n}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Cf+Jr+lg+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-brushed"}function Q2(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let a=1.538,c=.31,m=a+c,d=0;for(let h=0;h<o.count;h++){let i=o.getY(h)*s[5]+s[13];if(i>m||i<a-.002)continue;let u=o.getX(h)*s[0]+o.getZ(h)*s[8]+s[12],f=o.getX(h)*s[2]+o.getZ(h)*s[10]+s[14],l=a-t(u,f)+.045;if(!(l<=0||l>.61)){if(o.setY(h,o.getY(h)-l*(m-i)/(c*s[5])),r){let x=r.getX(h),v=r.getY(h)/(1+l/c),E=r.getZ(h),M=1/Math.max(1e-4,Math.sqrt(x*x+v*v+E*E));r.setXYZ(h,x*M,v*M,E*M)}d++}}return d&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),d}function J2(e,t,n,o,r,s){let a=e.position,c=e._root3q,m=o.elements,d=a.array,h=c.array;if(!(d instanceof Int16Array&&a.normalized&&h instanceof Int16Array))return()=>null;let i=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,u=a.offset||0,f=n.x/32767,l=n.y/32767,x=n.z/32767,v=m[0]/32767,E=m[5]/32767,M=m[10]/32767,y=r<=2.04?[2.04]:[1,4,8];function g(S,w,_,p,z,b,k){for(let A=S;A<w;A++){let C=t[A],W=t[A+1];if(C===W)continue;let L=h[C*4+3]*(8/32767);if(!L)continue;let H=m[12]+h[C*4]*v,R=m[13]+h[C*4+1]*E,T=m[14]+h[C*4+2]*M,B=(h[4*C]+32768>>11)*32+(h[4*C+2]+32768>>11),D=_[B];if(!D){D=new Float64Array(2+y.length*4);for(let Q=0;Q<D.length;Q+=2)D[Q]=1/0,D[Q+1]=-1/0;_[B]=D,D.number=p.push(D)-1}k[A-S]=D.number,z[0]=Math.min(z[0],H),z[2]=Math.min(z[2],T),b[0]=Math.max(b[0],H),b[2]=Math.max(b[2],T);let P=0,U=0,O=0,X=0,$=0,j=0;for(let Q=C*i+u,oe=W*i+u;Q<oe;Q+=i){let ee=d[Q],re=d[Q+2];P=Math.min(P,ee),U=Math.max(U,ee),O=Math.min(O,re),X=Math.max(X,re);let ce=d[Q+1];$=Math.min($,ce),j=Math.max(j,ce)}let ne=l*Math.min(1,L);D[0]=Math.min(D[0],R+$*ne),D[1]=Math.max(D[1],R+j*ne);for(let Q=0;Q<y.length;Q++){let oe=Math.min(L,y[Q]),ee=2+Q*4;D[ee]=Math.min(D[ee],H+P*f*oe),D[ee+1]=Math.max(D[ee+1],H+U*f*oe),D[ee+2]=Math.min(D[ee+2],T+O*x*oe),D[ee+3]=Math.max(D[ee+3],T+X*x*oe)}}}return(S,w)=>{let _=[],p=y.map(()=>[]),z=[1/0,0,1/0],b=[-1/0,0,-1/0],k=new Uint16Array(w-S);g(S,w,[],_,z,b,k);for(let A of _)for(let C=0;C<y.length;C++){let W=new Xe,L=2+C*4;W.min.set(A[L]-.39,A[0]-.19,A[L+2]-.39),W.max.set(A[L+1]+.39,A[1]+.02,A[L+3]+.39),p[C].push(W)}return{min:z,max:b,groups:p,knobs:s,tileOf:k}}}var ep={path_shale:.08,path_grass:.07,rod_fittings:.08},Ms=[],ka=new dn;function tp(e){return Ms.length=0,e.traverse(t=>{t.isMesh&&(ep[t.name]||t.userData.within)&&Ms.push(t)}),Ms}function Ml(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),ka.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(ka.center.x-t.x,ka.center.z-t.z)-ka.radius>e.userData.within:ka.center.distanceTo(t)-ka.radius>ep[e.name]*n}function op(e,t,n,o=()=>null,r=()=>[],s=null,a=()=>null,c=()=>null){let m=new Me,d=new Pt,h=[],i=new Me,u=new Pt,f=new K,l=new Ee,x=0,v=[];function E(p,z,b,k){let A=v[x-1]||={at:new Me().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return z&&A.look&&A.at.equals(p)&&A.block===b&&A.bank===k&&(!b||b.solid)||(A.n++,A.at.copy(p),A.look=z,A.block=b,A.bank=k),A.n}let M=hi(new Me);function y(){for(;h.length;)h.pop().isolaOccluded=!1}function g(p,z=!1){if(s)for(let b of s.bodies)b.mesh.isolaRanges=!z&&p>0&&b.shown?.[p-1]||null;for(let b of t)b.mesh.isolaRanges=p>0&&b.runs?.[p-1]?.live?b.runs[p-1]:null}let S=e.onBeforeRender,w=e.onAfterShadows,_=e.onAfterRender;return e.onBeforeRender=function(p,z,b){S.apply(this,arguments),x++;let k=n.bladeView!==!1&&!n.lodRangeOff&&b.isPerspectiveCamera&&!b.isArrayCamera;k&&d.setFromProjectionMatrix(m.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse));let A=k&&n.houseHides!==!1?o(b):null,C=k&&n.bankHides!==!1?c(b):null,W=C?A?{hides:T=>C.hides(T)||A.hides(T)}:C:A,L=k&&s?a(b):null,H=E(m,k,A,C);for(let T of t){let{mesh:B,c:D,width:P}=T;if(!D.cells)continue;let U=(T.runs||=[])[x-1]||={starts:new Int32Array(D.cells.first.length),counts:new Int32Array(D.cells.first.length),count:0,live:!1};if(U.live=!n.lodRangeOff,!U.live||!B.visible||B.isolaOccluded)continue;let O=D.cells.groups[P];(U.sight!==H||U.boxes!==O||U.culled!==B.frustumCulled||!fu(U.pass,T.pass))&&(uu(T,O,k&&B.frustumCulled?d:null,B.frustumCulled?W:null,U),U.sight=H,U.boxes=O,U.culled=B.frustumCulled,U.pass=T.pass),!U.count&&k&&B.frustumCulled&&(B.isolaOccluded=!0,h.push(B))}let R=null;if(s)for(let T of s.bodies){let{mesh:B}=T,D=T.shown||=[];k&&T.frame&&T.frame!==R&&(R=T.frame,u.setFromProjectionMatrix(i.copy(T.frame).invert().premultiply(m)),p?.getDrawingBufferSize&&n.roomLevels!==!1?(f.setFromMatrixPosition(b.matrixWorld).applyMatrix4(T.frame),f.grain=mu.px/(.5*b.projectionMatrix.elements[5]*p.getDrawingBufferSize(l).y)):f.grain=0),k&&B.userData.early&&B.visible&&B.onBeforeRender(p,z,b);let P=k&&n.bodyRuns!==!1&&B.visible&&!B.isolaOccluded?s.pass(T,x-1,T.frame?u:d,T.indoors?L:T.house&&A?.solid?n.houseSelf===!1?null:A.self||null:A,T.frame?f:null,L||A&&!A.solid?0:H):null;D[x-1]=P,P&&!P.count&&(B.isolaOccluded=!0,h.push(B))}if(k&&Ms.length&&p?.getDrawingBufferSize&&n.faint!==!1){f.setFromMatrixPosition(b.matrixWorld);let T=.5*Math.abs(b.projectionMatrix.elements[5])*(p.getRenderTarget()?.height||p.getDrawingBufferSize(l).y);for(let B of Ms)B.visible&&!B.isolaOccluded&&Ml(B,f,T)&&(B.isolaOccluded=!0,h.push(B))}if(A?.solid)for(let{mesh:T,drift:B}of r())T.visible&&!T.isolaOccluded&&T.geometry.boundingBox&&A.hides(M.local(T,B))&&(T.isolaOccluded=!0,h.push(T));g(x,!0)},e.onAfterShadows=function(){y(),g(x),w&&w.apply(this,arguments)},e.onAfterRender=function(){_&&_.apply(this,arguments),x=Math.max(0,x-1),g(x)},()=>{y(),x=0,g(0)}}var fg=e=>e!==0&&(e&1)===0,np=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,rp=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function ap(e,t,n,o,r,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*s.y-r;if(!(a>.05&&a<.8))return 0;for(let c=t;c<t+2;c++)e.setY(c,e.getY(c)-(a+.02)/s.y);return a}function sp(e,t,n,o,r){let s=1/0,a=-1/0;for(let m=t;m<t+n;m++){let d=e.getY(m);d<s&&(s=d),d>a&&(a=d)}let c=o+s*r;return c>.03&&c<1&&(a-s)*r>.02?c+.02:0}function ip(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let s=1/0,a=-1/0;for(let c=t;c<t+n;c++){let m=e.getY(c);m<s&&(s=m),m>a&&(a=m)}if(o+s*r>.06||(a-s)*r<.02)return 0;for(let c=t;c<t+n;c++)e.setY(c,e.getY(c)+o/r);return o}function cp(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let s=3*(t[r]+n[r]-2),a=s+3,c=s-6,m=s-3,d=0,h=0;for(let u=0;u<3;u++){let f=e[s+u]+e[a+u]-e[c+u]-e[m+u],l=e[a+u]-e[s+u];d+=f*f/4,h+=l*l}let i=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(d)));for(let u=0;u<3;u++){let f=(e[s+u]+e[a+u])/2,l=f+i*(f-(e[c+u]+e[m+u])/2),x=.03*(e[a+u]-e[s+u]);e[s+u]=o(l-x),e[a+u]=o(l+x)}}}var ug=.27,dg=.23,El=.22;function lp(e,t,n,o){let r=0,s=[0,0,0,0];for(let a=n;a<o;){if(!fg(t[a*4+3])){a++;continue}let c=a*3;a+=8;let m=0,d=0,h=!1,i=0,u=0,f=0,l=0,x=0,v=0;for(let S=0;S<4;S++){let w=c+S*6,_=e[w+3]-e[w],p=e[w+4]-e[w+1],z=e[w+5]-e[w+2],b=(e[w]+e[w+3])/2,k=(e[w+1]+e[w+4])/2,A=(e[w+2]+e[w+5])/2;s[S]=Math.sqrt(_*_+p*p+z*z),s[S]>d&&(d=s[S]),S&&(m+=Math.sqrt((b-l)**2+(k-x)**2+(A-v)**2),_*i+p*u+z*f<0&&(h=!0)),i=_,u=p,f=z,l=b,x=k,v=A}if(!m||!h&&d<=ug*m&&s[3]<=El*1.6*d)continue;r++;let E=Math.min(1,dg*m/d),M=0,y=0,g=0;for(let S=0;S<4;S++){let w=c+S*6,_=(e[w+3]-e[w])*M+(e[w+4]-e[w+1])*y+(e[w+5]-e[w+2])*g<0?-1:1,p=_*.5*E*(S===3&&s[3]>El*d?El*d/s[3]:1);for(let z=0;z<3;z++){let b=(e[w+z]+e[w+z+3])/2,k=p*(e[w+z+3]-e[w+z]);e[w+z]=Math.round(b-k),e[w+z+3]=Math.round(b+k)}M=e[w+3]-e[w],y=e[w+4]-e[w+1],g=e[w+5]-e[w+2]}}return r}async function fp(e,t,n,o){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),a=0;for(let c=0;c<e.count;c++){c&&!(c&16383)&&await o();let m=e.getX(c);r[c+1]=r[c]+m,s[c]=Math.round(t.getX(c)*65535),(!n||s[c]<32768||s[c]===65535)&&(a+=m)}return{fileStart:r,bph:s,capacity:a}}async function up(e,t,n,o,r=!1){let s=e.position,a=e.color,c=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!a?.normalized||!c?.normalized||s.itemSize!==3||a.itemSize!==3||c.itemSize!==4||s.data?.stride!==4||a.data?.stride!==4||s.offset||a.offset||c.isInterleavedBufferAttribute||s.count!==a.count||s.count!==c.count||!(s.array instanceof Int16Array&&a.array instanceof Uint8Array&&c.array instanceof Uint8Array))return null;let m=s.array,d=a.array,h=c.array,i=t.length-1,u=t[i],f=r||u===s.count,l=f?m:new Int16Array(3*u),x=f?d:new Uint8Array(4*u);function v(E,M){let y=3*t[E],g=4*t[E];for(let S=E;S<M;S++){let w=4*t[S+1];for(let _=4*n[S];g<w;_+=4)l[y++]=m[_],l[y++]=m[_+1],l[y++]=m[_+2],x[g++]=d[_],x[g++]=d[_+1],x[g++]=d[_+2],x[g++]=h[_]}}for(let E=0;E<i;E+=8192)E&&await o(),v(E,Math.min(E+8192,i));return{position:new we(l.subarray(0,3*u),3,!0),paint(E,M,y){let g=new tf(x.subarray(4*M,4*y),4);E.setAttribute("color",new Fa(g,3,0,!0)),E.setAttribute("_height4",new Fa(g,1,3,!0))}}}var mg=2.823529411764706,pg=2,hg=130,_l=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function dp(e,t,n=0,o=65536){let{nb:r,cnt:s,pat:a,root:c,phase:m,pos:d,hf:h,col:i}=e,u=new Uint32Array(r+1),f=new Map,l=new Map;for(let S=0;S<r;S++)u[S+1]=u[S]+s[S];let x=S=>a[S]*16+s[S],v=(S,w)=>(S+512)*1024+w+512,E=S=>[c[S*3]*1,c[S*3+2]*.68];for(let S=0;S<r;S++)if(m[S]<t){let[w,_]=E(S),p=v(Math.floor(w/256),Math.floor(_/256)),z=f.get(p);z||f.set(p,z=[]),z.push(S),z=l.get(x(S)),z||l.set(x(S),z=[]),z.push(S)}let M=new Float32Array(r);for(let S=0;S<r;S++)if(m[S]<t){let w=255;for(let _=u[S];_<u[S+1];_++)w=Math.min(w,h[_*4]);M[S]=w*mg}let y=(S,w,_)=>{let p=c[S*3+1]*.033,z=Math.floor(w/256),b=Math.floor(_/256),k=0,A=0;for(let C=z-1;C<=z+1;C++)for(let W=b-1;W<=b+1;W++)for(let L of f.get(v(C,W))||[]){if(M[L]>600)continue;let H=c[L*3]*1-w,R=c[L*3+2]*.68-_,T=1/(H*H+R*R+900);k+=T*(c[L*3+1]*.033-M[L]),A+=T}return A?p-k/A:0},g=0;for(let S=0;S<r;S++){if(m[S]<t||m[S]>=o)continue;let[w,_]=E(S),p=_l(n+S),z=_l(n+S+1540483477),b=p*6.283185307179586,k=380+380*z,A=w+k*Math.cos(b),C=_+k*Math.sin(b),W=x(S),L=-1,H=1/0,R=Math.floor(A/256),T=Math.floor(C/256),B=y(S,w,_);if(B>hg)continue;for(let j=0;j<=3&&(j-1)*256<H;j++)for(let ne=R-j;ne<=R+j;ne++)for(let Q=T-j;Q<=T+j;Q++)if(Math.max(Math.abs(ne-R),Math.abs(Q-T))===j)for(let oe of f.get(v(ne,Q))||[]){if(x(oe)!==W)continue;let ee=Math.hypot(c[oe*3]*1-A,c[oe*3+2]*.68-C)+pg*Math.abs(M[oe]-B);ee<H&&(H=ee,L=oe)}if(L<0){let j=l.get(W);if(!j)continue;L=j[Math.floor(z*j.length)]}let D=(_l(n+S+461845907)-.5)*.9,P=Math.cos(D),U=Math.sin(D),O=u[S]*4,X=u[L]*4,$=s[S]*4;for(let j=0;j<$;j+=4){let ne=d[X+j],Q=d[X+j+2];d[O+j]=Math.round(P*ne+U*Q),d[O+j+1]=d[X+j+1],d[O+j+2]=Math.round(P*Q-U*ne),h[O+j]=h[X+j],i[O+j]=i[X+j],i[O+j+1]=i[X+j+1],i[O+j+2]=i[X+j+2]}g++}return g}var Al="ISOLA_meadow_codec",vg=843271497,kl=11,l0=1<<kl,mp=1<<23,f0=64,Tl=f0+88,xg=0,gg=1,yg=11,wg=12,bg=13,Sg=14,Mg=24,xp=32,gp=xp+128,yp=gp+64,wp=yp+48,pp=wp+8;var hp=e=>e>>>1^-(e&1),Eg=255/720,bp=8192,h0=32768,_g=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function u0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function m0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function d0(e,t,n,o,r){let s=m0(e,t,n,r),a=n-.5-s*o,c=n+.5-s*o,m=a>e[t]?a:e[t],d=c<e[t+1]?c:e[t+1];return m<d?(e[t]=m,e[t+1]=d,!0):(e[t]=a,e[t+1]=c,!1)}var zg=(e,t)=>e>>t&1&&e>>t+1===0;function zl(e,t,n,o,r,s,a){let c=new Float64Array(2),m=!1;for(let d=0;d<n;d++){if(zg(a,d))continue;if(!m){u0(c,0,e[(t+d)*4+o]),m=!0;continue}let h=e[(t+d)*4+o],i=m0(c,0,h,s),u=Math.round(i*r+c[0]),f=Math.round(i*r+c[1]);if(h!==u&&(h!==f||f===u)||!d0(c,0,h,r,s))return 0}return 1}function kg(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let r=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(r|=1<<s);return r}function Tg(e,t,n,o){let{nb:r,cnt:s,pat:a,root:c}=n,m=0,d=0,h=0;for(let u=0;u<r;u++){if(o.upTo&&n.phase[u]>=o.upTo)continue;let f=s[u]=e.res(xg,8,s[u]);a[u]=e.res(gg+(f<9?f:9),0,a[u]),m=c[u*3]=e.res(yg,m,c[u*3]),d=c[u*3+1]=e.res(wg,d,c[u*3+1]),h=c[u*3+2]=e.res(bg,h,c[u*3+2])}let i=new Uint32Array(r+1);for(let u=0;u<r;u++)i[u+1]=i[u]+s[u];vp(e,n,o,i,!0),t&&vp(t,n,o,i,!1)}function vp(e,t,n,o,r){let{nb:s,cnt:a,pat:c,phase:m,pos:d,hf:h,col:i}=t,u=e.enc,f=n.w,l=n.cw,x=n.cs,v=[n.step[0],n.step[2],n.step[1]],E=v.map(b=>1/b),M=new Float64Array(24),y=new Float64Array(32),g=new Float64Array(6),S=new Float64Array(3),w=[];for(let b of Object.keys(f)){let k=new Float64Array(256);f[b].forEach((A,C)=>{A&&A.forEach((W,L)=>W.forEach((H,R)=>{k[(C*4+L)*8+R]=H}))}),w[b]=k}let _=128,p=128,z=128;for(let b=0;b<s;b++){if(m[b]<bp!==r)continue;let k=o[b],A=a[b],C=c[b],W=C===0&&A===8?0:1,L=w[C],H=l[C],R=e.res(Sg+(A<9?A:9),3,u?kg(h,k,A):0),T=e.res(Mg+W,5,u?zl(d,k,A,0,v[0],E[0],R)|zl(d,k,A,1,v[1],E[1],R)<<1|zl(d,k,A,2,v[2],E[2],R)<<2:0),B=0,D=0,P=0,U=!1;for(let $=0;$<A;$++){let j=(k+$)*4,ne=R>>$&1,Q=ne&&R>>$+1===0,oe=xp+(W*8+($<7?$:7))*8;if(Q)d[j]=e.res(oe+6,-B,d[j]),d[j+2]=e.res(oe+6,-P,d[j+2]),d[j+1]=e.res(oe+6,-D,d[j+1]);else{if($===0)S[0]=0,S[1]=0,S[2]=0;else if(L){let ae=M[0],te=M[1],F=M[2],V=$*32;for(let N=1;N<$;N++){let q=y[N*4],Y=y[N*4+1],ie=y[N*4+2],ue=L[V+N-1],pe=L[V+8+N-1];ae+=ue*q-pe*ie,F+=ue*ie+pe*q,te+=L[V+16+N-1]*Y+L[V+24+N-1]*y[N*4+3]}S[0]=ae,S[1]=te,S[2]=F}else S[0]=M[($-1)*3],S[1]=M[($-1)*3+1],S[2]=M[($-1)*3+2];for(let ae=0;ae<3;ae++){let te=j+ae;if(U&&T>>ae&1){let F=v[ae],V=e.res(oe+3+ae,m0(g,ae*2,S[ae],E[ae]),u?m0(g,ae*2,d[te],E[ae]):0),N=V*F+g[ae*2],q=V*F+g[ae*2+1],Y=Math.round(N),ie=Math.round(q);if(Y===ie)d[te]=Y;else{let ue=(Y+.5-N)/(q-N),pe=ue<0?0:ue>=1?7:Math.floor(ue*8);d[te]=Y+e.res(wp+pe,0,d[te]-Y)}}else d[te]=e.res(oe+ae,Math.round(S[ae]),d[te])}}let ee=d[j],re=d[j+1],ce=d[j+2];if(M[$*3]=ee,M[$*3+1]=re,M[$*3+2]=ce,$){let ae=ee-M[0],te=ce-M[2];y[$*4]=ae,y[$*4+1]=re-M[1],y[$*4+2]=te,y[$*4+3]=Math.sqrt(ae*ae+te*te)}ne&&(B+=ee,D+=re,P+=ce),!Q&&(U?(T&1&&d0(g,0,ee,v[0],E[0]),T&2&&d0(g,2,re,v[1],E[1]),T&4&&d0(g,4,ce,v[2],E[2])):(u0(g,0,ee),u0(g,2,re),u0(g,4,ce),U=!0))}let O=-1;for(let $=0;$<A;$++){let j=(k+$)*4,ne=R>>$&1,Q=gp+(W*8+($<7?$:7))*4,oe;if(ne&&O>=0)oe=e.res(Q,O,h[j]);else{let ee=-1,re=-1;for(let ae=$-1;ae>=0;ae--){let te=h[(k+ae)*4];if(te>0&&te<255){ee=ae;break}re<0&&(re=ae)}let ce=ee>=0?1:2;if(ee<0&&(ee=re),ee>=0){let ae=Math.round(h[(k+ee)*4]+Eg*(M[$*3+1]-M[ee*3+1]));ae=ae<0?0:ae>255?255:ae,oe=e.res(Q+ce,ae,h[j])}else oe=e.res(Q+3,0,h[j])}h[j]=oe,ne&&O<0&&(O=oe)}let X=k*4;for(let $=0;$<A;$++){let j=(k+$)*4,ne=W*8+($<7?$:7),Q=yp+ne*3,oe=H&&H[$],ee,re,ce;if($===0)ee=p,re=_,ce=z;else if(oe){let q=i[X],Y=i[X+1],ie=i[X+2],ue=oe[0],pe=oe[1],Z=oe[2];re=q+ue[$-1],ee=Y+pe[$-1],ce=ie+Z[$-1];for(let se=1;se<$;se++){let de=X+se*4;re+=ue[se-1]*(i[de]-q),ee+=pe[se-1]*(i[de+1]-Y),ce+=Z[se-1]*(i[de+2]-ie)}}else re=i[j-4],ee=i[j-3],ce=i[j-2];let ae=e.res(Q+1,Math.round(ee),i[j+1]),te=ae-ee,F=x[ne],V=e.res(Q,Math.round(re+F[0]*te),i[j]),N=e.res(Q+2,Math.round(ce+F[1]*te),i[j+2]);i[j]=V,i[j+1]=ae,i[j+2]=N,$===0&&(_=V,p=ae,z=N)}}}function Sp(e){let t=0,n=()=>{let a=0,c=0,m;do m=e[t++],a+=(m&127)*2**c,c+=7;while(m&128);return a},o=new Uint32Array(pp*Tl),r=new Uint8Array(pp*l0),s=n();for(let a=0;a<s;a++){let c=n(),m=n(),d=0,h=0;for(let i=0;i<m;i++){d+=n();let u=n();o[c*Tl+d]=u|h<<16,r.fill(d,c*l0+h,c*l0+h+u),h+=u}}return{fc:o,lut:r}}var p0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&l0-1,s=this.lut[t<<kl|r],a=this.fc[t*Tl+s];if(o=(a&65535)*(o>>>kl)+r-(a>>>16),o<mp){let d=this.buf;do o=(o<<8|d[this.p++])>>>0;while(o<mp)}if(this.x=o,s<f0)return n+hp(s);let c=s-f0,m=c>>2;return n+hp(((4|c&3)<<m|this.raw(m))+f0-4)}};function Mp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==vg)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function Ag(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Ep(e,t,n,o,r,s=!1){let a=Ag(n.nb,n.nv);for(let c=0;c<n.nb;c++)a.phase[c]=_g(n.b0+c);return Tg(new p0(e,o.rans,o.bits),r?new p0(e,r.rans,r.bits):null,a,t),s&&!r&&dp(a,bp,n.b0,s===!0?65536:s),Rg(a)}var _p={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Rg(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],s[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:s.buffer}}function Rl(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,a={rans:r.subarray(s,s+o.aRans),bits:r.subarray(s+o.aRans,s+o.aRans+o.aBits)},c=null;if(n){let m=n instanceof Uint8Array?n:new Uint8Array(n);c={rans:m.subarray(o.b,o.b+o.bRans),bits:m.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:c}}function Ll(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function zp({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:s,groundY:a,ground:c,footprint:m,half:d,maxWidth:h,knobs:i,rootQuant:u,windify:f,breathe:l,expanded:x}){let v=e.geometry,E=o.geometry||o.children[0]?.geometry,M=v.userData||{};Et({type:"stage",stage:"expanding"});let y=M.patterns||[],g={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},S=!!v.attributes.color,w=g.root.count,_=v.attributes.position.count,p=performance.now();o.updateWorldMatrix(!0,!1);let z=(o.geometry?o:o.children[0]).matrixWorld,b=new K,k=Uint16Array.from({length:w},(Z,se)=>g.pat.getX(se)),A=y.map(Z=>Z.join()===pi),C=y.map(Z=>Z.length/3),W=y.map(Z=>Z.join()===pi?au:Z),L=ou(v,e.scale,s,c,m),H=d,{fileStart:R,bph:T,capacity:B}=await fp(g.cnt,g.ph,H,l),D=new Int16Array(B*4),P=S?null:new Uint8Array(B*3),U=new Uint16Array(B),O=0,X=y.map(Z=>rp(Math.max(...Z)+1,Z,pi)),$=[],j=[],ne=new Uint32Array(w+1),Q=new Float32Array(w*3);for(let Z=0;Z<w;Z++){(Z&16383)===0&&Z&&await l({type:"stage",stage:"expanding",frac:.6*Z/w});let se=Math.round(g.root.getX(Z)*32767),de=Math.round(g.root.getY(Z)*32767),xe=Math.round(g.root.getZ(Z)*32767);b.set(se,de,xe).divideScalar(32767).applyMatrix4(z),Q[Z*3]=b.x,Q[Z*3+1]=b.y,Q[Z*3+2]=b.z;let ve=R[Z+1]-R[Z],Re=T[Z];if(ne[Z]=O,T[Z]=Re===65535?0:Re,H&&T[Z]>=h0)continue;let ke=L(b.x,b.y,b.z,R[Z],ve,T[Z]/65535),Ce=ke?ve:H?0:ve&1;if(!Ce)continue;let Le=ke?eu(b.x,b.y,b.z,s,a,v.attributes.position,R[Z],e.scale):0;ke&&!X[k[Z]]&&(Le-=sp(v.attributes.position,R[Z],ve,b.y+Le-a(b.x,b.z),e.scale.y)),ke&&X[k[Z]]&&($.push(O),j.push(ve),ap(v.attributes.position,R[Z],ve,b.y,a(b.x,b.z),e.scale)),ke&&(Le-=ip(v.attributes.position,R[Z],ve,b.y+Le-a(b.x,b.z),e.scale.y));let Pe=de+Math.round(Le*(32767/z.elements[5])),mt=np(ke,ve===8&&A[k[Z]]);for(let rt=0;rt<Ce;rt++){let et=(O+rt)*4;D[et]=se,D[et+1]=Pe,D[et+2]=xe,D[et+3]=mt,U[O+rt]=Re}if(P){let rt=Math.round(g.col.getX(Z)*255),et=Math.round(g.col.getY(Z)*255),ao=Math.round(g.col.getZ(Z)*255);for(let Ot=0;Ot<Ce;Ot++)P[(O+Ot)*3]=rt,P[(O+Ot)*3+1]=et,P[(O+Ot)*3+2]=ao}O+=Ce}ne[w]=O,R[w]!==_&&console.warn("meadow repack: vertex count mismatch",R[w],_);let oe=Z=>ne[Z+1]>ne[Z]&&D[ne[Z]*4+3]!==0;{let Z=new K,se=new bt,de=new K;z.decompose(Z,se,de),Math.abs(se.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),u.c.value.copy(Z),u.h.value.copy(de)}v.attributes._height&&!v.attributes._height4&&(v.setAttribute("_height4",v.attributes._height),v.deleteAttribute("_height"));let ee={},re=Z=>{let se=Z.isInterleavedBufferAttribute?Z.data.array:Z.array,de=Z.itemSize,xe=Z.isInterleavedBufferAttribute?Z.data.stride:de,ve=Z.isInterleavedBufferAttribute?Z.offset:0,Re=new se.constructor(O*de);for(let ke=0;ke<w;ke++){let Ce=ne[ke+1]-ne[ke];if(!Ce)continue;let Le=ne[ke]*de,Pe=R[ke]*xe+ve;for(let mt=0;mt<Ce;mt++,Le+=de,Pe+=xe)for(let rt=0;rt<de;rt++)Re[Le+rt]=se[Pe+rt]}return new we(Re,de,Z.normalized)},ce=await up(v.attributes,ne,R,l,!H);if(ce){ee.position=ce.position,cp(ce.position.array,$,j);for(let Z=0;Z<w;Z+=32768)lp(ce.position.array,D,ne[Z],ne[Math.min(w,Z+32768)]),await l()}else for(let[Z,se]of Object.entries(v.attributes))ee[Z]=O<_?re(se):se;H&&await l(),ee._root3q=new we(D.subarray(0,O*4),4,!0),ee._phase=new we(U.subarray(0,O),1,!0),P&&(ee.color=new we(P.subarray(0,O*3),3,!0));let ae=(Z,se,de)=>Z.isInterleavedBufferAttribute?new Fa(Z.data,Z.itemSize,Z.offset+se*Z.data.stride,Z.normalized):new we(Z.array.subarray(se*Z.itemSize,de*Z.itemSize),Z.itemSize,Z.normalized),te=E.userData||{},F=J2(ee,ne,e.scale,z,h,i),V=te.bladeChunks&&te.bladeChunks.length?te.bladeChunks:[{bladeStart:0,bladeCount:w}],N=(Z,se)=>b.set(Z[se],Z[se+1],Z[se+2]).divideScalar(32767).applyMatrix4(z).toArray().map(Math.fround),q=(Z,se,de)=>{if(!Z.runs)return Y(se,de);let xe=Math.ceil(Z.bladeCount/4),ve=Z.runs.slice(Math.floor((se-Z.bladeStart)/xe),Math.ceil((de-Z.bladeStart)/xe)),Re=ve.map(Ce=>N(Ce,0)),ke=ve.map(Ce=>N(Ce,3));return{min:[0,1,2].map(Ce=>Math.min(...Re.map(Le=>Le[Ce]))),max:[0,1,2].map(Ce=>Math.max(...ke.map(Le=>Le[Ce])))}};function Y(Z,se){let de=1/0,xe=1/0,ve=1/0,Re=-1/0,ke=-1/0,Ce=-1/0;for(let Le=Z*3;Le<se*3;Le+=3){let Pe=Q[Le],mt=Q[Le+1],rt=Q[Le+2];de=Math.min(de,Pe),xe=Math.min(xe,mt),ve=Math.min(ve,rt),Re=Math.max(Re,Pe),ke=Math.max(ke,mt),Ce=Math.max(Ce,rt)}return{min:[de,xe,ve],max:[Re,ke,Ce]}}let ie=[];for(let Z=0;Z<V.length;Z++){let se=V[Z],de=se.bladeStart+se.bladeCount,{min:xe,max:ve}=q(se,se.bladeStart,de),Re=se.max?[0,1,2].map(Pe=>Math.max(se.max[Pe]-ve[Pe],xe[Pe]-se.min[Pe],0)):[1,1,1],ke=Math.ceil(se.bladeCount/4),Ce=H?ne:R,Le=se.bladeStart;for(;Le<de;){let Pe=Le,mt=0;for(;Pe<de&&Pe-Le<ke;){let I=Ce[Pe+1]-Ce[Pe];if(mt+I>65535)break;mt+=I,Pe++}Pe===Le&&(Pe=Le+1);let rt=1048576,et=F(Le,Pe),{tileOf:ao}=et,Ot=new Float64Array(Pe-Le),Ft=0,yo=0,ln=0;for(let I=Le;I<Pe;I++)oe(I)&&(Ot[Ft++]=(ao[I-Le]*65536+T[I])*rt+(I-Le),yo+=C[k[I]]||0,ln+=W[k[I]]?.length||0);Ot.subarray(0,Ft).sort();let fn=new Uint16Array(yo*3+ln),Fr=new Float32Array(Ft),In=new Uint32Array(Ft),qr=new Uint32Array(Ft),Qt=yo*3,Ha=ne[Le],Pa=ne[Pe],Wa=0,$s=0,js=Qt;et.first=new Uint32Array(et.groups[0].length+1).fill(Ft),delete et.tileOf;for(let I=0;I<Ft;I++){let J=Le+Ot[I]%rt,fe=T[J];for(;$s<=ao[J-Le];)et.first[$s++]=I;let me=y[k[J]],Se=ne[J]-Ha;for(let De=0;De<me.length;De++)fn[Wa++]=Se+me[De];Fr[I]=Math.fround(fe/65535),In[I]=Wa;let Be=W[k[J]];for(let De=0;De<Be.length;De++)fn[js++]=Se+Be[De];qr[I]=js}let{min:Ks,max:G}=q(se,Le,Pe);for(let I=0;I<3;I++)Ks[I]-=Re[I],G[I]+=Re[I];ie.push({vA:Ha,vB:Pa,index:fn,min:Ks,max:G,lodR1:Fr,lodEnd:In,slimEnd:qr,whole:Qt,cells:et}),Le=Pe}await l({type:"stage",stage:"expanding",frac:.6+.4*(Z+1)/V.length})}o.removeFromParent(),E.dispose(),x(),console.info(`meadow repack: ${w} blades, ${O+" of "+_+(H?" verts (phone: half the blades)":" verts")}, ${y.length} patterns, ${ie.length} sub-chunks (uint16) expanded in ${(performance.now()-p).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let ue=new K;e.matrixWorld.decompose(new K,new bt,ue),t.vertexColors=!0,t.needsUpdate=!0,f(t,"blade",!0,ue.toArray(),!0,!0,!0);let pe=[];ie.forEach((Z,se)=>{let de=new Oe;for(let[Re,ke]of Object.entries(ee))de.setAttribute(Re,ae(ke,Z.vA,Z.vB));ce&&ce.paint(de,Z.vA,Z.vB),de.setIndex(new we(Z.index,1)),Z.index=null;let xe=new Xe;xe.min.set(...Z.min).divide(e.scale),xe.max.set(...Z.max).divide(e.scale),de.boundingBox=xe,de.boundingSphere=xe.getBoundingSphere(new dn),de.userData=v.userData;let ve;se===0?(ve=e,e.geometry=de):(ve=new _e(de,e.material),ve.name=e.name+"_c"+se,ve.userData=e.userData,ve.castShadow=e.castShadow,ve.receiveShadow=e.receiveShadow,e.parent.add(ve),ve.position.copy(e.position),ve.quaternion.copy(e.quaternion),ve.scale.copy(e.scale),r.push(ve)),pe.push(ve),gn.push({mesh:ve,c:Z})}),v.dispose(),console.info(`blades: ${pe.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Es=-3.52,kp=.812,v0=.28,Lg=.015,{abs:Cg,floor:Tp,max:Bg,min:Ap,round:Rp}=Math;function Dg(e){let t=xt.x[0]+.12,n=xt.x[1]-.12,o=Ap(Es-xt.z[0],xt.z[1]-Es)-.12,r=Rp((n-t)/v0),s=Rp((o-.06)/v0),a=new K,c=[],m=[],d=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[h,i]of e)for(let u=0;u<h.count;u++){a.fromBufferAttribute(h,u).applyMatrix4(i);let f=Cg(a.z-Es),l=Tp((a.x-t)/v0),x=Tp((f-.06)/v0),v=a.y+kp*f,E=d[a.z>Es?1:0];for(let M of[l,l+1])for(let y of[x,x+1])M>=0&&M<=r&&y>=0&&y<=s&&(E[y*(r+1)+M]=Ap(E[y*(r+1)+M],v))}return d.forEach((h,i)=>{let u=c.length/3,f=0;for(let l of h)l<1/0&&(f=Bg(f,l));if(f)for(let l=0;l<=s;l++)for(let x=0;x<=r;x++){let v=h[l*(r+1)+x],E=.06+(o-.06)*l/s;if(c.push(t+(n-t)*x/r,(v<1/0?v:f-.25)-kp*E-Lg,Es+(i?E:-E)),x&&l){let M=u+l*(r+1)+x;m.push(M,M-1,M-r-1,M-1,M-r-2,M-r-1)}}}),{pos:c,index:m}}function Lp(e,t,n){let o=new Me().copy(n.matrixWorld).invert(),r=[];e.traverse(d=>{let h=d.material?.name,i=d.isMesh&&d.geometry.attributes.position;i&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(i.array||i.data?.array)&&(d.updateWorldMatrix(!0,!1),r.push([i,o.clone().multiply(d.matrixWorld)]))});let{pos:s,index:a}=Dg(r);if(!a.length)return null;let c=new Oe;c.setAttribute("position",new Ge(s,3)),c.setAttribute("normal",new Ge(s.map((d,h)=>h%3===1?1:0),3)),c.setIndex(a);let m=new _e(c,new ut({color:3809557,side:$e}));return m.name="The boards under the tiles",m.userData.houseWarp=m.userData.keepPainted=!0,n.add(m),m}var Hg=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:s},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+s*(s>0?t.z:n.z)+a>=1e-6),Cl=128,Hp=2400,Cp=2;function Pg(e,t=Hp){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Wg=new Me;function Bp(e,t,n,o=e.geometry.attributes.position,r=null){let s=(r?Wg.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,c=o.isInterleavedBufferAttribute?o.data.array:o.array,m=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,d=o.offset||0,h=o.normalized?c instanceof Int16Array?1/32767:c instanceof Uint16Array?1/65535:c instanceof Int8Array?1/127:1/255:1,i=[];for(let u=0;u<a;u+=Cl*3){let f=new Xe,{min:l,max:x}=f;for(let v=u,E=Math.min(a,u+Cl*3);v<E;v++){let M=(t?t[v]:v)*m+d,y=c[M]*h,g=c[M+1]*h,S=c[M+2]*h,w=s[0]*y+s[4]*g+s[8]*S+s[12],_=s[1]*y+s[5]*g+s[9]*S+s[13],p=s[2]*y+s[6]*g+s[10]*S+s[14];w<l.x&&(l.x=w),w>x.x&&(x.x=w),_<l.y&&(l.y=_),_>x.y&&(x.y=_),p<l.z&&(l.z=p),p>x.z&&(x.z=p)}i.push(f.expandByScalar(n))}return i}function Pp(){let e=[],t=new WeakSet,n=[],o={};function r(i,u=.02,f=!1){if(t.has(i)||!Pg(i,f||i.userData.houseWarp?1:Hp))return null;t.add(i),i.updateWorldMatrix(!0,!1);let l=i.geometry,x=new Map,v=i.matrixWorld.clone(),E=f?.isMatrix4?n.find(y=>y.equals(f))||n[n.push(f.clone())-1]:null;for(let y of new Set([l.index,i.userData.lod?.near,i.userData.lod?.far,...(i.userData.lod?.fine||[]).map(g=>g.index)])){if(y===void 0||y&&!y.array)continue;let g=Bp(i,y?y.array:null,u,void 0,E),S=new Xe;for(let w of g)S.union(w),E&&(w.room=!0,w.slack=Math.max(0,u-.02));x.set(y||o,{boxes:g,all:S,bytes:y?y.array.BYTES_PER_ELEMENT:1,count:y?y.count:l.attributes.position.count})}let M={mesh:i,g:l,at:v,levels:x,runs:[],stray:u,indoors:!!f,frame:E,house:!!i.userData.houseWarp,own:i.onBeforeRender!==jr.prototype.onBeforeRender&&!i.userData.early,most:Math.max(...[...x.values()].map(y=>y.boxes.length))};return e.push(M),M}function s(i,u=null){let f=e.find(E=>E.mesh===i),l=i.userData.lod,x=i.geometry.attributes.position;if(!f||!l||!f.at.equals(i.matrixWorld))return;let v=u?{array:u,itemSize:3,count:u.length/3}:x;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let E of[l.near,l.far,...(l.fine||[]).map(M=>M.index)])if(E?.array&&!f.levels.has(E)){let M=Bp(i,E.array,f.stray,v,f.frame),y=new Xe;for(let g of M)y.union(g),f.frame&&(g.room=!0,g.slack=Math.max(0,f.stray-.02));f.levels.set(E,{boxes:M,all:y,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),M.length>f.most&&(f.most=M.length,f.runs.length=0)}}}function a(i,u,{whole:f,ranges:l,boxes:x,levels:v},E){let M=e.find(S=>S.mesh===i);if(!M||!M.frame||M.own||!M.levels.has(i.geometry.index))return!1;let y=[],g=new Xe;for(let S=0;S<x.length;S+=6){let w=new Xe;w.min.fromArray(x,S),w.max.fromArray(x,S+3),w.expandByScalar(M.stray),w.room=!0,w.slack=Math.max(0,M.stray-.02),y.push(w),g.union(w)}return M.levels.set(u,{boxes:y,all:g,bytes:u.array.BYTES_PER_ELEMENT,count:f,ranges:l,levels:v,errors:E}),y.length>M.most&&(M.most=y.length,M.runs.length=0),i.geometry.setIndex(u),i.geometry.setDrawRange(0,f),!0}let c={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function m(i,u,f,l,x=null,v=0){let{mesh:E,g:M,at:y}=i,g=E.geometry===M?i.levels.get(M.index||o):null;if(!g||!E.frustumCulled||!y.equals(E.matrixWorld))return null;let{count:S}=g,w=i.runs[u]||={starts:new Int32Array(i.most),counts:new Int32Array(i.most),count:0,drawn:0},_=Math.max(0,M.drawRange.start),p=Math.min(S,_+M.drawRange.count),z=x?x.grain:0;return v&&w.sight===v&&w.level===g&&w.block===l&&w.grain===z&&w.from===_&&w.upto===p?w.said:(w.sight=v,w.level=g,w.block=l,w.grain=z,w.from=_,w.upto=p,w.said=d(i,g,w,f,l,x,_,p))}function d(i,u,f,l,x,v,E,M){let{boxes:y,bytes:g}=u;if(f.count=f.drawn=0,!l.intersectsBox(u.all))return f;let S=Hg(l,u.all);if(x?.apart?.(u.all)&&(x=null),i.own)return y.some(b=>(S||l.intersectsBox(b))&&!(x&&x.hides(b)))?null:c;if(u.ranges){let{ranges:b,levels:k,errors:A}=u,C=0,W=-1;for(let L=0;L<y.length;L++){let H=y[L];if(!(S||l.intersectsBox(H))||x&&x.hides(H))continue;let R=0;if(v){let D=Math.max(H.min.x-v.x,0,v.x-H.max.x),P=Math.max(H.min.y-v.y,0,v.y-H.max.y),U=Math.max(H.min.z-v.z,0,v.z-H.max.z),O=Math.sqrt(D*D+P*P+U*U)*v.grain;for(;R<A.length&&A[R]<=O;)R++}let T=b[(L*k+R)*2],B=b[(L*k+R)*2+1];B&&(T===W?f.counts[C-1]+=B:(f.starts[C]=T*g,f.counts[C++]=B),W=T+B,f.drawn+=B)}return f.count=C,f}let w=Cl*3,_=0,p=-Cp-2,z=0;for(let b=Math.floor(E/w),k=Math.min(y.length,Math.ceil(M/w));b<k;b++){if(!(S||l.intersectsBox(y[b]))||x&&x.hides(y[b]))continue;let A=Math.max(E,b*w),C=Math.min(M,(b+1)*w);_&&b-p<=Cp+1?f.counts[_-1]+=C-z:(f.starts[_]=A*g,f.counts[_++]=C-A),p=b,z=C}f.count=_;for(let b=0;b<_;b++)f.drawn+=f.counts[b];return f}return{add:r,boxesNow:i=>e.find(f=>f.mesh===i&&!f.frame)?.levels.get(i.geometry.index||o)?.boxes||null,has:i=>e.some(u=>u.mesh===i),levelsOf:s,graded:a,pass:m,bodies:e}}var Dp={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Ar(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Dp[e.name])return Dp[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{abs:x0,atan2:g0,ceil:Wp,cos:Bl,floor:_s,max:zs,min:Ng,PI:Dl,sin:Hl,sqrt:Np}=Math,y0=(e,t)=>Np(e*e+t*t),ho=300,Ta=.5,Og=84,ar=Wp(Og/Ta),Fg=.06,qg=.1,Pl=.06,Ig=0;function Op(e,t=.02){let{N:n,x0:o,z0:r,cw:s,ch:a,h:c}=e,m=new Float32Array(ho*ar),d=new Float32Array(ho),h=NaN,i=0,u=0,f=0,l=2*Dl/ho,x=0,v=!0,E=0,M=new Float64Array(n*n).fill(-9);for(let b=0;b<n-1;b++)for(let k=0;k<n-1;k++){let A=b*n+k;M[A]=Ng(c[A],c[A+1],c[A+n],c[A+n+1])}let y=new Float64Array(ar),g=new Float64Array(ar),S=new Int32Array(ho);function w(b){S[b]=E;let k=n-1,A=t+Fg,C=Bl(f+b*l),W=Hl(f+b*l),L=-1/0,H=v,R=0;for(let T=0,B=b*ar;T<ar;T++,B++){let D=y[T],P=_s((h+C*D-o)/s-.5),U=_s((u+W*D-r)/a-.5),O=P<0||U<0||P>=k||U>=k?-9:M[U*n+P];if(O<A)L=-1/0,H=!1;else{let X=(O-qg-i)/g[T];X>L&&(L=X),H&&(R=g[T])}m[B]=L}d[b]=R}function _(b){if(!(b.y<t-.2))return!1;if(x0(b.x-h)+x0(b.y-i)+x0(b.z-u)<Pl)return!0;h=b.x,i=b.y,u=b.z,E=++Ig;let k=o+n*s,A=r+n*a;if(x=_s(y0(zs(o-h,0,h-k),zs(r-u,0,u-A))/Ta)*Ta,v=x<4,f=-Dl,l=2*Dl/ho,!v){let C=g0((r+A)/2-u,(o+k)/2-h),W=Bl(C),L=Hl(C),H=0;for(let R of[o-h,k-h])for(let T of[r-u,A-u])H=zs(H,x0(g0(W*T-L*R,W*R+L*T)));f=C-H,l=2*H/(ho-1)}for(let C=0;C<ar;C++)y[C]=x+(C+.5)*Ta,g[C]=x+(C+1)*Ta;return!0}function p(b){return b.bank>>1!==E&&(b.bank=E*2+(z(b)?1:0)),(b.bank&1)===1}function z({min:b,max:k}){let A=zs(b.x-h,0,h-k.x),C=zs(b.z-u,0,u-k.z),W=y0(A,C)-Pl,L=_s((W-x)/Ta)-2;if(L<0||L>=ar)return!1;let H=(b.x+k.x)/2-h,R=(b.z+k.z)/2-u,T=g0(R,H),B=y0(k.x-b.x,k.z-b.z)/2,D=y0(H,R);if(D<2*B)return!1;let P=B/Np(D*D-B*B),U=D+B,O=(k.y-i+Pl)/W,X=v?T-f:g0(Hl(T-f-l*ho/2),Bl(T-f-l*ho/2))+l*ho/2,$=_s((X-P)/l)-1,j=Wp((X+P)/l)+1;if(!v&&($<0||j>=ho))return!1;for(let ne=$;ne<=j;ne++){let Q=(ne%ho+ho)%ho;if(S[Q]!==E&&w(Q),!(m[Q*ar+L]>O)||d[Q]&&U>d[Q]-1)return!1}return!0}return{from:_,hides:p}}var Fp=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Gg=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Ug=[7,4,9,9,4,11,4,0,11,11,0,13],w0=[Fp,Gg,Ug];function qp(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function Ip(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),a=new Float32Array(r);for(let u=0;u<r;u++){let f=u*48,l=o[f];for(let v=1;v<48;v++)if(o[f+v]!==l+Fp[v])return null;let x=Math.min(4095,Math.max(0,t(l)*4096|0));s[u]=x<<16|u}s.sort();for(let u=0;u<r;u++)a[u]=t(o[(s[u]&65535)*48]);let c=qp(a,n),m=c/48,d=[],h=0;for(let u of w0)d.push(h),h+=m*u.length;let i=new o.constructor(h);for(let u=0;u<m;u++){let f=o[(s[u]&65535)*48];w0.forEach((l,x)=>{for(let v=0;v<l.length;v++)i[d[x]+u*l.length+v]=f+l[v]})}return e.setIndex(new e.index.constructor(i,1)),{split:c,seeds:a,at:d}}function Wl(e,{split:t,seeds:n,at:o},r,s,a){let c=qp(n,r)/48,m=a?2:Math.min(2,Math.floor(s)),d=w0[m].length,h=m<2&&c*48===t?Math.floor(c*(s-m)):0;e.setDrawRange(o[m]+h*d,(c-h)*d+(h?h*w0[m+1].length:0))}function Vg(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let h=0;h<o;h++)r[h]=t(n[h*3]);let s=4096,a=new Uint32Array(s+1),c=h=>Math.min(s-1,Math.max(0,h*s|0));for(let h=0;h<o;h++)a[c(r[h])+1]++;for(let h=0;h<s;h++)a[h+1]+=a[h];let m=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),d=new Float32Array(o);for(let h=0;h<o;h++){let i=a[c(r[h])]++;m[i*3]=n[h*3],m[i*3+1]=n[h*3+1],m[i*3+2]=n[h*3+2],d[i]=r[h]}return e.setIndex(new we(m,1)),d}var $g=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},ks=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Gp({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,c=null,m=e,d=n,h=null,i=0;function u(x,v,E=!1){let M=x.geometry.index.count;if(h=E?Ip(x.geometry,v,e):null,c=h?null:Vg(x.geometry,v),a=x,f(m,d),h){let y=null,g=x.geometry;x.onBeforeShadow=()=>{y={...g.drawRange},Wl(g,h,m,1,!0)},x.onAfterShadow=()=>{y&&g.setDrawRange(y.start,y.count),y=null}}console.info(`leaf cards: ${M/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/M*100).toFixed(0)} %`)}function f(x,v,E=!1){s.uLeafKeep.value=x,s.uLeafScale.value=v,h?Wl(a.geometry,h,x,i,E):a&&a.geometry.setDrawRange(0,$g(c,x))}function l(x,v=0){if(i=r?ks(10,17,x)+ks(18,30,x):ks(Math.max(10,.017*v),Math.max(18,.034*v),x)+ks(Math.max(28,.049*v),Math.max(52,.096*v),x),r){let E=ks(r.from,r.to,x);m=e+(r.keep-e)*E,d=Math.min(Math.sqrt(.76/m),n)}return m}return{uniforms:s,attach:u,update:l,main:()=>f(m,d),mirror:()=>f(Math.min(t,m*(t/e)),r?d:o,!0),keep:e}}var Up=!1;function Bn(e){Up||(Up=!0,Et({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function Vp(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function $p(e){addEventListener("error",()=>{Vp()&&Bn("The island could not load.")}),addEventListener("unhandledrejection",()=>{Vp()&&Bn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),Bn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function jp(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function Kp(e,{phone:t,still:n,off:o,plain:r,ktx2Code:s,withTextures:a,decodeWorkers:c,room:m,letGo:d}){let h=t?1972332:1909572,i,u=!1;e.prefetch=()=>{if(u||n||!window.caches||document.hidden||navigator.connection?.saveData)return;u=!0;let f=Au(t);t&&s().catch(()=>{}),i=caches.open("isola-world").then(async l=>{if(await l.match(f))return null;let x=await fetch(f,{priority:"low"});if(!x.ok)return null;let v=0,M=await(x.body&&typeof TransformStream=="function"?new Response(x.body.pipeThrough(new TransformStream({transform(y,g){v+=y.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(v/h,1))),g.enqueue(y)}}))):x).blob();return M.size!==h?null:(l.put(f,new Response(M)).catch(()=>{}),M)}).catch(()=>null),i.then(()=>setTimeout(()=>{i=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let f=e.T={};e.progress=0;let l=i;i=null;let x,v=r;try{x=c();let E=import("./interior-XWUSUM5Y.js");E.catch(()=>{}),t&&(v=await a());let{loadInterior:M}=await E;await M({...m(),approaching:l,loader:v,phone:t,marks:f,onProgress:y=>{e.T===f&&e.state==="loading"&&(e.progress=Math.max(e.progress,y))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&($o().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",$o().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,d()),x?.(),v!==r&&v.ktx2Loader.dispose()}}}var b0=8;function Xp({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:b0},()=>new ft(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new ft(1,1,-1,-1)}},a=-1e9,c=NaN,m=NaN,d=()=>{for(let i of r)i.set(0,0,-1e4,0);a=-1e9};function h(i,u){if(s.uPartNow.value=u,Math.hypot(i.x-c,i.z-m)>2.5&&d(),c=i.x,m=i.z,i.y-e(i.x,i.z)>2.6)r[0].w=0;else{if(u-a>t&&r[0].w>0&&Math.hypot(i.x-r[1].x,i.z-r[1].y)>.05){for(let l=b0-1;l>1;l--)r[l].copy(r[l-1]);r[1].set(i.x,i.z,u,1),a=u}r[0].set(i.x,i.z,u,1)}let f=s.uPartBox.value;f.set(1e9,1e9,-1e9,-1e9);for(let l of r)l.w>0&&u-l.z<o&&(f.x=Math.min(f.x,l.x-n),f.y=Math.min(f.y,l.y-n),f.z=Math.max(f.z,l.x+n),f.w=Math.max(f.w,l.y+n))}return{uniforms:s,update:h,clear:d,on:s.uPartOn}}var S0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${b0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${b0-1}; i++) {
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
`;var Yp=3,Lt=1,Ol={desk:2.2,phone:3.1},Xg=(e,t="desk")=>Math.pow(Ol[t]/Math.max(e,Ol[t]),1.45),Nl=26,Yg={desk:[[2.4,7],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,5],[4.4,4],[5.8,4],[7.6,3],[10.5,3],[16,2]]},Zp={desk:800,phone:600},Zg=e=>Yg[e].map(([t,n],o,r)=>{let s=o?r[o-1][0]:0;return{to:t,pairs:n,from:s,blades:Math.ceil(Zp[e]*Xg(s,e))}});function Qp(e,t,n,o=320){let r=new Uint16Array(o*o*4),s=Oa.toHalfFloat;for(let c=0,m=0;c<o;c++)for(let d=0;d<o;d++){let h=e.x+(d+.5)/o*e.z,i=e.y+(c+.5)/o*e.w,u=t(h,i);r[m++]=s(u),r[m++]=s(u>-.06?Math.max(-.5,Math.min(1,n(h,i))):-.5);let[f,l]=jf(h,i);r[m++]=s(f),r[m++]=s(l)}let a=new Un(r,o,o,Vr,Gn);return a.magFilter=a.minFilter=io,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var Qg=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${Nl} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Nl}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${Nl}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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

  if(worn>.004){ vec2 rise_=vec2(dot(footTraffic(root+vec2(.12,0.)),vec2(.69,.31)),dot(footTraffic(root+vec2(0.,.12)),vec2(.69,.31)))-worn; float steep=length(rise_); over_=smoothstep(.004,.030,steep); off_=rise_/max(steep,1e-4); if(h.y<.34*over_)return; }
  if(worn>.002){ if(worn>.180+.20*tough*tough*tough+.07*tough)return; held=mix(1.,.62,smoothstep(.10,.40,worn))*(.72+.56*tuft.y); sink=-.05*smoothstep(.23,.69,worn); }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10), draw=.55*fract(tuft.y*5.31+t2.z)+.45*fract(h.x*7.31+g.y*3.7); if((g.z>.26?t2.y:h.y)>mix(.64,.78,mass))return;

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.180+.085*h.x)*(.54+.72*tuft.z*tuft.z+.22*tuft.x)*(.62+.66*swell)*mix(.74,1.12,hill)*held*(1.-.34*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.78,1.,smoothstep(.05,.36,soil.r))*mix(.55,1.,rim);

  float low_=fract(g.z*41.7+h.x*3.1);
  #ifdef EASED
  L*=mix(.52,1.,smoothstep(0.,.42,low_));
  #else
  L*=mix(.50,1.,smoothstep(0.,.34,low_));
  #endif

  if(L<mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;

  float a=6.2831853*(soil.a+.30*(t2.x-.5)+.40*(h.z-.5)); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.85*out_*smoothstep(.0,.05,length(from))+.001);
  float bend=.30+.62*h.y*h.y+.34*tuft.x;

  if(over_>0.){ way=normalize(mix(way,off_,.72*over_)+.001); bend+=.34*over_; }

  if(soil.g<.34){ vec2 e=vec2(.16,0.), free=vec2(texture2D(uTurf,(root+e.xy-uGroundBox.xy)/uGroundBox.zw).g,texture2D(uTurf,(root+e.yx-uGroundBox.xy)/uGroundBox.zw).g)-soil.g; float near_=1.-smoothstep(.12,.34,soil.g); way=normalize(mix(way,free/max(length(free),1e-4),.80*near_)+.001); }

  vec4 air=texture2D(uGrassTex,(root-uGrassMin)/uGrassSize); float speed=air.b;
  float along=dot(root,uGustDir.xy), over=dot(root,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7)); crest*=crest*(1.5-.5*crest);
  float gust=crest*smoothstep(.45,1.05,speed/max(uWindMean*.62,.25))*smoothstep(.3,1.2,uWindMean)*min(uGrassLean*.1,1.);
  vec2 blown=air.rg*uGrassLean*(1.04+.68*h.y)*(1.+.7*gust); blown*=inversesqrt(1.+dot(blown,blown)/(.36*.36));
  float beat=uWt*(8.2+5.6*h.x)+6.2831853*h.y; blown+=vec2(sin(beat),sin(beat*.79+1.3))*min(uGrassFlut*speed,.12)*.7+partPush(root)*.62;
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
  float broad=max(.0100*(.55+.75*h.z*h.z+.30*tuft.y)*min(inversesqrt(share),1.9),.58*uPx*d);
  #ifdef EASED
  broad*=1.25*look.x;
  #else
  broad*=1.06*(1.-t*t*t)*mix(.46,1.,smoothstep(0.,.40,t));
  #endif
  broad*=grow*(2.-grow)*(1.+.40*over_)*mix(.38,1.,smoothstep(.03,.17,L));

  float bare=smoothstep(.13,.32,worn)*(1.-smoothstep(.02,.36,t)); broad*=1.-.25*bare;
  broad=max(broad,.55*uPx*d*step(t,.97)*smoothstep(0.,.5,grow));
  at.xz+=normalize(mix(flat_,cross_,.62))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.990,h.x)*.55*mass*mass);
  c=groundPaint(sceneMeadowPigment(c,root),root);

  float light_=smoothstep(.50,.56,mass*(.42+.95*draw)), mid_=smoothstep(.24,.30,mass*.9+.44*draw);
  float deep=smoothstep(.04,.64,t), thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach)), most=mix(.86,1.,thick)*seen;
  #ifdef EASED
  deep=look.y;
  #endif
  vec3 tone=mix(mix(vec3(.37,.69,.91),mix(vec3(.54,.94,1.08),vec3(.62,.96,.99),mass),mid_),mix(vec3(.80,1.20,1.42),vec3(.97,1.32,1.32),draw),light_);

  c*=mix(mix(vec3(.38,.63,.88),vec3(.76,.98,1.10),mass)*mix(vec3(.70,.80,.82),vec3(1.),smoothstep(3.,13.,d)),mix(mix(vec3(.15,.33,.48),vec3(.24,.46,.54),mass),tone,deep),most); c=mix(c,vec3(.36,.285,.125),.55*bare);
  c+=vec3(.052,.046,.010)*light_*t*t*seen;
  vEdge=vec2(step(.72,fract(h.y*5.17+h.z))*light_,.55+.45*light_)*seen*smoothstep(.12,.40,t);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*through*through*through*t;
  c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit));
}
`,Jg=`
varying vec3 vC; varying vec2 vEdge; varying float vAcross;
void main(){

  float w=max(fwidth(vAcross),1e-4), fold=smoothstep(-w,w,vAcross-.08), rim=smoothstep(-w,w,vAcross-.58);
  gl_FragColor=vec4(vC*(1.-.13*vEdge.y*(1.-fold)+.42*vEdge.x*rim),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,ey=[],M0=[],ty=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function oy(e,t,n,o,r){for(let s=0;s<e.length;s++){let{normal:a,constant:c}=e[s];if(!(a.x*(t+(a.x>0?Lt+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?Lt+.35:-.35))+c>0))return!1}return!0}function ny(e,t){let n=e.image.width,o=e.image.data,r=Oa.fromHalfFloat,s=f=>Math.floor((t.x+(f+.5)/n*t.z)/Lt),a=f=>Math.floor((t.y+(f+.5)/n*t.w)/Lt),c=s(0),m=a(0),d=s(n-1)-c+1,h=a(n-1)-m+1,i=new Float64Array(d*h).fill(1/0),u=new Float64Array(d*h).fill(-1/0);for(let f=0;f<n;f++)for(let l=0;l<n;l++){let x=(f*n+l)*4,v=r(o[x]);if(r(o[x+1])<=0||v<.05)continue;let E=(s(l)-c)*h+a(f)-m;i[E]=Math.min(i[E],v),u[E]=Math.max(u[E],v)}return{a:c,c:m,w:d,h,low:i,high:u}}function ry(e,t,n,o,r){let{a:s,c:a,w:c,h:m,low:d,high:h}=o,i=n.at(-1).to,u=0,f=Math.max(s,Math.floor((e.x-i)/Lt)),l=Math.min(s+c-1,Math.floor((e.x+i)/Lt)),x=Math.max(a,Math.floor((e.z-i)/Lt)),v=Math.min(a+m-1,Math.floor((e.z+i)/Lt));for(let E=f;E<=l;E++)for(let M=x;M<=v;M++){let y=E*Lt,g=M*Lt,S=Math.max(y-e.x,0,e.x-y-Lt),w=Math.max(g-e.z,0,e.z-g-Lt);if(S*S+w*w>i*i*1.0001)continue;let _=(E-s)*m+M-a,p=d[_],z=h[_];if(z<p)continue;let b=Math.max(p-e.y,0,e.y-z),k=Math.sqrt(S*S+b*b+w*w);if(k>=i||t&&!oy(t,y,g,p,z))continue;let A=ey[u]||={x:.5,z:.5,d:.5,level:0},C=0;for(;C<n.length&&!(k<n[C].to);)C++;A.x=y,A.z=g,A.d=k,A.level=C,M0[u++]=A}M0.length=u,M0.sort(ty);for(let E=0;E<u;E++)r(M0[E]);return u}function Jp(e,t,n,o){t.uTurf.value=n;let r=Zg(e),s=new mn,a=new Me,c=new Pt,m=new Ee;s.name="fine_turf";let d=new at({side:$e,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:Kn+vn+ii+S0()+ls+Pm+Xi+Qg,fragmentShader:Jg,uniforms:{...t,uMost:{value:Zp[e]},uReach:{value:r.at(-1).to},uFull:{value:Ol[e]},uPx:{value:.001}}});d.name="fine turf";let h=ny(n,o),i=(M,y)=>(Math.round(M/Lt)-h.a)*h.h+Math.round(y/Lt)-h.c,u=r.map((M,y)=>{let g=new df,S=r[y+1],w=e==="phone"?M.to+100*M.pairs+(S&&S.pairs<M.pairs?1e3*S.pairs:0):0,_=e==="phone"?1:{3:1.14,4:1.03}[M.pairs]||1,p=[],z=[],b=Math.ceil(Math.PI*((M.to/Lt+1.5)**2-Math.max(0,M.from/Lt-1)**2));for(let C=0;C<M.pairs;C++){let W=e==="phone"?C/(M.pairs-1):1-(1-C/(M.pairs-1))**1.3;p.push(W,-_,w,W,_,w),C&&(z.push(C*2-2,C*2-1,C*2),C<M.pairs-1&&z.push(C*2-1,C*2+1,C*2))}g.setAttribute("position",new Ge(p,3)),g.setIndex(z);let k=new of(new Float32Array(b*4),4,!1,M.blades);k.setUsage(Qs),g.setAttribute("aSquare",k),g.instanceCount=0;let A=new _e(g,d);return A.name="fine_turf",A.frustumCulled=A.castShadow=A.matrixAutoUpdate=!1,A.raycast=()=>{},A.renderOrder=-1,A.layers.set(Yp),s.add(A),{m:A,g,squares:k,most:b,count:0,blades:M.blades}}),f=()=>{for(let M of u)M.m.visible=M.count>0,M.g.instanceCount=M.count*M.blades,M.count&&(M.squares.clearUpdateRanges(),M.squares.addUpdateRange(0,M.count*4),M.squares.needsUpdate=!0)},l=({x:M,z:y,level:g})=>{let S=u[g];if(S.count>=S.most)return;let w=Math.sin(M*12.9898+y*78.233)*43758.5453,_=S.squares.array,p=S.count++*4;_[p]=M,_[p+1]=y,_[p+2]=w-Math.floor(w),_[p+3]=S.blades},x=new Map,v=(M,y)=>{let g=i(M,y),S=x.get(g);return S||x.set(g,S=new Xe(new K(M-.35,h.low[g]-.05,y-.35),new K(M+Lt+.35,h.high[g]+.5,y+Lt+.35))),S},E={group:s,levels:r,material:d,on:!0,squares:0,update(M,y){if(s.visible=E.on&&M.position.y<24,!!s.visible){M.layers.enable(Yp),M.updateMatrixWorld(),c.setFromProjectionMatrix(a.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)),y.getDrawingBufferSize(m),d.uniforms.uPx.value=2/(M.projectionMatrix.elements[5]*m.y);for(let g of u)g.count=0;E.squares=ry(M.position,c.planes,r,h,l),f()}},cut(M){if(!(!M||!s.visible)){E.squares=0;for(let y of u){let g=y.squares.array,S=0;for(let w=0;w<y.count;w++){let _=w*4;M.hides(v(g[_],g[_+1]))||(S!==w&&g.copyWithin(S*4,_,_+4),S++)}y.count=S,E.squares+=S}f()}}};return E}function ay(e){let t={},n=[];for(let[o,[r,s,a]]of Object.entries(_p)){let c=r*s,m=a==="b",d=new Uint8Array((m?e.nb:e.nv)*c);n.push({name:o,dst:d,stride:c,blade:m}),t[o]=d.buffer}return{views:t,put(o,r){let s=e.segments[o];for(let{name:a,dst:c,stride:m,blade:d}of n)c.set(new Uint8Array(r[a]),(d?s.b0:s.v0)*m)}}}var eh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function sy(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let s=Mp(e),a=s.segments,c=Math.min(a.length,o),m=ay(s),d=async()=>{let i=Sp(Ll(s,e));for(let[u,f]of a.entries()){await new Promise(v=>setTimeout(v,0));let{a:l,b:x}=Rl(s,e,t,f);m.put(u,Ep(i,s.params,f,l,x,r))}return{header:s,views:m.views}};if(!n||c<1||typeof Worker>"u")return d();let h=[];try{await new Promise((i,u)=>{let f=0,l=0,x=v=>{if(f>=a.length)return;let E=f++,{a:M,b:y}=Rl(s,e,t,a[E]),g={i:E,seg:a[E],params:s.params,twins:r,a:eh(M),b:eh(y)};v.tables||(g.tables=Ll(s,e).slice(),v.tables=!0),v.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let v=0;v<c;v++){let E=new Worker(n,{type:"module"});E.onmessage=({data:M})=>{if(M.error){u(new Error("meadow worker: "+M.error));return}try{m.put(M.i,M.views)}catch(y){u(y);return}++l===a.length?i():x(E)},E.onerror=M=>u(M.error||new Error("meadow worker: "+(M.message||"failed to start"))),h.push(E),x(E)}})}catch(i){return console.warn("meadow: decoding on the main thread ("+i.message+")"),d()}finally{for(let i of h)i.terminate()}return{header:s,views:m.views}}var E0=class{constructor(t,n){this.name=Al,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Al];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return sy(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(o=>o.views[n.stream])):null}};var sr=e=>+(e/1048576).toFixed(1),_0="isola-visit";function th(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function iy(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,a=0;for(let m of Object.values(s.attributes)){let d=m.isInterleavedBufferAttribute?m.data:m;t.has(d)||(t.add(d),a+=(m.isInterleavedBufferAttribute?d.stride*d.count:m.count*m.itemSize)*th(m))}s.index&&!t.has(s.index)&&(t.add(s.index),a+=s.index.count*th(s.index)),n+=a;let c=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[c]=(o[c]||0)+a}),{bytes:n,by:o}}function cy(e,t=[]){let n=new Set,o=0,r=[],s=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let c=a.image,m=c.width||0,d=c.height||0;if(!m||!d)return;let h=m*d*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=h,r.push({name:a.name||(c.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:m,h:d,mb:sr(h)})};e.traverse(a=>{let c=a.material?[].concat(a.material):[];for(let m of c){for(let d of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(m[d]);if(m.uniforms)for(let d of Object.values(m.uniforms))s(d&&d.value)}});for(let a of t)s(a);return r.sort((a,c)=>c.mb-a.mb),{bytes:o,list:r}}function oh(e){let{renderer:t,scene:n}=e,o=[],r=!1,s=null;try{let h=localStorage.getItem(_0);(h==="loading"||h==="ready")&&(s="died while "+h),localStorage.setItem(_0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(_0,"left")}catch{}});let a=null,c=-1e9,m=(h=!0)=>{let i=performance.now();(h||!a||i-c>1e4)&&(a={geo:iy(n),tex:cy(n,e.extraTextures||[])},c=i);let{geo:u,tex:f}=a,l=(e.targets?e.targets():[]).map(w=>({...w,mb:sr(w.w*w.h*w.bpp)})),x=+l.reduce((w,_)=>w+_.mb,0).toFixed(1),v=o.slice().sort((w,_)=>w-_),E=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,M=performance.memory?sr(performance.memory.usedJSHeapSize):null,y=e.load?e.load():{},g=w=>y[w]===void 0?null:Math.round(y[w]-y.t0),S=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[S.width,S.height],css:[innerWidth,innerHeight],geometryMB:sr(u.bytes),geometryBy:Object.fromEntries(Object.entries(u.by).sort((w,_)=>_[1]-w[1]).slice(0,12).map(([w,_])=>[w,sr(_)])),texturesMB:sr(f.bytes),textures:f.list.slice(0,12),targetsMB:x,targets:l,totalMB:+(sr(u.bytes)+sr(f.bytes)+x+(M||0)).toFixed(0),heapMB:M,frame:E,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>m(!0);let d=null;if(e.overlay){d=document.createElement("pre"),d.id="stats",d.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(d);let h=()=>{let i=m(!1),u=i.tier||{};d.textContent=[`${i.build}  ${u.memory?"phone tier":"desktop tier"}${u.touch?" touch":""}  dpr ${i.dpr}  ${i.canvas[0]}x${i.canvas[1]}`,`gpu  geo ${i.geometryMB} + tex ${i.texturesMB} + targets ${i.targetsMB}${i.heapMB!=null?" + heap "+i.heapMB:""} = ${i.totalMB} MB`,`frame ${i.frame?i.frame.median+" ms (p90 "+i.frame.p90+")":"-"}  programs ${i.programs}${u.applied&&u.applied.length?"  ladder "+JSON.stringify(u.applied):""}`,`load  fetch ${i.load.fetched}  parse ${i.load.parsed}  build ${i.load.visited}  ready ${i.load.ready} ms  meadow ${i.load.meadowReady} ms`,i.lastVisit?`last visit: ${i.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(o.push(h),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(_0,"ready")}catch{}},snapshot:m}}var ly=.7,nh=.7,rh=1.3,fy=1.5,Fl=.25,uy=[2,3];function ah({camera:e,grid:t,eye:n=1.8,pad:o=ly}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function s(l){let v=l.geometry.attributes.position;l.updateWorldMatrix(!0,!1);let E=new K,M=new Xe().setFromObject(l),y={N:112,x0:M.min.x,z0:M.min.z,cw:(M.max.x-M.min.x)/112,ch:(M.max.z-M.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){E.fromBufferAttribute(v,g).applyMatrix4(l.matrixWorld);let S=Math.min(111,Math.max(0,Math.floor((E.x-y.x0)/y.cw))),_=Math.min(111,Math.max(0,Math.floor((E.z-y.z0)/y.ch)))*112+S;E.y>y.h[_]&&(y.h[_]=E.y)}for(let g=0;g<6;g++){let S=y.h.slice();for(let w=0;w<112;w++)for(let _=0;_<112;_++){let p=w*112+_;if(S[p]>-1e8)continue;let z=-1e9;for(let[b,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let A=_+b,C=w+k;if(A<0||C<0||A>=112||C>=112)continue;let W=S[C*112+A];W>z&&(z=W)}z>-1e8&&(y.h[p]=z)}}for(let g=0;g<12544;g++)y.h[g]<-1e8&&(y.h[g]=0);r.grid=y}function a(l,x){let v=r.grid;if(!v)return 0;let E=(l-v.x0)/v.cw-.5,M=(x-v.z0)/v.ch-.5;if(E<-1||M<-1||E>v.N||M>v.N)return 0;let y=Math.min(v.N-2,Math.max(0,Math.floor(E))),g=Math.min(v.N-2,Math.max(0,Math.floor(M))),S=Math.min(1,Math.max(0,E-y)),w=Math.min(1,Math.max(0,M-g)),_=v.h,p=v.N,z=_[g*p+y]*(1-S)+_[g*p+y+1]*S,b=_[(g+1)*p+y]*(1-S)+_[(g+1)*p+y+1]*S;return z*(1-w)+b*w}let c=new K,m=new K;function d(l,x,v){l.updateWorldMatrix(!0,!1),l.geometry.computeBoundingBox();let E=new K;l.matrixWorld.decompose(new K,new bt,E);let M=l.geometry.boundingBox.clone();M.min.x-=x/E.x,M.max.x+=x/E.x,M.min.y-=x/E.y,M.max.y+=x/E.y,M.min.z-=x/E.z,M.max.z+=x/E.z,r.boxes.push({mat:l.matrixWorld.clone(),inv:l.matrixWorld.clone().invert(),bb:M,tag:v})}function h(l,x){l.updateWorldMatrix(!0,!1);let v=l.geometry.attributes.position,E=new K,M=[],y=0,g=0,S=-1e9;for(let W=0;W<v.count;W+=Math.max(1,Math.floor(v.count/2e3)))E.fromBufferAttribute(v,W).applyMatrix4(l.matrixWorld),M.push([E.x,E.z]),y+=E.x,g+=E.z,S=Math.max(S,E.y);y/=M.length,g/=M.length;let w=0,_=0,p=0;for(let[W,L]of M)w+=(W-y)**2,_+=(W-y)*(L-g),p+=(L-g)**2;let z=.5*Math.atan2(2*_,w-p),b=Math.cos(z),k=Math.sin(z),A=1e9,C=-1e9;for(let[W,L]of M){let H=(W-y)*b+(L-g)*k;A=Math.min(A,H),C=Math.max(C,H)}r.lines.push({ax:y+b*A,az:g+k*A,bx:y+b*C,bz:g+k*C,r:x,top:S+x})}function i(l,x){let v=l.dot(x);v<0&&l.addScaledVector(x,-v)}function u(l){let x=1e9;for(let E of r.boxes)x=Math.min(x,E.bb.clampPoint(c.copy(l).applyMatrix4(E.inv),c).applyMatrix4(E.mat).distanceTo(l));for(let E of r.lines){let M=E.bx-E.ax,y=E.bz-E.az,g=Math.min(1,Math.max(0,((l.x-E.ax)*M+(l.z-E.az)*y)/(M*M+y*y||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(l.x-E.ax-g*M,l.z-E.az-g*y)-E.r),Math.max(0,l.y-E.top)))}let v=r.trunk;return v&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(l.x-v.x,l.z-v.z)-v.r),Math.max(0,l.y-v.top)))),x}function f(l,x=!1){let v=e.position;if(!x)for(let S of r.boxes){if(c.copy(v).applyMatrix4(S.inv),!S.bb.containsPoint(c))continue;let w=[c.x-S.bb.min.x,S.bb.max.x-c.x,1/0,S.bb.max.y-c.y,c.z-S.bb.min.z,S.bb.max.z-c.z],_=0;for(let p=1;p<6;p++)w[p]<w[_]&&(_=p);_===0?c.x=S.bb.min.x:_===1?c.x=S.bb.max.x:_===3?c.y=S.bb.max.y:_===4?c.z=S.bb.min.z:c.z=S.bb.max.z,v.copy(c.applyMatrix4(S.mat)),l&&(m.set(_===0?-1:_===1?1:0,_===3?1:0,_===4?-1:_===5?1:0).transformDirection(S.mat),i(l,m))}for(let S of r.lines){if(v.y>S.top)continue;let w=S.bx-S.ax,_=S.bz-S.az,p=w*w+_*_||1,z=Math.min(1,Math.max(0,((v.x-S.ax)*w+(v.z-S.az)*_)/p)),b=v.x-(S.ax+z*w),k=v.z-(S.az+z*_),A=Math.hypot(b,k);if(A<S.r){let C=S.r/Math.max(A,1e-4);v.x=S.ax+z*w+b*C,v.z=S.az+z*_+k*C,l&&A>1e-4&&i(l,m.set(b/A,0,k/A))}}let E=r.trunk;if(E&&v.y<E.top){let S=v.x-E.x,w=v.z-E.z,_=Math.hypot(S,w);if(_<E.r){let p=E.r/Math.max(_,1e-4);v.x=E.x+S*p,v.z=E.z+w*p,l&&_>1e-4&&i(l,m.set(S/_,0,w/_))}}if(x)return;let M=u(v);r.close=M<uy[r.close?1:0];let y=r.close?Math.min(e.near,Fl):r.was&&!r.hold?fy:e.near;r.was=r.close,y!==e.near&&(e.near=y,e.updateProjectionMatrix());let g=Math.max(1.2,a(v.x,v.z)+r.eye);v.y<g&&(v.y=g,l&&l.y<0&&(l.y=0))}return{COLLIDE:r,solid:u,groundY:a,registerBox:d,registerLine:h,buildGroundGrid:s,collideCamera:f}}function sh({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:s,fov0:a,touchFirst:c,onHeroKey:m,groundY:d=null,locked:h=()=>!1}){let i=o,u=0,f={on:!0,vel:new K,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function l(){let R=new K;e.getWorldDirection(R),f.pitch=Math.asin(bo.clamp(R.y,-1,1)),f.yaw=Math.atan2(-R.x,-R.z),f.roll=0,f.vel.set(0,0,0),f.lookX=f.lookY=0}let x={f:0,r:0},v=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,i.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let M=R=>{R.pointerId===f.dragId&&(f.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",R=>{if(!(h()||!f.on||R.button>1)&&(R.pointerType==="touch"&&E(),!f.drag)){f.drag=!0,f.dragId=R.pointerId,f.lastX=R.clientX,f.lastY=R.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(R.pointerId)}catch{}}}),addEventListener("pointermove",R=>{if(h()||!f.on||!f.drag||R.pointerId!==f.dragId)return;let T=R.pointerType==="touch"?.003:.0016,B=D=>Math.max(-150,Math.min(150,D));f.lookX-=B(R.clientX-f.lastX)*T,f.lookY-=B(R.clientY-f.lastY)*T,f.lastX=R.clientX,f.lastY=R.clientY}),addEventListener("pointerup",M),addEventListener("pointercancel",M),n.addEventListener("lostpointercapture",M),n.addEventListener("contextmenu",R=>{R.preventDefault(),f.drag&&M({pointerId:f.dragId})});let y=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function S(R){let T=R.clientX-g.cx,B=R.clientY-g.cy,D=Math.hypot(T,B),P=Math.min(D/g.R,1),U=D>0?T/D:0,O=D>0?B/D:0,X=P<.12?0:(P-.12)/.88;x.r=U*X,x.f=-O*X,y.style.transform=`translate(${(U*P*g.R).toFixed(1)}px, ${(O*P*g.R).toFixed(1)}px)`}function w(R){R&&R.pointerId!==g.id||(g.id=-1,x.f=x.r=0,r.classList.remove("live"),y.style.transform="")}r.addEventListener("pointerdown",R=>{if(h()||g.id>=0)return;E();let T=r.getBoundingClientRect();g.cx=T.left+T.width/2,g.cy=T.top+T.height/2,g.id=R.pointerId,r.classList.add("live");try{r.setPointerCapture(R.pointerId)}catch{}S(R),R.preventDefault()}),r.addEventListener("pointermove",R=>{R.pointerId===g.id&&S(R)}),r.addEventListener("pointerup",w),r.addEventListener("pointercancel",w),r.addEventListener("lostpointercapture",w),c&&E();function _(R){if(h())return;let B=R>0&&Math.abs(f.lookX)+Math.abs(f.lookY)<1e-7&&!H()?1:1-Math.exp(-R*14),D=f.lookX*B,P=f.lookY*B;f.lookX-=D,f.lookY-=P,f.yaw+=D,f.pitch=bo.clamp(f.pitch+P,-1.25,1.25);let U=f.yaw,O=f.pitch,X=Math.cos(O);f.push.f=(b.w?1:0)-(b.s?1:0)+x.f,f.push.r=(b.d?1:0)-(b.a?1:0)+x.r;let $=f.ground,j=$&&$.update(e.position,R),ne=!!(j&&j.walk),Q=ne?A.set(-Math.sin(U),0,-Math.cos(U)):A.set(-Math.sin(U)*X,Math.sin(O),-Math.cos(U)*X),oe=C.set(Math.cos(U),0,-Math.sin(U)),ee=W.set(0,0,0);b.w&&ee.add(Q),b.s&&ee.sub(Q),b.d&&ee.add(oe),b.a&&ee.sub(oe),(x.f||x.r)&&ee.addScaledVector(Q,x.f).addScaledVector(oe,x.r);let re=ee.lengthSq()>0,ce=d?d(e.position.x,e.position.z):0,ae=ce>.15?1-Math.min(1,Math.max(0,(e.position.y-ce-6)/14)):0,te=j?j.speed:18,F=te+(Math.min(te,9)-te)*ae;if(re){let N=ee.length();ee.multiplyScalar(F*Math.min(N,1)/N)}let V=re?4:6;if(re&&(u+=R,u>=.65&&i.classList.add("used")),f.vel.lerp(ee,1-Math.exp(-R*V)),!re&&f.vel.lengthSq()<1e-4&&f.vel.set(0,0,0),e.position.addScaledVector(f.vel,R),ne)$.constrain(e.position,f.vel,R);else{e.position.y<1.2&&(e.position.y=1.2,f.vel.y<0&&(f.vel.y=0));let N=e.position.x-14.5,q=e.position.z,Y=Math.hypot(N,q);Y>300&&(e.position.x=14.5+N*300/Y,e.position.z=q*300/Y)}f.roll=0,e.rotation.set(O,U,0,"YXZ"),$?.guiding||s(f.vel,ne),t.target.copy(e.position).addScaledVector(Q,60)}let p=new Set(["w","a","s","d"]);function z(R){return R instanceof Element&&!!R.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",R=>{if(h()||R.repeat||R.isComposing||R.metaKey||R.ctrlKey||R.altKey||z(R.target))return;let T=R.key.toLowerCase();if(T==="h"){f.ground?.guiding||m();return}p.has(T)&&(b[T]=!0,i.querySelector(`[data-key="${T}"]`).classList.add("held"),R.preventDefault())}),addEventListener("keyup",R=>{let T=R.key.toLowerCase();p.has(T)&&(b[T]=!1,i.querySelector(`[data-key="${T}"]`).classList.remove("held"))});let b={w:!1,a:!1,s:!1,d:!1};function k(){for(let R in b)b[R]=!1;i.querySelectorAll(".held").forEach(R=>R.classList.remove("held")),f.drag=!1,document.body.classList.remove("dragging"),f.lookX=f.lookY=0,f.vel.set(0,0,0),w()}addEventListener("blur",k),addEventListener("focusin",R=>{z(R.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let A=new K,C=new K,W=new K;function L(R){if(h()||!(b.w||b.a||b.s||b.d)||(e.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6))return;A.normalize(),C.set(-A.z,0,A.x);let T=Math.max(t.getDistance(),8)*.2*R;W.set(0,0,0),b.w&&W.addScaledVector(A,T),b.s&&W.addScaledVector(A,-T),b.d&&W.addScaledVector(C,T),b.a&&W.addScaledVector(C,-T),e.position.add(W),t.target.add(W);let B=t.target.x-14.5,D=t.target.z,P=Math.hypot(B,D);if(P>260){let U=260/P,O=new K(B*(U-1),0,D*(U-1));t.target.add(O),e.position.add(O)}}function H(){return b.w||b.a||b.s||b.d||!!(x.f||x.r)||f.drag||f.vel.lengthSq()>1e-4||Math.abs(f.lookX)+Math.abs(f.lookY)>1e-4}return{FLY:f,MOVE:x,KEYS:b,syncFromCamera:l,fly:_,walk:L,releaseMovement:k,enableTouch:E,active:H,get touchActive(){return v}}}function ih({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:s,onDprChange:a,light:c=!1,hooks:m={}}){let d=n||t.get("tier")==="phone"||c;d&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let h=L=>Math.min(L,c?1:d?1.5:2),i=h(devicePixelRatio),u=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||i,i)):i,f=u(),l=d?2e6:42e5,x=L=>{let H=innerWidth*innerHeight*L*L;return H>l?L*Math.sqrt(l/H):L},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:d?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function M(){e.setDrawingBufferSize(innerWidth,innerHeight,x(f)),a()}function y(L){f=L,M()}let g,S=!1;function w(){clearTimeout(g),S=!1,g=setTimeout(()=>{S=innerWidth>0&&innerHeight>0},100)}function _(){return S?(S=!1,M(),!0):!1}function p(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{i=h(devicePixelRatio),f=Math.min(u(),E),w(),p()},{once:!0})}p();function z(L){let H=[];if(L.dpr!==void 0){if(L.dpr>=f)return null;let R=E;E=L.dpr,y(Math.min(f,E)),H.push(()=>{E=R,y(Math.min(u(),E))})}if(L.mirror){let R=s();if(!R)return null;let T=R.width;R.setSize(L.mirror,L.mirror),H.push(()=>R.setSize(T,T))}if(L.shadow){let R=r.shadow;r.shadow=Math.min(r.shadow||4096,L.shadow),H.push(()=>{r.shadow=R})}if(L.mirrorHalf){let R=r.mirrorHalf;r.mirrorHalf=!0,H.push(()=>{r.mirrorHalf=R})}if(L.shadowHold){let R=r.shadowHold;r.shadowHold=!0,H.push(()=>{r.shadowHold=R})}if(L.kuwHalf&&m.kuwHalf){let R=m.kuwHalf(!0);H.push(()=>m.kuwHalf(R))}if(L.samples!==void 0&&m.samples){let R=m.samples(L.samples);H.push(()=>m.samples(R))}if(L.bladeNear!==void 0&&m.bladeNear){let R=m.bladeNear(L.bladeNear);H.push(()=>m.bladeNear(R))}return v.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let R of H)R();v.applied.splice(v.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let b=2e3,k=1e4;function A(L){return L.sort((H,R)=>H-R),L[Math.floor(L.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let L=[],H=0,R=performance.now(),T=B=>{let D=B-R;R=B,D>0&&D<200&&(L.push(D),H+=D),H>=b&&L.length>=30&&(v.period=Math.min(v.period,A(L)),L.length=0,H=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(T)};requestAnimationFrame(B=>{R=B,requestAnimationFrame(T)})}function C(L,H,R=20){if(L>=200||(v.dts.push(L),v.span+=L,v.span<b||v.dts.length<30))return;let T=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,A(T));let B=Math.max(1.5*v.period,R),D=0;for(let U of T)U>B&&D++;if(v.late=D/T.length,v.late>.2){if(v.calm=0,H-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let U=v.step++,O=z(v.ladder[U]);if(O){v.undo.push({i:U,undo:O}),v.lastDown=H;break}}return}v.calm=v.late<.02?v.calm+b:0;let P=v.undo[v.undo.length-1];v.calm<k||!P||(v.ups[P.i]||0)>=2||(v.undo.pop(),P.undo(),v.step=P.i,v.ups[P.i]=(v.ups[P.i]||0)+1,v.calm=0,v.lastStepUp=H)}return{memory:d,light:c,TIER:v,get dpr(){return f},fitDpr:x,applyDpr:y,tierApply:z,tierStep:C,wholeLadder:()=>{for(let L of v.ladder)z(L);v.step=v.ladder.length},requestResize:w,resizeForFrame:_,get resizePending(){return S}}}function ql(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function ch(e){let n=new Uint8Array(131072),o=30263;function r(i,u){let f=new Float32Array(i*u);for(let l=0;l<f.length;l++)o=Math.imul(o,1664525)+1013904223>>>0,f[l]=o/4294967296-.5;return(l,x)=>{let v=l*i/256,E=x*u/256,M=Math.floor(v),y=Math.floor(E),g=v-M,S=E-y,w=_=>f[_*i+M]*(1-g)+f[_*i+(M+1)%i]*g;return w(y)*(1-S)+w((y+1)%u)*S}}let s=r(256,256),a=r(108,132),c=r(36,95),m=r(21,18),d=i=>Math.min(255,Math.max(0,Math.round(127.5+255*i)));for(let i=0;i<256;i++)for(let u=0;u<256;u++){let f=2*(i*256+u),l=c(u,i);n[f]=d(.54*s(u,i)+.67*a(u,i)+.38*l),n[f+1]=d(1.08*m(u,i)+.46*l)}let h=new e.DataTexture(n,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}var Il=8,Gl=12,dy=2;function my(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/Gl))+1+Math.ceil((n*1.3+o/4)*r)):t}var Ul=(e,t=0)=>e+dy+2+t;function lh(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new at({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new pn,a=[],c=new Me,m=new Me,d=new K,h=new K,i=new bt,u=new bt,f=new K,l=0,x=0,v=!1,E=!1,M=new Me,y=new Me;for(let g=0;n&&g<Il;g++){let S=new _e(new Lo(2,2/Gl).translate(0,1-(2*g+1)/Gl,0),r);S.frustumCulled=!1,S.renderOrder=g,S.onBeforeRender=()=>{e.beginQuery(o,a[g]||=e.createQuery())},S.onAfterRender=()=>e.endQuery(o),s.add(S)}return{scene:s,get clear(){return l},line(g,S){if(!n)return S;if(v&&e.getQueryParameter(a[Il-1],e.QUERY_RESULT_AVAILABLE)){for(v=!1,l=0;!E&&l<Il&&!e.getQueryParameter(a[l],e.QUERY_RESULT);)l++;c.copy(M),m.copy(y),x=l?4:20}if(!l)return S;c.decompose(d,i,f),g.matrixWorld.decompose(h,u,f);let w=i.angleTo(u),_=d.distanceTo(h),p=.5*S*Math.abs(g.projectionMatrix.elements[5]);return w>.2||_>2||!m.equals(g.projectionMatrix)?(l=0,E=v,x=Math.min(x,4),S):my(l,S,w,_,p)},ask(g){return!n||v||e.isContextLost()||x-- >0?!1:(v=!0,E=!1,M.copy(g.matrixWorld),y.copy(g.projectionMatrix),!0)}}}function fh({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new $r(2,2,{minFilter:io,magFilter:io,colorSpace:wo,samples:t});o.depthTexture=new ei(2,2),o.depthTexture.type=I1;let r=new pn,s=new Q1(-1,1,1,-1,0,1),a=new at({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:ch(Te)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new Ee(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new _e(new Lo(2,2),a));let c=new at({defines:{FAST:0,CEL:0},uniforms:a.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),m=new pn;m.add(new _e(new Lo(2,2),c));let d=lh(e.getContext(),{tDepth:a.uniforms.tDepth,uNear:a.uniforms.uNear,uFar:a.uniforms.uFar}),h=0;function i(D,P,U){let O=e.autoClear;D.scissorTest=!1,e.setRenderTarget(D),e.clear(),D.scissor.set(0,0,D.width,Math.min(U,D.height)),D.scissorTest=!0,e.setRenderTarget(D),e.autoClear=!1,e.render(P,s),e.autoClear=O,D.scissorTest=!1}let u=n,f,l;function x(){let D=u?io:Ir,P={type:Gn,minFilter:D,magFilter:D,depthBuffer:!1,generateMipmaps:!1};f?.dispose(),l?.dispose(),f=new $r(2,2,{...P,minFilter:Ir,magFilter:Ir}),l=new $r(2,2,P)}x();let v=new at({glslVersion:sc,uniforms:{tA:{value:null},uStep:{value:new Ee}},vertexShader:`varying vec2 vUv;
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
      }`}),E=new at({glslVersion:sc,uniforms:{tA:{value:null},uStep:{value:new Ee}},vertexShader:v.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),M=new pn,y=new pn;M.add(new _e(new Lo(2,2),v)),y.add(new _e(new Lo(2,2),E));let g=(()=>{let D=e.getContext();return!!(D.getExtension("EXT_color_buffer_float")||D.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function S(){let D=e.getPixelRatio(),P=Math.floor(innerWidth*D),U=Math.floor(innerHeight*D);o.setSize(P,U);let O=u?.5:1;f.setSize(Math.ceil(P*O),Math.ceil(U*O)),l.setSize(f.width,f.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(P,U)}S();let w=null,_=D=>{w=D},p=null,z=D=>{p=D},b=[],k=D=>{b.push(D)};function A(D,P,U){C(D,P,U),p?.(o,P);for(let O of b)O(o,P)}function C(D,P,U){a.uniforms.uNear.value=P.near,a.uniforms.uFar.value=P.far,e.setRenderTarget(o),e.render(D,P);let O=w?w(o,P):o.texture;a.uniforms.tDiffuse.value=O;let X=g&&!U.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001,$=a.uniforms.uCel.value>.001?1:0,j=X&&!u&&!$&&U.skyline!==!1,ne=j?d.line(P,o.height):o.height,Q=h===2?ne:o.height,oe=Q<o.height;if(A.line=Q/o.height,X){let te=v.uniforms;te.tA.value=O,te.uStep.value.set(1/o.width,0),oe?i(f,M,Ul(Q,3)):(e.setRenderTarget(f),e.render(M,s)),E.uniforms.tA.value=f.texture,E.uniforms.uStep.value.set(0,1/f.height),oe?i(l,y,Ul(Q)):(e.setRenderTarget(l),e.render(y,s)),a.uniforms.tBox.value=l.texture}let ee=a.defines;(ee.FAST!==+X||ee.CEL!==$)&&(ee.FAST=+X,ee.CEL=$,a.needsUpdate=!0),e.setRenderTarget(null),ne<o.height&&!h&&(h=1,e.compileAsync(m,s).then(()=>{h=2},()=>{}));let re=j&&d.ask(P);if(!oe&&!re)return e.render(r,s);let ce=e.autoClear,ae=e.getPixelRatio();e.clear(),e.autoClear=!1,re&&e.render(d.scene,s),oe&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(Q+.5)/ae)),e.render(r,s),oe&&(e.setScissor(0,(Q+.5)/ae,o.width,o.height),e.render(m,s),e.setScissorTest(!1)),e.autoClear=ce}async function W(D,P,U=null,O=[]){let X=e.getRenderTarget(),$=D.fog;try{e.setRenderTarget(o);let j=U?e.compileAsync(L(U),P,D):e.compileAsync(D,P),ne=null;try{D.fog=null,ne=O.length&&e.compileAsync(L(O),P,D)}finally{D.fog=$}let Q=g&&Promise.all([M,y].map(ee=>e.compileAsync(ee,s)));e.setRenderTarget(null),a.defines.FAST=+g;let oe=e.compileAsync(r,s);await Promise.all([j,ne,Q,oe])}finally{e.setRenderTarget(X)}}let L=D=>({traverse:P=>D.forEach(P),traverseVisible(){}});function H(D,P,U){let O=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(L([D]),U,P)}finally{e.setRenderTarget(O)}}function R(D){o.samples!==D&&(o.samples=D,o.dispose())}function T(D){u!==!!D&&(u=!!D,x(),S())}return{material:a,skyline:d,resize:S,render:A,setDay:_,setOver:z,addOver:k,prepare:W,prepareOne:H,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:f.width,h:f.height,bpp:16}],setSamples:R,setKuwaharaHalf:T,get kuwaharaHalf(){return u},get samples(){return o.samples},get target(){return o}}}function z0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function uh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,r);return s<=8?1:1-z0(8,32,s)*(1-z0(.06,.16,(t.y-.02)/s))}function dh(e,t,n,o){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||t.y>10||t.y<.5)return n;let{width:a,height:c,data:m}=r,d=(t.x-s.x)*a/s.z-1,h=(t.z-s.y)*c/s.w-1;if(!(d>=-.5&&h>=-.5&&d<a-1&&h<c-1))return n;let i=Math.max(0,d),u=Math.max(0,h),f=Math.floor(i),l=Math.floor(u),x=i-f,v=u-l,E=4*(f+l*a)+3,M=E+4*a,y=m[E]+(m[E+4]-m[E])*x,g=m[M]+(m[M+4]-m[M])*x,S=8-(y+(g-y)*v)*(16/255),w=z0(2.9,6.3,S)*(1-z0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*w}var Ts=class e extends _e{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Js;let o=this,r=n.color!==void 0?new Ne(n.color):new Ne(8355711),s=n.textureWidth||512,a=n.textureHeight||512,c=n.clipBias||0,m=n.shader||e.ReflectorShader,d=n.multisample!==void 0?n.multisample:4,h=new Z1,i=new K,u=new K,f=new K,l=new Me,x=new K(0,0,-1),v=new ft,E=new K,M=new K,y=new ft,g=new Me,S=new Me,w=this.camera,_=new $r(s,a,{samples:d,type:Gn}),p=new Me;this.projectionInverse=p,n.soft&&(_.texture.generateMipmaps=!0,_.texture.minFilter=Gr,_.depthTexture=new ei(s,a));let z=new at({name:m.name!==void 0?m.name:"unspecified",uniforms:Y1.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});z.uniforms.tDiffuse.value=_.texture,z.uniforms.color.value=r,z.uniforms.textureMatrix.value=g,this.material=z,this.onBeforeRender=function(b,k,A){if(o.holdAll&&!o.holdDirection||(u.setFromMatrixPosition(o.matrixWorld),f.setFromMatrixPosition(A.matrixWorld),l.extractRotation(o.matrixWorld),i.set(0,0,1),i.applyMatrix4(l),E.subVectors(u,f),E.dot(i)>0))return;if(E.reflect(i).negate(),E.add(u),l.extractRotation(A.matrixWorld),x.set(0,0,-1),x.applyMatrix4(l),x.add(f),M.subVectors(u,x),M.reflect(i).negate(),M.add(u),w.position.copy(E),o.holdAll){w.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(S),g.multiply(w.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(w.up.set(0,1,0),w.up.applyMatrix4(l),w.up.reflect(i),w.lookAt(M),w.far=A.far,w.updateMatrixWorld(),w.projectionMatrix.copy(A.projectionMatrix),w.projectionMatrix.elements[8]*=-1,o.margin>1){let T=w.projectionMatrix.elements,B=o.margin;T[0]/=B,T[5]/=B,T[8]/=B,T[9]/=B}{let T=w.projectionMatrix.elements,B=T[14]/(T[10]-1),D=6e4;T[10]=-(D+B)/(D-B),T[14]=-2*D*B/(D-B)}S.copy(w.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(w.projectionMatrix),g.multiply(w.matrixWorldInverse),g.multiply(o.matrixWorld),h.setFromNormalAndCoplanarPoint(i,u),h.applyMatrix4(w.matrixWorldInverse),v.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=w.projectionMatrix;if(y.x=(Math.sign(v.x)+C.elements[8])/C.elements[0],y.y=(Math.sign(v.y)+C.elements[9])/C.elements[5],y.z=-1,y.w=(1+C.elements[10])/C.elements[14],v.multiplyScalar(2/v.dot(y)),C.elements[2]=v.x,C.elements[6]=v.y,C.elements[10]=v.z+1-c,C.elements[14]=v.w,o.holdTexture)return;p.copy(C).invert(),o.visible=!1;let W=b.getRenderTarget(),L=b.xr.enabled,H=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(_),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(k,w),b.xr.enabled=L,b.shadowMap.autoUpdate=H,b.setRenderTarget(W);let R=A.viewport;R!==void 0&&b.state.viewport(R),o.visible=!0},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),o.material.dispose()}}};Ts.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function mh(e){let t=null,n=!1,o=!1,r=!1,s=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(c){return c||(o=r=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(c){t||c<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),s=c+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function ph(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}var no={every:8,at:[-15.4,-11.9],out:[-.765,-.644],near:7.2,wider:.28,comes:7,goes:2.6,up:.0085,down:.0035},{floor:py,min:Vl,max:$l,sin:hy}=Math,As=(e,t,n)=>(n=Vl(1,$l(0,(n-e)/(t-e))),n*n*(3-2*n)),vy=e=>.8+.2*hy(e*2.399),xy=.32,hh=.3;function gy(e){let t=e/no.every-xy,n=py(t),o=t-n,r=vy(n);return{rise:(no.up*r+no.down)*As(0,hh,o)*(1-As(hh,1,o))-no.down*1,shine:r*As(.03,.22,o)*(1-As(.34,.86,o))}}function vh(e){let t=0,n=null;return{want:0,get strength(){return t},tick(o){let r=n===null?0:Vl(.1,$l(0,o-n));if(n=o,t=this.want?Vl(1,t+r/no.comes):$l(0,t-r/no.goes),!t)return e.x&&e.set(0,0,0,0),0;let s=As(0,1,t),{rise:a,shine:c}=gy(o);return e.set(s,o/no.every,c,0),s*a}}}var Rr=e=>{let t=String(e);return t.includes(".")?t:t+"."},xh=`uniform vec4 uSwell;

      vec3 swellAt(vec2 w,float coast,float px){
        vec2 q=w-vec2(${no.at.map(Rr)}), o=vec2(${no.out.map(Rr)}); float off=dot(q,o), along=dot(q,vec2(-o.y,o.x));
        off+=(2.6*sin(along*.041+.9)+1.1*sin(along*.113+1.7+uTime*.03))*smoothstep(4.,40.,off); off=max(mix(coast,off,smoothstep(2.,7.6,coast)),0.);
        float beat=uSwell.y+log(1.+off*${Rr(no.wider)}/${Rr(no.near)})/${Rr(no.wider)}, id=floor(beat), f=fract(beat), wide=${Rr(no.near)}+${Rr(no.wider)}*off;
        float k=uSwell.x*(.80+.20*sin(id*2.399))*(.62+.76*vnoise(vec2(along/(wide*2.6)+id*5.3,id*3.1)))*smoothstep(5.,16.,wide/px)*(1.-smoothstep(260.,620.,off));
        float soft=.034+1.5*px/wide, brow=smoothstep(.49-soft,.49+soft,f+.030*(vnoise(vec2(along/(wide*.30)+id*3.7,2.+uTime*.06))-.5)), light=brow*(.30+.70*(1.-smoothstep(.49,.60,f)))*(1.-smoothstep(.52,.97,f)), dash=vnoise(vec2(along/(wide*.85)-uTime*.05+id*9.7,f*5.+id*2.3));
        return vec3(k*sin(6.2831853*f),k*light*(.45+.85*smoothstep(.30,.74,dash)),k*smoothstep(.12,.46,f)*(1.-brow));
      }
`;function gh({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:s,boatWaterline:a,sun:c,dev:m=[],ground:d=null,mirror:{MIRROR:h,MIRROR_KEEP:i,LOD:u,knobs:f,applyBladeLod:l,skip:x=[],leaf:v=null,holdFrame:E=null,lods:M=null}}){let y=new Ts(new ni(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});y.margin=o?1.12:1;{let R=e.getContext();!R.getExtension("EXT_color_buffer_float")&&!R.getExtension("EXT_color_buffer_half_float")&&(y.getRenderTarget().texture.type=Ur)}y.rotation.x=-Math.PI/2,y.position.set(14.5,.02,0);let g=y.material;g.uniforms.uSwell={value:new ft};let S=y.userData.swell=vh(g.uniforms.uSwell.value);g.uniforms.uTime=r,g.uniforms.uAway={value:0},Object.assign(g.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShNear:s.near,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),g.uniforms.uBoatPointCount={value:0},g.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new K)},g.uniforms.uBoatCenter={value:new Ee},a.then(R=>{yy(R).forEach((T,B)=>g.uniforms.uBoatPlanes.value[B].set(...T)),g.uniforms.uBoatCenter.value.set(...R.center),g.uniforms.uBoatPointCount.value=R.polygon.length}).catch(R=>console.error(R));let w=y.getRenderTarget();y.userData.mirror={width:512,setSize(R){this.width=R,this.shape()},shape(){let R=o?Math.sqrt(bo.clamp(t.aspect,.4,2.5)):1,T=4*Math.round(this.width*R/4),B=4*Math.round(this.width/R/4);(T!==w.width||B!==w.height)&&w.setSize(T,B)}};let _=mh(e.getContext()),p=-1/0;Object.assign(g.uniforms,{tMirrorDepth:{value:w.depthTexture},uMirrorProjInv:{value:y.projectionInverse},uMirrorRad:{value:new Ee(1,1)},uMirrorSize:{value:new Ee(w.width,w.height)},uSoft:{value:new Ee(.008,1)}}),g.uniforms.uSun=c;let z=Array.from({length:6},()=>new ft(0,0,0,0));g.uniforms.uRip={value:z},g.uniforms.uGlitter={value:new ft(.1,1.05,.14,.78)},Object.assign(g.uniforms,{uBoatAxis:Ze.axis,uBoatHeave:Ze.heave,uBoatRoll:Ze.roll,uBoatPitch:Ze.pitch}),g.uniforms.uCamF={value:new Ee(0,-1)},g.uniforms.uVfov={value:bo.degToRad(t.fov)},g.uniforms.uCamPitch={value:0},d&&Object.assign(g.uniforms,d.uniforms,{uBedTile:Yr.bed}),o&&(g.defines=Object.assign(g.defines||{},{CHEAP_WATER:""}));for(let R of m)g.defines=Object.assign(g.defines||{},{["WDEV_"+R.toUpperCase()]:""});y.updateMatrixWorld(!0),g.uniforms.uSeaWorldInverse={value:y.matrixWorld.clone().invert()},g.polygonOffset=!1,d&&(g.blending=W1,g.blendSrcAlpha=N1,g.blendDstAlpha=O1),g.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${d?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${d?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*uo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,g.fragmentShader=`
    ${Xt}
    ${d?`#define WATER_GROUND
`+vn+gf:""}
    ${fd}
    ${Bf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${cs}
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
    ${xh}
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



      float ashore = 1.0 - smoothstep(60.0, 105.0, length(cameraPosition.xz - vec2(14.5, 0.0))), peach = 0.0;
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
          int n = 12; float sum = 0.0;
          for (int i = 0; i < 12; i++) {
            if (still && i == 5 && (sum < 0.02 || sum > 4.98)) { n = 5; break; }
            float at = still ? float(11 - i) : float(i), r = sqrt((at + 0.5) / 12.0), a = a0 + at * 2.39996323;
            sum += sceneBilinear(c.xy + bend + (rM / BOX) * r * vec2(cos(a), sin(a)), c, vWaterSlope, 1.0);
          }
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
        col = mix(col, mix(thing, base, .20), near_*by*mix(.84, .22, smoothstep(.05,1.25,tall))*mix(.86,1.,smoothstep(.34,.64,chop)));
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
    }`;{let R=y.onBeforeRender,T=new Pt,B=new Me,D=[];y.drawMirror=function(...U){if(f.noMirror)return;let O=f.mirrorHoldMode!=="texture";y.holdAll=k&&O,y.holdDirection=f.mirrorHoldMode==="direction",y.holdTexture=k&&!O,k||y.userData.mirror.shape();let X=()=>{R.apply(this,U);let Q=y.camera.projectionMatrix.elements;g.uniforms.uMirrorRad.value.set(Q[0]/2,Q[5]/2),g.uniforms.uMirrorSize.value.set(w.width,w.height)};if(k){(!y.holdAll||y.holdDirection)&&X();return}A.copy(t.matrixWorld),C.copy(t.projectionMatrix),p=performance.now(),M&&M.mirror(),h.value=1;let $=s.lite.value;$&&f.mirrorPlain!==!1&&(s.lite.value=2);let j=i.value;f.mirrorKeep===void 0&&(i.value=dh(d,t.position,j,o));let ne=f.mirrorKeep===void 0?uh(d,t.position):0;l(t,i.value,u.value>=.5,f.lodRangeOff,!0,ne),v&&v.mirror();for(let Q of x)D.push(Q.visible),Q.visible=!1;try{X()}finally{h.value=0,s.lite.value=$,i.value=j;for(let Q=x.length-1;Q>=0;Q--)x[Q].visible=D.pop();v&&v.main(),M&&M.main(),l(t,1,u.value>=.5,f.lodRangeOff)}};let P=n.onAfterShadows;n.onAfterShadows=function(U,O,X){P&&P.apply(this,arguments),!(X!==t||!y.visible)&&(B.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),T.setFromProjectionMatrix(B),(!y.frustumCulled||T.intersectsObject(y))&&y.drawMirror(U,O,X))},y.onBeforeRender=function(U,O,X){X===t&&_.begin(performance.now())},y.onAfterRender=function(U,O,X){X===t&&_.end()}}y.renderOrder=1,n.add(y);let b=new K,k=!1,A=new Me,C=new Me,W=()=>f.mirrorHold!==void 0&&f.mirrorHold!==null?!!f.mirrorHold:(f.mirrorHalf!==void 0?f.mirrorHalf:o)&&!f.mirrorEveryFrame&&!!(E?E():(L++&1)===1),L=0;function H(R,T,B=!1,D=null){let P=D?Math.hypot(R.position.x-D.x,R.position.z-D.z):1/0,U=B?0:bo.smoothstep(P,3.2,6.4);T.value=y.position.y=.02+U*(Lf(g.uniforms.uTime.value)-.02)+S.tick(g.uniforms.uTime.value),y.updateMatrixWorld(),g.uniforms.uSeaWorldInverse.value.copy(y.matrixWorld).invert(),R.updateWorldMatrix(!0,!1);let O=A.equals(R.matrixWorld)&&C.equals(R.projectionMatrix),X=_.update(O),$=performance.now()-p;f.mirrorHold!=null||f.mirrorEveryFrame||f.mirrorHalf===!1?k=W()&&(f.mirrorHold!=null||O):k=ph(O,X,$,o,W()),!(k&&f.mirrorHoldMode!=="texture")&&(R.getWorldDirection(b),y.material.uniforms.uCamPitch.value=Math.min(Math.max(-b.y,0),1),y.material.uniforms.uVfov.value=bo.degToRad(R.fov),b.y=0,b.lengthSq()>1e-6&&(b.normalize(),y.material.uniforms.uCamF.value.set(b.x,b.z)))}return{mesh:y,updateCamera:H,ripples:z,swell:S}}function yy({polygon:e,center:t}){return e.map(([n,o],r)=>{let[s,a]=e[(r+1)%e.length],c=Math.hypot(s-n,a-o);if(!c)return[0,0,1];let m=(a-o)/c,d=(n-s)/c;return[m,d,m*(n-t[0])+d*(o-t[1])]})}var k0=.008333333333333333,jl=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function yh(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function bh(){return{remainder:0,trunk:yh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>yh(.53+.3*jl(t),.48+.12*jl(t+9),.95+.35*jl(t+3),2.2))}}function wh(e,t,n,o){let r=Math.hypot(...t),s=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let c=0;c<2;c++)e.a[c]=s*t[c]-a*e.d[c]-2*e.damping*e.w*e.v[c]-.24*(n?.[c]||0),e.v[c]+=e.a[c]*o,e.d[c]+=e.v[c]*o}function Sh(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=k0;)wh(e.trunk,n,null,k0),e.branches.forEach((r,s)=>wh(r,o[s],e.trunk.a,k0)),e.remainder-=k0}var Rs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function Mh({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new Ee,bbox:null,dynamics:bh(),uTrunk:{value:new Ee},uBranch:{value:Array.from({length:6},()=>new Ee)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Ee},uWidth:{value:12},init(m){this.bbox?this.bbox.union(m):this.bbox=m.clone(),m=this.bbox,this.base=m.min.y,this.height=m.max.y-m.min.y,this.cx=(m.min.x+m.max.x)/2,this.cz=(m.min.z+m.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(m.max.x-m.min.x,m.max.z-m.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(m){let d=e();d.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let i=Array.from({length:6},(u,f)=>{let l=f*2.39996323;return d.at(this.cx+Math.cos(l)*this.uWidth.value*.3,this.base+this.height*(.42+f*.095),this.cz+Math.sin(l)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Sh(this.dynamics,m,h,i),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((u,f)=>u.fromArray(this.dynamics.branches[f].d))}},o={centers:{value:Rs.centers.map(m=>new K(m[0],m[1],m[2]))},radii:{value:Rs.radii.map(m=>new K(...m))},right:{value:new K(...Rs.right)},depth:{value:new K(...Rs.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function s(m){if(m&&m.isCompressedTexture){m.userData.bled=!0;return}if(!m||!m.image||m.userData.bled)return;let d=performance.now(),h=m.image.width,i=m.image.height,u=document.createElement("canvas");u.width=h,u.height=i;let f=u.getContext("2d",{willReadFrequently:!0});f.drawImage(m.image,0,0);let l=f.getImageData(0,0,h,i),x=l.data,v=h*i,E=new Float32Array(v),M=0,y=0,g=0,S=0;for(let b=0;b<v;b++){let k=x[b*4],A=x[b*4+1],C=x[b*4+2],W=(Math.max(k,A,C)-Math.min(k,A,C))/255,L=Math.min(Math.max((W-.05)/.07,0),1),H=L*L*(3-2*L);E[b]=H,H>.95&&(M+=k,y+=A,g+=C,S++)}let w=M/Math.max(S,1),_=y/Math.max(S,1),p=g/Math.max(S,1),z=228;for(let b=0;b<v;b++){let k=E[b],A=b*4;if(k<.5)x[A]=w,x[A+1]=_,x[A+2]=p;else if(k<1)for(let C=0;C<3;C++)x[A+C]=Math.min(255,Math.max(0,(x[A+C]-(1-k)*z)/k));x[A+3]=Math.round(k*255)}f.putImageData(l,0,0),m.image=u,m.needsUpdate=!0,m.userData.bled=!0,console.info(`leaf atlas: ${S} leaf texels of ${v}, backdrop -> (${w|0},${_|0},${p|0}), ${(performance.now()-d).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:s,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Eh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:s}){let a=new mn,c={base:new K(-.84,-.242,-.485).normalize(),light:null,t:.5};{let u=new uf("#ffedd2",.55);u.castShadow=!0,u.shadow.mapSize.set(4096,4096);let f=u.shadow.camera;f.left=-uo.half,f.right=uo.half,f.top=uo.half,f.bottom=-uo.half,f.near=uo.near,f.far=uo.far,u.shadow.bias=-8e-5,u.shadow.normalBias=.055;let l=new jr;l.position.set(8,2,0),a.add(l),u.target=l,a.add(u),a.add(new ff("#f4f2e8","#aeb492",.45)),c.light=u,m(.5)}function m(u){c.t=u;let f=(u-.5)*Math.PI*.85,l=c.base.clone().applyAxisAngle(new K(0,1,0),f);t.value.copy(l).negate(),c.light.position.copy(l.multiplyScalar(-420)).add(c.light.target.position)}function d(u){n.value=u?1:0,o.value=u?1:0,u?e.add(a):e.remove(a)}function h(){if(!c.light)return;let u=s.shadow||4096;if(u!==c.light.shadow.mapSize.x){c.light.shadow.mapSize.set(u,u),c.light.shadow.map&&(c.light.shadow.map.dispose(),c.light.shadow.map=null);let f=4096/u;c.light.shadow.bias=-8e-5*f,c.light.shadow.normalBias=.055*f}}function i(){c.light&&(c.light.shadow.map&&(r.map.value=c.light.shadow.map.texture,r.matrix.value.copy(c.light.shadow.matrix),r.size.value.copy(c.light.shadow.mapSize)),r.on.value=a.parent===e&&c.light.shadow.map?r.strength??1:0)}return{SUN:c,sunRig:a,placeSun:m,setLiveLight:d,updateShadowMapSize:h,updateShadowUniforms:i}}var by=18/36;function T0(e){return 2*Math.atan(by/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(T0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var _h=-.135;function Sy(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(_h+t*(-.2068-_h))*n}var My=.122;function zh({canvas:e}){let t=new Js(T0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:My,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,Sy(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new K(3,4.45,120),s=new K(8,4.45,0);t.position.copy(r);let a=null,c=null,m={target:s.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(m.target)};e.style.touchAction="none";let d=()=>c||=import("./OrbitControls-AWVGPPT2.js").then(({OrbitControls:M})=>{let y=new M(t,e);y.target=m.target,y.enableDamping=!0,y.dampingFactor=.06,y.minDistance=6,y.maxDistance=320,y.maxPolarAngle=Math.PI*.495,y.enabled=!h.on,a=y}),h=null,i=()=>{};function u(M){h=M.FLY,i=()=>M.syncFromCamera()}function f(M,y,g,S,w,_){return t.position.set(M,y,g),t.lookAt(S,w,_),i(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function l(M){if(h.on=M==="fly",h.on)m.update(),i(),a&&(a.enabled=!1);else{let g=new K;t.getWorldDirection(g),m.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=h.fov0,o(),a?(a.enabled=!0,a.update()):d().catch(S=>{c=null,console.error("the orbit camera did not load",S)})}let y=document.getElementById("c-cam");y&&y.value!==M&&(y.value=M)}function x(){a&&(a.enabled=!1),t.position.copy(r),m.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=T0(t.aspect),o(),t.updateProjectionMatrix(),h.on=!0,i();let M=document.getElementById("c-cam");M&&(M.value="fly")}let v=1.33;function E(){x(),t.position.lerpVectors(s,r,v),m.target.copy(s)}return{camera:t,controls:m,heroFov:T0,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:v,LOOKAT:f,setCamMode:l,restoreHero:x,restoreDefault:E,bindFly:u}}var Yt=.008333333333333333,Ey=Yt*Yt,Kl=Math.exp(-1.1*Yt),_y=28,Ls=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let d of r)this.inv[d]=0;this.pins=r;let s=[];this.accumulator=0,this.time=0;let a=(d,h,i)=>{let u=Math.hypot(...[0,1,2].map(f=>o[d*3+f]-o[h*3+f]));s.push({a:d,b:h,length:u,compliance:i})};for(let d=0;d<n;d++)for(let h=0;h<t;h++){let i=d*t+h;h+1<t&&a(i,i+1,1e-8),d+1<n&&a(i,i+t,1e-8),h+1<t&&d+1<n&&(a(i,i+t+1,5e-8),a(i+1,i+t,5e-8)),h+2<t&&a(i,i+2,2e-4),d+2<n&&a(i,i+2*t,2e-4)}let c=s.filter(d=>this.inv[d.a]+this.inv[d.b]>0),m=c.length;this.ends=new Int32Array(m*2),this.length=new Float64Array(m),this.alpha=new Float64Array(m),this.lambda=new Float64Array(m),this.share=new Float64Array(m),this.give=new Float64Array(m*2),c.forEach((d,h)=>{this.give[h*2]=this.inv[d.a],this.give[h*2+1]=this.inv[d.b],this.ends[h*2]=d.a*3,this.ends[h*2+1]=d.b*3,this.length[h]=d.length,this.alpha[h]=d.compliance/Ey,this.share[h]=1/(this.inv[d.a]+this.inv[d.b]+this.alpha[h])}),this.taut=s.filter(d=>d.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let d=0;d<this.inv.length;d++){let h=r[0],i=1/0;for(let u of r){let f=Math.hypot(...[0,1,2].map(l=>o[d*3+l]-o[u*3+l]));f<i&&(i=f,h=u)}this.tetherPin[d]=h*3,this.tetherLength[d]=i*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=Yt;)this.substep(n,o),this.accumulator-=Yt}substep(t,n){let{x:o,previous:r,velocity:s,inv:a,rest:c,nx:m,ny:d}=this,h=a.length;r.set(o),this.time+=Yt;let i=this.time*2.6,u=this.time*4.3,f=this.time*7.1;for(let _=0,p=0,z=0;_<h;_++,++z===m&&(z=0,p++)){let b=_*3;if(!a[_]){o[b]=c[b],o[b+1]=c[b+1],o[b+2]=c[b+2],s[b]=s[b+1]=s[b+2]=0;continue}let k=z>0?b-3:b,A=z+1<m?b+3:b,C=p>0?b-3*m:b,W=p+1<d?b+3*m:b,L=r[A]-r[k],H=r[A+1]-r[k+1],R=r[A+2]-r[k+2],T=r[W]-r[C],B=r[W+1]-r[C+1],D=r[W+2]-r[C+2],P=H*D-R*B,U=R*T-L*D,O=L*B-H*T,X=Math.sqrt(P*P+U*U+O*O)||1;P/=X,U/=X,O/=X;let $=t(r[b],r[b+1],r[b+2]),j=$[0],ne=$[1],Q=j-s[b],oe=-s[b+1],ee=ne-s[b+2],re=Q*P+oe*U+ee*O,ce=Math.sqrt(j*j+ne*ne),ae=Math.max(0,Math.min(1,(3.5-ce)/1.5)),te=1+3*ae*ae*(3-2*ae),F=c[b]*.72+c[b+2]*.61,V=ae*Math.min(1.3,ce*1.35)*(.95*Math.sin(i+F+c[b+1]*.65)+.28*Math.sin(u+F*1.7-c[b+1]*1.2)+.95*(p/d)*(p/d)*Math.sin(f-F*9+p*.8)),N=re+V,q=Math.max(-28,Math.min(28,1.05*te*N*Math.abs(N))),Y=(.06+.18*Math.min(10,Math.sqrt(Q*Q+oe*oe+ee*ee)))*(1+.4*ae);s[b]=(s[b]+(q*P+Y*(Q-re*P))*Yt)*Kl,s[b+1]=(s[b+1]+(q*U+Y*(oe-re*U)-9.81)*Yt)*Kl,s[b+2]=(s[b+2]+(q*O+Y*(ee-re*O))*Yt)*Kl,o[b]+=s[b]*Yt,o[b+1]+=s[b+1]*Yt,o[b+2]+=s[b+2]*Yt}let{ends:l,give:x,length:v,alpha:E,lambda:M,share:y,tetherPin:g,tetherLength:S}=this,w=v.length;M.fill(0);for(let _=0;_<_y;_++){for(let p=0;p<w;p++){let z=l[p*2],b=l[p*2+1],k=o[b]-o[z],A=o[b+1]-o[z+1],C=o[b+2]-o[z+2],W=Math.sqrt(k*k+A*A+C*C)||1e-9,L=(v[p]-W-E[p]*M[p])*y[p];M[p]+=L;let H=L/W,R=x[p*2]*H,T=x[p*2+1]*H;o[z]-=R*k,o[z+1]-=R*A,o[z+2]-=R*C,o[b]+=T*k,o[b+1]+=T*A,o[b+2]+=T*C}for(let p=0;p<h;p++)if(a[p]){let z=p*3,b=g[p],k=S[p],A=o[z]-c[b],C=o[z+1]-c[b+1],W=o[z+2]-c[b+2],L=A*A+C*C+W*W;if(L>k*k){let H=k/Math.sqrt(L);o[z]=c[b]+A*H,o[z+1]=c[b+1]+C*H,o[z+2]=c[b+2]+W*H}o[z+1]<n&&(o[z+1]=n)}}for(let _=0;_<h;_++)if(a[_]){let p=_*3;s[p]=(o[p]-r[p])/Yt,s[p+1]=(o[p+1]-r[p+1])/Yt,s[p+2]=(o[p+2]-r[p+2])/Yt}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function kh(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),zy(e)}function zy(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Me).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new Xe().setFromObject(e)}function Th(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[a,c,m]=[t[s]*3,t[s+1]*3,t[s+2]*3],d=(i,u,f)=>e[i+f]-e[u+f],h=[0,1,2].map(i=>{let u=(i+1)%3,f=(i+2)%3;return d(m,c,u)*d(a,c,f)-d(m,c,f)*d(a,c,u)});for(let i of[a,c,m])for(let u=0;u<3;u++)r[i+u]+=h[u]}for(let s=0;s<r.length;s+=3){let a=1/(Math.hypot(r[s],r[s+1],r[s+2])||1);r[s]*=a,r[s+1]*=a,r[s+2]*=a}for(let s=0;s<e.length/3;s++){let a=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),c=n.get(a);if(!c){n.set(a,[[s]]);continue}let m=c.find(([d])=>r[d*3]*r[s*3]+r[d*3+1]*r[s*3+1]+r[d*3+2]*r[s*3+2]>.15);m?m.push(s):c.push([s])}for(let s of n.values())for(let a of s)a.length>1&&o.push(a.length,...a);return Int32Array.from(o)}function Ah(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,s=0,a=n+1+t[n];for(let m=n+1;m<a;m++){let d=t[m]*3;o+=e[d],r+=e[d+1],s+=e[d+2]}let c=1/(Math.sqrt(o*o+r*r+s*s)||1);o*=c,r*=c,s*=c;for(let m=n+1;m<a;m++){let d=t[m]*3;e[d]=o,e[d+1]=r,e[d+2]=s}}}function ky(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),s=new Float64Array(r.length),a=new Float64Array(o.length);for(let c=0;c<o.length;c++){let m=n[c];o[c]=m.id,a[c]=m.blend,r.set(m.keys,c*4),s.set(m.weights,c*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:s,blend:a}})}var Ty=1/30;function Rh(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let s=this.bind(o),a=performance.now();for(;!s.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(o){let r=o.geometry,s=r.attributes.position,a=Float32Array.from(s.array),c=s.count;o.updateWorldMatrix(!0,!1);for(let L=0;L<c;L++)a[L*3+1]=-s.getZ(L),a[L*3+2]=s.getY(L);let m=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),d=new e.Vector3(1,0,0).transformDirection(m),h=new e.Vector3(d.z,0,-d.x),i=L=>.208+.12*L*L,u=new Uint8Array(c),f=Int32Array.from({length:c},(L,H)=>H),l=L=>{for(;f[L]!==L;)f[L]=f[f[L]],L=f[L];return L},x=(L,H)=>{u[L]&&u[H]&&(f[l(L)]=l(H))},v=new Map;for(let L=0;L<c;L++){L%2048||(yield);let H=a[L*3],R=a[L*3+2];if(u[L]=Math.abs(H)<.858&&R<i(H)-.012,!u[L])continue;let T=H>.704?1:0,B=Math.round(H*1e4),D=Math.round(a[L*3+1]*1e4),P=Math.round(R*1e4),U=Math.abs(B)<5e4&&Math.abs(D)<5e4&&Math.abs(P)<5e4?(((B+5e4)*100001+(D+5e4))*100001+(P+5e4))*2+T:`${B},${D},${P},${T}`;v.has(U)?x(L,v.get(U)):v.set(U,L)}let E=r.index?.array||Uint32Array.from({length:c},(L,H)=>H);for(let L=0;L<E.length;L+=3)for(let H=0;H<3;H++){!H&&!(L%6144)&&(yield);let R=E[L+H],T=E[L+(H+1)%3];a[R*3]>.704==a[T*3]>.704&&x(R,T)}let M=new Map;for(let L=0;L<c;L++){if(L%4096||(yield),!u[L])continue;let H=l(L);M.has(H)||M.set(H,[]),M.get(H).push(L)}let y=[...M.values()].filter(L=>L.length>150),g=.004,S=.003,w=new Map,_=new Uint8Array(c),p=(L,H,R)=>Math.abs(L)<5e4&&Math.abs(H)<5e4&&Math.abs(R)<5e4?((L+5e4)*100001+(H+5e4))*100001+(R+5e4):`${L},${H},${R}`,z=0;for(let L=0;L<y.length;L++)for(let H of y[L]){z++%1024||(yield),_[H]=1;let R=p(Math.floor(a[H*3]/g),Math.floor(a[H*3+1]/g),Math.floor(a[H*3+2]/g));w.has(R)||w.set(R,[]),w.get(R).push({id:H,garment:L})}for(let L=0;L<c;L++)if(u[L]&&!_[L]){z++%384||(yield);let H=a[L*3],R=a[L*3+1],T=a[L*3+2],B=Math.floor(H/g),D=Math.floor(R/g),P=Math.floor(T/g),U=-1,O=S*S;for(let X=-1;X<=1;X++)for(let $=-1;$<=1;$++)for(let j=-1;j<=1;j++)for(let ne of w.get(p(B+X,D+$,P+j))||[]){let Q=ne.id*3,oe=H-a[Q],ee=R-a[Q+1],re=T-a[Q+2],ce=oe*oe+ee*ee+re*re;ce<O&&(O=ce,U=ne.garment)}U>=0&&y[U].push(L)}yield,kh(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let b=new Int8Array(c).fill(-1);y.forEach((L,H)=>{for(let R of L)b[R]=H});let k=this.line=Fu(r,L=>b[L]>=0);r.index&&r.setIndex(k.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let A=[];for(let L of y){let H=1/0,R=-1/0,T=1/0;for(let ne of L)H=Math.min(H,a[ne*3]),R=Math.max(R,a[ne*3]),T=Math.min(T,a[ne*3+2]);let B=m.getMaxScaleOnAxis(),D=(R-H)*B,P=Math.max(5,Math.ceil(D/.09)+1),U=Math.max(5,Math.ceil((i((H+R)/2)-T)*B/.09)+1),O=[],X=new e.Vector3;for(let ne=0;ne<U;ne++)for(let Q=0;Q<P;Q++){let oe=H+(R-H)*Q/(P-1),ee=ne/(U-1);X.set(oe,0,i(oe)+(T-i(oe))*ee).applyMatrix4(m),O.push(...X.toArray())}let $=new Ls({nx:P,ny:U,positions:O,pins:[0,P-1]}),j=[];for(let ne of L){z++%1024||(yield);let Q=a[ne*3],oe=a[ne*3+2],ee=Math.max(0,Math.min(P-1.00001,(Q-H)/(R-H)*(P-1))),re=Math.max(0,Math.min(U-1.00001,(i(Q)-oe)/(i(Q)-T)*(U-1))),ce=Math.floor(ee),ae=Math.floor(re),te=ee-ce,F=re-ae,V=[ae*P+ce,ae*P+ce+1,(ae+1)*P+ce,(ae+1)*P+ce+1],N=[(1-te)*(1-F),te*(1-F),(1-te)*F,te*F],q=(i(Q)-oe)*B,Y=Math.min(1,Math.max(0,(q-.03)/.09));j.push({id:ne,keys:V,weights:N,blend:Y})}this.garments.push({patch:$,binding:j,normal:h}),A.push({ids:L,w:(R-H)*B,x:(H+R)/2,at:ne=>[(a[ne*3]-H)*B,(i(a[ne*3])-a[ne*3+2])*B]})}yield;let C=Du(c,A.sort((L,H)=>L.x-H.x),r.index?.array),W=A.map(L=>{let H=Math.ceil(L.w*100)+1,R=new Float64Array(H),T=new Uint16Array(H);for(let B of L.ids)if(C[B*4+1]<900){let P=Math.min(H-1,Math.floor(C[B*4]/100));R[P]+=C[B*4+2],T[P]++}return B=>{let D=B*100-.5,P=Math.floor(D),U=O=>{for(let X=0;X<9;X++)for(let $ of[O-X,O+X])if($>=0&&$<H&&T[$])return R[$]/T[$];return 0};return U(P)+(U(P+1)-U(P))*(D-P)}});for(let L of k.strays){let H=-1,R=null,T=.1;A.forEach((B,D)=>{let P=B.at(L),U=Math.max(-P[0],P[0]-B.w,0);(U<T||U===T&&H>=0&&B.w<A[H].w)&&(T=U,H=D,R=[Math.min(B.w,Math.max(0,P[0])),Math.max(0,P[1])])}),H>=0&&(C[L*4]=R[0]*1e4,C[L*4+1]=R[1]*1e4,C[L*4+2]=W[H](R[0]),C[L*4+3]=H+2)}r.setAttribute("aCloth",new e.BufferAttribute(C,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((L,H)=>L+H.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(h){console.warn("cloth worker unavailable, solving on the main thread",h);return}let s=this.mesh.geometry,a=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(h,i)=>i);r.onmessage=h=>{let i=h.data;if(i.type==="ready"){this.affected=i.affected,this.normal.array.set(i.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(i.type==="result"){let u=new Float32Array(i.data),f=u.length,l=this.from;if(!this.to)this.from=u.slice();else if(this.alpha===1)this.from=this.to;else{let E=this.from,M=this.to,y=this.alpha;for(let g=0;g<f;g++)E[g]+=(M[g]-E[g])*y;l=M}let x=performance.now(),v=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=u,this.alpha=0,this.blendDt=Math.max(i.dt||0,Math.min(v,.25),.001),this.buffer=l?l.buffer:null,this.inFlight=!1,this.lastMaxStretch=i.maxStretch}},r.onerror=h=>{console.warn("cloth worker failed, solving on the main thread",h.message||h),this.worker=null,this.workerReady=!1,this.inFlight=!1};let c=Float32Array.from(this.rest),m=ky(this),d=[a.buffer,c.buffer];for(let h of m)d.push(h.keys.buffer,h.weights.buffer,h.blend.buffer,h.ids.buffer);r.postMessage({type:"init",rest:c,index:a,garments:m,dir:o.dir,top:o.top},d),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,Ty);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[c,m]=this.cfg.state(),d=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:c,adv:m,buffer:d},d?[d]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let c=this.from,m=this.to,d=this.alpha,h=this.position.array,i=this.normal.array,u=this.affected;for(let f=0;f<u.length;f++){let l=u[f]*3,x=f*6;h[l]=c[x]+(m[x]-c[x])*d,h[l+1]=c[x+1]+(m[x+1]-c[x+1])*d,h[l+2]=c[x+2]+(m[x+2]-c[x+2])*d;let v=c[x+3]+(m[x+3]-c[x+3])*d,E=c[x+4]+(m[x+4]-c[x+4])*d,M=c[x+5]+(m[x+5]-c[x+5])*d,y=Math.sqrt(v*v+E*E+M*M)||1;i[l]=v/y,i[l+1]=E/y,i[l+2]=M/y}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,s=this.normal.array;for(let{patch:a,binding:c}of this.garments){a.step(o,t);for(let{id:m,keys:d,weights:h,blend:i}of c)for(let u=0;u<3;u++){let f=0;for(let l=0;l<4;l++)f+=(a.x[d[l]*3+u]-a.rest[d[l]*3+u])*h[l];r[m*3+u]=this.rest[m*3+u]+f*i,s[m*3+u]=this.restNormal[m*3+u]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Ah(this.normal.array,this.joined||=Th(this.rest,this.mesh.geometry.index.array))}}}function Lh({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new K(.9207,.3903,0)}},s=e;function a(g,S){let w=Math.sin(g*127.1+S*311.7)*43758.5453;return w-Math.floor(w)}let c=new Float64Array(256*6).fill(NaN);function m(g,S,w){c[g]=S,c[g+1]=w,c[g+2]=a(S,w),c[g+3]=a(S+1,w),c[g+4]=a(S,w+1),c[g+5]=a(S+1,w+1)}function d(g,S){let w=((S&15)*16+(g&15))*6;return(c[w]!==g||c[w+1]!==S)&&m(w,g,S),w+2}function h(g,S){let w=Math.floor(g),_=Math.floor(S),p=g-w,z=S-_;p=p*p*(3-2*p),z=z*z*(3-2*z);let b=d(w,_),k=c[b],A=c[b+1],C=c[b+2],W=c[b+3];return(k*(1-p)+A*p)*(1-z)+(C*(1-p)+W*p)*z}let i=new Float64Array(8),u=(g,S)=>{i[g]=c[S],i[g+1]=c[S+1],i[g+2]=c[S+2],i[g+3]=c[S+3]},f=Oa.toHalfFloat;function l(){let g=0,S=0;for(;g===0;)g=Math.random();for(;S===0;)S=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*S)}let x={x:NaN,y:NaN,z:NaN},v={dir:new Ee(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let w=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+w*Math.sqrt(g)*l(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,S,w,_){return x.x=g,x.y=S,x.z=w,this.atPoint(x,_)},atPoint({x:g,y:S,z:w},_){let p=this.dir,z=g*p.x+w*p.y-this.adv,b=-g*p.y+w*p.x,k=h(z*.04,b*.1),A=h(z*.17+7.3,b*.24-3.1),C=.45+1*k+.35*(A-.5),W=.55+.45*Math.min(Math.max((S-s+.4)/5,0),1),L=this.U*C*W,H=(A-.5)*.45,R=Math.cos(H),T=Math.sin(H);return _.x=L*(p.x*R-p.y*T),_.y=L*(p.x*T+p.y*R),_}},E={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Ee},uSize:{value:new Ee(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let S=this.W*this.H;this.d=new Float32Array(S*2),this.v=new Float32Array(S*2),this.w0=new Float32Array(S);for(let w=0;w<this.H;w++)for(let _=0;_<this.W;_++)this.w0[w*this.W+_]=2*Math.PI*(1.15+.09*(h(_*.11,w*.13)-.5));this.data=new Uint16Array(S*4),this.tex=new Un(this.data,this.W,this.H,Vr,Gn),this.tex.minFilter=this.tex.magFilter=io,this.tex.wrapS=this.tex.wrapT=Ys,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:S,H:w,d:_,v:p,w0:z,data:b}=this,k=this.uSize.value.x/S,A=this.uSize.value.y/w,C=this.uMin.value.x,W=this.uMin.value.y,L=.38,H=.7,R=.16,T=3,B=v.dir.x,D=v.dir.y,P=v.adv,U=v.U,O=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),X=.35,$=(1-X)*1.05*v.mean*v.mean*O*O,j=H*$*B,ne=H*$*D,Q=H*X,oe=NaN,ee=NaN,re=NaN,ce=NaN;for(let ae=0;ae<w;ae++){let te=W+(ae+.5)*A,F=te*D,V=te*B;for(let N=0;N<S;N++){let q=ae*S+N,Y=q*2,ie=C+(N+.5)*k,ue=ie*B+F-P,pe=-ie*D+V,Z=ue*.04,se=pe*.1,de=Math.floor(Z),xe=Math.floor(se);Z-=de,se-=xe,Z=Z*Z*(3-2*Z),se=se*se*(3-2*se),(de!==oe||xe!==ee)&&(oe=de,ee=xe,u(0,d(de,xe)));let ve=(i[0]*(1-Z)+i[1]*Z)*(1-se)+(i[2]*(1-Z)+i[3]*Z)*se;Z=ue*.17+7.3,se=pe*.24-3.1,de=Math.floor(Z),xe=Math.floor(se),Z-=de,se-=xe,Z=Z*Z*(3-2*Z),se=se*se*(3-2*se),(de!==re||xe!==ce)&&(re=de,ce=xe,u(4,d(de,xe)));let Re=(i[4]*(1-Z)+i[5]*Z)*(1-se)+(i[6]*(1-Z)+i[7]*Z)*se,ke=U*(.45+1*ve+.35*(Re-.5))*O,Ce=(Re-.5)*.45,Le=Math.cos(Ce),Pe=Math.sin(Ce),mt=ke*(B*Le-D*Pe),rt=ke*(B*Pe+D*Le),et=Math.sqrt(mt*mt+rt*rt),ao=z[q],Ot=N>0?Y-2:Y,Ft=N<S-1?Y+2:Y,yo=ae>0?Y-2*S:Y,ln=ae<w-1?Y+2*S:Y,fn=_[Ot]+_[Ft]+_[yo]+_[ln]-4*_[Y],Fr=_[Ot+1]+_[Ft+1]+_[yo+1]+_[ln+1]-4*_[Y+1],In=j+Q*et*mt-ao*ao*_[Y]-2*L*ao*p[Y]+T*fn,qr=ne+Q*et*rt-ao*ao*_[Y+1]-2*L*ao*p[Y+1]+T*Fr;p[Y]+=In*g,p[Y+1]+=qr*g,_[Y]+=p[Y]*g,_[Y+1]+=p[Y+1]*g;let Qt=Math.sqrt(_[Y]*_[Y]+_[Y+1]*_[Y+1]);Qt>R&&(_[Y]*=R/Qt,_[Y+1]*=R/Qt),b[q*4]=f(_[Y]),b[q*4+1]=f(_[Y+1]),b[q*4+2]=f(et)}}this.tex.needsUpdate=!0}},M=new Ee,y=Rh(Te,(g,S,w)=>(v.at(g,S,w,M),Tc([M.x,M.y],g,w,v.dir.x,v.dir.y,v.adv)),n?null:{url:t,dir:v.dir.toArray(),top:s,state:()=>[v.U,v.adv]});return{WIND:r,Wind:v,Grass:E,Cloth:y}}function Ch({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),s=-1,a=0,c=0,m=0,d="loading",h=f=>{if(!Number.isFinite(f))return;a=Math.max(a,Math.min(1,f));let l=a===1?100:Math.min(99,Math.round(a*100));l!==s&&(s=l,n?.report?.(l),o&&(o.style.transform="scaleX("+l/100+")"),r&&(r.textContent=l+"%"),n&&n.setAttribute("aria-valuenow",String(l)))},i=f=>{Number.isFinite(f)&&(c=Math.max(c,f),h(c))},u=f=>{clearInterval(m),m=setInterval(()=>{if(a>=f-5e-4){clearInterval(m);return}h(Math.max(c,a+(f-a)*.08))},120)};return h(.02),e(f=>{if(f.type==="progress"&&f.total)i(.02+.43*Math.min(1,f.loaded/f.total));else if(f.type==="stage"){let l={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[f.stage];l&&typeof f.frac=="number"?(clearInterval(m),i(l[0]+(l[1]-l[0])*Math.min(1,f.frac))):l&&(i(l[0]),u(f.stage==="warming"?.855:l[1]))}else f.type==="ready"&&(clearInterval(m),i(1))}),addEventListener("message",f=>{f.origin!==location.origin||f.source!==window.parent||!f.data||d==="done"||f.data.isola==="progress"&&typeof f.data.f=="number"&&i(Math.min(.99,f.data.f))}),{ready(){d!=="done"&&(d="done",clearInterval(m),t())},get state(){return d}}}var Bh=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Xl=e=>Math.atan2(Math.sin(e),Math.cos(e)),Ay=1.9;function Dh({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:s,onChange:a,enabled:c,lens:m=()=>{}}){let d={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},h=(F=innerWidth/innerHeight)=>{let V=Bh((F-.5)/1.1),N=d.tall,q=d.wide,Y=N.fov+(q.fov-N.fov)*V,ie=2*Math.atan(Math.tan(d.open*Math.PI/180)/F)*180/Math.PI;return{fov:Math.min(Y,Math.max(32,ie)),pitch:N.pitch+(q.pitch-N.pitch)*V}},i=0,u=null,f=()=>u?u.lens(innerWidth/innerHeight):h(),l=F=>{F===i&&!F||(i=F,m(F,f().fov,d.near))},x=null,v=[],E="free",M=null,y=new mf,g=new Ee;function S(F){F.updateWorldMatrix(!0,!1);let V=F.geometry;V.boundingBox||V.computeBoundingBox();let N=V.boundingBox.clone(),q=V.attributes.position,Y=-1/0,ie=new K,ue=(N.max.x-N.min.x)*.2,pe=(N.min.z+N.max.z)/2;if(q&&q.array)for(let xe=0;xe<q.count;xe++)ie.fromBufferAttribute(q,xe),Math.abs(ie.x)<ue&&ie.z>pe&&ie.y>Y&&(Y=ie.y);Number.isFinite(Y)||(Y=N.min.y+(N.max.y-N.min.y)*.4);let Z=F.matrixWorld.clone(),se=new K(0,Y,pe+(N.max.z-pe)*.15).applyMatrix4(Z),de=new K().setFromMatrixColumn(Z,2);de.y=0,de.normalize(),x={mat:Z,inv:Z.clone().invert(),bb:N,seat:se,fwd:de}}function w(F,V=0){F.updateWorldMatrix(!0,!1);let N=F.geometry;N.boundingBox||N.computeBoundingBox();let q=N.boundingBox.clone();V&&q.expandByScalar(-V),v.push({inv:F.matrixWorld.clone().invert(),bb:q})}let _=new K,p=new K,z=new Xe,b=new K1,k=new K;function A(F,V,N,q,Y){if(_.copy(N.origin).applyMatrix4(F),p.copy(N.direction).transformDirection(F),z.copy(V),q){let ie=new K().setFromMatrixColumn(Y,0).length(),ue=new K().setFromMatrixColumn(Y,1).length(),pe=new K().setFromMatrixColumn(Y,2).length();z.min.x-=q/ie,z.max.x+=q/ie,z.min.y-=q/ue,z.max.y+=q/ue,z.min.z-=q/pe,z.max.z+=q/pe}return b.set(_,p),b.intersectBox(z,k)?k.applyMatrix4(F.clone().invert()).distanceTo(N.origin):1/0}function C(F,V,N){if(!x||!c())return!1;let q=t.getBoundingClientRect();g.set((F-q.left)/q.width*2-1,-((V-q.top)/q.height)*2+1),e.updateMatrixWorld(),y.setFromCamera(g,e);let Y=y.ray,ie=x.seat.distanceTo(Y.origin),ue=q.height/2/Math.tan(e.fov*Math.PI/360),pe=Math.max(.05,(N?14:4)*ie/ue),Z=A(x.inv,x.bb,Y,pe,x.mat);if(!Number.isFinite(Z))return!1;for(let se of v)if(A(se.inv,se.bb,Y,0,null)<Z-.3)return!1;if(s()){let se=s(),de=Y.origin.x-se.x,xe=Y.origin.z-se.z,ve=Y.direction.x,Re=Y.direction.z,ke=ve*ve+Re*Re,Ce=2*(de*ve+xe*Re),Le=de*de+xe*xe-.6*.6,Pe=Ce*Ce-4*ke*Le;if(ke>1e-9&&Pe>0){let mt=(-Ce-Math.sqrt(Pe))/(2*ke);if(mt>0&&mt<Z-.3&&Y.origin.y+Y.direction.y*mt<se.top)return!1}}return!0}let W=(F,V,N,q=new K)=>q.set(x.seat.x+x.fwd.x*N-x.fwd.z*F,x.seat.y+V,x.seat.z+x.fwd.z*N+x.fwd.x*F),L=()=>Math.atan2(-x.fwd.x,-x.fwd.z);function H(F,V,N=new K){W(0,d.up+Math.sin(V)*d.nod,d.ahead,N);let q=d.lean+d.dip*Bh((-V-.15)/.75);return N.x+=Math.sin(F)*q,N.z+=Math.cos(F)*q,N}let R=()=>{let F=L(),{pitch:V}=h();return{pos:H(F,V),yaw:F,pitch:V}};function T(){let F=new K;x.mat.decompose(new K,new bt,F);let V=x.seat.clone().applyMatrix4(x.inv),N=W(0,0,(x.bb.max.z-V.z)*F.z+Ay+.35),q=s();if(q){let Y=N.x-q.x,ie=N.z-q.z,ue=Math.hypot(Y,ie);if(ue<q.r+.2){let pe=(q.r+.2)/Math.max(ue,.001);N.x=q.x+Y*pe,N.z=q.z+ie*pe}}return N.y=Math.max(1.2,r(N.x,N.z)+1.8),{pos:N,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let B=F=>(F=Math.pow(F,.85),F*F*F*(F*(6*F-15)+10));function D(F){let V=0;for(let pe=1;pe<F.length;pe++)V+=Math.hypot(F[pe].x-F[pe-1].x,F[pe].z-F[pe-1].z);let N=Math.min(600,Math.max(8,Math.ceil(V/.08))),q=V/N,Y=[F[0]],ie=1,ue=0;for(let pe=1;pe<N;pe++){let Z=F[ie-1],se=F[ie],de=Math.hypot(se.x-Z.x,se.z-Z.z);for(;pe*q-ue>de&&ie<F.length-1;)ue+=de,ie++,Z=se,se=F[ie],de=Math.hypot(se.x-Z.x,se.z-Z.z);let xe=(pe*q-ue)/(de||1);Y.push({x:Z.x+(se.x-Z.x)*xe,z:Z.z+(se.z-Z.z)*xe})}if(Y.push(F.at(-1)),F.length>2)for(let pe=Math.ceil(2*(.4/q)**2)+6;pe--;){let Z=Y[0];for(let se=1;se<N;se++){let de=Y[se];Y[se]={x:de.x*.5+(Z.x+Y[se+1].x)*.25,z:de.z*.5+(Z.z+Y[se+1].z)*.25},Z=de}}return{p:Y,L:V}}let P=.8,U=new K;function O(F,V,N,q,Y=Xl(V.yaw-n.yaw)){let ie=(q==="seated"?n.vel:U).clone().setY(0).clampLength(0,3);U.set(0,0,0),M={lens:i,T:N,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:Y,end:V,way:N?D([{x:e.position.x,z:e.position.z},...F,{x:V.pos.x,z:V.pos.z}]):null,coast:ie,t:0,next:q}}function X(F){let V=F.x-x.seat.x,N=F.z-x.seat.z,q=x.fwd,Y=-V*q.z+N*q.x,ie=V*q.x+N*q.z,ue=s(),pe=Y<0?-1:1,Z=[];if(ie<.9&&!(Math.abs(Y)<1.2&&ie>.2)){if(ue){let se=W(pe*2.1,0,-.3),de=se.x-F.x,xe=se.z-F.z,ve=Math.min(1,Math.max(0,((ue.x-F.x)*de+(ue.z-F.z)*xe)/(de*de+xe*xe||1)));Math.hypot(F.x+de*ve-ue.x,F.z+xe*ve-ue.z)<1.1&&(pe=-pe)}(Math.abs(Y)<1.6||ie<-.6)&&Z.push(W(pe*2.15,0,-.3)),Z.push(W(pe*1.35,0,.95))}else ie>1.1&&Z.push(W(Math.max(-.5,Math.min(.5,Y)),0,.9));return{list:Z,way:pe}}function $(){let{list:F,way:V}=X(e.position),N=R(),q=Xl(N.yaw-n.yaw);Math.abs(q)>2.6&&q*V>0&&(q-=V*2*Math.PI);let Y=0,ie=e.position;for(let ue of[...F,N.pos])Y+=Math.hypot(ue.x-ie.x,ue.z-ie.z),ie=ue;O(F,N,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(Y,.62),2.2+.75*Math.abs(q))),"seated",q)}function j(F,V=null){if(!(!(x||V)||E==="in"||E==="seated")){if(u=V,E="in",a(!0),u){let N=u.pose(innerWidth/innerHeight),q=Xl(N.yaw-n.yaw);O([],N,F?0:u.lasts(e.position.distanceTo(N.pos),Math.abs(q)),"seated",q),F&&Q(0);return}F?(O([],R(),0,"seated"),Q(0)):$()}}function ne(){if(E!=="seated"&&E!=="in")return;if(u){O([],u.out(n),u.up,"free"),E="out",a(!1);return}let F=E==="seated"||e.position.distanceTo(x.seat)<1.6,V=T(),N=F?[]:X(e.position).list;O(N,V,F?1.7:2.2,"free"),E="out",a(!1)}function Q(F){if(E!=="free"){if((E==="seated"||E==="in")&&o()&&ne(),n.vel.set(0,0,0),M){let V=M;V.t=Math.min(V.T,V.t+F);let N=V.T>0?V.t/V.T:1,q=B(N),{from:Y,end:ie}=V;if(N<1){let{p:ue}=V.way,pe=V.t<P?V.t*(1-V.t/P)**3:0,Z=q*(ue.length-1),se=Math.min(ue.length-2,Math.floor(Z)),de=Z-se;U.copy(e.position),e.position.set(ue[se].x+(ue[se+1].x-ue[se].x)*de+V.coast.x*pe,Y.y+(ie.pos.y-Y.y)*q,ue[se].z+(ue[se+1].z-ue[se].z)*de+V.coast.z*pe),F>0&&U.subVectors(e.position,U).divideScalar(F),n.yaw=Y.yaw+V.turn*q,n.pitch=Y.pitch+(ie.pitch-Y.pitch)*q}else e.position.copy(ie.pos),n.yaw=Y.yaw+V.turn,n.pitch=ie.pitch,U.set(0,0,0);n.lookX=n.lookY=0,l(V.lens+((V.next==="seated"?1:0)-V.lens)*q),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),V.t>=V.T&&(E=V.next,M=null,u&&(E==="free"?u=null:u.settle()));return}E==="seated"&&(l(1),u?u.keep(n,F,e.position):(n.pitch=Math.max(d.down,Math.min(d.high,n.pitch)),H(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let oe=null,ee=null,re=0,ce=0,ae=!1;t.addEventListener("pointerdown",F=>{F.isPrimary&&F.button===0&&(ee={id:F.pointerId,x:F.clientX,y:F.clientY,t:performance.now()})}),addEventListener("pointerup",F=>{let V=ee;if(ee=null,!V||F.pointerId!==V.id)return;let N=F.pointerType!=="mouse",q=N?12:6;Math.hypot(F.clientX-V.x,F.clientY-V.y)>q||performance.now()-V.t>600||(E==="free"&&C(F.clientX,F.clientY,N)?j(!1):E==="free"&&oe&&(g.set(F.clientX/innerWidth*2-1,1-F.clientY/innerHeight*2),e.updateMatrixWorld(),y.setFromCamera(g,e),oe.hit(y.ray)&&j(!1,oe)))}),t.addEventListener("pointermove",F=>{if(F.pointerType!=="mouse"||F.buttons){ae&&te(!1);return}let V=F.clientX,N=F.clientY,q=()=>{re=performance.now(),te(E==="free"&&C(V,N,!1))};clearTimeout(ce),performance.now()-re>60?q():ce=setTimeout(q,60)}),t.addEventListener("pointerleave",()=>te(!1));function te(F){F!==ae&&(ae=F,document.body.classList.toggle("over-bench",F))}return{addBench:S,addOccluder:w,get offer(){return oe},set offer(F){oe=F},tick:Q,sit:j,stand:ne,pose:R,headAt:H,holds:()=>E!=="free",release(){E!=="free"&&(E="free",M=null,l(0),a(!1),u=null)},refit(){i&&m(i,f().fov,d.near)},lens:h,get state(){return E},get place(){return u},ready:()=>!!x&&c(),far:F=>x?Math.hypot(F.x-x.seat.x,F.z-x.seat.z):1/0,get info(){return x&&{seat:x.seat.toArray(),fwd:x.fwd.toArray(),ground:r(x.seat.x,x.seat.z)}},LOOK:d}}function Hh(e,t){let n=e.matrixWorld.clone().invert(),o=new Me,r=hi(n),s=new Pt,a=new Xe,c=new K,m=new K,d=[],h=new WeakMap;function i(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),c.setFromMatrixPosition(o);let E=c.z>t.z[1]?1:c.z<t.z[0]?-1:0;if(!E||c.y<.2||c.y>3.2)return 0;let M=t.z[E>0?1:0];if(Math.abs(c.z-M)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let y=0;y<4;y++)if(m.set(y&1?1:-1,y&2?1:-1,-1).applyMatrix4(o),(m.z-M)*E<.1||(m.sub(c),m.z*E>=0)||(m.multiplyScalar((M-.4*E-c.z)/m.z).add(c),!(m.x>t.x[0]+.6&&m.x<t.x[1]-.6&&m.y>-.35&&m.y<3.3)))return 0;return E}function u(v){v?.visible&&(v.visible=!1,d.push(v))}function f(v,E){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let M=h.get(v);M||(v.updateWorldMatrix(!0,!1),M=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),h.set(v,M)),(E>0?M.max.z<t.z[1]-1.5:M.min.z>t.z[0]+1.5)&&u(v)}function l(v,E,M,y){let g=i(v);if(g){if(u(E),y){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let S=t.z[g>0?1:0],w=(_,p)=>{!_.visible||!_.geometry.boundingBox||(a.copy(r.local(_,p)),g>0?a.min.z=Math.max(a.min.z,S-.45):a.max.z=Math.min(a.max.z,S+.45),(a.isEmpty()||!s.intersectsBox(a))&&r.omit(_))};for(let{mesh:_,drift:p}of y)w(_,p);for(let _ of M)w(_.mesh,1.05);return}for(let S of M)f(S.mesh,g)}}function x(){for(r.end();d.length;)d.pop().visible=!0}return{covered:i,begin:l,end:x}}var Ry="6.0.21",Ly="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Ph(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var qh=typeof window>"u";function Cy(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,s=o?parseInt(o[1],10):void 0;return r!==void 0&&s!==void 0?r>=7&&s>r?s:r:r??s}var Dn=(()=>{if(qh)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,s=/android/i.test(e),a=Cy(e,o||r);return{isIpad:r,isMobile:s||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),Wh=34962;function By(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",s="80162181161",a=Dn?.isIpad?[["a7",s,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",s,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(Dn?.iOSVersion!==void 0&&Dn.iOSVersion>=14)){let c=Wy(e);if(c==="80162181255")a=a.filter(([,,m])=>m>=14);else{let m=a.filter(([,d])=>d===c);m.length&&(a=m)}}return a=Py(a,Dn?.iOSVersion,!!Dn?.isIpad),a.map(([c])=>`apple ${c} gpu`)}var Dy=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function Hy(e,t){let n=Dy.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function Py(e,t,n){if(!t)return e;let o=Hy(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let s=/^a(\d+)/.exec(r);return s?parseInt(s[1],10)>=o:!0}):e}function Wy(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
    precision highp float;
    attribute vec3 aPosition;
    varying float vvv;
    void main() {
      vvv = 0.31622776601683794;
      gl_Position = vec4(aPosition, 1.0);
    }
  `),e.shaderSource(n,`
    precision highp float;
    varying float vvv;
    void main() {
      vec4 enc = vec4(1.0, 255.0, 65025.0, 16581375.0) * vvv;
      enc = fract(enc);
      enc -= enc.yzww * vec4(1.0 / 255.0, 1.0 / 255.0, 1.0 / 255.0, 0.0);
      gl_FragColor = enc;
    }
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(Wh,r),e.bufferData(Wh,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let s=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(s,3,5126,!1,0,0),e.enableVertexAttribArray(s),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(r),a.join("")}function Ny(e,t,n){return t==="apple gpu"?By(e,t,n):[t]}function Cs(e){"@babel/helpers - typeof";return Cs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Cs(e)}function Oy(e,t){if(Cs(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Cs(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Fy(e){var t=Oy(e,"string");return Cs(t)=="symbol"?t:t+""}function qy(e,t,n){return(t=Fy(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Nh=class extends Error{constructor(...e){super(...e),qy(this,"name","OutdatedBenchmarksError")}};function Iy(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Yl=[],Oh=[];function Gy(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let s=0;for(;s<o&&e.charCodeAt(s)===t.charCodeAt(s);)s++;if(o-=s,r-=s,o===0)return r;let a,c=0,m,d,h=0,i=0;for(;h<o;)Oh[h]=e.charCodeAt(s+h),Yl[h]=++h;for(;i<r;)for(a=t.charCodeAt(s+i),m=i++,c=i,h=0;h<o;h++)d=a===Oh[h]?m:m+1,m=Yl[h],c=Yl[h]=m>c?d>c?c+1:d:d>m?m+1:d;return c}function Uy(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function Vy(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function $y(e){return e!=null}var Ih=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:s=`https://unpkg.com/@pmndrs/detect-gpu@${Ry}/dist/benchmarks`}={})=>{let a={},c=!1;if(qh)return{tier:0,type:"SSR"};let{isIpad:m=!!Dn?.isIpad,isMobile:d=!!Dn?.isMobile,screenSize:h=window.screen,loadBenchmarks:i=async w=>{let[_,...p]=await fetch(`${s}/${w}`).then(z=>z.json());if(parseInt(_.split(".")[0],10)<4)throw new Nh("Detect GPU benchmark data is out of date. Please update to version 4x");return p}}=n,{renderer:u}=n,f=w=>{let _=d?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let p of _)if(w.includes(p))return p};async function l(w){let _=f(w);if(!_)return;let p=`${d?"m":"d"}-${_}${m?"-ipad":""}.json`,z=a[p]=a[p]??i(p),b;try{b=await z}catch(O){if(O instanceof Nh)throw O;c=!0;return}let k=Iy(w),A=b.filter(([,O])=>O===k);A.length||(A=b.filter(([O])=>O.includes(w)));let C=A.length;if(C===0)return;let W=Uy(w),[L,,,,H]=C>1?A.map(O=>[O,Gy(W,O[2])]).sort(([,O],[,X])=>O-X)[0][0]:A[0],R=Number.MAX_VALUE,T,{devicePixelRatio:B}=window,D=h.width*B*h.height*B;for(let O of H){let[X,$]=O,j=X*$,ne=Math.abs(D-j);ne<R&&(R=ne,T=O)}if(!T)return;let[,,P,U]=T;return[R,P,L,U]}let x=(w,_,p,z,b)=>({device:b,fps:z,gpu:p,isMobile:d,tier:w,type:_}),v,E="";if(u)u=Ph(u),v=[u];else{let w=o||Vy(Dn?.isSafari12,r);if(!w)return x(0,"WEBGL_UNSUPPORTED");let _=Dn?.isFirefox?null:w.getExtension("WEBGL_debug_renderer_info");if(u=_?w.getParameter(_.UNMASKED_RENDERER_WEBGL):w.getParameter(w.RENDERER),!u)return x(1,"FALLBACK");E=u,u=Ph(u),v=Ny(w,u,d)}if(!d&&u==="apple gpu")return x(Fh(60,t),"BENCHMARK","apple m-series",60);let M=(await Promise.all(v.map(l))).filter($y).sort(([w=Number.MAX_VALUE,_],[p=Number.MAX_VALUE,z])=>w===p?_-z:w-p);if(!M.length){let w=u.replace(/,/g,""),_=Ly.find(p=>w.includes(p));return _?x(0,"BLOCKLISTED",_):c?x(1,"BENCHMARK_FETCH_FAILED",`${u} (${E})`):x(1,"FALLBACK",`${u} (${E})`)}let[,y,g,S]=M[0];return y===-1?x(0,"BLOCKLISTED",g,y,S):x(Fh(y,d?e:t),"BENCHMARK",g,y,S)};function Fh(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var Gh=[.003,.006],Zl=6e3;function Uh({camera:e,size:t=512,share:n=.05,knobs:o={}}){let r=[],s=[],a=new K,c=new K;function m(i,u=0){i.geometry.boundingSphere||i.geometry.computeBoundingSphere(),r.some(f=>f.o===i)||r.push({o:i,least:u})}function d(){if(o.lakeLevels===!1)return;let i=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:u,least:f}of r){let l=u.geometry,x=l.index,v=l.boundingSphere;u.getWorldScale(c);let E=a.copy(v.center).applyMatrix4(u.matrixWorld).distanceTo(e.position)-v.radius*Math.max(c.x,c.y,c.z),M=x;for(let{error:y,index:g}of u.userData.lod?.fine||[])g.count<M.count&&(y<=f||E>y*i)&&(M=g);M!==x&&(s.push(u,x),l.setIndex(M))}}function h(){for(;s.length;){let i=s.pop();s.pop().geometry.setIndex(i)}}return{add:m,mirror:d,main:h,list:r}}var Ql=5e4,Vh=e=>e.isInterleavedBufferAttribute?e.data:e,Jl=e=>{let t=e.getWorldScale(new K);return Math.max(t.x,t.y,t.z)||1};function $h(e,t){let n=new Set;for(let r of t){for(let s of Object.values(r.geometry.attributes))n.add(Vh(s));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>n.has(Vh(s)))&&o.push(r)}),o}function jh(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:s=null,farOnly:a=[],keep:c=new Set}){return new Promise((m,d)=>{let h;try{h=new Worker(n,{type:"module"})}catch(v){d(v);return}let i=[],u=performance.now(),f=0,l=(v,E,M,y)=>{let g=v.geometry,S=g.index,w=g.attributes.position;if(!S||!S.array||!w||g.groups.length)return;let _=w.count,p=new Float32Array(_*3);for(let b=0;b<_;b++)p[b*3]=w.getX(b),p[b*3+1]=w.getY(b),p[b*3+2]=w.getZ(b);let z=new Uint32Array(S.array);i.push({id:f,o:v,level:E,before:z.length/3,n:_}),h.postMessage({id:f++,index:z,positions:p,target:Math.max(3,Math.floor(z.length*M/3)*3),error:y/Jl(v),lock:E==="near"},[z.buffer,p.buffer])};for(let v of e)l(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||r),s&&l(v,"far",s.ratio,s.error);if(s)for(let v of a)l(v,"far",s.ratio,s.error);if(!i.length){h.terminate(),m([]);return}let x=new Map;h.onerror=v=>{h.terminate(),d(v.error||new Error(v.message))},h.onmessage=({data:{id:v,index:E}})=>{if(x.set(v,E),x.size<i.length)return;h.terminate();for(let g of t)g.geometry.dispose();let M=new Map;for(let g of i){let S=x.get(g.id),w=new we(g.n<=65536?new Uint16Array(S):S,1),_=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(w),_.near=w):_.far=w;let p=M.get(g.o)||M.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);p[g.level==="near"?2:3]=S.length/3}for(let g of t)c.has(g.geometry)||ta(g,new Set);let y=[...M.values()];y.forEach(g=>g.push(Math.round(performance.now()-u))),m(y)}})}function A0(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let s=0;s<o;s++)r[s*3]=n.getX(s),r[s*3+1]=n.getY(s),r[s*3+2]=n.getZ(s);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:Jl(t)}})}function Kh(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:s=a=>a()}){return new Promise((a,c)=>{let m;try{m=new Worker(t,{type:"module"})}catch(f){c(f);return}let d=performance.now(),h=new Map,i=[];for(let f of e)if(f.before=f.index.length/3,n&&i.push({j:f,ratio:n,error:o}),r)for(let l of r.errors)i.push({j:f,ratio:0,error:l,fine:!0});let u=i.length;if(!u){m.terminate(),a([]);return}m.onerror=f=>{m.terminate(),c(f.error||new Error(f.message))},m.onmessage=({data:{id:f,index:l}})=>{let{j:x,error:v,fine:E}=i[f],M=new we(x.n<=65536?new Uint16Array(l):l,1),y=h.get(x)||h.set(x,[x.o.name,x.before,0]).get(x),g=x.o.userData.lod||(x.o.userData.lod={near:x.o.geometry.index,far:null,on:"near"});if(E?((y.fine||={})[v]=l.length/3,l.length<g.near.count/2&&((g.fine||=[]).push({error:v,index:M}),g.fine.sort((S,w)=>S.error-w.error))):(g.far=M,y[2]=l.length/3),--u===0){if(m.terminate(),r)for(let{o:w}of e){let{near:_,fine:p}=w.userData.lod;p&&s(()=>o1(w,r.moving.includes(w)?p.at(-1).index:_))}let S=[...h.values()];S.forEach(w=>w.push(Math.round(performance.now()-d))),a(S)}},i.forEach(({j:f,ratio:l,error:x},v)=>{let E=i[v+1]?.j!==f,M=E?f.index:f.index.slice(),y=E?f.positions:f.positions.slice();m.postMessage({id:v,index:M,positions:y,target:Math.max(3,Math.floor(f.before*l)*3),error:x/f.scale,lock:!1},[M.buffer,y.buffer]),E&&(f.index=f.positions=null)})})}var jy=e=>{let t=e.getWorldScale(new K),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function e1(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=s=>{let a=new Float32Array(o*s.itemSize);for(let c=0,m=0;c<o;c++)for(let d=0;d<s.itemSize;d++)a[m++]=s.getComponent(c,d);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:Jl(t),stretch:jy(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:r(n.attributes[s])}))}})}function Bs(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let s=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let c=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(a.material)||!c.index||(a.userData.lod?.near||c.index).count<t*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||a.onBeforeRender!==jr.prototype.onBeforeRender||o.get(c)>1||c.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(c.attributes).some(m=>m.isInstancedBufferAttribute||m.usage===Qs)||s(a)||n(a)||r.push(a)}),r}function t1(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(i){s(i);return}let c=[],m=performance.now(),d=0,h=()=>{let{o:i,index:u,positions:f,attributes:l,scale:x,stretch:v}=e[d];a.postMessage({mesh:{index:u,positions:f,attributes:l,scale:x,stretch:v,errors:n,keep:i.userData.keepThin??.5}})};a.onerror=i=>{a.terminate(),s(i.error||new Error(i.message))},a.onmessage=({data:i})=>{let u=e[d],f=u.o.userData.lod||={near:u.o.geometry.index,far:null,on:"near"},l=f.near.count,x=[u.o.name,u.index.length/3,l/3];i.forEach((v,E)=>{v.length>l/1.5||(l=v.length,x.push(l/3),(f.fine||=[]).push({error:n[E],index:new we(u.n<=65536?new Uint16Array(v):v,1)}))}),c.push(x),o(u),u.index=u.positions=u.attributes=null,++d<e.length?h():(a.terminate(),c.ms=Math.round(performance.now()-m),r(c))},h()})}function o1(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Xh(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let s=0;s<16;s++)r=Math.max(r,Math.abs(o[s]-n[s])),n[s]=o[s];if(e||r>.002)for(;t.length;)t.shift()()}}}function Lr({at:e=80,back:t=65}){let n=[],o=new K,r=new K;function s(u){u.geometry.boundingSphere||u.geometry.computeBoundingSphere(),n.push(u)}let a=!1;function c(u){a=!1;for(let f of n){let l=f.userData.lod;if(!l||!l.far)continue;o.copy(f.geometry.boundingSphere.center).applyMatrix4(f.matrixWorld),f.getWorldScale(r);let x=o.distanceTo(u.position)-f.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);l.on==="near"&&x>e?(f.geometry.setIndex(l.far),l.on="far",a=!0):l.on==="far"&&x<t&&(f.geometry.setIndex(l.near),l.on="near",a=!0)}}function m(u){return c(u),a}function d(){for(let u of n){let f=u.userData.lod;f&&f.far&&f.on==="near"&&u.geometry.setIndex(f.far)}}function h(){for(let u of n){let f=u.userData.lod;if(f&&f.far&&f.on==="near"){let l=f.drawn||f.near;u.geometry.index!==l&&u.geometry.setIndex(l)}}}function i(u,f,l=1/3){for(let x of n){let v=x.userData.lod;if(!v.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(r);let E=o.distanceTo(u.position)-x.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),M=v.on==="far"?v.far:v.near;for(let{error:y,index:g}of v.fine)g.count<M.count&&E>(v.drawn===g?.9:1)*y*f/l&&(M=g);v.drawn=M,x.geometry.index!==M&&x.geometry.setIndex(M)}}return{add:s,update:m,meshes:n,mirror:d,main:h,eye:i}}var qn=typeof WebAssembly=="object"&&cc.supported,Io=qn?cc:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;qn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var ko="v884",y1="v797",dv,Ky=new Promise(e=>{dv=e}),He=new URLSearchParams(location.search).has("dev");He&&document.body.classList.add("dev");var mv=Promise.resolve(_2).then(ld),ze=new URLSearchParams(location.search),go=matchMedia("(hover: none) and (pointer: coarse)").matches,Ue={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ue;Ue.slim=su;var{WORLD_URL:pv,GLB_URL:hv,GLB_ABS:l1,GLB_BYTES:Yh,halfMeadow:Xy,MEADOW_URL:Yy,MEADOW_ABS:Zy,MEADOW_SOURCE:Y0,MEADOW_REST_URL:Qy,MEADOW_REST_ABS:vv}=Ru(ze,He,go&&qn);window.WORLD_URL=pv;var Us=Ch({onReport:k2,onEnd:()=>{Go.readyAt||(Go.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Ea?1800:300)}}),w1,xv=new Promise(e=>{w1=e}),gv=async e=>{let t=Ea?await T2(l1,ko,Yh):null;return gi({url:hv,abs:l1,blob:t,size:Yh,asked:e,cache:!pv&&!He&&!t?"background":!1},(n,o)=>{Et({type:"progress",loaded:n,total:o}),o-n<25e4&&w1()})},yv=e=>(console.error("island_world.glb failed to load",e),Bn("The island could not load."),null),Jy=performance.now(),wv=null,Zh=Ea?null:new Promise(e=>{wv=e}),b1=Ea?null:gv(wv).catch(yv),bv=Ef(ko),e4=go&&!(He&&ze.has("phonesky"))?zf(!0,y1):null;Zh&&await Promise.race([Zh,new Promise(e=>setTimeout(e,100))]);var be=(()=>{try{return new J1({powerPreference:go?"high-performance":"default",antialias:ze.has("aa"),preserveDrawingBuffer:ze.has("capture")})}catch(e){throw Bn("This browser could not start WebGL 2 for the island."),e}})();be.debug.checkShaderErrors=He;b1||=gv().catch(yv);var f1=()=>import("./ktx2-loader-YZ3IGLMC.js"),Sv=/island_world_phone/.test(hv),U0=dd(be),Mv=async(e,t)=>U0?new Ei:Object.assign(new(await e).KTX2Loader().setWorkerLimit(nc).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(be),{early:t}),S1=Sv&&!U0?f1():null,t4=S1&&_f();S1?.catch(()=>{});go&&ql(be,4);vf(be,{size:go?512:1024});Ku(be,go?512:1024);$p(be);be.shadowMap.enabled=!0;be.shadowMap.type=D1;var Wn=!go&&!ze.get("tier")&&!ze.has("capture")?await Ih({glContext:be.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,M1=!!(Wn&&Wn.type==="BENCHMARK"&&Wn.tier<=1),o4=M1||!qn;qn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Wn&&console.info(`gpu: ${Wn.gpu||"?"} rank ${Wn.tier} (${Wn.type})${Wn.fps?" (~"+Wn.fps+" fps in the table)":""}${M1?" - the light tier":""}`);var Ev=!1,Vo=ih({renderer:be,q:ze,touchFirst:go,dev:He,knobs:Ue,mirrorTarget:()=>Ao&&Ao.userData.mirror,onDprChange:()=>{Ev&&Ht.resize()},light:o4,hooks:{samples:e=>{let t=Ht.samples;return Ht.setSamples(e),t},kuwHalf:e=>{let t=Ht.kuwaharaHalf;return Ht.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Gs.value;return Gs.value=e,mi({near:e,far:ec.value,from:Nr.value.x,to:Nr.value.y,feet:tc.value}),t}}}),ge=Vo.memory,Go=Vo.TIER;ge&&ql(be,4);window.TIER=Go;window.applyDpr=Vo.applyDpr;Object.assign(be.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});be.setDrawingBufferSize(innerWidth,innerHeight,Vo.fitDpr(Vo.dpr));addEventListener("resize",Vo.requestResize);be.toneMapping=F1;be.outputColorSpace=wo;document.getElementById("app").appendChild(be.domElement);var ye=new pn;ze.has("noorder")||xu(Te,be,ye);var u1=null,_t=Pp(),_v=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Os?.from(e.position)?Os:null},n4=op(ye,gn,Ue,_v,()=>p1,_t,e=>Ue.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>u1?.from(e.position)?u1:null);ye.background=new Ne("#8b95ab");ye.fog=new ef("#98a0b2",900,3400);var zv={value:null},Vs={value:new K(.84,.242,.485).normalize()},E1={value:1},Wr=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+ko)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return cd(await e.arrayBuffer())}).catch(e=>{throw Bn("The island could not load."),e});u1=Op(Wr.island);var Ba={...Wr.profile,originalGround:Wr.ground},Zt=Kf?Xf(Wr.island,.02,{trunk:Rt}):null,kv=Ba.offsets[le.nodes.house],Ve={state:"idle",pending:!1,door:null,load:()=>{}},wt={value:1};for(let e of Object.values(n0.views))for(let t of["eye","target"])e[t][1]+=kv;var Pr=[],Z0={value:new lf().load("./interior-warm.webp?v="+y1)};ge&&(Z0.value.userData.halved=!0);Pr.push(Z0.value);Z0.value.colorSpace=wo;var Or=ze.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,r4=!ge&&(!Or||He||ze.has("capture")),xo=Af({scene:ye,build:y1,plate:e4,phone:ge&&!(He&&ze.get("phonesky")==="0"),visibleSun:Vs,visibleSunOn:E1,billow:r4,still:Or,halve:e=>{ge?xi(e,1024):He&&ze.get("sky")==="half"&&xi(e,1024)}});Pr.push(xo.panoTex);xo.billowTex&&Pr.push(xo.billowTex);zv.value=xo.panoTex;window.SKY=xo;var Tv=zh({canvas:be.domElement}),{camera:he,controls:_1,heroFov:Av,HORIZON:z1,applyHorizon:Q0,LOOKAT:k1,setCamMode:Rv,restoreHero:T1,restoreDefault:Lv}=Tv,A1=e=>(...t)=>(tt.release(),e(...t));window.LOOKAT=A1(k1);window.restoreHero=A1(T1);window.restoreDefault=A1(Lv);var{COLLIDE:zo,groundY:ct,registerBox:Qh,registerLine:a4,buildGroundGrid:s4,collideCamera:Cv}=ah({camera:he,grid:Wr.island}),V0=Xp({groundY:ct});window.COLLIDE=zo;window.groundY=ct;var Uo=sh({camera:he,controls:_1,groundY:ct,locked:()=>Ve.pending,canvas:be.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{tt.holds()||Cv(e,t)},fov0:Av(innerWidth/innerHeight),touchFirst:go,onHeroKey:()=>{tt.release(),T1()}});Tv.bindFly(Uo);var{FLY:ro,MOVE:d1,fly:Bv,walk:Dv}=Uo;await new Promise(e=>setTimeout(e,0));var To=Td({scene:ye,camera:he,groundY:ct,still:Or,lightTier:ge,wind:()=>Dt.gust.value});window.LIFE=To;await new Promise(e=>setTimeout(e,0));var Hv=[],$0=null,n1=(e,...t)=>{$0?$0[e](...t):Hv.push([e,t])},i4=()=>Do(()=>import("./songbird-NCM4KNKE.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:ye,camera:he,groundY:ct,obstacles:zo,still:ze.has("capture"),calm:Or&&!ze.has("capture"),sunward:Vs,visitor:()=>({seated:tt.state==="seated"&&!tt.place||ht?.seated,indoors:!!window.HOUSE_WALK?.walking,free:Us.state==="done"}),hour:()=>Fn?.dark?1:0});for(let[n,o]of Hv)t[n](...o);t.root.visible=t.shade.visible=!1;{let n=[];for(let o of[t.root,t.shade])o.traverse(r=>r.isMesh&&n.push(r));await Ht.prepare(ye,he,n)}window.SONGBIRD=$0=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=d1;var tt=Dh({camera:he,canvas:be.domElement,FLY:ro,groundY:ct,trunk:()=>zo.trunk,moving:()=>Uo.KEYS.w||Uo.KEYS.a||Uo.KEYS.s||Uo.KEYS.d||!!(d1.f||d1.r),enabled:()=>Us.state==="done"&&ro.on&&!Ve.pending,lens:(e,t,n)=>{z1.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:zo.close?Fl:1.5;he.near=o+(n-o)*Math.min(1,e*2.4)}he.fov=ro.fov0+(t-ro.fov0)*e,Q0()},onChange:e=>{document.body.classList.toggle("seated",e),tt.place?(tt.place.dim(e),l4()):c4(e)}});He&&(window.OPENING=Us,window.SEAT=tt);var Fn=null,Jh=null;function c4(e){if(Fn)return Fn.sit(e);!e||!On||(Jh||=Do(()=>import("./hours-7SBYF2YE.js"),"the hours").then(({createHours:t})=>{let n=[];return ye.traverse(o=>{o.material?.name?.startsWith(le.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&n.push(o)}),t({renderer:be,scene:ye,camera:he,sky:xo,sea:Ao,sun:Hr,oilSun:nt,shadow:We,post:Ht,seat:tt,groundY:ct,panes:n,home:ye.getObjectByName(le.nodes.house),house:()=>window.HOUSE_WALK,warpAt:co.has("warp")?o=>Iv(o,Ns):null,life:To,phone:ge,still:Or})}).then(t=>{Fn=t,He&&(window.HOURS=t),t.sit(!tt.place&&(tt.state==="in"||tt.state==="seated"))}).catch(t=>{Jh=null,console.warn("the hours did not load",t)}))}var j0=null,ev=null;function l4(){let e=tt.place;On&&(ev||=Do(()=>import("./loft-sights-W4INKE6H.js"),"the loft's sights").then(({createLoftSights:t})=>{j0=t({renderer:be,scene:ye,camera:he,sea:Ao,post:Ht,groundY:ct,still:Or,pose:e.pose(innerWidth/innerHeight),hour:()=>Fn?.turn??0,sails:()=>((Fn?.on?Fn.U.uDrift.value:0)+xo.shift.value)*2*Math.PI,swell:xo.grown,plate:xo.panoTex}),He&&(window.LOFTDAY=j0)}).catch(t=>{ev=null,console.warn("the loft's sights did not load",t)}))}var r1=null,tv=!1,a1=null,ov=!1;function f4(){let e=window.HOUSE_WALK?.foot>2.6;e&&!ov&&(ov=!0,Do(()=>import("./loft-seat-FBRP6O4K.js"),"the seat in the loft").then(o=>{a1=o.loftSeat({walk:window.HOUSE_WALK,still:Or,free:()=>Us.state==="done"&&!Ve.pending,taken:()=>!!ht?.busy||$o().asks}),He&&(window.LOFTSEAT=a1)}).catch(o=>console.warn("no cushions to sit on",o)));let t=tt.place||(e?a1:null),n=(t||tt).far(he.position);if(r1)return r1.near(n,t);tv||!(t||n<16&&tt.ready())||(tv=!0,Do(()=>import("./bench-prompt-XFBJIW7L.js"),"the words by the bench").then(({createBenchPrompt:o})=>{r1=o({seat:tt,touch:go,taken:()=>!!ht?.busy||!!window.HOUSE_WALK?.walking||$o().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var O0=null,F0=null,Nn=null,R0=[],Ct=[To.insects.mesh,To.insects.wings],m1,p1=[],Os=null,L0=null,ir=Lr({at:38,back:32}),q0=Lr({at:54,back:51}),Ps=Lr(ge?{at:45,back:40}:{at:90,back:80}),sn=ge&&qn&&!ze.has("fulldetail")?[]:null,u4=ge&&qn&&!ze.has("fulldetail"),Dr=!ge&&qn&&!(He&&ze.get("mirrorlod")==="0")?[]:null,C0=Dr?Uh({camera:he,knobs:Ue}):null,nv=[.003,.01],Pv=Dr?Lr({at:1/0,back:-1/0}):null,J0=ge&&!ze.has("fullmeadow"),vo=[],Ao=null,On=null,Wv=zi(2.45,Ba),{WIND:Dt,Wind:Is,Grass:Bt,Cloth:Ke}=Lh({islandTop:Wv,clothWorkerUrl:new URL("./cloth-worker.js?v="+ko,import.meta.url).href,syncCloth:ze.has("syncCloth"),field:ge?[96,48]:[160,80]}),{Tree:Nt,TREE_VOLUME:B0,LEAF_CUTOUT:rv,BARK_DECL:d4,BARK_GIRTH:m4,bleedLeafAtlas:p4}=Mh({wind:()=>Is,collide:zo}),h4=bv.crown,v4=bv.foot,x4={value:new Ne(.269,.1863,.1262)},av=null,cn=null,Da=Gp(ge?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),ec={value:ge?.06:.25},Nr={value:new Ee(ge?6:5,ge?60:38)},Gs={value:ge?.2:1},Nv={value:ge?2.04:1e3},tc={value:ge?.26:0};mi({near:Gs.value,far:ec.value,from:Nr.value.x,to:Nr.value.y,feet:tc.value});var oc=ru[ge?"phone":"desk"],Ov={value:new Ee(...oc.bare)},Fv={value:new ft(...oc.kin)},g4={value:new Ee(...oc.rise)};mc(oc.bare);He&&(window.NEARGRASS={BARE:Ov,KIN:Fv,setBare:mc,near:e=>{Gs.value=e,mi({near:e,far:ec.value,from:Nr.value.x,to:Nr.value.y,feet:tc.value})}});var Hn=ge?Lr({at:80,back:65}):null,I0=ge?Lr({at:1/0,back:-1/0}):null,Ds=null,Ws=Xh(ze.has("capture"));window.CROWN=cn;var cr={level:{value:.02}};V2(mv,cr.level);var Ns=new Xe,nt=Vs,We={map:{value:null},near:{value:null},matrix:{value:new Me},size:{value:new Ee(2048,2048)},on:{value:0},lite:{value:ge&&!ze.has("fulldetail")&&!(He&&ze.get("shlite")==="0")?1:0}},qv={value:0},K0={value:1},R1={value:ge?.35:.25},h1={c:{value:new K},h:{value:new K(1,1,1)}},La=null,qo={c:{value:new ft(0,0,1,0)},half:{value:new Ee(0,0)},hc:{value:new ft(0,0,1,0)},hh:{value:new Ee(0,0)}};function Iv(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,a=r*n[0]+s*n[1],c=r*o[0]+s*o[1],m=t.max.y-t.min.y,d=Math.min(1,Math.max(0,(e.y-t.min.y)/m)),h=(y,g,S)=>{let w=Math.min(1,Math.max(0,(S-y)/(g-y)));return w*w*(3-2*w)},i=a/6.87,u=c/4.63,f=y=>Math.min(1.2,Math.max(-1.2,y)),l=-.16*(1-i*i)*h(.45,1,d)+.045*Math.sin(i*5.1+1.3)*h(.4,.62,d),x=.055*d*(.6+.4*Math.sin(i*2.3+.7))*f(u),v=.04*d*(.6+.4*Math.sin(u*2.9+2.1))*f(i),E=o[0]*x+n[0]*v+.018*Math.sin(e.y*1.7+a*.9)*d,M=o[1]*x+n[1]*v+.018*Math.sin(e.y*1.3+c*1.1)*d;return new K(E,l,M)}var y4={value:zr.points.slice(0,-1).map((e,t)=>new ft(...e,...zr.points[t+1]))},w4=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${cs}
  ${Xi}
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
  const float ISLAND_TOP = ${Wv.toFixed(2)};
  float whash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float wnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(whash(i), whash(i+vec2(1,0)), f.x),
               mix(whash(i+vec2(0,1)), whash(i+vec2(1,1)), f.x), f.y);
  }

  float meadowFlutterPhase(float time, float seed, float offset) {
    return time * 6.2831853 * (1.30 + 0.90 * seed) + 6.2831853 * offset;
  }

  float bloomPhase(float time, float seed, float offset) {
    return time * (1.30 + 0.70 * seed) + 6.2831853 * offset;
  }

  float stw(float x){ float t = abs(fract(x + 0.5) * 2.0 - 1.0); return t * t * (3.0 - 2.0 * t); }
`,sv=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,b4=`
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
  #endif`,S4=ge?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(vec3(.38,.51,.58),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.)vDeep*=mix(vec3(1.),mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),here_); }`,M4="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Aa(e,t,n=!1,o=[1,1,1],r=!1,s=!1,a=!1,c=null){let[m,d,h]=o.map(i=>i.toFixed(4));e.onBeforeCompile=i=>{(t==="blade"||t==="tree")&&(i.uniforms.uGardenBrush=Co()),i.uniforms.uWt=Dt.t,t==="blade"&&(i.uniforms.uWindMean=Dt.spd,i.uniforms.uGustDir=Dt.gust,i.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+i.vertexShader),t==="tree"&&c&&Object.assign(i.uniforms,c),i.uniforms.uMirror=qv,i.uniforms.uLod=K0,i.uniforms.uLodFar=ec,i.uniforms.uLodNear=Gs,i.uniforms.uLodFeet=tc,i.uniforms.uLodRamp=Nr,i.uniforms.uWidenMax=Nv,i.uniforms.uBare=Ov,i.uniforms.uKin=Fv,i.uniforms.uRise=g4,i.uniforms.uMirrorKeep=R1,i.uniforms.uMirrorScale=iu,i.uniforms.uStepC=qo.c,i.uniforms.uStepHalf=qo.half,i.uniforms.uHouseC=qo.hc,i.uniforms.uHouseHalf=qo.hh,Zt&&t==="blade"&&(Object.assign(i.uniforms,Zt.uniforms),i.vertexShader=Kn+vn+ii+i.vertexShader,i.fragmentShader=Kn+vn+i.fragmentShader),t==="tree"&&(i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(i.vertexShader=fm+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(i.vertexShader=Ad+i.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(i.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+i.vertexShader),t==="cut"&&(i.vertexShader=Nn.CUT_VERT+i.vertexShader,i.fragmentShader=Nn.CUT_FRAG+Nn.CUT_GLSL+i.fragmentShader.replace("#include <map_fragment>","")),t==="blade"&&r&&(i.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+i.vertexShader),t==="blade"&&s&&a?(i.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+i.vertexShader,i.uniforms.uRootC=h1.c,i.uniforms.uRootH=h1.h,i.vertexShader=i.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(i.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+i.vertexShader),i.uniforms.uGrassLean=Bt.uLean,i.uniforms.uGrassFlut=Bt.uFlut,i.uniforms.uGrassTex=Bt.uTex,i.uniforms.uGrassMin=Bt.uMin,i.uniforms.uGrassSize=Bt.uSize,i.uniforms.uTrunk=Nt.uTrunk,i.uniforms.uBranch=Nt.uBranch,t==="tree"&&(i.uniforms.uGustDir=Dt.gust),i.uniforms.uTreeBase=Nt.uBase,i.uniforms.uTreeH=Nt.uHeight,i.uniforms.uFlutter=Nt.uFlutter,i.uniforms.uTreeC=Nt.uCentre,i.uniforms.uTreeW=Nt.uWidth,i.uniforms.uLeafScale=Da.uniforms.uLeafScale,i.uniforms.uShMatrix=We.matrix,i.uniforms.uShMap=We.map,i.uniforms.uShNear=We.near,i.uniforms.uShSize=We.size,i.uniforms.uShOn=We.on,i.uniforms.uShLite=We.lite,(t==="blade"||t==="cut")&&(Object.assign(i.uniforms,V0.uniforms),i.vertexShader=`#define HAS_PART
`+S0()+i.vertexShader),t==="blade"&&(i.uniforms.uBladeSun=nt,i.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+sv+ls+i.vertexShader,i.fragmentShader=sv+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+i.fragmentShader),t!=="tree"&&(i.uniforms.uRearEntry=y4,i.uniforms.uRearEntryBounds={value:new ft(Math.min(...zr.points.map(u=>u[0]))-.6,Math.min(...zr.points.map(u=>u[1]))-.6,Math.max(...zr.points.map(u=>u[0]))+.6,Math.max(...zr.points.map(u=>u[1]))+.6)},i.vertexShader=`uniform vec4 uRearEntry[8];
`+i.vertexShader,i.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+i.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        }
        ${t==="cut"?Nn.CUT_PAINT:""}
        #include <alphatest_fragment>`),i.fragmentShader=Xt+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${b4}
         diffuseColor.rgb*=vDeep;
         ${M4}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),i.vertexShader=w4+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${m}, ${d}, ${h}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${d};
        #endif
        transformed += _root3 / vec3(${m}, ${d}, ${h});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?Nn.cutSway(m,d,h):`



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
                 transformed.y-=hf*.72*.78*compressed/${d};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${d};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${t==="blade"?S4:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${dc[0].toFixed(1)}, ${dc[1].toFixed(1)}, lodDist)), uLod);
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${ge?".36":".18"}*keep)), keep-r1) : 1.;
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
                 transformed.z += fromRoot.y / ${h};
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
                   float t1 = meadowFlutterPhase(uWt, r1, r2);
                   flut = (wdir * (0.55 * sin(t1))
                         + wperp * sin(t1 * 0.79 + TAU * r1 + 1.3)) * uGrassFlut * spd * sh;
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${d};
                 vec2 dsp = dspW / vec2(${m}, ${h});`}
             transformed.x += dsp.x;
             transformed.z += dsp.y;`}
        vShCoord = uShMatrix * vec4((modelMatrix * vec4(transformed, 1.0)).xyz + vec3(shDab.x, 0., shDab.y), 1.0);
        #ifdef SHADE_AT_POINTS
        vShade = pointShade(vShCoord.xyz / vShCoord.w);
        #endif
        #ifdef BLADE_NEAR
        vBladeW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vBladeSide = float(gl_VertexID & 1);
        vBladeNear = uMirror < 0.5 ? 1.0 - smoothstep(2.8, 6.4, distance(cameraPosition, vBladeW)) : 0.0;
        #endif
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var nc=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Io.useWorkers?.(nc);var v1=1,E4=()=>{v1++===0&&Io.useWorkers?.(nc);let e=!0;return()=>{e&&--v1===0&&Io.useWorkers?.(0),e=!1}},Gv=new MessageChannel,Uv=[];Gv.port1.onmessage=()=>Uv.shift()();var Pn=()=>new Promise(e=>{Uv.push(e),Gv.port2.postMessage(0)}),x1=0,D0=async e=>{performance.now()-x1<4||(e&&Et(e),await Pn(),x1=performance.now())},Ae={t0:Jy,tiles:0};if(He){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...s){let a=performance.now();Ae[o+"First"]||(Ae[o+"First"]=a),Ae[o+"N"]=(Ae[o+"N"]||0)+1;let c=r.apply(this,s);return c&&c.then?c.then(m=>(Ae[o+"Last"]=performance.now(),m)):c})};e(Io,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var X0=new si().setMeshoptDecoder(Io),Fs=Sv?await Mv(S1,t4):null;Fs&&(X0.setKTX2Loader(Fs),Fs.init?.());var Qe=ze.get("fish")!=="0"?lm({scene:ye,time:Dt.t,light:e=>mo(e,nt,We,wt)}):null;Qe&&Ct.push(Qe.group);var ht=null,_4=He&&ze.has("meadowrest")&&!Y0&&!J0,Vv=J0&&!Y0?Xy():{url:Yy,abs:Zy},$v=()=>Promise.all([gi({...Vv,cache:"background"},()=>{}),_4?gi({url:Qy,abs:vv,cache:"background"},()=>{}):null]);async function iv([e,t],n){Ae.meadowFetched=performance.now();let o={rest:t,twins:t?0:J0?h0:65536,workerUrl:new URL("./meadow-worker.js?v="+ko,import.meta.url).href,workers:n},r=Y0?X0:new si().register(s=>o.plugin=new E0(s,o));try{let s=await r.parseAsync(e,"./");return o.plugin&&(Ae.meadowDecode=Math.round(o.plugin.ms)),Ae.meadowParsed=performance.now(),s}finally{o.rest=null}}var H0,Ca=null;xv.then(()=>{Ca=$v(),Ca.catch(()=>{})});var G0=await b1;b1=null;Et({type:"stage",stage:"decoding"});Ae.fetched=performance.now();G0&&(w1(),await xv);G0&&X0.parse(G0,"./",async e=>{G0=null,Ae.parsed=performance.now(),!Y0&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!ze.has("interior")&&!navigator.connection?.saveData&&(H0=Ca.then(p=>iv(p,1)),H0.catch(()=>{}),Ca=null),await Ky,Et({type:"stage",stage:"building",frac:0}),await Pn();let t=e.scene;e=null,Rd(t,Te,Ba);let n=t.getObjectByName(le.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},s=new Map;{let p=[];t.traverse(z=>{z.isMesh&&z.userData.lodOf!==void 0&&p.push(z)});for(let z of p){let b=s.get(z.userData.lodOf)||{};z.userData.error?(b.fine||=[]).push({error:z.userData.error,index:z.geometry.index}):b[z.userData.lodLevel]=z.geometry.index,s.set(z.userData.lodOf,b),z.removeFromParent()}p.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let a=p=>{let z=p;for(;z.parent;)z=z.parent;return z},c=async p=>{if(!p.isMesh)return;let z=p.geometry.userData&&p.geometry.userData.quant;if(z&&!p.geometry.userData.dequantized){p.geometry.userData.dequantized=!0;let Q=performance.now();for(let[re,ce]of Object.entries(z)){let ae=performance.now(),te=re==="POSITION"?"position":re==="TEXCOORD_0"?"uv":re.startsWith("TEXCOORD_")?"uv"+re.slice(9):re.toLowerCase(),F=p.geometry.attributes[te];if(!F)continue;let V=F.isInterleavedBufferAttribute?F.data.array:F.array;if(!(V instanceof Int16Array))continue;let N=F.itemSize,q=F.count,Y=new Float32Array(q*N),ie=F.isInterleavedBufferAttribute?F.data.stride:N,ue=F.isInterleavedBufferAttribute?F.offset:0,pe=ce.c,Z=ce.h.map(se=>se/32767);for(let se=0;se<q;se+=16384){se&&await D0();let de=Math.min(q,se+16384);for(let xe=se,ve=ue+se*ie;xe<de;xe++,ve+=ie)for(let Re=0;Re<N;Re++){let ke=V[ve+Re];Y[xe*N+Re]=pe[Re]+Z[Re]*(ke<-32767?-32767:ke)}}p.geometry.setAttribute(te,new we(Y,N)),He&&(Ae.dequantDetail=Ae.dequantDetail||[]).push([p.name,re,+(performance.now()-ae).toFixed(1),F.isInterleavedBufferAttribute?"IL":"BA"])}let oe=p.material?.name;if(oe===le.materials.houseRoofBoards&&gm(p.geometry.attributes.position),oe===le.materials.houseRoofBoards&&(o2(p.geometry),t2(p.geometry)),(oe===le.materials.houseRoofBoards||oe===le.materials.houseRoofEdgeTrim||oe?.startsWith(le.prefixes.housePlaster))&&e2(p.geometry.attributes.position),oe?.startsWith(le.prefixes.housePlaster)){let re=E2(p.geometry);He&&re&&(Ae.posts=re),M2(p.geometry,we)}let ee=performance.now();p.geometry.boundingBox=null,p.geometry.boundingSphere=null,p.geometry.attributes._tree_id||p.geometry.computeBoundingSphere(),He&&(Ae.dequant=Ae.dequant||[]).push([p.name,Math.round(performance.now()-Q),"sphere",Math.round(performance.now()-ee)])}if(p.material?.name?.endsWith(le.substrings.oil)){if(!cn){p.visible=!1;return}p.geometry=p.material.name.includes(le.substrings.leaf)?cn.leaf:cn.wood;for(let Q=p;Q&&Q!==t;Q=Q.parent)Q.position.set(0,0,0),Q.quaternion.identity(),Q.scale.set(1,1,1),Q.updateMatrix();p.updateWorldMatrix(!0,!1)}if(p.name.includes(le.substrings.clothes)){let Q=p.geometry.attributes.normal;if(Q&&!(Q.array instanceof Float32Array)){let oe=new Float32Array(Q.count*3);for(let ee=0;ee<Q.count;ee++)for(let re=0;re<3;re++)oe[ee*3+re]=Q.getComponent(ee,re);p.geometry.setAttribute("normal",new we(oe,3))}}if(p.name.includes(le.substrings.bench)){p.position.set(26.8,p.position.y,-2.3),p.updateWorldMatrix(!0,!1),p.geometry.dispose();let Q=p.matrixWorld.elements,oe=p.scale;p.geometry=mm(oe,ge,(ee,re)=>ct(Q[0]*ee/oe.x+Q[8]*re/oe.z+Q[12],Q[2]*ee/oe.x+Q[10]*re/oe.z+Q[14])-Q[13])}p.name.includes(le.substrings.clothes)&&Q2(p,ct),p.material?.name===le.materials.pier&&(p.geometry.dispose(),p.geometry=Y2(ge)),p.material?.name===le.materials.boat&&(p.geometry.dispose(),p.geometry=G2(ge));let b=p.material,k=b&&(b.emissiveMap||b.map)||null;k&&(k.colorSpace=wo,p.userData.uniformPlaster=!!b?.name?.startsWith(le.prefixes.housePlaster),b?.name?.startsWith(le.prefixes.housePart)&&(k.anisotropy=Math.min(8,be.capabilities.getMaxAnisotropy()))),co.has("warp")&&b?.name?.startsWith(le.prefixes.housePart)&&(p.userData.houseWarp=!0,p.updateWorldMatrix(!0,!1),p.geometry.boundingBox||p.geometry.computeBoundingBox(),Ns.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld))),p.geometry.attributes.color_1&&(p.geometry.setAttribute("color",p.geometry.attributes.color_1),p.geometry.deleteAttribute("color_1"));let A=!!p.geometry.attributes.color,C=!!b?.name?.includes(le.substrings.bark),W=!!b?.name?.includes(le.substrings.leaf),L=!!b?.name?.endsWith(le.substrings.oil)&&(C||W);L&&W&&(k=Ld());let H=Object.keys(le.pictures).find(Q=>k?.name===le.pictures[Q]);H&&(k=Bd(H),k.anisotropy=Math.min(8,be.capabilities.getMaxAnisotropy()));let R=W;if(!R&&b?.name?.includes(le.substrings.petal)){p.visible=!1;return}if(p.name===le.nodes.water){On=gh({renderer:be,camera:he,scene:ye,memoryTier:ge,time:Dt.t,shadow:We,boatWaterline:mv,sun:nt,dev:He&&ze.get("wdev")?ze.get("wdev").split(","):[],ground:Zt,mirror:{MIRROR:qv,MIRROR_KEEP:R1,LOD:K0,knobs:Ue,applyBladeLod:pc,skip:vo,leaf:Da,holdFrame:()=>(g1&1)===1,lods:Hn||C0}}),Ao=On.mesh,To.setRipples(On.ripples),p.visible=!1,p.userData.replaced=!0;return}let T=new ut({map:k,vertexColors:R||C?A:A&&!k,side:$e,fog:!0});T.name=b?.name||"",b?.name===le.materials.pier&&Z2(T,cr.level),b?.userData.tint&&T.color.setRGB(...b.userData.tint);let B=b?.name===le.materials.housePaintRetint||b?.name===le.materials.houseRearDoor;if((B||b?.name?.startsWith(le.prefixes.houseWindow)&&p.geometry.attributes.position.count===4)&&(p.geometry.boundingBox||p.geometry.computeBoundingBox(),Yu(p.geometry.boundingBox,B)),(b?.name===le.materials.boat||b?.name===le.materials.rope)&&j2(T,p,b.name===le.materials.rope),b?.name===le.materials.rope&&vo.push(p),!k&&!A&&b&&T.color.copy(b.emissive&&b.emissive.getHex()?b.emissive:b.color),R&&(p.renderOrder=1),R&&(p.userData.treeCards=!0),C&&(p.userData.treeBark=!0),R&&(T.alphaTest=.5,T.transparent=!1,k||console.warn("tree cards: no atlas texture in the GLB")),b?.name?.startsWith(le.prefixes.houseWindow)){p.geometry.boundingBox||p.geometry.computeBoundingBox();let Q=Vu(p.geometry.boundingBox);p.geometry.attributes.position.count>4&&(T.polygonOffset=!0,T.polygonOffsetFactor=1,T.polygonOffsetUnits=0,p.renderOrder=.5),T.onBeforeCompile=oe=>{oe.uniforms.uWindowSky=zv,oe.uniforms.uSkyShift=xo.shift,oe.uniforms.uSkyNear=xo.near,oe.uniforms.uVisibleSun=Vs,oe.uniforms.uVisibleSunOn=E1;let ee=n0.materials[b.name]||{reflection:1,blur:1};oe.uniforms.uGlazing={value:new Ee(ee.reflection,ee.blur)},oe.uniforms.uRoomPaint=Z0,oe.uniforms.uWoodTile=Tt,oe.uniforms.uDrape={value:Q},oe.uniforms.uRoomSettings={value:new Ee(ee.interior||0,ee.roomVariation||0)},oe.uniforms.uBlindOpening={value:ee.blindOpening||0},oe.uniforms.uFrontDaylight={value:ee.frontDaylight||0},oe.uniforms.uRoomSun=nt,oe.uniforms.uFrontGlazing={value:ee.frontGlazing||0},oe.uniforms.uSideCurtains={value:ee.sideCurtains||0},oe.uniforms.uGlazingLift={value:ee.lift||0},oe.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),oe.fragmentShader=Mf+kf+Tf+ju+lo+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          ${co.has("house")?`{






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
            ${$u}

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
          #include <opaque_fragment>`)},T.customProgramCacheKey=()=>"painted-window-glass-v368d",ia(T)}p.userData.uniformPlaster&&Qm(T,Te,vl,nt,We,Xt,wt);let D=!!b?.name?.startsWith(le.prefixes.houseChimney),P=!!b?.name?.startsWith(le.prefixes.houseFlashing);D&&(p.geometry.dispose(),p.geometry=Hf(ge)),(D||P)&&_m(T,Te,nt,We,Xt,wt,P);let U=p.name.includes(le.substrings.bench);U&&hm(T,nt,We,Xt,wt);let O=!!b?.name?.startsWith(le.prefixes.houseGarden);if(O&&Ui(T,nt,We,Xt,wt,null,b.name===le.materials.doorStep),b?.name?.startsWith(le.materials.houseSillFlowers)&&(p.visible=!1,p.userData.replaced=!0),p.material=T,p.userData.basic=T,p.userData.oilTree=L,p.userData.keepPainted=O||U||D||P||p.userData.uniformPlaster||A&&!k||!L&&(C||W),R0.push(p),Hm(p.name,b?.name)){if(p.castShadow=!(ge&&(C||p.name.includes(le.substrings.clothes))),p.receiveShadow=!0,ge&&(C||p.name.includes(le.substrings.clothes))&&vo.push(p),ge&&C&&(p.userData.lightenRatio=.1,p.userData.lightenError=.06),ge&&p.name.includes(le.substrings.clothes)&&(p.userData.lightenRatio=.3),p.name.includes(le.substrings.house)?(Qh(p,zo.pad,"house"),tt.addOccluder(p)):p.name.includes(le.substrings.bench)&&Qh(p,zo.pad),p.name.includes(le.substrings.bench)){let Q=new K(1,0,0).transformDirection(p.matrixWorld),oe=new K(0,0,1).transformDirection(p.matrixWorld),ee=p.geometry.boundingBox.getCenter(new K).applyMatrix4(p.matrixWorld),re=p.geometry.attributes.position,ce=new K,ae=-1e9;for(let F=0;F<re.count;F++)ae=Math.max(ae,ce.fromBufferAttribute(re,F).applyMatrix4(p.matrixWorld).y);let te=new Map;for(let F=0;F<re.count;F++){if(ce.fromBufferAttribute(re,F).applyMatrix4(p.matrixWorld),ce.y<ae-.12)continue;let V=ce.clone().sub(ee).dot(Q),N=Math.round(V/.05),q=te.get(N);(!q||ce.y>q.y)&&te.set(N,{a:N*.05,y:ce.y,f:ce.clone().sub(ee).dot(oe)})}n1("setPerch",{c:ee,along:Q,front:oe,bins:[...te.values()].sort((F,V)=>F.a-V.a)})}else p.name.includes(le.substrings.clothes)&&a4(p,nh);p.name.includes(le.substrings.bench)&&tt.addBench(p)}else p.receiveShadow=!0;if(L&&W&&(p.receiveShadow=!0),p.name===le.nodes.meadow||p.parent?.name===le.nodes.meadow){let Q=a(p).getObjectByName(le.nodes.meadowTable);if(!(Q&&(Q.geometry||Q.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return zp({o:p,mat:T,name:b?.name,table:Q,meshes:R0,homeInverse:o,groundY:ct,ground:Zt,footprint:Qe?.footprint,half:J0,maxWidth:Nv.value,knobs:Ue,rootQuant:h1,windify:Aa,breathe:D0,expanded:()=>{Ae.meadow=performance.now()}})}if(p.name===le.nodes.meadowTable||p.parent?.name===le.nodes.meadowTable){p.visible=!1;return}if(p.parent&&p.parent.name===le.nodes.island&&k){if(Zt){let Q=nu(p,o,Wr.island,cr.level.value);mo(Q.material,nt,We,wt,{leafy:!0,low:!0}),ye.add(Q),Ct.push(Q)}Qe&&Qe.sampleGround(p),zo.grid||setTimeout(()=>{zo.grid||s4(p)},1500)}else if(p.name===le.nodes.tree||C){Nt.init(cn.box),zo.trunk={x:Rt[0]+.2,z:Rt[2]+.03,r:rh,top:Nt.base+.55*Nt.height};let Q=Bc(p.geometry);Aa(T,"tree",!1,[1,1,1],!1,!1,!1,Q);let oe=new ti({depthPacking:Zs,side:$e});Aa(oe,"tree",!1,[1,1,1],!1,!1,!1,Q),oe.customProgramCacheKey=()=>"wood-depth-v755";{let ee=T.onBeforeCompile;T.onBeforeCompile=re=>{ee(re),re.uniforms.uBarkFlat=x4,re.vertexShader=d4+re.vertexShader.replace("#include <project_vertex>",m4+"#include <project_vertex>"),re.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+re.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}p.customDepthMaterial=oe}else if(R){let Q=Bc(p.geometry);Aa(T,"tree",Ya(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Q),L&&W&&p4(k);let oe=T.onBeforeCompile;if(T.onBeforeCompile=ee=>{if(oe&&oe(ee),L){ee.uniforms.uOilSun=nt,ee.uniforms.uOilLive=wt,ee.uniforms.uCanopyC=B0.centers,ee.uniforms.uCanopyR=B0.radii,ee.uniforms.uCanopyRight=B0.right,ee.uniforms.uCanopyDepth=B0.depth;let re=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
            uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
            float canopyTransmission(vec3 p,vec3 sun) {
              float thickness=0.0;
              for(int i=0;i<6;i++) {
                vec3 offset=p-uCanopyC[i];
                vec3 o=vec3(dot(offset,uCanopyRight),offset.y,dot(offset,uCanopyDepth))/uCanopyR[i];
                vec3 d=vec3(dot(sun,uCanopyRight),sun.y,dot(sun,uCanopyDepth))/uCanopyR[i];
                float a=dot(d,d),b=dot(o,d),c=dot(o,o)-1.0,disc=b*b-a*c;
                if(disc>0.0) {
                  float nearT=(-b-sqrt(disc))/a,farT=(-b+sqrt(disc))/a;
                  thickness+=max(0.0,farT-max(.12,nearT));
                }
              }
              return exp(-thickness*.78);
            }


            float crownThin(vec3 p,vec3 way) {
              vec3 a=vec3(30.6,10.0,-2.9)-p, b=vec3(32.7,14.1,-3.0)-p, u=cross(a,way), v=cross(b,way);
              return exp(-2.5*exp(-dot(u,u)/4.2)*smoothstep(-1.9,.9,dot(a,way))-1.7*exp(-dot(v,v)/1.7)*smoothstep(-1.2,.6,dot(b,way)));
            }

            float canopySkin(vec3 p) {
              float r=9.;
              for(int i=0;i<6;i++) {
                vec3 offset=p-uCanopyC[i];
                r=min(r,length(vec3(dot(offset,uCanopyRight),offset.y,dot(offset,uCanopyDepth))/uCanopyR[i]));
              }
              return smoothstep(.35,1.1,r);
            }
            `,ce=ge?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",ae=`uniform vec3 uOilSun; uniform float uOilLive;
`+(ce&&ce+re+ls),te=Ya(p.geometry,"_leaf_seed");ee.vertexShader=ae+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vSkyward, vCrest;
`+Pd+ee.vertexShader.replace("1.06 * uLeafScale *",()=>`1.06 * uLeafScale * leafUnder(_leaf_pivot, ${te?"_leaf_seed":".5"}) *`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Ya(p.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${te?"_leaf_seed":"0.5"};
             { float both=treeRow(4).w, step_=floor((both+2.)*.25); vClump=both-4.*step_; vSkyward=step_/127.5-1.; }
             vCrest = treeGust(_leaf_pivot,0.);
             ${ce&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2||through.y>-.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),ee.fragmentShader=Xt+(ce&&ce+`varying float vShade;
`||re)+Dd+Wd+`const float NEAR_LEVEL=${(ge?Rc.phone:Rc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vSkyward, vCrest;
            `+ee.fragmentShader.replace("#include <map_fragment>",rv).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));
              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;



              ${ce?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);
              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition)), nearLeaf=1.-group;
              float own=1.; ${ce?"own=vShade;":"if(counts)own=meadowShadowFast();"}
              float skyFace=smoothstep(-.57,.63,vOilNormal.y);
              float spray=.5+.5*sin(dot(vLeafRest,vec3(2.17,3.11,2.81))+1.6*r1);
              float brush=clamp(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))/.216,.64,1.27);
              vec2 xy=vec2(vLeafRest.x+.48*vLeafRest.z,vLeafRest.y-.31*vLeafRest.z);
              vec4 paint=texture2D(uGardenBrush,xy*.34);
              float fine=0., under=0.;
              if(nearLeaf>0.){
                float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);

                vec3 side=normalize(cross(sunDir,vec3(0.,1.,0.)));
                float fleck=smoothstep(.60,.74,texture2D(uGardenBrush,vec2(dot(vOilPosition,side),dot(vOilPosition,cross(side,sunDir)))*.47+vec2(.05,.03)*vCrest).r+.10*(r1-.5))*smoothstep(.10,.55,shell);
                fine=nearLeaf*(.44*(facing-.5)+.22*(shell-.5)+.18*(spray-.5)+.20*(skyFace-.5)-.15*(1.-own)+.22*(paint.r-.5)+.26*(r1-.5)+.16*fleck+.13*smoothstep(.20,.62,through.y)+NEAR_LEVEL);
                under=nearLeaf*smoothstep(.02,.50,dot(normalize(vOilNormal),through));
              }
              vec3 col=paintedCrown(vLeafRest,vSunSide,vClump,vSkyward,r2,fine);
              float value=smoothstep(.03,.62,sqrt(dot(col,vec3(.2126,.7152,.0722))));
              if(nearLeaf>0.){
                if(through.y>-.2) col=crownUnder(col,value,through.y,${ce?"vCanopy.y":"crownThin(vOilPosition,through)"},shell,vClump,vSkyward,paint.r,r1,r2);
                col*=1.+nearLeaf*(.17*(r2-.5)+.24*(paint.g-.5));

                col=mix(col,mix(vec3(.030,.052,.010),vec3(.345,.372,.044),smoothstep(.25,.85,value))*(.80+.36*r2),under*smoothstep(.10,.50,value)*.45);

                float skin=${ce?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.003,.007,.004);
              }

              col+=group*(1.-smoothstep(.30,.75,value))*vec3(.005,.014,.010);

              if(vCrest>0.){
                float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
                col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vCrest*smoothstep(.55,.92,fract(vLeafSeed*61.7))*(1.-.45*plate));
                col*=1.+.24*vCrest*shown;
              }


              if(against>0.){
                float thin=${ce?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              #include <opaque_fragment>`)}ee.fragmentShader=ee.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},L){let ee=new ti({depthPacking:Zs,map:k,alphaTest:.5,side:$e});Aa(ee,"tree",Ya(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Q);let re=ee.onBeforeCompile;ee.onBeforeCompile=ce=>{re(ce),ce.fragmentShader=ce.fragmentShader.replace("#include <map_fragment>",rv)},ee.customProgramCacheKey=()=>"leaf-depth-v223-"+p.name,p.customDepthMaterial=ee}T.customProgramCacheKey=()=>"treecards-"+p.name,console.log(`tree cards: ${p.geometry.attributes.position.count} verts, tint ${A?"COLOR_0":"none"}, canopy ${Nt.height.toFixed(1)} m x ${Nt.uWidth.value.toFixed(1)} m`)}else p.name.includes(le.substrings.clothes)&&(p.userData.shadowDynamic=!0,Hu(T),Ke.pending=p);let X=A&&!k&&!O&&!(b?.name||"").startsWith(le.prefixes.housePart),$=p.userData.uniformPlaster||D||P||U||O||R||X;$||mo(T,nt,We,wt,{wind:p.name===le.nodes.tree||C,turf:p.parent?.name===le.nodes.island,glass:!!b?.name?.startsWith(le.prefixes.houseWindow),roof:b?.name===le.materials.roofPaint1||b?.name===le.materials.roofPaint2,bark:C,soft:p.name.includes(le.substrings.clothes),stiff:ge&&p.name.includes(le.substrings.clothes),skim:b?.name===le.materials.boat||b?.name===le.materials.pier,returns:b?.name===le.materials.houseEavesFront,trim:b?.name===le.materials.houseRoofEdgeTrim,houseCentre:new K(...vl.center),ground:p.parent?.name===le.nodes.island?Zt:null,bank:{level:cr.level,time:Dt.t},sward:ge,breeze:Dt}),p.userData.keepPainted=!0,p.userData.shadowRole={material:b?.name,cast:p.castShadow,receive:p.receiveShadow,response:R?"translucent canopy":X?"meadow":$?"authored sun/fill":"shared sun/fill"};let j=p.geometry.userData.lod&&s.get(p.geometry.userData.lod.id),ne=p.userData.uniformPlaster?"walls":b?.name===le.materials.roofPaint1?"roof":null;if(ne){r[ne]=p;let Q=p.geometry.attributes.position;for(let oe of new Set([p.geometry.index,j?.near,j?.far]))oe?.array&&hu(oe.array,ee=>Q.getZ(ee)+3.52)}pu(r.roof,r.walls),b?.name===le.materials.ground&&T.side===$e&&(T.side=H1,T.shadowSide=$e,vu(p,T,Te)),j&&Hn?j.near?p.userData.lodPending={near:j.near,far:j.far||null,fine:j.fine}:j.far&&(p.userData.lod={near:p.geometry.index,far:j.far,on:"near"},Hn.add(p)):sn&&!j&&!X&&!R&&p.geometry.index&&p.geometry.index.count>=Ql*3&&sn.push(p),Dr&&!X&&!R&&p.geometry.index&&p.geometry.index.count>=Ql*3&&Dr.push(p)},m=await h4;m&&await Io.ready,cn=m&&jd($d(Io,m),{keep:ge?Da.keep:1,phone:ge});let d=[];t.traverse(p=>{p.isMesh&&d.push(p)});let h=[],i=performance.now();for(let p=0;p<d.length;p++){let z=d[p];performance.now()-i>4&&(Et({type:"stage",stage:"building",frac:p/d.length}),await Pn(),i=performance.now()),x1=performance.now();let b=performance.now();await c(z),He&&h.push([z.name,Math.round(performance.now()-b)])}He&&(Ae.visits=h.sort((p,z)=>z[1]-p[1]).slice(0,8)),Ae.visited=performance.now(),ye.add(t),Ct.push(t),Ve.doors=(()=>{let p=t.getObjectByName(le.nodes.house);return p?Bo.map(z=>p.localToWorld(new K(...z.at))):[]})(),n&&(Ve.view=Hh(n,xt)),Ve.door=Ve.doors[0]||null;{let p=t.getObjectByName(le.nodes.house);if(p){p.updateWorldMatrix(!0,!1);let z=p.matrixWorld.clone().invert(),b=new K;To.setKeepOut((k,A)=>(b.set(k,p.matrixWorld.elements[13],A).applyMatrix4(z),b.x>-5.3&&b.x<8.32&&b.z>-8.18&&b.z<1.16))}}Kp(Ve,{phone:u4,still:ze.has("capture"),off:ze.has("nohouse"),plain:X0,ktx2Code:()=>U0?Promise.resolve():f1(),decodeWorkers:E4,letGo:()=>Uo.releaseMovement(),withTextures:async()=>new si().setMeshoptDecoder(Io).setKTX2Loader(await Mv(U0||f1())),room:()=>({yieldTask:Pn,THREE:Te,scene:ye,still:_t,levelsWorker:ze.has("nolevels")?null:new URL("./simplify-worker.js?v="+ko,import.meta.url).href,root:t,collide:zo,memoryTier:ge,lookat:k1,pose:ze.get("interior"),renderer:be,camera:he,fly:ro,clipAlso:[le.nodes.meadow,le.nodes.island],roof:{box:Ns,names:le}})}),(ze.has("interior")||He&&ze.has("scroll"))&&Ve.load();let u=()=>{--v1===0&&Io.useWorkers?.(0),Fs&&Fs.dispose()},f=async()=>{let p=b=>Et({type:"stage",stage:"warming",frac:b}),z;for(let b=0;b<2;b++)try{p(.035),z=await(H0||(Ca||$v()).then(k=>iv(k,nc)));break}catch(k){console.warn("meadow load",k),await Promise.allSettled([yi(Vv.abs),yi(vv)])}finally{H0=Ca=null}if(u(),!z){jp("The meadow could not load.");return}{p(.09);let b=z.scene;z=null,b.userData.terrainProfile!==Ba.version&&console.warn("meadow: terrain profile "+b.userData.terrainProfile+" vs the core's "+Ba.version);let k=[];b.traverse(A=>{A.isMesh&&k.push(A)});for(let A of k)await D0(),await c(A);if(p(.19),Qe&&Qe.clearMeadow(b,cu),ta(b,new Set),gn.length&&!ze.has("capture")){b.updateMatrixWorld(!0);let A=gn[0].mesh,C=lu().filter(W=>W!==A.material).map(W=>gu(A,W));await vi(Te,be,ye,b,C,"meadow",null,W=>p(.19+.19*W)).catch(W=>console.warn("meadow staging",W)),Tu(b)}ye.add(b),Ct.push(b),Ae.meadowReady=performance.now(),Lu().then(A=>{A&&console.info(`cache: ${A} old world file${A>1?"s":""} removed`)})}};{let p=null,z=null;if(t.traverse(k=>{k.isMesh&&k.userData.treeBark&&(p=k),k.isMesh&&k.userData.treeCards&&(z=k)}),z&&cn){let k=Nd(z.geometry,"_leaf_seed");Da.attach(z,A=>k.getX(A),!0)}p&&cn&&(p.userData.lod={near:p.geometry.index,far:cn.far,on:"near"},ir.add(p),o1(p,cn.far));let b=p&&await v4;if(b&&(await Io.ready,av=Id(p,qd(Io,b),ge)),p&&!p.castShadow){let k=Iu(p.geometry.attributes.position,[31.38,Fd+.5,-3.01],10.5);k&&(ye.add(k),vo.push(k))}}Ae.twigs=performance.now(),await Pn();let l=Wf(t,le);if(l){if(co.has("warp"))for(let p of l.spots)p.add(Iv(p,Ns));n1("setRoof",l.spots,l.yaw)}t.traverse(p=>{p.isMesh&&p.material?.name===le.materials.chimneyFlue&&p.material.color.setHex(1971729)});{let p=t.getObjectByName(le.nodes.house),z=null;if(t.traverse(b=>{b.isMesh&&b.material?.name===le.materials.doorStep&&(z=b)}),p){p.updateWorldMatrix(!0,!1);let b,k,A=[];p.traverse(O=>{O.material?.name?.startsWith(le.prefixes.houseWindow)&&O.geometry.attributes.position.count===4&&A.push(O),O.material?.name===le.materials.houseRearDoor&&(b=O),O.material?.name===le.materials.housePaintRetint&&(k=O)}),Lp(t,le,p);let C=Sm(),W=L0=Bu();for(let O of[C,W])Ui(O.material,nt,We,Xt,wt,null,O===W),O.userData.houseWarp=!0,O.castShadow=!0,O.userData.keepPainted=!0,p.add(O),ir.add(O);C.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Mm(C.material);let L=O=>mo(O,nt,We,wt);n2(Te,L,p,A,!0);{let O=p.getObjectByName("window_beads");O&&xs(O.geometry)}[k,b].forEach((O,X)=>{if(O)for(let $ of d2(O,Bo[X],L,p))I0?.add($)});let{w:H,d:R}=xn,T=p.localToWorld(new K(xn.x,0,xn.z)),B=new K(1,0,0).transformDirection(p.matrixWorld),D=new K(0,0,1).transformDirection(p.matrixWorld),P=new Ee(B.x,B.z).normalize();qo.c.value.set(T.x,T.z,P.x,P.y),qo.half.value.set(H/2+.06,R/2+.06),Zt&&(Zt.uniforms.uStoneFrame.value.copy(qo.c.value),Zt.uniforms.uStoneHalf.value.set(H/2,R/2));let U=p.localToWorld(new K((xt.x[0]+xt.x[1])/2,0,(xt.z[0]+xt.z[1])/2));qo.hc.value.set(U.x,U.z,P.x,P.y),qo.hh.value.set((xt.x[1]-xt.x[0])/2-.42,(xt.z[1]-xt.z[0])/2-.42),Zt&&(Zt.uniforms.uHomeFrame.value.copy(qo.hc.value),Zt.uniforms.uHomeHalf.value.copy(qo.hh.value)),z&&S2({planks:z,house:p,slab:{w:H,d:R,at:T,x:B,z:D},light:O=>Ui(O,nt,We,Xt,wt),rear:Bo.find(O=>O.tint&&O.frame===le.materials.doorStep)})}}He&&console.info("shadow audit "+JSON.stringify(R0.map(p=>({name:p.name,...p.userData.shadowRole,movingDepth:!!p.customDepthMaterial}))));{let p=t.getObjectByName(le.nodes.island),z=new Xe().setFromObject(p||t);Bt.init(z)}if(window.S=ye,window.RENDERER=be,window.CAM=he,window.CTRL=_1,window.PHYS={Wind:Is,Grass:Bt,Tree:Nt,Cloth:Ke,Part:V0},Yv(!0),Ae.halve0=performance.now(),ge){let p=[];hc(ye,z=>p.push(z),Pr);for(let z of p)xi(z,1024)&&await D0()}Ae.halve=performance.now();let x=sn&&sn.length?$h(ye,sn):[],v=Dr&&Dr.length?A0(Dr):null,E=p=>!!p.material?.name?.includes(le.substrings.bark),M=p=>!!p.userData.sashRanges||(p.name===le.nodes.island||p.parent?.name===le.nodes.island)&&!p.userData.lod?.far||!!p.geometry.attributes._leaf_pivot||!!p.geometry.attributes._root3q||p===Ke.mesh||p===Ke.pending;if(Hn&&qn&&!ze.has("fulldetail")){Ds=e1(Bs(ye,1500,M));for(let{o:p}of Ds)(E(p)||p.name===le.nodes.island||p.parent?.name===le.nodes.island)&&(p.userData.keepThin=0)}let y=p=>!(p.userData.sashRanges||p.userData.lod||p.userData.within||Ar(p,le)>.25||p.name.includes(le.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(z=>p.geometry.attributes[z])||p===Ke.mesh||p===Ke.pending),g=C0?A0(Bs(ye,Zl,p=>!y(p))):null;m1=du(R0,le),p1=[...m1],L0&&(L0.geometry.computeBoundingBox(),p1.push({mesh:L0,drift:.35}));{let p=t.getObjectByName(le.nodes.house);p&&(p.updateWorldMatrix(!0,!1),Os=fi(p.matrixWorld))}ye.traverse(p=>{let z=Ar(p,le);z&&_t.add(p,z)});let S=ta(ye,new Set([(Ke.mesh||Ke.pending)&&(Ke.mesh||Ke.pending).geometry,...x.map(p=>p.geometry)]));if(console.info(`memory: ${(S/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ae.release=performance.now(),co.has("warp")){let p=Ns,z={uHB0:{value:p.min.clone()},uHB1:{value:p.max.clone()}},b=A=>{Object.assign(A.uniforms,z);let C=/uniform mat4 uShMatrix/.test(A.vertexShader)&&/vShCoord\s*=/.test(A.vertexShader);A.vertexShader=`uniform vec3 uHB0, uHB1;
`+A.vertexShader.replace("#include <project_vertex>",`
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
            transformed += inverse(mat3(modelMatrix)) * d;${C?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},k=A=>{if(A.userData.warped)return;A.userData.warped=!0;let C=A.onBeforeCompile,W=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(L,H)=>{C&&C(L,H),b(L)},A.customProgramCacheKey=()=>W()+"-warp",A.needsUpdate=!0};ye.traverse(A=>{if(!(!A.isMesh||!A.userData.houseWarp)){for(let C of Array.isArray(A.material)?A.material:[A.material])k(C);A.castShadow&&(A.customDepthMaterial?k(A.customDepthMaterial):(A.customDepthMaterial=new ti({depthPacking:Zs}),k(A.customDepthMaterial),A.userData.shadowStatic=!0))}})}let w=av;w&&(ye.add(w),Ct.push(w),_t.add(w,1),ir.add(w));let _=null;if(Zt&&co.has("grass")){let p=Wm(ct,Bt,o,Qe?.footprint,Wr.island);mo(p.material,nt,We,wt,{leafy:!0}),ye.add(p),Ct.push(p),_t.add(p,Ar(p,le));{let k=qm(ct,Bt,(A,C,W)=>ea(A,C,o,Qe?.footprint)<W,ge);mo(k.material,nt,We,wt,{turf:!0}),ye.add(k),Ct.push(k),_t.add(k,.2),vo.push(k)}if(ze.get("turf")!=="0"){let k=Zt.uniforms.uGroundBox.value;La=Jp(ge?"phone":"desk",{...Zt.uniforms,...V0.uniforms,uGardenBrush:Co(),uTurfSun:nt,uWt:Dt.t,uWindMean:Dt.spd,uGustDir:Dt.gust,uGrassLean:Bt.uLean,uGrassFlut:Bt.uFlut,uGrassTex:Bt.uTex,uGrassMin:Bt.uMin,uGrassSize:Bt.uSize,uShMatrix:We.matrix,uShMap:We.map,uShNear:We.near,uShSize:We.size,uShOn:We.on,uShLite:We.lite},Qp(k,ct,(A,C)=>ea(A,C,o,Qe?.footprint)),k),ye.add(La.group),Ct.push(La.group),He&&(window.TURF=La)}let z=o&&Im(ct,Bt,o,ge,!0,pf.map(k=>k.foot));if(z&&(mo(z.material,nt,We,wt,{turf:!0}),ye.add(z),Ct.push(z),Ps.add(z),_t.add(z,Ar(z,le))),o&&(_=Do(()=>import("./door-corner-22UGBOB5.js"),"the flowers by the door",3).catch(k=>(console.warn("the flowers by the door did not load",k),null))),w){$m(w,ct);let k=Vm(w,ct,Bt,ge);mo(k.material,nt,We,wt,{turf:!0}),ye.add(k),Ct.push(k),Ps.add(k),_t.add(k,Ar(k,le)),ge&&vo.push(k)}let b=Qe&&Xm((k,A)=>Qe?.ground(k,A)??ct(k,A),Bt,ge);b&&(mo(b.material,nt,We,wt,{turf:!0}),ye.add(b),Ct.push(b),Ps.add(b),_t.add(b,Ar(b,le)),ge&&vo.push(b));{let k=w2(ct,cr.level.value,(A,C,W)=>ea(A,C,o,Qe?.footprint)<W,ge,Qe?.SEAT);mo(k.material,nt,We,wt),ye.add(k),Ct.push(k),_t.add(k,.05),ge&&vo.push(k)}{let k=_d(ct,{level:cr.level,time:Dt.t},ge);mo(k.material,nt,We,wt,{leafy:!0}),ye.add(k),Ct.push(k),k.userData.lod={near:k.geometry.index,far:new we(new k.geometry.index.array.constructor(0),1),on:"near"},q0.add(k),vo.push(k);let A=zd(ct,{level:cr.level},ge);A.userData.lod={near:A.geometry.index,far:k.userData.lod.far,on:"near"},ye.add(A),Ct.push(A),q0.add(A),vo.push(A)}}(async()=>{Et({type:"stage",stage:"warming"});let p=Promise.resolve(null);Qe&&(p=Qe.build().catch(T=>(console.error("station failed",T),null)));try{await f()}catch(T){console.error("meadow",T),Bn("The meadow could not load.");return}if(Nn=await _){O0=Nn.doorCorner(o,ct,ge,()=>!!window.HOUSE_WALK?.ajar);let[T]=O0.meshes;Aa(T.material,"cut"),ye.add(T),Ct.push(T),He&&(window.CORNER=O0),F0=Nn.meadowDrifts(ct,T.material,{light:ge,local:o,camp:Qe?.footprint});let[B]=F0.meshes;ye.add(B),Ct.push(B),He&&Object.assign(window,{DRIFTS:F0,FLOWERS:Nn.flowersStanding})}let z=await p;Qe&&z&&(ir.add(Qe.picnic),ir.add(Qe.seat)),await Pn(),ir.update(he),Ps.update(he),q0.update(he);let b=(Hn&&!ze.has("fulldetail")?tp(ye):[]).filter(T=>Ml(T,he.position,.5*be.domElement.height*Math.abs(he.projectionMatrix.elements[5]))),k=Su(Te,ye,he,{hides:Os?.from(he.position)?(T,B)=>!B.userData.houseWarp&&Os.hides(T):null,boxes:T=>_t.boxesNow(T)});try{await Ht.prepare(ye,he,k.now,Mu(be,ye,Hr.light))}catch(T){console.warn("compileAsync",T)}Ae.compiled=performance.now();let A=[];if(hc(ye,T=>{!T.isDataTexture&&!T.isVideoTexture&&!T.isCubeTexture&&T.version&&T.image?.width&&T.image?.height&&T.image.complete!==!1&&A.push(T)}),await wu(be,A,T=>Et({type:"stage",stage:"warming",frac:.415+.15*T})),Ae.uploaded=performance.now(),Ae.programs=await _u(be,Pn),Ae.bindings=performance.now(),!ze.has("capture")){let T=d.filter(B=>B.visible&&!B.isSkinnedMesh&&!B.geometry.userData.dynamic&&!Array.isArray(B.material)&&B.geometry.attributes.position?.count>=16e3);if(T.length){let B=D=>Et({type:"stage",stage:"warming",frac:.565+.185*D});await vi(Te,be,ye,new mn,T,"island",null,B).catch(D=>console.warn("island staging",D))}}Ae.staged=performance.now(),Et({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(T=>requestAnimationFrame(T));let C=performance.now();L1(),Ae.warm=[Math.round(performance.now()-C)],Et({type:"stage",stage:"warming",frac:.94});let W=bu(be.getContext());if(Ke.pending){let T=Ke.pending;await Ke.prepare(T,Pn),Ke.pending=null;let B=qu(P=>mo(P,nt,We,wt));if(await Ht.prepare(ye,he,[B]),ye.add(B),Ct.push(B),ir.add(B),ge&&(B.castShadow=!1,vo.push(B)),!T.castShadow){let P=Gu(Ke);P&&(ye.add(P),vo.push(P))}let D=T.userData.lodPending;if(D&&Hn){T.userData.lodPending=null;for(let U of["near","far"])D[U]&&(D[U]=Ke.line.thin(D[U]));let P=ze.has("fulldetail")?null:D.fine?.map(({error:U,index:O})=>({error:U,index:Ke.line.thin(O)}));T.userData.lod={near:D.near,far:D.far,on:"near",...P&&{fine:P}},T.geometry.setIndex(D.near),Hn.add(T),P&&I0?.add(T)}}await W,Et({type:"stage",stage:"warming",frac:1}),await Pn(),Ae.warmed=performance.now(),vc(ye,be,Pr),setTimeout(()=>vc(ye,be,Pr),15e3),Ae.ready=performance.now(),setTimeout(()=>Eu(be,k.later,T=>Ht.prepareOne(T,ye,he)).then(T=>{Ae.allPrograms=[T,performance.now()]},T=>console.warn("later shaders",T)).then(()=>b.length&&vi(Te,be,ye,new mn,b,"far off")).then(()=>rd(be,go?512:1024)).then(()=>sd(be,go?512:1024)).catch(T=>console.warn("the close tiles",T)).then(()=>{Ae.tiles=performance.now()}),250),!ze.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let T=document.querySelector("meta[name=rooms]")?.getAttribute("content");T&&!ze.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:T,fetchPriority:"low"}))},4e3),Qe&&Qe.layout&&n1("setCamp",Qe.SEAT,Qe.layout),i4(),Qe&&z&&Do(()=>import("./host-FIXZURJM.js"),"the fishing seat").then(({createSeat:T})=>{ht=T({renderer:be,camera:he,scene:ye,station:Qe,sea:Ao,pano:xo.panoTex,warm:B=>Ht.prepare(ye,he,B),lens:(B,D,P)=>{z1.hold=1-B,he.near=1.5+(P-1.5)*B,he.fov=ro.fov0+(D-ro.fov0)*B,Q0()},onChange:B=>{To.setQuiet(B),B?Uo.releaseMovement():Uo.syncFromCamera()}}),He&&(window.FISHSEAT=ht),ht&&ze.get("fish")==="seat"&&ht.sit()}).catch(T=>console.warn("the fishing seat did not load",T)),Qe&&He&&(window.STATION=Qe);let L=(T,B)=>Math.round(Ae[B]-Ae[T]);console.info(`load: fetch ${L("t0","fetched")} ms, parse ${L("fetched","parsed")} ms, build ${L("parsed","visited")} ms, finish ${L("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ae;let H=document.getElementById("loading");if(H.style.opacity=0,setTimeout(()=>H.remove(),700),Et({type:"ready"}),Kv.ready(),Us.ready(),He&&ze.get("off")){let T=new Set(ze.get("off").split(","));if(T.has("post")&&Xv(!1),T.has("mirror")&&(Ue.noMirror=!0),T.has("shadow")&&(be.shadowMap.enabled=!1),T.has("meadow"))for(let{mesh:B}of gn)B.visible=!1;T.has("tree")&&ye.traverse(B=>{B.isMesh&&B.geometry.attributes._tree_id&&(B.visible=!1)}),T.has("water")&&Ao&&(Ao.visible=!1),console.info("off: "+[...T].join(", "))}if(Do(()=>import("./fish-body-2AP3G5ZX.js"),"the fish").then(({fishGeometry:T})=>To.leap.setBody(T())).catch(T=>console.warn("the fish did not load; none leaps",T)),v){for(let T of v)_t.has(T.o)&&(T.corners=T.positions.slice());Ae.lightenPending=!0,Kh(v,{workerUrl:new URL("./simplify-worker.js?v="+ko,import.meta.url).href,ratio:0,later:Ws.add,fine:{errors:nv,moving:[Ke.mesh,Ke.pending]}}).then(T=>{Ae.mirrorFar=T;for(let B of v)B.o.userData.lod&&(C0.add(B.o,nv.at(-1)),Ws.add(()=>Pv.add(B.o))),B.corners&&(_t.levelsOf(B.o,B.corners),B.corners=null);console.info("mirror levels (desktop): "+T.map(B=>`${B[0]} ${B[1]} -> ${B[2]}`).join("; ")+` in ${T[0]?T[0][3]:0} ms`)},T=>console.warn("mirror levels failed; the mirror keeps every triangle",T)).then(()=>{let T=A0(Bs(ye,Zl,B=>!y(B)||g.some(D=>D.o===B)).filter(B=>B.geometry.attributes.position.array));return t1([...g,...T].map(B=>({...B,attributes:[]})),{errors:Gh,workerUrl:new URL("./simplify-worker.js?v="+ko,import.meta.url).href,each:B=>{_t.has(B.o)&&_t.levelsOf(B.o,B.positions),B.o.userData.lod.fine&&C0.add(B.o)}})}).then(T=>{Ae.lake=T,console.info("the lake's levels (desktop): "+T.map(B=>B.join(" ")).join("; ")+` in ${T.ms} ms`)},T=>console.warn("no levels for the lake; it keeps every triangle",T)).finally(()=>{Ae.lightenPending=!1})}let R=()=>{if(!Ds)return;let T=Bs(ye,1500,B=>M(B)||Ds.some(D=>D.o===B)).filter(B=>B.geometry.attributes.position.array);t1([...Ds,...e1(T)],{workerUrl:new URL("./simplify-worker.js?v="+ko,import.meta.url).href,each:B=>{B.o.userData.lod.fine&&Ws.add(()=>I0.add(B.o)),_t.has(B.o)&&_t.levelsOf(B.o,B.positions)}}).then(B=>{Ae.eyeLevels=B,console.info("eye levels (phone): "+B.map(D=>D.join(" ")).join("; ")+` in ${B.ms} ms`)},B=>console.warn("no eye levels; the near ones stay",B))};if(sn?.length||R(),sn&&sn.length){Ae.lightenPending=!0;let T=(Ke.mesh||Ke.pending)&&(Ke.mesh||Ke.pending).geometry;jh(sn,x,{workerUrl:new URL("./simplify-worker.js?v="+ko,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([T])}).then(B=>{Ae.lightened=B;for(let D of sn)D.userData.lod&&(Ws.add(()=>Hn.add(D)),_t.levelsOf(D));console.info("lightened (phone): "+B.map(D=>`${D[0]} ${D[1]} -> ${D[2]} near / ${D[3]} far tris`).join("; ")+` in ${B[0]?B[0][4]:0} ms`)},B=>{console.warn("lightening failed; the phone keeps every triangle",B),ta(ye,new Set([(Ke.mesh||Ke.pending)&&(Ke.mesh||Ke.pending).geometry]))}).finally(()=>{Ae.lightenPending=!1,Ae.lighten=performance.now(),R()})}if(Go.readyAt||(Go.readyAt=performance.now()),ge){let T=new Pt,B=new Me,D=new dn;Ke.seen=()=>{let P=Ke.mesh;return!P||P.castShadow||!P.visible?!!P&&P.castShadow:(P.geometry.boundingSphere||P.geometry.computeBoundingSphere(),D.copy(P.geometry.boundingSphere).applyMatrix4(P.matrixWorld),D.radius+=1,B.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),T.setFromProjectionMatrix(B),T.intersectsSphere(D))}}ze.get("tier")==="phone"&&Vo.wholeLadder()})()},e=>{yi(l1),console.error("island_world.glb failed to parse",e),Bn("The island could not load.")});var jv=!0,Ht=fh({renderer:be,samples:He&&+ze.get("msaa")||(ge&&!M1?4:2),halfKuwahara:!1});Ev=!0;yu(Ht.target);To.overPost({renderer:be,post:Ht});He&&(window.POST=Ht);var Kv=oh({renderer:be,scene:ye,extraTextures:Pr,build:ko,overlay:ze.has("stats"),tier:()=>({memory:ge,touch:document.body.classList.contains("touch"),applied:Go.applied,ladderOn:Go.on}),load:()=>Ae,targets:()=>{let e=be.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...Ht.targets()),Ao){let n=Ao.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Hr.light&&Hr.light.shadow.map&&t.push({name:"shadow",w:Hr.light.shadow.mapSize.x,h:Hr.light.shadow.mapSize.y,bpp:8}),qs.cache&&t.push({name:"shadow cache",w:qs.cache.width,h:qs.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Dt.on=!1);Lv();function Xv(e){jv=e}var{SUN:Hr,placeSun:z4,setLiveLight:Yv,updateShadowMapSize:k4,updateShadowUniforms:T4}=Eh({scene:ye,oilSun:nt,plasterLive:wt,visibleSunOn:E1,shadow:We,knobs:Ue}),qs=yf({renderer:be,light:Hr.light,knobs:Ue,on:We.on,near:We.near});He&&(window.SHADOW_CACHE=qs);{let e=be.shadowMap,t=e.render,n=Nt,o=new Ee,r=n.uBranch.value.map(()=>new Ee);e.render=function(...s){if(!(ge&&Ue.shadowHold&&Ue.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let a=n.uFlutter.value,c=[Ze.heave.value,Ze.roll.value,Ze.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((m,d)=>{r[d].copy(m),m.set(0,0)}),n.uFlutter.value=0,Ze.heave.value=Ze.roll.value=Ze.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((m,d)=>m.copy(r[d])),n.uFlutter.value=a,[Ze.heave.value,Ze.roll.value,Ze.pitch.value]=c}}}if(He){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:K,MathUtils:bo,camera:he,FLY:ro,setCamMode:Rv,restoreHero:T1,LOOKAT:k1,HOME_DROP:kv,postMat:Ht.material,Wind:Is,WIND:Dt,placeSun:z4,HORIZON:z1,applyHorizon:Q0,COLLIDE:zo,groundY:ct,windowVariants:n0,TERRAIN_PROFILE:Ba,setPainterly:Xv,setLiveLight:Yv,VISIBLE_SUN:Vs,BUILD:ko})}var A4=document.getElementById("fps"),s1=0,i1=performance.now(),Br=performance.now(),Cr=0,Hs=0,Ra=go;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Br=performance.now()},{passive:!0});var cv=0,P0=performance.now(),c1=new K;function Zv(){if(!Ve.door||Ve.state==="ready"||Ve.pending||ze.has("nohouse"))return;he.getWorldDirection(c1);let e=!1;for(let t of Ve.doors){let n=t.x-he.position.x,o=t.z-he.position.z,r=Math.hypot(n,o);r>30||Math.abs(he.position.y-t.y)>3||(Ve.state==="idle"&&r<20&&Ve.prefetch(),r<4.5&&n*c1.x+o*c1.z>.35*r&&(e=!0))}Ve.byDoor=e,e?$o().show(Ve.state==="failed"?"try again":wf.in,()=>{ro.on||Rv("fly"),Uo.releaseMovement(),Ve.pending=!0,$o().show("0%",null),Ve.state==="failed"&&(Ve.state="idle"),Ve.load()}):$o().hide()}var W0=zu(be.getContext()),lv={position:new K,rotation:new bt,projection:new Me,w:0,h:0,remember(){this.position.copy(he.position),this.rotation.copy(he.quaternion),this.projection.copy(he.projectionMatrix),this.w=be.domElement.width,this.h=be.domElement.height},unchanged(){return this.w===be.domElement.width&&this.h===be.domElement.height&&this.position.distanceToSquared(he.position)<1e-8&&1-Math.abs(this.rotation.dot(he.quaternion))<1e-10&&this.projection.equals(he.projectionMatrix)}};be.setAnimationLoop(ku(e=>{if(!Ae.ready)return;let t=window.SCROLL;if(t?.busy&&(Br=performance.now(),t.inside)){Hs=Cr=0,P0=Br,t.frame(e);return}let n=W0.ready(),o=performance.now(),r=Ve.pending&&Ve.state==="loading";if(r&&($o().show(Math.min(99,Math.round(100*Ve.progress))+"%",null),(!n||!Vo.resizePending)&&lv.unchanged()&&(W0.slow||Ve.view?.covered(he)))){Hs=Cr=0,P0=o;return}(Uo.active()||ht&&ht.moving)&&(Br=o);let s=!(ht&&ht.busy)&&!Fn?.busy&&!j0?.day.on&&o-Br>(Ra?2e4:2e3),a=Ue.dragFps!==!1&&o-Br<400,m=s&&window.HOUSE_WALK?.cat?.inAction()?Ra?1e3/30:1e3/60:Ra?1e3/20:1e3/30,d=r?1e3/12:s?m:Ra&&!a?1e3/30:0;if(He&&(window.__rest={idle:s,minInterval:d,sinceInput:Math.round(o-Br),touch:Ra}),e>0||(e=o),d||(Cr=0),d){if(e<Cr-4)return;Cr=e-Cr>d?e+d:Cr+d}let h=performance.now(),i=Hs?e-Hs:h-P0;Hs=e;let u=i/1e3,f=Math.min(u,s?1/15:1/30),l=Math.min(u,.1);Go.on&&Go.readyAt&&h-Go.readyAt>3e3&&!s&&!r&&Vo.tierStep(i,h,Ra?40:20),Go.readyAt&&Kv.frame(i),P0=h,Dt.on&&(cv+=f,Is.step(f),Bt.step(f),Nt.step(f),Ke.step(f)),Dt.t.value=cv,xo.update(l),To.update(l),$0?.update(l),n&&Qv(),ht&&ht.busy?ht.tick(l):(ro.on?Bv(l):Dv(l),Zv(),tt.tick(l)),Fn?.tick(l),j0?.tick(l,tt.place?tt.state:"free"),V0.update(he.position,h/1e3),h-i1>=500&&(A4.textContent=`${Math.round(s1*1e3/(h-i1))} fps \xB7 wind ${Is.U.toFixed(1)} m/s`,s1=0,i1=h),!ro.on&&!(ht&&ht.busy)&&(_1.update(),Cv(null)),ht&&ht.near(he.position),f4(),n&&(s1++,L1(e),t?.busy&&t.after(f),Ve.state==="loading"||Ve.state==="idle"&&Ve.byDoor?(lv.remember(),W0.submitted()):W0.clear())}));var N0=!0,fv=-1,uv=0,g1=0;function Qv(){Vo.resizeForFrame()&&(he.aspect=innerWidth/innerHeight,ro.fov0=Av(he.aspect),ht?.busy||(he.fov=ro.fov0),Q0(),tt.refit())}function L1(e=performance.now()){Vo.resizePending&&Qv(),window.HOUSE_WALK?.cat?.advance(e),g1++,Ws.look(he);let t=.5*be.domElement.height*Math.abs(he.projectionMatrix.elements[5]),n=Da.update(Math.hypot(he.position.x-Nt.cx,he.position.z-Nt.cz),t);if(Da.main(),ge){let a=Hn.update(he),c=performance.now();(Ue.shadowHold&&Ue.shadowEveryFrame!==!0?a||qs.stats.away||Math.abs(n-fv)>.05||c-uv>4e3:Ue.shadowEveryFrame!==!1||(g1&1)===1)&&(N0=!0,fv=n,uv=c),be.shadowMap.autoUpdate=!1,be.shadowMap.needsUpdate=N0,N0=!1}ir.update(he)&&(N0=!0),Ue.eyeLevel!==!1&&(Pv||I0)?.eye(he,t,Ue.eyePx),Ps.update(he),q0.update(he),Ue.insectSight!==!1?To.insects.look(he):To.insects.show(),O0?.update(he,t),F0?.update(he,t),On&&(On.swell.want=tt.place?.swell&&(tt.state==="seated"||tt.state==="in")?1:0),On&&On.updateCamera(he,cr.level,ht?.busy,ht&&Qe.SEAT),k4(),T4(),$2(Dt.t.value),K0.value=Ue.lodOff?0:1,Ue.mirrorKeep!==void 0&&(R1.value=Ue.mirrorKeep),pc(he,1,K0.value>=.5,Ue.lodRangeOff),La?.update(he,be);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Ve.byDoor)&&Ue.doorView!==!1&&Ve.view,s=Ue.roomView!==!1&&o?.windows;try{let a=Ue.sightLines===!1?null:m1;r&&r.begin(he,Ao,gn,a),s&&s.begin(he,o.doors,be.shadowMap,Ct,Ao,gn,Ue.roomInMirror?null:vo,Ue.roomRanges!==!1,a,Ve.view,Ue.storeys!==!1?o.storeys:null),Ue.turfCut!==!1&&La?.cut(_v(he)),jv?Ht.render(ye,he,Ue):be.render(ye,he)}finally{n4(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=L1;He&&(window.BODIES=_t);window.STEP=e=>{ro.on?Bv(e):Dv(e),Zv()};window.HOUSE=Ve;dv();
