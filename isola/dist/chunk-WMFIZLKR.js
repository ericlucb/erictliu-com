import{B as re,C as se}from"./chunk-BSOYUALK.js";import{b as ne}from"./chunk-GLBYEAEL.js";import{Aa as C,Ca as Y,Ea as ee,Ga as y,Ha as te,Ia as oe,g as Z}from"./chunk-JSTL4IB7.js";function ue(a,B,F,j,l){let x=[],c=[],i=[],f=[],m=[-1,1],g=2477,e=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296;function L(o,n){let A=ne(o,n),v=se(o,n);if(A>.46||e()+.92*A>1.13*v-.28||re(o,n,F,j)<.63)return;let _=a(o-.18,n)-a(o+.18,n),w=a(o,n-.18)-a(o,n+.18),r=Math.atan2(w,_),u=r+.8*(e()-.5),d=Math.cos(r),b=Math.sin(r),s=.62+.25*v+.36*e(),p=new C(6260064),S=new C(13752944).lerp(new C(10009956),e());for(let h=0;h<4;h++){let T=u+(h-1.5)*.69+.46*(e()-.5),N=Math.cos(T),O=Math.sin(T),E=(e()-.5)*.11,H=.34+.16*e(),P=o-d*H-b*E,G=n-b*H+d*E,J=a(P,G),Q=J-.017;if(!(J>.062))continue;let k=s*(.094+.097*e()),D=s*(.154+.184*e()),$=s*(.0042+.0034*e()),R=(.95+.2*e())*k,ie=Math.min(.57,Math.sqrt(2.2*R)),q=S.clone().multiplyScalar(.85+.32*e()),ae=p.clone().lerp(q,.26),ce=p.clone().lerp(q,.61),M=x.length/3,U=h%2?.6:-.6,z=(t,le,I,K,V)=>{let W=I+U*t*(1-V)*.28;x.push(P+N*t-O*W,Q+le+U*I,G+O*t+N*W);let X=I<0?.89:1.06;c.push(K.r*X,K.g*X,K.b),i.push(P,Q,G,V*ie)};for(let t of m)z(0,0,t*$*.12,p,0);for(let t of m)z(.23*D,.41*k,t*$*.89,ae,.33);for(let t of m)z(.56*D,.755*k,t*$*.53,ce,.66);z(D,R,0,q,1);for(let t=M;t<M+4;t+=2)f.push(t,t+2,t+1,t+1,t+2,t+3);f.push(M+4,M+6,M+5)}}if(l){let{N:o,x0:n,z0:A,cw:v,ch:_,h:w}=l,r=.0225;for(let u=0;u<o-1;u++)for(let d=0;d<o-1;d++){let b=d+o*u,s=w[b],p=w[b+1],S=w[b+o],h=n+(d+.5)*v,T=A+(u+.5)*_;s<r!=p<r&&L(h+v*(r-s)/(p-s),T),s<r!=S<r&&L(h,T+_*(r-s)/(S-s))}}return fe(x,c,i,f,B,"path_grass")}function fe(a,B,F,j,l,x,c=null){let i=new te;i.setAttribute("position",new y(a,3)),i.setAttribute("color",new y(B,3)),i.setAttribute("baseAndT",new y(F,4)),i.setIndex(j);let f=new Float32Array(a.length);for(let e=1;e<f.length;e+=3)f[e]=1;i.setAttribute("normal",new ee(f,3));let m=new Y({side:Z,vertexColors:!0});m.customProgramCacheKey=()=>c?"verge-near-"+c:"verge",m.onBeforeCompile=e=>{e.fragmentShader&&(e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(e.uniforms,{field:l.uTex,fieldMin:l.uMin,fieldSize:l.uSize,lean:l.uLean}),e.vertexShader=`attribute vec4 baseAndT;
      uniform sampler2D field;
      uniform vec2 fieldMin,fieldSize;
      uniform float lean;
    `+e.vertexShader.replace("#include <begin_vertex>",`
      vec3 base=baseAndT.xyz;
      float reach=baseAndT.w;

      vec2 bow=texture2D(field,(base.xz-fieldMin)/fieldSize).rg*lean;
      bow*=inversesqrt(1.+dot(bow,bow)/.032);
      vec3 transformed=position;
      transformed.xz+=bow*reach*reach;
${c?`      transformed.xz=mix(transformed.xz,base.xz,smoothstep(${c[0].toFixed(1)},${c[1].toFixed(1)},distance(cameraPosition,base)));
      { float hi_=cameraPosition.y-base.y, r_=hi_/max(distance(cameraPosition,base),.01); transformed=mix(transformed,base,smoothstep(1.85,4.2,hi_)*mix(mix(.30,1.,smoothstep(4.2,8.5,hi_)),1.,smoothstep(.25,.80,r_))*mix(1.,mix(.78,1.,smoothstep(4.2,7.5,hi_)),smoothstep(.55,.95,r_))); }      // (from above they give way to the ground's paint, as the lawn's do: ground-paint.js turfAloft)`:""}

    `)};let g=new oe(i,m);return g.name=x,g}export{ue as a,fe as b};
