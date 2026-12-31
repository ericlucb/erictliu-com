import{B as _,D as T,Eb as H,Ia as k,Qa as S,Ta as R,Za as q,ga as A,pa as L,v as y,y as b}from"./chunk-JSTL4IB7.js";var D={lime:{value:null},bed:{value:null},air:{value:null}},O=`
vec4 h4(vec2 p){ return fract(sin(vec4(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9)),dot(p,vec2(77.3,157.1))))*43758.5453); }
float n1(vec2 p,vec2 period,float seed){
  vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  #define AT(a) h4(mod(i+a,period)+seed).x
  return mix(mix(AT(vec2(0.,0.)),AT(vec2(1.,0.)),f.x),mix(AT(vec2(0.,1.)),AT(vec2(1.,1.)),f.x),f.y);
}`,B=`
float lime(vec2 uv){
  vec2 warp=uv+.035*vec2(n1(uv*4.,vec2(4.),5.),n1(uv*4.,vec2(4.),9.));

  float pass=0.;
  for(int k=0;k<3;k++){
    float f=float(k); vec2 u=warp+vec2(.31,.17)*f;
    vec2 q=k==1?vec2(u.x+u.y,u.y-u.x):k==2?vec2(u.x-u.y,u.y+u.x):u;
    float n=n1(q*vec2(4.,11.),vec2(4.,11.)*(k==0?1.:2.),21.+f*7.);
    pass=max(pass,smoothstep(.22,.92,n)*(1.-.12*f));
  }
  float lip=smoothstep(.60,.635,n1(warp*vec2(5.,8.),vec2(5.,8.),41.));
  float mid=n1(uv*vec2(46.,64.),vec2(46.,64.),51.), grit=n1(uv*190.,vec2(190.),61.), fine=n1(uv*320.,vec2(320.),71.);

  float pit=0.; vec2 q=uv*44., c=floor(q);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); vec4 h=h4(mod(o,44.)+81.);
    float r=.06+.13*h.w; pit=max(pit,step(.66,h.x)*(1.-smoothstep(r*.45,r,length((q-o-h.yz)*vec2(1.,1.2)))));  }
  return .0040*pass+.0011*lip+.00105*mid+.00075*grit+.00045*fine-.0011*pit;
}
vec4 paint(vec2 uv){
  float e=1./1024., m=1.6*e, h=lime(uv);
  vec2 slope=vec2(lime(uv+vec2(e,0.))-lime(uv-vec2(e,0.)),lime(uv+vec2(0.,e))-lime(uv-vec2(0.,e)))/(2.*m);
  return vec4(clamp(.5+slope*.9,0.,1.),clamp(h/.0072,0.,1.),n1(uv*190.,vec2(190.),61.));
}`,I=`

vec4 stones(vec2 uv,float n,float seed,float share,float big){
  vec2 q=uv*n,c=floor(q); vec4 got=vec4(0.); float top=-1.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 o=c+vec2(float(i),float(j)); vec4 h=h4(mod(o,n)+seed), g=h4(mod(o,n)+seed+37.);
    if(h.x>share)continue;
    vec2 r=q-o-.5-(h.yz-.5)*.55; float a=6.28*h.w; r=vec2(r.x*cos(a)+r.y*sin(a),r.y*cos(a)-r.x*sin(a));
    r.y*=1.15+.7*g.x; r+=.05*vec2(sin(r.y*9.+a),cos(r.x*8.-a));
    float size=big*(.24+.24*g.y), d=length(r)/size;
    if(d<1.&&g.z>top){ top=g.z; got=vec4(1.-smoothstep(.86,1.,d),.30+.52*g.w,1.-d*d,g.x); }
  }
  return got;
}
float net(vec2 uv,float n,float seed){
  vec2 q=uv*n+.22*vec2(sin(6.2832*(uv.y*3.+uv.x)),cos(6.2832*(uv.x*3.-uv.y))),c=floor(q); float a=9.,b=9.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); vec4 h=h4(mod(o,n)+seed);
    float d=length(q-o-.12-.76*h.xy); if(d<a){b=a;a=d;}else if(d<b)b=d; }
  return pow(1.-smoothstep(0.,.52,b-a),2.6)*(.55+.45*smoothstep(.2,.7,a));
}
vec4 paint(vec2 uv){

  float drift=n1(uv*3.,vec2(3.),13.), lie=uv.y*17.+.55*sin(6.2832*(uv.x*2.+uv.y))+.8*n1(uv*5.,vec2(5.),17.);
  float v=.50+.075*sin(6.2832*lie)+.07*(n1(uv*vec2(210.),vec2(210.),19.)-.5)+.12*(n1(uv*9.,vec2(9.),23.)-.5), on=0., hue=.5;
  for(int k=0;k<4;k++){
    float f=float(k); vec4 s=stones(uv+.19*f,k==0?64.:k==1?38.:k==2?19.:9.,101.+19.*f,k<2?.30+.75*smoothstep(.45,.70,drift):k==2?.34:.20,k==3?1.25:1.1);
    v*=1.-.30*smoothstep(0.,.4,s.x)*(1.-s.x);
    v=mix(v,s.y*(.62+.52*s.z),s.x); on=max(on*(1.-s.x),s.x); hue=mix(hue,s.w,s.x);
  }
  return vec4(clamp(v,0.,1.),on,hue,clamp(net(uv,7.,151.)+.35*net(uv+.3,12.,171.),0.,1.));
}`,N=`
vec4 paint(vec2 uv){

  vec2 bend=vec2(n1(uv*vec2(3.,2.),vec2(3.,2.),211.),n1(uv*vec2(2.,3.),vec2(2.,3.),223.))-.5;
  vec2 p=uv+vec2(.10,.13)*bend+.02*(vec2(n1(uv*vec2(7.,9.),vec2(7.,9.),227.),n1(uv*vec2(8.,6.),vec2(8.,6.),229.))-.5);
  float body=.62*n1(p*vec2(3.,7.),vec2(3.,7.),233.)+.38*n1(p*vec2(5.,13.),vec2(5.,13.),239.);
  float comb=.40*n1(p*vec2(7.,46.),vec2(7.,46.),241.)+.34*n1(p*vec2(11.,97.),vec2(11.,97.),251.)+.26*n1(p*vec2(17.,190.),vec2(17.,190.),257.);
  float tails=smoothstep(.51,.82,body)*smoothstep(.30,.72,comb+.30*(body-.5));
  float brush=.44*n1(p*vec2(4.,17.),vec2(4.,17.),263.)+.33*n1(p*vec2(9.,41.),vec2(9.,41.),269.)+.23*n1(p*vec2(23.,88.),vec2(23.,88.),271.);
  float veil=smoothstep(.42,.80,.6*n1(uv*vec2(2.,4.),vec2(2.,4.),277.)+.4*n1(p*vec2(4.,9.),vec2(4.,9.),281.));
  return vec4(tails,brush,veil,1.);
}`;function z(e,a,n,o,c=null){let f=new R(-1,1,1,-1,0,1),i=new q,l=new k(new S(2,2),new H({glslVersion:A,depthTest:!1,depthWrite:!1,uniforms:{uFrom:{value:c}},vertexShader:"in vec3 position; out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"precision highp float; precision highp int; uniform highp sampler2D uFrom; in vec2 vUv; out vec4 result;"+O+a+"void main(){ result=paint(vUv); }"}));l.frustumCulled=!1,i.add(l);let h=e.capabilities.getMaxAnisotropy();return{scene:i,camera:f,linked:()=>e.compileAsync(i,f),paint(p=!0,m=8){let t=e.getRenderTarget(),v=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1;let d=new L(n,n,{depthBuffer:!1,generateMipmaps:p,wrapS:y,wrapT:y,minFilter:p?T:b,magFilter:p?_:b,anisotropy:p?Math.min(m,h):1});return e.setRenderTarget(d),e.render(i,f),l.material.dispose(),l.geometry.dispose(),e.setRenderTarget(t),e.shadowMap.autoUpdate=v,d.texture.name="surface-"+o,d}}}function W(e,{size:a=1024}={}){let n=[["lime",B],["bed",I],["air",N]].map(([o,c])=>[o,z(e,c,a,o)]);return Promise.all(n.map(([,o])=>o.linked())).then(()=>{for(let[o,c]of n)D[o].value=c.paint().texture})}var j=`
uniform sampler2D uLimeTile;
float limeRelief(vec2 p,vec2 sun,float lit){
  vec4 a=texture2D(uLimeTile,p/1.6), b=texture2D(uLimeTile,vec2(p.x*.8+p.y*.6,p.y*.8-p.x*.6)/4.3+.21);
  vec2 slope=(a.rg-.5)/.9+.55*(vec2(b.r*.8-b.g*.6,b.r*.6+b.g*.8)-vec2(.1,.7))/.9;
  float rake=-dot(slope,mix(vec2(.06,.62),sun*1.35+vec2(0.,.30),lit));
  return 1.+clamp(rake,-.30,.24)-.07*smoothstep(.40,.10,a.b)*smoothstep(.2,.7,b.b);
}
`,C=`
vec3 clay(vec2 p,vec2 sun,float lit){
  vec4 skin=texture2D(uLimeTile,p*vec2(1.7,1.15));
  float rake=-dot((skin.rg-.5)/.9,mix(vec2(.05,.40),sun*1.1,min(lit,1.)));
  vec3 c=vec3(1.+clamp(rake,-.26,.22)+.55*(skin.a-.5)*.3)*mix(vec3(.80,.74,.74),vec3(1.),smoothstep(.08,.42,skin.b));
  return mix(vec3(1.),c,.55);
}
`,G=`

vec3 lakeBed(vec2 p,float down,vec2 slant,float lit,float t,vec2 wobble,vec2 gx,vec2 gy){
  vec2 q=p+slant*down+wobble*(.05+.16*min(down,1.));


  float texels=float(textureSize(uBedTile,0).x), along=length(gx), up=length(gy), grain=max(along,up);
  vec4 a=textureLod(uBedTile,q/2.2,log2(max(texels*sqrt(along*up)/2.2,1.))), b=textureLod(uBedTile,vec2(q.x*.78-q.y*.62,q.y*.78+q.x*.62)/3.7+.31,log2(max(texels*sqrt(along*up)/3.7,1.)));
  float v=mix(a.r,b.r,.35), wet=smoothstep(.0,.20,down);

  vec3 sand=mix(vec3(.79,.68,.49),vec3(.71,.625,.455),wet)*(.92+.16*v), stone=mix(vec3(.42,.42,.38),vec3(.76,.69,.55),v)*mix(vec3(.88,.98,1.08),vec3(1.12,.97,.82),a.b);
  vec3 c=mix(sand,stone,a.g*.16);



  { float shoal=1.-smoothstep(.15,1.0,down), rh=1.-smoothstep(.016,.040,grain);
    if (shoal*rh>0.) { vec2 r_=q+vec2(.30*sin(q.y*.9+1.3*sin(q.x*.55)),.30*sin(q.x*.8+1.1*sin(q.y*.6)));
      float ph=dot(r_,vec2(.62,.78))/.092+1.6*(b.g-.5), crest=pow(.5+.5*sin(ph*6.2832),3.)*smoothstep(.25,.65,a.b+.35*b.r);
      c*=1.+shoal*rh*(.075*crest-.030); }
    float ph_=1.-smoothstep(.025,.070,grain);
    if (shoal*ph_>0.) { vec2 g_=q/.24, i_=floor(g_), f_=fract(g_)-.5; float h1=fract(sin(dot(i_,vec2(127.1,311.7)))*43758.5), h2=fract(sin(dot(i_,vec2(269.5,183.3)))*43758.5);
      if (h1<.42*smoothstep(.28,.70,a.b+.30*(b.g-.5))) { vec2 o_=(vec2(h2,fract(h1*91.7))-.5)*.45, d_=f_-o_; float ang=h2*6.2832; mat2 m_=mat2(cos(ang),-sin(ang),sin(ang),cos(ang));
        float rr=.13+.22*fract(h2*37.3)*fract(h1*5.1), ell=.58+.3*fract(h1*13.), soft=.12+.55*min(down,1.)+grain/.24*1.5;
        float e_=length((m_*d_)/vec2(rr,rr*ell)), es=length((m_*(d_-vec2(.18,.13)*rr))/vec2(rr,rr*ell));
        float peb=1.-smoothstep(1.-soft,1.+soft*.4,e_), sh=(1.-smoothstep(1.-soft,1.+soft*.6,es))*(1.-peb), crown=1.-smoothstep(.0,.9,length(d_+vec2(.28,.22)*rr)/rr);
        vec3 tone=mix(vec3(.54,.49,.42),vec3(.52,.51,.48),fract(h1*7.3))*(.92+.16*fract(h2*3.7));
        c*=1.-.07*sh*shoal*ph_; c=mix(c,tone*(.90+.22*crown),peb*shoal*ph_*.80); } } }
  c*=mix(vec3(.42,.52,.66),vec3(1.),lit);



  vec3 through=exp(-down*vec3(1.42,1.05,1.26));
  return c*through+mix(vec3(.052,.092,.118),vec3(.082,.140,.166),lit)*(1.-through);
}
`;var E=[{id:"front",x:[1.683,2.775],y:[.09,2.09],z:[.472,.548],out:.145,hinge:[1.683,.699],side:1,paint:"WEB_HM_home_paint_8",frame:"WEB_HM_home_paint_13",frameUV:(e,a)=>[.1+.8*a,e*4],wall:.394,cased:.1,wains:[.38,.43],inTo:[2.25,-1.3],outTo:[2.25,2.7],nearOut:1.3},{id:"rear",x:[.916,2.016],y:[.25,2.25],z:[-7.59,-7.505],out:.131,bare:!0,stand:.102,hinge:[.916,-7.727],side:-1,paint:"WEB_HM_home_paint_9",frame:"WEB_HM_home_garden_27",frameUV:(e,a,n)=>[.129+.675*e/n,.607+.139*a],tint:[1.4,.9,.48],wall:-7.432,wains:[-7.445,-7.38],inTo:[1.47,-6.3],outTo:[1.47,-9.8],nearOut:2.4}],M=E[0];for(let e of E)e.inner=(e.side>0?e.z[0]:e.z[1])+e.side*e.out;for(let e of E)e.at=[(e.x[0]+e.x[1])/2,.88,e.hinge[1]+e.side*-.08];function P(e,a,n,o=M){return a[0]<o.x[0]-.002||n[0]>o.x[1]+.002||a[1]<o.y[0]-.002||n[1]>o.y[1]+.002||a[2]<o.z[0]||n[2]>o.z[1]?!1:e==="x_wood"||e==="x_iron"||e==="x_wood_v"&&a[1]>o.y[0]+.24&&n[1]<o.y[1]-.22}function Y(e,a,n,o=M){return(e==="x_wood_pine"||e==="x_wood_dark_v")&&a[0]>o.x[0]-.08&&n[0]<o.x[1]+.08&&a[2]>o.wains[0]&&n[2]<o.wains[1]&&n[1]<1.36}var V=-32768,X=.1,J=1.4,Q=1.8,Z=.1,$={x:[-4.904,7.916],z:[-7.783,.758],top:8.42},ee=(e,a,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(a-e)));return o*o*(3-2*o)},te=3.9,oe=3.2,ne=4.5,ae=1.8,ie=3.4,re=[.12,.2],se=18,ce=2.8,le=8,ve=25,pe=30,ue=.3,fe=.05,x=null,F=typeof matchMedia=="function"&&matchMedia("(hover: none) and (pointer: coarse)").matches,u=F?{in:"tap to enter",out:"tap to go out",wait:"opening\u2026"}:{in:"click or press enter",out:"click or press enter to go out",wait:"opening\u2026"};function de(){if(x)return x;let e=document.createElement("div");e.id="door",e.hidden=!0,e.setAttribute("role","status"),e.setAttribute("aria-live","polite");let a="calc(20% + env(safe-area-inset-bottom,0px))",n="0 1px 3px rgba(20,20,40,.55),0 0 14px rgba(20,20,40,.35)",o="0 0 2px rgba(20,20,40,.8),0 1px 4px rgba(20,20,40,.75),0 0 14px rgba(20,20,40,.6),0 0 26px rgba(20,20,40,.4)";e.style.cssText="position:fixed;left:50%;bottom:"+a+';transform:translateX(-50%);z-index:40;pointer-events:none;color:#f4efe3;font:13px/1 -apple-system,"SF Pro Text",sans-serif;letter-spacing:.14em;white-space:nowrap;text-shadow:'+n+";transition:opacity .35s ease;opacity:0",document.body.appendChild(e);let c=null,f="",i=!1,l=!1,h=()=>{i&&c&&c()},r=null,p=t=>t.timeStamp??performance.now(),m=t=>Math.hypot(t.clientX-r.x,t.clientY-r.y)>=8;return addEventListener("pointerdown",t=>{r=i&&c&&t.target?.tagName==="CANVAS"&&t.isPrimary&&t.button===0?{id:t.pointerId,x:t.clientX,y:t.clientY,t:p(t)}:null},!0),addEventListener("pointermove",t=>{r&&t.pointerId===r.id&&m(t)&&(r=null)},!0),addEventListener("pointercancel",()=>{r=null},!0),addEventListener("pointerup",t=>{if(r&&t.pointerId===r.id&&!m(t)){let v=p(t)-r.t;v>=0&&v<400&&h()}r=null},!0),addEventListener("keydown",t=>{(t.key==="Enter"||t.key.toLowerCase()==="e")&&!t.metaKey&&!t.ctrlKey&&!t.altKey&&!t.repeat&&!t.target?.closest?.('input, select, textarea, button, [contenteditable="true"]')&&h()}),x={show(t,v,d=1,g=null){c=v||null;let s=u[t]||t;if(g?(e.style.left=(g[0]*100).toFixed(2)+"%",e.style.bottom=(g[1]*100).toFixed(2)+"%",l||(e.style.textShadow=o),l=!0):l&&(e.style.left="50%",e.style.bottom=a,e.style.textShadow=s===u.in||s===u.out?o:n,l=!1),s!==f){let w=!v&&s.endsWith("%");e.classList.toggle("entering",w),w?(r=null,e.setAttribute("role","progressbar"),e.setAttribute("aria-label","Opening the house"),e.setAttribute("aria-live","off"),e.setAttribute("aria-valuenow",String(parseFloat(s))),e.style.setProperty("--loaded",String(parseFloat(s)/100))):(e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.removeAttribute("aria-label"),e.removeAttribute("aria-valuenow")),f=s,e.textContent=s,e.style.fontSize=d<1?"11px":s===u.in?"17px":"13px",e.style.fontWeight=s===u.in?"600":"",l||(e.style.textShadow=s===u.in||s===u.out?o:n)}i||(i=!0,e.hidden=!1,requestAnimationFrame(()=>{i&&(e.style.opacity="")})),e.style.opacity=i?String((v?.92:s.endsWith("%")?.96:.6)*d):"0"},get asks(){return i},hide(){i&&(i=!1,c=r=null,e.style.opacity="0",setTimeout(()=>{i||(e.hidden=!0)},360))}},x}export{D as a,z as b,W as c,j as d,C as e,G as f,E as g,P as h,Y as i,V as j,X as k,J as l,Q as m,Z as n,$ as o,ee as p,te as q,oe as r,ne as s,ae as t,ie as u,re as v,se as w,ce as x,le as y,ve as z,pe as A,ue as B,fe as C,u as D,de as E};
