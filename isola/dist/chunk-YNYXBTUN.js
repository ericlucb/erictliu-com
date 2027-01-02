import{b as at,c as Ne}from"./chunk-OO5Q6DGD.js";import{a as Q,b as ct,c as tt,d as Te}from"./chunk-ILLF2WU5.js";import{b as _e}from"./chunk-AVA7RIXN.js";import{b as be,c as ke,d as Ee}from"./chunk-TGNNQWHZ.js";import{a as we,b as Me,j as ye}from"./chunk-MM4GZ3CX.js";import{e as ge,f as Wt,i as Gt}from"./chunk-LLQYM3Q5.js";import{a as Mt}from"./chunk-3U6JVE7L.js";import{C as qt,Da as Bt,F as ae,Fa as re,Ha as Nt,Ia as Vt,J as Dt,Ja as Zt,Za as de,g as pe,gb as Ot,ja as me,ka as Kt,kb as ve,la as ue,lb as xe,pa as gt,ta as ut,x as le,z as he}from"./chunk-VFDOUCKO.js";var St=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],Ae=[3.215,3.375],At=[3.24,3.296],Ze=.112,Fo=({foot:t,lean:o},a)=>[t[0]+o[0]*(a-t[1]),t[2]+o[1]*(a-t[1])],et=t=>t.toFixed(4),Se=({foot:t,lean:o})=>`vec2(${et(t[0])}, ${et(t[2])}) + vec2(${et(o[0])}, ${et(o[1])}) * (p.y - ${et(t[1])})`,Ro=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 p) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${Se(St[1])} : ${Se(St[0])}); float r = length(d), up = p.y - (second > .5 ? ${et(St[1].ground)} : ${et(St[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${et(Ze)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${et(Ae[0])}, p.y) * step(p.y, ${et(Ae[1])}) * smoothstep(.081, .085, r);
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
  k *= 1. - .42 * exp(-max(${et(At[0])} - p.y, 0.) / .016) * step(p.y, ${et((At[0]+At[1])/2)}) - .20 * exp(-max(p.y - ${et(At[1])}, 0.) / .007) * step(${et((At[0]+At[1])/2)}, p.y);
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
`;var se={value:null},Xt=1.25,ne=.307,Xe=`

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
}`;function Lo(t,o=1024){let a=Me(t,Xe,o,"sod");return a.linked().then(()=>{se.value=a.paint().texture})}var Ye=t=>.8*Math.min(1,5/Math.max(t,.1)),O={x:42.45,z:-12.6},lt={x0:O.x-4.5,x1:O.x+9.5,z0:O.z-12,z1:O.z+12},Yt=Q.log.len/2,X={f:.42,r:.32,w:.28},zt={f:2.6,r:.15,w:.45},Ft=t=>`vec2(${t.f.toFixed(3)}, ${t.r.toFixed(3)})`,Je=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${O.x.toFixed(3)}, ${O.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Yt).toFixed(3)}), vec2(0.0, ${Yt.toFixed(3)})) - ${(Q.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Ft(tt.creel)}), dKit = length(q - ${Ft(tt.kit)});
  float dPath = stationSeg(q, vec2(${X.f}, 0.0), vec2(${zt.f}, ${zt.r})) - ${zt.w};
  vec2 rug = abs(q - ${Ft(ct)}) - vec2(${ct.halfF}, ${ct.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${X.f}, ${-X.r}), vec2(${X.f}, ${X.r})) - ${X.w},
              min(dRug,min(dCreel - ${(Q.creel.w/2+.02).toFixed(3)}, dKit - ${(Q.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,yt=(t,o,a,e,l,n)=>{let c=l-a,h=n-e,i=Math.max(0,Math.min(1,((t-a)*c+(o-e)*h)/(c*c+h*h)));return Math.hypot(t-a-c*i,o-e-h*i)};function Wo(t,o){let a=t-O.x,e=o-O.z,l=yt(a,e,0,-Yt,0,Yt)-Q.log.r-.04,n=Math.hypot(a-tt.creel.f,e-tt.creel.r),c=Math.hypot(a-tt.kit.f,e-tt.kit.r),h=Math.max(Math.abs(a-ct.f)-ct.halfF,Math.abs(e-ct.r)-ct.halfR),i=yt(a,e,X.f,-X.r,X.f,X.r)-X.w;return{things:Math.min(l,n-Q.creel.w/2-.02,h-.08),feet:i,edge:Math.min(l-.75,yt(a,e,X.f,0,zt.f,zt.r)-zt.w,n-.6,c-.8,h-.28,yt(a,e,-2.55,.32,-.08,.58)-.24)}}function Qe(t,o){let a=yt(t,o,X.f,-X.r,X.f,X.r)-X.w,e=yt(t,o,-.21,.55,2.3,-.09)-.18,l=yt(t,o,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(a,e,l)+.08)/.5)))}var to="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",ze="// STATION_ROOT_SCALE";function Go({scene:t,light:o,water:a=.02}){let e=(f,M,E)=>new ut(O.x+f,M,O.z+E),l=[],c=Math.ceil((lt.x1-lt.x0)/.5),h=Math.ceil((lt.z1-lt.z0)/.5),i=Array.from({length:c*h},()=>[]),p=(f,M)=>[Math.floor((f-lt.x0)/.5),Math.floor((M-lt.z0)/.5)];function g(f){let M=f.geometry.attributes.position,E=f.geometry.index;if(!M)return;f.updateWorldMatrix(!0,!1);let b=[new ut,new ut,new ut],w=E?E.count:M.count;for(let T=0;T<w;T+=3){for(let H=0;H<3;H++)b[H].fromBufferAttribute(M,E?E.getX(T+H):T+H).applyMatrix4(f.matrixWorld);let S=Math.min(b[0].x,b[1].x,b[2].x),N=Math.max(b[0].x,b[1].x,b[2].x),k=Math.min(b[0].z,b[1].z,b[2].z),A=Math.max(b[0].z,b[1].z,b[2].z);if(N<lt.x0||S>lt.x1||A<lt.z0||k>lt.z1)continue;let F=l.length;l.push(b.map(H=>[H.x,H.y,H.z]));let[z,R]=p(S,k),[W,C]=p(N,A);for(let H=Math.max(0,z);H<=Math.min(c-1,W);H++)for(let V=Math.max(0,R);V<=Math.min(h-1,C);V++)i[V*c+H].push(F)}}function m(f,M,E=!1){let[b,w]=p(f,M);if(b<0||w<0||b>=c||w>=h)return E?a:null;let T=-1/0,S=1/0,N=a;for(let k of i[w*c+b]){let[A,F,z]=l[k],R=(F[2]-z[2])*(A[0]-z[0])+(z[0]-F[0])*(A[2]-z[2]);if(Math.abs(R)>1e-12){let W=((F[2]-z[2])*(f-z[0])+(z[0]-F[0])*(M-z[2]))/R,C=((z[2]-A[2])*(f-z[0])+(A[0]-z[0])*(M-z[2]))/R,H=1-W-C;W>=-1e-6&&C>=-1e-6&&H>=-1e-6&&(T=Math.max(T,W*A[1]+C*F[1]+H*z[1]))}if(E)for(let W of l[k]){let C=(W[0]-f)**2+(W[2]-M)**2;C<S&&(S=C,N=W[1])}}return T>-1/0?T:E?N:null}let s=(f,M)=>m(f,M,!0),x=(f,M=16777215)=>{let E=new Bt({map:f,color:M,side:pe,fog:!0});return o(E),E},_=(f,M)=>{let E=[],b=[],w=[],T=[],S=new ut,N=new ue;for(let z of M)z.updateMatrixWorld(!0),z.traverse(R=>{if(!R.isMesh)return;let{position:W,normal:C,color:H}=R.geometry.attributes,V=E.length/3,rt=R.material.color;N.getNormalMatrix(R.matrixWorld);for(let I=0;I<W.count;I++)E.push(...S.fromBufferAttribute(W,I).applyMatrix4(R.matrixWorld)),b.push(...S.fromBufferAttribute(C,I).applyMatrix3(N).normalize()),w.push(rt.r*(H?H.getX(I):1),rt.g*(H?H.getY(I):1),rt.b*(H?H.getZ(I):1));for(let I of R.geometry.index.array)T.push(V+I);R.geometry.dispose()});let k=new Vt;k.setIndex(T),k.setAttribute("position",new Nt(E,3)),k.setAttribute("normal",new Nt(b,3)),k.setAttribute("color",new Nt(w,3));let A=x(null);A.vertexColors=!0;let F=new Zt(k,A);return F.name=f,F},v=new de;v.name="fishing_station";async function r(f=null){if(!l.length)return console.warn("station: no turf sampled round the seat"),null;let[{corkFloat:M,FLOAT_TOP:E,AT_REST:b},{picnic:w,picnicSteps:T},{createRodMesh:S,GUIDES:N,rodRadius:k},{logAndCreel:A,seatSteps:F},{TO_SUN:z,GLINT_GLSL:R},{finishGiving:W}]=await Promise.all([Mt(()=>import("./float-ZEGLDOOG.js"),"the float"),Mt(()=>import("./bank-ISQBZIOR.js"),"the picnic"),Mt(()=>import("./rod-mesh-VUBAHLKC.js"),"the rod"),Mt(()=>import("./log-and-creel-3GXHHGTR.js"),"the log"),Mt(()=>import("./glint-QP5YIFMM.js"),"the thread's glint"),Mt(()=>import("./steps-WHUPVZBT.js"),"the station's steps")]),C=f||(()=>{}),H=Te((L,G)=>s(O.x+L,O.z+G),a);v.add(y.seat=A(O,H,o,f&&await W(F(H),f))),await C();let V=S(y.finish);await C(),V.draw((L,G)=>{let B=H.rod.at(L);return G.set(O.x+B.f,B.y,O.z+B.r)});let rt=[[.1,.03],...N.map(L=>[L,k(L)+.004])].map(([L,G])=>{let B=H.rod.at(L);return e(B.f,B.y-G,B.r)}),I=new xe(new Vt().setFromPoints([...rt,...H.line.pts.map(L=>e(L.f,L.y,L.r))]),new ve({color:15920868,transparent:!0,opacity:.8,fog:!0})),mt=e(H.line.pts[0].f,H.line.pts[0].y,H.line.pts[0].r),it=new ut;I.onBeforeRender=(L,G,B)=>{I.material.opacity=Ye(it.setFromMatrixPosition(B.matrixWorld).distanceTo(mt))};{let L=I.geometry,G=L.attributes.position,B=G.count,wt=new Float32Array(B*3),vt=new Float32Array(B),st=new ut,xt=new ut;for(let nt=0;nt<B;nt++)st.fromBufferAttribute(G,Math.max(0,nt-1)),xt.fromBufferAttribute(G,Math.min(B-1,nt+1)),wt.set(xt.sub(st).normalize().toArray(),nt*3),nt&&(vt[nt]=vt[nt-1]+st.fromBufferAttribute(G,nt-1).distanceTo(xt.fromBufferAttribute(G,nt)));L.setAttribute("tang",new re(wt,3)),L.setAttribute("metres",new re(vt,1))}I.material.onBeforeCompile=L=>{L.uniforms.uToSun=z,L.vertexShader=`attribute vec3 tang; attribute float metres; varying vec3 vP, vT; varying float vD;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vP = (modelMatrix * vec4(position, 1.0)).xyz; vT = mat3(modelMatrix) * tang; vD = metres;`),L.fragmentShader=`uniform vec3 uToSun; varying vec3 vP, vT; varying float vD;
`+R+L.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
  { float g_ = threadGlint(vP, vT, vD, 0.0, uToSun); gl_FragColor = vec4(mix(gl_FragColor.rgb * .62, vec3(1.0, .985, .93), g_), mix(gl_FragColor.a * .85, 1.0, g_)); }`)},I.material.customProgramCacheKey=()=>"station-thread-glint";let ft=new Zt(M(20),new Bt({color:16777215})),_t=H.line.pts[1];ft.scale.setScalar(b),ft.position.copy(e(_t.f,_t.y-E*b,_t.r));let pt=V.group.children[0];V.group.remove(pt);let It=_("rod_fittings",[V.group,ft]);await C();for(let L of[pt,It])L.castShadow=!0;pt.frustumCulled=!0,v.add(pt,It,I),y.resting=[pt,It,I];let jt=[],oe=[];for(let L of l){let G=L.map(B=>Qe(B[0]-O.x,B[2]-O.z));if(!(Math.max(...G)<.01&&!L.some(B=>Math.abs(B[0]-O.x)<2.2&&Math.abs(B[2]-O.z)<2.1)))for(let B=0;B<3;B++)jt.push(L[B][0],L[B][1]+.012,L[B][2]),oe.push(G[B])}if(jt.length){let L=new Vt;L.setAttribute("position",new Nt(jt,3)),L.setAttribute("aWorn",new Nt(oe,1)),L.computeVertexNormals();let G=new Bt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});o(G);let B=G.onBeforeCompile,wt=G.customProgramCacheKey.bind(G);G.onBeforeCompile=(st,xt)=>{B.call(G,st,xt),st.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+st.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),Object.assign(st.uniforms,{uStationHour:Wt}),st.fragmentShader=`uniform float uStationHour; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+Gt+`float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+st.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${O.x},${O.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= .12*tread;
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.092,.200,.082)*(.8+.4*wn), sunGone(uStationHour)); diffuseColor.a = mix(diffuseColor.a, mix(.74,.26,atDusk(uStationHour))*max(fringe,tread), sunGone(uStationHour));

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Ft(ct)}) - vec2(${ct.halfF},${ct.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Ft(tt.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));

            float under_ = max(1.-smoothstep(.20,.47,timber+.10*(wn-.5)),1.-smoothstep(.25,.50,.10*(wn-.5)+length(q-${Ft(tt.creel)})));
            diffuseColor.rgb = mix(mix(diffuseColor.rgb,vec3(.095,.185,.060),contact),vec3(.012,.046,.040),under_);
            diffuseColor.a = max(diffuseColor.a,.96*under_);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},G.customProgramCacheKey=()=>wt()+"|worn";let vt=new Zt(L,G);vt.renderOrder=1,v.add(vt)}return await C(),y.picnic=f?await W(T(O,s,H,o),f):w(O,s,H,o),await C(),v.add(y.picnic),t.add(v),y.picnic.updateWorldMatrix(!0,!1),y.layout=H,console.info(`station: seat ${H.seat.y.toFixed(2)} m (${(H.seat.y-s(O.x,O.z)).toFixed(2)} over the turf), log pitched ${(H.log.pitch*57.3).toFixed(1)} deg, net at ${(H.net.up*57.3).toFixed(0)} deg, rod ${(H.rod.pitch*57.3).toFixed(0)} deg, ${l.length} turf triangles`),H}function d(f,M=()=>null){let E=0,b=(w,T)=>{if(!w||w.userData.station)return;w.userData.station=!0;let S=w.onBeforeCompile,N=w.customProgramCacheKey.bind(w);w.onBeforeCompile=(k,A)=>{S.call(w,k,A);for(let[F,z]of T){if(!k.vertexShader.includes(F)){console.warn("station: meadow anchor missing in",w.name||w.type,F);continue}k.vertexShader=k.vertexShader.replace(F,F+z)}k.vertexShader=Je+k.vertexShader,T[0][0]===ze&&k.fragmentShader?.includes("vEntryRest")&&(Object.assign(k.uniforms,{uStationHour:Wt}),k.fragmentShader=`uniform float uStationHour;
`+Gt+k.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${O.x}, ${O.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*(1.-sunGone(uStationHour))*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},w.customProgramCacheKey=()=>N()+"|station",w.needsUpdate=!0,E++};return f.traverse(w=>{if(!w.isMesh)return;let T=w.material?.name||"";if(/blade/i.test(T))for(let S of[w.material,M(w.material)])b(S,[[ze,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[to," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]])}),E}let y={finish:{material:f=>new Bt({...f,fog:!0}),light:o},sampleGround:g,build:r,clearMeadow:d,ground:s,turfAt:m,group:v,layout:null,resting:[],SEAT:O,footprint:{...O,rug:ct,creel:tt.creel}};return y}var eo=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],oo=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),Jt=new Set(eo.filter(t=>!oo.has(t))),Re=[...Jt].map(t=>{let o="LOOK_"+t.toUpperCase();return`#ifndef ${o}
#define ${o}
#endif
`}).join("");var D=.05,$=800,j=720,Y=-12,J=-20,{smoothstep:U}=me,Le=.34;function Rt(t,o){return(o===2?.1:.16)*Math.sin(.38*t+o*2.1)+.05*Math.sin(t*1.05+.7)}function He(t,o){return o===1?.34+.07*Math.sin(t*.5+1):o===2?.68+.09*Math.sin(.45*t+2):.52+.1*Math.sin(.42*t+.4)}var K=1.75,kt=t=>(t-Y)/D-.5,Et=t=>(t-J)/D-.5;function ao(t,o,a,e,l){let{a:n,b:c,u:h,v:i,len:p,s0:g}=t,m=n+p*h,s=c+p*i,x=Math.max(0,Math.floor(kt(Math.min(n,m)-K))),_=Math.min($-1,Math.ceil(kt(Math.max(n,m)+K))),v=Math.max(0,Math.floor(Et(Math.min(c,s)-K))),r=Math.min(j-1,Math.ceil(Et(Math.max(c,s)+K)));for(let d=v;d<=r;d++){let u=J+(d+.5)*D-c;for(let y=x,f=d*$+x;y<=_;y++,f++){let M=Y+(y+.5)*D-n,E=Math.max(0,Math.min(p,M*h+u*i)),b=M-E*h,w=u-E*i,T=b*b+w*w;T>=o[f]||(o[f]===K*K&&l.push(f),o[f]=T,a[f]=u*h-M*i<0?-1:1,e[f]=g+E)}}}function $e(t,o,a,e,l){let n=Math.max(a,Math.min(e,t[o]));t[o]=Math.round(t[o]+(n-t[o])*l)}function ro(t,o,a,e,l,n,c){let h=a-Rt(e,l),i=e*10,p=Math.min(c[0].length-1,Math.floor(i)),g=Math.min(c[0].length-1,p+1),m=c[h<0?0:1],s=m[p]+(m[g]-m[p])*(i-p)-Math.abs(h)+.038+.045*Math.sin(2.3*e+(h<0?1.7:4.1)+l)+.03*Math.sin(3.9*e+(h<0?0:2.6)),x=U(e,0,.5)*(1-U(e,n-2.4,n-.8))*(1-U(Math.abs(a),1.35,1.7));if(x<=0)return;let _=U(s,-.18,.33),v=U(s,.12,.5),r=255*.66*_,d=255*.84*Math.sqrt(_);$e(t,2*o,r*(1-.22*v),r+255*.34*v,x),$e(t,2*o+1,d*(1-.1*v),d+255*(.16*v+.24*U(s,-.6,-.1)*(1-_)),x)}function so(t,o,a,e){let l=Math.ceil(a*10)+1,n=[new Float32Array(l),new Float32Array(l)],c=24,h=1.2/c;for(let i=0,p=0;i<l;i++){let g=Math.min(a-1e-4,i*.1);for(;p<o.length-1&&g>=o[p].s0+o[p].len;)p++;let m=o[p],s=g-m.s0,x=Rt(g,e);for(let _=0;_<2;_++)for(let v=0;v<c;v++){let r=x+(_?1:-1)*(v+.5)*h,d=2*(Math.round(Et(m.b+s*m.v+r*m.u))*$+Math.round(kt(m.a+s*m.u-r*m.v)));.69*t[d]+.31*t[d+1]>255*Le&&(n[_][i]+=h)}}return n.map(i=>i.map((p,g)=>{let m=0,s=0;for(let x=-24;x<=24;x++){let _=Math.exp(-x*x/160);m+=_*i[Math.max(0,Math.min(l-1,g+x))],s+=_}return m/s}))}function no(t,o){let a=new Float32Array($*j).fill(K*K),e=new Float32Array($*j),l=new Float32Array($*j);for(let n of[0,2]){let c=0,h=o[n],i=[],p=h.slice(1).map(([m,s],x)=>{let[_,v]=h[x],r=Math.hypot(m-_,s-v),d=c;return c+=r,{a:_,b:v,u:(m-_)/r,v:(s-v)/r,len:r,s0:d}}),g=so(t,p,c,n);for(let m of p)ao(m,a,e,l,i);for(let m of i){let s=Math.sqrt(a[m]);a[m]=K*K,(s<1.1||t[2*m+1])&&ro(t,m,e[m]*s,l[m],n,c,g)}}}function qe(t){let o=367,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,e=new Float32Array($*j*2);function l(s,x,_,v,r){let d=(s-Y)/D-.5,u=(x-J)/D-.5;for(let y=Math.max(0,Math.ceil(u-11));y<=Math.min(j-1,u+11);y++)for(let f=Math.max(0,Math.ceil(d-11));f<=Math.min($-1,d+11);f++){let M=(f-d)*D,E=(y-u)*D,b=M*_+E*v,w=E*_-M*v,T=1-b*b*20-w*w*64,S=1-b*b*3.45-w*w*5.4,N=2*(y*$+f);T>0&&(e[N]+=r*T*T),S>0&&(e[N+1]+=r*S*S)}}for(let[s,x]of t.entries()){let _=0,v=x.slice(1).map(([u,y],f)=>{let[M,E]=x[f],b=u-M,w=y-E,T=Math.hypot(b,w);return _+=T,{x:M,z:E,u:b/T,v:w/T,start:_-T,end:_}}),r=[132,48,138][s],d=[4.3,3.1,1.35][s];for(let u=0;u<r;u++){let y=u%9===0,f=(a()+a()+a()-1.5)*.78+(y?(u%2?1:-1)*1.13:0),M=6.283*a(),E=.51+.21*a(),b=u%2?1:-1,w=0,T=_-a()**2*d;for(let S=a()*E;S<T;S+=E+.11*(a()-.5)){for(;S>v[w].end;)w++;let N=v[w],k=S-N.start,A=s===1?0:1-U(S,.15,2.2),F=He(S,s)+.3*A,z=f+.19*Math.sin(M+S*1.12)+.13*(a()-.5),R=Rt(S,s)+F*z+b*(.068+.042*a()),W=N.x+k*N.u-R*N.v,C=N.z+k*N.v+R*N.u;l(W,C,N.u,N.v,(y?.72:1)*(1-U(S,T-.85,T))),b=-b}}if(s===0){for(let[u,y,f]of[[3.2,1.6,1],[7.9,2.1,-1],[12.6,1.4,1],[17.5,1.9,-1],[22.8,1.5,1]])if(!(u+y>_-1))for(let M=0;M<16;M++){let E=0,b=M%2?1:-1,w=.1*(a()-.5);for(let T=u+.3*a();T<u+y;T+=.55+.1*a()){for(;T>v[E].end;)E++;let S=v[E],N=T-S.start,k=Math.sin(Math.PI*(T-u)/y),A=Rt(T,s)+f*(.5*He(T,s)+.12+.42*k+w)+b*.07;l(S.x+N*S.u-A*S.v,S.z+N*S.v+A*S.u,S.u,S.v,.34*k),b=-b}}}}let n=new Uint8Array(e.length);for(let s=0;s<e.length;s+=2)e[s+1]&&(n[s]=Math.round(255*(1-Math.exp(-.154*e[s]))),n[s+1]=Math.round(255*(1-Math.exp(-.027*e[s+1]))));no(n,t);for(let s=Math.floor((11-J)/D);s<j;s++){let x=J+(s+.5)*D;for(let _=Math.floor((9-Y)/D);_<(12-Y)/D;_++){let v=Y+(_+.5)*D,r=Ee(v,x);if(!r)continue;let d=2*(s*$+_);n[d]=Math.max(n[d],Math.round(255*.73*r)),n[d+1]=Math.max(n[d+1],Math.round(255*.84*Math.sqrt(r)))}}{let s=t[1],x=0,_=0;for(let v=1;v<s.length;v++)x+=Math.hypot(s[v][0]-s[v-1][0],s[v][1]-s[v-1][1]);for(let v=1;v<s.length;v++){let[r,d]=s[v-1],u=Math.hypot(s[v][0]-r,s[v][1]-d),y=(s[v][0]-r)/u,f=(s[v][1]-d)/u,M=(b,w,T)=>Math.max(0,Math.floor((Math.min(b,b+T*u)-1-w)/D)),E=(b,w,T,S)=>Math.min(S-1,Math.ceil((Math.max(b,b+T*u)+1-w)/D));for(let b=M(d,J,f);b<=E(d,J,f,j);b++)for(let w=M(r,Y,y);w<=E(r,Y,y,$);w++){let T=Y+(w+.5)*D-r,S=J+(b+.5)*D-d,N=Math.max(0,Math.min(u,T*y+S*f)),k=S*y-T*f,A=T*y+S*f-N,F=_+N,z=Math.hypot(k-Rt(F,1),A),R=(1-U(z,.04,.27+.05*Math.sin(F*.9+1)+.03*Math.sin(F*2.7)))*(1-U(F,x-2.5,x-1.9));if(R<=0)continue;let W=2*(b*$+w);n[W]=Math.max(n[W],Math.round(255*.66*R)),n[W+1]=Math.max(n[W+1],Math.round(255*.84*Math.sqrt(R)))}_+=u}}De(t,(s,x)=>{n[2*s]=Math.max(n[2*s],Math.round(255*.66*x)),n[2*s+1]=Math.max(n[2*s+1],Math.round(255*.84*Math.sqrt(x)))}),e=null;let c=co(n,t),h=new Ot(c,$,j,Dt);h.minFilter=h.magFilter=qt,h.needsUpdate=!0;let i=new gt(Y,J,D*$,D*j);function p(s,x,_=0){let v=(s-Y)/D-.5,r=(x-J)/D-.5,d=Math.floor(v),u=Math.floor(r);if(d<0||u<0||d>=$-1||u>=j-1)return 0;let y=(u*$+d)*2+_,f=y+2*$;return((n[y]*(1-v+d)+n[y+2]*(v-d))*(1-r+u)+(n[f]*(1-v+d)+n[f+2]*(v-d))*(r-u))/255}function g(s,x){let _=Math.max(0,Math.min($-1.001,(s-Y)/D-.5)),v=Math.max(0,Math.min(j-1.001,(x-J)/D-.5)),r=Math.floor(_),d=Math.floor(v),u=4*(d*$+r)+2,y=u+4*$,f=_-r,M=v-d;return(((c[u]*(1-f)+c[u+4]*f)*(1-M)+(c[y]*(1-f)+c[y+4]*f)*M)/255-.5)*2*Ct}function m(s){for(let x=1;x<j-2;x++)for(let _=1,v=4*(x*$+1)+2;_<$-2;_++,v+=4){let r=c[v]-127.5,d=c[v+4]-127.5,u=c[v+4*$]-127.5;if(r<0==d<0&&r<0==u<0)continue;let y=r<0!=d<0,f=y?r/(r-d):r/(r-u),M=Y+(_+.5+(y?f:0))*D,E=J+(x+.5+(y?0:f))*D,b=g(M+.05,E)-g(M-.05,E),w=g(M,E+.05)-g(M,E-.05),T=Math.hypot(b,w);T>.02&&s(M,E,b/T,w/T)}}return{texture:h,frame:i,sample:p,edge:g,rims:m}}var Ct=.36,Qt=(t,o)=>{let a=Math.imul(t,374761393)+Math.imul(o,668265263)|0;return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296};function bt(t,o){let a=Math.floor(t),e=Math.floor(o),l=U(t-a,0,1),n=U(o-e,0,1),c=(h,i,p)=>h+(i-h)*p;return c(c(Qt(a,e),Qt(a+1,e),l),c(Qt(a,e+1),Qt(a+1,e+1),l),n)}function co(t,o){let a=$*j,e=new Uint8Array(a),l=r=>.69*t[2*r]+.31*t[2*r+1]-255*Le;for(let r=0;r<a;r++)e[r]=l(r)>0?1:0;let n=new Uint8Array(a);for(let r=0;r<a;r++){if(!t[2*r+1]||n[r])continue;let d=e[r],u=[r];n[r]=1;let y=!1;for(let f=0;f<u.length;f++)for(let M of[-1,1,-$,$]){let E=u[f]+M;if(!(E<0||E>=a)){if(!t[2*E+1]){y=!0;continue}!n[E]&&e[E]===d&&(n[E]=1,u.push(E))}}if(u.length<(d?160:60)&&(d||!y))for(let f of u)e[f]=2+(d?0:1)}let c=Math.fround(Ct+.3),h=Math.fround((c/D)**2),i=new Float32Array(a).fill(h),p=Math.ceil(c/D),g=r=>e[r]===1||e[r]===3,m=[];for(let r=2;r<j-2;r++)for(let d=2,u=r*$+2;d<$-2;d++,u++)if(!(!t[2*u+1]&&!t[2*u+3]&&!t[2*(u+$)+1]))for(let y of[1,$]){if(g(u)===g(u+y))continue;let f=Math.abs(l(u)),M=Math.abs(l(u+y)),E=e[u]<2&&e[u+y]<2?f/Math.max(f+M,1e-6):.5,b=d+(y===1?E:0),w=r+(y===1?0:E);for(let T=Math.max(2,Math.ceil(w-p));T<=Math.min(j-3,w+p);T++){let S=(T-w)*(T-w),N=Math.sqrt(Math.max(0,p*p-S));for(let k=Math.max(2,Math.ceil(b-N)),A=T*$+k;k<=Math.min($-3,b+N);k++,A++){let F=(k-b)*(k-b)+S;F<i[A]&&(i[A]===h&&m.push(A),i[A]=F)}}}for(let r=0;r<a;r++){let d=i[r]===h?c:Math.sqrt(i[r])*D;i[r]=g(r)?d:-d}let{ways:s,bench:x}=fo(o),_=i.slice();for(let r=0;r<2;r++)for(let[d,u,y]of[[i,_,1],[_,i,$]])for(let f of m)u[f]=.375*d[f]+.25*(d[f-y]+d[f+y])+.0625*(d[f-2*y]+d[f+2*y]);for(let r of m)x[r]>-9&&(i[r]=.06*i[r]+.94*x[r]);for(let r of m){let d=Y+(r%$+.5)*D,u=J+(Math.floor(r/$)+.5)*D;Math.abs(i[r])<c-.02&&(i[r]+=(x[r]>-9?.55:1)*(.115*(bt(d*1.55+3,u*1.55)-.5)+.085*(bt(d*3.7,u*3.7+9)-.5)+.045*(bt(d*7.3+5,u*7.3)-.5))-(x[r]>-9?.25:1)*(.045+.15*U(bt(d*.83+17,u*.83+5),.44,.7))-(x[r]>-9?.13:.05)*U(bt(d*1.9+31,u*1.9+11),.48,.86)+(x[r]>-9?.35:1)*(.05+.15*(bt(d*.31+41,u*.31+7)-.5+.45*(bt(d*.67+13,u*.67+29)-.5)))),x[r]>-9&&(i[r]=Math.max(i[r],x[r]-.045))}{let r=o[0],d=[];for(let u=1;u<r.length;u++){let[y,f]=r[u-1],[M,E]=r[u];Math.max(f,E)>7.9&&Math.min(f,E)<13.7&&d.push([y,f,M-y,E-f])}for(let u of m){let y=Y+(u%$+.5)*D,f=J+(Math.floor(u/$)+.5)*D;if(f<7.9||f>13.7||y<9.2||y>11.8)continue;let M=9;for(let[b,w,T,S]of d){let N=Math.max(0,Math.min(1,((y-b)*T+(f-w)*S)/(T*T+S*S)));M=Math.min(M,Math.hypot(y-b-T*N,f-w-S*N))}let E=U(f,7.9,8.5)*(1-U(f,13.3,13.7));E>0&&(i[u]=Math.max(i[u],(.26+.025*Math.sin(f*5.1)-M)*E-(1-E)*9))}}De(o,(r,d,u,y)=>{i[r]=y?i[r]+(u-i[r])*y:Math.max(i[r],u)});let v=new Uint8Array(4*a);for(let r=0;r<a;r++)v[4*r]=t[2*r],v[4*r+1]=t[2*r+1],v[4*r+2]=Math.round(255*Math.max(0,Math.min(1,.5+i[r]/(2*Ct)))),v[4*r+3]=s[r];return v}function De(t,o){let a=(h,i,p,g,m)=>{for(let s=Math.ceil(Et(p));s<=Et(g);s++)for(let x=Math.ceil(kt(h));x<=kt(i);x++)m(s*$+x,Y+(x+.5)*D,J+(s+.5)*D)};a(.9,4.6,-2.8,.1,(h,i,p)=>{let g=.6436*i-.7654*(p+1)-2.23,m=.7654*i+.6436*(p+1);if(m<1.02||m>3)return;let s=Math.min(.67-.33*U(m,1.36,2.45)+.035*Math.sin(5.3*m+(g<0?1.2:4))-Math.abs(g),2.95-m);s>-.3&&o(h,U(s,-.16,.16),s,0)});let e=t[2],l=0,n=e.reduce((h,[i,p],g)=>g?h+Math.hypot(i-e[g-1][0],p-e[g-1][1]):0,0),c=new Map;for(let h=1;h<e.length;h++){let[i,p]=e[h-1],g=Math.hypot(e[h][0]-i,e[h][1]-p),m=(e[h][0]-i)/g,s=(e[h][1]-p)/g;l+g>n-4.2&&a(Math.min(i,i+g*m)-1.1,Math.max(i,i+g*m)+1.1,Math.min(p,p+g*s)-1.1,Math.max(p,p+g*s)+1.1,(x,_,v)=>{let r=_-i,d=v-p,u=Math.max(0,Math.min(g,r*m+d*s)),y=Math.hypot(r-u*m,d-u*s),f=c.get(x);y<1.1&&!(f&&f[0]<=y)&&c.set(x,[y,l+u,d*m-r*s])}),l+=g}for(let[h,[i,p,g]]of c){let m=U(p,n-4,n-3);if(m>0){let s=.37+.03*Math.sin(2.1*p)+.02*Math.sin(5.3*p+(g<0?1:3))-i;o(h,m*U(s,-.16,.16),s,m)}}}var io=(t,o)=>(.245+.055*Math.sin(t*.9+1)+.02*Math.sin(t*2.7))*(1-.54*U(t,o-10,o-3.6));function fo(t){let o=new Float32Array($*j).fill(K*K),a=new Uint8Array($*j),e=new Float32Array($*j).fill(-10),l=new Float32Array(2*$*j);for(let[n,c]of t.entries()){let h=0,i=c.reduce((p,[g,m],s)=>s?p+Math.hypot(g-c[s-1][0],m-c[s-1][1]):0,0);for(let p=1;p<c.length;p++){let[g,m]=c[p-1],s=Math.hypot(c[p][0]-g,c[p][1]-m),x=(c[p][0]-g)/s,_=(c[p][1]-m)/s,v=g+s*x,r=m+s*_,d=[x*x-_*_,2*x*_],u=Math.max(0,Math.floor(kt(Math.min(g,v)-K))),y=Math.min($-1,Math.ceil(kt(Math.max(g,v)+K))),f=Math.max(0,Math.floor(Et(Math.min(m,r)-K))),M=Math.min(j-1,Math.ceil(Et(Math.max(m,r)+K)));for(let E=f;E<=M;E++)for(let b=u,w=E*$+u;b<=y;b++,w++){let T=Y+(b+.5)*D-g,S=J+(E+.5)*D-m,N=Math.max(0,Math.min(s,T*x+S*_)),k=(T-N*x)**2+(S-N*_)**2;if(k<K*K){let A=((1-k/(K*K))/(k+.03))**2*(n===1?U(h+N,.3,2.8):1);l[2*w]+=A*d[0],l[2*w+1]+=A*d[1]}if(k<o[w]){o[w]=k;let A=h+N;e[w]=n===1&&A>.9?io(A,i)-Math.hypot(S*x-T*_-Rt(A,1),T*x+S*_-N+Math.max(0,A-i+2.6)):-10}}h+=s}}for(let n=0;n<a.length;n++)(l[2*n]||l[2*n+1])&&(a[n]=Math.round((.5*Math.atan2(l[2*n+1],l[2*n])/Math.PI+1)%1*255));return{ways:a,bench:e}}var te=(t,o,a)=>{let e=Math.imul(t,374761393)+Math.imul(o,668265263)+Math.imul(a,1274126177)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Ht=(t,o,a)=>{let e=Math.floor(t),l=Math.floor(o),n=t-e,c=o-l,h=n*n*(3-2*n),i=c*c*(3-2*c),p=(g,m,s)=>g+(m-g)*s;return p(p(te(e,l,a),te(e+1,l,a),h),p(te(e,l+1,a),te(e+1,l+1,a),h),i)};function po(t,o){let a=.7*Ht(.16*t+.077*o,.16*o-.077*t,1)+.22*Ht(.61*t-.34*o,.61*o+.34*t,2)+.08*Ht(.9*t+1.25*o,.9*o-1.25*t,3);return[Math.min(1,Math.max(0,(a-.5)*1.8+.5)),Ht(.31*t-.2*o,.31*o+.2*t,4)]}var $t=[25.7,-.95,3.85],Be=[[24.14,-1.56,.13],[24.47,-1.93,.1],[24.33,-1.27,.08],[24.66,-1.58,.07],[23.93,-1.97,.06],[23.72,.12,.1],[23.9,-.05,.08],[23.5,-.05,.06],[23.92,.31,.05],[25.02,1.02,.09],[24.86,.9,.07],[25.27,.86,.05]],Oe={r:$t[2]+.2+.12+.01,slope:1.7*(1-.62)-.01};function lo(t,o){let a=t-$t[0],e=o-$t[1],l=(.8*a+.6*e)/1.9,n=.8*e-.6*a,c=Math.atan2(n,l),h=(x,_,v)=>v*Math.exp(-(((c-x)/_)**2)),i=$t[2]+.2*Math.sin(7*c+.4)+.12*Math.sin(13*c+2)-h(1.62,.2,1.05)-h(.72,.34,.85)-h(2.8,.22,.8),p=Math.hypot(l,n)-i,g=-1/0;for(let x=0;x<Be.length;x++){let[_,v,r]=Be[x],d=t-_,u=o-v;g=Math.max(g,r*(1+.18*Math.sin(3*Math.atan2(u,d)+2*x))-Math.hypot(d,u))}let m=Math.min(1,h(1.62,.2,1)+h(.72,.34,1)+h(2.8,.22,1)),s=1.7*(1-.62*m);return Math.max(s*p,.75*g)}function ho(t,o){let a=.866*t+.5*o,e=.866*o-.5*t,l=e+1.5*Math.sin(.13*a+.6)+.5*Math.sin(.41*a+.25*e),n=Math.round(l/8.4),c=Math.abs(l-8.4*n),h=Math.min(1.5,c-1.7-.62*Math.sin(.17*a+2.1*n+.9)),i=t-$t[0],p=o-$t[1],g=Math.hypot((.8*i+.6*p)/1.9,.8*p-.6*i)-Oe.r;return .5+.5*Math.max(-1.5,g>0&&Oe.slope*g>h+1e-6?h:Math.min(h,lo(t,o)))}function mo(t,o){let a=Math.min(1,Math.max(0,(ho(t,o)-.4)/.2));return a*a*(3-2*a)}var P=2.25;function jo(t,o){return .215*(.7+.5*po(t,o)[0])*(.85+.15*mo(t,o))}var Ko=1.02,We=(t,o)=>.62*(Ht(.23*t+.11*o,.23*o-.11*t,1)-.5)+.38*(Ht(.61*t-.34*o,.61*o+.34*t,2)-.5);var uo=[{at:[[4.3,-.45],[5.55,-3.2],[7.4,-6.15],[9.05,-7.55]],half:.42,most:.54},{at:[[9.26,-7.75],[11.4,-7.32],[13.58,-6.88]],half:.5,most:.48},{at:[[23.3,-.45],[25.05,-1.3],[26.15,-1.58]],half:.42,most:.54}],q=t=>t.toFixed(3),vo=([t,o])=>`d_=min(d_,trailSeg(q_,vec2(${q(t[0])},${q(t[1])}),vec2(${q(o[0])},${q(o[1])})));`,xo=({at:t,half:o,most:a})=>{let e=t.slice(1).map((c,h)=>vo([t[h],c])).join(""),l=t[0],n=t[t.length-1];return`  { float d_=1e3;${e} float e_=min(length(p-vec2(${q(l[0])},${q(l[1])})),length(p-vec2(${q(n[0])},${q(n[1])})));
    float w_=${q(o)}*(.70+.60*gpNoise(p*.70+17.)); float c_=1.-smoothstep(0.,w_,d_+.06*(gpNoise(p*8.5+3.)-.5));
    w=max(w,${q(a)}*c_*smoothstep(.05,1.,e_)*(.32+.68*smoothstep(.28,.70,gpNoise(p*.95+11.)+.35*(gpNoise(p*2.8+4.)-.5)))); }`},Ge=Ne+`
float trailSeg(vec2 p,vec2 a,vec2 b){ vec2 ab=b-a; float t=clamp(dot(p-a,ab)/dot(ab,ab),0.,1.); return length(p-a-ab*t); }
float lawnWear(vec2 p){
  float w=benchWear(p);
  { vec2 d_=p-vec2(${at.at.map(q)}), r_=vec2(dot(d_,vec2(${at.along.map(q)})),dot(d_,vec2(${at.front.map(q)})));
    w=max(w,.50*(1.-smoothstep(.85,2.1,length(vec2(r_.x/${q(at.scuff.along)},(r_.y-${q(at.scuff.z)})/${q(at.scuff.front)}))+.35*(gpNoise(p*3.1+8.)-.5)))); }
  vec2 q_=p+.28*vec2(gpNoise(p*.55+31.)-.5,gpNoise(p*.55+47.)-.5)+.07*vec2(gpNoise(p*2.3+5.)-.5,gpNoise(p*2.3+13.)-.5);
${uo.map(xo).join(`
`)}
  return w;
}
`,Ce=`
float sitBox(vec2 q,vec2 h,float r){ vec2 d=abs(q)-h; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
float lawnSit(vec2 p){ float o=0.;
  { vec2 d=p-vec2(${q(at.at[0])},${q(at.at[1])}); vec2 q=vec2(dot(d,vec2(${q(at.along[0])},${q(at.along[1])})),dot(d,vec2(${q(at.front[0])},${q(at.front[1])}))-.17);
    float e=sitBox(q,vec2(.98,.24),.06); if(e<.70)o=max(o,.78*(1.-smoothstep(-.22,.62,e))); }
  { vec2 d=p-vec2(${q(O.x)},${q(O.z)}); float r=clamp(d.y,${q(-Q.log.len/2)},${q(Q.log.len/2)}), e=length(vec2(d.x,d.y-r))-${q(Q.log.r)};
    if(e<.60)o=max(o,.72*(1.-smoothstep(-.10,.50,e)));
    vec2 c=d-vec2(${q(tt.creel.f)},${q(tt.creel.r)}); e=sitBox(c,vec2(${q(Q.creel.w/2-.04)},${q(Q.creel.d/2-.04)}),.04); if(e<.45)o=max(o,.62*(1.-smoothstep(-.08,.38,e)));
    c=d-vec2(${q(tt.kit.f)},${q(tt.kit.r)}); e=sitBox(c,vec2(${q(Q.kit.w/2-.05)},${q(Q.kit.d/2-.05)}),.05); if(e<.50)o=max(o,.62*(1.-smoothstep(-.08,.42,e))); }
${St.map(t=>`  { float e=length(p-vec2(${q(t.foot[0])},${q(t.foot[2])}))-.055; if(e<.40)o=max(o,.50*(1.-smoothstep(-.02,.34,e))); }`).join(`
`)}
  return o; }
`;var ia=Jt.has("ground"),Ie=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],je=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Ke=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function go(t,{N:o,x0:a,z0:e,cw:l,ch:n}){let h=7.839999999999999;for(let i of[Ie,Ke,je])for(let p=1;p<i.length;p++){let[g,m]=i[p-1],[s,x]=i[p],_=s-g,v=x-m,r=_*_+v*v,d=Math.max(0,Math.floor((Math.min(g,s)-2.8-a)/l)),u=Math.min(o-1,Math.ceil((Math.max(g,s)+2.8-a)/l)),y=Math.max(0,Math.floor((Math.min(m,x)-2.8-e)/n)),f=Math.min(o-1,Math.ceil((Math.max(m,x)+2.8-e)/n));for(let M=y;M<=f;M++){let E=e+M*n-m;for(let b=d;b<=u;b++){let w=a+b*l-g,T=Math.max(0,Math.min(1,(w*_+E*v)/r)),S=w-T*_,N=E-T*v,k=S*S+N*N;if(k>=h)continue;let A=(M*o+b)*4;t[A]=Math.max(t[A],Math.round(255*(1-dt(1.6,2.8,Math.sqrt(k)))))}}}}var dt=(t,o,a)=>{let e=Math.min(Math.max((a-t)/(o-t),0),1);return e*e*(3-2*e)};function _o(t,o){let a=Math.sin(t*127.1+o*311.7)*43758.5453;return a-Math.floor(a)}function ce(t,o,a,e=0,l=0){let{N:n,x0:c,z0:h,cw:i,ch:p}=t;function g(_,v,r,d){let u=new Int32Array(n),y=new Float64Array(n),f=Math.floor(_*r+d);for(let M=0;M<n;M++){let E=(_+M*v)*r+d,b=Math.floor(E),w=E-b;u[M]=b-f,y[M]=w*w*(3-2*w)}return{first:f,index:u,weight:y,n:u[n-1]+2}}let m=g(c,i,o,e),s=g(h,p,a,l),x=new Float64Array(m.n*s.n);for(let _=0;_<s.n;_++)for(let v=0;v<m.n;v++)x[v+_*m.n]=_o(m.first+v,s.first+_);return(_,v)=>{let r=m.index[_]+s.index[v]*m.n,d=m.weight[_],u=s.weight[v],y=x[r]*(1-d)+x[r+1]*d,f=x[r+m.n]*(1-d)+x[r+m.n+1]*d;return y*(1-u)+f*u}}var Pt={x:-1.72,z:-4.41,half:[6.41,3.51],turn:[.644,.765]};function Pe(t,o){let a=t-Pt.x,e=o-Pt.z,[l,n]=Pt.turn,c=-(a*.866+e*.5)/Math.max(Math.hypot(a,e),.01);if(c<=0)return 0;let h=Math.hypot(Math.max(Math.abs(a*l-e*n)-Pt.half[0],0),Math.max(Math.abs(a*n+e*l)-Pt.half[1],0));return dt(0,.5,c)*(1-dt(6,14,h))}function wo({N:t,cw:o,ch:a,h:e},l,n,c){let h=(o+a)*.25,i=Math.max(o,a);for(let p=0,g=0;p<t;p++)for(let m=0;m<t;m++,g++){let s=c[g]-n[g],x=Math.abs(s),_=s-Math.sign(s)*Math.min(h,x*.5);if(x<2*i&&m>0&&m<t-1&&p>0&&p<t-1){let v=(e[g+1]-e[g-1])/(2*o),r=(e[g+t]-e[g-t])/(2*a),d=Math.sqrt(v*v+r*r);if(d>.001){let u=Math.max(-x,Math.min(x,(l-e[g])/d));_+=(u-_)*(1-dt(i,2*i,x))}}c[g]=Math.max(-8,Math.min(8,_))}return c}function fa(t,o=.02,a={}){let{N:e,x0:l,z0:n,cw:c,ch:h,h:i}=t,p=Math.hypot(c,h),g=N=>{let k=new Float32Array(e*e);for(let A=0;A<e*e;A++)k[A]=N(A)?1e9:0;for(let A=0;A<e;A++)for(let F=0;F<e;F++){let z=A*e+F;if(!k[z])continue;let R=k[z];F>0&&(R=Math.min(R,k[z-1]+c)),A>0&&(R=Math.min(R,k[z-e]+h),F>0&&(R=Math.min(R,k[z-e-1]+p)),F<e-1&&(R=Math.min(R,k[z-e+1]+p))),k[z]=R}for(let A=e-1;A>=0;A--)for(let F=e-1;F>=0;F--){let z=A*e+F;if(!k[z])continue;let R=k[z];F<e-1&&(R=Math.min(R,k[z+1]+c)),A<e-1&&(R=Math.min(R,k[z+e]+h),F<e-1&&(R=Math.min(R,k[z+e+1]+p)),F>0&&(R=Math.min(R,k[z+e-1]+p))),k[z]=R}return k},m=g(N=>i[N]>o),s=g(N=>!(i[N]>o)),x=wo(t,o,m,s),_=new Uint8Array(e*e*4);go(_,t);let v=ce(t,.075,.15,1.3,2.1),r=ce(t,.17,.3,5,9),d=Jt.has("band")?ce(t,.3,.3):null,u=Math.max(1,Math.round(1.12/c)),y=Math.max(1,Math.round(.65/h)),f=e+u,M=new Float32Array(f*(e+y)).fill(9),E=(N,k)=>{let A=k*f+N;return M[A]<9?M[A]:M[A]=We(l+N*c,n+k*h)},b=(N,k)=>Math.max(-.17,Math.min(.12,.95*(E(N,k)-E(N+u,k+y))+.18*E(N,k)));for(let N=0;N<e;N++)for(let k=0;k<e;k++){let A=N*e+k,F=l+k*c,z=n+N*h,R=Math.max(k-1,0),W=Math.min(k+1,e-1),C=Math.max(N-1,0),H=Math.min(N+1,e-1),V=(i[N*e+W]-i[N*e+R])/((W-R)*c),rt=(i[H*e+k]-i[C*e+k])/((H-C)*h),I=Math.sqrt(V*V+1+rt*rt),mt=(-V*.84+.242-rt*.485)/I,it=Math.min(Math.max(1+.85*(mt/.242-1),.75),1.3);it=1+(it-1)*(1-Pe(F,z));let ft=.62*(v(k,N)-.5)+.38*(r(k,N)-.5);if(ft=Math.tanh(4*ft)*.5,it*=1+.3*ft,m[A]&&(it*=(1.08-.23*dt(2.5,9,m[A]))*(1+b(k,N)*(1-Pe(F,z)))),d){let B=Math.hypot(15.3,5.4),wt=((F-11.5)*15.3+(z- -7.7)*5.4)/(B*B),vt=-5.4/B,st=15.3/B,xt=(F-11.5)*vt+(z- -7.7)*st+2.5*(d(k,N)-.5),nt=dt(-1,1.5,xt)*(1-dt(4,14,xt))*dt(-.1,.1,wt)*(1-dt(.92,1.12,wt));it*=1-.52*nt}let _t=Math.min(1,Math.max(0,.5+(it-1)/.84));_[A*4+1]=Math.round(Math.min(m[A]/6,1)*255),_[A*4+2]=Math.round(_t*255),_[A*4+3]=Math.round((.5+x[A]/16)*255)}let w=new Ot(_,e,e,Dt,ae);w.magFilter=qt,w.minFilter=qt,w.generateMipmaps=!1,w.wrapS=w.wrapT=le,w.flipY=!1,w.needsUpdate=!0;let T=new gt(l-.5*c,n-.5*h,e*c,e*h),S=qe([Mo,yo,bo]);return{tex:w,wear:S,uniforms:{uTurf:{value:null},uBladeUp:{value:1.6},uLateSun:ge,uHourAt:Wt,uSodTile:se,uBedTile:we.bed,uTread:{value:S.texture},uTreadFrame:{value:S.frame},uWalkStones:{value:null},uWalkStoneBox:{value:new gt(0,0,1,1)},uTreeFoot:{value:new Kt(a.trunk?.[0]??-1e3,a.trunk?.[2]??-1e3)},uStoneFrame:{value:new gt},uStoneHalf:{value:new Kt},uHomeFrame:{value:new gt},uHomeHalf:{value:new Kt},uGround:{value:w},uGroundBox:{value:T}}}}function fe(t){let o=[];for(let a=0;a+1<t.length;a++){let e=t[Math.max(a-1,0)],l=t[a],n=t[a+1],c=t[Math.min(a+2,t.length-1)],h=Math.max(1,Math.ceil(Math.hypot(n[0]-l[0],n[1]-l[1])/.8));for(let i=0;i<h;i++){let p=i/h,g=p*p,m=g*p;o.push([0,1].map(s=>.5*(2*l[s]+(-e[s]+n[s])*p+(2*e[s]-5*l[s]+4*n[s]-c[s])*g+(-e[s]+3*l[s]-3*n[s]+c[s])*m)))}}return o.push(t[t.length-1]),o}var Mo=fe(Ie),yo=fe(Ke),bo=fe(je),pa=Re,ko={x:[3.04,6.36],z:[.8,1.62]},Eo={x:[.44,1.3],z:[.8,1.35]},Ue=({x:t,z:o})=>`min(min(h_.x-(${t[0].toFixed(2)}),${t[1].toFixed(2)}-h_.x),min(${o[1].toFixed(2)}-h_.y,h_.y-${(o[0]-.4).toFixed(2)}))`,la=_e+`
#define WALK_REACH ${(2*Ct).toFixed(3)}
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox; uniform float uLateSun,uHourAt;
${Gt}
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


float bedLine(vec2 p){ vec2 h_=vec2(.6436*p.x-.7654*(p.y+1.),.7654*p.x+.6436*(p.y+1.)); return max(${Ue(ko)},${Ue(Eo)})-(.08+.05*(gpNoise(h_*4.7+19.)-.5)+.025*(gpNoise(h_*13.+3.)-.5)); }
float bedBand(vec2 p,float b){ return b-(.13+.05*(gpNoise(p*9.3+27.)-.5)); }
vec3 bedEarth(vec3 c,vec2 p){ float b_=bedLine(p); if(b_<-.05)return c;
  float l_=dot(c,vec3(.2126,.7152,.0722)), cr_=gpNoise(p*52.+5.)*.6+.4*gpNoise(p*130.+9.), cl_=smoothstep(.58,.78,gpNoise(p*27.+41.))*gpNoise(p*71.+2.);
  float in_=smoothstep(-.026,.006,b_+.022*(cr_-.5))*(1.-.40*smoothstep(-.012,.04,bedBand(p,b_)+.02*(cr_-.5)));
  return mix(c,l_*vec3(1.36,.88,.58)*(.40+.52*cr_)*(1.+1.1*cl_),in_); }
${Ge}${Ce}#ifndef TURF_VIBE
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


  float leaf_=1.-smoothstep(.009,.032,w), dabs_=smoothstep(.007,.016,w)*(1.-smoothstep(.026,.10,w)), lod=log2(max(w,1e-5)*${(.52*1024/Xt).toFixed(1)}); vec2 got=vec2(0.);
  if(leaf_>.01){
    vec3 a=textureLod(uSodTile,vec2(${Math.sin(P).toFixed(4)}*p.x-(${Math.cos(P).toFixed(4)})*p.y,${Math.cos(P).toFixed(4)}*p.x+${Math.sin(P).toFixed(4)}*p.y)/${Xt.toFixed(2)},lod).rgb;
    got=leaf_*(a.rb-vec2(${ne.toFixed(3)},.5));
  }
  if(dabs_>.01){ float bend=gpNoise(p*.31+4.), some=smoothstep(.26,.60,gpNoise(p*.62+vec2(23.,7.))); vec2 b=p+1.9*(bend-.5)*vec2(${Math.sin(P+.3).toFixed(4)},${(-Math.cos(P+.3)).toFixed(4)});
    got.x+=.80*dabs_*(.35+.65*some)*(textureLod(uSodTile,vec2(${Math.sin(P+.3).toFixed(4)}*b.x-(${Math.cos(P+.3).toFixed(4)})*b.y,${Math.cos(P+.3).toFixed(4)}*b.x+${Math.sin(P+.3).toFixed(4)}*b.y)/${(Xt*4.3).toFixed(2)}+.11,lod-2.1).r-${ne.toFixed(3)}); }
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

float duskLoose(vec2 p){ return smoothstep(.27,.55,gpNoise(vec2(dot(p,vec2(${Math.cos(P).toFixed(3)},${Math.sin(P).toFixed(3)}))*.55,dot(p,vec2(${(-Math.sin(P)).toFixed(3)},${Math.cos(P).toFixed(3)}))*1.35)+27.)); }
vec3 sodDusk(vec2 p,vec3 c){ float dusk_=atDusk(uHourAt); if(dusk_<.003||c.g<c.r)return c; float l=dot(c,vec3(.2126,.7152,.0722)), loose=duskLoose(p), deep_=1.-smoothstep(.05,.20,l);
  return mix(c*(1.+dusk_*deep_*(.72+.55*loose)*smoothstep(.008,.034,l)),vec3(.34,.33,.44)*(.35+3.*l),.26*dusk_*loose*smoothstep(.040,.085,l)*deep_); }
vec3 turfAir(vec2 p,float m){ float rim=smoothstep(.42,.92,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-.75*fullNight(uHourAt)); return mix(mix(vec3(.93,.945,.90),vec3(1.,.97,.86),greenSun(p)),mix(mix(vec3(1.34,1.34,1.72),vec3(1.12,1.08,1.16),greenSun(p)),mix(vec3(.96,1.03,1.48),vec3(.94,.96,.96),greenSun(p)),m),rim); }
#ifndef TURF_THIN
#define TURF_THIN 0.
#endif

vec2 bankLie(vec2 p){ vec2 e=(p-vec2(14.,-1.))*vec2(.0357,.0588); vec2 q=vec2(atan(e.y,e.x),length(e))*22.; q=vec2(q.x-.35*q.y,1.45*q.y); return vec2(${Math.sin(P).toFixed(4)}*q.x+(${Math.cos(P).toFixed(4)})*q.y,${Math.sin(P).toFixed(4)}*q.y-(${Math.cos(P).toFixed(4)})*q.x); }
float walkEdge(vec2 p);



vec3 bladeMass(vec2 p,float w){
  vec2 ax_=vec2(${Math.cos(P).toFixed(4)},${Math.sin(P).toFixed(4)}), q_=vec2(dot(p,ax_),dot(p,vec2(-ax_.y,ax_.x))+.95*gpNoise(p*.40+vec2(9.,2.))+.16*gpNoise(p*1.9+vec2(4.,17.)));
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


  float close_=1.-smoothstep(.007,.017,w), edge_=TURF_THIN*smoothstep(.62,.78,length((p-vec2(14.,-1.))*vec2(.0357,.0588)))*(1.-smoothstep(.60,.80,abs(dot(normalize(p-vec2(14.,-1.)+1e-4),vec2(${Math.cos(P).toFixed(4)},${Math.sin(P).toFixed(4)}))))); vec2 leaf=vec2(0.);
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
  c*=1.-.50*fullNight(uHourAt)*smoothstep(-.12,.08,lawn.g)*(1.-smoothstep(.0095,.026,pixel))*(1.-smoothstep(.02,.20,worn))*(1.-aloft_)*(1.-.60*smoothstep(-.60,-.20,walkEdge(p)));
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
`,ht=.05,Ut=.4,ie=.2;function ha(t){let a=Math.min(...t.map(p=>p.x))-.5,e=Math.min(...t.map(p=>p.z))-.5,l=Math.ceil((Math.max(...t.map(p=>p.x))+.5-a)/ht),n=Math.ceil((Math.max(...t.map(p=>p.z))+.5-e)/ht),c=new Uint8Array(l*n*4),h=Ut-.001;for(let p of t){let g=Math.min(ie,p.reach??p.r*1.3),m=Math.max(0,Math.floor((p.x-h-a)/ht)),s=Math.min(l-1,Math.floor((p.x+h-a)/ht)),x=Math.max(0,Math.floor((p.z-h-e)/ht)),_=Math.min(n-1,Math.floor((p.z+h-e)/ht));for(let v=x;v<=_;v++)for(let r=m;r<=s;r++){let d=a+(r+.5)*ht,u=e+(v+.5)*ht,y=p.x-d,f=p.z-u;if(Math.abs(y)>h||Math.abs(f)>h)continue;let M=(v*l+r)*4,E=(w,T)=>w-T-(w<.036?.5:0),b=E(Math.hypot(y,f),g);if(c[M+2]){let w=(c[M]/255*2-1)*Ut,T=(c[M+1]/255*2-1)*Ut;if(E(Math.hypot(w,T),c[M+2]/255*ie)<=b)continue}c[M]=Math.round((y/Ut*.5+.5)*255),c[M+1]=Math.round((f/Ut*.5+.5)*255),c[M+2]=Math.max(1,Math.min(255,Math.ceil(g/ie*255))),c[M+3]=255}}let i=new Ot(c,l,n,Dt,ae);return i.magFilter=i.minFilter=he,i.generateMipmaps=!1,i.flipY=!1,i.needsUpdate=!0,i.name="walk-stones",{texture:i,box:new gt(a,e,l*ht,n*ht)}}var{abs:Lt,min:Z,max:Tt,sqrt:Ve}=Math,To={x:2.229,z:1.014,w:1.4,d:.62},ee=To;function ot(t,o,a,e){let l=Tt(Lt(t)-a,0),n=Tt(Lt(o)-e,0);return Ve(l*l+n*n)}function No(t,o){let{x:[a,e],z:[l,n]}=ye,c=ot(t-(a+e)*.5,o-(l+n)*.5,(e-a)*.5,(n-l)*.5),h=ot(t-ee.x,o-ee.z,ee.w*.5+.045,ee.d*.5+.048),i=ot(t-1.466,o+8.19,.94,.54),p=.02+ot(t-1.466,o+8.395,.918,.295),g=Z(Lt(t+1.921),Lt(t-5.838)),m=.074+ot(g,o-.927,.524,.208);return Z(c,h,i,p,m)}function Ao(t,o,a,e){if(!e||t<-9||t>-2||a<-11||a>-5)return 0;let l=e[0]*t+e[8]*a+e[12]-1.466,n=e[2]*t+e[10]*a+e[14]+8.38,c=Z(1,ot(l,n,1.04,.485)/.53);return Z(0,.026-(o+e[13]))*(1-c*c*(3-2*c))}function va(t,o,a,e,l,n,c,h){if(o>=.6)return Ao(t,o,a,e);let i=l(t,a);if(i>=.25)return 0;let p=i-o,g=Z(1,(.25-i)/.1),m=g*g*(3-2*g);if(n){let s=1-.54*m;for(let x=c;x<c+2;x++){let _=n.getX(x),v=n.getZ(x),r=n.getY(x);(_*h.x)**2+(v*h.z)**2>.11**2||n.setXYZ(x,_*s,r+Z(0,-.016/h.y-r)*m,v*s)}}return(p-Tt(.012,Z(.023,p)))*m}function So(t,o,a,e){let l=1/0;if(a&&t>-16&&t<14&&o>-19&&o<14&&(l=No(a[0]*t+a[8]*o+a[12],a[2]*t+a[10]*o+a[14])),o>6&&o<22&&t>4&&t<17&&(l=Z(l,.96*Tt(0,ke(t,o)))),o<-10&&t<0&&t>-17){let n=t+7.86,c=o+19.78;l=Z(l,ot(.849*n+.529*c,.529*n-.849*c,.622,2.778))}if(t>18&&t<35&&o>-10&&o<6){let n=t-26.71,c=o+2.185,h=Lt(.788*n+.6157*c),i=Lt(.6157*n-.788*c);l=Z(l,ot(h-.882,i-.338,.112,.111),.249+ot(h,i,.954,.37))}if(t>2&&t<21&&o>-15&&o<0&&(l=Z(l,ot(t-8.956,o+8.255,.109,.105),ot(t-14.102,o+7.162,.109,.105))),e&&t>34){let n=t-e.x,c=o-e.z;l=Z(l,ot(n,c,.27,.75),ot(n-e.rug.f,c-e.rug.r,e.rug.halfF+.03,e.rug.halfR+.03),ot(n-e.creel.f,c-e.creel.r,.34,.34))}return l}function zo(t,o){return .5+.31*Math.sin(2.32*t+2.83*o+.41*Math.sin(1.1*o-.3*t))+.19*Math.sin(4.17*t-5.16*o)}function xa(t,o,a,e,l){let n=t.attributes.position,c=t.attributes._height??t.attributes._height4,h=e?.tex?.image,i=e?.uniforms.uGroundBox.value,p=h?.data,g=h?.width,m=h?.height,s=o.x,x=o.z;return(_,v,r,d,u,y=0)=>{let f=So(_,r,a,l),M=1/0;if(p&&v<.6){let A=(_-i.x)*g/i.z-1,F=(r-i.y)*m/i.w-1,z=Math.floor(A),R=Math.floor(F),W=A-z,C=F-R;if(z>=0&&z<g-1&&R>=0&&R<m-1){let H=4*(z+R*g)+3,V=H+4*g,rt=p[H]+(p[H+4]-p[H])*W,I=p[V]+(p[V+4]-p[V])*W,mt=8-(rt+(I-rt)*C)*(16/255);if(mt<2.3){if(mt<.044)return 0;let it=be(_,r),ft=zo(_,r),_t=.075+.403*it-(.6-.36*it)*ft,pt=mt-_t;if(pt<.133)return 0;f=Z(f,pt*(.85+.15*Z(1,pt/.75))),M=.22+.205*ft+.54*mt}else f=Z(f,mt)}}if(f<.035)return 0;if(f>5.84||(f-.39)*y>.68)return 32767;let E=0,b=0;for(let A=d;A<d+u;A++){let F=n.getX(A)*s,z=n.getZ(A)*x;E=Tt(E,F*F+z*z),b=Tt(b,c.getX(A))}let w=Ve(E),T=.367*b,S=f-.022,N=w+T,k=S<N?S/N:(S-T)/Tt(1e-4,w);return M<1/0&&(b>M&&(k=Z(k,M/b)),b*Z(1,k)<.115)||k<.081?0:Z(32767,Math.floor(k*(32767/8)))}}export{St as a,Fo as b,Ro as c,Lo as d,O as e,Wo as f,Go as g,Jt as h,Rt as i,He as j,qe as k,Ct as l,bt as m,po as n,ho as o,mo as p,P as q,jo as r,Ko as s,ia as t,fa as u,Mo as v,yo as w,bo as x,pa as y,ko as z,Eo as A,la as B,ht as C,Ut as D,ie as E,ha as F,To as G,Ao as H,va as I,So as J,zo as K,xa as L};
