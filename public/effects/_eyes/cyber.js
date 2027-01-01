/* Cyber heart: a machine iris that is either locked (green cross) or broken (red X).
   Going bad tears the picture sideways; coming back is a clean scan line, top to bottom. */
Eyes.define({ id: 'cyber', en: 'Cyber heart', zh: '赛博之心', beats: [3, 1.6, 2.6, 1.6], rim: [[.55, .72, .22], [.85, .12, .14]], frag: `
float box(vec2 p,vec2 b){ vec2 d=abs(p)-b; return length(max(d,0.))+min(max(d.x,d.y),0.); }
float bracket(vec2 p,float s,float w){ p=abs(p); float d=abs(max(max(p.x,p.y)-s,(p.x+p.y-2.*s+.055)*.7071))-w; return max(d,s-.105-min(p.x,p.y)); }
float tri(vec2 p,float s){ p.x=abs(p.x); return max(p.x*.8+p.y*.6-s*.5,-p.y-s*.45); }
vec3 iris(vec2 p){
  /* which state does this pixel belong to, and how hard is it torn? */
  float tr=uGo*(1.-uGo)*4.*step(uBack,0.), y0=mix(1.05,-1.1,uBack), back=step(.0001,uBack), tick=floor(uT*24.);
  float fret=smoothstep(.93,1.,vn(vec2(uT*1.3,3.)))*.5*(.3+1.4*uI);              // idle twitch
  float tear=max(max(smoothstep(.0,.35,tr),fret*(1.-back)),back*step(p.y,y0)*.55*(1.-uBack));
  float row=floor(p.y*64.), blk=floor(p.y*17.), n=h21(vec2(row,tick)), m=h21(vec2(blk,tick+9.));
  float near=smoothstep(.66,.10,abs(p.y)); vec2 o=p;
  p.x+=((n-.5)*.34*step(.45,m)+(m-.5)*.16)*tear*near*smoothstep(.95,.3,length(p));
  float B=back>0.?step(o.y,y0):step(.5+.22*(h21(vec2(blk,4.))-.5),uGo);
  float r=length(p), a=atan(p.y,p.x);
  vec3 key=mix(vec3(.64,1.22,.11),vec3(1.9,.13,.17),B), haz=mix(vec3(1.15,.58,.10),vec3(1.6,.13,.14),B);
  /* glowing ground with radial silk */
  float silk=ring(a+1.4*r+.10*sin(a*6.),120.,r*3.)*.45+ring(a+1.1*r,31.,r*1.5+4.)*.55, low=smoothstep(.45,-.85,p.y+.25*(-p.x));
  vec3 g=mix(mix(vec3(.01,.045,.085),vec3(.07,.95,1.12),low),mix(vec3(.035,.018,.025),vec3(.80,.30,.16),low),B)*(.35+1.05*silk);
  g=mix(g,mix(vec3(.58,1.75,.80),vec3(2.1,.42,.24),B)*(.25+1.1*low),smoothstep(.74,.90,r)*smoothstep(.25,-.7,p.y-.3*p.x)*.95);
  vec3 c=g;
  /* twelve aperture blades: a saw-tooth in polar space */
  float spin=.03*sin(uT*.8)+.2618*(uGo-uBack), N=12., s=(a-spin)/TAU*N, f=fract(s), id=floor(s);
  float th=TAU/N, e=.445*.548*sin(th)/(.445*sin(f*th)+.548*sin((1.-f)*th)),   // a straight edge between the two tips
     sl=(a-spin)/TAU*N, sf=fract(sl), sd=min(sf,1.-sf)*TAU/N*r;
  float plate=step(e,r)*smoothstep(.72,.60,r);
  vec3 pl=mix(vec3(.016,.050,.085),vec3(.050,.050,.068),B)*(.7+2.2*(1.-sf))+g*.20; c=mix(c,pl,plate*.94);
  float spoke=smoothstep(.015,.009,sd-.006*smoothstep(.45,.7,r))*step(.435,r)*smoothstep(.83,.79,r); c*=1.-spoke;
  c+=mix(vec3(.42,.74,.66),vec3(.85,.50,.42),B)*smoothstep(.006,.0,abs((1.-sf)*TAU/N*r-.017))*step(e,r)*smoothstep(.84,.6,r)*.55;
  /* the well, and the lit lip of each blade */
  float well=fill(r-e); vec3 wc=mix(vec3(.030,.085,.012),vec3(.20,.002,.014),B)*(.45+1.25*smoothstep(.15,.5,r)); c=mix(c,wc,well);
  float lip=r-e; c+=mix(vec3(.42,.95,.34),vec3(1.25,.16,.18),B)*smoothstep(.024,.006,abs(lip-.014))*(.45+.75*f); c*=1.-.85*smoothstep(.010,.0,abs(lip-.034));
  float step_=min(f,1.-f)*TAU/N*r; c=mix(c,mix(vec3(.16,.40,.12),vec3(.5,.05,.07),B),smoothstep(.012,.004,step_)*step(.445,r)*step(r,.56)*.35);
  c+=key*.10*(line(r-.345,.0015)*step(.4,ring(a,7.,3.))+line(r-.415,.0015)*step(.5,ring(a,9.,1.)))*well;
  /* hazard crescents */
  float ay=abs(p.y), hz=max(r-.636,-(ay-.525+.30*p.x*p.x)); float st=fract((p.x-p.y*.55)*21.);
  c=mix(c,vec3(.004),fill(hz-.016)); c=mix(c,haz*(.45+.8*smoothstep(.34,.08,abs(p.x))),fill(hz+.008)*smoothstep(.03,.08,abs(st-.5)-.21));
  /* gauges left and right */
  vec2 q=vec2(abs(p.x)-.605,p.y); float gh=max(abs(q.y)-.056,abs(q.x)+abs(q.y)*.75-.165); c=mix(c,vec3(.006,.012,.008),fill(gh)); c+=key*.35*line(gh,.002);
  float cx=(q.x+.135)/.054, ci=floor(cx), lit=step(ci,1.+2.*(.5+.5*sin(uT*2.4))+uI), cell=max(abs(fract(cx)-.5)-.40,0.)+max(abs(q.y)-.036-.0*ci,0.)*20.;
  if(ci>=0.&&ci<5.) c=mix(c,key*mix(.16,1.15-.12*ci,lit),step(cell,.001)*fill(gh+.014));
  /* instrument marks */
  float ta=abs(abs(a)-PI*.5), tk=fract(a/TAU*150.); c+=mix(vec3(.75,1.,1.),vec3(1.,.72,.66),B)*smoothstep(.2,.1,abs(tk-.5))*smoothstep(.012,.007,abs(r-.650))*step(.55,ta)*step(ta,1.30)*.8;
  float hud=mod(a-uT*.35,PI)-1.; c+=key*.8*line(r-.69,.004)*step(abs(hud),.24)*smoothstep(.24,.0,abs(hud));
  float h2=mod(a+uT*.18,TAU/4.)-.7; c+=vec3(.9,1.,1.)*(line(r-.765,.0025)*step(abs(h2),.11)+fill(length(vec2(r-.765,(h2-.11)*r))-.011))*.8;
  c+=key*.25*line(min(abs(p.x),abs(p.y)),.0008)*well*step(.2,r);
  /* the sign in the middle */
  float beat=1.+.03*sin(uT*(3.+5.*uI)), ck=mix(1.,1.24,B); vec2 w=p/beat; float d;
  if(B<.5){ vec2 t=abs(w); if(t.y>t.x) t=t.yx; d=box(t-vec2(.092,0),vec2(.020,.017)); d=min(d,box(t-vec2(.130,0),vec2(.011,.015))); d=min(d,max(box(t-vec2(.168,0),vec2(.021,.015)),(t.x+t.y-.190)*.7)); d=min(d,abs((t.x+t.y-.052)*.7071)-.005); d=min(d,length(w)-.014); }
  else { vec2 t=abs(rot(.7854)*w); if(t.y>t.x) t=t.yx; d=box(t-vec2(.13,0),vec2(.135,.038)); d=min(d,max(box(t-vec2(.290,0),vec2(.040,.055)),(t.x+t.y-.350)*.7)); }
  d=min(d,bracket(w,.262*ck,.0105)); float hush=mix(1.,.72+.5*n,tear*near);
  c*=1.-.75*exp(-max(d,0.)/.05)*(1.-B)*well; c+=key*(fill(d)*mix(1.9,1.15,B)+exp(-max(d,0.)/.030)*.55+exp(-max(d,0.)/.11)*.22)*hush;
  if(B>.5){ vec2 t=abs(rot(.7854)*w); c+=vec3(1.3,.5,.5)*line(min(t.x,t.y),.0018)*step(max(t.x,t.y),.24)*.6; }
  vec2 v=abs(p.x)>abs(p.y)?vec2(p.y,-abs(p.x)+.325*ck):vec2(p.x,-abs(p.y)+.325*ck); c=mix(c,vec3(1.3,.52,.06),fill(tri(v,.026)));
  /* sparks of the other colour while it tears */
  float sp=step(.982-.03*uI,h21(vec2(floor(o.x*26.+n*9.),row+tick)))*tear*near*step(r,.62); c+=mix(vec3(.9,1.2,.5),vec3(.45,1.2,1.3),B)*sp*.9;
  c*=1.-.45*step(.72,h21(vec2(row*1.7,tick)))*tear*near*smoothstep(.9,.4,abs(o.x));
  /* scan line with its comb of trailing light */
  float dy=o.y-y0; c+=back*(vec3(.9,1.6,1.5)*exp(-abs(dy)/.010)*1.6+vec3(.10,.85,.78)*step(0.,dy)*exp(-dy/.13)*(.35+.65*step(.5,fract(o.y*46.)))*1.1)*smoothstep(1.,.85,length(o));
  return c;
}
vec4 gloss(vec2 p){ vec2 q=rot(.62)*(p-vec2(-.475,.545)); float k=smoothstep(.012,-.012,max(abs(q.x)-.088,abs(q.y)-.055)), k2=smoothstep(.01,-.01,max(abs(q.x-.145)-.026,abs(q.y)-.058));
  float dd=fill(length(p-vec2(-.605,.467))-.028), s=smoothstep(.03,-.01,leaf(p,vec2(.42,.69),vec2(.665,.455),.010,.02))*.45, e=max(fill(length((rot(-.6)*(p-vec2(.515,-.575)))*vec2(.5,1.3))-.030),fill(length(p-vec2(.602,-.487))-.017));
  float halo=exp(-max(max(abs(q.x)-.12,abs(q.y)-.05),0.)/.07)*.35; float m=max(max(max(k,k2),max(dd,e)),s); return vec4(mix(vec3(.25,.55,.95),vec3(3.),m),max(m,halo*.6)); }` });
