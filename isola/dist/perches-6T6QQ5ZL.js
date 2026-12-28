import"./chunk-KJ373GZL.js";import{pa as m}from"./chunk-ZGNZQBAB.js";import"./chunk-WOT6VMZA.js";var G={aster:.23,daisy:.15,anemone:.2,gold:.46,ember:.46,geranium:.6,white:.25,periwinkle:.25,coral:.25,butter:.25},w=e=>e.map(({x:n,y:r,z:d,size:o,kind:a,up:i,root:l,sway:u,flex:f,own:t,joint:s})=>{let c=[n,r,d].map((p,v)=>p+i[v]*o*G[a]);return[...c,a==="gold"||a==="ember"?1:2,{n:i,root:l,sway:u,flex:f,from:c.map((p,v)=>p-s[v]),own:t}]}),F=e=>`uniform vec4 rideRoot[${e}], rideFrom[${e}]; uniform float rideOn[${e}]; uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt;
vec3 ride(int k) {
  float on = rideOn[k]; if (on <= 0.) return vec3(0.);
  vec4 r = rideRoot[k], f = rideFrom[k]; vec2 rootXZ=r.xy; vec4 rootField=texture2D(uGrassTex,(rootXZ-uGrassMin)/uGrassSize); vec2 lean=rootField.rg; float spd=rootField.b;
  float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453), variation=fract(sin(seed*78.233+1.7)*43758.5453), phase=uWt * (1.30 + 0.70 * seed) + 6.2831853 * variation, ll=length(lean);
  vec2 wd=ll>1e-5?lean/ll:vec2(1.,0.), wn=vec2(-wd.y,wd.x), bow=lean*uGrassLean*(.75+.5*variation);
  bow*=inversesqrt(1.+dot(bow,bow)/(.085*.085));
  vec2 rock=(wd*.30*sin(phase)+wn*.10*sin(phase*.71+6.2831853*seed+1.3))*uGrassFlut*spd;
  rock*=inversesqrt(1.+dot(rock,rock)/(.045*.045));
  vec2 dspW=(bow+rock)*clamp(r.w,0.,1.)*r.z; vec3 dsp3=vec3(dspW.x,-.6*dot(dspW,dspW),dspW.y);
  float late=phase-.35-.55*f.w;
  vec2 after=(wd*.30*sin(late)+wn*.10*sin(late*.71+6.2831853*seed+1.3))*uGrassFlut*spd, q=(bow*.7+after*1.6)*2.6*r.z;
  q*=inversesqrt(1.+dot(q,q)/.10);
  return on*(dsp3+vec3(q.x*f.y,-dot(q,f.xz),q.y*f.y));
}
`,x={main:"void main() {",at:"+ a.xyz; vFace"};function b(e,n){for(let r of Object.values(x))if(!e.includes(r))throw Error("insects.js has no "+r);return F(n)+e.replace(x.at,"+ a.xyz + ride(k); vFace")}function q(e,n,r,d){let o=e.insects,a=o.roll.length,i=o.roll.map(()=>new m),l=o.roll.map(()=>new m),u=new Float32Array(a),f={rideRoot:{value:i},rideFrom:{value:l},rideOn:{value:u},uGrassTex:r.uTex,uGrassMin:r.uMin,uGrassSize:r.uSize,uGrassLean:r.uLean,uGrassFlut:r.uFlut,uWt:d};for(let t of[o.mesh,o.wings])Object.assign(t.material.uniforms,f),t.material.vertexShader=b(t.material.vertexShader,a),t.material.needsUpdate=!0;return o.sit=(t,s,c)=>{u[t]=s?c:0,s&&(i[t].set(s.root[0],s.root[1],s.sway,s.flex),l[t].set(...s.from,s.own))},e.setPerches(w(n)),o}export{x as ANCHOR,F as RIDE,q as flowersFor,w as perchesOf,b as ridden};
