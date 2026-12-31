var i={value:{x:0,y:0}},m={value:0},x={value:1},v=t=>{let o=(a,n)=>{let u=Math.min(1,Math.max(0,(t-a)/(n-a)));return u*u*(3-2*u)};return t<.5?1-o(.04,.11):o(.77,.84)},h={value:0},c={value:0},l=(t,o,a)=>{let n=Math.min(Math.max((a-t)/(o-t),0),1);return n*n*(3-2*n)},d={get value(){let t=c.value;return Math.max(1-l(.03,.1,t),l(.77,.92,t))}},_={get value(){return c.value<.5?Math.min(1,m.value/.86):0}},L=`#ifndef FULL_NIGHT
#define FULL_NIGHT
float fullNight(float at_){ return smoothstep(.31,.43,at_)*(1.-smoothstep(.62,.70,at_)); }
float sunGone(float at_){ return smoothstep(.19,.262,at_)*(1.-smoothstep(.62,.70,at_)); }
float atDusk(float at_){ return smoothstep(.19,.262,at_)*(1.-smoothstep(.29,.40,at_)); }
#endif
`,y={value:{x:0,y:-9,z:0,w:0}},g={value:{x:0,y:1,z:0}},M={value:1},N=`if((roomPoint.x>.98||roomPoint.y>1.)&&abs(normalize(cross(dFdx(roomPoint),dFdy(roomPoint))).y)>.9&&(abs(roomPoint.y-.10)<.02||abs(roomPoint.y-.52)<.02||abs(roomPoint.y-2.812)<.03)){
            vec3 sunLit=max(lightMapTexel.rgb,vec3(.001)); float sunFull=dot(sunLit,vec3(.2126,.7152,.0722)), sunMost=roomPoint.y>1.||roomPoint.x<1.?.046:.068;
            outgoingLight*=mix(vec3(1.),min(sunFull,sunMost+.008*(1.-exp(-(sunFull-sunMost)/.05)))*mix(sunLit/sunFull,roomPoint.y<.2?vec3(1.07,.98,1.04):vec3(1.09,.985,.90),smoothstep(sunMost-.004,sunMost+.03,sunFull))/sunLit,smoothstep(sunMost,sunMost+.01,sunFull)); }`,r=Math.hypot(.468,.662,.587),p=[.468/r,.662/r,.587/r],s={wall:.545,at:[[2.2,3.4555],[5.93,3.4195]],half:[.43,.6]},e=t=>{let o=String(+t.toFixed(4));return/\./.test(o)?o:o+"."};var f=`
float sunLaid(vec3 p, vec3 n){
  const vec3 s=vec3(${p.map(e).join(",")}); float t=(${e(s.wall)}-p.z)/s.z, face=max(dot(n,s),0.)/s.y; if(t<2.||p.y>2.4||face<.02) return 0.;
  vec2 h=p.xy+s.xy*t; vec2 d=h-(h.x<4.?vec2(${s.at[0].map(e).join(",")}):vec2(${s.at[1].map(e).join(",")})); if(abs(d.x)>.6||abs(d.y)>.75||h.x>4.&&p.y<.30) return 0.;
  float soft=.010+.0075*t, v=clamp(d.y/${e(2*s.half[1])}+.5,0.,1.), side=${e(s.half[0])}-.085*v*v+.007*sin(d.y*15.+h.x);
  float on=(1.-smoothstep(side-soft*1.2,side+soft*1.2,abs(d.x)))*(1.-smoothstep(${e(s.half[1])}-soft,${e(s.half[1])}+soft,abs(d.y)));
  float bar=max(1.-smoothstep(.010,.016+soft,abs(d.x)),1.-smoothstep(.010,.016+soft,abs(d.y-.028)));
  return on*(1.-.78*bar)*min(face,1.2); }

vec3 sunTaken(vec3 c, float on){ float l=dot(c,vec3(.2126,.7152,.0722)); return c*(1.+on*mix(vec3(4.0,2.75,1.25),vec3(1.05,.72,.20),smoothstep(.03,.42,l))); }
`;function S(t){let o=t.material,a=o.onBeforeCompile;return o.onBeforeCompile=(n,u)=>{a(n,u),n.uniforms.uSunDown=i,n.fragmentShader=`uniform vec2 uSunDown;
`+f+n.fragmentShader.replace("#include <opaque_fragment>",`if(uSunDown.x<.999) outgoingLight=sunTaken(outgoingLight,sunLaid(vHandAt,normalize(vHandN))*(1.-uSunDown.x));
#include <opaque_fragment>`)},t}export{i as a,m as b,x as c,v as d,h as e,c as f,d as g,_ as h,L as i,y as j,g as k,M as l,N as m,p as n,s as o,f as p,S as q};
