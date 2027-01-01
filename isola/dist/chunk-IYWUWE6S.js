import{b as Do,s as Pt,v as Io}from"./chunk-Q3Q35EDE.js";import{A as Go,B as Ko,D as jo,G as Uo,d as qe,g as Co,i as Wo,k as Fo,l as $o,m as Po}from"./chunk-53GKPFY5.js";import{a as Ao,b as Ro}from"./chunk-VEGBX3Z5.js";import{f as yt,j as Ho,k as qo}from"./chunk-BCSXH34I.js";import{a as Dt,b as xo,c as go,d as wo,e as yo,f as le,g as bo,h as _o,i as So,l as zo,r as To}from"./chunk-R6BHIHIN.js";import{a as Bo,b as Mo,d as Oo,e as Eo,g as at,j as It}from"./chunk-KM4HZ4M6.js";import{a as vt,b as xt,d as Ke}from"./chunk-AB4444TX.js";import{i as ko}from"./chunk-KDEOCD3W.js";import{a as dt}from"./chunk-3U6JVE7L.js";import{a as Ge,c as vo}from"./chunk-Z5SBSBY5.js";import{b as gt,c as wt,e as Ae,f as Lo,g as No}from"./chunk-LLQYM3Q5.js";import{B as ro,D as io,E as co,Ea as Ne,Ga as ho,Ha as ut,K as lo,Pa as $t,db as uo,ia as fo,ja as Pe,oa as He,sa as J,ta as po,ua as mo,w as no,wa as st}from"./chunk-JSTL4IB7.js";var Re={board:41,ledge:42,brace:43,strap:45,pintle:46,nail:47,dog:48},oa=[8685940,8292471,8555900,7898229,8884603],sa={[Re.ledge]:7633766,[Re.brace]:7436387,[Re.strap]:4931379,[Re.pintle]:4076587,[Re.nail]:7167307,[Re.dog]:4931379};function aa(e,t){let o=[e.z<0?e.z*e.z:0,e.z>0?e.z*e.z:0,e.x*e.x,e.y*e.y];return(o[0]*1+o[1]*.68+o[2]*(e.x>0?.84:.61)+o[3]*(e.y>0?t:.45))/Math.max(1e-6,o[0]+o[1]+o[2]+o[3])}function Vo(e,{pos:t,made:o,index:s},l,d){let h=new Float32Array(t.length),n=new J,g=new J,w=new J,m=new J,b=l%2?1:-1,r=[];for(let f=0;f<s.length;f+=3){let[_,v,A]=[s[f],s[f+1],s[f+2]];n.fromArray(t,_*3),g.fromArray(t,v*3).sub(n),w.fromArray(t,A*3).sub(n),m.crossVectors(g,w);for(let L of[_,v,A])h[L*3]+=m.x,h[L*3+1]+=m.y,h[L*3+2]+=m.z}for(let f=0;f<t.length/3;f++){let _=Math.round(o[f*3+2]);m.fromArray(h,f*3).normalize();let v=_===Re.board?oa[(Math.round(o[f*3])+(b===1?2:0))%5]:sa[_]??5260085;r.push(e.point(new J().fromArray(t,f*3),v,aa(m,_===Re.board?1.23:1.06)))}for(let f=0;f<s.length;f+=3){let[_,v,A]=[r[s[f]],r[s[f+1]],r[s[f+2]]];d==="far"?e.farFace(_,v,A):e.face(_,v,A,void 0,!1)}}var na=xt?[0,1]:[0,1,2,3];function Xo(e,t){if(![0,1,2,3].every(o=>t?.[`shutter_${o}`]&&t[`shutter_${o}_far`]))return!1;for(let o of na)Vo(e,t[`shutter_${o}`],o,"near"),Vo(e,t[`shutter_${o}_far`],o,"far");return!0}var{sin:je,cos:nt,abs:ra,PI:Yo}=Math,rt={x:1.466,y:2.511,z:-8.026,pitch:.36},ia={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function wn(){let e=vo({lod:!0}),t=5260085,o=8743241;function s(h,n,g,w,m,b,r,f=0){let _=[];for(let A of[-1,1])for(let L of[-1,1])for(let a of[-1,1]){let x=L*m*.5,p=a*b*.5;_.push(Ge(h+A*w*.5,n+x*nt(f)-p*je(f),g+p*nt(f)+x*je(f)))}function v(A,L,a,x,p){let i=e.point(_[A],r,p),S=e.point(_[L],r,p);e.face(i,S,e.point(_[a],r,p),e.point(_[x],r,p))}v(0,2,4,6,1),v(1,5,3,7,.68),v(0,1,2,3,.61),v(4,6,5,7,.84),v(2,3,6,7,1.23),v(0,4,1,5,.45)}let l=[8685940,8292471,8555900,7898229,8884603];if(!Xo(e,zo.value))for(let h of xt?Dt.slice(0,1):Dt)for(let n of[-1,1]){let g=h+n*xo,w=_o(g);for(let m=0;m<5;m++){let[b,r]=So(g,m),f=w+b,_=wo+r-b;s(g+(m-2)*go,f+_*.5,(le.back+le.face)/2,.097,_,le.back-le.face,l[(m+(n===1?2:0))%5])}for(let m of yo){let b=w+m;s(g,b,(le.face+le.ledge)/2,2*bo,.079,le.face-le.ledge,7633766),s(g-n*.117,b,le.iron+.0025,.31,.028,.005,t),e.tube(Ge(g-n*.257,b-.038,le.face+.01),Ge(g-n*.257,b+.038,le.face+.01),.011,.011,t,7);for(let r of[0,.19])e.blob(g-n*r,b,le.iron-.002,.01,.01,.005,10059869,0,4)}}let d=rt.x;for(let h of[-1,1]){let n=d+.643*h;s(n,2.33,-7.837,.063,.394,.081,6902584),s(n,2.449,-8.046,.058,.062,.47,8020550,-rt.pitch),s(n,2.321,-8.036,.064,.063,.428,o,.56)}for(let h=0;h<10;h++){let n=d+(h-4.5)*.165,g=.011*nt(h*1.35)-.016*je(h*Yo/9);s(n,rt.y+g*.4,rt.z,.163,.044,.598+.016*je(h*3),[8744275,9599835,9008734][h%3],-rt.pitch)}s(d,2.373,-8.289,1.683,.079,.054,7757896),s(d,2.417,-8.302,1.695,.019,.058,10127725);for(let h of ia.x){s(h,.706,-7.806,.062,.3,.052,6046258),s(h,.836,-7.964,.056,.04,.3,6703670);let n=7,g=.021,w=[];for(let m=0;m<=n;m++){let b=m/n*Yo/2,r=.232,f=.594+r*je(b),_=-7.826-.25*(1-nt(b)),v=Ge(0,.25*je(b),r*nt(b)).normalize(),A=.019+.007*ra(2*m/n-1);w.push([-1,1].map(L=>[-1,1].map(a=>Ge(h+a*g,f+L*A*v.y,_+L*A*v.z))))}for(let m=0;m<n;m++){let[b,r]=[w[m],w[m+1]],f=6440757,_=.62+.4*m/n,v=(A,L,a,x,p)=>e.face(e.point(A,f,p),e.point(L,f,p),e.point(a,f,p),e.point(x,f,p));v(b[0][0],b[0][1],r[0][0],r[0][1],1.25-_*.5),v(b[1][1],b[1][0],r[1][1],r[1][0],_),v(b[0][1],b[1][1],r[0][1],r[1][1],.88),v(b[1][0],b[0][0],r[1][0],r[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Y={x:7.56,r:.038,hopper:{top:3.985,h:.215,w:.27},foot:1.428},Zo=[Y.hopper.top-Y.hopper.h-.045,Y.hopper.top-Y.hopper.h-.045-1.83],Q=e=>e.toFixed(4),Jo=`
  if(wallId==1.&&abs(along-${Q(Y.x)})<.40&&h<${Q(Y.hopper.top+.05)}){
    float dx=along-${Q(Y.x)}, ax=abs(dx), soft_=max(.004,1.2*fwidth(along));

    W*=1.-.22*(1.-smoothstep(${Q(Y.r)},${Q(Y.r+.05)},ax))*step(${Q(Y.foot)},h)*step(h,${Q(Y.hopper.top-Y.hopper.h)});

    float below=${Q(Y.hopper.top-Y.hopper.h)}-h, tongue=.15+.06*hwNoise(vec2(along*19.,1.3))-.06*below, run=step(0.,below)*(1.-smoothstep(.25+.85*hwNoise(vec2(along*11.,7.)),1.35,below));
    float wet=run*(1.-smoothstep(tongue-soft_,tongue+soft_,ax))*(.55+.45*hwNoise(vec2(along*31.,h*2.)));
    W*=mix(vec3(1.),vec3(.56,.55,.50),wet*.85); W*=mix(vec3(1.),vec3(.70,.52,.38),wet*(1.-smoothstep(.0,.05,ax))*.65);

${Zo.map((e,t)=>`    { float y_=${Q(e)}, dn=y_+.040-h;
${[-1,1].map(o=>`      { float sx=${Q(o*(Y.r+.03))}+.003*sin(h*31.), len=${Q(.28+.36*((t*2+(o+1)/2)*.37%1))}, w_=.004+.006*smoothstep(.0,.25,dn);
        W*=mix(vec3(1.),vec3(.55,.36,.24),.85*step(0.,dn)*(1.-smoothstep(.0,len,dn))*(1.-smoothstep(w_-soft_*.5,w_+soft_*.5,abs(dx-sx)))); }`).join(`
`)}
      float fan=step(0.,y_-h)*(1.-smoothstep(.0,.55,y_-h))*(1.-smoothstep(${Q(Y.r*.5)},${Q(Y.r+.02)},ax-.02*(y_-h)))*(.4+.6*hwNoise(vec2(along*40.,h*3.)));
      W*=mix(vec3(1.),vec3(.70,.60,.50),fan*.55); }`).join(`
`)}
  }
`,bn=`
      if(behind>.5&&abs(vPlasterLocal.x-${Q(Y.x)})<.40&&vPlasterLocal.z<${Q(Y.hopper.top+.05)}){
        float along=vPlasterLocal.x, h=vPlasterLocal.z, ax=abs(along-${Q(Y.x)}); vec3 rw_=vec3(1.); float sun_=smoothstep(.15,.6,light);
        vec3 rust_=mix(vec3(.62,.60,.78),vec3(.74,.54,.40),sun_), damp_=mix(vec3(.66,.69,.82),vec3(.70,.69,.58),sun_);
${Zo.map(e=>`        { float dn=${Q(e+.04)}-h;
          float bl=step(0.,dn)*(1.-smoothstep(.0,.40+.20*hwNoise(vec2(along*9.,${Q(e)})),dn))*(1.-smoothstep(${Q(Y.r+.008)},${Q(Y.r+.06)},ax-.03*dn+.012*(hwNoise(vec2(h*7.,along*13.))-.5)));
          rw_*=mix(vec3(1.),rust_,bl*.85);
          float tg=step(0.,dn)*(1.-smoothstep(.15,1.25+.4*hwNoise(vec2(along*5.,${Q(e*3)})),dn))*(1.-smoothstep(.006,.040+.018*smoothstep(.0,.8,dn),abs(ax-${Q(Y.r+.045)}-.01*sin(h*9.))))*(.55+.45*hwNoise(vec2(along*23.,h*4.)));
          rw_*=mix(vec3(1.),damp_,tg*.80); }`).join(`
`)}
        float below=${Q(Y.hopper.top-Y.hopper.h)}-h, tongue=.13+.05*hwNoise(vec2(along*19.,1.3))-.05*below;
        float run=smoothstep(-.01,.10+.06*hwNoise(vec2(along*17.,3.)),below)*(1.-smoothstep(.25+.70*hwNoise(vec2(along*11.,7.)),1.20,below))*(1.-smoothstep(tongue-.05,tongue+.03,ax+.03*(hwNoise(vec2(h*6.,along*9.))-.5)))*(.45+.55*hwNoise(vec2(along*31.,h*2.)));
        rw_*=mix(vec3(1.),damp_,run*.70);
        outgoingLight*=rw_;
      }
`;var ca=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},ct=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Ce=16,ge={rect:{value:Array.from({length:Ce},()=>new He(0,0,-1,-1))},no:{value:new Float32Array(Ce)},span:{value:Array.from({length:4},()=>new Pe(0,0))},kind:{value:new Float32Array(Ce)},n:0},it=[];function zn(e,t=!1,o=-3.52,s=1.47){if(ge.n>=Ce)return;let l=e.max.x-e.min.x,d=e.max.z-e.min.z,h={rect:null,wall:0,kind:t?1:0,no:ge.n++};d<l?(h.rect=[e.min.x,e.min.y,e.max.x,e.max.y],h.wall=e.min.z>o?0:1):(h.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],h.wall=e.min.x<s?2:3),it.push(h),it.sort((n,g)=>n.wall-g.wall||n.no-g.no),it.forEach((n,g)=>{ge.rect.value[g].fromArray(n.rect),ge.kind.value[g]=n.kind,ge.no.value[g]=n.no}),ge.span.value.forEach((n,g)=>n.set(it.filter(w=>w.wall<g).length,it.filter(w=>w.wall<=g).length))}var Ln=`uniform vec4 uHwOpen[${Ce}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Ce}], uHwOpenKind[${Ce}];
${Ke}`,Nn=`{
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
    float reach=mix(1.1,.65,gable*(1.-meld));${Ke?`
    { float dm_=dmMask(q); eaveH=mix(eaveH,dmLine(q.x)-.11,dm_); gTop=mix(gTop,${ca(vt.eave)},dm_); reach=mix(reach,.42,dm_); }      // (the loft's dormer: its face and cheeks under its own boards, a short overhang)`:""}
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
${Jo}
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
}`,es=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  washed_=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile); outgoingLight*=washed_;
  #endif
}`,ts=`{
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
}`,An=`{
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
}`;var os={sun:{value:null},live:{value:0}},la="vec3(.765,0.,.644)",Ue=To.front,ss=.744,ee=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},as={day:[-.86,-1.42],low:[1.15,-.52]},ue={rafter:-6.91+(at[0].x[0]+at[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},fa=`${Ke}

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }


float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ee(Ue.x)},${ee(Ue.y+.457)}), tip=top+lean*${ee(Ue.z-ss)}, q=p-vec2(${ee(Ue.x)},${ee(Ue.y)})-lean*${ee(Ue.z-ss)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;


  float e_=length(vec2(q.x/.105,(q.y-.165)/.215)), s=.30*(1.-smoothstep(.30,1.40,e_+.6*soft));
  vec2 d=tip-top; float t_=clamp(dot(p-top,d)/dot(d,d),0.,1.), along_=soft+.026*t_, rod=length(p-top-d*t_)-.0055;
  return max(s,.12*(1.-.6*t_)*smoothstep(along_,-along_,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${as.day.map(ee)}),vec2(${as.low.map(ee)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${ee(ue.lip)}?-1.:p.y-(${ee(ue.tiles)}-${ee(ue.lip)}*down)+.020*abs(sin((p.x-lean.x*${ee(ue.lip)})*14.6));
  float t=(${ee(ue.under)}-p.y)/down; if(t>past&&t<${ee(ue.out)}+.02){ float x=(p.x-lean.x*t-${ee(ue.rafter)})/${ee(ue.bay)}; in_=max(in_,min(${ee(ue.half)}-abs(fract(x+.5)-.5)*${ee(ue.bay)},(${ee(ue.out)}-t)*down)); }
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
  float in_=wall<1.5?p.y-(4.36-.34*down)+.020*abs(sin((p.x-lean.x*.34)*14.6)):p.y-(8.12-.812*abs(p.x-lean.x*.38-3.52)-.38*down)+.010*abs(sin(p.x*11.));${Ke?`
  if(wall<1.5&&p.y>4.2){ float dx_=p.x-lean.x*.14; if(dmMask(vec2(dx_,${ee(-vt.face)}))>.5) in_=p.y-(dmLine(dx_)-.11-.14*down); }      // (the loft's dormer: its own barge boards' line over its face)`:""}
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
`;function Hn(e,t=.744,o="1.",s="vCastAt",l=!1){let d=e.onBeforeCompile,h=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(n,g)=>{d.call(e,n,g),Object.assign(n.uniforms,{uCastSun:os.sun,uCastLive:os.live,uCastLow:gt,uCastNone:Ae,...n.uniforms.uHwOpen?{}:{uHwOpen:ge.rect,uHwOpenSpan:ge.span,uHwOpenKind:ge.kind}}),n.vertexShader=`varying vec3 vCastAt;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),n.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(n.fragmentShader)?"":ct)+fa+n.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ee(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${la},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${o};
        if(sun_>.02) outgoingLight*=castTone(castShade(${s}.xy,${s}.z-${ee(t)},px_,uCastLow)*sun_,${s}.y); }${l?`

        float wl_=abs(way_.x)>.7?(vCastAt.x<1.47?2.:3.):(vCastAt.z<-3.52&&abs(way_.z)>.7?1.:0.);
        if(wl_>.5){ vec3 nn_=wl_<1.5?vec3(0.,0.,-1.):vec3(wl_>2.5?1.:-1.,0.,0.), aa_=wl_<1.5?vec3(1.,0.,0.):vec3(0.,0.,-1.); float ff_=wl_<1.5?7.782:(wl_>2.5?7.916:4.984);
          vec3 s_=normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive)), sl_=vec3(.6436*s_.x-.7654*s_.z,s_.y,.7654*s_.x+.6436*s_.z); float so_=dot(sl_,nn_), d_=ff_-dot(vCastAt,nn_);
          if(so_>.05&&d_>.02&&d_<.40){ vec2 q_=vec2(dot(vCastAt,aa_),vCastAt.y)+vec2(dot(sl_,aa_),sl_.y)*d_/so_, here_=vec2(dot(vCastAt,aa_),vCastAt.y); vec2 own_=uHwOpenSpan[int(wl_+.5)]; float in_=-1.;
            for(int i=int(own_.x+.5);i<int(own_.y+.5);i++){ vec4 r=uHwOpen[i]; vec2 off=abs(here_-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>.05) continue; in_=max(max(r.x-q_.x,q_.x-r.z),max(r.y-q_.y,q_.y-r.w)); }
            float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), soft_=max(.0022,.62*px_)+.030*smoothstep(.02,.10,d_);
            outgoingLight*=castTone(smoothstep(-soft_,soft_,in_)*.58*smoothstep(.05,.25,so_)*(1.-uCastNone)*${o},vCastAt.y); } }`:""} }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>h()+(l?"-cast-sides":"-cast"),e}var We=`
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
`;var Me={tile:{value:null},on:{value:0},dusk:Ae,hour:Lo,day:No},pa=`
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
`;async function Dn(e,t){let o=Mo(e,pa,t,"bark");await e.compileAsync(o.scene,o.camera),Me.tile.value=o.paint(!0,t<1024?2:8).texture,Me.on.value=1}var Ve={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Xe=e=>e.toFixed(2),rs=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Xe(Ve.wide[0])}, ${Xe(Ve.wide[1])}, smoothstep(${Xe(Ve.from[0])}, ${Xe(Ve.from[1])}, meets));
  return smoothstep(${Ve.behind.map(Xe)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${Ve.to.map(Xe)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
}
`,is=`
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
`,Gt={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},ns={far:[.4,.34,.42],near:[.66,.5,.57]},we=e=>e.toFixed(3),_e=e=>`vec3(${e.map(t=>t.toFixed(3))})`,Ye=e=>`mix(${_e(Gt.dusk[e])}, ${_e(Gt.night[e])}, night)`,Ze={toward:2.92,half:.8,near:3.22},cs=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${we(Ze.toward)}) > ${we(Ze.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${we(Ze.near)}, ${we(Ze.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${Gt.side.map(we)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${Ye("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${Ye("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${Ye("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${we(Math.cos(Ze.toward))}, ${we(Math.sin(Ze.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${_e(ns.far)}, ${_e(ns.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float ro = max(smoothstep(.46, .95, r) * (1. - smoothstep(1.5, 2.5, p.y)), own), turn_ = .21 * (1. - night), over = abs(mix(dot(vec3(R.x, 0., R.y), look), dot(n, look), ro)), skin_ = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), ro);
  float in_ = max(max(mix(.30, .11, ro) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, ro) * over * one / max(fwidth(over), 1e-5)), .11 * (1. - sqrt(max(0., 1. - skin_ * skin_))) + .5 * step(.55, skin_)), dab = mossNoise(vec3(q.x * 1.5, q.y * 2.6, q.z * 1.5) + 77.) + .10 * (s.g - .5) + .08 * (s.r - .5);
  float wide = mix(.042, .030, ro) * smoothstep(.28, .74, dab) * (.7 + .6 * s.g) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - .45 * smoothstep(.15, .45, s.b));
  c = mix(c, ${Ye("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= .66 * (1. - night);
  barkEdge = mix(${Ye("quiet")}, ${Ye("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,Be={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},ls=`
float barkLowSun() { return smoothstep(${Be.from.map(we)}, uBarkHour) * (1. - smoothstep(${Be.to.map(we)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${Be.side.map(we)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), shut = 1. - smoothstep(-.05, .05, seen - .5 + .34 * (long_ - .5) + .30 * (s.r - .5) + .12 * (s.g - .5)), dark = max(shut, 1. - smoothstep(.42 - w, .42 + w, lie)), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${_e(Be.middle)}, ${_e(Be.gold)}, lit), ${_e(Be.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * abs(2. * s.a - 1.) > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${_e(Be.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${_e(Be.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;function Pn(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!ma(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function ma(e,t){return t.every((o,s)=>{let l=t[(s+1)%t.length];return(l[0]-o[0])*(e[1]-o[1])-(l[1]-o[1])*(e[0]-o[0])>=-1e-7})}var Gn=`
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
`;var fs=`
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
`;var ps=`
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
`;var bt=4,_t=[128,64],ha=.68,{min:lt,max:Kt}=Math;function ua(){let[e,t]=_t,o=e*bt,s=new Uint8Array(o*t*2),l=977,d=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<bt;h++){let n=new Float32Array(e*t),g=new Float32Array(e*t),w=26,m=Array.from({length:w},(b,r)=>{let f=(r+.5)/w-.5;return{order:d(),x:.5+.54*f+.05*(d()-.5),h:(1-1.5*f*f)*(.48+.47*d()),lean:.32*f+.14*(d()-.5),w:.01+.007*d(),g:d()}}).sort((b,r)=>b.order-r.order);for(let b of m)for(let r=0;r<t;r++){let f=(r+.5)/t,_=f/b.h;if(_>=1)break;let v=(b.x+b.lean*_*_)*e,A=b.w*e*(1-_**2.2)*(.7+.3*lt(1,_*4)),L=lt(1,Kt(0,(.06+.84*_)*(.72+.5*b.g)*(.35+.65*b.h/.9)));for(let a=Kt(0,Math.floor(v-A-1));a<=lt(e-1,Math.ceil(v+A+1));a++){let x=lt(1,Kt(0,A+.5-Math.abs(a+.5-v)))*lt(1,.15+5*_),p=r*e+a;n[p]=n[p]*(1-x)+L*x,g[p]+=(1-g[p])*x}}for(let b=0;b<t;b++)for(let r=0;r<e;r++){let f=(b*o+h*e+r)*2;s[f]=Math.round(255*n[b*e+r]),s[f+1]=Math.round(255*g[b*e+r])}}return s}var jt=null;function us(){if(jt)return jt;let e=new uo(ua(),_t[0]*bt,_t[1],lo,co);return e.wrapS=e.wrapT=no,e.magFilter=ro,e.minFilter=io,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",jt={value:e}}var Ut=.37,ms=.145,hs=.56,Vt=2,ds=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${ms.toFixed(3)}/rate,${(Ut*Vt).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(_t[0]/hs).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${Vt-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/Vt).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Ut).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Ut.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${ms.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${hs.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/bt).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/ha).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,vs=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var St={half:55,near:200,far:700},xs={tan:.012,max:.5},kt=e=>e.toFixed(4),gs=.85,da="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",ws=`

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
// The same of a wider disc, so wide of the map to either side of a place in it (the lake's shade, water.js): asked at its four corners, each of which answers for ${gs.toFixed(2)} m round it. Its

float sceneSureWide(vec3 c,vec2 at,float wide){
 vec2 o=vec2(max(0.,wide-${(gs/(2*St.half)).toFixed(7)}));bool light=c.z<.99,shade=true;
 for(int i=0;i<4;i++){vec3 cell=sceneCell(at+o);light=light&&cell.z>0.;shade=shade&&c.z-.0038>cell.y;if(o.x==0.||!light&&!shade)break;o=i==1?vec2(o.x,-o.y):-o;}
 return light?1.:shade?0.:-1.;
}
float scenePcf(vec3 c,vec2 slope,float k){float sure=sceneSure(c,slope);return sure<0.?sceneFilter(c,slope,k):sure;}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float sure=sceneSure(c,slope);if(sure>=0.)return sure;
 float shK=4096./uShSize.x,texM=${kt(2*St.half)}/uShSize.x,rFar=${kt(xs.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${kt(St.far-St.near)}*${kt(xs.tan)}/texM;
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
`,zt=Pt+Ro+`
uniform sampler2D uShMap, uShNear;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${ws}vec3 sceneShadeTint(float lit){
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
`,va=`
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
`,xa=`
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
`,fr=`
#ifdef SHADE_AT_POINTS
${Pt}
uniform sampler2D uShMap, uShNear; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${ws}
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
`;function pr(e,t,o,s,{wind:l=!1,turf:d=!1,glass:h=!1,roof:n=!1,bark:g=!1,soft:w=!1,stiff:m=!1,skim:b=!1,trim:r=!1,returns:f=!1,leafy:_=!1,low:v=!1,houseCentre:A=null,bank:L=null,ground:a=null,sward:x=!1,breeze:p=null}={}){x&&=!!(d&&a&&L&&p);let i=!!e.userData.glints,S=e.onBeforeCompile,k=e.customProgramCacheKey.bind(e);e.onBeforeCompile=c=>{S(c),(d||g||r)&&(c.uniforms.uGardenBrush=Ao()),n&&(c.uniforms.uLimeTile=Bo.lime),n&&(c.uniforms.uWoodTile=qe),c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),n&&(c.uniforms.uCleanDay=wt),Object.assign(c.uniforms,{uSceneSun:t,uSceneLive:s,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),r&&(c.uniforms.uHouseCentre={value:A},c.uniforms.uTimber=Co()),d&&a&&Object.assign(c.uniforms,a.uniforms),x&&(c.uniforms.uSward=us(),c.uniforms.uGustDir=p.gust,c.uniforms.uWindMean=p.spd),d&&a&&L&&Object.assign(c.uniforms,{uSea:L.level,uBankTime:L.time,uBankLight:Ho});let y=b&&L;y&&Object.assign(c.uniforms,{uSkimSea:L.level,uSkimTime:L.time});let u=d&&a&&!l;c.vertexShader=(x?vs:"")+(u?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+da+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(n?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(l?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+c.vertexShader.replace("#include <project_vertex>",`${n?"vRoofLocal=position; vec3 slope_=vec3(0.,1.,position.z>-3.52?.886:-.886); float dz_=position.z+3.5125, onRoll_=step(abs(dz_),.34)*smoothstep(.03,.10,position.y-8.057+.8167*abs(dz_)); slope_=mix(slope_,normalize(vec3(0.,max(position.y-8.085,.02),dz_)),onRoll_); vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*slope_),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${x?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${l?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${n?".012":b?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${m?"+uSceneSun*.9":""},1.);`}
   ${u?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(m||b)&&(c.vertexShader=`uniform vec3 uSceneSun;
`+c.vertexShader),g&&(c.vertexShader=`varying vec3 vWoodRest;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),c.fragmentShader=`varying vec3 vWoodRest;
`+va+xa+is+cs+ls+rs+c.fragmentShader,c.fragmentShader=c.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),c.uniforms.uBarkTile=Me.tile,c.uniforms.uBarkOn=Me.on,c.uniforms.uBarkDusk=Me.dusk,c.uniforms.uBarkDay=Me.day,c.uniforms.uBarkHour=Me.hour);let N=d&&a?`uniform mat4 uShMatrix;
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
`:"",z=b?`uniform mat4 uShMatrix;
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
   ${d&&a?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${g?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${d||g||_||i?"":`shFaces=${n?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${n?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${d&&a?"apronShadow(vSceneGround)":b?"timberShadow()":g||m?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${d?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${x?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${d&&a?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${d&&a?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${d&&a&&L?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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

        vec3 cut=p-vec3(29.77,5.00,-3.10), up=vec3(-.3600,.9253,.1200); float end=dot(cut,up);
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
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:w?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":_?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${v?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${v?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${d?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${d?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${d&&a?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${f?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

      vec2 run_=vec2(along_,vSceneWorld.y+.3*dot(vSceneWorld.xz,vec2(.765,.644))); float pull_=hwNoise(run_*vec2(1.7,31.))*.65+hwNoise(run_*vec2(4.3,83.))*.35;
      outgoingLight*=mix(vec3(1.),mix(vec3(.42,.32,.25),vec3(.20,.145,.11),smoothstep(.44,.56,pull_)),1.-smoothstep(.007,.036,length(fwidth(run_)))); }`:""}
   ${r?`{ vec3 tn=normalize(vSceneNormal);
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
   ${n?`{

    float hewn=1.-smoothstep(.075,.20,length(fwidth(vRoofLocal.xz)));
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.99,.22,hewn)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    vec3 washed_=vec3(1.);
    ${Do.has("house")?es:""}

    ${ts}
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
   ${y?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,B=h?"vec2 q = vGlassUv;":"#include <opaque_fragment>";c.fragmentShader=(x?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(r?Wo+" uniform vec3 uHouseCentre;":"")+(n?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+Po+ct+Oo+Eo+We:"")+(f&&!n?ct:"")+`
`+zt+(d&&a?Io+ps:"")+(d&&a&&L?qo:"")+(x?ds:"")+(y?fs:"")+N+z+c.fragmentShader.replace(B,R+B)},e.customProgramCacheKey=()=>k()+"-scene-light-v713b-"+(n?"hw-":"")+(m?"stiff-":"")+(b?"skim-":"")+(_?"leafy-":"")+(v?"low-":"")+(i?"glints-":"")+(x?"sward-":"")+(f?"returns-":"")+[l,d,h,n,g,w,r,!!a,!!(d&&a&&L)].join("-"),e.needsUpdate=!0}function mr(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var hr=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,ur=zt.slice(zt.indexOf("vec3 sceneTurfTint("),zt.indexOf("float sceneFacing("));var ga="2cfa7caf",ys={value:null},Lt=null;function gr(e="./interior/",t=ga){return Lt||(Lt=(async()=>{let{MeshoptDecoder:o}=await dt(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shore's reader"),s=typeof WebAssembly=="object"&&o.supported?o:(await dt(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shore's reader")).MeshoptDecoder,l=await dt(()=>fetch(e+"shore.bin?v="+t).then(d=>{if(!d.ok)throw new Error("shore.bin "+d.status);return d.arrayBuffer()}),"the shore's things");return await s.ready,ys.value=ko(s,l),ys.value})().catch(o=>(console.warn("the shore's things stay as they were drawn:",o),null)),Lt)}var{abs:Fe,sin:Nt,cos:bs,pow:_s,max:Je}=Math;function kr(e){let t=0;for(let o=0;o<e.count;o++){if(Fe(e.getY(o))>.002)continue;let s=e.getX(o),l=e.getZ(o),d=It.x[s<0?0:1],h=It.z[l<0?0:1];Fe(s-d)>.17||Fe(l-h)>.13||(e.setX(o,d+(s<0?.082:-.082)),e.setZ(o,h+(l<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var ks={reach:.215,drop:.046},wa=(e,t)=>Je(0,1+(e*.83+t*1.17)/ks.reach);function zr(e,t,o){let h=[],n=[];function g(f,_,v,A,L){let a=f*e*.5,x=_*o*.5,p=Fe(a),i=Fe(x),S=.082,k=Je(0,p-e*.5+S),c=Je(0,i-o*.5+S),y=1-S/Je(S,Math.sqrt(k*k+c*c)),u=Math.exp(-10*(a-.034)*(a-.034)),N=_s(Je(0,_),6),z=(W,T)=>Je(0,1-Fe(a-W)/T),R=N*(.023*z(-.49,.094)+.02*z(-.254,.046)+.014*z(-.06,.03)+.027*z(.49,.061)+.016*z(.394,.052)+.011*z(.18,.028)),B=.0016*Nt(17*a+7*x)+.0012*Nt(4*a-22*x+.7),q=_s(Fe(f),6),$=A===0?.009*Math.exp(-(((a-.03)/.3)**2)-((x-.02)/.17)**2):0,F=t*.5-A+B-.007*u-.003*N-R*L-$-ks.drop*wa(a-e*.5,x-o*.5)*(A<.1?1:0),K=.001*bs(32*a+3*x)+.001*Nt(12*a+7*x),C=a-f*(v+k*y)-f*q*(.006+.003*bs(14*x)+.001*Nt(19*x+F*74)),O=x-_*(v+c*y)-N*(.006+.01*u+K+R*L*.69);return h.push(C,F,O),h.length/3-1}for(let f=0;f<=16;f++)for(let _=0;_<=40;_++){let v=g(2*_/40-1,2*f/16-1,.034,0,0);!_||!f||(_===1&&f===1||_===40&&f===16?n.push(v-41-1,v-1,v,v-41-1,v,v-41):n.push(v-41-1,v-1,v-41,v-41,v-1,v))}let w=[];for(let f=0;f<40;f++)w.push(f);for(let f=0;f<16;f++)w.push(f*41+40);for(let f=40;f>0;f--)w.push(656+f);for(let f=16;f>0;f--)w.push(f*41);let m=w;for(let[f,_,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let A=w.map(L=>g(2*(L%41)/40-1,2*Math.floor(L/41)/16-1,f,_,v));for(let L=0;L<A.length;L++){let a=(L+1)%A.length;n.push(m[L],m[a],A[L],m[a],A[a],A[L])}m=A}let b=g(0,0,0,t,0);for(let f=0;f<m.length;f++)n.push(m[f],m[(f+1)%m.length],b);let r=new ut;return r.setAttribute("position",new ho(h,3)),r.setIndex(n),r.computeVertexNormals(),r}var Ss=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(o=>{let s=String(o);return/\./.test(s)?s:s+"."}).join(",")})`).join(",")})`,ya=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],ba=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Lr(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=s=>{t(s),s.vertexShader=`varying vec3 vStone;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),s.uniforms.uWoodTile=qe,s.uniforms.uCleanDay=wt,s.uniforms.uNoSun=Ae,s.fragmentShader=We+`varying vec3 vStone; uniform float uCleanDay, uNoSun;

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
        const vec3 TREAD[8]=${Ss(ya)}, FRONT[8]=${Ss(ba)};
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


        { float g_=(1.-smoothstep(.0012,.0040,px))*(1.-front)*(1.-.65*in_);
          vec2 pq_=p.xz*240.+.4*torn, pc_=floor(pq_); float ph_=fract(sin(dot(pc_,vec2(127.1,311.7)))*43758.5453), pr_=length(fract(pq_)-.25-.5*fract(vec2(ph_*17.3,ph_*5.9)));
          float pore_=step(.93-.10*smoothstep(.35,.75,t.g+.25*sin(p.x*13.+p.z*7.)),ph_)*(.5+.5*fract(ph_*41.))*(1.-smoothstep(.10+.16*fract(ph_*23.),.10+.16*fract(ph_*23.)+px*240.,pr_));
          vec2 fq_=p.xz*40.+.3*torn, fc_=floor(fq_); float fh_=fract(sin(dot(fc_,vec2(269.5,183.3)))*43758.5453), fa_=fh_*31.4; vec2 fo_=fract(fq_)-.5, fd_=vec2(cos(fa_),sin(fa_));
          float fleck_=step(.62,fh_)*(1.-smoothstep(.035,.035+px*40.,abs(dot(fo_,vec2(-fd_.y,fd_.x)))))*(1.-smoothstep(.14,.26,abs(dot(fo_,fd_))));
          float bed_=smoothstep(.55,.95,sin((p.z+.06*sin(p.x*4.1)+.02*t.g)*95.)*.5+.5)*smoothstep(.35,.7,t.b+.3*sin(p.x*2.3));
          stone*=1.-g_*(.22*pore_+.10*bed_); stone=mix(stone,stone*vec3(1.22,1.19,1.11),g_*.85*fleck_); }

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
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var Nr=`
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
}`;var _a={z:.958,top:4.55},Sa={z:.99,top:4.538};function Br({v:e,tri:t,grain:o}){let s=at[0],l=(s.x[0]+s.x[1])/2,d=9794382,h=7096885,n=(r,f,_,v,A)=>{t(r,f,_,A),t(r,_,v,A)};function g(r,f,_,v,A,L,a,x,p,i,S=!1){let k=u=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([N,z])=>{let R=N*A/2,B=z*L/2,q=r(f+R,_+B,v+u);return q.uv=S?[B+_,R+f+u,.8]:[R+f,B+_+u,.8],q}),c=k(0),y=k(a);o(u=>u.uv),n(...y,x),n(...c.slice().reverse(),p);for(let u=0;u<4;u++){let N=(u+1)%4;n(c[u],c[N],y[N],y[u],u===2?i:p)}o(null)}function w(r,f){let _=-6.91+.558*f,v=4.218,A=.683*f,L=(c,y=0)=>{let u=.043-y;return[r(_-u,v+y,c),r(_+u,v+y,c),r(_+u,v+.144,c),r(_-u,v+.144,c)]},a=L(.01),x=L(.244),p=L(.25,.005);for(let c of[0,1,3]){let y=(c+1)%4;o(u=>[u.z+A,(c?u.y:u.x)+.59*A,.8]),n(a[c],a[y],x[y],x[c],h),n(x[c],x[y],p[y],p[c],d)}let i=.33*Math.sin(f*2.64);o(c=>{let y=c.x-l-_,u=y/.038+i;return[A+1.6*y,.37*A+.87*(c.y-v)-.016*u*u,.9]});let S=p[0],k=p[3];for(let c=1;c<=4;c++){let y=p[0].clone().lerp(p[1],c/4),u=p[3].clone().lerp(p[2],c/4);n(S,y,u,k,d),S=y,k=u}o(null)}function m(){let r=(f,_,v)=>e(l+f,_,s.hinge[1]+v);for(let f=0;f<23;f++)w(r,f);b(e,_a)}function b(r,{z:f,top:_}){let v=-5.355,A=0;for(;v<8.285;){let L=Math.min(.36+.13*(.5+.5*Math.sin(A*2.39)),8.285-v),a=_+.006*Math.sin(A*1.73),x=.004*Math.sin(A*3.1+.6);g(r,v+L/2,(a+_-.08)/2,f-.03+x,L+.001,a-_+.08,.03,[10324588,10982517,9732452][A%3],8219731,11574396),v+=L,A++}g(r,1.465,_-.041,f-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:m,rear:()=>b((r,f,_)=>e(2.93-r,f,-7.025-_),Sa)}}function Mr(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),s=e.getY(t),l=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;s>l&&s>4.3&&e.setY(t,l)}}var Se={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Qe={v:.508,height:.056,run:.42};function Or(e){let{position:t,uv:o}=e.attributes,s=e.index,l=new Set,d=new Set;for(let n=0;n<s.count;n+=3){let g=[s.getX(n),s.getX(n+1),s.getX(n+2)],w=g.every(m=>(t.getX(m)<-4.95||t.getX(m)>7.87)&&t.getY(m)>4.3&&o.getY(m)>.74&&o.getY(m)<.775);g.forEach(m=>(w?l:d).add(m))}let h=0;for(let n of l)if(!d.has(n)){let g=t.getX(n),w=t.getY(n),m=t.getZ(n),b=w+.8167*Math.abs(m+3.5125)-8.057,r=Math.min(1,Math.max(0,g<0?-4.98-g:g-7.91)/.4);o.setXY(n,m*Qe.run,Qe.v+Qe.height*Math.min(1,Math.max(0,r>.9?.5+b*3.2:r*.5))),h++}return{count:h,shared:l.size-h}}function Er(e){let{position:t,uv:o}=e.attributes,s=e.index,l=r=>{let f=t.getX(r),_=t.getY(r),v=t.getZ(r);return(f<Se.x[0]||f>Se.x[1])&&_>Se.y[0]&&_<Se.y[1]&&v>Se.z[0]&&v<Se.z[1]},d=r=>t.getX(r)>7.89&&t.getY(r)>.004&&t.getY(r)<.09&&t.getZ(r)>-5.85&&t.getZ(r)<-4.57,h=r=>t.getX(r)>7.88&&t.getX(r)<7.915&&t.getZ(r)>.705&&t.getZ(r)<.74&&t.getY(r)>3.9&&t.getY(r)<4.74,n=new Set,g=new Set,w=0,m=0;for(let r=0;r<s.count;r+=3){let f=[s.getX(r),s.getX(r+1),s.getX(r+2)];if(f.every(d)){for(let v=1;v<3;v++)s.setX(r+v,f[0]);w++}if(f.every(h)){for(let v=1;v<3;v++)s.setX(r+v,f[0]);m++}let _=f.every(l)?n:g;f.forEach(v=>_.add(v))}let b=0;for(let r of n)if(!g.has(r)){let f=t.getX(r),_=t.getY(r),v=t.getZ(r);o.setXY(r,(f+v)*Qe.run,Qe.v+Qe.height*(_-Se.y[0])/(Se.y[1]-Se.y[0])),b++}return{count:b,shared:n.size-b,planks:w,ribbons:m}}var ka=new URLSearchParams(location.search).has("embed")&&window.parent!==window,zs=[],Hr=e=>{zs.push(e)},Ls=!1,qr=()=>{Ls=!0},za=e=>{for(let t of zs)t(e);ka&&!Ls&&window.parent.postMessage({isola:"v1",...e},location.origin)},La={opening:!1};function Cr(e,t,o){return new Promise(s=>{let l=null,d=!1,h=()=>{clearTimeout(n),removeEventListener("message",g),s(l)},n=setTimeout(()=>{d||h()},2500);function g(w){w.origin!==location.origin||!w.data||(w.data.isola==="ack"?(d=!0,La.opening=!!w.data.opening):w.data.isola==="go"&&(w.data.world instanceof Blob&&(l=w.data.world),h()))}addEventListener("message",g),za({type:"hello",glb:e,build:t,bytes:o})})}var Ns="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!We.includes(Ns))throw new Error("shore-wood: the read in wood-brush.js has changed");var As=We.replace(Ns,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:ye,cos:Oe,PI:$e,abs:me,min:ae,max:X,hypot:ft,floor:Yt,sign:Na}=Math,G=(e,t,o)=>new J(e,t,o),Le={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Aa=1,Ra=2,Rs=3,Ba=4,Bs=5,Ma=6,Ms=7,Os=8,Es=9,Xt=10,Oa=11,Ea=12,Ta=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Ha={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},et=e=>e<=0?0:e>=12?13:e+.5,qa=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Ts=(e,t,o,s,l)=>t+.5*l*(o-e+l*(2*e-5*t+4*o-s+l*(3*(t-o)+s-e))),pt=(e,t)=>{if(e<0){let s=pt(0,t),l=pt(1,t);return s.map((d,h)=>2*d-l[h])}if(e>12){let s=pt(12,t),l=pt(11,t);return s.map((d,h)=>2*d-l[h])}if(e===0||e===12){let s=Ha[e?1:-1][t];return[s[0],.0175,s[1]]}let o=Ta[me(e-6)][t];return[qa[e],o[0],o[1]]},Ca=Array.from({length:7},(e,t)=>Array.from({length:15},(o,s)=>pt(s-1,t))),de=(e,t)=>{let o=ae(12.99999,X(0,t*13)),s=ae(11,X(0,o<1.5?0:Yt(o-.5))),l=et(s),d=et(s+1),h=d-l,n=(o-l)/h,g=Ca[e],w=(m,b)=>{let r=m?et(m)-et(m-1):1.5,f=m<12?et(m+1)-et(m):1.5,_=(g[m+1][b]-g[m][b])/r,v=(g[m+2][b]-g[m+1][b])/f;return(_*f+v*r)/(r+f)};return[0,1,2].map(m=>{let b=g[s+1][m],r=g[s+2][m],f=w(s,m)*h,_=w(s+1,m)*h,v=n*n,A=v*n;return(2*A-3*v+1)*b+(A-2*v+n)*f+(3*v-2*A)*r+(A-v)*_})},Wa=(e,t)=>e<0?de(0,t).map((o,s)=>2*o-de(1,t)[s]):e>6?de(6,t).map((o,s)=>2*o-de(5,t)[s]):de(e,t),ze=(e,t)=>{let o=ae(5,Yt(t)),s=t-o,l=[-1,0,1,2].map(d=>Wa(o+d,e));return[0,1,2].map(d=>Ts(l[0][d],l[1][d],l[2][d],l[3][d],s))},mt=(e,t)=>{let s=ze(X(0,e-.004),t),l=ze(ae(1,e+.004),t),d=ze(e,X(0,t-.05)),h=ze(e,ae(6,t+.05)),n=G(l[0]-s[0],l[2]-s[2],l[1]-s[1]);return G(h[0]-d[0],h[2]-d[2],h[1]-d[1]).cross(n).normalize().multiplyScalar(-1)},At=e=>{let t=0,o=1;for(let s=0;s<24;s++){let l=(t+o)/2;de(4,l)[0]<e?t=l:o=l}return(t+o)/2},be=.027,De=(e,t,o=be)=>{let s=ze(e,t),l=mt(e,t);return G(s[0]-l.x*o,s[2]-l.y*o,X(.004,s[1]-l.z*o))},Ee=e=>{let t=0,o=1;for(let s=0;s<24;s++){let l=(t+o)/2;de(6,l)[0]<e?t=l:o=l}return de(6,(t+o)/2)},Fa=-.0605,ne={x:.48,w:.05,y:.058,t:.0175},Hs=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],qs=ne.y+ne.t+.018;function Gr(e=!1){let{put:t,index:o,mesh:s}=Fo(G(1,1,1),e,900),[l,d]=Le.c,[h,n]=Le.axis,g=(a,x)=>x?G(a.x*h-a.z*n,a.y,a.x*n+a.z*h):G(l+a.x*h-a.z*n,.02+a.y,d+a.x*n+a.z*h),w=(a,x,p,i,S)=>S?o.push(a,p,x,a,i,p):o.push(a,x,p,a,p,i),m=(a,x)=>a*20+x,b=(a,x,p=0)=>{let i=X(0,ae(1,(Ee(X(-1.2,ae(1.2,a)))[2]-x)/.2)),S=x<ne.y-.01?.3*X(0,1-X(0,me(me(a)-ne.x)-ne.w)/.07):0,k=.26*X(0,ae(1,(me(a)-.8)/.25));return X(.25,1-.38*i-S-k*(.4+.6*i))},r=e?26:46,f=.0062;for(let a of[1,-1])for(let x=0;x<6;x++)for(let p of[0,1]){let i=e?[0,.5,1]:[0,.33,.67,1],S=[],k=p?[...i.map(c=>[c,-be-f*.8*(1-c),0]),[1,-be-f*.8,1]]:[[0,-.001,1],[0,f-.0014,1],...i.map(c=>[c+(c?0:.02),f*(1-c),0])];for(let[c,y,u]of k){let N=[];for(let z=0;z<=r;z++){let R=z/r,B=R,q=ae(6,x+c),$=ze(B,q),F=mt(B,q),K=ae(1,ae(B,1-B)*14),C=p?y:y*K,O=G($[0]+F.x*C,$[2]+F.y*C,X(p?.003:0,$[1]+F.z*C)),W=G(0,1,0).addScaledVector(F,-F.y).normalize(),T=p?u?W.clone():F.clone().multiplyScalar(-1):u?W.clone().multiplyScalar(-1).addScaledVector(F,.35):F.clone();T.normalize(),O.z*=a,T.z*=a;let H=$[0],U=(c-.5)*2,E=ft(...de(x+1,B).map((M,V)=>M-de(x,B)[V]))/2;N.push(t(g(O),g(T,1),[H,U*E,u?1:0,m(p?Ra:Aa,x+(a<0?6:0))],[E,1,1.2,p?b(H,$[2])*(u?.62:1):u?.5:1]))}S.push(N)}for(let c=0;c+1<S.length;c++){if(!p&&c===1)continue;let y=p&&c===S.length-2?a>0:a>0!=!!p;for(let u=0;u<r;u++)w(S[c][u],S[c+1][u],S[c+1][u+1],S[c][u+1],y)}}function _(a,x,p,i,S,{r:k=.004,caps:c=[1,1],shade:y=()=>1,h:u=null}={}){let N=e?1:2,z=4*(N+1),R=[],B=[];for(let O=0;O<=x;O++)B.push(p(O/x));let q=0,$=B.map(([O,W],T)=>{let H=B[X(0,T-1)][0],U=B[ae(x,T+1)][0],E=U.clone().sub(H).normalize(),M=W.clone().addScaledVector(E,-W.dot(E)).normalize();return[O,E,M,E.clone().cross(M)]}),F=B.reduce((O,W,T)=>O+(T?W[0].distanceTo(B[T-1][0]):0),0),K=(O,W)=>{let[T,H,U,E]=$[O],[M,V]=u?u(O/x):[i,S],P=[],j=ae(k,M*.8,V*.8),I=W?j*.45:0;for(let Z=0;Z<4;Z++)for(let oe=0;oe<=N;oe++){let D=(Z+oe/N)*$e/2,te=[1,-1,-1,1][Z],ve=[1,1,-1,-1][Z],ie=Oe(D),se=ye(D),he=te*(M-j-I)+ie*j,ce=ve*(V-j-I)+se*j,xe=T.clone().addScaledVector(U,he).addScaledVector(E,ce),pe=U.clone().multiplyScalar(ie).addScaledVector(E,se).addScaledVector(H,W*.8).normalize();P.push(t(g(xe),g(pe,1),[q-F/2,he,ce,a],[M,V,F/2,y(xe,pe)]))}return P},C=ae(.0035,F/x*.3);for(let O=0;O<=x;O++)if(O&&(q+=B[O][0].distanceTo(B[O-1][0])),O===0&&c[0])R.push(K(0,-1)),$[0][0]=$[0][0].clone().addScaledVector($[0][1],C),R.push(K(0,0));else if(O===x&&c[1]){let W=$[x][0].clone();$[x][0]=W.clone().addScaledVector($[x][1],-C),R.push(K(x,0)),$[x][0]=W,R.push(K(x,1))}else R.push(K(O,0));for(let O=0;O+1<R.length;O++)for(let W=0;W<z;W++)w(R[O][W],R[O][(W+1)%z],R[O+1][(W+1)%z],R[O+1][W]);for(let O of[0,1])if(c[O]){let W=R[O?R.length-1:0],[T,H]=$[O?x:0],U=H.clone().multiplyScalar(O?1:-1),E=t(g(T),g(U,1),[(O?1:-1)*F/2,0,0,a],[i,S,F/2,y(T,U)]);for(let M=0;M<z;M++)O?o.push(E,W[M],W[(M+1)%z]):o.push(E,W[(M+1)%z],W[M])}}let v=G(0,0,1),A=G(0,1,0);{let a=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=a.length-1,p=k=>{let c=ae(x-1e-6,k*x),y=Yt(c),u=c-y,N=R=>a[X(0,ae(x,R))];return[0,1].map(R=>Ts(N(y-1)[R],N(y)[R],N(y+1)[R],N(y+2)[R],u))},i=k=>.026+.012*X(0,ae(1,(me(k)-.8)/.3)),S=k=>{let c=p(X(0,k-.01)),y=p(ae(1,k+.01)),u=ft(y[0]-c[0],y[1]-c[1]);return[-(y[1]-c[1])/u,(y[0]-c[0])/u]};_(m(Ms,0),e?40:70,k=>{let c=p(k),y=S(k),u=i(c[0]);return[G(c[0]+y[0]*u,c[1]+y[1]*u,0),v]},.0175,.03,{r:.006,h:k=>[.0175+.002*X(0,me(k-.5)*2-.93)/.07,i(p(k)[0])]});for(let k of[1,-1])_(m(Ms,k>0?1:2),9,c=>{let y=k>0?1:0,u=c*5.9+.05,N=ze(y,u);return[G(N[0]-k*(.04-.006*c),N[2]+.012*(1-c),0),v]},.023,.016,{r:.004,shade:c=>b(c.x,c.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((a,x)=>{let p=At(a);_(m(Rs,x),e?18:30,i=>{let S=i*2-1,k=me(S)*5.88,c=De(p,k,be+.0085);if(k<.9){let y=De(p,.9,be+.0085);c.y=X(c.y,y.y)}return c.z*=Na(S)||1,me(S)<.02&&(c.z=0),[c,G(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:i=>b(i.x,i.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([a,x],p)=>{let i=S=>-.0585+.078*S*S+.002*ye(p*2.1);_(m(Ba,p),e?6:12,S=>{let k=(S*2-1)*x;return[G(k+.008*ye(p*3),i(k),a*(1-.1*(k/x)**2)),v]},.048,.0065,{r:.0035,shade:(S,k)=>b(S.x,S.y+.03)*(k.y<-.3?.5:1)*(1-.22*X(0,(me(S.z)-.2)/.06))})});{let a=Fa,x=e?8:9,p=1,i=[],S=y=>{let u=At(y);if(De(u,0,be).y>=a)return 0;let N=0,z=3;for(let R=0;R<22;R++){let B=(N+z)/2;De(u,B,be).y<a?N=B:z=B}return X(0,De(u,N,be).z-.002)},k=0,c=0;for(let y=0;y<1.2&&S(y)>.004;y+=.01)c=y;for(let y=0;y>-1.2&&S(y)>.004;y-=.01)k=y;for(let y=0;y<=x;y++){let u=k+(c-k)*y/x,N=S(u),z=[];for(let R=0;R<=p;R++){let B=(R/p*2-1)*N;z.push(t(g(G(u,a,B)),g(G(0,1,0),1),[u,B,0,m(Ea,0)],[X(N,.001),1,1,1]))}i.push(z)}for(let y=0;y<x;y++)for(let u=0;u<p;u++)w(i[y][u],i[y][u+1],i[y+1][u+1],i[y+1][u],!1)}{let a=e?7:10,x=.038,p=2.55,i=G(Oe(p),0,ye(p)),S=G(0,1,0),k=G(-ye(p),0,Oe(p)),c=G(-.22,-.0465+.078*.22*.22+x,-.012),y=m(Xt,5),u=(z,R,B)=>{let q=R/a*$e*2,$=S.clone().multiplyScalar(Oe(q)).addScaledVector(k,ye(q));return[c.clone().addScaledVector(i,z).addScaledVector($,B),$,q]},N=z=>.06+.042*(1-Oe(z/a*$e*2))/2;for(let z of[0,1]){let R=x-.0016*z,B=[],q=[],$=z?-1:1;for(let C=0;C<a;C++){let[O,W]=u(-.045,C,R),[T]=u(-.045+N(C),C,R),H=W.clone().multiplyScalar($);B.push(t(g(O),g(H,1),[-.045,C/a,z,y],[1,1,1,1])),q.push(t(g(T),g(H,1),[-.045+N(C),C/a,z,y],[1,1,1,1]))}let F=t(g(c.clone().addScaledVector(i,-.045)),g(i.clone().multiplyScalar(z?1:-1),1),[-.045,0,z,y],[1,1,1,1]),K=[];for(let C=0;C<a;C++){let[O]=u(-.045,C,R);K.push(t(g(O),g(i.clone().multiplyScalar(z?1:-1),1),[-.045,C/a,z,y],[1,1,1,1]))}for(let C=0;C<a;C++){let O=(C+1)%a;w(B[C],B[O],q[O],q[C],!!z),o.push(...z?[F,K[C],K[O]]:[F,K[O],K[C]])}}}for(let a of[1,-1])_(m(Rs,a>0?10:11),e?10:18,x=>{let p=(x*2-1)*.74,i=At(p),S=3,k=6;for(let y=0;y<18;y++){let u=(S+k)/2;ze(i,u)[2]<.029?S=u:k=u}let c=De(i,S,be+.021);return c.y=.029,c.z*=a,[c,A]},.0125,.0065,{r:.003,shade:x=>b(x.x,x.y)});for(let a of[1,-1]){let x=At(a*ne.x),p=4,i=6;for(let k=0;k<18;k++){let c=(p+i)/2;ze(x,c)[2]<ne.y?p=c:i=c}let S=De(x,p,be+.004).z;_(m(Os,a>0?1:0),12,k=>[G(a*ne.x,ne.y+.003*Oe((k-.5)*$e),(k*2-1)*S),G(1,0,0)],ne.w,ne.t,{r:.006,shade:(k,c)=>(c.y<-.3?.42:1)*(1-.34*X(0,(me(k.z)-.28)/.13))});for(let k of[1,-1]){let c=Ee(a*ne.x);_(m(Os,2+(a>0?2:0)+(k>0?1:0)),6,y=>{let u=y*$e/2,N=c[2]-ne.y-.012;return[G(a*ne.x,ne.y+ne.t+.004+N*(1-Oe(u))*.92,k*(S-.004-.07*(1-ye(u))+.01*y)),G(1,0,0)]},.0095,.009,{r:.003,h:y=>[.0095,.007+.009*ye(y*$e)],shade:()=>.86})}}for(let a of[1,-1]){let x=(p,i,S)=>{let k=p,c=de(6,k),y=mt(k,5.9),u=ft(y.x,y.z)||1,N=G(y.x/u,0,y.z/u);return G(c[0]+N.x*i,c[2]+S,X(.012,c[1]+N.z*i)*a)};_(m(Bs,a>0?0:1),e?30:54,p=>{let i=mt(p,5.9),S=ft(i.x,i.z)||1;return[x(p,-.0145,.0275),G(i.x/S,.12,a*i.z/S)]},.0295,.0265,{r:.007,shade:(p,i)=>{let S=i.z*a<-.3;return i.y<-.4?.5:S?.74:1}}),_(m(Ma,a>0?0:1),e?30:54,p=>{let i=mt(p,5.8),S=ft(i.x,i.z)||1;return[x(p,.0065,-.0165),G(0,1,0).addScaledVector(G(i.x/S,0,a*i.z/S),-.12)]},.0125,.0085,{r:.006,shade:(p,i)=>i.y<-.4?.72:1})}for(let[a,x,p]of[[1,.945,1.225],[-1,.93,1.262]]){let i=e?5:9,S=e?4:8,k=u=>X(.003,Ee(a*u)[1]-.03),c=(u,N)=>Ee(a*u)[2]+.03+.008*(1-N*N),y=[];for(let u=0;u<=i;u++){let N=x+(p-x)*u/i,z=[];for(let R=0;R<=S;R++){let B=R/S*2-1,q=u===0?.035*(1-B*B):.035*(1-B*B)*(1-u/i)**2;z.push(t(g(G(a*(N+q),c(N,B),B*k(N))),g(G(0,1,.06*B).normalize(),1),[a*(N+q),B*k(N),0,m(Es,a>0?0:1)],[k(N),1,1.3,1-.3*X(0,me(B)-.72)/.28]))}y.push(z)}for(let u=0;u<i;u++)for(let N=0;N<S;N++)w(y[u][N],y[u][N+1],y[u+1][N+1],y[u+1][N],a<0);_(m(Es,a>0?2:3),e?6:12,u=>{let N=u*2-1;return[G(a*(x+.035*(1-N*N)),c(x,N)-.01,N*(k(x)+.006)),A]},.0125,.007,{r:.004,shade:(u,N)=>N.y<-.3?.5:.95})}for(let a of[1,-1]){let p=Ee(.15),i=p[2]+.054,S=a*(p[1]-.016);_(m(Bs,a>0?2:3),4,c=>[G(.15+(c-.5)*.17,i+.0045,S),v],.023,.0085,{r:.005});let k=c=>{let y=(c-.5)*1.36*$e;return G(.15+.024*ye(y)*(1+.1*me(c-.5)*2),i+.052-.03*Oe(y),S)};_(m(Xt,0),e?9:16,c=>[k(c),v],.0052,.0046,{r:.0044}),_(m(Xt,1),2,c=>[G(.15,i+.008+.016*c,S),v],.0064,.0064,{r:.006})}return Hs.forEach(([a,x,p,i],S)=>_(m(Oa,S),e?9:22,k=>[G(a+(p-a)*k,qs+.002*ye(k*3.1),x+(i-x)*k),v],.015,.015,{r:.0145,shade:(k,c)=>c.y<-.5?.55:1,h:k=>{let c=X(0,ae(1,(k-.7)/.13)),y=c*c*(3-2*c),u=X(0,(k-.965)/.035);return[(.0125+.0025*ae(1,k/.08))*(1-y)+.05*y*(1-.22*u*u),.015*(1-y)+.0052*y]}})),s()}var ke=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},$a=[.17,-.92],Cs=As+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${$a.map(ke)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${ke(ne.y+ne.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${ke(ne.w)}-abs(abs(q.x)-${ke(ne.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${ke(qs)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${Hs.map(([e,t,o,s])=>`{ float f=(q.x-(${ke(e)}))/${ke(o-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${ke(t)})-(${ke(s-t)})*f)); }`).join(`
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
`;function Fs(e){let t=e.geometry,{position:o,uv:s}=t.attributes;if(s?.count!==288||o.count!==s.count)return null;let l=Array.from({length:32},()=>new J),d=new Uint8Array(32),h=new J,n=new Ne(new Float32Array(s.count*3),3);for(let v=0;v<s.count;v++){let A=Math.round(31*s.getX(v));if(A<0||A>31)return null;s.getY(v)<.99&&(l[A].add(h.fromBufferAttribute(o,v).applyMatrix4(e.matrixWorld)),d[A]++)}if(d.some(v=>v!==8))return null;let g=e.userData.tie||new J(.006,0,.06),w=new Float32Array(32),m=new J,b=0,r=0,f=0;for(let v=0;v<l.length;v++){let A=Math.max(0,(v-2)/29),L=4*A*(1-A);l[v].multiplyScalar(1/d[v]).addScaledVector(g,fo.smoothstep(A,.9,1)),v&&(h.subVectors(l[v],l[v-1]),w[v]=w[v-1]+h.length(),h.normalize(),m.addScaledVector(h,A-r),b+=h.y*(L-f)),r=A,f=L}if(Math.abs(b)<.01)return null;for(let v=0;v<s.count;v++){let A=Math.round(31*s.getX(v));n.setXYZ(v,Math.max(0,(A-2)/29),w[A],s.getY(v))}t.setAttribute("cord",n);let _=e.userData.dry?()=>({depth:0,arc:-9}):v=>{let A=1/0,L=0;for(let a=3;a<31;a++){let x=(a-2)/29,p=6.75*x*x*(1-x),i=(l[a].y-(v-.004))/p;i<A&&(A=i,L=a)}return{depth:Math.max(0,A),arc:w[L]}};return{eye:l[2],sag:m.divideScalar(b),tie:g,slack:_}}var $s=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift)-uSlack*6.75*t*t*(1.-t);
  }
`,Ds=`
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
`,fe={x:-.93,r:.0135,y:.645,sag:.085,turns:2.15,side:-1,lean:[.01,-.006]},[Zt,Jt]=yt.centre,[Bt,Mt]=yt.axis,Ws=(e,t,o)=>new J(Zt+e*Bt-t*Mt,o,Jt+e*Mt+t*Bt),Rt=(e,t,o)=>new J(Le.c[0]+e*Le.axis[0]-t*Le.axis[1],.02+o,Le.c[1]+e*Le.axis[1]+t*Le.axis[0]);function Da(e=.086){let t=(fe.y+1.25)/2.126,o=fe.lean[0]*t,s=fe.side*yt.middle+fe.lean[1]*t,l=e*(1-.045*t)*.985+fe.r*.82,d=Ee(fe.x),h=Rt(fe.x+.025,d[1]-.01,d[2]+.05),n=(h.x-Zt)*Bt+(h.z-Jt)*Mt,g=-(h.x-Zt)*Mt+(h.z-Jt)*Bt,w=Math.atan2(g-s,n-o),m=Math.hypot(n-o,g-s),b=Math.acos(Math.min(1,l/m));for(let r of[w+b,w-b]){let f=o+l*Math.cos(r),_=s+l*Math.sin(r);if((f-n)*Math.sin(r)-(_-g)*Math.cos(r)>0)return{s:o,t:s,R:l,a0:r,at:Ws(f,_,fe.y)}}return{s:o,t:s,R:l,a0:w,at:Ws(o+l*Math.cos(w),s+l*Math.sin(w),fe.y)}}function Xr(e=.086){let t=p=>Ee(p),o=Da(e),s=fe.r,l=[],d=t(-1.02),h=t(-.99),n=t(fe.x+.025);l.push(Rt(-1.03,.1,d[2]+.01),Rt(-.985,.18,h[2]+.046),Rt(fe.x+.025,n[1]-.01,n[2]+.05));let g=l[2],w=o.at;for(let p=3;p<32;p++){let i=(p-2)/29,S=g.clone().lerp(w,i);S.y-=fe.sag*4*i*(1-i)*(1-.35*i),l.push(S)}let m=new Float32Array(288*3),b=new Float32Array(288*3),r=new Float32Array(288*2),f=[],_=new J,v=new J,A=new J,L=new J,a=new J(0,1,0);for(let p=0;p<32;p++){_.subVectors(l[Math.min(31,p+1)],l[Math.max(0,p-1)]).normalize(),a.addScaledVector(_,-a.dot(_)).normalize(),A.crossVectors(_,a),v.copy(a);for(let i=0;i<9;i++){let S=i/8*Math.PI*2,k=p*9+i;L.copy(v).multiplyScalar(Math.cos(S)).addScaledVector(A,Math.sin(S)),m.set([l[p].x+L.x*s,l[p].y+L.y*s,l[p].z+L.z*s],k*3),b.set([L.x,L.y,L.z],k*3),r.set([p/31,i/8],k*2)}}for(let p=0;p<31;p++)for(let i=0;i<8;i++){let S=p*9+i,k=S+1,c=S+9,y=S+10;f.push(S,c,k,k,c,y)}let x=new ut;return x.setAttribute("position",new Ne(m,3)),x.setAttribute("normal",new Ne(b,3)),x.setAttribute("uv",new Ne(r,2)),x.setIndex(f),x.computeBoundingSphere(),x}var re={c:{value:new J(0,.02,0)},axis:{value:new Pe(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1},Is={value:0};function oi(e,t={value:.02}){re.level=t,e.then(o=>{re.c.value.set(o.center[0],.02,o.center[1]);let s=0,l=[1,0];for(let d of o.polygon)for(let h of o.polygon){let n=h[0]-d[0],g=h[1]-d[1],w=n*n+g*g;w>s&&(s=w,l=[n,g])}re.axis.value.set(l[0],l[1]).normalize(),re.ready=!0}).catch(()=>{})}var tt=e=>2*Math.PI/e;function si(e,t=re.level.value){Is.value=e,re.heave.value=t-.02+.02*Math.sin(e*tt(4.3))+.008*Math.sin(e*tt(3.1)+1.3),re.roll.value=.021*Math.sin(e*tt(4.7)+.7)+.009*Math.sin(e*tt(3.3)),re.pitch.value=.012*Math.sin(e*tt(3.9)+2)+.005*Math.sin(e*tt(5)+.4)}function ai(e,t,o){t.updateWorldMatrix(!0,!1);let s=o&&Fs(t),l={value:t.matrixWorld.clone().invert()},d=e.onBeforeCompile;e.onBeforeCompile=h=>{if(d&&d.call(e,h),Object.assign(h.uniforms,{uBoatC:re.c,uBoatAxis:re.axis,uBoatHeave:re.heave,uBoatRoll:re.roll,uBoatPitch:re.pitch,uBoatInv:l}),s){let g=s.slack(re.level.value);Object.assign(h.uniforms,{uEye:{value:s.eye},uSag:{value:s.sag},uTie:{value:s.tie},uSlack:{value:g.depth},uWetArc:{value:g.arc},uLineTime:Is})}o||Object.assign(h.uniforms,{uBoatSea:re.level,uWoodTile:qe,uBoatLow:gt,uBoatNone:Ae});let n=s?"varying vec3 vLay; uniform float uWetArc, uLineTime;":o?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";h.vertexShader=n+(s?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie; uniform float uSlack;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${s?$s:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          { vec3 nB=mat3(modelMatrix)*normal; vPlank=vec3(dot(nB.xz,uBoatAxis),nB.y,dot(nB.xz,across)); }
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),h.fragmentShader=n+(o?"":$o+Cs)+h.fragmentShader.replace("#include <opaque_fragment>",(s?Ds:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(s?"mooring":o?"rope":"hull-brushed")}function fi(e,t,o,s,l,d){let h=e.position,n=e._root3q,g=s.elements,w=h.array,m=n.array;if(!(w instanceof Int16Array&&h.normalized&&m instanceof Int16Array))return()=>null;let b=h.isInterleavedBufferAttribute?h.data.stride:h.itemSize,r=h.offset||0,f=o.x/32767,_=o.y/32767,v=o.z/32767,A=g[0]/32767,L=g[5]/32767,a=g[10]/32767,x=l<=2.04?[2.04]:[1,4,8];function p(i,S,k,c,y,u,N){for(let z=i;z<S;z++){let R=t[z],B=t[z+1];if(R===B)continue;let q=m[R*4+3]*(8/32767);if(!q)continue;let $=g[12]+m[R*4]*A,F=g[13]+m[R*4+1]*L,K=g[14]+m[R*4+2]*a,C=(m[4*R]+32768>>11)*32+(m[4*R+2]+32768>>11),O=k[C];if(!O){O=new Float64Array(2+x.length*4);for(let P=0;P<O.length;P+=2)O[P]=1/0,O[P+1]=-1/0;k[C]=O,O.number=c.push(O)-1}N[z-i]=O.number,y[0]=Math.min(y[0],$),y[2]=Math.min(y[2],K),u[0]=Math.max(u[0],$),u[2]=Math.max(u[2],K);let W=0,T=0,H=0,U=0,E=0,M=0;for(let P=R*b+r,j=B*b+r;P<j;P+=b){let I=w[P],Z=w[P+2];W=Math.min(W,I),T=Math.max(T,I),H=Math.min(H,Z),U=Math.max(U,Z);let oe=w[P+1];E=Math.min(E,oe),M=Math.max(M,oe)}let V=_*Math.min(1,q);O[0]=Math.min(O[0],F+E*V),O[1]=Math.max(O[1],F+M*V);for(let P=0;P<x.length;P++){let j=Math.min(q,x[P]),I=2+P*4;O[I]=Math.min(O[I],$+W*f*j),O[I+1]=Math.max(O[I+1],$+T*f*j),O[I+2]=Math.min(O[I+2],K+H*v*j),O[I+3]=Math.max(O[I+3],K+U*v*j)}}}return(i,S)=>{let k=[],c=x.map(()=>[]),y=[1/0,0,1/0],u=[-1/0,0,-1/0],N=new Uint16Array(S-i);p(i,S,[],k,y,u,N);for(let z of k)for(let R=0;R<x.length;R++){let B=new po,q=2+R*4;B.min.set(z[q]-.39,z[0]-.19,z[q+2]-.39),B.max.set(z[q+1]+.39,z[1]+.02,z[q+3]+.39),c[R].push(B)}return{min:y,max:u,groups:c,knobs:d,tileOf:N}}}var Ps=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),Gs={path_shale:.08,path_grass:.07,rod_fittings:.08},ht=[],ot=new mo;function pi(e){return ht.length=0,e.traverse(t=>{t.isMesh&&(Gs[t.name]||t.userData.within)&&ht.push(t)}),ht}function Ia(e,t,o){let s=e.geometry;return s.boundingSphere||s.computeBoundingSphere(),ot.copy(s.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(ot.center.x-t.x,ot.center.z-t.z)-ot.radius>e.userData.within:ot.center.distanceTo(t)-ot.radius>Gs[e.name]*o}function mi(e,t,o,s=()=>null,l=()=>[],d=null,h=()=>null,n=()=>null){let g=new st,w=new $t,m=[],b=new st,r=new $t,f=new J,_=new Pe,v=0,A=[];function L(u,N,z,R){let B=A[v-1]||={at:new st().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return N&&B.look&&B.at.equals(u)&&B.block===z&&B.bank===R&&(!z||z.solid)||(B.n++,B.at.copy(u),B.look=N,B.block=z,B.bank=R),B.n}let a=jo(new st),x=new Map;function p(u,N){if(!u||!N)return u||N||null;let z=x.get(N);return(!z||z.bank!==u)&&x.set(N,z={bank:u,hides:R=>u.hides(R)||N.hides(R)}),z}function i(){for(;m.length;)m.pop().isolaOccluded=!1}function S(u,N=!1){if(d)for(let z of d.bodies)z.mesh.isolaRanges=!N&&u>0&&z.shown?.[u-1]||null;for(let z of t)z.mesh.isolaRanges=u>0&&z.runs?.[u-1]?.live?z.runs[u-1]:null}let k=e.onBeforeRender,c=e.onAfterShadows,y=e.onAfterRender;return e.onBeforeRender=function(u,N,z){k.apply(this,arguments),v++;let R=o.bladeView!==!1&&!o.lodRangeOff&&z.isPerspectiveCamera&&!z.isArrayCamera;R&&w.setFromProjectionMatrix(g.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));let B=R&&o.houseHides!==!1?s(z):null,q=R&&o.bankHides!==!1?n(z):null,$=p(q,B),F=o.bankBodies!==!1&&q?.things||null,K=R&&d?h(z):null,C=L(g,R,B,q);for(let T of t){let{mesh:H,c:U,width:E}=T;if(!U.cells)continue;let M=(T.runs||=[])[v-1]||={starts:new Int32Array(U.cells.first.length),counts:new Int32Array(U.cells.first.length),count:0,live:!1};if(M.live=!o.lodRangeOff,!M.live||!H.visible||H.isolaOccluded)continue;let V=U.cells.groups[E];(M.sight!==C||M.boxes!==V||M.culled!==H.frustumCulled||!Go(M.pass,T.pass))&&(Ko(T,V,R&&H.frustumCulled?w:null,H.frustumCulled?$:null,M),M.sight=C,M.boxes=V,M.culled=H.frustumCulled,M.pass=T.pass),!M.count&&R&&H.frustumCulled&&(H.isolaOccluded=!0,m.push(H))}let O=null;if(d)for(let T of d.bodies){let{mesh:H}=T,U=T.shown||=[];R&&T.frame&&T.frame!==O&&(O=T.frame,r.setFromProjectionMatrix(b.copy(T.frame).invert().premultiply(g)),u?.getDrawingBufferSize&&o.roomLevels!==!1?(f.setFromMatrixPosition(z.matrixWorld).applyMatrix4(T.frame),f.grain=Uo.px/(.5*z.projectionMatrix.elements[5]*u.getDrawingBufferSize(_).y)):f.grain=0),R&&H.userData.early&&H.visible&&H.onBeforeRender(u,N,z);let E=R&&o.bodyRuns!==!1&&H.visible&&!H.isolaOccluded?d.pass(T,v-1,T.frame?r:w,T.indoors?K:p(T.frame||Ps(H)?null:F,T.house&&B?.solid?o.houseSelf===!1?null:B.self||null:B),T.frame?f:null,K||B&&!B.solid?0:C):null;U[v-1]=E,E&&!E.count&&(H.isolaOccluded=!0,m.push(H))}if(R&&ht.length&&u?.getDrawingBufferSize&&o.faint!==!1){f.setFromMatrixPosition(z.matrixWorld);let T=.5*Math.abs(z.projectionMatrix.elements[5])*(u.getRenderTarget()?.height||u.getDrawingBufferSize(_).y);for(let H of ht)H.visible&&!H.isolaOccluded&&Ia(H,f,T)&&(H.isolaOccluded=!0,m.push(H))}let W=p(F,B?.solid?B:null);if(W)for(let{mesh:T,drift:H}of l())(W===B||!Ps(T))&&T.visible&&!T.isolaOccluded&&T.geometry.boundingBox&&W.hides(a.local(T,H))&&(T.isolaOccluded=!0,m.push(T));S(v,!0)},e.onAfterShadows=function(){i(),S(v),c&&c.apply(this,arguments)},e.onAfterRender=function(){y&&y.apply(this,arguments),v=Math.max(0,v-1),S(v)},()=>{i(),v=0,S(0)}}function di(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,w])=>w.isInterleavedBufferAttribute||w.isInstancedBufferAttribute||w.isGLBufferAttribute||!w.array||w.count!==o))return e;let s=t.map(([,w])=>({bytes:new Uint8Array(w.array.buffer,w.array.byteOffset,w.array.byteLength),size:w.itemSize*w.array.BYTES_PER_ELEMENT})),l=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),d=l.length-1,h=new(o>65535?Uint32Array:Uint16Array)(o),n=[],g=(w,m)=>{for(let{bytes:b,size:r}of s)for(let f=0,_=w*r,v=m*r;f<r;f++)if(b[_+f]!==b[v+f])return!1;return!0};for(let w=0;w<o;w++){let m=2166136261;for(let{bytes:r,size:f}of s)for(let _=w*f,v=_+f;_<v;_++)m=Math.imul(m^r[_],16777619);let b=(m^m>>>15)&d;for(;l[b]>=0&&!g(w,n[l[b]]);)b=b+1&d;l[b]<0&&(l[b]=n.length,n.push(w)),h[w]=l[b]}if(n.length>o*.9)return e;for(let[w,m]of t){let b=new m.array.constructor(n.length*m.itemSize);n.forEach((r,f)=>b.set(m.array.subarray(r*m.itemSize,(r+1)*m.itemSize),f*m.itemSize)),e.setAttribute(w,new Ne(b,m.itemSize,m.normalized))}return e.setIndex(new Ne(h,1)),e}var Pa=2.823529411764706,Ga=2,Ka=130,Qt=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Ks(e,t,o=0,s=65536){let{nb:l,cnt:d,pat:h,root:n,phase:g,pos:w,hf:m,col:b}=e,r=new Uint32Array(l+1),f=new Map,_=new Map;for(let i=0;i<l;i++)r[i+1]=r[i]+d[i];let v=i=>h[i]*16+d[i],A=(i,S)=>(i+512)*1024+S+512,L=i=>[n[i*3]*1,n[i*3+2]*.68];for(let i=0;i<l;i++)if(g[i]<t){let[S,k]=L(i),c=A(Math.floor(S/256),Math.floor(k/256)),y=f.get(c);y||f.set(c,y=[]),y.push(i),y=_.get(v(i)),y||_.set(v(i),y=[]),y.push(i)}let a=new Float32Array(l);for(let i=0;i<l;i++)if(g[i]<t){let S=255;for(let k=r[i];k<r[i+1];k++)S=Math.min(S,m[k*4]);a[i]=S*Pa}let x=(i,S,k)=>{let c=n[i*3+1]*.033,y=Math.floor(S/256),u=Math.floor(k/256),N=0,z=0;for(let R=y-1;R<=y+1;R++)for(let B=u-1;B<=u+1;B++)for(let q of f.get(A(R,B))||[]){if(a[q]>600)continue;let $=n[q*3]*1-S,F=n[q*3+2]*.68-k,K=1/($*$+F*F+900);N+=K*(n[q*3+1]*.033-a[q]),z+=K}return z?c-N/z:0},p=0;for(let i=0;i<l;i++){if(g[i]<t||g[i]>=s)continue;let[S,k]=L(i),c=Qt(o+i),y=Qt(o+i+1540483477),u=c*6.283185307179586,N=380+380*y,z=S+N*Math.cos(u),R=k+N*Math.sin(u),B=v(i),q=-1,$=1/0,F=Math.floor(z/256),K=Math.floor(R/256),C=x(i,S,k);if(C>Ka)continue;for(let M=0;M<=3&&(M-1)*256<$;M++)for(let V=F-M;V<=F+M;V++)for(let P=K-M;P<=K+M;P++)if(Math.max(Math.abs(V-F),Math.abs(P-K))===M)for(let j of f.get(A(V,P))||[]){if(v(j)!==B)continue;let I=Math.hypot(n[j*3]*1-z,n[j*3+2]*.68-R)+Ga*Math.abs(a[j]-C);I<$&&($=I,q=j)}if(q<0){let M=_.get(B);if(!M)continue;q=M[Math.floor(y*M.length)]}let O=(Qt(o+i+461845907)-.5)*.9,W=Math.cos(O),T=Math.sin(O),H=r[i]*4,U=r[q]*4,E=d[i]*4;for(let M=0;M<E;M+=4){let V=w[U+M],P=w[U+M+2];w[H+M]=Math.round(W*V+T*P),w[H+M+1]=w[U+M+1],w[H+M+2]=Math.round(W*P-T*V),m[H+M]=m[U+M],b[H+M]=b[U+M],b[H+M+1]=b[U+M+1],b[H+M+2]=b[U+M+2]}p++}return p}var wi="ISOLA_meadow_codec",ja=843271497,to=11,Ot=1<<to,js=1<<23,Et=64,oo=Et+88,Ua=0,Va=1,Xa=11,Ya=12,Za=13,Ja=14,Qa=24,Ys=32,Zs=Ys+128,Js=Zs+64,Qs=Js+48,Us=Qs+8;var Vs=e=>e>>>1^-(e&1),en=255/720,ea=8192,yi=32768,tn=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Tt(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function qt(e,t,o,s){return Math.round((o-(e[t]+e[t+1])*.5)*s)}function Ht(e,t,o,s,l){let d=qt(e,t,o,l),h=o-.5-d*s,n=o+.5-d*s,g=h>e[t]?h:e[t],w=n<e[t+1]?n:e[t+1];return g<w?(e[t]=g,e[t+1]=w,!0):(e[t]=h,e[t+1]=n,!1)}var on=(e,t)=>e>>t&1&&e>>t+1===0;function eo(e,t,o,s,l,d,h){let n=new Float64Array(2),g=!1;for(let w=0;w<o;w++){if(on(h,w))continue;if(!g){Tt(n,0,e[(t+w)*4+s]),g=!0;continue}let m=e[(t+w)*4+s],b=qt(n,0,m,d),r=Math.round(b*l+n[0]),f=Math.round(b*l+n[1]);if(m!==r&&(m!==f||f===r)||!Ht(n,0,m,l,d))return 0}return 1}function sn(e,t,o){let s=255;for(let d=0;d<o;d++)e[(t+d)*4]<s&&(s=e[(t+d)*4]);let l=0;for(let d=0;d<o;d++)e[(t+d)*4]===s&&(l|=1<<d);return l}function an(e,t,o,s){let{nb:l,cnt:d,pat:h,root:n}=o,g=0,w=0,m=0;for(let r=0;r<l;r++){if(s.upTo&&o.phase[r]>=s.upTo)continue;let f=d[r]=e.res(Ua,8,d[r]);h[r]=e.res(Va+(f<9?f:9),0,h[r]),g=n[r*3]=e.res(Xa,g,n[r*3]),w=n[r*3+1]=e.res(Ya,w,n[r*3+1]),m=n[r*3+2]=e.res(Za,m,n[r*3+2])}let b=new Uint32Array(l+1);for(let r=0;r<l;r++)b[r+1]=b[r]+d[r];Xs(e,o,s,b,!0),t&&Xs(t,o,s,b,!1)}function Xs(e,t,o,s,l){let{nb:d,cnt:h,pat:n,phase:g,pos:w,hf:m,col:b}=t,r=e.enc,f=o.w,_=o.cw,v=o.cs,A=[o.step[0],o.step[2],o.step[1]],L=A.map(u=>1/u),a=new Float64Array(24),x=new Float64Array(32),p=new Float64Array(6),i=new Float64Array(3),S=[];for(let u of Object.keys(f)){let N=new Float64Array(256);f[u].forEach((z,R)=>{z&&z.forEach((B,q)=>B.forEach(($,F)=>{N[(R*4+q)*8+F]=$}))}),S[u]=N}let k=128,c=128,y=128;for(let u=0;u<d;u++){if(g[u]<ea!==l)continue;let N=s[u],z=h[u],R=n[u],B=R===0&&z===8?0:1,q=S[R],$=_[R],F=e.res(Ja+(z<9?z:9),3,r?sn(m,N,z):0),K=e.res(Qa+B,5,r?eo(w,N,z,0,A[0],L[0],F)|eo(w,N,z,1,A[1],L[1],F)<<1|eo(w,N,z,2,A[2],L[2],F)<<2:0),C=0,O=0,W=0,T=!1;for(let E=0;E<z;E++){let M=(N+E)*4,V=F>>E&1,P=V&&F>>E+1===0,j=Ys+(B*8+(E<7?E:7))*8;if(P)w[M]=e.res(j+6,-C,w[M]),w[M+2]=e.res(j+6,-W,w[M+2]),w[M+1]=e.res(j+6,-O,w[M+1]);else{if(E===0)i[0]=0,i[1]=0,i[2]=0;else if(q){let D=a[0],te=a[1],ve=a[2],ie=E*32;for(let se=1;se<E;se++){let he=x[se*4],ce=x[se*4+1],xe=x[se*4+2],pe=q[ie+se-1],Te=q[ie+8+se-1];D+=pe*he-Te*xe,ve+=pe*xe+Te*he,te+=q[ie+16+se-1]*ce+q[ie+24+se-1]*x[se*4+3]}i[0]=D,i[1]=te,i[2]=ve}else i[0]=a[(E-1)*3],i[1]=a[(E-1)*3+1],i[2]=a[(E-1)*3+2];for(let D=0;D<3;D++){let te=M+D;if(T&&K>>D&1){let ve=A[D],ie=e.res(j+3+D,qt(p,D*2,i[D],L[D]),r?qt(p,D*2,w[te],L[D]):0),se=ie*ve+p[D*2],he=ie*ve+p[D*2+1],ce=Math.round(se),xe=Math.round(he);if(ce===xe)w[te]=ce;else{let pe=(ce+.5-se)/(he-se),Te=pe<0?0:pe>=1?7:Math.floor(pe*8);w[te]=ce+e.res(Qs+Te,0,w[te]-ce)}}else w[te]=e.res(j+D,Math.round(i[D]),w[te])}}let I=w[M],Z=w[M+1],oe=w[M+2];if(a[E*3]=I,a[E*3+1]=Z,a[E*3+2]=oe,E){let D=I-a[0],te=oe-a[2];x[E*4]=D,x[E*4+1]=Z-a[1],x[E*4+2]=te,x[E*4+3]=Math.sqrt(D*D+te*te)}V&&(C+=I,O+=Z,W+=oe),!P&&(T?(K&1&&Ht(p,0,I,A[0],L[0]),K&2&&Ht(p,2,Z,A[1],L[1]),K&4&&Ht(p,4,oe,A[2],L[2])):(Tt(p,0,I),Tt(p,2,Z),Tt(p,4,oe),T=!0))}let H=-1;for(let E=0;E<z;E++){let M=(N+E)*4,V=F>>E&1,P=Zs+(B*8+(E<7?E:7))*4,j;if(V&&H>=0)j=e.res(P,H,m[M]);else{let I=-1,Z=-1;for(let D=E-1;D>=0;D--){let te=m[(N+D)*4];if(te>0&&te<255){I=D;break}Z<0&&(Z=D)}let oe=I>=0?1:2;if(I<0&&(I=Z),I>=0){let D=Math.round(m[(N+I)*4]+en*(a[E*3+1]-a[I*3+1]));D=D<0?0:D>255?255:D,j=e.res(P+oe,D,m[M])}else j=e.res(P+3,0,m[M])}m[M]=j,V&&H<0&&(H=j)}let U=N*4;for(let E=0;E<z;E++){let M=(N+E)*4,V=B*8+(E<7?E:7),P=Js+V*3,j=$&&$[E],I,Z,oe;if(E===0)I=c,Z=k,oe=y;else if(j){let he=b[U],ce=b[U+1],xe=b[U+2],pe=j[0],Te=j[1],ao=j[2];Z=he+pe[E-1],I=ce+Te[E-1],oe=xe+ao[E-1];for(let Ie=1;Ie<E;Ie++){let Ft=U+Ie*4;Z+=pe[Ie-1]*(b[Ft]-he),I+=Te[Ie-1]*(b[Ft+1]-ce),oe+=ao[Ie-1]*(b[Ft+2]-xe)}}else Z=b[M-4],I=b[M-3],oe=b[M-2];let D=e.res(P+1,Math.round(I),b[M+1]),te=D-I,ve=v[V],ie=e.res(P,Math.round(Z+ve[0]*te),b[M]),se=e.res(P+2,Math.round(oe+ve[1]*te),b[M+2]);b[M]=ie,b[M+1]=D,b[M+2]=se,E===0&&(k=ie,c=D,y=se)}}}function bi(e){let t=0,o=()=>{let h=0,n=0,g;do g=e[t++],h+=(g&127)*2**n,n+=7;while(g&128);return h},s=new Uint32Array(Us*oo),l=new Uint8Array(Us*Ot),d=o();for(let h=0;h<d;h++){let n=o(),g=o(),w=0,m=0;for(let b=0;b<g;b++){w+=o();let r=o();s[n*oo+w]=r|m<<16,l.fill(w,n*Ot+m,n*Ot+m+r),m+=r}}return{fc:s,lut:l}}var Ct=class{constructor(t,o,s){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=s,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let s=this.x,l=s&Ot-1,d=this.lut[t<<to|l],h=this.fc[t*oo+d];if(s=(h&65535)*(s>>>to)+l-(h>>>16),s<js){let w=this.buf;do s=(s<<8|w[this.p++])>>>0;while(s<js)}if(this.x=s,d<Et)return o+Vs(d);let n=d-Et,g=n>>2;return o+Vs(((4|n&3)<<g|this.raw(g))+Et-4)}};function _i(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==ja)throw new Error("meadow codec: not a packed meadow (or an older one)");let s=o.getUint32(4,!0),l=JSON.parse(new TextDecoder().decode(t.subarray(8,8+s)));return l.body=8+s,l}function nn(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Si(e,t,o,s,l,d=!1){let h=nn(o.nb,o.nv);for(let n=0;n<o.nb;n++)h.phase[n]=tn(o.b0+n);return an(new Ct(e,s.rans,s.bits),l?new Ct(e,l.rans,l.bits):null,h,t),d&&!l&&Ks(h,ea,o.b0,d===!0?65536:d),rn(h)}var ki={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function rn(e){let{nb:t}=e,o=new Int16Array(t*4),s=new Uint16Array(t*2),l=new Uint8Array(t*4),d=new Uint8Array(t*4);for(let h=0;h<t;h++)o[h*4]=e.root[h*3],o[h*4+1]=e.root[h*3+1],o[h*4+2]=e.root[h*3+2],s[h*2]=e.phase[h],l[h*4]=e.cnt[h],d[h*4]=e.pat[h];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:s.buffer,count:l.buffer,pattern:d.buffer}}function zi(e,t,o,s){let l=t instanceof Uint8Array?t:new Uint8Array(t),d=e.body+e.tablesLength+s.a,h={rans:l.subarray(d,d+s.aRans),bits:l.subarray(d+s.aRans,d+s.aRans+s.aBits)},n=null;if(o){let g=o instanceof Uint8Array?o:new Uint8Array(o);n={rans:g.subarray(s.b,s.b+s.bRans),bits:g.subarray(s.b+s.bRans,s.b+s.bRans+s.bBits)}}return{a:h,b:n}}function Li(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}var Wt=8,so=6,cn=1.8,ln=14,fn=.36,ta=2.8,pn=.4;function Ai({groundY:e,every:t=pn,radius:o=.7,fade:s=ta}){let l=Array.from({length:Wt},()=>new He(0,0,-1e4,0)),d={uPart:{value:l},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new He(1,1,-1,-1)}},h=Array.from({length:so},()=>({v:new He,who:null,on:!1,age:9,from:0,force:0}));d.uBirdMark={value:h.map(L=>L.v)},d.uBirdMarkBox={value:new He(1e9,1e9,-1e9,-1e9)};let n=-1e9,g=NaN,w=NaN,m=NaN,b=!1;function r(L){if(b)for(let a of h)a.on&&a.who===L&&(a.on=!1,a.age=0,a.from=a.v.z)}function f(L,a,x,p,i=1){if(Math.hypot(a-g,x-w)>ln){r(L);return}let S=null,k=null;for(let y of h)y.who===L&&y.v.z>0&&Math.hypot(y.v.x-a,y.v.y-x)<.3*p&&(!S||y.on)&&(S=y),!y.on&&(!k||y.v.z<k.v.z)&&(k=y);if(S?.on)return;r(L);let c=S||k;c&&(c!==S&&c.v.set(a,x,0,p),c.who=L,c.on=b=!0,c.age=0,c.force=i)}function _(L){let a=d.uBirdMarkBox.value;if(a.set(1e9,1e9,-1e9,-1e9),!!b){b=!1;for(let x of h){x.age+=L;let p=x.v;if(x.on)p.z+=(x.force*(1+.35*Math.exp(-x.age/.15))-p.z)*(1-Math.exp(-L/.065));else{let i=Math.min(1,x.age/cn);p.z=x.from*(1-i*i*(3-2*i))}if(p.z<.002&&!x.on){p.z=0;continue}b=!0,a.x=Math.min(a.x,p.x-p.w),a.y=Math.min(a.y,p.y-p.w),a.z=Math.max(a.z,p.x+p.w),a.w=Math.max(a.w,p.y+p.w)}}}let v=()=>{for(let L of l)L.set(0,0,-1e4,0);n=-1e9};function A(L,a){d.uPartNow.value=a;let x=Math.min(.1,Math.max(0,a-m))||0;if(m=a,Math.hypot(L.x-g,L.z-w)>2.5&&v(),g=L.x,w=L.z,_(x),L.y-e(L.x,L.z)>2.6)l[0].w=0;else{if(a-n>t&&l[0].w>0&&Math.hypot(L.x-l[1].x,L.z-l[1].y)>.05){for(let i=Wt-1;i>1;i--)l[i].copy(l[i-1]);l[1].set(L.x,L.z,a,1),n=a}l[0].set(L.x,L.z,a,1)}let p=d.uPartBox.value;p.set(1e9,1e9,-1e9,-1e9);for(let i of l)i.w>0&&a-i.z<s&&(p.x=Math.min(p.x,i.x-o),p.y=Math.min(p.y,i.y-o),p.z=Math.max(p.z,i.x+o),p.w=Math.max(p.w,i.y+o))}return{uniforms:d,update:A,clear:v,tread:f,lift:r,marks:h,on:d.uPartOn}}var Ri=(e=.7,t=ta)=>`
uniform vec4 uPart[${Wt}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${so}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Wt-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${fn.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${so}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;export{ia as a,wn as b,bn as c,ct as d,ge as e,zn as f,Ln as g,Nn as h,An as i,os as j,fa as k,Hn as l,We as m,Dn as n,Pn as o,Gn as p,St as q,da as r,zt as s,fr as t,pr as u,mr as v,hr as w,ur as x,ys as y,gr as z,kr as A,zr as B,Lr as C,Nr as D,Br as E,Mr as F,Or as G,Er as H,ka as I,Hr as J,qr as K,za as L,Cr as M,Gr as N,fe as O,Da as P,Xr as Q,re as R,oi as S,si as T,ai as U,fi as V,pi as W,Ia as X,mi as Y,di as Z,wi as _,yi as $,bi as aa,_i as ba,Si as ca,ki as da,zi as ea,Li as fa,Ai as ga,Ri as ha};
