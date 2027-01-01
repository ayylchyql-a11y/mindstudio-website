/* Heartbeat: one polyline. At rest it is an ECG trace; excited, the same forty-eight points scramble and close into a heart. */
Eyes.define({ id: 'pulse', en: 'Heartbeat', zh: '心电', beats: [1.6, 1.7, 3.3, 1.6], rim: [[.16, .62, .95], [.34, .42, .98]], frag: `
float beat(float x,float t){ float y=0.; x*=1.; float s=.72+.55*sin(t*5.2)*.5+.25*uI; y+=.27*s*exp(-pow((x+.045)/.026,2.)); y-=.125*(1.5-s*.6)*exp(-pow((x-.045)/.026,2.)); y+=.065*exp(-pow((x-.105)/.022,2.)); y-=.045*exp(-pow((x+.105)/.020,2.));
  y+=.022*exp(-pow((x-.27)/.03,2.)); y-=.034*exp(-pow((x+.26)/.022,2.)); y+=.022*exp(-pow((x+.18)/.03,2.)); return y+.008*sin(x*70.+t*3.); }
/* two arcs and two straight sides, walked from the tip, up the left, over the notch, down the right */
vec2 heart(float s){ float g=s<.5?-1.:1., v=abs(s*2.-1.)*1.818; vec2 h=v<1.111?vec2(.25,.75)+.35355*vec2(cos(2.3562-v/.35355),sin(2.3562-v/.35355)):vec2(.5)*(1.-(v-1.111)/.7071); return (vec2(g*h.x,h.y)-vec2(0,.60))*.447+vec2(0,.005); }
vec3 iris(vec2 p){
  float k=uGo*(1.-uBack), r=length(p), a=atan(p.y,p.x), B=smoothstep(.45,.85,k), fuss=smoothstep(.0,.16,k)*smoothstep(1.,.72,k);
  vec3 key=mix(mix(vec3(.05,1.15,1.35),vec3(1.05,.16,1.45),smoothstep(.02,.16,k)),vec3(1.75,.10,.42),smoothstep(.62,.88,k));
  /* liquid ground, lit from below */
  float low=smoothstep(.45,-.80,p.y+.18*p.x), side=smoothstep(-.35,.75,p.x-.25*p.y*0.);
  vec3 g=mix(vec3(.004,.006,.035),mix(mix(vec3(.02,.80,1.15),vec3(.42,.20,1.05),smoothstep(-.05,.65,p.x)),mix(vec3(.30,.22,1.05),vec3(.40,.42,.92),side),B),low);
  g+=mix(vec3(.38,.26,1.15),vec3(.45,.18,1.1),B)*smoothstep(.42,.0,length(p-vec2(-.52,-.30)))*.9;
  float edge=smoothstep(.66,.90,r)*smoothstep(.35,-.6,p.y+.35*p.x); g=mix(g,mix(mix(vec3(.14,1.9,2.2),vec3(.55,.45,1.7),smoothstep(.1,.7,p.x)),vec3(1.05,1.15,2.1),B)*(.35+1.0*low),edge*.85);
  vec3 c=g;
  /* turbine: 26 overlapping plates, each with a straight bevelled head and a long swept tail */
  float N=26., s=(a+uT*.05-(r-.5)*.55)/TAU*N, f=fract(s), id=mod(floor(s),N), he=mix(.515,.580,1.-f), on=step(he,r)*smoothstep(.86,.66,r); float s2=(a+uT*.05-(r-.5)*.55)/TAU*N;
  float sh=mix(.42,1.45,1.-f)*(.75+.5*h11(id+3.)); c=mix(c,c*sh*(.72+.5*vn(vec2(s*5.,r*7.))),on); float eb=min(f,1.-f)*TAU/N*r;
  c*=1.-.75*smoothstep(.010,.002,eb)*on*smoothstep(.80,.60,r); vec3 rimc=c*1.3+mix(vec3(.05,.16,.26),vec3(.15,.13,.32),B); c+=rimc*smoothstep(.006,.001,abs(f*TAU/N*r-.013))*on*smoothstep(.78,.6,r)*.8; c+=rimc*.95*smoothstep(.007,.001,abs(r-he-.005))*on;
  c*=mix(1.,.16,step(r,he)*smoothstep(.60,.50,r)); c*=1.-.45*smoothstep(.085,.0,r-he)*on;
  /* instrument rings */
  vec3 ink=vec3(.42,.72,1.05); for(float i=0.;i<4.;i++){ float R=.575+.045*i+.008*i*i, h=mod(a+uT*(.22-.11*i)+i*1.7,TAU/2.)-PI/2.; c+=ink*.55*line(r-R,.0022)*step(abs(h),.72-.10*i)*smoothstep(.72-.1*i,.2,abs(h)); }
  float dt=fract(a/TAU*110.); c+=ink*smoothstep(.16,.08,abs(dt-.5))*smoothstep(.014,.008,abs(r-.725-.0*a))*step(.35,vn(vec2(a*2.3+uT*.1,1.)))*.9;
  float oa=mod(a+uT*.85,PI)-PI/2., ar=exp(-pow(oa/.17,2.)); c+=(vec3(2.4,1.3,.95)*smoothstep(.0085,.001,abs(r-.60))+vec3(1.4,.28,.10)*exp(-abs(r-.60)/.016)*.8)*ar;
  for(int i=0;i<4;i++){ vec2 o=i<2?vec2(i==0?.69:-.69,0):vec2(0,i==2?.69:-.69), q=abs(p-o); float d=(q.x+q.y-.036)*.7071; c*=1.-.8*fill(d); c+=vec3(.95,1.05,1.2)*line(d,.0038); c+=vec3(.9,.7,.7)*fill(length(p-o)-.007); }
  for(int i=0;i<2;i++){ float d=length(p-vec2(i==0?.622:-.622,0)); c+=mix(vec3(.45,.75,.85),vec3(2.1,.55,.50),smoothstep(.0,.2,k))*(smoothstep(.022,.010,d)*.9+exp(-d/.030)*.35); }
  /* dial of ticks: they jump when it panics */
  float ti=floor((a/TAU+.5)*132.), tf=abs(fract((a/TAU+.5)*132.)-.5), th=.030+.085*fuss*h21(vec2(ti,floor(uT*16.)))*step(0.,p.y+.35); c+=vec3(.35,.62,.95)*smoothstep(.26,.14,tf)*step(.452,r)*smoothstep(.452+th,.448+th,r)*.95*smoothstep(.10,.17,abs(sin(a)));
  /* screen */
  vec3 sc=mix(vec3(.002,.020,.085),vec3(.020,.005,.055),smoothstep(.1,.7,k))*(1.-.5*r/.43)+key*.018; vec2 gp=abs(fract(p*13.+.5)-.5); sc+=key*.10*smoothstep(.07,.03,length(gp)); c=mix(c,sc,fill(r-.435)); c+=mix(vec3(.16,.55,.78),vec3(.30,.34,.72),B)*line(r-.427,.0036);
  /* the trace */
  float m=smoothstep(.34,.84,k), tick=floor(uT*11.), best=9.; vec2 prev, b1=vec2(9), b2=vec2(9); float ppy=beat(-.62,uT);
  if(abs(p.y)<.62) for(int i=0;i<=56;i++){ float s=float(i)/56., ru=fract(uT*.42), rv=fract(uT*.42+.37); float x=mix(-.62,.62,s); float env=smoothstep(.0,.16,s)*smoothstep(1.,.84,s); float j=(h21(vec2(float(i/2),tick))-.5)*mod(float(i),2.)*.0+(h21(vec2(float(i),tick))-.5); j=mix(j,(mod(float(i),4.)<2.?1.:-1.)*(.3+h21(vec2(float(i/2),tick+3.))),.7);
    vec2 A=vec2(x,beat(x,uT)*(1.-fuss*.8)+j*.34*fuss*env), H=heart(s)*(1.+.035*sin(uT*6.)*(.4+uI)*B)+vec2(h21(vec2(float(i),tick+1.))-.5,h21(vec2(float(i),tick+2.))-.5)*.16*fuss*(1.-m*.5);
    vec2 v=mix(A,H,m); if(i>0){ float d=seg(p,prev,v); best=min(best,d); float f1=(ru-s)*56.+1., f2=(rv-s)*56.+1.; if(f1>=0.&&f1<1.) b1=mix(prev,v,f1); if(f2>=0.&&f2<1.) b2=mix(prev,v,f2); } prev=v; }
  float thick=mix(mix(.0055,.0100,smoothstep(.45,.3,abs(p.x))),.0125,B); c+=mix(key,vec3(1.9,1.9,2.1),.62)*smoothstep(thick,thick*.4,best)*1.5+key*(exp(-best/.020)*.95+exp(-best/.070)*.30);
  /* a bright bead running along it */
  vec2 e1=p-b1, e2=p-b2; c+=vec3(1.6)*(exp(-length(e1)/.013)+exp(-abs(e1.x)/.004-abs(e1.y)/.03)*.8+B*(exp(-length(e2)/.013)+exp(-abs(e2.x)/.004-abs(e2.y)/.03)*.8));
  return c;
}
vec4 gloss(vec2 p){ vec2 o=p-vec2(.415,.612), q=vec2(dot(o,vec2(.80,-.60)),dot(o,vec2(.60,.80))); float k=smoothstep(.012,-.010,(length(q/vec2(.190,.082))-1.)*.082)*smoothstep(.010,.020,abs(q.x+.045+.25*q.y));
  float d=fill((length((p-vec2(.652,.404))/vec2(.028,.021))-1.)*.021), l=smoothstep(.05,-.02,leaf(p,vec2(-.66,.36),vec2(-.44,.62),.018,.02))*.32; vec2 w=p-vec2(-.590,-.490), v=vec2(dot(w,vec2(.60,-.80)),dot(w,vec2(.80,.60)));
  float e=max(fill((length(v/vec2(.092,.024))-1.)*.024),fill((length((p-vec2(-.475,-.560))/vec2(.026,.019))-1.)*.019)); float halo=exp(-max(length(q/vec2(1.8,1.))-.08,0.)/.09)*.5; float m=max(max(k,d),max(e,l)); return vec4(mix(vec3(.30,.42,1.),vec3(3.),m),max(m,halo*.6)); }` });
