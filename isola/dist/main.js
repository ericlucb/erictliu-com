import{a as wi,b as gc,c as lu,d as yc,e as fu,f as Co,g as bn,h as uu,i as mu,j as pu,k as hu}from"./chunk-N2VNEKLB.js";import{a as Df,c as Cf,d as cu,e as Eu,g as Tu}from"./chunk-DLWT4ETG.js";import{b as nd,c as rd}from"./chunk-AAEIPFEF.js";import{a as _i,b as wc,c as vu}from"./chunk-ESUMNJS6.js";import{a as Of,b as po,d as xu,e as gu,f as fa,g as yu,h as wu,i as bu,j as Su,k as Mu,l as er,m as Sn,n as Mn,o as bc,p as _u,q as ua,r as zu,s as ku}from"./chunk-IZIJMMXJ.js";import{b as du}from"./chunk-DLKIHDPV.js";import{a as _f,b as zf,c as kf,d as Tf,e as Af,f as Rf,g as Lf,h as Hf,i as Bf,j as ia,k as es,l as Uf,m as Vf,n as $f,o as Xf,p as Yf,q as Zf,r as Qf,s as Jf,v as eu,x as su,y as iu}from"./chunk-56UZVZ5E.js";import{b as tu,e as ou,f as Ze,g as nu,h as ru,i as Si,j as au}from"./chunk-CKWHSMU4.js";import{C as Wu,G as Ou,H as Fu,I as qu,K as Iu,M as da,N as Ju,O as _c,P as Li,Q as zc,R as ed,S as td,T as Hi,U as od,V as Bi,a as ut,b as Ff,c as qf,d as Jn,e as ca,f as la,g as Mi,i as Ei,j as zi,k as En,l as Sc,m as Au,n as Mc,o as ki,p as Ti,q as Ru,r as Lu,s as Hu,t as Bu,u as Du,v as Ec,w as Cu,x as Pu,y as Nu,z as Ai}from"./chunk-GZYG2353.js";import{b as Gu,d as Uu,f as Ri,g as Vu,h as $u,i as ju,j as Ku,k as Xu,l as Yu,m as Zu,n as Qu}from"./chunk-FKV3HRWX.js";import{b as Qn,c as Yo,d as yi}from"./chunk-74I3YQ3O.js";import{a as wn,b as xi,c as If,d as xc,e as Do,f as gt,g as Gf,h as Xo}from"./chunk-XEQDXXCG.js";import"./chunk-5IDW2WSM.js";import{a as je,b as so,c as ra}from"./chunk-YXEPBY2X.js";import{a as Gt,b as bi,c as jf,d as Kf}from"./chunk-R55XCG5F.js";import{a as It,d as aa}from"./chunk-GTVTSKTJ.js";import{a as sa,b as Ja,c as Pf,d as gi,e as Nf,f as Wf}from"./chunk-W2ZQPU6R.js";import{$a as vf,A as ea,Aa as Ge,B as ef,Ba as Pe,C as tf,Ca as Ee,D as Yn,E as ta,Ea as lf,Fa as ft,Fb as wf,G as of,Ga as mi,Gb as bf,Ha as ff,Ia as Wt,Ja as Bo,Jb as Sf,La as uf,Lb as Mf,M as nf,Ma as pi,Na as hi,Oa as gn,Ob as Ef,Pa as df,Qa as mf,Qb as Le,Ra as yn,Sa as pf,Ta as Qa,W as ui,X as rf,Xa as Zn,Y as Ko,Za as hf,ab as xf,ba as di,c as $1,ca as vc,e as j1,ea as Mo,fa as Te,g as Ve,ga as af,gb as gf,i as K1,ja as ct,jb as yf,k as X1,ka as oa,m as Y1,ma as Mt,na as K,nb as vi,o as Z1,oa as Ye,pa as xn,q as Q1,qa as sf,r as J1,ra as ze,s as fi,ta as na,u as Qr,ua as We,wa as lt,x as mo,xa as Za,ya as ge,z as Jr,za as cf}from"./chunk-XK5EEZDS.js";import"./chunk-WOT6VMZA.js";var{sin:ma,cos:ts,abs:Y3,PI:ad}=Math,os={x:1.466,y:2.511,z:-8.026,pitch:.36},kc={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function sd(){let e=ra({lod:!0}),t=5260085,n=8743241;function o(a,i,m,l,h,c,d,f=0){let u=[];for(let x of[-1,1])for(let E of[-1,1])for(let w of[-1,1]){let M=E*h*.5,g=w*c*.5;u.push(je(a+x*l*.5,i+M*ts(f)-g*ma(f),m+g*ts(f)+M*ma(f)))}function v(x,E,w,M,g){let y=e.point(u[x],d,g),b=e.point(u[E],d,g);e.face(y,b,e.point(u[w],d,g),e.point(u[M],d,g))}v(0,2,4,6,1),v(1,5,3,7,.68),v(0,1,2,3,.61),v(4,6,5,7,.84),v(2,3,6,7,1.23),v(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of _f)for(let i of[-1,1]){let m=a+i*zf,l=Lf(m);for(let h=0;h<5;h++){let[c,d]=Hf(m,h),f=l+c,u=Tf+d-c;o(m+(h-2)*kf,f+u*.5,Af+.0305,.097,u,.061,r[(h+(i===1?2:0))%5])}for(let h of Rf){let c=l+h;o(m,c,-7.901,.5,.079,.039,7633766),o(m,c+.038,-7.926,.5,.009,.009,10921346),o(m-i*.117,c,-7.926,.31,.028,.011,t),e.tube(je(m-i*.267,c-.038,-7.92),je(m-i*.267,c+.038,-7.92),.014,.014,t,7);for(let d of[0,.19])e.blob(m-i*d,c,-7.935,.01,.01,.005,10059869,0,4)}}let s=os.x;for(let a of[-1,1]){let i=s+.643*a;o(i,2.33,-7.837,.063,.394,.081,6902584),o(i,2.449,-8.046,.058,.062,.47,8020550,-os.pitch),o(i,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let i=s+(a-4.5)*.165,m=.011*ts(a*1.35)-.016*ma(a*ad/9);o(i,os.y+m*.4,os.z,.163,.044,.598+.016*ma(a*3),[8744275,9599835,9008734][a%3],-os.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);for(let a of kc.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let i=7,m=.021,l=[];for(let h=0;h<=i;h++){let c=h/i*ad/2,d=.232,f=.594+d*ma(c),u=-7.826-.25*(1-ts(c)),v=je(0,.25*ma(c),d*ts(c)).normalize(),x=.019+.007*Y3(2*h/i-1);l.push([-1,1].map(E=>[-1,1].map(w=>je(a+w*m,f+E*x*v.y,u+E*x*v.z))))}for(let h=0;h<i;h++){let[c,d]=[l[h],l[h+1]],f=6440757,u=.62+.4*h/i,v=(x,E,w,M,g)=>e.face(e.point(x,f,g),e.point(E,f,g),e.point(w,f,g),e.point(M,f,g));v(c[0][0],c[0][1],d[0][0],d[0][1],1.25-u*.5),v(c[1][1],c[1][0],d[1][1],d[1][0],u),v(c[0][1],c[1][1],d[0][1],d[1][1],.88),v(c[1][0],c[0][0],d[1][0],d[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Di=1e-4,_n=48;function id(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let r=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:a},i)=>a.forEach((m,l)=>{r[m]=i,s[m]=l})),t.forEach(({ids:a,at:i},m)=>{let l=a.map(i),h=0,c=0;for(let[b,_]of l)h=Math.max(h,b),c=Math.max(c,_);let d=new Float32Array(_n).fill(-1),f=new Float32Array(_n).fill(9),u=new Float32Array(_n).fill(-9),v=(b,_)=>Math.min(_n-1,Math.max(0,Math.floor(b/_*_n))),x=(b,_)=>{let p=v(b,h),z=v(_,c);d[p]=Math.max(d[p],_),f[z]=Math.min(f[z],b),u[z]=Math.max(u[z],b)};for(let[b,_]of l)x(b,_);for(let b=0;b<n.length;b++){let _=n[b],p=n[b%3===2?b-2:b+1];if(_>p||r[_]!==m||r[p]!==m)continue;let[z,S]=l[s[_]],[k,T]=l[s[p]],H=Math.ceil(2*_n*Math.max(Math.abs(k-z)/h,Math.abs(T-S)/c));for(let P=1;P<H;P++)x(z+(k-z)*P/H,S+(T-S)*P/H)}let E=b=>b.map((_,p)=>{let z=[b[p-1],_,b[p+1]].filter(S=>S!==void 0&&Math.abs(S-_)<.03);return z.reduce((S,k)=>S+k,0)/z.length}),w=E(d),M=E(f),g=E(u),y=(b,_,p)=>{let z=Math.min(_n-1,Math.max(0,_/p*_n-.5)),S=Math.floor(z),k=Math.min(_n-1,S+1);return Math.abs(b[S]-b[k])>.05?b[v(_,p)]:b[S]+(b[k]-b[S])*(z-S)};l.forEach(([b,_],p)=>{let z=Math.max(0,Math.min(y(w,b,h)-_,b-y(M,_,c),y(g,_,c)-b)),S=a[p]*4;o[S]=b/Di,o[S+1]=_/Di,o[S+2]=z/Di,o[S+3]=m+2})}),o}var Z3=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${Cf}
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
`;function cd(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Di}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+Z3+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:br,cos:pa,PI:dd,min:Sr,max:va,abs:ha,hypot:ld,asin:Q3,floor:J3}=Math,Tc=dd*2,Ac=(e,t,n)=>{let o=Sr(1,va(0,(n-e)/(t-e)));return o*o*(3-2*o)},Lt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},ex=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ci=e=>{let t=Sr(21.9999,va(0,(e+2.75)/.25)),n=J3(t),o=t-n,r=l=>ex[Sr(22,va(0,l))],[s,a,i,m]=[r(n-1),r(n),r(n+1),r(n+2)];return a+.5*o*(i-s+o*(2*s-5*a+4*i-m+o*(3*(a-i)+m-s)))},Rc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],zn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},tx=(e,t,n)=>{let o=e-Lt.mid[0],r=n-Lt.mid[1],s=o*Lt.along[0]+r*Lt.along[1];return[s,o*Lt.across[0]+r*Lt.across[1]-Lt.off,t-Ci(s)]},Pi=(e,t,n)=>[Lt.mid[0]+e*Lt.along[0]+(t+Lt.off)*Lt.across[0],n+Ci(e),Lt.mid[1]+e*Lt.along[1]+(t+Lt.off)*Lt.across[1]];function md(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),s=[];for(let a=0;a<o;a++){let[i,m,l]=tx(n.getX(a),n.getY(a),n.getZ(a));if(ha(i)>2.6||l<-.2||l>.075||ha(m)>.11)continue;let h=Rc[0];for(let x of Rc)ha(x[0]-i)<ha(h[0]-i)&&(h=x);let c=ha(i-h[0]),d=t(a),f=i>2.262||i<-2.475,u=(!d||f)&&ld(m,l)<(f?.024:.0175),v=!d&&c<.034&&l>.004;if(u||v){r[a]=1;let x=Sr(1,.0028/va(1e-4,ld(m,l))),E=c<(f?.3:.17)?h[0]+Math.sign(i-h[0])*Sr(c,.016):i;n.setXYZ(a,...Pi(E,m*x,l*x))}else{let x=(1-Ac(.013,.062,c))*(1-Ac(-.08,-.165,l));if(x>0){let E=va(-zn.nip,Sr(zn.nip,m*.16));n.setXYZ(a,...Pi(i,m+(E-m)*x,l))}}!d&&c<(ha(i)>2.45?.07:.3)&&s.push(a)}return n.needsUpdate=!0,{strays:s,gone:r,thin:a=>{let i=a.array,m=[];for(let l=0;l<i.length;l+=3)r[i[l]]&&r[i[l+1]]&&r[i[l+2]]||m.push(i[l],i[l+1],i[l+2]);return new ge(new i.constructor(m),1)}}}var fd=0,ud=1,ox=2,nx=3;function rx(){let e=aa(),t=zn.r,n=a=>{let i=a?14:6;Rc.forEach(([h,c,d],f)=>{e.id=f;let u=1+.05*br(f*5.1),v=pa(c),x=br(c),E=pa(d),w=br(d);e.shift=([y,b,_])=>{let p=y*v-_*x,z=y*x+_*v;return Pi(h+p,b*E-z*w,b*w+z*E+Ci(h)-Ci(h+p))};let M=zn.head*u,g=a?[[M,1e-4],[M-6e-4,.004],[M-.0024,.0073],[M-.0054,.0094],[M-.0086,.0098],[M-.0118,.0088],[M-.0142,.007],[M-.0162,.0064],[M-.0184,.0067],[M-.022,.008],[.019,t],[.015,t],[zn.crotch,t]]:[[M,1e-4],[M-.004,.0088],[M-.01,.0096],[M-.016,.0064],[zn.crotch,t]];e.net(g.length-1,i,(y,b,_,p)=>{let[z,S]=g[p],k=y*Tc;e.put([S*pa(k),S*br(k),z],y,z,fd)}),a&&e.net(3,i,(y,b,_,p)=>{let z=y*Tc,S=t+[2e-4,.001,.001,2e-4][p];e.put([S*pa(z),S*br(z),[.0108,.011,.0182,.0184][p]],y,p/3,ox)});for(let y of[-1,1]){let b=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],_=(p,z)=>{let S=zn.crotch+(zn.foot*u-zn.crotch)*p,k=t*(1-.1*p)*(p>.9?Math.sqrt(va(.1,1-((p-.9)/.108)**2)):1),T=.004+.003*Ac(.55,1,p),H=Q3(Sr(.94,.003/k)),P=H+(dd-2*H)*z;return[k*pa(P),y*(T+k*br(P)-.003),S]};e.net(b.length-1,a?10:4,(p,z,S,k)=>e.put(_(b[k],p),.5+y*(.05+.4*p),_(b[k],p)[2],fd)),e.net(b.length-1,1,(p,z,S,k)=>e.put(_(b[k],p),p,_(b[k],p)[2],ud)),a&&e.net(1,10,(p,z)=>{let S=_(1,p),k=_(1,.5);e.put(z?[0,(S[1]+k[1])/2,S[2]-8e-4]:S,p,z,ud)})}}),e.shift=h=>h,e.id=20;let m=a?150:40,l=a?9:4;e.net(m,l,(h,c)=>{let d=Lt.end*(2*c-1),f=h*Tc;e.put(Pi(d,Lt.r*pa(f),Lt.r*br(f)),h,d,nx)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new ge(s.slice(0,o),1),far:new ge(s.slice(o),1)}}var ax=`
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
`;function pd(e){let{geometry:t,near:n,far:o}=rx(),r=new lt({side:Ve,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(m,l)=>{s.call(r,m,l),m.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),m.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+ax+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let i=new Ee(t,r);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:n,far:o,on:"near"},i}var Ni=.5,tr=8;function sx(e,t,n){let[o,r,s]=t,a=Array.from({length:Math.ceil((n-r)/Ni)},()=>[]);for(let c=0;c<e.count;c++){let d=e.getY(c);if(d<=r||d>=n)continue;let f=e.getX(c),u=e.getZ(c);Math.hypot(f-o,u-s)<4&&a[Math.floor((d-r)/Ni)]?.push(f,u)}let i=[],m=o,l=s,h=1;return a.forEach((c,d)=>{for(let f=0;f<4;f++){let u=[];for(let E=0;E<c.length;E+=2)Math.hypot(c[E]-m,c[E+1]-l)<h*1.45+.08&&u.push(c[E],c[E+1]);if(u.length<16)return;let v=E=>{let w=u.filter((M,g)=>g%2===E).sort((M,g)=>M-g);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};m=v(0),l=v(1);let x=[];for(let E=0;E<u.length;E+=2)x.push(Math.hypot(u[E]-m,u[E+1]-l));h=x.sort((E,w)=>E-w)[x.length>>1]}i.push([m,r+(d+.5)*Ni,l,h])}),i}function hd(e,t,n){let o=sx(e,t,n);if(o.length<4)return null;let[r,s]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([s[0],s[1]+Ni,s[2],s[3]*.8]);let a=[],i=[];return o.forEach(([m,l,h,c],d)=>{for(let f=0;f<tr;f++){let u=f/tr*Math.PI*2;if(a.push(m+c*Math.cos(u),l,h+c*Math.sin(u)),!d)continue;let v=(d-1)*tr+f,x=(d-1)*tr+(f+1)%tr;i.push(v,v+tr,x,x,v+tr,x+tr)}}),xd("Trunk shade",a,i)}function vd({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:l,binding:h}of e){let{nx:c,ny:d}=l,f=n.length/3,u=new Set;for(let{id:v,keys:x,blend:E}of h)r.add(v),E>.3&&u.add(x[0]);n.push(...l.rest);for(let v=0;v<d-1;v++)for(let x=0;x<c-1;x++){let E=v*c+x;u.has(E)&&o.push(f+E,f+E+c,f+E+1,f+E+1,f+E+c,f+E+c+1)}}let s=t.length/3,a=[[],[]],i=1/0,m=-1/0;for(let l=0;l<s;l++)i=Math.min(i,t[l*3]),m=Math.max(m,t[l*3]);for(let l=0;l<s;l++){let h=t[l*3];!r.has(l)&&(h-i<.16||m-h<.16)&&a[h-i<.16?0:1].push(l)}for(let l of a){if(l.length<8)continue;let h=w=>{let M=l.map(g=>t[g*3+w]).sort((g,y)=>g-y);return[M[Math.floor(M.length*.05)],M[Math.floor(M.length*.95)],M[0],M[M.length-1]]},[c,d]=h(0),[,,f,u]=h(1),[v,x]=h(2),E=n.length/3;for(let w of[f,u])n.push(c,w,v,d,w,v,d,w,x,c,w,x);for(let w=0;w<4;w++){let M=(w+1)%4;o.push(E+w,E+w+4,E+M,E+M,E+w+4,E+M+4)}o.push(E+4,E+7,E+5,E+5,E+7,E+6)}return xd("Laundry shade",n,o)}function xd(e,t,n){let o=new Pe;o.setAttribute("position",new Ge(t,3)),o.setIndex(n);let r=new Ee(o,new lt({colorWrite:!1,depthWrite:!1,side:Ve}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function gd(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var yd=`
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
`;var wd=`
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
`;var or=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Mr=16,Jt={rect:{value:Array.from({length:Mr},()=>new ct(0,0,-1,-1))},no:{value:new Float32Array(Mr)},span:{value:Array.from({length:4},()=>new Te(0,0))},kind:{value:new Float32Array(Mr)},n:0},ns=[];function bd(e,t=!1,n=-3.52,o=1.47){if(Jt.n>=Mr)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:Jt.n++};s<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),ns.push(a),ns.sort((i,m)=>i.wall-m.wall||i.no-m.no),ns.forEach((i,m)=>{Jt.rect.value[m].fromArray(i.rect),Jt.kind.value[m]=i.kind,Jt.no.value[m]=i.no}),Jt.span.value.forEach((i,m)=>i.set(ns.filter(l=>l.wall<m).length,ns.filter(l=>l.wall<=m).length))}var Sd=`uniform vec4 uHwOpen[${Mr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Mr}], uHwOpenKind[${Mr}];
`,Md=`{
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

    under_=underTop; rain_=.62*(1.-smoothstep(.0,1.35,underTop)); worn_=.8*meld*(1.-smoothstep(.9,2.1,h));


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
}`,Ed=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,_d=`{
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

    vec4 s=vec4(.694,.424,.22,.5); if(held>.0) s=textureLod(uWoodTile,vec2(f*.60,sx*.2685)/.85+vec2(h1*7.,h2*5.),log2(max(sqrt(length(dFdx(rl))*length(dFdy(rl)))*float(textureSize(uWoodTile,0).x)/.85,1.)));
    float stroke=clamp(.5+1.5*(s.r-.694),0.,1.); if(held<1.) stroke=mix(hwNoise(vec2(rl.x*8.,t*2.6)),stroke,held);
    float hair=(s.a-.5)*(1.-smoothstep(.0015,.0065,px)), kt=px/.0252, seam=f+mix(.075*(stroke-.5),.09*(s.r-.6)+.10*hair,held);
    if(held>.0){ vec3 q=s.rgb+.22*hair; float tone=floor(h1*3.999), wf=max(.008,px*1.6);
      vec3 T=mix(vec3(.90,.86,.88),vec3(1.07,1.055,1.02),woodCoat(q.r,kt,.52))*mix(vec3(1.),vec3(.76,.69,.80),.85*woodCoat(q.g,kt,.34))*mix(vec3(1.),vec3(1.27,1.25,1.16),woodCoat(q.b,kt,.22));
      T*=tone<.5?vec3(1.09,1.01,.90):tone<1.5?vec3(.85,.80,.90):tone<2.5?vec3(1.13,1.12,1.02):vec3(.96,.95,1.02);
      T*=mix(vec3(1.),vec3(1.30,1.27,1.14),smoothstep(wf,-wf,f-.045-.05*(s.g-.4))*woodCoat(q.r+.18*(h2-.5),kt,.52));
      T*=1.+.20*hair; R*=mix(vec3(1.),T/vec3(.945,.917,.920),held); }


    float across=(rl.x+5.246)/.2685;
    float row=fract(across+.018*(stroke-.5));
    float arc=cos(6.28318*row);
    float edge=smoothstep(.61,.99,abs(row-.5)*2.);
    float rollOff=1.-smoothstep(.22,.94,fwidth(across));
    R*=1.+rollOff*(.102*arc+.067*sin(6.28318*row)-.079*edge)*(.72+.35*kiln);
    { float ws=max(.012,px*2.); R*=mix(mix(vec3(1.),vec3(.66,.599,.68),smoothstep(.76,.998,seam)*foot*(.79+.21*stroke)),mix(vec3(1.),vec3(.56,.47,.62),smoothstep(.850-ws,.850+ws,seam))*mix(vec3(1.),vec3(.74,.68,.78),smoothstep(.945-ws,.945+ws,seam)),held); }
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
}`,zd=`{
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
}`;var rs={sun:{value:null},live:{value:0}},ix="vec3(.765,0.,.644)",xa=es.front,kd=.744,pt=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},Td={day:[-.86,-1.42],low:[1.15,-.52]},Po={rafter:-6.91+(Do[0].x[0]+Do[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},Lc=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${pt(xa.x)},${pt(xa.y+.457)}), tip=top+lean*${pt(xa.z-kd)}, q=p-vec2(${pt(xa.x)},${pt(xa.y)})-lean*${pt(xa.z-kd)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${Td.day.map(pt)}),vec2(${Td.low.map(pt)}),low); float down=-lean.y;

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
`;function ga(e,t=.744,n="1."){let o=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(s,a)=>{o.call(e,s,a),Object.assign(s.uniforms,{uCastSun:rs.sun,uCastLive:rs.live,uCastLow:Qn,uCastNone:Yo,...s.uniforms.uHwOpen?{}:{uHwOpen:Jt.rect,uHwOpenSpan:Jt.span,uHwOpenKind:Jt.kind}}),s.vertexShader=`varying vec3 vCastAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),s.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(s.fragmentShader)?"":or)+Lc+s.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${pt(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${ix},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(vCastAt.xy,vCastAt.z-${pt(t)},px_,uCastLow)*sun_,vCastAt.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>r()+"-cast",e}var Ot=`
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
`;var as={tile:{value:null},on:{value:0}},cx=`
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
`;async function Ad(e,t){let n=Ja(e,cx,t,"bark");await e.compileAsync(n.scene,n.camera),as.tile.value=n.paint(!0,t<1024?2:8).texture,as.on.value=1}var Rd=`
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
  vec3 shade = mix(mix(vec3(.150, .100, .112), vec3(.300, .222, .200), smoothstep(.0, .55, tone)), vec3(.440, .372, .356), smoothstep(.55, 1., tone));
  vec3 light = mix(mix(vec3(.210, .108, .056), vec3(.345, .198, .096), smoothstep(.0, .5, tone)), vec3(.460, .292, .150), smoothstep(.5, 1., tone)); light = mix(light, vec3(.565, .392, .218), high);
  shade += vec3(.004, .040, -.010) * (1. - smoothstep(1.2, 2.6, p.y)) * (1. - own);
  vec3 c = mix(shade, light, in_); float deep = s.b;
  c = mix(c, mix(vec3(.090, .058, .072), vec3(.150, .076, .052), in_), .86 * deep); barkSun = in_ * (1. - .75 * deep);
  return vec4(c, deep);
}
`;var ss={tile:{value:null},on:{value:0}},lx=`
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
`,fx=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Ld(e,t){let n=Ja(e,lx,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=Ja(e,fx,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),ss.tile.value=r.paint().texture,o.dispose(),ss.on.value=1}function Hd(e,t,n=0){let o=new Int32Array(t*t),r=o.length,s=0,a=0,i=0;for(;i<r;){for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let m=s>>>28,l=i+16<r?i+16:r;for(s<<=4,a-=4;i<l;i++){let h=0,c;for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(;(c=Math.clz32(~s))>=a;)for(h+=a,s=a=0;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(h+=c,s=s<<c<<1,a-=c+1;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let d=m?h<<m|s>>>32-m:h;s<<=m,a-=m;let f=i%t;o[i]=(d&1?-(d+1>>1):d>>1)+(i<t?f?o[i-1]:0:f?o[i-1]+o[i-t]-o[i-t-1]:o[i-t])}}return o}function Bd(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=Hd(o,n.island.N),s=Hd(o,n.ground.N,n.island.bytes),a=({N:i,x0:m,z0:l,cw:h,ch:c},d)=>{let f=new Float32Array(r.length);for(let u=0;u<f.length;u++)f[u]=(r[u]+(d?d[u]:0))/n.scale;return{N:i,x0:m,z0:l,cw:h,ch:c,h:f}};return{island:a(n.island),ground:a(n.ground,s),profile:n.profile}}function Dd(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!ux(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function ux(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var Cd=`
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
`;var Nd=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function Pd(e){let t=new Uint8Array(e),n=new DataView(e),o=R=>n.getUint32(R,!0),r=o(48),s=o(64);if(o(12)||o(44)!==1||t[r+12]!==163||n.getUint16(r+10,!0)!==40||o(32)>1||o(36)!==1)throw new Error("not an opaque ETC1S picture");let a=o(20),i=o(24),m=o(40),l=0,h=0,c=0,d=0,f=(R,C)=>{l=R,h=R+C,c=d=0},u=R=>{for(;d<R;)c|=(l<h?t[l++]:0)<<d,d+=8;let C=c&(1<<R)-1;return c>>>=R,d-=R,C},v=R=>{for(;d<16;)c|=(l<h?t[l++]:0)<<d,d+=8;let C=R.of[c&R.mask],L=C>>>16;return c>>>=L,d-=L,C&65535},x=R=>{let C=0,L=0,A;do A=u(R+1),C|=(A&(1<<R)-1)<<L,L+=R;while(A>>R);return C},E=R=>{let C=Math.max(1,...R),L=new Uint32Array(1<<C),A=new Uint32Array(18),B=new Uint32Array(18);for(let D of R)D&&A[D]++;for(let D=1;D<17;D++)B[D+1]=B[D]+A[D]<<1;return R.forEach((D,N)=>{if(!D)return;let q=B[D]++,W=0;for(let Y=0;Y<D;Y++)W=W<<1|q&1,q>>=1;for(;W<L.length;W+=1<<D)L[W]=D<<16|N}),{of:L,mask:L.length-1}},w=()=>{let R=u(14);if(!R)return null;let C=new Array(21).fill(0),L=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],A=u(5);for(let N=0;N<A;N++)C[L[N]]=u(3);let B=E(C),D=new Array(R).fill(0);for(let N=0;N<R;){let q=v(B);if(q<17)D[N++]=q;else if(q===17)N+=u(3)+3;else if(q===18)N+=u(7)+11;else{let W=q===19?u(2)+3:u(7)+7,Y=D[N-1];for(;W-- >0;)D[N++]=Y}}return E(D)},M=n.getUint16(s,!0),g=n.getUint16(s+2,!0),y=[o(s+4),o(s+8),o(s+12)],b=s+20+20*m,_=new Uint32Array(M),p=new Uint32Array(g);f(b,y[0]);{let R=[w(),w(),w()],C=w(),L=u(1),A=[16,16,16],B=0;for(let D=0;D<M;D++){B=B+v(C)&7;for(let N=0;N<(L?1:3);N++)A[N]=A[N]+v(R[A[N]<=9?0:A[N]<=21?1:2])&31;L&&(A[1]=A[2]=A[0]),_[D]=(A[0]<<3|A[1]<<11|A[2]<<19|(B<<5|B<<2|3)<<24)>>>0}}f(b+y[0],y[1]);{if(u(2))throw new Error("a shared palette");let R=u(1),C=R?null:w(),L=[0,0,0,0],A=[3,2,0,1];for(let B=0;B<g;B++){let D=0;for(let N=0;N<4;N++){let q=L[N]=R||!B?u(8):v(C)^L[N];for(let W=0;W<4;W++){let Y=A[q>>2*W&3],j=4*W+N,$=j&7,ne=j>>3;D|=(Y&1)<<8*(3-ne)+$|Y>>1<<8*(1-ne)+$}}p[B]=D>>>0}}f(b+y[0]+y[1],y[2]);let z=w(),S=w(),k=w(),T=w(),H=u(13),P=[];for(let R=0;R<m;R++){let C=Math.max(1,a>>R),L=Math.max(1,i>>R),A=C+3>>2,B=L+3>>2,D=new Uint32Array(2*A*B),N=new Uint32Array(H),q=s+20+20*R,W=H>>1,Y=0,j=0,$=0,ne=0,X=0,oe=new Uint16Array(A),J=new Uint8Array(A+1);f(o(80+24*R)+o(q+4),o(q+8));for(let ae=0,ce=0;ae<B;ae++){let re=0;for(let ee=0;ee<A;ee++){ee&1||(ae&1?j=J[ee]:(ne?(ne--,j=$):(j=v(z),j===256?(ne=x(4)+2,j=$):$=j),J[ee]=j>>4));let I=j&3,Z=oe[ee];j>>=2,I===1?X=Z:I===2?X=re:I===3&&(X+=v(S),X>=M&&(X-=M)),re=Z,oe[ee]=X;let F;if(Y)Y--,F=g;else if(F=v(k),F===g+H){let O=v(T);Y=(O===63?x(7):O)+2,F=g}if(F>=g){let O=F-g;F=N[O],O&&(N[O]=N[O>>1],N[O>>1]=F)}else N[W++]=F,W===H&&(W=H>>1);D[ce++]=_[X],D[ce++]=p[F]}}P.push({data:new Uint8Array(D.buffer),width:C,height:L})}return{width:a,height:i,levels:P,srgb:t[r+13]===1&&t[r+14]===2}}var Wi=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(n=>n(Pd(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${Pd.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:n})=>{let[o,r]=this.#o.shift();n.wrong?r(new Error(n.wrong)):o(n)},this.#e.onerror=n=>{for(let[,o]of this.#o.splice(0))o(new Error(n.message||"the pictures' worker stopped"))}),new Promise((n,o)=>{this.#o.push([n,o]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:n,height:o,levels:r,srgb:s}=await this.#r(t),a=new gf(r,n,o,nf,ea);return a.minFilter=r.length>1?Jr:mo,a.magFilter=mo,a.generateMipmaps=!1,a.needsUpdate=!0,a.colorSpace=s?Ko:rf,a}load(t,n,o,r){fetch(t).then(s=>{if(!s.ok)throw new Error(t+" "+s.status);return s.arrayBuffer()}).then(s=>this._createTexture(s)).then(s=>n?.(s)).catch(s=>r?.(s))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var nr=.02,ya=9.8,Wd=new K(.84,.24,.485).normalize(),dx=`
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
  }`,mx=`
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
  }`,Od=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Fd=11,px=`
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
    float a = (id + .85 * h1(id)) * 6.2831853 / ${Fd.toFixed(1)}, big = h1(id + 20.), V = sqrt(19.6 * uH * mix(.22, 1.15, big * big)), lean = mix(.20, .52, h1(id + 40.)), T = .05 + .07 * h1(id + 60.), late = (1. - v) * min(uS, T), s = uS - late, k = 1. - .72 * late / T;
    vO = vec3(cos(a), 0., sin(a)); float out_ = lean * (.35 + 1.15 * v * v); vec3 go = (vO * out_ + vec3(-vO.z, 0., vO.x) * (h1(id + 80.) - .5) * .5 * v + vec3(0., 1., 0.)) * V * k; p = vO * uR1 * .8 + go * s - vec3(0., 4.9 * s * s, 0.);
    vec4 w = modelViewMatrix * vec4(p, 1.); vec3 run = mat3(modelViewMatrix) * (go - vec3(0., 9.8 * s, 0.) + vO * .001); vec2 n = normalize(vec2(run.y, -run.x) + 1e-5);
    float wide = (.016 + .020 * big) * mix(1., .16, pow(v, .55)) * (1. - .5 * smoothstep(.08, .40, uS)) * (1. + 1.3 * smoothstep(.84, .93, v)) * (1. - smoothstep(.93, 1., v)) * smoothstep(0., .03, uS), least = .8 * uPx * -w.z; vPix = min(1., wide / least); w.xy += n * position.x * max(wide, least);
    vC = vec4(position.x, v, id, p.y); gl_Position = projectionMatrix * w;
  }`,hx=`
  uniform float uS, uSeed; uniform vec3 uSun;
  varying vec4 vC; varying vec3 vO; varying float vPix;
  ${Od}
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
  }`;function vx(){let e=[],t=[],n=(r,s,a)=>{let i=e.length/3;for(let m=0;m<=s;m++)for(let l=0;l<=r;l++)e.push(l/r*2-1,m/s,a);for(let m=0;m<s;m++)for(let l=0;l<r;l++){let h=i+m*(r+1)+l;t.push(h,h+1,h+r+1,h+1,h+r+2,h+r+1)}};n(40,2,-1);for(let r=0;r<Fd;r++)n(2,14,r);let o=new Pe;return o.setAttribute("position",new Ge(e,3)),o.setIndex(t),o}var xx=`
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
  }`,gx=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.20,.38,.48), vec3(.92,.84,.66), step(-.05, vQ.y + .5 * vQ.x)), a);
    #include <colorspace_fragment>
  }`,yx=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,wx=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,bx=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Od}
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
  }`;function qd({scene:e,camera:t,rand:n=Math.random}){let o=(F,O)=>F+(O-F)*n(),r=0,s=[0,1,2].map(()=>{let F={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:Wd},uSea:{value:nr},uWet:{value:1}},O=new Ee(new Pe,new ft({uniforms:F,vertexShader:dx,fragmentShader:mx,side:Ve,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:F,leap:null}}),a=s[0].mesh,i=!1;function m(F){for(let O of s)O.mesh.geometry=F;i=!0}let l=vx(),h={value:.001},c=Array.from({length:6},()=>{let F={uS:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uSun:{value:Wd},uPx:h},O=new Ee(l,new ft({uniforms:F,vertexShader:px,fragmentShader:hx,transparent:!0,depthWrite:!1,side:Ve,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:F,t0:-1e9,life:1}}),d=new vi(.5,40).rotateX(-Math.PI/2),f=Array.from({length:6},()=>{let F={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new K}},O=new Ee(d,new ft({uniforms:F,vertexShader:wx,fragmentShader:bx,transparent:!0,depthWrite:!1,fog:!1}));return O.visible=!1,O.frustumCulled=!1,O.renderOrder=-1,e.add(O),{mesh:O,u:F,t0:-1e9,life:1,r:.5}}),u=new Bo(1,1),v={value:1},x=Array.from({length:8},()=>{let F={uAge:{value:0},uOpacity:{value:.2},uDay:v},O=new Ee(u,new ft({uniforms:F,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:yx,transparent:!0,depthWrite:!1,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:F,t0:-1e9,life:1.3,p:new K,size:.4}}),E=160,w=new Pe,M=new Float32Array(E*12),g=[];for(let F=0;F<E;F++){M.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],F*12);let O=F*4;g.push(O,O+1,O+2,O,O+2,O+3)}w.setAttribute("position",new ge(M,3)),w.setIndex(g),w.userData.dynamic=!0;let y=new ge(new Float32Array(E*12),3),b=new ge(new Float32Array(E*12),3),_=new ge(new Float32Array(E*4).fill(-1e9),1),p=new ge(new Float32Array(E*4),1);w.setAttribute("aP0",y),w.setAttribute("aV0",b),w.setAttribute("aT0",_),w.setAttribute("aSize",p);let z={uT:{value:0},uPx:h,uSea:{value:nr}},S=new Ee(w,new ft({uniforms:z,vertexShader:xx,fragmentShader:gx,transparent:!0,depthWrite:!1,side:Ve,fog:!1}));S.frustumCulled=!1,S.visible=!1,e.add(S);let k=0,T=-1;function H(F,O,U,ie=r){let de=k;k=(k+1)%E;for(let me=de*4;me<de*4+4;me++)y.setXYZ(me,F.x,F.y,F.z),b.setXYZ(me,O.x,O.y,O.z),_.setX(me,ie),p.setX(me,U);y.needsUpdate=b.needsUpdate=_.needsUpdate=p.needsUpdate=!0,T=Math.max(T,ie+1.7)}let P=null,R=0,C=[-1e9,-1e9,-1e9,-1e9];function L(F){P=F}let A=F=>F.reduce((O,U)=>r-U.t0>U.life?U:r-O.t0>r-U.t0?O:U,F[0]),B=new K,D=new K;function N(F,O,U,ie,de=0){let me=U?1+.6*de:.45,Q=U?.8:.5,se=A(c);se.t0=r,se.life=Q,se.mesh.position.set(F,nr-.01,O),se.mesh.visible=!0,se.u.uR0.value=U?.08:.04,se.u.uR1.value=U?.15*me:.08,se.u.uH.value=U?o(.29,.38)*me:o(.17,.24),se.u.uSeed.value=n();let ue=A(f);ue.t0=r+(U?.13:.07),ue.life=U?3.2:2,ue.r=U?.55*me:.3,ue.mesh.position.set(F,nr+.004,O),ue.u.uSeed.value=n(),ue.u.uC.value.set(F,nr,O);let ve=Math.round(U?o(22,34)*Math.min(me,1.4):o(8,12)),Se=se.u.uR1.value;for(let Me=0;Me<ve;Me++){let Re=o(0,Math.PI*2),He=o(55,80)*Math.PI/180,_e=U?o(1.5,3):o(1.1,2.2);B.set(F+Math.cos(Re)*Se*.8,nr+o(.02,.12),O+Math.sin(Re)*Se*.8),D.set(Math.cos(Re)*Math.cos(He)*_e+ie.x*.15,Math.sin(He)*_e,Math.sin(Re)*Math.cos(He)*_e+ie.z*.15),H(B,D,o(.015,.03),r+(U?.06:0)+o(0,.05))}if(U){let Me=A(x);Me.t0=r,Me.life=o(.7,1),Me.size=o(.35,.5)*me,Me.p.set(F,nr+o(.1,.2),O),Me.u.uOpacity.value=o(.03,.05)}if(P){let Me=R;R=(R+1)%4,P[Me].set(F,O,0,U?1:.6),C[Me]=r}}let q=new Mt,W=new Mt,Y=new ze,j=new K(0,1,0),$=new K(0,0,1),ne=new K,X=new K,oe=new K;function J(F,O,U=o(0,Math.PI*2)){let ie=i&&s.find(Ce=>!Ce.leap);if(!ie)return!1;let de=o(.5,.66),me=o(.4,.75),Q=.55*de,se=me+Q,ue=Math.sqrt(2*se/ya),ve=2*ue,Se=ya*ue,Me=o(1.7,2.6),Re=Me/ve,He=(Se-Math.sqrt(Se*Se-2*ya*Q))/ya,_e=n()<.55?o(.6,1):o(0,.3);return ie.leap={t0:r,L:de,dur:ve,vy:Se,vh:Re,dir:new K(Math.cos(U),0,Math.sin(U)),x0:F,z0:O,depth:Q,tOut:He,tIn:ve-He,roll:(n()<.5?-1:1)*(.15+.75*_e),slap:_e,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},ie.mesh.scale.setScalar(de),ie.mesh.visible=!0,!0}let ae=[];function ce(F){if(!i)return!1;let O=r,U=o(0,Math.PI*2),ie=null;for(let de of F){let me=de===ie;ie=de,me||(U=o(0,Math.PI*2)),ae.push({at:O,x:de.x+(me?o(-1.6,1.6):0),z:de.z+(me?o(-1.6,1.6):0),a:U+o(-.5,.5)}),O+=me?o(.25,1.1):o(.4,2.2)}return!0}function re(F,O,U){return U.set(F.x0+F.dir.x*F.vh*O,nr-F.depth+F.vy*O-.5*ya*O*O,F.z0+F.dir.z*F.vh*O)}function ee(F,O){let U=F.leap,ie=r-U.t0,de=F.u;if(ie>U.dur+.25){F.leap=null,F.mesh.visible=!1;return}re(U,ie,F.mesh.position);let me=Math.max(0,ie-.05);X.set(U.dir.x*U.vh,U.vy-ya*me,U.dir.z*U.vh),Y.lookAt(X,ne,j),q.setFromRotationMatrix(Y);let Q=Math.min(1,Math.max(0,(ie-U.tOut)/Math.max(U.tIn-U.tOut,.01)));q.multiply(W.setFromAxisAngle($,U.roll*(Q*Q*(3-2*Q)))),F.mesh.quaternion.copy(q);let se=ie-U.tOut,ue=ie<U.tOut?1:Math.exp(-Math.max(0,se)/.12);U.phase+=O*(ie<U.tOut?8:5)*6.2832,de.uPhase.value=U.phase,de.uAmp.value=.1*ue+.012,de.uFlex.value=U.kick*.5*(.15*I(.55,.95,Q)-.1*Math.exp(-Math.max(0,se)/.1)*(ie>U.tOut?1:0)),se>0&&se<.22&&n()<Math.min(1,O*50)&&(F.mesh.localToWorld(oe.set(0,0,-.42)),H(oe,X.clone().multiplyScalar(.5).add(D.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),U.crossed===0&&ie>=U.tOut&&(U.crossed=1,re(U,U.tOut,B),N(B.x,B.z,!1,X)),U.crossed===1&&ie>=U.tIn&&(U.crossed=2,re(U,U.tIn,B),N(B.x,B.z,!0,X,U.slap))}function I(F,O,U){let ie=Math.min(1,Math.max(0,(U-F)/(O-F)));return ie*ie*(3-2*ie)}function Z(F){r+=F;for(let O=ae.length-1;O>=0;O--)if(r>=ae[O].at){let U=ae.splice(O,1)[0];J(U.x,U.z,U.a)}for(let O of s)O.leap&&ee(O,F);for(let O of c){let U=(r-O.t0)/O.life;O.mesh.visible=U>=0&&U<=1,O.mesh.visible&&(O.u.uS.value=r-O.t0)}for(let O of f){let U=(r-O.t0)/O.life;O.mesh.visible=U>=0&&U<=1,O.mesh.visible&&(O.u.uAge.value=U,O.mesh.scale.setScalar(2*O.r*(.45+.55*(1-Math.pow(1-Math.min(1,U*3),2)))))}for(let O of x){let U=(r-O.t0)/O.life;O.mesh.visible=U>=0&&U<=1,O.mesh.visible&&(O.u.uAge.value=U,O.mesh.position.copy(O.p).y+=.12*U*O.life,O.mesh.quaternion.copy(t.quaternion),O.mesh.scale.setScalar(O.size*(.7+.6*U)))}if(S.visible=r<T,z.uT.value=r,S.visible&&(h.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),P)for(let O=0;O<4;O++){let U=r-C[O];U>4.5?P[O].w=0:P[O].z=U}}return{fish:a,fishes:s.map(F=>F.mesh),setBody:m,setRipples:L,setDay(F){v.value=F},start:J,school:ce,update:Z,splash:N,parts:{crowns:c,foams:f,mists:x,drops:S},get active(){return ae.length>0||s.some(F=>F.leap)},get ready(){return i}}}var{sin:wa,cos:is,PI:ba,min:Er,max:_r,hypot:Sx,abs:Ud}=Math,Hc=2*ba,Mx=(e,t,n)=>e+(t-e)*n,Ex=.4,_x=.02,zx=1.15,kx=new ze;var Ut=6,Sa=7,Id=[.9,1.02,1.08,1.04,.92,.66],Tx=.088,Gd={full:[0,3,1,4,0,2,5,Ut,Ut,Ut,Ut,Ut,Sa,Sa],light:[0,3,1,4,2,Ut,Ut,Ut,Sa,Sa]},Ax=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Rx=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Lx=(e,t)=>{let n=e.length-1,o=Er(n-1e-6,_r(0,t*n)),r=Math.floor(o),s=o-r,a=i=>e[_r(0,Er(n,i))];return[0,1].map(i=>{let m=a(r-1)[i],l=a(r)[i],h=a(r+1)[i],c=a(r+2)[i];return .5*(2*l+(h-m)*s+(2*m-5*l+4*h-c)*s*s+(3*l-m-3*h+c)*s*s*s)})};function Hx(e,t,n){let o=Lx(t?Rx:Ax,n),r=(i,m)=>_r(0,1-Ud(n-i)/m),s=_r(0,Er(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=s*(t?.022*is(n*Hc*11)+(e===2?0:.1*r(.5,.06)):.016*is(n*Hc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function Bx(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,i,m,l,h)=>(a.pos.push(...i),a.nor.push(...m),a.part.push(...l),a.ink.push(...h),a.pos.length/3-1);e.forEach((a,i)=>{let m=i*7%10/10,l=(c,d)=>c.forEach(([f,u,v,x,E],w)=>{let M=c[_r(0,w-1)],g=c[Er(c.length-1,w+1)],y=-(g[1]-M[1])/(Ud(g[0]-M[0])+1e-6);for(let b=0;b<d;b++){let _=b/d*Hc,p=Sx(1,y),z=o(t,[u*is(_),x+v*wa(_),f],[is(_)/p,wa(_)/p,y/p],[i,0,m,a],E);if(w){let S=z-d,k=z-b+(b+1)%d;t.index.push(S,k-d,z,k-d,k,z)}}}),h=(c,d,f)=>c.forEach((u,v)=>{let x=o(t,[u[0]-d,u[1],u[2]],[0,1,0],[i,0,m,a],f);o(t,[u[0]+d,u[1]+d,u[2]],[0,1,0],[i,0,m,a],f),v&&t.index.push(x-2,x-1,x,x-1,x+1,x)});if(a<6){let c=Tx*Id[a],d=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],f=d.map(v=>v*.42),u=Id[a];l([[-.03,3e-4,3e-4,0,f],[-.0285,.0026,.0024,0,f],[-.024,.0033,.003,0,f],[-.0205,.0024,.0024,0,f],[-.016,.0044,.0044,4e-4,d],[-.008,.0054,.0052,6e-4,d],[-.001,.004,.004,0,d],[.004,.0032,.0031,0,f],[.014,.0036,.0034,-4e-4,f],[.026,.0026,.0025,-.0012,f],[.035,4e-4,4e-4,-.002,f]].map(([v,x,E,w,M])=>[v*u,x*u,E*u,w*u,M]),8);for(let v of[-1,1]){h([[v*.0014,.002,-.0275],[v*.007,.006,-.0385],[v*.012,.0085,-.048]].map(x=>x.map(E=>E*u)),42e-5*u,[.1,.075,.055]),h([[v*.0118,.0084,-.0476],[v*.013,.009,-.05]].map(x=>x.map(E=>E*u)),.0011*u,[.16,.1,.05]);for(let x of[-.016,-.009,-.003])h([[v*.003,-.003,x],[v*.009,-.004,x-.003],[v*.012,-.013,x-.001]].map(E=>E.map(w=>w*u)),4e-4*u,[.08,.06,.045])}for(let v of[-1,1])for(let x of[1,0]){let w=[.34,.72,1],M=x?5e-4:-.0085,g=o(t,[v*.0028*u,.0016,M*u],[0,1,0],[i,v*(1+x),0,a],[0,0,0]),y=w.map(b=>Array.from({length:27},(_,p)=>{let[z,S]=Hx(a,x,p/26).map(T=>T*b),k=.055*wa(Er(1,z)*ba)+(x?0:.01);return o(t,[v*(.0028*u+z*c),.0016+k*c,M*u-S*c],[-v*.16*is(Er(1,z)*ba),1,0],[i,v*(1+x),b,a],[z,S,p/26])}));for(let b=0;b<26;b++){t.index.push(g,y[0][b],y[0][b+1]);for(let _ of[0,1])t.index.push(y[_][b],y[_+1][b],y[_][b+1],y[_][b+1],y[_+1][b],y[_+1][b+1])}}}else if(a===Ut){let c=[.016,.014,.013],d=[.62,.37,.03],f=[.72,.68,.58];l([[-.018,3e-4,3e-4,-.001,c],[-.0172,.0034,.0032,-.001,c],[-.0135,.0043,.0042,-6e-4,c],[-.0112,.004,.004,0,d],[-.0085,.0068,.0066,8e-4,d],[-.0062,.0077,.0075,.001,c],[-.001,.0076,.0074,8e-4,c],[.0015,.0066,.0064,4e-4,d],[.004,.008,.0076,2e-4,d],[.0058,.0085,.0081,0,c],[.011,.0084,.0079,-8e-4,c],[.0128,.0078,.0074,-.0012,f],[.0168,.0052,.005,-.0024,f],[.019,4e-4,4e-4,-.0032,f]],10);for(let u of[-1,1]){h([[u*.0012,.0016,-.0168],[u*.0036,.0052,-.0205],[u*.0052,.0034,-.0238]],45e-5,c),[-.008,-.004,.001].forEach((v,x)=>h([[u*.0045,-.004,v],[u*.0085,-.0075,v+.001+.002*x],[u*.0075,-.0125,v+.003+.003*x]],x===2?.0013:7e-4,x===2?[.42,.22,.02]:c));for(let v of[0,1])r(i,u,v,v?.0125:.0185,v?.0052:.0068,[u*.0052,.0062,v?-.001:-.004],a,.28)}}else{let c=[.1,.3,.06],d=[.02,.2,.52],f=[.012,.022,.03],u=[.03,.16,.12],v=[[-.033,4e-4,4e-4,0,u],[-.032,.0048,.0036,0,u],[-.0285,.0062,.0046,0,u],[-.025,.005,.004,0,u],[-.0238,.0022,.0022,0,f],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,f]];for(let x=0;x<=18;x++){let E=x/18;v.push([E*.078,Mx(.0032,.0021,E**.6)*(1+.22*_r(0,E-.8)*5),.0024,-.0016*wa(E*ba*.9)-.004*E*E,x%2?d:x%4?[.016,.11,.3]:f])}v.push([.08,3e-4,3e-4,-.004,f]),l(v,8);for(let x of[-1,1]){h([[x*.001,-.004,.078],[x*.0026,-.0042,.0865]],9e-4,f);for(let E of[0,1])r(i,x,E,.064,E?.0185:.015,[x*.003,.0062,E?-.005:-.015],a,E?-.1:.1)}}});function r(a,i,m,l,h,c,d,f){let u=d===Ut?7:12,v=-1;for(let x=0;x<=u;x++){let E=x/u,w=h*(d===Ut?wa(ba*(.08+.88*E))**.7:Er(1,.22+3.2*E)**.7*(1-_r(0,(E-.72)/.28)**2.2)**.5*(m?1-.25*E:.78+.22*E)),M=-f*l*E,g=[.38,-.62].map(y=>o(n,[c[0]+i*E*l,c[1]+.04*l*wa(E*ba),c[2]+M-y*w],[0,1,0],[a,i*(1+m),E,d],[E*l,y*w,y>0?0:1]));v>=0&&n.index.push(v,v+1,g[0],v+1,g[1],g[0]),v=g[0]}}let s=a=>{let i=new Pe;for(let[m,l,h]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])i.setAttribute(m,new Ge(h,l));return i.setIndex(a.index),i.boundingSphere=new xn(new K,1e4),i};return{solid:s(t),clear:s(n)}}var Dx=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Vd=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,Cx=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Px=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Vd}
${Cx}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Nx=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Vd}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function $d({scene:e,phone:t=!1}){let n=t?Gd.light:Gd.full,o=n.length,r=Array.from({length:o},()=>new ct),s=Array.from({length:o},()=>new ct),a={value:0},i={value:1},{solid:m,clear:l}=Bx(n),h={flyAt:{value:r},flyHow:{value:s},flyClock:a,flyAll:i},c=(y,b,_)=>{let p=new Ee(y,new ft({uniforms:h,vertexShader:Dx(o),fragmentShader:b,side:Ve,fog:!1,..._}));return p.frustumCulled=!1,p.visible=!1,p.matrixAutoUpdate=!1,e.add(p),p},d=c(m,Px,{}),f=c(l,Nx,{transparent:!0,depthWrite:!1});d.name="insects",f.name="insect_wings",f.renderOrder=3;let u=y=>n.flatMap((b,_)=>(y==="butterfly"?b<6:b===y)?[_]:[]);function v(y,b,_,p,z,S,k,T,H=1){r[y].set(b,_,p,z),s[y].set(S,k,T,H)}let x=new ze,E=new Wt,w=new xn,M=y=>(w.radius=Ex,w.center.set(y.x,y.y,y.z),E.intersectsSphere(w)?!0:(w.center.y=2*_x-y.y,E.intersectsSphere(w)));function g(y){let b=!1,_=!1;if(i.value>0){y.updateWorldMatrix(!0,!1);let p=x.copy(y.projectionMatrix).elements;for(let z of[0,5,8,9])p[z]/=zx;E.setFromProjectionMatrix(x.multiply(kx.copy(y.matrixWorld).invert()));for(let z=0;z<o&&!(b&&_);z++)s[z].w>0&&!(b&&n[z]<Ut)&&M(r[z])&&(b=!0,_||=n[z]>=Ut)}d.visible=b,f.visible=_}return{mesh:d,wings:f,roll:n,of:u,pose:v,at:r,how:s,clock:a,all:i,held:!1,away:y=>{s[y].w=0},look:g,show(){let y=i.value>0;d.visible=y&&s.some(b=>b.w>0),f.visible=y&&n.some((b,_)=>b>=Ut&&s[_].w>0)}}}var{sin:ho,cos:rr,PI:Dc,min:Wx,max:Ox,abs:Cc,hypot:jd,sqrt:Xd}=Math,Ma=2*Dc,Fx=(e,t,n)=>e+(t-e)*n,Oi=[36,52],Zo=.02,Pc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],qx=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Ix=(e,t)=>{let n=e-Ze.centre[0],o=t-Ze.centre[1];return Cc(n*Ze.axis[0]+o*Ze.axis[1])<5.5&&Cc(o*Ze.axis[0]-n*Ze.axis[1])<2.4},Kd=[-.72,-.17];function Yd(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of Pc){let s=[];for(let a=0;a<9e3&&s.length<r.pads;a++){let i=n()*Ma,m=r.r*Xd(n()),l=r.at[0]+rr(i)*m*1.25,h=r.at[1]+ho(i)*m,c=n()*Ma,d=n(),f=e(l,h);if(f==null||f<Kd[0]||f>Kd[1]||qx.some(([v,x,E])=>jd(l-v,h-x)<E)||Ix(l,h))continue;let u=.085+.085*d**1.3;s.some(v=>jd(v[0]-l,v[2]-h)<.98*(v[3]+u))||s.push([l,f,h,u,c,d])}o.push(...s)}return{pads:o}}function Zd(e,{level:t,time:n},o=!1){let r=Yd(e).pads,s=[],a=[],i=[],m=[],l=o?16:22,h=(v,x,E)=>(s.push(...v),a.push(x[0],x[1]),i.push(...E),s.length/3-1);for(let[v,,x,E,w,M]of r){let g=M>.82?.02:.004,y=[0,.5,.86,1],b=s.length/3;y.forEach((_,p)=>{for(let z=0;z<=l;z++){let S=w+.2+(Ma-.4)*z/l,k=1+.03*ho(S*5+M*30)+.02*ho(S*9),T=E*_*(p?k:0),H=p?1:0;h([v+rr(S)*T*H,Zo+.007+g*_**4*(1+.5*ho(S*3+M*9))+.0025*_*_*ho(S*4+M*20),x+ho(S)*T*H],[v,x],[M*.9,(S-w)/Ma,_])}});for(let _=0;_<y.length-1;_++)for(let p=0;p<l;p++){let z=b+_*(l+1)+p;_&&m.push(z,z+1,z+l+1),m.push(z+1,z+l+2,z+l+1)}}let c=r.filter((v,x)=>x%4===1&&v[5]<.8);c.forEach(([v,,x,E,w,M],g)=>{let y=w+3,b=v+rr(y)*E*1.05,_=x+ho(y)*E*1.05,p=.07+.02*(M*7.3%1),z=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([k,T,H,P,R],C)=>{for(let L=0;L<k;L++){let A=w+(L+C*.37)/k*Ma,B=p*T,D=Fx(1.35,H,z),N=rr(A),q=ho(A),W=s.length/3;for(let Y=0;Y<=3;Y++)for(let j=-1;j<=1;j++){let $=Y/3,ne=P/.024*.3*p*ho(Dc*Wx(1,.12+$*.8))**.8*(Y===3?.1:1)*j,X=B*ho(D)*$+B*.22*$*$-B*.16*(1-Cc(j))*ho(Dc*$);h([b+N*(B*rr(D)*$+.006)-q*ne,Zo+.012+.004*C+X,_+q*(B*rr(D)*$+.006)+N*ne],[v,x],[R+M*.9,j,$])}for(let Y=0;Y<3;Y++)for(let j=0;j<2;j++){let $=W+Y*3+j;m.push($,$+1,$+3,$+1,$+4,$+3)}}}),z===1)for(let k=0;k<14;k++){let T=k*2.4,H=.004+.016*Xd(k/14),P=rr(T),R=ho(T),C=Zo+.03+.014*(1-k/20),L=s.length/3;h([b+P*H*.5-R*.002,Zo+.018,_+R*H*.5+P*.002],[v,x],[3,0,0]),h([b+P*H*.5+R*.002,Zo+.018,_+R*H*.5-P*.002],[v,x],[3,0,0]),h([b+P*H*1.3,C,_+R*H*1.3],[v,x],[3,0,1]),m.push(L,L+1,L+2)}});let d=new Pe;d.setAttribute("position",new Ge(s,3)),d.setAttribute("floats",new Ge(a,2)),d.setAttribute("made",new Ge(i,3)),d.setIndex(m),d.computeVertexNormals();{let v=d.attributes.normal;for(let x=0;x<v.count;x++)v.getY(x)<0&&v.setXYZ(x,-v.getX(x),-v.getY(x),-v.getZ(x))}let f=new lt({side:Ve});f.name="water_lilies",f.customProgramCacheKey=()=>"water-lilies",f.onBeforeCompile=v=>{Object.assign(v.uniforms,{lilyLevel:t,lilyTime:n}),v.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+v.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Zo.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Zo-.05).toFixed(3)}, floats.y), smoothstep(${Oi[0].toFixed(1)}, ${Oi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),v.fragmentShader=`varying vec3 vLily;
`+v.fragmentShader.replace("#include <color_fragment>",Gx)};let u=new Ee(d,f);return u.name="water_lilies",u.userData.pads=r.length,u.userData.flowers=c.length,d.computeBoundingSphere(),u}var Bc={toward:[-.866,-.5],run:1.02};function Qd(e,{level:t},n=!1){let o=n?9:14,r=[],s=[],a=[];for(let[h,,c,d,f]of Yd(e).pads){let u=Ox(.03,Zo-e(h,c)),v=u*Bc.run;for(let[x,E,w,M,g,y]of[[-.012,-.008,1.02,1.2,0,.34],[Bc.toward[0]*v,Bc.toward[1]*v,.84,1.1+.35*u,u/1.33,.52*Math.exp(-u*.9)]]){let b=r.length/3,_=h+x,p=c+E,z=(S,k,T)=>{r.push(_+rr(k)*d*S,Zo+.0035,p+ho(k)*d*S),s.push(g,T)};z(0,0,y);for(let[S,k]of[[w*.82,y],[w*M,0]])for(let T=0;T<o;T++)z(S,f+T/o*Ma,k);for(let S=0;S<o;S++){let k=b+1+S,T=b+1+(S+1)%o;a.push(b,T,k,k,T,k+o,T,T+o,k+o)}}}let i=new Pe;i.setAttribute("position",new Ge(r,3)),i.setAttribute("shade",new Ge(s,2)),i.setIndex(a),i.computeBoundingSphere();let m=new ft({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ve,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Zo.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Oi[0]*.7).toFixed(1)}, ${Oi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),l=new Ee(i,m);return l.name="lily_shade",l.renderOrder=2,l}var Gx=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;function Nc(e,t,n,o,r){let s=t*n-e*o,a=e*n+t*o-r,i=.5+.5*Math.sin(.4*a+1.35*Math.sin(.19*s+.6*Math.sin(.05*a))+.8*Math.sin(.083*s-.021*r+1.7));return i*i*(1.5-.5*i)}function Wc(e,t,n,o,r,s){let a=Nc(t,n,o,r,s*1.7),i=.5+1.15*a,m=.95*a-.12,l=i*Math.sin(m),h=i*Math.cos(m),c=e[0],d=e[1];return e[0]=c*h-d*l,e[1]=c*l+d*h,e}var cs=.02,Ea={c:new K(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Jd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Ht=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function Ux(e,t={},{side:n=Ve,blending:o=K1}={}){return new ft({uniforms:{uColor:{value:new We},uColor2:{value:new We},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function em({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:s=null,seed:a=Math.random()*1e9|0}){let i=Jd(a),m=(G,V)=>G+(V-G)*i(),l=0,h=new K,c=new K;function d(G,V,te=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let fe=Math.atan2(h.x,h.z)+(i()-.5)*te,pe=m(G,V);return new K(t.position.x+Math.sin(fe)*pe,0,t.position.z+Math.cos(fe)*pe)}let f=$d({scene:e,phone:r}),u=f.of("butterfly").map(G=>({id:G,ph:i()*10,pos:new K,vel:new K,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1,beat:i()*6.28,pace:[26,21,23,21,25,31][f.roll[G]],lift:0,nod:0,bank:0,up:0,glide:0,calm:m(1,4),kick:0,next:0,sink:0})),v={x:0,z:0,c:0};function x(G,V){let te=s?.();return v.c=te?Nc(G,V,te.x,te.y,te.z):0,v.x=te?te.x*(.08+.42*v.c):0,v.z=te?te.y*(.08+.42*v.c):0,v}function E(G,V,te){let fe=f.roll[G.id],pe=fe===1||fe>1&&fe<5;G.calm-=V,pe&&G.calm<0&&te<.6&&(G.glide=m(.3,.8),G.calm=m(1.6,5)+G.glide),G.glide=Math.max(0,G.glide-V),G.glide||(G.beat+=V*G.pace*(.82+.45*te+.1*Math.sin(l*1.3+G.ph)));let be=Math.sin(G.beat+.55*Math.sin(G.beat)),Be=G.glide>0,Ie=Be?.34+.05*Math.sin(l*9+G.ph)+.1*v.c:.6+.7*be;return G.open+=(Ie-G.open)*(Be?Math.min(1,V*14):Math.min(1,V*60)),G.sink+=((Be?1:0)-G.sink)*Math.min(1,V*5),G.lift=Be?0:-.013*Math.sin(G.beat+.55*Math.sin(G.beat)-.5),G.nod=Be?-.05:.09*Math.cos(G.beat),be}let w=[],M={x0:-14,x1:38,z0:-20,z1:18},g=()=>!1;function y(G,V,te){for(let fe=0;fe<30;fe++){let pe=G?new K(G.x+m(-te,te),0,G.z+m(-te,te)):new K(m(M.x0,M.x1),0,m(M.z0,M.z1));if(!(G&&Math.hypot(pe.x-G.x,pe.z-G.z)<V)&&n(pe.x,pe.z)>.25&&!g(pe.x,pe.z))return pe}return null}let b=!1,_=!1,p=m(15,35);function z(G){let V=u[0],te=G?new K(G.x,0,G.z):y(d(5,8,.3),0,1.5);return te?(V.pos.set(te.x,n(te.x,te.z)+V.h,te.z),V.goal=y(te,1,3),_=!0,!0):!1}let S=(G,V)=>(G[0]-V[0])**2+(G[1]-V[1])**2+(G[2]-V[2])**2;function k(G,V){let te=V?[V]:w.filter(fe=>fe[3]>1&&(fe[0]-G.pos.x)**2+(fe[2]-G.pos.z)**2<49&&!u.some(pe=>pe!==G&&pe.perch&&S(pe.perch,fe)<.06));return te.length?(G.perch=V||te[Math.floor(i()*te.length)],G.sat=0,G.stay=m(9,26),!0):!1}let T=[0,1,0],H={lean:0,pitch:0};function P([G,V,te],fe){let pe=Math.cos(fe),be=Math.sin(fe);return H.lean=-Math.asin(Math.max(-1,Math.min(1,pe*G-be*te))),H.pitch=Math.atan2(be*G+pe*te,V),H}function R(G,V,te,fe){let pe=G.perch,be=pe[4]?.n||T,Be=pe[0]+.013*be[0],Ie=pe[1]+.013*be[1],vt=pe[2]+.013*be[2],Rt=c.set(Be-G.pos.x,0,vt-G.pos.z),dt=Rt.length(),xt=0,uo=0,Ho=0;if(x(G.pos.x,G.pos.z),G.sat){G.sat+=V,G.pos.lerp(c.set(Be,Ie,vt),Math.min(1,V*5)),Ho=1,G.sat>G.shift&&(G.turn=G.yaw+m(-1.1,1.1),G.shift=G.sat+m(2.5,7)),C(G,G.turn??G.yaw,V*1.6);let Qt=.16+1.3*Ht(-.1,.75,Math.sin(te*.55)+.35*Math.sin(te*1.9))*(1-.75*Ht(.55,.95,v.c));G.open+=(Qt-G.open)*Math.min(1,V*3.2),(G.sat>G.stay||t.position.distanceToSquared(G.pos)<.12)&&(G.perch=null,G.rest=0,G.goal=y(G.pos,2,6)||y()||G.goal,G.vel.set(0,0,.6),G.lift=G.nod=0,G.beat=1.2,G.up=.9)}else{let Qt=Math.min(1.1,.22+dt*.9),Ya=Math.atan2(Rt.z,Rt.x)+Math.min(1,dt)*(.8*Math.sin(te*.9)+.5*Math.sin(te*2.3));G.vel.lerp(c.set(Math.cos(Ya)*Qt,0,Math.sin(Ya)*Qt),Math.min(1,V*4)),dt<.25?(G.pos.x+=(Be-G.pos.x)*Math.min(1,V*3.5),G.pos.z+=(vt-G.pos.z)*Math.min(1,V*3.5)):(G.pos.addScaledVector(G.vel,V),G.pos.x+=.5*v.x*V,G.pos.z+=.5*v.z*V);let li=Ie+Math.min(.7,dt*.6)+.06*Math.sin(te*3.1)*Math.min(1,dt);G.pos.y+=(li-G.pos.y)*Math.min(1,V*3),G.vel.lengthSq()>1e-4&&dt>.12&&C(G,Math.atan2(-G.vel.x,-G.vel.z),V*7),G.glide=0,G.calm=Math.max(G.calm,.5),E(G,V,.5);let wr=Math.min(1,dt*6);xt=G.lift*wr,uo=G.nod*wr+.22*(1-wr),Ho=1-Ht(.02,.25,dt+Math.abs(Ie-G.pos.y)),dt<.02&&Math.abs(Ie-G.pos.y)<.02&&(G.sat=.001,G.turn=G.yaw,G.shift=m(2,5))}let vn=Ht(.12,0,Math.hypot(Be-G.pos.x,vt-G.pos.z)+Math.abs(Ie-G.pos.y)),yr=P(be,G.yaw);f.sit?.(G.id,G.perch&&pe[4]?.root?pe[4]:null,Ho),f.pose(G.id,G.pos.x,G.pos.y+xt,G.pos.z,G.yaw,vn*yr.lean+.03*Math.sin(te*1.3),vn*yr.pitch+(1-vn)*(.1+uo),G.open,fe)}let C=(G,V,te)=>{G.yaw+=Math.atan2(Math.sin(V-G.yaw),Math.cos(V-G.yaw))*Math.min(1,te)},L=f.of(Ut).map(G=>({id:G,from:null,to:null,t0:0,fly:1,hold:1,ph:i()*9,yaw:0})),A=14,B=4,D=G=>S([t.position.x,t.position.y,t.position.z],G),N=()=>w[Math.floor(i()*w.length)];function q(G){let V=G.to||N(),te=null;if(!G.to||D(V)>A*A)for(let fe=0;fe<40;fe++){let pe=N(),be=D(pe);if(be>B*B&&be<A*A){V=pe;break}}for(let fe=0;fe<60;fe++){let pe=N(),be=S(pe,V);be>.004&&be<9&&!L.some(Be=>Be.to===pe)&&(!te||be<S(te,V)&&i()<.85)&&(te=pe)}G.from=V,G.to=te||V,G.t0=l,G.fly=.7+Math.sqrt(S(G.from,G.to))/.85,G.hold=m(1.2,5)}function W(G){if(!w.length||o&&!Y){for(let V of L)f.away(V.id);return}for(let V of L){let te=V.to&&l-V.t0>V.fly&&(t.position.x-V.to[0])**2+(t.position.y-V.to[1])**2+(t.position.z-V.to[2])**2<.16;(!V.to||te||l-V.t0>V.fly+V.hold)&&q(V);let fe=V.from,pe=V.to,be=Math.min(1,(l-V.t0)/V.fly),Be=Ht(0,.86,be),Ie=Ht(0,.22,be)*(1-Ht(.8,1,be)),vt=l*1.7+V.ph,Rt=pe[0]-fe[0],dt=pe[2]-fe[2],xt=be>=1,uo=Math.max(0,l-V.t0-V.fly),Ho=fe[4]?.n||T,vn=pe[4]?.n||T;!xt&&be>.04&&be<.8&&Rt*Rt+dt*dt>1e-4&&C(V,Math.atan2(-Rt,-dt)+.35*Math.sin(vt*2.1),G*7);let yr=xt?1.1*Math.sin(uo*.9+V.ph)*Ht(0,1.2,uo):0,Qt=xt?1:Ht(.86,1,be),Ya=P(xt||Qt?vn:Ho,V.yaw+yr),li=xt?1:Math.max(Qt,1-Ht(0,.1,be)),wr=[0,1,2].map(hc=>Ho[hc]+(vn[hc]-Ho[hc])*Be),pc=.0115+.1*Ie;x(V.to[0],V.to[2]);let U1=Ie*.05,j3=fe[0]+Rt*Be+wr[0]*pc+U1*Math.sin(vt*3.1)+Ie*.1*v.x*v.c,K3=fe[1]+(pe[1]-fe[1])*Be+wr[1]*pc+Ie*(.03+.035*Math.sin(vt*2.3)),X3=fe[2]+dt*Be+wr[2]*pc+U1*Math.cos(vt*2.7)+Ie*.1*v.z*v.c,V1=be<.5?fe:pe;f.sit?.(V.id,V1[4]?.root?V1[4]:null,be<.5?1-Ht(0,.22,be):Ht(.75,1,be)),f.pose(V.id,j3,K3,X3,V.yaw+yr,li*Ya.lean+Ie*.16*Math.sin(vt*3.1+.8),li*Ya.pitch+(xt?.2+.1*Math.sin(uo*5.2)*Ht(-.2,.5,Math.sin(uo*1.3)):-.12*Ie),xt?Ht(.22,0,uo):1)}}let Y=!1,j=new K;function $(G){if(b||(b=!0,u.forEach(V=>{let te=y();te&&(V.pos.set(te.x,n(te.x,te.z)+.85,te.z),V.goal=y(te,2,8))})),o&&!_){u.forEach(V=>f.away(V.id));return}if(!o&&l>=p){let V=u[Math.floor(i()*u.length)],te=y(d(4,9,.5),0,1.5);te&&(V.goal=te),p=l+m(30,70)}u.forEach((V,te)=>{if(!V.goal)return;let fe=l+V.ph,pe=V.perch,be=!o||V===u[0]||V.stay>1e5?1:0;if(pe){R(V,G,fe,be);return}x(V.pos.x,V.pos.z),f.sit?.(V.id,null);let Be=c.set(V.goal.x-V.pos.x,0,V.goal.z-V.pos.z),Ie=Be.length();if(Ie<.6&&(V.rest+=G,V.rest>m(.5,3))){if(w.length&&i()<.3&&k(V))return;V.goal=i()<.75?y(V.pos,2,7)||V.goal:y()||V.goal,V.rest=0}(V.next-=G)<0&&(V.next=m(.25,1.3),V.kick=m(-1,1),V.up=m(-.1,.28));let vt=Math.atan2(Be.z,Be.x)+.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+te)+V.kick,Rt=(Ie<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));if(V.vel.lerp(j.set(Math.cos(vt)*Rt+v.x,0,Math.sin(vt)*Rt+v.z),Math.min(1,G*3.6)),g(V.pos.x,V.pos.z)){let Qt=y();Qt&&(V.pos.set(Qt.x,n(Qt.x,Qt.z)+V.h,Qt.z),V.goal=y(Qt,2,8)||Qt)}else g(V.pos.x+V.vel.x*G,V.pos.z+V.vel.z*G)?(V.vel.multiplyScalar(-.6),V.goal=y(V.pos,2,7)||y()||V.goal):V.pos.addScaledVector(V.vel,G);g(V.goal.x,V.goal.z)&&(V.goal=y(V.pos,2,7)||y()||V.goal);let dt=n(V.pos.x,V.pos.z);!(dt>.1)&&V.goal&&(V.goal=y(V.pos,0,4)||y());let uo=Math.max(dt,.02)+V.h+.26*Math.sin(fe*.8+te)+(V.up||0)-.22*V.sink,Ho=uo-V.pos.y;E(V,G,Ht(-.15,.45,Ho)),V.pos.y+=Ho*Math.min(1,G*(V.glide?1.6:3.4));let vn=V.yaw;V.vel.lengthSq()>.001&&C(V,Math.atan2(-(V.vel.x-v.x),-(V.vel.z-v.z)),G*9);let yr=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(V.yaw-vn),Math.cos(V.yaw-vn))/Math.max(G,.004)*.16));V.bank=(V.bank||0)+(yr-(V.bank||0))*Math.min(1,G*7),f.pose(V.id,V.pos.x,V.pos.y+V.lift,V.pos.z,V.yaw,V.bank+.06*Math.sin(fe*1.7),.12+V.nod+.25*Math.max(-.4,Math.min(.6,Ho)),V.open,be)})}let ne=f.of(Sa).map(G=>({id:G,pos:new K,yaw:0,from:new K,to:new K,t0:0,hold:0})),X=null,oe=m(8,18);function J(){t.getWorldDirection(h);let G=Pc.filter(({at:[V,te]})=>{let fe=V-t.position.x,pe=te-t.position.z,be=Math.hypot(fe,pe);return be>2&&be<24&&(fe*h.x+pe*h.z)/be>.3});if(G.length){let{at:[V,te]}=G[Math.floor(i()*G.length)];return new K(V,cs,te)}for(let V=0;V<24;V++){let te=d(3,16,1.1),fe=n(te.x,te.z);if(fe>-.25&&fe<.18)return te.y=Math.max(fe,cs),te}return null}function ae(G){let V=G||J();if(!V)return!1;let te=i()<.6?1:2;return X={t0:l,dur:m(26,48),c:V,n:te},ne.forEach((fe,pe)=>{let be=m(0,6.283);fe.to.set(V.x+m(-1,1),V.y+m(.9,1.4),V.z+m(-1,1)),fe.from.set(fe.to.x+7*Math.cos(be),fe.to.y+1.2,fe.to.z+7*Math.sin(be)),fe.t0=l,fe.dur=1.3,fe.hold=m(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,pe>=te&&f.away(fe.id)}),!0}let ce=0;function re(){let G=Math.min(.1,Math.max(0,l-ce));if(ce=l,!X){!o&&l>=oe&&!ae()&&(oe=l+10);return}let V=l-X.t0;if(V>X.dur){X=null,ne.forEach(te=>f.away(te.id)),oe=l+m(14,40);return}ne.forEach((te,fe)=>{if(fe>=X.n)return;let pe=(l-te.t0)/te.dur;if(pe>=1&&l-te.t0>te.dur+te.hold){te.from.copy(te.pos);let xt=X.c;te.to.set(xt.x+m(-2.2,2.2),0,xt.z+m(-2.2,2.2)),te.to.y=Math.max(n(te.to.x,te.to.z),cs)+m(.85,1.5),V>X.dur-2&&(te.to.y+=6),te.t0=l,te.dur=.24+.1*te.to.distanceTo(te.from),te.hold=i()<.3?m(.12,.4):m(.7,2.6),te.look=m(-1.1,1.1)}let be=1-Math.pow(1-Math.min(1,pe),2.4),Be=Ht(1,1.6,pe);te.pos.lerpVectors(te.from,te.to,be),x(te.pos.x,te.pos.z);let Ie=l*(1.3+.23*fe)+fe*2.1;te.pos.x+=Be*(.1*v.x+.05*Math.sin(Ie)),te.pos.z+=Be*(.1*v.z+.05*Math.sin(Ie*.81+1)),te.pos.y+=Be*(.035*Math.sin(Ie*1.37)+.008*Math.sin(l*11+fe));let vt=te.to.x-te.from.x,Rt=te.to.z-te.from.z;if(vt*vt+Rt*Rt>1e-6){let xt=Math.atan2(-vt,-Rt)+(pe>1.35?te.look:0);te.yaw+=Math.atan2(Math.sin(xt-te.yaw),Math.cos(xt-te.yaw))*(1-Math.exp(-G*(pe>1?5:14)))}let dt=pe>0&&pe<1.2?Math.sin(pe/1.2*6.283):0;f.pose(te.id,te.pos.x,te.pos.y,te.pos.z,te.yaw,.12*Math.sin(l*2.1+fe)*Be,-.3*dt,1,Math.max(0,Math.min(1,V/.25,(X.dur-V)/.8)))})}let ee=qd({scene:e,camera:t,rand:i}),I=m(4,7),Z=new Wt,F=new ze,O=new K(10,cs+.4,0),U=(G,V)=>{let te=n(G,V);return te===0||te<-.2},ie=[0,1,2,3,4,5,6,7].map(G=>[7*Math.cos(G*Math.PI/4),7*Math.sin(G*Math.PI/4)]),de=[10.75,15.08],me=G=>U(G.x,G.z)&&Math.hypot(G.x-de[0],G.z-de[1])>20&&ie.every(([V,te])=>n(G.x+V,G.z+te)<.05),Q=G=>[0,1,2,3,4,5,6,7].some(V=>{let te=V*Math.PI/4;return[11,16,21].some(fe=>n(G.x+Math.cos(te)*fe,G.z+Math.sin(te)*fe)>.05)});function se(){for(let G=0;G<80;G++){let V=new K(m(-40,62),cs+.4,m(-38,48)),te=V.distanceTo(t.position);if(Z.containsPoint(V)&&te>8&&te<O.distanceTo(t.position)+4&&me(V)&&Q(V))return V}for(let G=0;G<24;G++){let V=d(12,40,.8);if(me(V))return V}return null}function ue(G){t.updateMatrixWorld(),F.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Z.setFromProjectionMatrix(F);let V=G||se();if(!V)return!1;let te=i()<.35?1:i()<.55?2:3,fe=[V];for(let pe=1;pe<te;pe++)fe.push(i()<.45?fe[pe-1]:se()||fe[pe-1]);return ee.school(fe)}let ve=!1;function Se(G){if(ve=G,G)for(let V of[...ee.fishes,...Object.values(ee.parts).flat().map(te=>te.mesh)])V&&(V.visible=!1)}function Me(G){ve||(ee.update(G),!ee.active&&!o&&l>=I&&(I=l+(ue()?m(12,22):2)))}let Re=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,He=Array.from({length:5},()=>{let G=Ux(Re),V=new Ee(new Bo(.13,.21),G);return V.visible=!1,e.add(V),{l:V,m:G,st:null}}),_e=m(60,180);function Ce(G){let V=He.find(be=>!be.st);if(!V)return;let te=m(0,Math.PI*2),fe=Ea.r*Math.sqrt(i()),pe=G||new K(Ea.c.x+Math.cos(te)*fe,m(Ea.y0,Ea.y1),Ea.c.z+Math.sin(te)*fe);V.st={t0:l,p0:pe.clone(),fall:m(.55,.85),sway:m(.25,.5),per:m(1.3,2.2),ph:m(0,6),a:m(0,6.283),turn:m(-1.1,1.1),tilt:m(.7,1.15),drift:new Te(m(-.1,.12),m(-.12,.12)),gone:new Te,landed:-1,lie:new Mt},V.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),V.l.visible=!0,V.l.position.copy(pe)}let mt=0,rt=new K,St=new K(0,1,0),ao=new Mt,Zt=new Mt().setFromAxisAngle(new K(1,0,0),-Math.PI/2);function fo(){let G=Math.min(.1,Math.max(0,l-mt));mt=l,!o&&l>=_e&&(t.position.distanceTo(Ea.c)<70&&Ce(),_e=l+m(120,300)),He.forEach(V=>{let te=V.st;if(!te)return;let fe=l-te.t0;if(te.landed<0){let pe=te.p0.y-te.fall*fe;x(V.l.position.x,V.l.position.z),te.gone.x+=(te.drift.x+1.5*v.x)*G,te.gone.y+=(te.drift.y+1.5*v.z)*G;let be=fe*6.283/te.per+te.ph,Be=Math.sin(be),Ie=Ht(0,.8,fe),vt=Math.cos(te.a+.25*fe*te.turn),Rt=Math.sin(te.a+.25*fe*te.turn),dt=te.p0.x+te.gone.x+te.sway*Ie*Be*vt,xt=te.p0.z+te.gone.y+te.sway*Ie*Be*Rt,uo=n(dt,xt)+.03;pe+=.45*te.sway*Ie*Be*Be,V.l.position.set(dt,Math.max(pe,uo),xt),V.l.quaternion.setFromAxisAngle(rt.set(-Rt,0,vt),te.tilt*Ie*(Be+.18*Math.sin(be*2.7))).multiply(ao.setFromAxisAngle(St,te.ph+te.turn*fe+.5*Be)).multiply(Zt),pe<=uo&&(te.landed=l,te.lie.setFromAxisAngle(rt,m(-.25,.25)).multiply(ao).multiply(Zt))}else{let pe=(l-te.landed)/6;V.l.quaternion.slerp(te.lie,1-Math.exp(-G*9)),V.m.uniforms.uAlpha.value=1-Ht(.5,1,pe),pe>1&&(V.st=null,V.l.visible=!1,V.m.uniforms.uAlpha.value=1)}})}let Nt=null,gr=null,pn=null,$o=!1,hn=!1,$n=!1,jo=m(6,12),jn={get flying(){return $o},get gulls(){return Nt},others:!1,day(G){Nt?.day(G)},lit(G){jn.by=G,Nt?.lit(G)},by:null},oi=()=>{gr||=Gt(()=>import("./island-gulls-WWRYAAOD.js"),"the gulls").then(({createIslandGulls:G})=>{Nt=G({scene:e,camera:t,phone:r,rand:i,...pn}),Nt.lit(jn.by)}).catch(G=>console.warn("the gulls did not load; none fly",G))};function Zr(){if(!(!pn||o&&!$n)){if(!Nt){(hn||l>jo-4)&&oi();return}!$o&&Nt.ready&&(hn||l>=jo&&!ve&&!jn.others)&&(hn=!1,$o=!0,Nt.start(l)),!Nt.update(l,jn.others)&&$o&&($o=!1,jo=l+m(25,50))}}for(let G of[f.mesh,f.wings])G.userData.soon=!0;function ni(G){ee.setRipples(G)}let Kn=null,ri=null,Xa=!1;function $e(){let G=t.position,V=(!o||Xa)&&!ve&&G.x>0&&G.x<42&&G.y<9&&Math.abs(G.z)<21;V&&Xn(),Kn?.update(l,V)}function Xn(){return ri||=Gt(()=>import("./seeds-ZIUALKT2.js"),"the seeds").then(({createSeeds:G,SEEDS:V})=>{let te=Jd(361),fe=[];for(let pe=0;pe<V[r?"light":"full"];pe++){let be=12+17*te(),Be=15*te()-8,Ie=n(be,Be);Ie>.2&&fe.push(be,Ie+.22,Be)}return fe.length?(Kn=G(fe,{wind:s,all:f.all}),Kn.points.visible=!1,e.add(Kn.points),Kn.points):null}).catch(G=>(console.warn("no seeds fly",G),null))}function ai(G){f.held||(f.clock.value=l%512,$(G),W(G),re(),f.show())}function si(G){o||(l+=G),$e(),ai(G),Me(o?0:G),fo(),Zr()}function ii(G,V){G==="seeds"?(Xa=!0,$e()):G==="butterflies"?z(V&&new K(...V)):G==="bees"?Y=!0:G==="settle"?u.forEach((te,fe)=>{let pe=w.filter(Be=>Be[3]>1);V&&pe.sort((Be,Ie)=>S(Be,V)-S(Ie,V));let be=pe.at((fe*5+3)%11);be&&(_=!0,te.goal=new K(be[0],be[1],be[2]),te.pos.set(be[0],be[1]+.012,be[2]),te.yaw=fe*2.1,k(te,be),te.sat=.001,te.stay=1e6,te.pos.y=be[1])}):G==="dragonflies"?ae(V&&new K(...V)):G==="fish"?ue(V&&new K(...V)):G==="leaf"?Ce(V&&new K(...V)):G==="flock"?(hn=$n=!0,Zr()):G==="gull"&&($n=!0,oi(),Nt?.visit.now(l))}function ci(G){l+=G,$e(),ai(G),Me(G),fo(),Zr()}return{update:si,show:ii,step:ci,sow:Xn,setRipples:ni,setQuiet:Se,overPost(G){pn=G},setKeepOut(G){g=G},setPerches(G){w=G},insects:f,get t(){return l},leap:ee,parts:{flies:u,darters:ne,bees:L,fish:ee.fish,leaves:He,flock:jn}}}var tm=`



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
`;function Fi(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function Vx(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),i=Math.min(o.N-2,Math.floor(s)),m=r-a,l=s-i,h=o.h[i*o.N+a],c=o.h[i*o.N+a+1],d=o.h[(i+1)*o.N+a],f=o.h[(i+1)*o.N+a+1];return(h+(c-h)*m)*(1-l)+(d+(f-d)*m)*l}function om(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,a]of Object.entries(n.offsets)){let i=e.getObjectByName(s);if(!i)throw Error("Missing grounded landmark: "+s);let m=new t.Vector3(0,a,0);if(i.parent){let l=i.parent.matrixWorld.clone().invert();m.applyMatrix3(new t.Matrix3().setFromMatrix4(l))}i.position.add(m)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let a=s.material.name==="WEB_island_mat",i=s.matrixWorld.clone().invert(),m=s.geometry.attributes.position;for(let l=0;l<m.count;l++){if(r.fromBufferAttribute(m,l).applyMatrix4(s.matrixWorld),a)r.y=Fi(r.y,n);else{let h=Vx(r.x,r.z,n);r.y+=Fi(h,n)-h}r.applyMatrix4(i),m.setXYZ(l,r.x,r.y,r.z)}m.needsUpdate=!0,a&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}var Oc={full:-.015,phone:-.05},nm=`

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
`,rm=`
vec3 crownTone(vec3 belly,float lit){

  vec3 c=mix(belly*mix(vec3(.36,.52,.80),vec3(1.),smoothstep(-.70,-.48,lit)),vec3(.092,.114,.027),smoothstep(-.38,-.24,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));
  return mix(c,vec3(.455,.440,.060),smoothstep(.38,.52,lit));
}
`;var ls=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},fs={from:.1,leaves:.78,light:.7,first:.18};var v6=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),am=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,sm=am+`
float leafUnder(vec3 at){
  float steep=smoothstep(${ls(fs.from)},${ls(fs.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,im=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,cm=am+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${ls(fs.from)},${ls(fs.light)},up)*in_;
  vec3 lit=mix(vec3(.020,.036,.010),vec3(.078,.122,.024),smoothstep(.16,.28,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${ls(fs.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var lm=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,$x=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,jx=(e,t)=>`{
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
`,Kx=e=>`{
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
`;function fm(e,{volume:t,sun:n,live:o,points:r,read:s,asked:a}){Object.assign(e.uniforms,{uOilSun:n,uOilLive:o,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(r?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+lm+$x+nm+sm+im+(r?a:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("#include <project_vertex>",()=>jx(r?Oc.phone:Oc.full,r)+`
#include <project_vertex>`),e.fragmentShader=(r?"":s)+lm+rm+cm+e.fragmentShader.replace("#include <opaque_fragment>",()=>Kx(r)+`
#include <opaque_fragment>`)}var eo=512,Xx={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},Yx=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],um=e=>e-eo*Math.round(e/eo);function Zx(e,t){let{ground:n,tones:o,knots:r,cracks:s,worn:a=0,bare:i}=Xx[t],m=756,l=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,h=(f,u)=>f+(u-f)*l(),c=(f,u)=>{let v=u;for(let[x,E,w]of r){let M=um(f-x)/(w*3.4),g=um(u-E);v+=Math.sign(g||1)*w*1.05*Math.exp(-M*M)*Math.exp(-Math.abs(g)/(w*1.7))}return v},d=(f,u,v)=>{for(let x of[-eo,0,eo])for(let E of[-eo,0,eo])if(!(f.every(([w,M])=>w+x<-20||M+E<-20)||f.every(([w])=>w+x>eo+20)||f.every(([,w])=>w+E>eo+20))){e.beginPath(),f.forEach(([w,M],g)=>e.lineTo(w+x,M+E-u(g)/2));for(let w=f.length-1;w>=0;w--)e.lineTo(f[w][0]+x,f[w][1]+E+u(w)/2*v);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,eo,eo);for(let[f,u,v,x,E,w]of Yx)for(let M=0;M<f;M++){let g=l()*eo,y=l()*eo,b=h(u,v),_=h(x,E),p=(l()-.5)*5,z=9;e.fillStyle=`rgba(${o[Math.floor(l()*o.length)]},${(w*h(.55,1)).toFixed(2)})`,d(Array.from({length:z+1},(S,k)=>{let T=g+(k/z-.5)*b;return[T,c(T,y+p*(k/z-.5))]}),S=>_*Math.sin(Math.PI*(.06+.88*S/z))**.6,1)}for(let f=0;f<a;f++){let u=l()*eo,v=l()*eo,x=h(40,120),E=h(3,14);for(let w=0;w<26;w++){let M=l()+l()-1,g=l()+l()-1,y=h(10,62)*(1-.5*Math.abs(g)),b=h(.5,1.7),_=u+M*x,p=v+g*E;e.fillStyle=`rgba(${i[Math.floor(l()*i.length)]},${h(.35,.8).toFixed(2)})`,d(Array.from({length:6},(z,S)=>[_+(S/5-.5)*y,p+(l()-.5)*.7]),z=>b*Math.sin(Math.PI*(.08+.84*z/5)),1)}}for(let[f,u,v]of r)for(let x=5;x>0;x--)e.fillStyle=x>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(f+x*.4,u,v*x*.22,v*x*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[f,u,v]of s){let x=0,E=26,w=Array.from({length:E+1},(g,y)=>{let b=f+(y/E-.5)*v;return l()<.34&&(x+=(l()-.5)*3.4),[b,c(b,u+x+(y/E-.5)*9)]}),M=w.map((g,y)=>Math.max(.35,Math.sin(Math.PI*y/E)*h(.8,2.5)));d(w,g=>M[g],1)}}var Fc={};function dm(e){if(Fc[e])return Fc[e];let t=document.createElement("canvas");t.width=t.height=eo,Zx(t.getContext("2d"),e);let n=Fc[e]=new yf(t);return n.name="painted "+e,n.wrapS=n.wrapT=J1,n.colorSpace=Ko,n}var qc={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Ic=new Map,Gc=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in qc);function mm(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in qc))return null;let r=qc[t],{rows:s,ids:a}=o,i=(m,l)=>s[a.getX(m)*20+r+l];return{count:a.count,getX:m=>i(m,0),getY:m=>i(m,1),getZ:m=>i(m,2)}}function pm(e,t,n){if(Ic.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),s=new Float32Array(1024*r*4);s.set(n);let a=new Zn(s,1024,r,ta,tf);a.magFilter=a.minFilter=Qr,a.needsUpdate=!0,Ic.set(t,{rows:n,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Uc=e=>e.userData.treeRows?Ic.get(e.userData.treeTable).uniforms:null;var Bt=[29.507,1.114,-3.097],hm=6.75,Vc=[.96,.94,.87],$c=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},Qx=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function vm(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([c,d])=>new Uint8Array(t,4+n+c,d),s={count:o.count,levels:[]};Qx.forEach(([c,d,,f],u)=>{let v=new Uint8Array(o.count*f);e.decodeVertexBuffer(v,o.count,f,r(o.streams[u])),s[c]=new d(v.buffer)});for(let c of o.levels){let d=new Uint8Array(c[2]*2);e.decodeIndexBuffer(d,c[2],2,r(c)),s.levels.push({index:new Uint16Array(d.buffer),error:c[3]})}let[a,i]=o.box,m=s.position,l=new Float32Array(o.count*3),h=new Float32Array(o.count);for(let c=0;c<o.count;c++){for(let d=0;d<3;d++)l[c*3+d]=a[d]+m[c*4+d]/65535*i[d];h[c]=m[c*4+3]/65535}return{...s,position:l,sky:h}}function xm(e,t,n){let o=new Pe,r=new Float32Array(t.count*2),s=new Uint8Array(t.count*4);for(let h=0;h<t.count;h++){let[c,d,f]=[t.position[h*3],t.position[h*3+1],t.position[h*3+2]],u=.095*(d-1.1)+.85*Math.max(0,d-5);r[h*2]=.62*(c-u)-.74*(f-.12*Math.max(0,d-5)),r[h*2+1]=.16*d;for(let v=0;v<3;v++)s[h*4+v]=Math.min(255,Math.round(Vc[v]*$c(d)*(.42+.62*t.sky[h])*255));s[h*4+3]=255}o.setAttribute("position",new ge(t.position,3)),o.setAttribute("normal",new ge(t.normal,4,!0)),o.setAttribute("uv",new ge(r,2)),o.setAttribute("color",new ge(s,4,!0)),o.setAttribute("_tree_id",new ge(new Float32Array(t.count),1));let[a,i,m]=t.levels.map(h=>new ge(h.index,1));o.setIndex(n?i:a),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let l=new Ee(o,e.material);return l.name="The foot of the tree",l.customDepthMaterial=e.customDepthMaterial,l.castShadow=l.receiveShadow=!0,Object.assign(l.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?i:a,far:m,on:"near"}}),l}var jc=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],Jx=[0,3,4,0,4,1,0,7,6,0,1,7],e5=[0,3,1,0,1,6],t5=.72,_a=[jc,Jx,e5],kn=jc.length,gm=kn/3;function ym(e,t){let n=0,o=e.length*gm;for(;n<o;){let r=n+o>>1;e[r/gm|0]>t?o=r:n=r+1}return n*3}function wm(e,t,n){let o=e.index.array,r=o.length/kn;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),a=new Float32Array(r);for(let u=0;u<r;u++){let v=u*kn,x=o[v];for(let w=1;w<kn;w++)if(o[v+w]!==x+jc[w])return null;let E=Math.min(4095,Math.max(0,t(x)*4096|0));s[u]=E<<16|u}s.sort();for(let u=0;u<r;u++)a[u]=t(o[(s[u]&65535)*kn]);let i=ym(a,n),m=i/kn,l=[],h=0,c=Math.ceil(m*t5),d=u=>u===2?c:m;_a.forEach((u,v)=>{l.push(h),h+=d(v)*u.length});let f=new o.constructor(h);for(let u=0;u<m;u++){let v=o[(s[u]&65535)*kn];_a.forEach((x,E)=>{if(u<d(E))for(let w=0;w<x.length;w++)f[l[E]+u*x.length+w]=v+x[w]})}return e.setIndex(new e.index.constructor(f,1)),{split:i,seeds:a,at:l,lasts:c}}function Kc(e,{split:t,seeds:n,at:o,lasts:r},s,a,i){let m=ym(n,s)/kn,l=i?2:Math.min(2,Math.floor(a)),h=_a[l].length,c=l<2&&m*kn===t?Math.floor(m*(a-l)):0;l===2?e.setDrawRange(o[2],Math.min(m,r)*h):e.setDrawRange(o[l]+c*h,(m-c)*h+(c?Math.min(c,l===1?r:c)*_a[l+1].length:0))}var{sin:zr,cos:Ii,min:Gi,max:za,abs:Zc,hypot:Ui,PI:bm,exp:o5,log:L6,floor:Sm,round:us}=Math,Vi=(e,t=0,n=1)=>Gi(n,za(t,e)),Tn=(e,t,n)=>e+(t-e)*n,Xc=1/2048,Yc=[[7,9],[6,8],[6,8]],Mm=[.165,.285],n5=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ms=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ps=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],to=e=>{let t=Ui(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function _m(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),s=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(s,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let a=new Int16Array(r.buffer),i=new Uint16Array(s.buffer),m=[],l=0;for(let h=0;h<o.chains;h++){let c=[];for(let d=0;d<i[h*4];d++,l++)c.push([a[l*4]*Xc+Bt[0]+1.5,a[l*4+1]*Xc+Bt[1]+9,a[l*4+2]*Xc+Bt[2],.001*o5(a[l*4+3]/4096)]);m.push({P:c,row:i[h*4+1],leafy:i[h*4+2]>0,hand:i[h*4+2]-1,lobe:i[h*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:m}}var qi=to([.84,.242,.485]);function r5(e,t,n,o,r){let s=n5(o*7919+17),a=e.P,i=a.length,m=a[i-1],l=f=>{let u=Gi(f*(i-1),i-1.001),v=Sm(u);return[0,1,2].map(x=>Tn(a[v][x],a[v+1][x],u-v))},h=s()<.5?1:-1,c=to([(m[0]-t[0])/t[3]**2,(m[1]-t[1])/t[4]**2,(m[2]-t[2])/t[5]**2]),d=Tn(.82,1.18,s());for(let f=0;f<3;f++){let u=f>0,v=Yc[f][0]+Sm(s()*(Yc[f][1]-Yc[f][0]+1)),x=u?Tn(.16,.44,s())+.3*(f-1):.3,E=l(x),w=u?E:l(.7),M=u?m:l(1),g=to([0,1,2].map(P=>(w[P]-n[P])/n[3])),y=to([0,1,2].map(P=>g[P]*.7+c[P]*.7)),b=to([0,1,2].map(P=>y[P]+qi[P]*.22+(P===1?.42:0)+(s()-.5)*.5)),_=to([0,1,2].map(P=>M[P]-E[P])),p=[0,1,2].map(P=>_[P]*(u?.35:1)+y[P]*.25+(P===1?-.42:0)+(P===0?.16:0)),S=(P=>{let R=ps(P,b);return to(P.map((C,L)=>C-b[L]*R))})(p),k=ms(b,S),T=u?to(S.map((P,R)=>P*.55+k[R]*h*(f===1?.85:-.85))):S,H=ms(b,T);for(let P=0;P<v;P++){let R=P===v-1,C=P/(v-1),L=R?0:P%2?1:-1,A=u?(C-.5)*2.1:L*Tn(1.02,.52,C),B=u?E.map((ne,X)=>ne+T[X]*.035*s()):l(Tn(x,1,C)),D=(s()-.5)*.75,N=Ii(A+(s()-.5)*.26),q=zr(A+(s()-.5)*.26),W=to([0,1,2].map(ne=>T[ne]*N+H[ne]*q+b[ne]*(.04+.1*s())+(ne===1?-.16:0))),Y=[0,1,2].map(ne=>b[ne]-H[ne]*(L*.12+D)+(s()-.5)*.22),j=ps(Y,W),$=to(Y.map((ne,X)=>ne-W[X]*j));r({at:B,axis:W,normal:$,long:Tn(Mm[0],Mm[1],s())*d*(R?1.15:1-.16*Zc(C-.45)),wide:Tn(.28,.37,s()),seed:s(),bend:Tn(.15,.6,s()),fold:Tn(.06,.26,s()),out:y,mid:w})}}}var Em=to([qi[0],qi[1]+.75,qi[2]]),a5=(e,t)=>{let n=9;for(let o of t)n=Gi(n,Ui((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return Vi((.9-n)/.34)},s5=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(s=>(e[s]-n[s])/n[3]):[0,0,0];return Vi(ps(o,Em)*.85+ps(r,Em)*.72,-1,1)},i5=to([-.7,.7,-.1]),c5=(e,t)=>Vi(ps([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),i5),-1,1),l5=(e,t)=>us((t*.5+.5)*255)*4+e,ds={along:[0,1,.12,.4,.74,.12,.4,.74,.04,.25,.58,.88,.04,.25,.58,.88],across:[0,0,-.62,-1,-.64,.62,1,.64,-.36,-.9,-.9,-.36,.36,.9,.9,.36]};function f5(e,t){let n=[];for(let o of e)if(o.leafy){let r=n[o.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[o.lobe]},s=o.P.at(-1);for(let a=0;a<3;a++)r.s[a]+=s[a];r.n++,r.tips.push(s)}return n.map(o=>{let r=o.s.map(m=>m/o.n),s=o.lobe,a=to([0,1,2].map(m=>(r[m]-s[m])/s[m+3]**2)),i=.3;for(let m of o.tips)i=za(i,Ui(m[0]-r[0],m[1]-r[1],m[2]-r[2]));return[...r.map((m,l)=>m-a[l]*.22*i-(l===1?.06:0)),i+.06]})}function u5({chains:e,lobes:t,rows:n},o=1){let r=[],s=f5(e,t);e.forEach((v,x)=>{v.leafy&&r5(v,t[v.lobe],s[v.hand],x,E=>{E.seed<=o&&r.push({...E,row:v.row,lobe:t[v.lobe],hand:s[v.hand]})})});let a=r.length,i=_a[0],m=ds.along.length,l=new Float32Array(a*m*3),h=new Int8Array(a*m*4),c=new Uint16Array(a*m*2),d=new Uint16Array(a*m),f=new Uint32Array(a*i.length),u=new Float32Array((n.length+a)*20);return n.forEach((v,x)=>u.set(v,x*20)),r.forEach((v,x)=>{let{at:E,axis:w,normal:M,long:g,wide:y,bend:b,fold:_}=v,p=ms(w,M),z=n.length+x,S=z*20,k=a5(v.mid,t);u.set(n[v.row],S),u.set(E,S+12),u.set(w,S+15),u[S+18]=v.seed,u[S+19]=l5(za(-1,s5(v.mid,v.lobe,v.hand)-.95*k),za(-1,c5(v.mid,v.lobe)-.55*k));for(let T=0;T<m;T++){let H=x*m+T,P=ds.along[T],R=ds.across[T],C=b*P,L=Ii(C),A=zr(C),B=g*y*Zc(R),D=Math.sign(R);for(let N=0;N<3;N++)l[H*3+N]=E[N]+g*P*(w[N]*L-M[N]*A*.55)+p[N]*D*B*Ii(_)+M[N]*B*zr(_),h[H*4+N]=us(Vi((M[N]*L+w[N]*A)*.94-p[N]*D*zr(_),-1,1)*127);c[H*2]=us((R*.5+.5)*65535),c[H*2+1]=us(P*65535),d[H]=z}for(let T=0;T<i.length;T++)f[x*i.length+T]=x*m+i[T]}),{n:a,position:l,normal:h,uv:c,id:d,index:f,table:u}}function d5({chains:e},t=!1){let n=[],o=[],r=[],s=[],a=[],i=[],m=[],l=[],h=0;for(let c of e){let d=c.P[0][3],f=t?d>.1?9:d>.045?6:d>.016?4:3:d>.1?14:d>.045?9:d>.016?6:3,u=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,v=u.length,x=null,E=0;for(let w=0;w<v;w++){let M=u[za(0,w-1)],g=u[Gi(v-1,w+1)],y=to([g[0]-M[0],g[1]-M[1],g[2]-M[2]]);x||(x=Zc(y[1])<.9?[0,1,0]:[1,0,0]);let b=to(ms(y,x)),_=ms(b,y);x=_,w&&(E+=Ui(u[w][0]-u[w-1][0],u[w][1]-u[w-1][1],u[w][2]-u[w-1][2]));for(let p=0;p<=f;p++){let z=p/f*2*bm,S=Ii(z),k=zr(z),T=u[w][3]*(d>.045?1+.07*zr(3*z+E*1.7)+.05*zr(5*z-E*2.3):1);for(let H=0;H<3;H++){let P=b[H]*S+_[H]*k;n.push(u[w][H]+P*T),o.push(us(P*127))}o.push(0),r.push(p/f*2*bm*za(.05,d)*.97,E*.16),s.push(c.row),a.push(u[w][3]),i.push(36+S*d,9.6+E*1.05+c.row*1.3,k*d)}if(w)for(let p=0;p<f;p++){let z=h+(w-1)*(f+1)+p,S=z+f+1,k=[z,z+1,S,S,z+1,S+1];m.push(...k),d>.02&&l.push(...k)}}h+=v*(f+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(s),girth:Float32Array.from(a),grain:Float32Array.from(i),near:Uint32Array.from(m),far:Uint32Array.from(l)}}function zm(e,{keep:t,phone:n}){let o=u5(e,t),r=d5(e,n),s=new Pe,a=new Pe,i=(m,l,h,c,d=!1)=>m.setAttribute(l,new ge(h,c,d));i(s,"position",r.position,3),i(s,"normal",r.normal,4,!0),i(s,"uv",r.uv,2),i(s,"_tree_id",r.id,1),i(s,"_girth",r.girth,1),i(s,"color",Uint8Array.from({length:r.girth.length*4},(m,l)=>l%4===3?255:Vc[l%4]*255*$c(r.position[(l>>2)*3+1])),4,!0),i(s,"_grain",r.grain,3),s.setIndex(new ge(r.near,1)),i(a,"position",o.position,3),i(a,"normal",o.normal,4,!0),i(a,"uv",o.uv,2,!0),i(a,"_tree_id",o.id,1),a.setIndex(new ge(o.index,1));for(let m of[s,a])pm(m,"crown",o.table),m.computeBoundingBox(),m.computeBoundingSphere();return{wood:s,leaf:a,far:new ge(r.far,1),box:new Ye(new K(...Bt)).union(s.boundingBox).union(a.boundingBox),leaves:o.n}}var km=[2,0,8,3,2,9,4,3,10,1,4,11,0,5,12,5,6,13,6,7,14,7,1,15],Tm=4.5,Am=2600;function m5(e,t,n,o){let r=e.length/3,s=[],a=new Uint32Array(33),i=n,m=l=>{let h=e[l*3]-t.x,c=e[l*3+1]-t.y,d=e[l*3+2]-t.z;return h*h+c*c+d*d};for(let l=0;l<r;l++){let h=Math.sqrt(m(l))/n;h<1&&a[Math.floor(h*32)+1]++}for(let l=1,h=0;l<33;l++)if(h+=a[l],h>o){i=n*(l-1)/32;break}for(let l=0;l<r;l++)m(l)<i*i&&s.push(l);return s}function Rm(e){let t=e.geometry,n=ds.along.length,{rows:o,ids:r}=t.userData.treeRows,s=r.count/n,a=new Float32Array(s*3);for(let d=0;d<s;d++){let f=r.getX(d*n)*20+12;for(let u=0;u<3;u++)a[d*3+u]=o[f+u]}let i=new Pe,m=new ge(new Uint32Array(Am*km.length),1);Object.assign(i.attributes,t.attributes),i.userData={...t.userData,dynamic:!0},i.setIndex(m),i.boundingSphere=t.boundingSphere,i.boundingBox=t.boundingBox,i.setDrawRange(0,0);let l=new Ee(i,e.material),h=new K,c=new K(1e6,0,0);return l.name="leaf rims",l.visible=!1,l.castShadow=!1,l.receiveShadow=e.receiveShadow,l.renderOrder=e.renderOrder,e.add(l),{mesh:l,update(d){if(e.worldToLocal(h.copy(d.position)),h.distanceTo(i.boundingSphere.center)>i.boundingSphere.radius+Tm){l.visible=!1,c.x=1e6;return}if(h.distanceToSquared(c)<.04)return;c.copy(h);let f=m5(a,h,Tm,Am),u=m.array,v=0;for(let x of f)for(let E of km)u[v++]=x*n+E;i.setDrawRange(0,v),l.visible=v>0,m.clearUpdateRanges(),m.addUpdateRange(0,v),m.needsUpdate=!0}}}var{sin:at,cos:Jo,PI:xs,min:gs,max:Ki,abs:p5,exp:Xi,hypot:h5}=Math,kr=xs*2,Qc=(e,t,n)=>e+(t-e)*n,ji=(e,t,n)=>{let o=gs(1,Ki(0,(n-e)/(t-e)));return o*o*(3-2*o)},Jc=e=>e-kr*Math.round(e/kr),Lm=0,Hm=1,$i=2,hs=8,vs=9,el=10,_o=Co.log.len/2,v5=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],ka={x:-.21,long:.22,wide:.56},Eo={x:-.43,a:.98,r:.044,out:.036},x5=(e,t)=>Xi(-(((e-ka.x)/ka.long)**4)-(t/ka.wide)**4);function Qo(e,t){t=Jc(t);let n=Ki(0,e),o=gs(_o-e,_o+e),r=Ki(0,-Jo(t)),s=x5(e,t),a=Co.log.r+.01*n+.055*n*n+.026*r*r-.01*ji(-.35,-.72,e);for(let[m,l,h]of v5)a+=l*ji(.2,.76,e)**1.35*Xi(-((Jc(t-m)/h)**2));a+=.011*Jo(t-.8)*(1-2.1*(e/_o)**2),a+=(1-s)*(.0048*at(3*t+1.3+e*2.1)+.0036*at(5*t-e*3.4)+.0042*at(11*t+1.8*at(e*5.1+t)+e*2.3)*(.55+.45*at(e*6.3+t*3)))-.0065*s;let i=h5((e-Eo.x)*.9,Jc(t-Eo.a)*Co.log.r)/.1;return a+=.03*Xi(-i*i),a-.009*ji(.022,0,o)}var g5=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Bm(e,t,n){let o=n?38:8,r=n?64:16;e.id=0,e.net(o,r,(s,a)=>{let i=2*a-1,m=_o*(n?Math.sign(i)*(1-(1-p5(i))**1.25):i),l=xs-s*kr;e.put(t(m,l,Qo(m,l)),m,l,Lm)});for(let s of[-1,1])e.id=s<0?0:1,e.net(n?3:1,n?64:16,(a,i)=>{let m=a*kr*s-xs,l=Qo(s*_o,m)*i;e.put(t(s*(_o+.003*(1-i*i)),m,l),i,m,Hm)});{let s=n?16:6,a=Qo(Eo.x,Eo.a)-.04,i=new K(...t(Eo.x,Eo.a,a)),m=new K(...t(Eo.x-.03,Eo.a-.1,a+.1)).sub(i).normalize(),l=.04+Eo.out;e.id=2,e.turned(i.toArray(),m.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[l-.005,Eo.r],[l,Eo.r-.004]],Lm,s,d=>1+.05*at(3*d+1)+.03*at(5*d)),e.id=3;let[h,c]=y5(m);e.net(n?2:1,s,(d,f)=>{let u=d*kr,v=(Eo.r-.004)*f*(1+.05*at(3*u+1)+.03*at(5*u)),x=i.clone().addScaledVector(m,l+.002*(1-f)).addScaledVector(h,Jo(u)*v).addScaledVector(c,at(u)*v);e.put(x.toArray(),f,u,Hm+.5)})}n&&g5.forEach(([s,a,i,m,l],h)=>{e.id=h;let c=5,d=20,f=x=>1+.13*at(3*x+h*2.1)+.09*at(5*x+h)+.05*at(8*x+h*1.7),u=(x,E)=>{let w=E*f(x),M=Ki(-_o+.004,gs(_o-.004,s+i*w*Jo(x))),g=a+m*w*at(x),y=l*(1-E**2.4)*(.8+.12*at(M*61+h)+.12*at(g*15+M*23))-.004*E**4;return[M,g,y]};e.net(c,d,(x,E)=>{let[w,M,g]=u(-x*kr,E);e.put(t(w,M,Qo(w,M)+g),1-E,It(h*7.7+x*d),$i)});let v=Math.round(20+200*i);for(let x=0;x<v;x++){let E=(x+.6*It(x+h*31))/v*kr,w=.72+.26*It(x*3.1+h),[M,g,y]=u(E,w),b=Qo(M,g)+y,_=.013+.014*It(x*5.3+h*3),p=.0034+.0022*It(x*9.1),z=new K(...t(M,g,b-.002)),S=new K(...t(M,g,b+.01)).sub(z).normalize(),k=new K(...t(M+.012*Jo(E),g+.05*at(E),b)).sub(z).normalize(),T=S.clone().cross(k).normalize(),H=z.clone().addScaledVector(k,_*.78).addScaledVector(S,_*.55);H.y-=_*.3;let P=e.count;e.put(z.clone().addScaledVector(T,p).toArray(),.3,It(x),$i+.5),e.put(z.clone().addScaledVector(T,-p).toArray(),.3,It(x),$i+.5),e.put(H.toArray(),.95,It(x),$i+.5),e.index.push(P,P+1,P+2)}})}var y5=e=>{let t=new K(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new K().crossVectors(e,t)]};function Dm(e,t,n){for(let r=0;r<7;r++){let s=-.55+2.7*(r/6)+.2*(It(r)-.5),a=.13+.08*It(r*3+1),i=.15+.07*It(r*5+2),m=[Jo(s),at(s)],l=10,h=d=>{let f=t[0]+m[0]*a*d,u=t[1]+m[1]*a*d;return new K(f,n(t[0],t[1])-.01+i*(1.62*d-1.02*d*d),u)};e.id=r;let c=new K(-m[1],0,m[0]);for(let d of[-1,1])for(let f=1;f<=l;f++){let u=.1+.88*f/l,v=h(u),x=h(gs(1,u+.085)).sub(v),E=.056*at(xs*gs(1,.18+.82*u))**.7+.004,w=e.count,M=v.clone().addScaledVector(c,d*E).addScaledVector(x,.9);M.y-=E*.3;let g=.5+.5*It(f+r*11);e.put(v.toArray(),u,g*.55,vs),e.put(v.clone().add(x).toArray(),u,g*.7,vs),e.put(M.toArray(),u,g,vs),d<0?e.index.push(w,w+1,w+2):e.index.push(w+1,w,w+2)}}}function Cm(e,t,n){t.forEach(([o,r,s,a,i,m],l)=>{for(let h=0;h<m;h++){let c=b=>It(l*17.3+h*5.9+b),d=o+.05*(c(1)-.5),f=r+.05*(c(2)-.5),u=Math.atan2(a,s)+2.3*(c(3)-.5),v=i*1.3*(.5+.62*c(4)),x=v*(.22+.55*c(5)),E=.0044+.0034*c(6),w=u+1.57+.8*(c(7)-.5),M=n(d,f)-.008,g=e.count,y=(b,_,p,z)=>e.put([d+Jo(u)*x*b+Jo(w)*E*p*z,M+v*_,f+at(u)*x*b+at(w)*E*p*z],_,c(8),el);e.id=l+h;for(let[b,_,p]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let z of[-1,1])y(b,_,p,z);y(1,1-.12*c(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function Pm(e,t,n){let o=new K(-at(t.rod.az),0,Jo(t.rod.az)),r=n?8:4;t.rests.forEach((s,a)=>{let i=new K(s.f,s.g+s.h,s.r),m=a?[-.055,.035]:[-.02,.03],l=s.h+.1,h=a?1:1.25,c=n?a?9:5:2,d=Array.from({length:c+1},(u,v)=>{let x=v/c,E=1-x,w=at(xs*x)*l*.03;return[i.x+m[0]*E+w*at(x*6+a*2),i.y-.01-l*E,i.z+m[1]*E+w*Jo(x*5+a)]}),f=u=>1+(n?.16*Xi(-(((u-.46)/.05)**2))+.22*ji(.86,1,u):0);e.id=10+a,e.cord(d,u=>Qc(.0148,.0112,u)*f(u),hs,r);for(let[u,v,x]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let E=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*v],[.03+.012*v*8,v]].map(([g,y])=>{let b=i.clone().addScaledVector(o,u*g*x*h);return b.y+=y,b.toArray()});e.id=12+a*2+(u>0?1:0),e.cord(n?E:[E[0],E[2],E[4]],g=>Qc(.0104,.0064,g),hs,r);let w=new K(...E[4]),M=w.clone().sub(new K(...E[3])).normalize();n&&e.turned(w.toArray(),M.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],hs+.5,r)}if(a&&n){let v=new K(...d[5]);e.id=17,e.cord([v.toArray(),[v.x-.012,v.y+.013,v.z-.016],[v.x-.02,v.y+.03,v.z-.025]],x=>Qc(.0075,.005,x),hs,6),e.turned([v.x-.02,v.y+.03,v.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],hs+.5,6)}})}var Nm=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${ka.x.toFixed(3)})) / ${ka.long.toFixed(3)}, da = a / ${ka.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.) + vec2(0., near * .5 * cwNoise(q * vec2(14., 9.)))); { float hair = cwNoise(q * vec2(7., 420.)); grain = mix(grain, .16 + .34 * cwCut(.40, grain, px, 90.) + .30 * cwCut(.62, grain, px, 90.) - .30 * cwCut(.72, hair, px, 420.), near); rub = mix(rub, cwCut(.45, rub + .5 * (cwNoise(q * vec2(30., 240.)) - .5), px, 60.), near); } vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + mix(.45, .62, near) * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(_o-.012).toFixed(3)}, ${_o.toFixed(3)}, abs(x));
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
`;var{sin:ar,cos:tl,tan:w5,max:rl,min:ol,abs:nl,hypot:b5,atan2:S5}=Math,M5=(e,t,n)=>{let o=ol(1,rl(0,(n-e)/(t-e)));return o*o*(3-2*o)},Vt={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Wm=(e,t)=>{let n=0;for(let o of[-.034,0,.034])for(let r of[-.15,0,.15])n=rl(n,Qo(e+o,t+r)-.1*nl(o)-.012*nl(r));return n};function al(e,t,n){let o=(n-.5)*2*Vt.half+.03*tl(t*9),r=nl(o),s=Math.sign(o),a=Vt.from+Vt.wide*t+.012*ar(n*5.2+t*3)*(1-.4*t),i=ol(t,1-t)<.004||ol(n,1-n)<.004?-.0055:0,m=t*6.2832,l=s>0?1.1:3.4,h=M5(.75,1.95,r),c=(.0022+.0165*h)*(.62*ar(m*3.35+l+.7*ar(m*1.3+l))+.38*ar(m*6.2+l*2+1.1*n)),d=.0046*ar(m*1.6+o*2.1)*ar(m*.9-o*1.7+1),f=.0105+.0125*h+c+d+i,u,v;if(r<=Vt.turn){let x=Wm(a,o)+f;u=x*ar(o),v=x*tl(o)}else{let x=Wm(a,s*Vt.turn),E=(r-Vt.turn)*Vt.down;u=s*x*ar(Vt.turn)+s*f*(1+.5*h)+s*.05*E*E,v=x*tl(Vt.turn)-E;let w=S5(u,v),M=Qo(a,w)+.005+rl(0,f*.5),g=b5(u,v);g<M&&(u*=M/g,v>0&&(v*=M/g))}return je(u,v+e.axisY+a*w5(e.pitch),a)}var{sin:io,cos:No}=Math,ys=-.23,Om=11102266,Tr=13933150,E5=6109732,An=14265176,_5=7027234;function Fm(e,t,n,o){let r=t.yaw+.27,s=t.f+.012,a=t.r-.095,i=n(s,a),m=(u,v,x)=>{let E=u*No(r)-x*io(r),w=u*io(r)+x*No(r);return je(s+E,i+v+E*Math.tan(t.tiltF)+w*Math.tan(t.tiltR),a+w)},l=(u,v)=>{let x=e.mark().vertex;v();for(let E=x;E<e.mark().vertex;E++)o[E]=[-1,u]},h=0;function c(u,v,x,E,w,M,g,{tilt:y=0,coat:b=null,far:_=!0}={}){let p=[],z=[E,w,M],S=z.indexOf(Math.max(E,w,M));b===null&&h++;for(let k of[-.5,.5])for(let T of[-.5,.5])for(let H of[-.5,.5])p.push(m(u+k*E*No(y)-T*w*io(y),v+T*w*No(y)+k*E*io(y),x+H*M));for(let[k,T,H,P,R]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[k,T,H,P].map(C=>{let L=e.point(p[C],g,R),A=[C&4?.5:-.5,C&2?.5:-.5,C&1?.5:-.5].map((B,D)=>B*z[D]);return o[L]=b===null?[A[S]-20-h*.37%5,A[0]+A[1]+A[2]-A[S]+h*.119]:[-1,b],L}),_)}let d=(u,v)=>[.176-io(ys)*u+No(ys)*v,.216+No(ys)*u+io(ys)*v],f=(u,v,x,E,w,M,g,y)=>c(...d(u,v),x,w,E,M,g,{tilt:ys,...y});c(0,.012,0,.3,.02,.508,E5),c(0,.15,0,.284,.01,.49,8015665);for(let u of[-1,1]){for(let v=0;v<2;v++)c(.151*u,.054+v*.1075,0,.02,.1055,.506,[10247989,Om][v]);c(0,.1075,.256*u,.29,.213,.02,10641976),c(.151*u,.2195,0,.027,.011,.536,Tr),c(0,.2195,.2565*u,.276,.011,.024,Tr);for(let v of[-1,1])for(let x=0;x<6;x++){let E=.0205+x*.0352;x%2?c(.1555*v,E,.2565*u,.0125,.0335,.0205,8145963,{far:!1}):c(.151*v,E,.261*u,.0208,.0335,.0125,8868911,{far:!1})}for(let v of[-1,1])l(2,()=>{c(.147*v,.0195,.2675*u,.034,.037,.003,An,{coat:2,far:!1}),c(.1625*v,.0195,.252*u,.003,.037,.034,An,{coat:2,far:!1})});c(.1625,.196,.165*u,.003,.036,.052,An,{coat:2,far:!1}),l(2,()=>e.tube(m(.1665,.2205,.165*u-.028),m(.1665,.2205,.165*u+.028),.0062,.0062,An,8))}f(.15,0,0,.262,.014,.492,Om);for(let u of[-1,1]){f(.15,0,.2555*u,.3,.03,.025,Tr);for(let v of[.014,.286])f(v,.0165,.2505*u,.034,.003,.039,An,{coat:2,far:!1})}f(.0115,0,0,.023,.03,.488,Tr),f(.2885,0,0,.023,.03,.488,Tr),l(3,()=>e.grid(12,6,(u,v)=>{let x=-u*so,E=(v-.5)*.172,w=.0105+.03*io(Math.PI*v)**.55,M=.0062+.003*io(Math.PI*v)**2,[g,y]=d(.158+1.5*M*No(x),w+M*io(x));e.point(m(g,y,E),_5,.92+.22*io(x))}));for(let u of[-1,1])f(.158,.01,.086*u,.03,.006,.024,An,{coat:2,far:!1});c(-.163,.186,0,.004,.046,.04,An,{coat:2}),l(2,()=>{e.tube(m(-.166,.176,0),m(-.173,.176,0),.0072,.006,An,8)}),f(.3,-.006,0,.026,.004,.034,An,{coat:2,far:!1}),c(-.012,.186,.018,.276,.062,.01,Tr),c(-.02,.18,.136,.01,.05,.226,Tr);for(let[u,v,x,E]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let w=e.mark().vertex;e.grid(9,14,(M,g,y,b)=>{let[_,p]=[[1e-4,.156],[.054,.156],[.055,.164],[.047,.1652],[.044,.214],[.047,.2428],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][b],z=-M*so;e.point(m(u+_*No(z),p,v+_*io(z)),b===3||b===4||b===5?x:b===9?3810327:E,.94+.1*No(z))}),e.tube(m(u+.046,.18,v),m(u+.066,.16,v+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([u,v],x)=>{let E=x===2?.03:.034,w=x===2?1.12:.92,M=[[.004,0,9398850],[.0045,.05,9398850],[.0062,.0525,16181448],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.0992,16181448],[.0238,.0998,v],[.0205,.12,v],[.011,.134,v],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(M.length-1,10,(y,b,_,p)=>{let[z,S,k]=M[p],T=-y*so;e.point(m(u+w*z*No(T),.158+.0238*w+w*z*io(T),E+w*S+.012),k,.96+.06*io(T))});for(let y=g;y<e.mark().vertex;y++)o[y]=[-1,3]}),f(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([u,v,x,E],w)=>{let M=(g,y,b)=>{let[_,p]=d(v+g,-.0112-y);return m(_,p,u+b)};e.tube(M(-.017,.004,0),M(.016,.006,.002),.0032,.006,x,5,!1);for(let g=0;g<5;g++){let y=-.9+g*.45,b=e.point(M(.01,.004,0),E,.82);e.point(M(.012-.036*No(y),.013+.005*(g%2),.038*io(y)),E,1.12),e.point(M(.002,.006,.012*(g<2?-1:1)),E,.95),e.face(b,b+1,b+2,void 0,!1)}})}var z5=`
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
`,et={f:-1.21,r:-.865,halfF:.568,halfR:.824},k5={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},T5=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],sl=.235,Ar=.0135;function Im(e,t,n,o){let r=ra({lod:!0}),{sin:s,cos:a,hypot:i,min:m,max:l,exp:h,PI:c}=Math,d=[],f=(ee,I,Z,F)=>{let O=r.grid(ee,I,Z,F);return d.push([O,ee,I]),O},u=(ee,I)=>t(e.x+ee,e.z+I),{hat:v,mug:x,kettle:E,book:w}=k5,M=(ee,I,Z)=>{let F=m(1,l(0,(Z-ee)/(I-ee)));return F*F*(3-2*F)},g=[n.kit.f+.012,n.kit.r-.095],y=n.kit.yaw+.27,b=(ee,I)=>{let Z=0;for(let[de,me,Q]of[v,x,E,w])Z=l(Z,1-M(Q,Q+.1,i(ee-de,I-me)));let F=ee-g[0],O=I-g[1],U=F*a(y)+O*s(y),ie=O*a(y)-F*s(y);return l(Z,1-M(0,.09,i(l(0,Math.abs(U)-.165),l(0,Math.abs(ie)-.27))))},_=(ee,I)=>{let Z=1-b(ee,I),F=m(et.halfF-Math.abs(ee-et.f),et.halfR-Math.abs(I-et.r)),O=.0205+.0022*s(11*ee+7*I)+.0016*s(17*I-9*ee);for(let[U,ie,de,me,Q,se]of T5){let ue=de-U,ve=me-ie,Se=i(ue,ve),Me=((ee-U)*ue+(I-ie)*ve)/(Se*Se),Re=((ee-U)*ve-(I-ie)*ue)/Se+.018*s(Me*5+U*9);Me>-.15&&Me<1.15&&(O+=Z*Q*h(-Re*Re/(se*se*(Re>0?.6:1.5)))*s(c*m(1,l(0,(Me+.15)/1.3)))**.8)}return u(ee,I)+O-.0095*(1-M(0,.055,F))};function p(ee,I){let Z=et.f+et.halfF*(2*I-1)+.03*(2*ee-1)+.014*s(ee*13+I*4),F=et.r+et.halfR*(2*ee-1)-.03*(2*I-1)+.012*s(17*I+ee*3),O=0,U=(sl-2*et.halfF*(1-I)-2*et.halfR*(1-ee))/Math.SQRT2;if(U>0){let ie=m(c,U/Ar),de=Ar*s(ie)-l(0,U-c*Ar),me=U-de;O=Ar*(1-a(ie))+.006*M(c*Ar,.11,U),Z-=me/Math.SQRT2,F-=me/Math.SQRT2}return je(Z,_(Z,F)+O,F)}let z=[],S=(ee,I)=>{let Z=r.mark().vertex;I();for(let F=Z;F<r.mark().vertex;F++)z[F]=[-1,ee]};r.grid(28,40,(ee,I)=>{z[r.point(p(ee,I),16048049,.97+.03*s(9*ee+I*7))]=[ee,I]});for(let ee of[0,1])for(let I=0;I<49;I++){let Z=(I+.5)/49,F=.026+.007*s(I*17);r.grid(2,1,(O,U)=>{let ie=p(Z+(O-.5)*.0085*(1-.45*U)+.004*s(I*5)*U,ee+(2*ee-1)*F*U);ie.y-=.007*U,r.point(ie,I%3?14796439:12878945,1-.23*U)})}let k=[0,.012],T=[0,.007];for(let ee=1;ee<30;ee++)k.push(.012+.976*ee/30);k.push(.988,1);for(let ee=1;ee<28;ee++)T.push(.007+.986*ee/28);T.push(.993,1),r.grid(T.length-1,k.length-1,(ee,I,Z,F)=>{let O=al(n.log,k[Z],T[F]);z[r.point(O,16777215,1)]=[k[Z]-3,T[F]]});for(let ee of[0,1])for(let I=0;I<31;I++){let Z=al(n.log,.012+.976*(I+.5)/31,ee),F=ee?1:-1;r.grid(1,2,(O,U)=>{let ie=Z.clone(),de=O*so;ie.x+=F*(.003+.006*U*s(I*7))+.0062*(1-.25*U)*a(de),ie.y+=.004-U*(.05+.008*s(I*5)),ie.z+=.0072*(1-.25*U)*s(de)+.008*s(I*3)*U,r.point(ie,I%4?15521448:6263440,1.04-.2*U)})}let[H,P]=v,R=_(H,P),C=(u(H+.18,P)-u(H-.18,P))/.36,L=(u(H,P+.18)-u(H,P-.18))/.36;function A(ee,I,Z){let F=I*a(ee),O=I*1.065*s(ee);return je(H+F,R+Z+F*C+O*L,P+O)}f(16,40,(ee,I,Z,F)=>{let O=so*ee,U=.233*I*(1+.029*s(3*O)+.016*a(5*O)),ie=.01+I*I*(.022+.019*s(2*O+.6)+.017*s(O*3));r.point(A(O,U,ie),F===16?13080658:15779444,(F%2?.92:1)*(.88+.06*s(11*O)+.13*I)*(1-.24*M(.8,.52,I)*M(.44,.52,I))),z[r.mark().vertex-1]=[.233*I-9,1.2*ee]});let B=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],D=0;f(B.length-1,36,(ee,I,Z,F)=>{let[O,U]=B[F],ie=-so*ee;!Z&&F&&(D+=i(O-B[F-1][0],U-B[F-1][1]));let de=r.point(A(ie,O*(1+.027*s(3*ie)),U+.003*a(2*ie)),F===1||F===2?9913399:15251816,.89+.085*s(ie*19)+.08*a(ie*5)+.1*I);F>2&&(z[de]=[D-8.7,1.2*ee])});for(let ee of[-1,1])r.grid(7,2,(I,Z)=>{let F=2.53+ee*Z*.42;r.point(A(F,.117+.021*(I-.5)+.062*Z,.061-.017*Z+.009*s(5*Z)),11227201,.9+.17*s(Z*4))});let[N,q]=x,W=_(N,q)-.002,Y=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];S(1,()=>{f(Y.length-1,28,(ee,I,Z,F)=>{let[O,U]=Y[F],ie=-so*ee;r.point(je(N+O*a(ie),W+U,q+O*s(ie)),F>=11?9061660:F>=5&&F<=8?3431268:16773072,F<9?.96+.08*a(ie)+.04*s(ie):F<11?.7:.78+.16*a(ie))}),f(12,8,(ee,I)=>{let Z=I*3.5-.18,F=-ee*so,O=.034+.0075*a(F);r.point(je(N+.0075*1.45*s(F),W+.058+O*a(Z),q+.054+O*s(Z)),16771013,.94+.08*a(F))})}),R5(r,w,_,z),du(r,n,z),Fm(r,n.kit,_,z),S(1,()=>L5(r,f,E[0],_(E[0],E[1])-.002,E[1]));let j=r.finish("Tea on the fishing bank"),$=j.geometry.attributes.normal,ne=new K,X=new K;for(let[ee,I,Z]of d)for(let F=0;F<=I;F++){let O=ee+F*(Z+1),U=O+Z;ne.fromBufferAttribute($,O).add(X.fromBufferAttribute($,U)).normalize(),$.setXYZ(O,ne.x,ne.y,ne.z),$.setXYZ(U,ne.x,ne.y,ne.z)}j.position.set(e.x,0,e.z),j.castShadow=!0;let oe=new Float32Array(j.geometry.attributes.position.count*2).fill(-1);z.forEach((ee,I)=>oe.set(ee,2*I)),j.geometry.setAttribute("blanket",new ge(oe,2));let J=j.material;o(J);let ae=J.onBeforeCompile,ce=J.customProgramCacheKey.bind(J),re=(ee,I,Z)=>`near_=max(near_,1.-smoothstep(0.,${Z.toFixed(3)},length(vBankAt-vec2(${ee[0].toFixed(3)},${ee[1].toFixed(3)}))-${I.toFixed(3)}));`;return J.onBeforeCompile=(ee,I)=>{ae.call(J,ee,I),ee.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),ee.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+z5+A5+ee.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*et.halfR).toFixed(3)},${(2*et.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*et.halfF).toFixed(3)},${(2*et.halfR).toFixed(3)}); float crease=${sl.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Ar*1.6*Math.SQRT2).toFixed(4)},${(Ar*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(sl-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${re(v,.205,.085)} ${re(x,.05,.05)} ${re(E,.1,.085)}
        { vec2 q=vBankAt-vec2(${g.map(Z=>Z.toFixed(3)).join(",")}); q=vec2((${a(y).toFixed(4)})*q.x+(${s(y).toFixed(4)})*q.y,(${a(y).toFixed(4)})*q.y-(${s(y).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${w[0].toFixed(3)},${w[1].toFixed(3)}); q=vec2((${a(Ta).toFixed(4)})*q.x+(${s(Ta).toFixed(4)})*q.y,(${a(Ta).toFixed(4)})*q.y-(${s(Ta).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},J.customProgramCacheKey=()=>ce()+"-blanket",j}var qm=(2*Vt.half-2*Vt.turn)*Vt.down+2*Vt.turn*.262,A5=`

float cut(float edge,float x,float px,float grain){ float w=.022+px*grain; return smoothstep(edge-w,edge+w,x); }

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));

  float near_=1.-smoothstep(.0014,.0045,px); hair*=1.-near_*.4;
  float b_=.52*(cut(-.10,broad+.30*hair,px,90.)+cut(.10,broad+.30*hair,px,90.)-1.)*.62, d_=.30*(cut(.10,dab+.25*hair,px,210.)-.35)*.8;
  vec3 c=base*(1.+mix(.52*broad+.30*dab,b_+d_,near_)+.26*hair); broad=mix(broad,.30*cut(.10,broad+.30*hair,px,90.),near_); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${Vt.wide.toFixed(2)},${qm.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${qm.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${Vt.wide.toFixed(2)}-m.x);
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
`,Ta=.62;function R5(e,[t,n],o,r){let{sin:s,cos:a}=Math,i=a(Ta),m=s(Ta),l=(d,f,u)=>{let v=t+d*i-u*m,x=n+d*m+u*i;return je(v,o(t,n)+f,x)},h=(d,f)=>{let u=Math.abs(d);return[.08*d*(1-.03*u),f+.034*(1-u**1.7)-.004*u]},c=e.mark().vertex;e.grid(1,12,(d,f)=>{let[u,v]=h(2*d-1,.01);e.point(l(u,v,(f-.5)*.205),Math.abs(d-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*d-1)))});for(let d of[-1,1])e.grid(1,12,(f,u)=>{let[v,x]=h(d*(2*f-1),.01-.0032*u);e.point(l(v,x,d*.1025),5003312,.85)}),e.grid(1,12,(f,u)=>{let[v,x]=h(.94*d*(2*f-1),.0068-.0062*u);e.point(l(v,Math.max(8e-4,x-.012*u*(1-(2*f-1)**2)),d*.0985),15917757,1-.22*u)}),e.grid(1,1,(f,u)=>{let v=d*(.36+.3*f),[x,E]=h(v,.0106);e.point(l(x,E,d*(u-.5)*.12),14267754,1)});for(let d=c;d<e.mark().vertex;d++)r[d]=[-1,0];e.grid(5,1,(d,f)=>e.point(l(.01+(d-.5)*.007+.02*f*f,.014*(1-f)+.002,.1+.055*f),11026479,1.05-.2*f))}function L5(e,t,n,o,r){let{sin:s,cos:a}=Math,i=15785138,m=3693920,l=7619623,h=[[1e-4,.002,m],[.09,0,m],[.112,.006,m],[.117,.011,m],[.1185,.0125,i],[.133,.04,i],[.139,.074,i],[.139,.107,i],[.1345,.142,i],[.124,.172,i],[.108,.191,i],[.099,.1965,i],[.1025,.2,m],[.1035,.205,m],[.1005,.21,m],[.0985,.2112,i],[.062,.229,i],[.03,.2345,i],[0,.235,i]];t(h.length-1,32,(c,d,f,u)=>{let[v,x,E]=h[u],w=-c*so;e.point(je(n+v*a(w),o+x,r+v*s(w)),E,.97+.06*a(w)+.03*s(2*w))}),e.tube(je(n,o+.228,r),je(n,o+.256,r),.015,.019,l),e.blob(n,o+.261,r,.035,.015,.035,l),t(12,12,(c,d)=>{let f=c*so,u=.052-.032*d+.006*d**12;e.point(je(n-.091-.144*d+.69*u*s(f),o+.073+.13*d-.021*s(so*d)+.73*u*s(f),r+u*a(f)),d>.95?m:i,.98+.04*s(f))}),e.tube(je(n-.235,o+.203,r),je(n-.237,o+.205,r),.019,.019,3944484),t(28,8,(c,d)=>{let f=Math.PI*d,u=-so*c,v=d>.33&&d<.67,x=v?.0155:.0055;e.point(je(n+a(u)*x,o+.15+(.209+x*s(u))*s(f),r+(.132+x*s(u))*a(f)),v?l:m,.95+.12*s(u))});for(let c of[-1,1])e.tube(je(n,o+.15,r+c*.131),je(n,o+.15,r+c*.143),.0115,.0095,m,8,!1)}var{sin:Et,cos:$t,PI:zo,min:Zi,max:fl,abs:il}=Math,en=zo*2,sr=(e,t,n)=>new K(e,t,n),Qi=(e,t,n)=>e+(t-e)*n,Yi=3,cl=4,H5=5,Gm=6,ll=7,ul={r:.24,rim:.375,lid:.05,stakes:28,rows:29},ir=e=>{let t=e/ul.rim;return Qi(.176,.214,t)+.064*Et(zo*Zi(1,t**.8))**.9-.006};function B5(e){let t=[],n=(m,l)=>{let h=0;for(let c=1.2;c<2.2;c+=.1)h=fl(h,Qo(m,l*c)*Et(c));return l*h};for(let[m,l,h,c]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([n(m,l),m,l,.5*(It(m*9)-.5),h,c]);for(let[m,l]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([m,_o+.03,.2,1,l,6]);let{f:o,r,halfF:s,halfR:a}=et,i=.022;for(let[m,l,h]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(l===0?[o-s-i,r+m*a,1,.2,h,7]:l===1?[o+m*s,r-a-i,.2,1,h,7]:[o+m*s,r+a+i,.1,-1,h,6]);for(let[m,l]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*$t(m),e.creel.r+.205*Et(m),$t(m),Et(m),l,7]);return t}function D5(e,t=()=>e.creel.y){let n=aa(),o=e.log.pitch,r=sr(0,Et(o),$t(o)),s=sr(0,$t(o),-Et(o)),a=sr(0,e.log.axisY,0),i=(b,_,p)=>{let z=a.clone().addScaledVector(r,b).addScaledVector(s,p*$t(_));return z.x+=p*Et(_),[z.x,z.y,z.z]},m=e.creel,l=sr($t(m.yaw),Math.tan(m.tiltF),Et(m.yaw)).normalize(),h=sr(-Et(m.yaw),Math.tan(m.tiltR),$t(m.yaw)).normalize(),c=h.clone().cross(l).normalize(),d=l.clone().cross(c).normalize(),f=d.clone().cross(c),u=(b,_,p)=>{let z=sr(m.f,m.y,m.r).addScaledVector(d,_*$t(b)).addScaledVector(c,p).addScaledVector(f,_*Et(b));return[z.x,z.y,z.z]},v=Math.atan2(-f.x*.85-f.z*-.3,-d.x*.85-d.z*-.3),x=b=>{Bm(n,i,b),b&&(Dm(n,[.265,-.61],t),Cm(n,B5(e),t)),Pm(n,e,b);let{rim:_,stakes:p,rows:z}=ul;n.id=0,n.net(b?6:3,b?28:12,(k,T)=>{let H=Qi(.004,_,T);n.put(u(-k*en,ir(H)-.0085,H),k,T,b?H5:Yi+.5)});let S=k=>_+.01+ul.lid*(1-(k/.222)**2);if(!b)n.net(3,12,(k,T)=>{let H=.226*(1-T);n.put(u(-k*en,H,S(H)),k,T,Yi+.5)});else{let k=(_-.016)/z,T=2,H=2,P=(L,A,B,D,N,q)=>{n.id=L,n.net(T,D,(W,Y)=>{let j=W*en,$=$t(zo*(p*W+L)),ne=(Y-.5)*zo,[X,oe,J,ae]=B,ce=q*$;n.put(u(-j,X(oe)+(J?ce+.0052*$t(ne):N*Et(ne)*.5),oe+(J?Et(ne)*N*.56:0)+(J?0:ce+.005*$t(ne))),W*X(oe)*en,Y,Yi+.49*(.5+.5*$))})};for(let L=0;L<z;L++)P(L,0,[ir,.01+k*(L+.5),1,0],p*H,k,.0042);for(let L=0;L<p;L++){let A=-L/p*en;n.id=L,n.cord(Array.from({length:6},(B,D)=>{let N=.004+(_-.004)*D/5;return u(A,ir(N),N)}),.004,cl,4)}for(let[L,A,B,D]of[[ir(_)-.001,_+.001,.0068,15],[.224,_+.014,.0056,14]])for(let N=0;N<3;N++)n.id=40+N,n.cord(Array.from({length:57},(q,W)=>{let Y=W/56*en,j=Y*D+N*en/3;return u(-Y,L+B*.72*$t(j),A+B*.72*Et(j))}),B*.78,cl,3);for(let L=0;L<12;L++){let A=.216-L*.0172;n.id=60+L,n.net(2,p*H,(B,D)=>{let N=B*en,q=$t(zo*(p*B+L)),W=(D-.5)*zo,Y=fl(.002,A+Et(W)*.0098);n.put(u(N,Y,S(A)+.0034*q*Zi(1,A/.06)+.0046*$t(W)+(A-Y)*.3),B*A*en,D,Yi+.49*(.5+.5*q))})}for(let L=0;L<2;L++)n.id=80+L,n.cord(Array.from({length:33},(A,B)=>{let D=B/32,N=.01+.056*Et(zo*D)**.62,q=(D-.5)*.17,W=D*26+L*zo,Y=v+zo/2,j=.0052*$t(W),$=S(il(q))-.008+N+.0052*Et(W);return u(Y+Math.atan2(j,q),Math.hypot(q,j),$)}),.0052,cl,5);let R=(L,A,B,D)=>{n.id=D;let N=L.length-1,q=0,W=L.map(Y=>sr(...Y));n.net(N,5,(Y,j,$,ne)=>{let X=W[Zi(N,ne+1)].clone().sub(W[fl(0,ne-1)]).normalize(),oe=sr(m.f,m.y+.2,m.r),J=W[ne].clone().sub(oe);J.addScaledVector(X,-J.dot(X)).normalize();let ae=X.clone().cross(J);!$&&ne&&(q+=W[ne].distanceTo(W[ne-1]));let[ce,re]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][$],ee=W[ne].clone().addScaledVector(ae,ce*A).addScaledVector(J,re);n.put([ee.x,ee.y,ee.z],q,ce,B)})},C=[];for(let L=0;L<=26;L++){let A=Qi(-.222,.222,L/26);C.push(u(A<0?v+zo:v,il(A),S(il(A))+.0105))}for(let L of[-.017,0,.02,.045,.073,.099,.121]){let A=_-L;C.push(u(v,ir(Zi(A,_))+(L<.005?.015:.0118)+(L>.11?.003:0),A))}R(C,.0135,Gm,0);{let L=_-.063,A=ir(L)+.015,B=.0205/A,D=[[-B,-.0125],[B,-.0125],[B,.0125],[-B,.0125],[-B,-.0125]];n.id=0,n.cord(D.map(([N,q])=>u(v+N,A,L+q)),.0021,ll,6),n.cord([[-B*.1,.0125],[0,0],[B*.05,-.014]].map(([N,q])=>u(v+N,A+.0022,L+q)),.0014,ll,5)}R(Array.from({length:41},(L,A)=>{let B=A/40,D=v+Qi(-1.62,1.5,B),N=_-.017-.225*Et(zo*B)**.75-.018*B;return u(D,ir(N)+.011+.006*Et(zo*B),N)}),.0125,Gm,1);for(let[L,A]of[[v-1.62,_-.017],[v+1.5,_-.035]])n.id=1,n.cord(Array.from({length:17},(B,D)=>{let N=D/16*en;return u(L+$t(N)*.0165/.22,ir(A)+.0125,A+Et(N)*.0165)}),.0023,ll,6)}};x(!0);let E=n.index.length;x(!1);let w=n.mesh("","",null,"","").geometry,M=w.attributes.made,g=w.attributes.normal;for(let b=0;b<M.count;b++)M.getZ(b)>=vs&&g.setXYZ(b,.46,.8,.39);let y=w.index.array;return{geometry:w,near:new ge(y.slice(0,E),1),far:new ge(y.slice(E),1)}}var C5=` if (made.z > ${el-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function Um(e,t,n,o,r={value:0}){let{geometry:s,near:a,far:i}=D5(t,o),m=new lt({side:Ve,fog:!0});s.setIndex(a),m.name="log-and-creel",n(m);let l=m.onBeforeCompile,h=m.customProgramCacheKey.bind(m);m.onBeforeCompile=(d,f)=>{l.call(m,d,f),d.uniforms.uTuftTime=r,d.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+C5+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),d.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+P5+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},m.customProgramCacheKey=()=>h()+"|log-and-creel";let c=new Ee(s,m);return c.name="The log and the creel",c.position.set(e.x,0,e.z),c.castShadow=!0,c.receiveShadow=!1,c.userData.lod={near:a,far:i,on:"near"},c}var P5=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${Nm}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var N5=e=>.8*Math.min(1,5/Math.max(e,.1)),Oe={x:42.45,z:-12.6},tn={x0:Oe.x-4.5,x1:Oe.x+9.5,z0:Oe.z-12,z1:Oe.z+12},Ji=Co.log.len/2,Ft={f:.42,r:.32,w:.28},Aa={f:2.6,r:.15,w:.45},ws=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,W5=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Oe.x.toFixed(3)}, ${Oe.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Ji).toFixed(3)}), vec2(0.0, ${Ji.toFixed(3)})) - ${(Co.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${ws(bn.creel)}), dKit = length(q - ${ws(bn.kit)});
  float dPath = stationSeg(q, vec2(${Ft.f}, 0.0), vec2(${Aa.f}, ${Aa.r})) - ${Aa.w};
  vec2 rug = abs(q - ${ws(et)}) - vec2(${et.halfF}, ${et.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Ft.f}, ${-Ft.r}), vec2(${Ft.f}, ${Ft.r})) - ${Ft.w},
              min(dRug,min(dCreel - ${(Co.creel.w/2+.02).toFixed(3)}, dKit - ${(Co.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Rr=(e,t,n,o,r,s)=>{let a=r-n,i=s-o,m=Math.max(0,Math.min(1,((e-n)*a+(t-o)*i)/(a*a+i*i)));return Math.hypot(e-n-a*m,t-o-i*m)};function dl(e,t){let n=e-Oe.x,o=t-Oe.z,r=Rr(n,o,0,-Ji,0,Ji)-Co.log.r-.04,s=Math.hypot(n-bn.creel.f,o-bn.creel.r),a=Math.hypot(n-bn.kit.f,o-bn.kit.r),i=Math.max(Math.abs(n-et.f)-et.halfF,Math.abs(o-et.r)-et.halfR),m=Rr(n,o,Ft.f,-Ft.r,Ft.f,Ft.r)-Ft.w;return{things:Math.min(r,s-Co.creel.w/2-.02,i),feet:m,edge:Math.min(r-.75,Rr(n,o,Ft.f,0,Aa.f,Aa.r)-Aa.w,s-.6,a-.8,i-.28,Rr(n,o,-2.55,.32,-.08,.58)-.24)}}function O5(e,t){let n=Rr(e,t,Ft.f,-Ft.r,Ft.f,Ft.r)-Ft.w,o=Rr(e,t,-.21,.55,2.3,-.09)-.18,r=Rr(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var F5="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Vm="// STATION_ROOT_SCALE";function $m({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(y,b,_)=>new K(Oe.x+y,b,Oe.z+_),s=[],i=Math.ceil((tn.x1-tn.x0)/.5),m=Math.ceil((tn.z1-tn.z0)/.5),l=Array.from({length:i*m},()=>[]),h=(y,b)=>[Math.floor((y-tn.x0)/.5),Math.floor((b-tn.z0)/.5)];function c(y){let b=y.geometry.attributes.position,_=y.geometry.index;if(!b)return;y.updateWorldMatrix(!0,!1);let p=[new K,new K,new K],z=_?_.count:b.count;for(let S=0;S<z;S+=3){for(let D=0;D<3;D++)p[D].fromBufferAttribute(b,_?_.getX(S+D):S+D).applyMatrix4(y.matrixWorld);let k=Math.min(p[0].x,p[1].x,p[2].x),T=Math.max(p[0].x,p[1].x,p[2].x),H=Math.min(p[0].z,p[1].z,p[2].z),P=Math.max(p[0].z,p[1].z,p[2].z);if(T<tn.x0||k>tn.x1||P<tn.z0||H>tn.z1)continue;let R=s.length;s.push(p.map(D=>[D.x,D.y,D.z]));let[C,L]=h(k,H),[A,B]=h(T,P);for(let D=Math.max(0,C);D<=Math.min(i-1,A);D++)for(let N=Math.max(0,L);N<=Math.min(m-1,B);N++)l[N*i+D].push(R)}}function d(y,b,_=!1){let[p,z]=h(y,b);if(p<0||z<0||p>=i||z>=m)return _?n:null;let S=-1/0,k=1/0,T=n;for(let H of l[z*i+p]){let[P,R,C]=s[H],L=(R[2]-C[2])*(P[0]-C[0])+(C[0]-R[0])*(P[2]-C[2]);if(Math.abs(L)>1e-12){let A=((R[2]-C[2])*(y-C[0])+(C[0]-R[0])*(b-C[2]))/L,B=((C[2]-P[2])*(y-C[0])+(P[0]-C[0])*(b-C[2]))/L,D=1-A-B;A>=-1e-6&&B>=-1e-6&&D>=-1e-6&&(S=Math.max(S,A*P[1]+B*R[1]+D*C[1]))}if(_)for(let A of s[H]){let B=(A[0]-y)**2+(A[2]-b)**2;B<k&&(k=B,T=A[1])}}return S>-1/0?S:_?T:null}let f=(y,b)=>d(y,b,!0),u=(y,b=16777215)=>{let _=new lt({map:y,color:b,side:Ve,fog:!0});return t(_),_},v=(y,b)=>{let _=[],p=[],z=[],S=[],k=new K,T=new af;for(let C of b)C.updateMatrixWorld(!0),C.traverse(L=>{if(!L.isMesh)return;let{position:A,normal:B,color:D}=L.geometry.attributes,N=_.length/3,q=L.material.color;T.getNormalMatrix(L.matrixWorld);for(let W=0;W<A.count;W++)_.push(...k.fromBufferAttribute(A,W).applyMatrix4(L.matrixWorld)),p.push(...k.fromBufferAttribute(B,W).applyMatrix3(T).normalize()),z.push(q.r*(D?D.getX(W):1),q.g*(D?D.getY(W):1),q.b*(D?D.getZ(W):1));for(let W of L.geometry.index.array)S.push(N+W);L.geometry.dispose()});let H=new Pe;H.setIndex(S),H.setAttribute("position",new Ge(_,3)),H.setAttribute("normal",new Ge(p,3)),H.setAttribute("color",new Ge(z,3));let P=u(null);P.vertexColors=!0;let R=new Ee(H,P);return R.name=y,R},x=new gn;x.name="fishing_station";async function E(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let y=uu((L,A)=>f(Oe.x+L,Oe.z+A),n);x.add(g.seat=Um(Oe,y,t,(L,A)=>f(Oe.x+L,Oe.z+A),o));let b=hu(g.finish);b.draw((L,A)=>{let B=y.rod.at(L);return A.set(Oe.x+B.f,B.y,Oe.z+B.r)});let _=[[.1,.03],...mu.map(L=>[L,pu(L)+.004])].map(([L,A])=>{let B=y.rod.at(L);return r(B.f,B.y-A,B.r)}),p=new xf(new Pe().setFromPoints([..._,...y.line.pts.map(L=>r(L.f,L.y,L.r))]),new vf({color:15920868,transparent:!0,opacity:.8,fog:!0})),z=r(y.line.pts[0].f,y.line.pts[0].y,y.line.pts[0].r),S=new K;p.onBeforeRender=(L,A,B)=>{p.material.opacity=N5(S.setFromMatrixPosition(B.matrixWorld).distanceTo(z))};let k=new Ee(fu(12),new lt({color:16777215})),T=y.line.pts[1];k.scale.setScalar(yc),k.position.copy(r(T.f,T.y-lu*yc,T.r));let H=b.group.children[0];b.group.remove(H);let P=v("rod_fittings",[b.group,k]);for(let L of[H,P])L.castShadow=!0;H.frustumCulled=!0,x.add(H,P,p),g.resting=[H,P,p];let R=[],C=[];for(let L of s){let A=L.map(B=>O5(B[0]-Oe.x,B[2]-Oe.z));if(!(Math.max(...A)<.01&&!L.some(B=>Math.abs(B[0]-Oe.x)<2.2&&Math.abs(B[2]-Oe.z)<2.1)))for(let B=0;B<3;B++)R.push(L[B][0],L[B][1]+.012,L[B][2]),C.push(A[B])}if(R.length){let L=new Pe;L.setAttribute("position",new Ge(R,3)),L.setAttribute("aWorn",new Ge(C,1)),L.computeVertexNormals();let A=new lt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(A);let B=A.onBeforeCompile,D=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(q,W)=>{B.call(A,q,W),q.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),q.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+q.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Oe.x},${Oe.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${ws(et)}) - vec2(${et.halfF},${et.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${ws(bn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},A.customProgramCacheKey=()=>D()+"|worn";let N=new Ee(L,A);N.renderOrder=1,x.add(N)}return g.picnic=Im(Oe,f,y,t),x.add(g.picnic),e.add(x),g.picnic.updateWorldMatrix(!0,!1),g.layout=y,console.info(`station: seat ${y.seat.y.toFixed(2)} m (${(y.seat.y-f(Oe.x,Oe.z)).toFixed(2)} over the turf), log pitched ${(y.log.pitch*57.3).toFixed(1)} deg, net at ${(y.net.up*57.3).toFixed(0)} deg, rod ${(y.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),y}function w(y,b=()=>null){let _=0,p=(z,S)=>{if(!z||z.userData.station)return;z.userData.station=!0;let k=z.onBeforeCompile,T=z.customProgramCacheKey.bind(z);z.onBeforeCompile=(H,P)=>{k.call(z,H,P);for(let[R,C]of S){if(!H.vertexShader.includes(R)){console.warn("station: meadow anchor missing in",z.name||z.type,R);continue}H.vertexShader=H.vertexShader.replace(R,R+C)}H.vertexShader=W5+H.vertexShader,S[0][0]===Vm&&H.fragmentShader?.includes("vEntryRest")&&(H.fragmentShader=H.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Oe.x}, ${Oe.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},z.customProgramCacheKey=()=>T()+"|station",z.needsUpdate=!0,_++};return y.traverse(z=>{if(!z.isMesh)return;let S=z.material?.name||"";if(/blade/i.test(S))for(let k of[z.material,b(z.material)])p(k,[[Vm,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[F5," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]])}),_}let g={finish:{material:y=>new lt({...y,fog:!0}),light:t},sampleGround:c,build:E,clearMeadow:w,ground:f,turfAt:d,group:x,layout:null,resting:[],SEAT:Oe,footprint:{...Oe,rug:et,creel:bn.creel}};return g}var jm=`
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
`;var{sin:Km,cos:ml,tan:q5,abs:I5,min:e0,max:G5}=Math,st=(e,t,n)=>new K(e,t,n),Ra=.3176,t0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Xm=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Rn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},cr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},_t={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Ln={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},U5=90,V5=Jn;function Ym(e=st(1,1,1),t=!1,n=()=>_t.foot){let{piece:o,bolt:r,mesh:s}=ca(e,t,U5),a=st(1,0,0),i=st(0,ml(Ra),-Km(Ra));t0.forEach((c,d)=>o(1+d,st(-c.l+.004*d,c.y,c.z),st(c.l-.003*d,c.y,c.z),st(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(f,u,v,x)=>{let E=x>.3?d<2:x<-.3?d>0:!1,w=(u+c.t)/(2*c.t);return(E?1-.72*e0(1,w*1.8):1)*(u>0?.72:1)}})),Xm.forEach((c,d)=>o(4+d,st(-c.l,c.y,c.z),st(c.l,c.y,c.z),i,c.w,c.t,{r:.014,rows:d?26:46,dark:(f,u,v,x)=>x<-.3&&d<2?.62:x>.3&&d>0?.8:1}));for(let c of[-1,1]){let d=q5(Ra),f=u=>st(c*Rn.x,u,Rn.z0-d*1.013*u);o(c>0?7:8,f(Rn.y[0]),f(Rn.y[1]),a,Rn.w,Rn.t,{rows:14,r:.013,dark:(u,v,x,E,w)=>((Rn.y[0]+Rn.y[1])/2+x*ml(Ra)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),o(c>0?9:10,st(c*cr.x,cr.y,cr.z[0]),st(c*cr.x,cr.y,cr.z[1]),a,cr.w,cr.t,{rows:8,dark:()=>.62}),_t.z.forEach(([u,v],x)=>{let E=y=>st(c*_t.x,y,u+v*(_t.from-y)),w=()=>{let y=_t.foot;for(let b=0;b<4;b++)y=G5(_t.foot-.6,e0(_t.foot,n(c*_t.x,u+v*(_t.from-y))-.05));return y},M=w(),g=E(_t.top).distanceTo(E(M))/2;o(11+x*2+(c>0?0:1),E(_t.top),E(M),a,_t.w,_t.t,{rows:8,r:.013,dark:(y,b,_)=>.66+.34*e0(1,(_+g)/.1)})}),o(c>0?15:16,st(c*Ln.x,Ln.y,Ln.z[0]),st(c*Ln.x,Ln.y,Ln.z[1]),a,Ln.w,Ln.t,{rows:7,r:.01,caps:[0,0],dark:(u,v,x)=>.7+.3*e0(1,(.2875-I5(x)-.055)/.05)})}let m=0,l=st(0,Km(Ra),ml(Ra));for(let c of[-1,1]){for(let[d,f]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let u of f)r(st(c*(.872+.006*V5(m)),t0[d].y+t0[d].t-4e-4,t0[d].z+u),st(0,1,0),m++);Xm.forEach((d,f)=>{for(let u of f<2?[-.055,.055]:[0])r(st(c*Rn.x,d.y,d.z).addScaledVector(i,u).addScaledVector(l,d.t-4e-4),l,m++)});for(let d of[-.288])for(let[f,u]of _t.z)r(st(c*(_t.x+_t.w-4e-4),d,f+u*(_t.from-d)),st(c,0,0),m++);for(let d of[-.119,.426])r(st(c*(_t.x+_t.w-4e-4),Ln.y,d),st(c,0,0),m++)}let h=s();return h.computeBoundingSphere(),h.boundingBox=new Ye(st(-1.081,-.841,-.567),st(1.08,.839,.564)).applyMatrix4(new ze().makeScale(1/e.x,1/e.y,1/e.z)),h}var Zm=la+`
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
`;function Qm(e,t,n,o,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Zm+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Lr,sin:o0,cos:Jm,pow:e2,max:La}=Math;function o2(e){let t=0;for(let n=0;n<e.count;n++){if(Lr(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),s=gt.x[o<0?0:1],a=gt.z[r<0?0:1];Lr(o-s)>.17||Lr(r-a)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var n2={reach:.215,drop:.046},$5=(e,t)=>La(0,1+(e*.83+t*1.17)/n2.reach);function r2(e,t,n){let a=[],i=[];function m(f,u,v,x,E){let w=f*e*.5,M=u*n*.5,g=Lr(w),y=Lr(M),b=.082,_=La(0,g-e*.5+b),p=La(0,y-n*.5+b),z=1-b/La(b,Math.sqrt(_*_+p*p)),S=Math.exp(-10*(w-.034)*(w-.034)),k=e2(La(0,u),6),T=(D,N)=>La(0,1-Lr(w-D)/N),H=k*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),P=.0016*o0(17*w+7*M)+.0012*o0(4*w-22*M+.7),R=e2(Lr(f),6),C=t*.5-x+P-.007*S-.003*k-H*E-n2.drop*$5(w-e*.5,M-n*.5)*(x<.1?1:0),L=.001*Jm(32*w+3*M)+.001*o0(12*w+7*M),A=w-f*(v+_*z)-f*R*(.006+.003*Jm(14*M)+.001*o0(19*M+C*74)),B=M-u*(v+p*z)-k*(.006+.01*S+L+H*E*.69);return a.push(A,C,B),a.length/3-1}for(let f=0;f<=16;f++)for(let u=0;u<=36;u++){let v=m(2*u/36-1,2*f/16-1,.034,0,0);!u||!f||(u===1&&f===1||u===36&&f===16?i.push(v-37-1,v-1,v,v-37-1,v,v-37):i.push(v-37-1,v-1,v-37,v-37,v-1,v))}let l=[];for(let f=0;f<36;f++)l.push(f);for(let f=0;f<16;f++)l.push(f*37+36);for(let f=36;f>0;f--)l.push(592+f);for(let f=16;f>0;f--)l.push(f*37);let h=l;for(let[f,u,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let x=l.map(E=>m(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,f,u,v));for(let E=0;E<x.length;E++){let w=(E+1)%x.length;i.push(h[E],h[w],x[E],h[w],x[w],x[E])}h=x}let c=m(0,0,0,t,0);for(let f=0;f<h.length;f++)i.push(h[f],h[(f+1)%h.length],c);let d=new Pe;return d.setAttribute("position",new Ge(a,3)),d.setIndex(i),d.computeVertexNormals(),d}var t2=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(n=>{let o=String(n);return/\./.test(o)?o:o+"."}).join(",")})`).join(",")})`,j5=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],K5=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function a2(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=ut,o.fragmentShader=Ot+`varying vec3 vStone;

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
        const vec3 TREAD[8]=${t2(j5)}, FRONT[8]=${t2(K5)};
        float top_=cutPlane(p.xz+torn,TREAD,px), side_=cutPlane(p.xy+torn,FRONT,px);

        vec3 tread=mix(mix(vec3(.330,.292,.268),vec3(.455,.392,.320),drawn(top_-.45,.0)),mix(vec3(.560,.482,.372),vec3(.655,.570,.440),drawn(top_-.85,.0)),drawn(top_-.65,.0));
        vec2 h=(p.xz-vec2(.025,.105))/vec2(.400,.215); float bowl=1.-length(h)+.9*torn.x+.7*torn.y;
        float kept=smoothstep(.30,.62,t.g+.35*sin(4.*h.x+1.3)+.2), in_=mix(smoothstep(-.10,.34,bowl),drawn(bowl*.2,px),kept), rim=kept*in_*drawn(.030-bowl*.2,px), side_of=dot(normalize(h+1e-4),vec2(.42,.91));
        tread=mix(tread,mix(vec3(.560,.486,.380),vec3(.640,.558,.432),body),in_*.58);
        tread*=mix(vec3(1.),side_of>0.?vec3(.84,.83,.89):vec3(1.09,1.08,1.04),rim*smoothstep(.10,.55,abs(side_of)));
        tread*=mix(vec3(1.),vec3(.915,.915,.945),deep*(1.-.8*in_))*mix(vec3(1.),vec3(1.10,1.09,1.05),dry);

        vec3 riser=mix(mix(vec3(.178,.152,.188),vec3(.232,.198,.222),drawn(side_-.32,.0)),mix(vec3(.292,.248,.252),vec3(.362,.306,.286),drawn(side_-.76,.0)),drawn(side_-.52,.0));
        riser*=mix(vec3(1.),vec3(.86,.86,.93),deep)*mix(vec3(1.),vec3(1.12,1.10,1.06),dry);
        vec3 stone=mix(tread,riser,front);

        { vec2 q_=(front>.5?vec2(p.x+.4*p.y,1.35*p.y):vec2(p.x+.25*p.z,1.45*p.z-.2*p.x))+.35*torn; vec2 big=chips(q_*vec2(9.5,12.)+3.), small=chips(q_*vec2(23.,31.)+11.);
          float hold=1.-smoothstep(.004,.016,px), keep=mix(1.,.28,in_*(1.-front)), w1=px*13., w2=px*32.;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var s2=`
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
}`;var X5=`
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
}`,Y5=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function n0(e,t,n,o,r,s=null,a=!1){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(i.uniforms.uTimber=Mi(),i.uniforms.uWoodTile=ut,i.vertexShader=`varying vec3 vPlank;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),i.fragmentShader=`uniform mat4 modelMatrix;
`+ia+Ei+s2+Y5+X5+Ot+Bf+`varying vec3 vPlank;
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
        }`)),a&&(i.uniforms.uGardenBrush=wn()),s&&(i.uniforms.uSillFlowerDetail={value:s},i.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+a}var{cos:Z5,sin:r0,PI:Q5}=Math,J5=1.09;function i2(){let e=ra({lod:!0}),t=[],n=new We,o=new We,r=je(0,0,0),s=(d,f,u)=>n.set(d).lerp(o.set(f),u),a=[{vertex:0,near:0,far:0}],i=0,m=0;function l(d,f,u=1,v=0,x=0,E=0,w=0){let M=e.point(r.set(d.x+i,d.y-m,d.z),f,u);return t.push(Math.round(127*v),Math.round(127*x),E,Math.round(125*r0(w*19.3))),M}e.grid(3,24,(d,f)=>{l(je(3.71+1.91*d,J5+.007*r0(Q5*f)+.0035*r0(41*d+4*f)+.003*Z5(29*f+23*d),-8.178+.332*f),s(4140828,5915949,Math.min(1,f*1.55)),.62+.17*r0(31*d+6*f),2*d-1,f,-85,0)},[3,3]);for(let[d,f]of[[wc,0],[5.838,.043]])a.push(e.mark()),i=d-wc,m=f,vu(e,l,s);let h=e.finish("The boxes under the windows");return h.geometry.setAttribute("floret",new cf(new Int8Array(t),4,!0)),eg(h,a,e.mark()),h}function eg(e,t,n){let o=e.geometry,r=o.attributes.position,s=je(0,0,0),a=je(0,0,0),{near:i,far:m}=e.userData.lod,l=new ze,h=new Wt;for(let u=0;u<t.length;u++){let v=t[u],x=(t[u+1]??n).vertex;v.box=new Ye;for(let E=v.vertex;E<x;E++)v.box.expandByPoint(s.fromBufferAttribute(r,E));v.box.expandByScalar(.1),v.wide=v.box.clone().expandByScalar(.15)}let c=!1,d=!1,f=null;e.onBeforeRender=(u,v,x)=>{if(o.drawRange.start||o.drawRange.count!==1/0||x.isArrayCamera||o.index!==i&&o.index!==m)return;a.setFromMatrixPosition(x.matrixWorld);let E=o.index===i?"near":"far";E==="near"&&t.every(_=>_.box.getCenter(s).applyMatrix4(e.matrixWorld).distanceToSquared(a)>36)&&(E="far",o.setIndex(m),d=!0),l.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),h.setFromProjectionMatrix(l);let w=0,M=t.length;f||=_i(new ze);let g=!e.userData.seenThrough?.()&&f.from(s.copy(a).applyMatrix4(l.copy(e.matrixWorld).invert())),y=_=>!h.intersectsBox(_.box)||g&&f.self.hides(_.wide);for(;w<M&&y(t[w]);)w++;for(;M>w+1&&y(t[M-1]);)M--;if(!w&&M===t.length)return;let b=(t[w]??n)[E];o.setDrawRange(b,(t[M]??n)[E]-b),c=!0},e.onAfterRender=()=>{d&&o.setIndex(i),c&&o.setDrawRange(0,1/0),d=c=!1}}function c2(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=wn(),o.uniforms.uWoodTile=ut,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=xi+Ot+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var l2=po.has("house");function f2(e,t,n,o,r,s,a=!1){let i=m=>new t.Color(...m.map(l=>l/255)).convertSRGBToLinear();e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uTrowelTile:ss.tile,uTrowelOn:ss.on,uStackTile:ut,uNoSun:Yo,uStackHour:yi,uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:i(a?[103,106,98]:l2?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(a?[43,47,43]:l2?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),m.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+or+(a?"":iu)+r+m.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":zd+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var u2=`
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
`;var d2=`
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
`;var a0=4,s0=[128,64],tg=.68,{min:bs,max:pl}=Math;function og(){let[e,t]=s0,n=e*a0,o=new Uint8Array(n*t*2),r=977,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<a0;a++){let i=new Float32Array(e*t),m=new Float32Array(e*t),l=26,h=Array.from({length:l},(c,d)=>{let f=(d+.5)/l-.5;return{order:s(),x:.5+.54*f+.05*(s()-.5),h:(1-1.5*f*f)*(.48+.47*s()),lean:.32*f+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((c,d)=>c.order-d.order);for(let c of h)for(let d=0;d<t;d++){let f=(d+.5)/t,u=f/c.h;if(u>=1)break;let v=(c.x+c.lean*u*u)*e,x=c.w*e*(1-u**2.2)*(.7+.3*bs(1,u*4)),E=bs(1,pl(0,(.06+.84*u)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let w=pl(0,Math.floor(v-x-1));w<=bs(e-1,Math.ceil(v+x+1));w++){let M=bs(1,pl(0,x+.5-Math.abs(w+.5-v)))*bs(1,.15+5*u),g=d*e+w;i[g]=i[g]*(1-M)+E*M,m[g]+=(1-m[g])*M}}for(let c=0;c<t;c++)for(let d=0;d<e;d++){let f=(c*n+a*e+d)*2;o[f]=Math.round(255*i[c*e+d]),o[f+1]=Math.round(255*m[c*e+d])}}return o}var hl=null;function h2(){if(hl)return hl;let e=new Zn(og(),s0[0]*a0,s0[1],of,ea);return e.wrapS=e.wrapT=fi,e.magFilter=mo,e.minFilter=Jr,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",hl={value:e}}var vl=.37,m2=.145,p2=.56,xl=2,v2=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${m2.toFixed(3)}/rate,${(vl*xl).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(s0[0]/p2).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${xl-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/xl).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/vl).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${vl.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${m2.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${p2.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/a0).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/tg).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,x2=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var vo={half:55,near:200,far:700},g2={tan:.012,max:.5},i0=e=>e.toFixed(4),Ss="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",w2=`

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
 float shK=4096./uShSize.x,texM=${i0(2*vo.half)}/uShSize.x,rFar=${i0(g2.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${i0(vo.far-vo.near)}*${i0(g2.tan)}/texM;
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
`,oo=er+xi+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${w2}vec3 sceneShadeTint(float lit){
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
`,ng=`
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
`,rg=`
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
`,y2="vec3(.97815,0.,.20791)",Ms=`
#ifdef SHADE_AT_POINTS
${er}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${w2}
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
`;function xo(e,t,n,o,{wind:r=!1,turf:s=!1,glass:a=!1,roof:i=!1,bark:m=!1,soft:l=!1,stiff:h=!1,skim:c=!1,trim:d=!1,returns:f=!1,leafy:u=!1,low:v=!1,houseCentre:x=null,bank:E=null,ground:w=null,sward:M=!1,breeze:g=null}={}){let y=!!e.userData.glints,b=e.onBeforeCompile,_=e.customProgramCacheKey.bind(e);e.onBeforeCompile=p=>{b(p),(s||m||d)&&(p.uniforms.uGardenBrush=wn()),i&&(p.uniforms.uLimeTile=sa.lime),i&&(p.uniforms.uWoodTile=ut),p.vertexShader=p.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(p.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d&&(p.uniforms.uHouseCentre={value:x},p.uniforms.uTimber=Mi()),s&&w&&Object.assign(p.uniforms,w.uniforms),M&&=!!(s&&w&&E&&g),M&&(p.uniforms.uSward=h2(),p.uniforms.uGustDir=g.gust,p.uniforms.uWindMean=g.spd),s&&w&&E&&Object.assign(p.uniforms,{uSea:E.level,uBankTime:E.time});let z=c&&E;z&&Object.assign(p.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let S=s&&w&&!r;p.vertexShader=(M?x2:"")+(S?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Ss+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+p.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${M?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""},1.);`}
   ${S?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(h||c)&&(p.vertexShader=`uniform vec3 uSceneSun;
`+p.vertexShader),m&&(p.vertexShader=`varying vec3 vWoodRest;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),p.fragmentShader=`varying vec3 vWoodRest;
`+ng+rg+Rd+p.fragmentShader,p.uniforms.uBarkTile=as.tile,p.uniforms.uBarkOn=as.on);let k=s&&w?`uniform mat4 uShMatrix;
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
   ${s||m||u||y?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${i?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&w?"apronShadow(vSceneGround)":c?"timberShadow()":m||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${M?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${s&&w?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&w&&E?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:l?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition, toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${y2})*sign(dot(sceneKey,${y2}))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:u?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${v?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${v?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&w?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${f?"{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); }":""}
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
      outgoingLight *= mix(vec3(.71,.57,.43),vec3(.94,.84,.74),smoothstep(.15,.85,tn.y)); }`:""}
   ${i?`{

    float hewn=1.-smoothstep(.075,.20,length(fwidth(vRoofLocal.xz)));
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.99,.22,hewn)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${po.has("house")?Ed:""}

    ${_d}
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
  `,P=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";p.fragmentShader=(M?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(d?Ei+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal;"+zi+or+gi+Nf+Ot:"")+`
`+oo+(s&&w?Sn+d2:"")+(s&&w&&E?au:"")+(M?v2:"")+(z?u2:"")+k+T+p.fragmentShader.replace(P,H+P)},e.customProgramCacheKey=()=>_()+"-scene-light-v713b-"+(i?"hw-":"")+(h?"stiff-":"")+(c?"skim-":"")+(u?"leafy-":"")+(v?"low-":"")+(y?"glints-":"")+(M?"sward-":"")+(f?"returns-":"")+[r,s,a,i,m,l,d,!!w,!!(s&&w&&E)].join("-"),e.needsUpdate=!0}function b2(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var c0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,S2=oo.slice(oo.indexOf("vec3 sceneTurfTint("),oo.indexOf("float sceneFacing("));function M2(e,t,n,o,r){let s=[],a=[],i=[],m=[],l=[-1,1],h=2477,c=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function d(f,u){let v=tu(f,u),x=zu(f,u);if(v>.46||c()+.92*v>1.13*x-.28||ua(f,u,n,o)<.63)return;let E=e(f-.18,u)-e(f+.18,u),w=e(f,u-.18)-e(f,u+.18),M=Math.atan2(w,E),g=M+.8*(c()-.5),y=Math.cos(M),b=Math.sin(M),_=.62+.25*x+.36*c(),p=new We(6260064),z=new We(13752944).lerp(new We(10009956),c());for(let S=0;S<4;S++){let k=g+(S-1.5)*.69+.46*(c()-.5),T=Math.cos(k),H=Math.sin(k),P=(c()-.5)*.11,R=.34+.16*c(),C=f-y*R-b*P,L=u-b*R+y*P,A=e(C,L),B=A-.017;if(!(A>.062))continue;let D=_*(.094+.097*c()),N=_*(.154+.184*c()),q=_*(.0042+.0034*c()),W=(.95+.2*c())*D,Y=Math.min(.57,Math.sqrt(2.2*W)),j=z.clone().multiplyScalar(.85+.32*c()),$=p.clone().lerp(j,.26),ne=p.clone().lerp(j,.61),X=s.length/3,oe=S%2?.6:-.6,J=(ae,ce,re,ee,I)=>{let Z=re+oe*ae*(1-I)*.28;s.push(C+T*ae-H*Z,B+ce+oe*re,L+H*ae+T*Z);let F=re<0?.89:1.06;a.push(ee.r*F,ee.g*F,ee.b),i.push(C,B,L,I*Y)};for(let ae of l)J(0,0,ae*q*.12,p,0);for(let ae of l)J(.23*N,.41*D,ae*q*.89,$,.33);for(let ae of l)J(.56*N,.755*D,ae*q*.53,ne,.66);J(N,W,0,j,1);for(let ae=X;ae<X+4;ae+=2)m.push(ae,ae+2,ae+1,ae+1,ae+2,ae+3);m.push(X+4,X+6,X+5)}}if(r){let{N:f,x0:u,z0:v,cw:x,ch:E,h:w}=r,M=.0225;for(let g=0;g<f-1;g++)for(let y=0;y<f-1;y++){let b=y+f*g,_=w[b],p=w[b+1],z=w[b+f],S=u+(y+.5)*x,k=v+(g+.5)*E;_<M!=p<M&&d(S+x*(M-_)/(p-_),k),_<M!=z<M&&d(S,k+E*(M-_)/(z-_))}}return Es(s,a,i,m,t,"path_grass")}function Es(e,t,n,o,r,s,a=null){let i=new Pe;i.setAttribute("position",new Ge(e,3)),i.setAttribute("color",new Ge(t,3)),i.setAttribute("baseAndT",new Ge(n,4)),i.setIndex(o);let m=new Float32Array(e.length);for(let c=1;c<m.length;c+=3)m[c]=1;i.setAttribute("normal",new ge(m,3));let l=new lt({side:Ve,vertexColors:!0});l.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",l.onBeforeCompile=c=>{c.fragmentShader&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(c.uniforms,{field:r.uTex,fieldMin:r.uMin,fieldSize:r.uSize,lean:r.uLean}),c.vertexShader=`attribute vec4 baseAndT;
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
${a?`      transformed.xz=mix(transformed.xz,base.xz,smoothstep(${a[0].toFixed(1)},${a[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let h=new Ee(i,l);return h.name=s,h}var{sin:Hn,cos:Hr,PI:z2,hypot:ag,sqrt:sg}=Math,gl=2*z2,E2=[9,17],_2=[6,18],ig=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function cg([e,t,n,o]){let r=e?Su:bu,s=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[s],i=r[s+1],m=ag(i[0]-a[0],i[1]-a[1])||1,l=n*(xu(t*18,e)*.92+.2+o);return[a[0]-(i[1]-a[1])/m*l,a[1]+(i[0]-a[0])/m*l]}var yl=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function k2(e,t,n=()=>!1,o=!1){let r=764,s=()=>{r=r+1831565813|0;let u=Math.imul(r^r>>>15,1|r);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296},a=[],i=[],m=[],l=[],h=(u,v,x,E,w,M)=>(a.push(u,v,x),i.push(...E),m.push(...w,M),a.length/3-1),c=0,d=0;for(let u of ig){let[v,x]=cg(u),E=u[4],w=Math.round(E*E*(o?520:1050));for(let M=0;M<w;M++){let g=sg((M+.5)/w),y=M*2.39996+.5*s(),b=1+.22*Hn(3*y+v)+.12*Hn(5*y+x),_=v+E*g*b*Hr(y)*1.2,p=x+E*g*b*Hn(y),z=e(_,p);if(z==null||z<.1||n(_,p,.06))continue;let S=g<.8&&s()<.035,k=(S?.12:.02+.058*(1-g*g))*(.8+.4*s()),T=[_,z,p],H=s()*gl,P=.86+.28*s(),R=s()<.1?1:0,C=.035*Hr(H),L=.035*Hn(H),A=_+C,B=z+k,D=p+L,N=h(_-.0022*Hn(H),z-.01,p+.0022*Hr(H),[.05,.11,.035],T,0),q=h(_+.0022*Hn(H),z-.01,p-.0022*Hr(H),[.05,.11,.035],T,0),W=h(A,B,D,[.17,.3,.09],T,.5);if(l.push(N,q,W),S){d++;let ae=.0125,ce=3,re=7,ee=a.length/3;for(let I=0;I<=ce;I++)for(let Z=0;Z<re;Z++){let F=I/ce*z2*.92,O=Z/re*gl+I*.45,U=ae*Hn(F+.06)*(1+.2*((Z+I)%2)),ie=I/ce;h(A+U*Hr(O),B+ae*(1-Hr(F))-.004,D+U*Hn(O),[.52+.28*ie,.42+.32*ie,.36+.26*ie],T,.5)}for(let I=0;I<ce;I++)for(let Z=0;Z<re;Z++){let F=ee+I*re+Z,O=ee+I*re+(Z+1)%re;l.push(F,O,F+re,O,O+re,F+re)}continue}c++;let Y=(.036+.017*s())*(1-.18*g),j=.1+.22*s(),$=fa(_,p),ne=(ae,ce,re)=>[ae*P*(.4+.34*$),ce*P*(.58+.3*$),re*P*(.95+.1*$)],X=ne(.145,.265,.06),oe=ne(.262+.05*R,.425,.1-.02*R),J=ne(.34,.49,.19);for(let ae=0;ae<3;ae++){let ce=H+ae/3*gl+.12*(s()-.5),re=Hr(ce),ee=Hn(ce),I=(O,U,ie,de)=>h(A+Y*(re*U-ee*O),B+Y*ie,D+Y*(ee*U+re*O),de,T,.5),Z=a.length/3,F=I(0,.52,j*.52-.1,J);for(let[O,U]of yl)I(O,U,j*U+.22*Math.abs(O)-.16*U*U,U<.05?X:oe);for(let O=0;O<yl.length;O++)l.push(F,Z+1+O,Z+1+(O+1)%yl.length)}}}let f=Es(a,i,m,l,t,"path_clover",o?_2:E2);return f.userData.within=(o?_2:E2)[1],f.userData.leaves=c,f.userData.heads=d,f}var lr={x:-7.86,z:-19.78,half:[.622,2.778]};function lg(e,t){let n=e-lr.x,o=t-lr.z;return Math.hypot(bl(0,Dn(.849*n+.529*o)-lr.half[0]),bl(0,Dn(.529*n-.849*o)-lr.half[1]))}function fg(e,t,n){let o=lg(e,t),r=Bn(1,bl(0,(n-.036)/.014));if(o<.01||o>.72||!r)return 0;for(let[s,a]of Mu)if((e-s)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*Bn(1,o/.45))}var{min:Bn,max:bl,abs:Dn,sin:Wo,cos:on,sqrt:l0,PI:f0}=Math,ug=.62;function wl(e,t){return Dn(e-Mn.x)<Mn.w/2+.2&&t>0||Dn(e-1.466)<1.16&&t<-7?0:t>0&&Bn(Dn(e+1.921),Dn(e-5.838))<.62?.55:1}var dg=[new We(9075524),new We(15519882)],u0=[new We(2050616),new We(4160076)],mg=[new We(2906680),new We(7117388)],pg=[new We(3959354),new We(10927458)],Br=(e,t,n)=>{let o=fa(e,t);return n<.25+.62*(1-o)?n<.55*(1-o)?u0:mg:pg},hg=[28,44];function _s(e,t,n=t){let o=[],r=[],s=[],a=[],i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function m(h,c,d,f,u,v,x,E,[w,M],g,y=!1){let b=o.length/3,_=-u,p=f,z=.86+.28*i(),S=(H,P)=>{let R=E*H*H,C=x*P*(H<.01?.45:1),L=w.clone().lerp(M,y?Bn(1,H*1.7):H**1.2);o.push(h+f*R+_*C,c+v*H*(1-.13*H*E/v),d+u*R+p*C);let A=z*(P<0?.9:1.05)*(.78+.22*Bn(1,H*2.4));r.push(L.r*A,L.g*A,L.b*A),s.push(h,c,d,H*g)},k=y?t?[[0,1],[.36,1],[.76,.66]]:[[0,1],[.2,.84],[.42,1],[.66,.86],[.86,.46]]:n?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[H,P]of k)S(H,-P),S(H,P);S(1,0);let T=b+k.length*2-2;for(let H=b;H<T;H+=2)a.push(H,H+2,H+1,H+1,H+2,H+3);a.push(T,T+2,T+1)}return{rand:i,blade:m,sown:(h,c,d=t?hg:null)=>{let f=Es(o,r,s,a,h,c,d),u=f.geometry.index;return f.userData.lod={near:u,far:new ge(new u.array.constructor(0),1),on:"near"},f}}}function T2(e,t,n,o=!1,r=!1,s=[]){let a=new ze().fromArray(n).invert(),i=new K,m=new K,{rand:l,blade:h,sown:c}=_s(4127,o,!0),{x:[d,f],z:[u,v]}=gt,x=(M,g,y,b,_,p,z,S,k=!0)=>{i.set(M,0,g).applyMatrix4(a);let T=e(i.x,i.z),H=T+bc(i.x,T,i.z,n)-.03;m.set(y,0,b).transformDirection(a),h(i.x,H,i.z,m.x,m.z,_,p*(o?1.25:1),_*z,S??Br(i.x,i.z,l()),Bn(.42,l0(_)*.62),k)};for(let[M,g,y,b,_,p,z]of[[d,v,1,0,0,1,f-d],[d,u,1,0,0,-1,f-d],[d,u,0,1,-1,0,v-u],[f,u,0,1,1,0,v-u]]){let S=(T,H)=>[M+y*T+_*H,g+b*T+p*H],k=T=>.5+.3*Wo(T*2.3+M*3+g)+.2*Wo(T*5.9+g*2);for(let T=-.04;T<z+.04;T+=(o?.05:.03)*(.5+l())){let[H,P]=S(T,.005+.1*l()),R=wl(H,P),C=(l()-.5)*2.5,L=k(T);R&&x(H,P,_*on(C)+y*Wo(C),p*on(C)+b*Wo(C),.07+.115*L*L*(.4+l())+.035*l(),.01+.008*l(),.45+.6*l(),l()<.72?u0:null)}for(let T=.3*l();T<z;T+=.3+1.05*l()*l()+.25*l()){let[H,P]=S(T,.03+.1*l()),R=wl(H,P),C=l()*l(),L=3+Math.round(5*C+1.5*l()),A=(.18+.24*C)*(.55+.45*R),B=l()<.12,D=(l()-.5)*.9;if(R)for(let N=0;N<L;N++){let q=(N+.5)/L-.5,W=D+q*f0*.8+(l()-.5)*.3,Y=B&&N===1,j=A*(1-.9*q*q)*(.78+.4*l())*(Y?1.3:1),$=.1*q*(1+C);x(H+y*$,P+b*$,_*on(W)+y*Wo(W),p*on(W)+b*Wo(W),j,Y?.0032:.0085+.0065*l(),Y?.22:.42+.8*Dn(q)+.25*l(),Y?dg:null,!Y)}}for(let T=0,H=Math.round(z*(o?9:14));T<H;T++){let P=-.5+(z+1)*l(),R=.12+ug*l(),[C,L]=S(P,R),A=2*f0*l(),B=l();!wl(C,L)||p>0&&Dn(C-Mn.x)<Mn.w/2+.4+.5*R||p<0&&Dn(C-1.466)<1.3||x(C,L,on(A),Wo(A),(.13+.15*B)*(.7+.55*R),.0075+.006*B,.4+.6*l(),null)}}let E=5167,w=()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296;if(o)for(let M=0;M<110;M++){let g=M%2?1:-1,y=M%10<2,b=y?.78+.46*w():.955+.36*w(),_=1.466+g*b,p=u-.012-(y?.045:.72)*w(),z=w()*(y?.3:1.1),S=w();i.set(_,0,p).applyMatrix4(a);let k=e(i.x,i.z),T=k+bc(i.x,k,i.z,n)-.03,H=.1+.1*S;m.set(g*on(z),0,-Math.abs(Wo(z))).transformDirection(a),h(i.x,T,i.z,m.x,m.z,H,(.0065+.005*S)*1.45,H*(.35+.55*w()),Br(i.x,i.z,w()),Bn(.42,l0(H)*.62),!0)}if(r)for(let M=0,g=o?1700:2500;M<g;M++){let y=(2*l()-1)*(lr.half[0]+.8),b=(2*l()-1)*(lr.half[1]+.8),_=lr.x+.849*y+.529*b,p=lr.z+.529*y-.849*b,z=2*f0*l(),S=l(),k=l(),T=l(),H=e(_,p),P=fg(_,p,H);if(!P)continue;let R=P*(.1+.13*k);h(_,H-.012,p,on(z),Wo(z),R,(.0058+.005*k)*(o?1.3:1),R*(.4+.6*T),Br(_,p,S),Bn(.42,l0(R)*.62),!0)}for(let[M,,g]of s)for(let y=0,b=o?20:28;y<b;y++){let _=2*f0*(y+l())/b,p=.08+.115*l()*l(),z=M+p*on(_),S=g+p*Wo(_),k=(.07+.12*l())*(1.1-1.6*(p-.08))*(.88+.24*on(_-3.6)),T=l();h(z,e(z,S)-.03,S,on(_+.5*(l()-.5)),Wo(_+.5*(l()-.5)),k,(.0062+.0056*l())*(o?1.25:1),k*(.36+.6*l()),Br(z,S,T),Bn(.42,l0(k)*.62),!0)}return c(t,"wall_grass")}var{hypot:zs,min:Dr,max:ks,sqrt:A2}=Math,R2=[.866,.5],vg=[12,20],xg=[new We(8747584),new We(14206592)];function gg(e,t,n,o=.045){let r=[],s=new Float32Array(e.length/3).fill(NaN),a=m=>{if(s[m]!==s[m]){let l=e[m*3+1];s[m]=l>Bt[1]+1.2?9:l-(n(e[m*3],e[m*3+2])??l-9)}return s[m]},i=0;for(let m=0;m<t.length;m+=3){let l=[t[m],t[m+1],t[m+2]],h=l.map(a);if(Dr(...h)>.012||ks(...h)<.012)continue;let c=[];for(let y=0;y<3;y++){let b=l[y],_=l[(y+1)%3],p=h[y]-.012,z=h[(y+1)%3]-.012;if(p<0==z<0)continue;let S=p/(p-z);c.push([0,1,2].map(k=>e[b*3+k]+S*(e[_*3+k]-e[b*3+k])))}if(c.length<2)continue;let[d,f,u]=l.map(y=>[e[y*3],e[y*3+1],e[y*3+2]]),v=f.map((y,b)=>y-d[b]),x=u.map((y,b)=>y-d[b]),E=v[1]*x[2]-v[2]*x[1],w=v[0]*x[1]-v[1]*x[0],M=zs(E,w);if(M<1e-9)continue;E/=M,w/=M;let g=zs(c[1][0]-c[0][0],c[1][2]-c[0][2]);for(i+=g;i>=o;i-=o){let y=g?Dr(1,ks(0,1-i/g)):0;r.push([c[0][0]+y*(c[1][0]-c[0][0]),c[0][2]+y*(c[1][2]-c[0][2]),E,w])}}return r}function L2(e,t,n,o=!1){let{rand:r,blade:s,sown:a}=_s(8271,o),i=gg(e.geometry.attributes.position.array,e.geometry.index.array,t,o?.085:.044);for(let[l,h,c,d]of i){let f=zs(l-Bt[0],h-Bt[2]),u=Dr(1,ks(0,(f-.75)/.8)),v=c*R2[0]+d*R2[1],x=1+(r()<.45+.55*u?1:0)+(r()<.55*u?1:0);if(!(r()<.26*(1-u)))for(let E=0;E<x;E++){let w=.004+.05*r()*r(),M=.05*(r()-.5),g=l+c*w-d*M,y=h+d*w+c*M,b=t(g,y);if(b==null)continue;let _=r()<.16+.34*u?-1:1,p=(r()-.5)*1.5,z=zs(_,p),S=(c*_-d*p)/z,k=(d*_+c*p)/z,T=(.06+.075*r()+.05*u*r())*(_<0?.85:1),H=(.006+.0048*r())*(o?1.3:1);s(g,b-.012,y,S,k,T,H,T*(.4+.55*r()),r()<.015?xg:v+.5*(r()-.5)>.05?Br(g,y,.62*r()):u0,Dr(.3,A2(T)*.5),!0)}}for(let l=0,h=o?44:120;l<h;l++){let c=6.2832*r(),d=.55+1.42*r()**.7,f=Bt[0]+d*Math.cos(c),u=Bt[2]+d*Math.sin(c),v=3+(r()*3|0),x=6.2832*r(),E=r();for(let w=0;w<v;w++){let M=x+(w/v-.5)*2.4+.3*r(),g=f+.035*Math.cos(M),y=u+.035*Math.sin(M),b=t(g,y),_=(.075+.085*E)*(.75+.5*r());b!=null&&s(g,b-.012,y,Math.cos(M),Math.sin(M),_,(.007+.005*r())*(o?1.3:1),_*(.45+.5*r()),Br(g,y,.75*r()),Dr(.3,A2(_)*.5),!0)}}let m=a(n,"root_grass",vg);return m.userData.points=i.length,m}function H2(e,t){let n=e.geometry.attributes.position,o=e.geometry.attributes.color;for(let r=0;r<n.count;r++){let s=n.getY(r);if(s>Bt[1]+.9)continue;let a=t(n.getX(r),n.getZ(r));if(a==null)continue;let i=Dr(1,ks(0,(zs(n.getX(r)-Bt[0],n.getZ(r)-Bt[2])-.5)/.6));o.setW(r,Dr(1,ks(0,(s-a)/(.13+.07*i))))}o.needsUpdate=!0}var d0=(e,t,n)=>[new We(e).multiplyScalar(n),new We(t).multiplyScalar(n)],yg=[d0(7314508,10668902,1.16),d0(6789200,9224028,1.12)],wg=[d0(6263372,8829278,1.06),d0(5803084,7777368,1.04)],{min:B2,max:Sl,sin:bg,cos:Sg,sqrt:Mg,PI:Eg}=Math,Ha={f:[-3.1,3.2],r:[-3.2,2.6]},D2=e=>B2(1,Sl(0,(e-.06)/.05));function _g(e,t,n){let{things:o,feet:r,edge:s}=dl(e,t),a=D2(n);return o<.015||s>.16||!a?0:(.66+.34*B2(1,Sl(0,(s+.3)/.55)))*(r<0?.55:1)}function C2(e,t,n=!1){let{rand:o,blade:r,sown:s}=_s(7841,!0),a=n?8200:14500;for(let i=0;i<a;i++){let m=Oe.x+Ha.f[0]+(Ha.f[1]-Ha.f[0])*o(),l=Oe.z+Ha.r[0]+(Ha.r[1]-Ha.r[0])*o(),h=2*Eg*o(),c=o(),d=o(),f=o(),u=o(),v=o(),x=e(m,l),E=x==null?0:_g(m,l,x);if(!E||v>D2(x)||u>1.1-4*Sl(0,dl(m,l).edge))continue;let w=E*(.065+.065*d);r(m,x-.006,l,Sg(h),bg(h),w,(.0046+.0036*d)*(n?1.4:1),w*(.36+.6*f),(fa(m,l)>.3+.4*c?yg:wg)[f>.5?0:1],.3*Mg(w),!0)}return s(t,"camp_grass")}var P2=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var zg=po.has("house"),N2={front:4.24,rear:4.28};function W2(e,t,n,o,r,s,a){let i=l=>new t.Color(...l.map(h=>h/255)).convertSRGBToLinear(),m={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:i(n.lit_srgb)},uFrontLit:{value:i(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:i(n.shade_srgb)},uRearShade:{value:i(n.rear_shade_srgb)},uPlasterMedian:{value:i(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:o,uPlasterLive:a,uWallSun:Qn,uNoSun:Yo,uLimeTile:sa.lime,uWallTile:ut,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:Jt.rect,uHwOpenSpan:Jt.span,uHwOpenNo:Jt.no,uHwOpenKind:Jt.kind};rs.sun=o,rs.live=a,e.onBeforeCompile=l=>{Object.assign(l.uniforms,m),l.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),l.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+zi+gi+or+Sd+ia+P2+qf+Lc+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+l.fragmentShader.replace("#include <opaque_fragment>",`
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


      float meadow=exp(-max(vPlasterLocal.z,0.)*.62), above=smoothstep(.9,5.2,vPlasterLocal.z);
      vec3 seen=mix(mix(vec3(1.),vec3(1.15,1.09,.76),meadow*(1.-.5*behind*long_)),vec3(.84,.96,1.23),above*(1.-.35*behind*long_));
      fill*=mix(vec3(1.),seen/dot(seen,vec3(.2126,.7152,.0722))*(1.+.10*meadow),.85);


      float wash_=wall*(1.-meld), up_=clamp(vPlasterLocal.z/5.6,0.,1.);
      vec3 clear_=mix(mix(vec3(1.20,1.10,.56),vec3(1.09,.925,1.13),smoothstep(.02,.40,up_)),vec3(.82,.96,1.40),smoothstep(.42,1.,up_)), eye_=vec3(.2126,.7152,.0722);
      fill=mix(fill,dot(fill,eye_)*mix(1.62,1.12,step(.5*(uWearBounds.x+uWearBounds.z),q.x))*clear_/dot(clear_,eye_),.85*wash_);
      outgoingLight=mix(fill,lit,light)*pigment*sceneShadowContrast(light)*eaveOcclusion;

      float rain_=0., worn_=0., crack_=0., under_=9.;
      ${Md}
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

        vec3 far_air=mix(mix(vec3(1.13,1.14,.63),vec3(1.0,.985,1.10),smoothstep(.0,.42,up_)),vec3(.80,.97,1.46),smoothstep(.20,.95,up_)); float afar_=smoothstep(.012,.042,length(fwidth(vPlasterLocal)));

        air_=mix(air_,uShLite<1.5?mix(vec3(.90,1.0,1.17),far_air,.25+.75*afar_):far_air,wall*(1.-meld));
        outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*air_/dot(air_,eye_),.80*near_+(uShLite<1.5?.12*wall*(1.-meld)*near_*(1.-afar_):0.)); }


      if(uShLite<1.5) outgoingLight*=paintedWall(coat_,vec2(dot(key,vec3(n.z,0.,-n.x)),key.y),light*(1.-.7*cast_)*(1.-uNoSun),max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal))),rain_*(1.-.45*uNoSun),worn_,crack_,vec3(wall*(1.-meld)*(1.-.62*uNoSun),.45*behind*long_*(1.-smoothstep(.0,.05,dot(lamp_,eye_))),under_));
      if(cast_>0.) outgoingLight*=castTone(cast_,vPlasterLocal.z);


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${zg?`{




        float zb=vPlasterLocal.z, fw=max(.007,fwidth(zb));
        float eaveEdge=mix(mix(${N2.rear},${N2.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var kg={z:.958,top:4.55},Tg={z:.99,top:4.538};function O2({v:e,tri:t,grain:n}){let o=Do[0],r=(o.x[0]+o.x[1])/2,s=9794382,a=7096885,i=(d,f,u,v,x)=>{t(d,f,u,x),t(d,u,v,x)};function m(d,f,u,v,x,E,w,M,g,y,b=!1){let _=S=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,T])=>{let H=k*x/2,P=T*E/2,R=d(f+H,u+P,v+S);return R.uv=b?[P+u,H+f+S,.8]:[H+f,P+u+S,.8],R}),p=_(0),z=_(w);n(S=>S.uv),i(...z,M),i(...p.slice().reverse(),g);for(let S=0;S<4;S++){let k=(S+1)%4;i(p[S],p[k],z[k],z[S],S===2?y:g)}n(null)}function l(d,f){let u=-6.91+.558*f,v=4.218,x=.683*f,E=(p,z=0)=>{let S=.043-z;return[d(u-S,v+z,p),d(u+S,v+z,p),d(u+S,v+.144,p),d(u-S,v+.144,p)]},w=E(.01),M=E(.244),g=E(.25,.005);for(let p of[0,1,3]){let z=(p+1)%4;n(S=>[S.z+x,(p?S.y:S.x)+.59*x,.8]),i(w[p],w[z],M[z],M[p],a),i(M[p],M[z],g[z],g[p],s)}let y=.33*Math.sin(f*2.64);n(p=>{let z=p.x-r-u,S=z/.038+y;return[x+1.6*z,.37*x+.87*(p.y-v)-.016*S*S,.9]});let b=g[0],_=g[3];for(let p=1;p<=4;p++){let z=g[0].clone().lerp(g[1],p/4),S=g[3].clone().lerp(g[2],p/4);i(b,z,S,_,s),b=z,_=S}n(null)}function h(){let d=(f,u,v)=>e(r+f,u,o.hinge[1]+v);for(let f=0;f<23;f++)l(d,f);c(e,kg)}function c(d,{z:f,top:u}){let v=-5.355,x=0;for(;v<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(x*2.39)),8.285-v),w=u+.006*Math.sin(x*1.73),M=.004*Math.sin(x*3.1+.6);m(d,v+E/2,(w+u-.08)/2,f-.03+M,E+.001,w-u+.08,.03,[10324588,10982517,9732452][x%3],8219731,11574396),v+=E,x++}m(d,1.465,u-.041,f-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>c((d,f,u)=>e(2.93-d,f,-7.025-u),Tg)}}function F2(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var Cn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ba={v:.508,height:.056,run:.42};function q2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,s=new Set;for(let i=0;i<o.count;i+=3){let m=[o.getX(i),o.getX(i+1),o.getX(i+2)],l=m.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&n.getY(h)>.74&&n.getY(h)<.775);m.forEach(h=>(l?r:s).add(h))}let a=0;for(let i of r)if(!s.has(i)){let m=t.getX(i),l=t.getY(i),h=t.getZ(i),c=l+.8167*Math.abs(h+3.5125)-8.057,d=Math.min(1,Math.max(0,m<0?-4.98-m:m-7.91)/.4);n.setXY(i,h*Ba.run,Ba.v+Ba.height*Math.min(1,Math.max(0,d>.9?.5+c*3.2:d*.5))),a++}return{count:a,shared:r.size-a}}function I2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=d=>{let f=t.getX(d),u=t.getY(d),v=t.getZ(d);return(f<Cn.x[0]||f>Cn.x[1])&&u>Cn.y[0]&&u<Cn.y[1]&&v>Cn.z[0]&&v<Cn.z[1]},s=d=>t.getX(d)>7.89&&t.getY(d)>.004&&t.getY(d)<.09&&t.getZ(d)>-5.85&&t.getZ(d)<-4.57,a=d=>t.getX(d)>7.88&&t.getX(d)<7.915&&t.getZ(d)>.705&&t.getZ(d)<.74&&t.getY(d)>3.9&&t.getY(d)<4.74,i=new Set,m=new Set,l=0,h=0;for(let d=0;d<o.count;d+=3){let f=[o.getX(d),o.getX(d+1),o.getX(d+2)];if(f.every(s)){for(let v=1;v<3;v++)o.setX(d+v,f[0]);l++}if(f.every(a)){for(let v=1;v<3;v++)o.setX(d+v,f[0]);h++}let u=f.every(r)?i:m;f.forEach(v=>u.add(v))}let c=0;for(let d of i)if(!m.has(d)){let f=t.getX(d),u=t.getY(d),v=t.getZ(d);n.setXY(d,(f+v)*Ba.run,Ba.v+Ba.height*(u-Cn.y[0])/(Cn.y[1]-Cn.y[0])),c++}return{count:c,shared:i.size-c,planks:l,ribbons:h}}function G2(e,t,n,o=[],r=!1){let s=(w,M,g)=>new e.Vector3(w,M,g),a=[],i=[],m=[],l=null;function h(w,M,g,y){let b=new e.Color(y);for(let _ of[w,M,g])a.push(_.x,_.y,_.z),i.push(b.r,b.g,b.b),l?m.push(...l(_)):m.push(0,0,0)}function c(w,M,g,y){let b=M.clone().sub(w).normalize(),_=b.clone().cross(Math.abs(b.z)<.9?s(0,0,1):s(0,1,0)).normalize(),p=b.clone().cross(_),z=S=>_.clone().multiplyScalar(g*Math.cos(S*Math.PI/3)).addScaledVector(p,g*Math.sin(S*Math.PI/3));for(let S=0;S<6;S++){let k=z(S),T=z(S+1),H=w.clone().add(k),P=M.clone().add(k),R=w.clone().add(T),C=M.clone().add(T);h(H,R,P,y),h(R,C,P,y),h(M,P,C,y)}}function d(w){let M=new e.BufferGeometry;M.setAttribute("position",new e.Float32BufferAttribute(a,3)),M.setAttribute("color",new e.Float32BufferAttribute(i,3)),M.computeVertexNormals(),M.computeBoundingBox(),M.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});M.setAttribute("mill",new e.Float32BufferAttribute(m,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=b=>{b.uniforms.uWoodTile=ut,b.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=vec3(mill.xy,mill.z*mix(.12,1.,smoothstep(-.8,-.3,normal.y)));      // (hardly any brush on an underside: its pale coat was a smear in the deepest shade)`),b.fragmentShader=Ot+`varying vec3 vMill;
`+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.55,max(length(dFdx(vMill)),length(dFdy(vMill)))),vMill.z);`)},t(g),ga(g);let y=new e.Mesh(M,g);return y.name=w,y.userData.doorHardware=!1,y.userData.houseWarp=!0,y.userData.keepPainted=!0,y.receiveShadow=!0,n.add(y),y}let f=w=>{let M=w.geometry.boundingBox;return M.max.x-M.min.x<M.max.z-M.min.z?"gable":M.min.z>-3.52?"front":"rear"},u=0;function v(w,M,g,{door:y,pair:b,wall:_,underEave:p,sunk:z=0}){let S=M/2,k=g/2,T=y?.092:.066,H=[4601385,11045210,7760717,11835493,5589042];function P(A,B,D,N,q,W,Y,j=H){let $=q/2,ne=Math.min(.011,$*.42),X=[[-$,W],[-$,Y-ne],[-$+ne,Y],[$-ne,Y],[$,Y-ne],[$,W]],oe=++u*.381;function J(re){return X.map(([ee,I])=>{let Z=A?w(B+ee,D+re,I):w(B+re,D+ee,I);return Z.boardUV=[re+oe,ee+I*.46+oe*.37,1],Z})}let ae=J((A?-1:1)*N/2),ce=J((A?1:-1)*N/2);l=re=>re.boardUV;for(let re=0;re<5;re++)h(ae[re],ae[re+1],ce[re],j[re]),h(ce[re],ae[re+1],ce[re+1],j[re]),re>0&&re<5&&(h(ae[0],ae[re],ae[re+1],6047541),h(ce[0],ce[re],ce[re+1],7559744));l=null}let R=[3615524,7821113,5325358,8874305,4272676],C=S+(y?.006:-.025),L=2*(C+T);for(let A of[-1,1]){let B=A*(C+T/2);P(!0,B,0,g,T,-.028,.053-z),P(!0,A*(C+.008),0,g,.016,.049,.067,R);for(let D of[k-.072,.082-k])c(w(B,D,.05),w(B,D,.058),.007,5193004)}if(p)_==="front"?(P(!1,0,k+.028,L,.056,-.026,.065),u+=2,P(!1,0,k+.064,L+.056,.022,.008,.094,R)):(u+=3,P(!1,0,k+.069,L+.104,.022,.008,.118,R));else{if(P(!1,0,k+.031,L,.062,-.026,.064),P(!1,0,k+.069,L+.044,.018,-.019,.077,R),P(!1,0,k+.095,L+.106,.034,-.025,y?.16:.108),b&&P(!0,0,0,g,.082,-.012,.063),y||b)return;P(!1,0,k+.117,L+.119,.013,.008,.116,R)}for(let A of[-k*.685,k*.67]){let B=C-.011;c(w(B,A-.042,.071),w(B,A+.042,.071),.012,5784622),c(w(B,A+.028,.071),w(B,A+.043,.071),.013,12095838)}if(_==="front"){P(!1,0,-k-.026,L,.055,-.026,.053);return}P(!1,0,-k-.063,L-.071,.072,-.032,.054,R),P(!1,0,-k-.015,L+.102,.049,-.036,.157),P(!1,0,-k-.047,L+.067,.017,.021,.135,R);for(let A of[-1,1]){let B=A*(S-.053),D=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],N=Y=>D.map(([j,$])=>w(B+Y*.025,j-k,$)),q=N(-1),W=N(1);for(let Y=1;Y<q.length;Y++)h(q[Y-1],W[Y-1],q[Y],5323305),h(W[Y],W[Y-1],q[Y],6769974),Y>1&&(h(q[0],q[Y-1],q[Y],5654063),h(W[0],W[Y-1],W[Y],8480330))}}let x=O2({v:s,tri:h,grain:w=>{l=w}}),E={};for(let w of[...o].sort((M,g)=>f(M).localeCompare(f(g)))){let H=function(R,C,L,A,B){let D=L*.5,N=[[-A,-.003],[-A,B-.005],[-A*.65,B],[A*.65,B],[A,B-.005],[A,-.003]],q=N.map(([j,$])=>R?T(C+j,-D,$):T(-D,C+j,$)),W=N.map(([j,$])=>R?T(C+j,D,$):T(D,C+j,$)),Y=R?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let j=0;j<5;j++)h(q[j],q[j+1],W[j],Y[j]),h(W[j],q[j+1],W[j+1],Y[j])},M=f(w),g=E[M]??={start:a.length/3,count:0};if(!g.count&&r&&M!=="gable"){M==="front"?x.porch():x.rear();let R=Do[M==="front"?0:1];v((C,L,A)=>s((R.x[0]+R.x[1])/2+R.side*C,(R.y[0]+R.y[1])/2+L,R.hinge[1]+R.side*A),R.x[1]-R.x[0],R.y[1]-R.y[0],{door:!0,sunk:M==="rear"?.035:0})}let y=w.geometry.boundingBox,b=y.getCenter(s()),_=y.getSize(s()),p=_.z>_.x,z=p?s(Math.sign(b.x-1.47),0,0):s(0,0,Math.sign(b.z+3.52)),S=s(0,1,0).cross(z),k=Math.max(_.x,_.z),T=(R,C,L)=>b.clone().addScaledVector(S,R).addScaledVector(z,L).setY(b.y+C);c(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),c(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),H(!0,0,.94*_.y,.016*k,.026),H(!1,0,.91*k,.009*_.y,.02);for(let R of[-1,1])H(!0,R*.452*k,.94*_.y,.012*k,.022),H(!1,R*.462*_.y,.92*k,.008*_.y,.023);M==="rear"&&b.y<2.4&&b.x>3?b.x<4.666&&v((R,C,L)=>T(R-k*.5,C,L),2*k,_.y,{pair:!0}):v(T,k,_.y,{wall:M,underEave:!p&&b.y>2.4}),g.count=a.length/3-g.start}a.length&&(d("window_beads").userData.sashRanges=E)}var{sin:Oo,cos:Cr,PI:nn,min:Da,max:m0,hypot:V2}=Math,Ml=2*nn,K2=100,X2=200,Ag={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Fe=Ag,El={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},Y2=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function Z2(e,t){let[n,o]=Y2(t),r=(l,h,c)=>[t.x[0]+l,t.y[0]+h,t.hinge[1]+t.side*c],s=[],a=e.count;e.shift=l=>{let h=r(...l);return s.push(h),h};function i(l,h){let c=e.index.length,d=r(...l);h();let f=0;for(let u=c;u<e.index.length;u+=3){let[v,x,E]=[0,1,2].map(w=>s[e.index[u+w]-a].map((M,g)=>M-d[g]));f+=v[0]*(x[1]*E[2]-x[2]*E[1])+v[1]*(x[2]*E[0]-x[0]*E[2])+v[2]*(x[0]*E[1]-x[1]*E[0])}if(f<0)for(let u=c;u<e.index.length;u+=3){let v=e.index[u+1];e.index[u+1]=e.index[u+2],e.index[u+2]=v}}function m(l,[h,c],d,f,{r:u=.005,id:v=1,kind:x=Fe.wood,edges:E=[x,x],rows:w=4,dip:M=0,ends:g=!0}={}){let y=(d[0]+d[1])/2,b=(d[1]-d[0])/2,_=(h+c)/2,p=(P,R)=>M&&R>y?M*m0(0,1-((P-_)/(.4*(c-h)))**2)**2:0,z=(P,R,C)=>{let L=R-p(P,R);return l==="y"?[R,P,C]:[P,L,C]},S=u>0,k=S?[[[d[0]+u,f[1]],[d[1]-u,f[1]],x],[[d[1]-u,f[1]],[d[1],f[1]-u],Fe.arris],[[d[1],f[1]-u],[d[1],f[0]+u],E[1]],[[d[1],f[0]+u],[d[1]-u,f[0]],Fe.arris],[[d[1]-u,f[0]],[d[0]+u,f[0]],x],[[d[0]+u,f[0]],[d[0],f[0]+u],Fe.arris],[[d[0],f[0]+u],[d[0],f[1]-u],E[0]],[[d[0],f[1]-u],[d[0]+u,f[1]],Fe.arris]]:[[[d[0],f[1]],[d[1],f[1]],x],[[d[1],f[1]],[d[1],f[0]],E[1]],[[d[1],f[0]],[d[0],f[0]],x],[[d[0],f[0]],[d[0],f[1]],E[0]]],T=([P,R])=>[Da(d[1]-u,m0(d[0]+u,P)),Da(f[1]-u,m0(f[0]+u,R))],H=S?[[h,h+u,1,0],[h+u,c-u,w],[c-u,c,1,1]]:[[h,c,w]];e.id=v,i(z(_,y,(f[0]+f[1])/2),()=>{for(let[P,R,C]of k)for(let[L,A,B,D]of H)e.net(B,1,(N,q)=>{let W=[P[0]+(R[0]-P[0])*N,P[1]+(R[1]-P[1])*N],Y=L+(A-L)*q;(D===0&&q===0||D===1&&q===1)&&(W=T(W)),e.put(z(Y,...W),Y-_,W[0]-y,D===void 0?C:Fe.arris)});if(g)for(let P of[h,c])e.net(1,1,(R,C)=>e.put(z(P,d[0]+u+R*2*(b-u),f[0]+u+C*(f[1]-f[0]-2*u)),R*2*b,C*(f[1]-f[0]),Fe.end));if(g){let P=e.index.length;for(let R=P-6;R<P;R+=3){let C=e.index[R+1];e.index[R+1]=e.index[R+2],e.index[R+2]=C}}})}return{W:n,H:o,at:r,solid:i,stock:m}}function $2(e,t,n){let{a:o,y:r,w:s,tall:a}=e,i=s+n;if(!a)return Array.from({length:t+1},(h,c)=>[o+i*Cr(c/t*Ml),r+i*Oo(c/t*Ml)]);let m=Array.from({length:t-5},(h,c)=>[o+i*Cr(c/(t-6)*nn),r+.04+i*Oo(c/(t-6)*nn)]),l=r-a-n;return[...m,m.at(-1),[o-i,l],[o-i,l],[o+i,l],[o+i,l],m[0]]}function Rg(e,t,n){let o=El[t.id],{W:r,H:s,solid:a,stock:i}=Z2(e,t),m=-xc,l=0;o.planks.forEach((x,E)=>{let w=E===o.planks.length-1,M=w?r:l+x,g=.0011*Oo(E*2.4+1);i("y",[.004,s],[l,M],[m-g,g],{r:n?.0058:0,id:E+1,edges:[E?Fe.dark:Fe.wood,w?Fe.wood:Fe.dark],rows:4}),l=M});for(let[x,E]of o.straps.entries()){i("a",[.046,r-.046],[E-o.ledge,E+o.ledge],[m-.03,m+.001],{r:n?.009:0,id:8+x,rows:4});let w=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],M=n?w:w.filter((g,y)=>[0,1,4,6,9,11,13].includes(y));if(e.id=20+x,a([.11,E,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(M.length-1,1,(y,b,_,p)=>{let[z,S]=M[p],k=Da(.0042,S*.45),T=.0062-.0016*z/.23,H=n?[[-S,-.002],[-S+k,T],[0,T+(z>.176?.0036:.0012)],[S-k,T],[S,-.002]][g+_]:[_?S:-S,.005];e.put([z,E+H[0],H[1]],z,H[0],Fe.iron)})}),a([0,E,0],()=>e.turned([0,E,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Fe.iron,n?8:5)),n)for(let g of[.046,.118])a([g,E,.004],()=>e.turned([g,E,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Fe.iron,7));if(n)for(let g=0;g<5;g++){let y=.105+g*(r-.21)/4;a([y,E,m-.029],()=>e.turned([y,E,m-.029],[0,0,-1],[[0,.008],[.0046,0]],Fe.iron,6))}}let{light:h}=o,c=n?h.tall?30:28:14;for(let[x,E]of[[.001,1],[m-.001,-1]]){e.id=30+E;let w=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],M=0,g=w.map(([p])=>$2(h,c,p));a([h.a,h.y,x],()=>e.net(w.length-1,g[0].length-1,(p,z,S,k)=>{S||(M=k?M+V2(w[k][0]-w[k-1][0],w[k][1]-w[k-1][1]):0),e.put([...g[k][S],x+E*w[k][1]],p*(h.tall?1.05:.75),M,Fe.turned)}));let y=$2(h,c,.001),b=x+E*.003;a([h.a,h.y,x-E*.02],()=>{let p=e.put([h.a,h.y,b],0,0,Fe.pane),z=y.map(([S,k])=>e.put([S,k,b],S-h.a,k-h.y,Fe.pane));for(let S=1;S<z.length;S++)e.index.push(p,z[S-1],z[S])});let _=(p,z,S)=>i(p,z,[S-.0055,S+.0055],E>0?[b-.002,b+.0105]:[b-.0105,b+.002],{r:n?.003:0,id:40,kind:Fe.turned,rows:1,ends:!1});h.tall?(_("y",[h.y-h.tall,h.y+.04+h.w],h.a),_("a",[h.a-h.w,h.a+h.w],h.y+.012)):(_("y",[h.y-h.w,h.y+h.w],h.a),_("a",[h.a-h.w,h.a+h.w],h.y))}let[d,f]=o.hand;for(let[x,E]of[[.001,1],[m-.001,-1]]){e.id=50;let w=(M,g)=>1+(g<.45?(o.ring?.115:.05)*Cr((o.ring?4:6)*M):0);if(a([d,f,x],()=>e.turned([d,f,x],[0,0,E],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Fe.iron,n?20:8,w)),n){let M=f-.118;a([d,M,x],()=>e.turned([d,M,x],[0,0,E],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Fe.iron,18,g=>1/V2(Cr(g)/.62,Oo(g)/1.25)*1)),a([d,M,x],()=>e.turned([d,M+.006,x+E*.0046],[0,0,E],[[0,.0058],[2e-4,0]],Fe.dark,10)),a([d,M,x],()=>e.net(1,1,(g,y)=>e.put([d+(g-.5)*(.004+.004*(1-y)),M-.013+y*.018,x+E*.0048],0,0,Fe.dark)))}if(e.id=50+K2,a([d,f,x+E*.019],()=>e.turned([d,f,x+E*.019],[0,0,E],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Fe.iron,n?12:6)),o.ring){let g=n?20:10,y=Array.from({length:g+1},(b,_)=>{let p=_/g*Ml+nn/2;return[d+.046*Cr(p),f-.046+.006+.046*Oo(p),x+E*(.03-.012*(1-Oo(p)))]});a([d,f-.046,x+E*.03],()=>e.cord(y,b=>.0056+.0026*Oo(nn*b)**4,Fe.iron,n?6:4,null,[0,0,1]))}else{let M=n?15:6,g=Array.from({length:M+1},(y,b)=>{let _=b/M,p=m0(0,_-.8)/.2;return[d-.15*Da(_/.8,1)-.013*Oo(p*nn*.9),f+.01*Oo(_*nn)-.005*_-.016*(1-Cr(p*nn*.9)),x+E*(.034+.01*Oo(Da(1,_*2.2)*nn/2))]});a([d-.07,f,x+E*.04],()=>e.cord(g,y=>y<.001||y>.999?4e-4:.0118-.0052*y+.0022*Oo(nn*Da(1,y/.8))**2,Fe.iron,n?8:5,y=>1+.16*Cr(2*y),[0,0,1]))}}let u=m-.003,v=f+.064;if(i("a",[r-.315,r-.031],[v-.0085,v+.0085],[u-.0085,u],{r:n?.0022:0,id:60+X2,kind:Fe.iron,rows:2}),e.id=61,n){a([r-.315,v,m],()=>e.turned([r-.305,v,m],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Fe.iron,12));let x=r-.165;a([x,v+.012,m-.008],()=>e.cord([[x,v-.024,m+.002],[x,v-.024,m-.012],[x,v-.016,m-.0185],[x,v+.032,m-.0185],[x,v+.04,m-.012],[x,v+.04,m+.002]],.0048,Fe.iron,6,null,[1,0,0]))}}function Lg(e,t,n){let o=El[t.id],{W:r,solid:s,stock:a}=Z2(e,t),i=-xc,m=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Fe.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[m-.038,m+.034],[r-.0275,r-.024],[i-.036,i-.004],{r:.001,id:71,kind:Fe.iron,rows:1}),a("y",[m-.02,m-.009],[r-.04,r-.026],[i-.03,i-.003],{r:.002,id:71,kind:Fe.iron,rows:1}),s([r-.038,m,i-.016],()=>e.cord([[r-.036,m-.014,i-.016],[r-.043,m-.008,i-.016],[r-.046,m+.006,i-.016]],h=>.0045-.0015*h,Fe.iron,5,null,[0,0,1])));let l=es[t.id];e.shift=h=>h,Uf(e,l,t.side,n)}function Q2(e,t,n){let o=aa();t(o,e,!0);let r=o.index.length;t(o,e,!1);let s=o.geometry(),a=s.index.array,i=new ge(a.slice(0,r),1),m=new ge(a.slice(r),1);return s.setIndex(i),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:i,far:null,on:"near",fine:[{error:n,index:m}]}}}var Hg=e=>Q2(e,Rg,.006),Bg=e=>Q2(e,Lg,.006),Dg=`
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
    float bud=drNoise(vec2(az*62.,y*66.+9.)), knob=drNoise(vec2(az*128.+3.,y*132.)); heap*=.70+.36*puff+.12*small+(rear?.20*(bud-.5)+.08*(knob-.5):0.); float in_=heap-y, k=rear?smoothstep(-.0012,.0016,in_):smoothstep(-.004,.005,in_);

    float lit=.40*puff+.26*small+.34*bud+.10*knob-.50*smoothstep(.004,.055,in_)+.06; vec3 body=rear?mix(mix(vec3(.290,.225,.255),vec3(.560,.395,.345),smoothstep(.26,.31,lit)),mix(vec3(.840,.610,.440),vec3(.950,.760,.590),smoothstep(.016,.004,in_)),smoothstep(.40,.44,lit)):mix(vec3(.205,.155,.195),vec3(.330,.250,.270),.6*puff);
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

  float ca=cos(${1.47.toFixed(2)}*open), sa=sin(${1.47.toFixed(2)}*open); r=vec3(ca*r.x-sa*r.z,r.y,sa*r.x+ca*r.z);
  vec3 day=drOut(vec3(uDoorAt.x+ca*p.x-.05*sa,uDoorAt.y+p.y,sa*p.x+.05*ca),r)*1.24+.022*vec3(.94,1.,1.05)*smoothstep(.10,.02,abs(look.x*.72+look.y-.2-.3*own));
  return day*mix(.62,1.,shade);
}
${Vf}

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

`;function j2(e,t,n,o){let r=El[e.id],[s,a]=Y2(e),i=es[e.id],m=(f,u,v,x)=>({value:new ct(f,u,v,x)}),l=new lt({name:n?"door "+e.id+" still":e.paint}),h={uDoorAt:m(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Te(s,a)},uDoorLight:m(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:m(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new Te(...r.straps)},uDoorPale:{value:new K(...r.pale)},uDoorDeep:{value:new K(...r.deep)},uDoorLamp:{value:new K(i.x,i.y,i.z)},uDoorMoves:o};l.onBeforeCompile=f=>{Object.assign(f.uniforms,h,{uWoodTile:ut}),f.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${K2}.?0.:own<${X2}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),f.fragmentShader=ia+Ot+Dg+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},l.customProgramCacheKey=()=>"the doors",t(l);let c=l.onBeforeCompile,d=l.customProgramCacheKey.bind(l);return l.onBeforeCompile=(f,u)=>{c(f,u),f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},l.customProgramCacheKey=()=>d()+"-doors",ga(l,.744,"(1.-smoothstep(.02,.20,uDoorMoves.x))"),l}function J2(e,t,n,o){let r={value:new K},s=Hg(t),a=Bg(t);e.geometry.dispose(),e.geometry=s.geometry,e.material=j2(t,n,!1,r);let i=new Ee(a.geometry,j2(t,n,!0,r));i.name="IQ_door_"+t.id;for(let[m,l]of[[e,s.lod],[i,a.lod]])Object.assign(m.userData,{lod:l,houseWarp:!0,keepPainted:!0,basic:m.material,doorMoves:r.value,doorHardware:m!==e}),m.receiveShadow=!0;return e.userData.beside=i,o.add(i),[e,i]}var{sin:Ts,cos:p0,PI:_l,max:ep,sqrt:Cg}=Math,As=2*_l;function op(e){let t=[],n=e()*As,o=(s,a,i)=>{let m=Cg(1-a*a);t.push([m*p0(s),a,m*Ts(s),i])};o(n,.9+.08*e(),.68+.13*e());let r=6+Math.floor(e()*1.99);for(let s=0;s<r;s++)o(n+(s+.7*(e()-.5))/r*As,-.02+.32*e(),.8+.18*e());for(let s=0;s<4;s++)o(n+.6+(s+.8*(e()-.5))/4*As,.48+.24*e(),.77+.11*e());for(let s=0;s<2;s++)o(e()*As,.05+.8*e(),.9+.06*e());return t}function Pg(e,t,n,o,r=15){let s=0,a=0,i=0;for(let[m,l,h,c]of e){let d=ep(0,(m*t+l*n+h*o)/c);s+=d**r,d>a?(i=a,a=d):d>i&&(i=d)}return[s**(-1/r),ep(0,1-(a-i)/a/.1)]}var tp=-.06;function np(e,t,n,o,r,s){let a=(l,h,c)=>{let d=p0(h)*p0(l),f=Ts(h),u=p0(h)*Ts(l),[v,x]=Pg(e,d,f,u),E=1+.012*Ts(9*d+5*f+e[0][3]*40)*Ts(7*u-8*f+e[1][3]*50);r(d*v*E,f*v*E,u*v*E,x,c)};for(let l=0;l<n;l++)for(let h=0;h<t;h++)a((h+l%2*.5)/t*As,tp+(_l/2-tp)*l/n,l);a(0,_l/2,n);for(let l=0;l+1<n;l++)for(let h=0;h<t;h++){let c=(h+1)%t,d=o+l*t;l%2?s.push(d+h,d+t+h,d+t+c,d+h,d+t+c,d+c):s.push(d+h,d+t+h,d+c,d+c,d+t+h,d+t+c)}let i=o+(n-1)*t,m=o+n*t;for(let l=0;l<t;l++)s.push(i+l,m,i+(l+1)%t)}var rp=`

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
  float line = (.050 + .10 * slow) * smoothstep(.02, .30, lee + .30 * slow) - .26 * (1. - smoothstep(.02, .30, lee + .30 * slow)), shade = .70 * smoothstep(.18, .62, lee) * over, scoop = (.62 + .5 * slow) * smoothstep(.40, .95, sea + .5 * slow) * over, tail = (.60 + .6 * slow) * smoothstep(.62, .98, -sea + .3 * slow);
  float foot_ = 1. - smoothstep(line - k, line + k, t + .10 * fine), shade_ = step(.02, shade) * (1. - smoothstep(shade - k, shade + k, edge)), scoop_ = step(.02, scoop) * (1. - smoothstep(scoop - k, scoop + k, edge)), tail_ = step(.02, tail) * (1. - smoothstep(tail - k, tail + k, edge));
  float torn = wsNoise(vec3(p.xz * 27., 9.)), light = .20 * smoothstep(.47, .66, torn) * (.5 + wsNoise(vec3(p.xz * 83., 4.))), foam = step(.02, light) * (1. - smoothstep(light - k, light + k, abs(t - .20 + .4 * (.26 * rough + .16 * fine)))) * (1. - smoothstep(.0012, .0022, dry));
  if (max(max(dry < .0004 ? 0. : max(foot_, shade_), max(scoop_, tail_) * step(.0004, dry)), foam) < .5) discard;
  vec3 c = mix(vec3(.470, .325, .195), vec3(.525, .365, .215), step(.5, wsNoise(vec3(p.x * 34. + p.z * 21., p.z * 9. - p.x * 15., 3.)))); c = mix(c, vec3(.745, .540, .300), tail_ * (1. - scoop_));
  c = mix(c, vec3(.300, .200, .140), shade_); c = mix(c, vec3(.150, .100, .078), foot_); return mix(c, vec3(.880, .870, .800), .9 * foam);
}
`;var{sin:Pr,cos:fr,PI:Ng,hypot:rn,abs:zl,max:ap}=Math,ko=2*Ng,jt=[10,-1],Ca={near:620,far:1e3,last:88,big:96},ip=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],sp=9,Wg=8,Kt=28;function Og(e,t){if(ip.some(([r,s,a])=>rn(e-r,t-s)<a))return 0;let n=e-Ze.centre[0],o=t-Ze.centre[1];return zl(n*Ze.axis[0]+o*Ze.axis[1])<3.4&&zl(o*Ze.axis[0]-n*Ze.axis[1])<.95?0:1}function cp(e,t,n=()=>!1,o=!1,r=null){let s=7610,a=()=>{s=s+1831565813|0;let z=Math.imul(s^s>>>15,1|s);return z=z+Math.imul(z^z>>>7,61|z)^z,((z^z>>>14)>>>0)/4294967296},i=[],m=[],l=[],h=[],c=[],d=[],f=(z,S)=>{let k=e(z,S);return k??null},u=0,v=0;function x(z,S,k,T,H=.72,P=!1,R=!1){let C=f(z,S),L=a()*.3,A=.62+.28*a(),B=.56+.34*a(),D=(u*.618034+.21)%1,N=op(a);if(C===null||C<t-.34||C>t+.3||n(z,S,k)||!R&&!Og(z,S)||d.some(([J,ae,ce])=>rn(z-J,S-ae)<H*(k+ce)))return!1;if(d.push([z,S,k]),P)return u++,!0;let q=k>.115,W=k>.06,Y=q?o?26:34:W?o?12:22:o||k<.022?8:12,j=q?o?7:11:W?o?5:7:o||k<.022?3:5,$=fr(T),ne=Pr(T),X=i.length/3,oe=k>.13&&!R?new Array(Kt).fill(0):null;if(np(N,Y,j,X,(J,ae,ce,re)=>{let ee=k*J,I=k*A*ce,Z=z+$*ee-ne*I,F=S+ne*ee+$*I,O=C-(R?.3:.24)*k+k*B*(ae+L*J*.5);if(i.push(Z,O,F),oe){let U=Math.round((Math.atan2(F-S,Z-z)/ko+1)*Kt)%Kt;oe[U]=Math.max(oe[U],rn(Z-z,F-S))}m.push(k),l.push(D,re),h.push(O-(f(Z,F)??C))},c),oe){let J=i.length/3,ae=Math.atan2(S-jt[1],z-jt[0]);for(let ce=0;ce<Kt;ce++)oe[ce]||(oe[ce]=(oe[(ce+Kt-1)%Kt]+oe[(ce+1)%Kt])/2||k*.8);for(let ce=0;ce<4;ce++)for(let re=0;re<Kt;re++){let ee=re/Kt*ko,I=[-.6,0,.5,1][ce],Z=ap(0,-(fr(ee)*.866+Pr(ee)*.5)),F=oe[re]*(ce?.96:.66)+ap(0,I)*(.022+.1*k+.42*k*Z),O=z+fr(ee)*F,U=S+Pr(ee)*F,ie=f(O,U)??C;i.push(O,ie+.0045,U),m.push(k),l.push(-1.5-.49*fr(ee-ae),I),h.push(Z)}for(let ce=0;ce<3;ce++)for(let re=0;re<Kt;re++){let ee=J+ce*Kt+re,I=J+ce*Kt+(re+1)%Kt;c.push(ee,I,ee+Kt,I,I+Kt,ee+Kt)}}return u++,q&&v++,!0}let E=z=>{let S=fr(z),k=Pr(z),T=12,H=12;for(;H<60;){let P=f(jt[0]+S*H,jt[1]+k*H);if(P===null||P<t)break;T=H,H+=.4}if(H>=60)return null;for(let P=0;P<9;P++){let R=(T+H)/2,C=f(jt[0]+S*R,jt[1]+k*R);C!==null&&C>=t?T=R:H=R}return[jt[0]+S*T,jt[1]+k*T]},w=r?[-1,1].map(z=>Math.atan2(r.z+z*3.1-jt[1],r.x+1.4-jt[0])):[],M=z=>w.slice(0,2).some(S=>zl(Math.atan2(Pr(z-S),fr(z-S)))<.26);for(let z=0;z<sp;z++){let S=(z+.5+.62*(a()-.5))/sp*ko;(!r||!M(S))&&w.push(S)}for(let z of w){let S=E(z),k=E(z+.015);if(!S||!k)continue;let T=rn(k[0]-S[0],k[1]-S[1])||1,H=[(k[0]-S[0])/T,(k[1]-S[1])/T],P=[H[1],-H[0]],R=Math.atan2(H[1],H[0]),C=(D,N)=>[S[0]+H[0]*D+P[0]*N,S[1]+H[1]*D+P[1]*N],L=.135+.055*a(),A=a()<.5?-1:1,B=-.2+.2*a();if(x(...C(0,B),L,R+.8*(a()-.5))){x(...C(A*L*(1.34+.3*a()),B+.02+.16*a()),L*(.62+.22*a()),R+1.4*(a()-.5)),x(...C(-A*L*(1.2+.4*a()),B+.12+.18*a()),L*(.4+.2*a()),a()*ko),a()<.75&&x(...C(A*L*(1.9+.8*a()),.1+.4*a()),L*(.38+.22*a()),a()*ko),a()<.6&&x(...C(-A*L*(2.6+1.6*a()),.28+.5*a()),L*(.45+.25*a()),a()*ko);for(let D=0;D<4;D++){let N=(a()+a()+a()-1.5)*1.5;x(...C(N,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*ko,.9,o&&D%2>0)}}}let g=0;for(let[z,S,k]of d.filter(([,,T])=>T>.13))for(let T=0;T<Wg;T++){let H=a()*ko,P=k*(.86+.75*a()),R=.009+.012*a(),C=z+fr(H)*P,L=S+Pr(H)*P,A=a()*ko,B=u,D=o&&T%2>0;x(C,L,R,A,.3,D)&&(d.pop(),u=B,D||g++)}{let z=d.length?w.map(S=>Math.atan2(Pr(S),fr(S))).sort((S,k)=>S-k):[];z.forEach((S,k)=>{let T=z[k+1]??z[0]+ko,H=E(S),P=E(T),R=E((S+T)/2);if(!H||!P||!R||rn(H[0]-R[0],H[1]-R[1])+rn(P[0]-R[0],P[1]-R[1])<11)return;let C=(N,q,W,Y)=>{let j=S+(T-S)*N,$=E(j),ne=E(j+.015),X=a()*ko;if(!$||!ne||M(j))return!1;let oe=rn(ne[0]-$[0],ne[1]-$[1])||1;return x($[0]+(ne[1]-$[1])/oe*W,$[1]-(ne[0]-$[0])/oe*W,q,X,Y)},L=.5+.12*(a()-.5),A=.078+.034*a(),B=-.16+.16*a(),D=A/rn(H[0]-P[0],H[1]-P[1]);C(L,A,B,.72),C(L+1.5*D,A*(.52+.2*a()),B+.05,.72),C(L-1.3*D,A*(.34+.16*a()),B+.1+.1*a(),.72);for(let N of[.24])C(N+.08*(a()-.5),.04+.03*a(),-.18+.3*a(),1)})}let y=(z,S)=>d.filter(([k,T])=>rn(z-k,S-T)<4),b=(z,S)=>y(z,S).length<13&&y(z,S).every(([k,T])=>y(k,T).length<14);for(let[z,S]of ip){let k=Math.atan2(S-jt[1],z-jt[0]);for(let T=0;T<6;T++){let H=T%3?1:-1,P=H*(.75+1.7*a()*a()),R=E(k+P/20),C=.026+.03*a(),L=-.16+.46*a(),A=a()*ko;if(R){let B=rn(R[0]-jt[0],R[1]-jt[1]),D=R[0]+(R[0]-jt[0])/B*L,N=R[1]+(R[1]-jt[1])/B*L;b(D,N)&&x(D,N,C,A,1.1,o&&T%2>0,!0)}}}let _=new Pe;for(let[z,S,k]of[["position",i,3],["girth",m,1],["worn",l,2],["foot",h,1]])_.setAttribute(z,new Ge(S,k));_.setIndex(c),_.computeVertexNormals();let p=new Ee(_,new lt);return p.name="shore_stones",p.userData.stones=u,p.userData.boulders=v,p.userData.grit=g,p.userData.lain=d,Fg(p.material,t),p}function Fg(e,t){e.customProgramCacheKey=()=>"crag-dark",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Ca.far/Ca.last).toFixed(2)}, ${(Ca.far/Ca.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Ca.near}., ${Ca.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+Eu+rp+n.fragmentShader.replace("#include <color_fragment>",`
      if (vCrag.x < -.5) diffuseColor.rgb = cragHollow(vCragAt, vCrag.z, vCrag.w, (-1.5 - vCrag.x) / .49, vCragAt.y - .0045 - (${t.toFixed(4)})); else
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), mix(.62, .92, smoothstep(.05, .10, vCrag.y)))), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb *= mix(vec3(.40, .40, .49), vec3(1.), sceneVisibility);`)}}function Rs(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,l])=>l.isInterleavedBufferAttribute||l.isInstancedBufferAttribute||l.isGLBufferAttribute||!l.array||l.count!==n))return e;let o=t.map(([,l])=>({bytes:new Uint8Array(l.array.buffer,l.array.byteOffset,l.array.byteLength),size:l.itemSize*l.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),i=[],m=(l,h)=>{for(let{bytes:c,size:d}of o)for(let f=0,u=l*d,v=h*d;f<d;f++)if(c[u+f]!==c[v+f])return!1;return!0};for(let l=0;l<n;l++){let h=2166136261;for(let{bytes:d,size:f}of o)for(let u=l*f,v=u+f;u<v;u++)h=Math.imul(h^d[u],16777619);let c=(h^h>>>15)&s;for(;r[c]>=0&&!m(l,i[r[c]]);)c=c+1&s;r[c]<0&&(r[c]=i.length,i.push(l)),a[l]=r[c]}if(i.length>n*.9)return e;for(let[l,h]of t){let c=new h.array.constructor(i.length*h.itemSize);i.forEach((d,f)=>c.set(h.array.subarray(d*h.itemSize,(d+1)*h.itemSize),f*h.itemSize)),e.setAttribute(l,new ge(c,h.itemSize,h.normalized))}return e.setIndex(new ge(a,1)),e}function kl(e,t){let n=new Pe;for(let[o,r]of Object.entries(e.attributes)){let s=r.itemSize,a=new r.array.constructor(t.length*3*s);t.forEach((i,m)=>a.set(r.array.subarray(i*s,(i+3)*s),m*3*s)),n.setAttribute(o,new ge(a,s,r.normalized))}return n}function lp(e,t,n,o){let r=new Ee(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function fp({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new K;i(),r&&m(),Rs(e.geometry);function i(){let l=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),h=l.attributes.position,c=[],d=-1e9,f=1e9;for(let E=0;E<h.count;E+=3){if([0,1,2].every(g=>(a.fromBufferAttribute(h,E+g).applyMatrix4(s),kc.old(a.x,a.y,a.z))))continue;let w=0,M=0;for(let g=0;g<3;g++)a.fromBufferAttribute(h,E+g).applyMatrix4(s),w+=a.x/3,M+=a.z/3;if(!(w>1.3&&w<3.16&&M>.62&&M<1.56)){c.push(E);continue}for(let g=0;g<3;g++)a.fromBufferAttribute(h,E+g).applyMatrix4(e.matrixWorld),d=Math.max(d,a.y),f=Math.min(f,a.y)}if(d<=-1e8)return;e.geometry.dispose(),e.geometry=kl(l,c),f-=.23;let u=d-f,v=r2(n.w,u,n.d);v.applyMatrix4(new ze().makeBasis(n.x,new K(0,1,0),n.z).setPosition(n.at.x,f+u/2,n.at.z)),v.applyMatrix4(e.matrixWorld.clone().invert());let x=e.material.clone();o(x),a2(x),lp(e,v,x,"IQ_door_step_stone")}function m(){let l=e.geometry.index?e.geometry.toNonIndexed():e.geometry,h=l.attributes.position,c=[],d=[];for(let x=0;x<h.count;x+=3){let E=0,w=0,M=0,g=1e9;for(let b=0;b<3;b++)a.fromBufferAttribute(h,x+b).applyMatrix4(s),E+=a.x/3,w+=a.y/3,M+=a.z/3,g=Math.min(g,a.y);(E>r.x[0]-.08&&E<r.x[1]+.08&&M>r.hinge[1]-.105&&M<r.hinge[1]+.035&&g>r.y[0]-.025&&w>r.y[0]+.01?d:c).push(x)}if(!d.length)return;let f=kl(l,c),u=kl(l,d);for(let x of[f,u])x.computeBoundingSphere(),x.computeBoundingBox();l!==e.geometry&&l.dispose(),e.geometry.dispose(),e.geometry=f;let v=e.material.clone();v.onBeforeCompile=e.material.onBeforeCompile,v.customProgramCacheKey=e.material.customProgramCacheKey,v.color.multiply(new We(...r.tint)),v.name=e.material.name+"_frame",lp(e,u,v,"IQ_rear_door_frame"),Rs(u)}}function up(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,s=[],a=new Int32Array(o.count);for(let M=0;M<o.count;M++){let g=[o.getX(M),o.getY(M),o.getZ(M)],y=g.map(b=>Math.round(b*1e4)).join();r.has(y)||(r.set(y,s.length),s.push(g)),a[M]=r.get(y)}let i=s.length,m=(M,g)=>M<g?M*i+g:g*i+M,l=new Map;for(let M=0;M<n.count;M+=3)for(let g=0;g<3;g++){let y=a[n.getX(M+g)],b=a[n.getX(M+(g+1)%3)];y!==b&&l.set(m(y,b),(l.get(m(y,b))||0)+1)}let h=[...l].filter(([,M])=>M===1).map(([M])=>[Math.floor(M/i),M%i]),c=[...new Set(h.flat())],d=new Map;for(let[M,g]of h){let y=s[M],b=s[g].map((z,S)=>z-y[S]),_=Math.hypot(...b);if(_<2*.004)continue;let p=[];for(let z of c){let S=[s[z][0]-y[0],s[z][1]-y[1],s[z][2]-y[2]],k=(S[0]*b[0]+S[1]*b[1]+S[2]*b[2])/_/_;k*_<.004||(1-k)*_<.004||Math.hypot(S[0]-k*b[0],S[1]-k*b[1],S[2]-k*b[2])<.001&&p.push(z)}p.length&&d.set(m(M,g),p)}if(!d.size)return 0;let f=[],u=[...a],v=[],x=M=>s[u[M]],E=M=>{for(let g=0;g<3;g++){let y=M[g],b=M[(g+1)%3],_=M[(g+2)%3],p=x(y),z=x(b),S=d.get(m(u[y],u[b]))||d.get(M.cut?.[g]);if(!S)continue;let k=z.map((N,q)=>N-p[q]),T=k[0]**2+k[1]**2+k[2]**2,H=N=>((s[N][0]-p[0])*k[0]+(s[N][1]-p[1])*k[1]+(s[N][2]-p[2])*k[2])/T,P=S.map(N=>[H(N),N]).filter(([N])=>N>1e-4&&N<1-1e-4).sort((N,q)=>N[0]-q[0]);if(!P.length)continue;let[R,C]=P[P.length>>1],L=o.count+f.length,A=M.cut?.[g]??m(u[y],u[b]);f.push([y,b,R]),u.push(C);let B=[y,L,_],D=[L,b,_];B.cut=[A,void 0,M.cut?.[(g+2)%3]],D.cut=[A,M.cut?.[(g+1)%3],void 0],E(B),E(D);return}v.push(M[0],M[1],M[2])};for(let M=0;M<n.count;M+=3)E([n.getX(M),n.getX(M+1),n.getX(M+2)]);let w=o.count+f.length;for(let[M,g]of Object.entries(e.attributes)){let y=g.itemSize,b=new t(new g.array.constructor(w*y),y,g.normalized);for(let _=0;_<o.count;_++)for(let p=0;p<y;p++)b.setComponent(_,p,g.getComponent(_,p));f.forEach(([_,p,z],S)=>{let k=o.count+S;for(let T=0;T<y;T++)b.setComponent(k,T,M==="position"?s[u[k]][T]:b.getComponent(_,T)*(1-z)+b.getComponent(p,T)*z)}),e.setAttribute(M,b)}return e.setIndex(new t(new(w>65535?Uint32Array:Uint16Array)(v),1)),f.length}function dp(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(h,c)=>c),s=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<n.count;h++){let c=[n.getX(h),n.getY(h),n.getZ(h)].map(d=>Math.round(d*1e3)).join();o.has(c)?r[s(h)]=s(o.get(c)):o.set(c,h)}for(let h=0;h<t.count;h+=3){let c=s(t.getX(h));r[s(t.getX(h+1))]=c,r[s(t.getX(h+2))]=c}let a=new Map;for(let h=0;h<t.count;h+=3){let c=s(t.getX(h)),d=a.get(c)||a.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);d.n++;for(let f=0;f<3;f++){let u=t.getX(h+f);[n.getX(u),n.getY(u),n.getZ(u)].forEach((v,x)=>{d.lo[x]=Math.min(d.lo[x],v),d.hi[x]=Math.max(d.hi[x],v)})}}let i=h=>{let c=a.get(h),[d,f,u]=c.hi.map((v,x)=>v-c.lo[x]);return c.n<=24&&d<.4&&u<.4&&d>.1&&u>.1&&f>4},m=[];for(let h=0;h<t.count;h+=3)i(s(t.getX(h)))||m.push(t.getX(h),t.getX(h+1),t.getX(h+2));let l=(t.count-m.length)/3;return l&&e.setIndex(new t.constructor(new t.array.constructor(m),1)),l}var mp={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Tl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var h0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Nr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var le={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Pa=new URLSearchParams(location.search).has("embed")&&window.parent!==window,pp=[],hp=e=>{pp.push(e)},zt=e=>{for(let t of pp)t(e);Pa&&window.parent.postMessage({isola:"v1",...e},location.origin)},$g={opening:!1};function vp(e,t,n){return new Promise(o=>{let r=null,s=!1,a=()=>{clearTimeout(i),removeEventListener("message",m),o(r)},i=setTimeout(()=>{s||a()},2500);function m(l){l.origin!==location.origin||!l.data||(l.data.isola==="ack"?(s=!0,$g.opening=!!l.data.opening):l.data.isola==="go"&&(l.data.world instanceof Blob&&(r=l.data.world),a()))}addEventListener("message",m),zt({type:"hello",glb:e,build:t,bytes:n})})}function xp(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new K),s=new Uint8Array(32),a=new K,i=new ge(new Float32Array(o.count*3),3);for(let u=0;u<o.count;u++){let v=Math.round(31*o.getX(u));if(v<0||v>31)return null;o.getY(u)<.99&&(r[v].add(a.fromBufferAttribute(n,u).applyMatrix4(e.matrixWorld)),s[v]++)}if(s.some(u=>u!==8))return null;let m=new K(.006,0,.06),l=new Float32Array(32),h=new K,c=0,d=0,f=0;for(let u=0;u<r.length;u++){let v=Math.max(0,(u-2)/29),x=4*v*(1-v);r[u].multiplyScalar(1/s[u]).addScaledVector(m,Mo.smoothstep(v,.9,1)),u&&(a.subVectors(r[u],r[u-1]),l[u]=l[u-1]+a.length(),a.normalize(),h.addScaledVector(a,v-d),c+=a.y*(x-f)),d=v,f=x}if(Math.abs(c)<.01)return null;for(let u=0;u<o.count;u++){let v=Math.round(31*o.getX(u));i.setXYZ(u,Math.max(0,(v-2)/29),l[v],o.getY(u))}return t.setAttribute("cord",i),{eye:r[2],sag:h.divideScalar(c),tie:m}}var gp=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,yp=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var wp="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Ot.includes(wp))throw new Error("shore-wood: the read in wood-brush.js has changed");var v0=Ot.replace(wp,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:Wr,cos:x0,PI:Ls,abs:To,min:yt,max:ot,hypot:Hs,floor:Rl,sign:jg}=Math,Ke=(e,t,n)=>new K(e,t,n),bp={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Kg=1,Xg=2,Sp=3,Yg=4,Mp=5,Zg=6,Ep=7,_p=8,zp=9,kp=10,Qg=11,Jg=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],ey={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Na=e=>e<=0?0:e>=12?13:e+.5,ty=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Tp=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Ds=(e,t)=>{if(e<0){let o=Ds(0,t),r=Ds(1,t);return o.map((s,a)=>2*s-r[a])}if(e>12){let o=Ds(12,t),r=Ds(11,t);return o.map((s,a)=>2*s-r[a])}if(e===0||e===12){let o=ey[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Jg[To(e-6)][t];return[ty[e],n[0],n[1]]},oy=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Ds(o-1,t))),Fo=(e,t)=>{let n=yt(12.99999,ot(0,t*13)),o=yt(11,ot(0,n<1.5?0:Rl(n-.5))),r=Na(o),s=Na(o+1),a=s-r,i=(n-r)/a,m=oy[e],l=(h,c)=>{let d=h?Na(h)-Na(h-1):1.5,f=h<12?Na(h+1)-Na(h):1.5,u=(m[h+1][c]-m[h][c])/d,v=(m[h+2][c]-m[h+1][c])/f;return(u*f+v*d)/(d+f)};return[0,1,2].map(h=>{let c=m[o+1][h],d=m[o+2][h],f=l(o,h)*a,u=l(o+1,h)*a,v=i*i,x=v*i;return(2*x-3*v+1)*c+(x-2*v+i)*f+(3*v-2*x)*d+(x-v)*u})},ny=(e,t)=>e<0?Fo(0,t).map((n,o)=>2*n-Fo(1,t)[o]):e>6?Fo(6,t).map((n,o)=>2*n-Fo(5,t)[o]):Fo(e,t),Nn=(e,t)=>{let n=yt(5,Rl(t)),o=t-n,r=[-1,0,1,2].map(s=>ny(n+s,e));return[0,1,2].map(s=>Tp(r[0][s],r[1][s],r[2][s],r[3][s],o))},Cs=(e,t)=>{let o=Nn(ot(0,e-.004),t),r=Nn(yt(1,e+.004),t),s=Nn(e,ot(0,t-.05)),a=Nn(e,yt(6,t+.05)),i=Ke(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return Ke(a[0]-s[0],a[2]-s[2],a[1]-s[1]).cross(i).normalize().multiplyScalar(-1)},Al=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Fo(4,r)[0]<e?t=r:n=r}return(t+n)/2},Or=.027,g0=(e,t,n=Or)=>{let o=Nn(e,t),r=Cs(e,t);return Ke(o[0]-r.x*n,o[2]-r.y*n,ot(.004,o[1]-r.z*n))},Bs=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Fo(6,r)[0]<e?t=r:n=r}return Fo(6,(t+n)/2)},wt={x:.48,w:.05,y:.058,t:.0175},Ap=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],Rp=wt.y+wt.t+.018;function Lp(e=!1){let{put:t,index:n,mesh:o}=ca(Ke(1,1,1),e,900),[r,s]=bp.c,[a,i]=bp.axis,m=(w,M)=>M?Ke(w.x*a-w.z*i,w.y,w.x*i+w.z*a):Ke(r+w.x*a-w.z*i,.02+w.y,s+w.x*i+w.z*a),l=(w,M,g,y,b)=>b?n.push(w,g,M,w,y,g):n.push(w,M,g,w,g,y),h=(w,M)=>w*20+M,c=(w,M,g=0)=>{let y=ot(0,yt(1,(Bs(ot(-1.2,yt(1.2,w)))[2]-M)/.2)),b=M<wt.y-.01?.3*ot(0,1-ot(0,To(To(w)-wt.x)-wt.w)/.07):0,_=.26*ot(0,yt(1,(To(w)-.8)/.25));return ot(.25,1-.38*y-b-_*(.4+.6*y))},d=e?26:46,f=.0062;for(let w of[1,-1])for(let M=0;M<6;M++)for(let g of[0,1]){let y=e?[0,.5,1]:[0,.33,.67,1],b=[],_=g?[...y.map(p=>[p,-Or-f*.8*(1-p),0]),[1,-Or-f*.8,1]]:[[0,-.001,1],[0,f-.0014,1],...y.map(p=>[p+(p?0:.02),f*(1-p),0])];for(let[p,z,S]of _){let k=[];for(let T=0;T<=d;T++){let H=T/d,P=H,R=yt(6,M+p),C=Nn(P,R),L=Cs(P,R),A=yt(1,yt(P,1-P)*14),B=g?z:z*A,D=Ke(C[0]+L.x*B,C[2]+L.y*B,ot(g?.003:0,C[1]+L.z*B)),N=Ke(0,1,0).addScaledVector(L,-L.y).normalize(),q=g?S?N.clone():L.clone().multiplyScalar(-1):S?N.clone().multiplyScalar(-1).addScaledVector(L,.35):L.clone();q.normalize(),D.z*=w,q.z*=w;let W=C[0],Y=(p-.5)*2,j=Hs(...Fo(M+1,P).map(($,ne)=>$-Fo(M,P)[ne]))/2;k.push(t(m(D),m(q,1),[W,Y*j,S?1:0,h(g?Xg:Kg,M+(w<0?6:0))],[j,1,1.2,g?c(W,C[2])*(S?.62:1):S?.5:1]))}b.push(k)}for(let p=0;p+1<b.length;p++){if(!g&&p===1)continue;let z=g&&p===b.length-2?w>0:w>0!=!!g;for(let S=0;S<d;S++)l(b[p][S],b[p+1][S],b[p+1][S+1],b[p][S+1],z)}}function u(w,M,g,y,b,{r:_=.004,caps:p=[1,1],shade:z=()=>1,h:S=null}={}){let k=e?1:2,T=4*(k+1),H=[],P=[];for(let D=0;D<=M;D++)P.push(g(D/M));let R=0,C=P.map(([D,N],q)=>{let W=P[ot(0,q-1)][0],Y=P[yt(M,q+1)][0],j=Y.clone().sub(W).normalize(),$=N.clone().addScaledVector(j,-N.dot(j)).normalize();return[D,j,$,j.clone().cross($)]}),L=P.reduce((D,N,q)=>D+(q?N[0].distanceTo(P[q-1][0]):0),0),A=(D,N)=>{let[q,W,Y,j]=C[D],[$,ne]=S?S(D/M):[y,b],X=[],oe=yt(_,$*.8,ne*.8),J=N?oe*.45:0;for(let ae=0;ae<4;ae++)for(let ce=0;ce<=k;ce++){let re=(ae+ce/k)*Ls/2,ee=[1,-1,-1,1][ae],I=[1,1,-1,-1][ae],Z=x0(re),F=Wr(re),O=ee*($-oe-J)+Z*oe,U=I*(ne-oe-J)+F*oe,ie=q.clone().addScaledVector(Y,O).addScaledVector(j,U),de=Y.clone().multiplyScalar(Z).addScaledVector(j,F).addScaledVector(W,N*.8).normalize();X.push(t(m(ie),m(de,1),[R-L/2,O,U,w],[$,ne,L/2,z(ie,de)]))}return X},B=yt(.0035,L/M*.3);for(let D=0;D<=M;D++)if(D&&(R+=P[D][0].distanceTo(P[D-1][0])),D===0&&p[0])H.push(A(0,-1)),C[0][0]=C[0][0].clone().addScaledVector(C[0][1],B),H.push(A(0,0));else if(D===M&&p[1]){let N=C[M][0].clone();C[M][0]=N.clone().addScaledVector(C[M][1],-B),H.push(A(M,0)),C[M][0]=N,H.push(A(M,1))}else H.push(A(D,0));for(let D=0;D+1<H.length;D++)for(let N=0;N<T;N++)l(H[D][N],H[D][(N+1)%T],H[D+1][(N+1)%T],H[D+1][N]);for(let D of[0,1])if(p[D]){let N=H[D?H.length-1:0],[q,W]=C[D?M:0],Y=W.clone().multiplyScalar(D?1:-1),j=t(m(q),m(Y,1),[(D?1:-1)*L/2,0,0,w],[y,b,L/2,z(q,Y)]);for(let $=0;$<T;$++)D?n.push(j,N[$],N[($+1)%T]):n.push(j,N[($+1)%T],N[$])}}let v=Ke(0,0,1),x=Ke(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],M=w.length-1,g=_=>{let p=yt(M-1e-6,_*M),z=Rl(p),S=p-z,k=H=>w[ot(0,yt(M,H))];return[0,1].map(H=>Tp(k(z-1)[H],k(z)[H],k(z+1)[H],k(z+2)[H],S))},y=_=>.026+.012*ot(0,yt(1,(To(_)-.8)/.3)),b=_=>{let p=g(ot(0,_-.01)),z=g(yt(1,_+.01)),S=Hs(z[0]-p[0],z[1]-p[1]);return[-(z[1]-p[1])/S,(z[0]-p[0])/S]};u(h(Ep,0),e?40:70,_=>{let p=g(_),z=b(_),S=y(p[0]);return[Ke(p[0]+z[0]*S,p[1]+z[1]*S,0),v]},.0175,.03,{r:.006,h:_=>[.0175+.002*ot(0,To(_-.5)*2-.93)/.07,y(g(_)[0])]});for(let _ of[1,-1])u(h(Ep,_>0?1:2),9,p=>{let z=_>0?1:0,S=p*5.9+.05,k=Nn(z,S);return[Ke(k[0]-_*(.04-.006*p),k[2]+.012*(1-p),0),v]},.023,.016,{r:.004,shade:p=>c(p.x,p.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,M)=>{let g=Al(w);u(h(Sp,M),e?18:30,y=>{let b=y*2-1,_=To(b)*5.88,p=g0(g,_,Or+.0085);if(_<.9){let z=g0(g,.9,Or+.0085);p.y=ot(p.y,z.y)}return p.z*=jg(b)||1,To(b)<.02&&(p.z=0),[p,Ke(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:y=>c(y.x,y.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,M],g)=>{let y=b=>-.0585+.078*b*b+.002*Wr(g*2.1);u(h(Yg,g),e?6:12,b=>{let _=(b*2-1)*M;return[Ke(_+.008*Wr(g*3),y(_),w*(1-.1*(_/M)**2)),v]},.048,.0065,{r:.0035,shade:(b,_)=>c(b.x,b.y+.03)*(_.y<-.3?.5:1)*(1-.22*ot(0,(To(b.z)-.2)/.06))})});for(let w of[1,-1])u(h(Sp,w>0?10:11),e?10:18,M=>{let g=(M*2-1)*.74,y=Al(g),b=3,_=6;for(let z=0;z<18;z++){let S=(b+_)/2;Nn(y,S)[2]<.029?b=S:_=S}let p=g0(y,b,Or+.021);return p.y=.029,p.z*=w,[p,x]},.0125,.0065,{r:.003,shade:M=>c(M.x,M.y)});for(let w of[1,-1]){let M=Al(w*wt.x),g=4,y=6;for(let _=0;_<18;_++){let p=(g+y)/2;Nn(M,p)[2]<wt.y?g=p:y=p}let b=g0(M,g,Or+.004).z;u(h(_p,w>0?1:0),12,_=>[Ke(w*wt.x,wt.y+.003*x0((_-.5)*Ls),(_*2-1)*b),Ke(1,0,0)],wt.w,wt.t,{r:.006,shade:(_,p)=>(p.y<-.3?.42:1)*(1-.34*ot(0,(To(_.z)-.28)/.13))});for(let _ of[1,-1]){let p=Bs(w*wt.x);u(h(_p,2+(w>0?2:0)+(_>0?1:0)),6,z=>{let S=z*Ls/2,k=p[2]-wt.y-.012;return[Ke(w*wt.x,wt.y+wt.t+.004+k*(1-x0(S))*.92,_*(b-.004-.07*(1-Wr(S))+.01*z)),Ke(1,0,0)]},.0095,.009,{r:.003,h:z=>[.0095,.007+.009*Wr(z*Ls)],shade:()=>.86})}}for(let w of[1,-1]){let M=(g,y,b)=>{let _=g,p=Fo(6,_),z=Cs(_,5.9),S=Hs(z.x,z.z)||1,k=Ke(z.x/S,0,z.z/S);return Ke(p[0]+k.x*y,p[2]+b,ot(.012,p[1]+k.z*y)*w)};u(h(Mp,w>0?0:1),e?30:54,g=>{let y=Cs(g,5.9),b=Hs(y.x,y.z)||1;return[M(g,-.0145,.0275),Ke(y.x/b,.12,w*y.z/b)]},.0295,.0265,{r:.007,shade:(g,y)=>{let b=y.z*w<-.3;return y.y<-.4?.5:b?.74:1}}),u(h(Zg,w>0?0:1),e?30:54,g=>{let y=Cs(g,5.8),b=Hs(y.x,y.z)||1;return[M(g,.0065,-.0165),Ke(0,1,0).addScaledVector(Ke(y.x/b,0,w*y.z/b),-.12)]},.0125,.0085,{r:.006,shade:(g,y)=>y.y<-.4?.72:1})}for(let[w,M,g]of[[1,.945,1.225],[-1,.93,1.262]]){let y=e?5:9,b=e?4:8,_=S=>ot(.003,Bs(w*S)[1]-.03),p=(S,k)=>Bs(w*S)[2]+.03+.008*(1-k*k),z=[];for(let S=0;S<=y;S++){let k=M+(g-M)*S/y,T=[];for(let H=0;H<=b;H++){let P=H/b*2-1,R=S===0?.035*(1-P*P):.035*(1-P*P)*(1-S/y)**2;T.push(t(m(Ke(w*(k+R),p(k,P),P*_(k))),m(Ke(0,1,.06*P).normalize(),1),[w*(k+R),P*_(k),0,h(zp,w>0?0:1)],[_(k),1,1.3,1-.3*ot(0,To(P)-.72)/.28]))}z.push(T)}for(let S=0;S<y;S++)for(let k=0;k<b;k++)l(z[S][k],z[S][k+1],z[S+1][k+1],z[S+1][k],w<0);u(h(zp,w>0?2:3),e?6:12,S=>{let k=S*2-1;return[Ke(w*(M+.035*(1-k*k)),p(M,k)-.01,k*(_(M)+.006)),x]},.0125,.007,{r:.004,shade:(S,k)=>k.y<-.3?.5:.95})}for(let w of[1,-1]){let g=Bs(.15),y=g[2]+.054,b=w*(g[1]-.016);u(h(Mp,w>0?2:3),4,p=>[Ke(.15+(p-.5)*.17,y+.0045,b),v],.023,.0085,{r:.005});let _=p=>{let z=(p-.5)*1.36*Ls;return Ke(.15+.024*Wr(z)*(1+.1*To(p-.5)*2),y+.052-.03*x0(z),b)};u(h(kp,0),e?9:16,p=>[_(p),v],.0052,.0046,{r:.0044}),u(h(kp,1),2,p=>[Ke(.15,y+.008+.016*p,b),v],.0064,.0064,{r:.006})}return Ap.forEach(([w,M,g,y],b)=>u(h(Qg,b),e?9:22,_=>[Ke(w+(g-w)*_,Rp+.002*Wr(_*3.1),M+(y-M)*_),v],.015,.015,{r:.0145,shade:(_,p)=>p.y<-.5?.55:1,h:_=>{let p=ot(0,yt(1,(_-.7)/.13)),z=p*p*(3-2*p),S=ot(0,(_-.965)/.035);return[(.0125+.0025*yt(1,_/.08))*(1-z)+.05*z*(1-.22*S*S),.015*(1-z)+.0052*z]}})),o()}var Pn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},ry=[.17,-.92],Hp=v0+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${ry.map(Pn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${Pn(wt.y+wt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${Pn(wt.w)}-abs(abs(q.x)-${Pn(wt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${Pn(Rp)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${Ap.map(([e,t,n,o])=>`{ float f=(q.x-(${Pn(e)}))/${Pn(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${Pn(t)})-(${Pn(o-t)})*f)); }`).join(`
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
`;var Qe={c:{value:new K(0,.02,0)},axis:{value:new Te(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Bp(e,t={value:.02}){Qe.level=t,e.then(n=>{Qe.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let s of n.polygon)for(let a of n.polygon){let i=a[0]-s[0],m=a[1]-s[1],l=i*i+m*m;l>o&&(o=l,r=[i,m])}Qe.axis.value.set(r[0],r[1]).normalize(),Qe.ready=!0}).catch(()=>{})}var Wa=e=>2*Math.PI/e;function Dp(e,t=Qe.level.value){Qe.heave.value=t-.02+.02*Math.sin(e*Wa(4.3))+.008*Math.sin(e*Wa(3.1)+1.3),Qe.roll.value=.021*Math.sin(e*Wa(4.7)+.7)+.009*Math.sin(e*Wa(3.3)),Qe.pitch.value=.012*Math.sin(e*Wa(3.9)+2)+.005*Math.sin(e*Wa(5)+.4)}function Cp(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&xp(t),r={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=a=>{s&&s.call(e,a),Object.assign(a.uniforms,{uBoatC:Qe.c,uBoatAxis:Qe.axis,uBoatHeave:Qe.heave,uBoatRoll:Qe.roll,uBoatPitch:Qe.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(a.uniforms,{uBoatSea:Qe.level,uWoodTile:ut,uBoatLow:Qn,uBoatNone:Yo});let i=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";a.vertexShader=i+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?gp:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=i+(n?"":la+Hp)+a.fragmentShader.replace("#include <opaque_fragment>",(o?yp:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:Wn,cos:y0,PI:ay,abs:w0,min:sy,max:iy}=Math,an=(e,t,n)=>new K(e,t,n),Ll=ay*2,co={s:[-2.735,2.7],t:.446,top:.342,thick:.058},sn={t:.335,w:.083,y:[.118,.283]},Xt={t:.372,w:.078,y:[.34,.418]},cn={r:.086,top:.876,foot:-1.25},ln={r:.097,top:.868,tie:.735},Hl={s:.092,t:.052,foot:-1.15},go={s:.128,w:.04,y:[.04,.116],t:.7},ur={s:-2.894,w:.146,t:.392,top:.186},Np=200,Bl=150,Dl=100,cy=()=>{let e=[],[t,n]=co.s,o=29,r=t,s=Array.from({length:o},(m,l)=>.15+.062*Jn(l+3)),a=Array.from({length:o-1},(m,l)=>.007+.01*Jn(l+71)),i=(n-t-a.reduce((m,l)=>m+l,0))/s.reduce((m,l)=>m+l,0);return s.forEach((m,l)=>{e.push({s:r+m*i/2,w:m*i/2,k:l}),r+=m*i+(a[l]||0)}),e};function Wp(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:s}=ca(an(1,1,1),e,Np),[a,i]=Ze.centre,[m,l]=Ze.axis,h=an(m,0,l),c=an(-l,0,m),d=an(0,1,0),f=(M,g,y)=>an(a+m*M-l*g,y,i+l*M+m*g),u=1;for(let M of[-1,1])t(u++,f(co.s[0]+.035,M*sn.t,(sn.y[0]+sn.y[1])/2),f(co.s[1]-.04,M*sn.t,(sn.y[0]+sn.y[1])/2),d,(sn.y[1]-sn.y[0])/2,sn.w,{rows:14,r:.012,dark:(g,y)=>g>.02?.62:y*M>0?.8:.92});u=10;for(let{s:M,w:g,k:y}of cy()){let b=z=>Jn(y*7+z)-.5,_=co.top-co.thick/2+.004*b(1),p=co.t;t(u++,f(M+.006*b(2),-p+.02*b(3),_+.003*b(4)),f(M-.006*b(2),p+.02*b(5),_-.003*b(4)),h,g,co.thick/2,{rows:9,r:.009,dark:(z,S,k,T)=>w0(k)>p-.014?.5:(w0(T)>.5?.5:1)*(S>0?.55:1)})}u=50;for(let M of[-1,1]){let g=M<0?.42:-.36,y=(Xt.y[0]+Xt.y[1])/2;for(let[b,_]of[[co.s[0]-.012,g-.004],[g+.004,co.s[1]+.012]]){let p=Jn(u*3)-.5;t(u++,f(b,M*Xt.t+.006*p,y),f(_,M*Xt.t-.006*p,y+.003*p),c,Xt.w,(Xt.y[1]-Xt.y[0])/2,{rows:16,r:.013,dark:(S,k)=>k>.01?.66:1});let z=Math.round((_-b)/.85);for(let S=0;S<z;S++)n(f(b+(_-b)*(S+.5)/z+.05*(Jn(u*5+S)-.5),M*Xt.t,Xt.y[1]-6e-4),d,u*9+S-450)}}u=60;for(let M of[-1,1])for(let g of[-1,1])t(u++,f(M*Ze.end[0],g*Ze.end[1],Hl.foot),f(M*Ze.end[0],g*Ze.end[1],sn.y[0]+.004),h,Hl.s,Hl.t,{rows:6,r:.012,dark:(y,b,_)=>_>.52?.62:1});for(let M of[-1,1])t(u++,f(M*go.s,-go.t-.012*M,(go.y[0]+go.y[1])/2),f(M*go.s,go.t-.01*M,(go.y[0]+go.y[1])/2),h,go.w,(go.y[1]-go.y[0])/2,{rows:9,r:.01,dark:(g,y,b)=>w0(b)<.44?.52:1});let v=60;for(let M of[-1,1])for(let g of[-1,1])n(f(M*(go.s+go.w-4e-4),g*Ze.middle,.078),h.clone().multiplyScalar(M),v++);u=66,t(u++,f(co.s[0]+.023,-.417,.112),f(co.s[0]+.023,.417,.112),d,.171,.02,{rows:4,r:.006,dark:M=>M>.15?.5:M<-.02?.7:.88}),t(u++,f(ur.s,-ur.t,ur.top-.12),f(ur.s-.008,ur.t-.012,ur.top-.124),h,ur.w,.12,{rows:4,r:.017,wear:1.4,dark:(M,g)=>M>ur.w-.03?.56:g>.02?.74:1}),u=Dl;let x=[[.01,-.006],[-.008,.01]];[-1,1].forEach((M,g)=>t(u++,f(0,M*Ze.middle,cn.foot),f(x[g][0],M*Ze.middle+x[g][1],cn.top-.02*g),h,cn.r,cn.r,{round:!0,taper:.045,rows:14,r:.014,dark:(y,b,_)=>{let p=(cn.foot+cn.top)/2+_;return p<.42&&p>.1&&b*M<0?.74:1}}));let[E,w]=Ze.mooring;t(u++,f(E,w,cn.foot),f(E-.004,w+.006,ln.top),h,ln.r,ln.r,{round:!0,taper:.03,rows:14,r:.016,dark:(M,g,y)=>{let b=(cn.foot+ln.top)/2+y;return w0(b-ln.tie+.03)<.075?.66:1}});{let g=e?40:76,y=e?5:8,b=ln.r*.985+.0135*.82,_=2.62,p=Math.atan2(.48-w,2.645-E),z=[],S=0,k=null,T=null;for(let R=0;R<=g;R++){let C=R/g,L=p-C*_*Ll,A=an(E+y0(L)*(b+.004*Wn(C*40)),w+Wn(L)*(b+.004*Wn(C*40)),ln.tie-.003-C*_*.0135*1.92+.004*Wn(L*2+1));z.push(A)}{let R=z[g],C=p-_*Ll,L=an(y0(C),Wn(C),0),A=an(Wn(C),-y0(C),0);for(let B=1;B<=10;B++){let D=B/10;z.push(R.clone().addScaledVector(L,.016*Wn(D*2.4)).addScaledVector(A,.04*Wn(D*1.6)).add(an(0,0,-.19*D*(.45+.55*D))))}}let H=[];z.forEach((R,C)=>{let L=f(R.x,R.y,R.z),A=z[sy(C+1,z.length-1)],B=z[iy(C-1,0)],D=f(A.x,A.y,A.z).sub(f(B.x,B.y,B.z)).normalize(),N=an(0,0,0);T=(T||d.clone()).addScaledVector(D,-(T||d).dot(D)).normalize(),N.crossVectors(D,T),k&&(S+=L.distanceTo(k)),k=L;let q=C===z.length-1,W=C>z.length-3?1.22:1;for(let Y=0;Y<y;Y++){let j=Y/y*Ll,$=T.clone().multiplyScalar(y0(j)).addScaledVector(N,Wn(j));H.push(o(L.clone().addScaledVector($,.0135*(q?.55:W)),$,[S,j,0,Bl],[.0135,.0135,1,C<g?.86:1]))}});for(let R=0;R+1<z.length;R++)for(let C=0;C<y;C++){let L=H[R*y+C],A=H[R*y+(C+1)%y],B=H[(R+1)*y+C],D=H[(R+1)*y+(C+1)%y];r.push(L,A,B,A,D,B)}let P=(z.length-1)*y;for(let R=1;R+1<y;R++)r.push(H[P],H[P+R+1],H[P+R])}return s()}var Pp=[.04,-.92],ly=v0+`
uniform float uPierLow, uPierNone, uPierHour;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${Pp[0]},${Pp[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Xt.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Xt.t-Xt.w).toFixed(4)}+lean.y*up),${(Xt.t-Xt.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${Ze.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(cn.top-.02).toFixed(3)}-y)); if(q.y<${Ze.middle}) in_=max(in_,${cn.r}-length(a-lean*t));
  a=q-vec2(${Ze.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${ln.top.toFixed(3)}-y)); if(q.y<${Ze.mooring[1]}) in_=max(in_,${ln.r}+.012*step(abs(t-${(ln.tie-co.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${Np-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${Bl-.5}&&id<${Bl+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${Dl-.5}&&id<${Dl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
  if(at.y<${(co.top+.012).toFixed(3)}&&at.y>${(co.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
  c*=mix(vec3(1.),mix(round_?vec3(.590,.560,.635):vec3(.560,.545,.690),vec3(1.12,1.08,.99),lit),day);

  float last=smoothstep(.19,.24,uPierHour)*(1.-smoothstep(.31,.38,uPierHour)); if(last>0.&&(kerb||round_)){ float west=dot(normalize(n),normalize(vec3(-.90,.12,-.42))),e_=round_?smoothstep(.70-fw,.70+fw,west+.22*(slow-.5)):smoothstep(.42-fw,.42+fw,west)*.75+step(.5,n.y)*(1.-smoothstep(.010+.012*slow-soft,.010+.012*slow+soft,arris));
    c=mix(c,c*vec3(2.60,1.50,1.05)+vec3(.120,.040,.016),.80*last*min(1.,e_)*(1.-.75*end)*smoothstep(.30,.38,bnNoise(vec2(o.x*2.3+id,3.)))); }
  if(plank) c*=1.-.55*step(.5,n.y)*(1.-smoothstep(.006-soft,.006+soft,${(Xt.t-Xt.w).toFixed(4)}-abs(q.y)+.006*(slow-.5)));


  float low=(round_?smoothstep(.46,.20,at.y):smoothstep(.30,.10,at.y))+.35*(1.-h.w)+.25*smoothstep(.2,.9,-n.z),moss=smoothstep(.70,.72+soft*3.,bnNoise(vec2(o.x*5.,s*37.)+id)*.50+rag*.22+.42*low)*step(n.y,.35)*(1.-end);
  c=mix(c,vec3(.150,.168,.056)*(.75+.5*rag),moss*.50*fine);

  float soak=at.y-sea+.040*(coarse-.5)+.012*(rag-.5),tall=round_?.135:.082,k=soft+.0015,wet=1.-smoothstep(tall-k,tall+k,soak);
  c=mix(c,silver*1.24,.55*(1.-smoothstep(tall+.013-k,tall+.013+k,soak))*(1.-wet)*smoothstep(.36,.42,slow));
  c=mix(c,c*vec3(.50,.52,.53),wet); float weed=1.-smoothstep(tall*.46-k,tall*.46+k,soak+.050*(bnNoise(vec2(s*24.,id))-.5)); c=mix(c,mix(vec3(.085,.105,.048),vec3(.165,.190,.066),smoothstep(.50,.56,rag)),weed*.78);
  c=mix(c,vec3(.200,.225,.215),near*(1.-smoothstep(.0012,.0030,abs(at.y-sea-.010-.004*(coarse-.5))))*smoothstep(.40,.46,slow)*.7);
  return c*shade;
}
`;function Op(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:ut,uPierLow:Qn,uPierNone:Yo,uPierHour:yi}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+nu+la+ly+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-last-light"}function Fp(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let a=1.538,i=.31,m=a+i,l=0;for(let h=0;h<o.count;h++){let c=o.getY(h)*s[5]+s[13];if(c>m||c<a-.002)continue;let d=o.getX(h)*s[0]+o.getZ(h)*s[8]+s[12],f=o.getX(h)*s[2]+o.getZ(h)*s[10]+s[14],u=a-t(d,f)+.045;if(!(u<=0||u>.61)){if(o.setY(h,o.getY(h)-u*(m-c)/(i*s[5])),r){let v=r.getX(h),x=r.getY(h)/(1+u/i),E=r.getZ(h),w=1/Math.max(1e-4,Math.sqrt(v*v+x*x+E*E));r.setXYZ(h,v*w,x*w,E*w)}l++}}return l&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),l}function Ip(e,t,n,o,r,s){let a=e.position,i=e._root3q,m=o.elements,l=a.array,h=i.array;if(!(l instanceof Int16Array&&a.normalized&&h instanceof Int16Array))return()=>null;let c=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,d=a.offset||0,f=n.x/32767,u=n.y/32767,v=n.z/32767,x=m[0]/32767,E=m[5]/32767,w=m[10]/32767,M=r<=2.04?[2.04]:[1,4,8];function g(y,b,_,p,z,S,k){for(let T=y;T<b;T++){let H=t[T],P=t[T+1];if(H===P)continue;let R=h[H*4+3]*(8/32767);if(!R)continue;let C=m[12]+h[H*4]*x,L=m[13]+h[H*4+1]*E,A=m[14]+h[H*4+2]*w,B=(h[4*H]+32768>>11)*32+(h[4*H+2]+32768>>11),D=_[B];if(!D){D=new Float64Array(2+M.length*4);for(let X=0;X<D.length;X+=2)D[X]=1/0,D[X+1]=-1/0;_[B]=D,D.number=p.push(D)-1}k[T-y]=D.number,z[0]=Math.min(z[0],C),z[2]=Math.min(z[2],A),S[0]=Math.max(S[0],C),S[2]=Math.max(S[2],A);let N=0,q=0,W=0,Y=0,j=0,$=0;for(let X=H*c+d,oe=P*c+d;X<oe;X+=c){let J=l[X],ae=l[X+2];N=Math.min(N,J),q=Math.max(q,J),W=Math.min(W,ae),Y=Math.max(Y,ae);let ce=l[X+1];j=Math.min(j,ce),$=Math.max($,ce)}let ne=u*Math.min(1,R);D[0]=Math.min(D[0],L+j*ne),D[1]=Math.max(D[1],L+$*ne);for(let X=0;X<M.length;X++){let oe=Math.min(R,M[X]),J=2+X*4;D[J]=Math.min(D[J],C+N*f*oe),D[J+1]=Math.max(D[J+1],C+q*f*oe),D[J+2]=Math.min(D[J+2],A+W*v*oe),D[J+3]=Math.max(D[J+3],A+Y*v*oe)}}}return(y,b)=>{let _=[],p=M.map(()=>[]),z=[1/0,0,1/0],S=[-1/0,0,-1/0],k=new Uint16Array(b-y);g(y,b,[],_,z,S,k);for(let T of _)for(let H=0;H<M.length;H++){let P=new Ye,R=2+H*4;P.min.set(T[R]-.39,T[0]-.19,T[R+2]-.39),P.max.set(T[R+1]+.39,T[1]+.02,T[R+3]+.39),p[H].push(P)}return{min:z,max:S,groups:p,knobs:s,tileOf:k}}}var qp=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),Gp={path_shale:.08,path_grass:.07,rod_fittings:.08},Ps=[],Oa=new xn;function Up(e){return Ps.length=0,e.traverse(t=>{t.isMesh&&(Gp[t.name]||t.userData.within)&&Ps.push(t)}),Ps}function Cl(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Oa.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(Oa.center.x-t.x,Oa.center.z-t.z)-Oa.radius>e.userData.within:Oa.center.distanceTo(t)-Oa.radius>Gp[e.name]*n}function Vp(e,t,n,o=()=>null,r=()=>[],s=null,a=()=>null,i=()=>null){let m=new ze,l=new Wt,h=[],c=new ze,d=new Wt,f=new K,u=new Te,v=0,x=[];function E(S,k,T,H){let P=x[v-1]||={at:new ze().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return k&&P.look&&P.at.equals(S)&&P.block===T&&P.bank===H&&(!T||T.solid)||(P.n++,P.at.copy(S),P.look=k,P.block=T,P.bank=H),P.n}let w=Ai(new ze),M=new Map;function g(S,k){if(!S||!k)return S||k||null;let T=M.get(k);return(!T||T.bank!==S)&&M.set(k,T={bank:S,hides:H=>S.hides(H)||k.hides(H)}),T}function y(){for(;h.length;)h.pop().isolaOccluded=!1}function b(S,k=!1){if(s)for(let T of s.bodies)T.mesh.isolaRanges=!k&&S>0&&T.shown?.[S-1]||null;for(let T of t)T.mesh.isolaRanges=S>0&&T.runs?.[S-1]?.live?T.runs[S-1]:null}let _=e.onBeforeRender,p=e.onAfterShadows,z=e.onAfterRender;return e.onBeforeRender=function(S,k,T){_.apply(this,arguments),v++;let H=n.bladeView!==!1&&!n.lodRangeOff&&T.isPerspectiveCamera&&!T.isArrayCamera;H&&l.setFromProjectionMatrix(m.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));let P=H&&n.houseHides!==!1?o(T):null,R=H&&n.bankHides!==!1?i(T):null,C=g(R,P),L=n.bankBodies!==!1&&R?.things||null,A=H&&s?a(T):null,B=E(m,H,P,R);for(let q of t){let{mesh:W,c:Y,width:j}=q;if(!Y.cells)continue;let $=(q.runs||=[])[v-1]||={starts:new Int32Array(Y.cells.first.length),counts:new Int32Array(Y.cells.first.length),count:0,live:!1};if($.live=!n.lodRangeOff,!$.live||!W.visible||W.isolaOccluded)continue;let ne=Y.cells.groups[j];($.sight!==B||$.boxes!==ne||$.culled!==W.frustumCulled||!Cu($.pass,q.pass))&&(Pu(q,ne,H&&W.frustumCulled?l:null,W.frustumCulled?C:null,$),$.sight=B,$.boxes=ne,$.culled=W.frustumCulled,$.pass=q.pass),!$.count&&H&&W.frustumCulled&&(W.isolaOccluded=!0,h.push(W))}let D=null;if(s)for(let q of s.bodies){let{mesh:W}=q,Y=q.shown||=[];H&&q.frame&&q.frame!==D&&(D=q.frame,d.setFromProjectionMatrix(c.copy(q.frame).invert().premultiply(m)),S?.getDrawingBufferSize&&n.roomLevels!==!1?(f.setFromMatrixPosition(T.matrixWorld).applyMatrix4(q.frame),f.grain=Wu.px/(.5*T.projectionMatrix.elements[5]*S.getDrawingBufferSize(u).y)):f.grain=0),H&&W.userData.early&&W.visible&&W.onBeforeRender(S,k,T);let j=H&&n.bodyRuns!==!1&&W.visible&&!W.isolaOccluded?s.pass(q,v-1,q.frame?d:l,q.indoors?A:g(q.frame||qp(W)?null:L,q.house&&P?.solid?n.houseSelf===!1?null:P.self||null:P),q.frame?f:null,A||P&&!P.solid?0:B):null;Y[v-1]=j,j&&!j.count&&(W.isolaOccluded=!0,h.push(W))}if(H&&Ps.length&&S?.getDrawingBufferSize&&n.faint!==!1){f.setFromMatrixPosition(T.matrixWorld);let q=.5*Math.abs(T.projectionMatrix.elements[5])*(S.getRenderTarget()?.height||S.getDrawingBufferSize(u).y);for(let W of Ps)W.visible&&!W.isolaOccluded&&Cl(W,f,q)&&(W.isolaOccluded=!0,h.push(W))}let N=g(L,P?.solid?P:null);if(N)for(let{mesh:q,drift:W}of r())(N===P||!qp(q))&&q.visible&&!q.isolaOccluded&&q.geometry.boundingBox&&N.hides(w.local(q,W))&&(q.isolaOccluded=!0,h.push(q));b(v,!0)},e.onAfterShadows=function(){y(),b(v),p&&p.apply(this,arguments)},e.onAfterRender=function(){z&&z.apply(this,arguments),v=Math.max(0,v-1),b(v)},()=>{y(),v=0,b(0)}}var fy=e=>e!==0&&(e&1)===0,$p=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,jp=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Kp(e,t,n,o,r,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*s.y-r;if(!(a>.05&&a<.8))return 0;for(let i=t;i<t+2;i++)e.setY(i,e.getY(i)-(a+.02)/s.y);return a}function Xp(e,t,n,o,r){let s=1/0,a=-1/0;for(let m=t;m<t+n;m++){let l=e.getY(m);l<s&&(s=l),l>a&&(a=l)}let i=o+s*r;return i>.03&&i<1&&(a-s)*r>.02?i+.02:0}function Yp(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let s=1/0,a=-1/0;for(let i=t;i<t+n;i++){let m=e.getY(i);m<s&&(s=m),m>a&&(a=m)}if(o+s*r>.06||(a-s)*r<.02)return 0;for(let i=t;i<t+n;i++)e.setY(i,e.getY(i)+o/r);return o}function Zp(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let s=3*(t[r]+n[r]-2),a=s+3,i=s-6,m=s-3,l=0,h=0;for(let d=0;d<3;d++){let f=e[s+d]+e[a+d]-e[i+d]-e[m+d],u=e[a+d]-e[s+d];l+=f*f/4,h+=u*u}let c=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(l)));for(let d=0;d<3;d++){let f=(e[s+d]+e[a+d])/2,u=f+c*(f-(e[i+d]+e[m+d])/2),v=.03*(e[a+d]-e[s+d]);e[s+d]=o(u-v),e[a+d]=o(u+v)}}}var uy=.27,dy=.23,Pl=.22;function Qp(e,t,n,o){let r=0,s=[0,0,0,0];for(let a=n;a<o;){if(!fy(t[a*4+3])){a++;continue}let i=a*3;a+=8;let m=0,l=0,h=!1,c=0,d=0,f=0,u=0,v=0,x=0;for(let y=0;y<4;y++){let b=i+y*6,_=e[b+3]-e[b],p=e[b+4]-e[b+1],z=e[b+5]-e[b+2],S=(e[b]+e[b+3])/2,k=(e[b+1]+e[b+4])/2,T=(e[b+2]+e[b+5])/2;s[y]=Math.sqrt(_*_+p*p+z*z),s[y]>l&&(l=s[y]),y&&(m+=Math.sqrt((S-u)**2+(k-v)**2+(T-x)**2),_*c+p*d+z*f<0&&(h=!0)),c=_,d=p,f=z,u=S,v=k,x=T}if(!m||!h&&l<=uy*m&&s[3]<=Pl*1.6*l)continue;r++;let E=Math.min(1,dy*m/l),w=0,M=0,g=0;for(let y=0;y<4;y++){let b=i+y*6,_=(e[b+3]-e[b])*w+(e[b+4]-e[b+1])*M+(e[b+5]-e[b+2])*g<0?-1:1,p=_*.5*E*(y===3&&s[3]>Pl*l?Pl*l/s[3]:1);for(let z=0;z<3;z++){let S=(e[b+z]+e[b+z+3])/2,k=p*(e[b+z+3]-e[b+z]);e[b+z]=Math.round(S-k),e[b+z+3]=Math.round(S+k)}w=e[b+3]-e[b],M=e[b+4]-e[b+1],g=e[b+5]-e[b+2]}}return r}async function Jp(e,t,n,o){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),a=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await o();let m=e.getX(i);r[i+1]=r[i]+m,s[i]=Math.round(t.getX(i)*65535),(!n||s[i]<32768||s[i]===65535)&&(a+=m)}return{fileStart:r,bph:s,capacity:a}}async function eh(e,t,n,o,r=!1){let s=e.position,a=e.color,i=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!a?.normalized||!i?.normalized||s.itemSize!==3||a.itemSize!==3||i.itemSize!==4||s.data?.stride!==4||a.data?.stride!==4||s.offset||a.offset||i.isInterleavedBufferAttribute||s.count!==a.count||s.count!==i.count||!(s.array instanceof Int16Array&&a.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let m=s.array,l=a.array,h=i.array,c=t.length-1,d=t[c],f=r||d===s.count,u=f?m:new Int16Array(3*d),v=f?l:new Uint8Array(4*d);function x(E,w){let M=3*t[E],g=4*t[E];for(let y=E;y<w;y++){let b=4*t[y+1];for(let _=4*n[y];g<b;_+=4)u[M++]=m[_],u[M++]=m[_+1],u[M++]=m[_+2],v[g++]=l[_],v[g++]=l[_+1],v[g++]=l[_+2],v[g++]=h[_]}}for(let E=0;E<c;E+=8192)E&&await o(),x(E,Math.min(E+8192,c));return{position:new ge(u.subarray(0,3*d),3,!0),paint(E,w,M){let g=new pf(v.subarray(4*w,4*M),4);E.setAttribute("color",new Qa(g,3,0,!0)),E.setAttribute("_height4",new Qa(g,1,3,!0))}}}var my=2.823529411764706,py=2,hy=130,Nl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function th(e,t,n=0,o=65536){let{nb:r,cnt:s,pat:a,root:i,phase:m,pos:l,hf:h,col:c}=e,d=new Uint32Array(r+1),f=new Map,u=new Map;for(let y=0;y<r;y++)d[y+1]=d[y]+s[y];let v=y=>a[y]*16+s[y],x=(y,b)=>(y+512)*1024+b+512,E=y=>[i[y*3]*1,i[y*3+2]*.68];for(let y=0;y<r;y++)if(m[y]<t){let[b,_]=E(y),p=x(Math.floor(b/256),Math.floor(_/256)),z=f.get(p);z||f.set(p,z=[]),z.push(y),z=u.get(v(y)),z||u.set(v(y),z=[]),z.push(y)}let w=new Float32Array(r);for(let y=0;y<r;y++)if(m[y]<t){let b=255;for(let _=d[y];_<d[y+1];_++)b=Math.min(b,h[_*4]);w[y]=b*my}let M=(y,b,_)=>{let p=i[y*3+1]*.033,z=Math.floor(b/256),S=Math.floor(_/256),k=0,T=0;for(let H=z-1;H<=z+1;H++)for(let P=S-1;P<=S+1;P++)for(let R of f.get(x(H,P))||[]){if(w[R]>600)continue;let C=i[R*3]*1-b,L=i[R*3+2]*.68-_,A=1/(C*C+L*L+900);k+=A*(i[R*3+1]*.033-w[R]),T+=A}return T?p-k/T:0},g=0;for(let y=0;y<r;y++){if(m[y]<t||m[y]>=o)continue;let[b,_]=E(y),p=Nl(n+y),z=Nl(n+y+1540483477),S=p*6.283185307179586,k=380+380*z,T=b+k*Math.cos(S),H=_+k*Math.sin(S),P=v(y),R=-1,C=1/0,L=Math.floor(T/256),A=Math.floor(H/256),B=M(y,b,_);if(B>hy)continue;for(let $=0;$<=3&&($-1)*256<C;$++)for(let ne=L-$;ne<=L+$;ne++)for(let X=A-$;X<=A+$;X++)if(Math.max(Math.abs(ne-L),Math.abs(X-A))===$)for(let oe of f.get(x(ne,X))||[]){if(v(oe)!==P)continue;let J=Math.hypot(i[oe*3]*1-T,i[oe*3+2]*.68-H)+py*Math.abs(w[oe]-B);J<C&&(C=J,R=oe)}if(R<0){let $=u.get(P);if(!$)continue;R=$[Math.floor(z*$.length)]}let D=(Nl(n+y+461845907)-.5)*.9,N=Math.cos(D),q=Math.sin(D),W=d[y]*4,Y=d[R]*4,j=s[y]*4;for(let $=0;$<j;$+=4){let ne=l[Y+$],X=l[Y+$+2];l[W+$]=Math.round(N*ne+q*X),l[W+$+1]=l[Y+$+1],l[W+$+2]=Math.round(N*X-q*ne),h[W+$]=h[Y+$],c[W+$]=c[Y+$],c[W+$+1]=c[Y+$+1],c[W+$+2]=c[Y+$+2]}g++}return g}var ql="ISOLA_meadow_codec",vy=843271497,Ol=11,b0=1<<Ol,oh=1<<23,S0=64,Fl=S0+88,xy=0,gy=1,yy=11,wy=12,by=13,Sy=14,My=24,sh=32,ih=sh+128,ch=ih+64,lh=ch+48,nh=lh+8;var rh=e=>e>>>1^-(e&1),Ey=255/720,fh=8192,k0=32768,_y=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function M0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function _0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function E0(e,t,n,o,r){let s=_0(e,t,n,r),a=n-.5-s*o,i=n+.5-s*o,m=a>e[t]?a:e[t],l=i<e[t+1]?i:e[t+1];return m<l?(e[t]=m,e[t+1]=l,!0):(e[t]=a,e[t+1]=i,!1)}var zy=(e,t)=>e>>t&1&&e>>t+1===0;function Wl(e,t,n,o,r,s,a){let i=new Float64Array(2),m=!1;for(let l=0;l<n;l++){if(zy(a,l))continue;if(!m){M0(i,0,e[(t+l)*4+o]),m=!0;continue}let h=e[(t+l)*4+o],c=_0(i,0,h,s),d=Math.round(c*r+i[0]),f=Math.round(c*r+i[1]);if(h!==d&&(h!==f||f===d)||!E0(i,0,h,r,s))return 0}return 1}function ky(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let r=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(r|=1<<s);return r}function Ty(e,t,n,o){let{nb:r,cnt:s,pat:a,root:i}=n,m=0,l=0,h=0;for(let d=0;d<r;d++){if(o.upTo&&n.phase[d]>=o.upTo)continue;let f=s[d]=e.res(xy,8,s[d]);a[d]=e.res(gy+(f<9?f:9),0,a[d]),m=i[d*3]=e.res(yy,m,i[d*3]),l=i[d*3+1]=e.res(wy,l,i[d*3+1]),h=i[d*3+2]=e.res(by,h,i[d*3+2])}let c=new Uint32Array(r+1);for(let d=0;d<r;d++)c[d+1]=c[d]+s[d];ah(e,n,o,c,!0),t&&ah(t,n,o,c,!1)}function ah(e,t,n,o,r){let{nb:s,cnt:a,pat:i,phase:m,pos:l,hf:h,col:c}=t,d=e.enc,f=n.w,u=n.cw,v=n.cs,x=[n.step[0],n.step[2],n.step[1]],E=x.map(S=>1/S),w=new Float64Array(24),M=new Float64Array(32),g=new Float64Array(6),y=new Float64Array(3),b=[];for(let S of Object.keys(f)){let k=new Float64Array(256);f[S].forEach((T,H)=>{T&&T.forEach((P,R)=>P.forEach((C,L)=>{k[(H*4+R)*8+L]=C}))}),b[S]=k}let _=128,p=128,z=128;for(let S=0;S<s;S++){if(m[S]<fh!==r)continue;let k=o[S],T=a[S],H=i[S],P=H===0&&T===8?0:1,R=b[H],C=u[H],L=e.res(Sy+(T<9?T:9),3,d?ky(h,k,T):0),A=e.res(My+P,5,d?Wl(l,k,T,0,x[0],E[0],L)|Wl(l,k,T,1,x[1],E[1],L)<<1|Wl(l,k,T,2,x[2],E[2],L)<<2:0),B=0,D=0,N=0,q=!1;for(let j=0;j<T;j++){let $=(k+j)*4,ne=L>>j&1,X=ne&&L>>j+1===0,oe=sh+(P*8+(j<7?j:7))*8;if(X)l[$]=e.res(oe+6,-B,l[$]),l[$+2]=e.res(oe+6,-N,l[$+2]),l[$+1]=e.res(oe+6,-D,l[$+1]);else{if(j===0)y[0]=0,y[1]=0,y[2]=0;else if(R){let re=w[0],ee=w[1],I=w[2],Z=j*32;for(let F=1;F<j;F++){let O=M[F*4],U=M[F*4+1],ie=M[F*4+2],de=R[Z+F-1],me=R[Z+8+F-1];re+=de*O-me*ie,I+=de*ie+me*O,ee+=R[Z+16+F-1]*U+R[Z+24+F-1]*M[F*4+3]}y[0]=re,y[1]=ee,y[2]=I}else y[0]=w[(j-1)*3],y[1]=w[(j-1)*3+1],y[2]=w[(j-1)*3+2];for(let re=0;re<3;re++){let ee=$+re;if(q&&A>>re&1){let I=x[re],Z=e.res(oe+3+re,_0(g,re*2,y[re],E[re]),d?_0(g,re*2,l[ee],E[re]):0),F=Z*I+g[re*2],O=Z*I+g[re*2+1],U=Math.round(F),ie=Math.round(O);if(U===ie)l[ee]=U;else{let de=(U+.5-F)/(O-F),me=de<0?0:de>=1?7:Math.floor(de*8);l[ee]=U+e.res(lh+me,0,l[ee]-U)}}else l[ee]=e.res(oe+re,Math.round(y[re]),l[ee])}}let J=l[$],ae=l[$+1],ce=l[$+2];if(w[j*3]=J,w[j*3+1]=ae,w[j*3+2]=ce,j){let re=J-w[0],ee=ce-w[2];M[j*4]=re,M[j*4+1]=ae-w[1],M[j*4+2]=ee,M[j*4+3]=Math.sqrt(re*re+ee*ee)}ne&&(B+=J,D+=ae,N+=ce),!X&&(q?(A&1&&E0(g,0,J,x[0],E[0]),A&2&&E0(g,2,ae,x[1],E[1]),A&4&&E0(g,4,ce,x[2],E[2])):(M0(g,0,J),M0(g,2,ae),M0(g,4,ce),q=!0))}let W=-1;for(let j=0;j<T;j++){let $=(k+j)*4,ne=L>>j&1,X=ih+(P*8+(j<7?j:7))*4,oe;if(ne&&W>=0)oe=e.res(X,W,h[$]);else{let J=-1,ae=-1;for(let re=j-1;re>=0;re--){let ee=h[(k+re)*4];if(ee>0&&ee<255){J=re;break}ae<0&&(ae=re)}let ce=J>=0?1:2;if(J<0&&(J=ae),J>=0){let re=Math.round(h[(k+J)*4]+Ey*(w[j*3+1]-w[J*3+1]));re=re<0?0:re>255?255:re,oe=e.res(X+ce,re,h[$])}else oe=e.res(X+3,0,h[$])}h[$]=oe,ne&&W<0&&(W=oe)}let Y=k*4;for(let j=0;j<T;j++){let $=(k+j)*4,ne=P*8+(j<7?j:7),X=ch+ne*3,oe=C&&C[j],J,ae,ce;if(j===0)J=p,ae=_,ce=z;else if(oe){let O=c[Y],U=c[Y+1],ie=c[Y+2],de=oe[0],me=oe[1],Q=oe[2];ae=O+de[j-1],J=U+me[j-1],ce=ie+Q[j-1];for(let se=1;se<j;se++){let ue=Y+se*4;ae+=de[se-1]*(c[ue]-O),J+=me[se-1]*(c[ue+1]-U),ce+=Q[se-1]*(c[ue+2]-ie)}}else ae=c[$-4],J=c[$-3],ce=c[$-2];let re=e.res(X+1,Math.round(J),c[$+1]),ee=re-J,I=v[ne],Z=e.res(X,Math.round(ae+I[0]*ee),c[$]),F=e.res(X+2,Math.round(ce+I[1]*ee),c[$+2]);c[$]=Z,c[$+1]=re,c[$+2]=F,j===0&&(_=Z,p=re,z=F)}}}function uh(e){let t=0,n=()=>{let a=0,i=0,m;do m=e[t++],a+=(m&127)*2**i,i+=7;while(m&128);return a},o=new Uint32Array(nh*Fl),r=new Uint8Array(nh*b0),s=n();for(let a=0;a<s;a++){let i=n(),m=n(),l=0,h=0;for(let c=0;c<m;c++){l+=n();let d=n();o[i*Fl+l]=d|h<<16,r.fill(l,i*b0+h,i*b0+h+d),h+=d}}return{fc:o,lut:r}}var z0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&b0-1,s=this.lut[t<<Ol|r],a=this.fc[t*Fl+s];if(o=(a&65535)*(o>>>Ol)+r-(a>>>16),o<oh){let l=this.buf;do o=(o<<8|l[this.p++])>>>0;while(o<oh)}if(this.x=o,s<S0)return n+rh(s);let i=s-S0,m=i>>2;return n+rh(((4|i&3)<<m|this.raw(m))+S0-4)}};function dh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==vy)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function Ay(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function mh(e,t,n,o,r,s=!1){let a=Ay(n.nb,n.nv);for(let i=0;i<n.nb;i++)a.phase[i]=_y(n.b0+i);return Ty(new z0(e,o.rans,o.bits),r?new z0(e,r.rans,r.bits):null,a,t),s&&!r&&th(a,fh,n.b0,s===!0?65536:s),Ry(a)}var ph={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Ry(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],s[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:s.buffer}}function Il(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,a={rans:r.subarray(s,s+o.aRans),bits:r.subarray(s+o.aRans,s+o.aRans+o.aBits)},i=null;if(n){let m=n instanceof Uint8Array?n:new Uint8Array(n);i={rans:m.subarray(o.b,o.b+o.bRans),bits:m.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:i}}function Gl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function hh({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:s,groundY:a,ground:i,footprint:m,half:l,maxWidth:h,knobs:c,rootQuant:d,windify:f,breathe:u,expanded:v}){let x=e.geometry,E=o.geometry||o.children[0]?.geometry,w=x.userData||{};zt({type:"stage",stage:"expanding"});let M=w.patterns||[],g={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},y=!!x.attributes.color,b=g.root.count,_=x.attributes.position.count,p=performance.now();o.updateWorldMatrix(!0,!1);let z=(o.geometry?o:o.children[0]).matrixWorld,S=new K,k=Uint16Array.from({length:b},(Q,se)=>g.pat.getX(se)),T=M.map(Q=>Q.join()===Ti),H=M.map(Q=>Q.length/3),P=M.map(Q=>Q.join()===Ti?Ru:Q),R=ku(x,e.scale,s,i,m),C=l,{fileStart:L,bph:A,capacity:B}=await Jp(g.cnt,g.ph,C,u),D=new Int16Array(B*4),N=y?null:new Uint8Array(B*3),q=new Uint16Array(B),W=0,Y=M.map(Q=>jp(Math.max(...Q)+1,Q,Ti)),j=[],$=[],ne=new Uint32Array(b+1),X=new Float32Array(b*3);for(let Q=0;Q<b;Q++){(Q&16383)===0&&Q&&await u({type:"stage",stage:"expanding",frac:.6*Q/b});let se=Math.round(g.root.getX(Q)*32767),ue=Math.round(g.root.getY(Q)*32767),ve=Math.round(g.root.getZ(Q)*32767);S.set(se,ue,ve).divideScalar(32767).applyMatrix4(z),X[Q*3]=S.x,X[Q*3+1]=S.y,X[Q*3+2]=S.z;let Se=L[Q+1]-L[Q],Me=A[Q];if(ne[Q]=W,A[Q]=Me===65535?0:Me,C&&A[Q]>=k0)continue;let Re=R(S.x,S.y,S.z,L[Q],Se,A[Q]/65535),He=Re?Se:C?0:Se&1;if(!He)continue;let _e=Re?_u(S.x,S.y,S.z,s,a,x.attributes.position,L[Q],e.scale):0;Re&&!Y[k[Q]]&&(_e-=Xp(x.attributes.position,L[Q],Se,S.y+_e-a(S.x,S.z),e.scale.y)),Re&&Y[k[Q]]&&(j.push(W),$.push(Se),Kp(x.attributes.position,L[Q],Se,S.y,a(S.x,S.z),e.scale)),Re&&(_e-=Yp(x.attributes.position,L[Q],Se,S.y+_e-a(S.x,S.z),e.scale.y));let Ce=ue+Math.round(_e*(32767/z.elements[5])),mt=$p(Re,Se===8&&T[k[Q]]);for(let rt=0;rt<He;rt++){let St=(W+rt)*4;D[St]=se,D[St+1]=Ce,D[St+2]=ve,D[St+3]=mt,q[W+rt]=Me}if(N){let rt=Math.round(g.col.getX(Q)*255),St=Math.round(g.col.getY(Q)*255),ao=Math.round(g.col.getZ(Q)*255);for(let Zt=0;Zt<He;Zt++)N[(W+Zt)*3]=rt,N[(W+Zt)*3+1]=St,N[(W+Zt)*3+2]=ao}W+=He}ne[b]=W,L[b]!==_&&console.warn("meadow repack: vertex count mismatch",L[b],_);let oe=Q=>ne[Q+1]>ne[Q]&&D[ne[Q]*4+3]!==0;{let Q=new K,se=new Mt,ue=new K;z.decompose(Q,se,ue),Math.abs(se.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),d.c.value.copy(Q),d.h.value.copy(ue)}x.attributes._height&&!x.attributes._height4&&(x.setAttribute("_height4",x.attributes._height),x.deleteAttribute("_height"));let J={},ae=Q=>{let se=Q.isInterleavedBufferAttribute?Q.data.array:Q.array,ue=Q.itemSize,ve=Q.isInterleavedBufferAttribute?Q.data.stride:ue,Se=Q.isInterleavedBufferAttribute?Q.offset:0,Me=new se.constructor(W*ue);for(let Re=0;Re<b;Re++){let He=ne[Re+1]-ne[Re];if(!He)continue;let _e=ne[Re]*ue,Ce=L[Re]*ve+Se;for(let mt=0;mt<He;mt++,_e+=ue,Ce+=ve)for(let rt=0;rt<ue;rt++)Me[_e+rt]=se[Ce+rt]}return new ge(Me,ue,Q.normalized)},ce=await eh(x.attributes,ne,L,u,!C);if(ce){J.position=ce.position,Zp(ce.position.array,j,$);for(let Q=0;Q<b;Q+=32768)Qp(ce.position.array,D,ne[Q],ne[Math.min(b,Q+32768)]),await u()}else for(let[Q,se]of Object.entries(x.attributes))J[Q]=W<_?ae(se):se;C&&await u(),J._root3q=new ge(D.subarray(0,W*4),4,!0),J._phase=new ge(q.subarray(0,W),1,!0),N&&(J.color=new ge(N.subarray(0,W*3),3,!0));let re=(Q,se,ue)=>Q.isInterleavedBufferAttribute?new Qa(Q.data,Q.itemSize,Q.offset+se*Q.data.stride,Q.normalized):new ge(Q.array.subarray(se*Q.itemSize,ue*Q.itemSize),Q.itemSize,Q.normalized),ee=E.userData||{},I=Ip(J,ne,e.scale,z,h,c),Z=ee.bladeChunks&&ee.bladeChunks.length?ee.bladeChunks:[{bladeStart:0,bladeCount:b}],F=(Q,se)=>S.set(Q[se],Q[se+1],Q[se+2]).divideScalar(32767).applyMatrix4(z).toArray().map(Math.fround),O=(Q,se,ue)=>{if(!Q.runs)return U(se,ue);let ve=Math.ceil(Q.bladeCount/4),Se=Q.runs.slice(Math.floor((se-Q.bladeStart)/ve),Math.ceil((ue-Q.bladeStart)/ve)),Me=Se.map(He=>F(He,0)),Re=Se.map(He=>F(He,3));return{min:[0,1,2].map(He=>Math.min(...Me.map(_e=>_e[He]))),max:[0,1,2].map(He=>Math.max(...Re.map(_e=>_e[He])))}};function U(Q,se){let ue=1/0,ve=1/0,Se=1/0,Me=-1/0,Re=-1/0,He=-1/0;for(let _e=Q*3;_e<se*3;_e+=3){let Ce=X[_e],mt=X[_e+1],rt=X[_e+2];ue=Math.min(ue,Ce),ve=Math.min(ve,mt),Se=Math.min(Se,rt),Me=Math.max(Me,Ce),Re=Math.max(Re,mt),He=Math.max(He,rt)}return{min:[ue,ve,Se],max:[Me,Re,He]}}let ie=[];for(let Q=0;Q<Z.length;Q++){let se=Z[Q],ue=se.bladeStart+se.bladeCount,{min:ve,max:Se}=O(se,se.bladeStart,ue),Me=se.max?[0,1,2].map(Ce=>Math.max(se.max[Ce]-Se[Ce],ve[Ce]-se.min[Ce],0)):[1,1,1],Re=Math.ceil(se.bladeCount/4),He=C?ne:L,_e=se.bladeStart;for(;_e<ue;){let Ce=_e,mt=0;for(;Ce<ue&&Ce-_e<Re;){let $e=He[Ce+1]-He[Ce];if(mt+$e>65535)break;mt+=$e,Ce++}Ce===_e&&(Ce=_e+1);let rt=1048576,St=I(_e,Ce),{tileOf:ao}=St,Zt=new Float64Array(Ce-_e),fo=0,Nt=0,gr=0;for(let $e=_e;$e<Ce;$e++)oe($e)&&(Zt[fo++]=(ao[$e-_e]*65536+A[$e])*rt+($e-_e),Nt+=H[k[$e]]||0,gr+=P[k[$e]]?.length||0);Zt.subarray(0,fo).sort();let pn=new Uint16Array(Nt*3+gr),$o=new Float32Array(fo),hn=new Uint32Array(fo),$n=new Uint32Array(fo),jo=Nt*3,jn=ne[_e],oi=ne[Ce],Zr=0,ni=0,Kn=jo;St.first=new Uint32Array(St.groups[0].length+1).fill(fo),delete St.tileOf;for(let $e=0;$e<fo;$e++){let Xn=_e+Zt[$e]%rt,ai=A[Xn];for(;ni<=ao[Xn-_e];)St.first[ni++]=$e;let si=M[k[Xn]],ii=ne[Xn]-jn;for(let G=0;G<si.length;G++)pn[Zr++]=ii+si[G];$o[$e]=Math.fround(ai/65535),hn[$e]=Zr;let ci=P[k[Xn]];for(let G=0;G<ci.length;G++)pn[Kn++]=ii+ci[G];$n[$e]=Kn}let{min:ri,max:Xa}=O(se,_e,Ce);for(let $e=0;$e<3;$e++)ri[$e]-=Me[$e],Xa[$e]+=Me[$e];ie.push({vA:jn,vB:oi,index:pn,min:ri,max:Xa,lodR1:$o,lodEnd:hn,slimEnd:$n,whole:jo,cells:St}),_e=Ce}await u({type:"stage",stage:"expanding",frac:.6+.4*(Q+1)/Z.length})}o.removeFromParent(),E.dispose(),v(),console.info(`meadow repack: ${b} blades, ${W+" of "+_+(C?" verts (phone: half the blades)":" verts")}, ${M.length} patterns, ${ie.length} sub-chunks (uint16) expanded in ${(performance.now()-p).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let de=new K;e.matrixWorld.decompose(new K,new Mt,de),t.vertexColors=!0,t.needsUpdate=!0,f(t,"blade",!0,de.toArray(),!0,!0,!0);let me=[];ie.forEach((Q,se)=>{let ue=new Pe;for(let[Me,Re]of Object.entries(J))ue.setAttribute(Me,re(Re,Q.vA,Q.vB));ce&&ce.paint(ue,Q.vA,Q.vB),ue.setIndex(new ge(Q.index,1)),Q.index=null;let ve=new Ye;ve.min.set(...Q.min).divide(e.scale),ve.max.set(...Q.max).divide(e.scale),ue.boundingBox=ve,ue.boundingSphere=ve.getBoundingSphere(new xn),ue.userData=x.userData;let Se;se===0?(Se=e,e.geometry=ue):(Se=new Ee(ue,e.material),Se.name=e.name+"_c"+se,Se.userData=e.userData,Se.castShadow=e.castShadow,Se.receiveShadow=e.receiveShadow,e.parent.add(Se),Se.position.copy(e.position),Se.quaternion.copy(e.quaternion),Se.scale.copy(e.scale),r.push(Se)),me.push(Se),En.push({mesh:Se,c:Q})}),x.dispose(),console.info(`blades: ${me.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Ns=-3.52,vh=.812,T0=.28,Ly=.015,{abs:Hy,floor:xh,max:By,min:gh,round:yh}=Math;function Dy(e){let t=gt.x[0]+.12,n=gt.x[1]-.12,o=gh(Ns-gt.z[0],gt.z[1]-Ns)-.12,r=yh((n-t)/T0),s=yh((o-.06)/T0),a=new K,i=[],m=[],l=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[h,c]of e)for(let d=0;d<h.count;d++){a.fromBufferAttribute(h,d).applyMatrix4(c);let f=Hy(a.z-Ns),u=xh((a.x-t)/T0),v=xh((f-.06)/T0),x=a.y+vh*f,E=l[a.z>Ns?1:0];for(let w of[u,u+1])for(let M of[v,v+1])w>=0&&w<=r&&M>=0&&M<=s&&(E[M*(r+1)+w]=gh(E[M*(r+1)+w],x))}return l.forEach((h,c)=>{let d=i.length/3,f=0;for(let u of h)u<1/0&&(f=By(f,u));if(f)for(let u=0;u<=s;u++)for(let v=0;v<=r;v++){let x=h[u*(r+1)+v],E=.06+(o-.06)*u/s;if(i.push(t+(n-t)*v/r,(x<1/0?x:f-.25)-vh*E-Ly,Ns+(c?E:-E)),v&&u){let w=d+u*(r+1)+v;m.push(w,w-1,w-r-1,w-1,w-r-2,w-r-1)}}}),{pos:i,index:m}}function wh(e,t,n){let o=new ze().copy(n.matrixWorld).invert(),r=[];e.traverse(l=>{let h=l.material?.name,c=l.isMesh&&l.geometry.attributes.position;c&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(l.updateWorldMatrix(!0,!1),r.push([c,o.clone().multiply(l.matrixWorld)]))});let{pos:s,index:a}=Dy(r);if(!a.length)return null;let i=new Pe;i.setAttribute("position",new Ge(s,3)),i.setAttribute("normal",new Ge(s.map((l,h)=>h%3===1?1:0),3)),i.setIndex(a);let m=new Ee(i,new lt({color:3809557,side:Ve}));return m.name="The boards under the tiles",m.userData.houseWarp=m.userData.keepPainted=!0,n.add(m),m}var Cy=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:s},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+s*(s>0?t.z:n.z)+a>=1e-6),Ul=128,Eh=2400,bh=2;function Py(e,t=Eh){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Ny=new ze;function Sh(e,t,n,o=e.geometry.attributes.position,r=null){let s=(r?Ny.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,i=o.isInterleavedBufferAttribute?o.data.array:o.array,m=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,l=o.offset||0,h=o.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,c=[];for(let d=0;d<a;d+=Ul*3){let f=new Ye,{min:u,max:v}=f;for(let x=d,E=Math.min(a,d+Ul*3);x<E;x++){let w=(t?t[x]:x)*m+l,M=i[w]*h,g=i[w+1]*h,y=i[w+2]*h,b=s[0]*M+s[4]*g+s[8]*y+s[12],_=s[1]*M+s[5]*g+s[9]*y+s[13],p=s[2]*M+s[6]*g+s[10]*y+s[14];b<u.x&&(u.x=b),b>v.x&&(v.x=b),_<u.y&&(u.y=_),_>v.y&&(v.y=_),p<u.z&&(u.z=p),p>v.z&&(v.z=p)}c.push(f.expandByScalar(n))}return c}function _h(){let e=[],t=new WeakSet,n=[],o={};function r(c,d=.02,f=!1){if(t.has(c)||!Py(c,f||c.userData.houseWarp?1:Eh))return null;t.add(c),c.updateWorldMatrix(!0,!1);let u=c.geometry,v=new Map,x=c.matrixWorld.clone(),E=f?.isMatrix4?n.find(M=>M.equals(f))||n[n.push(f.clone())-1]:null;for(let M of new Set([u.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(g=>g.index)])){if(M===void 0||M&&!M.array)continue;let g=Sh(c,M?M.array:null,d,void 0,E),y=new Ye;for(let b of g)y.union(b),E&&(b.room=!0,b.slack=Math.max(0,d-.02));v.set(M||o,{boxes:g,all:y,bytes:M?M.array.BYTES_PER_ELEMENT:1,count:M?M.count:u.attributes.position.count})}let w={mesh:c,g:u,at:x,levels:v,runs:[],stray:d,indoors:!!f,frame:E,house:!!c.userData.houseWarp,own:c.onBeforeRender!==na.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...v.values()].map(M=>M.boxes.length))};return e.push(w),w}function s(c,d=null){let f=e.find(E=>E.mesh===c),u=c.userData.lod,v=c.geometry.attributes.position;if(!f||!u||!f.at.equals(c.matrixWorld))return;let x=d?{array:d,itemSize:3,count:d.length/3}:v;if(x.isInterleavedBufferAttribute?x.data.array:x.array){for(let E of[u.near,u.far,...(u.fine||[]).map(w=>w.index)])if(E?.array&&!f.levels.has(E)){let w=Sh(c,E.array,f.stray,x,f.frame),M=new Ye;for(let g of w)M.union(g),f.frame&&(g.room=!0,g.slack=Math.max(0,f.stray-.02));f.levels.set(E,{boxes:w,all:M,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),w.length>f.most&&(f.most=w.length,f.runs.length=0)}}}function a(c,d,{whole:f,ranges:u,boxes:v,levels:x},E){let w=e.find(y=>y.mesh===c);if(!w||!w.frame||w.own||!w.levels.has(c.geometry.index))return!1;let M=[],g=new Ye;for(let y=0;y<v.length;y+=6){let b=new Ye;b.min.fromArray(v,y),b.max.fromArray(v,y+3),b.expandByScalar(w.stray),b.room=!0,b.slack=Math.max(0,w.stray-.02),M.push(b),g.union(b)}return w.levels.set(d,{boxes:M,all:g,bytes:d.array.BYTES_PER_ELEMENT,count:f,ranges:u,levels:x,errors:E}),M.length>w.most&&(w.most=M.length,w.runs.length=0),c.geometry.setIndex(d),c.geometry.setDrawRange(0,f),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function m(c,d,f,u,v=null,x=0){let{mesh:E,g:w,at:M}=c,g=E.geometry===w?c.levels.get(w.index||o):null;if(!g||!E.frustumCulled||!M.equals(E.matrixWorld))return null;let{count:y}=g,b=c.runs[d]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},_=Math.max(0,w.drawRange.start),p=Math.min(y,_+w.drawRange.count),z=v?v.grain:0;return x&&b.sight===x&&b.level===g&&b.block===u&&b.grain===z&&b.from===_&&b.upto===p?b.said:(b.sight=x,b.level=g,b.block=u,b.grain=z,b.from=_,b.upto=p,b.said=l(c,g,b,f,u,v,_,p))}function l(c,d,f,u,v,x,E,w){let{boxes:M,bytes:g}=d;if(f.count=f.drawn=0,!u.intersectsBox(d.all))return f;let y=Cy(u,d.all);if(v?.apart?.(d.all)&&(v=null),c.own)return M.some(S=>(y||u.intersectsBox(S))&&!(v&&v.hides(S)))?null:i;if(d.ranges){let{ranges:S,levels:k,errors:T}=d,H=0,P=-1;for(let R=0;R<M.length;R++){let C=M[R];if(!(y||u.intersectsBox(C))||v&&v.hides(C))continue;let L=0;if(x){let D=Math.max(C.min.x-x.x,0,x.x-C.max.x),N=Math.max(C.min.y-x.y,0,x.y-C.max.y),q=Math.max(C.min.z-x.z,0,x.z-C.max.z),W=Math.sqrt(D*D+N*N+q*q)*x.grain;for(;L<T.length&&T[L]<=W;)L++}let A=S[(R*k+L)*2],B=S[(R*k+L)*2+1];B&&(A===P?f.counts[H-1]+=B:(f.starts[H]=A*g,f.counts[H++]=B),P=A+B,f.drawn+=B)}return f.count=H,f}let b=Ul*3,_=0,p=-bh-2,z=0;for(let S=Math.floor(E/b),k=Math.min(M.length,Math.ceil(w/b));S<k;S++){if(!(y||u.intersectsBox(M[S]))||v&&v.hides(M[S]))continue;let T=Math.max(E,S*b),H=Math.min(w,(S+1)*b);_&&S-p<=bh+1?f.counts[_-1]+=H-z:(f.starts[_]=T*g,f.counts[_++]=H-T),p=S,z=H}f.count=_;for(let S=0;S<_;S++)f.drawn+=f.counts[S];return f}return{add:r,boxesNow:c=>e.find(f=>f.mesh===c&&!f.frame)?.levels.get(c.geometry.index||o)?.boxes||null,has:c=>e.some(d=>d.mesh===c),levelsOf:s,graded:a,pass:m,bodies:e}}var Mh={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Fr(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Mh[e.name])return Mh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{PI:dr,abs:zh,asin:kh,atan2:Th,cos:Wy,floor:Ah,hypot:Rh,max:qr,min:Fa,sin:Oy,tan:Lh}=Math,Vl=.5*dr/180,$l=.4,Fy=.3,Hh=3200,Bh=-.4,Dh=.3;function Ch(e){let{N:t,x0:n,z0:o,cw:r,ch:s,h:a}=e,i=new Float32Array(t*t).fill(-9);for(let h=0;h<t-1;h++)for(let c=0;c<t-1;c++){let d=h*t+c;i[d]=Fa(a[d],a[d+1],a[d+t],a[d+t+1])}let m=n+t*r,l=o+t*s;return function(c,d){let f=c.matrixWorld.elements,u=c.projectionMatrixInverse.elements,v=f[12],x=f[13],E=f[14],w=Th(-f[10],-f[8]),M=0,g=0,y=-dr/2,b=dr/2;if(!(x>1))return!0;for(let T=0;T<16;T++){let H=T%4/2-1,P=[H,1,-H,-1][T>>2],R=[-1,H,1,-H][T>>2],C=u[0]*P+u[8]*1+u[12],L=u[5]*R+u[9]*1+u[13],A=f[0]*C+f[4]*L-f[8],B=f[1]*C+f[5]*L-f[9],D=f[2]*C+f[6]*L-f[10],N=kh(B/Rh(A,B,D));if(zh(N)>1.35)return!0;let q=Th(D,A)-w;q>dr&&(q-=2*dr),q<-dr&&(q+=2*dr),M=Fa(M,q),g=qr(g,q),y=qr(y,N),b=Fa(b,N)}if(zh(kh(-f[9]))>1.2||g-M>dr)return!0;if(b=qr(b-.06,-1.5),y+=.06,M-=Vl,g+=Vl,b>=0)return!1;let _=qr(0,(x-Dh)/Lh(-b)-$l),p=y<-.002?Fa(Hh,(x-Bh)/Lh(-y)):Hh,z=-1,S=0,k=0;for(let T=w+M;;T+=Vl){let H=Wy(T),P=Oy(T),R=_;for(;R<p;R+=$l){let L=v+H*R,A=E+P*R;if(L<n||A<o||L>=m||A>=l||!(i[qr(0,Ah((A-o)/s-.5))*t+qr(0,Ah((L-n)/r-.5))]>Fy))break}let C=R<p?qr(.1,R-$l):p;if(z>=0&&(C<p||z<p)){if(!d)return!0;let L=Fa(C,z);for(let A of[Bh,Dh])for(let B of[L,p])for(let[D,N]of[[H,P],[S,k]]){if(!d.through(v+D*B,A,E+N*B))return!0;let q=Fa(1,2*c.near/Rh(B,A-x));if(d.through(v+D*B*q,x+(A-x)*q,E+N*B*q))return!0}}if(z=C,S=H,k=P,T>w+g)return!1}}}var{abs:A0,atan2:R0,ceil:Ph,cos:jl,floor:Ws,max:Os,min:qy,PI:Kl,sin:Xl,sqrt:Nh}=Math,L0=(e,t)=>Nh(e*e+t*t),yo=300,qa=.5,Iy=84,mr=Ph(Iy/qa),Gy=.06,Uy=.1,Yl=.06,Vy=.2,$y=0;function Wh(e,t=.02){let{N:n,x0:o,z0:r,cw:s,ch:a,h:i}=e,m=new Float32Array(yo*mr),l=new Float32Array(yo),h=NaN,c=0,d=0,f=0,u=2*Kl/yo,v=0,x=!0,E=0,w=new Float64Array(n*n).fill(-9);for(let k=0;k<n-1;k++)for(let T=0;T<n-1;T++){let H=k*n+T;w[H]=qy(i[H],i[H+1],i[H+n],i[H+n+1])}let M=new Float64Array(mr),g=new Float64Array(mr),y=new Int32Array(yo);function b(k){y[k]=E;let T=n-1,H=t+Gy,P=jl(f+k*u),R=Xl(f+k*u),C=-1/0,L=x,A=0;for(let B=0,D=k*mr;B<mr;B++,D++){let N=M[B],q=Ws((h+P*N-o)/s-.5),W=Ws((d+R*N-r)/a-.5),Y=q<0||W<0||q>=T||W>=T?-9:w[W*n+q];if(Y<H)C=-1/0,L=!1;else{let j=(Y-Uy-c)/g[B];j>C&&(C=j),L&&(A=g[B])}m[D]=C}l[k]=A}function _(k){if(!(k.y<t-.2))return!1;if(A0(k.x-h)+A0(k.y-c)+A0(k.z-d)<Yl)return!0;h=k.x,c=k.y,d=k.z,E=++$y;let T=o+n*s,H=r+n*a;if(v=Ws(L0(Os(o-h,0,h-T),Os(r-d,0,d-H))/qa)*qa,x=v<4,f=-Kl,u=2*Kl/yo,!x){let P=R0((r+H)/2-d,(o+T)/2-h),R=jl(P),C=Xl(P),L=0;for(let A of[o-h,T-h])for(let B of[r-d,H-d])L=Os(L,A0(R0(R*B-C*A,R*A+C*B)));f=P-L,u=2*L/(yo-1)}for(let P=0;P<mr;P++)M[P]=v+(P+.5)*qa,g[P]=v+(P+1)*qa;return!0}function p(k){return k.bank>>1!==E&&(k.bank=E*2+(S(k)?1:0)),(k.bank&1)===1}let z={hides(k){return k.rim>>1!==E&&(k.rim=E*2+(S(k,Vy)?1:0)),(k.rim&1)===1}};function S({min:k,max:T},H=0){let P=Os(k.x-h,0,h-T.x),R=Os(k.z-d,0,d-T.z),C=L0(P,R)-Yl,L=Ws((C-v)/qa)-2;if(L<0||L>=mr)return!1;let A=(k.x+T.x)/2-h,B=(k.z+T.z)/2-d,D=R0(B,A),N=L0(T.x-k.x,T.z-k.z)/2,q=L0(A,B);if(q<2*N)return!1;let W=N/Nh(q*q-N*N),Y=q+N,j=(T.y+H-c+Yl)/C,$=x?D-f:R0(Xl(D-f-u*yo/2),jl(D-f-u*yo/2))+u*yo/2,ne=Ws(($-W)/u)-1,X=Ph(($+W)/u)+1;if(!x&&(ne<0||X>=yo))return!1;for(let oe=ne;oe<=X;oe++){let J=(oe%yo+yo)%yo;if(y[J]!==E&&b(J),!(m[J*mr+L]>j)||l[J]&&Y>l[J]-1)return!1}return!0}return{from:_,hides:p,things:z}}function jy(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let h=0;h<o;h++)r[h]=t(n[h*3]);let s=4096,a=new Uint32Array(s+1),i=h=>Math.min(s-1,Math.max(0,h*s|0));for(let h=0;h<o;h++)a[i(r[h])+1]++;for(let h=0;h<s;h++)a[h+1]+=a[h];let m=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),l=new Float32Array(o);for(let h=0;h<o;h++){let c=a[i(r[h])]++;m[c*3]=n[h*3],m[c*3+1]=n[h*3+1],m[c*3+2]=n[h*3+2],l[c]=r[h]}return e.setIndex(new ge(m,1)),l}var Ky=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Fs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Oh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,i=null,m=e,l=n,h=null,c=0;function d(v,x,E=!1){let w=v.geometry.index.count;if(h=E?wm(v.geometry,x,e):null,i=h?null:jy(v.geometry,x),a=v,f(m,l),h){let M=null,g=v.geometry;v.onBeforeShadow=()=>{M={...g.drawRange},Kc(g,h,m,1,!0)},v.onAfterShadow=()=>{M&&g.setDrawRange(M.start,M.count),M=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(v.geometry.drawRange.count/w*100).toFixed(0)} %`)}function f(v,x,E=!1){s.uLeafKeep.value=v,s.uLeafScale.value=x,h?Kc(a.geometry,h,v,c,E):a&&a.geometry.setDrawRange(0,Ky(i,v))}function u(v,x=0){if(c=r?Fs(10,17,v)+Fs(18,30,v):Fs(Math.max(10,.017*x),Math.max(18,.034*x),v)+Fs(Math.max(28,.049*x),Math.max(52,.096*x),v),l=n*(1+.15*Math.min(c,1)+.33*Math.max(c-1,0)),r){let E=Fs(r.from,r.to,v);m=e+(r.keep-e)*E,l=Math.min(l,1.5)*(1+((r.scale||1)-1)*E)}return m}return{uniforms:s,attach:d,update:u,main:()=>f(m,l),mirror:()=>f(Math.min(t,m*(t/e)),r?l:o,!0),keep:e}}var Fh=!1;function On(e){Fh||(Fh=!0,zt({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function qh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Ih(e){addEventListener("error",()=>{qh()&&On("The island could not load.")}),addEventListener("unhandledrejection",()=>{qh()&&On("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),On("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Gh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function Uh(e,{phone:t,still:n,off:o,plain:r,ktx2Code:s,withTextures:a,decodeWorkers:i,room:m,letGo:l}){let h=t?2144764:2174008,c,d=!1;e.prefetch=()=>{if(d||n||!window.caches||document.hidden||navigator.connection?.saveData)return;d=!0;let f=ed(t);t&&s().catch(()=>{}),c=caches.open("isola-world").then(async u=>{if(await u.match(f))return null;let v=await fetch(f,{priority:"low"});if(!v.ok)return null;let x=0,w=await(v.body&&typeof TransformStream=="function"?new Response(v.body.pipeThrough(new TransformStream({transform(M,g){x+=M.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(x/h,1))),g.enqueue(M)}}))):v).blob();return w.size!==h?null:(u.put(f,new Response(w)).catch(()=>{}),w)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let f=e.T={};e.progress=0;let u=c;c=null;let v,x=r;try{v=i();let E=import("./interior-G5FT5UKY.js");E.catch(()=>{}),t&&(x=await a());let{loadInterior:w}=await E;await w({...m(),approaching:u,loader:x,phone:t,marks:f,onProgress:M=>{e.T===f&&e.state==="loading"&&(e.progress=Math.max(e.progress,M))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(Xo().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",Xo().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,l()),v?.(),x!==r&&x.ktx2Loader.dispose()}}}var H0=8;function Vh({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:H0},()=>new ct(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new ct(1,1,-1,-1)}},a=-1e9,i=NaN,m=NaN,l=()=>{for(let c of r)c.set(0,0,-1e4,0);a=-1e9};function h(c,d){if(s.uPartNow.value=d,Math.hypot(c.x-i,c.z-m)>2.5&&l(),i=c.x,m=c.z,c.y-e(c.x,c.z)>2.6)r[0].w=0;else{if(d-a>t&&r[0].w>0&&Math.hypot(c.x-r[1].x,c.z-r[1].y)>.05){for(let u=H0-1;u>1;u--)r[u].copy(r[u-1]);r[1].set(c.x,c.z,d,1),a=d}r[0].set(c.x,c.z,d,1)}let f=s.uPartBox.value;f.set(1e9,1e9,-1e9,-1e9);for(let u of r)u.w>0&&d-u.z<o&&(f.x=Math.min(f.x,u.x-n),f.y=Math.min(f.y,u.y-n),f.z=Math.max(f.z,u.x+n),f.w=Math.max(f.w,u.y+n))}return{uniforms:s,update:h,clear:l,on:s.uPartOn}}var B0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${H0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${H0-1}; i++) {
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
`;var $h=3,Dt=1,Ql={desk:2.65,phone:3.1},Zy=(e,t="desk")=>Math.pow(Ql[t]/Math.max(e,Ql[t]),1.45),Zl=26,Qy={desk:[[2.4,7],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2]]},jh={desk:1700,phone:800},Jy=e=>Qy[e].map(([t,n],o,r)=>{let s=o?r[o-1][0]:0;return{to:t,pairs:n,from:s,blades:Math.ceil(jh[e]*Zy(s,e))}});function Kh(e,t,n,o=320){let r=new Uint16Array(o*o*4),s=Za.toHalfFloat;for(let i=0,m=0;i<o;i++)for(let l=0;l<o;l++){let h=e.x+(l+.5)/o*e.z,c=e.y+(i+.5)/o*e.w,d=t(h,c);r[m++]=s(d),r[m++]=s(d>-.06?Math.max(-.5,Math.min(1,n(h,c))):-.5);let[f,u]=gu(h,c);r[m++]=s(f),r[m++]=s(u)}let a=new Zn(r,o,o,ta,Yn);return a.magFilter=a.minFilter=mo,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var e4=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${Zl} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Zl}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${Zl}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
`,t4=`
varying vec3 vC; varying vec2 vEdge; varying float vAcross;
void main(){

  float w=max(fwidth(vAcross),1e-4), fold=smoothstep(-w,w,vAcross-.08), rim=smoothstep(-w,w,vAcross-.58);
  gl_FragColor=vec4(vC*(1.-.13*vEdge.y*(1.-fold)+.42*vEdge.x*rim),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,o4=[],D0=[],n4=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function r4(e,t,n,o,r){for(let s=0;s<e.length;s++){let{normal:a,constant:i}=e[s];if(!(a.x*(t+(a.x>0?Dt+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?Dt+.35:-.35))+i>0))return!1}return!0}function a4(e,t){let n=e.image.width,o=e.image.data,r=Za.fromHalfFloat,s=f=>Math.floor((t.x+(f+.5)/n*t.z)/Dt),a=f=>Math.floor((t.y+(f+.5)/n*t.w)/Dt),i=s(0),m=a(0),l=s(n-1)-i+1,h=a(n-1)-m+1,c=new Float64Array(l*h).fill(1/0),d=new Float64Array(l*h).fill(-1/0);for(let f=0;f<n;f++)for(let u=0;u<n;u++){let v=(f*n+u)*4,x=r(o[v]);if(r(o[v+1])<=0||x<.05)continue;let E=(s(u)-i)*h+a(f)-m;c[E]=Math.min(c[E],x),d[E]=Math.max(d[E],x)}return{a:i,c:m,w:l,h,low:c,high:d}}function s4(e,t,n,o,r){let{a:s,c:a,w:i,h:m,low:l,high:h}=o,c=n.at(-1).to,d=0,f=Math.max(s,Math.floor((e.x-c)/Dt)),u=Math.min(s+i-1,Math.floor((e.x+c)/Dt)),v=Math.max(a,Math.floor((e.z-c)/Dt)),x=Math.min(a+m-1,Math.floor((e.z+c)/Dt));for(let E=f;E<=u;E++)for(let w=v;w<=x;w++){let M=E*Dt,g=w*Dt,y=Math.max(M-e.x,0,e.x-M-Dt),b=Math.max(g-e.z,0,e.z-g-Dt);if(y*y+b*b>c*c*1.0001)continue;let _=(E-s)*m+w-a,p=l[_],z=h[_];if(z<p)continue;let S=Math.max(p-e.y,0,e.y-z),k=Math.sqrt(y*y+S*S+b*b);if(k>=c||t&&!r4(t,M,g,p,z))continue;let T=o4[d]||={x:.5,z:.5,d:.5,level:0},H=0;for(;H<n.length&&!(k<n[H].to);)H++;T.x=M,T.z=g,T.d=k,T.level=H,D0[d++]=T}D0.length=d,D0.sort(n4);for(let E=0;E<d;E++)r(D0[E]);return d}function Xh(e,t,n,o){t.uTurf.value=n;let r=Jy(e),s=new gn,a=new ze,i=new Wt,m=new Te;s.name="fine_turf";let l=new ft({side:Ve,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:er+Sn+Si+B0()+Ms+S2+c0+e4,fragmentShader:t4,uniforms:{...t,uMost:{value:jh[e]},uReach:{value:r.at(-1).to},uFull:{value:Ql[e]},uPx:{value:.001}}});l.name="fine turf";let h=a4(n,o),c=(w,M)=>(Math.round(w/Dt)-h.a)*h.h+Math.round(M/Dt)-h.c,d=r.map((w,M)=>{let g=new Mf,y=r[M+1],b=e==="phone"?w.to+100*w.pairs+(y&&y.pairs<w.pairs?1e3*y.pairs:0):0,_=e==="phone"?1:{3:1.14,4:1.03}[w.pairs]||1,p=[],z=[],S=Math.ceil(Math.PI*((w.to/Dt+1.5)**2-Math.max(0,w.from/Dt-1)**2));for(let H=0;H<w.pairs;H++){let P=e==="phone"?H/(w.pairs-1):1-(1-H/(w.pairs-1))**1.3;p.push(P,-_,b,P,_,b),H&&(z.push(H*2-2,H*2-1,H*2),H<w.pairs-1&&z.push(H*2-1,H*2+1,H*2))}g.setAttribute("position",new Ge(p,3)),g.setIndex(z);let k=new hf(new Float32Array(S*4),4,!1,w.blades);k.setUsage(di),g.setAttribute("aSquare",k),g.instanceCount=0;let T=new Ee(g,l);return T.name="fine_turf",T.frustumCulled=T.castShadow=T.matrixAutoUpdate=!1,T.raycast=()=>{},T.renderOrder=-1,T.layers.set($h),s.add(T),{m:T,g,squares:k,most:S,count:0,blades:w.blades}}),f=()=>{for(let w of d)w.m.visible=w.count>0,w.g.instanceCount=w.count*w.blades,w.count&&(w.squares.clearUpdateRanges(),w.squares.addUpdateRange(0,w.count*4),w.squares.needsUpdate=!0)},u=({x:w,z:M,level:g})=>{let y=d[g];if(y.count>=y.most)return;let b=Math.sin(w*12.9898+M*78.233)*43758.5453,_=y.squares.array,p=y.count++*4;_[p]=w,_[p+1]=M,_[p+2]=b-Math.floor(b),_[p+3]=y.blades},v=new Map,x=(w,M)=>{let g=c(w,M),y=v.get(g);return y||v.set(g,y=new Ye(new K(w-.35,h.low[g]-.05,M-.35),new K(w+Dt+.35,h.high[g]+.5,M+Dt+.35))),y},E={group:s,levels:r,material:l,on:!0,squares:0,update(w,M){if(s.visible=E.on&&w.position.y<24,!!s.visible){w.layers.enable($h),w.updateMatrixWorld(),i.setFromProjectionMatrix(a.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),M.getDrawingBufferSize(m),l.uniforms.uPx.value=2/(w.projectionMatrix.elements[5]*m.y);for(let g of d)g.count=0;E.squares=s4(w.position,i.planes,r,h,u),f()}},cut(w){if(!(!w||!s.visible)){E.squares=0;for(let M of d){let g=M.squares.array,y=0;for(let b=0;b<M.count;b++){let _=b*4;w.hides(x(g[_],g[_+1]))||(y!==b&&g.copyWithin(y*4,_,_+4),y++)}M.count=y,E.squares+=y}f()}}};return E}function i4(e){let t={},n=[];for(let[o,[r,s,a]]of Object.entries(ph)){let i=r*s,m=a==="b",l=new Uint8Array((m?e.nb:e.nv)*i);n.push({name:o,dst:l,stride:i,blade:m}),t[o]=l.buffer}return{views:t,put(o,r){let s=e.segments[o];for(let{name:a,dst:i,stride:m,blade:l}of n)i.set(new Uint8Array(r[a]),(l?s.b0:s.v0)*m)}}}var Yh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function c4(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let s=dh(e),a=s.segments,i=Math.min(a.length,o),m=i4(s),l=async()=>{let c=uh(Gl(s,e));for(let[d,f]of a.entries()){await new Promise(x=>setTimeout(x,0));let{a:u,b:v}=Il(s,e,t,f);m.put(d,mh(c,s.params,f,u,v,r))}return{header:s,views:m.views}};if(!n||i<1||typeof Worker>"u")return l();let h=[];try{await new Promise((c,d)=>{let f=0,u=0,v=x=>{if(f>=a.length)return;let E=f++,{a:w,b:M}=Il(s,e,t,a[E]),g={i:E,seg:a[E],params:s.params,twins:r,a:Yh(w),b:Yh(M)};x.tables||(g.tables=Gl(s,e).slice(),x.tables=!0),x.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let x=0;x<i;x++){let E=new Worker(n,{type:"module"});E.onmessage=({data:w})=>{if(w.error){d(new Error("meadow worker: "+w.error));return}try{m.put(w.i,w.views)}catch(M){d(M);return}++u===a.length?c():v(E)},E.onerror=w=>d(w.error||new Error("meadow worker: "+(w.message||"failed to start"))),h.push(E),v(E)}})}catch(c){return console.warn("meadow: decoding on the main thread ("+c.message+")"),l()}finally{for(let c of h)c.terminate()}return{header:s,views:m.views}}var C0=class{constructor(t,n){this.name=ql,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[ql];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return c4(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(o=>o.views[n.stream])):null}};var pr=e=>+(e/1048576).toFixed(1),P0="isola-visit";function Zh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function l4(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,a=0;for(let m of Object.values(s.attributes)){let l=m.isInterleavedBufferAttribute?m.data:m;t.has(l)||(t.add(l),a+=(m.isInterleavedBufferAttribute?l.stride*l.count:m.count*m.itemSize)*Zh(m))}s.index&&!t.has(s.index)&&(t.add(s.index),a+=s.index.count*Zh(s.index)),n+=a;let i=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[i]=(o[i]||0)+a}),{bytes:n,by:o}}function f4(e,t=[]){let n=new Set,o=0,r=[],s=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let i=a.image,m=i.width||0,l=i.height||0;if(!m||!l)return;let h=m*l*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=h,r.push({name:a.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:m,h:l,mb:pr(h)})};e.traverse(a=>{let i=a.material?[].concat(a.material):[];for(let m of i){for(let l of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(m[l]);if(m.uniforms)for(let l of Object.values(m.uniforms))s(l&&l.value)}});for(let a of t)s(a);return r.sort((a,i)=>i.mb-a.mb),{bytes:o,list:r}}function Qh(e){let{renderer:t,scene:n}=e,o=[],r=!1,s=null;try{let h=localStorage.getItem(P0);(h==="loading"||h==="ready")&&(s="died while "+h),localStorage.setItem(P0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(P0,"left")}catch{}});let a=null,i=-1e9,m=(h=!0)=>{let c=performance.now();(h||!a||c-i>1e4)&&(a={geo:l4(n),tex:f4(n,e.extraTextures||[])},i=c);let{geo:d,tex:f}=a,u=(e.targets?e.targets():[]).map(b=>({...b,mb:pr(b.w*b.h*b.bpp)})),v=+u.reduce((b,_)=>b+_.mb,0).toFixed(1),x=o.slice().sort((b,_)=>b-_),E=x.length?{median:+x[x.length>>1].toFixed(1),p90:+x[Math.floor(x.length*.9)].toFixed(1),n:x.length}:null,w=performance.memory?pr(performance.memory.usedJSHeapSize):null,M=e.load?e.load():{},g=b=>M[b]===void 0?null:Math.round(M[b]-M.t0),y=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[y.width,y.height],css:[innerWidth,innerHeight],geometryMB:pr(d.bytes),geometryBy:Object.fromEntries(Object.entries(d.by).sort((b,_)=>_[1]-b[1]).slice(0,12).map(([b,_])=>[b,pr(_)])),texturesMB:pr(f.bytes),textures:f.list.slice(0,12),targetsMB:v,targets:u,totalMB:+(pr(d.bytes)+pr(f.bytes)+v+(w||0)).toFixed(0),heapMB:w,frame:E,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>m(!0);let l=null;if(e.overlay){l=document.createElement("pre"),l.id="stats",l.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(l);let h=()=>{let c=m(!1),d=c.tier||{};l.textContent=[`${c.build}  ${d.memory?"phone tier":"desktop tier"}${d.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${d.applied&&d.applied.length?"  ladder "+JSON.stringify(d.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(o.push(h),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(P0,"ready")}catch{}},snapshot:m}}var u4=.7,Jh=.7,ev=1.3,d4=1.5,Jl=.25,m4=[2,3];function tv({camera:e,grid:t,eye:n=1.8,pad:o=u4}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function s(u){let x=u.geometry.attributes.position;u.updateWorldMatrix(!0,!1);let E=new K,w=new Ye().setFromObject(u),M={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<x.count;g++){E.fromBufferAttribute(x,g).applyMatrix4(u.matrixWorld);let y=Math.min(111,Math.max(0,Math.floor((E.x-M.x0)/M.cw))),_=Math.min(111,Math.max(0,Math.floor((E.z-M.z0)/M.ch)))*112+y;E.y>M.h[_]&&(M.h[_]=E.y)}for(let g=0;g<6;g++){let y=M.h.slice();for(let b=0;b<112;b++)for(let _=0;_<112;_++){let p=b*112+_;if(y[p]>-1e8)continue;let z=-1e9;for(let[S,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let T=_+S,H=b+k;if(T<0||H<0||T>=112||H>=112)continue;let P=y[H*112+T];P>z&&(z=P)}z>-1e8&&(M.h[p]=z)}}for(let g=0;g<12544;g++)M.h[g]<-1e8&&(M.h[g]=0);r.grid=M}function a(u,v){let x=r.grid;if(!x)return 0;let E=(u-x.x0)/x.cw-.5,w=(v-x.z0)/x.ch-.5;if(E<-1||w<-1||E>x.N||w>x.N)return 0;let M=Math.min(x.N-2,Math.max(0,Math.floor(E))),g=Math.min(x.N-2,Math.max(0,Math.floor(w))),y=Math.min(1,Math.max(0,E-M)),b=Math.min(1,Math.max(0,w-g)),_=x.h,p=x.N,z=_[g*p+M]*(1-y)+_[g*p+M+1]*y,S=_[(g+1)*p+M]*(1-y)+_[(g+1)*p+M+1]*y;return z*(1-b)+S*b}let i=new K,m=new K;function l(u,v,x){u.updateWorldMatrix(!0,!1),u.geometry.computeBoundingBox();let E=new K;u.matrixWorld.decompose(new K,new Mt,E);let w=u.geometry.boundingBox.clone();w.min.x-=v/E.x,w.max.x+=v/E.x,w.min.y-=v/E.y,w.max.y+=v/E.y,w.min.z-=v/E.z,w.max.z+=v/E.z,r.boxes.push({mat:u.matrixWorld.clone(),inv:u.matrixWorld.clone().invert(),bb:w,tag:x})}function h(u,v){u.updateWorldMatrix(!0,!1);let x=u.geometry.attributes.position,E=new K,w=[],M=0,g=0,y=-1e9;for(let P=0;P<x.count;P+=Math.max(1,Math.floor(x.count/2e3)))E.fromBufferAttribute(x,P).applyMatrix4(u.matrixWorld),w.push([E.x,E.z]),M+=E.x,g+=E.z,y=Math.max(y,E.y);M/=w.length,g/=w.length;let b=0,_=0,p=0;for(let[P,R]of w)b+=(P-M)**2,_+=(P-M)*(R-g),p+=(R-g)**2;let z=.5*Math.atan2(2*_,b-p),S=Math.cos(z),k=Math.sin(z),T=1e9,H=-1e9;for(let[P,R]of w){let C=(P-M)*S+(R-g)*k;T=Math.min(T,C),H=Math.max(H,C)}r.lines.push({ax:M+S*T,az:g+k*T,bx:M+S*H,bz:g+k*H,r:v,top:y+v})}function c(u,v){let x=u.dot(v);x<0&&u.addScaledVector(v,-x)}function d(u){let v=1e9;for(let E of r.boxes)v=Math.min(v,E.bb.clampPoint(i.copy(u).applyMatrix4(E.inv),i).applyMatrix4(E.mat).distanceTo(u));for(let E of r.lines){let w=E.bx-E.ax,M=E.bz-E.az,g=Math.min(1,Math.max(0,((u.x-E.ax)*w+(u.z-E.az)*M)/(w*w+M*M||1)));v=Math.min(v,Math.hypot(Math.max(0,Math.hypot(u.x-E.ax-g*w,u.z-E.az-g*M)-E.r),Math.max(0,u.y-E.top)))}let x=r.trunk;return x&&(v=Math.min(v,Math.hypot(Math.max(0,Math.hypot(u.x-x.x,u.z-x.z)-x.r),Math.max(0,u.y-x.top)))),v}function f(u,v=!1){let x=e.position;if(!v)for(let y of r.boxes){if(i.copy(x).applyMatrix4(y.inv),!y.bb.containsPoint(i))continue;let b=[i.x-y.bb.min.x,y.bb.max.x-i.x,1/0,y.bb.max.y-i.y,i.z-y.bb.min.z,y.bb.max.z-i.z],_=0;for(let p=1;p<6;p++)b[p]<b[_]&&(_=p);_===0?i.x=y.bb.min.x:_===1?i.x=y.bb.max.x:_===3?i.y=y.bb.max.y:_===4?i.z=y.bb.min.z:i.z=y.bb.max.z,x.copy(i.applyMatrix4(y.mat)),u&&(m.set(_===0?-1:_===1?1:0,_===3?1:0,_===4?-1:_===5?1:0).transformDirection(y.mat),c(u,m))}for(let y of r.lines){if(x.y>y.top)continue;let b=y.bx-y.ax,_=y.bz-y.az,p=b*b+_*_||1,z=Math.min(1,Math.max(0,((x.x-y.ax)*b+(x.z-y.az)*_)/p)),S=x.x-(y.ax+z*b),k=x.z-(y.az+z*_),T=Math.hypot(S,k);if(T<y.r){let H=y.r/Math.max(T,1e-4);x.x=y.ax+z*b+S*H,x.z=y.az+z*_+k*H,u&&T>1e-4&&c(u,m.set(S/T,0,k/T))}}let E=r.trunk;if(E&&x.y<E.top){let y=x.x-E.x,b=x.z-E.z,_=Math.hypot(y,b);if(_<E.r){let p=E.r/Math.max(_,1e-4);x.x=E.x+y*p,x.z=E.z+b*p,u&&_>1e-4&&c(u,m.set(y/_,0,b/_))}}if(v)return;let w=d(x);r.close=w<m4[r.close?1:0];let M=r.close?Math.min(e.near,Jl):r.was&&!r.hold?d4:e.near;r.was=r.close,M!==e.near&&(e.near=M,e.updateProjectionMatrix());let g=Math.max(1.2,a(x.x,x.z)+r.eye);x.y<g&&(x.y=g,u&&u.y<0&&(u.y=0))}return{COLLIDE:r,solid:d,groundY:a,registerBox:l,registerLine:h,buildGroundGrid:s,collideCamera:f}}function p4(e,t){e?.addEventListener("animationend",n=>{n.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}function ov({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:s,fov0:a,touchFirst:i,onHeroKey:m,groundY:l=null,locked:h=()=>!1}){let c=o,d=0,f={on:!0,vel:new K,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function u(){let L=new K;e.getWorldDirection(L),f.pitch=Math.asin(Mo.clamp(L.y,-1,1)),f.yaw=Math.atan2(-L.x,-L.z),f.roll=0,f.vel.set(0,0,0),f.lookX=f.lookY=0}let v={f:0,r:0},x=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),x=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."),p4(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let w=L=>{L.pointerId===f.dragId&&(f.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(h()||!f.on||L.button>1)&&(L.pointerType==="touch"&&E(),!f.drag)){f.drag=!0,f.dragId=L.pointerId,f.lastX=L.clientX,f.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(h()||!f.on||!f.drag||L.pointerId!==f.dragId)return;let A=L.pointerType==="touch"?.003:.0016,B=D=>Math.max(-150,Math.min(150,D));f.lookX-=B(L.clientX-f.lastX)*A,f.lookY-=B(L.clientY-f.lastY)*A,f.lastX=L.clientX,f.lastY=L.clientY}),addEventListener("pointerup",w),addEventListener("pointercancel",w),n.addEventListener("lostpointercapture",w),n.addEventListener("contextmenu",L=>{L.preventDefault(),f.drag&&w({pointerId:f.dragId})});let M=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function y(L){let A=L.clientX-g.cx,B=L.clientY-g.cy,D=Math.hypot(A,B),N=Math.min(D/g.R,1),q=D>0?A/D:0,W=D>0?B/D:0,Y=N<.12?0:(N-.12)/.88;v.r=q*Y,v.f=-W*Y,M.style.transform=`translate(${(q*N*g.R).toFixed(1)}px, ${(W*N*g.R).toFixed(1)}px)`}function b(L){L&&L.pointerId!==g.id||(g.id=-1,v.f=v.r=0,r.classList.remove("live"),M.style.transform="")}r.addEventListener("pointerdown",L=>{if(h()||g.id>=0)return;E();let A=r.getBoundingClientRect();g.cx=A.left+A.width/2,g.cy=A.top+A.height/2,g.id=L.pointerId,r.classList.add("live");try{r.setPointerCapture(L.pointerId)}catch{}y(L),L.preventDefault()}),r.addEventListener("pointermove",L=>{L.pointerId===g.id&&y(L)}),r.addEventListener("pointerup",b),r.addEventListener("pointercancel",b),r.addEventListener("lostpointercapture",b),i&&E();function _(L){if(h())return;let B=L>0&&Math.abs(f.lookX)+Math.abs(f.lookY)<1e-7&&!C()?1:1-Math.exp(-L*14),D=f.lookX*B,N=f.lookY*B;f.lookX-=D,f.lookY-=N,f.yaw+=D,f.pitch=Mo.clamp(f.pitch+N,-1.25,1.25);let q=f.yaw,W=f.pitch,Y=Math.cos(W);f.push.f=(S.w?1:0)-(S.s?1:0)+v.f,f.push.r=(S.d?1:0)-(S.a?1:0)+v.r;let j=f.ground,$=j&&j.update(e.position,L),ne=!!($&&$.walk),X=ne?T.set(-Math.sin(q),0,-Math.cos(q)):T.set(-Math.sin(q)*Y,Math.sin(W),-Math.cos(q)*Y),oe=H.set(Math.cos(q),0,-Math.sin(q)),J=P.set(0,0,0);S.w&&J.add(X),S.s&&J.sub(X),S.d&&J.add(oe),S.a&&J.sub(oe),(v.f||v.r)&&J.addScaledVector(X,v.f).addScaledVector(oe,v.r);let ae=J.lengthSq()>0,ce=l?l(e.position.x,e.position.z):0,re=ce>.15?1-Math.min(1,Math.max(0,(e.position.y-ce-6)/14)):0,ee=$?$.speed:18,I=ee+(Math.min(ee,9)-ee)*re;if(ae){let F=J.length();J.multiplyScalar(I*Math.min(F,1)/F)}let Z=ae?4:6;if(ae&&(d+=L,d>=.65&&c.classList.add("used")),f.vel.lerp(J,1-Math.exp(-L*Z)),!ae&&f.vel.lengthSq()<1e-4&&f.vel.set(0,0,0),e.position.addScaledVector(f.vel,L),ne)j.constrain(e.position,f.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,f.vel.y<0&&(f.vel.y=0));let F=e.position.x-14.5,O=e.position.z,U=Math.hypot(F,O);U>300&&(e.position.x=14.5+F*300/U,e.position.z=O*300/U)}f.roll=0,e.rotation.set(W,q,0,"YXZ"),j?.guiding||s(f.vel,ne),t.target.copy(e.position).addScaledVector(X,60)}let p=new Set(["w","a","s","d"]);function z(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(h()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||z(L.target))return;let A=L.key.toLowerCase();if(A==="h"){f.ground?.guiding||m();return}p.has(A)&&(S[A]=!0,c.querySelector(`[data-key="${A}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let A=L.key.toLowerCase();p.has(A)&&(S[A]=!1,c.querySelector(`[data-key="${A}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function k(){for(let L in S)S[L]=!1;c.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),f.drag=!1,document.body.classList.remove("dragging"),f.lookX=f.lookY=0,f.vel.set(0,0,0),b()}addEventListener("blur",k),addEventListener("focusin",L=>{z(L.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let T=new K,H=new K,P=new K;function R(L){if(h()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),H.set(-T.z,0,T.x);let A=Math.max(t.getDistance(),8)*.2*L;P.set(0,0,0),S.w&&P.addScaledVector(T,A),S.s&&P.addScaledVector(T,-A),S.d&&P.addScaledVector(H,A),S.a&&P.addScaledVector(H,-A),e.position.add(P),t.target.add(P);let B=t.target.x-14.5,D=t.target.z,N=Math.hypot(B,D);if(N>260){let q=260/N,W=new K(B*(q-1),0,D*(q-1));t.target.add(W),e.position.add(W)}}function C(){return S.w||S.a||S.s||S.d||!!(v.f||v.r)||f.drag||f.vel.lengthSq()>1e-4||Math.abs(f.lookX)+Math.abs(f.lookY)>1e-4}return{FLY:f,MOVE:v,KEYS:S,syncFromCamera:u,fly:_,walk:R,releaseMovement:k,enableTouch:E,active:C,get touchActive(){return x}}}function nv({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:s,onDprChange:a,light:i=!1,hooks:m={}}){let l=n||t.get("tier")==="phone"||i;l&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let h=R=>Math.min(R,i?1:l?1.5:2),c=h(devicePixelRatio),d=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,f=d(),u=l?2e6:42e5,v=R=>{let C=innerWidth*innerHeight*R*R;return C>u?R*Math.sqrt(u/C):R},x={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:l?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,v(f)),a()}function M(R){f=R,w()}let g,y=!1;function b(){clearTimeout(g),y=!1,g=setTimeout(()=>{y=innerWidth>0&&innerHeight>0},100)}function _(){return y?(y=!1,w(),!0):!1}function p(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=h(devicePixelRatio),f=Math.min(d(),E),b(),p()},{once:!0})}p();function z(R){let C=[];if(R.dpr!==void 0){if(R.dpr>=f)return null;let L=E;E=R.dpr,M(Math.min(f,E)),C.push(()=>{E=L,M(Math.min(d(),E))})}if(R.mirror){let L=s();if(!L)return null;let A=L.width;L.setSize(R.mirror,R.mirror),C.push(()=>L.setSize(A,A))}if(R.shadow){let L=r.shadow;r.shadow=Math.min(r.shadow||4096,R.shadow),C.push(()=>{r.shadow=L})}if(R.mirrorHalf){let L=r.mirrorHalf;r.mirrorHalf=!0,C.push(()=>{r.mirrorHalf=L})}if(R.shadowHold){let L=r.shadowHold;r.shadowHold=!0,C.push(()=>{r.shadowHold=L})}if(R.kuwHalf&&m.kuwHalf){let L=m.kuwHalf(!0);C.push(()=>m.kuwHalf(L))}if(R.samples!==void 0&&m.samples){let L=m.samples(R.samples);C.push(()=>m.samples(L))}if(R.bladeNear!==void 0&&m.bladeNear){let L=m.bladeNear(R.bladeNear);C.push(()=>m.bladeNear(L))}return x.applied.push(R),console.info("tier: "+JSON.stringify(R)+" (late frames)"),()=>{for(let L of C)L();x.applied.splice(x.applied.lastIndexOf(R),1),console.info("tier: back from "+JSON.stringify(R))}}let S=2e3,k=1e4;function T(R){return R.sort((C,L)=>C-L),R[Math.floor(R.length*.1)]}if(x.on&&typeof requestAnimationFrame=="function"){let R=[],C=0,L=performance.now(),A=B=>{let D=B-L;L=B,D>0&&D<200&&(R.push(D),C+=D),C>=S&&R.length>=30&&(x.period=Math.min(x.period,T(R)),R.length=0,C=0),!x.readyAt&&performance.now()-x.t0<6e4&&requestAnimationFrame(A)};requestAnimationFrame(B=>{L=B,requestAnimationFrame(A)})}function H(R,C,L=20){if(R>=200||(x.dts.push(R),x.span+=R,x.span<S||x.dts.length<30))return;let A=x.dts;x.dts=[],x.span=0,x.period=Math.min(x.period,T(A));let B=Math.max(1.5*x.period,L),D=0;for(let q of A)q>B&&D++;if(x.late=D/A.length,x.late>.2){if(x.calm=0,C-x.lastDown<4e3&&x.lastStepUp<x.lastDown)return;for(;x.step<x.ladder.length;){let q=x.step++,W=z(x.ladder[q]);if(W){x.undo.push({i:q,undo:W}),x.lastDown=C;break}}return}x.calm=x.late<.02?x.calm+S:0;let N=x.undo[x.undo.length-1];x.calm<k||!N||(x.ups[N.i]||0)>=2||(x.undo.pop(),N.undo(),x.step=N.i,x.ups[N.i]=(x.ups[N.i]||0)+1,x.calm=0,x.lastStepUp=C)}return{memory:l,light:i,TIER:x,get dpr(){return f},fitDpr:v,applyDpr:M,tierApply:z,tierStep:H,wholeLadder:()=>{for(let R of x.ladder)z(R);x.step=x.ladder.length},requestResize:b,resizeForFrame:_,get resizePending(){return y}}}function e1(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function rv(e){let n=new Uint8Array(131072),o=30263;function r(c,d){let f=new Float32Array(c*d);for(let u=0;u<f.length;u++)o=Math.imul(o,1664525)+1013904223>>>0,f[u]=o/4294967296-.5;return(u,v)=>{let x=u*c/256,E=v*d/256,w=Math.floor(x),M=Math.floor(E),g=x-w,y=E-M,b=_=>f[_*c+w]*(1-g)+f[_*c+(w+1)%c]*g;return b(M)*(1-y)+b((M+1)%d)*y}}let s=r(256,256),a=r(108,132),i=r(36,95),m=r(21,18),l=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let d=0;d<256;d++){let f=2*(c*256+d),u=i(d,c);n[f]=l(.54*s(d,c)+.67*a(d,c)+.38*u),n[f+1]=l(1.08*m(d,c)+.46*u)}let h=new e.DataTexture(n,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}var t1=8,o1=12,h4=2;function v4(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/o1))+1+Math.ceil((n*1.3+o/4)*r)):t}var n1=(e,t=0)=>e+h4+2+t;function av(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new ft({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new yn,a=[],i=new ze,m=new ze,l=new K,h=new K,c=new Mt,d=new Mt,f=new K,u=0,v=0,x=!1,E=!1,w=new ze,M=new ze;for(let g=0;n&&g<t1;g++){let y=new Ee(new Bo(2,2/o1).translate(0,1-(2*g+1)/o1,0),r);y.frustumCulled=!1,y.renderOrder=g,y.onBeforeRender=()=>{e.beginQuery(o,a[g]||=e.createQuery())},y.onAfterRender=()=>e.endQuery(o),s.add(y)}return{scene:s,get clear(){return u},line(g,y){if(!n)return y;if(x&&e.getQueryParameter(a[t1-1],e.QUERY_RESULT_AVAILABLE)){for(x=!1,u=0;!E&&u<t1&&!e.getQueryParameter(a[u],e.QUERY_RESULT);)u++;i.copy(w),m.copy(M),v=u?4:20}if(!u)return y;i.decompose(l,c,f),g.matrixWorld.decompose(h,d,f);let b=c.angleTo(d),_=l.distanceTo(h),p=.5*y*Math.abs(g.projectionMatrix.elements[5]);return b>.2||_>2||!m.equals(g.projectionMatrix)?(u=0,E=x,v=Math.min(v,4),y):v4(u,y,b,_,p)},ask(g){return!n||x||e.isContextLost()||v-- >0?!1:(x=!0,E=!1,w.copy(g.matrixWorld),M.copy(g.projectionMatrix),!0)}}}function sv({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new oa(2,2,{minFilter:mo,magFilter:mo,colorSpace:Ko,samples:t});o.depthTexture=new pi(2,2),o.depthTexture.type=ef;let r=new yn,s=new uf(-1,1,1,-1,0,1),a=new ft({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:rv(Le)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new Te(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Ee(new Bo(2,2),a));let i=new ft({defines:{FAST:0,CEL:0},uniforms:a.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),m=new yn;m.add(new Ee(new Bo(2,2),i));let l=av(e.getContext(),{tDepth:a.uniforms.tDepth,uNear:a.uniforms.uNear,uFar:a.uniforms.uFar}),h=0;function c(D,N,q){let W=e.autoClear;D.scissorTest=!1,e.setRenderTarget(D),e.clear(),D.scissor.set(0,0,D.width,Math.min(q,D.height)),D.scissorTest=!0,e.setRenderTarget(D),e.autoClear=!1,e.render(N,s),e.autoClear=W,D.scissorTest=!1}let d=n,f,u;function v(){let D=d?mo:Qr,N={type:Yn,minFilter:D,magFilter:D,depthBuffer:!1,generateMipmaps:!1};f?.dispose(),u?.dispose(),f=new oa(2,2,{...N,minFilter:Qr,magFilter:Qr}),u=new oa(2,2,N)}v();let x=new ft({glslVersion:vc,uniforms:{tA:{value:null},uStep:{value:new Te}},vertexShader:`varying vec2 vUv;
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
      }`}),E=new ft({glslVersion:vc,uniforms:{tA:{value:null},uStep:{value:new Te}},vertexShader:x.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),w=new yn,M=new yn;w.add(new Ee(new Bo(2,2),x)),M.add(new Ee(new Bo(2,2),E));let g=(()=>{let D=e.getContext();return!!(D.getExtension("EXT_color_buffer_float")||D.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function y(){let D=e.getPixelRatio(),N=Math.floor(innerWidth*D),q=Math.floor(innerHeight*D);o.setSize(N,q);let W=d?.5:1;f.setSize(Math.ceil(N*W),Math.ceil(q*W)),u.setSize(f.width,f.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(N,q)}y();let b=null,_=D=>{b=D},p=null,z=D=>{p=D},S=[],k=D=>{S.push(D)};function T(D,N,q){H(D,N,q),p?.(o,N);for(let W of S)W(o,N)}function H(D,N,q){a.uniforms.uNear.value=N.near,a.uniforms.uFar.value=N.far,e.setRenderTarget(o),e.render(D,N);let W=b?b(o,N):o.texture;a.uniforms.tDiffuse.value=W;let Y=g&&!q.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001,j=a.uniforms.uCel.value>.001?1:0,$=Y&&!d&&!j&&q.skyline!==!1,ne=$?l.line(N,o.height):o.height,X=h===2?ne:o.height,oe=X<o.height;if(T.line=X/o.height,Y){let ee=x.uniforms;ee.tA.value=W,ee.uStep.value.set(1/o.width,0),oe?c(f,w,n1(X,3)):(e.setRenderTarget(f),e.render(w,s)),E.uniforms.tA.value=f.texture,E.uniforms.uStep.value.set(0,1/f.height),oe?c(u,M,n1(X)):(e.setRenderTarget(u),e.render(M,s)),a.uniforms.tBox.value=u.texture}let J=a.defines;(J.FAST!==+Y||J.CEL!==j)&&(J.FAST=+Y,J.CEL=j,a.needsUpdate=!0),e.setRenderTarget(null),ne<o.height&&!h&&(h=1,e.compileAsync(m,s).then(()=>{h=2},()=>{}));let ae=$&&l.ask(N);if(!oe&&!ae)return e.render(r,s);let ce=e.autoClear,re=e.getPixelRatio();e.clear(),e.autoClear=!1,ae&&e.render(l.scene,s),oe&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(X+.5)/re)),e.render(r,s),oe&&(e.setScissor(0,(X+.5)/re,o.width,o.height),e.render(m,s),e.setScissorTest(!1)),e.autoClear=ce}async function P(D,N,q=null,W=[]){let Y=e.getRenderTarget(),j=D.fog;try{e.setRenderTarget(o);let $=q?e.compileAsync(R(q),N,D):e.compileAsync(D,N),ne=null;try{D.fog=null,ne=W.length&&e.compileAsync(R(W),N,D)}finally{D.fog=j}let X=g&&Promise.all([w,M].map(J=>e.compileAsync(J,s)));e.setRenderTarget(null),a.defines.FAST=+g;let oe=e.compileAsync(r,s);await Promise.all([$,ne,X,oe])}finally{e.setRenderTarget(Y)}}let R=D=>({traverse:N=>D.forEach(N),traverseVisible(){}});function C(D,N,q){let W=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(R([D]),q,N)}finally{e.setRenderTarget(W)}}function L(D){o.samples!==D&&(o.samples=D,o.dispose())}function A(D){d!==!!D&&(d=!!D,v(),y())}return{material:a,skyline:l,resize:y,render:T,setDay:_,setOver:z,addOver:k,prepare:P,prepareOne:C,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:f.width,h:f.height,bpp:16}],setSamples:L,setKuwaharaHalf:A,get kuwaharaHalf(){return d},get samples(){return o.samples},get target(){return o}}}function N0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function iv(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,r);return s<=8?1:1-N0(8,32,s)*(1-N0(.06,.16,(t.y-.02)/s))}function cv(e,t,n,o){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||t.y>10||t.y<.5)return n;let{width:a,height:i,data:m}=r,l=(t.x-s.x)*a/s.z-1,h=(t.z-s.y)*i/s.w-1;if(!(l>=-.5&&h>=-.5&&l<a-1&&h<i-1))return n;let c=Math.max(0,l),d=Math.max(0,h),f=Math.floor(c),u=Math.floor(d),v=c-f,x=d-u,E=4*(f+u*a)+3,w=E+4*a,M=m[E]+(m[E+4]-m[E])*v,g=m[w]+(m[w+4]-m[w])*v,y=8-(M+(g-M)*x)*(16/255),b=N0(2.9,6.3,y)*(1-N0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*b}var qs=class e extends Ee{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new mi;let o=this,r=n.color!==void 0?new We(n.color):new We(8355711),s=n.textureWidth||512,a=n.textureHeight||512,i=n.clipBias||0,m=n.shader||e.ReflectorShader,l=n.multisample!==void 0?n.multisample:4,h=new ff,c=new K,d=new K,f=new K,u=new ze,v=new K(0,0,-1),x=new ct,E=new K,w=new K,M=new ct,g=new ze,y=new ze,b=this.camera,_=new oa(s,a,{samples:l,type:Yn}),p=new ze;this.projectionInverse=p,n.soft&&(_.texture.generateMipmaps=!0,_.texture.minFilter=Jr,_.depthTexture=new pi(s,a));let z=new ft({name:m.name!==void 0?m.name:"unspecified",uniforms:lf.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});z.uniforms.tDiffuse.value=_.texture,z.uniforms.color.value=r,z.uniforms.textureMatrix.value=g,this.material=z,this.onBeforeRender=function(S,k,T){if(o.holdAll&&!o.holdDirection||(d.setFromMatrixPosition(o.matrixWorld),f.setFromMatrixPosition(T.matrixWorld),u.extractRotation(o.matrixWorld),c.set(0,0,1),c.applyMatrix4(u),E.subVectors(d,f),E.dot(c)>0))return;if(E.reflect(c).negate(),E.add(d),u.extractRotation(T.matrixWorld),v.set(0,0,-1),v.applyMatrix4(u),v.add(f),w.subVectors(d,v),w.reflect(c).negate(),w.add(d),b.position.copy(E),o.holdAll){b.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(y),g.multiply(b.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(b.up.set(0,1,0),b.up.applyMatrix4(u),b.up.reflect(c),b.lookAt(w),b.far=T.far,b.updateMatrixWorld(),b.projectionMatrix.copy(T.projectionMatrix),b.projectionMatrix.elements[8]*=-1,o.margin>1){let A=b.projectionMatrix.elements,B=o.margin;A[0]/=B,A[5]/=B,A[8]/=B,A[9]/=B}{let A=b.projectionMatrix.elements,B=A[14]/(A[10]-1),D=6e4;A[10]=-(D+B)/(D-B),A[14]=-2*D*B/(D-B)}y.copy(b.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(b.projectionMatrix),g.multiply(b.matrixWorldInverse),g.multiply(o.matrixWorld),h.setFromNormalAndCoplanarPoint(c,d),h.applyMatrix4(b.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let H=b.projectionMatrix;if(M.x=(Math.sign(x.x)+H.elements[8])/H.elements[0],M.y=(Math.sign(x.y)+H.elements[9])/H.elements[5],M.z=-1,M.w=(1+H.elements[10])/H.elements[14],x.multiplyScalar(2/x.dot(M)),H.elements[2]=x.x,H.elements[6]=x.y,H.elements[10]=x.z+1-i,H.elements[14]=x.w,o.holdTexture)return;p.copy(H).invert(),o.visible=!1;let P=S.getRenderTarget(),R=S.xr.enabled,C=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(_),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(k,b),S.xr.enabled=R,S.shadowMap.autoUpdate=C,S.setRenderTarget(P);let L=T.viewport;L!==void 0&&S.state.viewport(L),o.visible=!0},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),o.material.dispose()}}};qs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function lv(e){let t=null,n=!1,o=!1,r=!1,s=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(o=r=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(i){t||i<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),s=i+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function fv(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function uv({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:s,boatWaterline:a,sun:i,dev:m=[],ground:l=null,seen:h=null,mirror:{MIRROR:c,MIRROR_KEEP:d,LOD:f,knobs:u,applyBladeLod:v,skip:x=[],leaf:E=null,holdFrame:w=null,lods:M=null}}){let g=new qs(new vi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let A=e.getContext();!A.getExtension("EXT_color_buffer_float")&&!A.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=ea)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let y=g.material;y.uniforms.uSwell={value:new ct};let b=g.userData.swell=nd(y.uniforms.uSwell.value);y.uniforms.uTime=r,y.uniforms.uAway={value:0},Object.assign(y.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShNear:s.near,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),y.uniforms.uBoatPointCount={value:0},y.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new K)},y.uniforms.uBoatCenter={value:new Te},a.then(A=>{x4(A).forEach((B,D)=>y.uniforms.uBoatPlanes.value[D].set(...B)),y.uniforms.uBoatCenter.value.set(...A.center),y.uniforms.uBoatPointCount.value=A.polygon.length}).catch(A=>console.error(A));let _=g.getRenderTarget();g.userData.mirror={width:512,setSize(A){this.width=A,this.shape()},shape(){let A=o?Math.sqrt(Mo.clamp(t.aspect,.4,2.5)):1,B=4*Math.round(this.width*A/4),D=4*Math.round(this.width/A/4);(B!==_.width||D!==_.height)&&_.setSize(B,D)}};let p=lv(e.getContext()),z=-1/0;Object.assign(y.uniforms,{tMirrorDepth:{value:_.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new Te(1,1)},uMirrorSize:{value:new Te(_.width,_.height)},uSoft:{value:new Te(.008,1)}}),y.uniforms.uSun=i;let S=Array.from({length:6},()=>new ct(0,0,0,0));y.uniforms.uRip={value:S},y.uniforms.uGlitter={value:new ct(.1,1.05,.14,.78)},Object.assign(y.uniforms,{uBoatAxis:Qe.axis,uBoatHeave:Qe.heave,uBoatRoll:Qe.roll,uBoatPitch:Qe.pitch}),y.uniforms.uCamF={value:new Te(0,-1)},y.uniforms.uVfov={value:Mo.degToRad(t.fov)},y.uniforms.uCamPitch={value:0},l&&Object.assign(y.uniforms,l.uniforms,{uBedTile:sa.bed}),o&&(y.defines=Object.assign(y.defines||{},{CHEAP_WATER:""}));for(let A of m)y.defines=Object.assign(y.defines||{},{["WDEV_"+A.toUpperCase()]:""});g.updateMatrixWorld(!0),y.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},y.polygonOffset=!1,l&&(y.blending=X1,y.blendSrcAlpha=Y1,y.blendDstAlpha=Z1),y.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${l?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${l?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*vo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,y.fragmentShader=`
    ${oo}
    ${l?`#define WATER_GROUND
`+Sn+Wf:""}
    ${Cd}
    ${ru}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Ss}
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
    ${rd}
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
          const float BOX = ${(2*vo.half).toFixed(1)};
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
    }`;{let A=g.onBeforeRender,B=new Wt,D=new ze,N=[],q=g.userData.mirrored={seen:!0};g.drawMirror=function(...Y){if(u.noMirror)return;let j=u.mirrorHoldMode!=="texture";g.holdAll=T&&j,g.holdDirection=u.mirrorHoldMode==="direction",g.holdTexture=T&&!j,T||g.userData.mirror.shape();let $=()=>{A.apply(this,Y);let J=g.camera.projectionMatrix.elements;y.uniforms.uMirrorRad.value.set(J[0]/2,J[5]/2),y.uniforms.uMirrorSize.value.set(_.width,_.height)};if(T){(!g.holdAll||g.holdDirection)&&$();return}H.copy(t.matrixWorld),P.copy(t.projectionMatrix),z=performance.now(),M&&M.mirror(),c.value=1;let ne=s.lite.value;ne&&u.mirrorPlain!==!1&&(s.lite.value=2);let X=d.value;u.mirrorKeep===void 0&&(d.value=cv(l,t.position,X,o));let oe=u.mirrorKeep===void 0?iv(l,t.position):0;v(t,d.value,f.value>=.5,u.lodRangeOff,!0,oe),E&&E.mirror();for(let J of x)N.push(J.visible),J.visible=!1;try{$()}finally{c.value=0,s.lite.value=ne,d.value=X;for(let J=x.length-1;J>=0;J--)x[J].visible=N.pop();E&&E.main(),M&&M.main(),v(t,1,f.value>=.5,u.lodRangeOff)}};let W=n.onAfterShadows;n.onAfterShadows=function(Y,j,$){W&&W.apply(this,arguments),!($!==t||!g.visible)&&(D.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B.setFromProjectionMatrix(D),(!g.frustumCulled||B.intersectsObject(g))&&(!h||(q.seen=h($)))&&g.drawMirror(Y,j,$))},g.onBeforeRender=function(Y,j,$){$===t&&p.begin(performance.now())},g.onAfterRender=function(Y,j,$){$===t&&p.end()}}g.renderOrder=1,n.add(g);let k=new K,T=!1,H=new ze,P=new ze,R=()=>u.mirrorHold!==void 0&&u.mirrorHold!==null?!!u.mirrorHold:(u.mirrorHalf!==void 0?u.mirrorHalf:o)&&!u.mirrorEveryFrame&&!!(w?w():(C++&1)===1),C=0;function L(A,B,D=!1,N=null){let q=N?Math.hypot(A.position.x-N.x,A.position.z-N.z):1/0,W=D?0:Mo.smoothstep(q,3.2,6.4);B.value=g.position.y=.02+W*(ou(y.uniforms.uTime.value)-.02)+b.tick(y.uniforms.uTime.value),g.updateMatrixWorld(),y.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),A.updateWorldMatrix(!0,!1);let Y=H.equals(A.matrixWorld)&&P.equals(A.projectionMatrix),j=p.update(Y),$=performance.now()-z;u.mirrorHold!=null||u.mirrorEveryFrame||u.mirrorHalf===!1?T=R()&&(u.mirrorHold!=null||Y):T=fv(Y,j,$,o,R()),!(T&&u.mirrorHoldMode!=="texture")&&(A.getWorldDirection(k),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-k.y,0),1),g.material.uniforms.uVfov.value=Mo.degToRad(A.fov),k.y=0,k.lengthSq()>1e-6&&(k.normalize(),g.material.uniforms.uCamF.value.set(k.x,k.z)))}return{mesh:g,updateCamera:L,ripples:S,swell:b}}function x4({polygon:e,center:t}){return e.map(([n,o],r)=>{let[s,a]=e[(r+1)%e.length],i=Math.hypot(s-n,a-o);if(!i)return[0,0,1];let m=(a-o)/i,l=(n-s)/i;return[m,l,m*(n-t[0])+l*(o-t[1])]})}var W0=.008333333333333333,r1=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function dv(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function pv(){return{remainder:0,trunk:dv(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>dv(.53+.3*r1(t),.48+.12*r1(t+9),.95+.35*r1(t+3),2.2))}}function mv(e,t,n,o){let r=Math.hypot(...t),s=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=s*t[i]-a*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(n?.[i]||0),e.v[i]+=e.a[i]*o,e.d[i]+=e.v[i]*o}function hv(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=W0;)mv(e.trunk,n,null,W0),e.branches.forEach((r,s)=>mv(r,o[s],e.trunk.a,W0)),e.remainder-=W0}var Is={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function vv({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new Te,bbox:null,dynamics:pv(),uTrunk:{value:new Te},uBranch:{value:Array.from({length:6},()=>new Te)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Te},uWidth:{value:12},init(a){this.bbox?this.bbox.union(a):this.bbox=a.clone(),a=this.bbox,this.base=a.min.y,this.height=a.max.y-a.min.y,this.cx=(a.min.x+a.max.x)/2,this.cz=(a.min.z+a.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(a.max.x-a.min.x,a.max.z-a.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(a){let i=e();i.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let m=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let l=Array.from({length:6},(h,c)=>{let d=c*2.39996323;return i.at(this.cx+Math.cos(d)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(d)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});hv(this.dynamics,a,m,l),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((h,c)=>h.fromArray(this.dynamics.branches[c].d))}},o={centers:{value:Is.centers.map(a=>new K(a[0],a[1],a[2]))},radii:{value:Is.radii.map(a=>new K(...a))},right:{value:new K(...Is.right)},depth:{value:new K(...Is.depth)}};return{Tree:n,TREE_VOLUME:o,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function xv({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:s}){let a=new gn,i={base:new K(-.84,-.242,-.485).normalize(),light:null,t:.5};{let d=new Sf("#ffedd2",.55);d.castShadow=!0,d.shadow.mapSize.set(4096,4096);let f=d.shadow.camera;f.left=-vo.half,f.right=vo.half,f.top=vo.half,f.bottom=-vo.half,f.near=vo.near,f.far=vo.far,d.shadow.bias=-8e-5,d.shadow.normalBias=.055;let u=new na;u.position.set(8,2,0),a.add(u),d.target=u,a.add(d),a.add(new bf("#f4f2e8","#aeb492",.45)),i.light=d,m(.5)}function m(d){i.t=d;let f=(d-.5)*Math.PI*.85,u=i.base.clone().applyAxisAngle(new K(0,1,0),f);t.value.copy(u).negate(),i.light.position.copy(u.multiplyScalar(-420)).add(i.light.target.position)}function l(d){n.value=d?1:0,o.value=d?1:0,d?e.add(a):e.remove(a)}function h(){if(!i.light)return;let d=s.shadow||4096;if(d!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(d,d),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let f=4096/d;i.light.shadow.bias=-8e-5*f,i.light.shadow.normalBias=.055*f}}function c(){i.light&&(i.light.shadow.map&&(r.map.value=i.light.shadow.map.texture,r.matrix.value.copy(i.light.shadow.matrix),r.size.value.copy(i.light.shadow.mapSize)),r.on.value=a.parent===e&&i.light.shadow.map?r.strength??1:0)}return{SUN:i,sunRig:a,placeSun:m,setLiveLight:l,updateShadowMapSize:h,updateShadowUniforms:c}}var y4=18/36;function O0(e){return 2*Math.atan(y4/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(O0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var gv=-.135;function w4(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(gv+t*(-.2068-gv))*n}var b4=.122;function yv({canvas:e}){let t=new mi(O0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:b4,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,w4(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new K(3,4.45,120),s=new K(8,4.45,0);t.position.copy(r);let a=null,i=null,m={target:s.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(m.target)};e.style.touchAction="none";let l=()=>i||=import("./OrbitControls-CBRGK2CX.js").then(({OrbitControls:w})=>{let M=new w(t,e);M.target=m.target,M.enableDamping=!0,M.dampingFactor=.06,M.minDistance=6,M.maxDistance=320,M.maxPolarAngle=Math.PI*.495,M.enabled=!h.on,a=M}),h=null,c=()=>{};function d(w){h=w.FLY,c=()=>w.syncFromCamera()}function f(w,M,g,y,b,_){return t.position.set(w,M,g),t.lookAt(y,b,_),c(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function u(w){if(h.on=w==="fly",h.on)m.update(),c(),a&&(a.enabled=!1);else{let g=new K;t.getWorldDirection(g),m.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=h.fov0,o(),a?(a.enabled=!0,a.update()):l().catch(y=>{i=null,console.error("the orbit camera did not load",y)})}let M=document.getElementById("c-cam");M&&M.value!==w&&(M.value=w)}function v(){a&&(a.enabled=!1),t.position.copy(r),m.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=O0(t.aspect),o(),t.updateProjectionMatrix(),h.on=!0,c();let w=document.getElementById("c-cam");w&&(w.value="fly")}let x=1.33;function E(){v(),t.position.lerpVectors(s,r,x),m.target.copy(s)}return{camera:t,controls:m,heroFov:O0,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:x,LOOKAT:f,setCamMode:u,restoreHero:v,restoreDefault:E,bindFly:d}}var no=.008333333333333333,S4=no*no,a1=Math.exp(-1.1*no),M4=28,Gs=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let l of r)this.inv[l]=0;this.pins=r;let s=[];this.accumulator=0,this.time=0;let a=(l,h,c)=>{let d=Math.hypot(...[0,1,2].map(f=>o[l*3+f]-o[h*3+f]));s.push({a:l,b:h,length:d,compliance:c})};for(let l=0;l<n;l++)for(let h=0;h<t;h++){let c=l*t+h;h+1<t&&a(c,c+1,1e-8),l+1<n&&a(c,c+t,1e-8),h+1<t&&l+1<n&&(a(c,c+t+1,5e-8),a(c+1,c+t,5e-8)),h+2<t&&a(c,c+2,2e-4),l+2<n&&a(c,c+2*t,2e-4)}let i=s.filter(l=>this.inv[l.a]+this.inv[l.b]>0),m=i.length;this.ends=new Int32Array(m*2),this.length=new Float64Array(m),this.alpha=new Float64Array(m),this.lambda=new Float64Array(m),this.share=new Float64Array(m),this.give=new Float64Array(m*2),i.forEach((l,h)=>{this.give[h*2]=this.inv[l.a],this.give[h*2+1]=this.inv[l.b],this.ends[h*2]=l.a*3,this.ends[h*2+1]=l.b*3,this.length[h]=l.length,this.alpha[h]=l.compliance/S4,this.share[h]=1/(this.inv[l.a]+this.inv[l.b]+this.alpha[h])}),this.taut=s.filter(l=>l.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let l=0;l<this.inv.length;l++){let h=r[0],c=1/0;for(let d of r){let f=Math.hypot(...[0,1,2].map(u=>o[l*3+u]-o[d*3+u]));f<c&&(c=f,h=d)}this.tetherPin[l]=h*3,this.tetherLength[l]=c*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=no;)this.substep(n,o),this.accumulator-=no}substep(t,n){let{x:o,previous:r,velocity:s,inv:a,rest:i,nx:m,ny:l}=this,h=a.length;r.set(o),this.time+=no;let c=this.time*2.6,d=this.time*4.3,f=this.time*7.1;for(let _=0,p=0,z=0;_<h;_++,++z===m&&(z=0,p++)){let S=_*3;if(!a[_]){o[S]=i[S],o[S+1]=i[S+1],o[S+2]=i[S+2],s[S]=s[S+1]=s[S+2]=0;continue}let k=z>0?S-3:S,T=z+1<m?S+3:S,H=p>0?S-3*m:S,P=p+1<l?S+3*m:S,R=r[T]-r[k],C=r[T+1]-r[k+1],L=r[T+2]-r[k+2],A=r[P]-r[H],B=r[P+1]-r[H+1],D=r[P+2]-r[H+2],N=C*D-L*B,q=L*A-R*D,W=R*B-C*A,Y=Math.sqrt(N*N+q*q+W*W)||1;N/=Y,q/=Y,W/=Y;let j=t(r[S],r[S+1],r[S+2]),$=j[0],ne=j[1],X=$-s[S],oe=-s[S+1],J=ne-s[S+2],ae=X*N+oe*q+J*W,ce=Math.sqrt($*$+ne*ne),re=Math.max(0,Math.min(1,(3.5-ce)/1.5)),ee=1+3*re*re*(3-2*re),I=i[S]*.72+i[S+2]*.61,Z=re*Math.min(1.3,ce*1.35)*(.95*Math.sin(c+I+i[S+1]*.65)+.28*Math.sin(d+I*1.7-i[S+1]*1.2)+.95*(p/l)*(p/l)*Math.sin(f-I*9+p*.8)),F=ae+Z,O=Math.max(-28,Math.min(28,1.05*ee*F*Math.abs(F))),U=(.06+.18*Math.min(10,Math.sqrt(X*X+oe*oe+J*J)))*(1+.4*re);s[S]=(s[S]+(O*N+U*(X-ae*N))*no)*a1,s[S+1]=(s[S+1]+(O*q+U*(oe-ae*q)-9.81)*no)*a1,s[S+2]=(s[S+2]+(O*W+U*(J-ae*W))*no)*a1,o[S]+=s[S]*no,o[S+1]+=s[S+1]*no,o[S+2]+=s[S+2]*no}let{ends:u,give:v,length:x,alpha:E,lambda:w,share:M,tetherPin:g,tetherLength:y}=this,b=x.length;w.fill(0);for(let _=0;_<M4;_++){for(let p=0;p<b;p++){let z=u[p*2],S=u[p*2+1],k=o[S]-o[z],T=o[S+1]-o[z+1],H=o[S+2]-o[z+2],P=Math.sqrt(k*k+T*T+H*H)||1e-9,R=(x[p]-P-E[p]*w[p])*M[p];w[p]+=R;let C=R/P,L=v[p*2]*C,A=v[p*2+1]*C;o[z]-=L*k,o[z+1]-=L*T,o[z+2]-=L*H,o[S]+=A*k,o[S+1]+=A*T,o[S+2]+=A*H}for(let p=0;p<h;p++)if(a[p]){let z=p*3,S=g[p],k=y[p],T=o[z]-i[S],H=o[z+1]-i[S+1],P=o[z+2]-i[S+2],R=T*T+H*H+P*P;if(R>k*k){let C=k/Math.sqrt(R);o[z]=i[S]+T*C,o[z+1]=i[S+1]+H*C,o[z+2]=i[S+2]+P*C}o[z+1]<n&&(o[z+1]=n)}}for(let _=0;_<h;_++)if(a[_]){let p=_*3;s[p]=(o[p]-r[p])/no,s[p+1]=(o[p+1]-r[p+1])/no,s[p+2]=(o[p+2]-r[p+2])/no}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function wv(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),E4(e)}function E4(e){return(e.parent?e.parent.matrixWorld.clone().invert():new ze).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new Ye().setFromObject(e)}function bv(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[a,i,m]=[t[s]*3,t[s+1]*3,t[s+2]*3],l=(c,d,f)=>e[c+f]-e[d+f],h=[0,1,2].map(c=>{let d=(c+1)%3,f=(c+2)%3;return l(m,i,d)*l(a,i,f)-l(m,i,f)*l(a,i,d)});for(let c of[a,i,m])for(let d=0;d<3;d++)r[c+d]+=h[d]}for(let s=0;s<r.length;s+=3){let a=1/(Math.hypot(r[s],r[s+1],r[s+2])||1);r[s]*=a,r[s+1]*=a,r[s+2]*=a}for(let s=0;s<e.length/3;s++){let a=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),i=n.get(a);if(!i){n.set(a,[[s]]);continue}let m=i.find(([l])=>r[l*3]*r[s*3]+r[l*3+1]*r[s*3+1]+r[l*3+2]*r[s*3+2]>.15);m?m.push(s):i.push([s])}for(let s of n.values())for(let a of s)a.length>1&&o.push(a.length,...a);return Int32Array.from(o)}function Sv(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,s=0,a=n+1+t[n];for(let m=n+1;m<a;m++){let l=t[m]*3;o+=e[l],r+=e[l+1],s+=e[l+2]}let i=1/(Math.sqrt(o*o+r*r+s*s)||1);o*=i,r*=i,s*=i;for(let m=n+1;m<a;m++){let l=t[m]*3;e[l]=o,e[l+1]=r,e[l+2]=s}}}function _4(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),s=new Float64Array(r.length),a=new Float64Array(o.length);for(let i=0;i<o.length;i++){let m=n[i];o[i]=m.id,a[i]=m.blend,r.set(m.keys,i*4),s.set(m.weights,i*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:s,blend:a}})}var z4=1/30;function Mv(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let s=this.bind(o),a=performance.now();for(;!s.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(o){let r=o.geometry,s=r.attributes.position,a=Float32Array.from(s.array),i=s.count;o.updateWorldMatrix(!0,!1);for(let R=0;R<i;R++)a[R*3+1]=-s.getZ(R),a[R*3+2]=s.getY(R);let m=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),l=new e.Vector3(1,0,0).transformDirection(m),h=new e.Vector3(l.z,0,-l.x),c=R=>.208+.12*R*R,d=new Uint8Array(i),f=Int32Array.from({length:i},(R,C)=>C),u=R=>{for(;f[R]!==R;)f[R]=f[f[R]],R=f[R];return R},v=(R,C)=>{d[R]&&d[C]&&(f[u(R)]=u(C))},x=new Map;for(let R=0;R<i;R++){R%2048||(yield);let C=a[R*3],L=a[R*3+2];if(d[R]=Math.abs(C)<.858&&L<c(C)-.012,!d[R])continue;let A=C>.704?1:0,B=Math.round(C*1e4),D=Math.round(a[R*3+1]*1e4),N=Math.round(L*1e4),q=Math.abs(B)<5e4&&Math.abs(D)<5e4&&Math.abs(N)<5e4?(((B+5e4)*100001+(D+5e4))*100001+(N+5e4))*2+A:`${B},${D},${N},${A}`;x.has(q)?v(R,x.get(q)):x.set(q,R)}let E=r.index?.array||Uint32Array.from({length:i},(R,C)=>C);for(let R=0;R<E.length;R+=3)for(let C=0;C<3;C++){!C&&!(R%6144)&&(yield);let L=E[R+C],A=E[R+(C+1)%3];a[L*3]>.704==a[A*3]>.704&&v(L,A)}let w=new Map;for(let R=0;R<i;R++){if(R%4096||(yield),!d[R])continue;let C=u(R);w.has(C)||w.set(C,[]),w.get(C).push(R)}let M=[...w.values()].filter(R=>R.length>150),g=.004,y=.003,b=new Map,_=new Uint8Array(i),p=(R,C,L)=>Math.abs(R)<5e4&&Math.abs(C)<5e4&&Math.abs(L)<5e4?((R+5e4)*100001+(C+5e4))*100001+(L+5e4):`${R},${C},${L}`,z=0;for(let R=0;R<M.length;R++)for(let C of M[R]){z++%1024||(yield),_[C]=1;let L=p(Math.floor(a[C*3]/g),Math.floor(a[C*3+1]/g),Math.floor(a[C*3+2]/g));b.has(L)||b.set(L,[]),b.get(L).push({id:C,garment:R})}for(let R=0;R<i;R++)if(d[R]&&!_[R]){z++%384||(yield);let C=a[R*3],L=a[R*3+1],A=a[R*3+2],B=Math.floor(C/g),D=Math.floor(L/g),N=Math.floor(A/g),q=-1,W=y*y;for(let Y=-1;Y<=1;Y++)for(let j=-1;j<=1;j++)for(let $=-1;$<=1;$++)for(let ne of b.get(p(B+Y,D+j,N+$))||[]){let X=ne.id*3,oe=C-a[X],J=L-a[X+1],ae=A-a[X+2],ce=oe*oe+J*J+ae*ae;ce<W&&(W=ce,q=ne.garment)}q>=0&&M[q].push(R)}yield,wv(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let S=new Int8Array(i).fill(-1);M.forEach((R,C)=>{for(let L of R)S[L]=C});let k=this.line=md(r,R=>S[R]>=0);r.index&&r.setIndex(k.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let T=[];for(let R of M){let C=1/0,L=-1/0,A=1/0;for(let ne of R)C=Math.min(C,a[ne*3]),L=Math.max(L,a[ne*3]),A=Math.min(A,a[ne*3+2]);let B=m.getMaxScaleOnAxis(),D=(L-C)*B,N=Math.max(5,Math.ceil(D/.09)+1),q=Math.max(5,Math.ceil((c((C+L)/2)-A)*B/.09)+1),W=[],Y=new e.Vector3;for(let ne=0;ne<q;ne++)for(let X=0;X<N;X++){let oe=C+(L-C)*X/(N-1),J=ne/(q-1);Y.set(oe,0,c(oe)+(A-c(oe))*J).applyMatrix4(m),W.push(...Y.toArray())}let j=new Gs({nx:N,ny:q,positions:W,pins:[0,N-1]}),$=[];for(let ne of R){z++%1024||(yield);let X=a[ne*3],oe=a[ne*3+2],J=Math.max(0,Math.min(N-1.00001,(X-C)/(L-C)*(N-1))),ae=Math.max(0,Math.min(q-1.00001,(c(X)-oe)/(c(X)-A)*(q-1))),ce=Math.floor(J),re=Math.floor(ae),ee=J-ce,I=ae-re,Z=[re*N+ce,re*N+ce+1,(re+1)*N+ce,(re+1)*N+ce+1],F=[(1-ee)*(1-I),ee*(1-I),(1-ee)*I,ee*I],O=(c(X)-oe)*B,U=Math.min(1,Math.max(0,(O-.03)/.09));$.push({id:ne,keys:Z,weights:F,blend:U})}this.garments.push({patch:j,binding:$,normal:h}),T.push({ids:R,w:(L-C)*B,x:(C+L)/2,at:ne=>[(a[ne*3]-C)*B,(c(a[ne*3])-a[ne*3+2])*B]})}yield;let H=id(i,T.sort((R,C)=>R.x-C.x),r.index?.array),P=T.map(R=>{let C=Math.ceil(R.w*100)+1,L=new Float64Array(C),A=new Uint16Array(C);for(let B of R.ids)if(H[B*4+1]<900){let N=Math.min(C-1,Math.floor(H[B*4]/100));L[N]+=H[B*4+2],A[N]++}return B=>{let D=B*100-.5,N=Math.floor(D),q=W=>{for(let Y=0;Y<9;Y++)for(let j of[W-Y,W+Y])if(j>=0&&j<C&&A[j])return L[j]/A[j];return 0};return q(N)+(q(N+1)-q(N))*(D-N)}});for(let R of k.strays){let C=-1,L=null,A=.1;T.forEach((B,D)=>{let N=B.at(R),q=Math.max(-N[0],N[0]-B.w,0);(q<A||q===A&&C>=0&&B.w<T[C].w)&&(A=q,C=D,L=[Math.min(B.w,Math.max(0,N[0])),Math.max(0,N[1])])}),C>=0&&(H[R*4]=L[0]*1e4,H[R*4+1]=L[1]*1e4,H[R*4+2]=P[C](L[0]),H[R*4+3]=C+2)}r.setAttribute("aCloth",new e.BufferAttribute(H,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((R,C)=>R+C.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(h){console.warn("cloth worker unavailable, solving on the main thread",h);return}let s=this.mesh.geometry,a=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(h,c)=>c);r.onmessage=h=>{let c=h.data;if(c.type==="ready"){this.affected=c.affected,this.normal.array.set(c.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(c.type==="result"){let d=new Float32Array(c.data),f=d.length,u=this.from;if(!this.to)this.from=d.slice();else if(this.alpha===1)this.from=this.to;else{let E=this.from,w=this.to,M=this.alpha;for(let g=0;g<f;g++)E[g]+=(w[g]-E[g])*M;u=w}let v=performance.now(),x=this.lastResultAt?(v-this.lastResultAt)/1e3:0;this.lastResultAt=v,this.to=d,this.alpha=0,this.blendDt=Math.max(c.dt||0,Math.min(x,.25),.001),this.buffer=u?u.buffer:null,this.inFlight=!1,this.lastMaxStretch=c.maxStretch}},r.onerror=h=>{console.warn("cloth worker failed, solving on the main thread",h.message||h),this.worker=null,this.workerReady=!1,this.inFlight=!1};let i=Float32Array.from(this.rest),m=_4(this),l=[a.buffer,i.buffer];for(let h of m)l.push(h.keys.buffer,h.weights.buffer,h.blend.buffer,h.ids.buffer);r.postMessage({type:"init",rest:i,index:a,garments:m,dir:o.dir,top:o.top},l),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,z4);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[i,m]=this.cfg.state(),l=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:i,adv:m,buffer:l},l?[l]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let i=this.from,m=this.to,l=this.alpha,h=this.position.array,c=this.normal.array,d=this.affected;for(let f=0;f<d.length;f++){let u=d[f]*3,v=f*6;h[u]=i[v]+(m[v]-i[v])*l,h[u+1]=i[v+1]+(m[v+1]-i[v+1])*l,h[u+2]=i[v+2]+(m[v+2]-i[v+2])*l;let x=i[v+3]+(m[v+3]-i[v+3])*l,E=i[v+4]+(m[v+4]-i[v+4])*l,w=i[v+5]+(m[v+5]-i[v+5])*l,M=Math.sqrt(x*x+E*E+w*w)||1;c[u]=x/M,c[u+1]=E/M,c[u+2]=w/M}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,s=this.normal.array;for(let{patch:a,binding:i}of this.garments){a.step(o,t);for(let{id:m,keys:l,weights:h,blend:c}of i)for(let d=0;d<3;d++){let f=0;for(let u=0;u<4;u++)f+=(a.x[l[u]*3+d]-a.rest[l[u]*3+d])*h[u];r[m*3+d]=this.rest[m*3+d]+f*c,s[m*3+d]=this.restNormal[m*3+d]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Sv(this.normal.array,this.joined||=bv(this.rest,this.mesh.geometry.index.array))}}}function Ev({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new K(.9207,.3903,0)}},s=e;function a(g,y){let b=Math.sin(g*127.1+y*311.7)*43758.5453;return b-Math.floor(b)}let i=new Float64Array(256*6).fill(NaN);function m(g,y,b){i[g]=y,i[g+1]=b,i[g+2]=a(y,b),i[g+3]=a(y+1,b),i[g+4]=a(y,b+1),i[g+5]=a(y+1,b+1)}function l(g,y){let b=((y&15)*16+(g&15))*6;return(i[b]!==g||i[b+1]!==y)&&m(b,g,y),b+2}function h(g,y){let b=Math.floor(g),_=Math.floor(y),p=g-b,z=y-_;p=p*p*(3-2*p),z=z*z*(3-2*z);let S=l(b,_),k=i[S],T=i[S+1],H=i[S+2],P=i[S+3];return(k*(1-p)+T*p)*(1-z)+(H*(1-p)+P*p)*z}let c=new Float64Array(8),d=(g,y)=>{c[g]=i[y],c[g+1]=i[y+1],c[g+2]=i[y+2],c[g+3]=i[y+3]},f=Za.toHalfFloat;function u(){let g=0,y=0;for(;g===0;)g=Math.random();for(;y===0;)y=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*y)}let v={x:NaN,y:NaN,z:NaN},x={dir:new Te(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+b*Math.sqrt(g)*u(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,y,b,_){return v.x=g,v.y=y,v.z=b,this.atPoint(v,_)},atPoint({x:g,y,z:b},_){let p=this.dir,z=g*p.x+b*p.y-this.adv,S=-g*p.y+b*p.x,k=h(z*.04,S*.1),T=h(z*.17+7.3,S*.24-3.1),H=.45+1*k+.35*(T-.5),P=.55+.45*Math.min(Math.max((y-s+.4)/5,0),1),R=this.U*H*P,C=(T-.5)*.45,L=Math.cos(C),A=Math.sin(C);return _.x=R*(p.x*L-p.y*A),_.y=R*(p.x*A+p.y*L),_}},E={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Te},uSize:{value:new Te(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let y=this.W*this.H;this.d=new Float32Array(y*2),this.v=new Float32Array(y*2),this.w0=new Float32Array(y);for(let b=0;b<this.H;b++)for(let _=0;_<this.W;_++)this.w0[b*this.W+_]=2*Math.PI*(1.15+.09*(h(_*.11,b*.13)-.5));this.data=new Uint16Array(y*4),this.tex=new Zn(this.data,this.W,this.H,ta,Yn),this.tex.minFilter=this.tex.magFilter=mo,this.tex.wrapS=this.tex.wrapT=fi,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:y,H:b,d:_,v:p,w0:z,data:S}=this,k=this.uSize.value.x/y,T=this.uSize.value.y/b,H=this.uMin.value.x,P=this.uMin.value.y,R=.38,C=.7,L=.16,A=3,B=x.dir.x,D=x.dir.y,N=x.adv,q=x.U,W=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),Y=.35,j=(1-Y)*1.05*x.mean*x.mean*W*W,$=C*j*B,ne=C*j*D,X=C*Y,oe=NaN,J=NaN,ae=NaN,ce=NaN;for(let re=0;re<b;re++){let ee=P+(re+.5)*T,I=ee*D,Z=ee*B;for(let F=0;F<y;F++){let O=re*y+F,U=O*2,ie=H+(F+.5)*k,de=ie*B+I-N,me=-ie*D+Z,Q=de*.04,se=me*.1,ue=Math.floor(Q),ve=Math.floor(se);Q-=ue,se-=ve,Q=Q*Q*(3-2*Q),se=se*se*(3-2*se),(ue!==oe||ve!==J)&&(oe=ue,J=ve,d(0,l(ue,ve)));let Se=(c[0]*(1-Q)+c[1]*Q)*(1-se)+(c[2]*(1-Q)+c[3]*Q)*se;Q=de*.17+7.3,se=me*.24-3.1,ue=Math.floor(Q),ve=Math.floor(se),Q-=ue,se-=ve,Q=Q*Q*(3-2*Q),se=se*se*(3-2*se),(ue!==ae||ve!==ce)&&(ae=ue,ce=ve,d(4,l(ue,ve)));let Me=(c[4]*(1-Q)+c[5]*Q)*(1-se)+(c[6]*(1-Q)+c[7]*Q)*se,Re=q*(.45+1*Se+.35*(Me-.5))*W,He=(Me-.5)*.45,_e=Math.cos(He),Ce=Math.sin(He),mt=Re*(B*_e-D*Ce),rt=Re*(B*Ce+D*_e),St=Math.sqrt(mt*mt+rt*rt),ao=z[O],Zt=F>0?U-2:U,fo=F<y-1?U+2:U,Nt=re>0?U-2*y:U,gr=re<b-1?U+2*y:U,pn=_[Zt]+_[fo]+_[Nt]+_[gr]-4*_[U],$o=_[Zt+1]+_[fo+1]+_[Nt+1]+_[gr+1]-4*_[U+1],hn=$+X*St*mt-ao*ao*_[U]-2*R*ao*p[U]+A*pn,$n=ne+X*St*rt-ao*ao*_[U+1]-2*R*ao*p[U+1]+A*$o;p[U]+=hn*g,p[U+1]+=$n*g,_[U]+=p[U]*g,_[U+1]+=p[U+1]*g;let jo=Math.sqrt(_[U]*_[U]+_[U+1]*_[U+1]);jo>L&&(_[U]*=L/jo,_[U+1]*=L/jo),S[O*4]=f(_[U]),S[O*4+1]=f(_[U+1]),S[O*4+2]=f(St)}}this.tex.needsUpdate=!0}},w=new Te,M=Mv(Le,(g,y,b)=>(x.at(g,y,b,w),Wc([w.x,w.y],g,b,x.dir.x,x.dir.y,x.adv)),n?null:{url:t,dir:x.dir.toArray(),top:s,state:()=>[x.U,x.adv]});return{WIND:r,Wind:x,Grass:E,Cloth:M}}function _v({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),s=-1,a=0,i=0,m=0,l="loading",h=f=>{if(!Number.isFinite(f))return;a=Math.max(a,Math.min(1,f));let u=a===1?100:Math.min(99,Math.round(a*100));u!==s&&(s=u,n?.report?.(u),o&&(o.style.transform="scaleX("+u/100+")"),r&&(r.textContent=u+"%"),n&&n.setAttribute("aria-valuenow",String(u)))},c=f=>{Number.isFinite(f)&&(i=Math.max(i,f),h(i))},d=f=>{clearInterval(m),m=setInterval(()=>{if(a>=f-5e-4){clearInterval(m);return}h(Math.max(i,a+(f-a)*.08))},120)};return h(.02),e(f=>{if(f.type==="progress"&&f.total)c(.02+.43*Math.min(1,f.loaded/f.total));else if(f.type==="stage"){let u={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[f.stage];u&&typeof f.frac=="number"?(clearInterval(m),c(u[0]+(u[1]-u[0])*Math.min(1,f.frac))):u&&(c(u[0]),d(f.stage==="warming"?.855:u[1]))}else f.type==="ready"&&(clearInterval(m),c(1))}),addEventListener("message",f=>{f.origin!==location.origin||f.source!==window.parent||!f.data||l==="done"||f.data.isola==="progress"&&typeof f.data.f=="number"&&c(Math.min(.99,f.data.f))}),{ready(){l!=="done"&&(l="done",clearInterval(m),t())},get state(){return l}}}var zv=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),s1=e=>Math.atan2(Math.sin(e),Math.cos(e)),k4=1.9;function kv({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:s,onChange:a,enabled:i,lens:m=()=>{}}){let l={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},h=(I=innerWidth/innerHeight)=>{let Z=zv((I-.5)/1.1),F=l.tall,O=l.wide,U=F.fov+(O.fov-F.fov)*Z,ie=2*Math.atan(Math.tan(l.open*Math.PI/180)/I)*180/Math.PI;return{fov:Math.min(U,Math.max(32,ie)),pitch:F.pitch+(O.pitch-F.pitch)*Z}},c=0,d=null,f=()=>d?d.lens(innerWidth/innerHeight):h(),u=I=>{I===c&&!I||(c=I,m(I,f().fov,l.near))},v=null,x=[],E="free",w=null,M=new Ef,g=new Te;function y(I){I.updateWorldMatrix(!0,!1);let Z=I.geometry;Z.boundingBox||Z.computeBoundingBox();let F=Z.boundingBox.clone(),O=Z.attributes.position,U=-1/0,ie=new K,de=(F.max.x-F.min.x)*.2,me=(F.min.z+F.max.z)/2;if(O&&O.array)for(let ve=0;ve<O.count;ve++)ie.fromBufferAttribute(O,ve),Math.abs(ie.x)<de&&ie.z>me&&ie.y>U&&(U=ie.y);Number.isFinite(U)||(U=F.min.y+(F.max.y-F.min.y)*.4);let Q=I.matrixWorld.clone(),se=new K(0,U,me+(F.max.z-me)*.15).applyMatrix4(Q),ue=new K().setFromMatrixColumn(Q,2);ue.y=0,ue.normalize(),v={mat:Q,inv:Q.clone().invert(),bb:F,seat:se,fwd:ue}}function b(I,Z=0){I.updateWorldMatrix(!0,!1);let F=I.geometry;F.boundingBox||F.computeBoundingBox();let O=F.boundingBox.clone();Z&&O.expandByScalar(-Z),x.push({inv:I.matrixWorld.clone().invert(),bb:O})}let _=new K,p=new K,z=new Ye,S=new sf,k=new K;function T(I,Z,F,O,U){if(_.copy(F.origin).applyMatrix4(I),p.copy(F.direction).transformDirection(I),z.copy(Z),O){let ie=new K().setFromMatrixColumn(U,0).length(),de=new K().setFromMatrixColumn(U,1).length(),me=new K().setFromMatrixColumn(U,2).length();z.min.x-=O/ie,z.max.x+=O/ie,z.min.y-=O/de,z.max.y+=O/de,z.min.z-=O/me,z.max.z+=O/me}return S.set(_,p),S.intersectBox(z,k)?k.applyMatrix4(I.clone().invert()).distanceTo(F.origin):1/0}function H(I,Z,F){if(!v||!i())return!1;let O=t.getBoundingClientRect();g.set((I-O.left)/O.width*2-1,-((Z-O.top)/O.height)*2+1),e.updateMatrixWorld(),M.setFromCamera(g,e);let U=M.ray,ie=v.seat.distanceTo(U.origin),de=O.height/2/Math.tan(e.fov*Math.PI/360),me=Math.max(.05,(F?14:4)*ie/de),Q=T(v.inv,v.bb,U,me,v.mat);if(!Number.isFinite(Q))return!1;for(let se of x)if(T(se.inv,se.bb,U,0,null)<Q-.3)return!1;if(s()){let se=s(),ue=U.origin.x-se.x,ve=U.origin.z-se.z,Se=U.direction.x,Me=U.direction.z,Re=Se*Se+Me*Me,He=2*(ue*Se+ve*Me),_e=ue*ue+ve*ve-.6*.6,Ce=He*He-4*Re*_e;if(Re>1e-9&&Ce>0){let mt=(-He-Math.sqrt(Ce))/(2*Re);if(mt>0&&mt<Q-.3&&U.origin.y+U.direction.y*mt<se.top)return!1}}return!0}let P=(I,Z,F,O=new K)=>O.set(v.seat.x+v.fwd.x*F-v.fwd.z*I,v.seat.y+Z,v.seat.z+v.fwd.z*F+v.fwd.x*I),R=()=>Math.atan2(-v.fwd.x,-v.fwd.z);function C(I,Z,F=new K){P(0,l.up+Math.sin(Z)*l.nod,l.ahead,F);let O=l.lean+l.dip*zv((-Z-.15)/.75);return F.x+=Math.sin(I)*O,F.z+=Math.cos(I)*O,F}let L=()=>{let I=R(),{pitch:Z}=h();return{pos:C(I,Z),yaw:I,pitch:Z}};function A(){let I=new K;v.mat.decompose(new K,new Mt,I);let Z=v.seat.clone().applyMatrix4(v.inv),F=P(0,0,(v.bb.max.z-Z.z)*I.z+k4+.35),O=s();if(O){let U=F.x-O.x,ie=F.z-O.z,de=Math.hypot(U,ie);if(de<O.r+.2){let me=(O.r+.2)/Math.max(de,.001);F.x=O.x+U*me,F.z=O.z+ie*me}}return F.y=Math.max(1.2,r(F.x,F.z)+1.8),{pos:F,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let B=I=>(I=Math.pow(I,.85),I*I*I*(I*(6*I-15)+10));function D(I){let Z=0;for(let me=1;me<I.length;me++)Z+=Math.hypot(I[me].x-I[me-1].x,I[me].z-I[me-1].z);let F=Math.min(600,Math.max(8,Math.ceil(Z/.08))),O=Z/F,U=[I[0]],ie=1,de=0;for(let me=1;me<F;me++){let Q=I[ie-1],se=I[ie],ue=Math.hypot(se.x-Q.x,se.z-Q.z);for(;me*O-de>ue&&ie<I.length-1;)de+=ue,ie++,Q=se,se=I[ie],ue=Math.hypot(se.x-Q.x,se.z-Q.z);let ve=(me*O-de)/(ue||1);U.push({x:Q.x+(se.x-Q.x)*ve,z:Q.z+(se.z-Q.z)*ve})}if(U.push(I.at(-1)),I.length>2)for(let me=Math.ceil(2*(.4/O)**2)+6;me--;){let Q=U[0];for(let se=1;se<F;se++){let ue=U[se];U[se]={x:ue.x*.5+(Q.x+U[se+1].x)*.25,z:ue.z*.5+(Q.z+U[se+1].z)*.25},Q=ue}}return{p:U,L:Z}}let N=.8,q=new K;function W(I,Z,F,O,U=s1(Z.yaw-n.yaw)){let ie=(O==="seated"?n.vel:q).clone().setY(0).clampLength(0,3);q.set(0,0,0),w={lens:c,T:F,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:U,end:Z,way:F?D([{x:e.position.x,z:e.position.z},...I,{x:Z.pos.x,z:Z.pos.z}]):null,coast:ie,t:0,next:O}}function Y(I){let Z=I.x-v.seat.x,F=I.z-v.seat.z,O=v.fwd,U=-Z*O.z+F*O.x,ie=Z*O.x+F*O.z,de=s(),me=U<0?-1:1,Q=[];if(ie<.9&&!(Math.abs(U)<1.2&&ie>.2)){if(de){let se=P(me*2.1,0,-.3),ue=se.x-I.x,ve=se.z-I.z,Se=Math.min(1,Math.max(0,((de.x-I.x)*ue+(de.z-I.z)*ve)/(ue*ue+ve*ve||1)));Math.hypot(I.x+ue*Se-de.x,I.z+ve*Se-de.z)<1.1&&(me=-me)}(Math.abs(U)<1.6||ie<-.6)&&Q.push(P(me*2.15,0,-.3)),Q.push(P(me*1.35,0,.95))}else ie>1.1&&Q.push(P(Math.max(-.5,Math.min(.5,U)),0,.9));return{list:Q,way:me}}function j(){let{list:I,way:Z}=Y(e.position),F=L(),O=s1(F.yaw-n.yaw);Math.abs(O)>2.6&&O*Z>0&&(O-=Z*2*Math.PI);let U=0,ie=e.position;for(let de of[...I,F.pos])U+=Math.hypot(de.x-ie.x,de.z-ie.z),ie=de;W(I,F,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(U,.62),2.2+.75*Math.abs(O))),"seated",O)}function $(I,Z=null){if(!(!(v||Z)||E==="in"||E==="seated")){if(d=Z,E="in",a(!0),d){let F=d.pose(innerWidth/innerHeight),O=s1(F.yaw-n.yaw);W([],F,I?0:d.lasts(e.position.distanceTo(F.pos),Math.abs(O)),"seated",O),I&&X(0);return}I?(W([],L(),0,"seated"),X(0)):j()}}function ne(){if(E!=="seated"&&E!=="in")return;if(d){W([],d.out(n),d.up,"free"),E="out",a(!1);return}let I=E==="seated"||e.position.distanceTo(v.seat)<1.6,Z=A(),F=I?[]:Y(e.position).list;W(F,Z,I?1.7:2.2,"free"),E="out",a(!1)}function X(I){if(E!=="free"){if((E==="seated"||E==="in")&&o()&&ne(),n.vel.set(0,0,0),w){let Z=w;Z.t=Math.min(Z.T,Z.t+I);let F=Z.T>0?Z.t/Z.T:1,O=B(F),{from:U,end:ie}=Z;if(F<1){let{p:de}=Z.way,me=Z.t<N?Z.t*(1-Z.t/N)**3:0,Q=O*(de.length-1),se=Math.min(de.length-2,Math.floor(Q)),ue=Q-se;q.copy(e.position),e.position.set(de[se].x+(de[se+1].x-de[se].x)*ue+Z.coast.x*me,U.y+(ie.pos.y-U.y)*O,de[se].z+(de[se+1].z-de[se].z)*ue+Z.coast.z*me),I>0&&q.subVectors(e.position,q).divideScalar(I),n.yaw=U.yaw+Z.turn*O,n.pitch=U.pitch+(ie.pitch-U.pitch)*O}else e.position.copy(ie.pos),n.yaw=U.yaw+Z.turn,n.pitch=ie.pitch,q.set(0,0,0);n.lookX=n.lookY=0,u(Z.lens+((Z.next==="seated"?1:0)-Z.lens)*O),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),Z.t>=Z.T&&(E=Z.next,w=null,d&&(E==="free"?d=null:d.settle()));return}E==="seated"&&(u(1),d?d.keep(n,I,e.position):(n.pitch=Math.max(l.down,Math.min(l.high,n.pitch)),C(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let oe=null,J=null,ae=0,ce=0,re=!1;t.addEventListener("pointerdown",I=>{I.isPrimary&&I.button===0&&(J={id:I.pointerId,x:I.clientX,y:I.clientY,t:performance.now()})}),addEventListener("pointerup",I=>{let Z=J;if(J=null,!Z||I.pointerId!==Z.id)return;let F=I.pointerType!=="mouse",O=F?12:6;Math.hypot(I.clientX-Z.x,I.clientY-Z.y)>O||performance.now()-Z.t>600||(E==="free"&&H(I.clientX,I.clientY,F)?$(!1):E==="free"&&oe&&(g.set(I.clientX/innerWidth*2-1,1-I.clientY/innerHeight*2),e.updateMatrixWorld(),M.setFromCamera(g,e),oe.hit(M.ray)&&$(!1,oe)))}),t.addEventListener("pointermove",I=>{if(I.pointerType!=="mouse"||I.buttons){re&&ee(!1);return}let Z=I.clientX,F=I.clientY,O=()=>{ae=performance.now(),ee(E==="free"&&H(Z,F,!1))};clearTimeout(ce),performance.now()-ae>60?O():ce=setTimeout(O,60)}),t.addEventListener("pointerleave",()=>ee(!1));function ee(I){I!==re&&(re=I,document.body.classList.toggle("over-bench",I))}return{addBench:y,addOccluder:b,get offer(){return oe},set offer(I){oe=I},tick:X,sit:$,stand:ne,pose:L,headAt:C,holds:()=>E!=="free",release(){E!=="free"&&(E="free",w=null,u(0),a(!1),d=null)},refit(){c&&m(c,f().fov,l.near)},lens:h,get state(){return E},get place(){return d},ready:()=>!!v&&i(),far:I=>v?Math.hypot(I.x-v.seat.x,I.z-v.seat.z):1/0,get info(){return v&&{seat:v.seat.toArray(),fwd:v.fwd.toArray(),ground:r(v.seat.x,v.seat.z)}},LOOK:l}}function Tv(e,t){let n=e.matrixWorld.clone().invert(),o=new ze,r=Ai(n),s=new Wt,a=new Ye,i=new K,m=new K,l=[],h=new WeakMap;function c(x){if(!x.isPerspectiveCamera||x.isArrayCamera||!e.visible)return 0;x.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,x.matrixWorld),i.setFromMatrixPosition(o);let E=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!E||i.y<.2||i.y>3.2)return 0;let w=t.z[E>0?1:0];if(Math.abs(i.z-w)>5)return 0;o.multiply(x.projectionMatrixInverse);for(let M=0;M<4;M++)if(m.set(M&1?1:-1,M&2?1:-1,-1).applyMatrix4(o),(m.z-w)*E<.1||(m.sub(i),m.z*E>=0)||(m.multiplyScalar((w-.4*E-i.z)/m.z).add(i),!(m.x>t.x[0]+.6&&m.x<t.x[1]-.6&&m.y>-.35&&m.y<3.3)))return 0;return E}function d(x){x?.visible&&(x.visible=!1,l.push(x))}function f(x,E){if(!x.visible||x.castShadow||!x.geometry.boundingBox)return;let w=h.get(x);w||(x.updateWorldMatrix(!0,!1),w=x.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,x.matrixWorld)),h.set(x,w)),(E>0?w.max.z<t.z[1]-1.5:w.min.z>t.z[0]+1.5)&&d(x)}function u(x,E,w,M){let g=c(x);if(g){if(d(E),M){o.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let y=t.z[g>0?1:0],b=(_,p)=>{!_.visible||!_.geometry.boundingBox||(a.copy(r.local(_,p)),g>0?a.min.z=Math.max(a.min.z,y-.45):a.max.z=Math.min(a.max.z,y+.45),(a.isEmpty()||!s.intersectsBox(a))&&r.omit(_))};for(let{mesh:_,drift:p}of M)b(_,p);for(let _ of w)b(_.mesh,1.05);return}for(let y of w)f(y.mesh,g)}}function v(){for(r.end();l.length;)l.pop().visible=!0}return{covered:c,begin:u,end:v}}var T4="6.0.21",A4="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Av(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Dv=typeof window>"u";function R4(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,s=o?parseInt(o[1],10):void 0;return r!==void 0&&s!==void 0?r>=7&&s>r?s:r:r??s}var Fn=(()=>{if(Dv)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,s=/android/i.test(e),a=R4(e,o||r);return{isIpad:r,isMobile:s||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),Rv=34962;function L4(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",s="80162181161",a=Fn?.isIpad?[["a7",s,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",s,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(Fn?.iOSVersion!==void 0&&Fn.iOSVersion>=14)){let i=C4(e);if(i==="80162181255")a=a.filter(([,,m])=>m>=14);else{let m=a.filter(([,l])=>l===i);m.length&&(a=m)}}return a=D4(a,Fn?.iOSVersion,!!Fn?.isIpad),a.map(([i])=>`apple ${i} gpu`)}var H4=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function B4(e,t){let n=H4.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function D4(e,t,n){if(!t)return e;let o=B4(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let s=/^a(\d+)/.exec(r);return s?parseInt(s[1],10)>=o:!0}):e}function C4(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(Rv,r),e.bufferData(Rv,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let s=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(s,3,5126,!1,0,0),e.enableVertexAttribArray(s),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(r),a.join("")}function P4(e,t,n){return t==="apple gpu"?L4(e,t,n):[t]}function Us(e){"@babel/helpers - typeof";return Us=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Us(e)}function N4(e,t){if(Us(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Us(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function W4(e){var t=N4(e,"string");return Us(t)=="symbol"?t:t+""}function O4(e,t,n){return(t=W4(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Lv=class extends Error{constructor(...e){super(...e),O4(this,"name","OutdatedBenchmarksError")}};function F4(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var i1=[],Hv=[];function q4(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let s=0;for(;s<o&&e.charCodeAt(s)===t.charCodeAt(s);)s++;if(o-=s,r-=s,o===0)return r;let a,i=0,m,l,h=0,c=0;for(;h<o;)Hv[h]=e.charCodeAt(s+h),i1[h]=++h;for(;c<r;)for(a=t.charCodeAt(s+c),m=c++,i=c,h=0;h<o;h++)l=a===Hv[h]?m:m+1,m=i1[h],i=i1[h]=m>i?l>i?i+1:l:l>m?m+1:l;return i}function I4(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function G4(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function U4(e){return e!=null}var Cv=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:s=`https://unpkg.com/@pmndrs/detect-gpu@${T4}/dist/benchmarks`}={})=>{let a={},i=!1;if(Dv)return{tier:0,type:"SSR"};let{isIpad:m=!!Fn?.isIpad,isMobile:l=!!Fn?.isMobile,screenSize:h=window.screen,loadBenchmarks:c=async b=>{let[_,...p]=await fetch(`${s}/${b}`).then(z=>z.json());if(parseInt(_.split(".")[0],10)<4)throw new Lv("Detect GPU benchmark data is out of date. Please update to version 4x");return p}}=n,{renderer:d}=n,f=b=>{let _=l?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let p of _)if(b.includes(p))return p};async function u(b){let _=f(b);if(!_)return;let p=`${l?"m":"d"}-${_}${m?"-ipad":""}.json`,z=a[p]=a[p]??c(p),S;try{S=await z}catch(W){if(W instanceof Lv)throw W;i=!0;return}let k=F4(b),T=S.filter(([,W])=>W===k);T.length||(T=S.filter(([W])=>W.includes(b)));let H=T.length;if(H===0)return;let P=I4(b),[R,,,,C]=H>1?T.map(W=>[W,q4(P,W[2])]).sort(([,W],[,Y])=>W-Y)[0][0]:T[0],L=Number.MAX_VALUE,A,{devicePixelRatio:B}=window,D=h.width*B*h.height*B;for(let W of C){let[Y,j]=W,$=Y*j,ne=Math.abs(D-$);ne<L&&(L=ne,A=W)}if(!A)return;let[,,N,q]=A;return[L,N,R,q]}let v=(b,_,p,z,S)=>({device:S,fps:z,gpu:p,isMobile:l,tier:b,type:_}),x,E="";if(d)d=Av(d),x=[d];else{let b=o||G4(Fn?.isSafari12,r);if(!b)return v(0,"WEBGL_UNSUPPORTED");let _=Fn?.isFirefox?null:b.getExtension("WEBGL_debug_renderer_info");if(d=_?b.getParameter(_.UNMASKED_RENDERER_WEBGL):b.getParameter(b.RENDERER),!d)return v(1,"FALLBACK");E=d,d=Av(d),x=P4(b,d,l)}if(!l&&d==="apple gpu")return v(Bv(60,t),"BENCHMARK","apple m-series",60);let w=(await Promise.all(x.map(u))).filter(U4).sort(([b=Number.MAX_VALUE,_],[p=Number.MAX_VALUE,z])=>b===p?_-z:b-p);if(!w.length){let b=d.replace(/,/g,""),_=A4.find(p=>b.includes(p));return _?v(0,"BLOCKLISTED",_):i?v(1,"BENCHMARK_FETCH_FAILED",`${d} (${E})`):v(1,"FALLBACK",`${d} (${E})`)}let[,M,g,y]=w[0];return M===-1?v(0,"BLOCKLISTED",g,M,y):v(Bv(M,l?e:t),"BENCHMARK",g,M,y)};function Bv(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var Pv=[.003,.006],c1=6e3;function Nv({camera:e,size:t=512,share:n=.05,knobs:o={}}){let r=[],s=[],a=new K,i=new K;function m(c,d=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),r.some(f=>f.o===c)||r.push({o:c,least:d})}function l(){if(o.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:d,least:f}of r){let u=d.geometry,v=u.index,x=u.boundingSphere;d.getWorldScale(i);let E=a.copy(x.center).applyMatrix4(d.matrixWorld).distanceTo(e.position)-x.radius*Math.max(i.x,i.y,i.z),w=v;for(let{error:M,index:g}of d.userData.lod?.fine||[])g.count<w.count&&(M<=f||E>M*c)&&(w=g);w!==v&&(s.push(d,v),u.setIndex(w))}}function h(){for(;s.length;){let c=s.pop();s.pop().geometry.setIndex(c)}}return{add:m,mirror:l,main:h,list:r}}var l1=5e4,Wv=e=>e.isInterleavedBufferAttribute?e.data:e,f1=e=>{let t=e.getWorldScale(new K);return Math.max(t.x,t.y,t.z)||1};function Ov(e,t){let n=new Set;for(let r of t){for(let s of Object.values(r.geometry.attributes))n.add(Wv(s));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>n.has(Wv(s)))&&o.push(r)}),o}function Fv(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:s=null,farOnly:a=[],keep:i=new Set}){return new Promise((m,l)=>{let h;try{h=new Worker(n,{type:"module"})}catch(x){l(x);return}let c=[],d=performance.now(),f=0,u=(x,E,w,M)=>{let g=x.geometry,y=g.index,b=g.attributes.position;if(!y||!y.array||!b||g.groups.length)return;let _=b.count,p=new Float32Array(_*3);for(let S=0;S<_;S++)p[S*3]=b.getX(S),p[S*3+1]=b.getY(S),p[S*3+2]=b.getZ(S);let z=new Uint32Array(y.array);c.push({id:f,o:x,level:E,before:z.length/3,n:_}),h.postMessage({id:f++,index:z,positions:p,target:Math.max(3,Math.floor(z.length*w/3)*3),error:M/f1(x),lock:E==="near"},[z.buffer,p.buffer])};for(let x of e)u(x,"near",x.userData.lightenRatio||o,x.userData.lightenError||r),s&&u(x,"far",s.ratio,s.error);if(s)for(let x of a)u(x,"far",s.ratio,s.error);if(!c.length){h.terminate(),m([]);return}let v=new Map;h.onerror=x=>{h.terminate(),l(x.error||new Error(x.message))},h.onmessage=({data:{id:x,index:E}})=>{if(v.set(x,E),v.size<c.length)return;h.terminate();for(let g of t)g.geometry.dispose();let w=new Map;for(let g of c){let y=v.get(g.id),b=new ge(g.n<=65536?new Uint16Array(y):y,1),_=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(b),_.near=b):_.far=b;let p=w.get(g.o)||w.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);p[g.level==="near"?2:3]=y.length/3}for(let g of t)i.has(g.geometry)||da(g,new Set);let M=[...w.values()];M.forEach(g=>g.push(Math.round(performance.now()-d))),m(M)}})}function F0(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let s=0;s<o;s++)r[s*3]=n.getX(s),r[s*3+1]=n.getY(s),r[s*3+2]=n.getZ(s);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:f1(t)}})}function qv(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:s=a=>a()}){return new Promise((a,i)=>{let m;try{m=new Worker(t,{type:"module"})}catch(f){i(f);return}let l=performance.now(),h=new Map,c=[];for(let f of e)if(f.before=f.index.length/3,n&&c.push({j:f,ratio:n,error:o}),r)for(let u of r.errors)c.push({j:f,ratio:0,error:u,fine:!0});let d=c.length;if(!d){m.terminate(),a([]);return}m.onerror=f=>{m.terminate(),i(f.error||new Error(f.message))},m.onmessage=({data:{id:f,index:u}})=>{let{j:v,error:x,fine:E}=c[f],w=new ge(v.n<=65536?new Uint16Array(u):u,1),M=h.get(v)||h.set(v,[v.o.name,v.before,0]).get(v),g=v.o.userData.lod||(v.o.userData.lod={near:v.o.geometry.index,far:null,on:"near"});if(E?((M.fine||={})[x]=u.length/3,u.length<g.near.count/2&&((g.fine||=[]).push({error:x,index:w}),g.fine.sort((y,b)=>y.error-b.error))):(g.far=w,M[2]=u.length/3),--d===0){if(m.terminate(),r)for(let{o:b}of e){let{near:_,fine:p}=b.userData.lod;p&&s(()=>m1(b,r.moving.includes(b)?p.at(-1).index:_))}let y=[...h.values()];y.forEach(b=>b.push(Math.round(performance.now()-l))),a(y)}},c.forEach(({j:f,ratio:u,error:v},x)=>{let E=c[x+1]?.j!==f,w=E?f.index:f.index.slice(),M=E?f.positions:f.positions.slice();m.postMessage({id:x,index:w,positions:M,target:Math.max(3,Math.floor(f.before*u)*3),error:v/f.scale,lock:!1},[w.buffer,M.buffer]),E&&(f.index=f.positions=null)})})}var V4=e=>{let t=e.getWorldScale(new K),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function u1(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=s=>{let a=new Float32Array(o*s.itemSize);for(let i=0,m=0;i<o;i++)for(let l=0;l<s.itemSize;l++)a[m++]=s.getComponent(i,l);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:f1(t),stretch:V4(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:r(n.attributes[s])}))}})}function Vs(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let s=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let i=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(a.material)||!i.index||(a.userData.lod?.near||i.index).count<t*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||a.onBeforeRender!==na.prototype.onBeforeRender||o.get(i)>1||i.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(i.attributes).some(m=>m.isInstancedBufferAttribute||m.usage===di)||s(a)||n(a)||r.push(a)}),r}function d1(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(c){s(c);return}let i=[],m=performance.now(),l=0,h=()=>{let{o:c,index:d,positions:f,attributes:u,scale:v,stretch:x}=e[l];a.postMessage({mesh:{index:d,positions:f,attributes:u,scale:v,stretch:x,errors:n,keep:c.userData.keepThin??.5}})};a.onerror=c=>{a.terminate(),s(c.error||new Error(c.message))},a.onmessage=({data:c})=>{let d=e[l],f=d.o.userData.lod||={near:d.o.geometry.index,far:null,on:"near"},u=f.near.count,v=[d.o.name,d.index.length/3,u/3];c.forEach((x,E)=>{x.length>u/1.5||(u=x.length,v.push(u/3),(f.fine||=[]).push({error:n[E],index:new ge(d.n<=65536?new Uint16Array(x):x,1)}))}),i.push(v),o(d),d.index=d.positions=d.attributes=null,++l<e.length?h():(a.terminate(),i.ms=Math.round(performance.now()-m),r(i))},h()})}function m1(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Iv(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let s=0;s<16;s++)r=Math.max(r,Math.abs(o[s]-n[s])),n[s]=o[s];if(e||r>.002)for(;t.length;)t.shift()()}}}function Ir({at:e=80,back:t=65}){let n=[],o=new K,r=new K;function s(d){d.geometry.boundingSphere||d.geometry.computeBoundingSphere(),n.push(d)}let a=!1;function i(d){a=!1;for(let f of n){let u=f.userData.lod;if(!u||!u.far)continue;o.copy(f.geometry.boundingSphere.center).applyMatrix4(f.matrixWorld),f.getWorldScale(r);let v=o.distanceTo(d.position)-f.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);u.on==="near"&&v>e?(f.geometry.setIndex(u.far),u.on="far",a=!0):u.on==="far"&&v<t&&(f.geometry.setIndex(u.near),u.on="near",a=!0)}}function m(d){return i(d),a}function l(){for(let d of n){let f=d.userData.lod;f&&f.far&&f.on==="near"&&d.geometry.setIndex(f.far)}}function h(){for(let d of n){let f=d.userData.lod;if(f&&f.far&&f.on==="near"){let u=f.drawn||f.near;d.geometry.index!==u&&d.geometry.setIndex(u)}}}function c(d,f,u=1/3){for(let v of n){let x=v.userData.lod;if(!x.fine)continue;o.copy(v.geometry.boundingSphere.center).applyMatrix4(v.matrixWorld),v.getWorldScale(r);let E=o.distanceTo(d.position)-v.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),w=x.on==="far"?x.far:x.near;for(let{error:M,index:g}of x.fine)g.count<w.count&&E>(x.drawn===g?.9:1)*M*f/u&&(w=g);x.drawn=w,v.geometry.index!==w&&v.geometry.setIndex(w)}}return{add:s,update:m,meshes:n,mirror:l,main:h,eye:c}}var Vn=typeof WebAssembly=="object"&&gc.supported,Io=Vn?gc:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;Vn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Ro="v888",L1="v797",r3,$4=new Promise(e=>{r3=e}),De=new URLSearchParams(location.search).has("dev");De&&document.body.classList.add("dev");var a3=Promise.resolve(mp).then(Dd),ke=new URLSearchParams(location.search),So=matchMedia("(hover: none) and (pointer: coarse)").matches,qe={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=qe;qe.slim=Lu;var{WORLD_URL:s3,GLB_URL:i3,GLB_ABS:w1,GLB_BYTES:Gv,halfMeadow:j4,MEADOW_URL:K4,MEADOW_ABS:X4,MEADOW_SOURCE:sc,MEADOW_REST_URL:Y4,MEADOW_REST_ABS:c3}=td(ke,De,So&&Vn);window.WORLD_URL=s3;var ei=_v({onReport:hp,onEnd:()=>{Go.readyAt||(Go.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Pa?1800:300)}}),H1,l3=new Promise(e=>{H1=e}),f3=async e=>{let t=Pa?await vp(w1,Ro,Gv):null;return Gt(()=>Hi({url:i3,abs:w1,blob:t,size:Gv,asked:e,cache:!s3&&!De&&!t?"background":!1},(n,o)=>{zt({type:"progress",loaded:n,total:o}),o-n<25e4&&H1()}),"the island",bi)},u3=e=>(console.error("island_world.glb failed to load",e),On("The island could not load."),null),Z4=performance.now(),d3=null,Uv=Pa?null:new Promise(e=>{d3=e}),B1=Pa?null:f3(d3).catch(u3),m3=Xf(Ro),Q4=So&&!(De&&ke.has("phonesky"))?Zf(!0,L1):null;Uv&&await Promise.race([Uv,new Promise(e=>setTimeout(e,100))]);var we=(()=>{try{return new df({powerPreference:So?"high-performance":"default",antialias:ke.has("aa"),preserveDrawingBuffer:ke.has("capture")})}catch(e){throw On("This browser could not start WebGL 2 for the island."),e}})();we.debug.checkShaderErrors=De;B1||=f3().catch(u3);var b1=()=>Gt(()=>import("./ktx2-loader-R4Y56P4A.js"),"the texture reader",bi),p3=/island_world_phone/.test(i3),ec=Nd(we),h3=async(e,t)=>ec?new Wi:Object.assign(new(await e).KTX2Loader().setWorkerLimit(mc).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(we),{early:t}),D1=p3&&!ec?b1():null,J4=D1&&Yf();for(let e of[D1,window.GRIDS_FETCH])e?.catch(()=>{});So&&e1(we,4);Pf(we,{size:So?512:1024});Ff(we,So?512:1024);Of(we);Ih(we);we.shadowMap.enabled=!0;we.shadowMap.type=$1;var Gn=!So&&!ke.get("tier")&&!ke.has("capture")?await Cv({glContext:we.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,C1=!!(Gn&&Gn.type==="BENCHMARK"&&Gn.tier<=1),ew=C1||!Vn;Vn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Gn&&console.info(`gpu: ${Gn.gpu||"?"} rank ${Gn.tier} (${Gn.type})${Gn.fps?" (~"+Gn.fps+" fps in the table)":""}${C1?" - the light tier":""}`);var v3=!1,Vo=nv({renderer:we,q:ke,touchFirst:So,dev:De,knobs:qe,mirrorTarget:()=>Lo&&Lo.userData.mirror,onDprChange:()=>{v3&&Pt.resize()},light:ew,hooks:{samples:e=>{let t=Pt.samples;return Pt.setSamples(e),t},kuwHalf:e=>{let t=Pt.kuwaharaHalf;return Pt.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Js.value;return Js.value=e,ki({near:e,far:fc.value,from:Xr.value.x,to:Xr.value.y,feet:uc.value}),t}}}),xe=Vo.memory,Go=Vo.TIER;xe&&e1(we,4);window.TIER=Go;window.applyDpr=Vo.applyDpr;Object.assign(we.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});we.setDrawingBufferSize(innerWidth,innerHeight,Vo.fitDpr(Vo.dpr));addEventListener("resize",Vo.requestResize);we.toneMapping=Q1;we.outputColorSpace=Ko;document.getElementById("app").appendChild(we.domElement);var ye=new yn;ke.has("noorder")||Iu(Le,we,ye);var S1=null,kt=_h(),x3=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Vr?.from(e.position)?Vr:null},tw=Vp(ye,En,qe,x3,()=>z1,kt,e=>qe.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>S1?.from(e.position)?S1:null);ye.background=new We("#8b95ab");ye.fog=new mf("#98a0b2",900,3400);var g3={value:null},ti={value:new K(.84,.242,.485).normalize()},P1={value:1},Vv=window.GRIDS_FETCH,xr=await Gt(async()=>{let e=Vv||fetch("./world-grids.bin?v="+Ro);Vv=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return Bd(await t.arrayBuffer())},"the ground",bi).catch(e=>{throw On("The island could not load."),e});S1=Wh(xr.island);var ow=Ch(xr.island),ja={...xr.profile,originalGround:xr.ground},ro=yu?wu(xr.island,.02,{trunk:Bt}):null,y3=ja.offsets[le.nodes.house],Ue={state:"idle",pending:!1,door:null,load:()=>{}},bt={value:1};for(let e of Object.values(h0.views))for(let t of["eye","target"])e[t][1]+=y3;var Kr=[],ic={value:Kf(new wf,"./interior-warm.webp?v="+L1,"the room's paint")};xe&&(ic.value.userData.halved=!0);Kr.push(ic.value);ic.value.colorSpace=Ko;var Yr=ke.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,nw=!xe&&(!Yr||De||ke.has("capture")),bo=eu({scene:ye,build:L1,plate:Q4,phone:xe&&!(De&&ke.get("phonesky")==="0"),visibleSun:ti,visibleSunOn:P1,billow:nw,still:Yr,halve:e=>{xe?Li(e,1024):De&&ke.get("sky")==="half"&&Li(e,1024)}});Kr.push(bo.panoTex);bo.billowTex&&Kr.push(bo.billowTex);g3.value=bo.panoTex;window.SKY=bo;var w3=yv({canvas:we.domElement}),{camera:he,controls:N1,heroFov:b3,HORIZON:W1,applyHorizon:cc,LOOKAT:O1,setCamMode:S3,restoreHero:F1,restoreDefault:M3}=w3,q1=e=>(...t)=>(tt.release(),e(...t));window.LOOKAT=q1(O1);window.restoreHero=q1(F1);window.restoreDefault=q1(M3);var{COLLIDE:Ao,groundY:it,registerBox:$v,registerLine:rw,buildGroundGrid:aw,collideCamera:E3}=tv({camera:he,grid:xr.island}),tc=Vh({groundY:it});window.COLLIDE=Ao;window.groundY=it;var Uo=ov({camera:he,controls:N1,groundY:it,locked:()=>Ue.pending,canvas:we.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{tt.holds()||E3(e,t)},fov0:b3(innerWidth/innerHeight),touchFirst:So,onHeroKey:()=>{tt.release(),F1()}});w3.bindFly(Uo);var{FLY:lo,MOVE:M1,fly:_3,walk:z3}=Uo;await new Promise(e=>setTimeout(e,0));var Yt=em({scene:ye,camera:he,groundY:it,still:Yr,lightTier:xe,wind:()=>At.gust.value});window.LIFE=Yt;await new Promise(e=>setTimeout(e,0));var k3=[],oc=null,p1=(e,...t)=>{oc?oc[e](...t):k3.push([e,t])},sw=()=>Gt(()=>import("./songbird-ZDRXYNTD.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:ye,camera:he,groundY:it,obstacles:Ao,still:ke.has("capture"),calm:Yr&&!ke.has("capture"),sunward:ti,visitor:()=>({seated:tt.state==="seated"&&!tt.place||ht?.seated,indoors:!!window.HOUSE_WALK?.walking,free:ei.state==="done"}),hour:()=>mn?.dark?1:0});for(let[n,o]of k3)t[n](...o);t.root.visible=t.shade.visible=!1;{let n=[];for(let o of[t.root,t.shade])o.traverse(r=>r.isMesh&&n.push(r));await Pt.prepare(ye,he,n)}window.SONGBIRD=oc=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=M1;var tt=kv({camera:he,canvas:we.domElement,FLY:lo,groundY:it,trunk:()=>Ao.trunk,moving:()=>Uo.KEYS.w||Uo.KEYS.a||Uo.KEYS.s||Uo.KEYS.d||!!(M1.f||M1.r),enabled:()=>ei.state==="done"&&lo.on&&!Ue.pending,lens:(e,t,n)=>{W1.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:Ao.close?Jl:1.5;he.near=o+(n-o)*Math.min(1,e*2.4)}he.fov=lo.fov0+(t-lo.fov0)*e,cc()},onChange:e=>{document.body.classList.toggle("seated",e),tt.place?(tt.place.dim(e),cw()):iw(e)}});De&&(window.OPENING=ei,window.SEAT=tt);var mn=null,E1=null;function iw(e){mn?mn.sit(e):e&&T3()}function T3(){Un&&(E1||=Gt(()=>import("./hours-UXTGTMU6.js"),"the hours").then(({createHours:e})=>{let t=[];return ye.traverse(n=>{n.material?.name?.startsWith(le.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&t.push(n)}),e({renderer:we,scene:ye,camera:he,sky:bo,sea:Lo,sun:jr,oilSun:nt,shadow:Ne,post:Pt,seat:tt,groundY:it,panes:t,home:ye.getObjectByName(le.nodes.house),house:()=>window.HOUSE_WALK,warpAt:po.has("warp")?n=>P3(n,Ys):null,life:Yt,phone:xe,still:Yr})}).then(e=>{mn=e,De&&(window.HOURS=e),e.sit(!tt.place&&(tt.state==="in"||tt.state==="seated"))}).catch(e=>{E1=null,console.warn("the hours did not load",e)}))}var nc=null,jv=null;function cw(){let e=tt.place;Un&&(jv||=Gt(()=>import("./loft-sights-ZWHQJTM5.js"),"the loft's sights").then(({createLoftSights:t})=>{nc=t({renderer:we,scene:ye,camera:he,sea:Lo,post:Pt,groundY:it,still:Yr,pose:e.pose(innerWidth/innerHeight),hour:()=>mn?.turn??0,sails:()=>((mn?.on?mn.U.uDrift.value:0)+bo.shift.value)*2*Math.PI,swell:bo.grown,plate:bo.panoTex,leaper:Yt?.leap,phone:xe}),De&&(window.LOFTDAY=nc)}).catch(t=>{jv=null,console.warn("the loft's sights did not load",t)}))}var h1=null,Kv=!1,v1=null,Xv=!1;function lw(){let e=window.HOUSE_WALK?.foot>2.6;e&&!Xv&&(Xv=!0,Gt(()=>import("./loft-seat-A7YFSVKB.js"),"the seat in the loft").then(o=>{v1=o.loftSeat({walk:window.HOUSE_WALK,still:Yr,free:()=>ei.state==="done"&&!Ue.pending,taken:()=>!!ht?.busy||Xo().asks}),De&&(window.LOFTSEAT=v1)}).catch(o=>console.warn("no cushions to sit on",o)));let t=tt.place||(e?v1:null),n=(t||tt).far(he.position);if(!t&&n<16&&!E1&&tt.ready()&&!ke.has("capture")&&T3(),h1)return h1.near(n,t);Kv||!(t||n<16&&tt.ready())||(Kv=!0,Gt(()=>import("./bench-prompt-XFBJIW7L.js"),"the words by the bench").then(({createBenchPrompt:o})=>{h1=o({seat:tt,touch:So,taken:()=>!!ht?.busy||!!window.HOUSE_WALK?.walking||Xo().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var X0=null,Y0=null,dn=null,q0=[],Ct=[Yt.insects.mesh,Yt.insects.wings],_1,z1=[],Vr=null,I0=null,hr=Ir({at:38,back:32}),Z0=Ir({at:54,back:51}),Ks=Ir(xe?{at:45,back:40}:{at:90,back:80}),fn=xe&&Vn&&!ke.has("fulldetail")?[]:null,fw=xe&&Vn&&!ke.has("fulldetail"),$r=!xe&&Vn&&!(De&&ke.get("mirrorlod")==="0")?[]:null,G0=$r?Nv({camera:he,knobs:qe}):null,Yv=[.003,.01],A3=$r?Ir({at:1/0,back:-1/0}):null,lc=xe&&!ke.has("fullmeadow"),wo=[],Lo=null,Un=null,R3=Fi(2.45,ja),{WIND:At,Wind:Qs,Grass:Tt,Cloth:Xe}=Ev({islandTop:R3,clothWorkerUrl:new URL("./cloth-worker.js?v="+Ro,import.meta.url).href,syncCloth:ke.has("syncCloth"),field:xe?[96,48]:[160,80]}),{Tree:qt,TREE_VOLUME:uw,BARK_DECL:dw,BARK_GIRTH:mw}=vv({wind:()=>Qs,collide:Ao}),pw=m3.crown,hw=m3.foot,vw={value:new We(.269,.1863,.1262)},Zv=null,un=null,L3=null,Ka=Oh(xe?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),fc={value:xe?.06:.25},Xr={value:new Te(xe?6:5,xe?60:38)},Js={value:xe?.2:1},H3={value:xe?2.04:1e3},uc={value:xe?.26:0};ki({near:Js.value,far:fc.value,from:Xr.value.x,to:Xr.value.y,feet:uc.value});var dc=Au[xe?"phone":"desk"],B3={value:new Te(...dc.bare)},D3={value:new ct(...dc.kin)},xw={value:new Te(...dc.rise)};Mc(dc.bare);De&&(window.NEARGRASS={BARE:B3,KIN:D3,setBare:Mc,near:e=>{Js.value=e,ki({near:e,far:fc.value,from:Xr.value.x,to:Xr.value.y,feet:uc.value})}});var qn=xe?Ir({at:80,back:65}):null,Q0=xe?Ir({at:1/0,back:-1/0}):null,$s=null,Xs=Iv(ke.has("capture"));window.CROWN=un;var vr={level:{value:.02}};Bp(a3,vr.level);var Ys=new Ye,nt=ti,Ne={map:{value:null},near:{value:null},matrix:{value:new ze},size:{value:new Te(2048,2048)},on:{value:0},lite:{value:xe&&!ke.has("fulldetail")&&!(De&&ke.get("shlite")==="0")?1:0}},C3={value:0},rc={value:1},I1={value:xe?.35:.25},k1={c:{value:new K},h:{value:new K(1,1,1)}},Ua=null,qo={c:{value:new ct(0,0,1,0)},half:{value:new Te(0,0)},hc:{value:new ct(0,0,1,0)},hh:{value:new Te(0,0)}};function P3(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,a=r*n[0]+s*n[1],i=r*o[0]+s*o[1],m=t.max.y-t.min.y,l=Math.min(1,Math.max(0,(e.y-t.min.y)/m)),h=(M,g,y)=>{let b=Math.min(1,Math.max(0,(y-M)/(g-M)));return b*b*(3-2*b)},c=a/6.87,d=i/4.63,f=M=>Math.min(1.2,Math.max(-1.2,M)),u=-.16*(1-c*c)*h(.45,1,l)+.045*Math.sin(c*5.1+1.3)*h(.4,.62,l),v=.055*l*(.6+.4*Math.sin(c*2.3+.7))*f(d),x=.04*l*(.6+.4*Math.sin(d*2.9+2.1))*f(c),E=o[0]*v+n[0]*x+.018*Math.sin(e.y*1.7+a*.9)*l,w=o[1]*v+n[1]*x+.018*Math.sin(e.y*1.3+i*1.1)*l;return new K(E,u,w)}var gw={value:Nr.points.slice(0,-1).map((e,t)=>new ct(...e,...Nr.points[t+1]))},yw=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Ss}
  ${c0}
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
  const float ISLAND_TOP = ${R3.toFixed(2)};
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
`,Qv=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,ww=`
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
  #endif`,bw=xe?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.)vDeep*=mix(vec3(1.),mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),here_); }`,Sw="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Ia(e,t,n=!1,o=[1,1,1],r=!1,s=!1,a=!1,i=null){let[m,l,h]=o.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{(t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=wn()),c.uniforms.uWt=At.t,t==="blade"&&(c.uniforms.uWindMean=At.spd,c.uniforms.uGustDir=At.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&i&&Object.assign(c.uniforms,i),c.uniforms.uMirror=C3,c.uniforms.uLod=rc,c.uniforms.uLodFar=fc,c.uniforms.uLodNear=Js,c.uniforms.uLodFeet=uc,c.uniforms.uLodRamp=Xr,c.uniforms.uWidenMax=H3,c.uniforms.uBare=B3,c.uniforms.uKin=D3,c.uniforms.uRise=xw,c.uniforms.uMirrorKeep=I1,c.uniforms.uMirrorScale=Hu,c.uniforms.uStepC=qo.c,c.uniforms.uStepHalf=qo.half,c.uniforms.uHouseC=qo.hc,c.uniforms.uHouseHalf=qo.hh,ro&&t==="blade"&&(Object.assign(c.uniforms,ro.uniforms),c.vertexShader=er+Sn+Si+c.vertexShader,c.fragmentShader=er+Sn+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(c.vertexShader=jm+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=tm+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="cut"&&(c.vertexShader=dn.CUT_VERT+c.vertexShader,c.fragmentShader=dn.CUT_FRAG+dn.CUT_GLSL+c.fragmentShader.replace("#include <map_fragment>","")),t==="blade"&&r&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&s&&a?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=k1.c,c.uniforms.uRootH=k1.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=Tt.uLean,c.uniforms.uGrassFlut=Tt.uFlut,c.uniforms.uGrassTex=Tt.uTex,c.uniforms.uGrassMin=Tt.uMin,c.uniforms.uGrassSize=Tt.uSize,c.uniforms.uTrunk=qt.uTrunk,c.uniforms.uBranch=qt.uBranch,t==="tree"&&(c.uniforms.uGustDir=At.gust),c.uniforms.uTreeBase=qt.uBase,c.uniforms.uTreeH=qt.uHeight,c.uniforms.uFlutter=qt.uFlutter,c.uniforms.uTreeC=qt.uCentre,c.uniforms.uTreeW=qt.uWidth,c.uniforms.uLeafScale=Ka.uniforms.uLeafScale,c.uniforms.uShMatrix=Ne.matrix,c.uniforms.uShMap=Ne.map,c.uniforms.uShNear=Ne.near,c.uniforms.uShSize=Ne.size,c.uniforms.uShOn=Ne.on,c.uniforms.uShLite=Ne.lite,(t==="blade"||t==="cut")&&(Object.assign(c.uniforms,tc.uniforms),c.vertexShader=`#define HAS_PART
`+B0()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=nt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Qv+Ms+c.vertexShader,c.fragmentShader=Qv+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=gw,c.uniforms.uRearEntryBounds={value:new ct(Math.min(...Nr.points.map(d=>d[0]))-.6,Math.min(...Nr.points.map(d=>d[1]))-.6,Math.max(...Nr.points.map(d=>d[0]))+.6,Math.max(...Nr.points.map(d=>d[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?dn.CUT_PAINT:""}
        #include <alphatest_fragment>`),c.fragmentShader=oo+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${ww}
         diffuseColor.rgb*=vDeep;
         ${Sw}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),c.vertexShader=yw+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${m}, ${l}, ${h}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${l};
        #endif
        transformed += _root3 / vec3(${m}, ${l}, ${h});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?dn.cutSway(m,l,h):`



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
                 transformed.y-=hf*.72*.78*compressed/${l};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${l};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${t==="blade"?bw:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Sc[0].toFixed(1)}, ${Sc[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${l};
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var mc=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Io.useWorkers?.(mc);var T1=1,Mw=()=>{T1++===0&&Io.useWorkers?.(mc);let e=!0;return()=>{e&&--T1===0&&Io.useWorkers?.(0),e=!1}},N3=new MessageChannel,W3=[];N3.port1.onmessage=()=>W3.shift()();var In=()=>new Promise(e=>{W3.push(e),N3.port2.postMessage(0)}),A1=0,U0=async e=>{performance.now()-A1<4||(e&&zt(e),await In(),A1=performance.now())},Ae={t0:Z4,tiles:0};if(De){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...s){let a=performance.now();Ae[o+"First"]||(Ae[o+"First"]=a),Ae[o+"N"]=(Ae[o+"N"]||0)+1;let i=r.apply(this,s);return i&&i.then?i.then(m=>(Ae[o+"Last"]=performance.now(),m)):i})};e(Io,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ac=new wi().setMeshoptDecoder(Io),Va=p3?await h3(D1,J4):null;Va&&(ac.setKTX2Loader(Va),Va.init&&jf(Va));var Je=ke.get("fish")!=="0"?$m({scene:ye,time:At.t,light:e=>xo(e,nt,Ne,bt)}):null;Je&&Ct.push(Je.group);var ht=null,Ew=De&&ke.has("meadowrest")&&!sc&&!lc,O3=lc&&!sc?j4():{url:K4,abs:X4},F3=()=>Promise.all([Hi({...O3,cache:"background"},()=>{}),Ew?Hi({url:Y4,abs:c3,cache:"background"},()=>{}):null]);async function Jv([e,t],n){Ae.meadowFetched=performance.now();let o={rest:t,twins:t?0:lc?k0:65536,workerUrl:new URL("./meadow-worker.js?v="+Ro,import.meta.url).href,workers:n},r=sc?ac:new wi().register(s=>o.plugin=new C0(s,o));try{let s=await r.parseAsync(e,"./");return o.plugin&&(Ae.meadowDecode=Math.round(o.plugin.ms)),Ae.meadowParsed=performance.now(),s}finally{o.rest=null}}var V0,$a=null;l3.then(()=>{$a=F3(),$a.catch(()=>{})});var J0=await B1;B1=null;zt({type:"stage",stage:"decoding"});Ae.fetched=performance.now();J0&&(H1(),await l3);J0&&ac.parse(J0,"./",async e=>{J0=null,Ae.parsed=performance.now(),!sc&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!ke.has("interior")&&!navigator.connection?.saveData&&(V0=$a.then(p=>Jv(p,1)),V0.catch(()=>{}),$a=null),await $4,zt({type:"stage",stage:"building",frac:0}),await In();let t=e.scene;e=null,om(t,Le,ja);let n=t.getObjectByName(le.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},s=new Map;{let p=[];t.traverse(z=>{z.isMesh&&z.userData.lodOf!==void 0&&p.push(z)});for(let z of p){let S=s.get(z.userData.lodOf)||{};z.userData.error?(S.fine||=[]).push({error:z.userData.error,index:z.geometry.index}):S[z.userData.lodLevel]=z.geometry.index,s.set(z.userData.lodOf,S),z.removeFromParent()}p.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let a=p=>{let z=p;for(;z.parent;)z=z.parent;return z},i=async p=>{if(!p.isMesh)return;let z=p.geometry.userData&&p.geometry.userData.quant;if(z&&!p.geometry.userData.dequantized){p.geometry.userData.dequantized=!0;let X=performance.now();for(let[ae,ce]of Object.entries(z)){let re=performance.now(),ee=ae==="POSITION"?"position":ae==="TEXCOORD_0"?"uv":ae.startsWith("TEXCOORD_")?"uv"+ae.slice(9):ae.toLowerCase(),I=p.geometry.attributes[ee];if(!I)continue;let Z=I.isInterleavedBufferAttribute?I.data.array:I.array;if(!(Z instanceof Int16Array))continue;let F=I.itemSize,O=I.count,U=new Float32Array(O*F),ie=I.isInterleavedBufferAttribute?I.data.stride:F,de=I.isInterleavedBufferAttribute?I.offset:0,me=ce.c,Q=ce.h.map(se=>se/32767);for(let se=0;se<O;se+=16384){se&&await U0();let ue=Math.min(O,se+16384);for(let ve=se,Se=de+se*ie;ve<ue;ve++,Se+=ie)for(let Me=0;Me<F;Me++){let Re=Z[Se+Me];U[ve*F+Me]=me[Me]+Q[Me]*(Re<-32767?-32767:Re)}}p.geometry.setAttribute(ee,new ge(U,F)),De&&(Ae.dequantDetail=Ae.dequantDetail||[]).push([p.name,ae,+(performance.now()-re).toFixed(1),I.isInterleavedBufferAttribute?"IL":"BA"])}let oe=p.material?.name;if(oe===le.materials.houseRoofBoards&&o2(p.geometry.attributes.position),oe===le.materials.houseRoofBoards&&(I2(p.geometry),q2(p.geometry)),(oe===le.materials.houseRoofBoards||oe===le.materials.houseRoofEdgeTrim||oe?.startsWith(le.prefixes.housePlaster))&&F2(p.geometry.attributes.position),oe?.startsWith(le.prefixes.housePlaster)){let ae=dp(p.geometry);De&&ae&&(Ae.posts=ae),up(p.geometry,ge)}let J=performance.now();p.geometry.boundingBox=null,p.geometry.boundingSphere=null,p.geometry.attributes._tree_id||p.geometry.computeBoundingSphere(),De&&(Ae.dequant=Ae.dequant||[]).push([p.name,Math.round(performance.now()-X),"sphere",Math.round(performance.now()-J)])}if(p.material?.name?.endsWith(le.substrings.oil)){if(!un){p.visible=!1;return}p.geometry=p.material.name.includes(le.substrings.leaf)?un.leaf:un.wood;for(let X=p;X&&X!==t;X=X.parent)X.position.set(0,0,0),X.quaternion.identity(),X.scale.set(1,1,1),X.updateMatrix();p.updateWorldMatrix(!0,!1)}if(p.name.includes(le.substrings.clothes)){let X=p.geometry.attributes.normal;if(X&&!(X.array instanceof Float32Array)){let oe=new Float32Array(X.count*3);for(let J=0;J<X.count;J++)for(let ae=0;ae<3;ae++)oe[J*3+ae]=X.getComponent(J,ae);p.geometry.setAttribute("normal",new ge(oe,3))}}if(p.name.includes(le.substrings.bench)){p.position.set(26.8,p.position.y,-2.3),p.updateWorldMatrix(!0,!1),p.geometry.dispose();let X=p.matrixWorld.elements,oe=p.scale;p.geometry=Ym(oe,xe,(J,ae)=>it(X[0]*J/oe.x+X[8]*ae/oe.z+X[12],X[2]*J/oe.x+X[10]*ae/oe.z+X[14])-X[13])}p.name.includes(le.substrings.clothes)&&Fp(p,it),p.material?.name===le.materials.pier&&(p.geometry.dispose(),p.geometry=Wp(xe)),p.material?.name===le.materials.boat&&(p.geometry.dispose(),p.geometry=Lp(xe));let S=p.material,k=S&&(S.emissiveMap||S.map)||null;k&&(k.colorSpace=Ko,p.userData.uniformPlaster=!!S?.name?.startsWith(le.prefixes.housePlaster),S?.name?.startsWith(le.prefixes.housePart)&&(k.anisotropy=Math.min(8,we.capabilities.getMaxAnisotropy()))),po.has("warp")&&S?.name?.startsWith(le.prefixes.housePart)&&(p.userData.houseWarp=!0,p.updateWorldMatrix(!0,!1),p.geometry.boundingBox||p.geometry.computeBoundingBox(),Ys.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld))),p.geometry.attributes.color_1&&(p.geometry.setAttribute("color",p.geometry.attributes.color_1),p.geometry.deleteAttribute("color_1"));let T=!!p.geometry.attributes.color,H=!!S?.name?.includes(le.substrings.bark),P=!!S?.name?.includes(le.substrings.leaf),R=!!S?.name?.endsWith(le.substrings.oil)&&(H||P);R&&P&&(k=null);let C=Object.keys(le.pictures).find(X=>k?.name===le.pictures[X]);C&&(k=dm(C),k.anisotropy=Math.min(8,we.capabilities.getMaxAnisotropy()));let L=P;if(!L&&S?.name?.includes(le.substrings.petal)){p.visible=!1;return}if(p.name===le.nodes.water){Un=uv({renderer:we,camera:he,scene:ye,memoryTier:xe,time:At.t,shadow:Ne,boatWaterline:a3,sun:nt,dev:De&&ke.get("wdev")?ke.get("wdev").split(","):[],ground:ro,seen:X=>qe.lakeSeen===!1||ow(X,!window.HOUSE_WALK?.ajar&&Vr?.from(X.position)?Vr:null),mirror:{MIRROR:C3,MIRROR_KEEP:I1,LOD:rc,knobs:qe,applyBladeLod:Ec,skip:wo,leaf:Ka,holdFrame:()=>(R1&1)===1,lods:qn||G0}}),Lo=Un.mesh,Yt.setRipples(Un.ripples),p.visible=!1,p.userData.replaced=!0;return}let A=new lt({map:k,vertexColors:L||H?T:T&&!k,side:Ve,fog:!0});A.name=S?.name||"",S?.name===le.materials.pier&&Op(A,vr.level),S?.userData.tint&&A.color.setRGB(...S.userData.tint);let B=S?.name===le.materials.housePaintRetint||S?.name===le.materials.houseRearDoor;if((B||S?.name?.startsWith(le.prefixes.houseWindow)&&p.geometry.attributes.position.count===4)&&(p.geometry.boundingBox||p.geometry.computeBoundingBox(),bd(p.geometry.boundingBox,B)),(S?.name===le.materials.boat||S?.name===le.materials.rope)&&Cp(A,p,S.name===le.materials.rope),S?.name===le.materials.rope&&wo.push(p),!k&&!T&&S&&A.color.copy(S.emissive&&S.emissive.getHex()?S.emissive:S.color),L&&(p.renderOrder=1),L&&(p.userData.treeCards=!0),H&&(p.userData.treeBark=!0),S?.name?.startsWith(le.prefixes.houseWindow)){p.geometry.boundingBox||p.geometry.computeBoundingBox();let X=gd(p.geometry.boundingBox);p.geometry.attributes.position.count>4&&(A.polygonOffset=!0,A.polygonOffsetFactor=1,A.polygonOffsetUnits=0,p.renderOrder=.5),A.onBeforeCompile=oe=>{oe.uniforms.uWindowSky=g3,oe.uniforms.uSkyShift=bo.shift,oe.uniforms.uSkyNear=bo.near,oe.uniforms.uVisibleSun=ti,oe.uniforms.uVisibleSunOn=P1;let J=h0.materials[S.name]||{reflection:1,blur:1};oe.uniforms.uGlazing={value:new Te(J.reflection,J.blur)},oe.uniforms.uRoomPaint=ic,oe.uniforms.uWoodTile=ut,oe.uniforms.uDrape={value:X},oe.uniforms.uRoomSettings={value:new Te(J.interior||0,J.roomVariation||0)},oe.uniforms.uBlindOpening={value:J.blindOpening||0},oe.uniforms.uFrontDaylight={value:J.frontDaylight||0},oe.uniforms.uRoomSun=nt,oe.uniforms.uFrontGlazing={value:J.frontGlazing||0},oe.uniforms.uSideCurtains={value:J.sideCurtains||0},oe.uniforms.uGlazingLift={value:J.lift||0},oe.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),oe.fragmentShader=$f+Qf+Jf+wd+Ot+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          ${po.has("house")?`{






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
            ${yd}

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
          #include <opaque_fragment>`)},A.customProgramCacheKey=()=>"painted-window-glass-v368d",ga(A)}p.userData.uniformPlaster&&W2(A,Le,Tl,nt,Ne,oo,bt);let D=!!S?.name?.startsWith(le.prefixes.houseChimney),N=!!S?.name?.startsWith(le.prefixes.houseFlashing);D&&(p.geometry.dispose(),p.geometry=su(xe)),(D||N)&&f2(A,Le,nt,Ne,oo,bt,N);let q=p.name.includes(le.substrings.bench);q&&Qm(A,nt,Ne,oo,bt);let W=!!S?.name?.startsWith(le.prefixes.houseGarden);if(W&&n0(A,nt,Ne,oo,bt,null,S.name===le.materials.doorStep),S?.name?.startsWith(le.materials.houseSillFlowers)&&(p.visible=!1,p.userData.replaced=!0),p.material=A,p.userData.basic=A,p.userData.oilTree=R,p.userData.keepPainted=W||q||D||N||p.userData.uniformPlaster||T&&!k||!R&&(H||P),q0.push(p),b2(p.name,S?.name)){if(p.castShadow=!(xe&&(H||p.name.includes(le.substrings.clothes))),p.receiveShadow=!0,xe&&(H||p.name.includes(le.substrings.clothes))&&wo.push(p),xe&&H&&(p.userData.lightenRatio=.1,p.userData.lightenError=.06),xe&&p.name.includes(le.substrings.clothes)&&(p.userData.lightenRatio=.3),p.name.includes(le.substrings.house)?($v(p,Ao.pad,"house"),tt.addOccluder(p)):p.name.includes(le.substrings.bench)&&$v(p,Ao.pad),p.name.includes(le.substrings.bench)){let X=new K(1,0,0).transformDirection(p.matrixWorld),oe=new K(0,0,1).transformDirection(p.matrixWorld),J=p.geometry.boundingBox.getCenter(new K).applyMatrix4(p.matrixWorld),ae=p.geometry.attributes.position,ce=new K,re=-1e9;for(let I=0;I<ae.count;I++)re=Math.max(re,ce.fromBufferAttribute(ae,I).applyMatrix4(p.matrixWorld).y);let ee=new Map;for(let I=0;I<ae.count;I++){if(ce.fromBufferAttribute(ae,I).applyMatrix4(p.matrixWorld),ce.y<re-.12)continue;let Z=ce.clone().sub(J).dot(X),F=Math.round(Z/.05),O=ee.get(F);(!O||ce.y>O.y)&&ee.set(F,{a:F*.05,y:ce.y,f:ce.clone().sub(J).dot(oe)})}p1("setPerch",{c:J,along:X,front:oe,bins:[...ee.values()].sort((I,Z)=>I.a-Z.a)})}else p.name.includes(le.substrings.clothes)&&rw(p,Jh);p.name.includes(le.substrings.bench)&&tt.addBench(p)}else p.receiveShadow=!0;if(R&&P&&(p.receiveShadow=!0),p.name===le.nodes.meadow||p.parent?.name===le.nodes.meadow){let X=a(p).getObjectByName(le.nodes.meadowTable);if(!(X&&(X.geometry||X.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return hh({o:p,mat:A,name:S?.name,table:X,meshes:q0,homeInverse:o,groundY:it,ground:ro,footprint:Je?.footprint,half:lc,maxWidth:H3.value,knobs:qe,rootQuant:k1,windify:Ia,breathe:U0,expanded:()=>{Ae.meadow=performance.now()}})}if(p.name===le.nodes.meadowTable||p.parent?.name===le.nodes.meadowTable){p.visible=!1;return}if(p.parent&&p.parent.name===le.nodes.island&&k){if(ro){let X=Tu(p,o,xr.island,vr.level.value);xo(X.material,nt,Ne,bt,{leafy:!0,low:!0}),ye.add(X),Ct.push(X)}Je&&Je.sampleGround(p),Ao.grid||setTimeout(()=>{Ao.grid||aw(p)},1500)}else if(p.name===le.nodes.tree||H){qt.init(un.box),Ao.trunk={x:Bt[0]+.2,z:Bt[2]+.03,r:ev,top:qt.base+.55*qt.height};let X=Uc(p.geometry);Ia(A,"tree",!1,[1,1,1],!1,!1,!1,X);let oe=new hi({depthPacking:ui,side:Ve});Ia(oe,"tree",!1,[1,1,1],!1,!1,!1,X),oe.customProgramCacheKey=()=>"wood-depth-v755";{let J=A.onBeforeCompile;A.onBeforeCompile=ae=>{J(ae),ae.uniforms.uBarkFlat=vw,ae.vertexShader=dw+ae.vertexShader.replace("#include <project_vertex>",mw+"#include <project_vertex>"),ae.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ae.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}p.customDepthMaterial=oe}else if(L){let X=Uc(p.geometry);Ia(A,"tree",Gc(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,X);let oe=A.onBeforeCompile;if(A.onBeforeCompile=J=>{oe(J),R&&fm(J,{volume:uw,sun:nt,live:bt,points:xe,read:oo,asked:Ms})},R){let J=new hi({depthPacking:ui,side:Ve});Ia(J,"tree",Gc(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,X),J.customProgramCacheKey=()=>"leaf-depth-"+p.name,p.customDepthMaterial=J}A.customProgramCacheKey=()=>"treecards-"+p.name,console.log(`tree cards: ${p.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${qt.height.toFixed(1)} m x ${qt.uWidth.value.toFixed(1)} m`)}else p.name.includes(le.substrings.clothes)&&(p.userData.shadowDynamic=!0,cd(A),Xe.pending=p);let Y=T&&!k&&!W&&!(S?.name||"").startsWith(le.prefixes.housePart),j=p.userData.uniformPlaster||D||N||q||W||L||Y;j||xo(A,nt,Ne,bt,{wind:p.name===le.nodes.tree||H,turf:p.parent?.name===le.nodes.island,glass:!!S?.name?.startsWith(le.prefixes.houseWindow),roof:S?.name===le.materials.roofPaint1||S?.name===le.materials.roofPaint2,bark:H,soft:p.name.includes(le.substrings.clothes),stiff:xe&&p.name.includes(le.substrings.clothes),skim:S?.name===le.materials.boat||S?.name===le.materials.pier,returns:S?.name===le.materials.houseEavesFront,trim:S?.name===le.materials.houseRoofEdgeTrim,houseCentre:new K(...Tl.center),ground:p.parent?.name===le.nodes.island?ro:null,bank:{level:vr.level,time:At.t},sward:xe,breeze:At}),p.userData.keepPainted=!0,p.userData.shadowRole={material:S?.name,cast:p.castShadow,receive:p.receiveShadow,response:L?"translucent canopy":Y?"meadow":j?"authored sun/fill":"shared sun/fill"};let $=p.geometry.userData.lod&&s.get(p.geometry.userData.lod.id),ne=p.userData.uniformPlaster?"walls":S?.name===le.materials.roofPaint1?"roof":null;if(ne){r[ne]=p;let X=p.geometry.attributes.position;for(let oe of new Set([p.geometry.index,$?.near,$?.far]))oe?.array&&Fu(oe.array,J=>X.getZ(J)+3.52)}Ou(r.roof,r.walls),S?.name===le.materials.ground&&A.side===Ve&&(A.side=j1,A.shadowSide=Ve,qu(p,A,Le)),$&&qn?$.near?p.userData.lodPending={near:$.near,far:$.far||null,fine:$.fine}:$.far&&(p.userData.lod={near:p.geometry.index,far:$.far,on:"near"},qn.add(p)):fn&&!$&&!Y&&!L&&p.geometry.index&&p.geometry.index.count>=l1*3&&fn.push(p),$r&&!Y&&!L&&p.geometry.index&&p.geometry.index.count>=l1*3&&$r.push(p)},m=await pw;m&&await Io.ready,un=m&&zm(_m(Io,m),{keep:xe?Ka.keep:1,phone:xe});let l=[];t.traverse(p=>{p.isMesh&&l.push(p)});let h=[],c=performance.now();for(let p=0;p<l.length;p++){let z=l[p];performance.now()-c>4&&(zt({type:"stage",stage:"building",frac:p/l.length}),await In(),c=performance.now()),A1=performance.now();let S=performance.now();await i(z),De&&h.push([z.name,Math.round(performance.now()-S)])}De&&(Ae.visits=h.sort((p,z)=>z[1]-p[1]).slice(0,8)),Ae.visited=performance.now(),ye.add(t),Ct.push(t),Ue.doors=(()=>{let p=t.getObjectByName(le.nodes.house);return p?Do.map(z=>p.localToWorld(new K(...z.at))):[]})(),n&&(Ue.view=Tv(n,gt)),Ue.door=Ue.doors[0]||null;{let p=t.getObjectByName(le.nodes.house);if(p){p.updateWorldMatrix(!0,!1);let z=p.matrixWorld.clone().invert(),S=new K;Yt.setKeepOut((k,T)=>(S.set(k,p.matrixWorld.elements[13],T).applyMatrix4(z),S.x>-5.3&&S.x<8.32&&S.z>-8.18&&S.z<1.16))}}Uh(Ue,{phone:fw,still:ke.has("capture"),off:ke.has("nohouse"),plain:ac,ktx2Code:()=>ec?Promise.resolve():b1(),decodeWorkers:Mw,letGo:()=>Uo.releaseMovement(),withTextures:async()=>new wi().setMeshoptDecoder(Io).setKTX2Loader(await h3(ec||b1())),room:()=>({yieldTask:In,THREE:Le,scene:ye,still:kt,levelsWorker:ke.has("nolevels")?null:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,root:t,collide:Ao,memoryTier:xe,lookat:O1,pose:ke.get("interior"),renderer:we,camera:he,fly:lo,clipAlso:[le.nodes.meadow,le.nodes.island],roof:{box:Ys,names:le}})}),(ke.has("interior")||De&&ke.has("scroll"))&&Ue.load();let d=()=>{--T1===0&&Io.useWorkers?.(0),Va&&Va.dispose()},f=async()=>{let p=S=>zt({type:"stage",stage:"warming",frac:S}),z;for(let S=0;S<2;S++)try{p(.035),z=await(V0||($a||F3()).then(k=>Jv(k,mc)));break}catch(k){console.warn("meadow load",k),await Promise.allSettled([Bi(O3.abs),Bi(c3)])}finally{V0=$a=null}if(d(),!z){Gh("The meadow could not load.");return}{p(.09);let S=z.scene;z=null,S.userData.terrainProfile!==ja.version&&console.warn("meadow: terrain profile "+S.userData.terrainProfile+" vs the core's "+ja.version);let k=[];S.traverse(T=>{T.isMesh&&k.push(T)});for(let T of k)await U0(),await i(T);if(p(.19),Je&&Je.clearMeadow(S,Bu),da(S,new Set),En.length&&!ke.has("capture")){S.updateMatrixWorld(!0);let T=En[0].mesh,H=Du().filter(P=>P!==T.material).map(P=>Gu(T,P));await Ri(Le,we,ye,S,H,"meadow",null,P=>p(.19+.19*P)).catch(P=>console.warn("meadow staging",P)),Ju(S)}ye.add(S),Ct.push(S),Ae.meadowReady=performance.now(),od().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let p=null,z=null;if(t.traverse(k=>{k.isMesh&&k.userData.treeBark&&(p=k),k.isMesh&&k.userData.treeCards&&(z=k)}),z&&un){let k=mm(z.geometry,"_leaf_seed");Ka.attach(z,T=>k.getX(T),!0),L3=Rm(z)}p&&un&&(p.userData.lod={near:p.geometry.index,far:un.far,on:"near"},hr.add(p),m1(p,un.far));let S=p&&await hw;if(S&&(await Io.ready,Zv=xm(p,vm(Io,S),xe)),p&&!p.castShadow){let k=hd(p.geometry.attributes.position,[31.38,hm+.5,-3.01],10.5);k&&(ye.add(k),wo.push(k))}}Ae.twigs=performance.now(),await In();let u=cu(t,le);if(u){if(po.has("warp"))for(let p of u.spots)p.add(P3(p,Ys));p1("setRoof",u.spots,u.yaw)}t.traverse(p=>{p.isMesh&&p.material?.name===le.materials.chimneyFlue&&p.material.color.setHex(1971729)});{let p=t.getObjectByName(le.nodes.house),z=null;if(t.traverse(S=>{S.isMesh&&S.material?.name===le.materials.doorStep&&(z=S)}),p){p.updateWorldMatrix(!0,!1);let S,k,T=[];p.traverse(W=>{W.material?.name?.startsWith(le.prefixes.houseWindow)&&W.geometry.attributes.position.count===4&&T.push(W),W.material?.name===le.materials.houseRearDoor&&(S=W),W.material?.name===le.materials.housePaintRetint&&(k=W)}),wh(t,le,p);let H=i2(),P=I0=sd();for(let W of[H,P])n0(W.material,nt,Ne,oo,bt,null,W===P),W.userData.houseWarp=!0,W.castShadow=!0,W.userData.keepPainted=!0,p.add(W),hr.add(W);H.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,c2(H.material);let R=W=>xo(W,nt,Ne,bt);G2(Le,R,p,T,!0);{let W=p.getObjectByName("window_beads");W&&Rs(W.geometry)}[k,S].forEach((W,Y)=>{if(W)for(let j of J2(W,Do[Y],R,p))Q0?.add(j)});let{w:C,d:L}=Mn,A=p.localToWorld(new K(Mn.x,0,Mn.z)),B=new K(1,0,0).transformDirection(p.matrixWorld),D=new K(0,0,1).transformDirection(p.matrixWorld),N=new Te(B.x,B.z).normalize();qo.c.value.set(A.x,A.z,N.x,N.y),qo.half.value.set(C/2+.06,L/2+.06),ro&&(ro.uniforms.uStoneFrame.value.copy(qo.c.value),ro.uniforms.uStoneHalf.value.set(C/2,L/2));let q=p.localToWorld(new K((gt.x[0]+gt.x[1])/2,0,(gt.z[0]+gt.z[1])/2));qo.hc.value.set(q.x,q.z,N.x,N.y),qo.hh.value.set((gt.x[1]-gt.x[0])/2-.42,(gt.z[1]-gt.z[0])/2-.42),ro&&(ro.uniforms.uHomeFrame.value.copy(qo.hc.value),ro.uniforms.uHomeHalf.value.copy(qo.hh.value)),z&&fp({planks:z,house:p,slab:{w:C,d:L,at:A,x:B,z:D},light:W=>n0(W,nt,Ne,oo,bt),rear:Do.find(W=>W.tint&&W.frame===le.materials.doorStep)})}}De&&console.info("shadow audit "+JSON.stringify(q0.map(p=>({name:p.name,...p.userData.shadowRole,movingDepth:!!p.customDepthMaterial}))));{let p=t.getObjectByName(le.nodes.island),z=new Ye().setFromObject(p||t);Tt.init(z)}if(window.S=ye,window.RENDERER=we,window.CAM=he,window.CTRL=N1,window.PHYS={Wind:Qs,Grass:Tt,Tree:qt,Cloth:Xe,Part:tc},U3(!0),Ae.halve0=performance.now(),xe){let p=[];_c(ye,z=>p.push(z),Kr);for(let z of p)Li(z,1024)&&await U0()}Ae.halve=performance.now();let v=fn&&fn.length?Ov(ye,fn):[],x=$r&&$r.length?F0($r):null,E=p=>!!p.material?.name?.includes(le.substrings.bark),w=p=>!!p.userData.sashRanges||(p.name===le.nodes.island||p.parent?.name===le.nodes.island)&&!p.userData.lod?.far||!!p.geometry.attributes._leaf_pivot||!!p.geometry.attributes._root3q||p===Xe.mesh||p===Xe.pending;if(qn&&Vn&&!ke.has("fulldetail")){$s=u1(Vs(ye,1500,w));for(let{o:p}of $s)(E(p)||p.name===le.nodes.island||p.parent?.name===le.nodes.island)&&(p.userData.keepThin=0)}let M=p=>!(p.userData.sashRanges||p.userData.lod||p.userData.within||Fr(p,le)>.25||p.name.includes(le.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(z=>p.geometry.attributes[z])||p===Xe.mesh||p===Xe.pending),g=G0?F0(Vs(ye,c1,p=>!M(p))):null;_1=Nu(q0,le),z1=[..._1],I0&&(I0.geometry.computeBoundingBox(),z1.push({mesh:I0,drift:.35}));{let p=t.getObjectByName(le.nodes.house);p&&(p.updateWorldMatrix(!0,!1),Vr=_i(p.matrixWorld))}ye.traverse(p=>{let z=Fr(p,le);z&&kt.add(p,z)});let y=da(ye,new Set([(Xe.mesh||Xe.pending)&&(Xe.mesh||Xe.pending).geometry,...v.map(p=>p.geometry)]));if(console.info(`memory: ${(y/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ae.release=performance.now(),po.has("warp")){let p=Ys,z={uHB0:{value:p.min.clone()},uHB1:{value:p.max.clone()}},S=T=>{Object.assign(T.uniforms,z);let H=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},k=T=>{if(T.userData.warped)return;T.userData.warped=!0;let H=T.onBeforeCompile,P=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(R,C)=>{H&&H(R,C),S(R)},T.customProgramCacheKey=()=>P()+"-warp",T.needsUpdate=!0};ye.traverse(T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let H of Array.isArray(T.material)?T.material:[T.material])k(H);T.castShadow&&(T.customDepthMaterial?k(T.customDepthMaterial):(T.customDepthMaterial=new hi({depthPacking:ui}),k(T.customDepthMaterial),T.userData.shadowStatic=!0))}})}let b=Zv;b&&(ye.add(b),Ct.push(b),kt.add(b,1),hr.add(b));let _=null;if(ro&&po.has("grass")){let p=M2(it,Tt,o,Je?.footprint,xr.island);xo(p.material,nt,Ne,bt,{leafy:!0}),ye.add(p),Ct.push(p),kt.add(p,Fr(p,le));{let k=k2(it,Tt,(T,H,P)=>ua(T,H,o,Je?.footprint)<P,xe);xo(k.material,nt,Ne,bt,{turf:!0}),ye.add(k),Ct.push(k),kt.add(k,.2),wo.push(k)}if(ke.get("turf")!=="0"){let k=ro.uniforms.uGroundBox.value;Ua=Xh(xe?"phone":"desk",{...ro.uniforms,...tc.uniforms,uGardenBrush:wn(),uTurfSun:nt,uWt:At.t,uWindMean:At.spd,uGustDir:At.gust,uGrassLean:Tt.uLean,uGrassFlut:Tt.uFlut,uGrassTex:Tt.uTex,uGrassMin:Tt.uMin,uGrassSize:Tt.uSize,uShMatrix:Ne.matrix,uShMap:Ne.map,uShNear:Ne.near,uShSize:Ne.size,uShOn:Ne.on,uShLite:Ne.lite},Kh(k,it,(T,H)=>ua(T,H,o,Je?.footprint)),k),ye.add(Ua.group),Ct.push(Ua.group),De&&(window.TURF=Ua)}let z=o&&T2(it,Tt,o,xe,!0,Df.map(k=>k.foot));if(z&&(xo(z.material,nt,Ne,bt,{turf:!0}),ye.add(z),Ct.push(z),Ks.add(z),kt.add(z,Fr(z,le))),o&&(_=Gt(()=>import("./door-corner-Q4WN4C25.js"),"the flowers by the door",3).catch(k=>(console.warn("the flowers by the door did not load",k),null))),b){H2(b,it);let k=L2(b,it,Tt,xe);xo(k.material,nt,Ne,bt,{turf:!0}),ye.add(k),Ct.push(k),Ks.add(k),kt.add(k,Fr(k,le)),xe&&wo.push(k)}let S=Je&&C2((k,T)=>Je?.ground(k,T)??it(k,T),Tt,xe);S&&(xo(S.material,nt,Ne,bt,{turf:!0}),ye.add(S),Ct.push(S),Ks.add(S),kt.add(S,Fr(S,le)),xe&&wo.push(S));{let k=cp(it,vr.level.value,(T,H,P)=>ua(T,H,o,Je?.footprint)<P,xe,Je?.SEAT);xo(k.material,nt,Ne,bt),ye.add(k),Ct.push(k),kt.add(k,.05),xe&&wo.push(k)}{let k=Zd(it,{level:vr.level,time:At.t},xe);xo(k.material,nt,Ne,bt,{leafy:!0}),ye.add(k),Ct.push(k),k.userData.lod={near:k.geometry.index,far:new ge(new k.geometry.index.array.constructor(0),1),on:"near"},Z0.add(k),wo.push(k);let T=Qd(it,{level:vr.level},xe);T.userData.lod={near:T.geometry.index,far:k.userData.lod.far,on:"near"},ye.add(T),Ct.push(T),Z0.add(T),wo.push(T)}}(async()=>{zt({type:"stage",stage:"warming"});let p=Promise.resolve(null);Je&&(p=Je.build().catch(A=>(console.error("station failed",A),null)));try{await f()}catch(A){console.error("meadow",A),On("The meadow could not load.");return}if(dn=await _){X0=dn.doorCorner(o,it,xe,()=>!!window.HOUSE_WALK?.ajar);let[A]=X0.meshes;Ia(A.material,"cut"),ye.add(A),Ct.push(A),De&&(window.CORNER=X0),Y0=dn.meadowDrifts(it,A.material,{light:xe,local:o,camp:Je?.footprint});let[B]=Y0.meshes;ye.add(B),Ct.push(B),De&&Object.assign(window,{DRIFTS:Y0,FLOWERS:dn.flowersStanding}),await Promise.race([Gt(()=>import("./perches-KRYWSUOY.js"),"where the bees sit").then(D=>D.flowersFor(Yt,dn.flowersStanding(),Tt,At.t)).catch(D=>console.warn("no bee sits on the flowers",D)),new Promise(D=>setTimeout(D,1500))])}let z=await p;Je&&z&&(hr.add(Je.picnic),hr.add(Je.seat)),await In(),hr.update(he),Ks.update(he),Z0.update(he);let S=(qn&&!ke.has("fulldetail")?Up(ye):[]).filter(A=>Cl(A,he.position,.5*we.domElement.height*Math.abs(he.projectionMatrix.elements[5]))),k=ju(Le,ye,he,{hides:Vr?.from(he.position)?(A,B)=>!B.userData.houseWarp&&Vr.hides(A):null,boxes:A=>kt.boxesNow(A)});try{await Pt.prepare(ye,he,k.now,Ku(we,ye,jr.light))}catch(A){console.warn("compileAsync",A)}Ae.compiled=performance.now();let T=[];if(_c(ye,A=>{!A.isDataTexture&&!A.isVideoTexture&&!A.isCubeTexture&&A.version&&A.image?.width&&A.image?.height&&A.image.complete!==!1&&T.push(A)}),await Vu(we,T,A=>zt({type:"stage",stage:"warming",frac:.415+.15*A})),Ae.uploaded=performance.now(),Ae.programs=await Yu(we,In),Ae.bindings=performance.now(),!ke.has("capture")){let A=l.filter(B=>B.visible&&!B.isSkinnedMesh&&!B.geometry.userData.dynamic&&!Array.isArray(B.material)&&B.geometry.attributes.position?.count>=16e3);if(A.length){let B=D=>zt({type:"stage",stage:"warming",frac:.565+.185*D});await Ri(Le,we,ye,new gn,A,"island",null,B).catch(D=>console.warn("island staging",D))}}Ae.staged=performance.now(),zt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(A=>requestAnimationFrame(A));let H=performance.now();G1(),Ae.warm=[Math.round(performance.now()-H)],zt({type:"stage",stage:"warming",frac:.94});let P=$u(we.getContext());if(Xe.pending){let A=Xe.pending;await Xe.prepare(A,In),Xe.pending=null;let B=pd(N=>xo(N,nt,Ne,bt));if(await Pt.prepare(ye,he,[B]),ye.add(B),Ct.push(B),hr.add(B),xe&&(B.castShadow=!1,wo.push(B)),!A.castShadow){let N=vd(Xe);N&&(ye.add(N),wo.push(N))}let D=A.userData.lodPending;if(D&&qn){A.userData.lodPending=null;for(let q of["near","far"])D[q]&&(D[q]=Xe.line.thin(D[q]));let N=ke.has("fulldetail")?null:D.fine?.map(({error:q,index:W})=>({error:q,index:Xe.line.thin(W)}));A.userData.lod={near:D.near,far:D.far,on:"near",...N&&{fine:N}},A.geometry.setIndex(D.near),qn.add(A),N&&Q0?.add(A)}}await P,zt({type:"stage",stage:"warming",frac:1}),await In(),Ae.warmed=performance.now(),zc(ye,we,Kr),setTimeout(()=>zc(ye,we,Kr),15e3),Ae.ready=performance.now(),setTimeout(()=>Yt.sow().then(A=>Xu(we,[...k.later,A].filter(Boolean),B=>Pt.prepareOne(B,ye,he))).then(A=>{Ae.allPrograms=[A,performance.now()]},A=>console.warn("later shaders",A)).then(()=>S.length&&Ri(Le,we,ye,new gn,S,"far off")).then(()=>Ad(we,So?512:1024)).then(()=>Ld(we,So?512:1024)).catch(A=>console.warn("the close tiles",A)).then(()=>{Ae.tiles=performance.now()}),250),!ke.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let A=document.querySelector("meta[name=rooms]")?.getAttribute("content");A&&!ke.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:A,fetchPriority:"low"}))},4e3),Je&&Je.layout&&p1("setCamp",Je.SEAT,Je.layout),sw(),Je&&z&&Gt(()=>import("./host-7WHCMVLU.js"),"the fishing seat").then(({createSeat:A})=>{ht=A({renderer:we,camera:he,scene:ye,station:Je,sea:Lo,pano:bo.panoTex,warm:B=>Pt.prepare(ye,he,B),lens:(B,D,N)=>{W1.hold=1-B,he.near=1.5+(N-1.5)*B,he.fov=lo.fov0+(D-lo.fov0)*B,cc()},onChange:B=>{Yt.setQuiet(B),B?Uo.releaseMovement():Uo.syncFromCamera()}}),De&&(window.FISHSEAT=ht),ht&&ke.get("fish")==="seat"&&ht.sit()}).catch(A=>console.warn("the fishing seat did not load",A)),Je&&De&&(window.STATION=Je);let R=(A,B)=>Math.round(Ae[B]-Ae[A]);console.info(`load: fetch ${R("t0","fetched")} ms, parse ${R("fetched","parsed")} ms, build ${R("parsed","visited")} ms, finish ${R("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ae;let C=document.getElementById("loading");if(C.style.opacity=0,setTimeout(()=>C.remove(),700),zt({type:"ready"}),I3.ready(),ei.ready(),De&&ke.get("off")){let A=new Set(ke.get("off").split(","));if(A.has("post")&&G3(!1),A.has("mirror")&&(qe.noMirror=!0),A.has("shadow")&&(we.shadowMap.enabled=!1),A.has("meadow"))for(let{mesh:B}of En)B.visible=!1;A.has("tree")&&ye.traverse(B=>{B.isMesh&&B.geometry.attributes._tree_id&&(B.visible=!1)}),A.has("water")&&Lo&&(Lo.visible=!1),console.info("off: "+[...A].join(", "))}if(Gt(()=>import("./fish-body-NRF3JP45.js"),"the fish").then(({fishGeometry:A})=>Yt.leap.setBody(A())).catch(A=>console.warn("the fish did not load; none leaps",A)),x){for(let A of x)kt.has(A.o)&&(A.corners=A.positions.slice());Ae.lightenPending=!0,qv(x,{workerUrl:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,ratio:0,later:Xs.add,fine:{errors:Yv,moving:[Xe.mesh,Xe.pending]}}).then(A=>{Ae.mirrorFar=A;for(let B of x)B.o.userData.lod&&(G0.add(B.o,Yv.at(-1)),Xs.add(()=>A3.add(B.o))),B.corners&&(kt.levelsOf(B.o,B.corners),B.corners=null);console.info("mirror levels (desktop): "+A.map(B=>`${B[0]} ${B[1]} -> ${B[2]}`).join("; ")+` in ${A[0]?A[0][3]:0} ms`)},A=>console.warn("mirror levels failed; the mirror keeps every triangle",A)).then(()=>{let A=F0(Vs(ye,c1,B=>!M(B)||g.some(D=>D.o===B)).filter(B=>B.geometry.attributes.position.array));return d1([...g,...A].map(B=>({...B,attributes:[]})),{errors:Pv,workerUrl:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,each:B=>{kt.has(B.o)&&kt.levelsOf(B.o,B.positions),B.o.userData.lod.fine&&G0.add(B.o)}})}).then(A=>{Ae.lake=A,console.info("the lake's levels (desktop): "+A.map(B=>B.join(" ")).join("; ")+` in ${A.ms} ms`)},A=>console.warn("no levels for the lake; it keeps every triangle",A)).finally(()=>{Ae.lightenPending=!1})}let L=()=>{if(!$s)return;let A=Vs(ye,1500,B=>w(B)||$s.some(D=>D.o===B)).filter(B=>B.geometry.attributes.position.array);d1([...$s,...u1(A)],{workerUrl:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,each:B=>{B.o.userData.lod.fine&&Xs.add(()=>Q0.add(B.o)),kt.has(B.o)&&kt.levelsOf(B.o,B.positions)}}).then(B=>{Ae.eyeLevels=B,console.info("eye levels (phone): "+B.map(D=>D.join(" ")).join("; ")+` in ${B.ms} ms`)},B=>console.warn("no eye levels; the near ones stay",B))};if(fn?.length||L(),fn&&fn.length){Ae.lightenPending=!0;let A=(Xe.mesh||Xe.pending)&&(Xe.mesh||Xe.pending).geometry;Fv(fn,v,{workerUrl:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([A])}).then(B=>{Ae.lightened=B;for(let D of fn)D.userData.lod&&(Xs.add(()=>qn.add(D)),kt.levelsOf(D));console.info("lightened (phone): "+B.map(D=>`${D[0]} ${D[1]} -> ${D[2]} near / ${D[3]} far tris`).join("; ")+` in ${B[0]?B[0][4]:0} ms`)},B=>{console.warn("lightening failed; the phone keeps every triangle",B),da(ye,new Set([(Xe.mesh||Xe.pending)&&(Xe.mesh||Xe.pending).geometry]))}).finally(()=>{Ae.lightenPending=!1,Ae.lighten=performance.now(),L()})}if(Go.readyAt||(Go.readyAt=performance.now()),xe){let A=new Wt,B=new ze,D=new xn;Xe.seen=()=>{let N=Xe.mesh;return!N||N.castShadow||!N.visible?!!N&&N.castShadow:(N.geometry.boundingSphere||N.geometry.computeBoundingSphere(),D.copy(N.geometry.boundingSphere).applyMatrix4(N.matrixWorld),D.radius+=1,B.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),A.setFromProjectionMatrix(B),A.intersectsSphere(D))}}ke.get("tier")==="phone"&&Vo.wholeLadder()})()},e=>{Bi(w1),console.error("island_world.glb failed to parse",e),On("The island could not load.")});var q3=!0,Pt=sv({renderer:we,samples:De&&+ke.get("msaa")||(xe&&!C1?4:2),halfKuwahara:!1});v3=!0;Uu(Pt.target);Yt.overPost({renderer:we,post:Pt});De&&(window.POST=Pt);var I3=Qh({renderer:we,scene:ye,extraTextures:Kr,build:Ro,overlay:ke.has("stats"),tier:()=>({memory:xe,touch:document.body.classList.contains("touch"),applied:Go.applied,ladderOn:Go.on}),load:()=>Ae,targets:()=>{let e=we.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...Pt.targets()),Lo){let n=Lo.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return jr.light&&jr.light.shadow.map&&t.push({name:"shadow",w:jr.light.shadow.mapSize.x,h:jr.light.shadow.mapSize.y,bpp:8}),Zs.cache&&t.push({name:"shadow cache",w:Zs.cache.width,h:Zs.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(At.on=!1);M3();function G3(e){q3=e}var{SUN:jr,placeSun:_w,setLiveLight:U3,updateShadowMapSize:zw,updateShadowUniforms:kw}=xv({scene:ye,oilSun:nt,plasterLive:bt,visibleSunOn:P1,shadow:Ne,knobs:qe}),Zs=If({renderer:we,light:jr.light,knobs:qe,on:Ne.on,near:Ne.near});De&&(window.SHADOW_CACHE=Zs);{let e=we.shadowMap,t=e.render,n=qt,o=new Te,r=n.uBranch.value.map(()=>new Te);e.render=function(...s){if(!(xe&&qe.shadowHold&&qe.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let a=n.uFlutter.value,i=[Qe.heave.value,Qe.roll.value,Qe.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((m,l)=>{r[l].copy(m),m.set(0,0)}),n.uFlutter.value=0,Qe.heave.value=Qe.roll.value=Qe.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((m,l)=>m.copy(r[l])),n.uFlutter.value=a,[Qe.heave.value,Qe.roll.value,Qe.pitch.value]=i}}}if(De){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:K,MathUtils:Mo,camera:he,FLY:lo,setCamMode:S3,restoreHero:F1,LOOKAT:O1,HOME_DROP:y3,postMat:Pt.material,Wind:Qs,WIND:At,placeSun:_w,HORIZON:W1,applyHorizon:cc,COLLIDE:Ao,groundY:it,windowVariants:h0,TERRAIN_PROFILE:ja,setPainterly:G3,setLiveLight:U3,VISIBLE_SUN:ti,BUILD:Ro})}var Tw=document.getElementById("fps"),x1=0,g1=performance.now(),Ur=performance.now(),Gr=0,js=0,Ga=So;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Ur=performance.now()},{passive:!0});var e3=0,$0=performance.now(),y1=new K;function V3(){if(!Ue.door||Ue.state==="ready"||Ue.pending||ke.has("nohouse"))return;he.getWorldDirection(y1);let e=!1;for(let t of Ue.doors){let n=t.x-he.position.x,o=t.z-he.position.z,r=Math.hypot(n,o);r>30||Math.abs(he.position.y-t.y)>3||(Ue.state==="idle"&&r<20&&Ue.prefetch(),r<4.5&&n*y1.x+o*y1.z>.35*r&&(e=!0))}Ue.byDoor=e,e?Xo().show(Ue.state==="failed"?"try again":Gf.in,()=>{lo.on||S3("fly"),Uo.releaseMovement(),Ue.pending=!0,Xo().show("0%",null),Ue.state==="failed"&&(Ue.state="idle"),Ue.load()}):Xo().hide()}var j0=Zu(we.getContext()),t3={position:new K,rotation:new Mt,projection:new ze,w:0,h:0,remember(){this.position.copy(he.position),this.rotation.copy(he.quaternion),this.projection.copy(he.projectionMatrix),this.w=we.domElement.width,this.h=we.domElement.height},unchanged(){return this.w===we.domElement.width&&this.h===we.domElement.height&&this.position.distanceToSquared(he.position)<1e-8&&1-Math.abs(this.rotation.dot(he.quaternion))<1e-10&&this.projection.equals(he.projectionMatrix)}};we.setAnimationLoop(Qu(e=>{if(!Ae.ready)return;let t=window.SCROLL;if(t?.busy&&(Ur=performance.now(),t.inside)){js=Gr=0,$0=Ur,t.frame(e);return}let n=j0.ready(),o=performance.now(),r=Ue.pending&&Ue.state==="loading";if(r&&(Xo().show(Math.min(99,Math.round(100*Ue.progress))+"%",null),(!n||!Vo.resizePending)&&t3.unchanged()&&(j0.slow||Ue.view?.covered(he)))){js=Gr=0,$0=o;return}(Uo.active()||ht&&ht.moving)&&(Ur=o);let s=!(ht&&ht.busy)&&!mn?.busy&&!nc?.day.on&&o-Ur>(Ga?2e4:2e3),a=qe.dragFps!==!1&&o-Ur<400,m=s&&window.HOUSE_WALK?.cat?.inAction()?Ga?1e3/30:1e3/60:Ga?1e3/20:1e3/30,l=r?1e3/12:s?m:Ga&&!a?1e3/30:0;if(De&&(window.__rest={idle:s,minInterval:l,sinceInput:Math.round(o-Ur),touch:Ga}),e>0||(e=o),l||(Gr=0),l){if(e<Gr-4)return;Gr=e-Gr>l?e+l:Gr+l}let h=performance.now(),c=js?e-js:h-$0;js=e;let d=c/1e3,f=Math.min(d,s?1/15:1/30),u=Math.min(d,.1);Go.on&&Go.readyAt&&h-Go.readyAt>3e3&&!s&&!r&&Vo.tierStep(c,h,Ga?40:20),Go.readyAt&&I3.frame(c),$0=h,At.on&&(e3+=f,Qs.step(f),Tt.step(f),qt.step(f),Xe.step(f)),At.t.value=e3,bo.update(u),Yt.parts.flock.others=tt.state!=="free"||!!mn?.busy,Yt.update(u),oc?.update(u),n&&$3(),ht&&ht.busy?ht.tick(u):(lo.on?_3(u):z3(u),V3(),tt.tick(u)),mn?.tick(u),nc?.tick(u,tt.place?tt.state:"free"),tc.update(he.position,h/1e3),h-g1>=500&&(Tw.textContent=`${Math.round(x1*1e3/(h-g1))} fps \xB7 wind ${Qs.U.toFixed(1)} m/s`,x1=0,g1=h),!lo.on&&!(ht&&ht.busy)&&(N1.update(),E3(null)),ht&&ht.near(he.position),lw(),n&&(x1++,G1(e),t?.busy&&t.after(f),Ue.state==="loading"||Ue.state==="idle"&&Ue.byDoor?(t3.remember(),j0.submitted()):j0.clear())}));var K0=!0,o3=-1,n3=0,R1=0;function $3(){Vo.resizeForFrame()&&(he.aspect=innerWidth/innerHeight,lo.fov0=b3(he.aspect),ht?.busy||(he.fov=lo.fov0),cc(),tt.refit())}function G1(e=performance.now()){Vo.resizePending&&$3(),window.HOUSE_WALK?.cat?.advance(e),R1++,Xs.look(he);let t=.5*we.domElement.height*Math.abs(he.projectionMatrix.elements[5]),n=Ka.update(Math.hypot(he.position.x-qt.cx,he.position.z-qt.cz),t);if(Ka.main(),L3?.update(he),xe){let a=qn.update(he),i=performance.now();(qe.shadowHold&&qe.shadowEveryFrame!==!0?a||Zs.stats.away||Math.abs(n-o3)>.05||i-n3>4e3:qe.shadowEveryFrame!==!1||(R1&1)===1)&&(K0=!0,o3=n,n3=i),we.shadowMap.autoUpdate=!1,we.shadowMap.needsUpdate=K0,K0=!1}hr.update(he)&&(K0=!0),qe.eyeLevel!==!1&&(A3||Q0)?.eye(he,t,qe.eyePx),Ks.update(he),Z0.update(he),qe.insectSight!==!1?Yt.insects.look(he):Yt.insects.show(),X0?.update(he,t),Y0?.update(he,t),Un&&(Un.swell.want=tt.place?.swell&&(tt.state==="seated"||tt.state==="in")?1:0),Un&&Un.updateCamera(he,vr.level,ht?.busy,ht&&Je.SEAT),zw(),kw(),Dp(At.t.value),rc.value=qe.lodOff?0:1,qe.mirrorKeep!==void 0&&(I1.value=qe.mirrorKeep),Ec(he,1,rc.value>=.5,qe.lodRangeOff),Ua?.update(he,we);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Ue.byDoor)&&qe.doorView!==!1&&Ue.view,s=qe.roomView!==!1&&o?.windows;try{let a=qe.sightLines===!1?null:_1;r&&r.begin(he,Lo,En,a),s&&s.begin(he,o.doors,we.shadowMap,Ct,Lo,En,qe.roomInMirror?null:wo,qe.roomRanges!==!1,a,Ue.view,qe.storeys!==!1?o.storeys:null),qe.turfCut!==!1&&Ua?.cut(x3(he)),q3?Pt.render(ye,he,qe):we.render(ye,he)}finally{tw(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=G1;De&&(window.BODIES=kt);window.STEP=e=>{lo.on?_3(e):z3(e),V3()};window.HOUSE=Ue;r3();
