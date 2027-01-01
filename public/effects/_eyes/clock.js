/* Dial: a mechanical movement where the pupil should be. Real time by default, or set the seconds by hand. */
Eyes.define({ id: 'clock', clock: true, en: 'Dial', zh: '表盘', beats: [4, .01, .01, .01], shell: 0, rim: [[.10, .62, .44], [.10, .62, .44]], frag: `
vec3 steel(float s){ return mix(vec3(.05,.06,.065),vec3(.95,1.,1.02),s); }
/* gear: x = signed distance, y = shade */
vec2 gear(vec2 p,float R,float n,float t){ p=rot(t)*p; float r=length(p),a=atan(p.y,p.x); float th=smoothstep(-.35,.35,cos(a*n))*R*.13; float d=r-R-th+R*.06;
  float hub=r-R*.24, rim=abs(r-R*.82)-R*.13, sp=abs(sin(a*2.))*r-R*.075; float body=min(min(hub,rim),max(sp,r-R*.8)); return vec2(max(d,body),.35+.65*abs(sin(a*1.+.9))*smoothstep(R*1.2,R*.3,r)+.25*cos(a*n)*step(R*.9,r)); }
void wheel(inout vec3 c,vec2 p,float R,float n,float t,vec3 m){ vec2 g=gear(p,R,n,t); c*=1.-.55*smoothstep(.02,.0,g.x); c=mix(c,m*(.12+.95*g.y),fill(g.x)); c+=m*.5*line(g.x+.004,.0015); }
void screw(inout vec3 c,vec2 p,float R,float t){ float r=length(p); c=mix(c,steel(.28+.25*p.y/R),fill(r-R)); c=mix(c,vec3(.01),fill(max(abs((rot(t)*p).y)-R*.16,r-R*.8))); c+=steel(.8)*line(r-R,.002)*.7; }
/* an arc-shaped window: centred at angle m (clockwise from twelve), half-span h */
float win(vec2 p,float m,float h){ p=rot(-m)*p; p.x=abs(p.x); float a=atan(p.x,p.y); vec2 e=.332*vec2(sin(h),cos(h)); return (a<h?abs(length(p)-.332):length(p-e))-.092-.010*sin(a*9.); }
void pivot(inout vec3 d,vec2 p,vec2 o,vec2 q,float w,float in_){ float s=seg(p,o,q)-mix(.026,w,sat(length(p-o)/length(q-o))); d=mix(d,steel(.22+.9*pow(.5+.5*sin(dot(p,vec2(60.,38.))),2.)*.5+.3*smoothstep(.02,-.03,s)),fill(s)*in_); d+=steel(.9)*line(s,.002)*in_*.6;
  float j=length(p-o); d=mix(d,steel(.80+.2*sin(atan(p.y-o.y,p.x-o.x)*2.)),fill(j-.048)); d=mix(d,vec3(.02),fill(j-.039)); d=mix(d,vec3(.95,.78,.40),fill(j-.034)); d=mix(d,vec3(.06,.08,.10),fill(j-.026)); d=mix(d,vec3(.30,.42,.55),fill(j-.020)); d=mix(d,vec3(.01,.02,.04),fill(max(abs((rot(.6)*(p-o)).x)-.004,j-.018))); }
vec3 iris(vec2 p){
  float r=length(p), a=atan(p.y,p.x), low=smoothstep(.55,-.9,p.y-.12*p.x);
  /* engraved green enamel: two counter-waving families of rings */
  float k=28., q_=r*12.5, am=.41*(.85+.15*sin(a*5.)), f1=fract(q_+am*sin(a*k))-.5, f2=fract(q_+.5-am*sin(a*k))-.5; float in_=smoothstep(.94,.88,r)*smoothstep(.60,.66,r);
  float lit=(smoothstep(.060,.0,abs(f1))+smoothstep(.060,.0,abs(f2)))*in_, shd=(smoothstep(.11,.0,abs(f1+.11))+smoothstep(.11,.0,abs(f2+.11)))*in_;
  vec3 c=mix(vec3(.0,.008,.007),vec3(.0,.185,.125),smoothstep(.75,-.30,p.y+.45*p.x)); c+=vec3(.0,.25,.17)*smoothstep(.45,1.,r)*smoothstep(.15,-.9,p.x)*smoothstep(.7,-.1,p.y); c=mix(c,vec3(1.20,1.62,1.22),pow(smoothstep(.10,-.98,p.y+.16*p.x),1.5)*.92); c=mix(c,c*vec3(.28,.62,.50),smoothstep(.90,.97,r)*.75);
  c*=1.-.34*min(shd,1.2); c+=(c*.30+vec3(.006,.034,.027))*min(lit,1.2); c+=vec3(.02,.42,.27)*smoothstep(.62,.95,p.x)*smoothstep(.35,.0,abs(p.y+.28))*.8;
  /* chapter ring */
  float t60=uSec/60.; c*=1.-.45*smoothstep(.10,.0,r-.60)*step(.6,r);
  if(r<.605){ vec3 d=vec3(.006,.012,.011)+vec3(.012,.055,.042)*smoothstep(.1,-.6,p.y);
    float u=a/TAU*60., mi=floor(u+.5), fm=(u-mi)*TAU/60.*r, big=step(mod(mi+600.,5.),.5), q=step(mod(mi+600.,15.),.5);
    float L=mix(.560,mix(.535,.522,q),big), tw=mix(.0022,mix(.0062,.0075,q)*smoothstep(.50,.58,r),big); d+=mix(vec3(.62,.72,.68),mix(vec3(1.,.95,.85),vec3(1.25,.95,.42),q),big)*line(fm,tw)*step(L,r)*step(r,.586);
    d+=steel(.55+.4*sin(a*2.+1.))*line(r-.598,.0045);
    /* bridge plate */
    if(r<.50){ d=mix(vec3(.020,.045,.038),vec3(.055,.085,.075),smoothstep(-.5,.5,p.y))*(.85+.25*vn(vec2(a*40.,r*3.)));
      float k0=win(p,.227,.55), k1=win(p,2.28,.50), k2=win(p,4.01,.56), kd=min(k0,min(k1,k2)), W=fill(kd), sp=uSec*.9;
      d*=1.-.6*smoothstep(.030,.0,kd); vec3 w_=vec3(.003,.004,.004), gold=vec3(1.05,.76,.34), iron=vec3(.55,.60,.62), old=vec3(.55,.40,.22);
      if(k0<.02){ wheel(w_,p-vec2(.040,.350),.120,30.,sp*.30,iron*.42); wheel(w_,p-vec2(-.112,.318),.088,24.,-sp*.42,gold*.55); wheel(w_,p-vec2(.215,.225),.105,28.,-sp*.35,iron*.95); }
      if(k1<.02){ wheel(w_,p-vec2(.345,-.055),.085,22.,sp*.5,iron*.40); wheel(w_,p-vec2(.285,-.170),.135,34.,-sp*.28,old*.70); }
      if(k2<.02){ wheel(w_,p-vec2(-.315,-.175),.160,38.,sp*.25,gold*.80); wheel(w_,p-vec2(-.125,-.295),.120,30.,-sp*.33,gold*.95); wheel(w_,p-vec2(-.075,-.350),.070,18.,sp*.6,iron*.8); }
      w_*=.34+.38*smoothstep(.0,-.05,kd); d=mix(d,w_,W);
      if(k0<.02) pivot(d,p,vec2(.132,.325),vec2(.190,.360),.006,W); if(k1<.02) pivot(d,p,vec2(.216,-.245),vec2(.120,-.370),.046,W); if(k2<.02) pivot(d,p,vec2(-.251,-.186),vec2(-.340,-.270),.012,W);
      d+=steel(.85+.15*sin(a*3.))*line(kd,.0048)*1.1; d*=1.-.5*line(kd-.010,.003);
      vec4 H[5]=vec4[5](vec4(-.310,.167,.048,0),vec4(-.212,.170,.022,0),vec4(.359,.121,.042,0),vec4(.288,.102,.020,0),vec4(0)); for(int i=0;i<4;i++){ float h=length(p-H[i].xy); d=mix(d,vec3(.004,.006,.006)+steel(.18)*smoothstep(.02,.0,abs(h-H[i].z*.45)),fill(h-H[i].z)); d+=steel(.8)*line(h-H[i].z,.0032); }
      screw(d,p-vec2(-.316,.264),.025,.5); screw(d,p-vec2(.409,.022),.025,1.9); screw(d,p-vec2(-.004,-.387),.025,-.4);
      d*=1.-.55*smoothstep(.10,.0,.478-r)*.6; }
    float bz=abs(r-.484)-.008; d=mix(d,steel(.18+.75*pow(.5+.5*sin(a*2.+2.2),3.)+.12*p.y),fill(bz)); d*=1.-.7*line(bz,.002);
    c=mix(c,d,fill(r-.603)); }
  /* hands: angles from the clock */
  float A=uSec/3600./12.*TAU, M=mod(uSec,3600.)/3600.*TAU, S=mod(uSec,60.)/60.*TAU; vec2 h;
  for(int i=0;i<2;i++){ h=rot(-(i==0?A:M))*p; h=vec2(h.x,h.y); float len=i==0?.36:.47, b=.20; float w=(i==0?.022:.019)*smoothstep(len,b,h.y)+.0010; float hd=max(abs(h.x)-w,max(b-h.y,h.y-len));
    vec2 hs=h-vec2(.008,-.008); c*=1.-.5*fill(max(abs(hs.x)-w-.004,max(b-hs.y,hs.y-len)))*(1.-fill(hd)); c=mix(c,h.x>0.?vec3(.95,.98,.98):vec3(.34,.38,.39),fill(hd)); }
  h=rot(-S)*p; float sd=max(abs(h.x)-.0052,max(.17-h.y,h.y-.575)); sd=min(sd,max(abs(h.x)-.0125,max(h.y+.19,-.285-h.y))); sd=min(sd,max(abs(h.x)-.0075,max(.45-h.y,h.y-.49))); c*=1.-.45*fill(sd-.006); c=mix(c,vec3(1.25,.055,.03)*(h.x>0.?1.15:.75),fill(sd));
  /* jewel */
  if(r<.225){ float kn=.5+.5*cos(a*72.); vec3 j=steel(.12+.35*kn*smoothstep(.19,.215,r)); j=mix(j,steel(.5+.45*sin(a*2.-.6)),fill(abs(r-.216)-.005)); j=mix(j,vec3(.55,.36,.14)*(.5+1.3*pow(.5+.5*sin(a*2.+.5),2.)),fill(r-.182)); j=mix(j,vec3(.02,.012,.004),fill(abs(r-.166)-.004));
    float rg=.5+.5*cos(r*165.); vec3 am=mix(vec3(.50,.095,.008),vec3(1.35,.42,.035),rg)*(1.25-3.5*r)*mix(.9,1.5,uI); j=mix(j,am,fill(r-.142)); j+=vec3(.9,.55,.18)*line(r-.150,.004);
    vec2 sp=rot(-.10+.25*sin(uSec*.35))*p; vec2 as=abs(sp); float L=.114, st=pow(as.x/L,.56)+pow(as.y/L,.56)-1.; float sa=atan(sp.y,sp.x); float fac=step(.5,fract(sa/TAU*4.+.0)); j+=vec3(1.5,.62,.08)*exp(-max(st,0.)*3.)*.6; j=mix(j,mix(vec3(2.1,1.15,.22),vec3(2.5,1.95,.85),fac),smoothstep(.06,-.03,st));
    float b=length(p); j=mix(j,mix(vec3(.55,.10,.02),vec3(.10,.01,.005),smoothstep(-.02,.03,-p.y+.3*p.x)),fill(b-.030)); j+=vec3(1.3,.9,.6)*fill(length(p-vec2(-.008,.010))-.006);
    c=mix(c,j,fill(r-.221)); }
  float gr=smoothstep(.945,.99,r); c=mix(c,mix(vec3(.0,.030,.022),vec3(.02,.55,.37),smoothstep(.35,-.5,p.y+.35*p.x)),gr); c+=vec3(.15,1.15,.80)*smoothstep(.016,.0,abs(r-.962))*smoothstep(.0,-.6,p.y+.3*p.x)*.7;
  return c;
}
vec4 gloss(vec2 p){ float t=sat(dot(p-vec2(-.68,.44),normalize(vec2(.35,.29)))/.455); vec2 c0=mix(vec2(-.685,.43),vec2(-.345,.715),t)+vec2(-.014,.018)*4.*t*(1.-t); float k=smoothstep(.014,-.010,length(p-c0)-.066*pow(t,.60)*sqrt(1.02-.55*t));
  float d=fill(length((p-vec2(-.715,.335))*vec2(1.15,.9))-.026), halo=exp(-max(length((rot(-.69)*(p-vec2(-.50,.62)))*vec2(.55,1.))-.06,0.)/.11)*.55;
  float s=smoothstep(.045,-.02,leaf(p,vec2(.73,-.47),vec2(.865,.02),.022,-.035))*.45; float m=max(max(k,d),s*.8); return vec4(mix(vec3(.25,.95,.68),mix(vec3(3.),vec3(.45,1.5,1.1),s*(1.-k)*(1.-d)),max(k,max(d,s))),max(m,halo*.55)); }` });
