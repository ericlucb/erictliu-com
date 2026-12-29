function h(t,e,o,n,a){let i=e*o-t*n,r=t*o+e*n-a,s=.5+.5*Math.sin(.4*r+1.35*Math.sin(.19*i+.6*Math.sin(.05*r))+.8*Math.sin(.083*i-.021*a+1.7));return s*s*(1.5-.5*s)}function w(t,e,o,n,a,i){let r=h(e,o,n,a,i*1.7),s=.62+.62*r,c=1.22*r-.1,u=s*Math.sin(c),l=s*Math.cos(c),v=t[0],d=t[1];return t[0]=v*l-d*u,t[1]=v*u+d*l,t}var f=`
float stalkCrest(vec2 at){
  float over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=dot(at,uGustDir.xy)-uGustDir.z;
  float crest = .5 + .5 * sin(.400 * run + 1.35 * sin(.19 * over + .6 * sin(.05 * run)) + .8 * sin(.083 * over - .021 * uGustDir.z + 1.7));
  return crest*crest*(1.5-.5*crest);
}
`,p=`
  float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453), variation=fract(sin(seed*78.233+1.7)*43758.5453), phase=uWt*1.35-.35*dot(rootXZ,uGustDir.xy)+.5*variation, ll=length(lean), gust_=stalkCrest(rootXZ), stir=(.12+1.05*gust_)*uGrassFlut*spd;
  vec2 wd=ll>1e-5?lean/ll:vec2(1.,0.), wn=vec2(-wd.y,wd.x), bow=lean*uGrassLean*(.85+.3*variation)*(.50+.75*gust_);
  bow*=inversesqrt(1.+dot(bow,bow)/(.085*.085));
  vec2 rock=(wd*.30*sin(phase)+wn*.10*sin(phase*.71+1.3))*stir;
  rock*=inversesqrt(1.+dot(rock,rock)/(.045*.045));`,x=t=>`
    vec2 after=(wd*.30*sin(late)+wn*.10*sin(late*.71+1.3))*stir, q=(bow*.7+after*1.6)*2.6*${t};
    q*=inversesqrt(1.+dot(q,q)/.10);`;export{h as a,w as b,f as c,p as d,x as e};
