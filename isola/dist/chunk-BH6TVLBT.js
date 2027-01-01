import{b as Tt,s as Co,v as Et}from"./chunk-Q3Q35EDE.js";import{A as qt,B as Ct,D as Wt,G as Ft,d as Me,g as Rt,i as Bt,k as Ot,l as Mt,m as Ht}from"./chunk-53GKPFY5.js";import{a as yt,b as bt}from"./chunk-VEGBX3Z5.js";import{j as Nt,k as At}from"./chunk-BCSXH34I.js";import{a as Ho,b as lt,c as ft,d as pt,e as mt,f as le,g as ht,h as vt,i as ut,l as xt,r as Lt}from"./chunk-R6BHIHIN.js";import{a as _t,b as St,d as kt,e as zt,g as oo,j as qo}from"./chunk-KM4HZ4M6.js";import{a as ho,b as vo,d as De}from"./chunk-AB4444TX.js";import{i as dt}from"./chunk-KDEOCD3W.js";import{a as mo}from"./chunk-3U6JVE7L.js";import{a as $e,c as ct}from"./chunk-Z5SBSBY5.js";import{b as uo,c as xo,e as ze,f as gt,g as wt}from"./chunk-LLQYM3Q5.js";import{B as Jo,D as Qo,E as et,Ea as eo,Ga as nt,Ha as rt,K as ot,Pa as Eo,db as it,ia as tt,ja as Fe,oa as Oe,sa as ne,ta as st,ua as at,w as Zo,wa as Qe}from"./chunk-JSTL4IB7.js";var Le={board:41,ledge:42,brace:43,strap:45,pintle:46,nail:47,dog:48},Vs=[8685940,8292471,8555900,7898229,8884603],Xs={[Le.ledge]:7633766,[Le.brace]:7436387,[Le.strap]:4931379,[Le.pintle]:4076587,[Le.nail]:7167307,[Le.dog]:4931379};function Ys(e,o){let t=[e.z<0?e.z*e.z:0,e.z>0?e.z*e.z:0,e.x*e.x,e.y*e.y];return(t[0]*1+t[1]*.68+t[2]*(e.x>0?.84:.61)+t[3]*(e.y>0?o:.45))/Math.max(1e-6,t[0]+t[1]+t[2]+t[3])}function $t(e,{pos:o,made:t,index:s},m,u){let h=new Float32Array(o.length),r=new ne,g=new ne,y=new ne,p=new ne,b=m%2?1:-1,i=[];for(let l=0;l<s.length;l+=3){let[_,v,A]=[s[l],s[l+1],s[l+2]];r.fromArray(o,_*3),g.fromArray(o,v*3).sub(r),y.fromArray(o,A*3).sub(r),p.crossVectors(g,y);for(let N of[_,v,A])h[N*3]+=p.x,h[N*3+1]+=p.y,h[N*3+2]+=p.z}for(let l=0;l<o.length/3;l++){let _=Math.round(t[l*3+2]);p.fromArray(h,l*3).normalize();let v=_===Le.board?Vs[(Math.round(t[l*3])+(b===1?2:0))%5]:Xs[_]??5260085;i.push(e.point(new ne().fromArray(o,l*3),v,Ys(p,_===Le.board?1.23:1.06)))}for(let l=0;l<s.length;l+=3){let[_,v,A]=[i[s[l]],i[s[l+1]],i[s[l+2]]];u==="far"?e.farFace(_,v,A):e.face(_,v,A,void 0,!1)}}var Zs=vo?[0,1]:[0,1,2,3];function Dt(e,o){if(![0,1,2,3].every(t=>o?.[`shutter_${t}`]&&o[`shutter_${t}_far`]))return!1;for(let t of Zs)$t(e,o[`shutter_${t}`],t,"near"),$t(e,o[`shutter_${t}_far`],t,"far");return!0}var{sin:Ie,cos:to,abs:Js,PI:It}=Math,so={x:1.466,y:2.511,z:-8.026,pitch:.36},Qs={x:[3.966,5.366],old:(e,o,t)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&o>.64&&o<.87&&t>-8.09&&t<-7.8};function fn(){let e=ct({lod:!0}),o=5260085,t=8743241;function s(h,r,g,y,p,b,i,l=0){let _=[];for(let A of[-1,1])for(let N of[-1,1])for(let a of[-1,1]){let d=N*p*.5,x=a*b*.5;_.push($e(h+A*y*.5,r+d*to(l)-x*Ie(l),g+x*to(l)+d*Ie(l)))}function v(A,N,a,d,x){let c=e.point(_[A],i,x),z=e.point(_[N],i,x);e.face(c,z,e.point(_[a],i,x),e.point(_[d],i,x))}v(0,2,4,6,1),v(1,5,3,7,.68),v(0,1,2,3,.61),v(4,6,5,7,.84),v(2,3,6,7,1.23),v(0,4,1,5,.45)}let m=[8685940,8292471,8555900,7898229,8884603];if(!Dt(e,xt.value))for(let h of vo?Ho.slice(0,1):Ho)for(let r of[-1,1]){let g=h+r*lt,y=vt(g);for(let p=0;p<5;p++){let[b,i]=ut(g,p),l=y+b,_=pt+i-b;s(g+(p-2)*ft,l+_*.5,(le.back+le.face)/2,.097,_,le.back-le.face,m[(p+(r===1?2:0))%5])}for(let p of mt){let b=y+p;s(g,b,(le.face+le.ledge)/2,2*ht,.079,le.face-le.ledge,7633766),s(g-r*.117,b,le.iron+.0025,.31,.028,.005,o),e.tube($e(g-r*.257,b-.038,le.face+.01),$e(g-r*.257,b+.038,le.face+.01),.011,.011,o,7);for(let i of[0,.19])e.blob(g-r*i,b,le.iron-.002,.01,.01,.005,10059869,0,4)}}let u=so.x;for(let h of[-1,1]){let r=u+.643*h;s(r,2.33,-7.837,.063,.394,.081,6902584),s(r,2.449,-8.046,.058,.062,.47,8020550,-so.pitch),s(r,2.321,-8.036,.064,.063,.428,t,.56)}for(let h=0;h<10;h++){let r=u+(h-4.5)*.165,g=.011*to(h*1.35)-.016*Ie(h*It/9);s(r,so.y+g*.4,so.z,.163,.044,.598+.016*Ie(h*3),[8744275,9599835,9008734][h%3],-so.pitch)}s(u,2.373,-8.289,1.683,.079,.054,7757896),s(u,2.417,-8.302,1.695,.019,.058,10127725);for(let h of Qs.x){s(h,.706,-7.806,.062,.3,.052,6046258),s(h,.836,-7.964,.056,.04,.3,6703670);let r=7,g=.021,y=[];for(let p=0;p<=r;p++){let b=p/r*It/2,i=.232,l=.594+i*Ie(b),_=-7.826-.25*(1-to(b)),v=$e(0,.25*Ie(b),i*to(b)).normalize(),A=.019+.007*Js(2*p/r-1);y.push([-1,1].map(N=>[-1,1].map(a=>$e(h+a*g,l+N*A*v.y,_+N*A*v.z))))}for(let p=0;p<r;p++){let[b,i]=[y[p],y[p+1]],l=6440757,_=.62+.4*p/r,v=(A,N,a,d,x)=>e.face(e.point(A,l,x),e.point(N,l,x),e.point(a,l,x),e.point(d,l,x));v(b[0][0],b[0][1],i[0][0],i[0][1],1.25-_*.5),v(b[1][1],b[1][0],i[1][1],i[1][0],_),v(b[0][1],b[1][1],i[0][1],i[1][1],.88),v(b[1][0],b[0][0],i[1][0],i[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Y={x:7.56,r:.038,hopper:{top:3.985,h:.215,w:.27},foot:1.428},Pt=[Y.hopper.top-Y.hopper.h-.045,Y.hopper.top-Y.hopper.h-.045-1.83],J=e=>e.toFixed(4),Gt=`
  if(wallId==1.&&abs(along-${J(Y.x)})<.40&&h<${J(Y.hopper.top+.05)}){
    float dx=along-${J(Y.x)}, ax=abs(dx), soft_=max(.004,1.2*fwidth(along));

    W*=1.-.22*(1.-smoothstep(${J(Y.r)},${J(Y.r+.05)},ax))*step(${J(Y.foot)},h)*step(h,${J(Y.hopper.top-Y.hopper.h)});

    float below=${J(Y.hopper.top-Y.hopper.h)}-h, tongue=.15+.06*hwNoise(vec2(along*19.,1.3))-.06*below, run=step(0.,below)*(1.-smoothstep(.25+.85*hwNoise(vec2(along*11.,7.)),1.35,below));
    float wet=run*(1.-smoothstep(tongue-soft_,tongue+soft_,ax))*(.55+.45*hwNoise(vec2(along*31.,h*2.)));
    W*=mix(vec3(1.),vec3(.56,.55,.50),wet*.85); W*=mix(vec3(1.),vec3(.70,.52,.38),wet*(1.-smoothstep(.0,.05,ax))*.65);

${Pt.map((e,o)=>`    { float y_=${J(e)}, dn=y_+.040-h;
${[-1,1].map(t=>`      { float sx=${J(t*(Y.r+.03))}+.003*sin(h*31.), len=${J(.28+.36*((o*2+(t+1)/2)*.37%1))}, w_=.004+.006*smoothstep(.0,.25,dn);
        W*=mix(vec3(1.),vec3(.55,.36,.24),.85*step(0.,dn)*(1.-smoothstep(.0,len,dn))*(1.-smoothstep(w_-soft_*.5,w_+soft_*.5,abs(dx-sx)))); }`).join(`
`)}
      float fan=step(0.,y_-h)*(1.-smoothstep(.0,.55,y_-h))*(1.-smoothstep(${J(Y.r*.5)},${J(Y.r+.02)},ax-.02*(y_-h)))*(.4+.6*hwNoise(vec2(along*40.,h*3.)));
      W*=mix(vec3(1.),vec3(.70,.60,.50),fan*.55); }`).join(`
`)}
  }
`,mn=`
      if(behind>.5&&abs(vPlasterLocal.x-${J(Y.x)})<.40&&vPlasterLocal.z<${J(Y.hopper.top+.05)}){
        float along=vPlasterLocal.x, h=vPlasterLocal.z, ax=abs(along-${J(Y.x)}); vec3 rw_=vec3(1.); float sun_=smoothstep(.15,.6,light);
        vec3 rust_=mix(vec3(.62,.60,.78),vec3(.74,.54,.40),sun_), damp_=mix(vec3(.66,.69,.82),vec3(.70,.69,.58),sun_);
${Pt.map(e=>`        { float dn=${J(e+.04)}-h;
          float bl=step(0.,dn)*(1.-smoothstep(.0,.40+.20*hwNoise(vec2(along*9.,${J(e)})),dn))*(1.-smoothstep(${J(Y.r+.008)},${J(Y.r+.06)},ax-.03*dn+.012*(hwNoise(vec2(h*7.,along*13.))-.5)));
          rw_*=mix(vec3(1.),rust_,bl*.85);
          float tg=step(0.,dn)*(1.-smoothstep(.15,1.25+.4*hwNoise(vec2(along*5.,${J(e*3)})),dn))*(1.-smoothstep(.006,.040+.018*smoothstep(.0,.8,dn),abs(ax-${J(Y.r+.045)}-.01*sin(h*9.))))*(.55+.45*hwNoise(vec2(along*23.,h*4.)));
          rw_*=mix(vec3(1.),damp_,tg*.80); }`).join(`
`)}
        float below=${J(Y.hopper.top-Y.hopper.h)}-h, tongue=.13+.05*hwNoise(vec2(along*19.,1.3))-.05*below;
        float run=smoothstep(-.01,.10+.06*hwNoise(vec2(along*17.,3.)),below)*(1.-smoothstep(.25+.70*hwNoise(vec2(along*11.,7.)),1.20,below))*(1.-smoothstep(tongue-.05,tongue+.03,ax+.03*(hwNoise(vec2(h*6.,along*9.))-.5)))*(.45+.55*hwNoise(vec2(along*31.,h*2.)));
        rw_*=mix(vec3(1.),damp_,run*.70);
        outgoingLight*=rw_;
      }
`;var ea=e=>{let o=String(+e.toFixed(4)),t=/\./.test(o)?o:o+".";return e<0?`(${t})`:t},no=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Te=16,xe={rect:{value:Array.from({length:Te},()=>new Oe(0,0,-1,-1))},no:{value:new Float32Array(Te)},span:{value:Array.from({length:4},()=>new Fe(0,0))},kind:{value:new Float32Array(Te)},n:0},ao=[];function dn(e,o=!1,t=-3.52,s=1.47){if(xe.n>=Te)return;let m=e.max.x-e.min.x,u=e.max.z-e.min.z,h={rect:null,wall:0,kind:o?1:0,no:xe.n++};u<m?(h.rect=[e.min.x,e.min.y,e.max.x,e.max.y],h.wall=e.min.z>t?0:1):(h.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],h.wall=e.min.x<s?2:3),ao.push(h),ao.sort((r,g)=>r.wall-g.wall||r.no-g.no),ao.forEach((r,g)=>{xe.rect.value[g].fromArray(r.rect),xe.kind.value[g]=r.kind,xe.no.value[g]=r.no}),xe.span.value.forEach((r,g)=>r.set(ao.filter(y=>y.wall<g).length,ao.filter(y=>y.wall<=g).length))}var xn=`uniform vec4 uHwOpen[${Te}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Te}], uHwOpenKind[${Te}];
${De}`,gn=`{
  float near=uShLite>1.5?0.:.62;
  if(near>0.){
    vec2 q=vPlasterLocal.xy; float h=vPlasterLocal.z;
    float gable=wall;
    float along=mix(q.x,q.y,gable);
    float wallId=gable>.5 ? (q.x<.5*(uWearBounds.x+uWearBounds.z)?2.:3.) : (q.y<.5*(uWearBounds.y+uWearBounds.w)?0.:1.);


    float quiet=wallId<.5 ? 1. : gable*(1.-smoothstep(.06,.52,q.y-uWearBounds.y));
    vec2 wp=vec2(along+wallId*23.7,h);
    vec3 W=vec3(1.);

    float m1=hwNoise(wp*vec2(1.5,1.9)), m2=hwNoise(wp*vec2(.55,.70)+5.3);
    vec2 brush=vec2(wp.x,wp.y+.08*wp.x+.16*m1);
    float dry=hwNoise(brush*vec2(7.,28.));
    float skip=hwNoise(brush*vec2(2.8,9.)+.27*dry);
    float detail=1.-smoothstep(.014,.05,length(fwidth(wp)));
    float scuff=hwNoise(brush*vec2(16.,48.)+.32*dry);



    float brushwork=.019*(m1-.5)+.029*(m2-.5)+.021*(skip-.5)
         +detail*(.033*(scuff-.5)+.023*(dry-.5));
    W*=1.+brushwork;
    if(wallId>.5){
      float wash=.44*m1+.31*m2+.17*skip+.08*dry;
      float rim=1.-smoothstep(.004,.042,abs(wash-.413));
      float chalk=smoothstep(.525,.672,wash);
      vec3 coat=vec3(.046,.044,.04)*chalk-vec3(.029,.038,.04)*rim*detail*skip;
      coat+=brushwork*1.65+.048*(m2-.5);
      W+=coat*(1.+.51*gable)*(1.-quiet);
    }

    float hg=h-.06;
    float rag=hwNoise(vec2(along*1.9+wallId*7.,.5));
    float damp=1.-smoothstep(-.05,.38+.30*rag,hg);
    W*=mix(vec3(1.),vec3(.50,.55,.62),damp*mix(.68,.90,quiet));

    W*=mix(vec3(.58,.66,.62),vec3(1.),max(smoothstep(-.02,.13+.13*rag,h),smoothstep(.02,.09,fwidth(h))));

    float top=.72+.34*hwNoise(vec2(along*1.25+wallId*3.,2.));
    float splash=(1.-smoothstep(top-.38,top,hg))*(.50+.50*hwNoise(wp*vec2(3.1,4.7)+2.));
    W*=mix(vec3(1.),vec3(.80,.73,.62),splash*mix(.404,.29,quiet));


    float eaveH=4.39, gTop=mix(8.165-.812*abs(q.y-3.52),4.39,meld);
    float reach=mix(1.1,.65,gable*(1.-meld));${De?`
    { float dm_=dmMask(q); eaveH=mix(eaveH,dmLine(q.x)-.11,dm_); gTop=mix(gTop,${ea(ho.eave)},dm_); reach=mix(reach,.42,dm_); }      // (the loft's dormer: its face and cheeks under its own boards, a short overhang)`:""}
    float underTop=mix(eaveH,gTop,gable)-h;
    float overhang=(1.-smoothstep(0.,reach,underTop));
    W*=mix(vec3(1.),vec3(.42,.45,.56),overhang*sqrt(overhang));

    under_=underTop; rain_=(wallId==1.?.34:.62)*(1.-smoothstep(.0,1.35,underTop)); worn_=.8*meld*(1.-smoothstep(.9,2.1,h));


    if(wallId<.5){

      float dx=along<2.?along+1.921:along-5.838;
      float y=h+(along<2.?0.:.043);
      vec2 stop=max(vec2(0.),abs(vec2(dx,y-.49))-vec2(.478,.103));
      float kneeDist=length(max(vec2(0.),abs(vec2(abs(dx)-.322,y-.331))-vec2(.025,.082)));
      float shade=.37*(1.-smoothstep(.0,.114,length(stop)));
      shade+=.21*(1.-smoothstep(.02,.21,length(stop+vec2(.019,.029))));
      shade+=.32*(1.-smoothstep(.0,.067,kneeDist));
      W*=1.-vec3(.93,1.,.91)*shade;
    }
    float apron=0., reveal=0., lip=0., sill=0., streak=0., box_=0.;
    vec2 own=uHwOpenSpan[int(wallId+.5)];
    for(int i=int(own.x+.5);i<int(own.y+.5);i++){
      vec4 r=uHwOpen[i];
      vec2 c=.5*(r.xy+r.zw), e=.5*(r.zw-r.xy);
      vec2 d=abs(vec2(along,h)-c)-e;
      if(d.x>.32||d.y>(h>c.y?.46:1.48)) continue;
      float sd=length(max(d,0.))+min(max(d.x,d.y),0.);
      reveal=max(reveal,(1.-smoothstep(.0,.075,sd))*step(0.,sd)*mix(.75,1.,step(c.y,h)));



      vec2 under=vec2(along,h)-c+vec2(.056,.059);
      vec2 surround=abs(under)-e-vec2(.067,.091);
      float falloff=length(max(vec2(0.),surround));
      apron=max(apron,(1.-smoothstep(.0,.142,falloff))*step(0.,sd));
      float outside=sd-mix(.038,.085,uHwOpenKind[i])+.012*(dry-.5);
      lip=max(lip,1.-smoothstep(.001,.022,abs(outside)));
      worn_=max(worn_,1.-smoothstep(.06,.26,sd));
      {
        float no_=uHwOpenNo[i], up_=mod(no_,3.)<1.5?1.:-1., side_o=mod(no_,2.)<.5?1.:-1.; vec2 go=vec2(.50*side_o,.866*up_), o_=vec2(along,h)-c-vec2(e.x*side_o,e.y*up_); float t_=dot(o_,go), wide=max(fwidth(along),.0012);
        float off_=dot(o_,vec2(go.y,-go.x))+.011*sin(t_*27.+no_)+.005*sin(t_*83.+no_*2.3)+.03*sin(t_*7.+no_*1.7);
        float far_=.40+.16*fract(no_*.37), fork_=off_-.42*max(0.,t_-.17-.05*fract(no_*.71));
        crack_=max(crack_,max(1.-smoothstep(.3*wide,1.1*wide,abs(off_)),.7*(1.-smoothstep(.2*wide,.9*wide,abs(fork_)))*step(.17,t_)*(1.-smoothstep(.26,.36,t_)))*step(0.,t_)*(1.-smoothstep(.55*far_,far_,t_))*(1.-.75*smoothstep(.003,.010,wide))*(1.-smoothstep(.012,.022,wide))); }
      if(uHwOpenKind[i]>.5||(wallId==1.&&c.y<2.4&&c.x>3.)) continue;
      { float down=r.y-.09-h; rain_=max(rain_,step(0.,down)*(1.-smoothstep(.1,1.25,down))*(1.-smoothstep(e.x+.02,e.x+.14,abs(along-c.x)))*(wallId==1.?mix(.30,1.,smoothstep(e.x-.26,e.x-.06,abs(along-c.x))):1.)); }


      if(wallId<.5&&r.y>.4&&r.y<1.2){ float x_=along-c.x, dn_=r.y-.25-h;
        if(dn_>0.&&dn_<.75&&abs(x_)<.56) for(int k_=0;k_<3;k_++){ float fk_=float(k_), at_=(fk_-1.)*.41+.05*(hwHash(vec2(fk_,uHwOpenNo[i]))-.5), len_=.30+.40*hwHash(vec2(fk_+3.,uHwOpenNo[i]));
          float wx_=x_-at_+.007*sin(dn_*11.+c.x+fk_), w_=.008+.030*dn_;
          box_=max(box_,(1.-smoothstep(.45*w_,w_,abs(wx_)))*(1.-smoothstep(.0,len_,dn_))*smoothstep(.0,.025,dn_)*(.55+.45*hwNoise(vec2(along*40.,h*6.)))); } }
      if(wallId<.5) continue;
      float x=along-c.x, below=r.y-.07-h;
      float inX=1.-smoothstep(e.x+.03,e.x+.11,abs(x));
      sill=max(sill,inX*step(0.,below)*(1.-smoothstep(0.,.20,below)));
      if(below>0. && below<1.4 && abs(x)<e.x+.16){
        float wob=x+.010*sin(below*7.+c.x*3.);
        float k=floor(wob/.09), f=fract(wob/.09);
        float hk=hwHash(vec2(k+uHwOpenNo[i]*13.,c.y));
        float len=.25+.65*hwHash(vec2(k,uHwOpenNo[i]+.5));
        float col=smoothstep(.05,.50,f)*(1.-smoothstep(.50,.95,f))*step(.72,hk)*(1.-smoothstep(.0,len,below));

        float endD=abs(abs(x)-e.x-.015);
        float ends=(1.-smoothstep(.01,.075,endD))*(1.-smoothstep(.0,.55+.45*hwHash(vec2(sign(x)+uHwOpenNo[i],2.)),below));
        streak=max(streak,max(col*.55,ends)*(1.-smoothstep(e.x+.10,e.x+.16,abs(x))));
      }
    }

    if(wallId==1.&&h<.90&&h>.35&&along>3.2&&along<6.){ float dn=.862-h, soft_=max(.012,1.5*fwidth(h)), side_=abs(along-4.665+.40*max(dn,0.))-1.; W*=mix(vec3(1.),vec3(.40,.43,.56),.85*smoothstep(-.02,.0,dn)*(1.-smoothstep(-soft_,soft_,dn-.29-.03*(hwNoise(vec2(along*2.3,4.))-.5)))*(1.-smoothstep(-soft_,soft_,side_))); }
${Gt}
    W*=mix(vec3(1.),vec3(.68,.72,.81),apron*.72);
    W*=mix(vec3(1.),vec3(.48,.49,.57),reveal*.89);
    W+=vec3(.13,.11,.086)*lip*(.4+.6*skip)*(1.-smoothstep(.012,.055,fwidth(along)));
    W*=mix(vec3(1.),vec3(.44,.46,.53),sill*.85);
    W*=mix(vec3(1.),vec3(.72,.68,.62),streak*.42*(1.-.8*gable)*(1.-.55*uNoSun));
    W*=mix(vec3(1.),vec3(.46,.38,.29),box_*.85*(1.-smoothstep(.004,.014,fwidth(h)))*(1.-.55*uNoSun));
    float exposed=max(splash,max(streak,sill));
    float chip=(.49*skip+.3*dry+.21*m1)+.25*exposed;
    if(wallId>.5) W*=mix(vec3(1.),mix(vec3(.84,.67,.57),vec3(.86,.85,.86),gable),smoothstep(.767,.88,chip)*detail*(.16+.52*exposed)*(1.-quiet));
    W*=mix(vec3(1.),vec3(.72,.78,.93),.55*overhang+.32*reveal);


    if(wallId==1.){
      float grain=hwNoise(wp*vec2(5.,12.));
      float mineral=hwNoise(wp*vec2(2.2,3.4)+grain*.32);
      float tide=1.-smoothstep(.046,.375,hg+.145*(mineral-.5));
      float rub=smoothstep(.49,.77,.48*mineral+.33*dry+.19*grain);
      W*=mix(vec3(1.),vec3(.914,.819,.726),tide*(.4+.64*rub));
      W+=vec3(.058,.054,.041)*rub*splash;


      float frameDist=min(abs(along-4.6655),abs(along+1.6345));
      vec2 shutter=max(abs(vec2(frameDist-.857,h-3.435))-vec2(.241,.62),0.);
      vec2 hood=max(abs(vec2(along-1.466,h-2.417))-vec2(.774,.064),0.);
      float contact=.24*(1.-smoothstep(0.,.126,length(shutter)));
      contact+=.35*(1.-smoothstep(.01,.236,length(hood)));
      float boxWidth=1.-smoothstep(.90,1.11,abs(along-4.666));
      contact+=.32*boxWidth*(1.-smoothstep(.045,.272,abs(h-.923)));
      W*=1.-contact*vec3(1.,.96,.83);

      float drain=abs(abs(along-4.666)-.816+.024*(grain-.5));
      float trail=(1.-smoothstep(.001,.084,drain))*(1.-smoothstep(.12,.58,.86-h));
      W*=mix(vec3(1.),vec3(.76,.78,.73),trail*step(h,.86)*(.24+.31*skip));
    }
    outgoingLight*=mix(vec3(1.),W,near);
  }
}`,jt=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  washed_=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile); outgoingLight*=washed_;
  #endif
}`,Ut=`{
  float near=uShLite>1.5?0.:.80;
  if(near>0.){
    vec3 rl=vRoofLocal;
    float rear=step(rl.z,-3.52);
    float t=(rl.y-mix(4.451,4.436,rear))/mix(.3768,.3775,rear);
    float colI=floor((rl.x+5.246+.134)/.2685), courseI=floor(t-.03), f=fract(t-.03);
    vec2 id=vec2(colI,courseI);
    float h1=hwHash(id+.5), h2=hwHash(id+vec2(31.7,7.3)), h3=hwHash(id+vec2(5.1,63.2));
    vec3 R=vec3(1.);
    vec3 alb=max(diffuseColor.rgb*washed_,vec3(.010));
    float foot=1.-smoothstep(.12,.45,fwidth(t)), whole=1.-smoothstep(.25,.80,max(fwidth(t),fwidth(rl.x)/.2685));



    vec2 lay=mix(vec2(rl.x,t),vec2((colI+.5)*.2685-5.38,courseI+.53),whole)+vec2(rear*23.,0.);
    float batch=.66*hwNoise(vec2(lay.x*.42,lay.y*.31))+.34*hwNoise(vec2(lay.x*.98+7.1,lay.y*.74+3.3)), kiln=hwNoise(vec2(lay.x*.61+13.7,lay.y*.47+5.2));
    float soft_=mix(.30,.045,whole), faded=smoothstep(.545-soft_,.545+soft_,batch+(h1-.5)*.30*whole), browned=(1.-faded)*smoothstep(.585-soft_,.585+soft_,kiln+(h2-.5)*.34*whole);

    vec3 hue=mix(vec3(.560,.226,.126),vec3(.460,.240,.148),smoothstep(.30,.70,.5*(batch+kiln)));
    hue/=dot(hue,vec3(.2126,.7152,.0722));
    R*=mix(vec3(1.),dot(alb,vec3(.2126,.7152,.0722))*hue/alb,.92)*.87;


    float far_=1.-whole; R*=mix(vec3(1.),vec3(1.32,1.40,1.40),faded*(1.-.52*far_))*mix(vec3(1.),vec3(.67,.63,.70),browned*(1.-.62*far_))*(1.+.06*far_);

    float found=mix(.22,1.,smoothstep(.34,.66,hwNoise(vec2(rl.x*.83+3.,t*.62+rear*9.))));


    float gx=length(dFdx(rl)), gy=length(dFdy(rl)), px=max(gx,gy), held=1.-smoothstep(.030,.085,px), sx=fract((rl.x+5.246+.134)/.2685);

    vec4 s=vec4(.694,.424,.22,.5); if(held>.0) s=textureLod(uWoodTile,vec2(f*.60,sx*.2685)/1.7+vec2(h1*7.,h2*5.),log2(max(sqrt(gx*gy)*float(textureSize(uWoodTile,0).x)/1.7,1.)));
    float stroke=clamp(.5+1.5*(s.r-.694),0.,1.); if(held<1.) stroke=mix(hwNoise(vec2(rl.x*8.,t*2.6)),stroke,held);
    float hair=(s.a-.5)*(1.-smoothstep(.0015,.0065,px)), kt=px/.0504, seam=f+mix(.075*(stroke-.5),.09*(s.r-.6)+.10*hair,held);
    if(held>.0){ vec3 q=s.rgb+.07*hair; float tone=floor(h1*3.999), wf=max(.008,px*1.6);
      vec3 T=mix(vec3(.90,.86,.88),vec3(1.07,1.055,1.02),woodCoat(q.r,kt,.52))*mix(vec3(1.),vec3(.76,.69,.80),.85*woodCoat(q.g,kt,.34))*mix(vec3(1.),vec3(1.27,1.25,1.16),woodCoat(q.b,kt,.22));
      T*=tone<.5?vec3(1.04,1.00,.96):tone<1.5?vec3(.93,.91,.95):tone<2.5?vec3(1.05,1.05,1.03):vec3(.98,.98,1.01); T*=mix(vec3(1.),vec3(1.16,1.22,1.28),step(.965,h2));
      T*=mix(vec3(1.),vec3(1.30,1.27,1.14),smoothstep(wf,-wf,f-.045-.05*(s.g-.4))*woodCoat(q.r+.18*(h2-.5),kt,.52));
      T*=1.+.07*hair; R*=mix(vec3(1.),T/vec3(.945,.917,.920),held); }


    float across=(rl.x+5.246)/.2685;
    float row=fract(across+.018*(stroke-.5));
    float arc=cos(6.28318*row);
    float edge=smoothstep(.61,.99,abs(row-.5)*2.);
    float rollOff=1.-smoothstep(.22,.94,fwidth(across));
    R*=mix(vec3(1.),vec3(.40,.33,.38),held*found*rollOff*smoothstep(.86,.96,abs(sx-.5)*2.+.12*(s.g-.42)));
    R*=1.+rollOff*(.102*arc+.067*sin(6.28318*row)-.079*edge)*(.72+.35*kiln);
    { float ws=max(.012,px*2.); R*=mix(mix(vec3(1.),vec3(.66,.599,.68),smoothstep(.76,.998,seam)*foot*(.79+.21*stroke)),mix(vec3(1.),vec3(.56,.47,.62),smoothstep(.850-ws,.850+ws,seam))*mix(vec3(1.),vec3(.52,.45,.54),smoothstep(.945-ws,.945+ws,seam)),held*mix(.45,1.,found)); }
    R+=vec3(.21,.180,.150)*(1.-smoothstep(.01,.124,seam))*foot*(.22+.78*stroke)*(1.-.7*held);
    float clayWash=clamp(.5+.9*(batch-kiln),0.,1.);
    R*=mix(vec3(.91,.85,.84),vec3(1.044,1.039,1.07),smoothstep(.32,.71,clayWash));
    R*=1.+(h1-.5)*.078*whole+(stroke-.5)*.155*foot;
    R*=mix(vec3(1.045,.985,.93),vec3(.95,.975,1.02),mix(.5,h2,whole));

    float lifted=step(.93,h3);
    R*=1.+lifted*(hwHash(id+9.9)-.45)*.34*whole;

    float brow=max(smoothstep(8.55,9.35,t+1.3*(kiln-.5)),smoothstep(1.9,.7,t+1.5*(batch-.5)));
    R*=mix(vec3(1.),vec3(.62,.58,.66),brow);


    vec2 sp=vec2(rl.x,t*.596);

    if(held>.0){ float family=smoothstep(.66,.90,hwNoise(sp*vec2(.62,.75)+vec2(rear*11.+4.,2.))-.14*kiln);
      if(family>.0){ vec2 cell=floor(sp/.17), cf=fract(sp/.17)-.5; float lh=hwHash(cell+vec2(rear*7.,3.)), rad=.08+.30*hwHash(cell+4.4)*family; vec2 off=cf-.36*(vec2(hwHash(cell+1.7),hwHash(cell+8.3))-.5);
        float in_=rad-length(off)+.30*(s.g-.42)+.22*(s.b-.22)+.3*hair, w=max(.02,px/.17); vec3 crust=mix(vec3(.50,.36,.16),vec3(.40,.35,.20),step(.5,hwHash(cell+6.6)))*(.80+.30*smoothstep(-w,w,s.r-.62))*mix(1.,.42,rear);
        R=mix(R,crust/alb,.40*held*smoothstep(.0,.3,family)*step(lh,.16+.34*family)*smoothstep(-w,w,in_)); } }
    float zone=(1.-smoothstep(.3,2.6,t))+.8*smoothstep(8.4,9.9,t);
    float dens=zone*mix(.50,1.,rear);
    if(dens>=.05){
    float lodge=max(smoothstep(.45,.95,f),1.-smoothstep(.10,.30,min(sx,1.-sx)));
    vec2 bed=sp*vec2(3.3,4.1)+vec2(rear*17.,0.); float clump=.60*hwNoise(bed)+.40*hwNoise(bed*2.07+vec2(7.1,3.3))+.33*lodge-.07+held*(.34*(s.g-.42)+.26*(s.r-.69)+.30*hair);
    float moss=smoothstep(.90-.33*dens,1.16-.33*dens,clump)*step(.08,dens);
    vec3 mossC=mix(vec3(.070,.084,.034),vec3(.165,.165,.070),clamp(stroke+1.2*(clump-1.),0.,1.));

    vec2 cell=floor(sp/.18), cf=fract(sp/.18);
    float lh=hwHash(cell+vec2(rear*7.,3.));
    vec2 ctr=.3+.4*vec2(hwHash(cell+1.7),hwHash(cell+8.3));
    float rad=.16+.20*hwHash(cell+4.4);
    float rr=length(cf-ctr)+.10*(hwNoise((cell+cf)*7.)-.5);
    float lich=(1.-smoothstep(rad*.55,rad,rr))*step(.985-.14*dens,lh)*step(.05,dens);
    R*=mix(vec3(1.),mix(vec3(1.10,1.32,1.50),vec3(1.0,1.18,1.42),hwHash(cell+6.6)),lich*.32);
    R=mix(R,mossC/alb,moss*.60);
    }


    { float h4=hwHash(id+vec2(17.3,41.9)), keep=whole*held;
      float newer=step(.984,h4)*(1.-rear*.5);
      R=mix(R,R*vec3(1.10,.96,.93)/mix(vec3(1.),vec3(.62,.58,.66),brow*.85),newer*keep*.80);
      float slip=step(h4,.011), ws=max(.010,px*1.6);
      R*=mix(vec3(1.),vec3(.50,.43,.52),slip*keep*smoothstep(.80-ws,.84,seam)*(1.-smoothstep(.93,.97+ws,seam)));
      R*=1.+slip*keep*.10*(1.-smoothstep(.0,.25,seam)); }


    if(rear>.5&&held>.0){ vec2 rc=floor(sp/.42), rf=fract(sp/.42); float rh=hwHash(rc+vec2(2.3,19.1));
      float strew=hwNoise(sp*vec2(.45,.60)+vec2(31.,7.))+.25*(1.-smoothstep(.5,3.,t))+.20*smoothstep(4.6,6.2,abs(rl.x-1.466));
      if(rh<.06+.36*smoothstep(.45,.85,strew)){ vec2 o=rf-(.30+.4*vec2(hwHash(rc+5.7),hwHash(rc+2.9)));
        float r0=.11+.17*hwHash(rc+8.8), d=length(o*vec2(1.,1.15))+.05*(hwNoise((rc+rf)*9.)-.5)+.03*(s.g-.42), w=max(.025,px/.42);
        float body=1.-smoothstep(r0-w,r0+w,d), rim=body*smoothstep(r0*.40,r0*.95,d);

        R*=mix(vec3(1.),mix(vec3(.90,1.40,1.36),vec3(1.04,1.60,1.26),rim)*(.94+.14*smoothstep(-.2,.2,s.r-.62)),body*held*.78); } }


    { float drip=(1.-smoothstep(.10,.75+.30*hwNoise(vec2(rl.x*1.7,rear*5.)),t))*held;
      if(drip>0.){ float chan=1.-smoothstep(.10,.26,min(sx,1.-sx)), lipB=1.-smoothstep(.04,.20,f);
        float m=smoothstep(.40,.75,hwNoise(vec2(rl.x*5.3+rear*13.,t*3.1))*.65+.35*max(chan,lipB)+.22*rear+.20*(s.g-.42));
        R=mix(R,mix(vec3(.060,.072,.030),vec3(.135,.140,.058),stroke)/alb,m*drip*.62); } }


    { float low=smoothstep(.50,.18,sceneKey.y)*smoothstep(-.02,.08,sceneKey.y), toward=clamp(dot(sceneKey,normalize(vSceneNormal)),0.,1.);
      toward*=toward*clamp(dot(sceneKey,normalize(vSlopeNormal))*4.+.4,0.,1.);
      float lip=(1.-smoothstep(.0,.085+.5*px,seam))*foot*(.6+.6*stroke);
      R*=1.+low*toward*sceneVisibility*lip*found*(.45+.9*h2*h2)*vec3(.88,.62,.48); }
    outgoingLight*=mix(vec3(1.),R,near);
  }
}`,wn=`{
  vec3 cl=vChimneyLocal;
  float around=cl.x+cl.z*1.3;
  float rag=hwNoise(vec2(around*3.1,1.));
  float soot=smoothstep(8.78+.30*rag,9.23,cl.y);

  float footprint=fwidth(cl.y);
  float cap=1.-smoothstep(.034,.163,footprint);
  float lip=1.-smoothstep(.008,.068+footprint*.55,abs(cl.y-9.232));
  outgoingLight*=1.+cap*(.028-.233*lip);
  float run=smoothstep(.50,.70,hwNoise(vec2(around*8.,.0)))*(1.-smoothstep(0.,.35+.45*hwNoise(vec2(around*5.,3.)),9.13-cl.y));
  soot=max(soot,run*.55);
  outgoingLight*=mix(vec3(1.),vec3(.26,.23,.22),soot*.35*cap);
}`;var Vt={sun:{value:null},live:{value:0}},oa="vec3(.765,0.,.644)",Pe=Lt.front,Xt=.744,Q=e=>{let o=String(+e.toFixed(4)),t=/\./.test(o)?o:o+".";return e<0?`(${t})`:t},Yt={day:[-.86,-1.42],low:[1.15,-.52]},he={rafter:-6.91+(oo[0].x[0]+oo[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},ta=`${De}

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }


float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${Q(Pe.x)},${Q(Pe.y+.457)}), tip=top+lean*${Q(Pe.z-Xt)}, q=p-vec2(${Q(Pe.x)},${Q(Pe.y)})-lean*${Q(Pe.z-Xt)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;


  float e_=length(vec2(q.x/.105,(q.y-.165)/.215)), s=.30*(1.-smoothstep(.30,1.40,e_+.6*soft));
  vec2 d=tip-top; float t_=clamp(dot(p-top,d)/dot(d,d),0.,1.), along_=soft+.026*t_, rod=length(p-top-d*t_)-.0055;
  return max(s,.12*(1.-.6*t_)*smoothstep(along_,-along_,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${Yt.day.map(Q)}),vec2(${Yt.low.map(Q)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${Q(he.lip)}?-1.:p.y-(${Q(he.tiles)}-${Q(he.lip)}*down)+.020*abs(sin((p.x-lean.x*${Q(he.lip)})*14.6));
  float t=(${Q(he.under)}-p.y)/down; if(t>past&&t<${Q(he.out)}+.02){ float x=(p.x-lean.x*t-${Q(he.rafter)})/${Q(he.bay)}; in_=max(in_,min(${Q(he.half)}-abs(fract(x+.5)-.5)*${Q(he.bay)},(${Q(he.out)}-t)*down)); }
  vec2 own=uHwOpenSpan[0], here=p-lean*z; float sunk=0.;
  for(int i=int(own.x+.5);i<int(own.y+.5);i++){ vec4 r=uHwOpen[i]; float door=uHwOpenKind[i]; vec2 off=abs(here-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>.75) continue;
    float jamb=mix(.041,.098,door);
    if(max(off.x,off.y)<.0&&z<.05){ vec2 out_=p-lean*max(.055,-z); in_=max(in_,max(max(r.x-out_.x,out_.x-r.z),out_.y-r.w)); sunk=max(sunk,smoothstep(-.02,-.10,z)); }
    else in_=max(in_,thrown(p,r+vec4(-jamb,-.045,jamb,.06),past,.055,lean));
    in_=max(in_,thrown(p,r+vec4(vec2(-jamb-.057,0.),jamb+.057,.122)+vec4(0.,r.w-r.y+mix(.080,.076,door),0.,0.),past,mix(.112,.162,door),lean));

    if(door<.5&&r.y<1.2){ vec2 c=vec2(.5*(r.x+r.z),r.y), q=p-c;
      in_=max(in_,thrown(q,vec4(-.512,-.250,.512,-.037),past,.315,lean));

      in_=max(in_,max(thrown(vec2(abs(q.x-lean.x*.14)-.322,q.y),vec4(-.018,-.33,.018,-.243),past,.23,vec2(.02,lean.y)),thrown(vec2(abs(q.x-lean.x*.05)-.322,q.y),vec4(-.018,-.456,.018,-.33),past,.07,vec2(.02,lean.y))));
      vec2 heart=lean*.20+vec2(0.,.020), h=(q-heart)/vec2(.66,.27); float heap=1.-dot(h,h); if(heap>-.3&&past<.2) in_=max(in_,max(leafShade(q,.075,heart,vec2(.66,.27)),.10*(heap-.45))); }
  }

  float soft=max(.0022,.62*px)+.030*sunk; return max(smoothstep(-soft,soft,in_)*(1.-.42*sunk),z<.02?lampShade(p,lean,soft):0.)*(1.-smoothstep(.014,.040,px));
}


float sideShade(vec2 p, float wall, vec3 to, float px){
  vec2 lean=vec2(clamp(-2.4*to.x/max(to.z,.30),-1.25,1.25),-.80); float down=.80;
  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  float in_=wall<1.5?p.y-(4.36-.34*down)+.020*abs(sin((p.x-lean.x*.34)*14.6)):p.y-(8.12-.812*abs(p.x-lean.x*.38-3.52)-.38*down)+.010*abs(sin(p.x*11.));${De?`
  if(wall<1.5&&p.y>4.2){ float dx_=p.x-lean.x*.14; if(dmMask(vec2(dx_,${Q(-ho.face)}))>.5) in_=p.y-(dmLine(dx_)-.11-.14*down); }      // (the loft's dormer: its own barge boards' line over its face)`:""}
  vec2 own=uHwOpenSpan[int(wall+.5)];
  for(int i=int(own.x+.5);i<int(own.y+.5);i++){ vec4 r=uHwOpen[i]; float door=uHwOpenKind[i]; vec2 off=abs(p-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>1.3) continue;
    float jamb=mix(.050,.098,door); in_=max(in_,thrown(p,r+vec4(-jamb,-.045,jamb,.06),.004,.060,lean));
    in_=max(in_,thrown(p,vec4(r.x-jamb-.05,r.w+.076,r.z+jamb+.05,r.w+.122),.004,.13,lean));
    if(door<.5) in_=max(in_,thrown(p,vec4(r.x-jamb-.05,r.y-.115,r.z+jamb+.05,r.y-.070),.004,.17,lean));

    if(wall<1.5&&door<.5&&r.y>2.4&&r.w<4.3){ float c=.5*(r.x+r.z),
      sh_=max(thrown(p,vec4(c-1.105,2.815,c-.610,4.092),.030,.056,lean),thrown(p,vec4(c+.610,2.815,c+1.105,4.092),.030,.056,lean)); in_=max(in_,sh_*.22); }
  }
  if(wall<1.5) in_=max(in_,thrown(p,vec4(.692,2.353,2.240,2.481),.004,.52,lean));
  float soft=max(.0022,.62*px); return smoothstep(-soft,soft,in_)*(1.-smoothstep(.014,.040,px)); }

vec3 castTone(float c, float h){ return mix(vec3(1.),mix(vec3(.375,.355,.485),vec3(.315,.335,.565),smoothstep(.4,3.9,h)),c); }
`;function Ln(e,o=.744,t="1.",s="vCastAt",m=!1){let u=e.onBeforeCompile,h=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(r,g)=>{u.call(e,r,g),Object.assign(r.uniforms,{uCastSun:Vt.sun,uCastLive:Vt.live,uCastLow:uo,uCastNone:ze,...r.uniforms.uHwOpen?{}:{uHwOpen:xe.rect,uHwOpenSpan:xe.span,uHwOpenKind:xe.kind}}),r.vertexShader=`varying vec3 vCastAt;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),r.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(r.fragmentShader)?"":no)+ta+r.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${Q(o)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${oa},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${t};
        if(sun_>.02) outgoingLight*=castTone(castShade(${s}.xy,${s}.z-${Q(o)},px_,uCastLow)*sun_,${s}.y); }${m?`

        float wl_=abs(way_.x)>.7?(vCastAt.x<1.47?2.:3.):(vCastAt.z<-3.52&&abs(way_.z)>.7?1.:0.);
        if(wl_>.5){ vec3 nn_=wl_<1.5?vec3(0.,0.,-1.):vec3(wl_>2.5?1.:-1.,0.,0.), aa_=wl_<1.5?vec3(1.,0.,0.):vec3(0.,0.,-1.); float ff_=wl_<1.5?7.782:(wl_>2.5?7.916:4.984);
          vec3 s_=normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive)), sl_=vec3(.6436*s_.x-.7654*s_.z,s_.y,.7654*s_.x+.6436*s_.z); float so_=dot(sl_,nn_), d_=ff_-dot(vCastAt,nn_);
          if(so_>.05&&d_>.02&&d_<.40){ vec2 q_=vec2(dot(vCastAt,aa_),vCastAt.y)+vec2(dot(sl_,aa_),sl_.y)*d_/so_, here_=vec2(dot(vCastAt,aa_),vCastAt.y); vec2 own_=uHwOpenSpan[int(wl_+.5)]; float in_=-1.;
            for(int i=int(own_.x+.5);i<int(own_.y+.5);i++){ vec4 r=uHwOpen[i]; vec2 off=abs(here_-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>.05) continue; in_=max(max(r.x-q_.x,q_.x-r.z),max(r.y-q_.y,q_.y-r.w)); }
            float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), soft_=max(.0022,.62*px_)+.030*smoothstep(.02,.10,d_);
            outgoingLight*=castTone(smoothstep(-soft_,soft_,in_)*.58*smoothstep(.05,.25,so_)*(1.-uCastNone)*${t},vCastAt.y); } }`:""} }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>h()+(m?"-cast-sides":"-cast"),e}var Ee=`
uniform sampler2D uWoodTile;
float woodCoat(float f, float k, float mean){ float w=clamp(.75*k,.004,.6); return mix(smoothstep(.5-w,.5+w,f),mean,smoothstep(.12,.45,w)); }

vec3 woodPaint(vec3 c, vec2 g, float id, float bare, float px){
  vec2 s=vec2(1./2.6,1./.66), at=g*s+vec2(id*.371,id*.617); vec4 t=textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s);
  float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195; vec3 f=t.rgb+.30*hair*fine;
  float body=woodCoat(f.r,k,.52), deep=woodCoat(f.g,k,.34), dry=woodCoat(f.b,k,.22);
  c*=mix(vec3(.80,.78,.80),vec3(1.10,1.09,1.05),body); c*=mix(vec3(1.),vec3(.72,.66,.64),deep*.80);
  vec3 lifted=c*vec3(1.34,1.30,1.20), board=vec3(.420,.248,.118)*(1.+.55*hair*fine);
  c=mix(c,mix(lifted,board,step(.001,bare)*woodCoat(t.g*.6+t.b*.4+.24*hair-.22+.30*bare,k,.3*bare)),dry*.85);
  float gap=smoothstep(.060,.0,abs(f.g-.475)); c*=1.-.22*gap*fine;
  return c*(1.+.26*hair*fine); }
`;var Ae={tile:{value:null},on:{value:0},dusk:ze,hour:gt,day:wt},sa=`
const vec2 N = vec2(7., 3.), SIZE = vec2(1.05, 2.1);

float ropes(vec2 uv, vec2 n, float seed) {
  vec2 q = uv * n, c = floor(q), S = n / SIZE, near = vec2(0.); float d = 9., m = 9.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 o = c + vec2(float(i), float(j)); vec4 h = h4(mod(o, n) + seed); vec2 r = o + .5 + (h.xy - .5) * vec2(.72, .95) - q; float l = dot(r, r); if (l < d) { d = l; near = r; } }
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec2 o = c + vec2(float(i), float(j)); vec4 h = h4(mod(o, n) + seed); vec2 r = o + .5 + (h.xy - .5) * vec2(.72, .95) - q, a = r - near; if (dot(a, a) < .0001) continue; vec2 g = a * S; float l = length(g), e = dot(.5 * (r + near), a) / l; m = min(m, e + .07 * (1. - smoothstep(.62, .94, abs(g.x) / l))); }
  return m;
}

float coat(float was, vec2 w, vec2 n, float seed, float much, float fibre) {
  vec2 q = w * n, c = floor(q); float tone = was, top = -1.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = h4(mod(o, n) + seed), k = h4(mod(o, n) + seed + 53.); if (h.z > much || k.w < top) continue;
    vec2 r = (q - o - .5 - (h.xy - .5) * vec2(.8, .9)) / n * SIZE; r.x += (k.x - .5) * .16 * r.y; float along = abs(r.y) / (SIZE.y / n.y * mix(.46, .72, k.y)), wide = SIZE.x / n.x * mix(.34, .66, k.z) * (1. - pow(min(along, 1.), 2.6));
    float in_ = min(wide - abs(r.x), .2 * (1. - along)) + (r.x > 0. ? .0100 : .0025) * fibre, melt = r.x > 0. && fract(k.x * 7.3) < .4 ? min(.030, .7 * wide) : .0012; if (along > 1. || in_ < -.0012) continue;
    tone = mix(tone, .2 + .3 * floor(2.999 * h.w), smoothstep(-.0012, melt, in_)); top = k.w; }
  return tone;
}
vec4 paint(vec2 uv) {
  #define R(p, a, b, s) (n1((p) * vec2(a, b), vec2(a, b), s) - .5)

  vec2 w = uv + vec2(.115, .0) * R(uv, 2., 3., 301.) + vec2(.052, .012) * R(uv, 5., 8., 307.) + vec2(.0100, .0) * R(uv, 17., 22., 311.);
  float hair = R(w, 128., 9., 331.), fibre = 1.2 * R(w, 53., 13., 333.) + .8 * hair;
  float tone = coat(coat(.5, w, vec2(5., 3.), 401., 1.1, fibre), w, vec2(9., 3.), 433., .85, fibre);
  tone = coat(coat(tone, w, vec2(8., 1.), 451., .38, fibre), w, vec2(17., 5.), 467., .42, fibre);

  float press = smoothstep(-.22, .24, R(uv, 6., 7., 317.) + .5 * R(uv, 13., 17., 319.)), big = ropes(w, N, 341.), cleft = 1. - smoothstep(-.0015, .0020, big + .0040 * fibre - mix(-.012, .0170, press));
  float slim = (1. - smoothstep(-.0012, .0016, ropes(w + vec2(.004, 0.) * hair, vec2(17., 5.), 353.) + .0030 * fibre + .0060 - .0120 * smoothstep(.02, .24, R(uv, 9., 6., 321.))));



  float lip = smoothstep(.034, .005, big) * (1. - cleft) * press * smoothstep(-.35, .25, fibre + .8 * R(w, 3., 19., 361.)), toR = ropes(w + vec2(.019, 0.), N, 341.), toL = ropes(w - vec2(.019, 0.), N, 341.);
  float side = clamp((big - toR) - (big - toL), -.01, .01) * 100.;
  return vec4(tone, coat(.5, w + vec2(.31, .17), vec2(29., 11.), 499., .34, fibre), max(cleft, .45 * slim), .5 + .5 * lip * side);
}
`;async function Mn(e,o){let t=St(e,sa,o,"bark");await e.compileAsync(t.scene,t.camera),Ae.tile.value=t.paint(!0,o<1024?2:8).texture,Ae.on.value=1}var Ge={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Ke=e=>e.toFixed(2),Jt=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Ke(Ge.wide[0])}, ${Ke(Ge.wide[1])}, smoothstep(${Ke(Ge.from[0])}, ${Ke(Ge.from[1])}, meets));
  return smoothstep(${Ge.behind.map(Ke)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${Ge.to.map(Ke)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,Qt=`
uniform sampler2D uBarkTile; uniform float uBarkOn, uBarkDusk, uBarkDay; float barkSun = 0.; vec2 barkAt = vec2(0.);
vec4 barkRead(vec2 at, vec2 gx, vec2 gy) { return textureGrad(uBarkTile, at, gx, gy); }

vec4 barkTile(vec3 p, vec3 px, vec3 py, vec3 n, float own, out vec2 R, out float r, out float out_) {
  float bend = max(p.y - 4.55, 0.); bend = bend * bend / (bend + .55); vec2 d = p.xz - (own > .5 ? vec2(36., 0.) : vec2(29.366 + .1173 * p.y + .5557 * bend, -3.074 - .0151 * p.y + .1805 * bend));
  r = max(length(d), .02); float low = own > .5 ? 0. : 1. - smoothstep(1.5, 2.5, p.y), turns = own > .5 ? 1. : 2.; R = d / r; vec2 T = vec2(-R.y, R.x), scale = vec2(turns / (6.2831853 * r), 1. / 2.1);
  vec2 at = vec2(turns * atan(d.y, d.x) / 6.2831853 + .035 * p.y, (p.y - low * (r - .36)) / 2.1), gx = scale * vec2(dot(T, px.xz), px.y - low * dot(R, px.xz)), gy = scale * vec2(dot(T, py.xz), py.y - low * dot(R, py.xz));
  barkAt = at; bool lite = uShLite > .5; out_ = low * (lite ? smoothstep(.49, .55, r) : smoothstep(.50, .57, r));
  vec4 s = out_ < 1. ? barkRead(at, gx, gy) : vec4(.5);
  if (out_ > 0.) {
    float flank = lite ? smoothstep(.54, .60, abs(dot(n.xz, T))) * smoothstep(.74, .80, r) : smoothstep(.42, .72, abs(dot(n.xz, T))) * smoothstep(.62, .92, r);
    vec4 a = flank < 1. ? barkRead(at * vec2(2., .7) + vec2(.37, .11), gx * vec2(2., .7), gy * vec2(2., .7)) : vec4(.5);
    if (flank > 0.) a = mix(a, barkRead(vec2(p.y / 1.05, -r / 2.1) + .53, vec2(px.y / 1.05, -dot(R, px.xz) / 2.1), vec2(py.y / 1.05, -dot(R, py.xz) / 2.1)), flank);
    s = mix(s, a, out_); }
  return s;
}
vec4 barkSkin(vec3 p, vec3 px, vec3 py, vec3 n, vec3 sun, float facing, float seen, float own, float away) {
  vec2 R; float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_);



  float round_ = smoothstep(-.12, .8, dot(R, sun.xz)); facing = mix(facing, min(round_, facing + .35), .66 * (1. - out_) * (1. - own));
  float roam = .13 * sin(p.y * 2.3 + 1.7 * sin(p.y * .83)) + .07 * sin(p.y * 6.1 + 2.2 * sin(p.y * 1.9));
  float lie = facing + roam + .62 * (s.r - .5) + .30 * (s.g - .5), soft = clamp(fwidth(facing), .004, .14), in_ = (.45 * smoothstep(.42 - soft, .42 + soft, lie + .22 * (s.g - .5)) + .55 * smoothstep(.56 - soft, .56 + soft, lie)) * smoothstep(.34, .62, seen + .16 * (s.r - .5)), high = in_ * smoothstep(1.12 - soft, 1.12 + soft, lie + .25 * abs(2. * s.a - 1.));


  float flood = in_ * smoothstep(.46, .78, facing + .5 * roam) * smoothstep(.4, .8, seen), calm = max(.70 * flood, .55 * uBarkDusk);
  float tone = mix(clamp(s.r + .40 * (s.g - .5), 0., 1.), .555 + .20 * (s.r - .5) + .06 * (s.g - .5), calm); high = mix(high, .26 + .22 * abs(2. * s.a - 1.), .75 * flood);
  vec3 shade = mix(mix(vec3(.112, .074, .094), vec3(.270, .198, .184), smoothstep(.22, .48, tone)), vec3(.440, .372, .356), smoothstep(.52, .78, tone));
  shade = mix(shade, mix(mix(vec3(.082, .074, .190), vec3(.186, .176, .352), smoothstep(.22, .48, tone)), vec3(.340, .346, .560), smoothstep(.52, .78, tone)), .84 * uBarkDay);
  vec3 light = mix(mix(vec3(.200, .100, .058), vec3(.345, .198, .096), smoothstep(.22, .48, tone)), vec3(.470, .300, .156), smoothstep(.52, .78, tone)); light = mix(light, vec3(.565, .392, .218), high) * (1. - .16 * flood);


  float throw_ = (1.46 - p.y) * .9 + .55 * (s.r - .5) + .30 * (s.g - .5) + .40 * (mossNoise(p * vec3(9., 1.3, 9.) + 71.) - .5) - .18 * max(dot(n, vec3(0., 1., 0.)), 0.), tw = clamp(fwidth(throw_), .012, .10);
  float thrown = (1. - own) * smoothstep(-tw, tw, throw_);
  shade = mix(shade, mix(vec3(.036, .108, .086), vec3(.104, .252, .122), smoothstep(.22, .70, tone)), .80 * thrown);
  vec3 c = mix(shade, light, in_); float deep = s.b * mix(1., smoothstep(.40, .75, s.b), .8 * flood);

  float shut = .62 + .38 * smoothstep(.35, .65, s.g + .25 * sin(p.y * 7. + 9. * s.r));
  c = mix(c, mix(mix(vec3(.030, .018, .034), mix(vec3(.066, .050, .128), vec3(.036, .024, .062), smoothstep(.45, .95, deep)), uBarkDay), mix(vec3(.170, .078, .044), vec3(.074, .032, .030), smoothstep(.45, .95, deep)), in_), mix(.94, .94 * shut, max(in_, uBarkDay)) * deep); barkSun = in_ * (1. - .75 * deep);

  float toSun_ = smoothstep(-.20, .20, dot(vec2(-R.y, R.x), sun.xz)), edge_ = mix(max(1. - 2. * s.a, 0.), max(2. * s.a - 1., 0.), toSun_) * (1. - .8 * deep) * (1. - thrown);
  float lum_ = dot(c, vec3(.3, .6, .1)); c = mix(c, mix(lum_ * vec3(1.20, 1.24, 1.85) + vec3(.020, .020, .045), c * vec3(1.34, 1.30, 1.18) + vec3(.030, .020, .006), in_), .75 * edge_);
  return vec4(c, deep);
}
`,Wo={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},Zt={far:[.4,.34,.42],near:[.66,.5,.57]},ge=e=>e.toFixed(3),be=e=>`vec3(${e.map(o=>o.toFixed(3))})`,je=e=>`mix(${be(Wo.dusk[e])}, ${be(Wo.night[e])}, night)`,Ue={toward:2.92,half:.8,near:3.22},es=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${ge(Ue.toward)}) > ${ge(Ue.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${ge(Ue.near)}, ${ge(Ue.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${Wo.side.map(ge)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${je("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${je("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${je("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${ge(Math.cos(Ue.toward))}, ${ge(Math.sin(Ue.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${be(Zt.far)}, ${be(Zt.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float ro = max(smoothstep(.46, .95, r) * (1. - smoothstep(1.5, 2.5, p.y)), own), turn_ = .21 * (1. - night), over = abs(mix(dot(vec3(R.x, 0., R.y), look), dot(n, look), ro)), skin_ = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), ro);
  float in_ = max(max(mix(.30, .11, ro) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, ro) * over * one / max(fwidth(over), 1e-5)), .11 * (1. - sqrt(max(0., 1. - skin_ * skin_))) + .5 * step(.55, skin_)), dab = mossNoise(vec3(q.x * 1.5, q.y * 2.6, q.z * 1.5) + 77.) + .10 * (s.g - .5) + .08 * (s.r - .5);
  float wide = mix(.042, .030, ro) * smoothstep(.28, .74, dab) * (.7 + .6 * s.g) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - .45 * smoothstep(.15, .45, s.b));
  c = mix(c, ${je("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= .66 * (1. - night);
  barkEdge = mix(${je("quiet")}, ${je("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,Ne={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},os=`
float barkLowSun() { return smoothstep(${Ne.from.map(ge)}, uBarkHour) * (1. - smoothstep(${Ne.to.map(ge)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${Ne.side.map(ge)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), shut = 1. - smoothstep(-.05, .05, seen - .5 + .34 * (long_ - .5) + .30 * (s.r - .5) + .12 * (s.g - .5)), dark = max(shut, 1. - smoothstep(.42 - w, .42 + w, lie)), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${be(Ne.middle)}, ${be(Ne.gold)}, lit), ${be(Ne.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * abs(2. * s.a - 1.) > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${be(Ne.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${be(Ne.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;function En(e){let o=e?.polygon;if(!Array.isArray(o)||o.length<3||o.length>32||!o.every(t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!aa(e.center,o)||o.some(t=>Math.hypot(t[0]-e.center[0],t[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function aa(e,o){return o.every((t,s)=>{let m=o[(s+1)%o.length];return(m[0]-t[0])*(e[1]-t[1])-(m[1]-t[1])*(e[0]-t[0])>=-1e-7})}var Hn=`
  uniform int uBoatPointCount;
  uniform vec3 uBoatPlanes[32];
  uniform vec2 uBoatCenter, uBoatAxis;
  uniform float uBoatHeave, uBoatRoll, uBoatPitch;
  float boatGap=9., boatRun=0.;
  bool insideBoat(vec3 p, out float contact, out float wet) {
    contact=0.; wet=0.; float px=max(fwidth(p.x),fwidth(p.z));
    vec2 r=p.xz-uBoatCenter;
    if (uBoatPointCount < 3 || dot(r,r)>4.) return false;

    vec2 across=vec2(uBoatAxis.y,-uBoatAxis.x);
    vec2 slope=across*uBoatRoll + uBoatAxis*uBoatPitch;
    float lift=(uBoatHeave-(p.y-.02)+dot(slope,r))/(1.+dot(slope,slope));
    r-=slope*lift;
    vec2 dir=r/max(.0001,length(r));
    float side=abs(dot(dir,across)), end=1.-smoothstep(0.,.275,side);



    float along2=1.-side*side, up=max(lift,0.);
    float flare=lift>0. ? .50+.70*along2+6.5*up : .34+.46*along2;
    vec2 q=r+dir*(.013+lift*flare+end*(.040+.66*up));
    float gap=-2.;
    for (int i=0; i<32; i++) {
      if (i >= uBoatPointCount) break;
      vec3 plane=uBoatPlanes[i];
      gap=max(gap,dot(q,plane.xy)-plane.z);
    }
    boatGap=gap; boatRun=dot(r,uBoatAxis)+9.*step(0.,dot(r,across));
    contact=(1.-smoothstep(.022,.124,gap))*(1.-smoothstep(9.,26.,distance(p,cameraPosition)));

    wet=(1.-smoothstep(.022,.040+.9*px,gap))*(1.-smoothstep(.10,.34,px));
    return gap<0.;
  }
`;var ts=`
uniform float uSkimSea, uSkimTime;
float rippleWeb(vec2 p,float t){
  vec2 q=p+vec2(.37*sin(1.3*p.y+.9*t)+.15*sin(3.7*p.y-1.3*t),.34*sin(1.6*p.x-.8*t)+.14*sin(3.1*p.x+1.1*t));
  float a=1.-abs(sin(1.9*q.x+.7*q.y+.5*t)), b=1.-abs(sin(.8*q.x-2.3*q.y-.4*t));
  float thread=a*a*a+.7*b*b*b, calm=.5+.5*sin(.63*p.x+.41*p.y+.23*t)*sin(.37*p.x-.71*p.y-.17*t+1.);
  return clamp(thread,0.,1.2)*(.12+.88*smoothstep(.30,.85,calm));
}
vec3 waterLight(vec3 c,vec3 at,vec3 n,vec3 key,float over){
  float up=at.y-uSkimSea, faces=max(0.,dot(n,vec3(key.x,-key.y,key.z)))+.42*max(0.,-n.y);
  float on=over*faces*smoothstep(-.02,.05,up)*exp(-1.15*max(up,0.));
  if(on<.01)return c;
  vec2 way=normalize(key.xz); float far=length(cameraPosition-at), web=mix(rippleWeb(3.1*(at.xz-way*up*1.7),uSkimTime),.20,smoothstep(6.,20.,far));
  float edge=clamp(fwidth(web),.02,.25); web=mix(web*.35,.62,smoothstep(.56-edge,.56+edge,web));
  return c*(1.+on*(.20+1.05*web)*vec3(1.,1.12,1.02))+on*web*vec3(.012,.026,.024);
}
`;var ss=`
uniform vec4 uHomeFrame; uniform vec2 uHomeHalf;
vec3 wallFoot(vec3 c,vec2 p,float px){
  if(uStoneHalf.x<.01||uHomeHalf.x<.01) return c;
  vec2 d=p-uStoneFrame.xy, q=vec2(dot(d,uStoneFrame.zw),dot(d,vec2(-uStoneFrame.w,uStoneFrame.z))); vec2 half_=uStoneHalf; bool back_=q.y<-5.; if(back_){ q+=vec2(.763,9.422); half_=vec2(.896,.284); }
  if(abs(q.x)>1.75||abs(q.y)>1.1) return c;
  d=p-uHomeFrame.xy; vec2 o=abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf-.42; float wall=max(o.x,o.y), stone=length(max(abs(q)-half_+.06,vec2(0.)))-.06, soft=max(.004,.8*px), size=float(textureSize(uGardenBrush,0).x);
  vec4 t=textureLod(uGardenBrush,q*vec2(.83,1.3),log2(max(px*size*1.3,1.))), u=textureLod(uGardenBrush,q.yx*vec2(3.1,2.3)+.3,log2(max(px*size*3.1,1.)));
  float rag=.20*(t.r-.5)+.05*(u.r-.5)+.035*sin(q.x*5.3+2.+3.*q.y), along=max(abs(q.x)-half_.x,0.);
  float bed=max(.150+rag-stone,.300-.62*along+rag-wall)*step(-.12,wall), on=smoothstep(-soft,soft,bed)*(1.-.75*earthLaid); if(on<.01) return c;
  float seam=min(stone,abs(wall));
  vec3 loam=mix(vec3(.150,.100,.066),vec3(.212,.143,.088),smoothstep(-.04-px,.04+px,t.g-.5+.22*(u.g-.5)));
  loam*=mix(vec3(1.),vec3(1.16,1.13,1.06),smoothstep(.02,.06+px,.5*u.b+.9*t.b-.80))*mix(vec3(.60,.66,.84),vec3(1.),earthSun);
  loam*=mix(vec3(1.),vec3(.60,.56,.68),smoothstep(-soft,soft,.050+.060*(t.b-.5)-seam));

  if(back_){ loam=mix(vec3(.205,.128,.080),vec3(.330,.216,.134),smoothstep(-.05-px,.05+px,t.g-.5+.22*(u.g-.5)))*mix(vec3(1.),vec3(1.14,1.12,1.06),smoothstep(.02,.06+px,.5*u.b+.9*t.b-.80));
    vec4 bit=walkGrit(q+3.7,.19,.62,13.,px); loam=mix(loam,bit.rgb*vec3(.80,.74,.66),bit.a*smoothstep(.02,.06,bed)); bit=walkGrit(q+9.1,.074,.20,47.,px); loam=mix(loam,bit.rgb*.40,bit.a*(1.-smoothstep(.004,.012,px)));
    loam=mix(loam*mix(vec3(.97,.76,.60),vec3(1.),earthSun),vec3(.066,.043,.033),.86*(1.-smoothstep(.018-soft,.030+soft,stone+.05*(t.b-.5)))); }
  float cushion=gpNoise(q*vec2(2.3,3.1)+60.)+.12*(u.r-.5); loam=mix(loam,mix(vec3(.044,.082,.036),vec3(.090,.142,.046),smoothstep(-.03,.05+px,.5*(u.g-.5)+.8*(cushion-.72)))*mix(back_?vec3(.95,.92,.66):vec3(.62,.72,.80),vec3(1.),earthSun),smoothstep(.61-px,.64+px,cushion));
  return mix(c,loam*(1.-.26*smoothstep(.026,.0,bed)*smoothstep(.02,.008,px)),on);
}
`;var go=4,wo=[128,64],na=.68,{min:ro,max:Fo}=Math;function ra(){let[e,o]=wo,t=e*go,s=new Uint8Array(t*o*2),m=977,u=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<go;h++){let r=new Float32Array(e*o),g=new Float32Array(e*o),y=26,p=Array.from({length:y},(b,i)=>{let l=(i+.5)/y-.5;return{order:u(),x:.5+.54*l+.05*(u()-.5),h:(1-1.5*l*l)*(.48+.47*u()),lean:.32*l+.14*(u()-.5),w:.01+.007*u(),g:u()}}).sort((b,i)=>b.order-i.order);for(let b of p)for(let i=0;i<o;i++){let l=(i+.5)/o,_=l/b.h;if(_>=1)break;let v=(b.x+b.lean*_*_)*e,A=b.w*e*(1-_**2.2)*(.7+.3*ro(1,_*4)),N=ro(1,Fo(0,(.06+.84*_)*(.72+.5*b.g)*(.35+.65*b.h/.9)));for(let a=Fo(0,Math.floor(v-A-1));a<=ro(e-1,Math.ceil(v+A+1));a++){let d=ro(1,Fo(0,A+.5-Math.abs(a+.5-v)))*ro(1,.15+5*_),x=i*e+a;r[x]=r[x]*(1-d)+N*d,g[x]+=(1-g[x])*d}}for(let b=0;b<o;b++)for(let i=0;i<e;i++){let l=(b*t+h*e+i)*2;s[l]=Math.round(255*r[b*e+i]),s[l+1]=Math.round(255*g[b*e+i])}}return s}var $o=null;function rs(){if($o)return $o;let e=new it(ra(),wo[0]*go,wo[1],ot,et);return e.wrapS=e.wrapT=Zo,e.magFilter=Jo,e.minFilter=Qo,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",$o={value:e}}var Do=.37,as=.145,ns=.56,Io=2,is=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${as.toFixed(3)}/rate,${(Do*Io).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(wo[0]/ns).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${Io-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/Io).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Do).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Do.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${as.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${ns.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/go).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/na).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,cs=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var yo={half:55,near:200,far:700},ls={tan:.012,max:.5},bo=e=>e.toFixed(4),fs=.85,ia="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",ps=`

float sceneDepth(vec2 uv){return dot(textureLod(uShMap,uv,0.),vec4(255./256.)/vec4(16777216.,65536.,256.,1.));}





float sceneBilinear(vec2 uv,vec3 c,vec2 slope,float k){
 vec2 p=(uv*uShSize-.5)/k,b=(floor(p)*k+.5)/uShSize,f=fract(p),q=b+vec2(k)/uShSize;
 float shK=4096./uShSize.x,cap=.0008*shK*k;
 vec4 z=c.z+clamp(slope.x*(vec4(b.x,q.x,b.x,q.x)-c.x)+slope.y*(vec4(b.y,b.y,q.y,q.y)-c.y),-cap,cap)-.00013*shK;
 vec4 s=step(z,vec4(sceneDepth(b),sceneDepth(vec2(q.x,b.y)),sceneDepth(vec2(b.x,q.y)),sceneDepth(q)));
 return mix(mix(s.x,s.y,f.x),mix(s.z,s.w,f.x),f.y);
}


float sceneAgree(vec3 c,vec2 slope,float k){
 vec2 w=vec2(1.);float shK=4096./uShSize.x,cap=.0008*shK*k,first=0.;
 for(int i=0;i<8;i++){
  vec2 at=((floor((c.xy*uShSize-.5)/k+1.5*w)+max(i<4?w:-w,0.))*k+.5)/uShSize;
  float one=step(c.z+clamp(dot(slope,at-c.xy),-cap,cap)-.00013*shK,sceneDepth(at));
  if(i==0)first=one;else if(one!=first)return -1.;
  w=i==3?w:vec2(-w.y,w.x);
 }
 return first;
}

float sceneFilter(vec3 c,vec2 slope,float k){
 bool lake=uShLite>1.5;
 vec2 r=lake?vec2(0.):vec2(1.5*k)/uShSize;float v=0.;int taps=lake?1:4;
 if(uShLite>.5&&!lake){float all=sceneAgree(c,slope,k);if(all>=0.)return mix(1.,all,uShOn);}
 for(int i=0;i<taps;i++){
  v+=sceneBilinear(c.xy+r,c,slope,k);
  r=i==1?vec2(r.x,-r.y):-r;
 }
 return mix(1.,v/float(taps),uShOn);
}



vec3 sceneCell(vec2 at){vec4 q=floor(texelFetch(uShNear,clamp(ivec2(at*vec2(textureSize(uShNear,0))),ivec2(0),textureSize(uShNear,0)-1),0)*255.+.5);float hi=floor(q.g/16.);return vec3((q.r*16.+hi)/4096.,((q.g-16.*hi)*256.+q.b)/4096.,q.a);}
float sceneSure(vec3 c,vec2 slope){
 vec3 cell=sceneCell(c.xy);float lean=abs(slope.x)+abs(slope.y);bool lite=uShLite>.5;
 if(c.z+min(max(lite?.0043:.0061,5.3/uShSize.x),max(lite?.0023:.0046,4.5/uShSize.x)*lean)<cell.x)return 1.;
 return c.z-min(.0066,.006*lean)-.00055>cell.y?1.-uShOn:-1.;
}
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${fs.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(fs/(2*yo.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${bo(2*yo.half)}/uShSize.x,rFar=${bo(ls.max)}/texM;
 float n=0.,dz=0.,dmin=1.;


 bool lite=uShLite>.5;vec2 way=lite?vec2(.5):vec2(1.,0.);int taps=uShLite>1.5?-1:lite?4:8;
 for(int i=0;i<=taps;i++){
  vec2 o=i==taps?vec2(0.):way*rFar,uv=c.xy+o/uShSize;
  float cap=.0008*shK*max(1.,length(o)/2.5),z=c.z+clamp(dot(slope,uv-c.xy),-cap,cap)-.00013*shK,d=sceneDepth(uv);
  if(d<z){n+=1.;dz+=z-d;dmin=min(dmin,z-d);}
  way=!lite&&i==3?vec2(.424):vec2(-way.y,way.x);
 }


 float k0=1.,also=0.;
 if(n>.5){


  float w=mix(dmin,dz/n,.25)*${bo(yo.far-yo.near)}*${bo(ls.tan)}/texM;
  float k=clamp(w/2.5,1.,max(1.,rFar/2.5)),lk=log2(k),l0=floor(lk),fk=lk-l0;
  k0=exp2(l0);also=fk;

  if(lite){also=smoothstep(.2,.8,fk);if(also>.998){k0*=2.;also=0.;}}
 }
 float v=0.;
 for(int i=0;i<2;i++){
  float one=sceneFilter(c,slope,k0);v=i==0?one:mix(v,one,also);
  if(also<.002)break;
  k0*=2.;
 }
 return v;
}
#endif
`,_o=Co+bt+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${ps}vec3 sceneShadeTint(float lit){
#ifdef LOOK_SHADE

 return mix(vec3(1.),vec3(.90,.99,1.26),.65*(1.-clamp(lit,0.,1.)));
#else
 return vec3(1.);
#endif
}
float meadowShadow();

float shFaces=1.;

float shNear=0.;

float meadowShadowFast(){
 if(uShLite<.5)return meadowShadow();
 if(uShOn<.01)return 1.;
 vec3 c=vShCoord.xyz/vShCoord.w;
 vec3 dx=dFdx(c),dy=dFdy(c);float det=dx.x*dy.y-dx.y*dy.x;
 vec2 slope=abs(det)>1e-10?vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/det:vec2(0.);
 if(shFaces<=0.)return 1.;
 if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
 return scenePcf(c,slope,1.);
}


vec3 shRest=vec3(0.);
float meadowShadow(vec3 plane){
#ifdef IQ_INDOORS
 return 0.;
#endif
 if(uShOn<.01)return 1.;
 vec3 c=vShCoord.xyz/vShCoord.w;
 vec3 dx=dFdx(c),dy=dFdy(c);float det=dx.x*dy.y-dx.y*dy.x;
 vec2 slope=abs(det)>1e-10?vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/det:vec2(0.);
 if(shRest.z>.5)slope=mix(shRest.xy,slope,smoothstep(1e-10,4e-10,abs(det)));
 if(plane.z>0.)slope=mix(slope,plane.xy,plane.z);
 if(shFaces<=0.)return 1.;
 if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
 #ifdef LOOK_SOFT
 if(shNear<.5||uShLite<.5)return sceneSoft(c,slope);
 #endif
 if(shNear>.5)return sceneFilter(c,slope,1.);
 return scenePcf(c,slope,1.);
}
float meadowShadow(){return meadowShadow(vec3(0.));}




vec3 sceneTurfTint(float lit){
#ifdef LOOK_SHADE

 return mix(vec3(1.),vec3(.70,1.06,1.32),1.-clamp(lit,0.,1.));
#else
 return vec3(1.);
#endif
}


vec3 sceneTurfSoft(vec3 c){
 vec3 knee=vec3(.318,.380,1.), over=max(c-knee,0.);
 vec3 soft=min(c,knee)+over/(1.+over*vec3(2.35,1.5,0.)); soft.b+=.055*over.r;
 return soft;
}


vec3 sceneMeadowPigment(vec3 c,vec2 p){
 float l=dot(c,vec3(.2126,.7152,.0722));
 float pigmentRegion=.5+.26*sin(p.x*.29+p.y*.13)+.18*sin(p.y*.43-p.x*.16);
 vec3 hue=mix(vec3(1.02,.98,.78),vec3(1.12,.98,.65),clamp(pigmentRegion,0.,1.));
 vec3 earthy=mix(vec3(l),c,.75)*hue;


 float sunny=smoothstep(.22,.84,pigmentRegion);
 vec3 outC=earthy*(.88-.10*smoothstep(.28,.75,l))*mix(vec3(.82,.91,.98),vec3(1.16,1.035,.87),sunny);
#ifdef LOOK_GRASS

 float lo=dot(outC,vec3(.2126,.7152,.0722));
 outC=max(vec3(0.),vec3(lo)+(outC-vec3(lo))*1.12)*vec3(1.12,1.0,.78);
 outC*=lo/max(dot(outC,vec3(.2126,.7152,.0722)),1e-4);
#endif

 vec4 pool=texture2D(uGardenBrush,vec2(p.x+.32*p.y,p.y-.21*p.x)*vec2(.082,.135));
 float gold=smoothstep(.27,.75,pool.r+.14*(sunny-.5));
 vec3 stains=mix(vec3(.62,.89,1.30),vec3(1.14,1.045,.74)*vec3(.79,.955,.80),gold);
 outC*=mix(stains,mix(vec3(.93,.955,.80),vec3(1.10,1.045,.66),gold),.42)*(.87+.25*pool.g);

 return outC+vec3(.085,.100,.016)*pool.b+vec3(.115,.130,.020)*pool.a;
}

float sceneShadowContrast(float sunlight){return mix(.70,1.,smoothstep(0.,.85,sunlight));}
#ifdef LOOK_SHADOW


float sceneTurfLight(float visibility){return mix(.47,1.,visibility)*sceneShadowContrast(visibility);}
#else
float sceneTurfLight(float visibility){return mix(.62,1.,visibility)*sceneShadowContrast(visibility);}
#endif
float sceneFacing(vec3 n,vec3 sun){return smoothstep(-.12,.8,dot(normalize(n),normalize(sun)));}
float sceneSurfaceLight(float facing,float visibility){return (.62+.46*facing*visibility)*sceneShadowContrast(facing*visibility);}
`,ca=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, vec3 n, float shade, float low, float foot, float grain, float cleft) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)), up = smoothstep(-.10, .75, n.y); if (.55 * patches + .56 * low - .60 * up + .40 * (shade - .56) + .16 * cleft < .72) return vec4(0.);
  float lobes = mossNoise(p * vec3(12., 6., 12.) + 7.), torn = mossNoise(p * vec3(47., 30., 47.)), fine = 1. - smoothstep(.004, .014, foot);
  float bed = .55 * patches + .56 * low - .60 * up + .40 * (shade - .56) + .16 * cleft + .13 * (lobes - .5) + .12 * fine * (torn - .5) + .10 * (grain - .5);



  float nap = mossNoise(p * vec3(30., 13., 30.) + 5.), strand = mossNoise(vec3(p.x * 44., p.y * 3.6, p.z * 44.) + 9.), hold = bed + .07 * (nap - .5) + .12 * (strand - .5) - .80, w = max(.012, 2. * foot);
  float on = smoothstep(-w, 1.6 * w, hold), fringe = 1. - smoothstep(.0, .11 + w, hold + .06 * (torn - .5));
  float tone = smoothstep(.20, .80, .40 * lobes + .25 * nap + .35 * strand) * (1. - .45 * low) * (1. - .40 * cleft);
  vec3 c = mix(vec3(.040, .082, .054), vec3(.110, .172, .044), tone); c = mix(c, vec3(.214, .284, .066), fringe * (.45 + .40 * strand) * (1. - .4 * low));
  return vec4(c, on);
}

vec4 barkSod(vec3 p, float high, float grain, float foot) {
  float soft = max(.03, 5. * foot), torn = mossNoise(p * vec3(15., 5., 15.)), nap = mix(.5, mossNoise(p * vec3(52., 13., 52.)), 1. - smoothstep(.006, .016, foot));
  float edge = high + .34 * (torn - .5) + .30 * (nap - .5) + .12 * (grain - .5) - .10;
  return vec4(mix(vec3(.060, .104, .028), vec3(.128, .186, .042), smoothstep(.5 - soft, .5 + soft, .55 * nap + .45 * torn + .5 * (.8 - high))), smoothstep(.5 - 2. * soft, .5 + 2. * soft, edge));
}
`,la=`
vec3 barkWay(vec3 p) {
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), low = 1. - smoothstep(1.6, 2.9, p.y), fork = clamp(p.y - 5.15, 0., 4.);
  vec2 lean = vec2(.14 * p.y + .70 * fork, -.02 * p.y + .13 * fork), foot = .42 * out_ / r + vec2(29.507, -3.097), way = mix(p.xz, foot, low) - lean;
  return vec3(way.x, p.y * (1. + .22 * min(fork, 1.)) - 1.1 * low * max(r - .35, 0.), way.y);
}
float barkFace(vec3 q) { return .64 * mossNoise(q * vec3(15., .95, 15.)) + .36 * mossNoise(q * vec3(29., 2.1, 29.) + 11.); }


float barkPlate(vec3 q, vec3 spread, float out_) {
  float d = out_ < 1. ? abs(mossNoise(q * vec3(19., 1.35, 19.) + 41.) - .5) : 0.; return out_ > 0. ? mix(d, abs(mossNoise((q + spread) * vec3(19., 2.1, 19.) + 41.) - .5), out_) : d; }
vec3 barkNear(vec3 c, vec3 p, vec3 q, vec3 sun, float px, float lit) {
  float near = 1. - smoothstep(.0068, .0185, px); if (near <= 0.) return c;
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), root = smoothstep(.62, .98, r) * (1. - smoothstep(1.6, 2.9, p.y)); vec3 spread = vec3(out_.x, 0., out_.y) * (1.75 / r);
  vec3 bent = q + vec3(.016, 0., .016) * (mossNoise(q * vec3(31., 9., 31.)) - .5); float d = barkPlate(bent, spread, root), worn = mossNoise(q * vec3(9., 2.6, 9.) + 17.);
  float wide = mix(.018, .072, smoothstep(.25, .75, worn)) + .022 * root, seam = 1. - smoothstep(wide * .35, wide + 9. * px, d);
  float rise = smoothstep(0., .17, d) - smoothstep(0., .17, barkPlate(bent + vec3(sun.x, .12, sun.z) * .0075, spread, root));
  float check = 1. - smoothstep(.012, .034 + 9. * px, abs(mossNoise(q * vec3(23., 12.5, 23.) + 63.) - .5)); check *= smoothstep(.45, .70, worn) * smoothstep(.03, .10, d);
  c *= 1. + near * clamp((2.2 + .6 * root) * rise, -.42, .38) * (.55 + .45 * lit);
  return mix(c, c * vec3(.30, .27, .32), near * max(seam * .92, check * .55));
}


vec3 barkFar(vec3 c, vec3 q, vec3 sun, float px, float lit) {
  float on = smoothstep(.0062, .0115, px) * (1. - smoothstep(.024, .042, px)); if (on <= 0.) return c;
  vec3 b = q + vec3(.030, 0., .030) * (mossNoise(q * vec3(11., 3.4, 11.) + 5.) - .5), f = vec3(9.5, .74, 9.5);
  float n = mossNoise(b * f + 53.) - .5, press = smoothstep(.30, .72, mossNoise(q * vec3(5., 1.7, 5.) + 71.)), wide = mix(.002, .050, press), seam = (1. - smoothstep(wide, wide + 3.4 * px, abs(n))) * mix(.45, 1., press);
  float rise = smoothstep(0., .20, abs(n)) - smoothstep(0., .20, abs(mossNoise((b + vec3(sun.x, .1, sun.z) * .016) * f + 53.) - .5));
  c *= 1. + on * clamp(1.7 * rise, -.30, .30) * (.55 + .45 * lit);
  return mix(c, c * vec3(.27, .22, .28), on * .90 * seam);
}
vec3 barkPaint(vec3 p, vec3 sun, float px, float lit) {
  float sway = mossNoise(p * vec3(1.9, .75, 1.9)); vec3 q = barkWay(p) + vec3(.09, 0., -.07) * (sway - .5);
  float near = 1. - smoothstep(.004, .020, px), hair = near > 0. ? mix(.5, mossNoise(q * vec3(76., 5.5, 76.) + 3.), near) : .5, soft = .013 + 4. * px;
  float face = barkFace(q), h = face + .07 * (hair - .5) + .10 * (sway - .5), cleft = 1. - smoothstep(.400 - soft, .400 + soft, h), plate = smoothstep(.560 - 2. * soft, .560 + 2. * soft, h);
  float crack = px > .032 ? 0. : (1. - smoothstep(.245 - 1.6 * soft, .245 + 1.6 * soft, mossNoise(q * vec3(24., .80, 24.) + 29.) + .10 * (hair - .5))) * (1. - smoothstep(.010, .032, px));
  vec3 c = mix(vec3(.238, .158, .104), vec3(.352, .246, .160), plate); c = mix(c, vec3(.112, .071, .055), max(cleft * .84, crack * .74));
  if (px < .030) { float lip = face - barkFace(q + vec3(sun.x, 0., sun.z) * .009); c *= 1. + clamp(2.4 * lip, -.24, .26) * (1. - smoothstep(.006, .030, px)) * (.45 + .55 * lit); }
  c = barkFar(c, q, sun, px, lit);
  return barkNear(c * mix(vec3(.94, .97, 1.07), vec3(1.06, 1.01, .93), smoothstep(.3, .7, sway)) * (1. + .15 * (hair - .5)), p, q, sun, px, lit);
}
`,or=`
#ifdef SHADE_AT_POINTS
${Co}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${ps}
float pointShadeFast(vec3 c){ return uShOn<.01||min(min(c.x,c.y),c.z)<0.||max(max(c.x,c.y),c.z)>1.?1.:scenePcf(c,vec2(0.),1.); }
float pointShade(vec3 c){
 if(uShOn<.01||min(min(c.x,c.y),c.z)<0.||max(max(c.x,c.y),c.z)>1.)return 1.;
 #ifdef LOOK_SOFT
 return sceneSoft(c,vec2(0.));
 #else
 return scenePcf(c,vec2(0.),1.);
 #endif
}
#endif
`;function tr(e,o,t,s,{wind:m=!1,turf:u=!1,glass:h=!1,roof:r=!1,bark:g=!1,soft:y=!1,stiff:p=!1,skim:b=!1,trim:i=!1,returns:l=!1,leafy:_=!1,low:v=!1,houseCentre:A=null,bank:N=null,ground:a=null,sward:d=!1,breeze:x=null}={}){d&&=!!(u&&a&&N&&x);let c=!!e.userData.glints,z=e.onBeforeCompile,k=e.customProgramCacheKey.bind(e);e.onBeforeCompile=n=>{z(n),(u||g||i)&&(n.uniforms.uGardenBrush=yt()),r&&(n.uniforms.uLimeTile=_t.lime),r&&(n.uniforms.uWoodTile=Me),n.vertexShader=n.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),r&&(n.uniforms.uCleanDay=xo),Object.assign(n.uniforms,{uSceneSun:o,uSceneLive:s,uShMatrix:t.matrix,uShMap:t.map,uShNear:t.near,uShSize:t.size,uShOn:t.on,uShLite:t.lite}),i&&(n.uniforms.uHouseCentre={value:A},n.uniforms.uTimber=Rt()),u&&a&&Object.assign(n.uniforms,a.uniforms),d&&(n.uniforms.uSward=rs(),n.uniforms.uGustDir=x.gust,n.uniforms.uWindMean=x.spd),u&&a&&N&&Object.assign(n.uniforms,{uSea:N.level,uBankTime:N.time,uBankLight:Nt});let w=b&&N;w&&Object.assign(n.uniforms,{uSkimSea:N.level,uSkimTime:N.time});let f=u&&a&&!m;n.vertexShader=(d?cs:"")+(f?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ia+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(r?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(m?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+n.vertexShader.replace("#include <project_vertex>",`${r?"vRoofLocal=position; vec3 slope_=vec3(0.,1.,position.z>-3.52?.886:-.886); float dz_=position.z+3.5125, onRoll_=step(abs(dz_),.34)*smoothstep(.03,.10,position.y-8.057+.8167*abs(dz_)); slope_=mix(slope_,normalize(vec3(0.,max(position.y-8.085,.02),dz_)),onRoll_); vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*slope_),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${d?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${m?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${r?".012":b?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${p?"+uSceneSun*.9":""},1.);`}
   ${f?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(p||b)&&(n.vertexShader=`uniform vec3 uSceneSun;
`+n.vertexShader),g&&(n.vertexShader=`varying vec3 vWoodRest;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),n.fragmentShader=`varying vec3 vWoodRest;
`+ca+la+Qt+es+os+Jt+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),n.uniforms.uBarkTile=Ae.tile,n.uniforms.uBarkOn=Ae.on,n.uniforms.uBarkDusk=Ae.dusk,n.uniforms.uBarkDay=Ae.day,n.uniforms.uBarkHour=Ae.hour);let L=u&&a?`uniform mat4 uShMatrix;
  float apronShadow(vec2 p){
    { vec3 g=vSceneNormal.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+vSceneNormal.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+vSceneNormal.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
      if(abs(g.z)>1e-9)shRest=vec3(-g.xy/g.z,1.); }
    vec2 d=p-uStoneFrame.xy;
    float r2=dot(d,d);
    if(uShLite<.5||uShSize.x>1024.||r2>=7.){



      d=p+vec2(9.19,17.67);



      d-=vec2(2.99,-2.73)*clamp(dot(d,vec2(2.99,-2.73))/16.393,0.,1.);
      r2=dot(d,d);
      vec3 plane=vec3(0.);
      if(r2<7.){
        vec3 n=cross(uShMatrix[0].xyz,uShMatrix[2].xyz);
        if(abs(n.z)>1e-7)plane=vec3(-n.xy/n.z,1.-smoothstep(2.2,7.,r2));
      }
      if(plane.z>0.&&uShOn>.01){
        vec3 c=vShCoord.xyz/vShCoord.w; float crisp=scenePcf(c,plane.xy,1.);
        return plane.z>.999?crisp:mix(meadowShadow(plane),crisp,plane.z);
      }
      return meadowShadow(plane);
    }
    if(uShOn<.01)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    float closeTap=mix(1.,sceneBilinear(c.xy,c,vec2(0.),1.),uShOn);
    if(r2<2.2)return closeTap;
    return mix(closeTap,meadowShadow(),smoothstep(2.2,7.,r2));
  }
`:"",S=b?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:g?`uniform mat4 uShMatrix;
  float barkSoftShade(){
    vec3 c=vShCoord.xyz/vShCoord.w; if(uShOn<.01||c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    return sceneFilter(c,abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.),uShLite>.5?1.6:3.);
  }
`:"",R=`
   ${u&&a?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${g?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${u||g||_||c?"":`shFaces=${r?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${r?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${u&&a?"apronShadow(vSceneGround)":b?"timberShadow()":g||p?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${u?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${d?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${u&&a?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${u&&a?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${u&&a&&N?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${g?`{ sceneVisibility*=1.-uSceneLive*trunkShade(vSceneWorld,sceneKey); float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


      vec3 p=vWoodRest;


      vec2 ridges=vec2(p.x-.63*p.z,p.y);
      vec4 splitBark=texture2D(uGardenBrush,ridges*vec2(3.4,.45));
      float foot=1.-smoothstep(1.1,2.18,vSceneWorld.y+.37*splitBark.g);
      vec2 grain=vec2(p.y+.17*p.x,p.x+.69*p.z-.15*p.y);
      vec4 wood=texture2D(uGardenBrush,grain*vec2(.48,1.26));
      float beside=1.-smoothstep(9.,24.,distance(cameraPosition,vSceneWorld));
      vec4 moss=vec4(0.); if(beside<1.)moss=texture2D(uGardenBrush,vec2(p.x-.68*p.z,p.y)*.64);
      float light=smoothstep(.06,.83,f+.30*(wood.r-.5));
      vec3 glaze=mix(vec3(.70,.79,1.27),vec3(1.34,1.11,.85),light);
      outgoingLight*=glaze*(.81+.39*wood.g+.18*(wood.r-.5));
      outgoingLight+=vec3(.098,.075,.052)*wood.b*.2;
      float fleck=(.12+.55*moss.b+.42*moss.a)*smoothstep(.48,.75,moss.r+.18*wood.r);
      outgoingLight=mix(outgoingLight,vec3(.255,.32,.135),fleck*.79*(1.-beside));
      outgoingLight+=vec3(.09,.064,.037)*wood.a*.2;
      outgoingLight*=.69+.46*splitBark.g+.21*splitBark.r;
      outgoingLight=mix(outgoingLight,vec3(.178,.158,.063),foot*(.34+.15*splitBark.g));
      float intimate=1.-smoothstep(5.,23.,distance(cameraPosition,vSceneWorld)), laid=.94*(1.-smoothstep(30.,55.,distance(cameraPosition,vSceneWorld)));
      if(laid<.93) {
        vec3 q=barkWay(p); float broad=.60*mossNoise(q*vec3(5.2,.55,5.2)+3.)+.40*mossNoise(q*vec3(12.,1.3,12.)+7.);
        float away=1.-smoothstep(-.10,.16,dot(normalize(vSceneNormal),normalize(vec3(.88,.12,.30)))+1.9*(broad-.5)-.20), roofed=smoothstep(6.1,8.0,p.y+1.6*(broad-.5));
        vec3 far=mix(vec3(1.08,1.05,1.02)*mix(.80,1.10,smoothstep(.34,.60,broad)),vec3(.43,.44,.50),away); far*=mix(vec3(1.),vec3(.50,.52,.50),roofed);
        outgoingLight*=mix(vec3(1.),far,1.-laid/.94);
      }
      #ifdef HAS_GIRTH
      laid*=smoothstep(.012,.035,vGirth);
      #endif

      vec3 px_=dFdx(p),py_=dFdy(p); float away_=distance(cameraPosition,vSceneWorld), hand=uBarkOn*(1.-smoothstep(11.,19.,away_)), deep=0.;
      #ifdef HAS_GIRTH
      float own=step(vGirth,.9); hand*=own>.5?smoothstep(.055,.10,vGirth):1.;
      #else
      float own=0.;
      #endif
      float eve=uBarkDusk;
      #ifdef HAS_GIRTH
      eve*=smoothstep(.012,.035,vGirth);
      #endif

      float low_=barkLowSun(); if(low_>0.&&eve<1.&&hand>0.) sceneVisibility=mix(sceneVisibility,barkSoftShade()*(1.-uSceneLive*trunkShade(vSceneWorld,sceneKey)),low_);

      if(low_<1.&&eve<1.&&hand>0.) sceneVisibility=mix(sceneVisibility,barkSoftShade()*(1.-uSceneLive*trunkShade(vSceneWorld,sceneKey)),hand*(1.-low_));
      if(laid>0.&&eve<1.&&low_<1.){ vec3 bark=hand<1.?barkPaint(p,sceneKey,length(fwidth(p)),light)*mix(vec3(1.),vec3(.78,.96,1.60),uBarkDay*(1.-light)):vec3(0.);
        if(hand>0.){ vec4 hewn=barkSkin(p,px_,py_,normalize(vSceneNormal),sceneKey,sceneFacing(vSceneNormal,sceneKey),sceneVisibility,own,away_); bark=mix(bark,hewn.rgb,hand); deep=hewn.a*hand; f=mix(f,barkSun,hand); }
        outgoingLight=mix(outgoingLight,mix(bark*vec3(1.10,1.06,1.)*mix(vec3(1.),glaze,.80*(1.-hand)),vec3(.178,.158,.063),foot*.30*(1.-hand)),laid); }
      if(low_>0.&&eve<1.) {
        float on_=low_;
        #ifdef HAS_GIRTH
        on_*=smoothstep(.012,.035,vGirth);
        #endif
        outgoingLight=mix(outgoingLight,barkLow(p,px_,py_,normalize(vSceneNormal),barkWay(p),sceneVisibility,own),on_); f=mix(f,.6,on_); deep*=1.-on_; }

      float housed=smoothstep(6.0,7.9,vSceneWorld.y)*laid/.94; outgoingLight*=mix(vec3(1.),vec3(.46,.50,.50),housed); f*=1.-.8*housed;

      if(eve>0.) {
        vec3 skin_=normalize(vSceneNormal), look_=normalize(vSceneWorld-cameraPosition); if(dot(skin_,look_)>0.)skin_=-skin_;
        vec4 dim_=barkEve(p,px_,py_,skin_,look_,sceneKey,barkWay(p),splitBark,own); outgoingLight=mix(outgoingLight,dim_.rgb*mix(vec3(1.),vec3(.20,.21,.20),smoothstep(5.7,7.3,vSceneWorld.y)),eve); f=mix(f,.6,eve); deep*=1.-eve; barkShine=dim_.a*eve*(1.-smoothstep(5.6,7.,vSceneWorld.y));
      }
      if(intimate>.0) {
        float scale=1.-smoothstep(.005,.046,length(fwidth(p)));

        vec3 cut=p-vec3(29.70,5.36,-3.06), up=vec3(-.3600,.9253,.1200); float end=dot(cut,up);
        if(abs(end)<.30&&dot(cut,cut)<.16) {


          vec3 nn_=normalize(vSceneNormal); float ring=length(cut-end*up), top_=smoothstep(.45,.80,dot(nn_,up))*(1.-smoothstep(.17,.25,ring))*smoothstep(-.10,-.03,end);
          vec3 hc_=cut-end*up-vec3(.055,0.,-.03); float hole_=1.-smoothstep(.030,.060+.012*(wood.r-.5),length(hc_-dot(hc_,up)*up));
          float split_=mossNoise(p*vec3(70.,8.,70.)); vec3 old_=mix(vec3(.30,.29,.27),vec3(.52,.50,.45),split_)*mix(1.,.55,smoothstep(.55,.85,split_)*scale);
          float cush_=smoothstep(.46,.56,mossNoise(p*vec3(14.,5.,14.)+3.)+.22*mossNoise(p*vec3(52.,9.,52.))+.30*(1.-smoothstep(.05,.20,ring))-.20*hole_-.11);
          vec3 moss_=mix(vec3(.10,.16,.05),vec3(.25,.33,.09),mossNoise(p*41.+7.))*(.55+.9*min(dot(outgoingLight,vec3(.3,.6,.1)),.45));
          outgoingLight=mix(outgoingLight,old_*(.55+.9*min(dot(outgoingLight,vec3(.3,.6,.1)),.45)),hole_*top_*intimate*.9);
          outgoingLight=mix(outgoingLight,moss_,cush_*(1.-hole_)*top_*intimate*.85);
        }
      }
      {

        vec3 nl_=normalize(vSceneNormal); float north_=smoothstep(.0,.6,dot(nl_,vec3(-.866,0.,-.500)))*(1.-smoothstep(.55,.85,abs(nl_.y)))*smoothstep(1.7,2.3,vSceneWorld.y)*(1.-smoothstep(4.6,5.6,vSceneWorld.y));
        if(north_>0.) { float fp_=length(fwidth(p)), det_=1.-smoothstep(.004,.020,fp_), drift_=mossNoise(p*vec3(3.2,1.1,3.2)+57.), crust_=mossNoise(p*vec3(34.,22.,34.)+23.)+.18*(mossNoise(p*vec3(90.,60.,90.))-.5);
          float on_=north_*smoothstep(.35,.70,drift_), cov_=on_*mix(.20,smoothstep(.645,.675,crust_+.10*on_),det_)*(1.-eve);
          float lum_=dot(outgoingLight,vec3(.3,.6,.1)); outgoingLight=mix(outgoingLight,lum_*vec3(1.30,1.58,1.38)+vec3(.012,.016,.014),cov_*.72); } }
      if(beside>0.){ float grain=mix(.5,mossNoise(barkWay(p)*vec3(47.,5.5,47.)+19.),1.-smoothstep(.008,.022,length(fwidth(p)))); vec4 cushion=barkMoss(p,normalize(vSceneNormal),1.-smoothstep(-.35,.45,dot(normalize(vSceneNormal),vec3(.840,.242,.485))),1.-smoothstep(1.35,2.5,vSceneWorld.y),length(fwidth(p)),grain,deep);

        float under=dot(outgoingLight,vec3(.3,.6,.1));
        outgoingLight=mix(outgoingLight,cushion.rgb*(.62+2.3*min(under,.30)),cushion.a*beside*.96);
        #ifdef USE_COLOR_ALPHA

        float sod=vSceneWorld.y<2.2?1.-vColor.a:0.; outgoingLight*=mix(vec3(1.),vec3(.40,.36,.44),beside*smoothstep(.0,.55,sod)*(1.-.55*f));
        if(sod>.02){ vec4 turf_=barkSod(p,sod,grain,length(fwidth(p))); outgoingLight*=1.-.38*beside*turf_.a*(1.-smoothstep(.5,.6,turf_.a)); outgoingLight=mix(outgoingLight,turf_.rgb*(.55+2.2*min(dot(outgoingLight,vec3(.3,.6,.1)),.30)),smoothstep(.5,1.,turf_.a)*beside); }
        #endif
      }
      outgoingLight *= mix(1.,(.46+.80*f)*sceneShadowContrast(f),uSceneLive);

      vec3 look=normalize(vSceneWorld-cameraPosition), skin=normalize(vSceneNormal); if(dot(skin,look)>0.)skin=-skin;
      float graze=1.-min(1.,-dot(skin,look)), against=max(0.,dot(look,sceneKey));
      float rim=smoothstep(.58,1.,graze)*smoothstep(-.42,.12,dot(skin,sceneKey))*against*against*mix(.6,1.,sceneVisibility)*(1.-smoothstep(14.,38.,distance(cameraPosition,vSceneWorld)));
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:y?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":_?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${v?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${v?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${u?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${u?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${u&&a?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${l?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

      vec2 run_=vec2(along_,vSceneWorld.y+.3*dot(vSceneWorld.xz,vec2(.765,.644))); float pull_=hwNoise(run_*vec2(1.7,31.))*.65+hwNoise(run_*vec2(4.3,83.))*.35;
      outgoingLight*=mix(vec3(1.),mix(vec3(.42,.32,.25),vec3(.20,.145,.11),smoothstep(.44,.56,pull_)),1.-smoothstep(.007,.036,length(fwidth(run_)))); }`:""}
   ${i?`{ vec3 tn=normalize(vSceneNormal);
      vec2 toCentre=normalize(uHouseCentre.xz-vSceneWorld.xz);
      float under=(1.-smoothstep(-.5,-.05,tn.y));
      float inward=smoothstep(.35,.8,dot(normalize(tn.xz+vec2(1e-5)),toCentre))*(1.-smoothstep(.6,.9,abs(tn.y)));
      vec2 eave=vec2(dot(vec2(.644,-.765),vSceneWorld.xz),dot(vec2(.765,.644),vSceneWorld.xz));


      float runs=step(3.9,abs(eave.y+.644+3.5125)), soffitAt=runs==1.?eave.x:eave.y, sb=soffitAt/.118, sw=fwidth(sb), sheld=1.-smoothstep(.12,.40,sw);
      float boardTone=fract(sin(floor(sb)*12.9898+runs*78.233)*43758.5453), sj=abs(fract(sb)-.5);
      outgoingLight *= mix(1.,mix(.28,.56+.10*(boardTone-.5)*sheld,under),max(under,inward));
      outgoingLight *= 1.-under*sheld*.45*smoothstep(.455-sw,.49,sj);
      vec4 rake=texture2D(uGardenBrush,vec2(vSceneWorld.x+.54*vSceneWorld.z,vSceneWorld.y)*vec2(.39,2.3));
      vec2 board=vec2(eave.x+eave.y,vSceneWorld.y+.29*eave.y);
      float joint=abs(fract(board.x*.382+.21)-.5);
      float seam=1.-smoothstep(.001,.002+max(fwidth(board.x)*.5,.001),joint);
      vec3 grain=texture2D(uTimber,board*vec2(.36,1.4)).rgb;
      outgoingLight=timberFinish(outgoingLight,board,.59);
      outgoingLight=mix(outgoingLight,vec3(.18,.117,.069),.22+.18*rake.r);
      vec2 wornUV=vec2(board.x*.62,vSceneWorld.y*4.8);
      vec3 salt=texture2D(uGardenBrush,wornUV*.38).rgb;
      float knot=length(vec2((fract(board.x*.52)-.5)*7.,(fract(vSceneWorld.y*2.1+.3)-.5)*10.));
      float age=smoothstep(.37,.69,salt.r+.16*grain.g);
      outgoingLight*=.49+.69*grain.r-.24*grain.g-.41*seam;
      outgoingLight*=1.-.33*(1.-smoothstep(.08,.96,knot+.18*grain.r));
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.71,.81,.76),age);
      outgoingLight+=(1.-.9*under)*vec3(.061,.049,.036)*smoothstep(.65,.83,salt.b+grain.g*.5);


      float nearTrim=1.-smoothstep(.007,.036,length(fwidth(board)));
      float endSplit=1.-smoothstep(.0,.12,joint);
      float thread=fract(11.*vSceneWorld.y+.16*grain.g+.12*sin(eave.x*4.));
      float split=1.-smoothstep(.015,.096,abs(thread-.5));
      outgoingLight*=1.-nearTrim*(.49*split*endSplit+.19*salt.g);
      outgoingLight*=.76+.37*rake.g+.13*rake.r;
      outgoingLight+=(1.-.8*under)*vec3(.102,.078,.047)*rake.b;
      outgoingLight *= mix(vec3(.71,.57,.43),vec3(.94,.84,.74),smoothstep(.15,.85,tn.y));
      outgoingLight *= mix(vec3(1.),mix(vec3(.62,.51,.41),vec3(.34,.25,.19),smoothstep(.52,.70,salt.g+.25*(grain.r-.5))),nearTrim*(1.-under));
      outgoingLight *= mix(vec3(1.),vec3(.66,.56,.47),under*nearTrim); }`:""}
   ${r?`{

    float hewn=1.-smoothstep(.075,.20,length(fwidth(vRoofLocal.xz)));
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.99,.22,hewn)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    vec3 washed_=vec3(1.);
    ${Tt.has("house")?jt:""}

    ${Ut}
    if(uShLite>1.5) outgoingLight*=vec3(.80,.86,1.25);
    { vec3 along=normalize(cross(vec3(0.,1.,0.),vSlopeNormal)), up=cross(vSlopeNormal,along);
      if(uShLite<1.5)outgoingLight*=clay(vec2(u*sign(vSlopeNormal.z),v),vec2(dot(sceneKey,along),dot(sceneKey,up)),oldLight);


      vec3 tn=normalize(vSceneNormal); float turned=(1.-smoothstep(-.06,.22,dot(normalize(vSlopeNormal),sceneKey)))*uSceneLive
        *smoothstep(.01,.10,dot(normalize(cameraPosition-vSceneWorld),normalize(vSlopeNormal)));
      float crown=clamp(dot(tn,normalize(vSlopeNormal)),0.,1.), roll=dot(tn,along);
      float open=mix(smoothstep(.35,1.,crown)*(1.+.55*roll),.72,1.-hewn);
      outgoingLight*=mix(vec3(1.),vec3(1.42,1.20,1.10)+open*vec3(1.10,.92,1.02),turned);
      outgoingLight*=mix(vec3(1.),vec3(1.03,1.06,1.42),turned);
      outgoingLight*=mix(mix(vec3(.93,1.03,1.62),vec3(.90,.98,1.42),turned),vec3(1.),uCleanDay); }



    if(dot(cameraPosition-vSceneWorld,vSlopeNormal)<0. && vRoofLocal.y>5.1 && abs(vRoofLocal.x-1.466)<6.45)
      outgoingLight=vec3(.03,.016,.012);
   }`:""}
   ${w?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,B=h?"vec2 q = vGlassUv;":"#include <opaque_fragment>";n.fragmentShader=(d?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(i?Bt+" uniform vec3 uHouseCentre;":"")+(r?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+Ht+no+kt+zt+Ee:"")+(l&&!r?no:"")+`
`+_o+(u&&a?Et+ss:"")+(u&&a&&N?At:"")+(d?is:"")+(w?ts:"")+L+S+n.fragmentShader.replace(B,R+B)},e.customProgramCacheKey=()=>k()+"-scene-light-v713b-"+(r?"hw-":"")+(p?"stiff-":"")+(b?"skim-":"")+(_?"leafy-":"")+(v?"low-":"")+(c?"glints-":"")+(d?"sward-":"")+(l?"returns-":"")+[m,u,h,r,g,y,i,!!a,!!(u&&a&&N)].join("-"),e.needsUpdate=!0}function sr(e,o=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(o)||/^WEB_Illustrated(Bark|Leaf)/.test(o)||/^WEB_petal_/.test(o)}var ar=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,nr=_o.slice(_o.indexOf("vec3 sceneTurfTint("),_o.indexOf("float sceneFacing("));var fa="2cfa7caf",ms={value:null},So=null;function lr(e="./interior/",o=fa){return So||(So=(async()=>{let{MeshoptDecoder:t}=await mo(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shore's reader"),s=typeof WebAssembly=="object"&&t.supported?t:(await mo(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shore's reader")).MeshoptDecoder,m=await mo(()=>fetch(e+"shore.bin?v="+o).then(u=>{if(!u.ok)throw new Error("shore.bin "+u.status);return u.arrayBuffer()}),"the shore's things");return await s.ready,ms.value=dt(s,m),ms.value})().catch(t=>(console.warn("the shore's things stay as they were drawn:",t),null)),So)}var{abs:He,sin:ko,cos:hs,pow:vs,max:Ve}=Math;function ur(e){let o=0;for(let t=0;t<e.count;t++){if(He(e.getY(t))>.002)continue;let s=e.getX(t),m=e.getZ(t),u=qo.x[s<0?0:1],h=qo.z[m<0?0:1];He(s-u)>.17||He(m-h)>.13||(e.setX(t,u+(s<0?.082:-.082)),e.setZ(t,h+(m<0?.082:-.082)),o++)}return o&&(e.needsUpdate=!0),o}var ds={reach:.215,drop:.046},pa=(e,o)=>Ve(0,1+(e*.83+o*1.17)/ds.reach);function dr(e,o,t){let h=[],r=[];function g(l,_,v,A,N){let a=l*e*.5,d=_*t*.5,x=He(a),c=He(d),z=.082,k=Ve(0,x-e*.5+z),n=Ve(0,c-t*.5+z),w=1-z/Ve(z,Math.sqrt(k*k+n*n)),f=Math.exp(-10*(a-.034)*(a-.034)),L=vs(Ve(0,_),6),S=(W,E)=>Ve(0,1-He(a-W)/E),R=L*(.023*S(-.49,.094)+.02*S(-.254,.046)+.014*S(-.06,.03)+.027*S(.49,.061)+.016*S(.394,.052)+.011*S(.18,.028)),B=.0016*ko(17*a+7*d)+.0012*ko(4*a-22*d+.7),q=vs(He(l),6),$=A===0?.009*Math.exp(-(((a-.03)/.3)**2)-((d-.02)/.17)**2):0,F=o*.5-A+B-.007*f-.003*L-R*N-$-ds.drop*pa(a-e*.5,d-t*.5)*(A<.1?1:0),K=.001*hs(32*a+3*d)+.001*ko(12*a+7*d),C=a-l*(v+k*w)-l*q*(.006+.003*hs(14*d)+.001*ko(19*d+F*74)),M=d-_*(v+n*w)-L*(.006+.01*f+K+R*N*.69);return h.push(C,F,M),h.length/3-1}for(let l=0;l<=16;l++)for(let _=0;_<=40;_++){let v=g(2*_/40-1,2*l/16-1,.034,0,0);!_||!l||(_===1&&l===1||_===40&&l===16?r.push(v-41-1,v-1,v,v-41-1,v,v-41):r.push(v-41-1,v-1,v-41,v-41,v-1,v))}let y=[];for(let l=0;l<40;l++)y.push(l);for(let l=0;l<16;l++)y.push(l*41+40);for(let l=40;l>0;l--)y.push(656+l);for(let l=16;l>0;l--)y.push(l*41);let p=y;for(let[l,_,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,o,0]]){let A=y.map(N=>g(2*(N%41)/40-1,2*Math.floor(N/41)/16-1,l,_,v));for(let N=0;N<A.length;N++){let a=(N+1)%A.length;r.push(p[N],p[a],A[N],p[a],A[a],A[N])}p=A}let b=g(0,0,0,o,0);for(let l=0;l<p.length;l++)r.push(p[l],p[(l+1)%p.length],b);let i=new rt;return i.setAttribute("position",new nt(h,3)),i.setIndex(r),i.computeVertexNormals(),i}var us=e=>`vec3[${e.length}](${e.map(o=>`vec3(${o.map(t=>{let s=String(t);return/\./.test(s)?s:s+"."}).join(",")})`).join(",")})`,ma=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],ha=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function xr(e){let o=e.onBeforeCompile,t=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=s=>{o(s),s.vertexShader=`varying vec3 vStone;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),s.uniforms.uWoodTile=Me,s.uniforms.uCleanDay=xo,s.uniforms.uNoSun=ze,s.fragmentShader=Ee+`varying vec3 vStone; uniform float uCleanDay, uNoSun;

      float cutPlane(vec2 p,vec3 at[8],float px){
        float a=9.,b=9.; vec3 s=at[0],t=at[0];
        for(int i=0;i<8;i++){ vec2 e=p-at[i].xy; float d=dot(e,e)+.05*at[i].z; if(d<a){ b=a; t=s; a=d; s=at[i]; } else if(d<b){ b=d; t=at[i]; } }
        float in_=(b-a)/(2.*max(length(s.xy-t.xy),.05)); return mix(s.z,t.z,.5-.5*smoothstep(0.,max(.0016,1.3*px),in_));
      }

      vec2 chips(vec2 p){ vec2 c=floor(p),f=fract(p); float a=9.,b=9.,tone=.5; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)), h=fract(sin(vec2(dot(c+g,vec2(127.1,311.7)),dot(c+g,vec2(269.5,183.3))))*43758.5453); vec2 e=g+.12+.76*h-f; float d=abs(e.x)*.72+abs(e.y)*.72+.45*dot(e,e); if(d<a){ b=a; a=d; tone=fract(h.x*7.13+h.y*3.71); } else if(d<b) b=d; }
        return vec2(tone,b-a); }
      float drawn(float d,float px){ float w=max(.0012,.8*px); return smoothstep(-w,w,d); }
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 p=vStone-vec3(2.229,.075,1.014);
        float px=max(length(dFdx(vStone)),length(dFdy(vStone))), front=drawn(-p.y-.024-.006*sin(p.x*9.),px);

        vec2 on_=vec2(p.x+.12*p.z,1.25*p.z-.10*p.x), down_=vec2(p.x-.45*p.y,1.1*p.y+.30*p.x+.6), gx=mix(dFdx(on_),dFdx(down_),step(.5,front)), gy=mix(dFdy(on_),dFdy(down_),step(.5,front));
        vec4 t=textureGrad(uWoodTile,(front>.5?down_:on_)/1.35+.17,clamp(gx,-px,px)/1.35,clamp(gy,-px,px)/1.35);
        float fine_=1.-smoothstep(.0012,.0050,px), hair=(t.a-.5)*fine_, k=px/.040; vec3 f=t.rgb+.20*hair;
        vec2 torn=.050*(t.rg-.5)+.012*hair;
        float body=woodCoat(f.r,k,.52), deep=woodCoat(f.g,k,.34), dry=woodCoat(f.b,k,.22);
        const vec3 TREAD[8]=${us(ma)}, FRONT[8]=${us(ha)};
        float top_=cutPlane(p.xz+torn,TREAD,px), side_=cutPlane(p.xy+torn,FRONT,px);

        vec3 tread=mix(vec3(.425,.368,.318),vec3(.560,.484,.376),drawn(top_-.55,.0));
        vec2 h=(p.xz-vec2(.010,.085))/vec2(.560,.205); float bowl=1.-length(h)+.9*torn.x+.7*torn.y;
        float kept=smoothstep(.30,.62,t.g+.35*sin(4.*h.x+1.3)+.2), in_=mix(smoothstep(-.10,.34,bowl),drawn(bowl*.2,px),kept), rim=kept*in_*drawn(.030-bowl*.2,px), side_of=dot(normalize(h+1e-4),vec2(.42,.91));
        float near_=1.-smoothstep(.004,.012,px);
        tread=mix(tread,mix(vec3(.560,.486,.380),vec3(.640,.558,.432),body),in_*mix(.58,.74,near_));
        tread*=1.+near_*(.07*in_*smoothstep(.15,.65,bowl)-.06*rim);
        tread*=mix(vec3(1.),side_of>0.?vec3(.84,.83,.89):vec3(1.09,1.08,1.04),rim*smoothstep(.10,.55,abs(side_of)));
        tread*=mix(vec3(1.),vec3(.915,.915,.945),deep*(1.-.8*in_))*mix(vec3(1.),vec3(1.10,1.09,1.05),dry);

        vec3 riser=mix(mix(vec3(.178,.152,.188),vec3(.232,.198,.222),drawn(side_-.32,.0)),mix(vec3(.292,.248,.252),vec3(.362,.306,.286),drawn(side_-.76,.0)),drawn(side_-.52,.0));
        riser*=mix(vec3(1.),vec3(.86,.86,.93),deep)*mix(vec3(1.),vec3(1.12,1.10,1.06),dry);
        riser=mix(riser,vec3(dot(riser,vec3(.30,.55,.15)))*vec3(1.03,1.00,.98),.72);
        vec3 stone=mix(tread,riser,front);

        { vec2 q_=(front>.5?vec2(p.x+.4*p.y,1.35*p.y):vec2(p.x+.25*p.z,1.45*p.z-.2*p.x))+.35*torn; vec2 big=chips(q_*vec2(9.5,12.)+3.), small=chips(q_*vec2(23.,31.)+11.);
          float hold=1.-smoothstep(.004,.016,px), keep=mix(mix(.34,.10,in_),.40,front), w1=px*13., w2=px*32.;
          vec3 k1=big.x<.24?vec3(.80,.82,.93):big.x<.44?vec3(.90,.83,.76):big.x>.84?vec3(1.15,1.13,1.08):vec3(1.), k2=small.x<.20?vec3(.86,.87,.95):small.x>.86?vec3(1.13,1.12,1.07):small.x>.74?vec3(.95,.89,.83):vec3(1.);
          stone*=mix(vec3(1.),k1,hold*keep*smoothstep(-.01,.03+w1,big.y))*mix(vec3(1.),k2,(1.-smoothstep(.0025,.008,px))*keep*smoothstep(-.02,.05+w2,small.y)); }

        float lip=min(max(p.z-.262-.5*torn.y,abs(p.x)-.655),.022-.018*t.g+p.y)+.008*(t.b-.4); stone=mix(stone,vec3(.690,.606,.474)*(.92+.12*body),drawn(lip,px)*(.30+.60*drawn(f.r-.46,.02))*step(-.20,p.z));
        float gone=dot(p.xz-vec2(.7,.31),vec2(.83,1.17))+.215+.35*torn.x; float knock=drawn(gone*.7,px)*drawn(.072+p.y+.5*torn.y,px);
        stone=mix(stone,mix(vec3(.470,.392,.330),vec3(.610,.520,.420),drawn(gone-.095+.8*torn.y,px)),knock); stone*=1.-.34*drawn(.0045-abs(gone*.7),px)*drawn(.072+p.y,px)*fine_;

        { vec2 dq_=vec2(p.x,p.y)*vec2(130.,130.), dc_=floor(dq_); float dh_=fract(sin(dot(dc_,vec2(127.1,311.7)))*43758.5453), dr_=length(fract(dq_)-.3-.4*fract(vec2(dh_*13.7,dh_*7.1)));
          float sp_=step(.86-.10*t.b,dh_)*(1.-smoothstep(.16,.16+px*130.,dr_*(1.2-.5*fract(dh_*31.))))*smoothstep(.30,.60,abs(p.x))*smoothstep(-.03,-.10,p.y)*front*(1.-smoothstep(.004,.012,px));
          stone=mix(stone,vec3(.80,.78,.72),sp_*.55); }

        float line=p.x+.481*p.z+.321+.009*sin(p.z*29.)+.30*torn.x, wide=.0016+.0022*t.b;
        stone*=1.-.55*smoothstep(.009,.183,p.z)*(1.-smoothstep(wide,wide+max(.0014,px),abs(line)))*min(1.,wide/px);

        float wet=-p.y-.098+.60*torn.x+.018*sin(p.x*7.+1.); stone=mix(stone,stone*vec3(.58,.59,.64),smoothstep(-.010,.014,wet)*front);
        stone*=1.-.40*front*(1.-smoothstep(.0,.030,p.y+.132+.006*sin(p.x*13.)));
        float moss=max(-p.y-.119+.012*sin(p.x*11.)+.10*(t.b-.42)+.05*(t.g-.5),mix(.012,.024,near_)-abs(p.z+mix(.292,.284,near_)+.4*torn.x)-mix(.030,.040,near_)*(1.-smoothstep(mix(.25,.30,near_),mix(.62,.60,near_),abs(p.x+.05)))+mix(.030,.036,near_)*(t.g-.35));
        stone=mix(stone,mix(vec3(.060,.082,.040),vec3(.118,.140,.058),smoothstep(.45,.85,t.a+.5*t.b-.25)),smoothstep(-.004,.010,moss)*(.55+.40*smoothstep(.35,.65,t.g))*.85);
        stone*=1.-.42*(1.-smoothstep(-.300,-.215,p.z));
        stone*=1.+.13*hair;

        { vec2 lq=p.xz-vec2(.205,.045); float ca=.83,sa=.56; vec2 l=vec2(ca*lq.x+sa*lq.y,-sa*lq.x+ca*lq.y); float t=(l.x+.046)/.092, half_=.024*pow(max(0.,sin(3.14159*clamp(t,0.,1.))),.85)*(1.+.25*sin(t*9.)), side=l.y-.004*sin(t*3.14159);
          float leaf=(1.-front)*step(0.,t)*step(t,1.)*(1.-smoothstep(half_-max(.0008,px),half_,abs(side))), shade=(1.-front)*step(0.,t+.08)*step(t,1.06)*(1.-smoothstep(half_*1.15,half_*1.15+.006,abs(side+.005)));
          float stalk=(1.-front)*step(-.20,t)*step(t,0.)*(1.-smoothstep(.0011,.0011+max(.0008,px),abs(l.y+.006*t*t*30.)));
          stone*=1.-.28*shade*(1.-leaf);
          leaf=max(leaf,stalk);
          vec3 lc=mix(vec3(.58,.30,.12),vec3(.74,.48,.20),smoothstep(-.6,.9,side/max(half_,1e-4)+.4*t))*(1.-.30*(1.-smoothstep(.0007,.0016+px,abs(side)))*step(.04,t));
          stone=mix(stone,lc*mix(vec3(1.),vec3(.30,.31,.37),uNoSun),leaf*(1.-smoothstep(.006,.014,px))); }

        stone*=mix(vec3(1.),mix(vec3(1.10,1.055,1.06),vec3(.97,.98,1.09),front),uCleanDay);

        stone*=mix(vec3(1.),vec3(.30,.31,.37),uNoSun);
        stone*=mix(vec3(1.),mix(vec3(.86,.82,.76),vec3(.80,.76,.72),front),smoothstep(.004,.016,px));
        diffuseColor.rgb=stone;
      `)},e.customProgramCacheKey=()=>t()+"-limestone"}var gr=`
vec3 stepOak(vec3 p,vec3 c) {
  float x=p.x-1.466, a=abs(x);
  bool high=p.y>.138||p.z> -8.101&&a<.765;
  float top=high?.25:.135;
  float y=top-p.y;
  float pitch=high?.18:.19666;
  float depth=-p.z-(high?7.67:8.1);
  float board=clamp(floor(depth/pitch),high?0.:-3.,2.);
  float across=depth-pitch*(board+.5);
  float gap=pitch*.5-abs(across);
  float end=(high?.757:.918)-a;
  float i=board+(high?4.:3.);


  float rim=smoothstep(.002,.011,y);
  vec2 paper=vec2(x,across+sign(across)*y*rim)+i*vec2(.305,.219);
  float endFace=smoothstep(-.005,.005,.006-end);
  float apron=smoothstep(.048,.057,y);
  vec2 section=vec2(p.z,y)+.12*i;
  paper=mix(paper,vec2(x,y-.25),apron);
  paper=mix(paper,section,endFace);

  float px=length(fwidth(p)), k=px/.034;
  vec4 t=textureLod(uWoodTile,paper*vec2(.12,.95)+i*vec2(.371,.617),log2(max(1.,px*.6*float(textureSize(uWoodTile,0).x))));
  float deep=woodCoat(t.g-.02,k,.32), pale=woodCoat(t.b+.10*(t.a-.5),k,.22);
  vec3 oak=mix(vec3(.200,.124,.070),vec3(.268,.172,.098),.5+.5*sin(7.7*i));
  oak*=mix(vec3(1.),vec3(.60,.54,.52),deep); oak=mix(oak,oak*vec3(1.42,1.38,1.32),pale*(1.-deep));

  float worn=.60-1.0*a+.22*(t.r-.5)-.9*abs(across+.012)/pitch, hollow=woodCoat(.5+2.2*(worn-.10),1.4*k,.4)*(1.-rim), deepest=woodCoat(.5+2.2*(worn-.42),2.*k,.1);
  oak=mix(oak,vec3(.420,.300,.180)*mix(vec3(1.),vec3(.80,.74,.70),deep)*(1.-.16*deepest),.80*hollow);
  float seam=(1.-smoothstep(.001,.009,gap))*(1.-rim);
  float bright=(1.-smoothstep(.0,.005,abs(gap-.012)))*(1.-rim);
  float front=1.-smoothstep(.008,.021,pitch*.5-across);
  oak*=1.-.64*seam-.29*rim;
  oak+=vec3(.098,.077,.04)*(bright+.53*front)*(.42+.40*t.r);

  float nose=(1.-smoothstep(.0,.016,pitch*.5-across))*smoothstep(.0015,.005,y)*(1.-smoothstep(.011,.019,y))*(1.-apron);
  oak=mix(oak,oak*vec3(2.10,1.92,1.66)+vec3(.075,.052,.028),.90*nose*(.75+.25*t.r));
  if(endFace>.01){
    vec2 q=vec2(across+.096*cos(i),y+.112+.042*sin(i));
    float rings=sin(431.*length(q)+3.*t.r);
    vec3 cut=vec3(.26,.168,.092)*(.86+.23*rings);
    oak=mix(oak,cut*(.84-.31*rim),endFace);
  }
  float boundary=1.-smoothstep(.001,.008,gap);
  oak*=1.-.54*boundary*(1.-apron);
  float pins=length(vec2(end-.064,across-.021*cos(12.*i)));
  float polishPin=(1.-smoothstep(.004,.008,pins))*(1.-rim);
  float seat=1.-smoothstep(.007,.018,pins);
  vec3 tack=vec3(.108,.068,.027)+vec3(.49,.322,.15)*smoothstep(-.004,.004,across-.021*cos(12.*i));
  oak=mix(oak*(1.-.69*seat),tack,polishPin);

  float crown=mix(.22,.86,smoothstep(-px,px,y-.074-.012*(t.r-.5)));
  vec3 skirt=mix(vec3(.205,.130,.078),vec3(.140,.090,.058),deep);
  oak=mix(oak,skirt*crown,apron);
  float dry=smoothstep(-.050,.060,p.y+.030*(t.r-.5));
  float stop=high?abs(p.z+7.805):length(max(vec2(a-.733,-p.z-8.202),vec2(0.)));

  vec2 boot=max(abs(vec2(p.x-.665,p.z+8.385))-vec2(.070,.105),vec2(0.));
  if(!high)oak*=1.-.62*(1.-smoothstep(.004,.075,length(boot)))*(1.-apron);

  oak=mix(oak*vec3(.52,.50,.44),oak,dry);
  float splash=(1.-smoothstep(-.035,.030,p.y+.035*(t.r-.5)+.02*sin(p.x*41.+p.z*23.)))*(.55+.45*t.a);
  oak=mix(oak,vec3(.150,.120,.082)*(.8+.4*t.g),.70*splash);
  return oak*(.55+.45*smoothstep(.0,.126,stop));
}`;var va={z:.958,top:4.55},ua={z:.99,top:4.538};function br({v:e,tri:o,grain:t}){let s=oo[0],m=(s.x[0]+s.x[1])/2,u=9794382,h=7096885,r=(i,l,_,v,A)=>{o(i,l,_,A),o(i,_,v,A)};function g(i,l,_,v,A,N,a,d,x,c,z=!1){let k=f=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([L,S])=>{let R=L*A/2,B=S*N/2,q=i(l+R,_+B,v+f);return q.uv=z?[B+_,R+l+f,.8]:[R+l,B+_+f,.8],q}),n=k(0),w=k(a);t(f=>f.uv),r(...w,d),r(...n.slice().reverse(),x);for(let f=0;f<4;f++){let L=(f+1)%4;r(n[f],n[L],w[L],w[f],f===2?c:x)}t(null)}function y(i,l){let _=-6.91+.558*l,v=4.218,A=.683*l,N=(n,w=0)=>{let f=.043-w;return[i(_-f,v+w,n),i(_+f,v+w,n),i(_+f,v+.144,n),i(_-f,v+.144,n)]},a=N(.01),d=N(.244),x=N(.25,.005);for(let n of[0,1,3]){let w=(n+1)%4;t(f=>[f.z+A,(n?f.y:f.x)+.59*A,.8]),r(a[n],a[w],d[w],d[n],h),r(d[n],d[w],x[w],x[n],u)}let c=.33*Math.sin(l*2.64);t(n=>{let w=n.x-m-_,f=w/.038+c;return[A+1.6*w,.37*A+.87*(n.y-v)-.016*f*f,.9]});let z=x[0],k=x[3];for(let n=1;n<=4;n++){let w=x[0].clone().lerp(x[1],n/4),f=x[3].clone().lerp(x[2],n/4);r(z,w,f,k,u),z=w,k=f}t(null)}function p(){let i=(l,_,v)=>e(m+l,_,s.hinge[1]+v);for(let l=0;l<23;l++)y(i,l);b(e,va)}function b(i,{z:l,top:_}){let v=-5.355,A=0;for(;v<8.285;){let N=Math.min(.36+.13*(.5+.5*Math.sin(A*2.39)),8.285-v),a=_+.006*Math.sin(A*1.73),d=.004*Math.sin(A*3.1+.6);g(i,v+N/2,(a+_-.08)/2,l-.03+d,N+.001,a-_+.08,.03,[10324588,10982517,9732452][A%3],8219731,11574396),v+=N,A++}g(i,1.465,_-.041,l-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:p,rear:()=>b((i,l,_)=>e(2.93-i,l,-7.025-_),ua)}}function _r(e){for(let o=0;o<e.count;o++){let t=e.getZ(o),s=e.getY(o),m=Math.min(5.36-.8167*t,11.108+.8167*t)-.085;s>m&&s>4.3&&e.setY(o,m)}}var _e={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Xe={v:.508,height:.056,run:.42};function Sr(e){let{position:o,uv:t}=e.attributes,s=e.index,m=new Set,u=new Set;for(let r=0;r<s.count;r+=3){let g=[s.getX(r),s.getX(r+1),s.getX(r+2)],y=g.every(p=>(o.getX(p)<-4.95||o.getX(p)>7.87)&&o.getY(p)>4.3&&t.getY(p)>.74&&t.getY(p)<.775);g.forEach(p=>(y?m:u).add(p))}let h=0;for(let r of m)if(!u.has(r)){let g=o.getX(r),y=o.getY(r),p=o.getZ(r),b=y+.8167*Math.abs(p+3.5125)-8.057,i=Math.min(1,Math.max(0,g<0?-4.98-g:g-7.91)/.4);t.setXY(r,p*Xe.run,Xe.v+Xe.height*Math.min(1,Math.max(0,i>.9?.5+b*3.2:i*.5))),h++}return{count:h,shared:m.size-h}}function kr(e){let{position:o,uv:t}=e.attributes,s=e.index,m=i=>{let l=o.getX(i),_=o.getY(i),v=o.getZ(i);return(l<_e.x[0]||l>_e.x[1])&&_>_e.y[0]&&_<_e.y[1]&&v>_e.z[0]&&v<_e.z[1]},u=i=>o.getX(i)>7.89&&o.getY(i)>.004&&o.getY(i)<.09&&o.getZ(i)>-5.85&&o.getZ(i)<-4.57,h=i=>o.getX(i)>7.88&&o.getX(i)<7.915&&o.getZ(i)>.705&&o.getZ(i)<.74&&o.getY(i)>3.9&&o.getY(i)<4.74,r=new Set,g=new Set,y=0,p=0;for(let i=0;i<s.count;i+=3){let l=[s.getX(i),s.getX(i+1),s.getX(i+2)];if(l.every(u)){for(let v=1;v<3;v++)s.setX(i+v,l[0]);y++}if(l.every(h)){for(let v=1;v<3;v++)s.setX(i+v,l[0]);p++}let _=l.every(m)?r:g;l.forEach(v=>_.add(v))}let b=0;for(let i of r)if(!g.has(i)){let l=o.getX(i),_=o.getY(i),v=o.getZ(i);t.setXY(i,(l+v)*Xe.run,Xe.v+Xe.height*(_-_e.y[0])/(_e.y[1]-_e.y[0])),b++}return{count:b,shared:r.size-b,planks:y,ribbons:p}}var da=new URLSearchParams(location.search).has("embed")&&window.parent!==window,xs=[],Lr=e=>{xs.push(e)},gs=!1,Nr=()=>{gs=!0},xa=e=>{for(let o of xs)o(e);da&&!gs&&window.parent.postMessage({isola:"v1",...e},location.origin)},ga={opening:!1};function Ar(e,o,t){return new Promise(s=>{let m=null,u=!1,h=()=>{clearTimeout(r),removeEventListener("message",g),s(m)},r=setTimeout(()=>{u||h()},2500);function g(y){y.origin!==location.origin||!y.data||(y.data.isola==="ack"?(u=!0,ga.opening=!!y.data.opening):y.data.isola==="go"&&(y.data.world instanceof Blob&&(m=y.data.world),h()))}addEventListener("message",g),xa({type:"hello",glb:e,build:o,bytes:t})})}var ws="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!Ee.includes(ws))throw new Error("shore-wood: the read in wood-brush.js has changed");var ys=Ee.replace(ws,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:we,cos:Re,PI:qe,abs:pe,min:se,max:X,hypot:io,floor:Go,sign:wa}=Math,G=(e,o,t)=>new ne(e,o,t),bs={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},ya=1,ba=2,_s=3,_a=4,Ss=5,Sa=6,ks=7,zs=8,Ls=9,Po=10,ka=11,za=12,La=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Na={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Ye=e=>e<=0?0:e>=12?13:e+.5,Aa=[-1,...Array.from({length:11},(e,o)=>(o-5)*.19),1],Ns=(e,o,t,s,m)=>o+.5*m*(t-e+m*(2*e-5*o+4*t-s+m*(3*(o-t)+s-e))),lo=(e,o)=>{if(e<0){let s=lo(0,o),m=lo(1,o);return s.map((u,h)=>2*u-m[h])}if(e>12){let s=lo(12,o),m=lo(11,o);return s.map((u,h)=>2*u-m[h])}if(e===0||e===12){let s=Na[e?1:-1][o];return[s[0],.0175,s[1]]}let t=La[pe(e-6)][o];return[Aa[e],t[0],t[1]]},Ra=Array.from({length:7},(e,o)=>Array.from({length:15},(t,s)=>lo(s-1,o))),ve=(e,o)=>{let t=se(12.99999,X(0,o*13)),s=se(11,X(0,t<1.5?0:Go(t-.5))),m=Ye(s),u=Ye(s+1),h=u-m,r=(t-m)/h,g=Ra[e],y=(p,b)=>{let i=p?Ye(p)-Ye(p-1):1.5,l=p<12?Ye(p+1)-Ye(p):1.5,_=(g[p+1][b]-g[p][b])/i,v=(g[p+2][b]-g[p+1][b])/l;return(_*l+v*i)/(i+l)};return[0,1,2].map(p=>{let b=g[s+1][p],i=g[s+2][p],l=y(s,p)*h,_=y(s+1,p)*h,v=r*r,A=v*r;return(2*A-3*v+1)*b+(A-2*v+r)*l+(3*v-2*A)*i+(A-v)*_})},Ba=(e,o)=>e<0?ve(0,o).map((t,s)=>2*t-ve(1,o)[s]):e>6?ve(6,o).map((t,s)=>2*t-ve(5,o)[s]):ve(e,o),ke=(e,o)=>{let t=se(5,Go(o)),s=o-t,m=[-1,0,1,2].map(u=>Ba(t+u,e));return[0,1,2].map(u=>Ns(m[0][u],m[1][u],m[2][u],m[3][u],s))},fo=(e,o)=>{let s=ke(X(0,e-.004),o),m=ke(se(1,e+.004),o),u=ke(e,X(0,o-.05)),h=ke(e,se(6,o+.05)),r=G(m[0]-s[0],m[2]-s[2],m[1]-s[1]);return G(h[0]-u[0],h[2]-u[2],h[1]-u[1]).cross(r).normalize().multiplyScalar(-1)},zo=e=>{let o=0,t=1;for(let s=0;s<24;s++){let m=(o+t)/2;ve(4,m)[0]<e?o=m:t=m}return(o+t)/2},ye=.027,Ce=(e,o,t=ye)=>{let s=ke(e,o),m=fo(e,o);return G(s[0]-m.x*t,s[2]-m.y*t,X(.004,s[1]-m.z*t))},co=e=>{let o=0,t=1;for(let s=0;s<24;s++){let m=(o+t)/2;ve(6,m)[0]<e?o=m:t=m}return ve(6,(o+t)/2)},Oa=-.0605,ae={x:.48,w:.05,y:.058,t:.0175},As=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],Rs=ae.y+ae.t+.018;function Hr(e=!1){let{put:o,index:t,mesh:s}=Ot(G(1,1,1),e,900),[m,u]=bs.c,[h,r]=bs.axis,g=(a,d)=>d?G(a.x*h-a.z*r,a.y,a.x*r+a.z*h):G(m+a.x*h-a.z*r,.02+a.y,u+a.x*r+a.z*h),y=(a,d,x,c,z)=>z?t.push(a,x,d,a,c,x):t.push(a,d,x,a,x,c),p=(a,d)=>a*20+d,b=(a,d,x=0)=>{let c=X(0,se(1,(co(X(-1.2,se(1.2,a)))[2]-d)/.2)),z=d<ae.y-.01?.3*X(0,1-X(0,pe(pe(a)-ae.x)-ae.w)/.07):0,k=.26*X(0,se(1,(pe(a)-.8)/.25));return X(.25,1-.38*c-z-k*(.4+.6*c))},i=e?26:46,l=.0062;for(let a of[1,-1])for(let d=0;d<6;d++)for(let x of[0,1]){let c=e?[0,.5,1]:[0,.33,.67,1],z=[],k=x?[...c.map(n=>[n,-ye-l*.8*(1-n),0]),[1,-ye-l*.8,1]]:[[0,-.001,1],[0,l-.0014,1],...c.map(n=>[n+(n?0:.02),l*(1-n),0])];for(let[n,w,f]of k){let L=[];for(let S=0;S<=i;S++){let R=S/i,B=R,q=se(6,d+n),$=ke(B,q),F=fo(B,q),K=se(1,se(B,1-B)*14),C=x?w:w*K,M=G($[0]+F.x*C,$[2]+F.y*C,X(x?.003:0,$[1]+F.z*C)),W=G(0,1,0).addScaledVector(F,-F.y).normalize(),E=x?f?W.clone():F.clone().multiplyScalar(-1):f?W.clone().multiplyScalar(-1).addScaledVector(F,.35):F.clone();E.normalize(),M.z*=a,E.z*=a;let H=$[0],U=(n-.5)*2,T=io(...ve(d+1,B).map((O,V)=>O-ve(d,B)[V]))/2;L.push(o(g(M),g(E,1),[H,U*T,f?1:0,p(x?ba:ya,d+(a<0?6:0))],[T,1,1.2,x?b(H,$[2])*(f?.62:1):f?.5:1]))}z.push(L)}for(let n=0;n+1<z.length;n++){if(!x&&n===1)continue;let w=x&&n===z.length-2?a>0:a>0!=!!x;for(let f=0;f<i;f++)y(z[n][f],z[n+1][f],z[n+1][f+1],z[n][f+1],w)}}function _(a,d,x,c,z,{r:k=.004,caps:n=[1,1],shade:w=()=>1,h:f=null}={}){let L=e?1:2,S=4*(L+1),R=[],B=[];for(let M=0;M<=d;M++)B.push(x(M/d));let q=0,$=B.map(([M,W],E)=>{let H=B[X(0,E-1)][0],U=B[se(d,E+1)][0],T=U.clone().sub(H).normalize(),O=W.clone().addScaledVector(T,-W.dot(T)).normalize();return[M,T,O,T.clone().cross(O)]}),F=B.reduce((M,W,E)=>M+(E?W[0].distanceTo(B[E-1][0]):0),0),K=(M,W)=>{let[E,H,U,T]=$[M],[O,V]=f?f(M/d):[c,z],P=[],j=se(k,O*.8,V*.8),I=W?j*.45:0;for(let Z=0;Z<4;Z++)for(let oe=0;oe<=L;oe++){let D=(Z+oe/L)*qe/2,ee=[1,-1,-1,1][Z],ue=[1,1,-1,-1][Z],ie=Re(D),te=we(D),me=ee*(O-j-I)+ie*j,ce=ue*(V-j-I)+te*j,de=E.clone().addScaledVector(U,me).addScaledVector(T,ce),fe=U.clone().multiplyScalar(ie).addScaledVector(T,te).addScaledVector(H,W*.8).normalize();P.push(o(g(de),g(fe,1),[q-F/2,me,ce,a],[O,V,F/2,w(de,fe)]))}return P},C=se(.0035,F/d*.3);for(let M=0;M<=d;M++)if(M&&(q+=B[M][0].distanceTo(B[M-1][0])),M===0&&n[0])R.push(K(0,-1)),$[0][0]=$[0][0].clone().addScaledVector($[0][1],C),R.push(K(0,0));else if(M===d&&n[1]){let W=$[d][0].clone();$[d][0]=W.clone().addScaledVector($[d][1],-C),R.push(K(d,0)),$[d][0]=W,R.push(K(d,1))}else R.push(K(M,0));for(let M=0;M+1<R.length;M++)for(let W=0;W<S;W++)y(R[M][W],R[M][(W+1)%S],R[M+1][(W+1)%S],R[M+1][W]);for(let M of[0,1])if(n[M]){let W=R[M?R.length-1:0],[E,H]=$[M?d:0],U=H.clone().multiplyScalar(M?1:-1),T=o(g(E),g(U,1),[(M?1:-1)*F/2,0,0,a],[c,z,F/2,w(E,U)]);for(let O=0;O<S;O++)M?t.push(T,W[O],W[(O+1)%S]):t.push(T,W[(O+1)%S],W[O])}}let v=G(0,0,1),A=G(0,1,0);{let a=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],d=a.length-1,x=k=>{let n=se(d-1e-6,k*d),w=Go(n),f=n-w,L=R=>a[X(0,se(d,R))];return[0,1].map(R=>Ns(L(w-1)[R],L(w)[R],L(w+1)[R],L(w+2)[R],f))},c=k=>.026+.012*X(0,se(1,(pe(k)-.8)/.3)),z=k=>{let n=x(X(0,k-.01)),w=x(se(1,k+.01)),f=io(w[0]-n[0],w[1]-n[1]);return[-(w[1]-n[1])/f,(w[0]-n[0])/f]};_(p(ks,0),e?40:70,k=>{let n=x(k),w=z(k),f=c(n[0]);return[G(n[0]+w[0]*f,n[1]+w[1]*f,0),v]},.0175,.03,{r:.006,h:k=>[.0175+.002*X(0,pe(k-.5)*2-.93)/.07,c(x(k)[0])]});for(let k of[1,-1])_(p(ks,k>0?1:2),9,n=>{let w=k>0?1:0,f=n*5.9+.05,L=ke(w,f);return[G(L[0]-k*(.04-.006*n),L[2]+.012*(1-n),0),v]},.023,.016,{r:.004,shade:n=>b(n.x,n.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((a,d)=>{let x=zo(a);_(p(_s,d),e?18:30,c=>{let z=c*2-1,k=pe(z)*5.88,n=Ce(x,k,ye+.0085);if(k<.9){let w=Ce(x,.9,ye+.0085);n.y=X(n.y,w.y)}return n.z*=wa(z)||1,pe(z)<.02&&(n.z=0),[n,G(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:c=>b(c.x,c.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([a,d],x)=>{let c=z=>-.0585+.078*z*z+.002*we(x*2.1);_(p(_a,x),e?6:12,z=>{let k=(z*2-1)*d;return[G(k+.008*we(x*3),c(k),a*(1-.1*(k/d)**2)),v]},.048,.0065,{r:.0035,shade:(z,k)=>b(z.x,z.y+.03)*(k.y<-.3?.5:1)*(1-.22*X(0,(pe(z.z)-.2)/.06))})});{let a=Oa,d=e?8:9,x=1,c=[],z=w=>{let f=zo(w);if(Ce(f,0,ye).y>=a)return 0;let L=0,S=3;for(let R=0;R<22;R++){let B=(L+S)/2;Ce(f,B,ye).y<a?L=B:S=B}return X(0,Ce(f,L,ye).z-.002)},k=0,n=0;for(let w=0;w<1.2&&z(w)>.004;w+=.01)n=w;for(let w=0;w>-1.2&&z(w)>.004;w-=.01)k=w;for(let w=0;w<=d;w++){let f=k+(n-k)*w/d,L=z(f),S=[];for(let R=0;R<=x;R++){let B=(R/x*2-1)*L;S.push(o(g(G(f,a,B)),g(G(0,1,0),1),[f,B,0,p(za,0)],[X(L,.001),1,1,1]))}c.push(S)}for(let w=0;w<d;w++)for(let f=0;f<x;f++)y(c[w][f],c[w][f+1],c[w+1][f+1],c[w+1][f],!1)}{let a=e?7:10,d=.038,x=2.55,c=G(Re(x),0,we(x)),z=G(0,1,0),k=G(-we(x),0,Re(x)),n=G(-.22,-.0465+.078*.22*.22+d,-.012),w=p(Po,5),f=(S,R,B)=>{let q=R/a*qe*2,$=z.clone().multiplyScalar(Re(q)).addScaledVector(k,we(q));return[n.clone().addScaledVector(c,S).addScaledVector($,B),$,q]},L=S=>.06+.042*(1-Re(S/a*qe*2))/2;for(let S of[0,1]){let R=d-.0016*S,B=[],q=[],$=S?-1:1;for(let C=0;C<a;C++){let[M,W]=f(-.045,C,R),[E]=f(-.045+L(C),C,R),H=W.clone().multiplyScalar($);B.push(o(g(M),g(H,1),[-.045,C/a,S,w],[1,1,1,1])),q.push(o(g(E),g(H,1),[-.045+L(C),C/a,S,w],[1,1,1,1]))}let F=o(g(n.clone().addScaledVector(c,-.045)),g(c.clone().multiplyScalar(S?1:-1),1),[-.045,0,S,w],[1,1,1,1]),K=[];for(let C=0;C<a;C++){let[M]=f(-.045,C,R);K.push(o(g(M),g(c.clone().multiplyScalar(S?1:-1),1),[-.045,C/a,S,w],[1,1,1,1]))}for(let C=0;C<a;C++){let M=(C+1)%a;y(B[C],B[M],q[M],q[C],!!S),t.push(...S?[F,K[C],K[M]]:[F,K[M],K[C]])}}}for(let a of[1,-1])_(p(_s,a>0?10:11),e?10:18,d=>{let x=(d*2-1)*.74,c=zo(x),z=3,k=6;for(let w=0;w<18;w++){let f=(z+k)/2;ke(c,f)[2]<.029?z=f:k=f}let n=Ce(c,z,ye+.021);return n.y=.029,n.z*=a,[n,A]},.0125,.0065,{r:.003,shade:d=>b(d.x,d.y)});for(let a of[1,-1]){let d=zo(a*ae.x),x=4,c=6;for(let k=0;k<18;k++){let n=(x+c)/2;ke(d,n)[2]<ae.y?x=n:c=n}let z=Ce(d,x,ye+.004).z;_(p(zs,a>0?1:0),12,k=>[G(a*ae.x,ae.y+.003*Re((k-.5)*qe),(k*2-1)*z),G(1,0,0)],ae.w,ae.t,{r:.006,shade:(k,n)=>(n.y<-.3?.42:1)*(1-.34*X(0,(pe(k.z)-.28)/.13))});for(let k of[1,-1]){let n=co(a*ae.x);_(p(zs,2+(a>0?2:0)+(k>0?1:0)),6,w=>{let f=w*qe/2,L=n[2]-ae.y-.012;return[G(a*ae.x,ae.y+ae.t+.004+L*(1-Re(f))*.92,k*(z-.004-.07*(1-we(f))+.01*w)),G(1,0,0)]},.0095,.009,{r:.003,h:w=>[.0095,.007+.009*we(w*qe)],shade:()=>.86})}}for(let a of[1,-1]){let d=(x,c,z)=>{let k=x,n=ve(6,k),w=fo(k,5.9),f=io(w.x,w.z)||1,L=G(w.x/f,0,w.z/f);return G(n[0]+L.x*c,n[2]+z,X(.012,n[1]+L.z*c)*a)};_(p(Ss,a>0?0:1),e?30:54,x=>{let c=fo(x,5.9),z=io(c.x,c.z)||1;return[d(x,-.0145,.0275),G(c.x/z,.12,a*c.z/z)]},.0295,.0265,{r:.007,shade:(x,c)=>{let z=c.z*a<-.3;return c.y<-.4?.5:z?.74:1}}),_(p(Sa,a>0?0:1),e?30:54,x=>{let c=fo(x,5.8),z=io(c.x,c.z)||1;return[d(x,.0065,-.0165),G(0,1,0).addScaledVector(G(c.x/z,0,a*c.z/z),-.12)]},.0125,.0085,{r:.006,shade:(x,c)=>c.y<-.4?.72:1})}for(let[a,d,x]of[[1,.945,1.225],[-1,.93,1.262]]){let c=e?5:9,z=e?4:8,k=f=>X(.003,co(a*f)[1]-.03),n=(f,L)=>co(a*f)[2]+.03+.008*(1-L*L),w=[];for(let f=0;f<=c;f++){let L=d+(x-d)*f/c,S=[];for(let R=0;R<=z;R++){let B=R/z*2-1,q=f===0?.035*(1-B*B):.035*(1-B*B)*(1-f/c)**2;S.push(o(g(G(a*(L+q),n(L,B),B*k(L))),g(G(0,1,.06*B).normalize(),1),[a*(L+q),B*k(L),0,p(Ls,a>0?0:1)],[k(L),1,1.3,1-.3*X(0,pe(B)-.72)/.28]))}w.push(S)}for(let f=0;f<c;f++)for(let L=0;L<z;L++)y(w[f][L],w[f][L+1],w[f+1][L+1],w[f+1][L],a<0);_(p(Ls,a>0?2:3),e?6:12,f=>{let L=f*2-1;return[G(a*(d+.035*(1-L*L)),n(d,L)-.01,L*(k(d)+.006)),A]},.0125,.007,{r:.004,shade:(f,L)=>L.y<-.3?.5:.95})}for(let a of[1,-1]){let x=co(.15),c=x[2]+.054,z=a*(x[1]-.016);_(p(Ss,a>0?2:3),4,n=>[G(.15+(n-.5)*.17,c+.0045,z),v],.023,.0085,{r:.005});let k=n=>{let w=(n-.5)*1.36*qe;return G(.15+.024*we(w)*(1+.1*pe(n-.5)*2),c+.052-.03*Re(w),z)};_(p(Po,0),e?9:16,n=>[k(n),v],.0052,.0046,{r:.0044}),_(p(Po,1),2,n=>[G(.15,c+.008+.016*n,z),v],.0064,.0064,{r:.006})}return As.forEach(([a,d,x,c],z)=>_(p(ka,z),e?9:22,k=>[G(a+(x-a)*k,Rs+.002*we(k*3.1),d+(c-d)*k),v],.015,.015,{r:.0145,shade:(k,n)=>n.y<-.5?.55:1,h:k=>{let n=X(0,se(1,(k-.7)/.13)),w=n*n*(3-2*n),f=X(0,(k-.965)/.035);return[(.0125+.0025*se(1,k/.08))*(1-w)+.05*w*(1-.22*f*f),.015*(1-w)+.0052*w]}})),s()}var Se=e=>{let o=String(+e.toFixed(5));return e<0?"("+(/\./.test(o)?o:o+".")+")":/\./.test(o)?o:o+"."},Ma=[.17,-.92],Bs=ys+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${Ma.map(Se)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${Se(ae.y+ae.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${Se(ae.w)}-abs(abs(q.x)-${Se(ae.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${Se(Rs)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${As.map(([e,o,t,s])=>`{ float f=(q.x-(${Se(e)}))/${Se(t-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${Se(o)})-(${Se(s-o)})*f)); }`).join(`
    `)} }
  return in_;
}
vec3 boatPaint(vec4 o,vec4 h,vec4 hull,vec3 way){
  float code=floor(o.w+.5),kind=floor(code/20.),n=code-kind*20.,px=max(length(dFdx(o.xyz)),length(dFdy(o.xyz))),near=1.-smoothstep(.0010,.0050,px),fine=1.-smoothstep(.0025,.0090,px);
  float s=o.y+o.z*1.31, soft=max(.0007,.6*px);
  bool skin_=kind==1.||kind==2.;
  float ex=h.x-abs(o.y),ez=skin_||kind==9.&&n<1.5?1.:h.y-abs(o.z),edge=skin_?h.x+o.y:min(max(ex,ez),1.);

  float slow=bnNoise(vec2(o.x*2.7+code*7.3,code*.37+s*3.)), rag=bnNoise(vec2(o.x*31.+code*3.,s*60.));

  if(kind==10.&&n>4.5){ float mot=bnNoise(vec2(o.x*40.,o.y*6.)+code),sp=smoothstep(.66,.74,bnNoise(vec2(o.x*300.,o.y*72.)+3.1)+.10*(mot-.5)); vec3 t=mix(vec3(.205,.212,.214),vec3(.262,.264,.258),mot);
    t=mix(t,vec3(.205,.120,.068),.50*sp*near); float lip_=smoothstep(.005,.0,abs(o.x-(-.045+.060+.042*(1.-cos(o.y*6.2832))*.5))); t=mix(t,vec3(.420,.414,.392),.75*lip_); t*=o.z>.5?mix(.30,.62,smoothstep(-.045,.07,o.x))*(1.+.25*lip_):mix(.70,1.12,smoothstep(-.4,.9,way.y)); float in_=shadeInBoat(vec3(hull.x,hull.w,hull.y),kind),lit=1.-smoothstep(-soft,soft,in_),day=(1.-uBoatNone)*(1.-.7*uBoatLow)*(1.-.70*smoothstep(.008,.034,px));
    return t*mix(vec3(1.),mix(vec3(.62,.60,.68),vec3(1.06,1.04,1.),lit),day); }

  if(kind==10.&&n<1.5){ float bloom=smoothstep(.55,.66,bnNoise(o.xy*140.+code))*.55, along=o.x/max(h.z,.001)*.5+.5, wear_=n>.5?.85:exp(-pow((along-.5)/.16,2.))*smoothstep(-.2,.6,-o.z/max(h.y,.001)+.3);
    vec3 b=mix(vec3(.150,.112,.066),vec3(.150,.190,.150),bloom*(1.-wear_)); b=mix(b,vec3(.560,.450,.270),wear_*(.55+.45*near)); return b*mix(.55,1.,h.w); }
  if(kind==10.){ float rust=smoothstep(.52,.60,bnNoise(o.xy*160.+code)),rubbed=smoothstep(.50,.62,o.y/max(h.x,.001)+.3*(rag-.5)); return mix(mix(vec3(.100,.092,.088),vec3(.150,.074,.036),rust*.7),vec3(.330,.316,.290),.65*rubbed*near)*mix(.5,1.,h.w); }


  if(kind==12.){ float sky=smoothstep(.60,.70,bnNoise(vec2(o.x*3.1,o.y*14.+o.x*1.3))+.14*(slow-.5)); vec3 w=mix(vec3(.068,.054,.036),vec3(.210,.214,.215),.30*sky);
    float in_=shadeInBoat(vec3(hull.x,hull.w,hull.y),kind),lit=1.-smoothstep(-soft,soft,in_),day=(1.-uBoatNone)*(1.-.7*uBoatLow)*(1.-.70*smoothstep(.008,.034,px));
    w*=mix(vec3(1.),mix(vec3(.66,.64,.70),vec3(1.04,1.02,1.),lit),day);
    float e_=abs(o.y)/h.x, held=(1.-smoothstep(.62,1.02,e_+.10*(bnNoise(vec2(o.x*9.,o.y*30.))-.5)))*(.45+.55*smoothstep(.30,.70,bnNoise(vec2(o.x*2.2+o.y*1.5,o.y*34.))))*(.70+.30*smoothstep(.35,.65,bnNoise(vec2(o.x*11.,o.y*5.))));
    vec3 over=mix(mix(vec3(.500,.560,.620),vec3(.600,.500,.440),uBoatLow),vec3(.050,.060,.085),uBoatNone); w=mix(w,over,.46*held*(1.-.55*uBoatNone)); w*=1.-.35*smoothstep(.70,1.,e_);
    vec2 lf=o.xy-vec2(.060,-.262); lf=vec2(dot(lf,vec2(.94,-.34)),dot(lf,vec2(.34,.94))); float lu=lf.x/.027, lw=.0105*pow(max(0.,1.-lu*lu),.75)*(1.+.12*sign(lf.y)*lu),
      leaf=(1.-smoothstep(lw-soft,lw+soft,abs(lf.y)))*step(abs(lu),1.)+(1.-smoothstep(.0007,.0007+soft,abs(lf.y)))*step(-1.6,lu)*step(lu,-.98);
    vec3 lc=mix(vec3(.380,.330,.150),vec3(.300,.220,.110),smoothstep(.2,.9,abs(lu)+.3*(bnNoise(lf*300.)-.5))); lc*=1.-.35*(1.-smoothstep(.0005,.0005+soft,abs(lf.y)))*step(abs(lu),.95);
    return mix(w,lc*mix(vec3(1.),mix(vec3(.66,.64,.70),vec3(1.06,1.03,1.),lit),day),leaf); }

  vec3 c; float bare=0., ply=1.;
  if(kind==1.){ c=vec3(.800,.690,.440); bare=.12; }
  else if(kind==2.) c=mix(vec3(.330,.176,.078),vec3(.268,.142,.070),step(.5,fract(n*.5+.2)));
  else if(kind==3.) c=vec3(.440,.250,.112);
  else if(kind==4.) c=mix(vec3(.500,.322,.168),vec3(.430,.270,.146),fract(n*.618+.2));
  else if(kind==5.) c=vec3(.600,.385,.165);
  else if(kind==6.) c=vec3(.420,.150,.034);
  else if(kind==7.) c=vec3(.360,.158,.040);
  else if(kind==8.) c=vec3(.430,.212,.080);
  else if(kind==9.){ c=vec3(.740,.650,.430); bare=.12; ply=n<1.5?.55:.8; }
  else { c=vec3(.640,.420,.190); float along=o.x/max(h.z,.01)*.5+.5, collar=step(.345,along)*step(along,.415), blade=smoothstep(.798,.800,along+.008*(rag-.5)); c=mix(c,vec3(.230,.108,.052),collar); c=mix(c,vec3(.760,.660,.430),blade); bare=.34*blade; ply=1.-.6*collar;

    float grip=1.-smoothstep(.075,.125,along+.012*(rag-.5)); c=mix(c,vec3(.690,.600,.450),.62*grip); ply*=1.-.45*grip;
    float ar=atan(o.z,o.y), scuff=collar*smoothstep(.35,.75,cos(ar-.6))*smoothstep(.40,.56,bnNoise(vec2(along*90.,ar*3.))); c=mix(c,vec3(.420,.260,.150),.55*scuff);
    float tk=collar*(1.-smoothstep(.0012,.0012+px,length(vec2((fract(along*h.z*2./.011)-.5)*.011,(abs(ar+2.4)-.0)*.0145))))*fine; c=mix(c,vec3(.090,.075,.060),.85*tk);
    c*=1.-.42*(1.-smoothstep(.0006,.0014+px,abs(abs(along-.38)-.035)*2.*h.z))*fine; }
  vec3 flat_=c; c=mix(c,woodPaint(c,vec2(o.x*(kind==1.?.8:1.15),s*(kind==1.?.9:1.35)),code*.413,bare,px*1.2),ply);
  if(!skin_||kind==2.) c*=1.+.20*(bnNoise(vec2(o.x*9.+code,s*430.))-.5)*near;

  float hard=smoothstep(.0,.0032+.0030*rag+.7*px,max(0.,skin_?edge:min(ex,1.)>.9?ez:edge)), rubbed=(1.-hard)*smoothstep(.40,.46,slow)*(kind==11.?0.:1.);
  if(!skin_) c=mix(c,(kind==4.?vec3(.700,.520,.320):kind==11.?c*1.3:vec3(.800,.580,.310)),rubbed*(kind==5.||kind==8.?.72:.50)*fine);
  if(kind==4.){ float tread=(1.-smoothstep(.12,.40,abs(o.x)+.10*(slow-.5)))*step(.5,way.y); c=mix(c,vec3(.560,.440,.300),.55*tread*smoothstep(.40,.46,bnNoise(vec2(o.x*5.+code,s*46.))+.10*(rag-.5))); }
  if(kind==8.){ float sat=exp(-5.*o.x*o.x); c=mix(c,vec3(.620,.400,.215),.42*sat*smoothstep(.42,.48,bnNoise(vec2(o.x*4.+code,s*40.)))); }
  if(kind==5.){
    float silver=smoothstep(.55,.60,bnNoise(vec2(o.x*2.9+code*2.,s*19.))+.12*(rag-.5)); c=mix(c,vec3(.600,.490,.335),.42*silver);
    if(n<1.5&&o.z>0.){ float cut=abs(abs(o.x+.04)-.41+o.y*1.6)/1.89; c*=1.-.55*(1.-smoothstep(.0006,.0014+px*.7,cut))*fine;
      vec2 q=vec2((fract(o.x/.19+.5)-.5)*.19,o.y); float d=length(q); c=mix(c,vec3(.360,.185,.066),(1.-smoothstep(.0052,.0056+px*.6,d))*.75*fine); c*=1.-.40*near*(1.-smoothstep(0.,.0011,abs(d-.0057)))*step(-.2,q.y/.0057); }
  }
  if(kind==9.&&n<1.5){ float seam=abs(fract(o.y/.052+.5)-.5)*.052; c*=mix(.93,1.05,fract(floor(o.y/.052+.5)*.618+.3)); c*=1.-.62*(1.-smoothstep(.0010,.0018+px*.6,seam)); }

  if(skin_){
    float bay=abs(fract(o.x/.19)-.5)*.19,d=length(vec2(bay,edge-.010)),on=step(abs(o.x),.93)*(1.-step(.5,o.z));
    c=mix(c,kind==1.?vec3(.470,.330,.190):vec3(.480,.230,.095),on*(1.-smoothstep(.0030,.0036+px*.6,d))*near*.8); c*=1.-.30*on*near*(1.-smoothstep(.0,.0014,abs(d-.0040)))*step(edge-.010,.001);
    float under=h.x-o.y, band=(kind==1.?.0065:.0045)+.0045*slow+.0020*(rag-.5);
    if(kind==1.) c=mix(c,c*vec3(.50,.45,.50),(1.-smoothstep(band-soft,band+soft,under))*(1.-.55*smoothstep(.004,.012,px)));
    else c*=1.-.46*(1.-smoothstep(band-soft,band+soft,edge))*(1.-.5*smoothstep(.004,.012,px));
    c=mix(c,flat_*(kind==1.?vec3(1.20,1.22,1.28):vec3(1.7,1.62,1.5)),(1.-smoothstep(.0014-.5*soft,.0024+soft,kind==1.?edge:under))*(1.-step(.5,o.z))*.62*fine*smoothstep(.30,.36,slow));
  }


  if(kind==1.){ float under_=(.071+.070*hull.x*hull.x)-hull.w,zone=step(0.,under_)*(1.-smoothstep(.006,.040,under_+.008*(rag-.5)))*(.40+.60*exp(-pow((abs(o.x)-.15)/.22,2.))+.25*smoothstep(.7,1.,abs(o.x))),ch=bnNoise(vec2(o.x*64.,hull.w*170.+code)),t_=1.-.27*zone,w_=max(.015,1.4*fwidth(ch));
    float chip=smoothstep(t_-w_,t_+w_,ch)*fine*step(.001,zone),rim_=smoothstep(t_-.035-w_,t_-.035+w_,ch)*(1.-chip)*fine*step(.001,zone); c=mix(c,vec3(.610,.565,.480)*(.90+.2*rag),chip); c*=1.-.18*rim_; }

  float lit=1.;
  if(kind==1.||kind==6.||kind==7.){ float face=dot(way,normalize(vec3(-.17,.55,.92)))+.10*(bnNoise(vec2(o.x*6.+code,s*24.))-.5)+.05*(rag-.5), w=max(.012,1.5*fwidth(face)); lit=smoothstep(.10-w,.10+w,face); }

  else { vec3 at=vec3(hull.x,hull.w,hull.y); float in_=shadeInBoat(at,kind); lit=1.-smoothstep(-soft,soft,in_); float turn=dot(way,normalize(vec3(-.17,.75,.92))); lit*=smoothstep(-.02,.06,turn+.05*(rag-.5)); }
  float day=(1.-uBoatNone)*(1.-.7*uBoatLow)*(1.-.70*smoothstep(.008,.034,px));
  c*=mix(vec3(1.),mix(kind==1.?vec3(.640,.660,.800):vec3(.500,.455,.560),kind==1.?vec3(1.03,1.01,.98):vec3(1.20,1.14,1.02),lit),day);

  if(kind==2.||kind==3.||kind==4.){ float mark=hull.w+.030+.016*(slow-.5)+.006*(rag-.5); c*=mix(vec3(1.),vec3(.76,.74,.72),1.-smoothstep(-soft,soft,mark+.012)); }
  if(kind==1.){

    float hh=hull.z+.0040*(slow-.5)+.0030*(rag-.5)+.002*sin(28.*hull.x+17.*hull.y), k=soft+.0010;
    c*=mix(vec3(1.),vec3(.76,.77,.74),1.-smoothstep(.036-k,.036+k,hh+.018*(bnNoise(vec2(o.x*11.,3.))-.5)));
    c=mix(c,vec3(.250,.262,.130)*(.8+.5*rag),.62*(1.-smoothstep(.017-k,.017+k,hh))*smoothstep(.0,.02,.02+px));
    c*=mix(vec3(1.),vec3(.42,.44,.46),1.-smoothstep(.0085-k,.0085+k+.5*px,hh)); c+=vec3(.150,.170,.165)*near*(1.-smoothstep(.0008,.0016,abs(hh-.0105)))*smoothstep(.45,.52,slow);
    float keel=1.-smoothstep(-.047,-.041,hull.w); c=mix(c,vec3(.290,.092,.012),keel);
    float run=smoothstep(.80,.84,bnNoise(vec2(o.x*74.+1.6*slow,1.7+hull.w*4.)))*smoothstep(.015,.085,hull.w); c*=1.-.15*run*vec3(.5,.8,1.)*fine;
  }
  return c*mix(.62,1.,smoothstep(.2,1.,h.w));
}
`;function Os(e){let o=e.geometry,{position:t,uv:s}=o.attributes;if(s?.count!==288||t.count!==s.count)return null;let m=Array.from({length:32},()=>new ne),u=new Uint8Array(32),h=new ne,r=new eo(new Float32Array(s.count*3),3);for(let v=0;v<s.count;v++){let A=Math.round(31*s.getX(v));if(A<0||A>31)return null;s.getY(v)<.99&&(m[A].add(h.fromBufferAttribute(t,v).applyMatrix4(e.matrixWorld)),u[A]++)}if(u.some(v=>v!==8))return null;let g=new ne(.006,0,.06),y=new Float32Array(32),p=new ne,b=0,i=0,l=0;for(let v=0;v<m.length;v++){let A=Math.max(0,(v-2)/29),N=4*A*(1-A);m[v].multiplyScalar(1/u[v]).addScaledVector(g,tt.smoothstep(A,.9,1)),v&&(h.subVectors(m[v],m[v-1]),y[v]=y[v-1]+h.length(),h.normalize(),p.addScaledVector(h,A-i),b+=h.y*(N-l)),i=A,l=N}if(Math.abs(b)<.01)return null;for(let v=0;v<s.count;v++){let A=Math.round(31*s.getX(v));r.setXYZ(v,Math.max(0,(A-2)/29),y[A],s.getY(v))}o.setAttribute("cord",r);let _=v=>{let A=1/0,N=0;for(let a=3;a<31;a++){let d=(a-2)/29,x=6.75*d*d*(1-d),c=(m[a].y-(v-.004))/x;c<A&&(A=c,N=a)}return{depth:Math.max(0,A),arc:y[N]}};return{eye:m[2],sag:p.divideScalar(b),tie:g,slack:_}}var Ms=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift)-uSlack*6.75*t*t*(1.-t);
  }
`,Ts=`
  {
    float lay=vLay.y*30.-3.*vLay.z, k=fwidth(lay), st=abs(fract(lay)-.5)*2., w=max(.03,1.2*k), far_=smoothstep(.22,.60,k);
    float wrap=1.-smoothstep(.018,.048,min(vLay.x,1.-vLay.x)), fine=1.-smoothstep(.09,.4,fwidth(vLay.y)*88.);
    float yarn=.5+.25*sin(vLay.y*611.+vLay.z*37.)+.25*sin(vLay.y*283.-vLay.z*61.);
    vec3 cord_=mix(vec3(.215,.132,.064),vec3(.370,.250,.135),.8*smoothstep(.52-w,.52+w,st+.10*(yarn-.5)))*(.90+.20*mix(.5,yarn,fine));
    cord_=mix(cord_,vec3(.052,.031,.022),.9*(1.-smoothstep(.10,.10+w,st)));
    outgoingLight=mix(cord_,vec3(.225,.143,.074),far_);
    outgoingLight*=1.-wrap*(.32+.27*fine*sin(6.2831853*88.*vLay.y));


    float fromWet=abs(vLay.y-uWetArc), wet=1.-smoothstep(.07+.025*(yarn-.5),.13,fromWet);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.40,.41,.47),wet);
    outgoingLight+=vec3(.060,.064,.070)*wet*fine*smoothstep(.78,.98,vLay.z<.5?1.-abs(vLay.z-.25)*4.:0.);
    { float side=vLay.y<uWetArc?-1.:1., cyc=uLineTime/7.3+step(0.,side)*.43, ph=fract(cyc), run=.13-ph*.13/.55, on=step(ph,.55)*step(.5,fract(sin(floor(cyc)*12.9898)*43758.5)),
        bead=on*(1.-smoothstep(.004,.010,abs(fromWet-max(0.,run))))*(1.-smoothstep(.15,.35,abs(vLay.z-.75)*2.)); outgoingLight+=vec3(.22,.23,.25)*bead*fine; }
  }
`;var re={c:{value:new ne(0,.02,0)},axis:{value:new Fe(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1},Es={value:0};function Gr(e,o={value:.02}){re.level=o,e.then(t=>{re.c.value.set(t.center[0],.02,t.center[1]);let s=0,m=[1,0];for(let u of t.polygon)for(let h of t.polygon){let r=h[0]-u[0],g=h[1]-u[1],y=r*r+g*g;y>s&&(s=y,m=[r,g])}re.axis.value.set(m[0],m[1]).normalize(),re.ready=!0}).catch(()=>{})}var Ze=e=>2*Math.PI/e;function Kr(e,o=re.level.value){Es.value=e,re.heave.value=o-.02+.02*Math.sin(e*Ze(4.3))+.008*Math.sin(e*Ze(3.1)+1.3),re.roll.value=.021*Math.sin(e*Ze(4.7)+.7)+.009*Math.sin(e*Ze(3.3)),re.pitch.value=.012*Math.sin(e*Ze(3.9)+2)+.005*Math.sin(e*Ze(5)+.4)}function jr(e,o,t){o.updateWorldMatrix(!0,!1);let s=t&&Os(o),m={value:o.matrixWorld.clone().invert()},u=e.onBeforeCompile;e.onBeforeCompile=h=>{if(u&&u.call(e,h),Object.assign(h.uniforms,{uBoatC:re.c,uBoatAxis:re.axis,uBoatHeave:re.heave,uBoatRoll:re.roll,uBoatPitch:re.pitch,uBoatInv:m}),s){let g=s.slack(re.level.value);Object.assign(h.uniforms,{uEye:{value:s.eye},uSag:{value:s.sag},uTie:{value:s.tie},uSlack:{value:g.depth},uWetArc:{value:g.arc},uLineTime:Es})}t||Object.assign(h.uniforms,{uBoatSea:re.level,uWoodTile:Me,uBoatLow:uo,uBoatNone:ze});let r=s?"varying vec3 vLay; uniform float uWetArc, uLineTime;":t?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";h.vertexShader=r+(s?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie; uniform float uSlack;":t?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${s?Ms:t?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),h.fragmentShader=r+(t?"":Mt+Bs)+h.fragmentShader.replace("#include <opaque_fragment>",(s?Ts:t?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(s?"mooring":t?"rope":"hull-brushed")}function Jr(e,o,t,s,m,u){let h=e.position,r=e._root3q,g=s.elements,y=h.array,p=r.array;if(!(y instanceof Int16Array&&h.normalized&&p instanceof Int16Array))return()=>null;let b=h.isInterleavedBufferAttribute?h.data.stride:h.itemSize,i=h.offset||0,l=t.x/32767,_=t.y/32767,v=t.z/32767,A=g[0]/32767,N=g[5]/32767,a=g[10]/32767,d=m<=2.04?[2.04]:[1,4,8];function x(c,z,k,n,w,f,L){for(let S=c;S<z;S++){let R=o[S],B=o[S+1];if(R===B)continue;let q=p[R*4+3]*(8/32767);if(!q)continue;let $=g[12]+p[R*4]*A,F=g[13]+p[R*4+1]*N,K=g[14]+p[R*4+2]*a,C=(p[4*R]+32768>>11)*32+(p[4*R+2]+32768>>11),M=k[C];if(!M){M=new Float64Array(2+d.length*4);for(let P=0;P<M.length;P+=2)M[P]=1/0,M[P+1]=-1/0;k[C]=M,M.number=n.push(M)-1}L[S-c]=M.number,w[0]=Math.min(w[0],$),w[2]=Math.min(w[2],K),f[0]=Math.max(f[0],$),f[2]=Math.max(f[2],K);let W=0,E=0,H=0,U=0,T=0,O=0;for(let P=R*b+i,j=B*b+i;P<j;P+=b){let I=y[P],Z=y[P+2];W=Math.min(W,I),E=Math.max(E,I),H=Math.min(H,Z),U=Math.max(U,Z);let oe=y[P+1];T=Math.min(T,oe),O=Math.max(O,oe)}let V=_*Math.min(1,q);M[0]=Math.min(M[0],F+T*V),M[1]=Math.max(M[1],F+O*V);for(let P=0;P<d.length;P++){let j=Math.min(q,d[P]),I=2+P*4;M[I]=Math.min(M[I],$+W*l*j),M[I+1]=Math.max(M[I+1],$+E*l*j),M[I+2]=Math.min(M[I+2],K+H*v*j),M[I+3]=Math.max(M[I+3],K+U*v*j)}}}return(c,z)=>{let k=[],n=d.map(()=>[]),w=[1/0,0,1/0],f=[-1/0,0,-1/0],L=new Uint16Array(z-c);x(c,z,[],k,w,f,L);for(let S of k)for(let R=0;R<d.length;R++){let B=new st,q=2+R*4;B.min.set(S[q]-.39,S[0]-.19,S[q+2]-.39),B.max.set(S[q+1]+.39,S[1]+.02,S[q+3]+.39),n[R].push(B)}return{min:w,max:f,groups:n,knobs:u,tileOf:L}}}var Hs=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),qs={path_shale:.08,path_grass:.07,rod_fittings:.08},po=[],Je=new at;function Qr(e){return po.length=0,e.traverse(o=>{o.isMesh&&(qs[o.name]||o.userData.within)&&po.push(o)}),po}function Ta(e,o,t){let s=e.geometry;return s.boundingSphere||s.computeBoundingSphere(),Je.copy(s.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(Je.center.x-o.x,Je.center.z-o.z)-Je.radius>e.userData.within:Je.center.distanceTo(o)-Je.radius>qs[e.name]*t}function ei(e,o,t,s=()=>null,m=()=>[],u=null,h=()=>null,r=()=>null){let g=new Qe,y=new Eo,p=[],b=new Qe,i=new Eo,l=new ne,_=new Fe,v=0,A=[];function N(f,L,S,R){let B=A[v-1]||={at:new Qe().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return L&&B.look&&B.at.equals(f)&&B.block===S&&B.bank===R&&(!S||S.solid)||(B.n++,B.at.copy(f),B.look=L,B.block=S,B.bank=R),B.n}let a=Wt(new Qe),d=new Map;function x(f,L){if(!f||!L)return f||L||null;let S=d.get(L);return(!S||S.bank!==f)&&d.set(L,S={bank:f,hides:R=>f.hides(R)||L.hides(R)}),S}function c(){for(;p.length;)p.pop().isolaOccluded=!1}function z(f,L=!1){if(u)for(let S of u.bodies)S.mesh.isolaRanges=!L&&f>0&&S.shown?.[f-1]||null;for(let S of o)S.mesh.isolaRanges=f>0&&S.runs?.[f-1]?.live?S.runs[f-1]:null}let k=e.onBeforeRender,n=e.onAfterShadows,w=e.onAfterRender;return e.onBeforeRender=function(f,L,S){k.apply(this,arguments),v++;let R=t.bladeView!==!1&&!t.lodRangeOff&&S.isPerspectiveCamera&&!S.isArrayCamera;R&&y.setFromProjectionMatrix(g.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse));let B=R&&t.houseHides!==!1?s(S):null,q=R&&t.bankHides!==!1?r(S):null,$=x(q,B),F=t.bankBodies!==!1&&q?.things||null,K=R&&u?h(S):null,C=N(g,R,B,q);for(let E of o){let{mesh:H,c:U,width:T}=E;if(!U.cells)continue;let O=(E.runs||=[])[v-1]||={starts:new Int32Array(U.cells.first.length),counts:new Int32Array(U.cells.first.length),count:0,live:!1};if(O.live=!t.lodRangeOff,!O.live||!H.visible||H.isolaOccluded)continue;let V=U.cells.groups[T];(O.sight!==C||O.boxes!==V||O.culled!==H.frustumCulled||!qt(O.pass,E.pass))&&(Ct(E,V,R&&H.frustumCulled?y:null,H.frustumCulled?$:null,O),O.sight=C,O.boxes=V,O.culled=H.frustumCulled,O.pass=E.pass),!O.count&&R&&H.frustumCulled&&(H.isolaOccluded=!0,p.push(H))}let M=null;if(u)for(let E of u.bodies){let{mesh:H}=E,U=E.shown||=[];R&&E.frame&&E.frame!==M&&(M=E.frame,i.setFromProjectionMatrix(b.copy(E.frame).invert().premultiply(g)),f?.getDrawingBufferSize&&t.roomLevels!==!1?(l.setFromMatrixPosition(S.matrixWorld).applyMatrix4(E.frame),l.grain=Ft.px/(.5*S.projectionMatrix.elements[5]*f.getDrawingBufferSize(_).y)):l.grain=0),R&&H.userData.early&&H.visible&&H.onBeforeRender(f,L,S);let T=R&&t.bodyRuns!==!1&&H.visible&&!H.isolaOccluded?u.pass(E,v-1,E.frame?i:y,E.indoors?K:x(E.frame||Hs(H)?null:F,E.house&&B?.solid?t.houseSelf===!1?null:B.self||null:B),E.frame?l:null,K||B&&!B.solid?0:C):null;U[v-1]=T,T&&!T.count&&(H.isolaOccluded=!0,p.push(H))}if(R&&po.length&&f?.getDrawingBufferSize&&t.faint!==!1){l.setFromMatrixPosition(S.matrixWorld);let E=.5*Math.abs(S.projectionMatrix.elements[5])*(f.getRenderTarget()?.height||f.getDrawingBufferSize(_).y);for(let H of po)H.visible&&!H.isolaOccluded&&Ta(H,l,E)&&(H.isolaOccluded=!0,p.push(H))}let W=x(F,B?.solid?B:null);if(W)for(let{mesh:E,drift:H}of m())(W===B||!Hs(E))&&E.visible&&!E.isolaOccluded&&E.geometry.boundingBox&&W.hides(a.local(E,H))&&(E.isolaOccluded=!0,p.push(E));z(v,!0)},e.onAfterShadows=function(){c(),z(v),n&&n.apply(this,arguments)},e.onAfterRender=function(){w&&w.apply(this,arguments),v=Math.max(0,v-1),z(v)},()=>{c(),v=0,z(0)}}function si(e){let o=Object.entries(e.attributes),t=e.attributes.position?.count||0;if(e.index||t<6||e.groups.length||Object.keys(e.morphAttributes).length||o.some(([,y])=>y.isInterleavedBufferAttribute||y.isInstancedBufferAttribute||y.isGLBufferAttribute||!y.array||y.count!==t))return e;let s=o.map(([,y])=>({bytes:new Uint8Array(y.array.buffer,y.array.byteOffset,y.array.byteLength),size:y.itemSize*y.array.BYTES_PER_ELEMENT})),m=new Int32Array(2**Math.ceil(Math.log2(t*2))).fill(-1),u=m.length-1,h=new(t>65535?Uint32Array:Uint16Array)(t),r=[],g=(y,p)=>{for(let{bytes:b,size:i}of s)for(let l=0,_=y*i,v=p*i;l<i;l++)if(b[_+l]!==b[v+l])return!1;return!0};for(let y=0;y<t;y++){let p=2166136261;for(let{bytes:i,size:l}of s)for(let _=y*l,v=_+l;_<v;_++)p=Math.imul(p^i[_],16777619);let b=(p^p>>>15)&u;for(;m[b]>=0&&!g(y,r[m[b]]);)b=b+1&u;m[b]<0&&(m[b]=r.length,r.push(y)),h[y]=m[b]}if(r.length>t*.9)return e;for(let[y,p]of o){let b=new p.array.constructor(r.length*p.itemSize);r.forEach((i,l)=>b.set(p.array.subarray(i*p.itemSize,(i+1)*p.itemSize),l*p.itemSize)),e.setAttribute(y,new eo(b,p.itemSize,p.normalized))}return e.setIndex(new eo(h,1)),e}var Ea=2.823529411764706,Ha=2,qa=130,Ko=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Cs(e,o,t=0,s=65536){let{nb:m,cnt:u,pat:h,root:r,phase:g,pos:y,hf:p,col:b}=e,i=new Uint32Array(m+1),l=new Map,_=new Map;for(let c=0;c<m;c++)i[c+1]=i[c]+u[c];let v=c=>h[c]*16+u[c],A=(c,z)=>(c+512)*1024+z+512,N=c=>[r[c*3]*1,r[c*3+2]*.68];for(let c=0;c<m;c++)if(g[c]<o){let[z,k]=N(c),n=A(Math.floor(z/256),Math.floor(k/256)),w=l.get(n);w||l.set(n,w=[]),w.push(c),w=_.get(v(c)),w||_.set(v(c),w=[]),w.push(c)}let a=new Float32Array(m);for(let c=0;c<m;c++)if(g[c]<o){let z=255;for(let k=i[c];k<i[c+1];k++)z=Math.min(z,p[k*4]);a[c]=z*Ea}let d=(c,z,k)=>{let n=r[c*3+1]*.033,w=Math.floor(z/256),f=Math.floor(k/256),L=0,S=0;for(let R=w-1;R<=w+1;R++)for(let B=f-1;B<=f+1;B++)for(let q of l.get(A(R,B))||[]){if(a[q]>600)continue;let $=r[q*3]*1-z,F=r[q*3+2]*.68-k,K=1/($*$+F*F+900);L+=K*(r[q*3+1]*.033-a[q]),S+=K}return S?n-L/S:0},x=0;for(let c=0;c<m;c++){if(g[c]<o||g[c]>=s)continue;let[z,k]=N(c),n=Ko(t+c),w=Ko(t+c+1540483477),f=n*6.283185307179586,L=380+380*w,S=z+L*Math.cos(f),R=k+L*Math.sin(f),B=v(c),q=-1,$=1/0,F=Math.floor(S/256),K=Math.floor(R/256),C=d(c,z,k);if(C>qa)continue;for(let O=0;O<=3&&(O-1)*256<$;O++)for(let V=F-O;V<=F+O;V++)for(let P=K-O;P<=K+O;P++)if(Math.max(Math.abs(V-F),Math.abs(P-K))===O)for(let j of l.get(A(V,P))||[]){if(v(j)!==B)continue;let I=Math.hypot(r[j*3]*1-S,r[j*3+2]*.68-R)+Ha*Math.abs(a[j]-C);I<$&&($=I,q=j)}if(q<0){let O=_.get(B);if(!O)continue;q=O[Math.floor(w*O.length)]}let M=(Ko(t+c+461845907)-.5)*.9,W=Math.cos(M),E=Math.sin(M),H=i[c]*4,U=i[q]*4,T=u[c]*4;for(let O=0;O<T;O+=4){let V=y[U+O],P=y[U+O+2];y[H+O]=Math.round(W*V+E*P),y[H+O+1]=y[U+O+1],y[H+O+2]=Math.round(W*P-E*V),p[H+O]=p[U+O],b[H+O]=b[U+O],b[H+O+1]=b[U+O+1],b[H+O+2]=b[U+O+2]}x++}return x}var ii="ISOLA_meadow_codec",Ca=843271497,Uo=11,Lo=1<<Uo,Ws=1<<23,No=64,Vo=No+88,Wa=0,Fa=1,$a=11,Da=12,Ia=13,Pa=14,Ga=24,Is=32,Ps=Is+128,Gs=Ps+64,Ks=Gs+48,Fs=Ks+8;var $s=e=>e>>>1^-(e&1),Ka=255/720,js=8192,ci=32768,ja=e=>{let o=Math.imul(e^e>>>16^1013904242,73244475);return o=Math.imul(o^o>>>15,739982445),o^=o>>>14,(o>>>8)%65535};function Ao(e,o,t){e[o]=t-.5,e[o+1]=t+.5}function Bo(e,o,t,s){return Math.round((t-(e[o]+e[o+1])*.5)*s)}function Ro(e,o,t,s,m){let u=Bo(e,o,t,m),h=t-.5-u*s,r=t+.5-u*s,g=h>e[o]?h:e[o],y=r<e[o+1]?r:e[o+1];return g<y?(e[o]=g,e[o+1]=y,!0):(e[o]=h,e[o+1]=r,!1)}var Ua=(e,o)=>e>>o&1&&e>>o+1===0;function jo(e,o,t,s,m,u,h){let r=new Float64Array(2),g=!1;for(let y=0;y<t;y++){if(Ua(h,y))continue;if(!g){Ao(r,0,e[(o+y)*4+s]),g=!0;continue}let p=e[(o+y)*4+s],b=Bo(r,0,p,u),i=Math.round(b*m+r[0]),l=Math.round(b*m+r[1]);if(p!==i&&(p!==l||l===i)||!Ro(r,0,p,m,u))return 0}return 1}function Va(e,o,t){let s=255;for(let u=0;u<t;u++)e[(o+u)*4]<s&&(s=e[(o+u)*4]);let m=0;for(let u=0;u<t;u++)e[(o+u)*4]===s&&(m|=1<<u);return m}function Xa(e,o,t,s){let{nb:m,cnt:u,pat:h,root:r}=t,g=0,y=0,p=0;for(let i=0;i<m;i++){if(s.upTo&&t.phase[i]>=s.upTo)continue;let l=u[i]=e.res(Wa,8,u[i]);h[i]=e.res(Fa+(l<9?l:9),0,h[i]),g=r[i*3]=e.res($a,g,r[i*3]),y=r[i*3+1]=e.res(Da,y,r[i*3+1]),p=r[i*3+2]=e.res(Ia,p,r[i*3+2])}let b=new Uint32Array(m+1);for(let i=0;i<m;i++)b[i+1]=b[i]+u[i];Ds(e,t,s,b,!0),o&&Ds(o,t,s,b,!1)}function Ds(e,o,t,s,m){let{nb:u,cnt:h,pat:r,phase:g,pos:y,hf:p,col:b}=o,i=e.enc,l=t.w,_=t.cw,v=t.cs,A=[t.step[0],t.step[2],t.step[1]],N=A.map(f=>1/f),a=new Float64Array(24),d=new Float64Array(32),x=new Float64Array(6),c=new Float64Array(3),z=[];for(let f of Object.keys(l)){let L=new Float64Array(256);l[f].forEach((S,R)=>{S&&S.forEach((B,q)=>B.forEach(($,F)=>{L[(R*4+q)*8+F]=$}))}),z[f]=L}let k=128,n=128,w=128;for(let f=0;f<u;f++){if(g[f]<js!==m)continue;let L=s[f],S=h[f],R=r[f],B=R===0&&S===8?0:1,q=z[R],$=_[R],F=e.res(Pa+(S<9?S:9),3,i?Va(p,L,S):0),K=e.res(Ga+B,5,i?jo(y,L,S,0,A[0],N[0],F)|jo(y,L,S,1,A[1],N[1],F)<<1|jo(y,L,S,2,A[2],N[2],F)<<2:0),C=0,M=0,W=0,E=!1;for(let T=0;T<S;T++){let O=(L+T)*4,V=F>>T&1,P=V&&F>>T+1===0,j=Is+(B*8+(T<7?T:7))*8;if(P)y[O]=e.res(j+6,-C,y[O]),y[O+2]=e.res(j+6,-W,y[O+2]),y[O+1]=e.res(j+6,-M,y[O+1]);else{if(T===0)c[0]=0,c[1]=0,c[2]=0;else if(q){let D=a[0],ee=a[1],ue=a[2],ie=T*32;for(let te=1;te<T;te++){let me=d[te*4],ce=d[te*4+1],de=d[te*4+2],fe=q[ie+te-1],Be=q[ie+8+te-1];D+=fe*me-Be*de,ue+=fe*de+Be*me,ee+=q[ie+16+te-1]*ce+q[ie+24+te-1]*d[te*4+3]}c[0]=D,c[1]=ee,c[2]=ue}else c[0]=a[(T-1)*3],c[1]=a[(T-1)*3+1],c[2]=a[(T-1)*3+2];for(let D=0;D<3;D++){let ee=O+D;if(E&&K>>D&1){let ue=A[D],ie=e.res(j+3+D,Bo(x,D*2,c[D],N[D]),i?Bo(x,D*2,y[ee],N[D]):0),te=ie*ue+x[D*2],me=ie*ue+x[D*2+1],ce=Math.round(te),de=Math.round(me);if(ce===de)y[ee]=ce;else{let fe=(ce+.5-te)/(me-te),Be=fe<0?0:fe>=1?7:Math.floor(fe*8);y[ee]=ce+e.res(Ks+Be,0,y[ee]-ce)}}else y[ee]=e.res(j+D,Math.round(c[D]),y[ee])}}let I=y[O],Z=y[O+1],oe=y[O+2];if(a[T*3]=I,a[T*3+1]=Z,a[T*3+2]=oe,T){let D=I-a[0],ee=oe-a[2];d[T*4]=D,d[T*4+1]=Z-a[1],d[T*4+2]=ee,d[T*4+3]=Math.sqrt(D*D+ee*ee)}V&&(C+=I,M+=Z,W+=oe),!P&&(E?(K&1&&Ro(x,0,I,A[0],N[0]),K&2&&Ro(x,2,Z,A[1],N[1]),K&4&&Ro(x,4,oe,A[2],N[2])):(Ao(x,0,I),Ao(x,2,Z),Ao(x,4,oe),E=!0))}let H=-1;for(let T=0;T<S;T++){let O=(L+T)*4,V=F>>T&1,P=Ps+(B*8+(T<7?T:7))*4,j;if(V&&H>=0)j=e.res(P,H,p[O]);else{let I=-1,Z=-1;for(let D=T-1;D>=0;D--){let ee=p[(L+D)*4];if(ee>0&&ee<255){I=D;break}Z<0&&(Z=D)}let oe=I>=0?1:2;if(I<0&&(I=Z),I>=0){let D=Math.round(p[(L+I)*4]+Ka*(a[T*3+1]-a[I*3+1]));D=D<0?0:D>255?255:D,j=e.res(P+oe,D,p[O])}else j=e.res(P+3,0,p[O])}p[O]=j,V&&H<0&&(H=j)}let U=L*4;for(let T=0;T<S;T++){let O=(L+T)*4,V=B*8+(T<7?T:7),P=Gs+V*3,j=$&&$[T],I,Z,oe;if(T===0)I=n,Z=k,oe=w;else if(j){let me=b[U],ce=b[U+1],de=b[U+2],fe=j[0],Be=j[1],Yo=j[2];Z=me+fe[T-1],I=ce+Be[T-1],oe=de+Yo[T-1];for(let We=1;We<T;We++){let To=U+We*4;Z+=fe[We-1]*(b[To]-me),I+=Be[We-1]*(b[To+1]-ce),oe+=Yo[We-1]*(b[To+2]-de)}}else Z=b[O-4],I=b[O-3],oe=b[O-2];let D=e.res(P+1,Math.round(I),b[O+1]),ee=D-I,ue=v[V],ie=e.res(P,Math.round(Z+ue[0]*ee),b[O]),te=e.res(P+2,Math.round(oe+ue[1]*ee),b[O+2]);b[O]=ie,b[O+1]=D,b[O+2]=te,T===0&&(k=ie,n=D,w=te)}}}function li(e){let o=0,t=()=>{let h=0,r=0,g;do g=e[o++],h+=(g&127)*2**r,r+=7;while(g&128);return h},s=new Uint32Array(Fs*Vo),m=new Uint8Array(Fs*Lo),u=t();for(let h=0;h<u;h++){let r=t(),g=t(),y=0,p=0;for(let b=0;b<g;b++){y+=t();let i=t();s[r*Vo+y]=i|p<<16,m.fill(y,r*Lo+p,r*Lo+p+i),p+=i}}return{fc:s,lut:m}}var Oo=class{constructor(o,t,s){this.enc=!1,this.fc=o.fc,this.lut=o.lut,this.buf=t,this.p=4,this.x=(t[0]|t[1]<<8|t[2]<<16|t[3]<<24)>>>0,this.bits=s,this.bp=0,this.acc=0,this.nacc=0}raw(o){for(;this.nacc<o;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let t=this.acc&(1<<o)-1;return this.acc>>>=o,this.nacc-=o,t}res(o,t){let s=this.x,m=s&Lo-1,u=this.lut[o<<Uo|m],h=this.fc[o*Vo+u];if(s=(h&65535)*(s>>>Uo)+m-(h>>>16),s<Ws){let y=this.buf;do s=(s<<8|y[this.p++])>>>0;while(s<Ws)}if(this.x=s,u<No)return t+$s(u);let r=u-No,g=r>>2;return t+$s(((4|r&3)<<g|this.raw(g))+No-4)}};function fi(e){let o=e instanceof Uint8Array?e:new Uint8Array(e),t=new DataView(o.buffer,o.byteOffset,o.byteLength);if(t.getUint32(0,!0)!==Ca)throw new Error("meadow codec: not a packed meadow (or an older one)");let s=t.getUint32(4,!0),m=JSON.parse(new TextDecoder().decode(o.subarray(8,8+s)));return m.body=8+s,m}function Ya(e,o){return{nb:e,nv:o,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(o*4),hf:new Uint8Array(o*4),col:new Uint8Array(o*4)}}function pi(e,o,t,s,m,u=!1){let h=Ya(t.nb,t.nv);for(let r=0;r<t.nb;r++)h.phase[r]=ja(t.b0+r);return Xa(new Oo(e,s.rans,s.bits),m?new Oo(e,m.rans,m.bits):null,h,o),u&&!m&&Cs(h,js,t.b0,u===!0?65536:u),Za(h)}var mi={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Za(e){let{nb:o}=e,t=new Int16Array(o*4),s=new Uint16Array(o*2),m=new Uint8Array(o*4),u=new Uint8Array(o*4);for(let h=0;h<o;h++)t[h*4]=e.root[h*3],t[h*4+1]=e.root[h*3+1],t[h*4+2]=e.root[h*3+2],s[h*2]=e.phase[h],m[h*4]=e.cnt[h],u[h*4]=e.pat[h];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:t.buffer,phase:s.buffer,count:m.buffer,pattern:u.buffer}}function hi(e,o,t,s){let m=o instanceof Uint8Array?o:new Uint8Array(o),u=e.body+e.tablesLength+s.a,h={rans:m.subarray(u,u+s.aRans),bits:m.subarray(u+s.aRans,u+s.aRans+s.aBits)},r=null;if(t){let g=t instanceof Uint8Array?t:new Uint8Array(t);r={rans:g.subarray(s.b,s.b+s.bRans),bits:g.subarray(s.b+s.bRans,s.b+s.bRans+s.bBits)}}return{a:h,b:r}}function vi(e,o){return(o instanceof Uint8Array?o:new Uint8Array(o)).subarray(e.body,e.body+e.tablesLength)}var Mo=8,Xo=6,Ja=1.8,Qa=14,en=.36,Us=2.8,on=.4;function di({groundY:e,every:o=on,radius:t=.7,fade:s=Us}){let m=Array.from({length:Mo},()=>new Oe(0,0,-1e4,0)),u={uPart:{value:m},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Oe(1,1,-1,-1)}},h=Array.from({length:Xo},()=>({v:new Oe,who:null,on:!1,age:9,from:0,force:0}));u.uBirdMark={value:h.map(N=>N.v)},u.uBirdMarkBox={value:new Oe(1e9,1e9,-1e9,-1e9)};let r=-1e9,g=NaN,y=NaN,p=NaN,b=!1;function i(N){if(b)for(let a of h)a.on&&a.who===N&&(a.on=!1,a.age=0,a.from=a.v.z)}function l(N,a,d,x,c=1){if(Math.hypot(a-g,d-y)>Qa){i(N);return}let z=null,k=null;for(let w of h)w.who===N&&w.v.z>0&&Math.hypot(w.v.x-a,w.v.y-d)<.3*x&&(!z||w.on)&&(z=w),!w.on&&(!k||w.v.z<k.v.z)&&(k=w);if(z?.on)return;i(N);let n=z||k;n&&(n!==z&&n.v.set(a,d,0,x),n.who=N,n.on=b=!0,n.age=0,n.force=c)}function _(N){let a=u.uBirdMarkBox.value;if(a.set(1e9,1e9,-1e9,-1e9),!!b){b=!1;for(let d of h){d.age+=N;let x=d.v;if(d.on)x.z+=(d.force*(1+.35*Math.exp(-d.age/.15))-x.z)*(1-Math.exp(-N/.065));else{let c=Math.min(1,d.age/Ja);x.z=d.from*(1-c*c*(3-2*c))}if(x.z<.002&&!d.on){x.z=0;continue}b=!0,a.x=Math.min(a.x,x.x-x.w),a.y=Math.min(a.y,x.y-x.w),a.z=Math.max(a.z,x.x+x.w),a.w=Math.max(a.w,x.y+x.w)}}}let v=()=>{for(let N of m)N.set(0,0,-1e4,0);r=-1e9};function A(N,a){u.uPartNow.value=a;let d=Math.min(.1,Math.max(0,a-p))||0;if(p=a,Math.hypot(N.x-g,N.z-y)>2.5&&v(),g=N.x,y=N.z,_(d),N.y-e(N.x,N.z)>2.6)m[0].w=0;else{if(a-r>o&&m[0].w>0&&Math.hypot(N.x-m[1].x,N.z-m[1].y)>.05){for(let c=Mo-1;c>1;c--)m[c].copy(m[c-1]);m[1].set(N.x,N.z,a,1),r=a}m[0].set(N.x,N.z,a,1)}let x=u.uPartBox.value;x.set(1e9,1e9,-1e9,-1e9);for(let c of m)c.w>0&&a-c.z<s&&(x.x=Math.min(x.x,c.x-t),x.y=Math.min(x.y,c.y-t),x.z=Math.max(x.z,c.x+t),x.w=Math.max(x.w,c.y+t))}return{uniforms:u,update:A,clear:v,tread:l,lift:i,marks:h,on:u.uPartOn}}var xi=(e=.7,o=Us)=>`
uniform vec4 uPart[${Mo}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${Xo}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Mo-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${o.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${en.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${Xo}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;export{Qs as a,fn as b,mn as c,no as d,xe as e,dn as f,xn as g,gn as h,wn as i,Vt as j,ta as k,Ln as l,Ee as m,Mn as n,En as o,Hn as p,yo as q,ia as r,_o as s,or as t,tr as u,sr as v,ar as w,nr as x,ms as y,lr as z,ur as A,dr as B,xr as C,gr as D,br as E,_r as F,Sr as G,kr as H,da as I,Lr as J,Nr as K,xa as L,Ar as M,Hr as N,re as O,Gr as P,Kr as Q,jr as R,Jr as S,Qr as T,Ta as U,ei as V,si as W,ii as X,ci as Y,li as Z,fi as _,pi as $,mi as aa,hi as ba,vi as ca,di as da,xi as ea};
