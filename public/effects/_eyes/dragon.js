/* Dragon scale: a round pupil in cold armour. It shrinks to a bead, splits into a slit, and fire runs out along the seams. */
Eyes.define({ id: 'dragon', en: 'Dragon scale', zh: '龙鳞', beats: [1.6, 1.0, 3.2, 1.1], rim: [[.50, .17, .14], [.62, .20, .14]], frag: `
/* crackle: distance to the border between two random cells */
float crk(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y), v=o+.1+.8*h22(i+o)-f; float d=dot(v,v); if(d<a){ b=a; a=d; } else b=min(b,d); } return sqrt(b)-sqrt(a); }
vec3 iris(vec2 p){
  float k=uGo*(1.-uBack), r=length(p), a=atan(p.y,p.x);
  float sh=smoothstep(0.,.38,k), sl=smoothstep(.34,.62,k); sl+=.10*sin(sl*PI); float burn=smoothstep(.30,.60,k), front=mix(.10,1.25,smoothstep(.35,1.,k));
  /* pupil: a superellipse whose exponent slides from circle (2) to blade (1.15) */
  float bre=.010*sin(uT*1.3); vec2 R=mix(vec2(mix(.283+bre,.085,sh)),vec2(.088+bre*.6+.03*uI-.015,.615),sl); float e=mix(2.,1.18,sl); vec2 q=abs(p)+1e-4;
  float F=pow(q.x/R.x,e)+pow(q.y/R.y,e)-1.; vec2 G=e*vec2(pow(q.x/R.x,e-1.)/R.x,pow(q.y/R.y,e-1.)/R.y); float d=F/max(length(G),1e-3);
  /* seven rows of scales, every tip pointing at the pupil; an outer row lies over the wide end of the one inside it.
     The scales keep their size, so each row holds more of them: 14, 17, 20, 23, 26, 29, 32. */
  vec3 c=vec3(.0); float seam=1.,tip=0.,ridge=1.,idv=0.,got=0.; vec2 jp=p+.006*(vec2(vn(p*26.),vn(p*26.+7.))-.5); float jr=length(jp), ja=atan(jp.y,jp.x);
  for(float j=6.;j>=0.;j--){ if(got>.5) break; float n=15.+3.*j, T=.285+.106*j+.0022*j*j, x=(ja+PI*.5)/TAU*n+.5*mod(j,2.)+.5, id=floor(x), f=abs(fract(x)-.5)*2., u=(jr-T)/.150;
    if(u<0.) continue; float w=mix(pow(u,1.30),sin(min(u,1.)*PI*.5),.25); if(f<w||u>1.){ got=1.; float hw=PI/n*jr; seam=u>1.?min(1.,.02+(jr-T-.150)*.4):(w-f)*hw*.72; tip=exp(-max(jr-T,0.)/.075); ridge=f*hw; idv=h21(vec2(mod(id,n),j)); } }
  float low=smoothstep(.15,-.95,p.y), flame=fbm(vec2(p.x*7.,p.y*7.-uT*.5));
  vec3 cold=mix(vec3(.30,.155,.165),vec3(.95,.33,.145),low)*(.05+1.35*tip*tip*(.8+.4*idv)+.30*tip), hot=mix(vec3(1.05,.40,.20),vec3(1.75,.62,.20),low);
  c=mix(vec3(.010,.005,.012),cold,got); c+=hot*smoothstep(.0045,.0,ridge)*tip*.34*got; c+=hot*smoothstep(.0062,.0008,seam)*(.20+.95*tip)*(.45+.75*vn(p*11.))*got; c=mix(c,mix(vec3(1.45,.55,.20),hot,.3),pow(low,1.6)*smoothstep(.62,.95,r)*.85*(.45+.55*tip));
  /* inside the first row there is no armour, only dark amber fibre */
  float am=(1.-got); c=mix(c,vec3(.50,.11,.012)*(.06+1.6*pow(ring(a+.04*(vn(p*20.)-.5),150.,r*9.),2.)),am);
  /* ember fringe round the resting pupil */
  float th=ring(a,150.,r*9.), fr=exp(-max(d,0.)/.055)*(1.-sl); c+=vec3(1.5,.45,.06)*fr*(.15+1.1*th*th)*.75*(1.+burn);
  /* fire: seams first, then a mane of filaments off the slit */
  vec2 wp=p*6.5+vec2(0,-uT*.25)+1.3*vec2(fbm(p*5.+uT*.12),fbm(p*5.+9.-uT*.1)); float web=1.-smoothstep(.0,.085,abs(fbm(wp)-.5)), web2=1.-smoothstep(.0,.05,abs(fbm(wp*1.7+5.)-.5));
  float reach=smoothstep(front,front-.35,r+.12*(flame-.5)), lick=.55+.9*fbm(vec2(a*6.,r*9.-uT*1.6));
  vec3 fire=vec3(1.9,.62,.42)*smoothstep(.0058,.0006,seam)*(.35+.9*tip)*got+mix(vec3(1.5,.13,.012),vec3(2.1,.58,.07),vn(p*19.-uT*.3))*smoothstep(.030*vn(p*12.+uT*.25)+.003,.0,seam+.014*(vn(p*34.)-.5))*smoothstep(.25,.60,vn(p*6.5+vec2(3.,-uT*.2)))*1.35*got*(.65+.7*uI)+vec3(1.2,.16,.015)*exp(-seam/.013)*.38*got*lick; 
  /* the burning collar: blood-red fibre with a yellow crackle running through it, wide at the sides, thin at the slit's ends */
  vec2 dv=vec2(p.x,p.y*mix(1.,.34,sl)); float aa=atan(dv.y,dv.x), col=smoothstep(.56,.36,length(p*vec2(1.,.86))+.07*(vn(p*8.)-.5)), fa=aa+.03*(vn(p*14.-uT*.3)-.5);
  float fil=ring(fa,190.,max(d,0.)*5.-uT*.7)*.65+ring(fa,110.,max(d,0.)*4.-uT*.5)*.35, near=exp(-max(d,0.)/.048);
  vec3 body=mix(vec3(.30,.012,.004),vec3(2.1,.30,.025),smoothstep(.28,.78,fil)); body=mix(body,vec3(2.3,.66,.06)*(.12+1.5*smoothstep(.25,.8,fil)),smoothstep(.0,.9,near*1.5)); c=mix(c,body,col*burn*reach*(1.-.25*am)*step(0.,d)*smoothstep(1.25,.75,abs(p.y)/.6));
  float ve=crk(p*6.4+.55*vec2(vn(p*13.+uT*.15),vn(p*13.+5.))), vein=smoothstep(.10*vn(p*16.)+.015,.0,ve); fire+=vec3(2.,.80,.10)*vein*smoothstep(.30,.55,vn(p*8.+4.))*smoothstep(.62,.46,length(p*vec2(1.,.9)))*(.35+1.1*flame);
  fire+=mix(vec3(1.5,.18,.02),vec3(2.5,1.15,.22),near)*near*(.1+1.6*fil*fil)*.8; fire+=vec3(1.3,.16,.02)*exp(-max(d,0.)/.13)*.35*smoothstep(.2,.8,flame);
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
