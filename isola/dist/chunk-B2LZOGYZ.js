var i={value:{x:0,y:0}},m={value:0},p={value:0},x={value:0},f={value:{x:0,y:-9,z:0,w:0}},v={value:{x:0,y:1,z:0}},d={value:1},h=`if((roomPoint.x>.98||roomPoint.y>1.)&&abs(normalize(cross(dFdx(roomPoint),dFdy(roomPoint))).y)>.9&&(abs(roomPoint.y-.10)<.02||abs(roomPoint.y-.52)<.02||abs(roomPoint.y-2.812)<.03)){
            vec3 sunLit=max(lightMapTexel.rgb,vec3(.001)); float sunFull=dot(sunLit,vec3(.2126,.7152,.0722)), sunMost=roomPoint.y>1.||roomPoint.x<1.?.046:.068;
            outgoingLight*=mix(vec3(1.),min(sunFull,sunMost+.008*(1.-exp(-(sunFull-sunMost)/.05)))*mix(sunLit/sunFull,roomPoint.y<.2?vec3(1.07,.98,1.04):vec3(1.09,.985,.90),smoothstep(sunMost-.004,sunMost+.03,sunFull))/sunLit,smoothstep(sunMost,sunMost+.01,sunFull)); }`,a=Math.hypot(.468,.662,.587),l=[.468/a,.662/a,.587/a],t={wall:.545,at:[[2.2,3.4555],[5.93,3.4195]],half:[.43,.6]},o=e=>{let n=String(+e.toFixed(4));return/\./.test(n)?n:n+"."};var c=`
float sunLaid(vec3 p, vec3 n){
  const vec3 s=vec3(${l.map(o).join(",")}); float t=(${o(t.wall)}-p.z)/s.z, face=max(dot(n,s),0.)/s.y; if(t<2.||p.y>2.4||face<.02) return 0.;
  vec2 h=p.xy+s.xy*t; vec2 d=h-(h.x<4.?vec2(${t.at[0].map(o).join(",")}):vec2(${t.at[1].map(o).join(",")})); if(abs(d.x)>.6||abs(d.y)>.75||h.x>4.&&p.y<.30) return 0.;
  float soft=.010+.0075*t, v=clamp(d.y/${o(2*t.half[1])}+.5,0.,1.), side=${o(t.half[0])}-.085*v*v+.007*sin(d.y*15.+h.x);
  float on=(1.-smoothstep(side-soft*1.2,side+soft*1.2,abs(d.x)))*(1.-smoothstep(${o(t.half[1])}-soft,${o(t.half[1])}+soft,abs(d.y)));
  float bar=max(1.-smoothstep(.010,.016+soft,abs(d.x)),1.-smoothstep(.010,.016+soft,abs(d.y-.028)));
  return on*(1.-.78*bar)*min(face,1.2); }

vec3 sunTaken(vec3 c, float on){ float l=dot(c,vec3(.2126,.7152,.0722)); return c*(1.+on*mix(vec3(4.0,2.75,1.25),vec3(1.05,.72,.20),smoothstep(.03,.42,l))); }
`;function y(e){let n=e.material,u=n.onBeforeCompile;return n.onBeforeCompile=(s,r)=>{u(s,r),s.uniforms.uSunDown=i,s.fragmentShader=`uniform vec2 uSunDown;
`+c+s.fragmentShader.replace("#include <opaque_fragment>",`if(uSunDown.x<.999) outgoingLight=sunTaken(outgoingLight,sunLaid(vHandAt,normalize(vHandN))*(1.-uSunDown.x));
#include <opaque_fragment>`)},e}export{i as a,m as b,p as c,x as d,f as e,v as f,d as g,h,c as i,y as j};
