import{a as mi,b as uc,c as su}from"./chunk-JINMR2IY.js";import{b as ou}from"./chunk-DLKIHDPV.js";import{a as ci,b as lc,c as Jf,d as fc,e as eu,f as Bo,g as hn,h as tu,i as nu,j as ru,k as au}from"./chunk-N2VNEKLB.js";import{a as vf,b as xf,c as gf,d as yf,e as wf,f as bf,g as Sf,h as Mf,i as Ef,j as ea,k as Ua,l as Df,m as Cf,n as Pf,o as Of,p as Ff,q as qf,r as If,s as Gf,v as Uf,x as Yf,y as Zf}from"./chunk-56UZVZ5E.js";import{$ as xc,D as Au,E as Ru,F as Lu,H as Hu,J as Bu,L as Du,N as yi,O as Cu,P as Pu,Q as Wu,R as Nu,S as Ou,T as Fu,U as qu,V as Iu,X as ra,Y as Gu,Z as vc,_ as wi,a as Kn,aa as Uu,b as ta,ba as Vu,c as oa,ca as bi,d as ui,da as $u,ea as Si,f as di,g as hi,h as gn,i as mc,j as yu,k as pc,l as vi,m as xi,n as wu,o as bu,p as Su,q as Mu,r as Eu,s as hc,t as _u,u as zu,v as ku,w as gi,z as Tu}from"./chunk-AHKTB5DR.js";import{b as jn,c as jo,d as Bf}from"./chunk-74I3YQ3O.js";import{a as $e,b as eo,c as Zr}from"./chunk-YXEPBY2X.js";import{a as qt,d as Qr}from"./chunk-GTVTSKTJ.js";import{a as to,b as li,c as Wf,d as Nf}from"./chunk-R55XCG5F.js";import{a as _f,c as zf,d as Qf,e as pu,g as gu}from"./chunk-5LX7CJHB.js";import{a as Rf,b as fo,d as iu,e as cu,f as pi,g as lu,h as fu,i as uu,j as du,k as mu,l as Xn,m as vn,n as xn,o as dc,p as hu,q as na,r as vu,s as xu}from"./chunk-2ZLRLPKB.js";import{b as Vf,e as $f,f as Ye,g as jf,h as Kf,i as fi,j as Xf}from"./chunk-452HU5D6.js";import{a as pn,b as si,c as Lf,d as cc,e as Ho,f as gt,g as Hf,h as $o}from"./chunk-PKBABCNH.js";import{a as Jr,b as pr,c as kf,d as ii,e as Tf,f as Af}from"./chunk-W2ZQPU6R.js";import{$a as af,A as jr,Aa as Oe,B as U1,Ba as We,C as V1,Ca as ke,D as Vn,E as Kr,Ea as Q1,Fa as at,Fb as uf,G as $1,Ga as oi,Gb as df,Ha as J1,Ia as Pt,Ja as Lo,Jb as mf,La as ef,Lb as pf,M as j1,Ma as ni,Na as ri,Oa as dn,Ob as hf,Pa as tf,Qa as of,Qb as Le,Ra as mn,Sa as nf,Ta as Ga,W as ei,X as K1,Xa as $n,Y as Vo,Za as rf,ab as sf,ba as ti,c as P1,ca as ic,e as W1,ea as wo,eb as cf,fa as ze,g as Ue,ga as X1,gb as lf,i as N1,ja as ft,jb as ff,k as O1,ka as Xr,m as F1,ma as St,na as X,nb as ai,o as q1,oa as Xe,pa as un,q as I1,qa as Y1,r as G1,ra as Ee,s as Js,ta as Yr,u as Vr,ua as Ne,wa as ut,x as lo,xa as Ia,ya as we,z as $r,za as Z1}from"./chunk-XK5EEZDS.js";import"./chunk-WOT6VMZA.js";var{sin:aa,cos:Va,abs:_3,PI:ju}=Math,$a={x:1.466,y:2.511,z:-8.026,pitch:.36},gc={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function Ku(){let e=Zr({lod:!0}),t=5260085,n=8743241;function o(a,i,m,f,h,c,d,l=0){let u=[];for(let x of[-1,1])for(let E of[-1,1])for(let w of[-1,1]){let y=E*h*.5,g=w*c*.5;u.push($e(a+x*f*.5,i+y*Va(l)-g*aa(l),m+g*Va(l)+y*aa(l)))}function v(x,E,w,y,g){let M=e.point(u[x],d,g),S=e.point(u[E],d,g);e.face(M,S,e.point(u[w],d,g),e.point(u[y],d,g))}v(0,2,4,6,1),v(1,5,3,7,.68),v(0,1,2,3,.61),v(4,6,5,7,.84),v(2,3,6,7,1.23),v(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of vf)for(let i of[-1,1]){let m=a+i*xf,f=Sf(m);for(let h=0;h<5;h++){let[c,d]=Mf(m,h),l=f+c,u=yf+d-c;o(m+(h-2)*gf,l+u*.5,wf+.0305,.097,u,.061,r[(h+(i===1?2:0))%5])}for(let h of bf){let c=f+h;o(m,c,-7.901,.5,.079,.039,7633766),o(m,c+.038,-7.926,.5,.009,.009,10921346),o(m-i*.117,c,-7.926,.31,.028,.011,t),e.tube($e(m-i*.267,c-.038,-7.92),$e(m-i*.267,c+.038,-7.92),.014,.014,t,7);for(let d of[0,.19])e.blob(m-i*d,c,-7.935,.01,.01,.005,10059869,0,4)}}let s=$a.x;for(let a of[-1,1]){let i=s+.643*a;o(i,2.33,-7.837,.063,.394,.081,6902584),o(i,2.449,-8.046,.058,.062,.47,8020550,-$a.pitch),o(i,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let i=s+(a-4.5)*.165,m=.011*Va(a*1.35)-.016*aa(a*ju/9);o(i,$a.y+m*.4,$a.z,.163,.044,.598+.016*aa(a*3),[8744275,9599835,9008734][a%3],-$a.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);for(let a of gc.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let i=7,m=.021,f=[];for(let h=0;h<=i;h++){let c=h/i*ju/2,d=.232,l=.594+d*aa(c),u=-7.826-.25*(1-Va(c)),v=$e(0,.25*aa(c),d*Va(c)).normalize(),x=.019+.007*_3(2*h/i-1);f.push([-1,1].map(E=>[-1,1].map(w=>$e(a+w*m,l+E*x*v.y,u+E*x*v.z))))}for(let h=0;h<i;h++){let[c,d]=[f[h],f[h+1]],l=6440757,u=.62+.4*h/i,v=(x,E,w,y,g)=>e.face(e.point(x,l,g),e.point(E,l,g),e.point(w,l,g),e.point(y,l,g));v(c[0][0],c[0][1],d[0][0],d[0][1],1.25-u*.5),v(c[1][1],c[1][0],d[1][1],d[1][0],u),v(c[0][1],c[1][1],d[0][1],d[1][1],.88),v(c[1][0],c[0][0],d[1][0],d[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Mi=1e-4,yn=48;function Xu(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let r=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:a},i)=>a.forEach((m,f)=>{r[m]=i,s[m]=f})),t.forEach(({ids:a,at:i},m)=>{let f=a.map(i),h=0,c=0;for(let[S,_]of f)h=Math.max(h,S),c=Math.max(c,_);let d=new Float32Array(yn).fill(-1),l=new Float32Array(yn).fill(9),u=new Float32Array(yn).fill(-9),v=(S,_)=>Math.min(yn-1,Math.max(0,Math.floor(S/_*yn))),x=(S,_)=>{let p=v(S,h),z=v(_,c);d[p]=Math.max(d[p],_),l[z]=Math.min(l[z],S),u[z]=Math.max(u[z],S)};for(let[S,_]of f)x(S,_);for(let S=0;S<n.length;S++){let _=n[S],p=n[S%3===2?S-2:S+1];if(_>p||r[_]!==m||r[p]!==m)continue;let[z,b]=f[s[_]],[k,A]=f[s[p]],H=Math.ceil(2*yn*Math.max(Math.abs(k-z)/h,Math.abs(A-b)/c));for(let P=1;P<H;P++)x(z+(k-z)*P/H,b+(A-b)*P/H)}let E=S=>S.map((_,p)=>{let z=[S[p-1],_,S[p+1]].filter(b=>b!==void 0&&Math.abs(b-_)<.03);return z.reduce((b,k)=>b+k,0)/z.length}),w=E(d),y=E(l),g=E(u),M=(S,_,p)=>{let z=Math.min(yn-1,Math.max(0,_/p*yn-.5)),b=Math.floor(z),k=Math.min(yn-1,b+1);return Math.abs(S[b]-S[k])>.05?S[v(_,p)]:S[b]+(S[k]-S[b])*(z-b)};f.forEach(([S,_],p)=>{let z=Math.max(0,Math.min(M(w,S,h)-_,S-M(y,_,c),M(g,_,c)-S)),b=a[p]*4;o[b]=S/Mi,o[b+1]=_/Mi,o[b+2]=z/Mi,o[b+3]=m+2})}),o}var z3=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${zf}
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
`;function Yu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Mi}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+z3+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:hr,cos:sa,PI:ed,min:vr,max:ca,abs:ia,hypot:Zu,asin:k3,floor:T3}=Math,yc=ed*2,wc=(e,t,n)=>{let o=vr(1,ca(0,(n-e)/(t-e)));return o*o*(3-2*o)},Tt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},A3=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ei=e=>{let t=vr(21.9999,ca(0,(e+2.75)/.25)),n=T3(t),o=t-n,r=f=>A3[vr(22,ca(0,f))],[s,a,i,m]=[r(n-1),r(n),r(n+1),r(n+2)];return a+.5*o*(i-s+o*(2*s-5*a+4*i-m+o*(3*(a-i)+m-s)))},bc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],wn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},R3=(e,t,n)=>{let o=e-Tt.mid[0],r=n-Tt.mid[1],s=o*Tt.along[0]+r*Tt.along[1];return[s,o*Tt.across[0]+r*Tt.across[1]-Tt.off,t-Ei(s)]},_i=(e,t,n)=>[Tt.mid[0]+e*Tt.along[0]+(t+Tt.off)*Tt.across[0],n+Ei(e),Tt.mid[1]+e*Tt.along[1]+(t+Tt.off)*Tt.across[1]];function td(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),s=[];for(let a=0;a<o;a++){let[i,m,f]=R3(n.getX(a),n.getY(a),n.getZ(a));if(ia(i)>2.6||f<-.2||f>.075||ia(m)>.11)continue;let h=bc[0];for(let x of bc)ia(x[0]-i)<ia(h[0]-i)&&(h=x);let c=ia(i-h[0]),d=t(a),l=i>2.262||i<-2.475,u=(!d||l)&&Zu(m,f)<(l?.024:.0175),v=!d&&c<.034&&f>.004;if(u||v){r[a]=1;let x=vr(1,.0028/ca(1e-4,Zu(m,f))),E=c<(l?.3:.17)?h[0]+Math.sign(i-h[0])*vr(c,.016):i;n.setXYZ(a,..._i(E,m*x,f*x))}else{let x=(1-wc(.013,.062,c))*(1-wc(-.08,-.165,f));if(x>0){let E=ca(-wn.nip,vr(wn.nip,m*.16));n.setXYZ(a,..._i(i,m+(E-m)*x,f))}}!d&&c<(ia(i)>2.45?.07:.3)&&s.push(a)}return n.needsUpdate=!0,{strays:s,gone:r,thin:a=>{let i=a.array,m=[];for(let f=0;f<i.length;f+=3)r[i[f]]&&r[i[f+1]]&&r[i[f+2]]||m.push(i[f],i[f+1],i[f+2]);return new we(new i.constructor(m),1)}}}var Qu=0,Ju=1,L3=2,H3=3;function B3(){let e=Qr(),t=wn.r,n=a=>{let i=a?14:6;bc.forEach(([h,c,d],l)=>{e.id=l;let u=1+.05*hr(l*5.1),v=sa(c),x=hr(c),E=sa(d),w=hr(d);e.shift=([M,S,_])=>{let p=M*v-_*x,z=M*x+_*v;return _i(h+p,S*E-z*w,S*w+z*E+Ei(h)-Ei(h+p))};let y=wn.head*u,g=a?[[y,1e-4],[y-6e-4,.004],[y-.0024,.0073],[y-.0054,.0094],[y-.0086,.0098],[y-.0118,.0088],[y-.0142,.007],[y-.0162,.0064],[y-.0184,.0067],[y-.022,.008],[.019,t],[.015,t],[wn.crotch,t]]:[[y,1e-4],[y-.004,.0088],[y-.01,.0096],[y-.016,.0064],[wn.crotch,t]];e.net(g.length-1,i,(M,S,_,p)=>{let[z,b]=g[p],k=M*yc;e.put([b*sa(k),b*hr(k),z],M,z,Qu)}),a&&e.net(3,i,(M,S,_,p)=>{let z=M*yc,b=t+[2e-4,.001,.001,2e-4][p];e.put([b*sa(z),b*hr(z),[.0108,.011,.0182,.0184][p]],M,p/3,L3)});for(let M of[-1,1]){let S=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],_=(p,z)=>{let b=wn.crotch+(wn.foot*u-wn.crotch)*p,k=t*(1-.1*p)*(p>.9?Math.sqrt(ca(.1,1-((p-.9)/.108)**2)):1),A=.004+.003*wc(.55,1,p),H=k3(vr(.94,.003/k)),P=H+(ed-2*H)*z;return[k*sa(P),M*(A+k*hr(P)-.003),b]};e.net(S.length-1,a?10:4,(p,z,b,k)=>e.put(_(S[k],p),.5+M*(.05+.4*p),_(S[k],p)[2],Qu)),e.net(S.length-1,1,(p,z,b,k)=>e.put(_(S[k],p),p,_(S[k],p)[2],Ju)),a&&e.net(1,10,(p,z)=>{let b=_(1,p),k=_(1,.5);e.put(z?[0,(b[1]+k[1])/2,b[2]-8e-4]:b,p,z,Ju)})}}),e.shift=h=>h,e.id=20;let m=a?150:40,f=a?9:4;e.net(m,f,(h,c)=>{let d=Tt.end*(2*c-1),l=h*yc;e.put(_i(d,Tt.r*sa(l),Tt.r*hr(l)),h,d,H3)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new we(s.slice(0,o),1),far:new we(s.slice(o),1)}}var D3=`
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
`;function od(e){let{geometry:t,near:n,far:o}=B3(),r=new ut({side:Ue,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(m,f)=>{s.call(r,m,f),m.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),m.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+D3+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let i=new ke(t,r);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:n,far:o,on:"near"},i}var zi=.5,Yn=8;function C3(e,t,n){let[o,r,s]=t,a=Array.from({length:Math.ceil((n-r)/zi)},()=>[]);for(let c=0;c<e.count;c++){let d=e.getY(c);if(d<=r||d>=n)continue;let l=e.getX(c),u=e.getZ(c);Math.hypot(l-o,u-s)<4&&a[Math.floor((d-r)/zi)]?.push(l,u)}let i=[],m=o,f=s,h=1;return a.forEach((c,d)=>{for(let l=0;l<4;l++){let u=[];for(let E=0;E<c.length;E+=2)Math.hypot(c[E]-m,c[E+1]-f)<h*1.45+.08&&u.push(c[E],c[E+1]);if(u.length<16)return;let v=E=>{let w=u.filter((y,g)=>g%2===E).sort((y,g)=>y-g);return(w[Math.floor(w.length*.03)]+w[Math.floor(w.length*.97)])/2};m=v(0),f=v(1);let x=[];for(let E=0;E<u.length;E+=2)x.push(Math.hypot(u[E]-m,u[E+1]-f));h=x.sort((E,w)=>E-w)[x.length>>1]}i.push([m,r+(d+.5)*zi,f,h])}),i}function nd(e,t,n){let o=C3(e,t,n);if(o.length<4)return null;let[r,s]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([s[0],s[1]+zi,s[2],s[3]*.8]);let a=[],i=[];return o.forEach(([m,f,h,c],d)=>{for(let l=0;l<Yn;l++){let u=l/Yn*Math.PI*2;if(a.push(m+c*Math.cos(u),f,h+c*Math.sin(u)),!d)continue;let v=(d-1)*Yn+l,x=(d-1)*Yn+(l+1)%Yn;i.push(v,v+Yn,x,x,v+Yn,x+Yn)}}),ad("Trunk shade",a,i)}function rd({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:f,binding:h}of e){let{nx:c,ny:d}=f,l=n.length/3,u=new Set;for(let{id:v,keys:x,blend:E}of h)r.add(v),E>.3&&u.add(x[0]);n.push(...f.rest);for(let v=0;v<d-1;v++)for(let x=0;x<c-1;x++){let E=v*c+x;u.has(E)&&o.push(l+E,l+E+c,l+E+1,l+E+1,l+E+c,l+E+c+1)}}let s=t.length/3,a=[[],[]],i=1/0,m=-1/0;for(let f=0;f<s;f++)i=Math.min(i,t[f*3]),m=Math.max(m,t[f*3]);for(let f=0;f<s;f++){let h=t[f*3];!r.has(f)&&(h-i<.16||m-h<.16)&&a[h-i<.16?0:1].push(f)}for(let f of a){if(f.length<8)continue;let h=w=>{let y=f.map(g=>t[g*3+w]).sort((g,M)=>g-M);return[y[Math.floor(y.length*.05)],y[Math.floor(y.length*.95)],y[0],y[y.length-1]]},[c,d]=h(0),[,,l,u]=h(1),[v,x]=h(2),E=n.length/3;for(let w of[l,u])n.push(c,w,v,d,w,v,d,w,x,c,w,x);for(let w=0;w<4;w++){let y=(w+1)%4;o.push(E+w,E+w+4,E+y,E+y,E+w+4,E+y+4)}o.push(E+4,E+7,E+5,E+5,E+7,E+6)}return ad("Laundry shade",n,o)}function ad(e,t,n){let o=new We;o.setAttribute("position",new Oe(t,3)),o.setIndex(n);let r=new ke(o,new ut({colorWrite:!1,depthWrite:!1,side:Ue}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function sd(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var id=`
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
`;var cd=`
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
`;var mt={value:null},P3=`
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
}`;function ld(e,t){mt.value=pr(e,P3,t,"wall",null).paint(!0,t>512?8:2).texture}var fd=`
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
`;var Zn=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,xr=16,jt={rect:{value:Array.from({length:xr},()=>new ft(0,0,-1,-1))},no:{value:new Float32Array(xr)},span:{value:Array.from({length:4},()=>new ze(0,0))},kind:{value:new Float32Array(xr)},n:0},ja=[];function ud(e,t=!1,n=-3.52,o=1.47){if(jt.n>=xr)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:jt.n++};s<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),ja.push(a),ja.sort((i,m)=>i.wall-m.wall||i.no-m.no),ja.forEach((i,m)=>{jt.rect.value[m].fromArray(i.rect),jt.kind.value[m]=i.kind,jt.no.value[m]=i.no}),jt.span.value.forEach((i,m)=>i.set(ja.filter(f=>f.wall<m).length,ja.filter(f=>f.wall<=m).length))}var dd=`uniform vec4 uHwOpen[${xr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${xr}], uHwOpenKind[${xr}];
`,md=`{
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
}`,pd=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,hd=`{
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
}`,vd=`{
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
}`;var Ka={sun:{value:null},live:{value:0}},W3="vec3(.765,0.,.644)",la=Ua.front,xd=.744,ht=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},gd={day:[-.86,-1.42],low:[1.15,-.52]},Do={rafter:-6.91+(Ho[0].x[0]+Ho[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},Sc=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ht(la.x)},${ht(la.y+.457)}), tip=top+lean*${ht(la.z-xd)}, q=p-vec2(${ht(la.x)},${ht(la.y)})-lean*${ht(la.z-xd)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${gd.day.map(ht)}),vec2(${gd.low.map(ht)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${ht(Do.lip)}?-1.:p.y-(${ht(Do.tiles)}-${ht(Do.lip)}*down)+.020*abs(sin((p.x-lean.x*${ht(Do.lip)})*14.6));
  float t=(${ht(Do.under)}-p.y)/down; if(t>past&&t<${ht(Do.out)}+.02){ float x=(p.x-lean.x*t-${ht(Do.rafter)})/${ht(Do.bay)}; in_=max(in_,min(${ht(Do.half)}-abs(fract(x+.5)-.5)*${ht(Do.bay)},(${ht(Do.out)}-t)*down)); }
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
`;function fa(e,t=.744,n="1."){let o=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(s,a)=>{o.call(e,s,a),Object.assign(s.uniforms,{uCastSun:Ka.sun,uCastLive:Ka.live,uCastLow:jn,uCastNone:jo,...s.uniforms.uHwOpen?{}:{uHwOpen:jt.rect,uHwOpenSpan:jt.span,uHwOpenKind:jt.kind}}),s.vertexShader=`varying vec3 vCastAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),s.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(s.fragmentShader)?"":Zn)+Sc+s.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ht(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${W3},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(vCastAt.xy,vCastAt.z-${ht(t)},px_,uCastLow)*sun_,vCastAt.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>r()+"-cast",e}var Kt=`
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
`;var Xa={tile:{value:null},on:{value:0}},N3=`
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
`;async function yd(e,t){let n=pr(e,N3,t,"bark");await e.compileAsync(n.scene,n.camera),Xa.tile.value=n.paint(!0,t<1024?2:8).texture,Xa.on.value=1}var wd=`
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
`;var Ya={tile:{value:null},on:{value:0}},O3=`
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
`,F3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function bd(e,t){let n=pr(e,O3,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=pr(e,F3,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),Ya.tile.value=r.paint().texture,o.dispose(),Ya.on.value=1}function Sd(e,t,n=0){let o=new Int32Array(t*t),r=o.length,s=0,a=0,i=0;for(;i<r;){for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let m=s>>>28,f=i+16<r?i+16:r;for(s<<=4,a-=4;i<f;i++){let h=0,c;for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(;(c=Math.clz32(~s))>=a;)for(h+=a,s=a=0;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(h+=c,s=s<<c<<1,a-=c+1;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let d=m?h<<m|s>>>32-m:h;s<<=m,a-=m;let l=i%t;o[i]=(d&1?-(d+1>>1):d>>1)+(i<t?l?o[i-1]:0:l?o[i-1]+o[i-t]-o[i-t-1]:o[i-t])}}return o}function Md(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=Sd(o,n.island.N),s=Sd(o,n.ground.N,n.island.bytes),a=({N:i,x0:m,z0:f,cw:h,ch:c},d)=>{let l=new Float32Array(r.length);for(let u=0;u<l.length;u++)l[u]=(r[u]+(d?d[u]:0))/n.scale;return{N:i,x0:m,z0:f,cw:h,ch:c,h:l}};return{island:a(n.island),ground:a(n.ground,s),profile:n.profile}}function Ed(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!q3(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function q3(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var _d=`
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
`;var kd=e=>e.extensions.has("WEBGL_compressed_texture_etc")&&!e.extensions.has("EXT_texture_compression_bptc");function zd(e){let t=new Uint8Array(e),n=new DataView(e),o=L=>n.getUint32(L,!0),r=o(48),s=o(64);if(o(12)||o(44)!==1||t[r+12]!==163||n.getUint16(r+10,!0)!==40||o(32)>1||o(36)!==1)throw new Error("not an opaque ETC1S picture");let a=o(20),i=o(24),m=o(40),f=0,h=0,c=0,d=0,l=(L,C)=>{f=L,h=L+C,c=d=0},u=L=>{for(;d<L;)c|=(f<h?t[f++]:0)<<d,d+=8;let C=c&(1<<L)-1;return c>>>=L,d-=L,C},v=L=>{for(;d<16;)c|=(f<h?t[f++]:0)<<d,d+=8;let C=L.of[c&L.mask],R=C>>>16;return c>>>=R,d-=R,C&65535},x=L=>{let C=0,R=0,T;do T=u(L+1),C|=(T&(1<<L)-1)<<R,R+=L;while(T>>L);return C},E=L=>{let C=Math.max(1,...L),R=new Uint32Array(1<<C),T=new Uint32Array(18),B=new Uint32Array(18);for(let D of L)D&&T[D]++;for(let D=1;D<17;D++)B[D+1]=B[D]+T[D]<<1;return L.forEach((D,W)=>{if(!D)return;let U=B[D]++,q=0;for(let K=0;K<D;K++)q=q<<1|U&1,U>>=1;for(;q<R.length;q+=1<<D)R[q]=D<<16|W}),{of:R,mask:R.length-1}},w=()=>{let L=u(14);if(!L)return null;let C=new Array(21).fill(0),R=[17,18,19,20,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,16],T=u(5);for(let W=0;W<T;W++)C[R[W]]=u(3);let B=E(C),D=new Array(L).fill(0);for(let W=0;W<L;){let U=v(B);if(U<17)D[W++]=U;else if(U===17)W+=u(3)+3;else if(U===18)W+=u(7)+11;else{let q=U===19?u(2)+3:u(7)+7,K=D[W-1];for(;q-- >0;)D[W++]=K}}return E(D)},y=n.getUint16(s,!0),g=n.getUint16(s+2,!0),M=[o(s+4),o(s+8),o(s+12)],S=s+20+20*m,_=new Uint32Array(y),p=new Uint32Array(g);l(S,M[0]);{let L=[w(),w(),w()],C=w(),R=u(1),T=[16,16,16],B=0;for(let D=0;D<y;D++){B=B+v(C)&7;for(let W=0;W<(R?1:3);W++)T[W]=T[W]+v(L[T[W]<=9?0:T[W]<=21?1:2])&31;R&&(T[1]=T[2]=T[0]),_[D]=(T[0]<<3|T[1]<<11|T[2]<<19|(B<<5|B<<2|3)<<24)>>>0}}l(S+M[0],M[1]);{if(u(2))throw new Error("a shared palette");let L=u(1),C=L?null:w(),R=[0,0,0,0],T=[3,2,0,1];for(let B=0;B<g;B++){let D=0;for(let W=0;W<4;W++){let U=R[W]=L||!B?u(8):v(C)^R[W];for(let q=0;q<4;q++){let K=T[U>>2*q&3],$=4*q+W,j=$&7,oe=$>>3;D|=(K&1)<<8*(3-oe)+j|K>>1<<8*(1-oe)+j}}p[B]=D>>>0}}l(S+M[0]+M[1],M[2]);let z=w(),b=w(),k=w(),A=w(),H=u(13),P=[];for(let L=0;L<m;L++){let C=Math.max(1,a>>L),R=Math.max(1,i>>L),T=C+3>>2,B=R+3>>2,D=new Uint32Array(2*T*B),W=new Uint32Array(H),U=s+20+20*L,q=H>>1,K=0,$=0,j=0,oe=0,Y=0,ne=new Uint16Array(T),ee=new Uint8Array(T+1);l(o(80+24*L)+o(U+4),o(U+8));for(let re=0,le=0;re<B;re++){let ae=0;for(let te=0;te<T;te++){te&1||(re&1?$=ee[te]:(oe?(oe--,$=j):($=v(z),$===256?(oe=x(4)+2,$=j):j=$),ee[te]=$>>4));let I=$&3,Z=ne[te];$>>=2,I===1?Y=Z:I===2?Y=ae:I===3&&(Y+=v(b),Y>=y&&(Y-=y)),ae=Z,ne[te]=Y;let F;if(K)K--,F=g;else if(F=v(k),F===g+H){let N=v(A);K=(N===63?x(7):N)+2,F=g}if(F>=g){let N=F-g;F=W[N],N&&(W[N]=W[N>>1],W[N>>1]=F)}else W[q++]=F,q===H&&(q=H>>1);D[le++]=_[Y],D[le++]=p[F]}}P.push({data:new Uint8Array(D.buffer),width:C,height:R})}return{width:a,height:i,levels:P,srgb:t[r+13]===1&&t[r+14]===2}}var ki=class{#e=null;#t="";#o=[];#n=typeof Worker>"u";#r(t){return this.#n?new Promise(n=>n(zd(t))):(this.#e||(this.#t=URL.createObjectURL(new Blob([`const etcOf=${zd.toString()};onmessage=({data})=>{try{const p=etcOf(data);postMessage(p,p.levels.map((l)=>l.data.buffer))}catch(e){postMessage({wrong:e.message})}}`],{type:"text/javascript"})),this.#e=new Worker(this.#t),this.#e.onmessage=({data:n})=>{let[o,r]=this.#o.shift();n.wrong?r(new Error(n.wrong)):o(n)},this.#e.onerror=n=>{for(let[,o]of this.#o.splice(0))o(new Error(n.message||"the pictures' worker stopped"))}),new Promise((n,o)=>{this.#o.push([n,o]),this.#e.postMessage(t,[t])}))}async _createTexture(t){let{width:n,height:o,levels:r,srgb:s}=await this.#r(t),a=new lf(r,n,o,j1,jr);return a.minFilter=r.length>1?$r:lo,a.magFilter=lo,a.generateMipmaps=!1,a.needsUpdate=!0,a.colorSpace=s?Vo:K1,a}load(t,n,o,r){fetch(t).then(s=>{if(!s.ok)throw new Error(t+" "+s.status);return s.arrayBuffer()}).then(s=>this._createTexture(s)).then(s=>n?.(s)).catch(s=>r?.(s))}dispose(){this.#e?.terminate(),this.#t&&URL.revokeObjectURL(this.#t),this.#e=null,this.#t="";for(let[,t]of this.#o.splice(0))t(new Error("let go"))}};var Qn=.02,ua=9.8,Td=new X(.84,.24,.485).normalize(),I3=`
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
  }`,G3=`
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
  }`,Ad=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Rd=11,U3=`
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
    float a = (id + .85 * h1(id)) * 6.2831853 / ${Rd.toFixed(1)}, big = h1(id + 20.), V = sqrt(19.6 * uH * mix(.22, 1.15, big * big)), lean = mix(.20, .52, h1(id + 40.)), T = .05 + .07 * h1(id + 60.), late = (1. - v) * min(uS, T), s = uS - late, k = 1. - .72 * late / T;
    vO = vec3(cos(a), 0., sin(a)); float out_ = lean * (.35 + 1.15 * v * v); vec3 go = (vO * out_ + vec3(-vO.z, 0., vO.x) * (h1(id + 80.) - .5) * .5 * v + vec3(0., 1., 0.)) * V * k; p = vO * uR1 * .8 + go * s - vec3(0., 4.9 * s * s, 0.);
    vec4 w = modelViewMatrix * vec4(p, 1.); vec3 run = mat3(modelViewMatrix) * (go - vec3(0., 9.8 * s, 0.) + vO * .001); vec2 n = normalize(vec2(run.y, -run.x) + 1e-5);
    float wide = (.016 + .020 * big) * mix(1., .16, pow(v, .55)) * (1. - .5 * smoothstep(.08, .40, uS)) * (1. + 1.3 * smoothstep(.84, .93, v)) * (1. - smoothstep(.93, 1., v)) * smoothstep(0., .03, uS), least = .8 * uPx * -w.z; vPix = min(1., wide / least); w.xy += n * position.x * max(wide, least);
    vC = vec4(position.x, v, id, p.y); gl_Position = projectionMatrix * w;
  }`,V3=`
  uniform float uS, uSeed; uniform vec3 uSun;
  varying vec4 vC; varying vec3 vO; varying float vPix;
  ${Ad}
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
  }`;function $3(){let e=[],t=[],n=(r,s,a)=>{let i=e.length/3;for(let m=0;m<=s;m++)for(let f=0;f<=r;f++)e.push(f/r*2-1,m/s,a);for(let m=0;m<s;m++)for(let f=0;f<r;f++){let h=i+m*(r+1)+f;t.push(h,h+1,h+r+1,h+1,h+r+2,h+r+1)}};n(40,2,-1);for(let r=0;r<Rd;r++)n(2,14,r);let o=new We;return o.setAttribute("position",new Oe(e,3)),o.setIndex(t),o}var j3=`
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
  }`,K3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.20,.38,.48), vec3(.92,.84,.66), step(-.05, vQ.y + .5 * vQ.x)), a);
    #include <colorspace_fragment>
  }`,X3=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Y3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Z3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Ad}
  void main() {

    float r = length(vQ), g = atan(vQ.y, vQ.x), px = fwidth(r) + 1e-4, a = 0., n = 0.;
    for (int i = 0; i < 2; i++) {
      float k = float(i), go = clamp(uAge * (1. + .25 * k) - .10 * k, 0., 1.), way = mix(.16, .90 - .30 * k, sqrt(go)) + .030 * sin(g * 3. + uSeed * 30. + k) + .016 * sin(g * 7. - uSeed * 19.);
      n = vn3(vec3(cos(g + k) * 1.1, sin(g + k) * 1.1, uSeed * 40. + k * 9.)); float on = n - mix(.30, .56, go) - .17 * k, thick = .042 * mix(.34, 1., abs(dot(normalize(cameraPosition.xz - vW.xz), vQ / max(r, .01)))) * smoothstep(0., .30, on) * (1. - .45 * go) * (.35 + 1.3 * vn3(vec3(cos(g) * 2.4, sin(g) * 2.4 + k * 5., uSeed * 7.)));
      a = max(a, (1. - smoothstep(thick - px, thick + px, abs(r - way))) * smoothstep(0., .03, on) * step(.001, go) * (1. - .35 * k)); }
    a *= uOpacity * (1. - smoothstep(.55, 1., uAge)) * smoothstep(0., .04, uAge);
    if (a < .02) discard;
    gl_FragColor = vec4(vec3(.80, .79, .70), a * .50);
    #include <colorspace_fragment>
  }`;function Ld({scene:e,camera:t,rand:n=Math.random}){let o=(F,N)=>F+(N-F)*n(),r=0,s=[0,1,2].map(()=>{let F={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:Td},uSea:{value:Qn},uWet:{value:1}},N=new ke(new We,new at({uniforms:F,vertexShader:I3,fragmentShader:G3,side:Ue,fog:!1}));return N.visible=!1,N.frustumCulled=!1,e.add(N),{mesh:N,u:F,leap:null}}),a=s[0].mesh,i=!1;function m(F){for(let N of s)N.mesh.geometry=F;i=!0}let f=$3(),h={value:.001},c=Array.from({length:6},()=>{let F={uS:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uSun:{value:Td},uPx:h},N=new ke(f,new at({uniforms:F,vertexShader:U3,fragmentShader:V3,transparent:!0,depthWrite:!1,side:Ue,fog:!1}));return N.visible=!1,N.frustumCulled=!1,e.add(N),{mesh:N,u:F,t0:-1e9,life:1}}),d=new ai(.5,40).rotateX(-Math.PI/2),l=Array.from({length:6},()=>{let F={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new X}},N=new ke(d,new at({uniforms:F,vertexShader:Y3,fragmentShader:Z3,transparent:!0,depthWrite:!1,fog:!1}));return N.visible=!1,N.frustumCulled=!1,N.renderOrder=-1,e.add(N),{mesh:N,u:F,t0:-1e9,life:1,r:.5}}),u=new Lo(1,1),v={value:1},x=Array.from({length:8},()=>{let F={uAge:{value:0},uOpacity:{value:.2},uDay:v},N=new ke(u,new at({uniforms:F,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:X3,transparent:!0,depthWrite:!1,fog:!1}));return N.visible=!1,N.frustumCulled=!1,e.add(N),{mesh:N,u:F,t0:-1e9,life:1.3,p:new X,size:.4}}),E=160,w=new We,y=new Float32Array(E*12),g=[];for(let F=0;F<E;F++){y.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],F*12);let N=F*4;g.push(N,N+1,N+2,N,N+2,N+3)}w.setAttribute("position",new we(y,3)),w.setIndex(g),w.userData.dynamic=!0;let M=new we(new Float32Array(E*12),3),S=new we(new Float32Array(E*12),3),_=new we(new Float32Array(E*4).fill(-1e9),1),p=new we(new Float32Array(E*4),1);w.setAttribute("aP0",M),w.setAttribute("aV0",S),w.setAttribute("aT0",_),w.setAttribute("aSize",p);let z={uT:{value:0},uPx:h,uSea:{value:Qn}},b=new ke(w,new at({uniforms:z,vertexShader:j3,fragmentShader:K3,transparent:!0,depthWrite:!1,side:Ue,fog:!1}));b.frustumCulled=!1,b.visible=!1,e.add(b);let k=0,A=-1;function H(F,N,G,ie=r){let de=k;k=(k+1)%E;for(let pe=de*4;pe<de*4+4;pe++)M.setXYZ(pe,F.x,F.y,F.z),S.setXYZ(pe,N.x,N.y,N.z),_.setX(pe,ie),p.setX(pe,G);M.needsUpdate=S.needsUpdate=_.needsUpdate=p.needsUpdate=!0,A=Math.max(A,ie+1.7)}let P=null,L=0,C=[-1e9,-1e9,-1e9,-1e9];function R(F){P=F}let T=F=>F.reduce((N,G)=>r-G.t0>G.life?G:r-N.t0>r-G.t0?N:G,F[0]),B=new X,D=new X;function W(F,N,G,ie,de=0){let pe=G?1+.6*de:.45,Q=G?.8:.5,se=T(c);se.t0=r,se.life=Q,se.mesh.position.set(F,Qn-.01,N),se.mesh.visible=!0,se.u.uR0.value=G?.08:.04,se.u.uR1.value=G?.15*pe:.08,se.u.uH.value=G?o(.29,.38)*pe:o(.17,.24),se.u.uSeed.value=n();let ue=T(l);ue.t0=r+(G?.13:.07),ue.life=G?3.2:2,ue.r=G?.55*pe:.3,ue.mesh.position.set(F,Qn+.004,N),ue.u.uSeed.value=n(),ue.u.uC.value.set(F,Qn,N);let ve=Math.round(G?o(22,34)*Math.min(pe,1.4):o(8,12)),be=se.u.uR1.value;for(let Se=0;Se<ve;Se++){let Ae=o(0,Math.PI*2),Be=o(55,80)*Math.PI/180,_e=G?o(1.5,3):o(1.1,2.2);B.set(F+Math.cos(Ae)*be*.8,Qn+o(.02,.12),N+Math.sin(Ae)*be*.8),D.set(Math.cos(Ae)*Math.cos(Be)*_e+ie.x*.15,Math.sin(Be)*_e,Math.sin(Ae)*Math.cos(Be)*_e+ie.z*.15),H(B,D,o(.015,.03),r+(G?.06:0)+o(0,.05))}if(G){let Se=T(x);Se.t0=r,Se.life=o(.7,1),Se.size=o(.35,.5)*pe,Se.p.set(F,Qn+o(.1,.2),N),Se.u.uOpacity.value=o(.03,.05)}if(P){let Se=L;L=(L+1)%4,P[Se].set(F,N,0,G?1:.6),C[Se]=r}}let U=new St,q=new St,K=new Ee,$=new X(0,1,0),j=new X(0,0,1),oe=new X,Y=new X,ne=new X;function ee(F,N,G=o(0,Math.PI*2)){let ie=i&&s.find(Ce=>!Ce.leap);if(!ie)return!1;let de=o(.5,.66),pe=o(.4,.75),Q=.55*de,se=pe+Q,ue=Math.sqrt(2*se/ua),ve=2*ue,be=ua*ue,Se=o(1.7,2.6),Ae=Se/ve,Be=(be-Math.sqrt(be*be-2*ua*Q))/ua,_e=n()<.55?o(.6,1):o(0,.3);return ie.leap={t0:r,L:de,dur:ve,vy:be,vh:Ae,dir:new X(Math.cos(G),0,Math.sin(G)),x0:F,z0:N,depth:Q,tOut:Be,tIn:ve-Be,roll:(n()<.5?-1:1)*(.15+.75*_e),slap:_e,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},ie.mesh.scale.setScalar(de),ie.mesh.visible=!0,!0}let re=[];function le(F){if(!i)return!1;let N=r,G=o(0,Math.PI*2),ie=null;for(let de of F){let pe=de===ie;ie=de,pe||(G=o(0,Math.PI*2)),re.push({at:N,x:de.x+(pe?o(-1.6,1.6):0),z:de.z+(pe?o(-1.6,1.6):0),a:G+o(-.5,.5)}),N+=pe?o(.25,1.1):o(.4,2.2)}return!0}function ae(F,N,G){return G.set(F.x0+F.dir.x*F.vh*N,Qn-F.depth+F.vy*N-.5*ua*N*N,F.z0+F.dir.z*F.vh*N)}function te(F,N){let G=F.leap,ie=r-G.t0,de=F.u;if(ie>G.dur+.25){F.leap=null,F.mesh.visible=!1;return}ae(G,ie,F.mesh.position);let pe=Math.max(0,ie-.05);Y.set(G.dir.x*G.vh,G.vy-ua*pe,G.dir.z*G.vh),K.lookAt(Y,oe,$),U.setFromRotationMatrix(K);let Q=Math.min(1,Math.max(0,(ie-G.tOut)/Math.max(G.tIn-G.tOut,.01)));U.multiply(q.setFromAxisAngle(j,G.roll*(Q*Q*(3-2*Q)))),F.mesh.quaternion.copy(U);let se=ie-G.tOut,ue=ie<G.tOut?1:Math.exp(-Math.max(0,se)/.12);G.phase+=N*(ie<G.tOut?8:5)*6.2832,de.uPhase.value=G.phase,de.uAmp.value=.1*ue+.012,de.uFlex.value=G.kick*.5*(.15*I(.55,.95,Q)-.1*Math.exp(-Math.max(0,se)/.1)*(ie>G.tOut?1:0)),se>0&&se<.22&&n()<Math.min(1,N*50)&&(F.mesh.localToWorld(ne.set(0,0,-.42)),H(ne,Y.clone().multiplyScalar(.5).add(D.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),G.crossed===0&&ie>=G.tOut&&(G.crossed=1,ae(G,G.tOut,B),W(B.x,B.z,!1,Y)),G.crossed===1&&ie>=G.tIn&&(G.crossed=2,ae(G,G.tIn,B),W(B.x,B.z,!0,Y,G.slap))}function I(F,N,G){let ie=Math.min(1,Math.max(0,(G-F)/(N-F)));return ie*ie*(3-2*ie)}function Z(F){r+=F;for(let N=re.length-1;N>=0;N--)if(r>=re[N].at){let G=re.splice(N,1)[0];ee(G.x,G.z,G.a)}for(let N of s)N.leap&&te(N,F);for(let N of c){let G=(r-N.t0)/N.life;N.mesh.visible=G>=0&&G<=1,N.mesh.visible&&(N.u.uS.value=r-N.t0)}for(let N of l){let G=(r-N.t0)/N.life;N.mesh.visible=G>=0&&G<=1,N.mesh.visible&&(N.u.uAge.value=G,N.mesh.scale.setScalar(2*N.r*(.45+.55*(1-Math.pow(1-Math.min(1,G*3),2)))))}for(let N of x){let G=(r-N.t0)/N.life;N.mesh.visible=G>=0&&G<=1,N.mesh.visible&&(N.u.uAge.value=G,N.mesh.position.copy(N.p).y+=.12*G*N.life,N.mesh.quaternion.copy(t.quaternion),N.mesh.scale.setScalar(N.size*(.7+.6*G)))}if(b.visible=r<A,z.uT.value=r,b.visible&&(h.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),P)for(let N=0;N<4;N++){let G=r-C[N];G>4.5?P[N].w=0:P[N].z=G}}return{fish:a,fishes:s.map(F=>F.mesh),setBody:m,setRipples:R,setDay(F){v.value=F},start:ee,school:le,update:Z,splash:W,parts:{crowns:c,foams:l,mists:x,drops:b},get active(){return re.length>0||s.some(F=>F.leap)},get ready(){return i}}}var{sin:da,cos:Za,PI:ma,min:gr,max:yr,hypot:Q3,abs:Dd}=Math,Mc=2*ma,J3=(e,t,n)=>e+(t-e)*n,ex=.4,tx=.02,ox=1.15,nx=new Ee;var It=6,pa=7,Hd=[.9,1.02,1.08,1.04,.92,.66],rx=.088,Bd={full:[0,3,1,4,0,2,5,It,It,It,It,It,pa,pa],light:[0,3,1,4,2,It,It,It,pa,pa]},ax=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],sx=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],ix=(e,t)=>{let n=e.length-1,o=gr(n-1e-6,yr(0,t*n)),r=Math.floor(o),s=o-r,a=i=>e[yr(0,gr(n,i))];return[0,1].map(i=>{let m=a(r-1)[i],f=a(r)[i],h=a(r+1)[i],c=a(r+2)[i];return .5*(2*f+(h-m)*s+(2*m-5*f+4*h-c)*s*s+(3*f-m-3*h+c)*s*s*s)})};function cx(e,t,n){let o=ix(t?sx:ax,n),r=(i,m)=>yr(0,1-Dd(n-i)/m),s=yr(0,gr(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=s*(t?.022*Za(n*Mc*11)+(e===2?0:.1*r(.5,.06)):.016*Za(n*Mc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function lx(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,i,m,f,h)=>(a.pos.push(...i),a.nor.push(...m),a.part.push(...f),a.ink.push(...h),a.pos.length/3-1);e.forEach((a,i)=>{let m=i*7%10/10,f=(c,d)=>c.forEach(([l,u,v,x,E],w)=>{let y=c[yr(0,w-1)],g=c[gr(c.length-1,w+1)],M=-(g[1]-y[1])/(Dd(g[0]-y[0])+1e-6);for(let S=0;S<d;S++){let _=S/d*Mc,p=Q3(1,M),z=o(t,[u*Za(_),x+v*da(_),l],[Za(_)/p,da(_)/p,M/p],[i,0,m,a],E);if(w){let b=z-d,k=z-S+(S+1)%d;t.index.push(b,k-d,z,k-d,k,z)}}}),h=(c,d,l)=>c.forEach((u,v)=>{let x=o(t,[u[0]-d,u[1],u[2]],[0,1,0],[i,0,m,a],l);o(t,[u[0]+d,u[1]+d,u[2]],[0,1,0],[i,0,m,a],l),v&&t.index.push(x-2,x-1,x,x-1,x+1,x)});if(a<6){let c=rx*Hd[a],d=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],l=d.map(v=>v*.42),u=Hd[a];f([[-.03,3e-4,3e-4,0,l],[-.0285,.0026,.0024,0,l],[-.024,.0033,.003,0,l],[-.0205,.0024,.0024,0,l],[-.016,.0044,.0044,4e-4,d],[-.008,.0054,.0052,6e-4,d],[-.001,.004,.004,0,d],[.004,.0032,.0031,0,l],[.014,.0036,.0034,-4e-4,l],[.026,.0026,.0025,-.0012,l],[.035,4e-4,4e-4,-.002,l]].map(([v,x,E,w,y])=>[v*u,x*u,E*u,w*u,y]),8);for(let v of[-1,1]){h([[v*.0014,.002,-.0275],[v*.007,.006,-.0385],[v*.012,.0085,-.048]].map(x=>x.map(E=>E*u)),42e-5*u,[.1,.075,.055]),h([[v*.0118,.0084,-.0476],[v*.013,.009,-.05]].map(x=>x.map(E=>E*u)),.0011*u,[.16,.1,.05]);for(let x of[-.016,-.009,-.003])h([[v*.003,-.003,x],[v*.009,-.004,x-.003],[v*.012,-.013,x-.001]].map(E=>E.map(w=>w*u)),4e-4*u,[.08,.06,.045])}for(let v of[-1,1])for(let x of[1,0]){let w=[.34,.72,1],y=x?5e-4:-.0085,g=o(t,[v*.0028*u,.0016,y*u],[0,1,0],[i,v*(1+x),0,a],[0,0,0]),M=w.map(S=>Array.from({length:27},(_,p)=>{let[z,b]=cx(a,x,p/26).map(A=>A*S),k=.055*da(gr(1,z)*ma)+(x?0:.01);return o(t,[v*(.0028*u+z*c),.0016+k*c,y*u-b*c],[-v*.16*Za(gr(1,z)*ma),1,0],[i,v*(1+x),S,a],[z,b,p/26])}));for(let S=0;S<26;S++){t.index.push(g,M[0][S],M[0][S+1]);for(let _ of[0,1])t.index.push(M[_][S],M[_+1][S],M[_][S+1],M[_][S+1],M[_+1][S],M[_+1][S+1])}}}else if(a===It){let c=[.016,.014,.013],d=[.62,.37,.03],l=[.72,.68,.58];f([[-.018,3e-4,3e-4,-.001,c],[-.0172,.0034,.0032,-.001,c],[-.0135,.0043,.0042,-6e-4,c],[-.0112,.004,.004,0,d],[-.0085,.0068,.0066,8e-4,d],[-.0062,.0077,.0075,.001,c],[-.001,.0076,.0074,8e-4,c],[.0015,.0066,.0064,4e-4,d],[.004,.008,.0076,2e-4,d],[.0058,.0085,.0081,0,c],[.011,.0084,.0079,-8e-4,c],[.0128,.0078,.0074,-.0012,l],[.0168,.0052,.005,-.0024,l],[.019,4e-4,4e-4,-.0032,l]],10);for(let u of[-1,1]){h([[u*.0012,.0016,-.0168],[u*.0036,.0052,-.0205],[u*.0052,.0034,-.0238]],45e-5,c),[-.008,-.004,.001].forEach((v,x)=>h([[u*.0045,-.004,v],[u*.0085,-.0075,v+.001+.002*x],[u*.0075,-.0125,v+.003+.003*x]],x===2?.0013:7e-4,x===2?[.42,.22,.02]:c));for(let v of[0,1])r(i,u,v,v?.0125:.0185,v?.0052:.0068,[u*.0052,.0062,v?-.001:-.004],a,.28)}}else{let c=[.1,.3,.06],d=[.02,.2,.52],l=[.012,.022,.03],u=[.03,.16,.12],v=[[-.033,4e-4,4e-4,0,u],[-.032,.0048,.0036,0,u],[-.0285,.0062,.0046,0,u],[-.025,.005,.004,0,u],[-.0238,.0022,.0022,0,l],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,l]];for(let x=0;x<=18;x++){let E=x/18;v.push([E*.078,J3(.0032,.0021,E**.6)*(1+.22*yr(0,E-.8)*5),.0024,-.0016*da(E*ma*.9)-.004*E*E,x%2?d:x%4?[.016,.11,.3]:l])}v.push([.08,3e-4,3e-4,-.004,l]),f(v,8);for(let x of[-1,1]){h([[x*.001,-.004,.078],[x*.0026,-.0042,.0865]],9e-4,l);for(let E of[0,1])r(i,x,E,.064,E?.0185:.015,[x*.003,.0062,E?-.005:-.015],a,E?-.1:.1)}}});function r(a,i,m,f,h,c,d,l){let u=d===It?7:12,v=-1;for(let x=0;x<=u;x++){let E=x/u,w=h*(d===It?da(ma*(.08+.88*E))**.7:gr(1,.22+3.2*E)**.7*(1-yr(0,(E-.72)/.28)**2.2)**.5*(m?1-.25*E:.78+.22*E)),y=-l*f*E,g=[.38,-.62].map(M=>o(n,[c[0]+i*E*f,c[1]+.04*f*da(E*ma),c[2]+y-M*w],[0,1,0],[a,i*(1+m),E,d],[E*f,M*w,M>0?0:1]));v>=0&&n.index.push(v,v+1,g[0],v+1,g[1],g[0]),v=g[0]}}let s=a=>{let i=new We;for(let[m,f,h]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])i.setAttribute(m,new Oe(h,f));return i.setIndex(a.index),i.boundingSphere=new un(new X,1e4),i};return{solid:s(t),clear:s(n)}}var fx=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Cd=`const vec3 SUN = vec3(.840, .242, .485);

vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN), lit = max(smoothstep(-.02, .13, d), .74 * thin * smoothstep(.02, .20, -d)); return mix(vec3(.47, .52, .70), vec3(1.25, 1.12, .91), lit) * (.93 + .07 * n.y); }`,ux=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,dx=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Cd}
${ux}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),mx=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Cd}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Pd({scene:e,phone:t=!1}){let n=t?Bd.light:Bd.full,o=n.length,r=Array.from({length:o},()=>new ft),s=Array.from({length:o},()=>new ft),a={value:0},i={value:1},{solid:m,clear:f}=lx(n),h={flyAt:{value:r},flyHow:{value:s},flyClock:a,flyAll:i},c=(M,S,_)=>{let p=new ke(M,new at({uniforms:h,vertexShader:fx(o),fragmentShader:S,side:Ue,fog:!1,..._}));return p.frustumCulled=!1,p.visible=!1,p.matrixAutoUpdate=!1,e.add(p),p},d=c(m,dx,{}),l=c(f,mx,{transparent:!0,depthWrite:!1});d.name="insects",l.name="insect_wings",l.renderOrder=3;let u=M=>n.flatMap((S,_)=>(M==="butterfly"?S<6:S===M)?[_]:[]);function v(M,S,_,p,z,b,k,A,H=1){r[M].set(S,_,p,z),s[M].set(b,k,A,H)}let x=new Ee,E=new Pt,w=new un,y=M=>(w.radius=ex,w.center.set(M.x,M.y,M.z),E.intersectsSphere(w)?!0:(w.center.y=2*tx-M.y,E.intersectsSphere(w)));function g(M){let S=!1,_=!1;if(i.value>0){M.updateWorldMatrix(!0,!1);let p=x.copy(M.projectionMatrix).elements;for(let z of[0,5,8,9])p[z]/=ox;E.setFromProjectionMatrix(x.multiply(nx.copy(M.matrixWorld).invert()));for(let z=0;z<o&&!(S&&_);z++)s[z].w>0&&!(S&&n[z]<It)&&y(r[z])&&(S=!0,_||=n[z]>=It)}d.visible=S,l.visible=_}return{mesh:d,wings:l,roll:n,of:u,pose:v,at:r,how:s,clock:a,all:i,held:!1,away:M=>{s[M].w=0},look:g,show(){let M=i.value>0;d.visible=M&&s.some(S=>S.w>0),l.visible=M&&n.some((S,_)=>S>=It&&s[_].w>0)}}}var{sin:uo,cos:Jn,PI:_c,min:px,max:hx,abs:zc,hypot:Wd,sqrt:Od}=Math,ha=2*_c,vx=(e,t,n)=>e+(t-e)*n,Ti=[36,52],Ko=.02,kc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],xx=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],gx=(e,t)=>{let n=e-Ye.centre[0],o=t-Ye.centre[1];return zc(n*Ye.axis[0]+o*Ye.axis[1])<5.5&&zc(o*Ye.axis[0]-n*Ye.axis[1])<2.4},Nd=[-.72,-.17];function Fd(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of kc){let s=[];for(let a=0;a<9e3&&s.length<r.pads;a++){let i=n()*ha,m=r.r*Od(n()),f=r.at[0]+Jn(i)*m*1.25,h=r.at[1]+uo(i)*m,c=n()*ha,d=n(),l=e(f,h);if(l==null||l<Nd[0]||l>Nd[1]||xx.some(([v,x,E])=>Wd(f-v,h-x)<E)||gx(f,h))continue;let u=.085+.085*d**1.3;s.some(v=>Wd(v[0]-f,v[2]-h)<.98*(v[3]+u))||s.push([f,l,h,u,c,d])}o.push(...s)}return{pads:o}}function qd(e,{level:t,time:n},o=!1){let r=Fd(e).pads,s=[],a=[],i=[],m=[],f=o?16:22,h=(v,x,E)=>(s.push(...v),a.push(x[0],x[1]),i.push(...E),s.length/3-1);for(let[v,,x,E,w,y]of r){let g=y>.82?.02:.004,M=[0,.5,.86,1],S=s.length/3;M.forEach((_,p)=>{for(let z=0;z<=f;z++){let b=w+.2+(ha-.4)*z/f,k=1+.03*uo(b*5+y*30)+.02*uo(b*9),A=E*_*(p?k:0),H=p?1:0;h([v+Jn(b)*A*H,Ko+.007+g*_**4*(1+.5*uo(b*3+y*9))+.0025*_*_*uo(b*4+y*20),x+uo(b)*A*H],[v,x],[y*.9,(b-w)/ha,_])}});for(let _=0;_<M.length-1;_++)for(let p=0;p<f;p++){let z=S+_*(f+1)+p;_&&m.push(z,z+1,z+f+1),m.push(z+1,z+f+2,z+f+1)}}let c=r.filter((v,x)=>x%4===1&&v[5]<.8);c.forEach(([v,,x,E,w,y],g)=>{let M=w+3,S=v+Jn(M)*E*1.05,_=x+uo(M)*E*1.05,p=.07+.02*(y*7.3%1),z=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([k,A,H,P,L],C)=>{for(let R=0;R<k;R++){let T=w+(R+C*.37)/k*ha,B=p*A,D=vx(1.35,H,z),W=Jn(T),U=uo(T),q=s.length/3;for(let K=0;K<=3;K++)for(let $=-1;$<=1;$++){let j=K/3,oe=P/.024*.3*p*uo(_c*px(1,.12+j*.8))**.8*(K===3?.1:1)*$,Y=B*uo(D)*j+B*.22*j*j-B*.16*(1-zc($))*uo(_c*j);h([S+W*(B*Jn(D)*j+.006)-U*oe,Ko+.012+.004*C+Y,_+U*(B*Jn(D)*j+.006)+W*oe],[v,x],[L+y*.9,$,j])}for(let K=0;K<3;K++)for(let $=0;$<2;$++){let j=q+K*3+$;m.push(j,j+1,j+3,j+1,j+4,j+3)}}}),z===1)for(let k=0;k<14;k++){let A=k*2.4,H=.004+.016*Od(k/14),P=Jn(A),L=uo(A),C=Ko+.03+.014*(1-k/20),R=s.length/3;h([S+P*H*.5-L*.002,Ko+.018,_+L*H*.5+P*.002],[v,x],[3,0,0]),h([S+P*H*.5+L*.002,Ko+.018,_+L*H*.5-P*.002],[v,x],[3,0,0]),h([S+P*H*1.3,C,_+L*H*1.3],[v,x],[3,0,1]),m.push(R,R+1,R+2)}});let d=new We;d.setAttribute("position",new Oe(s,3)),d.setAttribute("floats",new Oe(a,2)),d.setAttribute("made",new Oe(i,3)),d.setIndex(m),d.computeVertexNormals();{let v=d.attributes.normal;for(let x=0;x<v.count;x++)v.getY(x)<0&&v.setXYZ(x,-v.getX(x),-v.getY(x),-v.getZ(x))}let l=new ut({side:Ue});l.name="water_lilies",l.customProgramCacheKey=()=>"water-lilies",l.onBeforeCompile=v=>{Object.assign(v.uniforms,{lilyLevel:t,lilyTime:n}),v.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+v.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Ko.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Ko-.05).toFixed(3)}, floats.y), smoothstep(${Ti[0].toFixed(1)}, ${Ti[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),v.fragmentShader=`varying vec3 vLily;
`+v.fragmentShader.replace("#include <color_fragment>",yx)};let u=new ke(d,l);return u.name="water_lilies",u.userData.pads=r.length,u.userData.flowers=c.length,d.computeBoundingSphere(),u}var Ec={toward:[-.866,-.5],run:1.02};function Id(e,{level:t},n=!1){let o=n?9:14,r=[],s=[],a=[];for(let[h,,c,d,l]of Fd(e).pads){let u=hx(.03,Ko-e(h,c)),v=u*Ec.run;for(let[x,E,w,y,g,M]of[[-.012,-.008,1.02,1.2,0,.34],[Ec.toward[0]*v,Ec.toward[1]*v,.84,1.1+.35*u,u/1.33,.52*Math.exp(-u*.9)]]){let S=r.length/3,_=h+x,p=c+E,z=(b,k,A)=>{r.push(_+Jn(k)*d*b,Ko+.0035,p+uo(k)*d*b),s.push(g,A)};z(0,0,M);for(let[b,k]of[[w*.82,M],[w*y,0]])for(let A=0;A<o;A++)z(b,l+A/o*ha,k);for(let b=0;b<o;b++){let k=S+1+b,A=S+1+(b+1)%o;a.push(S,A,k,k,A,k+o,A,A+o,k+o)}}}let i=new We;i.setAttribute("position",new Oe(r,3)),i.setAttribute("shade",new Oe(s,2)),i.setIndex(a),i.computeBoundingSphere();let m=new at({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ue,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Ko.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ti[0]*.7).toFixed(1)}, ${Ti[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),f=new ke(i,m);return f.name="lily_shade",f.renderOrder=2,f}var yx=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;function Tc(e,t,n,o,r){let s=t*n-e*o,a=e*n+t*o-r,i=.5+.5*Math.sin(.4*a+1.35*Math.sin(.19*s+.6*Math.sin(.05*a))+.8*Math.sin(.083*s-.021*r+1.7));return i*i*(1.5-.5*i)}function Ac(e,t,n,o,r,s){let a=Tc(t,n,o,r,s*1.7),i=.5+1.15*a,m=.95*a-.12,f=i*Math.sin(m),h=i*Math.cos(m),c=e[0],d=e[1];return e[0]=c*h-d*f,e[1]=c*f+d*h,e}var Qa=.02,va={c:new X(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Gd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var At=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function wx(e,t={},{side:n=Ue,blending:o=N1}={}){return new at({uniforms:{uColor:{value:new Ne},uColor2:{value:new Ne},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Ud({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:s=null,seed:a=Math.random()*1e9|0}){let i=Gd(a),m=(O,V)=>O+(V-O)*i(),f=0,h=new X,c=new X;function d(O,V,J=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let fe=Math.atan2(h.x,h.z)+(i()-.5)*J,me=m(O,V);return new X(t.position.x+Math.sin(fe)*me,0,t.position.z+Math.cos(fe)*me)}let l=Pd({scene:e,phone:r}),u=l.of("butterfly").map(O=>({id:O,ph:i()*10,pos:new X,vel:new X,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1,beat:i()*6.28,pace:[26,21,23,21,25,31][l.roll[O]],lift:0,nod:0,bank:0,up:0,glide:0,calm:m(1,4),kick:0,next:0,sink:0})),v={x:0,z:0,c:0};function x(O,V){let J=s?.();return v.c=J?Tc(O,V,J.x,J.y,J.z):0,v.x=J?J.x*(.08+.42*v.c):0,v.z=J?J.y*(.08+.42*v.c):0,v}function E(O,V,J){let fe=l.roll[O.id],me=fe===1||fe>1&&fe<5;O.calm-=V,me&&O.calm<0&&J<.6&&(O.glide=m(.3,.8),O.calm=m(1.6,5)+O.glide),O.glide=Math.max(0,O.glide-V),O.glide||(O.beat+=V*O.pace*(.82+.45*J+.1*Math.sin(f*1.3+O.ph)));let Me=Math.sin(O.beat+.55*Math.sin(O.beat)),He=O.glide>0,Ve=He?.34+.05*Math.sin(f*9+O.ph)+.1*v.c:.6+.7*Me;return O.open+=(Ve-O.open)*(He?Math.min(1,V*14):Math.min(1,V*60)),O.sink+=((He?1:0)-O.sink)*Math.min(1,V*5),O.lift=He?0:-.013*Math.sin(O.beat+.55*Math.sin(O.beat)-.5),O.nod=He?-.05:.09*Math.cos(O.beat),Me}let w=[],y={x0:-14,x1:38,z0:-20,z1:18},g=()=>!1;function M(O,V,J){for(let fe=0;fe<30;fe++){let me=O?new X(O.x+m(-J,J),0,O.z+m(-J,J)):new X(m(y.x0,y.x1),0,m(y.z0,y.z1));if(!(O&&Math.hypot(me.x-O.x,me.z-O.z)<V)&&n(me.x,me.z)>.25&&!g(me.x,me.z))return me}return null}let S=!1,_=!1,p=m(15,35);function z(O){let V=u[0],J=O?new X(O.x,0,O.z):M(d(5,8,.3),0,1.5);return J?(V.pos.set(J.x,n(J.x,J.z)+V.h,J.z),V.goal=M(J,1,3),_=!0,!0):!1}let b=(O,V)=>(O[0]-V[0])**2+(O[1]-V[1])**2+(O[2]-V[2])**2;function k(O,V){let J=w.filter(fe=>fe[3]>1&&!u.some(me=>me!==O&&me.perch&&b(me.perch,fe)<.06));return J.length?(O.perch=V||J[Math.floor(i()*J.length)],O.sat=0,O.stay=m(9,26),!0):!1}let A=[0,1,0],H={lean:0,pitch:0};function P([O,V,J],fe){let me=Math.cos(fe),Me=Math.sin(fe);return H.lean=-Math.asin(Math.max(-1,Math.min(1,me*O-Me*J))),H.pitch=Math.atan2(Me*O+me*J,V),H}function L(O,V,J,fe){let me=O.perch,Me=me[4]?.n||A,He=me[0]+.013*Me[0],Ve=me[1]+.013*Me[1],lt=me[2]+.013*Me[2],kt=c.set(He-O.pos.x,0,lt-O.pos.z),dt=kt.length(),xt=0,co=0,Ro=0;if(x(O.pos.x,O.pos.z),O.sat){O.sat+=V,O.pos.lerp(c.set(He,Ve,lt),Math.min(1,V*5)),Ro=1,O.sat>O.shift&&(O.turn=O.yaw+m(-1.1,1.1),O.shift=O.sat+m(2.5,7)),C(O,O.turn??O.yaw,V*1.6);let $t=.16+1.3*At(-.1,.75,Math.sin(J*.55)+.35*Math.sin(J*1.9))*(1-.75*At(.55,.95,v.c));O.open+=($t-O.open)*Math.min(1,V*3.2),(O.sat>O.stay||t.position.distanceToSquared(O.pos)<.12)&&(O.perch=null,O.rest=0,O.goal=M(O.pos,2,6)||M()||O.goal,O.vel.set(0,0,.6),O.lift=O.nod=0,O.beat=1.2,O.up=.9)}else{let $t=Math.min(1.1,.22+dt*.9),qa=Math.atan2(kt.z,kt.x)+Math.min(1,dt)*(.8*Math.sin(J*.9)+.5*Math.sin(J*2.3));O.vel.lerp(c.set(Math.cos(qa)*$t,0,Math.sin(qa)*$t),Math.min(1,V*4)),dt<.25?(O.pos.x+=(He-O.pos.x)*Math.min(1,V*3.5),O.pos.z+=(lt-O.pos.z)*Math.min(1,V*3.5)):(O.pos.addScaledVector(O.vel,V),O.pos.x+=.5*v.x*V,O.pos.z+=.5*v.z*V);let Qs=Ve+Math.min(.7,dt*.6)+.06*Math.sin(J*3.1)*Math.min(1,dt);O.pos.y+=(Qs-O.pos.y)*Math.min(1,V*3),O.vel.lengthSq()>1e-4&&dt>.12&&C(O,Math.atan2(-O.vel.x,-O.vel.z),V*7),O.glide=0,O.calm=Math.max(O.calm,.5),E(O,V,.5);let mr=Math.min(1,dt*6);xt=O.lift*mr,co=O.nod*mr+.22*(1-mr),Ro=1-At(.02,.25,dt+Math.abs(Ve-O.pos.y)),dt<.02&&Math.abs(Ve-O.pos.y)<.02&&(O.sat=.001,O.turn=O.yaw,O.shift=m(2,5))}let fn=At(.12,0,Math.hypot(He-O.pos.x,lt-O.pos.z)+Math.abs(Ve-O.pos.y)),dr=P(Me,O.yaw);l.sit?.(O.id,O.perch&&me[4]?.root?me[4]:null,Ro),l.pose(O.id,O.pos.x,O.pos.y+xt,O.pos.z,O.yaw,fn*dr.lean+.03*Math.sin(J*1.3),fn*dr.pitch+(1-fn)*(.1+co),O.open,fe)}let C=(O,V,J)=>{O.yaw+=Math.atan2(Math.sin(V-O.yaw),Math.cos(V-O.yaw))*Math.min(1,J)},R=l.of(It).map(O=>({id:O,from:null,to:null,t0:0,fly:1,hold:1,ph:i()*9,yaw:0}));function T(O){let V=O.to||w[Math.floor(i()*w.length)],J=null;for(let fe=0;fe<14;fe++){let me=w[Math.floor(i()*w.length)],Me=b(me,V);Me>.004&&!R.some(He=>He.to===me)&&(!J||Me<b(J,V)&&i()<.85)&&(J=me)}O.from=V,O.to=J||V,O.t0=f,O.fly=.7+Math.sqrt(b(O.from,O.to))/.85,O.hold=m(1.2,5)}function B(O){if(!w.length||o&&!D){for(let V of R)l.away(V.id);return}for(let V of R){let J=V.to&&f-V.t0>V.fly&&(t.position.x-V.to[0])**2+(t.position.y-V.to[1])**2+(t.position.z-V.to[2])**2<.16;(!V.to||J||f-V.t0>V.fly+V.hold)&&T(V);let fe=V.from,me=V.to,Me=Math.min(1,(f-V.t0)/V.fly),He=At(0,.86,Me),Ve=At(0,.22,Me)*(1-At(.8,1,Me)),lt=f*1.7+V.ph,kt=me[0]-fe[0],dt=me[2]-fe[2],xt=Me>=1,co=Math.max(0,f-V.t0-V.fly),Ro=fe[4]?.n||A,fn=me[4]?.n||A;!xt&&Me>.04&&Me<.8&&kt*kt+dt*dt>1e-4&&C(V,Math.atan2(-kt,-dt)+.35*Math.sin(lt*2.1),O*7);let dr=xt?1.1*Math.sin(co*.9+V.ph)*At(0,1.2,co):0,$t=xt?1:At(.86,1,Me),qa=P(xt||$t?fn:Ro,V.yaw+dr),Qs=xt?1:Math.max($t,1-At(0,.1,Me)),mr=[0,1,2].map(sc=>Ro[sc]+(fn[sc]-Ro[sc])*He),ac=.0115+.1*Ve;x(V.to[0],V.to[2]);let D1=Ve*.05,S3=fe[0]+kt*He+mr[0]*ac+D1*Math.sin(lt*3.1)+Ve*.1*v.x*v.c,M3=fe[1]+(me[1]-fe[1])*He+mr[1]*ac+Ve*(.03+.035*Math.sin(lt*2.3)),E3=fe[2]+dt*He+mr[2]*ac+D1*Math.cos(lt*2.7)+Ve*.1*v.z*v.c,C1=Me<.5?fe:me;l.sit?.(V.id,C1[4]?.root?C1[4]:null,Me<.5?1-At(0,.22,Me):At(.75,1,Me)),l.pose(V.id,S3,M3,E3,V.yaw+dr,Qs*qa.lean+Ve*.16*Math.sin(lt*3.1+.8),Qs*qa.pitch+(xt?.2+.1*Math.sin(co*5.2)*At(-.2,.5,Math.sin(co*1.3)):-.12*Ve),xt?At(.22,0,co):1)}}let D=!1,W=new X;function U(O){if(S||(S=!0,u.forEach(V=>{let J=M();J&&(V.pos.set(J.x,n(J.x,J.z)+.85,J.z),V.goal=M(J,2,8))})),o&&!_){u.forEach(V=>l.away(V.id));return}if(!o&&f>=p){let V=u[Math.floor(i()*u.length)],J=M(d(4,9,.5),0,1.5);J&&(V.goal=J),p=f+m(30,70)}u.forEach((V,J)=>{if(!V.goal)return;let fe=f+V.ph,me=V.perch,Me=!o||V===u[0]||V.stay>1e5?1:0;if(me){L(V,O,fe,Me);return}x(V.pos.x,V.pos.z),l.sit?.(V.id,null);let He=c.set(V.goal.x-V.pos.x,0,V.goal.z-V.pos.z),Ve=He.length();if(Ve<.6&&(V.rest+=O,V.rest>m(.5,3))){if(w.length&&i()<.3&&k(V))return;V.goal=i()<.75?M(V.pos,2,7)||V.goal:M()||V.goal,V.rest=0}(V.next-=O)<0&&(V.next=m(.25,1.3),V.kick=m(-1,1),V.up=m(-.1,.28));let lt=Math.atan2(He.z,He.x)+.8*Math.sin(fe*.9)+.5*Math.sin(fe*2.3+J)+V.kick,kt=(Ve<.6?.35:1.1)*(.75+.35*Math.sin(fe*3.1));if(V.vel.lerp(W.set(Math.cos(lt)*kt+v.x,0,Math.sin(lt)*kt+v.z),Math.min(1,O*3.6)),g(V.pos.x,V.pos.z)){let $t=M();$t&&(V.pos.set($t.x,n($t.x,$t.z)+V.h,$t.z),V.goal=M($t,2,8)||$t)}else g(V.pos.x+V.vel.x*O,V.pos.z+V.vel.z*O)?(V.vel.multiplyScalar(-.6),V.goal=M(V.pos,2,7)||M()||V.goal):V.pos.addScaledVector(V.vel,O);g(V.goal.x,V.goal.z)&&(V.goal=M(V.pos,2,7)||M()||V.goal);let dt=n(V.pos.x,V.pos.z);!(dt>.1)&&V.goal&&(V.goal=M(V.pos,0,4)||M());let co=Math.max(dt,.02)+V.h+.26*Math.sin(fe*.8+J)+(V.up||0)-.22*V.sink,Ro=co-V.pos.y;E(V,O,At(-.15,.45,Ro)),V.pos.y+=Ro*Math.min(1,O*(V.glide?1.6:3.4));let fn=V.yaw;V.vel.lengthSq()>.001&&C(V,Math.atan2(-(V.vel.x-v.x),-(V.vel.z-v.z)),O*9);let dr=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(V.yaw-fn),Math.cos(V.yaw-fn))/Math.max(O,.004)*.16));V.bank=(V.bank||0)+(dr-(V.bank||0))*Math.min(1,O*7),l.pose(V.id,V.pos.x,V.pos.y+V.lift,V.pos.z,V.yaw,V.bank+.06*Math.sin(fe*1.7),.12+V.nod+.25*Math.max(-.4,Math.min(.6,Ro)),V.open,Me)})}let q=l.of(pa).map(O=>({id:O,pos:new X,yaw:0,from:new X,to:new X,t0:0,hold:0})),K=null,$=m(8,18);function j(){t.getWorldDirection(h);let O=kc.filter(({at:[V,J]})=>{let fe=V-t.position.x,me=J-t.position.z,Me=Math.hypot(fe,me);return Me>2&&Me<24&&(fe*h.x+me*h.z)/Me>.3});if(O.length){let{at:[V,J]}=O[Math.floor(i()*O.length)];return new X(V,Qa,J)}for(let V=0;V<24;V++){let J=d(3,16,1.1),fe=n(J.x,J.z);if(fe>-.25&&fe<.18)return J.y=Math.max(fe,Qa),J}return null}function oe(O){let V=O||j();if(!V)return!1;let J=i()<.6?1:2;return K={t0:f,dur:m(26,48),c:V,n:J},q.forEach((fe,me)=>{let Me=m(0,6.283);fe.to.set(V.x+m(-1,1),V.y+m(.9,1.4),V.z+m(-1,1)),fe.from.set(fe.to.x+7*Math.cos(Me),fe.to.y+1.2,fe.to.z+7*Math.sin(Me)),fe.t0=f,fe.dur=1.3,fe.hold=m(.6,2),fe.pos.copy(fe.from),fe.yaw=Math.atan2(fe.from.x-fe.to.x,fe.from.z-fe.to.z),fe.look=0,me>=J&&l.away(fe.id)}),!0}let Y=0;function ne(){let O=Math.min(.1,Math.max(0,f-Y));if(Y=f,!K){!o&&f>=$&&!oe()&&($=f+10);return}let V=f-K.t0;if(V>K.dur){K=null,q.forEach(J=>l.away(J.id)),$=f+m(14,40);return}q.forEach((J,fe)=>{if(fe>=K.n)return;let me=(f-J.t0)/J.dur;if(me>=1&&f-J.t0>J.dur+J.hold){J.from.copy(J.pos);let xt=K.c;J.to.set(xt.x+m(-2.2,2.2),0,xt.z+m(-2.2,2.2)),J.to.y=Math.max(n(J.to.x,J.to.z),Qa)+m(.85,1.5),V>K.dur-2&&(J.to.y+=6),J.t0=f,J.dur=.24+.1*J.to.distanceTo(J.from),J.hold=i()<.3?m(.12,.4):m(.7,2.6),J.look=m(-1.1,1.1)}let Me=1-Math.pow(1-Math.min(1,me),2.4),He=At(1,1.6,me);J.pos.lerpVectors(J.from,J.to,Me),x(J.pos.x,J.pos.z);let Ve=f*(1.3+.23*fe)+fe*2.1;J.pos.x+=He*(.1*v.x+.05*Math.sin(Ve)),J.pos.z+=He*(.1*v.z+.05*Math.sin(Ve*.81+1)),J.pos.y+=He*(.035*Math.sin(Ve*1.37)+.008*Math.sin(f*11+fe));let lt=J.to.x-J.from.x,kt=J.to.z-J.from.z;if(lt*lt+kt*kt>1e-6){let xt=Math.atan2(-lt,-kt)+(me>1.35?J.look:0);J.yaw+=Math.atan2(Math.sin(xt-J.yaw),Math.cos(xt-J.yaw))*(1-Math.exp(-O*(me>1?5:14)))}let dt=me>0&&me<1.2?Math.sin(me/1.2*6.283):0;l.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.12*Math.sin(f*2.1+fe)*He,-.3*dt,1,Math.max(0,Math.min(1,V/.25,(K.dur-V)/.8)))})}let ee=Ld({scene:e,camera:t,rand:i}),re=m(4,7),le=new Pt,ae=new Ee,te=new X(10,Qa+.4,0),I=(O,V)=>{let J=n(O,V);return J===0||J<-.2},Z=[0,1,2,3,4,5,6,7].map(O=>[7*Math.cos(O*Math.PI/4),7*Math.sin(O*Math.PI/4)]),F=[10.75,15.08],N=O=>I(O.x,O.z)&&Math.hypot(O.x-F[0],O.z-F[1])>20&&Z.every(([V,J])=>n(O.x+V,O.z+J)<.05),G=O=>[0,1,2,3,4,5,6,7].some(V=>{let J=V*Math.PI/4;return[11,16,21].some(fe=>n(O.x+Math.cos(J)*fe,O.z+Math.sin(J)*fe)>.05)});function ie(){for(let O=0;O<80;O++){let V=new X(m(-40,62),Qa+.4,m(-38,48)),J=V.distanceTo(t.position);if(le.containsPoint(V)&&J>8&&J<te.distanceTo(t.position)+4&&N(V)&&G(V))return V}for(let O=0;O<24;O++){let V=d(12,40,.8);if(N(V))return V}return null}function de(O){t.updateMatrixWorld(),ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),le.setFromProjectionMatrix(ae);let V=O||ie();if(!V)return!1;let J=i()<.35?1:i()<.55?2:3,fe=[V];for(let me=1;me<J;me++)fe.push(i()<.45?fe[me-1]:ie()||fe[me-1]);return ee.school(fe)}let pe=!1;function Q(O){if(pe=O,O)for(let V of[...ee.fishes,...Object.values(ee.parts).flat().map(J=>J.mesh)])V&&(V.visible=!1)}function se(O){pe||(ee.update(O),!ee.active&&!o&&f>=re&&(re=f+(de()?m(12,22):2)))}let ue=`
    vec2 q = (p - .5) * 2.; float saw = abs(fract(q.y * 7. + abs(q.x) * 1.5) - .5), rib = q.x - .10 * sin(q.y * 2.2), lit = step(0., rib);
    float d = abs(rib) / (.60 * (1. - q.y * q.y) * (1. - .25 * q.y) + .07 * saw + .001), stem = step(q.y, -.80) * (1. - smoothstep(.03, .03 + 2. * aa, abs(rib)));
    o.a = max((1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(-.90, q.y), stem);
    float fine = 1. - smoothstep(.02, .10, aa), vein = max(1. - smoothstep(.02, .06, abs(rib)), .5 * (1. - smoothstep(.03, .10, abs(fract(q.y * 3.5 - abs(rib) * 1.6) - .5)))) * fine;
    float dry = step(1.15, d + .55 * sin(q.y * 9. + rib * 5.) * .5 + .4 * q.y);
    o.rgb = uColor * mix(vec3(.62, .66, .74), vec3(1.22, 1.16, .98), lit); o.rgb = mix(o.rgb, o.rgb * vec3(1.25, .72, .45), .8 * dry); o.rgb = mix(o.rgb, uColor * 1.5, .55 * vein);`,ve=Array.from({length:5},()=>{let O=wx(ue),V=new ke(new Lo(.13,.21),O);return V.visible=!1,e.add(V),{l:V,m:O,st:null}}),be=m(60,180);function Se(O){let V=ve.find(Me=>!Me.st);if(!V)return;let J=m(0,Math.PI*2),fe=va.r*Math.sqrt(i()),me=O||new X(va.c.x+Math.cos(J)*fe,m(va.y0,va.y1),va.c.z+Math.sin(J)*fe);V.st={t0:f,p0:me.clone(),fall:m(.55,.85),sway:m(.25,.5),per:m(1.3,2.2),ph:m(0,6),a:m(0,6.283),turn:m(-1.1,1.1),tilt:m(.7,1.15),drift:new ze(m(-.1,.12),m(-.12,.12)),gone:new ze,landed:-1,lie:new St},V.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),V.l.visible=!0,V.l.position.copy(me)}let Ae=0,Be=new X,_e=new X(0,1,0),Ce=new St,pt=new St().setFromAxisAngle(new X(1,0,0),-Math.PI/2);function rt(){let O=Math.min(.1,Math.max(0,f-Ae));Ae=f,!o&&f>=be&&(t.position.distanceTo(va.c)<70&&Se(),be=f+m(120,300)),ve.forEach(V=>{let J=V.st;if(!J)return;let fe=f-J.t0;if(J.landed<0){let me=J.p0.y-J.fall*fe;x(V.l.position.x,V.l.position.z),J.gone.x+=(J.drift.x+1.5*v.x)*O,J.gone.y+=(J.drift.y+1.5*v.z)*O;let Me=fe*6.283/J.per+J.ph,He=Math.sin(Me),Ve=At(0,.8,fe),lt=Math.cos(J.a+.25*fe*J.turn),kt=Math.sin(J.a+.25*fe*J.turn),dt=J.p0.x+J.gone.x+J.sway*Ve*He*lt,xt=J.p0.z+J.gone.y+J.sway*Ve*He*kt,co=n(dt,xt)+.03;me+=.45*J.sway*Ve*He*He,V.l.position.set(dt,Math.max(me,co),xt),V.l.quaternion.setFromAxisAngle(Be.set(-kt,0,lt),J.tilt*Ve*(He+.18*Math.sin(Me*2.7))).multiply(Ce.setFromAxisAngle(_e,J.ph+J.turn*fe+.5*He)).multiply(pt),me<=co&&(J.landed=f,J.lie.setFromAxisAngle(Be,m(-.25,.25)).multiply(Ce).multiply(pt))}else{let me=(f-J.landed)/6;V.l.quaternion.slerp(J.lie,1-Math.exp(-O*9)),V.m.uniforms.uAlpha.value=1-At(.5,1,me),me>1&&(V.st=null,V.l.visible=!1,V.m.uniforms.uAlpha.value=1)}})}let Je=null,io=null,Ot=null,Ft=!1,Ao=!1,cn=!1,ln=m(6,12),In={get flying(){return Ft},get gulls(){return Je},day(O){Je?.day(O)},lit(O){In.by=O,Je?.lit(O)},by:null},ur=()=>{io||=to(()=>import("./island-gulls-WLWH6JLT.js"),"the gulls").then(({createIslandGulls:O})=>{Je=O({scene:e,camera:t,phone:r,rand:i,...Ot}),Je.lit(In.by)}).catch(O=>console.warn("the gulls did not load; none fly",O))};function Gn(){if(!(!Ot||o&&!cn)){if(!Je){(Ao||f>ln-4)&&ur();return}!Ft&&Je.ready&&(Ao||f>=ln)&&(Ao=!1,Ft=!0,Je.start(f)),!Je.update(f)&&Ft&&(Ft=!1,ln=f+m(25,50))}}for(let O of[l.mesh,l.wings])O.userData.soon=!0;function Un(O){ee.setRipples(O)}let Uo=null,Ks=!1;function Ur(){let O=t.position,V=(!o||Ks)&&!pe&&O.x>6&&O.x<39&&O.y<9&&Math.abs(O.z)<18;if(!Uo&&V){let J=Gd(361),fe=[];for(let Me=0;Me<(r?44:92);Me++){let He=12+17*J(),Ve=15*J()-8,lt=n(He,Ve);lt>.2&&fe.push(He,lt+.33,Ve)}if(!fe.length)return;let me=new We;me.setAttribute("position",new Oe(fe,3)),me.computeBoundingSphere(),me.boundingSphere.radius+=2.5,Uo=new cf(me,new at({uniforms:{seconds:{value:f},gust:{value:new X(.92,.39,0)}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; uniform vec3 gust; varying float light;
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
          }`})),Uo.name="meadow_seeds",e.add(Uo)}if(Uo){Uo.visible=V;let J=Uo.material.uniforms,fe=s?.();J.seconds.value=f,fe&&J.gust.value.copy(fe)}}function Fa(O){l.held||(l.clock.value=f%512,U(O),B(O),ne(),l.show())}function Xs(O){o||(f+=O),Ur(),Fa(O),se(o?0:O),rt(),Gn()}function Ys(O,V){O==="seeds"?(Ks=!0,Ur()):O==="butterflies"?z(V&&new X(...V)):O==="bees"?D=!0:O==="settle"?u.forEach((J,fe)=>{let me=w.filter(Me=>Me[3]>1).at((fe*5+3)%11);me&&(_=!0,J.goal=new X(me[0],me[1],me[2]),J.pos.set(me[0],me[1]+.012,me[2]),J.yaw=fe*2.1,k(J,me),J.sat=.001,J.stay=1e6,J.pos.y=me[1])}):O==="dragonflies"?oe(V&&new X(...V)):O==="fish"?de(V&&new X(...V)):O==="leaf"?Se(V&&new X(...V)):O==="flock"?(Ao=cn=!0,Gn()):O==="gull"&&(cn=!0,ur(),Je?.visit.now(f))}function Zs(O){f+=O,Ur(),Fa(O),se(O),rt(),Gn()}return{update:Xs,show:Ys,step:Zs,setRipples:Un,setQuiet:Q,overPost(O){Ot=O},setKeepOut(O){g=O},setPerches(O){w=O},insects:l,get t(){return f},leap:ee,parts:{flies:u,darters:q,bees:R,fish:ee.fish,leaves:ve,flock:In}}}var Vd=`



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
`;function Ai(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function bx(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),i=Math.min(o.N-2,Math.floor(s)),m=r-a,f=s-i,h=o.h[i*o.N+a],c=o.h[i*o.N+a+1],d=o.h[(i+1)*o.N+a],l=o.h[(i+1)*o.N+a+1];return(h+(c-h)*m)*(1-f)+(d+(l-d)*m)*f}function $d(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,a]of Object.entries(n.offsets)){let i=e.getObjectByName(s);if(!i)throw Error("Missing grounded landmark: "+s);let m=new t.Vector3(0,a,0);if(i.parent){let f=i.parent.matrixWorld.clone().invert();m.applyMatrix3(new t.Matrix3().setFromMatrix4(f))}i.position.add(m)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let a=s.material.name==="WEB_island_mat",i=s.matrixWorld.clone().invert(),m=s.geometry.attributes.position;for(let f=0;f<m.count;f++){if(r.fromBufferAttribute(m,f).applyMatrix4(s.matrixWorld),a)r.y=Ai(r.y,n);else{let h=bx(r.x,r.z,n);r.y+=Ai(h,n)-h}r.applyMatrix4(i),m.setXYZ(f,r.x,r.y,r.z)}m.needsUpdate=!0,a&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}var Rc={full:-.095,phone:-.14},jd=`

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  return clamp(mix(.115*(p.x-30.2)+.115*(p.y-9.9),.24*(p.x-32.7)+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.70,.50);
}

float crownLit(vec3 p,float side,float clump,float r,float fine){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=textureLod(uGardenBrush,vec2(dot(xy,vec2(.86,-.51))*.060,dot(xy,vec2(.51,.86))*.33),0.);
  float lit=.74*clump+.30*side+crownWhole(p)-.14+1.02*(stroke.r-.5)+.05*(r-.5);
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
`,Kd=`
vec3 crownTone(vec3 belly,float lit){

  vec3 c=mix(belly*mix(vec3(.50,.66,.95),vec3(1.),smoothstep(-.80,-.45,lit)),vec3(.086,.106,.026),smoothstep(-.36,-.22,lit));
  c=mix(c,vec3(.268,.290,.044),smoothstep(-.02,.12,lit));
  return mix(c,vec3(.455,.440,.060),smoothstep(.30,.56,lit));
}
`;var Ja=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},es={from:.1,leaves:.78,light:.7,first:.18};var jw=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),Xd=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,Yd=Xd+`
float leafUnder(vec3 at){
  float steep=smoothstep(${Ja(es.from)},${Ja(es.leaves)},normalize(at-cameraPosition).y)*inUnder();
  return 1.-.24*steep*(1.-smoothstep(7.5,8.9,at.y));
}
`,Zd=`float crownThrough(float thin,float shell,float clump,float sky,float stroke,float r2){ return clamp(.50*thin+.34*shell+.26*clump+.14*sky+.80*(stroke-.5)+.07*(r2-.5)-.02,0.,1.); }
`,Qd=Xd+`
vec3 crownUnder(vec3 col,float value,float up,float through_,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${Ja(es.from)},${Ja(es.light)},up)*in_;
  vec3 lit=mix(vec3(.020,.036,.010),vec3(.078,.122,.024),smoothstep(.16,.28,through_)); lit=mix(lit,vec3(.262,.318,.046),smoothstep(.46,.60,through_))*(.90+.20*r1);
  col=mix(col,max(col,lit),mix(${Ja(es.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.285,.360,.052)*(.86+.28*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var Jd=`varying vec4 vLeafShade, vLeafThrough, vLeafOwn, vLeafLie;
`,Sx=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6]; uniform vec3 uCanopyRight; uniform vec3 uCanopyDepth;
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
`,Mx=(e,t)=>`{
  vec3 at=_leaf_pivot, turned=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), key=normalize(sunDir+vec3(0.,.6,0.)), way=normalize(at-cameraPosition);
  float seed=_leaf_seed, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), away=distance(at,cameraPosition), near=1.-smoothstep(14.,56.,away), against=smoothstep(.30,.88,dot(way,sunDir));

  float both=treeRow(4).w, step_=floor((both+2.)*.25), clump=both-4.*step_, sky=step_/127.5-1.;

  float side=dot(normalize(at-vec3(uTreeC.x,uTreeBase+.72*uTreeH,uTreeC.y)),normalize(sunDir+vec3(0.,.8,0.)));
  float shell=1.,fine=0.,back=0.,skin=0.,skyFace=smoothstep(-.57,.63,turned.y); vec4 paint=textureLod(uGardenBrush,vec2(at.x+.48*at.z,at.y-.31*at.z)*.24,1.);
  if(near>0.||against>0.) shell=pow(canopyTransmission(at,sunDir),.7);
  if(near>0.) {
    float facing=clamp(dot(turned,key)*.5+.5,0.,1.);
    fine=near*(.30*(facing-.5)+.24*(shell-.5)+.12*(skyFace-.5)+.10*(paint.r-.5)+.07*(r1-.5)+.13*smoothstep(.20,.62,way.y)+(${e.toFixed(3)}));
    back=near*smoothstep(.02,.50,dot(turned,way)); skin=canopySkin(at)*skyFace*skyFace*(.3+1.4*r1);
  }
  vLeafShade=vec4(crownBelly(at,side,clump,sky,r2),crownLit(at,side,clump,r2,fine));
  float thin=way.y>-.2||against>0.?crownThin(at,way):0.;
  vLeafThrough=vec4(near>0.&&way.y>-.2?crownThrough(thin,shell,clump,sky,paint.r,r2):0.,way.y,clamp(smoothstep(-.10,1.02,thin)+.42*(paint.r-.5)+.30*(r2-.5)+.36*clump,0.,1.),against);
  vLeafOwn=vec4(uv.x*2.-1.,uv.y,seed,treeGust(at,0.));
  vLeafLie=vec4(back,near,skin,1.);
${t?`  if(away<80.) vLeafLie.w=pointShadeFast(vShCoord.xyz/vShCoord.w);      // (past it the painting has it)
`:""}}
`,Ex=e=>`{
  float across=vLeafOwn.x, along=vLeafOwn.y, seed=vLeafOwn.z, near=vLeafLie.y, r1=fract(seed*13.37), r2=fract(seed*47.11+.31), r3=fract(seed*91.7+.13), px=max(fwidth(along),.0005), lit=vLeafShade.w;

  ${e?"float sunny=vLeafLie.w;":"float sunny=1.; if(near>0.) sunny=meadowShadowFast();"}
  lit-=near*.30*(1.-smoothstep(.28,.62,sunny));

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

    col+=near*(1.-smoothstep(.30,.75,value))*vLeafLie.z*(.4+1.2*pale)*vec3(.004,.010,.008);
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
`;function em(e,{volume:t,sun:n,live:o,points:r,read:s,asked:a}){Object.assign(e.uniforms,{uOilSun:n,uOilLive:o,uCanopyC:t.centers,uCanopyR:t.radii,uCanopyRight:t.right,uCanopyDepth:t.depth}),e.vertexShader=(r?`#define SHADE_AT_POINTS
`:"")+`uniform vec3 uOilSun; uniform float uOilLive; uniform sampler2D uGardenBrush;
`+Jd+Sx+jd+Yd+Zd+(r?a:"")+e.vertexShader.replace("1.06 * uLeafScale *",()=>"1.06 * uLeafScale * leafUnder(_leaf_pivot) *").replace("#include <project_vertex>",()=>Mx(r?Rc.phone:Rc.full,r)+`
#include <project_vertex>`),e.fragmentShader=(r?"":s)+Jd+Kd+Qd+e.fragmentShader.replace("#include <opaque_fragment>",()=>Ex(r)+`
#include <opaque_fragment>`)}var Xt=512,_x={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},zx=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],tm=e=>e-Xt*Math.round(e/Xt);function kx(e,t){let{ground:n,tones:o,knots:r,cracks:s,worn:a=0,bare:i}=_x[t],m=756,f=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,h=(l,u)=>l+(u-l)*f(),c=(l,u)=>{let v=u;for(let[x,E,w]of r){let y=tm(l-x)/(w*3.4),g=tm(u-E);v+=Math.sign(g||1)*w*1.05*Math.exp(-y*y)*Math.exp(-Math.abs(g)/(w*1.7))}return v},d=(l,u,v)=>{for(let x of[-Xt,0,Xt])for(let E of[-Xt,0,Xt])if(!(l.every(([w,y])=>w+x<-20||y+E<-20)||l.every(([w])=>w+x>Xt+20)||l.every(([,w])=>w+E>Xt+20))){e.beginPath(),l.forEach(([w,y],g)=>e.lineTo(w+x,y+E-u(g)/2));for(let w=l.length-1;w>=0;w--)e.lineTo(l[w][0]+x,l[w][1]+E+u(w)/2*v);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,Xt,Xt);for(let[l,u,v,x,E,w]of zx)for(let y=0;y<l;y++){let g=f()*Xt,M=f()*Xt,S=h(u,v),_=h(x,E),p=(f()-.5)*5,z=9;e.fillStyle=`rgba(${o[Math.floor(f()*o.length)]},${(w*h(.55,1)).toFixed(2)})`,d(Array.from({length:z+1},(b,k)=>{let A=g+(k/z-.5)*S;return[A,c(A,M+p*(k/z-.5))]}),b=>_*Math.sin(Math.PI*(.06+.88*b/z))**.6,1)}for(let l=0;l<a;l++){let u=f()*Xt,v=f()*Xt,x=h(40,120),E=h(3,14);for(let w=0;w<26;w++){let y=f()+f()-1,g=f()+f()-1,M=h(10,62)*(1-.5*Math.abs(g)),S=h(.5,1.7),_=u+y*x,p=v+g*E;e.fillStyle=`rgba(${i[Math.floor(f()*i.length)]},${h(.35,.8).toFixed(2)})`,d(Array.from({length:6},(z,b)=>[_+(b/5-.5)*M,p+(f()-.5)*.7]),z=>S*Math.sin(Math.PI*(.08+.84*z/5)),1)}}for(let[l,u,v]of r)for(let x=5;x>0;x--)e.fillStyle=x>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(l+x*.4,u,v*x*.22,v*x*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[l,u,v]of s){let x=0,E=26,w=Array.from({length:E+1},(g,M)=>{let S=l+(M/E-.5)*v;return f()<.34&&(x+=(f()-.5)*3.4),[S,c(S,u+x+(M/E-.5)*9)]}),y=w.map((g,M)=>Math.max(.35,Math.sin(Math.PI*M/E)*h(.8,2.5)));d(w,g=>y[g],1)}}var Lc={};function om(e){if(Lc[e])return Lc[e];let t=document.createElement("canvas");t.width=t.height=Xt,kx(t.getContext("2d"),e);let n=Lc[e]=new ff(t);return n.name="painted "+e,n.wrapS=n.wrapT=G1,n.colorSpace=Vo,n}var Hc={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Bc=new Map,Dc=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Hc);function nm(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Hc))return null;let r=Hc[t],{rows:s,ids:a}=o,i=(m,f)=>s[a.getX(m)*20+r+f];return{count:a.count,getX:m=>i(m,0),getY:m=>i(m,1),getZ:m=>i(m,2)}}function rm(e,t,n){if(Bc.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),s=new Float32Array(1024*r*4);s.set(n);let a=new $n(s,1024,r,Kr,V1);a.magFilter=a.minFilter=Vr,a.needsUpdate=!0,Bc.set(t,{rows:n,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Cc=e=>e.userData.treeRows?Bc.get(e.userData.treeTable).uniforms:null;var Rt=[29.507,1.114,-3.097],am=6.75,Pc=[.96,.94,.87],Wc=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},Tx=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function sm(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([c,d])=>new Uint8Array(t,4+n+c,d),s={count:o.count,levels:[]};Tx.forEach(([c,d,,l],u)=>{let v=new Uint8Array(o.count*l);e.decodeVertexBuffer(v,o.count,l,r(o.streams[u])),s[c]=new d(v.buffer)});for(let c of o.levels){let d=new Uint8Array(c[2]*2);e.decodeIndexBuffer(d,c[2],2,r(c)),s.levels.push({index:new Uint16Array(d.buffer),error:c[3]})}let[a,i]=o.box,m=s.position,f=new Float32Array(o.count*3),h=new Float32Array(o.count);for(let c=0;c<o.count;c++){for(let d=0;d<3;d++)f[c*3+d]=a[d]+m[c*4+d]/65535*i[d];h[c]=m[c*4+3]/65535}return{...s,position:f,sky:h}}function im(e,t,n){let o=new We,r=new Float32Array(t.count*2),s=new Uint8Array(t.count*4);for(let h=0;h<t.count;h++){let[c,d,l]=[t.position[h*3],t.position[h*3+1],t.position[h*3+2]],u=.095*(d-1.1)+.85*Math.max(0,d-5);r[h*2]=.62*(c-u)-.74*(l-.12*Math.max(0,d-5)),r[h*2+1]=.16*d;for(let v=0;v<3;v++)s[h*4+v]=Math.min(255,Math.round(Pc[v]*Wc(d)*(.42+.62*t.sky[h])*255));s[h*4+3]=255}o.setAttribute("position",new we(t.position,3)),o.setAttribute("normal",new we(t.normal,4,!0)),o.setAttribute("uv",new we(r,2)),o.setAttribute("color",new we(s,4,!0)),o.setAttribute("_tree_id",new we(new Float32Array(t.count),1));let[a,i,m]=t.levels.map(h=>new we(h.index,1));o.setIndex(n?i:a),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let f=new ke(o,e.material);return f.name="The foot of the tree",f.customDepthMaterial=e.customDepthMaterial,f.castShadow=f.receiveShadow=!0,Object.assign(f.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?i:a,far:m,on:"near"}}),f}var Nc=[0,2,3,0,3,4,0,4,1,0,6,5,0,7,6,0,1,7],Ax=[0,3,4,0,4,1,0,7,6,0,1,7],Rx=[0,3,1,0,1,6],Lx=.72,xa=[Nc,Ax,Rx],bn=Nc.length,cm=bn/3;function lm(e,t){let n=0,o=e.length*cm;for(;n<o;){let r=n+o>>1;e[r/cm|0]>t?o=r:n=r+1}return n*3}function fm(e,t,n){let o=e.index.array,r=o.length/bn;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),a=new Float32Array(r);for(let u=0;u<r;u++){let v=u*bn,x=o[v];for(let w=1;w<bn;w++)if(o[v+w]!==x+Nc[w])return null;let E=Math.min(4095,Math.max(0,t(x)*4096|0));s[u]=E<<16|u}s.sort();for(let u=0;u<r;u++)a[u]=t(o[(s[u]&65535)*bn]);let i=lm(a,n),m=i/bn,f=[],h=0,c=Math.ceil(m*Lx),d=u=>u===2?c:m;xa.forEach((u,v)=>{f.push(h),h+=d(v)*u.length});let l=new o.constructor(h);for(let u=0;u<m;u++){let v=o[(s[u]&65535)*bn];xa.forEach((x,E)=>{if(u<d(E))for(let w=0;w<x.length;w++)l[f[E]+u*x.length+w]=v+x[w]})}return e.setIndex(new e.index.constructor(l,1)),{split:i,seeds:a,at:f,lasts:c}}function Oc(e,{split:t,seeds:n,at:o,lasts:r},s,a,i){let m=lm(n,s)/bn,f=i?2:Math.min(2,Math.floor(a)),h=xa[f].length,c=f<2&&m*bn===t?Math.floor(m*(a-f)):0;f===2?e.setDrawRange(o[2],Math.min(m,r)*h):e.setDrawRange(o[f]+c*h,(m-c)*h+(c?Math.min(c,f===1?r:c)*xa[f+1].length:0))}var{sin:wr,cos:Li,min:Hi,max:ga,abs:Gc,hypot:Bi,PI:um,exp:Hx,log:c6,floor:dm,round:ts}=Math,Di=(e,t=0,n=1)=>Hi(n,ga(t,e)),Sn=(e,t,n)=>e+(t-e)*n,Fc=1/2048,qc=[[7,9],[6,8],[6,8]],mm=[.165,.285],Bx=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},os=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ns=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Yt=e=>{let t=Bi(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function hm(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),s=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(s,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let a=new Int16Array(r.buffer),i=new Uint16Array(s.buffer),m=[],f=0;for(let h=0;h<o.chains;h++){let c=[];for(let d=0;d<i[h*4];d++,f++)c.push([a[f*4]*Fc+Rt[0]+1.5,a[f*4+1]*Fc+Rt[1]+9,a[f*4+2]*Fc+Rt[2],.001*Hx(a[f*4+3]/4096)]);m.push({P:c,row:i[h*4+1],leafy:i[h*4+2]>0,hand:i[h*4+2]-1,lobe:i[h*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:m}}var Ri=Yt([.84,.242,.485]);function Dx(e,t,n,o,r){let s=Bx(o*7919+17),a=e.P,i=a.length,m=a[i-1],f=l=>{let u=Hi(l*(i-1),i-1.001),v=dm(u);return[0,1,2].map(x=>Sn(a[v][x],a[v+1][x],u-v))},h=s()<.5?1:-1,c=Yt([(m[0]-t[0])/t[3]**2,(m[1]-t[1])/t[4]**2,(m[2]-t[2])/t[5]**2]),d=Sn(.82,1.18,s());for(let l=0;l<3;l++){let u=l>0,v=qc[l][0]+dm(s()*(qc[l][1]-qc[l][0]+1)),x=u?Sn(.16,.44,s())+.3*(l-1):.3,E=f(x),w=u?E:f(.7),y=u?m:f(1),g=Yt([0,1,2].map(P=>(w[P]-n[P])/n[3])),M=Yt([0,1,2].map(P=>g[P]*.7+c[P]*.7)),S=Yt([0,1,2].map(P=>M[P]+Ri[P]*.22+(P===1?.42:0)+(s()-.5)*.5)),_=Yt([0,1,2].map(P=>y[P]-E[P])),p=[0,1,2].map(P=>_[P]*(u?.35:1)+M[P]*.25+(P===1?-.42:0)+(P===0?.16:0)),b=(P=>{let L=ns(P,S);return Yt(P.map((C,R)=>C-S[R]*L))})(p),k=os(S,b),A=u?Yt(b.map((P,L)=>P*.55+k[L]*h*(l===1?.85:-.85))):b,H=os(S,A);for(let P=0;P<v;P++){let L=P===v-1,C=P/(v-1),R=L?0:P%2?1:-1,T=u?(C-.5)*2.1:R*Sn(1.02,.52,C),B=u?E.map((oe,Y)=>oe+A[Y]*.035*s()):f(Sn(x,1,C)),D=(s()-.5)*.75,W=Li(T+(s()-.5)*.26),U=wr(T+(s()-.5)*.26),q=Yt([0,1,2].map(oe=>A[oe]*W+H[oe]*U+S[oe]*(.04+.1*s())+(oe===1?-.16:0))),K=[0,1,2].map(oe=>S[oe]-H[oe]*(R*.12+D)+(s()-.5)*.22),$=ns(K,q),j=Yt(K.map((oe,Y)=>oe-q[Y]*$));r({at:B,axis:q,normal:j,long:Sn(mm[0],mm[1],s())*d*(L?1.15:1-.16*Gc(C-.45)),wide:Sn(.28,.37,s()),seed:s(),bend:Sn(.15,.6,s()),fold:Sn(.06,.26,s()),out:M,mid:w})}}}var pm=Yt([Ri[0],Ri[1]+.75,Ri[2]]),Cx=(e,t)=>{let n=9;for(let o of t)n=Hi(n,Bi((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return Di((.9-n)/.34)},Px=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(s=>(e[s]-n[s])/n[3]):[0,0,0];return Di(ns(o,pm)*.85+ns(r,pm)*.72,-1,1)},Wx=Yt([-.7,.7,-.1]),Nx=(e,t)=>Di(ns([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),Wx),-1,1),Ox=(e,t)=>ts((t*.5+.5)*255)*4+e,Ic={along:[0,1,.12,.4,.74,.12,.4,.74],across:[0,0,-.62,-1,-.64,.62,1,.64]};function Fx(e,t){let n=[];for(let o of e)if(o.leafy){let r=n[o.hand]||={s:[0,0,0],n:0,tips:[],lobe:t[o.lobe]},s=o.P.at(-1);for(let a=0;a<3;a++)r.s[a]+=s[a];r.n++,r.tips.push(s)}return n.map(o=>{let r=o.s.map(m=>m/o.n),s=o.lobe,a=Yt([0,1,2].map(m=>(r[m]-s[m])/s[m+3]**2)),i=.3;for(let m of o.tips)i=ga(i,Bi(m[0]-r[0],m[1]-r[1],m[2]-r[2]));return[...r.map((m,f)=>m-a[f]*.22*i-(f===1?.06:0)),i+.06]})}function qx({chains:e,lobes:t,rows:n},o=1){let r=[],s=Fx(e,t);e.forEach((v,x)=>{v.leafy&&Dx(v,t[v.lobe],s[v.hand],x,E=>{E.seed<=o&&r.push({...E,row:v.row,lobe:t[v.lobe],hand:s[v.hand]})})});let a=r.length,i=xa[0],m=Ic.along.length,f=new Float32Array(a*m*3),h=new Int8Array(a*m*4),c=new Uint16Array(a*m*2),d=new Uint16Array(a*m),l=new Uint32Array(a*i.length),u=new Float32Array((n.length+a)*20);return n.forEach((v,x)=>u.set(v,x*20)),r.forEach((v,x)=>{let{at:E,axis:w,normal:y,long:g,wide:M,bend:S,fold:_}=v,p=os(w,y),z=n.length+x,b=z*20,k=Cx(v.mid,t);u.set(n[v.row],b),u.set(E,b+12),u.set(w,b+15),u[b+18]=v.seed,u[b+19]=Ox(ga(-1,Px(v.mid,v.lobe,v.hand)-.95*k),ga(-1,Nx(v.mid,v.lobe)-.55*k));for(let A=0;A<m;A++){let H=x*m+A,P=Ic.along[A],L=Ic.across[A],C=S*P,R=Li(C),T=wr(C),B=g*M*Gc(L),D=Math.sign(L);for(let W=0;W<3;W++)f[H*3+W]=E[W]+g*P*(w[W]*R-y[W]*T*.55)+p[W]*D*B*Li(_)+y[W]*B*wr(_),h[H*4+W]=ts(Di((y[W]*R+w[W]*T)*.94-p[W]*D*wr(_),-1,1)*127);c[H*2]=ts((L*.5+.5)*65535),c[H*2+1]=ts(P*65535),d[H]=z}for(let A=0;A<i.length;A++)l[x*i.length+A]=x*m+i[A]}),{n:a,position:f,normal:h,uv:c,id:d,index:l,table:u}}function Ix({chains:e},t=!1){let n=[],o=[],r=[],s=[],a=[],i=[],m=[],f=[],h=0;for(let c of e){let d=c.P[0][3],l=t?d>.1?9:d>.045?6:d>.016?4:3:d>.1?14:d>.045?9:d>.016?6:3,u=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,v=u.length,x=null,E=0;for(let w=0;w<v;w++){let y=u[ga(0,w-1)],g=u[Hi(v-1,w+1)],M=Yt([g[0]-y[0],g[1]-y[1],g[2]-y[2]]);x||(x=Gc(M[1])<.9?[0,1,0]:[1,0,0]);let S=Yt(os(M,x)),_=os(S,M);x=_,w&&(E+=Bi(u[w][0]-u[w-1][0],u[w][1]-u[w-1][1],u[w][2]-u[w-1][2]));for(let p=0;p<=l;p++){let z=p/l*2*um,b=Li(z),k=wr(z),A=u[w][3]*(d>.045?1+.07*wr(3*z+E*1.7)+.05*wr(5*z-E*2.3):1);for(let H=0;H<3;H++){let P=S[H]*b+_[H]*k;n.push(u[w][H]+P*A),o.push(ts(P*127))}o.push(0),r.push(p/l*2*um*ga(.05,d)*.97,E*.16),s.push(c.row),a.push(u[w][3]),i.push(36+b*d,9.6+E*1.05+c.row*1.3,k*d)}if(w)for(let p=0;p<l;p++){let z=h+(w-1)*(l+1)+p,b=z+l+1,k=[z,z+1,b,b,z+1,b+1];m.push(...k),d>.02&&f.push(...k)}}h+=v*(l+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(s),girth:Float32Array.from(a),grain:Float32Array.from(i),near:Uint32Array.from(m),far:Uint32Array.from(f)}}function vm(e,{keep:t,phone:n}){let o=qx(e,t),r=Ix(e,n),s=new We,a=new We,i=(m,f,h,c,d=!1)=>m.setAttribute(f,new we(h,c,d));i(s,"position",r.position,3),i(s,"normal",r.normal,4,!0),i(s,"uv",r.uv,2),i(s,"_tree_id",r.id,1),i(s,"_girth",r.girth,1),i(s,"color",Uint8Array.from({length:r.girth.length*4},(m,f)=>f%4===3?255:Pc[f%4]*255*Wc(r.position[(f>>2)*3+1])),4,!0),i(s,"_grain",r.grain,3),s.setIndex(new we(r.near,1)),i(a,"position",o.position,3),i(a,"normal",o.normal,4,!0),i(a,"uv",o.uv,2,!0),i(a,"_tree_id",o.id,1),a.setIndex(new we(o.index,1));for(let m of[s,a])rm(m,"crown",o.table),m.computeBoundingBox(),m.computeBoundingSphere();return{wood:s,leaf:a,far:new we(r.far,1),box:new Xe(new X(...Rt)).union(s.boundingBox).union(a.boundingBox),leaves:o.n}}var{sin:st,cos:Yo,PI:ss,min:is,max:Wi,abs:Gx,exp:Ni,hypot:Ux}=Math,br=ss*2,Uc=(e,t,n)=>e+(t-e)*n,Pi=(e,t,n)=>{let o=is(1,Wi(0,(n-e)/(t-e)));return o*o*(3-2*o)},Vc=e=>e-br*Math.round(e/br),xm=0,gm=1,Ci=2,rs=8,as=9,$c=10,So=Bo.log.len/2,Vx=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],ya={x:-.21,long:.22,wide:.56},bo={x:-.43,a:.98,r:.044,out:.036},$x=(e,t)=>Ni(-(((e-ya.x)/ya.long)**4)-(t/ya.wide)**4);function Xo(e,t){t=Vc(t);let n=Wi(0,e),o=is(So-e,So+e),r=Wi(0,-Yo(t)),s=$x(e,t),a=Bo.log.r+.01*n+.055*n*n+.026*r*r-.01*Pi(-.35,-.72,e);for(let[m,f,h]of Vx)a+=f*Pi(.2,.76,e)**1.35*Ni(-((Vc(t-m)/h)**2));a+=.011*Yo(t-.8)*(1-2.1*(e/So)**2),a+=(1-s)*(.0048*st(3*t+1.3+e*2.1)+.0036*st(5*t-e*3.4)+.0042*st(11*t+1.8*st(e*5.1+t)+e*2.3)*(.55+.45*st(e*6.3+t*3)))-.0065*s;let i=Ux((e-bo.x)*.9,Vc(t-bo.a)*Bo.log.r)/.1;return a+=.03*Ni(-i*i),a-.009*Pi(.022,0,o)}var jx=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function ym(e,t,n){let o=n?38:8,r=n?64:16;e.id=0,e.net(o,r,(s,a)=>{let i=2*a-1,m=So*(n?Math.sign(i)*(1-(1-Gx(i))**1.25):i),f=ss-s*br;e.put(t(m,f,Xo(m,f)),m,f,xm)});for(let s of[-1,1])e.id=s<0?0:1,e.net(n?3:1,n?64:16,(a,i)=>{let m=a*br*s-ss,f=Xo(s*So,m)*i;e.put(t(s*(So+.003*(1-i*i)),m,f),i,m,gm)});{let s=n?16:6,a=Xo(bo.x,bo.a)-.04,i=new X(...t(bo.x,bo.a,a)),m=new X(...t(bo.x-.03,bo.a-.1,a+.1)).sub(i).normalize(),f=.04+bo.out;e.id=2,e.turned(i.toArray(),m.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[f-.005,bo.r],[f,bo.r-.004]],xm,s,d=>1+.05*st(3*d+1)+.03*st(5*d)),e.id=3;let[h,c]=Kx(m);e.net(n?2:1,s,(d,l)=>{let u=d*br,v=(bo.r-.004)*l*(1+.05*st(3*u+1)+.03*st(5*u)),x=i.clone().addScaledVector(m,f+.002*(1-l)).addScaledVector(h,Yo(u)*v).addScaledVector(c,st(u)*v);e.put(x.toArray(),l,u,gm+.5)})}n&&jx.forEach(([s,a,i,m,f],h)=>{e.id=h;let c=5,d=20,l=x=>1+.13*st(3*x+h*2.1)+.09*st(5*x+h)+.05*st(8*x+h*1.7),u=(x,E)=>{let w=E*l(x),y=Wi(-So+.004,is(So-.004,s+i*w*Yo(x))),g=a+m*w*st(x),M=f*(1-E**2.4)*(.8+.12*st(y*61+h)+.12*st(g*15+y*23))-.004*E**4;return[y,g,M]};e.net(c,d,(x,E)=>{let[w,y,g]=u(-x*br,E);e.put(t(w,y,Xo(w,y)+g),1-E,qt(h*7.7+x*d),Ci)});let v=Math.round(20+200*i);for(let x=0;x<v;x++){let E=(x+.6*qt(x+h*31))/v*br,w=.72+.26*qt(x*3.1+h),[y,g,M]=u(E,w),S=Xo(y,g)+M,_=.013+.014*qt(x*5.3+h*3),p=.0034+.0022*qt(x*9.1),z=new X(...t(y,g,S-.002)),b=new X(...t(y,g,S+.01)).sub(z).normalize(),k=new X(...t(y+.012*Yo(E),g+.05*st(E),S)).sub(z).normalize(),A=b.clone().cross(k).normalize(),H=z.clone().addScaledVector(k,_*.78).addScaledVector(b,_*.55);H.y-=_*.3;let P=e.count;e.put(z.clone().addScaledVector(A,p).toArray(),.3,qt(x),Ci+.5),e.put(z.clone().addScaledVector(A,-p).toArray(),.3,qt(x),Ci+.5),e.put(H.toArray(),.95,qt(x),Ci+.5),e.index.push(P,P+1,P+2)}})}var Kx=e=>{let t=new X(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new X().crossVectors(e,t)]};function wm(e,t,n){for(let r=0;r<7;r++){let s=-.55+2.7*(r/6)+.2*(qt(r)-.5),a=.13+.08*qt(r*3+1),i=.15+.07*qt(r*5+2),m=[Yo(s),st(s)],f=10,h=d=>{let l=t[0]+m[0]*a*d,u=t[1]+m[1]*a*d;return new X(l,n(t[0],t[1])-.01+i*(1.62*d-1.02*d*d),u)};e.id=r;let c=new X(-m[1],0,m[0]);for(let d of[-1,1])for(let l=1;l<=f;l++){let u=.1+.88*l/f,v=h(u),x=h(is(1,u+.085)).sub(v),E=.056*st(ss*is(1,.18+.82*u))**.7+.004,w=e.count,y=v.clone().addScaledVector(c,d*E).addScaledVector(x,.9);y.y-=E*.3;let g=.5+.5*qt(l+r*11);e.put(v.toArray(),u,g*.55,as),e.put(v.clone().add(x).toArray(),u,g*.7,as),e.put(y.toArray(),u,g,as),d<0?e.index.push(w,w+1,w+2):e.index.push(w+1,w,w+2)}}}function bm(e,t,n){t.forEach(([o,r,s,a,i,m],f)=>{for(let h=0;h<m;h++){let c=S=>qt(f*17.3+h*5.9+S),d=o+.05*(c(1)-.5),l=r+.05*(c(2)-.5),u=Math.atan2(a,s)+2.3*(c(3)-.5),v=i*1.3*(.5+.62*c(4)),x=v*(.22+.55*c(5)),E=.0044+.0034*c(6),w=u+1.57+.8*(c(7)-.5),y=n(d,l)-.008,g=e.count,M=(S,_,p,z)=>e.put([d+Yo(u)*x*S+Yo(w)*E*p*z,y+v*_,l+st(u)*x*S+st(w)*E*p*z],_,c(8),$c);e.id=f+h;for(let[S,_,p]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let z of[-1,1])M(S,_,p,z);M(1,1-.12*c(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function Sm(e,t,n){let o=new X(-st(t.rod.az),0,Yo(t.rod.az)),r=n?8:4;t.rests.forEach((s,a)=>{let i=new X(s.f,s.g+s.h,s.r),m=a?[-.055,.035]:[-.02,.03],f=s.h+.1,h=a?1:1.25,c=n?a?9:5:2,d=Array.from({length:c+1},(u,v)=>{let x=v/c,E=1-x,w=st(ss*x)*f*.03;return[i.x+m[0]*E+w*st(x*6+a*2),i.y-.01-f*E,i.z+m[1]*E+w*Yo(x*5+a)]}),l=u=>1+(n?.16*Ni(-(((u-.46)/.05)**2))+.22*Pi(.86,1,u):0);e.id=10+a,e.cord(d,u=>Uc(.0148,.0112,u)*l(u),rs,r);for(let[u,v,x]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let E=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*v],[.03+.012*v*8,v]].map(([g,M])=>{let S=i.clone().addScaledVector(o,u*g*x*h);return S.y+=M,S.toArray()});e.id=12+a*2+(u>0?1:0),e.cord(n?E:[E[0],E[2],E[4]],g=>Uc(.0104,.0064,g),rs,r);let w=new X(...E[4]),y=w.clone().sub(new X(...E[3])).normalize();n&&e.turned(w.toArray(),y.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],rs+.5,r)}if(a&&n){let v=new X(...d[5]);e.id=17,e.cord([v.toArray(),[v.x-.012,v.y+.013,v.z-.016],[v.x-.02,v.y+.03,v.z-.025]],x=>Uc(.0075,.005,x),rs,6),e.turned([v.x-.02,v.y+.03,v.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],rs+.5,6)}})}var Mm=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${ya.x.toFixed(3)})) / ${ya.long.toFixed(3)}, da = a / ${ya.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.) + vec2(0., near * .5 * cwNoise(q * vec2(14., 9.)))); { float hair = cwNoise(q * vec2(7., 420.)); grain = mix(grain, .16 + .34 * cwCut(.40, grain, px, 90.) + .30 * cwCut(.62, grain, px, 90.) - .30 * cwCut(.72, hair, px, 420.), near); rub = mix(rub, cwCut(.45, rub + .5 * (cwNoise(q * vec2(30., 240.)) - .5), px, 60.), near); } vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + mix(.45, .62, near) * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(So-.012).toFixed(3)}, ${So.toFixed(3)}, abs(x));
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
`;var{sin:er,cos:jc,tan:Xx,max:Yc,min:Kc,abs:Xc,hypot:Yx,atan2:Zx}=Math,Qx=(e,t,n)=>{let o=Kc(1,Yc(0,(n-e)/(t-e)));return o*o*(3-2*o)},Gt={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Em=(e,t)=>{let n=0;for(let o of[-.034,0,.034])for(let r of[-.15,0,.15])n=Yc(n,Xo(e+o,t+r)-.1*Xc(o)-.012*Xc(r));return n};function Zc(e,t,n){let o=(n-.5)*2*Gt.half+.03*jc(t*9),r=Xc(o),s=Math.sign(o),a=Gt.from+Gt.wide*t+.012*er(n*5.2+t*3)*(1-.4*t),i=Kc(t,1-t)<.004||Kc(n,1-n)<.004?-.0055:0,m=t*6.2832,f=s>0?1.1:3.4,h=Qx(.75,1.95,r),c=(.0022+.0165*h)*(.62*er(m*3.35+f+.7*er(m*1.3+f))+.38*er(m*6.2+f*2+1.1*n)),d=.0046*er(m*1.6+o*2.1)*er(m*.9-o*1.7+1),l=.0105+.0125*h+c+d+i,u,v;if(r<=Gt.turn){let x=Em(a,o)+l;u=x*er(o),v=x*jc(o)}else{let x=Em(a,s*Gt.turn),E=(r-Gt.turn)*Gt.down;u=s*x*er(Gt.turn)+s*l*(1+.5*h)+s*.05*E*E,v=x*jc(Gt.turn)-E;let w=Zx(u,v),y=Xo(a,w)+.005+Yc(0,l*.5),g=Yx(u,v);g<y&&(u*=y/g,v>0&&(v*=y/g))}return $e(u,v+e.axisY+a*Xx(e.pitch),a)}var{sin:oo,cos:Co}=Math,cs=-.23,_m=11102266,Sr=13933150,Jx=6109732,Mn=14265176,e5=7027234;function zm(e,t,n,o){let r=t.yaw+.27,s=t.f+.012,a=t.r-.095,i=n(s,a),m=(u,v,x)=>{let E=u*Co(r)-x*oo(r),w=u*oo(r)+x*Co(r);return $e(s+E,i+v+E*Math.tan(t.tiltF)+w*Math.tan(t.tiltR),a+w)},f=(u,v)=>{let x=e.mark().vertex;v();for(let E=x;E<e.mark().vertex;E++)o[E]=[-1,u]},h=0;function c(u,v,x,E,w,y,g,{tilt:M=0,coat:S=null,far:_=!0}={}){let p=[],z=[E,w,y],b=z.indexOf(Math.max(E,w,y));S===null&&h++;for(let k of[-.5,.5])for(let A of[-.5,.5])for(let H of[-.5,.5])p.push(m(u+k*E*Co(M)-A*w*oo(M),v+A*w*Co(M)+k*E*oo(M),x+H*y));for(let[k,A,H,P,L]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[k,A,H,P].map(C=>{let R=e.point(p[C],g,L),T=[C&4?.5:-.5,C&2?.5:-.5,C&1?.5:-.5].map((B,D)=>B*z[D]);return o[R]=S===null?[T[b]-20-h*.37%5,T[0]+T[1]+T[2]-T[b]+h*.119]:[-1,S],R}),_)}let d=(u,v)=>[.176-oo(cs)*u+Co(cs)*v,.216+Co(cs)*u+oo(cs)*v],l=(u,v,x,E,w,y,g,M)=>c(...d(u,v),x,w,E,y,g,{tilt:cs,...M});c(0,.012,0,.3,.02,.508,Jx),c(0,.15,0,.284,.01,.49,8015665);for(let u of[-1,1]){for(let v=0;v<2;v++)c(.151*u,.054+v*.1075,0,.02,.1055,.506,[10247989,_m][v]);c(0,.1075,.256*u,.29,.213,.02,10641976),c(.151*u,.2195,0,.027,.011,.536,Sr),c(0,.2195,.2565*u,.276,.011,.024,Sr);for(let v of[-1,1])for(let x=0;x<6;x++){let E=.0205+x*.0352;x%2?c(.1555*v,E,.2565*u,.0125,.0335,.0205,8145963,{far:!1}):c(.151*v,E,.261*u,.0208,.0335,.0125,8868911,{far:!1})}for(let v of[-1,1])f(2,()=>{c(.147*v,.0195,.2675*u,.034,.037,.003,Mn,{coat:2,far:!1}),c(.1625*v,.0195,.252*u,.003,.037,.034,Mn,{coat:2,far:!1})});c(.1625,.196,.165*u,.003,.036,.052,Mn,{coat:2,far:!1}),f(2,()=>e.tube(m(.1665,.2205,.165*u-.028),m(.1665,.2205,.165*u+.028),.0062,.0062,Mn,8))}l(.15,0,0,.262,.014,.492,_m);for(let u of[-1,1]){l(.15,0,.2555*u,.3,.03,.025,Sr);for(let v of[.014,.286])l(v,.0165,.2505*u,.034,.003,.039,Mn,{coat:2,far:!1})}l(.0115,0,0,.023,.03,.488,Sr),l(.2885,0,0,.023,.03,.488,Sr),f(3,()=>e.grid(12,6,(u,v)=>{let x=-u*eo,E=(v-.5)*.172,w=.0105+.03*oo(Math.PI*v)**.55,y=.0062+.003*oo(Math.PI*v)**2,[g,M]=d(.158+1.5*y*Co(x),w+y*oo(x));e.point(m(g,M,E),e5,.92+.22*oo(x))}));for(let u of[-1,1])l(.158,.01,.086*u,.03,.006,.024,Mn,{coat:2,far:!1});c(-.163,.186,0,.004,.046,.04,Mn,{coat:2}),f(2,()=>{e.tube(m(-.166,.176,0),m(-.173,.176,0),.0072,.006,Mn,8)}),l(.3,-.006,0,.026,.004,.034,Mn,{coat:2,far:!1}),c(-.012,.186,.018,.276,.062,.01,Sr),c(-.02,.18,.136,.01,.05,.226,Sr);for(let[u,v,x,E]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let w=e.mark().vertex;e.grid(9,14,(y,g,M,S)=>{let[_,p]=[[1e-4,.156],[.054,.156],[.055,.164],[.047,.1652],[.044,.214],[.047,.2428],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][S],z=-y*eo;e.point(m(u+_*Co(z),p,v+_*oo(z)),S===3||S===4||S===5?x:S===9?3810327:E,.94+.1*Co(z))}),e.tube(m(u+.046,.18,v),m(u+.066,.16,v+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([u,v],x)=>{let E=x===2?.03:.034,w=x===2?1.12:.92,y=[[.004,0,9398850],[.0045,.05,9398850],[.0062,.0525,16181448],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.0992,16181448],[.0238,.0998,v],[.0205,.12,v],[.011,.134,v],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(y.length-1,10,(M,S,_,p)=>{let[z,b,k]=y[p],A=-M*eo;e.point(m(u+w*z*Co(A),.158+.0238*w+w*z*oo(A),E+w*b+.012),k,.96+.06*oo(A))});for(let M=g;M<e.mark().vertex;M++)o[M]=[-1,3]}),l(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([u,v,x,E],w)=>{let y=(g,M,S)=>{let[_,p]=d(v+g,-.0112-M);return m(_,p,u+S)};e.tube(y(-.017,.004,0),y(.016,.006,.002),.0032,.006,x,5,!1);for(let g=0;g<5;g++){let M=-.9+g*.45,S=e.point(y(.01,.004,0),E,.82);e.point(y(.012-.036*Co(M),.013+.005*(g%2),.038*oo(M)),E,1.12),e.point(y(.002,.006,.012*(g<2?-1:1)),E,.95),e.face(S,S+1,S+2,void 0,!1)}})}var t5=`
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
`,et={f:-1.21,r:-.865,halfF:.568,halfR:.824},o5={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},n5=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Qc=.235,Mr=.0135;function Tm(e,t,n,o){let r=Zr({lod:!0}),{sin:s,cos:a,hypot:i,min:m,max:f,exp:h,PI:c}=Math,d=[],l=(te,I,Z,F)=>{let N=r.grid(te,I,Z,F);return d.push([N,te,I]),N},u=(te,I)=>t(e.x+te,e.z+I),{hat:v,mug:x,kettle:E,book:w}=o5,y=(te,I,Z)=>{let F=m(1,f(0,(Z-te)/(I-te)));return F*F*(3-2*F)},g=[n.kit.f+.012,n.kit.r-.095],M=n.kit.yaw+.27,S=(te,I)=>{let Z=0;for(let[de,pe,Q]of[v,x,E,w])Z=f(Z,1-y(Q,Q+.1,i(te-de,I-pe)));let F=te-g[0],N=I-g[1],G=F*a(M)+N*s(M),ie=N*a(M)-F*s(M);return f(Z,1-y(0,.09,i(f(0,Math.abs(G)-.165),f(0,Math.abs(ie)-.27))))},_=(te,I)=>{let Z=1-S(te,I),F=m(et.halfF-Math.abs(te-et.f),et.halfR-Math.abs(I-et.r)),N=.0205+.0022*s(11*te+7*I)+.0016*s(17*I-9*te);for(let[G,ie,de,pe,Q,se]of n5){let ue=de-G,ve=pe-ie,be=i(ue,ve),Se=((te-G)*ue+(I-ie)*ve)/(be*be),Ae=((te-G)*ve-(I-ie)*ue)/be+.018*s(Se*5+G*9);Se>-.15&&Se<1.15&&(N+=Z*Q*h(-Ae*Ae/(se*se*(Ae>0?.6:1.5)))*s(c*m(1,f(0,(Se+.15)/1.3)))**.8)}return u(te,I)+N-.0095*(1-y(0,.055,F))};function p(te,I){let Z=et.f+et.halfF*(2*I-1)+.03*(2*te-1)+.014*s(te*13+I*4),F=et.r+et.halfR*(2*te-1)-.03*(2*I-1)+.012*s(17*I+te*3),N=0,G=(Qc-2*et.halfF*(1-I)-2*et.halfR*(1-te))/Math.SQRT2;if(G>0){let ie=m(c,G/Mr),de=Mr*s(ie)-f(0,G-c*Mr),pe=G-de;N=Mr*(1-a(ie))+.006*y(c*Mr,.11,G),Z-=pe/Math.SQRT2,F-=pe/Math.SQRT2}return $e(Z,_(Z,F)+N,F)}let z=[],b=(te,I)=>{let Z=r.mark().vertex;I();for(let F=Z;F<r.mark().vertex;F++)z[F]=[-1,te]};r.grid(28,40,(te,I)=>{z[r.point(p(te,I),16048049,.97+.03*s(9*te+I*7))]=[te,I]});for(let te of[0,1])for(let I=0;I<49;I++){let Z=(I+.5)/49,F=.026+.007*s(I*17);r.grid(2,1,(N,G)=>{let ie=p(Z+(N-.5)*.0085*(1-.45*G)+.004*s(I*5)*G,te+(2*te-1)*F*G);ie.y-=.007*G,r.point(ie,I%3?14796439:12878945,1-.23*G)})}let k=[0,.012],A=[0,.007];for(let te=1;te<30;te++)k.push(.012+.976*te/30);k.push(.988,1);for(let te=1;te<28;te++)A.push(.007+.986*te/28);A.push(.993,1),r.grid(A.length-1,k.length-1,(te,I,Z,F)=>{let N=Zc(n.log,k[Z],A[F]);z[r.point(N,16777215,1)]=[k[Z]-3,A[F]]});for(let te of[0,1])for(let I=0;I<31;I++){let Z=Zc(n.log,.012+.976*(I+.5)/31,te),F=te?1:-1;r.grid(1,2,(N,G)=>{let ie=Z.clone(),de=N*eo;ie.x+=F*(.003+.006*G*s(I*7))+.0062*(1-.25*G)*a(de),ie.y+=.004-G*(.05+.008*s(I*5)),ie.z+=.0072*(1-.25*G)*s(de)+.008*s(I*3)*G,r.point(ie,I%4?15521448:6263440,1.04-.2*G)})}let[H,P]=v,L=_(H,P),C=(u(H+.18,P)-u(H-.18,P))/.36,R=(u(H,P+.18)-u(H,P-.18))/.36;function T(te,I,Z){let F=I*a(te),N=I*1.065*s(te);return $e(H+F,L+Z+F*C+N*R,P+N)}l(16,40,(te,I,Z,F)=>{let N=eo*te,G=.233*I*(1+.029*s(3*N)+.016*a(5*N)),ie=.01+I*I*(.022+.019*s(2*N+.6)+.017*s(N*3));r.point(T(N,G,ie),F===16?13080658:15779444,(F%2?.92:1)*(.88+.06*s(11*N)+.13*I)*(1-.24*y(.8,.52,I)*y(.44,.52,I))),z[r.mark().vertex-1]=[.233*I-9,1.2*te]});let B=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],D=0;l(B.length-1,36,(te,I,Z,F)=>{let[N,G]=B[F],ie=-eo*te;!Z&&F&&(D+=i(N-B[F-1][0],G-B[F-1][1]));let de=r.point(T(ie,N*(1+.027*s(3*ie)),G+.003*a(2*ie)),F===1||F===2?9913399:15251816,.89+.085*s(ie*19)+.08*a(ie*5)+.1*I);F>2&&(z[de]=[D-8.7,1.2*te])});for(let te of[-1,1])r.grid(7,2,(I,Z)=>{let F=2.53+te*Z*.42;r.point(T(F,.117+.021*(I-.5)+.062*Z,.061-.017*Z+.009*s(5*Z)),11227201,.9+.17*s(Z*4))});let[W,U]=x,q=_(W,U)-.002,K=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];b(1,()=>{l(K.length-1,28,(te,I,Z,F)=>{let[N,G]=K[F],ie=-eo*te;r.point($e(W+N*a(ie),q+G,U+N*s(ie)),F>=11?9061660:F>=5&&F<=8?3431268:16773072,F<9?.96+.08*a(ie)+.04*s(ie):F<11?.7:.78+.16*a(ie))}),l(12,8,(te,I)=>{let Z=I*3.5-.18,F=-te*eo,N=.034+.0075*a(F);r.point($e(W+.0075*1.45*s(F),q+.058+N*a(Z),U+.054+N*s(Z)),16771013,.94+.08*a(F))})}),a5(r,w,_,z),ou(r,n,z),zm(r,n.kit,_,z),b(1,()=>s5(r,l,E[0],_(E[0],E[1])-.002,E[1]));let $=r.finish("Tea on the fishing bank"),j=$.geometry.attributes.normal,oe=new X,Y=new X;for(let[te,I,Z]of d)for(let F=0;F<=I;F++){let N=te+F*(Z+1),G=N+Z;oe.fromBufferAttribute(j,N).add(Y.fromBufferAttribute(j,G)).normalize(),j.setXYZ(N,oe.x,oe.y,oe.z),j.setXYZ(G,oe.x,oe.y,oe.z)}$.position.set(e.x,0,e.z),$.castShadow=!0;let ne=new Float32Array($.geometry.attributes.position.count*2).fill(-1);z.forEach((te,I)=>ne.set(te,2*I)),$.geometry.setAttribute("blanket",new we(ne,2));let ee=$.material;o(ee);let re=ee.onBeforeCompile,le=ee.customProgramCacheKey.bind(ee),ae=(te,I,Z)=>`near_=max(near_,1.-smoothstep(0.,${Z.toFixed(3)},length(vBankAt-vec2(${te[0].toFixed(3)},${te[1].toFixed(3)}))-${I.toFixed(3)}));`;return ee.onBeforeCompile=(te,I)=>{re.call(ee,te,I),te.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+te.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),te.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+t5+r5+te.fragmentShader.replace("#include <color_fragment>",`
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

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*et.halfF).toFixed(3)},${(2*et.halfR).toFixed(3)}); float crease=${Qc.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Mr*1.6*Math.SQRT2).toFixed(4)},${(Mr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(Qc-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${ae(v,.205,.085)} ${ae(x,.05,.05)} ${ae(E,.1,.085)}
        { vec2 q=vBankAt-vec2(${g.map(Z=>Z.toFixed(3)).join(",")}); q=vec2((${a(M).toFixed(4)})*q.x+(${s(M).toFixed(4)})*q.y,(${a(M).toFixed(4)})*q.y-(${s(M).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${w[0].toFixed(3)},${w[1].toFixed(3)}); q=vec2((${a(wa).toFixed(4)})*q.x+(${s(wa).toFixed(4)})*q.y,(${a(wa).toFixed(4)})*q.y-(${s(wa).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},ee.customProgramCacheKey=()=>le()+"-blanket",$}var km=(2*Gt.half-2*Gt.turn)*Gt.down+2*Gt.turn*.262,r5=`

float cut(float edge,float x,float px,float grain){ float w=.022+px*grain; return smoothstep(edge-w,edge+w,x); }

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));

  float near_=1.-smoothstep(.0014,.0045,px); hair*=1.-near_*.4;
  float b_=.52*(cut(-.10,broad+.30*hair,px,90.)+cut(.10,broad+.30*hair,px,90.)-1.)*.62, d_=.30*(cut(.10,dab+.25*hair,px,210.)-.35)*.8;
  vec3 c=base*(1.+mix(.52*broad+.30*dab,b_+d_,near_)+.26*hair); broad=mix(broad,.30*cut(.10,broad+.30*hair,px,90.),near_); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${Gt.wide.toFixed(2)},${km.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${km.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${Gt.wide.toFixed(2)}-m.x);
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
`,wa=.62;function a5(e,[t,n],o,r){let{sin:s,cos:a}=Math,i=a(wa),m=s(wa),f=(d,l,u)=>{let v=t+d*i-u*m,x=n+d*m+u*i;return $e(v,o(t,n)+l,x)},h=(d,l)=>{let u=Math.abs(d);return[.08*d*(1-.03*u),l+.034*(1-u**1.7)-.004*u]},c=e.mark().vertex;e.grid(1,12,(d,l)=>{let[u,v]=h(2*d-1,.01);e.point(f(u,v,(l-.5)*.205),Math.abs(d-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*d-1)))});for(let d of[-1,1])e.grid(1,12,(l,u)=>{let[v,x]=h(d*(2*l-1),.01-.0032*u);e.point(f(v,x,d*.1025),5003312,.85)}),e.grid(1,12,(l,u)=>{let[v,x]=h(.94*d*(2*l-1),.0068-.0062*u);e.point(f(v,Math.max(8e-4,x-.012*u*(1-(2*l-1)**2)),d*.0985),15917757,1-.22*u)}),e.grid(1,1,(l,u)=>{let v=d*(.36+.3*l),[x,E]=h(v,.0106);e.point(f(x,E,d*(u-.5)*.12),14267754,1)});for(let d=c;d<e.mark().vertex;d++)r[d]=[-1,0];e.grid(5,1,(d,l)=>e.point(f(.01+(d-.5)*.007+.02*l*l,.014*(1-l)+.002,.1+.055*l),11026479,1.05-.2*l))}function s5(e,t,n,o,r){let{sin:s,cos:a}=Math,i=15785138,m=3693920,f=7619623,h=[[1e-4,.002,m],[.09,0,m],[.112,.006,m],[.117,.011,m],[.1185,.0125,i],[.133,.04,i],[.139,.074,i],[.139,.107,i],[.1345,.142,i],[.124,.172,i],[.108,.191,i],[.099,.1965,i],[.1025,.2,m],[.1035,.205,m],[.1005,.21,m],[.0985,.2112,i],[.062,.229,i],[.03,.2345,i],[0,.235,i]];t(h.length-1,32,(c,d,l,u)=>{let[v,x,E]=h[u],w=-c*eo;e.point($e(n+v*a(w),o+x,r+v*s(w)),E,.97+.06*a(w)+.03*s(2*w))}),e.tube($e(n,o+.228,r),$e(n,o+.256,r),.015,.019,f),e.blob(n,o+.261,r,.035,.015,.035,f),t(12,12,(c,d)=>{let l=c*eo,u=.052-.032*d+.006*d**12;e.point($e(n-.091-.144*d+.69*u*s(l),o+.073+.13*d-.021*s(eo*d)+.73*u*s(l),r+u*a(l)),d>.95?m:i,.98+.04*s(l))}),e.tube($e(n-.235,o+.203,r),$e(n-.237,o+.205,r),.019,.019,3944484),t(28,8,(c,d)=>{let l=Math.PI*d,u=-eo*c,v=d>.33&&d<.67,x=v?.0155:.0055;e.point($e(n+a(u)*x,o+.15+(.209+x*s(u))*s(l),r+(.132+x*s(u))*a(l)),v?f:m,.95+.12*s(u))});for(let c of[-1,1])e.tube($e(n,o+.15,r+c*.131),$e(n,o+.15,r+c*.143),.0115,.0095,m,8,!1)}var{sin:Mt,cos:Ut,PI:Mo,min:Fi,max:ol,abs:Jc}=Math,Zo=Mo*2,tr=(e,t,n)=>new X(e,t,n),qi=(e,t,n)=>e+(t-e)*n,Oi=3,el=4,i5=5,Am=6,tl=7,nl={r:.24,rim:.375,lid:.05,stakes:28,rows:29},or=e=>{let t=e/nl.rim;return qi(.176,.214,t)+.064*Mt(Mo*Fi(1,t**.8))**.9-.006};function c5(e){let t=[],n=(m,f)=>{let h=0;for(let c=1.2;c<2.2;c+=.1)h=ol(h,Xo(m,f*c)*Mt(c));return f*h};for(let[m,f,h,c]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([n(m,f),m,f,.5*(qt(m*9)-.5),h,c]);for(let[m,f]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([m,So+.03,.2,1,f,6]);let{f:o,r,halfF:s,halfR:a}=et,i=.022;for(let[m,f,h]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(f===0?[o-s-i,r+m*a,1,.2,h,7]:f===1?[o+m*s,r-a-i,.2,1,h,7]:[o+m*s,r+a+i,.1,-1,h,6]);for(let[m,f]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*Ut(m),e.creel.r+.205*Mt(m),Ut(m),Mt(m),f,7]);return t}function l5(e,t=()=>e.creel.y){let n=Qr(),o=e.log.pitch,r=tr(0,Mt(o),Ut(o)),s=tr(0,Ut(o),-Mt(o)),a=tr(0,e.log.axisY,0),i=(S,_,p)=>{let z=a.clone().addScaledVector(r,S).addScaledVector(s,p*Ut(_));return z.x+=p*Mt(_),[z.x,z.y,z.z]},m=e.creel,f=tr(Ut(m.yaw),Math.tan(m.tiltF),Mt(m.yaw)).normalize(),h=tr(-Mt(m.yaw),Math.tan(m.tiltR),Ut(m.yaw)).normalize(),c=h.clone().cross(f).normalize(),d=f.clone().cross(c).normalize(),l=d.clone().cross(c),u=(S,_,p)=>{let z=tr(m.f,m.y,m.r).addScaledVector(d,_*Ut(S)).addScaledVector(c,p).addScaledVector(l,_*Mt(S));return[z.x,z.y,z.z]},v=Math.atan2(-l.x*.85-l.z*-.3,-d.x*.85-d.z*-.3),x=S=>{ym(n,i,S),S&&(wm(n,[.265,-.61],t),bm(n,c5(e),t)),Sm(n,e,S);let{rim:_,stakes:p,rows:z}=nl;n.id=0,n.net(S?6:3,S?28:12,(k,A)=>{let H=qi(.004,_,A);n.put(u(-k*Zo,or(H)-.0085,H),k,A,S?i5:Oi+.5)});let b=k=>_+.01+nl.lid*(1-(k/.222)**2);if(!S)n.net(3,12,(k,A)=>{let H=.226*(1-A);n.put(u(-k*Zo,H,b(H)),k,A,Oi+.5)});else{let k=(_-.016)/z,A=2,H=2,P=(R,T,B,D,W,U)=>{n.id=R,n.net(A,D,(q,K)=>{let $=q*Zo,j=Ut(Mo*(p*q+R)),oe=(K-.5)*Mo,[Y,ne,ee,re]=B,le=U*j;n.put(u(-$,Y(ne)+(ee?le+.0052*Ut(oe):W*Mt(oe)*.5),ne+(ee?Mt(oe)*W*.56:0)+(ee?0:le+.005*Ut(oe))),q*Y(ne)*Zo,K,Oi+.49*(.5+.5*j))})};for(let R=0;R<z;R++)P(R,0,[or,.01+k*(R+.5),1,0],p*H,k,.0042);for(let R=0;R<p;R++){let T=-R/p*Zo;n.id=R,n.cord(Array.from({length:6},(B,D)=>{let W=.004+(_-.004)*D/5;return u(T,or(W),W)}),.004,el,4)}for(let[R,T,B,D]of[[or(_)-.001,_+.001,.0068,15],[.224,_+.014,.0056,14]])for(let W=0;W<3;W++)n.id=40+W,n.cord(Array.from({length:57},(U,q)=>{let K=q/56*Zo,$=K*D+W*Zo/3;return u(-K,R+B*.72*Ut($),T+B*.72*Mt($))}),B*.78,el,3);for(let R=0;R<12;R++){let T=.216-R*.0172;n.id=60+R,n.net(2,p*H,(B,D)=>{let W=B*Zo,U=Ut(Mo*(p*B+R)),q=(D-.5)*Mo,K=ol(.002,T+Mt(q)*.0098);n.put(u(W,K,b(T)+.0034*U*Fi(1,T/.06)+.0046*Ut(q)+(T-K)*.3),B*T*Zo,D,Oi+.49*(.5+.5*U))})}for(let R=0;R<2;R++)n.id=80+R,n.cord(Array.from({length:33},(T,B)=>{let D=B/32,W=.01+.056*Mt(Mo*D)**.62,U=(D-.5)*.17,q=D*26+R*Mo,K=v+Mo/2,$=.0052*Ut(q),j=b(Jc(U))-.008+W+.0052*Mt(q);return u(K+Math.atan2($,U),Math.hypot(U,$),j)}),.0052,el,5);let L=(R,T,B,D)=>{n.id=D;let W=R.length-1,U=0,q=R.map(K=>tr(...K));n.net(W,5,(K,$,j,oe)=>{let Y=q[Fi(W,oe+1)].clone().sub(q[ol(0,oe-1)]).normalize(),ne=tr(m.f,m.y+.2,m.r),ee=q[oe].clone().sub(ne);ee.addScaledVector(Y,-ee.dot(Y)).normalize();let re=Y.clone().cross(ee);!j&&oe&&(U+=q[oe].distanceTo(q[oe-1]));let[le,ae]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][j],te=q[oe].clone().addScaledVector(re,le*T).addScaledVector(ee,ae);n.put([te.x,te.y,te.z],U,le,B)})},C=[];for(let R=0;R<=26;R++){let T=qi(-.222,.222,R/26);C.push(u(T<0?v+Mo:v,Jc(T),b(Jc(T))+.0105))}for(let R of[-.017,0,.02,.045,.073,.099,.121]){let T=_-R;C.push(u(v,or(Fi(T,_))+(R<.005?.015:.0118)+(R>.11?.003:0),T))}L(C,.0135,Am,0);{let R=_-.063,T=or(R)+.015,B=.0205/T,D=[[-B,-.0125],[B,-.0125],[B,.0125],[-B,.0125],[-B,-.0125]];n.id=0,n.cord(D.map(([W,U])=>u(v+W,T,R+U)),.0021,tl,6),n.cord([[-B*.1,.0125],[0,0],[B*.05,-.014]].map(([W,U])=>u(v+W,T+.0022,R+U)),.0014,tl,5)}L(Array.from({length:41},(R,T)=>{let B=T/40,D=v+qi(-1.62,1.5,B),W=_-.017-.225*Mt(Mo*B)**.75-.018*B;return u(D,or(W)+.011+.006*Mt(Mo*B),W)}),.0125,Am,1);for(let[R,T]of[[v-1.62,_-.017],[v+1.5,_-.035]])n.id=1,n.cord(Array.from({length:17},(B,D)=>{let W=D/16*Zo;return u(R+Ut(W)*.0165/.22,or(T)+.0125,T+Mt(W)*.0165)}),.0023,tl,6)}};x(!0);let E=n.index.length;x(!1);let w=n.mesh("","",null,"","").geometry,y=w.attributes.made,g=w.attributes.normal;for(let S=0;S<y.count;S++)y.getZ(S)>=as&&g.setXYZ(S,.46,.8,.39);let M=w.index.array;return{geometry:w,near:new we(M.slice(0,E),1),far:new we(M.slice(E),1)}}var f5=` if (made.z > ${$c-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function Rm(e,t,n,o,r={value:0}){let{geometry:s,near:a,far:i}=l5(t,o),m=new ut({side:Ue,fog:!0});s.setIndex(a),m.name="log-and-creel",n(m);let f=m.onBeforeCompile,h=m.customProgramCacheKey.bind(m);m.onBeforeCompile=(d,l)=>{f.call(m,d,l),d.uniforms.uTuftTime=r,d.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+f5+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),d.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+u5+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},m.customProgramCacheKey=()=>h()+"|log-and-creel";let c=new ke(s,m);return c.name="The log and the creel",c.position.set(e.x,0,e.z),c.castShadow=!0,c.receiveShadow=!1,c.userData.lod={near:a,far:i,on:"near"},c}var u5=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${Mm}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var d5=e=>.8*Math.min(1,5/Math.max(e,.1)),Fe={x:42.45,z:-12.6},Qo={x0:Fe.x-4.5,x1:Fe.x+9.5,z0:Fe.z-12,z1:Fe.z+12},Ii=Bo.log.len/2,Wt={f:.42,r:.32,w:.28},ba={f:2.6,r:.15,w:.45},ls=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,m5=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Fe.x.toFixed(3)}, ${Fe.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Ii).toFixed(3)}), vec2(0.0, ${Ii.toFixed(3)})) - ${(Bo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${ls(hn.creel)}), dKit = length(q - ${ls(hn.kit)});
  float dPath = stationSeg(q, vec2(${Wt.f}, 0.0), vec2(${ba.f}, ${ba.r})) - ${ba.w};
  vec2 rug = abs(q - ${ls(et)}) - vec2(${et.halfF}, ${et.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Wt.f}, ${-Wt.r}), vec2(${Wt.f}, ${Wt.r})) - ${Wt.w},
              min(dRug,min(dCreel - ${(Bo.creel.w/2+.02).toFixed(3)}, dKit - ${(Bo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Er=(e,t,n,o,r,s)=>{let a=r-n,i=s-o,m=Math.max(0,Math.min(1,((e-n)*a+(t-o)*i)/(a*a+i*i)));return Math.hypot(e-n-a*m,t-o-i*m)};function Gi(e,t){let n=e-Fe.x,o=t-Fe.z,r=Er(n,o,0,-Ii,0,Ii)-Bo.log.r-.04,s=Math.hypot(n-hn.creel.f,o-hn.creel.r),a=Math.hypot(n-hn.kit.f,o-hn.kit.r),i=Math.max(Math.abs(n-et.f)-et.halfF,Math.abs(o-et.r)-et.halfR),m=Er(n,o,Wt.f,-Wt.r,Wt.f,Wt.r)-Wt.w;return{things:Math.min(r,s-Bo.creel.w/2-.02,i),feet:m,edge:Math.min(r-.75,Er(n,o,Wt.f,0,ba.f,ba.r)-ba.w,s-.6,a-.8,i-.28,Er(n,o,-2.55,.32,-.08,.58)-.24)}}function p5(e,t){let n=Er(e,t,Wt.f,-Wt.r,Wt.f,Wt.r)-Wt.w,o=Er(e,t,-.21,.55,2.3,-.09)-.18,r=Er(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var h5="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Lm="// STATION_ROOT_SCALE";function Hm({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(M,S,_)=>new X(Fe.x+M,S,Fe.z+_),s=[],i=Math.ceil((Qo.x1-Qo.x0)/.5),m=Math.ceil((Qo.z1-Qo.z0)/.5),f=Array.from({length:i*m},()=>[]),h=(M,S)=>[Math.floor((M-Qo.x0)/.5),Math.floor((S-Qo.z0)/.5)];function c(M){let S=M.geometry.attributes.position,_=M.geometry.index;if(!S)return;M.updateWorldMatrix(!0,!1);let p=[new X,new X,new X],z=_?_.count:S.count;for(let b=0;b<z;b+=3){for(let D=0;D<3;D++)p[D].fromBufferAttribute(S,_?_.getX(b+D):b+D).applyMatrix4(M.matrixWorld);let k=Math.min(p[0].x,p[1].x,p[2].x),A=Math.max(p[0].x,p[1].x,p[2].x),H=Math.min(p[0].z,p[1].z,p[2].z),P=Math.max(p[0].z,p[1].z,p[2].z);if(A<Qo.x0||k>Qo.x1||P<Qo.z0||H>Qo.z1)continue;let L=s.length;s.push(p.map(D=>[D.x,D.y,D.z]));let[C,R]=h(k,H),[T,B]=h(A,P);for(let D=Math.max(0,C);D<=Math.min(i-1,T);D++)for(let W=Math.max(0,R);W<=Math.min(m-1,B);W++)f[W*i+D].push(L)}}function d(M,S,_=!1){let[p,z]=h(M,S);if(p<0||z<0||p>=i||z>=m)return _?n:null;let b=-1/0,k=1/0,A=n;for(let H of f[z*i+p]){let[P,L,C]=s[H],R=(L[2]-C[2])*(P[0]-C[0])+(C[0]-L[0])*(P[2]-C[2]);if(Math.abs(R)>1e-12){let T=((L[2]-C[2])*(M-C[0])+(C[0]-L[0])*(S-C[2]))/R,B=((C[2]-P[2])*(M-C[0])+(P[0]-C[0])*(S-C[2]))/R,D=1-T-B;T>=-1e-6&&B>=-1e-6&&D>=-1e-6&&(b=Math.max(b,T*P[1]+B*L[1]+D*C[1]))}if(_)for(let T of s[H]){let B=(T[0]-M)**2+(T[2]-S)**2;B<k&&(k=B,A=T[1])}}return b>-1/0?b:_?A:null}let l=(M,S)=>d(M,S,!0),u=(M,S=16777215)=>{let _=new ut({map:M,color:S,side:Ue,fog:!0});return t(_),_},v=(M,S)=>{let _=[],p=[],z=[],b=[],k=new X,A=new X1;for(let C of S)C.updateMatrixWorld(!0),C.traverse(R=>{if(!R.isMesh)return;let{position:T,normal:B,color:D}=R.geometry.attributes,W=_.length/3,U=R.material.color;A.getNormalMatrix(R.matrixWorld);for(let q=0;q<T.count;q++)_.push(...k.fromBufferAttribute(T,q).applyMatrix4(R.matrixWorld)),p.push(...k.fromBufferAttribute(B,q).applyMatrix3(A).normalize()),z.push(U.r*(D?D.getX(q):1),U.g*(D?D.getY(q):1),U.b*(D?D.getZ(q):1));for(let q of R.geometry.index.array)b.push(W+q);R.geometry.dispose()});let H=new We;H.setIndex(b),H.setAttribute("position",new Oe(_,3)),H.setAttribute("normal",new Oe(p,3)),H.setAttribute("color",new Oe(z,3));let P=u(null);P.vertexColors=!0;let L=new ke(H,P);return L.name=M,L},x=new dn;x.name="fishing_station";async function E(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let M=tu((R,T)=>l(Fe.x+R,Fe.z+T),n);x.add(g.seat=Rm(Fe,M,t,(R,T)=>l(Fe.x+R,Fe.z+T),o));let S=au(g.finish);S.draw((R,T)=>{let B=M.rod.at(R);return T.set(Fe.x+B.f,B.y,Fe.z+B.r)});let _=[[.1,.03],...nu.map(R=>[R,ru(R)+.004])].map(([R,T])=>{let B=M.rod.at(R);return r(B.f,B.y-T,B.r)}),p=new sf(new We().setFromPoints([..._,...M.line.pts.map(R=>r(R.f,R.y,R.r))]),new af({color:15920868,transparent:!0,opacity:.8,fog:!0})),z=r(M.line.pts[0].f,M.line.pts[0].y,M.line.pts[0].r),b=new X;p.onBeforeRender=(R,T,B)=>{p.material.opacity=d5(b.setFromMatrixPosition(B.matrixWorld).distanceTo(z))};let k=new ke(eu(12),new ut({color:16777215})),A=M.line.pts[1];k.scale.setScalar(fc),k.position.copy(r(A.f,A.y-Jf*fc,A.r));let H=S.group.children[0];S.group.remove(H);let P=v("rod_fittings",[S.group,k]);for(let R of[H,P])R.castShadow=!0;H.frustumCulled=!0,x.add(H,P,p),g.resting=[H,P,p];let L=[],C=[];for(let R of s){let T=R.map(B=>p5(B[0]-Fe.x,B[2]-Fe.z));if(!(Math.max(...T)<.01&&!R.some(B=>Math.abs(B[0]-Fe.x)<2.2&&Math.abs(B[2]-Fe.z)<2.1)))for(let B=0;B<3;B++)L.push(R[B][0],R[B][1]+.012,R[B][2]),C.push(T[B])}if(L.length){let R=new We;R.setAttribute("position",new Oe(L,3)),R.setAttribute("aWorn",new Oe(C,1)),R.computeVertexNormals();let T=new ut({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(T);let B=T.onBeforeCompile,D=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(U,q)=>{B.call(T,U,q),U.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),U.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+U.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Fe.x},${Fe.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${ls(et)}) - vec2(${et.halfF},${et.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${ls(hn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},T.customProgramCacheKey=()=>D()+"|worn";let W=new ke(R,T);W.renderOrder=1,x.add(W)}return g.picnic=Tm(Fe,l,M,t),x.add(g.picnic),e.add(x),g.picnic.updateWorldMatrix(!0,!1),g.layout=M,console.info(`station: seat ${M.seat.y.toFixed(2)} m (${(M.seat.y-l(Fe.x,Fe.z)).toFixed(2)} over the turf), log pitched ${(M.log.pitch*57.3).toFixed(1)} deg, net at ${(M.net.up*57.3).toFixed(0)} deg, rod ${(M.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),M}function w(M,S=()=>null){let _=0,p=(z,b)=>{if(!z||z.userData.station)return;z.userData.station=!0;let k=z.onBeforeCompile,A=z.customProgramCacheKey.bind(z);z.onBeforeCompile=(H,P)=>{k.call(z,H,P);for(let[L,C]of b){if(!H.vertexShader.includes(L)){console.warn("station: meadow anchor missing in",z.name||z.type,L);continue}H.vertexShader=H.vertexShader.replace(L,L+C)}H.vertexShader=m5+H.vertexShader,b[0][0]===Lm&&H.fragmentShader?.includes("vEntryRest")&&(H.fragmentShader=H.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Fe.x}, ${Fe.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},z.customProgramCacheKey=()=>A()+"|station",z.needsUpdate=!0,_++};return M.traverse(z=>{if(!z.isMesh)return;let b=z.material?.name||"";if(/blade/i.test(b))for(let k of[z.material,S(z.material)])p(k,[[Lm,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[h5," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]])}),_}let g={finish:{material:M=>new ut({...M,fog:!0}),light:t},sampleGround:c,build:E,clearMeadow:w,ground:l,turfAt:d,group:x,layout:null,resting:[],SEAT:Fe,footprint:{...Fe,rug:et,creel:hn.creel}};return g}var Bm=`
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
`;var{sin:Dm,cos:rl,tan:v5,abs:x5,min:Ui,max:g5}=Math,it=(e,t,n)=>new X(e,t,n),Sa=.3176,Vi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Cm=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),En={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},nr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Et={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},_n={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},y5=90,w5=Kn;function Pm(e=it(1,1,1),t=!1,n=()=>Et.foot){let{piece:o,bolt:r,mesh:s}=ta(e,t,y5),a=it(1,0,0),i=it(0,rl(Sa),-Dm(Sa));Vi.forEach((c,d)=>o(1+d,it(-c.l+.004*d,c.y,c.z),it(c.l-.003*d,c.y,c.z),it(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(l,u,v,x)=>{let E=x>.3?d<2:x<-.3?d>0:!1,w=(u+c.t)/(2*c.t);return(E?1-.72*Ui(1,w*1.8):1)*(u>0?.72:1)}})),Cm.forEach((c,d)=>o(4+d,it(-c.l,c.y,c.z),it(c.l,c.y,c.z),i,c.w,c.t,{r:.014,rows:d?26:46,dark:(l,u,v,x)=>x<-.3&&d<2?.62:x>.3&&d>0?.8:1}));for(let c of[-1,1]){let d=v5(Sa),l=u=>it(c*En.x,u,En.z0-d*1.013*u);o(c>0?7:8,l(En.y[0]),l(En.y[1]),a,En.w,En.t,{rows:14,r:.013,dark:(u,v,x,E,w)=>((En.y[0]+En.y[1])/2+x*rl(Sa)<-.1?.72:1)*(w<-.3||w>.3?1:.94)}),o(c>0?9:10,it(c*nr.x,nr.y,nr.z[0]),it(c*nr.x,nr.y,nr.z[1]),a,nr.w,nr.t,{rows:8,dark:()=>.62}),Et.z.forEach(([u,v],x)=>{let E=M=>it(c*Et.x,M,u+v*(Et.from-M)),w=()=>{let M=Et.foot;for(let S=0;S<4;S++)M=g5(Et.foot-.6,Ui(Et.foot,n(c*Et.x,u+v*(Et.from-M))-.05));return M},y=w(),g=E(Et.top).distanceTo(E(y))/2;o(11+x*2+(c>0?0:1),E(Et.top),E(y),a,Et.w,Et.t,{rows:8,r:.013,dark:(M,S,_)=>.66+.34*Ui(1,(_+g)/.1)})}),o(c>0?15:16,it(c*_n.x,_n.y,_n.z[0]),it(c*_n.x,_n.y,_n.z[1]),a,_n.w,_n.t,{rows:7,r:.01,caps:[0,0],dark:(u,v,x)=>.7+.3*Ui(1,(.2875-x5(x)-.055)/.05)})}let m=0,f=it(0,Dm(Sa),rl(Sa));for(let c of[-1,1]){for(let[d,l]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let u of l)r(it(c*(.872+.006*w5(m)),Vi[d].y+Vi[d].t-4e-4,Vi[d].z+u),it(0,1,0),m++);Cm.forEach((d,l)=>{for(let u of l<2?[-.055,.055]:[0])r(it(c*En.x,d.y,d.z).addScaledVector(i,u).addScaledVector(f,d.t-4e-4),f,m++)});for(let d of[-.288])for(let[l,u]of Et.z)r(it(c*(Et.x+Et.w-4e-4),d,l+u*(Et.from-d)),it(c,0,0),m++);for(let d of[-.119,.426])r(it(c*(Et.x+Et.w-4e-4),_n.y,d),it(c,0,0),m++)}let h=s();return h.computeBoundingSphere(),h.boundingBox=new Xe(it(-1.081,-.841,-.567),it(1.08,.839,.564)).applyMatrix4(new Ee().makeScale(1/e.x,1/e.y,1/e.z)),h}var Wm=oa+`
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
`;function Nm(e,t,n,o,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Wm+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:_r,sin:$i,cos:Om,pow:Fm,max:Ma}=Math;function Im(e){let t=0;for(let n=0;n<e.count;n++){if(_r(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),s=gt.x[o<0?0:1],a=gt.z[r<0?0:1];_r(o-s)>.17||_r(r-a)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var Gm={reach:.215,drop:.046},b5=(e,t)=>Ma(0,1+(e*.83+t*1.17)/Gm.reach);function Um(e,t,n){let a=[],i=[];function m(l,u,v,x,E){let w=l*e*.5,y=u*n*.5,g=_r(w),M=_r(y),S=.082,_=Ma(0,g-e*.5+S),p=Ma(0,M-n*.5+S),z=1-S/Ma(S,Math.sqrt(_*_+p*p)),b=Math.exp(-10*(w-.034)*(w-.034)),k=Fm(Ma(0,u),6),A=(D,W)=>Ma(0,1-_r(w-D)/W),H=k*(.023*A(-.49,.094)+.012*A(-.254,.042)+.027*A(.49,.061)+.009*A(.394,.092)),P=.0016*$i(17*w+7*y)+.0012*$i(4*w-22*y+.7),L=Fm(_r(l),6),C=t*.5-x+P-.007*b-.003*k-H*E-Gm.drop*b5(w-e*.5,y-n*.5)*(x<.1?1:0),R=.001*Om(32*w+3*y)+.001*$i(12*w+7*y),T=w-l*(v+_*z)-l*L*(.006+.003*Om(14*y)+.001*$i(19*y+C*74)),B=y-u*(v+p*z)-k*(.006+.01*b+R+H*E*.69);return a.push(T,C,B),a.length/3-1}for(let l=0;l<=16;l++)for(let u=0;u<=36;u++){let v=m(2*u/36-1,2*l/16-1,.034,0,0);!u||!l||(u===1&&l===1||u===36&&l===16?i.push(v-37-1,v-1,v,v-37-1,v,v-37):i.push(v-37-1,v-1,v-37,v-37,v-1,v))}let f=[];for(let l=0;l<36;l++)f.push(l);for(let l=0;l<16;l++)f.push(l*37+36);for(let l=36;l>0;l--)f.push(592+l);for(let l=16;l>0;l--)f.push(l*37);let h=f;for(let[l,u,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let x=f.map(E=>m(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,l,u,v));for(let E=0;E<x.length;E++){let w=(E+1)%x.length;i.push(h[E],h[w],x[E],h[w],x[w],x[E])}h=x}let c=m(0,0,0,t,0);for(let l=0;l<h.length;l++)i.push(h[l],h[(l+1)%h.length],c);let d=new We;return d.setAttribute("position",new Oe(a,3)),d.setIndex(i),d.computeVertexNormals(),d}var qm=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(n=>{let o=String(n);return/\./.test(o)?o:o+"."}).join(",")})`).join(",")})`,S5=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],M5=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Vm(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=mt,o.fragmentShader=Kt+`varying vec3 vStone;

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
        const vec3 TREAD[8]=${qm(S5)}, FRONT[8]=${qm(M5)};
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var $m=`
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
}`;var E5=`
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
}`,_5=`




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
bool shutterAt(vec3 p){ return p.z< -7.7&&p.y>2.7&&p.y<4.112&&min(abs(abs(p.x-4.6655)-.857),abs(abs(p.x+1.6345)-.857))<.262; }`;function ji(e,t,n,o,r,s=null,a=!1){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(i.uniforms.uTimber=ui(),i.uniforms.uWoodTile=mt,i.vertexShader=`varying vec3 vPlank;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),i.fragmentShader=`uniform mat4 modelMatrix;
`+ea+di+$m+_5+E5+Kt+Ef+`varying vec3 vPlank;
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
        }`)),a&&(i.uniforms.uGardenBrush=pn()),s&&(i.uniforms.uSillFlowerDetail={value:s},i.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+a}var{cos:z5,sin:Ki,PI:k5}=Math,T5=1.09;function jm(){let e=Zr({lod:!0}),t=[],n=new Ne,o=new Ne,r=$e(0,0,0),s=(d,l,u)=>n.set(d).lerp(o.set(l),u),a=[{vertex:0,near:0,far:0}],i=0,m=0;function f(d,l,u=1,v=0,x=0,E=0,w=0){let y=e.point(r.set(d.x+i,d.y-m,d.z),l,u);return t.push(Math.round(127*v),Math.round(127*x),E,Math.round(125*Ki(w*19.3))),y}e.grid(3,24,(d,l)=>{f($e(3.71+1.91*d,T5+.007*Ki(k5*l)+.0035*Ki(41*d+4*l)+.003*z5(29*l+23*d),-8.178+.332*l),s(4140828,5915949,Math.min(1,l*1.55)),.62+.17*Ki(31*d+6*l),2*d-1,l,-85,0)},[3,3]);for(let[d,l]of[[uc,0],[5.838,.043]])a.push(e.mark()),i=d-uc,m=l,su(e,f,s);let h=e.finish("The boxes under the windows");return h.geometry.setAttribute("floret",new Z1(new Int8Array(t),4,!0)),A5(h,a,e.mark()),h}function A5(e,t,n){let o=e.geometry,r=o.attributes.position,s=$e(0,0,0),a=$e(0,0,0),{near:i,far:m}=e.userData.lod,f=new Ee,h=new Pt;for(let u=0;u<t.length;u++){let v=t[u],x=(t[u+1]??n).vertex;v.box=new Xe;for(let E=v.vertex;E<x;E++)v.box.expandByPoint(s.fromBufferAttribute(r,E));v.box.expandByScalar(.1),v.wide=v.box.clone().expandByScalar(.15)}let c=!1,d=!1,l=null;e.onBeforeRender=(u,v,x)=>{if(o.drawRange.start||o.drawRange.count!==1/0||x.isArrayCamera||o.index!==i&&o.index!==m)return;a.setFromMatrixPosition(x.matrixWorld);let E=o.index===i?"near":"far";E==="near"&&t.every(_=>_.box.getCenter(s).applyMatrix4(e.matrixWorld).distanceToSquared(a)>36)&&(E="far",o.setIndex(m),d=!0),f.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),h.setFromProjectionMatrix(f);let w=0,y=t.length;l||=mi(new Ee);let g=!e.userData.seenThrough?.()&&l.from(s.copy(a).applyMatrix4(f.copy(e.matrixWorld).invert())),M=_=>!h.intersectsBox(_.box)||g&&l.self.hides(_.wide);for(;w<y&&M(t[w]);)w++;for(;y>w+1&&M(t[y-1]);)y--;if(!w&&y===t.length)return;let S=(t[w]??n)[E];o.setDrawRange(S,(t[y]??n)[E]-S),c=!0},e.onAfterRender=()=>{d&&o.setIndex(i),c&&o.setDrawRange(0,1/0),d=c=!1}}function Km(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=pn(),o.uniforms.uWoodTile=mt,o.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),o.fragmentShader=si+Kt+`varying vec4 vFloret;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
      }else{
        vec4 wash=texture2D(uGardenBrush,vFloret.xy*vec2(2.056,1.29));
        diffuseColor.rgb*=.58+.91*wash.r+.51*wash.g+.41*wash.b;
      }
    }`)},e.customProgramCacheKey=()=>n()+"-window-box"}var Xm=fo.has("house");function Ym(e,t,n,o,r,s,a=!1){let i=m=>new t.Color(...m.map(f=>f/255)).convertSRGBToLinear();e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uTrowelTile:Ya.tile,uTrowelOn:Ya.on,uStackTile:mt,uNoSun:jo,uStackHour:Bf,uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:i(a?[103,106,98]:Xm?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(a?[43,47,43]:Xm?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),m.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive,uNoSun,uStackHour; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Zn+(a?"":Zf)+r+m.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key))*(1.-.72*uNoSun);
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),mix(vec3(1.75,2.0,2.65)*(.90+.16*n.y),vec3(.80,.84,.98),smoothstep(0.,.08,min(uStackHour,1.-uStackHour))),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":vd+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var Zm=`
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
`;var Qm=`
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
`;var Xi=4,Yi=[128,64],R5=.68,{min:fs,max:al}=Math;function L5(){let[e,t]=Yi,n=e*Xi,o=new Uint8Array(n*t*2),r=977,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<Xi;a++){let i=new Float32Array(e*t),m=new Float32Array(e*t),f=26,h=Array.from({length:f},(c,d)=>{let l=(d+.5)/f-.5;return{order:s(),x:.5+.54*l+.05*(s()-.5),h:(1-1.5*l*l)*(.48+.47*s()),lean:.32*l+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((c,d)=>c.order-d.order);for(let c of h)for(let d=0;d<t;d++){let l=(d+.5)/t,u=l/c.h;if(u>=1)break;let v=(c.x+c.lean*u*u)*e,x=c.w*e*(1-u**2.2)*(.7+.3*fs(1,u*4)),E=fs(1,al(0,(.06+.84*u)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let w=al(0,Math.floor(v-x-1));w<=fs(e-1,Math.ceil(v+x+1));w++){let y=fs(1,al(0,x+.5-Math.abs(w+.5-v)))*fs(1,.15+5*u),g=d*e+w;i[g]=i[g]*(1-y)+E*y,m[g]+=(1-m[g])*y}}for(let c=0;c<t;c++)for(let d=0;d<e;d++){let l=(c*n+a*e+d)*2;o[l]=Math.round(255*i[c*e+d]),o[l+1]=Math.round(255*m[c*e+d])}}return o}var sl=null;function t2(){if(sl)return sl;let e=new $n(L5(),Yi[0]*Xi,Yi[1],$1,jr);return e.wrapS=e.wrapT=Js,e.magFilter=lo,e.minFilter=$r,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",sl={value:e}}var il=.37,Jm=.145,e2=.56,cl=2,o2=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${Jm.toFixed(3)}/rate,${(il*cl).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(Yi[0]/e2).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${cl-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/cl).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/il).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${il.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${Jm.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${e2.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/Xi).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/R5).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,n2=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var mo={half:55,near:200,far:700},r2={tan:.012,max:.5},Zi=e=>e.toFixed(4),us="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",s2=`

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
 float shK=4096./uShSize.x,texM=${Zi(2*mo.half)}/uShSize.x,rFar=${Zi(r2.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Zi(mo.far-mo.near)}*${Zi(r2.tan)}/texM;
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
`,Zt=Xn+si+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${s2}vec3 sceneShadeTint(float lit){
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
`,H5=`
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
`,B5=`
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
`,a2="vec3(.97815,0.,.20791)",ds=`
#ifdef SHADE_AT_POINTS
${Xn}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${s2}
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
`;function po(e,t,n,o,{wind:r=!1,turf:s=!1,glass:a=!1,roof:i=!1,bark:m=!1,soft:f=!1,stiff:h=!1,skim:c=!1,trim:d=!1,returns:l=!1,leafy:u=!1,low:v=!1,houseCentre:x=null,bank:E=null,ground:w=null,sward:y=!1,breeze:g=null}={}){let M=!!e.userData.glints,S=e.onBeforeCompile,_=e.customProgramCacheKey.bind(e);e.onBeforeCompile=p=>{S(p),(s||m||d)&&(p.uniforms.uGardenBrush=pn()),i&&(p.uniforms.uLimeTile=Jr.lime),p.vertexShader=p.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(p.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShNear:n.near,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d&&(p.uniforms.uHouseCentre={value:x},p.uniforms.uTimber=ui()),s&&w&&Object.assign(p.uniforms,w.uniforms),y&&=!!(s&&w&&E&&g),y&&(p.uniforms.uSward=t2(),p.uniforms.uGustDir=g.gust,p.uniforms.uWindMean=g.spd),s&&w&&E&&Object.assign(p.uniforms,{uSea:E.level,uBankTime:E.time});let z=c&&E;z&&Object.assign(p.uniforms,{uSkimSea:E.level,uSkimTime:E.time});let b=s&&w&&!r;p.vertexShader=(y?n2:"")+(b?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+us+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+p.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${y?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""},1.);`}
   ${b?`{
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
`+H5+B5+wd+p.fragmentShader,p.uniforms.uBarkTile=Xa.tile,p.uniforms.uBarkOn=Xa.on);let k=s&&w?`uniform mat4 uShMatrix;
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
`:"",A=c?`uniform mat4 uShMatrix;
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
   ${s||m||u||M?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${i?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&w?"apronShadow(vSceneGround)":c?"timberShadow()":m||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${y?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:f?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition, toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${a2})*sign(dot(sceneKey,${a2}))*step(1.5,vCloth.w);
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
   ${l?"{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); }":""}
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
      outgoingLight+=vec3(.061,.049,.036)*smoothstep(.65,.83,salt.b+grain.g*.5);


      float nearTrim=1.-smoothstep(.007,.036,length(fwidth(board)));
      float endSplit=1.-smoothstep(.0,.12,joint);
      float thread=fract(11.*vSceneWorld.y+.16*grain.g+.12*sin(eave.x*4.));
      float split=1.-smoothstep(.015,.096,abs(thread-.5));
      outgoingLight*=1.-nearTrim*(.49*split*endSplit+.19*salt.g);
      outgoingLight*=.76+.37*rake.g+.13*rake.r;
      outgoingLight+=vec3(.102,.078,.047)*rake.b;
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
    ${fo.has("house")?pd:""}

    ${hd}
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
  `,P=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";p.fragmentShader=(y?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(d?di+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal;"+hi+Zn+ii+Tf:"")+`
`+Zt+(s&&w?vn+Qm:"")+(s&&w&&E?Xf:"")+(y?o2:"")+(z?Zm:"")+k+A+p.fragmentShader.replace(P,H+P)},e.customProgramCacheKey=()=>_()+"-scene-light-v713b-"+(i?"hw-":"")+(h?"stiff-":"")+(c?"skim-":"")+(u?"leafy-":"")+(v?"low-":"")+(M?"glints-":"")+(y?"sward-":"")+(l?"returns-":"")+[r,s,a,i,m,f,d,!!w,!!(s&&w&&E)].join("-"),e.needsUpdate=!0}function i2(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Qi=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,c2=Zt.slice(Zt.indexOf("vec3 sceneTurfTint("),Zt.indexOf("float sceneFacing("));function l2(e,t,n,o,r){let s=[],a=[],i=[],m=[],f=[-1,1],h=2477,c=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function d(l,u){let v=Vf(l,u),x=vu(l,u);if(v>.46||c()+.92*v>1.13*x-.28||na(l,u,n,o)<.63)return;let E=e(l-.18,u)-e(l+.18,u),w=e(l,u-.18)-e(l,u+.18),y=Math.atan2(w,E),g=y+.8*(c()-.5),M=Math.cos(y),S=Math.sin(y),_=.62+.25*x+.36*c(),p=new Ne(6260064),z=new Ne(13752944).lerp(new Ne(10009956),c());for(let b=0;b<4;b++){let k=g+(b-1.5)*.69+.46*(c()-.5),A=Math.cos(k),H=Math.sin(k),P=(c()-.5)*.11,L=.34+.16*c(),C=l-M*L-S*P,R=u-S*L+M*P,T=e(C,R),B=T-.017;if(!(T>.062))continue;let D=_*(.094+.097*c()),W=_*(.154+.184*c()),U=_*(.0042+.0034*c()),q=(.95+.2*c())*D,K=Math.min(.57,Math.sqrt(2.2*q)),$=z.clone().multiplyScalar(.85+.32*c()),j=p.clone().lerp($,.26),oe=p.clone().lerp($,.61),Y=s.length/3,ne=b%2?.6:-.6,ee=(re,le,ae,te,I)=>{let Z=ae+ne*re*(1-I)*.28;s.push(C+A*re-H*Z,B+le+ne*ae,R+H*re+A*Z);let F=ae<0?.89:1.06;a.push(te.r*F,te.g*F,te.b),i.push(C,B,R,I*K)};for(let re of f)ee(0,0,re*U*.12,p,0);for(let re of f)ee(.23*W,.41*D,re*U*.89,j,.33);for(let re of f)ee(.56*W,.755*D,re*U*.53,oe,.66);ee(W,q,0,$,1);for(let re=Y;re<Y+4;re+=2)m.push(re,re+2,re+1,re+1,re+2,re+3);m.push(Y+4,Y+6,Y+5)}}if(r){let{N:l,x0:u,z0:v,cw:x,ch:E,h:w}=r,y=.0225;for(let g=0;g<l-1;g++)for(let M=0;M<l-1;M++){let S=M+l*g,_=w[S],p=w[S+1],z=w[S+l],b=u+(M+.5)*x,k=v+(g+.5)*E;_<y!=p<y&&d(b+x*(y-_)/(p-_),k),_<y!=z<y&&d(b,k+E*(y-_)/(z-_))}}return ms(s,a,i,m,t,"path_grass")}function ms(e,t,n,o,r,s,a=null){let i=new We;i.setAttribute("position",new Oe(e,3)),i.setAttribute("color",new Oe(t,3)),i.setAttribute("baseAndT",new Oe(n,4)),i.setIndex(o);let m=new Float32Array(e.length);for(let c=1;c<m.length;c+=3)m[c]=1;i.setAttribute("normal",new we(m,3));let f=new ut({side:Ue,vertexColors:!0});f.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",f.onBeforeCompile=c=>{c.fragmentShader&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let h=new ke(i,f);return h.name=s,h}var{sin:zn,cos:zr,PI:d2,hypot:D5,sqrt:C5}=Math,ll=2*d2,f2=[9,17],u2=[6,18],P5=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function W5([e,t,n,o]){let r=e?du:uu,s=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[s],i=r[s+1],m=D5(i[0]-a[0],i[1]-a[1])||1,f=n*(iu(t*18,e)*.92+.2+o);return[a[0]-(i[1]-a[1])/m*f,a[1]+(i[0]-a[0])/m*f]}var fl=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function m2(e,t,n=()=>!1,o=!1){let r=764,s=()=>{r=r+1831565813|0;let u=Math.imul(r^r>>>15,1|r);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296},a=[],i=[],m=[],f=[],h=(u,v,x,E,w,y)=>(a.push(u,v,x),i.push(...E),m.push(...w,y),a.length/3-1),c=0,d=0;for(let u of P5){let[v,x]=W5(u),E=u[4],w=Math.round(E*E*(o?520:1050));for(let y=0;y<w;y++){let g=C5((y+.5)/w),M=y*2.39996+.5*s(),S=1+.22*zn(3*M+v)+.12*zn(5*M+x),_=v+E*g*S*zr(M)*1.2,p=x+E*g*S*zn(M),z=e(_,p);if(z==null||z<.1||n(_,p,.06))continue;let b=g<.8&&s()<.035,k=(b?.12:.02+.058*(1-g*g))*(.8+.4*s()),A=[_,z,p],H=s()*ll,P=.86+.28*s(),L=s()<.1?1:0,C=.035*zr(H),R=.035*zn(H),T=_+C,B=z+k,D=p+R,W=h(_-.0022*zn(H),z-.01,p+.0022*zr(H),[.05,.11,.035],A,0),U=h(_+.0022*zn(H),z-.01,p-.0022*zr(H),[.05,.11,.035],A,0),q=h(T,B,D,[.17,.3,.09],A,.5);if(f.push(W,U,q),b){d++;let re=.0125,le=3,ae=7,te=a.length/3;for(let I=0;I<=le;I++)for(let Z=0;Z<ae;Z++){let F=I/le*d2*.92,N=Z/ae*ll+I*.45,G=re*zn(F+.06)*(1+.2*((Z+I)%2)),ie=I/le;h(T+G*zr(N),B+re*(1-zr(F))-.004,D+G*zn(N),[.52+.28*ie,.42+.32*ie,.36+.26*ie],A,.5)}for(let I=0;I<le;I++)for(let Z=0;Z<ae;Z++){let F=te+I*ae+Z,N=te+I*ae+(Z+1)%ae;f.push(F,N,F+ae,N,N+ae,F+ae)}continue}c++;let K=(.036+.017*s())*(1-.18*g),$=.1+.22*s(),j=pi(_,p),oe=(re,le,ae)=>[re*P*(.4+.34*j),le*P*(.58+.3*j),ae*P*(.95+.1*j)],Y=oe(.145,.265,.06),ne=oe(.262+.05*L,.425,.1-.02*L),ee=oe(.34,.49,.19);for(let re=0;re<3;re++){let le=H+re/3*ll+.12*(s()-.5),ae=zr(le),te=zn(le),I=(N,G,ie,de)=>h(T+K*(ae*G-te*N),B+K*ie,D+K*(te*G+ae*N),de,A,.5),Z=a.length/3,F=I(0,.52,$*.52-.1,ee);for(let[N,G]of fl)I(N,G,$*G+.22*Math.abs(N)-.16*G*G,G<.05?Y:ne);for(let N=0;N<fl.length;N++)f.push(F,Z+1+N,Z+1+(N+1)%fl.length)}}}let l=ms(a,i,m,f,t,"path_clover",o?u2:f2);return l.userData.within=(o?u2:f2)[1],l.userData.leaves=c,l.userData.heads=d,l}var rr={x:-7.86,z:-19.78,half:[.622,2.778]};function N5(e,t){let n=e-rr.x,o=t-rr.z;return Math.hypot(dl(0,Tn(.849*n+.529*o)-rr.half[0]),dl(0,Tn(.529*n-.849*o)-rr.half[1]))}function O5(e,t,n){let o=N5(e,t),r=kn(1,dl(0,(n-.036)/.014));if(o<.01||o>.72||!r)return 0;for(let[s,a]of mu)if((e-s)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*kn(1,o/.45))}var{min:kn,max:dl,abs:Tn,sin:Po,cos:Jo,sqrt:Ji,PI:e0}=Math,F5=.62;function ul(e,t){return Tn(e-xn.x)<xn.w/2+.2&&t>0||Tn(e-1.466)<1.16&&t<-7?0:t>0&&kn(Tn(e+1.921),Tn(e-5.838))<.62?.55:1}var q5=[new Ne(9075524),new Ne(15519882)],t0=[new Ne(2050616),new Ne(4160076)],I5=[new Ne(2906680),new Ne(7117388)],G5=[new Ne(3959354),new Ne(10927458)],kr=(e,t,n)=>{let o=pi(e,t);return n<.25+.62*(1-o)?n<.55*(1-o)?t0:I5:G5},U5=[28,44];function ps(e,t,n=t){let o=[],r=[],s=[],a=[],i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function m(h,c,d,l,u,v,x,E,[w,y],g,M=!1){let S=o.length/3,_=-u,p=l,z=.86+.28*i(),b=(H,P)=>{let L=E*H*H,C=x*P*(H<.01?.45:1),R=w.clone().lerp(y,M?kn(1,H*1.7):H**1.2);o.push(h+l*L+_*C,c+v*H*(1-.13*H*E/v),d+u*L+p*C);let T=z*(P<0?.9:1.05)*(.78+.22*kn(1,H*2.4));r.push(R.r*T,R.g*T,R.b*T),s.push(h,c,d,H*g)},k=M?t?[[0,1],[.36,1],[.76,.66]]:[[0,1],[.2,.84],[.42,1],[.66,.86],[.86,.46]]:n?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[H,P]of k)b(H,-P),b(H,P);b(1,0);let A=S+k.length*2-2;for(let H=S;H<A;H+=2)a.push(H,H+2,H+1,H+1,H+2,H+3);a.push(A,A+2,A+1)}return{rand:i,blade:m,sown:(h,c,d=t?U5:null)=>{let l=ms(o,r,s,a,h,c,d),u=l.geometry.index;return l.userData.lod={near:u,far:new we(new u.array.constructor(0),1),on:"near"},l}}}function p2(e,t,n,o=!1,r=!1,s=[]){let a=new Ee().fromArray(n).invert(),i=new X,m=new X,{rand:f,blade:h,sown:c}=ps(4127,o,!0),{x:[d,l],z:[u,v]}=gt,x=(y,g,M,S,_,p,z,b,k=!0)=>{i.set(y,0,g).applyMatrix4(a);let A=e(i.x,i.z),H=A+dc(i.x,A,i.z,n)-.03;m.set(M,0,S).transformDirection(a),h(i.x,H,i.z,m.x,m.z,_,p*(o?1.25:1),_*z,b??kr(i.x,i.z,f()),kn(.42,Ji(_)*.62),k)};for(let[y,g,M,S,_,p,z]of[[d,v,1,0,0,1,l-d],[d,u,1,0,0,-1,l-d],[d,u,0,1,-1,0,v-u],[l,u,0,1,1,0,v-u]]){let b=(A,H)=>[y+M*A+_*H,g+S*A+p*H],k=A=>.5+.3*Po(A*2.3+y*3+g)+.2*Po(A*5.9+g*2);for(let A=-.04;A<z+.04;A+=(o?.05:.03)*(.5+f())){let[H,P]=b(A,.005+.1*f()),L=ul(H,P),C=(f()-.5)*2.5,R=k(A);L&&x(H,P,_*Jo(C)+M*Po(C),p*Jo(C)+S*Po(C),.07+.115*R*R*(.4+f())+.035*f(),.01+.008*f(),.45+.6*f(),f()<.72?t0:null)}for(let A=.3*f();A<z;A+=.3+1.05*f()*f()+.25*f()){let[H,P]=b(A,.03+.1*f()),L=ul(H,P),C=f()*f(),R=3+Math.round(5*C+1.5*f()),T=(.18+.24*C)*(.55+.45*L),B=f()<.12,D=(f()-.5)*.9;if(L)for(let W=0;W<R;W++){let U=(W+.5)/R-.5,q=D+U*e0*.8+(f()-.5)*.3,K=B&&W===1,$=T*(1-.9*U*U)*(.78+.4*f())*(K?1.3:1),j=.1*U*(1+C);x(H+M*j,P+S*j,_*Jo(q)+M*Po(q),p*Jo(q)+S*Po(q),$,K?.0032:.0085+.0065*f(),K?.22:.42+.8*Tn(U)+.25*f(),K?q5:null,!K)}}for(let A=0,H=Math.round(z*(o?9:14));A<H;A++){let P=-.5+(z+1)*f(),L=.12+F5*f(),[C,R]=b(P,L),T=2*e0*f(),B=f();!ul(C,R)||p>0&&Tn(C-xn.x)<xn.w/2+.4+.5*L||p<0&&Tn(C-1.466)<1.3||x(C,R,Jo(T),Po(T),(.13+.15*B)*(.7+.55*L),.0075+.006*B,.4+.6*f(),null)}}let E=5167,w=()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296;if(o)for(let y=0;y<110;y++){let g=y%2?1:-1,M=y%10<2,S=M?.78+.46*w():.955+.36*w(),_=1.466+g*S,p=u-.012-(M?.045:.72)*w(),z=w()*(M?.3:1.1),b=w();i.set(_,0,p).applyMatrix4(a);let k=e(i.x,i.z),A=k+dc(i.x,k,i.z,n)-.03,H=.1+.1*b;m.set(g*Jo(z),0,-Math.abs(Po(z))).transformDirection(a),h(i.x,A,i.z,m.x,m.z,H,(.0065+.005*b)*1.45,H*(.35+.55*w()),kr(i.x,i.z,w()),kn(.42,Ji(H)*.62),!0)}if(r)for(let y=0,g=o?1700:2500;y<g;y++){let M=(2*f()-1)*(rr.half[0]+.8),S=(2*f()-1)*(rr.half[1]+.8),_=rr.x+.849*M+.529*S,p=rr.z+.529*M-.849*S,z=2*e0*f(),b=f(),k=f(),A=f(),H=e(_,p),P=O5(_,p,H);if(!P)continue;let L=P*(.1+.13*k);h(_,H-.012,p,Jo(z),Po(z),L,(.0058+.005*k)*(o?1.3:1),L*(.4+.6*A),kr(_,p,b),kn(.42,Ji(L)*.62),!0)}for(let[y,,g]of s)for(let M=0,S=o?20:28;M<S;M++){let _=2*e0*(M+f())/S,p=.08+.115*f()*f(),z=y+p*Jo(_),b=g+p*Po(_),k=(.07+.12*f())*(1.1-1.6*(p-.08))*(.88+.24*Jo(_-3.6)),A=f();h(z,e(z,b)-.03,b,Jo(_+.5*(f()-.5)),Po(_+.5*(f()-.5)),k,(.0062+.0056*f())*(o?1.25:1),k*(.36+.6*f()),kr(z,b,A),kn(.42,Ji(k)*.62),!0)}return c(t,"wall_grass")}var{hypot:hs,min:Tr,max:vs,sqrt:h2}=Math,v2=[.866,.5],V5=[12,20],$5=[new Ne(8747584),new Ne(14206592)];function j5(e,t,n,o=.045){let r=[],s=new Float32Array(e.length/3).fill(NaN),a=m=>{if(s[m]!==s[m]){let f=e[m*3+1];s[m]=f>Rt[1]+1.2?9:f-(n(e[m*3],e[m*3+2])??f-9)}return s[m]},i=0;for(let m=0;m<t.length;m+=3){let f=[t[m],t[m+1],t[m+2]],h=f.map(a);if(Tr(...h)>.012||vs(...h)<.012)continue;let c=[];for(let M=0;M<3;M++){let S=f[M],_=f[(M+1)%3],p=h[M]-.012,z=h[(M+1)%3]-.012;if(p<0==z<0)continue;let b=p/(p-z);c.push([0,1,2].map(k=>e[S*3+k]+b*(e[_*3+k]-e[S*3+k])))}if(c.length<2)continue;let[d,l,u]=f.map(M=>[e[M*3],e[M*3+1],e[M*3+2]]),v=l.map((M,S)=>M-d[S]),x=u.map((M,S)=>M-d[S]),E=v[1]*x[2]-v[2]*x[1],w=v[0]*x[1]-v[1]*x[0],y=hs(E,w);if(y<1e-9)continue;E/=y,w/=y;let g=hs(c[1][0]-c[0][0],c[1][2]-c[0][2]);for(i+=g;i>=o;i-=o){let M=g?Tr(1,vs(0,1-i/g)):0;r.push([c[0][0]+M*(c[1][0]-c[0][0]),c[0][2]+M*(c[1][2]-c[0][2]),E,w])}}return r}function x2(e,t,n,o=!1){let{rand:r,blade:s,sown:a}=ps(8271,o),i=j5(e.geometry.attributes.position.array,e.geometry.index.array,t,o?.085:.044);for(let[f,h,c,d]of i){let l=hs(f-Rt[0],h-Rt[2]),u=Tr(1,vs(0,(l-.75)/.8)),v=c*v2[0]+d*v2[1],x=1+(r()<.45+.55*u?1:0)+(r()<.55*u?1:0);if(!(r()<.26*(1-u)))for(let E=0;E<x;E++){let w=.004+.05*r()*r(),y=.05*(r()-.5),g=f+c*w-d*y,M=h+d*w+c*y,S=t(g,M);if(S==null)continue;let _=r()<.16+.34*u?-1:1,p=(r()-.5)*1.5,z=hs(_,p),b=(c*_-d*p)/z,k=(d*_+c*p)/z,A=(.06+.075*r()+.05*u*r())*(_<0?.85:1),H=(.006+.0048*r())*(o?1.3:1);s(g,S-.012,M,b,k,A,H,A*(.4+.55*r()),r()<.015?$5:v+.5*(r()-.5)>.05?kr(g,M,.62*r()):t0,Tr(.3,h2(A)*.5),!0)}}for(let f=0,h=o?44:120;f<h;f++){let c=6.2832*r(),d=.55+1.42*r()**.7,l=Rt[0]+d*Math.cos(c),u=Rt[2]+d*Math.sin(c),v=3+(r()*3|0),x=6.2832*r(),E=r();for(let w=0;w<v;w++){let y=x+(w/v-.5)*2.4+.3*r(),g=l+.035*Math.cos(y),M=u+.035*Math.sin(y),S=t(g,M),_=(.075+.085*E)*(.75+.5*r());S!=null&&s(g,S-.012,M,Math.cos(y),Math.sin(y),_,(.007+.005*r())*(o?1.3:1),_*(.45+.5*r()),kr(g,M,.75*r()),Tr(.3,h2(_)*.5),!0)}}let m=a(n,"root_grass",V5);return m.userData.points=i.length,m}function g2(e,t){let n=e.geometry.attributes.position,o=e.geometry.attributes.color;for(let r=0;r<n.count;r++){let s=n.getY(r);if(s>Rt[1]+.9)continue;let a=t(n.getX(r),n.getZ(r));if(a==null)continue;let i=Tr(1,vs(0,(hs(n.getX(r)-Rt[0],n.getZ(r)-Rt[2])-.5)/.6));o.setW(r,Tr(1,vs(0,(s-a)/(.13+.07*i))))}o.needsUpdate=!0}var w2=e=>[[7314e3,11586674],[6525512,9680990]].map(([t,n])=>[new Ne(t).multiplyScalar(1+.5*e),new Ne(n).multiplyScalar(1+.7*e)]),K5=w2(.42),X5=w2(.06),{min:y2,max:ml,sin:Y5,cos:Z5,sqrt:Q5,PI:J5}=Math,Ea={f:[-3.1,3.2],r:[-3.2,2.6]};function eg(e,t,n){let{things:o,feet:r,edge:s}=Gi(e,t),a=y2(1,ml(0,(n-.07)/.1));return o<.015||s>.16||!a?0:a*(.66+.34*y2(1,ml(0,(s+.3)/.55)))*(r<0?.55:1)}function b2(e,t,n=!1){let{rand:o,blade:r,sown:s}=ps(7841,!0),a=n?8200:14500;for(let i=0;i<a;i++){let m=Fe.x+Ea.f[0]+(Ea.f[1]-Ea.f[0])*o(),f=Fe.z+Ea.r[0]+(Ea.r[1]-Ea.r[0])*o(),h=2*J5*o(),c=o(),d=o(),l=o(),u=o(),v=e(m,f),x=v==null?0:eg(m,f,v);if(!x||u>1.1-4*ml(0,Gi(m,f).edge))continue;let E=x*(.065+.065*d);r(m,v-.006,f,Z5(h),Y5(h),E,(.0064+.005*d)*(n?1.4:1),E*(.36+.6*l),(Gi(m,f).edge<-.24+.16*u?K5:X5)[c>.45?0:1],.3*Q5(E),!0)}return s(t,"camp_grass")}var S2=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var tg=fo.has("house"),M2={front:4.24,rear:4.28};function E2(e,t,n,o,r,s,a){let i=f=>new t.Color(...f.map(h=>h/255)).convertSRGBToLinear(),m={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:i(n.lit_srgb)},uFrontLit:{value:i(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:i(n.shade_srgb)},uRearShade:{value:i(n.rear_shade_srgb)},uPlasterMedian:{value:i(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:o,uPlasterLive:a,uWallSun:jn,uNoSun:jo,uLimeTile:Jr.lime,uWallTile:mt,uShMatrix:r.matrix,uShMap:r.map,uShNear:r.near,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:jt.rect,uHwOpenSpan:jt.span,uHwOpenNo:jt.no,uHwOpenKind:jt.kind};Ka.sun=o,Ka.live=a,e.onBeforeCompile=f=>{Object.assign(f.uniforms,m),f.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+hi+ii+Zn+dd+ea+S2+fd+Sc+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+f.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${md}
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
      ${tg?`{




        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${M2.rear},${M2.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var og={z:.958,top:4.55},ng={z:.99,top:4.538};function _2({v:e,tri:t,grain:n}){let o=Ho[0],r=(o.x[0]+o.x[1])/2,s=9794382,a=7096885,i=(d,l,u,v,x)=>{t(d,l,u,x),t(d,u,v,x)};function m(d,l,u,v,x,E,w,y,g,M,S=!1){let _=b=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,A])=>{let H=k*x/2,P=A*E/2,L=d(l+H,u+P,v+b);return L.uv=S?[P+u,H+l+b,.8]:[H+l,P+u+b,.8],L}),p=_(0),z=_(w);n(b=>b.uv),i(...z,y),i(...p.slice().reverse(),g);for(let b=0;b<4;b++){let k=(b+1)%4;i(p[b],p[k],z[k],z[b],b===2?M:g)}n(null)}function f(d,l){let u=-6.91+.558*l,v=4.218,x=.683*l,E=(p,z=0)=>{let b=.043-z;return[d(u-b,v+z,p),d(u+b,v+z,p),d(u+b,v+.144,p),d(u-b,v+.144,p)]},w=E(.01),y=E(.244),g=E(.25,.005);for(let p of[0,1,3]){let z=(p+1)%4;n(b=>[b.z+x,(p?b.y:b.x)+.59*x,.8]),i(w[p],w[z],y[z],y[p],a),i(y[p],y[z],g[z],g[p],s)}let M=.33*Math.sin(l*2.64);n(p=>{let z=p.x-r-u,b=z/.038+M;return[x+1.6*z,.37*x+.87*(p.y-v)-.016*b*b,.9]});let S=g[0],_=g[3];for(let p=1;p<=4;p++){let z=g[0].clone().lerp(g[1],p/4),b=g[3].clone().lerp(g[2],p/4);i(S,z,b,_,s),S=z,_=b}n(null)}function h(){let d=(l,u,v)=>e(r+l,u,o.hinge[1]+v);for(let l=0;l<23;l++)f(d,l);c(e,og)}function c(d,{z:l,top:u}){let v=-5.355,x=0;for(;v<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(x*2.39)),8.285-v),w=u+.006*Math.sin(x*1.73),y=.004*Math.sin(x*3.1+.6);m(d,v+E/2,(w+u-.08)/2,l-.03+y,E+.001,w-u+.08,.03,[10324588,10982517,9732452][x%3],8219731,11574396),v+=E,x++}m(d,1.465,u-.041,l-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>c((d,l,u)=>e(2.93-d,l,-7.025-u),ng)}}function z2(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var An={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},_a={v:.508,height:.056,run:.42};function k2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,s=new Set;for(let i=0;i<o.count;i+=3){let m=[o.getX(i),o.getX(i+1),o.getX(i+2)],f=m.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&n.getY(h)>.74&&n.getY(h)<.775);m.forEach(h=>(f?r:s).add(h))}let a=0;for(let i of r)if(!s.has(i)){let m=t.getX(i),f=t.getY(i),h=t.getZ(i),c=f+.8167*Math.abs(h+3.5125)-8.057,d=Math.min(1,Math.max(0,m<0?-4.98-m:m-7.91)/.4);n.setXY(i,h*_a.run,_a.v+_a.height*Math.min(1,Math.max(0,d>.9?.5+c*3.2:d*.5))),a++}return{count:a,shared:r.size-a}}function T2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=d=>{let l=t.getX(d),u=t.getY(d),v=t.getZ(d);return(l<An.x[0]||l>An.x[1])&&u>An.y[0]&&u<An.y[1]&&v>An.z[0]&&v<An.z[1]},s=d=>t.getX(d)>7.89&&t.getY(d)>.004&&t.getY(d)<.09&&t.getZ(d)>-5.85&&t.getZ(d)<-4.57,a=d=>t.getX(d)>7.88&&t.getX(d)<7.915&&t.getZ(d)>.705&&t.getZ(d)<.74&&t.getY(d)>3.9&&t.getY(d)<4.74,i=new Set,m=new Set,f=0,h=0;for(let d=0;d<o.count;d+=3){let l=[o.getX(d),o.getX(d+1),o.getX(d+2)];if(l.every(s)){for(let v=1;v<3;v++)o.setX(d+v,l[0]);f++}if(l.every(a)){for(let v=1;v<3;v++)o.setX(d+v,l[0]);h++}let u=l.every(r)?i:m;l.forEach(v=>u.add(v))}let c=0;for(let d of i)if(!m.has(d)){let l=t.getX(d),u=t.getY(d),v=t.getZ(d);n.setXY(d,(l+v)*_a.run,_a.v+_a.height*(u-An.y[0])/(An.y[1]-An.y[0])),c++}return{count:c,shared:i.size-c,planks:f,ribbons:h}}function A2(e,t,n,o=[],r=!1){let s=(w,y,g)=>new e.Vector3(w,y,g),a=[],i=[],m=[],f=null;function h(w,y,g,M){let S=new e.Color(M);for(let _ of[w,y,g])a.push(_.x,_.y,_.z),i.push(S.r,S.g,S.b),f?m.push(...f(_)):m.push(0,0,0)}function c(w,y,g,M){let S=y.clone().sub(w).normalize(),_=S.clone().cross(Math.abs(S.z)<.9?s(0,0,1):s(0,1,0)).normalize(),p=S.clone().cross(_),z=b=>_.clone().multiplyScalar(g*Math.cos(b*Math.PI/3)).addScaledVector(p,g*Math.sin(b*Math.PI/3));for(let b=0;b<6;b++){let k=z(b),A=z(b+1),H=w.clone().add(k),P=y.clone().add(k),L=w.clone().add(A),C=y.clone().add(A);h(H,L,P,M),h(L,C,P,M),h(y,P,C,M)}}function d(w){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(a,3)),y.setAttribute("color",new e.Float32BufferAttribute(i,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});y.setAttribute("mill",new e.Float32BufferAttribute(m,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=S=>{S.uniforms.uWoodTile=mt,S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),S.fragmentShader=Kt+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.55,max(length(dFdx(vMill)),length(dFdy(vMill)))),vMill.z);`)},t(g),fa(g);let M=new e.Mesh(y,g);return M.name=w,M.userData.doorHardware=!1,M.userData.houseWarp=!0,M.userData.keepPainted=!0,M.receiveShadow=!0,n.add(M),M}let l=w=>{let y=w.geometry.boundingBox;return y.max.x-y.min.x<y.max.z-y.min.z?"gable":y.min.z>-3.52?"front":"rear"},u=0;function v(w,y,g,{door:M,pair:S,wall:_,underEave:p,sunk:z=0}){let b=y/2,k=g/2,A=M?.092:.066,H=[4601385,11045210,7760717,11835493,5589042];function P(T,B,D,W,U,q,K,$=H){let j=U/2,oe=Math.min(.011,j*.42),Y=[[-j,q],[-j,K-oe],[-j+oe,K],[j-oe,K],[j,K-oe],[j,q]],ne=++u*.381;function ee(ae){return Y.map(([te,I])=>{let Z=T?w(B+te,D+ae,I):w(B+ae,D+te,I);return Z.boardUV=[ae+ne,te+I*.46+ne*.37,1],Z})}let re=ee((T?-1:1)*W/2),le=ee((T?1:-1)*W/2);f=ae=>ae.boardUV;for(let ae=0;ae<5;ae++)h(re[ae],re[ae+1],le[ae],$[ae]),h(le[ae],re[ae+1],le[ae+1],$[ae]),ae>0&&ae<5&&(h(re[0],re[ae],re[ae+1],6047541),h(le[0],le[ae],le[ae+1],7559744));f=null}let L=[3615524,7821113,5325358,8874305,4272676],C=b+(M?.006:-.025),R=2*(C+A);for(let T of[-1,1]){let B=T*(C+A/2);P(!0,B,0,g,A,-.028,.053-z),P(!0,T*(C+.008),0,g,.016,.049,.067,L);for(let D of[k-.072,.082-k])c(w(B,D,.05),w(B,D,.058),.007,5193004)}if(p)_==="front"?(P(!1,0,k+.028,R,.056,-.026,.065),u+=2,P(!1,0,k+.064,R+.056,.022,.008,.094,L)):(u+=3,P(!1,0,k+.069,R+.104,.022,.008,.118,L));else{if(P(!1,0,k+.031,R,.062,-.026,.064),P(!1,0,k+.069,R+.044,.018,-.019,.077,L),P(!1,0,k+.095,R+.106,.034,-.025,M?.16:.108),S&&P(!0,0,0,g,.082,-.012,.063),M||S)return;P(!1,0,k+.117,R+.119,.013,.008,.116,L)}for(let T of[-k*.685,k*.67]){let B=C-.011;c(w(B,T-.042,.071),w(B,T+.042,.071),.012,5784622),c(w(B,T+.028,.071),w(B,T+.043,.071),.013,12095838)}if(_==="front"){P(!1,0,-k-.026,R,.055,-.026,.053);return}P(!1,0,-k-.063,R-.071,.072,-.032,.054,L),P(!1,0,-k-.015,R+.102,.049,-.036,.157),P(!1,0,-k-.047,R+.067,.017,.021,.135,L);for(let T of[-1,1]){let B=T*(b-.053),D=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],W=K=>D.map(([$,j])=>w(B+K*.025,$-k,j)),U=W(-1),q=W(1);for(let K=1;K<U.length;K++)h(U[K-1],q[K-1],U[K],5323305),h(q[K],q[K-1],U[K],6769974),K>1&&(h(U[0],U[K-1],U[K],5654063),h(q[0],q[K-1],q[K],8480330))}}let x=_2({v:s,tri:h,grain:w=>{f=w}}),E={};for(let w of[...o].sort((y,g)=>l(y).localeCompare(l(g)))){let H=function(L,C,R,T,B){let D=R*.5,W=[[-T,-.003],[-T,B-.005],[-T*.65,B],[T*.65,B],[T,B-.005],[T,-.003]],U=W.map(([$,j])=>L?A(C+$,-D,j):A(-D,C+$,j)),q=W.map(([$,j])=>L?A(C+$,D,j):A(D,C+$,j)),K=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let $=0;$<5;$++)h(U[$],U[$+1],q[$],K[$]),h(q[$],U[$+1],q[$+1],K[$])},y=l(w),g=E[y]??={start:a.length/3,count:0};if(!g.count&&r&&y!=="gable"){y==="front"?x.porch():x.rear();let L=Ho[y==="front"?0:1];v((C,R,T)=>s((L.x[0]+L.x[1])/2+L.side*C,(L.y[0]+L.y[1])/2+R,L.hinge[1]+L.side*T),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:y==="rear"?.035:0})}let M=w.geometry.boundingBox,S=M.getCenter(s()),_=M.getSize(s()),p=_.z>_.x,z=p?s(Math.sign(S.x-1.47),0,0):s(0,0,Math.sign(S.z+3.52)),b=s(0,1,0).cross(z),k=Math.max(_.x,_.z),A=(L,C,R)=>S.clone().addScaledVector(b,L).addScaledVector(z,R).setY(S.y+C);c(A(-.038,.005,.036),A(.022,.005,.036),.009,6705206),c(A(.018,.005,.036),A(.03,.028,.04),.01,11962696),H(!0,0,.94*_.y,.016*k,.026),H(!1,0,.91*k,.009*_.y,.02);for(let L of[-1,1])H(!0,L*.452*k,.94*_.y,.012*k,.022),H(!1,L*.462*_.y,.92*k,.008*_.y,.023);y==="rear"&&S.y<2.4&&S.x>3?S.x<4.666&&v((L,C,R)=>A(L-k*.5,C,R),2*k,_.y,{pair:!0}):v(A,k,_.y,{wall:y,underEave:!p&&S.y>2.4}),g.count=a.length/3-g.start}a.length&&(d("window_beads").userData.sashRanges=E)}var{sin:Wo,cos:Ar,PI:en,min:za,max:o0,hypot:R2}=Math,pl=2*en,B2=100,D2=200,rg={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},qe=rg,hl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},C2=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function P2(e,t){let[n,o]=C2(t),r=(f,h,c)=>[t.x[0]+f,t.y[0]+h,t.hinge[1]+t.side*c],s=[],a=e.count;e.shift=f=>{let h=r(...f);return s.push(h),h};function i(f,h){let c=e.index.length,d=r(...f);h();let l=0;for(let u=c;u<e.index.length;u+=3){let[v,x,E]=[0,1,2].map(w=>s[e.index[u+w]-a].map((y,g)=>y-d[g]));l+=v[0]*(x[1]*E[2]-x[2]*E[1])+v[1]*(x[2]*E[0]-x[0]*E[2])+v[2]*(x[0]*E[1]-x[1]*E[0])}if(l<0)for(let u=c;u<e.index.length;u+=3){let v=e.index[u+1];e.index[u+1]=e.index[u+2],e.index[u+2]=v}}function m(f,[h,c],d,l,{r:u=.005,id:v=1,kind:x=qe.wood,edges:E=[x,x],rows:w=4,dip:y=0,ends:g=!0}={}){let M=(d[0]+d[1])/2,S=(d[1]-d[0])/2,_=(h+c)/2,p=(P,L)=>y&&L>M?y*o0(0,1-((P-_)/(.4*(c-h)))**2)**2:0,z=(P,L,C)=>{let R=L-p(P,L);return f==="y"?[L,P,C]:[P,R,C]},b=u>0,k=b?[[[d[0]+u,l[1]],[d[1]-u,l[1]],x],[[d[1]-u,l[1]],[d[1],l[1]-u],qe.arris],[[d[1],l[1]-u],[d[1],l[0]+u],E[1]],[[d[1],l[0]+u],[d[1]-u,l[0]],qe.arris],[[d[1]-u,l[0]],[d[0]+u,l[0]],x],[[d[0]+u,l[0]],[d[0],l[0]+u],qe.arris],[[d[0],l[0]+u],[d[0],l[1]-u],E[0]],[[d[0],l[1]-u],[d[0]+u,l[1]],qe.arris]]:[[[d[0],l[1]],[d[1],l[1]],x],[[d[1],l[1]],[d[1],l[0]],E[1]],[[d[1],l[0]],[d[0],l[0]],x],[[d[0],l[0]],[d[0],l[1]],E[0]]],A=([P,L])=>[za(d[1]-u,o0(d[0]+u,P)),za(l[1]-u,o0(l[0]+u,L))],H=b?[[h,h+u,1,0],[h+u,c-u,w],[c-u,c,1,1]]:[[h,c,w]];e.id=v,i(z(_,M,(l[0]+l[1])/2),()=>{for(let[P,L,C]of k)for(let[R,T,B,D]of H)e.net(B,1,(W,U)=>{let q=[P[0]+(L[0]-P[0])*W,P[1]+(L[1]-P[1])*W],K=R+(T-R)*U;(D===0&&U===0||D===1&&U===1)&&(q=A(q)),e.put(z(K,...q),K-_,q[0]-M,D===void 0?C:qe.arris)});if(g)for(let P of[h,c])e.net(1,1,(L,C)=>e.put(z(P,d[0]+u+L*2*(S-u),l[0]+u+C*(l[1]-l[0]-2*u)),L*2*S,C*(l[1]-l[0]),qe.end));if(g){let P=e.index.length;for(let L=P-6;L<P;L+=3){let C=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=C}}})}return{W:n,H:o,at:r,solid:i,stock:m}}function L2(e,t,n){let{a:o,y:r,w:s,tall:a}=e,i=s+n;if(!a)return Array.from({length:t+1},(h,c)=>[o+i*Ar(c/t*pl),r+i*Wo(c/t*pl)]);let m=Array.from({length:t-5},(h,c)=>[o+i*Ar(c/(t-6)*en),r+.04+i*Wo(c/(t-6)*en)]),f=r-a-n;return[...m,m.at(-1),[o-i,f],[o-i,f],[o+i,f],[o+i,f],m[0]]}function ag(e,t,n){let o=hl[t.id],{W:r,H:s,solid:a,stock:i}=P2(e,t),m=-cc,f=0;o.planks.forEach((x,E)=>{let w=E===o.planks.length-1,y=w?r:f+x,g=.0011*Wo(E*2.4+1);i("y",[.004,s],[f,y],[m-g,g],{r:n?.0058:0,id:E+1,edges:[E?qe.dark:qe.wood,w?qe.wood:qe.dark],rows:4}),f=y});for(let[x,E]of o.straps.entries()){i("a",[.046,r-.046],[E-o.ledge,E+o.ledge],[m-.03,m+.001],{r:n?.009:0,id:8+x,rows:4});let w=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],y=n?w:w.filter((g,M)=>[0,1,4,6,9,11,13].includes(M));if(e.id=20+x,a([.11,E,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(y.length-1,1,(M,S,_,p)=>{let[z,b]=y[p],k=za(.0042,b*.45),A=.0062-.0016*z/.23,H=n?[[-b,-.002],[-b+k,A],[0,A+(z>.176?.0036:.0012)],[b-k,A],[b,-.002]][g+_]:[_?b:-b,.005];e.put([z,E+H[0],H[1]],z,H[0],qe.iron)})}),a([0,E,0],()=>e.turned([0,E,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],qe.iron,n?8:5)),n)for(let g of[.046,.118])a([g,E,.004],()=>e.turned([g,E,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],qe.iron,7));if(n)for(let g=0;g<5;g++){let M=.105+g*(r-.21)/4;a([M,E,m-.029],()=>e.turned([M,E,m-.029],[0,0,-1],[[0,.008],[.0046,0]],qe.iron,6))}}let{light:h}=o,c=n?h.tall?30:28:14;for(let[x,E]of[[.001,1],[m-.001,-1]]){e.id=30+E;let w=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],y=0,g=w.map(([p])=>L2(h,c,p));a([h.a,h.y,x],()=>e.net(w.length-1,g[0].length-1,(p,z,b,k)=>{b||(y=k?y+R2(w[k][0]-w[k-1][0],w[k][1]-w[k-1][1]):0),e.put([...g[k][b],x+E*w[k][1]],p*(h.tall?1.05:.75),y,qe.turned)}));let M=L2(h,c,.001),S=x+E*.003;a([h.a,h.y,x-E*.02],()=>{let p=e.put([h.a,h.y,S],0,0,qe.pane),z=M.map(([b,k])=>e.put([b,k,S],b-h.a,k-h.y,qe.pane));for(let b=1;b<z.length;b++)e.index.push(p,z[b-1],z[b])});let _=(p,z,b)=>i(p,z,[b-.0055,b+.0055],E>0?[S-.002,S+.0105]:[S-.0105,S+.002],{r:n?.003:0,id:40,kind:qe.turned,rows:1,ends:!1});h.tall?(_("y",[h.y-h.tall,h.y+.04+h.w],h.a),_("a",[h.a-h.w,h.a+h.w],h.y+.012)):(_("y",[h.y-h.w,h.y+h.w],h.a),_("a",[h.a-h.w,h.a+h.w],h.y))}let[d,l]=o.hand;for(let[x,E]of[[.001,1],[m-.001,-1]]){e.id=50;let w=(y,g)=>1+(g<.45?(o.ring?.115:.05)*Ar((o.ring?4:6)*y):0);if(a([d,l,x],()=>e.turned([d,l,x],[0,0,E],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],qe.iron,n?20:8,w)),n){let y=l-.118;a([d,y,x],()=>e.turned([d,y,x],[0,0,E],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],qe.iron,18,g=>1/R2(Ar(g)/.62,Wo(g)/1.25)*1)),a([d,y,x],()=>e.turned([d,y+.006,x+E*.0046],[0,0,E],[[0,.0058],[2e-4,0]],qe.dark,10)),a([d,y,x],()=>e.net(1,1,(g,M)=>e.put([d+(g-.5)*(.004+.004*(1-M)),y-.013+M*.018,x+E*.0048],0,0,qe.dark)))}if(e.id=50+B2,a([d,l,x+E*.019],()=>e.turned([d,l,x+E*.019],[0,0,E],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],qe.iron,n?12:6)),o.ring){let g=n?20:10,M=Array.from({length:g+1},(S,_)=>{let p=_/g*pl+en/2;return[d+.046*Ar(p),l-.046+.006+.046*Wo(p),x+E*(.03-.012*(1-Wo(p)))]});a([d,l-.046,x+E*.03],()=>e.cord(M,S=>.0056+.0026*Wo(en*S)**4,qe.iron,n?6:4,null,[0,0,1]))}else{let y=n?15:6,g=Array.from({length:y+1},(M,S)=>{let _=S/y,p=o0(0,_-.8)/.2;return[d-.15*za(_/.8,1)-.013*Wo(p*en*.9),l+.01*Wo(_*en)-.005*_-.016*(1-Ar(p*en*.9)),x+E*(.034+.01*Wo(za(1,_*2.2)*en/2))]});a([d-.07,l,x+E*.04],()=>e.cord(g,M=>M<.001||M>.999?4e-4:.0118-.0052*M+.0022*Wo(en*za(1,M/.8))**2,qe.iron,n?8:5,M=>1+.16*Ar(2*M),[0,0,1]))}}let u=m-.003,v=l+.064;if(i("a",[r-.315,r-.031],[v-.0085,v+.0085],[u-.0085,u],{r:n?.0022:0,id:60+D2,kind:qe.iron,rows:2}),e.id=61,n){a([r-.315,v,m],()=>e.turned([r-.305,v,m],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],qe.iron,12));let x=r-.165;a([x,v+.012,m-.008],()=>e.cord([[x,v-.024,m+.002],[x,v-.024,m-.012],[x,v-.016,m-.0185],[x,v+.032,m-.0185],[x,v+.04,m-.012],[x,v+.04,m+.002]],.0048,qe.iron,6,null,[1,0,0]))}}function sg(e,t,n){let o=hl[t.id],{W:r,solid:s,stock:a}=P2(e,t),i=-cc,m=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:qe.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[m-.038,m+.034],[r-.0275,r-.024],[i-.036,i-.004],{r:.001,id:71,kind:qe.iron,rows:1}),a("y",[m-.02,m-.009],[r-.04,r-.026],[i-.03,i-.003],{r:.002,id:71,kind:qe.iron,rows:1}),s([r-.038,m,i-.016],()=>e.cord([[r-.036,m-.014,i-.016],[r-.043,m-.008,i-.016],[r-.046,m+.006,i-.016]],h=>.0045-.0015*h,qe.iron,5,null,[0,0,1])));let f=Ua[t.id];e.shift=h=>h,Df(e,f,t.side,n)}function W2(e,t,n){let o=Qr();t(o,e,!0);let r=o.index.length;t(o,e,!1);let s=o.geometry(),a=s.index.array,i=new we(a.slice(0,r),1),m=new we(a.slice(r),1);return s.setIndex(i),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:i,far:null,on:"near",fine:[{error:n,index:m}]}}}var ig=e=>W2(e,ag,.006),cg=e=>W2(e,sg,.006),lg=`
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
${Cf}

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

`;function H2(e,t,n,o){let r=hl[e.id],[s,a]=C2(e),i=Ua[e.id],m=(l,u,v,x)=>({value:new ft(l,u,v,x)}),f=new ut({name:n?"door "+e.id+" still":e.paint}),h={uDoorAt:m(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new ze(s,a)},uDoorLight:m(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:m(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new ze(...r.straps)},uDoorPale:{value:new X(...r.pale)},uDoorDeep:{value:new X(...r.deep)},uDoorLamp:{value:new X(i.x,i.y,i.z)},uDoorMoves:o};f.onBeforeCompile=l=>{Object.assign(l.uniforms,h,{uWoodTile:mt}),l.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${B2}.?0.:own<${D2}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),l.fragmentShader=ea+Kt+lg+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},f.customProgramCacheKey=()=>"the doors",t(f);let c=f.onBeforeCompile,d=f.customProgramCacheKey.bind(f);return f.onBeforeCompile=(l,u)=>{c(l,u),l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},f.customProgramCacheKey=()=>d()+"-doors",fa(f,.744,"(1.-smoothstep(.02,.20,uDoorMoves.x))"),f}function N2(e,t,n,o){let r={value:new X},s=ig(t),a=cg(t);e.geometry.dispose(),e.geometry=s.geometry,e.material=H2(t,n,!1,r);let i=new ke(a.geometry,H2(t,n,!0,r));i.name="IQ_door_"+t.id;for(let[m,f]of[[e,s.lod],[i,a.lod]])Object.assign(m.userData,{lod:f,houseWarp:!0,keepPainted:!0,basic:m.material,doorMoves:r.value,doorHardware:m!==e}),m.receiveShadow=!0;return e.userData.beside=i,o.add(i),[e,i]}var{sin:xs,cos:n0,PI:vl,max:O2,sqrt:fg}=Math,gs=2*vl;function q2(e){let t=[],n=e()*gs,o=(s,a,i)=>{let m=fg(1-a*a);t.push([m*n0(s),a,m*xs(s),i])};o(n,.9+.08*e(),.68+.13*e());let r=6+Math.floor(e()*1.99);for(let s=0;s<r;s++)o(n+(s+.7*(e()-.5))/r*gs,-.02+.32*e(),.8+.18*e());for(let s=0;s<4;s++)o(n+.6+(s+.8*(e()-.5))/4*gs,.48+.24*e(),.77+.11*e());for(let s=0;s<2;s++)o(e()*gs,.05+.8*e(),.9+.06*e());return t}function ug(e,t,n,o,r=15){let s=0,a=0,i=0;for(let[m,f,h,c]of e){let d=O2(0,(m*t+f*n+h*o)/c);s+=d**r,d>a?(i=a,a=d):d>i&&(i=d)}return[s**(-1/r),O2(0,1-(a-i)/a/.1)]}var F2=-.42;function I2(e,t,n,o,r,s){let a=(f,h,c)=>{let d=n0(h)*n0(f),l=xs(h),u=n0(h)*xs(f),[v,x]=ug(e,d,l,u),E=1+.012*xs(9*d+5*l+e[0][3]*40)*xs(7*u-8*l+e[1][3]*50);r(d*v*E,l*v*E,u*v*E,x,c)};for(let f=0;f<n;f++)for(let h=0;h<t;h++)a((h+f%2*.5)/t*gs,F2+(vl/2-F2)*f/n,f);a(0,vl/2,n);for(let f=0;f+1<n;f++)for(let h=0;h<t;h++){let c=(h+1)%t,d=o+f*t;f%2?s.push(d+h,d+t+h,d+t+c,d+h,d+t+c,d+c):s.push(d+h,d+t+h,d+c,d+c,d+t+h,d+t+c)}let i=o+(n-1)*t,m=o+n*t;for(let f=0;f<t;f++)s.push(i+f,m,i+(f+1)%t)}var G2=`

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
`;var{sin:r0,cos:a0,PI:dg,hypot:ys,abs:xl}=Math,ar=2*dg,no=[10,-1],ka={near:620,far:1e3,last:88,big:96},V2=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],U2=9,mg=8;function pg(e,t){if(V2.some(([r,s,a])=>ys(e-r,t-s)<a))return 0;let n=e-Ye.centre[0],o=t-Ye.centre[1];return xl(n*Ye.axis[0]+o*Ye.axis[1])<3.4&&xl(o*Ye.axis[0]-n*Ye.axis[1])<.95?0:1}function $2(e,t,n=()=>!1,o=!1,r=null){let s=7610,a=()=>{s=s+1831565813|0;let z=Math.imul(s^s>>>15,1|s);return z=z+Math.imul(z^z>>>7,61|z)^z,((z^z>>>14)>>>0)/4294967296},i=[],m=[],f=[],h=[],c=[],d=[],l=(z,b)=>{let k=e(z,b);return k??null},u=0,v=0;function x(z,b,k,A,H=.72,P=!1,L=!1){let C=l(z,b),R=a()*.3,T=.62+.28*a(),B=.56+.34*a(),D=(u*.618034+.21)%1,W=q2(a);if(C===null||C<t-.34||C>t+.3||n(z,b,k)||!L&&!pg(z,b)||d.some(([ne,ee,re])=>ys(z-ne,b-ee)<H*(k+re)))return!1;if(d.push([z,b,k]),P)return u++,!0;let U=k>.115,q=k>.06,K=U?o?26:34:q?o?12:22:o?8:12,$=U?o?8:13:q?o?5:8:o?3:5,j=a0(A),oe=r0(A),Y=i.length/3;return I2(W,K,$,Y,(ne,ee,re,le)=>{let ae=k*ne,te=k*T*re,I=z+j*ae-oe*te,Z=b+oe*ae+j*te,F=C-(L?.3:.24)*k+k*B*(ee+R*ne*.5);i.push(I,F,Z),m.push(k),f.push(D,le),h.push(F-(l(I,Z)??C))},c),u++,U&&v++,!0}let E=z=>{let b=a0(z),k=r0(z),A=12,H=12;for(;H<60;){let P=l(no[0]+b*H,no[1]+k*H);if(P===null||P<t)break;A=H,H+=.4}if(H>=60)return null;for(let P=0;P<9;P++){let L=(A+H)/2,C=l(no[0]+b*L,no[1]+k*L);C!==null&&C>=t?A=L:H=L}return[no[0]+b*A,no[1]+k*A]},w=r?[-1,1].map(z=>Math.atan2(r.z+z*3.1-no[1],r.x+1.4-no[0])):[],y=z=>w.slice(0,2).some(b=>xl(Math.atan2(r0(z-b),a0(z-b)))<.26);for(let z=0;z<U2;z++){let b=(z+.5+.62*(a()-.5))/U2*ar;(!r||!y(b))&&w.push(b)}for(let z of w){let b=E(z),k=E(z+.015);if(!b||!k)continue;let A=ys(k[0]-b[0],k[1]-b[1])||1,H=[(k[0]-b[0])/A,(k[1]-b[1])/A],P=[H[1],-H[0]],L=Math.atan2(H[1],H[0]),C=(D,W)=>[b[0]+H[0]*D+P[0]*W,b[1]+H[1]*D+P[1]*W],R=.135+.055*a(),T=a()<.5?-1:1,B=-.2+.2*a();if(x(...C(0,B),R,L+.8*(a()-.5))){x(...C(T*R*(1.34+.3*a()),B+.02+.16*a()),R*(.62+.22*a()),L+1.4*(a()-.5)),x(...C(-T*R*(1.2+.4*a()),B+.12+.18*a()),R*(.4+.2*a()),a()*ar),a()<.75&&x(...C(T*R*(1.9+.8*a()),.1+.4*a()),R*(.38+.22*a()),a()*ar),a()<.6&&x(...C(-T*R*(2.6+1.6*a()),.28+.5*a()),R*(.45+.25*a()),a()*ar);for(let D=0;D<7;D++){let W=(a()+a()+a()-1.5)*1.5;x(...C(W,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*ar,.9,o&&D%2>0)}}}let g=0;for(let[z,b,k]of d.filter(([,,A])=>A>.13))for(let A=0;A<mg;A++){let H=a()*ar,P=k*(.86+.75*a()),L=.009+.012*a(),C=z+a0(H)*P,R=b+r0(H)*P,T=a()*ar,B=u,D=o&&A%2>0;x(C,R,L,T,.3,D)&&(d.pop(),u=B,D||g++)}let M=(z,b)=>d.filter(([k,A])=>ys(z-k,b-A)<4),S=(z,b)=>M(z,b).length<13&&M(z,b).every(([k,A])=>M(k,A).length<14);for(let[z,b]of V2){let k=Math.atan2(b-no[1],z-no[0]);for(let A=0;A<6;A++){let H=A%3?1:-1,P=H*(.75+1.7*a()*a()),L=E(k+P/20),C=.026+.03*a(),R=-.16+.46*a(),T=a()*ar;if(L){let B=ys(L[0]-no[0],L[1]-no[1]),D=L[0]+(L[0]-no[0])/B*R,W=L[1]+(L[1]-no[1])/B*R;S(D,W)&&x(D,W,C,T,1.1,o&&A%2>0,!0)}}}let _=new We;for(let[z,b,k]of[["position",i,3],["girth",m,1],["worn",f,2],["foot",h,1]])_.setAttribute(z,new Oe(b,k));_.setIndex(c),_.computeVertexNormals();let p=new ke(_,new ut);return p.name="shore_stones",p.userData.stones=u,p.userData.boulders=v,p.userData.grit=g,p.userData.lain=d,hg(p.material,t),p}function hg(e,t){e.customProgramCacheKey=()=>"crag-dabs",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(ka.far/ka.last).toFixed(2)}, ${(ka.far/ka.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${ka.near}., ${ka.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+pu+G2+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), mix(.62, .92, smoothstep(.05, .10, vCrag.y)))), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function ws(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,f])=>f.isInterleavedBufferAttribute||f.isInstancedBufferAttribute||f.isGLBufferAttribute||!f.array||f.count!==n))return e;let o=t.map(([,f])=>({bytes:new Uint8Array(f.array.buffer,f.array.byteOffset,f.array.byteLength),size:f.itemSize*f.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),i=[],m=(f,h)=>{for(let{bytes:c,size:d}of o)for(let l=0,u=f*d,v=h*d;l<d;l++)if(c[u+l]!==c[v+l])return!1;return!0};for(let f=0;f<n;f++){let h=2166136261;for(let{bytes:d,size:l}of o)for(let u=f*l,v=u+l;u<v;u++)h=Math.imul(h^d[u],16777619);let c=(h^h>>>15)&s;for(;r[c]>=0&&!m(f,i[r[c]]);)c=c+1&s;r[c]<0&&(r[c]=i.length,i.push(f)),a[f]=r[c]}if(i.length>n*.9)return e;for(let[f,h]of t){let c=new h.array.constructor(i.length*h.itemSize);i.forEach((d,l)=>c.set(h.array.subarray(d*h.itemSize,(d+1)*h.itemSize),l*h.itemSize)),e.setAttribute(f,new we(c,h.itemSize,h.normalized))}return e.setIndex(new we(a,1)),e}function gl(e,t){let n=new We;for(let[o,r]of Object.entries(e.attributes)){let s=r.itemSize,a=new r.array.constructor(t.length*3*s);t.forEach((i,m)=>a.set(r.array.subarray(i*s,(i+3)*s),m*3*s)),n.setAttribute(o,new we(a,s,r.normalized))}return n}function j2(e,t,n,o){let r=new ke(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function K2({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new X;i(),r&&m(),ws(e.geometry);function i(){let f=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),h=f.attributes.position,c=[],d=-1e9,l=1e9;for(let E=0;E<h.count;E+=3){if([0,1,2].every(g=>(a.fromBufferAttribute(h,E+g).applyMatrix4(s),gc.old(a.x,a.y,a.z))))continue;let w=0,y=0;for(let g=0;g<3;g++)a.fromBufferAttribute(h,E+g).applyMatrix4(s),w+=a.x/3,y+=a.z/3;if(!(w>1.3&&w<3.16&&y>.62&&y<1.56)){c.push(E);continue}for(let g=0;g<3;g++)a.fromBufferAttribute(h,E+g).applyMatrix4(e.matrixWorld),d=Math.max(d,a.y),l=Math.min(l,a.y)}if(d<=-1e8)return;e.geometry.dispose(),e.geometry=gl(f,c),l-=.23;let u=d-l,v=Um(n.w,u,n.d);v.applyMatrix4(new Ee().makeBasis(n.x,new X(0,1,0),n.z).setPosition(n.at.x,l+u/2,n.at.z)),v.applyMatrix4(e.matrixWorld.clone().invert());let x=e.material.clone();o(x),Vm(x),j2(e,v,x,"IQ_door_step_stone")}function m(){let f=e.geometry.index?e.geometry.toNonIndexed():e.geometry,h=f.attributes.position,c=[],d=[];for(let x=0;x<h.count;x+=3){let E=0,w=0,y=0,g=1e9;for(let S=0;S<3;S++)a.fromBufferAttribute(h,x+S).applyMatrix4(s),E+=a.x/3,w+=a.y/3,y+=a.z/3,g=Math.min(g,a.y);(E>r.x[0]-.08&&E<r.x[1]+.08&&y>r.hinge[1]-.105&&y<r.hinge[1]+.035&&g>r.y[0]-.025&&w>r.y[0]+.01?d:c).push(x)}if(!d.length)return;let l=gl(f,c),u=gl(f,d);for(let x of[l,u])x.computeBoundingSphere(),x.computeBoundingBox();f!==e.geometry&&f.dispose(),e.geometry.dispose(),e.geometry=l;let v=e.material.clone();v.onBeforeCompile=e.material.onBeforeCompile,v.customProgramCacheKey=e.material.customProgramCacheKey,v.color.multiply(new Ne(...r.tint)),v.name=e.material.name+"_frame",j2(e,u,v,"IQ_rear_door_frame"),ws(u)}}function X2(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,s=[],a=new Int32Array(o.count);for(let y=0;y<o.count;y++){let g=[o.getX(y),o.getY(y),o.getZ(y)],M=g.map(S=>Math.round(S*1e4)).join();r.has(M)||(r.set(M,s.length),s.push(g)),a[y]=r.get(M)}let i=s.length,m=(y,g)=>y<g?y*i+g:g*i+y,f=new Map;for(let y=0;y<n.count;y+=3)for(let g=0;g<3;g++){let M=a[n.getX(y+g)],S=a[n.getX(y+(g+1)%3)];M!==S&&f.set(m(M,S),(f.get(m(M,S))||0)+1)}let h=[...f].filter(([,y])=>y===1).map(([y])=>[Math.floor(y/i),y%i]),c=[...new Set(h.flat())],d=new Map;for(let[y,g]of h){let M=s[y],S=s[g].map((z,b)=>z-M[b]),_=Math.hypot(...S);if(_<2*.004)continue;let p=[];for(let z of c){let b=[s[z][0]-M[0],s[z][1]-M[1],s[z][2]-M[2]],k=(b[0]*S[0]+b[1]*S[1]+b[2]*S[2])/_/_;k*_<.004||(1-k)*_<.004||Math.hypot(b[0]-k*S[0],b[1]-k*S[1],b[2]-k*S[2])<.001&&p.push(z)}p.length&&d.set(m(y,g),p)}if(!d.size)return 0;let l=[],u=[...a],v=[],x=y=>s[u[y]],E=y=>{for(let g=0;g<3;g++){let M=y[g],S=y[(g+1)%3],_=y[(g+2)%3],p=x(M),z=x(S),b=d.get(m(u[M],u[S]))||d.get(y.cut?.[g]);if(!b)continue;let k=z.map((W,U)=>W-p[U]),A=k[0]**2+k[1]**2+k[2]**2,H=W=>((s[W][0]-p[0])*k[0]+(s[W][1]-p[1])*k[1]+(s[W][2]-p[2])*k[2])/A,P=b.map(W=>[H(W),W]).filter(([W])=>W>1e-4&&W<1-1e-4).sort((W,U)=>W[0]-U[0]);if(!P.length)continue;let[L,C]=P[P.length>>1],R=o.count+l.length,T=y.cut?.[g]??m(u[M],u[S]);l.push([M,S,L]),u.push(C);let B=[M,R,_],D=[R,S,_];B.cut=[T,void 0,y.cut?.[(g+2)%3]],D.cut=[T,y.cut?.[(g+1)%3],void 0],E(B),E(D);return}v.push(y[0],y[1],y[2])};for(let y=0;y<n.count;y+=3)E([n.getX(y),n.getX(y+1),n.getX(y+2)]);let w=o.count+l.length;for(let[y,g]of Object.entries(e.attributes)){let M=g.itemSize,S=new t(new g.array.constructor(w*M),M,g.normalized);for(let _=0;_<o.count;_++)for(let p=0;p<M;p++)S.setComponent(_,p,g.getComponent(_,p));l.forEach(([_,p,z],b)=>{let k=o.count+b;for(let A=0;A<M;A++)S.setComponent(k,A,y==="position"?s[u[k]][A]:S.getComponent(_,A)*(1-z)+S.getComponent(p,A)*z)}),e.setAttribute(y,S)}return e.setIndex(new t(new(w>65535?Uint32Array:Uint16Array)(v),1)),l.length}function Y2(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(h,c)=>c),s=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<n.count;h++){let c=[n.getX(h),n.getY(h),n.getZ(h)].map(d=>Math.round(d*1e3)).join();o.has(c)?r[s(h)]=s(o.get(c)):o.set(c,h)}for(let h=0;h<t.count;h+=3){let c=s(t.getX(h));r[s(t.getX(h+1))]=c,r[s(t.getX(h+2))]=c}let a=new Map;for(let h=0;h<t.count;h+=3){let c=s(t.getX(h)),d=a.get(c)||a.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);d.n++;for(let l=0;l<3;l++){let u=t.getX(h+l);[n.getX(u),n.getY(u),n.getZ(u)].forEach((v,x)=>{d.lo[x]=Math.min(d.lo[x],v),d.hi[x]=Math.max(d.hi[x],v)})}}let i=h=>{let c=a.get(h),[d,l,u]=c.hi.map((v,x)=>v-c.lo[x]);return c.n<=24&&d<.4&&u<.4&&d>.1&&u>.1&&l>4},m=[];for(let h=0;h<t.count;h+=3)i(s(t.getX(h)))||m.push(t.getX(h),t.getX(h+1),t.getX(h+2));let f=(t.count-m.length)/3;return f&&e.setIndex(new t.constructor(new t.array.constructor(m),1)),f}var Z2={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var yl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var s0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Rr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ce={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Ta=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Q2=[],J2=e=>{Q2.push(e)},_t=e=>{for(let t of Q2)t(e);Ta&&window.parent.postMessage({isola:"v1",...e},location.origin)},bg={opening:!1};function ep(e,t,n){return new Promise(o=>{let r=null,s=!1,a=()=>{clearTimeout(i),removeEventListener("message",m),o(r)},i=setTimeout(()=>{s||a()},2500);function m(f){f.origin!==location.origin||!f.data||(f.data.isola==="ack"?(s=!0,bg.opening=!!f.data.opening):f.data.isola==="go"&&(f.data.world instanceof Blob&&(r=f.data.world),a()))}addEventListener("message",m),_t({type:"hello",glb:e,build:t,bytes:n})})}function tp(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new X),s=new Uint8Array(32),a=new X,i=new we(new Float32Array(o.count*3),3);for(let u=0;u<o.count;u++){let v=Math.round(31*o.getX(u));if(v<0||v>31)return null;o.getY(u)<.99&&(r[v].add(a.fromBufferAttribute(n,u).applyMatrix4(e.matrixWorld)),s[v]++)}if(s.some(u=>u!==8))return null;let m=new X(.006,0,.06),f=new Float32Array(32),h=new X,c=0,d=0,l=0;for(let u=0;u<r.length;u++){let v=Math.max(0,(u-2)/29),x=4*v*(1-v);r[u].multiplyScalar(1/s[u]).addScaledVector(m,wo.smoothstep(v,.9,1)),u&&(a.subVectors(r[u],r[u-1]),f[u]=f[u-1]+a.length(),a.normalize(),h.addScaledVector(a,v-d),c+=a.y*(x-l)),d=v,l=x}if(Math.abs(c)<.01)return null;for(let u=0;u<o.count;u++){let v=Math.round(31*o.getX(u));i.setXYZ(u,Math.max(0,(v-2)/29),f[v],o.getY(u))}return t.setAttribute("cord",i),{eye:r[2],sag:h.divideScalar(c),tie:m}}var op=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,np=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));
  }
`;var rp="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Kt.includes(rp))throw new Error("shore-wood: the read in wood-brush.js has changed");var i0=Kt.replace(rp,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:Lr,cos:c0,PI:bs,abs:Eo,min:yt,max:ot,hypot:Ss,floor:bl,sign:Sg}=Math,je=(e,t,n)=>new X(e,t,n),ap={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Mg=1,Eg=2,sp=3,_g=4,ip=5,zg=6,cp=7,lp=8,fp=9,up=10,kg=11,Tg=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Ag={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Aa=e=>e<=0?0:e>=12?13:e+.5,Rg=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],dp=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Es=(e,t)=>{if(e<0){let o=Es(0,t),r=Es(1,t);return o.map((s,a)=>2*s-r[a])}if(e>12){let o=Es(12,t),r=Es(11,t);return o.map((s,a)=>2*s-r[a])}if(e===0||e===12){let o=Ag[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Tg[Eo(e-6)][t];return[Rg[e],n[0],n[1]]},Lg=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Es(o-1,t))),No=(e,t)=>{let n=yt(12.99999,ot(0,t*13)),o=yt(11,ot(0,n<1.5?0:bl(n-.5))),r=Aa(o),s=Aa(o+1),a=s-r,i=(n-r)/a,m=Lg[e],f=(h,c)=>{let d=h?Aa(h)-Aa(h-1):1.5,l=h<12?Aa(h+1)-Aa(h):1.5,u=(m[h+1][c]-m[h][c])/d,v=(m[h+2][c]-m[h+1][c])/l;return(u*l+v*d)/(d+l)};return[0,1,2].map(h=>{let c=m[o+1][h],d=m[o+2][h],l=f(o,h)*a,u=f(o+1,h)*a,v=i*i,x=v*i;return(2*x-3*v+1)*c+(x-2*v+i)*l+(3*v-2*x)*d+(x-v)*u})},Hg=(e,t)=>e<0?No(0,t).map((n,o)=>2*n-No(1,t)[o]):e>6?No(6,t).map((n,o)=>2*n-No(5,t)[o]):No(e,t),Ln=(e,t)=>{let n=yt(5,bl(t)),o=t-n,r=[-1,0,1,2].map(s=>Hg(n+s,e));return[0,1,2].map(s=>dp(r[0][s],r[1][s],r[2][s],r[3][s],o))},_s=(e,t)=>{let o=Ln(ot(0,e-.004),t),r=Ln(yt(1,e+.004),t),s=Ln(e,ot(0,t-.05)),a=Ln(e,yt(6,t+.05)),i=je(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return je(a[0]-s[0],a[2]-s[2],a[1]-s[1]).cross(i).normalize().multiplyScalar(-1)},wl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;No(4,r)[0]<e?t=r:n=r}return(t+n)/2},Hr=.027,l0=(e,t,n=Hr)=>{let o=Ln(e,t),r=_s(e,t);return je(o[0]-r.x*n,o[2]-r.y*n,ot(.004,o[1]-r.z*n))},Ms=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;No(6,r)[0]<e?t=r:n=r}return No(6,(t+n)/2)},wt={x:.48,w:.05,y:.058,t:.0175},mp=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],pp=wt.y+wt.t+.018;function hp(e=!1){let{put:t,index:n,mesh:o}=ta(je(1,1,1),e,900),[r,s]=ap.c,[a,i]=ap.axis,m=(w,y)=>y?je(w.x*a-w.z*i,w.y,w.x*i+w.z*a):je(r+w.x*a-w.z*i,.02+w.y,s+w.x*i+w.z*a),f=(w,y,g,M,S)=>S?n.push(w,g,y,w,M,g):n.push(w,y,g,w,g,M),h=(w,y)=>w*20+y,c=(w,y,g=0)=>{let M=ot(0,yt(1,(Ms(ot(-1.2,yt(1.2,w)))[2]-y)/.2)),S=y<wt.y-.01?.3*ot(0,1-ot(0,Eo(Eo(w)-wt.x)-wt.w)/.07):0,_=.26*ot(0,yt(1,(Eo(w)-.8)/.25));return ot(.25,1-.38*M-S-_*(.4+.6*M))},d=e?26:46,l=.0062;for(let w of[1,-1])for(let y=0;y<6;y++)for(let g of[0,1]){let M=e?[0,.5,1]:[0,.33,.67,1],S=[],_=g?[...M.map(p=>[p,-Hr-l*.8*(1-p),0]),[1,-Hr-l*.8,1]]:[[0,-.001,1],[0,l-.0014,1],...M.map(p=>[p+(p?0:.02),l*(1-p),0])];for(let[p,z,b]of _){let k=[];for(let A=0;A<=d;A++){let H=A/d,P=H,L=yt(6,y+p),C=Ln(P,L),R=_s(P,L),T=yt(1,yt(P,1-P)*14),B=g?z:z*T,D=je(C[0]+R.x*B,C[2]+R.y*B,ot(g?.003:0,C[1]+R.z*B)),W=je(0,1,0).addScaledVector(R,-R.y).normalize(),U=g?b?W.clone():R.clone().multiplyScalar(-1):b?W.clone().multiplyScalar(-1).addScaledVector(R,.35):R.clone();U.normalize(),D.z*=w,U.z*=w;let q=C[0],K=(p-.5)*2,$=Ss(...No(y+1,P).map((j,oe)=>j-No(y,P)[oe]))/2;k.push(t(m(D),m(U,1),[q,K*$,b?1:0,h(g?Eg:Mg,y+(w<0?6:0))],[$,1,1.2,g?c(q,C[2])*(b?.62:1):b?.5:1]))}S.push(k)}for(let p=0;p+1<S.length;p++){if(!g&&p===1)continue;let z=g&&p===S.length-2?w>0:w>0!=!!g;for(let b=0;b<d;b++)f(S[p][b],S[p+1][b],S[p+1][b+1],S[p][b+1],z)}}function u(w,y,g,M,S,{r:_=.004,caps:p=[1,1],shade:z=()=>1,h:b=null}={}){let k=e?1:2,A=4*(k+1),H=[],P=[];for(let D=0;D<=y;D++)P.push(g(D/y));let L=0,C=P.map(([D,W],U)=>{let q=P[ot(0,U-1)][0],K=P[yt(y,U+1)][0],$=K.clone().sub(q).normalize(),j=W.clone().addScaledVector($,-W.dot($)).normalize();return[D,$,j,$.clone().cross(j)]}),R=P.reduce((D,W,U)=>D+(U?W[0].distanceTo(P[U-1][0]):0),0),T=(D,W)=>{let[U,q,K,$]=C[D],[j,oe]=b?b(D/y):[M,S],Y=[],ne=yt(_,j*.8,oe*.8),ee=W?ne*.45:0;for(let re=0;re<4;re++)for(let le=0;le<=k;le++){let ae=(re+le/k)*bs/2,te=[1,-1,-1,1][re],I=[1,1,-1,-1][re],Z=c0(ae),F=Lr(ae),N=te*(j-ne-ee)+Z*ne,G=I*(oe-ne-ee)+F*ne,ie=U.clone().addScaledVector(K,N).addScaledVector($,G),de=K.clone().multiplyScalar(Z).addScaledVector($,F).addScaledVector(q,W*.8).normalize();Y.push(t(m(ie),m(de,1),[L-R/2,N,G,w],[j,oe,R/2,z(ie,de)]))}return Y},B=yt(.0035,R/y*.3);for(let D=0;D<=y;D++)if(D&&(L+=P[D][0].distanceTo(P[D-1][0])),D===0&&p[0])H.push(T(0,-1)),C[0][0]=C[0][0].clone().addScaledVector(C[0][1],B),H.push(T(0,0));else if(D===y&&p[1]){let W=C[y][0].clone();C[y][0]=W.clone().addScaledVector(C[y][1],-B),H.push(T(y,0)),C[y][0]=W,H.push(T(y,1))}else H.push(T(D,0));for(let D=0;D+1<H.length;D++)for(let W=0;W<A;W++)f(H[D][W],H[D][(W+1)%A],H[D+1][(W+1)%A],H[D+1][W]);for(let D of[0,1])if(p[D]){let W=H[D?H.length-1:0],[U,q]=C[D?y:0],K=q.clone().multiplyScalar(D?1:-1),$=t(m(U),m(K,1),[(D?1:-1)*R/2,0,0,w],[M,S,R/2,z(U,K)]);for(let j=0;j<A;j++)D?n.push($,W[j],W[(j+1)%A]):n.push($,W[(j+1)%A],W[j])}}let v=je(0,0,1),x=je(0,1,0);{let w=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],y=w.length-1,g=_=>{let p=yt(y-1e-6,_*y),z=bl(p),b=p-z,k=H=>w[ot(0,yt(y,H))];return[0,1].map(H=>dp(k(z-1)[H],k(z)[H],k(z+1)[H],k(z+2)[H],b))},M=_=>.026+.012*ot(0,yt(1,(Eo(_)-.8)/.3)),S=_=>{let p=g(ot(0,_-.01)),z=g(yt(1,_+.01)),b=Ss(z[0]-p[0],z[1]-p[1]);return[-(z[1]-p[1])/b,(z[0]-p[0])/b]};u(h(cp,0),e?40:70,_=>{let p=g(_),z=S(_),b=M(p[0]);return[je(p[0]+z[0]*b,p[1]+z[1]*b,0),v]},.0175,.03,{r:.006,h:_=>[.0175+.002*ot(0,Eo(_-.5)*2-.93)/.07,M(g(_)[0])]});for(let _ of[1,-1])u(h(cp,_>0?1:2),9,p=>{let z=_>0?1:0,b=p*5.9+.05,k=Ln(z,b);return[je(k[0]-_*(.04-.006*p),k[2]+.012*(1-p),0),v]},.023,.016,{r:.004,shade:p=>c(p.x,p.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((w,y)=>{let g=wl(w);u(h(sp,y),e?18:30,M=>{let S=M*2-1,_=Eo(S)*5.88,p=l0(g,_,Hr+.0085);if(_<.9){let z=l0(g,.9,Hr+.0085);p.y=ot(p.y,z.y)}return p.z*=Sg(S)||1,Eo(S)<.02&&(p.z=0),[p,je(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:M=>c(M.x,M.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([w,y],g)=>{let M=S=>-.0585+.078*S*S+.002*Lr(g*2.1);u(h(_g,g),e?6:12,S=>{let _=(S*2-1)*y;return[je(_+.008*Lr(g*3),M(_),w*(1-.1*(_/y)**2)),v]},.048,.0065,{r:.0035,shade:(S,_)=>c(S.x,S.y+.03)*(_.y<-.3?.5:1)*(1-.22*ot(0,(Eo(S.z)-.2)/.06))})});for(let w of[1,-1])u(h(sp,w>0?10:11),e?10:18,y=>{let g=(y*2-1)*.74,M=wl(g),S=3,_=6;for(let z=0;z<18;z++){let b=(S+_)/2;Ln(M,b)[2]<.029?S=b:_=b}let p=l0(M,S,Hr+.021);return p.y=.029,p.z*=w,[p,x]},.0125,.0065,{r:.003,shade:y=>c(y.x,y.y)});for(let w of[1,-1]){let y=wl(w*wt.x),g=4,M=6;for(let _=0;_<18;_++){let p=(g+M)/2;Ln(y,p)[2]<wt.y?g=p:M=p}let S=l0(y,g,Hr+.004).z;u(h(lp,w>0?1:0),12,_=>[je(w*wt.x,wt.y+.003*c0((_-.5)*bs),(_*2-1)*S),je(1,0,0)],wt.w,wt.t,{r:.006,shade:(_,p)=>(p.y<-.3?.42:1)*(1-.34*ot(0,(Eo(_.z)-.28)/.13))});for(let _ of[1,-1]){let p=Ms(w*wt.x);u(h(lp,2+(w>0?2:0)+(_>0?1:0)),6,z=>{let b=z*bs/2,k=p[2]-wt.y-.012;return[je(w*wt.x,wt.y+wt.t+.004+k*(1-c0(b))*.92,_*(S-.004-.07*(1-Lr(b))+.01*z)),je(1,0,0)]},.0095,.009,{r:.003,h:z=>[.0095,.007+.009*Lr(z*bs)],shade:()=>.86})}}for(let w of[1,-1]){let y=(g,M,S)=>{let _=g,p=No(6,_),z=_s(_,5.9),b=Ss(z.x,z.z)||1,k=je(z.x/b,0,z.z/b);return je(p[0]+k.x*M,p[2]+S,ot(.012,p[1]+k.z*M)*w)};u(h(ip,w>0?0:1),e?30:54,g=>{let M=_s(g,5.9),S=Ss(M.x,M.z)||1;return[y(g,-.0145,.0275),je(M.x/S,.12,w*M.z/S)]},.0295,.0265,{r:.007,shade:(g,M)=>{let S=M.z*w<-.3;return M.y<-.4?.5:S?.74:1}}),u(h(zg,w>0?0:1),e?30:54,g=>{let M=_s(g,5.8),S=Ss(M.x,M.z)||1;return[y(g,.0065,-.0165),je(0,1,0).addScaledVector(je(M.x/S,0,w*M.z/S),-.12)]},.0125,.0085,{r:.006,shade:(g,M)=>M.y<-.4?.72:1})}for(let[w,y,g]of[[1,.945,1.225],[-1,.93,1.262]]){let M=e?5:9,S=e?4:8,_=b=>ot(.003,Ms(w*b)[1]-.03),p=(b,k)=>Ms(w*b)[2]+.03+.008*(1-k*k),z=[];for(let b=0;b<=M;b++){let k=y+(g-y)*b/M,A=[];for(let H=0;H<=S;H++){let P=H/S*2-1,L=b===0?.035*(1-P*P):.035*(1-P*P)*(1-b/M)**2;A.push(t(m(je(w*(k+L),p(k,P),P*_(k))),m(je(0,1,.06*P).normalize(),1),[w*(k+L),P*_(k),0,h(fp,w>0?0:1)],[_(k),1,1.3,1-.3*ot(0,Eo(P)-.72)/.28]))}z.push(A)}for(let b=0;b<M;b++)for(let k=0;k<S;k++)f(z[b][k],z[b][k+1],z[b+1][k+1],z[b+1][k],w<0);u(h(fp,w>0?2:3),e?6:12,b=>{let k=b*2-1;return[je(w*(y+.035*(1-k*k)),p(y,k)-.01,k*(_(y)+.006)),x]},.0125,.007,{r:.004,shade:(b,k)=>k.y<-.3?.5:.95})}for(let w of[1,-1]){let g=Ms(.15),M=g[2]+.054,S=w*(g[1]-.016);u(h(ip,w>0?2:3),4,p=>[je(.15+(p-.5)*.17,M+.0045,S),v],.023,.0085,{r:.005});let _=p=>{let z=(p-.5)*1.36*bs;return je(.15+.024*Lr(z)*(1+.1*Eo(p-.5)*2),M+.052-.03*c0(z),S)};u(h(up,0),e?9:16,p=>[_(p),v],.0052,.0046,{r:.0044}),u(h(up,1),2,p=>[je(.15,M+.008+.016*p,S),v],.0064,.0064,{r:.006})}return mp.forEach(([w,y,g,M],S)=>u(h(kg,S),e?9:22,_=>[je(w+(g-w)*_,pp+.002*Lr(_*3.1),y+(M-y)*_),v],.015,.015,{r:.0145,shade:(_,p)=>p.y<-.5?.55:1,h:_=>{let p=ot(0,yt(1,(_-.7)/.13)),z=p*p*(3-2*p),b=ot(0,(_-.965)/.035);return[(.0125+.0025*yt(1,_/.08))*(1-z)+.05*z*(1-.22*b*b),.015*(1-z)+.0052*z]}})),o()}var Rn=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},Bg=[.17,-.92],vp=i0+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${Bg.map(Rn)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${Rn(wt.y+wt.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${Rn(wt.w)}-abs(abs(q.x)-${Rn(wt.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${Rn(pp)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${mp.map(([e,t,n,o])=>`{ float f=(q.x-(${Rn(e)}))/${Rn(n-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${Rn(t)})-(${Rn(o-t)})*f)); }`).join(`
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
`;var Ze={c:{value:new X(0,.02,0)},axis:{value:new ze(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function xp(e,t={value:.02}){Ze.level=t,e.then(n=>{Ze.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let s of n.polygon)for(let a of n.polygon){let i=a[0]-s[0],m=a[1]-s[1],f=i*i+m*m;f>o&&(o=f,r=[i,m])}Ze.axis.value.set(r[0],r[1]).normalize(),Ze.ready=!0}).catch(()=>{})}var Ra=e=>2*Math.PI/e;function gp(e,t=Ze.level.value){Ze.heave.value=t-.02+.02*Math.sin(e*Ra(4.3))+.008*Math.sin(e*Ra(3.1)+1.3),Ze.roll.value=.021*Math.sin(e*Ra(4.7)+.7)+.009*Math.sin(e*Ra(3.3)),Ze.pitch.value=.012*Math.sin(e*Ra(3.9)+2)+.005*Math.sin(e*Ra(5)+.4)}function yp(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&tp(t),r={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=a=>{s&&s.call(e,a),Object.assign(a.uniforms,{uBoatC:Ze.c,uBoatAxis:Ze.axis,uBoatHeave:Ze.heave,uBoatRoll:Ze.roll,uBoatPitch:Ze.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||Object.assign(a.uniforms,{uBoatSea:Ze.level,uWoodTile:mt,uBoatLow:jn,uBoatNone:jo});let i=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";a.vertexShader=i+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?op:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=i+(n?"":oa+vp)+a.fragmentShader.replace("#include <opaque_fragment>",(o?np:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-brushed")}var{sin:Hn,cos:f0,PI:Dg,abs:u0,min:Cg,max:Pg}=Math,tn=(e,t,n)=>new X(e,t,n),Sl=Dg*2,ro={s:[-2.735,2.7],t:.446,top:.342,thick:.058},on={t:.335,w:.083,y:[.118,.283]},Vt={t:.372,w:.078,y:[.34,.418]},nn={r:.086,top:.876,foot:-1.25},rn={r:.097,top:.868,tie:.735},Ml={s:.092,t:.052,foot:-1.15},ho={s:.128,w:.04,y:[.04,.116],t:.7},sr={s:-2.894,w:.146,t:.392,top:.186},bp=200,El=150,_l=100,Wg=()=>{let e=[],[t,n]=ro.s,o=29,r=t,s=Array.from({length:o},(m,f)=>.15+.062*Kn(f+3)),a=Array.from({length:o-1},(m,f)=>.007+.01*Kn(f+71)),i=(n-t-a.reduce((m,f)=>m+f,0))/s.reduce((m,f)=>m+f,0);return s.forEach((m,f)=>{e.push({s:r+m*i/2,w:m*i/2,k:f}),r+=m*i+(a[f]||0)}),e};function Sp(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:s}=ta(tn(1,1,1),e,bp),[a,i]=Ye.centre,[m,f]=Ye.axis,h=tn(m,0,f),c=tn(-f,0,m),d=tn(0,1,0),l=(y,g,M)=>tn(a+m*y-f*g,M,i+f*y+m*g),u=1;for(let y of[-1,1])t(u++,l(ro.s[0]+.035,y*on.t,(on.y[0]+on.y[1])/2),l(ro.s[1]-.04,y*on.t,(on.y[0]+on.y[1])/2),d,(on.y[1]-on.y[0])/2,on.w,{rows:14,r:.012,dark:(g,M)=>g>.02?.62:M*y>0?.8:.92});u=10;for(let{s:y,w:g,k:M}of Wg()){let S=z=>Kn(M*7+z)-.5,_=ro.top-ro.thick/2+.004*S(1),p=ro.t;t(u++,l(y+.006*S(2),-p+.02*S(3),_+.003*S(4)),l(y-.006*S(2),p+.02*S(5),_-.003*S(4)),h,g,ro.thick/2,{rows:9,r:.009,dark:(z,b,k,A)=>u0(k)>p-.014?.5:(u0(A)>.5?.5:1)*(b>0?.55:1)})}u=50;for(let y of[-1,1]){let g=y<0?.42:-.36,M=(Vt.y[0]+Vt.y[1])/2;for(let[S,_]of[[ro.s[0]-.012,g-.004],[g+.004,ro.s[1]+.012]]){let p=Kn(u*3)-.5;t(u++,l(S,y*Vt.t+.006*p,M),l(_,y*Vt.t-.006*p,M+.003*p),c,Vt.w,(Vt.y[1]-Vt.y[0])/2,{rows:16,r:.013,dark:(b,k)=>k>.01?.66:1});let z=Math.round((_-S)/.85);for(let b=0;b<z;b++)n(l(S+(_-S)*(b+.5)/z+.05*(Kn(u*5+b)-.5),y*Vt.t,Vt.y[1]-6e-4),d,u*9+b-450)}}u=60;for(let y of[-1,1])for(let g of[-1,1])t(u++,l(y*Ye.end[0],g*Ye.end[1],Ml.foot),l(y*Ye.end[0],g*Ye.end[1],on.y[0]+.004),h,Ml.s,Ml.t,{rows:6,r:.012,dark:(M,S,_)=>_>.52?.62:1});for(let y of[-1,1])t(u++,l(y*ho.s,-ho.t-.012*y,(ho.y[0]+ho.y[1])/2),l(y*ho.s,ho.t-.01*y,(ho.y[0]+ho.y[1])/2),h,ho.w,(ho.y[1]-ho.y[0])/2,{rows:9,r:.01,dark:(g,M,S)=>u0(S)<.44?.52:1});let v=60;for(let y of[-1,1])for(let g of[-1,1])n(l(y*(ho.s+ho.w-4e-4),g*Ye.middle,.078),h.clone().multiplyScalar(y),v++);u=66,t(u++,l(ro.s[0]+.023,-.417,.112),l(ro.s[0]+.023,.417,.112),d,.171,.02,{rows:4,r:.006,dark:y=>y>.15?.5:y<-.02?.7:.88}),t(u++,l(sr.s,-sr.t,sr.top-.12),l(sr.s-.008,sr.t-.012,sr.top-.124),h,sr.w,.12,{rows:4,r:.017,wear:1.4,dark:(y,g)=>y>sr.w-.03?.56:g>.02?.74:1}),u=_l;let x=[[.01,-.006],[-.008,.01]];[-1,1].forEach((y,g)=>t(u++,l(0,y*Ye.middle,nn.foot),l(x[g][0],y*Ye.middle+x[g][1],nn.top-.02*g),h,nn.r,nn.r,{round:!0,taper:.045,rows:14,r:.014,dark:(M,S,_)=>{let p=(nn.foot+nn.top)/2+_;return p<.42&&p>.1&&S*y<0?.74:1}}));let[E,w]=Ye.mooring;t(u++,l(E,w,nn.foot),l(E-.004,w+.006,rn.top),h,rn.r,rn.r,{round:!0,taper:.03,rows:14,r:.016,dark:(y,g,M)=>{let S=(nn.foot+rn.top)/2+M;return u0(S-rn.tie+.03)<.075?.66:1}});{let g=e?40:76,M=e?5:8,S=rn.r*.985+.0135*.82,_=2.62,p=Math.atan2(.48-w,2.645-E),z=[],b=0,k=null,A=null;for(let L=0;L<=g;L++){let C=L/g,R=p-C*_*Sl,T=tn(E+f0(R)*(S+.004*Hn(C*40)),w+Hn(R)*(S+.004*Hn(C*40)),rn.tie-.003-C*_*.0135*1.92+.004*Hn(R*2+1));z.push(T)}{let L=z[g],C=p-_*Sl,R=tn(f0(C),Hn(C),0),T=tn(Hn(C),-f0(C),0);for(let B=1;B<=10;B++){let D=B/10;z.push(L.clone().addScaledVector(R,.016*Hn(D*2.4)).addScaledVector(T,.04*Hn(D*1.6)).add(tn(0,0,-.19*D*(.45+.55*D))))}}let H=[];z.forEach((L,C)=>{let R=l(L.x,L.y,L.z),T=z[Cg(C+1,z.length-1)],B=z[Pg(C-1,0)],D=l(T.x,T.y,T.z).sub(l(B.x,B.y,B.z)).normalize(),W=tn(0,0,0);A=(A||d.clone()).addScaledVector(D,-(A||d).dot(D)).normalize(),W.crossVectors(D,A),k&&(b+=R.distanceTo(k)),k=R;let U=C===z.length-1,q=C>z.length-3?1.22:1;for(let K=0;K<M;K++){let $=K/M*Sl,j=A.clone().multiplyScalar(f0($)).addScaledVector(W,Hn($));H.push(o(R.clone().addScaledVector(j,.0135*(U?.55:q)),j,[b,$,0,El],[.0135,.0135,1,C<g?.86:1]))}});for(let L=0;L+1<z.length;L++)for(let C=0;C<M;C++){let R=H[L*M+C],T=H[L*M+(C+1)%M],B=H[(L+1)*M+C],D=H[(L+1)*M+(C+1)%M];r.push(R,T,B,T,D,B)}let P=(z.length-1)*M;for(let L=1;L+1<M;L++)r.push(H[P],H[P+L+1],H[P+L])}return s()}var wp=[.04,-.92],Ng=i0+`
uniform float uPierLow, uPierNone;

float shadeOnBoards(vec2 q,float y){
  const vec2 lean=vec2(${wp[0]},${wp[1].toFixed(3)}); q+=.007*(vec2(bnNoise(q*13.),bnNoise(q.yx*11.+5.))-.5)+.003*(vec2(bnNoise(q*47.),bnNoise(q.yx*43.+5.))-.5);
  float up=${Vt.y[1].toFixed(3)}-y,in_=-1.; if(up>.010) in_=min(q.y-(${(Vt.t-Vt.w).toFixed(4)}+lean.y*up),${(Vt.t-Vt.w).toFixed(4)}-q.y);

  vec2 a=q-vec2(0.,${Ye.middle}); float t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${(nn.top-.02).toFixed(3)}-y)); if(q.y<${Ye.middle}) in_=max(in_,${nn.r}-length(a-lean*t));
  a=q-vec2(${Ye.mooring}); t=clamp(dot(a,lean)/dot(lean,lean),0.,max(0.,${rn.top.toFixed(3)}-y)); if(q.y<${Ye.mooring[1]}) in_=max(in_,${rn.r}+.012*step(abs(t-${(rn.tie-ro.top-.03).toFixed(3)}),.05)-length(a-lean*t));
  return in_;
}
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0012,.0060,px),fine=1.-smoothstep(.0025,.0090,px),soft=max(.0008,.6*px),shade=mix(.42,1.,smoothstep(.2,1.,h.w));
  if(id>${bp-.5}){
    float a=o.z,rust=smoothstep(.52,.58,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.30-.40*smoothstep(.0,.020,o.y)); c=mix(c,vec3(.300,.215,.150),.6*near*smoothstep(.80,.86,dot(normalize(n),normalize(vec3(.62,.64,.45))))*step(o.y,.0180)); return c*(1.-.66*rim);
  }
  if(id>${El-.5}&&id<${El+.5}){
    float lay=(o.x*150.+o.y*3.)/6.2832+.34*bnNoise(vec2(o.x*21.,o.y*2.)),k=fwidth(lay),st=abs(fract(lay)-.5)*2.,far=smoothstep(.22,.60,k),w=max(.03,1.2*k),yarn=bnNoise(vec2(lay*9.+o.y*4.,o.y*7.-o.x*60.));
    float cleft=1.-smoothstep(.10,.10+w,st), back=smoothstep(.52-w,.52+w,st+.13*(yarn-.5)); vec3 c=vec3(.215,.132,.064)*(.84+.32*yarn); c=mix(c,vec3(.370,.250,.135)*(.88+.26*yarn),back*.8); c=mix(c,vec3(.052,.031,.022),cleft*.9);
    return mix(c,vec3(.225,.143,.074),far)*shade;
  }
  bool round_=id>${_l-.5}&&id<${_l+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
  if(at.y<${(ro.top+.012).toFixed(3)}&&at.y>${(ro.top-.02).toFixed(3)}||kerb){ float in_=shadeOnBoards(q,at.y); lit*=1.-smoothstep(-soft,soft,in_); }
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
`;function Mp(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),Object.assign(o.uniforms,{uPierSea:t,uWoodTile:mt,uPierLow:jn,uPierNone:jo}),o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+jf+oa+Ng+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-brushed"}function Ep(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let a=1.538,i=.31,m=a+i,f=0;for(let h=0;h<o.count;h++){let c=o.getY(h)*s[5]+s[13];if(c>m||c<a-.002)continue;let d=o.getX(h)*s[0]+o.getZ(h)*s[8]+s[12],l=o.getX(h)*s[2]+o.getZ(h)*s[10]+s[14],u=a-t(d,l)+.045;if(!(u<=0||u>.61)){if(o.setY(h,o.getY(h)-u*(m-c)/(i*s[5])),r){let v=r.getX(h),x=r.getY(h)/(1+u/i),E=r.getZ(h),w=1/Math.max(1e-4,Math.sqrt(v*v+x*x+E*E));r.setXYZ(h,v*w,x*w,E*w)}f++}}return f&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),f}function _p(e,t,n,o,r,s){let a=e.position,i=e._root3q,m=o.elements,f=a.array,h=i.array;if(!(f instanceof Int16Array&&a.normalized&&h instanceof Int16Array))return()=>null;let c=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,d=a.offset||0,l=n.x/32767,u=n.y/32767,v=n.z/32767,x=m[0]/32767,E=m[5]/32767,w=m[10]/32767,y=r<=2.04?[2.04]:[1,4,8];function g(M,S,_,p,z,b,k){for(let A=M;A<S;A++){let H=t[A],P=t[A+1];if(H===P)continue;let L=h[H*4+3]*(8/32767);if(!L)continue;let C=m[12]+h[H*4]*x,R=m[13]+h[H*4+1]*E,T=m[14]+h[H*4+2]*w,B=(h[4*H]+32768>>11)*32+(h[4*H+2]+32768>>11),D=_[B];if(!D){D=new Float64Array(2+y.length*4);for(let Y=0;Y<D.length;Y+=2)D[Y]=1/0,D[Y+1]=-1/0;_[B]=D,D.number=p.push(D)-1}k[A-M]=D.number,z[0]=Math.min(z[0],C),z[2]=Math.min(z[2],T),b[0]=Math.max(b[0],C),b[2]=Math.max(b[2],T);let W=0,U=0,q=0,K=0,$=0,j=0;for(let Y=H*c+d,ne=P*c+d;Y<ne;Y+=c){let ee=f[Y],re=f[Y+2];W=Math.min(W,ee),U=Math.max(U,ee),q=Math.min(q,re),K=Math.max(K,re);let le=f[Y+1];$=Math.min($,le),j=Math.max(j,le)}let oe=u*Math.min(1,L);D[0]=Math.min(D[0],R+$*oe),D[1]=Math.max(D[1],R+j*oe);for(let Y=0;Y<y.length;Y++){let ne=Math.min(L,y[Y]),ee=2+Y*4;D[ee]=Math.min(D[ee],C+W*l*ne),D[ee+1]=Math.max(D[ee+1],C+U*l*ne),D[ee+2]=Math.min(D[ee+2],T+q*v*ne),D[ee+3]=Math.max(D[ee+3],T+K*v*ne)}}}return(M,S)=>{let _=[],p=y.map(()=>[]),z=[1/0,0,1/0],b=[-1/0,0,-1/0],k=new Uint16Array(S-M);g(M,S,[],_,z,b,k);for(let A of _)for(let H=0;H<y.length;H++){let P=new Xe,L=2+H*4;P.min.set(A[L]-.39,A[0]-.19,A[L+2]-.39),P.max.set(A[L+1]+.39,A[1]+.02,A[L+3]+.39),p[H].push(P)}return{min:z,max:b,groups:p,knobs:s,tileOf:k}}}var zp={path_shale:.08,path_grass:.07,rod_fittings:.08},zs=[],La=new un;function kp(e){return zs.length=0,e.traverse(t=>{t.isMesh&&(zp[t.name]||t.userData.within)&&zs.push(t)}),zs}function zl(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),La.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(La.center.x-t.x,La.center.z-t.z)-La.radius>e.userData.within:La.center.distanceTo(t)-La.radius>zp[e.name]*n}function Tp(e,t,n,o=()=>null,r=()=>[],s=null,a=()=>null,i=()=>null){let m=new Ee,f=new Pt,h=[],c=new Ee,d=new Pt,l=new X,u=new ze,v=0,x=[];function E(p,z,b,k){let A=x[v-1]||={at:new Ee().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return z&&A.look&&A.at.equals(p)&&A.block===b&&A.bank===k&&(!b||b.solid)||(A.n++,A.at.copy(p),A.look=z,A.block=b,A.bank=k),A.n}let w=gi(new Ee);function y(){for(;h.length;)h.pop().isolaOccluded=!1}function g(p,z=!1){if(s)for(let b of s.bodies)b.mesh.isolaRanges=!z&&p>0&&b.shown?.[p-1]||null;for(let b of t)b.mesh.isolaRanges=p>0&&b.runs?.[p-1]?.live?b.runs[p-1]:null}let M=e.onBeforeRender,S=e.onAfterShadows,_=e.onAfterRender;return e.onBeforeRender=function(p,z,b){M.apply(this,arguments),v++;let k=n.bladeView!==!1&&!n.lodRangeOff&&b.isPerspectiveCamera&&!b.isArrayCamera;k&&f.setFromProjectionMatrix(m.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse));let A=k&&n.houseHides!==!1?o(b):null,H=k&&n.bankHides!==!1?i(b):null,P=H?A?{hides:T=>H.hides(T)||A.hides(T)}:H:A,L=k&&s?a(b):null,C=E(m,k,A,H);for(let T of t){let{mesh:B,c:D,width:W}=T;if(!D.cells)continue;let U=(T.runs||=[])[v-1]||={starts:new Int32Array(D.cells.first.length),counts:new Int32Array(D.cells.first.length),count:0,live:!1};if(U.live=!n.lodRangeOff,!U.live||!B.visible||B.isolaOccluded)continue;let q=D.cells.groups[W];(U.sight!==C||U.boxes!==q||U.culled!==B.frustumCulled||!_u(U.pass,T.pass))&&(zu(T,q,k&&B.frustumCulled?f:null,B.frustumCulled?P:null,U),U.sight=C,U.boxes=q,U.culled=B.frustumCulled,U.pass=T.pass),!U.count&&k&&B.frustumCulled&&(B.isolaOccluded=!0,h.push(B))}let R=null;if(s)for(let T of s.bodies){let{mesh:B}=T,D=T.shown||=[];k&&T.frame&&T.frame!==R&&(R=T.frame,d.setFromProjectionMatrix(c.copy(T.frame).invert().premultiply(m)),p?.getDrawingBufferSize&&n.roomLevels!==!1?(l.setFromMatrixPosition(b.matrixWorld).applyMatrix4(T.frame),l.grain=Tu.px/(.5*b.projectionMatrix.elements[5]*p.getDrawingBufferSize(u).y)):l.grain=0),k&&B.userData.early&&B.visible&&B.onBeforeRender(p,z,b);let W=k&&n.bodyRuns!==!1&&B.visible&&!B.isolaOccluded?s.pass(T,v-1,T.frame?d:f,T.indoors?L:T.house&&A?.solid?n.houseSelf===!1?null:A.self||null:A,T.frame?l:null,L||A&&!A.solid?0:C):null;D[v-1]=W,W&&!W.count&&(B.isolaOccluded=!0,h.push(B))}if(k&&zs.length&&p?.getDrawingBufferSize&&n.faint!==!1){l.setFromMatrixPosition(b.matrixWorld);let T=.5*Math.abs(b.projectionMatrix.elements[5])*(p.getRenderTarget()?.height||p.getDrawingBufferSize(u).y);for(let B of zs)B.visible&&!B.isolaOccluded&&zl(B,l,T)&&(B.isolaOccluded=!0,h.push(B))}if(A?.solid)for(let{mesh:T,drift:B}of r())T.visible&&!T.isolaOccluded&&T.geometry.boundingBox&&A.hides(w.local(T,B))&&(T.isolaOccluded=!0,h.push(T));g(v,!0)},e.onAfterShadows=function(){y(),g(v),S&&S.apply(this,arguments)},e.onAfterRender=function(){_&&_.apply(this,arguments),v=Math.max(0,v-1),g(v)},()=>{y(),v=0,g(0)}}var Og=e=>e!==0&&(e&1)===0,Ap=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Rp=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Lp(e,t,n,o,r,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*s.y-r;if(!(a>.05&&a<.8))return 0;for(let i=t;i<t+2;i++)e.setY(i,e.getY(i)-(a+.02)/s.y);return a}function Hp(e,t,n,o,r){let s=1/0,a=-1/0;for(let m=t;m<t+n;m++){let f=e.getY(m);f<s&&(s=f),f>a&&(a=f)}let i=o+s*r;return i>.03&&i<1&&(a-s)*r>.02?i+.02:0}function Bp(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let s=1/0,a=-1/0;for(let i=t;i<t+n;i++){let m=e.getY(i);m<s&&(s=m),m>a&&(a=m)}if(o+s*r>.06||(a-s)*r<.02)return 0;for(let i=t;i<t+n;i++)e.setY(i,e.getY(i)+o/r);return o}function Dp(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let s=3*(t[r]+n[r]-2),a=s+3,i=s-6,m=s-3,f=0,h=0;for(let d=0;d<3;d++){let l=e[s+d]+e[a+d]-e[i+d]-e[m+d],u=e[a+d]-e[s+d];f+=l*l/4,h+=u*u}let c=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(f)));for(let d=0;d<3;d++){let l=(e[s+d]+e[a+d])/2,u=l+c*(l-(e[i+d]+e[m+d])/2),v=.03*(e[a+d]-e[s+d]);e[s+d]=o(u-v),e[a+d]=o(u+v)}}}var Fg=.27,qg=.23,kl=.22;function Cp(e,t,n,o){let r=0,s=[0,0,0,0];for(let a=n;a<o;){if(!Og(t[a*4+3])){a++;continue}let i=a*3;a+=8;let m=0,f=0,h=!1,c=0,d=0,l=0,u=0,v=0,x=0;for(let M=0;M<4;M++){let S=i+M*6,_=e[S+3]-e[S],p=e[S+4]-e[S+1],z=e[S+5]-e[S+2],b=(e[S]+e[S+3])/2,k=(e[S+1]+e[S+4])/2,A=(e[S+2]+e[S+5])/2;s[M]=Math.sqrt(_*_+p*p+z*z),s[M]>f&&(f=s[M]),M&&(m+=Math.sqrt((b-u)**2+(k-v)**2+(A-x)**2),_*c+p*d+z*l<0&&(h=!0)),c=_,d=p,l=z,u=b,v=k,x=A}if(!m||!h&&f<=Fg*m&&s[3]<=kl*1.6*f)continue;r++;let E=Math.min(1,qg*m/f),w=0,y=0,g=0;for(let M=0;M<4;M++){let S=i+M*6,_=(e[S+3]-e[S])*w+(e[S+4]-e[S+1])*y+(e[S+5]-e[S+2])*g<0?-1:1,p=_*.5*E*(M===3&&s[3]>kl*f?kl*f/s[3]:1);for(let z=0;z<3;z++){let b=(e[S+z]+e[S+z+3])/2,k=p*(e[S+z+3]-e[S+z]);e[S+z]=Math.round(b-k),e[S+z+3]=Math.round(b+k)}w=e[S+3]-e[S],y=e[S+4]-e[S+1],g=e[S+5]-e[S+2]}}return r}async function Pp(e,t,n,o){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),a=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await o();let m=e.getX(i);r[i+1]=r[i]+m,s[i]=Math.round(t.getX(i)*65535),(!n||s[i]<32768||s[i]===65535)&&(a+=m)}return{fileStart:r,bph:s,capacity:a}}async function Wp(e,t,n,o,r=!1){let s=e.position,a=e.color,i=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!a?.normalized||!i?.normalized||s.itemSize!==3||a.itemSize!==3||i.itemSize!==4||s.data?.stride!==4||a.data?.stride!==4||s.offset||a.offset||i.isInterleavedBufferAttribute||s.count!==a.count||s.count!==i.count||!(s.array instanceof Int16Array&&a.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let m=s.array,f=a.array,h=i.array,c=t.length-1,d=t[c],l=r||d===s.count,u=l?m:new Int16Array(3*d),v=l?f:new Uint8Array(4*d);function x(E,w){let y=3*t[E],g=4*t[E];for(let M=E;M<w;M++){let S=4*t[M+1];for(let _=4*n[M];g<S;_+=4)u[y++]=m[_],u[y++]=m[_+1],u[y++]=m[_+2],v[g++]=f[_],v[g++]=f[_+1],v[g++]=f[_+2],v[g++]=h[_]}}for(let E=0;E<c;E+=8192)E&&await o(),x(E,Math.min(E+8192,c));return{position:new we(u.subarray(0,3*d),3,!0),paint(E,w,y){let g=new nf(v.subarray(4*w,4*y),4);E.setAttribute("color",new Ga(g,3,0,!0)),E.setAttribute("_height4",new Ga(g,1,3,!0))}}}var Ig=2.823529411764706,Gg=2,Ug=130,Tl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Np(e,t,n=0,o=65536){let{nb:r,cnt:s,pat:a,root:i,phase:m,pos:f,hf:h,col:c}=e,d=new Uint32Array(r+1),l=new Map,u=new Map;for(let M=0;M<r;M++)d[M+1]=d[M]+s[M];let v=M=>a[M]*16+s[M],x=(M,S)=>(M+512)*1024+S+512,E=M=>[i[M*3]*1,i[M*3+2]*.68];for(let M=0;M<r;M++)if(m[M]<t){let[S,_]=E(M),p=x(Math.floor(S/256),Math.floor(_/256)),z=l.get(p);z||l.set(p,z=[]),z.push(M),z=u.get(v(M)),z||u.set(v(M),z=[]),z.push(M)}let w=new Float32Array(r);for(let M=0;M<r;M++)if(m[M]<t){let S=255;for(let _=d[M];_<d[M+1];_++)S=Math.min(S,h[_*4]);w[M]=S*Ig}let y=(M,S,_)=>{let p=i[M*3+1]*.033,z=Math.floor(S/256),b=Math.floor(_/256),k=0,A=0;for(let H=z-1;H<=z+1;H++)for(let P=b-1;P<=b+1;P++)for(let L of l.get(x(H,P))||[]){if(w[L]>600)continue;let C=i[L*3]*1-S,R=i[L*3+2]*.68-_,T=1/(C*C+R*R+900);k+=T*(i[L*3+1]*.033-w[L]),A+=T}return A?p-k/A:0},g=0;for(let M=0;M<r;M++){if(m[M]<t||m[M]>=o)continue;let[S,_]=E(M),p=Tl(n+M),z=Tl(n+M+1540483477),b=p*6.283185307179586,k=380+380*z,A=S+k*Math.cos(b),H=_+k*Math.sin(b),P=v(M),L=-1,C=1/0,R=Math.floor(A/256),T=Math.floor(H/256),B=y(M,S,_);if(B>Ug)continue;for(let j=0;j<=3&&(j-1)*256<C;j++)for(let oe=R-j;oe<=R+j;oe++)for(let Y=T-j;Y<=T+j;Y++)if(Math.max(Math.abs(oe-R),Math.abs(Y-T))===j)for(let ne of l.get(x(oe,Y))||[]){if(v(ne)!==P)continue;let ee=Math.hypot(i[ne*3]*1-A,i[ne*3+2]*.68-H)+Gg*Math.abs(w[ne]-B);ee<C&&(C=ee,L=ne)}if(L<0){let j=u.get(P);if(!j)continue;L=j[Math.floor(z*j.length)]}let D=(Tl(n+M+461845907)-.5)*.9,W=Math.cos(D),U=Math.sin(D),q=d[M]*4,K=d[L]*4,$=s[M]*4;for(let j=0;j<$;j+=4){let oe=f[K+j],Y=f[K+j+2];f[q+j]=Math.round(W*oe+U*Y),f[q+j+1]=f[K+j+1],f[q+j+2]=Math.round(W*Y-U*oe),h[q+j]=h[K+j],c[q+j]=c[K+j],c[q+j+1]=c[K+j+1],c[q+j+2]=c[K+j+2]}g++}return g}var Hl="ISOLA_meadow_codec",Vg=843271497,Rl=11,d0=1<<Rl,Op=1<<23,m0=64,Ll=m0+88,$g=0,jg=1,Kg=11,Xg=12,Yg=13,Zg=14,Qg=24,Gp=32,Up=Gp+128,Vp=Up+64,$p=Vp+48,Fp=$p+8;var qp=e=>e>>>1^-(e&1),Jg=255/720,jp=8192,g0=32768,ey=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function p0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function v0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function h0(e,t,n,o,r){let s=v0(e,t,n,r),a=n-.5-s*o,i=n+.5-s*o,m=a>e[t]?a:e[t],f=i<e[t+1]?i:e[t+1];return m<f?(e[t]=m,e[t+1]=f,!0):(e[t]=a,e[t+1]=i,!1)}var ty=(e,t)=>e>>t&1&&e>>t+1===0;function Al(e,t,n,o,r,s,a){let i=new Float64Array(2),m=!1;for(let f=0;f<n;f++){if(ty(a,f))continue;if(!m){p0(i,0,e[(t+f)*4+o]),m=!0;continue}let h=e[(t+f)*4+o],c=v0(i,0,h,s),d=Math.round(c*r+i[0]),l=Math.round(c*r+i[1]);if(h!==d&&(h!==l||l===d)||!h0(i,0,h,r,s))return 0}return 1}function oy(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let r=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(r|=1<<s);return r}function ny(e,t,n,o){let{nb:r,cnt:s,pat:a,root:i}=n,m=0,f=0,h=0;for(let d=0;d<r;d++){if(o.upTo&&n.phase[d]>=o.upTo)continue;let l=s[d]=e.res($g,8,s[d]);a[d]=e.res(jg+(l<9?l:9),0,a[d]),m=i[d*3]=e.res(Kg,m,i[d*3]),f=i[d*3+1]=e.res(Xg,f,i[d*3+1]),h=i[d*3+2]=e.res(Yg,h,i[d*3+2])}let c=new Uint32Array(r+1);for(let d=0;d<r;d++)c[d+1]=c[d]+s[d];Ip(e,n,o,c,!0),t&&Ip(t,n,o,c,!1)}function Ip(e,t,n,o,r){let{nb:s,cnt:a,pat:i,phase:m,pos:f,hf:h,col:c}=t,d=e.enc,l=n.w,u=n.cw,v=n.cs,x=[n.step[0],n.step[2],n.step[1]],E=x.map(b=>1/b),w=new Float64Array(24),y=new Float64Array(32),g=new Float64Array(6),M=new Float64Array(3),S=[];for(let b of Object.keys(l)){let k=new Float64Array(256);l[b].forEach((A,H)=>{A&&A.forEach((P,L)=>P.forEach((C,R)=>{k[(H*4+L)*8+R]=C}))}),S[b]=k}let _=128,p=128,z=128;for(let b=0;b<s;b++){if(m[b]<jp!==r)continue;let k=o[b],A=a[b],H=i[b],P=H===0&&A===8?0:1,L=S[H],C=u[H],R=e.res(Zg+(A<9?A:9),3,d?oy(h,k,A):0),T=e.res(Qg+P,5,d?Al(f,k,A,0,x[0],E[0],R)|Al(f,k,A,1,x[1],E[1],R)<<1|Al(f,k,A,2,x[2],E[2],R)<<2:0),B=0,D=0,W=0,U=!1;for(let $=0;$<A;$++){let j=(k+$)*4,oe=R>>$&1,Y=oe&&R>>$+1===0,ne=Gp+(P*8+($<7?$:7))*8;if(Y)f[j]=e.res(ne+6,-B,f[j]),f[j+2]=e.res(ne+6,-W,f[j+2]),f[j+1]=e.res(ne+6,-D,f[j+1]);else{if($===0)M[0]=0,M[1]=0,M[2]=0;else if(L){let ae=w[0],te=w[1],I=w[2],Z=$*32;for(let F=1;F<$;F++){let N=y[F*4],G=y[F*4+1],ie=y[F*4+2],de=L[Z+F-1],pe=L[Z+8+F-1];ae+=de*N-pe*ie,I+=de*ie+pe*N,te+=L[Z+16+F-1]*G+L[Z+24+F-1]*y[F*4+3]}M[0]=ae,M[1]=te,M[2]=I}else M[0]=w[($-1)*3],M[1]=w[($-1)*3+1],M[2]=w[($-1)*3+2];for(let ae=0;ae<3;ae++){let te=j+ae;if(U&&T>>ae&1){let I=x[ae],Z=e.res(ne+3+ae,v0(g,ae*2,M[ae],E[ae]),d?v0(g,ae*2,f[te],E[ae]):0),F=Z*I+g[ae*2],N=Z*I+g[ae*2+1],G=Math.round(F),ie=Math.round(N);if(G===ie)f[te]=G;else{let de=(G+.5-F)/(N-F),pe=de<0?0:de>=1?7:Math.floor(de*8);f[te]=G+e.res($p+pe,0,f[te]-G)}}else f[te]=e.res(ne+ae,Math.round(M[ae]),f[te])}}let ee=f[j],re=f[j+1],le=f[j+2];if(w[$*3]=ee,w[$*3+1]=re,w[$*3+2]=le,$){let ae=ee-w[0],te=le-w[2];y[$*4]=ae,y[$*4+1]=re-w[1],y[$*4+2]=te,y[$*4+3]=Math.sqrt(ae*ae+te*te)}oe&&(B+=ee,D+=re,W+=le),!Y&&(U?(T&1&&h0(g,0,ee,x[0],E[0]),T&2&&h0(g,2,re,x[1],E[1]),T&4&&h0(g,4,le,x[2],E[2])):(p0(g,0,ee),p0(g,2,re),p0(g,4,le),U=!0))}let q=-1;for(let $=0;$<A;$++){let j=(k+$)*4,oe=R>>$&1,Y=Up+(P*8+($<7?$:7))*4,ne;if(oe&&q>=0)ne=e.res(Y,q,h[j]);else{let ee=-1,re=-1;for(let ae=$-1;ae>=0;ae--){let te=h[(k+ae)*4];if(te>0&&te<255){ee=ae;break}re<0&&(re=ae)}let le=ee>=0?1:2;if(ee<0&&(ee=re),ee>=0){let ae=Math.round(h[(k+ee)*4]+Jg*(w[$*3+1]-w[ee*3+1]));ae=ae<0?0:ae>255?255:ae,ne=e.res(Y+le,ae,h[j])}else ne=e.res(Y+3,0,h[j])}h[j]=ne,oe&&q<0&&(q=ne)}let K=k*4;for(let $=0;$<A;$++){let j=(k+$)*4,oe=P*8+($<7?$:7),Y=Vp+oe*3,ne=C&&C[$],ee,re,le;if($===0)ee=p,re=_,le=z;else if(ne){let N=c[K],G=c[K+1],ie=c[K+2],de=ne[0],pe=ne[1],Q=ne[2];re=N+de[$-1],ee=G+pe[$-1],le=ie+Q[$-1];for(let se=1;se<$;se++){let ue=K+se*4;re+=de[se-1]*(c[ue]-N),ee+=pe[se-1]*(c[ue+1]-G),le+=Q[se-1]*(c[ue+2]-ie)}}else re=c[j-4],ee=c[j-3],le=c[j-2];let ae=e.res(Y+1,Math.round(ee),c[j+1]),te=ae-ee,I=v[oe],Z=e.res(Y,Math.round(re+I[0]*te),c[j]),F=e.res(Y+2,Math.round(le+I[1]*te),c[j+2]);c[j]=Z,c[j+1]=ae,c[j+2]=F,$===0&&(_=Z,p=ae,z=F)}}}function Kp(e){let t=0,n=()=>{let a=0,i=0,m;do m=e[t++],a+=(m&127)*2**i,i+=7;while(m&128);return a},o=new Uint32Array(Fp*Ll),r=new Uint8Array(Fp*d0),s=n();for(let a=0;a<s;a++){let i=n(),m=n(),f=0,h=0;for(let c=0;c<m;c++){f+=n();let d=n();o[i*Ll+f]=d|h<<16,r.fill(f,i*d0+h,i*d0+h+d),h+=d}}return{fc:o,lut:r}}var x0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&d0-1,s=this.lut[t<<Rl|r],a=this.fc[t*Ll+s];if(o=(a&65535)*(o>>>Rl)+r-(a>>>16),o<Op){let f=this.buf;do o=(o<<8|f[this.p++])>>>0;while(o<Op)}if(this.x=o,s<m0)return n+qp(s);let i=s-m0,m=i>>2;return n+qp(((4|i&3)<<m|this.raw(m))+m0-4)}};function Xp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==Vg)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function ry(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Yp(e,t,n,o,r,s=!1){let a=ry(n.nb,n.nv);for(let i=0;i<n.nb;i++)a.phase[i]=ey(n.b0+i);return ny(new x0(e,o.rans,o.bits),r?new x0(e,r.rans,r.bits):null,a,t),s&&!r&&Np(a,jp,n.b0,s===!0?65536:s),ay(a)}var Zp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function ay(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],s[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:s.buffer}}function Bl(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,a={rans:r.subarray(s,s+o.aRans),bits:r.subarray(s+o.aRans,s+o.aRans+o.aBits)},i=null;if(n){let m=n instanceof Uint8Array?n:new Uint8Array(n);i={rans:m.subarray(o.b,o.b+o.bRans),bits:m.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:i}}function Dl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function Qp({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:s,groundY:a,ground:i,footprint:m,half:f,maxWidth:h,knobs:c,rootQuant:d,windify:l,breathe:u,expanded:v}){let x=e.geometry,E=o.geometry||o.children[0]?.geometry,w=x.userData||{};_t({type:"stage",stage:"expanding"});let y=w.patterns||[],g={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},M=!!x.attributes.color,S=g.root.count,_=x.attributes.position.count,p=performance.now();o.updateWorldMatrix(!0,!1);let z=(o.geometry?o:o.children[0]).matrixWorld,b=new X,k=Uint16Array.from({length:S},(Q,se)=>g.pat.getX(se)),A=y.map(Q=>Q.join()===xi),H=y.map(Q=>Q.length/3),P=y.map(Q=>Q.join()===xi?wu:Q),L=xu(x,e.scale,s,i,m),C=f,{fileStart:R,bph:T,capacity:B}=await Pp(g.cnt,g.ph,C,u),D=new Int16Array(B*4),W=M?null:new Uint8Array(B*3),U=new Uint16Array(B),q=0,K=y.map(Q=>Rp(Math.max(...Q)+1,Q,xi)),$=[],j=[],oe=new Uint32Array(S+1),Y=new Float32Array(S*3);for(let Q=0;Q<S;Q++){(Q&16383)===0&&Q&&await u({type:"stage",stage:"expanding",frac:.6*Q/S});let se=Math.round(g.root.getX(Q)*32767),ue=Math.round(g.root.getY(Q)*32767),ve=Math.round(g.root.getZ(Q)*32767);b.set(se,ue,ve).divideScalar(32767).applyMatrix4(z),Y[Q*3]=b.x,Y[Q*3+1]=b.y,Y[Q*3+2]=b.z;let be=R[Q+1]-R[Q],Se=T[Q];if(oe[Q]=q,T[Q]=Se===65535?0:Se,C&&T[Q]>=g0)continue;let Ae=L(b.x,b.y,b.z,R[Q],be,T[Q]/65535),Be=Ae?be:C?0:be&1;if(!Be)continue;let _e=Ae?hu(b.x,b.y,b.z,s,a,x.attributes.position,R[Q],e.scale):0;Ae&&!K[k[Q]]&&(_e-=Hp(x.attributes.position,R[Q],be,b.y+_e-a(b.x,b.z),e.scale.y)),Ae&&K[k[Q]]&&($.push(q),j.push(be),Lp(x.attributes.position,R[Q],be,b.y,a(b.x,b.z),e.scale)),Ae&&(_e-=Bp(x.attributes.position,R[Q],be,b.y+_e-a(b.x,b.z),e.scale.y));let Ce=ue+Math.round(_e*(32767/z.elements[5])),pt=Ap(Ae,be===8&&A[k[Q]]);for(let rt=0;rt<Be;rt++){let Je=(q+rt)*4;D[Je]=se,D[Je+1]=Ce,D[Je+2]=ve,D[Je+3]=pt,U[q+rt]=Se}if(W){let rt=Math.round(g.col.getX(Q)*255),Je=Math.round(g.col.getY(Q)*255),io=Math.round(g.col.getZ(Q)*255);for(let Ot=0;Ot<Be;Ot++)W[(q+Ot)*3]=rt,W[(q+Ot)*3+1]=Je,W[(q+Ot)*3+2]=io}q+=Be}oe[S]=q,R[S]!==_&&console.warn("meadow repack: vertex count mismatch",R[S],_);let ne=Q=>oe[Q+1]>oe[Q]&&D[oe[Q]*4+3]!==0;{let Q=new X,se=new St,ue=new X;z.decompose(Q,se,ue),Math.abs(se.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),d.c.value.copy(Q),d.h.value.copy(ue)}x.attributes._height&&!x.attributes._height4&&(x.setAttribute("_height4",x.attributes._height),x.deleteAttribute("_height"));let ee={},re=Q=>{let se=Q.isInterleavedBufferAttribute?Q.data.array:Q.array,ue=Q.itemSize,ve=Q.isInterleavedBufferAttribute?Q.data.stride:ue,be=Q.isInterleavedBufferAttribute?Q.offset:0,Se=new se.constructor(q*ue);for(let Ae=0;Ae<S;Ae++){let Be=oe[Ae+1]-oe[Ae];if(!Be)continue;let _e=oe[Ae]*ue,Ce=R[Ae]*ve+be;for(let pt=0;pt<Be;pt++,_e+=ue,Ce+=ve)for(let rt=0;rt<ue;rt++)Se[_e+rt]=se[Ce+rt]}return new we(Se,ue,Q.normalized)},le=await Wp(x.attributes,oe,R,u,!C);if(le){ee.position=le.position,Dp(le.position.array,$,j);for(let Q=0;Q<S;Q+=32768)Cp(le.position.array,D,oe[Q],oe[Math.min(S,Q+32768)]),await u()}else for(let[Q,se]of Object.entries(x.attributes))ee[Q]=q<_?re(se):se;C&&await u(),ee._root3q=new we(D.subarray(0,q*4),4,!0),ee._phase=new we(U.subarray(0,q),1,!0),W&&(ee.color=new we(W.subarray(0,q*3),3,!0));let ae=(Q,se,ue)=>Q.isInterleavedBufferAttribute?new Ga(Q.data,Q.itemSize,Q.offset+se*Q.data.stride,Q.normalized):new we(Q.array.subarray(se*Q.itemSize,ue*Q.itemSize),Q.itemSize,Q.normalized),te=E.userData||{},I=_p(ee,oe,e.scale,z,h,c),Z=te.bladeChunks&&te.bladeChunks.length?te.bladeChunks:[{bladeStart:0,bladeCount:S}],F=(Q,se)=>b.set(Q[se],Q[se+1],Q[se+2]).divideScalar(32767).applyMatrix4(z).toArray().map(Math.fround),N=(Q,se,ue)=>{if(!Q.runs)return G(se,ue);let ve=Math.ceil(Q.bladeCount/4),be=Q.runs.slice(Math.floor((se-Q.bladeStart)/ve),Math.ceil((ue-Q.bladeStart)/ve)),Se=be.map(Be=>F(Be,0)),Ae=be.map(Be=>F(Be,3));return{min:[0,1,2].map(Be=>Math.min(...Se.map(_e=>_e[Be]))),max:[0,1,2].map(Be=>Math.max(...Ae.map(_e=>_e[Be])))}};function G(Q,se){let ue=1/0,ve=1/0,be=1/0,Se=-1/0,Ae=-1/0,Be=-1/0;for(let _e=Q*3;_e<se*3;_e+=3){let Ce=Y[_e],pt=Y[_e+1],rt=Y[_e+2];ue=Math.min(ue,Ce),ve=Math.min(ve,pt),be=Math.min(be,rt),Se=Math.max(Se,Ce),Ae=Math.max(Ae,pt),Be=Math.max(Be,rt)}return{min:[ue,ve,be],max:[Se,Ae,Be]}}let ie=[];for(let Q=0;Q<Z.length;Q++){let se=Z[Q],ue=se.bladeStart+se.bladeCount,{min:ve,max:be}=N(se,se.bladeStart,ue),Se=se.max?[0,1,2].map(Ce=>Math.max(se.max[Ce]-be[Ce],ve[Ce]-se.min[Ce],0)):[1,1,1],Ae=Math.ceil(se.bladeCount/4),Be=C?oe:R,_e=se.bladeStart;for(;_e<ue;){let Ce=_e,pt=0;for(;Ce<ue&&Ce-_e<Ae;){let O=Be[Ce+1]-Be[Ce];if(pt+O>65535)break;pt+=O,Ce++}Ce===_e&&(Ce=_e+1);let rt=1048576,Je=I(_e,Ce),{tileOf:io}=Je,Ot=new Float64Array(Ce-_e),Ft=0,Ao=0,cn=0;for(let O=_e;O<Ce;O++)ne(O)&&(Ot[Ft++]=(io[O-_e]*65536+T[O])*rt+(O-_e),Ao+=H[k[O]]||0,cn+=P[k[O]]?.length||0);Ot.subarray(0,Ft).sort();let ln=new Uint16Array(Ao*3+cn),In=new Float32Array(Ft),ur=new Uint32Array(Ft),Gn=new Uint32Array(Ft),Un=Ao*3,Uo=oe[_e],Ks=oe[Ce],Ur=0,Fa=0,Xs=Un;Je.first=new Uint32Array(Je.groups[0].length+1).fill(Ft),delete Je.tileOf;for(let O=0;O<Ft;O++){let V=_e+Ot[O]%rt,J=T[V];for(;Fa<=io[V-_e];)Je.first[Fa++]=O;let fe=y[k[V]],me=oe[V]-Uo;for(let He=0;He<fe.length;He++)ln[Ur++]=me+fe[He];In[O]=Math.fround(J/65535),ur[O]=Ur;let Me=P[k[V]];for(let He=0;He<Me.length;He++)ln[Xs++]=me+Me[He];Gn[O]=Xs}let{min:Ys,max:Zs}=N(se,_e,Ce);for(let O=0;O<3;O++)Ys[O]-=Se[O],Zs[O]+=Se[O];ie.push({vA:Uo,vB:Ks,index:ln,min:Ys,max:Zs,lodR1:In,lodEnd:ur,slimEnd:Gn,whole:Un,cells:Je}),_e=Ce}await u({type:"stage",stage:"expanding",frac:.6+.4*(Q+1)/Z.length})}o.removeFromParent(),E.dispose(),v(),console.info(`meadow repack: ${S} blades, ${q+" of "+_+(C?" verts (phone: half the blades)":" verts")}, ${y.length} patterns, ${ie.length} sub-chunks (uint16) expanded in ${(performance.now()-p).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let de=new X;e.matrixWorld.decompose(new X,new St,de),t.vertexColors=!0,t.needsUpdate=!0,l(t,"blade",!0,de.toArray(),!0,!0,!0);let pe=[];ie.forEach((Q,se)=>{let ue=new We;for(let[Se,Ae]of Object.entries(ee))ue.setAttribute(Se,ae(Ae,Q.vA,Q.vB));le&&le.paint(ue,Q.vA,Q.vB),ue.setIndex(new we(Q.index,1)),Q.index=null;let ve=new Xe;ve.min.set(...Q.min).divide(e.scale),ve.max.set(...Q.max).divide(e.scale),ue.boundingBox=ve,ue.boundingSphere=ve.getBoundingSphere(new un),ue.userData=x.userData;let be;se===0?(be=e,e.geometry=ue):(be=new ke(ue,e.material),be.name=e.name+"_c"+se,be.userData=e.userData,be.castShadow=e.castShadow,be.receiveShadow=e.receiveShadow,e.parent.add(be),be.position.copy(e.position),be.quaternion.copy(e.quaternion),be.scale.copy(e.scale),r.push(be)),pe.push(be),gn.push({mesh:be,c:Q})}),x.dispose(),console.info(`blades: ${pe.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var ks=-3.52,Jp=.812,y0=.28,sy=.015,{abs:iy,floor:eh,max:cy,min:th,round:oh}=Math;function ly(e){let t=gt.x[0]+.12,n=gt.x[1]-.12,o=th(ks-gt.z[0],gt.z[1]-ks)-.12,r=oh((n-t)/y0),s=oh((o-.06)/y0),a=new X,i=[],m=[],f=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[h,c]of e)for(let d=0;d<h.count;d++){a.fromBufferAttribute(h,d).applyMatrix4(c);let l=iy(a.z-ks),u=eh((a.x-t)/y0),v=eh((l-.06)/y0),x=a.y+Jp*l,E=f[a.z>ks?1:0];for(let w of[u,u+1])for(let y of[v,v+1])w>=0&&w<=r&&y>=0&&y<=s&&(E[y*(r+1)+w]=th(E[y*(r+1)+w],x))}return f.forEach((h,c)=>{let d=i.length/3,l=0;for(let u of h)u<1/0&&(l=cy(l,u));if(l)for(let u=0;u<=s;u++)for(let v=0;v<=r;v++){let x=h[u*(r+1)+v],E=.06+(o-.06)*u/s;if(i.push(t+(n-t)*v/r,(x<1/0?x:l-.25)-Jp*E-sy,ks+(c?E:-E)),v&&u){let w=d+u*(r+1)+v;m.push(w,w-1,w-r-1,w-1,w-r-2,w-r-1)}}}),{pos:i,index:m}}function nh(e,t,n){let o=new Ee().copy(n.matrixWorld).invert(),r=[];e.traverse(f=>{let h=f.material?.name,c=f.isMesh&&f.geometry.attributes.position;c&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(f.updateWorldMatrix(!0,!1),r.push([c,o.clone().multiply(f.matrixWorld)]))});let{pos:s,index:a}=ly(r);if(!a.length)return null;let i=new We;i.setAttribute("position",new Oe(s,3)),i.setAttribute("normal",new Oe(s.map((f,h)=>h%3===1?1:0),3)),i.setIndex(a);let m=new ke(i,new ut({color:3809557,side:Ue}));return m.name="The boards under the tiles",m.userData.houseWarp=m.userData.keepPainted=!0,n.add(m),m}var fy=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:s},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+s*(s>0?t.z:n.z)+a>=1e-6),Cl=128,ih=2400,rh=2;function uy(e,t=ih){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var dy=new Ee;function ah(e,t,n,o=e.geometry.attributes.position,r=null){let s=(r?dy.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,i=o.isInterleavedBufferAttribute?o.data.array:o.array,m=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,f=o.offset||0,h=o.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,c=[];for(let d=0;d<a;d+=Cl*3){let l=new Xe,{min:u,max:v}=l;for(let x=d,E=Math.min(a,d+Cl*3);x<E;x++){let w=(t?t[x]:x)*m+f,y=i[w]*h,g=i[w+1]*h,M=i[w+2]*h,S=s[0]*y+s[4]*g+s[8]*M+s[12],_=s[1]*y+s[5]*g+s[9]*M+s[13],p=s[2]*y+s[6]*g+s[10]*M+s[14];S<u.x&&(u.x=S),S>v.x&&(v.x=S),_<u.y&&(u.y=_),_>v.y&&(v.y=_),p<u.z&&(u.z=p),p>v.z&&(v.z=p)}c.push(l.expandByScalar(n))}return c}function ch(){let e=[],t=new WeakSet,n=[],o={};function r(c,d=.02,l=!1){if(t.has(c)||!uy(c,l||c.userData.houseWarp?1:ih))return null;t.add(c),c.updateWorldMatrix(!0,!1);let u=c.geometry,v=new Map,x=c.matrixWorld.clone(),E=l?.isMatrix4?n.find(y=>y.equals(l))||n[n.push(l.clone())-1]:null;for(let y of new Set([u.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(g=>g.index)])){if(y===void 0||y&&!y.array)continue;let g=ah(c,y?y.array:null,d,void 0,E),M=new Xe;for(let S of g)M.union(S),E&&(S.room=!0,S.slack=Math.max(0,d-.02));v.set(y||o,{boxes:g,all:M,bytes:y?y.array.BYTES_PER_ELEMENT:1,count:y?y.count:u.attributes.position.count})}let w={mesh:c,g:u,at:x,levels:v,runs:[],stray:d,indoors:!!l,frame:E,house:!!c.userData.houseWarp,own:c.onBeforeRender!==Yr.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...v.values()].map(y=>y.boxes.length))};return e.push(w),w}function s(c,d=null){let l=e.find(E=>E.mesh===c),u=c.userData.lod,v=c.geometry.attributes.position;if(!l||!u||!l.at.equals(c.matrixWorld))return;let x=d?{array:d,itemSize:3,count:d.length/3}:v;if(x.isInterleavedBufferAttribute?x.data.array:x.array){for(let E of[u.near,u.far,...(u.fine||[]).map(w=>w.index)])if(E?.array&&!l.levels.has(E)){let w=ah(c,E.array,l.stray,x,l.frame),y=new Xe;for(let g of w)y.union(g),l.frame&&(g.room=!0,g.slack=Math.max(0,l.stray-.02));l.levels.set(E,{boxes:w,all:y,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),w.length>l.most&&(l.most=w.length,l.runs.length=0)}}}function a(c,d,{whole:l,ranges:u,boxes:v,levels:x},E){let w=e.find(M=>M.mesh===c);if(!w||!w.frame||w.own||!w.levels.has(c.geometry.index))return!1;let y=[],g=new Xe;for(let M=0;M<v.length;M+=6){let S=new Xe;S.min.fromArray(v,M),S.max.fromArray(v,M+3),S.expandByScalar(w.stray),S.room=!0,S.slack=Math.max(0,w.stray-.02),y.push(S),g.union(S)}return w.levels.set(d,{boxes:y,all:g,bytes:d.array.BYTES_PER_ELEMENT,count:l,ranges:u,levels:x,errors:E}),y.length>w.most&&(w.most=y.length,w.runs.length=0),c.geometry.setIndex(d),c.geometry.setDrawRange(0,l),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function m(c,d,l,u,v=null,x=0){let{mesh:E,g:w,at:y}=c,g=E.geometry===w?c.levels.get(w.index||o):null;if(!g||!E.frustumCulled||!y.equals(E.matrixWorld))return null;let{count:M}=g,S=c.runs[d]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},_=Math.max(0,w.drawRange.start),p=Math.min(M,_+w.drawRange.count),z=v?v.grain:0;return x&&S.sight===x&&S.level===g&&S.block===u&&S.grain===z&&S.from===_&&S.upto===p?S.said:(S.sight=x,S.level=g,S.block=u,S.grain=z,S.from=_,S.upto=p,S.said=f(c,g,S,l,u,v,_,p))}function f(c,d,l,u,v,x,E,w){let{boxes:y,bytes:g}=d;if(l.count=l.drawn=0,!u.intersectsBox(d.all))return l;let M=fy(u,d.all);if(v?.apart?.(d.all)&&(v=null),c.own)return y.some(b=>(M||u.intersectsBox(b))&&!(v&&v.hides(b)))?null:i;if(d.ranges){let{ranges:b,levels:k,errors:A}=d,H=0,P=-1;for(let L=0;L<y.length;L++){let C=y[L];if(!(M||u.intersectsBox(C))||v&&v.hides(C))continue;let R=0;if(x){let D=Math.max(C.min.x-x.x,0,x.x-C.max.x),W=Math.max(C.min.y-x.y,0,x.y-C.max.y),U=Math.max(C.min.z-x.z,0,x.z-C.max.z),q=Math.sqrt(D*D+W*W+U*U)*x.grain;for(;R<A.length&&A[R]<=q;)R++}let T=b[(L*k+R)*2],B=b[(L*k+R)*2+1];B&&(T===P?l.counts[H-1]+=B:(l.starts[H]=T*g,l.counts[H++]=B),P=T+B,l.drawn+=B)}return l.count=H,l}let S=Cl*3,_=0,p=-rh-2,z=0;for(let b=Math.floor(E/S),k=Math.min(y.length,Math.ceil(w/S));b<k;b++){if(!(M||u.intersectsBox(y[b]))||v&&v.hides(y[b]))continue;let A=Math.max(E,b*S),H=Math.min(w,(b+1)*S);_&&b-p<=rh+1?l.counts[_-1]+=H-z:(l.starts[_]=A*g,l.counts[_++]=H-A),p=b,z=H}l.count=_;for(let b=0;b<_;b++)l.drawn+=l.counts[b];return l}return{add:r,boxesNow:c=>e.find(l=>l.mesh===c&&!l.frame)?.levels.get(c.geometry.index||o)?.boxes||null,has:c=>e.some(d=>d.mesh===c),levelsOf:s,graded:a,pass:m,bodies:e}}var sh={path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Br(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(sh[e.name])return sh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{abs:w0,atan2:b0,ceil:lh,cos:Pl,floor:Ts,max:As,min:my,PI:Wl,sin:Nl,sqrt:fh}=Math,S0=(e,t)=>fh(e*e+t*t),vo=300,Ha=.5,py=84,ir=lh(py/Ha),hy=.06,vy=.1,Ol=.06,xy=0;function uh(e,t=.02){let{N:n,x0:o,z0:r,cw:s,ch:a,h:i}=e,m=new Float32Array(vo*ir),f=new Float32Array(vo),h=NaN,c=0,d=0,l=0,u=2*Wl/vo,v=0,x=!0,E=0,w=new Float64Array(n*n).fill(-9);for(let b=0;b<n-1;b++)for(let k=0;k<n-1;k++){let A=b*n+k;w[A]=my(i[A],i[A+1],i[A+n],i[A+n+1])}let y=new Float64Array(ir),g=new Float64Array(ir),M=new Int32Array(vo);function S(b){M[b]=E;let k=n-1,A=t+hy,H=Pl(l+b*u),P=Nl(l+b*u),L=-1/0,C=x,R=0;for(let T=0,B=b*ir;T<ir;T++,B++){let D=y[T],W=Ts((h+H*D-o)/s-.5),U=Ts((d+P*D-r)/a-.5),q=W<0||U<0||W>=k||U>=k?-9:w[U*n+W];if(q<A)L=-1/0,C=!1;else{let K=(q-vy-c)/g[T];K>L&&(L=K),C&&(R=g[T])}m[B]=L}f[b]=R}function _(b){if(!(b.y<t-.2))return!1;if(w0(b.x-h)+w0(b.y-c)+w0(b.z-d)<Ol)return!0;h=b.x,c=b.y,d=b.z,E=++xy;let k=o+n*s,A=r+n*a;if(v=Ts(S0(As(o-h,0,h-k),As(r-d,0,d-A))/Ha)*Ha,x=v<4,l=-Wl,u=2*Wl/vo,!x){let H=b0((r+A)/2-d,(o+k)/2-h),P=Pl(H),L=Nl(H),C=0;for(let R of[o-h,k-h])for(let T of[r-d,A-d])C=As(C,w0(b0(P*T-L*R,P*R+L*T)));l=H-C,u=2*C/(vo-1)}for(let H=0;H<ir;H++)y[H]=v+(H+.5)*Ha,g[H]=v+(H+1)*Ha;return!0}function p(b){return b.bank>>1!==E&&(b.bank=E*2+(z(b)?1:0)),(b.bank&1)===1}function z({min:b,max:k}){let A=As(b.x-h,0,h-k.x),H=As(b.z-d,0,d-k.z),P=S0(A,H)-Ol,L=Ts((P-v)/Ha)-2;if(L<0||L>=ir)return!1;let C=(b.x+k.x)/2-h,R=(b.z+k.z)/2-d,T=b0(R,C),B=S0(k.x-b.x,k.z-b.z)/2,D=S0(C,R);if(D<2*B)return!1;let W=B/fh(D*D-B*B),U=D+B,q=(k.y-c+Ol)/P,K=x?T-l:b0(Nl(T-l-u*vo/2),Pl(T-l-u*vo/2))+u*vo/2,$=Ts((K-W)/u)-1,j=lh((K+W)/u)+1;if(!x&&($<0||j>=vo))return!1;for(let oe=$;oe<=j;oe++){let Y=(oe%vo+vo)%vo;if(M[Y]!==E&&S(Y),!(m[Y*ir+L]>q)||f[Y]&&U>f[Y]-1)return!1}return!0}return{from:_,hides:p}}function gy(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let h=0;h<o;h++)r[h]=t(n[h*3]);let s=4096,a=new Uint32Array(s+1),i=h=>Math.min(s-1,Math.max(0,h*s|0));for(let h=0;h<o;h++)a[i(r[h])+1]++;for(let h=0;h<s;h++)a[h+1]+=a[h];let m=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),f=new Float32Array(o);for(let h=0;h<o;h++){let c=a[i(r[h])]++;m[c*3]=n[h*3],m[c*3+1]=n[h*3+1],m[c*3+2]=n[h*3+2],f[c]=r[h]}return e.setIndex(new we(m,1)),f}var yy=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Rs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function dh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,i=null,m=e,f=n,h=null,c=0;function d(v,x,E=!1){let w=v.geometry.index.count;if(h=E?fm(v.geometry,x,e):null,i=h?null:gy(v.geometry,x),a=v,l(m,f),h){let y=null,g=v.geometry;v.onBeforeShadow=()=>{y={...g.drawRange},Oc(g,h,m,1,!0)},v.onAfterShadow=()=>{y&&g.setDrawRange(y.start,y.count),y=null}}console.info(`leaf cards: ${w/3} triangles sorted by seed; the main pass draws ${(v.geometry.drawRange.count/w*100).toFixed(0)} %`)}function l(v,x,E=!1){s.uLeafKeep.value=v,s.uLeafScale.value=x,h?Oc(a.geometry,h,v,c,E):a&&a.geometry.setDrawRange(0,yy(i,v))}function u(v,x=0){if(c=r?Rs(10,17,v)+Rs(18,30,v):Rs(Math.max(10,.017*x),Math.max(18,.034*x),v)+Rs(Math.max(28,.049*x),Math.max(52,.096*x),v),f=n*(1+.15*Math.min(c,1)+.33*Math.max(c-1,0)),r){let E=Rs(r.from,r.to,v);m=e+(r.keep-e)*E,f=Math.min(f,1.5)*(1+((r.scale||1)-1)*E)}return m}return{uniforms:s,attach:d,update:u,main:()=>l(m,f),mirror:()=>l(Math.min(t,m*(t/e)),r?f:o,!0),keep:e}}var mh=!1;function Bn(e){mh||(mh=!0,_t({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function ph(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function hh(e){addEventListener("error",()=>{ph()&&Bn("The island could not load.")}),addEventListener("unhandledrejection",()=>{ph()&&Bn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),Bn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function vh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function xh(e,{phone:t,still:n,off:o,plain:r,ktx2Code:s,withTextures:a,decodeWorkers:i,room:m,letGo:f}){let h=t?2146916:2169008,c,d=!1;e.prefetch=()=>{if(d||n||!window.caches||document.hidden||navigator.connection?.saveData)return;d=!0;let l=Uu(t);t&&s().catch(()=>{}),c=caches.open("isola-world").then(async u=>{if(await u.match(l))return null;let v=await fetch(l,{priority:"low"});if(!v.ok)return null;let x=0,w=await(v.body&&typeof TransformStream=="function"?new Response(v.body.pipeThrough(new TransformStream({transform(y,g){x+=y.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(x/h,1))),g.enqueue(y)}}))):v).blob();return w.size!==h?null:(u.put(l,new Response(w)).catch(()=>{}),w)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let l=e.T={};e.progress=0;let u=c;c=null;let v,x=r;try{v=i();let E=import("./interior-XO2P7OP4.js");E.catch(()=>{}),t&&(x=await a());let{loadInterior:w}=await E;await w({...m(),approaching:u,loader:x,phone:t,marks:l,onProgress:y=>{e.T===l&&e.state==="loading"&&(e.progress=Math.max(e.progress,y))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&($o().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",$o().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,f()),v?.(),x!==r&&x.ktx2Loader.dispose()}}}var M0=8;function gh({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:M0},()=>new ft(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new ft(1,1,-1,-1)}},a=-1e9,i=NaN,m=NaN,f=()=>{for(let c of r)c.set(0,0,-1e4,0);a=-1e9};function h(c,d){if(s.uPartNow.value=d,Math.hypot(c.x-i,c.z-m)>2.5&&f(),i=c.x,m=c.z,c.y-e(c.x,c.z)>2.6)r[0].w=0;else{if(d-a>t&&r[0].w>0&&Math.hypot(c.x-r[1].x,c.z-r[1].y)>.05){for(let u=M0-1;u>1;u--)r[u].copy(r[u-1]);r[1].set(c.x,c.z,d,1),a=d}r[0].set(c.x,c.z,d,1)}let l=s.uPartBox.value;l.set(1e9,1e9,-1e9,-1e9);for(let u of r)u.w>0&&d-u.z<o&&(l.x=Math.min(l.x,u.x-n),l.y=Math.min(l.y,u.y-n),l.z=Math.max(l.z,u.x+n),l.w=Math.max(l.w,u.y+n))}return{uniforms:s,update:h,clear:f,on:s.uPartOn}}var E0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${M0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${M0-1}; i++) {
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
`;var yh=3,Lt=1,ql={desk:2.65,phone:3.1},Sy=(e,t="desk")=>Math.pow(ql[t]/Math.max(e,ql[t]),1.45),Fl=26,My={desk:[[2.4,7],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,5],[4.4,4],[5.8,3],[7.6,3],[10.5,2],[16,2]]},wh={desk:1700,phone:800},Ey=e=>My[e].map(([t,n],o,r)=>{let s=o?r[o-1][0]:0;return{to:t,pairs:n,from:s,blades:Math.ceil(wh[e]*Sy(s,e))}});function bh(e,t,n,o=320){let r=new Uint16Array(o*o*4),s=Ia.toHalfFloat;for(let i=0,m=0;i<o;i++)for(let f=0;f<o;f++){let h=e.x+(f+.5)/o*e.z,c=e.y+(i+.5)/o*e.w,d=t(h,c);r[m++]=s(d),r[m++]=s(d>-.06?Math.max(-.5,Math.min(1,n(h,c))):-.5);let[l,u]=cu(h,c);r[m++]=s(l),r[m++]=s(u)}let a=new $n(r,o,o,Kr,Vn);return a.magFilter=a.minFilter=lo,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var _y=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${Fl} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Fl}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${Fl}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
`,zy=`
varying vec3 vC; varying vec2 vEdge; varying float vAcross;
void main(){

  float w=max(fwidth(vAcross),1e-4), fold=smoothstep(-w,w,vAcross-.08), rim=smoothstep(-w,w,vAcross-.58);
  gl_FragColor=vec4(vC*(1.-.13*vEdge.y*(1.-fold)+.42*vEdge.x*rim),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,ky=[],_0=[],Ty=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function Ay(e,t,n,o,r){for(let s=0;s<e.length;s++){let{normal:a,constant:i}=e[s];if(!(a.x*(t+(a.x>0?Lt+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?Lt+.35:-.35))+i>0))return!1}return!0}function Ry(e,t){let n=e.image.width,o=e.image.data,r=Ia.fromHalfFloat,s=l=>Math.floor((t.x+(l+.5)/n*t.z)/Lt),a=l=>Math.floor((t.y+(l+.5)/n*t.w)/Lt),i=s(0),m=a(0),f=s(n-1)-i+1,h=a(n-1)-m+1,c=new Float64Array(f*h).fill(1/0),d=new Float64Array(f*h).fill(-1/0);for(let l=0;l<n;l++)for(let u=0;u<n;u++){let v=(l*n+u)*4,x=r(o[v]);if(r(o[v+1])<=0||x<.05)continue;let E=(s(u)-i)*h+a(l)-m;c[E]=Math.min(c[E],x),d[E]=Math.max(d[E],x)}return{a:i,c:m,w:f,h,low:c,high:d}}function Ly(e,t,n,o,r){let{a:s,c:a,w:i,h:m,low:f,high:h}=o,c=n.at(-1).to,d=0,l=Math.max(s,Math.floor((e.x-c)/Lt)),u=Math.min(s+i-1,Math.floor((e.x+c)/Lt)),v=Math.max(a,Math.floor((e.z-c)/Lt)),x=Math.min(a+m-1,Math.floor((e.z+c)/Lt));for(let E=l;E<=u;E++)for(let w=v;w<=x;w++){let y=E*Lt,g=w*Lt,M=Math.max(y-e.x,0,e.x-y-Lt),S=Math.max(g-e.z,0,e.z-g-Lt);if(M*M+S*S>c*c*1.0001)continue;let _=(E-s)*m+w-a,p=f[_],z=h[_];if(z<p)continue;let b=Math.max(p-e.y,0,e.y-z),k=Math.sqrt(M*M+b*b+S*S);if(k>=c||t&&!Ay(t,y,g,p,z))continue;let A=ky[d]||={x:.5,z:.5,d:.5,level:0},H=0;for(;H<n.length&&!(k<n[H].to);)H++;A.x=y,A.z=g,A.d=k,A.level=H,_0[d++]=A}_0.length=d,_0.sort(Ty);for(let E=0;E<d;E++)r(_0[E]);return d}function Sh(e,t,n,o){t.uTurf.value=n;let r=Ey(e),s=new dn,a=new Ee,i=new Pt,m=new ze;s.name="fine_turf";let f=new at({side:Ue,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:Xn+vn+fi+E0()+ds+c2+Qi+_y,fragmentShader:zy,uniforms:{...t,uMost:{value:wh[e]},uReach:{value:r.at(-1).to},uFull:{value:ql[e]},uPx:{value:.001}}});f.name="fine turf";let h=Ry(n,o),c=(w,y)=>(Math.round(w/Lt)-h.a)*h.h+Math.round(y/Lt)-h.c,d=r.map((w,y)=>{let g=new pf,M=r[y+1],S=e==="phone"?w.to+100*w.pairs+(M&&M.pairs<w.pairs?1e3*M.pairs:0):0,_=e==="phone"?1:{3:1.14,4:1.03}[w.pairs]||1,p=[],z=[],b=Math.ceil(Math.PI*((w.to/Lt+1.5)**2-Math.max(0,w.from/Lt-1)**2));for(let H=0;H<w.pairs;H++){let P=e==="phone"?H/(w.pairs-1):1-(1-H/(w.pairs-1))**1.3;p.push(P,-_,S,P,_,S),H&&(z.push(H*2-2,H*2-1,H*2),H<w.pairs-1&&z.push(H*2-1,H*2+1,H*2))}g.setAttribute("position",new Oe(p,3)),g.setIndex(z);let k=new rf(new Float32Array(b*4),4,!1,w.blades);k.setUsage(ti),g.setAttribute("aSquare",k),g.instanceCount=0;let A=new ke(g,f);return A.name="fine_turf",A.frustumCulled=A.castShadow=A.matrixAutoUpdate=!1,A.raycast=()=>{},A.renderOrder=-1,A.layers.set(yh),s.add(A),{m:A,g,squares:k,most:b,count:0,blades:w.blades}}),l=()=>{for(let w of d)w.m.visible=w.count>0,w.g.instanceCount=w.count*w.blades,w.count&&(w.squares.clearUpdateRanges(),w.squares.addUpdateRange(0,w.count*4),w.squares.needsUpdate=!0)},u=({x:w,z:y,level:g})=>{let M=d[g];if(M.count>=M.most)return;let S=Math.sin(w*12.9898+y*78.233)*43758.5453,_=M.squares.array,p=M.count++*4;_[p]=w,_[p+1]=y,_[p+2]=S-Math.floor(S),_[p+3]=M.blades},v=new Map,x=(w,y)=>{let g=c(w,y),M=v.get(g);return M||v.set(g,M=new Xe(new X(w-.35,h.low[g]-.05,y-.35),new X(w+Lt+.35,h.high[g]+.5,y+Lt+.35))),M},E={group:s,levels:r,material:f,on:!0,squares:0,update(w,y){if(s.visible=E.on&&w.position.y<24,!!s.visible){w.layers.enable(yh),w.updateMatrixWorld(),i.setFromProjectionMatrix(a.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),y.getDrawingBufferSize(m),f.uniforms.uPx.value=2/(w.projectionMatrix.elements[5]*m.y);for(let g of d)g.count=0;E.squares=Ly(w.position,i.planes,r,h,u),l()}},cut(w){if(!(!w||!s.visible)){E.squares=0;for(let y of d){let g=y.squares.array,M=0;for(let S=0;S<y.count;S++){let _=S*4;w.hides(x(g[_],g[_+1]))||(M!==S&&g.copyWithin(M*4,_,_+4),M++)}y.count=M,E.squares+=M}l()}}};return E}function Hy(e){let t={},n=[];for(let[o,[r,s,a]]of Object.entries(Zp)){let i=r*s,m=a==="b",f=new Uint8Array((m?e.nb:e.nv)*i);n.push({name:o,dst:f,stride:i,blade:m}),t[o]=f.buffer}return{views:t,put(o,r){let s=e.segments[o];for(let{name:a,dst:i,stride:m,blade:f}of n)i.set(new Uint8Array(r[a]),(f?s.b0:s.v0)*m)}}}var Mh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function By(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let s=Xp(e),a=s.segments,i=Math.min(a.length,o),m=Hy(s),f=async()=>{let c=Kp(Dl(s,e));for(let[d,l]of a.entries()){await new Promise(x=>setTimeout(x,0));let{a:u,b:v}=Bl(s,e,t,l);m.put(d,Yp(c,s.params,l,u,v,r))}return{header:s,views:m.views}};if(!n||i<1||typeof Worker>"u")return f();let h=[];try{await new Promise((c,d)=>{let l=0,u=0,v=x=>{if(l>=a.length)return;let E=l++,{a:w,b:y}=Bl(s,e,t,a[E]),g={i:E,seg:a[E],params:s.params,twins:r,a:Mh(w),b:Mh(y)};x.tables||(g.tables=Dl(s,e).slice(),x.tables=!0),x.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let x=0;x<i;x++){let E=new Worker(n,{type:"module"});E.onmessage=({data:w})=>{if(w.error){d(new Error("meadow worker: "+w.error));return}try{m.put(w.i,w.views)}catch(y){d(y);return}++u===a.length?c():v(E)},E.onerror=w=>d(w.error||new Error("meadow worker: "+(w.message||"failed to start"))),h.push(E),v(E)}})}catch(c){return console.warn("meadow: decoding on the main thread ("+c.message+")"),f()}finally{for(let c of h)c.terminate()}return{header:s,views:m.views}}var z0=class{constructor(t,n){this.name=Hl,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Hl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return By(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(o=>o.views[n.stream])):null}};var cr=e=>+(e/1048576).toFixed(1),k0="isola-visit";function Eh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Dy(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,a=0;for(let m of Object.values(s.attributes)){let f=m.isInterleavedBufferAttribute?m.data:m;t.has(f)||(t.add(f),a+=(m.isInterleavedBufferAttribute?f.stride*f.count:m.count*m.itemSize)*Eh(m))}s.index&&!t.has(s.index)&&(t.add(s.index),a+=s.index.count*Eh(s.index)),n+=a;let i=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[i]=(o[i]||0)+a}),{bytes:n,by:o}}function Cy(e,t=[]){let n=new Set,o=0,r=[],s=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let i=a.image,m=i.width||0,f=i.height||0;if(!m||!f)return;let h=m*f*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=h,r.push({name:a.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:m,h:f,mb:cr(h)})};e.traverse(a=>{let i=a.material?[].concat(a.material):[];for(let m of i){for(let f of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(m[f]);if(m.uniforms)for(let f of Object.values(m.uniforms))s(f&&f.value)}});for(let a of t)s(a);return r.sort((a,i)=>i.mb-a.mb),{bytes:o,list:r}}function _h(e){let{renderer:t,scene:n}=e,o=[],r=!1,s=null;try{let h=localStorage.getItem(k0);(h==="loading"||h==="ready")&&(s="died while "+h),localStorage.setItem(k0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(k0,"left")}catch{}});let a=null,i=-1e9,m=(h=!0)=>{let c=performance.now();(h||!a||c-i>1e4)&&(a={geo:Dy(n),tex:Cy(n,e.extraTextures||[])},i=c);let{geo:d,tex:l}=a,u=(e.targets?e.targets():[]).map(S=>({...S,mb:cr(S.w*S.h*S.bpp)})),v=+u.reduce((S,_)=>S+_.mb,0).toFixed(1),x=o.slice().sort((S,_)=>S-_),E=x.length?{median:+x[x.length>>1].toFixed(1),p90:+x[Math.floor(x.length*.9)].toFixed(1),n:x.length}:null,w=performance.memory?cr(performance.memory.usedJSHeapSize):null,y=e.load?e.load():{},g=S=>y[S]===void 0?null:Math.round(y[S]-y.t0),M=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[M.width,M.height],css:[innerWidth,innerHeight],geometryMB:cr(d.bytes),geometryBy:Object.fromEntries(Object.entries(d.by).sort((S,_)=>_[1]-S[1]).slice(0,12).map(([S,_])=>[S,cr(_)])),texturesMB:cr(l.bytes),textures:l.list.slice(0,12),targetsMB:v,targets:u,totalMB:+(cr(d.bytes)+cr(l.bytes)+v+(w||0)).toFixed(0),heapMB:w,frame:E,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>m(!0);let f=null;if(e.overlay){f=document.createElement("pre"),f.id="stats",f.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(f);let h=()=>{let c=m(!1),d=c.tier||{};f.textContent=[`${c.build}  ${d.memory?"phone tier":"desktop tier"}${d.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${d.applied&&d.applied.length?"  ladder "+JSON.stringify(d.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(o.push(h),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(k0,"ready")}catch{}},snapshot:m}}var Py=.7,zh=.7,kh=1.3,Wy=1.5,Il=.25,Ny=[2,3];function Th({camera:e,grid:t,eye:n=1.8,pad:o=Py}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function s(u){let x=u.geometry.attributes.position;u.updateWorldMatrix(!0,!1);let E=new X,w=new Xe().setFromObject(u),y={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<x.count;g++){E.fromBufferAttribute(x,g).applyMatrix4(u.matrixWorld);let M=Math.min(111,Math.max(0,Math.floor((E.x-y.x0)/y.cw))),_=Math.min(111,Math.max(0,Math.floor((E.z-y.z0)/y.ch)))*112+M;E.y>y.h[_]&&(y.h[_]=E.y)}for(let g=0;g<6;g++){let M=y.h.slice();for(let S=0;S<112;S++)for(let _=0;_<112;_++){let p=S*112+_;if(M[p]>-1e8)continue;let z=-1e9;for(let[b,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let A=_+b,H=S+k;if(A<0||H<0||A>=112||H>=112)continue;let P=M[H*112+A];P>z&&(z=P)}z>-1e8&&(y.h[p]=z)}}for(let g=0;g<12544;g++)y.h[g]<-1e8&&(y.h[g]=0);r.grid=y}function a(u,v){let x=r.grid;if(!x)return 0;let E=(u-x.x0)/x.cw-.5,w=(v-x.z0)/x.ch-.5;if(E<-1||w<-1||E>x.N||w>x.N)return 0;let y=Math.min(x.N-2,Math.max(0,Math.floor(E))),g=Math.min(x.N-2,Math.max(0,Math.floor(w))),M=Math.min(1,Math.max(0,E-y)),S=Math.min(1,Math.max(0,w-g)),_=x.h,p=x.N,z=_[g*p+y]*(1-M)+_[g*p+y+1]*M,b=_[(g+1)*p+y]*(1-M)+_[(g+1)*p+y+1]*M;return z*(1-S)+b*S}let i=new X,m=new X;function f(u,v,x){u.updateWorldMatrix(!0,!1),u.geometry.computeBoundingBox();let E=new X;u.matrixWorld.decompose(new X,new St,E);let w=u.geometry.boundingBox.clone();w.min.x-=v/E.x,w.max.x+=v/E.x,w.min.y-=v/E.y,w.max.y+=v/E.y,w.min.z-=v/E.z,w.max.z+=v/E.z,r.boxes.push({mat:u.matrixWorld.clone(),inv:u.matrixWorld.clone().invert(),bb:w,tag:x})}function h(u,v){u.updateWorldMatrix(!0,!1);let x=u.geometry.attributes.position,E=new X,w=[],y=0,g=0,M=-1e9;for(let P=0;P<x.count;P+=Math.max(1,Math.floor(x.count/2e3)))E.fromBufferAttribute(x,P).applyMatrix4(u.matrixWorld),w.push([E.x,E.z]),y+=E.x,g+=E.z,M=Math.max(M,E.y);y/=w.length,g/=w.length;let S=0,_=0,p=0;for(let[P,L]of w)S+=(P-y)**2,_+=(P-y)*(L-g),p+=(L-g)**2;let z=.5*Math.atan2(2*_,S-p),b=Math.cos(z),k=Math.sin(z),A=1e9,H=-1e9;for(let[P,L]of w){let C=(P-y)*b+(L-g)*k;A=Math.min(A,C),H=Math.max(H,C)}r.lines.push({ax:y+b*A,az:g+k*A,bx:y+b*H,bz:g+k*H,r:v,top:M+v})}function c(u,v){let x=u.dot(v);x<0&&u.addScaledVector(v,-x)}function d(u){let v=1e9;for(let E of r.boxes)v=Math.min(v,E.bb.clampPoint(i.copy(u).applyMatrix4(E.inv),i).applyMatrix4(E.mat).distanceTo(u));for(let E of r.lines){let w=E.bx-E.ax,y=E.bz-E.az,g=Math.min(1,Math.max(0,((u.x-E.ax)*w+(u.z-E.az)*y)/(w*w+y*y||1)));v=Math.min(v,Math.hypot(Math.max(0,Math.hypot(u.x-E.ax-g*w,u.z-E.az-g*y)-E.r),Math.max(0,u.y-E.top)))}let x=r.trunk;return x&&(v=Math.min(v,Math.hypot(Math.max(0,Math.hypot(u.x-x.x,u.z-x.z)-x.r),Math.max(0,u.y-x.top)))),v}function l(u,v=!1){let x=e.position;if(!v)for(let M of r.boxes){if(i.copy(x).applyMatrix4(M.inv),!M.bb.containsPoint(i))continue;let S=[i.x-M.bb.min.x,M.bb.max.x-i.x,1/0,M.bb.max.y-i.y,i.z-M.bb.min.z,M.bb.max.z-i.z],_=0;for(let p=1;p<6;p++)S[p]<S[_]&&(_=p);_===0?i.x=M.bb.min.x:_===1?i.x=M.bb.max.x:_===3?i.y=M.bb.max.y:_===4?i.z=M.bb.min.z:i.z=M.bb.max.z,x.copy(i.applyMatrix4(M.mat)),u&&(m.set(_===0?-1:_===1?1:0,_===3?1:0,_===4?-1:_===5?1:0).transformDirection(M.mat),c(u,m))}for(let M of r.lines){if(x.y>M.top)continue;let S=M.bx-M.ax,_=M.bz-M.az,p=S*S+_*_||1,z=Math.min(1,Math.max(0,((x.x-M.ax)*S+(x.z-M.az)*_)/p)),b=x.x-(M.ax+z*S),k=x.z-(M.az+z*_),A=Math.hypot(b,k);if(A<M.r){let H=M.r/Math.max(A,1e-4);x.x=M.ax+z*S+b*H,x.z=M.az+z*_+k*H,u&&A>1e-4&&c(u,m.set(b/A,0,k/A))}}let E=r.trunk;if(E&&x.y<E.top){let M=x.x-E.x,S=x.z-E.z,_=Math.hypot(M,S);if(_<E.r){let p=E.r/Math.max(_,1e-4);x.x=E.x+M*p,x.z=E.z+S*p,u&&_>1e-4&&c(u,m.set(M/_,0,S/_))}}if(v)return;let w=d(x);r.close=w<Ny[r.close?1:0];let y=r.close?Math.min(e.near,Il):r.was&&!r.hold?Wy:e.near;r.was=r.close,y!==e.near&&(e.near=y,e.updateProjectionMatrix());let g=Math.max(1.2,a(x.x,x.z)+r.eye);x.y<g&&(x.y=g,u&&u.y<0&&(u.y=0))}return{COLLIDE:r,solid:d,groundY:a,registerBox:f,registerLine:h,buildGroundGrid:s,collideCamera:l}}function Oy(e,t){e?.addEventListener("animationend",n=>{n.animationName==="tip-fade"&&e.classList.add("gone")}),t?.addEventListener?.("change",()=>{t.matches&&e?.classList.remove("gone")})}function Ah({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:s,fov0:a,touchFirst:i,onHeroKey:m,groundY:f=null,locked:h=()=>!1}){let c=o,d=0,l={on:!0,vel:new X,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function u(){let R=new X;e.getWorldDirection(R),l.pitch=Math.asin(wo.clamp(R.y,-1,1)),l.yaw=Math.atan2(-R.x,-R.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let v={f:0,r:0},x=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),x=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."),Oy(document.getElementById?.("turn"),globalThis.matchMedia?.("(orientation: landscape)")))}let w=R=>{R.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",R=>{if(!(h()||!l.on||R.button>1)&&(R.pointerType==="touch"&&E(),!l.drag)){l.drag=!0,l.dragId=R.pointerId,l.lastX=R.clientX,l.lastY=R.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(R.pointerId)}catch{}}}),addEventListener("pointermove",R=>{if(h()||!l.on||!l.drag||R.pointerId!==l.dragId)return;let T=R.pointerType==="touch"?.003:.0016,B=D=>Math.max(-150,Math.min(150,D));l.lookX-=B(R.clientX-l.lastX)*T,l.lookY-=B(R.clientY-l.lastY)*T,l.lastX=R.clientX,l.lastY=R.clientY}),addEventListener("pointerup",w),addEventListener("pointercancel",w),n.addEventListener("lostpointercapture",w),n.addEventListener("contextmenu",R=>{R.preventDefault(),l.drag&&w({pointerId:l.dragId})});let y=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function M(R){let T=R.clientX-g.cx,B=R.clientY-g.cy,D=Math.hypot(T,B),W=Math.min(D/g.R,1),U=D>0?T/D:0,q=D>0?B/D:0,K=W<.12?0:(W-.12)/.88;v.r=U*K,v.f=-q*K,y.style.transform=`translate(${(U*W*g.R).toFixed(1)}px, ${(q*W*g.R).toFixed(1)}px)`}function S(R){R&&R.pointerId!==g.id||(g.id=-1,v.f=v.r=0,r.classList.remove("live"),y.style.transform="")}r.addEventListener("pointerdown",R=>{if(h()||g.id>=0)return;E();let T=r.getBoundingClientRect();g.cx=T.left+T.width/2,g.cy=T.top+T.height/2,g.id=R.pointerId,r.classList.add("live");try{r.setPointerCapture(R.pointerId)}catch{}M(R),R.preventDefault()}),r.addEventListener("pointermove",R=>{R.pointerId===g.id&&M(R)}),r.addEventListener("pointerup",S),r.addEventListener("pointercancel",S),r.addEventListener("lostpointercapture",S),i&&E();function _(R){if(h())return;let B=R>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!C()?1:1-Math.exp(-R*14),D=l.lookX*B,W=l.lookY*B;l.lookX-=D,l.lookY-=W,l.yaw+=D,l.pitch=wo.clamp(l.pitch+W,-1.25,1.25);let U=l.yaw,q=l.pitch,K=Math.cos(q);l.push.f=(b.w?1:0)-(b.s?1:0)+v.f,l.push.r=(b.d?1:0)-(b.a?1:0)+v.r;let $=l.ground,j=$&&$.update(e.position,R),oe=!!(j&&j.walk),Y=oe?A.set(-Math.sin(U),0,-Math.cos(U)):A.set(-Math.sin(U)*K,Math.sin(q),-Math.cos(U)*K),ne=H.set(Math.cos(U),0,-Math.sin(U)),ee=P.set(0,0,0);b.w&&ee.add(Y),b.s&&ee.sub(Y),b.d&&ee.add(ne),b.a&&ee.sub(ne),(v.f||v.r)&&ee.addScaledVector(Y,v.f).addScaledVector(ne,v.r);let re=ee.lengthSq()>0,le=f?f(e.position.x,e.position.z):0,ae=le>.15?1-Math.min(1,Math.max(0,(e.position.y-le-6)/14)):0,te=j?j.speed:18,I=te+(Math.min(te,9)-te)*ae;if(re){let F=ee.length();ee.multiplyScalar(I*Math.min(F,1)/F)}let Z=re?4:6;if(re&&(d+=R,d>=.65&&c.classList.add("used")),l.vel.lerp(ee,1-Math.exp(-R*Z)),!re&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,R),oe)$.constrain(e.position,l.vel,R);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let F=e.position.x-14.5,N=e.position.z,G=Math.hypot(F,N);G>300&&(e.position.x=14.5+F*300/G,e.position.z=N*300/G)}l.roll=0,e.rotation.set(q,U,0,"YXZ"),$?.guiding||s(l.vel,oe),t.target.copy(e.position).addScaledVector(Y,60)}let p=new Set(["w","a","s","d"]);function z(R){return R instanceof Element&&!!R.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",R=>{if(h()||R.repeat||R.isComposing||R.metaKey||R.ctrlKey||R.altKey||z(R.target))return;let T=R.key.toLowerCase();if(T==="h"){l.ground?.guiding||m();return}p.has(T)&&(b[T]=!0,c.querySelector(`[data-key="${T}"]`).classList.add("held"),R.preventDefault())}),addEventListener("keyup",R=>{let T=R.key.toLowerCase();p.has(T)&&(b[T]=!1,c.querySelector(`[data-key="${T}"]`).classList.remove("held"))});let b={w:!1,a:!1,s:!1,d:!1};function k(){for(let R in b)b[R]=!1;c.querySelectorAll(".held").forEach(R=>R.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),S()}addEventListener("blur",k),addEventListener("focusin",R=>{z(R.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let A=new X,H=new X,P=new X;function L(R){if(h()||!(b.w||b.a||b.s||b.d)||(e.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6))return;A.normalize(),H.set(-A.z,0,A.x);let T=Math.max(t.getDistance(),8)*.2*R;P.set(0,0,0),b.w&&P.addScaledVector(A,T),b.s&&P.addScaledVector(A,-T),b.d&&P.addScaledVector(H,T),b.a&&P.addScaledVector(H,-T),e.position.add(P),t.target.add(P);let B=t.target.x-14.5,D=t.target.z,W=Math.hypot(B,D);if(W>260){let U=260/W,q=new X(B*(U-1),0,D*(U-1));t.target.add(q),e.position.add(q)}}function C(){return b.w||b.a||b.s||b.d||!!(v.f||v.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:v,KEYS:b,syncFromCamera:u,fly:_,walk:L,releaseMovement:k,enableTouch:E,active:C,get touchActive(){return x}}}function Rh({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:s,onDprChange:a,light:i=!1,hooks:m={}}){let f=n||t.get("tier")==="phone"||i;f&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let h=L=>Math.min(L,i?1:f?1.5:2),c=h(devicePixelRatio),d=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,l=d(),u=f?2e6:42e5,v=L=>{let C=innerWidth*innerHeight*L*L;return C>u?L*Math.sqrt(u/C):L},x={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:f?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function w(){e.setDrawingBufferSize(innerWidth,innerHeight,v(l)),a()}function y(L){l=L,w()}let g,M=!1;function S(){clearTimeout(g),M=!1,g=setTimeout(()=>{M=innerWidth>0&&innerHeight>0},100)}function _(){return M?(M=!1,w(),!0):!1}function p(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=h(devicePixelRatio),l=Math.min(d(),E),S(),p()},{once:!0})}p();function z(L){let C=[];if(L.dpr!==void 0){if(L.dpr>=l)return null;let R=E;E=L.dpr,y(Math.min(l,E)),C.push(()=>{E=R,y(Math.min(d(),E))})}if(L.mirror){let R=s();if(!R)return null;let T=R.width;R.setSize(L.mirror,L.mirror),C.push(()=>R.setSize(T,T))}if(L.shadow){let R=r.shadow;r.shadow=Math.min(r.shadow||4096,L.shadow),C.push(()=>{r.shadow=R})}if(L.mirrorHalf){let R=r.mirrorHalf;r.mirrorHalf=!0,C.push(()=>{r.mirrorHalf=R})}if(L.shadowHold){let R=r.shadowHold;r.shadowHold=!0,C.push(()=>{r.shadowHold=R})}if(L.kuwHalf&&m.kuwHalf){let R=m.kuwHalf(!0);C.push(()=>m.kuwHalf(R))}if(L.samples!==void 0&&m.samples){let R=m.samples(L.samples);C.push(()=>m.samples(R))}if(L.bladeNear!==void 0&&m.bladeNear){let R=m.bladeNear(L.bladeNear);C.push(()=>m.bladeNear(R))}return x.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let R of C)R();x.applied.splice(x.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let b=2e3,k=1e4;function A(L){return L.sort((C,R)=>C-R),L[Math.floor(L.length*.1)]}if(x.on&&typeof requestAnimationFrame=="function"){let L=[],C=0,R=performance.now(),T=B=>{let D=B-R;R=B,D>0&&D<200&&(L.push(D),C+=D),C>=b&&L.length>=30&&(x.period=Math.min(x.period,A(L)),L.length=0,C=0),!x.readyAt&&performance.now()-x.t0<6e4&&requestAnimationFrame(T)};requestAnimationFrame(B=>{R=B,requestAnimationFrame(T)})}function H(L,C,R=20){if(L>=200||(x.dts.push(L),x.span+=L,x.span<b||x.dts.length<30))return;let T=x.dts;x.dts=[],x.span=0,x.period=Math.min(x.period,A(T));let B=Math.max(1.5*x.period,R),D=0;for(let U of T)U>B&&D++;if(x.late=D/T.length,x.late>.2){if(x.calm=0,C-x.lastDown<4e3&&x.lastStepUp<x.lastDown)return;for(;x.step<x.ladder.length;){let U=x.step++,q=z(x.ladder[U]);if(q){x.undo.push({i:U,undo:q}),x.lastDown=C;break}}return}x.calm=x.late<.02?x.calm+b:0;let W=x.undo[x.undo.length-1];x.calm<k||!W||(x.ups[W.i]||0)>=2||(x.undo.pop(),W.undo(),x.step=W.i,x.ups[W.i]=(x.ups[W.i]||0)+1,x.calm=0,x.lastStepUp=C)}return{memory:f,light:i,TIER:x,get dpr(){return l},fitDpr:v,applyDpr:y,tierApply:z,tierStep:H,wholeLadder:()=>{for(let L of x.ladder)z(L);x.step=x.ladder.length},requestResize:S,resizeForFrame:_,get resizePending(){return M}}}function Gl(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function Lh(e){let n=new Uint8Array(131072),o=30263;function r(c,d){let l=new Float32Array(c*d);for(let u=0;u<l.length;u++)o=Math.imul(o,1664525)+1013904223>>>0,l[u]=o/4294967296-.5;return(u,v)=>{let x=u*c/256,E=v*d/256,w=Math.floor(x),y=Math.floor(E),g=x-w,M=E-y,S=_=>l[_*c+w]*(1-g)+l[_*c+(w+1)%c]*g;return S(y)*(1-M)+S((y+1)%d)*M}}let s=r(256,256),a=r(108,132),i=r(36,95),m=r(21,18),f=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let d=0;d<256;d++){let l=2*(c*256+d),u=i(d,c);n[l]=f(.54*s(d,c)+.67*a(d,c)+.38*u),n[l+1]=f(1.08*m(d,c)+.46*u)}let h=new e.DataTexture(n,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}var Ul=8,Vl=12,Fy=2;function qy(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/Vl))+1+Math.ceil((n*1.3+o/4)*r)):t}var $l=(e,t=0)=>e+Fy+2+t;function Hh(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new at({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new mn,a=[],i=new Ee,m=new Ee,f=new X,h=new X,c=new St,d=new St,l=new X,u=0,v=0,x=!1,E=!1,w=new Ee,y=new Ee;for(let g=0;n&&g<Ul;g++){let M=new ke(new Lo(2,2/Vl).translate(0,1-(2*g+1)/Vl,0),r);M.frustumCulled=!1,M.renderOrder=g,M.onBeforeRender=()=>{e.beginQuery(o,a[g]||=e.createQuery())},M.onAfterRender=()=>e.endQuery(o),s.add(M)}return{scene:s,get clear(){return u},line(g,M){if(!n)return M;if(x&&e.getQueryParameter(a[Ul-1],e.QUERY_RESULT_AVAILABLE)){for(x=!1,u=0;!E&&u<Ul&&!e.getQueryParameter(a[u],e.QUERY_RESULT);)u++;i.copy(w),m.copy(y),v=u?4:20}if(!u)return M;i.decompose(f,c,l),g.matrixWorld.decompose(h,d,l);let S=c.angleTo(d),_=f.distanceTo(h),p=.5*M*Math.abs(g.projectionMatrix.elements[5]);return S>.2||_>2||!m.equals(g.projectionMatrix)?(u=0,E=x,v=Math.min(v,4),M):qy(u,M,S,_,p)},ask(g){return!n||x||e.isContextLost()||v-- >0?!1:(x=!0,E=!1,w.copy(g.matrixWorld),y.copy(g.projectionMatrix),!0)}}}function Bh({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Xr(2,2,{minFilter:lo,magFilter:lo,colorSpace:Vo,samples:t});o.depthTexture=new ni(2,2),o.depthTexture.type=U1;let r=new mn,s=new ef(-1,1,1,-1,0,1),a=new at({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Lh(Le)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ze(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new ke(new Lo(2,2),a));let i=new at({defines:{FAST:0,CEL:0},uniforms:a.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),m=new mn;m.add(new ke(new Lo(2,2),i));let f=Hh(e.getContext(),{tDepth:a.uniforms.tDepth,uNear:a.uniforms.uNear,uFar:a.uniforms.uFar}),h=0;function c(D,W,U){let q=e.autoClear;D.scissorTest=!1,e.setRenderTarget(D),e.clear(),D.scissor.set(0,0,D.width,Math.min(U,D.height)),D.scissorTest=!0,e.setRenderTarget(D),e.autoClear=!1,e.render(W,s),e.autoClear=q,D.scissorTest=!1}let d=n,l,u;function v(){let D=d?lo:Vr,W={type:Vn,minFilter:D,magFilter:D,depthBuffer:!1,generateMipmaps:!1};l?.dispose(),u?.dispose(),l=new Xr(2,2,{...W,minFilter:Vr,magFilter:Vr}),u=new Xr(2,2,W)}v();let x=new at({glslVersion:ic,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:`varying vec2 vUv;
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
      }`}),E=new at({glslVersion:ic,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:x.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),w=new mn,y=new mn;w.add(new ke(new Lo(2,2),x)),y.add(new ke(new Lo(2,2),E));let g=(()=>{let D=e.getContext();return!!(D.getExtension("EXT_color_buffer_float")||D.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function M(){let D=e.getPixelRatio(),W=Math.floor(innerWidth*D),U=Math.floor(innerHeight*D);o.setSize(W,U);let q=d?.5:1;l.setSize(Math.ceil(W*q),Math.ceil(U*q)),u.setSize(l.width,l.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(W,U)}M();let S=null,_=D=>{S=D},p=null,z=D=>{p=D},b=[],k=D=>{b.push(D)};function A(D,W,U){H(D,W,U),p?.(o,W);for(let q of b)q(o,W)}function H(D,W,U){a.uniforms.uNear.value=W.near,a.uniforms.uFar.value=W.far,e.setRenderTarget(o),e.render(D,W);let q=S?S(o,W):o.texture;a.uniforms.tDiffuse.value=q;let K=g&&!U.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001,$=a.uniforms.uCel.value>.001?1:0,j=K&&!d&&!$&&U.skyline!==!1,oe=j?f.line(W,o.height):o.height,Y=h===2?oe:o.height,ne=Y<o.height;if(A.line=Y/o.height,K){let te=x.uniforms;te.tA.value=q,te.uStep.value.set(1/o.width,0),ne?c(l,w,$l(Y,3)):(e.setRenderTarget(l),e.render(w,s)),E.uniforms.tA.value=l.texture,E.uniforms.uStep.value.set(0,1/l.height),ne?c(u,y,$l(Y)):(e.setRenderTarget(u),e.render(y,s)),a.uniforms.tBox.value=u.texture}let ee=a.defines;(ee.FAST!==+K||ee.CEL!==$)&&(ee.FAST=+K,ee.CEL=$,a.needsUpdate=!0),e.setRenderTarget(null),oe<o.height&&!h&&(h=1,e.compileAsync(m,s).then(()=>{h=2},()=>{}));let re=j&&f.ask(W);if(!ne&&!re)return e.render(r,s);let le=e.autoClear,ae=e.getPixelRatio();e.clear(),e.autoClear=!1,re&&e.render(f.scene,s),ne&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(Y+.5)/ae)),e.render(r,s),ne&&(e.setScissor(0,(Y+.5)/ae,o.width,o.height),e.render(m,s),e.setScissorTest(!1)),e.autoClear=le}async function P(D,W,U=null,q=[]){let K=e.getRenderTarget(),$=D.fog;try{e.setRenderTarget(o);let j=U?e.compileAsync(L(U),W,D):e.compileAsync(D,W),oe=null;try{D.fog=null,oe=q.length&&e.compileAsync(L(q),W,D)}finally{D.fog=$}let Y=g&&Promise.all([w,y].map(ee=>e.compileAsync(ee,s)));e.setRenderTarget(null),a.defines.FAST=+g;let ne=e.compileAsync(r,s);await Promise.all([j,oe,Y,ne])}finally{e.setRenderTarget(K)}}let L=D=>({traverse:W=>D.forEach(W),traverseVisible(){}});function C(D,W,U){let q=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(L([D]),U,W)}finally{e.setRenderTarget(q)}}function R(D){o.samples!==D&&(o.samples=D,o.dispose())}function T(D){d!==!!D&&(d=!!D,v(),M())}return{material:a,skyline:f,resize:M,render:A,setDay:_,setOver:z,addOver:k,prepare:P,prepareOne:C,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:l.width,h:l.height,bpp:16}],setSamples:R,setKuwaharaHalf:T,get kuwaharaHalf(){return d},get samples(){return o.samples},get target(){return o}}}function T0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Dh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,r);return s<=8?1:1-T0(8,32,s)*(1-T0(.06,.16,(t.y-.02)/s))}function Ch(e,t,n,o){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||t.y>10||t.y<.5)return n;let{width:a,height:i,data:m}=r,f=(t.x-s.x)*a/s.z-1,h=(t.z-s.y)*i/s.w-1;if(!(f>=-.5&&h>=-.5&&f<a-1&&h<i-1))return n;let c=Math.max(0,f),d=Math.max(0,h),l=Math.floor(c),u=Math.floor(d),v=c-l,x=d-u,E=4*(l+u*a)+3,w=E+4*a,y=m[E]+(m[E+4]-m[E])*v,g=m[w]+(m[w+4]-m[w])*v,M=8-(y+(g-y)*x)*(16/255),S=T0(2.9,6.3,M)*(1-T0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*S}var Ls=class e extends ke{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new oi;let o=this,r=n.color!==void 0?new Ne(n.color):new Ne(8355711),s=n.textureWidth||512,a=n.textureHeight||512,i=n.clipBias||0,m=n.shader||e.ReflectorShader,f=n.multisample!==void 0?n.multisample:4,h=new J1,c=new X,d=new X,l=new X,u=new Ee,v=new X(0,0,-1),x=new ft,E=new X,w=new X,y=new ft,g=new Ee,M=new Ee,S=this.camera,_=new Xr(s,a,{samples:f,type:Vn}),p=new Ee;this.projectionInverse=p,n.soft&&(_.texture.generateMipmaps=!0,_.texture.minFilter=$r,_.depthTexture=new ni(s,a));let z=new at({name:m.name!==void 0?m.name:"unspecified",uniforms:Q1.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});z.uniforms.tDiffuse.value=_.texture,z.uniforms.color.value=r,z.uniforms.textureMatrix.value=g,this.material=z,this.onBeforeRender=function(b,k,A){if(o.holdAll&&!o.holdDirection||(d.setFromMatrixPosition(o.matrixWorld),l.setFromMatrixPosition(A.matrixWorld),u.extractRotation(o.matrixWorld),c.set(0,0,1),c.applyMatrix4(u),E.subVectors(d,l),E.dot(c)>0))return;if(E.reflect(c).negate(),E.add(d),u.extractRotation(A.matrixWorld),v.set(0,0,-1),v.applyMatrix4(u),v.add(l),w.subVectors(d,v),w.reflect(c).negate(),w.add(d),S.position.copy(E),o.holdAll){S.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(M),g.multiply(S.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(S.up.set(0,1,0),S.up.applyMatrix4(u),S.up.reflect(c),S.lookAt(w),S.far=A.far,S.updateMatrixWorld(),S.projectionMatrix.copy(A.projectionMatrix),S.projectionMatrix.elements[8]*=-1,o.margin>1){let T=S.projectionMatrix.elements,B=o.margin;T[0]/=B,T[5]/=B,T[8]/=B,T[9]/=B}{let T=S.projectionMatrix.elements,B=T[14]/(T[10]-1),D=6e4;T[10]=-(D+B)/(D-B),T[14]=-2*D*B/(D-B)}M.copy(S.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(S.projectionMatrix),g.multiply(S.matrixWorldInverse),g.multiply(o.matrixWorld),h.setFromNormalAndCoplanarPoint(c,d),h.applyMatrix4(S.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let H=S.projectionMatrix;if(y.x=(Math.sign(x.x)+H.elements[8])/H.elements[0],y.y=(Math.sign(x.y)+H.elements[9])/H.elements[5],y.z=-1,y.w=(1+H.elements[10])/H.elements[14],x.multiplyScalar(2/x.dot(y)),H.elements[2]=x.x,H.elements[6]=x.y,H.elements[10]=x.z+1-i,H.elements[14]=x.w,o.holdTexture)return;p.copy(H).invert(),o.visible=!1;let P=b.getRenderTarget(),L=b.xr.enabled,C=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(_),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(k,S),b.xr.enabled=L,b.shadowMap.autoUpdate=C,b.setRenderTarget(P);let R=A.viewport;R!==void 0&&b.state.viewport(R),o.visible=!0},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),o.material.dispose()}}};Ls.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Ph(e){let t=null,n=!1,o=!1,r=!1,s=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(o=r=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(i){t||i<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),s=i+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function Wh(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}var ao={every:8,at:[-15.4,-11.9],out:[-.765,-.644],near:7.2,wider:.28,comes:7,goes:2.6,up:.0085,down:.0035},{floor:Iy,min:jl,max:Kl,sin:Gy}=Math,Hs=(e,t,n)=>(n=jl(1,Kl(0,(n-e)/(t-e))),n*n*(3-2*n)),Uy=e=>.8+.2*Gy(e*2.399),Vy=.32,Nh=.3;function $y(e){let t=e/ao.every-Vy,n=Iy(t),o=t-n,r=Uy(n);return{rise:(ao.up*r+ao.down)*Hs(0,Nh,o)*(1-Hs(Nh,1,o))-ao.down*1,shine:r*Hs(.03,.22,o)*(1-Hs(.34,.86,o))}}function Oh(e){let t=0,n=null;return{want:0,get strength(){return t},tick(o){let r=n===null?0:jl(.1,Kl(0,o-n));if(n=o,t=this.want?jl(1,t+r/ao.comes):Kl(0,t-r/ao.goes),!t)return e.x&&e.set(0,0,0,0),0;let s=Hs(0,1,t),{rise:a,shine:i}=$y(o);return e.set(s,o/ao.every,i,0),s*a}}}var Dr=e=>{let t=String(e);return t.includes(".")?t:t+"."},Fh=`uniform vec4 uSwell;

      vec3 swellAt(vec2 w,float coast,float px){
        vec2 q=w-vec2(${ao.at.map(Dr)}), o=vec2(${ao.out.map(Dr)}); float off=dot(q,o), along=dot(q,vec2(-o.y,o.x));
        off+=(2.6*sin(along*.041+.9)+1.1*sin(along*.113+1.7+uTime*.03))*smoothstep(4.,40.,off); off=max(mix(coast,off,smoothstep(2.,7.6,coast)),0.);
        float beat=uSwell.y+log(1.+off*${Dr(ao.wider)}/${Dr(ao.near)})/${Dr(ao.wider)}, id=floor(beat), f=fract(beat), wide=${Dr(ao.near)}+${Dr(ao.wider)}*off;
        float k=uSwell.x*(.80+.20*sin(id*2.399))*(.62+.76*vnoise(vec2(along/(wide*2.6)+id*5.3,id*3.1)))*smoothstep(5.,16.,wide/px)*(1.-smoothstep(260.,620.,off));
        float soft=.034+1.5*px/wide, brow=smoothstep(.49-soft,.49+soft,f+.030*(vnoise(vec2(along/(wide*.30)+id*3.7,2.+uTime*.06))-.5)), light=brow*(.30+.70*(1.-smoothstep(.49,.60,f)))*(1.-smoothstep(.52,.97,f)), dash=vnoise(vec2(along/(wide*.85)-uTime*.05+id*9.7,f*5.+id*2.3));
        return vec3(k*sin(6.2831853*f),k*light*(.45+.85*smoothstep(.30,.74,dash)),k*smoothstep(.12,.46,f)*(1.-brow));
      }
`;function qh({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:s,boatWaterline:a,sun:i,dev:m=[],ground:f=null,mirror:{MIRROR:h,MIRROR_KEEP:c,LOD:d,knobs:l,applyBladeLod:u,skip:v=[],leaf:x=null,holdFrame:E=null,lods:w=null}}){let y=new Ls(new ai(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});y.margin=o?1.12:1;{let R=e.getContext();!R.getExtension("EXT_color_buffer_float")&&!R.getExtension("EXT_color_buffer_half_float")&&(y.getRenderTarget().texture.type=jr)}y.rotation.x=-Math.PI/2,y.position.set(14.5,.02,0);let g=y.material;g.uniforms.uSwell={value:new ft};let M=y.userData.swell=Oh(g.uniforms.uSwell.value);g.uniforms.uTime=r,g.uniforms.uAway={value:0},Object.assign(g.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShNear:s.near,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),g.uniforms.uBoatPointCount={value:0},g.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new X)},g.uniforms.uBoatCenter={value:new ze},a.then(R=>{jy(R).forEach((T,B)=>g.uniforms.uBoatPlanes.value[B].set(...T)),g.uniforms.uBoatCenter.value.set(...R.center),g.uniforms.uBoatPointCount.value=R.polygon.length}).catch(R=>console.error(R));let S=y.getRenderTarget();y.userData.mirror={width:512,setSize(R){this.width=R,this.shape()},shape(){let R=o?Math.sqrt(wo.clamp(t.aspect,.4,2.5)):1,T=4*Math.round(this.width*R/4),B=4*Math.round(this.width/R/4);(T!==S.width||B!==S.height)&&S.setSize(T,B)}};let _=Ph(e.getContext()),p=-1/0;Object.assign(g.uniforms,{tMirrorDepth:{value:S.depthTexture},uMirrorProjInv:{value:y.projectionInverse},uMirrorRad:{value:new ze(1,1)},uMirrorSize:{value:new ze(S.width,S.height)},uSoft:{value:new ze(.008,1)}}),g.uniforms.uSun=i;let z=Array.from({length:6},()=>new ft(0,0,0,0));g.uniforms.uRip={value:z},g.uniforms.uGlitter={value:new ft(.1,1.05,.14,.78)},Object.assign(g.uniforms,{uBoatAxis:Ze.axis,uBoatHeave:Ze.heave,uBoatRoll:Ze.roll,uBoatPitch:Ze.pitch}),g.uniforms.uCamF={value:new ze(0,-1)},g.uniforms.uVfov={value:wo.degToRad(t.fov)},g.uniforms.uCamPitch={value:0},f&&Object.assign(g.uniforms,f.uniforms,{uBedTile:Jr.bed}),o&&(g.defines=Object.assign(g.defines||{},{CHEAP_WATER:""}));for(let R of m)g.defines=Object.assign(g.defines||{},{["WDEV_"+R.toUpperCase()]:""});y.updateMatrixWorld(!0),g.uniforms.uSeaWorldInverse={value:y.matrixWorld.clone().invert()},g.polygonOffset=!1,f&&(g.blending=O1,g.blendSrcAlpha=F1,g.blendDstAlpha=q1),g.vertexShader=`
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
      radius+=vec2(1.52/${(2*mo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,g.fragmentShader=`
    ${Zt}
    ${f?`#define WATER_GROUND
`+vn+Af:""}
    ${_d}
    ${Kf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${us}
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
    ${Fh}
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
          const float BOX = ${(2*mo.half).toFixed(1)};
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
    }`;{let R=y.onBeforeRender,T=new Pt,B=new Ee,D=[];y.drawMirror=function(...U){if(l.noMirror)return;let q=l.mirrorHoldMode!=="texture";y.holdAll=k&&q,y.holdDirection=l.mirrorHoldMode==="direction",y.holdTexture=k&&!q,k||y.userData.mirror.shape();let K=()=>{R.apply(this,U);let Y=y.camera.projectionMatrix.elements;g.uniforms.uMirrorRad.value.set(Y[0]/2,Y[5]/2),g.uniforms.uMirrorSize.value.set(S.width,S.height)};if(k){(!y.holdAll||y.holdDirection)&&K();return}A.copy(t.matrixWorld),H.copy(t.projectionMatrix),p=performance.now(),w&&w.mirror(),h.value=1;let $=s.lite.value;$&&l.mirrorPlain!==!1&&(s.lite.value=2);let j=c.value;l.mirrorKeep===void 0&&(c.value=Ch(f,t.position,j,o));let oe=l.mirrorKeep===void 0?Dh(f,t.position):0;u(t,c.value,d.value>=.5,l.lodRangeOff,!0,oe),x&&x.mirror();for(let Y of v)D.push(Y.visible),Y.visible=!1;try{K()}finally{h.value=0,s.lite.value=$,c.value=j;for(let Y=v.length-1;Y>=0;Y--)v[Y].visible=D.pop();x&&x.main(),w&&w.main(),u(t,1,d.value>=.5,l.lodRangeOff)}};let W=n.onAfterShadows;n.onAfterShadows=function(U,q,K){W&&W.apply(this,arguments),!(K!==t||!y.visible)&&(B.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),T.setFromProjectionMatrix(B),(!y.frustumCulled||T.intersectsObject(y))&&y.drawMirror(U,q,K))},y.onBeforeRender=function(U,q,K){K===t&&_.begin(performance.now())},y.onAfterRender=function(U,q,K){K===t&&_.end()}}y.renderOrder=1,n.add(y);let b=new X,k=!1,A=new Ee,H=new Ee,P=()=>l.mirrorHold!==void 0&&l.mirrorHold!==null?!!l.mirrorHold:(l.mirrorHalf!==void 0?l.mirrorHalf:o)&&!l.mirrorEveryFrame&&!!(E?E():(L++&1)===1),L=0;function C(R,T,B=!1,D=null){let W=D?Math.hypot(R.position.x-D.x,R.position.z-D.z):1/0,U=B?0:wo.smoothstep(W,3.2,6.4);T.value=y.position.y=.02+U*($f(g.uniforms.uTime.value)-.02)+M.tick(g.uniforms.uTime.value),y.updateMatrixWorld(),g.uniforms.uSeaWorldInverse.value.copy(y.matrixWorld).invert(),R.updateWorldMatrix(!0,!1);let q=A.equals(R.matrixWorld)&&H.equals(R.projectionMatrix),K=_.update(q),$=performance.now()-p;l.mirrorHold!=null||l.mirrorEveryFrame||l.mirrorHalf===!1?k=P()&&(l.mirrorHold!=null||q):k=Wh(q,K,$,o,P()),!(k&&l.mirrorHoldMode!=="texture")&&(R.getWorldDirection(b),y.material.uniforms.uCamPitch.value=Math.min(Math.max(-b.y,0),1),y.material.uniforms.uVfov.value=wo.degToRad(R.fov),b.y=0,b.lengthSq()>1e-6&&(b.normalize(),y.material.uniforms.uCamF.value.set(b.x,b.z)))}return{mesh:y,updateCamera:C,ripples:z,swell:M}}function jy({polygon:e,center:t}){return e.map(([n,o],r)=>{let[s,a]=e[(r+1)%e.length],i=Math.hypot(s-n,a-o);if(!i)return[0,0,1];let m=(a-o)/i,f=(n-s)/i;return[m,f,m*(n-t[0])+f*(o-t[1])]})}var A0=.008333333333333333,Xl=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Ih(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Uh(){return{remainder:0,trunk:Ih(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Ih(.53+.3*Xl(t),.48+.12*Xl(t+9),.95+.35*Xl(t+3),2.2))}}function Gh(e,t,n,o){let r=Math.hypot(...t),s=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=s*t[i]-a*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(n?.[i]||0),e.v[i]+=e.a[i]*o,e.d[i]+=e.v[i]*o}function Vh(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=A0;)Gh(e.trunk,n,null,A0),e.branches.forEach((r,s)=>Gh(r,o[s],e.trunk.a,A0)),e.remainder-=A0}var Bs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.328,1.654,2.207],[2.25,1.576,1.722],[1.911,1.843,3.371],[1.484,2.013,2.255],[2.527,1.159,1.746],[2.047,2.124,1.406]],right:[1,0,0],depth:[0,0,1]};function $h({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new ze,bbox:null,dynamics:Uh(),uTrunk:{value:new ze},uBranch:{value:Array.from({length:6},()=>new ze)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ze},uWidth:{value:12},init(a){this.bbox?this.bbox.union(a):this.bbox=a.clone(),a=this.bbox,this.base=a.min.y,this.height=a.max.y-a.min.y,this.cx=(a.min.x+a.max.x)/2,this.cz=(a.min.z+a.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(a.max.x-a.min.x,a.max.z-a.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(a){let i=e();i.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let m=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let f=Array.from({length:6},(h,c)=>{let d=c*2.39996323;return i.at(this.cx+Math.cos(d)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(d)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Vh(this.dynamics,a,m,f),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((h,c)=>h.fromArray(this.dynamics.branches[c].d))}},o={centers:{value:Bs.centers.map(a=>new X(a[0],a[1],a[2]))},radii:{value:Bs.radii.map(a=>new X(...a))},right:{value:new X(...Bs.right)},depth:{value:new X(...Bs.depth)}};return{Tree:n,TREE_VOLUME:o,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function jh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:s}){let a=new dn,i={base:new X(-.84,-.242,-.485).normalize(),light:null,t:.5};{let d=new mf("#ffedd2",.55);d.castShadow=!0,d.shadow.mapSize.set(4096,4096);let l=d.shadow.camera;l.left=-mo.half,l.right=mo.half,l.top=mo.half,l.bottom=-mo.half,l.near=mo.near,l.far=mo.far,d.shadow.bias=-8e-5,d.shadow.normalBias=.055;let u=new Yr;u.position.set(8,2,0),a.add(u),d.target=u,a.add(d),a.add(new df("#f4f2e8","#aeb492",.45)),i.light=d,m(.5)}function m(d){i.t=d;let l=(d-.5)*Math.PI*.85,u=i.base.clone().applyAxisAngle(new X(0,1,0),l);t.value.copy(u).negate(),i.light.position.copy(u.multiplyScalar(-420)).add(i.light.target.position)}function f(d){n.value=d?1:0,o.value=d?1:0,d?e.add(a):e.remove(a)}function h(){if(!i.light)return;let d=s.shadow||4096;if(d!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(d,d),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let l=4096/d;i.light.shadow.bias=-8e-5*l,i.light.shadow.normalBias=.055*l}}function c(){i.light&&(i.light.shadow.map&&(r.map.value=i.light.shadow.map.texture,r.matrix.value.copy(i.light.shadow.matrix),r.size.value.copy(i.light.shadow.mapSize)),r.on.value=a.parent===e&&i.light.shadow.map?r.strength??1:0)}return{SUN:i,sunRig:a,placeSun:m,setLiveLight:f,updateShadowMapSize:h,updateShadowUniforms:c}}var Xy=18/36;function R0(e){return 2*Math.atan(Xy/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(R0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Kh=-.135;function Yy(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Kh+t*(-.2068-Kh))*n}var Zy=.122;function Xh({canvas:e}){let t=new oi(R0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Zy,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,Yy(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new X(3,4.45,120),s=new X(8,4.45,0);t.position.copy(r);let a=null,i=null,m={target:s.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(m.target)};e.style.touchAction="none";let f=()=>i||=import("./OrbitControls-CBRGK2CX.js").then(({OrbitControls:w})=>{let y=new w(t,e);y.target=m.target,y.enableDamping=!0,y.dampingFactor=.06,y.minDistance=6,y.maxDistance=320,y.maxPolarAngle=Math.PI*.495,y.enabled=!h.on,a=y}),h=null,c=()=>{};function d(w){h=w.FLY,c=()=>w.syncFromCamera()}function l(w,y,g,M,S,_){return t.position.set(w,y,g),t.lookAt(M,S,_),c(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function u(w){if(h.on=w==="fly",h.on)m.update(),c(),a&&(a.enabled=!1);else{let g=new X;t.getWorldDirection(g),m.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=h.fov0,o(),a?(a.enabled=!0,a.update()):f().catch(M=>{i=null,console.error("the orbit camera did not load",M)})}let y=document.getElementById("c-cam");y&&y.value!==w&&(y.value=w)}function v(){a&&(a.enabled=!1),t.position.copy(r),m.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=R0(t.aspect),o(),t.updateProjectionMatrix(),h.on=!0,c();let w=document.getElementById("c-cam");w&&(w.value="fly")}let x=1.33;function E(){v(),t.position.lerpVectors(s,r,x),m.target.copy(s)}return{camera:t,controls:m,heroFov:R0,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:x,LOOKAT:l,setCamMode:u,restoreHero:v,restoreDefault:E,bindFly:d}}var Qt=.008333333333333333,Qy=Qt*Qt,Yl=Math.exp(-1.1*Qt),Jy=28,Ds=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let f of r)this.inv[f]=0;this.pins=r;let s=[];this.accumulator=0,this.time=0;let a=(f,h,c)=>{let d=Math.hypot(...[0,1,2].map(l=>o[f*3+l]-o[h*3+l]));s.push({a:f,b:h,length:d,compliance:c})};for(let f=0;f<n;f++)for(let h=0;h<t;h++){let c=f*t+h;h+1<t&&a(c,c+1,1e-8),f+1<n&&a(c,c+t,1e-8),h+1<t&&f+1<n&&(a(c,c+t+1,5e-8),a(c+1,c+t,5e-8)),h+2<t&&a(c,c+2,2e-4),f+2<n&&a(c,c+2*t,2e-4)}let i=s.filter(f=>this.inv[f.a]+this.inv[f.b]>0),m=i.length;this.ends=new Int32Array(m*2),this.length=new Float64Array(m),this.alpha=new Float64Array(m),this.lambda=new Float64Array(m),this.share=new Float64Array(m),this.give=new Float64Array(m*2),i.forEach((f,h)=>{this.give[h*2]=this.inv[f.a],this.give[h*2+1]=this.inv[f.b],this.ends[h*2]=f.a*3,this.ends[h*2+1]=f.b*3,this.length[h]=f.length,this.alpha[h]=f.compliance/Qy,this.share[h]=1/(this.inv[f.a]+this.inv[f.b]+this.alpha[h])}),this.taut=s.filter(f=>f.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let f=0;f<this.inv.length;f++){let h=r[0],c=1/0;for(let d of r){let l=Math.hypot(...[0,1,2].map(u=>o[f*3+u]-o[d*3+u]));l<c&&(c=l,h=d)}this.tetherPin[f]=h*3,this.tetherLength[f]=c*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=Qt;)this.substep(n,o),this.accumulator-=Qt}substep(t,n){let{x:o,previous:r,velocity:s,inv:a,rest:i,nx:m,ny:f}=this,h=a.length;r.set(o),this.time+=Qt;let c=this.time*2.6,d=this.time*4.3,l=this.time*7.1;for(let _=0,p=0,z=0;_<h;_++,++z===m&&(z=0,p++)){let b=_*3;if(!a[_]){o[b]=i[b],o[b+1]=i[b+1],o[b+2]=i[b+2],s[b]=s[b+1]=s[b+2]=0;continue}let k=z>0?b-3:b,A=z+1<m?b+3:b,H=p>0?b-3*m:b,P=p+1<f?b+3*m:b,L=r[A]-r[k],C=r[A+1]-r[k+1],R=r[A+2]-r[k+2],T=r[P]-r[H],B=r[P+1]-r[H+1],D=r[P+2]-r[H+2],W=C*D-R*B,U=R*T-L*D,q=L*B-C*T,K=Math.sqrt(W*W+U*U+q*q)||1;W/=K,U/=K,q/=K;let $=t(r[b],r[b+1],r[b+2]),j=$[0],oe=$[1],Y=j-s[b],ne=-s[b+1],ee=oe-s[b+2],re=Y*W+ne*U+ee*q,le=Math.sqrt(j*j+oe*oe),ae=Math.max(0,Math.min(1,(3.5-le)/1.5)),te=1+3*ae*ae*(3-2*ae),I=i[b]*.72+i[b+2]*.61,Z=ae*Math.min(1.3,le*1.35)*(.95*Math.sin(c+I+i[b+1]*.65)+.28*Math.sin(d+I*1.7-i[b+1]*1.2)+.95*(p/f)*(p/f)*Math.sin(l-I*9+p*.8)),F=re+Z,N=Math.max(-28,Math.min(28,1.05*te*F*Math.abs(F))),G=(.06+.18*Math.min(10,Math.sqrt(Y*Y+ne*ne+ee*ee)))*(1+.4*ae);s[b]=(s[b]+(N*W+G*(Y-re*W))*Qt)*Yl,s[b+1]=(s[b+1]+(N*U+G*(ne-re*U)-9.81)*Qt)*Yl,s[b+2]=(s[b+2]+(N*q+G*(ee-re*q))*Qt)*Yl,o[b]+=s[b]*Qt,o[b+1]+=s[b+1]*Qt,o[b+2]+=s[b+2]*Qt}let{ends:u,give:v,length:x,alpha:E,lambda:w,share:y,tetherPin:g,tetherLength:M}=this,S=x.length;w.fill(0);for(let _=0;_<Jy;_++){for(let p=0;p<S;p++){let z=u[p*2],b=u[p*2+1],k=o[b]-o[z],A=o[b+1]-o[z+1],H=o[b+2]-o[z+2],P=Math.sqrt(k*k+A*A+H*H)||1e-9,L=(x[p]-P-E[p]*w[p])*y[p];w[p]+=L;let C=L/P,R=v[p*2]*C,T=v[p*2+1]*C;o[z]-=R*k,o[z+1]-=R*A,o[z+2]-=R*H,o[b]+=T*k,o[b+1]+=T*A,o[b+2]+=T*H}for(let p=0;p<h;p++)if(a[p]){let z=p*3,b=g[p],k=M[p],A=o[z]-i[b],H=o[z+1]-i[b+1],P=o[z+2]-i[b+2],L=A*A+H*H+P*P;if(L>k*k){let C=k/Math.sqrt(L);o[z]=i[b]+A*C,o[z+1]=i[b+1]+H*C,o[z+2]=i[b+2]+P*C}o[z+1]<n&&(o[z+1]=n)}}for(let _=0;_<h;_++)if(a[_]){let p=_*3;s[p]=(o[p]-r[p])/Qt,s[p+1]=(o[p+1]-r[p+1])/Qt,s[p+2]=(o[p+2]-r[p+2])/Qt}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Yh(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),e4(e)}function e4(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Ee).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new Xe().setFromObject(e)}function Zh(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[a,i,m]=[t[s]*3,t[s+1]*3,t[s+2]*3],f=(c,d,l)=>e[c+l]-e[d+l],h=[0,1,2].map(c=>{let d=(c+1)%3,l=(c+2)%3;return f(m,i,d)*f(a,i,l)-f(m,i,l)*f(a,i,d)});for(let c of[a,i,m])for(let d=0;d<3;d++)r[c+d]+=h[d]}for(let s=0;s<r.length;s+=3){let a=1/(Math.hypot(r[s],r[s+1],r[s+2])||1);r[s]*=a,r[s+1]*=a,r[s+2]*=a}for(let s=0;s<e.length/3;s++){let a=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),i=n.get(a);if(!i){n.set(a,[[s]]);continue}let m=i.find(([f])=>r[f*3]*r[s*3]+r[f*3+1]*r[s*3+1]+r[f*3+2]*r[s*3+2]>.15);m?m.push(s):i.push([s])}for(let s of n.values())for(let a of s)a.length>1&&o.push(a.length,...a);return Int32Array.from(o)}function Qh(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,s=0,a=n+1+t[n];for(let m=n+1;m<a;m++){let f=t[m]*3;o+=e[f],r+=e[f+1],s+=e[f+2]}let i=1/(Math.sqrt(o*o+r*r+s*s)||1);o*=i,r*=i,s*=i;for(let m=n+1;m<a;m++){let f=t[m]*3;e[f]=o,e[f+1]=r,e[f+2]=s}}}function t4(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),s=new Float64Array(r.length),a=new Float64Array(o.length);for(let i=0;i<o.length;i++){let m=n[i];o[i]=m.id,a[i]=m.blend,r.set(m.keys,i*4),s.set(m.weights,i*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:s,blend:a}})}var o4=1/30;function Jh(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let s=this.bind(o),a=performance.now();for(;!s.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(o){let r=o.geometry,s=r.attributes.position,a=Float32Array.from(s.array),i=s.count;o.updateWorldMatrix(!0,!1);for(let L=0;L<i;L++)a[L*3+1]=-s.getZ(L),a[L*3+2]=s.getY(L);let m=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),f=new e.Vector3(1,0,0).transformDirection(m),h=new e.Vector3(f.z,0,-f.x),c=L=>.208+.12*L*L,d=new Uint8Array(i),l=Int32Array.from({length:i},(L,C)=>C),u=L=>{for(;l[L]!==L;)l[L]=l[l[L]],L=l[L];return L},v=(L,C)=>{d[L]&&d[C]&&(l[u(L)]=u(C))},x=new Map;for(let L=0;L<i;L++){L%2048||(yield);let C=a[L*3],R=a[L*3+2];if(d[L]=Math.abs(C)<.858&&R<c(C)-.012,!d[L])continue;let T=C>.704?1:0,B=Math.round(C*1e4),D=Math.round(a[L*3+1]*1e4),W=Math.round(R*1e4),U=Math.abs(B)<5e4&&Math.abs(D)<5e4&&Math.abs(W)<5e4?(((B+5e4)*100001+(D+5e4))*100001+(W+5e4))*2+T:`${B},${D},${W},${T}`;x.has(U)?v(L,x.get(U)):x.set(U,L)}let E=r.index?.array||Uint32Array.from({length:i},(L,C)=>C);for(let L=0;L<E.length;L+=3)for(let C=0;C<3;C++){!C&&!(L%6144)&&(yield);let R=E[L+C],T=E[L+(C+1)%3];a[R*3]>.704==a[T*3]>.704&&v(R,T)}let w=new Map;for(let L=0;L<i;L++){if(L%4096||(yield),!d[L])continue;let C=u(L);w.has(C)||w.set(C,[]),w.get(C).push(L)}let y=[...w.values()].filter(L=>L.length>150),g=.004,M=.003,S=new Map,_=new Uint8Array(i),p=(L,C,R)=>Math.abs(L)<5e4&&Math.abs(C)<5e4&&Math.abs(R)<5e4?((L+5e4)*100001+(C+5e4))*100001+(R+5e4):`${L},${C},${R}`,z=0;for(let L=0;L<y.length;L++)for(let C of y[L]){z++%1024||(yield),_[C]=1;let R=p(Math.floor(a[C*3]/g),Math.floor(a[C*3+1]/g),Math.floor(a[C*3+2]/g));S.has(R)||S.set(R,[]),S.get(R).push({id:C,garment:L})}for(let L=0;L<i;L++)if(d[L]&&!_[L]){z++%384||(yield);let C=a[L*3],R=a[L*3+1],T=a[L*3+2],B=Math.floor(C/g),D=Math.floor(R/g),W=Math.floor(T/g),U=-1,q=M*M;for(let K=-1;K<=1;K++)for(let $=-1;$<=1;$++)for(let j=-1;j<=1;j++)for(let oe of S.get(p(B+K,D+$,W+j))||[]){let Y=oe.id*3,ne=C-a[Y],ee=R-a[Y+1],re=T-a[Y+2],le=ne*ne+ee*ee+re*re;le<q&&(q=le,U=oe.garment)}U>=0&&y[U].push(L)}yield,Yh(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let b=new Int8Array(i).fill(-1);y.forEach((L,C)=>{for(let R of L)b[R]=C});let k=this.line=td(r,L=>b[L]>=0);r.index&&r.setIndex(k.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let A=[];for(let L of y){let C=1/0,R=-1/0,T=1/0;for(let oe of L)C=Math.min(C,a[oe*3]),R=Math.max(R,a[oe*3]),T=Math.min(T,a[oe*3+2]);let B=m.getMaxScaleOnAxis(),D=(R-C)*B,W=Math.max(5,Math.ceil(D/.09)+1),U=Math.max(5,Math.ceil((c((C+R)/2)-T)*B/.09)+1),q=[],K=new e.Vector3;for(let oe=0;oe<U;oe++)for(let Y=0;Y<W;Y++){let ne=C+(R-C)*Y/(W-1),ee=oe/(U-1);K.set(ne,0,c(ne)+(T-c(ne))*ee).applyMatrix4(m),q.push(...K.toArray())}let $=new Ds({nx:W,ny:U,positions:q,pins:[0,W-1]}),j=[];for(let oe of L){z++%1024||(yield);let Y=a[oe*3],ne=a[oe*3+2],ee=Math.max(0,Math.min(W-1.00001,(Y-C)/(R-C)*(W-1))),re=Math.max(0,Math.min(U-1.00001,(c(Y)-ne)/(c(Y)-T)*(U-1))),le=Math.floor(ee),ae=Math.floor(re),te=ee-le,I=re-ae,Z=[ae*W+le,ae*W+le+1,(ae+1)*W+le,(ae+1)*W+le+1],F=[(1-te)*(1-I),te*(1-I),(1-te)*I,te*I],N=(c(Y)-ne)*B,G=Math.min(1,Math.max(0,(N-.03)/.09));j.push({id:oe,keys:Z,weights:F,blend:G})}this.garments.push({patch:$,binding:j,normal:h}),A.push({ids:L,w:(R-C)*B,x:(C+R)/2,at:oe=>[(a[oe*3]-C)*B,(c(a[oe*3])-a[oe*3+2])*B]})}yield;let H=Xu(i,A.sort((L,C)=>L.x-C.x),r.index?.array),P=A.map(L=>{let C=Math.ceil(L.w*100)+1,R=new Float64Array(C),T=new Uint16Array(C);for(let B of L.ids)if(H[B*4+1]<900){let W=Math.min(C-1,Math.floor(H[B*4]/100));R[W]+=H[B*4+2],T[W]++}return B=>{let D=B*100-.5,W=Math.floor(D),U=q=>{for(let K=0;K<9;K++)for(let $ of[q-K,q+K])if($>=0&&$<C&&T[$])return R[$]/T[$];return 0};return U(W)+(U(W+1)-U(W))*(D-W)}});for(let L of k.strays){let C=-1,R=null,T=.1;A.forEach((B,D)=>{let W=B.at(L),U=Math.max(-W[0],W[0]-B.w,0);(U<T||U===T&&C>=0&&B.w<A[C].w)&&(T=U,C=D,R=[Math.min(B.w,Math.max(0,W[0])),Math.max(0,W[1])])}),C>=0&&(H[L*4]=R[0]*1e4,H[L*4+1]=R[1]*1e4,H[L*4+2]=P[C](R[0]),H[L*4+3]=C+2)}r.setAttribute("aCloth",new e.BufferAttribute(H,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((L,C)=>L+C.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(h){console.warn("cloth worker unavailable, solving on the main thread",h);return}let s=this.mesh.geometry,a=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(h,c)=>c);r.onmessage=h=>{let c=h.data;if(c.type==="ready"){this.affected=c.affected,this.normal.array.set(c.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(c.type==="result"){let d=new Float32Array(c.data),l=d.length,u=this.from;if(!this.to)this.from=d.slice();else if(this.alpha===1)this.from=this.to;else{let E=this.from,w=this.to,y=this.alpha;for(let g=0;g<l;g++)E[g]+=(w[g]-E[g])*y;u=w}let v=performance.now(),x=this.lastResultAt?(v-this.lastResultAt)/1e3:0;this.lastResultAt=v,this.to=d,this.alpha=0,this.blendDt=Math.max(c.dt||0,Math.min(x,.25),.001),this.buffer=u?u.buffer:null,this.inFlight=!1,this.lastMaxStretch=c.maxStretch}},r.onerror=h=>{console.warn("cloth worker failed, solving on the main thread",h.message||h),this.worker=null,this.workerReady=!1,this.inFlight=!1};let i=Float32Array.from(this.rest),m=t4(this),f=[a.buffer,i.buffer];for(let h of m)f.push(h.keys.buffer,h.weights.buffer,h.blend.buffer,h.ids.buffer);r.postMessage({type:"init",rest:i,index:a,garments:m,dir:o.dir,top:o.top},f),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,o4);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[i,m]=this.cfg.state(),f=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:i,adv:m,buffer:f},f?[f]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let i=this.from,m=this.to,f=this.alpha,h=this.position.array,c=this.normal.array,d=this.affected;for(let l=0;l<d.length;l++){let u=d[l]*3,v=l*6;h[u]=i[v]+(m[v]-i[v])*f,h[u+1]=i[v+1]+(m[v+1]-i[v+1])*f,h[u+2]=i[v+2]+(m[v+2]-i[v+2])*f;let x=i[v+3]+(m[v+3]-i[v+3])*f,E=i[v+4]+(m[v+4]-i[v+4])*f,w=i[v+5]+(m[v+5]-i[v+5])*f,y=Math.sqrt(x*x+E*E+w*w)||1;c[u]=x/y,c[u+1]=E/y,c[u+2]=w/y}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,s=this.normal.array;for(let{patch:a,binding:i}of this.garments){a.step(o,t);for(let{id:m,keys:f,weights:h,blend:c}of i)for(let d=0;d<3;d++){let l=0;for(let u=0;u<4;u++)l+=(a.x[f[u]*3+d]-a.rest[f[u]*3+d])*h[u];r[m*3+d]=this.rest[m*3+d]+l*c,s[m*3+d]=this.restNormal[m*3+d]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Qh(this.normal.array,this.joined||=Zh(this.rest,this.mesh.geometry.index.array))}}}function ev({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new X(.9207,.3903,0)}},s=e;function a(g,M){let S=Math.sin(g*127.1+M*311.7)*43758.5453;return S-Math.floor(S)}let i=new Float64Array(256*6).fill(NaN);function m(g,M,S){i[g]=M,i[g+1]=S,i[g+2]=a(M,S),i[g+3]=a(M+1,S),i[g+4]=a(M,S+1),i[g+5]=a(M+1,S+1)}function f(g,M){let S=((M&15)*16+(g&15))*6;return(i[S]!==g||i[S+1]!==M)&&m(S,g,M),S+2}function h(g,M){let S=Math.floor(g),_=Math.floor(M),p=g-S,z=M-_;p=p*p*(3-2*p),z=z*z*(3-2*z);let b=f(S,_),k=i[b],A=i[b+1],H=i[b+2],P=i[b+3];return(k*(1-p)+A*p)*(1-z)+(H*(1-p)+P*p)*z}let c=new Float64Array(8),d=(g,M)=>{c[g]=i[M],c[g+1]=i[M+1],c[g+2]=i[M+2],c[g+3]=i[M+3]},l=Ia.toHalfFloat;function u(){let g=0,M=0;for(;g===0;)g=Math.random();for(;M===0;)M=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*M)}let v={x:NaN,y:NaN,z:NaN},x={dir:new ze(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let S=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+S*Math.sqrt(g)*u(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,M,S,_){return v.x=g,v.y=M,v.z=S,this.atPoint(v,_)},atPoint({x:g,y:M,z:S},_){let p=this.dir,z=g*p.x+S*p.y-this.adv,b=-g*p.y+S*p.x,k=h(z*.04,b*.1),A=h(z*.17+7.3,b*.24-3.1),H=.45+1*k+.35*(A-.5),P=.55+.45*Math.min(Math.max((M-s+.4)/5,0),1),L=this.U*H*P,C=(A-.5)*.45,R=Math.cos(C),T=Math.sin(C);return _.x=L*(p.x*R-p.y*T),_.y=L*(p.x*T+p.y*R),_}},E={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ze},uSize:{value:new ze(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let M=this.W*this.H;this.d=new Float32Array(M*2),this.v=new Float32Array(M*2),this.w0=new Float32Array(M);for(let S=0;S<this.H;S++)for(let _=0;_<this.W;_++)this.w0[S*this.W+_]=2*Math.PI*(1.15+.09*(h(_*.11,S*.13)-.5));this.data=new Uint16Array(M*4),this.tex=new $n(this.data,this.W,this.H,Kr,Vn),this.tex.minFilter=this.tex.magFilter=lo,this.tex.wrapS=this.tex.wrapT=Js,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:M,H:S,d:_,v:p,w0:z,data:b}=this,k=this.uSize.value.x/M,A=this.uSize.value.y/S,H=this.uMin.value.x,P=this.uMin.value.y,L=.38,C=.7,R=.16,T=3,B=x.dir.x,D=x.dir.y,W=x.adv,U=x.U,q=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),K=.35,$=(1-K)*1.05*x.mean*x.mean*q*q,j=C*$*B,oe=C*$*D,Y=C*K,ne=NaN,ee=NaN,re=NaN,le=NaN;for(let ae=0;ae<S;ae++){let te=P+(ae+.5)*A,I=te*D,Z=te*B;for(let F=0;F<M;F++){let N=ae*M+F,G=N*2,ie=H+(F+.5)*k,de=ie*B+I-W,pe=-ie*D+Z,Q=de*.04,se=pe*.1,ue=Math.floor(Q),ve=Math.floor(se);Q-=ue,se-=ve,Q=Q*Q*(3-2*Q),se=se*se*(3-2*se),(ue!==ne||ve!==ee)&&(ne=ue,ee=ve,d(0,f(ue,ve)));let be=(c[0]*(1-Q)+c[1]*Q)*(1-se)+(c[2]*(1-Q)+c[3]*Q)*se;Q=de*.17+7.3,se=pe*.24-3.1,ue=Math.floor(Q),ve=Math.floor(se),Q-=ue,se-=ve,Q=Q*Q*(3-2*Q),se=se*se*(3-2*se),(ue!==re||ve!==le)&&(re=ue,le=ve,d(4,f(ue,ve)));let Se=(c[4]*(1-Q)+c[5]*Q)*(1-se)+(c[6]*(1-Q)+c[7]*Q)*se,Ae=U*(.45+1*be+.35*(Se-.5))*q,Be=(Se-.5)*.45,_e=Math.cos(Be),Ce=Math.sin(Be),pt=Ae*(B*_e-D*Ce),rt=Ae*(B*Ce+D*_e),Je=Math.sqrt(pt*pt+rt*rt),io=z[N],Ot=F>0?G-2:G,Ft=F<M-1?G+2:G,Ao=ae>0?G-2*M:G,cn=ae<S-1?G+2*M:G,ln=_[Ot]+_[Ft]+_[Ao]+_[cn]-4*_[G],In=_[Ot+1]+_[Ft+1]+_[Ao+1]+_[cn+1]-4*_[G+1],ur=j+Y*Je*pt-io*io*_[G]-2*L*io*p[G]+T*ln,Gn=oe+Y*Je*rt-io*io*_[G+1]-2*L*io*p[G+1]+T*In;p[G]+=ur*g,p[G+1]+=Gn*g,_[G]+=p[G]*g,_[G+1]+=p[G+1]*g;let Un=Math.sqrt(_[G]*_[G]+_[G+1]*_[G+1]);Un>R&&(_[G]*=R/Un,_[G+1]*=R/Un),b[N*4]=l(_[G]),b[N*4+1]=l(_[G+1]),b[N*4+2]=l(Je)}}this.tex.needsUpdate=!0}},w=new ze,y=Jh(Le,(g,M,S)=>(x.at(g,M,S,w),Ac([w.x,w.y],g,S,x.dir.x,x.dir.y,x.adv)),n?null:{url:t,dir:x.dir.toArray(),top:s,state:()=>[x.U,x.adv]});return{WIND:r,Wind:x,Grass:E,Cloth:y}}function tv({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),s=-1,a=0,i=0,m=0,f="loading",h=l=>{if(!Number.isFinite(l))return;a=Math.max(a,Math.min(1,l));let u=a===1?100:Math.min(99,Math.round(a*100));u!==s&&(s=u,n?.report?.(u),o&&(o.style.transform="scaleX("+u/100+")"),r&&(r.textContent=u+"%"),n&&n.setAttribute("aria-valuenow",String(u)))},c=l=>{Number.isFinite(l)&&(i=Math.max(i,l),h(i))},d=l=>{clearInterval(m),m=setInterval(()=>{if(a>=l-5e-4){clearInterval(m);return}h(Math.max(i,a+(l-a)*.08))},120)};return h(.02),e(l=>{if(l.type==="progress"&&l.total)c(.02+.43*Math.min(1,l.loaded/l.total));else if(l.type==="stage"){let u={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[l.stage];u&&typeof l.frac=="number"?(clearInterval(m),c(u[0]+(u[1]-u[0])*Math.min(1,l.frac))):u&&(c(u[0]),d(l.stage==="warming"?.855:u[1]))}else l.type==="ready"&&(clearInterval(m),c(1))}),addEventListener("message",l=>{l.origin!==location.origin||l.source!==window.parent||!l.data||f==="done"||l.data.isola==="progress"&&typeof l.data.f=="number"&&c(Math.min(.99,l.data.f))}),{ready(){f!=="done"&&(f="done",clearInterval(m),t())},get state(){return f}}}var ov=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Zl=e=>Math.atan2(Math.sin(e),Math.cos(e)),n4=1.9;function nv({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:s,onChange:a,enabled:i,lens:m=()=>{}}){let f={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},h=(I=innerWidth/innerHeight)=>{let Z=ov((I-.5)/1.1),F=f.tall,N=f.wide,G=F.fov+(N.fov-F.fov)*Z,ie=2*Math.atan(Math.tan(f.open*Math.PI/180)/I)*180/Math.PI;return{fov:Math.min(G,Math.max(32,ie)),pitch:F.pitch+(N.pitch-F.pitch)*Z}},c=0,d=null,l=()=>d?d.lens(innerWidth/innerHeight):h(),u=I=>{I===c&&!I||(c=I,m(I,l().fov,f.near))},v=null,x=[],E="free",w=null,y=new hf,g=new ze;function M(I){I.updateWorldMatrix(!0,!1);let Z=I.geometry;Z.boundingBox||Z.computeBoundingBox();let F=Z.boundingBox.clone(),N=Z.attributes.position,G=-1/0,ie=new X,de=(F.max.x-F.min.x)*.2,pe=(F.min.z+F.max.z)/2;if(N&&N.array)for(let ve=0;ve<N.count;ve++)ie.fromBufferAttribute(N,ve),Math.abs(ie.x)<de&&ie.z>pe&&ie.y>G&&(G=ie.y);Number.isFinite(G)||(G=F.min.y+(F.max.y-F.min.y)*.4);let Q=I.matrixWorld.clone(),se=new X(0,G,pe+(F.max.z-pe)*.15).applyMatrix4(Q),ue=new X().setFromMatrixColumn(Q,2);ue.y=0,ue.normalize(),v={mat:Q,inv:Q.clone().invert(),bb:F,seat:se,fwd:ue}}function S(I,Z=0){I.updateWorldMatrix(!0,!1);let F=I.geometry;F.boundingBox||F.computeBoundingBox();let N=F.boundingBox.clone();Z&&N.expandByScalar(-Z),x.push({inv:I.matrixWorld.clone().invert(),bb:N})}let _=new X,p=new X,z=new Xe,b=new Y1,k=new X;function A(I,Z,F,N,G){if(_.copy(F.origin).applyMatrix4(I),p.copy(F.direction).transformDirection(I),z.copy(Z),N){let ie=new X().setFromMatrixColumn(G,0).length(),de=new X().setFromMatrixColumn(G,1).length(),pe=new X().setFromMatrixColumn(G,2).length();z.min.x-=N/ie,z.max.x+=N/ie,z.min.y-=N/de,z.max.y+=N/de,z.min.z-=N/pe,z.max.z+=N/pe}return b.set(_,p),b.intersectBox(z,k)?k.applyMatrix4(I.clone().invert()).distanceTo(F.origin):1/0}function H(I,Z,F){if(!v||!i())return!1;let N=t.getBoundingClientRect();g.set((I-N.left)/N.width*2-1,-((Z-N.top)/N.height)*2+1),e.updateMatrixWorld(),y.setFromCamera(g,e);let G=y.ray,ie=v.seat.distanceTo(G.origin),de=N.height/2/Math.tan(e.fov*Math.PI/360),pe=Math.max(.05,(F?14:4)*ie/de),Q=A(v.inv,v.bb,G,pe,v.mat);if(!Number.isFinite(Q))return!1;for(let se of x)if(A(se.inv,se.bb,G,0,null)<Q-.3)return!1;if(s()){let se=s(),ue=G.origin.x-se.x,ve=G.origin.z-se.z,be=G.direction.x,Se=G.direction.z,Ae=be*be+Se*Se,Be=2*(ue*be+ve*Se),_e=ue*ue+ve*ve-.6*.6,Ce=Be*Be-4*Ae*_e;if(Ae>1e-9&&Ce>0){let pt=(-Be-Math.sqrt(Ce))/(2*Ae);if(pt>0&&pt<Q-.3&&G.origin.y+G.direction.y*pt<se.top)return!1}}return!0}let P=(I,Z,F,N=new X)=>N.set(v.seat.x+v.fwd.x*F-v.fwd.z*I,v.seat.y+Z,v.seat.z+v.fwd.z*F+v.fwd.x*I),L=()=>Math.atan2(-v.fwd.x,-v.fwd.z);function C(I,Z,F=new X){P(0,f.up+Math.sin(Z)*f.nod,f.ahead,F);let N=f.lean+f.dip*ov((-Z-.15)/.75);return F.x+=Math.sin(I)*N,F.z+=Math.cos(I)*N,F}let R=()=>{let I=L(),{pitch:Z}=h();return{pos:C(I,Z),yaw:I,pitch:Z}};function T(){let I=new X;v.mat.decompose(new X,new St,I);let Z=v.seat.clone().applyMatrix4(v.inv),F=P(0,0,(v.bb.max.z-Z.z)*I.z+n4+.35),N=s();if(N){let G=F.x-N.x,ie=F.z-N.z,de=Math.hypot(G,ie);if(de<N.r+.2){let pe=(N.r+.2)/Math.max(de,.001);F.x=N.x+G*pe,F.z=N.z+ie*pe}}return F.y=Math.max(1.2,r(F.x,F.z)+1.8),{pos:F,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let B=I=>(I=Math.pow(I,.85),I*I*I*(I*(6*I-15)+10));function D(I){let Z=0;for(let pe=1;pe<I.length;pe++)Z+=Math.hypot(I[pe].x-I[pe-1].x,I[pe].z-I[pe-1].z);let F=Math.min(600,Math.max(8,Math.ceil(Z/.08))),N=Z/F,G=[I[0]],ie=1,de=0;for(let pe=1;pe<F;pe++){let Q=I[ie-1],se=I[ie],ue=Math.hypot(se.x-Q.x,se.z-Q.z);for(;pe*N-de>ue&&ie<I.length-1;)de+=ue,ie++,Q=se,se=I[ie],ue=Math.hypot(se.x-Q.x,se.z-Q.z);let ve=(pe*N-de)/(ue||1);G.push({x:Q.x+(se.x-Q.x)*ve,z:Q.z+(se.z-Q.z)*ve})}if(G.push(I.at(-1)),I.length>2)for(let pe=Math.ceil(2*(.4/N)**2)+6;pe--;){let Q=G[0];for(let se=1;se<F;se++){let ue=G[se];G[se]={x:ue.x*.5+(Q.x+G[se+1].x)*.25,z:ue.z*.5+(Q.z+G[se+1].z)*.25},Q=ue}}return{p:G,L:Z}}let W=.8,U=new X;function q(I,Z,F,N,G=Zl(Z.yaw-n.yaw)){let ie=(N==="seated"?n.vel:U).clone().setY(0).clampLength(0,3);U.set(0,0,0),w={lens:c,T:F,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:G,end:Z,way:F?D([{x:e.position.x,z:e.position.z},...I,{x:Z.pos.x,z:Z.pos.z}]):null,coast:ie,t:0,next:N}}function K(I){let Z=I.x-v.seat.x,F=I.z-v.seat.z,N=v.fwd,G=-Z*N.z+F*N.x,ie=Z*N.x+F*N.z,de=s(),pe=G<0?-1:1,Q=[];if(ie<.9&&!(Math.abs(G)<1.2&&ie>.2)){if(de){let se=P(pe*2.1,0,-.3),ue=se.x-I.x,ve=se.z-I.z,be=Math.min(1,Math.max(0,((de.x-I.x)*ue+(de.z-I.z)*ve)/(ue*ue+ve*ve||1)));Math.hypot(I.x+ue*be-de.x,I.z+ve*be-de.z)<1.1&&(pe=-pe)}(Math.abs(G)<1.6||ie<-.6)&&Q.push(P(pe*2.15,0,-.3)),Q.push(P(pe*1.35,0,.95))}else ie>1.1&&Q.push(P(Math.max(-.5,Math.min(.5,G)),0,.9));return{list:Q,way:pe}}function $(){let{list:I,way:Z}=K(e.position),F=R(),N=Zl(F.yaw-n.yaw);Math.abs(N)>2.6&&N*Z>0&&(N-=Z*2*Math.PI);let G=0,ie=e.position;for(let de of[...I,F.pos])G+=Math.hypot(de.x-ie.x,de.z-ie.z),ie=de;q(I,F,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(G,.62),2.2+.75*Math.abs(N))),"seated",N)}function j(I,Z=null){if(!(!(v||Z)||E==="in"||E==="seated")){if(d=Z,E="in",a(!0),d){let F=d.pose(innerWidth/innerHeight),N=Zl(F.yaw-n.yaw);q([],F,I?0:d.lasts(e.position.distanceTo(F.pos),Math.abs(N)),"seated",N),I&&Y(0);return}I?(q([],R(),0,"seated"),Y(0)):$()}}function oe(){if(E!=="seated"&&E!=="in")return;if(d){q([],d.out(n),d.up,"free"),E="out",a(!1);return}let I=E==="seated"||e.position.distanceTo(v.seat)<1.6,Z=T(),F=I?[]:K(e.position).list;q(F,Z,I?1.7:2.2,"free"),E="out",a(!1)}function Y(I){if(E!=="free"){if((E==="seated"||E==="in")&&o()&&oe(),n.vel.set(0,0,0),w){let Z=w;Z.t=Math.min(Z.T,Z.t+I);let F=Z.T>0?Z.t/Z.T:1,N=B(F),{from:G,end:ie}=Z;if(F<1){let{p:de}=Z.way,pe=Z.t<W?Z.t*(1-Z.t/W)**3:0,Q=N*(de.length-1),se=Math.min(de.length-2,Math.floor(Q)),ue=Q-se;U.copy(e.position),e.position.set(de[se].x+(de[se+1].x-de[se].x)*ue+Z.coast.x*pe,G.y+(ie.pos.y-G.y)*N,de[se].z+(de[se+1].z-de[se].z)*ue+Z.coast.z*pe),I>0&&U.subVectors(e.position,U).divideScalar(I),n.yaw=G.yaw+Z.turn*N,n.pitch=G.pitch+(ie.pitch-G.pitch)*N}else e.position.copy(ie.pos),n.yaw=G.yaw+Z.turn,n.pitch=ie.pitch,U.set(0,0,0);n.lookX=n.lookY=0,u(Z.lens+((Z.next==="seated"?1:0)-Z.lens)*N),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),Z.t>=Z.T&&(E=Z.next,w=null,d&&(E==="free"?d=null:d.settle()));return}E==="seated"&&(u(1),d?d.keep(n,I,e.position):(n.pitch=Math.max(f.down,Math.min(f.high,n.pitch)),C(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let ne=null,ee=null,re=0,le=0,ae=!1;t.addEventListener("pointerdown",I=>{I.isPrimary&&I.button===0&&(ee={id:I.pointerId,x:I.clientX,y:I.clientY,t:performance.now()})}),addEventListener("pointerup",I=>{let Z=ee;if(ee=null,!Z||I.pointerId!==Z.id)return;let F=I.pointerType!=="mouse",N=F?12:6;Math.hypot(I.clientX-Z.x,I.clientY-Z.y)>N||performance.now()-Z.t>600||(E==="free"&&H(I.clientX,I.clientY,F)?j(!1):E==="free"&&ne&&(g.set(I.clientX/innerWidth*2-1,1-I.clientY/innerHeight*2),e.updateMatrixWorld(),y.setFromCamera(g,e),ne.hit(y.ray)&&j(!1,ne)))}),t.addEventListener("pointermove",I=>{if(I.pointerType!=="mouse"||I.buttons){ae&&te(!1);return}let Z=I.clientX,F=I.clientY,N=()=>{re=performance.now(),te(E==="free"&&H(Z,F,!1))};clearTimeout(le),performance.now()-re>60?N():le=setTimeout(N,60)}),t.addEventListener("pointerleave",()=>te(!1));function te(I){I!==ae&&(ae=I,document.body.classList.toggle("over-bench",I))}return{addBench:M,addOccluder:S,get offer(){return ne},set offer(I){ne=I},tick:Y,sit:j,stand:oe,pose:R,headAt:C,holds:()=>E!=="free",release(){E!=="free"&&(E="free",w=null,u(0),a(!1),d=null)},refit(){c&&m(c,l().fov,f.near)},lens:h,get state(){return E},get place(){return d},ready:()=>!!v&&i(),far:I=>v?Math.hypot(I.x-v.seat.x,I.z-v.seat.z):1/0,get info(){return v&&{seat:v.seat.toArray(),fwd:v.fwd.toArray(),ground:r(v.seat.x,v.seat.z)}},LOOK:f}}function rv(e,t){let n=e.matrixWorld.clone().invert(),o=new Ee,r=gi(n),s=new Pt,a=new Xe,i=new X,m=new X,f=[],h=new WeakMap;function c(x){if(!x.isPerspectiveCamera||x.isArrayCamera||!e.visible)return 0;x.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,x.matrixWorld),i.setFromMatrixPosition(o);let E=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!E||i.y<.2||i.y>3.2)return 0;let w=t.z[E>0?1:0];if(Math.abs(i.z-w)>5)return 0;o.multiply(x.projectionMatrixInverse);for(let y=0;y<4;y++)if(m.set(y&1?1:-1,y&2?1:-1,-1).applyMatrix4(o),(m.z-w)*E<.1||(m.sub(i),m.z*E>=0)||(m.multiplyScalar((w-.4*E-i.z)/m.z).add(i),!(m.x>t.x[0]+.6&&m.x<t.x[1]-.6&&m.y>-.35&&m.y<3.3)))return 0;return E}function d(x){x?.visible&&(x.visible=!1,f.push(x))}function l(x,E){if(!x.visible||x.castShadow||!x.geometry.boundingBox)return;let w=h.get(x);w||(x.updateWorldMatrix(!0,!1),w=x.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,x.matrixWorld)),h.set(x,w)),(E>0?w.max.z<t.z[1]-1.5:w.min.z>t.z[0]+1.5)&&d(x)}function u(x,E,w,y){let g=c(x);if(g){if(d(E),y){o.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let M=t.z[g>0?1:0],S=(_,p)=>{!_.visible||!_.geometry.boundingBox||(a.copy(r.local(_,p)),g>0?a.min.z=Math.max(a.min.z,M-.45):a.max.z=Math.min(a.max.z,M+.45),(a.isEmpty()||!s.intersectsBox(a))&&r.omit(_))};for(let{mesh:_,drift:p}of y)S(_,p);for(let _ of w)S(_.mesh,1.05);return}for(let M of w)l(M.mesh,g)}}function v(){for(r.end();f.length;)f.pop().visible=!0}return{covered:c,begin:u,end:v}}var r4="6.0.21",a4="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function av(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var fv=typeof window>"u";function s4(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,s=o?parseInt(o[1],10):void 0;return r!==void 0&&s!==void 0?r>=7&&s>r?s:r:r??s}var Dn=(()=>{if(fv)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,s=/android/i.test(e),a=s4(e,o||r);return{isIpad:r,isMobile:s||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),sv=34962;function i4(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",s="80162181161",a=Dn?.isIpad?[["a7",s,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",s,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(Dn?.iOSVersion!==void 0&&Dn.iOSVersion>=14)){let i=u4(e);if(i==="80162181255")a=a.filter(([,,m])=>m>=14);else{let m=a.filter(([,f])=>f===i);m.length&&(a=m)}}return a=f4(a,Dn?.iOSVersion,!!Dn?.isIpad),a.map(([i])=>`apple ${i} gpu`)}var c4=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function l4(e,t){let n=c4.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function f4(e,t,n){if(!t)return e;let o=l4(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let s=/^a(\d+)/.exec(r);return s?parseInt(s[1],10)>=o:!0}):e}function u4(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(sv,r),e.bufferData(sv,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let s=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(s,3,5126,!1,0,0),e.enableVertexAttribArray(s),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(r),a.join("")}function d4(e,t,n){return t==="apple gpu"?i4(e,t,n):[t]}function Cs(e){"@babel/helpers - typeof";return Cs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Cs(e)}function m4(e,t){if(Cs(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Cs(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function p4(e){var t=m4(e,"string");return Cs(t)=="symbol"?t:t+""}function h4(e,t,n){return(t=p4(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var iv=class extends Error{constructor(...e){super(...e),h4(this,"name","OutdatedBenchmarksError")}};function v4(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Ql=[],cv=[];function x4(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let s=0;for(;s<o&&e.charCodeAt(s)===t.charCodeAt(s);)s++;if(o-=s,r-=s,o===0)return r;let a,i=0,m,f,h=0,c=0;for(;h<o;)cv[h]=e.charCodeAt(s+h),Ql[h]=++h;for(;c<r;)for(a=t.charCodeAt(s+c),m=c++,i=c,h=0;h<o;h++)f=a===cv[h]?m:m+1,m=Ql[h],i=Ql[h]=m>i?f>i?i+1:f:f>m?m+1:f;return i}function g4(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function y4(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function w4(e){return e!=null}var uv=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:s=`https://unpkg.com/@pmndrs/detect-gpu@${r4}/dist/benchmarks`}={})=>{let a={},i=!1;if(fv)return{tier:0,type:"SSR"};let{isIpad:m=!!Dn?.isIpad,isMobile:f=!!Dn?.isMobile,screenSize:h=window.screen,loadBenchmarks:c=async S=>{let[_,...p]=await fetch(`${s}/${S}`).then(z=>z.json());if(parseInt(_.split(".")[0],10)<4)throw new iv("Detect GPU benchmark data is out of date. Please update to version 4x");return p}}=n,{renderer:d}=n,l=S=>{let _=f?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let p of _)if(S.includes(p))return p};async function u(S){let _=l(S);if(!_)return;let p=`${f?"m":"d"}-${_}${m?"-ipad":""}.json`,z=a[p]=a[p]??c(p),b;try{b=await z}catch(q){if(q instanceof iv)throw q;i=!0;return}let k=v4(S),A=b.filter(([,q])=>q===k);A.length||(A=b.filter(([q])=>q.includes(S)));let H=A.length;if(H===0)return;let P=g4(S),[L,,,,C]=H>1?A.map(q=>[q,x4(P,q[2])]).sort(([,q],[,K])=>q-K)[0][0]:A[0],R=Number.MAX_VALUE,T,{devicePixelRatio:B}=window,D=h.width*B*h.height*B;for(let q of C){let[K,$]=q,j=K*$,oe=Math.abs(D-j);oe<R&&(R=oe,T=q)}if(!T)return;let[,,W,U]=T;return[R,W,L,U]}let v=(S,_,p,z,b)=>({device:b,fps:z,gpu:p,isMobile:f,tier:S,type:_}),x,E="";if(d)d=av(d),x=[d];else{let S=o||y4(Dn?.isSafari12,r);if(!S)return v(0,"WEBGL_UNSUPPORTED");let _=Dn?.isFirefox?null:S.getExtension("WEBGL_debug_renderer_info");if(d=_?S.getParameter(_.UNMASKED_RENDERER_WEBGL):S.getParameter(S.RENDERER),!d)return v(1,"FALLBACK");E=d,d=av(d),x=d4(S,d,f)}if(!f&&d==="apple gpu")return v(lv(60,t),"BENCHMARK","apple m-series",60);let w=(await Promise.all(x.map(u))).filter(w4).sort(([S=Number.MAX_VALUE,_],[p=Number.MAX_VALUE,z])=>S===p?_-z:S-p);if(!w.length){let S=d.replace(/,/g,""),_=a4.find(p=>S.includes(p));return _?v(0,"BLOCKLISTED",_):i?v(1,"BENCHMARK_FETCH_FAILED",`${d} (${E})`):v(1,"FALLBACK",`${d} (${E})`)}let[,y,g,M]=w[0];return y===-1?v(0,"BLOCKLISTED",g,y,M):v(lv(y,f?e:t),"BENCHMARK",g,y,M)};function lv(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var dv=[.003,.006],Jl=6e3;function mv({camera:e,size:t=512,share:n=.05,knobs:o={}}){let r=[],s=[],a=new X,i=new X;function m(c,d=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),r.some(l=>l.o===c)||r.push({o:c,least:d})}function f(){if(o.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:d,least:l}of r){let u=d.geometry,v=u.index,x=u.boundingSphere;d.getWorldScale(i);let E=a.copy(x.center).applyMatrix4(d.matrixWorld).distanceTo(e.position)-x.radius*Math.max(i.x,i.y,i.z),w=v;for(let{error:y,index:g}of d.userData.lod?.fine||[])g.count<w.count&&(y<=l||E>y*c)&&(w=g);w!==v&&(s.push(d,v),u.setIndex(w))}}function h(){for(;s.length;){let c=s.pop();s.pop().geometry.setIndex(c)}}return{add:m,mirror:f,main:h,list:r}}var e1=5e4,pv=e=>e.isInterleavedBufferAttribute?e.data:e,t1=e=>{let t=e.getWorldScale(new X);return Math.max(t.x,t.y,t.z)||1};function hv(e,t){let n=new Set;for(let r of t){for(let s of Object.values(r.geometry.attributes))n.add(pv(s));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>n.has(pv(s)))&&o.push(r)}),o}function vv(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:s=null,farOnly:a=[],keep:i=new Set}){return new Promise((m,f)=>{let h;try{h=new Worker(n,{type:"module"})}catch(x){f(x);return}let c=[],d=performance.now(),l=0,u=(x,E,w,y)=>{let g=x.geometry,M=g.index,S=g.attributes.position;if(!M||!M.array||!S||g.groups.length)return;let _=S.count,p=new Float32Array(_*3);for(let b=0;b<_;b++)p[b*3]=S.getX(b),p[b*3+1]=S.getY(b),p[b*3+2]=S.getZ(b);let z=new Uint32Array(M.array);c.push({id:l,o:x,level:E,before:z.length/3,n:_}),h.postMessage({id:l++,index:z,positions:p,target:Math.max(3,Math.floor(z.length*w/3)*3),error:y/t1(x),lock:E==="near"},[z.buffer,p.buffer])};for(let x of e)u(x,"near",x.userData.lightenRatio||o,x.userData.lightenError||r),s&&u(x,"far",s.ratio,s.error);if(s)for(let x of a)u(x,"far",s.ratio,s.error);if(!c.length){h.terminate(),m([]);return}let v=new Map;h.onerror=x=>{h.terminate(),f(x.error||new Error(x.message))},h.onmessage=({data:{id:x,index:E}})=>{if(v.set(x,E),v.size<c.length)return;h.terminate();for(let g of t)g.geometry.dispose();let w=new Map;for(let g of c){let M=v.get(g.id),S=new we(g.n<=65536?new Uint16Array(M):M,1),_=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(S),_.near=S):_.far=S;let p=w.get(g.o)||w.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);p[g.level==="near"?2:3]=M.length/3}for(let g of t)i.has(g.geometry)||ra(g,new Set);let y=[...w.values()];y.forEach(g=>g.push(Math.round(performance.now()-d))),m(y)}})}function L0(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let s=0;s<o;s++)r[s*3]=n.getX(s),r[s*3+1]=n.getY(s),r[s*3+2]=n.getZ(s);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:t1(t)}})}function xv(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:s=a=>a()}){return new Promise((a,i)=>{let m;try{m=new Worker(t,{type:"module"})}catch(l){i(l);return}let f=performance.now(),h=new Map,c=[];for(let l of e)if(l.before=l.index.length/3,n&&c.push({j:l,ratio:n,error:o}),r)for(let u of r.errors)c.push({j:l,ratio:0,error:u,fine:!0});let d=c.length;if(!d){m.terminate(),a([]);return}m.onerror=l=>{m.terminate(),i(l.error||new Error(l.message))},m.onmessage=({data:{id:l,index:u}})=>{let{j:v,error:x,fine:E}=c[l],w=new we(v.n<=65536?new Uint16Array(u):u,1),y=h.get(v)||h.set(v,[v.o.name,v.before,0]).get(v),g=v.o.userData.lod||(v.o.userData.lod={near:v.o.geometry.index,far:null,on:"near"});if(E?((y.fine||={})[x]=u.length/3,u.length<g.near.count/2&&((g.fine||=[]).push({error:x,index:w}),g.fine.sort((M,S)=>M.error-S.error))):(g.far=w,y[2]=u.length/3),--d===0){if(m.terminate(),r)for(let{o:S}of e){let{near:_,fine:p}=S.userData.lod;p&&s(()=>r1(S,r.moving.includes(S)?p.at(-1).index:_))}let M=[...h.values()];M.forEach(S=>S.push(Math.round(performance.now()-f))),a(M)}},c.forEach(({j:l,ratio:u,error:v},x)=>{let E=c[x+1]?.j!==l,w=E?l.index:l.index.slice(),y=E?l.positions:l.positions.slice();m.postMessage({id:x,index:w,positions:y,target:Math.max(3,Math.floor(l.before*u)*3),error:v/l.scale,lock:!1},[w.buffer,y.buffer]),E&&(l.index=l.positions=null)})})}var b4=e=>{let t=e.getWorldScale(new X),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function o1(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=s=>{let a=new Float32Array(o*s.itemSize);for(let i=0,m=0;i<o;i++)for(let f=0;f<s.itemSize;f++)a[m++]=s.getComponent(i,f);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:t1(t),stretch:b4(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:r(n.attributes[s])}))}})}function Ps(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let s=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let i=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||i.isInstancedBufferGeometry||Array.isArray(a.material)||!i.index||(a.userData.lod?.near||i.index).count<t*3||i.groups.length||i.morphAttributes.position||i.drawRange.start||i.drawRange.count!==1/0||a.onBeforeRender!==Yr.prototype.onBeforeRender||o.get(i)>1||i.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(i.attributes).some(m=>m.isInstancedBufferAttribute||m.usage===ti)||s(a)||n(a)||r.push(a)}),r}function n1(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(c){s(c);return}let i=[],m=performance.now(),f=0,h=()=>{let{o:c,index:d,positions:l,attributes:u,scale:v,stretch:x}=e[f];a.postMessage({mesh:{index:d,positions:l,attributes:u,scale:v,stretch:x,errors:n,keep:c.userData.keepThin??.5}})};a.onerror=c=>{a.terminate(),s(c.error||new Error(c.message))},a.onmessage=({data:c})=>{let d=e[f],l=d.o.userData.lod||={near:d.o.geometry.index,far:null,on:"near"},u=l.near.count,v=[d.o.name,d.index.length/3,u/3];c.forEach((x,E)=>{x.length>u/1.5||(u=x.length,v.push(u/3),(l.fine||=[]).push({error:n[E],index:new we(d.n<=65536?new Uint16Array(x):x,1)}))}),i.push(v),o(d),d.index=d.positions=d.attributes=null,++f<e.length?h():(a.terminate(),i.ms=Math.round(performance.now()-m),r(i))},h()})}function r1(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function gv(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let s=0;s<16;s++)r=Math.max(r,Math.abs(o[s]-n[s])),n[s]=o[s];if(e||r>.002)for(;t.length;)t.shift()()}}}function Cr({at:e=80,back:t=65}){let n=[],o=new X,r=new X;function s(d){d.geometry.boundingSphere||d.geometry.computeBoundingSphere(),n.push(d)}let a=!1;function i(d){a=!1;for(let l of n){let u=l.userData.lod;if(!u||!u.far)continue;o.copy(l.geometry.boundingSphere.center).applyMatrix4(l.matrixWorld),l.getWorldScale(r);let v=o.distanceTo(d.position)-l.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);u.on==="near"&&v>e?(l.geometry.setIndex(u.far),u.on="far",a=!0):u.on==="far"&&v<t&&(l.geometry.setIndex(u.near),u.on="near",a=!0)}}function m(d){return i(d),a}function f(){for(let d of n){let l=d.userData.lod;l&&l.far&&l.on==="near"&&d.geometry.setIndex(l.far)}}function h(){for(let d of n){let l=d.userData.lod;if(l&&l.far&&l.on==="near"){let u=l.drawn||l.near;d.geometry.index!==u&&d.geometry.setIndex(u)}}}function c(d,l,u=1/3){for(let v of n){let x=v.userData.lod;if(!x.fine)continue;o.copy(v.geometry.boundingSphere.center).applyMatrix4(v.matrixWorld),v.getWorldScale(r);let E=o.distanceTo(d.position)-v.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),w=x.on==="far"?x.far:x.near;for(let{error:y,index:g}of x.fine)g.count<w.count&&E>(x.drawn===g?.9:1)*y*l/u&&(w=g);x.drawn=w,v.geometry.index!==w&&v.geometry.setIndex(w)}}return{add:s,update:m,meshes:n,mirror:f,main:h,eye:c}}var qn=typeof WebAssembly=="object"&&lc.supported,Fo=qn?lc:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;qn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var zo="v886",b1="v797",Cv,S4=new Promise(e=>{Cv=e}),De=new URLSearchParams(location.search).has("dev");De&&document.body.classList.add("dev");var Pv=Promise.resolve(Z2).then(Ed),Te=new URLSearchParams(location.search),yo=matchMedia("(hover: none) and (pointer: coarse)").matches,Ie={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ie;Ie.slim=bu;var{WORLD_URL:Wv,GLB_URL:Nv,GLB_ABS:u1,GLB_BYTES:yv,halfMeadow:M4,MEADOW_URL:E4,MEADOW_ABS:_4,MEADOW_SOURCE:Z0,MEADOW_REST_URL:z4,MEADOW_REST_ABS:Ov}=Vu(Te,De,yo&&qn);window.WORLD_URL=Wv;var $s=tv({onReport:J2,onEnd:()=>{qo.readyAt||(qo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Ta?1800:300)}}),S1,Fv=new Promise(e=>{S1=e}),qv=async e=>{let t=Ta?await ep(u1,zo,yv):null;return to(()=>bi({url:Nv,abs:u1,blob:t,size:yv,asked:e,cache:!Wv&&!De&&!t?"background":!1},(n,o)=>{_t({type:"progress",loaded:n,total:o}),o-n<25e4&&S1()}),"the island",li)},Iv=e=>(console.error("island_world.glb failed to load",e),Bn("The island could not load."),null),k4=performance.now(),Gv=null,wv=Ta?null:new Promise(e=>{Gv=e}),M1=Ta?null:qv(Gv).catch(Iv),Uv=Of(zo),T4=yo&&!(De&&Te.has("phonesky"))?qf(!0,b1):null;wv&&await Promise.race([wv,new Promise(e=>setTimeout(e,100))]);var ye=(()=>{try{return new tf({powerPreference:yo?"high-performance":"default",antialias:Te.has("aa"),preserveDrawingBuffer:Te.has("capture")})}catch(e){throw Bn("This browser could not start WebGL 2 for the island."),e}})();ye.debug.checkShaderErrors=De;M1||=qv().catch(Iv);var d1=()=>to(()=>import("./ktx2-loader-R4Y56P4A.js"),"the texture reader",li),Vv=/island_world_phone/.test(Nv),V0=kd(ye),$v=async(e,t)=>V0?new ki:Object.assign(new(await e).KTX2Loader().setWorkerLimit(rc).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ye),{early:t}),E1=Vv&&!V0?d1():null,A4=E1&&Ff();for(let e of[E1,window.GRIDS_FETCH])e?.catch(()=>{});yo&&Gl(ye,4);kf(ye,{size:yo?512:1024});ld(ye,yo?512:1024);Rf(ye);hh(ye);ye.shadowMap.enabled=!0;ye.shadowMap.type=P1;var Wn=!yo&&!Te.get("tier")&&!Te.has("capture")?await uv({glContext:ye.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,_1=!!(Wn&&Wn.type==="BENCHMARK"&&Wn.tier<=1),R4=_1||!qn;qn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Wn&&console.info(`gpu: ${Wn.gpu||"?"} rank ${Wn.tier} (${Wn.type})${Wn.fps?" (~"+Wn.fps+" fps in the table)":""}${_1?" - the light tier":""}`);var jv=!1,Go=Rh({renderer:ye,q:Te,touchFirst:yo,dev:De,knobs:Ie,mirrorTarget:()=>To&&To.userData.mirror,onDprChange:()=>{jv&&Ct.resize()},light:R4,hooks:{samples:e=>{let t=Ct.samples;return Ct.setSamples(e),t},kuwHalf:e=>{let t=Ct.kuwaharaHalf;return Ct.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Vs.value;return Vs.value=e,vi({near:e,far:tc.value,from:Ir.value.x,to:Ir.value.y,feet:oc.value}),t}}}),ge=Go.memory,qo=Go.TIER;ge&&Gl(ye,4);window.TIER=qo;window.applyDpr=Go.applyDpr;Object.assign(ye.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ye.setDrawingBufferSize(innerWidth,innerHeight,Go.fitDpr(Go.dpr));addEventListener("resize",Go.requestResize);ye.toneMapping=I1;ye.outputColorSpace=Vo;document.getElementById("app").appendChild(ye.domElement);var xe=new mn;Te.has("noorder")||Hu(Le,ye,xe);var m1=null,zt=ch(),Kv=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Is?.from(e.position)?Is:null},L4=Tp(xe,gn,Ie,Kv,()=>v1,zt,e=>Ie.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>m1?.from(e.position)?m1:null);xe.background=new Ne("#8b95ab");xe.fog=new of("#98a0b2",900,3400);var Xv={value:null},js={value:new X(.84,.242,.485).normalize()},z1={value:1},bv=window.GRIDS_FETCH,qr=await to(async()=>{let e=bv||fetch("./world-grids.bin?v="+zo);bv=null;let t=await e;if(!t.ok)throw new Error("world-grids.bin "+t.status);return Md(await t.arrayBuffer())},"the ground",li).catch(e=>{throw Bn("The island could not load."),e});m1=uh(qr.island);var Na={...qr.profile,originalGround:qr.ground},Jt=lu?fu(qr.island,.02,{trunk:Rt}):null,Yv=Na.offsets[ce.nodes.house],Ge={state:"idle",pending:!1,door:null,load:()=>{}},bt={value:1};for(let e of Object.values(s0.views))for(let t of["eye","target"])e[t][1]+=Yv;var Fr=[],Q0={value:Nf(new uf,"./interior-warm.webp?v="+b1,"the room's paint")};ge&&(Q0.value.userData.halved=!0);Fr.push(Q0.value);Q0.value.colorSpace=Vo;var Gr=Te.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,H4=!ge&&(!Gr||De||Te.has("capture")),go=Uf({scene:xe,build:b1,plate:T4,phone:ge&&!(De&&Te.get("phonesky")==="0"),visibleSun:js,visibleSunOn:z1,billow:H4,still:Gr,halve:e=>{ge?wi(e,1024):De&&Te.get("sky")==="half"&&wi(e,1024)}});Fr.push(go.panoTex);go.billowTex&&Fr.push(go.billowTex);Xv.value=go.panoTex;window.SKY=go;var Zv=Xh({canvas:ye.domElement}),{camera:he,controls:k1,heroFov:Qv,HORIZON:T1,applyHorizon:J0,LOOKAT:A1,setCamMode:Jv,restoreHero:R1,restoreDefault:e3}=Zv,L1=e=>(...t)=>(tt.release(),e(...t));window.LOOKAT=L1(A1);window.restoreHero=L1(R1);window.restoreDefault=L1(e3);var{COLLIDE:_o,groundY:ct,registerBox:Sv,registerLine:B4,buildGroundGrid:D4,collideCamera:t3}=Th({camera:he,grid:qr.island}),$0=gh({groundY:ct});window.COLLIDE=_o;window.groundY=ct;var Io=Ah({camera:he,controls:k1,groundY:ct,locked:()=>Ge.pending,canvas:ye.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:(e,t)=>{tt.holds()||t3(e,t)},fov0:Qv(innerWidth/innerHeight),touchFirst:yo,onHeroKey:()=>{tt.release(),R1()}});Zv.bindFly(Io);var{FLY:so,MOVE:p1,fly:o3,walk:n3}=Io;await new Promise(e=>setTimeout(e,0));var ko=Ud({scene:xe,camera:he,groundY:ct,still:Gr,lightTier:ge,wind:()=>Dt.gust.value});window.LIFE=ko;await new Promise(e=>setTimeout(e,0));var r3=[],j0=null,a1=(e,...t)=>{j0?j0[e](...t):r3.push([e,t])},C4=()=>to(()=>import("./songbird-WSIU2KOO.js"),"the goldfinch").then(async({createSongbird:e})=>{let t=e({scene:xe,camera:he,groundY:ct,obstacles:_o,still:Te.has("capture"),calm:Gr&&!Te.has("capture"),sunward:js,visitor:()=>({seated:tt.state==="seated"&&!tt.place||vt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:$s.state==="done"}),hour:()=>Fn?.dark?1:0});for(let[n,o]of r3)t[n](...o);t.root.visible=t.shade.visible=!1;{let n=[];for(let o of[t.root,t.shade])o.traverse(r=>r.isMesh&&n.push(r));await Ct.prepare(xe,he,n)}window.SONGBIRD=j0=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=p1;var tt=nv({camera:he,canvas:ye.domElement,FLY:so,groundY:ct,trunk:()=>_o.trunk,moving:()=>Io.KEYS.w||Io.KEYS.a||Io.KEYS.s||Io.KEYS.d||!!(p1.f||p1.r),enabled:()=>$s.state==="done"&&so.on&&!Ge.pending,lens:(e,t,n)=>{T1.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:_o.close?Il:1.5;he.near=o+(n-o)*Math.min(1,e*2.4)}he.fov=so.fov0+(t-so.fov0)*e,J0()},onChange:e=>{document.body.classList.toggle("seated",e),tt.place?(tt.place.dim(e),W4()):P4(e)}});De&&(window.OPENING=$s,window.SEAT=tt);var Fn=null,Mv=null;function P4(e){if(Fn)return Fn.sit(e);!e||!On||(Mv||=to(()=>import("./hours-SUVXO76X.js"),"the hours").then(({createHours:t})=>{let n=[];return xe.traverse(o=>{o.material?.name?.startsWith(ce.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&n.push(o)}),t({renderer:ye,scene:xe,camera:he,sky:go,sea:To,sun:Or,oilSun:nt,shadow:Pe,post:Ct,seat:tt,groundY:ct,panes:n,home:xe.getObjectByName(ce.nodes.house),house:()=>window.HOUSE_WALK,warpAt:fo.has("warp")?o=>u3(o,qs):null,life:ko,phone:ge,still:Gr})}).then(t=>{Fn=t,De&&(window.HOURS=t),t.sit(!tt.place&&(tt.state==="in"||tt.state==="seated"))}).catch(t=>{Mv=null,console.warn("the hours did not load",t)}))}var K0=null,Ev=null;function W4(){let e=tt.place;On&&(Ev||=to(()=>import("./loft-sights-ZJNLM7QK.js"),"the loft's sights").then(({createLoftSights:t})=>{K0=t({renderer:ye,scene:xe,camera:he,sea:To,post:Ct,groundY:ct,still:Gr,pose:e.pose(innerWidth/innerHeight),hour:()=>Fn?.turn??0,sails:()=>((Fn?.on?Fn.U.uDrift.value:0)+go.shift.value)*2*Math.PI,swell:go.grown,plate:go.panoTex}),De&&(window.LOFTDAY=K0)}).catch(t=>{Ev=null,console.warn("the loft's sights did not load",t)}))}var s1=null,_v=!1,i1=null,zv=!1;function N4(){let e=window.HOUSE_WALK?.foot>2.6;e&&!zv&&(zv=!0,to(()=>import("./loft-seat-FFRJTCDG.js"),"the seat in the loft").then(o=>{i1=o.loftSeat({walk:window.HOUSE_WALK,still:Gr,free:()=>$s.state==="done"&&!Ge.pending,taken:()=>!!vt?.busy||$o().asks}),De&&(window.LOFTSEAT=i1)}).catch(o=>console.warn("no cushions to sit on",o)));let t=tt.place||(e?i1:null),n=(t||tt).far(he.position);if(s1)return s1.near(n,t);_v||!(t||n<16&&tt.ready())||(_v=!0,to(()=>import("./bench-prompt-XFBJIW7L.js"),"the words by the bench").then(({createBenchPrompt:o})=>{s1=o({seat:tt,touch:yo,taken:()=>!!vt?.busy||!!window.HOUSE_WALK?.walking||$o().asks||!!document.querySelector(".seat-chip.on")})}).catch(o=>console.warn("no words by the bench",o)))}var F0=null,q0=null,Nn=null,H0=[],Ht=[ko.insects.mesh,ko.insects.wings],h1,v1=[],Is=null,B0=null,lr=Cr({at:38,back:32}),I0=Cr({at:54,back:51}),Os=Cr(ge?{at:45,back:40}:{at:90,back:80}),an=ge&&qn&&!Te.has("fulldetail")?[]:null,O4=ge&&qn&&!Te.has("fulldetail"),Nr=!ge&&qn&&!(De&&Te.get("mirrorlod")==="0")?[]:null,D0=Nr?mv({camera:he,knobs:Ie}):null,kv=[.003,.01],a3=Nr?Cr({at:1/0,back:-1/0}):null,ec=ge&&!Te.has("fullmeadow"),xo=[],To=null,On=null,s3=Ai(2.45,Na),{WIND:Dt,Wind:Us,Grass:Bt,Cloth:Ke}=ev({islandTop:s3,clothWorkerUrl:new URL("./cloth-worker.js?v="+zo,import.meta.url).href,syncCloth:Te.has("syncCloth"),field:ge?[96,48]:[160,80]}),{Tree:Nt,TREE_VOLUME:F4,BARK_DECL:q4,BARK_GIRTH:I4}=$h({wind:()=>Us,collide:_o}),G4=Uv.crown,U4=Uv.foot,V4={value:new Ne(.269,.1863,.1262)},Tv=null,sn=null,Oa=dh(ge?{keep:.4,mirrorKeep:.3,scale:1.38,mirrorScale:1.38,far:{keep:.22,from:28,to:44,scale:1.4}}:{keep:1,mirrorKeep:.56,scale:1.1,mirrorScale:1.75}),tc={value:ge?.06:.25},Ir={value:new ze(ge?6:5,ge?60:38)},Vs={value:ge?.2:1},i3={value:ge?2.04:1e3},oc={value:ge?.26:0};vi({near:Vs.value,far:tc.value,from:Ir.value.x,to:Ir.value.y,feet:oc.value});var nc=yu[ge?"phone":"desk"],c3={value:new ze(...nc.bare)},l3={value:new ft(...nc.kin)},$4={value:new ze(...nc.rise)};pc(nc.bare);De&&(window.NEARGRASS={BARE:c3,KIN:l3,setBare:pc,near:e=>{Vs.value=e,vi({near:e,far:tc.value,from:Ir.value.x,to:Ir.value.y,feet:oc.value})}});var Cn=ge?Cr({at:80,back:65}):null,G0=ge?Cr({at:1/0,back:-1/0}):null,Ws=null,Fs=gv(Te.has("capture"));window.CROWN=sn;var fr={level:{value:.02}};xp(Pv,fr.level);var qs=new Xe,nt=js,Pe={map:{value:null},near:{value:null},matrix:{value:new Ee},size:{value:new ze(2048,2048)},on:{value:0},lite:{value:ge&&!Te.has("fulldetail")&&!(De&&Te.get("shlite")==="0")?1:0}},f3={value:0},X0={value:1},H1={value:ge?.35:.25},x1={c:{value:new X},h:{value:new X(1,1,1)}},Ca=null,Oo={c:{value:new ft(0,0,1,0)},half:{value:new ze(0,0)},hc:{value:new ft(0,0,1,0)},hh:{value:new ze(0,0)}};function u3(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,a=r*n[0]+s*n[1],i=r*o[0]+s*o[1],m=t.max.y-t.min.y,f=Math.min(1,Math.max(0,(e.y-t.min.y)/m)),h=(y,g,M)=>{let S=Math.min(1,Math.max(0,(M-y)/(g-y)));return S*S*(3-2*S)},c=a/6.87,d=i/4.63,l=y=>Math.min(1.2,Math.max(-1.2,y)),u=-.16*(1-c*c)*h(.45,1,f)+.045*Math.sin(c*5.1+1.3)*h(.4,.62,f),v=.055*f*(.6+.4*Math.sin(c*2.3+.7))*l(d),x=.04*f*(.6+.4*Math.sin(d*2.9+2.1))*l(c),E=o[0]*v+n[0]*x+.018*Math.sin(e.y*1.7+a*.9)*f,w=o[1]*v+n[1]*x+.018*Math.sin(e.y*1.3+i*1.1)*f;return new X(E,u,w)}var j4={value:Rr.points.slice(0,-1).map((e,t)=>new ft(...e,...Rr.points[t+1]))},K4=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${us}
  ${Qi}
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
  const float ISLAND_TOP = ${s3.toFixed(2)};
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
`,Av=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,X4=`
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
  #endif`,Y4=ge?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(mix(vec3(.66,.78,.84),vec3(.38,.51,.58),hill),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.)vDeep*=mix(vec3(1.),mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),here_); }`,Z4="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Ba(e,t,n=!1,o=[1,1,1],r=!1,s=!1,a=!1,i=null){let[m,f,h]=o.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{(t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=pn()),c.uniforms.uWt=Dt.t,t==="blade"&&(c.uniforms.uWindMean=Dt.spd,c.uniforms.uGustDir=Dt.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&i&&Object.assign(c.uniforms,i),c.uniforms.uMirror=f3,c.uniforms.uLod=X0,c.uniforms.uLodFar=tc,c.uniforms.uLodNear=Vs,c.uniforms.uLodFeet=oc,c.uniforms.uLodRamp=Ir,c.uniforms.uWidenMax=i3,c.uniforms.uBare=c3,c.uniforms.uKin=l3,c.uniforms.uRise=$4,c.uniforms.uMirrorKeep=H1,c.uniforms.uMirrorScale=Su,c.uniforms.uStepC=Oo.c,c.uniforms.uStepHalf=Oo.half,c.uniforms.uHouseC=Oo.hc,c.uniforms.uHouseHalf=Oo.hh,Jt&&t==="blade"&&(Object.assign(c.uniforms,Jt.uniforms),c.vertexShader=Xn+vn+fi+c.vertexShader,c.fragmentShader=Xn+vn+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(c.vertexShader=Bm+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=Vd+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="cut"&&(c.vertexShader=Nn.CUT_VERT+c.vertexShader,c.fragmentShader=Nn.CUT_FRAG+Nn.CUT_GLSL+c.fragmentShader.replace("#include <map_fragment>","")),t==="blade"&&r&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&s&&a?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=x1.c,c.uniforms.uRootH=x1.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=Bt.uLean,c.uniforms.uGrassFlut=Bt.uFlut,c.uniforms.uGrassTex=Bt.uTex,c.uniforms.uGrassMin=Bt.uMin,c.uniforms.uGrassSize=Bt.uSize,c.uniforms.uTrunk=Nt.uTrunk,c.uniforms.uBranch=Nt.uBranch,t==="tree"&&(c.uniforms.uGustDir=Dt.gust),c.uniforms.uTreeBase=Nt.uBase,c.uniforms.uTreeH=Nt.uHeight,c.uniforms.uFlutter=Nt.uFlutter,c.uniforms.uTreeC=Nt.uCentre,c.uniforms.uTreeW=Nt.uWidth,c.uniforms.uLeafScale=Oa.uniforms.uLeafScale,c.uniforms.uShMatrix=Pe.matrix,c.uniforms.uShMap=Pe.map,c.uniforms.uShNear=Pe.near,c.uniforms.uShSize=Pe.size,c.uniforms.uShOn=Pe.on,c.uniforms.uShLite=Pe.lite,(t==="blade"||t==="cut")&&(Object.assign(c.uniforms,$0.uniforms),c.vertexShader=`#define HAS_PART
`+E0()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=nt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Av+ds+c.vertexShader,c.fragmentShader=Av+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=j4,c.uniforms.uRearEntryBounds={value:new ft(Math.min(...Rr.points.map(d=>d[0]))-.6,Math.min(...Rr.points.map(d=>d[1]))-.6,Math.max(...Rr.points.map(d=>d[0]))+.6,Math.max(...Rr.points.map(d=>d[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="cut"?Nn.CUT_PAINT:""}
        #include <alphatest_fragment>`),c.fragmentShader=Zt+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${X4}
         diffuseColor.rgb*=vDeep;
         ${Z4}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),c.vertexShader=K4+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${m}, ${f}, ${h}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${f};
        #endif
        transformed += _root3 / vec3(${m}, ${f}, ${h});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?Nn.cutSway(m,f,h):`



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
                 ${t==="blade"?Y4:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${mc[0].toFixed(1)}, ${mc[1].toFixed(1)}, lodDist)), uLod);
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
      }`)},t==="blade"&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var rc=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Fo.useWorkers?.(rc);var g1=1,Q4=()=>{g1++===0&&Fo.useWorkers?.(rc);let e=!0;return()=>{e&&--g1===0&&Fo.useWorkers?.(0),e=!1}},d3=new MessageChannel,m3=[];d3.port1.onmessage=()=>m3.shift()();var Pn=()=>new Promise(e=>{m3.push(e),d3.port2.postMessage(0)}),y1=0,C0=async e=>{performance.now()-y1<4||(e&&_t(e),await Pn(),y1=performance.now())},Re={t0:k4,tiles:0};if(De){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...s){let a=performance.now();Re[o+"First"]||(Re[o+"First"]=a),Re[o+"N"]=(Re[o+"N"]||0)+1;let i=r.apply(this,s);return i&&i.then?i.then(m=>(Re[o+"Last"]=performance.now(),m)):i})};e(Fo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Y0=new ci().setMeshoptDecoder(Fo),Pa=Vv?await $v(E1,A4):null;Pa&&(Y0.setKTX2Loader(Pa),Pa.init&&Wf(Pa));var Qe=Te.get("fish")!=="0"?Hm({scene:xe,time:Dt.t,light:e=>po(e,nt,Pe,bt)}):null;Qe&&Ht.push(Qe.group);var vt=null,J4=De&&Te.has("meadowrest")&&!Z0&&!ec,p3=ec&&!Z0?M4():{url:E4,abs:_4},h3=()=>Promise.all([bi({...p3,cache:"background"},()=>{}),J4?bi({url:z4,abs:Ov,cache:"background"},()=>{}):null]);async function Rv([e,t],n){Re.meadowFetched=performance.now();let o={rest:t,twins:t?0:ec?g0:65536,workerUrl:new URL("./meadow-worker.js?v="+zo,import.meta.url).href,workers:n},r=Z0?Y0:new ci().register(s=>o.plugin=new z0(s,o));try{let s=await r.parseAsync(e,"./");return o.plugin&&(Re.meadowDecode=Math.round(o.plugin.ms)),Re.meadowParsed=performance.now(),s}finally{o.rest=null}}var P0,Wa=null;Fv.then(()=>{Wa=h3(),Wa.catch(()=>{})});var U0=await M1;M1=null;_t({type:"stage",stage:"decoding"});Re.fetched=performance.now();U0&&(S1(),await Fv);U0&&Y0.parse(U0,"./",async e=>{U0=null,Re.parsed=performance.now(),!Z0&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Te.has("interior")&&!navigator.connection?.saveData&&(P0=Wa.then(p=>Rv(p,1)),P0.catch(()=>{}),Wa=null),await S4,_t({type:"stage",stage:"building",frac:0}),await Pn();let t=e.scene;e=null,$d(t,Le,Na);let n=t.getObjectByName(ce.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},s=new Map;{let p=[];t.traverse(z=>{z.isMesh&&z.userData.lodOf!==void 0&&p.push(z)});for(let z of p){let b=s.get(z.userData.lodOf)||{};z.userData.error?(b.fine||=[]).push({error:z.userData.error,index:z.geometry.index}):b[z.userData.lodLevel]=z.geometry.index,s.set(z.userData.lodOf,b),z.removeFromParent()}p.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let a=p=>{let z=p;for(;z.parent;)z=z.parent;return z},i=async p=>{if(!p.isMesh)return;let z=p.geometry.userData&&p.geometry.userData.quant;if(z&&!p.geometry.userData.dequantized){p.geometry.userData.dequantized=!0;let Y=performance.now();for(let[re,le]of Object.entries(z)){let ae=performance.now(),te=re==="POSITION"?"position":re==="TEXCOORD_0"?"uv":re.startsWith("TEXCOORD_")?"uv"+re.slice(9):re.toLowerCase(),I=p.geometry.attributes[te];if(!I)continue;let Z=I.isInterleavedBufferAttribute?I.data.array:I.array;if(!(Z instanceof Int16Array))continue;let F=I.itemSize,N=I.count,G=new Float32Array(N*F),ie=I.isInterleavedBufferAttribute?I.data.stride:F,de=I.isInterleavedBufferAttribute?I.offset:0,pe=le.c,Q=le.h.map(se=>se/32767);for(let se=0;se<N;se+=16384){se&&await C0();let ue=Math.min(N,se+16384);for(let ve=se,be=de+se*ie;ve<ue;ve++,be+=ie)for(let Se=0;Se<F;Se++){let Ae=Z[be+Se];G[ve*F+Se]=pe[Se]+Q[Se]*(Ae<-32767?-32767:Ae)}}p.geometry.setAttribute(te,new we(G,F)),De&&(Re.dequantDetail=Re.dequantDetail||[]).push([p.name,re,+(performance.now()-ae).toFixed(1),I.isInterleavedBufferAttribute?"IL":"BA"])}let ne=p.material?.name;if(ne===ce.materials.houseRoofBoards&&Im(p.geometry.attributes.position),ne===ce.materials.houseRoofBoards&&(T2(p.geometry),k2(p.geometry)),(ne===ce.materials.houseRoofBoards||ne===ce.materials.houseRoofEdgeTrim||ne?.startsWith(ce.prefixes.housePlaster))&&z2(p.geometry.attributes.position),ne?.startsWith(ce.prefixes.housePlaster)){let re=Y2(p.geometry);De&&re&&(Re.posts=re),X2(p.geometry,we)}let ee=performance.now();p.geometry.boundingBox=null,p.geometry.boundingSphere=null,p.geometry.attributes._tree_id||p.geometry.computeBoundingSphere(),De&&(Re.dequant=Re.dequant||[]).push([p.name,Math.round(performance.now()-Y),"sphere",Math.round(performance.now()-ee)])}if(p.material?.name?.endsWith(ce.substrings.oil)){if(!sn){p.visible=!1;return}p.geometry=p.material.name.includes(ce.substrings.leaf)?sn.leaf:sn.wood;for(let Y=p;Y&&Y!==t;Y=Y.parent)Y.position.set(0,0,0),Y.quaternion.identity(),Y.scale.set(1,1,1),Y.updateMatrix();p.updateWorldMatrix(!0,!1)}if(p.name.includes(ce.substrings.clothes)){let Y=p.geometry.attributes.normal;if(Y&&!(Y.array instanceof Float32Array)){let ne=new Float32Array(Y.count*3);for(let ee=0;ee<Y.count;ee++)for(let re=0;re<3;re++)ne[ee*3+re]=Y.getComponent(ee,re);p.geometry.setAttribute("normal",new we(ne,3))}}if(p.name.includes(ce.substrings.bench)){p.position.set(26.8,p.position.y,-2.3),p.updateWorldMatrix(!0,!1),p.geometry.dispose();let Y=p.matrixWorld.elements,ne=p.scale;p.geometry=Pm(ne,ge,(ee,re)=>ct(Y[0]*ee/ne.x+Y[8]*re/ne.z+Y[12],Y[2]*ee/ne.x+Y[10]*re/ne.z+Y[14])-Y[13])}p.name.includes(ce.substrings.clothes)&&Ep(p,ct),p.material?.name===ce.materials.pier&&(p.geometry.dispose(),p.geometry=Sp(ge)),p.material?.name===ce.materials.boat&&(p.geometry.dispose(),p.geometry=hp(ge));let b=p.material,k=b&&(b.emissiveMap||b.map)||null;k&&(k.colorSpace=Vo,p.userData.uniformPlaster=!!b?.name?.startsWith(ce.prefixes.housePlaster),b?.name?.startsWith(ce.prefixes.housePart)&&(k.anisotropy=Math.min(8,ye.capabilities.getMaxAnisotropy()))),fo.has("warp")&&b?.name?.startsWith(ce.prefixes.housePart)&&(p.userData.houseWarp=!0,p.updateWorldMatrix(!0,!1),p.geometry.boundingBox||p.geometry.computeBoundingBox(),qs.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld))),p.geometry.attributes.color_1&&(p.geometry.setAttribute("color",p.geometry.attributes.color_1),p.geometry.deleteAttribute("color_1"));let A=!!p.geometry.attributes.color,H=!!b?.name?.includes(ce.substrings.bark),P=!!b?.name?.includes(ce.substrings.leaf),L=!!b?.name?.endsWith(ce.substrings.oil)&&(H||P);L&&P&&(k=null);let C=Object.keys(ce.pictures).find(Y=>k?.name===ce.pictures[Y]);C&&(k=om(C),k.anisotropy=Math.min(8,ye.capabilities.getMaxAnisotropy()));let R=P;if(!R&&b?.name?.includes(ce.substrings.petal)){p.visible=!1;return}if(p.name===ce.nodes.water){On=qh({renderer:ye,camera:he,scene:xe,memoryTier:ge,time:Dt.t,shadow:Pe,boatWaterline:Pv,sun:nt,dev:De&&Te.get("wdev")?Te.get("wdev").split(","):[],ground:Jt,mirror:{MIRROR:f3,MIRROR_KEEP:H1,LOD:X0,knobs:Ie,applyBladeLod:hc,skip:xo,leaf:Oa,holdFrame:()=>(w1&1)===1,lods:Cn||D0}}),To=On.mesh,ko.setRipples(On.ripples),p.visible=!1,p.userData.replaced=!0;return}let T=new ut({map:k,vertexColors:R||H?A:A&&!k,side:Ue,fog:!0});T.name=b?.name||"",b?.name===ce.materials.pier&&Mp(T,fr.level),b?.userData.tint&&T.color.setRGB(...b.userData.tint);let B=b?.name===ce.materials.housePaintRetint||b?.name===ce.materials.houseRearDoor;if((B||b?.name?.startsWith(ce.prefixes.houseWindow)&&p.geometry.attributes.position.count===4)&&(p.geometry.boundingBox||p.geometry.computeBoundingBox(),ud(p.geometry.boundingBox,B)),(b?.name===ce.materials.boat||b?.name===ce.materials.rope)&&yp(T,p,b.name===ce.materials.rope),b?.name===ce.materials.rope&&xo.push(p),!k&&!A&&b&&T.color.copy(b.emissive&&b.emissive.getHex()?b.emissive:b.color),R&&(p.renderOrder=1),R&&(p.userData.treeCards=!0),H&&(p.userData.treeBark=!0),b?.name?.startsWith(ce.prefixes.houseWindow)){p.geometry.boundingBox||p.geometry.computeBoundingBox();let Y=sd(p.geometry.boundingBox);p.geometry.attributes.position.count>4&&(T.polygonOffset=!0,T.polygonOffsetFactor=1,T.polygonOffsetUnits=0,p.renderOrder=.5),T.onBeforeCompile=ne=>{ne.uniforms.uWindowSky=Xv,ne.uniforms.uSkyShift=go.shift,ne.uniforms.uSkyNear=go.near,ne.uniforms.uVisibleSun=js,ne.uniforms.uVisibleSunOn=z1;let ee=s0.materials[b.name]||{reflection:1,blur:1};ne.uniforms.uGlazing={value:new ze(ee.reflection,ee.blur)},ne.uniforms.uRoomPaint=Q0,ne.uniforms.uWoodTile=mt,ne.uniforms.uDrape={value:Y},ne.uniforms.uRoomSettings={value:new ze(ee.interior||0,ee.roomVariation||0)},ne.uniforms.uBlindOpening={value:ee.blindOpening||0},ne.uniforms.uFrontDaylight={value:ee.frontDaylight||0},ne.uniforms.uRoomSun=nt,ne.uniforms.uFrontGlazing={value:ee.frontGlazing||0},ne.uniforms.uSideCurtains={value:ee.sideCurtains||0},ne.uniforms.uGlazingLift={value:ee.lift||0},ne.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),ne.fragmentShader=Pf+If+Gf+cd+Kt+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+ne.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${fo.has("house")?`{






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
            ${id}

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
          #include <opaque_fragment>`)},T.customProgramCacheKey=()=>"painted-window-glass-v368d",fa(T)}p.userData.uniformPlaster&&E2(T,Le,yl,nt,Pe,Zt,bt);let D=!!b?.name?.startsWith(ce.prefixes.houseChimney),W=!!b?.name?.startsWith(ce.prefixes.houseFlashing);D&&(p.geometry.dispose(),p.geometry=Yf(ge)),(D||W)&&Ym(T,Le,nt,Pe,Zt,bt,W);let U=p.name.includes(ce.substrings.bench);U&&Nm(T,nt,Pe,Zt,bt);let q=!!b?.name?.startsWith(ce.prefixes.houseGarden);if(q&&ji(T,nt,Pe,Zt,bt,null,b.name===ce.materials.doorStep),b?.name?.startsWith(ce.materials.houseSillFlowers)&&(p.visible=!1,p.userData.replaced=!0),p.material=T,p.userData.basic=T,p.userData.oilTree=L,p.userData.keepPainted=q||U||D||W||p.userData.uniformPlaster||A&&!k||!L&&(H||P),H0.push(p),i2(p.name,b?.name)){if(p.castShadow=!(ge&&(H||p.name.includes(ce.substrings.clothes))),p.receiveShadow=!0,ge&&(H||p.name.includes(ce.substrings.clothes))&&xo.push(p),ge&&H&&(p.userData.lightenRatio=.1,p.userData.lightenError=.06),ge&&p.name.includes(ce.substrings.clothes)&&(p.userData.lightenRatio=.3),p.name.includes(ce.substrings.house)?(Sv(p,_o.pad,"house"),tt.addOccluder(p)):p.name.includes(ce.substrings.bench)&&Sv(p,_o.pad),p.name.includes(ce.substrings.bench)){let Y=new X(1,0,0).transformDirection(p.matrixWorld),ne=new X(0,0,1).transformDirection(p.matrixWorld),ee=p.geometry.boundingBox.getCenter(new X).applyMatrix4(p.matrixWorld),re=p.geometry.attributes.position,le=new X,ae=-1e9;for(let I=0;I<re.count;I++)ae=Math.max(ae,le.fromBufferAttribute(re,I).applyMatrix4(p.matrixWorld).y);let te=new Map;for(let I=0;I<re.count;I++){if(le.fromBufferAttribute(re,I).applyMatrix4(p.matrixWorld),le.y<ae-.12)continue;let Z=le.clone().sub(ee).dot(Y),F=Math.round(Z/.05),N=te.get(F);(!N||le.y>N.y)&&te.set(F,{a:F*.05,y:le.y,f:le.clone().sub(ee).dot(ne)})}a1("setPerch",{c:ee,along:Y,front:ne,bins:[...te.values()].sort((I,Z)=>I.a-Z.a)})}else p.name.includes(ce.substrings.clothes)&&B4(p,zh);p.name.includes(ce.substrings.bench)&&tt.addBench(p)}else p.receiveShadow=!0;if(L&&P&&(p.receiveShadow=!0),p.name===ce.nodes.meadow||p.parent?.name===ce.nodes.meadow){let Y=a(p).getObjectByName(ce.nodes.meadowTable);if(!(Y&&(Y.geometry||Y.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return Qp({o:p,mat:T,name:b?.name,table:Y,meshes:H0,homeInverse:o,groundY:ct,ground:Jt,footprint:Qe?.footprint,half:ec,maxWidth:i3.value,knobs:Ie,rootQuant:x1,windify:Ba,breathe:C0,expanded:()=>{Re.meadow=performance.now()}})}if(p.name===ce.nodes.meadowTable||p.parent?.name===ce.nodes.meadowTable){p.visible=!1;return}if(p.parent&&p.parent.name===ce.nodes.island&&k){if(Jt){let Y=gu(p,o,qr.island,fr.level.value);po(Y.material,nt,Pe,bt,{leafy:!0,low:!0}),xe.add(Y),Ht.push(Y)}Qe&&Qe.sampleGround(p),_o.grid||setTimeout(()=>{_o.grid||D4(p)},1500)}else if(p.name===ce.nodes.tree||H){Nt.init(sn.box),_o.trunk={x:Rt[0]+.2,z:Rt[2]+.03,r:kh,top:Nt.base+.55*Nt.height};let Y=Cc(p.geometry);Ba(T,"tree",!1,[1,1,1],!1,!1,!1,Y);let ne=new ri({depthPacking:ei,side:Ue});Ba(ne,"tree",!1,[1,1,1],!1,!1,!1,Y),ne.customProgramCacheKey=()=>"wood-depth-v755";{let ee=T.onBeforeCompile;T.onBeforeCompile=re=>{ee(re),re.uniforms.uBarkFlat=V4,re.vertexShader=q4+re.vertexShader.replace("#include <project_vertex>",I4+"#include <project_vertex>"),re.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+re.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}p.customDepthMaterial=ne}else if(R){let Y=Cc(p.geometry);Ba(T,"tree",Dc(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Y);let ne=T.onBeforeCompile;if(T.onBeforeCompile=ee=>{ne(ee),L&&em(ee,{volume:F4,sun:nt,live:bt,points:ge,read:Zt,asked:ds})},L){let ee=new ri({depthPacking:ei,side:Ue});Ba(ee,"tree",Dc(p.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Y),ee.customProgramCacheKey=()=>"leaf-depth-"+p.name,p.customDepthMaterial=ee}T.customProgramCacheKey=()=>"treecards-"+p.name,console.log(`tree cards: ${p.geometry.attributes.position.count} verts, tint ${A?"COLOR_0":"none"}, canopy ${Nt.height.toFixed(1)} m x ${Nt.uWidth.value.toFixed(1)} m`)}else p.name.includes(ce.substrings.clothes)&&(p.userData.shadowDynamic=!0,Yu(T),Ke.pending=p);let K=A&&!k&&!q&&!(b?.name||"").startsWith(ce.prefixes.housePart),$=p.userData.uniformPlaster||D||W||U||q||R||K;$||po(T,nt,Pe,bt,{wind:p.name===ce.nodes.tree||H,turf:p.parent?.name===ce.nodes.island,glass:!!b?.name?.startsWith(ce.prefixes.houseWindow),roof:b?.name===ce.materials.roofPaint1||b?.name===ce.materials.roofPaint2,bark:H,soft:p.name.includes(ce.substrings.clothes),stiff:ge&&p.name.includes(ce.substrings.clothes),skim:b?.name===ce.materials.boat||b?.name===ce.materials.pier,returns:b?.name===ce.materials.houseEavesFront,trim:b?.name===ce.materials.houseRoofEdgeTrim,houseCentre:new X(...yl.center),ground:p.parent?.name===ce.nodes.island?Jt:null,bank:{level:fr.level,time:Dt.t},sward:ge,breeze:Dt}),p.userData.keepPainted=!0,p.userData.shadowRole={material:b?.name,cast:p.castShadow,receive:p.receiveShadow,response:R?"translucent canopy":K?"meadow":$?"authored sun/fill":"shared sun/fill"};let j=p.geometry.userData.lod&&s.get(p.geometry.userData.lod.id),oe=p.userData.uniformPlaster?"walls":b?.name===ce.materials.roofPaint1?"roof":null;if(oe){r[oe]=p;let Y=p.geometry.attributes.position;for(let ne of new Set([p.geometry.index,j?.near,j?.far]))ne?.array&&Ru(ne.array,ee=>Y.getZ(ee)+3.52)}Au(r.roof,r.walls),b?.name===ce.materials.ground&&T.side===Ue&&(T.side=W1,T.shadowSide=Ue,Lu(p,T,Le)),j&&Cn?j.near?p.userData.lodPending={near:j.near,far:j.far||null,fine:j.fine}:j.far&&(p.userData.lod={near:p.geometry.index,far:j.far,on:"near"},Cn.add(p)):an&&!j&&!K&&!R&&p.geometry.index&&p.geometry.index.count>=e1*3&&an.push(p),Nr&&!K&&!R&&p.geometry.index&&p.geometry.index.count>=e1*3&&Nr.push(p)},m=await G4;m&&await Fo.ready,sn=m&&vm(hm(Fo,m),{keep:ge?Oa.keep:1,phone:ge});let f=[];t.traverse(p=>{p.isMesh&&f.push(p)});let h=[],c=performance.now();for(let p=0;p<f.length;p++){let z=f[p];performance.now()-c>4&&(_t({type:"stage",stage:"building",frac:p/f.length}),await Pn(),c=performance.now()),y1=performance.now();let b=performance.now();await i(z),De&&h.push([z.name,Math.round(performance.now()-b)])}De&&(Re.visits=h.sort((p,z)=>z[1]-p[1]).slice(0,8)),Re.visited=performance.now(),xe.add(t),Ht.push(t),Ge.doors=(()=>{let p=t.getObjectByName(ce.nodes.house);return p?Ho.map(z=>p.localToWorld(new X(...z.at))):[]})(),n&&(Ge.view=rv(n,gt)),Ge.door=Ge.doors[0]||null;{let p=t.getObjectByName(ce.nodes.house);if(p){p.updateWorldMatrix(!0,!1);let z=p.matrixWorld.clone().invert(),b=new X;ko.setKeepOut((k,A)=>(b.set(k,p.matrixWorld.elements[13],A).applyMatrix4(z),b.x>-5.3&&b.x<8.32&&b.z>-8.18&&b.z<1.16))}}xh(Ge,{phone:O4,still:Te.has("capture"),off:Te.has("nohouse"),plain:Y0,ktx2Code:()=>V0?Promise.resolve():d1(),decodeWorkers:Q4,letGo:()=>Io.releaseMovement(),withTextures:async()=>new ci().setMeshoptDecoder(Fo).setKTX2Loader(await $v(V0||d1())),room:()=>({yieldTask:Pn,THREE:Le,scene:xe,still:zt,levelsWorker:Te.has("nolevels")?null:new URL("./simplify-worker.js?v="+zo,import.meta.url).href,root:t,collide:_o,memoryTier:ge,lookat:A1,pose:Te.get("interior"),renderer:ye,camera:he,fly:so,clipAlso:[ce.nodes.meadow,ce.nodes.island],roof:{box:qs,names:ce}})}),(Te.has("interior")||De&&Te.has("scroll"))&&Ge.load();let d=()=>{--g1===0&&Fo.useWorkers?.(0),Pa&&Pa.dispose()},l=async()=>{let p=b=>_t({type:"stage",stage:"warming",frac:b}),z;for(let b=0;b<2;b++)try{p(.035),z=await(P0||(Wa||h3()).then(k=>Rv(k,rc)));break}catch(k){console.warn("meadow load",k),await Promise.allSettled([Si(p3.abs),Si(Ov)])}finally{P0=Wa=null}if(d(),!z){vh("The meadow could not load.");return}{p(.09);let b=z.scene;z=null,b.userData.terrainProfile!==Na.version&&console.warn("meadow: terrain profile "+b.userData.terrainProfile+" vs the core's "+Na.version);let k=[];b.traverse(A=>{A.isMesh&&k.push(A)});for(let A of k)await C0(),await i(A);if(p(.19),Qe&&Qe.clearMeadow(b,Mu),ra(b,new Set),gn.length&&!Te.has("capture")){b.updateMatrixWorld(!0);let A=gn[0].mesh,H=Eu().filter(P=>P!==A.material).map(P=>Bu(A,P));await yi(Le,ye,xe,b,H,"meadow",null,P=>p(.19+.19*P)).catch(P=>console.warn("meadow staging",P)),Gu(b)}xe.add(b),Ht.push(b),Re.meadowReady=performance.now(),$u().then(A=>{A&&console.info(`cache: ${A} old world file${A>1?"s":""} removed`)})}};{let p=null,z=null;if(t.traverse(k=>{k.isMesh&&k.userData.treeBark&&(p=k),k.isMesh&&k.userData.treeCards&&(z=k)}),z&&sn){let k=nm(z.geometry,"_leaf_seed");Oa.attach(z,A=>k.getX(A),!0)}p&&sn&&(p.userData.lod={near:p.geometry.index,far:sn.far,on:"near"},lr.add(p),r1(p,sn.far));let b=p&&await U4;if(b&&(await Fo.ready,Tv=im(p,sm(Fo,b),ge)),p&&!p.castShadow){let k=nd(p.geometry.attributes.position,[31.38,am+.5,-3.01],10.5);k&&(xe.add(k),xo.push(k))}}Re.twigs=performance.now(),await Pn();let u=Qf(t,ce);if(u){if(fo.has("warp"))for(let p of u.spots)p.add(u3(p,qs));a1("setRoof",u.spots,u.yaw)}t.traverse(p=>{p.isMesh&&p.material?.name===ce.materials.chimneyFlue&&p.material.color.setHex(1971729)});{let p=t.getObjectByName(ce.nodes.house),z=null;if(t.traverse(b=>{b.isMesh&&b.material?.name===ce.materials.doorStep&&(z=b)}),p){p.updateWorldMatrix(!0,!1);let b,k,A=[];p.traverse(q=>{q.material?.name?.startsWith(ce.prefixes.houseWindow)&&q.geometry.attributes.position.count===4&&A.push(q),q.material?.name===ce.materials.houseRearDoor&&(b=q),q.material?.name===ce.materials.housePaintRetint&&(k=q)}),nh(t,ce,p);let H=jm(),P=B0=Ku();for(let q of[H,P])ji(q.material,nt,Pe,Zt,bt,null,q===P),q.userData.houseWarp=!0,q.castShadow=!0,q.userData.keepPainted=!0,p.add(q),lr.add(q);H.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,Km(H.material);let L=q=>po(q,nt,Pe,bt);A2(Le,L,p,A,!0);{let q=p.getObjectByName("window_beads");q&&ws(q.geometry)}[k,b].forEach((q,K)=>{if(q)for(let $ of N2(q,Ho[K],L,p))G0?.add($)});let{w:C,d:R}=xn,T=p.localToWorld(new X(xn.x,0,xn.z)),B=new X(1,0,0).transformDirection(p.matrixWorld),D=new X(0,0,1).transformDirection(p.matrixWorld),W=new ze(B.x,B.z).normalize();Oo.c.value.set(T.x,T.z,W.x,W.y),Oo.half.value.set(C/2+.06,R/2+.06),Jt&&(Jt.uniforms.uStoneFrame.value.copy(Oo.c.value),Jt.uniforms.uStoneHalf.value.set(C/2,R/2));let U=p.localToWorld(new X((gt.x[0]+gt.x[1])/2,0,(gt.z[0]+gt.z[1])/2));Oo.hc.value.set(U.x,U.z,W.x,W.y),Oo.hh.value.set((gt.x[1]-gt.x[0])/2-.42,(gt.z[1]-gt.z[0])/2-.42),Jt&&(Jt.uniforms.uHomeFrame.value.copy(Oo.hc.value),Jt.uniforms.uHomeHalf.value.copy(Oo.hh.value)),z&&K2({planks:z,house:p,slab:{w:C,d:R,at:T,x:B,z:D},light:q=>ji(q,nt,Pe,Zt,bt),rear:Ho.find(q=>q.tint&&q.frame===ce.materials.doorStep)})}}De&&console.info("shadow audit "+JSON.stringify(H0.map(p=>({name:p.name,...p.userData.shadowRole,movingDepth:!!p.customDepthMaterial}))));{let p=t.getObjectByName(ce.nodes.island),z=new Xe().setFromObject(p||t);Bt.init(z)}if(window.S=xe,window.RENDERER=ye,window.CAM=he,window.CTRL=k1,window.PHYS={Wind:Us,Grass:Bt,Tree:Nt,Cloth:Ke,Part:$0},y3(!0),Re.halve0=performance.now(),ge){let p=[];vc(xe,z=>p.push(z),Fr);for(let z of p)wi(z,1024)&&await C0()}Re.halve=performance.now();let v=an&&an.length?hv(xe,an):[],x=Nr&&Nr.length?L0(Nr):null,E=p=>!!p.material?.name?.includes(ce.substrings.bark),w=p=>!!p.userData.sashRanges||(p.name===ce.nodes.island||p.parent?.name===ce.nodes.island)&&!p.userData.lod?.far||!!p.geometry.attributes._leaf_pivot||!!p.geometry.attributes._root3q||p===Ke.mesh||p===Ke.pending;if(Cn&&qn&&!Te.has("fulldetail")){Ws=o1(Ps(xe,1500,w));for(let{o:p}of Ws)(E(p)||p.name===ce.nodes.island||p.parent?.name===ce.nodes.island)&&(p.userData.keepThin=0)}let y=p=>!(p.userData.sashRanges||p.userData.lod||p.userData.within||Br(p,ce)>.25||p.name.includes(ce.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(z=>p.geometry.attributes[z])||p===Ke.mesh||p===Ke.pending),g=D0?L0(Ps(xe,Jl,p=>!y(p))):null;h1=ku(H0,ce),v1=[...h1],B0&&(B0.geometry.computeBoundingBox(),v1.push({mesh:B0,drift:.35}));{let p=t.getObjectByName(ce.nodes.house);p&&(p.updateWorldMatrix(!0,!1),Is=mi(p.matrixWorld))}xe.traverse(p=>{let z=Br(p,ce);z&&zt.add(p,z)});let M=ra(xe,new Set([(Ke.mesh||Ke.pending)&&(Ke.mesh||Ke.pending).geometry,...v.map(p=>p.geometry)]));if(console.info(`memory: ${(M/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Re.release=performance.now(),fo.has("warp")){let p=qs,z={uHB0:{value:p.min.clone()},uHB1:{value:p.max.clone()}},b=A=>{Object.assign(A.uniforms,z);let H=/uniform mat4 uShMatrix/.test(A.vertexShader)&&/vShCoord\s*=/.test(A.vertexShader);A.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${H?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},k=A=>{if(A.userData.warped)return;A.userData.warped=!0;let H=A.onBeforeCompile,P=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(L,C)=>{H&&H(L,C),b(L)},A.customProgramCacheKey=()=>P()+"-warp",A.needsUpdate=!0};xe.traverse(A=>{if(!(!A.isMesh||!A.userData.houseWarp)){for(let H of Array.isArray(A.material)?A.material:[A.material])k(H);A.castShadow&&(A.customDepthMaterial?k(A.customDepthMaterial):(A.customDepthMaterial=new ri({depthPacking:ei}),k(A.customDepthMaterial),A.userData.shadowStatic=!0))}})}let S=Tv;S&&(xe.add(S),Ht.push(S),zt.add(S,1),lr.add(S));let _=null;if(Jt&&fo.has("grass")){let p=l2(ct,Bt,o,Qe?.footprint,qr.island);po(p.material,nt,Pe,bt,{leafy:!0}),xe.add(p),Ht.push(p),zt.add(p,Br(p,ce));{let k=m2(ct,Bt,(A,H,P)=>na(A,H,o,Qe?.footprint)<P,ge);po(k.material,nt,Pe,bt,{turf:!0}),xe.add(k),Ht.push(k),zt.add(k,.2),xo.push(k)}if(Te.get("turf")!=="0"){let k=Jt.uniforms.uGroundBox.value;Ca=Sh(ge?"phone":"desk",{...Jt.uniforms,...$0.uniforms,uGardenBrush:pn(),uTurfSun:nt,uWt:Dt.t,uWindMean:Dt.spd,uGustDir:Dt.gust,uGrassLean:Bt.uLean,uGrassFlut:Bt.uFlut,uGrassTex:Bt.uTex,uGrassMin:Bt.uMin,uGrassSize:Bt.uSize,uShMatrix:Pe.matrix,uShMap:Pe.map,uShNear:Pe.near,uShSize:Pe.size,uShOn:Pe.on,uShLite:Pe.lite},bh(k,ct,(A,H)=>na(A,H,o,Qe?.footprint)),k),xe.add(Ca.group),Ht.push(Ca.group),De&&(window.TURF=Ca)}let z=o&&p2(ct,Bt,o,ge,!0,_f.map(k=>k.foot));if(z&&(po(z.material,nt,Pe,bt,{turf:!0}),xe.add(z),Ht.push(z),Os.add(z),zt.add(z,Br(z,ce))),o&&(_=to(()=>import("./door-corner-WY26KLJQ.js"),"the flowers by the door",3).catch(k=>(console.warn("the flowers by the door did not load",k),null))),S){g2(S,ct);let k=x2(S,ct,Bt,ge);po(k.material,nt,Pe,bt,{turf:!0}),xe.add(k),Ht.push(k),Os.add(k),zt.add(k,Br(k,ce)),ge&&xo.push(k)}let b=Qe&&b2((k,A)=>Qe?.ground(k,A)??ct(k,A),Bt,ge);b&&(po(b.material,nt,Pe,bt,{turf:!0}),xe.add(b),Ht.push(b),Os.add(b),zt.add(b,Br(b,ce)),ge&&xo.push(b));{let k=$2(ct,fr.level.value,(A,H,P)=>na(A,H,o,Qe?.footprint)<P,ge,Qe?.SEAT);po(k.material,nt,Pe,bt),xe.add(k),Ht.push(k),zt.add(k,.05),ge&&xo.push(k)}{let k=qd(ct,{level:fr.level,time:Dt.t},ge);po(k.material,nt,Pe,bt,{leafy:!0}),xe.add(k),Ht.push(k),k.userData.lod={near:k.geometry.index,far:new we(new k.geometry.index.array.constructor(0),1),on:"near"},I0.add(k),xo.push(k);let A=Id(ct,{level:fr.level},ge);A.userData.lod={near:A.geometry.index,far:k.userData.lod.far,on:"near"},xe.add(A),Ht.push(A),I0.add(A),xo.push(A)}}(async()=>{_t({type:"stage",stage:"warming"});let p=Promise.resolve(null);Qe&&(p=Qe.build().catch(T=>(console.error("station failed",T),null)));try{await l()}catch(T){console.error("meadow",T),Bn("The meadow could not load.");return}if(Nn=await _){F0=Nn.doorCorner(o,ct,ge,()=>!!window.HOUSE_WALK?.ajar);let[T]=F0.meshes;Ba(T.material,"cut"),xe.add(T),Ht.push(T),De&&(window.CORNER=F0),q0=Nn.meadowDrifts(ct,T.material,{light:ge,local:o,camp:Qe?.footprint});let[B]=q0.meshes;xe.add(B),Ht.push(B),De&&Object.assign(window,{DRIFTS:q0,FLOWERS:Nn.flowersStanding})}let z=await p;Qe&&z&&(lr.add(Qe.picnic),lr.add(Qe.seat)),await Pn(),lr.update(he),Os.update(he),I0.update(he);let b=(Cn&&!Te.has("fulldetail")?kp(xe):[]).filter(T=>zl(T,he.position,.5*ye.domElement.height*Math.abs(he.projectionMatrix.elements[5]))),k=Wu(Le,xe,he,{hides:Is?.from(he.position)?(T,B)=>!B.userData.houseWarp&&Is.hides(T):null,boxes:T=>zt.boxesNow(T)});try{await Ct.prepare(xe,he,k.now,Nu(ye,xe,Or.light))}catch(T){console.warn("compileAsync",T)}Re.compiled=performance.now();let A=[];if(vc(xe,T=>{!T.isDataTexture&&!T.isVideoTexture&&!T.isCubeTexture&&T.version&&T.image?.width&&T.image?.height&&T.image.complete!==!1&&A.push(T)}),await Cu(ye,A,T=>_t({type:"stage",stage:"warming",frac:.415+.15*T})),Re.uploaded=performance.now(),Re.programs=await Fu(ye,Pn),Re.bindings=performance.now(),!Te.has("capture")){let T=f.filter(B=>B.visible&&!B.isSkinnedMesh&&!B.geometry.userData.dynamic&&!Array.isArray(B.material)&&B.geometry.attributes.position?.count>=16e3);if(T.length){let B=D=>_t({type:"stage",stage:"warming",frac:.565+.185*D});await yi(Le,ye,xe,new dn,T,"island",null,B).catch(D=>console.warn("island staging",D))}}Re.staged=performance.now(),_t({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(T=>requestAnimationFrame(T));let H=performance.now();B1(),Re.warm=[Math.round(performance.now()-H)],_t({type:"stage",stage:"warming",frac:.94});let P=Pu(ye.getContext());if(Ke.pending){let T=Ke.pending;await Ke.prepare(T,Pn),Ke.pending=null;let B=od(W=>po(W,nt,Pe,bt));if(await Ct.prepare(xe,he,[B]),xe.add(B),Ht.push(B),lr.add(B),ge&&(B.castShadow=!1,xo.push(B)),!T.castShadow){let W=rd(Ke);W&&(xe.add(W),xo.push(W))}let D=T.userData.lodPending;if(D&&Cn){T.userData.lodPending=null;for(let U of["near","far"])D[U]&&(D[U]=Ke.line.thin(D[U]));let W=Te.has("fulldetail")?null:D.fine?.map(({error:U,index:q})=>({error:U,index:Ke.line.thin(q)}));T.userData.lod={near:D.near,far:D.far,on:"near",...W&&{fine:W}},T.geometry.setIndex(D.near),Cn.add(T),W&&G0?.add(T)}}await P,_t({type:"stage",stage:"warming",frac:1}),await Pn(),Re.warmed=performance.now(),xc(xe,ye,Fr),setTimeout(()=>xc(xe,ye,Fr),15e3),Re.ready=performance.now(),setTimeout(()=>Ou(ye,k.later,T=>Ct.prepareOne(T,xe,he)).then(T=>{Re.allPrograms=[T,performance.now()]},T=>console.warn("later shaders",T)).then(()=>b.length&&yi(Le,ye,xe,new dn,b,"far off")).then(()=>yd(ye,yo?512:1024)).then(()=>bd(ye,yo?512:1024)).catch(T=>console.warn("the close tiles",T)).then(()=>{Re.tiles=performance.now()}),250),!Te.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let T=document.querySelector("meta[name=rooms]")?.getAttribute("content");T&&!Te.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:T,fetchPriority:"low"}))},4e3),Qe&&Qe.layout&&a1("setCamp",Qe.SEAT,Qe.layout),C4(),Qe&&z&&to(()=>import("./host-7WHCMVLU.js"),"the fishing seat").then(({createSeat:T})=>{vt=T({renderer:ye,camera:he,scene:xe,station:Qe,sea:To,pano:go.panoTex,warm:B=>Ct.prepare(xe,he,B),lens:(B,D,W)=>{T1.hold=1-B,he.near=1.5+(W-1.5)*B,he.fov=so.fov0+(D-so.fov0)*B,J0()},onChange:B=>{ko.setQuiet(B),B?Io.releaseMovement():Io.syncFromCamera()}}),De&&(window.FISHSEAT=vt),vt&&Te.get("fish")==="seat"&&vt.sit()}).catch(T=>console.warn("the fishing seat did not load",T)),Qe&&De&&(window.STATION=Qe);let L=(T,B)=>Math.round(Re[B]-Re[T]);console.info(`load: fetch ${L("t0","fetched")} ms, parse ${L("fetched","parsed")} ms, build ${L("parsed","visited")} ms, finish ${L("visited","ready")} ms (warm-up included)`),window.T_LOAD=Re;let C=document.getElementById("loading");if(C.style.opacity=0,setTimeout(()=>C.remove(),700),_t({type:"ready"}),x3.ready(),$s.ready(),De&&Te.get("off")){let T=new Set(Te.get("off").split(","));if(T.has("post")&&g3(!1),T.has("mirror")&&(Ie.noMirror=!0),T.has("shadow")&&(ye.shadowMap.enabled=!1),T.has("meadow"))for(let{mesh:B}of gn)B.visible=!1;T.has("tree")&&xe.traverse(B=>{B.isMesh&&B.geometry.attributes._tree_id&&(B.visible=!1)}),T.has("water")&&To&&(To.visible=!1),console.info("off: "+[...T].join(", "))}if(to(()=>import("./fish-body-NRF3JP45.js"),"the fish").then(({fishGeometry:T})=>ko.leap.setBody(T())).catch(T=>console.warn("the fish did not load; none leaps",T)),x){for(let T of x)zt.has(T.o)&&(T.corners=T.positions.slice());Re.lightenPending=!0,xv(x,{workerUrl:new URL("./simplify-worker.js?v="+zo,import.meta.url).href,ratio:0,later:Fs.add,fine:{errors:kv,moving:[Ke.mesh,Ke.pending]}}).then(T=>{Re.mirrorFar=T;for(let B of x)B.o.userData.lod&&(D0.add(B.o,kv.at(-1)),Fs.add(()=>a3.add(B.o))),B.corners&&(zt.levelsOf(B.o,B.corners),B.corners=null);console.info("mirror levels (desktop): "+T.map(B=>`${B[0]} ${B[1]} -> ${B[2]}`).join("; ")+` in ${T[0]?T[0][3]:0} ms`)},T=>console.warn("mirror levels failed; the mirror keeps every triangle",T)).then(()=>{let T=L0(Ps(xe,Jl,B=>!y(B)||g.some(D=>D.o===B)).filter(B=>B.geometry.attributes.position.array));return n1([...g,...T].map(B=>({...B,attributes:[]})),{errors:dv,workerUrl:new URL("./simplify-worker.js?v="+zo,import.meta.url).href,each:B=>{zt.has(B.o)&&zt.levelsOf(B.o,B.positions),B.o.userData.lod.fine&&D0.add(B.o)}})}).then(T=>{Re.lake=T,console.info("the lake's levels (desktop): "+T.map(B=>B.join(" ")).join("; ")+` in ${T.ms} ms`)},T=>console.warn("no levels for the lake; it keeps every triangle",T)).finally(()=>{Re.lightenPending=!1})}let R=()=>{if(!Ws)return;let T=Ps(xe,1500,B=>w(B)||Ws.some(D=>D.o===B)).filter(B=>B.geometry.attributes.position.array);n1([...Ws,...o1(T)],{workerUrl:new URL("./simplify-worker.js?v="+zo,import.meta.url).href,each:B=>{B.o.userData.lod.fine&&Fs.add(()=>G0.add(B.o)),zt.has(B.o)&&zt.levelsOf(B.o,B.positions)}}).then(B=>{Re.eyeLevels=B,console.info("eye levels (phone): "+B.map(D=>D.join(" ")).join("; ")+` in ${B.ms} ms`)},B=>console.warn("no eye levels; the near ones stay",B))};if(an?.length||R(),an&&an.length){Re.lightenPending=!0;let T=(Ke.mesh||Ke.pending)&&(Ke.mesh||Ke.pending).geometry;vv(an,v,{workerUrl:new URL("./simplify-worker.js?v="+zo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([T])}).then(B=>{Re.lightened=B;for(let D of an)D.userData.lod&&(Fs.add(()=>Cn.add(D)),zt.levelsOf(D));console.info("lightened (phone): "+B.map(D=>`${D[0]} ${D[1]} -> ${D[2]} near / ${D[3]} far tris`).join("; ")+` in ${B[0]?B[0][4]:0} ms`)},B=>{console.warn("lightening failed; the phone keeps every triangle",B),ra(xe,new Set([(Ke.mesh||Ke.pending)&&(Ke.mesh||Ke.pending).geometry]))}).finally(()=>{Re.lightenPending=!1,Re.lighten=performance.now(),R()})}if(qo.readyAt||(qo.readyAt=performance.now()),ge){let T=new Pt,B=new Ee,D=new un;Ke.seen=()=>{let W=Ke.mesh;return!W||W.castShadow||!W.visible?!!W&&W.castShadow:(W.geometry.boundingSphere||W.geometry.computeBoundingSphere(),D.copy(W.geometry.boundingSphere).applyMatrix4(W.matrixWorld),D.radius+=1,B.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),T.setFromProjectionMatrix(B),T.intersectsSphere(D))}}Te.get("tier")==="phone"&&Go.wholeLadder()})()},e=>{Si(u1),console.error("island_world.glb failed to parse",e),Bn("The island could not load.")});var v3=!0,Ct=Bh({renderer:ye,samples:De&&+Te.get("msaa")||(ge&&!_1?4:2),halfKuwahara:!1});jv=!0;Du(Ct.target);ko.overPost({renderer:ye,post:Ct});De&&(window.POST=Ct);var x3=_h({renderer:ye,scene:xe,extraTextures:Fr,build:zo,overlay:Te.has("stats"),tier:()=>({memory:ge,touch:document.body.classList.contains("touch"),applied:qo.applied,ladderOn:qo.on}),load:()=>Re,targets:()=>{let e=ye.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...Ct.targets()),To){let n=To.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Or.light&&Or.light.shadow.map&&t.push({name:"shadow",w:Or.light.shadow.mapSize.x,h:Or.light.shadow.mapSize.y,bpp:8}),Gs.cache&&t.push({name:"shadow cache",w:Gs.cache.width,h:Gs.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Dt.on=!1);e3();function g3(e){v3=e}var{SUN:Or,placeSun:ew,setLiveLight:y3,updateShadowMapSize:tw,updateShadowUniforms:ow}=jh({scene:xe,oilSun:nt,plasterLive:bt,visibleSunOn:z1,shadow:Pe,knobs:Ie}),Gs=Lf({renderer:ye,light:Or.light,knobs:Ie,on:Pe.on,near:Pe.near});De&&(window.SHADOW_CACHE=Gs);{let e=ye.shadowMap,t=e.render,n=Nt,o=new ze,r=n.uBranch.value.map(()=>new ze);e.render=function(...s){if(!(ge&&Ie.shadowHold&&Ie.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let a=n.uFlutter.value,i=[Ze.heave.value,Ze.roll.value,Ze.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((m,f)=>{r[f].copy(m),m.set(0,0)}),n.uFlutter.value=0,Ze.heave.value=Ze.roll.value=Ze.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((m,f)=>m.copy(r[f])),n.uFlutter.value=a,[Ze.heave.value,Ze.roll.value,Ze.pitch.value]=i}}}if(De){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:X,MathUtils:wo,camera:he,FLY:so,setCamMode:Jv,restoreHero:R1,LOOKAT:A1,HOME_DROP:Yv,postMat:Ct.material,Wind:Us,WIND:Dt,placeSun:ew,HORIZON:T1,applyHorizon:J0,COLLIDE:_o,groundY:ct,windowVariants:s0,TERRAIN_PROFILE:Na,setPainterly:g3,setLiveLight:y3,VISIBLE_SUN:js,BUILD:zo})}var nw=document.getElementById("fps"),c1=0,l1=performance.now(),Wr=performance.now(),Pr=0,Ns=0,Da=yo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Wr=performance.now()},{passive:!0});var Lv=0,W0=performance.now(),f1=new X;function w3(){if(!Ge.door||Ge.state==="ready"||Ge.pending||Te.has("nohouse"))return;he.getWorldDirection(f1);let e=!1;for(let t of Ge.doors){let n=t.x-he.position.x,o=t.z-he.position.z,r=Math.hypot(n,o);r>30||Math.abs(he.position.y-t.y)>3||(Ge.state==="idle"&&r<20&&Ge.prefetch(),r<4.5&&n*f1.x+o*f1.z>.35*r&&(e=!0))}Ge.byDoor=e,e?$o().show(Ge.state==="failed"?"try again":Hf.in,()=>{so.on||Jv("fly"),Io.releaseMovement(),Ge.pending=!0,$o().show("0%",null),Ge.state==="failed"&&(Ge.state="idle"),Ge.load()}):$o().hide()}var N0=qu(ye.getContext()),Hv={position:new X,rotation:new St,projection:new Ee,w:0,h:0,remember(){this.position.copy(he.position),this.rotation.copy(he.quaternion),this.projection.copy(he.projectionMatrix),this.w=ye.domElement.width,this.h=ye.domElement.height},unchanged(){return this.w===ye.domElement.width&&this.h===ye.domElement.height&&this.position.distanceToSquared(he.position)<1e-8&&1-Math.abs(this.rotation.dot(he.quaternion))<1e-10&&this.projection.equals(he.projectionMatrix)}};ye.setAnimationLoop(Iu(e=>{if(!Re.ready)return;let t=window.SCROLL;if(t?.busy&&(Wr=performance.now(),t.inside)){Ns=Pr=0,W0=Wr,t.frame(e);return}let n=N0.ready(),o=performance.now(),r=Ge.pending&&Ge.state==="loading";if(r&&($o().show(Math.min(99,Math.round(100*Ge.progress))+"%",null),(!n||!Go.resizePending)&&Hv.unchanged()&&(N0.slow||Ge.view?.covered(he)))){Ns=Pr=0,W0=o;return}(Io.active()||vt&&vt.moving)&&(Wr=o);let s=!(vt&&vt.busy)&&!Fn?.busy&&!K0?.day.on&&o-Wr>(Da?2e4:2e3),a=Ie.dragFps!==!1&&o-Wr<400,m=s&&window.HOUSE_WALK?.cat?.inAction()?Da?1e3/30:1e3/60:Da?1e3/20:1e3/30,f=r?1e3/12:s?m:Da&&!a?1e3/30:0;if(De&&(window.__rest={idle:s,minInterval:f,sinceInput:Math.round(o-Wr),touch:Da}),e>0||(e=o),f||(Pr=0),f){if(e<Pr-4)return;Pr=e-Pr>f?e+f:Pr+f}let h=performance.now(),c=Ns?e-Ns:h-W0;Ns=e;let d=c/1e3,l=Math.min(d,s?1/15:1/30),u=Math.min(d,.1);qo.on&&qo.readyAt&&h-qo.readyAt>3e3&&!s&&!r&&Go.tierStep(c,h,Da?40:20),qo.readyAt&&x3.frame(c),W0=h,Dt.on&&(Lv+=l,Us.step(l),Bt.step(l),Nt.step(l),Ke.step(l)),Dt.t.value=Lv,go.update(u),ko.update(u),j0?.update(u),n&&b3(),vt&&vt.busy?vt.tick(u):(so.on?o3(u):n3(u),w3(),tt.tick(u)),Fn?.tick(u),K0?.tick(u,tt.place?tt.state:"free"),$0.update(he.position,h/1e3),h-l1>=500&&(nw.textContent=`${Math.round(c1*1e3/(h-l1))} fps \xB7 wind ${Us.U.toFixed(1)} m/s`,c1=0,l1=h),!so.on&&!(vt&&vt.busy)&&(k1.update(),t3(null)),vt&&vt.near(he.position),N4(),n&&(c1++,B1(e),t?.busy&&t.after(l),Ge.state==="loading"||Ge.state==="idle"&&Ge.byDoor?(Hv.remember(),N0.submitted()):N0.clear())}));var O0=!0,Bv=-1,Dv=0,w1=0;function b3(){Go.resizeForFrame()&&(he.aspect=innerWidth/innerHeight,so.fov0=Qv(he.aspect),vt?.busy||(he.fov=so.fov0),J0(),tt.refit())}function B1(e=performance.now()){Go.resizePending&&b3(),window.HOUSE_WALK?.cat?.advance(e),w1++,Fs.look(he);let t=.5*ye.domElement.height*Math.abs(he.projectionMatrix.elements[5]),n=Oa.update(Math.hypot(he.position.x-Nt.cx,he.position.z-Nt.cz),t);if(Oa.main(),ge){let a=Cn.update(he),i=performance.now();(Ie.shadowHold&&Ie.shadowEveryFrame!==!0?a||Gs.stats.away||Math.abs(n-Bv)>.05||i-Dv>4e3:Ie.shadowEveryFrame!==!1||(w1&1)===1)&&(O0=!0,Bv=n,Dv=i),ye.shadowMap.autoUpdate=!1,ye.shadowMap.needsUpdate=O0,O0=!1}lr.update(he)&&(O0=!0),Ie.eyeLevel!==!1&&(a3||G0)?.eye(he,t,Ie.eyePx),Os.update(he),I0.update(he),Ie.insectSight!==!1?ko.insects.look(he):ko.insects.show(),F0?.update(he,t),q0?.update(he,t),On&&(On.swell.want=tt.place?.swell&&(tt.state==="seated"||tt.state==="in")?1:0),On&&On.updateCamera(he,fr.level,vt?.busy,vt&&Qe.SEAT),tw(),ow(),gp(Dt.t.value),X0.value=Ie.lodOff?0:1,Ie.mirrorKeep!==void 0&&(H1.value=Ie.mirrorKeep),hc(he,1,X0.value>=.5,Ie.lodRangeOff),Ca?.update(he,ye);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Ge.byDoor)&&Ie.doorView!==!1&&Ge.view,s=Ie.roomView!==!1&&o?.windows;try{let a=Ie.sightLines===!1?null:h1;r&&r.begin(he,To,gn,a),s&&s.begin(he,o.doors,ye.shadowMap,Ht,To,gn,Ie.roomInMirror?null:xo,Ie.roomRanges!==!1,a,Ge.view,Ie.storeys!==!1?o.storeys:null),Ie.turfCut!==!1&&Ca?.cut(Kv(he)),v3?Ct.render(xe,he,Ie):ye.render(xe,he)}finally{L4(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=B1;De&&(window.BODIES=zt);window.STEP=e=>{so.on?o3(e):n3(e),w3()};window.HOUSE=Ge;Cv();
