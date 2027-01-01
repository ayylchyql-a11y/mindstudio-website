/* Dial: a mechanical movement where the pupil should be. Real time by default, or set the seconds by hand. */
Eyes.define({ id: 'clock', clock: true, en: 'Dial', zh: '表盘', beats: [4, .01, .01, .01], rim: [[.10, .62, .44], [.10, .62, .44]], frag: `
vec3 steel(float s){ return mix(vec3(.05,.06,.065),vec3(.95,1.,1.02),s); }
/* gear: x = signed distance, y = shade */
vec2 gear(vec2 p,float R,float n,float t){ p=rot(t)*p; float r=length(p),a=atan(p.y,p.x); float th=smoothstep(-.35,.35,cos(a*n))*R*.13; float d=r-R-th+R*.06;
  float hub=r-R*.24, rim=abs(r-R*.82)-R*.13, sp=abs(sin(a*2.))*r-R*.075; float body=min(min(hub,rim),max(sp,r-R*.8)); return vec2(max(d,body),.35+.65*abs(sin(a*1.+.9))*smoothstep(R*1.2,R*.3,r)+.25*cos(a*n)*step(R*.9,r)); }
void wheel(inout vec3 c,vec2 p,float R,float n,float t,vec3 m){ vec2 g=gear(p,R,n,t); c*=1.-.55*smoothstep(.02,.0,g.x); c=mix(c,m*(.12+.95*g.y),fill(g.x)); c+=m*.5*line(g.x+.004,.0015); }
void screw(inout vec3 c,vec2 p,float R,float t){ float r=length(p); c=mix(c,steel(.28+.25*p.y/R),fill(r-R)); c=mix(c,vec3(.01),fill(max(abs((rot(t)*p).y)-R*.16,r-R*.8))); c+=steel(.8)*line(r-R,.002)*.7; }
float kidney(vec2 p){ p.x=abs(p.x); float a=atan(p.x,p.y); float d=length(vec2(length(p)-.335,max(a-.34,0.)*.335))-.088; return d; }
vec3 iris(vec2 p){
  float r=length(p), a=atan(p.y,p.x), low=smoothstep(.55,-.9,p.y-.12*p.x);
  /* engraved green enamel: two counter-waving families of rings */
  float k=27., w1=abs(fract(r*13.+.42*sin(a*k))-.5), w2=abs(fract(r*13.+.5-.42*sin(a*k))-.5); float em=smoothstep(.16,.0,min(w1,w2)), sh=smoothstep(.0,.3,w1)*smoothstep(.0,.3,w2);
  vec3 c=mix(vec3(.0,.020,.016),vec3(.006,.25,.165),smoothstep(.70,-.25,p.y)); c=mix(c,vec3(.95,1.65,1.15),low*low*(.22+.95*smoothstep(.50,.85,r)));
  c*=.72+.36*sh; c+=(c*.70+.010)*em*.8; c+=vec3(.05,.55,.36)*smoothstep(.2,.95,r)*smoothstep(.1,.9,abs(p.x))*smoothstep(.75,-.3,abs(p.y-.05))*.55;
  /* chapter ring */
  float t60=uSec/60.; c*=1.-.45*smoothstep(.10,.0,r-.60)*step(.6,r);
  if(r<.605){ vec3 d=vec3(.006,.012,.011)+vec3(.012,.055,.042)*smoothstep(.1,-.6,p.y);
    float u=a/TAU*60., mi=floor(u+.5), fm=(u-mi)*TAU/60.*r, big=step(mod(mi+600.,5.),.5), q=step(mod(mi+600.,15.),.5);
    float L=mix(.560,mix(.535,.522,q),big), tw=mix(.0022,mix(.0062,.0075,q)*smoothstep(.50,.58,r),big); d+=mix(vec3(.62,.72,.68),mix(vec3(1.,.95,.85),vec3(1.25,.95,.42),q),big)*line(fm,tw)*step(L,r)*step(r,.586);
    d+=steel(.55+.4*sin(a*2.+1.))*line(r-.598,.0045);
    /* bridge plate */
    if(r<.50){ d=mix(vec3(.020,.045,.038),vec3(.055,.085,.075),smoothstep(-.5,.5,p.y))*(.85+.25*vn(vec2(a*40.,r*3.)));
      float se=floor((a-PI/2.)/(TAU/3.)+.5), ro=se*TAU/3.; vec2 kq=rot(ro)*p; float kd=kidney(kq);
      float dir=mod(se,2.)<.5?1.:-1.; d*=1.-.5*smoothstep(.03,.0,kd);
      vec3 in_=vec3(.004,.006,.006); vec3 gold=vec3(1.05,.74,.30), iron=vec3(.50,.55,.56); float sp=uSec*.9+se*2.;
      wheel(in_,kq-vec2(.015,.275),.085,18.,-sp*.55,iron*.45); wheel(in_,kq-vec2(-.115,.320),.108,24.,sp*.45,se==0.?gold*.75:gold); wheel(in_,kq-vec2(.118,.312),.100,22.,-sp*.48,se==0.?iron:iron*.75);
      d=mix(d,in_,fill(kd)); d+=steel(.75+.25*sin(a*3.))*line(kd,.0042);
      /* cock with a jewelled bearing */
      vec2 jp=kq-vec2(.05*(se==0.?1.:-.3),.335+.03*step(.5,abs(se))); float arm=seg(kq,vec2(.05*(se==0.?1.:-.3),.335),vec2(-.06,.43))-.022; d=mix(d,steel(.36+.3*kq.y),fill(arm)*fill(kd)*.95); d+=steel(.9)*line(arm,.0018)*fill(kd)*.5;
      float j=length(jp); d=mix(d,steel(.75+.25*sin(atan(jp.y,jp.x)*2.)),fill(j-.040)); d=mix(d,vec3(.9,.72,.34),fill(j-.027)); d=mix(d,vec3(.08,.12,.17),fill(j-.019)); d+=vec3(.7,.8,1.)*fill(max(abs((rot(.7)*jp).x)-.003,j-.016));
      /* holes and screws between the windows */
      for(float i=0.;i<3.;i++){ vec2 s=rot(-(i*TAU/3.+PI/3.)+PI/2.)*p; float h=length(s-vec2(.31,.045)); d=mix(d,vec3(.005),fill(h-.036)); d+=steel(.6)*line(h-.036,.003); h=length(s-vec2(.345,-.055)); d=mix(d,vec3(.006),fill(h-.024)); d+=steel(.45)*line(h-.024,.002); screw(d,s-vec2(.415,.0),.021,i*1.3+.4); }
      d*=1.-.55*smoothstep(.10,.0,.478-r)*.6; }
    float bz=abs(r-.482)-.013; d=mix(d,steel(.18+.75*pow(.5+.5*sin(a*2.+2.2),3.)+.12*p.y),fill(bz)); d*=1.-.7*line(bz,.002);
    c=mix(c,d,fill(r-.603)); }
  /* hands: angles from the clock */
  float A=uSec/3600./12.*TAU, M=mod(uSec,3600.)/3600.*TAU, S=mod(uSec,60.)/60.*TAU; vec2 h;
  for(int i=0;i<2;i++){ h=rot(-(i==0?A:M))*p; h=vec2(h.x,h.y); float len=i==0?.43:.53, b=.20; float w=.021*smoothstep(len,b+.03,h.y)+.0012; float hd=max(abs(h.x)-w,max(b-h.y,h.y-len));
    vec2 hs=h-vec2(.008,-.008); c*=1.-.5*fill(max(abs(hs.x)-w-.004,max(b-hs.y,hs.y-len)))*(1.-fill(hd)); c=mix(c,h.x>0.?vec3(.95,.98,.98):vec3(.34,.38,.39),fill(hd)); }
  h=rot(-S)*p; float sd=max(abs(h.x)-.0052,max(.17-h.y,h.y-.575)); sd=min(sd,max(abs(h.x)-.0125,max(h.y+.19,-.285-h.y))); sd=min(sd,max(abs(h.x)-.0075,max(.45-h.y,h.y-.49))); c*=1.-.45*fill(sd-.006); c=mix(c,vec3(1.25,.055,.03)*(h.x>0.?1.15:.75),fill(sd));
  /* jewel */
  if(r<.225){ float kn=.5+.5*cos(a*72.); vec3 j=steel(.12+.35*kn*smoothstep(.19,.215,r)); j=mix(j,steel(.5+.45*sin(a*2.-.6)),fill(abs(r-.216)-.005)); j=mix(j,vec3(.55,.36,.14)*(.5+1.3*pow(.5+.5*sin(a*2.+.5),2.)),fill(r-.182)); j=mix(j,vec3(.02,.012,.004),fill(abs(r-.166)-.004));
    float rg=.5+.5*cos(r*165.); vec3 am=mix(vec3(.75,.20,.015),vec3(1.45,.58,.06),rg)*(1.25-4.*r)*mix(.9,1.5,uI); j=mix(j,am,fill(r-.158));
    vec2 sp=rot(.12+uSec*.05)*p; vec2 as=abs(sp); float L=.132, st=pow(as.x/L,.56)+pow(as.y/L,.56)-1.; float sa=atan(sp.y,sp.x); float fac=step(.5,fract(sa/TAU*4.+.0)); j+=vec3(1.5,.62,.08)*exp(-max(st,0.)*3.)*.6; j=mix(j,mix(vec3(2.1,1.15,.22),vec3(2.5,1.95,.85),fac),smoothstep(.06,-.03,st));
    float b=length(p); j=mix(j,mix(vec3(.55,.10,.02),vec3(.10,.01,.005),smoothstep(-.02,.03,-p.y+.3*p.x)),fill(b-.030)); j+=vec3(1.3,.9,.6)*fill(length(p-vec2(-.008,.010))-.006);
    c=mix(c,j,fill(r-.221)); }
  return c;
}
vec4 gloss(vec2 p){ float t=sat(dot(p-vec2(-.68,.44),normalize(vec2(.35,.29)))/.455); vec2 c0=mix(vec2(-.685,.43),vec2(-.345,.715),t)+vec2(-.014,.018)*4.*t*(1.-t); float k=smoothstep(.014,-.010,length(p-c0)-.056*pow(t,.65)*sqrt(1.02-.55*t));
  float d=fill(length((p-vec2(-.715,.335))*vec2(1.15,.9))-.026), halo=exp(-max(length((rot(-.69)*(p-vec2(-.50,.62)))*vec2(.55,1.))-.06,0.)/.11)*.55;
  float s=smoothstep(.045,-.02,leaf(p,vec2(.73,-.47),vec2(.865,.02),.022,-.035))*.45; float m=max(max(k,d),s*.8); return vec4(mix(vec3(.25,.95,.68),mix(vec3(3.),vec3(.45,1.5,1.1),s*(1.-k)*(1.-d)),max(k,max(d,s))),max(m,halo*.55)); }` });
