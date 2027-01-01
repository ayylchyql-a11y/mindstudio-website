/* Procedural eyes: shared runtime + GLSL toolbox.
   Every eye is one fragment shader. p is the eyeball in unit-disc space (y up, |p| = 1 at the rim).
   The runtime drives four phases in a loop: rest A, A→B, rest B, B→A. */
(() => {
const GLSL = `#version 300 es
precision highp float;
out vec4 O;
uniform vec2 uOrg, uLook; uniform float uR, uT, uGo, uBack, uB, uI, uSec, uShell; // centre px, gaze, radius px, seconds, A→B 0..1, B→A 0..1, state, intensity, clock
#define PI 3.14159265
#define TAU 6.2831853
#define sat(x) clamp(x,0.,1.)
float px;                                               // one screen pixel in p units
float h11(float n){ return fract(sin(n*127.1)*43758.5453); }
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec2 h22(vec2 p){ float n=h21(p); return vec2(n,h21(p+n+17.3)); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5; } return s; }
/* noise around a circle without a seam: n cells per turn, v along the radius */
float ring(float a,float n,float v){ float x=(a/TAU+.5)*n,i=floor(x),f=fract(x); f=f*f*(3.-2.*f); float j=floor(v),g=fract(v); g=g*g*(3.-2.*g);
  float i1=mod(i+1.,n); i=mod(i,n);
  return mix(mix(h21(vec2(i,j)+n),h21(vec2(i1,j)+n),f),mix(h21(vec2(i,j+1.)+n),h21(vec2(i1,j+1.)+n),f),g); }
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
float fill(float d){ return sat(.5-d/px); }             // antialiased inside of a signed distance
float line(float d,float w){ return sat(.5-(abs(d)-w)/px); }
float glow(float d,float w){ return exp(-max(d,0.)/w); }
float seg(vec2 p,vec2 a,vec2 b){ vec2 q=p-a,e=b-a; return length(q-e*sat(dot(q,e)/dot(e,e))); }
/* a tapered window reflection between a and b, bowed outward */
float leaf(vec2 p,vec2 a,vec2 b,float w,float bow){ vec2 e=b-a; float L=length(e); e/=L; vec2 q=p-a; float t0=dot(q,e)/L,t=sat(t0),y=dot(q,vec2(-e.y,e.x))-bow*4.*t*(1.-t);
  return length(vec2((t0-t)*L,y))-w*pow(4.*t*(1.-t),.7); }
vec3 iris(vec2 p); vec4 gloss(vec2 p);                  // each eye supplies these two
uniform vec3 uRimA,uRimB;
void main(){
  vec2 p=(gl_FragCoord.xy-uOrg)/uR; px=1./uR; float r=length(p);
  if(r>1.02){ O=vec4(0); return; }
  /* looking around: slide the iris under the glass, more in the middle than at the rim */
  vec2 q=p-uLook*(1.-r*r)*.9;
  vec3 c=iris(q);
  /* the glass: dark crown, black rim, one thin lit line low on the edge */
  float a=atan(p.y,p.x);
  c*=mix(1.,smoothstep(1.02,.34,p.y+.10*(1.-abs(p.x))),.95);
  float deep_=smoothstep(.50,-.55,p.y), gl=uShell;                     // gl 1: thick navy rim, 0: clear glass to the edge
  vec3 navy=vec3(.005,.002,.030)+uRimA*vec3(.012,.008,.060);
  c=mix(c,navy,smoothstep(mix(.70,.875,deep_),mix(.97,.938,deep_),r)*gl); c+=navy*.55*smoothstep(-.1,.9,p.y)*gl;
  vec3 rim=mix(uRimA,uRimB,uB);
  c+=rim*(smoothstep(.0062,.0008,abs(r-.955))+.22*exp(-abs(r-.955)/.012))*smoothstep(.25,-.45,p.y)*.95*gl;
  c*=1.-smoothstep(.985,1.,r)*.5;
  vec4 g=gloss(p); c=mix(c,g.rgb,g.a);
  c=pow(sat(1.-exp(-c*1.25))*1.02,vec3(.94));
  c+=(h21(gl_FragCoord.xy)-.5)/255.;
  float al=sat((1.-r)/px+.5); O=vec4(sat3(c)*al,al);
}`.replace('vec3 iris(vec2 p); vec4', 'vec3 sat3(vec3 c){ return clamp(c,0.,1.); }\nvec3 iris(vec2 p); vec4');
const VERT = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}';
const REG = {};
const LANG = new URLSearchParams(location.search).get('lang') || 'en';
const zh = LANG.startsWith('zh');
const T = zh ? { play: '播放', pause: '暂停', time: '动画进度', mood: '情绪强度', gaze: '跟随指针', sec: '秒数', auto: '真实时间' }
             : { play: 'Play', pause: 'Pause', time: 'Progress', mood: 'Intensity', gaze: 'Follow pointer', sec: 'Seconds', auto: 'Live clock' };
const clamp = (x) => Math.min(1, Math.max(0, x));

class Stage {                                            // one WebGL canvas, any number of eyes
  constructor(canvas) {
    this.cv = canvas; this.cells = []; this.look = [0, 0]; this.to = [0, 0];
    const gl = this.gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: /[?&]shot/.test(location.search) });
    if (!gl) { canvas.insertAdjacentHTML('afterend', '<p class="nogl">WebGL 2 is not available.</p>'); return; }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  }
  add(id, el) {
    const gl = this.gl, def = REG[id]; if (!gl) return null;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram(), f = sh(gl.FRAGMENT_SHADER, GLSL + '\n' + def.frag);
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, f); gl.bindAttribLocation(pr, 0, 'a'); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(id + ': ' + gl.getShaderInfoLog(f));
    const u = {}; for (const n of ['uOrg', 'uLook', 'uR', 'uT', 'uGo', 'uBack', 'uB', 'uI', 'uSec', 'uShell', 'uRimA', 'uRimB']) u[n] = gl.getUniformLocation(pr, n);
    const c = { def, el, pr, u, t: 0, I: def.mood ?? .5, sec: null, total: def.beats.reduce((a, b) => a + b, 0), playing: true };
    this.cells.push(c); return c;
  }
  draw(now) {
    const gl = this.gl; if (!gl) return;
    const box = this.cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    const W = Math.round(box.width * d), H = Math.round(box.height * d);
    if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; }
    gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    for (const c of this.cells) {
      const b = c.el.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) continue;
      const R = Math.min(b.width, b.height) / 2 * d, x = (b.left - box.left + b.width / 2) * d, y = H - (b.top - box.top + b.height / 2) * d;
      const s = phase(c); gl.useProgram(c.pr); gl.viewport(0, 0, W, H); gl.scissor(Math.floor(x - R), Math.floor(y - R), Math.ceil(R * 2) + 1, Math.ceil(R * 2) + 1);
      gl.uniform2f(c.u.uOrg, x, y); gl.uniform2f(c.u.uLook, ...this.look); gl.uniform1f(c.u.uR, R - 1); gl.uniform1f(c.u.uT, now);
      gl.uniform1f(c.u.uGo, s.go); gl.uniform1f(c.u.uBack, s.back); gl.uniform1f(c.u.uB, s.b); gl.uniform1f(c.u.uI, c.I); gl.uniform1f(c.u.uShell, c.def.shell ?? 1);
      const t = new Date(); gl.uniform1f(c.u.uSec, c.sec ?? t.getHours() % 12 * 3600 + t.getMinutes() * 60 + t.getSeconds() + t.getMilliseconds() / 1000);
      gl.uniform3f(c.u.uRimA, ...c.def.rim[0]); gl.uniform3f(c.u.uRimB, ...c.def.rim[1]); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }
}
function phase(c) {                                      // where in the loop are we?
  const [a, go, b, back] = c.def.beats; let t = c.t % c.total;
  const sm = (x) => x * x * (3 - 2 * x);
  if (t < a) return { go: 0, back: 0, b: 0 };
  if ((t -= a) < go) return { go: t / go, back: 0, b: sm(t / go) };
  if ((t -= go) < b) return { go: 1, back: 0, b: 1 };
  t -= b; return { go: 1, back: clamp(t / back), b: 1 - sm(clamp(t / back)) };
}
/* click: run straight to the other state */
function flip(c) { const [a, go, b] = c.def.beats, t = c.t % c.total; c.t = t < a ? a : t < a + go + b ? a + go + b : a; c.playing = true; }

function run(stage, onTick) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches; if (still) stage.cells.forEach((c) => (c.playing = false));
  let last = 0, on = true; new IntersectionObserver((e) => { on = e[0].isIntersecting; last = 0; }).observe(stage.cv);
  const q = new URLSearchParams(location.search), fixed = q.get('at');
  if (fixed != null) stage.cells.forEach((c) => { c.t = +fixed; c.playing = false; if (q.get('sec')) c.sec = +q.get('sec'); });
  const f = (ms) => { requestAnimationFrame(f); if (!on || document.hidden) { last = 0; return; }
    const dt = last ? Math.min(.05, (ms - last) / 1000) : 0; last = ms;
    for (const c of stage.cells) if (c.playing) c.t = (c.t + dt) % c.total;
    for (const i of [0, 1]) stage.look[i] += (stage.to[i] - stage.look[i]) * (1 - Math.exp(-dt * 9));
    stage.draw(fixed != null ? +(q.get('t') || 8) : ms / 1000); onTick && onTick(); };
  requestAnimationFrame(f);
}
function gaze(stage, on) { stage.gaze = on; if (!on) stage.to = [0, 0]; }
addEventListener('pointermove', (e) => { const s = window.__stage; if (!s?.gaze) return; const b = s.cv.getBoundingClientRect();
  const x = (e.clientX - b.left - b.width / 2) / b.width * 2, y = -(e.clientY - b.top - b.height / 2) / b.height * 2, l = Math.max(1, Math.hypot(x, y)); s.to = [x / l * .2, y / l * .2]; });

const fixedAt = /[?&]at=/.test(location.search);
function solo(id) {                                      // one eye with its controls
  const d = REG[id]; document.documentElement.lang = LANG; document.title = zh ? d.zh : d.en;
  document.body.innerHTML = `<main class="solo"><canvas></canvas><button class="eye" aria-label="${zh ? d.zh : d.en}"></button>
  <div class="bar"><button class="pp"></button>${d.clock ? `<label>${T.sec}<input class="sec" type="range" min="0" max="59.9" step=".1"></label><button class="live" aria-pressed="true">${T.auto}</button>`
    : `<label>${T.time}<input class="time" type="range" min="0" max="100" step=".1" value="0"></label>`}<label>${T.mood}<input class="mood" type="range" min="0" max="100" value="50"></label><button class="gz" aria-pressed="false">${T.gaze}</button></div></main>`;
  const $ = (s) => document.querySelector(s), st = window.__stage = new Stage($('canvas')), c = st.add(id, $('.eye')); if (!c) return;
  const pp = $('.pp'), time = $('.time'), sec = $('.sec'), live = $('.live');
  const sync = () => { const k = c.playing ? T.pause : T.play; if (pp.textContent !== k) pp.textContent = k; };
  $('.mood').oninput = (e) => (c.I = e.target.value / 100); c.I = .5;
  pp.onclick = () => { c.playing = !c.playing; if (c.playing && c.t >= c.total) c.t = 0; if (d.clock) c.sec = c.playing ? null : c.sec ?? now(); };
  const now = () => { const t = new Date(); return t.getHours() % 12 * 3600 + t.getMinutes() * 60 + t.getSeconds(); };
  if (d.clock) { sec.oninput = () => { c.sec = Math.floor(now() / 60) * 60 + +sec.value; c.playing = false; live.ariaPressed = 'false'; }; live.onclick = () => { c.sec = null; c.playing = true; }; }
  else { time.oninput = () => { c.playing = false; c.t = time.value / 100 * c.total * .99999; }; $('.eye').onclick = () => flip(c); }
  $('.gz').onclick = (e) => { gaze(st, !st.gaze); e.currentTarget.ariaPressed = String(st.gaze); };
  run(st, () => { sync(); if (time && (c.playing || fixedAt)) time.value = c.t / c.total * 100; if (sec && c.sec == null) { sec.value = now() % 60; live.ariaPressed = 'true'; } });
}
function wall(ids) {
  document.documentElement.lang = LANG;
  document.body.innerHTML = `<main class="wall"><canvas></canvas><div class="grid">${ids.map((i) => `<button data-i="${i}"><i></i><span>${zh ? REG[i].zh : REG[i].en}</span></button>`).join('')}</div></main>`;
  const st = window.__stage = new Stage(document.querySelector('canvas'));
  document.querySelectorAll('.grid button').forEach((b, k) => { const c = st.add(b.dataset.i, b.firstElementChild); if (!c) return; c.t = (k * 1.7) % c.total; b.onclick = () => { if (!c.def.clock) flip(c); }; });
  gaze(st, false); run(st);
}
window.Eyes = { define: (d) => (REG[d.id] = d), solo, wall, REG };
})();
