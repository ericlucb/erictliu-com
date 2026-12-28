import{a as ys,b as sl,c as Lf}from"./chunk-M4BFKAR3.js";import{a as ds}from"./chunk-RCV6XGHQ.js";import{a as Zc,c as Jc,d as _f,e as Nf,g as Ff}from"./chunk-2QQP5LGV.js";import{b as h1,c as p1}from"./chunk-AAEIPFEF.js";import{a as Ko,b as Ef,c as zf,d as kf,e as Tf,f as Rf,i as Af,j as If}from"./chunk-DYLYKFWO.js";import"./chunk-OGP34RWG.js";import{a as nf,b as to,g as Df,h as Hf,j as Bf,l as Wf,m as Pf,q as Mn,r as Xo,s as bs,u as Of,v as Ss,x as Cf}from"./chunk-CXNKVBGA.js";import{a as rl}from"./chunk-7BJK746O.js";import{a as Gc,b as Uc,c as Vc,d as $c,e as jc,f as Kc,g as Xc,h as Yc,i as Qc,j as vr,k as sa,l as cf,m as ff,n as uf,o as hf,p as pf,q as vf,r as hs,s as ps,v as xf,x as Sf,y as Mf}from"./chunk-36OXBVQX.js";import{e as gf,f as st,g as yf,h as wf,i as vs,j as bf}from"./chunk-WKWEGJUZ.js";import{A as Yf,B as cl,C as Qf,D as Zf,E as Jf,F as Ts,I as e1,M as t1,N as o1,O as n1,Q as r1,S as wr,T as m1,U as dl,V as As,W as ml,a as nt,b as rf,c as af,d as Sn,e as gr,f as yr,g as xs,i as gs,j as ws,k as qf,l as Gf,m as Ms,n as _s,o as Uf,p as Es,q as Yo,r as il,s as Vf,t as ll,u as zs,v as ks,w as $f,x as jf,y as Kf,z as Xf}from"./chunk-B55BRB7A.js";import{b as a1,d as s1,f as Rs,g as i1,h as l1,i as fl,j as ul,k as c1,l as f1,m as u1,n as d1}from"./chunk-VKGYSRG6.js";import{a as xo,c as ls}from"./chunk-ACOZCF3A.js";import{a as jo,b as fs,c as sf,d as nl,e as go,f as St,g as lf,h as Lo}from"./chunk-3XGIEMIQ.js";import"./chunk-5IDW2WSM.js";import{b as Do,c as Xt,d as pr}from"./chunk-B2LZOGYZ.js";import{a as Mt,b as ms,c as xr,d as al,e as df,f as mf}from"./chunk-3U6JVE7L.js";import{a as hr,b as aa,c as ef,d as us,e as tf,f as of}from"./chunk-B3OIH7K6.js";import{d as cs}from"./chunk-HLGINFE5.js";import{a as Le}from"./chunk-KJ373GZL.js";import{$ as os,$a as $o,Ba as Kt,C as eo,Da as lo,E as cr,Ea as na,F as fr,Fa as ke,G as Sc,Ga as Tc,H as Mc,Ha as ut,I as wn,Ia as Xe,J as ur,Ja as He,L as _c,La as Rc,Ma as ot,Na as rs,Qa as Ac,R as Ec,Ra as At,Sa as vo,Tb as Oc,Va as Lc,Vb as Cc,Wa as as,Xa as ss,Ya as On,Yb as Fc,Za as Dc,_a as Hc,_b as Ic,aa as zc,ab as Bc,ba as Ao,bb as ra,bc as qc,c as hc,e as pc,fb as bn,g as Ke,ga as ns,ha as ol,hb as Wc,i as vc,ja as io,ka as ze,l as xc,p as gc,pa as tt,qa as dr,qb as Pc,r as yc,sa as pt,ta as Y,tb as Nc,ua as Ve,v as wc,va as Vo,w as bc,wa as kc,x as ts,xa as Ee,yb as is,z as lr,za as mr}from"./chunk-ZGNZQBAB.js";import"./chunk-WOT6VMZA.js";var{sin:br,cos:ia,abs:w2,PI:v1}=Math,la={x:1.466,y:2.511,z:-8.026,pitch:.36},hl={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function x1(){let e=ls({lod:!0}),t=5260085,n=8743241;function o(a,i,h,d,m,l,f,c=0){let u=[];for(let v of[-1,1])for(let _ of[-1,1])for(let y of[-1,1]){let b=_*m*.5,g=y*l*.5;u.push(xo(a+v*d*.5,i+b*ia(c)-g*br(c),h+g*ia(c)+b*br(c)))}function p(v,_,y,b,g){let w=e.point(u[v],f,g),S=e.point(u[_],f,g);e.face(w,S,e.point(u[y],f,g),e.point(u[b],f,g))}p(0,2,4,6,1),p(1,5,3,7,.68),p(0,1,2,3,.61),p(4,6,5,7,.84),p(2,3,6,7,1.23),p(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of Gc)for(let i of[-1,1]){let h=a+i*Uc,d=Xc(h);for(let m=0;m<5;m++){let[l,f]=Yc(h,m),c=d+l,u=$c+f-l;o(h+(m-2)*Vc,c+u*.5,jc+.0305,.097,u,.061,r[(m+(i===1?2:0))%5])}for(let m of Kc){let l=d+m;o(h,l,-7.901,.5,.079,.039,7633766),o(h,l+.038,-7.926,.5,.009,.009,10921346),o(h-i*.117,l,-7.926,.31,.028,.011,t),e.tube(xo(h-i*.267,l-.038,-7.92),xo(h-i*.267,l+.038,-7.92),.014,.014,t,7);for(let f of[0,.19])e.blob(h-i*f,l,-7.935,.01,.01,.005,10059869,0,4)}}let s=la.x;for(let a of[-1,1]){let i=s+.643*a;o(i,2.33,-7.837,.063,.394,.081,6902584),o(i,2.449,-8.046,.058,.062,.47,8020550,-la.pitch),o(i,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let i=s+(a-4.5)*.165,h=.011*ia(a*1.35)-.016*br(a*v1/9);o(i,la.y+h*.4,la.z,.163,.044,.598+.016*br(a*3),[8744275,9599835,9008734][a%3],-la.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);for(let a of hl.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let i=7,h=.021,d=[];for(let m=0;m<=i;m++){let l=m/i*v1/2,f=.232,c=.594+f*br(l),u=-7.826-.25*(1-ia(l)),p=xo(0,.25*br(l),f*ia(l)).normalize(),v=.019+.007*w2(2*m/i-1);d.push([-1,1].map(_=>[-1,1].map(y=>xo(a+y*h,c+_*v*p.y,u+_*v*p.z))))}for(let m=0;m<i;m++){let[l,f]=[d[m],d[m+1]],c=6440757,u=.62+.4*m/i,p=(v,_,y,b,g)=>e.face(e.point(v,c,g),e.point(_,c,g),e.point(y,c,g),e.point(b,c,g));p(l[0][0],l[0][1],f[0][0],f[0][1],1.25-u*.5),p(l[1][1],l[1][0],f[1][1],f[1][0],u),p(l[0][1],l[1][1],f[0][1],f[1][1],.88),p(l[1][0],l[0][0],f[1][0],f[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Ls=1e-4,Qo=48;function g1(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let r=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:a},i)=>a.forEach((h,d)=>{r[h]=i,s[h]=d})),t.forEach(({ids:a,at:i},h)=>{let d=a.map(i),m=0,l=0;for(let[S,E]of d)m=Math.max(m,S),l=Math.max(l,E);let f=new Float32Array(Qo).fill(-1),c=new Float32Array(Qo).fill(9),u=new Float32Array(Qo).fill(-9),p=(S,E)=>Math.min(Qo-1,Math.max(0,Math.floor(S/E*Qo))),v=(S,E)=>{let z=p(S,m),x=p(E,l);f[z]=Math.max(f[z],E),c[x]=Math.min(c[x],S),u[x]=Math.max(u[x],S)};for(let[S,E]of d)v(S,E);for(let S=0;S<n.length;S++){let E=n[S],z=n[S%3===2?S-2:S+1];if(E>z||r[E]!==h||r[z]!==h)continue;let[x,M]=d[s[E]],[k,A]=d[s[z]],H=Math.ceil(2*Qo*Math.max(Math.abs(k-x)/m,Math.abs(A-M)/l));for(let W=1;W<H;W++)v(x+(k-x)*W/H,M+(A-M)*W/H)}let _=S=>S.map((E,z)=>{let x=[S[z-1],E,S[z+1]].filter(M=>M!==void 0&&Math.abs(M-E)<.03);return x.reduce((M,k)=>M+k,0)/x.length}),y=_(f),b=_(c),g=_(u),w=(S,E,z)=>{let x=Math.min(Qo-1,Math.max(0,E/z*Qo-.5)),M=Math.floor(x),k=Math.min(Qo-1,M+1);return Math.abs(S[M]-S[k])>.05?S[p(E,z)]:S[M]+(S[k]-S[M])*(x-M)};d.forEach(([S,E],z)=>{let x=Math.max(0,Math.min(w(y,S,m)-E,S-w(b,E,l),w(g,E,l)-S)),M=a[z]*4;o[M]=S/Ls,o[M+1]=E/Ls,o[M+2]=x/Ls,o[M+3]=h+2})}),o}var b2=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${Jc}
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
`;function y1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Ls}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+b2+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Cn,cos:Sr,PI:M1,min:Fn,max:_r,abs:Mr,hypot:w1,asin:S2,floor:M2}=Math,pl=M1*2,vl=(e,t,n)=>{let o=Fn(1,_r(0,(n-e)/(t-e)));return o*o*(3-2*o)},_t={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},_2=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ds=e=>{let t=Fn(21.9999,_r(0,(e+2.75)/.25)),n=M2(t),o=t-n,r=d=>_2[Fn(22,_r(0,d))],[s,a,i,h]=[r(n-1),r(n),r(n+1),r(n+2)];return a+.5*o*(i-s+o*(2*s-5*a+4*i-h+o*(3*(a-i)+h-s)))},xl=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Zo={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},E2=(e,t,n)=>{let o=e-_t.mid[0],r=n-_t.mid[1],s=o*_t.along[0]+r*_t.along[1];return[s,o*_t.across[0]+r*_t.across[1]-_t.off,t-Ds(s)]},Hs=(e,t,n)=>[_t.mid[0]+e*_t.along[0]+(t+_t.off)*_t.across[0],n+Ds(e),_t.mid[1]+e*_t.along[1]+(t+_t.off)*_t.across[1]];function _1(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),s=[];for(let a=0;a<o;a++){let[i,h,d]=E2(n.getX(a),n.getY(a),n.getZ(a));if(Mr(i)>2.6||d<-.2||d>.075||Mr(h)>.11)continue;let m=xl[0];for(let v of xl)Mr(v[0]-i)<Mr(m[0]-i)&&(m=v);let l=Mr(i-m[0]),f=t(a),c=i>2.262||i<-2.475,u=(!f||c)&&w1(h,d)<(c?.024:.0175),p=!f&&l<.034&&d>.004;if(u||p){r[a]=1;let v=Fn(1,.0028/_r(1e-4,w1(h,d))),_=l<(c?.3:.17)?m[0]+Math.sign(i-m[0])*Fn(l,.016):i;n.setXYZ(a,...Hs(_,h*v,d*v))}else{let v=(1-vl(.013,.062,l))*(1-vl(-.08,-.165,d));if(v>0){let _=_r(-Zo.nip,Fn(Zo.nip,h*.16));n.setXYZ(a,...Hs(i,h+(_-h)*v,d))}}!f&&l<(Mr(i)>2.45?.07:.3)&&s.push(a)}return n.needsUpdate=!0,{strays:s,gone:r,thin:a=>{let i=a.array,h=[];for(let d=0;d<i.length;d+=3)r[i[d]]&&r[i[d+1]]&&r[i[d+2]]||h.push(i[d],i[d+1],i[d+2]);return new ke(new i.constructor(h),1)}}}var b1=0,S1=1,z2=2,k2=3;function T2(){let e=cs(),t=Zo.r,n=a=>{let i=a?14:6;xl.forEach(([m,l,f],c)=>{e.id=c;let u=1+.05*Cn(c*5.1),p=Sr(l),v=Cn(l),_=Sr(f),y=Cn(f);e.shift=([w,S,E])=>{let z=w*p-E*v,x=w*v+E*p;return Hs(m+z,S*_-x*y,S*y+x*_+Ds(m)-Ds(m+z))};let b=Zo.head*u,g=a?[[b,1e-4],[b-6e-4,.004],[b-.0024,.0073],[b-.0054,.0094],[b-.0086,.0098],[b-.0118,.0088],[b-.0142,.007],[b-.0162,.0064],[b-.0184,.0067],[b-.022,.008],[.019,t],[.015,t],[Zo.crotch,t]]:[[b,1e-4],[b-.004,.0088],[b-.01,.0096],[b-.016,.0064],[Zo.crotch,t]];e.net(g.length-1,i,(w,S,E,z)=>{let[x,M]=g[z],k=w*pl;e.put([M*Sr(k),M*Cn(k),x],w,x,b1)}),a&&e.net(3,i,(w,S,E,z)=>{let x=w*pl,M=t+[2e-4,.001,.001,2e-4][z];e.put([M*Sr(x),M*Cn(x),[.0108,.011,.0182,.0184][z]],w,z/3,z2)});for(let w of[-1,1]){let S=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],E=(z,x)=>{let M=Zo.crotch+(Zo.foot*u-Zo.crotch)*z,k=t*(1-.1*z)*(z>.9?Math.sqrt(_r(.1,1-((z-.9)/.108)**2)):1),A=.004+.003*vl(.55,1,z),H=S2(Fn(.94,.003/k)),W=H+(M1-2*H)*x;return[k*Sr(W),w*(A+k*Cn(W)-.003),M]};e.net(S.length-1,a?10:4,(z,x,M,k)=>e.put(E(S[k],z),.5+w*(.05+.4*z),E(S[k],z)[2],b1)),e.net(S.length-1,1,(z,x,M,k)=>e.put(E(S[k],z),z,E(S[k],z)[2],S1)),a&&e.net(1,10,(z,x)=>{let M=E(1,z),k=E(1,.5);e.put(x?[0,(M[1]+k[1])/2,M[2]-8e-4]:M,z,x,S1)})}}),e.shift=m=>m,e.id=20;let h=a?150:40,d=a?9:4;e.net(h,d,(m,l)=>{let f=_t.end*(2*l-1),c=m*pl;e.put(Hs(f,_t.r*Sr(c),_t.r*Cn(c)),m,f,k2)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new ke(s.slice(0,o),1),far:new ke(s.slice(o),1)}}var R2=`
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
`;function E1(e){let{geometry:t,near:n,far:o}=T2(),r=new lo({side:Ke,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(h,d)=>{s.call(r,h,d),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+R2+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let i=new He(t,r);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:n,far:o,on:"near"},i}var Bs=.5,_n=8;function A2(e,t,n){let[o,r,s]=t,a=Array.from({length:Math.ceil((n-r)/Bs)},()=>[]);for(let l=0;l<e.count;l++){let f=e.getY(l);if(f<=r||f>=n)continue;let c=e.getX(l),u=e.getZ(l);Math.hypot(c-o,u-s)<4&&a[Math.floor((f-r)/Bs)]?.push(c,u)}let i=[],h=o,d=s,m=1;return a.forEach((l,f)=>{for(let c=0;c<4;c++){let u=[];for(let _=0;_<l.length;_+=2)Math.hypot(l[_]-h,l[_+1]-d)<m*1.45+.08&&u.push(l[_],l[_+1]);if(u.length<16)return;let p=_=>{let y=u.filter((b,g)=>g%2===_).sort((b,g)=>b-g);return(y[Math.floor(y.length*.03)]+y[Math.floor(y.length*.97)])/2};h=p(0),d=p(1);let v=[];for(let _=0;_<u.length;_+=2)v.push(Math.hypot(u[_]-h,u[_+1]-d));m=v.sort((_,y)=>_-y)[v.length>>1]}i.push([h,r+(f+.5)*Bs,d,m])}),i}function z1(e,t,n){let o=A2(e,t,n);if(o.length<4)return null;let[r,s]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([s[0],s[1]+Bs,s[2],s[3]*.8]);let a=[],i=[];return o.forEach(([h,d,m,l],f)=>{for(let c=0;c<_n;c++){let u=c/_n*Math.PI*2;if(a.push(h+l*Math.cos(u),d,m+l*Math.sin(u)),!f)continue;let p=(f-1)*_n+c,v=(f-1)*_n+(c+1)%_n;i.push(p,p+_n,v,v,p+_n,v+_n)}}),T1("Trunk shade",a,i)}function k1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:d,binding:m}of e){let{nx:l,ny:f}=d,c=n.length/3,u=new Set;for(let{id:p,keys:v,blend:_}of m)r.add(p),_>.3&&u.add(v[0]);n.push(...d.rest);for(let p=0;p<f-1;p++)for(let v=0;v<l-1;v++){let _=p*l+v;u.has(_)&&o.push(c+_,c+_+l,c+_+1,c+_+1,c+_+l,c+_+l+1)}}let s=t.length/3,a=[[],[]],i=1/0,h=-1/0;for(let d=0;d<s;d++)i=Math.min(i,t[d*3]),h=Math.max(h,t[d*3]);for(let d=0;d<s;d++){let m=t[d*3];!r.has(d)&&(m-i<.16||h-m<.16)&&a[m-i<.16?0:1].push(d)}for(let d of a){if(d.length<8)continue;let m=y=>{let b=d.map(g=>t[g*3+y]).sort((g,w)=>g-w);return[b[Math.floor(b.length*.05)],b[Math.floor(b.length*.95)],b[0],b[b.length-1]]},[l,f]=m(0),[,,c,u]=m(1),[p,v]=m(2),_=n.length/3;for(let y of[c,u])n.push(l,y,p,f,y,p,f,y,v,l,y,v);for(let y=0;y<4;y++){let b=(y+1)%4;o.push(_+y,_+y+4,_+b,_+b,_+y+4,_+b+4)}o.push(_+4,_+7,_+5,_+5,_+7,_+6)}return T1("Laundry shade",n,o)}function T1(e,t,n){let o=new Xe;o.setAttribute("position",new ut(t,3)),o.setIndex(n);let r=new He(o,new lo({colorWrite:!1,depthWrite:!1,side:Ke}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function R1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var A1=`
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
`;var L1=`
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
`;var Jo=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,In=16,It={rect:{value:Array.from({length:In},()=>new tt(0,0,-1,-1))},no:{value:new Float32Array(In)},span:{value:Array.from({length:4},()=>new ze(0,0))},kind:{value:new Float32Array(In)},n:0},ca=[];function D1(e,t=!1,n=-3.52,o=1.47){if(It.n>=In)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:It.n++};s<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),ca.push(a),ca.sort((i,h)=>i.wall-h.wall||i.no-h.no),ca.forEach((i,h)=>{It.rect.value[h].fromArray(i.rect),It.kind.value[h]=i.kind,It.no.value[h]=i.no}),It.span.value.forEach((i,h)=>i.set(ca.filter(d=>d.wall<h).length,ca.filter(d=>d.wall<=h).length))}var H1=`uniform vec4 uHwOpen[${In}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${In}], uHwOpenKind[${In}];
`,B1=`{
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
}`,W1=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,P1=`{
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


    vec2 lot=vec2(rl.x*.55,t*.42)+rear*9.; float batch=.62*hwNoise(lot)+.38*hwNoise(lot*2.07+vec2(7.1,3.3));
    vec3 hue=mix(vec3(.727,.308,.115),vec3(.62,.30,.155),smoothstep(.35,.70,batch));
    hue/=dot(hue,vec3(.2126,.7152,.0722));
    R*=mix(vec3(1.),dot(alb,vec3(.2126,.7152,.0722))*hue/alb,.40);



    float kiln=hwNoise(vec2(rl.x*.94+.2*t,t*.73)+rear*13.);
    float glaze=smoothstep(.33,.71,.62*batch+.38*kiln);
    R*=mix(vec3(.79,.53,.52),vec3(1.19,1.06,.91),glaze);
    float foot=1.-smoothstep(.12,.45,fwidth(t)), whole=1.-smoothstep(.25,.80,max(fwidth(t),fwidth(rl.x)/.2685));


    float gx=length(dFdx(rl)), gy=length(dFdy(rl)), px=max(gx,gy), held=1.-smoothstep(.030,.085,px), sx=fract((rl.x+5.246+.134)/.2685);

    vec4 s=vec4(.694,.424,.22,.5); if(held>.0) s=textureLod(uWoodTile,vec2(f*.60,sx*.2685)/1.7+vec2(h1*7.,h2*5.),log2(max(sqrt(gx*gy)*float(textureSize(uWoodTile,0).x)/1.7,1.)));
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
    vec2 bed=sp*vec2(3.3,4.1)+vec2(rear*17.,0.); float clump=.60*hwNoise(bed)+.40*hwNoise(bed*2.07+vec2(7.1,3.3))+.22*lodge;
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
}`,N1=`{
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
}`;var fa={sun:{value:null},live:{value:0}},L2="vec3(.765,0.,.644)",Er=sa.front,O1=.744,lt=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},C1={day:[-.86,-1.42],low:[1.15,-.52]},yo={rafter:-6.91+(go[0].x[0]+go[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},gl=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${lt(Er.x)},${lt(Er.y+.457)}), tip=top+lean*${lt(Er.z-O1)}, q=p-vec2(${lt(Er.x)},${lt(Er.y)})-lean*${lt(Er.z-O1)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${C1.day.map(lt)}),vec2(${C1.low.map(lt)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${lt(yo.lip)}?-1.:p.y-(${lt(yo.tiles)}-${lt(yo.lip)}*down)+.020*abs(sin((p.x-lean.x*${lt(yo.lip)})*14.6));
  float t=(${lt(yo.under)}-p.y)/down; if(t>past&&t<${lt(yo.out)}+.02){ float x=(p.x-lean.x*t-${lt(yo.rafter)})/${lt(yo.bay)}; in_=max(in_,min(${lt(yo.half)}-abs(fract(x+.5)-.5)*${lt(yo.bay)},(${lt(yo.out)}-t)*down)); }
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
`;function zr(e,t=.744,n="1."){let o=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(s,a)=>{o.call(e,s,a),Object.assign(s.uniforms,{uCastSun:fa.sun,uCastLive:fa.live,uCastLow:Do,uCastNone:Xt,...s.uniforms.uHwOpen?{}:{uHwOpen:It.rect,uHwOpenSpan:It.span,uHwOpenKind:It.kind}}),s.vertexShader=`varying vec3 vCastAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),s.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(s.fragmentShader)?"":Jo)+gl+s.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${lt(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${L2},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(vCastAt.xy,vCastAt.z-${lt(t)},px_,uCastLow)*sun_,vCastAt.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>r()+"-cast",e}var Lt=`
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
`;var Rr={tile:{value:null},on:{value:0},dusk:Xt},D2=`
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
`;async function F1(e,t){let n=aa(e,D2,t,"bark");await e.compileAsync(n.scene,n.camera),Rr.tile.value=n.paint(!0,t<1024?2:8).texture,Rr.on.value=1}var kr={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Tr=e=>e.toFixed(2),I1=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Tr(kr.wide[0])}, ${Tr(kr.wide[1])}, smoothstep(${Tr(kr.from[0])}, ${Tr(kr.from[1])}, meets));
  return smoothstep(${kr.behind.map(Tr)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${kr.to.map(Tr)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,q1=`
uniform sampler2D uBarkTile; uniform float uBarkOn, uBarkDusk; float barkSun = 0.;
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


  float flood = in_ * smoothstep(.46, .78, facing + .5 * roam) * smoothstep(.4, .8, seen), calm = max(.70 * flood, .55 * uBarkDusk);
  float tone = mix(clamp(s.r + .40 * (s.g - .5), 0., 1.), .555 + .20 * (s.r - .5) + .06 * (s.g - .5), calm); high = mix(high, .26 + .22 * s.a, .75 * flood);
  vec3 shade = mix(mix(vec3(.112, .074, .094), vec3(.270, .198, .184), smoothstep(.22, .48, tone)), vec3(.440, .372, .356), smoothstep(.52, .78, tone));
  vec3 light = mix(mix(vec3(.200, .100, .058), vec3(.345, .198, .096), smoothstep(.22, .48, tone)), vec3(.470, .300, .156), smoothstep(.52, .78, tone)); light = mix(light, vec3(.565, .392, .218), high) * (1. - .16 * flood);
  shade += vec3(.004, .040, -.010) * (1. - smoothstep(1.2, 2.6, p.y)) * (1. - own);
  vec3 c = mix(shade, light, in_); float deep = s.b * mix(1., smoothstep(.40, .75, s.b), .8 * flood);
  c = mix(c, mix(vec3(.030, .018, .034), vec3(.066, .030, .030), in_), .94 * deep); barkSun = in_ * (1. - .75 * deep);
  return vec4(c, deep);
}
`;var ua={tile:{value:null},on:{value:0}},H2=`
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
`,B2=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function G1(e,t){let n=aa(e,H2,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=aa(e,B2,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),ua.tile.value=r.paint().texture,o.dispose(),ua.on.value=1}function U1(e,t,n=0){let o=new Int32Array(t*t),r=o.length,s=0,a=0,i=0;for(;i<r;){for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let h=s>>>28,d=i+16<r?i+16:r;for(s<<=4,a-=4;i<d;i++){let m=0,l;for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(;(l=Math.clz32(~s))>=a;)for(m+=a,s=a=0;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(m+=l,s=s<<l<<1,a-=l+1;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let f=h?m<<h|s>>>32-h:m;s<<=h,a-=h;let c=i%t;o[i]=(f&1?-(f+1>>1):f>>1)+(i<t?c?o[i-1]:0:c?o[i-1]+o[i-t]-o[i-t-1]:o[i-t])}}return o}function V1(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=U1(o,n.island.N),s=U1(o,n.ground.N,n.island.bytes),a=({N:i,x0:h,z0:d,cw:m,ch:l},f)=>{let c=new Float32Array(r.length);for(let u=0;u<c.length;u++)c[u]=(r[u]+(f?f[u]:0))/n.scale;return{N:i,x0:h,z0:d,cw:m,ch:l,h:c}};return{island:a(n.island),ground:a(n.ground,s),profile:n.profile}}function $1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!W2(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function W2(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var j1=`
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
`;var X1=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function K1(e){let t=new Uint8Array(e),n=new DataView(e),o=R=>n.getUint32(R,!0),r=o(48),s=o(64);if(o(12)||o(44)!==1||t[r+12]!==163||n.getUint16(r+10,!0)!==40||o(32)>1||o(36)!==1)throw new Error("not an opaque ETC1S picture");let a=o(20),i=o(24),h=o(40),d=0,m=0,l=0,f=0,c=(R,B)=>{d=R,m=R+B,l=f=0},u=R=>{for(;f<R;)l|=(d<m?t[d++]:0)<<f,f+=8;let B=l&(1<<R)-1;return l>>>=R,f-=R,B},p=R=>{for(;f<16;)l|=(d<m?t[d++]:0)<<f,f+=8;let B=R.of[l&R.mask],D=B>>>16;return l>>>=D,f-=D,B&65535},v=R=>{let B=0,D=0,N;do N=u(R+1),B|=(N&(1<<R)-1)<<D,D+=R;while(N>>R);return B},_=R=>{let B=Math.max(1,...R),D=new Uint32Array(1<<B),N=new Uint32Array(18),C=new Uint32Array(18);for(let T of R)T&&N[T]++;for(let T=1;T<17;T++)C[T+1]=C[T]+N[T]<<1;return R.forEach((T,L)=>{if(!T)return;let P=C[T]++,q=0;for(let V=0;V<T;V++)q=q<<1|P&1,P>>=1;for(;q<D.length;q+=1<<T)D[q]=T<<16|L}),{of:D,mask:D.length-1}},y=()=>{let R=u(14);if(!R)return null;let B=new Array(21).fill(0),D=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],N=u(5);for(let L=0;L<N;L++)B[D[L]]=u(3);let C=_(B),T=new Array(R).fill(0);for(let L=0;L<R;){let P=p(C);if(P<17)T[L++]=P;else if(P===17)L+=u(3)+3;else if(P===18)L+=u(7)+11;else{let q=P===19?u(2)+3:u(7)+7,V=T[L-1];for(;q-- >0;)T[L++]=V}}return _(T)},b=n.getUint16(s,!0),g=n.getUint16(s+2,!0),w=[o(s+4),o(s+8),o(s+12)],S=s+20+20*h,E=new Uint32Array(b),z=new Uint32Array(g);c(S,w[0]);{let R=[y(),y(),y()],B=y(),D=u(1),N=[16,16,16],C=0;for(let T=0;T<b;T++){C=C+p(B)&7;for(let L=0;L<(D?1:3);L++)N[L]=N[L]+p(R[N[L]<=9?0:N[L]<=21?1:2])&31;D&&(N[1]=N[2]=N[0]),E[T]=(N[0]<<3|N[1]<<11|N[2]<<19|(C<<5|C<<2|3)<<24)>>>0}}c(S+w[0],w[1]);{if(u(2))throw new Error("a shared palette");let R=u(1),B=R?null:y(),D=[0,0,0,0],N=[3,2,0,1];for(let C=0;C<g;C++){let T=0;for(let L=0;L<4;L++){let P=D[L]=R||!C?u(8):p(B)^D[L];for(let q=0;q<4;q++){let V=N[P>>2*q&3],j=4*q+L,$=j&7,ee=j>>3;T|=(V&1)<<8*(3-ee)+$|V>>1<<8*(1-ee)+$}}z[C]=T>>>0}}c(S+w[0]+w[1],w[2]);let x=y(),M=y(),k=y(),A=y(),H=u(13),W=[];for(let R=0;R<h;R++){let B=Math.max(1,a>>R),D=Math.max(1,i>>R),N=B+3>>2,C=D+3>>2,T=new Uint32Array(2*N*C),L=new Uint32Array(H),P=s+20+20*R,q=H>>1,V=0,j=0,$=0,ee=0,oe=0,J=new Uint16Array(N),Q=new Uint8Array(N+1);c(o(80+24*R)+o(P+4),o(P+8));for(let ae=0,ce=0;ae<C;ae++){let re=0;for(let me=0;me<N;me++){me&1||(ae&1?j=Q[me]:(ee?(ee--,j=$):(j=p(x),j===256?(ee=v(4)+2,j=$):$=j),Q[me]=j>>4));let Z=j&3,te=J[me];j>>=2,Z===1?oe=te:Z===2?oe=re:Z===3&&(oe+=p(M),oe>=b&&(oe-=b)),re=te,J[me]=oe;let G;if(V)V--,G=g;else if(G=p(k),G===g+H){let I=p(A);V=(I===63?v(7):I)+2,G=g}if(G>=g){let I=G-g;G=L[I],I&&(L[I]=L[I>>1],L[I>>1]=G)}else L[q++]=G,q===H&&(q=H>>1);T[ce++]=E[oe],T[ce++]=z[G]}}W.push({data:new Uint8Array(T.buffer),width:B,height:D})}return{width:a,height:i,levels:W,srgb:t[r+13]===1&&t[r+14]===2}}var Ws=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(n=>n(K1(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${K1.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:n})=>{let[o,r]=this.#o.shift();n.wrong?r(new Error(n.wrong)):o(n)},this.#e.onerror=n=>{for(let[,o]of this.#o.splice(0))o(new Error(n.message||"the pictures' worker stopped"))}),new Promise((n,o)=>{this.#o.push([n,o]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:n,height:o,levels:r,srgb:s}=await this.#r(t),a=new Pc(r,n,o,Ec,fr);return a.minFilter=r.length>1?cr:eo,a.magFilter=eo,a.generateMipmaps=!1,a.needsUpdate=!0,a.colorSpace=s?Ao:zc,a}load(t,n,o,r){fetch(t).then(s=>{if(!s.ok)throw new Error(t+" "+s.status);return s.arrayBuffer()}).then(s=>this._createTexture(s)).then(s=>n?.(s)).catch(s=>r?.(s))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var En=.02,Ar=9.8,Y1=new Y(.84,.24,.485).normalize(),P2=`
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
  }`,N2=`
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
  }`,Q1=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Z1=11,O2=`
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
    float a = (id + .85 * h1(id)) * 6.2831853 / ${Z1.toFixed(1)}, big = h1(id + 20.), V = sqrt(19.6 * uH * mix(.22, 1.15, big * big)), lean = mix(.20, .52, h1(id + 40.)), T = .05 + .07 * h1(id + 60.), late = (1. - v) * min(uS, T), s = uS - late, k = 1. - .72 * late / T;
    vO = vec3(cos(a), 0., sin(a)); float out_ = lean * (.35 + 1.15 * v * v); vec3 go = (vO * out_ + vec3(-vO.z, 0., vO.x) * (h1(id + 80.) - .5) * .5 * v + vec3(0., 1., 0.)) * V * k; p = vO * uR1 * .8 + go * s - vec3(0., 4.9 * s * s, 0.);
    vec4 w = modelViewMatrix * vec4(p, 1.); vec3 run = mat3(modelViewMatrix) * (go - vec3(0., 9.8 * s, 0.) + vO * .001); vec2 n = normalize(vec2(run.y, -run.x) + 1e-5);
    float wide = (.016 + .020 * big) * mix(1., .16, pow(v, .55)) * (1. - .5 * smoothstep(.08, .40, uS)) * (1. + 1.3 * smoothstep(.84, .93, v)) * (1. - smoothstep(.93, 1., v)) * smoothstep(0., .03, uS), least = .8 * uPx * -w.z; vPix = min(1., wide / least); w.xy += n * position.x * max(wide, least);
    vC = vec4(position.x, v, id, p.y); gl_Position = projectionMatrix * w;
  }`,C2=`
  uniform float uS, uSeed; uniform vec3 uSun;
  varying vec4 vC; varying vec3 vO; varying float vPix;
  ${Q1}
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
  }`;function F2(){let e=[],t=[],n=(r,s,a)=>{let i=e.length/3;for(let h=0;h<=s;h++)for(let d=0;d<=r;d++)e.push(d/r*2-1,h/s,a);for(let h=0;h<s;h++)for(let d=0;d<r;d++){let m=i+h*(r+1)+d;t.push(m,m+1,m+r+1,m+1,m+r+2,m+r+1)}};n(40,2,-1);for(let r=0;r<Z1;r++)n(2,14,r);let o=new Xe;return o.setAttribute("position",new ut(e,3)),o.setIndex(t),o}var I2=`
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
  }`,q2=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.20,.38,.48), vec3(.92,.84,.66), step(-.05, vQ.y + .5 * vQ.x)), a);
    #include <colorspace_fragment>
  }`,G2=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,U2=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,V2=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Q1}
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
  }`;function J1({scene:e,camera:t,rand:n=Math.random}){let o=(G,I)=>G+(I-G)*n(),r=0,s=[0,1,2].map(()=>{let G={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:Y1},uSea:{value:En},uWet:{value:1}},I=new He(new Xe,new ot({uniforms:G,vertexShader:P2,fragmentShader:N2,side:Ke,fog:!1}));return I.visible=!1,I.frustumCulled=!1,e.add(I),{mesh:I,u:G,leap:null}}),a=s[0].mesh,i=!1;function h(G){for(let I of s)I.mesh.geometry=G;i=!0}let d=F2(),m={value:.001},l=Array.from({length:6},()=>{let G={uS:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uSun:{value:Y1},uPx:m},I=new He(d,new ot({uniforms:G,vertexShader:O2,fragmentShader:C2,transparent:!0,depthWrite:!1,side:Ke,fog:!1}));return I.visible=!1,I.frustumCulled=!1,e.add(I),{mesh:I,u:G,t0:-1e9,life:1}}),f=new is(.5,40).rotateX(-Math.PI/2),c=Array.from({length:6},()=>{let G={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Y}},I=new He(f,new ot({uniforms:G,vertexShader:U2,fragmentShader:V2,transparent:!0,depthWrite:!1,fog:!1}));return I.visible=!1,I.frustumCulled=!1,I.renderOrder=-1,e.add(I),{mesh:I,u:G,t0:-1e9,life:1,r:.5}}),u=new vo(1,1),p={value:1},v=Array.from({length:8},()=>{let G={uAge:{value:0},uOpacity:{value:.2},uDay:p},I=new He(u,new ot({uniforms:G,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:G2,transparent:!0,depthWrite:!1,fog:!1}));return I.visible=!1,I.frustumCulled=!1,e.add(I),{mesh:I,u:G,t0:-1e9,life:1.3,p:new Y,size:.4}}),_=160,y=new Xe,b=new Float32Array(_*12),g=[];for(let G=0;G<_;G++){b.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],G*12);let I=G*4;g.push(I,I+1,I+2,I,I+2,I+3)}y.setAttribute("position",new ke(b,3)),y.setIndex(g),y.userData.dynamic=!0;let w=new ke(new Float32Array(_*12),3),S=new ke(new Float32Array(_*12),3),E=new ke(new Float32Array(_*4).fill(-1e9),1),z=new ke(new Float32Array(_*4),1);y.setAttribute("aP0",w),y.setAttribute("aV0",S),y.setAttribute("aT0",E),y.setAttribute("aSize",z);let x={uT:{value:0},uPx:m,uSea:{value:En}},M=new He(y,new ot({uniforms:x,vertexShader:I2,fragmentShader:q2,transparent:!0,depthWrite:!1,side:Ke,fog:!1}));M.frustumCulled=!1,M.visible=!1,e.add(M);let k=0,A=-1;function H(G,I,U,fe=r){let he=k;k=(k+1)%_;for(let ue=he*4;ue<he*4+4;ue++)w.setXYZ(ue,G.x,G.y,G.z),S.setXYZ(ue,I.x,I.y,I.z),E.setX(ue,fe),z.setX(ue,U);w.needsUpdate=S.needsUpdate=E.needsUpdate=z.needsUpdate=!0,A=Math.max(A,fe+1.7)}let W=null,R=0,B=[-1e9,-1e9,-1e9,-1e9];function D(G){W=G}let N=G=>G.reduce((I,U)=>r-U.t0>U.life?U:r-I.t0>r-U.t0?I:U,G[0]),C=new Y,T=new Y;function L(G,I,U,fe,he=0){let ue=U?1+.6*he:.45,K=U?.8:.5,ne=N(l);ne.t0=r,ne.life=K,ne.mesh.position.set(G,En-.01,I),ne.mesh.visible=!0,ne.u.uR0.value=U?.08:.04,ne.u.uR1.value=U?.15*ue:.08,ne.u.uH.value=U?o(.29,.38)*ue:o(.17,.24),ne.u.uSeed.value=n();let ie=N(c);ie.t0=r+(U?.13:.07),ie.life=U?3.2:2,ie.r=U?.55*ue:.3,ie.mesh.position.set(G,En+.004,I),ie.u.uSeed.value=n(),ie.u.uC.value.set(G,En,I);let we=Math.round(U?o(22,34)*Math.min(ue,1.4):o(8,12)),be=ne.u.uR1.value;for(let Re=0;Re<we;Re++){let Te=o(0,Math.PI*2),Ae=o(55,80)*Math.PI/180,_e=U?o(1.5,3):o(1.1,2.2);C.set(G+Math.cos(Te)*be*.8,En+o(.02,.12),I+Math.sin(Te)*be*.8),T.set(Math.cos(Te)*Math.cos(Ae)*_e+fe.x*.15,Math.sin(Ae)*_e,Math.sin(Te)*Math.cos(Ae)*_e+fe.z*.15),H(C,T,o(.015,.03),r+(U?.06:0)+o(0,.05))}if(U){let Re=N(v);Re.t0=r,Re.life=o(.7,1),Re.size=o(.35,.5)*ue,Re.p.set(G,En+o(.1,.2),I),Re.u.uOpacity.value=o(.03,.05)}if(W){let Re=R;R=(R+1)%4,W[Re].set(G,I,0,U?1:.6),B[Re]=r}}let P=new pt,q=new pt,V=new Ee,j=new Y(0,1,0),$=new Y(0,0,1),ee=new Y,oe=new Y,J=new Y;function Q(G,I,U=o(0,Math.PI*2)){let fe=i&&s.find(We=>!We.leap);if(!fe)return!1;let he=o(.5,.66),ue=o(.4,.75),K=.55*he,ne=ue+K,ie=Math.sqrt(2*ne/Ar),we=2*ie,be=Ar*ie,Re=o(1.7,2.6),Te=Re/we,Ae=(be-Math.sqrt(be*be-2*Ar*K))/Ar,_e=n()<.55?o(.6,1):o(0,.3);return fe.leap={t0:r,L:he,dur:we,vy:be,vh:Te,dir:new Y(Math.cos(U),0,Math.sin(U)),x0:G,z0:I,depth:K,tOut:Ae,tIn:we-Ae,roll:(n()<.5?-1:1)*(.15+.75*_e),slap:_e,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},fe.mesh.scale.setScalar(he),fe.mesh.visible=!0,!0}let ae=[];function ce(G){if(!i)return!1;let I=r,U=o(0,Math.PI*2),fe=null;for(let he of G){let ue=he===fe;fe=he,ue||(U=o(0,Math.PI*2)),ae.push({at:I,x:he.x+(ue?o(-1.6,1.6):0),z:he.z+(ue?o(-1.6,1.6):0),a:U+o(-.5,.5)}),I+=ue?o(.25,1.1):o(.4,2.2)}return!0}function re(G,I,U){return U.set(G.x0+G.dir.x*G.vh*I,En-G.depth+G.vy*I-.5*Ar*I*I,G.z0+G.dir.z*G.vh*I)}function me(G,I){let U=G.leap,fe=r-U.t0,he=G.u;if(fe>U.dur+.25){G.leap=null,G.mesh.visible=!1;return}re(U,fe,G.mesh.position);let ue=Math.max(0,fe-.05);oe.set(U.dir.x*U.vh,U.vy-Ar*ue,U.dir.z*U.vh),V.lookAt(oe,ee,j),P.setFromRotationMatrix(V);let K=Math.min(1,Math.max(0,(fe-U.tOut)/Math.max(U.tIn-U.tOut,.01)));P.multiply(q.setFromAxisAngle($,U.roll*(K*K*(3-2*K)))),G.mesh.quaternion.copy(P);let ne=fe-U.tOut,ie=fe<U.tOut?1:Math.exp(-Math.max(0,ne)/.12);U.phase+=I*(fe<U.tOut?8:5)*6.2832,he.uPhase.value=U.phase,he.uAmp.value=.1*ie+.012,he.uFlex.value=U.kick*.5*(.15*Z(.55,.95,K)-.1*Math.exp(-Math.max(0,ne)/.1)*(fe>U.tOut?1:0)),ne>0&&ne<.22&&n()<Math.min(1,I*50)&&(G.mesh.localToWorld(J.set(0,0,-.42)),H(J,oe.clone().multiplyScalar(.5).add(T.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),U.crossed===0&&fe>=U.tOut&&(U.crossed=1,re(U,U.tOut,C),L(C.x,C.z,!1,oe)),U.crossed===1&&fe>=U.tIn&&(U.crossed=2,re(U,U.tIn,C),L(C.x,C.z,!0,oe,U.slap))}function Z(G,I,U){let fe=Math.min(1,Math.max(0,(U-G)/(I-G)));return fe*fe*(3-2*fe)}function te(G){r+=G;for(let I=ae.length-1;I>=0;I--)if(r>=ae[I].at){let U=ae.splice(I,1)[0];Q(U.x,U.z,U.a)}for(let I of s)I.leap&&me(I,G);for(let I of l){let U=(r-I.t0)/I.life;I.mesh.visible=U>=0&&U<=1,I.mesh.visible&&(I.u.uS.value=r-I.t0)}for(let I of c){let U=(r-I.t0)/I.life;I.mesh.visible=U>=0&&U<=1,I.mesh.visible&&(I.u.uAge.value=U,I.mesh.scale.setScalar(2*I.r*(.45+.55*(1-Math.pow(1-Math.min(1,U*3),2)))))}for(let I of v){let U=(r-I.t0)/I.life;I.mesh.visible=U>=0&&U<=1,I.mesh.visible&&(I.u.uAge.value=U,I.mesh.position.copy(I.p).y+=.12*U*I.life,I.mesh.quaternion.copy(t.quaternion),I.mesh.scale.setScalar(I.size*(.7+.6*U)))}if(M.visible=r<A,x.uT.value=r,M.visible&&(m.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),W)for(let I=0;I<4;I++){let U=r-B[I];U>4.5?W[I].w=0:W[I].z=U}}return{fish:a,fishes:s.map(G=>G.mesh),setBody:h,setRipples:D,setDay(G){p.value=G},start:Q,school:ce,update:te,splash:L,parts:{crowns:l,foams:c,mists:v,drops:M},get active(){return ae.length>0||s.some(G=>G.leap)},get ready(){return i}}}var{sin:Lr,cos:da,PI:Dr,min:qn,max:Gn,hypot:$2,abs:ou}=Math,yl=2*Dr,j2=(e,t,n)=>e+(t-e)*n,K2=.4,X2=.02,Y2=1.15,Q2=new Ee;var Wt=6,Hr=7,eu=[.9,1.02,1.08,1.04,.92,.66],Z2=.088,tu={full:[0,3,1,4,0,2,5,Wt,Wt,Wt,Wt,Wt,Hr,Hr],light:[0,3,1,4,2,Wt,Wt,Wt,Hr,Hr]},J2=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],ev=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],tv=(e,t)=>{let n=e.length-1,o=qn(n-1e-6,Gn(0,t*n)),r=Math.floor(o),s=o-r,a=i=>e[Gn(0,qn(n,i))];return[0,1].map(i=>{let h=a(r-1)[i],d=a(r)[i],m=a(r+1)[i],l=a(r+2)[i];return .5*(2*d+(m-h)*s+(2*h-5*d+4*m-l)*s*s+(3*d-h-3*m+l)*s*s*s)})};function ov(e,t,n){let o=tv(t?ev:J2,n),r=(i,h)=>Gn(0,1-ou(n-i)/h),s=Gn(0,qn(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=s*(t?.022*da(n*yl*11)+(e===2?0:.1*r(.5,.06)):.016*da(n*yl*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function nv(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,i,h,d,m)=>(a.pos.push(...i),a.nor.push(...h),a.part.push(...d),a.ink.push(...m),a.pos.length/3-1);e.forEach((a,i)=>{let h=i*7%10/10,d=(l,f)=>l.forEach(([c,u,p,v,_],y)=>{let b=l[Gn(0,y-1)],g=l[qn(l.length-1,y+1)],w=-(g[1]-b[1])/(ou(g[0]-b[0])+1e-6);for(let S=0;S<f;S++){let E=S/f*yl,z=$2(1,w),x=o(t,[u*da(E),v+p*Lr(E),c],[da(E)/z,Lr(E)/z,w/z],[i,0,h,a],_);if(y){let M=x-f,k=x-S+(S+1)%f;t.index.push(M,k-f,x,k-f,k,x)}}}),m=(l,f,c)=>l.forEach((u,p)=>{let v=o(t,[u[0]-f,u[1],u[2]],[0,1,0],[i,0,h,a],c);o(t,[u[0]+f,u[1]+f,u[2]],[0,1,0],[i,0,h,a],c),p&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(a<6){let l=Z2*eu[a],f=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],c=f.map(p=>p*.42),u=eu[a];d([[-.03,3e-4,3e-4,0,c],[-.0285,.0026,.0024,0,c],[-.024,.0033,.003,0,c],[-.0205,.0024,.0024,0,c],[-.016,.0044,.0044,4e-4,f],[-.008,.0054,.0052,6e-4,f],[-.001,.004,.004,0,f],[.004,.0032,.0031,0,c],[.014,.0036,.0034,-4e-4,c],[.026,.0026,.0025,-.0012,c],[.035,4e-4,4e-4,-.002,c]].map(([p,v,_,y,b])=>[p*u,v*u,_*u,y*u,b]),8);for(let p of[-1,1]){m([[p*.0014,.002,-.0275],[p*.007,.006,-.0385],[p*.012,.0085,-.048]].map(v=>v.map(_=>_*u)),42e-5*u,[.1,.075,.055]),m([[p*.0118,.0084,-.0476],[p*.013,.009,-.05]].map(v=>v.map(_=>_*u)),.0011*u,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])m([[p*.003,-.003,v],[p*.009,-.004,v-.003],[p*.012,-.013,v-.001]].map(_=>_.map(y=>y*u)),4e-4*u,[.08,.06,.045])}for(let p of[-1,1])for(let v of[1,0]){let y=[.34,.72,1],b=v?5e-4:-.0085,g=o(t,[p*.0028*u,.0016,b*u],[0,1,0],[i,p*(1+v),0,a],[0,0,0]),w=y.map(S=>Array.from({length:27},(E,z)=>{let[x,M]=ov(a,v,z/26).map(A=>A*S),k=.055*Lr(qn(1,x)*Dr)+(v?0:.01);return o(t,[p*(.0028*u+x*l),.0016+k*l,b*u-M*l],[-p*.16*da(qn(1,x)*Dr),1,0],[i,p*(1+v),S,a],[x,M,z/26])}));for(let S=0;S<26;S++){t.index.push(g,w[0][S],w[0][S+1]);for(let E of[0,1])t.index.push(w[E][S],w[E+1][S],w[E][S+1],w[E][S+1],w[E+1][S],w[E+1][S+1])}}}else if(a===Wt){let l=[.016,.014,.013],f=[.62,.37,.03],c=[.72,.68,.58];d([[-.018,3e-4,3e-4,-.001,l],[-.0172,.0034,.0032,-.001,l],[-.0135,.0043,.0042,-6e-4,l],[-.0112,.004,.004,0,f],[-.0085,.0068,.0066,8e-4,f],[-.0062,.0077,.0075,.001,l],[-.001,.0076,.0074,8e-4,l],[.0015,.0066,.0064,4e-4,f],[.004,.008,.0076,2e-4,f],[.0058,.0085,.0081,0,l],[.011,.0084,.0079,-8e-4,l],[.0128,.0078,.0074,-.0012,c],[.0168,.0052,.005,-.0024,c],[.019,4e-4,4e-4,-.0032,c]],10);for(let u of[-1,1]){m([[u*.0012,.0016,-.0168],[u*.0036,.0052,-.0205],[u*.0052,.0034,-.0238]],45e-5,l),[-.008,-.004,.001].forEach((p,v)=>m([[u*.0045,-.004,p],[u*.0085,-.0075,p+.001+.002*v],[u*.0075,-.0125,p+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:l));for(let p of[0,1])r(i,u,p,p?.0125:.0185,p?.0052:.0068,[u*.0052,.0062,p?-.001:-.004],a,.28)}}else{let l=[.1,.3,.06],f=[.02,.2,.52],c=[.012,.022,.03],u=[.03,.16,.12],p=[[-.033,4e-4,4e-4,0,u],[-.032,.0048,.0036,0,u],[-.0285,.0062,.0046,0,u],[-.025,.005,.004,0,u],[-.0238,.0022,.0022,0,c],[-.0215,.0046,.0048,2e-4,l],[-.014,.0062,.0068,8e-4,l],[-.007,.0052,.0056,4e-4,l],[-.003,.0034,.0034,0,c]];for(let v=0;v<=18;v++){let _=v/18;p.push([_*.078,j2(.0032,.0021,_**.6)*(1+.22*Gn(0,_-.8)*5),.0024,-.0016*Lr(_*Dr*.9)-.004*_*_,v%2?f:v%4?[.016,.11,.3]:c])}p.push([.08,3e-4,3e-4,-.004,c]),d(p,8);for(let v of[-1,1]){m([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,c);for(let _ of[0,1])r(i,v,_,.064,_?.0185:.015,[v*.003,.0062,_?-.005:-.015],a,_?-.1:.1)}}});function r(a,i,h,d,m,l,f,c){let u=f===Wt?7:12,p=-1;for(let v=0;v<=u;v++){let _=v/u,y=m*(f===Wt?Lr(Dr*(.08+.88*_))**.7:qn(1,.22+3.2*_)**.7*(1-Gn(0,(_-.72)/.28)**2.2)**.5*(h?1-.25*_:.78+.22*_)),b=-c*d*_,g=[.38,-.62].map(w=>o(n,[l[0]+i*_*d,l[1]+.04*d*Lr(_*Dr),l[2]+b-w*y],[0,1,0],[a,i*(1+h),_,f],[_*d,w*y,w>0?0:1]));p>=0&&n.index.push(p,p+1,g[0],p+1,g[1],g[0]),p=g[0]}}let s=a=>{let i=new Xe;for(let[h,d,m]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])i.setAttribute(h,new ut(m,d));return i.setIndex(a.index),i.boundingSphere=new Vo(new Y,1e4),i};return{solid:s(t),clear:s(n)}}var rv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,nu=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,av=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,sv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${nu}
${av}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),iv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${nu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function ru({scene:e,phone:t=!1}){let n=t?tu.light:tu.full,o=n.length,r=Array.from({length:o},()=>new tt),s=Array.from({length:o},()=>new tt),a={value:0},i={value:1},{solid:h,clear:d}=nv(n),m={flyAt:{value:r},flyHow:{value:s},flyClock:a,flyAll:i},l=(w,S,E)=>{let z=new He(w,new ot({uniforms:m,vertexShader:rv(o),fragmentShader:S,side:Ke,fog:!1,...E}));return z.frustumCulled=!1,z.visible=!1,z.matrixAutoUpdate=!1,e.add(z),z},f=l(h,sv,{}),c=l(d,iv,{transparent:!0,depthWrite:!1});f.name="insects",c.name="insect_wings",c.renderOrder=3;let u=w=>n.flatMap((S,E)=>(w==="butterfly"?S<6:S===w)?[E]:[]);function p(w,S,E,z,x,M,k,A,H=1){r[w].set(S,E,z,x),s[w].set(M,k,A,H)}let v=new Ee,_=new At,y=new Vo,b=w=>(y.radius=K2,y.center.set(w.x,w.y,w.z),_.intersectsSphere(y)?!0:(y.center.y=2*X2-w.y,_.intersectsSphere(y)));function g(w){let S=!1,E=!1;if(i.value>0){w.updateWorldMatrix(!0,!1);let z=v.copy(w.projectionMatrix).elements;for(let x of[0,5,8,9])z[x]/=Y2;_.setFromProjectionMatrix(v.multiply(Q2.copy(w.matrixWorld).invert()));for(let x=0;x<o&&!(S&&E);x++)s[x].w>0&&!(S&&n[x]<Wt)&&b(r[x])&&(S=!0,E||=n[x]>=Wt)}f.visible=S,c.visible=E}return{mesh:f,wings:c,roll:n,of:u,pose:p,at:r,how:s,clock:a,all:i,held:!1,away:w=>{s[w].w=0},look:g,show(){let w=i.value>0;f.visible=w&&s.some(S=>S.w>0),c.visible=w&&n.some((S,E)=>S>=Wt&&s[E].w>0)}}}var{sin:oo,cos:zn,PI:bl,min:lv,max:cv,abs:Sl,hypot:au,sqrt:iu}=Math,Br=2*bl,fv=(e,t,n)=>e+(t-e)*n,Ps=[36,52],Ho=.02,Ml=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],uv=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],dv=(e,t)=>{let n=e-st.centre[0],o=t-st.centre[1];return Sl(n*st.axis[0]+o*st.axis[1])<5.5&&Sl(o*st.axis[0]-n*st.axis[1])<2.4},su=[-.72,-.17];function lu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of Ml){let s=[];for(let a=0;a<9e3&&s.length<r.pads;a++){let i=n()*Br,h=r.r*iu(n()),d=r.at[0]+zn(i)*h*1.25,m=r.at[1]+oo(i)*h,l=n()*Br,f=n(),c=e(d,m);if(c==null||c<su[0]||c>su[1]||uv.some(([p,v,_])=>au(d-p,m-v)<_)||dv(d,m))continue;let u=.085+.085*f**1.3;s.some(p=>au(p[0]-d,p[2]-m)<.98*(p[3]+u))||s.push([d,c,m,u,l,f])}o.push(...s)}return{pads:o}}function cu(e,{level:t,time:n},o=!1){let r=lu(e).pads,s=[],a=[],i=[],h=[],d=o?16:22,m=(p,v,_)=>(s.push(...p),a.push(v[0],v[1]),i.push(..._),s.length/3-1);for(let[p,,v,_,y,b]of r){let g=b>.82?.02:.004,w=[0,.5,.86,1],S=s.length/3;w.forEach((E,z)=>{for(let x=0;x<=d;x++){let M=y+.2+(Br-.4)*x/d,k=1+.03*oo(M*5+b*30)+.02*oo(M*9),A=_*E*(z?k:0),H=z?1:0;m([p+zn(M)*A*H,Ho+.007+g*E**4*(1+.5*oo(M*3+b*9))+.0025*E*E*oo(M*4+b*20),v+oo(M)*A*H],[p,v],[b*.9,(M-y)/Br,E])}});for(let E=0;E<w.length-1;E++)for(let z=0;z<d;z++){let x=S+E*(d+1)+z;E&&h.push(x,x+1,x+d+1),h.push(x+1,x+d+2,x+d+1)}}let l=r.filter((p,v)=>v%4===1&&p[5]<.8);l.forEach(([p,,v,_,y,b],g)=>{let w=y+3,S=p+zn(w)*_*1.05,E=v+oo(w)*_*1.05,z=.07+.02*(b*7.3%1),x=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([k,A,H,W,R],B)=>{for(let D=0;D<k;D++){let N=y+(D+B*.37)/k*Br,C=z*A,T=fv(1.35,H,x),L=zn(N),P=oo(N),q=s.length/3;for(let V=0;V<=3;V++)for(let j=-1;j<=1;j++){let $=V/3,ee=W/.024*.3*z*oo(bl*lv(1,.12+$*.8))**.8*(V===3?.1:1)*j,oe=C*oo(T)*$+C*.22*$*$-C*.16*(1-Sl(j))*oo(bl*$);m([S+L*(C*zn(T)*$+.006)-P*ee,Ho+.012+.004*B+oe,E+P*(C*zn(T)*$+.006)+L*ee],[p,v],[R+b*.9,j,$])}for(let V=0;V<3;V++)for(let j=0;j<2;j++){let $=q+V*3+j;h.push($,$+1,$+3,$+1,$+4,$+3)}}}),x===1)for(let k=0;k<14;k++){let A=k*2.4,H=.004+.016*iu(k/14),W=zn(A),R=oo(A),B=Ho+.03+.014*(1-k/20),D=s.length/3;m([S+W*H*.5-R*.002,Ho+.018,E+R*H*.5+W*.002],[p,v],[3,0,0]),m([S+W*H*.5+R*.002,Ho+.018,E+R*H*.5-W*.002],[p,v],[3,0,0]),m([S+W*H*1.3,B,E+R*H*1.3],[p,v],[3,0,1]),h.push(D,D+1,D+2)}});let f=new Xe;f.setAttribute("position",new ut(s,3)),f.setAttribute("floats",new ut(a,2)),f.setAttribute("made",new ut(i,3)),f.setIndex(h),f.computeVertexNormals();{let p=f.attributes.normal;for(let v=0;v<p.count;v++)p.getY(v)<0&&p.setXYZ(v,-p.getX(v),-p.getY(v),-p.getZ(v))}let c=new lo({side:Ke});c.name="water_lilies",c.customProgramCacheKey=()=>"water-lilies",c.onBeforeCompile=p=>{Object.assign(p.uniforms,{lilyLevel:t,lilyTime:n}),p.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+p.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Ho.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Ho-.05).toFixed(3)}, floats.y), smoothstep(${Ps[0].toFixed(1)}, ${Ps[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),p.fragmentShader=`varying vec3 vLily;
`+p.fragmentShader.replace("#include <color_fragment>",mv)};let u=new He(f,c);return u.name="water_lilies",u.userData.pads=r.length,u.userData.flowers=l.length,f.computeBoundingSphere(),u}var wl={toward:[-.866,-.5],run:1.02};function fu(e,{level:t},n=!1){let o=n?9:14,r=[],s=[],a=[];for(let[m,,l,f,c]of lu(e).pads){let u=cv(.03,Ho-e(m,l)),p=u*wl.run;for(let[v,_,y,b,g,w]of[[-.012,-.008,1.02,1.2,0,.34],[wl.toward[0]*p,wl.toward[1]*p,.84,1.1+.35*u,u/1.33,.52*Math.exp(-u*.9)]]){let S=r.length/3,E=m+v,z=l+_,x=(M,k,A)=>{r.push(E+zn(k)*f*M,Ho+.0035,z+oo(k)*f*M),s.push(g,A)};x(0,0,w);for(let[M,k]of[[y*.82,w],[y*b,0]])for(let A=0;A<o;A++)x(M,c+A/o*Br,k);for(let M=0;M<o;M++){let k=S+1+M,A=S+1+(M+1)%o;a.push(S,A,k,k,A,k+o,A,A+o,k+o)}}}let i=new Xe;i.setAttribute("position",new ut(r,3)),i.setAttribute("shade",new ut(s,2)),i.setIndex(a),i.computeBoundingSphere();let h=new ot({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ke,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Ho.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ps[0]*.7).toFixed(1)}, ${Ps[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),d=new He(i,h);return d.name="lily_shade",d.renderOrder=2,d}var mv=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;function _l(e,t,n,o,r){let s=t*n-e*o,a=e*n+t*o-r,i=.5+.5*Math.sin(.4*a+1.35*Math.sin(.19*s+.6*Math.sin(.05*a))+.8*Math.sin(.083*s-.021*r+1.7));return i*i*(1.5-.5*i)}function El(e,t,n,o,r,s){let a=_l(t,n,o,r,s*1.7),i=.5+1.15*a,h=.95*a-.12,d=i*Math.sin(h),m=i*Math.cos(h),l=e[0],f=e[1];return e[0]=l*m-f*d,e[1]=l*d+f*m,e}var ma=.02,Wr={c:new Y(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function uu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Et=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function hv(e,t={},{side:n=Ke,blending:o=vc}={}){return new ot({uniforms:{uColor:{value:new Kt},uColor2:{value:new Kt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function du({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:s=null,seed:a=Math.random()*1e9|0}){let i=uu(a),h=(O,F)=>O+(F-O)*i(),d=0,m=new Y,l=new Y;function f(O,F,X=.7){t.getWorldDirection(m),m.y=0,m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize();let le=Math.atan2(m.x,m.z)+(i()-.5)*X,de=h(O,F);return new Y(t.position.x+Math.sin(le)*de,0,t.position.z+Math.cos(le)*de)}let c=ru({scene:e,phone:r}),u=c.of("butterfly").map(O=>({id:O,ph:i()*10,pos:new Y,vel:new Y,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1,beat:i()*6.28,pace:[26,21,23,21,25,31][c.roll[O]],lift:0,nod:0,bank:0,up:0,glide:0,calm:h(1,4),kick:0,next:0,sink:0})),p={x:0,z:0,c:0};function v(O,F){let X=s?.();return p.c=X?_l(O,F,X.x,X.y,X.z):0,p.x=X?X.x*(.08+.42*p.c):0,p.z=X?X.y*(.08+.42*p.c):0,p}function _(O,F,X){let le=c.roll[O.id],de=le===1||le>1&&le<5;O.calm-=F,de&&O.calm<0&&X<.6&&(O.glide=h(.3,.8),O.calm=h(1.6,5)+O.glide),O.glide=Math.max(0,O.glide-F),O.glide||(O.beat+=F*O.pace*(.82+.45*X+.1*Math.sin(d*1.3+O.ph)));let ye=Math.sin(O.beat+.55*Math.sin(O.beat)),De=O.glide>0,Fe=De?.34+.05*Math.sin(d*9+O.ph)+.1*p.c:.6+.7*ye;return O.open+=(Fe-O.open)*(De?Math.min(1,F*14):Math.min(1,F*60)),O.sink+=((De?1:0)-O.sink)*Math.min(1,F*5),O.lift=De?0:-.013*Math.sin(O.beat+.55*Math.sin(O.beat)-.5),O.nod=De?-.05:.09*Math.cos(O.beat),ye}let y=[],b={x0:-14,x1:38,z0:-20,z1:18},g=()=>!1;function w(O,F,X){for(let le=0;le<30;le++){let de=O?new Y(O.x+h(-X,X),0,O.z+h(-X,X)):new Y(h(b.x0,b.x1),0,h(b.z0,b.z1));if(!(O&&Math.hypot(de.x-O.x,de.z-O.z)<F)&&n(de.x,de.z)>.25&&!g(de.x,de.z))return de}return null}let S=!1,E=!1,z=h(15,35);function x(O){let F=u[0],X=O?new Y(O.x,0,O.z):w(f(5,8,.3),0,1.5);return X?(F.pos.set(X.x,n(X.x,X.z)+F.h,X.z),F.goal=w(X,1,3),E=!0,!0):!1}let M=(O,F)=>(O[0]-F[0])**2+(O[1]-F[1])**2+(O[2]-F[2])**2;function k(O,F){let X=F?[F]:y.filter(le=>le[3]>1&&(le[0]-O.pos.x)**2+(le[2]-O.pos.z)**2<49&&!u.some(de=>de!==O&&de.perch&&M(de.perch,le)<.06));return X.length?(O.perch=F||X[Math.floor(i()*X.length)],O.sat=0,O.stay=h(9,26),!0):!1}let A=[0,1,0],H={lean:0,pitch:0};function W([O,F,X],le){let de=Math.cos(le),ye=Math.sin(le);return H.lean=-Math.asin(Math.max(-1,Math.min(1,de*O-ye*X))),H.pitch=Math.atan2(ye*O+de*X,F),H}function R(O,F,X,le){let de=O.perch,ye=de[4]?.n||A,De=de[0]+.013*ye[0],Fe=de[1]+.013*ye[1],ct=de[2]+.013*ye[2],bt=l.set(De-O.pos.x,0,ct-O.pos.z),at=bt.length(),ft=0,Jt=0,po=0;if(v(O.pos.x,O.pos.z),O.sat){O.sat+=F,O.pos.lerp(l.set(De,Fe,ct),Math.min(1,F*5)),po=1,O.sat>O.shift&&(O.turn=O.yaw+h(-1.1,1.1),O.shift=O.sat+h(2.5,7)),B(O,O.turn??O.yaw,F*1.6);let Ft=.16+1.3*Et(-.1,.75,Math.sin(X*.55)+.35*Math.sin(X*1.9))*(1-.75*Et(.55,.95,p.c));O.open+=(Ft-O.open)*Math.min(1,F*3.2),(O.sat>O.stay||t.position.distanceToSquared(O.pos)<.12)&&(O.perch=null,O.rest=0,O.goal=w(O.pos,2,6)||w()||O.goal,O.vel.set(0,0,.6),O.lift=O.nod=0,O.beat=1.2,O.up=.9)}else{let Ft=Math.min(1.1,.22+at*.9),oa=Math.atan2(bt.z,bt.x)+Math.min(1,at)*(.8*Math.sin(X*.9)+.5*Math.sin(X*2.3));O.vel.lerp(l.set(Math.cos(oa)*Ft,0,Math.sin(oa)*Ft),Math.min(1,F*4)),at<.25?(O.pos.x+=(De-O.pos.x)*Math.min(1,F*3.5),O.pos.z+=(ct-O.pos.z)*Math.min(1,F*3.5)):(O.pos.addScaledVector(O.vel,F),O.pos.x+=.5*p.x*F,O.pos.z+=.5*p.z*F);let es=Fe+Math.min(.7,at*.6)+.06*Math.sin(X*3.1)*Math.min(1,at);O.pos.y+=(es-O.pos.y)*Math.min(1,F*3),O.vel.lengthSq()>1e-4&&at>.12&&B(O,Math.atan2(-O.vel.x,-O.vel.z),F*7),O.glide=0,O.calm=Math.max(O.calm,.5),_(O,F,.5);let Nn=Math.min(1,at*6);ft=O.lift*Nn,Jt=O.nod*Nn+.22*(1-Nn),po=1-Et(.02,.25,at+Math.abs(Fe-O.pos.y)),at<.02&&Math.abs(Fe-O.pos.y)<.02&&(O.sat=.001,O.turn=O.yaw,O.shift=h(2,5))}let Uo=Et(.12,0,Math.hypot(De-O.pos.x,ct-O.pos.z)+Math.abs(Fe-O.pos.y)),Pn=W(ye,O.yaw);c.sit?.(O.id,O.perch&&de[4]?.root?de[4]:null,po),c.pose(O.id,O.pos.x,O.pos.y+ft,O.pos.z,O.yaw,Uo*Pn.lean+.03*Math.sin(X*1.3),Uo*Pn.pitch+(1-Uo)*(.1+Jt),O.open,le)}let B=(O,F,X)=>{O.yaw+=Math.atan2(Math.sin(F-O.yaw),Math.cos(F-O.yaw))*Math.min(1,X)},D=c.of(Wt).map(O=>({id:O,from:null,to:null,t0:0,fly:1,hold:1,ph:i()*9,yaw:0})),N=14,C=4,T=O=>M([t.position.x,t.position.y,t.position.z],O),L=()=>y[Math.floor(i()*y.length)];function P(O){let F=O.to||L(),X=null;if(!O.to||T(F)>N*N)for(let le=0;le<40;le++){let de=L(),ye=T(de);if(ye>C*C&&ye<N*N){F=de;break}}for(let le=0;le<60;le++){let de=L(),ye=M(de,F);ye>.004&&ye<9&&!D.some(De=>De.to===de)&&(!X||ye<M(X,F)&&i()<.85)&&(X=de)}O.from=F,O.to=X||F,O.t0=d,O.fly=.7+Math.sqrt(M(O.from,O.to))/.85,O.hold=h(1.2,5)}function q(O){if(!y.length||o&&!V){for(let F of D)c.away(F.id);return}for(let F of D){let X=F.to&&d-F.t0>F.fly&&(t.position.x-F.to[0])**2+(t.position.y-F.to[1])**2+(t.position.z-F.to[2])**2<.16;(!F.to||X||d-F.t0>F.fly+F.hold)&&P(F);let le=F.from,de=F.to,ye=Math.min(1,(d-F.t0)/F.fly),De=Et(0,.86,ye),Fe=Et(0,.22,ye)*(1-Et(.8,1,ye)),ct=d*1.7+F.ph,bt=de[0]-le[0],at=de[2]-le[2],ft=ye>=1,Jt=Math.max(0,d-F.t0-F.fly),po=le[4]?.n||A,Uo=de[4]?.n||A;!ft&&ye>.04&&ye<.8&&bt*bt+at*at>1e-4&&B(F,Math.atan2(-bt,-at)+.35*Math.sin(ct*2.1),O*7);let Pn=ft?1.1*Math.sin(Jt*.9+F.ph)*Et(0,1.2,Jt):0,Ft=ft?1:Et(.86,1,ye),oa=W(ft||Ft?Uo:po,F.yaw+Pn),es=ft?1:Math.max(Ft,1-Et(0,.1,ye)),Nn=[0,1,2].map(tl=>po[tl]+(Uo[tl]-po[tl])*De),el=.0115+.1*Fe;v(F.to[0],F.to[2]);let dc=Fe*.05,x2=le[0]+bt*De+Nn[0]*el+dc*Math.sin(ct*3.1)+Fe*.1*p.x*p.c,g2=le[1]+(de[1]-le[1])*De+Nn[1]*el+Fe*(.03+.035*Math.sin(ct*2.3)),y2=le[2]+at*De+Nn[2]*el+dc*Math.cos(ct*2.7)+Fe*.1*p.z*p.c,mc=ye<.5?le:de;c.sit?.(F.id,mc[4]?.root?mc[4]:null,ye<.5?1-Et(0,.22,ye):Et(.75,1,ye)),c.pose(F.id,x2,g2,y2,F.yaw+Pn,es*oa.lean+Fe*.16*Math.sin(ct*3.1+.8),es*oa.pitch+(ft?.2+.1*Math.sin(Jt*5.2)*Et(-.2,.5,Math.sin(Jt*1.3)):-.12*Fe),ft?Et(.22,0,Jt):1)}}let V=!1,j=new Y;function $(O){if(S||(S=!0,u.forEach(F=>{let X=w();X&&(F.pos.set(X.x,n(X.x,X.z)+.85,X.z),F.goal=w(X,2,8))})),o&&!E){u.forEach(F=>c.away(F.id));return}if(!o&&d>=z){let F=u[Math.floor(i()*u.length)],X=w(f(4,9,.5),0,1.5);X&&(F.goal=X),z=d+h(30,70)}u.forEach((F,X)=>{if(!F.goal)return;let le=d+F.ph,de=F.perch,ye=!o||F===u[0]||F.stay>1e5?1:0;if(de){R(F,O,le,ye);return}v(F.pos.x,F.pos.z),c.sit?.(F.id,null);let De=l.set(F.goal.x-F.pos.x,0,F.goal.z-F.pos.z),Fe=De.length();if(Fe<.6&&(F.rest+=O,F.rest>h(.5,3))){if(y.length&&i()<.3&&k(F))return;F.goal=i()<.75?w(F.pos,2,7)||F.goal:w()||F.goal,F.rest=0}(F.next-=O)<0&&(F.next=h(.25,1.3),F.kick=h(-1,1),F.up=h(-.1,.28));let ct=Math.atan2(De.z,De.x)+.8*Math.sin(le*.9)+.5*Math.sin(le*2.3+X)+F.kick,bt=(Fe<.6?.35:1.1)*(.75+.35*Math.sin(le*3.1));if(F.vel.lerp(j.set(Math.cos(ct)*bt+p.x,0,Math.sin(ct)*bt+p.z),Math.min(1,O*3.6)),g(F.pos.x,F.pos.z)){let Ft=w();Ft&&(F.pos.set(Ft.x,n(Ft.x,Ft.z)+F.h,Ft.z),F.goal=w(Ft,2,8)||Ft)}else g(F.pos.x+F.vel.x*O,F.pos.z+F.vel.z*O)?(F.vel.multiplyScalar(-.6),F.goal=w(F.pos,2,7)||w()||F.goal):F.pos.addScaledVector(F.vel,O);g(F.goal.x,F.goal.z)&&(F.goal=w(F.pos,2,7)||w()||F.goal);let at=n(F.pos.x,F.pos.z);!(at>.1)&&F.goal&&(F.goal=w(F.pos,0,4)||w());let Jt=Math.max(at,.02)+F.h+.26*Math.sin(le*.8+X)+(F.up||0)-.22*F.sink,po=Jt-F.pos.y;_(F,O,Et(-.15,.45,po)),F.pos.y+=po*Math.min(1,O*(F.glide?1.6:3.4));let Uo=F.yaw;F.vel.lengthSq()>.001&&B(F,Math.atan2(-(F.vel.x-p.x),-(F.vel.z-p.z)),O*9);let Pn=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(F.yaw-Uo),Math.cos(F.yaw-Uo))/Math.max(O,.004)*.16));F.bank=(F.bank||0)+(Pn-(F.bank||0))*Math.min(1,O*7),c.pose(F.id,F.pos.x,F.pos.y+F.lift,F.pos.z,F.yaw,F.bank+.06*Math.sin(le*1.7),.12+F.nod+.25*Math.max(-.4,Math.min(.6,po)),F.open,ye)})}let ee=c.of(Hr).map(O=>({id:O,pos:new Y,yaw:0,from:new Y,to:new Y,t0:0,hold:0})),oe=null,J=h(8,18);function Q(){t.getWorldDirection(m);let O=Ml.filter(({at:[F,X]})=>{let le=F-t.position.x,de=X-t.position.z,ye=Math.hypot(le,de);return ye>2&&ye<24&&(le*m.x+de*m.z)/ye>.3});if(O.length){let{at:[F,X]}=O[Math.floor(i()*O.length)];return new Y(F,ma,X)}for(let F=0;F<24;F++){let X=f(3,16,1.1),le=n(X.x,X.z);if(le>-.25&&le<.18)return X.y=Math.max(le,ma),X}return null}function ae(O){let F=O||Q();if(!F)return!1;let X=i()<.6?1:2;return oe={t0:d,dur:h(26,48),c:F,n:X},ee.forEach((le,de)=>{let ye=h(0,6.283);le.to.set(F.x+h(-1,1),F.y+h(.9,1.4),F.z+h(-1,1)),le.from.set(le.to.x+7*Math.cos(ye),le.to.y+1.2,le.to.z+7*Math.sin(ye)),le.t0=d,le.dur=1.3,le.hold=h(.6,2),le.pos.copy(le.from),le.yaw=Math.atan2(le.from.x-le.to.x,le.from.z-le.to.z),le.look=0,de>=X&&c.away(le.id)}),!0}let ce=0;function re(){let O=Math.min(.1,Math.max(0,d-ce));if(ce=d,!oe){!o&&d>=J&&!ae()&&(J=d+10);return}let F=d-oe.t0;if(F>oe.dur){oe=null,ee.forEach(X=>c.away(X.id)),J=d+h(14,40);return}ee.forEach((X,le)=>{if(le>=oe.n)return;let de=(d-X.t0)/X.dur;if(de>=1&&d-X.t0>X.dur+X.hold){X.from.copy(X.pos);let ft=oe.c;X.to.set(ft.x+h(-2.2,2.2),0,ft.z+h(-2.2,2.2)),X.to.y=Math.max(n(X.to.x,X.to.z),ma)+h(.85,1.5),F>oe.dur-2&&(X.to.y+=6),X.t0=d,X.dur=.24+.1*X.to.distanceTo(X.from),X.hold=i()<.3?h(.12,.4):h(.7,2.6),X.look=h(-1.1,1.1)}let ye=1-Math.pow(1-Math.min(1,de),2.4),De=Et(1,1.6,de);X.pos.lerpVectors(X.from,X.to,ye),v(X.pos.x,X.pos.z);let Fe=d*(1.3+.23*le)+le*2.1;X.pos.x+=De*(.1*p.x+.05*Math.sin(Fe)),X.pos.z+=De*(.1*p.z+.05*Math.sin(Fe*.81+1)),X.pos.y+=De*(.035*Math.sin(Fe*1.37)+.008*Math.sin(d*11+le));let ct=X.to.x-X.from.x,bt=X.to.z-X.from.z;if(ct*ct+bt*bt>1e-6){let ft=Math.atan2(-ct,-bt)+(de>1.35?X.look:0);X.yaw+=Math.atan2(Math.sin(ft-X.yaw),Math.cos(ft-X.yaw))*(1-Math.exp(-O*(de>1?5:14)))}let at=de>0&&de<1.2?Math.sin(de/1.2*6.283):0;c.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.12*Math.sin(d*2.1+le)*De,-.3*at,1,Math.max(0,Math.min(1,F/.25,(oe.dur-F)/.8)))})}let me=J1({scene:e,camera:t,rand:i}),Z=h(4,7),te=new At,G=new Ee,I=new Y(10,ma+.4,0),U=(O,F)=>{let X=n(O,F);return X===0||X<-.2},fe=[0,1,2,3,4,5,6,7].map(O=>[7*Math.cos(O*Math.PI/4),7*Math.sin(O*Math.PI/4)]),he=[10.75,15.08],ue=O=>U(O.x,O.z)&&Math.hypot(O.x-he[0],O.z-he[1])>20&&fe.every(([F,X])=>n(O.x+F,O.z+X)<.05),K=O=>[0,1,2,3,4,5,6,7].some(F=>{let X=F*Math.PI/4;return[11,16,21].some(le=>n(O.x+Math.cos(X)*le,O.z+Math.sin(X)*le)>.05)});function ne(){for(let O=0;O<80;O++){let F=new Y(h(-40,62),ma+.4,h(-38,48)),X=F.distanceTo(t.position);if(te.containsPoint(F)&&X>8&&X<I.distanceTo(t.position)+4&&ue(F)&&K(F))return F}for(let O=0;O<24;O++){let F=f(12,40,.8);if(ue(F))return F}return null}function ie(O){t.updateMatrixWorld(),G.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),te.setFromProjectionMatrix(G);let F=O||ne();if(!F)return!1;let X=i()<.35?1:i()<.55?2:3,le=[F];for(let de=1;de<X;de++)le.push(i()<.45?le[de-1]:ne()||le[de-1]);return me.school(le)}let we=!1;function be(O){if(we=O,O)for(let F of[...me.fishes,...Object.values(me.parts).flat().map(X=>X.mesh)])F&&(F.visible=!1)}function Re(O){we||(me.update(O),!me.active&&!o&&d>=Z&&(Z=d+(ie()?h(12,22):2)))}let Te=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,Ae=Array.from({length:5},()=>{let O=hv(Te),F=new He(new vo(.13,.21),O);return F.visible=!1,e.add(F),{l:F,m:O,st:null}}),_e=h(60,180);function We(O){let F=Ae.find(ye=>!ye.st);if(!F)return;let X=h(0,Math.PI*2),le=Wr.r*Math.sqrt(i()),de=O||new Y(Wr.c.x+Math.cos(X)*le,h(Wr.y0,Wr.y1),Wr.c.z+Math.sin(X)*le);F.st={t0:d,p0:de.clone(),fall:h(.55,.85),sway:h(.25,.5),per:h(1.3,2.2),ph:h(0,6),a:h(0,6.283),turn:h(-1.1,1.1),tilt:h(.7,1.15),drift:new ze(h(-.1,.12),h(-.12,.12)),gone:new ze,landed:-1,lie:new pt},F.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),F.l.visible=!0,F.l.position.copy(de)}let it=0,Qe=new Y,ht=new Y(0,1,0),jt=new pt,Ct=new pt().setFromAxisAngle(new Y(1,0,0),-Math.PI/2);function Zt(){let O=Math.min(.1,Math.max(0,d-it));it=d,!o&&d>=_e&&(t.position.distanceTo(Wr.c)<70&&We(),_e=d+h(120,300)),Ae.forEach(F=>{let X=F.st;if(!X)return;let le=d-X.t0;if(X.landed<0){let de=X.p0.y-X.fall*le;v(F.l.position.x,F.l.position.z),X.gone.x+=(X.drift.x+1.5*p.x)*O,X.gone.y+=(X.drift.y+1.5*p.z)*O;let ye=le*6.283/X.per+X.ph,De=Math.sin(ye),Fe=Et(0,.8,le),ct=Math.cos(X.a+.25*le*X.turn),bt=Math.sin(X.a+.25*le*X.turn),at=X.p0.x+X.gone.x+X.sway*Fe*De*ct,ft=X.p0.z+X.gone.y+X.sway*Fe*De*bt,Jt=n(at,ft)+.03;de+=.45*X.sway*Fe*De*De,F.l.position.set(at,Math.max(de,Jt),ft),F.l.quaternion.setFromAxisAngle(Qe.set(-bt,0,ct),X.tilt*Fe*(De+.18*Math.sin(ye*2.7))).multiply(jt.setFromAxisAngle(ht,X.ph+X.turn*le+.5*De)).multiply(Ct),de<=Jt&&(X.landed=d,X.lie.setFromAxisAngle(Qe,h(-.25,.25)).multiply(jt).multiply(Ct))}else{let de=(d-X.landed)/6;F.l.quaternion.slerp(X.lie,1-Math.exp(-O*9)),F.m.uniforms.uAlpha.value=1-Et(.5,1,de),de>1&&(F.st=null,F.l.visible=!1,F.m.uniforms.uAlpha.value=1)}})}let Rt=null,Wn=null,qo=null,To=!1,Go=!1,vn=!1,Ro=h(6,12),xn={get flying(){return To},get gulls(){return Rt},others:!1,day(O){Rt?.day(O)},lit(O){xn.by=O,Rt?.lit(O)},by:null},ja=()=>{Wn||=Mt(()=>import("./island-gulls-HW24P2RU.js"),"the gulls").then(({createIslandGulls:O})=>{Rt=O({scene:e,camera:t,phone:r,rand:i,...qo}),Rt.lit(xn.by)}).catch(O=>console.warn("the gulls did not load; none fly",O))};function ir(){if(!(!qo||o&&!vn)){if(!Rt){(Go||d>Ro-4)&&ja();return}!To&&Rt.ready&&(Go||d>=Ro&&!we&&!xn.others)&&(Go=!1,To=!0,Rt.start(d)),!Rt.update(d,xn.others)&&To&&(To=!1,Ro=d+h(25,50))}}for(let O of[c.mesh,c.wings])O.userData.soon=!0;function Ka(O){me.setRipples(O)}let gn=null,Xa=null,ta=!1;function qe(){let O=t.position,F=(!o||ta)&&!we&&O.x>0&&O.x<42&&O.y<9&&Math.abs(O.z)<21;F&&yn(),gn?.update(d,F)}function yn(){return Xa||=Mt(()=>import("./seeds-YTQIRHFI.js"),"the seeds").then(({createSeeds:O,SEEDS:F})=>{let X=uu(361),le=[];for(let de=0;de<F[r?"light":"full"];de++){let ye=12+17*X(),De=15*X()-8,Fe=n(ye,De);Fe>.2&&le.push(ye,Fe+.22,De)}return le.length?(gn=O(le,{wind:s,all:c.all}),gn.points.visible=!1,e.add(gn.points),gn.points):null}).catch(O=>(console.warn("no seeds fly",O),null))}function Ya(O){c.held||(c.clock.value=d%512,$(O),q(O),re(),c.show())}function Qa(O){o||(d+=O),qe(),Ya(O),Re(o?0:O),Zt(),ir()}function Za(O,F){O==="seeds"?(ta=!0,qe()):O==="butterflies"?x(F&&new Y(...F)):O==="bees"?V=!0:O==="settle"?u.forEach((X,le)=>{let de=y.filter(De=>De[3]>1);F&&de.sort((De,Fe)=>M(De,F)-M(Fe,F));let ye=de.at((le*5+3)%11);ye&&(E=!0,X.goal=new Y(ye[0],ye[1],ye[2]),X.pos.set(ye[0],ye[1]+.012,ye[2]),X.yaw=le*2.1,k(X,ye),X.sat=.001,X.stay=1e6,X.pos.y=ye[1])}):O==="dragonflies"?ae(F&&new Y(...F)):O==="fish"?ie(F&&new Y(...F)):O==="leaf"?We(F&&new Y(...F)):O==="flock"?(Go=vn=!0,ir()):O==="gull"&&(vn=!0,ja(),Rt?.visit.now(d))}function Ja(O){d+=O,qe(),Ya(O),Re(O),Zt(),ir()}return{update:Qa,show:Za,step:Ja,sow:yn,setRipples:Ka,setQuiet:be,overPost(O){qo=O},setKeepOut(O){g=O},setPerches(O){y=O},insects:c,get t(){return d},leap:me,parts:{flies:u,darters:ee,bees:D,fish:me.fish,leaves:Ae,flock:xn}}}var mu=`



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
`;function Ns(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function pv(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),i=Math.min(o.N-2,Math.floor(s)),h=r-a,d=s-i,m=o.h[i*o.N+a],l=o.h[i*o.N+a+1],f=o.h[(i+1)*o.N+a],c=o.h[(i+1)*o.N+a+1];return(m+(l-m)*h)*(1-d)+(f+(c-f)*h)*d}function hu(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,a]of Object.entries(n.offsets)){let i=e.getObjectByName(s);if(!i)throw Error("Missing grounded landmark: "+s);let h=new t.Vector3(0,a,0);if(i.parent){let d=i.parent.matrixWorld.clone().invert();h.applyMatrix3(new t.Matrix3().setFromMatrix4(d))}i.position.add(h)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let a=s.material.name==="WEB_island_mat",i=s.matrixWorld.clone().invert(),h=s.geometry.attributes.position;for(let d=0;d<h.count;d++){if(r.fromBufferAttribute(h,d).applyMatrix4(s.matrixWorld),a)r.y=Ns(r.y,n);else{let m=pv(r.x,r.z,n);r.y+=Ns(m,n)-m}r.applyMatrix4(i),h.setXYZ(d,r.x,r.y,r.z)}h.needsUpdate=!0,a&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}var zl={full:-.015,phone:-.05},pu=`

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  return clamp(mix(.115*(p.x-30.2)+.115*(p.y-9.9),.24*(p.x-32.7)+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.46,.38);
}

float crownHold(vec3 p){
  vec2 o=p.xz-vec2(30.2,-3.); float d=dot(o,vec2(-.633,.774)), u=dot(o,vec2(.774,.633)), h=p.y+.45*(d-1.5);
  float r=length(vec2(u+.5,h-8.6)/vec2(2.9,2.2))+.07*sin(2.9*u+1.7*h);
  return (1.-.26*smoothstep(.55,.72,r)-.74*smoothstep(.76,1.,r))*smoothstep(-3.3,-2.3,d);
}

float crownLit(vec3 p,float side,float clump,float r,float fine){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=textureLod(uGardenBrush,vec2(dot(xy,vec2(.86,-.51))*.060,dot(xy,vec2(.51,.86))*.33),0.);
  float lit=.74*clump+.30*side+crownWhole(p)-.09+1.10*(stroke.r-.5)+.05*(r-.5);
  lit+=fine*(fine>0.?mix(.08,1.,smoothstep(-.62,-.06,lit)):1.);
  return lit-.96*crownHold(p)*max(0.,lit+.42);
}

vec3 crownBelly(vec3 p,float side,float clump,float sky,float r){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 dab=textureLod(uGardenBrush,vec2(dot(xy,vec2(.94,.34))*.21+.37*clump,dot(xy,vec2(-.34,.94))*.33),0.);
  float top=smoothstep(-.05,.75,sky+.35*(dab.g-.5)+.14*(r-.5)),turned=smoothstep(.42,.72,dab.g+.14*(r-.5)+.10*clump),cool=(1.-smoothstep(27.2,30.4,p.x+.35*max(p.y-11.,0.)))*(1.-smoothstep(-.2,.6,side));
  vec3 belly=mix(vec3(.0125,.0165,.0065),mix(vec3(.046,.058,.022),vec3(.034,.079,.054),cool),turned);


  float behind=1.-smoothstep(-.50,-.05,side);
  return mix(belly,mix(belly*.72,mix(vec3(.076,.098,.032),vec3(.047,.109,.060),cool),.76*top),behind);
}
`,vu=`
vec3 crownTone(vec3 belly,float lit){

  vec3 c=mix(mix(vec3(.0050,.0135,.0095),belly,smoothstep(-.90,-.66,lit)),mix(vec3(.050,.106,.043),vec3(.096,.116,.026),smoothstep(-.24,-.10,lit)),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));
  return mix(c,vec3(.455,.440,.060),smoothstep(.38,.52,lit));
}
`;var ha=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},pa={from:.1,leaves:.78,light:.7,first:.18};var Rg=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),xu=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,gu=xu+`
float leafUnder(vec3 at){
  float steep=smoothstep(${ha(pa.from)},${ha(pa.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,yu=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,wu=xu+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${ha(pa.from)},${ha(pa.light)},up)*in_;
  vec3 lit=mix(vec3(.0085,.0260,.0165),mix(vec3(.040,.104,.040),vec3(.092,.126,.022),smoothstep(.36,.42,through_)),smoothstep(.22,.30,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${ha(pa.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var vv={get value(){return pr.value<.5?Math.min(1,Do.value/.86):0}},bu=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,xv=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,gv=(e,t)=>`{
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
  vLeafThrough=vec4(near>0.&&way.y>-.2?min(crownThrough(thin,shell,clump,sky,paint.r,r2),1.-.58*crownHold(at)):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seed,treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,yv=e=>`{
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
  vec3 col=crownTone(vLeafShade.rgb,lit);

  if(uLeafGold>0.) { vec3 g=mix(col,vec3(.118,.134,.034),smoothstep(-.46,-.32,lit)); g=mix(g,vec3(.310,.286,.050),smoothstep(.18,.29,lit)); col=mix(col,mix(g,vec3(.455,.440,.060),smoothstep(.38,.52,lit)),uLeafGold); }
  float value=smoothstep(.03,.62,sqrt(dot(col,vec3(.2126,.7152,.0722))));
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


  float level=dot(col,vec3(.2126,.7152,.0722));
  col*=mix(vec3(1.),mix(vec3(.98,.98,1.5),vec3(1.12,.92,2.9),smoothstep(.17,.30,level)),uLeafGold*smoothstep(.05,.12,level));
  if(uLeafDusk>0.) { vec3 blue=mix(vec3(.26,1.16,1.12),vec3(.40,1.17,.74),smoothstep(.015,.12,level)); blue=mix(blue,vec3(1.02,.95,1.25),.7*step(.89,r1)*smoothstep(.06,.16,level)); col=mix(col,level*blue,uLeafDusk*.92); }
  outgoingLight=col;
}
`;function Su(e,{volume:t,sun:n,live:o,points:r,read:s,asked:a}){Object.assign(e.uniforms,{uLeafDusk:Xt,uLeafGold:vv,uOilSun:n,uOilLive:o,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(r?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+bu+xv+pu+gu+yu+(r?a:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("#include <project_vertex>",()=>gv(r?zl.phone:zl.full,r)+`
#include <project_vertex>`),e.fragmentShader=`uniform float uLeafDusk, uLeafGold;
`+(r?"":s)+bu+vu+wu+e.fragmentShader.replace("#include <opaque_fragment>",()=>yv(r)+`
#include <opaque_fragment>`)}var qt=512,wv={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},bv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Mu=e=>e-qt*Math.round(e/qt);function Sv(e,t){let{ground:n,tones:o,knots:r,cracks:s,worn:a=0,bare:i}=wv[t],h=756,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,m=(c,u)=>c+(u-c)*d(),l=(c,u)=>{let p=u;for(let[v,_,y]of r){let b=Mu(c-v)/(y*3.4),g=Mu(u-_);p+=Math.sign(g||1)*y*1.05*Math.exp(-b*b)*Math.exp(-Math.abs(g)/(y*1.7))}return p},f=(c,u,p)=>{for(let v of[-qt,0,qt])for(let _ of[-qt,0,qt])if(!(c.every(([y,b])=>y+v<-20||b+_<-20)||c.every(([y])=>y+v>qt+20)||c.every(([,y])=>y+_>qt+20))){e.beginPath(),c.forEach(([y,b],g)=>e.lineTo(y+v,b+_-u(g)/2));for(let y=c.length-1;y>=0;y--)e.lineTo(c[y][0]+v,c[y][1]+_+u(y)/2*p);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,qt,qt);for(let[c,u,p,v,_,y]of bv)for(let b=0;b<c;b++){let g=d()*qt,w=d()*qt,S=m(u,p),E=m(v,_),z=(d()-.5)*5,x=9;e.fillStyle=`rgba(${o[Math.floor(d()*o.length)]},${(y*m(.55,1)).toFixed(2)})`,f(Array.from({length:x+1},(M,k)=>{let A=g+(k/x-.5)*S;return[A,l(A,w+z*(k/x-.5))]}),M=>E*Math.sin(Math.PI*(.06+.88*M/x))**.6,1)}for(let c=0;c<a;c++){let u=d()*qt,p=d()*qt,v=m(40,120),_=m(3,14);for(let y=0;y<26;y++){let b=d()+d()-1,g=d()+d()-1,w=m(10,62)*(1-.5*Math.abs(g)),S=m(.5,1.7),E=u+b*v,z=p+g*_;e.fillStyle=`rgba(${i[Math.floor(d()*i.length)]},${m(.35,.8).toFixed(2)})`,f(Array.from({length:6},(x,M)=>[E+(M/5-.5)*w,z+(d()-.5)*.7]),x=>S*Math.sin(Math.PI*(.08+.84*x/5)),1)}}for(let[c,u,p]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(c+v*.4,u,p*v*.22,p*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[c,u,p]of s){let v=0,_=26,y=Array.from({length:_+1},(g,w)=>{let S=c+(w/_-.5)*p;return d()<.34&&(v+=(d()-.5)*3.4),[S,l(S,u+v+(w/_-.5)*9)]}),b=y.map((g,w)=>Math.max(.35,Math.sin(Math.PI*w/_)*m(.8,2.5)));f(y,g=>b[g],1)}}var kl={};function _u(e){if(kl[e])return kl[e];let t=document.createElement("canvas");t.width=t.height=qt,Sv(t.getContext("2d"),e);let n=kl[e]=new Nc(t);return n.name="painted "+e,n.wrapS=n.wrapT=bc,n.colorSpace=Ao,n}var Tl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Rl=new Map,Al=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Tl);function Eu(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Tl))return null;let r=Tl[t],{rows:s,ids:a}=o,i=(h,d)=>s[a.getX(h)*20+r+d];return{count:a.count,getX:h=>i(h,0),getY:h=>i(h,1),getZ:h=>i(h,2)}}function zu(e,t,n){if(Rl.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),s=new Float32Array(1024*r*4);s.set(n);let a=new bn(s,1024,r,ur,Mc);a.magFilter=a.minFilter=lr,a.needsUpdate=!0,Rl.set(t,{rows:n,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Ll=e=>e.userData.treeRows?Rl.get(e.userData.treeTable).uniforms:null;var Dl=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],Mv=[0,3,4,0,4,1,0,7,6,0,1,7],_v=[0,3,1,0,1,6],Ev=.72,Pr=[Dl,Mv,_v],en=Dl.length,ku=en/3;function Tu(e,t){let n=0,o=e.length*ku;for(;n<o;){let r=n+o>>1;e[r/ku|0]>t?o=r:n=r+1}return n*3}function Ru(e,t,n){let o=e.index.array,r=o.length/en;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),a=new Float32Array(r);for(let u=0;u<r;u++){let p=u*en,v=o[p];for(let y=1;y<en;y++)if(o[p+y]!==v+Dl[y])return null;let _=Math.min(4095,Math.max(0,t(v)*4096|0));s[u]=_<<16|u}s.sort();for(let u=0;u<r;u++)a[u]=t(o[(s[u]&65535)*en]);let i=Tu(a,n),h=i/en,d=[],m=0,l=Math.ceil(h*Ev),f=u=>u===2?l:h;Pr.forEach((u,p)=>{d.push(m),m+=f(p)*u.length});let c=new o.constructor(m);for(let u=0;u<h;u++){let p=o[(s[u]&65535)*en];Pr.forEach((v,_)=>{if(u<f(_))for(let y=0;y<v.length;y++)c[d[_]+u*v.length+y]=p+v[y]})}return e.setIndex(new e.index.constructor(c,1)),{split:i,seeds:a,at:d,lasts:l}}function Hl(e,{split:t,seeds:n,at:o,lasts:r},s,a,i){let h=Tu(n,s)/en,d=i?2:Math.min(2,Math.floor(a)),m=Pr[d].length,l=d<2&&h*en===t?Math.floor(h*(a-d)):0;d===2?e.setDrawRange(o[2],Math.min(h,r)*m):e.setDrawRange(o[d]+l*m,(h-l)*m+(l?Math.min(l,d===1?r:l)*Pr[d+1].length:0))}var{sin:Un,cos:Cs,min:Fs,max:Nr,abs:Pl,hypot:Is,PI:Au,exp:zv,log:Gg,floor:Lu,round:va}=Math,qs=(e,t=0,n=1)=>Fs(n,Nr(t,e)),tn=(e,t,n)=>e+(t-e)*n,Bl=1/2048,Wl=[[7,9],[6,8],[6,8]],Du=[.165,.285],kv=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ga=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ya=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Gt=e=>{let t=Is(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Bu(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),s=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(s,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let a=new Int16Array(r.buffer),i=new Uint16Array(s.buffer),h=[],d=0;for(let m=0;m<o.chains;m++){let l=[];for(let f=0;f<i[m*4];f++,d++)l.push([a[d*4]*Bl+Ko[0]+1.5,a[d*4+1]*Bl+Ko[1]+9,a[d*4+2]*Bl+Ko[2],.001*zv(a[d*4+3]/4096)]);h.push({P:l,row:i[m*4+1],leafy:i[m*4+2]>0,hand:i[m*4+2]-1,lobe:i[m*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:h}}var Os=Gt([.84,.242,.485]);function Tv(e,t,n,o,r){let s=kv(o*7919+17),a=e.P,i=a.length,h=a[i-1],d=c=>{let u=Fs(c*(i-1),i-1.001),p=Lu(u);return[0,1,2].map(v=>tn(a[p][v],a[p+1][v],u-p))},m=s()<.5?1:-1,l=Gt([(h[0]-t[0])/t[3]**2,(h[1]-t[1])/t[4]**2,(h[2]-t[2])/t[5]**2]),f=tn(.82,1.18,s());for(let c=0;c<3;c++){let u=c>0,p=Wl[c][0]+Lu(s()*(Wl[c][1]-Wl[c][0]+1)),v=u?tn(.16,.44,s())+.3*(c-1):.3,_=d(v),y=u?_:d(.7),b=u?h:d(1),g=Gt([0,1,2].map(W=>(y[W]-n[W])/n[3])),w=Gt([0,1,2].map(W=>g[W]*.7+l[W]*.7)),S=Gt([0,1,2].map(W=>w[W]+Os[W]*.22+(W===1?.42:0)+(s()-.5)*.5)),E=Gt([0,1,2].map(W=>b[W]-_[W])),z=[0,1,2].map(W=>E[W]*(u?.35:1)+w[W]*.25+(W===1?-.42:0)+(W===0?.16:0)),M=(W=>{let R=ya(W,S);return Gt(W.map((B,D)=>B-S[D]*R))})(z),k=ga(S,M),A=u?Gt(M.map((W,R)=>W*.55+k[R]*m*(c===1?.85:-.85))):M,H=ga(S,A);for(let W=0;W<p;W++){let R=W===p-1,B=W/(p-1),D=R?0:W%2?1:-1,N=u?(B-.5)*2.1:D*tn(1.02,.52,B),C=u?_.map((ee,oe)=>ee+A[oe]*.035*s()):d(tn(v,1,B)),T=(s()-.5)*.75,L=Cs(N+(s()-.5)*.26),P=Un(N+(s()-.5)*.26),q=Gt([0,1,2].map(ee=>A[ee]*L+H[ee]*P+S[ee]*(.04+.1*s())+(ee===1?-.16:0))),V=[0,1,2].map(ee=>S[ee]-H[ee]*(D*.12+T)+(s()-.5)*.22),j=ya(V,q),$=Gt(V.map((ee,oe)=>ee-q[oe]*j));r({at:C,axis:q,normal:$,long:tn(Du[0],Du[1],s())*f*(R?1.15:1-.16*Pl(B-.45)),wide:tn(.28,.37,s()),seed:s(),bend:tn(.15,.6,s()),fold:tn(.06,.26,s()),out:w,mid:y})}}}var Hu=Gt([Os[0],Os[1]+.75,Os[2]]),Rv=(e,t)=>{let n=9;for(let o of t)n=Fs(n,Is((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return qs((.9-n)/.34)},Av=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(s=>(e[s]-n[s])/n[3]):[0,0,0];return qs(ya(o,Hu)*.85+ya(r,Hu)*.72,-1,1)},Lv=Gt([-.7,.7,-.1]),Dv=(e,t)=>qs(ya([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),Lv),-1,1),Hv=(e,t)=>va((t*.5+.5)*255)*4+e,xa={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function Bv(e,t){let n=[];for(let o of e)if(o.leafy){let r=n[o.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[o.lobe]},s=o.P.at(-1);for(let a=0;a<3;a++)r.s[a]+=s[a];r.n++,r.tips.push(s)}return n.map(o=>{let r=o.s.map(h=>h/o.n),s=o.lobe,a=Gt([0,1,2].map(h=>(r[h]-s[h])/s[h+3]**2)),i=.3;for(let h of o.tips)i=Nr(i,Is(h[0]-r[0],h[1]-r[1],h[2]-r[2]));return[...r.map((h,d)=>h-a[d]*.22*i-(d===1?.06:0)),i+.06]})}function Wv({chains:e,lobes:t,rows:n},o=1){let r=[],s=Bv(e,t);e.forEach((p,v)=>{p.leafy&&Tv(p,t[p.lobe],s[p.hand],v,_=>{_.seed<=o&&r.push({..._,row:p.row,lobe:t[p.lobe],hand:s[p.hand]})})});let a=r.length,i=Pr[0],h=xa.along.length,d=new Float32Array(a*h*3),m=new Int8Array(a*h*4),l=new Uint16Array(a*h*2),f=new Uint16Array(a*h),c=new Uint32Array(a*i.length),u=new Float32Array((n.length+a)*20);return n.forEach((p,v)=>u.set(p,v*20)),r.forEach((p,v)=>{let{at:_,axis:y,normal:b,long:g,wide:w,bend:S,fold:E}=p,z=ga(y,b),x=n.length+v,M=x*20,k=Rv(p.mid,t);u.set(n[p.row],M),u.set(_,M+12),u.set(y,M+15),u[M+18]=p.seed,u[M+19]=Hv(Nr(-1,Av(p.mid,p.lobe,p.hand)-.95*k),Nr(-1,Dv(p.mid,p.lobe)-.55*k));for(let A=0;A<h;A++){let H=v*h+A,W=xa.along[A],R=xa.across[A],B=S*W,D=Cs(B),N=Un(B),C=g*w*Pl(R),T=Math.sign(R);for(let L=0;L<3;L++)d[H*3+L]=_[L]+g*W*(y[L]*D-b[L]*N*.55)+z[L]*T*C*Cs(E)+b[L]*C*Un(E),m[H*4+L]=va(qs((b[L]*D+y[L]*N)*.94-z[L]*T*Un(E),-1,1)*127);l[H*2]=va((R*.5+.5)*65535),l[H*2+1]=va(W*65535),f[H]=x}for(let A=0;A<i.length;A++)c[v*i.length+A]=v*h+i[A]}),{n:a,position:d,normal:m,uv:l,id:f,index:c,table:u}}function Pv({chains:e},t=!1){let n=[],o=[],r=[],s=[],a=[],i=[],h=[],d=[],m=0;for(let l of e){let f=l.P[0][3],c=t?f>.1?9:f>.045?6:f>.016?4:3:f>.1?14:f>.045?9:f>.016?6:3,u=t&&l.leafy?[l.P[0],l.P.at(-1)]:l.P,p=u.length,v=null,_=0;for(let y=0;y<p;y++){let b=u[Nr(0,y-1)],g=u[Fs(p-1,y+1)],w=Gt([g[0]-b[0],g[1]-b[1],g[2]-b[2]]);v||(v=Pl(w[1])<.9?[0,1,0]:[1,0,0]);let S=Gt(ga(w,v)),E=ga(S,w);v=E,y&&(_+=Is(u[y][0]-u[y-1][0],u[y][1]-u[y-1][1],u[y][2]-u[y-1][2]));for(let z=0;z<=c;z++){let x=z/c*2*Au,M=Cs(x),k=Un(x),A=u[y][3]*(f>.045?1+.07*Un(3*x+_*1.7)+.05*Un(5*x-_*2.3):1);for(let H=0;H<3;H++){let W=S[H]*M+E[H]*k;n.push(u[y][H]+W*A),o.push(va(W*127))}o.push(0),r.push(z/c*2*Au*Nr(.05,f)*.97,_*.16),s.push(l.row),a.push(u[y][3]),i.push(36+M*f,9.6+_*1.05+l.row*1.3,k*f)}if(y)for(let z=0;z<c;z++){let x=m+(y-1)*(c+1)+z,M=x+c+1,k=[x,x+1,M,M,x+1,M+1];h.push(...k),f>.02&&d.push(...k)}}m+=p*(c+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(s),girth:Float32Array.from(a),grain:Float32Array.from(i),near:Uint32Array.from(h),far:Uint32Array.from(d)}}function Wu(e,{keep:t,phone:n}){let o=Wv(e,t),r=Pv(e,n),s=new Xe,a=new Xe,i=(h,d,m,l,f=!1)=>h.setAttribute(d,new ke(m,l,f));i(s,"position",r.position,3),i(s,"normal",r.normal,4,!0),i(s,"uv",r.uv,2),i(s,"_tree_id",r.id,1),i(s,"_girth",r.girth,1),i(s,"color",Uint8Array.from({length:r.girth.length*4},(h,d)=>d%4===3?255:zf[d%4]*255*kf(r.position[(d>>2)*3+1])),4,!0),i(s,"_grain",r.grain,3),s.setIndex(new ke(r.near,1)),i(a,"position",o.position,3),i(a,"normal",o.normal,4,!0),i(a,"uv",o.uv,2,!0),i(a,"_tree_id",o.id,1),a.setIndex(new ke(o.index,1));for(let h of[s,a])zu(h,"crown",o.table),h.computeBoundingBox(),h.computeBoundingSphere();return{wood:s,leaf:a,far:new ke(r.far,1),box:new Ve(new Y(...Ko)).union(s.boundingBox).union(a.boundingBox),leaves:o.n}}var Pu=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],Nu=4.5,Ou=2600;function Nv(e,t,n,o){let r=e.length/3,s=[],a=new Uint32Array(33),i=n,h=d=>{let m=e[d*3]-t.x,l=e[d*3+1]-t.y,f=e[d*3+2]-t.z;return m*m+l*l+f*f};for(let d=0;d<r;d++){let m=Math.sqrt(h(d))/n;m<1&&a[Math.floor(m*32)+1]++}for(let d=1,m=0;d<33;d++)if(m+=a[d],m>o){i=n*(d-1)/32;break}for(let d=0;d<r;d++)h(d)<i*i&&s.push(d);return s}function Cu(e){let t=e.geometry,n=xa.along.length,{rows:o,ids:r}=t.userData.treeRows,s=r.count/n,a=new Float32Array(s*3);for(let f=0;f<s;f++){let c=r.getX(f*n)*20+12;for(let u=0;u<3;u++)a[f*3+u]=o[c+u]}let i=new Xe,h=new ke(new Uint32Array(Ou*Pu.length),1);Object.assign(i.attributes,t.attributes),i.userData={...t.userData,dynamic:!0},i.setIndex(h),i.boundingSphere=t.boundingSphere,i.boundingBox=t.boundingBox,i.setDrawRange(0,0);let d=new He(i,e.material),m=new Y,l=new Y(1e6,0,0);return d.name="leaf rims",d.visible=!1,d.castShadow=!1,d.receiveShadow=e.receiveShadow,d.renderOrder=e.renderOrder,e.add(d),{mesh:d,update(f){if(e.worldToLocal(m.copy(f.position)),m.distanceTo(i.boundingSphere.center)>i.boundingSphere.radius+Nu){d.visible=!1,l.x=1e6;return}if(m.distanceToSquared(l)<.04)return;l.copy(m);let c=Nv(a,m,Nu,Ou),u=h.array,p=0;for(let v of c)for(let _ of Pu)u[p++]=v*n+_;i.setDrawRange(0,p),d.visible=p>0,h.clearUpdateRanges(),h.addUpdateRange(0,p),h.needsUpdate=!0}}}var Fu=`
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
`;var{sin:Iu,cos:Nl,tan:Ov,abs:Cv,min:Gs,max:Fv}=Math,Ze=(e,t,n)=>new Y(e,t,n),Or=.3176,Us=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),qu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),on={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},kn={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},vt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},nn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Iv=90,qv=Sn;function Gu(e=Ze(1,1,1),t=!1,n=()=>vt.foot){let{piece:o,bolt:r,mesh:s}=gr(e,t,Iv),a=Ze(1,0,0),i=Ze(0,Nl(Or),-Iu(Or));Us.forEach((l,f)=>o(1+f,Ze(-l.l+.004*f,l.y,l.z),Ze(l.l-.003*f,l.y,l.z),Ze(0,0,1),l.w,l.t,{r:.014,rows:26,dark:(c,u,p,v)=>{let _=v>.3?f<2:v<-.3?f>0:!1,y=(u+l.t)/(2*l.t);return(_?1-.72*Gs(1,y*1.8):1)*(u>0?.72:1)}})),qu.forEach((l,f)=>o(4+f,Ze(-l.l,l.y,l.z),Ze(l.l,l.y,l.z),i,l.w,l.t,{r:.014,rows:f?26:46,dark:(c,u,p,v)=>v<-.3&&f<2?.62:v>.3&&f>0?.8:1}));for(let l of[-1,1]){let f=Ov(Or),c=u=>Ze(l*on.x,u,on.z0-f*1.013*u);o(l>0?7:8,c(on.y[0]),c(on.y[1]),a,on.w,on.t,{rows:14,r:.013,dark:(u,p,v,_,y)=>((on.y[0]+on.y[1])/2+v*Nl(Or)<-.1?.72:1)*(y<-.3||y>.3?1:.94)}),o(l>0?9:10,Ze(l*kn.x,kn.y,kn.z[0]),Ze(l*kn.x,kn.y,kn.z[1]),a,kn.w,kn.t,{rows:8,dark:()=>.62}),vt.z.forEach(([u,p],v)=>{let _=w=>Ze(l*vt.x,w,u+p*(vt.from-w)),y=()=>{let w=vt.foot;for(let S=0;S<4;S++)w=Fv(vt.foot-.6,Gs(vt.foot,n(l*vt.x,u+p*(vt.from-w))-.05));return w},b=y(),g=_(vt.top).distanceTo(_(b))/2;o(11+v*2+(l>0?0:1),_(vt.top),_(b),a,vt.w,vt.t,{rows:8,r:.013,dark:(w,S,E)=>.66+.34*Gs(1,(E+g)/.1)})}),o(l>0?15:16,Ze(l*nn.x,nn.y,nn.z[0]),Ze(l*nn.x,nn.y,nn.z[1]),a,nn.w,nn.t,{rows:7,r:.01,caps:[0,0],dark:(u,p,v)=>.7+.3*Gs(1,(.2875-Cv(v)-.055)/.05)})}let h=0,d=Ze(0,Iu(Or),Nl(Or));for(let l of[-1,1]){for(let[f,c]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let u of c)r(Ze(l*(.872+.006*qv(h)),Us[f].y+Us[f].t-4e-4,Us[f].z+u),Ze(0,1,0),h++);qu.forEach((f,c)=>{for(let u of c<2?[-.055,.055]:[0])r(Ze(l*on.x,f.y,f.z).addScaledVector(i,u).addScaledVector(d,f.t-4e-4),d,h++)});for(let f of[-.288])for(let[c,u]of vt.z)r(Ze(l*(vt.x+vt.w-4e-4),f,c+u*(vt.from-f)),Ze(l,0,0),h++);for(let f of[-.119,.426])r(Ze(l*(vt.x+vt.w-4e-4),nn.y,f),Ze(l,0,0),h++)}let m=s();return m.computeBoundingSphere(),m.boundingBox=new Ve(Ze(-1.081,-.841,-.567),Ze(1.08,.839,.564)).applyMatrix4(new Ee().makeScale(1/e.x,1/e.y,1/e.z)),m}var Uu=yr+`

float bnCut(float at,float v){ float w=max(fwidth(v)*.75,.006); return smoothstep(at-w,at+w,v); }
vec3 benchOak(vec4 o,vec4 h,vec3 n,float sun){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz));
  if(id>89.5){
    float rust=smoothstep(.42,.70,bnNoise(vec2(cos(o.z),sin(o.z))*o.y*160.+id*7.)),rim=smoothstep(.0165,.0195,o.y);
    vec3 c=mix(vec3(.112,.118,.118),vec3(.120,.062,.028),.60*rust); c*=.62+.62*smoothstep(-.1,1.,dot(n,normalize(vec3(.45,.80,.35)))); return mix(c,vec3(.020,.013,.008),.90*rim);
  }
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),arris=max(h.x-abs(o.y),h.y-abs(o.z)); arris=min(arris,max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));

  vec2 heart=h.xy*vec2((own.x-.5)*2.2,own.y>.5?1.3+own.x:-1.3-own.x),q=o.yz-heart-.014*vec2(bnNoise(vec2(o.x*1.9+id,1.))-.5,bnNoise(vec2(o.x*1.6,id+4.))-.5);
  float r=length(q),space=.0125+.0050*own.y,turn=r/space+1.1*bnNoise(vec2(r*55.,id*3.))+.5*bnNoise(vec2(o.x*2.3,r*30.+id)),ring=pow(.5+.5*sin(6.2832*turn),2.2)*(1.-smoothstep(.30,.95,fwidth(turn)));
  float s=o.y+o.z*1.37+id*.37,coarse=smoothstep(.20,.80,bnNoise(vec2(o.x*2.6+id*5.,s*33.))),fibre=bnNoise(vec2(o.x*8.5,s*135.)),broad=bnNoise(vec2(o.x*1.1+id*2.,s*13.)); coarse=mix(coarse,.5,end); fibre=mix(fibre,bnNoise(o.yz*340.+id),end); broad=mix(broad,.6,end);


  float pull=.60*bnNoise(vec2(o.x*.75+id*5.,s*44.))+.40*bnNoise(vec2(o.x*1.9+id*2.,s*104.)),close=1.-smoothstep(.0028,.0095,length(fwidth(o.yz))),grain=.5+.5*sin(6.2832*turn);
  float laid=mix(mix(.62,1.,bnCut(.43,pull)),1.42,bnCut(.58,pull));
  float cutEnd=mix(mix(.74,1.04,bnCut(.34,grain)),1.26,bnCut(.80,grain)*bnCut(.45,bnNoise(o.yz*38.+id))); laid=mix(laid,cutEnd,end);
  vec3 c=mix(vec3(.098,.0600,.0325),vec3(.152,.0920,.0400),sun),drawn=c*laid*.88*mix(vec3(.96,.98,1.08),vec3(1.05,1.,.92),bnCut(.43,pull));
  c*=.66+.36*coarse+.34*broad; c*=1.-.26*ring*(1.-.4*end)-.05; c*=1.-.30*(1.-end)*(1.-smoothstep(.26,.34,.7*bnNoise(vec2(o.x*1.9+id*2.,s*24.))+.3*bnNoise(vec2(o.x*4.1,s*57.+id))));
  c=mix(c,c*vec3(1.16,.96,.78),smoothstep(.45,.85,bnNoise(vec2(o.x*.9+id*3.,s*7.))));
  c=mix(c,drawn,close);

  float lane=s*31.+.45*bnNoise(vec2(o.x*3.1,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),at=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.34*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-at));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/31.,w=.0017*gone; c*=1.-.80*step(.66,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.12; float a=atan(q.y,q.x); for(int k=0;k<5;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=.0014*smoothstep(.0,.05,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.70*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.35,bnNoise(vec2(r*17.,f*9.+id))); } e*=.80+.34*bnNoise(o.yz*210.+id); c=mix(c,mix(e,drawn*min(vec3(1.),e/max(c*1.12,vec3(.0001))),close*.75),end); }

  float open=smoothstep(.30,.85,n.y),silver=mix(smoothstep(.40,.76,fibre*.5+coarse*.5),.85*bnCut(.52,.6*pull+.4*bnNoise(vec2(o.x*1.7+id,s*49.))),close)*(.26+.50*open)*(1.-.60*close);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.42,1.34,1.22),silver*.62);
  float rub=1.-smoothstep(.0035,.0130+.011*bnNoise(vec2(o.x*13.,s*9.+id)),arris),bare=.30+.70*smoothstep(.20,.80,bnNoise(vec2(o.x*4.5+id*9.,s*4.))+.10*(coarse-.5));
  c=mix(c,vec3(.318,.222,.108)*(.72+.40*coarse+.24*(fibre-.5)),rub*bare*mix(.84,.84*bnCut(.42,rub*bare+.25*(pull-.5)),close));
  
  float low=smoothstep(-.60,-1.02,(id>10.5&&id<14.5)?-.23-(o.x+h.z)*.92:0.),moss=smoothstep(.46,.72,bnNoise(vec2(o.x*21.,s*17.))*.6+bnNoise(vec2(o.x*70.,s*61.))*.4+.22*low+.10*(1.-h.w));
  c=mix(c,vec3(.090,.098,.030)*(.7+.6*fibre),moss*(.10*(1.-close)+.52*low+.30*(1.-h.w)));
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
`;function Vu(e,t,n,o,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Uu+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Vn,sin:Vs,cos:$u,pow:ju,max:Cr}=Math;function Xu(e){let t=0;for(let n=0;n<e.count;n++){if(Vn(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),s=St.x[o<0?0:1],a=St.z[r<0?0:1];Vn(o-s)>.17||Vn(r-a)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var Yu={reach:.215,drop:.046},Gv=(e,t)=>Cr(0,1+(e*.83+t*1.17)/Yu.reach);function Qu(e,t,n){let a=[],i=[];function h(c,u,p,v,_){let y=c*e*.5,b=u*n*.5,g=Vn(y),w=Vn(b),S=.082,E=Cr(0,g-e*.5+S),z=Cr(0,w-n*.5+S),x=1-S/Cr(S,Math.sqrt(E*E+z*z)),M=Math.exp(-10*(y-.034)*(y-.034)),k=ju(Cr(0,u),6),A=(T,L)=>Cr(0,1-Vn(y-T)/L),H=k*(.023*A(-.49,.094)+.012*A(-.254,.042)+.027*A(.49,.061)+.009*A(.394,.092)),W=.0016*Vs(17*y+7*b)+.0012*Vs(4*y-22*b+.7),R=ju(Vn(c),6),B=t*.5-v+W-.007*M-.003*k-H*_-Yu.drop*Gv(y-e*.5,b-n*.5)*(v<.1?1:0),D=.001*$u(32*y+3*b)+.001*Vs(12*y+7*b),N=y-c*(p+E*x)-c*R*(.006+.003*$u(14*b)+.001*Vs(19*b+B*74)),C=b-u*(p+z*x)-k*(.006+.01*M+D+H*_*.69);return a.push(N,B,C),a.length/3-1}for(let c=0;c<=16;c++)for(let u=0;u<=36;u++){let p=h(2*u/36-1,2*c/16-1,.034,0,0);!u||!c||(u===1&&c===1||u===36&&c===16?i.push(p-37-1,p-1,p,p-37-1,p,p-37):i.push(p-37-1,p-1,p-37,p-37,p-1,p))}let d=[];for(let c=0;c<36;c++)d.push(c);for(let c=0;c<16;c++)d.push(c*37+36);for(let c=36;c>0;c--)d.push(592+c);for(let c=16;c>0;c--)d.push(c*37);let m=d;for(let[c,u,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let v=d.map(_=>h(2*(_%37)/36-1,2*Math.floor(_/37)/16-1,c,u,p));for(let _=0;_<v.length;_++){let y=(_+1)%v.length;i.push(m[_],m[y],v[_],m[y],v[y],v[_])}m=v}let l=h(0,0,0,t,0);for(let c=0;c<m.length;c++)i.push(m[c],m[(c+1)%m.length],l);let f=new Xe;return f.setAttribute("position",new ut(a,3)),f.setIndex(i),f.computeVertexNormals(),f}var Ku=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(n=>{let o=String(n);return/\./.test(o)?o:o+"."}).join(",")})`).join(",")})`,Uv=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],Vv=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Zu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=nt,o.fragmentShader=Lt+`varying vec3 vStone;

      float cutPlane(vec2 p,vec3 at[8],float px){
        float a=9.,b=9.; vec3 s=at[0],t=at[0];
        for(int i=0;i<8;i++){ vec2 e=p-at[i].xy; float d=dot(e,e)+.05*at[i].z; if(d<a){ b=a; t=s; a=d; s=at[i]; } else if(d<b){ b=d; t=at[i]; } }
        float in_=(b-a)/(2.*max(length(s.xy-t.xy),.05)); return mix(s.z,t.z,.5-.5*smoothstep(0.,max(.0016,1.3*px),in_));
      }

      vec2 chips(vec2 p){ vec2 c=floor(p),f=fract(p); float a=9.,b=9.,tone=.5; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)), h=fract(sin(vec2(dot(c+g,vec2(127.1,311.7)),dot(c+g,vec2(269.5,183.3))))*43758.5453); vec2 e=g+.12+.76*h-f; float d=abs(e.x)*.72+abs(e.y)*.72+.45*dot(e,e); if(d<a){ b=a; a=d; tone=fract(h.x*7.13+h.y*3.71); } else if(d<b) b=d; }
        return vec2(tone,b-a); }
      float drawn(float d,float px){ float w=max(.0012,.8*px); return smoothstep(-w,w,d); }
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 p=vStone-vec3(2.229,.075,1.014);
        float px=max(length(dFdx(vStone)),length(dFdy(vStone))), front=drawn(-p.y-.024-.006*sin(p.x*9.),px);

        vec2 on_=vec2(p.x+.12*p.z,1.25*p.z-.10*p.x), down_=vec2(p.x-.45*p.y,1.1*p.y+.30*p.x+.6), gx=mix(dFdx(on_),dFdx(down_),step(.5,front)), gy=mix(dFdy(on_),dFdy(down_),step(.5,front));
        vec4 t=textureGrad(uWoodTile,(front>.5?down_:on_)/1.35+.17,clamp(gx,-px,px)/1.35,clamp(gy,-px,px)/1.35);
        float fine_=1.-smoothstep(.0012,.0050,px), hair=(t.a-.5)*fine_, k=px/.040; vec3 f=t.rgb+.20*hair;
        vec2 torn=.050*(t.rg-.5)+.012*hair;
        float body=woodCoat(f.r,k,.52), deep=woodCoat(f.g,k,.34), dry=woodCoat(f.b,k,.22);
        const vec3 TREAD[8]=${Ku(Uv)}, FRONT[8]=${Ku(Vv)};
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Ju=`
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

  float px=length(fwidth(p)), k=px/.034;
  vec4 t=textureLod(uWoodTile,paper*vec2(.12,.95)+i*vec2(.371,.617),log2(max(1.,px*.6*float(textureSize(uWoodTile,0).x))));
  float deep=woodCoat(t.g-.02,k,.32), pale=woodCoat(t.b+.10*(t.a-.5),k,.22);
  vec3 oak=mix(vec3(.118,.074,.047),vec3(.176,.122,.080),.5+.5*sin(7.7*i));
  oak*=mix(vec3(1.),vec3(.60,.54,.52),deep); oak=mix(oak,oak*vec3(1.42,1.38,1.32),pale*(1.-deep));

  float worn=.60-1.0*a+.22*(t.r-.5)-.9*abs(across+.012)/pitch, hollow=woodCoat(.5+2.2*(worn-.10),1.4*k,.4)*(1.-rim), deepest=woodCoat(.5+2.2*(worn-.42),2.*k,.1);
  oak=mix(oak,vec3(.300,.232,.164)*mix(vec3(1.),vec3(.74,.70,.68),deep)*(1.-.16*deepest),.80*hollow);
  float seam=(1.-smoothstep(.001,.009,gap))*(1.-rim);
  float bright=(1.-smoothstep(.0,.005,abs(gap-.012)))*(1.-rim);
  float front=1.-smoothstep(.008,.021,pitch*.5-across);
  oak*=1.-.64*seam-.29*rim;
  oak+=vec3(.098,.077,.04)*(bright+.53*front)*(.42+.40*t.r);
  if(endFace>.01){
    vec2 q=vec2(across+.096*cos(i),y+.112+.042*sin(i));
    float rings=sin(431.*length(q)+3.*t.r);
    vec3 cut=vec3(.26,.168,.092)*(.86+.23*rings);
    oak=mix(oak,cut*(.84-.31*rim),endFace);
  }
  float boundary=1.-smoothstep(.001,.008,gap);
  oak*=1.-.54*boundary*(1.-apron);
  float pins=length(vec2(end-.064,across-.021*cos(12.*i)));
  float polishPin=(1.-smoothstep(.004,.008,pins))*(1.-rim);
  float seat=1.-smoothstep(.007,.018,pins);
  vec3 tack=vec3(.108,.068,.027)+vec3(.49,.322,.15)*smoothstep(-.004,.004,across-.021*cos(12.*i));
  oak=mix(oak*(1.-.69*seat),tack,polishPin);

  float crown=mix(.16,.80,smoothstep(-px,px,y-.074-.012*(t.r-.5)));
  vec3 skirt=mix(vec3(.130,.078,.050),vec3(.080,.050,.036),deep);
  oak=mix(oak,skirt*crown,apron);
  float dry=smoothstep(-.018,.123,p.y+.039*(t.r-.5));
  float stop=high?abs(p.z+7.805):length(max(vec2(a-.733,-p.z-8.202),vec2(0.)));

  vec2 boot=max(abs(vec2(p.x-.665,p.z+8.385))-vec2(.070,.105),vec2(0.));
  if(!high)oak*=1.-.62*(1.-smoothstep(.004,.075,length(boot)))*(1.-apron);
  return oak*(.34+.66*dry)*(.35+.65*smoothstep(.0,.126,stop));
}`;var $v=`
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
}`,jv=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function $s(e,t,n,o,r,s=null,a=!1){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(i.uniforms.uTimber=xs(),i.uniforms.uWoodTile=nt,i.vertexShader=`varying vec3 vPlank;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),i.fragmentShader=`uniform mat4 modelMatrix;
`+vr+gs+jv+$v+Lt+Ju+Qc+`varying vec3 vPlank;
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
        }`)),a&&(i.uniforms.uGardenBrush=jo()),s&&(i.uniforms.uSillFlowerDetail={value:s},i.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),i.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+i.fragmentShader),i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),i.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+i.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),i.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+o+i.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v896-"+!!s+"-"+a}var{cos:Kv,sin:js,PI:Xv}=Math,Yv=1.09;function ed(){let e=ls({lod:!0}),t=[],n=new Kt,o=new Kt,r=xo(0,0,0),s=(f,c,u)=>n.set(f).lerp(o.set(c),u),a=[{vertex:0,near:0,far:0}],i=0,h=0;function d(f,c,u=1,p=0,v=0,_=0,y=0){let b=e.point(r.set(f.x+i,f.y-h,f.z),c,u);return t.push(Math.round(127*p),Math.round(127*v),_,Math.round(125*js(y*19.3))),b}e.grid(3,24,(f,c)=>{d(xo(3.71+1.91*f,Yv+.007*js(Xv*c)+.0035*js(41*f+4*c)+.003*Kv(29*c+23*f),-8.178+.332*c),s(4140828,5915949,Math.min(1,c*1.55)),.62+.17*js(31*f+6*c),2*f-1,c,-85,0)},[3,3]);for(let[f,c]of[[sl,0],[5.838,.043]])a.push(e.mark()),i=f-sl,h=c,Lf(e,d,s);let m=e.finish("The boxes under the windows");return m.geometry.setAttribute("floret",new Tc(new Int8Array(t),4,!0)),Qv(m,a,e.mark()),m}function Qv(e,t,n){let o=e.geometry,r=o.attributes.position,s=xo(0,0,0),a=xo(0,0,0),{near:i,far:h}=e.userData.lod,d=new Ee,m=new At;for(let u=0;u<t.length;u++){let p=t[u],v=(t[u+1]??n).vertex;p.box=new Ve;for(let _=p.vertex;_<v;_++)p.box.expandByPoint(s.fromBufferAttribute(r,_));p.box.expandByScalar(.1),p.wide=p.box.clone().expandByScalar(.15)}let l=!1,f=!1,c=null;e.onBeforeRender=(u,p,v)=>{if(o.drawRange.start||o.drawRange.count!==1/0||v.isArrayCamera||o.index!==i&&o.index!==h)return;a.setFromMatrixPosition(v.matrixWorld);let _=o.index===i?"near":"far";_==="near"&&t.every(E=>E.box.getCenter(s).applyMatrix4(e.matrixWorld).distanceToSquared(a)>36)&&(_="far",o.setIndex(h),f=!0),d.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),m.setFromProjectionMatrix(d);let y=0,b=t.length;c||=ys(new Ee);let g=!e.userData.seenThrough?.()&&c.from(s.copy(a).applyMatrix4(d.copy(e.matrixWorld).invert())),w=E=>!m.intersectsBox(E.box)||g&&c.self.hides(E.wide);for(;y<b&&w(t[y]);)y++;for(;b>y+1&&w(t[b-1]);)b--;if(!y&&b===t.length)return;let S=(t[y]??n)[_];o.setDrawRange(S,(t[b]??n)[_]-S),l=!0},e.onAfterRender=()=>{f&&o.setIndex(i),l&&o.setDrawRange(0,1/0),f=l=!1}}function td(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=jo(),o.uniforms.uWoodTile=nt,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=fs+Lt+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var od=to.has("house");function nd(e,t,n,o,r,s,a=!1){let i=h=>new t.Color(...h.map(d=>d/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uTrowelTile:ua.tile,uTrowelOn:ua.on,uStackTile:nt,uNoSun:Xt,uStackHour:pr,uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:i(a?[103,106,98]:od?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(a?[43,47,43]:od?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Jo+(a?"":Mf)+r+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":N1+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var rd=`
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
  float edge=clamp(fwidth(web),.02,.25); web=mix(web*.35,.62,smoothstep(.56-edge,.56+edge,web));
  return c*(1.+on*(.20+1.05*web)*vec3(1.,1.12,1.02))+on*web*vec3(.012,.026,.024);
}
`;var ad=`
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
`;var Ks=4,Xs=[128,64],Zv=.68,{min:wa,max:Ol}=Math;function Jv(){let[e,t]=Xs,n=e*Ks,o=new Uint8Array(n*t*2),r=977,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<Ks;a++){let i=new Float32Array(e*t),h=new Float32Array(e*t),d=26,m=Array.from({length:d},(l,f)=>{let c=(f+.5)/d-.5;return{order:s(),x:.5+.54*c+.05*(s()-.5),h:(1-1.5*c*c)*(.48+.47*s()),lean:.32*c+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((l,f)=>l.order-f.order);for(let l of m)for(let f=0;f<t;f++){let c=(f+.5)/t,u=c/l.h;if(u>=1)break;let p=(l.x+l.lean*u*u)*e,v=l.w*e*(1-u**2.2)*(.7+.3*wa(1,u*4)),_=wa(1,Ol(0,(.06+.84*u)*(.72+.5*l.g)*(.35+.65*l.h/.9)));for(let y=Ol(0,Math.floor(p-v-1));y<=wa(e-1,Math.ceil(p+v+1));y++){let b=wa(1,Ol(0,v+.5-Math.abs(y+.5-p)))*wa(1,.15+5*u),g=f*e+y;i[g]=i[g]*(1-b)+_*b,h[g]+=(1-h[g])*b}}for(let l=0;l<t;l++)for(let f=0;f<e;f++){let c=(l*n+a*e+f)*2;o[c]=Math.round(255*i[l*e+f]),o[c+1]=Math.round(255*h[l*e+f])}}return o}var Cl=null;function ld(){if(Cl)return Cl;let e=new bn(Jv(),Xs[0]*Ks,Xs[1],_c,fr);return e.wrapS=e.wrapT=ts,e.magFilter=eo,e.minFilter=cr,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",Cl={value:e}}var Fl=.37,sd=.145,id=.56,Il=2,cd=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${sd.toFixed(3)}/rate,${(Fl*Il).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(Xs[0]/id).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${Il-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/Il).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Fl).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Fl.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${sd.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${id.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/Ks).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/Zv).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,fd=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var Yt={half:55,near:200,far:700},ud={tan:.012,max:.5},Ys=e=>e.toFixed(4),dd=.85,ba="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",hd=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${dd.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(dd/(2*Yt.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${Ys(2*Yt.half)}/uShSize.x,rFar=${Ys(ud.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Ys(Yt.far-Yt.near)}*${Ys(ud.tan)}/texM;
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
`,Ut=Mn+fs+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${hd}vec3 sceneShadeTint(float lit){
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
`,ex=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, vec3 n, float shade, float low, float foot, float grain, float cleft) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)), up = smoothstep(-.10, .75, n.y); if (.55 * patches + .56 * low - .60 * up + .40 * (shade - .56) + .16 * cleft < .72) return vec4(0.);
  float lobes = mossNoise(p * vec3(13., 9., 13.) + 7.), torn = mossNoise(p * vec3(47., 30., 47.)), fine = 1. - smoothstep(.004, .014, foot);
  float bed = .55 * patches + .56 * low - .60 * up + .40 * (shade - .56) + .16 * cleft + .13 * (lobes - .5) + .12 * fine * (torn - .5) + .10 * (grain - .5);

  float nap = mossNoise(p * vec3(30., 13., 30.) + 5.), hold = bed + .10 * (nap - .5) - .80, w = max(.010, 1.5 * foot);
  float on = smoothstep(-w, w, hold), fringe = 1. - smoothstep(.075 - w, .075 + w, hold + .10 * (torn - .5) - .05 * lobes);
  float mass = smoothstep(.5 - 2. * w, .5 + 2. * w, .85 * lobes + .15 * nap + .60 * (.74 - low) + .5 * (.13 - hold));
  vec3 c = mix(vec3(.030, .052, .022), vec3(.066, .100, .030), mass); c = mix(c, vec3(.150, .186, .046), fringe * (.45 + .55 * step(.42, nap)));
  return vec4(c, on);
}

vec4 barkSod(vec3 p, float high, float grain, float foot) {
  float soft = max(.03, 5. * foot), torn = mossNoise(p * vec3(15., 5., 15.)), nap = mix(.5, mossNoise(p * vec3(52., 13., 52.)), 1. - smoothstep(.006, .016, foot));
  float edge = high + .34 * (torn - .5) + .30 * (nap - .5) + .12 * (grain - .5) - .10;
  return vec4(mix(vec3(.060, .104, .028), vec3(.128, .186, .042), smoothstep(.5 - soft, .5 + soft, .55 * nap + .45 * torn + .5 * (.8 - high))), smoothstep(.5 - 2. * soft, .5 + 2. * soft, edge));
}
`,tx=`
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
`,md="vec3(.97815,0.,.20791)",Fr=`
#ifdef SHADE_AT_POINTS
${Mn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${hd}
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
`;function wo(e,t,n,o,{wind:r=!1,turf:s=!1,glass:a=!1,roof:i=!1,bark:h=!1,soft:d=!1,stiff:m=!1,skim:l=!1,trim:f=!1,returns:c=!1,leafy:u=!1,low:p=!1,houseCentre:v=null,bank:_=null,ground:y=null,sward:b=!1,breeze:g=null}={}){b&&=!!(s&&y&&_&&g);let w=!!e.userData.glints,S=e.onBeforeCompile,E=e.customProgramCacheKey.bind(e);e.onBeforeCompile=z=>{S(z),(s||h||f)&&(z.uniforms.uGardenBrush=jo()),i&&(z.uniforms.uLimeTile=hr.lime),i&&(z.uniforms.uWoodTile=nt),z.vertexShader=z.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(z.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),f&&(z.uniforms.uHouseCentre={value:v},z.uniforms.uTimber=xs()),s&&y&&Object.assign(z.uniforms,y.uniforms),b&&(z.uniforms.uSward=ld(),z.uniforms.uGustDir=g.gust,z.uniforms.uWindMean=g.spd),s&&y&&_&&Object.assign(z.uniforms,{uSea:_.level,uBankTime:_.time});let x=l&&_;x&&Object.assign(z.uniforms,{uSkimSea:_.level,uSkimTime:_.time});let M=s&&y&&!r;z.vertexShader=(b?fd:"")+(M?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ba+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+z.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${b?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":l?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${m?"+uSceneSun*.9":""},1.);`}
   ${M?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(m||l)&&(z.vertexShader=`uniform vec3 uSceneSun;
`+z.vertexShader),h&&(z.vertexShader=`varying vec3 vWoodRest;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),z.fragmentShader=`varying vec3 vWoodRest;
`+ex+tx+q1+I1+z.fragmentShader,z.uniforms.uBarkTile=Rr.tile,z.uniforms.uBarkOn=Rr.on,z.uniforms.uBarkDusk=Rr.dusk);let k=s&&y?`uniform mat4 uShMatrix;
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
`:"",A=l?`uniform mat4 uShMatrix;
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
   ${h?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${s||h||u||w?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${i?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&y?"apronShadow(vSceneGround)":l?"timberShadow()":h||m?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${b?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${s&&y?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&y&&_?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${h?`{ sceneVisibility*=1.-uSceneLive*trunkShade(vSceneWorld,sceneKey); float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:d?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition, toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${md})*sign(dot(sceneKey,${md}))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:u?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${p?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${p?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&y?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${c?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

      vec2 run_=vec2(along_,vSceneWorld.y+.3*dot(vSceneWorld.xz,vec2(.765,.644))); float pull_=hwNoise(run_*vec2(1.7,31.))*.65+hwNoise(run_*vec2(4.3,83.))*.35;
      outgoingLight*=mix(vec3(1.),mix(vec3(.42,.32,.25),vec3(.20,.145,.11),smoothstep(.44,.56,pull_)),1.-smoothstep(.007,.036,length(fwidth(run_)))); }`:""}
   ${f?`{ vec3 tn=normalize(vSceneNormal);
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
    ${to.has("house")?W1:""}

    ${P1}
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
   ${x?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,W=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";z.fragmentShader=(b?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(f?gs+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal;"+ws+Jo+us+tf+Lt:"")+(c&&!i?Jo:"")+`
`+Ut+(s&&y?Xo+ad:"")+(s&&y&&_?bf:"")+(b?cd:"")+(x?rd:"")+k+A+z.fragmentShader.replace(W,H+W)},e.customProgramCacheKey=()=>E()+"-scene-light-v713b-"+(i?"hw-":"")+(m?"stiff-":"")+(l?"skim-":"")+(u?"leafy-":"")+(p?"low-":"")+(w?"glints-":"")+(b?"sward-":"")+(c?"returns-":"")+[r,s,a,i,h,d,f,!!y,!!(s&&y&&_)].join("-"),e.needsUpdate=!0}function pd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Qs=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,vd=Ut.slice(Ut.indexOf("vec3 sceneTurfTint("),Ut.indexOf("float sceneFacing("));var xd=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var ox=to.has("house"),gd={front:4.24,rear:4.28};function yd(e,t,n,o,r,s,a){let i=d=>new t.Color(...d.map(m=>m/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:i(n.lit_srgb)},uFrontLit:{value:i(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:i(n.shade_srgb)},uRearShade:{value:i(n.rear_shade_srgb)},uPlasterMedian:{value:i(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:o,uPlasterLive:a,uWallSun:Do,uNoSun:Xt,uLimeTile:hr.lime,uWallTile:nt,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:It.rect,uHwOpenSpan:It.span,uHwOpenNo:It.no,uHwOpenKind:It.kind};fa.sun=o,fa.live=a,e.onBeforeCompile=d=>{Object.assign(d.uniforms,h),d.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+ws+us+Jo+H1+vr+xd+af+gl+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+d.fragmentShader.replace("#include <opaque_fragment>",`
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


      float dim_=uNoSun, back_=0., ebb_;
      { float mine_=smoothstep(-.04,.72,dot(square,key)), next_=smoothstep(-.04,.72,dot(corner45*1.41421-square,key)); back_=behind*(1.-smoothstep(.02,.22,max(mine_,next_))); dim_=max(uNoSun,back_); ebb_=(1.-behind)*(1.-uNoSun)*(1.-smoothstep(.40,.75,wall>.5?mine_:next_)); facing=mix(facing,mix(mine_,next_,.5*meld),dim_);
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
      ${B1}
      vec3 lamp_=porchLight(vec3(q.x,vPlasterLocal.z,-vPlasterLocal.y),vec3(0.,0.,-1.),1./gl_FragCoord.w)*(behind*long_*(1.-.8*light))*vec3(.60,.54,.46)*mix(vec3(1.),pigment,.5); outgoingLight+=lamp_;

      vec2 coat_; { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        coat_=vec2(round_,vPlasterLocal.z); }


      float shaded=1.-uWallSun*light;


      float turned_=dim_*(1.-uNoSun), end_=wall, pxl_=length(fwidth(vPlasterLocal)); if(turned_>0.&&edge_<.25) end_=smoothstep(-.11,.11,(wall>.5?1.:-1.)*max(edge_-.088,0.)+.08*(hwNoise(vec2(vPlasterLocal.z*2.4,3.))-.5));
      float slate_=mix(mix(wall*(1.-meld),wall>.5?1.-.25*meld:.75*meld,dim_),end_,turned_);
      if(slate_>0.){ float own=slate_*shaded; vec2 side_=vec2(q.y-uWearBounds.y+(q.x>.5*(uWearBounds.x+uWearBounds.z)?17.:0.),vPlasterLocal.z);
        outgoingLight*=mix(vec3(1.),vec3(.35,.393,.382)*mix(vec3(1.),vec3(1.46,1.53,1.64),mix(sideDabs(side_,max(fwidth(side_.x),fwidth(side_.y))),.4,meld*dim_)),own); }

      outgoingLight*=mix(vec3(1.),vec3(.775,.815,.885),behind*long_);


      { float ends_=mix(wall*(1.-meld),min(1.,2.6*end_),turned_);
        float near_=max(.42*around,ends_)*(1.-light)*(1.-smoothstep(.0,.05,dot(lamp_,eye_)));
        vec3 air_=mix(mix(vec3(1.20,1.10,.70),vec3(1.02,.96,1.13),smoothstep(.0,.36,up_)),vec3(.86,.97,1.34),smoothstep(.24,1.,up_));

        vec3 far_air=mix(mix(mix(vec3(1.22,1.06,.74),vec3(1.13,1.14,.63),uNoSun),vec3(1.0,.985,1.10),smoothstep(.0,mix(.27,.42,uNoSun),up_)),vec3(.80,.97,1.46),smoothstep(.20,.95,up_)); float afar_=smoothstep(.012,.042,pxl_);

        air_=mix(air_,uShLite<1.5?mix(vec3(1.03,.94,1.28),far_air,.12+.88*afar_):far_air,ends_);
        outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*air_/dot(air_,eye_),.80*near_+(uShLite<1.5?.12*wall*(1.-meld)*near_*(1.-afar_):0.)); }


      if(uShLite<1.5) outgoingLight*=paintedWall(coat_,vec2(dot(key,vec3(n.z,0.,-n.x)),key.y),light*(1.-.7*cast_)*(1.-uNoSun),max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal))),rain_*(1.-.45*uNoSun),worn_,crack_,vec4(wall*(1.-meld)*(1.-.62*uNoSun),.85*behind*long_*(1.-smoothstep(.0,.05,dot(lamp_,eye_))),under_,uNoSun*(1.-behind)*long_*(1.-smoothstep(.0,.05,dot(lamp_,eye_)))));

      if(slate_>0.) outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*vec3(1.035,.985,1.),.36*slate_*(1.-light)*(1.-uNoSun)*smoothstep(.003,.012,pxl_));

      if(ebb_>0.&&edge_<.45) outgoingLight*=mix(vec3(1.),vec3(.60,.47,.44),ebb_*smoothstep(.0,.35,light)*smoothstep(-.13,.15,(wall>.5?1.:-1.)*max(edge_-.088,0.)+.18*(hwNoise(vec2(vPlasterLocal.z*1.3,3.))-.5)));
      if(cast_>0.) outgoingLight*=castTone(cast_,vPlasterLocal.z);


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${ox?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${gd.rear},${gd.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var nx={z:.958,top:4.55},rx={z:.99,top:4.538};function wd({v:e,tri:t,grain:n}){let o=go[0],r=(o.x[0]+o.x[1])/2,s=9794382,a=7096885,i=(f,c,u,p,v)=>{t(f,c,u,v),t(f,u,p,v)};function h(f,c,u,p,v,_,y,b,g,w,S=!1){let E=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,A])=>{let H=k*v/2,W=A*_/2,R=f(c+H,u+W,p+M);return R.uv=S?[W+u,H+c+M,.8]:[H+c,W+u+M,.8],R}),z=E(0),x=E(y);n(M=>M.uv),i(...x,b),i(...z.slice().reverse(),g);for(let M=0;M<4;M++){let k=(M+1)%4;i(z[M],z[k],x[k],x[M],M===2?w:g)}n(null)}function d(f,c){let u=-6.91+.558*c,p=4.218,v=.683*c,_=(z,x=0)=>{let M=.043-x;return[f(u-M,p+x,z),f(u+M,p+x,z),f(u+M,p+.144,z),f(u-M,p+.144,z)]},y=_(.01),b=_(.244),g=_(.25,.005);for(let z of[0,1,3]){let x=(z+1)%4;n(M=>[M.z+v,(z?M.y:M.x)+.59*v,.8]),i(y[z],y[x],b[x],b[z],a),i(b[z],b[x],g[x],g[z],s)}let w=.33*Math.sin(c*2.64);n(z=>{let x=z.x-r-u,M=x/.038+w;return[v+1.6*x,.37*v+.87*(z.y-p)-.016*M*M,.9]});let S=g[0],E=g[3];for(let z=1;z<=4;z++){let x=g[0].clone().lerp(g[1],z/4),M=g[3].clone().lerp(g[2],z/4);i(S,x,M,E,s),S=x,E=M}n(null)}function m(){let f=(c,u,p)=>e(r+c,u,o.hinge[1]+p);for(let c=0;c<23;c++)d(f,c);l(e,nx)}function l(f,{z:c,top:u}){let p=-5.355,v=0;for(;p<8.285;){let _=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-p),y=u+.006*Math.sin(v*1.73),b=.004*Math.sin(v*3.1+.6);h(f,p+_/2,(y+u-.08)/2,c-.03+b,_+.001,y-u+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),p+=_,v++}h(f,1.465,u-.041,c-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:m,rear:()=>l((f,c,u)=>e(2.93-f,c,-7.025-u),rx)}}function bd(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var rn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ir={v:.508,height:.056,run:.42};function Sd(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,s=new Set;for(let i=0;i<o.count;i+=3){let h=[o.getX(i),o.getX(i+1),o.getX(i+2)],d=h.every(m=>(t.getX(m)<-4.95||t.getX(m)>7.87)&&t.getY(m)>4.3&&n.getY(m)>.74&&n.getY(m)<.775);h.forEach(m=>(d?r:s).add(m))}let a=0;for(let i of r)if(!s.has(i)){let h=t.getX(i),d=t.getY(i),m=t.getZ(i),l=d+.8167*Math.abs(m+3.5125)-8.057,f=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);n.setXY(i,m*Ir.run,Ir.v+Ir.height*Math.min(1,Math.max(0,f>.9?.5+l*3.2:f*.5))),a++}return{count:a,shared:r.size-a}}function Md(e){let{position:t,uv:n}=e.attributes,o=e.index,r=f=>{let c=t.getX(f),u=t.getY(f),p=t.getZ(f);return(c<rn.x[0]||c>rn.x[1])&&u>rn.y[0]&&u<rn.y[1]&&p>rn.z[0]&&p<rn.z[1]},s=f=>t.getX(f)>7.89&&t.getY(f)>.004&&t.getY(f)<.09&&t.getZ(f)>-5.85&&t.getZ(f)<-4.57,a=f=>t.getX(f)>7.88&&t.getX(f)<7.915&&t.getZ(f)>.705&&t.getZ(f)<.74&&t.getY(f)>3.9&&t.getY(f)<4.74,i=new Set,h=new Set,d=0,m=0;for(let f=0;f<o.count;f+=3){let c=[o.getX(f),o.getX(f+1),o.getX(f+2)];if(c.every(s)){for(let p=1;p<3;p++)o.setX(f+p,c[0]);d++}if(c.every(a)){for(let p=1;p<3;p++)o.setX(f+p,c[0]);m++}let u=c.every(r)?i:h;c.forEach(p=>u.add(p))}let l=0;for(let f of i)if(!h.has(f)){let c=t.getX(f),u=t.getY(f),p=t.getZ(f);n.setXY(f,(c+p)*Ir.run,Ir.v+Ir.height*(u-rn.y[0])/(rn.y[1]-rn.y[0])),l++}return{count:l,shared:i.size-l,planks:d,ribbons:m}}function _d(e,t,n,o=[],r=!1){let s=(y,b,g)=>new e.Vector3(y,b,g),a=[],i=[],h=[],d=null;function m(y,b,g,w){let S=new e.Color(w);for(let E of[y,b,g])a.push(E.x,E.y,E.z),i.push(S.r,S.g,S.b),d?h.push(...d(E)):h.push(0,0,0)}function l(y,b,g,w){let S=b.clone().sub(y).normalize(),E=S.clone().cross(Math.abs(S.z)<.9?s(0,0,1):s(0,1,0)).normalize(),z=S.clone().cross(E),x=M=>E.clone().multiplyScalar(g*Math.cos(M*Math.PI/3)).addScaledVector(z,g*Math.sin(M*Math.PI/3));for(let M=0;M<6;M++){let k=x(M),A=x(M+1),H=y.clone().add(k),W=b.clone().add(k),R=y.clone().add(A),B=b.clone().add(A);m(H,R,W,w),m(R,B,W,w),m(b,W,B,w)}}function f(y){let b=new e.BufferGeometry;b.setAttribute("position",new e.Float32BufferAttribute(a,3)),b.setAttribute("color",new e.Float32BufferAttribute(i,3)),b.computeVertexNormals(),b.computeBoundingBox(),b.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});b.setAttribute("mill",new e.Float32BufferAttribute(h,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=S=>{S.uniforms.uWoodTile=nt,S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),S.fragmentShader=Lt+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float pxMill=max(length(dFdx(vMill)),length(dFdy(vMill))); vec3 oldWood=woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.30,pxMill);
        vec3 worn=oldWood*vec3(.70,.60,.50); float mid=max(dot(diffuseColor.rgb,vec3(.62,.60,.22)),.004); worn*=clamp(pow(max(dot(worn,vec3(.36,.52,.12)),.0005)/mid,.75)*1.12,.22,1.45);
        oldWood=mix(worn,oldWood,smoothstep(.010,.045,pxMill));
        diffuseColor.rgb=mix(diffuseColor.rgb,oldWood,vMill.z);`)},t(g),zr(g);let w=new e.Mesh(b,g);return w.name=y,w.userData.doorHardware=!1,w.userData.houseWarp=!0,w.userData.keepPainted=!0,w.receiveShadow=!0,n.add(w),w}let c=y=>{let b=y.geometry.boundingBox;return b.max.x-b.min.x<b.max.z-b.min.z?"gable":b.min.z>-3.52?"front":"rear"},u=0;function p(y,b,g,{door:w,pair:S,wall:E,underEave:z,sunk:x=0}){let M=b/2,k=g/2,A=w?.092:.066,H=[4601385,11045210,7760717,11835493,5589042];function W(N,C,T,L,P,q,V,j=H){let $=P/2,ee=Math.min(.011,$*.42),oe=[[-$,q],[-$,V-ee],[-$+ee,V],[$-ee,V],[$,V-ee],[$,q]],J=++u*.381;function Q(re){return oe.map(([me,Z])=>{let te=N?y(C+me,T+re,Z):y(C+re,T+me,Z);return te.boardUV=[re+J,me+Z*.46+J*.37,1],te})}let ae=Q((N?-1:1)*L/2),ce=Q((N?1:-1)*L/2);d=re=>re.boardUV;for(let re=0;re<5;re++)m(ae[re],ae[re+1],ce[re],j[re]),m(ce[re],ae[re+1],ce[re+1],j[re]),re>0&&re<5&&(m(ae[0],ae[re],ae[re+1],6047541),m(ce[0],ce[re],ce[re+1],7559744));d=null}let R=[3615524,7821113,5325358,8874305,4272676],B=M+(w?.006:-.025),D=2*(B+A);for(let N of[-1,1]){let C=N*(B+A/2);W(!0,C,0,g,A,-.028,.053-x),W(!0,N*(B+.008),0,g,.016,.049,.067,R);for(let T of[k-.072,.082-k])l(y(C,T,.05),y(C,T,.058),.007,5193004)}if(z)E==="front"?(W(!1,0,k+.028,D,.056,-.026,.065),u+=2,W(!1,0,k+.064,D+.056,.022,.008,.094,R)):(u+=3,W(!1,0,k+.069,D+.104,.022,.008,.118,R));else{if(W(!1,0,k+.031,D,.062,-.026,.064),W(!1,0,k+.069,D+.044,.018,-.019,.077,R),W(!1,0,k+.095,D+.106,.034,-.025,w?.16:.108),S&&W(!0,0,0,g,.082,-.012,.063),w||S)return;W(!1,0,k+.117,D+.119,.013,.008,.116,R)}for(let N of[-k*.685,k*.67]){let C=B-.011;l(y(C,N-.042,.071),y(C,N+.042,.071),.012,5784622),l(y(C,N+.028,.071),y(C,N+.043,.071),.013,12095838)}if(E==="front"){W(!1,0,-k-.026,D,.055,-.026,.053);return}W(!1,0,-k-.063,D-.071,.072,-.032,.054,R),W(!1,0,-k-.015,D+.102,.049,-.036,.157),W(!1,0,-k-.047,D+.067,.017,.021,.135,R);for(let N of[-1,1]){let C=N*(M-.053),T=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],L=V=>T.map(([j,$])=>y(C+V*.025,j-k,$)),P=L(-1),q=L(1);for(let V=1;V<P.length;V++)m(P[V-1],q[V-1],P[V],5323305),m(q[V],q[V-1],P[V],6769974),V>1&&(m(P[0],P[V-1],P[V],5654063),m(q[0],q[V-1],q[V],8480330))}}let v=wd({v:s,tri:m,grain:y=>{d=y}}),_={};for(let y of[...o].sort((b,g)=>c(b).localeCompare(c(g)))){let H=function(R,B,D,N,C){let T=D*.5,L=[[-N,-.003],[-N,C-.005],[-N*.65,C],[N*.65,C],[N,C-.005],[N,-.003]],P=L.map(([j,$])=>R?A(B+j,-T,$):A(-T,B+j,$)),q=L.map(([j,$])=>R?A(B+j,T,$):A(T,B+j,$)),V=R?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let j=0;j<5;j++)m(P[j],P[j+1],q[j],V[j]),m(q[j],P[j+1],q[j+1],V[j])},b=c(y),g=_[b]??={start:a.length/3,count:0};if(!g.count&&r&&b!=="gable"){b==="front"?v.porch():v.rear();let R=go[b==="front"?0:1];p((B,D,N)=>s((R.x[0]+R.x[1])/2+R.side*B,(R.y[0]+R.y[1])/2+D,R.hinge[1]+R.side*N),R.x[1]-R.x[0],R.y[1]-R.y[0],{door:!0,sunk:b==="rear"?.035:0})}let w=y.geometry.boundingBox,S=w.getCenter(s()),E=w.getSize(s()),z=E.z>E.x,x=z?s(Math.sign(S.x-1.47),0,0):s(0,0,Math.sign(S.z+3.52)),M=s(0,1,0).cross(x),k=Math.max(E.x,E.z),A=(R,B,D)=>S.clone().addScaledVector(M,R).addScaledVector(x,D).setY(S.y+B);l(A(-.038,.005,.036),A(.022,.005,.036),.009,6705206),l(A(.018,.005,.036),A(.03,.028,.04),.01,11962696),H(!0,0,.94*E.y,.016*k,.026),H(!1,0,.91*k,.009*E.y,.02);for(let R of[-1,1])H(!0,R*.452*k,.94*E.y,.012*k,.022),H(!1,R*.462*E.y,.92*k,.008*E.y,.023);b==="rear"&&S.y<2.4&&S.x>3?S.x<4.666&&p((R,B,D)=>A(R-k*.5,B,D),2*k,E.y,{pair:!0}):p(A,k,E.y,{wall:b,underEave:!z&&S.y>2.4}),g.count=a.length/3-g.start}a.length&&(f("window_beads").userData.sashRanges=_)}var{sin:bo,cos:$n,PI:Bo,min:qr,max:Zs,hypot:Ed}=Math,ql=2*Bo,Td=100,Rd=200,ax={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Oe=ax,Gl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},Ad=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function Ld(e,t){let[n,o]=Ad(t),r=(d,m,l)=>[t.x[0]+d,t.y[0]+m,t.hinge[1]+t.side*l],s=[],a=e.count;e.shift=d=>{let m=r(...d);return s.push(m),m};function i(d,m){let l=e.index.length,f=r(...d);m();let c=0;for(let u=l;u<e.index.length;u+=3){let[p,v,_]=[0,1,2].map(y=>s[e.index[u+y]-a].map((b,g)=>b-f[g]));c+=p[0]*(v[1]*_[2]-v[2]*_[1])+p[1]*(v[2]*_[0]-v[0]*_[2])+p[2]*(v[0]*_[1]-v[1]*_[0])}if(c<0)for(let u=l;u<e.index.length;u+=3){let p=e.index[u+1];e.index[u+1]=e.index[u+2],e.index[u+2]=p}}function h(d,[m,l],f,c,{r:u=.005,id:p=1,kind:v=Oe.wood,edges:_=[v,v],rows:y=4,dip:b=0,ends:g=!0}={}){let w=(f[0]+f[1])/2,S=(f[1]-f[0])/2,E=(m+l)/2,z=(W,R)=>b&&R>w?b*Zs(0,1-((W-E)/(.4*(l-m)))**2)**2:0,x=(W,R,B)=>{let D=R-z(W,R);return d==="y"?[R,W,B]:[W,D,B]},M=u>0,k=M?[[[f[0]+u,c[1]],[f[1]-u,c[1]],v],[[f[1]-u,c[1]],[f[1],c[1]-u],Oe.arris],[[f[1],c[1]-u],[f[1],c[0]+u],_[1]],[[f[1],c[0]+u],[f[1]-u,c[0]],Oe.arris],[[f[1]-u,c[0]],[f[0]+u,c[0]],v],[[f[0]+u,c[0]],[f[0],c[0]+u],Oe.arris],[[f[0],c[0]+u],[f[0],c[1]-u],_[0]],[[f[0],c[1]-u],[f[0]+u,c[1]],Oe.arris]]:[[[f[0],c[1]],[f[1],c[1]],v],[[f[1],c[1]],[f[1],c[0]],_[1]],[[f[1],c[0]],[f[0],c[0]],v],[[f[0],c[0]],[f[0],c[1]],_[0]]],A=([W,R])=>[qr(f[1]-u,Zs(f[0]+u,W)),qr(c[1]-u,Zs(c[0]+u,R))],H=M?[[m,m+u,1,0],[m+u,l-u,y],[l-u,l,1,1]]:[[m,l,y]];e.id=p,i(x(E,w,(c[0]+c[1])/2),()=>{for(let[W,R,B]of k)for(let[D,N,C,T]of H)e.net(C,1,(L,P)=>{let q=[W[0]+(R[0]-W[0])*L,W[1]+(R[1]-W[1])*L],V=D+(N-D)*P;(T===0&&P===0||T===1&&P===1)&&(q=A(q)),e.put(x(V,...q),V-E,q[0]-w,T===void 0?B:Oe.arris)});if(g)for(let W of[m,l])e.net(1,1,(R,B)=>e.put(x(W,f[0]+u+R*2*(S-u),c[0]+u+B*(c[1]-c[0]-2*u)),R*2*S,B*(c[1]-c[0]),Oe.end));if(g){let W=e.index.length;for(let R=W-6;R<W;R+=3){let B=e.index[R+1];e.index[R+1]=e.index[R+2],e.index[R+2]=B}}})}return{W:n,H:o,at:r,solid:i,stock:h}}function zd(e,t,n){let{a:o,y:r,w:s,tall:a}=e,i=s+n;if(!a)return Array.from({length:t+1},(m,l)=>[o+i*$n(l/t*ql),r+i*bo(l/t*ql)]);let h=Array.from({length:t-5},(m,l)=>[o+i*$n(l/(t-6)*Bo),r+.04+i*bo(l/(t-6)*Bo)]),d=r-a-n;return[...h,h.at(-1),[o-i,d],[o-i,d],[o+i,d],[o+i,d],h[0]]}function sx(e,t,n){let o=Gl[t.id],{W:r,H:s,solid:a,stock:i}=Ld(e,t),h=-nl,d=0;o.planks.forEach((v,_)=>{let y=_===o.planks.length-1,b=y?r:d+v,g=.0011*bo(_*2.4+1);i("y",[.004,s],[d,b],[h-g,g],{r:n?.0058:0,id:_+1,edges:[_?Oe.dark:Oe.wood,y?Oe.wood:Oe.dark],rows:4}),d=b});for(let[v,_]of o.straps.entries()){i("a",[.046,r-.046],[_-o.ledge,_+o.ledge],[h-.03,h+.001],{r:n?.009:0,id:8+v,rows:4});let y=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],b=n?y:y.filter((g,w)=>[0,1,4,6,9,11,13].includes(w));if(e.id=20+v,a([.11,_,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(b.length-1,1,(w,S,E,z)=>{let[x,M]=b[z],k=qr(.0042,M*.45),A=.0062-.0016*x/.23,H=n?[[-M,-.002],[-M+k,A],[0,A+(x>.176?.0036:.0012)],[M-k,A],[M,-.002]][g+E]:[E?M:-M,.005];e.put([x,_+H[0],H[1]],x,H[0],Oe.iron)})}),a([0,_,0],()=>e.turned([0,_,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Oe.iron,n?8:5)),n)for(let g of[.046,.118])a([g,_,.004],()=>e.turned([g,_,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Oe.iron,7));if(n)for(let g=0;g<5;g++){let w=.105+g*(r-.21)/4;a([w,_,h-.029],()=>e.turned([w,_,h-.029],[0,0,-1],[[0,.008],[.0046,0]],Oe.iron,6))}}let{light:m}=o,l=n?m.tall?30:28:14;for(let[v,_]of[[.001,1],[h-.001,-1]]){e.id=30+_;let y=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],b=0,g=y.map(([z])=>zd(m,l,z));a([m.a,m.y,v],()=>e.net(y.length-1,g[0].length-1,(z,x,M,k)=>{M||(b=k?b+Ed(y[k][0]-y[k-1][0],y[k][1]-y[k-1][1]):0),e.put([...g[k][M],v+_*y[k][1]],z*(m.tall?1.05:.75),b,Oe.turned)}));let w=zd(m,l,.001),S=v+_*.003;a([m.a,m.y,v-_*.02],()=>{let z=e.put([m.a,m.y,S],0,0,Oe.pane),x=w.map(([M,k])=>e.put([M,k,S],M-m.a,k-m.y,Oe.pane));for(let M=1;M<x.length;M++)e.index.push(z,x[M-1],x[M])});let E=(z,x,M)=>i(z,x,[M-.0055,M+.0055],_>0?[S-.002,S+.0105]:[S-.0105,S+.002],{r:n?.003:0,id:40,kind:Oe.turned,rows:1,ends:!1});m.tall?(E("y",[m.y-m.tall,m.y+.04+m.w],m.a),E("a",[m.a-m.w,m.a+m.w],m.y+.012)):(E("y",[m.y-m.w,m.y+m.w],m.a),E("a",[m.a-m.w,m.a+m.w],m.y))}let[f,c]=o.hand;for(let[v,_]of[[.001,1],[h-.001,-1]]){e.id=50;let y=(b,g)=>1+(g<.45?(o.ring?.115:.05)*$n((o.ring?4:6)*b):0);if(a([f,c,v],()=>e.turned([f,c,v],[0,0,_],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Oe.iron,n?20:8,y)),n){let b=c-.118;a([f,b,v],()=>e.turned([f,b,v],[0,0,_],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Oe.iron,18,g=>1/Ed($n(g)/.62,bo(g)/1.25)*1)),a([f,b,v],()=>e.turned([f,b+.006,v+_*.0046],[0,0,_],[[0,.0058],[2e-4,0]],Oe.dark,10)),a([f,b,v],()=>e.net(1,1,(g,w)=>e.put([f+(g-.5)*(.004+.004*(1-w)),b-.013+w*.018,v+_*.0048],0,0,Oe.dark)))}if(e.id=50+Td,a([f,c,v+_*.019],()=>e.turned([f,c,v+_*.019],[0,0,_],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Oe.iron,n?12:6)),o.ring){let g=n?20:10,w=Array.from({length:g+1},(S,E)=>{let z=E/g*ql+Bo/2;return[f+.046*$n(z),c-.046+.006+.046*bo(z),v+_*(.03-.012*(1-bo(z)))]});a([f,c-.046,v+_*.03],()=>e.cord(w,S=>.0056+.0026*bo(Bo*S)**4,Oe.iron,n?6:4,null,[0,0,1]))}else{let b=n?15:6,g=Array.from({length:b+1},(w,S)=>{let E=S/b,z=Zs(0,E-.8)/.2;return[f-.15*qr(E/.8,1)-.013*bo(z*Bo*.9),c+.01*bo(E*Bo)-.005*E-.016*(1-$n(z*Bo*.9)),v+_*(.034+.01*bo(qr(1,E*2.2)*Bo/2))]});a([f-.07,c,v+_*.04],()=>e.cord(g,w=>w<.001||w>.999?4e-4:.0118-.0052*w+.0022*bo(Bo*qr(1,w/.8))**2,Oe.iron,n?8:5,w=>1+.16*$n(2*w),[0,0,1]))}}let u=h-.003,p=c+.064;if(i("a",[r-.315,r-.031],[p-.0085,p+.0085],[u-.0085,u],{r:n?.0022:0,id:60+Rd,kind:Oe.iron,rows:2}),e.id=61,n){a([r-.315,p,h],()=>e.turned([r-.305,p,h],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Oe.iron,12));let v=r-.165;a([v,p+.012,h-.008],()=>e.cord([[v,p-.024,h+.002],[v,p-.024,h-.012],[v,p-.016,h-.0185],[v,p+.032,h-.0185],[v,p+.04,h-.012],[v,p+.04,h+.002]],.0048,Oe.iron,6,null,[1,0,0]))}}function ix(e,t,n){let o=Gl[t.id],{W:r,solid:s,stock:a}=Ld(e,t),i=-nl,h=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Oe.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[h-.038,h+.034],[r-.0275,r-.024],[i-.036,i-.004],{r:.001,id:71,kind:Oe.iron,rows:1}),a("y",[h-.02,h-.009],[r-.04,r-.026],[i-.03,i-.003],{r:.002,id:71,kind:Oe.iron,rows:1}),s([r-.038,h,i-.016],()=>e.cord([[r-.036,h-.014,i-.016],[r-.043,h-.008,i-.016],[r-.046,h+.006,i-.016]],m=>.0045-.0015*m,Oe.iron,5,null,[0,0,1])));let d=sa[t.id];e.shift=m=>m,cf(e,d,t.side,n)}function Dd(e,t,n){let o=cs();t(o,e,!0);let r=o.index.length;t(o,e,!1);let s=o.geometry(),a=s.index.array,i=new ke(a.slice(0,r),1),h=new ke(a.slice(r),1);return s.setIndex(i),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:i,far:null,on:"near",fine:[{error:n,index:h}]}}}var lx=e=>Dd(e,sx,.006),cx=e=>Dd(e,ix,.006),fx=`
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
${ff}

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

`;function kd(e,t,n,o,r=null,s={}){let a=Gl[e.id],[i,h]=Ad(e),d=sa[e.id],m=(p,v,_,y)=>({value:new tt(p,v,_,y)}),l=new lo({name:n?"door "+e.id+" still":e.paint}),f={uDoorAt:m(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new ze(i,h)},uDoorLight:m(a.light.a,a.light.y,a.light.w,a.light.tall),uDoorHand:m(...a.hand,a.ring?1:0,a.ledge),uDoorStraps:{value:new ze(...a.straps)},uDoorPale:{value:new Y(...a.pale)},uDoorDeep:{value:new Y(...a.deep)},uDoorLamp:{value:new Y(d.x,d.y,d.z)},uDoorMoves:o,uDoorHome:{value:new Ee},uWindowSky:{value:null},uSkyShift:{value:0},uSkyNear:{value:0},...s};l.onBeforeCompile=p=>{r&&(r.updateWorldMatrix(!0,!1),f.uDoorHome.value.copy(r.matrixWorld).invert()),Object.assign(p.uniforms,f,{uWoodTile:nt}),p.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye, vDoorWorld;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+p.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${Td}.?0.:own<${Rd}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorWorld=(modelMatrix*vec4(transformed,1.)).xyz; vDoorEye=(cameraPosition-vDoorWorld)*mat3(modelMatrix);`),p.fragmentShader=vr+Lt+hs+ps+fx+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},l.customProgramCacheKey=()=>"the doors",t(l);let c=l.onBeforeCompile,u=l.customProgramCacheKey.bind(l);return l.onBeforeCompile=(p,v)=>{c(p,v),p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},l.customProgramCacheKey=()=>u()+"-doors",zr(l,.744,"(1.-smoothstep(.02,.20,uDoorMoves.x))"),l}function Hd(e,t,n,o,r){let s={value:new Y},a=lx(t),i=cx(t);e.geometry.dispose(),e.geometry=a.geometry,e.material=kd(t,n,!1,s,o,r);let h=new He(i.geometry,kd(t,n,!0,s,o,r));h.name="IQ_door_"+t.id;for(let[d,m]of[[e,a.lod],[h,i.lod]])Object.assign(d.userData,{lod:m,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:s.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=h,o.add(h),[e,h]}function Sa(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,d])=>d.isInterleavedBufferAttribute||d.isInstancedBufferAttribute||d.isGLBufferAttribute||!d.array||d.count!==n))return e;let o=t.map(([,d])=>({bytes:new Uint8Array(d.array.buffer,d.array.byteOffset,d.array.byteLength),size:d.itemSize*d.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),i=[],h=(d,m)=>{for(let{bytes:l,size:f}of o)for(let c=0,u=d*f,p=m*f;c<f;c++)if(l[u+c]!==l[p+c])return!1;return!0};for(let d=0;d<n;d++){let m=2166136261;for(let{bytes:f,size:c}of o)for(let u=d*c,p=u+c;u<p;u++)m=Math.imul(m^f[u],16777619);let l=(m^m>>>15)&s;for(;r[l]>=0&&!h(d,i[r[l]]);)l=l+1&s;r[l]<0&&(r[l]=i.length,i.push(d)),a[d]=r[l]}if(i.length>n*.9)return e;for(let[d,m]of t){let l=new m.array.constructor(i.length*m.itemSize);i.forEach((f,c)=>l.set(m.array.subarray(f*m.itemSize,(f+1)*m.itemSize),c*m.itemSize)),e.setAttribute(d,new ke(l,m.itemSize,m.normalized))}return e.setIndex(new ke(a,1)),e}function Ul(e,t){let n=new Xe;for(let[o,r]of Object.entries(e.attributes)){let s=r.itemSize,a=new r.array.constructor(t.length*3*s);t.forEach((i,h)=>a.set(r.array.subarray(i*s,(i+3)*s),h*3*s)),n.setAttribute(o,new ke(a,s,r.normalized))}return n}function Bd(e,t,n,o){let r=new He(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function Wd({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new Y;i(),r&&h(),Sa(e.geometry);function i(){let d=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),m=d.attributes.position,l=[],f=-1e9,c=1e9;for(let _=0;_<m.count;_+=3){if([0,1,2].every(g=>(a.fromBufferAttribute(m,_+g).applyMatrix4(s),hl.old(a.x,a.y,a.z))))continue;let y=0,b=0;for(let g=0;g<3;g++)a.fromBufferAttribute(m,_+g).applyMatrix4(s),y+=a.x/3,b+=a.z/3;if(!(y>1.3&&y<3.16&&b>.62&&b<1.56)){l.push(_);continue}for(let g=0;g<3;g++)a.fromBufferAttribute(m,_+g).applyMatrix4(e.matrixWorld),f=Math.max(f,a.y),c=Math.min(c,a.y)}if(f<=-1e8)return;e.geometry.dispose(),e.geometry=Ul(d,l),c-=.23;let u=f-c,p=Qu(n.w,u,n.d);p.applyMatrix4(new Ee().makeBasis(n.x,new Y(0,1,0),n.z).setPosition(n.at.x,c+u/2,n.at.z)),p.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();o(v),Zu(v),Bd(e,p,v,"IQ_door_step_stone")}function h(){let d=e.geometry.index?e.geometry.toNonIndexed():e.geometry,m=d.attributes.position,l=[],f=[];for(let v=0;v<m.count;v+=3){let _=0,y=0,b=0,g=1e9;for(let S=0;S<3;S++)a.fromBufferAttribute(m,v+S).applyMatrix4(s),_+=a.x/3,y+=a.y/3,b+=a.z/3,g=Math.min(g,a.y);(_>r.x[0]-.08&&_<r.x[1]+.08&&b>r.hinge[1]-.105&&b<r.hinge[1]+.035&&g>r.y[0]-.025&&y>r.y[0]+.01?f:l).push(v)}if(!f.length)return;let c=Ul(d,l),u=Ul(d,f);for(let v of[c,u])v.computeBoundingSphere(),v.computeBoundingBox();d!==e.geometry&&d.dispose(),e.geometry.dispose(),e.geometry=c;let p=e.material.clone();p.onBeforeCompile=e.material.onBeforeCompile,p.customProgramCacheKey=e.material.customProgramCacheKey,p.color.multiply(new Kt(...r.tint)),p.name=e.material.name+"_frame",Bd(e,u,p,"IQ_rear_door_frame"),Sa(u)}}function Pd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,s=[],a=new Int32Array(o.count);for(let b=0;b<o.count;b++){let g=[o.getX(b),o.getY(b),o.getZ(b)],w=g.map(S=>Math.round(S*1e4)).join();r.has(w)||(r.set(w,s.length),s.push(g)),a[b]=r.get(w)}let i=s.length,h=(b,g)=>b<g?b*i+g:g*i+b,d=new Map;for(let b=0;b<n.count;b+=3)for(let g=0;g<3;g++){let w=a[n.getX(b+g)],S=a[n.getX(b+(g+1)%3)];w!==S&&d.set(h(w,S),(d.get(h(w,S))||0)+1)}let m=[...d].filter(([,b])=>b===1).map(([b])=>[Math.floor(b/i),b%i]),l=[...new Set(m.flat())],f=new Map;for(let[b,g]of m){let w=s[b],S=s[g].map((x,M)=>x-w[M]),E=Math.hypot(...S);if(E<2*.004)continue;let z=[];for(let x of l){let M=[s[x][0]-w[0],s[x][1]-w[1],s[x][2]-w[2]],k=(M[0]*S[0]+M[1]*S[1]+M[2]*S[2])/E/E;k*E<.004||(1-k)*E<.004||Math.hypot(M[0]-k*S[0],M[1]-k*S[1],M[2]-k*S[2])<.001&&z.push(x)}z.length&&f.set(h(b,g),z)}if(!f.size)return 0;let c=[],u=[...a],p=[],v=b=>s[u[b]],_=b=>{for(let g=0;g<3;g++){let w=b[g],S=b[(g+1)%3],E=b[(g+2)%3],z=v(w),x=v(S),M=f.get(h(u[w],u[S]))||f.get(b.cut?.[g]);if(!M)continue;let k=x.map((L,P)=>L-z[P]),A=k[0]**2+k[1]**2+k[2]**2,H=L=>((s[L][0]-z[0])*k[0]+(s[L][1]-z[1])*k[1]+(s[L][2]-z[2])*k[2])/A,W=M.map(L=>[H(L),L]).filter(([L])=>L>1e-4&&L<1-1e-4).sort((L,P)=>L[0]-P[0]);if(!W.length)continue;let[R,B]=W[W.length>>1],D=o.count+c.length,N=b.cut?.[g]??h(u[w],u[S]);c.push([w,S,R]),u.push(B);let C=[w,D,E],T=[D,S,E];C.cut=[N,void 0,b.cut?.[(g+2)%3]],T.cut=[N,b.cut?.[(g+1)%3],void 0],_(C),_(T);return}p.push(b[0],b[1],b[2])};for(let b=0;b<n.count;b+=3)_([n.getX(b),n.getX(b+1),n.getX(b+2)]);let y=o.count+c.length;for(let[b,g]of Object.entries(e.attributes)){let w=g.itemSize,S=new t(new g.array.constructor(y*w),w,g.normalized);for(let E=0;E<o.count;E++)for(let z=0;z<w;z++)S.setComponent(E,z,g.getComponent(E,z));c.forEach(([E,z,x],M)=>{let k=o.count+M;for(let A=0;A<w;A++)S.setComponent(k,A,b==="position"?s[u[k]][A]:S.getComponent(E,A)*(1-x)+S.getComponent(z,A)*x)}),e.setAttribute(b,S)}return e.setIndex(new t(new(y>65535?Uint32Array:Uint16Array)(p),1)),c.length}function Nd(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(m,l)=>l),s=m=>{for(;r[m]!==m;)m=r[m]=r[r[m]];return m};for(let m=0;m<n.count;m++){let l=[n.getX(m),n.getY(m),n.getZ(m)].map(f=>Math.round(f*1e3)).join();o.has(l)?r[s(m)]=s(o.get(l)):o.set(l,m)}for(let m=0;m<t.count;m+=3){let l=s(t.getX(m));r[s(t.getX(m+1))]=l,r[s(t.getX(m+2))]=l}let a=new Map;for(let m=0;m<t.count;m+=3){let l=s(t.getX(m)),f=a.get(l)||a.set(l,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(l);f.n++;for(let c=0;c<3;c++){let u=t.getX(m+c);[n.getX(u),n.getY(u),n.getZ(u)].forEach((p,v)=>{f.lo[v]=Math.min(f.lo[v],p),f.hi[v]=Math.max(f.hi[v],p)})}}let i=m=>{let l=a.get(m),[f,c,u]=l.hi.map((p,v)=>p-l.lo[v]);return l.n<=24&&f<.4&&u<.4&&f>.1&&u>.1&&c>4},h=[];for(let m=0;m<t.count;m+=3)i(s(t.getX(m)))||h.push(t.getX(m),t.getX(m+1),t.getX(m+2));let d=(t.count-h.length)/3;return d&&e.setIndex(new t.constructor(new t.array.constructor(h),1)),d}var Od={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Vl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Js={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var jn={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var se={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var ei=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Cd=[],Fd=e=>{Cd.push(e)},Id=!1,qd=()=>{Id=!0},xt=e=>{for(let t of Cd)t(e);ei&&!Id&&window.parent.postMessage({isola:"v1",...e},location.origin)},vx={opening:!1};function Gd(e,t,n){return new Promise(o=>{let r=null,s=!1,a=()=>{clearTimeout(i),removeEventListener("message",h),o(r)},i=setTimeout(()=>{s||a()},2500);function h(d){d.origin!==location.origin||!d.data||(d.data.isola==="ack"?(s=!0,vx.opening=!!d.data.opening):d.data.isola==="go"&&(d.data.world instanceof Blob&&(r=d.data.world),a()))}addEventListener("message",h),xt({type:"hello",glb:e,build:t,bytes:n})})}var jl="isola-back",xx=10*6e4,Ud=()=>{try{return globalThis.sessionStorage}catch{return null}},$l=e=>Math.round(e*1e4)/1e4,ti=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite);function Vd(e,t=Ud(),n=Date.now()){if(!ti(e?.eye,3)||!ti([e.yaw,e.pitch],2))return!1;try{return t.setItem(jl,JSON.stringify({...e,eye:e.eye.map($l),yaw:$l(e.yaw),pitch:$l(e.pitch),t:n})),!0}catch{return!1}}function $d(e=Ud(),t=Date.now()){let n=null;try{n=JSON.parse(e.getItem(jl)),e.removeItem(jl)}catch{return null}return n&&ti(n.eye,3)&&ti([n.yaw,n.pitch],2)&&t-n.t>=0&&t-n.t<xx?{eye:n.eye,yaw:n.yaw,pitch:n.pitch,hour:Number.isFinite(n.hour)?n.hour:0,inside:!!n.inside,bench:!!n.bench}:null}function jd({camera:e,fly:t,free:n}){let o=null;return{step(){if(!n())return;let r=e.position;o||={eye:[0,0,0]},o.eye[0]=r.x,o.eye[1]=r.y,o.eye[2]=r.z,o.yaw=t.yaw,o.pitch=t.pitch,o.inside=!!globalThis.HOUSE_WALK?.within},get last(){return o}}}async function Kd(e,{lookat:t,house:n,hours:o,stall:r=60,second:s=1e3}){let a=!1,i,h,d=async()=>{if(e.inside&&(await n.load(),a||n.state!=="ready"))return!1;let[l,f,c]=e.eye,u=Math.cos(e.pitch);if(t(l,f,c,l-Math.sin(e.yaw)*u,f+Math.sin(e.pitch),c-Math.cos(e.yaw)*u),e.hour){let p=await o();if(a)return!0;p?.set(e.hour)}return!0},m=new Promise(l=>{i=Ms(r,()=>l(!1),s);let f=-1;h=setInterval(()=>{n.progress!==f&&(f=n.progress,i.heard())},s/4)});try{return await Promise.race([d(),m])}catch(l){return console.warn("not back where one was",l),!1}finally{a=!0,clearInterval(h),i.end()}}function Xd(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new Y),s=new Uint8Array(32),a=new Y,i=new ke(new Float32Array(o.count*3),3);for(let u=0;u<o.count;u++){let p=Math.round(31*o.getX(u));if(p<0||p>31)return null;o.getY(u)<.99&&(r[p].add(a.fromBufferAttribute(n,u).applyMatrix4(e.matrixWorld)),s[p]++)}if(s.some(u=>u!==8))return null;let h=new Y(.006,0,.06),d=new Float32Array(32),m=new Y,l=0,f=0,c=0;for(let u=0;u<r.length;u++){let p=Math.max(0,(u-2)/29),v=4*p*(1-p);r[u].multiplyScalar(1/s[u]).addScaledVector(h,io.smoothstep(p,.9,1)),u&&(a.subVectors(r[u],r[u-1]),d[u]=d[u-1]+a.length(),a.normalize(),m.addScaledVector(a,p-f),l+=a.y*(v-c)),f=p,c=v}if(Math.abs(l)<.01)return null;for(let u=0;u<o.count;u++){let p=Math.round(31*o.getX(u));i.setXYZ(u,Math.max(0,(p-2)/29),d[p],o.getY(u))}return t.setAttribute("cord",i),{eye:r[2],sag:m.divideScalar(l),tie:h}}var Yd=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Qd=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var Zd="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Lt.includes(Zd))throw new Error("shore-wood: the read in wood-brush.js has changed");var Jd=Lt.replace(Zd,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:Kn,cos:oi,PI:Ma,abs:co,min:dt,max:Ye,hypot:_a,floor:Xl,sign:gx}=Math,Ge=(e,t,n)=>new Y(e,t,n),em={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},yx=1,wx=2,tm=3,bx=4,om=5,Sx=6,nm=7,rm=8,am=9,sm=10,Mx=11,_x=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Ex={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Gr=e=>e<=0?0:e>=12?13:e+.5,zx=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],im=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),za=(e,t)=>{if(e<0){let o=za(0,t),r=za(1,t);return o.map((s,a)=>2*s-r[a])}if(e>12){let o=za(12,t),r=za(11,t);return o.map((s,a)=>2*s-r[a])}if(e===0||e===12){let o=Ex[e?1:-1][t];return[o[0],.0175,o[1]]}let n=_x[co(e-6)][t];return[zx[e],n[0],n[1]]},kx=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>za(o-1,t))),So=(e,t)=>{let n=dt(12.99999,Ye(0,t*13)),o=dt(11,Ye(0,n<1.5?0:Xl(n-.5))),r=Gr(o),s=Gr(o+1),a=s-r,i=(n-r)/a,h=kx[e],d=(m,l)=>{let f=m?Gr(m)-Gr(m-1):1.5,c=m<12?Gr(m+1)-Gr(m):1.5,u=(h[m+1][l]-h[m][l])/f,p=(h[m+2][l]-h[m+1][l])/c;return(u*c+p*f)/(f+c)};return[0,1,2].map(m=>{let l=h[o+1][m],f=h[o+2][m],c=d(o,m)*a,u=d(o+1,m)*a,p=i*i,v=p*i;return(2*v-3*p+1)*l+(v-2*p+i)*c+(3*p-2*v)*f+(v-p)*u})},Tx=(e,t)=>e<0?So(0,t).map((n,o)=>2*n-So(1,t)[o]):e>6?So(6,t).map((n,o)=>2*n-So(5,t)[o]):So(e,t),sn=(e,t)=>{let n=dt(5,Xl(t)),o=t-n,r=[-1,0,1,2].map(s=>Tx(n+s,e));return[0,1,2].map(s=>im(r[0][s],r[1][s],r[2][s],r[3][s],o))},ka=(e,t)=>{let o=sn(Ye(0,e-.004),t),r=sn(dt(1,e+.004),t),s=sn(e,Ye(0,t-.05)),a=sn(e,dt(6,t+.05)),i=Ge(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return Ge(a[0]-s[0],a[2]-s[2],a[1]-s[1]).cross(i).normalize().multiplyScalar(-1)},Kl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;So(4,r)[0]<e?t=r:n=r}return(t+n)/2},Xn=.027,ni=(e,t,n=Xn)=>{let o=sn(e,t),r=ka(e,t);return Ge(o[0]-r.x*n,o[2]-r.y*n,Ye(.004,o[1]-r.z*n))},Ea=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;So(6,r)[0]<e?t=r:n=r}return So(6,(t+n)/2)},mt={x:.48,w:.05,y:.058,t:.0175},lm=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],cm=mt.y+mt.t+.018;function fm(e=!1){let{put:t,index:n,mesh:o}=gr(Ge(1,1,1),e,900),[r,s]=em.c,[a,i]=em.axis,h=(y,b)=>b?Ge(y.x*a-y.z*i,y.y,y.x*i+y.z*a):Ge(r+y.x*a-y.z*i,.02+y.y,s+y.x*i+y.z*a),d=(y,b,g,w,S)=>S?n.push(y,g,b,y,w,g):n.push(y,b,g,y,g,w),m=(y,b)=>y*20+b,l=(y,b,g=0)=>{let w=Ye(0,dt(1,(Ea(Ye(-1.2,dt(1.2,y)))[2]-b)/.2)),S=b<mt.y-.01?.3*Ye(0,1-Ye(0,co(co(y)-mt.x)-mt.w)/.07):0,E=.26*Ye(0,dt(1,(co(y)-.8)/.25));return Ye(.25,1-.38*w-S-E*(.4+.6*w))},f=e?26:46,c=.0062;for(let y of[1,-1])for(let b=0;b<6;b++)for(let g of[0,1]){let w=e?[0,.5,1]:[0,.33,.67,1],S=[],E=g?[...w.map(z=>[z,-Xn-c*.8*(1-z),0]),[1,-Xn-c*.8,1]]:[[0,-.001,1],[0,c-.0014,1],...w.map(z=>[z+(z?0:.02),c*(1-z),0])];for(let[z,x,M]of E){let k=[];for(let A=0;A<=f;A++){let H=A/f,W=H,R=dt(6,b+z),B=sn(W,R),D=ka(W,R),N=dt(1,dt(W,1-W)*14),C=g?x:x*N,T=Ge(B[0]+D.x*C,B[2]+D.y*C,Ye(g?.003:0,B[1]+D.z*C)),L=Ge(0,1,0).addScaledVector(D,-D.y).normalize(),P=g?M?L.clone():D.clone().multiplyScalar(-1):M?L.clone().multiplyScalar(-1).addScaledVector(D,.35):D.clone();P.normalize(),T.z*=y,P.z*=y;let q=B[0],V=(z-.5)*2,j=_a(...So(b+1,W).map(($,ee)=>$-So(b,W)[ee]))/2;k.push(t(h(T),h(P,1),[q,V*j,M?1:0,m(g?wx:yx,b+(y<0?6:0))],[j,1,1.2,g?l(q,B[2])*(M?.62:1):M?.5:1]))}S.push(k)}for(let z=0;z+1<S.length;z++){if(!g&&z===1)continue;let x=g&&z===S.length-2?y>0:y>0!=!!g;for(let M=0;M<f;M++)d(S[z][M],S[z+1][M],S[z+1][M+1],S[z][M+1],x)}}function u(y,b,g,w,S,{r:E=.004,caps:z=[1,1],shade:x=()=>1,h:M=null}={}){let k=e?1:2,A=4*(k+1),H=[],W=[];for(let T=0;T<=b;T++)W.push(g(T/b));let R=0,B=W.map(([T,L],P)=>{let q=W[Ye(0,P-1)][0],V=W[dt(b,P+1)][0],j=V.clone().sub(q).normalize(),$=L.clone().addScaledVector(j,-L.dot(j)).normalize();return[T,j,$,j.clone().cross($)]}),D=W.reduce((T,L,P)=>T+(P?L[0].distanceTo(W[P-1][0]):0),0),N=(T,L)=>{let[P,q,V,j]=B[T],[$,ee]=M?M(T/b):[w,S],oe=[],J=dt(E,$*.8,ee*.8),Q=L?J*.45:0;for(let ae=0;ae<4;ae++)for(let ce=0;ce<=k;ce++){let re=(ae+ce/k)*Ma/2,me=[1,-1,-1,1][ae],Z=[1,1,-1,-1][ae],te=oi(re),G=Kn(re),I=me*($-J-Q)+te*J,U=Z*(ee-J-Q)+G*J,fe=P.clone().addScaledVector(V,I).addScaledVector(j,U),he=V.clone().multiplyScalar(te).addScaledVector(j,G).addScaledVector(q,L*.8).normalize();oe.push(t(h(fe),h(he,1),[R-D/2,I,U,y],[$,ee,D/2,x(fe,he)]))}return oe},C=dt(.0035,D/b*.3);for(let T=0;T<=b;T++)if(T&&(R+=W[T][0].distanceTo(W[T-1][0])),T===0&&z[0])H.push(N(0,-1)),B[0][0]=B[0][0].clone().addScaledVector(B[0][1],C),H.push(N(0,0));else if(T===b&&z[1]){let L=B[b][0].clone();B[b][0]=L.clone().addScaledVector(B[b][1],-C),H.push(N(b,0)),B[b][0]=L,H.push(N(b,1))}else H.push(N(T,0));for(let T=0;T+1<H.length;T++)for(let L=0;L<A;L++)d(H[T][L],H[T][(L+1)%A],H[T+1][(L+1)%A],H[T+1][L]);for(let T of[0,1])if(z[T]){let L=H[T?H.length-1:0],[P,q]=B[T?b:0],V=q.clone().multiplyScalar(T?1:-1),j=t(h(P),h(V,1),[(T?1:-1)*D/2,0,0,y],[w,S,D/2,x(P,V)]);for(let $=0;$<A;$++)T?n.push(j,L[$],L[($+1)%A]):n.push(j,L[($+1)%A],L[$])}}let p=Ge(0,0,1),v=Ge(0,1,0);{let y=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],b=y.length-1,g=E=>{let z=dt(b-1e-6,E*b),x=Xl(z),M=z-x,k=H=>y[Ye(0,dt(b,H))];return[0,1].map(H=>im(k(x-1)[H],k(x)[H],k(x+1)[H],k(x+2)[H],M))},w=E=>.026+.012*Ye(0,dt(1,(co(E)-.8)/.3)),S=E=>{let z=g(Ye(0,E-.01)),x=g(dt(1,E+.01)),M=_a(x[0]-z[0],x[1]-z[1]);return[-(x[1]-z[1])/M,(x[0]-z[0])/M]};u(m(nm,0),e?40:70,E=>{let z=g(E),x=S(E),M=w(z[0]);return[Ge(z[0]+x[0]*M,z[1]+x[1]*M,0),p]},.0175,.03,{r:.006,h:E=>[.0175+.002*Ye(0,co(E-.5)*2-.93)/.07,w(g(E)[0])]});for(let E of[1,-1])u(m(nm,E>0?1:2),9,z=>{let x=E>0?1:0,M=z*5.9+.05,k=sn(x,M);return[Ge(k[0]-E*(.04-.006*z),k[2]+.012*(1-z),0),p]},.023,.016,{r:.004,shade:z=>l(z.x,z.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((y,b)=>{let g=Kl(y);u(m(tm,b),e?18:30,w=>{let S=w*2-1,E=co(S)*5.88,z=ni(g,E,Xn+.0085);if(E<.9){let x=ni(g,.9,Xn+.0085);z.y=Ye(z.y,x.y)}return z.z*=gx(S)||1,co(S)<.02&&(z.z=0),[z,Ge(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:w=>l(w.x,w.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([y,b],g)=>{let w=S=>-.0585+.078*S*S+.002*Kn(g*2.1);u(m(bx,g),e?6:12,S=>{let E=(S*2-1)*b;return[Ge(E+.008*Kn(g*3),w(E),y*(1-.1*(E/b)**2)),p]},.048,.0065,{r:.0035,shade:(S,E)=>l(S.x,S.y+.03)*(E.y<-.3?.5:1)*(1-.22*Ye(0,(co(S.z)-.2)/.06))})});for(let y of[1,-1])u(m(tm,y>0?10:11),e?10:18,b=>{let g=(b*2-1)*.74,w=Kl(g),S=3,E=6;for(let x=0;x<18;x++){let M=(S+E)/2;sn(w,M)[2]<.029?S=M:E=M}let z=ni(w,S,Xn+.021);return z.y=.029,z.z*=y,[z,v]},.0125,.0065,{r:.003,shade:b=>l(b.x,b.y)});for(let y of[1,-1]){let b=Kl(y*mt.x),g=4,w=6;for(let E=0;E<18;E++){let z=(g+w)/2;sn(b,z)[2]<mt.y?g=z:w=z}let S=ni(b,g,Xn+.004).z;u(m(rm,y>0?1:0),12,E=>[Ge(y*mt.x,mt.y+.003*oi((E-.5)*Ma),(E*2-1)*S),Ge(1,0,0)],mt.w,mt.t,{r:.006,shade:(E,z)=>(z.y<-.3?.42:1)*(1-.34*Ye(0,(co(E.z)-.28)/.13))});for(let E of[1,-1]){let z=Ea(y*mt.x);u(m(rm,2+(y>0?2:0)+(E>0?1:0)),6,x=>{let M=x*Ma/2,k=z[2]-mt.y-.012;return[Ge(y*mt.x,mt.y+mt.t+.004+k*(1-oi(M))*.92,E*(S-.004-.07*(1-Kn(M))+.01*x)),Ge(1,0,0)]},.0095,.009,{r:.003,h:x=>[.0095,.007+.009*Kn(x*Ma)],shade:()=>.86})}}for(let y of[1,-1]){let b=(g,w,S)=>{let E=g,z=So(6,E),x=ka(E,5.9),M=_a(x.x,x.z)||1,k=Ge(x.x/M,0,x.z/M);return Ge(z[0]+k.x*w,z[2]+S,Ye(.012,z[1]+k.z*w)*y)};u(m(om,y>0?0:1),e?30:54,g=>{let w=ka(g,5.9),S=_a(w.x,w.z)||1;return[b(g,-.0145,.0275),Ge(w.x/S,.12,y*w.z/S)]},.0295,.0265,{r:.007,shade:(g,w)=>{let S=w.z*y<-.3;return w.y<-.4?.5:S?.74:1}}),u(m(Sx,y>0?0:1),e?30:54,g=>{let w=ka(g,5.8),S=_a(w.x,w.z)||1;return[b(g,.0065,-.0165),Ge(0,1,0).addScaledVector(Ge(w.x/S,0,y*w.z/S),-.12)]},.0125,.0085,{r:.006,shade:(g,w)=>w.y<-.4?.72:1})}for(let[y,b,g]of[[1,.945,1.225],[-1,.93,1.262]]){let w=e?5:9,S=e?4:8,E=M=>Ye(.003,Ea(y*M)[1]-.03),z=(M,k)=>Ea(y*M)[2]+.03+.008*(1-k*k),x=[];for(let M=0;M<=w;M++){let k=b+(g-b)*M/w,A=[];for(let H=0;H<=S;H++){let W=H/S*2-1,R=M===0?.035*(1-W*W):.035*(1-W*W)*(1-M/w)**2;A.push(t(h(Ge(y*(k+R),z(k,W),W*E(k))),h(Ge(0,1,.06*W).normalize(),1),[y*(k+R),W*E(k),0,m(am,y>0?0:1)],[E(k),1,1.3,1-.3*Ye(0,co(W)-.72)/.28]))}x.push(A)}for(let M=0;M<w;M++)for(let k=0;k<S;k++)d(x[M][k],x[M][k+1],x[M+1][k+1],x[M+1][k],y<0);u(m(am,y>0?2:3),e?6:12,M=>{let k=M*2-1;return[Ge(y*(b+.035*(1-k*k)),z(b,k)-.01,k*(E(b)+.006)),v]},.0125,.007,{r:.004,shade:(M,k)=>k.y<-.3?.5:.95})}for(let y of[1,-1]){let g=Ea(.15),w=g[2]+.054,S=y*(g[1]-.016);u(m(om,y>0?2:3),4,z=>[Ge(.15+(z-.5)*.17,w+.0045,S),p],.023,.0085,{r:.005});let E=z=>{let x=(z-.5)*1.36*Ma;return Ge(.15+.024*Kn(x)*(1+.1*co(z-.5)*2),w+.052-.03*oi(x),S)};u(m(sm,0),e?9:16,z=>[E(z),p],.0052,.0046,{r:.0044}),u(m(sm,1),2,z=>[Ge(.15,w+.008+.016*z,S),p],.0064,.0064,{r:.006})}return lm.forEach(([y,b,g,w],S)=>u(m(Mx,S),e?9:22,E=>[Ge(y+(g-y)*E,cm+.002*Kn(E*3.1),b+(w-b)*E),p],.015,.015,{r:.0145,shade:(E,z)=>z.y<-.5?.55:1,h:E=>{let z=Ye(0,dt(1,(E-.7)/.13)),x=z*z*(3-2*z),M=Ye(0,(E-.965)/.035);return[(.0125+.0025*dt(1,E/.08))*(1-x)+.05*x*(1-.22*M*M),.015*(1-x)+.0052*x]}})),o()}var an=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},Rx=[.17,-.92],um=Jd+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${Rx.map(an)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${an(mt.y+mt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${an(mt.w)}-abs(abs(q.x)-${an(mt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${an(cm)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${lm.map(([e,t,n,o])=>`{ float f=(q.x-(${an(e)}))/${an(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${an(t)})-(${an(o-t)})*f)); }`).join(`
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
`;var $e={c:{value:new Y(0,.02,0)},axis:{value:new ze(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function dm(e,t={value:.02}){$e.level=t,e.then(n=>{$e.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let s of n.polygon)for(let a of n.polygon){let i=a[0]-s[0],h=a[1]-s[1],d=i*i+h*h;d>o&&(o=d,r=[i,h])}$e.axis.value.set(r[0],r[1]).normalize(),$e.ready=!0}).catch(()=>{})}var Ur=e=>2*Math.PI/e;function mm(e,t=$e.level.value){$e.heave.value=t-.02+.02*Math.sin(e*Ur(4.3))+.008*Math.sin(e*Ur(3.1)+1.3),$e.roll.value=.021*Math.sin(e*Ur(4.7)+.7)+.009*Math.sin(e*Ur(3.3)),$e.pitch.value=.012*Math.sin(e*Ur(3.9)+2)+.005*Math.sin(e*Ur(5)+.4)}function hm(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&Xd(t),r={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=a=>{s&&s.call(e,a),Object.assign(a.uniforms,{uBoatC:$e.c,uBoatAxis:$e.axis,uBoatHeave:$e.heave,uBoatRoll:$e.roll,uBoatPitch:$e.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(a.uniforms,{uBoatSea:$e.level,uWoodTile:nt,uBoatLow:Do,uBoatNone:Xt});let i=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";a.vertexShader=i+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?Yd:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=i+(n?"":yr+um)+a.fragmentShader.replace("#include <opaque_fragment>",(o?Qd:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:ln,cos:ri,PI:Ax,abs:ai,min:Lx,max:Dx}=Math,Wo=(e,t,n)=>new Y(e,t,n),Yl=Ax*2,Qt={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Po={t:.335,w:.083,y:[.118,.283]},Pt={t:.372,w:.078,y:[.34,.418]},No={r:.086,top:.876,foot:-1.25},Oo={r:.097,top:.868,tie:.735},Ql={s:.092,t:.052,foot:-1.15},no={s:.128,w:.04,y:[.04,.116],t:.7},Tn={s:-2.894,w:.146,t:.392,top:.186},vm=200,Zl=150,Jl=100,Hx=()=>{let e=[],[t,n]=Qt.s,o=29,r=t,s=Array.from({length:o},(h,d)=>.15+.062*Sn(d+3)),a=Array.from({length:o-1},(h,d)=>.007+.01*Sn(d+71)),i=(n-t-a.reduce((h,d)=>h+d,0))/s.reduce((h,d)=>h+d,0);return s.forEach((h,d)=>{e.push({s:r+h*i/2,w:h*i/2,k:d}),r+=h*i+(a[d]||0)}),e};function xm(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:s}=gr(Wo(1,1,1),e,vm),[a,i]=st.centre,[h,d]=st.axis,m=Wo(h,0,d),l=Wo(-d,0,h),f=Wo(0,1,0),c=(b,g,w)=>Wo(a+h*b-d*g,w,i+d*b+h*g),u=1;for(let b of[-1,1])t(u++,c(Qt.s[0]+.035,b*Po.t,(Po.y[0]+Po.y[1])/2),c(Qt.s[1]-.04,b*Po.t,(Po.y[0]+Po.y[1])/2),f,(Po.y[1]-Po.y[0])/2,Po.w,{rows:14,r:.012,dark:(g,w)=>g>.02?.62:w*b>0?.8:.92});u=10;for(let{s:b,w:g,k:w}of Hx()){let S=x=>Sn(w*7+x)-.5,E=Qt.top-Qt.thick/2+.004*S(1),z=Qt.t;t(u++,c(b+.006*S(2),-z+.02*S(3),E+.003*S(4)),c(b-.006*S(2),z+.02*S(5),E-.003*S(4)),m,g,Qt.thick/2,{rows:9,r:.009,dark:(x,M,k,A)=>ai(k)>z-.014?.5:(ai(A)>.5?.5:1)*(M>0?.55:1)})}u=50;for(let b of[-1,1]){let g=b<0?.42:-.36,w=(Pt.y[0]+Pt.y[1])/2;for(let[S,E]of[[Qt.s[0]-.012,g-.004],[g+.004,Qt.s[1]+.012]]){let z=Sn(u*3)-.5;t(u++,c(S,b*Pt.t+.006*z,w),c(E,b*Pt.t-.006*z,w+.003*z),l,Pt.w,(Pt.y[1]-Pt.y[0])/2,{rows:16,r:.013,dark:(M,k)=>k>.01?.66:1});let x=Math.round((E-S)/.85);for(let M=0;M<x;M++)n(c(S+(E-S)*(M+.5)/x+.05*(Sn(u*5+M)-.5),b*Pt.t,Pt.y[1]-6e-4),f,u*9+M-450)}}u=60;for(let b of[-1,1])for(let g of[-1,1])t(u++,c(b*st.end[0],g*st.end[1],Ql.foot),c(b*st.end[0],g*st.end[1],Po.y[0]+.004),m,Ql.s,Ql.t,{rows:6,r:.012,dark:(w,S,E)=>E>.52?.62:1});for(let b of[-1,1])t(u++,c(b*no.s,-no.t-.012*b,(no.y[0]+no.y[1])/2),c(b*no.s,no.t-.01*b,(no.y[0]+no.y[1])/2),m,no.w,(no.y[1]-no.y[0])/2,{rows:9,r:.01,dark:(g,w,S)=>ai(S)<.44?.52:1});let p=60;for(let b of[-1,1])for(let g of[-1,1])n(c(b*(no.s+no.w-4e-4),g*st.middle,.078),m.clone().multiplyScalar(b),p++);u=66,t(u++,c(Qt.s[0]+.023,-.417,.112),c(Qt.s[0]+.023,.417,.112),f,.171,.02,{rows:4,r:.006,dark:b=>b>.15?.5:b<-.02?.7:.88}),t(u++,c(Tn.s,-Tn.t,Tn.top-.12),c(Tn.s-.008,Tn.t-.012,Tn.top-.124),m,Tn.w,.12,{rows:4,r:.017,wear:1.4,dark:(b,g)=>b>Tn.w-.03?.56:g>.02?.74:1}),u=Jl;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((b,g)=>t(u++,c(0,b*st.middle,No.foot),c(v[g][0],b*st.middle+v[g][1],No.top-.02*g),m,No.r,No.r,{round:!0,taper:.045,rows:14,r:.014,dark:(w,S,E)=>{let z=(No.foot+No.top)/2+E;return z<.42&&z>.1&&S*b<0?.74:1}}));let[_,y]=st.mooring;t(u++,c(_,y,No.foot),c(_-.004,y+.006,Oo.top),m,Oo.r,Oo.r,{round:!0,taper:.03,rows:14,r:.016,dark:(b,g,w)=>{let S=(No.foot+Oo.top)/2+w;return ai(S-Oo.tie+.03)<.075?.66:1}});{let g=e?40:76,w=e?5:8,S=Oo.r*.985+.0135*.82,E=2.62,z=Math.atan2(.48-y,2.645-_),x=[],M=0,k=null,A=null;for(let R=0;R<=g;R++){let B=R/g,D=z-B*E*Yl,N=Wo(_+ri(D)*(S+.004*ln(B*40)),y+ln(D)*(S+.004*ln(B*40)),Oo.tie-.003-B*E*.0135*1.92+.004*ln(D*2+1));x.push(N)}{let R=x[g],B=z-E*Yl,D=Wo(ri(B),ln(B),0),N=Wo(ln(B),-ri(B),0);for(let C=1;C<=10;C++){let T=C/10;x.push(R.clone().addScaledVector(D,.016*ln(T*2.4)).addScaledVector(N,.04*ln(T*1.6)).add(Wo(0,0,-.19*T*(.45+.55*T))))}}let H=[];x.forEach((R,B)=>{let D=c(R.x,R.y,R.z),N=x[Lx(B+1,x.length-1)],C=x[Dx(B-1,0)],T=c(N.x,N.y,N.z).sub(c(C.x,C.y,C.z)).normalize(),L=Wo(0,0,0);A=(A||f.clone()).addScaledVector(T,-(A||f).dot(T)).normalize(),L.crossVectors(T,A),k&&(M+=D.distanceTo(k)),k=D;let P=B===x.length-1,q=B>x.length-3?1.22:1;for(let V=0;V<w;V++){let j=V/w*Yl,$=A.clone().multiplyScalar(ri(j)).addScaledVector(L,ln(j));H.push(o(D.clone().addScaledVector($,.0135*(P?.55:q)),$,[M,j,0,Zl],[.0135,.0135,1,B<g?.86:1]))}});for(let R=0;R+1<x.length;R++)for(let B=0;B<w;B++){let D=H[R*w+B],N=H[R*w+(B+1)%w],C=H[(R+1)*w+B],T=H[(R+1)*w+(B+1)%w];r.push(D,N,C,N,T,C)}let W=(x.length-1)*w;for(let R=1;R+1<w;R++)r.push(H[W],H[W+R+1],H[W+R])}return s()}var pm=[.04,-.92],Bx=`
uniform sampler2D uWoodTile; uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${pm[0]},${pm[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Pt.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Pt.t-Pt.w).toFixed(4)}+lean.y*up),${(Pt.t-Pt.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${st.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(No.top-.02).toFixed(3)}-y)); if(q.y<${st.middle}) in_=max(in_,${No.r}-length(a-lean*t));
  a=q-vec2(${st.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${Oo.top.toFixed(3)}-y)); if(q.y<${st.mooring[1]}) in_=max(in_,${Oo.r}+.012*step(abs(t-${(Oo.tie-Qt.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${vm-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${Zl-.5}&&id<${Zl+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${Jl-.5}&&id<${Jl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0004,.0014,endd),turnA=atan(o.z,o.y);
  float arris=round_?endd:min(max(h.x-abs(o.y),h.y-abs(o.z)),max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));

  float s=round_?(abs(turnA)+.42*sin(turnA))*h.x+id*.7:o.y+o.z*1.37+id*.37;
  float slow=bnNoise(vec2(o.x*1.9+id*5.,s*9.)),rag=bnNoise(vec2(o.x*23.+id,s*70.)),coarse=bnNoise(vec2(o.x*2.3+id*5.,s*31.));


  vec3 tan_=vec3(.440,.300,.166),silver=vec3(.385,.345,.275),c=mix(tan_,silver,own.y>.62?.80:own.y>.30?.46:.14)*(plank?(own.x>.66?.98:own.x>.33?.80:.64):round_?.78:.90);
  vec4 t=textureLod(uWoodTile,vec2(o.x/(round_?8.:3.2),s/(round_?.80:1.05))+id*vec2(.371,.617),log2(max(1.,px*.62*float(textureSize(uWoodTile,0).x)))); float w_=clamp(24.*px,.012,.5),flat_=smoothstep(.18,.5,w_);
  float deep_=mix(smoothstep(.47-w_,.47+w_,t.g+.10*(t.a-.5)*fine),.38,flat_),pale_=mix(smoothstep(.50-w_,.50+w_,t.b+.10*(t.a-.5)*fine),.22,flat_);
  c*=mix(vec3(1.),vec3(.64,.57,.55),deep_*(1.-end)); c=mix(c,c*vec3(1.34,1.30,1.22),pale_*(1.-deep_)*(1.-end));

  float late=round_?1.-smoothstep(.27,.30+4.*soft,bnNoise(vec2(o.x*1.3+id,s*22.))):0.; c*=1.-.30*late*(1.-end)*fine;

  float lane=s*19.+.5*bnNoise(vec2(o.x*2.9,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),mid=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.30*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-mid));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/19.,w=.0024*gone; c*=1.-.74*step(.80,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0004+px*.7,slit))/(1.+px*140.);


  float split=1.-smoothstep(.0012,.0036,px);
  if(end>.01){ vec2 heart=round_?h.xy*(own-.5)*.35:h.xy*vec2((own.x-.5)*2.,own.y>.5?1.4+own.x:-1.4-own.x),q=o.yz-heart-.010*vec2(bnNoise(o.yz*21.+id)-.5,bnNoise(o.zy*19.+id+4.)-.5);
    float r=length(q),space=.0095+.0045*own.y,turn=r/space+1.9*bnNoise(vec2(r*38.,id*3.))+.5*bnNoise(o.yz*26.+id),wt=max(.06,1.2*fwidth(turn)),ring=smoothstep(.62-wt,.62+wt,fract(turn))*(1.-smoothstep(.93,1.,fract(turn))); ring=mix(ring,.3,smoothstep(.25,.6,fwidth(turn)));
    vec3 e=mix(tan_,silver,.55+.3*own.y)*(plank?.70:round_?1.02:.92)*(1.-.30*ring*smoothstep(.22,.50,bnNoise(o.yz*vec2(31.,37.)+id*2.)))*(.90+.22*bnNoise(o.yz*vec2(90.,110.)+id));
    float a=atan(q.y,q.x); for(int k=0;k<(round_?6:2);k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=(round_?.0026:.0014)*smoothstep(.0,.06,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-(round_?.72:.52*split)*(1.-smoothstep(open_,open_+.0005+px*.7,off))*step(.30,bnNoise(vec2(r*15.,f*9.+id))); }
    c=mix(c,e,end); }

  if(!round_){ vec2 kc=vec2(floor(o.x*1.7+id*3.3),0.),kd=vec2(o.x-(kc.x+.5-id*3.3+.5*(bnHash(kc+id)-.5))/1.7,o.y-(bnHash(kc+id+4.)-.5)*1.5*h.x); float kr=length(kd*vec2(.72,1.))*(1.+.16*(rag-.5)),big=.008+.010*bnHash(kc+id+9.),has2=step(.66,bnHash(kc+id+2.))*(1.-end)*step(abs(o.z),h.y+.01)*step(h.y-.012,abs(o.z));
    c=mix(c,vec3(.170,.096,.050)*(.8+.5*step(.5,fract(kr*330.))*near),has2*(1.-smoothstep(big-soft,big+soft,kr))*.72); c*=1.-.26*has2*step(big,kr)*(1.-smoothstep(big*1.5-soft,big*1.5+soft,kr)); }

  if(!round_){ float wide=.0030+.0085*slow, found=bnNoise(vec2(o.x*3.1+id,o.y*6.+o.z*5.+id)); c=mix(c,mix(vec3(.620,.470,.290),vec3(.560,.500,.390),own.y),(1.-smoothstep(wide-soft,wide+soft,arris))*smoothstep(.34,.40,found)*(kerb?.80:.58)*(1.-.6*end)*step(-.2,n.y)); }

  if(!plank){ float torn=(round_?.034:.030)+(round_?.030:.070)*(t.r-.42)+.010*(rag-.5); c=mix(c,silver*(round_?1.08:1.30),(1.-smoothstep(torn-soft,torn+soft,endd))*(1.-end)*.80); }
  if(round_){ float dim=smoothstep(-soft,soft,.50+.34*(t.r-.5)+.03*(rag-.5)-at.y); c*=mix(vec3(1.),vec3(.60,.60,.56),dim); }

  if(plank){ vec2 nl=vec2(abs(o.x)-.262-.010*(own.x-.5),abs(o.y)-.56*h.x); float d=length(nl),up=step(.5,n.y),tear=(1.-smoothstep(.0030,.0034+soft,abs(nl.y+.001*(rag-.5))+.045*abs(nl.x)))*smoothstep(.0,.004,abs(nl.x)); c*=1.-up*vec3(.18,.34,.44)*tear*fine;
    c=mix(c,vec3(.074,.060,.054),up*(1.-smoothstep(.0044,.0048+px*.6,d))); c=mix(c,vec3(.330,.290,.250),up*near*(1.-smoothstep(.0010,.0016,length(nl*sign(vec2(o.x,o.y))+vec2(.0012,-.0014))))); }

  vec2 q=pierFrame(at.xz-pierCentre); float day=(1.-uPierNone)*(1.-.75*uPierLow)*(1.-.75*smoothstep(.008,.034,px));
  float face=dot(normalize(n),normalize(vec3(.66,.60,.42)))+(round_?.16:.06)*(slow-.5)+.05*(rag-.5),fw=max(.012,1.5*fwidth(face)),lit=smoothstep(.16-fw,.16+fw,face); if(round_) lit=.45*lit+.55*smoothstep(.52-fw,.52+fw,face);
  if(at.y<${(Qt.top+.012).toFixed(3)}&&at.y>${(Qt.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.500,.470,.550):vec3(.455,.430,.560),vec3(1.17,1.11,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(Pt.t-Pt.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));


  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine);

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.190:.092,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow));
  c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.022,.034,.022),vec3(.066,.090,.036),smoothstep(.56,.62,rag)),weed*.78);
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7);
  return c*shade;
}
`;function gm(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:nt,uPierLow:Do,uPierNone:Xt,uPierHour:pr}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+yf+yr+Bx+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-cut-planes"}function ym(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let a=1.538,i=.31,h=a+i,d=0;for(let m=0;m<o.count;m++){let l=o.getY(m)*s[5]+s[13];if(l>h||l<a-.002)continue;let f=o.getX(m)*s[0]+o.getZ(m)*s[8]+s[12],c=o.getX(m)*s[2]+o.getZ(m)*s[10]+s[14],u=a-t(f,c)+.045;if(!(u<=0||u>.61)){if(o.setY(m,o.getY(m)-u*(h-l)/(i*s[5])),r){let p=r.getX(m),v=r.getY(m)/(1+u/i),_=r.getZ(m),y=1/Math.max(1e-4,Math.sqrt(p*p+v*v+_*_));r.setXYZ(m,p*y,v*y,_*y)}d++}}return d&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),d}function bm(e,t,n,o,r,s){let a=e.position,i=e._root3q,h=o.elements,d=a.array,m=i.array;if(!(d instanceof Int16Array&&a.normalized&&m instanceof Int16Array))return()=>null;let l=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,f=a.offset||0,c=n.x/32767,u=n.y/32767,p=n.z/32767,v=h[0]/32767,_=h[5]/32767,y=h[10]/32767,b=r<=2.04?[2.04]:[1,4,8];function g(w,S,E,z,x,M,k){for(let A=w;A<S;A++){let H=t[A],W=t[A+1];if(H===W)continue;let R=m[H*4+3]*(8/32767);if(!R)continue;let B=h[12]+m[H*4]*v,D=h[13]+m[H*4+1]*_,N=h[14]+m[H*4+2]*y,C=(m[4*H]+32768>>11)*32+(m[4*H+2]+32768>>11),T=E[C];if(!T){T=new Float64Array(2+b.length*4);for(let oe=0;oe<T.length;oe+=2)T[oe]=1/0,T[oe+1]=-1/0;E[C]=T,T.number=z.push(T)-1}k[A-w]=T.number,x[0]=Math.min(x[0],B),x[2]=Math.min(x[2],N),M[0]=Math.max(M[0],B),M[2]=Math.max(M[2],N);let L=0,P=0,q=0,V=0,j=0,$=0;for(let oe=H*l+f,J=W*l+f;oe<J;oe+=l){let Q=d[oe],ae=d[oe+2];L=Math.min(L,Q),P=Math.max(P,Q),q=Math.min(q,ae),V=Math.max(V,ae);let ce=d[oe+1];j=Math.min(j,ce),$=Math.max($,ce)}let ee=u*Math.min(1,R);T[0]=Math.min(T[0],D+j*ee),T[1]=Math.max(T[1],D+$*ee);for(let oe=0;oe<b.length;oe++){let J=Math.min(R,b[oe]),Q=2+oe*4;T[Q]=Math.min(T[Q],B+L*c*J),T[Q+1]=Math.max(T[Q+1],B+P*c*J),T[Q+2]=Math.min(T[Q+2],N+q*p*J),T[Q+3]=Math.max(T[Q+3],N+V*p*J)}}}return(w,S)=>{let E=[],z=b.map(()=>[]),x=[1/0,0,1/0],M=[-1/0,0,-1/0],k=new Uint16Array(S-w);g(w,S,[],E,x,M,k);for(let A of E)for(let H=0;H<b.length;H++){let W=new Ve,R=2+H*4;W.min.set(A[R]-.39,A[0]-.19,A[R+2]-.39),W.max.set(A[R+1]+.39,A[1]+.02,A[R+3]+.39),z[H].push(W)}return{min:x,max:M,groups:z,knobs:s,tileOf:k}}}var wm=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),Sm={path_shale:.08,path_grass:.07,rod_fittings:.08},Ta=[],Vr=new Vo;function Mm(e){return Ta.length=0,e.traverse(t=>{t.isMesh&&(Sm[t.name]||t.userData.within)&&Ta.push(t)}),Ta}function e0(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Vr.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(Vr.center.x-t.x,Vr.center.z-t.z)-Vr.radius>e.userData.within:Vr.center.distanceTo(t)-Vr.radius>Sm[e.name]*n}function _m(e,t,n,o=()=>null,r=()=>[],s=null,a=()=>null,i=()=>null){let h=new Ee,d=new At,m=[],l=new Ee,f=new At,c=new Y,u=new ze,p=0,v=[];function _(M,k,A,H){let W=v[p-1]||={at:new Ee().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return k&&W.look&&W.at.equals(M)&&W.block===A&&W.bank===H&&(!A||A.solid)||(W.n++,W.at.copy(M),W.look=k,W.block=A,W.bank=H),W.n}let y=Ts(new Ee),b=new Map;function g(M,k){if(!M||!k)return M||k||null;let A=b.get(k);return(!A||A.bank!==M)&&b.set(k,A={bank:M,hides:H=>M.hides(H)||k.hides(H)}),A}function w(){for(;m.length;)m.pop().isolaOccluded=!1}function S(M,k=!1){if(s)for(let A of s.bodies)A.mesh.isolaRanges=!k&&M>0&&A.shown?.[M-1]||null;for(let A of t)A.mesh.isolaRanges=M>0&&A.runs?.[M-1]?.live?A.runs[M-1]:null}let E=e.onBeforeRender,z=e.onAfterShadows,x=e.onAfterRender;return e.onBeforeRender=function(M,k,A){E.apply(this,arguments),p++;let H=n.bladeView!==!1&&!n.lodRangeOff&&A.isPerspectiveCamera&&!A.isArrayCamera;H&&d.setFromProjectionMatrix(h.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse));let W=H&&n.houseHides!==!1?o(A):null,R=H&&n.bankHides!==!1?i(A):null,B=g(R,W),D=n.bankBodies!==!1&&R?.things||null,N=H&&s?a(A):null,C=_(h,H,W,R);for(let P of t){let{mesh:q,c:V,width:j}=P;if(!V.cells)continue;let $=(P.runs||=[])[p-1]||={starts:new Int32Array(V.cells.first.length),counts:new Int32Array(V.cells.first.length),count:0,live:!1};if($.live=!n.lodRangeOff,!$.live||!q.visible||q.isolaOccluded)continue;let ee=V.cells.groups[j];($.sight!==C||$.boxes!==ee||$.culled!==q.frustumCulled||!Qf($.pass,P.pass))&&(Zf(P,ee,H&&q.frustumCulled?d:null,q.frustumCulled?B:null,$),$.sight=C,$.boxes=ee,$.culled=q.frustumCulled,$.pass=P.pass),!$.count&&H&&q.frustumCulled&&(q.isolaOccluded=!0,m.push(q))}let T=null;if(s)for(let P of s.bodies){let{mesh:q}=P,V=P.shown||=[];H&&P.frame&&P.frame!==T&&(T=P.frame,f.setFromProjectionMatrix(l.copy(P.frame).invert().premultiply(h)),M?.getDrawingBufferSize&&n.roomLevels!==!1?(c.setFromMatrixPosition(A.matrixWorld).applyMatrix4(P.frame),c.grain=e1.px/(.5*A.projectionMatrix.elements[5]*M.getDrawingBufferSize(u).y)):c.grain=0),H&&q.userData.early&&q.visible&&q.onBeforeRender(M,k,A);let j=H&&n.bodyRuns!==!1&&q.visible&&!q.isolaOccluded?s.pass(P,p-1,P.frame?f:d,P.indoors?N:g(P.frame||wm(q)?null:D,P.house&&W?.solid?n.houseSelf===!1?null:W.self||null:W),P.frame?c:null,N||W&&!W.solid?0:C):null;V[p-1]=j,j&&!j.count&&(q.isolaOccluded=!0,m.push(q))}if(H&&Ta.length&&M?.getDrawingBufferSize&&n.faint!==!1){c.setFromMatrixPosition(A.matrixWorld);let P=.5*Math.abs(A.projectionMatrix.elements[5])*(M.getRenderTarget()?.height||M.getDrawingBufferSize(u).y);for(let q of Ta)q.visible&&!q.isolaOccluded&&e0(q,c,P)&&(q.isolaOccluded=!0,m.push(q))}let L=g(D,W?.solid?W:null);if(L)for(let{mesh:P,drift:q}of r())(L===W||!wm(P))&&P.visible&&!P.isolaOccluded&&P.geometry.boundingBox&&L.hides(y.local(P,q))&&(P.isolaOccluded=!0,m.push(P));S(p,!0)},e.onAfterShadows=function(){w(),S(p),z&&z.apply(this,arguments)},e.onAfterRender=function(){x&&x.apply(this,arguments),p=Math.max(0,p-1),S(p)},()=>{w(),p=0,S(0)}}var Wx=e=>e!==0&&(e&1)===0,Em=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,zm=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function km(e,t,n,o,r,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*s.y-r;if(!(a>.05&&a<.8))return 0;for(let i=t;i<t+2;i++)e.setY(i,e.getY(i)-(a+.02)/s.y);return a}function Tm(e,t,n,o,r){let s=1/0,a=-1/0;for(let h=t;h<t+n;h++){let d=e.getY(h);d<s&&(s=d),d>a&&(a=d)}let i=o+s*r;return i>.03&&i<1&&(a-s)*r>.02?i+.02:0}function Rm(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let s=1/0,a=-1/0;for(let i=t;i<t+n;i++){let h=e.getY(i);h<s&&(s=h),h>a&&(a=h)}if(o+s*r>.06||(a-s)*r<.02)return 0;for(let i=t;i<t+n;i++)e.setY(i,e.getY(i)+o/r);return o}function Am(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let s=3*(t[r]+n[r]-2),a=s+3,i=s-6,h=s-3,d=0,m=0;for(let f=0;f<3;f++){let c=e[s+f]+e[a+f]-e[i+f]-e[h+f],u=e[a+f]-e[s+f];d+=c*c/4,m+=u*u}let l=Math.min(.8,.9*Math.sqrt(m)/Math.max(1,Math.sqrt(d)));for(let f=0;f<3;f++){let c=(e[s+f]+e[a+f])/2,u=c+l*(c-(e[i+f]+e[h+f])/2),p=.03*(e[a+f]-e[s+f]);e[s+f]=o(u-p),e[a+f]=o(u+p)}}}var Px=.27,Nx=.23,t0=.22;function Lm(e,t,n,o){let r=0,s=[0,0,0,0];for(let a=n;a<o;){if(!Wx(t[a*4+3])){a++;continue}let i=a*3;a+=8;let h=0,d=0,m=!1,l=0,f=0,c=0,u=0,p=0,v=0;for(let w=0;w<4;w++){let S=i+w*6,E=e[S+3]-e[S],z=e[S+4]-e[S+1],x=e[S+5]-e[S+2],M=(e[S]+e[S+3])/2,k=(e[S+1]+e[S+4])/2,A=(e[S+2]+e[S+5])/2;s[w]=Math.sqrt(E*E+z*z+x*x),s[w]>d&&(d=s[w]),w&&(h+=Math.sqrt((M-u)**2+(k-p)**2+(A-v)**2),E*l+z*f+x*c<0&&(m=!0)),l=E,f=z,c=x,u=M,p=k,v=A}if(!h||!m&&d<=Px*h&&s[3]<=t0*1.6*d)continue;r++;let _=Math.min(1,Nx*h/d),y=0,b=0,g=0;for(let w=0;w<4;w++){let S=i+w*6,E=(e[S+3]-e[S])*y+(e[S+4]-e[S+1])*b+(e[S+5]-e[S+2])*g<0?-1:1,z=E*.5*_*(w===3&&s[3]>t0*d?t0*d/s[3]:1);for(let x=0;x<3;x++){let M=(e[S+x]+e[S+x+3])/2,k=z*(e[S+x+3]-e[S+x]);e[S+x]=Math.round(M-k),e[S+x+3]=Math.round(M+k)}y=e[S+3]-e[S],b=e[S+4]-e[S+1],g=e[S+5]-e[S+2]}}return r}async function Dm(e,t,n,o){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),a=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await o();let h=e.getX(i);r[i+1]=r[i]+h,s[i]=Math.round(t.getX(i)*65535),(!n||s[i]<32768||s[i]===65535)&&(a+=h)}return{fileStart:r,bph:s,capacity:a}}async function Hm(e,t,n,o,r=!1){let s=e.position,a=e.color,i=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!a?.normalized||!i?.normalized||s.itemSize!==3||a.itemSize!==3||i.itemSize!==4||s.data?.stride!==4||a.data?.stride!==4||s.offset||a.offset||i.isInterleavedBufferAttribute||s.count!==a.count||s.count!==i.count||!(s.array instanceof Int16Array&&a.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let h=s.array,d=a.array,m=i.array,l=t.length-1,f=t[l],c=r||f===s.count,u=c?h:new Int16Array(3*f),p=c?d:new Uint8Array(4*f);function v(_,y){let b=3*t[_],g=4*t[_];for(let w=_;w<y;w++){let S=4*t[w+1];for(let E=4*n[w];g<S;E+=4)u[b++]=h[E],u[b++]=h[E+1],u[b++]=h[E+2],p[g++]=d[E],p[g++]=d[E+1],p[g++]=d[E+2],p[g++]=m[E]}}for(let _=0;_<l;_+=8192)_&&await o(),v(_,Math.min(_+8192,l));return{position:new ke(u.subarray(0,3*f),3,!0),paint(_,y,b){let g=new Bc(p.subarray(4*y,4*b),4);_.setAttribute("color",new ra(g,3,0,!0)),_.setAttribute("_height4",new ra(g,1,3,!0))}}}var Ox=2.823529411764706,Cx=2,Fx=130,o0=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Bm(e,t,n=0,o=65536){let{nb:r,cnt:s,pat:a,root:i,phase:h,pos:d,hf:m,col:l}=e,f=new Uint32Array(r+1),c=new Map,u=new Map;for(let w=0;w<r;w++)f[w+1]=f[w]+s[w];let p=w=>a[w]*16+s[w],v=(w,S)=>(w+512)*1024+S+512,_=w=>[i[w*3]*1,i[w*3+2]*.68];for(let w=0;w<r;w++)if(h[w]<t){let[S,E]=_(w),z=v(Math.floor(S/256),Math.floor(E/256)),x=c.get(z);x||c.set(z,x=[]),x.push(w),x=u.get(p(w)),x||u.set(p(w),x=[]),x.push(w)}let y=new Float32Array(r);for(let w=0;w<r;w++)if(h[w]<t){let S=255;for(let E=f[w];E<f[w+1];E++)S=Math.min(S,m[E*4]);y[w]=S*Ox}let b=(w,S,E)=>{let z=i[w*3+1]*.033,x=Math.floor(S/256),M=Math.floor(E/256),k=0,A=0;for(let H=x-1;H<=x+1;H++)for(let W=M-1;W<=M+1;W++)for(let R of c.get(v(H,W))||[]){if(y[R]>600)continue;let B=i[R*3]*1-S,D=i[R*3+2]*.68-E,N=1/(B*B+D*D+900);k+=N*(i[R*3+1]*.033-y[R]),A+=N}return A?z-k/A:0},g=0;for(let w=0;w<r;w++){if(h[w]<t||h[w]>=o)continue;let[S,E]=_(w),z=o0(n+w),x=o0(n+w+1540483477),M=z*6.283185307179586,k=380+380*x,A=S+k*Math.cos(M),H=E+k*Math.sin(M),W=p(w),R=-1,B=1/0,D=Math.floor(A/256),N=Math.floor(H/256),C=b(w,S,E);if(C>Fx)continue;for(let $=0;$<=3&&($-1)*256<B;$++)for(let ee=D-$;ee<=D+$;ee++)for(let oe=N-$;oe<=N+$;oe++)if(Math.max(Math.abs(ee-D),Math.abs(oe-N))===$)for(let J of c.get(v(ee,oe))||[]){if(p(J)!==W)continue;let Q=Math.hypot(i[J*3]*1-A,i[J*3+2]*.68-H)+Cx*Math.abs(y[J]-C);Q<B&&(B=Q,R=J)}if(R<0){let $=u.get(W);if(!$)continue;R=$[Math.floor(x*$.length)]}let T=(o0(n+w+461845907)-.5)*.9,L=Math.cos(T),P=Math.sin(T),q=f[w]*4,V=f[R]*4,j=s[w]*4;for(let $=0;$<j;$+=4){let ee=d[V+$],oe=d[V+$+2];d[q+$]=Math.round(L*ee+P*oe),d[q+$+1]=d[V+$+1],d[q+$+2]=Math.round(L*oe-P*ee),m[q+$]=m[V+$],l[q+$]=l[V+$],l[q+$+1]=l[V+$+1],l[q+$+2]=l[V+$+2]}g++}return g}var s0="ISOLA_meadow_codec",Ix=843271497,r0=11,si=1<<r0,Wm=1<<23,ii=64,a0=ii+88,qx=0,Gx=1,Ux=11,Vx=12,$x=13,jx=14,Kx=24,Cm=32,Fm=Cm+128,Im=Fm+64,qm=Im+48,Pm=qm+8;var Nm=e=>e>>>1^-(e&1),Xx=255/720,Gm=8192,di=32768,Yx=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function li(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function fi(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function ci(e,t,n,o,r){let s=fi(e,t,n,r),a=n-.5-s*o,i=n+.5-s*o,h=a>e[t]?a:e[t],d=i<e[t+1]?i:e[t+1];return h<d?(e[t]=h,e[t+1]=d,!0):(e[t]=a,e[t+1]=i,!1)}var Qx=(e,t)=>e>>t&1&&e>>t+1===0;function n0(e,t,n,o,r,s,a){let i=new Float64Array(2),h=!1;for(let d=0;d<n;d++){if(Qx(a,d))continue;if(!h){li(i,0,e[(t+d)*4+o]),h=!0;continue}let m=e[(t+d)*4+o],l=fi(i,0,m,s),f=Math.round(l*r+i[0]),c=Math.round(l*r+i[1]);if(m!==f&&(m!==c||c===f)||!ci(i,0,m,r,s))return 0}return 1}function Zx(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let r=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(r|=1<<s);return r}function Jx(e,t,n,o){let{nb:r,cnt:s,pat:a,root:i}=n,h=0,d=0,m=0;for(let f=0;f<r;f++){if(o.upTo&&n.phase[f]>=o.upTo)continue;let c=s[f]=e.res(qx,8,s[f]);a[f]=e.res(Gx+(c<9?c:9),0,a[f]),h=i[f*3]=e.res(Ux,h,i[f*3]),d=i[f*3+1]=e.res(Vx,d,i[f*3+1]),m=i[f*3+2]=e.res($x,m,i[f*3+2])}let l=new Uint32Array(r+1);for(let f=0;f<r;f++)l[f+1]=l[f]+s[f];Om(e,n,o,l,!0),t&&Om(t,n,o,l,!1)}function Om(e,t,n,o,r){let{nb:s,cnt:a,pat:i,phase:h,pos:d,hf:m,col:l}=t,f=e.enc,c=n.w,u=n.cw,p=n.cs,v=[n.step[0],n.step[2],n.step[1]],_=v.map(M=>1/M),y=new Float64Array(24),b=new Float64Array(32),g=new Float64Array(6),w=new Float64Array(3),S=[];for(let M of Object.keys(c)){let k=new Float64Array(256);c[M].forEach((A,H)=>{A&&A.forEach((W,R)=>W.forEach((B,D)=>{k[(H*4+R)*8+D]=B}))}),S[M]=k}let E=128,z=128,x=128;for(let M=0;M<s;M++){if(h[M]<Gm!==r)continue;let k=o[M],A=a[M],H=i[M],W=H===0&&A===8?0:1,R=S[H],B=u[H],D=e.res(jx+(A<9?A:9),3,f?Zx(m,k,A):0),N=e.res(Kx+W,5,f?n0(d,k,A,0,v[0],_[0],D)|n0(d,k,A,1,v[1],_[1],D)<<1|n0(d,k,A,2,v[2],_[2],D)<<2:0),C=0,T=0,L=0,P=!1;for(let j=0;j<A;j++){let $=(k+j)*4,ee=D>>j&1,oe=ee&&D>>j+1===0,J=Cm+(W*8+(j<7?j:7))*8;if(oe)d[$]=e.res(J+6,-C,d[$]),d[$+2]=e.res(J+6,-L,d[$+2]),d[$+1]=e.res(J+6,-T,d[$+1]);else{if(j===0)w[0]=0,w[1]=0,w[2]=0;else if(R){let re=y[0],me=y[1],Z=y[2],te=j*32;for(let G=1;G<j;G++){let I=b[G*4],U=b[G*4+1],fe=b[G*4+2],he=R[te+G-1],ue=R[te+8+G-1];re+=he*I-ue*fe,Z+=he*fe+ue*I,me+=R[te+16+G-1]*U+R[te+24+G-1]*b[G*4+3]}w[0]=re,w[1]=me,w[2]=Z}else w[0]=y[(j-1)*3],w[1]=y[(j-1)*3+1],w[2]=y[(j-1)*3+2];for(let re=0;re<3;re++){let me=$+re;if(P&&N>>re&1){let Z=v[re],te=e.res(J+3+re,fi(g,re*2,w[re],_[re]),f?fi(g,re*2,d[me],_[re]):0),G=te*Z+g[re*2],I=te*Z+g[re*2+1],U=Math.round(G),fe=Math.round(I);if(U===fe)d[me]=U;else{let he=(U+.5-G)/(I-G),ue=he<0?0:he>=1?7:Math.floor(he*8);d[me]=U+e.res(qm+ue,0,d[me]-U)}}else d[me]=e.res(J+re,Math.round(w[re]),d[me])}}let Q=d[$],ae=d[$+1],ce=d[$+2];if(y[j*3]=Q,y[j*3+1]=ae,y[j*3+2]=ce,j){let re=Q-y[0],me=ce-y[2];b[j*4]=re,b[j*4+1]=ae-y[1],b[j*4+2]=me,b[j*4+3]=Math.sqrt(re*re+me*me)}ee&&(C+=Q,T+=ae,L+=ce),!oe&&(P?(N&1&&ci(g,0,Q,v[0],_[0]),N&2&&ci(g,2,ae,v[1],_[1]),N&4&&ci(g,4,ce,v[2],_[2])):(li(g,0,Q),li(g,2,ae),li(g,4,ce),P=!0))}let q=-1;for(let j=0;j<A;j++){let $=(k+j)*4,ee=D>>j&1,oe=Fm+(W*8+(j<7?j:7))*4,J;if(ee&&q>=0)J=e.res(oe,q,m[$]);else{let Q=-1,ae=-1;for(let re=j-1;re>=0;re--){let me=m[(k+re)*4];if(me>0&&me<255){Q=re;break}ae<0&&(ae=re)}let ce=Q>=0?1:2;if(Q<0&&(Q=ae),Q>=0){let re=Math.round(m[(k+Q)*4]+Xx*(y[j*3+1]-y[Q*3+1]));re=re<0?0:re>255?255:re,J=e.res(oe+ce,re,m[$])}else J=e.res(oe+3,0,m[$])}m[$]=J,ee&&q<0&&(q=J)}let V=k*4;for(let j=0;j<A;j++){let $=(k+j)*4,ee=W*8+(j<7?j:7),oe=Im+ee*3,J=B&&B[j],Q,ae,ce;if(j===0)Q=z,ae=E,ce=x;else if(J){let I=l[V],U=l[V+1],fe=l[V+2],he=J[0],ue=J[1],K=J[2];ae=I+he[j-1],Q=U+ue[j-1],ce=fe+K[j-1];for(let ne=1;ne<j;ne++){let ie=V+ne*4;ae+=he[ne-1]*(l[ie]-I),Q+=ue[ne-1]*(l[ie+1]-U),ce+=K[ne-1]*(l[ie+2]-fe)}}else ae=l[$-4],Q=l[$-3],ce=l[$-2];let re=e.res(oe+1,Math.round(Q),l[$+1]),me=re-Q,Z=p[ee],te=e.res(oe,Math.round(ae+Z[0]*me),l[$]),G=e.res(oe+2,Math.round(ce+Z[1]*me),l[$+2]);l[$]=te,l[$+1]=re,l[$+2]=G,j===0&&(E=te,z=re,x=G)}}}function Um(e){let t=0,n=()=>{let a=0,i=0,h;do h=e[t++],a+=(h&127)*2**i,i+=7;while(h&128);return a},o=new Uint32Array(Pm*a0),r=new Uint8Array(Pm*si),s=n();for(let a=0;a<s;a++){let i=n(),h=n(),d=0,m=0;for(let l=0;l<h;l++){d+=n();let f=n();o[i*a0+d]=f|m<<16,r.fill(d,i*si+m,i*si+m+f),m+=f}}return{fc:o,lut:r}}var ui=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&si-1,s=this.lut[t<<r0|r],a=this.fc[t*a0+s];if(o=(a&65535)*(o>>>r0)+r-(a>>>16),o<Wm){let d=this.buf;do o=(o<<8|d[this.p++])>>>0;while(o<Wm)}if(this.x=o,s<ii)return n+Nm(s);let i=s-ii,h=i>>2;return n+Nm(((4|i&3)<<h|this.raw(h))+ii-4)}};function Vm(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==Ix)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function e3(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function $m(e,t,n,o,r,s=!1){let a=e3(n.nb,n.nv);for(let i=0;i<n.nb;i++)a.phase[i]=Yx(n.b0+i);return Jx(new ui(e,o.rans,o.bits),r?new ui(e,r.rans,r.bits):null,a,t),s&&!r&&Bm(a,Gm,n.b0,s===!0?65536:s),t3(a)}var jm={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function t3(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],s[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:s.buffer}}function i0(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,a={rans:r.subarray(s,s+o.aRans),bits:r.subarray(s+o.aRans,s+o.aRans+o.aBits)},i=null;if(n){let h=n instanceof Uint8Array?n:new Uint8Array(n);i={rans:h.subarray(o.b,o.b+o.bRans),bits:h.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:i}}function l0(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function Km({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:s,groundY:a,ground:i,footprint:h,half:d,maxWidth:m,knobs:l,rootQuant:f,windify:c,breathe:u,expanded:p}){let v=e.geometry,_=o.geometry||o.children[0]?.geometry,y=v.userData||{};xt({type:"stage",stage:"expanding"});let b=y.patterns||[],g={root:_.attributes.position,col:_.attributes.color||null,ph:_.attributes._phase,cnt:_.attributes._count,pat:_.attributes._pattern},w=!!v.attributes.color,S=g.root.count,E=v.attributes.position.count,z=performance.now();o.updateWorldMatrix(!0,!1);let x=(o.geometry?o:o.children[0]).matrixWorld,M=new Y,k=Uint16Array.from({length:S},(K,ne)=>g.pat.getX(ne)),A=b.map(K=>K.join()===ks),H=b.map(K=>K.length/3),W=b.map(K=>K.join()===ks?$f:K),R=Cf(v,e.scale,s,i,h),B=d,{fileStart:D,bph:N,capacity:C}=await Dm(g.cnt,g.ph,B,u),T=new Int16Array(C*4),L=w?null:new Uint8Array(C*3),P=new Uint16Array(C),q=0,V=b.map(K=>zm(Math.max(...K)+1,K,ks)),j=[],$=[],ee=new Uint32Array(S+1),oe=new Float32Array(S*3);for(let K=0;K<S;K++){(K&16383)===0&&K&&await u({type:"stage",stage:"expanding",frac:.6*K/S});let ne=Math.round(g.root.getX(K)*32767),ie=Math.round(g.root.getY(K)*32767),we=Math.round(g.root.getZ(K)*32767);M.set(ne,ie,we).divideScalar(32767).applyMatrix4(x),oe[K*3]=M.x,oe[K*3+1]=M.y,oe[K*3+2]=M.z;let be=D[K+1]-D[K],Re=N[K];if(ee[K]=q,N[K]=Re===65535?0:Re,B&&N[K]>=di)continue;let Te=R(M.x,M.y,M.z,D[K],be,N[K]/65535),Ae=Te?be:B?0:be&1;if(!Ae)continue;let _e=Te?Of(M.x,M.y,M.z,s,a,v.attributes.position,D[K],e.scale):0;Te&&!V[k[K]]&&(_e-=Tm(v.attributes.position,D[K],be,M.y+_e-a(M.x,M.z),e.scale.y)),Te&&V[k[K]]&&(j.push(q),$.push(be),km(v.attributes.position,D[K],be,M.y,a(M.x,M.z),e.scale)),Te&&(_e-=Rm(v.attributes.position,D[K],be,M.y+_e-a(M.x,M.z),e.scale.y));let We=ie+Math.round(_e*(32767/x.elements[5])),it=Em(Te,be===8&&A[k[K]]);for(let Qe=0;Qe<Ae;Qe++){let ht=(q+Qe)*4;T[ht]=ne,T[ht+1]=We,T[ht+2]=we,T[ht+3]=it,P[q+Qe]=Re}if(L){let Qe=Math.round(g.col.getX(K)*255),ht=Math.round(g.col.getY(K)*255),jt=Math.round(g.col.getZ(K)*255);for(let Ct=0;Ct<Ae;Ct++)L[(q+Ct)*3]=Qe,L[(q+Ct)*3+1]=ht,L[(q+Ct)*3+2]=jt}q+=Ae}ee[S]=q,D[S]!==E&&console.warn("meadow repack: vertex count mismatch",D[S],E);let J=K=>ee[K+1]>ee[K]&&T[ee[K]*4+3]!==0;{let K=new Y,ne=new pt,ie=new Y;x.decompose(K,ne,ie),Math.abs(ne.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),f.c.value.copy(K),f.h.value.copy(ie)}v.attributes._height&&!v.attributes._height4&&(v.setAttribute("_height4",v.attributes._height),v.deleteAttribute("_height"));let Q={},ae=K=>{let ne=K.isInterleavedBufferAttribute?K.data.array:K.array,ie=K.itemSize,we=K.isInterleavedBufferAttribute?K.data.stride:ie,be=K.isInterleavedBufferAttribute?K.offset:0,Re=new ne.constructor(q*ie);for(let Te=0;Te<S;Te++){let Ae=ee[Te+1]-ee[Te];if(!Ae)continue;let _e=ee[Te]*ie,We=D[Te]*we+be;for(let it=0;it<Ae;it++,_e+=ie,We+=we)for(let Qe=0;Qe<ie;Qe++)Re[_e+Qe]=ne[We+Qe]}return new ke(Re,ie,K.normalized)},ce=await Hm(v.attributes,ee,D,u,!B);if(ce){Q.position=ce.position,Am(ce.position.array,j,$);for(let K=0;K<S;K+=32768)Lm(ce.position.array,T,ee[K],ee[Math.min(S,K+32768)]),await u()}else for(let[K,ne]of Object.entries(v.attributes))Q[K]=q<E?ae(ne):ne;B&&await u(),Q._root3q=new ke(T.subarray(0,q*4),4,!0),Q._phase=new ke(P.subarray(0,q),1,!0),L&&(Q.color=new ke(L.subarray(0,q*3),3,!0));let re=(K,ne,ie)=>K.isInterleavedBufferAttribute?new ra(K.data,K.itemSize,K.offset+ne*K.data.stride,K.normalized):new ke(K.array.subarray(ne*K.itemSize,ie*K.itemSize),K.itemSize,K.normalized),me=_.userData||{},Z=bm(Q,ee,e.scale,x,m,l),te=me.bladeChunks&&me.bladeChunks.length?me.bladeChunks:[{bladeStart:0,bladeCount:S}],G=(K,ne)=>M.set(K[ne],K[ne+1],K[ne+2]).divideScalar(32767).applyMatrix4(x).toArray().map(Math.fround),I=(K,ne,ie)=>{if(!K.runs)return U(ne,ie);let we=Math.ceil(K.bladeCount/4),be=K.runs.slice(Math.floor((ne-K.bladeStart)/we),Math.ceil((ie-K.bladeStart)/we)),Re=be.map(Ae=>G(Ae,0)),Te=be.map(Ae=>G(Ae,3));return{min:[0,1,2].map(Ae=>Math.min(...Re.map(_e=>_e[Ae]))),max:[0,1,2].map(Ae=>Math.max(...Te.map(_e=>_e[Ae])))}};function U(K,ne){let ie=1/0,we=1/0,be=1/0,Re=-1/0,Te=-1/0,Ae=-1/0;for(let _e=K*3;_e<ne*3;_e+=3){let We=oe[_e],it=oe[_e+1],Qe=oe[_e+2];ie=Math.min(ie,We),we=Math.min(we,it),be=Math.min(be,Qe),Re=Math.max(Re,We),Te=Math.max(Te,it),Ae=Math.max(Ae,Qe)}return{min:[ie,we,be],max:[Re,Te,Ae]}}let fe=[];for(let K=0;K<te.length;K++){let ne=te[K],ie=ne.bladeStart+ne.bladeCount,{min:we,max:be}=I(ne,ne.bladeStart,ie),Re=ne.max?[0,1,2].map(We=>Math.max(ne.max[We]-be[We],we[We]-ne.min[We],0)):[1,1,1],Te=Math.ceil(ne.bladeCount/4),Ae=B?ee:D,_e=ne.bladeStart;for(;_e<ie;){let We=_e,it=0;for(;We<ie&&We-_e<Te;){let qe=Ae[We+1]-Ae[We];if(it+qe>65535)break;it+=qe,We++}We===_e&&(We=_e+1);let Qe=1048576,ht=Z(_e,We),{tileOf:jt}=ht,Ct=new Float64Array(We-_e),Zt=0,Rt=0,Wn=0;for(let qe=_e;qe<We;qe++)J(qe)&&(Ct[Zt++]=(jt[qe-_e]*65536+N[qe])*Qe+(qe-_e),Rt+=H[k[qe]]||0,Wn+=W[k[qe]]?.length||0);Ct.subarray(0,Zt).sort();let qo=new Uint16Array(Rt*3+Wn),To=new Float32Array(Zt),Go=new Uint32Array(Zt),vn=new Uint32Array(Zt),Ro=Rt*3,xn=ee[_e],ja=ee[We],ir=0,Ka=0,gn=Ro;ht.first=new Uint32Array(ht.groups[0].length+1).fill(Zt),delete ht.tileOf;for(let qe=0;qe<Zt;qe++){let yn=_e+Ct[qe]%Qe,Ya=N[yn];for(;Ka<=jt[yn-_e];)ht.first[Ka++]=qe;let Qa=b[k[yn]],Za=ee[yn]-xn;for(let O=0;O<Qa.length;O++)qo[ir++]=Za+Qa[O];To[qe]=Math.fround(Ya/65535),Go[qe]=ir;let Ja=W[k[yn]];for(let O=0;O<Ja.length;O++)qo[gn++]=Za+Ja[O];vn[qe]=gn}let{min:Xa,max:ta}=I(ne,_e,We);for(let qe=0;qe<3;qe++)Xa[qe]-=Re[qe],ta[qe]+=Re[qe];fe.push({vA:xn,vB:ja,index:qo,min:Xa,max:ta,lodR1:To,lodEnd:Go,slimEnd:vn,whole:Ro,cells:ht}),_e=We}await u({type:"stage",stage:"expanding",frac:.6+.4*(K+1)/te.length})}o.removeFromParent(),_.dispose(),p(),console.info(`meadow repack: ${S} blades, ${q+" of "+E+(B?" verts (phone: half the blades)":" verts")}, ${b.length} patterns, ${fe.length} sub-chunks (uint16) expanded in ${(performance.now()-z).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let he=new Y;e.matrixWorld.decompose(new Y,new pt,he),t.vertexColors=!0,t.needsUpdate=!0,c(t,"blade",!0,he.toArray(),!0,!0,!0);let ue=[];fe.forEach((K,ne)=>{let ie=new Xe;for(let[Re,Te]of Object.entries(Q))ie.setAttribute(Re,re(Te,K.vA,K.vB));ce&&ce.paint(ie,K.vA,K.vB),ie.setIndex(new ke(K.index,1)),K.index=null;let we=new Ve;we.min.set(...K.min).divide(e.scale),we.max.set(...K.max).divide(e.scale),ie.boundingBox=we,ie.boundingSphere=we.getBoundingSphere(new Vo),ie.userData=v.userData;let be;ne===0?(be=e,e.geometry=ie):(be=new He(ie,e.material),be.name=e.name+"_c"+ne,be.userData=e.userData,be.castShadow=e.castShadow,be.receiveShadow=e.receiveShadow,e.parent.add(be),be.position.copy(e.position),be.quaternion.copy(e.quaternion),be.scale.copy(e.scale),r.push(be)),ue.push(be),Yo.push({mesh:be,c:K})}),v.dispose(),console.info(`blades: ${ue.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Ra=-3.52,Xm=.812,mi=.28,o3=.015,{abs:n3,floor:Ym,max:r3,min:Qm,round:Zm}=Math;function a3(e){let t=St.x[0]+.12,n=St.x[1]-.12,o=Qm(Ra-St.z[0],St.z[1]-Ra)-.12,r=Zm((n-t)/mi),s=Zm((o-.06)/mi),a=new Y,i=[],h=[],d=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[m,l]of e)for(let f=0;f<m.count;f++){a.fromBufferAttribute(m,f).applyMatrix4(l);let c=n3(a.z-Ra),u=Ym((a.x-t)/mi),p=Ym((c-.06)/mi),v=a.y+Xm*c,_=d[a.z>Ra?1:0];for(let y of[u,u+1])for(let b of[p,p+1])y>=0&&y<=r&&b>=0&&b<=s&&(_[b*(r+1)+y]=Qm(_[b*(r+1)+y],v))}return d.forEach((m,l)=>{let f=i.length/3,c=0;for(let u of m)u<1/0&&(c=r3(c,u));if(c)for(let u=0;u<=s;u++)for(let p=0;p<=r;p++){let v=m[u*(r+1)+p],_=.06+(o-.06)*u/s;if(i.push(t+(n-t)*p/r,(v<1/0?v:c-.25)-Xm*_-o3,Ra+(l?_:-_)),p&&u){let y=f+u*(r+1)+p;h.push(y,y-1,y-r-1,y-1,y-r-2,y-r-1)}}}),{pos:i,index:h}}function Jm(e,t,n){let o=new Ee().copy(n.matrixWorld).invert(),r=[];e.traverse(d=>{let m=d.material?.name,l=d.isMesh&&d.geometry.attributes.position;l&&(m===t.materials.roofPaint1||m===t.materials.roofPaint2)&&(l.array||l.data?.array)&&(d.updateWorldMatrix(!0,!1),r.push([l,o.clone().multiply(d.matrixWorld)]))});let{pos:s,index:a}=a3(r);if(!a.length)return null;let i=new Xe;i.setAttribute("position",new ut(s,3)),i.setAttribute("normal",new ut(s.map((d,m)=>m%3===1?1:0),3)),i.setIndex(a);let h=new He(i,new lo({color:3809557,side:Ke}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,n.add(h),h}var s3=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:s},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+s*(s>0?t.z:n.z)+a>=1e-6),c0=128,nh=2400,eh=2;function i3(e,t=nh){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var l3=new Ee;function th(e,t,n,o=e.geometry.attributes.position,r=null){let s=(r?l3.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,i=o.isInterleavedBufferAttribute?o.data.array:o.array,h=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,d=o.offset||0,m=o.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,l=[];for(let f=0;f<a;f+=c0*3){let c=new Ve,{min:u,max:p}=c;for(let v=f,_=Math.min(a,f+c0*3);v<_;v++){let y=(t?t[v]:v)*h+d,b=i[y]*m,g=i[y+1]*m,w=i[y+2]*m,S=s[0]*b+s[4]*g+s[8]*w+s[12],E=s[1]*b+s[5]*g+s[9]*w+s[13],z=s[2]*b+s[6]*g+s[10]*w+s[14];S<u.x&&(u.x=S),S>p.x&&(p.x=S),E<u.y&&(u.y=E),E>p.y&&(p.y=E),z<u.z&&(u.z=z),z>p.z&&(p.z=z)}l.push(c.expandByScalar(n))}return l}function rh(){let e=[],t=new WeakSet,n=[],o={};function r(l,f=.02,c=!1){if(t.has(l)||!i3(l,c||l.userData.houseWarp?1:nh))return null;t.add(l),l.updateWorldMatrix(!0,!1);let u=l.geometry,p=new Map,v=l.matrixWorld.clone(),_=c?.isMatrix4?n.find(b=>b.equals(c))||n[n.push(c.clone())-1]:null;for(let b of new Set([u.index,l.userData.lod?.near,l.userData.lod?.far,...(l.userData.lod?.fine||[]).map(g=>g.index)])){if(b===void 0||b&&!b.array)continue;let g=th(l,b?b.array:null,f,void 0,_),w=new Ve;for(let S of g)w.union(S),_&&(S.room=!0,S.slack=Math.max(0,f-.02));p.set(b||o,{boxes:g,all:w,bytes:b?b.array.BYTES_PER_ELEMENT:1,count:b?b.count:u.attributes.position.count})}let y={mesh:l,g:u,at:v,levels:p,runs:[],stray:f,indoors:!!c,frame:_,house:!!l.userData.houseWarp,own:l.onBeforeRender!==mr.prototype.onBeforeRender&&!l.userData.early,most:Math.max(...[...p.values()].map(b=>b.boxes.length))};return e.push(y),y}function s(l,f=null){let c=e.find(_=>_.mesh===l),u=l.userData.lod,p=l.geometry.attributes.position;if(!c||!u||!c.at.equals(l.matrixWorld))return;let v=f?{array:f,itemSize:3,count:f.length/3}:p;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let _ of[u.near,u.far,...(u.fine||[]).map(y=>y.index)])if(_?.array&&!c.levels.has(_)){let y=th(l,_.array,c.stray,v,c.frame),b=new Ve;for(let g of y)b.union(g),c.frame&&(g.room=!0,g.slack=Math.max(0,c.stray-.02));c.levels.set(_,{boxes:y,all:b,bytes:_.array.BYTES_PER_ELEMENT,count:_.count}),y.length>c.most&&(c.most=y.length,c.runs.length=0)}}}function a(l,f,{whole:c,ranges:u,boxes:p,levels:v},_){let y=e.find(w=>w.mesh===l);if(!y||!y.frame||y.own||!y.levels.has(l.geometry.index))return!1;let b=[],g=new Ve;for(let w=0;w<p.length;w+=6){let S=new Ve;S.min.fromArray(p,w),S.max.fromArray(p,w+3),S.expandByScalar(y.stray),S.room=!0,S.slack=Math.max(0,y.stray-.02),b.push(S),g.union(S)}return y.levels.set(f,{boxes:b,all:g,bytes:f.array.BYTES_PER_ELEMENT,count:c,ranges:u,levels:v,errors:_}),b.length>y.most&&(y.most=b.length,y.runs.length=0),l.geometry.setIndex(f),l.geometry.setDrawRange(0,c),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(l,f,c,u,p=null,v=0){let{mesh:_,g:y,at:b}=l,g=_.geometry===y?l.levels.get(y.index||o):null;if(!g||!_.frustumCulled||!b.equals(_.matrixWorld))return null;let{count:w}=g,S=l.runs[f]||={starts:new Int32Array(l.most),counts:new Int32Array(l.most),count:0,drawn:0},E=Math.max(0,y.drawRange.start),z=Math.min(w,E+y.drawRange.count),x=p?p.grain:0;return v&&S.sight===v&&S.level===g&&S.block===u&&S.grain===x&&S.from===E&&S.upto===z?S.said:(S.sight=v,S.level=g,S.block=u,S.grain=x,S.from=E,S.upto=z,S.said=d(l,g,S,c,u,p,E,z))}function d(l,f,c,u,p,v,_,y){let{boxes:b,bytes:g}=f;if(c.count=c.drawn=0,!u.intersectsBox(f.all))return c;let w=s3(u,f.all);if(p?.apart?.(f.all)&&(p=null),l.own)return b.some(M=>(w||u.intersectsBox(M))&&!(p&&p.hides(M)))?null:i;if(f.ranges){let{ranges:M,levels:k,errors:A}=f,H=0,W=-1;for(let R=0;R<b.length;R++){let B=b[R];if(!(w||u.intersectsBox(B))||p&&p.hides(B))continue;let D=0;if(v){let T=Math.max(B.min.x-v.x,0,v.x-B.max.x),L=Math.max(B.min.y-v.y,0,v.y-B.max.y),P=Math.max(B.min.z-v.z,0,v.z-B.max.z),q=Math.sqrt(T*T+L*L+P*P)*v.grain;for(;D<A.length&&A[D]<=q;)D++}let N=M[(R*k+D)*2],C=M[(R*k+D)*2+1];C&&(N===W?c.counts[H-1]+=C:(c.starts[H]=N*g,c.counts[H++]=C),W=N+C,c.drawn+=C)}return c.count=H,c}let S=c0*3,E=0,z=-eh-2,x=0;for(let M=Math.floor(_/S),k=Math.min(b.length,Math.ceil(y/S));M<k;M++){if(!(w||u.intersectsBox(b[M]))||p&&p.hides(b[M]))continue;let A=Math.max(_,M*S),H=Math.min(y,(M+1)*S);E&&M-z<=eh+1?c.counts[E-1]+=H-x:(c.starts[E]=A*g,c.counts[E++]=H-A),z=M,x=H}c.count=E;for(let M=0;M<E;M++)c.drawn+=c.counts[M];return c}return{add:r,boxesNow:l=>e.find(c=>c.mesh===l&&!c.frame)?.levels.get(l.geometry.index||o)?.boxes||null,has:l=>e.some(f=>f.mesh===l),levelsOf:s,graded:a,pass:h,bodies:e}}var oh={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Aa(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(oh[e.name])return oh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:Rn,abs:ah,asin:sh,atan2:ih,cos:c3,floor:lh,hypot:ch,max:Yn,min:$r,sin:f3,tan:fh}=Math,f0=.5*Rn/180,u0=.4,u3=.3,uh=3200,dh=-.4,mh=.3;function hh(e){let{N:t,x0:n,z0:o,cw:r,ch:s,h:a}=e,i=new Float32Array(t*t).fill(-9);for(let m=0;m<t-1;m++)for(let l=0;l<t-1;l++){let f=m*t+l;i[f]=$r(a[f],a[f+1],a[f+t],a[f+t+1])}let h=n+t*r,d=o+t*s;return function(l,f){let c=l.matrixWorld.elements,u=l.projectionMatrixInverse.elements,p=c[12],v=c[13],_=c[14],y=ih(-c[10],-c[8]),b=0,g=0,w=-Rn/2,S=Rn/2;if(!(v>1))return!0;for(let A=0;A<16;A++){let H=A%4/2-1,W=[H,1,-H,-1][A>>2],R=[-1,H,1,-H][A>>2],B=u[0]*W+u[8]*1+u[12],D=u[5]*R+u[9]*1+u[13],N=c[0]*B+c[4]*D-c[8],C=c[1]*B+c[5]*D-c[9],T=c[2]*B+c[6]*D-c[10],L=sh(C/ch(N,C,T));if(ah(L)>1.35)return!0;let P=ih(T,N)-y;P>Rn&&(P-=2*Rn),P<-Rn&&(P+=2*Rn),b=$r(b,P),g=Yn(g,P),w=Yn(w,L),S=$r(S,L)}if(ah(sh(-c[9]))>1.2||g-b>Rn)return!0;if(S=Yn(S-.06,-1.5),w+=.06,b-=f0,g+=f0,S>=0)return!1;let E=Yn(0,(v-mh)/fh(-S)-u0),z=w<-.002?$r(uh,(v-dh)/fh(-w)):uh,x=-1,M=0,k=0;for(let A=y+b;;A+=f0){let H=c3(A),W=f3(A),R=E;for(;R<z;R+=u0){let D=p+H*R,N=_+W*R;if(D<n||N<o||D>=h||N>=d||!(i[Yn(0,lh((N-o)/s-.5))*t+Yn(0,lh((D-n)/r-.5))]>u3))break}let B=R<z?Yn(.1,R-u0):z;if(x>=0&&(B<z||x<z)){if(!f)return!0;let D=$r(B,x);for(let N of[dh,mh])for(let C of[D,z])for(let[T,L]of[[H,W],[M,k]]){if(!f.through(p+T*C,N,_+L*C))return!0;let P=$r(1,2*l.near/ch(C,N-v));if(f.through(p+T*C*P,v+(N-v)*P,_+L*C*P))return!0}}if(x=B,M=H,k=W,A>y+g)return!1}}}var{abs:hi,atan2:pi,ceil:ph,cos:d0,floor:La,max:Da,min:d3,PI:m0,sin:h0,sqrt:vh}=Math,vi=(e,t)=>vh(e*e+t*t),ro=300,jr=.5,m3=84,An=ph(m3/jr),h3=.06,p3=.1,p0=.06,v3=.2,x3=0;function xh(e,t=.02){let{N:n,x0:o,z0:r,cw:s,ch:a,h:i}=e,h=new Float32Array(ro*An),d=new Float32Array(ro),m=NaN,l=0,f=0,c=0,u=2*m0/ro,p=0,v=!0,_=0,y=new Float64Array(n*n).fill(-9);for(let k=0;k<n-1;k++)for(let A=0;A<n-1;A++){let H=k*n+A;y[H]=d3(i[H],i[H+1],i[H+n],i[H+n+1])}let b=new Float64Array(An),g=new Float64Array(An),w=new Int32Array(ro);function S(k){w[k]=_;let A=n-1,H=t+h3,W=d0(c+k*u),R=h0(c+k*u),B=-1/0,D=v,N=0;for(let C=0,T=k*An;C<An;C++,T++){let L=b[C],P=La((m+W*L-o)/s-.5),q=La((f+R*L-r)/a-.5),V=P<0||q<0||P>=A||q>=A?-9:y[q*n+P];if(V<H)B=-1/0,D=!1;else{let j=(V-p3-l)/g[C];j>B&&(B=j),D&&(N=g[C])}h[T]=B}d[k]=N}function E(k){if(!(k.y<t-.2))return!1;if(hi(k.x-m)+hi(k.y-l)+hi(k.z-f)<p0)return!0;m=k.x,l=k.y,f=k.z,_=++x3;let A=o+n*s,H=r+n*a;if(p=La(vi(Da(o-m,0,m-A),Da(r-f,0,f-H))/jr)*jr,v=p<4,c=-m0,u=2*m0/ro,!v){let W=pi((r+H)/2-f,(o+A)/2-m),R=d0(W),B=h0(W),D=0;for(let N of[o-m,A-m])for(let C of[r-f,H-f])D=Da(D,hi(pi(R*C-B*N,R*N+B*C)));c=W-D,u=2*D/(ro-1)}for(let W=0;W<An;W++)b[W]=p+(W+.5)*jr,g[W]=p+(W+1)*jr;return!0}function z(k){return k.bank>>1!==_&&(k.bank=_*2+(M(k)?1:0)),(k.bank&1)===1}let x={hides(k){return k.rim>>1!==_&&(k.rim=_*2+(M(k,v3)?1:0)),(k.rim&1)===1}};function M({min:k,max:A},H=0){let W=Da(k.x-m,0,m-A.x),R=Da(k.z-f,0,f-A.z),B=vi(W,R)-p0,D=La((B-p)/jr)-2;if(D<0||D>=An)return!1;let N=(k.x+A.x)/2-m,C=(k.z+A.z)/2-f,T=pi(C,N),L=vi(A.x-k.x,A.z-k.z)/2,P=vi(N,C);if(P<2*L)return!1;let q=L/vh(P*P-L*L),V=P+L,j=(A.y+H-l+p0)/B,$=v?T-c:pi(h0(T-c-u*ro/2),d0(T-c-u*ro/2))+u*ro/2,ee=La(($-q)/u)-1,oe=ph(($+q)/u)+1;if(!v&&(ee<0||oe>=ro))return!1;for(let J=ee;J<=oe;J++){let Q=(J%ro+ro)%ro;if(w[Q]!==_&&S(Q),!(h[Q*An+D]>j)||d[Q]&&V>d[Q]-1)return!1}return!0}return{from:E,hides:z,things:x}}function g3(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let m=0;m<o;m++)r[m]=t(n[m*3]);let s=4096,a=new Uint32Array(s+1),i=m=>Math.min(s-1,Math.max(0,m*s|0));for(let m=0;m<o;m++)a[i(r[m])+1]++;for(let m=0;m<s;m++)a[m+1]+=a[m];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),d=new Float32Array(o);for(let m=0;m<o;m++){let l=a[i(r[m])]++;h[l*3]=n[m*3],h[l*3+1]=n[m*3+1],h[l*3+2]=n[m*3+2],d[l]=r[m]}return e.setIndex(new ke(h,1)),d}var y3=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Ha=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function gh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,i=null,h=e,d=n,m=null,l=0;function f(p,v,_=!1){let y=p.geometry.index.count;if(m=_?Ru(p.geometry,v,e):null,i=m?null:g3(p.geometry,v),a=p,c(h,d),m){let b=null,g=p.geometry;p.onBeforeShadow=()=>{b={...g.drawRange},Hl(g,m,h,1,!0)},p.onAfterShadow=()=>{b&&g.setDrawRange(b.start,b.count),b=null}}console.info(`leaf cards: ${y/3} triangles sorted by seed; the main pass draws ${(p.geometry.drawRange.count/y*100).toFixed(0)} %`)}function c(p,v,_=!1){s.uLeafKeep.value=p,s.uLeafScale.value=v,m?Hl(a.geometry,m,p,l,_):a&&a.geometry.setDrawRange(0,y3(i,p))}function u(p,v=0){if(l=r?Ha(10,17,p)+Ha(18,30,p):Ha(Math.max(10,.017*v),Math.max(18,.034*v),p)+Ha(Math.max(28,.049*v),Math.max(52,.096*v),p),d=n*(1+.15*Math.min(l,1)+.33*Math.max(l-1,0)),r){let _=Ha(r.from,r.to,p);h=e+(r.keep-e)*_,d=Math.min(d,1.5)*(1+((r.scale||1)-1)*_)}return h}return{uniforms:s,attach:f,update:u,main:()=>c(h,d),mirror:()=>c(Math.min(t,h*(t/e)),r?d:o,!0),keep:e}}var yh=!1;function cn(e,t=!0){t&&!yh&&(yh=!0,xt({type:"error",message:e}));let n=document.getElementById("loading");n||(n=document.createElement("div"),n.id="loading",document.body.appendChild(n)),n.style.opacity=1,n.classList.add("failed"),n.textContent=e+" ";let o=document.createElement("button");o.textContent="Try again",o.style.font="inherit",o.style.marginLeft="8px",o.addEventListener("click",()=>location.reload()),n.appendChild(o)}function wh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function bh(e,t=()=>!1){addEventListener("error",()=>{wh()&&cn("The island could not load.")}),addEventListener("unhandledrejection",()=>{wh()&&cn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),cn("The graphics context was lost.",!t())}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Sh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function Mh(e,{phone:t,still:n,off:o,plain:r,ktx2Code:s,withTextures:a,decodeWorkers:i,room:h,letGo:d}){let m=t?2131348:2154468,l,f=!1;e.prefetch=()=>{if(f||n||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let c=qf(t);t&&s().catch(()=>{}),l=caches.open("isola-world").then(async u=>{if(await u.match(c))return null;let p=await fetch(c,{priority:"low"});if(!p.ok)return null;let v=0,y=await(p.body&&typeof TransformStream=="function"?new Response(p.body.pipeThrough(new TransformStream({transform(b,g){v+=b.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(v/m,1))),g.enqueue(b)}}))):p).blob();return y.size!==m?null:(u.put(c,new Response(y)).catch(()=>{}),y)}).catch(()=>null),l.then(()=>setTimeout(()=>{l=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let c=e.T={};e.progress=0;let u=l;l=null;let p,v=r;try{p=i();let _=import("./interior-GFOHNGDD.js");_.catch(()=>{}),t&&(v=await a());let{loadInterior:y}=await _;await y({...h(),approaching:u,loader:v,phone:t,marks:c,onProgress:b=>{e.T===c&&e.state==="loading"&&(e.progress=Math.max(e.progress,b))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Lo().show("100%",null),window.HOUSE_WALK.enter())}catch(_){e.state="failed",Lo().hide(),console.error("the house failed to load",_)}finally{e.pending&&(e.pending=!1,d()),p?.(),v!==r&&v.ktx2Loader.dispose()}}}var xi=8;function _h({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:xi},()=>new tt(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new tt(1,1,-1,-1)}},a=-1e9,i=NaN,h=NaN,d=()=>{for(let l of r)l.set(0,0,-1e4,0);a=-1e9};function m(l,f){if(s.uPartNow.value=f,Math.hypot(l.x-i,l.z-h)>2.5&&d(),i=l.x,h=l.z,l.y-e(l.x,l.z)>2.6)r[0].w=0;else{if(f-a>t&&r[0].w>0&&Math.hypot(l.x-r[1].x,l.z-r[1].y)>.05){for(let u=xi-1;u>1;u--)r[u].copy(r[u-1]);r[1].set(l.x,l.z,f,1),a=f}r[0].set(l.x,l.z,f,1)}let c=s.uPartBox.value;c.set(1e9,1e9,-1e9,-1e9);for(let u of r)u.w>0&&f-u.z<o&&(c.x=Math.min(c.x,u.x-n),c.y=Math.min(c.y,u.y-n),c.z=Math.max(c.z,u.x+n),c.w=Math.max(c.w,u.y+n))}return{uniforms:s,update:m,clear:d,on:s.uPartOn}}var gi=(e=.7,t=1.5)=>`
uniform vec4 uPart[${xi}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${xi-1}; i++) {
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
`;var Eh=3,zt=1,x0={desk:2.65,phone:3.1},S3=(e,t="desk")=>Math.pow(x0[t]/Math.max(e,x0[t]),1.45),v0=26,M3={desk:[[2.4,6],[3.8,5],[6,4],[9,4],[13,3],[18,3],[26,2]],phone:[[3,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2]]},zh={desk:2300,phone:820},_3=e=>M3[e].map(([t,n],o,r)=>{let s=o?r[o-1][0]:0;return{to:t,pairs:n,from:s,blades:Math.ceil(zh[e]*S3(s,e))}});function kh(e,t,n,o=320){let r=new Uint16Array(o*o*4),s=na.toHalfFloat;for(let i=0,h=0;i<o;i++)for(let d=0;d<o;d++){let m=e.x+(d+.5)/o*e.z,l=e.y+(i+.5)/o*e.w,f=t(m,l);r[h++]=s(f),r[h++]=s(f>-.06?Math.max(-.5,Math.min(1,n(m,l))):-.5),r[h++]=s(Df(m,l)[0]),r[h++]=s(Hf(m,l))}let a=new bn(r,o,o,ur,wn);return a.magFilter=a.minFilter=eo,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var E3={x:[3.04,6.36],z:[.8,1.62]},z3={x:[.44,1.3],z:[.8,1.35]},k3=`
uniform float uMost, uReach, uPx, uFull;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying vec2 vEdge; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }

void bladeAt(float t,vec2 way,float bend,vec2 blown,float wedge,out vec3 lies,out vec3 look){
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); lies=vec3(lie,max(t*(1.-.10*bend*t-.24*bend*bend*t*t)*sqrt(max(1.-.42*dot(lie,lie),.05)),.04*t));
  look=vec3(mix((1.-pow(t,2.4))*mix(.46,1.,smoothstep(0.,.40,t)),1.08*(1.-t),wedge),smoothstep(.04,.64,t),t*t);
}
float pointAt(float k,float pairs){ float t=min(k/(pairs-1.),1.);
  #ifndef EASED
  t=1.-pow(1.-t,1.3);
  #endif
  return t; }

float fullOf(float pairs){
  #ifdef EASED
  return 1.;
  #else
  return pairs<2.5?1.22:pairs<3.5?1.14:pairs<4.5?1.03:1.;
  #endif
}
void main(){



  float next_=floor(position.z*.1), own_=position.z-10.*next_, ease_=next_>1.?fract(aSquare.w)/.99:0.; if(next_<2.)next_=own_;
  float t=mix(pointAt(position.x,own_),pointAt(position.x,next_),ease_), wedge=own_<2.5?1.:next_<2.5?ease_:0., side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vEdge=vec2(0.); vAcross=side;

  // blades in five stand loose, and the rest belong to one of the square's ${v0} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${v0}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${v0}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x, over_=0., in_=worn>.002?walkEdge(root):-1.; vec2 off_=vec2(0.);

  if(worn>.004){ vec2 rise_=vec2(dot(footTraffic(root+vec2(.12,0.)),vec2(.69,.31)),dot(footTraffic(root+vec2(0.,.12)),vec2(.69,.31)))-worn; float steep=length(rise_); over_=smoothstep(.004,.030,steep); off_=rise_/max(steep,1e-4); }
  if(in_>-.36){ if(in_>.030*tough-.012)return; held=mix(1.,.62,smoothstep(-.34,-.03,in_))*(.80+.40*tuft.y); sink=0.; }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10), draw=.45*fract(tuft.y*5.31+t2.z)+.55*fract(h.x*7.31+g.y*3.7);

  float kind=fract(t2.y*7.13+t2.x*3.1), fine_=step(.52,kind)*step(kind,.74), arch=step(.74,kind)*step(kind,.86)*(1.-smoothstep(.0,.004,worn)), leaf=step(.93,kind);

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.275+.110*h.x)*(.66+.36*tuft.z*tuft.z+.18*tuft.x)*(.70+.50*swell)*mix(.74,1.12,hill)*held*(1.-.34*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.94,1.,smoothstep(.05,.36,soil.r))*mix(.86,1.06,rim*(2.-rim));

  vec2 home_=vec2(.6436*root.x-.7654*(root.y+1.),.7654*root.x+.6436*(root.y+1.)); float bank_=max(${[E3,z3].map(({x:e,z:t})=>`min(min(home_.x-(${e[0].toFixed(2)}),${e[1].toFixed(2)}-home_.x),min(${t[1].toFixed(2)}-home_.y,home_.y-${(t[0]-.4).toFixed(2)}))`)});
  L*=1.-.57*smoothstep(0.,.17,bank_+.07*(t2.y-.5));
  L*=mix(.54,1.,draw)*(1.-.26*fine_+.30*arch-.52*leaf)*mix(.80,1.,mass);

  float low_=fract(g.z*41.7+h.x*3.1);
  #ifdef EASED
  L*=mix(.52,1.,smoothstep(0.,.42,low_));
  #else
  L*=mix(.50,1.,smoothstep(0.,.34,low_));
  #endif

  if(L<mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;

  float a=${Bf.toFixed(3)}+.42*sin(.21*root.x+.13*root.y)+.30*sin(.37*root.y-.16*root.x+1.7)+COMBED*(.55*(t2.x-.5)+.95*(h.z-.5)); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.22*out_*smoothstep(.0,.05,length(from))+.001);
  float bend=.46+.42*h.y*h.y*COMBED+.22*tuft.x+.26*arch;

  if(over_>0.){ way=normalize(mix(way,off_,.30*over_)+.001); bend*=1.-.35*over_; }

  if(soil.g<.34){ vec2 e=vec2(.16,0.), free=vec2(texture2D(uTurf,(root+e.xy-uGroundBox.xy)/uGroundBox.zw).g,texture2D(uTurf,(root+e.yx-uGroundBox.xy)/uGroundBox.zw).g)-soil.g; float near_=1.-smoothstep(.12,.34,soil.g); way=normalize(mix(way,free/max(length(free),1e-4),.80*near_)+.001); }

  vec4 air=texture2D(uGrassTex,(root-uGrassMin)/uGrassSize); float speed=air.b;
  float along=dot(root,uGustDir.xy), over=dot(root,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7)); crest*=crest*(1.5-.5*crest);
  float gust=crest*smoothstep(.45,1.05,speed/max(uWindMean*.62,.25))*smoothstep(.3,1.2,uWindMean)*min(uGrassLean*.1,1.);
  vec2 blown=air.rg*uGrassLean*(1.04+.68*h.y)*(1.+.7*gust); blown*=inversesqrt(1.+dot(blown,blown)/(.36*.36));

  float beat=uWt*(1.5+h.x)+6.2831853*h.y; blown+=(uGustDir.xy*sin(beat)+vec2(-uGustDir.y,uGustDir.x)*.25*sin(beat*.79+1.3))*min(uGrassFlut*speed,.12)*.24*(.15+1.1*gust)+partPush(root)*.62;
  blown*=min(1.,.80/max(length(blown),1e-4));
  vec3 lies, look; bladeAt(t,way,bend,blown,wedge,lies,look);
  vec3 at=vec3(root.x+L*lies.x,soil.r+sink-.014+L*lies.z,root.y+L*lies.y);

  vec2 v=off/max(length(off),.01), cross_=vec2(-v.y,v.x), flat_=vec2(-way.y,way.x); flat_*=clamp(3.*dot(flat_,cross_),-1.,1.);
  float broad=max(.0040*(.62+.62*h.z*h.z+.26*tuft.y)*(1.-.34*fine_+.12*arch+.75*leaf)*min(inversesqrt(share),2.3),.58*uPx*d);
  #ifdef EASED
  broad*=mix(mix(1.02,1.38,smoothstep(2.6,5.,d)),1.62,smoothstep(1.8,3.6,d)*(1.-smoothstep(5.,8.,d)))*mix(.62,1.,smoothstep(.07,.25,L));
  #else
  broad*=1.06;
  #endif
  broad*=mix(look.x,2.*sqrt(max(t*(1.-t),0.)),leaf*(1.-wedge))*mix(fullOf(own_),fullOf(next_),ease_);
  broad*=grow*(2.-grow)*(1.+.40*over_)*mix(.38,1.,smoothstep(.03,.17,L));

  float bare=smoothstep(-.02,.05,in_)*(1.-smoothstep(.02,.36,t)); broad*=1.-.25*bare;
  broad=max(broad,.55*uPx*d*(1.-smoothstep(.75,1.,t))*smoothstep(0.,.5,grow));
  broad*=mix(.30,1.,smoothstep(.35,1.9,d));
  at.xz+=normalize(mix(flat_,cross_,.62))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.990,h.x)*.55*mass*mass);
  vec2 sod_=root-off_*.34*over_; c=groundPaint(sceneMeadowPigment(c,sod_),sod_);

  float light_=smoothstep(.60,.66,mix(.80,1.,mass)*draw), mid_=smoothstep(.39,.45,draw+.06*mass);
  float deep=look.y, thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach)), most=mix(.86,1.,thick)*seen;
  vec3 tone=mix(mix(mix(vec3(.24,.42,.34),vec3(.76,.95,.56),mass),mix(vec3(.36,.57,.40),vec3(1.14,1.34,.76),mass),mid_),mix(vec3(.54,.79,.48),vec3(1.60,1.80,.98),mass),light_);

  c*=mix(mix(vec3(.32,.51,.46),vec3(1.22,1.34,.88),mass)*mix(vec3(.70,.80,.82),vec3(1.),smoothstep(3.,13.,d)),mix(mix(vec3(.11,.23,.27),vec3(.34,.52,.36),mass),tone,deep),most); c=mix(c,vec3(.36,.285,.125),.55*bare);
  c*=turfSecond(stand,mass)*turfAir(stand,mass);
  c+=vec3(.034,.040,.010)*light_*mass*t*t*seen;
  vEdge=vec2(step(.72,fract(h.y*5.17+h.z))*light_,.55+.45*light_)*seen*smoothstep(.12,.40,t);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*through*through*through*t;
  c+=vec3(.052,.074,.004)*mass*seen*smoothstep(.30,.95,t)*(1.-smoothstep(2.5,7.,d))*(.45+.55*mid_);
  c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit));
}
`,T3=`
varying vec3 vC; varying vec2 vEdge; varying float vAcross;
void main(){

  float w=max(fwidth(vAcross),1e-4), fold=smoothstep(-w,w,vAcross-.08), rim=smoothstep(-w,w,vAcross-.58);
  float lock=(1.-smoothstep(.10,.30,w))*smoothstep(.30,.52,abs(fract(vAcross*1.45+.30)-.5));
  gl_FragColor=vec4(vC*(1.-.13*vEdge.y*(1.-fold)+.42*vEdge.x*rim)*(1.-.34*lock),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,R3=[],yi=[],A3=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function L3(e,t,n,o,r){for(let s=0;s<e.length;s++){let{normal:a,constant:i}=e[s];if(!(a.x*(t+(a.x>0?zt+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?zt+.35:-.35))+i>0))return!1}return!0}function D3(e,t){let n=e.image.width,o=e.image.data,r=na.fromHalfFloat,s=c=>Math.floor((t.x+(c+.5)/n*t.z)/zt),a=c=>Math.floor((t.y+(c+.5)/n*t.w)/zt),i=s(0),h=a(0),d=s(n-1)-i+1,m=a(n-1)-h+1,l=new Float64Array(d*m).fill(1/0),f=new Float64Array(d*m).fill(-1/0);for(let c=0;c<n;c++)for(let u=0;u<n;u++){let p=(c*n+u)*4,v=r(o[p]);if(r(o[p+1])<=0||v<.05)continue;let _=(s(u)-i)*m+a(c)-h;l[_]=Math.min(l[_],v),f[_]=Math.max(f[_],v)}return{a:i,c:h,w:d,h:m,low:l,high:f}}function H3(e,t,n,o,r){let{a:s,c:a,w:i,h,low:d,high:m}=o,l=n.at(-1).to,f=0,c=Math.max(s,Math.floor((e.x-l)/zt)),u=Math.min(s+i-1,Math.floor((e.x+l)/zt)),p=Math.max(a,Math.floor((e.z-l)/zt)),v=Math.min(a+h-1,Math.floor((e.z+l)/zt));for(let _=c;_<=u;_++)for(let y=p;y<=v;y++){let b=_*zt,g=y*zt,w=Math.max(b-e.x,0,e.x-b-zt),S=Math.max(g-e.z,0,e.z-g-zt);if(w*w+S*S>l*l*1.0001)continue;let E=(_-s)*h+y-a,z=d[E],x=m[E];if(x<z)continue;let M=Math.max(z-e.y,0,e.y-x),k=Math.sqrt(w*w+M*M+S*S);if(k>=l||t&&!L3(t,b,g,z,x))continue;let A=R3[f]||={x:.5,z:.5,d:.5,level:0},H=0;for(;H<n.length&&!(k<n[H].to);)H++;A.x=b,A.z=g,A.d=k,A.level=H,yi[f++]=A}yi.length=f,yi.sort(A3);for(let _=0;_<f;_++)r(yi[_]);return f}var B3=(e,{from:t,to:n})=>{let o=Math.max(t,.4*n),r=Math.min(1,Math.max(0,(e-o)/(.99*n-o)));return r*r*(3-2*r)};function Th(e,t,n,o){t.uTurf.value=n;let r=_3(e),s=new On,a=new Ee,i=new At,h=new ze;s.name="fine_turf";let d=new ot({side:Ke,defines:{SHADE_AT_POINTS:1,COMBED:e==="phone"?".62":"1.",...e==="phone"?{EASED:1}:{}},vertexShader:Mn+Xo+vs+gi()+Fr+vd+Qs+k3,fragmentShader:T3,uniforms:{...t,uMost:{value:zh[e]},uReach:{value:r.at(-1).to},uFull:{value:x0[e]},uPx:{value:.001}}});d.name="fine turf";let m=D3(n,o),l=(y,b)=>(Math.round(y/zt)-m.a)*m.h+Math.round(b/zt)-m.c,f=r.map((y,b)=>{let g=new Ic,w=r[b+1],S=y.pairs+(w&&w.pairs<y.pairs?10*w.pairs:0),E=[],z=[],x=Math.ceil(Math.PI*((y.to/zt+1.5)**2-Math.max(0,y.from/zt-1)**2));for(let A=0;A<y.pairs;A++)E.push(A,-1,S,A,1,S),A&&(z.push(A*2-2,A*2-1,A*2),A<y.pairs-1&&z.push(A*2-1,A*2+1,A*2));g.setAttribute("position",new ut(E,3)),g.setIndex(z);let M=new Wc(new Float32Array(x*4),4,!1,y.blades);M.setUsage(ns),g.setAttribute("aSquare",M),g.instanceCount=0;let k=new He(g,d);return k.name="fine_turf",k.frustumCulled=k.castShadow=k.matrixAutoUpdate=!1,k.raycast=()=>{},k.renderOrder=-1,k.layers.set(Eh),s.add(k),{m:k,g,squares:M,most:x,count:0,blades:y.blades}}),c=()=>{for(let y of f)y.m.visible=y.count>0,y.g.instanceCount=y.count*y.blades,y.count&&(y.squares.clearUpdateRanges(),y.squares.addUpdateRange(0,y.count*4),y.squares.needsUpdate=!0)},u=({x:y,z:b,d:g,level:w})=>{let S=f[w];if(S.count>=S.most)return;let E=Math.sin(y*12.9898+b*78.233)*43758.5453,z=S.squares.array,x=S.count++*4;z[x]=y,z[x+1]=b,z[x+2]=E-Math.floor(E),z[x+3]=S.blades+.99*B3(g,r[w])},p=new Map,v=(y,b)=>{let g=l(y,b),w=p.get(g);return w||p.set(g,w=new Ve(new Y(y-.35,m.low[g]-.05,b-.35),new Y(y+zt+.35,m.high[g]+.5,b+zt+.35))),w},_={group:s,levels:r,material:d,on:!0,squares:0,update(y,b){if(s.visible=_.on&&y.position.y<24,!!s.visible){y.layers.enable(Eh),y.updateMatrixWorld(),i.setFromProjectionMatrix(a.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse)),b.getDrawingBufferSize(h),d.uniforms.uPx.value=2/(y.projectionMatrix.elements[5]*h.y);for(let g of f)g.count=0;_.squares=H3(y.position,i.planes,r,m,u),c()}},cut(y){if(!(!y||!s.visible)){_.squares=0;for(let b of f){let g=b.squares.array,w=0;for(let S=0;S<b.count;S++){let E=S*4;y.hides(v(g[E],g[E+1]))||(w!==S&&g.copyWithin(w*4,E,E+4),w++)}b.count=w,_.squares+=w}c()}}};return _}function W3(e){let t={},n=[];for(let[o,[r,s,a]]of Object.entries(jm)){let i=r*s,h=a==="b",d=new Uint8Array((h?e.nb:e.nv)*i);n.push({name:o,dst:d,stride:i,blade:h}),t[o]=d.buffer}return{views:t,put(o,r){let s=e.segments[o];for(let{name:a,dst:i,stride:h,blade:d}of n)i.set(new Uint8Array(r[a]),(d?s.b0:s.v0)*h)}}}var Rh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function P3(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let s=Vm(e),a=s.segments,i=Math.min(a.length,o),h=W3(s),d=async()=>{let f=Um(l0(s,e));for(let[c,u]of a.entries()){await new Promise(_=>setTimeout(_,0));let{a:p,b:v}=i0(s,e,t,u);h.put(c,$m(f,s.params,u,p,v,r))}return{header:s,views:h.views}};if(!n||i<1||typeof Worker>"u")return d();let m=[],l;try{await new Promise((f,c)=>{let u=0,p=0;l=Ms(15,()=>c(new Error("the workers say nothing")));let v=_=>{if(u>=a.length)return;let y=u++,{a:b,b:g}=i0(s,e,t,a[y]),w={i:y,seg:a[y],params:s.params,twins:r,a:Rh(b),b:Rh(g)};_.tables||(w.tables=l0(s,e).slice(),_.tables=!0),_.postMessage(w,[w.a.rans.buffer,w.a.bits.buffer,...w.b?[w.b.rans.buffer,w.b.bits.buffer]:[],...w.tables?[w.tables.buffer]:[]])};for(let _=0;_<i;_++){let y=new Worker(n,{type:"module"});y.onmessage=({data:b})=>{if(l.heard(),b.error){c(new Error("meadow worker: "+b.error));return}try{h.put(b.i,b.views)}catch(g){c(g);return}++p===a.length?f():v(y)},y.onerror=b=>c(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),m.push(y),v(y)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),d()}finally{l?.end();for(let f of m)f.terminate()}return{header:s,views:h.views}}var wi=class{constructor(t,n){this.name=s0,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[s0];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return P3(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(o=>o.views[n.stream])):null}};var Ln=e=>+(e/1048576).toFixed(1),bi="isola-visit";function Ah(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function N3(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,a=0;for(let h of Object.values(s.attributes)){let d=h.isInterleavedBufferAttribute?h.data:h;t.has(d)||(t.add(d),a+=(h.isInterleavedBufferAttribute?d.stride*d.count:h.count*h.itemSize)*Ah(h))}s.index&&!t.has(s.index)&&(t.add(s.index),a+=s.index.count*Ah(s.index)),n+=a;let i=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[i]=(o[i]||0)+a}),{bytes:n,by:o}}function O3(e,t=[]){let n=new Set,o=0,r=[],s=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let i=a.image,h=i.width||0,d=i.height||0;if(!h||!d)return;let m=h*d*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=m,r.push({name:a.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:d,mb:Ln(m)})};e.traverse(a=>{let i=a.material?[].concat(a.material):[];for(let h of i){for(let d of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(h[d]);if(h.uniforms)for(let d of Object.values(h.uniforms))s(d&&d.value)}});for(let a of t)s(a);return r.sort((a,i)=>i.mb-a.mb),{bytes:o,list:r}}function Lh(e){let{renderer:t,scene:n}=e,o=[],r=!1,s=null;try{let m=localStorage.getItem(bi);(m==="loading"||m==="ready")&&(s="died while "+m),localStorage.setItem(bi,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(bi,"left")}catch{}});let a=null,i=-1e9,h=(m=!0)=>{let l=performance.now();(m||!a||l-i>1e4)&&(a={geo:N3(n),tex:O3(n,e.extraTextures||[])},i=l);let{geo:f,tex:c}=a,u=(e.targets?e.targets():[]).map(S=>({...S,mb:Ln(S.w*S.h*S.bpp)})),p=+u.reduce((S,E)=>S+E.mb,0).toFixed(1),v=o.slice().sort((S,E)=>S-E),_=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,y=performance.memory?Ln(performance.memory.usedJSHeapSize):null,b=e.load?e.load():{},g=S=>b[S]===void 0?null:Math.round(b[S]-b.t0),w=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[w.width,w.height],css:[innerWidth,innerHeight],geometryMB:Ln(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((S,E)=>E[1]-S[1]).slice(0,12).map(([S,E])=>[S,Ln(E)])),texturesMB:Ln(c.bytes),textures:c.list.slice(0,12),targetsMB:p,targets:u,totalMB:+(Ln(f.bytes)+Ln(c.bytes)+p+(y||0)).toFixed(0),heapMB:y,frame:_,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>h(!0);let d=null;if(e.overlay){d=document.createElement("pre"),d.id="stats",d.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(d);let m=()=>{let l=h(!1),f=l.tier||{};d.textContent=[`${l.build}  ${f.memory?"phone tier":"desktop tier"}${f.touch?" touch":""}  dpr ${l.dpr}  ${l.canvas[0]}x${l.canvas[1]}`,`gpu  geo ${l.geometryMB} + tex ${l.texturesMB} + targets ${l.targetsMB}${l.heapMB!=null?" + heap "+l.heapMB:""} = ${l.totalMB} MB`,`frame ${l.frame?l.frame.median+" ms (p90 "+l.frame.p90+")":"-"}  programs ${l.programs}${f.applied&&f.applied.length?"  ladder "+JSON.stringify(f.applied):""}`,`load  fetch ${l.load.fetched}  parse ${l.load.parsed}  build ${l.load.visited}  ready ${l.load.ready} ms  meadow ${l.load.meadowReady} ms`,l.lastVisit?`last visit: ${l.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(m,1e3),setTimeout(m,100)}return{frame(m){m>0&&m<500&&(o.push(m),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(bi,"ready")}catch{}},snapshot:h}}var C3=.7,Dh=.7,Hh=1.3,F3=1.5,g0=.25,I3=[2,3];function Bh({camera:e,grid:t,eye:n=1.8,pad:o=C3}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function s(u){let v=u.geometry.attributes.position;u.updateWorldMatrix(!0,!1);let _=new Y,y=new Ve().setFromObject(u),b={N:112,x0:y.min.x,z0:y.min.z,cw:(y.max.x-y.min.x)/112,ch:(y.max.z-y.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){_.fromBufferAttribute(v,g).applyMatrix4(u.matrixWorld);let w=Math.min(111,Math.max(0,Math.floor((_.x-b.x0)/b.cw))),E=Math.min(111,Math.max(0,Math.floor((_.z-b.z0)/b.ch)))*112+w;_.y>b.h[E]&&(b.h[E]=_.y)}for(let g=0;g<6;g++){let w=b.h.slice();for(let S=0;S<112;S++)for(let E=0;E<112;E++){let z=S*112+E;if(w[z]>-1e8)continue;let x=-1e9;for(let[M,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let A=E+M,H=S+k;if(A<0||H<0||A>=112||H>=112)continue;let W=w[H*112+A];W>x&&(x=W)}x>-1e8&&(b.h[z]=x)}}for(let g=0;g<12544;g++)b.h[g]<-1e8&&(b.h[g]=0);r.grid=b}function a(u,p){let v=r.grid;if(!v)return 0;let _=(u-v.x0)/v.cw-.5,y=(p-v.z0)/v.ch-.5;if(_<-1||y<-1||_>v.N||y>v.N)return 0;let b=Math.min(v.N-2,Math.max(0,Math.floor(_))),g=Math.min(v.N-2,Math.max(0,Math.floor(y))),w=Math.min(1,Math.max(0,_-b)),S=Math.min(1,Math.max(0,y-g)),E=v.h,z=v.N,x=E[g*z+b]*(1-w)+E[g*z+b+1]*w,M=E[(g+1)*z+b]*(1-w)+E[(g+1)*z+b+1]*w;return x*(1-S)+M*S}let i=new Y,h=new Y;function d(u,p,v){u.updateWorldMatrix(!0,!1),u.geometry.computeBoundingBox();let _=new Y;u.matrixWorld.decompose(new Y,new pt,_);let y=u.geometry.boundingBox.clone();y.min.x-=p/_.x,y.max.x+=p/_.x,y.min.y-=p/_.y,y.max.y+=p/_.y,y.min.z-=p/_.z,y.max.z+=p/_.z,r.boxes.push({mat:u.matrixWorld.clone(),inv:u.matrixWorld.clone().invert(),bb:y,tag:v})}function m(u,p){u.updateWorldMatrix(!0,!1);let v=u.geometry.attributes.position,_=new Y,y=[],b=0,g=0,w=-1e9;for(let W=0;W<v.count;W+=Math.max(1,Math.floor(v.count/2e3)))_.fromBufferAttribute(v,W).applyMatrix4(u.matrixWorld),y.push([_.x,_.z]),b+=_.x,g+=_.z,w=Math.max(w,_.y);b/=y.length,g/=y.length;let S=0,E=0,z=0;for(let[W,R]of y)S+=(W-b)**2,E+=(W-b)*(R-g),z+=(R-g)**2;let x=.5*Math.atan2(2*E,S-z),M=Math.cos(x),k=Math.sin(x),A=1e9,H=-1e9;for(let[W,R]of y){let B=(W-b)*M+(R-g)*k;A=Math.min(A,B),H=Math.max(H,B)}r.lines.push({ax:b+M*A,az:g+k*A,bx:b+M*H,bz:g+k*H,r:p,top:w+p})}function l(u,p){let v=u.dot(p);v<0&&u.addScaledVector(p,-v)}function f(u){let p=1e9;for(let _ of r.boxes)p=Math.min(p,_.bb.clampPoint(i.copy(u).applyMatrix4(_.inv),i).applyMatrix4(_.mat).distanceTo(u));for(let _ of r.lines){let y=_.bx-_.ax,b=_.bz-_.az,g=Math.min(1,Math.max(0,((u.x-_.ax)*y+(u.z-_.az)*b)/(y*y+b*b||1)));p=Math.min(p,Math.hypot(Math.max(0,Math.hypot(u.x-_.ax-g*y,u.z-_.az-g*b)-_.r),Math.max(0,u.y-_.top)))}let v=r.trunk;return v&&(p=Math.min(p,Math.hypot(Math.max(0,Math.hypot(u.x-v.x,u.z-v.z)-v.r),Math.max(0,u.y-v.top)))),p}function c(u,p=!1){let v=e.position;if(!p)for(let w of r.boxes){if(i.copy(v).applyMatrix4(w.inv),!w.bb.containsPoint(i))continue;let S=[i.x-w.bb.min.x,w.bb.max.x-i.x,1/0,w.bb.max.y-i.y,i.z-w.bb.min.z,w.bb.max.z-i.z],E=0;for(let z=1;z<6;z++)S[z]<S[E]&&(E=z);E===0?i.x=w.bb.min.x:E===1?i.x=w.bb.max.x:E===3?i.y=w.bb.max.y:E===4?i.z=w.bb.min.z:i.z=w.bb.max.z,v.copy(i.applyMatrix4(w.mat)),u&&(h.set(E===0?-1:E===1?1:0,E===3?1:0,E===4?-1:E===5?1:0).transformDirection(w.mat),l(u,h))}for(let w of r.lines){if(v.y>w.top)continue;let S=w.bx-w.ax,E=w.bz-w.az,z=S*S+E*E||1,x=Math.min(1,Math.max(0,((v.x-w.ax)*S+(v.z-w.az)*E)/z)),M=v.x-(w.ax+x*S),k=v.z-(w.az+x*E),A=Math.hypot(M,k);if(A<w.r){let H=w.r/Math.max(A,1e-4);v.x=w.ax+x*S+M*H,v.z=w.az+x*E+k*H,u&&A>1e-4&&l(u,h.set(M/A,0,k/A))}}let _=r.trunk;if(_&&v.y<_.top){let w=v.x-_.x,S=v.z-_.z,E=Math.hypot(w,S);if(E<_.r){let z=_.r/Math.max(E,1e-4);v.x=_.x+w*z,v.z=_.z+S*z,u&&E>1e-4&&l(u,h.set(w/E,0,S/E))}}if(p)return;let y=f(v);r.close=y<I3[r.close?1:0];let b=r.close?Math.min(e.near,g0):r.was&&!r.hold?F3:e.near;r.was=r.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let g=Math.max(1.2,a(v.x,v.z)+r.eye);v.y<g&&(v.y=g,u&&u.y<0&&(u.y=0))}return{COLLIDE:r,solid:f,groundY:a,registerBox:d,registerLine:m,buildGroundGrid:s,collideCamera:c}}function q3(e,t){e?.addEventListener("animationend",n=>{n.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}function Wh({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:s,fov0:a,touchFirst:i,onHeroKey:h,groundY:d=null,locked:m=()=>!1}){let l=o,f=0,c={on:!0,vel:new Y,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function u(){let D=new Y;e.getWorldDirection(D),c.pitch=Math.asin(io.clamp(D.y,-1,1)),c.yaw=Math.atan2(-D.x,-D.z),c.roll=0,c.vel.set(0,0,0),c.lookX=c.lookY=0}let p={f:0,r:0},v=!1;function _(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,l.setAttribute("aria-label","Drag to look around. Use the stick to move."),q3(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let y=D=>{D.pointerId===c.dragId&&(c.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",D=>{if(!(m()||!c.on||D.button>1)&&(D.pointerType==="touch"&&_(),!c.drag)){c.drag=!0,c.dragId=D.pointerId,c.lastX=D.clientX,c.lastY=D.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(D.pointerId)}catch{}}}),addEventListener("pointermove",D=>{if(m()||!c.on||!c.drag||D.pointerId!==c.dragId)return;let N=D.pointerType==="touch"?.003:.0016,C=T=>Math.max(-150,Math.min(150,T));c.lookX-=C(D.clientX-c.lastX)*N,c.lookY-=C(D.clientY-c.lastY)*N,c.lastX=D.clientX,c.lastY=D.clientY}),addEventListener("pointerup",y),addEventListener("pointercancel",y),n.addEventListener("lostpointercapture",y),n.addEventListener("contextmenu",D=>{D.preventDefault(),c.drag&&y({pointerId:c.dragId})});let b=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function w(D){let N=D.clientX-g.cx,C=D.clientY-g.cy,T=Math.hypot(N,C),L=Math.min(T/g.R,1),P=T>0?N/T:0,q=T>0?C/T:0,V=L<.12?0:(L-.12)/.88;p.r=P*V,p.f=-q*V,b.style.transform=`translate(${(P*L*g.R).toFixed(1)}px, ${(q*L*g.R).toFixed(1)}px)`}function S(D){D&&D.pointerId!==g.id||(g.id=-1,p.f=p.r=0,r.classList.remove("live"),b.style.transform="")}r.addEventListener("pointerdown",D=>{if(m()||g.id>=0)return;_();let N=r.getBoundingClientRect();g.cx=N.left+N.width/2,g.cy=N.top+N.height/2,g.id=D.pointerId,r.classList.add("live");try{r.setPointerCapture(D.pointerId)}catch{}w(D),D.preventDefault()}),r.addEventListener("pointermove",D=>{D.pointerId===g.id&&w(D)}),r.addEventListener("pointerup",S),r.addEventListener("pointercancel",S),r.addEventListener("lostpointercapture",S),i&&_();function E(D){if(m())return;let C=D>0&&Math.abs(c.lookX)+Math.abs(c.lookY)<1e-7&&!B()?1:1-Math.exp(-D*14),T=c.lookX*C,L=c.lookY*C;c.lookX-=T,c.lookY-=L,c.yaw+=T,c.pitch=io.clamp(c.pitch+L,-1.25,1.25);let P=c.yaw,q=c.pitch,V=Math.cos(q);c.push.f=(M.w?1:0)-(M.s?1:0)+p.f,c.push.r=(M.d?1:0)-(M.a?1:0)+p.r;let j=c.ground,$=j&&j.update(e.position,D),ee=!!($&&$.walk),oe=ee?A.set(-Math.sin(P),0,-Math.cos(P)):A.set(-Math.sin(P)*V,Math.sin(q),-Math.cos(P)*V),J=H.set(Math.cos(P),0,-Math.sin(P)),Q=W.set(0,0,0);M.w&&Q.add(oe),M.s&&Q.sub(oe),M.d&&Q.add(J),M.a&&Q.sub(J),(p.f||p.r)&&Q.addScaledVector(oe,p.f).addScaledVector(J,p.r);let ae=Q.lengthSq()>0,ce=d?d(e.position.x,e.position.z):0,re=ce>.15?1-Math.min(1,Math.max(0,(e.position.y-ce-6)/14)):0,me=$?$.speed:18,Z=me+(Math.min(me,9)-me)*re;if(ae){let G=Q.length();Q.multiplyScalar(Z*Math.min(G,1)/G)}let te=ae?4:6;if(ae&&(f+=D,f>=.65&&l.classList.add("used")),c.vel.lerp(Q,1-Math.exp(-D*te)),!ae&&c.vel.lengthSq()<1e-4&&c.vel.set(0,0,0),e.position.addScaledVector(c.vel,D),ee)j.constrain(e.position,c.vel,D);else{e.position.y<1.2&&(e.position.y=1.2,c.vel.y<0&&(c.vel.y=0));let G=e.position.x-14.5,I=e.position.z,U=Math.hypot(G,I);U>300&&(e.position.x=14.5+G*300/U,e.position.z=I*300/U)}c.roll=0,e.rotation.set(q,P,0,"YXZ"),j?.guiding||s(c.vel,ee),t.target.copy(e.position).addScaledVector(oe,60)}let z=new Set(["w","a","s","d"]);function x(D){return D instanceof Element&&!!D.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",D=>{if(m()||D.repeat||D.isComposing||D.metaKey||D.ctrlKey||D.altKey||x(D.target))return;let N=D.key.toLowerCase();if(N==="h"){c.ground?.guiding||h();return}z.has(N)&&(M[N]=!0,l.querySelector(`[data-key="${N}"]`).classList.add("held"),D.preventDefault())}),addEventListener("keyup",D=>{let N=D.key.toLowerCase();z.has(N)&&(M[N]=!1,l.querySelector(`[data-key="${N}"]`).classList.remove("held"))});let M={w:!1,a:!1,s:!1,d:!1};function k(){for(let D in M)M[D]=!1;l.querySelectorAll(".held").forEach(D=>D.classList.remove("held")),c.drag=!1,document.body.classList.remove("dragging"),c.lookX=c.lookY=0,c.vel.set(0,0,0),S()}addEventListener("blur",k),addEventListener("focusin",D=>{x(D.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let A=new Y,H=new Y,W=new Y;function R(D){if(m()||!(M.w||M.a||M.s||M.d)||(e.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6))return;A.normalize(),H.set(-A.z,0,A.x);let N=Math.max(t.getDistance(),8)*.2*D;W.set(0,0,0),M.w&&W.addScaledVector(A,N),M.s&&W.addScaledVector(A,-N),M.d&&W.addScaledVector(H,N),M.a&&W.addScaledVector(H,-N),e.position.add(W),t.target.add(W);let C=t.target.x-14.5,T=t.target.z,L=Math.hypot(C,T);if(L>260){let P=260/L,q=new Y(C*(P-1),0,T*(P-1));t.target.add(q),e.position.add(q)}}function B(){return M.w||M.a||M.s||M.d||!!(p.f||p.r)||c.drag||c.vel.lengthSq()>1e-4||Math.abs(c.lookX)+Math.abs(c.lookY)>1e-4}return{FLY:c,MOVE:p,KEYS:M,syncFromCamera:u,fly:E,walk:R,releaseMovement:k,enableTouch:_,active:B,get touchActive(){return v}}}function Ph({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:s,onDprChange:a,light:i=!1,hooks:h={}}){let d=n||t.get("tier")==="phone"||i;d&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let m=R=>Math.min(R,i?1:d?1.5:2),l=m(devicePixelRatio),f=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||l,l)):l,c=f(),u=d?2e6:42e5,p=R=>{let B=innerWidth*innerHeight*R*R;return B>u?R*Math.sqrt(u/B):R},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:d?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},_=1/0;function y(){e.setDrawingBufferSize(innerWidth,innerHeight,p(c)),a()}function b(R){c=R,y()}let g,w=!1;function S(){clearTimeout(g),w=!1,g=setTimeout(()=>{w=innerWidth>0&&innerHeight>0},100)}function E(){return w?(w=!1,y(),!0):!1}function z(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{l=m(devicePixelRatio),c=Math.min(f(),_),S(),z()},{once:!0})}z();function x(R){let B=[];if(R.dpr!==void 0){if(R.dpr>=c)return null;let D=_;_=R.dpr,b(Math.min(c,_)),B.push(()=>{_=D,b(Math.min(f(),_))})}if(R.mirror){let D=s();if(!D)return null;let N=D.width;D.setSize(R.mirror,R.mirror),B.push(()=>D.setSize(N,N))}if(R.shadow){let D=r.shadow;r.shadow=Math.min(r.shadow||4096,R.shadow),B.push(()=>{r.shadow=D})}if(R.mirrorHalf){let D=r.mirrorHalf;r.mirrorHalf=!0,B.push(()=>{r.mirrorHalf=D})}if(R.shadowHold){let D=r.shadowHold;r.shadowHold=!0,B.push(()=>{r.shadowHold=D})}if(R.kuwHalf&&h.kuwHalf){let D=h.kuwHalf(!0);B.push(()=>h.kuwHalf(D))}if(R.samples!==void 0&&h.samples){let D=h.samples(R.samples);B.push(()=>h.samples(D))}if(R.bladeNear!==void 0&&h.bladeNear){let D=h.bladeNear(R.bladeNear);B.push(()=>h.bladeNear(D))}return v.applied.push(R),console.info("tier: "+JSON.stringify(R)+" (late frames)"),()=>{for(let D of B)D();v.applied.splice(v.applied.lastIndexOf(R),1),console.info("tier: back from "+JSON.stringify(R))}}let M=2e3,k=1e4;function A(R){return R.sort((B,D)=>B-D),R[Math.floor(R.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let R=[],B=0,D=performance.now(),N=C=>{let T=C-D;D=C,T>0&&T<200&&(R.push(T),B+=T),B>=M&&R.length>=30&&(v.period=Math.min(v.period,A(R)),R.length=0,B=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(N)};requestAnimationFrame(C=>{D=C,requestAnimationFrame(N)})}function H(R,B,D=20){if(R>=200||(v.dts.push(R),v.span+=R,v.span<M||v.dts.length<30))return;let N=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,A(N));let C=Math.max(1.5*v.period,D),T=0;for(let P of N)P>C&&T++;if(v.late=T/N.length,v.late>.2){if(v.calm=0,B-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let P=v.step++,q=x(v.ladder[P]);if(q){v.undo.push({i:P,undo:q}),v.lastDown=B;break}}return}v.calm=v.late<.02?v.calm+M:0;let L=v.undo[v.undo.length-1];v.calm<k||!L||(v.ups[L.i]||0)>=2||(v.undo.pop(),L.undo(),v.step=L.i,v.ups[L.i]=(v.ups[L.i]||0)+1,v.calm=0,v.lastStepUp=B)}return{memory:d,light:i,TIER:v,get dpr(){return c},fitDpr:p,applyDpr:b,tierApply:x,tierStep:H,wholeLadder:()=>{for(let R of v.ladder)x(R);v.step=v.ladder.length},requestResize:S,resizeForFrame:E,get resizePending(){return w}}}function y0(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function Nh(e){let n=new Uint8Array(131072),o=30263;function r(l,f){let c=new Float32Array(l*f);for(let u=0;u<c.length;u++)o=Math.imul(o,1664525)+1013904223>>>0,c[u]=o/4294967296-.5;return(u,p)=>{let v=u*l/256,_=p*f/256,y=Math.floor(v),b=Math.floor(_),g=v-y,w=_-b,S=E=>c[E*l+y]*(1-g)+c[E*l+(y+1)%l]*g;return S(b)*(1-w)+S((b+1)%f)*w}}let s=r(256,256),a=r(108,132),i=r(36,95),h=r(21,18),d=l=>Math.min(255,Math.max(0,Math.round(127.5+255*l)));for(let l=0;l<256;l++)for(let f=0;f<256;f++){let c=2*(l*256+f),u=i(f,l);n[c]=d(.54*s(f,l)+.67*a(f,l)+.38*u),n[c+1]=d(1.08*h(f,l)+.46*u)}let m=new e.DataTexture(n,256,256,e.RGFormat);return m.wrapS=m.wrapT=e.RepeatWrapping,m.minFilter=m.magFilter=e.LinearFilter,m.needsUpdate=!0,m}var w0=8,b0=12,G3=2;function U3(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/b0))+1+Math.ceil((n*1.3+o/4)*r)):t}var S0=(e,t=0)=>e+G3+2+t;function Oh(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new ot({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new $o,a=[],i=new Ee,h=new Ee,d=new Y,m=new Y,l=new pt,f=new pt,c=new Y,u=0,p=0,v=!1,_=!1,y=new Ee,b=new Ee;for(let g=0;n&&g<w0;g++){let w=new He(new vo(2,2/b0).translate(0,1-(2*g+1)/b0,0),r);w.frustumCulled=!1,w.renderOrder=g,w.onBeforeRender=()=>{e.beginQuery(o,a[g]||=e.createQuery())},w.onAfterRender=()=>e.endQuery(o),s.add(w)}return{scene:s,get clear(){return u},line(g,w){if(!n)return w;if(v&&e.getQueryParameter(a[w0-1],e.QUERY_RESULT_AVAILABLE)){for(v=!1,u=0;!_&&u<w0&&!e.getQueryParameter(a[u],e.QUERY_RESULT);)u++;i.copy(y),h.copy(b),p=u?4:20}if(!u)return w;i.decompose(d,l,c),g.matrixWorld.decompose(m,f,c);let S=l.angleTo(f),E=d.distanceTo(m),z=.5*w*Math.abs(g.projectionMatrix.elements[5]);return S>.2||E>2||!h.equals(g.projectionMatrix)?(u=0,_=v,p=Math.min(p,4),w):U3(u,w,S,E,z)},ask(g){return!n||v||e.isContextLost()||p-- >0?!1:(v=!0,_=!1,y.copy(g.matrixWorld),b.copy(g.projectionMatrix),!0)}}}function Ch({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new dr(2,2,{minFilter:eo,magFilter:eo,colorSpace:Ao,samples:t});o.depthTexture=new as(2,2),o.depthTexture.type=Sc;let r=new $o,s=new Lc(-1,1,1,-1,0,1),a=new ot({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Nh(Le)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ze(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new He(new vo(2,2),a));let i=new ot({defines:{FAST:0,CEL:0},uniforms:a.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),h=new $o;h.add(new He(new vo(2,2),i));let d=Oh(e.getContext(),{tDepth:a.uniforms.tDepth,uNear:a.uniforms.uNear,uFar:a.uniforms.uFar}),m=0;function l(T,L,P){let q=e.autoClear;T.scissorTest=!1,e.setRenderTarget(T),e.clear(),T.scissor.set(0,0,T.width,Math.min(P,T.height)),T.scissorTest=!0,e.setRenderTarget(T),e.autoClear=!1,e.render(L,s),e.autoClear=q,T.scissorTest=!1}let f=n,c,u;function p(){let T=f?eo:lr,L={type:wn,minFilter:T,magFilter:T,depthBuffer:!1,generateMipmaps:!1};c?.dispose(),u?.dispose(),c=new dr(2,2,{...L,minFilter:lr,magFilter:lr}),u=new dr(2,2,L)}p();let v=new ot({glslVersion:ol,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:`varying vec2 vUv;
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
      }`}),_=new ot({glslVersion:ol,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:v.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),y=new $o,b=new $o;y.add(new He(new vo(2,2),v)),b.add(new He(new vo(2,2),_));let g=(()=>{let T=e.getContext();return!!(T.getExtension("EXT_color_buffer_float")||T.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function w(){let T=e.getPixelRatio(),L=Math.floor(innerWidth*T),P=Math.floor(innerHeight*T);o.setSize(L,P);let q=f?.5:1;c.setSize(Math.ceil(L*q),Math.ceil(P*q)),u.setSize(c.width,c.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(L,P)}w();let S=null,E=T=>{S=T},z=null,x=T=>{z=T},M=[],k=T=>{M.push(T)};function A(T,L,P){H(T,L,P),z?.(o,L);for(let q of M)q(o,L)}function H(T,L,P){a.uniforms.uNear.value=L.near,a.uniforms.uFar.value=L.far,e.setRenderTarget(o),e.render(T,L);let q=S?S(o,L):o.texture;a.uniforms.tDiffuse.value=q;let V=g&&!P.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001,j=a.uniforms.uCel.value>.001?1:0,$=V&&!f&&!j&&P.skyline!==!1,ee=$?d.line(L,o.height):o.height,oe=m===2?ee:o.height,J=oe<o.height;if(A.line=oe/o.height,V){let me=v.uniforms;me.tA.value=q,me.uStep.value.set(1/o.width,0),J?l(c,y,S0(oe,3)):(e.setRenderTarget(c),e.render(y,s)),_.uniforms.tA.value=c.texture,_.uniforms.uStep.value.set(0,1/c.height),J?l(u,b,S0(oe)):(e.setRenderTarget(u),e.render(b,s)),a.uniforms.tBox.value=u.texture}let Q=a.defines;(Q.FAST!==+V||Q.CEL!==j)&&(Q.FAST=+V,Q.CEL=j,a.needsUpdate=!0),e.setRenderTarget(null),ee<o.height&&!m&&(m=1,e.compileAsync(h,s).then(()=>{m=2},()=>{}));let ae=$&&d.ask(L);if(!J&&!ae)return e.render(r,s);let ce=e.autoClear,re=e.getPixelRatio();e.clear(),e.autoClear=!1,ae&&e.render(d.scene,s),J&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(oe+.5)/re)),e.render(r,s),J&&(e.setScissor(0,(oe+.5)/re,o.width,o.height),e.render(h,s),e.setScissorTest(!1)),e.autoClear=ce}async function W(T,L,P=null,q=[]){let V=e.getRenderTarget(),j=T.fog;try{e.setRenderTarget(o);let $=P?e.compileAsync(R(P),L,T):e.compileAsync(T,L),ee=null;try{T.fog=null,ee=q.length&&e.compileAsync(R(q),L,T)}finally{T.fog=j}let oe=g&&Promise.all([y,b].map(Q=>e.compileAsync(Q,s)));e.setRenderTarget(null),a.defines.FAST=+g;let J=e.compileAsync(r,s);await Promise.all([$,ee,oe,J])}finally{e.setRenderTarget(V)}}let R=T=>({traverse:L=>T.forEach(L),traverseVisible(){}});function B(T,L,P){let q=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(R([T]),P,L)}finally{e.setRenderTarget(q)}}function D(T){o.samples!==T&&(o.samples=T,o.dispose())}function N(T){f!==!!T&&(f=!!T,p(),w())}return{material:a,skyline:d,resize:w,render:A,setDay:E,setOver:x,addOver:k,prepare:W,prepareOne:B,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:c.width,h:c.height,bpp:16}],setSamples:D,setKuwaharaHalf:N,get kuwaharaHalf(){return f},get samples(){return o.samples},get target(){return o}}}function Si(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Fh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,r);return s<=8?1:1-Si(8,32,s)*(1-Si(.06,.16,(t.y-.02)/s))}function Ih(e,t,n,o){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||t.y>10||t.y<.5)return n;let{width:a,height:i,data:h}=r,d=(t.x-s.x)*a/s.z-1,m=(t.z-s.y)*i/s.w-1;if(!(d>=-.5&&m>=-.5&&d<a-1&&m<i-1))return n;let l=Math.max(0,d),f=Math.max(0,m),c=Math.floor(l),u=Math.floor(f),p=l-c,v=f-u,_=4*(c+u*a)+3,y=_+4*a,b=h[_]+(h[_+4]-h[_])*p,g=h[y]+(h[y+4]-h[y])*p,w=8-(b+(g-b)*v)*(16/255),S=Si(2.9,6.3,w)*(1-Si(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*S}var Ba=class e extends He{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new rs;let o=this,r=n.color!==void 0?new Kt(n.color):new Kt(8355711),s=n.textureWidth||512,a=n.textureHeight||512,i=n.clipBias||0,h=n.shader||e.ReflectorShader,d=n.multisample!==void 0?n.multisample:4,m=new Ac,l=new Y,f=new Y,c=new Y,u=new Ee,p=new Y(0,0,-1),v=new tt,_=new Y,y=new Y,b=new tt,g=new Ee,w=new Ee,S=this.camera,E=new dr(s,a,{samples:d,type:wn}),z=new Ee;this.projectionInverse=z,n.soft&&(E.texture.generateMipmaps=!0,E.texture.minFilter=cr,E.depthTexture=new as(s,a));let x=new ot({name:h.name!==void 0?h.name:"unspecified",uniforms:Rc.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});x.uniforms.tDiffuse.value=E.texture,x.uniforms.color.value=r,x.uniforms.textureMatrix.value=g,this.material=x,this.onBeforeRender=function(M,k,A){if(o.holdAll&&!o.holdDirection||(f.setFromMatrixPosition(o.matrixWorld),c.setFromMatrixPosition(A.matrixWorld),u.extractRotation(o.matrixWorld),l.set(0,0,1),l.applyMatrix4(u),_.subVectors(f,c),_.dot(l)>0))return;if(_.reflect(l).negate(),_.add(f),u.extractRotation(A.matrixWorld),p.set(0,0,-1),p.applyMatrix4(u),p.add(c),y.subVectors(f,p),y.reflect(l).negate(),y.add(f),S.position.copy(_),o.holdAll){S.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(w),g.multiply(S.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(S.up.set(0,1,0),S.up.applyMatrix4(u),S.up.reflect(l),S.lookAt(y),S.far=A.far,S.updateMatrixWorld(),S.projectionMatrix.copy(A.projectionMatrix),S.projectionMatrix.elements[8]*=-1,o.margin>1){let N=S.projectionMatrix.elements,C=o.margin;N[0]/=C,N[5]/=C,N[8]/=C,N[9]/=C}{let N=S.projectionMatrix.elements,C=N[14]/(N[10]-1),T=6e4;N[10]=-(T+C)/(T-C),N[14]=-2*T*C/(T-C)}w.copy(S.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(S.projectionMatrix),g.multiply(S.matrixWorldInverse),g.multiply(o.matrixWorld),m.setFromNormalAndCoplanarPoint(l,f),m.applyMatrix4(S.matrixWorldInverse),v.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let H=S.projectionMatrix;if(b.x=(Math.sign(v.x)+H.elements[8])/H.elements[0],b.y=(Math.sign(v.y)+H.elements[9])/H.elements[5],b.z=-1,b.w=(1+H.elements[10])/H.elements[14],v.multiplyScalar(2/v.dot(b)),H.elements[2]=v.x,H.elements[6]=v.y,H.elements[10]=v.z+1-i,H.elements[14]=v.w,o.holdTexture)return;z.copy(H).invert(),o.visible=!1;let W=M.getRenderTarget(),R=M.xr.enabled,B=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(E),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(k,S),M.xr.enabled=R,M.shadowMap.autoUpdate=B,M.setRenderTarget(W);let D=A.viewport;D!==void 0&&M.state.viewport(D),o.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),o.material.dispose()}}};Ba.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function qh(e){let t=null,n=!1,o=!1,r=!1,s=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(o=r=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(i){t||i<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),s=i+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function Gh(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function Uh({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:s,boatWaterline:a,sun:i,dev:h=[],ground:d=null,seen:m=null,mirror:{MIRROR:l,MIRROR_KEEP:f,LOD:c,knobs:u,applyBladeLod:p,skip:v=[],leaf:_=null,holdFrame:y=null,lods:b=null}}){let g=new Ba(new is(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let N=e.getContext();!N.getExtension("EXT_color_buffer_float")&&!N.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=fr)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let w=g.material;w.uniforms.uSwell={value:new tt};let S=g.userData.swell=h1(w.uniforms.uSwell.value);w.uniforms.uTime=r,w.uniforms.uAway={value:0},Object.assign(w.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShNear:s.near,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),w.uniforms.uBoatPointCount={value:0},w.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Y)},w.uniforms.uBoatCenter={value:new ze},a.then(N=>{V3(N).forEach((C,T)=>w.uniforms.uBoatPlanes.value[T].set(...C)),w.uniforms.uBoatCenter.value.set(...N.center),w.uniforms.uBoatPointCount.value=N.polygon.length}).catch(N=>console.error(N));let E=g.getRenderTarget();g.userData.mirror={width:512,setSize(N){this.width=N,this.shape()},shape(){let N=o?Math.sqrt(io.clamp(t.aspect,.4,2.5)):1,C=4*Math.round(this.width*N/4),T=4*Math.round(this.width/N/4);(C!==E.width||T!==E.height)&&E.setSize(C,T)}};let z=qh(e.getContext()),x=-1/0;Object.assign(w.uniforms,{tMirrorDepth:{value:E.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new ze(1,1)},uMirrorSize:{value:new ze(E.width,E.height)},uSoft:{value:new ze(.008,1)}}),w.uniforms.uSun=i;let M=Array.from({length:6},()=>new tt(0,0,0,0));w.uniforms.uRip={value:M},w.uniforms.uGlitter={value:new tt(.1,1.05,.14,.78)},Object.assign(w.uniforms,{uBoatAxis:$e.axis,uBoatHeave:$e.heave,uBoatRoll:$e.roll,uBoatPitch:$e.pitch}),w.uniforms.uCamF={value:new ze(0,-1)},w.uniforms.uVfov={value:io.degToRad(t.fov)},w.uniforms.uCamPitch={value:0},d&&Object.assign(w.uniforms,d.uniforms,{uBedTile:hr.bed}),o&&(w.defines=Object.assign(w.defines||{},{CHEAP_WATER:""}));for(let N of h)w.defines=Object.assign(w.defines||{},{["WDEV_"+N.toUpperCase()]:""});g.updateMatrixWorld(!0),w.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},w.polygonOffset=!1,d&&(w.blending=xc,w.blendSrcAlpha=gc,w.blendDstAlpha=yc),w.vertexShader=`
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
      radius+=vec2(1.52/${(2*Yt.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,w.fragmentShader=`
    ${Ut}
    ${d?`#define WATER_GROUND
`+Xo+of:""}
    ${j1}
    ${wf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${ba}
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
    ${p1}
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











      float crest = 0.0, trough = 0.0, lip = 0.0, layNear = 0.0;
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

          float wn = smoothstep(.40, .60, fract(hk)); wn = f == 0 ? 1. - wn : wn;
          if (ang > 9. && dPx < .045 && coast > .8 && wn > 0.) {
            vec2 u = vec2(rest.y*.50, rest.x*3.3 + .5*sin(rest.y*.83 + 1.7*sin(rest.x*.61 + kf))) + 5.3*kf;
            float mark_ = .88*vnoise(u) + .06 + .05*sin(9.*u.x + 4.*sin(5.*u.y)) + .06*sin(.27*uTime + 5.*sin(rest.y*.37 + rest.x*.9)), soft_ = .03 + 4.*dPx;
            layNear += wn*smoothstep(9., 17., ang)*(1. - smoothstep(.020, .045, dPx))*smoothstep(.8, 4.5, coast)*(.15*smoothstep(.58 - soft_, .58 + soft_, mark_) - .24*(1. - smoothstep(.43 - soft_, .43 + soft_, mark_)));
          }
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
          const float BOX = ${(2*Yt.half).toFixed(1)};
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

        { float out_ = coast + .9*wob2, e_ = .012 + 2.*planePx; sandW *= mix(vec3(1.), vec3(.77,.84,.89), smoothstep(-e_, e_, out_ - .70)) * mix(vec3(1.), vec3(.80,.87,.90), smoothstep(-e_, e_, out_ - 1.95)); }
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
      col *= 1. + layNear;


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
    }`;{let N=g.onBeforeRender,C=new At,T=new Ee,L=[],P=g.userData.mirrored={seen:!0};g.drawMirror=function(...V){if(u.noMirror)return;let j=u.mirrorHoldMode!=="texture";g.holdAll=A&&j,g.holdDirection=u.mirrorHoldMode==="direction",g.holdTexture=A&&!j,A||g.userData.mirror.shape();let $=()=>{N.apply(this,V);let Q=g.camera.projectionMatrix.elements;w.uniforms.uMirrorRad.value.set(Q[0]/2,Q[5]/2),w.uniforms.uMirrorSize.value.set(E.width,E.height)};if(A){(!g.holdAll||g.holdDirection)&&$();return}H.copy(t.matrixWorld),W.copy(t.projectionMatrix),x=performance.now(),b&&b.mirror(),l.value=1;let ee=s.lite.value;ee&&u.mirrorPlain!==!1&&(s.lite.value=2);let oe=f.value;u.mirrorKeep===void 0&&(f.value=Ih(d,t.position,oe,o));let J=u.mirrorKeep===void 0?Fh(d,t.position):0;p(t,f.value,c.value>=.5,u.lodRangeOff,!0,J),_&&_.mirror();for(let Q of v)L.push(Q.visible),Q.visible=!1;try{$()}finally{l.value=0,s.lite.value=ee,f.value=oe;for(let Q=v.length-1;Q>=0;Q--)v[Q].visible=L.pop();_&&_.main(),b&&b.main(),p(t,1,c.value>=.5,u.lodRangeOff)}};let q=n.onAfterShadows;n.onAfterShadows=function(V,j,$){q&&q.apply(this,arguments),!($!==t||!g.visible)&&(T.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),C.setFromProjectionMatrix(T),(!g.frustumCulled||C.intersectsObject(g))&&(!m||(P.seen=m($)))&&g.drawMirror(V,j,$))},g.onBeforeRender=function(V,j,$){$===t&&z.begin(performance.now())},g.onAfterRender=function(V,j,$){$===t&&z.end()}}g.renderOrder=1,n.add(g);let k=new Y,A=!1,H=new Ee,W=new Ee,R=()=>u.mirrorHold!==void 0&&u.mirrorHold!==null?!!u.mirrorHold:(u.mirrorHalf!==void 0?u.mirrorHalf:o)&&!u.mirrorEveryFrame&&!!(y?y():(B++&1)===1),B=0;function D(N,C,T=!1,L=null){let P=L?Math.hypot(N.position.x-L.x,N.position.z-L.z):1/0,q=T?0:io.smoothstep(P,3.2,6.4);C.value=g.position.y=.02+q*(gf(w.uniforms.uTime.value)-.02)+S.tick(w.uniforms.uTime.value),g.updateMatrixWorld(),w.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),N.updateWorldMatrix(!0,!1);let V=H.equals(N.matrixWorld)&&W.equals(N.projectionMatrix),j=z.update(V),$=performance.now()-x;u.mirrorHold!=null||u.mirrorEveryFrame||u.mirrorHalf===!1?A=R()&&(u.mirrorHold!=null||V):A=Gh(V,j,$,o,R()),!(A&&u.mirrorHoldMode!=="texture")&&(N.getWorldDirection(k),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-k.y,0),1),g.material.uniforms.uVfov.value=io.degToRad(N.fov),k.y=0,k.lengthSq()>1e-6&&(k.normalize(),g.material.uniforms.uCamF.value.set(k.x,k.z)))}return{mesh:g,updateCamera:D,ripples:M,swell:S}}function V3({polygon:e,center:t}){return e.map(([n,o],r)=>{let[s,a]=e[(r+1)%e.length],i=Math.hypot(s-n,a-o);if(!i)return[0,0,1];let h=(a-o)/i,d=(n-s)/i;return[h,d,h*(n-t[0])+d*(o-t[1])]})}var Mi=.008333333333333333,M0=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Vh(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function jh(){return{remainder:0,trunk:Vh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Vh(.56*(.53+.3*M0(t)),.6+.12*M0(t+9),.3136*(.95+.35*M0(t+3)),2.2))}}function $h(e,t,n,o){let r=Math.hypot(...t),s=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=s*t[i]-a*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(n?.[i]||0),e.v[i]+=e.a[i]*o,e.d[i]+=e.v[i]*o}function Kh(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Mi;)$h(e.trunk,n,null,Mi),e.branches.forEach((r,s)=>$h(r,o[s],e.trunk.a,Mi)),e.remainder-=Mi}var Wa={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function Xh({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new ze,bbox:null,dynamics:jh(),uTrunk:{value:new ze},uBranch:{value:Array.from({length:6},()=>new ze)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ze},uWidth:{value:12},init(a){this.bbox?this.bbox.union(a):this.bbox=a.clone(),a=this.bbox,this.base=a.min.y,this.height=a.max.y-a.min.y,this.cx=(a.min.x+a.max.x)/2,this.cz=(a.min.z+a.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(a.max.x-a.min.x,a.max.z-a.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(a){let i=e();i.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let d=Array.from({length:6},(m,l)=>{let f=l*2.39996323;return i.at(this.cx+Math.cos(f)*this.uWidth.value*.3,this.base+this.height*(.42+l*.095),this.cz+Math.sin(f)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Kh(this.dynamics,a,h,d),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((m,l)=>m.fromArray(this.dynamics.branches[l].d))}},o={centers:{value:Wa.centers.map(a=>new Y(a[0],a[1],a[2]))},radii:{value:Wa.radii.map(a=>new Y(...a))},right:{value:new Y(...Wa.right)},depth:{value:new Y(...Wa.depth)}};return{Tree:n,TREE_VOLUME:o,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Yh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:s}){let a=new On,i={base:new Y(-.84,-.242,-.485).normalize(),light:null,t:.5};{let f=new Fc("#ffedd2",.55);f.castShadow=!0,f.shadow.mapSize.set(4096,4096);let c=f.shadow.camera;c.left=-Yt.half,c.right=Yt.half,c.top=Yt.half,c.bottom=-Yt.half,c.near=Yt.near,c.far=Yt.far,f.shadow.bias=-8e-5,f.shadow.normalBias=.055;let u=new mr;u.position.set(8,2,0),a.add(u),f.target=u,a.add(f),a.add(new Cc("#f4f2e8","#aeb492",.45)),i.light=f,h(.5)}function h(f){i.t=f;let c=(f-.5)*Math.PI*.85,u=i.base.clone().applyAxisAngle(new Y(0,1,0),c);t.value.copy(u).negate(),i.light.position.copy(u.multiplyScalar(-420)).add(i.light.target.position)}function d(f){n.value=f?1:0,o.value=f?1:0,f?e.add(a):e.remove(a)}function m(){if(!i.light)return;let f=s.shadow||4096;if(f!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(f,f),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let c=4096/f;i.light.shadow.bias=-8e-5*c,i.light.shadow.normalBias=.055*c}}function l(){i.light&&(i.light.shadow.map&&(r.map.value=i.light.shadow.map.texture,r.matrix.value.copy(i.light.shadow.matrix),r.size.value.copy(i.light.shadow.mapSize)),r.on.value=a.parent===e&&i.light.shadow.map?r.strength??1:0)}return{SUN:i,sunRig:a,placeSun:h,setLiveLight:d,updateShadowMapSize:m,updateShadowUniforms:l}}var j3=18/36;function _i(e){return 2*Math.atan(j3/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(_i(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Qh=-.135;function K3(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Qh+t*(-.2068-Qh))*n}var X3=.122;function Zh({canvas:e}){let t=new rs(_i(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:X3,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,K3(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new Y(3,4.45,120),s=new Y(8,4.45,0);t.position.copy(r);let a=null,i=null,h={target:s.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(h.target)};e.style.touchAction="none";let d=()=>i||=import("./OrbitControls-LXIW3Y6G.js").then(({OrbitControls:y})=>{let b=new y(t,e);b.target=h.target,b.enableDamping=!0,b.dampingFactor=.06,b.minDistance=6,b.maxDistance=320,b.maxPolarAngle=Math.PI*.495,b.enabled=!m.on,a=b}),m=null,l=()=>{};function f(y){m=y.FLY,l=()=>y.syncFromCamera()}function c(y,b,g,w,S,E){return t.position.set(y,b,g),t.lookAt(w,S,E),l(),{eye:t.position.toArray(),yaw:m.yaw,pitch:m.pitch}}function u(y){if(m.on=y==="fly",m.on)h.update(),l(),a&&(a.enabled=!1);else{let g=new Y;t.getWorldDirection(g),h.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=m.fov0,o(),a?(a.enabled=!0,a.update()):d().catch(w=>{i=null,console.error("the orbit camera did not load",w)})}let b=document.getElementById("c-cam");b&&b.value!==y&&(b.value=y)}function p(){a&&(a.enabled=!1),t.position.copy(r),h.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=m.fov0=_i(t.aspect),o(),t.updateProjectionMatrix(),m.on=!0,l();let y=document.getElementById("c-cam");y&&(y.value="fly")}let v=1.33;function _(){p(),t.position.lerpVectors(s,r,v),h.target.copy(s)}return{camera:t,controls:h,heroFov:_i,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:v,LOOKAT:c,setCamMode:u,restoreHero:p,restoreDefault:_,bindFly:f}}var Vt=.008333333333333333,Y3=Vt*Vt,_0=Math.exp(-1.1*Vt),Q3=28,Pa=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let d of r)this.inv[d]=0;this.pins=r;let s=[];this.accumulator=0,this.time=0;let a=(d,m,l)=>{let f=Math.hypot(...[0,1,2].map(c=>o[d*3+c]-o[m*3+c]));s.push({a:d,b:m,length:f,compliance:l})};for(let d=0;d<n;d++)for(let m=0;m<t;m++){let l=d*t+m;m+1<t&&a(l,l+1,1e-8),d+1<n&&a(l,l+t,1e-8),m+1<t&&d+1<n&&(a(l,l+t+1,5e-8),a(l+1,l+t,5e-8)),m+2<t&&a(l,l+2,2e-4),d+2<n&&a(l,l+2*t,2e-4)}let i=s.filter(d=>this.inv[d.a]+this.inv[d.b]>0),h=i.length;this.ends=new Int32Array(h*2),this.length=new Float64Array(h),this.alpha=new Float64Array(h),this.lambda=new Float64Array(h),this.share=new Float64Array(h),this.give=new Float64Array(h*2),i.forEach((d,m)=>{this.give[m*2]=this.inv[d.a],this.give[m*2+1]=this.inv[d.b],this.ends[m*2]=d.a*3,this.ends[m*2+1]=d.b*3,this.length[m]=d.length,this.alpha[m]=d.compliance/Y3,this.share[m]=1/(this.inv[d.a]+this.inv[d.b]+this.alpha[m])}),this.taut=s.filter(d=>d.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let d=0;d<this.inv.length;d++){let m=r[0],l=1/0;for(let f of r){let c=Math.hypot(...[0,1,2].map(u=>o[d*3+u]-o[f*3+u]));c<l&&(l=c,m=f)}this.tetherPin[d]=m*3,this.tetherLength[d]=l*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=Vt;)this.substep(n,o),this.accumulator-=Vt}substep(t,n){let{x:o,previous:r,velocity:s,inv:a,rest:i,nx:h,ny:d}=this,m=a.length;r.set(o),this.time+=Vt;let l=this.time*2.6,f=this.time*4.3,c=this.time*7.1;for(let E=0,z=0,x=0;E<m;E++,++x===h&&(x=0,z++)){let M=E*3;if(!a[E]){o[M]=i[M],o[M+1]=i[M+1],o[M+2]=i[M+2],s[M]=s[M+1]=s[M+2]=0;continue}let k=x>0?M-3:M,A=x+1<h?M+3:M,H=z>0?M-3*h:M,W=z+1<d?M+3*h:M,R=r[A]-r[k],B=r[A+1]-r[k+1],D=r[A+2]-r[k+2],N=r[W]-r[H],C=r[W+1]-r[H+1],T=r[W+2]-r[H+2],L=B*T-D*C,P=D*N-R*T,q=R*C-B*N,V=Math.sqrt(L*L+P*P+q*q)||1;L/=V,P/=V,q/=V;let j=t(r[M],r[M+1],r[M+2]),$=j[0],ee=j[1],oe=$-s[M],J=-s[M+1],Q=ee-s[M+2],ae=oe*L+J*P+Q*q,ce=Math.sqrt($*$+ee*ee),re=Math.max(0,Math.min(1,(3.5-ce)/1.5)),me=1+3*re*re*(3-2*re),Z=i[M]*.72+i[M+2]*.61,te=re*Math.min(1.3,ce*1.35)*(.95*Math.sin(l+Z+i[M+1]*.65)+.28*Math.sin(f+Z*1.7-i[M+1]*1.2)+.95*(z/d)*(z/d)*Math.sin(c-Z*9+z*.8)),G=ae+te,I=Math.max(-28,Math.min(28,1.05*me*G*Math.abs(G))),U=(.06+.18*Math.min(10,Math.sqrt(oe*oe+J*J+Q*Q)))*(1+.4*re);s[M]=(s[M]+(I*L+U*(oe-ae*L))*Vt)*_0,s[M+1]=(s[M+1]+(I*P+U*(J-ae*P)-9.81)*Vt)*_0,s[M+2]=(s[M+2]+(I*q+U*(Q-ae*q))*Vt)*_0,o[M]+=s[M]*Vt,o[M+1]+=s[M+1]*Vt,o[M+2]+=s[M+2]*Vt}let{ends:u,give:p,length:v,alpha:_,lambda:y,share:b,tetherPin:g,tetherLength:w}=this,S=v.length;y.fill(0);for(let E=0;E<Q3;E++){for(let z=0;z<S;z++){let x=u[z*2],M=u[z*2+1],k=o[M]-o[x],A=o[M+1]-o[x+1],H=o[M+2]-o[x+2],W=Math.sqrt(k*k+A*A+H*H)||1e-9,R=(v[z]-W-_[z]*y[z])*b[z];y[z]+=R;let B=R/W,D=p[z*2]*B,N=p[z*2+1]*B;o[x]-=D*k,o[x+1]-=D*A,o[x+2]-=D*H,o[M]+=N*k,o[M+1]+=N*A,o[M+2]+=N*H}for(let z=0;z<m;z++)if(a[z]){let x=z*3,M=g[z],k=w[z],A=o[x]-i[M],H=o[x+1]-i[M+1],W=o[x+2]-i[M+2],R=A*A+H*H+W*W;if(R>k*k){let B=k/Math.sqrt(R);o[x]=i[M]+A*B,o[x+1]=i[M+1]+H*B,o[x+2]=i[M+2]+W*B}o[x+1]<n&&(o[x+1]=n)}}for(let E=0;E<m;E++)if(a[E]){let z=E*3;s[z]=(o[z]-r[z])/Vt,s[z+1]=(o[z+1]-r[z+1])/Vt,s[z+2]=(o[z+2]-r[z+2])/Vt}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Jh(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Z3(e)}function Z3(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Ee).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new Ve().setFromObject(e)}function ep(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[a,i,h]=[t[s]*3,t[s+1]*3,t[s+2]*3],d=(l,f,c)=>e[l+c]-e[f+c],m=[0,1,2].map(l=>{let f=(l+1)%3,c=(l+2)%3;return d(h,i,f)*d(a,i,c)-d(h,i,c)*d(a,i,f)});for(let l of[a,i,h])for(let f=0;f<3;f++)r[l+f]+=m[f]}for(let s=0;s<r.length;s+=3){let a=1/(Math.hypot(r[s],r[s+1],r[s+2])||1);r[s]*=a,r[s+1]*=a,r[s+2]*=a}for(let s=0;s<e.length/3;s++){let a=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),i=n.get(a);if(!i){n.set(a,[[s]]);continue}let h=i.find(([d])=>r[d*3]*r[s*3]+r[d*3+1]*r[s*3+1]+r[d*3+2]*r[s*3+2]>.15);h?h.push(s):i.push([s])}for(let s of n.values())for(let a of s)a.length>1&&o.push(a.length,...a);return Int32Array.from(o)}function tp(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,s=0,a=n+1+t[n];for(let h=n+1;h<a;h++){let d=t[h]*3;o+=e[d],r+=e[d+1],s+=e[d+2]}let i=1/(Math.sqrt(o*o+r*r+s*s)||1);o*=i,r*=i,s*=i;for(let h=n+1;h<a;h++){let d=t[h]*3;e[d]=o,e[d+1]=r,e[d+2]=s}}}function J3(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),s=new Float64Array(r.length),a=new Float64Array(o.length);for(let i=0;i<o.length;i++){let h=n[i];o[i]=h.id,a[i]=h.blend,r.set(h.keys,i*4),s.set(h.weights,i*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:s,blend:a}})}var e5=1/30;function op(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let s=this.bind(o),a=performance.now();for(;!s.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(o){let r=o.geometry,s=r.attributes.position,a=Float32Array.from(s.array),i=s.count;o.updateWorldMatrix(!0,!1);for(let R=0;R<i;R++)a[R*3+1]=-s.getZ(R),a[R*3+2]=s.getY(R);let h=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),d=new e.Vector3(1,0,0).transformDirection(h),m=new e.Vector3(d.z,0,-d.x),l=R=>.208+.12*R*R,f=new Uint8Array(i),c=Int32Array.from({length:i},(R,B)=>B),u=R=>{for(;c[R]!==R;)c[R]=c[c[R]],R=c[R];return R},p=(R,B)=>{f[R]&&f[B]&&(c[u(R)]=u(B))},v=new Map;for(let R=0;R<i;R++){R%2048||(yield);let B=a[R*3],D=a[R*3+2];if(f[R]=Math.abs(B)<.858&&D<l(B)-.012,!f[R])continue;let N=B>.704?1:0,C=Math.round(B*1e4),T=Math.round(a[R*3+1]*1e4),L=Math.round(D*1e4),P=Math.abs(C)<5e4&&Math.abs(T)<5e4&&Math.abs(L)<5e4?(((C+5e4)*100001+(T+5e4))*100001+(L+5e4))*2+N:`${C},${T},${L},${N}`;v.has(P)?p(R,v.get(P)):v.set(P,R)}let _=r.index?.array||Uint32Array.from({length:i},(R,B)=>B);for(let R=0;R<_.length;R+=3)for(let B=0;B<3;B++){!B&&!(R%6144)&&(yield);let D=_[R+B],N=_[R+(B+1)%3];a[D*3]>.704==a[N*3]>.704&&p(D,N)}let y=new Map;for(let R=0;R<i;R++){if(R%4096||(yield),!f[R])continue;let B=u(R);y.has(B)||y.set(B,[]),y.get(B).push(R)}let b=[...y.values()].filter(R=>R.length>150),g=.004,w=.003,S=new Map,E=new Uint8Array(i),z=(R,B,D)=>Math.abs(R)<5e4&&Math.abs(B)<5e4&&Math.abs(D)<5e4?((R+5e4)*100001+(B+5e4))*100001+(D+5e4):`${R},${B},${D}`,x=0;for(let R=0;R<b.length;R++)for(let B of b[R]){x++%1024||(yield),E[B]=1;let D=z(Math.floor(a[B*3]/g),Math.floor(a[B*3+1]/g),Math.floor(a[B*3+2]/g));S.has(D)||S.set(D,[]),S.get(D).push({id:B,garment:R})}for(let R=0;R<i;R++)if(f[R]&&!E[R]){x++%384||(yield);let B=a[R*3],D=a[R*3+1],N=a[R*3+2],C=Math.floor(B/g),T=Math.floor(D/g),L=Math.floor(N/g),P=-1,q=w*w;for(let V=-1;V<=1;V++)for(let j=-1;j<=1;j++)for(let $=-1;$<=1;$++)for(let ee of S.get(z(C+V,T+j,L+$))||[]){let oe=ee.id*3,J=B-a[oe],Q=D-a[oe+1],ae=N-a[oe+2],ce=J*J+Q*Q+ae*ae;ce<q&&(q=ce,P=ee.garment)}P>=0&&b[P].push(R)}yield,Jh(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let M=new Int8Array(i).fill(-1);b.forEach((R,B)=>{for(let D of R)M[D]=B});let k=this.line=_1(r,R=>M[R]>=0);r.index&&r.setIndex(k.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let A=[];for(let R of b){let B=1/0,D=-1/0,N=1/0;for(let ee of R)B=Math.min(B,a[ee*3]),D=Math.max(D,a[ee*3]),N=Math.min(N,a[ee*3+2]);let C=h.getMaxScaleOnAxis(),T=(D-B)*C,L=Math.max(5,Math.ceil(T/.09)+1),P=Math.max(5,Math.ceil((l((B+D)/2)-N)*C/.09)+1),q=[],V=new e.Vector3;for(let ee=0;ee<P;ee++)for(let oe=0;oe<L;oe++){let J=B+(D-B)*oe/(L-1),Q=ee/(P-1);V.set(J,0,l(J)+(N-l(J))*Q).applyMatrix4(h),q.push(...V.toArray())}let j=new Pa({nx:L,ny:P,positions:q,pins:[0,L-1]}),$=[];for(let ee of R){x++%1024||(yield);let oe=a[ee*3],J=a[ee*3+2],Q=Math.max(0,Math.min(L-1.00001,(oe-B)/(D-B)*(L-1))),ae=Math.max(0,Math.min(P-1.00001,(l(oe)-J)/(l(oe)-N)*(P-1))),ce=Math.floor(Q),re=Math.floor(ae),me=Q-ce,Z=ae-re,te=[re*L+ce,re*L+ce+1,(re+1)*L+ce,(re+1)*L+ce+1],G=[(1-me)*(1-Z),me*(1-Z),(1-me)*Z,me*Z],I=(l(oe)-J)*C,U=Math.min(1,Math.max(0,(I-.03)/.09));$.push({id:ee,keys:te,weights:G,blend:U})}this.garments.push({patch:j,binding:$,normal:m}),A.push({ids:R,w:(D-B)*C,x:(B+D)/2,at:ee=>[(a[ee*3]-B)*C,(l(a[ee*3])-a[ee*3+2])*C]})}yield;let H=g1(i,A.sort((R,B)=>R.x-B.x),r.index?.array),W=A.map(R=>{let B=Math.ceil(R.w*100)+1,D=new Float64Array(B),N=new Uint16Array(B);for(let C of R.ids)if(H[C*4+1]<900){let L=Math.min(B-1,Math.floor(H[C*4]/100));D[L]+=H[C*4+2],N[L]++}return C=>{let T=C*100-.5,L=Math.floor(T),P=q=>{for(let V=0;V<9;V++)for(let j of[q-V,q+V])if(j>=0&&j<B&&N[j])return D[j]/N[j];return 0};return P(L)+(P(L+1)-P(L))*(T-L)}});for(let R of k.strays){let B=-1,D=null,N=.1;A.forEach((C,T)=>{let L=C.at(R),P=Math.max(-L[0],L[0]-C.w,0);(P<N||P===N&&B>=0&&C.w<A[B].w)&&(N=P,B=T,D=[Math.min(C.w,Math.max(0,L[0])),Math.max(0,L[1])])}),B>=0&&(H[R*4]=D[0]*1e4,H[R*4+1]=D[1]*1e4,H[R*4+2]=W[B](D[0]),H[R*4+3]=B+2)}r.setAttribute("aCloth",new e.BufferAttribute(H,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((R,B)=>R+B.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(m){console.warn("cloth worker unavailable, solving on the main thread",m);return}let s=this.mesh.geometry,a=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(m,l)=>l);r.onmessage=m=>{let l=m.data;if(l.type==="ready"){this.affected=l.affected,this.normal.array.set(l.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(l.type==="result"){let f=new Float32Array(l.data),c=f.length,u=this.from;if(!this.to)this.from=f.slice();else if(this.alpha===1)this.from=this.to;else{let _=this.from,y=this.to,b=this.alpha;for(let g=0;g<c;g++)_[g]+=(y[g]-_[g])*b;u=y}let p=performance.now(),v=this.lastResultAt?(p-this.lastResultAt)/1e3:0;this.lastResultAt=p,this.to=f,this.alpha=0,this.blendDt=Math.max(l.dt||0,Math.min(v,.25),.001),this.buffer=u?u.buffer:null,this.inFlight=!1,this.lastMaxStretch=l.maxStretch}},r.onerror=m=>{console.warn("cloth worker failed, solving on the main thread",m.message||m),this.worker=null,this.workerReady=!1,this.inFlight=!1};let i=Float32Array.from(this.rest),h=J3(this),d=[a.buffer,i.buffer];for(let m of h)d.push(m.keys.buffer,m.weights.buffer,m.blend.buffer,m.ids.buffer);r.postMessage({type:"init",rest:i,index:a,garments:h,dir:o.dir,top:o.top},d),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,e5);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[i,h]=this.cfg.state(),d=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:i,adv:h,buffer:d},d?[d]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let i=this.from,h=this.to,d=this.alpha,m=this.position.array,l=this.normal.array,f=this.affected;for(let c=0;c<f.length;c++){let u=f[c]*3,p=c*6;m[u]=i[p]+(h[p]-i[p])*d,m[u+1]=i[p+1]+(h[p+1]-i[p+1])*d,m[u+2]=i[p+2]+(h[p+2]-i[p+2])*d;let v=i[p+3]+(h[p+3]-i[p+3])*d,_=i[p+4]+(h[p+4]-i[p+4])*d,y=i[p+5]+(h[p+5]-i[p+5])*d,b=Math.sqrt(v*v+_*_+y*y)||1;l[u]=v/b,l[u+1]=_/b,l[u+2]=y/b}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,s=this.normal.array;for(let{patch:a,binding:i}of this.garments){a.step(o,t);for(let{id:h,keys:d,weights:m,blend:l}of i)for(let f=0;f<3;f++){let c=0;for(let u=0;u<4;u++)c+=(a.x[d[u]*3+f]-a.rest[d[u]*3+f])*m[u];r[h*3+f]=this.rest[h*3+f]+c*l,s[h*3+f]=this.restNormal[h*3+f]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),tp(this.normal.array,this.joined||=ep(this.rest,this.mesh.geometry.index.array))}}}function np({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Y(.9207,.3903,0)}},s=e;function a(g,w){let S=Math.sin(g*127.1+w*311.7)*43758.5453;return S-Math.floor(S)}let i=new Float64Array(256*6).fill(NaN);function h(g,w,S){i[g]=w,i[g+1]=S,i[g+2]=a(w,S),i[g+3]=a(w+1,S),i[g+4]=a(w,S+1),i[g+5]=a(w+1,S+1)}function d(g,w){let S=((w&15)*16+(g&15))*6;return(i[S]!==g||i[S+1]!==w)&&h(S,g,w),S+2}function m(g,w){let S=Math.floor(g),E=Math.floor(w),z=g-S,x=w-E;z=z*z*(3-2*z),x=x*x*(3-2*x);let M=d(S,E),k=i[M],A=i[M+1],H=i[M+2],W=i[M+3];return(k*(1-z)+A*z)*(1-x)+(H*(1-z)+W*z)*x}let l=new Float64Array(8),f=(g,w)=>{l[g]=i[w],l[g+1]=i[w+1],l[g+2]=i[w+2],l[g+3]=i[w+3]},c=na.toHalfFloat;function u(){let g=0,w=0;for(;g===0;)g=Math.random();for(;w===0;)w=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*w)}let p={x:NaN,y:NaN,z:NaN},v={dir:new ze(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let S=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+S*Math.sqrt(g)*u(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,w,S,E){return p.x=g,p.y=w,p.z=S,this.atPoint(p,E)},atPoint({x:g,y:w,z:S},E){let z=this.dir,x=g*z.x+S*z.y-this.adv,M=-g*z.y+S*z.x,k=m(x*.04,M*.1),A=m(x*.17+7.3,M*.24-3.1),H=.45+1*k+.35*(A-.5),W=.55+.45*Math.min(Math.max((w-s+.4)/5,0),1),R=this.U*H*W,B=(A-.5)*.45,D=Math.cos(B),N=Math.sin(B);return E.x=R*(z.x*D-z.y*N),E.y=R*(z.x*N+z.y*D),E}},_={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ze},uSize:{value:new ze(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let w=this.W*this.H;this.d=new Float32Array(w*2),this.v=new Float32Array(w*2),this.w0=new Float32Array(w);for(let S=0;S<this.H;S++)for(let E=0;E<this.W;E++)this.w0[S*this.W+E]=2*Math.PI*(1.15+.09*(m(E*.11,S*.13)-.5));this.data=new Uint16Array(w*4),this.tex=new bn(this.data,this.W,this.H,ur,wn),this.tex.minFilter=this.tex.magFilter=eo,this.tex.wrapS=this.tex.wrapT=ts,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:w,H:S,d:E,v:z,w0:x,data:M}=this,k=this.uSize.value.x/w,A=this.uSize.value.y/S,H=this.uMin.value.x,W=this.uMin.value.y,R=.38,B=.7,D=.16,N=3,C=v.dir.x,T=v.dir.y,L=v.adv,P=v.U,q=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),V=.35,j=(1-V)*1.05*v.mean*v.mean*q*q,$=B*j*C,ee=B*j*T,oe=B*V,J=NaN,Q=NaN,ae=NaN,ce=NaN;for(let re=0;re<S;re++){let me=W+(re+.5)*A,Z=me*T,te=me*C;for(let G=0;G<w;G++){let I=re*w+G,U=I*2,fe=H+(G+.5)*k,he=fe*C+Z-L,ue=-fe*T+te,K=he*.04,ne=ue*.1,ie=Math.floor(K),we=Math.floor(ne);K-=ie,ne-=we,K=K*K*(3-2*K),ne=ne*ne*(3-2*ne),(ie!==J||we!==Q)&&(J=ie,Q=we,f(0,d(ie,we)));let be=(l[0]*(1-K)+l[1]*K)*(1-ne)+(l[2]*(1-K)+l[3]*K)*ne;K=he*.17+7.3,ne=ue*.24-3.1,ie=Math.floor(K),we=Math.floor(ne),K-=ie,ne-=we,K=K*K*(3-2*K),ne=ne*ne*(3-2*ne),(ie!==ae||we!==ce)&&(ae=ie,ce=we,f(4,d(ie,we)));let Re=(l[4]*(1-K)+l[5]*K)*(1-ne)+(l[6]*(1-K)+l[7]*K)*ne,Te=P*(.45+1*be+.35*(Re-.5))*q,Ae=(Re-.5)*.45,_e=Math.cos(Ae),We=Math.sin(Ae),it=Te*(C*_e-T*We),Qe=Te*(C*We+T*_e),ht=Math.sqrt(it*it+Qe*Qe),jt=x[I],Ct=G>0?U-2:U,Zt=G<w-1?U+2:U,Rt=re>0?U-2*w:U,Wn=re<S-1?U+2*w:U,qo=E[Ct]+E[Zt]+E[Rt]+E[Wn]-4*E[U],To=E[Ct+1]+E[Zt+1]+E[Rt+1]+E[Wn+1]-4*E[U+1],Go=$+oe*ht*it-jt*jt*E[U]-2*R*jt*z[U]+N*qo,vn=ee+oe*ht*Qe-jt*jt*E[U+1]-2*R*jt*z[U+1]+N*To;z[U]+=Go*g,z[U+1]+=vn*g,E[U]+=z[U]*g,E[U+1]+=z[U+1]*g;let Ro=Math.sqrt(E[U]*E[U]+E[U+1]*E[U+1]);Ro>D&&(E[U]*=D/Ro,E[U+1]*=D/Ro),M[I*4]=c(E[U]),M[I*4+1]=c(E[U+1]),M[I*4+2]=c(ht)}}this.tex.needsUpdate=!0}},y=new ze,b=op(Le,(g,w,S)=>(v.at(g,w,S,y),El([y.x,y.y],g,S,v.dir.x,v.dir.y,v.adv)),n?null:{url:t,dir:v.dir.toArray(),top:s,state:()=>[v.U,v.adv]});return{WIND:r,Wind:v,Grass:_,Cloth:b}}function rp({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),s=-1,a=0,i=0,h=0,d="loading",m=c=>{if(!Number.isFinite(c))return;a=Math.max(a,Math.min(1,c));let u=a===1?100:Math.min(99,Math.round(a*100));u!==s&&(s=u,n?.report?.(u),o&&(o.style.transform="scaleX("+u/100+")"),r&&(r.textContent=u+"%"),n&&n.setAttribute("aria-valuenow",String(u)))},l=c=>{Number.isFinite(c)&&(i=Math.max(i,c),m(i))},f=c=>{clearInterval(h),h=setInterval(()=>{if(a>=c-5e-4){clearInterval(h);return}m(Math.max(i,a+(c-a)*.08))},120)};return m(.02),e(c=>{if(c.type==="progress"&&c.total)l(.02+.43*Math.min(1,c.loaded/c.total));else if(c.type==="stage"){let u={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[c.stage];u&&typeof c.frac=="number"?(clearInterval(h),l(u[0]+(u[1]-u[0])*Math.min(1,c.frac))):u&&(l(u[0]),f(c.stage==="warming"?.855:u[1]))}else c.type==="ready"&&(clearInterval(h),l(1))}),addEventListener("message",c=>{c.origin!==location.origin||c.source!==window.parent||!c.data||d==="done"||c.data.isola==="progress"&&typeof c.data.f=="number"&&l(Math.min(.99,c.data.f))}),{ready(){d!=="done"&&(d="done",clearInterval(h),t())},get state(){return d}}}var ap=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),E0=e=>Math.atan2(Math.sin(e),Math.cos(e)),t5=1.9;function sp({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:s,onChange:a,enabled:i,lens:h=()=>{}}){let d={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},m=(Z=innerWidth/innerHeight)=>{let te=ap((Z-.5)/1.1),G=d.tall,I=d.wide,U=G.fov+(I.fov-G.fov)*te,fe=2*Math.atan(Math.tan(d.open*Math.PI/180)/Z)*180/Math.PI;return{fov:Math.min(U,Math.max(32,fe)),pitch:G.pitch+(I.pitch-G.pitch)*te}},l=0,f=null,c=()=>f?f.lens(innerWidth/innerHeight):m(),u=Z=>{Z===l&&!Z||(l=Z,h(Z,c().fov,d.near))},p=null,v=[],_="free",y=null,b=new qc,g=new ze;function w(Z){Z.updateWorldMatrix(!0,!1);let te=Z.geometry;te.boundingBox||te.computeBoundingBox();let G=te.boundingBox.clone(),I=te.attributes.position,U=-1/0,fe=new Y,he=(G.max.x-G.min.x)*.2,ue=(G.min.z+G.max.z)/2;if(I&&I.array)for(let we=0;we<I.count;we++)fe.fromBufferAttribute(I,we),Math.abs(fe.x)<he&&fe.z>ue&&fe.y>U&&(U=fe.y);Number.isFinite(U)||(U=G.min.y+(G.max.y-G.min.y)*.4);let K=Z.matrixWorld.clone(),ne=new Y(0,U,ue+(G.max.z-ue)*.15).applyMatrix4(K),ie=new Y().setFromMatrixColumn(K,2);ie.y=0,ie.normalize(),p={mat:K,inv:K.clone().invert(),bb:G,seat:ne,fwd:ie}}function S(Z,te=0){Z.updateWorldMatrix(!0,!1);let G=Z.geometry;G.boundingBox||G.computeBoundingBox();let I=G.boundingBox.clone();te&&I.expandByScalar(-te),v.push({inv:Z.matrixWorld.clone().invert(),bb:I})}let E=new Y,z=new Y,x=new Ve,M=new kc,k=new Y;function A(Z,te,G,I,U){if(E.copy(G.origin).applyMatrix4(Z),z.copy(G.direction).transformDirection(Z),x.copy(te),I){let fe=new Y().setFromMatrixColumn(U,0).length(),he=new Y().setFromMatrixColumn(U,1).length(),ue=new Y().setFromMatrixColumn(U,2).length();x.min.x-=I/fe,x.max.x+=I/fe,x.min.y-=I/he,x.max.y+=I/he,x.min.z-=I/ue,x.max.z+=I/ue}return M.set(E,z),M.intersectBox(x,k)?k.applyMatrix4(Z.clone().invert()).distanceTo(G.origin):1/0}function H(Z,te,G){if(!p||!i())return!1;let I=t.getBoundingClientRect();g.set((Z-I.left)/I.width*2-1,-((te-I.top)/I.height)*2+1),e.updateMatrixWorld(),b.setFromCamera(g,e);let U=b.ray,fe=p.seat.distanceTo(U.origin),he=I.height/2/Math.tan(e.fov*Math.PI/360),ue=Math.max(.05,(G?14:4)*fe/he),K=A(p.inv,p.bb,U,ue,p.mat);if(!Number.isFinite(K))return!1;for(let ne of v)if(A(ne.inv,ne.bb,U,0,null)<K-.3)return!1;if(s()){let ne=s(),ie=U.origin.x-ne.x,we=U.origin.z-ne.z,be=U.direction.x,Re=U.direction.z,Te=be*be+Re*Re,Ae=2*(ie*be+we*Re),_e=ie*ie+we*we-.6*.6,We=Ae*Ae-4*Te*_e;if(Te>1e-9&&We>0){let it=(-Ae-Math.sqrt(We))/(2*Te);if(it>0&&it<K-.3&&U.origin.y+U.direction.y*it<ne.top)return!1}}return!0}let W=(Z,te,G,I=new Y)=>I.set(p.seat.x+p.fwd.x*G-p.fwd.z*Z,p.seat.y+te,p.seat.z+p.fwd.z*G+p.fwd.x*Z),R=()=>Math.atan2(-p.fwd.x,-p.fwd.z);function B(Z,te,G=new Y){W(0,d.up+Math.sin(te)*d.nod,d.ahead,G);let I=d.lean+d.dip*ap((-te-.15)/.75);return G.x+=Math.sin(Z)*I,G.z+=Math.cos(Z)*I,G}let D=()=>{let Z=R(),{pitch:te}=m();return{pos:B(Z,te),yaw:Z,pitch:te}};function N(){let Z=new Y;p.mat.decompose(new Y,new pt,Z);let te=p.seat.clone().applyMatrix4(p.inv),G=W(0,0,(p.bb.max.z-te.z)*Z.z+t5+.35),I=s();if(I){let U=G.x-I.x,fe=G.z-I.z,he=Math.hypot(U,fe);if(he<I.r+.2){let ue=(I.r+.2)/Math.max(he,.001);G.x=I.x+U*ue,G.z=I.z+fe*ue}}return G.y=Math.max(1.2,r(G.x,G.z)+1.8),{pos:G,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let C=Z=>(Z=Math.pow(Z,.85),Z*Z*Z*(Z*(6*Z-15)+10));function T(Z){let te=0;for(let ue=1;ue<Z.length;ue++)te+=Math.hypot(Z[ue].x-Z[ue-1].x,Z[ue].z-Z[ue-1].z);let G=Math.min(600,Math.max(8,Math.ceil(te/.08))),I=te/G,U=[Z[0]],fe=1,he=0;for(let ue=1;ue<G;ue++){let K=Z[fe-1],ne=Z[fe],ie=Math.hypot(ne.x-K.x,ne.z-K.z);for(;ue*I-he>ie&&fe<Z.length-1;)he+=ie,fe++,K=ne,ne=Z[fe],ie=Math.hypot(ne.x-K.x,ne.z-K.z);let we=(ue*I-he)/(ie||1);U.push({x:K.x+(ne.x-K.x)*we,z:K.z+(ne.z-K.z)*we})}if(U.push(Z.at(-1)),Z.length>2)for(let ue=Math.ceil(2*(.4/I)**2)+6;ue--;){let K=U[0];for(let ne=1;ne<G;ne++){let ie=U[ne];U[ne]={x:ie.x*.5+(K.x+U[ne+1].x)*.25,z:ie.z*.5+(K.z+U[ne+1].z)*.25},K=ie}}return{p:U,L:te}}let L=.8,P=new Y;function q(Z,te,G,I,U=E0(te.yaw-n.yaw)){let fe=(I==="seated"?n.vel:P).clone().setY(0).clampLength(0,3);P.set(0,0,0),y={lens:l,T:G,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:U,end:te,way:G?T([{x:e.position.x,z:e.position.z},...Z,{x:te.pos.x,z:te.pos.z}]):null,coast:fe,t:0,next:I}}function V(Z){let te=Z.x-p.seat.x,G=Z.z-p.seat.z,I=p.fwd,U=-te*I.z+G*I.x,fe=te*I.x+G*I.z,he=s(),ue=U<0?-1:1,K=[];if(fe<.9&&!(Math.abs(U)<1.2&&fe>.2)){if(he){let ne=W(ue*2.1,0,-.3),ie=ne.x-Z.x,we=ne.z-Z.z,be=Math.min(1,Math.max(0,((he.x-Z.x)*ie+(he.z-Z.z)*we)/(ie*ie+we*we||1)));Math.hypot(Z.x+ie*be-he.x,Z.z+we*be-he.z)<1.1&&(ue=-ue)}(Math.abs(U)<1.6||fe<-.6)&&K.push(W(ue*2.15,0,-.3)),K.push(W(ue*1.35,0,.95))}else fe>1.1&&K.push(W(Math.max(-.5,Math.min(.5,U)),0,.9));return{list:K,way:ue}}function j(){let{list:Z,way:te}=V(e.position),G=D(),I=E0(G.yaw-n.yaw);Math.abs(I)>2.6&&I*te>0&&(I-=te*2*Math.PI);let U=0,fe=e.position;for(let he of[...Z,G.pos])U+=Math.hypot(he.x-fe.x,he.z-fe.z),fe=he;q(Z,G,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(U,.62),2.2+.75*Math.abs(I))),"seated",I)}function $(Z,te=null){if(!(!(p||te)||_==="in"||_==="seated")){if(f=te,_="in",a(!0),f){let G=f.pose(innerWidth/innerHeight),I=E0(G.yaw-n.yaw);q([],G,Z?0:f.lasts(e.position.distanceTo(G.pos),Math.abs(I)),"seated",I),Z&&oe(0);return}Z?(q([],D(),0,"seated"),oe(0)):j()}}function ee(){if(_!=="seated"&&_!=="in")return;if(f){q([],f.out(n),f.up,"free"),_="out",a(!1);return}let Z=_==="seated"||e.position.distanceTo(p.seat)<1.6,te=N(),G=Z?[]:V(e.position).list;q(G,te,Z?1.7:2.2,"free"),_="out",a(!1)}function oe(Z){if(_!=="free"){if((_==="seated"||_==="in")&&o()&&ee(),n.vel.set(0,0,0),y){let te=y;te.t=Math.min(te.T,te.t+Z);let G=te.T>0?te.t/te.T:1,I=C(G),{from:U,end:fe}=te;if(G<1){let{p:he}=te.way,ue=te.t<L?te.t*(1-te.t/L)**3:0,K=I*(he.length-1),ne=Math.min(he.length-2,Math.floor(K)),ie=K-ne;P.copy(e.position),e.position.set(he[ne].x+(he[ne+1].x-he[ne].x)*ie+te.coast.x*ue,U.y+(fe.pos.y-U.y)*I,he[ne].z+(he[ne+1].z-he[ne].z)*ie+te.coast.z*ue),Z>0&&P.subVectors(e.position,P).divideScalar(Z),n.yaw=U.yaw+te.turn*I,n.pitch=U.pitch+(fe.pitch-U.pitch)*I}else e.position.copy(fe.pos),n.yaw=U.yaw+te.turn,n.pitch=fe.pitch,P.set(0,0,0);n.lookX=n.lookY=0,u(te.lens+((te.next==="seated"?1:0)-te.lens)*I),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),te.t>=te.T&&(_=te.next,y=null,f&&(_==="free"?f=null:f.settle()));return}_==="seated"&&(u(1),f?f.keep(n,Z,e.position):(n.pitch=Math.max(d.down,Math.min(d.high,n.pitch)),B(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let J=null,Q=null,ae=0,ce=0,re=!1;t.addEventListener("pointerdown",Z=>{Z.isPrimary&&Z.button===0&&(Q={id:Z.pointerId,x:Z.clientX,y:Z.clientY,t:performance.now()})}),addEventListener("pointerup",Z=>{let te=Q;if(Q=null,!te||Z.pointerId!==te.id)return;let G=Z.pointerType!=="mouse",I=G?12:6;Math.hypot(Z.clientX-te.x,Z.clientY-te.y)>I||performance.now()-te.t>600||(_==="free"&&H(Z.clientX,Z.clientY,G)?$(!1):_==="free"&&J&&(g.set(Z.clientX/innerWidth*2-1,1-Z.clientY/innerHeight*2),e.updateMatrixWorld(),b.setFromCamera(g,e),J.hit(b.ray)&&$(!1,J)))}),t.addEventListener("pointermove",Z=>{if(Z.pointerType!=="mouse"||Z.buttons){re&&me(!1);return}let te=Z.clientX,G=Z.clientY,I=()=>{ae=performance.now(),me(_==="free"&&H(te,G,!1))};clearTimeout(ce),performance.now()-ae>60?I():ce=setTimeout(I,60)}),t.addEventListener("pointerleave",()=>me(!1));function me(Z){Z!==re&&(re=Z,document.body.classList.toggle("over-bench",Z))}return{addBench:w,addOccluder:S,get offer(){return J},set offer(Z){J=Z},tick:oe,sit:$,stand:ee,pose:D,headAt:B,holds:()=>_!=="free",release(){_!=="free"&&(_="free",y=null,u(0),a(!1),f=null)},refit(){l&&h(l,c().fov,d.near)},lens:m,get state(){return _},get place(){return f},ready:()=>!!p&&i(),far:Z=>p?Math.hypot(Z.x-p.seat.x,Z.z-p.seat.z):1/0,get info(){return p&&{seat:p.seat.toArray(),fwd:p.fwd.toArray(),ground:r(p.seat.x,p.seat.z)}},LOOK:d}}function ip(e,t){let n=e.matrixWorld.clone().invert(),o=new Ee,r=Ts(n),s=new At,a=new Ve,i=new Y,h=new Y,d=[],m=new WeakMap;function l(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),i.setFromMatrixPosition(o);let _=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!_||i.y<.2||i.y>3.2)return 0;let y=t.z[_>0?1:0];if(Math.abs(i.z-y)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let b=0;b<4;b++)if(h.set(b&1?1:-1,b&2?1:-1,-1).applyMatrix4(o),(h.z-y)*_<.1||(h.sub(i),h.z*_>=0)||(h.multiplyScalar((y-.4*_-i.z)/h.z).add(i),!(h.x>t.x[0]+.6&&h.x<t.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return _}function f(v){v?.visible&&(v.visible=!1,d.push(v))}function c(v,_){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let y=m.get(v);y||(v.updateWorldMatrix(!0,!1),y=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),m.set(v,y)),(_>0?y.max.z<t.z[1]-1.5:y.min.z>t.z[0]+1.5)&&f(v)}function u(v,_,y,b){let g=l(v);if(g){if(f(_),b){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let w=t.z[g>0?1:0],S=(E,z)=>{!E.visible||!E.geometry.boundingBox||(a.copy(r.local(E,z)),g>0?a.min.z=Math.max(a.min.z,w-.45):a.max.z=Math.min(a.max.z,w+.45),(a.isEmpty()||!s.intersectsBox(a))&&r.omit(E))};for(let{mesh:E,drift:z}of b)S(E,z);for(let E of y)S(E.mesh,1.05);return}for(let w of y)c(w.mesh,g)}}function p(){for(r.end();d.length;)d.pop().visible=!0}return{covered:l,begin:u,end:p}}var lp=[.003,.006],z0=6e3;function cp({camera:e,size:t=512,share:n=.05,knobs:o={}}){let r=[],s=[],a=new Y,i=new Y;function h(l,f=0){l.geometry.boundingSphere||l.geometry.computeBoundingSphere(),r.some(c=>c.o===l)||r.push({o:l,least:f})}function d(){if(o.lakeLevels===!1)return;let l=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:f,least:c}of r){let u=f.geometry,p=u.index,v=u.boundingSphere;f.getWorldScale(i);let _=a.copy(v.center).applyMatrix4(f.matrixWorld).distanceTo(e.position)-v.radius*Math.max(i.x,i.y,i.z),y=p;for(let{error:b,index:g}of f.userData.lod?.fine||[])g.count<y.count&&(b<=c||_>b*l)&&(y=g);y!==p&&(s.push(f,p),u.setIndex(y))}}function m(){for(;s.length;){let l=s.pop();s.pop().geometry.setIndex(l)}}return{add:h,mirror:d,main:m,list:r}}var k0=5e4,fp=e=>e.isInterleavedBufferAttribute?e.data:e,T0=e=>{let t=e.getWorldScale(new Y);return Math.max(t.x,t.y,t.z)||1};function up(e,t){let n=new Set;for(let r of t){for(let s of Object.values(r.geometry.attributes))n.add(fp(s));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>n.has(fp(s)))&&o.push(r)}),o}function dp(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:s=null,farOnly:a=[],keep:i=new Set}){return new Promise((h,d)=>{let m;try{m=new Worker(n,{type:"module"})}catch(v){d(v);return}let l=[],f=performance.now(),c=0,u=(v,_,y,b)=>{let g=v.geometry,w=g.index,S=g.attributes.position;if(!w||!w.array||!S||g.groups.length)return;let E=S.count,z=new Float32Array(E*3);for(let M=0;M<E;M++)z[M*3]=S.getX(M),z[M*3+1]=S.getY(M),z[M*3+2]=S.getZ(M);let x=new Uint32Array(w.array);l.push({id:c,o:v,level:_,before:x.length/3,n:E}),m.postMessage({id:c++,index:x,positions:z,target:Math.max(3,Math.floor(x.length*y/3)*3),error:b/T0(v),lock:_==="near"},[x.buffer,z.buffer])};for(let v of e)u(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||r),s&&u(v,"far",s.ratio,s.error);if(s)for(let v of a)u(v,"far",s.ratio,s.error);if(!l.length){m.terminate(),h([]);return}let p=new Map;m.onerror=v=>{m.terminate(),d(v.error||new Error(v.message))},m.onmessage=({data:{id:v,index:_}})=>{if(p.set(v,_),p.size<l.length)return;m.terminate();for(let g of t)g.geometry.dispose();let y=new Map;for(let g of l){let w=p.get(g.id),S=new ke(g.n<=65536?new Uint16Array(w):w,1),E=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(S),E.near=S):E.far=S;let z=y.get(g.o)||y.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);z[g.level==="near"?2:3]=w.length/3}for(let g of t)i.has(g.geometry)||wr(g,new Set);let b=[...y.values()];b.forEach(g=>g.push(Math.round(performance.now()-f))),h(b)}})}function Ei(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let s=0;s<o;s++)r[s*3]=n.getX(s),r[s*3+1]=n.getY(s),r[s*3+2]=n.getZ(s);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:T0(t)}})}function mp(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:s=a=>a()}){return new Promise((a,i)=>{let h;try{h=new Worker(t,{type:"module"})}catch(c){i(c);return}let d=performance.now(),m=new Map,l=[];for(let c of e)if(c.before=c.index.length/3,n&&l.push({j:c,ratio:n,error:o}),r)for(let u of r.errors)l.push({j:c,ratio:0,error:u,fine:!0});let f=l.length;if(!f){h.terminate(),a([]);return}h.onerror=c=>{h.terminate(),i(c.error||new Error(c.message))},h.onmessage=({data:{id:c,index:u}})=>{let{j:p,error:v,fine:_}=l[c],y=new ke(p.n<=65536?new Uint16Array(u):u,1),b=m.get(p)||m.set(p,[p.o.name,p.before,0]).get(p),g=p.o.userData.lod||(p.o.userData.lod={near:p.o.geometry.index,far:null,on:"near"});if(_?((b.fine||={})[v]=u.length/3,u.length<g.near.count/2&&((g.fine||=[]).push({error:v,index:y}),g.fine.sort((w,S)=>w.error-S.error))):(g.far=y,b[2]=u.length/3),--f===0){if(h.terminate(),r)for(let{o:S}of e){let{near:E,fine:z}=S.userData.lod;z&&s(()=>L0(S,r.moving.includes(S)?z.at(-1).index:E))}let w=[...m.values()];w.forEach(S=>S.push(Math.round(performance.now()-d))),a(w)}},l.forEach(({j:c,ratio:u,error:p},v)=>{let _=l[v+1]?.j!==c,y=_?c.index:c.index.slice(),b=_?c.positions:c.positions.slice();h.postMessage({id:v,index:y,positions:b,target:Math.max(3,Math.floor(c.before*u)*3),error:p/c.scale,lock:!1},[y.buffer,b.buffer]),_&&(c.index=c.positions=null)})})}var o5=e=>{let t=e.getWorldScale(new Y),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function R0(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=s=>{let a=new Float32Array(o*s.itemSize);for(let i=0,h=0;i<o;i++)for(let d=0;d<s.itemSize;d++)a[h++]=s.getComponent(i,d);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:T0(t),stretch:o5(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:r(n.attributes[s])}))}})}function Na(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let s=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let i=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(a.material)||!i.index||(a.userData.lod?.near||i.index).count<t*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||a.onBeforeRender!==mr.prototype.onBeforeRender||o.get(i)>1||i.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(i.attributes).some(h=>h.isInstancedBufferAttribute||h.usage===ns)||s(a)||n(a)||r.push(a)}),r}function A0(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(l){s(l);return}let i=[],h=performance.now(),d=0,m=()=>{let{o:l,index:f,positions:c,attributes:u,scale:p,stretch:v}=e[d];a.postMessage({mesh:{index:f,positions:c,attributes:u,scale:p,stretch:v,errors:n,keep:l.userData.keepThin??.5}})};a.onerror=l=>{a.terminate(),s(l.error||new Error(l.message))},a.onmessage=({data:l})=>{let f=e[d],c=f.o.userData.lod||={near:f.o.geometry.index,far:null,on:"near"},u=c.near.count,p=[f.o.name,f.index.length/3,u/3];l.forEach((v,_)=>{v.length>u/1.5||(u=v.length,p.push(u/3),(c.fine||=[]).push({error:n[_],index:new ke(f.n<=65536?new Uint16Array(v):v,1)}))}),i.push(p),o(f),f.index=f.positions=f.attributes=null,++d<e.length?m():(a.terminate(),i.ms=Math.round(performance.now()-h),r(i))},m()})}function L0(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function hp(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let s=0;s<16;s++)r=Math.max(r,Math.abs(o[s]-n[s])),n[s]=o[s];if(e||r>.002)for(;t.length;)t.shift()()}}}function Qn({at:e=80,back:t=65}){let n=[],o=new Y,r=new Y;function s(f){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),n.push(f)}let a=!1;function i(f){a=!1;for(let c of n){let u=c.userData.lod;if(!u||!u.far)continue;o.copy(c.geometry.boundingSphere.center).applyMatrix4(c.matrixWorld),c.getWorldScale(r);let p=o.distanceTo(f.position)-c.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);u.on==="near"&&p>e?(c.geometry.setIndex(u.far),u.on="far",a=!0):u.on==="far"&&p<t&&(c.geometry.setIndex(u.near),u.on="near",a=!0)}}function h(f){return i(f),a}function d(){for(let f of n){let c=f.userData.lod;c&&c.far&&c.on==="near"&&f.geometry.setIndex(c.far)}}function m(){for(let f of n){let c=f.userData.lod;if(c&&c.far&&c.on==="near"){let u=c.drawn||c.near;f.geometry.index!==u&&f.geometry.setIndex(u)}}}function l(f,c,u=1/3){for(let p of n){let v=p.userData.lod;if(!v.fine)continue;o.copy(p.geometry.boundingSphere.center).applyMatrix4(p.matrixWorld),p.getWorldScale(r);let _=o.distanceTo(f.position)-p.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),y=v.on==="far"?v.far:v.near;for(let{error:b,index:g}of v.fine)g.count<y.count&&_>(v.drawn===g?.9:1)*b*c/u&&(y=g);v.drawn=y,p.geometry.index!==y&&p.geometry.setIndex(y)}}return{add:s,update:h,meshes:n,mirror:d,main:m,eye:l}}var pn=typeof WebAssembly=="object"&&rl.supported,_o=pn?rl:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;pn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var uo="v902",Z0="v797",Ap,n5=new Promise(e=>{Ap=e}),Be=new URLSearchParams(location.search).has("dev");Be&&document.body.classList.add("dev");var Lp=Promise.resolve(Od).then($1),Me=new URLSearchParams(location.search),so=matchMedia("(hover: none) and (pointer: coarse)").matches,Ce={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ce;Ce.slim=jf;var or=Me.has("capture")?null:$d(),J0=ei&&!or;or&&qd();var{WORLD_URL:Dp,GLB_URL:Hp,GLB_ABS:O0,GLB_BYTES:pp,halfMeadow:r5,MEADOW_URL:a5,MEADOW_ABS:s5,MEADOW_SOURCE:$i,MEADOW_REST_URL:i5,MEADOW_REST_ABS:Bp}=Gf(Me,Be,so&&pn);window.WORLD_URL=Dp;var ar=rp({onReport:Fd,onEnd:()=>{Eo.readyAt||(Eo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),ei?1800:300)}}),ec,Wp=new Promise(e=>{ec=e}),Pp=async e=>{let t=J0?await Gd(O0,uo,pp):null;return Mt(()=>_s({url:Hp,abs:O0,blob:t,size:pp,asked:e,cache:!Dp&&!Be&&!t?"background":!1},(n,o)=>{xt({type:"progress",loaded:n,total:o}),o-n<25e4&&ec()}),"the island",ms)},Np=e=>(console.error("island_world.glb failed to load",e),cn("The island could not load."),null),l5=performance.now(),Op=null,vp=J0?null:new Promise(e=>{Op=e}),tc=J0?null:Pp(Op).catch(Np),Cp=hf(uo),c5=so&&!(Be&&Me.has("phonesky"))?vf(!0,Z0):null;vp&&await Promise.race([vp,new Promise(e=>setTimeout(e,100))]);var ge=(()=>{try{return new Dc({powerPreference:so?"high-performance":"default",antialias:Me.has("aa"),preserveDrawingBuffer:Me.has("capture")})}catch(e){throw cn("This browser could not start WebGL 2 for the island."),e}})();ge.debug.checkShaderErrors=Be;tc||=Pp().catch(Np);var C0=()=>Mt(al(()=>import("./ktx2-loader-QML442WB.js"),"the texture reader"),"the texture reader",ms),Fp=/island_world_phone/.test(Hp),Ci=X1(ge),Ip=async(e,t)=>Ci?new Ws:Object.assign(new(await e).KTX2Loader().setWorkerLimit(Ji).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ge),{early:t}),oc=Fp&&!Ci?C0():null,f5=oc&&pf();for(let e of[oc,window.GRIDS_FETCH])e?.catch(()=>{});so&&y0(ge,4);ef(ge,{size:so?512:1024});rf(ge,so?512:1024);nf(ge);bh(ge,()=>ar.state!=="done"?!1:(V0.last&&!(or&&performance.now()-Se.ready<6e4)&&Vd({...V0.last,hour:ho?.turn??0,bench:Ie.state!=="free"&&!Ie.place}),!0));ge.shadowMap.enabled=!0;ge.shadowMap.type=hc;var u5=e=>Mt(()=>import("./detect-gpu-N7LOP73L.js"),"the table of GPUs").then(t=>t.getGPUTier(e)),mn=!so&&!Me.get("tier")&&!Me.has("capture")?await xr(u5({glContext:ge.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null),"the table of GPUs",4e3):null,nc=!!(mn&&mn.type==="BENCHMARK"&&mn.tier<=1),d5=nc||!pn;pn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");mn&&console.info(`gpu: ${mn.gpu||"?"} rank ${mn.tier} (${mn.type})${mn.fps?" (~"+mn.fps+" fps in the table)":""}${nc?" - the light tier":""}`);var qp=!1,ko=Ph({renderer:ge,q:Me,touchFirst:so,dev:Be,knobs:Ce,mirrorTarget:()=>mo&&mo.userData.mirror,onDprChange:()=>{qp&&wt.resize()},light:d5,hooks:{samples:e=>{let t=wt.samples;return wt.setSamples(e),t},kuwHalf:e=>{let t=wt.kuwaharaHalf;return wt.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Va.value;return Va.value=e,zs({near:e,far:Yi.value,from:rr.value.x,to:rr.value.y,feet:Qi.value}),t}}}),xe=ko.memory,Eo=ko.TIER;xe&&y0(ge,4);window.TIER=Eo;window.applyDpr=ko.applyDpr;Object.assign(ge.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ge.setDrawingBufferSize(innerWidth,innerHeight,ko.fitDpr(ko.dpr));addEventListener("resize",ko.requestResize);ge.toneMapping=wc;ge.outputColorSpace=Ao;document.getElementById("app").appendChild(ge.domElement);var ve=new $o;Me.has("noorder")||r1(Le,ge,ve);var F0=null,Dt=rh(),Gp=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:er?.from(e.position)?er:null},m5=_m(ve,Yo,Ce,Gp,()=>j0,Dt,e=>Ce.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>F0?.from(e.position)?F0:null);ve.background=new Kt("#8b95ab");ve.fog=new Hc("#98a0b2",900,3400);var I0={value:null},$a={value:new Y(.84,.242,.485).normalize()},rc={value:1},xp=window.GRIDS_FETCH,Bn=await Mt(al(async()=>{let e=xp||fetch("./world-grids.bin?v="+uo);xp=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return V1(await t.arrayBuffer())},"the ground"),"the ground",ms).catch(e=>{throw cn("The island could not load."),e});F0=xh(Bn.island);var h5=hh(Bn.island),Jr={...Bn.profile,originalGround:Bn.ground},Ht=Wf?Pf(Bn.island,.02,{trunk:Ko}):null,Up=Jr.offsets[se.nodes.house],Ne={state:"idle",pending:!1,door:null,load:()=>{}},kt={value:1};for(let e of Object.values(Js.views))for(let t of["eye","target"])e[t][1]+=Up;var nr=[],ji={value:mf(new Oc,"./interior-warm.webp?v="+Z0,"the room's paint")};xe&&(ji.value.userData.halved=!0);nr.push(ji.value);ji.value.colorSpace=Ao;var sr=Me.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,p5=!xe&&(!sr||Be||Me.has("capture")),$t=xf({scene:ve,build:Z0,plate:c5,phone:xe&&!(Be&&Me.get("phonesky")==="0"),visibleSun:$a,visibleSunOn:rc,billow:p5,still:sr,halve:e=>{xe?As(e,1024):Be&&Me.get("sky")==="half"&&As(e,1024)}});nr.push($t.panoTex);$t.billowTex&&nr.push($t.billowTex);I0.value=$t.panoTex;window.SKY=$t;var Vp=Zh({canvas:ge.domElement}),{camera:pe,controls:ac,heroFov:$p,HORIZON:sc,applyHorizon:Ki,LOOKAT:Fi,setCamMode:jp,restoreHero:ic,restoreDefault:Kp}=Vp,lc=e=>(...t)=>(Ie.release(),e(...t));window.LOOKAT=lc(Fi);window.restoreHero=lc(ic);window.restoreDefault=lc(Kp);var{COLLIDE:fo,groundY:Je,registerBox:gp,registerLine:v5,buildGroundGrid:x5,collideCamera:Xp}=Bh({camera:pe,grid:Bn.island}),Ii=_h({groundY:Je});window.COLLIDE=fo;window.groundY=Je;var zo=Wh({camera:pe,controls:ac,groundY:Je,locked:()=>Ne.pending,canvas:ge.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{Ie.holds()||Xp(e,t)},fov0:$p(innerWidth/innerHeight),touchFirst:so,onHeroKey:()=>{Ie.release(),ic()}});Vp.bindFly(zo);var{FLY:Ot,MOVE:q0,fly:Yp,walk:Qp}=zo;await new Promise(e=>setTimeout(e,0));var Tt=du({scene:ve,camera:pe,groundY:Je,still:sr,lightTier:xe,wind:()=>yt.gust.value});window.LIFE=Tt;await new Promise(e=>setTimeout(e,0));var Zp=[],qi=null,D0=(e,...t)=>{qi?qi[e](...t):Zp.push([e,t])},g5=()=>Mt(()=>import("./songbird-Y52ZPVGI.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:ve,camera:pe,groundY:Je,obstacles:fo,still:Me.has("capture"),calm:sr&&!Me.has("capture"),sunward:$a,visitor:()=>({seated:Ie.state==="seated"&&!Ie.place||et?.seated,indoors:!!window.HOUSE_WALK?.walking,free:ar.state==="done"}),hour:()=>ho?.dark?1:0});for(let[n,o]of Zp)t[n](...o);t.root.visible=t.shade.visible=!1;{let n=[];for(let o of[t.root,t.shade])o.traverse(r=>r.isMesh&&n.push(r));await wt.prepare(ve,pe,n)}window.SONGBIRD=qi=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=q0;var Ie=sp({camera:pe,canvas:ge.domElement,FLY:Ot,groundY:Je,trunk:()=>fo.trunk,moving:()=>zo.KEYS.w||zo.KEYS.a||zo.KEYS.s||zo.KEYS.d||!!(q0.f||q0.r),enabled:()=>ar.state==="done"&&Ot.on&&!Ne.pending,lens:(e,t,n)=>{sc.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:fo.close?g0:1.5;pe.near=o+(n-o)*Math.min(1,e*2.4)}pe.fov=Ot.fov0+(t-Ot.fov0)*e,Ki()},onChange:e=>{document.body.classList.toggle("seated",e),Ie.place?(Ie.place.dim(e),w5()):y5(e)}});Be&&(window.OPENING=ar,window.SEAT=Ie);var ho=null,G0=null;function y5(e){ho?ho.sit(e):e&&cc()}function cc(){return hn?G0||=Mt(()=>import("./hours-HB25MXR7.js"),"the hours").then(({createHours:e})=>{let t=[];return ve.traverse(n=>{n.material?.name?.startsWith(se.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&t.push(n)}),e({renderer:ge,scene:ve,camera:pe,sky:$t,sea:mo,sun:Hn,oilSun:rt,shadow:Pe,post:wt,seat:Ie,groundY:Je,panes:t,home:ve.getObjectByName(se.nodes.house),house:()=>window.HOUSE_WALK,warpAt:to.has("warp")?n=>s2(n,qa):null,life:Tt,phone:xe,still:sr})}).then(e=>(ho=e,Be&&(window.HOURS=e),e.sit(!Ie.place&&(Ie.state==="in"||Ie.state==="seated")),e)).catch(e=>{G0=null,console.warn("the hours did not load",e)}):null}var Gi=null,yp=null;function w5(){let e=Ie.place;hn&&(yp||=Mt(()=>import("./loft-sights-IGLAKWJ7.js"),"the loft's sights").then(({createLoftSights:t})=>{Gi=t({renderer:ge,scene:ve,camera:pe,sea:mo,post:wt,groundY:Je,still:sr,pose:e.pose(innerWidth/innerHeight),hour:()=>ho?.turn??0,sails:()=>((ho?.on?ho.U.uDrift.value:0)+$t.shift.value)*2*Math.PI,swell:$t.grown,plate:$t.panoTex,leaper:Tt?.leap,phone:xe}),Be&&(window.LOFTDAY=Gi)}).catch(t=>{yp=null,console.warn("the loft's sights did not load",t)}))}var H0=null,wp=!1,B0=null,bp=!1;function b5(){let e=window.HOUSE_WALK?.foot>2.6;e&&!bp&&(bp=!0,Mt(()=>import("./loft-seat-JU7K45BD.js"),"the seat in the loft").then(o=>{B0=o.loftSeat({walk:window.HOUSE_WALK,still:sr,free:()=>ar.state==="done"&&!Ne.pending,taken:()=>!!et?.busy||Lo().asks}),Be&&(window.LOFTSEAT=B0)}).catch(o=>console.warn("no cushions to sit on",o)));let t=Ie.place||(e?B0:null),n=(t||Ie).far(pe.position);if(!t&&n<16&&!G0&&Ie.ready()&&!Me.has("capture")&&cc(),H0)return H0.near(n,t);wp||!(t||n<16&&Ie.ready())||(wp=!0,Mt(()=>import("./bench-prompt-XFBJIW7L.js"),"the words by the bench").then(({createBenchPrompt:o})=>{H0=o({seat:Ie,touch:so,taken:()=>!!et?.busy||!!window.HOUSE_WALK?.walking||Lo().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var U0=!1,V0=jd({camera:pe,fly:Ot,free:()=>ar.state==="done"&&Ot.on&&Ie.state==="free"&&!et?.busy&&!Ne.pending&&!window.SCROLL?.busy&&!window.HOUSE_WALK?.guiding&&!window.HOUSE_WALK?.climbing}),Bi=null,Wi=null,Io=null,zi=[],Nt=[Tt.insects.mesh,Tt.insects.wings],$0,j0=[],er=null,ki=null,fn=Qn({at:38,back:32}),Fa=Qn({at:54,back:51}),Pi=Qn(xe?{at:45,back:40}:{at:90,back:80}),Co=xe&&pn&&!Me.has("fulldetail")?[]:null,S5=xe&&pn&&!Me.has("fulldetail"),tr=!xe&&pn&&!(Be&&Me.get("mirrorlod")==="0")?[]:null,Ti=tr?cp({camera:pe,knobs:Ce}):null,Sp=[.003,.01],Jp=tr?Qn({at:1/0,back:-1/0}):null,Xi=xe&&!Me.has("fullmeadow"),ao=[],mo=null,hn=null,e2=Ns(2.45,Jr),{WIND:yt,Wind:Ua,Grass:gt,Cloth:Ue}=np({islandTop:e2,clothWorkerUrl:new URL("./cloth-worker.js?v="+uo,import.meta.url).href,syncCloth:Me.has("syncCloth"),field:xe?[96,48]:[160,80]}),{Tree:Bt,TREE_VOLUME:M5,BARK_DECL:_5,BARK_GIRTH:E5}=Xh({wind:()=>Ua,collide:fo}),z5=Cp.crown,k5=Cp.foot,T5={value:new Kt(.269,.1863,.1262)},Mp=null,Fo=null,t2=null,ea=gh(xe?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),Yi={value:xe?.06:.25},rr={value:new ze(xe?6:5,xe?60:38)},Va={value:xe?.2:1},o2={value:xe?2.04:1e3},Qi={value:xe?.26:0};zs({near:Va.value,far:Yi.value,from:rr.value.x,to:rr.value.y,feet:Qi.value});var Zi=Vf[xe?"phone":"desk"],n2={value:new ze(...Zi.bare)},r2={value:new tt(...Zi.kin)},R5={value:new ze(...Zi.rise)};ll(Zi.bare);Be&&(window.NEARGRASS={BARE:n2,KIN:r2,setBare:ll,near:e=>{Va.value=e,zs({near:e,far:Yi.value,from:rr.value.x,to:rr.value.y,feet:Qi.value})}});var un=xe?Qn({at:80,back:65}):null,Ni=xe?Qn({at:1/0,back:-1/0}):null,Oa=null,Ia=hp(Me.has("capture"));window.CROWN=Fo;var Dn={level:{value:.02}};dm(Lp,Dn.level);var qa=new Ve,rt=$a,Pe={map:{value:null},near:{value:null},matrix:{value:new Ee},size:{value:new ze(2048,2048)},on:{value:0},lite:{value:xe&&!Me.has("fulldetail")&&!(Be&&Me.get("shlite")==="0")?1:0}},a2={value:0},Ui={value:1},fc={value:xe?.35:.25},K0={c:{value:new Y},h:{value:new Y(1,1,1)}},Yr=null,Mo={c:{value:new tt(0,0,1,0)},half:{value:new ze(0,0)},hc:{value:new tt(0,0,1,0)},hh:{value:new ze(0,0)}};function s2(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,a=r*n[0]+s*n[1],i=r*o[0]+s*o[1],h=t.max.y-t.min.y,d=Math.min(1,Math.max(0,(e.y-t.min.y)/h)),m=(b,g,w)=>{let S=Math.min(1,Math.max(0,(w-b)/(g-b)));return S*S*(3-2*S)},l=a/6.87,f=i/4.63,c=b=>Math.min(1.2,Math.max(-1.2,b)),u=-.16*(1-l*l)*m(.45,1,d)+.045*Math.sin(l*5.1+1.3)*m(.4,.62,d),p=.055*d*(.6+.4*Math.sin(l*2.3+.7))*c(f),v=.04*d*(.6+.4*Math.sin(f*2.9+2.1))*c(l),_=o[0]*p+n[0]*v+.018*Math.sin(e.y*1.7+a*.9)*d,y=o[1]*p+n[1]*v+.018*Math.sin(e.y*1.3+i*1.1)*d;return new Y(_,u,y)}var A5={value:jn.points.slice(0,-1).map((e,t)=>new tt(...e,...jn.points[t+1]))},L5=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${ba}
  ${Qs}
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
  const float ISLAND_TOP = ${e2.toFixed(2)};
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
`,_p=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,D5=`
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
  #endif`,H5=xe?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.){ float mass_=turfMass(vEntryRest,.10); vDeep*=mix(vec3(1.),mix(vec3(.38,.58,.54),vec3(1.44,1.48,.95),mass_)*turfAir(vEntryRest,mass_),here_); } }`,B5="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Kr(e,t,n=!1,o=[1,1,1],r=!1,s=!1,a=!1,i=null){let[h,d,m]=o.map(l=>l.toFixed(4));e.onBeforeCompile=l=>{if((t==="blade"||t==="tree")&&(l.uniforms.uGardenBrush=jo()),l.uniforms.uWt=yt.t,t==="blade"&&(l.uniforms.uWindMean=yt.spd,l.uniforms.uGustDir=yt.gust,l.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+l.vertexShader),t==="tree"&&i&&Object.assign(l.uniforms,i),l.uniforms.uMirror=a2,l.uniforms.uLod=Ui,l.uniforms.uLodFar=Yi,l.uniforms.uLodNear=Va,l.uniforms.uLodFeet=Qi,l.uniforms.uLodRamp=rr,l.uniforms.uWidenMax=o2,l.uniforms.uBare=n2,l.uniforms.uKin=r2,l.uniforms.uRise=R5,l.uniforms.uMirrorKeep=fc,l.uniforms.uMirrorScale=Kf,l.uniforms.uStepC=Mo.c,l.uniforms.uStepHalf=Mo.half,l.uniforms.uHouseC=Mo.hc,l.uniforms.uHouseHalf=Mo.hh,Ht&&t==="blade"&&(Object.assign(l.uniforms,Ht.uniforms),l.vertexShader=Mn+Xo+vs+l.vertexShader,l.fragmentShader=Mn+Xo+l.fragmentShader),t==="tree"&&(l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(l.vertexShader=Fu+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(l.vertexShader=mu+l.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(l.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+l.vertexShader),t==="cut"){let f=xe?`#define SHADE_AT_POINTS
`:"";l.vertexShader=f+(f&&Fr)+Io.CUT_VERT+l.vertexShader,l.fragmentShader=f+Io.CUT_FRAG+Io.CUT_GLSL+l.fragmentShader.replace("#include <map_fragment>","")}t==="blade"&&r&&(l.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+l.vertexShader),t==="blade"&&s&&a?(l.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+l.vertexShader,l.uniforms.uRootC=K0.c,l.uniforms.uRootH=K0.h,l.vertexShader=l.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(l.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+l.vertexShader),l.uniforms.uGrassLean=gt.uLean,l.uniforms.uGrassFlut=gt.uFlut,l.uniforms.uGrassTex=gt.uTex,l.uniforms.uGrassMin=gt.uMin,l.uniforms.uGrassSize=gt.uSize,l.uniforms.uTrunk=Bt.uTrunk,l.uniforms.uBranch=Bt.uBranch,t==="tree"&&(l.uniforms.uGustDir=yt.gust),l.uniforms.uTreeBase=Bt.uBase,l.uniforms.uTreeH=Bt.uHeight,l.uniforms.uFlutter=Bt.uFlutter,l.uniforms.uTreeC=Bt.uCentre,l.uniforms.uTreeW=Bt.uWidth,l.uniforms.uLeafScale=ea.uniforms.uLeafScale,l.uniforms.uShMatrix=Pe.matrix,l.uniforms.uShMap=Pe.map,l.uniforms.uShNear=Pe.near,l.uniforms.uShSize=Pe.size,l.uniforms.uShOn=Pe.on,l.uniforms.uShLite=Pe.lite,(t==="blade"||t==="cut")&&(Object.assign(l.uniforms,Ii.uniforms),l.vertexShader=`#define HAS_PART
`+gi()+l.vertexShader),t==="blade"&&(l.uniforms.uBladeSun=rt,l.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+_p+Fr+l.vertexShader,l.fragmentShader=_p+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+l.fragmentShader),t!=="tree"&&(l.uniforms.uRearEntry=A5,l.uniforms.uRearEntryBounds={value:new tt(Math.min(...jn.points.map(f=>f[0]))-.6,Math.min(...jn.points.map(f=>f[1]))-.6,Math.max(...jn.points.map(f=>f[0]))+.6,Math.max(...jn.points.map(f=>f[1]))+.6)},l.vertexShader=`uniform vec4 uRearEntry[8];
`+l.vertexShader,l.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+l.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        }
        ${t==="cut"?Io.CUT_PAINT:""}
        #include <alphatest_fragment>`),l.fragmentShader=Ut+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${D5}
         diffuseColor.rgb*=vDeep;
         ${B5}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),l.vertexShader=L5+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${h}, ${d}, ${m}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${d};
        #endif
        transformed += _root3 / vec3(${h}, ${d}, ${m});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?Io.cutSway(h,d,m):`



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
                 ${t==="blade"?H5:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${il[0].toFixed(1)}, ${il[1].toFixed(1)}, lodDist)), uLod);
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${xe?".36":".18"}*keep)), keep-r1) : 1.;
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
                 transformed.x += fromRoot.x / ${h};
                 transformed.z += fromRoot.y / ${m};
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${d};
                 vec2 dsp = dspW / vec2(${h}, ${m});`}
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var Ji=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));_o.useWorkers?.(Ji);var X0=1,W5=()=>{X0++===0&&_o.useWorkers?.(Ji);let e=!0;return()=>{e&&--X0===0&&_o.useWorkers?.(0),e=!1}},i2=new MessageChannel,l2=[];i2.port1.onmessage=()=>l2.shift()();var dn=()=>new Promise(e=>{l2.push(e),i2.port2.postMessage(0)}),Y0=0,Ri=async e=>{performance.now()-Y0<4||(e&&xt(e),await dn(),Y0=performance.now())},Se={t0:l5,tiles:0};if(Be){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...s){let a=performance.now();Se[o+"First"]||(Se[o+"First"]=a),Se[o+"N"]=(Se[o+"N"]||0)+1;let i=r.apply(this,s);return i&&i.then?i.then(h=>(Se[o+"Last"]=performance.now(),h)):i})};e(_o,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Vi=new ds().setMeshoptDecoder(_o),Qr=Fp?await Ip(oc,f5):null;Qr&&(Vi.setKTX2Loader(Qr),Qr.init&&df(Qr));var je=Me.get("fish")!=="0"?Af({scene:ve,time:yt.t,light:e=>wo(e,rt,Pe,kt)}):null;je&&Nt.push(je.group);var et=null,P5=Be&&Me.has("meadowrest")&&!$i&&!Xi,c2=Xi&&!$i?r5():{url:a5,abs:s5},f2=()=>Promise.all([_s({...c2,cache:"background"},()=>{}),P5?_s({url:i5,abs:Bp,cache:"background"},()=>{}):null]);async function Ep([e,t],n){Se.meadowFetched=performance.now();let o={rest:t,twins:t?0:Xi?di:65536,workerUrl:new URL("./meadow-worker.js?v="+uo,import.meta.url).href,workers:n},r=$i?Vi:new ds().register(s=>o.plugin=new wi(s,o));try{let s=await r.parseAsync(e,"./");return o.plugin&&(Se.meadowDecode=Math.round(o.plugin.ms)),Se.meadowParsed=performance.now(),s}finally{o.rest=null}}var Ai,Zr=null;Wp.then(()=>{Zr=f2(),Zr.catch(()=>{})});var Oi=await tc;tc=null;xt({type:"stage",stage:"decoding"});Se.fetched=performance.now();Oi&&(ec(),await Wp);Oi&&Vi.parse(Oi,"./",async e=>{Oi=null,Se.parsed=performance.now(),!$i&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Me.has("interior")&&!navigator.connection?.saveData&&(Ai=Zr.then(x=>Ep(x,1)),Ai.catch(()=>{}),Zr=null),await n5,xt({type:"stage",stage:"building",frac:0}),await dn();let t=e.scene;e=null,hu(t,Le,Jr);let n=t.getObjectByName(se.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},s=new Map;{let x=[];t.traverse(M=>{M.isMesh&&M.userData.lodOf!==void 0&&x.push(M)});for(let M of x){let k=s.get(M.userData.lodOf)||{};M.userData.error?(k.fine||=[]).push({error:M.userData.error,index:M.geometry.index}):k[M.userData.lodLevel]=M.geometry.index,s.set(M.userData.lodOf,k),M.removeFromParent()}x.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let a=x=>{let M=x;for(;M.parent;)M=M.parent;return M},i=async x=>{if(!x.isMesh)return;let M=x.geometry.userData&&x.geometry.userData.quant;if(M&&!x.geometry.userData.dequantized){x.geometry.userData.dequantized=!0;let J=performance.now();for(let[ce,re]of Object.entries(M)){let me=performance.now(),Z=ce==="POSITION"?"position":ce==="TEXCOORD_0"?"uv":ce.startsWith("TEXCOORD_")?"uv"+ce.slice(9):ce.toLowerCase(),te=x.geometry.attributes[Z];if(!te)continue;let G=te.isInterleavedBufferAttribute?te.data.array:te.array;if(!(G instanceof Int16Array))continue;let I=te.itemSize,U=te.count,fe=new Float32Array(U*I),he=te.isInterleavedBufferAttribute?te.data.stride:I,ue=te.isInterleavedBufferAttribute?te.offset:0,K=re.c,ne=re.h.map(ie=>ie/32767);for(let ie=0;ie<U;ie+=16384){ie&&await Ri();let we=Math.min(U,ie+16384);for(let be=ie,Re=ue+ie*he;be<we;be++,Re+=he)for(let Te=0;Te<I;Te++){let Ae=G[Re+Te];fe[be*I+Te]=K[Te]+ne[Te]*(Ae<-32767?-32767:Ae)}}x.geometry.setAttribute(Z,new ke(fe,I)),Be&&(Se.dequantDetail=Se.dequantDetail||[]).push([x.name,ce,+(performance.now()-me).toFixed(1),te.isInterleavedBufferAttribute?"IL":"BA"])}let Q=x.material?.name;if(Q===se.materials.houseRoofBoards&&Xu(x.geometry.attributes.position),Q===se.materials.houseRoofBoards&&(Md(x.geometry),Sd(x.geometry)),(Q===se.materials.houseRoofBoards||Q===se.materials.houseRoofEdgeTrim||Q?.startsWith(se.prefixes.housePlaster))&&bd(x.geometry.attributes.position),Q?.startsWith(se.prefixes.housePlaster)){let ce=Nd(x.geometry);Be&&ce&&(Se.posts=ce),Pd(x.geometry,ke)}let ae=performance.now();x.geometry.boundingBox=null,x.geometry.boundingSphere=null,x.geometry.attributes._tree_id||x.geometry.computeBoundingSphere(),Be&&(Se.dequant=Se.dequant||[]).push([x.name,Math.round(performance.now()-J),"sphere",Math.round(performance.now()-ae)])}if(x.material?.name?.endsWith(se.substrings.oil)){if(!Fo){x.visible=!1;return}x.geometry=x.material.name.includes(se.substrings.leaf)?Fo.leaf:Fo.wood;for(let J=x;J&&J!==t;J=J.parent)J.position.set(0,0,0),J.quaternion.identity(),J.scale.set(1,1,1),J.updateMatrix();x.updateWorldMatrix(!0,!1)}if(x.name.includes(se.substrings.clothes)){let J=x.geometry.attributes.normal;if(J&&!(J.array instanceof Float32Array)){let Q=new Float32Array(J.count*3);for(let ae=0;ae<J.count;ae++)for(let ce=0;ce<3;ce++)Q[ae*3+ce]=J.getComponent(ae,ce);x.geometry.setAttribute("normal",new ke(Q,3))}}if(x.name.includes(se.substrings.bench)){x.position.set(26.8,x.position.y,-2.3),x.updateWorldMatrix(!0,!1),x.geometry.dispose();let J=x.matrixWorld.elements,Q=x.scale;x.geometry=Gu(Q,xe,(ae,ce)=>Je(J[0]*ae/Q.x+J[8]*ce/Q.z+J[12],J[2]*ae/Q.x+J[10]*ce/Q.z+J[14])-J[13])}x.name.includes(se.substrings.clothes)&&ym(x,Je),x.material?.name===se.materials.pier&&(x.geometry.dispose(),x.geometry=xm(xe)),x.material?.name===se.materials.boat&&(x.geometry.dispose(),x.geometry=fm(xe));let k=x.material,A=k&&(k.emissiveMap||k.map)||null;A&&(A.colorSpace=Ao,x.userData.uniformPlaster=!!k?.name?.startsWith(se.prefixes.housePlaster),k?.name?.startsWith(se.prefixes.housePart)&&(A.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()))),to.has("warp")&&k?.name?.startsWith(se.prefixes.housePart)&&(x.userData.houseWarp=!0,x.updateWorldMatrix(!0,!1),x.geometry.boundingBox||x.geometry.computeBoundingBox(),qa.union(x.geometry.boundingBox.clone().applyMatrix4(x.matrixWorld))),x.geometry.attributes.color_1&&(x.geometry.setAttribute("color",x.geometry.attributes.color_1),x.geometry.deleteAttribute("color_1"));let H=!!x.geometry.attributes.color,W=!!k?.name?.includes(se.substrings.bark),R=!!k?.name?.includes(se.substrings.leaf),B=!!k?.name?.endsWith(se.substrings.oil)&&(W||R);B&&R&&(A=null);let D=Object.keys(se.pictures).find(J=>A?.name===se.pictures[J]);D&&(A=_u(D),A.anisotropy=Math.min(8,ge.capabilities.getMaxAnisotropy()));let N=R;if(!N&&k?.name?.includes(se.substrings.petal)){x.visible=!1;return}if(x.name===se.nodes.water){hn=Uh({renderer:ge,camera:pe,scene:ve,memoryTier:xe,time:yt.t,shadow:Pe,boatWaterline:Lp,sun:rt,dev:Be&&Me.get("wdev")?Me.get("wdev").split(","):[],ground:Ht,seen:J=>Ce.lakeSeen===!1||h5(J,!window.HOUSE_WALK?.ajar&&er?.from(J.position)?er:null),mirror:{MIRROR:a2,MIRROR_KEEP:fc,LOD:Ui,knobs:Ce,applyBladeLod:cl,skip:ao,leaf:ea,holdFrame:()=>(Q0&1)===1,lods:un||Ti}}),mo=hn.mesh,Tt.setRipples(hn.ripples),x.visible=!1,x.userData.replaced=!0;return}let C=new lo({map:A,vertexColors:N||W?H:H&&!A,side:Ke,fog:!0});C.name=k?.name||"",k?.name===se.materials.pier&&gm(C,Dn.level),k?.userData.tint&&C.color.setRGB(...k.userData.tint);let T=k?.name===se.materials.housePaintRetint||k?.name===se.materials.houseRearDoor;if((T||k?.name?.startsWith(se.prefixes.houseWindow)&&x.geometry.attributes.position.count===4)&&(x.geometry.boundingBox||x.geometry.computeBoundingBox(),D1(x.geometry.boundingBox,T)),(k?.name===se.materials.boat||k?.name===se.materials.rope)&&hm(C,x,k.name===se.materials.rope),k?.name===se.materials.rope&&ao.push(x),!A&&!H&&k&&C.color.copy(k.emissive&&k.emissive.getHex()?k.emissive:k.color),N&&(x.renderOrder=1),N&&(x.userData.treeCards=!0),W&&(x.userData.treeBark=!0),k?.name?.startsWith(se.prefixes.houseWindow)){x.geometry.boundingBox||x.geometry.computeBoundingBox();let J=R1(x.geometry.boundingBox);x.geometry.attributes.position.count>4&&(C.polygonOffset=!0,C.polygonOffsetFactor=1,C.polygonOffsetUnits=0,x.renderOrder=.5),C.onBeforeCompile=Q=>{Q.uniforms.uWindowSky=I0,Q.uniforms.uSkyShift=$t.shift,Q.uniforms.uSkyNear=$t.near,Q.uniforms.uVisibleSun=$a,Q.uniforms.uVisibleSunOn=rc;let ae=Js.materials[k.name]||{reflection:1,blur:1};Q.uniforms.uGlazing={value:new ze(ae.reflection,ae.blur)},Q.uniforms.uRoomPaint=ji,Q.uniforms.uWoodTile=nt,Q.uniforms.uDrape={value:J},Q.uniforms.uRoomSettings={value:new ze(ae.interior||0,ae.roomVariation||0)},Q.uniforms.uBlindOpening={value:ae.blindOpening||0},Q.uniforms.uFrontDaylight={value:ae.frontDaylight||0},Q.uniforms.uRoomSun=rt,Q.uniforms.uFrontGlazing={value:ae.frontGlazing||0},Q.uniforms.uSideCurtains={value:ae.sideCurtains||0},Q.uniforms.uGlazingLift={value:ae.lift||0},Q.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),Q.fragmentShader=uf+hs+ps+L1+Lt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Q.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${to.has("house")?`{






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
            ${A1}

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
          #include <opaque_fragment>`)},C.customProgramCacheKey=()=>"painted-window-glass-v368d",zr(C)}x.userData.uniformPlaster&&yd(C,Le,Vl,rt,Pe,Ut,kt);let L=!!k?.name?.startsWith(se.prefixes.houseChimney),P=!!k?.name?.startsWith(se.prefixes.houseFlashing);L&&(x.geometry.dispose(),x.geometry=Sf(xe)),(L||P)&&nd(C,Le,rt,Pe,Ut,kt,P);let q=x.name.includes(se.substrings.bench);q&&Vu(C,rt,Pe,Ut,kt);let V=!!k?.name?.startsWith(se.prefixes.houseGarden);if(V&&$s(C,rt,Pe,Ut,kt,null,k.name===se.materials.doorStep),k?.name?.startsWith(se.materials.houseSillFlowers)&&(x.visible=!1,x.userData.replaced=!0),x.material=C,x.userData.basic=C,x.userData.oilTree=B,x.userData.keepPainted=V||q||L||P||x.userData.uniformPlaster||H&&!A||!B&&(W||R),zi.push(x),pd(x.name,k?.name)){if(x.castShadow=!(xe&&(W||x.name.includes(se.substrings.clothes))),x.receiveShadow=!0,xe&&(W||x.name.includes(se.substrings.clothes))&&ao.push(x),xe&&W&&(x.userData.lightenRatio=.1,x.userData.lightenError=.06),xe&&x.name.includes(se.substrings.clothes)&&(x.userData.lightenRatio=.3),x.name.includes(se.substrings.house)?(gp(x,fo.pad,"house"),Ie.addOccluder(x)):x.name.includes(se.substrings.bench)&&gp(x,fo.pad),x.name.includes(se.substrings.bench)){let J=new Y(1,0,0).transformDirection(x.matrixWorld),Q=new Y(0,0,1).transformDirection(x.matrixWorld),ae=x.geometry.boundingBox.getCenter(new Y).applyMatrix4(x.matrixWorld),ce=x.geometry.attributes.position,re=new Y,me=-1e9;for(let te=0;te<ce.count;te++)me=Math.max(me,re.fromBufferAttribute(ce,te).applyMatrix4(x.matrixWorld).y);let Z=new Map;for(let te=0;te<ce.count;te++){if(re.fromBufferAttribute(ce,te).applyMatrix4(x.matrixWorld),re.y<me-.12)continue;let G=re.clone().sub(ae).dot(J),I=Math.round(G/.05),U=Z.get(I);(!U||re.y>U.y)&&Z.set(I,{a:I*.05,y:re.y,f:re.clone().sub(ae).dot(Q)})}D0("setPerch",{c:ae,along:J,front:Q,bins:[...Z.values()].sort((te,G)=>te.a-G.a)})}else x.name.includes(se.substrings.clothes)&&v5(x,Dh);x.name.includes(se.substrings.bench)&&Ie.addBench(x)}else x.receiveShadow=!0;if(B&&R&&(x.receiveShadow=!0),x.name===se.nodes.meadow||x.parent?.name===se.nodes.meadow){let J=a(x).getObjectByName(se.nodes.meadowTable);if(!(J&&(J.geometry||J.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return Km({o:x,mat:C,name:k?.name,table:J,meshes:zi,homeInverse:o,groundY:Je,ground:Ht,footprint:je?.footprint,half:Xi,maxWidth:o2.value,knobs:Ce,rootQuant:K0,windify:Kr,breathe:Ri,expanded:()=>{Se.meadow=performance.now()}})}if(x.name===se.nodes.meadowTable||x.parent?.name===se.nodes.meadowTable){x.visible=!1;return}if(x.parent&&x.parent.name===se.nodes.island&&A){if(Ht){let J=Ff(x,o,Bn.island,Dn.level.value,Ht.wear);wo(J.material,rt,Pe,kt,{leafy:!0,low:!0}),ve.add(J),Nt.push(J)}je&&je.sampleGround(x),fo.grid||setTimeout(()=>{fo.grid||x5(x)},1500)}else if(x.name===se.nodes.tree||W){Bt.init(Fo.box),fo.trunk={x:Ko[0]+.2,z:Ko[2]+.03,r:Hh,top:Bt.base+.55*Bt.height};let J=Ll(x.geometry);Kr(C,"tree",!1,[1,1,1],!1,!1,!1,J);let Q=new ss({depthPacking:os,side:Ke});Kr(Q,"tree",!1,[1,1,1],!1,!1,!1,J),Q.customProgramCacheKey=()=>"wood-depth-v755";{let ae=C.onBeforeCompile;C.onBeforeCompile=ce=>{ae(ce),ce.uniforms.uBarkFlat=T5,ce.vertexShader=_5+ce.vertexShader.replace("#include <project_vertex>",E5+"#include <project_vertex>"),ce.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ce.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}x.customDepthMaterial=Q}else if(N){let J=Ll(x.geometry);Kr(C,"tree",Al(x.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,J);let Q=C.onBeforeCompile;if(C.onBeforeCompile=ae=>{Q(ae),B&&Su(ae,{volume:M5,sun:rt,live:kt,points:xe,read:Ut,asked:Fr})},B){let ae=new ss({depthPacking:os,side:Ke});Kr(ae,"tree",Al(x.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,J),ae.customProgramCacheKey=()=>"leaf-depth-"+x.name,x.customDepthMaterial=ae}C.customProgramCacheKey=()=>"treecards-"+x.name,console.log(`tree cards: ${x.geometry.attributes.position.count} verts, tint ${H?"COLOR_0":"none"}, canopy ${Bt.height.toFixed(1)} m x ${Bt.uWidth.value.toFixed(1)} m`)}else x.name.includes(se.substrings.clothes)&&(x.userData.shadowDynamic=!0,y1(C),Ue.pending=x);let j=H&&!A&&!V&&!(k?.name||"").startsWith(se.prefixes.housePart),$=x.userData.uniformPlaster||L||P||q||V||N||j;$||wo(C,rt,Pe,kt,{wind:x.name===se.nodes.tree||W,turf:x.parent?.name===se.nodes.island,glass:!!k?.name?.startsWith(se.prefixes.houseWindow),roof:k?.name===se.materials.roofPaint1||k?.name===se.materials.roofPaint2,bark:W,soft:x.name.includes(se.substrings.clothes),stiff:xe&&x.name.includes(se.substrings.clothes),skim:k?.name===se.materials.boat||k?.name===se.materials.pier,returns:k?.name===se.materials.houseEavesFront,trim:k?.name===se.materials.houseRoofEdgeTrim,houseCentre:new Y(...Vl.center),ground:x.parent?.name===se.nodes.island?Ht:null,bank:{level:Dn.level,time:yt.t},sward:xe,breeze:yt}),x.userData.keepPainted=!0,x.userData.shadowRole={material:k?.name,cast:x.castShadow,receive:x.receiveShadow,response:N?"translucent canopy":j?"meadow":$?"authored sun/fill":"shared sun/fill"};let ee=x.geometry.userData.lod&&s.get(x.geometry.userData.lod.id),oe=x.userData.uniformPlaster?"walls":k?.name===se.materials.roofPaint1?"roof":null;if(oe){r[oe]=x;let J=x.geometry.attributes.position;for(let Q of new Set([x.geometry.index,ee?.near,ee?.far]))Q?.array&&o1(Q.array,ae=>J.getZ(ae)+3.52)}t1(r.roof,r.walls),k?.name===se.materials.ground&&C.side===Ke&&(C.side=pc,C.shadowSide=Ke,n1(x,C,Le)),ee&&un?ee.near?x.userData.lodPending={near:ee.near,far:ee.far||null,fine:ee.fine}:ee.far&&(x.userData.lod={near:x.geometry.index,far:ee.far,on:"near"},un.add(x)):Co&&!ee&&!j&&!N&&x.geometry.index&&x.geometry.index.count>=k0*3&&Co.push(x),tr&&!j&&!N&&x.geometry.index&&x.geometry.index.count>=k0*3&&tr.push(x)},h=await xr(z5,"the crown's wood");h&&await _o.ready,Fo=h&&Wu(Bu(_o,h),{keep:xe?ea.keep:1,phone:xe});let d=[];t.traverse(x=>{x.isMesh&&d.push(x)});let m=[],l=performance.now();for(let x=0;x<d.length;x++){let M=d[x];performance.now()-l>4&&(xt({type:"stage",stage:"building",frac:x/d.length}),await dn(),l=performance.now()),Y0=performance.now();let k=performance.now();await i(M),Be&&m.push([M.name,Math.round(performance.now()-k)])}Be&&(Se.visits=m.sort((x,M)=>M[1]-x[1]).slice(0,8)),Se.visited=performance.now(),ve.add(t),Nt.push(t),Ne.doors=(()=>{let x=t.getObjectByName(se.nodes.house);return x?go.map(M=>x.localToWorld(new Y(...M.at))):[]})(),n&&(Ne.view=ip(n,St)),Ne.door=Ne.doors[0]||null;{let x=t.getObjectByName(se.nodes.house);if(x){x.updateWorldMatrix(!0,!1);let M=x.matrixWorld.clone().invert(),k=new Y;Tt.setKeepOut((A,H)=>(k.set(A,x.matrixWorld.elements[13],H).applyMatrix4(M),k.x>-5.3&&k.x<8.32&&k.z>-8.18&&k.z<1.16))}}Mh(Ne,{phone:S5,still:Me.has("capture"),off:Me.has("nohouse"),plain:Vi,ktx2Code:()=>Ci?Promise.resolve():C0(),decodeWorkers:W5,letGo:()=>zo.releaseMovement(),withTextures:async()=>new ds().setMeshoptDecoder(_o).setKTX2Loader(await Ip(Ci||C0())),room:()=>({yieldTask:dn,THREE:Le,scene:ve,still:Dt,levelsWorker:Me.has("nolevels")?null:new URL("./simplify-worker.js?v="+uo,import.meta.url).href,root:t,collide:fo,memoryTier:xe,lookat:Fi,pose:Me.get("interior"),renderer:ge,camera:pe,fly:Ot,clipAlso:[se.nodes.meadow,se.nodes.island],roof:{box:qa,names:se}})}),(Me.has("interior")||Be&&Me.has("scroll"))&&Ne.load();let f=()=>{--X0===0&&_o.useWorkers?.(0),Qr&&Qr.dispose()},c=async()=>{let x=k=>xt({type:"stage",stage:"warming",frac:k}),M;for(let k=0;k<2;k++)try{x(.035),M=await(Ai||(Zr||f2()).then(A=>Ep(A,Ji)));break}catch(A){console.warn("meadow load",A),await Promise.allSettled([Es(c2.abs),Es(Bp)])}finally{Ai=Zr=null}if(f(),!M){Sh("The meadow could not load.");return}{x(.09);let k=M.scene;M=null,k.userData.terrainProfile!==Jr.version&&console.warn("meadow: terrain profile "+k.userData.terrainProfile+" vs the core's "+Jr.version);let A=[];k.traverse(H=>{H.isMesh&&A.push(H)});for(let H of A)await Ri(),await i(H);if(x(.19),je&&je.clearMeadow(k,Xf),wr(k,new Set),Yo.length&&!Me.has("capture")){k.updateMatrixWorld(!0);let H=Yo[0].mesh,W=Yf().filter(R=>R!==H.material).map(R=>a1(H,R));await Rs(Le,ge,ve,k,W,"meadow",null,R=>x(.19+.19*R)).catch(R=>console.warn("meadow staging",R)),m1(k)}ve.add(k),Nt.push(k),Se.meadowReady=performance.now(),Uf().then(H=>{H&&console.info(`cache: ${H} old world file${H>1?"s":""} removed`)})}};{let x=null,M=null;if(t.traverse(A=>{A.isMesh&&A.userData.treeBark&&(x=A),A.isMesh&&A.userData.treeCards&&(M=A)}),M&&Fo){let A=Eu(M.geometry,"_leaf_seed");ea.attach(M,H=>A.getX(H),!0),t2=Cu(M)}x&&Fo&&(x.userData.lod={near:x.geometry.index,far:Fo.far,on:"near"},fn.add(x),L0(x,Fo.far));let k=x&&await xr(k5,"the tree's foot");if(k&&(await _o.ready,Mp=Rf(x,Tf(_o,k),xe)),x&&!x.castShadow){let A=z1(x.geometry.attributes.position,[31.38,Ef+.5,-3.01],10.5);A&&(ve.add(A),ao.push(A))}}Se.twigs=performance.now(),await dn();let u=_f(t,se);if(u){if(to.has("warp"))for(let x of u.spots)x.add(s2(x,qa));D0("setRoof",u.spots,u.yaw)}t.traverse(x=>{x.isMesh&&x.material?.name===se.materials.chimneyFlue&&x.material.color.setHex(1971729)});{let x=t.getObjectByName(se.nodes.house),M=null;if(t.traverse(k=>{k.isMesh&&k.material?.name===se.materials.doorStep&&(M=k)}),x){x.updateWorldMatrix(!0,!1);let k,A,H=[];x.traverse(V=>{V.material?.name?.startsWith(se.prefixes.houseWindow)&&V.geometry.attributes.position.count===4&&H.push(V),V.material?.name===se.materials.houseRearDoor&&(k=V),V.material?.name===se.materials.housePaintRetint&&(A=V)}),Jm(t,se,x);let W=ed(),R=ki=x1();for(let V of[W,R])$s(V.material,rt,Pe,Ut,kt,null,V===R),V.userData.houseWarp=!0,V.castShadow=!0,V.userData.keepPainted=!0,x.add(V),fn.add(V);W.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,td(W.material);let B=V=>wo(V,rt,Pe,kt);_d(Le,B,x,H,!0);{let V=x.getObjectByName("window_beads");V&&Sa(V.geometry)}[A,k].forEach((V,j)=>{if(V)for(let $ of Hd(V,go[j],B,x,{uWindowSky:I0,uSkyShift:$t.shift,uSkyNear:$t.near}))Ni?.add($)});let{w:D,d:N}=bs,C=x.localToWorld(new Y(bs.x,0,bs.z)),T=new Y(1,0,0).transformDirection(x.matrixWorld),L=new Y(0,0,1).transformDirection(x.matrixWorld),P=new ze(T.x,T.z).normalize();Mo.c.value.set(C.x,C.z,P.x,P.y),Mo.half.value.set(D/2+.06,N/2+.06),Ht&&(Ht.uniforms.uStoneFrame.value.copy(Mo.c.value),Ht.uniforms.uStoneHalf.value.set(D/2,N/2));let q=x.localToWorld(new Y((St.x[0]+St.x[1])/2,0,(St.z[0]+St.z[1])/2));Mo.hc.value.set(q.x,q.z,P.x,P.y),Mo.hh.value.set((St.x[1]-St.x[0])/2-.42,(St.z[1]-St.z[0])/2-.42),Ht&&(Ht.uniforms.uHomeFrame.value.copy(Mo.hc.value),Ht.uniforms.uHomeHalf.value.copy(Mo.hh.value)),M&&Wd({planks:M,house:x,slab:{w:D,d:N,at:C,x:T,z:L},light:V=>$s(V,rt,Pe,Ut,kt),rear:go.find(V=>V.tint&&V.frame===se.materials.doorStep)})}}Be&&console.info("shadow audit "+JSON.stringify(zi.map(x=>({name:x.name,...x.userData.shadowRole,movingDepth:!!x.customDepthMaterial}))));{let x=t.getObjectByName(se.nodes.island),M=new Ve().setFromObject(x||t);gt.init(M)}if(window.S=ve,window.RENDERER=ge,window.CAM=pe,window.CTRL=ac,window.PHYS={Wind:Ua,Grass:gt,Tree:Bt,Cloth:Ue,Part:Ii},h2(!0),Se.halve0=performance.now(),xe){let x=[];dl(ve,M=>x.push(M),nr);for(let M of x)As(M,1024)&&await Ri()}Se.halve=performance.now();let p=Co&&Co.length?up(ve,Co):[],v=tr&&tr.length?Ei(tr):null,_=x=>!!x.material?.name?.includes(se.substrings.bark),y=x=>!!x.userData.sashRanges||(x.name===se.nodes.island||x.parent?.name===se.nodes.island)&&!x.userData.lod?.far||!!x.geometry.attributes._leaf_pivot||!!x.geometry.attributes._root3q||x===Ue.mesh||x===Ue.pending;if(un&&pn&&!Me.has("fulldetail")){Oa=R0(Na(ve,1500,y));for(let{o:x}of Oa)(_(x)||x.name===se.nodes.island||x.parent?.name===se.nodes.island)&&(x.userData.keepThin=0)}let b=x=>!(x.userData.sashRanges||x.userData.lod||x.userData.within||Aa(x,se)>.25||x.name.includes(se.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(M=>x.geometry.attributes[M])||x===Ue.mesh||x===Ue.pending),g=Ti?Ei(Na(ve,z0,x=>!b(x))):null;$0=Jf(zi,se),j0=[...$0],ki&&(ki.geometry.computeBoundingBox(),j0.push({mesh:ki,drift:.35}));{let x=t.getObjectByName(se.nodes.house);x&&(x.updateWorldMatrix(!0,!1),er=ys(x.matrixWorld))}ve.traverse(x=>{let M=Aa(x,se);M&&Dt.add(x,M)});let w=wr(ve,new Set([(Ue.mesh||Ue.pending)&&(Ue.mesh||Ue.pending).geometry,...p.map(x=>x.geometry)]));if(console.info(`memory: ${(w/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Se.release=performance.now(),to.has("warp")){let x=qa,M={uHB0:{value:x.min.clone()},uHB1:{value:x.max.clone()}},k=H=>{Object.assign(H.uniforms,M);let W=/uniform mat4 uShMatrix/.test(H.vertexShader)&&/vShCoord\s*=/.test(H.vertexShader);H.vertexShader=`uniform vec3 uHB0, uHB1;
`+H.vertexShader.replace("#include <project_vertex>",`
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
            transformed += inverse(mat3(modelMatrix)) * d;${W?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},A=H=>{if(H.userData.warped)return;H.userData.warped=!0;let W=H.onBeforeCompile,R=H.customProgramCacheKey.bind(H);H.onBeforeCompile=(B,D)=>{W&&W(B,D),k(B)},H.customProgramCacheKey=()=>R()+"-warp",H.needsUpdate=!0};ve.traverse(H=>{if(!(!H.isMesh||!H.userData.houseWarp)){for(let W of Array.isArray(H.material)?H.material:[H.material])A(W);H.castShadow&&(H.customDepthMaterial?A(H.customDepthMaterial):(H.customDepthMaterial=new ss({depthPacking:os}),A(H.customDepthMaterial),H.userData.shadowStatic=!0))}})}let S=Mp;S&&(ve.add(S),Nt.push(S),Dt.add(S,1),fn.add(S));let E=null,z=null;if(Ht&&to.has("grass")){let x=If(Je,gt,o,je?.footprint,Bn.island);if(wo(x.material,rt,Pe,kt,{leafy:!0}),ve.add(x),Nt.push(x),Dt.add(x,Aa(x,se)),z=Mt(()=>import("./walk-plants-RAVQFWPD.js"),"the grass along the walk",3).catch(M=>(console.warn("the grass along the walk did not load",M),null)),Me.get("turf")!=="0"){let M=Ht.uniforms.uGroundBox.value;Yr=Th(xe?"phone":"desk",{...Ht.uniforms,...Ii.uniforms,uGardenBrush:jo(),uTurfSun:rt,uWt:yt.t,uWindMean:yt.spd,uGustDir:yt.gust,uGrassLean:gt.uLean,uGrassFlut:gt.uFlut,uGrassTex:gt.uTex,uGrassMin:gt.uMin,uGrassSize:gt.uSize,uShMatrix:Pe.matrix,uShMap:Pe.map,uShNear:Pe.near,uShSize:Pe.size,uShOn:Pe.on,uShLite:Pe.lite},kh(M,Je,(k,A)=>Ss(k,A,o,je?.footprint)),M),ve.add(Yr.group),Nt.push(Yr.group),Be&&(window.TURF=Yr)}o&&(E=Mt(()=>import("./door-corner-XDLG65VQ.js"),"the flowers by the door",3).catch(M=>(console.warn("the flowers by the door did not load",M),null)));{let M=Nf(Je,Dn.level.value,(k,A,H)=>Ss(k,A,o,je?.footprint)<H,xe,je?.SEAT);wo(M.material,rt,Pe,kt),ve.add(M),Nt.push(M),Dt.add(M,.05),xe&&ao.push(M)}{let M=cu(Je,{level:Dn.level,time:yt.t},xe);wo(M.material,rt,Pe,kt,{leafy:!0}),ve.add(M),Nt.push(M),M.userData.lod={near:M.geometry.index,far:new ke(new M.geometry.index.array.constructor(0),1),on:"near"},Fa.add(M),ao.push(M);let k=fu(Je,{level:Dn.level},xe);k.userData.lod={near:k.geometry.index,far:M.userData.lod.far,on:"near"},ve.add(k),Nt.push(k),Fa.add(k),ao.push(k)}}(async()=>{xt({type:"stage",stage:"warming"});let x=Promise.resolve(null);je&&(x=je.build().catch(T=>(console.error("station failed",T),null))),fn.update(pe),Pi.update(pe),Fa.update(pe);try{wt.prepare(ve,pe,fl(Le,ve,pe).now.filter(T=>T!==Tt.insects.mesh&&T!==Tt.insects.wings),ul(ge,ve,Hn.light)).then(()=>{Se.ahead=performance.now()},T=>console.warn("shaders ahead",T))}catch(T){console.warn("shaders ahead",T)}Se.askedAhead=performance.now();try{await c()}catch(T){console.error("meadow",T),cn("The meadow could not load.");return}{let T=await xr(z,"the grass along the walk");T&&(S&&T.dampRoots(S,Je),[o&&T.wallFoot(Je,gt,o,xe,!0,Zc.map(P=>P.foot)),S&&T.rootGrass(S,Je,gt,xe),je&&T.campGrass((P,q)=>je?.ground(P,q)??Je(P,q),gt,xe)].forEach((P,q)=>{P&&(wo(P.material,rt,Pe,kt,{turf:!0}),ve.add(P),Nt.push(P),Pi.add(P),Dt.add(P,Aa(P,se)),xe&&q&&ao.push(P))}));for(let L of T?[T.lipGrass,T.clover]:[]){let P=L(Je,gt,Ht.wear,(q,V,j)=>Ss(q,V,o,je?.footprint)<j,xe);wo(P.material,rt,Pe,kt,{turf:!0}),ve.add(P),Nt.push(P),Dt.add(P,.2),ao.push(P)}}if(Io=await xr(E,"the flowers by the door")){Bi=Io.doorCorner(o,Je,xe,()=>!!window.HOUSE_WALK?.ajar);let[T]=Bi.meshes;Kr(T.material,"cut"),ve.add(T),Nt.push(T),Be&&(window.CORNER=Bi),Wi=Io.meadowDrifts(Je,T.material,{light:xe,local:o,camp:je?.footprint});let[L]=Wi.meshes;ve.add(L),Nt.push(L),Be&&Object.assign(window,{DRIFTS:Wi,FLOWERS:Io.flowersStanding}),await Promise.race([Mt(()=>import("./perches-6T6QQ5ZL.js"),"where the bees sit").then(P=>P.flowersFor(Tt,Io.flowersStanding(),gt,yt.t)).catch(P=>console.warn("no bee sits on the flowers",P)),new Promise(P=>setTimeout(P,1500))])}let M=await x;je&&M&&(fn.add(je.picnic),fn.add(je.seat)),await dn(),fn.update(pe),Pi.update(pe),Fa.update(pe);let k=(un&&!Me.has("fulldetail")?Mm(ve):[]).filter(T=>e0(T,pe.position,.5*ge.domElement.height*Math.abs(pe.projectionMatrix.elements[5]))),A=fl(Le,ve,pe,{hides:er?.from(pe.position)?(T,L)=>!L.userData.houseWarp&&er.hides(T):null,boxes:T=>Dt.boxesNow(T)});try{await wt.prepare(ve,pe,A.now,ul(ge,ve,Hn.light))}catch(T){console.warn("compileAsync",T)}Se.compiled=performance.now();let H=[];if(dl(ve,T=>{!T.isDataTexture&&!T.isVideoTexture&&!T.isCubeTexture&&T.version&&T.image?.width&&T.image?.height&&T.image.complete!==!1&&H.push(T)}),await i1(ge,H,T=>xt({type:"stage",stage:"warming",frac:.415+.15*T})),Se.uploaded=performance.now(),Se.programs=await f1(ge,dn),Se.bindings=performance.now(),!Me.has("capture")){let T=d.filter(L=>L.visible&&!L.isSkinnedMesh&&!L.geometry.userData.dynamic&&!Array.isArray(L.material)&&L.geometry.attributes.position?.count>=16e3);if(T.length){let L=P=>xt({type:"stage",stage:"warming",frac:.565+.185*P});await Rs(Le,ge,ve,new On,T,"island",null,L).catch(P=>console.warn("island staging",P))}}Se.staged=performance.now(),xt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(T=>requestAnimationFrame(T));let W=performance.now();uc(),Se.warm=[Math.round(performance.now()-W)],xt({type:"stage",stage:"warming",frac:.94});let R=l1(ge.getContext());if(Ue.pending){let T=Ue.pending;await Ue.prepare(T,dn),Ue.pending=null;let L=E1(q=>wo(q,rt,Pe,kt));if(await wt.prepare(ve,pe,[L]),ve.add(L),Nt.push(L),fn.add(L),xe&&(L.castShadow=!1,ao.push(L)),!T.castShadow){let q=k1(Ue);q&&(ve.add(q),ao.push(q))}let P=T.userData.lodPending;if(P&&un){T.userData.lodPending=null;for(let V of["near","far"])P[V]&&(P[V]=Ue.line.thin(P[V]));let q=Me.has("fulldetail")?null:P.fine?.map(({error:V,index:j})=>({error:V,index:Ue.line.thin(j)}));T.userData.lod={near:P.near,far:P.far,on:"near",...q&&{fine:q}},T.geometry.setIndex(P.near),un.add(T),q&&Ni?.add(T)}}await R,xt({type:"stage",stage:"warming",frac:1}),await dn(),Se.warmed=performance.now(),ml(ve,ge,nr),setTimeout(()=>ml(ve,ge,nr),15e3),Se.ready=performance.now(),setTimeout(()=>F1(ge,so?512:1024).catch(T=>console.warn("the bark",T)).then(()=>(Se.bark=performance.now(),Tt.sow().then(T=>c1(ge,[...A.later,T].filter(Boolean),L=>wt.prepareOne(L,ve,pe))))).then(T=>{Se.allPrograms=[T,performance.now()]},T=>console.warn("later shaders",T)).then(()=>k.length&&Rs(Le,ge,ve,new On,k,"far off")).then(()=>G1(ge,so?512:1024)).catch(T=>console.warn("the close tiles",T)).then(()=>{Se.tiles=performance.now()}),250),!Me.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let T=document.querySelector("meta[name=rooms]")?.getAttribute("content");T&&!Me.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:T,fetchPriority:"low"}))},4e3),je&&je.layout&&D0("setCamp",je.SEAT,je.layout),g5(),je&&M&&Mt(()=>import("./host-LBTB7MQS.js"),"the fishing seat").then(({createSeat:T})=>{et=T({renderer:ge,camera:pe,scene:ve,station:je,sea:mo,pano:$t.panoTex,warm:L=>wt.prepare(ve,pe,L),hours:()=>ho,lens:(L,P,q)=>{sc.hold=1-L,pe.near=1.5+(q-1.5)*L,pe.fov=Ot.fov0+(P-Ot.fov0)*L,Ki()},onChange:L=>{Tt.setQuiet(L),L?zo.releaseMovement():zo.syncFromCamera()}}),et&&ao.push(et.root),Be&&(window.FISHSEAT=et),et&&Me.get("fish")==="seat"&&et.sit()}).catch(T=>console.warn("the fishing seat did not load",T)),je&&Be&&(window.STATION=je);let B=(T,L)=>Math.round(Se[L]-Se[T]);console.info(`load: fetch ${B("t0","fetched")} ms, parse ${B("fetched","parsed")} ms, build ${B("parsed","visited")} ms, finish ${B("visited","ready")} ms (warm-up included)`),window.T_LOAD=Se,U0=!!or;let D=or&&await Kd(or,{lookat:Fi,house:Ne,hours:cc});U0=!1;let N=document.getElementById("loading");if(N.style.opacity=0,setTimeout(()=>N.remove(),700),xt({type:"ready"}),d2.ready(),ar.ready(),D&&or.bench&&Ie.sit(!0),Be&&Me.get("off")){let T=new Set(Me.get("off").split(","));if(T.has("post")&&m2(!1),T.has("mirror")&&(Ce.noMirror=!0),T.has("shadow")&&(ge.shadowMap.enabled=!1),T.has("meadow"))for(let{mesh:L}of Yo)L.visible=!1;T.has("tree")&&ve.traverse(L=>{L.isMesh&&L.geometry.attributes._tree_id&&(L.visible=!1)}),T.has("water")&&mo&&(mo.visible=!1),console.info("off: "+[...T].join(", "))}if(Mt(()=>import("./fish-body-CTFXYPDA.js"),"the fish").then(({fishGeometry:T})=>Tt.leap.setBody(T())).catch(T=>console.warn("the fish did not load; none leaps",T)),v){for(let T of v)Dt.has(T.o)&&(T.corners=T.positions.slice());Se.lightenPending=!0,mp(v,{workerUrl:new URL("./simplify-worker.js?v="+uo,import.meta.url).href,ratio:0,later:Ia.add,fine:{errors:Sp,moving:[Ue.mesh,Ue.pending]}}).then(T=>{Se.mirrorFar=T;for(let L of v)L.o.userData.lod&&(Ti.add(L.o,Sp.at(-1)),Ia.add(()=>Jp.add(L.o))),L.corners&&(Dt.levelsOf(L.o,L.corners),L.corners=null);console.info("mirror levels (desktop): "+T.map(L=>`${L[0]} ${L[1]} -> ${L[2]}`).join("; ")+` in ${T[0]?T[0][3]:0} ms`)},T=>console.warn("mirror levels failed; the mirror keeps every triangle",T)).then(()=>{let T=Ei(Na(ve,z0,L=>!b(L)||g.some(P=>P.o===L)).filter(L=>L.geometry.attributes.position.array));return A0([...g,...T].map(L=>({...L,attributes:[]})),{errors:lp,workerUrl:new URL("./simplify-worker.js?v="+uo,import.meta.url).href,each:L=>{Dt.has(L.o)&&Dt.levelsOf(L.o,L.positions),L.o.userData.lod.fine&&Ti.add(L.o)}})}).then(T=>{Se.lake=T,console.info("the lake's levels (desktop): "+T.map(L=>L.join(" ")).join("; ")+` in ${T.ms} ms`)},T=>console.warn("no levels for the lake; it keeps every triangle",T)).finally(()=>{Se.lightenPending=!1})}let C=()=>{if(!Oa)return;let T=Na(ve,1500,L=>y(L)||Oa.some(P=>P.o===L)).filter(L=>L.geometry.attributes.position.array);A0([...Oa,...R0(T)],{workerUrl:new URL("./simplify-worker.js?v="+uo,import.meta.url).href,each:L=>{L.o.userData.lod.fine&&Ia.add(()=>Ni.add(L.o)),Dt.has(L.o)&&Dt.levelsOf(L.o,L.positions)}}).then(L=>{Se.eyeLevels=L,console.info("eye levels (phone): "+L.map(P=>P.join(" ")).join("; ")+` in ${L.ms} ms`)},L=>console.warn("no eye levels; the near ones stay",L))};if(Co?.length||C(),Co&&Co.length){Se.lightenPending=!0;let T=(Ue.mesh||Ue.pending)&&(Ue.mesh||Ue.pending).geometry;dp(Co,p,{workerUrl:new URL("./simplify-worker.js?v="+uo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([T])}).then(L=>{Se.lightened=L;for(let P of Co)P.userData.lod&&(Ia.add(()=>un.add(P)),Dt.levelsOf(P));console.info("lightened (phone): "+L.map(P=>`${P[0]} ${P[1]} -> ${P[2]} near / ${P[3]} far tris`).join("; ")+` in ${L[0]?L[0][4]:0} ms`)},L=>{console.warn("lightening failed; the phone keeps every triangle",L),wr(ve,new Set([(Ue.mesh||Ue.pending)&&(Ue.mesh||Ue.pending).geometry]))}).finally(()=>{Se.lightenPending=!1,Se.lighten=performance.now(),C()})}if(Eo.readyAt||(Eo.readyAt=performance.now()),xe){let T=new At,L=new Ee,P=new Vo;Ue.seen=()=>{let q=Ue.mesh;return!q||q.castShadow||!q.visible?!!q&&q.castShadow:(q.geometry.boundingSphere||q.geometry.computeBoundingSphere(),P.copy(q.geometry.boundingSphere).applyMatrix4(q.matrixWorld),P.radius+=1,L.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),T.setFromProjectionMatrix(L),T.intersectsSphere(P))}}Me.get("tier")==="phone"&&ko.wholeLadder()})()},e=>{Es(O0),console.error("island_world.glb failed to parse",e),cn("The island could not load.")});var u2=!0,wt=Ch({renderer:ge,samples:Be&&+Me.get("msaa")||(xe&&!nc?4:2),halfKuwahara:!1});qp=!0;s1(wt.target);Tt.overPost({renderer:ge,post:wt});Be&&(window.POST=wt);var d2=Lh({renderer:ge,scene:ve,extraTextures:nr,build:uo,overlay:Me.has("stats"),tier:()=>({memory:xe,touch:document.body.classList.contains("touch"),applied:Eo.applied,ladderOn:Eo.on}),load:()=>Se,targets:()=>{let e=ge.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...wt.targets()),mo){let n=mo.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Hn.light&&Hn.light.shadow.map&&t.push({name:"shadow",w:Hn.light.shadow.mapSize.x,h:Hn.light.shadow.mapSize.y,bpp:8}),Ga.cache&&t.push({name:"shadow cache",w:Ga.cache.width,h:Ga.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(yt.on=!1);Kp();function m2(e){u2=e}var{SUN:Hn,placeSun:N5,setLiveLight:h2,updateShadowMapSize:O5,updateShadowUniforms:C5}=Yh({scene:ve,oilSun:rt,plasterLive:kt,visibleSunOn:rc,shadow:Pe,knobs:Ce}),Ga=sf({renderer:ge,light:Hn.light,knobs:Ce,on:Pe.on,near:Pe.near,lite:Pe.lite.value>.5});Be&&(window.SHADOW_CACHE=Ga);{let e=ge.shadowMap,t=e.render,n=Bt,o=new ze,r=n.uBranch.value.map(()=>new ze);e.render=function(...s){if(!(xe&&Ce.shadowHold&&Ce.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let a=n.uFlutter.value,i=[$e.heave.value,$e.roll.value,$e.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((h,d)=>{r[d].copy(h),h.set(0,0)}),n.uFlutter.value=0,$e.heave.value=$e.roll.value=$e.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((h,d)=>h.copy(r[d])),n.uFlutter.value=a,[$e.heave.value,$e.roll.value,$e.pitch.value]=i}}}if(Be){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Y,MathUtils:io,camera:pe,FLY:Ot,setCamMode:jp,restoreHero:ic,LOOKAT:Fi,HOME_DROP:Up,postMat:wt.material,Wind:Ua,WIND:yt,placeSun:N5,HORIZON:sc,applyHorizon:Ki,COLLIDE:fo,groundY:Je,windowVariants:Js,TERRAIN_PROFILE:Jr,setPainterly:m2,setLiveLight:h2,VISIBLE_SUN:$a,BUILD:uo})}var F5=document.getElementById("fps"),W0=0,P0=performance.now(),Jn=performance.now(),Zn=0,Ca=0,Xr=so;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Jn=performance.now()},{passive:!0});var zp=0,Li=performance.now(),N0=new Y;function p2(){if(!Ne.door||Ne.state==="ready"||Ne.pending||Me.has("nohouse"))return;pe.getWorldDirection(N0);let e=!1;for(let t of Ne.doors){let n=t.x-pe.position.x,o=t.z-pe.position.z,r=Math.hypot(n,o);r>30||Math.abs(pe.position.y-t.y)>3||(Ne.state==="idle"&&r<20&&Ne.prefetch(),r<4.5&&n*N0.x+o*N0.z>.35*r&&(e=!0))}Ne.byDoor=e,e?Lo().show(Ne.state==="failed"?"try again":lf.in,()=>{Ot.on||jp("fly"),zo.releaseMovement(),Ne.pending=!0,Lo().show("0%",null),Ne.state==="failed"&&(Ne.state="idle"),Ne.load()}):Lo().hide()}var Di=u1(ge.getContext()),kp={position:new Y,rotation:new pt,projection:new Ee,w:0,h:0,remember(){this.position.copy(pe.position),this.rotation.copy(pe.quaternion),this.projection.copy(pe.projectionMatrix),this.w=ge.domElement.width,this.h=ge.domElement.height},unchanged(){return this.w===ge.domElement.width&&this.h===ge.domElement.height&&this.position.distanceToSquared(pe.position)<1e-8&&1-Math.abs(this.rotation.dot(pe.quaternion))<1e-10&&this.projection.equals(pe.projectionMatrix)}};ge.setAnimationLoop(d1(e=>{if(!Se.ready||U0)return;let t=window.SCROLL;if(t?.busy&&(Jn=performance.now(),t.inside)){Ca=Zn=0,Li=Jn,t.frame(e);return}let n=Di.ready(),o=performance.now(),r=Ne.pending&&Ne.state==="loading";if(r&&(Lo().show(Math.min(99,Math.round(100*Ne.progress))+"%",null),(!n||!ko.resizePending)&&kp.unchanged()&&(Di.slow||Ne.view?.covered(pe)))){Ca=Zn=0,Li=o;return}(zo.active()||et&&et.moving)&&(Jn=o);let s=!(et&&et.busy)&&!ho?.busy&&!Gi?.day.on&&o-Jn>(Xr?2e4:2e3),a=Ce.dragFps!==!1&&o-Jn<400,h=s&&window.HOUSE_WALK?.cat?.inAction()?Xr?1e3/30:1e3/60:Xr?1e3/20:1e3/30,d=r?1e3/12:s?h:Xr&&!a?1e3/30:0;if(Be&&(window.__rest={idle:s,minInterval:d,sinceInput:Math.round(o-Jn),touch:Xr}),e>0||(e=o),d||(Zn=0),d){if(e<Zn-4)return;Zn=e-Zn>d?e+d:Zn+d}let m=performance.now(),l=Ca?e-Ca:m-Li;Ca=e;let f=l/1e3,c=Math.min(f,s?1/15:1/30),u=Math.min(f,.1);Eo.on&&Eo.readyAt&&m-Eo.readyAt>3e3&&!s&&!r&&ko.tierStep(l,m,Xr?40:20),Eo.readyAt&&d2.frame(l),Li=m,yt.on&&(zp+=c,Ua.step(c),gt.step(c),Bt.step(c),Ue.step(c)),yt.t.value=zp,$t.update(u),Tt.parts.flock.others=Ie.state!=="free"||!!ho?.busy,Tt.update(u),qi?.update(u),n&&v2(),et&&et.busy?et.tick(u):(Ot.on?Yp(u):Qp(u),p2(),Ie.tick(u)),V0.step(),ho?.tick(u),Gi?.tick(u,Ie.place?Ie.state:"free"),Ii.update(pe.position,m/1e3),m-P0>=500&&(F5.textContent=`${Math.round(W0*1e3/(m-P0))} fps \xB7 wind ${Ua.U.toFixed(1)} m/s`,W0=0,P0=m),!Ot.on&&!(et&&et.busy)&&(ac.update(),Xp(null)),et&&et.near(pe.position),b5(),n&&(W0++,uc(e),t?.busy&&t.after(c),Ne.state==="loading"||Ne.state==="idle"&&Ne.byDoor?(kp.remember(),Di.submitted()):Di.clear())}));var Hi=!0,Tp=-1,Rp=0,Q0=0;function v2(){ko.resizeForFrame()&&(pe.aspect=innerWidth/innerHeight,Ot.fov0=$p(pe.aspect),et?.busy||(pe.fov=Ot.fov0),Ki(),Ie.refit())}function uc(e=performance.now()){ko.resizePending&&v2(),window.HOUSE_WALK?.cat?.advance(e),Q0++,Ia.look(pe);let t=.5*ge.domElement.height*Math.abs(pe.projectionMatrix.elements[5]),n=ea.update(Math.hypot(pe.position.x-Bt.cx,pe.position.z-Bt.cz),t);if(ea.main(),t2?.update(pe),xe){let a=un.update(pe),i=performance.now();(Ce.shadowHold&&Ce.shadowEveryFrame!==!0?a||Ga.stats.away||Math.abs(n-Tp)>.05||i-Rp>4e3:Ce.shadowEveryFrame!==!1||(Q0&1)===1)&&(Hi=!0,Tp=n,Rp=i),ge.shadowMap.autoUpdate=!1,ge.shadowMap.needsUpdate=Hi,Hi=!1}fn.update(pe)&&(Hi=!0),Ce.eyeLevel!==!1&&(Jp||Ni)?.eye(pe,t,Ce.eyePx),Pi.update(pe),Fa.update(pe),Ce.insectSight!==!1?Tt.insects.look(pe):Tt.insects.show(),Bi?.update(pe,t),Wi?.update(pe,t),hn&&(hn.swell.want=Ie.place?.swell&&(Ie.state==="seated"||Ie.state==="in")?1:0),hn&&hn.updateCamera(pe,Dn.level,et?.busy,et&&je.SEAT),O5(),C5(),mm(yt.t.value),Ui.value=Ce.lodOff?0:1,Ce.mirrorKeep!==void 0&&(fc.value=Ce.mirrorKeep),cl(pe,1,Ui.value>=.5,Ce.lodRangeOff),Yr?.update(pe,ge);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Ne.byDoor)&&Ce.doorView!==!1&&Ne.view,s=Ce.roomView!==!1&&o?.windows;try{let a=Ce.sightLines===!1?null:$0;r&&r.begin(pe,mo,Yo,a),s&&s.begin(pe,o.doors,ge.shadowMap,Nt,mo,Yo,Ce.roomInMirror?null:ao,Ce.roomRanges!==!1,a,Ne.view,Ce.storeys!==!1?o.storeys:null),Ce.turfCut!==!1&&Yr?.cut(Gp(pe)),u2?wt.render(ve,pe,Ce):ge.render(ve,pe)}finally{m5(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=uc;Be&&(window.BODIES=Dt);window.STEP=e=>{Ot.on?Yp(e):Qp(e),p2()};window.HOUSE=Ne;Ap();
