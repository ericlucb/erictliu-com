import"./chunk-HMR7YLSZ.js";import{Ha as v,Ia as r,Ma as p,ka as l,pb as m,ta as a}from"./chunk-VFDOUCKO.js";import"./chunk-WOT6VMZA.js";var g=.034,f=15,k={full:40,light:26},w=`uniform float seconds,lens,all; uniform vec3 gust,sun; varying float vOn,vPx,vTilt,vLit;
void main(){
  float k=fract(position.x*7.13+position.z*3.71)*6.2831853, own=fract(k*5.17), age=fract(own+seconds/(12.+8.*fract(k*2.3)))*1.5;
  float up=age*age*(3.-2.*min(1.,age)); vec3 pos=position+vec3(gust.x*up*2.1+.16*sin(seconds*.7+k),up*(.75+.7*own)+.07*sin(seconds*1.1+k*2.),gust.y*up*2.1+.12*cos(seconds*.6+k*1.7));
  vec4 eye=modelViewMatrix*vec4(pos,1.); float d=-eye.z; gl_Position=projectionMatrix*eye;
  vPx=${g.toFixed(3)}*lens*projectionMatrix[1][1]/max(d,.05); vTilt=.42*sin(seconds*.7+k+1.2)+.18*sin(seconds*1.7+k);

  float px=max(vPx,4.); vOn=all*smoothstep(0.,.14,age)*(1.-smoothstep(.80,1.,age))*(1.-smoothstep(${(f*.55).toFixed(1)},${f.toFixed(1)},d))*min(1.,.45+vPx/6.)*smoothstep(.12,.30,d);
  vec3 look=normalize((modelMatrix*vec4(pos,1.)).xyz-cameraPosition); vLit=pow(max(dot(look,sun),0.),3.); gl_PointSize=vOn<.01?0.:px*1.5; if(vOn<.01)gl_Position=vec4(2.,2.,2.,1.);
}`,E=`varying float vOn,vPx,vTilt,vLit;
float seg(vec2 p,vec2 a,vec2 b){ vec2 q=p-a,d=b-a; return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)); }
void main(){
  vec2 p=(gl_PointCoord-.5)*1.5; p.y=-p.y; float c=cos(vTilt),s=sin(vTilt); p=mat2(c,s,-s,c)*p; float px=1./max(vPx,4.), soft=.6*px;
  vec3 warm=mix(vec3(.93,.88,.76),vec3(1.,.93,.70),vLit), cool=vec3(.60,.57,.70); float far=1.-smoothstep(0.,.30+soft,length(p-vec2(0.,.12))), a=far*mix(.62,.95,vLit); vec3 col=warm;
  float near=smoothstep(8.,16.,vPx);
  if(near>0.){
    vec2 hub=vec2(0.,.10); float wide=max(.007,.30*px), thin=min(1.,.007/(.30*px)+.45), hair=0., tip=0., side=0.;
    for(int i=0;i<11;i++){ float t=(float(i)-5.)/5., g=t*1.32; vec2 e=hub+vec2(sin(g)*.40,cos(g)*(.33+.05*sin(float(i)*2.4))); vec2 m=mix(hub,e,.55)+vec2(-.018*t,.03);
      float d=min(seg(p,hub,m),seg(p,m,e)), h=1.-smoothstep(wide-soft*.5,wide+soft,d); if(h>hair){ hair=h; side=t; } tip=max(tip,1.-smoothstep(.019,.019+soft,length(p-e))); }
    float stalk=1.-smoothstep(.009,.009+soft,seg(p,hub,vec2(.012,-.34))), foot=1.-smoothstep(0.,soft,length((p-vec2(.013,-.41))/vec2(.55,1.))-.062), veil=(1.-smoothstep(.36,.40,length((p-hub)*vec2(.95,1.05))))*step(hub.y,p.y)*.16;
    vec3 fan=mix(warm,cool,smoothstep(.1,.5,-side)*(1.-.7*vLit)); vec3 ink=mix(fan,vec3(.52,.44,.36),max(stalk*(1.-hair),0.)); ink=mix(ink,mix(vec3(.30,.19,.12),vec3(.56,.36,.19),smoothstep(-.005,.02,p.x)),foot);
    float A=max(max(max(hair*thin,tip*.9),max(stalk*.8,foot)),veil); col=mix(col,ink,near); a=mix(a,A,near);
  }
  a*=vOn*(.72+.28*vLit); if(a<.01)discard; gl_FragColor=vec4(pow(col,vec3(2.2))*(1.+.9*vLit),a);
  #include <colorspace_fragment>
}`;function b(d,{wind:u=null,sun:x=[.8,.42,.43],all:n={value:1}}={}){let o=new r;o.setAttribute("position",new v(d,3)),o.computeBoundingSphere(),o.boundingSphere.radius+=3.5;let e={seconds:{value:0},lens:{value:400},all:n,gust:{value:new a(.92,.39,0)},sun:{value:new a(...x).normalize()}},h=new l,t=new m(o,new p({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:w,fragmentShader:E}));return t.name="meadow_seeds",t.onBeforeRender=i=>{let s=i.getRenderTarget();e.lens.value=.5*(s?s.height:i.getDrawingBufferSize(h).y)},{points:t,uniforms:e,update(i,s){if(t.visible=s&&n.value>.01,!t.visible)return;e.seconds.value=i;let c=u?.();c&&e.gust.value.copy(c)}}}export{k as SEEDS,b as createSeeds};
