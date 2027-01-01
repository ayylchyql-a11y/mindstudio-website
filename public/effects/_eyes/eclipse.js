/* Eclipse: the pupil is a moon. It slides over the sun, the corona takes over, and a diamond ring flashes at both contacts. */
Eyes.define({ id: 'eclipse', en: 'Eclipse', zh: '日蚀', beats: [1.5, 1.95, 3.1, 1.9], rim: [[.62, .38, .16], [.42, .36, .66]], frag: `
/* hair-thin rays leaving a disc of radius R; bend makes them lean like magnetic field lines */
float rays(float a,float d,float n,float seed){ float bend=(.10*sin(a*3.+seed)+.07*sin(a*7.-seed*2.))*(n>250.?.0:1.); a+=bend*d*3.2;
  float s=ring(a,n,d*2.2+seed+uT*.06)*.6+ring(a,n*2.3,d*3.+seed*3.)*.4; return pow(s,4.)*5.; }
vec3 iris(vec2 p){
  float R=.305, r=length(p), a=atan(p.y,p.x), d=r-R;
  float inn=pow(1.-uGo,1.75)*1.12, out_=pow(uBack,1.45)*1.12;                    // distance of the moon from the sun
  vec2 m=uBack>0.?vec2(.90,.46)*out_:vec2(-.89,-.46)*inn; if(uGo<=0.||uBack>=1.) m=vec2(-3.);
  float off=length(m), T=smoothstep(.52,.03,off);                                // totality
  /* ground: brown by day, violet in the shadow, with a band of short lashes low down */
  float low=smoothstep(.35,-.85,p.y), cloud=fbm(p*2.6+vec2(0,uT*.02));
  vec3 g=mix(vec3(.115,.045,.030),vec3(.56,.31,.16),low)*(.25+1.05*cloud), v=mix(vec3(.030,.022,.050),vec3(.205,.18,.325),low)*(.35+.95*cloud);
  vec3 c=mix(g,v,T);
  float la=a+.35*(vn(p*5.)-.5)*(r-.7)*3., lash=ring(la,330.,r*19.+5.*vn(p*9.))*.65+ring(la,210.,r*13.+5.)*.35;
  float band=smoothstep(.60,.76,r+.05*(cloud-.5))*smoothstep(.94,.80,r)*smoothstep(-.05,-.5,p.y);
  c+=mix(vec3(.62,.40,.17),vec3(.40,.37,.68),T)*pow(lash,2.6)*band*1.15; c*=1.-.35*band*(1.-lash);
  /* embers drifting in the dark half */
  float em=pow(fbm(rot(.9)*p*vec2(9.,19.)+vec2(uT*.05,0)),6.)*smoothstep(.62,.72,vn(p*3.1+4.))*smoothstep(.45,.65,r); c+=vec3(1.,.50,.2)*em*5.*(1.-T)*smoothstep(-.1,.3,p.y);
  vec2 sg=p*26.,si=floor(sg); float st=step(.985,h21(si))*smoothstep(.10,.0,length(fract(sg)-.5)); c+=mix(vec3(1.,.5,.2),vec3(.7,.7,1.),T)*st*.5;
  /* the sun */
  float heat=.75+.5*uI;
  float hair=rays(a+.5*(vn(p*16.+uT*.2)-.5)*max(d,0.)*3.,max(d,0.)*5.,290.,2.)*.85+rays(a,max(d,0.)*.6,260.,4.)*.12;
  float h1=exp(-max(d,0.)/.030), h2=exp(-max(d,0.)/.070);
  vec3 fire=vec3(1.6,.42,.05)*h1*1.6+vec3(1.35,.19,.030)*h2*(.40+1.0*hair*exp(-max(d,0.)/.07)); fire+=vec3(.42,.12,.03)*exp(-max(d,0.)/.22)*.16;
  c+=fire*heat*(1.-T*.95);
  vec2 pa=rot(.72)*p-vec2(R+.045,0); float pr=abs(length(pa*vec2(1.,.55)+.015*fbm(p*18.+uT*.2))-.055); c+=vec3(1.4,.62,.12)*smoothstep(.02,.0,pr)*fbm(p*22.-uT*.3)*(1.-T)*smoothstep(.0,.01,d);
  vec2 sp=p/R; float z=sqrt(max(0.,1.-dot(sp,sp))); vec2 sq=p*(1.+.35*(1.-z)); vec2 w=vec2(fbm(sq*9.+uT*.10),fbm(sq*9.+7.-uT*.08));
  float gr=fbm(sq*27.+w*1.8), core=smoothstep(1.,.1,length(sp));
  vec3 sun=mix(vec3(1.40,.48,.085),vec3(2.0,1.02,.34),smoothstep(.25,.62,gr+.16*core)); sun=mix(sun,vec3(2.9,2.4,1.55),smoothstep(.46,.80,gr*.62+core*.50)); sun+=vec3(.9,.45,.08)*smoothstep(.80,1.,length(sp));
  c=mix(c,sun*mix(.85,1.15,uI),fill(d));
  c+=vec3(2.2,1.20,.34)*smoothstep(.013,.0,abs(d))*(1.-T*.6);
  /* the corona: long uneven streamers */
  float dd=max(d,0.), len=.10+.22*pow(ring(a+.3,11.,3.),1.6)+.08*ring(a,29.,1.);
  float fl=rays(a,dd,190.,5.)*.85+rays(a+.02,dd,84.,9.)*.42;
  vec3 cor=vec3(.98,.90,.96)*(fl*exp(-dd/len)*1.05*(.62+.8*uI)*mix(.42,1.,smoothstep(-.75,-.05,p.y/max(r,.01)))+exp(-dd/.016)*3.+exp(-dd/.055)*.34);
  cor+=mix(vec3(1.,.45,.2),vec3(.4,.36,.62),smoothstep(.0,.2,dd))*exp(-dd/.16)*.13;
  c+=cor*smoothstep(.34,.0,off)*step(0.,d);
  /* the moon */
  float md=length(p-m)-R*1.02, lit=smoothstep(.95,.62,off);
  c=mix(c,vec3(0),fill(md)*lit);
  c+=vec3(1.6,.9,.5)*smoothstep(.010,.0,abs(md))*smoothstep(R*2.1,R*1.2,length(p))*lit*(1.-T)*.55;
  /* diamond ring: last and first light */
  float fw=uBack>0.?smoothstep(.0,.02,off)*smoothstep(.11,.03,off):smoothstep(.10,.03,off)*smoothstep(.0,.012,off);
  vec2 dp=p-normalize(-m+1e-5)*R; float dl=length(dp); vec2 x1=rot(.28)*dp,x2=rot(-1.25)*dp;
  float star=exp(-dl/.030)*3.2+exp(-dl/.085)*.9+exp(-abs(x1.y)/.0035)*exp(-abs(x1.x)/.11)*1.5+exp(-abs(x2.y)/.003)*exp(-abs(x2.x)/.08);
  c+=mix(vec3(1.,.62,.18),vec3(1.5,1.35,1.05),exp(-dl/.045))*star*fw;
  return c;
}
vec4 gloss(vec2 p){ float k=fill(leaf(p,vec2(-.545,.54),vec2(-.235,.735),.030,.012)), e=fill(length((rot(.6)*(p-vec2(-.60,.468)))*vec2(1.25,1.))-.026), s=fill(leaf(p,vec2(.505,-.665),vec2(.612,-.562),.0095,-.004));
  float halo=exp(-max(seg(p,vec2(-.5,.57),vec2(-.27,.72)),0.)/.06)*.16; float m=max(max(k,e*.92),s*.95); return vec4(mix(vec3(.45,.42,.85),vec3(3.2,3.,3.1),m),max(m,halo*.55)); }` });
