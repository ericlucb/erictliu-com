import{B as Io,h as Do,y as Pt}from"./chunk-6VEHEDIE.js";import{A as jo,D as Ko,d as Fe,g as Fo,i as Co,j as Po,x as Go,y as Uo}from"./chunk-S5VQBA6F.js";import{a as Ao,b as Ro}from"./chunk-AVA7RIXN.js";import{b as Wo,c as $o}from"./chunk-KQRFYAIO.js";import{a as Ue,c as vo}from"./chunk-IGSLQ7Z4.js";import{f as yt,j as qo,k as Ho}from"./chunk-TGNNQWHZ.js";import{a as Dt,b as xo,c as go,d as wo,e as yo,f as fe,g as bo,h as _o,i as So,m as zo,s as Eo}from"./chunk-7W3D5GHY.js";import{a as vt,c as xt,e as je}from"./chunk-WXHWHCYJ.js";import{a as Bo,b as Mo,d as Oo,e as To,g as rt,j as It}from"./chunk-MM4GZ3CX.js";import{b as gt,c as wt,e as Re,f as Lo,g as No}from"./chunk-LLQYM3Q5.js";import{i as ko}from"./chunk-C5JFKA5F.js";import{a as Ae}from"./chunk-3U6JVE7L.js";import{C as ro,E as io,F as co,Fa as le,Ha as ho,Ia as nt,L as lo,Sa as $t,gb as uo,ja as fo,ka as Ge,pa as He,ta as J,ua as po,va as mo,x as no,xa as at}from"./chunk-VFDOUCKO.js";var Be={board:41,ledge:42,brace:43,strap:45,pintle:46,nail:47,dog:48},oa=[8685940,8292471,8555900,7898229,8884603],sa={[Be.ledge]:7633766,[Be.brace]:7436387,[Be.strap]:4931379,[Be.pintle]:4076587,[Be.nail]:7167307,[Be.dog]:4931379};function aa(e,t){let o=[e.z<0?e.z*e.z:0,e.z>0?e.z*e.z:0,e.x*e.x,e.y*e.y];return(o[0]*1+o[1]*.68+o[2]*(e.x>0?.84:.61)+o[3]*(e.y>0?t:.45))/Math.max(1e-6,o[0]+o[1]+o[2]+o[3])}function Vo(e,{pos:t,made:o,index:s},f,d){let u=new Float32Array(t.length),n=new J,w=new J,x=new J,h=new J,y=f%2?1:-1,r=[];for(let c=0;c<s.length;c+=3){let[_,p,A]=[s[c],s[c+1],s[c+2]];n.fromArray(t,_*3),w.fromArray(t,p*3).sub(n),x.fromArray(t,A*3).sub(n),h.crossVectors(w,x);for(let L of[_,p,A])u[L*3]+=h.x,u[L*3+1]+=h.y,u[L*3+2]+=h.z}for(let c=0;c<t.length/3;c++){let _=Math.round(o[c*3+2]);h.fromArray(u,c*3).normalize();let p=_===Be.board?oa[(Math.round(o[c*3])+(y===1?2:0))%5]:sa[_]??5260085;r.push(e.point(new J().fromArray(t,c*3),p,aa(h,_===Be.board?1.23:1.06)))}for(let c=0;c<s.length;c+=3){let[_,p,A]=[r[s[c]],r[s[c+1]],r[s[c+2]]];d==="far"?e.farFace(_,p,A):e.face(_,p,A,void 0,!1)}}var na=xt?[0,1]:[0,1,2,3];function Xo(e,t){if(![0,1,2,3].every(o=>t?.[`shutter_${o}`]&&t[`shutter_${o}_far`]))return!1;for(let o of na)Vo(e,t[`shutter_${o}`],o,"near"),Vo(e,t[`shutter_${o}_far`],o,"far");return!0}var{sin:Ke,cos:it,abs:ra,PI:Yo}=Math,ct={x:1.466,y:2.511,z:-8.026,pitch:.36},ia={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function _n(){let e=vo({lod:!0}),t=5260085,o=8743241;function s(u,n,w,x,h,y,r,c=0){let _=[];for(let A of[-1,1])for(let L of[-1,1])for(let a of[-1,1]){let g=L*h*.5,m=a*y*.5;_.push(Ue(u+A*x*.5,n+g*it(c)-m*Ke(c),w+m*it(c)+g*Ke(c)))}function p(A,L,a,g,m){let i=e.point(_[A],r,m),S=e.point(_[L],r,m);e.face(i,S,e.point(_[a],r,m),e.point(_[g],r,m))}p(0,2,4,6,1),p(1,5,3,7,.68),p(0,1,2,3,.61),p(4,6,5,7,.84),p(2,3,6,7,1.23),p(0,4,1,5,.45)}let f=[8685940,8292471,8555900,7898229,8884603];if(!Xo(e,zo.value))for(let u of xt?Dt.slice(0,1):Dt)for(let n of[-1,1]){let w=u+n*xo,x=_o(w);for(let h=0;h<5;h++){let[y,r]=So(w,h),c=x+y,_=wo+r-y;s(w+(h-2)*go,c+_*.5,(fe.back+fe.face)/2,.097,_,fe.back-fe.face,f[(h+(n===1?2:0))%5])}for(let h of yo){let y=x+h;s(w,y,(fe.face+fe.ledge)/2,2*bo,.079,fe.face-fe.ledge,7633766),s(w-n*.117,y,fe.iron+.0025,.31,.028,.005,t),e.tube(Ue(w-n*.257,y-.038,fe.face+.01),Ue(w-n*.257,y+.038,fe.face+.01),.011,.011,t,7);for(let r of[0,.19])e.blob(w-n*r,y,fe.iron-.002,.01,.01,.005,10059869,0,4)}}let d=ct.x;for(let u of[-1,1]){let n=d+.643*u;s(n,2.33,-7.837,.063,.394,.081,6902584),s(n,2.449,-8.046,.058,.062,.47,8020550,-ct.pitch),s(n,2.321,-8.036,.064,.063,.428,o,.56)}for(let u=0;u<10;u++){let n=d+(u-4.5)*.165,w=.011*it(u*1.35)-.016*Ke(u*Yo/9);s(n,ct.y+w*.4,ct.z,.163,.044,.598+.016*Ke(u*3),[8744275,9599835,9008734][u%3],-ct.pitch)}s(d,2.373,-8.289,1.683,.079,.054,7757896),s(d,2.417,-8.302,1.695,.019,.058,10127725);for(let u of ia.x){s(u,.706,-7.806,.062,.3,.052,6046258),s(u,.836,-7.964,.056,.04,.3,6703670);let n=7,w=.021,x=[];for(let h=0;h<=n;h++){let y=h/n*Yo/2,r=.232,c=.594+r*Ke(y),_=-7.826-.25*(1-it(y)),p=Ue(0,.25*Ke(y),r*it(y)).normalize(),A=.019+.007*ra(2*h/n-1);x.push([-1,1].map(L=>[-1,1].map(a=>Ue(u+a*w,c+L*A*p.y,_+L*A*p.z))))}for(let h=0;h<n;h++){let[y,r]=[x[h],x[h+1]],c=6440757,_=.62+.4*h/n,p=(A,L,a,g,m)=>e.face(e.point(A,c,m),e.point(L,c,m),e.point(a,c,m),e.point(g,c,m));p(y[0][0],y[0][1],r[0][0],r[0][1],1.25-_*.5),p(y[1][1],y[1][0],r[1][1],r[1][0],_),p(y[0][1],y[1][1],r[0][1],r[1][1],.88),p(y[1][0],y[0][0],r[1][0],r[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Y={x:7.56,r:.038,hopper:{top:3.985,h:.215,w:.27},foot:1.428},Zo=[Y.hopper.top-Y.hopper.h-.045,Y.hopper.top-Y.hopper.h-.045-1.83],Q=e=>e.toFixed(4),Jo=`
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
`,kn=`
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
`;var ca=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},ft=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Ce=16,we={rect:{value:Array.from({length:Ce},()=>new He(0,0,-1,-1))},no:{value:new Float32Array(Ce)},span:{value:Array.from({length:4},()=>new Ge(0,0))},kind:{value:new Float32Array(Ce)},n:0},lt=[];function An(e,t=!1,o=-3.52,s=1.47){if(we.n>=Ce)return;let f=e.max.x-e.min.x,d=e.max.z-e.min.z,u={rect:null,wall:0,kind:t?1:0,no:we.n++};d<f?(u.rect=[e.min.x,e.min.y,e.max.x,e.max.y],u.wall=e.min.z>o?0:1):(u.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],u.wall=e.min.x<s?2:3),lt.push(u),lt.sort((n,w)=>n.wall-w.wall||n.no-w.no),lt.forEach((n,w)=>{we.rect.value[w].fromArray(n.rect),we.kind.value[w]=n.kind,we.no.value[w]=n.no}),we.span.value.forEach((n,w)=>n.set(lt.filter(x=>x.wall<w).length,lt.filter(x=>x.wall<=w).length))}var Rn=`uniform vec4 uHwOpen[${Ce}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Ce}], uHwOpenKind[${Ce}];
${je}`,Bn=`{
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
    float reach=mix(1.1,.65,gable*(1.-meld));${je?`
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


    float ridge_=step(abs(rl.z+3.52),.45)*step(8.365,rl.y+.812*abs(rl.z+3.52)); t=mix(t,9.47,ridge_);
    float colI=mix(floor((rl.x+5.246+.134)/.2685),floor((rl.x-.225)/.5)+300.,ridge_), courseI=floor(t-.03), f=fract(t-.03);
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


    float far_=1.-whole; R*=mix(vec3(1.),vec3(1.32,1.40,1.40),(1.-.42*ridge_)*faded*(1.-.52*far_))*mix(vec3(1.),vec3(.67,.63,.70),(1.-.42*ridge_)*browned*(1.-.62*far_))*(1.+.06*far_);

    float found=mix(.22,1.,smoothstep(.34,.66,hwNoise(vec2(rl.x*.83+3.,t*.62+rear*9.))));


    float gx=length(dFdx(rl)), gy=length(dFdy(rl)), px=max(gx,gy), held=1.-smoothstep(.030,.085,px), sx=mix(fract((rl.x+5.246+.134)/.2685),fract((rl.x-.225)/.5),ridge_);

    vec4 s=vec4(.694,.424,.22,.5); if(held>.0) s=textureLod(uWoodTile,vec2(mix(f,sx,ridge_)*.60,mix(sx*.2685,abs(rl.z+3.52),ridge_))/1.7+vec2(h1*7.,h2*5.),log2(max(sqrt(gx*gy)*float(textureSize(uWoodTile,0).x)/1.7,1.)));
    float stroke=clamp(.5+1.5*(s.r-.694),0.,1.); if(held<1.) stroke=mix(hwNoise(vec2(rl.x*8.,t*2.6)),stroke,held);
    float hair=(s.a-.5)*(1.-smoothstep(.0015,.0065,px)), kt=px/.0504, seam=f+mix(.075*(stroke-.5),.09*(s.r-.6)+.10*hair,held);
    if(held>.0){ vec3 q=s.rgb+.07*hair; float tone=floor(h1*3.999), wf=max(.008,px*1.6);
      vec3 T=mix(vec3(.90,.86,.88),vec3(1.07,1.055,1.02),woodCoat(q.r,kt,.52))*mix(vec3(1.),vec3(.76,.69,.80),.85*woodCoat(q.g,kt,.34))*mix(vec3(1.),vec3(1.27,1.25,1.16),woodCoat(q.b,kt,.22));
      T*=tone<.5?vec3(1.04,1.00,.96):tone<1.5?vec3(.93,.91,.95):tone<2.5?vec3(1.05,1.05,1.03):vec3(.98,.98,1.01); T*=mix(vec3(1.),vec3(1.16,1.22,1.28),step(.965,h2));
      T*=mix(vec3(1.),vec3(1.30,1.27,1.14),smoothstep(wf,-wf,f-.045-.05*(s.g-.4))*woodCoat(q.r+.18*(h2-.5),kt,.52));
      T*=1.+.07*hair; R*=mix(vec3(1.),T/vec3(.945,.917,.920),held); }


    float across=mix((rl.x+5.246)/.2685,(rl.x-.225)/.5+.5,ridge_);
    float row=fract(across+.018*(stroke-.5));
    float arc=cos(6.28318*row);
    float edge=smoothstep(.61,.99,abs(row-.5)*2.);
    float rollOff=1.-smoothstep(.22,.94,fwidth(across));
    R*=mix(vec3(1.),vec3(.40,.33,.38),held*found*rollOff*smoothstep(mix(.86,.955,ridge_),mix(.96,.99,ridge_),abs(sx-.5)*2.+.12*(s.g-.42)));
    R*=1.+rollOff*(1.-ridge_)*(.102*arc+.067*sin(6.28318*row)-.079*edge)*(.72+.35*kiln);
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
    float lodge=max(smoothstep(.45,.95,f),1.-smoothstep(mix(.10,.02,ridge_),mix(.30,.075,ridge_),min(sx,1.-sx)));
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


    { float dz_=abs(rl.z+3.52), h_=rl.y+.812*dz_; if(ridge_<.5&&dz_<.5&&h_>8.29){ float rag_=.020*(hwNoise(vec2(rl.x*7.,3.1))-.5)+.010*(hwNoise(vec2(rl.x*31.,7.7))-.5), w_=max(.003,fwidth(h_));
      vec3 nn_=normalize(cross(dFdx(rl),dFdy(rl))); float bed_=smoothstep(8.318-w_,8.318+w_,h_+rag_)*(1.-smoothstep(.45,.70,abs(nn_.y)));
      vec3 limeC=mix(vec3(.20,.175,.145),vec3(.10,.085,.075),smoothstep(8.330,8.365,h_))*(.82+.36*hwNoise(vec2(rl.x*23.,h_*60.)))*mix(1.,.80,smoothstep(.45,.75,hwNoise(vec2(rl.x*2.3,5.))));
      R=mix(R,limeC/alb,bed_*.85); } }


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
}`,Mn=`{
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
}`;var os={sun:{value:null},live:{value:0}},la="vec3(.765,0.,.644)",Ve=Eo.front,ss=.744,ee=e=>{let t=String(+e.toFixed(4)),o=/\./.test(t)?t:t+".";return e<0?`(${o})`:o},as={day:[-.86,-1.42],low:[1.15,-.52]},ue={rafter:-6.91+(rt[0].x[0]+rt[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},fa=`${je}

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }


float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${ee(Ve.x)},${ee(Ve.y+.457)}), tip=top+lean*${ee(Ve.z-ss)}, q=p-vec2(${ee(Ve.x)},${ee(Ve.y)})-lean*${ee(Ve.z-ss)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;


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
  float in_=wall<1.5?p.y-(4.36-.34*down)+.020*abs(sin((p.x-lean.x*.34)*14.6)):p.y-(8.12-.812*abs(p.x-lean.x*.38-3.52)-.38*down)+.010*abs(sin(p.x*11.));${je?`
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
`;function Cn(e,t=.744,o="1.",s="vCastAt",f=!1){let d=e.onBeforeCompile,u=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(n,w)=>{d.call(e,n,w),Object.assign(n.uniforms,{uCastSun:os.sun,uCastLive:os.live,uCastLow:gt,uCastNone:Re,...n.uniforms.uHwOpen?{}:{uHwOpen:we.rect,uHwOpenSpan:we.span,uHwOpenKind:we.kind}}),n.vertexShader=`varying vec3 vCastAt;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),n.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(n.fragmentShader)?"":ft)+fa+n.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${ee(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${la},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${o};
        if(sun_>.02) outgoingLight*=castTone(castShade(${s}.xy,${s}.z-${ee(t)},px_,uCastLow)*sun_,${s}.y); }${f?`

        float wl_=abs(way_.x)>.7?(vCastAt.x<1.47?2.:3.):(vCastAt.z<-3.52&&abs(way_.z)>.7?1.:0.);
        if(wl_>.5){ vec3 nn_=wl_<1.5?vec3(0.,0.,-1.):vec3(wl_>2.5?1.:-1.,0.,0.), aa_=wl_<1.5?vec3(1.,0.,0.):vec3(0.,0.,-1.); float ff_=wl_<1.5?7.782:(wl_>2.5?7.916:4.984);
          vec3 s_=normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive)), sl_=vec3(.6436*s_.x-.7654*s_.z,s_.y,.7654*s_.x+.6436*s_.z); float so_=dot(sl_,nn_), d_=ff_-dot(vCastAt,nn_);
          if(so_>.05&&d_>.02&&d_<.40){ vec2 q_=vec2(dot(vCastAt,aa_),vCastAt.y)+vec2(dot(sl_,aa_),sl_.y)*d_/so_, here_=vec2(dot(vCastAt,aa_),vCastAt.y); vec2 own_=uHwOpenSpan[int(wl_+.5)]; float in_=-1.;
            for(int i=int(own_.x+.5);i<int(own_.y+.5);i++){ vec4 r=uHwOpen[i]; vec2 off=abs(here_-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>.05) continue; in_=max(max(r.x-q_.x,q_.x-r.z),max(r.y-q_.y,q_.y-r.w)); }
            float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), soft_=max(.0022,.62*px_)+.030*smoothstep(.02,.10,d_);
            outgoingLight*=castTone(smoothstep(-soft_,soft_,in_)*.58*smoothstep(.05,.25,so_)*(1.-uCastNone)*${o},vCastAt.y); } }`:""} }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>u()+(f?"-cast-sides":"-cast"),e}var We=`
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
`;var Oe={tile:{value:null},on:{value:0},dusk:Re,hour:Lo,day:No},pa=`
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
`;async function Gn(e,t){let o=Mo(e,pa,t,"bark");await e.compileAsync(o.scene,o.camera),Oe.tile.value=o.paint(!0,t<1024?2:8).texture,Oe.on.value=1}var Xe={behind:[.3,.42],wide:[.66,.36],from:[1.25,1.75],to:[2.2,2.7]},Ye=e=>e.toFixed(2),rs=`
float trunkShade(vec3 p, vec3 sun) {
  float level = max(length(sun.xz), .05); vec2 s = sun.xz / level, b = p.xz - vec2(29.507, -3.097);
  float behind = -dot(b, s), meets = p.y + behind * sun.y / level, wide = mix(${Ye(Xe.wide[0])}, ${Ye(Xe.wide[1])}, smoothstep(${Ye(Xe.from[0])}, ${Ye(Xe.from[1])}, meets));
  return smoothstep(${Xe.behind.map(Ye)}, behind) * (1. - smoothstep(wide - .08, wide, abs(dot(b, vec2(-s.y, s.x))))) * (1. - smoothstep(${Xe.to.map(Ye)}, meets)) * smoothstep(.96, .985, dot(s, vec2(.866, .500)));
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


  float throw_ = (1.34 - p.y) * 1.1 + .55 * (s.r - .5) + .30 * (s.g - .5) + .40 * (mossNoise(p * vec3(9., 1.3, 9.) + 71.) - .5) - .18 * max(dot(n, vec3(0., 1., 0.)), 0.), tw = clamp(fwidth(throw_), .012, .10);
  float thrown = (1. - own) * smoothstep(-tw, tw, throw_);


  shade = mix(shade, mix(vec3(.040, .105, .042), vec3(.078, .186, .028), smoothstep(.22, .70, tone)), mix(.58, .86, smoothstep(.40, .80, tone)) * thrown);
  vec3 c = mix(shade, light, in_); float deep = s.b * mix(1., smoothstep(.40, .75, s.b), .8 * flood);

  float shut = .62 + .38 * smoothstep(.35, .65, s.g + .25 * sin(p.y * 7. + 9. * s.r));
  c = mix(c, mix(mix(vec3(.030, .018, .034), mix(vec3(.066, .050, .128), vec3(.036, .024, .062), smoothstep(.45, .95, deep)), uBarkDay), mix(vec3(.170, .078, .044), vec3(.074, .032, .030), smoothstep(.45, .95, deep)), in_), mix(.94, .94 * shut, max(in_, uBarkDay)) * deep); barkSun = in_ * (1. - .75 * deep);

  float toSun_ = smoothstep(-.20, .20, dot(vec2(-R.y, R.x), sun.xz)), edge_ = mix(max(1. - 2. * s.a, 0.), max(2. * s.a - 1., 0.), toSun_) * (1. - .8 * deep) * (1. - thrown);
  float lum_ = dot(c, vec3(.3, .6, .1)); c = mix(c, mix(lum_ * vec3(1.20, 1.24, 1.85) + vec3(.020, .020, .045), c * vec3(1.34, 1.30, 1.18) + vec3(.030, .020, .006), in_), .75 * edge_);
  return vec4(c, deep);
}
`,Gt={side:[-.921,.391],dusk:{dark:[.125,.078,.076],middle:[.36,.212,.186],lit:[.8,.4,.37],grass:[.085,.12,.06],edge:[.392,.162,.195],quiet:[.275,.117,.162]},night:{dark:[.072,.052,.06],middle:[.16,.118,.118],lit:[.66,.5,.57],grass:[.04,.075,.04],edge:[.205,.314,.418],quiet:[.125,.2,.28]}},ns={far:[.4,.34,.42],near:[.66,.5,.57]},ye=e=>e.toFixed(3),Se=e=>`vec3(${e.map(t=>t.toFixed(3))})`,Ze=e=>`mix(${Se(Gt.dusk[e])}, ${Se(Gt.night[e])}, night)`,Je={toward:2.92,half:.8,near:3.22},cs=`
uniform float uBarkHour; vec3 barkEdge = vec3(0.); float barkShine = 0.;
vec4 moonHash(vec2 p) { return fract(sin(vec4(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)), dot(p, vec2(77.3, 157.1)))) * 43758.5453); }
float moonSway(vec2 p, vec2 n, float seed) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(moonHash(mod(i, n) + seed).x, moonHash(mod(i + vec2(1., 0.), n) + seed).x, f.x), mix(moonHash(mod(i + vec2(0., 1.), n) + seed).x, moonHash(mod(i + 1., n) + seed).x, f.x), f.y) - .5; }
vec2 moonStrokes(float r, float one) {
  vec2 w = barkAt + vec2(.115, 0.) * moonSway(barkAt * vec2(2., 3.), vec2(2., 3.), 301.) + vec2(.052, .012) * moonSway(barkAt * vec2(5., 8.), vec2(5., 8.), 307.), n = vec2(7., 3.), q = w * n, c = floor(vec2(q.x - .5, q.y)), got = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = 0; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 h = moonHash(mod(o, n) + 341.); vec2 at_ = o + .5 + (h.xy - .5) * vec2(.72, .95), to = q - at_;
    float there = mod(3.14159 * (at_.x / 7. - .0245 * at_.y), 6.28318); if (abs(there - ${ye(Je.toward)}) > ${ye(Je.half)} || abs(to.y) > .643 || abs(to.x) > .30) continue;
    vec4 k = moonHash(mod(o, vec2(14., 97.)) + 577.); if (k.z > .92) continue;
    float a = to.y * .7 / mix(.20, .45, k.x), across = abs(to.x * .4488 * r + .012 * sin(to.y * 4. + 6. * k.y)), wide = mix(.006, .015, k.w) * max(0., 1. - a * a), on_ = clamp((wide - across) / one + .5, 0., 1.) * min(1., 2. * wide / one);
    if (on_ > got.x) got = vec2(on_, smoothstep(${ye(Je.near)}, ${ye(Je.near+.06)}, there)); }
  return got;
}
vec4 barkEve(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 key, vec3 q, vec4 stroke, float own) {
  float night = smoothstep(.31, .42, uBarkHour) * (1. - smoothstep(.66, .74, uBarkHour)), one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20);
  vec2 R, k = normalize(key.xz), side = vec2(${Gt.side.map(ye)}); float r, out_; vec4 s = barkTile(p, px, py, n, own, R, r, out_); s = mix(vec4(.5, .5, 0., 0.), s, uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, side) + .60 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), dark = 1. - smoothstep(.46 - w, .46 + w, lie);

  float sunk = (1. - own) * max(1. - smoothstep(1.28, 1.78, p.y + .22 * (long_ - .5)), .9 * smoothstep(.80, 1.45, r));
  float laid_ = night < 1. ? mossNoise(t * vec3(25., 1.0, 25.) + 53.) + .22 * (s.g - .5) + .34 * (s.r - .5) : 0., need = mix(.84, .53, smoothstep(.42, 1.06, lie)) + .06 - .10 * smoothstep(1.9, 2.8, p.y) + .30 * sunk, lit = (1. - night) * (1. - dark) * smoothstep(need - .5 * w, need + .5 * w, laid_) * (1. - smoothstep(.1, .4, s.b));
  vec3 c = mix(${Ze("middle")} * mix(.72, 1.22, smoothstep(.44 - w, .44 + w, s.r)), ${Ze("dark")}, dark);

  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.22 + .24 * dark) * up - .30 * down + (.16 + .50 * dark) * (s.r - .5) + .26 * (s.g - .5); c = mix(c, ${Ze("lit")} * (1. + .22 * (s.g - .5)), lit);
  if (night > 0. && own < .5 && out_ < 1. && dot(R, vec2(${ye(Math.cos(Je.toward))}, ${ye(Math.sin(Je.toward))})) > .42) { vec2 m = moonStrokes(r, one); c = mix(c, mix(${Se(ns.far)}, ${Se(ns.near)}, m.y) * (1. + .16 * (s.g - .5)), m.x * night * (1. - out_) * (1. - .75 * smoothstep(.3, .7, s.b)) * uBarkOn); }

  float some = smoothstep(.44, .56, mossNoise(q * vec3(3.3, .75, 3.3) + 41.)), ends = 1. - smoothstep(.36, .44, pull);
  c *= 1. - .70 * s.b * max(ends, mix(.42, some, dark));

  float ro = max(smoothstep(.46, .95, r) * (1. - smoothstep(1.5, 2.5, p.y)), own), turn_ = .21 * (1. - night), over = abs(mix(dot(vec3(R.x, 0., R.y), look), dot(n, look), ro)), skin_ = abs(dot(n, look)); vec2 across = normalize(vec2(-look.z, look.x) + 1e-4), at_ = vec2(k.x - turn_ * k.y, k.y + turn_ * k.x); float hand = dot(across, at_), way = smoothstep(.04, .20, abs(hand)) * mix(smoothstep(.50, .74, dot(R, across) * sign(hand)), smoothstep(-.1, .2, dot(n.xz, at_)), ro);
  float in_ = max(max(mix(.30, .11, ro) * (1. - sqrt(max(0., 1. - over * over))), mix(.20, .40, ro) * over * one / max(fwidth(over), 1e-5)), .11 * (1. - sqrt(max(0., 1. - skin_ * skin_))) + .5 * step(.55, skin_)), dab = mossNoise(vec3(q.x * 1.5, q.y * 2.6, q.z * 1.5) + 77.) + .10 * (s.g - .5) + .08 * (s.r - .5);
  float wide = mix(.042, .030, ro) * smoothstep(.28, .74, dab) * (.7 + .6 * s.g) * way, e = smoothstep(.002, .008, wide) * (1. - smoothstep(wide - .7 * one - .002, wide + .7 * one + .002, in_)) * (1. - .45 * smoothstep(.15, .45, s.b));
  c = mix(c, ${Ze("grass")} * (.75 + .5 * s.g), sunk * mix(.50, .72, night)); e *= .66 * (1. - night);
  barkEdge = mix(${Ze("quiet")}, ${Ze("edge")}, smoothstep(1.70, 2.05, p.y));
  return vec4(c, e);
}
`,Me={from:[.055,.114],to:[.88,.93],side:[-.866,.5],dark:[.17,.098,.14],middle:[.265,.125,.078],gold:[.415,.285,.165],green:[.15,.165,.03]},ls=`
float barkLowSun() { return smoothstep(${Me.from.map(ye)}, uBarkHour) * (1. - smoothstep(${Me.to.map(ye)}, uBarkHour)); }
vec3 barkLow(vec3 p, vec3 px, vec3 py, vec3 n, vec3 q, float seen, float own) {
  vec2 R; float r, out_, a_, one = length(abs(px) + abs(py)), w = clamp(9. * one, .012, .20); vec4 s = mix(vec4(.5, .5, 0., 0.), barkTile(p, px, py, n, own, R, r, out_), uBarkOn);
  vec2 round_ = own > .5 ? normalize(n.xz + 1e-4) : normalize(mix(R, n.xz, .42)); vec3 t = q + vec3(.10, 0., .06) * q.y;
  float long_ = mossNoise(t * vec3(8.5, .62, 8.5) + 5.), pull = mossNoise(t * vec3(11., .50, 11.) + 23.), torn = .20 * (s.r - .5) + .16 * (s.g - .5);
  float lie = dot(round_, vec2(${Me.side.map(ye)})) + .80 * (long_ - .5) + .36 * (s.r - .5) + .18 * (s.g - .5), shut = 1. - smoothstep(-.05, .05, seen - .5 + .34 * (long_ - .5) + .30 * (s.r - .5) + .12 * (s.g - .5)), dark = max(shut, 1. - smoothstep(.42 - w, .42 + w, lie)), lit = smoothstep(.80 - w, .80 + w, lie);
  vec3 c = mix(mix(${Se(Me.middle)}, ${Se(Me.gold)}, lit), ${Se(Me.dark)}, dark);
  float up = smoothstep(.60 - w, .60 + w, pull + torn), down = 1. - smoothstep(.40 - w, .40 + w, pull + torn);
  c *= 1. + (.26 + .22 * dark) * up - (.28 + .10 * dark) * down + (.44 + .36 * dark) * (s.r - .5) + (.24 + .12 * dark) * (s.g - .5);
  float ridge = abs(mossNoise(t * vec3(13., .55, 13.) + 61.) + .10 * (s.g - .5) - .5), wide = .034 * smoothstep(.28, .62, 1. - long_ + .5 * (s.r - .5)), v = clamp(5. * one, .006, .10);
  c *= 1. - .52 * (1. - smoothstep(wide - v, wide + v, ridge)) * smoothstep(.0, .02, wide);
  float some = smoothstep(.50, .60, mossNoise(q * vec3(4., 1.1, 4.) + 41.)), knot = s.b * max(some, .75 * dark), lip = 0.; vec2 b_;
  if (some * abs(2. * s.a - 1.) > .04 && s.b < .9 && dark < .9) lip = uBarkOn * some * max(0., barkTile(p + vec3(0., .020, 0.), px, py, n, own, b_, a_, a_).b - s.b);
  c *= 1. - .68 * knot; c = mix(c, c * 1.5 + ${Se(Me.gold.map(e=>e*.12))}, lip * (1. - .5 * dark));
  return mix(c, ${Se(Me.green)} * (.45 + .75 * lit + .3 * (s.r - .5)), .55 * (1. - own) * (1. - smoothstep(1.30, 1.64, p.y + .16 * (s.r - .5))));
}
`;function jn(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!ma(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function ma(e,t){return t.every((o,s)=>{let f=t[(s+1)%t.length];return(f[0]-o[0])*(e[1]-o[1])-(f[1]-o[1])*(e[0]-o[0])>=-1e-7})}var Kn=`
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




vec3 stoneFoot(vec3 c,vec2 p,float px){
  vec2 d=p-uStoneFrame.xy, q=vec2(dot(d,uStoneFrame.zw),dot(d,vec2(-uStoneFrame.w,uStoneFrame.z)));
  if(abs(q.x)>.82||abs(q.y)>.42) return c;
  vec2 h=abs(q)-vec2(.670,.280)+.075; float sd=length(max(h,vec2(0.)))+min(max(h.x,h.y),0.)-.075;
  float n1=gpNoise(q*vec2(31.,37.)), n2=gpNoise(q*vec2(7.,9.)+4.), s=sd+.006*(n1-.5)+.008*(n2-.5);
  if(s>.12) return c;
  float occ=1.-smoothstep(0.,.075,s); occ*=occ; float joint=1.-smoothstep(0.,.012+px,s), close=1.-smoothstep(.003,.009,px);
  vec3 cool=mix(vec3(.60,.62,.80),vec3(1.),earthSun);
  c*=mix(vec3(1.),vec3(.56,.52,.60)*mix(vec3(.92),vec3(1.),earthSun),.85*occ);
  c*=1.-.45*joint;
  vec4 g=walkGrit(q+5.3,.022,.55,29.,px); c=mix(c,g.rgb*vec3(.80,.76,.70)*cool,g.a*(1.-smoothstep(.004,.028,s))*close*.85);
  float ends=smoothstep(.42,.60,abs(q.x)), m=gpNoise(q*vec2(11.,15.)+17.)+.35*(n1-.5), tuft=(1.-smoothstep(.0,.016+.018*n2,s))*smoothstep(.50,.60,m)*mix(.25,1.,ends);
  c=mix(c,mix(vec3(.048,.080,.034),vec3(.100,.146,.050),smoothstep(.35,.75,n1))*mix(vec3(.62,.72,.80),vec3(1.),earthSun),tuft*.85);
  return c;
}
vec3 wallFootLoam(vec3 c,vec2 p,float px);
vec3 wallFoot(vec3 c,vec2 p,float px){ c=wallFootLoam(c,p,px); return uStoneHalf.x<.01?c:stoneFoot(c,p,px); }
vec3 wallFootLoam(vec3 c,vec2 p,float px){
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
`;var bt=4,_t=[128,64],ha=.68,{min:pt,max:Ut}=Math;function da(){let[e,t]=_t,o=e*bt,s=new Uint8Array(o*t*2),f=977,d=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296;for(let u=0;u<bt;u++){let n=new Float32Array(e*t),w=new Float32Array(e*t),x=26,h=Array.from({length:x},(y,r)=>{let c=(r+.5)/x-.5;return{order:d(),x:.5+.54*c+.05*(d()-.5),h:(1-1.5*c*c)*(.48+.47*d()),lean:.32*c+.14*(d()-.5),w:.01+.007*d(),g:d()}}).sort((y,r)=>y.order-r.order);for(let y of h)for(let r=0;r<t;r++){let c=(r+.5)/t,_=c/y.h;if(_>=1)break;let p=(y.x+y.lean*_*_)*e,A=y.w*e*(1-_**2.2)*(.7+.3*pt(1,_*4)),L=pt(1,Ut(0,(.06+.84*_)*(.72+.5*y.g)*(.35+.65*y.h/.9)));for(let a=Ut(0,Math.floor(p-A-1));a<=pt(e-1,Math.ceil(p+A+1));a++){let g=pt(1,Ut(0,A+.5-Math.abs(a+.5-p)))*pt(1,.15+5*_),m=r*e+a;n[m]=n[m]*(1-g)+L*g,w[m]+=(1-w[m])*g}}for(let y=0;y<t;y++)for(let r=0;r<e;r++){let c=(y*o+u*e+r)*2;s[c]=Math.round(255*n[y*e+r]),s[c+1]=Math.round(255*w[y*e+r])}}return s}var jt=null;function ds(){if(jt)return jt;let e=new uo(da(),_t[0]*bt,_t[1],lo,co);return e.wrapS=e.wrapT=no,e.magFilter=ro,e.minFilter=io,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",jt={value:e}}var Kt=.37,ms=.145,hs=.56,Vt=2,us=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${ms.toFixed(3)}/rate,${(Kt*Vt).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(_t[0]/hs).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${Vt-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/Vt).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Kt).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Kt.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${ms.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${hs.toFixed(3)}*size);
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
`;var St={half:55,near:200,far:700},xs={tan:.012,max:.5},kt=e=>e.toFixed(4),gs=.85,ua="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",ws=`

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
  return vec4(mix(vec3(.056, .100, .022), vec3(.122, .184, .030), smoothstep(.5 - soft, .5 + soft, .55 * nap + .45 * torn + .5 * (.8 - high))), smoothstep(.5 - 2. * soft, .5 + 2. * soft, edge));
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
`,hr=`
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
`;function dr(e,t,o,s,{wind:f=!1,turf:d=!1,glass:u=!1,roof:n=!1,bark:w=!1,soft:x=!1,stiff:h=!1,skim:y=!1,trim:r=!1,returns:c=!1,leafy:_=!1,low:p=!1,houseCentre:A=null,bank:L=null,ground:a=null,sward:g=!1,breeze:m=null}={}){g&&=!!(d&&a&&L&&m);let i=!!e.userData.glints,S=e.onBeforeCompile,k=e.customProgramCacheKey.bind(e);e.onBeforeCompile=l=>{S(l),(d||w||r)&&(l.uniforms.uGardenBrush=Ao()),n&&(l.uniforms.uLimeTile=Bo.lime),n&&(l.uniforms.uWoodTile=Fe),l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),n&&(l.uniforms.uCleanDay=wt),Object.assign(l.uniforms,{uSceneSun:t,uSceneLive:s,uShMatrix:o.matrix,uShMap:o.map,uShNear:o.near,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),r&&(l.uniforms.uHouseCentre={value:A},l.uniforms.uTimber=Fo()),d&&a&&Object.assign(l.uniforms,a.uniforms),g&&(l.uniforms.uSward=ds(),l.uniforms.uGustDir=m.gust,l.uniforms.uWindMean=m.spd),d&&a&&L&&Object.assign(l.uniforms,{uSea:L.level,uBankTime:L.time,uBankLight:qo});let b=y&&L;b&&Object.assign(l.uniforms,{uSkimSea:L.level,uSkimTime:L.time});let v=d&&a&&!f;l.vertexShader=(g?vs:"")+(v?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ua+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(n?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(f?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+l.vertexShader.replace("#include <project_vertex>",`${n?"vRoofLocal=position; vec3 slope_=vec3(0.,1.,position.z>-3.52?.886:-.886); float dz_=position.z+3.5125, onRoll_=step(abs(dz_),.34)*smoothstep(.03,.10,position.y-8.057+.8167*abs(dz_)); slope_=mix(slope_,normalize(vec3(0.,max(position.y-8.085,.02),dz_)),onRoll_); vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*slope_),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${g?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${f?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${n?".012":y?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""}${x?"+uSceneSun*.25":""},1.);`}
   ${v?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(h||y||x)&&(l.vertexShader=`uniform vec3 uSceneSun;
`+l.vertexShader),w&&(l.vertexShader=`varying vec3 vWoodRest;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),l.fragmentShader=`varying vec3 vWoodRest;
`+va+xa+is+cs+ls+rs+l.fragmentShader,l.fragmentShader=l.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a*=1.-barkShine;`),l.uniforms.uBarkTile=Oe.tile,l.uniforms.uBarkOn=Oe.on,l.uniforms.uBarkDusk=Oe.dusk,l.uniforms.uBarkDay=Oe.day,l.uniforms.uBarkHour=Oe.hour);let N=d&&a?`uniform mat4 uShMatrix;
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
`:"",z=y?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:w?`uniform mat4 uShMatrix;
  float barkSoftShade(){
    vec3 c=vShCoord.xyz/vShCoord.w; if(uShOn<.01||c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    return sceneFilter(c,abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.),uShLite>.5?1.6:3.);
  }
`:"",R=`
   ${d&&a?`


   if(cameraPosition.y<0.&&!gl_FrontFacing&&vSceneWorld.y>.9&&distance(cameraPosition,vSceneWorld)<32.){ gl_FragColor=linearToOutputTexel(vec4(outgoingLight*.55,diffuseColor.a)); return; }`:""}
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${w?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${d||w||_||i?"":`shFaces=${n?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${n?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${d&&a?"apronShadow(vSceneGround)":y?"timberShadow()":w||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${d?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${g?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${d&&a?"earthEye=cameraPosition-vSceneWorld;earthHigh=vSceneWorld.y;strawFine=smoothstep(.16,.60,length(fwidth(vSceneGround)));earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(wallFoot(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${d&&a?"outgoingLight=campDusk(vSceneGround,sodDusk(vSceneGround,outgoingLight));":""}
   ${d&&a&&L?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${w?`{ sceneVisibility*=1.-uSceneLive*trunkShade(vSceneWorld,sceneKey); float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
      float laid=.94*(1.-smoothstep(30.,55.,distance(cameraPosition,vSceneWorld)));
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
        if(sod>.02){ vec4 turf_=barkSod(p,sod,grain,length(fwidth(p))); outgoingLight*=1.-.38*beside*turf_.a*(1.-smoothstep(.5,.6,turf_.a)); outgoingLight=mix(outgoingLight,turf_.rgb*(.50+1.2*min(dot(outgoingLight,vec3(.3,.6,.1)),.30)),smoothstep(.5,1.,turf_.a)*beside); }
        #endif
      }
      outgoingLight *= mix(1.,(.46+.80*f)*sceneShadowContrast(f),uSceneLive);

      vec3 look=normalize(vSceneWorld-cameraPosition), skin=normalize(vSceneNormal); if(dot(skin,look)>0.)skin=-skin;
      float graze=1.-min(1.,-dot(skin,look)), against=max(0.,dot(look,sceneKey));
      float rim=smoothstep(.58,1.,graze)*smoothstep(-.42,.12,dot(skin,sceneKey))*against*against*mix(.6,1.,sceneVisibility)*(1.-smoothstep(14.,38.,distance(cameraPosition,vSceneWorld)));
      outgoingLight+=rim*(1.-eve)*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); outgoingLight=mix(outgoingLight,barkEdge,barkShine); }`:x?"outgoingLight=mix(outgoingLight,washingLight(outgoingLight,vSceneNormal,vSceneWorld-cameraPosition,sceneKey,sceneVisibility),uSceneLive);":_?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${p?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${p?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${d?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${d?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${d&&a?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${c?`{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); 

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
   ${b?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,B=u?"vec2 q = vGlassUv;":"#include <opaque_fragment>";l.fragmentShader=(g?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(r?Co+" uniform vec3 uHouseCentre;":"")+(n?" varying vec3 vRoofLocal, vSlopeNormal; uniform float uCleanDay;"+Po+ft+Oo+To+We:"")+(c&&!n?ft:"")+`
`+zt+(d&&a?Io+ps:"")+(d&&a&&L?Ho:"")+(g?us:"")+(b?fs:"")+N+z+l.fragmentShader.replace(B,R+B)},e.customProgramCacheKey=()=>k()+"-scene-light-v713b-"+(n?"hw-":"")+(h?"stiff-":"")+(y?"skim-":"")+(_?"leafy-":"")+(p?"low-":"")+(i?"glints-":"")+(g?"sward-":"")+(c?"returns-":"")+[f,d,u,n,w,x,r,!!a,!!(d&&a&&L)].join("-"),e.needsUpdate=!0}function ur(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var vr=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,xr=zt.slice(zt.indexOf("vec3 sceneTurfTint("),zt.indexOf("float sceneFacing("));var ga="2cfa7caf",ys={value:null},Lt=null;function br(e="./interior/",t=ga){return Lt||(Lt=(async()=>{let{MeshoptDecoder:o}=await Ae(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the shore's reader"),s=typeof WebAssembly=="object"&&o.supported?o:(await Ae(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the shore's reader")).MeshoptDecoder,f=await Ae(()=>fetch(e+"shore.bin?v="+t).then(d=>{if(!d.ok)throw new Error("shore.bin "+d.status);return d.arrayBuffer()}),"the shore's things");return await s.ready,ys.value=ko(s,f),ys.value})().catch(o=>(console.warn("the shore's things stay as they were drawn:",o),null)),Lt)}var wa="191759e0";function ya(e,t){let o=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o))),f=([_,p])=>new Uint8Array(t,4+o+_,p),d=new Uint8Array(s.count*8),u=new Uint8Array(s.count*4),n=new Uint8Array(s.tris*6);e.decodeVertexBuffer(d,s.count,8,f(s.at[0])),e.decodeVertexBuffer(u,s.count,4,f(s.at[1])),e.decodeIndexBuffer(n,s.tris*3,2,f(s.at[2]));let w=new Uint16Array(d.buffer),x=new Int8Array(u.buffer),h=new Float32Array(s.count*3),y=new Float32Array(s.count*3),r=new Float32Array(s.count);for(let _=0;_<s.count;_++){for(let p=0;p<3;p++)h[_*3+p]=s.box[p][0]+w[_*4+p]/65535*s.box[p][1],y[_*3+p]=x[_*4+p]/127;r[_]=x[_*4+3]/127}let c=new nt;return c.setAttribute("position",new le(h,3)),c.setAttribute("normal",new le(y,3)),c.setAttribute("fresh",new le(r,1)),c.setIndex(new le(new Uint16Array(n.buffer),1)),c.computeBoundingBox(),c.computeBoundingSphere(),c}var ba=null;function Ar(e="./interior/",t=wa){return ba??=(async()=>{let{MeshoptDecoder:o}=await Ae(()=>import("./meshopt_decoder.module-4EC74L3S.js"),"the step's reader"),s=typeof WebAssembly=="object"&&o.supported?o:(await Ae(()=>import("./meshopt_decoder_reference.module-4HGMMLP2.js"),"the step's reader")).MeshoptDecoder,f=await Ae(()=>fetch(e+"step-stone.bin?v="+t).then(d=>{if(!d.ok)throw new Error("step-stone.bin "+d.status);return d.arrayBuffer()}),"the step stone",3);return await s.ready,ya(s,f)})().catch(o=>(console.warn("the step stone is the code's own:",o),null))}var{abs:$e,sin:Nt,cos:bs,pow:_s,max:Qe}=Math;function Rr(e){let t=0;for(let o=0;o<e.count;o++){if($e(e.getY(o))>.002)continue;let s=e.getX(o),f=e.getZ(o),d=It.x[s<0?0:1],u=It.z[f<0?0:1];$e(s-d)>.17||$e(f-u)>.13||(e.setX(o,d+(s<0?.082:-.082)),e.setZ(o,u+(f<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}var ks={reach:.215,drop:.046},_a=(e,t)=>Qe(0,1+(e*.83+t*1.17)/ks.reach);function Br(e,t,o){let u=[],n=[];function w(c,_,p,A,L){let a=c*e*.5,g=_*o*.5,m=$e(a),i=$e(g),S=.082,k=Qe(0,m-e*.5+S),l=Qe(0,i-o*.5+S),b=1-S/Qe(S,Math.sqrt(k*k+l*l)),v=Math.exp(-10*(a-.034)*(a-.034)),N=_s(Qe(0,_),6),z=(C,E)=>Qe(0,1-$e(a-C)/E),R=N*(.023*z(-.49,.094)+.02*z(-.254,.046)+.014*z(-.06,.03)+.027*z(.49,.061)+.016*z(.394,.052)+.011*z(.18,.028)),B=.0016*Nt(17*a+7*g)+.0012*Nt(4*a-22*g+.7),H=_s($e(c),6),$=A===0?.009*Math.exp(-(((a-.03)/.3)**2)-((g-.02)/.17)**2):0,W=t*.5-A+B-.007*v-.003*N-R*L-$-ks.drop*_a(a-e*.5,g-o*.5)*(A<.1?1:0),U=.001*bs(32*a+3*g)+.001*Nt(12*a+7*g),F=a-c*(p+k*b)-c*H*(.006+.003*bs(14*g)+.001*Nt(19*g+W*74)),O=g-_*(p+l*b)-N*(.006+.01*v+U+R*L*.69);return u.push(F,W,O),u.length/3-1}for(let c=0;c<=16;c++)for(let _=0;_<=40;_++){let p=w(2*_/40-1,2*c/16-1,.034,0,0);!_||!c||(_===1&&c===1||_===40&&c===16?n.push(p-41-1,p-1,p,p-41-1,p,p-41):n.push(p-41-1,p-1,p-41,p-41,p-1,p))}let x=[];for(let c=0;c<40;c++)x.push(c);for(let c=0;c<16;c++)x.push(c*41+40);for(let c=40;c>0;c--)x.push(656+c);for(let c=16;c>0;c--)x.push(c*41);let h=x;for(let[c,_,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let A=x.map(L=>w(2*(L%41)/40-1,2*Math.floor(L/41)/16-1,c,_,p));for(let L=0;L<A.length;L++){let a=(L+1)%A.length;n.push(h[L],h[a],A[L],h[a],A[a],A[L])}h=A}let y=w(0,0,0,t,0);for(let c=0;c<h.length;c++)n.push(h[c],h[(c+1)%h.length],y);let r=new nt;return r.setAttribute("position",new ho(u,3)),r.setIndex(n),r.computeVertexNormals(),r}var Ss=e=>`vec3[${e.length}](${e.map(t=>`vec3(${t.map(o=>{let s=String(o);return/\./.test(s)?s:s+"."}).join(",")})`).join(",")})`,Sa=[[-.6,-.16,.34],[-.5,.16,.78],[-.22,-.19,.6],[-.15,.2,.98],[.17,-.17,.42],[.27,.19,.74],[.5,-.12,.92],[.6,.13,.5]],ka=[[-.62,-.1,.62],[-.4,-.03,.22],[-.33,-.17,.48],[-.08,-.07,.8],[.16,-.16,.3],[.29,-.04,.56],[.5,-.13,.9],[.64,-.05,.34]];function Mr(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!1,e.color.set(16777215),e.onBeforeCompile=s=>{t(s),s.vertexShader=`varying vec3 vStone; attribute float fresh; varying float vFresh;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position; vFresh=fresh;`),s.uniforms.uWoodTile=Fe,s.uniforms.uCleanDay=wt,s.uniforms.uNoSun=Re,s.fragmentShader=We+`varying vec3 vStone; varying float vFresh; uniform float uCleanDay, uNoSun;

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
        const vec3 TREAD[8]=${Ss(Sa)}, FRONT[8]=${Ss(ka)};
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

        float lip=min(max(p.z-.262-.5*torn.y,abs(p.x)-.655),.022-.018*t.g+p.y)+.008*(t.b-.4); stone=mix(stone,vec3(.690,.606,.474)*(.92+.12*body),drawn(lip,px)*(.30+.60*drawn(f.r-.46,.02))*smoothstep(-.20,-.04,p.z+.10*torn.x));
        float gone=dot(p.xz-vec2(.7,.31),vec2(.83,1.17))+.215+.35*torn.x; float knock=drawn(gone*.7,px)*drawn(.072+p.y+.5*torn.y,px);
        stone=mix(stone,mix(vec3(.470,.392,.330),vec3(.610,.520,.420),drawn(gone-.095+.8*torn.y,px)),knock); stone*=1.-.34*drawn(.0045-abs(gone*.7),px)*drawn(.072+p.y,px)*fine_;


        { float f_=vFresh+.32*(t.g-.5)+.22*torn.x+.15*hair, fr_=smoothstep(.30,.62,f_)*step(.02,vFresh), fw_=max(fwidth(f_),1e-4), rim_=(1.-smoothstep(.5,1.5,abs(f_-.34)/fw_))*step(.02,vFresh)*(1.-smoothstep(.003,.008,px))*smoothstep(.25,.55,t.b+.3);
          stone=mix(stone,mix(vec3(.668,.612,.524),vec3(.420,.398,.414),front)*(.93+.12*body),fr_*.42*(1.-.5*smoothstep(.006,.016,px)));
          stone*=1.-.22*rim_; }

        { vec2 dq_=vec2(p.x,p.y)*vec2(130.,130.), dc_=floor(dq_); float dh_=fract(sin(dot(dc_,vec2(127.1,311.7)))*43758.5453), dr_=length(fract(dq_)-.3-.4*fract(vec2(dh_*13.7,dh_*7.1)));
          float sp_=step(.93-.06*t.b,dh_)*(1.-smoothstep(.16,.16+px*130.,dr_*(1.2-.5*fract(dh_*31.))))*smoothstep(.30,.60,abs(p.x))*smoothstep(-.03,-.10,p.y)*front*(1.-smoothstep(.004,.012,px));
          stone=mix(stone,vec3(.80,.78,.72),sp_*.28); }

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
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var Or=`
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
}`;var za={z:.958,top:4.55},La={z:.99,top:4.538};function qr({v:e,tri:t,grain:o}){let s=rt[0],f=(s.x[0]+s.x[1])/2,d=9794382,u=7096885,n=(r,c,_,p,A)=>{t(r,c,_,A),t(r,_,p,A)};function w(r,c,_,p,A,L,a,g,m,i,S=!1){let k=v=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([N,z])=>{let R=N*A/2,B=z*L/2,H=r(c+R,_+B,p+v);return H.uv=S?[B+_,R+c+v,.8]:[R+c,B+_+v,.8],H}),l=k(0),b=k(a);o(v=>v.uv),n(...b,g),n(...l.slice().reverse(),m);for(let v=0;v<4;v++){let N=(v+1)%4;n(l[v],l[N],b[N],b[v],v===2?i:m)}o(null)}function x(r,c){let _=-6.91+.558*c,p=4.218,A=.683*c,L=(l,b=0)=>{let v=.043-b;return[r(_-v,p+b,l),r(_+v,p+b,l),r(_+v,p+.144,l),r(_-v,p+.144,l)]},a=L(.01),g=L(.244),m=L(.25,.005);for(let l of[0,1,3]){let b=(l+1)%4;o(v=>[v.z+A,(l?v.y:v.x)+.59*A,.8]),n(a[l],a[b],g[b],g[l],u),n(g[l],g[b],m[b],m[l],d)}let i=.33*Math.sin(c*2.64);o(l=>{let b=l.x-f-_,v=b/.038+i;return[A+1.6*b,.37*A+.87*(l.y-p)-.016*v*v,.9]});let S=m[0],k=m[3];for(let l=1;l<=4;l++){let b=m[0].clone().lerp(m[1],l/4),v=m[3].clone().lerp(m[2],l/4);n(S,b,v,k,d),S=b,k=v}o(null)}function h(){let r=(c,_,p)=>e(f+c,_,s.hinge[1]+p);for(let c=0;c<23;c++)x(r,c);y(e,za)}function y(r,{z:c,top:_}){let p=-5.355,A=0;for(;p<8.285;){let L=Math.min(.36+.13*(.5+.5*Math.sin(A*2.39)),8.285-p),a=_+.006*Math.sin(A*1.73),g=.004*Math.sin(A*3.1+.6);w(r,p+L/2,(a+_-.08)/2,c-.03+g,L+.001,a-_+.08,.03,[10324588,10982517,9732452][A%3],8219731,11574396),p+=L,A++}w(r,1.465,_-.041,c-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>y((r,c,_)=>e(2.93-r,c,-7.025-_),La)}}function Hr(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),s=e.getY(t),f=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;s>f&&s>4.3&&e.setY(t,f)}}var ke={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},et={v:.508,height:.056,run:.42};function Fr(e){let{position:t,uv:o}=e.attributes,s=e.index,f=new Set,d=new Set;for(let n=0;n<s.count;n+=3){let w=[s.getX(n),s.getX(n+1),s.getX(n+2)],x=w.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&o.getY(h)>.74&&o.getY(h)<.775);w.forEach(h=>(x?f:d).add(h))}let u=0;for(let n of f)if(!d.has(n)){let w=t.getX(n),x=t.getY(n),h=t.getZ(n),y=x+.8167*Math.abs(h+3.5125)-8.057,r=Math.min(1,Math.max(0,w<0?-4.98-w:w-7.91)/.4);o.setXY(n,h*et.run,et.v+et.height*Math.min(1,Math.max(0,r>.9?.5+y*3.2:r*.5))),u++}return{count:u,shared:f.size-u}}function Cr(e){let{position:t,uv:o}=e.attributes,s=e.index,f=r=>{let c=t.getX(r),_=t.getY(r),p=t.getZ(r);return(c<ke.x[0]||c>ke.x[1])&&_>ke.y[0]&&_<ke.y[1]&&p>ke.z[0]&&p<ke.z[1]},d=r=>t.getX(r)>7.89&&t.getY(r)>.004&&t.getY(r)<.09&&t.getZ(r)>-5.85&&t.getZ(r)<-4.57,u=r=>t.getX(r)>7.88&&t.getX(r)<7.915&&t.getZ(r)>.705&&t.getZ(r)<.74&&t.getY(r)>3.9&&t.getY(r)<4.74,n=new Set,w=new Set,x=0,h=0;for(let r=0;r<s.count;r+=3){let c=[s.getX(r),s.getX(r+1),s.getX(r+2)];if(c.every(d)){for(let p=1;p<3;p++)s.setX(r+p,c[0]);x++}if(c.every(u)){for(let p=1;p<3;p++)s.setX(r+p,c[0]);h++}let _=c.every(f)?n:w;c.forEach(p=>_.add(p))}let y=0;for(let r of n)if(!w.has(r)){let c=t.getX(r),_=t.getY(r),p=t.getZ(r);o.setXY(r,(c+p)*et.run,et.v+et.height*(_-ke.y[0])/(ke.y[1]-ke.y[0])),y++}return{count:y,shared:n.size-y,planks:x,ribbons:h}}var Na=typeof window<"u"&&new URLSearchParams(location.search).has("embed")&&window.parent!==window,zs=[],$r=e=>{zs.push(e)},Ls=!1,Dr=()=>{Ls=!0},Aa=e=>{for(let t of zs)t(e);Na&&!Ls&&window.parent.postMessage({isola:"v1",...e},location.origin)},Ra={opening:!1};function Ir(e,t,o){return new Promise(s=>{let f=null,d=!1,u=()=>{clearTimeout(n),removeEventListener("message",w),s(f)},n=setTimeout(()=>{d||u()},2500);function w(x){x.origin!==location.origin||!x.data||(x.data.isola==="ack"?(d=!0,Ra.opening=!!x.data.opening):x.data.isola==="go"&&(x.data.world instanceof Blob&&(f=x.data.world),u()))}addEventListener("message",w),Aa({type:"hello",glb:e,build:t,bytes:o})})}var Ns="textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s)";if(!We.includes(Ns))throw new Error("shore-wood: the read in wood-brush.js has changed");var As=We.replace(Ns,()=>"textureLod(uWoodTile,at,log2(max(1.,px*.76*float(textureSize(uWoodTile,0).x))))");var{sin:be,cos:Te,PI:De,abs:he,min:ae,max:X,hypot:mt,floor:Yt,sign:Ba}=Math,G=(e,t,o)=>new J(e,t,o),Ne={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Ma=1,Oa=2,Rs=3,Ta=4,Bs=5,Ea=6,Ms=7,Os=8,Ts=9,Xt=10,qa=11,Ha=12,Fa=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Ca={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},tt=e=>e<=0?0:e>=12?13:e+.5,Wa=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Es=(e,t,o,s,f)=>t+.5*f*(o-e+f*(2*e-5*t+4*o-s+f*(3*(t-o)+s-e))),ht=(e,t)=>{if(e<0){let s=ht(0,t),f=ht(1,t);return s.map((d,u)=>2*d-f[u])}if(e>12){let s=ht(12,t),f=ht(11,t);return s.map((d,u)=>2*d-f[u])}if(e===0||e===12){let s=Ca[e?1:-1][t];return[s[0],.0175,s[1]]}let o=Fa[he(e-6)][t];return[Wa[e],o[0],o[1]]},$a=Array.from({length:7},(e,t)=>Array.from({length:15},(o,s)=>ht(s-1,t))),ve=(e,t)=>{let o=ae(12.99999,X(0,t*13)),s=ae(11,X(0,o<1.5?0:Yt(o-.5))),f=tt(s),d=tt(s+1),u=d-f,n=(o-f)/u,w=$a[e],x=(h,y)=>{let r=h?tt(h)-tt(h-1):1.5,c=h<12?tt(h+1)-tt(h):1.5,_=(w[h+1][y]-w[h][y])/r,p=(w[h+2][y]-w[h+1][y])/c;return(_*c+p*r)/(r+c)};return[0,1,2].map(h=>{let y=w[s+1][h],r=w[s+2][h],c=x(s,h)*u,_=x(s+1,h)*u,p=n*n,A=p*n;return(2*A-3*p+1)*y+(A-2*p+n)*c+(3*p-2*A)*r+(A-p)*_})},Da=(e,t)=>e<0?ve(0,t).map((o,s)=>2*o-ve(1,t)[s]):e>6?ve(6,t).map((o,s)=>2*o-ve(5,t)[s]):ve(e,t),Le=(e,t)=>{let o=ae(5,Yt(t)),s=t-o,f=[-1,0,1,2].map(d=>Da(o+d,e));return[0,1,2].map(d=>Es(f[0][d],f[1][d],f[2][d],f[3][d],s))},dt=(e,t)=>{let s=Le(X(0,e-.004),t),f=Le(ae(1,e+.004),t),d=Le(e,X(0,t-.05)),u=Le(e,ae(6,t+.05)),n=G(f[0]-s[0],f[2]-s[2],f[1]-s[1]);return G(u[0]-d[0],u[2]-d[2],u[1]-d[1]).cross(n).normalize().multiplyScalar(-1)},At=e=>{let t=0,o=1;for(let s=0;s<24;s++){let f=(t+o)/2;ve(4,f)[0]<e?t=f:o=f}return(t+o)/2},_e=.027,Ie=(e,t,o=_e)=>{let s=Le(e,t),f=dt(e,t);return G(s[0]-f.x*o,s[2]-f.y*o,X(.004,s[1]-f.z*o))},Ee=e=>{let t=0,o=1;for(let s=0;s<24;s++){let f=(t+o)/2;ve(6,f)[0]<e?t=f:o=f}return ve(6,(t+o)/2)},Ia=-.0605,ne={x:.48,w:.05,y:.058,t:.0175},qs=[[-.84,.055,.87,.15],[-.8,-.118,.89,-.07]],Hs=ne.y+ne.t+.018;function Xr(e=!1){let{put:t,index:o,mesh:s}=Wo(G(1,1,1),e,900),[f,d]=Ne.c,[u,n]=Ne.axis,w=(a,g)=>g?G(a.x*u-a.z*n,a.y,a.x*n+a.z*u):G(f+a.x*u-a.z*n,.02+a.y,d+a.x*n+a.z*u),x=(a,g,m,i,S)=>S?o.push(a,m,g,a,i,m):o.push(a,g,m,a,m,i),h=(a,g)=>a*20+g,y=(a,g,m=0)=>{let i=X(0,ae(1,(Ee(X(-1.2,ae(1.2,a)))[2]-g)/.2)),S=g<ne.y-.01?.3*X(0,1-X(0,he(he(a)-ne.x)-ne.w)/.07):0,k=.26*X(0,ae(1,(he(a)-.8)/.25));return X(.25,1-.38*i-S-k*(.4+.6*i))},r=e?26:46,c=.0062;for(let a of[1,-1])for(let g=0;g<6;g++)for(let m of[0,1]){let i=e?[0,.5,1]:[0,.33,.67,1],S=[],k=m?[...i.map(l=>[l,-_e-c*.8*(1-l),0]),[1,-_e-c*.8,1]]:[[0,-.001,1],[0,c-.0014,1],...i.map(l=>[l+(l?0:.02),c*(1-l),0])];for(let[l,b,v]of k){let N=[];for(let z=0;z<=r;z++){let R=z/r,B=R,H=ae(6,g+l),$=Le(B,H),W=dt(B,H),U=ae(1,ae(B,1-B)*14),F=m?b:b*U,O=G($[0]+W.x*F,$[2]+W.y*F,X(m?.003:0,$[1]+W.z*F)),C=G(0,1,0).addScaledVector(W,-W.y).normalize(),E=m?v?C.clone():W.clone().multiplyScalar(-1):v?C.clone().multiplyScalar(-1).addScaledVector(W,.35):W.clone();E.normalize(),O.z*=a,E.z*=a;let q=$[0],K=(l-.5)*2,T=mt(...ve(g+1,B).map((M,V)=>M-ve(g,B)[V]))/2;N.push(t(w(O),w(E,1),[q,K*T,v?1:0,h(m?Oa:Ma,g+(a<0?6:0))],[T,1,1.2,m?y(q,$[2])*(v?.62:1):v?.5:1]))}S.push(N)}for(let l=0;l+1<S.length;l++){if(!m&&l===1)continue;let b=m&&l===S.length-2?a>0:a>0!=!!m;for(let v=0;v<r;v++)x(S[l][v],S[l+1][v],S[l+1][v+1],S[l][v+1],b)}}function _(a,g,m,i,S,{r:k=.004,caps:l=[1,1],shade:b=()=>1,h:v=null}={}){let N=e?1:2,z=4*(N+1),R=[],B=[];for(let O=0;O<=g;O++)B.push(m(O/g));let H=0,$=B.map(([O,C],E)=>{let q=B[X(0,E-1)][0],K=B[ae(g,E+1)][0],T=K.clone().sub(q).normalize(),M=C.clone().addScaledVector(T,-C.dot(T)).normalize();return[O,T,M,T.clone().cross(M)]}),W=B.reduce((O,C,E)=>O+(E?C[0].distanceTo(B[E-1][0]):0),0),U=(O,C)=>{let[E,q,K,T]=$[O],[M,V]=v?v(O/g):[i,S],P=[],j=ae(k,M*.8,V*.8),I=C?j*.45:0;for(let Z=0;Z<4;Z++)for(let oe=0;oe<=N;oe++){let D=(Z+oe/N)*De/2,te=[1,-1,-1,1][Z],xe=[1,1,-1,-1][Z],ie=Te(D),se=be(D),de=te*(M-j-I)+ie*j,ce=xe*(V-j-I)+se*j,ge=E.clone().addScaledVector(K,de).addScaledVector(T,ce),me=K.clone().multiplyScalar(ie).addScaledVector(T,se).addScaledVector(q,C*.8).normalize();P.push(t(w(ge),w(me,1),[H-W/2,de,ce,a],[M,V,W/2,b(ge,me)]))}return P},F=ae(.0035,W/g*.3);for(let O=0;O<=g;O++)if(O&&(H+=B[O][0].distanceTo(B[O-1][0])),O===0&&l[0])R.push(U(0,-1)),$[0][0]=$[0][0].clone().addScaledVector($[0][1],F),R.push(U(0,0));else if(O===g&&l[1]){let C=$[g][0].clone();$[g][0]=C.clone().addScaledVector($[g][1],-F),R.push(U(g,0)),$[g][0]=C,R.push(U(g,1))}else R.push(U(O,0));for(let O=0;O+1<R.length;O++)for(let C=0;C<z;C++)x(R[O][C],R[O][(C+1)%z],R[O+1][(C+1)%z],R[O+1][C]);for(let O of[0,1])if(l[O]){let C=R[O?R.length-1:0],[E,q]=$[O?g:0],K=q.clone().multiplyScalar(O?1:-1),T=t(w(E),w(K,1),[(O?1:-1)*W/2,0,0,a],[i,S,W/2,b(E,K)]);for(let M=0;M<z;M++)O?o.push(T,C[M],C[(M+1)%z]):o.push(T,C[(M+1)%z],C[M])}}let p=G(0,0,1),A=G(0,1,0);{let a=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=a.length-1,m=k=>{let l=ae(g-1e-6,k*g),b=Yt(l),v=l-b,N=R=>a[X(0,ae(g,R))];return[0,1].map(R=>Es(N(b-1)[R],N(b)[R],N(b+1)[R],N(b+2)[R],v))},i=k=>.026+.012*X(0,ae(1,(he(k)-.8)/.3)),S=k=>{let l=m(X(0,k-.01)),b=m(ae(1,k+.01)),v=mt(b[0]-l[0],b[1]-l[1]);return[-(b[1]-l[1])/v,(b[0]-l[0])/v]};_(h(Ms,0),e?40:70,k=>{let l=m(k),b=S(k),v=i(l[0]);return[G(l[0]+b[0]*v,l[1]+b[1]*v,0),p]},.0175,.03,{r:.006,h:k=>[.0175+.002*X(0,he(k-.5)*2-.93)/.07,i(m(k)[0])]});for(let k of[1,-1])_(h(Ms,k>0?1:2),9,l=>{let b=k>0?1:0,v=l*5.9+.05,N=Le(b,v);return[G(N[0]-k*(.04-.006*l),N[2]+.012*(1-l),0),p]},.023,.016,{r:.004,shade:l=>y(l.x,l.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((a,g)=>{let m=At(a);_(h(Rs,g),e?18:30,i=>{let S=i*2-1,k=he(S)*5.88,l=Ie(m,k,_e+.0085);if(k<.9){let b=Ie(m,.9,_e+.0085);l.y=X(l.y,b.y)}return l.z*=Ba(S)||1,he(S)<.02&&(l.z=0),[l,G(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:i=>y(i.x,i.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([a,g],m)=>{let i=S=>-.0585+.078*S*S+.002*be(m*2.1);_(h(Ta,m),e?6:12,S=>{let k=(S*2-1)*g;return[G(k+.008*be(m*3),i(k),a*(1-.1*(k/g)**2)),p]},.048,.0065,{r:.0035,shade:(S,k)=>y(S.x,S.y+.03)*(k.y<-.3?.5:1)*(1-.22*X(0,(he(S.z)-.2)/.06))})});{let a=Ia,g=e?8:9,m=1,i=[],S=b=>{let v=At(b);if(Ie(v,0,_e).y>=a)return 0;let N=0,z=3;for(let R=0;R<22;R++){let B=(N+z)/2;Ie(v,B,_e).y<a?N=B:z=B}return X(0,Ie(v,N,_e).z-.002)},k=0,l=0;for(let b=0;b<1.2&&S(b)>.004;b+=.01)l=b;for(let b=0;b>-1.2&&S(b)>.004;b-=.01)k=b;for(let b=0;b<=g;b++){let v=k+(l-k)*b/g,N=S(v),z=[];for(let R=0;R<=m;R++){let B=(R/m*2-1)*N;z.push(t(w(G(v,a,B)),w(G(0,1,0),1),[v,B,0,h(Ha,0)],[X(N,.001),1,1,1]))}i.push(z)}for(let b=0;b<g;b++)for(let v=0;v<m;v++)x(i[b][v],i[b][v+1],i[b+1][v+1],i[b+1][v],!1)}{let a=e?7:10,g=.038,m=2.55,i=G(Te(m),0,be(m)),S=G(0,1,0),k=G(-be(m),0,Te(m)),l=G(-.22,-.0465+.078*.22*.22+g,-.012),b=h(Xt,5),v=(z,R,B)=>{let H=R/a*De*2,$=S.clone().multiplyScalar(Te(H)).addScaledVector(k,be(H));return[l.clone().addScaledVector(i,z).addScaledVector($,B),$,H]},N=z=>.06+.042*(1-Te(z/a*De*2))/2;for(let z of[0,1]){let R=g-.0016*z,B=[],H=[],$=z?-1:1;for(let F=0;F<a;F++){let[O,C]=v(-.045,F,R),[E]=v(-.045+N(F),F,R),q=C.clone().multiplyScalar($);B.push(t(w(O),w(q,1),[-.045,F/a,z,b],[1,1,1,1])),H.push(t(w(E),w(q,1),[-.045+N(F),F/a,z,b],[1,1,1,1]))}let W=t(w(l.clone().addScaledVector(i,-.045)),w(i.clone().multiplyScalar(z?1:-1),1),[-.045,0,z,b],[1,1,1,1]),U=[];for(let F=0;F<a;F++){let[O]=v(-.045,F,R);U.push(t(w(O),w(i.clone().multiplyScalar(z?1:-1),1),[-.045,F/a,z,b],[1,1,1,1]))}for(let F=0;F<a;F++){let O=(F+1)%a;x(B[F],B[O],H[O],H[F],!!z),o.push(...z?[W,U[F],U[O]]:[W,U[O],U[F]])}}}for(let a of[1,-1])_(h(Rs,a>0?10:11),e?10:18,g=>{let m=(g*2-1)*.74,i=At(m),S=3,k=6;for(let b=0;b<18;b++){let v=(S+k)/2;Le(i,v)[2]<.029?S=v:k=v}let l=Ie(i,S,_e+.021);return l.y=.029,l.z*=a,[l,A]},.0125,.0065,{r:.003,shade:g=>y(g.x,g.y)});for(let a of[1,-1]){let g=At(a*ne.x),m=4,i=6;for(let k=0;k<18;k++){let l=(m+i)/2;Le(g,l)[2]<ne.y?m=l:i=l}let S=Ie(g,m,_e+.004).z;_(h(Os,a>0?1:0),12,k=>[G(a*ne.x,ne.y+.003*Te((k-.5)*De),(k*2-1)*S),G(1,0,0)],ne.w,ne.t,{r:.006,shade:(k,l)=>(l.y<-.3?.42:1)*(1-.34*X(0,(he(k.z)-.28)/.13))});for(let k of[1,-1]){let l=Ee(a*ne.x);_(h(Os,2+(a>0?2:0)+(k>0?1:0)),6,b=>{let v=b*De/2,N=l[2]-ne.y-.012;return[G(a*ne.x,ne.y+ne.t+.004+N*(1-Te(v))*.92,k*(S-.004-.07*(1-be(v))+.01*b)),G(1,0,0)]},.0095,.009,{r:.003,h:b=>[.0095,.007+.009*be(b*De)],shade:()=>.86})}}for(let a of[1,-1]){let g=(m,i,S)=>{let k=m,l=ve(6,k),b=dt(k,5.9),v=mt(b.x,b.z)||1,N=G(b.x/v,0,b.z/v);return G(l[0]+N.x*i,l[2]+S,X(.012,l[1]+N.z*i)*a)};_(h(Bs,a>0?0:1),e?30:54,m=>{let i=dt(m,5.9),S=mt(i.x,i.z)||1;return[g(m,-.0145,.0275),G(i.x/S,.12,a*i.z/S)]},.0295,.0265,{r:.007,shade:(m,i)=>{let S=i.z*a<-.3;return i.y<-.4?.5:S?.74:1}}),_(h(Ea,a>0?0:1),e?30:54,m=>{let i=dt(m,5.8),S=mt(i.x,i.z)||1;return[g(m,.0065,-.0165),G(0,1,0).addScaledVector(G(i.x/S,0,a*i.z/S),-.12)]},.0125,.0085,{r:.006,shade:(m,i)=>i.y<-.4?.72:1})}for(let[a,g,m]of[[1,.945,1.225],[-1,.93,1.262]]){let i=e?5:9,S=e?4:8,k=v=>X(.003,Ee(a*v)[1]-.03),l=(v,N)=>Ee(a*v)[2]+.03+.008*(1-N*N),b=[];for(let v=0;v<=i;v++){let N=g+(m-g)*v/i,z=[];for(let R=0;R<=S;R++){let B=R/S*2-1,H=v===0?.035*(1-B*B):.035*(1-B*B)*(1-v/i)**2;z.push(t(w(G(a*(N+H),l(N,B),B*k(N))),w(G(0,1,.06*B).normalize(),1),[a*(N+H),B*k(N),0,h(Ts,a>0?0:1)],[k(N),1,1.3,1-.3*X(0,he(B)-.72)/.28]))}b.push(z)}for(let v=0;v<i;v++)for(let N=0;N<S;N++)x(b[v][N],b[v][N+1],b[v+1][N+1],b[v+1][N],a<0);_(h(Ts,a>0?2:3),e?6:12,v=>{let N=v*2-1;return[G(a*(g+.035*(1-N*N)),l(g,N)-.01,N*(k(g)+.006)),A]},.0125,.007,{r:.004,shade:(v,N)=>N.y<-.3?.5:.95})}for(let a of[1,-1]){let m=Ee(.15),i=m[2]+.054,S=a*(m[1]-.016);_(h(Bs,a>0?2:3),4,l=>[G(.15+(l-.5)*.17,i+.0045,S),p],.023,.0085,{r:.005});let k=l=>{let b=(l-.5)*1.36*De;return G(.15+.024*be(b)*(1+.1*he(l-.5)*2),i+.052-.03*Te(b),S)};_(h(Xt,0),e?9:16,l=>[k(l),p],.0052,.0046,{r:.0044}),_(h(Xt,1),2,l=>[G(.15,i+.008+.016*l,S),p],.0064,.0064,{r:.006})}return qs.forEach(([a,g,m,i],S)=>_(h(qa,S),e?9:22,k=>[G(a+(m-a)*k,Hs+.002*be(k*3.1),g+(i-g)*k),p],.015,.015,{r:.0145,shade:(k,l)=>l.y<-.5?.55:1,h:k=>{let l=X(0,ae(1,(k-.7)/.13)),b=l*l*(3-2*l),v=X(0,(k-.965)/.035);return[(.0125+.0025*ae(1,k/.08))*(1-b)+.05*b*(1-.22*v*v),.015*(1-b)+.0052*b]}})),s()}var ze=e=>{let t=String(+e.toFixed(5));return e<0?"("+(/\./.test(t)?t:t+".")+")":/\./.test(t)?t:t+"."},Pa=[.17,-.92],Fs=As+`
uniform float uBoatLow, uBoatNone;
float halfBreadth(float x){ float q=max(0.,1.-x*x/1.5876); return .4985*pow(q,.8); }

float shadeInBoat(vec3 at,float kind){
  vec2 lean=vec2(${Pa.map(ze)}), wave=.0050*(vec2(bnNoise(at.xz*17.),bnNoise(at.zx*15.+7.))-.5)+.0024*(vec2(bnNoise(at.xz*61.+3.),bnNoise(at.zx*57.+11.))-.5), p=at.xz+wave; float in_=-1.;
  float top=.150+.070*at.x*at.x, up=top-at.y; if(up>.012&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; in_=max(in_,q.y-(halfBreadth(q.x)-.046)); }
  up=${ze(ne.y+ne.t)}-at.y; if(up>.030&&kind!=1.){ vec2 q=p-lean*up; in_=max(in_,min(${ze(ne.w)}-abs(abs(q.x)-${ze(ne.x)}),halfBreadth(q.x)-abs(q.y))); }
  up=.150+.110*at.x*at.x-at.y; if(up>.030&&kind!=1.&&kind!=5.&&kind!=9.){ vec2 q=p-lean*up; float w=q.y/max(.05,halfBreadth(q.x)); in_=max(in_,abs(q.x)-.935-.035*(1.-w*w)); }
  up=${ze(Hs)}-at.y; if(up>.006&&kind!=11.&&kind!=1.){ vec2 q=p-lean*up;
    ${qs.map(([e,t,o,s])=>`{ float f=(q.x-(${ze(e)}))/${ze(o-e)}; if(f>.0&&f<1.) in_=max(in_,mix(.0135,.049,smoothstep(.70,.83,f))-abs(q.y-(${ze(t)})-(${ze(s-t)})*f)); }`).join(`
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
`;function Ws(e){let t=e.geometry,{position:o,uv:s}=t.attributes;if(s?.count!==288||o.count!==s.count)return null;let f=Array.from({length:32},()=>new J),d=new Uint8Array(32),u=new J,n=new le(new Float32Array(s.count*3),3);for(let p=0;p<s.count;p++){let A=Math.round(31*s.getX(p));if(A<0||A>31)return null;s.getY(p)<.99&&(f[A].add(u.fromBufferAttribute(o,p).applyMatrix4(e.matrixWorld)),d[A]++)}if(d.some(p=>p!==8))return null;let w=e.userData.tie||new J(.006,0,.06),x=new Float32Array(32),h=new J,y=0,r=0,c=0;for(let p=0;p<f.length;p++){let A=Math.max(0,(p-2)/29),L=4*A*(1-A);f[p].multiplyScalar(1/d[p]).addScaledVector(w,fo.smoothstep(A,.9,1)),p&&(u.subVectors(f[p],f[p-1]),x[p]=x[p-1]+u.length(),u.normalize(),h.addScaledVector(u,A-r),y+=u.y*(L-c)),r=A,c=L}if(Math.abs(y)<.01)return null;for(let p=0;p<s.count;p++){let A=Math.round(31*s.getX(p));n.setXYZ(p,Math.max(0,(A-2)/29),x[A],s.getY(p))}t.setAttribute("cord",n);let _=e.userData.dry?()=>({depth:0,arc:-9}):p=>{let A=1/0,L=0;for(let a=3;a<31;a++){let g=(a-2)/29,m=6.75*g*g*(1-g),i=(f[a].y-(p-.004))/m;i<A&&(A=i,L=a)}return{depth:Math.max(0,A),arc:x[L]}};return{eye:f[2],sag:h.divideScalar(y),tie:w,slack:_}}var $s=`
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
`,pe={x:-.93,r:.0135,y:.645,sag:.085,turns:2.15,side:-1,lean:[.01,-.006]},[Zt,Jt]=yt.centre,[Bt,Mt]=yt.axis,Cs=(e,t,o)=>new J(Zt+e*Bt-t*Mt,o,Jt+e*Mt+t*Bt),Rt=(e,t,o)=>new J(Ne.c[0]+e*Ne.axis[0]-t*Ne.axis[1],.02+o,Ne.c[1]+e*Ne.axis[1]+t*Ne.axis[0]);function Ga(e=.086){let t=(pe.y+1.25)/2.126,o=pe.lean[0]*t,s=pe.side*yt.middle+pe.lean[1]*t,f=e*(1-.045*t)*.985+pe.r*.82,d=Ee(pe.x),u=Rt(pe.x+.025,d[1]-.01,d[2]+.05),n=(u.x-Zt)*Bt+(u.z-Jt)*Mt,w=-(u.x-Zt)*Mt+(u.z-Jt)*Bt,x=Math.atan2(w-s,n-o),h=Math.hypot(n-o,w-s),y=Math.acos(Math.min(1,f/h));for(let r of[x+y,x-y]){let c=o+f*Math.cos(r),_=s+f*Math.sin(r);if((c-n)*Math.sin(r)-(_-w)*Math.cos(r)>0)return{s:o,t:s,R:f,a0:r,at:Cs(c,_,pe.y)}}return{s:o,t:s,R:f,a0:x,at:Cs(o+f*Math.cos(x),s+f*Math.sin(x),pe.y)}}function ei(e=.086){let t=m=>Ee(m),o=Ga(e),s=pe.r,f=[],d=t(-1.02),u=t(-.99),n=t(pe.x+.025);f.push(Rt(-1.03,.1,d[2]+.01),Rt(-.985,.18,u[2]+.046),Rt(pe.x+.025,n[1]-.01,n[2]+.05));let w=f[2],x=o.at;for(let m=3;m<32;m++){let i=(m-2)/29,S=w.clone().lerp(x,i);S.y-=pe.sag*4*i*(1-i)*(1-.35*i),f.push(S)}let h=new Float32Array(288*3),y=new Float32Array(288*3),r=new Float32Array(288*2),c=[],_=new J,p=new J,A=new J,L=new J,a=new J(0,1,0);for(let m=0;m<32;m++){_.subVectors(f[Math.min(31,m+1)],f[Math.max(0,m-1)]).normalize(),a.addScaledVector(_,-a.dot(_)).normalize(),A.crossVectors(_,a),p.copy(a);for(let i=0;i<9;i++){let S=i/8*Math.PI*2,k=m*9+i;L.copy(p).multiplyScalar(Math.cos(S)).addScaledVector(A,Math.sin(S)),h.set([f[m].x+L.x*s,f[m].y+L.y*s,f[m].z+L.z*s],k*3),y.set([L.x,L.y,L.z],k*3),r.set([m/31,i/8],k*2)}}for(let m=0;m<31;m++)for(let i=0;i<8;i++){let S=m*9+i,k=S+1,l=S+9,b=S+10;c.push(S,l,k,k,l,b)}let g=new nt;return g.setAttribute("position",new le(h,3)),g.setAttribute("normal",new le(y,3)),g.setAttribute("uv",new le(r,2)),g.setIndex(c),g.computeBoundingSphere(),g}var re={c:{value:new J(0,.02,0)},axis:{value:new Ge(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1},Is={value:0};function ii(e,t={value:.02}){re.level=t,e.then(o=>{re.c.value.set(o.center[0],.02,o.center[1]);let s=0,f=[1,0];for(let d of o.polygon)for(let u of o.polygon){let n=u[0]-d[0],w=u[1]-d[1],x=n*n+w*w;x>s&&(s=x,f=[n,w])}re.axis.value.set(f[0],f[1]).normalize(),re.ready=!0}).catch(()=>{})}var ot=e=>2*Math.PI/e;function ci(e,t=re.level.value){Is.value=e,re.heave.value=t-.02+.02*Math.sin(e*ot(4.3))+.008*Math.sin(e*ot(3.1)+1.3),re.roll.value=.021*Math.sin(e*ot(4.7)+.7)+.009*Math.sin(e*ot(3.3)),re.pitch.value=.012*Math.sin(e*ot(3.9)+2)+.005*Math.sin(e*ot(5)+.4)}function li(e,t,o){t.updateWorldMatrix(!0,!1);let s=o&&Ws(t),f={value:t.matrixWorld.clone().invert()},d=e.onBeforeCompile;e.onBeforeCompile=u=>{if(d&&d.call(e,u),Object.assign(u.uniforms,{uBoatC:re.c,uBoatAxis:re.axis,uBoatHeave:re.heave,uBoatRoll:re.roll,uBoatPitch:re.pitch,uBoatInv:f}),s){let w=s.slack(re.level.value);Object.assign(u.uniforms,{uEye:{value:s.eye},uSag:{value:s.sag},uTie:{value:s.tie},uSlack:{value:w.depth},uWetArc:{value:w.arc},uLineTime:Is})}o||Object.assign(u.uniforms,{uBoatSea:re.level,uWoodTile:Fe,uBoatLow:gt,uBoatNone:Re});let n=s?"varying vec3 vLay; uniform float uWetArc, uLineTime;":o?"":"varying vec4 vHull, vOak, vOakHalf; varying vec3 vPlank;";u.vertexShader=n+(s?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie; uniform float uSlack;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
      }`),u.fragmentShader=n+(o?"":$o+Fs)+u.fragmentShader.replace("#include <opaque_fragment>",(s?Ds:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull,normalize(vPlank));")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(s?"mooring":o?"rope":"hull-brushed")}function ui(e,t,o,s,f,d){let u=e.position,n=e._root3q,w=s.elements,x=u.array,h=n.array;if(!(x instanceof Int16Array&&u.normalized&&h instanceof Int16Array))return()=>null;let y=u.isInterleavedBufferAttribute?u.data.stride:u.itemSize,r=u.offset||0,c=o.x/32767,_=o.y/32767,p=o.z/32767,A=w[0]/32767,L=w[5]/32767,a=w[10]/32767,g=f<=2.04?[2.04]:[1,4,8];function m(i,S,k,l,b,v,N){for(let z=i;z<S;z++){let R=t[z],B=t[z+1];if(R===B)continue;let H=h[R*4+3]*(8/32767);if(!H)continue;let $=w[12]+h[R*4]*A,W=w[13]+h[R*4+1]*L,U=w[14]+h[R*4+2]*a,F=(h[4*R]+32768>>11)*32+(h[4*R+2]+32768>>11),O=k[F];if(!O){O=new Float64Array(2+g.length*4);for(let P=0;P<O.length;P+=2)O[P]=1/0,O[P+1]=-1/0;k[F]=O,O.number=l.push(O)-1}N[z-i]=O.number,b[0]=Math.min(b[0],$),b[2]=Math.min(b[2],U),v[0]=Math.max(v[0],$),v[2]=Math.max(v[2],U);let C=0,E=0,q=0,K=0,T=0,M=0;for(let P=R*y+r,j=B*y+r;P<j;P+=y){let I=x[P],Z=x[P+2];C=Math.min(C,I),E=Math.max(E,I),q=Math.min(q,Z),K=Math.max(K,Z);let oe=x[P+1];T=Math.min(T,oe),M=Math.max(M,oe)}let V=_*Math.min(1,H);O[0]=Math.min(O[0],W+T*V),O[1]=Math.max(O[1],W+M*V);for(let P=0;P<g.length;P++){let j=Math.min(H,g[P]),I=2+P*4;O[I]=Math.min(O[I],$+C*c*j),O[I+1]=Math.max(O[I+1],$+E*c*j),O[I+2]=Math.min(O[I+2],U+q*p*j),O[I+3]=Math.max(O[I+3],U+K*p*j)}}}return(i,S)=>{let k=[],l=g.map(()=>[]),b=[1/0,0,1/0],v=[-1/0,0,-1/0],N=new Uint16Array(S-i);m(i,S,[],k,b,v,N);for(let z of k)for(let R=0;R<g.length;R++){let B=new po,H=2+R*4;B.min.set(z[H]-.39,z[0]-.19,z[H+2]-.39),B.max.set(z[H+1]+.39,z[1]+.02,z[H+3]+.39),l[R].push(B)}return{min:b,max:v,groups:l,knobs:d,tileOf:N}}}var Ps=e=>/^WEB_island_mat$|^WEB_HM_shore_/.test(e.material.name)||/^path_|step_stone$/.test(e.name),Gs={path_shale:.08,path_grass:.07,rod_fittings:.08},ut=[],st=new mo;function vi(e){return ut.length=0,e.traverse(t=>{t.isMesh&&(Gs[t.name]||t.userData.within)&&ut.push(t)}),ut}function Ua(e,t,o){let s=e.geometry;return s.boundingSphere||s.computeBoundingSphere(),st.copy(s.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(st.center.x-t.x,st.center.z-t.z)-st.radius>e.userData.within:st.center.distanceTo(t)-st.radius>Gs[e.name]*o}function xi(e,t,o,s=()=>null,f=()=>[],d=null,u=()=>null,n=()=>null){let w=new at,x=new $t,h=[],y=new at,r=new $t,c=new J,_=new Ge,p=0,A=[];function L(v,N,z,R){let B=A[p-1]||={at:new at().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return N&&B.look&&B.at.equals(v)&&B.block===z&&B.bank===R&&(!z||z.solid)||(B.n++,B.at.copy(v),B.look=N,B.block=z,B.bank=R),B.n}let a=jo(new at),g=new Map;function m(v,N){if(!v||!N)return v||N||null;let z=g.get(N);return(!z||z.bank!==v)&&g.set(N,z={bank:v,hides:R=>v.hides(R)||N.hides(R)}),z}function i(){for(;h.length;)h.pop().isolaOccluded=!1}function S(v,N=!1){if(d)for(let z of d.bodies)z.mesh.isolaRanges=!N&&v>0&&z.shown?.[v-1]||null;for(let z of t)z.mesh.isolaRanges=v>0&&z.runs?.[v-1]?.live?z.runs[v-1]:null}let k=e.onBeforeRender,l=e.onAfterShadows,b=e.onAfterRender;return e.onBeforeRender=function(v,N,z){k.apply(this,arguments),p++;let R=o.bladeView!==!1&&!o.lodRangeOff&&z.isPerspectiveCamera&&!z.isArrayCamera;R&&x.setFromProjectionMatrix(w.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));let B=R&&o.houseHides!==!1?s(z):null,H=R&&o.bankHides!==!1?n(z):null,$=m(H,B),W=o.bankBodies!==!1&&H?.things||null,U=R&&d?u(z):null,F=L(w,R,B,H);for(let E of t){let{mesh:q,c:K,width:T}=E;if(!K.cells)continue;let M=(E.runs||=[])[p-1]||={starts:new Int32Array(K.cells.first.length),counts:new Int32Array(K.cells.first.length),count:0,live:!1};if(M.live=!o.lodRangeOff,!M.live||!q.visible||q.isolaOccluded)continue;let V=K.cells.groups[T];(M.sight!==F||M.boxes!==V||M.culled!==q.frustumCulled||!Go(M.pass,E.pass))&&(Uo(E,V,R&&q.frustumCulled?x:null,q.frustumCulled?$:null,M),M.sight=F,M.boxes=V,M.culled=q.frustumCulled,M.pass=E.pass),!M.count&&R&&q.frustumCulled&&(q.isolaOccluded=!0,h.push(q))}let O=null;if(d)for(let E of d.bodies){let{mesh:q}=E,K=E.shown||=[];R&&E.frame&&E.frame!==O&&(O=E.frame,r.setFromProjectionMatrix(y.copy(E.frame).invert().premultiply(w)),v?.getDrawingBufferSize&&o.roomLevels!==!1?(c.setFromMatrixPosition(z.matrixWorld).applyMatrix4(E.frame),c.grain=Ko.px/(.5*z.projectionMatrix.elements[5]*v.getDrawingBufferSize(_).y)):c.grain=0),R&&q.userData.early&&q.visible&&q.onBeforeRender(v,N,z);let T=R&&o.bodyRuns!==!1&&q.visible&&!q.isolaOccluded?d.pass(E,p-1,E.frame?r:x,E.indoors?U:m(E.frame||Ps(q)?null:W,E.house&&B?.solid?o.houseSelf===!1?null:B.self||null:B),E.frame?c:null,U||B&&!B.solid?0:F):null;K[p-1]=T,T&&!T.count&&(q.isolaOccluded=!0,h.push(q))}if(R&&ut.length&&v?.getDrawingBufferSize&&o.faint!==!1){c.setFromMatrixPosition(z.matrixWorld);let E=.5*Math.abs(z.projectionMatrix.elements[5])*(v.getRenderTarget()?.height||v.getDrawingBufferSize(_).y);for(let q of ut)q.visible&&!q.isolaOccluded&&Ua(q,c,E)&&(q.isolaOccluded=!0,h.push(q))}let C=m(W,B?.solid?B:null);if(C)for(let{mesh:E,drift:q}of f())(C===B||!Ps(E))&&E.visible&&!E.isolaOccluded&&E.geometry.boundingBox&&C.hides(a.local(E,q))&&(E.isolaOccluded=!0,h.push(E));S(p,!0)},e.onAfterShadows=function(){i(),S(p),l&&l.apply(this,arguments)},e.onAfterRender=function(){b&&b.apply(this,arguments),p=Math.max(0,p-1),S(p)},()=>{i(),p=0,S(0)}}function yi(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,x])=>x.isInterleavedBufferAttribute||x.isInstancedBufferAttribute||x.isGLBufferAttribute||!x.array||x.count!==o))return e;let s=t.map(([,x])=>({bytes:new Uint8Array(x.array.buffer,x.array.byteOffset,x.array.byteLength),size:x.itemSize*x.array.BYTES_PER_ELEMENT})),f=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),d=f.length-1,u=new(o>65535?Uint32Array:Uint16Array)(o),n=[],w=(x,h)=>{for(let{bytes:y,size:r}of s)for(let c=0,_=x*r,p=h*r;c<r;c++)if(y[_+c]!==y[p+c])return!1;return!0};for(let x=0;x<o;x++){let h=2166136261;for(let{bytes:r,size:c}of s)for(let _=x*c,p=_+c;_<p;_++)h=Math.imul(h^r[_],16777619);let y=(h^h>>>15)&d;for(;f[y]>=0&&!w(x,n[f[y]]);)y=y+1&d;f[y]<0&&(f[y]=n.length,n.push(x)),u[x]=f[y]}if(n.length>o*.9)return e;for(let[x,h]of t){let y=new h.array.constructor(n.length*h.itemSize);n.forEach((r,c)=>y.set(h.array.subarray(r*h.itemSize,(r+1)*h.itemSize),c*h.itemSize)),e.setAttribute(x,new le(y,h.itemSize,h.normalized))}return e.setIndex(new le(u,1)),e}var ja=2.823529411764706,Ka=2,Va=130,Qt=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Us(e,t,o=0,s=65536){let{nb:f,cnt:d,pat:u,root:n,phase:w,pos:x,hf:h,col:y}=e,r=new Uint32Array(f+1),c=new Map,_=new Map;for(let i=0;i<f;i++)r[i+1]=r[i]+d[i];let p=i=>u[i]*16+d[i],A=(i,S)=>(i+512)*1024+S+512,L=i=>[n[i*3]*1,n[i*3+2]*.68];for(let i=0;i<f;i++)if(w[i]<t){let[S,k]=L(i),l=A(Math.floor(S/256),Math.floor(k/256)),b=c.get(l);b||c.set(l,b=[]),b.push(i),b=_.get(p(i)),b||_.set(p(i),b=[]),b.push(i)}let a=new Float32Array(f);for(let i=0;i<f;i++)if(w[i]<t){let S=255;for(let k=r[i];k<r[i+1];k++)S=Math.min(S,h[k*4]);a[i]=S*ja}let g=(i,S,k)=>{let l=n[i*3+1]*.033,b=Math.floor(S/256),v=Math.floor(k/256),N=0,z=0;for(let R=b-1;R<=b+1;R++)for(let B=v-1;B<=v+1;B++)for(let H of c.get(A(R,B))||[]){if(a[H]>600)continue;let $=n[H*3]*1-S,W=n[H*3+2]*.68-k,U=1/($*$+W*W+900);N+=U*(n[H*3+1]*.033-a[H]),z+=U}return z?l-N/z:0},m=0;for(let i=0;i<f;i++){if(w[i]<t||w[i]>=s)continue;let[S,k]=L(i),l=Qt(o+i),b=Qt(o+i+1540483477),v=l*6.283185307179586,N=380+380*b,z=S+N*Math.cos(v),R=k+N*Math.sin(v),B=p(i),H=-1,$=1/0,W=Math.floor(z/256),U=Math.floor(R/256),F=g(i,S,k);if(F>Va)continue;for(let M=0;M<=3&&(M-1)*256<$;M++)for(let V=W-M;V<=W+M;V++)for(let P=U-M;P<=U+M;P++)if(Math.max(Math.abs(V-W),Math.abs(P-U))===M)for(let j of c.get(A(V,P))||[]){if(p(j)!==B)continue;let I=Math.hypot(n[j*3]*1-z,n[j*3+2]*.68-R)+Ka*Math.abs(a[j]-F);I<$&&($=I,H=j)}if(H<0){let M=_.get(B);if(!M)continue;H=M[Math.floor(b*M.length)]}let O=(Qt(o+i+461845907)-.5)*.9,C=Math.cos(O),E=Math.sin(O),q=r[i]*4,K=r[H]*4,T=d[i]*4;for(let M=0;M<T;M+=4){let V=x[K+M],P=x[K+M+2];x[q+M]=Math.round(C*V+E*P),x[q+M+1]=x[K+M+1],x[q+M+2]=Math.round(C*P-E*V),h[q+M]=h[K+M],y[q+M]=y[K+M],y[q+M+1]=y[K+M+1],y[q+M+2]=y[K+M+2]}m++}return m}var ki="ISOLA_meadow_codec",Xa=843271497,to=11,Ot=1<<to,js=1<<23,Tt=64,oo=Tt+88,Ya=0,Za=1,Ja=11,Qa=12,en=13,tn=14,on=24,Ys=32,Zs=Ys+128,Js=Zs+64,Qs=Js+48,Ks=Qs+8;var Vs=e=>e>>>1^-(e&1),sn=255/720,ea=8192,zi=32768,an=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Et(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function Ht(e,t,o,s){return Math.round((o-(e[t]+e[t+1])*.5)*s)}function qt(e,t,o,s,f){let d=Ht(e,t,o,f),u=o-.5-d*s,n=o+.5-d*s,w=u>e[t]?u:e[t],x=n<e[t+1]?n:e[t+1];return w<x?(e[t]=w,e[t+1]=x,!0):(e[t]=u,e[t+1]=n,!1)}var nn=(e,t)=>e>>t&1&&e>>t+1===0;function eo(e,t,o,s,f,d,u){let n=new Float64Array(2),w=!1;for(let x=0;x<o;x++){if(nn(u,x))continue;if(!w){Et(n,0,e[(t+x)*4+s]),w=!0;continue}let h=e[(t+x)*4+s],y=Ht(n,0,h,d),r=Math.round(y*f+n[0]),c=Math.round(y*f+n[1]);if(h!==r&&(h!==c||c===r)||!qt(n,0,h,f,d))return 0}return 1}function rn(e,t,o){let s=255;for(let d=0;d<o;d++)e[(t+d)*4]<s&&(s=e[(t+d)*4]);let f=0;for(let d=0;d<o;d++)e[(t+d)*4]===s&&(f|=1<<d);return f}function cn(e,t,o,s){let{nb:f,cnt:d,pat:u,root:n}=o,w=0,x=0,h=0;for(let r=0;r<f;r++){if(s.upTo&&o.phase[r]>=s.upTo)continue;let c=d[r]=e.res(Ya,8,d[r]);u[r]=e.res(Za+(c<9?c:9),0,u[r]),w=n[r*3]=e.res(Ja,w,n[r*3]),x=n[r*3+1]=e.res(Qa,x,n[r*3+1]),h=n[r*3+2]=e.res(en,h,n[r*3+2])}let y=new Uint32Array(f+1);for(let r=0;r<f;r++)y[r+1]=y[r]+d[r];Xs(e,o,s,y,!0),t&&Xs(t,o,s,y,!1)}function Xs(e,t,o,s,f){let{nb:d,cnt:u,pat:n,phase:w,pos:x,hf:h,col:y}=t,r=e.enc,c=o.w,_=o.cw,p=o.cs,A=[o.step[0],o.step[2],o.step[1]],L=A.map(v=>1/v),a=new Float64Array(24),g=new Float64Array(32),m=new Float64Array(6),i=new Float64Array(3),S=[];for(let v of Object.keys(c)){let N=new Float64Array(256);c[v].forEach((z,R)=>{z&&z.forEach((B,H)=>B.forEach(($,W)=>{N[(R*4+H)*8+W]=$}))}),S[v]=N}let k=128,l=128,b=128;for(let v=0;v<d;v++){if(w[v]<ea!==f)continue;let N=s[v],z=u[v],R=n[v],B=R===0&&z===8?0:1,H=S[R],$=_[R],W=e.res(tn+(z<9?z:9),3,r?rn(h,N,z):0),U=e.res(on+B,5,r?eo(x,N,z,0,A[0],L[0],W)|eo(x,N,z,1,A[1],L[1],W)<<1|eo(x,N,z,2,A[2],L[2],W)<<2:0),F=0,O=0,C=0,E=!1;for(let T=0;T<z;T++){let M=(N+T)*4,V=W>>T&1,P=V&&W>>T+1===0,j=Ys+(B*8+(T<7?T:7))*8;if(P)x[M]=e.res(j+6,-F,x[M]),x[M+2]=e.res(j+6,-C,x[M+2]),x[M+1]=e.res(j+6,-O,x[M+1]);else{if(T===0)i[0]=0,i[1]=0,i[2]=0;else if(H){let D=a[0],te=a[1],xe=a[2],ie=T*32;for(let se=1;se<T;se++){let de=g[se*4],ce=g[se*4+1],ge=g[se*4+2],me=H[ie+se-1],qe=H[ie+8+se-1];D+=me*de-qe*ge,xe+=me*ge+qe*de,te+=H[ie+16+se-1]*ce+H[ie+24+se-1]*g[se*4+3]}i[0]=D,i[1]=te,i[2]=xe}else i[0]=a[(T-1)*3],i[1]=a[(T-1)*3+1],i[2]=a[(T-1)*3+2];for(let D=0;D<3;D++){let te=M+D;if(E&&U>>D&1){let xe=A[D],ie=e.res(j+3+D,Ht(m,D*2,i[D],L[D]),r?Ht(m,D*2,x[te],L[D]):0),se=ie*xe+m[D*2],de=ie*xe+m[D*2+1],ce=Math.round(se),ge=Math.round(de);if(ce===ge)x[te]=ce;else{let me=(ce+.5-se)/(de-se),qe=me<0?0:me>=1?7:Math.floor(me*8);x[te]=ce+e.res(Qs+qe,0,x[te]-ce)}}else x[te]=e.res(j+D,Math.round(i[D]),x[te])}}let I=x[M],Z=x[M+1],oe=x[M+2];if(a[T*3]=I,a[T*3+1]=Z,a[T*3+2]=oe,T){let D=I-a[0],te=oe-a[2];g[T*4]=D,g[T*4+1]=Z-a[1],g[T*4+2]=te,g[T*4+3]=Math.sqrt(D*D+te*te)}V&&(F+=I,O+=Z,C+=oe),!P&&(E?(U&1&&qt(m,0,I,A[0],L[0]),U&2&&qt(m,2,Z,A[1],L[1]),U&4&&qt(m,4,oe,A[2],L[2])):(Et(m,0,I),Et(m,2,Z),Et(m,4,oe),E=!0))}let q=-1;for(let T=0;T<z;T++){let M=(N+T)*4,V=W>>T&1,P=Zs+(B*8+(T<7?T:7))*4,j;if(V&&q>=0)j=e.res(P,q,h[M]);else{let I=-1,Z=-1;for(let D=T-1;D>=0;D--){let te=h[(N+D)*4];if(te>0&&te<255){I=D;break}Z<0&&(Z=D)}let oe=I>=0?1:2;if(I<0&&(I=Z),I>=0){let D=Math.round(h[(N+I)*4]+sn*(a[T*3+1]-a[I*3+1]));D=D<0?0:D>255?255:D,j=e.res(P+oe,D,h[M])}else j=e.res(P+3,0,h[M])}h[M]=j,V&&q<0&&(q=j)}let K=N*4;for(let T=0;T<z;T++){let M=(N+T)*4,V=B*8+(T<7?T:7),P=Js+V*3,j=$&&$[T],I,Z,oe;if(T===0)I=l,Z=k,oe=b;else if(j){let de=y[K],ce=y[K+1],ge=y[K+2],me=j[0],qe=j[1],ao=j[2];Z=de+me[T-1],I=ce+qe[T-1],oe=ge+ao[T-1];for(let Pe=1;Pe<T;Pe++){let Wt=K+Pe*4;Z+=me[Pe-1]*(y[Wt]-de),I+=qe[Pe-1]*(y[Wt+1]-ce),oe+=ao[Pe-1]*(y[Wt+2]-ge)}}else Z=y[M-4],I=y[M-3],oe=y[M-2];let D=e.res(P+1,Math.round(I),y[M+1]),te=D-I,xe=p[V],ie=e.res(P,Math.round(Z+xe[0]*te),y[M]),se=e.res(P+2,Math.round(oe+xe[1]*te),y[M+2]);y[M]=ie,y[M+1]=D,y[M+2]=se,T===0&&(k=ie,l=D,b=se)}}}function Li(e){let t=0,o=()=>{let u=0,n=0,w;do w=e[t++],u+=(w&127)*2**n,n+=7;while(w&128);return u},s=new Uint32Array(Ks*oo),f=new Uint8Array(Ks*Ot),d=o();for(let u=0;u<d;u++){let n=o(),w=o(),x=0,h=0;for(let y=0;y<w;y++){x+=o();let r=o();s[n*oo+x]=r|h<<16,f.fill(x,n*Ot+h,n*Ot+h+r),h+=r}}return{fc:s,lut:f}}var Ft=class{constructor(t,o,s){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=s,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let s=this.x,f=s&Ot-1,d=this.lut[t<<to|f],u=this.fc[t*oo+d];if(s=(u&65535)*(s>>>to)+f-(u>>>16),s<js){let x=this.buf;do s=(s<<8|x[this.p++])>>>0;while(s<js)}if(this.x=s,d<Tt)return o+Vs(d);let n=d-Tt,w=n>>2;return o+Vs(((4|n&3)<<w|this.raw(w))+Tt-4)}};function Ni(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==Xa)throw new Error("meadow codec: not a packed meadow (or an older one)");let s=o.getUint32(4,!0),f=JSON.parse(new TextDecoder().decode(t.subarray(8,8+s)));return f.body=8+s,f}function ln(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Ai(e,t,o,s,f,d=!1){let u=ln(o.nb,o.nv);for(let n=0;n<o.nb;n++)u.phase[n]=an(o.b0+n);return cn(new Ft(e,s.rans,s.bits),f?new Ft(e,f.rans,f.bits):null,u,t),d&&!f&&Us(u,ea,o.b0,d===!0?65536:d),fn(u)}var Ri={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function fn(e){let{nb:t}=e,o=new Int16Array(t*4),s=new Uint16Array(t*2),f=new Uint8Array(t*4),d=new Uint8Array(t*4);for(let u=0;u<t;u++)o[u*4]=e.root[u*3],o[u*4+1]=e.root[u*3+1],o[u*4+2]=e.root[u*3+2],s[u*2]=e.phase[u],f[u*4]=e.cnt[u],d[u*4]=e.pat[u];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:s.buffer,count:f.buffer,pattern:d.buffer}}function Bi(e,t,o,s){let f=t instanceof Uint8Array?t:new Uint8Array(t),d=e.body+e.tablesLength+s.a,u={rans:f.subarray(d,d+s.aRans),bits:f.subarray(d+s.aRans,d+s.aRans+s.aBits)},n=null;if(o){let w=o instanceof Uint8Array?o:new Uint8Array(o);n={rans:w.subarray(s.b,s.b+s.bRans),bits:w.subarray(s.b+s.bRans,s.b+s.bRans+s.bBits)}}return{a:u,b:n}}function Mi(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}var Ct=8,so=6,pn=1.8,mn=14,hn=.36,ta=2.8,dn=.4;function Ti({groundY:e,every:t=dn,radius:o=.7,fade:s=ta}){let f=Array.from({length:Ct},()=>new He(0,0,-1e4,0)),d={uPart:{value:f},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new He(1,1,-1,-1)}},u=Array.from({length:so},()=>({v:new He,who:null,on:!1,age:9,from:0,force:0}));d.uBirdMark={value:u.map(L=>L.v)},d.uBirdMarkBox={value:new He(1e9,1e9,-1e9,-1e9)};let n=-1e9,w=NaN,x=NaN,h=NaN,y=!1;function r(L){if(y)for(let a of u)a.on&&a.who===L&&(a.on=!1,a.age=0,a.from=a.v.z)}function c(L,a,g,m,i=1){if(Math.hypot(a-w,g-x)>mn){r(L);return}let S=null,k=null;for(let b of u)b.who===L&&b.v.z>0&&Math.hypot(b.v.x-a,b.v.y-g)<.3*m&&(!S||b.on)&&(S=b),!b.on&&(!k||b.v.z<k.v.z)&&(k=b);if(S?.on)return;r(L);let l=S||k;l&&(l!==S&&l.v.set(a,g,0,m),l.who=L,l.on=y=!0,l.age=0,l.force=i)}function _(L){let a=d.uBirdMarkBox.value;if(a.set(1e9,1e9,-1e9,-1e9),!!y){y=!1;for(let g of u){g.age+=L;let m=g.v;if(g.on)m.z+=(g.force*(1+.35*Math.exp(-g.age/.15))-m.z)*(1-Math.exp(-L/.065));else{let i=Math.min(1,g.age/pn);m.z=g.from*(1-i*i*(3-2*i))}if(m.z<.002&&!g.on){m.z=0;continue}y=!0,a.x=Math.min(a.x,m.x-m.w),a.y=Math.min(a.y,m.y-m.w),a.z=Math.max(a.z,m.x+m.w),a.w=Math.max(a.w,m.y+m.w)}}}let p=()=>{for(let L of f)L.set(0,0,-1e4,0);n=-1e9};function A(L,a){d.uPartNow.value=a;let g=Math.min(.1,Math.max(0,a-h))||0;if(h=a,Math.hypot(L.x-w,L.z-x)>2.5&&p(),w=L.x,x=L.z,_(g),L.y-e(L.x,L.z)>2.6)f[0].w=0;else{if(a-n>t&&f[0].w>0&&Math.hypot(L.x-f[1].x,L.z-f[1].y)>.05){for(let i=Ct-1;i>1;i--)f[i].copy(f[i-1]);f[1].set(L.x,L.z,a,1),n=a}f[0].set(L.x,L.z,a,1)}let m=d.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let i of f)i.w>0&&a-i.z<s&&(m.x=Math.min(m.x,i.x-o),m.y=Math.min(m.y,i.y-o),m.z=Math.max(m.z,i.x+o),m.w=Math.max(m.w,i.y+o))}return{uniforms:d,update:A,clear:p,tread:c,lift:r,marks:u,on:d.uPartOn}}var Ei=(e=.7,t=ta)=>`
uniform vec4 uPart[${Ct}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox, uBirdMark[${so}], uBirdMarkBox;
vec2 walkerPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Ct-1}; i++) {
    vec4 a = uPart[i], b = uPart[i + 1];
    if (a.w < .5) continue;
    if (b.w < .5) b = a;
    vec2 ab = b.xy - a.xy; float t = clamp(dot(xz - a.xy, ab) / max(dot(ab, ab), 1e-6), 0., 1.);
    vec2 d = xz - (a.xy + ab * t); float r = length(d);
    float w = (1. - smoothstep(.12, ${e.toFixed(2)}, r)) * (1. - smoothstep(0., ${t.toFixed(2)}, uPartNow - mix(a.z, b.z, t)));
    if (w > best) { best = w; push = (r > 1e-4 ? d / r : vec2(0.)) * w * ${hn.toFixed(2)}; }
  }
  return push;
}
vec2 partPush(vec2 xz) {
  vec2 push = walkerPush(xz);
  if (uPartOn < .5 || any(lessThan(xz, uBirdMarkBox.xy)) || any(greaterThan(xz, uBirdMarkBox.zw))) return push;
  for (int i = 0; i < ${so}; i++) { vec4 m = uBirdMark[i]; vec2 d = xz - m.xy; float r = length(d); if (m.z > 0. && r < m.w) push += d / max(r, .004) * m.z * (1. - smoothstep(.22 * m.w, m.w, r)); }
  return push * min(1., 1.25 / max(length(push), 1e-4));
}
`;export{ia as a,_n as b,kn as c,ft as d,we as e,An as f,Rn as g,Bn as h,Mn as i,os as j,fa as k,Cn as l,We as m,Gn as n,jn as o,Kn as p,St as q,ua as r,zt as s,hr as t,dr as u,ur as v,vr as w,xr as x,ys as y,br as z,Ar as A,Rr as B,Br as C,Mr as D,Or as E,qr as F,Hr as G,Fr as H,Cr as I,Na as J,$r as K,Dr as L,Aa as M,Ir as N,Xr as O,pe as P,Ga as Q,ei as R,re as S,ii as T,ci as U,li as V,ui as W,vi as X,Ua as Y,xi as Z,yi as _,ki as $,zi as aa,Li as ba,Ni as ca,Ai as da,Ri as ea,Bi as fa,Mi as ga,Ti as ha,Ei as ia};
