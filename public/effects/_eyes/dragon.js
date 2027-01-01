/* Dragon scale: a round pupil in cold armour. It shrinks to a bead, splits into a slit, and fire runs out along the seams. */
Eyes.define({ id: 'dragon', en: 'Dragon scale', zh: '龙鳞', beats: [1.6, 1.0, 3.2, 1.1], rim: [[.50, .17, .14], [.62, .20, .14]], frag: `
vec3 iris(vec2 p){
  float k=uGo*(1.-uBack), r=length(p), a=atan(p.y,p.x);
  float sh=smoothstep(0.,.38,k), sl=smoothstep(.34,.62,k); sl+=.10*sin(sl*PI); float burn=smoothstep(.30,.60,k), front=mix(.10,1.25,smoothstep(.35,1.,k));
  /* pupil: a superellipse whose exponent slides from circle (2) to blade (1.15) */
  float bre=.010*sin(uT*1.3); vec2 R=mix(vec2(mix(.283+bre,.085,sh)),vec2(.088+bre*.6+.03*uI-.015,.615),sl); float e=mix(2.,1.18,sl); vec2 q=abs(p)+1e-4;
  float F=pow(q.x/R.x,e)+pow(q.y/R.y,e)-1.; vec2 G=e*vec2(pow(q.x/R.x,e-1.)/R.x,pow(q.y/R.y,e-1.)/R.y); float d=F/max(length(G),1e-3);
  /* six rows of 22 petals; inner rows lie on top of outer ones */
  vec3 c=vec3(.01,.006,.010); float seam=1.,tip=0.,ridge=0.,got=0.,idv=0.;
  for(float j=0.;j<7.;j++){ float T=.375+.100*j+.0045*j*j, h=.27+.016*j, x=a/TAU*20.+.5*mod(j,2.), id=floor(x), f=(fract(x)-.5)*2.; float u=(T-r)/h;
    if(u<0.||got>.5) continue; float w=sat(u*2.75); w=mix(w,sin(w*PI*.5),.45)*1.04-.10*w*(1.-w); if(abs(f)<w){ got=1.; seam=min((w-abs(f))*TAU/40.*r*.8,u*h*1.5); tip=1.-sat(u*2.3); ridge=abs(f)*TAU/40.*r; idv=h21(vec2(mod(id,20.),j)); } }
  float low=smoothstep(.15,-.95,p.y), flame=fbm(vec2(p.x*7.,p.y*7.-uT*.5));
  vec3 cold=mix(vec3(.150,.098,.135),vec3(.52,.175,.075),low)*(.22+1.35*tip+.25*idv), hot=mix(vec3(1.05,.40,.20),vec3(1.75,.62,.20),low);
  c=cold*(.35+.65*smoothstep(.0,.035,seam)); c+=hot*smoothstep(.0045,.0,ridge)*tip*.28; c+=hot*smoothstep(.0085,.001,seam)*(.02+1.05*tip*tip)*1.05*(.55+.6*vn(p*9.)); c=mix(c,hot*.62,low*low*tip*.6);
  c*=1.-.8*smoothstep(.035,.0,seam)*smoothstep(.5,.15,tip);
  c*=mix(1.,.5,smoothstep(.0,.25,.36-r));
  /* ember fringe round the resting pupil */
  float th=ring(a,150.,r*9.), fr=exp(-max(d,0.)/.055)*(1.-sl); c+=vec3(1.5,.45,.06)*fr*(.15+1.1*th*th)*.75*(1.+burn);
  /* fire: seams first, then a mane of filaments off the slit */
  vec2 wp=p*6.5+vec2(0,-uT*.25)+1.3*vec2(fbm(p*5.+uT*.12),fbm(p*5.+9.-uT*.1)); float web=1.-smoothstep(.0,.085,abs(fbm(wp)-.5)), web2=1.-smoothstep(.0,.05,abs(fbm(wp*1.7+5.)-.5));
  float crack=1.-smoothstep(.0,.045,abs(fbm(p*9.+1.6*vec2(vn(p*11.+uT*.3),vn(p*11.+8.)))-.5)), reach=smoothstep(front,front-.35,r+.12*(flame-.5)), lick=.55+.9*fbm(vec2(a*6.,r*9.-uT*1.6));
  vec3 fire=vec3(1.75,.36,.035)*(smoothstep(.013+.012*flame,.0,seam+.022*(vn(p*24.)-.5))*(.10+1.5*flame*flame*1.6)+exp(-seam/.014)*.22)*lick*(.65+.7*uI); fire+=vec3(1.7,.42,.04)*web*web*(.10+.75*exp(-max(d,0.)/.20))*lick;
  vec2 dv=vec2(p.x,p.y*mix(1.,.20,sl)); float aa=atan(dv.y,dv.x), ml=.085+.10*fbm(vec2(aa*4.,uT*.35)); float fa=aa+.10*(vn(p*12.-uT*.4)-.5); float fil=pow(ring(fa,170.,max(d,0.)*9.-uT*1.1),2.4)+.45*pow(ring(fa,90.,max(d,0.)*7.-uT*.8),2.);
  float mane=exp(-max(d,0.)/ml); fire+=mix(vec3(1.4,.13,.01),vec3(2.3,.95,.14),mane*mane)*mane*(.16+2.1*fil)*.90; fire+=vec3(1.9,.55,.07)*crack*(.12+1.1*exp(-max(d,0.)/.26))*lick*smoothstep(.06,.015,seam-.02*flame)*1.1; fire+=vec3(1.0,.10,.012)*exp(-max(d,0.)/.20)*.62*(.4+web2);
  c=mix(c,c*.72,burn*reach)+fire*burn*reach; c*=mix(1.,.9+.18*sin(uT*9.+flame*9.)*.5,burn*uI);
  vec2 sg=p*34.+vec2(0,-uT*1.2),si=floor(sg); c+=vec3(2.,.8,.2)*step(.988,h21(si))*smoothstep(.16,.0,length(fract(sg)-.5))*burn*reach;
  /* pupil and its white-hot edge */
  c=mix(c,vec3(.002,.001,.004)+vec3(.16,.02,.07)*smoothstep(-.10,-.30,p.y)*(1.-sl)*smoothstep(.3,.1,-d),fill(d));
  c+=mix(vec3(1.7,.72,.24)*smoothstep(.0085,.001,abs(d)),vec3(3.2,2.3,1.1)*smoothstep(.020,.002,abs(d-.006))+vec3(2.2,.95,.18)*exp(-abs(d)/.022)*step(0.,d),max(burn*.9,sl));
  float g=fill(length((rot(.5)*(p-vec2(-.142,.195)*mix(1.,.3,sh)))*vec2(1.,1.5))-.032*(1.-sh)); c=mix(c,vec3(.62),g*(1.-sl)*.8);
  return c;
}
vec4 gloss(vec2 p){ vec2 q=rot(.67)*(p-vec2(-.452,.565)); q=vec2(dot(p-vec2(-.452,.565),vec2(.785,.62)),dot(p-vec2(-.452,.565),vec2(-.62,.785))); float nar=mix(1.,.62,uB);
  float k=smoothstep(.012,-.012,(length(q/vec2(.150,.060*nar))-1.)*.060), a=fill((length((p-vec2(-.262,.677))/vec2(.037,.029))-1.)*.03), b=fill((length((p-vec2(-.602,.437))/vec2(.027,.030))-1.)*.027), s=fill(leaf(p,vec2(.447,-.685),vec2(.565,-.590),.014,-.004));
  float halo=exp(-max(length(q/vec2(1.9,1.))-.07,0.)/.07)*.30*(1.-uB*.6); float m=max(max(k,a),max(b,s)); return vec4(mix(vec3(.62,.50,.62),vec3(3.2),m),max(m,halo*.6)); }` });
