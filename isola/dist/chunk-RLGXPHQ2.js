import{c as Le}from"./chunk-Z5LKI4CN.js";import{a as Be,b as $e,f as ie}from"./chunk-3U6JVE7L.js";import{B as ke,Ca as de,Cb as Re,Ea as se,Ga as Ae,Ha as Me,Ia as re,Rb as ne,aa as be,f as me,ia as _e,oa as Ee,sa as Te,v as ve,w as Se,xb as De}from"./chunk-JSTL4IB7.js";var ee=[2.377,1.745,-8.098],Ye={value:0},Ue=e=>e.toFixed(3),mt=`
uniform float uLanternOn;
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${ee.map(Ue).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away))*uLanternOn;
}
`;var{sin:G,cos:N,PI:V,min:qe}=Math,je=2*V,i=.235,He=.1,xt={front:{x:1.119,y:1.335,z:.978,wall:.76},rear:{x:ee[0],y:ee[1]-He,z:ee[2],wall:-7.785}};function ht(e,s,u,a){let{x:c,y:d,z:y}=s,g=Math.abs(s.z-s.wall),l={iron:3,dark:7,lamp:8,copper:9},m=(t,r,v)=>[c+t,d+r,s.wall+u*v],S=t=>t.map(r=>m(...r)),o=(t,r)=>{let v=e.index.length,w=[],b=e.put;e.put=(f,...R)=>{let E=b(f,...R);return w[E]=f,E},r(),e.put=b;let A=0;for(let f=v;f<e.index.length;f+=3){let[R,E,M]=[0,1,2].map(W=>w[e.index[f+W]].map((Z,n)=>Z-t[n]));A+=R[0]*(E[1]*M[2]-E[2]*M[1])+R[1]*(E[2]*M[0]-E[0]*M[2])+R[2]*(E[0]*M[1]-E[1]*M[0])}if(A<0)for(let f=v;f<e.index.length;f+=3){let R=e.index[f+1];e.index[f+1]=e.index[f+2],e.index[f+2]=R}},p=(t,r,v=!1)=>o([c,d+(t[0][0]+t.at(-1)[0])/2,y],()=>{for(let w=0;w<6;w++)e.net(t.length-1,1,(b,A,f,R)=>{let E=(w+f)*V/3,[M,W]=t[R];e.put([c+W*N(E),d+M,y+W*G(E)],v?b*2-1:W*b,v?M/i:M,r)})}),x=(t,r,v)=>o([c,d+t[0][0],y],()=>e.turned([c,d,y],[0,1,0],t,r,v)),_=t=>.074+.029*t/i;e.id=80,p([[0,_(0)-.004],[i,_(i)-.004]],l.lamp,!0),e.id=81,p(a?[[-.05,.01],[-.046,.03],[-.031,.05],[-.017,.08],[-.007,.087],[.003,.087],[.004,.066]]:[[-.05,.01],[-.017,.08],[.003,.087],[.004,.066]],l.iron),a&&x([[-.086,0],[-.083,.0065],[-.075,.0098],[-.067,.0065],[-.062,.005],[-.05,.014]],l.iron,9);for(let t=0;t<6;t++){let r=t*V/3,v=w=>[c+_(w)*N(r),d+w,y+_(w)*G(r)];o([c+.09*N(r),d+i/2,y+.09*G(r)],()=>e.cord([v(-.004),v(i+.002)],a?.0066:.006,l.iron,a?6:3,null,[N(r),0,G(r)]))}if(a){let t=i*.7,r=_(t);p([[t-.0042,r-.01],[t-.0042,r+.0022],[t+.0042,r+.0028],[t+.0042,r-.01]],l.iron)}if(p([[i-.005,.092],[i-.005,.112],[i+.01,.112]],l.iron),e.id=82,p(a?[[i+.012,.1],[i+.004,.134],[i+.01,.135],[i+.023,.113],[i+.041,.083],[i+.06,.057],[i+.08,.043],[i+.082,.02]]:[[i+.004,.134],[i+.041,.083],[i+.08,.043]],l.copper),e.id=83,x([[i+.076,.03],[i+.108,.03]],l.dark,a?10:6),a)for(let t=0;t<6;t++){let r=(t+.5)*V/3,v=.034;o([c+v*N(r),d+i+.09,y+v*G(r)],()=>e.cord([[c+v*N(r),d+i+.074,y+v*G(r)],[c+v*N(r),d+i+.108,y+v*G(r)]],.005,l.copper,4,null,[N(r),0,G(r)]))}e.id=84,p([[i+.104,.03],[i+.102,.053],[i+.107,.054],[i+.12,.035],[i+.133,.015],[i+.139,.008]],l.copper),a&&x([[i+.134,.008],[i+.141,.0125],[i+.149,.0125],[i+.156,.006],[i+.158,.004],[i+.16,0]],l.copper,10),e.id=85;let h=i+.222,k=(t,r,v)=>Array.from({length:a?15:7},(w,b,A=a?14:6)=>{let f=b/A*je;return[c+(v?t*N(f):0),r+t*G(f),y+(v?0:t*N(f))]});o([c,d+i+.172,y],()=>e.cord(k(.0165,d+i+.173,!0),.0032,l.iron,a?6:3,null,[0,.01,1])),a&&o([c,d+i+.2,y],()=>e.cord(k(.015,d+i+.2005,!1),.0032,l.iron,6,null,[1,.01,0]));let T=h-.07,L=[[-.15,8e-4],[-.141,.0085],[-.126,.0165],[-.11,.015],[-.098,.0085],[-.09,.01],[-.078,.0205],[.078,.0205],[.09,.01],[.098,.0085],[.11,.015],[.126,.0165],[.141,.0085],[.15,8e-4]],B=a?L:[L[0],L[2],L[4],L[6],L[7],L[9],L[11],L[13]];if(e.id=86,o(m(0,T,-.004),()=>{for(let t=0;t<(a?4:1);t++)e.net(B.length-1,1,(r,v,w,b)=>{let[A,f]=B[b],R=qe(.004,f*.45),E=.0085,M=a?[[-f,-.004],[-f+R,E],[0,E+(Math.abs(A)>.1?.0034:6e-4)],[f-R,E],[f,-.004]][t+w]:[w?f:-f,E];e.put(m(M[0],T+A,M[1]),M[0],A,l.iron)})}),a)for(let t of[-.05,.05]){let r=m(0,T+t,.008);o(r,()=>e.turned(r,[0,0,u],[[0,.0098],[.002,.0098],[.0025,.008],[.0062,.007],[.0085,.004],[.0092,0]],l.copper,9))}let O=(t,r,v,w,b,A,f)=>Array.from({length:f+1},(R,E)=>{let M=E/f,W=b+A*M,Z=v+(w-v)*M**.8;return[0,r+Z*G(W),t+Z*N(W)]}),Y=(t,r)=>{let v=S(t),w=v[v.length>>1];o(w,()=>e.cord(v,r,l.iron,a?6:3,a?b=>1+.1*N(4*b):null,[1,0,0]))};e.id=87,Y([[0,h,.004],[0,h,g*.5],[0,h,g-.004],...O(g+.004,h+.031,.031,.007,-V/2,a?8.4:5,a?22:6)],t=>.0078-.0036*t);let $=.02,z=h-.15,H=g*.66-$,D=.137,P=Array.from({length:a?11:4},(t,r,v=a?10:3)=>{let w=r/v*V/2;return[0,z+D*G(w),$+H*(1-N(w))]});if(Y([...O($+.021,z,.021,.005,V,a?7.2:4,a?16:4).reverse(),...P.slice(1),...O($+H,z+D-.02,.02,.005,V/2,a?-7:-4,a?16:4).slice(1)],t=>.0068-.003*Math.abs(2*t-1)),a){let t=m(0,h-.006,$+H*.93);o(t,()=>e.turned(m(0,h-.0185,$+H*.93),[0,1,0],[[0,.0095],[.003,.0112],[.024,.0112],[.027,.0095]],l.copper,8))}}var te=e=>e.toFixed(4),yt=`
vec3 lampGlass(vec3 p,vec4 m,vec3 n,vec3 e,float px){
  vec3 q=vec3(uDoorAt.xy+p.xy-uDoorLamp.xy,p.z-(uDoorLamp.z-uDoorAt.z)*uDoorAt.w); float u=m.x,v=m.y,sunny=step(0.,uDoorAt.w), facet=floor(atan(n.z,n.x)*.955+3.);

  vec2 lean=.0022*vec2(sin(v*6.+facet*2.1)+.4*sin(v*13.+u*2.),sin(u*3.+facet*1.7)*.8);
  vec3 s=q+vec3(lean.x*n.z,lean.y,-lean.x*n.x), eye=e;
  vec3 cup=s-eye*(dot(s.xz,eye.xz)/max(.03,dot(eye.xz,eye.xz))), back=2.*cup-s;
  float r=length(cup.xz), aa=px*.8;
  vec2 fl=vec2(r,cup.y-${te(He+.004)}); float tall=fl.y>0.?.36:.95; float flame=length(vec2(fl.x*(1.+13.*max(0.,fl.y)),fl.y*tall));
  float halo=exp(-15.*length(vec2(fl.x,fl.y*.66))), on=uLanternOn;

  vec3 c=mix(mix(vec3(.105,.085,.070),vec3(.150,.120,.090),clamp(.6*halo,0.,1.)),mix(vec3(.36,.150,.036),vec3(1.08,.62,.205),clamp(.10+1.12*halo,0.,1.)),on);
  c*=.90+.20*drNoise(vec2(u*2.+facet*3.,v*5.));

  float g=mod(atan(back.z,back.x)+.5236,1.0472)-.5236, post=length(back.xz)*abs(sin(g)), rail=abs(back.y-${te(i*.7)});
  float inside=smoothstep(.0,.006,back.y)*smoothstep(${te(i)},${te(i-.006)},back.y);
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

  float edge=min((1.-abs(u))*.042,min(v,1.-v)*${te(i)});
  return c*mix(.42,1.,smoothstep(.0045,.0150,edge));
}
`;var xe=`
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
`;var Ve=e=>fetch(e).then(s=>s.ok?s.arrayBuffer():null).catch(()=>null),Oe=(e,s)=>Be(async()=>{let u=await fetch(`./${e}?v=${s}`);if(!u.ok)throw new Error(`${e} ${u.status}`);return u.arrayBuffer()},e,$e).catch(()=>null),bt=e=>({crown:Oe("crown.bin",e),foot:Oe("tree-foot.bin",e)}),_t=()=>[fetch("./basis/basis_transcoder.js").then(e=>e.ok?e.text():null).catch(()=>null),Ve("./basis/basis_transcoder.wasm")];function ze(e,s){let u=!1,a=null,c=ie(new ne,(e?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+s,"the sky",()=>{u=!0,a?.(c)});return{map:c,phone:e,here(d){u?d(c):a=d}}}var oe={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var Xe=1.5,Pe=[378,137],Ne=[.85,.15],Ze=2.35,Je=[150,118,176],Qe=[31,47,71],ce=e=>e.toFixed(5),et="float skyRate(float v){ float r = "+ce(oe.rateStops[0][1])+`;
`+oe.rateStops.slice(1).map(([e,s],u)=>{let[a]=oe.rateStops[u];return` r = mix(r, ${ce(s)}, clamp((v - ${ce(a)}) / ${ce(e-a)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,tt=`uniform float uSkyShift, uSkyNear;
`+et+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,le=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],Ce=e=>`vec3(${[e>>16,e>>8&255,e&255].map(s=>s.toFixed(1)).join(",")})`,ot=[[44,.84,.2,1.15,.52,.105,.62],[-70,.76,-.16,-1.25,.46,.095,.5],[168,.84,.18,1.2,.44,.09,.5]],J=e=>e.toFixed(4),at=ot.map(([e,s,u,a,c,d,y])=>{let g=e*Math.PI/180,l=[Math.cos(g),Math.sin(g)],m=Math.abs(a),S=Math.sign(a),o=[Math.cos(g+u),Math.sin(g+u)];return{at:[l[0]*s-S*o[0]*m,l[1]*s-S*o[1]*m],R:m,out:o.map(p=>p*S),half:c/m,wide:d,strong:y}}),st=`uniform sampler2D uAirTile; uniform float uAirDrift; varying vec3 vDomeDirection;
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
${at.map(e=>`    wisp(p, vec2(${e.at.map(J)}), ${J(e.R)}, vec2(${e.out.map(J)}), ${J(e.half)}, ${J(e.wide)}, ${J(e.strong)}, body, on);`).join(`
`)}
    tone = mix(tone, (textureLod(uAirTile, p * .19 + vec2(.13 + uAirDrift, .37), 4.).g - .5) * 1.1 * vec3(.30, .17, .10), over);
    ice = mix(ice, body * (.55 + .80 * smoothstep(.25, .80, textureLod(uAirTile, on + vec2(uAirDrift * 1.7, .44), 1.5).g)), over);
  }
  c *= 1. + tone;
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,rt=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${Ce(le[0][1])};
  ${le.slice(1).map(([e,s],u)=>`c = mix(c, ${Ce(s)}, clamp((t - ${le[u][0].toFixed(2)}) / ${(e-le[u][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,pe=[.16,.72],he=(()=>{let s=1867.5*Math.tan(-12.196*Math.PI/180);return{r:2500,foot:s,high:2500*.747*Math.tan(28.74*Math.PI/180)-s,shore:.717,drawn:1.22}})(),ae={y:680,far:300,high:60};function nt(e,s,u){let a=Array.from(e.index.array),c=e.attributes.position,d=[],y=[],g=Object.fromEntries(Object.entries(e.attributes).map(([o,p])=>[o,Array.from(p.array)])),l=new Map,m=(o,p)=>{o>p&&([o,p]=[p,o]);let x=o+"|"+p;if(!l.has(x)){let _=(ae.y-c.getY(o))/(c.getY(p)-c.getY(o));for(let[h,{itemSize:k}]of Object.entries(e.attributes))for(let T=0;T<k;T++)g[h].push(g[h][o*k+T]+(g[h][p*k+T]-g[h][o*k+T])*_);l.set(x,g.position.length/3-1)}return l.get(x)},S=(o,p)=>{for(let x=2;x<o.length;x++)p.push(o[0],o[x-1],o[x])};for(let o=s-u;o<s;o+=3){let p=[],x=[];for(let _=0;_<3;_++){let h=a[o+_],k=a[o+(_+1)%3],T=c.getY(h)>ae.y;if((T?p:x).push(h),T!==c.getY(k)>ae.y){let L=m(h,k);p.push(L),x.push(L)}}S(p,d),S(x,y)}for(let[o,p]of Object.entries(e.attributes))e.setAttribute(o,new Ae(g[o],p.itemSize));return e.setIndex([...a.slice(0,s-u),...d,...a.slice(s+2*u),...a.slice(s+u,s+2*u),...a.slice(s,s+u),...y]),y.length}function $t({scene:e,build:s,plate:u=null,phone:a=!1,halve:c,visibleSun:d,visibleSunOn:y,billow:g=!0,still:l=!1}){let m=new re(new Re(2900,48,32),new de({side:me,fog:!1,depthWrite:!1}));m.material.defines={USE_UV:""};let S={value:0};m.material.onBeforeCompile=n=>{n.uniforms.uAirTile=Le.air,n.uniforms.uAirDrift=S,n.uniforms.uVisibleSun=d,n.uniforms.uVisibleSunOn=y,n.vertexShader=`varying vec3 vDomeDirection;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),n.fragmentShader=xe+st+rt+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = paintedSun(vDomeDirection, domeBlue(1.0 - vUv.y, gl_FragCoord.xy), 0.);`)},m.material.customProgramCacheKey=()=>"sky-dome",m.renderOrder=2,e.add(m);let o=n=>{c&&!a&&c(n),t.visible=!0},p=u?.phone===a?u:ze(a,s),x=p.map;a&&(x.userData.halved=!0),x.colorSpace=be,x.wrapS=ve;let _={value:0},h={value:0},k={value:new Ee},T={value:0},L={value:new Te},B=null;g&&(B=ie(new ne,"./sky_billow.png?v="+s,"the clouds' slow life"),B.wrapS=ve,B.wrapT=Se,B.minFilter=ke,B.generateMipmaps=!1);let O=he.r,Y=he.high,$=n=>new de({map:x,side:me,fog:!1,depthWrite:!1,transparent:n}),z=$(!0),H=$(!1);z.onBeforeCompile=H.onBeforeCompile=n=>{n.uniforms.uVisibleSun=d,n.uniforms.uVisibleSunOn=y,n.uniforms.uSkyShift=_,n.uniforms.uSkyNear=h,n.uniforms.uSkyHeads=k,B&&(n.uniforms.uSkyBillow=L,n.uniforms.uSkyBillowMap={value:B}),n.vertexShader=`varying vec3 vSkyDirection;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),n.fragmentShader=xe+`varying vec3 vSkyDirection; uniform vec4 uSkyHeads;
`+tt+(B?`#define SKY_BILLOW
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
       diffuseColor.a *= 1.0 - smoothstep(${pe[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${pe[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let D=new re(new De(O,O,Y,96,3,!0),z),P=D.geometry,t=new re(P.clone(),H);for(let n of[P,t.geometry]){let{position:K,uv:I}=n.attributes,F=97,j=[];[pe[1],pe[0]].forEach((X,U)=>{for(let q=(U+1)*F;q<(U+2)*F;q++)K.setY(q,(X-.5)*Y),I.setY(q,X)});for(let X of n===P?[0,2]:[1])for(let U=0;U<F-1;U++){let q=X*F+U,ue=q+F;j.push(q,ue,q+1,ue,ue+1,q+1)}n.setIndex(j)}t.renderOrder=3,t.visible=!!x.version,D.add(t),p.here(o),D.position.y=he.foot+Y/2,D.renderOrder=-2,D.onBeforeRender=t.onBeforeRender=(n,K,I)=>{let F=I.matrixWorld.elements;h.value=1-_e.smoothstep(Math.hypot(F[12]-14,F[14]),45,100)},e.add(D);let r=m.geometry.parameters.widthSegments*6,v=13.5*r,w=nt(m.geometry,v,r);m.material.onBeforeRender=(n,K,I,F)=>{let j=I.matrixWorld.elements,X=0;if(x.version&&D.visible&&z.visible&&z.opacity===1&&D.layers.test(I.layers)&&I.isPerspectiveCamera&&I.near<5&&j[12]**2+j[14]**2<ae.far**2&&j[13]>-100&&j[13]<ae.high){let U=I.projectionMatrix.elements;X=j[13]<0||U[2]||U[6]?r+w:2*r+w}F.setDrawRange(0,F.index.count-X)};let b=0,A=Math.PI*2,f=Ze*oe.billowPeak/Math.sqrt(1.5);function R(n){b=n;let K=Ne[0]*Math.sin(A*b/Pe[0])+Ne[1]*Math.sin(A*b/Pe[1]);_.value=Xe/360*K,S.value=b/9e3,L.value.set(...Qe.map(I=>f*Math.sin(A*b/I)))}let E=!1,M=0;function W(n){if(!T.value){k.value.w=M=0;return}M+=n,k.value.set(...Je.map(K=>T.value*.095*(.5-.5*Math.cos(A*M/K))),T.value)}function Z(n){l||(E||R(b+n),W(n))}return{hold(n){E=n},airDrift:S,panoTex:x,billowTex:B,dome:m,band:D,mid:t,shift:_,near:h,grown:T,update:Z,setTime:R,get t(){return b},set still(n){l=n}}}var{sin:ye,cos:we,PI:it,floor:fe}=Math,ct=[[-1.7015,-3.519],[5.169,-3.519]],Ie=.212,zt={value:0},lt=(e,s,u)=>{let a=Math.imul(e,374761393)^Math.imul(s,668265263)^Math.imul(u,1440662683);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},ge=(e,s,u)=>{let a=fe(e),c=fe(s),d=fe(u),y=o=>o*o*(3-2*o),g=y(e-a),l=y(s-c),m=y(u-d),S=0;for(let o=0;o<8;o++)S+=lt(a+(o&1),c+(o>>1&1),d+(o>>2))*(o&1?g:1-g)*(o&2?l:1-l)*(o&4?m:1-m);return S-.5},Fe=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,Ie,.012,0],[9.12,Ie,.012,0]];function Pt(e=!1){let s=e?2:5,u=e?2:3,a=e?Fe.filter((S,o)=>![1,3,5,8,10,11,13,19].includes(o)):Fe,c=4*(s+u),d=[],y=[],g=[];ct.forEach(([S,o],p)=>{let x=d.length/3,_=p?-.01:.012;a.forEach(([h,k,T,L],B)=>{for(let O=0;O<=c;O++){let Y=fe(O%c/(s+u)),$=O%c%(s+u),z=k-T,H,D;if($<s)H=k,D=-z+2*z*$/s;else{let R=($-s)/u*it/2;H=z+T*we(R),D=z+T*ye(R)}let[P,t]=[[H,D],[-D,H],[-H,-D],[D,-H]][Y],r=h>9.15,v=$>=s||$===0?.55:1,w=1+L*(1.5*ge(P*3.1+7*p,h*2.3,t*3.1+5)+1*ge(P*9+3,h*7,t*9+11*p))/k*v,b=r?(.008*P/k*(p?1:-1)+.005*t/k)*(k>.3?1:Math.max(0,(k-.215)/.085))*(h>9.2?1:.55)+(k>.25?.01*ge(P*6,3+p,t*6)-.004:0):0,A=_*(r?-1.3:1);if(P*=w,t*=w,d.push(S+P*we(A)-t*ye(A),h+b,o+t*we(A)+P*ye(A)),y.push(.13+.37*p+(Y%2?.22:0)+.24*D,.1+.4*(h-7.7)),!B||O===c)continue;let f=x+B*(c+1)+O;g.push(f-c-1,f,f+1,f-c-1,f+1,f-c)}})});let l=new Me;l.setAttribute("position",new se(new Float32Array(d),3)),l.setAttribute("uv",new se(new Float32Array(y),2)),l.setIndex(g),l.computeVertexNormals();let m=l.attributes.normal;for(let S=0;S<m.count;S+=c+1){let o=S,p=S+c,x=[m.getX(o)+m.getX(p),m.getY(o)+m.getY(p),m.getZ(o)+m.getZ(p)],_=Math.hypot(...x)||1;for(let h of[o,p])m.setXYZ(h,x[0]/_,x[1]/_,x[2]/_)}return l.setAttribute("color",new se(new Uint8Array(m.count*4).fill(255),4,!0)),l.computeBoundingBox(),l.computeBoundingSphere(),l}var Nt=`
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
`;var Ge=[4.6655,-1.6345],pt=.857,We=.099,ft=1.277,It=-7.8845,Q=[.19,1.071],Ft=e=>2.815+.011*Math.sin(6*e),Gt=(e,s)=>[.0035*Math.sin((s*13+e)*4),.0045*Math.sin((s*13+e)*7)],C=e=>e.toFixed(4),Wt=`
vec3 shutterPaint(vec3 c, vec3 p, vec3 n){
  if(p.z<-7.9207) return c;
  float cx=p.x>1.5?${C(Ge[0])}:${C(Ge[1])}, left=p.x>cx?1.:-1., centre=cx+left*${C(pt)}, v=p.y-2.815-.011*sin(6.*centre);
  bool batten=p.z<-7.8885; float at=(p.x-centre)/${C(We)}+2.5, i=batten?9.+step(.6,v):floor(at), id=fract(sin(i*12.989+centre*7.31)*4375.85), id2=fract(id*37.7);
  vec2 g=batten?vec2(p.x,p.y):vec2(p.y,p.x), s=vec2(.52,1.9), gx=dFdx(g), gy=dFdy(g); float px=max(length(dFdx(p)),length(dFdy(p)));
  vec4 t=textureGrad(uWoodTile,g*s+vec2(id*.71,id2),gx*s,gy*s); float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195;

  c*=mix(vec3(.93,.98,1.04),vec3(1.07,1.03,.93),id);
  c*=mix(vec3(.86,.88,.92),vec3(1.06,1.05,1.02),woodCoat(t.r+.24*hair*fine,k,.52)); c*=mix(vec3(1.),vec3(.80,.85,.90),woodCoat(t.g+.24*hair*fine,k,.34)*.8); c*=mix(vec3(1.),vec3(1.20,1.19,1.12),woodCoat(t.b+.24*hair*fine,k,.22)*.75);
  c*=1.+.20*hair*fine;
  vec3 bare=mix(vec3(.335,.285,.215),vec3(.42,.345,.245),t.r)*(.92+.16*id2)*(1.+.55*hair*fine); bare=mix(bare,c,.36);
  float w=.0010+.8*px;
  if(batten){ float worn=.0015+.007*(t.g-.42)-min(.5*.50-abs(p.x-centre),.0395-abs(v-(v>.6?${C(Q[1])}:${C(Q[0])}))); return mix(c,bare,smoothstep(-w,w,worn)*.85); }
  float u=(fract(at)-.5)*${C(We)}, foot=v, head=${C(ft)}-v, end_=min(foot,head), low=step(foot,head), deep_=mix(id,id2,low);

  float tongue=(.0025+.015*deep_*deep_)*(.65+.7*t.r)+.006*(t.a-.5)*fine-end_, edge_=.0485-abs(u), nick=.024*(t.b-.56)+.005*(id2-.5)-edge_, gone=max(tongue,nick);
  c=mix(c,bare,smoothstep(-w,w,gone)); c*=1.-.30*fine*smoothstep(.0045,.0,abs(gone+.0030));

  c*=1.-.60*(1.-smoothstep(.0010,.0030+px,edge_))/(1.+px*180.); c*=1.+.20*smoothstep(.0012,.0,abs(edge_-.0065)-.0012)*step(px,.006)*step(u,0.);
  float under=min(v<${C(Q[0])}?${C(Q[0]-.0395)}-v:9.,v<${C(Q[1])}?${C(Q[1]-.0395)}-v:9.); c*=mix(vec3(1.),vec3(.55,.60,.72),step(0.,under)*smoothstep(w,-w,under-.016-.012*t.r));
  return abs(n.y)>.7?bare*.72:c; }
`;var ut={front:{a:.546,y:1.332,w:.104,tall:0},rear:{a:.55,y:1.332,w:.118,tall:.15}},Ut=(e,s=ut[e.id])=>({at:[e.x[0]+s.a,e.y[0]+s.y+(s.tall?.04:0)],r:s.w,...s.tall?{foot:e.y[0]+s.y-s.tall}:{}});export{Ge as a,pt as b,We as c,ft as d,It as e,Q as f,Ft as g,Gt as h,Wt as i,Ye as j,mt as k,xt as l,ht as m,yt as n,xe as o,bt as p,_t as q,ze as r,tt as s,le as t,he as u,$t as v,ct as w,zt as x,Pt as y,Nt as z,ut as A,Ut as B};
