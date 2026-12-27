import{A as p,Da as x,Ka as d,Ma as h,Sa as g,da as f,la as m,s as l,v as s,vb as b,y as u}from"./chunk-HVZF5DDO.js";var k={lime:{value:null},bed:{value:null},air:{value:null}},q=`
vec4 h4(vec2 p){ return fract(sin(vec4(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9)),dot(p,vec2(77.3,157.1))))*43758.5453); }
float n1(vec2 p,vec2 period,float seed){
  vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  #define AT(a) h4(mod(i+a,period)+seed).x
  return mix(mix(AT(vec2(0.,0.)),AT(vec2(1.,0.)),f.x),mix(AT(vec2(0.,1.)),AT(vec2(1.,1.)),f.x),f.y);
}`,L=`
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
}`,R=`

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
}`,H=`
vec4 paint(vec2 uv){

  vec2 bend=vec2(n1(uv*vec2(3.,2.),vec2(3.,2.),211.),n1(uv*vec2(2.,3.),vec2(2.,3.),223.))-.5;
  vec2 p=uv+vec2(.10,.13)*bend+.02*(vec2(n1(uv*vec2(7.,9.),vec2(7.,9.),227.),n1(uv*vec2(8.,6.),vec2(8.,6.),229.))-.5);
  float body=.62*n1(p*vec2(3.,7.),vec2(3.,7.),233.)+.38*n1(p*vec2(5.,13.),vec2(5.,13.),239.);
  float comb=.40*n1(p*vec2(7.,46.),vec2(7.,46.),241.)+.34*n1(p*vec2(11.,97.),vec2(11.,97.),251.)+.26*n1(p*vec2(17.,190.),vec2(17.,190.),257.);
  float tails=smoothstep(.51,.82,body)*smoothstep(.30,.72,comb+.30*(body-.5));
  float brush=.44*n1(p*vec2(4.,17.),vec2(4.,17.),263.)+.33*n1(p*vec2(9.,41.),vec2(9.,41.),269.)+.23*n1(p*vec2(23.,88.),vec2(23.,88.),271.);
  float veil=smoothstep(.42,.80,.6*n1(uv*vec2(2.,4.),vec2(2.,4.),277.)+.4*n1(p*vec2(4.,9.),vec2(4.,9.),281.));
  return vec4(tails,brush,veil,1.);
}`;function S(e,c,t,a,w=null){let r=new h(-1,1,1,-1,0,1),i=new g,o=new x(new d(2,2),new b({glslVersion:f,depthTest:!1,depthWrite:!1,uniforms:{uFrom:{value:w}},vertexShader:"in vec3 position; out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"precision highp float; precision highp int; uniform highp sampler2D uFrom; in vec2 vUv; out vec4 result;"+q+c+"void main(){ result=paint(vUv); }"}));return o.frustumCulled=!1,i.add(o),{scene:i,camera:r,paint(v=!0,y=8){let E=e.getRenderTarget(),T=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1;let n=new m(t,t,{depthBuffer:!1,generateMipmaps:v,wrapS:l,wrapT:l,minFilter:v?p:s,magFilter:v?u:s,anisotropy:v?Math.min(y,e.capabilities.getMaxAnisotropy()):1});return e.setRenderTarget(n),e.render(i,r),o.material.dispose(),o.geometry.dispose(),e.setRenderTarget(E),e.shadowMap.autoUpdate=T,n.texture.name="surface-"+a,n}}}function j(e,{size:c=1024}={}){for(let[t,a]of[["lime",L],["bed",R],["air",H]])k[t].value=S(e,a,c,t).paint().texture}var A=`
uniform sampler2D uLimeTile;
float limeRelief(vec2 p,vec2 sun,float lit){
  vec4 a=texture2D(uLimeTile,p/1.6), b=texture2D(uLimeTile,vec2(p.x*.8+p.y*.6,p.y*.8-p.x*.6)/4.3+.21);
  vec2 slope=(a.rg-.5)/.9+.55*(vec2(b.r*.8-b.g*.6,b.r*.6+b.g*.8)-vec2(.1,.7))/.9;
  float rake=-dot(slope,mix(vec2(.06,.62),sun*1.35+vec2(0.,.30),lit));
  return 1.+clamp(rake,-.30,.24)-.07*smoothstep(.40,.10,a.b)*smoothstep(.2,.7,b.b);
}
`,M=`
vec3 clay(vec2 p,vec2 sun,float lit){
  vec4 skin=texture2D(uLimeTile,p*vec2(1.7,1.15));
  float rake=-dot((skin.rg-.5)/.9,mix(vec2(.05,.40),sun*1.1,min(lit,1.)));
  vec3 c=vec3(1.+clamp(rake,-.26,.22)+.55*(skin.a-.5)*.3)*mix(vec3(.80,.74,.74),vec3(1.),smoothstep(.08,.42,skin.b));
  return mix(vec3(1.),c,.55);
}
`,F=`

vec3 lakeBed(vec2 p,float down,vec2 slant,float lit,float t,vec2 wobble,vec2 gx,vec2 gy){
  vec2 q=p+slant*down+wobble*(.05+.16*min(down,1.));


  float texels=float(textureSize(uBedTile,0).x), along=length(gx), up=length(gy), grain=max(along,up);
  vec4 a=textureLod(uBedTile,q/2.2,log2(max(texels*sqrt(along*up)/2.2,1.))), b=textureLod(uBedTile,vec2(q.x*.78-q.y*.62,q.y*.78+q.x*.62)/3.7+.31,log2(max(texels*sqrt(along*up)/3.7,1.)));
  float v=mix(a.r,b.r,.35), wet=smoothstep(.0,.20,down);
  vec3 sand=mix(vec3(.76,.67,.49),vec3(.88,.82,.67),wet)*(.88+.24*v), stone=mix(vec3(.34,.40,.40),vec3(.74,.72,.64),v)*mix(vec3(.90,1.,1.06),vec3(1.10,.97,.84),a.b);
  vec3 c=mix(sand,mix(stone,sand,.45),a.g*.60*(1.-.55*wet));


  vec2 drift=vec2(.030,.019)*t, k=vec2(q.x*.82+q.y*.57,(q.y*.82-q.x*.57)*.50)/5.6+wobble*.11; float soft=.0133;
  float wide=textureLod(uBedTile,k+drift*.6,log2(texels*max(soft,grain/5.6))).a, over=textureLod(uBedTile,vec2(k.y,-k.x)*.77-drift.yx*.6+.4,log2(texels*max(soft,grain/7.))).a;
  float net=wide+.8*over, glow=.20+.44*smoothstep(.04,.85,net)+.36*smoothstep(.42,.84,net);

  float bunch=.35+.75*smoothstep(.30,.75,textureLod(uBedTile,(p+.6*t*vec2(.11,.07))/23.+.13,log2(max(texels*grain/23.,1.))).r+.5*(b.r-.5));
  float web=lit*bunch*glow*smoothstep(.03,.40,down)*(1.-smoothstep(.8,1.9,down));
  c*=mix(vec3(.42,.52,.66),vec3(1.),lit)*(.95+.15*web);


  vec3 through=exp(-down*vec3(1.02,.50,.62));
  return c*through+mix(vec3(.058,.135,.165),vec3(.125,.245,.250),lit)*(1.-through)+vec3(.060,.062,.046)*web*wet;
}
`;export{k as a,S as b,j as c,A as d,M as e,F as f};
