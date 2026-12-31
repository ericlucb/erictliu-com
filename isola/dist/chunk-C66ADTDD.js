import{c as He}from"./chunk-GQKRDBMF.js";import{a as ze,b as Be,f as ie}from"./chunk-CEM7N52I.js";import{B as _e,Ca as he,Cb as $e,Ea as re,Ga as De,Ha as Re,Ia as ne,Rb as ce,aa as Ee,f as de,ia as Te,oa as Ae,sa as Me,v as xe,w as ke,xb as Le}from"./chunk-JSTL4IB7.js";var te=[2.377,1.745,-8.098],Ue={value:0},je=e=>e.toFixed(3),dt=`
uniform float uLanternOn;
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${te.map(je).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away))*uLanternOn;
}
`;var{sin:G,cos:C,PI:K,min:Ve}=Math,Ke=2*K,c=.235,Oe=.1,yt={front:{x:1.119,y:1.335,z:.978,wall:.76},rear:{x:te[0],y:te[1]-Oe,z:te[2],wall:-7.785}};function gt(e,s,u,a){let{x:i,y:d,z:y}=s,S=Math.abs(s.z-s.wall),l={iron:3,dark:7,lamp:8,copper:9},m=(t,r,v)=>[i+t,d+r,s.wall+u*v],b=t=>t.map(r=>m(...r)),o=(t,r)=>{let v=e.index.length,g=[],_=e.put;e.put=(f,...L)=>{let T=_(f,...L);return g[T]=f,T},r(),e.put=_;let M=0;for(let f=v;f<e.index.length;f+=3){let[L,T,D]=[0,1,2].map(W=>g[e.index[f+W]].map((J,n)=>J-t[n]));M+=L[0]*(T[1]*D[2]-T[2]*D[1])+L[1]*(T[2]*D[0]-T[0]*D[2])+L[2]*(T[0]*D[1]-T[1]*D[0])}if(M<0)for(let f=v;f<e.index.length;f+=3){let L=e.index[f+1];e.index[f+1]=e.index[f+2],e.index[f+2]=L}},p=(t,r,v=!1)=>o([i,d+(t[0][0]+t.at(-1)[0])/2,y],()=>{for(let g=0;g<6;g++)e.net(t.length-1,1,(_,M,f,L)=>{let T=(g+f)*K/3,[D,W]=t[L];e.put([i+W*C(T),d+D,y+W*G(T)],v?_*2-1:W*_,v?D/c:D,r)})}),x=(t,r,v)=>o([i,d+t[0][0],y],()=>e.turned([i,d,y],[0,1,0],t,r,v)),E=t=>.074+.029*t/c;e.id=80,p([[0,E(0)-.004],[c,E(c)-.004]],l.lamp,!0),e.id=81,p(a?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],l.iron),a&&x([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],l.iron,9);for(let t=0;t<6;t++){let r=t*K/3,v=g=>[i+E(g)*C(r),d+g,y+E(g)*G(r)];o([i+.09*C(r),d+c/2,y+.09*G(r)],()=>e.cord([v(-.004),v(c+.002)],a?.0066:.006,l.iron,a?6:3,null,[C(r),0,G(r)]))}if(a){let t=c*.7,r=E(t);p([[t-.0042,r-.01],[t-.0042,r+.0022],[t+.0042,r+.0028],[t+.0042,r-.01]],l.iron)}if(p([[c-.005,.092],[c-.005,.112],[c+.01,.112]],l.iron),e.id=82,p(a?[[c+.012,.1],[c+.004,.134],[c+.01,.135],[c+.023,.113],[c+.041,.083],[c+.06,.057],[c+.08,.043],[c+.082,.02]]:[[c+.004,.134],[c+.041,.083],[c+.08,.043]],l.copper),e.id=83,x([[c+.076,.03],[c+.108,.03]],l.dark,a?10:6),a)for(let t=0;t<6;t++){let r=(t+.5)*K/3,v=.034;o([i+v*C(r),d+c+.09,y+v*G(r)],()=>e.cord([[i+v*C(r),d+c+.074,y+v*G(r)],[i+v*C(r),d+c+.108,y+v*G(r)]],.005,l.copper,4,null,[C(r),0,G(r)]))}e.id=84,p([[c+.104,.03],[c+.102,.053],[c+.107,.054],[c+.12,.035],[c+.133,.015],[c+.139,.008]],l.copper),a&&x([[c+.134,.008],[c+.141,.0125],[c+.149,.0125],[c+.156,.006],[c+.158,.004],[c+.16,0]],l.copper,10),e.id=85;let h=c+.222,k=(t,r,v)=>Array.from({length:a?15:7},(g,_,M=a?14:6)=>{let f=_/M*Ke;return[i+(v?t*C(f):0),r+t*G(f),y+(v?0:t*C(f))]});o([i,d+c+.172,y],()=>e.cord(k(.0165,d+c+.173,!0),.0032,l.iron,a?6:3,null,[0,.01,1])),a&&o([i,d+c+.2,y],()=>e.cord(k(.015,d+c+.2005,!1),.0032,l.iron,6,null,[1,.01,0]));let A=h-.07,$=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],z=a?$:[$[0],$[2],$[4],$[6],$[7],$[9],$[11],$[13]];if(e.id=86,o(m(0,A,-.004),()=>{for(let t=0;t<(a?4:1);t++)e.net(z.length-1,1,(r,v,g,_)=>{let[M,f]=z[_],L=Ve(.004,f*.45),T=.0085,D=a?[[-f,-.004],[-f+L,T],[0,T+(Math.abs(M)>.1?.0034:6e-4)],[f-L,T],[f,-.004]][t+g]:[g?f:-f,T];e.put(m(D[0],A+M,D[1]),D[0],M,l.iron)})}),a)for(let t of[-.05,.05]){let r=m(0,A+t,.008);o(r,()=>e.turned(r,[0,0,u],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],l.copper,9))}let O=(t,r,v,g,_,M,f)=>Array.from({length:f+1},(L,T)=>{let D=T/f,W=_+M*D,J=v+(g-v)*D**.8;return[0,r+J*G(W),t+J*C(W)]}),Y=(t,r)=>{let v=b(t),g=v[v.length>>1];o(g,()=>e.cord(v,r,l.iron,a?6:3,a?_=>1+.1*C(4*_):null,[1,0,0]))};e.id=87,Y([[0,h,.004],[0,h,S*.5],[0,h,S-.004],...O(S+.004,h+.031,.031,.007,-K/2,a?8.4:5,a?22:6)],t=>.0078-.0036*t);let B=.02,P=h-.15,H=S*.66-B,R=.137,N=Array.from({length:a?11:4},(t,r,v=a?10:3)=>{let g=r/v*K/2;return[0,P+R*G(g),B+H*(1-C(g))]});if(Y([...O(B+.021,P,.021,.005,K,a?7.2:4,a?16:4).reverse(),...N.slice(1),...O(B+H,P+R-.02,.02,.005,K/2,a?-7:-4,a?16:4).slice(1)],t=>.0068-.003*Math.abs(2*t-1)),a){let t=m(0,h-.006,B+H*.93);o(t,()=>e.turned(m(0,h-.0185,B+H*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],l.copper,8))}}var oe=e=>e.toFixed(4),wt=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${oe(Oe+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66))), on=uLanternOn;

  vec3 c=mix(mix(vec3(.105,.085,.070),vec3(.150,.120,.090),clamp(.6*halo,0.,1.)),mix(vec3(.36,.150,.036),vec3(1.08,.62,.205),clamp(.10+1.12*halo,0.,1.)),on);
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${oe(c*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${oe(c)},${oe(c-.006)},back.y);
  c*=1.-.34*inside*max(1.-smoothstep(.0050,.0085+aa,post),1.-smoothstep(.0035,.0065+aa,rail));
  c*=mix(.46,1.,smoothstep(-.012,.012,back.y));
  float wax=(1.-smoothstep(.0150,.0170+aa,r))*(1.-smoothstep(.072,.0745+aa,cup.y))*step(-.01,cup.y);
  c=mix(c,mix(mix(vec3(.50,.45,.36),vec3(.82,.77,.66),smoothstep(-.01,.075,cup.y)),mix(vec3(.50,.27,.10),vec3(1.10,.80,.46),smoothstep(-.01,.075,cup.y)),on)*(.78+.22*smoothstep(.016,.004,r)),wax);
  c=mix(c,vec3(.05,.03,.02),(1.-smoothstep(.0012,.0022+aa,r))*step(.072,cup.y)*(1.-step(.086,cup.y)));
  c=mix(c,vec3(1.32,1.10,.70),(1.-smoothstep(.0085,.0140+aa,flame))*on);

  float face=1.-clamp(abs(dot(n,e)),0.,1.); vec3 ray=reflect(-e,n);
  float up=smoothstep(-.1,1.1,v+.30*ray.y+.18*u), k=(.08+.08*sunny)*up*up+.42*face*face;
  c=mix(c,mix(vec3(.44,.56,.66),vec3(.94,.86,.68),sunny*(1.-face)),clamp(k,0.,.62));
  float line=u*.55+.10*sin(v*4.+facet)+.34*(v-.5)+.30*ray.x;
  c+=vec3(.24,.23,.20)*((1.-smoothstep(.02,.10+aa*8.,abs(line-.26)))*.55+(1.-smoothstep(.005,.035+aa*8.,abs(line-.42)))*.5)*smoothstep(.04,.2,v)*smoothstep(1.,.8,v);

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${oe(c)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;var ye=`
uniform vec3 uVisibleSun;
uniform float uVisibleSunOn;
vec3 paintedSun(vec3 direction, vec3 sky, float shift) {
 vec3 ray=normalize(direction), sun=normalize(uVisibleSun);
 float r=length(ray-sun);
 float aa=clamp(.74*fwidth(r),.00048,.005);
 if (r>.44 || uVisibleSunOn<.5) return sky;
 float clearSky=smoothstep(.018,.152,sky.b-sky.r)
               *smoothstep(.89,1.13,sky.b/max(sky.g,.001));
 float edge=1.-smoothstep(.0184-aa,.0184+aa,r);
 float halo=.19*exp(-r*r/.0048)+.25*exp(-r*r/.00105)+.046*exp(-r*r/.033);


 float ro=r+.008*sin(ray.y*17.+11.*ray.x), air=(.38*(1.-smoothstep(.035,.115,ro))+.34*(1.-smoothstep(.115,.215,ro))+.28*(1.-smoothstep(.21,.36,ro)))*smoothstep(.0,.05,ray.y);
 vec3 ivory=vec3(1.,.938,.721)-smoothstep(.011,.019,r)*vec3(.025,.073,.133);
 vec3 wash=mix(sky,ivory,edge*clearSky);
 wash+=vec3(1.,.735,.43)*halo*clearSky*(1.-.79*edge);
 wash=mix(wash,mix(vec3(.98,.90,.70),vec3(.56,.87,.97),smoothstep(.05,.24,r)),(cameraPosition.y<0.?.025:.25+.13*exp(-r*r/.011))*air*(.16+.84*clearSky)*(1.-edge));
 return mix(sky,wash,uVisibleSunOn);
}
`;var Xe=e=>fetch(e).then(s=>s.ok?s.arrayBuffer():null).catch(()=>null),Pe=(e,s)=>ze(async()=>{let u=await fetch(`./${e}?v=${s}`);if(!u.ok)throw new Error(`${e} ${u.status}`);return u.arrayBuffer()},e,Be).catch(()=>null),Et=e=>({crown:Pe("crown.bin",e),foot:Pe("tree-foot.bin",e)}),Tt=()=>[fetch("./basis/basis_transcoder.js").then(e=>e.ok?e.text():null).catch(()=>null),Xe("./basis/basis_transcoder.wasm")];function Ne(e,s){let u=!1,a=null,i=ie(new ce,(e?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+s,"the sky",()=>{u=!0,a?.(i)});return{map:i,phone:e,here(d){u?d(i):a=d}}}var ae={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var Je=1.5,Ce=[378,137],Fe=[.85,.15],Qe=2.35,et=[150,118,176],tt=[31,47,71],le=e=>e.toFixed(5),ot="float skyRate(float v){ float r = "+le(ae.rateStops[0][1])+`;
`+ae.rateStops.slice(1).map(([e,s],u)=>{let[a]=ae.rateStops[u];return` r = mix(r, ${le(s)}, clamp((v - ${le(a)}) / ${le(e-a)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,at=`uniform float uSkyShift, uSkyNear;
`+ot+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,pe=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],Ie=e=>`vec3(${[e>>16,e>>8&255,e&255].map(s=>s.toFixed(1)).join(",")})`,st=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],Q=e=>e.toFixed(4),rt=st.map(([e,s,u,a,i,d,y])=>{let S=e*Math.PI/180,l=[Math.cos(S),Math.sin(S)],m=Math.abs(a),b=Math.sign(a),o=[Math.cos(S+u),Math.sin(S+u)];return{at:[l[0]*s-b*o[0]*m,l[1]*s-b*o[1]*m],R:m,out:o.map(p=>p*b),half:i/m,wide:d,strong:y}}),nt=`uniform sampler2D uAirTile; uniform float uAirDrift; varying vec3 vDomeDirection;
void wisp(vec2 p, vec2 at, float R, vec2 way, float part, float wide, float strong, inout float body, inout vec2 on){
  vec2 v = p - at; float r = length(v), a = atan(way.x * v.y - way.y * v.x, dot(way, v)) / part, k = max(0., 1. - a * a); if(k <= 0.) return;
  float w = wide * (.50 + .32 * (a + 1.)), soft = textureLod(uAirTile, p * .37 + at, 4.).g - .5, s = (r - R + .030 * sin(a * 2.3 + 1.1) + .16 * soft) / w, b = strong * k * k * exp(-s * s);
  if(b > body){ body = b; on = vec2(a * part * R * .42, (r - R) * .85 + .10 * a * a) + at; }
}
vec3 highSky(vec3 c){
  vec3 d = normalize(vDomeDirection); if(d.y <= .36) return c;
  float up = smoothstep(.36, .60, d.y), sun = smoothstep(.1, .95, dot(d, uVisibleSun)), ice = 0.; vec3 tone = vec3(0.);
  float aside = 1. - smoothstep(.09, .64, dot(d.xz / max(length(d.xz), 1e-4), vec2(-.0872, -.9962))), over = max(smoothstep(.54, .68, d.y), aside * smoothstep(.36, .50, d.y));
  if(over < 1.){
    vec2 q = d.xz / (max(d.y, 0.) + .22); q = vec2(.891 * q.x + .454 * q.y, .891 * q.y - .454 * q.x);
    vec3 wide = texture2D(uAirTile, q * .29 + vec2(.13 + uAirDrift, .37)).rgb, near_ = texture2D(uAirTile, q * .83 + vec2(.61 + uAirDrift * 1.7, .08)).rgb;
    float stroke = (wide.g - .5) * 1.3 + (near_.g - .5) * .9;
    tone = up * stroke * vec3(.30, .17, .10);
    float fine = texture2D(uAirTile, q * vec2(1.3, 2.1) + vec2(.27 + uAirDrift * 1.7, .44)).g;
    ice = up * clamp(wide.r * smoothstep(.22, .78, .55 * near_.g + .45 * fine) * 1.25 + .10 * wide.b, 0., 1.);
  }
  if(over > 0.){
    vec2 p = d.xz / max(length(d.xz), 1e-4) * acos(min(d.y, 1.)); float body = 0.; vec2 on = p;
${rt.map(e=>`    wisp(p, vec2(${e.at.map(Q)}), ${Q(e.R)}, vec2(${e.out.map(Q)}), ${Q(e.half)}, ${Q(e.wide)}, ${Q(e.strong)}, body, on);`).join(`
`)}
    tone = mix(tone, (textureLod(uAirTile, p * .19 + vec2(.13 + uAirDrift, .37), 4.).g - .5) * 1.1 * vec3(.30, .17, .10), over);
    ice = mix(ice, body * (.55 + .80 * smoothstep(.25, .80, textureLod(uAirTile, on + vec2(uAirDrift * 1.7, .44), 1.5).g)), over);
  }
  c *= 1. + tone;
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,ct=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${Ie(pe[0][1])};
  ${pe.slice(1).map(([e,s],u)=>`c = mix(c, ${Ie(s)}, clamp((t - ${pe[u][0].toFixed(2)}) / ${(e-pe[u][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,fe=[.16,.72],ge=(()=>{let s=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:s,high:2500*.747*Math.tan(28.74*Math.PI/180)-s,shore:.717,drawn:1.22}})(),se={y:680,far:300,high:60};function it(e,s,u){let a=Array.from(e.index.array),i=e.attributes.position,d=[],y=[],S=Object.fromEntries(Object.entries(e.attributes).map(([o,p])=>[o,Array.from(p.array)])),l=new Map,m=(o,p)=>{o>p&&([o,p]=[p,o]);let x=o+"|"+p;if(!l.has(x)){let E=(se.y-i.getY(o))/(i.getY(p)-i.getY(o));for(let[h,{itemSize:k}]of Object.entries(e.attributes))for(let A=0;A<k;A++)S[h].push(S[h][o*k+A]+(S[h][p*k+A]-S[h][o*k+A])*E);l.set(x,S.position.length/3-1)}return l.get(x)},b=(o,p)=>{for(let x=2;x<o.length;x++)p.push(o[0],o[x-1],o[x])};for(let o=s-u;o<s;o+=3){let p=[],x=[];for(let E=0;E<3;E++){let h=a[o+E],k=a[o+(E+1)%3],A=i.getY(h)>se.y;if((A?p:x).push(h),A!==i.getY(k)>se.y){let $=m(h,k);p.push($),x.push($)}}b(p,d),b(x,y)}for(let[o,p]of Object.entries(e.attributes))e.setAttribute(o,new De(S[o],p.itemSize));return e.setIndex([...a.slice(0,s-u),...d,...a.slice(s+2*u),...a.slice(s+u,s+2*u),...a.slice(s,s+u),...y]),y.length}function Ht({scene:e,build:s,plate:u=null,phone:a=!1,halve:i,visibleSun:d,visibleSunOn:y,billow:S=!0,still:l=!1}){let m=new ne(new $e(2900,48,32),new he({side:de,fog:!1,depthWrite:!1}));m.material.defines={USE_UV:""};let b={value:0};m.material.onBeforeCompile=n=>{n.uniforms.uAirTile=He.air,n.uniforms.uAirDrift=b,n.uniforms.uVisibleSun=d,n.uniforms.uVisibleSunOn=y,n.vertexShader=`varying vec3 vDomeDirection;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),n.fragmentShader=ye+nt+ct+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = paintedSun(vDomeDirection, domeBlue(1.0 - vUv.y, gl_FragCoord.xy), 0.);`)},m.material.customProgramCacheKey=()=>"sky-dome",m.renderOrder=2,e.add(m);let o=n=>{i&&!a&&i(n),t.visible=!0},p=u?.phone===a?u:Ne(a,s),x=p.map;a&&(x.userData.halved=!0),x.colorSpace=Ee,x.wrapS=xe;let E={value:0},h={value:0},k={value:new Ae},A={value:0},$={value:new Me},z=null;S&&(z=ie(new ce,"./sky_billow.png?v="+s,"the clouds' slow life"),z.wrapS=xe,z.wrapT=ke,z.minFilter=_e,z.generateMipmaps=!1);let O=ge.r,Y=ge.high,B=n=>new he({map:x,side:de,fog:!1,depthWrite:!1,transparent:n}),P=B(!0),H=B(!1);P.onBeforeCompile=H.onBeforeCompile=n=>{n.uniforms.uVisibleSun=d,n.uniforms.uVisibleSunOn=y,n.uniforms.uSkyShift=E,n.uniforms.uSkyNear=h,n.uniforms.uSkyHeads=k,z&&(n.uniforms.uSkyBillow=$,n.uniforms.uSkyBillowMap={value:z}),n.vertexShader=`varying vec3 vSkyDirection;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),n.fragmentShader=ye+`varying vec3 vSkyDirection; uniform vec4 uSkyHeads;
`+at+(z?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
         float vv = v < hv ? v : hv + (v - hv) / 1.22;
         vec2 suv = skySway(vec2(vMapUv.x, vv));
#ifdef SKY_BILLOW
         vec4 bA = texture2D(uSkyBillowMap, suv), bB = texture2D(uSkyBillowMap, suv + vec2(0.5, 0.0));
         vec2 bd = (bA.rg * 2.0 - 1.0) * uSkyBillow.x + (bA.ba * 2.0 - 1.0) * uSkyBillow.y + (bB.rg * 2.0 - 1.0) * uSkyBillow.z;
         suv += bd * vec2(1.0 / 8192.0, -1.0 / 1024.0);
#endif


         float bank=smoothstep(.30,.37,vv)*(1.-smoothstep(.50,.65,vv));
         float scallop=sin(94.25*suv.x+uSkyShift*15.)+.48*sin(175.93*suv.x-uSkyShift*48.);
         suv.y+=bank*.0027*scallop;


         if(uSkyHeads.w>0.){ float at_=fract(suv.x); vec3 far_=(vec3(.715,.630,.585)-at_), k_=1.-smoothstep(vec3(.55),vec3(1.),abs(far_)/vec3(.034,.022,.034)); float up_=max(suv.y-.352,0.), g=dot(k_,uSkyHeads.xyz)*(1.-smoothstep(.20,.36,up_));
           suv.y-=up_*g; suv.x+=dot(k_*far_,uSkyHeads.xyz)*.55*smoothstep(0.,.10,up_); }
         vec4 sampledDiffuseColor = texture2D(map,suv);


         vec3 c=sampledDiffuseColor.rgb;
         vec3 soft=texture2D(map,suv,1.55).rgb;
         float clouds=smoothstep(-.25,.06,c.r-c.b)*smoothstep(.27,.37,vv);
         c+=clamp(c-soft,-.085,.085)*.62*clouds;
         sampledDiffuseColor.rgb=paintedSun(vSkyDirection,cloudWash(c,vv),uSkyShift);
         diffuseColor *= sampledDiffuseColor; }`),n.fragmentShader=n.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${fe[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${fe[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let R=new ne(new Le(O,O,Y,96,3,!0),P),N=R.geometry,t=new ne(N.clone(),H);for(let n of[N,t.geometry]){let{position:X,uv:F}=n.attributes,I=97,V=[];[fe[1],fe[0]].forEach((Z,U)=>{for(let j=(U+1)*I;j<(U+2)*I;j++)X.setY(j,(Z-.5)*Y),F.setY(j,Z)});for(let Z of n===N?[0,2]:[1])for(let U=0;U<I-1;U++){let j=Z*I+U,ve=j+I;V.push(j,ve,j+1,ve,ve+1,j+1)}n.setIndex(V)}t.renderOrder=3,t.visible=!!x.version,R.add(t),p.here(o),R.position.y=ge.foot+Y/2,R.renderOrder=-2,R.onBeforeRender=t.onBeforeRender=(n,X,F)=>{let I=F.matrixWorld.elements;h.value=1-Te.smoothstep(Math.hypot(I[12]-14,I[14]),45,100)},e.add(R);let r=m.geometry.parameters.widthSegments*6,v=13.5*r,g=it(m.geometry,v,r);m.material.onBeforeRender=(n,X,F,I)=>{let V=F.matrixWorld.elements,Z=0;if(x.version&&R.visible&&P.visible&&P.opacity===1&&R.layers.test(F.layers)&&F.isPerspectiveCamera&&F.near<5&&V[12]**2+V[14]**2<se.far**2&&V[13]>-100&&V[13]<se.high){let U=F.projectionMatrix.elements;Z=V[13]<0||U[2]||U[6]?r+g:2*r+g}I.setDrawRange(0,I.index.count-Z)};let _=0,M=Math.PI*2,f=Qe*ae.billowPeak/Math.sqrt(1.5);function L(n){_=n;let X=Fe[0]*Math.sin(M*_/Ce[0])+Fe[1]*Math.sin(M*_/Ce[1]);E.value=Je/360*X,b.value=_/9e3,$.value.set(...tt.map(F=>f*Math.sin(M*_/F)))}let T=!1,D=0;function W(n){if(!A.value){k.value.w=D=0;return}D+=n,k.value.set(...et.map(X=>A.value*.095*(.5-.5*Math.cos(M*D/X))),A.value)}function J(n){l||(T||L(_+n),W(n))}return{hold(n){T=n},airDrift:b,panoTex:x,billowTex:z,dome:m,band:R,mid:t,shift:E,near:h,grown:A,update:J,setTime:L,get t(){return _},set still(n){l=n}}}var{sin:we,cos:Se,PI:lt,floor:ue}=Math,pt=[[-1.7015,-3.519],[5.169,-3.519]],Ge=.212,Nt={value:0},ft=(e,s,u)=>{let a=Math.imul(e,374761393)^Math.imul(s,668265263)^Math.imul(u,1440662683);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},be=(e,s,u)=>{let a=ue(e),i=ue(s),d=ue(u),y=o=>o*o*(3-2*o),S=y(e-a),l=y(s-i),m=y(u-d),b=0;for(let o=0;o<8;o++)b+=ft(a+(o&1),i+(o>>1&1),d+(o>>2))*(o&1?S:1-S)*(o&2?l:1-l)*(o&4?m:1-m);return b-.5},We=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,Ge,.012,0],[9.12,Ge,.012,0]];function Ct(e=!1){let s=e?2:5,u=e?2:3,a=e?We.filter((b,o)=>![1,3,5,8,10,11,13,19].includes(o)):We,i=4*(s+u),d=[],y=[],S=[];pt.forEach(([b,o],p)=>{let x=d.length/3,E=p?-.01:.012;a.forEach(([h,k,A,$],z)=>{for(let O=0;O<=i;O++){let Y=ue(O%i/(s+u)),B=O%i%(s+u),P=k-A,H,R;if(B<s)H=k,R=-P+2*P*B/s;else{let L=(B-s)/u*lt/2;H=P+A*Se(L),R=P+A*we(L)}let[N,t]=[[H,R],[-R,H],[-H,-R],[R,-H]][Y],r=h>9.15,v=B>=s||B===0?.55:1,g=1+$*(1.5*be(N*3.1+7*p,h*2.3,t*3.1+5)+1*be(N*9+3,h*7,t*9+11*p))/k*v,_=r?(.008*N/k*(p?1:-1)+.005*t/k)*(k>.3?1:Math.max(0,(k-.215)/.085))*(h>9.2?1:.55)+(k>.25?.01*be(N*6,3+p,t*6)-.004:0):0,M=E*(r?-1.3:1);if(N*=g,t*=g,d.push(b+N*Se(M)-t*we(M),h+_,o+t*Se(M)+N*we(M)),y.push(.13+.37*p+(Y%2?.22:0)+.24*R,.1+.4*(h-7.7)),!z||O===i)continue;let f=x+z*(i+1)+O;S.push(f-i-1,f,f+1,f-i-1,f+1,f-i)}})});let l=new Re;l.setAttribute("position",new re(new Float32Array(d),3)),l.setAttribute("uv",new re(new Float32Array(y),2)),l.setIndex(S),l.computeVertexNormals();let m=l.attributes.normal;for(let b=0;b<m.count;b+=i+1){let o=b,p=b+i,x=[m.getX(o)+m.getX(p),m.getY(o)+m.getY(p),m.getZ(o)+m.getZ(p)],E=Math.hypot(...x)||1;for(let h of[o,p])m.setXYZ(h,x[0]/E,x[1]/E,x[2]/E)}return l.setAttribute("color",new re(new Uint8Array(m.count*4).fill(255),4,!0)),l.computeBoundingBox(),l.computeBoundingSphere(),l}var Ft=`
uniform sampler2D uTrowelTile,uStackTile;uniform float uTrowelOn,uStackPot;
float stackCoat(float f,float px,float mean){float w=clamp(.75*px/.0766,.004,.6);return mix(smoothstep(.5-w,.5+w,f),mean,smoothstep(.10,.45,w));}
vec3 stackLime(vec3 p,vec3 n,vec3 key,float lit,float far){
  float second=step(1.7,p.x);vec2 d=p.xz-vec2(mix(-1.7015,5.169,second),-3.519);float top=smoothstep(.55,.85,n.y),wide=max(abs(d.x),abs(d.y));vec3 flue=mix(mix(vec3(.15,.13,.125),vec3(1.),smoothstep(.214,.236,wide)),vec3(1.),uStackPot);
  float on = uTrowelOn * (1. - smoothstep(17., 32., far)); if (on <= 0.) return flue;
  float least=min(abs(d.x),abs(d.y)),face=step(abs(d.x),abs(d.y));
  vec2 at=mix(vec2(mix(d.y,d.x+1.3,face)+2.7*second,p.y),d+4.1,step(.5,top));vec4 w=texture2D(uTrowelTile,at/1.7);
  vec3 c=vec3(1.+clamp(-dot((w.rg-.5)*2.2,mix(vec2(.2,.7),vec2(.55,.55),lit)),-.24,.22)+.30*(w.b-.5)+.24*(w.a-.5));c*=mix(vec3(.97,.99,1.05),vec3(1.03,1.005,.95),w.b);

  float px=max(length(dFdx(p)),length(dFdy(p)));vec4 t=textureGrad(uStackTile,at/2.6+.37,clamp(dFdx(at),-px,px)/2.6,clamp(dFdy(at),-px,px)/2.6);
  c*=mix(vec3(.95,.94,1.),vec3(1.04,1.03,.99),stackCoat(t.r+.18*(t.a-.5)*smoothstep(.008,.002,px),px,.52))*mix(vec3(.96,.95,1.10),vec3(1.36,1.38,1.48),lit);

  {float s_=8.*px,lies=smoothstep(.04,.16+s_,abs(fract(p.y*8.+.7*hwNoise(at*2.6))-.5)),thin=smoothstep(-.05,.05,hwNoise(at*vec2(1.7,3.3)+9.)+.3*t.r-.84)*(1.-top);
    c*=mix(vec3(1.),vec3(.87,.76,.69),mix(.3,.75,lit)*thin*lies);}
  {float drop=9.02-p.y+.50*(t.r-.6)+.34*(t.g-.42),w_=.012+1.5*px;c*=mix(vec3(1.),vec3(.72,.69,.74),(1.-top)*(.75*smoothstep(.20+w_,.20-w_,drop)+.5*smoothstep(.46+w_,.46-w_,drop)));}
  float edge=smoothstep(.055,.012,wide-least)*(1.-top),rub=smoothstep(.34,.70,.55*w.b+.45*hwNoise(vec2(p.y*6.3,3.*second+sign(d.x)+2.*sign(d.y))));c*=1.+.20*edge*rub;
  float run=.6*hwNoise(vec2(at.x*13.+.5*sin(p.y*5.+at.x*3.),2.+p.y*.6))+.4*hwNoise(vec2(at.x*41.,p.y*1.7)),stain=smoothstep(.50,.82,run)*smoothstep(8.10+.7*hwNoise(vec2(at.x*9.,9.)),9.05,p.y)*(1.-top);
  c*=mix(vec3(1.),vec3(.60,.575,.56),.62*stain);{float w_=.010+1.1*px,foot=8.90+.10*(t.r-.6)+.05*(t.g-.42);c*=mix(vec3(1.13,1.10,1.06),vec3(.47,.42,.47),(1.-top)*step(p.y,9.05)*smoothstep(foot-w_,foot+w_,p.y));}
  float mouth=1.-smoothstep(.235,.40,wide+.07*(hwNoise(d*17.+5.)-.5));c*=mix(vec3(1.),vec3(.40,.375,.37),.80*mouth*top*(1.-uStackPot));
  {float fil=uStackPot*smoothstep(9.155,9.175,p.y)*smoothstep(.44,.41,wide),g=hwNoise(d*23.+3.*second)+.5*hwNoise(d*61.+7.);c*=mix(vec3(1.),vec3(.84,.835,.82)*(.94+.14*g),fil);c*=mix(vec3(1.),vec3(.52,.49,.49),.55*fil*smoothstep(.27,.19,wide+.03*g)*smoothstep(9.31,9.385,p.y));}
  return mix(vec3(1.),c,on)*flue;
}
`;var qe=[4.6655,-1.6345],ut=.857,ee=.099,mt=1.277;var q=[.19,1.071],me={back:-7.812,face:-7.838,ledge:-7.861,iron:-7.866},Ye=2.5*ee-.016,Gt=e=>2.815+.011*Math.sin(6*e),Wt=(e,s)=>[.0035*Math.sin((s*13+e)*4),.0045*Math.sin((s*13+e)*7)],w=e=>e.toFixed(4),qt=`
vec3 shutterPaint(vec3 c, vec3 p, vec3 n){
  if(p.z<${w(me.ledge-3e-4)}) return c;
  float cx=p.x>1.5?${w(qe[0])}:${w(qe[1])}, left=p.x>cx?1.:-1., centre=cx+left*${w(ut)}, v=p.y-2.815-.011*sin(6.*centre), s_=(p.x-centre)*left;
  if(abs(s_)>${w(2.5*ee+8e-4)}||p.z<${w(me.face-4e-4)}&&p.z>${w(me.face-.0075)}&&v<.14) return c;
  bool batten=p.z<${w(me.face-4e-4)}, ledge=batten&&min(abs(v-${w(q[0])}),abs(v-${w(q[1])}))<.0400;

  vec2 b0=vec2(-${w(2.5*ee-.04)},${w(q[0]+.0395)}), bd=normalize(vec2(${w(Ye-.04)},${w(q[1]-.0395)})-b0), bq=vec2(s_,v)-b0;
  float at=(p.x-centre)/${w(ee)}+2.5, i=batten?9.+step(.6,v)+(ledge?0.:3.):floor(at), id=fract(sin(i*12.989+centre*7.31)*4375.85), id2=fract(id*37.7);
  vec2 g=ledge?vec2(p.x,p.y):batten?vec2(dot(bq,bd),dot(bq,vec2(-bd.y,bd.x))):vec2(p.y,p.x), s=vec2(.52,1.9), gx=dFdx(g), gy=dFdy(g); float px=max(length(dFdx(p)),length(dFdy(p)));
  vec4 t=textureGrad(uWoodTile,g*s+vec2(id*.71,id2),gx*s,gy*s); float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195;

  c*=mix(vec3(.93,.98,1.04),vec3(1.07,1.03,.93),id);
  c*=mix(vec3(.86,.88,.92),vec3(1.06,1.05,1.02),woodCoat(t.r+.24*hair*fine,k,.52)); c*=mix(vec3(1.),vec3(.80,.85,.90),woodCoat(t.g+.24*hair*fine,k,.34)*.8); c*=mix(vec3(1.),vec3(1.20,1.19,1.12),woodCoat(t.b+.24*hair*fine,k,.22)*.75);
  c*=1.+.20*hair*fine;
  vec3 bare=mix(vec3(.335,.285,.215),vec3(.42,.345,.245),t.r)*(.92+.16*id2)*(1.+.55*hair*fine); bare=mix(bare,c,.36);
  float w=.0010+.8*px, nz=abs(.7654*n.x+.6436*n.z), arris=smoothstep(.10,.24,1.-nz)*(1.-smoothstep(.40,.62,1.-nz));
  c=mix(c,bare,arris*smoothstep(.30,.62,t.g)*(.45+.4*fine));
  if(batten){ float worn=ledge?.0015+.007*(t.g-.42)-min(${w(Ye)}-abs(p.x-centre),.0395-abs(v-(v>.6?${w(q[1])}:${w(q[0])}))):.0010+.006*(t.g-.42)-(.036-abs(dot(bq,vec2(-bd.y,bd.x)))); return mix(c,bare,smoothstep(-w,w,worn)*.85); }
  float u=(fract(at)-.5)*${w(ee)}, foot=v, head=${w(mt)}-v, end_=min(foot,head), low=step(foot,head), deep_=mix(id,id2,low);

  float tongue=(.0025+.015*deep_*deep_)*(.65+.7*t.r)+.006*(t.a-.5)*fine-end_, edge_=.0485-abs(u), nick=.024*(t.b-.56)+.005*(id2-.5)-edge_, gone=max(tongue,nick);

  float free_=${w(2.5*ee)}-s_, grip=(.034+.026*(t.g-.5)+.012*(t.a-.5)*fine)-free_-.55*max(0.,abs(v-.70)-.11), turn=(.020+.014*(t.g-.5))-length(vec2(free_,max(0.,v-.06)))*.55;
  gone=max(gone,max(grip,turn)); c*=1.-.10*smoothstep(-.04,0.,max(grip,turn));
  c=mix(c,bare,smoothstep(-w,w,gone)); c*=1.-.30*fine*smoothstep(.0045,.0,abs(gone+.0030));

  c*=1.-.60*(1.-smoothstep(.0010,.0030+px,edge_))/(1.+px*180.); c*=1.+.20*smoothstep(.0012,.0,abs(edge_-.0065)-.0012)*step(px,.006)*step(u,0.);
  float under=min(v<${w(q[0])}?${w(q[0]-.0395)}-v:9.,v<${w(q[1])}?${w(q[1]-.0395)}-v:9.); c*=mix(vec3(1.),vec3(.55,.60,.72),step(0.,under)*smoothstep(w,-w,under-.016-.012*t.r));
  return abs(n.y)>.7?bare*.72:c; }
`;var vt={front:{a:.546,y:1.332,w:.104,tall:0},rear:{a:.55,y:1.332,w:.118,tall:.15}},Ut=(e,s=vt[e.id])=>({at:[e.x[0]+s.a,e.y[0]+s.y+(s.tall?.04:0)],r:s.w,...s.tall?{foot:e.y[0]+s.y-s.tall}:{}});export{qe as a,ut as b,ee as c,mt as d,q as e,me as f,Ye as g,Gt as h,Wt as i,qt as j,Ue as k,dt as l,yt as m,gt as n,wt as o,ye as p,Et as q,Tt as r,Ne as s,at as t,pe as u,ge as v,Ht as w,pt as x,Nt as y,Ct as z,Ft as A,vt as B,Ut as C};
