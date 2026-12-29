import{c as x,d as G,e as F}from"./chunk-2XYARAY5.js";import"./chunk-ML3HZVJS.js";import{oa as v}from"./chunk-JSTL4IB7.js";import"./chunk-WOT6VMZA.js";var S={aster:.23,daisy:.15,anemone:.2,gold:.46,ember:.46,geranium:.6,white:.25,periwinkle:.25,coral:.25},z=r=>r.map(({x:a,y:t,z:f,size:m,kind:e,up:n,root:u,sway:l,flex:c,own:p,joint:s})=>{let o=[a,t,f].map((i,d)=>i+n[d]*m*S[e]);return[...o,e==="gold"||e==="ember"?1:2,{n,root:u,sway:l,flex:c,from:o.map((i,d)=>i-s[d]),own:p}]}),T=r=>`uniform vec4 rideRoot[${r}], rideFrom[${r}]; uniform float rideOn[${r}]; uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt; uniform vec3 uGustDir;
${x}
vec3 ride(int k) {
  float on = rideOn[k]; if (on <= 0.) return vec3(0.);
  vec4 r = rideRoot[k], f = rideFrom[k]; vec2 rootXZ=r.xy; vec4 rootField=texture2D(uGrassTex,(rootXZ-uGrassMin)/uGrassSize); vec2 lean=rootField.rg; float spd=rootField.b;${G}
  vec2 dspW=(bow+rock)*clamp(r.w,0.,1.)*r.z; vec3 dsp3=vec3(dspW.x,-.6*dot(dspW,dspW),dspW.y);
  float late=phase-.35-.55*f.w;${F("r.z")}
  return on*(dsp3+vec3(q.x*f.y,-dot(q,f.xz),q.y*f.y));
}
`,y={main:"void main() {",at:"+ a.xyz; vFace"};function O(r,a){for(let t of Object.values(y))if(!r.includes(t))throw Error("insects.js has no "+t);return T(a)+r.replace(y.at,"+ a.xyz + ride(k); vFace")}function D(r,a,t,f,m){let e=r.insects,n=e.roll.length,u=e.roll.map(()=>new v),l=e.roll.map(()=>new v),c=new Float32Array(n),p={rideRoot:{value:u},rideFrom:{value:l},rideOn:{value:c},uGrassTex:t.uTex,uGrassMin:t.uMin,uGrassSize:t.uSize,uGrassLean:t.uLean,uGrassFlut:t.uFlut,uWt:f,uGustDir:m};for(let s of[e.mesh,e.wings])Object.assign(s.material.uniforms,p),s.material.vertexShader=O(s.material.vertexShader,n),s.material.needsUpdate=!0;return e.sit=(s,o,i)=>{c[s]=o?i:0,o&&(u[s].set(o.root[0],o.root[1],o.sway,o.flex),l[s].set(...o.from,o.own))},r.setPerches(z(a)),e}export{y as ANCHOR,T as RIDE,D as flowersFor,z as perchesOf,O as ridden};
