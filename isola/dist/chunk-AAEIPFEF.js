var e={every:8,at:[-15.4,-11.9],out:[-.765,-.644],near:7.2,wider:.28,comes:7,goes:2.6,up:.0085,down:.0035},{floor:m,min:a,max:c,sin:p}=Math,f=(t,o,s)=>(s=a(1,c(0,(s-t)/(o-t))),s*s*(3-2*s)),h=t=>.8+.2*p(t*2.399),g=.32,d=.3;function v(t){let o=t/e.every-g,s=m(o),n=o-s,r=h(s);return{rise:(e.up*r+e.down)*f(0,d,n)*(1-f(d,1,n))-e.down*1,shine:r*f(.03,.22,n)*(1-f(.34,.86,n))}}function x(t){let o=0,s=null;return{want:0,get strength(){return o},tick(n){let r=s===null?0:a(.1,c(0,n-s));if(s=n,o=this.want?a(1,o+r/e.comes):c(0,o-r/e.goes),!o)return t.x&&t.set(0,0,0,0),0;let l=f(0,1,o),{rise:w,shine:u}=v(n);return t.set(l,n/e.every,u,0),l*w}}}var i=t=>{let o=String(t);return o.includes(".")?o:o+"."},b=`uniform vec4 uSwell;

      vec3 swellAt(vec2 w,float coast,float px){
        vec2 q=w-vec2(${e.at.map(i)}), o=vec2(${e.out.map(i)}); float off=dot(q,o), along=dot(q,vec2(-o.y,o.x));
        off+=(2.6*sin(along*.041+.9)+1.1*sin(along*.113+1.7+uTime*.03))*smoothstep(4.,40.,off); off=max(mix(coast,off,smoothstep(2.,7.6,coast)),0.);
        float beat=uSwell.y+log(1.+off*${i(e.wider)}/${i(e.near)})/${i(e.wider)}, id=floor(beat), f=fract(beat), wide=${i(e.near)}+${i(e.wider)}*off;
        float k=uSwell.x*(.80+.20*sin(id*2.399))*(.62+.76*vnoise(vec2(along/(wide*2.6)+id*5.3,id*3.1)))*smoothstep(5.,16.,wide/px)*(1.-smoothstep(260.,620.,off));
        float soft=.034+1.5*px/wide, brow=smoothstep(.49-soft,.49+soft,f+.030*(vnoise(vec2(along/(wide*.30)+id*3.7,2.+uTime*.06))-.5)), light=brow*(.30+.70*(1.-smoothstep(.49,.60,f)))*(1.-smoothstep(.52,.97,f)), dash=vnoise(vec2(along/(wide*.85)-uTime*.05+id*9.7,f*5.+id*2.3));
        return vec3(k*sin(6.2831853*f),k*light*(.45+.85*smoothstep(.30,.74,dash)),k*smoothstep(.12,.46,f)*(1.-brow));
      }
`;export{e as a,x as b,b as c};
