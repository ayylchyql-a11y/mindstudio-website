/* Ice cube: lightning crosses the iris, the ice breaks along it, and the cube inside wakes up and turns. */
Eyes.define({ id: 'ice', en: 'Ice cube', zh: '冰晶方块', beats: [1.4, 1.5, 4.2, 1.5], rim: [[.26, .66, .86], [.30, .62, .92]], frag: `
mat3 turn(float y,float x,float z){ float a=cos(y),b=sin(y),c=cos(x),d=sin(x),e=cos(z),f=sin(z); return mat3(e,f,0,-f,e,0,0,0,1)*mat3(1,0,0,0,c,d,0,-d,c)*mat3(a,0,-b,0,1,0,b,0,a); }
/* orthographic ray vs cube: x = hit, y = distance to the nearest edge of the face, zw = face uv; n = face normal */
vec4 cube(vec2 p,float s,mat3 m,out vec3 n){ vec3 ro=vec3(p,4.)*m, rd=vec3(0,0,-1.)*m, iv=1./(rd+1e-5), k=abs(iv)*s, t1=-iv*ro-k, t2=-iv*ro+k; float a=max(max(t1.x,t1.y),t1.z), b=min(min(t2.x,t2.y),t2.z); n=vec3(0); if(a>b) return vec4(0,9,0,0);
  n=-sign(rd)*step(t1.yzx,t1.xyz)*step(t1.zxy,t1.xyz); vec3 h=ro+rd*a; vec2 u=abs(n.x)>.5?h.yz:abs(n.y)>.5?h.xz:h.xy; return vec4(1.,s-max(abs(u.x),abs(u.y)),u/s); }
float hex(vec2 p,float R,float t){ p=abs(rot(t)*p); return max(p.x,dot(p,vec2(.5,.8660254)))-R*.8660254; }
vec2 site(float i){ float j=floor(i/10.), n=mod(i,10.); vec2 h=h22(vec2(n+2.,j*7.+5.)); float a=(n+.5*mod(j,2.)+(h.x-.5)*.95)*TAU/10., R=.47+.27*j+(h.y-.5)*.24; return R*vec2(cos(a),sin(a)); }
float bolt(vec2 p){ float x=p.x; return p.y-(.27*x+.045+.075*(abs(fract(x*2.1+.15)-.5)-.25)*3.+.045*(abs(fract(x*5.3+.4)-.5)-.25)*3.); }
vec3 iris(vec2 p){
  float k=uGo*(1.-uBack), r=length(p), a=atan(p.y,p.x), sh=smoothstep(.55,1.,k), B=smoothstep(.45,.8,k);
  /* shards: a Voronoi with its sites on three jittered rings, opening from the middle outwards */
  float d1=9.,d2=9.; vec2 s1=vec2(0),cid=vec2(0); for(float i=0.;i<30.;i++){ vec2 s=site(i); float d=dot(p-s,p-s); if(d<d1){ d1=d; s1=s; cid=vec2(i,3.); } }
  for(float i=0.;i<30.;i++){ vec2 s=site(i); if(dot(s-s1,s-s1)>1e-5) d2=min(d2,dot(.5*(s+s1)-p,normalize(s-s1))); }
  float ed=d2, wave=sat(sh*2.2-r*1.15), ch=h21(cid+7.), gap=(.010+.050*h21(cid+1.))*wave*(.85+.5*uI), inn=ed-gap;
  /* frosted fibres; each loose shard shows them from its own angle */
  float sa=a+(ch-.5)*.9*wave, q=r+(ch-.5)*.3*wave, wx=(sa/TAU+.5)*38., wd=mix(h11(mod(floor(wx),38.)),h11(mod(floor(wx)+1.,38.)),smoothstep(.55,1.,fract(wx))), fi=ring(sa,190.,q*2.5)*.5+ring(sa,83.,q*4.+3.)*.5; float low=smoothstep(.75,-.75,p.y), face=.40+.85*wd;
  vec3 ice=mix(vec3(.085,.25,.335),vec3(.66,1.02,1.08),low*.85+.1)*face*(.42+1.05*fi); ice+=vec3(.55,.95,1.02)*pow(fi,5.)*1.5*smoothstep(.3,.7,r)*(.3+low); ice+=mix(vec3(.15,.75,.90),vec3(.66,.62,1.25),smoothstep(-.3,.6,p.x))*smoothstep(.62,.93,r)*(.15+1.25*low)*1.1;
  ice*=mix(1.,.55+.75*ch,wave); ice*=mix(.50,1.,smoothstep(.34,.62,r));
  vec3 c=ice, hole=mix(vec3(.055,.008,.16),vec3(.27,.07,.62),exp(-r/.24))*(.55+.5*vn(p*9.)); hole+=vec3(.55,.30,1.35)*exp(-max(r-.30,0.)/.12)*.55;
  if(wave>0.){ c=mix(hole,c,fill(-inn)); c+=vec3(.55,1.05,1.3)*smoothstep(.012,.001,abs(inn-.003))*wave*.85; c+=vec3(.35,.14,.85)*exp(-max(-inn,0.)/.02)*step(inn,0.)*wave*.35; }
  /* hairline cracks arrive before the pieces move */
  c+=vec3(.55,.95,1.05)*smoothstep(.006,.0,ed)*smoothstep(.30,.55,k)*(1.-wave)*smoothstep(.95,.55,r+.3-k*.5)*.8;
  /* wire hexagons */
  float hz=.026*sin(uT*.5), wf=1.-smoothstep(.4,.62,k); c*=1.-.45*fill(hex(p,.43,hz-.03))*(1.-B); c+=vec3(.62,1.3,1.4)*(line(hex(p,.430,hz-.03),.0035)*.95+.38*line(hex(p,.505,-hz*2.+.18),.0017)+.18*line(hex(p,.585,hz*3.+.30),.0014))*wf;
  /* the two cubes: a shell with lit edges, and the core it was hiding */
  float still_=1.-smoothstep(.34,.60,k), t=uT*.55, grow=mix(mix(.166,.130,smoothstep(.0,.25,k)*(1.-smoothstep(.45,.7,k))),.212,B), go_=smoothstep(.30,1.,k);
  mat3 m=turn(.7854+go_*PI,.6155,go_*.9+t*.45*B); vec3 n; vec4 h=cube(p,grow,m,n); float ho=hex(p,grow*1.633,0.);
  c+=mix(vec3(.16,.62,.95),vec3(.35,.95,1.9),B)*exp(-max(length(p)-grow*1.45,0.)/.050)*(.45+1.1*B);
  if(h.x>.5){ vec3 wn=m*n; float li=sat(dot(wn,normalize(vec3(-.2,1.,.45)))); vec3 f=mix(vec3(.006,.010,.030)+vec3(.075,.115,.20)*li*li*(.7+.5*h.w),vec3(.016,.004,.060)+vec3(.05,.015,.15)*li,B); f+=vec3(.25,.10,.75)*B*exp(-r/.10)*.8; f+=vec3(.4,.25,1.)*B*pow(ring(a,60.,1.),5.)*exp(-r/.12)*.7;
    float ew=mix(.0085,.0190,B); f+=mix(vec3(.38,.85,1.25),vec3(1.9,1.9,2.4),B)*smoothstep(ew,ew*.35,h.y)+mix(vec3(.10,.38,.75),vec3(.25,.45,1.2),B)*exp(-h.y/.016)*.55; f+=vec3(.5,1.15,1.35)*fill((abs(h.z)+abs(h.w)-.14)*grow*.7)*(1.-B); c=f; }
  vec3 n2; mat3 m2=turn(.5-t*.8,.62+.2*sin(t),.35+t*.3); float cs=.080*B*(1.+.05*sin(uT*4.)*(uI+.3)); if(cs>.004){ c+=vec3(.62,.50,1.7)*exp(-max(r-cs*1.25,0.)/.030)*.75*B; vec4 g2=cube(p,cs,m2,n2); if(g2.x>.5){ float li=sat(dot(m2*n2,normalize(vec3(-.25,1.,.5)))); c=mix(vec3(.035,.010,.17),vec3(.27,.10,.78),li)*(1.+.3*g2.w); c+=vec3(1.1,1.,1.9)*smoothstep(.0055,.001,g2.y); } }
  /* slivers hanging in the gaps */
  if(wave>.2) for(float i=0.;i<13.;i++){ float an=i*TAU/13.+.5*h11(i)+.05*sin(uT*.7+i), R=.42+.20*h11(i+4.)+.012*sin(uT+i*2.); vec2 o=rot(h11(i+8.)*6.+.5*sin(uT*.5+i))*(p-R*vec2(cos(an),sin(an))); float z=.026+.022*h11(i+2.), d=max(abs(o.x)*.95+o.y*.30-z*.38,-o.y-z); float al=smoothstep(.2,.9,wave); c=mix(c,mix(vec3(.50,.85,.95),vec3(1.1,1.2,1.5),step(0.,o.x)),fill(d)*al*.75); c+=vec3(.95,1.15,1.35)*line(d,.003)*al*.8; }
  /* lightning: grows from the cube to both rims */
  float reach=smoothstep(.06,.28,k)*.80, lf=smoothstep(.06,.10,k)*(1.-smoothstep(.55,.72,k)), bl=abs(bolt(p))*.86, tp=.014*smoothstep(reach,reach-.35,abs(p.x-.03)); float bz=step(abs(p.x-.03),reach)*lf;
  c+=(vec3(1.5,2.1,2.2)*smoothstep(tp+.003,tp*.3,bl)*1.2+vec3(.20,.75,1.05)*exp(-bl/.026)*.75)*bz; c+=vec3(.12,.30,.38)*lf*smoothstep(.22,.10,abs(k-.16))*.5;
  return c;
}
vec4 gloss(vec2 p){ vec2 o=p-vec2(-.400,.595), q=vec2(dot(o,vec2(.84,.54)),dot(o,vec2(-.54,.84))); float k=smoothstep(.030,-.014,max(max(abs(q.x)-.150,abs(q.y)-.062),(abs(q.x)+abs(q.y)-.185)*.75)); float s=smoothstep(.010,-.004,leaf(p,vec2(.425,.515),vec2(.655,.275),.017,-.014));
  float e=smoothstep(.01,-.004,leaf(p,vec2(-.685,-.365),vec2(-.590,-.500),.020,.004)), f=smoothstep(.02,-.01,leaf(p,vec2(.445,-.675),vec2(.675,-.490),.018,-.008))*.85; float halo=exp(-max(max(abs(q.x)-.14,abs(q.y)-.05),0.)/.085)*.75; float m=max(max(k,s),max(e,f)); return vec4(mix(vec3(.55,.75,1.05),vec3(3.),m),max(m,halo*.6)); }` });
