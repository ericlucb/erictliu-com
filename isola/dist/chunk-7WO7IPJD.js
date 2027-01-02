import{a as at,b as ht,c as st,d as Ce}from"./chunk-ILLF2WU5.js";import{b as Re,c as We,d as Ge,e as Pe}from"./chunk-RUI34KY6.js";import{b as Be,c as De,d as Oe}from"./chunk-TGNNQWHZ.js";import{a as $e,b as Le,j as qe}from"./chunk-MM4GZ3CX.js";import{e as Fe,f as Vt,i as Kt}from"./chunk-LLQYM3Q5.js";import{a as Tt}from"./chunk-3U6JVE7L.js";import{C as Pt,Da as It,F as he,Fa as me,Ha as $t,Ia as ae,J as Ut,Ja as se,Za as Se,g as be,gb as jt,ja as ze,ka as oe,kb as Ae,la as Ne,lb as He,pa as kt,ta as dt,ua as Ee,x as Me,xa as Te,z as ke}from"./chunk-VFDOUCKO.js";var qt=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],Ue=[3.215,3.375],Lt=[3.24,3.296],xo=.112,sa=({foot:t,lean:o},a)=>[t[0]+o[0]*(a-t[1]),t[2]+o[1]*(a-t[1])],ct=t=>t.toFixed(4),Ie=({foot:t,lean:o})=>`vec2(${ct(t[0])}, ${ct(t[2])}) + vec2(${ct(o[0])}, ${ct(o[1])}) * (p.y - ${ct(t[1])})`,ra=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 p) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${Ie(qt[1])} : ${Ie(qt[0])}); float r = length(d), up = p.y - (second > .5 ? ${ct(qt[1].ground)} : ${ct(qt[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${ct(xo)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${ct(Ue[0])}, p.y) * step(p.y, ${ct(Ue[1])}) * smoothstep(.081, .085, r);
  if (inLash > .5) {
    float lay = sin((turn * 44. + p.y * 58.) * 6.2831853), seen = 1. - smoothstep(.0022, .0060, px);
    return c * vec3(.965, .92, .84) * (1. + seen * (.20 * lay - .10));
  }

  float h = p.y + second * 3.7, sway = wRound(vec2(turn * 4., h * 1.3), 4.), t = turn + .012 * (sway - .5), dab = .66 * wRound(vec2(t * 15., h * 2.1), 15.) + .34 * wRound(vec2(t * 34., h * 4.6 + 9.), 34.), hair = mix(.5, wRound(vec2(t * 96., h * 9.), 96.), 1. - smoothstep(.0012, .0045, px));
  float t2 = t + .013; vec2 out_ = d / max(r, .001); float edge = .66 * wRound(vec2(t2 * 15., h * 2.1), 15.) + .34 * wRound(vec2(t2 * 34., h * 4.6 + 9.), 34.) - dab, faces = dot(out_, vec2(.866, .500));
  float soft = .012 + 8. * px, cleft = 1. - smoothstep(.375 - soft, .375 + soft, dab), pale = smoothstep(.54 - 2. * soft, .54 + 2. * soft, dab);
  vec3 k = c; float lum = dot(k, vec3(.3, .55, .15));
  k = mix(k * vec3(.80, .66, .52), vec3(lum) * vec3(.98, .90, .78), .22 + .34 * pale + .30 * (sway - .3)); k *= mix(.82, 1.17, pale) * (1. + .16 * (hair - .5)); k = mix(k, k * vec3(.46, .40, .46), .80 * cleft);
  k *= 1. + clamp(2.6 * edge * dot(vec2(-out_.y, out_.x), vec2(.866, .500)), -.20, .24); k *= mix(vec3(.76, .79, .92), vec3(1.12, 1.03, .90), smoothstep(-.45, .65, faces));
  k *= 1. - .42 * exp(-max(${ct(Lt[0])} - p.y, 0.) / .016) * step(p.y, ${ct((Lt[0]+Lt[1])/2)}) - .20 * exp(-max(p.y - ${ct(Lt[1])}, 0.) / .007) * step(${ct((Lt[0]+Lt[1])/2)}, p.y);
  k = mix(k, vec3(lum) * vec3(1.42, 1.22, .94), .62 * smoothstep(3.40, 3.56, p.y + .10 * (dab - .5)));

  float g1 = wRound(vec2(t * 26. + .8 * sway, h * 1.7 + 5.), 26.), g2 = wRound(vec2(t * 58., h * 2.9 + 21.), 58.), fine = 1. - smoothstep(.0016, .0052, px), wide = max(.0007, .55 * px);
  float s1 = abs(fract(g1 * 3.) - .5) * .0072, s2 = abs(g2 - .5) * .0100, ink = max(1. - smoothstep(wide * .5, wide * 1.7, s1), .75 * (1. - smoothstep(wide * .5, wide * 1.6, s2)));
  k *= 1. - .30 * fine * ink * (.45 + .55 * smoothstep(.25, .6, wRound(vec2(t * 9., h * 5.), 9.))); k *= 1. + .13 * fine * smoothstep(.62, .80, g2) * pale;

  float col = floor(round_ * 9.), row = floor(p.y / .83 + .5 * mod(col, 2.)); vec2 id = vec2(col + 11. * second, row);
  float some = wHash(id + 3.1), where = wHash(id + 7.7), len = .13 + .24 * wHash(id + 1.3), along = fract(p.y / .83 + .5 * mod(col, 2.)), taper = clamp(1. - abs(along - .5) / len, 0., 1.);
  float off = ((fract(round_ * 9.) - .28 - .44 * where) / 9. + .0040 * sin(p.y * 19. + 40. * some)) * 6.2831853 * .078, half_ = .0034 * sqrt(taper) * step(.42, some);
  float w = max(px * .7, .0004), split = (1. - smoothstep(half_ - w, half_ + w, abs(off))) * step(.0003, half_) * min(1., half_ / w), lip = (1. - smoothstep(0., .003 + w, abs(off - half_ - .002))) * step(.0003, half_);
  k *= 1. + .16 * lip; k *= 1. - .74 * split;

  float lee = smoothstep(-.1, .9, dot(d / max(r, .001), normalize(vec2(-.55, -.83)))), patch_ = .62 * wRound(vec2(turn * 7., h * 9.), 7.) + .22 * wRound(vec2(turn * 21., h * 26.), 21.);
  float damp = 1. - smoothstep(.10, .62, up + .20 * (sway - .5) + .10 * (patch_ - .4)); k *= mix(vec3(1.), vec3(.36, .36, .28), damp);
  k = mix(k, vec3(.060, .078, .018) * (.6 + 1.1 * patch_), .75 * damp * smoothstep(.34, .60, patch_ + .18 * lee));

  float top_ = smoothstep(.70, .90, abs(normalize(cross(dx, dy)).y)) * step(3.3, p.y);
  float ring = .5 + .5 * sin(r * 460. + 2. * sin(turn * 6.2831853 * 3.)), ray = smoothstep(.93, .99, cos(turn * 6.2831853 * 5. + 9. * r)) * smoothstep(.006, .03, r);
  k = mix(k, vec3(lum) * vec3(.74, .69, .60) * (1. + (.26 * ring - .13) * (1. - smoothstep(.0012, .003, px))) * (1. - .6 * ray), top_);
  return clamp(k, 0., 1.);
}
`;var de={value:null},re=1.25,ue=.307,vo=`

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
}`;function ia(t,o=1024){let a=Le(t,vo,o,"sod");return a.linked().then(()=>{de.value=a.paint().texture})}var go=t=>.8*Math.min(1,5/Math.max(t,.1)),C={x:42.45,z:-12.6},vt={x0:C.x-4.5,x1:C.x+9.5,z0:C.z-12,z1:C.z+12},ne=at.log.len/2,Q={f:.42,r:.32,w:.28},Bt={f:2.6,r:.15,w:.45},Dt=t=>`vec2(${t.f.toFixed(3)}, ${t.r.toFixed(3)})`,_o=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${C.x.toFixed(3)}, ${C.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-ne).toFixed(3)}), vec2(0.0, ${ne.toFixed(3)})) - ${(at.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Dt(st.creel)}), dKit = length(q - ${Dt(st.kit)});
  float dPath = stationSeg(q, vec2(${Q.f}, 0.0), vec2(${Bt.f}, ${Bt.r})) - ${Bt.w};
  vec2 rug = abs(q - ${Dt(ht)}) - vec2(${ht.halfF}, ${ht.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Q.f}, ${-Q.r}), vec2(${Q.f}, ${Q.r})) - ${Q.w},
              min(dRug,min(dCreel - ${(at.creel.w/2+.02).toFixed(3)}, dKit - ${(at.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,St=(t,o,a,e,m,l)=>{let f=m-a,d=l-e,p=Math.max(0,Math.min(1,((t-a)*f+(o-e)*d)/(f*f+d*d)));return Math.hypot(t-a-f*p,o-e-d*p)};function ma(t,o){let a=t-C.x,e=o-C.z,m=St(a,e,0,-ne,0,ne)-at.log.r-.04,l=Math.hypot(a-st.creel.f,e-st.creel.r),f=Math.hypot(a-st.kit.f,e-st.kit.r),d=Math.max(Math.abs(a-ht.f)-ht.halfF,Math.abs(e-ht.r)-ht.halfR),p=St(a,e,Q.f,-Q.r,Q.f,Q.r)-Q.w;return{things:Math.min(m,l-at.creel.w/2-.02,d-.08),feet:p,edge:Math.min(m-.75,St(a,e,Q.f,0,Bt.f,Bt.r)-Bt.w,l-.6,f-.8,d-.28,St(a,e,-2.55,.32,-.08,.58)-.24)}}function wo(t,o){let a=St(t,o,Q.f,-Q.r,Q.f,Q.r)-Q.w,e=St(t,o,-.21,.55,2.3,-.09)-.18,m=St(t,o,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(a,e,m)+.08)/.5)))}var yo="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",je="// STATION_ROOT_SCALE";function da({scene:t,light:o,water:a=.02}){let e=(i,b,y)=>new dt(C.x+i,b,C.z+y),m=[],f=Math.ceil((vt.x1-vt.x0)/.5),d=Math.ceil((vt.z1-vt.z0)/.5),p=Array.from({length:f*d},()=>[]),h=(i,b)=>[Math.floor((i-vt.x0)/.5),Math.floor((b-vt.z0)/.5)];function v(i){let b=i.geometry.attributes.position,y=i.geometry.index;if(!b)return;i.updateWorldMatrix(!0,!1);let k=[new dt,new dt,new dt],M=y?y.count:b.count;for(let N=0;N<M;N+=3){for(let R=0;R<3;R++)k[R].fromBufferAttribute(b,y?y.getX(N+R):N+R).applyMatrix4(i.matrixWorld);let S=Math.min(k[0].x,k[1].x,k[2].x),E=Math.max(k[0].x,k[1].x,k[2].x),z=Math.min(k[0].z,k[1].z,k[2].z),T=Math.max(k[0].z,k[1].z,k[2].z);if(E<vt.x0||S>vt.x1||T<vt.z0||z>vt.z1)continue;let H=m.length;m.push(k.map(R=>[R.x,R.y,R.z]));let[A,F]=h(S,z),[W,U]=h(E,T);for(let R=Math.max(0,A);R<=Math.min(f-1,W);R++)for(let Y=Math.max(0,F);Y<=Math.min(d-1,U);Y++)p[Y*f+R].push(H)}}function u(i,b,y=!1){let[k,M]=h(i,b);if(k<0||M<0||k>=f||M>=d)return y?a:null;let N=-1/0,S=1/0,E=a;for(let z of p[M*f+k]){let[T,H,A]=m[z],F=(H[2]-A[2])*(T[0]-A[0])+(A[0]-H[0])*(T[2]-A[2]);if(Math.abs(F)>1e-12){let W=((H[2]-A[2])*(i-A[0])+(A[0]-H[0])*(b-A[2]))/F,U=((A[2]-T[2])*(i-A[0])+(T[0]-A[0])*(b-A[2]))/F,R=1-W-U;W>=-1e-6&&U>=-1e-6&&R>=-1e-6&&(N=Math.max(N,W*T[1]+U*H[1]+R*A[1]))}if(y)for(let W of m[z]){let U=(W[0]-i)**2+(W[2]-b)**2;U<S&&(S=U,E=W[1])}}return N>-1/0?N:y?E:null}let n=(i,b)=>u(i,b,!0),g=(i,b=16777215)=>{let y=new It({map:i,color:b,side:be,fog:!0});return o(y),y},_=(i,b)=>{let y=[],k=[],M=[],N=[],S=new dt,E=new Ne;for(let A of b)A.updateMatrixWorld(!0),A.traverse(F=>{if(!F.isMesh)return;let{position:W,normal:U,color:R}=F.geometry.attributes,Y=y.length/3,lt=F.material.color;E.getNormalMatrix(F.matrixWorld);for(let V=0;V<W.count;V++)y.push(...S.fromBufferAttribute(W,V).applyMatrix4(F.matrixWorld)),k.push(...S.fromBufferAttribute(U,V).applyMatrix3(E).normalize()),M.push(lt.r*(R?R.getX(V):1),lt.g*(R?R.getY(V):1),lt.b*(R?R.getZ(V):1));for(let V of F.geometry.index.array)N.push(Y+V);F.geometry.dispose()});let z=new ae;z.setIndex(N),z.setAttribute("position",new $t(y,3)),z.setAttribute("normal",new $t(k,3)),z.setAttribute("color",new $t(M,3));let T=g(null);T.vertexColors=!0;let H=new se(z,T);return H.name=i,H},x=new Se;x.name="fishing_station";async function s(i=null){if(!m.length)return console.warn("station: no turf sampled round the seat"),null;let[{corkFloat:b,FLOAT_TOP:y,AT_REST:k},{picnic:M,picnicSteps:N},{createRodMesh:S,GUIDES:E,rodRadius:z},{logAndCreel:T,seatSteps:H},{TO_SUN:A,GLINT_GLSL:F},{finishGiving:W}]=await Promise.all([Tt(()=>import("./float-ZEGLDOOG.js"),"the float"),Tt(()=>import("./bank-ISQBZIOR.js"),"the picnic"),Tt(()=>import("./rod-mesh-VUBAHLKC.js"),"the rod"),Tt(()=>import("./log-and-creel-3GXHHGTR.js"),"the log"),Tt(()=>import("./glint-QP5YIFMM.js"),"the thread's glint"),Tt(()=>import("./steps-WHUPVZBT.js"),"the station's steps")]),U=i||(()=>{}),R=Ce((L,G)=>n(C.x+L,C.z+G),a);x.add(w.seat=T(C,R,o,i&&await W(H(R),i))),await U();let Y=S(w.finish);await U(),Y.draw((L,G)=>{let O=R.rod.at(L);return G.set(C.x+O.f,O.y,C.z+O.r)});let lt=[[.1,.03],...E.map(L=>[L,z(L)+.004])].map(([L,G])=>{let O=R.rod.at(L);return e(O.f,O.y-G,O.r)}),V=new He(new ae().setFromPoints([...lt,...R.line.pts.map(L=>e(L.f,L.y,L.r))]),new Ae({color:15920868,transparent:!0,opacity:.8,fog:!0})),wt=e(R.line.pts[0].f,R.line.pts[0].y,R.line.pts[0].r),mt=new dt;V.onBeforeRender=(L,G,O)=>{V.material.opacity=go(mt.setFromMatrixPosition(O.matrixWorld).distanceTo(wt))};{let L=V.geometry,G=L.attributes.position,O=G.count,Et=new Float32Array(O*3),bt=new Float32Array(O),ft=new dt,Mt=new dt;for(let pt=0;pt<O;pt++)ft.fromBufferAttribute(G,Math.max(0,pt-1)),Mt.fromBufferAttribute(G,Math.min(O-1,pt+1)),Et.set(Mt.sub(ft).normalize().toArray(),pt*3),pt&&(bt[pt]=bt[pt-1]+ft.fromBufferAttribute(G,pt-1).distanceTo(Mt.fromBufferAttribute(G,pt)));L.setAttribute("tang",new me(Et,3)),L.setAttribute("metres",new me(bt,1))}V.material.onBeforeCompile=L=>{L.uniforms.uToSun=A,L.vertexShader=`attribute vec3 tang; attribute float metres; varying vec3 vP, vT; varying float vD;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vP = (modelMatrix * vec4(position, 1.0)).xyz; vT = mat3(modelMatrix) * tang; vD = metres;`),L.fragmentShader=`uniform vec3 uToSun; varying vec3 vP, vT; varying float vD;
`+F+L.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
  { float g_ = threadGlint(vP, vT, vD, 0.0, uToSun); gl_FragColor = vec4(mix(gl_FragColor.rgb * .62, vec3(1.0, .985, .93), g_), mix(gl_FragColor.a * .85, 1.0, g_)); }`)},V.material.customProgramCacheKey=()=>"station-thread-glint";let ut=new se(b(20),new It({color:16777215})),Nt=R.line.pts[1];ut.scale.setScalar(k),ut.position.copy(e(Nt.f,Nt.y-y*k,Nt.r));let xt=Y.group.children[0];Y.group.remove(xt);let te=_("rod_fittings",[Y.group,ut]);await U();for(let L of[xt,te])L.castShadow=!0;xt.frustumCulled=!0,x.add(xt,te,V),w.resting=[xt,te,V];let ee=[],pe=[];for(let L of m){let G=L.map(O=>wo(O[0]-C.x,O[2]-C.z));if(!(Math.max(...G)<.01&&!L.some(O=>Math.abs(O[0]-C.x)<2.2&&Math.abs(O[2]-C.z)<2.1)))for(let O=0;O<3;O++)ee.push(L[O][0],L[O][1]+.012,L[O][2]),pe.push(G[O])}if(ee.length){let L=new ae;L.setAttribute("position",new $t(ee,3)),L.setAttribute("aWorn",new $t(pe,1)),L.computeVertexNormals();let G=new It({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});o(G);let O=G.onBeforeCompile,Et=G.customProgramCacheKey.bind(G);G.onBeforeCompile=(ft,Mt)=>{O.call(G,ft,Mt),ft.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+ft.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),Object.assign(ft.uniforms,{uStationHour:Vt}),ft.fragmentShader=`uniform float uStationHour; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+Kt+`float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+ft.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${C.x},${C.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= .12*tread;
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.092,.200,.082)*(.8+.4*wn), sunGone(uStationHour)); diffuseColor.a = mix(diffuseColor.a, mix(.74,.26,atDusk(uStationHour))*max(fringe,tread), sunGone(uStationHour));

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Dt(ht)}) - vec2(${ht.halfF},${ht.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Dt(st.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));

            float under_ = max(1.-smoothstep(.20,.47,timber+.10*(wn-.5)),1.-smoothstep(.25,.50,.10*(wn-.5)+length(q-${Dt(st.creel)})));
            diffuseColor.rgb = mix(mix(diffuseColor.rgb,vec3(.095,.185,.060),contact),vec3(.012,.046,.040),under_);
            diffuseColor.a = max(diffuseColor.a,.96*under_);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},G.customProgramCacheKey=()=>Et()+"|worn";let bt=new se(L,G);bt.renderOrder=1,x.add(bt)}return await U(),w.picnic=i?await W(N(C,n,R,o),i):M(C,n,R,o),await U(),x.add(w.picnic),t.add(x),w.picnic.updateWorldMatrix(!0,!1),w.layout=R,console.info(`station: seat ${R.seat.y.toFixed(2)} m (${(R.seat.y-n(C.x,C.z)).toFixed(2)} over the turf), log pitched ${(R.log.pitch*57.3).toFixed(1)} deg, net at ${(R.net.up*57.3).toFixed(0)} deg, rod ${(R.rod.pitch*57.3).toFixed(0)} deg, ${m.length} turf triangles`),R}function r(i,b=()=>null){let y=0,k=(M,N)=>{if(!M||M.userData.station)return;M.userData.station=!0;let S=M.onBeforeCompile,E=M.customProgramCacheKey.bind(M);M.onBeforeCompile=(z,T)=>{S.call(M,z,T);for(let[H,A]of N){if(!z.vertexShader.includes(H)){console.warn("station: meadow anchor missing in",M.name||M.type,H);continue}z.vertexShader=z.vertexShader.replace(H,H+A)}z.vertexShader=_o+z.vertexShader,N[0][0]===je&&z.fragmentShader?.includes("vEntryRest")&&(Object.assign(z.uniforms,{uStationHour:Vt}),z.fragmentShader=`uniform float uStationHour;
`+Kt+z.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${C.x}, ${C.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*(1.-sunGone(uStationHour))*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},M.customProgramCacheKey=()=>E()+"|station",M.needsUpdate=!0,y++};return i.traverse(M=>{if(!M.isMesh)return;let N=M.material?.name||"";if(/blade/i.test(N))for(let S of[M.material,b(M.material)])k(S,[[je,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[yo," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]])}),y}let w={finish:{material:i=>new It({...i,fog:!0}),light:o},sampleGround:v,build:s,clearMeadow:r,ground:n,turfAt:u,group:x,layout:null,resting:[],SEAT:C,footprint:{...C,rug:ht,creel:st.creel}};return w}var{sin:Ke,cos:xe,tan:ve,abs:ge,min:Xt,max:Xe}=Math,B=(t,o,a)=>new dt(t,o,a),zt=.3176,Zt=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([t,o])=>({y:-.1575,z:t,w:o,t:.0605,l:1.0776})),Ze=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((t,o)=>({...t,l:1.063-.004*o})),tt={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},rt={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},P={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},nt={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},bo=90,Mo=We;function ga(t=B(1,1,1),o=!1,a=()=>P.foot,e=null){let{piece:m,laid:l,iron:f,bolt:d,mesh:p}=Ge(t,o,bo),h=["","seat0","seat1","seat2","slat0","slat1","slat2","upright0","upright1","rail0","rail1","leg0","leg1","leg2","leg3","stretcher0","stretcher1"],v=(r,c,w,i,b,y,k)=>e?.[h[r]]?l(r,c,w,i,e[h[r]],b,y,k):m(r,c,w,i,b,y,k),u=B(1,0,0),n=B(0,xe(zt),-Ke(zt));Zt.forEach((r,c)=>v(1+c,B(-r.l+.004*c,r.y,r.z),B(r.l-.003*c,r.y,r.z),B(0,0,1),r.w,r.t,{r:.014,rows:26,dark:(w,i,b,y)=>{let k=y>.3?c<2:y<-.3?c>0:!1,M=(i+r.t)/(2*r.t);return(k?1-.72*Xt(1,M*1.8):1)*(i>0?.72:1)}})),Ze.forEach((r,c)=>v(4+c,B(-r.l,r.y,r.z),B(r.l,r.y,r.z),n,r.w,r.t,{r:.014,rows:c?26:46,dark:(w,i,b,y)=>y<-.3&&c<2?.62:y>.3&&c>0?.8:1}));for(let r of[-1,1]){let c=ve(zt),w=i=>B(r*tt.x,i,tt.z0-c*1.013*i);v(r>0?7:8,w(tt.y[0]),w(tt.y[1]),u,tt.w,tt.t,{rows:14,r:.013,dark:(i,b,y,k,M)=>((tt.y[0]+tt.y[1])/2+y*xe(zt)<-.1?.72:1)*(M<-.3||M>.3?1:.94)}),v(r>0?9:10,B(r*rt.x,rt.y,rt.z[0]),B(r*rt.x,rt.y,rt.z[1]),u,rt.w,rt.t,{rows:8,dark:()=>.62}),P.z.forEach(([i,b],y)=>{let k=E=>B(r*P.x,E,i+b*(P.from-E)),M=()=>{let E=P.foot;for(let z=0;z<4;z++)E=Xe(P.foot-.6,Xt(P.foot,a(r*P.x,i+b*(P.from-E))-.05));return E},N=M(),S=k(P.top).distanceTo(k(N))/2;v(11+y*2+(r>0?0:1),k(P.top),k(N),u,P.w,P.t,{rows:8,r:.013,dark:(E,z,T)=>.66+.34*Xt(1,(T+S)/.1)})}),v(r>0?15:16,B(r*nt.x,nt.y,nt.z[0]),B(r*nt.x,nt.y,nt.z[1]),u,nt.w,nt.t,{rows:7,r:.01,caps:[0,0],dark:(i,b,y)=>ge(y)>.3?.6+.34*Xt(1,Xe(0,(ge(y)-.342+.373*b)/.01)):.7+.3*Xt(1,(.2875-ge(y)-.055)/.05)})}let g=(r,c,w,i=0)=>{if(!e?.bolt)return d(r,c,w);f(r,c,w,e.bolt),i&&f(r.clone().addScaledVector(c,-i),c.clone().negate(),w+40,e.nut)},_=0,x=B(0,Ke(zt),xe(zt));for(let r of[-1,1]){for(let[c,w]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let i of w)g(B(r*(.872+.006*Mo(_)),Zt[c].y+Zt[c].t-4e-4,Zt[c].z+i),B(0,1,0),_++,2*Zt[c].t+2*rt.t-8e-4);Ze.forEach((c,w)=>{for(let i of w<2?[-.055,.055]:[0]){let b=B(r*tt.x,c.y,c.z).addScaledVector(n,i).addScaledVector(x,c.t-4e-4),y=B(r*tt.x,b.y,tt.z0-ve(zt)*1.013*b.y);g(b,x,_++,tt.t-y.sub(b).dot(x))}});for(let c of[-.288])for(let[w,i]of P.z)g(B(r*(P.x+P.w-4e-4),c,w+i*(P.from-c)),B(r,0,0),_++,P.x+P.w-rt.x+rt.w-8e-4);if(e)g(B(r*(tt.x+tt.w-4e-4),rt.y,tt.z0-ve(zt)*1.013*rt.y),B(r,0,0),_++,tt.x+tt.w-rt.x+rt.w-8e-4);else for(let c of[-.119,.426])g(B(r*(P.x+P.w-4e-4),nt.y,c),B(r,0,0),_++)}e?.peg&&To(e,l);let s=p();return s.computeBoundingSphere(),s.boundingBox=new Ee(B(-1.081,-.841,-.567),B(1.08,.839,.564)).applyMatrix4(new Te().makeScale(1/t.x,1/t.y,1/t.z)),s}var ko=17,zo=21,X={at:[26.8,-2.3],along:[.789,.615],front:[-.615,.789],feet:[[-.8925,-.208],[.8925,-.208],[-.8925,.514],[.8925,.514]],scuff:{z:.92,along:.62,front:.24}},No=.45,Eo=.66;var gt=t=>t.toFixed(4),Ye=`
float benchWear(vec2 p){
  vec2 d=p-vec2(${X.at.map(gt)}); vec2 q=vec2(dot(d,vec2(${X.along.map(gt)})),dot(d,vec2(${X.front.map(gt)})));
  float w=0.;${X.feet.map(([t,o])=>` w=max(w,${gt(No)}*(1.-smoothstep(.05,.13,length(q-vec2(${gt(t)},${gt(o)})))));`).join("")}
  return max(w,${gt(Eo)}*(1.-smoothstep(.35,1.,length(vec2(q.x/${gt(X.scuff.along)},(q.y-${gt(X.scuff.z)})/${gt(X.scuff.front)})))));
}
`;function To(t,o){let a=0,e=(nt.z[0]+nt.z[1])/2,m=t.stretcher0.marks.tenon;for(let l of[-1,1])P.z.forEach(([f,d],p)=>{let h=B(l*P.x,nt.y,f+d*(P.from-nt.y)),v=B(0,-1,d).normalize(),u=B(0,0,p?1:-1),n=t.peg.hl;o(ko+a,h.clone().add(B(-n,0,0)),h.clone().add(B(n,0,0)),B(0,1,0),t.peg,.0112,.0112,{dark:(r,c)=>Math.hypot(r,c)>.0088?.55:.94});let g=B(l*nt.x,nt.y,e+m[p]),_=t.wedge.hl,x=B(1,0,0).cross(v).normalize(),s=g.clone().addScaledVector(x.dot(u)>0?x:x.negate(),.0015-.0075);o(zo+a,s.clone().addScaledVector(v,-_),s.clone().addScaledVector(v,_),B(1,0,0),t.wedge,.0021,.0075,{dark:()=>.8}),a++})}var _a=Pe+`

float bnCut(float at,float v){ float w=max(fwidth(v)*.75,.006); return smoothstep(at-w,at+w,v); }
vec3 benchOak(vec4 o,vec4 h,vec3 n,float sun){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz));
  if(id>89.5){

    float rust=smoothstep(.42,.70,bnNoise(vec2(cos(o.z),sin(o.z))*o.y*160.+id*7.)),rim=smoothstep(.0165,.0195,o.y),rr=clamp(o.y/.0185,0.,1.);
    float lit=smoothstep(-.15,.95,dot(normalize(n),normalize(vec3(.45,.80,.35))));
    vec3 c=mix(vec3(.170,.162,.152),vec3(.185,.118,.080),.55*rust); c*=.46+.95*lit;

    vec2 ra=vec2(cos(o.z),sin(o.z))*o.y; float bloom=smoothstep(.52,.70,.6*bnNoise(ra*95.+id*3.)+.4*bnNoise(ra*310.+id)+.20*smoothstep(.60,1.,rr)-.10);
    c=mix(c,vec3(.180,.112,.074)*(.62+.70*lit),bloom*.80);

    float pit=smoothstep(.66,.80,bnNoise(ra*900.+id*5.))*(1.-smoothstep(.0012,.0030,px)); c*=1.-.45*pit;
    return mix(c,vec3(.040,.026,.016),.55*rim);
  }
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),arris=max(h.x-abs(o.y),h.y-abs(o.z)); arris=min(arris,max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));



  float slat_=step(3.5,id)*step(id,6.5);
  vec2 heart=mix(h.xy*vec2((own.x-.5)*2.2,own.y>.5?1.3+own.x:-1.3-own.x),h.xy*vec2((own.x-.5)*1.2,-2.5-.6*own.x),slat_),q=o.yz-heart-.014*vec2(bnNoise(vec2(o.x*1.9+id,1.))-.5,bnNoise(vec2(o.x*1.6,id+4.))-.5);
  float r=length(q),space=(.0125+.0050*own.y)*(1.-.52*slat_),turn=r/space+1.1*bnNoise(vec2(r*55.,id*3.))+.5*bnNoise(vec2(o.x*2.3,r*30.+id)),ring=pow(.5+.5*sin(6.2832*turn),2.2)*(1.-smoothstep(.30,.95,fwidth(turn)));


  float twd=max(fwidth(turn),1e-4),tfr=fract(turn+.5*bnNoise(vec2(o.x*1.3,id*2.))),band=(1.-smoothstep(.27-.7*twd,.27+.7*twd,tfr))*smoothstep(-.7*twd,.7*twd,tfr-.01)*(1.-smoothstep(.22,.60,twd));
  float s=o.y+o.z*1.37+id*.37,coarse=smoothstep(.20,.80,bnNoise(vec2(o.x*2.6+id*5.,s*33.))),fibre=bnNoise(vec2(o.x*8.5,s*135.)),broad=bnNoise(vec2(o.x*1.1+id*2.,s*13.)); coarse=mix(coarse,.5,end); fibre=mix(fibre,bnNoise(o.yz*340.+id),end); broad=mix(broad,.6,end);


  float pull=.60*bnNoise(vec2(o.x*.75+id*5.,s*44.))+.40*bnNoise(vec2(o.x*1.9+id*2.,s*104.)),close=1.-smoothstep(.0028,.0095,length(fwidth(o.yz))),grain=.5+.5*sin(6.2832*turn);
  float laid=mix(mix(mix(.62,1.,bnCut(.43,pull)),1.42,bnCut(.58,pull)),1.08,.50*slat_);
  laid=mix(laid,1.06,.34*close*step(id,6.5)*(1.-slat_));
  laid=mix(laid,1.04,.62*step(id,6.5));
  float cutEnd=mix(mix(.74,1.04,bnCut(.34,grain)),1.26,bnCut(.80,grain)*bnCut(.45,bnNoise(o.yz*38.+id))); laid=mix(laid,cutEnd,end);
  vec3 c=mix(vec3(.098,.0600,.0325),vec3(.152,.0920,.0400),sun),drawn=c*laid*.88*mix(vec3(.96,.98,1.08),vec3(1.05,1.,.92),bnCut(.43,pull));
  c*=.66+.36*coarse+.34*mix(broad,.5,.75*step(id,6.5));
  c=mix(c,c*vec3(1.16,.96,.78),smoothstep(.45,.85,bnNoise(vec2(o.x*.9+id*3.,s*7.))));
  c=mix(c,drawn,close);

  float lane=s*31.+.45*bnNoise(vec2(o.x*3.1,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),at=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.34*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-at));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/31.,w=.0017*gone; c*=1.-.80*step(.66,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.12; float a=atan(q.y,q.x); for(int k=0;k<5;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=.0014*smoothstep(.0,.05,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.70*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.35,bnNoise(vec2(r*17.,f*9.+id))); } e*=.80+.34*bnNoise(o.yz*210.+id); c=mix(c,mix(e,drawn*min(vec3(1.),e/max(c*1.12,vec3(.0001))),close*.75),end); }

  float open=smoothstep(.30,.85,n.y),silver=mix(smoothstep(.40,.76,fibre*.5+coarse*.5),.85*bnCut(.52,.6*pull+.4*bnNoise(vec2(o.x*1.7+id,s*49.))),close)*(.26+.50*open)*(1.-.60*close);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.42,1.34,1.22),silver*.62);


  float sky_=smoothstep(.55,.92,n.y)*(1.-end),gr=dot(c,vec3(.3,.6,.1)),ends_=smoothstep(.35,.90,abs(o.x)/max(h.z,.01));
  float bd_=step(id,6.5); vec3 grey=vec3(.372,.352,.318)*(.80+(.26-.12*slat_-.13*bd_*(1.-slat_))*coarse+.06*slat_+.065*bd_*(1.-slat_)+.22*(fibre-.5)+(.10-.06*bd_)*(broad-.5))*(1.-.30*ring)*mix(vec3(1.),vec3(.80,.66,.52),1.-bnCut(.40,pull));
  c=mix(c,grey,sky_*(.58+.20*mix(smoothstep(.35,.65,broad),.5,.75*bd_)+.14*ends_));
  c=mix(c,grey*.92,(1.-sky_)*(1.-end)*smoothstep(-.35,.15,n.y)*(.40+.18*sun)*(.75+.5*smoothstep(.35,.65,broad)));

  if(n.y>.5&&ends_>.01&&!(id<3.5&&abs(o.y)/h.x>.55&&(id<2.5||o.y<0.)&&n.y<.9)){      /* (none on a face down into a joint) */ vec2 lp=vec2(o.x/.046,(o.y+id*.37)/.030); vec2 lc=floor(lp); float lh=bnHash(lc+id*1.3),la=atan(fract(lp.y)-.5,fract(lp.x)-.5);
    vec2 ld=(fract(lp)-.5-(vec2(bnHash(lc+7.1),bnHash(lc+3.3))-.5)*.30)*vec2(.046,.030); float rr=.0060+.0075*bnHash(lc+11.),lobe=rr*(1.+.07*sin(la*5.+lh*20.)+.05*sin(la*11.+lh*7.)+.10*(bnNoise(ld*700.+lc)-.5)),dl=length(ld);
    float cr=step(1.-.50*smoothstep(.78,.97,abs(o.x)/max(h.z,.01)),lh)*(1.-smoothstep(lobe-.0006-px*.6,lobe+px*.6,dl))*(1.-end);
    vec3 lic=mix(vec3(.380,.410,.330),vec3(.480,.505,.420),smoothstep(lobe*.45,lobe,dl))*(.92+.16*bnNoise(ld*1400.)); lic*=1.-.55*step(.82,bnHash(floor(ld*900.)+lc))*(1.-smoothstep(0.,lobe*.6,dl));
    float far_=1.-smoothstep(.0012,.0040,px); c=mix(c,lic,cr*.78*far_); c=mix(c,mix(c,vec3(.44,.46,.40),.22),sky_*ends_*(1.-far_)*.6); }
  float rub=1.-smoothstep(.0035,.0130+.011*bnNoise(vec2(o.x*13.,s*9.+id)),arris),bare=.30+.70*smoothstep(.20,.80,bnNoise(vec2(o.x*4.5+id*9.,s*4.))+.10*(coarse-.5));

  rub*=.25+.75*smoothstep(.80,.98,h.w);

  float gapSide=id<2.5?1.:id<3.5?step(o.y,0.):0.,gapF=gapSide*smoothstep(.50,.62,abs(o.y)/h.x)*(1.-smoothstep(.78,.94,n.y));      /* (over the rounded edge as well: its honey had been the pale line) */
  rub*=1.-gapF;
  c=mix(c,vec3(.318,.222,.108)*(.72+.40*coarse+.24*(fibre-.5)),rub*bare*mix(.84,.84*bnCut(.42,rub*bare+.25*(pull-.5)),close));
  c=mix(c,c*vec3(.90,.86,.82)*mix(.92,.60,smoothstep(.70,.05,n.y)),gapF);



  if(id<3.5&&n.y>.5){ float dl=abs(o.x)-.872,du=id>2.5?min(abs(o.y+.048),abs(o.y-.046)):abs(o.y),r=length(vec2(dl*.42,du))+.006*(bnNoise(o.xy*60.)-.5),spread=.040+.012*bnNoise(vec2(o.x*7.,id));
    float stain=1.-smoothstep(spread*.55,spread,r),edge=stain*smoothstep(spread*.35,spread*.85,r); c=mix(c,c*vec3(.52,.50,.53),.58*stain); c=mix(c,vec3(.250,.128,.060),.62*edge); float bleed=(1.-smoothstep(.012,.028,length(vec2(dl*.55,du))))*smoothstep(.0105,.0135,length(vec2(dl,du))); c=mix(c,vec3(.200,.098,.042),.55*bleed); }

  c=mix(c,c*vec3(.66,.60,.54),.75*end);
  float worn_=0.;
  if(id<3.5){ float place=(1.-smoothstep(.60,.96,abs(o.x)))*(.64+.36*exp(-pow((abs(o.x)-.46)/.22,2.))),board=id>2.5?1.:id>1.5?.78:.46,front=id>2.5?.62+.38*smoothstep(-h.x,h.x*.8,o.y):1.;
    float sat=place*board*front*smoothstep(.55,.90,n.y); worn_=smoothstep(.08,.70,sat);

    float g_=dot(c,vec3(.3,.6,.1)); c=mix(c,mix(c,vec3(g_)*vec3(1.56,1.44,1.24)+vec3(.044,.034,.018),.55),worn_); }


  if(end<.99){ float fr=fract(turn),fw=max(fwidth(turn),1e-4),dm=min(fr,1.-fr)*px/fw*(1.+.5*(bnNoise(vec2(o.x*5.,turn))-.5)),      /* (how far from the ring's edge in metres: a line a millimetre wide however shallow the face cuts the ring; measured in rings, a flat-sawn top had drawn it a finger wide and soft) */
      seatB=step(id,3.5),lw=.00045+.00030*slat_+.00040*seatB,late=1.-smoothstep(lw,lw+px*.9,dm),keep=(1.-smoothstep(.22,.50,fw))*mix(1.,smoothstep(6.,22.,fw/max(px,1e-6)),slat_);      /* (and on a slat none where its face runs along a ring, the rings spread wide: there a line had drawn the ring's outline, an eye) */
    c*=1.-(.50+.12*slat_+.10*seatB)*late*keep*(1.-end)*(1.-.45*worn_);

    float side2=sign(fr-.5)*sign(dot(n,normalize(vec3(.45,.80,.35)))+.2),lip=(1.-smoothstep(.0012,.0012+px*1.2,dm))*(1.-late);
    c*=1.+.16*side2*lip*keep*(1.-end)*(1.-.55*worn_); }


  if(id<6.5){ float fb=1.-smoothstep(.22,.60,twd); c*=1.-(.30+.10*slat_)*(band-.27*fb)*(1.-end)*(1.-.45*worn_); }


  if(id<6.5&&end<.5&&((id<3.5&&n.y>.6)||(slat_>.5&&o.z>h.y-.003))){ float ln=o.y/.0085+id*.71,lc3=floor(ln),hk=bnHash(vec2(lc3,id*1.3+.2)),cx=(bnHash(vec2(lc3+5.,id))*2.-1.)*h.z*.80,hl=.075+.225*bnHash(vec2(lc3+9.,id+1.)),
      tt=(o.x-cx)/hl,wd=.0014*pow(max(0.,1.-tt*tt),.6)*step(.70,hk),ctr=(lc3+.5+.30*(bnNoise(vec2(o.x*5.5,lc3+id*3.))-.5))*.0085,dd=abs(o.y+id*.71*.0085-ctr);
    c=mix(c,vec3(.060,.048,.038),.86*(1.-smoothstep(wd,wd+px*.8+.0001,dd))*step(.00004,wd)*(1.-.5*worn_)); }

  if(id<6.5){ float toEnd=h.z-abs(o.x),lane2=(o.y+o.z*.6)*38.+id*3.1,cl=floor(lane2),side_=step(0.,o.x),hh=bnHash(vec2(cl,id+side_*7.)),len=.025+.10*bnHash(vec2(cl+3.,id+side_)),
      wob=(fract(lane2)-.5-.22*(bnNoise(vec2(o.x*9.,cl))-.5))/38.,open_=.0017*(1.-smoothstep(0.,len*1.5,toEnd))*step(.42,hh),aa=px*.7+.0002;      /* (V1090: wider and longer, more of them: at a metre they had not read) */
    c*=1.-.80*(1.-smoothstep(open_,open_+aa,abs(wob)))*step(.00005,open_)*(1.-end);

    vec2 qa=o.yz-heart; float ang=atan(qa.y,qa.x)/6.2832*7.+id*1.7+side_*3.3,ca=floor(ang),hc=bnHash(vec2(ca,id+side_*5.)),ad=abs(fract(ang)-.5-.25*(bnNoise(vec2(length(qa)*60.,ca))-.5))*length(qa)*6.2832/7.;
    float rimw=smoothstep(.35,1.,length(qa)/max(length(heart)+max(h.x,h.y),.01)),wc=.0009*rimw*step(.45,hc);
    c*=1.-.78*end*(1.-smoothstep(wc,wc+px*.8+.0002,ad))*step(.00005,wc); }

  float open2=smoothstep(.80,.98,h.w),edge2=1.-smoothstep(.0015,.0095,arris);
  c=mix(c,c*1.26+vec3(.018,.016,.012),edge2*open2*(.35+.35*smoothstep(.3,.7,bnNoise(vec2(o.x*4.1+id,s*3.))))*(1.-.6*end)*smoothstep(-.3,.3,n.y+.4));

  c=mix(c,c*vec3(.56,.52,.48),(1.-smoothstep(.0020,.0110,arris))*(1.-open2)*(1.-end));

  if(id>3.5&&id<6.5&&o.z>h.y-.003){ float dl=abs(o.x)-.8797,yb=id<5.5?(abs(o.y-.055)<abs(o.y+.055)?.055:-.055):0.,dy=o.y-yb,r=length(vec2(dl,dy))+.004*(bnNoise(o.xy*70.)-.5);
    float spread=.024+.006*bnNoise(vec2(o.x*7.,id)),halo=(1.-smoothstep(spread*.55,spread,r))*smoothstep(.0150,.0185,r); c=mix(c,c*vec3(.62,.56,.52),.45*halo);
    float run=-dy-.016,wide=.0045*(1.-smoothstep(0.,.10,run))+.0008,wander_=dl-.0025*(bnNoise(vec2(o.y*30.,id))-.5),streak=step(0.,run)*(1.-smoothstep(wide*.5,wide,abs(wander_)))*(1.-smoothstep(.02,.11,run));
    c=mix(c,c*vec3(.70,.55,.44),.55*streak); }


  if(id>10.5&&id<14.5){ float up=h.z-o.x+.022*(bnNoise(vec2(o.y*40.+o.z*40.,id))-.5),damp=1.-smoothstep(.13,.30,up),tide=damp*smoothstep(.20,.29,up);
    c=mix(c,c*vec3(.50,.50,.42)+vec3(.006,.010,.002),.85*damp); c*=1.-.18*tide; c*=1.-.30*(1.-smoothstep(.04,.16,up)); }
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
  float joint=(id<2.5?1.:id<3.5?step(o.y,0.):0.)*smoothstep(.50,.62,abs(o.y)/h.x);
  return (1.-joint)*max(1.-smoothstep(w*.45,w,top),.85*(1.-smoothstep(v*.45,v,side)))*mix(broken*(1.-smoothstep(.006,.019,min(max(h.x-abs(o.y),h.y-abs(o.z)),max(h.z-abs(o.x),min(h.x-abs(o.y),h.y-abs(o.z)))))),.68,far);
}
`;var So=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],Ao=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),ce=new Set(So.filter(t=>!Ao.has(t))),Je=[...ce].map(t=>{let o="LOOK_"+t.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var D=.05,$=800,K=720,et=-12,ot=-20,{smoothstep:j}=ze,eo=.34;function Ot(t,o){return(o===2?.1:.16)*Math.sin(.38*t+o*2.1)+.05*Math.sin(t*1.05+.7)}function Qe(t,o){return o===1?.34+.07*Math.sin(t*.5+1):o===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var Z=1.75,Ht=t=>(t-et)/D-.5,Ft=t=>(t-ot)/D-.5;function Ho(t,o,a,e,m){let{a:l,b:f,u:d,v:p,len:h,s0:v}=t,u=l+h*d,n=f+h*p,g=Math.max(0,Math.floor(Ht(Math.min(l,u)-Z))),_=Math.min($-1,Math.ceil(Ht(Math.max(l,u)+Z))),x=Math.max(0,Math.floor(Ft(Math.min(f,n)-Z))),s=Math.min(K-1,Math.ceil(Ft(Math.max(f,n)+Z)));for(let r=x;r<=s;r++){let c=ot+(r+.5)*D-f;for(let w=g,i=r*$+g;w<=_;w++,i++){let b=et+(w+.5)*D-l,y=Math.max(0,Math.min(h,b*d+c*p)),k=b-y*d,M=c-y*p,N=k*k+M*M;N>=o[i]||(o[i]===Z*Z&&m.push(i),o[i]=N,a[i]=c*d-b*p<0?-1:1,e[i]=v+y)}}}function to(t,o,a,e,m){let l=Math.max(a,Math.min(e,t[o]));t[o]=Math.round(t[o]+(l-t[o])*m)}function Fo(t,o,a,e,m,l,f){let d=a-Ot(e,m),p=e*10,h=Math.min(f[0].length-1,Math.floor(p)),v=Math.min(f[0].length-1,h+1),u=f[d<0?0:1],n=u[h]+(u[v]-u[h])*(p-h)-Math.abs(d)+.038+.045*Math.sin(2.3*e+(d<0?1.7:4.1)+m)+.03*Math.sin(3.9*e+(d<0?0:2.6)),g=j(e,0,.5)*(1-j(e,l-2.4,l-.8))*(1-j(Math.abs(a),1.35,1.7));if(g<=0)return;let _=j(n,-.18,.33),x=j(n,.12,.5),s=255*.66*_,r=255*.84*Math.sqrt(_);to(t,2*o,s*(1-.22*x),s+255*.34*x,g),to(t,2*o+1,r*(1-.1*x),r+255*(.16*x+.24*j(n,-.6,-.1)*(1-_)),g)}function Ro(t,o,a,e){let m=Math.ceil(a*10)+1,l=[new Float32Array(m),new Float32Array(m)],f=24,d=1.2/f;for(let p=0,h=0;p<m;p++){let v=Math.min(a-1e-4,p*.1);for(;h<o.length-1&&v>=o[h].s0+o[h].len;)h++;let u=o[h],n=v-u.s0,g=Ot(v,e);for(let _=0;_<2;_++)for(let x=0;x<f;x++){let s=g+(_?1:-1)*(x+.5)*d,r=2*(Math.round(Ft(u.b+n*u.v+s*u.u))*$+Math.round(Ht(u.a+n*u.u-s*u.v)));.69*t[r]+.31*t[r+1]>255*eo&&(l[_][p]+=d)}}return l.map(p=>p.map((h,v)=>{let u=0,n=0;for(let g=-24;g<=24;g++){let _=Math.exp(-g*g/160);u+=_*p[Math.max(0,Math.min(m-1,v+g))],n+=_}return u/n}))}function $o(t,o){let a=new Float32Array($*K).fill(Z*Z),e=new Float32Array($*K),m=new Float32Array($*K);for(let l of[0,2]){let f=0,d=o[l],p=[],h=d.slice(1).map(([u,n],g)=>{let[_,x]=d[g],s=Math.hypot(u-_,n-x),r=f;return f+=s,{a:_,b:x,u:(u-_)/s,v:(n-x)/s,len:s,s0:r}}),v=Ro(t,h,f,l);for(let u of h)Ho(u,a,e,m,p);for(let u of p){let n=Math.sqrt(a[u]);a[u]=Z*Z,(n<1.1||t[2*u+1])&&Fo(t,u,e[u]*n,m[u],l,f,v)}}}function oo(t){let o=367,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,e=new Float32Array($*K*2);function m(n,g,_,x,s){let r=(n-et)/D-.5,c=(g-ot)/D-.5;for(let w=Math.max(0,Math.ceil(c-11));w<=Math.min(K-1,c+11);w++)for(let i=Math.max(0,Math.ceil(r-11));i<=Math.min($-1,r+11);i++){let b=(i-r)*D,y=(w-c)*D,k=b*_+y*x,M=y*_-b*x,N=1-k*k*20-M*M*64,S=1-k*k*3.45-M*M*5.4,E=2*(w*$+i);N>0&&(e[E]+=s*N*N),S>0&&(e[E+1]+=s*S*S)}}for(let[n,g]of t.entries()){let _=0,x=g.slice(1).map(([c,w],i)=>{let[b,y]=g[i],k=c-b,M=w-y,N=Math.hypot(k,M);return _+=N,{x:b,z:y,u:k/N,v:M/N,start:_-N,end:_}}),s=[132,48,138][n],r=[4.3,3.1,1.35][n];for(let c=0;c<s;c++){let w=c%9===0,i=(a()+a()+a()-1.5)*.78+(w?(c%2?1:-1)*1.13:0),b=6.283*a(),y=.51+.21*a(),k=c%2?1:-1,M=0,N=_-a()**2*r;for(let S=a()*y;S<N;S+=y+.11*(a()-.5)){for(;S>x[M].end;)M++;let E=x[M],z=S-E.start,T=n===1?0:1-j(S,.15,2.2),H=Qe(S,n)+.3*T,A=i+.19*Math.sin(b+S*1.12)+.13*(a()-.5),F=Ot(S,n)+H*A+k*(.068+.042*a()),W=E.x+z*E.u-F*E.v,U=E.z+z*E.v+F*E.u;m(W,U,E.u,E.v,(w?.72:1)*(1-j(S,N-.85,N))),k=-k}}if(n===0){for(let[c,w,i]of[[3.2,1.6,1],[7.9,2.1,-1],[12.6,1.4,1],[17.5,1.9,-1],[22.8,1.5,1]])if(!(c+w>_-1))for(let b=0;b<16;b++){let y=0,k=b%2?1:-1,M=.1*(a()-.5);for(let N=c+.3*a();N<c+w;N+=.55+.1*a()){for(;N>x[y].end;)y++;let S=x[y],E=N-S.start,z=Math.sin(Math.PI*(N-c)/w),T=Ot(N,n)+i*(.5*Qe(N,n)+.12+.42*z+M)+k*.07;m(S.x+E*S.u-T*S.v,S.z+E*S.v+T*S.u,S.u,S.v,.34*z),k=-k}}}}let l=new Uint8Array(e.length);for(let n=0;n<e.length;n+=2)e[n+1]&&(l[n]=Math.round(255*(1-Math.exp(-.154*e[n]))),l[n+1]=Math.round(255*(1-Math.exp(-.027*e[n+1]))));$o(l,t);for(let n=Math.floor((11-ot)/D);n<K;n++){let g=ot+(n+.5)*D;for(let _=Math.floor((9-et)/D);_<(12-et)/D;_++){let x=et+(_+.5)*D,s=Oe(x,g);if(!s)continue;let r=2*(n*$+_);l[r]=Math.max(l[r],Math.round(255*.73*s)),l[r+1]=Math.max(l[r+1],Math.round(255*.84*Math.sqrt(s)))}}{let n=t[1],g=0,_=0;for(let x=1;x<n.length;x++)g+=Math.hypot(n[x][0]-n[x-1][0],n[x][1]-n[x-1][1]);for(let x=1;x<n.length;x++){let[s,r]=n[x-1],c=Math.hypot(n[x][0]-s,n[x][1]-r),w=(n[x][0]-s)/c,i=(n[x][1]-r)/c,b=(k,M,N)=>Math.max(0,Math.floor((Math.min(k,k+N*c)-1-M)/D)),y=(k,M,N,S)=>Math.min(S-1,Math.ceil((Math.max(k,k+N*c)+1-M)/D));for(let k=b(r,ot,i);k<=y(r,ot,i,K);k++)for(let M=b(s,et,w);M<=y(s,et,w,$);M++){let N=et+(M+.5)*D-s,S=ot+(k+.5)*D-r,E=Math.max(0,Math.min(c,N*w+S*i)),z=S*w-N*i,T=N*w+S*i-E,H=_+E,A=Math.hypot(z-Ot(H,1),T),F=(1-j(A,.04,.27+.05*Math.sin(H*.9+1)+.03*Math.sin(H*2.7)))*(1-j(H,g-2.5,g-1.9));if(F<=0)continue;let W=2*(k*$+M);l[W]=Math.max(l[W],Math.round(255*.66*F)),l[W+1]=Math.max(l[W+1],Math.round(255*.84*Math.sqrt(F)))}_+=c}}ao(t,(n,g)=>{l[2*n]=Math.max(l[2*n],Math.round(255*.66*g)),l[2*n+1]=Math.max(l[2*n+1],Math.round(255*.84*Math.sqrt(g)))}),e=null;let f=Lo(l,t),d=new jt(f,$,K,Ut);d.minFilter=d.magFilter=Pt,d.needsUpdate=!0;let p=new kt(et,ot,D*$,D*K);function h(n,g,_=0){let x=(n-et)/D-.5,s=(g-ot)/D-.5,r=Math.floor(x),c=Math.floor(s);if(r<0||c<0||r>=$-1||c>=K-1)return 0;let w=(c*$+r)*2+_,i=w+2*$;return((l[w]*(1-x+r)+l[w+2]*(x-r))*(1-s+c)+(l[i]*(1-x+r)+l[i+2]*(x-r))*(s-c))/255}function v(n,g){let _=Math.max(0,Math.min($-1.001,(n-et)/D-.5)),x=Math.max(0,Math.min(K-1.001,(g-ot)/D-.5)),s=Math.floor(_),r=Math.floor(x),c=4*(r*$+s)+2,w=c+4*$,i=_-s,b=x-r;return(((f[c]*(1-i)+f[c+4]*i)*(1-b)+(f[w]*(1-i)+f[w+4]*i)*b)/255-.5)*2*Yt}function u(n){for(let g=1;g<K-2;g++)for(let _=1,x=4*(g*$+1)+2;_<$-2;_++,x+=4){let s=f[x]-127.5,r=f[x+4]-127.5,c=f[x+4*$]-127.5;if(s<0==r<0&&s<0==c<0)continue;let w=s<0!=r<0,i=w?s/(s-r):s/(s-c),b=et+(_+.5+(w?i:0))*D,y=ot+(g+.5+(w?0:i))*D,k=v(b+.05,y)-v(b-.05,y),M=v(b,y+.05)-v(b,y-.05),N=Math.hypot(k,M);N>.02&&n(b,y,k/N,M/N)}}return{texture:d,frame:p,sample:h,edge:v,rims:u}}var Yt=.36,ie=(t,o)=>{let a=Math.imul(t,374761393)+Math.imul(o,668265263)|0;return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296};function At(t,o){let a=Math.floor(t),e=Math.floor(o),m=j(t-a,0,1),l=j(o-e,0,1),f=(d,p,h)=>d+(p-d)*h;return f(f(ie(a,e),ie(a+1,e),m),f(ie(a,e+1),ie(a+1,e+1),m),l)}function Lo(t,o){let a=$*K,e=new Uint8Array(a),m=s=>.69*t[2*s]+.31*t[2*s+1]-255*eo;for(let s=0;s<a;s++)e[s]=m(s)>0?1:0;let l=new Uint8Array(a);for(let s=0;s<a;s++){if(!t[2*s+1]||l[s])continue;let r=e[s],c=[s];l[s]=1;let w=!1;for(let i=0;i<c.length;i++)for(let b of[-1,1,-$,$]){let y=c[i]+b;if(!(y<0||y>=a)){if(!t[2*y+1]){w=!0;continue}!l[y]&&e[y]===r&&(l[y]=1,c.push(y))}}if(c.length<(r?160:60)&&(r||!w))for(let i of c)e[i]=2+(r?0:1)}let f=Math.fround(Yt+.3),d=Math.fround((f/D)**2),p=new Float32Array(a).fill(d),h=Math.ceil(f/D),v=s=>e[s]===1||e[s]===3,u=[];for(let s=2;s<K-2;s++)for(let r=2,c=s*$+2;r<$-2;r++,c++)if(!(!t[2*c+1]&&!t[2*c+3]&&!t[2*(c+$)+1]))for(let w of[1,$]){if(v(c)===v(c+w))continue;let i=Math.abs(m(c)),b=Math.abs(m(c+w)),y=e[c]<2&&e[c+w]<2?i/Math.max(i+b,1e-6):.5,k=r+(w===1?y:0),M=s+(w===1?0:y);for(let N=Math.max(2,Math.ceil(M-h));N<=Math.min(K-3,M+h);N++){let S=(N-M)*(N-M),E=Math.sqrt(Math.max(0,h*h-S));for(let z=Math.max(2,Math.ceil(k-E)),T=N*$+z;z<=Math.min($-3,k+E);z++,T++){let H=(z-k)*(z-k)+S;H<p[T]&&(p[T]===d&&u.push(T),p[T]=H)}}}for(let s=0;s<a;s++){let r=p[s]===d?f:Math.sqrt(p[s])*D;p[s]=v(s)?r:-r}let{ways:n,bench:g}=Bo(o),_=p.slice();for(let s=0;s<2;s++)for(let[r,c,w]of[[p,_,1],[_,p,$]])for(let i of u)c[i]=.375*r[i]+.25*(r[i-w]+r[i+w])+.0625*(r[i-2*w]+r[i+2*w]);for(let s of u)g[s]>-9&&(p[s]=.06*p[s]+.94*g[s]);for(let s of u){let r=et+(s%$+.5)*D,c=ot+(Math.floor(s/$)+.5)*D;Math.abs(p[s])<f-.02&&(p[s]+=(g[s]>-9?.55:1)*(.115*(At(r*1.55+3,c*1.55)-.5)+.085*(At(r*3.7,c*3.7+9)-.5)+.045*(At(r*7.3+5,c*7.3)-.5))-(g[s]>-9?.25:1)*(.045+.15*j(At(r*.83+17,c*.83+5),.44,.7))-(g[s]>-9?.13:.05)*j(At(r*1.9+31,c*1.9+11),.48,.86)+(g[s]>-9?.35:1)*(.05+.15*(At(r*.31+41,c*.31+7)-.5+.45*(At(r*.67+13,c*.67+29)-.5)))),g[s]>-9&&(p[s]=Math.max(p[s],g[s]-.045))}{let s=o[0],r=[];for(let c=1;c<s.length;c++){let[w,i]=s[c-1],[b,y]=s[c];Math.max(i,y)>7.9&&Math.min(i,y)<13.7&&r.push([w,i,b-w,y-i])}for(let c of u){let w=et+(c%$+.5)*D,i=ot+(Math.floor(c/$)+.5)*D;if(i<7.9||i>13.7||w<9.2||w>11.8)continue;let b=9;for(let[k,M,N,S]of r){let E=Math.max(0,Math.min(1,((w-k)*N+(i-M)*S)/(N*N+S*S)));b=Math.min(b,Math.hypot(w-k-N*E,i-M-S*E))}let y=j(i,7.9,8.5)*(1-j(i,13.3,13.7));y>0&&(p[c]=Math.max(p[c],(.26+.025*Math.sin(i*5.1)-b)*y-(1-y)*9))}}ao(o,(s,r,c,w)=>{p[s]=w?p[s]+(c-p[s])*w:Math.max(p[s],c)});let x=new Uint8Array(4*a);for(let s=0;s<a;s++)x[4*s]=t[2*s],x[4*s+1]=t[2*s+1],x[4*s+2]=Math.round(255*Math.max(0,Math.min(1,.5+p[s]/(2*Yt)))),x[4*s+3]=n[s];return x}function ao(t,o){let a=(d,p,h,v,u)=>{for(let n=Math.ceil(Ft(h));n<=Ft(v);n++)for(let g=Math.ceil(Ht(d));g<=Ht(p);g++)u(n*$+g,et+(g+.5)*D,ot+(n+.5)*D)};a(.9,4.6,-2.8,.1,(d,p,h)=>{let v=.6436*p-.7654*(h+1)-2.23,u=.7654*p+.6436*(h+1);if(u<1.02||u>3)return;let n=Math.min(.67-.33*j(u,1.36,2.45)+.035*Math.sin(5.3*u+(v<0?1.2:4))-Math.abs(v),2.95-u);n>-.3&&o(d,j(n,-.16,.16),n,0)});let e=t[2],m=0,l=e.reduce((d,[p,h],v)=>v?d+Math.hypot(p-e[v-1][0],h-e[v-1][1]):0,0),f=new Map;for(let d=1;d<e.length;d++){let[p,h]=e[d-1],v=Math.hypot(e[d][0]-p,e[d][1]-h),u=(e[d][0]-p)/v,n=(e[d][1]-h)/v;m+v>l-4.2&&a(Math.min(p,p+v*u)-1.1,Math.max(p,p+v*u)+1.1,Math.min(h,h+v*n)-1.1,Math.max(h,h+v*n)+1.1,(g,_,x)=>{let s=_-p,r=x-h,c=Math.max(0,Math.min(v,s*u+r*n)),w=Math.hypot(s-c*u,r-c*n),i=f.get(g);w<1.1&&!(i&&i[0]<=w)&&f.set(g,[w,m+c,r*u-s*n])}),m+=v}for(let[d,[p,h,v]]of f){let u=j(h,l-4,l-3);if(u>0){let n=.37+.03*Math.sin(2.1*h)+.02*Math.sin(5.3*h+(v<0?1:3))-p;o(d,u*j(n,-.16,.16),n,u)}}}var qo=(t,o)=>(.245+.055*Math.sin(t*.9+1)+.02*Math.sin(t*2.7))*(1-.54*j(t,o-10,o-3.6));function Bo(t){let o=new Float32Array($*K).fill(Z*Z),a=new Uint8Array($*K),e=new Float32Array($*K).fill(-10),m=new Float32Array(2*$*K);for(let[l,f]of t.entries()){let d=0,p=f.reduce((h,[v,u],n)=>n?h+Math.hypot(v-f[n-1][0],u-f[n-1][1]):0,0);for(let h=1;h<f.length;h++){let[v,u]=f[h-1],n=Math.hypot(f[h][0]-v,f[h][1]-u),g=(f[h][0]-v)/n,_=(f[h][1]-u)/n,x=v+n*g,s=u+n*_,r=[g*g-_*_,2*g*_],c=Math.max(0,Math.floor(Ht(Math.min(v,x)-Z))),w=Math.min($-1,Math.ceil(Ht(Math.max(v,x)+Z))),i=Math.max(0,Math.floor(Ft(Math.min(u,s)-Z))),b=Math.min(K-1,Math.ceil(Ft(Math.max(u,s)+Z)));for(let y=i;y<=b;y++)for(let k=c,M=y*$+c;k<=w;k++,M++){let N=et+(k+.5)*D-v,S=ot+(y+.5)*D-u,E=Math.max(0,Math.min(n,N*g+S*_)),z=(N-E*g)**2+(S-E*_)**2;if(z<Z*Z){let T=((1-z/(Z*Z))/(z+.03))**2*(l===1?j(d+E,.3,2.8):1);m[2*M]+=T*r[0],m[2*M+1]+=T*r[1]}if(z<o[M]){o[M]=z;let T=d+E;e[M]=l===1&&T>.9?qo(T,p)-Math.hypot(S*g-N*_-Ot(T,1),N*g+S*_-E+Math.max(0,T-p+2.6)):-10}}d+=n}}for(let l=0;l<a.length;l++)(m[2*l]||m[2*l+1])&&(a[l]=Math.round((.5*Math.atan2(m[2*l+1],m[2*l])/Math.PI+1)%1*255));return{ways:a,bench:e}}var le=(t,o,a)=>{let e=Math.imul(t,374761393)+Math.imul(o,668265263)+Math.imul(a,1274126177)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Ct=(t,o,a)=>{let e=Math.floor(t),m=Math.floor(o),l=t-e,f=o-m,d=l*l*(3-2*l),p=f*f*(3-2*f),h=(v,u,n)=>v+(u-v)*n;return h(h(le(e,m,a),le(e+1,m,a),d),h(le(e,m+1,a),le(e+1,m+1,a),d),p)};function Do(t,o){let a=.7*Ct(.16*t+.077*o,.16*o-.077*t,1)+.22*Ct(.61*t-.34*o,.61*o+.34*t,2)+.08*Ct(.9*t+1.25*o,.9*o-1.25*t,3);return[Math.min(1,Math.max(0,(a-.5)*1.8+.5)),Ct(.31*t-.2*o,.31*o+.2*t,4)]}var Wt=[25.7,-.95,3.85],so=[[24.14,-1.56,.13],[24.47,-1.93,.1],[24.33,-1.27,.08],[24.66,-1.58,.07],[23.93,-1.97,.06],[23.72,.12,.1],[23.9,-.05,.08],[23.5,-.05,.06],[23.92,.31,.05],[25.02,1.02,.09],[24.86,.9,.07],[25.27,.86,.05]],ro={r:Wt[2]+.2+.12+.01,slope:1.7*(1-.62)-.01};function Oo(t,o){let a=t-Wt[0],e=o-Wt[1],m=(.8*a+.6*e)/1.9,l=.8*e-.6*a,f=Math.atan2(l,m),d=(g,_,x)=>x*Math.exp(-(((f-g)/_)**2)),p=Wt[2]+.2*Math.sin(7*f+.4)+.12*Math.sin(13*f+2)-d(1.62,.2,1.05)-d(.72,.34,.85)-d(2.8,.22,.8),h=Math.hypot(m,l)-p,v=-1/0;for(let g=0;g<so.length;g++){let[_,x,s]=so[g],r=t-_,c=o-x;v=Math.max(v,s*(1+.18*Math.sin(3*Math.atan2(c,r)+2*g))-Math.hypot(r,c))}let u=Math.min(1,d(1.62,.2,1)+d(.72,.34,1)+d(2.8,.22,1)),n=1.7*(1-.62*u);return Math.max(n*h,.75*v)}function Co(t,o){let a=.866*t+.5*o,e=.866*o-.5*t,m=e+1.5*Math.sin(.13*a+.6)+.5*Math.sin(.41*a+.25*e),l=Math.round(m/8.4),f=Math.abs(m-8.4*l),d=Math.min(1.5,f-1.7-.62*Math.sin(.17*a+2.1*l+.9)),p=t-Wt[0],h=o-Wt[1],v=Math.hypot((.8*p+.6*h)/1.9,.8*h-.6*p)-ro.r;return .5+.5*Math.max(-1.5,v>0&&ro.slope*v>d+1e-6?d:Math.min(d,Oo(t,o)))}function Wo(t,o){let a=Math.min(1,Math.max(0,(Co(t,o)-.4)/.2));return a*a*(3-2*a)}var I=2.25;function ka(t,o){return .215*(.7+.5*Do(t,o)[0])*(.85+.15*Wo(t,o))}var za=1.02,no=(t,o)=>.62*(Ct(.23*t+.11*o,.23*o-.11*t,1)-.5)+.38*(Ct(.61*t-.34*o,.61*o+.34*t,2)-.5);var Go=[{at:[[4.3,-.45],[5.55,-3.2],[7.4,-6.15],[9.05,-7.55]],half:.42,most:.54},{at:[[9.26,-7.75],[11.4,-7.32],[13.58,-6.88]],half:.5,most:.48},{at:[[23.3,-.45],[25.05,-1.3],[26.15,-1.58]],half:.42,most:.54}],q=t=>t.toFixed(3),Po=([t,o])=>`d_=min(d_,trailSeg(q_,vec2(${q(t[0])},${q(t[1])}),vec2(${q(o[0])},${q(o[1])})));`,Uo=({at:t,half:o,most:a})=>{let e=t.slice(1).map((f,d)=>Po([t[d],f])).join(""),m=t[0],l=t[t.length-1];return`  { float d_=1e3;${e} float e_=min(length(p-vec2(${q(m[0])},${q(m[1])})),length(p-vec2(${q(l[0])},${q(l[1])})));
    float w_=${q(o)}*(.70+.60*gpNoise(p*.70+17.)); float c_=1.-smoothstep(0.,w_,d_+.06*(gpNoise(p*8.5+3.)-.5));
    w=max(w,${q(a)}*c_*smoothstep(.05,1.,e_)*(.32+.68*smoothstep(.28,.70,gpNoise(p*.95+11.)+.35*(gpNoise(p*2.8+4.)-.5)))); }`},co=Ye+`
float trailSeg(vec2 p,vec2 a,vec2 b){ vec2 ab=b-a; float t=clamp(dot(p-a,ab)/dot(ab,ab),0.,1.); return length(p-a-ab*t); }
float lawnWear(vec2 p){
  float w=benchWear(p);
  { vec2 d_=p-vec2(${X.at.map(q)}), r_=vec2(dot(d_,vec2(${X.along.map(q)})),dot(d_,vec2(${X.front.map(q)})));
    w=max(w,.50*(1.-smoothstep(.85,2.1,length(vec2(r_.x/${q(X.scuff.along)},(r_.y-${q(X.scuff.z)})/${q(X.scuff.front)}))+.35*(gpNoise(p*3.1+8.)-.5)))); }
  vec2 q_=p+.28*vec2(gpNoise(p*.55+31.)-.5,gpNoise(p*.55+47.)-.5)+.07*vec2(gpNoise(p*2.3+5.)-.5,gpNoise(p*2.3+13.)-.5);
${Go.map(Uo).join(`
`)}
  return w;
}
`,io=`
float sitBox(vec2 q,vec2 h,float r){ vec2 d=abs(q)-h; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
float lawnSit(vec2 p){ float o=0.;
  { vec2 d=p-vec2(${q(X.at[0])},${q(X.at[1])}); vec2 q=vec2(dot(d,vec2(${q(X.along[0])},${q(X.along[1])})),dot(d,vec2(${q(X.front[0])},${q(X.front[1])}))-.17);
    float e=sitBox(q,vec2(.98,.24),.06); if(e<.70)o=max(o,.78*(1.-smoothstep(-.22,.62,e))); }
  { vec2 d=p-vec2(${q(C.x)},${q(C.z)}); float r=clamp(d.y,${q(-at.log.len/2)},${q(at.log.len/2)}), e=length(vec2(d.x,d.y-r))-${q(at.log.r)};
    if(e<.60)o=max(o,.72*(1.-smoothstep(-.10,.50,e)));
    vec2 c=d-vec2(${q(st.creel.f)},${q(st.creel.r)}); e=sitBox(c,vec2(${q(at.creel.w/2-.04)},${q(at.creel.d/2-.04)}),.04); if(e<.45)o=max(o,.62*(1.-smoothstep(-.08,.38,e)));
    c=d-vec2(${q(st.kit.f)},${q(st.kit.r)}); e=sitBox(c,vec2(${q(at.kit.w/2-.05)},${q(at.kit.d/2-.05)}),.05); if(e<.50)o=max(o,.62*(1.-smoothstep(-.08,.42,e))); }
${qt.map(t=>`  { float e=length(p-vec2(${q(t.foot[0])},${q(t.foot[2])}))-.055; if(e<.40)o=max(o,.50*(1.-smoothstep(-.02,.34,e))); }`).join(`
`)}
  return o; }
`;var Ca=ce.has("ground"),po=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],ho=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],mo=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Io(t,{N:o,x0:a,z0:e,cw:m,ch:l}){let d=7.839999999999999;for(let p of[po,mo,ho])for(let h=1;h<p.length;h++){let[v,u]=p[h-1],[n,g]=p[h],_=n-v,x=g-u,s=_*_+x*x,r=Math.max(0,Math.floor((Math.min(v,n)-2.8-a)/m)),c=Math.min(o-1,Math.ceil((Math.max(v,n)+2.8-a)/m)),w=Math.max(0,Math.floor((Math.min(u,g)-2.8-e)/l)),i=Math.min(o-1,Math.ceil((Math.max(u,g)+2.8-e)/l));for(let b=w;b<=i;b++){let y=e+b*l-u;for(let k=r;k<=c;k++){let M=a+k*m-v,N=Math.max(0,Math.min(1,(M*_+y*x)/s)),S=M-N*_,E=y-N*x,z=S*S+E*E;if(z>=d)continue;let T=(b*o+k)*4;t[T]=Math.max(t[T],Math.round(255*(1-yt(1.6,2.8,Math.sqrt(z)))))}}}}var yt=(t,o,a)=>{let e=Math.min(Math.max((a-t)/(o-t),0),1);return e*e*(3-2*e)};function jo(t,o){let a=Math.sin(t*127.1+o*311.7)*43758.5453;return a-Math.floor(a)}function _e(t,o,a,e=0,m=0){let{N:l,x0:f,z0:d,cw:p,ch:h}=t;function v(_,x,s,r){let c=new Int32Array(l),w=new Float64Array(l),i=Math.floor(_*s+r);for(let b=0;b<l;b++){let y=(_+b*x)*s+r,k=Math.floor(y),M=y-k;c[b]=k-i,w[b]=M*M*(3-2*M)}return{first:i,index:c,weight:w,n:c[l-1]+2}}let u=v(f,p,o,e),n=v(d,h,a,m),g=new Float64Array(u.n*n.n);for(let _=0;_<n.n;_++)for(let x=0;x<u.n;x++)g[x+_*u.n]=jo(u.first+x,n.first+_);return(_,x)=>{let s=u.index[_]+n.index[x]*u.n,r=u.weight[_],c=n.weight[x],w=g[s]*(1-r)+g[s+1]*r,i=g[s+u.n]*(1-r)+g[s+u.n+1]*r;return w*(1-c)+i*c}}var Jt={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function lo(t,o){let a=t-Jt.x,e=o-Jt.z,[m,l]=Jt.turn,f=-(a*.866+e*.5)/Math.max(Math.hypot(a,e),.01);if(f<=0)return 0;let d=Math.hypot(Math.max(Math.abs(a*m-e*l)-Jt.half[0],0),Math.max(Math.abs(a*l+e*m)-Jt.half[1],0));return yt(0,.5,f)*(1-yt(6,14,d))}function Vo({N:t,cw:o,ch:a,h:e},m,l,f){let d=(o+a)*.25,p=Math.max(o,a);for(let h=0,v=0;h<t;h++)for(let u=0;u<t;u++,v++){let n=f[v]-l[v],g=Math.abs(n),_=n-Math.sign(n)*Math.min(d,g*.5);if(g<2*p&&u>0&&u<t-1&&h>0&&h<t-1){let x=(e[v+1]-e[v-1])/(2*o),s=(e[v+t]-e[v-t])/(2*a),r=Math.sqrt(x*x+s*s);if(r>.001){let c=Math.max(-g,Math.min(g,(m-e[v])/r));_+=(c-_)*(1-yt(p,2*p,g))}}f[v]=Math.max(-8,Math.min(8,_))}return f}function Wa(t,o=.02,a={}){let{N:e,x0:m,z0:l,cw:f,ch:d,h:p}=t,h=Math.hypot(f,d),v=E=>{let z=new Float32Array(e*e);for(let T=0;T<e*e;T++)z[T]=E(T)?1e9:0;for(let T=0;T<e;T++)for(let H=0;H<e;H++){let A=T*e+H;if(!z[A])continue;let F=z[A];H>0&&(F=Math.min(F,z[A-1]+f)),T>0&&(F=Math.min(F,z[A-e]+d),H>0&&(F=Math.min(F,z[A-e-1]+h)),H<e-1&&(F=Math.min(F,z[A-e+1]+h))),z[A]=F}for(let T=e-1;T>=0;T--)for(let H=e-1;H>=0;H--){let A=T*e+H;if(!z[A])continue;let F=z[A];H<e-1&&(F=Math.min(F,z[A+1]+f)),T<e-1&&(F=Math.min(F,z[A+e]+d),H<e-1&&(F=Math.min(F,z[A+e+1]+h)),H>0&&(F=Math.min(F,z[A+e-1]+h))),z[A]=F}return z},u=v(E=>p[E]>o),n=v(E=>!(p[E]>o)),g=Vo(t,o,u,n),_=new Uint8Array(e*e*4);Io(_,t);let x=_e(t,.075,.15,1.3,2.1),s=_e(t,.17,.3,5,9),r=ce.has("band")?_e(t,.3,.3):null,c=Math.max(1,Math.round(1.12/f)),w=Math.max(1,Math.round(.65/d)),i=e+c,b=new Float32Array(i*(e+w)).fill(9),y=(E,z)=>{let T=z*i+E;return b[T]<9?b[T]:b[T]=no(m+E*f,l+z*d)},k=(E,z)=>Math.max(-.17,Math.min(.12,.95*(y(E,z)-y(E+c,z+w))+.18*y(E,z)));for(let E=0;E<e;E++)for(let z=0;z<e;z++){let T=E*e+z,H=m+z*f,A=l+E*d,F=Math.max(z-1,0),W=Math.min(z+1,e-1),U=Math.max(E-1,0),R=Math.min(E+1,e-1),Y=(p[E*e+W]-p[E*e+F])/((W-F)*f),lt=(p[R*e+z]-p[U*e+z])/((R-U)*d),V=Math.sqrt(Y*Y+1+lt*lt),wt=(-Y*.84+.242-lt*.485)/V,mt=Math.min(Math.max(1+.85*(wt/.242-1),.75),1.3);mt=1+(mt-1)*(1-lo(H,A));let ut=.62*(x(z,E)-.5)+.38*(s(z,E)-.5);if(ut=Math.tanh(4*ut)*.5,mt*=1+.3*ut,u[T]&&(mt*=(1.08-.23*yt(2.5,9,u[T]))*(1+k(z,E)*(1-lo(H,A)))),r){let O=Math.hypot(15.3,5.4),Et=((H-11.5)*15.3+(A- -7.7)*5.4)/(O*O),bt=-5.4/O,ft=15.3/O,Mt=(H-11.5)*bt+(A- -7.7)*ft+2.5*(r(z,E)-.5),pt=yt(-1,1.5,Mt)*(1-yt(4,14,Mt))*yt(-.1,.1,Et)*(1-yt(.92,1.12,Et));mt*=1-.52*pt}let Nt=Math.min(1,Math.max(0,.5+(mt-1)/.84));_[T*4+1]=Math.round(Math.min(u[T]/6,1)*255),_[T*4+2]=Math.round(Nt*255),_[T*4+3]=Math.round((.5+g[T]/16)*255)}let M=new jt(_,e,e,Ut,he);M.magFilter=Pt,M.minFilter=Pt,M.generateMipmaps=!1,M.wrapS=M.wrapT=Me,M.flipY=!1,M.needsUpdate=!0;let N=new kt(m-.5*f,l-.5*d,e*f,e*d),S=oo([Ko,Xo,Zo]);return{tex:M,wear:S,uniforms:{uTurf:{value:null},uBladeUp:{value:1.6},uLateSun:Fe,uHourAt:Vt,uSodTile:de,uBedTile:$e.bed,uTread:{value:S.texture},uTreadFrame:{value:S.frame},uWalkStones:{value:null},uWalkStoneBox:{value:new kt(0,0,1,1)},uTreeFoot:{value:new oe(a.trunk?.[0]??-1e3,a.trunk?.[2]??-1e3)},uStoneFrame:{value:new kt},uStoneHalf:{value:new oe},uHomeFrame:{value:new kt},uHomeHalf:{value:new oe},uGround:{value:M},uGroundBox:{value:N}}}}function ye(t){let o=[];for(let a=0;a+1<t.length;a++){let e=t[Math.max(a-1,0)],m=t[a],l=t[a+1],f=t[Math.min(a+2,t.length-1)],d=Math.max(1,Math.ceil(Math.hypot(l[0]-m[0],l[1]-m[1])/.8));for(let p=0;p<d;p++){let h=p/d,v=h*h,u=v*h;o.push([0,1].map(n=>.5*(2*m[n]+(-e[n]+l[n])*h+(2*e[n]-5*m[n]+4*l[n]-f[n])*v+(-e[n]+3*m[n]-3*l[n]+f[n])*u)))}}return o.push(t[t.length-1]),o}var Ko=ye(po),Xo=ye(mo),Zo=ye(ho),Ga=Je,Yo={x:[3.04,6.36],z:[.8,1.62]},Jo={x:[.44,1.3],z:[.8,1.35]},fo=({x:t,z:o})=>`min(min(h_.x-(${t[0].toFixed(2)}),${t[1].toFixed(2)}-h_.x),min(${o[1].toFixed(2)}-h_.y,h_.y-${(o[0]-.4).toFixed(2)}))`,Pa=Re+`
#define WALK_REACH ${(2*Yt).toFixed(3)}
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox; uniform float uLateSun,uHourAt;
${Kt}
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


float bedLine(vec2 p){ vec2 h_=vec2(.6436*p.x-.7654*(p.y+1.),.7654*p.x+.6436*(p.y+1.)); return max(${fo(Yo)},${fo(Jo)})-(.08+.05*(gpNoise(h_*4.7+19.)-.5)+.025*(gpNoise(h_*13.+3.)-.5)); }
float bedBand(vec2 p,float b){ return b-(.13+.05*(gpNoise(p*9.3+27.)-.5)); }
vec3 bedEarth(vec3 c,vec2 p){ float b_=bedLine(p); if(b_<-.05)return c;
  float l_=dot(c,vec3(.2126,.7152,.0722)), cr_=gpNoise(p*52.+5.)*.6+.4*gpNoise(p*130.+9.), cl_=smoothstep(.58,.78,gpNoise(p*27.+41.))*gpNoise(p*71.+2.);
  float in_=smoothstep(-.026,.006,b_+.022*(cr_-.5))*(1.-.40*smoothstep(-.012,.04,bedBand(p,b_)+.02*(cr_-.5)));
  return mix(c,l_*vec3(1.36,.88,.58)*(.40+.52*cr_)*(1.+1.1*cl_),in_); }
${co}${io}#ifndef TURF_VIBE
#define TURF_VIBE 1.
#endif




float turfMassFrom(float here,vec2 p,float soft){
  vec2 q=vec2(.80*p.x+.60*p.y,.80*p.y-.60*p.x);
  float v=here+.15*(gpNoise(q*vec2(1.1,2.3))-.5)+.09*(gpNoise(q*vec2(4.1,8.3)+3.)-.5);


  float crown_=1.-smoothstep(3.9,6.8,distance(p,vec2(25.7,-.95))), wide_=soft+.26*(1.-crown_);
  return 1.-(1.-smoothstep(.5-wide_,.5+wide_,v))*mix(.26,.94,crown_)*(1.-.62*uLateSun);
}
float turfMass(vec2 p,float soft){ return turfMassFrom(texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).a,p,soft); }

uniform float uBladeUp;
float turfAloftAt(vec2 p,float y,float s){ vec2 out_=max(abs(cameraPosition.xz-uGroundBox.xy-.5*uGroundBox.zw)-.5*uGroundBox.zw,0.); float eye=(cameraPosition.y-texture2D(uTurf,(cameraPosition.xz-uGroundBox.xy)/uGroundBox.zw).r)/s, r=(cameraPosition.y-y)/max(distance(cameraPosition,vec3(p.x,y,p.y)),.01); return smoothstep(1.85,4.2,eye)*mix(mix(.30,1.,smoothstep(4.2,8.5,eye)),1.,smoothstep(.25,.80,r))*mix(1.,mix(.78,1.,smoothstep(4.2,7.5,eye)),smoothstep(.55,.95,r))*(1.-smoothstep(8.,40.,length(out_))); }
float turfAloft(vec2 p,float y){ return turfAloftAt(p,y,1.); }

float bladeAloft(){ vec2 out_=max(abs(cameraPosition.xz-uGroundBox.xy-.5*uGroundBox.zw)-.5*uGroundBox.zw,0.); float eye=cameraPosition.y-texture2D(uTurf,(cameraPosition.xz-uGroundBox.xy)/uGroundBox.zw).r; return smoothstep(1.85*uBladeUp,9.5*uBladeUp,eye)*(1.-smoothstep(8.,40.,length(out_))); }


uniform sampler2D uSodTile;
vec2 sod(vec2 p,float w){


  float leaf_=1.-smoothstep(.009,.032,w), dabs_=smoothstep(.007,.016,w)*(1.-smoothstep(.026,.10,w)), lod=log2(max(w,1e-5)*${(.52*1024/re).toFixed(1)}); vec2 got=vec2(0.);
  if(leaf_>.01){
    vec3 a=textureLod(uSodTile,vec2(${Math.sin(I).toFixed(4)}*p.x-(${Math.cos(I).toFixed(4)})*p.y,${Math.cos(I).toFixed(4)}*p.x+${Math.sin(I).toFixed(4)}*p.y)/${re.toFixed(2)},lod).rgb;
    got=leaf_*(a.rb-vec2(${ue.toFixed(3)},.5));
  }
  if(dabs_>.01){ float bend=gpNoise(p*.31+4.), some=smoothstep(.26,.60,gpNoise(p*.62+vec2(23.,7.))); vec2 b=p+1.9*(bend-.5)*vec2(${Math.sin(I+.3).toFixed(4)},${(-Math.cos(I+.3)).toFixed(4)});
    got.x+=.80*dabs_*(.35+.65*some)*(textureLod(uSodTile,vec2(${Math.sin(I+.3).toFixed(4)}*b.x-(${Math.cos(I+.3).toFixed(4)})*b.y,${Math.cos(I+.3).toFixed(4)}*b.x+${Math.sin(I+.3).toFixed(4)}*b.y)/${(re*4.3).toFixed(2)}+.11,lod-2.1).r-${ue.toFixed(3)}); }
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

float duskLoose(vec2 p){ return smoothstep(.27,.55,gpNoise(vec2(dot(p,vec2(${Math.cos(I).toFixed(3)},${Math.sin(I).toFixed(3)}))*.55,dot(p,vec2(${(-Math.sin(I)).toFixed(3)},${Math.cos(I).toFixed(3)}))*1.35)+27.)); }
vec3 sodDusk(vec2 p,vec3 c){ float dusk_=atDusk(uHourAt); if(dusk_<.003||c.g<c.r)return c; float l=dot(c,vec3(.2126,.7152,.0722)), loose=duskLoose(p), deep_=1.-smoothstep(.05,.20,l);
  return mix(c*(1.+dusk_*deep_*(.72+.55*loose)*smoothstep(.008,.034,l)),vec3(.34,.33,.44)*(.35+3.*l),.26*dusk_*loose*smoothstep(.040,.085,l)*deep_); }
vec3 turfAir(vec2 p,float m){ float rim=smoothstep(.42,.92,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-.75*fullNight(uHourAt)); return mix(mix(vec3(.93,.945,.90),vec3(1.,.97,.86),greenSun(p)),mix(mix(vec3(1.34,1.34,1.72),vec3(1.12,1.08,1.16),greenSun(p)),mix(vec3(.96,1.03,1.48),vec3(.94,.96,.96),greenSun(p)),m),rim); }
#ifndef TURF_THIN
#define TURF_THIN 0.
#endif

vec2 bankLie(vec2 p){ vec2 e=(p-vec2(14.,-1.))*vec2(.0357,.0588); vec2 q=vec2(atan(e.y,e.x),length(e))*22.; q=vec2(q.x-.35*q.y,1.45*q.y); return vec2(${Math.sin(I).toFixed(4)}*q.x+(${Math.cos(I).toFixed(4)})*q.y,${Math.sin(I).toFixed(4)}*q.y-(${Math.cos(I).toFixed(4)})*q.x); }
float walkEdge(vec2 p);



vec3 bladeMass(vec2 p,float w){
  vec2 ax_=vec2(${Math.cos(I).toFixed(4)},${Math.sin(I).toFixed(4)}), q_=vec2(dot(p,ax_),dot(p,vec2(-ax_.y,ax_.x))+.95*gpNoise(p*.40+vec2(9.,2.))+.16*gpNoise(p*1.9+vec2(4.,17.)));
  float a1_=1.-smoothstep(.040,.11,w), a3_=1.-smoothstep(.016,.055,w), a4_=1.-smoothstep(.010,.032,w);
  float t1_=gpNoise(p*6.8+vec2(3.,11.)), lee_=gpNoise(p*6.8+vec2(3.,11.)-ax_*.45);
  float s1_=gpNoise(q_*vec2(7.,28.)+vec2(5.,29.)), s2_=gpNoise(q_*vec2(11.,46.)+vec2(31.,2.)), k_=gpNoise(p*.85+vec2(13.,7.));
  float lit_=a3_*smoothstep(.52,.86,s1_)+.7*a4_*smoothstep(.55,.88,s2_), deep_=a3_*(1.-smoothstep(.12,.42,s1_));
  float v_=.5+a1_*(.40*(t1_-.5)+.45*(t1_-lee_))+.75*lit_-.50*deep_+.24*(k_-.5)-.12*(a3_+.7*a4_)+.05*a3_;
  return mix(vec3(.68,.80,.90),vec3(1.34,1.28,.98),clamp(v_,0.,1.));
}
vec3 turfMasses(vec3 c,vec2 p,float worn,float w,vec4 lawn){
  float k=(1.-smoothstep(.55,.90,worn))*(1.-smoothstep(.55,1.9,w))*(1.-smoothstep(58.,86.,distance(cameraPosition.xz,p))); if(k<.01)return c;
  float m=turfMassFrom(lawn.a,p,.045+.16*min(w,1.)); float day_=greenSun(p); m=mix(m,1.,.82*day_);


  float close_=1.-smoothstep(.007,.017,w), edge_=TURF_THIN*smoothstep(.62,.78,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-smoothstep(.60,.80,abs(dot(normalize(p-vec2(14.,-1.)+1e-4),vec2(${Math.cos(I).toFixed(4)},${Math.sin(I).toFixed(4)}))))); vec2 leaf=vec2(0.);
  if(edge_<.99)leaf=sod(p,w); if(edge_>.01)leaf=mix(leaf,sod(bankLie(p),w),edge_); leaf.x*=1.-mix(.55,.78,TURF_THIN)*close_;
  float bm_=max(bladeAloft(),.85*smoothstep(.022,.070,w));
  leaf.x*=(1.-.80*turfAloft(p,lawn.r))*(1.-bm_);

  leaf.x*=1.+mix(1.25,.62,close_)*day_;
  leaf.x*=1.-.72*standing(p)*smoothstep(.10,.50,lawn.g)*(1.-smoothstep(.45,.80,worn))*(1.-smoothstep(.10,.34,w));
  leaf.x*=1.-.50*smoothstep(-.80,-.30,walkEdge(p)+.10*(gpNoise(p*3.1+41.)-.5));
  vec3 brush=1.+leaf.x*mix(vec3(1.55,1.30,.92),vec3(1.75,1.35,.70),m)+leaf.y*vec3(.10,.02,-.10);
  brush*=mix(vec3(1.),bladeMass(p,w),bm_*(1.-smoothstep(.45,.80,worn)));
  return c*mix(vec3(1.),mix(vec3(.33,.53,.50),vec3(1.33,1.39,.88)*mix(1.,.77,day_),m)*turfSecond(p,m)*turfAir(p,m)*max(brush,.12),k);
}
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  vec4 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw);
  float aloft_=bladeAloft();
  float sod_=smoothstep(-.34,-.06,walkEdge(p)); worn*=sod_;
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



const vec3 EARTH_GOLD=vec3(1.15,1.08,.84);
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
#define SAND_DAY vec3(.712,.588,.322)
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

vec3 lawnWorn(vec3 c,vec2 p,float px){ float w_=lawnWear(p); if(w_<.004)return c;
  float s_=.78*smoothstep(.60,1.,w_+.34*(gpNoise(p*23.+5.)-.5)+.16*(gpNoise(p*67.)-.5))*(1.-smoothstep(.075,.170,px));
  vec3 g_=c; c*=mix(vec3(1.),vec3(1.17,1.11,.93),smoothstep(0.,.55,w_)*(.50+.50*gpNoise(p*5.1+9.)));
  return s_>.002?mix(c,mix(walkEarth(p,.02+.06*w_,px,vec2(0.,1.)),g_*vec3(.78,.60,.40),.45),s_):c; }
vec3 groundDirt(vec3 c,vec2 xz,float footprint){
  c=lawnWorn(bedEarth(c,xz),xz,footprint);
  { float o_=lawnSit(xz); if(o_>.002) c*=mix(vec3(1.),vec3(.50,.56,.68),o_); }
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
  pigment*=EARTH_GOLD;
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
    c=mix(c,(l_*1.12+.035)*vec3(1.10,1.13,.50),.50*k_*smoothstep(.52,.82,hue_)*smoothstep(.16,.34,l_)); c=mix(c,l_*vec3(.62,1.06,.78),.34*k_*(1.-smoothstep(.12,.50,hue_))); }
  return c;
}
`,_t=.05,Qt=.4,we=.2;function Ua(t){let a=Math.min(...t.map(h=>h.x))-.5,e=Math.min(...t.map(h=>h.z))-.5,m=Math.ceil((Math.max(...t.map(h=>h.x))+.5-a)/_t),l=Math.ceil((Math.max(...t.map(h=>h.z))+.5-e)/_t),f=new Uint8Array(m*l*4),d=Qt-.001;for(let h of t){let v=Math.min(we,h.reach??h.r*1.3),u=Math.max(0,Math.floor((h.x-d-a)/_t)),n=Math.min(m-1,Math.floor((h.x+d-a)/_t)),g=Math.max(0,Math.floor((h.z-d-e)/_t)),_=Math.min(l-1,Math.floor((h.z+d-e)/_t));for(let x=g;x<=_;x++)for(let s=u;s<=n;s++){let r=a+(s+.5)*_t,c=e+(x+.5)*_t,w=h.x-r,i=h.z-c;if(Math.abs(w)>d||Math.abs(i)>d)continue;let b=(x*m+s)*4,y=(M,N)=>M-N-(M<.036?.5:0),k=y(Math.hypot(w,i),v);if(f[b+2]){let M=(f[b]/255*2-1)*Qt,N=(f[b+1]/255*2-1)*Qt;if(y(Math.hypot(M,N),f[b+2]/255*we)<=k)continue}f[b]=Math.round((w/Qt*.5+.5)*255),f[b+1]=Math.round((i/Qt*.5+.5)*255),f[b+2]=Math.max(1,Math.min(255,Math.ceil(v/we*255))),f[b+3]=255}}let p=new jt(f,m,l,Ut,he);return p.magFilter=p.minFilter=ke,p.generateMipmaps=!1,p.flipY=!1,p.needsUpdate=!0,p.name="walk-stones",{texture:p,box:new kt(a,e,m*_t,l*_t)}}var{abs:Gt,min:J,max:Rt,sqrt:uo}=Math,Qo={x:2.229,z:1.014,w:1.4,d:.62},fe=Qo;function it(t,o,a,e){let m=Rt(Gt(t)-a,0),l=Rt(Gt(o)-e,0);return uo(m*m+l*l)}function ta(t,o){let{x:[a,e],z:[m,l]}=qe,f=it(t-(a+e)*.5,o-(m+l)*.5,(e-a)*.5,(l-m)*.5),d=it(t-fe.x,o-fe.z,fe.w*.5+.045,fe.d*.5+.048),p=it(t-1.466,o+8.19,.94,.54),h=.02+it(t-1.466,o+8.395,.918,.295),v=J(Gt(t+1.921),Gt(t-5.838)),u=.074+it(v,o-.927,.524,.208);return J(f,d,p,h,u)}function ea(t,o,a,e){if(!e||t<-9||t>-2||a<-11||a>-5)return 0;let m=e[0]*t+e[8]*a+e[12]-1.466,l=e[2]*t+e[10]*a+e[14]+8.38,f=J(1,it(m,l,1.04,.485)/.53);return J(0,.026-(o+e[13]))*(1-f*f*(3-2*f))}function Ka(t,o,a,e,m,l,f,d){if(o>=.6)return ea(t,o,a,e);let p=m(t,a);if(p>=.25)return 0;let h=p-o,v=J(1,(.25-p)/.1),u=v*v*(3-2*v);if(l){let n=1-.54*u;for(let g=f;g<f+2;g++){let _=l.getX(g),x=l.getZ(g),s=l.getY(g);(_*d.x)**2+(x*d.z)**2>.11**2||l.setXYZ(g,_*n,s+J(0,-.016/d.y-s)*u,x*n)}}return(h-Rt(.012,J(.023,h)))*u}function oa(t,o,a,e){let m=1/0;if(a&&t>-16&&t<14&&o>-19&&o<14&&(m=ta(a[0]*t+a[8]*o+a[12],a[2]*t+a[10]*o+a[14])),o>6&&o<22&&t>4&&t<17&&(m=J(m,.96*Rt(0,De(t,o)))),o<-10&&t<0&&t>-17){let l=t+7.86,f=o+19.78;m=J(m,it(.849*l+.529*f,.529*l-.849*f,.622,2.778))}if(t>18&&t<35&&o>-10&&o<6){let l=t-26.71,f=o+2.185,d=Gt(.788*l+.6157*f),p=Gt(.6157*l-.788*f);m=J(m,it(d-.882,p-.338,.112,.111),.249+it(d,p,.954,.37))}if(t>2&&t<21&&o>-15&&o<0&&(m=J(m,it(t-8.956,o+8.255,.109,.105),it(t-14.102,o+7.162,.109,.105))),e&&t>34){let l=t-e.x,f=o-e.z;m=J(m,it(l,f,.27,.75),it(l-e.rug.f,f-e.rug.r,e.rug.halfF+.03,e.rug.halfR+.03),it(l-e.creel.f,f-e.creel.r,.34,.34))}return m}function aa(t,o){return .5+.31*Math.sin(2.32*t+2.83*o+.41*Math.sin(1.1*o-.3*t))+.19*Math.sin(4.17*t-5.16*o)}function Xa(t,o,a,e,m){let l=t.attributes.position,f=t.attributes._height??t.attributes._height4,d=e?.tex?.image,p=e?.uniforms.uGroundBox.value,h=d?.data,v=d?.width,u=d?.height,n=o.x,g=o.z;return(_,x,s,r,c,w=0)=>{let i=oa(_,s,a,m),b=1/0;if(h&&x<.6){let T=(_-p.x)*v/p.z-1,H=(s-p.y)*u/p.w-1,A=Math.floor(T),F=Math.floor(H),W=T-A,U=H-F;if(A>=0&&A<v-1&&F>=0&&F<u-1){let R=4*(A+F*v)+3,Y=R+4*v,lt=h[R]+(h[R+4]-h[R])*W,V=h[Y]+(h[Y+4]-h[Y])*W,wt=8-(lt+(V-lt)*U)*(16/255);if(wt<2.3){if(wt<.044)return 0;let mt=Be(_,s),ut=aa(_,s),Nt=.075+.403*mt-(.6-.36*mt)*ut,xt=wt-Nt;if(xt<.133)return 0;i=J(i,xt*(.85+.15*J(1,xt/.75))),b=.22+.205*ut+.54*wt}else i=J(i,wt)}}if(i<.035)return 0;if(i>5.84||(i-.39)*w>.68)return 32767;let y=0,k=0;for(let T=r;T<r+c;T++){let H=l.getX(T)*n,A=l.getZ(T)*g;y=Rt(y,H*H+A*A),k=Rt(k,f.getX(T))}let M=uo(y),N=.367*k,S=i-.022,E=M+N,z=S<E?S/E:(S-N)/Rt(1e-4,M);return b<1/0&&(k>b&&(z=J(z,b/k)),k*J(1,z)<.115)||z<.081?0:J(32767,Math.floor(z*(32767/8)))}}export{qt as a,sa as b,ra as c,ia as d,C as e,ma as f,da as g,ga as h,_a as i,ce as j,Ot as k,Qe as l,oo as m,Yt as n,At as o,Do as p,Co as q,Wo as r,I as s,ka as t,za as u,Ca as v,Wa as w,Ko as x,Xo as y,Zo as z,Ga as A,Yo as B,Jo as C,Pa as D,_t as E,Qt as F,we as G,Ua as H,Qo as I,ea as J,Ka as K,oa as L,aa as M,Xa as N};
