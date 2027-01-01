/* Falling in love: the eye floods, and when the water drains the pupil has become a heart. */
Eyes.define({ id: 'love', en: 'Falling in love', zh: '坠入爱河', beats: [1.5, 2.6, 3.0, 2.6], rim: [[1.25, .72, .60], [1.35, .74, .66]], frag: `
float hrt(vec2 p){ p.x=abs(p.x); if(p.y+p.x>1.) return length(p-vec2(.25,.75))-.35355; vec2 a=p-vec2(0,1),b=p-.5*max(p.x+p.y,0.); return sqrt(min(dot(a,a),dot(b,b)))*sign(p.x-p.y); }
vec3 iris(vec2 p){
  float leg=uBack>0.?uBack:uGo, mid=smoothstep(.40,.60,leg), M=uBack>0.?1.-mid:mid*step(.0001,uGo); if(uGo>=1.&&uBack<=0.) M=1.;
  float busy=sin(PI*sat(leg))*step(.0001,leg)*step(leg,.9999), lvl=mix(-.56,.80,smoothstep(.02,.44,leg)*smoothstep(.98,.56,leg)), deep=smoothstep(.34,.50,leg)*smoothstep(.66,.52,leg);
  float amp=.022+.055*busy, r, a;
  float wob=fbm(vec2(p.x*4.+uT*.9,uT*.5)); float s1=lvl+amp*(sin(p.x*5.+uT*1.7)+.7*sin(p.x*9.-uT*2.3))+.10*busy*(vn(vec2(p.x*9.+uT*2.,uT))-.5)+.05*(.5-busy*.4), s2=lvl-.085+amp*(sin(p.x*4.2-uT*1.4+2.)+.6*sin(p.x*8.+uT*1.9))+.10*busy*(vn(vec2(p.x*8.-uT*2.,uT+5.))-.5);
  float hi=max(s1,s2), lo=min(s1,s2), under=smoothstep(.01,-.01,p.y-lo);
  vec2 o=p; p+=under*busy*.030*vec2(sin(p.y*13.+uT*3.),cos(p.x*11.-uT*2.6)); r=length(p); a=atan(p.y,p.x);
  /* iris: crimson fibres under a violet lid */
  float w=a+.12*(vn(p*7.)-.5), fb=ring(w,170.,r*4.)*.5+ring(w,64.,r*3.+4.)*.5, up=smoothstep(-.15,.72,p.y);
  vec3 c=mix(mix(vec3(1.35,.28,.33),vec3(1.0,.085,.27),smoothstep(-.8,-.05,p.y)),vec3(.20,.018,.23),up)*(.52+1.05*fb*fb*1.35);
  c+=vec3(1.5,.52,.50)*smoothstep(.60,.93,r)*smoothstep(.05,-.75,p.y)*1.2;
  float cr=.505+.050*(ring(a,31.,1.)-.5)+.014*sin(a*15.)+.008*sin(a*31.); c*=mix(.48,1.,smoothstep(-.04,.10,r-cr)); c+=vec3(.95,.22,.16)*smoothstep(.007,.0,abs(r-cr))*(.5+.5*smoothstep(.6,-.4,p.y)); c*=1.-.3*smoothstep(.08,.0,r-cr)*step(cr,r);
  /* pupil: circle ↔ heart */
  float pb=1.+.022*sin(uT*5.)*(.5+uI)*M; vec2 hq=(p/pb-vec2(0,-.352))/.680; float dc=r-.282, dh=hrt(hq)*.680, d=mix(dc,dh,M);
  vec3 pin=mix(vec3(.006,.0,.008),vec3(.50,.006,.10),smoothstep(.05,-.34,p.y)); pin+=vec3(1.3,.10,.42)*smoothstep(-.10,-.36,p.y)*exp(d/.05)*.75; pin=mix(pin,mix(vec3(.05,.0,.055),vec3(1.0,.015,.24),smoothstep(.10,-.34,p.y)),M);
  c+=vec3(1.5,.20,.16)*exp(-max(d,0.)/.045)*(.35+.9*M)*step(0.,d); c=mix(c,pin,fill(d)); c+=mix(vec3(1.5,.62,.48),vec3(2.5,2.1,2.),M)*smoothstep(mix(.006,.013,M),.001,abs(d)); c+=vec3(1.2,.34,.22)*smoothstep(.0055,.0,abs(d-.026))*(1.-M);
  vec2 gq=p-vec2(-.215,.265); gq=vec2(dot(gq,vec2(.84,.54)),dot(gq,vec2(-.54,.84))); c=mix(c,vec3(.95,.42,.66),M*.85*max(fill((length(gq/vec2(.085,.038))-1.)*.038),fill(length(p-vec2(-.292,.166))-.014)));
  /* little hearts drifting up */
  for(float i=0.;i<5.;i++){ float t=fract(uT*(.09+.02*i)+i*.37), z=.050+.028*h11(i+2.); vec2 o2=vec2((i<2.?-1.:1.)*(.56+.12*h11(i+5.))+.03*sin(uT*1.3+i*2.),mix(-.45,.25,t)); vec2 h=rot(.35*sin(uT+i*3.))*(p-o2); float hd=hrt(h/z+vec2(0,.55))*z, al=sin(t*PI)*M*smoothstep(.7,1.,uBack>0.?1.-uBack*3.+.7:leg); c=mix(c,vec3(1.5,.48,.70),fill(hd)*al*.9); c+=vec3(1.4,1.05,1.15)*line(hd,.006)*al*.85; }
  /* water */
  vec3 tint=mix(vec3(.30,.62,.68),vec3(1.10,.50,.58),M); float dep=sat((lo-o.y)/1.2); vec3 wc=mix(c*mix(vec3(.72,1.0,1.12),vec3(1.12,1.,1.08),M)+tint*.20,tint,.16+.22*busy);
  vec3 full=mix(mix(vec3(.25,.15,.45),vec3(.12,1.15,1.40),smoothstep(.45,-.5,o.y)),mix(vec3(.26,.13,.42),vec3(.98,.58,1.15),smoothstep(.60,-.3,o.y)),smoothstep(.47,.56,uBack>0.?1.-leg:leg)); full*=.75+.5*fbm(o*3.+vec2(0,uT*.3)); wc=mix(wc,full,deep*.93);
  float ca=1.-smoothstep(.0,.045,abs(vn(vec2(o.x*3.4+uT*.12,o.y*6.-uT*.06)+.5*vn(o*4.+uT*.1))-.5)); wc+=vec3(.95,.90,.90)*ca*smoothstep(-.50,-.85,o.y)*.38;
  float band=fill(o.y-hi)*(1.-fill(o.y-lo)); c=mix(c,wc,fill(o.y-lo)*.95); c=mix(c,c*.55+mix(vec3(.42,.66,.72),vec3(1.05,.62,.70),M)*(.65+.7*wob),band*.9);
  float in_=smoothstep(.93,.84,length(o)); c+=mix(vec3(1.5,2.,2.05),vec3(2.2,1.8,1.95),M)*(smoothstep(.0095,.001,abs(o.y-s1))+1.3*smoothstep(.022*(.5+vn(vec2(p.x*7.,uT*.4))),.001,abs(o.y-s2)))*in_*.9; c+=mix(vec3(.35,.75,.8),vec3(.9,.4,.55),M)*(exp(-abs(o.y-s2)/.035)*.95+exp(-abs(o.y-s1)/.025)*.25)*in_;
  /* bubbles: a hash grid that scrolls upward, three sizes */
  for(float L=0.;L<3.;L++){ float n=4.5+L*3.6; vec2 g=vec2(o.x,o.y-uT*(.26+.09*L))*n+L*7.3, id=floor(g); vec2 h=h22(id+L*31.); float on=step(.73,h21(id*1.3+L)), R=.15+.13*h.y; vec2 v=(fract(g)-.5-(h-.5)*.45)/R; float l=length(v); if(on<.5||l>1.3) continue;
    float al=busy*fill(o.y-lo+.03)*smoothstep(.0,.25,busy)*in_, AA=px*n/R; float rim=smoothstep(1.+AA,1.-AA,l)*(.12+.95*pow(sat(l),5.)); c=mix(c,c*.50,smoothstep(1.+AA,1.,l)*al*.55*smoothstep(1.,.2,l)); c+=vec3(.85,.95,1.1)*rim*al*.62*(.55+.45*v.y)+vec3(1.9)*smoothstep(.26,.14,length(v-vec2(-.34,.38)))*al; }
  return c;
}
vec4 gloss(vec2 p){ vec2 o=p-vec2(-.478,.557), q=vec2(dot(o,vec2(.80,.60)),dot(o,vec2(-.60,.80))); float k=smoothstep(.012,-.010,(length(q/vec2(.142,.092))-1.)*.092), a=fill((length((p-vec2(-.296,.600))/vec2(.045,.035))-1.)*.035), b=fill((length((p-vec2(-.628,.415))/vec2(.026,.021))-1.)*.021);
  float s=smoothstep(.02,-.01,leaf(p,vec2(.545,.555),vec2(.735,.300),.026,.012))*.42; vec2 w=p-vec2(.672,-.370), v=vec2(dot(w,vec2(.45,.89)),dot(w,vec2(-.89,.45))); float e=max(fill((length(v/vec2(.072,.022))-1.)*.022),fill((length((p-vec2(.612,-.478))/vec2(.025,.019))-1.)*.019));
  float halo=exp(-max(length(q)-.11,0.)/.085)*.62; float m=max(max(k,a),max(b,max(e,s))); return vec4(mix(vec3(.95,.25,.85),mix(vec3(3.2),vec3(1.1,.7,1.2),s*(1.-k)),m),max(m,halo*.55)); }` });
