/*! Paper Shaders 0.0.82 (https://github.com/paper-design/shaders) — Apache-2.0, see /effects/_paper/LICENSE.txt and NOTICE.txt.
 * React 19.2.4 — MIT © Meta Platforms, Inc. and affiliates.
 * Bench (tuning panel) © Mind Studio. Built by scripts/paper-shaders/build.mjs. */
var ig=Object.create;var Wn=Object.defineProperty;var ng=Object.getOwnPropertyDescriptor;var ug=Object.getOwnPropertyNames;var rg=Object.getPrototypeOf,cg=Object.prototype.hasOwnProperty;var sg=(t,e,a)=>e in t?Wn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var R=(t,e,a)=>()=>{if(a)throw a[0];try{return t&&(e=t(t=0)),e}catch(l){throw a=[l],l}};var Ue=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}};var fg=(t,e,a,l)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of ug(e))!cg.call(t,o)&&o!==a&&Wn(t,o,{get:()=>e[o],enumerable:!(l=ng(e,o))||l.enumerable});return t};var Ve=(t,e,a)=>(a=t!=null?ig(rg(t)):{},fg(e||!t||!t.__esModule?Wn(a,"default",{value:t,enumerable:!0}):a,t));var z=(t,e,a)=>sg(t,typeof e!="symbol"?e+"":e,a);var _e,mg,to,is=R(()=>{_e={fit:"contain",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},mg={fit:"none",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},to={none:0,contain:1,cover:2}});var M,X,la,ht,ns,ze,il,nt,Vt,j=R(()=>{M=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,X=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,la=`
  float hash11(float p) {
    p = fract(p * 0.3183099) + 0.1;
    p *= p + 19.19;
    return fract(p * p);
  }
`,ht=`
  float hash21(vec2 p) {
    p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }
`,ns=`
  vec2 hash22(vec2 p) {
    p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
    p += dot(p, p.yx + 19.19);
    return fract(vec2(p.x * p.y, p.x + p.y));
  }
`,ze=`
  float randomR(vec2 p) {
    vec2 uv = floor(p) / 100. + .5;
    return texture(u_noiseTexture, fract(uv)).r;
  }
`,il=`
  vec2 randomGB(vec2 p) {
    vec2 uv = floor(p) / 100. + .5;
    return texture(u_noiseTexture, fract(uv)).gb;
  }
`,nt=`
  color += 1. / 256. * (fract(sin(dot(.014 * gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453123) - .5);
`,Vt=`
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`});var Pn,$n,us=R(()=>{j();Pn={maxColorCount:10},$n=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colors[${Pn.maxColorCount}];
uniform float u_colorsCount;

uniform float u_distortion;
uniform float u_swirl;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_objectUV;
out vec4 fragColor;

${M}
${X}
${ht}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float noise(vec2 n, vec2 seedOffset) {
  return valueNoise(n + seedOffset);
}

vec2 getPosition(int i, float t) {
  float a = float(i) * .37;
  float b = .6 + fract(float(i) / 3.) * .9;
  float c = .8 + fract(float(i + 1) / 4.);

  float x = sin(t * b + a);
  float y = cos(t * c + a * 1.5);

  return .5 + .5 * vec2(x, y);
}

void main() {
  vec2 uv = v_objectUV;
  uv += .5;
  vec2 grainUV = uv * 1000.;

  float mixerGrain = 0.;
  if (u_grainMixer > 0.) {
    mixerGrain = .4 * u_grainMixer * (noise(grainUV, vec2(0.)) - .5);
  }

  const float firstFrameOffset = 41.5;
  float t = .5 * (u_time + firstFrameOffset);

  float radius = smoothstep(0., 1., length(uv - .5));
  float center = 1. - radius;
  for (float i = 1.; i <= 2.; i++) {
    uv.x += u_distortion * center / i * sin(t + i * .4 * smoothstep(.0, 1., uv.y)) * cos(.2 * t + i * 2.4 * smoothstep(.0, 1., uv.y));
    uv.y += u_distortion * center / i * cos(t + i * 2. * smoothstep(.0, 1., uv.x));
  }

  vec2 uvRotated = uv;
  uvRotated -= vec2(.5);
  float angle = 3. * u_swirl * radius;
  uvRotated = rotate(uvRotated, -angle);
  uvRotated += vec2(.5);

  vec3 color = vec3(0.);
  float opacity = 0.;
  float totalWeight = 0.;

  for (int i = 0; i < ${Pn.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;

    vec2 pos = getPosition(i, t) + mixerGrain;
    vec3 colorFraction = u_colors[i].rgb * u_colors[i].a;
    float opacityFraction = u_colors[i].a;

    float dist = length(uvRotated - pos);

    dist = pow(dist, 3.5);
    float weight = 1. / (dist + 1e-3);
    color += colorFraction * weight;
    opacity += opacityFraction * weight;
    totalWeight += weight;
  }

  color /= max(1e-4, totalWeight);
  opacity /= max(1e-4, totalWeight);

  if (u_grainOverlay > 0.) {
    float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grainOverlay = pow(grainOverlay, 1.3);

    float grainOverlayV = grainOverlay * 2. - 1.;
    vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
    float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
    grainOverlayStrength = pow(grainOverlayStrength, .8);
    color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

    opacity += .5 * grainOverlayStrength;
  }
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`});var ri,dg,rs=R(()=>{j();ri={maxColorCount:10,maxNoiseIterations:8},dg=`#version 300 es
precision mediump float;

uniform float u_time;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${ri.maxColorCount}];
uniform float u_colorsCount;

uniform float u_thickness;
uniform float u_radius;
uniform float u_innerShape;
uniform float u_noiseScale;
uniform float u_noiseIterations;

in vec2 v_objectUV;

out vec4 fragColor;

${M}
${ze}
float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomR(i);
  float b = randomR(i + vec2(1.0, 0.0));
  float c = randomR(i + vec2(0.0, 1.0));
  float d = randomR(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}
vec2 fbm(vec2 n0, vec2 n1) {
  vec2 total = vec2(0.0);
  float amplitude = .4;
  for (int i = 0; i < ${ri.maxNoiseIterations}; i++) {
    if (i >= int(u_noiseIterations)) break;
    total.x += valueNoise(n0) * amplitude;
    total.y += valueNoise(n1) * amplitude;
    n0 *= 1.99;
    n1 *= 1.99;
    amplitude *= 0.65;
  }
  return total;
}

float getNoise(vec2 uv, vec2 pUv, float t) {
  vec2 pUvLeft = pUv + .03 * t;
  float period = max(abs(u_noiseScale * TWO_PI), 1e-6);
  vec2 pUvRight = vec2(fract(pUv.x / period) * period, pUv.y) + .03 * t;
  vec2 noise = fbm(pUvLeft, pUvRight);
  return mix(noise.y, noise.x, smoothstep(-.25, .25, uv.x));
}

float getRingShape(vec2 uv) {
  float radius = u_radius;
  float thickness = u_thickness;

  float distance = length(uv);
  float ringValue = 1. - smoothstep(radius, radius + thickness, distance);
  ringValue *= smoothstep(radius - pow(u_innerShape, 3.) * thickness, radius, distance);

  return ringValue;
}

void main() {
  vec2 shape_uv = v_objectUV;

  float t = u_time;

  float cycleDuration = 3.;
  float period2 = 2.0 * cycleDuration;
  float localTime1 = fract((0.1 * t + cycleDuration) / period2) * period2;
  float localTime2 = fract((0.1 * t) / period2) * period2;
  float timeBlend = .5 + .5 * sin(.1 * t * PI / cycleDuration - .5 * PI);

  float atg = atan(shape_uv.y, shape_uv.x) + .001;
  float l = length(shape_uv);
  float radialOffset = .5 * l - inversesqrt(max(1e-4, l));
  vec2 polar_uv1 = vec2(atg, localTime1 - radialOffset) * u_noiseScale;
  vec2 polar_uv2 = vec2(atg, localTime2 - radialOffset) * u_noiseScale;
  
  float noise1 = getNoise(shape_uv, polar_uv1, t);
  float noise2 = getNoise(shape_uv, polar_uv2, t);

  float noise = mix(noise1, noise2, timeBlend);

  shape_uv *= (.8 + 1.2 * noise);

  float ringShape = getRingShape(shape_uv);

  float mixer = ringShape * ringShape * (u_colorsCount - 1.);
  int idxLast = int(u_colorsCount) - 1;
  vec4 gradient = u_colors[idxLast];
  gradient.rgb *= gradient.a;
  for (int i = ${ri.maxColorCount} - 2; i >= 0; i--) {
    float localT = clamp(mixer - float(idxLast - i - 1), 0., 1.);
    vec4 c = u_colors[i];
    c.rgb *= c.a;
    gradient = mix(gradient, c, localT);
  }

  vec3 color = gradient.rgb * ringShape;
  float opacity = gradient.a * ringShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${nt}

  fragColor = vec4(color, opacity);
}
`});var tu,pg,cs=R(()=>{j();tu={maxColorCount:10},pg=`#version 300 es
precision mediump float;

uniform float u_time;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${tu.maxColorCount}];
uniform float u_colorsCount;
uniform float u_stepsPerColor;
uniform float u_size;
uniform float u_sizeRange;
uniform float u_spreading;

in vec2 v_patternUV;

out vec4 fragColor;

${M}
${X}
${ze}
${il}


vec3 voronoiShape(vec2 uv, float time) {
  vec2 i_uv = floor(uv);
  vec2 f_uv = fract(uv);

  float spreading = .25 * clamp(u_spreading, 0., 1.);

  float minDist = 1.;
  vec2 randomizer = vec2(0.);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 tileOffset = vec2(float(x), float(y));
      vec2 rand = randomGB(i_uv + tileOffset);
      vec2 cellCenter = vec2(.5 + 1e-4);
      cellCenter += spreading * cos(time + TWO_PI * rand);
      cellCenter -= .5;
      cellCenter = rotate(cellCenter, randomR(vec2(rand.x, rand.y)) + .1 * time);
      cellCenter += .5;
      float dist = length(tileOffset + cellCenter - f_uv);
      if (dist < minDist) {
        minDist = dist;
        randomizer = rand;
      }
    }
  }

  return vec3(minDist, randomizer);
}

void main() {

  vec2 shape_uv = v_patternUV;
  shape_uv *= 1.5;

  const float firstFrameOffset = -10.;
  float t = u_time + firstFrameOffset;

  vec3 voronoi = voronoiShape(shape_uv, t) + 1e-4;

  float radius = .25 * clamp(u_size, 0., 1.) - .5 * clamp(u_sizeRange, 0., 1.) * voronoi[2];
  float dist = voronoi[0];
  float edgeWidth = fwidth(dist);
  float dots = 1. - smoothstep(radius - edgeWidth, radius + edgeWidth, dist);

  float shape = voronoi[1];

  float mixer = shape * (u_colorsCount - 1.);
  mixer = (shape - .5 / u_colorsCount) * u_colorsCount;
  float steps = max(1., u_stepsPerColor);

  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  for (int i = 1; i < ${tu.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;
    float localT = clamp(mixer - float(i - 1), 0.0, 1.0);
    localT = round(localT * steps) / steps;
    vec4 c = u_colors[i];
    c.rgb *= c.a;
    gradient = mix(gradient, c, localT);
  }

  if ((mixer < 0.) || (mixer > (u_colorsCount - 1.))) {
    float localT = mixer + 1.;
    if (mixer > (u_colorsCount - 1.)) {
      localT = mixer - (u_colorsCount - 1.);
    }
    localT = round(localT * steps) / steps;
    vec4 cFst = u_colors[0];
    cFst.rgb *= cFst.a;
    vec4 cLast = u_colors[int(u_colorsCount - 1.)];
    cLast.rgb *= cLast.a;
    gradient = mix(cLast, cFst, localT);
  }

  vec3 color = gradient.rgb * dots;
  float opacity = gradient.a * dots;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  fragColor = vec4(color, opacity);
}
`});var eu,vg,ss=R(()=>{j();eu={maxColorCount:10},vg=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colors[${eu.maxColorCount}];
uniform float u_colorsCount;
uniform float u_stepsPerColor;
uniform float u_softness;

in vec2 v_patternUV;

out vec4 fragColor;

${Vt}

float getNoise(vec2 uv, float t) {
  float noise = .5 * snoise(uv - vec2(0., .3 * t));
  noise += .5 * snoise(2. * uv + vec2(0., .32 * t));

  return noise;
}

float steppedSmooth(float m, float steps, float softness) {
  float stepT = floor(m * steps) / steps;
  float f = m * steps - floor(m * steps);
  float fw = steps * fwidth(m);
  float smoothed = smoothstep(.5 - softness, min(1., .5 + softness + fw), f);
  return stepT + smoothed / steps;
}

void main() {
  vec2 shape_uv = v_patternUV;
  shape_uv *= .1;

  float t = .2 * u_time;

  float shape = .5 + .5 * getNoise(shape_uv, t);

  float mixer = (shape - .5 / u_colorsCount) * u_colorsCount;

  float steps = max(1., u_stepsPerColor);

  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  for (int i = 1; i < ${eu.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;

    float localM = clamp(mixer - float(i - 1), 0., 1.);
    localM = steppedSmooth(localM, steps, .5 * u_softness);

    vec4 c = u_colors[i];
    c.rgb *= c.a;
    gradient = mix(gradient, c, localM);
  }

  if ((mixer < 0.) || (mixer > (u_colorsCount - 1.))) {
    float localM = mixer + 1.;
    if (mixer > (u_colorsCount - 1.)) {
      localM = mixer - (u_colorsCount - 1.);
    }
    localM = steppedSmooth(localM, steps, .5 * u_softness);
    vec4 cFst = u_colors[0];
    cFst.rgb *= cFst.a;
    vec4 cLast = u_colors[int(u_colorsCount - 1.)];
    cLast.rgb *= cLast.a;
    gradient = mix(cLast, cFst, localM);
  }

  vec3 color = gradient.rgb;
  float opacity = gradient.a;

  ${nt}

  fragColor = vec4(color, opacity);
}
`});var ci,gg,fs=R(()=>{j();ci={maxColorCount:8,maxBallsCount:20},gg=`#version 300 es
precision mediump float;

uniform float u_time;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${ci.maxColorCount}];
uniform float u_colorsCount;
uniform float u_size;
uniform float u_count;

in vec2 v_objectUV;

out vec4 fragColor;

${M}
${ze}
float noise(float x) {
  float i = floor(x);
  float f = fract(x);
  float u = f * f * (3.0 - 2.0 * f);
  vec2 p0 = vec2(i, 0.0);
  vec2 p1 = vec2(i + 1.0, 0.0);
  return mix(randomR(p0), randomR(p1), u);
}

float getBallShape(vec2 uv, vec2 c, float p) {
  float s = .5 * length(uv - c);
  s = 1. - clamp(s, 0., 1.);
  s = pow(s, p);
  return s;
}

void main() {
  vec2 shape_uv = v_objectUV;

  shape_uv += .5;

  const float firstFrameOffset = 2503.4;
  float t = .2 * (u_time + firstFrameOffset);

  vec3 totalColor = vec3(0.);
  float totalShape = 0.;
  float totalOpacity = 0.;

  for (int i = 0; i < ${ci.maxBallsCount}; i++) {
    if (i >= int(ceil(u_count))) break;

    float idxFract = float(i) / float(${ci.maxBallsCount});
    float angle = TWO_PI * idxFract;

    float speed = 1. - .2 * idxFract;
    float noiseX = noise(angle * 10. + float(i) + t * speed);
    float noiseY = noise(angle * 20. + float(i) - t * speed);

    vec2 pos = vec2(.5) + 1e-4 + .9 * (vec2(noiseX, noiseY) - .5);

    int safeIndex = i % int(u_colorsCount + 0.5);
    vec4 ballColor = u_colors[safeIndex];
    ballColor.rgb *= ballColor.a;

    float sizeFrac = 1.;
    if (float(i) > floor(u_count - 1.)) {
      sizeFrac *= fract(u_count);
    }

    float shape = getBallShape(shape_uv, pos, 45. - 30. * u_size * sizeFrac);
    shape *= pow(u_size, .2);
    shape = smoothstep(0., 1., shape);

    totalColor += ballColor.rgb * shape;
    totalShape += shape;
    totalOpacity += ballColor.a * shape;
  }

  totalColor /= max(totalShape, 1e-4);
  totalOpacity /= max(totalShape, 1e-4);

  float edge_width = fwidth(totalShape);
  float finalShape = smoothstep(.4, .4 + edge_width, totalShape);

  vec3 color = totalColor * finalShape;
  float opacity = totalOpacity * finalShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${nt}

  fragColor = vec4(color, opacity);
}
`});var au,hg,ms=R(()=>{j();au={maxColorCount:5},hg=`#version 300 es
precision mediump float;

uniform float u_time;

uniform float u_scale;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colors[${au.maxColorCount}];
uniform float u_colorsCount;

uniform float u_stepsPerColor;
uniform vec4 u_colorGlow;
uniform vec4 u_colorGap;
uniform float u_distortion;
uniform float u_gap;
uniform float u_glow;

in vec2 v_patternUV;

out vec4 fragColor;

${M}
${il}

vec4 voronoi(vec2 x, float t) {
  vec2 ip = floor(x);
  vec2 fp = fract(x);

  vec2 mg, mr;
  float md = 8.;
  float rand = 0.;

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = randomGB(ip + g);
      float raw_hash = o.x;
      o = .5 + u_distortion * sin(t + TWO_PI * o);
      vec2 r = g + o - fp;
      float d = dot(r, r);

      if (d < md) {
        md = d;
        mr = r;
        mg = g;
        rand = raw_hash;
      }
    }
  }

  md = 8.;
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 o = randomGB(ip + g);
      o = .5 + u_distortion * sin(t + TWO_PI * o);
      vec2 r = g + o - fp;
      if (dot(mr - r, mr - r) > .00001) {
        md = min(md, dot(.5 * (mr + r), normalize(r - mr)));
      }
    }
  }

  return vec4(md, mr, rand);
}

void main() {
  vec2 shape_uv = v_patternUV;
  shape_uv *= 1.25;

  float t = u_time;

  vec4 voronoiRes = voronoi(shape_uv, t);

  float shape = clamp(voronoiRes.w, 0., 1.);
  float mixer = shape * (u_colorsCount - 1.);
  mixer = (shape - .5 / u_colorsCount) * u_colorsCount;
  float steps = max(1., u_stepsPerColor);

  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  for (int i = 1; i < ${au.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;
    float localT = clamp(mixer - float(i - 1), 0.0, 1.0);
    localT = round(localT * steps) / steps;
    vec4 c = u_colors[i];
    c.rgb *= c.a;
    gradient = mix(gradient, c, localT);
  }

  if ((mixer < 0.) || (mixer > (u_colorsCount - 1.))) {
    float localT = mixer + 1.;
    if (mixer > (u_colorsCount - 1.)) {
      localT = mixer - (u_colorsCount - 1.);
    }
    localT = round(localT * steps) / steps;
    vec4 cFst = u_colors[0];
    cFst.rgb *= cFst.a;
    vec4 cLast = u_colors[int(u_colorsCount - 1.)];
    cLast.rgb *= cLast.a;
    gradient = mix(cLast, cFst, localT);
  }

  vec3 cellColor = gradient.rgb;
  float cellOpacity = gradient.a;

  float glows = length(voronoiRes.yz * u_glow);
  glows = pow(glows, 1.5);

  vec3 color = mix(cellColor, u_colorGlow.rgb * u_colorGlow.a, u_colorGlow.a * glows);
  float opacity = cellOpacity + u_colorGlow.a * glows;

  float edge = voronoiRes.x;
  float smoothEdge = .02 / (2. * u_scale) * (1. + .5 * u_gap);
  edge = smoothstep(u_gap - smoothEdge, u_gap + smoothEdge, edge);

  color = mix(u_colorGap.rgb * u_colorGap.a, color, edge);
  opacity = mix(u_colorGap.a, opacity, edge);

  fragColor = vec4(color, opacity);
}
`});var lu,xg,yg,ds=R(()=>{j();lu={maxColorCount:10},xg=`#version 300 es
precision mediump float;

uniform float u_time;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colors[${lu.maxColorCount}];
uniform float u_colorsCount;
uniform float u_proportion;
uniform float u_softness;
uniform float u_shape;
uniform float u_shapeScale;
uniform float u_distortion;
uniform float u_swirl;
uniform float u_swirlIterations;

in vec2 v_patternUV;

out vec4 fragColor;

${M}
${X}
float randomG(vec2 p) {
  vec2 uv = floor(p) / 100. + .5;
  return texture(u_noiseTexture, fract(uv)).g;
}
float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomG(i);
  float b = randomG(i + vec2(1.0, 0.0));
  float c = randomG(i + vec2(0.0, 1.0));
  float d = randomG(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}


void main() {
  vec2 uv = v_patternUV;
  uv *= .5;

  const float firstFrameOffset = 118.;
  float t = 0.0625 * (u_time + firstFrameOffset);

  float n1 = valueNoise(uv * 1. + t);
  float n2 = valueNoise(uv * 2. - t);
  float angle = n1 * TWO_PI;
  uv.x += 4. * u_distortion * n2 * cos(angle);
  uv.y += 4. * u_distortion * n2 * sin(angle);

  float swirl = u_swirl;
  for (int i = 1; i <= 20; i++) {
    if (i >= int(u_swirlIterations)) break;
    float iFloat = float(i);
    uv.x += swirl / iFloat * cos(t + iFloat * 1.5 * uv.y);
    uv.y += swirl / iFloat * cos(t + iFloat * 1. * uv.x);
  }

  float proportion = clamp(u_proportion, 0., 1.);

  float shape = 0.;
  if (u_shape < .5) {
    vec2 checksShape_uv = uv * (.5 + 3.5 * u_shapeScale);
    shape = .5 + .5 * sin(checksShape_uv.x) * cos(checksShape_uv.y);
    shape += .48 * sign(proportion - .5) * pow(abs(proportion - .5), .5);
  } else if (u_shape < 1.5) {
    vec2 stripesShape_uv = uv * (2. * u_shapeScale);
    float f = fract(stripesShape_uv.y);
    shape = smoothstep(.0, .55, f) * (1.0 - smoothstep(.45, 1., f));
    shape += .48 * sign(proportion - .5) * pow(abs(proportion - .5), .5);
  } else {
    float shapeScaling = 5. * (1. - u_shapeScale);
    float e0 = 0.45 - shapeScaling;
    float e1 = 0.55 + shapeScaling;
    shape = smoothstep(min(e0, e1), max(e0, e1), 1.0 - uv.y + 0.3 * (proportion - 0.5));
  }

  float mixer = shape * (u_colorsCount - 1.);
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  float aa = fwidth(shape);
  for (int i = 1; i < ${lu.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;
    float m = clamp(mixer - float(i - 1), 0.0, 1.0);

    float localMixerStart = floor(m);
    float softness = .5 * u_softness + fwidth(m);
    float smoothed = smoothstep(max(0., .5 - softness - aa), min(1., .5 + softness + aa), m - localMixerStart);
    float stepped = localMixerStart + smoothed;

    m = mix(stepped, m, u_softness);

    vec4 c = u_colors[i];
    c.rgb *= c.a;
    gradient = mix(gradient, c, m);
  }

  vec3 color = gradient.rgb;
  float opacity = gradient.a;

  ${nt}

  fragColor = vec4(color, opacity);
}
`,yg={checks:0,stripes:1,edge:2}});var ou,iu,ps=R(()=>{j();ou={maxColorCount:5},iu=`#version 300 es
precision mediump float;

uniform float u_time;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colorBack;
uniform vec4 u_colorBloom;
uniform vec4 u_colors[${ou.maxColorCount}];
uniform float u_colorsCount;

uniform float u_density;
uniform float u_spotty;
uniform float u_midSize;
uniform float u_midIntensity;
uniform float u_intensity;
uniform float u_bloom;

in vec2 v_objectUV;

out vec4 fragColor;

${M}
${X}
${ze}
float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomR(i);
  float b = randomR(i + vec2(1.0, 0.0));
  float c = randomR(i + vec2(0.0, 1.0));
  float d = randomR(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

${la}

float raysShape(vec2 uv, float r, float freq, float intensity, float radius) {
  float a = atan(uv.y, uv.x);
  vec2 left = vec2(a * freq, r);
  vec2 right = vec2(fract(a / TWO_PI) * TWO_PI * freq, r);
  float n_left = pow(valueNoise(left), intensity);
  float n_right = pow(valueNoise(right), intensity);
  float shape = mix(n_right, n_left, smoothstep(-.15, .15, uv.x));
  return shape;
}

void main() {
  vec2 shape_uv = v_objectUV;

  float t = .2 * u_time;

  float radius = length(shape_uv);
  float spots = 6.5 * abs(u_spotty);

  float intensity = 4. - 3. * clamp(u_intensity, 0., 1.);

  float delta = 1. - smoothstep(0., 1., radius);

  float midSize = 10. * abs(u_midSize);
  float ms_lo = 0.02 * midSize;
  float ms_hi = max(midSize, 1e-6);
  float middleShape = pow(u_midIntensity, 0.3) * (1. - smoothstep(ms_lo, ms_hi, 3.0 * radius));
  middleShape = pow(middleShape, 5.0);

  vec3 accumColor = vec3(0.0);
  float accumAlpha = 0.0;

  for (int i = 0; i < ${ou.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;

    vec2 rotatedUV = rotate(shape_uv, float(i) + 1.0);

    float r1 = radius * (1.0 + 0.4 * float(i)) - 3.0 * t;
    float r2 = 0.5 * radius * (1.0 + spots) - 2.0 * t;
    float density = 6. * u_density + step(.5, u_density) * pow(4.5 * (u_density - .5), 4.);
    float f = mix(1.0, 3.0 + 0.5 * float(i), hash11(float(i) * 15.)) * density;

    float ray = raysShape(rotatedUV, r1, 5.0 * f, intensity, radius);
    ray *= raysShape(rotatedUV, r2, 4.0 * f, intensity, radius);
    ray += (1. + 4. * ray) * middleShape;
    ray = clamp(ray, 0.0, 1.0);

    float srcAlpha = u_colors[i].a * ray;
    vec3 srcColor = u_colors[i].rgb * srcAlpha;

    vec3 alphaBlendColor = accumColor + (1.0 - accumAlpha) * srcColor;
    float alphaBlendAlpha = accumAlpha + (1.0 - accumAlpha) * srcAlpha;

    vec3 addBlendColor = accumColor + srcColor;
    float addBlendAlpha = accumAlpha + srcAlpha;

    accumColor = mix(alphaBlendColor, addBlendColor, u_bloom);
    accumAlpha = mix(alphaBlendAlpha, addBlendAlpha, u_bloom);
  }

  float overlayAlpha = u_colorBloom.a;
  vec3 overlayColor = u_colorBloom.rgb * overlayAlpha;

  vec3 colorWithOverlay = accumColor + accumAlpha * overlayColor;
  accumColor = mix(accumColor, colorWithOverlay, u_bloom);

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;

  vec3 color = accumColor + (1. - accumAlpha) * bgColor;
  float opacity = accumAlpha + (1. - accumAlpha) * u_colorBack.a;
  color = clamp(color, 0., 1.);
  opacity = clamp(opacity, 0., 1.);

  ${nt}

  fragColor = vec4(color, opacity);
}
`});var nu,_g,vs=R(()=>{j();nu={maxColorCount:10},_g=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${nu.maxColorCount}];
uniform float u_colorsCount;
uniform float u_bandCount;
uniform float u_twist;
uniform float u_center;
uniform float u_proportion;
uniform float u_softness;
uniform float u_noise;
uniform float u_noiseFrequency;

in vec2 v_objectUV;

out vec4 fragColor;

${M}
${Vt}
${X}

void main() {
  vec2 shape_uv = v_objectUV;

  float l = length(shape_uv);
  l = max(1e-4, l);

  float t = u_time;

  float angle = ceil(u_bandCount) * atan(shape_uv.y, shape_uv.x) + t;
  float angle_norm = angle / TWO_PI;

  float twist = 3. * clamp(u_twist, 0., 1.);
  float offset = pow(l, -twist) + angle_norm;

  float shape = fract(offset);
  shape = 1. - abs(2. * shape - 1.);
  if (u_noise > 0.) {
    shape += u_noise * snoise(15. * pow(u_noiseFrequency, 2.) * shape_uv);
  }

  float mid = smoothstep(.2, .2 + .8 * u_center, pow(l, twist));
  shape = mix(0., shape, mid);

  float proportion = clamp(u_proportion, 0., 1.);
  float exponent = mix(.25, 1., proportion * 2.);
  exponent = mix(exponent, 10., max(0., proportion * 2. - 1.));
  shape = pow(shape, exponent);

  float mixer = shape * u_colorsCount;
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;

  float outerShape = 0.;
  for (int i = 1; i < ${nu.maxColorCount+1}; i++) {
    if (i > int(u_colorsCount)) break;

    float m = clamp(mixer - float(i - 1), 0., 1.);
    float aa = fwidth(m);
    m = smoothstep(.5 - .5 * u_softness - aa, .5 + .5 * u_softness + aa, m);

    if (i == 1) {
      outerShape = m;
    }

    vec4 c = u_colors[i - 1];
    c.rgb *= c.a;
    gradient = mix(gradient, c, m);
  }

  float midAA = .1 * fwidth(pow(l, -twist));
  float outerMid = smoothstep(.2, .2 + midAA, pow(l, twist));
  outerShape = mix(0., outerShape, outerMid);

  vec3 color = gradient.rgb * outerShape;
  float opacity = gradient.a * outerShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1.0 - opacity);
  opacity = opacity + u_colorBack.a * (1.0 - opacity);

  ${nt}

  fragColor = vec4(color, opacity);
}
`});var uu,bg,Sg,gs=R(()=>{j();uu={maxColorCount:7},bg=`#version 300 es
precision lowp float;

uniform mediump float u_time;
uniform mediump vec2 u_resolution;
uniform mediump float u_pixelRatio;

uniform sampler2D u_noiseTexture;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${uu.maxColorCount}];
uniform float u_colorsCount;
uniform float u_softness;
uniform float u_intensity;
uniform float u_noise;
uniform float u_shape;

uniform mediump float u_worldWidth;
uniform mediump float u_worldHeight;
uniform mediump float u_fit;

uniform mediump float u_scale;
uniform mediump float u_rotation;
uniform mediump float u_offsetX;
uniform mediump float u_offsetY;

in vec2 v_objectUV;
in vec2 v_patternUV;
in vec2 v_objectBoxSize;
in vec2 v_patternBoxSize;

out vec4 fragColor;

${M}
${Vt}
${X}
${ze}

float valueNoiseR(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomR(i);
  float b = randomR(i + vec2(1.0, 0.0));
  float c = randomR(i + vec2(0.0, 1.0));
  float d = randomR(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}
vec4 fbmR(vec2 n0, vec2 n1, vec2 n2, vec2 n3) {
  float amplitude = 0.2;
  vec4 total = vec4(0.);
  for (int i = 0; i < 3; i++) {
    n0 = rotate(n0, 0.3);
    n1 = rotate(n1, 0.3);
    n2 = rotate(n2, 0.3);
    n3 = rotate(n3, 0.3);
    total.x += valueNoiseR(n0) * amplitude;
    total.y += valueNoiseR(n1) * amplitude;
    total.z += valueNoiseR(n2) * amplitude;
    total.z += valueNoiseR(n3) * amplitude;
    n0 *= 1.99;
    n1 *= 1.99;
    n2 *= 1.99;
    n3 *= 1.99;
    amplitude *= 0.6;
  }
  return total;
}

${la}

vec2 truchet(vec2 uv, float idx){
  idx = fract(((idx - .5) * 2.));
  if (idx > 0.75) {
    uv = vec2(1.0) - uv;
  } else if (idx > 0.5) {
    uv = vec2(1.0 - uv.x, uv.y);
  } else if (idx > 0.25) {
    uv = 1.0 - vec2(1.0 - uv.x, uv.y);
  }
  return uv;
}

void main() {

  const float firstFrameOffset = 7.;
  float t = .1 * (u_time + firstFrameOffset);

  vec2 shape_uv = vec2(0.);
  vec2 grain_uv = vec2(0.);

  float r = u_rotation * PI / 180.;
  float cr = cos(r);
  float sr = sin(r);
  mat2 graphicRotation = mat2(cr, sr, -sr, cr);
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

  if (u_shape > 3.5) {
    shape_uv = v_objectUV;
    grain_uv = shape_uv;

    // apply inverse transform to grain_uv so it respects the originXY
    grain_uv = transpose(graphicRotation) * grain_uv;
    grain_uv *= u_scale;
    grain_uv -= graphicOffset;
    grain_uv *= v_objectBoxSize;
    grain_uv *= .7;
  } else {
    shape_uv = .5 * v_patternUV;
    grain_uv = 100. * v_patternUV;

    // apply inverse transform to grain_uv so it respects the originXY
    grain_uv = transpose(graphicRotation) * grain_uv;
    grain_uv *= u_scale;
    if (u_fit > 0.) {
      vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
      givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
      float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
      vec2 patternBoxGivenSize = vec2(
      (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
      (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
      );
      patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;
      float patternBoxNoFitBoxWidth = patternBoxRatio * min(patternBoxGivenSize.x / patternBoxRatio, patternBoxGivenSize.y);
      grain_uv /= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
    }
    vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;
    grain_uv -= graphicOffset / patternBoxScale;
    grain_uv *= 1.6;
  }


  float shape = 0.;

  if (u_shape < 1.5) {
    // Sine wave

    float wave = cos(.5 * shape_uv.x - 4. * t) * sin(1.5 * shape_uv.x + 2. * t) * (.75 + .25 * cos(6. * t));
    shape = 1. - smoothstep(-1., 1., shape_uv.y + wave);

  } else if (u_shape < 2.5) {
    // Grid (dots)

    float stripeIdx = floor(2. * shape_uv.x / TWO_PI);
    float rand = hash11(stripeIdx * 100.);
    rand = sign(rand - .5) * pow(4. * abs(rand), .3);
    shape = sin(shape_uv.x) * cos(shape_uv.y - 5. * rand * t);
    shape = pow(abs(shape), 4.);

  } else if (u_shape < 3.5) {
    // Truchet pattern

    float n2 = valueNoiseR(shape_uv * .4 - 3.75 * t);
    shape_uv.x += 10.;
    shape_uv *= .6;

    vec2 tile = truchet(fract(shape_uv), randomR(floor(shape_uv)));

    float distance1 = length(tile);
    float distance2 = length(tile - vec2(1.));

    n2 -= .5;
    n2 *= .1;
    shape = smoothstep(.2, .55, distance1 + n2) * (1. - smoothstep(.45, .8, distance1 - n2));
    shape += smoothstep(.2, .55, distance2 + n2) * (1. - smoothstep(.45, .8, distance2 - n2));

    shape = pow(shape, 1.5);

  } else if (u_shape < 4.5) {
    // Corners

    shape_uv *= .6;
    vec2 outer = vec2(.5);

    vec2 bl = smoothstep(vec2(0.), outer, shape_uv + vec2(.1 + .1 * sin(3. * t), .2 - .1 * sin(5.25 * t)));
    vec2 tr = smoothstep(vec2(0.), outer, 1. - shape_uv);
    shape = 1. - bl.x * bl.y * tr.x * tr.y;

    shape_uv = -shape_uv;
    bl = smoothstep(vec2(0.), outer, shape_uv + vec2(.1 + .1 * sin(3. * t), .2 - .1 * cos(5.25 * t)));
    tr = smoothstep(vec2(0.), outer, 1. - shape_uv);
    shape -= bl.x * bl.y * tr.x * tr.y;

    shape = 1. - smoothstep(0., 1., shape);

  } else if (u_shape < 5.5) {
    // Ripple

    shape_uv *= 2.;
    float dist = length(.4 * shape_uv);
    float waves = sin(pow(dist, 1.2) * 5. - 3. * t) * .5 + .5;
    shape = waves;

  } else if (u_shape < 6.5) {
    // Blob

    t *= 2.;

    vec2 f1_traj = .25 * vec2(1.3 * sin(t), .2 + 1.3 * cos(.6 * t + 4.));
    vec2 f2_traj = .2 * vec2(1.2 * sin(-t), 1.3 * sin(1.6 * t));
    vec2 f3_traj = .25 * vec2(1.7 * cos(-.6 * t), cos(-1.6 * t));
    vec2 f4_traj = .3 * vec2(1.4 * cos(.8 * t), 1.2 * sin(-.6 * t - 3.));

    shape = .5 * pow(1. - clamp(0., 1., length(shape_uv + f1_traj)), 5.);
    shape += .5 * pow(1. - clamp(0., 1., length(shape_uv + f2_traj)), 5.);
    shape += .5 * pow(1. - clamp(0., 1., length(shape_uv + f3_traj)), 5.);
    shape += .5 * pow(1. - clamp(0., 1., length(shape_uv + f4_traj)), 5.);

    shape = smoothstep(.0, .9, shape);
    float edge = smoothstep(.25, .3, shape);
    shape = mix(.0, shape, edge);

  } else {
    // Sphere

    shape_uv *= 2.;
    float d = 1. - pow(length(shape_uv), 2.);
    vec3 pos = vec3(shape_uv, sqrt(max(d, 0.)));
    vec3 lightPos = normalize(vec3(cos(1.5 * t), .8, sin(1.25 * t)));
    shape = .5 + .5 * dot(lightPos, pos);
    shape *= step(0., d);
  }

  float baseNoise = snoise(grain_uv * .5);
  vec4 fbmVals = fbmR(
  .002 * grain_uv + 10.,
  .003 * grain_uv,
  .001 * grain_uv,
  rotate(.4 * grain_uv, 2.)
  );
  float grainDist = baseNoise * snoise(grain_uv * .2) - fbmVals.x - fbmVals.y;
  float rawNoise = .75 * baseNoise - fbmVals.w - fbmVals.z;
  float noise = clamp(rawNoise, 0., 1.);

  shape += u_intensity * 2. / u_colorsCount * (grainDist + .5);
  shape += u_noise * 10. / u_colorsCount * noise;

  float aa = fwidth(shape);

  shape = clamp(shape - .5 / u_colorsCount, 0., 1.);
  float totalShape = smoothstep(0., u_softness + 2. * aa, clamp(shape * u_colorsCount, 0., 1.));
  float mixer = shape * (u_colorsCount - 1.);

  int cntStop = int(u_colorsCount) - 1;
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  for (int i = 1; i < ${uu.maxColorCount}; i++) {
    if (i > cntStop) break;

    float localT = clamp(mixer - float(i - 1), 0., 1.);
    localT = smoothstep(.5 - .5 * u_softness - aa, .5 + .5 * u_softness + aa, localT);

    vec4 c = u_colors[i];
    c.rgb *= c.a;
    gradient = mix(gradient, c, localT);
  }

  vec3 color = gradient.rgb * totalShape;
  float opacity = gradient.a * totalShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1.0 - opacity);
  opacity = opacity + u_colorBack.a * (1.0 - opacity);

  fragColor = vec4(color, opacity);
}
`,Sg={wave:1,dots:2,truchet:3,corners:4,ripple:5,blob:6,sphere:7}});var si,Ag,Cg,hs=R(()=>{j();si={maxColorCount:5,maxSpots:4},Ag=`#version 300 es
precision lowp float;

uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${si.maxColorCount}];
uniform float u_colorsCount;
uniform float u_roundness;
uniform float u_thickness;
uniform float u_marginLeft;
uniform float u_marginRight;
uniform float u_marginTop;
uniform float u_marginBottom;
uniform float u_aspectRatio;
uniform float u_softness;
uniform float u_intensity;
uniform float u_bloom;
uniform float u_spotSize;
uniform float u_spots;
uniform float u_pulse;
uniform float u_smoke;
uniform float u_smokeSize;

uniform sampler2D u_noiseTexture;

in vec2 v_responsiveUV;
in vec2 v_responsiveBoxGivenSize;
in vec2 v_patternUV;

out vec4 fragColor;

${M}

float beat(float time) {
  float first = pow(abs(sin(time * TWO_PI)), 10.);
  float second = pow(abs(sin((time - .15) * TWO_PI)), 10.);

  return clamp(first + 0.6 * second, 0.0, 1.0);
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

float roundedBox(vec2 uv, vec2 halfSize, float distance, float cornerDistance, float thickness, float softness) {
  float borderDistance = abs(distance);
  float aa = 2. * fwidth(distance);
  float border = 1. - sst(min(mix(thickness, -thickness, softness), thickness + aa), max(mix(thickness, -thickness, softness), thickness + aa), borderDistance);
  float cornerFadeCircles = 0.;
  cornerFadeCircles = mix(1., cornerFadeCircles, sst(0., 1., length((uv + halfSize) / thickness)));
  cornerFadeCircles = mix(1., cornerFadeCircles, sst(0., 1., length((uv - vec2(-halfSize.x, halfSize.y)) / thickness)));
  cornerFadeCircles = mix(1., cornerFadeCircles, sst(0., 1., length((uv - vec2(halfSize.x, -halfSize.y)) / thickness)));
  cornerFadeCircles = mix(1., cornerFadeCircles, sst(0., 1., length((uv - halfSize) / thickness)));
  aa = fwidth(cornerDistance);
  float cornerFade = sst(0., mix(aa, thickness, softness), cornerDistance);
  cornerFade *= cornerFadeCircles;
  border += cornerFade;
  return border;
}

${il}

float randomG(vec2 p) {
  vec2 uv = floor(p) / 100. + .5;
  return texture(u_noiseTexture, fract(uv)).g;
}
float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomG(i);
  float b = randomG(i + vec2(1.0, 0.0));
  float c = randomG(i + vec2(0.0, 1.0));
  float d = randomG(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

void main() {
  const float firstFrameOffset = 109.;
  float t = 1.2 * (u_time + firstFrameOffset);

  vec2 borderUV = v_responsiveUV;
  float pulse = u_pulse * beat(.18 * u_time);

  float canvasRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 halfSize = vec2(.5);
  borderUV.x *= max(canvasRatio, 1.);
  borderUV.y /= min(canvasRatio, 1.);
  halfSize.x *= max(canvasRatio, 1.);
  halfSize.y /= min(canvasRatio, 1.);

  float mL = u_marginLeft;
  float mR = u_marginRight;
  float mT = u_marginTop;
  float mB = u_marginBottom;
  float mX = mL + mR;
  float mY = mT + mB;

  if (u_aspectRatio > 0.) {
    float shapeRatio = canvasRatio * (1. - mX) / max(1. - mY, 1e-6);
    float freeX = shapeRatio > 1. ? (1. - mX) * (1. - 1. / max(abs(shapeRatio), 1e-6)) : 0.;
    float freeY = shapeRatio < 1. ? (1. - mY) * (1. - shapeRatio) : 0.;
    mL += freeX * 0.5;
    mR += freeX * 0.5;
    mT += freeY * 0.5;
    mB += freeY * 0.5;
    mX = mL + mR;
    mY = mT + mB;
  }

  float thickness = .5 * u_thickness * min(halfSize.x, halfSize.y);

  halfSize.x *= (1. - mX);
  halfSize.y *= (1. - mY);

  vec2 centerShift = vec2(
  (mL - mR) * max(canvasRatio, 1.) * 0.5,
  (mB - mT) / min(canvasRatio, 1.) * 0.5
  );

  borderUV -= centerShift;
  halfSize -= mix(thickness, 0., u_softness);

  float radius = mix(0., min(halfSize.x, halfSize.y), u_roundness);
  vec2 d = abs(borderUV) - halfSize + radius;
  float outsideDistance = length(max(d, .0001)) - radius;
  float insideDistance = min(max(d.x, d.y), .0001);
  float cornerDistance = abs(min(max(d.x, d.y) - .45 * radius, .0));
  float distance = outsideDistance + insideDistance;

  float borderThickness = mix(thickness, 3. * thickness, u_softness);
  float border = roundedBox(borderUV, halfSize, distance, cornerDistance, borderThickness, u_softness);
  border = pow(border, 1. + u_softness);

  vec2 smokeUV = .3 * u_smokeSize * v_patternUV;
  float smoke = clamp(3. * valueNoise(2.7 * smokeUV + .5 * t), 0., 1.);
  smoke -= valueNoise(3.4 * smokeUV - .5 * t);
  float smokeThickness = thickness + .2;
  smokeThickness = min(.4, max(smokeThickness, .1));
  smoke *= roundedBox(borderUV, halfSize, distance, cornerDistance, smokeThickness, 1.);
  smoke = 30. * smoke * smoke;
  smoke *= mix(0., .5, pow(u_smoke, 2.));
  smoke *= mix(1., pulse, u_pulse);
  smoke = clamp(smoke, 0., 1.);
  border += smoke;

  border = clamp(border, 0., 1.);

  vec3 blendColor = vec3(0.);
  float blendAlpha = 0.;
  vec3 addColor = vec3(0.);
  float addAlpha = 0.;

  float bloom = 4. * u_bloom;
  float intensity = 1. + (1. + 4. * u_softness) * u_intensity;

  float angle = atan(borderUV.y, borderUV.x) / TWO_PI;

  for (int colorIdx = 0; colorIdx < ${si.maxColorCount}; colorIdx++) {
    if (colorIdx >= int(u_colorsCount)) break;
    float colorIdxF = float(colorIdx);

    vec3 c = u_colors[colorIdx].rgb * u_colors[colorIdx].a;
    float a = u_colors[colorIdx].a;

    for (int spotIdx = 0; spotIdx < ${si.maxSpots}; spotIdx++) {
      if (spotIdx >= int(u_spots)) break;
      float spotIdxF = float(spotIdx);

      vec2 randVal = randomGB(vec2(spotIdxF * 10. + 2., 40. + colorIdxF));

      float time = (.1 + .15 * abs(sin(spotIdxF * (2. + colorIdxF)) * cos(spotIdxF * (2. + 2.5 * colorIdxF)))) * t + randVal.x * 3.;
      time *= mix(1., -1., step(.5, randVal.y));

      float mask = .5 + .5 * mix(
      sin(t + spotIdxF * (5. - 1.5 * colorIdxF)),
      cos(t + spotIdxF * (3. + 1.3 * colorIdxF)),
      step(mod(colorIdxF, 2.), .5)
      );

      float p = clamp(2. * u_pulse - randVal.x, 0., 1.);
      mask = mix(mask, pulse, p);

      float atg1 = fract(angle + time);
      float spotSize = .05 + .6 * pow(u_spotSize, 2.) + .05 * randVal.x;
      spotSize = mix(spotSize, .1, p);
      float sector = sst(.5 - spotSize, .5, atg1) * (1. - sst(.5, .5 + spotSize, atg1));

      sector *= mask;
      sector *= border;
      sector *= intensity;
      sector = clamp(sector, 0., 1.);

      vec3 srcColor = c * sector;
      float srcAlpha = a * sector;

      blendColor += ((1. - blendAlpha) * srcColor);
      blendAlpha = blendAlpha + (1. - blendAlpha) * srcAlpha;
      addColor += srcColor;
      addAlpha += srcAlpha;
    }
  }

  vec3 accumColor = mix(blendColor, addColor, bloom);
  float accumAlpha = mix(blendAlpha, addAlpha, bloom);
  accumAlpha = clamp(accumAlpha, 0., 1.);

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  vec3 color = accumColor + (1. - accumAlpha) * bgColor;
  float opacity = accumAlpha + (1. - accumAlpha) * u_colorBack.a;

  ${nt}

  fragColor = vec4(color, opacity);
}`,Cg={auto:0,square:1}});var fi,Bg,xs=R(()=>{j();fi={maxColorCount:7},Bg=`#version 300 es
precision lowp float;

uniform float u_time;
uniform mediump float u_scale;

uniform vec4 u_colors[${fi.maxColorCount}];
uniform float u_colorsCount;
uniform vec4 u_colorBack;
uniform float u_density;
uniform float u_angle1;
uniform float u_angle2;
uniform float u_length;
uniform bool u_edges;
uniform float u_blur;
uniform float u_fadeIn;
uniform float u_fadeOut;
uniform float u_gradient;

in vec2 v_objectUV;

out vec4 fragColor;

${M}

const float zLimit = .5;

vec2 getPanel(float angle, vec2 uv, float invLength, float aa) {
  float sinA = sin(angle);
  float cosA = cos(angle);

  float denom = sinA - uv.y * cosA;
  if (abs(denom) < .01) return vec2(0.);

  float z = uv.y / denom;

  if (z <= 0. || z > zLimit) return vec2(0.);

  float zRatio = z / zLimit;
  float panelMap = 1. - zRatio;
  float x = uv.x * (cosA * z + 1.) * invLength;

  float zOffset = zRatio - .5;
  float left = -.5 + zOffset * u_angle1;
  float right = .5 - zOffset * u_angle2;
  float blurX = aa + 2. * panelMap * u_blur;

  float leftEdge1 = left - blurX;
  float leftEdge2 = left + .25 * blurX;
  float rightEdge1 = right - .25 * blurX;
  float rightEdge2 = right + blurX;

  float panel = smoothstep(leftEdge1, leftEdge2, x) * (1.0 - smoothstep(rightEdge1, rightEdge2, x));
  panel *= mix(0., panel, smoothstep(0., .01 / u_scale, panelMap));

  float midScreen = abs(sinA);
  if (u_edges == true) {
    panelMap = mix(.99, panelMap, panel * clamp(panelMap / (.15 * (1. - pow(midScreen, .1))), 0.0, 1.0));
  } else if (midScreen < .07) {
    panel *= (midScreen * 15.);
  }

  return vec2(panel, panelMap);
}

vec4 blendColor(vec4 colorA, float panelMask, float panelMap) {
  float fade = 1. - smoothstep(.97 - .97 * u_fadeIn, 1., panelMap);

  fade *= smoothstep(-.2 * (1. - u_fadeOut), u_fadeOut, panelMap);

  vec3 blendedRGB = mix(vec3(0.), colorA.rgb, fade);
  float blendedAlpha = mix(0., colorA.a, fade);

  return vec4(blendedRGB, blendedAlpha) * panelMask;
}

void main() {
  vec2 uv = v_objectUV;
  uv *= 1.25;

  float t = .02 * u_time;
  t = fract(t);
  bool reverseTime = (t < 0.5);

  vec3 color = vec3(0.);
  float opacity = 0.;

  float aa = .005 / u_scale;
  int colorsCount = int(u_colorsCount);

  vec4 premultipliedColors[${fi.maxColorCount}];
  for (int i = 0; i < ${fi.maxColorCount}; i++) {
    if (i >= colorsCount) break;
    vec4 c = u_colors[i];
    c.rgb *= c.a;
    premultipliedColors[i] = c;
  }

  float invLength = 1.5 / max(u_length, .001);

  float totalColorWeight = 0.;
  int panelsNumber = 12;

  float densityNormalizer = 1.;
  if (colorsCount == 4) {
    panelsNumber = 16;
    densityNormalizer = 1.34;
  } else if (colorsCount == 5) {
    panelsNumber = 20;
    densityNormalizer = 1.67;
  } else if (colorsCount == 7) {
    panelsNumber = 14;
    densityNormalizer = 1.17;
  }

  float fPanelsNumber = float(panelsNumber);

  float totalPanelsShape = 0.;
  float panelGrad = 1. - clamp(u_gradient, 0., 1.);

  for (int set = 0; set < 2; set++) {
    bool isForward = (set == 0 && !reverseTime) || (set == 1 && reverseTime);
    if (!isForward) continue;

    for (int i = 0; i <= 20; i++) {
      if (i >= panelsNumber) break;

      int idx = panelsNumber - 1 - i;

      float offset = float(idx) / fPanelsNumber;
      if (set == 1) {
        offset += .5;
      }

      float densityFract = densityNormalizer * fract(t + offset);
      float angleNorm = densityFract / u_density;
      if (densityFract >= .5 || angleNorm >= .3) continue;

      float smoothDensity = clamp((.5 - densityFract) / .1, 0., 1.) * clamp(densityFract / .01, 0., 1.);
      float smoothAngle = clamp((.3 - angleNorm) / .05, 0., 1.);
      if (smoothDensity * smoothAngle < .001) continue;

      if (angleNorm > .5) {
        angleNorm = 0.5;
      }
      vec2 panel = getPanel(angleNorm * TWO_PI + PI, uv, invLength, aa);
      if (panel[0] <= .001) continue;
      float panelMask = panel[0] * smoothDensity * smoothAngle;
      float panelMap = panel[1];

      int colorIdx = idx % colorsCount;
      int nextColorIdx = (idx + 1) % colorsCount;

      vec4 colorA = premultipliedColors[colorIdx];
      vec4 colorB = premultipliedColors[nextColorIdx];

      colorA = mix(colorA, colorB, max(0., smoothstep(.0, .45, panelMap) - panelGrad));
      vec4 blended = blendColor(colorA, panelMask, panelMap);
      color = blended.rgb + color * (1. - blended.a);
      opacity = blended.a + opacity * (1. - blended.a);
    }


    for (int i = 0; i <= 20; i++) {
      if (i >= panelsNumber) break;

      int idx = panelsNumber - 1 - i;

      float offset = float(idx) / fPanelsNumber;
      if (set == 0) {
        offset += .5;
      }

      float densityFract = densityNormalizer * fract(-t + offset);
      float angleNorm = -densityFract / u_density;
      if (densityFract >= .5 || angleNorm < -.3) continue;

      float smoothDensity = clamp((.5 - densityFract) / .1, 0., 1.) * clamp(densityFract / .01, 0., 1.);
      float smoothAngle = clamp((angleNorm + .3) / .05, 0., 1.);
      if (smoothDensity * smoothAngle < .001) continue;

      vec2 panel = getPanel(angleNorm * TWO_PI + PI, uv, invLength, aa);
      float panelMask = panel[0] * smoothDensity * smoothAngle;
      if (panelMask <= .001) continue;
      float panelMap = panel[1];

      int colorIdx = (colorsCount - (idx % colorsCount)) % colorsCount;
      if (colorIdx < 0) colorIdx += colorsCount;
      int nextColorIdx = (colorIdx + 1) % colorsCount;

      vec4 colorA = premultipliedColors[colorIdx];
      vec4 colorB = premultipliedColors[nextColorIdx];

      colorA = mix(colorA, colorB, max(0., smoothstep(.0, .45, panelMap) - panelGrad));
      vec4 blended = blendColor(colorA, panelMask, panelMap);
      color = blended.rgb + color * (1. - blended.a);
      opacity = blended.a + opacity * (1. - blended.a);
    }
  }

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1.0 - opacity);
  opacity = opacity + u_colorBack.a * (1.0 - opacity);

  ${nt}

  fragColor = vec4(color, opacity);
}
`});var ru,Ug,ys=R(()=>{j();ru={maxColorCount:10},Ug=`#version 300 es
precision mediump float;

uniform vec4 u_colors[${ru.maxColorCount}];
uniform float u_colorsCount;

uniform float u_positions;
uniform float u_waveX;
uniform float u_waveXShift;
uniform float u_waveY;
uniform float u_waveYShift;
uniform float u_mixing;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_objectUV;
out vec4 fragColor;

${M}
${X}
${ht}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float noise(vec2 n, vec2 seedOffset) {
  return valueNoise(n + seedOffset);
}

vec2 getPosition(int i, float t) {
  float a = float(i) * .37;
  float b = .6 + mod(float(i), 3.) * .3;
  float c = .8 + mod(float(i + 1), 4.) * 0.25;

  float x = sin(t * b + a);
  float y = cos(t * c + a * 1.5);

  return .5 + .5 * vec2(x, y);
}

void main() {
  vec2 uv = v_objectUV;
  uv += .5;
  vec2 grainUV = uv * 1000.;

  float mixerGrain = 0.;
  if (u_grainMixer > 0.) {
    mixerGrain = .4 * u_grainMixer * (noise(grainUV, vec2(0.)) - .5);
  }

  float radius = smoothstep(0., 1., length(uv - .5));
  float center = 1. - radius;
  for (float i = 1.; i <= 2.; i++) {
    uv.x += u_waveX * center / i * cos(TWO_PI * u_waveXShift + i * 2. * smoothstep(.0, 1., uv.y));
    uv.y += u_waveY * center / i * cos(TWO_PI * u_waveYShift + i * 2. * smoothstep(.0, 1., uv.x));
  }

  vec3 color = vec3(0.);
  float opacity = 0.;
  float totalWeight = 0.;
  float positionSeed = 25. + .33 * u_positions;

  for (int i = 0; i < ${ru.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;

    vec2 pos = getPosition(i, positionSeed) + mixerGrain;
    float dist = length(uv - pos);

    vec3 colorFraction = u_colors[i].rgb * u_colors[i].a;
    float opacityFraction = u_colors[i].a;

    float mixing = pow(u_mixing, .7);
    float power = mix(2., 1., mixing);
    dist = pow(dist, power);

    float w = 1. / (dist + 1e-3);
    float baseSharpness = mix(.0, 8., clamp(w, 0., 1.));
    float sharpness = mix(baseSharpness, 1., mixing);
    w = pow(w, sharpness);
    color += colorFraction * w;
    opacity += opacityFraction * w;
    totalWeight += w;
  }

  color /= max(1e-4, totalWeight);
  opacity /= max(1e-4, totalWeight);

  if (u_grainOverlay > 0.) {
    float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grainOverlay = pow(grainOverlay, 1.3);

    float grainOverlayV = grainOverlay * 2. - 1.;
    vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
    float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
    grainOverlayStrength = pow(grainOverlayStrength, .8);
    color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

    opacity += .5 * grainOverlayStrength;
  }
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`});var cu,zg,_s=R(()=>{j();cu={maxColorCount:10},zg=`#version 300 es
precision mediump float;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${cu.maxColorCount}];
uniform float u_colorsCount;

uniform float u_radius;
uniform float u_focalDistance;
uniform float u_focalAngle;
uniform float u_falloff;
uniform float u_mixing;
uniform float u_distortion;
uniform float u_distortionShift;
uniform float u_distortionFreq;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_objectUV;
out vec4 fragColor;

${M}
${X}
${ht}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float noise(vec2 n, vec2 seedOffset) {
  return valueNoise(n + seedOffset);
}

vec2 getPosition(int i, float t) {
  float a = float(i) * .37;
  float b = .6 + mod(float(i), 3.) * .3;
  float c = .8 + mod(float(i + 1), 4.) * 0.25;

  float x = sin(t * b + a);
  float y = cos(t * c + a * 1.5);

  return .5 + .5 * vec2(x, y);
}

void main() {
  vec2 uv = 2. * v_objectUV;
  vec2 grainUV = uv * 1000.;

  vec2 center = vec2(0.);
  float angleRad = -radians(u_focalAngle + 90.);
  vec2 focalPoint = vec2(cos(angleRad), sin(angleRad)) * u_focalDistance;
  float radius = u_radius;

  vec2 c_to_uv = uv - center;
  vec2 f_to_uv = uv - focalPoint;
  vec2 f_to_c = center - focalPoint;
  float r = length(c_to_uv);

  float fragAngle = atan(c_to_uv.y, c_to_uv.x);
  float angleDiff = fract((fragAngle - angleRad + PI) / TWO_PI) * TWO_PI - PI;

  float halfAngle = acos(clamp(radius / max(u_focalDistance, 1e-4), 0.0, 1.0));
  float e0 = 0.6 * PI, e1 = halfAngle;
  float lo = min(e0, e1), hi = max(e0, e1);
  float s  = smoothstep(lo, hi, abs(angleDiff));
  float isInSector = (e1 >= e0) ? (1.0 - s) : s;

  float a = dot(f_to_uv, f_to_uv);
  float b = -2.0 * dot(f_to_uv, f_to_c);
  float c = dot(f_to_c, f_to_c) - radius * radius;

  float discriminant = b * b - 4.0 * a * c;
  float t = 1.0;

  if (discriminant >= 0.0) {
    float sqrtD = sqrt(discriminant);
    float div = max(1e-4, 2.0 * a);
    float t0 = (-b - sqrtD) / div;
    float t1 = (-b + sqrtD) / div;
    t = max(t0, t1);
    if (t < 0.0) t = 0.0;
  }

  float dist = length(f_to_uv);
  float normalized = dist / max(1e-4, length(f_to_uv * t));
  float shape = clamp(normalized, 0.0, 1.0);

  float falloffMapped = mix(.2 + .8 * max(0., u_falloff + 1.), mix(1., 15., u_falloff * u_falloff), step(.0, u_falloff));

  float falloffExp = mix(falloffMapped, 1., shape);
  shape = pow(shape, falloffExp);
  shape = 1. - clamp(shape, 0., 1.);


  float outerMask = .002;
  float outer = 1.0 - smoothstep(radius - outerMask, radius + outerMask, r);
  outer = mix(outer, 1., isInSector);

  shape = mix(0., shape, outer);
  shape *= 1. - smoothstep(radius - .01, radius, r);

  float angle = atan(f_to_uv.y, f_to_uv.x);
  shape -= pow(u_distortion, 2.) * shape * pow(abs(sin(PI * clamp(length(f_to_uv) - 0.2 + u_distortionShift, 0.0, 1.0))), 4.0) * (sin(u_distortionFreq * angle) + cos(floor(0.65 * u_distortionFreq) * angle));

  float mixerGrain = 0.;
  if (u_grainMixer > 0.) {
    mixerGrain = .4 * u_grainMixer * (noise(grainUV, vec2(0.)) - .5);
  }

  float mixer = shape * u_colorsCount + mixerGrain;
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;

  float outerShape = 0.;
  for (int i = 1; i < ${cu.maxColorCount+1}; i++) {
    if (i > int(u_colorsCount)) break;
    float mLinear = clamp(mixer - float(i - 1), 0.0, 1.0);

    float aa = fwidth(mLinear);
    float width = min(u_mixing, 0.5);
    float t = clamp((mLinear - (0.5 - width - aa)) / (2. * width + 2. * aa), 0., 1.);
    float p = mix(2., 1., clamp((u_mixing - 0.5) * 2., 0., 1.));
    float m = t < 0.5
      ? 0.5 * pow(2. * t, p)
      : 1. - 0.5 * pow(2. * (1. - t), p);

    float quadBlend = clamp((u_mixing - 0.5) * 2., 0., 1.);
    m = mix(m, m * m, 0.5 * quadBlend);
    
    if (i == 1) {
      outerShape = m;
    }

    vec4 c = u_colors[i - 1];
    c.rgb *= c.a;
    gradient = mix(gradient, c, m);
  }

  vec3 color = gradient.rgb * outerShape;
  float opacity = gradient.a * outerShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1.0 - opacity);
  opacity = opacity + u_colorBack.a * (1.0 - opacity);

  if (u_grainOverlay > 0.) {
    float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grainOverlay = pow(grainOverlay, 1.3);

    float grainOverlayV = grainOverlay * 2. - 1.;
    vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
    float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
    grainOverlayStrength = pow(grainOverlayStrength, .8);
    color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

    opacity += .5 * grainOverlayStrength;
  }
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`});var mi,Eg,bs=R(()=>{j();mi={maxCrumpleCount:15},Eg=`#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform bool u_isImage;
uniform float u_imageAspectRatio;

uniform vec4 u_colorBack;
uniform vec4 u_colorPaper;
uniform vec4 u_colorShadow;

uniform float u_blending;
uniform float u_distortion;
uniform bool u_clip;
uniform float u_angle;
uniform float u_seed;

uniform float u_roughness;
uniform float u_roughnessSize;
uniform float u_roughnessRows;
uniform float u_fiber;
uniform float u_fiberSize;
uniform float u_folds;
uniform float u_foldSizeX;
uniform float u_foldSizeY;
uniform float u_foldOffsetX;
uniform float u_foldOffsetY;
uniform float u_wrinkles;
uniform float u_wrinkleSize;
uniform float u_crumples;
uniform float u_crumpleCount;
uniform float u_drops;

uniform sampler2D u_noiseTexture;

in vec2 v_imageUV;
out vec4 fragColor;

float getUvFrame(vec2 uv) {
  vec2 invAA = .5 / clamp(fwidth(uv), 1e-5, .02);
  vec2 lo = clamp(uv * invAA + .5, 0., 1.);
  vec2 hi = clamp((1. - uv) * invAA + .5, 0., 1.);
  return lo.x * hi.x * lo.y * hi.y;
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

${M}
${ht}
${ns}

float getRoughness(vec2 p, vec2 lightDir, vec2 seedShift, float basePixel) {
  vec2 u = p / vec2(2, 4);
  float w = 100. * basePixel;
  float eps = 4. * w;

  float size = mix(3.2, .8, u_roughnessSize);
  float logLac = log2(2.1);
  float level = -log2(w + 1e-8) / logLac;
  float baseLevel = floor(level) - 2.;
  float fade = fract(level);

  vec2 px = (u.x + vec2(eps, -eps)) * .1;
  float py = u.y * .1;

  vec2 sum = vec2(0.);
  float norm = 0., amp = .5;
  float freq = exp2(baseLevel * logLac);
  for (int i = 0; i < 4; i++) {
    float absIdx = baseLevel + float(i);
    vec2 qx = size * px * freq;
    float qy = size * py * freq;

    float wi = 1.;
    if (i == 0) wi = 1. - fade;
    if (i == 3) wi = fade;

    vec2 fx = fract(qx);
    float fy = fract(qy);
    vec2 shift = .5 + absIdx * .3 + seedShift;
    float uvY = floor(qy) / 50. + shift.y;
    vec2 s0a = textureLod(u_noiseTexture, fract(vec2(floor(qx.x) / 50. + shift.x, uvY)), 0.).rg;
    vec2 s1a = textureLod(u_noiseTexture, fract(vec2( ceil(qx.x) / 50. + shift.x, uvY)), 0.).rg;
    vec2 s0b = textureLod(u_noiseTexture, fract(vec2(floor(qx.y) / 50. + shift.x, uvY)), 0.).rg;
    vec2 s1b = textureLod(u_noiseTexture, fract(vec2( ceil(qx.y) / 50. + shift.x, uvY)), 0.).rg;
    vec2 ny0 = mix(vec2(s0a.r, s0b.r), vec2(s0a.g, s0b.g), fy);
    vec2 ny1 = mix(vec2(s1a.r, s1b.r), vec2(s1a.g, s1b.g), fy);
    vec2 n = mix(ny0, ny1, fx);

    sum += amp * wi * n;
    norm += amp * wi;
    amp *= .8;
    freq *= 2.1;
  }

  vec2 r = sum / norm;
  float dx = .5 + r.x - r.y;
  float grain = 3. * dx * dx - .7;

  float rowBand = fract(dot(p, lightDir) * .05 * size);
  return grain + .6 * u_roughnessRows * (rowBand - .5);
}

float getFiber(vec2 p, vec2 seedShift, float basePixel) {
  float size = mix(4., 1., u_fiberSize);
  float w = 50. * basePixel;
  float level = -log2(w + 1e-8);
  float baseLevel = floor(level) - 3.;
  float fade = fract(level);

  vec2 grad = vec2(0.);
  float scale = 1.;
  float amp = 1.;
  float freq = pow(1.7, baseLevel);
  for (int i = 0; i < 5; i++) {
    float absIdx = baseLevel + float(i);
    vec2 q = size * p * freq;

    float an = absIdx * .8;
    float rc = cos(an), rs = sin(an);
    q = vec2(rc * q.x - rs * q.y, rs * q.x + rc * q.y);

    float wi = 1.;
    if (i == 0) wi = 1. - fade;
    if (i == 4) wi = fade;

    vec2 iq = floor(q);
    vec2 fq = fract(q);
    float shift = absIdx * .3;
    vec4 uv = fract(vec4(iq, iq + 1.) / 50. + .5 + shift + seedShift.xyxy);
    float aF = textureLod(u_noiseTexture, uv.xy, 0.).b;
    float bF = textureLod(u_noiseTexture, uv.zy, 0.).b;
    float cF = textureLod(u_noiseTexture, uv.xw, 0.).b;
    float dF = textureLod(u_noiseTexture, uv.zw, 0.).b;
    vec2 u = fq * fq * (3. - 2. * fq);
    vec2 du = 8. * fq * (1. - fq);
    float dx = du.x * mix(bF - aF, dF - cF, u.y);
    float dy = du.y * mix(cF - aF, dF - bF, u.x);
    grad += wi * amp * scale * vec2(rc * dx + rs * dy, -rs * dx + rc * dy);
    scale *= 1.7;
    amp *= .5;
    freq *= 1.7;
  }

  return clamp(.333 * length(grad), 0., 1.);
}

vec2 smoothNoise(vec2 p) {
  vec2 t = p * 50. - .5;
  vec2 i = floor(t);
  vec2 f = fract(t);
  f = f * f * (3. - 2. * f);
  return textureLod(u_noiseTexture, fract((i + f + .5) / vec2(50.)), 0.).rg;
}

float getDrops(vec2 uv, vec2 seedShift) {
  vec2 iDropsUV = floor(uv);
  vec2 fDropsUV = fract(uv);
  float dropsMinDist = 1.;
  for (int y = -1; y < 2; y += 1) {
    for (int x = -1; x < 2; x += 1) {
      vec2 neighbor = vec2(float(y), float(x));
      vec2 offset = hash22(iDropsUV + neighbor + 50. * seedShift);
      vec2 pos = neighbor + offset - fDropsUV;
      dropsMinDist *= min(1., dot(pos, pos));
    }
  }
  return .5 * lst(.09, .08, sqrt(sqrt(dropsMinDist)));
}

vec2 getCellTilt(float idx, float radius) {
  vec2 rand = hash22(vec2(idx + 31., idx * u_seed + 17.));
  float an = rand.x * TWO_PI;
  return vec2(cos(an), sin(an)) * mix(.3, 1.7, rand.y * rand.y) * mix(.7, 1., radius);
}

vec2 getCrumpleDetail(vec2 uv, float freq, float shift, float basePixel, out float depth) {
  depth = 0.;
  vec2 v = uv * freq;
  float pixel = .9 * freq * basePixel;
  vec2 base = floor(v);
  float n1 = 9., n2 = 9.;
  vec2 s1 = vec2(0.), s2 = vec2(0.), q1 = vec2(0.), q2 = vec2(0.);

  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 cell = base + vec2(float(x), float(y));
      vec2 q = hash22(vec2(cell.y * 1.9 + 3.1 + shift, cell.x * 1.3 + .11 * u_seed));
      float keep = .8;
      if (q.y > keep) continue;

      vec2 r = hash22(vec2(cell.x + .37 * u_seed + shift + 11.1, cell.y - .21 * u_seed + 5.7));
      vec2 s = cell + .06 + .88 * r;

      vec2 d = v - s;
      float dsq = dot(d, d);
      if (dsq < n1) {
        n2 = n1;
        s2 = s1;
        q2 = q1;
        n1 = dsq;
        s1 = s;
        q1 = q;
      } else if (dsq < n2) {
        n2 = dsq;
        s2 = s;
        q2 = q;
      }
    }
  }

  if (n1 > 8.) return vec2(0.);

  float an1 = q1.x * TWO_PI, mag1 = q1.y / .8;
  vec2 t1 = vec2(cos(an1), sin(an1)) * mix(.3, 1.7, mag1 * mag1);
  float an2 = q2.x * TWO_PI, mag2 = q2.y / .8;
  vec2 t2 = vec2(cos(an2), sin(an2)) * mix(.3, 1.7, mag2 * mag2);

  vec2 span = s1 - s2;
  float spanLen = max(length(span), 1e-4);
  float toEdge = (n2 - n1) / (2. * spanLen);

  float pair = hash21(s1 + s2 + 1.7 * abs(s1 - s2));
  float pairSoft = .05 + .1 * step(pair, .4);
  float b = clamp(toEdge / max(1.5 * pixel, .5 * pairSoft), 0., 1.);
  b = b * b * (3. - 2. * b);
  float d1 = max(sqrt(n1), 1e-4);
  depth = .2 * d1;
  float shoulderAmt = max(0., 1. - toEdge / .42) * b;
  vec2 shoulder = vec2(0.);
  if (shoulderAmt > 0.) {
    float d2 = max(sqrt(n2), 1e-4);
    shoulder = shoulderAmt * ((v - s2) / d2 - (v - s1) / d1);
  }

  vec2 mid = .5 * (t1 + t2);
  return mid + (t1 - mid) * b + .9 * shoulder;
}

vec4 getCrumples(vec2 uv) {
  float crumpleN = max(2., floor(u_crumpleCount + .5));
  float near = 60000., nearB = 60000.;
  float idx = 0., rad = 0.;
  vec2 nearP = vec2(0.), nearPb = vec2(0.);
  vec4 seeds[${mi.maxCrumpleCount}];
  for (int i = 0; i < ${mi.maxCrumpleCount}; i++) {
    if (float(i) >= crumpleN) break;
    vec2 rand = hash22(vec2(float(i), float(i) * u_seed));
    float an = rand.x * TWO_PI;
    vec2 p = vec2(cos(an), sin(an)) * rand.y;
    seeds[i] = vec4(p, rand);

    vec2 d = uv - p;
    float dsq = dot(d, d);
    if (dsq < near) {
      nearB = near;
      nearPb = nearP;
      near = dsq;
      idx = float(i);
      rad = rand.y;
      nearP = p;
    } else if (dsq < nearB) {
      nearB = dsq;
      nearPb = p;
    }
  }
  float l = sqrt(near), lb = sqrt(nearB);
  vec2 dir = (uv - nearP) / max(l, 1e-4);
  float edge = lst(0., .5, lb - l);

  float shoulderLimit = l + .5;

  vec2 tilt = getCellTilt(idx, rad);
  float tiltSum = 1.;
  vec2 wide = vec2(0.);
  float wideSum = 0.;
  float toEdge = 9., edgeSoft = 0.;

  for (int i = 0; i < ${mi.maxCrumpleCount}; i++) {
    if (float(i) >= crumpleN) break;
    if (float(i) == idx) continue;
    vec4 seed = seeds[i];
    vec2 p = seed.xy;
    vec2 rand = seed.zw;

    vec2 d = uv - p;
    float dsq = dot(d, d);

    if (dsq < shoulderLimit * shoulderLimit) {
      float di = sqrt(dsq);
      float shoulder = lst(.5, 0., di - l);
      wide += shoulder * (d / max(di, 1e-4) - dir);
      wideSum += shoulder;
    }

    float pairSoft = .01 + .05 * step(.2, rand.x) + .3 * rand.y;
    float toBisector = (dsq - near) / (.2 * max(length(p - nearP), 1e-4));
    if (toBisector < toEdge) {
      toEdge = toBisector;
      edgeSoft = pairSoft;
    }

    float w = 1. - toBisector / pairSoft;
    if (w > 0.) {
      w *= w;
      tilt += w * getCellTilt(float(i), rand.y);
      tiltSum += w;
    }
  }

  float blend = clamp(toEdge / edgeSoft, 0., 1.);
  vec2 sharp = (1. - edge) * ((uv - nearPb) / max(lb, 1e-4) - dir);
  vec2 rounding = mix(sharp, wide / max(wideSum, 1.), min(2. * edgeSoft, 1.));
  float radial = l / max(l + toEdge, 1e-4);

  return vec4(tilt / tiltSum + rounding * blend * radial, .2 * l, edge);
}

void getFolds(vec2 coord, vec2 offset, vec2 count, vec2 noise, vec2 baseFwidth, out vec2 slope, out vec2 dark, out vec2 lift) {
  vec2 g = coord * count + .5 * offset + noise;
  vec2 dx = fract(g) - .5;
  vec2 adx = abs(dx);
  float foldRadius = .3;
  vec2 t = clamp(adx / foldRadius, 0., 1.);
  dark = t * t * (3. - 2. * t);
  lift = 1. - t;
  lift *= lift;

  vec2 crease = clamp(dx / max(count * baseFwidth, 1e-5), -1., 1.);
  slope = crease * (1. - dark);

  vec2 lineWidth = .02 * count * mix(vec2(2.5), vec2(.8), dark.yx) + .1 * noise;
  slope -= 1. - smoothstep(vec2(0.), lineWidth, adx);
}

void main() {

  vec2 patternUV = (v_imageUV - .5) * vec2(u_imageAspectRatio, 1.);
  float basePixel = max(length(dFdx(patternUV)), length(dFdy(patternUV)));
  vec2 baseFwidth = fwidth(patternUV);

  float pattern = 0.;

  float crumpleDepth = 0.;
  float wrinkleDepth = 0.;
  float foldDepth = 0.;
  float roughness = 0.;
  float fiber = 0.;
  float drops = 0.;

  float grazing = 0.7;
  float lightRad = radians(u_angle);
  vec2 lightDir = vec2(sin(lightRad), -cos(lightRad));
  float foldAngleInSector = mod(u_angle, 90.);
  float foldLightRad = radians(u_angle - foldAngleInSector + mix(12., 78., foldAngleInSector / 90.));
  vec2 foldLightDir = vec2(sin(foldLightRad), -cos(foldLightRad));
  vec2 relief = vec2(0.);
  vec2 foldSlope = vec2(0.);
  float reliefAmount = 0.;
  float foldInk = 1.;
  vec2 crumpleFlow = vec2(0.);

  vec2 warpNoise = vec2(0.);
  if (u_crumples > 0. || u_folds > 0. || u_wrinkles > 0.) {
    warpNoise = smoothNoise(patternUV * .1 + .2 + .6 * fract(.017 * u_seed)) - .5;
  }
  vec2 crumplesUV = (patternUV * .9) + .012 * warpNoise;

  if (u_crumples > 0.) {
    vec4 crumples = getCrumples(crumplesUV);

    vec2 crumpleTilt = .5 * u_crumples * crumples.xy;
    crumpleTilt -= .1 * max(dot(crumpleTilt, lightDir), 0.) * lightDir;
    relief += crumpleTilt;
    reliefAmount += .6 * u_crumples;
    crumpleFlow = crumples.w * crumpleTilt;

    crumpleDepth = clamp(5. * crumples.z, 0., 1.);
  }

  if (u_wrinkles > 0.) {
    float detailFreq = mix(10., 1., u_wrinkleSize);
    float detailAmp = .2;
    vec2 detailGrad = vec2(0.);
    float detailDepth = 0., depthSum = 0.;
    for (int i = 0; i < 3; i++) {
      float layerDepth;
      detailGrad += detailAmp * getCrumpleDetail(crumplesUV, detailFreq, 31. * float(i), basePixel, layerDepth);
      detailDepth += detailAmp * layerDepth;
      depthSum += detailAmp;
      detailAmp *= (.5 + .2 * detailGrad.x);
      detailFreq *= 2.1;
    }

    vec2 detailTilt = 1.5 * u_wrinkles * detailGrad;
    detailTilt -= .65 * max(dot(detailTilt, lightDir), 0.) * lightDir;
    relief += detailTilt;
    reliefAmount += .6 * u_wrinkles;

    wrinkleDepth = clamp(5. * detailDepth / max(depthSum, 1e-4), 0., 1.);
  }

  if (u_folds > 0.) {
    vec2 foldOffset = vec2(1. - 2. * u_foldOffsetX, 1. - 2. * u_foldOffsetY);
    vec2 foldCount = vec2(mix(3., .5, u_foldSizeX), mix(3., .5, u_foldSizeY));
    vec2 foldNoise = .005 * warpNoise * foldCount;
    vec2 uv = patternUV + .03 * crumpleFlow;

    vec2 slope, dark, lift;
    getFolds(uv, foldOffset, foldCount, foldNoise, baseFwidth, slope, dark, lift);

    foldSlope = u_folds * slope;
    reliefAmount += 1. * u_folds;
    vec2 ink = mix(vec2(.96), vec2(1.), dark);
    float flatness = dark.x * dark.y;
    foldInk *= mix(1., ink.x * ink.y * mix(.5, .3, flatness), u_folds);

    foldDepth = u_folds * (lift.y * foldLightDir.y - lift.x * foldLightDir.x);
  }

  float unlit = cos(grazing);
  float lit = unlit;

  if (reliefAmount > 0.) {
    float lightFalloff = clamp(.5 + dot(v_imageUV - .5, lightDir), 0., 1.);
    float lightPower = mix(.5, 1., lightFalloff);
    float slope = clamp(dot(relief, lightDir) + dot(foldSlope, foldLightDir), -1.2, 1.2);
    lit = max(cos(slope + grazing), 0.);

    pattern += (clamp(reliefAmount, 0., 1.) * unlit + (lit - unlit)) * foldInk * lightPower;
  }

  patternUV += .04 * crumpleFlow;

  vec2 seedShift = floor(fract(u_seed * vec2(.7548776662, .5698402909)) * 50.) / 50.;

  if (u_roughness > 0.) {
    roughness = u_roughness * getRoughness(1000. * patternUV, lightDir, seedShift, basePixel);
    pattern += roughness;
  }

  if (u_fiber > 0.) {
    fiber = u_fiber * getFiber(50. * patternUV, seedShift, basePixel);
    pattern += fiber;
  }

  if (u_drops > 0.) {
    drops = u_drops * getDrops(patternUV * 10., seedShift);
  }

  pattern = clamp(pattern, 0., 1.);

  vec3 backColor = u_colorBack.rgb * u_colorBack.a;
  float backOpacity = u_colorBack.a;
  vec3 baseColor = u_colorPaper.rgb * u_colorPaper.a;
  float baseOpacity = u_colorPaper.a;
  vec3 shadowColor = u_colorShadow.rgb * u_colorShadow.a;
  float shadowOpacity = u_colorShadow.a;

  float notClipped = u_clip ? .1 : 1.;
  vec2 imageCenteredUV = v_imageUV - .5;
  float edgeDist = 2. * max(abs(imageCenteredUV.x), abs(imageCenteredUV.y));
  float wrinkleDistortion = mix(.38, .0175, smoothstep(0., 1., edgeDist));
  float scaleDistortion = .15 * u_crumples * (crumpleDepth - .5) + wrinkleDistortion * u_wrinkles * (wrinkleDepth - .5) + .05 * foldDepth;
  vec2 linearDistortion = notClipped * .002 * lightDir * drops;
  float radialDistortion = notClipped * .02 * (roughness + fiber);
  vec2 centeredUV = imageCenteredUV * (1. - u_distortion * scaleDistortion);
  centeredUV -= u_distortion * linearDistortion;
  vec2 imageUV = .5 + centeredUV * (1. - abs(u_distortion) * radialDistortion * dot(centeredUV, centeredUV));

  vec3 color = shadowColor * pattern;
  float opacity = shadowOpacity * pattern;
  color += baseColor * (1. - opacity);
  opacity += baseOpacity * (1. - opacity);

  if (u_isImage) {
    float frame = getUvFrame(imageUV);
    vec4 image = texture(u_image, imageUV);
    frame *= image.a;

    float maxC = max(max(image.r, image.g), image.b);
    float minC = min(min(image.r, image.g), image.b);
    float sat = maxC > 0. ? (maxC - minC) / maxC : 0.;
    float midC = image.r + image.g + image.b - maxC - minC;
    float secondaryness = maxC > minC ? (midC - minC) / (maxC - minC) : 0.;
    float satDampen = sat * (1. - .5 * secondaryness);
    float darkDampen = 1. - dot(vec3(.2126, .7152, .0722), image.rgb);
    float dampen = mix(0., .7, u_blending) * max(satDampen, darkDampen);

    vec3 paper = vec3(1.) - opacity + color;
    vec3 pic = image.rgb * paper * u_blending + image.rgb * (1. - u_blending);
    pic = mix(pic, vec3(1.), .6 * pow(dampen, 2. + 3. * pattern));

    color = mix(color, pic, frame);
    opacity = frame + opacity * (1. - frame);

    if (u_clip) {
      color *= frame;
      opacity *= frame;
    }
  }

  color *= mix(vec3(1.), .5 * u_colorShadow.rgb, drops * shadowOpacity);

  color += backColor * (1. - opacity);
  opacity += backOpacity * (1. - opacity);

  fragColor = vec4(color, opacity);
}
`});var Ss,Mg,As=R(()=>{j();Ss={maxSamples:50},Mg=`#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;
uniform float u_spread;
uniform float u_bias;
uniform float u_angle;
uniform float u_perspective;
uniform float u_count;
uniform float u_dispersion;
uniform float u_dispersionShift;
uniform float u_dispersionColor;
uniform float u_focusCenter;
uniform float u_focusEdges;
uniform float u_swirl;
uniform float u_noise;
uniform float u_noiseFrequency;
uniform float u_noiseOffset;
uniform float u_lensBulge;
uniform float u_lensCircle;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_imageX;
uniform float u_imageY;

in vec2 v_imageUV;

out vec4 fragColor;

${M}
${ht}
${X}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1., 0.));
  float c = hash21(i + vec2(0., 1.));
  float d = hash21(i + vec2(1., 1.));
  vec2 u = f * f * (3. - 2. * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float getUvFrame(vec2 uv) {
  vec2 invAA = 1. / clamp(fwidth(uv), 1e-5, .02);
  vec2 lo = clamp(uv * invAA + .5, 0., 1.);
  vec2 hi = clamp((1. - uv) * invAA + .5, 0., 1.);
  return lo.x * hi.x * lo.y * hi.y;
}

vec4 sampleOverWhite(vec2 uv) {
  vec4 img = texture(u_image, uv);
  float cover = img.a * getUvFrame(uv);
  vec3 colorOverWhite = mix(vec3(1.), img.rgb, cover);
  return vec4(colorOverWhite, cover);
}

vec3 hueColor(float hue) {
  vec3 rgb = clamp(abs(mod(hue * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.);
  rgb = rgb * rgb * (3. - 2. * rgb);
  return rgb;
}
                                            
float boxInradius() {
  return .5 * min(u_imageAspectRatio, 1.);
}

float boxOutradius() {
  return .5 * length(vec2(u_imageAspectRatio, 1.));
}

float spreadReach() {
  return .7 * pow(u_spread, 1.3 + 2.7 * u_spread);
}

float innerCircleMask(float radius, float inradius) {
  return 1. - smoothstep(.5 * inradius, 1.1 * inradius, radius);
}

float dispersionCurve(float t, float biasPow) {
  float mirroredT = u_bias < 0. ? 1. - t : t;
  float curved = pow(mirroredT, biasPow);
  return u_bias < 0. ? 1. - curved : curved;
}

vec2 getSpread(vec2 fromCenter, float radius, vec2 warpedUV, float edgeAA, float inradius, float outradius, float reach, out float outStrength) {
  float angleRad = radians(u_angle);
  vec2 uniformDir = vec2(cos(angleRad), sin(angleRad));

  float invInradius = 1. / inradius;
  vec2 radialDir = fromCenter * invInradius;
  float maxLen = (outradius + reach) * invInradius;
  float radialLen = radius * invInradius;
  if (radialLen > maxLen) radialDir *= maxLen / radialLen;
  vec2 spreadDir = mix(uniformDir, radialDir, u_perspective);

  float bandProximity = smoothstep(inradius * .8, inradius, radius);
  float lensCircleMaxing = bandProximity * u_lensCircle * u_lensCircle * u_lensCircle;
  spreadDir = mix(spreadDir, radialDir, lensCircleMaxing);

  vec2 warpedAbs = abs(warpedUV - .5);
  float inner = mix(1., smoothstep(0., mix(inradius, outradius, u_focusCenter), radius), u_focusCenter);
  float boxDist = max(warpedAbs.x, warpedAbs.y) * 2.;
  float outer = mix(1., 1. - min(boxDist, 1.), u_focusEdges);
  float strength = inner * outer;

  strength *= mix(1., mix(.15, .03, max(-u_lensBulge, 0.)), lensCircleMaxing);

  vec2 outside = max(warpedAbs - .5, 0.);
  float margin = max(reach * length(spreadDir) * (1. - u_lensCircle), edgeAA);
  strength *= 1. - smoothstep(0., margin, length(outside));

  outStrength = strength;
  vec2 axis = spreadDir * (reach * strength);

  if (u_noise > 0.) {
    float turn = (valueNoise(fromCenter * u_noiseFrequency * 18. + u_noiseOffset * 30.) - .5) * 2. * u_noise;
    float cs = cos(turn), sn = sin(turn);
    axis = mat2(cs, -sn, sn, cs) * axis;
  }

  axis.x /= u_imageAspectRatio;
  return axis;
}

vec2 lensWarp(vec2 fromCenter, float radius, float inradius, out float bulgeFade) {
  bulgeFade = 1.;
  if (u_lensBulge == 0. && u_lensCircle <= 0.) return fromCenter;
  if (radius < 1e-5) return fromCenter;
  
  float r = radius;

  if (u_lensBulge != 0.) {
    float rn = radius / inradius;
    float bulge = abs(u_lensBulge) * (u_lensBulge > 0. ? 1.4 : 1.2);
    if (u_lensBulge > 0.) bulgeFade = 1. - smoothstep(1.45, 1.53, rn * bulge);
    float map = u_lensBulge > 0.
      ? tan(min(rn * bulge, 1.53)) / tan(bulge)
      : atan(rn * tan(bulge)) / bulge;
    float bulgeScale = map / rn;
    fromCenter *= bulgeScale;
    r *= bulgeScale;
  }

  if (u_lensCircle > 0.) {
    vec2 dir = fromCenter / max(r, 1e-5);
    vec2 halfBox = vec2(u_imageAspectRatio, 1.) * .5;
    float rBox = min(halfBox.x / max(abs(dir.x), 1e-4), halfBox.y / max(abs(dir.y), 1e-4));
    float band = inradius * mix(.03, .2, .5 * (u_lensBulge + 1.));
    float innerEdge = inradius - band;
    float over = smoothstep(0., 1., (r - innerEdge) / band);
    float g = r + (rBox - inradius) * pow(over, 14.);
    fromCenter = dir * mix(r, g, u_lensCircle);
  }

  return fromCenter;
}

void main() {
  vec2 uv = v_imageUV;

  float invAspect = 1. / u_imageAspectRatio;
  float inradius = boxInradius();
  float outradius = boxOutradius();
  float reach = spreadReach();

  vec2 fromCenter = uv - .5;
  fromCenter.x *= u_imageAspectRatio;
  float radius = length(fromCenter);

  float bulgeFade;
  vec2 warpedFromCenter = lensWarp(fromCenter, radius, inradius, bulgeFade);
  vec2 baseUV = vec2(warpedFromCenter.x * invAspect, warpedFromCenter.y) + .5;

  vec2 baseDerivative = fwidth(baseUV);
  float edgeAA = clamp(2. * max(baseDerivative.x, baseDerivative.y), .001, .02);

  float spreadStrength;
  vec2 spreadAxis = getSpread(fromCenter, radius, baseUV, edgeAA, inradius, outradius, reach, spreadStrength);

  vec2 grainUV = vec2(0.);
  if (u_grainMixer > 0. || u_grainOverlay > 0.) {
    vec2 dudx = dFdx(v_imageUV);
    vec2 dudy = dFdy(v_imageUV);
    grainUV = (v_imageUV - .5) * (.8 / vec2(length(dudx), length(dudy))) + .5;
  }

  if (u_grainMixer > 0.) {
    float grainSeed = valueNoise(grainUV);
    vec2 jit = fract(grainSeed * vec2(157.31, 113.57)) * 2. - 1.;
    spreadAxis += jit * .3 * u_grainMixer * length(spreadAxis);
  }

  float count = floor(u_count);
  int countInteger = int(count);

  float invCount = 1. / count;
  float invSpan = 1. / max(count - 1., 1.);
  float hueBase = u_dispersionColor + .5;
  float biasPower = 1. + 2. * abs(u_bias);
  vec2 tapBias = .5 - vec2(u_imageX, u_imageY);

  float centerAmount = clamp(1. - u_dispersionShift, 0., 1.);
  float edgesAmount = clamp(1. + u_dispersionShift, 0., 1.);
  float dispersion = u_dispersion * mix(edgesAmount, centerAmount, innerCircleMask(radius, inradius));
  float dispersionPower = pow(dispersion, .8);

  float warpedRadius = length(warpedFromCenter);
  float swirlAngle = u_swirl * .4 * PI * spreadStrength * u_spread * min(1., inradius / max(warpedRadius, 1e-4));

  vec3 colorSum = vec3(0.);
  vec3 weightSum = vec3(0.);
  float coverSum = 0.;

  for (int i = 0; i < ${Ss.maxSamples}; i++) {
    if (i >= countInteger) break;

    float layer = float(i);
    float hue = hueBase + layer * invCount;

    float spread = layer * invSpan;
    if (u_bias != 0.) spread = dispersionCurve(spread, biasPower);

    // mix(axis, -axis, spread) is axis scaled by the signed position along the fan
    float fanPos = 1. - 2. * spread;
    vec2 tapUV = baseUV + spreadAxis * fanPos - .5;

    if (u_swirl != 0.) {
      tapUV.x *= u_imageAspectRatio;
      tapUV = rotate(tapUV, swirlAngle * fanPos);
      tapUV.x *= invAspect;
    }

    vec4 tap = sampleOverWhite(tapUV + tapBias);
    vec3 weight = 1. - dispersionPower * hueColor(hue);

    colorSum += tap.rgb * weight;
    weightSum += weight;
    coverSum += tap.a;
  }

  vec3 color = colorSum / max(weightSum, 1e-4);
  float coverAvg = coverSum * invCount;

  float ground = min(color.r, min(color.g, color.b));
  float alpha = max(coverAvg, 1. - ground);
  vec3 premult = max(color - (1. - alpha), 0.);
  fragColor = vec4(premult, alpha) * bulgeFade;

  if (u_grainOverlay > 0.) {
    float grain = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grain = mix(grain, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grain = pow(grain, 1.3);
    float grainV = grain * 2. - 1.;
    float grainStrength = pow(u_grainOverlay * abs(grainV), .8) * fragColor.a;
    fragColor.rgb = mix(fragColor.rgb, vec3(step(0., grainV)) * fragColor.a, .35 * grainStrength);
  }
}
`});function Og(t){let e=document.createElement("canvas"),a=1e3;return new Promise((l,o)=>{let i=new Image;i.crossOrigin="anonymous",i.addEventListener("load",()=>{(typeof t=="string"?t.endsWith(".svg"):t.type==="image/svg+xml")&&(i.width=a,i.height=a);let n=i.naturalWidth/i.naturalHeight,u=Math.floor(a*.15),r=Math.ceil(u*2.5),c=a,p=a;n>1?p=Math.floor(a/n):c=Math.floor(a*n),e.width=c+2*r,e.height=p+2*r;let d=e.getContext("2d",{willReadFrequently:!0});if(!d)throw new Error("Failed to get canvas 2d context");d.fillStyle="white",d.fillRect(0,0,e.width,e.height),d.drawImage(i,r,r,c,p);let{width:m,height:g}=e,_=d.getImageData(0,0,m,g).data,x=m*g,s=new Uint8ClampedArray(x);for(let E=0;E<x;E++){let Z=E*4,mt=_[Z]??0,Be=_[Z+1]??0,ue=_[Z+2]??0;s[E]=.299*mt+.587*Be+.114*ue|0}let f=u,v=Math.max(1,Math.round(.12*u)),h=5,C=su(s,m,g,f,3),B=su(s,m,g,v,3),b=su(s,m,g,h,1),U=d.createImageData(m,g),O=U.data;for(let E=0;E<x;E++){let Z=E*4;O[Z]=b[E]??0,O[Z+1]=C[E]??0,O[Z+2]=B[E]??0,O[Z+3]=255}d.putImageData(U,0,0),e.toBlob(E=>{if(!E){o(new Error("Failed to create PNG blob"));return}l({blob:E})},"image/png")}),i.addEventListener("error",()=>{o(new Error("Failed to load image"))}),i.src=typeof t=="string"?t:URL.createObjectURL(t)})}function Cs(t,e,a,l){if(l<=0)return t.slice();let o=new Uint8ClampedArray(e*a),i=new Uint32Array(e*a);for(let n=0;n<a;n++){let u=0;for(let r=0;r<e;r++){let c=n*e+r,p=t[c]??0;u+=p,i[c]=u+(n>0?i[c-e]??0:0)}}for(let n=0;n<a;n++){let u=Math.max(0,n-l),r=Math.min(a-1,n+l);for(let c=0;c<e;c++){let p=Math.max(0,c-l),d=Math.min(e-1,c+l),m=r*e+d,g=r*e+(p-1),A=(u-1)*e+d,_=(u-1)*e+(p-1),x=i[m]??0,s=p>0?i[g]??0:0,f=u>0?i[A]??0:0,v=p>0&&u>0?i[_]??0:0,h=x-s-f+v,C=(d-p+1)*(r-u+1);o[n*e+c]=Math.round(h/C)}}return o}function su(t,e,a,l,o){if(l<=0||o<=1)return Cs(t,e,a,l);let i=t,n=t;for(let u=0;u<o;u++)n=Cs(i,e,a,l),i=n;return n}var fu,wg,Bs=R(()=>{fu={maxColorCount:10},wg=`#version 300 es
precision highp float;

in mediump vec2 v_imageUV;
in mediump vec2 v_objectUV;
out vec4 fragColor;

uniform sampler2D u_image;
uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${fu.maxColorCount}];
uniform float u_colorsCount;

uniform float u_angle;
uniform float u_noise;
uniform float u_innerGlow;
uniform float u_outerGlow;
uniform float u_contour;

#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846

float getImgFrame(vec2 uv, float th) {
  float frame = 1.;
  frame *= smoothstep(0., th, uv.y);
  frame *= 1. - smoothstep(1. - th, 1., uv.y);
  frame *= smoothstep(0., th, uv.x);
  frame *= 1. - smoothstep(1. - th, 1., uv.x);
  return frame;
}

float circle(vec2 uv, vec2 c, vec2 r) {
  return 1. - smoothstep(r[0], r[1], length(uv - c));
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

float shadowShape(vec2 uv, float t, float contour) {
  vec2 scaledUV = uv;

  // base shape tranjectory
  float posY = mix(-1., 2., t);

  // scaleX when it's moving down
  scaledUV.y -= .5;
  float mainCircleScale = sst(0., .8, posY) * lst(1.4, .9, posY);
  scaledUV *= vec2(1., 1. + 1.5 * mainCircleScale);
  scaledUV.y += .5;

  // base shape
  float innerR = .4;
  float outerR = 1. - .3 * (sst(.1, .2, t) * (1. - sst(.2, .5, t)));
  float s = circle(scaledUV, vec2(.5, posY - .2), vec2(innerR, outerR));
  float shapeSizing = sst(.2, .3, t) * sst(.6, .3, t);
  s = pow(s, 1.4);
  s *= 1.2;

  // flat gradient to take over the shadow shape
  float topFlattener = 0.;
  {
    float pos = posY - uv.y;
    float edge = 1.2;
    topFlattener = lst(-.4, 0., pos) * (1. - sst(.0, edge, pos));
    topFlattener = pow(topFlattener, 3.);
    float topFlattenerMixer = (1. - sst(.0, .3, pos));
    s = mix(topFlattener, s, topFlattenerMixer);
  }

  // apple right circle
  {
    float visibility = sst(.6, .7, t) * (1. - sst(.8, .9, t));
    float angle = -2. -t * TWO_PI;
    float rightCircle = circle(uv, vec2(.95 - .2 * cos(angle), .4 - .1 * sin(angle)), vec2(.15, .3));
    rightCircle *= visibility;
    s = mix(s, 0., rightCircle);
  }

  // apple top circle
  {
    float topCircle = circle(uv, vec2(.5, .19), vec2(.05, .25));
    topCircle += 2. * contour * circle(uv, vec2(.5, .19), vec2(.2, .5));
    float visibility = .55 * sst(.2, .3, t) * (1. - sst(.3, .45, t));
    topCircle *= visibility;
    s = mix(s, 0., topCircle);
  }

  float leafMask = circle(uv, vec2(.53, .13), vec2(.08, .19));
  leafMask = mix(leafMask, 0., 1. - sst(.4, .54, uv.x));
  leafMask = mix(0., leafMask, sst(.0, .2, uv.y));
  leafMask *= (sst(.5, 1.1, posY) * sst(1.5, 1.3, posY));
  s += leafMask;

  // apple bottom circle
  {
    float visibility = sst(.0, .4, t) * (1. - sst(.6, .8, t));
    s = mix(s, 0., visibility * circle(uv, vec2(.52, .92), vec2(.09, .25)));
  }

  // random balls that are invisible if apple logo is selected
  {
    float pos = sst(.0, .6, t) * (1. - sst(.6, 1., t));
    s = mix(s, .5, circle(uv, vec2(.0, 1.2 - .5 * pos), vec2(.1, .3)));
    s = mix(s, .0, circle(uv, vec2(1., .5 + .5 * pos), vec2(.1, .3)));

    s = mix(s, 1., circle(uv, vec2(.95, .2 + .2 * sst(.3, .4, t) * sst(.7, .5, t)), vec2(.07, .22)));
    s = mix(s, 1., circle(uv, vec2(.95, .2 + .2 * sst(.3, .4, t) * (1. - sst(.5, .7, t))), vec2(.07, .22)));
    s /= max(1e-4, sst(1., .85, uv.y));
  }

  s = clamp(0., 1., s);
  return s;
}

float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;

  float w1 = 1.0, w2 = 2.0, w4 = 4.0;
  float norm = 16.0;
  float sum = w4 * centerSample;

  sum += w2 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).g;
  sum += w2 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).g;
  sum += w2 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).g;
  sum += w2 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).g;

  sum += w1 * textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).g;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).g;
  sum += w1 * textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).g;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).g;

  return sum / norm;
}

void main() {
  vec2 uv = v_objectUV + .5;
  uv.y = 1. - uv.y;

  vec2 imgUV = v_imageUV;
  imgUV -= .5;
  imgUV *= 0.5714285714285714;
  imgUV += .5;
  float imgSoftFrame = getImgFrame(imgUV, .03);

  vec4 img = texture(u_image, imgUV);
  vec2 dudx = dFdx(imgUV);
  vec2 dudy = dFdy(imgUV);

  if (img.a == 0.) {
    fragColor = u_colorBack;
    return;
  }

  float t = .1 * u_time;
  t -= .3;

  float tCopy = t + 1. / 3.;
  float tCopy2 = t + 2. / 3.;

  t = mod(t, 1.);
  tCopy = mod(tCopy, 1.);
  tCopy2 = mod(tCopy2, 1.);

  vec2 animationUV = imgUV - vec2(.5);
  float angle = -u_angle * PI / 180.;
  float cosA = cos(angle);
  float sinA = sin(angle);
  animationUV = vec2(
  animationUV.x * cosA - animationUV.y * sinA,
  animationUV.x * sinA + animationUV.y * cosA
  ) + vec2(.5);

  float shape = img[0];

  img[1] = blurEdge3x3(u_image, imgUV, dudx, dudy, 8., img[1]);

  float outerBlur = 1. - mix(1., img[1], shape);
  float innerBlur = mix(img[1], 0., shape);
  float contour = mix(img[2], 0., shape);

  outerBlur *= imgSoftFrame;

  float shadow = shadowShape(animationUV, t, innerBlur);
  float shadowCopy = shadowShape(animationUV, tCopy, innerBlur);
  float shadowCopy2 = shadowShape(animationUV, tCopy2, innerBlur);

  float inner = .8 + .8 * innerBlur;
  inner = mix(inner, 0., shadow);
  inner = mix(inner, 0., shadowCopy);
  inner = mix(inner, 0., shadowCopy2);

  inner *= mix(0., 2., u_innerGlow);

  inner += (u_contour * 2.) * contour;
  inner = min(1., inner);
  inner *= (1. - shape);

  float outer = 0.;
  {
    t *= 3.;
    t = mod(t - .1, 1.);

    outer = .9 * pow(outerBlur, .8);
    float y = mod(animationUV.y - t, 1.);
    float animatedMask = sst(.3, .65, y) * (1. - sst(.65, 1., y));
    animatedMask = .5 + animatedMask;
    outer *= animatedMask;
    outer *= mix(0., 5., pow(u_outerGlow, 2.));
    outer *= imgSoftFrame;
  }

  inner = pow(inner, 1.2);
  float heat = clamp(inner + outer, 0., 1.);

  heat += (.005 + .35 * u_noise) * (fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453123) - .5);

  float mixer = heat * u_colorsCount;
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;
  float outerShape = 0.;
  for (int i = 1; i < ${fu.maxColorCount+1}; i++) {
    if (i > int(u_colorsCount)) break;
    float m = clamp(mixer - float(i - 1), 0., 1.);
    if (i == 1) {
      outerShape = m;
    }
    vec4 c = u_colors[i - 1];
    c.rgb *= c.a;
    gradient = mix(gradient, c, m);
  }

  vec3 color = gradient.rgb * outerShape;
  float opacity = gradient.a * outerShape;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1.0 - opacity);
  opacity = opacity + u_colorBack.a * (1.0 - opacity);

  color += .02 * (fract(sin(dot(uv + 1., vec2(12.9898, 78.233))) * 43758.5453123) - .5);

  fragColor = vec4(color, opacity);
}
`});function Rg(t){let e=document.createElement("canvas"),a=e.getContext("2d"),l=typeof t=="string"&&t.startsWith("blob:");return new Promise((o,i)=>{if(!t||!a){i(new Error("Invalid file or canvas context"));return}let n=l&&fetch(t).then(c=>c.headers.get("Content-Type")),u=new Image;u.crossOrigin="anonymous";let r=performance.now();u.onload=async()=>{let c,p=await n;p?c=p==="image/svg+xml":typeof t=="string"?c=t.endsWith(".svg")||t.startsWith("data:image/svg+xml"):c=t.type==="image/svg+xml";let d=u.width||u.naturalWidth,m=u.height||u.naturalHeight;if(c){let tt=d/m;d>m?(d=4096,m=4096/tt):(m=4096,d=4096*tt),u.width=d,u.height=m}let g=Math.min(d,m),_=Da.workingSize/g,x=Math.round(d*_),s=Math.round(m*_);Da.measurePerformance&&(console.log("[Processing Mode]"),console.log(`  Original: ${d}\xD7${m}`),console.log(`  Working: ${x}\xD7${s} (${(_*100).toFixed(1)}% scale)`),_<1&&console.log(`  Speedup: ~${Math.round(1/(_*_))}\xD7`)),e.width=d,e.height=m;let f=.025,v=Math.ceil(x*f),h=Math.ceil(s*f),C=x-2*v,B=s-2*h,b=document.createElement("canvas");b.width=x,b.height=s;let U=b.getContext("2d");U.drawImage(u,v,h,C,B);let O=performance.now(),Z=U.getImageData(0,0,x,s).data,mt=new Uint8Array(x*s),Be=new Uint8Array(x*s),ue=0;for(let q=0,tt=0;q<Z.length;q+=4,tt++){let Qt=Z[q+3]===0?0:1;mt[tt]=Qt,ue+=Qt}let w=[],gt=[];for(let q=0;q<s;q++)for(let tt=0;tt<x;tt++){let ct=q*x+tt;if(!mt[ct])continue;let Qt=!1;tt===0||tt===x-1||q===0||q===s-1?Qt=!0:Qt=!mt[ct-1]||!mt[ct+1]||!mt[ct-x]||!mt[ct+x]||!mt[ct-x-1]||!mt[ct-x+1]||!mt[ct+x-1]||!mt[ct+x+1],Qt?(Be[ct]=1,w.push(ct)):gt.push(ct)}Da.measurePerformance&&(console.log(`[Mask Building] Time: ${(performance.now()-O).toFixed(2)}ms`),console.log(`  Shape pixels: ${ue} / ${x*s} (${(ue/(x*s)*100).toFixed(1)}%)`),console.log(`  Interior pixels: ${gt.length}`),console.log(`  Boundary pixels: ${w.length}`));let aa=Dg(mt,Be,new Uint32Array(gt),new Uint32Array(w),x,s),ii=performance.now(),Jt=Vg(aa,mt,Be,x,s);Da.measurePerformance&&console.log(`[Poisson Solve] Time: ${(performance.now()-ii).toFixed(2)}ms`);let Gt=0,ll;for(let q=0;q<gt.length;q++){let tt=gt[q];Jt[tt]>Gt&&(Gt=Jt[tt])}let Ra=document.createElement("canvas");Ra.width=x,Ra.height=s;let ni=Ra.getContext("2d"),D=ni.createImageData(x,s);for(let q=0;q<s;q++)for(let tt=0;tt<x;tt++){let ct=q*x+tt,Qt=ct*4;if(!mt[ct])D.data[Qt]=255,D.data[Qt+1]=255,D.data[Qt+2]=255,D.data[Qt+3]=0;else{let Jn=255*(1-Jt[ct]/Gt);D.data[Qt]=Jn,D.data[Qt+1]=Jn,D.data[Qt+2]=Jn,D.data[Qt+3]=255}}ni.putImageData(D,0,0),a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(Ra,0,0,x,s,0,0,d,m);let G=a.getImageData(0,0,d,m),$=Math.ceil(d*f),Bt=Math.ceil(m*f),ui=document.createElement("canvas");ui.width=d,ui.height=m;let ol=ui.getContext("2d");ol.drawImage(u,$,Bt,d-2*$,m-2*Bt);let og=ol.getImageData(0,0,d,m);for(let q=0;q<G.data.length;q+=4){let tt=og.data[q+3],ct=G.data[q+3];tt===0?(G.data[q]=255,G.data[q+1]=0):(G.data[q]=ct===0?0:G.data[q],G.data[q+1]=tt),G.data[q+2]=255,G.data[q+3]=255}a.putImageData(G,0,0),ll=G,e.toBlob(q=>{if(!q){i(new Error("Failed to create PNG blob"));return}if(Da.measurePerformance){let tt=performance.now()-r;if(console.log(`[Total Processing Time] ${tt.toFixed(2)}ms`),_<1){let ct=tt*Math.pow(d*m/(x*s),1.5);console.log(`[Estimated time at full resolution] ~${ct.toFixed(0)}ms`),console.log(`[Time saved] ~${(ct-tt).toFixed(0)}ms (${Math.round(ct/tt)}\xD7 faster)`)}}o({imageData:ll,pngBlob:q})},"image/png")},u.onerror=()=>i(new Error("Failed to load image")),u.src=typeof t=="string"?t:URL.createObjectURL(t)})}function Dg(t,e,a,l,o,i){let n=a.length,u=new Int32Array(n*4);for(let r=0;r<n;r++){let c=a[r],p=c%o,d=Math.floor(c/o);u[r*4+0]=p<o-1&&t[c+1]?c+1:-1,u[r*4+1]=p>0&&t[c-1]?c-1:-1,u[r*4+2]=d>0&&t[c-o]?c-o:-1,u[r*4+3]=d<i-1&&t[c+o]?c+o:-1}return{interiorPixels:a,boundaryPixels:l,pixelCount:n,neighborIndices:u}}function Vg(t,e,a,l,o){let i=Da.iterations,n=.01,u=new Float32Array(l*o),{interiorPixels:r,neighborIndices:c,pixelCount:p}=t,d=performance.now(),m=1.9,g=[],A=[];for(let x=0;x<p;x++){let s=r[x],f=s%l,v=Math.floor(s/l);(f+v)%2===0?g.push(x):A.push(x)}for(let x=0;x<i;x++){for(let s of g){let f=r[s],v=c[s*4+0],h=c[s*4+1],C=c[s*4+2],B=c[s*4+3],b=0;v>=0&&(b+=u[v]),h>=0&&(b+=u[h]),C>=0&&(b+=u[C]),B>=0&&(b+=u[B]);let U=(n+b)/4;u[f]=m*U+(1-m)*u[f]}for(let s of A){let f=r[s],v=c[s*4+0],h=c[s*4+1],C=c[s*4+2],B=c[s*4+3],b=0;v>=0&&(b+=u[v]),h>=0&&(b+=u[h]),C>=0&&(b+=u[C]),B>=0&&(b+=u[B]);let U=(n+b)/4;u[f]=m*U+(1-m)*u[f]}}let _=new Float32Array(l*o);for(let x=0;x<3;x++){_.set(u);for(let s=0;s<p;s++){let f=r[s],v=c[s*4+0],h=c[s*4+1],C=c[s*4+2],B=c[s*4+3],b=0,U=0;v>=0&&(b+=_[v],U++),h>=0&&(b+=_[h],U++),C>=0&&(b+=_[C],U++),B>=0&&(b+=_[B],U++),u[f]=U>0?(_[f]+b/U)*.5:_[f]}}if(Da.measurePerformance){let x=performance.now()-d;console.log(`[Optimized Poisson Solver (SOR \u03C9=${m})]`),console.log(`  Working size: ${l}\xD7${o}`),console.log(`  Iterations: ${i}`),console.log(`  Time: ${x.toFixed(2)}ms`),console.log(`  Interior pixels processed: ${p}`),console.log(`  Speed: ${(i*p/(x*1e3)).toFixed(2)} Mpixels/sec`)}return u}var mu,Tg,Da,Ng,Us=R(()=>{j();mu={maxColorCount:6},Tg=`#version 300 es
precision mediump float;

in mediump vec2 v_imageUV;
in mediump vec2 v_objectUV;
in mediump vec2 v_responsiveUV;
in mediump vec2 v_responsiveBoxGivenSize;
                                               
out vec4 fragColor;

uniform sampler2D u_image;
uniform float u_shape;
uniform bool u_isImage;

uniform float u_time;
uniform vec4 u_colors[${mu.maxColorCount}];
uniform float u_colorsCount;
uniform vec4 u_colorBack;
uniform vec4 u_colorInner;
uniform float u_innerDistortion;
uniform float u_outerDistortion;
uniform float u_outerGlow;
uniform float u_innerGlow;
uniform float u_offset;
uniform float u_angle;
uniform float u_size;

${M}
${X}

// 9x9 Gaussian blur on R and G channels
vec2 gaussBlur9x9RG(sampler2D tex, vec2 uv, float radius) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = max(radius, 0.0) * texel;
  // Pascal's row 8: sum = 256, 2D norm = 65536
  const float k[9] = float[9](1.0, 8.0, 28.0, 56.0, 70.0, 56.0, 28.0, 8.0, 1.0);
  vec2 sum = vec2(0.0);

  for (int j = -4; j <= 4; ++j) {
    float wy = k[j + 4];
    for (int i = -4; i <= 4; ++i) {
      float w = k[i + 4] * wy;
      vec2 off = vec2(float(i) * r.x, float(j) * r.y);
      sum += w * texture(tex, uv + off).rg;
    }
  }

  return sum / 65536.0;
}

float sst(float a, float b, float x) {
  return smoothstep(a, b, x);
}

void main() {
  float time = u_time;

  float roundness = 0.;
  float imgAlpha = 0.;

  if (u_isImage == true) {
    // Image sampling (UV scaled inward to account for padding)
    vec2 imageUV = v_imageUV;
    imageUV -= .5;
    imageUV *= .95;
    imageUV += .5;

    // Blurred image: x = roundness, y = alpha
    vec2 blurred = gaussBlur9x9RG(u_image, imageUV, 10.);
    roundness = 1. - blurred.x;
    vec2 texelA = 1.0 / vec2(textureSize(u_image, 0));
    const float k3[3] = float[3](1.0, 2.0, 1.0);
    for (int j = -1; j <= 1; ++j) {
      for (int i = -1; i <= 1; ++i) {
        imgAlpha += k3[i + 1] * k3[j + 1] * texture(u_image, imageUV + vec2(float(i) * texelA.x, float(j) * texelA.y)).g;
      }
    }
    imgAlpha /= 16.0;
  } else {
    vec2 uv = v_objectUV + .5;
    uv.y = 1. - uv.y;
    float edge = 0.;

    if (u_shape < 1.) {
      // full-fill on canvas
      vec2 borderUV = v_responsiveUV + .5;
      vec2 mask = min(borderUV, 1. - borderUV);
      vec2 pixel_thickness = min(250. / v_responsiveBoxGivenSize, vec2(.5));
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 2.) {
      // circle
      vec2 shapeUV = uv - .5;
      shapeUV *= .67;
      edge = pow(clamp(3. * length(shapeUV), 0., 1.), 18.);
    } else if (u_shape < 3.) {
      // daisy
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.68;

      float r = length(shapeUV) * 2.;
      float a = atan(shapeUV.y, shapeUV.x) + .2;
      r *= (1. + .05 * sin(3. * a + 2. * time));
      float f = abs(cos(a * 3.));
      edge = smoothstep(f, f + .7, r);
      edge *= edge;
    } else if (u_shape < 4.) {
      // diamond
      vec2 shapeUV = uv - .5;
      shapeUV = rotate(shapeUV, .25 * PI);
      shapeUV *= 1.42;
      shapeUV += .5;
      vec2 mask = min(shapeUV, 1. - shapeUV);
      vec2 pixel_thickness = vec2(.15);
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 5.) {
      // metaballs
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.3;
      edge = 0.;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float speed = 1.5 + 2./3. * sin(fi * 12.345);
        float angle = -fi * 1.5;
        vec2 dir1 = vec2(cos(angle), sin(angle));
        vec2 dir2 = vec2(cos(angle + 1.57), sin(angle + 1.));
        vec2 traj = .4 * (dir1 * sin(time * speed + fi * 1.23) + dir2 * cos(time * (speed * 0.7) + fi * 2.17));
        float d = length(shapeUV + traj);
        edge += pow(1.0 - clamp(d, 0.0, 1.0), 4.0);
      }
      edge = 1. - smoothstep(.65, .9, edge);
      edge = pow(edge, 4.);
    }

    imgAlpha = 1. - smoothstep(.9 - 2. * fwidth(edge), .9, edge);
    roundness = 1. - edge;
  }

// Smoke UV setup
  vec2 smokeUV = v_objectUV;
  smokeUV = rotate(smokeUV, u_angle * PI / 180.);
  smokeUV *= mix(4., 1., u_size);

  // Two swirl paths: inner (shape-masked) and outer (free), each with independent distortion
  vec2 innerUV = smokeUV;
  vec2 outerUV = smokeUV;

  // Vertical displacement \u2014 applied independently to inner and outer
  innerUV.y += u_innerDistortion * (1. - sst(0., 1., length(.4 * innerUV)));
  innerUV.y -= .4 * u_innerDistortion;
  innerUV.y += .7 * u_offset * roundness;

  outerUV.y += u_outerDistortion * (1. - sst(0., 1., length(.4 * outerUV)));
  outerUV.y -= .4 * u_outerDistortion;

  float innerSwirl = u_innerDistortion * roundness;
  float outerSwirl = u_outerDistortion;

  for (int i = 1; i < 5; i++) {
    float fi = float(i);

    float stretchIn = max(length(dFdx(innerUV)), length(dFdy(innerUV)));
    float dampenIn = 1. / (1. + stretchIn * 8.);
    float sIn = innerSwirl * dampenIn;
    innerUV.x += sIn / fi * cos(time + fi * 2.9 * innerUV.y);
    innerUV.y += sIn / fi * cos(time + fi * 1.5 * innerUV.x);

    float stretchOut = max(length(dFdx(outerUV)), length(dFdy(outerUV)));
    float dampenOut = 1. / (1. + stretchOut * 8.);
    float sOut = outerSwirl * dampenOut;
    outerUV.x += sOut / fi * cos(time + fi * 2.9 * outerUV.y);
    outerUV.y += sOut / fi * cos(time + fi * 1.5 * outerUV.x);
  }

  // Smoke shapes from swirl fields
  float innerShape = exp(-1.5 * dot(innerUV, innerUV));
  float outerShape = exp(-1.5 * dot(outerUV, outerUV));

  // Visibility masks
  float outerMask = pow(u_outerGlow, 2.) * (1. - imgAlpha);
  float innerMask = (.01 + .99 * u_innerGlow) * imgAlpha;

  innerShape *= innerMask;
  outerShape *= outerMask;

  // Color gradient
  float mixer = (innerShape + outerShape) * u_colorsCount;
  vec4 gradient = u_colors[0];
  gradient.rgb *= gradient.a;

  float smokeMask = 0.;
  for (int i = 1; i < ${mu.maxColorCount+1}; i++) {
    if (i > int(u_colorsCount)) break;

    float m = sst(0., 1., clamp(mixer - float(i - 1), 0., 1.));
    if (i == 1) smokeMask = m;

    vec4 c = u_colors[i - 1];
    c.rgb *= c.a;
    gradient = mix(gradient, c, m);
  }

  // Compositing (premultiplied alpha, front-to-back)
  vec3 color = gradient.rgb * smokeMask;
  float opacity = gradient.a * smokeMask;

  float innerOpacity = u_colorInner.a * imgAlpha;
  vec3 innerColor = u_colorInner.rgb * innerOpacity;
  color += innerColor * (1.0 - opacity);
  opacity += innerOpacity * (1.0 - opacity);

  vec3 backColor = u_colorBack.rgb * u_colorBack.a;
  color += backColor * (1.0 - opacity);
  opacity += u_colorBack.a * (1.0 - opacity);

  fragColor = vec4(color, opacity);
}
`,Da={measurePerformance:!1,workingSize:512,iterations:32};Ng={none:0,circle:1,daisy:2,diamond:3,metaballs:4}});var Gs=Ue(V=>{"use strict";var vu=Symbol.for("react.transitional.element"),Gg=Symbol.for("react.portal"),Qg=Symbol.for("react.fragment"),kg=Symbol.for("react.strict_mode"),Yg=Symbol.for("react.profiler"),Hg=Symbol.for("react.consumer"),qg=Symbol.for("react.context"),Fg=Symbol.for("react.forward_ref"),Lg=Symbol.for("react.suspense"),Xg=Symbol.for("react.memo"),Os=Symbol.for("react.lazy"),jg=Symbol.for("react.activity"),zs=Symbol.iterator;function Zg(t){return t===null||typeof t!="object"?null:(t=zs&&t[zs]||t["@@iterator"],typeof t=="function"?t:null)}var Ts={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Rs=Object.assign,Ds={};function ul(t,e,a){this.props=t,this.context=e,this.refs=Ds,this.updater=a||Ts}ul.prototype.isReactComponent={};ul.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ul.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Vs(){}Vs.prototype=ul.prototype;function gu(t,e,a){this.props=t,this.context=e,this.refs=Ds,this.updater=a||Ts}var hu=gu.prototype=new Vs;hu.constructor=gu;Rs(hu,ul.prototype);hu.isPureReactComponent=!0;var Es=Array.isArray;function pu(){}var at={H:null,A:null,T:null,S:null},Ns=Object.prototype.hasOwnProperty;function xu(t,e,a){var l=a.ref;return{$$typeof:vu,type:t,key:e,ref:l!==void 0?l:null,props:a}}function Kg(t,e){return xu(t.type,e,t.props)}function yu(t){return typeof t=="object"&&t!==null&&t.$$typeof===vu}function Ig(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var Ms=/\/+/g;function du(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Ig(""+t.key):e.toString(36)}function Jg(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(pu,pu):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function nl(t,e,a,l,o){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var n=!1;if(t===null)n=!0;else switch(i){case"bigint":case"string":case"number":n=!0;break;case"object":switch(t.$$typeof){case vu:case Gg:n=!0;break;case Os:return n=t._init,nl(n(t._payload),e,a,l,o)}}if(n)return o=o(t),n=l===""?"."+du(t,0):l,Es(o)?(a="",n!=null&&(a=n.replace(Ms,"$&/")+"/"),nl(o,e,a,"",function(c){return c})):o!=null&&(yu(o)&&(o=Kg(o,a+(o.key==null||t&&t.key===o.key?"":(""+o.key).replace(Ms,"$&/")+"/")+n)),e.push(o)),1;n=0;var u=l===""?".":l+":";if(Es(t))for(var r=0;r<t.length;r++)l=t[r],i=u+du(l,r),n+=nl(l,e,a,i,o);else if(r=Zg(t),typeof r=="function")for(t=r.call(t),r=0;!(l=t.next()).done;)l=l.value,i=u+du(l,r++),n+=nl(l,e,a,i,o);else if(i==="object"){if(typeof t.then=="function")return nl(Jg(t),e,a,l,o);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return n}function di(t,e,a){if(t==null)return t;var l=[],o=0;return nl(t,l,"","",function(i){return e.call(a,i,o++)}),l}function Wg(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var ws=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Pg={map:di,forEach:function(t,e,a){di(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return di(t,function(){e++}),e},toArray:function(t){return di(t,function(e){return e})||[]},only:function(t){if(!yu(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};V.Activity=jg;V.Children=Pg;V.Component=ul;V.Fragment=Qg;V.Profiler=Yg;V.PureComponent=gu;V.StrictMode=kg;V.Suspense=Lg;V.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=at;V.__COMPILER_RUNTIME={__proto__:null,c:function(t){return at.H.useMemoCache(t)}};V.cache=function(t){return function(){return t.apply(null,arguments)}};V.cacheSignal=function(){return null};V.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var l=Rs({},t.props),o=t.key;if(e!=null)for(i in e.key!==void 0&&(o=""+e.key),e)!Ns.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(l[i]=e[i]);var i=arguments.length-2;if(i===1)l.children=a;else if(1<i){for(var n=Array(i),u=0;u<i;u++)n[u]=arguments[u+2];l.children=n}return xu(t.type,o,l)};V.createContext=function(t){return t={$$typeof:qg,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:Hg,_context:t},t};V.createElement=function(t,e,a){var l,o={},i=null;if(e!=null)for(l in e.key!==void 0&&(i=""+e.key),e)Ns.call(e,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(o[l]=e[l]);var n=arguments.length-2;if(n===1)o.children=a;else if(1<n){for(var u=Array(n),r=0;r<n;r++)u[r]=arguments[r+2];o.children=u}if(t&&t.defaultProps)for(l in n=t.defaultProps,n)o[l]===void 0&&(o[l]=n[l]);return xu(t,i,o)};V.createRef=function(){return{current:null}};V.forwardRef=function(t){return{$$typeof:Fg,render:t}};V.isValidElement=yu;V.lazy=function(t){return{$$typeof:Os,_payload:{_status:-1,_result:t},_init:Wg}};V.memo=function(t,e){return{$$typeof:Xg,type:t,compare:e===void 0?null:e}};V.startTransition=function(t){var e=at.T,a={};at.T=a;try{var l=t(),o=at.S;o!==null&&o(a,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(pu,ws)}catch(i){ws(i)}finally{e!==null&&a.types!==null&&(e.types=a.types),at.T=e}};V.unstable_useCacheRefresh=function(){return at.H.useCacheRefresh()};V.use=function(t){return at.H.use(t)};V.useActionState=function(t,e,a){return at.H.useActionState(t,e,a)};V.useCallback=function(t,e){return at.H.useCallback(t,e)};V.useContext=function(t){return at.H.useContext(t)};V.useDebugValue=function(){};V.useDeferredValue=function(t,e){return at.H.useDeferredValue(t,e)};V.useEffect=function(t,e){return at.H.useEffect(t,e)};V.useEffectEvent=function(t){return at.H.useEffectEvent(t)};V.useId=function(){return at.H.useId()};V.useImperativeHandle=function(t,e,a){return at.H.useImperativeHandle(t,e,a)};V.useInsertionEffect=function(t,e){return at.H.useInsertionEffect(t,e)};V.useLayoutEffect=function(t,e){return at.H.useLayoutEffect(t,e)};V.useMemo=function(t,e){return at.H.useMemo(t,e)};V.useOptimistic=function(t,e){return at.H.useOptimistic(t,e)};V.useReducer=function(t,e,a){return at.H.useReducer(t,e,a)};V.useRef=function(t){return at.H.useRef(t)};V.useState=function(t){return at.H.useState(t)};V.useSyncExternalStore=function(t,e,a){return at.H.useSyncExternalStore(t,e,a)};V.useTransition=function(){return at.H.useTransition()};V.version="19.2.4"});var oa=Ue((mx,Qs)=>{"use strict";Qs.exports=Gs()});var ks,Ys=R(()=>{ks=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  #ifdef ADD_HELPERS
  v_responsiveHelperBox = uv;
  v_responsiveHelperBox *= responsiveBoxScale;
  v_responsiveHelperBox += boxOrigin * (responsiveBoxScale - 1.);
  #endif

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`});function qs(t,e,a){let l=t.createShader(e);return l?(t.shaderSource(l,a),t.compileShader(l),t.getShaderParameter(l,t.COMPILE_STATUS)?l:(console.error("An error occurred compiling the shaders: "+t.getShaderInfoLog(l)),t.deleteShader(l),null)):null}function $g(t,e,a){let l=t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT),o=l?l.precision:null;o&&o<23&&(e=e.replace(/precision\s+(lowp|mediump)\s+float;/g,"precision highp float;"),a=a.replace(/precision\s+(lowp|mediump)\s+float/g,"precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g,"$1 highp $3"));let i=qs(t,t.VERTEX_SHADER,e),n=qs(t,t.FRAGMENT_SHADER,a);if(!i||!n)return null;let u=t.createProgram();return u?(t.attachShader(u,i),t.attachShader(u,n),t.linkProgram(u),t.getProgramParameter(u,t.LINK_STATUS)?(t.detachShader(u,i),t.detachShader(u,n),t.deleteShader(i),t.deleteShader(n),u):(console.error("Unable to initialize the shader program: "+t.getProgramInfoLog(u)),t.deleteProgram(u),t.deleteShader(i),t.deleteShader(n),null)):null}function e0(){let t=navigator.userAgent.toLowerCase();return t.includes("safari")&&!t.includes("chrome")&&!t.includes("android")}function a0(t){let e=visualViewport?.scale??1,a=visualViewport?.width??window.innerWidth,l=window.innerWidth-t.documentElement.clientWidth,o=e*a+l,i=outerWidth/o,n=Math.round(100*i);return n%5===0?n/100:n===33?1/3:n===67?2/3:n===133?4/3:i}var Hs,eo,t0,Fs=R(()=>{Ys();Hs=1920*1080*4,eo=class{constructor(e,a,l,o,i=0,n=0,u=2,r=Hs,c=[]){z(this,"parentElement");z(this,"canvasElement");z(this,"gl");z(this,"program",null);z(this,"uniformLocations",{});z(this,"fragmentShader");z(this,"rafId",null);z(this,"lastRenderTime",0);z(this,"currentFrame",0);z(this,"speed",0);z(this,"currentSpeed",0);z(this,"providedUniforms");z(this,"mipmaps",[]);z(this,"hasBeenDisposed",!1);z(this,"resolutionChanged",!0);z(this,"textures",new Map);z(this,"minPixelRatio");z(this,"maxPixelCount");z(this,"isSafari",e0());z(this,"uniformCache",{});z(this,"textureUnitMap",new Map);z(this,"ownerDocument");z(this,"initProgram",()=>{let e=$g(this.gl,ks,this.fragmentShader);e&&(this.program=e,this.gl.useProgram(e))});z(this,"setupPositionAttribute",()=>{let e=this.gl.getAttribLocation(this.program,"a_position"),a=this.gl.createBuffer();this.gl.bindBuffer(this.gl.ARRAY_BUFFER,a);let l=[-1,-1,1,-1,-1,1,-1,1,1,-1,1,1];this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array(l),this.gl.STATIC_DRAW),this.gl.enableVertexAttribArray(e),this.gl.vertexAttribPointer(e,2,this.gl.FLOAT,!1,0,0)});z(this,"setupUniforms",()=>{let e={u_time:this.gl.getUniformLocation(this.program,"u_time"),u_pixelRatio:this.gl.getUniformLocation(this.program,"u_pixelRatio"),u_resolution:this.gl.getUniformLocation(this.program,"u_resolution")};Object.entries(this.providedUniforms).forEach(([a,l])=>{if(e[a]=this.gl.getUniformLocation(this.program,a),l instanceof HTMLImageElement){let o=`${a}AspectRatio`;e[o]=this.gl.getUniformLocation(this.program,o)}}),this.uniformLocations=e});z(this,"renderScale",1);z(this,"parentWidth",0);z(this,"parentHeight",0);z(this,"parentDevicePixelWidth",0);z(this,"parentDevicePixelHeight",0);z(this,"devicePixelsSupported",!1);z(this,"intersectionObserver",null);z(this,"isInViewport",!0);z(this,"resizeObserver",null);z(this,"setupResizeObserver",()=>{this.resizeObserver=new ResizeObserver(([e])=>{if(e?.borderBoxSize[0]){let a=e.devicePixelContentBoxSize?.[0];a!==void 0&&(this.devicePixelsSupported=!0,this.parentDevicePixelWidth=a.inlineSize,this.parentDevicePixelHeight=a.blockSize),this.parentWidth=e.borderBoxSize[0].inlineSize,this.parentHeight=e.borderBoxSize[0].blockSize}this.handleResize()}),this.resizeObserver.observe(this.parentElement)});z(this,"setupIntersectionObserver",()=>{let e=this.ownerDocument.defaultView;e?.IntersectionObserver&&(this.intersectionObserver=new e.IntersectionObserver(([a])=>{this.isInViewport=a?.isIntersecting??!0,this.updateCurrentSpeed()}),this.intersectionObserver.observe(this.parentElement))});z(this,"handleVisualViewportChange",()=>{this.resizeObserver?.disconnect(),this.setupResizeObserver()});z(this,"handleResize",()=>{let e=0,a=0,l=Math.max(1,window.devicePixelRatio),o=visualViewport?.scale??1;if(this.devicePixelsSupported){let p=Math.max(1,this.minPixelRatio/l);e=this.parentDevicePixelWidth*p*o,a=this.parentDevicePixelHeight*p*o}else{let p=Math.max(l,this.minPixelRatio)*o;if(this.isSafari){let d=a0(this.ownerDocument);p*=Math.max(1,d)}e=Math.round(this.parentWidth)*p,a=Math.round(this.parentHeight)*p}let i=Math.sqrt(this.maxPixelCount)/Math.sqrt(e*a),n=Math.min(1,i),u=Math.round(e*n),r=Math.round(a*n),c=u/Math.round(this.parentWidth);(this.canvasElement.width!==u||this.canvasElement.height!==r||this.renderScale!==c)&&(this.renderScale=c,this.canvasElement.width=u,this.canvasElement.height=r,this.resolutionChanged=!0,this.gl.viewport(0,0,this.gl.canvas.width,this.gl.canvas.height),this.render(performance.now()))});z(this,"render",e=>{if(this.hasBeenDisposed)return;if(this.program===null){console.warn("Tried to render before program or gl was initialized");return}let a=e-this.lastRenderTime;this.lastRenderTime=e,this.currentSpeed!==0&&(this.currentFrame+=a*this.currentSpeed),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.uniform1f(this.uniformLocations.u_time,this.currentFrame*.001),this.resolutionChanged&&(this.gl.uniform2f(this.uniformLocations.u_resolution,this.gl.canvas.width,this.gl.canvas.height),this.gl.uniform1f(this.uniformLocations.u_pixelRatio,this.renderScale),this.resolutionChanged=!1),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.currentSpeed!==0?this.requestRender():this.rafId=null});z(this,"requestRender",()=>{this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=requestAnimationFrame(this.render)});z(this,"setTextureUniform",(e,a)=>{if(!a.complete||a.naturalWidth===0)throw new Error(`Paper Shaders: image for uniform ${e} must be fully loaded`);let l=this.textures.get(e);l&&this.gl.deleteTexture(l),this.textureUnitMap.has(e)||this.textureUnitMap.set(e,this.textureUnitMap.size);let o=this.textureUnitMap.get(e);this.gl.activeTexture(this.gl.TEXTURE0+o);let i=this.gl.createTexture();this.gl.bindTexture(this.gl.TEXTURE_2D,i),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,a),this.mipmaps.includes(e)&&(this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR));let n=this.gl.getError();if(n!==this.gl.NO_ERROR||i===null){console.error("Paper Shaders: WebGL error when uploading texture:",n);return}this.textures.set(e,i);let u=this.uniformLocations[e];if(u){this.gl.uniform1i(u,o);let r=`${e}AspectRatio`,c=this.uniformLocations[r];if(c){let p=a.naturalWidth/a.naturalHeight;this.gl.uniform1f(c,p)}}});z(this,"areUniformValuesEqual",(e,a)=>e===a?!0:Array.isArray(e)&&Array.isArray(a)&&e.length===a.length?e.every((l,o)=>this.areUniformValuesEqual(l,a[o])):!1);z(this,"setUniformValues",e=>{Object.entries(e).forEach(([a,l])=>{let o=l;if(l instanceof HTMLImageElement&&(o=`${l.src.slice(0,200)}|${l.naturalWidth}x${l.naturalHeight}`),this.areUniformValuesEqual(this.uniformCache[a],o))return;this.uniformCache[a]=o;let i=this.uniformLocations[a];if(!i){console.warn(`Uniform location for ${a} not found`);return}if(l instanceof HTMLImageElement)this.setTextureUniform(a,l);else if(Array.isArray(l)){let n=null,u=null;if(l[0]!==void 0&&Array.isArray(l[0])){let r=l[0].length;if(l.every(c=>c.length===r))n=l.flat(),u=r;else{console.warn(`All child arrays must be the same length for ${a}`);return}}else n=l,u=n.length;switch(u){case 2:this.gl.uniform2fv(i,n);break;case 3:this.gl.uniform3fv(i,n);break;case 4:this.gl.uniform4fv(i,n);break;case 9:this.gl.uniformMatrix3fv(i,!1,n);break;case 16:this.gl.uniformMatrix4fv(i,!1,n);break;default:console.warn(`Unsupported uniform array length: ${u}`)}}else typeof l=="number"?this.gl.uniform1f(i,l):typeof l=="boolean"?this.gl.uniform1i(i,l?1:0):console.warn(`Unsupported uniform type for ${a}: ${typeof l}`)})});z(this,"getCurrentFrame",()=>this.currentFrame);z(this,"setFrame",e=>{this.currentFrame=e,this.lastRenderTime=performance.now(),this.renderUnlessAnimating()});z(this,"setSpeed",(e=1)=>{this.speed=e,this.updateCurrentSpeed()});z(this,"updateCurrentSpeed",()=>{this.setCurrentSpeed(this.ownerDocument.hidden||!this.isInViewport?0:this.speed)});z(this,"setCurrentSpeed",e=>{this.currentSpeed=e,this.rafId===null&&e!==0&&(this.lastRenderTime=performance.now(),this.rafId=requestAnimationFrame(this.render)),this.rafId!==null&&e===0&&(cancelAnimationFrame(this.rafId),this.rafId=null)});z(this,"setMaxPixelCount",(e=Hs)=>{this.maxPixelCount=e,this.handleResize()});z(this,"setMinPixelRatio",(e=2)=>{this.minPixelRatio=e,this.handleResize()});z(this,"setUniforms",e=>{this.setUniformValues(e),this.providedUniforms={...this.providedUniforms,...e},this.renderUnlessAnimating()});z(this,"renderUnlessAnimating",()=>{this.rafId===null&&this.render(performance.now())});z(this,"handleDocumentVisibilityChange",()=>{this.updateCurrentSpeed()});z(this,"dispose",()=>{this.hasBeenDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.gl&&this.program&&(this.textures.forEach(e=>{this.gl.deleteTexture(e)}),this.textures.clear(),this.gl.deleteProgram(this.program),this.program=null,this.gl.bindBuffer(this.gl.ARRAY_BUFFER,null),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,null),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.getError()),this.gl.getExtension("WEBGL_lose_context")?.loseContext(),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=null),visualViewport?.removeEventListener("resize",this.handleVisualViewportChange),this.ownerDocument.removeEventListener("visibilitychange",this.handleDocumentVisibilityChange),this.uniformLocations={},this.canvasElement.remove(),delete this.parentElement.paperShaderMount});if(e?.nodeType===1)this.parentElement=e;else throw new Error("Paper Shaders: parent element must be an HTMLElement");if(this.ownerDocument=e.ownerDocument,!this.ownerDocument.querySelector("style[data-paper-shader]")){let m=this.ownerDocument.createElement("style");m.innerHTML=t0,m.setAttribute("data-paper-shader",""),this.ownerDocument.head.prepend(m)}let p=this.ownerDocument.createElement("canvas");this.canvasElement=p,this.parentElement.prepend(p),this.fragmentShader=a,this.providedUniforms=l,this.mipmaps=c,this.currentFrame=n,this.minPixelRatio=u,this.maxPixelCount=r;let d=p.getContext("webgl2",{antialias:!1,depth:!1,stencil:!1,...o});if(!d)throw new Error("Paper Shaders: WebGL is not supported in this browser");this.gl=d,this.initProgram(),this.setupPositionAttribute(),this.setupUniforms(),this.setUniformValues(this.providedUniforms),this.setupResizeObserver(),visualViewport?.addEventListener("resize",this.handleVisualViewportChange),this.setupIntersectionObserver(),this.setSpeed(i),this.parentElement.setAttribute("data-paper-shader",""),this.parentElement.paperShaderMount=this,this.ownerDocument.addEventListener("visibilitychange",this.handleDocumentVisibilityChange)}};t0=`@layer paper-shaders {
  :where([data-paper-shader]) {
    isolation: isolate;
    position: relative;

    & canvas {
      contain: strict;
      display: block;
      position: absolute;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      corner-shape: inherit;
    }
  }
}`});var l0,Ls=R(()=>{j();l0=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colorFront;
uniform vec4 u_colorMid;
uniform vec4 u_colorBack;
uniform float u_brightness;
uniform float u_contrast;

in vec2 v_patternUV;

out vec4 fragColor;

${X}

float neuroShape(vec2 uv, float t) {
  vec2 sine_acc = vec2(0.);
  vec2 res = vec2(0.);
  float scale = 8.;

  for (int j = 0; j < 15; j++) {
    uv = rotate(uv, 1.);
    sine_acc = rotate(sine_acc, 1.);
    vec2 layer = uv * scale + float(j) + sine_acc - t;
    sine_acc += sin(layer);
    res += (.5 + .5 * cos(layer)) / scale;
    scale *= (1.2);
  }
  return res.x + res.y;
}

void main() {
  vec2 shape_uv = v_patternUV;
  shape_uv *= .13;

  float t = .5 * u_time;

  float noise = neuroShape(shape_uv, t);

  noise = (1. + u_brightness) * noise * noise;
  noise = pow(noise, .7 + 6. * u_contrast);
  noise = min(1.4, noise);

  float blend = smoothstep(0.7, 1.4, noise);

  vec4 frontC = u_colorFront;
  frontC.rgb *= frontC.a;
  vec4 midC = u_colorMid;
  midC.rgb *= midC.a;
  vec4 blendFront = mix(midC, frontC, blend);

  float safeNoise = max(noise, 0.0);
  vec3 color = blendFront.rgb * safeNoise;
  float opacity = clamp(blendFront.a * safeNoise, 0., 1.);

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${nt}

  fragColor = vec4(color, opacity);
}
`});var o0,i0,Xs=R(()=>{j();o0=`#version 300 es
precision mediump float;

uniform vec4 u_colorBack;
uniform vec4 u_colorFill;
uniform vec4 u_colorStroke;
uniform float u_dotSize;
uniform float u_gapX;
uniform float u_gapY;
uniform float u_strokeWidth;
uniform float u_sizeRange;
uniform float u_opacityRange;
uniform float u_shape;

in vec2 v_patternUV;

out vec4 fragColor;

${M}
${Vt}

float polygon(vec2 p, float N, float rot) {
  float a = atan(p.x, p.y) + rot;
  float r = TWO_PI / float(N);

  return cos(floor(.5 + a / r) * r - a) * length(p);
}

void main() {

  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  vec2 shape_uv = 100. * v_patternUV;

  vec2 gap = max(abs(vec2(u_gapX, u_gapY)), vec2(1e-6));
  vec2 grid = fract(shape_uv / gap) + 1e-4;
  vec2 grid_idx = floor(shape_uv / gap);
  float sizeRandomizer = .5 + .8 * snoise(2. * vec2(grid_idx.x * 100., grid_idx.y));
  float opacity_randomizer = .5 + .7 * snoise(2. * vec2(grid_idx.y, grid_idx.x));

  vec2 center = vec2(0.5) - 1e-3;
  vec2 p = (grid - center) * vec2(u_gapX, u_gapY);

  float baseSize = u_dotSize * (1. - sizeRandomizer * u_sizeRange);
  float strokeWidth = u_strokeWidth * (1. - sizeRandomizer * u_sizeRange);

  float dist;
  if (u_shape < 0.5) {
    // Circle
    dist = length(p);
  } else if (u_shape < 1.5) {
    // Diamond
    strokeWidth *= 1.5;
    dist = polygon(1.5 * p, 4., .25 * PI);
  } else if (u_shape < 2.5) {
    // Square
    dist = polygon(1.03 * p, 4., 1e-3);
  } else {
    // Triangle
    strokeWidth *= 1.5;
    p = p * 2. - 1.;
    p *= .9;
    p.y = 1. - p.y;
    p.y -= .75 * baseSize;
    dist = polygon(p, 3., 1e-3);
  }

  float edgeWidth = fwidth(dist);
  float shapeOuter = 1. - smoothstep(baseSize - edgeWidth, baseSize + edgeWidth, dist - strokeWidth);
  float shapeInner = 1. - smoothstep(baseSize - edgeWidth, baseSize + edgeWidth, dist);
  float stroke = shapeOuter - shapeInner;

  float dotOpacity = max(0., 1. - opacity_randomizer * u_opacityRange);
  stroke *= dotOpacity;
  shapeInner *= dotOpacity;

  stroke *= u_colorStroke.a;
  shapeInner *= u_colorFill.a;

  vec3 color = vec3(0.);
  color += stroke * u_colorStroke.rgb;
  color += shapeInner * u_colorFill.rgb;
  color += (1. - shapeInner - stroke) * u_colorBack.rgb * u_colorBack.a;

  float opacity = 0.;
  opacity += stroke;
  opacity += shapeInner;
  opacity += (1. - opacity) * u_colorBack.a;

  fragColor = vec4(color, opacity);
}
`,i0={circle:0,diamond:1,square:2,triangle:3}});var n0,js=R(()=>{j();n0=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;
uniform float u_proportion;
uniform float u_softness;
uniform float u_octaveCount;
uniform float u_persistence;
uniform float u_lacunarity;

in vec2 v_patternUV;

out vec4 fragColor;

${M}
${la}
${ht}

float hash31(vec3 p) {
  p = fract(p * 0.3183099) + 0.1;
  p += dot(p, p.yzx + 19.19);
  return fract(p.x * (p.y + p.z));
}

vec3 gradientPredefined(float hash) {
  int idx = int(hash * 12.0) % 12;

  if (idx == 0) return vec3(1, 1, 0);
  if (idx == 1) return vec3(-1, 1, 0);
  if (idx == 2) return vec3(1, -1, 0);
  if (idx == 3) return vec3(-1, -1, 0);
  if (idx == 4) return vec3(1, 0, 1);
  if (idx == 5) return vec3(-1, 0, 1);
  if (idx == 6) return vec3(1, 0, -1);
  if (idx == 7) return vec3(-1, 0, -1);
  if (idx == 8) return vec3(0, 1, 1);
  if (idx == 9) return vec3(0, -1, 1);
  if (idx == 10) return vec3(0, 1, -1);
  return vec3(0, -1, -1);// idx == 11
}

float interpolateSafe(float v000, float v001, float v010, float v011,
float v100, float v101, float v110, float v111, vec3 t) {
  t = clamp(t, 0.0, 1.0);

  float v00 = mix(v000, v100, t.x);
  float v01 = mix(v001, v101, t.x);
  float v10 = mix(v010, v110, t.x);
  float v11 = mix(v011, v111, t.x);

  float v0 = mix(v00, v10, t.y);
  float v1 = mix(v01, v11, t.y);

  return mix(v0, v1, t.z);
}

vec3 fade(vec3 t) {
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float perlinNoise(vec3 position, float seed) {
  position += vec3(seed * 127.1, seed * 311.7, seed * 74.7);

  vec3 i = floor(position);
  vec3 f = fract(position);
  float h000 = hash31(i);
  float h001 = hash31(i + vec3(0, 0, 1));
  float h010 = hash31(i + vec3(0, 1, 0));
  float h011 = hash31(i + vec3(0, 1, 1));
  float h100 = hash31(i + vec3(1, 0, 0));
  float h101 = hash31(i + vec3(1, 0, 1));
  float h110 = hash31(i + vec3(1, 1, 0));
  float h111 = hash31(i + vec3(1, 1, 1));
  vec3 g000 = gradientPredefined(h000);
  vec3 g001 = gradientPredefined(h001);
  vec3 g010 = gradientPredefined(h010);
  vec3 g011 = gradientPredefined(h011);
  vec3 g100 = gradientPredefined(h100);
  vec3 g101 = gradientPredefined(h101);
  vec3 g110 = gradientPredefined(h110);
  vec3 g111 = gradientPredefined(h111);
  float v000 = dot(g000, f - vec3(0, 0, 0));
  float v001 = dot(g001, f - vec3(0, 0, 1));
  float v010 = dot(g010, f - vec3(0, 1, 0));
  float v011 = dot(g011, f - vec3(0, 1, 1));
  float v100 = dot(g100, f - vec3(1, 0, 0));
  float v101 = dot(g101, f - vec3(1, 0, 1));
  float v110 = dot(g110, f - vec3(1, 1, 0));
  float v111 = dot(g111, f - vec3(1, 1, 1));

  vec3 u = fade(f);
  return interpolateSafe(v000, v001, v010, v011, v100, v101, v110, v111, u);
}

float p_noise(vec3 position, int octaveCount, float persistence, float lacunarity) {
  float value = 0.0;
  float amplitude = 1.0;
  float frequency = 10.0;
  octaveCount = clamp(octaveCount, 1, 8);

  for (int i = 0; i < octaveCount; i++) {
    float seed = float(i) * 0.7319;
    value += perlinNoise(position * frequency, seed) * amplitude;
    amplitude *= persistence;
    frequency *= lacunarity;
  }
  return value;
}

float get_max_amp(float persistence, float octaveCount) {
  persistence = clamp(persistence * 0.999, 0.0, 0.999);
  octaveCount = clamp(octaveCount, 1.0, 8.0);

  return (1.0 - pow(persistence, octaveCount)) / max(1e-4, (1.0 - persistence));
}

void main() {
  vec2 uv = v_patternUV;
  uv *= .5;

  float t = .2 * u_time;

  vec3 p = vec3(uv, t);

  float octCount = floor(u_octaveCount);
  float noise = p_noise(p, int(octCount), u_persistence, u_lacunarity);

  float max_amp = get_max_amp(u_persistence, octCount);
  float noise_normalized = clamp((noise + max_amp) / max(1e-4, (2. * max_amp)) + (u_proportion - .5), 0.0, 1.0);
  float sharpness = clamp(u_softness, 0., 1.);
  float smooth_w = 0.5 * max(fwidth(noise_normalized), 0.001);
  float res = smoothstep(
  .5 - .5 * sharpness - smooth_w,
  .5 + .5 * sharpness + smooth_w,
  noise_normalized
  );

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  float fgOpacity = u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  float bgOpacity = u_colorBack.a;

  vec3 color = fgColor * res;
  float opacity = fgOpacity * res;

  color += bgColor * (1. - opacity);
  opacity += bgOpacity * (1. - opacity);

  ${nt}

  fragColor = vec4(color, opacity);
}
`});var u0,Zs=R(()=>{j();u0=`#version 300 es
precision mediump float;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;
uniform float u_shape;
uniform float u_frequency;
uniform float u_amplitude;
uniform float u_spacing;
uniform float u_proportion;
uniform float u_softness;

in vec2 v_patternUV;

out vec4 fragColor;

${M}

void main() {
  vec2 shape_uv = v_patternUV;
  shape_uv *= 4.;

  float wave = .5 * cos(shape_uv.x * u_frequency * TWO_PI);
  float zigzag = 2. * abs(fract(shape_uv.x * u_frequency) - .5);
  float irregular = sin(shape_uv.x * .25 * u_frequency * TWO_PI) * cos(shape_uv.x * u_frequency * TWO_PI);
  float irregular2 = .75 * (sin(shape_uv.x * u_frequency * TWO_PI) + .5 * cos(shape_uv.x * .5 * u_frequency * TWO_PI));

  float offset = mix(zigzag, wave, smoothstep(0., 1., u_shape));
  offset = mix(offset, irregular, smoothstep(1., 2., u_shape));
  offset = mix(offset, irregular2, smoothstep(2., 3., u_shape));
  offset *= 2. * u_amplitude;

  float spacing = (.001 + u_spacing);
  float shape = .5 + .5 * sin((shape_uv.y + offset) * PI / spacing);

  float aa = .0001 + fwidth(shape);
  float dc = 1. - clamp(u_proportion, 0., 1.);
  float e0 = dc - u_softness - aa;
  float e1 = dc + u_softness + aa;
  float res = smoothstep(min(e0, e1), max(e0, e1), shape);

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  float fgOpacity = u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  float bgOpacity = u_colorBack.a;

  vec3 color = fgColor * res;
  float opacity = fgOpacity * res;

  color += bgColor * (1. - opacity);
  opacity += bgOpacity * (1. - opacity);

  fragColor = vec4(color, opacity);
}
`});var r0,Ks=R(()=>{j();r0=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorFront;
uniform float u_density;
uniform float u_distortion;
uniform float u_strokeWidth;
uniform float u_strokeCap;
uniform float u_strokeTaper;
uniform float u_noise;
uniform float u_noiseFrequency;
uniform float u_softness;

in vec2 v_patternUV;

out vec4 fragColor;

${M}
${Vt}

void main() {
  vec2 uv = 2. * v_patternUV;

  float t = u_time;
  float l = length(uv);
  float density = clamp(u_density, 0., 1.);
  l = pow(max(l, 1e-6), density);
  float angle = atan(uv.y, uv.x) - t;
  float angleNormalised = angle / TWO_PI;

  if (u_noise > 0.) {
    angleNormalised += .125 * u_noise * snoise(16. * pow(u_noiseFrequency, 3.) * uv);
  }

  float offset = l + angleNormalised;
  offset -= u_distortion * (sin(4. * l - .5 * t) * cos(PI + l + .5 * t));
  float stripe = fract(offset);

  float shape = 2. * abs(stripe - .5);
  float width = 1. - clamp(u_strokeWidth, .005 * u_strokeTaper, 1.);


  float wCap = mix(width, (1. - stripe) * (1. - step(.5, stripe)), (1. - clamp(l, 0., 1.)));
  width = mix(width, wCap, u_strokeCap);
  width *= (1. - clamp(u_strokeTaper, 0., 1.) * l);

  float fw = fwidth(offset);
  float fwMult = 4. - 3. * (smoothstep(.05, .4, 2. * u_strokeWidth) * smoothstep(.05, .4, 2. * (1. - u_strokeWidth)));
  float pixelSize = mix(fwMult * fw, fwidth(shape), clamp(fw, 0., 1.));
  pixelSize = mix(pixelSize, .002, u_strokeCap * (1. - clamp(l, 0., 1.)));

  float res = smoothstep(width - pixelSize - u_softness, width + pixelSize + u_softness, shape);

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  float fgOpacity = u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  float bgOpacity = u_colorBack.a;

  vec3 color = fgColor * res;
  float opacity = fgOpacity * res;

  color += bgColor * (1. - opacity);
  opacity += bgOpacity * (1. - opacity);

  ${nt}

  fragColor = vec4(color, opacity);
}
`});var c0,s0,f0,Is=R(()=>{j();c0=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

uniform float u_pxSize;
uniform vec4 u_colorBack;
uniform vec4 u_colorFront;
uniform float u_shape;
uniform float u_type;

out vec4 fragColor;

${Vt}
${M}
${la}
${ht}

float getSimplexNoise(vec2 uv, float t) {
  float noise = .5 * snoise(uv - vec2(0., .3 * t));
  noise += .5 * snoise(2. * uv + vec2(0., .32 * t));

  return noise;
}

const int bayer2x2[4] = int[4](0, 2, 3, 1);
const int bayer4x4[16] = int[16](
0, 8, 2, 10,
12, 4, 14, 6,
3, 11, 1, 9,
15, 7, 13, 5
);

const int bayer8x8[64] = int[64](
0, 32, 8, 40, 2, 34, 10, 42,
48, 16, 56, 24, 50, 18, 58, 26,
12, 44, 4, 36, 14, 46, 6, 38,
60, 28, 52, 20, 62, 30, 54, 22,
3, 35, 11, 43, 1, 33, 9, 41,
51, 19, 59, 27, 49, 17, 57, 25,
15, 47, 7, 39, 13, 45, 5, 37,
63, 31, 55, 23, 61, 29, 53, 21
);

float getBayerValue(vec2 uv, int size) {
  ivec2 pos = ivec2(fract(uv / float(size)) * float(size));
  int index = pos.y * size + pos.x;

  if (size == 2) {
    return float(bayer2x2[index]) / 4.0;
  } else if (size == 4) {
    return float(bayer4x4[index]) / 16.0;
  } else if (size == 8) {
    return float(bayer8x8[index]) / 64.0;
  }
  return 0.0;
}


void main() {
  float t = .5 * u_time;

  float pxSize = u_pxSize * u_pixelRatio;
  vec2 pxSizeUV = gl_FragCoord.xy - .5 * u_resolution;
  pxSizeUV /= pxSize;
  vec2 canvasPixelizedUV = (floor(pxSizeUV) + .5) * pxSize;
  vec2 normalizedUV = canvasPixelizedUV / u_resolution;

  vec2 ditheringNoiseUV = canvasPixelizedUV;
  vec2 shapeUV = normalizedUV;

  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * PI / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 boxSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  
  if (u_shape > 3.5) {
    vec2 objectBoxSize = vec2(0.);
    // fit = none
    objectBoxSize.x = min(boxSize.x, boxSize.y);
    if (u_fit == 1.) { // fit = contain
      objectBoxSize.x = min(u_resolution.x, u_resolution.y);
    } else if (u_fit == 2.) { // fit = cover
      objectBoxSize.x = max(u_resolution.x, u_resolution.y);
    }
    objectBoxSize.y = objectBoxSize.x;
    vec2 objectWorldScale = u_resolution.xy / objectBoxSize;

    shapeUV *= objectWorldScale;
    shapeUV += boxOrigin * (objectWorldScale - 1.);
    shapeUV += vec2(-u_offsetX, u_offsetY);
    shapeUV /= u_scale;
    shapeUV = graphicRotation * shapeUV;
  } else {
    vec2 patternBoxSize = vec2(0.);
    // fit = none
    patternBoxSize.x = patternBoxRatio * min(boxSize.x / patternBoxRatio, boxSize.y);
    float patternWorldNoFitBoxWidth = patternBoxSize.x;
    if (u_fit == 1.) { // fit = contain
      patternBoxSize.x = patternBoxRatio * min(u_resolution.x / patternBoxRatio, u_resolution.y);
    } else if (u_fit == 2.) { // fit = cover
      patternBoxSize.x = patternBoxRatio * max(u_resolution.x / patternBoxRatio, u_resolution.y);
    }
    patternBoxSize.y = patternBoxSize.x / patternBoxRatio;
    vec2 patternWorldScale = u_resolution.xy / patternBoxSize;

    shapeUV += vec2(-u_offsetX, u_offsetY) / patternWorldScale;
    shapeUV += boxOrigin;
    shapeUV -= boxOrigin / patternWorldScale;
    shapeUV *= u_resolution.xy;
    shapeUV /= u_pixelRatio;
    if (u_fit > 0.) {
      shapeUV *= (patternWorldNoFitBoxWidth / patternBoxSize.x);
    }
    shapeUV /= u_scale;
    shapeUV = graphicRotation * shapeUV;
    shapeUV += boxOrigin / patternWorldScale;
    shapeUV -= boxOrigin;
    shapeUV += .5;
  }

  float shape = 0.;
  if (u_shape < 1.5) {
    // Simplex noise
    shapeUV *= .001;

    shape = 0.5 + 0.5 * getSimplexNoise(shapeUV, t);
    shape = smoothstep(0.3, 0.9, shape);

  } else if (u_shape < 2.5) {
    // Warp
    shapeUV *= .003;

    for (float i = 1.0; i < 6.0; i++) {
      shapeUV.x += 0.6 / i * cos(i * 2.5 * shapeUV.y + t);
      shapeUV.y += 0.6 / i * cos(i * 1.5 * shapeUV.x + t);
    }

    shape = .15 / max(0.001, abs(sin(t - shapeUV.y - shapeUV.x)));
    shape = smoothstep(0.02, 1., shape);

  } else if (u_shape < 3.5) {
    // Dots
    shapeUV *= .05;

    float stripeIdx = floor(2. * shapeUV.x / TWO_PI);
    float rand = hash11(stripeIdx * 10.);
    rand = sign(rand - .5) * pow(.1 + abs(rand), .4);
    shape = sin(shapeUV.x) * cos(shapeUV.y - 5. * rand * t);
    shape = pow(abs(shape), 6.);

  } else if (u_shape < 4.5) {
    // Sine wave
    shapeUV *= 4.;

    float wave = cos(.5 * shapeUV.x - 2. * t) * sin(1.5 * shapeUV.x + t) * (.75 + .25 * cos(3. * t));
    shape = 1. - smoothstep(-1., 1., shapeUV.y + wave);

  } else if (u_shape < 5.5) {
    // Ripple

    float dist = length(shapeUV);
    float waves = sin(pow(dist, 1.7) * 7. - 3. * t) * .5 + .5;
    shape = waves;

  } else if (u_shape < 6.5) {
    // Swirl

    float l = length(shapeUV);
    float angle = 6. * atan(shapeUV.y, shapeUV.x) + 4. * t;
    float twist = 1.2;
    float offset = 1. / pow(max(l, 1e-6), twist) + angle / TWO_PI;
    float mid = smoothstep(0., 1., pow(l, twist));
    shape = mix(0., fract(offset), mid);

  } else {
    // Sphere
    shapeUV *= 2.;

    float d = 1. - pow(length(shapeUV), 2.);
    vec3 pos = vec3(shapeUV, sqrt(max(0., d)));
    vec3 lightPos = normalize(vec3(cos(1.5 * t), .8, sin(1.25 * t)));
    shape = .5 + .5 * dot(lightPos, pos);
    shape *= step(0., d);
  }


  int type = int(floor(u_type));
  float dithering = 0.0;

  switch (type) {
    case 1: {
      dithering = step(hash21(ditheringNoiseUV), shape);
    } break;
    case 2:
    dithering = getBayerValue(pxSizeUV, 2);
    break;
    case 3:
    dithering = getBayerValue(pxSizeUV, 4);
    break;
    default :
    dithering = getBayerValue(pxSizeUV, 8);
    break;
  }

  dithering -= .5;
  float res = step(.5, shape + dithering);

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  float fgOpacity = u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  float bgOpacity = u_colorBack.a;

  vec3 color = fgColor * res;
  float opacity = fgOpacity * res;

  color += bgColor * (1. - opacity);
  opacity += bgOpacity * (1. - opacity);

  fragColor = vec4(color, opacity);
}
`,s0={simplex:1,warp:2,dots:3,wave:4,ripple:5,swirl:6,sphere:7},f0={random:1,"2x2":2,"4x4":3,"8x8":4}});var m0,Js=R(()=>{j();m0=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorHighlight;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_size;
uniform float u_highlights;
uniform float u_layering;
uniform float u_edges;
uniform float u_caustic;
uniform float u_waves;

in vec2 v_imageUV;

out vec4 fragColor;

${M}
${X}
${Vt}

float getUvFrame(vec2 uv) {
  float aax = 2. * fwidth(uv.x);
  float aay = 2. * fwidth(uv.y);

  float left   = smoothstep(0., aax, uv.x);
  float right = 1.0 - smoothstep(1. - aax, 1., uv.x);
  float bottom = smoothstep(0., aay, uv.y);
  float top = 1.0 - smoothstep(1. - aay, 1., uv.y);

  return left * right * bottom * top;
}

mat2 rotate2D(float r) {
  return mat2(cos(r), sin(r), -sin(r), cos(r));
}

float getCausticNoise(vec2 uv, float t, float scale) {
  vec2 n = vec2(.1);
  vec2 N = vec2(.1);
  mat2 m = rotate2D(.5);
  for (int j = 0; j < 6; j++) {
    uv *= m;
    n *= m;
    vec2 q = uv * scale + float(j) + n + (.5 + .5 * float(j)) * (mod(float(j), 2.) - 1.) * t;
    n += sin(q);
    N += cos(q) / scale;
    scale *= 1.1;
  }
  return (N.x + N.y + 1.);
}

void main() {
  vec2 imageUV = v_imageUV;
  vec2 patternUV = v_imageUV - .5;
  patternUV = (patternUV * vec2(u_imageAspectRatio, 1.));
  patternUV /= (.01 + .09 * u_size);

  float t = u_time;

  float wavesNoise = snoise((.3 + .1 * sin(t)) * .1 * patternUV + vec2(0., .4 * t));

  float causticNoise = getCausticNoise(patternUV + u_waves * vec2(1., -1.) * wavesNoise, 2. * t, 1.5);

  if (u_layering > 0.) {
    causticNoise += u_layering * getCausticNoise(patternUV + 2. * u_waves * vec2(1., -1.) * wavesNoise, 1.5 * t, 2.);
  }
  causticNoise = causticNoise * causticNoise;

  float edgesDistortion = smoothstep(0., .1, imageUV.x);
  edgesDistortion *= smoothstep(0., .1, imageUV.y);
  edgesDistortion *= (smoothstep(1., 1.1, imageUV.x) + (1.0 - smoothstep(.8, .95, imageUV.x)));
  edgesDistortion *= (1.0 - smoothstep(.9, 1., imageUV.y));
  edgesDistortion = mix(edgesDistortion, 1., u_edges);

  float causticNoiseDistortion = .02 * causticNoise * edgesDistortion;

  float wavesDistortion = .1 * u_waves * wavesNoise;

  imageUV += vec2(wavesDistortion, -wavesDistortion);
  imageUV += (u_caustic * causticNoiseDistortion);

  float frame = getUvFrame(imageUV);

  vec4 image = texture(u_image, imageUV);
  vec4 backColor = u_colorBack;
  backColor.rgb *= backColor.a;

  vec3 color = mix(backColor.rgb, image.rgb, image.a * frame);
  float opacity = backColor.a + image.a * frame;

  causticNoise = max(-.2, causticNoise);

  float hightlight = .025 * u_highlights * causticNoise;
  hightlight *= u_colorHighlight.a;
  color = mix(color, u_colorHighlight.rgb, .05 * u_highlights * causticNoise * u_colorHighlight.a);
  opacity += hightlight;

  color += hightlight * (.5 + .5 * wavesNoise);
  opacity += hightlight * (.5 + .5 * wavesNoise);

  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`});var d0,p0,v0,Ws=R(()=>{j();d0=`#version 300 es
precision mediump float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;

uniform vec4 u_colorBack;
uniform vec4 u_colorShadow;
uniform vec4 u_colorHighlight;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_size;
uniform float u_shadows;
uniform float u_angle;
uniform float u_stretch;
uniform float u_shape;
uniform float u_distortion;
uniform float u_highlights;
uniform float u_distortionShape;
uniform float u_shift;
uniform float u_blur;
uniform float u_edges;
uniform float u_marginLeft;
uniform float u_marginRight;
uniform float u_marginTop;
uniform float u_marginBottom;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_imageUV;

out vec4 fragColor;

${M}
${X}
${ht}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float getUvFrame(vec2 uv, float softness) {
  float aax = 2. * fwidth(uv.x);
  float aay = 2. * fwidth(uv.y);
  float left   = smoothstep(0., aax + softness, uv.x);
  float right  = 1. - smoothstep(1. - softness - aax, 1., uv.x);
  float bottom = smoothstep(0., aay + softness, uv.y);
  float top    = 1. - smoothstep(1. - softness - aay, 1., uv.y);
  return left * right * bottom * top;
}

const int MAX_RADIUS = 50;
vec4 samplePremultiplied(sampler2D tex, vec2 uv) {
  vec4 c = texture(tex, uv);
  c.rgb *= c.a;
  return c;
}
vec4 getBlur(sampler2D tex, vec2 uv, vec2 texelSize, vec2 dir, float sigma) {
  if (sigma <= .5) return texture(tex, uv);
  int radius = int(min(float(MAX_RADIUS), ceil(3.0 * sigma)));

  float twoSigma2 = 2.0 * sigma * sigma;
  float gaussianNorm = 1.0 / sqrt(TWO_PI * sigma * sigma);

  vec4 sum = samplePremultiplied(tex, uv) * gaussianNorm;
  float weightSum = gaussianNorm;

  for (int i = 1; i <= MAX_RADIUS; i++) {
    if (i > radius) break;

    float x = float(i);
    float w = exp(-(x * x) / twoSigma2) * gaussianNorm;

    vec2 offset = dir * texelSize * x;
    vec4 s1 = samplePremultiplied(tex, uv + offset);
    vec4 s2 = samplePremultiplied(tex, uv - offset);

    sum += (s1 + s2) * w;
    weightSum += 2.0 * w;
  }

  vec4 result = sum / weightSum;
  if (result.a > 0.) {
    result.rgb /= result.a;
  }

  return result;
}

vec2 rotateAspect(vec2 p, float a, float aspect) {
  p.x *= aspect;
  p = rotate(p, a);
  p.x /= aspect;
  return p;
}

float smoothFract(float x) {
  float f = fract(x);
  float w = fwidth(x);

  float edge = abs(f - 0.5) - 0.5;
  float band = smoothstep(-w, w, edge);

  return mix(f, 1.0 - f, band);
}

void main() {

  float patternRotation = -u_angle * PI / 180.;
  float patternSize = mix(200., 5., u_size);

  vec2 uv = v_imageUV;

  vec2 uvMask = gl_FragCoord.xy / u_resolution.xy;
  vec2 sw = vec2(.005);
  vec4 margins = vec4(u_marginLeft, u_marginTop, u_marginRight, u_marginBottom);
  float mask =
  smoothstep(margins[0], margins[0] + sw.x, uvMask.x + sw.x) *
  smoothstep(margins[2], margins[2] + sw.x, 1.0 - uvMask.x + sw.x) *
  smoothstep(margins[1], margins[1] + sw.y, uvMask.y + sw.y) *
  smoothstep(margins[3], margins[3] + sw.y, 1.0 - uvMask.y + sw.y);
  float maskOuter =
  smoothstep(margins[0] - sw.x, margins[0], uvMask.x + sw.x) *
  smoothstep(margins[2] - sw.x, margins[2], 1.0 - uvMask.x + sw.x) *
  smoothstep(margins[1] - sw.y, margins[1], uvMask.y + sw.y) *
  smoothstep(margins[3] - sw.y, margins[3], 1.0 - uvMask.y + sw.y);
  float maskStroke = maskOuter - mask;
  float maskInner =
  smoothstep(margins[0] - 2. * sw.x, margins[0], uvMask.x) *
  smoothstep(margins[2] - 2. * sw.x, margins[2], 1.0 - uvMask.x) *
  smoothstep(margins[1] - 2. * sw.y, margins[1], uvMask.y) *
  smoothstep(margins[3] - 2. * sw.y, margins[3], 1.0 - uvMask.y);
  float maskStrokeInner = maskInner - mask;

  uv -= .5;
  uv *= patternSize;
  uv = rotateAspect(uv, patternRotation, u_imageAspectRatio);

  float curve = 0.;
  float patternY = uv.y / u_imageAspectRatio;
  if (u_shape > 4.5) {
    // pattern
    curve = .5 + .5 * sin(.5 * PI * uv.x) * cos(.5 * PI * patternY);
  } else if (u_shape > 3.5) {
    // zigzag
    curve = 10. * abs(fract(.1 * patternY) - .5);
  } else if (u_shape > 2.5) {
    // wave
    curve = 4. * sin(.23 * patternY);
  } else if (u_shape > 1.5) {
    // lines irregular
    curve = .5 + .5 * sin(.5 * uv.x) * sin(1.7 * uv.x);
  } else {
    // lines
  }

  vec2 UvToFract = uv + curve;
  vec2 fractOrigUV = fract(uv);
  vec2 floorOrigUV = floor(uv);

  float x = smoothFract(UvToFract.x);
  float xNonSmooth = fract(UvToFract.x) + .0001;

  float highlightsWidth = 2. * max(.001, fwidth(UvToFract.x));
  highlightsWidth += 2. * maskStrokeInner;
  float highlights = smoothstep(0., highlightsWidth, xNonSmooth);
  highlights *= smoothstep(1., 1. - highlightsWidth, xNonSmooth);
  highlights = 1. - highlights;
  highlights *= u_highlights;
  highlights = clamp(highlights, 0., 1.);
  highlights *= mask;

  float shadows = pow(x, 1.3);
  float distortion = 0.;
  float fadeX = 1.;
  float frameFade = 0.;

  float aa = fwidth(xNonSmooth);
  aa = max(aa, fwidth(uv.x));
  aa = max(aa, fwidth(UvToFract.x));
  aa = max(aa, .0001);

  if (u_distortionShape == 1.) {
    distortion = -pow(1.5 * x, 3.);
    distortion += (.5 - u_shift);

    frameFade = pow(1.5 * x, 3.);
    aa = max(.2, aa);
    aa += mix(.2, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion = mix(.5, distortion, fadeX);
  } else if (u_distortionShape == 2.) {
    distortion = 2. * pow(x, 2.);
    distortion -= (.5 + u_shift);

    frameFade = pow(abs(x - .5), 4.);
    aa = max(.2, aa);
    aa += mix(.2, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion = mix(.5, distortion, fadeX);
    frameFade = mix(1., frameFade, .5 * fadeX);
  } else if (u_distortionShape == 3.) {
    distortion = pow(2. * (xNonSmooth - .5), 6.);
    distortion -= .25;
    distortion -= u_shift;

    frameFade = 1. - 2. * pow(abs(x - .4), 2.);
    aa = .15;
    aa += mix(.1, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    frameFade = mix(1., frameFade, fadeX);

  } else if (u_distortionShape == 4.) {
    x = xNonSmooth;
    distortion = sin((x + .25) * TWO_PI);
    shadows = .5 + .5 * asin(distortion) / (.5 * PI);
    distortion *= .5;
    distortion -= u_shift;
    frameFade = .5 + .5 * sin(x * TWO_PI);
  } else if (u_distortionShape == 5.) {
    distortion -= pow(abs(x), .2) * x;
    distortion += .33;
    distortion -= 3. * u_shift;
    distortion *= .33;

    frameFade = .3 * (smoothstep(.0, 1., x));
    shadows = pow(x, 2.5);

    aa = max(.1, aa);
    aa += mix(.1, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion *= fadeX;
  }

  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec2 grainUV = v_imageUV - .5;
  grainUV *= (.8 / vec2(length(dudx), length(dudy)));
  grainUV += .5;
  if (u_grainMixer > 0.) {
    float grain = valueNoise(grainUV);
    grain = smoothstep(.4, .7, grain);
    grain *= u_grainMixer;
    distortion = mix(distortion, 0., grain);
  }

  shadows = min(shadows, 1.);
  shadows += maskStrokeInner;
  shadows *= mask;
  shadows = min(shadows, 1.);
  shadows *= pow(u_shadows, 2.);
  shadows = clamp(shadows, 0., 1.);

  distortion *= 3. * u_distortion;
  frameFade *= u_distortion;

  fractOrigUV.x += distortion;
  floorOrigUV = rotateAspect(floorOrigUV, -patternRotation, u_imageAspectRatio);
  fractOrigUV = rotateAspect(fractOrigUV, -patternRotation, u_imageAspectRatio);

  uv = (floorOrigUV + fractOrigUV) / patternSize;
  uv += pow(maskStroke, 4.);

  uv += vec2(.5);

  uv = mix(v_imageUV, uv, smoothstep(0., .7, mask));
  float blur = mix(0., 50., u_blur);
  blur = mix(0., blur, smoothstep(.5, 1., mask));

  float edgeDistortion = mix(.0, .04, u_edges);
  edgeDistortion += .06 * frameFade * u_edges;
  edgeDistortion *= mask;
  float frame = getUvFrame(uv, edgeDistortion);

  float stretch = 1. - smoothstep(0., .5, xNonSmooth) * smoothstep(1., 1. - .5, xNonSmooth);
  stretch = pow(stretch, 2.);
  stretch *= mask;
  stretch *= getUvFrame(uv, .1 + .05 * mask * frameFade);
  uv.y = mix(uv.y, .5, u_stretch * stretch);

  vec4 image = getBlur(u_image, uv, 1. / u_resolution / u_pixelRatio, vec2(0., 1.), blur);
  image.rgb *= image.a;
  vec4 backColor = u_colorBack;
  backColor.rgb *= backColor.a;
  vec4 highlightColor = u_colorHighlight;
  highlightColor.rgb *= highlightColor.a;
  vec4 shadowColor = u_colorShadow;

  vec3 color = highlightColor.rgb * highlights;
  float opacity = highlightColor.a * highlights;

  shadows = mix(shadows * shadowColor.a, 0., highlights);
  color = mix(color, shadowColor.rgb * shadowColor.a, .5 * shadows);
  color += .5 * pow(shadows, .5) * shadowColor.rgb;
  opacity += shadows;
  color = clamp(color, vec3(0.), vec3(1.));
  opacity = clamp(opacity, 0., 1.);

  color += image.rgb * (1. - opacity) * frame;
  opacity += image.a * (1. - opacity) * frame;

  color += backColor.rgb * (1. - opacity);
  opacity += backColor.a * (1. - opacity);

  if (u_grainOverlay > 0.) {
    float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grainOverlay = pow(grainOverlay, 1.3);

    float grainOverlayV = grainOverlay * 2. - 1.;
    vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
    float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
    grainOverlayStrength = pow(grainOverlayStrength, .8);
    grainOverlayStrength *= mask;
    color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

    opacity += .5 * grainOverlayStrength;
  }
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`,p0={lines:1,linesIrregular:2,wave:3,zigzag:4,pattern:5},v0={prism:1,lens:2,contour:3,cascade:4,flat:5}});var g0,Ps=R(()=>{j();g0=`#version 300 es
precision mediump float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_fit;

uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;
uniform vec4 u_colorHighlight;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_type;
uniform float u_pxSize;
uniform bool u_originalColors;
uniform bool u_inverted;
uniform float u_colorSteps;

out vec4 fragColor;


${ht}
${M}

float getUvFrame(vec2 uv, vec2 pad) {
  float aa = 0.0001;

  float left   = smoothstep(-pad.x, -pad.x + aa, uv.x);
  float right  = smoothstep(1.0 + pad.x, 1.0 + pad.x - aa, uv.x);
  float bottom = smoothstep(-pad.y, -pad.y + aa, uv.y);
  float top    = smoothstep(1.0 + pad.y, 1.0 + pad.y - aa, uv.y);

  return left * right * bottom * top;
}

vec2 getImageUV(vec2 uv) {
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  float r = u_rotation * PI / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  vec2 imageUV = uv;
  imageUV *= imageBoxScale;
  imageUV += boxOrigin * (imageBoxScale - 1.);
  imageUV += graphicOffset;
  imageUV /= u_scale;
  imageUV.x *= u_imageAspectRatio;
  imageUV = graphicRotation * imageUV;
  imageUV.x /= u_imageAspectRatio;

  imageUV += .5;
  imageUV.y = 1. - imageUV.y;

  return imageUV;
}

const int bayer2x2[4] = int[4](0, 2, 3, 1);
const int bayer4x4[16] = int[16](
0, 8, 2, 10,
12, 4, 14, 6,
3, 11, 1, 9,
15, 7, 13, 5
);

const int bayer8x8[64] = int[64](
0, 32, 8, 40, 2, 34, 10, 42,
48, 16, 56, 24, 50, 18, 58, 26,
12, 44, 4, 36, 14, 46, 6, 38,
60, 28, 52, 20, 62, 30, 54, 22,
3, 35, 11, 43, 1, 33, 9, 41,
51, 19, 59, 27, 49, 17, 57, 25,
15, 47, 7, 39, 13, 45, 5, 37,
63, 31, 55, 23, 61, 29, 53, 21
);

float getBayerValue(vec2 uv, int size) {
  ivec2 pos = ivec2(fract(uv / float(size)) * float(size));
  int index = pos.y * size + pos.x;

  if (size == 2) {
    return float(bayer2x2[index]) / 4.0;
  } else if (size == 4) {
    return float(bayer4x4[index]) / 16.0;
  } else if (size == 8) {
    return float(bayer8x8[index]) / 64.0;
  }
  return 0.0;
}


void main() {

  float pxSize = u_pxSize * u_pixelRatio;
  vec2 pxSizeUV = gl_FragCoord.xy - .5 * u_resolution;
  pxSizeUV /= pxSize;
  vec2 canvasPixelizedUV = (floor(pxSizeUV) + .5) * pxSize;
  vec2 normalizedUV = canvasPixelizedUV / u_resolution;

  vec2 imageUV = getImageUV(normalizedUV);
  vec2 ditheringNoiseUV = canvasPixelizedUV;
  vec4 image = texture(u_image, imageUV);
  float frame = getUvFrame(imageUV, pxSize / u_resolution);

  int type = int(floor(u_type));
  float dithering = 0.0;

  float lum = dot(vec3(.2126, .7152, .0722), image.rgb);
  lum = u_inverted ? (1. - lum) : lum;

  switch (type) {
    case 1: {
      dithering = step(hash21(ditheringNoiseUV), lum);
    } break;
    case 2:
    dithering = getBayerValue(pxSizeUV, 2);
    break;
    case 3:
    dithering = getBayerValue(pxSizeUV, 4);
    break;
    default :
    dithering = getBayerValue(pxSizeUV, 8);
    break;
  }

  float colorSteps = max(floor(u_colorSteps), 1.);
  vec3 color = vec3(0.0);
  float opacity = 1.;

  dithering -= .5;
  float brightness = clamp(lum + dithering / colorSteps, 0.0, 1.0);
  brightness = mix(0.0, brightness, frame);
  brightness = mix(0.0, brightness, image.a);
  float quantLum = floor(brightness * colorSteps + 0.5) / colorSteps;
  quantLum = mix(0.0, quantLum, frame);

  if (u_originalColors == true) {
    vec3 normColor = image.rgb / max(lum, 0.001);
    color = normColor * quantLum;

    float quantAlpha = floor(image.a * colorSteps + 0.5) / colorSteps;
    opacity = mix(quantLum, 1., quantAlpha);
  } else {
    vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
    float fgOpacity = u_colorFront.a;
    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    float bgOpacity = u_colorBack.a;
    vec3 hlColor = u_colorHighlight.rgb * u_colorHighlight.a;
    float hlOpacity = u_colorHighlight.a;

    fgColor = mix(fgColor, hlColor, step(1.02 - .02 * u_colorSteps, brightness));
    fgOpacity = mix(fgOpacity, hlOpacity, step(1.02 - .02 * u_colorSteps, brightness));

    color = fgColor * quantLum;
    opacity = fgOpacity * quantLum;
    color += bgColor * (1.0 - opacity);
    opacity += bgOpacity * (1.0 - opacity);
  }

  fragColor = vec4(color, opacity);
}
`});function x0(t){let e=document.createElement("canvas"),a=e.getContext("2d"),l=typeof t=="string"&&t.startsWith("blob:");return new Promise((o,i)=>{if(!t||!a){i(new Error("Invalid file or canvas context"));return}let n=l&&fetch(t).then(c=>c.headers.get("Content-Type")),u=new Image;u.crossOrigin="anonymous";let r=performance.now();u.onload=async()=>{let c,p=await n;p?c=p==="image/svg+xml":typeof t=="string"?c=t.endsWith(".svg")||t.startsWith("data:image/svg+xml"):c=t.type==="image/svg+xml";let d=u.width||u.naturalWidth,m=u.height||u.naturalHeight;if(c){let G=d/m;d>m?(d=4096,m=4096/G):(m=4096,d=4096*G),u.width=d,u.height=m}let g=Math.min(d,m),_=Va.workingSize/g,x=Math.round(d*_),s=Math.round(m*_);Va.measurePerformance&&(console.log("[Processing Mode]"),console.log(`  Original: ${d}\xD7${m}`),console.log(`  Working: ${x}\xD7${s} (${(_*100).toFixed(1)}% scale)`),_<1&&console.log(`  Speedup: ~${Math.round(1/(_*_))}\xD7`)),e.width=d,e.height=m;let f=document.createElement("canvas");f.width=x,f.height=s;let v=f.getContext("2d");v.drawImage(u,0,0,x,s);let h=performance.now(),B=v.getImageData(0,0,x,s).data,b=new Uint8Array(x*s),U=new Uint8Array(x*s),O=0;for(let D=0,G=0;D<B.length;D+=4,G++){let Bt=B[D+3]===0?0:1;b[G]=Bt,O+=Bt}let E=[],Z=[];for(let D=0;D<s;D++)for(let G=0;G<x;G++){let $=D*x+G;if(!b[$])continue;let Bt=!1;G===0||G===x-1||D===0||D===s-1?Bt=!0:Bt=!b[$-1]||!b[$+1]||!b[$-x]||!b[$+x]||!b[$-x-1]||!b[$-x+1]||!b[$+x-1]||!b[$+x+1],Bt?(U[$]=1,E.push($)):Z.push($)}Va.measurePerformance&&(console.log(`[Mask Building] Time: ${(performance.now()-h).toFixed(2)}ms`),console.log(`  Shape pixels: ${O} / ${x*s} (${(O/(x*s)*100).toFixed(1)}%)`),console.log(`  Interior pixels: ${Z.length}`),console.log(`  Boundary pixels: ${E.length}`));let mt=y0(b,U,new Uint32Array(Z),new Uint32Array(E),x,s),Be=performance.now(),ue=_0(mt,b,U,x,s);Va.measurePerformance&&console.log(`[Poisson Solve] Time: ${(performance.now()-Be).toFixed(2)}ms`);let w=0,gt;for(let D=0;D<Z.length;D++){let G=Z[D];ue[G]>w&&(w=ue[G])}let aa=document.createElement("canvas");aa.width=x,aa.height=s;let ii=aa.getContext("2d"),Jt=ii.createImageData(x,s);for(let D=0;D<s;D++)for(let G=0;G<x;G++){let $=D*x+G,Bt=$*4;if(!b[$])Jt.data[Bt]=255,Jt.data[Bt+1]=255,Jt.data[Bt+2]=255,Jt.data[Bt+3]=0;else{let ol=255*(1-ue[$]/w);Jt.data[Bt]=ol,Jt.data[Bt+1]=ol,Jt.data[Bt+2]=ol,Jt.data[Bt+3]=255}}ii.putImageData(Jt,0,0),a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(aa,0,0,x,s,0,0,d,m);let Gt=a.getImageData(0,0,d,m),ll=document.createElement("canvas");ll.width=d,ll.height=m;let Ra=ll.getContext("2d");Ra.drawImage(u,0,0,d,m);let ni=Ra.getImageData(0,0,d,m);for(let D=0;D<Gt.data.length;D+=4){let G=ni.data[D+3],$=Gt.data[D+3];G===0?(Gt.data[D]=255,Gt.data[D+1]=0):(Gt.data[D]=$===0?0:Gt.data[D],Gt.data[D+1]=G),Gt.data[D+2]=255,Gt.data[D+3]=255}a.putImageData(Gt,0,0),gt=Gt,e.toBlob(D=>{if(!D){i(new Error("Failed to create PNG blob"));return}if(Va.measurePerformance){let G=performance.now()-r;if(console.log(`[Total Processing Time] ${G.toFixed(2)}ms`),_<1){let $=G*Math.pow(d*m/(x*s),1.5);console.log(`[Estimated time at full resolution] ~${$.toFixed(0)}ms`),console.log(`[Time saved] ~${($-G).toFixed(0)}ms (${Math.round($/G)}\xD7 faster)`)}}o({imageData:gt,pngBlob:D})},"image/png")},u.onerror=()=>i(new Error("Failed to load image")),u.src=typeof t=="string"?t:URL.createObjectURL(t)})}function y0(t,e,a,l,o,i){let n=a.length,u=new Int32Array(n*4);for(let r=0;r<n;r++){let c=a[r],p=c%o,d=Math.floor(c/o);u[r*4+0]=p<o-1&&t[c+1]?c+1:-1,u[r*4+1]=p>0&&t[c-1]?c-1:-1,u[r*4+2]=d>0&&t[c-o]?c-o:-1,u[r*4+3]=d<i-1&&t[c+o]?c+o:-1}return{interiorPixels:a,boundaryPixels:l,pixelCount:n,neighborIndices:u}}function _0(t,e,a,l,o){let i=Va.iterations,n=.01,u=new Float32Array(l*o),{interiorPixels:r,neighborIndices:c,pixelCount:p}=t,d=performance.now(),m=1.9,g=[],A=[];for(let _=0;_<p;_++){let x=r[_],s=x%l,f=Math.floor(x/l);(s+f)%2===0?g.push(_):A.push(_)}for(let _=0;_<i;_++){for(let x of g){let s=r[x],f=c[x*4+0],v=c[x*4+1],h=c[x*4+2],C=c[x*4+3],B=0;f>=0&&(B+=u[f]),v>=0&&(B+=u[v]),h>=0&&(B+=u[h]),C>=0&&(B+=u[C]);let b=(n+B)/4;u[s]=m*b+(1-m)*u[s]}for(let x of A){let s=r[x],f=c[x*4+0],v=c[x*4+1],h=c[x*4+2],C=c[x*4+3],B=0;f>=0&&(B+=u[f]),v>=0&&(B+=u[v]),h>=0&&(B+=u[h]),C>=0&&(B+=u[C]);let b=(n+B)/4;u[s]=m*b+(1-m)*u[s]}}if(Va.measurePerformance){let _=performance.now()-d;console.log(`[Optimized Poisson Solver (SOR \u03C9=${m})]`),console.log(`  Working size: ${l}\xD7${o}`),console.log(`  Iterations: ${i}`),console.log(`  Time: ${_.toFixed(2)}ms`),console.log(`  Interior pixels processed: ${p}`),console.log(`  Speed: ${(i*p/(_*1e3)).toFixed(2)} Mpixels/sec`)}return u}var h0,Va,b0,$s=R(()=>{j();h0=`#version 300 es
precision mediump float;

uniform sampler2D u_image;

uniform vec2 u_resolution;
uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorTint;

uniform float u_softness;
uniform float u_repetition;
uniform float u_shiftRed;
uniform float u_shiftBlue;
uniform float u_distortion;
uniform float u_contour;
uniform float u_angle;

uniform float u_shape;
uniform bool u_isImage;

in vec2 v_objectUV;
in vec2 v_responsiveUV;
in vec2 v_responsiveBoxGivenSize;
in vec2 v_imageUV;

out vec4 fragColor;

${M}
${X}
${Vt}

float getColorChanges(float c1, float c2, float stripe_p, vec3 w, float blur, float bump, float tint) {

  float ch = mix(c2, c1, smoothstep(.0, 2. * blur, stripe_p));

  float border = w[0];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  if (u_isImage == true) {
    bump = smoothstep(.2, .8, bump);
  }
  border = w[0] + .4 * (1. - bump) * w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + .5 * (1. - bump) * w[1];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  float gradient_t = (stripe_p - w[0] - w[1]) / w[2];
  float gradient = mix(c1, c2, smoothstep(0., 1., gradient_t));
  ch = mix(ch, gradient, smoothstep(border, border + .5 * blur, stripe_p));

  // Tint color is applied with color burn blending
  ch = mix(ch, 1. - min(1., (1. - ch) / max(tint, 0.0001)), u_colorTint.a);
  return ch;
}

float getImgFrame(vec2 uv, float th) {
  float frame = 1.;
  frame *= smoothstep(0., th, uv.y);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.y);
  frame *= smoothstep(0., th, uv.x);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.x);
  return frame;
}

float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;

  float w1 = 1.0, w2 = 2.0, w4 = 4.0;
  float norm = 16.0;
  float sum = w4 * centerSample;

  sum += w2 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).r;

  sum += w1 * textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).r;

  return sum / norm;
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

void main() {

  const float firstFrameOffset = 2.8;
  float t = .3 * (u_time + firstFrameOffset);

  vec2 uv = v_imageUV;
  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec4 img = textureGrad(u_image, uv, dudx, dudy);

  if (u_isImage == false) {
    uv = v_objectUV + .5;
    uv.y = 1. - uv.y;
  }

  float cycleWidth = u_repetition;
  float edge = 0.;
  float contOffset = 1.;

  vec2 rotatedUV = uv - vec2(.5);
  float angle = (-u_angle + 70.) * PI / 180.;
  float cosA = cos(angle);
  float sinA = sin(angle);
  rotatedUV = vec2(
  rotatedUV.x * cosA - rotatedUV.y * sinA,
  rotatedUV.x * sinA + rotatedUV.y * cosA
  ) + vec2(.5);

  // u_contour is applied in 2 separate ranges:
  // - 0 to .4 sets the edge hardness, saturated above .4 (both branches below)
  // - .5 to 1 warps the stripes direction along the edges, inactive below .5 (see u_contour range 2)
  if (u_isImage == true) {
    float edgeRaw = img.r;
    edge = blurEdge3x3(u_image, uv, dudx, dudy, 6., edgeRaw);
    edge = pow(edge, 1.6);
    edge *= mix(0.0, 1.0, smoothstep(0.0, 0.4, u_contour));
  } else {
    if (u_shape < 1.) {
      // full-fill on canvas
      vec2 borderUV = v_responsiveUV + .5;
      float ratio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
      vec2 mask = min(borderUV, 1. - borderUV);
      vec2 pixel_thickness = min(250. / v_responsiveBoxGivenSize, vec2(.5));
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);

      uv = v_responsiveUV;
      if (ratio > 1.) {
        uv.y /= ratio;
      } else {
        uv.x *= ratio;
      }
      uv += .5;
      uv.y = 1. - uv.y;

      cycleWidth *= 2.;
      contOffset = 1.5;

    } else if (u_shape < 2.) {
      // circle
      vec2 shapeUV = uv - .5;
      shapeUV *= .67;
      edge = pow(clamp(3. * length(shapeUV), 0., 1.), 18.);
    } else if (u_shape < 3.) {
      // daisy
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.68;

      float r = length(shapeUV) * 2.;
      float a = atan(shapeUV.y, shapeUV.x) + .2;
      r *= (1. + .05 * sin(3. * a + 2. * t));
      float f = abs(cos(a * 3.));
      edge = smoothstep(f, f + .7, r);
      edge *= edge;

      uv *= .8;
      cycleWidth *= 1.6;

    } else if (u_shape < 4.) {
      // diamond
      vec2 shapeUV = uv - .5;
      shapeUV = rotate(shapeUV, .25 * PI);
      shapeUV *= 1.42;
      shapeUV += .5;
      vec2 mask = min(shapeUV, 1. - shapeUV);
      vec2 pixel_thickness = vec2(.15);
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 5.) {
      // metaballs
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.3;
      edge = 0.;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float speed = 1.5 + 2./3. * sin(fi * 12.345);
        float angle = -fi * 1.5;
        vec2 dir1 = vec2(cos(angle), sin(angle));
        vec2 dir2 = vec2(cos(angle + 1.57), sin(angle + 1.));
        vec2 traj = .4 * (dir1 * sin(t * speed + fi * 1.23) + dir2 * cos(t * (speed * 0.7) + fi * 2.17));
        float d = length(shapeUV + traj);
        edge += pow(1.0 - clamp(d, 0.0, 1.0), 4.0);
      }
      edge = 1. - smoothstep(.65, .9, edge);
      edge = pow(edge, 4.);
    }

    edge = mix(smoothstep(.9 - 2. * fwidth(edge), .9, edge), edge, smoothstep(0.0, 0.4, u_contour));

  }

  float opacity = 0.;
  if (u_isImage == true) {
    opacity = img.g;
    float frame = getImgFrame(v_imageUV, 0.);
    opacity *= frame;
  } else {
    opacity = 1. - smoothstep(.9 - 2. * fwidth(edge), .9, edge);
    if (u_shape < 2.) {
      edge = 1.2 * edge;
    } else if (u_shape < 5.) {
      edge = 1.8 * pow(edge, 1.5);
    }
  }

  float diagBLtoTR = rotatedUV.x - rotatedUV.y;
  float diagTLtoBR = rotatedUV.x + rotatedUV.y;

  vec3 color = vec3(0.);
  vec3 color1 = vec3(.98, 0.98, 1.);
  vec3 color2 = vec3(.1, .1, .1 + .1 * smoothstep(.7, 1.3, diagTLtoBR));

  vec2 grad_uv = uv - .5;

  float dist = length(grad_uv + vec2(0., .2 * diagBLtoTR));
  grad_uv = rotate(grad_uv, (.25 - .2 * diagBLtoTR) * PI);
  float direction = grad_uv.x;

  float bump = pow(1.8 * dist, 1.2);
  bump = 1. - bump;
  bump *= pow(uv.y, .3);


  float thin_strip_1_ratio = .12 / cycleWidth * (1. - .4 * bump);
  float thin_strip_2_ratio = .07 / cycleWidth * (1. + .4 * bump);
  float wide_strip_ratio = (1. - thin_strip_1_ratio - thin_strip_2_ratio);

  float thin_strip_1_width = cycleWidth * thin_strip_1_ratio;
  float thin_strip_2_width = cycleWidth * thin_strip_2_ratio;

  float noise = snoise(uv - t);

  edge += (1. - edge) * u_distortion * noise;

  direction += diagBLtoTR;
  float contour = 0.;
  direction -= 2. * noise * diagBLtoTR * (smoothstep(0., 1., edge) * (1.0 - smoothstep(0., 1., edge)));
  // u_contour range 2
  direction *= mix(1., 1. - edge, smoothstep(.5, 1., u_contour));
  direction -= 1.7 * edge * smoothstep(.5, 1., u_contour);
  direction += .2 * pow(u_contour, 4.) * (1.0 - smoothstep(0., 1., edge));

  bump *= clamp(pow(uv.y, .1), .3, 1.);
  direction *= (.1 + (1.1 - edge) * bump);

  direction *= (.4 + .6 * (1.0 - smoothstep(.5, 1., edge)));
  direction += .18 * (smoothstep(.1, .2, uv.y) * (1.0 - smoothstep(.2, .4, uv.y)));
  direction += .03 * (smoothstep(.1, .2, 1. - uv.y) * (1.0 - smoothstep(.2, .4, 1. - uv.y)));

  direction *= (.5 + .5 * pow(uv.y, 2.));
  direction *= cycleWidth;
  direction -= t;


  float colorDispersion = (1. - bump);
  colorDispersion = clamp(colorDispersion, 0., 1.);
  float dispersionRed = colorDispersion;
  dispersionRed += .03 * bump * noise;
  dispersionRed += 5. * (smoothstep(-.1, .2, uv.y) * (1.0 - smoothstep(.1, .5, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, 1., bump)));
  dispersionRed -= diagBLtoTR;

  float dispersionBlue = colorDispersion;
  dispersionBlue *= 1.3;
  dispersionBlue += (smoothstep(0., .4, uv.y) * (1.0 - smoothstep(.1, .8, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, .8, bump)));
  dispersionBlue -= .2 * edge;

  dispersionRed *= (u_shiftRed / 20.);
  dispersionBlue *= (u_shiftBlue / 20.);

  float blur = 0.;
  float rExtraBlur = 0.;
  float gExtraBlur = 0.;
  if (u_isImage == true) {
    float softness = 0.05 * u_softness;
    blur = softness + .5 * smoothstep(1., 10., u_repetition) * smoothstep(.0, 1., edge);
    float smallCanvasT = 1.0 - smoothstep(100., 500., min(u_resolution.x, u_resolution.y));
    blur += smallCanvasT * smoothstep(.0, 1., edge);
    rExtraBlur = softness * (0.05 + .1 * (u_shiftRed / 20.) * bump);
    gExtraBlur = softness * 0.05 / max(0.001, abs(1. - diagBLtoTR));
  } else {
    blur = u_softness / 15. + .3 * contour;
  }

  vec3 w = vec3(thin_strip_1_width, thin_strip_2_width, wide_strip_ratio);
  w[1] -= .02 * smoothstep(.0, 1., edge + bump);
  float stripe_r = fract(direction + dispersionRed);
  float r = getColorChanges(color1.r, color2.r, stripe_r, w, blur + fwidth(stripe_r) + rExtraBlur, bump, u_colorTint.r);
  float stripe_g = fract(direction);
  float g = getColorChanges(color1.g, color2.g, stripe_g, w, blur + fwidth(stripe_g) + gExtraBlur, bump, u_colorTint.g);
  float stripe_b = fract(direction - dispersionBlue);
  float b = getColorChanges(color1.b, color2.b, stripe_b, w, blur + fwidth(stripe_b), bump, u_colorTint.b);

  color = vec3(r, g, b);
  color *= opacity;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${nt}

  fragColor = vec4(color, opacity);
}
`,Va={measurePerformance:!1,workingSize:512,iterations:40};b0={none:0,circle:1,daisy:2,diamond:3,metaballs:4}});var S0,A0,C0,tf=R(()=>{j();S0=`#version 300 es
precision mediump float;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;
uniform float u_radius;
uniform float u_contrast;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_size;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_grainSize;
uniform float u_grid;
uniform bool u_originalColors;
uniform bool u_inverted;
uniform float u_type;

in vec2 v_imageUV;

out vec4 fragColor;

${M}
${X}
${ht}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

float getCircle(vec2 uv, float r, float baseR) {
  r = mix(.25 * baseR, 0., r);
  float d = length(uv - .5);
  float aa = fwidth(d);
  return 1. - smoothstep(r - aa, r + aa, d);
}

float getCell(vec2 uv) {
  float insideX = step(0.0, uv.x) * (1.0 - step(1.0, uv.x));
  float insideY = step(0.0, uv.y) * (1.0 - step(1.0, uv.y));
  return insideX * insideY;
}

float getCircleWithHole(vec2 uv, float r, float baseR) {
  float cell = getCell(uv);

  r = mix(.75 * baseR, 0., r);
  float rMod = mod(r, .5);

  float d = length(uv - .5);
  float aa = fwidth(d);
  float circle = 1. - smoothstep(rMod - aa, rMod + aa, d);
  if (r < .5) {
    return circle;
  } else {
    return cell - circle;
  }
}

float getGooeyBall(vec2 uv, float r, float baseR) {
  float d = length(uv - .5);
  float sizeRadius = .3;
  if (u_grid == 1.) {
    sizeRadius = .42;
  }
  sizeRadius = mix(sizeRadius * baseR, 0., r);
  d = 1. - sst(0., sizeRadius, d);

  d = pow(d, 2. + baseR);
  return d;
}

float getSoftBall(vec2 uv, float r, float baseR) {
  float d = length(uv - .5);
  float sizeRadius = clamp(baseR, 0., 1.);
  sizeRadius = mix(.5 * sizeRadius, 0., r);
  d = 1. - lst(0., sizeRadius, d);
  float powRadius = 1. - lst(0., 2., baseR);
  d = pow(d, 4. + 3. * powRadius);
  return d;
}

float getUvFrame(vec2 uv, vec2 pad) {
  float aa = 0.0001;

  float left   = smoothstep(-pad.x, -pad.x + aa, uv.x);
  float right  = smoothstep(1.0 + pad.x, 1.0 + pad.x - aa, uv.x);
  float bottom = smoothstep(-pad.y, -pad.y + aa, uv.y);
  float top    = smoothstep(1.0 + pad.y, 1.0 + pad.y - aa, uv.y);

  return left * right * bottom * top;
}

float sigmoid(float x, float k) {
  return 1.0 / (1.0 + exp(-k * (x - 0.5)));
}

float getLumAtPx(vec2 uv, float contrast) {
  vec4 tex = texture(u_image, uv);
  vec3 color = vec3(
  sigmoid(tex.r, contrast),
  sigmoid(tex.g, contrast),
  sigmoid(tex.b, contrast)
  );
  float lum = dot(vec3(0.2126, 0.7152, 0.0722), color);
  lum = mix(1., lum, tex.a);
  lum = u_inverted ? (1. - lum) : lum;
  return lum;
}

float getLumBall(vec2 p, vec2 pad, vec2 inCellOffset, float contrast, float baseR, float stepSize, out vec4 ballColor) {
  p += inCellOffset;
  vec2 uv_i = floor(p);
  vec2 uv_f = fract(p);
  vec2 samplingUV = (uv_i + .5 - inCellOffset) * pad + vec2(.5);
  float outOfFrame = getUvFrame(samplingUV, pad * stepSize);

  float lum = getLumAtPx(samplingUV, contrast);
  ballColor = texture(u_image, samplingUV);
  ballColor.rgb *= ballColor.a;
  ballColor *= outOfFrame;

  float ball = 0.;
  if (u_type == 0.) {
    // classic
    ball = getCircle(uv_f, lum, baseR);
  } else if (u_type == 1.) {
    // gooey
    ball = getGooeyBall(uv_f, lum, baseR);
  } else if (u_type == 2.) {
    // holes
    ball = getCircleWithHole(uv_f, lum, baseR);
  } else if (u_type == 3.) {
    // soft
    ball = getSoftBall(uv_f, lum, baseR);
  }

  return ball * outOfFrame;
}


void main() {

  float stepMultiplier = 1.;
  if (u_type == 0.) {
    // classic
    stepMultiplier = 2.;
  } else if (u_type == 1. || u_type == 3.) {
    // gooey & soft
    stepMultiplier = 6.;
  }

  float cellsPerSide = mix(300., 7., pow(u_size, .7));
  cellsPerSide /= stepMultiplier;
  float cellSizeY = 1. / cellsPerSide;
  vec2 pad = cellSizeY * vec2(1. / u_imageAspectRatio, 1.);
  if (u_type == 1. && u_grid == 1.) {
    // gooey diagonal grid works differently
    pad *= .7;
  }

  vec2 uv = v_imageUV;
  uv -= vec2(.5);
  uv /= pad;

  float contrast = mix(0., 15., pow(u_contrast, 1.5));
  float baseRadius = u_radius;
  if (u_originalColors == true) {
    contrast = mix(.1, 4., pow(u_contrast, 2.));
    baseRadius = 2. * pow(.5 * u_radius, .3);
  }

  float totalShape = 0.;
  vec3 totalColor = vec3(0.);
  float totalOpacity = 0.;

  vec4 ballColor;
  float shape;
  float stepSize = 1. / stepMultiplier;
  for (float x = -0.5; x < 0.5; x += stepSize) {
    for (float y = -0.5; y < 0.5; y += stepSize) {
      vec2 offset = vec2(x, y);

      if (u_grid == 1.) {
        float rowIndex = floor((y + .5) / stepSize);
        float colIndex = floor((x + .5) / stepSize);
        if (stepSize == 1.) {
          rowIndex = floor(uv.y + y + 1.);
          if (u_type == 1.) {
            colIndex = floor(uv.x + x + 1.);
          }
        }
        if (u_type == 1.) {
          if (mod(rowIndex + colIndex, 2.) == 1.) {
            continue;
          }
        } else {
          if (mod(rowIndex, 2.) == 1.) {
            offset.x += .5 * stepSize;
          }
        }
      }

      shape = getLumBall(uv, pad, offset, contrast, baseRadius, stepSize, ballColor);
      totalColor   += ballColor.rgb * shape;
      totalShape   += shape;
      totalOpacity += shape;
    }
  }

  const float eps = 1e-4;

  totalColor /= max(totalShape, eps);
  totalOpacity /= max(totalShape, eps);

  float finalShape = 0.;
  if (u_type == 0.) {
    finalShape = min(1., totalShape);
  } else if (u_type == 1.) {
    float aa = fwidth(totalShape);
    float th = .5;
    finalShape = smoothstep(th - aa, th + aa, totalShape);
  } else if (u_type == 2.) {
    finalShape = min(1., totalShape);
  } else if (u_type == 3.) {
    finalShape = totalShape;
  }

  vec2 grainSize = mix(2000., 200., u_grainSize) * vec2(1., 1. / u_imageAspectRatio);
  vec2 grainUV = v_imageUV - .5;
  grainUV *= grainSize;
  grainUV += .5;
  if (u_grainMixer > 0.) {
    float grain = valueNoise(grainUV);
    grain = smoothstep(.55, .7 + .2 * u_grainMixer, grain);
    grain *= u_grainMixer;
    finalShape = mix(finalShape, 0., grain);
  }

  vec3 color = vec3(0.);
  float opacity = 0.;

  if (u_originalColors == true) {
    color = totalColor * finalShape;
    opacity = totalOpacity * finalShape;

    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    color = color + bgColor * (1. - opacity);
    opacity = opacity + u_colorBack.a * (1. - opacity);
  } else {
    vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
    float fgOpacity = u_colorFront.a;
    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    float bgOpacity = u_colorBack.a;

    color = fgColor * finalShape;
    opacity = fgOpacity * finalShape;
    color += bgColor * (1. - opacity);
    opacity += bgOpacity * (1. - opacity);
  }

  if (u_grainOverlay > 0.) {
    float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grainOverlay = pow(grainOverlay, 1.3);

    float grainOverlayV = grainOverlay * 2. - 1.;
    vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
    float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
    grainOverlayStrength = pow(grainOverlayStrength, .8);
    color = mix(color, grainOverlayColor, .5 * grainOverlayStrength);

    opacity += .5 * grainOverlayStrength;
  }
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`,A0={classic:0,gooey:1,holes:2,soft:3},C0={square:0,hex:1}});var B0,U0,ef=R(()=>{j();B0=`#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform vec4 u_colorBack;
uniform vec4 u_colorC;
uniform vec4 u_colorM;
uniform vec4 u_colorY;
uniform vec4 u_colorK;
uniform float u_size;
uniform float u_contrast;
uniform float u_grainSize;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_gridNoise;
uniform float u_softness;
uniform float u_floodC;
uniform float u_floodM;
uniform float u_floodY;
uniform float u_floodK;
uniform float u_gainC;
uniform float u_gainM;
uniform float u_gainY;
uniform float u_gainK;
uniform float u_type;
uniform sampler2D u_noiseTexture;

in vec2 v_imageUV;
out vec4 fragColor;

const float shiftC = -.5;
const float shiftM = -.25;
const float shiftY = .2;
const float shiftK = 0.;

// Precomputed sin/cos for rotation angles (15\xB0, 75\xB0, 0\xB0, 45\xB0)
const float cosC = 0.9659258;  const float sinC = 0.2588190;   // 15\xB0
const float cosM = 0.2588190;  const float sinM = 0.9659258;   // 75\xB0
const float cosY = 1.0;        const float sinY = 0.0;         // 0\xB0
const float cosK = 0.7071068;  const float sinK = 0.7071068;   // 45\xB0

${M}

vec2 randomRG(vec2 p) {
  vec2 uv = floor(p) / 100. + .5;
  return texture(u_noiseTexture, fract(uv)).rg;
}
vec3 hash23(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.3183099, 0.3678794, 0.3141592)) + 0.1;
  p3 += dot(p3, p3.yzx + 19.19);
  return fract(vec3(p3.x * p3.y, p3.y * p3.z, p3.z * p3.x));
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

vec3 valueNoise3(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  vec3 a = hash23(i);
  vec3 b = hash23(i + vec2(1.0, 0.0));
  vec3 c = hash23(i + vec2(0.0, 1.0));
  vec3 d = hash23(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec3 x1 = mix(a, b, u.x);
  vec3 x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float getUvFrame(vec2 uv, vec2 pad) {
  float left   = smoothstep(-pad.x, 0., uv.x);
  float right  = smoothstep(1. + pad.x, 1., uv.x);
  float bottom = smoothstep(-pad.y, 0., uv.y);
  float top    = smoothstep(1. + pad.y, 1., uv.y);

  return left * right * bottom * top;
}

vec4 RGBAtoCMYK(vec4 rgba) {
  float k = 1. - max(max(rgba.r, rgba.g), rgba.b);
  float denom = 1. - k;
  vec3 cmy = vec3(0.);
  if (denom > 1e-5) {
    cmy = (1. - rgba.rgb - vec3(k)) / denom;
  }
  return vec4(cmy, k) * rgba.a;
}

vec3 applyContrast(vec3 rgb) {
  return clamp((rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
}

// Single-component CMYK extractors with contrast built-in, alpha-aware
float getCyan(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.r) / maxRGB : 0.) * rgba.a;
}
float getMagenta(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.g) / maxRGB : 0.) * rgba.a;
}
float getYellow(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.b) / maxRGB : 0.) * rgba.a;
}
float getBlack(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  return (1. - max(max(c.r, c.g), c.b)) * rgba.a;
}

vec2 cellCenterPos(vec2 uv, vec2 cellOffset, float channelIdx) {
  vec2 cellCenter = floor(uv) + .5 + cellOffset;
  return cellCenter + (randomRG(cellCenter + channelIdx * 50.) - .5) * u_gridNoise;
}

vec2 gridToImageUV(vec2 cellCenter, float cosA, float sinA, float shift, vec2 pad) {
  vec2 uvGrid = mat2(cosA, -sinA, sinA, cosA) * (cellCenter - shift);
  return uvGrid * pad + 0.5;
}

void colorMask(vec2 pos, vec2 cellCenter, float rad, float transparency, float grain, float channelAddon, float channelgain, float generalComp, bool isJoined, inout float outMask) {
  float dist = length(pos - cellCenter);

  float radius = rad;
  radius *= (1. + generalComp);
  radius += (.15 + channelgain * radius);
  radius = max(0., radius);
  radius = mix(0., radius, transparency);
  radius += channelAddon;
  radius *= (1. - grain);

  float mask = 1. - sst(0., radius, dist);
  if (isJoined) {
    // ink or sharp (joined)
    mask = pow(mask, 1.2);
  } else {
    // dots (separate)
    mask = sst(.5 - .5 * u_softness, .51 + .49 * u_softness, mask);
  }

  mask *= mix(1., mix(.5, 1., 1.5 * radius), u_softness);
  outMask += mask;
}

vec3 applyInk(vec3 paper, vec3 inkColor, float cov) {
  vec3 inkEffect = mix(vec3(1.0), inkColor, clamp(cov, 0.0, 1.0));
  return paper * inkEffect;
}

void main() {
  vec2 uv = v_imageUV;

  float cellsPerSide = mix(400.0, 7.0, pow(u_size, 0.7));
  float cellSizeY = 1.0 / cellsPerSide;
  vec2 pad = cellSizeY * vec2(1.0 / u_imageAspectRatio, 1.0);
  vec2 uvGrid = (uv - .5) / pad;
  float insideImageBox = getUvFrame(uv, pad);

  float generalComp = .1 * u_softness + .1 * u_gridNoise + .1 * (1. - step(0.5, u_type)) * (1.5 - u_softness);

  vec2 uvC = mat2(cosC, sinC, -sinC, cosC) * uvGrid + shiftC;
  vec2 uvM = mat2(cosM, sinM, -sinM, cosM) * uvGrid + shiftM;
  vec2 uvY = mat2(cosY, sinY, -sinY, cosY) * uvGrid + shiftY;
  vec2 uvK = mat2(cosK, sinK, -sinK, cosK) * uvGrid + shiftK;

  vec2 grainSize = mix(2000., 200., u_grainSize) * vec2(1., 1. / u_imageAspectRatio);
  vec2 grainUV = (v_imageUV - .5) * grainSize + .5;
  // shared by the grain mixer and the grain overlay, skip it when neither is on
  vec3 noiseValues = vec3(0.);
  if (u_grainMixer > 0. || u_grainOverlay > 0.) {
    noiseValues = valueNoise3(grainUV);
  }
  float grain = sst(.55, 1., noiseValues.r);
  grain *= u_grainMixer;

  vec4 outMask = vec4(0.);
  bool isJoined = u_type > 0.5;

  if (u_type < 1.5) {
    // dots or ink: per-cell color sampling
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec2 cellOffset = vec2(float(dx), float(dy));

        vec2 cellCenterC = cellCenterPos(uvC, cellOffset, 0.);
        vec4 texC = texture(u_image, gridToImageUV(cellCenterC, cosC, sinC, shiftC, pad));
        colorMask(uvC, cellCenterC, getCyan(texC), insideImageBox * texC.a, grain, u_floodC, u_gainC, generalComp, isJoined, outMask[0]);

        vec2 cellCenterM = cellCenterPos(uvM, cellOffset, 1.);
        vec4 texM = texture(u_image, gridToImageUV(cellCenterM, cosM, sinM, shiftM, pad));
        colorMask(uvM, cellCenterM, getMagenta(texM), insideImageBox * texM.a, grain, u_floodM, u_gainM, generalComp, isJoined, outMask[1]);

        vec2 cellCenterY = cellCenterPos(uvY, cellOffset, 2.);
        vec4 texY = texture(u_image, gridToImageUV(cellCenterY, cosY, sinY, shiftY, pad));
        colorMask(uvY, cellCenterY, getYellow(texY), insideImageBox * texY.a, grain, u_floodY, u_gainY, generalComp, isJoined, outMask[2]);

        vec2 cellCenterK = cellCenterPos(uvK, cellOffset, 3.);
        vec4 texK = texture(u_image, gridToImageUV(cellCenterK, cosK, sinK, shiftK, pad));
        colorMask(uvK, cellCenterK, getBlack(texK), insideImageBox * texK.a, grain, u_floodK, u_gainK, generalComp, isJoined, outMask[3]);
      }
    }
  } else {
    // sharp: direct px color sampling
    vec4 tex = texture(u_image, uv);
    tex.rgb = applyContrast(tex.rgb);
    insideImageBox *= tex.a;
    vec4 cmykOriginal = RGBAtoCMYK(tex);
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec2 cellOffset = vec2(float(dx), float(dy));

        colorMask(uvC, cellCenterPos(uvC, cellOffset, 0.), cmykOriginal.x, insideImageBox, grain, u_floodC, u_gainC, generalComp, isJoined, outMask[0]);
        colorMask(uvM, cellCenterPos(uvM, cellOffset, 1.), cmykOriginal.y, insideImageBox, grain, u_floodM, u_gainM, generalComp, isJoined, outMask[1]);
        colorMask(uvY, cellCenterPos(uvY, cellOffset, 2.), cmykOriginal.z, insideImageBox, grain, u_floodY, u_gainY, generalComp, isJoined, outMask[2]);
        colorMask(uvK, cellCenterPos(uvK, cellOffset, 3.), cmykOriginal.w, insideImageBox, grain, u_floodK, u_gainK, generalComp, isJoined, outMask[3]);
      }
    }
  }

  float shape;

  float C = outMask[0];
  float M = outMask[1];
  float Y = outMask[2];
  float K = outMask[3];

  if (isJoined) {
    // ink or sharp: apply threshold for joined dots
    float th = .5;
    float sLeft = th * u_softness;
    float sRight = (1. - th) * u_softness + .01;
    C = smoothstep(th - sLeft - fwidth(C), th + sRight, C);
    M = smoothstep(th - sLeft - fwidth(M), th + sRight, M);
    Y = smoothstep(th - sLeft - fwidth(Y), th + sRight, Y);
    K = smoothstep(th - sLeft - fwidth(K), th + sRight, K);
  }

  C *= u_colorC.a;
  M *= u_colorM.a;
  Y *= u_colorY.a;
  K *= u_colorK.a;

  vec3 ink = vec3(1.);
  ink = applyInk(ink, u_colorK.rgb, K);
  ink = applyInk(ink, u_colorC.rgb, C);
  ink = applyInk(ink, u_colorM.rgb, M);
  ink = applyInk(ink, u_colorY.rgb, Y);

  shape = clamp(max(max(C, M), max(Y, K)), 0., 1.);

  vec3 color = u_colorBack.rgb * u_colorBack.a;

  float opacity = u_colorBack.a;
  color = mix(color, ink, shape);
  opacity += shape;
  opacity = clamp(opacity, 0., 1.);

  float grainOverlay = mix(noiseValues.g, noiseValues.b, .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  color = mix(color, grainOverlayColor, .5 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`,U0={dots:0,ink:1,sharp:2}});function Na(t){if(Array.isArray(t))return t.length===4?t:t.length===3?[...t,1]:rl;if(typeof t!="string")return rl;let e,a,l,o=1;if(t.startsWith("#"))[e,a,l,o]=z0(t);else if(t.startsWith("rgb")){let i=E0(t);if(i===null)return rl;[e,a,l,o]=i}else if(t.startsWith("hsl")){let i=M0(t);if(i===null)return rl;[e,a,l,o]=w0(i)}else return console.error("Unsupported color format",t),rl;return[pi(e,0,1),pi(a,0,1),pi(l,0,1),pi(o,0,1)]}function z0(t){if(t=t.replace(/^#/,""),(t.length===3||t.length===4)&&(t=t.split("").map(i=>i+i).join("")),t.length===6&&(t=t+"ff"),!/^[0-9a-f]{8}$/i.test(t))return console.warn("Invalid hex color"),rl;let e=parseInt(t.slice(0,2),16)/255,a=parseInt(t.slice(2,4),16)/255,l=parseInt(t.slice(4,6),16)/255,o=parseInt(t.slice(6,8),16)/255;return[e,a,l,o]}function E0(t){let e=t.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i);return e?[parseInt(e[1]??"0")/255,parseInt(e[2]??"0")/255,parseInt(e[3]??"0")/255,e[4]===void 0?1:parseFloat(e[4])]:null}function M0(t){let e=t.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i);return e?[parseInt(e[1]??"0"),parseInt(e[2]??"0"),parseInt(e[3]??"0"),e[4]===void 0?1:parseFloat(e[4])]:null}function w0(t){let[e,a,l,o]=t,i=e/360,n=a/100,u=l/100,r,c,p;if(a===0)r=c=p=u;else{let d=(A,_,x)=>(x<0&&(x+=1),x>1&&(x-=1),x<.16666666666666666?A+(_-A)*6*x:x<.5?_:x<.6666666666666666?A+(_-A)*(.6666666666666666-x)*6:A),m=u<.5?u*(1+n):u+n-u*n,g=2*u-m;r=d(g,m,i+1/3),c=d(g,m,i),p=d(g,m,i-1/3)}return[r,c,p,o]}var pi,rl,af=R(()=>{pi=(t,e,a)=>Math.min(Math.max(t,e),a),rl=[.5,.5,.5,1]});function _u(){if(typeof window>"u")return;let t=new Image;return t.src=O0,t}var O0,lf=R(()=>{O0="data:image/png;base64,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"});var bu,of=R(()=>{bu="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="});var vi=R(()=>{Fs();is();us();rs();Ls();cs();Xs();ss();fs();js();ms();Zs();ds();ps();Ks();vs();Is();gs();hs();xs();ys();_s();bs();Js();Ws();Ps();As();Bs();$s();tf();ef();Us();af();lf();of()});function nf(t){let e=cl.useRef(void 0),a=cl.useCallback(l=>{let o=t.map(i=>{if(i!=null){if(typeof i=="function"){let n=i,u=n(l);return typeof u=="function"?u:()=>{n(null)}}return i.current=l,()=>{i.current=null}}});return()=>{o.forEach(i=>i?.())}},t);return cl.useMemo(()=>t.every(l=>l==null)?null:l=>{e.current&&(e.current(),e.current=void 0),l!=null&&(e.current=a(l))},t)}var cl,uf=R(()=>{cl=Ve(oa(),1)});function Su(t){if(t.naturalWidth<1024&&t.naturalHeight<1024){if(t.naturalWidth<1||t.naturalHeight<1)return;let e=t.naturalWidth/t.naturalHeight;t.width=Math.round(e>1?1024*e:1024),t.height=Math.round(e>1?1024:1024/e)}}var rf=R(()=>{});var sf=Ue(gi=>{"use strict";var T0=Symbol.for("react.transitional.element"),R0=Symbol.for("react.fragment");function cf(t,e,a){var l=null;if(a!==void 0&&(l=""+a),e.key!==void 0&&(l=""+e.key),"key"in e){a={};for(var o in e)o!=="key"&&(a[o]=e[o])}else a=e;return e=a.ref,{$$typeof:T0,type:t,key:l,ref:e!==void 0?e:null,props:a}}gi.Fragment=R0;gi.jsx=cf;gi.jsxs=cf});var hi=Ue((wy,ff)=>{"use strict";ff.exports=sf()});async function mf(t){let e={},a=[],l=i=>{try{return i.startsWith("/")||new URL(i),!0}catch{return!1}},o=i=>{try{return i.startsWith("/")?!1:new URL(i,window.location.origin).origin!==window.location.origin}catch{return!1}};return Object.entries(t).forEach(([i,n])=>{if(typeof n=="string"){let u=n||bu;if(!l(u)){console.warn(`Uniform "${i}" has invalid URL "${u}". Skipping image loading.`);return}let r=new Promise((c,p)=>{let d=new Image;o(u)&&(d.crossOrigin="anonymous"),d.onload=()=>{Su(d),e[i]=d,c()},d.onerror=()=>{console.error(`Could not set uniforms. Failed to load image at ${u}`),p()},d.src=u});a.push(r)}else if(n instanceof HTMLImageElement){let u=n.decode().then(()=>{Su(n),e[i]=n});a.push(u)}else e[i]=n}),await Promise.all(a),e}var kt,df,ao,Au=R(()=>{"use client";kt=Ve(oa(),1);vi();uf();rf();df=Ve(hi(),1);ao=(0,kt.forwardRef)(function({fragmentShader:e,uniforms:a,webGlContextAttributes:l,speed:o=0,frame:i=0,width:n,height:u,minPixelRatio:r,maxPixelCount:c,mipmaps:p,style:d,...m},g){let[A,_]=(0,kt.useState)(!1),x=(0,kt.useRef)(null),s=(0,kt.useRef)(null),f=(0,kt.useRef)(l);(0,kt.useEffect)(()=>((async()=>{let C=await mf(a);x.current&&!s.current&&(s.current=new eo(x.current,e,C,f.current,o,i,r,c,p),_(!0))})(),()=>{s.current?.dispose(),s.current=null}),[e]),(0,kt.useEffect)(()=>{let h=!1;return(async()=>{let B=await mf(a);h||s.current?.setUniforms(B)})(),()=>{h=!0}},[a,A]),(0,kt.useEffect)(()=>{s.current?.setSpeed(o)},[o,A]),(0,kt.useEffect)(()=>{s.current?.setMaxPixelCount(c)},[c,A]),(0,kt.useEffect)(()=>{s.current?.setMinPixelRatio(r)},[r,A]),(0,kt.useEffect)(()=>{s.current?.setFrame(i)},[i,A]);let v=nf([x,g]);return(0,df.jsx)("div",{ref:v,style:n!==void 0||u!==void 0?{width:typeof n=="string"&&isNaN(+n)===!1?+n:n,height:typeof u=="string"&&isNaN(+u)===!1?+u:u,...d}:d,...m})});ao.displayName="ShaderMount"});function xi(t,e){if(Object.keys(t).length!==Object.keys(e).length)return!1;for(let a in t){if(a==="colors"){let l=Array.isArray(t.colors),o=Array.isArray(e.colors);if(!l||!o){if(Object.is(t.colors,e.colors)===!1)return!1;continue}if(t.colors?.length!==e.colors?.length||!t.colors?.every((i,n)=>i===e.colors?.[n]))return!1;continue}if(Object.is(t[a],e[a])===!1)return!1}return!0}var Cu=R(()=>{});var pf,vf,Mt,D0,V0,N0,ky,gf,hf=R(()=>{pf=Ve(oa(),1);Au();Cu();vi();vf=Ve(hi(),1),Mt={name:"Default",params:{..._e,speed:1,frame:0,colors:["#e0eaff","#241d9a","#f75092","#9f50d3"],distortion:.8,swirl:.1,grainMixer:0,grainOverlay:0}},D0={name:"Purple",params:{..._e,speed:.6,frame:0,colors:["#aaa7d7","#3c2b8e"],distortion:1,swirl:1,grainMixer:0,grainOverlay:0}},V0={name:"Beach",params:{..._e,speed:.1,frame:0,colors:["#bcecf6","#00aaff","#00f7ff","#ffd447"],distortion:.8,swirl:.35,grainMixer:0,grainOverlay:0}},N0={name:"Ink",params:{..._e,speed:1,frame:0,colors:["#ffffff","#000000"],distortion:1,swirl:.2,rotation:90,grainMixer:0,grainOverlay:0}},ky=[Mt,N0,D0,V0],gf=(0,pf.memo)(function({speed:e=Mt.params.speed,frame:a=Mt.params.frame,colors:l=Mt.params.colors,distortion:o=Mt.params.distortion,swirl:i=Mt.params.swirl,grainMixer:n=Mt.params.grainMixer,grainOverlay:u=Mt.params.grainOverlay,fit:r=Mt.params.fit,rotation:c=Mt.params.rotation,scale:p=Mt.params.scale,originX:d=Mt.params.originX,originY:m=Mt.params.originY,offsetX:g=Mt.params.offsetX,offsetY:A=Mt.params.offsetY,worldWidth:_=Mt.params.worldWidth,worldHeight:x=Mt.params.worldHeight,...s}){let f={u_colors:l.map(Na),u_colorsCount:l.length,u_distortion:o,u_swirl:i,u_grainMixer:n,u_grainOverlay:u,u_fit:to[r],u_rotation:c,u_scale:p,u_offsetX:g,u_offsetY:A,u_originX:d,u_originY:m,u_worldWidth:_,u_worldHeight:x};return(0,vf.jsx)(ao,{...s,speed:e,frame:a,fragmentShader:$n,uniforms:f})},xi)});var xf,yf,dt,G0,Q0,k0,Ly,_f,bf=R(()=>{xf=Ve(oa(),1);Au();Cu();vi();yf=Ve(hi(),1),dt={name:"Default",params:{..._e,offsetX:0,offsetY:-.55,colorBack:"#000000",colorBloom:"#0000ff",colors:["#a600ff6e","#6200fff0","#ffffff","#33fff5"],density:.3,spotty:.3,midIntensity:.4,midSize:.2,intensity:.8,bloom:.4,speed:.75,frame:0}},G0={name:"Warp",params:{..._e,colorBack:"#000000",colorBloom:"#222288",colors:["#ff47d4","#ff8c00","#ffffff"],density:.45,spotty:.15,midIntensity:.4,midSize:.33,intensity:.79,bloom:.4,speed:2,frame:0}},Q0={name:"Linear",params:{..._e,offsetX:.2,offsetY:-.8,colorBack:"#000000",colorBloom:"#eeeeee",colors:["#ffffff1f","#ffffff3d","#ffffff29"],density:.41,spotty:.25,midSize:.1,midIntensity:.75,intensity:.79,bloom:1,speed:.5,frame:0}},k0={name:"Ether",params:{..._e,offsetX:-.6,colorBack:"#090f1d",colorBloom:"#ffffff",colors:["#148effa6","#c4dffebe","#232a47"],density:.03,spotty:.77,midSize:.1,midIntensity:.6,intensity:.6,bloom:.6,speed:1,frame:0}},Ly=[dt,G0,Q0,k0],_f=(0,xf.memo)(function({speed:e=dt.params.speed,frame:a=dt.params.frame,colorBloom:l=dt.params.colorBloom,colorBack:o=dt.params.colorBack,colors:i=dt.params.colors,density:n=dt.params.density,spotty:u=dt.params.spotty,midIntensity:r=dt.params.midIntensity,midSize:c=dt.params.midSize,intensity:p=dt.params.intensity,bloom:d=dt.params.bloom,fit:m=dt.params.fit,scale:g=dt.params.scale,rotation:A=dt.params.rotation,originX:_=dt.params.originX,originY:x=dt.params.originY,offsetX:s=dt.params.offsetX,offsetY:f=dt.params.offsetY,worldWidth:v=dt.params.worldWidth,worldHeight:h=dt.params.worldHeight,...C}){let B={u_colorBloom:Na(l),u_colorBack:Na(o),u_colors:i.map(Na),u_colorsCount:i.length,u_density:n,u_spotty:u,u_midIntensity:r,u_midSize:c,u_intensity:p,u_bloom:d,u_noiseTexture:_u(),u_fit:to[m],u_scale:g,u_rotation:A,u_offsetX:s,u_offsetY:f,u_originX:_,u_originY:x,u_worldWidth:v,u_worldHeight:h};return(0,yf.jsx)(ao,{...C,speed:e,frame:a,fragmentShader:iu,uniforms:B})},xi)});var Of=Ue(ut=>{"use strict";function Eu(t,e){var a=t.length;t.push(e);t:for(;0<a;){var l=a-1>>>1,o=t[l];if(0<yi(o,e))t[l]=e,t[a]=o,a=l;else break t}}function Ee(t){return t.length===0?null:t[0]}function bi(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;t:for(var l=0,o=t.length,i=o>>>1;l<i;){var n=2*(l+1)-1,u=t[n],r=n+1,c=t[r];if(0>yi(u,a))r<o&&0>yi(c,u)?(t[l]=c,t[r]=a,l=r):(t[l]=u,t[n]=a,l=n);else if(r<o&&0>yi(c,a))t[l]=c,t[r]=a,l=r;else break t}}return e}function yi(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}ut.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Sf=performance,ut.unstable_now=function(){return Sf.now()}):(Bu=Date,Af=Bu.now(),ut.unstable_now=function(){return Bu.now()-Af});var Sf,Bu,Af,Ne=[],ia=[],Y0=1,re=null,Nt=3,Mu=!1,lo=!1,oo=!1,wu=!1,Uf=typeof setTimeout=="function"?setTimeout:null,zf=typeof clearTimeout=="function"?clearTimeout:null,Cf=typeof setImmediate<"u"?setImmediate:null;function _i(t){for(var e=Ee(ia);e!==null;){if(e.callback===null)bi(ia);else if(e.startTime<=t)bi(ia),e.sortIndex=e.expirationTime,Eu(Ne,e);else break;e=Ee(ia)}}function Ou(t){if(oo=!1,_i(t),!lo)if(Ee(Ne)!==null)lo=!0,fl||(fl=!0,sl());else{var e=Ee(ia);e!==null&&Tu(Ou,e.startTime-t)}}var fl=!1,io=-1,Ef=5,Mf=-1;function wf(){return wu?!0:!(ut.unstable_now()-Mf<Ef)}function Uu(){if(wu=!1,fl){var t=ut.unstable_now();Mf=t;var e=!0;try{t:{lo=!1,oo&&(oo=!1,zf(io),io=-1),Mu=!0;var a=Nt;try{e:{for(_i(t),re=Ee(Ne);re!==null&&!(re.expirationTime>t&&wf());){var l=re.callback;if(typeof l=="function"){re.callback=null,Nt=re.priorityLevel;var o=l(re.expirationTime<=t);if(t=ut.unstable_now(),typeof o=="function"){re.callback=o,_i(t),e=!0;break e}re===Ee(Ne)&&bi(Ne),_i(t)}else bi(Ne);re=Ee(Ne)}if(re!==null)e=!0;else{var i=Ee(ia);i!==null&&Tu(Ou,i.startTime-t),e=!1}}break t}finally{re=null,Nt=a,Mu=!1}e=void 0}}finally{e?sl():fl=!1}}}var sl;typeof Cf=="function"?sl=function(){Cf(Uu)}:typeof MessageChannel<"u"?(zu=new MessageChannel,Bf=zu.port2,zu.port1.onmessage=Uu,sl=function(){Bf.postMessage(null)}):sl=function(){Uf(Uu,0)};var zu,Bf;function Tu(t,e){io=Uf(function(){t(ut.unstable_now())},e)}ut.unstable_IdlePriority=5;ut.unstable_ImmediatePriority=1;ut.unstable_LowPriority=4;ut.unstable_NormalPriority=3;ut.unstable_Profiling=null;ut.unstable_UserBlockingPriority=2;ut.unstable_cancelCallback=function(t){t.callback=null};ut.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ef=0<t?Math.floor(1e3/t):5};ut.unstable_getCurrentPriorityLevel=function(){return Nt};ut.unstable_next=function(t){switch(Nt){case 1:case 2:case 3:var e=3;break;default:e=Nt}var a=Nt;Nt=e;try{return t()}finally{Nt=a}};ut.unstable_requestPaint=function(){wu=!0};ut.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=Nt;Nt=t;try{return e()}finally{Nt=a}};ut.unstable_scheduleCallback=function(t,e,a){var l=ut.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?l+a:l):a=l,t){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=a+o,t={id:Y0++,callback:e,priorityLevel:t,startTime:a,expirationTime:o,sortIndex:-1},a>l?(t.sortIndex=a,Eu(ia,t),Ee(Ne)===null&&t===Ee(ia)&&(oo?(zf(io),io=-1):oo=!0,Tu(Ou,a-l))):(t.sortIndex=o,Eu(Ne,t),lo||Mu||(lo=!0,fl||(fl=!0,sl()))),t};ut.unstable_shouldYield=wf;ut.unstable_wrapCallback=function(t){var e=Nt;return function(){var a=Nt;Nt=e;try{return t.apply(this,arguments)}finally{Nt=a}}}});var Rf=Ue((Zy,Tf)=>{"use strict";Tf.exports=Of()});var Vf=Ue(Ht=>{"use strict";var H0=oa();function Df(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function na(){}var Yt={d:{f:na,r:function(){throw Error(Df(522))},D:na,C:na,L:na,m:na,X:na,S:na,M:na},p:0,findDOMNode:null},q0=Symbol.for("react.portal");function F0(t,e,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:q0,key:l==null?null:""+l,children:t,containerInfo:e,implementation:a}}var no=H0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Si(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Ht.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Yt;Ht.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Df(299));return F0(t,e,null,a)};Ht.flushSync=function(t){var e=no.T,a=Yt.p;try{if(no.T=null,Yt.p=2,t)return t()}finally{no.T=e,Yt.p=a,Yt.d.f()}};Ht.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Yt.d.C(t,e))};Ht.prefetchDNS=function(t){typeof t=="string"&&Yt.d.D(t)};Ht.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,l=Si(a,e.crossOrigin),o=typeof e.integrity=="string"?e.integrity:void 0,i=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?Yt.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:l,integrity:o,fetchPriority:i}):a==="script"&&Yt.d.X(t,{crossOrigin:l,integrity:o,fetchPriority:i,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Ht.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=Si(e.as,e.crossOrigin);Yt.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Yt.d.M(t)};Ht.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,l=Si(a,e.crossOrigin);Yt.d.L(t,a,{crossOrigin:l,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Ht.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=Si(e.as,e.crossOrigin);Yt.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Yt.d.m(t)};Ht.requestFormReset=function(t){Yt.d.r(t)};Ht.unstable_batchedUpdates=function(t,e){return t(e)};Ht.useFormState=function(t,e,a){return no.H.useFormState(t,e,a)};Ht.useFormStatus=function(){return no.H.useHostTransitionStatus()};Ht.version="19.2.4"});var Qf=Ue((Iy,Gf)=>{"use strict";function Nf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Nf)}catch(t){console.error(t)}}Nf(),Gf.exports=Vf()});var Jv=Ue(Kn=>{"use strict";var At=Rf(),sd=oa(),L0=Qf();function y(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function fd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Zo(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function md(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function dd(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function kf(t){if(Zo(t)!==t)throw Error(y(188))}function X0(t){var e=t.alternate;if(!e){if(e=Zo(t),e===null)throw Error(y(188));return e!==t?null:t}for(var a=t,l=e;;){var o=a.return;if(o===null)break;var i=o.alternate;if(i===null){if(l=o.return,l!==null){a=l;continue}break}if(o.child===i.child){for(i=o.child;i;){if(i===a)return kf(o),t;if(i===l)return kf(o),e;i=i.sibling}throw Error(y(188))}if(a.return!==l.return)a=o,l=i;else{for(var n=!1,u=o.child;u;){if(u===a){n=!0,a=o,l=i;break}if(u===l){n=!0,l=o,a=i;break}u=u.sibling}if(!n){for(u=i.child;u;){if(u===a){n=!0,a=i,l=o;break}if(u===l){n=!0,l=i,a=o;break}u=u.sibling}if(!n)throw Error(y(189))}}if(a.alternate!==l)throw Error(y(190))}if(a.tag!==3)throw Error(y(188));return a.stateNode.current===a?t:e}function pd(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=pd(t),e!==null)return e;t=t.sibling}return null}var it=Object.assign,j0=Symbol.for("react.element"),Ai=Symbol.for("react.transitional.element"),vo=Symbol.for("react.portal"),hl=Symbol.for("react.fragment"),vd=Symbol.for("react.strict_mode"),mr=Symbol.for("react.profiler"),gd=Symbol.for("react.consumer"),Le=Symbol.for("react.context"),uc=Symbol.for("react.forward_ref"),dr=Symbol.for("react.suspense"),pr=Symbol.for("react.suspense_list"),rc=Symbol.for("react.memo"),ua=Symbol.for("react.lazy"),vr=Symbol.for("react.activity"),Z0=Symbol.for("react.memo_cache_sentinel"),Yf=Symbol.iterator;function uo(t){return t===null||typeof t!="object"?null:(t=Yf&&t[Yf]||t["@@iterator"],typeof t=="function"?t:null)}var K0=Symbol.for("react.client.reference");function gr(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===K0?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case hl:return"Fragment";case mr:return"Profiler";case vd:return"StrictMode";case dr:return"Suspense";case pr:return"SuspenseList";case vr:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case vo:return"Portal";case Le:return t.displayName||"Context";case gd:return(t._context.displayName||"Context")+".Consumer";case uc:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case rc:return e=t.displayName||null,e!==null?e:gr(t.type)||"Memo";case ua:e=t._payload,t=t._init;try{return gr(t(e))}catch{}}return null}var go=Array.isArray,T=sd.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,L=L0.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qa={pending:!1,data:null,method:null,action:null},hr=[],xl=-1;function Re(t){return{current:t}}function Et(t){0>xl||(t.current=hr[xl],hr[xl]=null,xl--)}function et(t,e){xl++,hr[xl]=t.current,t.current=e}var Te=Re(null),Ro=Re(null),xa=Re(null),an=Re(null);function ln(t,e){switch(et(xa,e),et(Ro,t),et(Te,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Zm(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Zm(e),t=Nv(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Et(Te),et(Te,t)}function Nl(){Et(Te),Et(Ro),Et(xa)}function xr(t){t.memoizedState!==null&&et(an,t);var e=Te.current,a=Nv(e,t.type);e!==a&&(et(Ro,t),et(Te,a))}function on(t){Ro.current===t&&(Et(Te),Et(Ro)),an.current===t&&(Et(an),Lo._currentValue=qa)}var Ru,Hf;function Qa(t){if(Ru===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);Ru=e&&e[1]||"",Hf=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ru+t+Hf}var Du=!1;function Vu(t,e){if(!t||Du)return"";Du=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(g){var m=g}Reflect.construct(t,[],d)}else{try{d.call()}catch(g){m=g}t.call(d.prototype)}}else{try{throw Error()}catch(g){m=g}(d=t())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(g){if(g&&m&&typeof g.stack=="string")return[g.stack,m.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),n=i[0],u=i[1];if(n&&u){var r=n.split(`
`),c=u.split(`
`);for(o=l=0;l<r.length&&!r[l].includes("DetermineComponentFrameRoot");)l++;for(;o<c.length&&!c[o].includes("DetermineComponentFrameRoot");)o++;if(l===r.length||o===c.length)for(l=r.length-1,o=c.length-1;1<=l&&0<=o&&r[l]!==c[o];)o--;for(;1<=l&&0<=o;l--,o--)if(r[l]!==c[o]){if(l!==1||o!==1)do if(l--,o--,0>o||r[l]!==c[o]){var p=`
`+r[l].replace(" at new "," at ");return t.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",t.displayName)),p}while(1<=l&&0<=o);break}}}finally{Du=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Qa(a):""}function I0(t,e){switch(t.tag){case 26:case 27:case 5:return Qa(t.type);case 16:return Qa("Lazy");case 13:return t.child!==e&&e!==null?Qa("Suspense Fallback"):Qa("Suspense");case 19:return Qa("SuspenseList");case 0:case 15:return Vu(t.type,!1);case 11:return Vu(t.type.render,!1);case 1:return Vu(t.type,!0);case 31:return Qa("Activity");default:return""}}function qf(t){try{var e="",a=null;do e+=I0(t,a),a=t,t=t.return;while(t);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var yr=Object.prototype.hasOwnProperty,cc=At.unstable_scheduleCallback,Nu=At.unstable_cancelCallback,J0=At.unstable_shouldYield,W0=At.unstable_requestPaint,ee=At.unstable_now,P0=At.unstable_getCurrentPriorityLevel,hd=At.unstable_ImmediatePriority,xd=At.unstable_UserBlockingPriority,nn=At.unstable_NormalPriority,$0=At.unstable_LowPriority,yd=At.unstable_IdlePriority,th=At.log,eh=At.unstable_setDisableYieldValue,Ko=null,ae=null;function da(t){if(typeof th=="function"&&eh(t),ae&&typeof ae.setStrictMode=="function")try{ae.setStrictMode(Ko,t)}catch{}}var le=Math.clz32?Math.clz32:oh,ah=Math.log,lh=Math.LN2;function oh(t){return t>>>=0,t===0?32:31-(ah(t)/lh|0)|0}var Ci=256,Bi=262144,Ui=4194304;function ka(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Tn(t,e,a){var l=t.pendingLanes;if(l===0)return 0;var o=0,i=t.suspendedLanes,n=t.pingedLanes;t=t.warmLanes;var u=l&134217727;return u!==0?(l=u&~i,l!==0?o=ka(l):(n&=u,n!==0?o=ka(n):a||(a=u&~t,a!==0&&(o=ka(a))))):(u=l&~i,u!==0?o=ka(u):n!==0?o=ka(n):a||(a=l&~t,a!==0&&(o=ka(a)))),o===0?0:e!==0&&e!==o&&(e&i)===0&&(i=o&-o,a=e&-e,i>=a||i===32&&(a&4194048)!==0)?e:o}function Io(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function ih(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _d(){var t=Ui;return Ui<<=1,(Ui&62914560)===0&&(Ui=4194304),t}function Gu(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function Jo(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function nh(t,e,a,l,o,i){var n=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var u=t.entanglements,r=t.expirationTimes,c=t.hiddenUpdates;for(a=n&~a;0<a;){var p=31-le(a),d=1<<p;u[p]=0,r[p]=-1;var m=c[p];if(m!==null)for(c[p]=null,p=0;p<m.length;p++){var g=m[p];g!==null&&(g.lane&=-536870913)}a&=~d}l!==0&&bd(t,l,0),i!==0&&o===0&&t.tag!==0&&(t.suspendedLanes|=i&~(n&~e))}function bd(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var l=31-le(e);t.entangledLanes|=e,t.entanglements[l]=t.entanglements[l]|1073741824|a&261930}function Sd(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var l=31-le(a),o=1<<l;o&e|t[l]&e&&(t[l]|=e),a&=~o}}function Ad(t,e){var a=e&-e;return a=(a&42)!==0?1:sc(a),(a&(t.suspendedLanes|e))!==0?0:a}function sc(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function fc(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Cd(){var t=L.p;return t!==0?t:(t=window.event,t===void 0?32:Zv(t.type))}function Ff(t,e){var a=L.p;try{return L.p=t,e()}finally{L.p=a}}var Oa=Math.random().toString(36).slice(2),Ot="__reactFiber$"+Oa,Kt="__reactProps$"+Oa,Zl="__reactContainer$"+Oa,_r="__reactEvents$"+Oa,uh="__reactListeners$"+Oa,rh="__reactHandles$"+Oa,Lf="__reactResources$"+Oa,Wo="__reactMarker$"+Oa;function mc(t){delete t[Ot],delete t[Kt],delete t[_r],delete t[uh],delete t[rh]}function yl(t){var e=t[Ot];if(e)return e;for(var a=t.parentNode;a;){if(e=a[Zl]||a[Ot]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Pm(t);t!==null;){if(a=t[Ot])return a;t=Pm(t)}return e}t=a,a=t.parentNode}return null}function Kl(t){if(t=t[Ot]||t[Zl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function ho(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(y(33))}function Ml(t){var e=t[Lf];return e||(e=t[Lf]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function zt(t){t[Wo]=!0}var Bd=new Set,Ud={};function Pa(t,e){Gl(t,e),Gl(t+"Capture",e)}function Gl(t,e){for(Ud[t]=e,t=0;t<e.length;t++)Bd.add(e[t])}var ch=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Xf={},jf={};function sh(t){return yr.call(jf,t)?!0:yr.call(Xf,t)?!1:ch.test(t)?jf[t]=!0:(Xf[t]=!0,!1)}function Hi(t,e,a){if(sh(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function zi(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function Ge(t,e,a,l){if(l===null)t.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+l)}}function se(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function zd(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function fh(t,e,a){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var o=l.get,i=l.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return o.call(this)},set:function(n){a=""+n,i.call(this,n)}}),Object.defineProperty(t,e,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(n){a=""+n},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function br(t){if(!t._valueTracker){var e=zd(t)?"checked":"value";t._valueTracker=fh(t,e,""+t[e])}}function Ed(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),l="";return t&&(l=zd(t)?t.checked?"true":"false":t.value),t=l,t!==a?(e.setValue(t),!0):!1}function un(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var mh=/[\n"\\]/g;function de(t){return t.replace(mh,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Sr(t,e,a,l,o,i,n,u){t.name="",n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"?t.type=n:t.removeAttribute("type"),e!=null?n==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+se(e)):t.value!==""+se(e)&&(t.value=""+se(e)):n!=="submit"&&n!=="reset"||t.removeAttribute("value"),e!=null?Ar(t,n,se(e)):a!=null?Ar(t,n,se(a)):l!=null&&t.removeAttribute("value"),o==null&&i!=null&&(t.defaultChecked=!!i),o!=null&&(t.checked=o&&typeof o!="function"&&typeof o!="symbol"),u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?t.name=""+se(u):t.removeAttribute("name")}function Md(t,e,a,l,o,i,n,u){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){br(t);return}a=a!=null?""+se(a):"",e=e!=null?""+se(e):a,u||e===t.value||(t.value=e),t.defaultValue=e}l=l??o,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=u?t.checked:!!l,t.defaultChecked=!!l,n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(t.name=n),br(t)}function Ar(t,e,a){e==="number"&&un(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function wl(t,e,a,l){if(t=t.options,e){e={};for(var o=0;o<a.length;o++)e["$"+a[o]]=!0;for(a=0;a<t.length;a++)o=e.hasOwnProperty("$"+t[a].value),t[a].selected!==o&&(t[a].selected=o),o&&l&&(t[a].defaultSelected=!0)}else{for(a=""+se(a),e=null,o=0;o<t.length;o++){if(t[o].value===a){t[o].selected=!0,l&&(t[o].defaultSelected=!0);return}e!==null||t[o].disabled||(e=t[o])}e!==null&&(e.selected=!0)}}function wd(t,e,a){if(e!=null&&(e=""+se(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+se(a):""}function Od(t,e,a,l){if(e==null){if(l!=null){if(a!=null)throw Error(y(92));if(go(l)){if(1<l.length)throw Error(y(93));l=l[0]}a=l}a==null&&(a=""),e=a}a=se(e),t.defaultValue=a,l=t.textContent,l===a&&l!==""&&l!==null&&(t.value=l),br(t)}function Ql(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var dh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Zf(t,e,a){var l=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":l?t.setProperty(e,a):typeof a!="number"||a===0||dh.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function Td(t,e,a){if(e!=null&&typeof e!="object")throw Error(y(62));if(t=t.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="");for(var o in e)l=e[o],e.hasOwnProperty(o)&&a[o]!==l&&Zf(t,o,l)}else for(var i in e)e.hasOwnProperty(i)&&Zf(t,i,e[i])}function dc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ph=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),vh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function qi(t){return vh.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Xe(){}var Cr=null;function pc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var _l=null,Ol=null;function Kf(t){var e=Kl(t);if(e&&(t=e.stateNode)){var a=t[Kt]||null;t:switch(t=e.stateNode,e.type){case"input":if(Sr(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+de(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var l=a[e];if(l!==t&&l.form===t.form){var o=l[Kt]||null;if(!o)throw Error(y(90));Sr(l,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(e=0;e<a.length;e++)l=a[e],l.form===t.form&&Ed(l)}break t;case"textarea":wd(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&wl(t,!!a.multiple,e,!1)}}}var Qu=!1;function Rd(t,e,a){if(Qu)return t(e,a);Qu=!0;try{var l=t(e);return l}finally{if(Qu=!1,(_l!==null||Ol!==null)&&(Ln(),_l&&(e=_l,t=Ol,Ol=_l=null,Kf(e),t)))for(e=0;e<t.length;e++)Kf(t[e])}}function Do(t,e){var a=t.stateNode;if(a===null)return null;var l=a[Kt]||null;if(l===null)return null;a=l[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(y(231,e,typeof a));return a}var Je=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Br=!1;if(Je)try{ml={},Object.defineProperty(ml,"passive",{get:function(){Br=!0}}),window.addEventListener("test",ml,ml),window.removeEventListener("test",ml,ml)}catch{Br=!1}var ml,pa=null,vc=null,Fi=null;function Dd(){if(Fi)return Fi;var t,e=vc,a=e.length,l,o="value"in pa?pa.value:pa.textContent,i=o.length;for(t=0;t<a&&e[t]===o[t];t++);var n=a-t;for(l=1;l<=n&&e[a-l]===o[i-l];l++);return Fi=o.slice(t,1<l?1-l:void 0)}function Li(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ei(){return!0}function If(){return!1}function It(t){function e(a,l,o,i,n){this._reactName=a,this._targetInst=o,this.type=l,this.nativeEvent=i,this.target=n,this.currentTarget=null;for(var u in t)t.hasOwnProperty(u)&&(a=t[u],this[u]=a?a(i):i[u]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ei:If,this.isPropagationStopped=If,this}return it(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ei)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ei)},persist:function(){},isPersistent:Ei}),e}var $a={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rn=It($a),Po=it({},$a,{view:0,detail:0}),gh=It(Po),ku,Yu,ro,Dn=it({},Po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ro&&(ro&&t.type==="mousemove"?(ku=t.screenX-ro.screenX,Yu=t.screenY-ro.screenY):Yu=ku=0,ro=t),ku)},movementY:function(t){return"movementY"in t?t.movementY:Yu}}),Jf=It(Dn),hh=it({},Dn,{dataTransfer:0}),xh=It(hh),yh=it({},Po,{relatedTarget:0}),Hu=It(yh),_h=it({},$a,{animationName:0,elapsedTime:0,pseudoElement:0}),bh=It(_h),Sh=it({},$a,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ah=It(Sh),Ch=it({},$a,{data:0}),Wf=It(Ch),Bh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Uh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Eh(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=zh[t])?!!e[t]:!1}function gc(){return Eh}var Mh=it({},Po,{key:function(t){if(t.key){var e=Bh[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Li(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Uh[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gc,charCode:function(t){return t.type==="keypress"?Li(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Li(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),wh=It(Mh),Oh=it({},Dn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Pf=It(Oh),Th=it({},Po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gc}),Rh=It(Th),Dh=it({},$a,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vh=It(Dh),Nh=it({},Dn,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Gh=It(Nh),Qh=it({},$a,{newState:0,oldState:0}),kh=It(Qh),Yh=[9,13,27,32],hc=Je&&"CompositionEvent"in window,_o=null;Je&&"documentMode"in document&&(_o=document.documentMode);var Hh=Je&&"TextEvent"in window&&!_o,Vd=Je&&(!hc||_o&&8<_o&&11>=_o),$f=" ",tm=!1;function Nd(t,e){switch(t){case"keyup":return Yh.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var bl=!1;function qh(t,e){switch(t){case"compositionend":return Gd(e);case"keypress":return e.which!==32?null:(tm=!0,$f);case"textInput":return t=e.data,t===$f&&tm?null:t;default:return null}}function Fh(t,e){if(bl)return t==="compositionend"||!hc&&Nd(t,e)?(t=Dd(),Fi=vc=pa=null,bl=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Vd&&e.locale!=="ko"?null:e.data;default:return null}}var Lh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function em(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Lh[t.type]:e==="textarea"}function Qd(t,e,a,l){_l?Ol?Ol.push(l):Ol=[l]:_l=l,e=Bn(e,"onChange"),0<e.length&&(a=new Rn("onChange","change",null,a,l),t.push({event:a,listeners:e}))}var bo=null,Vo=null;function Xh(t){Rv(t,0)}function Vn(t){var e=ho(t);if(Ed(e))return t}function am(t,e){if(t==="change")return e}var kd=!1;Je&&(Je?(wi="oninput"in document,wi||(qu=document.createElement("div"),qu.setAttribute("oninput","return;"),wi=typeof qu.oninput=="function"),Mi=wi):Mi=!1,kd=Mi&&(!document.documentMode||9<document.documentMode));var Mi,wi,qu;function lm(){bo&&(bo.detachEvent("onpropertychange",Yd),Vo=bo=null)}function Yd(t){if(t.propertyName==="value"&&Vn(Vo)){var e=[];Qd(e,Vo,t,pc(t)),Rd(Xh,e)}}function jh(t,e,a){t==="focusin"?(lm(),bo=e,Vo=a,bo.attachEvent("onpropertychange",Yd)):t==="focusout"&&lm()}function Zh(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Vn(Vo)}function Kh(t,e){if(t==="click")return Vn(e)}function Ih(t,e){if(t==="input"||t==="change")return Vn(e)}function Jh(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ie=typeof Object.is=="function"?Object.is:Jh;function No(t,e){if(ie(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),l=Object.keys(e);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var o=a[l];if(!yr.call(e,o)||!ie(t[o],e[o]))return!1}return!0}function om(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function im(t,e){var a=om(t);t=0;for(var l;a;){if(a.nodeType===3){if(l=t+a.textContent.length,t<=e&&l>=e)return{node:a,offset:e-t};t=l}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=om(a)}}function Hd(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Hd(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function qd(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=un(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=un(t.document)}return e}function xc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Wh=Je&&"documentMode"in document&&11>=document.documentMode,Sl=null,Ur=null,So=null,zr=!1;function nm(t,e,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;zr||Sl==null||Sl!==un(l)||(l=Sl,"selectionStart"in l&&xc(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),So&&No(So,l)||(So=l,l=Bn(Ur,"onSelect"),0<l.length&&(e=new Rn("onSelect","select",null,e,a),t.push({event:e,listeners:l}),e.target=Sl)))}function Ga(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Al={animationend:Ga("Animation","AnimationEnd"),animationiteration:Ga("Animation","AnimationIteration"),animationstart:Ga("Animation","AnimationStart"),transitionrun:Ga("Transition","TransitionRun"),transitionstart:Ga("Transition","TransitionStart"),transitioncancel:Ga("Transition","TransitionCancel"),transitionend:Ga("Transition","TransitionEnd")},Fu={},Fd={};Je&&(Fd=document.createElement("div").style,"AnimationEvent"in window||(delete Al.animationend.animation,delete Al.animationiteration.animation,delete Al.animationstart.animation),"TransitionEvent"in window||delete Al.transitionend.transition);function tl(t){if(Fu[t])return Fu[t];if(!Al[t])return t;var e=Al[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in Fd)return Fu[t]=e[a];return t}var Ld=tl("animationend"),Xd=tl("animationiteration"),jd=tl("animationstart"),Ph=tl("transitionrun"),$h=tl("transitionstart"),t1=tl("transitioncancel"),Zd=tl("transitionend"),Kd=new Map,Er="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Er.push("scrollEnd");function Ae(t,e){Kd.set(t,e),Pa(e,[t])}var rn=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ce=[],Cl=0,yc=0;function Nn(){for(var t=Cl,e=yc=Cl=0;e<t;){var a=ce[e];ce[e++]=null;var l=ce[e];ce[e++]=null;var o=ce[e];ce[e++]=null;var i=ce[e];if(ce[e++]=null,l!==null&&o!==null){var n=l.pending;n===null?o.next=o:(o.next=n.next,n.next=o),l.pending=o}i!==0&&Id(a,o,i)}}function Gn(t,e,a,l){ce[Cl++]=t,ce[Cl++]=e,ce[Cl++]=a,ce[Cl++]=l,yc|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function _c(t,e,a,l){return Gn(t,e,a,l),cn(t)}function el(t,e){return Gn(t,null,null,e),cn(t)}function Id(t,e,a){t.lanes|=a;var l=t.alternate;l!==null&&(l.lanes|=a);for(var o=!1,i=t.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(o=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,o&&e!==null&&(o=31-le(a),t=i.hiddenUpdates,l=t[o],l===null?t[o]=[e]:l.push(e),e.lane=a|536870912),i):null}function cn(t){if(50<Oo)throw Oo=0,Ir=null,Error(y(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Bl={};function e1(t,e,a,l){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $t(t,e,a,l){return new e1(t,e,a,l)}function bc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ze(t,e){var a=t.alternate;return a===null?(a=$t(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Jd(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Xi(t,e,a,l,o,i){var n=0;if(l=t,typeof t=="function")bc(t)&&(n=1);else if(typeof t=="string")n=o2(t,a,Te.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case vr:return t=$t(31,a,e,o),t.elementType=vr,t.lanes=i,t;case hl:return Fa(a.children,o,i,e);case vd:n=8,o|=24;break;case mr:return t=$t(12,a,e,o|2),t.elementType=mr,t.lanes=i,t;case dr:return t=$t(13,a,e,o),t.elementType=dr,t.lanes=i,t;case pr:return t=$t(19,a,e,o),t.elementType=pr,t.lanes=i,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Le:n=10;break t;case gd:n=9;break t;case uc:n=11;break t;case rc:n=14;break t;case ua:n=16,l=null;break t}n=29,a=Error(y(130,t===null?"null":typeof t,"")),l=null}return e=$t(n,a,e,o),e.elementType=t,e.type=l,e.lanes=i,e}function Fa(t,e,a,l){return t=$t(7,t,l,e),t.lanes=a,t}function Lu(t,e,a){return t=$t(6,t,null,e),t.lanes=a,t}function Wd(t){var e=$t(18,null,null,0);return e.stateNode=t,e}function Xu(t,e,a){return e=$t(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var um=new WeakMap;function pe(t,e){if(typeof t=="object"&&t!==null){var a=um.get(t);return a!==void 0?a:(e={value:t,source:e,stack:qf(e)},um.set(t,e),e)}return{value:t,source:e,stack:qf(e)}}var Ul=[],zl=0,sn=null,Go=0,fe=[],me=0,za=null,Me=1,we="";function qe(t,e){Ul[zl++]=Go,Ul[zl++]=sn,sn=t,Go=e}function Pd(t,e,a){fe[me++]=Me,fe[me++]=we,fe[me++]=za,za=t;var l=Me;t=we;var o=32-le(l)-1;l&=~(1<<o),a+=1;var i=32-le(e)+o;if(30<i){var n=o-o%5;i=(l&(1<<n)-1).toString(32),l>>=n,o-=n,Me=1<<32-le(e)+o|a<<o|l,we=i+t}else Me=1<<i|a<<o|l,we=t}function Sc(t){t.return!==null&&(qe(t,1),Pd(t,1,0))}function Ac(t){for(;t===sn;)sn=Ul[--zl],Ul[zl]=null,Go=Ul[--zl],Ul[zl]=null;for(;t===za;)za=fe[--me],fe[me]=null,we=fe[--me],fe[me]=null,Me=fe[--me],fe[me]=null}function $d(t,e){fe[me++]=Me,fe[me++]=we,fe[me++]=za,Me=e.id,we=e.overflow,za=t}var Tt=null,ot=null,H=!1,ya=null,ve=!1,Mr=Error(y(519));function Ea(t){var e=Error(y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Qo(pe(e,t)),Mr}function rm(t){var e=t.stateNode,a=t.type,l=t.memoizedProps;switch(e[Ot]=t,e[Kt]=l,a){case"dialog":Q("cancel",e),Q("close",e);break;case"iframe":case"object":case"embed":Q("load",e);break;case"video":case"audio":for(a=0;a<qo.length;a++)Q(qo[a],e);break;case"source":Q("error",e);break;case"img":case"image":case"link":Q("error",e),Q("load",e);break;case"details":Q("toggle",e);break;case"input":Q("invalid",e),Md(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Q("invalid",e);break;case"textarea":Q("invalid",e),Od(e,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||l.suppressHydrationWarning===!0||Vv(e.textContent,a)?(l.popover!=null&&(Q("beforetoggle",e),Q("toggle",e)),l.onScroll!=null&&Q("scroll",e),l.onScrollEnd!=null&&Q("scrollend",e),l.onClick!=null&&(e.onclick=Xe),e=!0):e=!1,e||Ea(t,!0)}function cm(t){for(Tt=t.return;Tt;)switch(Tt.tag){case 5:case 31:case 13:ve=!1;return;case 27:case 3:ve=!0;return;default:Tt=Tt.return}}function dl(t){if(t!==Tt)return!1;if(!H)return cm(t),H=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||tc(t.type,t.memoizedProps)),a=!a),a&&ot&&Ea(t),cm(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(y(317));ot=Wm(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(y(317));ot=Wm(t)}else e===27?(e=ot,Ta(t.type)?(t=oc,oc=null,ot=t):ot=e):ot=Tt?he(t.stateNode.nextSibling):null;return!0}function Za(){ot=Tt=null,H=!1}function ju(){var t=ya;return t!==null&&(jt===null?jt=t:jt.push.apply(jt,t),ya=null),t}function Qo(t){ya===null?ya=[t]:ya.push(t)}var wr=Re(null),al=null,je=null;function ca(t,e,a){et(wr,e._currentValue),e._currentValue=a}function Ke(t){t._currentValue=wr.current,Et(wr)}function Or(t,e,a){for(;t!==null;){var l=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),t===a)break;t=t.return}}function Tr(t,e,a,l){var o=t.child;for(o!==null&&(o.return=t);o!==null;){var i=o.dependencies;if(i!==null){var n=o.child;i=i.firstContext;t:for(;i!==null;){var u=i;i=o;for(var r=0;r<e.length;r++)if(u.context===e[r]){i.lanes|=a,u=i.alternate,u!==null&&(u.lanes|=a),Or(i.return,a,t),l||(n=null);break t}i=u.next}}else if(o.tag===18){if(n=o.return,n===null)throw Error(y(341));n.lanes|=a,i=n.alternate,i!==null&&(i.lanes|=a),Or(n,a,t),n=null}else n=o.child;if(n!==null)n.return=o;else for(n=o;n!==null;){if(n===t){n=null;break}if(o=n.sibling,o!==null){o.return=n.return,n=o;break}n=n.return}o=n}}function Il(t,e,a,l){t=null;for(var o=e,i=!1;o!==null;){if(!i){if((o.flags&524288)!==0)i=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var n=o.alternate;if(n===null)throw Error(y(387));if(n=n.memoizedProps,n!==null){var u=o.type;ie(o.pendingProps.value,n.value)||(t!==null?t.push(u):t=[u])}}else if(o===an.current){if(n=o.alternate,n===null)throw Error(y(387));n.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(t!==null?t.push(Lo):t=[Lo])}o=o.return}t!==null&&Tr(e,t,a,l),e.flags|=262144}function fn(t){for(t=t.firstContext;t!==null;){if(!ie(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ka(t){al=t,je=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rt(t){return tp(al,t)}function Oi(t,e){return al===null&&Ka(t),tp(t,e)}function tp(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},je===null){if(t===null)throw Error(y(308));je=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else je=je.next=e;return a}var a1=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,l){t.push(l)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},l1=At.unstable_scheduleCallback,o1=At.unstable_NormalPriority,_t={$$typeof:Le,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Cc(){return{controller:new a1,data:new Map,refCount:0}}function $o(t){t.refCount--,t.refCount===0&&l1(o1,function(){t.controller.abort()})}var Ao=null,Rr=0,kl=0,Tl=null;function i1(t,e){if(Ao===null){var a=Ao=[];Rr=0,kl=Ic(),Tl={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Rr++,e.then(sm,sm),e}function sm(){if(--Rr===0&&Ao!==null){Tl!==null&&(Tl.status="fulfilled");var t=Ao;Ao=null,kl=0,Tl=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function n1(t,e){var a=[],l={status:"pending",value:null,reason:null,then:function(o){a.push(o)}};return t.then(function(){l.status="fulfilled",l.value=e;for(var o=0;o<a.length;o++)(0,a[o])(e)},function(o){for(l.status="rejected",l.reason=o,o=0;o<a.length;o++)(0,a[o])(void 0)}),l}var fm=T.S;T.S=function(t,e){pv=ee(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&i1(t,e),fm!==null&&fm(t,e)};var La=Re(null);function Bc(){var t=La.current;return t!==null?t:P.pooledCache}function ji(t,e){e===null?et(La,La.current):et(La,e.pool)}function ep(){var t=Bc();return t===null?null:{parent:_t._currentValue,pool:t}}var Jl=Error(y(460)),Uc=Error(y(474)),Qn=Error(y(542)),mn={then:function(){}};function mm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ap(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Xe,Xe),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,pm(t),t;default:if(typeof e.status=="string")e.then(Xe,Xe);else{if(t=P,t!==null&&100<t.shellSuspendCounter)throw Error(y(482));t=e,t.status="pending",t.then(function(l){if(e.status==="pending"){var o=e;o.status="fulfilled",o.value=l}},function(l){if(e.status==="pending"){var o=e;o.status="rejected",o.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,pm(t),t}throw Xa=e,Jl}}function Ya(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Xa=a,Jl):a}}var Xa=null;function dm(){if(Xa===null)throw Error(y(459));var t=Xa;return Xa=null,t}function pm(t){if(t===Jl||t===Qn)throw Error(y(483))}var Rl=null,ko=0;function Ti(t){var e=ko;return ko+=1,Rl===null&&(Rl=[]),ap(Rl,t,e)}function co(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Ri(t,e){throw e.$$typeof===j0?Error(y(525)):(t=Object.prototype.toString.call(e),Error(y(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function lp(t){function e(s,f){if(t){var v=s.deletions;v===null?(s.deletions=[f],s.flags|=16):v.push(f)}}function a(s,f){if(!t)return null;for(;f!==null;)e(s,f),f=f.sibling;return null}function l(s){for(var f=new Map;s!==null;)s.key!==null?f.set(s.key,s):f.set(s.index,s),s=s.sibling;return f}function o(s,f){return s=Ze(s,f),s.index=0,s.sibling=null,s}function i(s,f,v){return s.index=v,t?(v=s.alternate,v!==null?(v=v.index,v<f?(s.flags|=67108866,f):v):(s.flags|=67108866,f)):(s.flags|=1048576,f)}function n(s){return t&&s.alternate===null&&(s.flags|=67108866),s}function u(s,f,v,h){return f===null||f.tag!==6?(f=Lu(v,s.mode,h),f.return=s,f):(f=o(f,v),f.return=s,f)}function r(s,f,v,h){var C=v.type;return C===hl?p(s,f,v.props.children,h,v.key):f!==null&&(f.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===ua&&Ya(C)===f.type)?(f=o(f,v.props),co(f,v),f.return=s,f):(f=Xi(v.type,v.key,v.props,null,s.mode,h),co(f,v),f.return=s,f)}function c(s,f,v,h){return f===null||f.tag!==4||f.stateNode.containerInfo!==v.containerInfo||f.stateNode.implementation!==v.implementation?(f=Xu(v,s.mode,h),f.return=s,f):(f=o(f,v.children||[]),f.return=s,f)}function p(s,f,v,h,C){return f===null||f.tag!==7?(f=Fa(v,s.mode,h,C),f.return=s,f):(f=o(f,v),f.return=s,f)}function d(s,f,v){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=Lu(""+f,s.mode,v),f.return=s,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Ai:return v=Xi(f.type,f.key,f.props,null,s.mode,v),co(v,f),v.return=s,v;case vo:return f=Xu(f,s.mode,v),f.return=s,f;case ua:return f=Ya(f),d(s,f,v)}if(go(f)||uo(f))return f=Fa(f,s.mode,v,null),f.return=s,f;if(typeof f.then=="function")return d(s,Ti(f),v);if(f.$$typeof===Le)return d(s,Oi(s,f),v);Ri(s,f)}return null}function m(s,f,v,h){var C=f!==null?f.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return C!==null?null:u(s,f,""+v,h);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Ai:return v.key===C?r(s,f,v,h):null;case vo:return v.key===C?c(s,f,v,h):null;case ua:return v=Ya(v),m(s,f,v,h)}if(go(v)||uo(v))return C!==null?null:p(s,f,v,h,null);if(typeof v.then=="function")return m(s,f,Ti(v),h);if(v.$$typeof===Le)return m(s,f,Oi(s,v),h);Ri(s,v)}return null}function g(s,f,v,h,C){if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return s=s.get(v)||null,u(f,s,""+h,C);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Ai:return s=s.get(h.key===null?v:h.key)||null,r(f,s,h,C);case vo:return s=s.get(h.key===null?v:h.key)||null,c(f,s,h,C);case ua:return h=Ya(h),g(s,f,v,h,C)}if(go(h)||uo(h))return s=s.get(v)||null,p(f,s,h,C,null);if(typeof h.then=="function")return g(s,f,v,Ti(h),C);if(h.$$typeof===Le)return g(s,f,v,Oi(f,h),C);Ri(f,h)}return null}function A(s,f,v,h){for(var C=null,B=null,b=f,U=f=0,O=null;b!==null&&U<v.length;U++){b.index>U?(O=b,b=null):O=b.sibling;var E=m(s,b,v[U],h);if(E===null){b===null&&(b=O);break}t&&b&&E.alternate===null&&e(s,b),f=i(E,f,U),B===null?C=E:B.sibling=E,B=E,b=O}if(U===v.length)return a(s,b),H&&qe(s,U),C;if(b===null){for(;U<v.length;U++)b=d(s,v[U],h),b!==null&&(f=i(b,f,U),B===null?C=b:B.sibling=b,B=b);return H&&qe(s,U),C}for(b=l(b);U<v.length;U++)O=g(b,s,U,v[U],h),O!==null&&(t&&O.alternate!==null&&b.delete(O.key===null?U:O.key),f=i(O,f,U),B===null?C=O:B.sibling=O,B=O);return t&&b.forEach(function(Z){return e(s,Z)}),H&&qe(s,U),C}function _(s,f,v,h){if(v==null)throw Error(y(151));for(var C=null,B=null,b=f,U=f=0,O=null,E=v.next();b!==null&&!E.done;U++,E=v.next()){b.index>U?(O=b,b=null):O=b.sibling;var Z=m(s,b,E.value,h);if(Z===null){b===null&&(b=O);break}t&&b&&Z.alternate===null&&e(s,b),f=i(Z,f,U),B===null?C=Z:B.sibling=Z,B=Z,b=O}if(E.done)return a(s,b),H&&qe(s,U),C;if(b===null){for(;!E.done;U++,E=v.next())E=d(s,E.value,h),E!==null&&(f=i(E,f,U),B===null?C=E:B.sibling=E,B=E);return H&&qe(s,U),C}for(b=l(b);!E.done;U++,E=v.next())E=g(b,s,U,E.value,h),E!==null&&(t&&E.alternate!==null&&b.delete(E.key===null?U:E.key),f=i(E,f,U),B===null?C=E:B.sibling=E,B=E);return t&&b.forEach(function(mt){return e(s,mt)}),H&&qe(s,U),C}function x(s,f,v,h){if(typeof v=="object"&&v!==null&&v.type===hl&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Ai:t:{for(var C=v.key;f!==null;){if(f.key===C){if(C=v.type,C===hl){if(f.tag===7){a(s,f.sibling),h=o(f,v.props.children),h.return=s,s=h;break t}}else if(f.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===ua&&Ya(C)===f.type){a(s,f.sibling),h=o(f,v.props),co(h,v),h.return=s,s=h;break t}a(s,f);break}else e(s,f);f=f.sibling}v.type===hl?(h=Fa(v.props.children,s.mode,h,v.key),h.return=s,s=h):(h=Xi(v.type,v.key,v.props,null,s.mode,h),co(h,v),h.return=s,s=h)}return n(s);case vo:t:{for(C=v.key;f!==null;){if(f.key===C)if(f.tag===4&&f.stateNode.containerInfo===v.containerInfo&&f.stateNode.implementation===v.implementation){a(s,f.sibling),h=o(f,v.children||[]),h.return=s,s=h;break t}else{a(s,f);break}else e(s,f);f=f.sibling}h=Xu(v,s.mode,h),h.return=s,s=h}return n(s);case ua:return v=Ya(v),x(s,f,v,h)}if(go(v))return A(s,f,v,h);if(uo(v)){if(C=uo(v),typeof C!="function")throw Error(y(150));return v=C.call(v),_(s,f,v,h)}if(typeof v.then=="function")return x(s,f,Ti(v),h);if(v.$$typeof===Le)return x(s,f,Oi(s,v),h);Ri(s,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,f!==null&&f.tag===6?(a(s,f.sibling),h=o(f,v),h.return=s,s=h):(a(s,f),h=Lu(v,s.mode,h),h.return=s,s=h),n(s)):a(s,f)}return function(s,f,v,h){try{ko=0;var C=x(s,f,v,h);return Rl=null,C}catch(b){if(b===Jl||b===Qn)throw b;var B=$t(29,b,null,s.mode);return B.lanes=h,B.return=s,B}}}var Ia=lp(!0),op=lp(!1),ra=!1;function zc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Dr(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function _a(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ba(t,e,a){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(F&2)!==0){var o=l.pending;return o===null?e.next=e:(e.next=o.next,o.next=e),l.pending=e,e=cn(t),Id(t,null,a),e}return Gn(t,l,e,a),cn(t)}function Co(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,Sd(t,a)}}function Zu(t,e){var a=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var o=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var n={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?o=i=n:i=i.next=n,a=a.next}while(a!==null);i===null?o=i=e:i=i.next=e}else o=i=e;a={baseState:l.baseState,firstBaseUpdate:o,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var Vr=!1;function Bo(){if(Vr){var t=Tl;if(t!==null)throw t}}function Uo(t,e,a,l){Vr=!1;var o=t.updateQueue;ra=!1;var i=o.firstBaseUpdate,n=o.lastBaseUpdate,u=o.shared.pending;if(u!==null){o.shared.pending=null;var r=u,c=r.next;r.next=null,n===null?i=c:n.next=c,n=r;var p=t.alternate;p!==null&&(p=p.updateQueue,u=p.lastBaseUpdate,u!==n&&(u===null?p.firstBaseUpdate=c:u.next=c,p.lastBaseUpdate=r))}if(i!==null){var d=o.baseState;n=0,p=c=r=null,u=i;do{var m=u.lane&-536870913,g=m!==u.lane;if(g?(Y&m)===m:(l&m)===m){m!==0&&m===kl&&(Vr=!0),p!==null&&(p=p.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});t:{var A=t,_=u;m=e;var x=a;switch(_.tag){case 1:if(A=_.payload,typeof A=="function"){d=A.call(x,d,m);break t}d=A;break t;case 3:A.flags=A.flags&-65537|128;case 0:if(A=_.payload,m=typeof A=="function"?A.call(x,d,m):A,m==null)break t;d=it({},d,m);break t;case 2:ra=!0}}m=u.callback,m!==null&&(t.flags|=64,g&&(t.flags|=8192),g=o.callbacks,g===null?o.callbacks=[m]:g.push(m))}else g={lane:m,tag:u.tag,payload:u.payload,callback:u.callback,next:null},p===null?(c=p=g,r=d):p=p.next=g,n|=m;if(u=u.next,u===null){if(u=o.shared.pending,u===null)break;g=u,u=g.next,g.next=null,o.lastBaseUpdate=g,o.shared.pending=null}}while(!0);p===null&&(r=d),o.baseState=r,o.firstBaseUpdate=c,o.lastBaseUpdate=p,i===null&&(o.shared.lanes=0),wa|=n,t.lanes=n,t.memoizedState=d}}function ip(t,e){if(typeof t!="function")throw Error(y(191,t));t.call(e)}function np(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)ip(a[t],e)}var Yl=Re(null),dn=Re(0);function vm(t,e){t=ta,et(dn,t),et(Yl,e),ta=t|e.baseLanes}function Nr(){et(dn,ta),et(Yl,Yl.current)}function Ec(){ta=dn.current,Et(Yl),Et(dn)}var ne=Re(null),ge=null;function sa(t){var e=t.alternate;et(pt,pt.current&1),et(ne,t),ge===null&&(e===null||Yl.current!==null||e.memoizedState!==null)&&(ge=t)}function Gr(t){et(pt,pt.current),et(ne,t),ge===null&&(ge=t)}function up(t){t.tag===22?(et(pt,pt.current),et(ne,t),ge===null&&(ge=t)):fa(t)}function fa(){et(pt,pt.current),et(ne,ne.current)}function Pt(t){Et(ne),ge===t&&(ge=null),Et(pt)}var pt=Re(0);function pn(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ac(a)||lc(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var We=0,N=null,W=null,xt=null,vn=!1,Dl=!1,Ja=!1,gn=0,Yo=0,Vl=null,u1=0;function st(){throw Error(y(321))}function Mc(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!ie(t[a],e[a]))return!1;return!0}function wc(t,e,a,l,o,i){return We=i,N=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,T.H=t===null||t.memoizedState===null?Qp:Hc,Ja=!1,i=a(l,o),Ja=!1,Dl&&(i=cp(e,a,l,o)),rp(t),i}function rp(t){T.H=Ho;var e=W!==null&&W.next!==null;if(We=0,xt=W=N=null,vn=!1,Yo=0,Vl=null,e)throw Error(y(300));t===null||bt||(t=t.dependencies,t!==null&&fn(t)&&(bt=!0))}function cp(t,e,a,l){N=t;var o=0;do{if(Dl&&(Vl=null),Yo=0,Dl=!1,25<=o)throw Error(y(301));if(o+=1,xt=W=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}T.H=kp,i=e(a,l)}while(Dl);return i}function r1(){var t=T.H,e=t.useState()[0];return e=typeof e.then=="function"?ti(e):e,t=t.useState()[0],(W!==null?W.memoizedState:null)!==t&&(N.flags|=1024),e}function Oc(){var t=gn!==0;return gn=0,t}function Tc(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function Rc(t){if(vn){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}vn=!1}We=0,xt=W=N=null,Dl=!1,Yo=gn=0,Vl=null}function qt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xt===null?N.memoizedState=xt=t:xt=xt.next=t,xt}function vt(){if(W===null){var t=N.alternate;t=t!==null?t.memoizedState:null}else t=W.next;var e=xt===null?N.memoizedState:xt.next;if(e!==null)xt=e,W=t;else{if(t===null)throw N.alternate===null?Error(y(467)):Error(y(310));W=t,t={memoizedState:W.memoizedState,baseState:W.baseState,baseQueue:W.baseQueue,queue:W.queue,next:null},xt===null?N.memoizedState=xt=t:xt=xt.next=t}return xt}function kn(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ti(t){var e=Yo;return Yo+=1,Vl===null&&(Vl=[]),t=ap(Vl,t,e),e=N,(xt===null?e.memoizedState:xt.next)===null&&(e=e.alternate,T.H=e===null||e.memoizedState===null?Qp:Hc),t}function Yn(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ti(t);if(t.$$typeof===Le)return Rt(t)}throw Error(y(438,String(t)))}function Dc(t){var e=null,a=N.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var l=N.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(o){return o.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=kn(),N.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),l=0;l<t;l++)a[l]=Z0;return e.index++,a}function Pe(t,e){return typeof e=="function"?e(t):e}function Zi(t){var e=vt();return Vc(e,W,t)}function Vc(t,e,a){var l=t.queue;if(l===null)throw Error(y(311));l.lastRenderedReducer=a;var o=t.baseQueue,i=l.pending;if(i!==null){if(o!==null){var n=o.next;o.next=i.next,i.next=n}e.baseQueue=o=i,l.pending=null}if(i=t.baseState,o===null)t.memoizedState=i;else{e=o.next;var u=n=null,r=null,c=e,p=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(Y&d)===d:(We&d)===d){var m=c.revertLane;if(m===0)r!==null&&(r=r.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===kl&&(p=!0);else if((We&m)===m){c=c.next,m===kl&&(p=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},r===null?(u=r=d,n=i):r=r.next=d,N.lanes|=m,wa|=m;d=c.action,Ja&&a(i,d),i=c.hasEagerState?c.eagerState:a(i,d)}else m={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},r===null?(u=r=m,n=i):r=r.next=m,N.lanes|=d,wa|=d;c=c.next}while(c!==null&&c!==e);if(r===null?n=i:r.next=u,!ie(i,t.memoizedState)&&(bt=!0,p&&(a=Tl,a!==null)))throw a;t.memoizedState=i,t.baseState=n,t.baseQueue=r,l.lastRenderedState=i}return o===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function Ku(t){var e=vt(),a=e.queue;if(a===null)throw Error(y(311));a.lastRenderedReducer=t;var l=a.dispatch,o=a.pending,i=e.memoizedState;if(o!==null){a.pending=null;var n=o=o.next;do i=t(i,n.action),n=n.next;while(n!==o);ie(i,e.memoizedState)||(bt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),a.lastRenderedState=i}return[i,l]}function sp(t,e,a){var l=N,o=vt(),i=H;if(i){if(a===void 0)throw Error(y(407));a=a()}else a=e();var n=!ie((W||o).memoizedState,a);if(n&&(o.memoizedState=a,bt=!0),o=o.queue,Nc(dp.bind(null,l,o,t),[t]),o.getSnapshot!==e||n||xt!==null&&xt.memoizedState.tag&1){if(l.flags|=2048,Hl(9,{destroy:void 0},mp.bind(null,l,o,a,e),null),P===null)throw Error(y(349));i||(We&127)!==0||fp(l,e,a)}return a}function fp(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=N.updateQueue,e===null?(e=kn(),N.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function mp(t,e,a,l){e.value=a,e.getSnapshot=l,pp(e)&&vp(t)}function dp(t,e,a){return a(function(){pp(e)&&vp(t)})}function pp(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!ie(t,a)}catch{return!0}}function vp(t){var e=el(t,2);e!==null&&Zt(e,t,2)}function Qr(t){var e=qt();if(typeof t=="function"){var a=t;if(t=a(),Ja){da(!0);try{a()}finally{da(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pe,lastRenderedState:t},e}function gp(t,e,a,l){return t.baseState=a,Vc(t,W,typeof l=="function"?l:Pe)}function c1(t,e,a,l,o){if(qn(t))throw Error(y(485));if(t=e.action,t!==null){var i={payload:o,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(n){i.listeners.push(n)}};T.T!==null?a(!0):i.isTransition=!1,l(i),a=e.pending,a===null?(i.next=e.pending=i,hp(e,i)):(i.next=a.next,e.pending=a.next=i)}}function hp(t,e){var a=e.action,l=e.payload,o=t.state;if(e.isTransition){var i=T.T,n={};T.T=n;try{var u=a(o,l),r=T.S;r!==null&&r(n,u),gm(t,e,u)}catch(c){kr(t,e,c)}finally{i!==null&&n.types!==null&&(i.types=n.types),T.T=i}}else try{i=a(o,l),gm(t,e,i)}catch(c){kr(t,e,c)}}function gm(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){hm(t,e,l)},function(l){return kr(t,e,l)}):hm(t,e,a)}function hm(t,e,a){e.status="fulfilled",e.value=a,xp(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,hp(t,a)))}function kr(t,e,a){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=a,xp(e),e=e.next;while(e!==l)}t.action=null}function xp(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function yp(t,e){return e}function xm(t,e){if(H){var a=P.formState;if(a!==null){t:{var l=N;if(H){if(ot){e:{for(var o=ot,i=ve;o.nodeType!==8;){if(!i){o=null;break e}if(o=he(o.nextSibling),o===null){o=null;break e}}i=o.data,o=i==="F!"||i==="F"?o:null}if(o){ot=he(o.nextSibling),l=o.data==="F!";break t}}Ea(l)}l=!1}l&&(e=a[0])}}return a=qt(),a.memoizedState=a.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yp,lastRenderedState:e},a.queue=l,a=Vp.bind(null,N,l),l.dispatch=a,l=Qr(!1),i=Yc.bind(null,N,!1,l.queue),l=qt(),o={state:e,dispatch:null,action:t,pending:null},l.queue=o,a=c1.bind(null,N,o,i,a),o.dispatch=a,l.memoizedState=t,[e,a,!1]}function ym(t){var e=vt();return _p(e,W,t)}function _p(t,e,a){if(e=Vc(t,e,yp)[0],t=Zi(Pe)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=ti(e)}catch(n){throw n===Jl?Qn:n}else l=e;e=vt();var o=e.queue,i=o.dispatch;return a!==e.memoizedState&&(N.flags|=2048,Hl(9,{destroy:void 0},s1.bind(null,o,a),null)),[l,i,t]}function s1(t,e){t.action=e}function _m(t){var e=vt(),a=W;if(a!==null)return _p(e,a,t);vt(),e=e.memoizedState,a=vt();var l=a.queue.dispatch;return a.memoizedState=t,[e,l,!1]}function Hl(t,e,a,l){return t={tag:t,create:a,deps:l,inst:e,next:null},e=N.updateQueue,e===null&&(e=kn(),N.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(l=a.next,a.next=t,t.next=l,e.lastEffect=t),t}function bp(){return vt().memoizedState}function Ki(t,e,a,l){var o=qt();N.flags|=t,o.memoizedState=Hl(1|e,{destroy:void 0},a,l===void 0?null:l)}function Hn(t,e,a,l){var o=vt();l=l===void 0?null:l;var i=o.memoizedState.inst;W!==null&&l!==null&&Mc(l,W.memoizedState.deps)?o.memoizedState=Hl(e,i,a,l):(N.flags|=t,o.memoizedState=Hl(1|e,i,a,l))}function bm(t,e){Ki(8390656,8,t,e)}function Nc(t,e){Hn(2048,8,t,e)}function f1(t){N.flags|=4;var e=N.updateQueue;if(e===null)e=kn(),N.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function Sp(t){var e=vt().memoizedState;return f1({ref:e,nextImpl:t}),function(){if((F&2)!==0)throw Error(y(440));return e.impl.apply(void 0,arguments)}}function Ap(t,e){return Hn(4,2,t,e)}function Cp(t,e){return Hn(4,4,t,e)}function Bp(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Up(t,e,a){a=a!=null?a.concat([t]):null,Hn(4,4,Bp.bind(null,e,t),a)}function Gc(){}function zp(t,e){var a=vt();e=e===void 0?null:e;var l=a.memoizedState;return e!==null&&Mc(e,l[1])?l[0]:(a.memoizedState=[t,e],t)}function Ep(t,e){var a=vt();e=e===void 0?null:e;var l=a.memoizedState;if(e!==null&&Mc(e,l[1]))return l[0];if(l=t(),Ja){da(!0);try{t()}finally{da(!1)}}return a.memoizedState=[l,e],l}function Qc(t,e,a){return a===void 0||(We&1073741824)!==0&&(Y&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=gv(),N.lanes|=t,wa|=t,a)}function Mp(t,e,a,l){return ie(a,e)?a:Yl.current!==null?(t=Qc(t,a,l),ie(t,e)||(bt=!0),t):(We&42)===0||(We&1073741824)!==0&&(Y&261930)===0?(bt=!0,t.memoizedState=a):(t=gv(),N.lanes|=t,wa|=t,e)}function wp(t,e,a,l,o){var i=L.p;L.p=i!==0&&8>i?i:8;var n=T.T,u={};T.T=u,Yc(t,!1,e,a);try{var r=o(),c=T.S;if(c!==null&&c(u,r),r!==null&&typeof r=="object"&&typeof r.then=="function"){var p=n1(r,l);zo(t,e,p,oe(t))}else zo(t,e,l,oe(t))}catch(d){zo(t,e,{then:function(){},status:"rejected",reason:d},oe())}finally{L.p=i,n!==null&&u.types!==null&&(n.types=u.types),T.T=n}}function m1(){}function Yr(t,e,a,l){if(t.tag!==5)throw Error(y(476));var o=Op(t).queue;wp(t,o,e,qa,a===null?m1:function(){return Tp(t),a(l)})}function Op(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:qa,baseState:qa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pe,lastRenderedState:qa},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pe,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Tp(t){var e=Op(t);e.next===null&&(e=t.alternate.memoizedState),zo(t,e.next.queue,{},oe())}function kc(){return Rt(Lo)}function Rp(){return vt().memoizedState}function Dp(){return vt().memoizedState}function d1(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=oe();t=_a(a);var l=ba(e,t,a);l!==null&&(Zt(l,e,a),Co(l,e,a)),e={cache:Cc()},t.payload=e;return}e=e.return}}function p1(t,e,a){var l=oe();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},qn(t)?Np(e,a):(a=_c(t,e,a,l),a!==null&&(Zt(a,t,l),Gp(a,e,l)))}function Vp(t,e,a){var l=oe();zo(t,e,a,l)}function zo(t,e,a,l){var o={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(qn(t))Np(e,o);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var n=e.lastRenderedState,u=i(n,a);if(o.hasEagerState=!0,o.eagerState=u,ie(u,n))return Gn(t,e,o,0),P===null&&Nn(),!1}catch{}if(a=_c(t,e,o,l),a!==null)return Zt(a,t,l),Gp(a,e,l),!0}return!1}function Yc(t,e,a,l){if(l={lane:2,revertLane:Ic(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},qn(t)){if(e)throw Error(y(479))}else e=_c(t,a,l,2),e!==null&&Zt(e,t,2)}function qn(t){var e=t.alternate;return t===N||e!==null&&e===N}function Np(t,e){Dl=vn=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function Gp(t,e,a){if((a&4194048)!==0){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,Sd(t,a)}}var Ho={readContext:Rt,use:Yn,useCallback:st,useContext:st,useEffect:st,useImperativeHandle:st,useLayoutEffect:st,useInsertionEffect:st,useMemo:st,useReducer:st,useRef:st,useState:st,useDebugValue:st,useDeferredValue:st,useTransition:st,useSyncExternalStore:st,useId:st,useHostTransitionStatus:st,useFormState:st,useActionState:st,useOptimistic:st,useMemoCache:st,useCacheRefresh:st};Ho.useEffectEvent=st;var Qp={readContext:Rt,use:Yn,useCallback:function(t,e){return qt().memoizedState=[t,e===void 0?null:e],t},useContext:Rt,useEffect:bm,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,Ki(4194308,4,Bp.bind(null,e,t),a)},useLayoutEffect:function(t,e){return Ki(4194308,4,t,e)},useInsertionEffect:function(t,e){Ki(4,2,t,e)},useMemo:function(t,e){var a=qt();e=e===void 0?null:e;var l=t();if(Ja){da(!0);try{t()}finally{da(!1)}}return a.memoizedState=[l,e],l},useReducer:function(t,e,a){var l=qt();if(a!==void 0){var o=a(e);if(Ja){da(!0);try{a(e)}finally{da(!1)}}}else o=e;return l.memoizedState=l.baseState=o,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:o},l.queue=t,t=t.dispatch=p1.bind(null,N,t),[l.memoizedState,t]},useRef:function(t){var e=qt();return t={current:t},e.memoizedState=t},useState:function(t){t=Qr(t);var e=t.queue,a=Vp.bind(null,N,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:Gc,useDeferredValue:function(t,e){var a=qt();return Qc(a,t,e)},useTransition:function(){var t=Qr(!1);return t=wp.bind(null,N,t.queue,!0,!1),qt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var l=N,o=qt();if(H){if(a===void 0)throw Error(y(407));a=a()}else{if(a=e(),P===null)throw Error(y(349));(Y&127)!==0||fp(l,e,a)}o.memoizedState=a;var i={value:a,getSnapshot:e};return o.queue=i,bm(dp.bind(null,l,i,t),[t]),l.flags|=2048,Hl(9,{destroy:void 0},mp.bind(null,l,i,a,e),null),a},useId:function(){var t=qt(),e=P.identifierPrefix;if(H){var a=we,l=Me;a=(l&~(1<<32-le(l)-1)).toString(32)+a,e="_"+e+"R_"+a,a=gn++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=u1++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:kc,useFormState:xm,useActionState:xm,useOptimistic:function(t){var e=qt();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Yc.bind(null,N,!0,a),a.dispatch=e,[t,e]},useMemoCache:Dc,useCacheRefresh:function(){return qt().memoizedState=d1.bind(null,N)},useEffectEvent:function(t){var e=qt(),a={impl:t};return e.memoizedState=a,function(){if((F&2)!==0)throw Error(y(440));return a.impl.apply(void 0,arguments)}}},Hc={readContext:Rt,use:Yn,useCallback:zp,useContext:Rt,useEffect:Nc,useImperativeHandle:Up,useInsertionEffect:Ap,useLayoutEffect:Cp,useMemo:Ep,useReducer:Zi,useRef:bp,useState:function(){return Zi(Pe)},useDebugValue:Gc,useDeferredValue:function(t,e){var a=vt();return Mp(a,W.memoizedState,t,e)},useTransition:function(){var t=Zi(Pe)[0],e=vt().memoizedState;return[typeof t=="boolean"?t:ti(t),e]},useSyncExternalStore:sp,useId:Rp,useHostTransitionStatus:kc,useFormState:ym,useActionState:ym,useOptimistic:function(t,e){var a=vt();return gp(a,W,t,e)},useMemoCache:Dc,useCacheRefresh:Dp};Hc.useEffectEvent=Sp;var kp={readContext:Rt,use:Yn,useCallback:zp,useContext:Rt,useEffect:Nc,useImperativeHandle:Up,useInsertionEffect:Ap,useLayoutEffect:Cp,useMemo:Ep,useReducer:Ku,useRef:bp,useState:function(){return Ku(Pe)},useDebugValue:Gc,useDeferredValue:function(t,e){var a=vt();return W===null?Qc(a,t,e):Mp(a,W.memoizedState,t,e)},useTransition:function(){var t=Ku(Pe)[0],e=vt().memoizedState;return[typeof t=="boolean"?t:ti(t),e]},useSyncExternalStore:sp,useId:Rp,useHostTransitionStatus:kc,useFormState:_m,useActionState:_m,useOptimistic:function(t,e){var a=vt();return W!==null?gp(a,W,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Dc,useCacheRefresh:Dp};kp.useEffectEvent=Sp;function Iu(t,e,a,l){e=t.memoizedState,a=a(l,e),a=a==null?e:it({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Hr={enqueueSetState:function(t,e,a){t=t._reactInternals;var l=oe(),o=_a(l);o.payload=e,a!=null&&(o.callback=a),e=ba(t,o,l),e!==null&&(Zt(e,t,l),Co(e,t,l))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var l=oe(),o=_a(l);o.tag=1,o.payload=e,a!=null&&(o.callback=a),e=ba(t,o,l),e!==null&&(Zt(e,t,l),Co(e,t,l))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=oe(),l=_a(a);l.tag=2,e!=null&&(l.callback=e),e=ba(t,l,a),e!==null&&(Zt(e,t,a),Co(e,t,a))}};function Sm(t,e,a,l,o,i,n){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,i,n):e.prototype&&e.prototype.isPureReactComponent?!No(a,l)||!No(o,i):!0}function Am(t,e,a,l){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,l),e.state!==t&&Hr.enqueueReplaceState(e,e.state,null)}function Wa(t,e){var a=e;if("ref"in e){a={};for(var l in e)l!=="ref"&&(a[l]=e[l])}if(t=t.defaultProps){a===e&&(a=it({},a));for(var o in t)a[o]===void 0&&(a[o]=t[o])}return a}function Yp(t){rn(t)}function Hp(t){console.error(t)}function qp(t){rn(t)}function hn(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function Cm(t,e,a){try{var l=t.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function qr(t,e,a){return a=_a(a),a.tag=3,a.payload={element:null},a.callback=function(){hn(t,e)},a}function Fp(t){return t=_a(t),t.tag=3,t}function Lp(t,e,a,l){var o=a.type.getDerivedStateFromError;if(typeof o=="function"){var i=l.value;t.payload=function(){return o(i)},t.callback=function(){Cm(e,a,l)}}var n=a.stateNode;n!==null&&typeof n.componentDidCatch=="function"&&(t.callback=function(){Cm(e,a,l),typeof o!="function"&&(Sa===null?Sa=new Set([this]):Sa.add(this));var u=l.stack;this.componentDidCatch(l.value,{componentStack:u!==null?u:""})})}function v1(t,e,a,l,o){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=a.alternate,e!==null&&Il(e,a,o,!0),a=ne.current,a!==null){switch(a.tag){case 31:case 13:return ge===null?Sn():a.alternate===null&&ft===0&&(ft=3),a.flags&=-257,a.flags|=65536,a.lanes=o,l===mn?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([l]):e.add(l),nr(t,l,o)),!1;case 22:return a.flags|=65536,l===mn?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([l]):a.add(l)),nr(t,l,o)),!1}throw Error(y(435,a.tag))}return nr(t,l,o),Sn(),!1}if(H)return e=ne.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=o,l!==Mr&&(t=Error(y(422),{cause:l}),Qo(pe(t,a)))):(l!==Mr&&(e=Error(y(423),{cause:l}),Qo(pe(e,a))),t=t.current.alternate,t.flags|=65536,o&=-o,t.lanes|=o,l=pe(l,a),o=qr(t.stateNode,l,o),Zu(t,o),ft!==4&&(ft=2)),!1;var i=Error(y(520),{cause:l});if(i=pe(i,a),wo===null?wo=[i]:wo.push(i),ft!==4&&(ft=2),e===null)return!0;l=pe(l,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=o&-o,a.lanes|=t,t=qr(a.stateNode,l,t),Zu(a,t),!1;case 1:if(e=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Sa===null||!Sa.has(i))))return a.flags|=65536,o&=-o,a.lanes|=o,o=Fp(o),Lp(o,t,a,l),Zu(a,o),!1}a=a.return}while(a!==null);return!1}var qc=Error(y(461)),bt=!1;function wt(t,e,a,l){e.child=t===null?op(e,null,a,l):Ia(e,t.child,a,l)}function Bm(t,e,a,l,o){a=a.render;var i=e.ref;if("ref"in l){var n={};for(var u in l)u!=="ref"&&(n[u]=l[u])}else n=l;return Ka(e),l=wc(t,e,a,n,i,o),u=Oc(),t!==null&&!bt?(Tc(t,e,o),$e(t,e,o)):(H&&u&&Sc(e),e.flags|=1,wt(t,e,l,o),e.child)}function Um(t,e,a,l,o){if(t===null){var i=a.type;return typeof i=="function"&&!bc(i)&&i.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=i,Xp(t,e,i,l,o)):(t=Xi(a.type,null,l,e,e.mode,o),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!Fc(t,o)){var n=i.memoizedProps;if(a=a.compare,a=a!==null?a:No,a(n,l)&&t.ref===e.ref)return $e(t,e,o)}return e.flags|=1,t=Ze(i,l),t.ref=e.ref,t.return=e,e.child=t}function Xp(t,e,a,l,o){if(t!==null){var i=t.memoizedProps;if(No(i,l)&&t.ref===e.ref)if(bt=!1,e.pendingProps=l=i,Fc(t,o))(t.flags&131072)!==0&&(bt=!0);else return e.lanes=t.lanes,$e(t,e,o)}return Fr(t,e,a,l,o)}function jp(t,e,a,l){var o=l.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,t!==null){for(l=e.child=t.child,o=0;l!==null;)o=o|l.lanes|l.childLanes,l=l.sibling;l=o&~i}else l=0,e.child=null;return zm(t,e,i,a,l)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&ji(e,i!==null?i.cachePool:null),i!==null?vm(e,i):Nr(),up(e);else return l=e.lanes=536870912,zm(t,e,i!==null?i.baseLanes|a:a,a,l)}else i!==null?(ji(e,i.cachePool),vm(e,i),fa(e),e.memoizedState=null):(t!==null&&ji(e,null),Nr(),fa(e));return wt(t,e,o,a),e.child}function xo(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function zm(t,e,a,l,o){var i=Bc();return i=i===null?null:{parent:_t._currentValue,pool:i},e.memoizedState={baseLanes:a,cachePool:i},t!==null&&ji(e,null),Nr(),up(e),t!==null&&Il(t,e,l,!0),e.childLanes=o,null}function Ii(t,e){return e=xn({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Em(t,e,a){return Ia(e,t.child,null,a),t=Ii(e,e.pendingProps),t.flags|=2,Pt(e),e.memoizedState=null,t}function g1(t,e,a){var l=e.pendingProps,o=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(H){if(l.mode==="hidden")return t=Ii(e,l),e.lanes=536870912,xo(null,t);if(Gr(e),(t=ot)?(t=Qv(t,ve),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:za!==null?{id:Me,overflow:we}:null,retryLane:536870912,hydrationErrors:null},a=Wd(t),a.return=e,e.child=a,Tt=e,ot=null)):t=null,t===null)throw Ea(e);return e.lanes=536870912,null}return Ii(e,l)}var i=t.memoizedState;if(i!==null){var n=i.dehydrated;if(Gr(e),o)if(e.flags&256)e.flags&=-257,e=Em(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(y(558));else if(bt||Il(t,e,a,!1),o=(a&t.childLanes)!==0,bt||o){if(l=P,l!==null&&(n=Ad(l,a),n!==0&&n!==i.retryLane))throw i.retryLane=n,el(t,n),Zt(l,t,n),qc;Sn(),e=Em(t,e,a)}else t=i.treeContext,ot=he(n.nextSibling),Tt=e,H=!0,ya=null,ve=!1,t!==null&&$d(e,t),e=Ii(e,l),e.flags|=4096;return e}return t=Ze(t.child,{mode:l.mode,children:l.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Ji(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(y(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function Fr(t,e,a,l,o){return Ka(e),a=wc(t,e,a,l,void 0,o),l=Oc(),t!==null&&!bt?(Tc(t,e,o),$e(t,e,o)):(H&&l&&Sc(e),e.flags|=1,wt(t,e,a,o),e.child)}function Mm(t,e,a,l,o,i){return Ka(e),e.updateQueue=null,a=cp(e,l,a,o),rp(t),l=Oc(),t!==null&&!bt?(Tc(t,e,i),$e(t,e,i)):(H&&l&&Sc(e),e.flags|=1,wt(t,e,a,i),e.child)}function wm(t,e,a,l,o){if(Ka(e),e.stateNode===null){var i=Bl,n=a.contextType;typeof n=="object"&&n!==null&&(i=Rt(n)),i=new a(l,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Hr,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=l,i.state=e.memoizedState,i.refs={},zc(e),n=a.contextType,i.context=typeof n=="object"&&n!==null?Rt(n):Bl,i.state=e.memoizedState,n=a.getDerivedStateFromProps,typeof n=="function"&&(Iu(e,a,n,l),i.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(n=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),n!==i.state&&Hr.enqueueReplaceState(i,i.state,null),Uo(e,l,i,o),Bo(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(t===null){i=e.stateNode;var u=e.memoizedProps,r=Wa(a,u);i.props=r;var c=i.context,p=a.contextType;n=Bl,typeof p=="object"&&p!==null&&(n=Rt(p));var d=a.getDerivedStateFromProps;p=typeof d=="function"||typeof i.getSnapshotBeforeUpdate=="function",u=e.pendingProps!==u,p||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u||c!==n)&&Am(e,i,l,n),ra=!1;var m=e.memoizedState;i.state=m,Uo(e,l,i,o),Bo(),c=e.memoizedState,u||m!==c||ra?(typeof d=="function"&&(Iu(e,a,d,l),c=e.memoizedState),(r=ra||Sm(e,a,r,l,m,c,n))?(p||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=c),i.props=l,i.state=c,i.context=n,l=r):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{i=e.stateNode,Dr(t,e),n=e.memoizedProps,p=Wa(a,n),i.props=p,d=e.pendingProps,m=i.context,c=a.contextType,r=Bl,typeof c=="object"&&c!==null&&(r=Rt(c)),u=a.getDerivedStateFromProps,(c=typeof u=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(n!==d||m!==r)&&Am(e,i,l,r),ra=!1,m=e.memoizedState,i.state=m,Uo(e,l,i,o),Bo();var g=e.memoizedState;n!==d||m!==g||ra||t!==null&&t.dependencies!==null&&fn(t.dependencies)?(typeof u=="function"&&(Iu(e,a,u,l),g=e.memoizedState),(p=ra||Sm(e,a,p,l,m,g,r)||t!==null&&t.dependencies!==null&&fn(t.dependencies))?(c||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,g,r),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,g,r)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||n===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||n===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=g),i.props=l,i.state=g,i.context=r,l=p):(typeof i.componentDidUpdate!="function"||n===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||n===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),l=!1)}return i=l,Ji(t,e),l=(e.flags&128)!==0,i||l?(i=e.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&l?(e.child=Ia(e,t.child,null,o),e.child=Ia(e,null,a,o)):wt(t,e,a,o),e.memoizedState=i.state,t=e.child):t=$e(t,e,o),t}function Om(t,e,a,l){return Za(),e.flags|=256,wt(t,e,a,l),e.child}var Ju={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Wu(t){return{baseLanes:t,cachePool:ep()}}function Pu(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=te),t}function Zp(t,e,a){var l=e.pendingProps,o=!1,i=(e.flags&128)!==0,n;if((n=i)||(n=t!==null&&t.memoizedState===null?!1:(pt.current&2)!==0),n&&(o=!0,e.flags&=-129),n=(e.flags&32)!==0,e.flags&=-33,t===null){if(H){if(o?sa(e):fa(e),(t=ot)?(t=Qv(t,ve),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:za!==null?{id:Me,overflow:we}:null,retryLane:536870912,hydrationErrors:null},a=Wd(t),a.return=e,e.child=a,Tt=e,ot=null)):t=null,t===null)throw Ea(e);return lc(t)?e.lanes=32:e.lanes=536870912,null}var u=l.children;return l=l.fallback,o?(fa(e),o=e.mode,u=xn({mode:"hidden",children:u},o),l=Fa(l,o,a,null),u.return=e,l.return=e,u.sibling=l,e.child=u,l=e.child,l.memoizedState=Wu(a),l.childLanes=Pu(t,n,a),e.memoizedState=Ju,xo(null,l)):(sa(e),Lr(e,u))}var r=t.memoizedState;if(r!==null&&(u=r.dehydrated,u!==null)){if(i)e.flags&256?(sa(e),e.flags&=-257,e=$u(t,e,a)):e.memoizedState!==null?(fa(e),e.child=t.child,e.flags|=128,e=null):(fa(e),u=l.fallback,o=e.mode,l=xn({mode:"visible",children:l.children},o),u=Fa(u,o,a,null),u.flags|=2,l.return=e,u.return=e,l.sibling=u,e.child=l,Ia(e,t.child,null,a),l=e.child,l.memoizedState=Wu(a),l.childLanes=Pu(t,n,a),e.memoizedState=Ju,e=xo(null,l));else if(sa(e),lc(u)){if(n=u.nextSibling&&u.nextSibling.dataset,n)var c=n.dgst;n=c,l=Error(y(419)),l.stack="",l.digest=n,Qo({value:l,source:null,stack:null}),e=$u(t,e,a)}else if(bt||Il(t,e,a,!1),n=(a&t.childLanes)!==0,bt||n){if(n=P,n!==null&&(l=Ad(n,a),l!==0&&l!==r.retryLane))throw r.retryLane=l,el(t,l),Zt(n,t,l),qc;ac(u)||Sn(),e=$u(t,e,a)}else ac(u)?(e.flags|=192,e.child=t.child,e=null):(t=r.treeContext,ot=he(u.nextSibling),Tt=e,H=!0,ya=null,ve=!1,t!==null&&$d(e,t),e=Lr(e,l.children),e.flags|=4096);return e}return o?(fa(e),u=l.fallback,o=e.mode,r=t.child,c=r.sibling,l=Ze(r,{mode:"hidden",children:l.children}),l.subtreeFlags=r.subtreeFlags&65011712,c!==null?u=Ze(c,u):(u=Fa(u,o,a,null),u.flags|=2),u.return=e,l.return=e,l.sibling=u,e.child=l,xo(null,l),l=e.child,u=t.child.memoizedState,u===null?u=Wu(a):(o=u.cachePool,o!==null?(r=_t._currentValue,o=o.parent!==r?{parent:r,pool:r}:o):o=ep(),u={baseLanes:u.baseLanes|a,cachePool:o}),l.memoizedState=u,l.childLanes=Pu(t,n,a),e.memoizedState=Ju,xo(t.child,l)):(sa(e),a=t.child,t=a.sibling,a=Ze(a,{mode:"visible",children:l.children}),a.return=e,a.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=a,e.memoizedState=null,a)}function Lr(t,e){return e=xn({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function xn(t,e){return t=$t(22,t,null,e),t.lanes=0,t}function $u(t,e,a){return Ia(e,t.child,null,a),t=Lr(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Tm(t,e,a){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e),Or(t.return,e,a)}function tr(t,e,a,l,o,i){var n=t.memoizedState;n===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:o,treeForkCount:i}:(n.isBackwards=e,n.rendering=null,n.renderingStartTime=0,n.last=l,n.tail=a,n.tailMode=o,n.treeForkCount=i)}function Kp(t,e,a){var l=e.pendingProps,o=l.revealOrder,i=l.tail;l=l.children;var n=pt.current,u=(n&2)!==0;if(u?(n=n&1|2,e.flags|=128):n&=1,et(pt,n),wt(t,e,l,a),l=H?Go:0,!u&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Tm(t,a,e);else if(t.tag===19)Tm(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(o){case"forwards":for(a=e.child,o=null;a!==null;)t=a.alternate,t!==null&&pn(t)===null&&(o=a),a=a.sibling;a=o,a===null?(o=e.child,e.child=null):(o=a.sibling,a.sibling=null),tr(e,!1,o,a,i,l);break;case"backwards":case"unstable_legacy-backwards":for(a=null,o=e.child,e.child=null;o!==null;){if(t=o.alternate,t!==null&&pn(t)===null){e.child=o;break}t=o.sibling,o.sibling=a,a=o,o=t}tr(e,!0,a,null,i,l);break;case"together":tr(e,!1,null,null,void 0,l);break;default:e.memoizedState=null}return e.child}function $e(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),wa|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(Il(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(y(153));if(e.child!==null){for(t=e.child,a=Ze(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=Ze(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Fc(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&fn(t)))}function h1(t,e,a){switch(e.tag){case 3:ln(e,e.stateNode.containerInfo),ca(e,_t,t.memoizedState.cache),Za();break;case 27:case 5:xr(e);break;case 4:ln(e,e.stateNode.containerInfo);break;case 10:ca(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Gr(e),null;break;case 13:var l=e.memoizedState;if(l!==null)return l.dehydrated!==null?(sa(e),e.flags|=128,null):(a&e.child.childLanes)!==0?Zp(t,e,a):(sa(e),t=$e(t,e,a),t!==null?t.sibling:null);sa(e);break;case 19:var o=(t.flags&128)!==0;if(l=(a&e.childLanes)!==0,l||(Il(t,e,a,!1),l=(a&e.childLanes)!==0),o){if(l)return Kp(t,e,a);e.flags|=128}if(o=e.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),et(pt,pt.current),l)break;return null;case 22:return e.lanes=0,jp(t,e,a,e.pendingProps);case 24:ca(e,_t,t.memoizedState.cache)}return $e(t,e,a)}function Ip(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)bt=!0;else{if(!Fc(t,a)&&(e.flags&128)===0)return bt=!1,h1(t,e,a);bt=(t.flags&131072)!==0}else bt=!1,H&&(e.flags&1048576)!==0&&Pd(e,Go,e.index);switch(e.lanes=0,e.tag){case 16:t:{var l=e.pendingProps;if(t=Ya(e.elementType),e.type=t,typeof t=="function")bc(t)?(l=Wa(t,l),e.tag=1,e=wm(null,e,t,l,a)):(e.tag=0,e=Fr(null,e,t,l,a));else{if(t!=null){var o=t.$$typeof;if(o===uc){e.tag=11,e=Bm(null,e,t,l,a);break t}else if(o===rc){e.tag=14,e=Um(null,e,t,l,a);break t}}throw e=gr(t)||t,Error(y(306,e,""))}}return e;case 0:return Fr(t,e,e.type,e.pendingProps,a);case 1:return l=e.type,o=Wa(l,e.pendingProps),wm(t,e,l,o,a);case 3:t:{if(ln(e,e.stateNode.containerInfo),t===null)throw Error(y(387));l=e.pendingProps;var i=e.memoizedState;o=i.element,Dr(t,e),Uo(e,l,null,a);var n=e.memoizedState;if(l=n.cache,ca(e,_t,l),l!==i.cache&&Tr(e,[_t],a,!0),Bo(),l=n.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:n.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=Om(t,e,l,a);break t}else if(l!==o){o=pe(Error(y(424)),e),Qo(o),e=Om(t,e,l,a);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,ot=he(t.firstChild),Tt=e,H=!0,ya=null,ve=!0,a=op(e,null,l,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Za(),l===o){e=$e(t,e,a);break t}wt(t,e,l,a)}e=e.child}return e;case 26:return Ji(t,e),t===null?(a=td(e.type,null,e.pendingProps,null))?e.memoizedState=a:H||(a=e.type,t=e.pendingProps,l=Un(xa.current).createElement(a),l[Ot]=e,l[Kt]=t,Dt(l,a,t),zt(l),e.stateNode=l):e.memoizedState=td(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return xr(e),t===null&&H&&(l=e.stateNode=kv(e.type,e.pendingProps,xa.current),Tt=e,ve=!0,o=ot,Ta(e.type)?(oc=o,ot=he(l.firstChild)):ot=o),wt(t,e,e.pendingProps.children,a),Ji(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&H&&((o=l=ot)&&(l=X1(l,e.type,e.pendingProps,ve),l!==null?(e.stateNode=l,Tt=e,ot=he(l.firstChild),ve=!1,o=!0):o=!1),o||Ea(e)),xr(e),o=e.type,i=e.pendingProps,n=t!==null?t.memoizedProps:null,l=i.children,tc(o,i)?l=null:n!==null&&tc(o,n)&&(e.flags|=32),e.memoizedState!==null&&(o=wc(t,e,r1,null,null,a),Lo._currentValue=o),Ji(t,e),wt(t,e,l,a),e.child;case 6:return t===null&&H&&((t=a=ot)&&(a=j1(a,e.pendingProps,ve),a!==null?(e.stateNode=a,Tt=e,ot=null,t=!0):t=!1),t||Ea(e)),null;case 13:return Zp(t,e,a);case 4:return ln(e,e.stateNode.containerInfo),l=e.pendingProps,t===null?e.child=Ia(e,null,l,a):wt(t,e,l,a),e.child;case 11:return Bm(t,e,e.type,e.pendingProps,a);case 7:return wt(t,e,e.pendingProps,a),e.child;case 8:return wt(t,e,e.pendingProps.children,a),e.child;case 12:return wt(t,e,e.pendingProps.children,a),e.child;case 10:return l=e.pendingProps,ca(e,e.type,l.value),wt(t,e,l.children,a),e.child;case 9:return o=e.type._context,l=e.pendingProps.children,Ka(e),o=Rt(o),l=l(o),e.flags|=1,wt(t,e,l,a),e.child;case 14:return Um(t,e,e.type,e.pendingProps,a);case 15:return Xp(t,e,e.type,e.pendingProps,a);case 19:return Kp(t,e,a);case 31:return g1(t,e,a);case 22:return jp(t,e,a,e.pendingProps);case 24:return Ka(e),l=Rt(_t),t===null?(o=Bc(),o===null&&(o=P,i=Cc(),o.pooledCache=i,i.refCount++,i!==null&&(o.pooledCacheLanes|=a),o=i),e.memoizedState={parent:l,cache:o},zc(e),ca(e,_t,o)):((t.lanes&a)!==0&&(Dr(t,e),Uo(e,null,null,a),Bo()),o=t.memoizedState,i=e.memoizedState,o.parent!==l?(o={parent:l,cache:l},e.memoizedState=o,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=o),ca(e,_t,l)):(l=i.cache,ca(e,_t,l),l!==o.cache&&Tr(e,[_t],a,!0))),wt(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(y(156,e.tag))}function Qe(t){t.flags|=4}function er(t,e,a,l,o){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(o&335544128)===o)if(t.stateNode.complete)t.flags|=8192;else if(yv())t.flags|=8192;else throw Xa=mn,Uc}else t.flags&=-16777217}function Rm(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!qv(e))if(yv())t.flags|=8192;else throw Xa=mn,Uc}function Di(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?_d():536870912,t.lanes|=e,ql|=e)}function so(t,e){if(!H)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function lt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,l=0;if(e)for(var o=t.child;o!==null;)a|=o.lanes|o.childLanes,l|=o.subtreeFlags&65011712,l|=o.flags&65011712,o.return=t,o=o.sibling;else for(o=t.child;o!==null;)a|=o.lanes|o.childLanes,l|=o.subtreeFlags,l|=o.flags,o.return=t,o=o.sibling;return t.subtreeFlags|=l,t.childLanes=a,e}function x1(t,e,a){var l=e.pendingProps;switch(Ac(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return lt(e),null;case 1:return lt(e),null;case 3:return a=e.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),Ke(_t),Nl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(dl(e)?Qe(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ju())),lt(e),null;case 26:var o=e.type,i=e.memoizedState;return t===null?(Qe(e),i!==null?(lt(e),Rm(e,i)):(lt(e),er(e,o,null,l,a))):i?i!==t.memoizedState?(Qe(e),lt(e),Rm(e,i)):(lt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==l&&Qe(e),lt(e),er(e,o,t,l,a)),null;case 27:if(on(e),a=xa.current,o=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Qe(e);else{if(!l){if(e.stateNode===null)throw Error(y(166));return lt(e),null}t=Te.current,dl(e)?rm(e,t):(t=kv(o,l,a),e.stateNode=t,Qe(e))}return lt(e),null;case 5:if(on(e),o=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Qe(e);else{if(!l){if(e.stateNode===null)throw Error(y(166));return lt(e),null}if(i=Te.current,dl(e))rm(e,i);else{var n=Un(xa.current);switch(i){case 1:i=n.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:i=n.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":i=n.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":i=n.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":i=n.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?n.createElement("select",{is:l.is}):n.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?n.createElement(o,{is:l.is}):n.createElement(o)}}i[Ot]=e,i[Kt]=l;t:for(n=e.child;n!==null;){if(n.tag===5||n.tag===6)i.appendChild(n.stateNode);else if(n.tag!==4&&n.tag!==27&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;n=n.return}n.sibling.return=n.return,n=n.sibling}e.stateNode=i;t:switch(Dt(i,o,l),o){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&Qe(e)}}return lt(e),er(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==l&&Qe(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(y(166));if(t=xa.current,dl(e)){if(t=e.stateNode,a=e.memoizedProps,l=null,o=Tt,o!==null)switch(o.tag){case 27:case 5:l=o.memoizedProps}t[Ot]=e,t=!!(t.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||Vv(t.nodeValue,a)),t||Ea(e,!0)}else t=Un(t).createTextNode(l),t[Ot]=e,e.stateNode=t}return lt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(l=dl(e),a!==null){if(t===null){if(!l)throw Error(y(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(y(557));t[Ot]=e}else Za(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;lt(e),t=!1}else a=ju(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(Pt(e),e):(Pt(e),null);if((e.flags&128)!==0)throw Error(y(558))}return lt(e),null;case 13:if(l=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(o=dl(e),l!==null&&l.dehydrated!==null){if(t===null){if(!o)throw Error(y(318));if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(y(317));o[Ot]=e}else Za(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;lt(e),o=!1}else o=ju(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=o),o=!0;if(!o)return e.flags&256?(Pt(e),e):(Pt(e),null)}return Pt(e),(e.flags&128)!==0?(e.lanes=a,e):(a=l!==null,t=t!==null&&t.memoizedState!==null,a&&(l=e.child,o=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(o=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==o&&(l.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),Di(e,e.updateQueue),lt(e),null);case 4:return Nl(),t===null&&Jc(e.stateNode.containerInfo),lt(e),null;case 10:return Ke(e.type),lt(e),null;case 19:if(Et(pt),l=e.memoizedState,l===null)return lt(e),null;if(o=(e.flags&128)!==0,i=l.rendering,i===null)if(o)so(l,!1);else{if(ft!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=pn(t),i!==null){for(e.flags|=128,so(l,!1),t=i.updateQueue,e.updateQueue=t,Di(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)Jd(a,t),a=a.sibling;return et(pt,pt.current&1|2),H&&qe(e,l.treeForkCount),e.child}t=t.sibling}l.tail!==null&&ee()>_n&&(e.flags|=128,o=!0,so(l,!1),e.lanes=4194304)}else{if(!o)if(t=pn(i),t!==null){if(e.flags|=128,o=!0,t=t.updateQueue,e.updateQueue=t,Di(e,t),so(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!H)return lt(e),null}else 2*ee()-l.renderingStartTime>_n&&a!==536870912&&(e.flags|=128,o=!0,so(l,!1),e.lanes=4194304);l.isBackwards?(i.sibling=e.child,e.child=i):(t=l.last,t!==null?t.sibling=i:e.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=ee(),t.sibling=null,a=pt.current,et(pt,o?a&1|2:a&1),H&&qe(e,l.treeForkCount),t):(lt(e),null);case 22:case 23:return Pt(e),Ec(),l=e.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(a&536870912)!==0&&(e.flags&128)===0&&(lt(e),e.subtreeFlags&6&&(e.flags|=8192)):lt(e),a=e.updateQueue,a!==null&&Di(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==a&&(e.flags|=2048),t!==null&&Et(La),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ke(_t),lt(e),null;case 25:return null;case 30:return null}throw Error(y(156,e.tag))}function y1(t,e){switch(Ac(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ke(_t),Nl(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return on(e),null;case 31:if(e.memoizedState!==null){if(Pt(e),e.alternate===null)throw Error(y(340));Za()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Pt(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(y(340));Za()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Et(pt),null;case 4:return Nl(),null;case 10:return Ke(e.type),null;case 22:case 23:return Pt(e),Ec(),t!==null&&Et(La),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Ke(_t),null;case 25:return null;default:return null}}function Jp(t,e){switch(Ac(e),e.tag){case 3:Ke(_t),Nl();break;case 26:case 27:case 5:on(e);break;case 4:Nl();break;case 31:e.memoizedState!==null&&Pt(e);break;case 13:Pt(e);break;case 19:Et(pt);break;case 10:Ke(e.type);break;case 22:case 23:Pt(e),Ec(),t!==null&&Et(La);break;case 24:Ke(_t)}}function ei(t,e){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var o=l.next;a=o;do{if((a.tag&t)===t){l=void 0;var i=a.create,n=a.inst;l=i(),n.destroy=l}a=a.next}while(a!==o)}}catch(u){I(e,e.return,u)}}function Ma(t,e,a){try{var l=e.updateQueue,o=l!==null?l.lastEffect:null;if(o!==null){var i=o.next;l=i;do{if((l.tag&t)===t){var n=l.inst,u=n.destroy;if(u!==void 0){n.destroy=void 0,o=e;var r=a,c=u;try{c()}catch(p){I(o,r,p)}}}l=l.next}while(l!==i)}}catch(p){I(e,e.return,p)}}function Wp(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{np(e,a)}catch(l){I(t,t.return,l)}}}function Pp(t,e,a){a.props=Wa(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(l){I(t,e,l)}}function Eo(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:l=t.stateNode;break;default:l=t.stateNode}typeof a=="function"?t.refCleanup=a(l):a.current=l}}catch(o){I(t,e,o)}}function Oe(t,e){var a=t.ref,l=t.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(o){I(t,e,o)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(o){I(t,e,o)}else a.current=null}function $p(t){var e=t.type,a=t.memoizedProps,l=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break t;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(o){I(t,t.return,o)}}function ar(t,e,a){try{var l=t.stateNode;k1(l,t.type,a,e),l[Kt]=e}catch(o){I(t,t.return,o)}}function tv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ta(t.type)||t.tag===4}function lr(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||tv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ta(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Xr(t,e,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Xe));else if(l!==4&&(l===27&&Ta(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(Xr(t,e,a),t=t.sibling;t!==null;)Xr(t,e,a),t=t.sibling}function yn(t,e,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(l!==4&&(l===27&&Ta(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(yn(t,e,a),t=t.sibling;t!==null;)yn(t,e,a),t=t.sibling}function ev(t){var e=t.stateNode,a=t.memoizedProps;try{for(var l=t.type,o=e.attributes;o.length;)e.removeAttributeNode(o[0]);Dt(e,l,a),e[Ot]=t,e[Kt]=a}catch(i){I(t,t.return,i)}}var Fe=!1,yt=!1,or=!1,Dm=typeof WeakSet=="function"?WeakSet:Set,Ut=null;function _1(t,e){if(t=t.containerInfo,Pr=wn,t=qd(t),xc(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var o=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break t}var n=0,u=-1,r=-1,c=0,p=0,d=t,m=null;e:for(;;){for(var g;d!==a||o!==0&&d.nodeType!==3||(u=n+o),d!==i||l!==0&&d.nodeType!==3||(r=n+l),d.nodeType===3&&(n+=d.nodeValue.length),(g=d.firstChild)!==null;)m=d,d=g;for(;;){if(d===t)break e;if(m===a&&++c===o&&(u=n),m===i&&++p===l&&(r=n),(g=d.nextSibling)!==null)break;d=m,m=d.parentNode}d=g}a=u===-1||r===-1?null:{start:u,end:r}}else a=null}a=a||{start:0,end:0}}else a=null;for($r={focusedElem:t,selectionRange:a},wn=!1,Ut=e;Ut!==null;)if(e=Ut,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ut=t;else for(;Ut!==null;){switch(e=Ut,i=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)o=t[a],o.ref.impl=o.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&i!==null){t=void 0,a=e,o=i.memoizedProps,i=i.memoizedState,l=a.stateNode;try{var A=Wa(a.type,o);t=l.getSnapshotBeforeUpdate(A,i),l.__reactInternalSnapshotBeforeUpdate=t}catch(_){I(a,a.return,_)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)ec(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":ec(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(y(163))}if(t=e.sibling,t!==null){t.return=e.return,Ut=t;break}Ut=e.return}}function av(t,e,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:Ye(t,a),l&4&&ei(5,a);break;case 1:if(Ye(t,a),l&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(n){I(a,a.return,n)}else{var o=Wa(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(o,e,t.__reactInternalSnapshotBeforeUpdate)}catch(n){I(a,a.return,n)}}l&64&&Wp(a),l&512&&Eo(a,a.return);break;case 3:if(Ye(t,a),l&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{np(t,e)}catch(n){I(a,a.return,n)}}break;case 27:e===null&&l&4&&ev(a);case 26:case 5:Ye(t,a),e===null&&l&4&&$p(a),l&512&&Eo(a,a.return);break;case 12:Ye(t,a);break;case 31:Ye(t,a),l&4&&iv(t,a);break;case 13:Ye(t,a),l&4&&nv(t,a),l&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=M1.bind(null,a),Z1(t,a))));break;case 22:if(l=a.memoizedState!==null||Fe,!l){e=e!==null&&e.memoizedState!==null||yt,o=Fe;var i=yt;Fe=l,(yt=e)&&!i?He(t,a,(a.subtreeFlags&8772)!==0):Ye(t,a),Fe=o,yt=i}break;case 30:break;default:Ye(t,a)}}function lv(t){var e=t.alternate;e!==null&&(t.alternate=null,lv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&mc(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var rt=null,Xt=!1;function ke(t,e,a){for(a=a.child;a!==null;)ov(t,e,a),a=a.sibling}function ov(t,e,a){if(ae&&typeof ae.onCommitFiberUnmount=="function")try{ae.onCommitFiberUnmount(Ko,a)}catch{}switch(a.tag){case 26:yt||Oe(a,e),ke(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:yt||Oe(a,e);var l=rt,o=Xt;Ta(a.type)&&(rt=a.stateNode,Xt=!1),ke(t,e,a),To(a.stateNode),rt=l,Xt=o;break;case 5:yt||Oe(a,e);case 6:if(l=rt,o=Xt,rt=null,ke(t,e,a),rt=l,Xt=o,rt!==null)if(Xt)try{(rt.nodeType===9?rt.body:rt.nodeName==="HTML"?rt.ownerDocument.body:rt).removeChild(a.stateNode)}catch(i){I(a,e,i)}else try{rt.removeChild(a.stateNode)}catch(i){I(a,e,i)}break;case 18:rt!==null&&(Xt?(t=rt,Im(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),jl(t)):Im(rt,a.stateNode));break;case 4:l=rt,o=Xt,rt=a.stateNode.containerInfo,Xt=!0,ke(t,e,a),rt=l,Xt=o;break;case 0:case 11:case 14:case 15:Ma(2,a,e),yt||Ma(4,a,e),ke(t,e,a);break;case 1:yt||(Oe(a,e),l=a.stateNode,typeof l.componentWillUnmount=="function"&&Pp(a,e,l)),ke(t,e,a);break;case 21:ke(t,e,a);break;case 22:yt=(l=yt)||a.memoizedState!==null,ke(t,e,a),yt=l;break;default:ke(t,e,a)}}function iv(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{jl(t)}catch(a){I(e,e.return,a)}}}function nv(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{jl(t)}catch(a){I(e,e.return,a)}}function b1(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Dm),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Dm),e;default:throw Error(y(435,t.tag))}}function Vi(t,e){var a=b1(t);e.forEach(function(l){if(!a.has(l)){a.add(l);var o=w1.bind(null,t,l);l.then(o,o)}})}function Ft(t,e){var a=e.deletions;if(a!==null)for(var l=0;l<a.length;l++){var o=a[l],i=t,n=e,u=n;t:for(;u!==null;){switch(u.tag){case 27:if(Ta(u.type)){rt=u.stateNode,Xt=!1;break t}break;case 5:rt=u.stateNode,Xt=!1;break t;case 3:case 4:rt=u.stateNode.containerInfo,Xt=!0;break t}u=u.return}if(rt===null)throw Error(y(160));ov(i,n,o),rt=null,Xt=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)uv(e,t),e=e.sibling}var Se=null;function uv(t,e){var a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Ft(e,t),Lt(t),l&4&&(Ma(3,t,t.return),ei(3,t),Ma(5,t,t.return));break;case 1:Ft(e,t),Lt(t),l&512&&(yt||a===null||Oe(a,a.return)),l&64&&Fe&&(t=t.updateQueue,t!==null&&(l=t.callbacks,l!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?l:a.concat(l))));break;case 26:var o=Se;if(Ft(e,t),Lt(t),l&512&&(yt||a===null||Oe(a,a.return)),l&4){var i=a!==null?a.memoizedState:null;if(l=t.memoizedState,a===null)if(l===null)if(t.stateNode===null){t:{l=t.type,a=t.memoizedProps,o=o.ownerDocument||o;e:switch(l){case"title":i=o.getElementsByTagName("title")[0],(!i||i[Wo]||i[Ot]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=o.createElement(l),o.head.insertBefore(i,o.querySelector("head > title"))),Dt(i,l,a),i[Ot]=t,zt(i),l=i;break t;case"link":var n=ad("link","href",o).get(l+(a.href||""));if(n){for(var u=0;u<n.length;u++)if(i=n[u],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){n.splice(u,1);break e}}i=o.createElement(l),Dt(i,l,a),o.head.appendChild(i);break;case"meta":if(n=ad("meta","content",o).get(l+(a.content||""))){for(u=0;u<n.length;u++)if(i=n[u],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){n.splice(u,1);break e}}i=o.createElement(l),Dt(i,l,a),o.head.appendChild(i);break;default:throw Error(y(468,l))}i[Ot]=t,zt(i),l=i}t.stateNode=l}else ld(o,t.type,t.stateNode);else t.stateNode=ed(o,l,t.memoizedProps);else i!==l?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,l===null?ld(o,t.type,t.stateNode):ed(o,l,t.memoizedProps)):l===null&&t.stateNode!==null&&ar(t,t.memoizedProps,a.memoizedProps)}break;case 27:Ft(e,t),Lt(t),l&512&&(yt||a===null||Oe(a,a.return)),a!==null&&l&4&&ar(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Ft(e,t),Lt(t),l&512&&(yt||a===null||Oe(a,a.return)),t.flags&32){o=t.stateNode;try{Ql(o,"")}catch(A){I(t,t.return,A)}}l&4&&t.stateNode!=null&&(o=t.memoizedProps,ar(t,o,a!==null?a.memoizedProps:o)),l&1024&&(or=!0);break;case 6:if(Ft(e,t),Lt(t),l&4){if(t.stateNode===null)throw Error(y(162));l=t.memoizedProps,a=t.stateNode;try{a.nodeValue=l}catch(A){I(t,t.return,A)}}break;case 3:if($i=null,o=Se,Se=zn(e.containerInfo),Ft(e,t),Se=o,Lt(t),l&4&&a!==null&&a.memoizedState.isDehydrated)try{jl(e.containerInfo)}catch(A){I(t,t.return,A)}or&&(or=!1,rv(t));break;case 4:l=Se,Se=zn(t.stateNode.containerInfo),Ft(e,t),Lt(t),Se=l;break;case 12:Ft(e,t),Lt(t);break;case 31:Ft(e,t),Lt(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Vi(t,l)));break;case 13:Ft(e,t),Lt(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Fn=ee()),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Vi(t,l)));break;case 22:o=t.memoizedState!==null;var r=a!==null&&a.memoizedState!==null,c=Fe,p=yt;if(Fe=c||o,yt=p||r,Ft(e,t),yt=p,Fe=c,Lt(t),l&8192)t:for(e=t.stateNode,e._visibility=o?e._visibility&-2:e._visibility|1,o&&(a===null||r||Fe||yt||Ha(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){r=a=e;try{if(i=r.stateNode,o)n=i.style,typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none";else{u=r.stateNode;var d=r.memoizedProps.style,m=d!=null&&d.hasOwnProperty("display")?d.display:null;u.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(A){I(r,r.return,A)}}}else if(e.tag===6){if(a===null){r=e;try{r.stateNode.nodeValue=o?"":r.memoizedProps}catch(A){I(r,r.return,A)}}}else if(e.tag===18){if(a===null){r=e;try{var g=r.stateNode;o?Jm(g,!0):Jm(r.stateNode,!1)}catch(A){I(r,r.return,A)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}l&4&&(l=t.updateQueue,l!==null&&(a=l.retryQueue,a!==null&&(l.retryQueue=null,Vi(t,a))));break;case 19:Ft(e,t),Lt(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Vi(t,l)));break;case 30:break;case 21:break;default:Ft(e,t),Lt(t)}}function Lt(t){var e=t.flags;if(e&2){try{for(var a,l=t.return;l!==null;){if(tv(l)){a=l;break}l=l.return}if(a==null)throw Error(y(160));switch(a.tag){case 27:var o=a.stateNode,i=lr(t);yn(t,i,o);break;case 5:var n=a.stateNode;a.flags&32&&(Ql(n,""),a.flags&=-33);var u=lr(t);yn(t,u,n);break;case 3:case 4:var r=a.stateNode.containerInfo,c=lr(t);Xr(t,c,r);break;default:throw Error(y(161))}}catch(p){I(t,t.return,p)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function rv(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;rv(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Ye(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)av(t,e.alternate,e),e=e.sibling}function Ha(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Ma(4,e,e.return),Ha(e);break;case 1:Oe(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&Pp(e,e.return,a),Ha(e);break;case 27:To(e.stateNode);case 26:case 5:Oe(e,e.return),Ha(e);break;case 22:e.memoizedState===null&&Ha(e);break;case 30:Ha(e);break;default:Ha(e)}t=t.sibling}}function He(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var l=e.alternate,o=t,i=e,n=i.flags;switch(i.tag){case 0:case 11:case 15:He(o,i,a),ei(4,i);break;case 1:if(He(o,i,a),l=i,o=l.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(c){I(l,l.return,c)}if(l=i,o=l.updateQueue,o!==null){var u=l.stateNode;try{var r=o.shared.hiddenCallbacks;if(r!==null)for(o.shared.hiddenCallbacks=null,o=0;o<r.length;o++)ip(r[o],u)}catch(c){I(l,l.return,c)}}a&&n&64&&Wp(i),Eo(i,i.return);break;case 27:ev(i);case 26:case 5:He(o,i,a),a&&l===null&&n&4&&$p(i),Eo(i,i.return);break;case 12:He(o,i,a);break;case 31:He(o,i,a),a&&n&4&&iv(o,i);break;case 13:He(o,i,a),a&&n&4&&nv(o,i);break;case 22:i.memoizedState===null&&He(o,i,a),Eo(i,i.return);break;case 30:break;default:He(o,i,a)}e=e.sibling}}function Lc(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&$o(a))}function Xc(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&$o(t))}function be(t,e,a,l){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)cv(t,e,a,l),e=e.sibling}function cv(t,e,a,l){var o=e.flags;switch(e.tag){case 0:case 11:case 15:be(t,e,a,l),o&2048&&ei(9,e);break;case 1:be(t,e,a,l);break;case 3:be(t,e,a,l),o&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&$o(t)));break;case 12:if(o&2048){be(t,e,a,l),t=e.stateNode;try{var i=e.memoizedProps,n=i.id,u=i.onPostCommit;typeof u=="function"&&u(n,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(r){I(e,e.return,r)}}else be(t,e,a,l);break;case 31:be(t,e,a,l);break;case 13:be(t,e,a,l);break;case 23:break;case 22:i=e.stateNode,n=e.alternate,e.memoizedState!==null?i._visibility&2?be(t,e,a,l):Mo(t,e):i._visibility&2?be(t,e,a,l):(i._visibility|=2,vl(t,e,a,l,(e.subtreeFlags&10256)!==0||!1)),o&2048&&Lc(n,e);break;case 24:be(t,e,a,l),o&2048&&Xc(e.alternate,e);break;default:be(t,e,a,l)}}function vl(t,e,a,l,o){for(o=o&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,n=e,u=a,r=l,c=n.flags;switch(n.tag){case 0:case 11:case 15:vl(i,n,u,r,o),ei(8,n);break;case 23:break;case 22:var p=n.stateNode;n.memoizedState!==null?p._visibility&2?vl(i,n,u,r,o):Mo(i,n):(p._visibility|=2,vl(i,n,u,r,o)),o&&c&2048&&Lc(n.alternate,n);break;case 24:vl(i,n,u,r,o),o&&c&2048&&Xc(n.alternate,n);break;default:vl(i,n,u,r,o)}e=e.sibling}}function Mo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,l=e,o=l.flags;switch(l.tag){case 22:Mo(a,l),o&2048&&Lc(l.alternate,l);break;case 24:Mo(a,l),o&2048&&Xc(l.alternate,l);break;default:Mo(a,l)}e=e.sibling}}var yo=8192;function pl(t,e,a){if(t.subtreeFlags&yo)for(t=t.child;t!==null;)sv(t,e,a),t=t.sibling}function sv(t,e,a){switch(t.tag){case 26:pl(t,e,a),t.flags&yo&&t.memoizedState!==null&&i2(a,Se,t.memoizedState,t.memoizedProps);break;case 5:pl(t,e,a);break;case 3:case 4:var l=Se;Se=zn(t.stateNode.containerInfo),pl(t,e,a),Se=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=yo,yo=16777216,pl(t,e,a),yo=l):pl(t,e,a));break;default:pl(t,e,a)}}function fv(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function fo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];Ut=l,dv(l,t)}fv(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)mv(t),t=t.sibling}function mv(t){switch(t.tag){case 0:case 11:case 15:fo(t),t.flags&2048&&Ma(9,t,t.return);break;case 3:fo(t);break;case 12:fo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Wi(t)):fo(t);break;default:fo(t)}}function Wi(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];Ut=l,dv(l,t)}fv(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ma(8,e,e.return),Wi(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,Wi(e));break;default:Wi(e)}t=t.sibling}}function dv(t,e){for(;Ut!==null;){var a=Ut;switch(a.tag){case 0:case 11:case 15:Ma(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:$o(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,Ut=l;else t:for(a=t;Ut!==null;){l=Ut;var o=l.sibling,i=l.return;if(lv(l),l===a){Ut=null;break t}if(o!==null){o.return=i,Ut=o;break t}Ut=i}}}var S1={getCacheForType:function(t){var e=Rt(_t),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return Rt(_t).controller.signal}},A1=typeof WeakMap=="function"?WeakMap:Map,F=0,P=null,k=null,Y=0,K=0,Wt=null,va=!1,Wl=!1,jc=!1,ta=0,ft=0,wa=0,ja=0,Zc=0,te=0,ql=0,wo=null,jt=null,jr=!1,Fn=0,pv=0,_n=1/0,bn=null,Sa=null,St=0,Aa=null,Fl=null,Ie=0,Zr=0,Kr=null,vv=null,Oo=0,Ir=null;function oe(){return(F&2)!==0&&Y!==0?Y&-Y:T.T!==null?Ic():Cd()}function gv(){if(te===0)if((Y&536870912)===0||H){var t=Bi;Bi<<=1,(Bi&3932160)===0&&(Bi=262144),te=t}else te=536870912;return t=ne.current,t!==null&&(t.flags|=32),te}function Zt(t,e,a){(t===P&&(K===2||K===9)||t.cancelPendingCommit!==null)&&(Ll(t,0),ga(t,Y,te,!1)),Jo(t,a),((F&2)===0||t!==P)&&(t===P&&((F&2)===0&&(ja|=a),ft===4&&ga(t,Y,te,!1)),De(t))}function hv(t,e,a){if((F&6)!==0)throw Error(y(327));var l=!a&&(e&127)===0&&(e&t.expiredLanes)===0||Io(t,e),o=l?U1(t,e):ir(t,e,!0),i=l;do{if(o===0){Wl&&!l&&ga(t,e,0,!1);break}else{if(a=t.current.alternate,i&&!C1(a)){o=ir(t,e,!1),i=!1;continue}if(o===2){if(i=e,t.errorRecoveryDisabledLanes&i)var n=0;else n=t.pendingLanes&-536870913,n=n!==0?n:n&536870912?536870912:0;if(n!==0){e=n;t:{var u=t;o=wo;var r=u.current.memoizedState.isDehydrated;if(r&&(Ll(u,n).flags|=256),n=ir(u,n,!1),n!==2){if(jc&&!r){u.errorRecoveryDisabledLanes|=i,ja|=i,o=4;break t}i=jt,jt=o,i!==null&&(jt===null?jt=i:jt.push.apply(jt,i))}o=n}if(i=!1,o!==2)continue}}if(o===1){Ll(t,0),ga(t,e,0,!0);break}t:{switch(l=t,i=o,i){case 0:case 1:throw Error(y(345));case 4:if((e&4194048)!==e)break;case 6:ga(l,e,te,!va);break t;case 2:jt=null;break;case 3:case 5:break;default:throw Error(y(329))}if((e&62914560)===e&&(o=Fn+300-ee(),10<o)){if(ga(l,e,te,!va),Tn(l,0,!0)!==0)break t;Ie=e,l.timeoutHandle=Gv(Vm.bind(null,l,a,jt,bn,jr,e,te,ja,ql,va,i,"Throttled",-0,0),o);break t}Vm(l,a,jt,bn,jr,e,te,ja,ql,va,i,null,-0,0)}}break}while(!0);De(t)}function Vm(t,e,a,l,o,i,n,u,r,c,p,d,m,g){if(t.timeoutHandle=-1,d=e.subtreeFlags,d&8192||(d&16785408)===16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Xe},sv(e,i,d);var A=(i&62914560)===i?Fn-ee():(i&4194048)===i?pv-ee():0;if(A=n2(d,A),A!==null){Ie=i,t.cancelPendingCommit=A(Gm.bind(null,t,e,i,a,l,o,n,u,r,p,d,null,m,g)),ga(t,i,n,!c);return}}Gm(t,e,i,a,l,o,n,u,r)}function C1(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var o=a[l],i=o.getSnapshot;o=o.value;try{if(!ie(i(),o))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ga(t,e,a,l){e&=~Zc,e&=~ja,t.suspendedLanes|=e,t.pingedLanes&=~e,l&&(t.warmLanes|=e),l=t.expirationTimes;for(var o=e;0<o;){var i=31-le(o),n=1<<i;l[i]=-1,o&=~n}a!==0&&bd(t,a,e)}function Ln(){return(F&6)===0?(ai(0,!1),!1):!0}function Kc(){if(k!==null){if(K===0)var t=k.return;else t=k,je=al=null,Rc(t),Rl=null,ko=0,t=k;for(;t!==null;)Jp(t.alternate,t),t=t.return;k=null}}function Ll(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,q1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ie=0,Kc(),P=t,k=a=Ze(t.current,null),Y=e,K=0,Wt=null,va=!1,Wl=Io(t,e),jc=!1,ql=te=Zc=ja=wa=ft=0,jt=wo=null,jr=!1,(e&8)!==0&&(e|=e&32);var l=t.entangledLanes;if(l!==0)for(t=t.entanglements,l&=e;0<l;){var o=31-le(l),i=1<<o;e|=t[o],l&=~i}return ta=e,Nn(),a}function xv(t,e){N=null,T.H=Ho,e===Jl||e===Qn?(e=dm(),K=3):e===Uc?(e=dm(),K=4):K=e===qc?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Wt=e,k===null&&(ft=1,hn(t,pe(e,t.current)))}function yv(){var t=ne.current;return t===null?!0:(Y&4194048)===Y?ge===null:(Y&62914560)===Y||(Y&536870912)!==0?t===ge:!1}function _v(){var t=T.H;return T.H=Ho,t===null?Ho:t}function bv(){var t=T.A;return T.A=S1,t}function Sn(){ft=4,va||(Y&4194048)!==Y&&ne.current!==null||(Wl=!0),(wa&134217727)===0&&(ja&134217727)===0||P===null||ga(P,Y,te,!1)}function ir(t,e,a){var l=F;F|=2;var o=_v(),i=bv();(P!==t||Y!==e)&&(bn=null,Ll(t,e)),e=!1;var n=ft;t:do try{if(K!==0&&k!==null){var u=k,r=Wt;switch(K){case 8:Kc(),n=6;break t;case 3:case 2:case 9:case 6:ne.current===null&&(e=!0);var c=K;if(K=0,Wt=null,El(t,u,r,c),a&&Wl){n=0;break t}break;default:c=K,K=0,Wt=null,El(t,u,r,c)}}B1(),n=ft;break}catch(p){xv(t,p)}while(!0);return e&&t.shellSuspendCounter++,je=al=null,F=l,T.H=o,T.A=i,k===null&&(P=null,Y=0,Nn()),n}function B1(){for(;k!==null;)Sv(k)}function U1(t,e){var a=F;F|=2;var l=_v(),o=bv();P!==t||Y!==e?(bn=null,_n=ee()+500,Ll(t,e)):Wl=Io(t,e);t:do try{if(K!==0&&k!==null){e=k;var i=Wt;e:switch(K){case 1:K=0,Wt=null,El(t,e,i,1);break;case 2:case 9:if(mm(i)){K=0,Wt=null,Nm(e);break}e=function(){K!==2&&K!==9||P!==t||(K=7),De(t)},i.then(e,e);break t;case 3:K=7;break t;case 4:K=5;break t;case 7:mm(i)?(K=0,Wt=null,Nm(e)):(K=0,Wt=null,El(t,e,i,7));break;case 5:var n=null;switch(k.tag){case 26:n=k.memoizedState;case 5:case 27:var u=k;if(n?qv(n):u.stateNode.complete){K=0,Wt=null;var r=u.sibling;if(r!==null)k=r;else{var c=u.return;c!==null?(k=c,Xn(c)):k=null}break e}}K=0,Wt=null,El(t,e,i,5);break;case 6:K=0,Wt=null,El(t,e,i,6);break;case 8:Kc(),ft=6;break t;default:throw Error(y(462))}}z1();break}catch(p){xv(t,p)}while(!0);return je=al=null,T.H=l,T.A=o,F=a,k!==null?0:(P=null,Y=0,Nn(),ft)}function z1(){for(;k!==null&&!J0();)Sv(k)}function Sv(t){var e=Ip(t.alternate,t,ta);t.memoizedProps=t.pendingProps,e===null?Xn(t):k=e}function Nm(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Mm(a,e,e.pendingProps,e.type,void 0,Y);break;case 11:e=Mm(a,e,e.pendingProps,e.type.render,e.ref,Y);break;case 5:Rc(e);default:Jp(a,e),e=k=Jd(e,ta),e=Ip(a,e,ta)}t.memoizedProps=t.pendingProps,e===null?Xn(t):k=e}function El(t,e,a,l){je=al=null,Rc(e),Rl=null,ko=0;var o=e.return;try{if(v1(t,o,e,a,Y)){ft=1,hn(t,pe(a,t.current)),k=null;return}}catch(i){if(o!==null)throw k=o,i;ft=1,hn(t,pe(a,t.current)),k=null;return}e.flags&32768?(H||l===1?t=!0:Wl||(Y&536870912)!==0?t=!1:(va=t=!0,(l===2||l===9||l===3||l===6)&&(l=ne.current,l!==null&&l.tag===13&&(l.flags|=16384))),Av(e,t)):Xn(e)}function Xn(t){var e=t;do{if((e.flags&32768)!==0){Av(e,va);return}t=e.return;var a=x1(e.alternate,e,ta);if(a!==null){k=a;return}if(e=e.sibling,e!==null){k=e;return}k=e=t}while(e!==null);ft===0&&(ft=5)}function Av(t,e){do{var a=y1(t.alternate,t);if(a!==null){a.flags&=32767,k=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){k=t;return}k=t=a}while(t!==null);ft=6,k=null}function Gm(t,e,a,l,o,i,n,u,r){t.cancelPendingCommit=null;do jn();while(St!==0);if((F&6)!==0)throw Error(y(327));if(e!==null){if(e===t.current)throw Error(y(177));if(i=e.lanes|e.childLanes,i|=yc,nh(t,a,i,n,u,r),t===P&&(k=P=null,Y=0),Fl=e,Aa=t,Ie=a,Zr=i,Kr=o,vv=l,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,O1(nn,function(){return Ev(),null})):(t.callbackNode=null,t.callbackPriority=0),l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=T.T,T.T=null,o=L.p,L.p=2,n=F,F|=4;try{_1(t,e,a)}finally{F=n,L.p=o,T.T=l}}St=1,Cv(),Bv(),Uv()}}function Cv(){if(St===1){St=0;var t=Aa,e=Fl,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=T.T,T.T=null;var l=L.p;L.p=2;var o=F;F|=4;try{uv(e,t);var i=$r,n=qd(t.containerInfo),u=i.focusedElem,r=i.selectionRange;if(n!==u&&u&&u.ownerDocument&&Hd(u.ownerDocument.documentElement,u)){if(r!==null&&xc(u)){var c=r.start,p=r.end;if(p===void 0&&(p=c),"selectionStart"in u)u.selectionStart=c,u.selectionEnd=Math.min(p,u.value.length);else{var d=u.ownerDocument||document,m=d&&d.defaultView||window;if(m.getSelection){var g=m.getSelection(),A=u.textContent.length,_=Math.min(r.start,A),x=r.end===void 0?_:Math.min(r.end,A);!g.extend&&_>x&&(n=x,x=_,_=n);var s=im(u,_),f=im(u,x);if(s&&f&&(g.rangeCount!==1||g.anchorNode!==s.node||g.anchorOffset!==s.offset||g.focusNode!==f.node||g.focusOffset!==f.offset)){var v=d.createRange();v.setStart(s.node,s.offset),g.removeAllRanges(),_>x?(g.addRange(v),g.extend(f.node,f.offset)):(v.setEnd(f.node,f.offset),g.addRange(v))}}}}for(d=[],g=u;g=g.parentNode;)g.nodeType===1&&d.push({element:g,left:g.scrollLeft,top:g.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<d.length;u++){var h=d[u];h.element.scrollLeft=h.left,h.element.scrollTop=h.top}}wn=!!Pr,$r=Pr=null}finally{F=o,L.p=l,T.T=a}}t.current=e,St=2}}function Bv(){if(St===2){St=0;var t=Aa,e=Fl,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=T.T,T.T=null;var l=L.p;L.p=2;var o=F;F|=4;try{av(t,e.alternate,e)}finally{F=o,L.p=l,T.T=a}}St=3}}function Uv(){if(St===4||St===3){St=0,W0();var t=Aa,e=Fl,a=Ie,l=vv;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?St=5:(St=0,Fl=Aa=null,zv(t,t.pendingLanes));var o=t.pendingLanes;if(o===0&&(Sa=null),fc(a),e=e.stateNode,ae&&typeof ae.onCommitFiberRoot=="function")try{ae.onCommitFiberRoot(Ko,e,void 0,(e.current.flags&128)===128)}catch{}if(l!==null){e=T.T,o=L.p,L.p=2,T.T=null;try{for(var i=t.onRecoverableError,n=0;n<l.length;n++){var u=l[n];i(u.value,{componentStack:u.stack})}}finally{T.T=e,L.p=o}}(Ie&3)!==0&&jn(),De(t),o=t.pendingLanes,(a&261930)!==0&&(o&42)!==0?t===Ir?Oo++:(Oo=0,Ir=t):Oo=0,ai(0,!1)}}function zv(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,$o(e)))}function jn(){return Cv(),Bv(),Uv(),Ev()}function Ev(){if(St!==5)return!1;var t=Aa,e=Zr;Zr=0;var a=fc(Ie),l=T.T,o=L.p;try{L.p=32>a?32:a,T.T=null,a=Kr,Kr=null;var i=Aa,n=Ie;if(St=0,Fl=Aa=null,Ie=0,(F&6)!==0)throw Error(y(331));var u=F;if(F|=4,mv(i.current),cv(i,i.current,n,a),F=u,ai(0,!1),ae&&typeof ae.onPostCommitFiberRoot=="function")try{ae.onPostCommitFiberRoot(Ko,i)}catch{}return!0}finally{L.p=o,T.T=l,zv(t,e)}}function Qm(t,e,a){e=pe(a,e),e=qr(t.stateNode,e,2),t=ba(t,e,2),t!==null&&(Jo(t,2),De(t))}function I(t,e,a){if(t.tag===3)Qm(t,t,a);else for(;e!==null;){if(e.tag===3){Qm(e,t,a);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Sa===null||!Sa.has(l))){t=pe(a,t),a=Fp(2),l=ba(e,a,2),l!==null&&(Lp(a,l,e,t),Jo(l,2),De(l));break}}e=e.return}}function nr(t,e,a){var l=t.pingCache;if(l===null){l=t.pingCache=new A1;var o=new Set;l.set(e,o)}else o=l.get(e),o===void 0&&(o=new Set,l.set(e,o));o.has(a)||(jc=!0,o.add(a),t=E1.bind(null,t,e,a),e.then(t,t))}function E1(t,e,a){var l=t.pingCache;l!==null&&l.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,P===t&&(Y&a)===a&&(ft===4||ft===3&&(Y&62914560)===Y&&300>ee()-Fn?(F&2)===0&&Ll(t,0):Zc|=a,ql===Y&&(ql=0)),De(t)}function Mv(t,e){e===0&&(e=_d()),t=el(t,e),t!==null&&(Jo(t,e),De(t))}function M1(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),Mv(t,a)}function w1(t,e){var a=0;switch(t.tag){case 31:case 13:var l=t.stateNode,o=t.memoizedState;o!==null&&(a=o.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(y(314))}l!==null&&l.delete(e),Mv(t,a)}function O1(t,e){return cc(t,e)}var An=null,gl=null,Jr=!1,Cn=!1,ur=!1,ha=0;function De(t){t!==gl&&t.next===null&&(gl===null?An=gl=t:gl=gl.next=t),Cn=!0,Jr||(Jr=!0,R1())}function ai(t,e){if(!ur&&Cn){ur=!0;do for(var a=!1,l=An;l!==null;){if(!e)if(t!==0){var o=l.pendingLanes;if(o===0)var i=0;else{var n=l.suspendedLanes,u=l.pingedLanes;i=(1<<31-le(42|t)+1)-1,i&=o&~(n&~u),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,km(l,i))}else i=Y,i=Tn(l,l===P?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||Io(l,i)||(a=!0,km(l,i));l=l.next}while(a);ur=!1}}function T1(){wv()}function wv(){Cn=Jr=!1;var t=0;ha!==0&&H1()&&(t=ha);for(var e=ee(),a=null,l=An;l!==null;){var o=l.next,i=Ov(l,e);i===0?(l.next=null,a===null?An=o:a.next=o,o===null&&(gl=a)):(a=l,(t!==0||(i&3)!==0)&&(Cn=!0)),l=o}St!==0&&St!==5||ai(t,!1),ha!==0&&(ha=0)}function Ov(t,e){for(var a=t.suspendedLanes,l=t.pingedLanes,o=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var n=31-le(i),u=1<<n,r=o[n];r===-1?((u&a)===0||(u&l)!==0)&&(o[n]=ih(u,e)):r<=e&&(t.expiredLanes|=u),i&=~u}if(e=P,a=Y,a=Tn(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,a===0||t===e&&(K===2||K===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&Nu(l),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Io(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(l!==null&&Nu(l),fc(a)){case 2:case 8:a=xd;break;case 32:a=nn;break;case 268435456:a=yd;break;default:a=nn}return l=Tv.bind(null,t),a=cc(a,l),t.callbackPriority=e,t.callbackNode=a,e}return l!==null&&l!==null&&Nu(l),t.callbackPriority=2,t.callbackNode=null,2}function Tv(t,e){if(St!==0&&St!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(jn()&&t.callbackNode!==a)return null;var l=Y;return l=Tn(t,t===P?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(hv(t,l,e),Ov(t,ee()),t.callbackNode!=null&&t.callbackNode===a?Tv.bind(null,t):null)}function km(t,e){if(jn())return null;hv(t,e,!0)}function R1(){F1(function(){(F&6)!==0?cc(hd,T1):wv()})}function Ic(){if(ha===0){var t=kl;t===0&&(t=Ci,Ci<<=1,(Ci&261888)===0&&(Ci=256)),ha=t}return ha}function Ym(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:qi(""+t)}function Hm(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function D1(t,e,a,l,o){if(e==="submit"&&a&&a.stateNode===o){var i=Ym((o[Kt]||null).action),n=l.submitter;n&&(e=(e=n[Kt]||null)?Ym(e.formAction):n.getAttribute("formAction"),e!==null&&(i=e,n=null));var u=new Rn("action","action",null,l,o);t.push({event:u,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ha!==0){var r=n?Hm(o,n):new FormData(o);Yr(a,{pending:!0,data:r,method:o.method,action:i},null,r)}}else typeof i=="function"&&(u.preventDefault(),r=n?Hm(o,n):new FormData(o),Yr(a,{pending:!0,data:r,method:o.method,action:i},i,r))},currentTarget:o}]})}}for(Ni=0;Ni<Er.length;Ni++)Gi=Er[Ni],qm=Gi.toLowerCase(),Fm=Gi[0].toUpperCase()+Gi.slice(1),Ae(qm,"on"+Fm);var Gi,qm,Fm,Ni;Ae(Ld,"onAnimationEnd");Ae(Xd,"onAnimationIteration");Ae(jd,"onAnimationStart");Ae("dblclick","onDoubleClick");Ae("focusin","onFocus");Ae("focusout","onBlur");Ae(Ph,"onTransitionRun");Ae($h,"onTransitionStart");Ae(t1,"onTransitionCancel");Ae(Zd,"onTransitionEnd");Gl("onMouseEnter",["mouseout","mouseover"]);Gl("onMouseLeave",["mouseout","mouseover"]);Gl("onPointerEnter",["pointerout","pointerover"]);Gl("onPointerLeave",["pointerout","pointerover"]);Pa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Pa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Pa("onBeforeInput",["compositionend","keypress","textInput","paste"]);Pa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Pa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Pa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),V1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qo));function Rv(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var l=t[a],o=l.event;l=l.listeners;t:{var i=void 0;if(e)for(var n=l.length-1;0<=n;n--){var u=l[n],r=u.instance,c=u.currentTarget;if(u=u.listener,r!==i&&o.isPropagationStopped())break t;i=u,o.currentTarget=c;try{i(o)}catch(p){rn(p)}o.currentTarget=null,i=r}else for(n=0;n<l.length;n++){if(u=l[n],r=u.instance,c=u.currentTarget,u=u.listener,r!==i&&o.isPropagationStopped())break t;i=u,o.currentTarget=c;try{i(o)}catch(p){rn(p)}o.currentTarget=null,i=r}}}}function Q(t,e){var a=e[_r];a===void 0&&(a=e[_r]=new Set);var l=t+"__bubble";a.has(l)||(Dv(e,t,2,!1),a.add(l))}function rr(t,e,a){var l=0;e&&(l|=4),Dv(a,t,l,e)}var Qi="_reactListening"+Math.random().toString(36).slice(2);function Jc(t){if(!t[Qi]){t[Qi]=!0,Bd.forEach(function(a){a!=="selectionchange"&&(V1.has(a)||rr(a,!1,t),rr(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Qi]||(e[Qi]=!0,rr("selectionchange",!1,e))}}function Dv(t,e,a,l){switch(Zv(e)){case 2:var o=c2;break;case 8:o=s2;break;default:o=ts}a=o.bind(null,e,a,t),o=void 0,!Br||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(o=!0),l?o!==void 0?t.addEventListener(e,a,{capture:!0,passive:o}):t.addEventListener(e,a,!0):o!==void 0?t.addEventListener(e,a,{passive:o}):t.addEventListener(e,a,!1)}function cr(t,e,a,l,o){var i=l;if((e&1)===0&&(e&2)===0&&l!==null)t:for(;;){if(l===null)return;var n=l.tag;if(n===3||n===4){var u=l.stateNode.containerInfo;if(u===o)break;if(n===4)for(n=l.return;n!==null;){var r=n.tag;if((r===3||r===4)&&n.stateNode.containerInfo===o)return;n=n.return}for(;u!==null;){if(n=yl(u),n===null)return;if(r=n.tag,r===5||r===6||r===26||r===27){l=i=n;continue t}u=u.parentNode}}l=l.return}Rd(function(){var c=i,p=pc(a),d=[];t:{var m=Kd.get(t);if(m!==void 0){var g=Rn,A=t;switch(t){case"keypress":if(Li(a)===0)break t;case"keydown":case"keyup":g=wh;break;case"focusin":A="focus",g=Hu;break;case"focusout":A="blur",g=Hu;break;case"beforeblur":case"afterblur":g=Hu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=Jf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=xh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=Rh;break;case Ld:case Xd:case jd:g=bh;break;case Zd:g=Vh;break;case"scroll":case"scrollend":g=gh;break;case"wheel":g=Gh;break;case"copy":case"cut":case"paste":g=Ah;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Pf;break;case"toggle":case"beforetoggle":g=kh}var _=(e&4)!==0,x=!_&&(t==="scroll"||t==="scrollend"),s=_?m!==null?m+"Capture":null:m;_=[];for(var f=c,v;f!==null;){var h=f;if(v=h.stateNode,h=h.tag,h!==5&&h!==26&&h!==27||v===null||s===null||(h=Do(f,s),h!=null&&_.push(Fo(f,h,v))),x)break;f=f.return}0<_.length&&(m=new g(m,A,null,a,p),d.push({event:m,listeners:_}))}}if((e&7)===0){t:{if(m=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",m&&a!==Cr&&(A=a.relatedTarget||a.fromElement)&&(yl(A)||A[Zl]))break t;if((g||m)&&(m=p.window===p?p:(m=p.ownerDocument)?m.defaultView||m.parentWindow:window,g?(A=a.relatedTarget||a.toElement,g=c,A=A?yl(A):null,A!==null&&(x=Zo(A),_=A.tag,A!==x||_!==5&&_!==27&&_!==6)&&(A=null)):(g=null,A=c),g!==A)){if(_=Jf,h="onMouseLeave",s="onMouseEnter",f="mouse",(t==="pointerout"||t==="pointerover")&&(_=Pf,h="onPointerLeave",s="onPointerEnter",f="pointer"),x=g==null?m:ho(g),v=A==null?m:ho(A),m=new _(h,f+"leave",g,a,p),m.target=x,m.relatedTarget=v,h=null,yl(p)===c&&(_=new _(s,f+"enter",A,a,p),_.target=v,_.relatedTarget=x,h=_),x=h,g&&A)e:{for(_=N1,s=g,f=A,v=0,h=s;h;h=_(h))v++;h=0;for(var C=f;C;C=_(C))h++;for(;0<v-h;)s=_(s),v--;for(;0<h-v;)f=_(f),h--;for(;v--;){if(s===f||f!==null&&s===f.alternate){_=s;break e}s=_(s),f=_(f)}_=null}else _=null;g!==null&&Lm(d,m,g,_,!1),A!==null&&x!==null&&Lm(d,x,A,_,!0)}}t:{if(m=c?ho(c):window,g=m.nodeName&&m.nodeName.toLowerCase(),g==="select"||g==="input"&&m.type==="file")var B=am;else if(em(m))if(kd)B=Ih;else{B=Zh;var b=jh}else g=m.nodeName,!g||g.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?c&&dc(c.elementType)&&(B=am):B=Kh;if(B&&(B=B(t,c))){Qd(d,B,a,p);break t}b&&b(t,m,c),t==="focusout"&&c&&m.type==="number"&&c.memoizedProps.value!=null&&Ar(m,"number",m.value)}switch(b=c?ho(c):window,t){case"focusin":(em(b)||b.contentEditable==="true")&&(Sl=b,Ur=c,So=null);break;case"focusout":So=Ur=Sl=null;break;case"mousedown":zr=!0;break;case"contextmenu":case"mouseup":case"dragend":zr=!1,nm(d,a,p);break;case"selectionchange":if(Wh)break;case"keydown":case"keyup":nm(d,a,p)}var U;if(hc)t:{switch(t){case"compositionstart":var O="onCompositionStart";break t;case"compositionend":O="onCompositionEnd";break t;case"compositionupdate":O="onCompositionUpdate";break t}O=void 0}else bl?Nd(t,a)&&(O="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(O="onCompositionStart");O&&(Vd&&a.locale!=="ko"&&(bl||O!=="onCompositionStart"?O==="onCompositionEnd"&&bl&&(U=Dd()):(pa=p,vc="value"in pa?pa.value:pa.textContent,bl=!0)),b=Bn(c,O),0<b.length&&(O=new Wf(O,t,null,a,p),d.push({event:O,listeners:b}),U?O.data=U:(U=Gd(a),U!==null&&(O.data=U)))),(U=Hh?qh(t,a):Fh(t,a))&&(O=Bn(c,"onBeforeInput"),0<O.length&&(b=new Wf("onBeforeInput","beforeinput",null,a,p),d.push({event:b,listeners:O}),b.data=U)),D1(d,t,c,a,p)}Rv(d,e)})}function Fo(t,e,a){return{instance:t,listener:e,currentTarget:a}}function Bn(t,e){for(var a=e+"Capture",l=[];t!==null;){var o=t,i=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||i===null||(o=Do(t,a),o!=null&&l.unshift(Fo(t,o,i)),o=Do(t,e),o!=null&&l.push(Fo(t,o,i))),t.tag===3)return l;t=t.return}return[]}function N1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Lm(t,e,a,l,o){for(var i=e._reactName,n=[];a!==null&&a!==l;){var u=a,r=u.alternate,c=u.stateNode;if(u=u.tag,r!==null&&r===l)break;u!==5&&u!==26&&u!==27||c===null||(r=c,o?(c=Do(a,i),c!=null&&n.unshift(Fo(a,c,r))):o||(c=Do(a,i),c!=null&&n.push(Fo(a,c,r)))),a=a.return}n.length!==0&&t.push({event:e,listeners:n})}var G1=/\r\n?/g,Q1=/\u0000|\uFFFD/g;function Xm(t){return(typeof t=="string"?t:""+t).replace(G1,`
`).replace(Q1,"")}function Vv(t,e){return e=Xm(e),Xm(t)===e}function J(t,e,a,l,o,i){switch(a){case"children":typeof l=="string"?e==="body"||e==="textarea"&&l===""||Ql(t,l):(typeof l=="number"||typeof l=="bigint")&&e!=="body"&&Ql(t,""+l);break;case"className":zi(t,"class",l);break;case"tabIndex":zi(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":zi(t,a,l);break;case"style":Td(t,l,i);break;case"data":if(e!=="object"){zi(t,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=qi(""+l),t.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(e!=="input"&&J(t,e,"name",o.name,o,null),J(t,e,"formEncType",o.formEncType,o,null),J(t,e,"formMethod",o.formMethod,o,null),J(t,e,"formTarget",o.formTarget,o,null)):(J(t,e,"encType",o.encType,o,null),J(t,e,"method",o.method,o,null),J(t,e,"target",o.target,o,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=qi(""+l),t.setAttribute(a,l);break;case"onClick":l!=null&&(t.onclick=Xe);break;case"onScroll":l!=null&&Q("scroll",t);break;case"onScrollEnd":l!=null&&Q("scrollend",t);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(y(61));if(a=l.__html,a!=null){if(o.children!=null)throw Error(y(60));t.innerHTML=a}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}a=qi(""+l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,""+l):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":l===!0?t.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,l):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(a,l):t.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(a):t.setAttribute(a,l);break;case"popover":Q("beforetoggle",t),Q("toggle",t),Hi(t,"popover",l);break;case"xlinkActuate":Ge(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Ge(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Ge(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Ge(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Ge(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Ge(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Ge(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Ge(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Ge(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Hi(t,"is",l);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=ph.get(a)||a,Hi(t,a,l))}}function Wr(t,e,a,l,o,i){switch(a){case"style":Td(t,l,i);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(y(61));if(a=l.__html,a!=null){if(o.children!=null)throw Error(y(60));t.innerHTML=a}}break;case"children":typeof l=="string"?Ql(t,l):(typeof l=="number"||typeof l=="bigint")&&Ql(t,""+l);break;case"onScroll":l!=null&&Q("scroll",t);break;case"onScrollEnd":l!=null&&Q("scrollend",t);break;case"onClick":l!=null&&(t.onclick=Xe);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Ud.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(o=a.endsWith("Capture"),e=a.slice(2,o?a.length-7:void 0),i=t[Kt]||null,i=i!=null?i[a]:null,typeof i=="function"&&t.removeEventListener(e,i,o),typeof l=="function")){typeof i!="function"&&i!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,l,o);break t}a in t?t[a]=l:l===!0?t.setAttribute(a,""):Hi(t,a,l)}}}function Dt(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Q("error",t),Q("load",t);var l=!1,o=!1,i;for(i in a)if(a.hasOwnProperty(i)){var n=a[i];if(n!=null)switch(i){case"src":l=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(y(137,e));default:J(t,e,i,n,a,null)}}o&&J(t,e,"srcSet",a.srcSet,a,null),l&&J(t,e,"src",a.src,a,null);return;case"input":Q("invalid",t);var u=i=n=o=null,r=null,c=null;for(l in a)if(a.hasOwnProperty(l)){var p=a[l];if(p!=null)switch(l){case"name":o=p;break;case"type":n=p;break;case"checked":r=p;break;case"defaultChecked":c=p;break;case"value":i=p;break;case"defaultValue":u=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(y(137,e));break;default:J(t,e,l,p,a,null)}}Md(t,i,u,r,c,n,o,!1);return;case"select":Q("invalid",t),l=n=i=null;for(o in a)if(a.hasOwnProperty(o)&&(u=a[o],u!=null))switch(o){case"value":i=u;break;case"defaultValue":n=u;break;case"multiple":l=u;default:J(t,e,o,u,a,null)}e=i,a=n,t.multiple=!!l,e!=null?wl(t,!!l,e,!1):a!=null&&wl(t,!!l,a,!0);return;case"textarea":Q("invalid",t),i=o=l=null;for(n in a)if(a.hasOwnProperty(n)&&(u=a[n],u!=null))switch(n){case"value":l=u;break;case"defaultValue":o=u;break;case"children":i=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(y(91));break;default:J(t,e,n,u,a,null)}Od(t,l,o,i);return;case"option":for(r in a)a.hasOwnProperty(r)&&(l=a[r],l!=null)&&(r==="selected"?t.selected=l&&typeof l!="function"&&typeof l!="symbol":J(t,e,r,l,a,null));return;case"dialog":Q("beforetoggle",t),Q("toggle",t),Q("cancel",t),Q("close",t);break;case"iframe":case"object":Q("load",t);break;case"video":case"audio":for(l=0;l<qo.length;l++)Q(qo[l],t);break;case"image":Q("error",t),Q("load",t);break;case"details":Q("toggle",t);break;case"embed":case"source":case"link":Q("error",t),Q("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in a)if(a.hasOwnProperty(c)&&(l=a[c],l!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(y(137,e));default:J(t,e,c,l,a,null)}return;default:if(dc(e)){for(p in a)a.hasOwnProperty(p)&&(l=a[p],l!==void 0&&Wr(t,e,p,l,a,void 0));return}}for(u in a)a.hasOwnProperty(u)&&(l=a[u],l!=null&&J(t,e,u,l,a,null))}function k1(t,e,a,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,i=null,n=null,u=null,r=null,c=null,p=null;for(g in a){var d=a[g];if(a.hasOwnProperty(g)&&d!=null)switch(g){case"checked":break;case"value":break;case"defaultValue":r=d;default:l.hasOwnProperty(g)||J(t,e,g,null,l,d)}}for(var m in l){var g=l[m];if(d=a[m],l.hasOwnProperty(m)&&(g!=null||d!=null))switch(m){case"type":i=g;break;case"name":o=g;break;case"checked":c=g;break;case"defaultChecked":p=g;break;case"value":n=g;break;case"defaultValue":u=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(y(137,e));break;default:g!==d&&J(t,e,m,g,l,d)}}Sr(t,n,u,r,c,p,i,o);return;case"select":g=n=u=m=null;for(i in a)if(r=a[i],a.hasOwnProperty(i)&&r!=null)switch(i){case"value":break;case"multiple":g=r;default:l.hasOwnProperty(i)||J(t,e,i,null,l,r)}for(o in l)if(i=l[o],r=a[o],l.hasOwnProperty(o)&&(i!=null||r!=null))switch(o){case"value":m=i;break;case"defaultValue":u=i;break;case"multiple":n=i;default:i!==r&&J(t,e,o,i,l,r)}e=u,a=n,l=g,m!=null?wl(t,!!a,m,!1):!!l!=!!a&&(e!=null?wl(t,!!a,e,!0):wl(t,!!a,a?[]:"",!1));return;case"textarea":g=m=null;for(u in a)if(o=a[u],a.hasOwnProperty(u)&&o!=null&&!l.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:J(t,e,u,null,l,o)}for(n in l)if(o=l[n],i=a[n],l.hasOwnProperty(n)&&(o!=null||i!=null))switch(n){case"value":m=o;break;case"defaultValue":g=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(y(91));break;default:o!==i&&J(t,e,n,o,l,i)}wd(t,m,g);return;case"option":for(var A in a)m=a[A],a.hasOwnProperty(A)&&m!=null&&!l.hasOwnProperty(A)&&(A==="selected"?t.selected=!1:J(t,e,A,null,l,m));for(r in l)m=l[r],g=a[r],l.hasOwnProperty(r)&&m!==g&&(m!=null||g!=null)&&(r==="selected"?t.selected=m&&typeof m!="function"&&typeof m!="symbol":J(t,e,r,m,l,g));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in a)m=a[_],a.hasOwnProperty(_)&&m!=null&&!l.hasOwnProperty(_)&&J(t,e,_,null,l,m);for(c in l)if(m=l[c],g=a[c],l.hasOwnProperty(c)&&m!==g&&(m!=null||g!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(y(137,e));break;default:J(t,e,c,m,l,g)}return;default:if(dc(e)){for(var x in a)m=a[x],a.hasOwnProperty(x)&&m!==void 0&&!l.hasOwnProperty(x)&&Wr(t,e,x,void 0,l,m);for(p in l)m=l[p],g=a[p],!l.hasOwnProperty(p)||m===g||m===void 0&&g===void 0||Wr(t,e,p,m,l,g);return}}for(var s in a)m=a[s],a.hasOwnProperty(s)&&m!=null&&!l.hasOwnProperty(s)&&J(t,e,s,null,l,m);for(d in l)m=l[d],g=a[d],!l.hasOwnProperty(d)||m===g||m==null&&g==null||J(t,e,d,m,l,g)}function jm(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Y1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var o=a[l],i=o.transferSize,n=o.initiatorType,u=o.duration;if(i&&u&&jm(n)){for(n=0,u=o.responseEnd,l+=1;l<a.length;l++){var r=a[l],c=r.startTime;if(c>u)break;var p=r.transferSize,d=r.initiatorType;p&&jm(d)&&(r=r.responseEnd,n+=p*(r<u?1:(u-c)/(r-c)))}if(--l,e+=8*(i+n)/(o.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Pr=null,$r=null;function Un(t){return t.nodeType===9?t:t.ownerDocument}function Zm(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Nv(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function tc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var sr=null;function H1(){var t=window.event;return t&&t.type==="popstate"?t===sr?!1:(sr=t,!0):(sr=null,!1)}var Gv=typeof setTimeout=="function"?setTimeout:void 0,q1=typeof clearTimeout=="function"?clearTimeout:void 0,Km=typeof Promise=="function"?Promise:void 0,F1=typeof queueMicrotask=="function"?queueMicrotask:typeof Km<"u"?function(t){return Km.resolve(null).then(t).catch(L1)}:Gv;function L1(t){setTimeout(function(){throw t})}function Ta(t){return t==="head"}function Im(t,e){var a=e,l=0;do{var o=a.nextSibling;if(t.removeChild(a),o&&o.nodeType===8)if(a=o.data,a==="/$"||a==="/&"){if(l===0){t.removeChild(o),jl(e);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")To(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,To(a);for(var i=a.firstChild;i;){var n=i.nextSibling,u=i.nodeName;i[Wo]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=n}}else a==="body"&&To(t.ownerDocument.body);a=o}while(a);jl(e)}function Jm(t,e){var a=t;t=0;do{var l=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=l}while(a)}function ec(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ec(a),mc(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function X1(t,e,a,l){for(;t.nodeType===1;){var o=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[Wo])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==o.rel||t.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||t.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||t.getAttribute("title")!==(o.title==null?null:o.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(o.src==null?null:o.src)||t.getAttribute("type")!==(o.type==null?null:o.type)||t.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=o.name==null?null:""+o.name;if(o.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=he(t.nextSibling),t===null)break}return null}function j1(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=he(t.nextSibling),t===null))return null;return t}function Qv(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=he(t.nextSibling),t===null))return null;return t}function ac(t){return t.data==="$?"||t.data==="$~"}function lc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Z1(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var l=function(){e(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function he(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var oc=null;function Wm(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return he(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function Pm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function kv(t,e,a){switch(e=Un(a),t){case"html":if(t=e.documentElement,!t)throw Error(y(452));return t;case"head":if(t=e.head,!t)throw Error(y(453));return t;case"body":if(t=e.body,!t)throw Error(y(454));return t;default:throw Error(y(451))}}function To(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);mc(t)}var xe=new Map,$m=new Set;function zn(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ea=L.d;L.d={f:K1,r:I1,D:J1,C:W1,L:P1,m:$1,X:e2,S:t2,M:a2};function K1(){var t=ea.f(),e=Ln();return t||e}function I1(t){var e=Kl(t);e!==null&&e.tag===5&&e.type==="form"?Tp(e):ea.r(t)}var Pl=typeof document>"u"?null:document;function Yv(t,e,a){var l=Pl;if(l&&typeof e=="string"&&e){var o=de(e);o='link[rel="'+t+'"][href="'+o+'"]',typeof a=="string"&&(o+='[crossorigin="'+a+'"]'),$m.has(o)||($m.add(o),t={rel:t,crossOrigin:a,href:e},l.querySelector(o)===null&&(e=l.createElement("link"),Dt(e,"link",t),zt(e),l.head.appendChild(e)))}}function J1(t){ea.D(t),Yv("dns-prefetch",t,null)}function W1(t,e){ea.C(t,e),Yv("preconnect",t,e)}function P1(t,e,a){ea.L(t,e,a);var l=Pl;if(l&&t&&e){var o='link[rel="preload"][as="'+de(e)+'"]';e==="image"&&a&&a.imageSrcSet?(o+='[imagesrcset="'+de(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(o+='[imagesizes="'+de(a.imageSizes)+'"]')):o+='[href="'+de(t)+'"]';var i=o;switch(e){case"style":i=Xl(t);break;case"script":i=$l(t)}xe.has(i)||(t=it({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),xe.set(i,t),l.querySelector(o)!==null||e==="style"&&l.querySelector(li(i))||e==="script"&&l.querySelector(oi(i))||(e=l.createElement("link"),Dt(e,"link",t),zt(e),l.head.appendChild(e)))}}function $1(t,e){ea.m(t,e);var a=Pl;if(a&&t){var l=e&&typeof e.as=="string"?e.as:"script",o='link[rel="modulepreload"][as="'+de(l)+'"][href="'+de(t)+'"]',i=o;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=$l(t)}if(!xe.has(i)&&(t=it({rel:"modulepreload",href:t},e),xe.set(i,t),a.querySelector(o)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(oi(i)))return}l=a.createElement("link"),Dt(l,"link",t),zt(l),a.head.appendChild(l)}}}function t2(t,e,a){ea.S(t,e,a);var l=Pl;if(l&&t){var o=Ml(l).hoistableStyles,i=Xl(t);e=e||"default";var n=o.get(i);if(!n){var u={loading:0,preload:null};if(n=l.querySelector(li(i)))u.loading=5;else{t=it({rel:"stylesheet",href:t,"data-precedence":e},a),(a=xe.get(i))&&Wc(t,a);var r=n=l.createElement("link");zt(r),Dt(r,"link",t),r._p=new Promise(function(c,p){r.onload=c,r.onerror=p}),r.addEventListener("load",function(){u.loading|=1}),r.addEventListener("error",function(){u.loading|=2}),u.loading|=4,Pi(n,e,l)}n={type:"stylesheet",instance:n,count:1,state:u},o.set(i,n)}}}function e2(t,e){ea.X(t,e);var a=Pl;if(a&&t){var l=Ml(a).hoistableScripts,o=$l(t),i=l.get(o);i||(i=a.querySelector(oi(o)),i||(t=it({src:t,async:!0},e),(e=xe.get(o))&&Pc(t,e),i=a.createElement("script"),zt(i),Dt(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(o,i))}}function a2(t,e){ea.M(t,e);var a=Pl;if(a&&t){var l=Ml(a).hoistableScripts,o=$l(t),i=l.get(o);i||(i=a.querySelector(oi(o)),i||(t=it({src:t,async:!0,type:"module"},e),(e=xe.get(o))&&Pc(t,e),i=a.createElement("script"),zt(i),Dt(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(o,i))}}function td(t,e,a,l){var o=(o=xa.current)?zn(o):null;if(!o)throw Error(y(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=Xl(a.href),a=Ml(o).hoistableStyles,l=a.get(e),l||(l={type:"style",instance:null,count:0,state:null},a.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Xl(a.href);var i=Ml(o).hoistableStyles,n=i.get(t);if(n||(o=o.ownerDocument||o,n={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,n),(i=o.querySelector(li(t)))&&!i._p&&(n.instance=i,n.state.loading=5),xe.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},xe.set(t,a),i||l2(o,t,a,n.state))),e&&l===null)throw Error(y(528,""));return n}if(e&&l!==null)throw Error(y(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=$l(a),a=Ml(o).hoistableScripts,l=a.get(e),l||(l={type:"script",instance:null,count:0,state:null},a.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(y(444,t))}}function Xl(t){return'href="'+de(t)+'"'}function li(t){return'link[rel="stylesheet"]['+t+"]"}function Hv(t){return it({},t,{"data-precedence":t.precedence,precedence:null})}function l2(t,e,a,l){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?l.loading=1:(e=t.createElement("link"),l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2}),Dt(e,"link",a),zt(e),t.head.appendChild(e))}function $l(t){return'[src="'+de(t)+'"]'}function oi(t){return"script[async]"+t}function ed(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var l=t.querySelector('style[data-href~="'+de(a.href)+'"]');if(l)return e.instance=l,zt(l),l;var o=it({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),zt(l),Dt(l,"style",o),Pi(l,a.precedence,t),e.instance=l;case"stylesheet":o=Xl(a.href);var i=t.querySelector(li(o));if(i)return e.state.loading|=4,e.instance=i,zt(i),i;l=Hv(a),(o=xe.get(o))&&Wc(l,o),i=(t.ownerDocument||t).createElement("link"),zt(i);var n=i;return n._p=new Promise(function(u,r){n.onload=u,n.onerror=r}),Dt(i,"link",l),e.state.loading|=4,Pi(i,a.precedence,t),e.instance=i;case"script":return i=$l(a.src),(o=t.querySelector(oi(i)))?(e.instance=o,zt(o),o):(l=a,(o=xe.get(i))&&(l=it({},a),Pc(l,o)),t=t.ownerDocument||t,o=t.createElement("script"),zt(o),Dt(o,"link",l),t.head.appendChild(o),e.instance=o);case"void":return null;default:throw Error(y(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,Pi(l,a.precedence,t));return e.instance}function Pi(t,e,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=l.length?l[l.length-1]:null,i=o,n=0;n<l.length;n++){var u=l[n];if(u.dataset.precedence===e)i=u;else if(i!==o)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Wc(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Pc(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var $i=null;function ad(t,e,a){if($i===null){var l=new Map,o=$i=new Map;o.set(a,l)}else o=$i,l=o.get(a),l||(l=new Map,o.set(a,l));if(l.has(t))return l;for(l.set(t,null),a=a.getElementsByTagName(t),o=0;o<a.length;o++){var i=a[o];if(!(i[Wo]||i[Ot]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var n=i.getAttribute(e)||"";n=t+n;var u=l.get(n);u?u.push(i):l.set(n,[i])}}return l}function ld(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function o2(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function qv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function i2(t,e,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var o=Xl(l.href),i=e.querySelector(li(o));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=En.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=i,zt(i);return}i=e.ownerDocument||e,l=Hv(l),(o=xe.get(o))&&Wc(l,o),i=i.createElement("link"),zt(i);var n=i;n._p=new Promise(function(u,r){n.onload=u,n.onerror=r}),Dt(i,"link",l),a.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=En.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var fr=0;function n2(t,e){return t.stylesheets&&t.count===0&&tn(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var l=setTimeout(function(){if(t.stylesheets&&tn(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&fr===0&&(fr=62500*Y1());var o=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&tn(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>fr?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(o)}}:null}function En(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)tn(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Mn=null;function tn(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Mn=new Map,e.forEach(u2,t),Mn=null,En.call(t))}function u2(t,e){if(!(e.state.loading&4)){var a=Mn.get(t);if(a)var l=a.get(null);else{a=new Map,Mn.set(t,a);for(var o=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<o.length;i++){var n=o[i];(n.nodeName==="LINK"||n.getAttribute("media")!=="not all")&&(a.set(n.dataset.precedence,n),l=n)}l&&a.set(null,l)}o=e.instance,n=o.getAttribute("data-precedence"),i=a.get(n)||l,i===l&&a.set(null,o),a.set(n,o),this.count++,l=En.bind(this),o.addEventListener("load",l),o.addEventListener("error",l),i?i.parentNode.insertBefore(o,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(o,t.firstChild)),e.state.loading|=4}}var Lo={$$typeof:Le,Provider:null,Consumer:null,_currentValue:qa,_currentValue2:qa,_threadCount:0};function r2(t,e,a,l,o,i,n,u,r){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Gu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Gu(0),this.hiddenUpdates=Gu(null),this.identifierPrefix=l,this.onUncaughtError=o,this.onCaughtError=i,this.onRecoverableError=n,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=r,this.incompleteTransitions=new Map}function Fv(t,e,a,l,o,i,n,u,r,c,p,d){return t=new r2(t,e,a,n,r,c,p,d,u),e=1,i===!0&&(e|=24),i=$t(3,null,null,e),t.current=i,i.stateNode=t,e=Cc(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:e},zc(i),t}function Lv(t){return t?(t=Bl,t):Bl}function Xv(t,e,a,l,o,i){o=Lv(o),l.context===null?l.context=o:l.pendingContext=o,l=_a(e),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=ba(t,l,e),a!==null&&(Zt(a,t,e),Co(a,t,e))}function od(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function $c(t,e){od(t,e),(t=t.alternate)&&od(t,e)}function jv(t){if(t.tag===13||t.tag===31){var e=el(t,67108864);e!==null&&Zt(e,t,67108864),$c(t,67108864)}}function id(t){if(t.tag===13||t.tag===31){var e=oe();e=sc(e);var a=el(t,e);a!==null&&Zt(a,t,e),$c(t,e)}}var wn=!0;function c2(t,e,a,l){var o=T.T;T.T=null;var i=L.p;try{L.p=2,ts(t,e,a,l)}finally{L.p=i,T.T=o}}function s2(t,e,a,l){var o=T.T;T.T=null;var i=L.p;try{L.p=8,ts(t,e,a,l)}finally{L.p=i,T.T=o}}function ts(t,e,a,l){if(wn){var o=ic(l);if(o===null)cr(t,e,l,On,a),nd(t,l);else if(m2(o,t,e,a,l))l.stopPropagation();else if(nd(t,l),e&4&&-1<f2.indexOf(t)){for(;o!==null;){var i=Kl(o);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var n=ka(i.pendingLanes);if(n!==0){var u=i;for(u.pendingLanes|=2,u.entangledLanes|=2;n;){var r=1<<31-le(n);u.entanglements[1]|=r,n&=~r}De(i),(F&6)===0&&(_n=ee()+500,ai(0,!1))}}break;case 31:case 13:u=el(i,2),u!==null&&Zt(u,i,2),Ln(),$c(i,2)}if(i=ic(l),i===null&&cr(t,e,l,On,a),i===o)break;o=i}o!==null&&l.stopPropagation()}else cr(t,e,l,null,a)}}function ic(t){return t=pc(t),es(t)}var On=null;function es(t){if(On=null,t=yl(t),t!==null){var e=Zo(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=md(e),t!==null)return t;t=null}else if(a===31){if(t=dd(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return On=t,null}function Zv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(P0()){case hd:return 2;case xd:return 8;case nn:case $0:return 32;case yd:return 268435456;default:return 32}default:return 32}}var nc=!1,Ca=null,Ba=null,Ua=null,Xo=new Map,jo=new Map,ma=[],f2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function nd(t,e){switch(t){case"focusin":case"focusout":Ca=null;break;case"dragenter":case"dragleave":Ba=null;break;case"mouseover":case"mouseout":Ua=null;break;case"pointerover":case"pointerout":Xo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":jo.delete(e.pointerId)}}function mo(t,e,a,l,o,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[o]},e!==null&&(e=Kl(e),e!==null&&jv(e)),t):(t.eventSystemFlags|=l,e=t.targetContainers,o!==null&&e.indexOf(o)===-1&&e.push(o),t)}function m2(t,e,a,l,o){switch(e){case"focusin":return Ca=mo(Ca,t,e,a,l,o),!0;case"dragenter":return Ba=mo(Ba,t,e,a,l,o),!0;case"mouseover":return Ua=mo(Ua,t,e,a,l,o),!0;case"pointerover":var i=o.pointerId;return Xo.set(i,mo(Xo.get(i)||null,t,e,a,l,o)),!0;case"gotpointercapture":return i=o.pointerId,jo.set(i,mo(jo.get(i)||null,t,e,a,l,o)),!0}return!1}function Kv(t){var e=yl(t.target);if(e!==null){var a=Zo(e);if(a!==null){if(e=a.tag,e===13){if(e=md(a),e!==null){t.blockedOn=e,Ff(t.priority,function(){id(a)});return}}else if(e===31){if(e=dd(a),e!==null){t.blockedOn=e,Ff(t.priority,function(){id(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function en(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=ic(t.nativeEvent);if(a===null){a=t.nativeEvent;var l=new a.constructor(a.type,a);Cr=l,a.target.dispatchEvent(l),Cr=null}else return e=Kl(a),e!==null&&jv(e),t.blockedOn=a,!1;e.shift()}return!0}function ud(t,e,a){en(t)&&a.delete(e)}function d2(){nc=!1,Ca!==null&&en(Ca)&&(Ca=null),Ba!==null&&en(Ba)&&(Ba=null),Ua!==null&&en(Ua)&&(Ua=null),Xo.forEach(ud),jo.forEach(ud)}function ki(t,e){t.blockedOn===e&&(t.blockedOn=null,nc||(nc=!0,At.unstable_scheduleCallback(At.unstable_NormalPriority,d2)))}var Yi=null;function rd(t){Yi!==t&&(Yi=t,At.unstable_scheduleCallback(At.unstable_NormalPriority,function(){Yi===t&&(Yi=null);for(var e=0;e<t.length;e+=3){var a=t[e],l=t[e+1],o=t[e+2];if(typeof l!="function"){if(es(l||a)===null)continue;break}var i=Kl(a);i!==null&&(t.splice(e,3),e-=3,Yr(i,{pending:!0,data:o,method:a.method,action:l},l,o))}}))}function jl(t){function e(r){return ki(r,t)}Ca!==null&&ki(Ca,t),Ba!==null&&ki(Ba,t),Ua!==null&&ki(Ua,t),Xo.forEach(e),jo.forEach(e);for(var a=0;a<ma.length;a++){var l=ma[a];l.blockedOn===t&&(l.blockedOn=null)}for(;0<ma.length&&(a=ma[0],a.blockedOn===null);)Kv(a),a.blockedOn===null&&ma.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var o=a[l],i=a[l+1],n=o[Kt]||null;if(typeof i=="function")n||rd(a);else if(n){var u=null;if(i&&i.hasAttribute("formAction")){if(o=i,n=i[Kt]||null)u=n.formAction;else if(es(o)!==null)continue}else u=n.action;typeof u=="function"?a[l+1]=u:(a.splice(l,3),l-=3),rd(a)}}}function Iv(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(n){return o=n})},focusReset:"manual",scroll:"manual"})}function e(){o!==null&&(o(),o=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,o=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),o!==null&&(o(),o=null)}}}function as(t){this._internalRoot=t}Zn.prototype.render=as.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(y(409));var a=e.current,l=oe();Xv(a,l,t,e,null,null)};Zn.prototype.unmount=as.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Xv(t.current,2,null,t,null,null),Ln(),e[Zl]=null}};function Zn(t){this._internalRoot=t}Zn.prototype.unstable_scheduleHydration=function(t){if(t){var e=Cd();t={blockedOn:null,target:t,priority:e};for(var a=0;a<ma.length&&e!==0&&e<ma[a].priority;a++);ma.splice(a,0,t),a===0&&Kv(t)}};var cd=sd.version;if(cd!=="19.2.4")throw Error(y(527,cd,"19.2.4"));L.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(y(188)):(t=Object.keys(t).join(","),Error(y(268,t)));return t=X0(e),t=t!==null?pd(t):null,t=t===null?null:t.stateNode,t};var p2={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:T,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(po=__REACT_DEVTOOLS_GLOBAL_HOOK__,!po.isDisabled&&po.supportsFiber))try{Ko=po.inject(p2),ae=po}catch{}var po;Kn.createRoot=function(t,e){if(!fd(t))throw Error(y(299));var a=!1,l="",o=Yp,i=Hp,n=qp;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(o=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(n=e.onRecoverableError)),e=Fv(t,1,!1,null,null,a,l,null,o,i,n,Iv),t[Zl]=e.current,Jc(t),new as(e)};Kn.hydrateRoot=function(t,e,a){if(!fd(t))throw Error(y(299));var l=!1,o="",i=Yp,n=Hp,u=qp,r=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(o=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(n=a.onCaughtError),a.onRecoverableError!==void 0&&(u=a.onRecoverableError),a.formState!==void 0&&(r=a.formState)),e=Fv(t,1,!0,e,a??null,l,o,r,i,n,u,Iv),e.context=Lv(null),a=e.current,l=oe(),l=sc(l),o=_a(l),o.callback=null,ba(a,o,l),a=l,e.current.lanes=a,Jo(e,a),De(e),t[Zl]=e.current,Jc(t),new Zn(e)};Kn.version="19.2.4"});var $v=Ue((Wy,Pv)=>{"use strict";function Wv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Wv)}catch(t){console.error(t)}}Wv(),Pv.exports=Jv()});function y2(t,e,a,l){let o=v2(t),i=[];for(let n of a){if(n.kind==="image"){l&&i.push(`  image="${l.startsWith("blob:")?"/your-image.png":new URL(l).pathname}"`);continue}let u=e[n.name];u!==void 0&&(n.kind==="number"?i.push(`  ${n.name}={${lg(u,n.step)}}`):n.kind==="bool"?i.push(`  ${n.name}={${u?"true":"false"}}`):n.kind==="colors"?i.push(`  ${n.name}={[${u.map(r=>`"${r}"`).join(", ")}]}`):i.push(`  ${n.name}="${u}"`))}return["// npm i @paper-design/shaders-react",`import { ${o} } from '@paper-design/shaders-react';`,"",`<${o}`,"  style={{ position: 'absolute', inset: 0 }}",...i,"/>"].join(`
`)}function _2({c:t,value:e,onChange:a}){let l=t.min??0,o=t.max??1,i=(e-l)/(o-l)*100;return(0,S.createElement)("label",{className:"row num",title:t.description},(0,S.createElement)("span",{className:"k"},t.name),(0,S.createElement)("span",{className:"v"},String(lg(e,t.step))),(0,S.createElement)("input",{type:"range",min:l,max:o,step:t.step??(o-l)/1e3,value:e,style:{"--p":`${Math.max(0,Math.min(100,i))}%`},onChange:n=>a(Number(n.target.value))}))}function eg({color:t,onChange:e,label:a}){let l=/^#[0-9a-f]{6}/i.test(t)?t.slice(0,7):"#000000";return(0,S.createElement)("span",{className:"sw",style:{background:t},title:a??t},(0,S.createElement)("input",{type:"color",value:l,onChange:o=>e(o.target.value+(t.length===9?t.slice(7):""))}))}function ag({c:t,params:e,set:a,max:l}){let o=e[t.name];if(t.kind==="number")return(0,S.createElement)(_2,{c:t,value:o??t.min??0,onChange:i=>a(t.name,i)});if(t.kind==="color")return(0,S.createElement)("div",{className:"row col",title:t.description},(0,S.createElement)("span",{className:"k"},t.name),(0,S.createElement)(eg,{color:o??"#000000",onChange:i=>a(t.name,i)}));if(t.kind==="colors"){let i=o??[];return(0,S.createElement)("div",{className:"row cols",title:t.description},(0,S.createElement)("span",{className:"k"},t.name),(0,S.createElement)("div",{className:"sws"},...i.map((n,u)=>(0,S.createElement)(eg,{key:u,color:n,onChange:r=>a(t.name,i.map((c,p)=>p===u?r:c))})),i.length>1?(0,S.createElement)("button",{className:"mini",onClick:()=>a(t.name,i.slice(0,-1)),"aria-label":"remove colour"},"\u2212"):null,i.length<l?(0,S.createElement)("button",{className:"mini",onClick:()=>a(t.name,[...i,i[i.length-1]??"#ffffff"]),"aria-label":"add colour"},"+"):null))}if(t.kind==="bool")return(0,S.createElement)("label",{className:"row col",title:t.description},(0,S.createElement)("span",{className:"k"},t.name),(0,S.createElement)("button",{className:"tog"+(o?" on":""),onClick:()=>a(t.name,!o),role:"switch","aria-checked":!!o},(0,S.createElement)("i")));if(t.kind==="enum"){let i=t.options??[],n=i.length<=4&&i.join("").length<=26;return(0,S.createElement)("div",{className:"row "+(n?"seg-row":"col"),title:t.description},(0,S.createElement)("span",{className:"k"},t.name),n?(0,S.createElement)("div",{className:"seg"},...i.map(u=>(0,S.createElement)("button",{key:u,className:u===o?"on":"",onClick:()=>a(t.name,u)},u))):(0,S.createElement)("select",{value:o,onChange:u=>a(t.name,u.target.value)},...i.map(u=>(0,S.createElement)("option",{key:u,value:u},u))))}return null}function b2({id:t,info:e,Comp:a,presets:l,meta:o}){let i=o?.maxColorCount??10,n=e.controls.some(w=>w.kind==="image"),u=x2.has(t),r=n?u?h2:g2:[],[c,p]=(0,S.useState)(l[0].name),[d,m]=(0,S.useState)(()=>({...l[0].params})),[g,A]=(0,S.useState)(()=>n&&!In.has(t)?ls(r[0]):null),[_,x]=(0,S.useState)(()=>innerWidth>=640),[s,f]=(0,S.useState)(!1),[v,h]=(0,S.useState)(!1),C=(0,S.useRef)(null);(0,S.useEffect)(()=>{let w=new IntersectionObserver(([gt])=>h(gt.isIntersecting),{rootMargin:"200px"});return C.current&&w.observe(C.current),()=>w.disconnect()},[]);let B=(w,gt)=>{m(aa=>({...aa,[w]:gt})),p("")},b=w=>{m({...w.params}),p(w.name),In.has(t)&&w.params.shape&&w.params.shape!=="none"&&A(null)},U=w=>{A(w),In.has(t)&&B("shape",w?"none":l[0].params.shape??"circle")},O=(0,S.useMemo)(()=>y2(t,d,e.controls,g),[t,d,e.controls,g]),E=e.controls.filter(w=>!tg.has(w.name)&&w.kind!=="image"),Z=e.controls.filter(w=>tg.has(w.name)),[mt,Be]=(0,S.useState)(null);(0,S.useEffect)(()=>{if(!n||u||!g){Be(null);return}let w=!0,gt=new Image;return gt.crossOrigin="anonymous",gt.onload=()=>w&&Be(gt),gt.src=g,()=>{w=!1}},[n,u,g]);let ue={...d,style:{position:"absolute",inset:0}};return n&&(ue.image=u?g??"":mt??""),(0,S.createElement)("div",{className:"app"+(_?" open":"")},(0,S.createElement)("div",{className:"stage",ref:C},v&&a?(0,S.createElement)(a,ue):null),(0,S.createElement)("button",{className:"fab",onClick:()=>x(w=>!w),"aria-expanded":_},_?"\xD7":Ce.tune),(0,S.createElement)("aside",{className:"panel","aria-label":e.name},(0,S.createElement)("header",null,(0,S.createElement)("b",null,e.name),(0,S.createElement)("small",null,"Powered by Paper Shaders")),(0,S.createElement)("div",{className:"scroll"},(0,S.createElement)("div",{className:"grp"},(0,S.createElement)("div",{className:"gt"},Ce.presets),(0,S.createElement)("div",{className:"pills"},...l.map(w=>(0,S.createElement)("button",{key:w.name,className:w.name===c?"on":"",onClick:()=>b(w)},w.name)))),n?(0,S.createElement)("div",{className:"grp"},(0,S.createElement)("div",{className:"gt"},Ce.image),(0,S.createElement)("div",{className:"thumbs"+(u?" logos":"")},In.has(t)?(0,S.createElement)("button",{className:"th none"+(g?"":" on"),onClick:()=>U(null),title:"shape"},"\u25C7"):null,...r.map(w=>(0,S.createElement)("button",{key:w,className:"th"+(g===ls(w)?" on":""),onClick:()=>U(ls(w))},(0,S.createElement)("img",{src:w,alt:"",crossOrigin:"anonymous"}))),(0,S.createElement)("label",{className:"th up",title:Ce.upload},"+",(0,S.createElement)("input",{type:"file",accept:"image/*",onChange:w=>{let gt=w.target.files?.[0];gt&&U(URL.createObjectURL(gt))}})))):null,(0,S.createElement)("div",{className:"grp"},...E.map(w=>(0,S.createElement)(ag,{key:w.name,c:w,params:d,set:B,max:i}))),Z.length?(0,S.createElement)("div",{className:"grp"},(0,S.createElement)("div",{className:"gt"},Ce.motion),...Z.map(w=>(0,S.createElement)(ag,{key:w.name,c:w,params:d,set:B,max:i}))):null),(0,S.createElement)("footer",null,(0,S.createElement)("button",{onClick:()=>b(l[0])},Ce.reset),(0,S.createElement)("button",{className:"pri",onClick:()=>f(!0)},"</> "+Ce.code))),s?(0,S.createElement)(S2,{code:O,onClose:()=>f(!1)}):null)}function S2({code:t,onClose:e}){let a=(0,S.useRef)(null),[l,o]=(0,S.useState)(""),i=async()=>{try{await navigator.clipboard.writeText(t),o(Ce.copied)}catch{a.current?.focus(),a.current?.select(),o(Ce.select)}};return(0,S.useEffect)(()=>{let n=u=>u.key==="Escape"&&e();return addEventListener("keydown",n),()=>removeEventListener("keydown",n)},[e]),(0,S.createElement)("div",{className:"sheet",onClick:n=>n.target===n.currentTarget&&e()},(0,S.createElement)("div",{className:"card"},(0,S.createElement)("textarea",{ref:a,readOnly:!0,value:t,spellCheck:!1,rows:Math.min(22,t.split(`
`).length)}),(0,S.createElement)("div",{className:"bar"},(0,S.createElement)("span",null,l),(0,S.createElement)("button",{onClick:e},Ce.close),(0,S.createElement)("button",{className:"pri",onClick:i},Ce.copy))))}function C2(){let[t,e]=(0,S.useState)("gradient"),[a,l]=(0,S.useState)(!1),o=(0,S.useRef)(null);(0,S.useEffect)(()=>{let c=new IntersectionObserver(([p])=>l(p.isIntersecting),{rootMargin:"200px"});return o.current&&c.observe(o.current),()=>c.disconnect()},[]);let i=Ct==="zh"?"\u4E2A\u4EBA\u4E3B\u9875":Ct==="zh-tw"?"\u500B\u4EBA\u4E3B\u9801":"Portfolio",n=Ct==="zh"?"\u8BBE\u8BA1\u4E0E\u63A2\u7D22\u8BB0\u5F55":Ct==="zh-tw"?"\u8A2D\u8A08\u8207\u63A2\u7D22\u7D00\u9304":"Notes on design and exploration",u={position:"absolute",inset:0},r=(c,p)=>(0,S.createElement)("div",{key:c,className:"bd-layer"+(t===c?" on":"")},p);return(0,S.createElement)("div",{className:"bd",ref:o},(0,S.createElement)("div",{className:"win"},(0,S.createElement)("div",{className:"chrome"},(0,S.createElement)("i"),(0,S.createElement)("i"),(0,S.createElement)("i"),(0,S.createElement)("span",null,"portfolio")),(0,S.createElement)("div",{className:"view"},r("static",(0,S.createElement)("div",{className:"flat"})),a?r("gradient",(0,S.createElement)(gf,{style:u,colors:["#1a0b3b","#5b2bd6","#e0428f","#ff9a5a"],distortion:.85,swirl:.35,speed:.6,grainOverlay:.08})):null,a?r("rays",(0,S.createElement)(_f,{style:u,colorBack:"#05030f",colors:["#6b4dff","#a58bff","#3fd2ff","#ffffff"],colorBloom:"#6b4dff",bloom:.3,intensity:.75,density:.35,spotty:.3,midSize:.1,midIntensity:.15,speed:.8,offsetY:0})):null,(0,S.createElement)("div",{className:"copy"},(0,S.createElement)("h1",null,i),(0,S.createElement)("p",null,n)))),(0,S.createElement)("div",{className:"seg big"},...A2.map(c=>(0,S.createElement)("button",{key:c.key,className:t===c.key?"on "+c.key:"",onClick:()=>e(c.key)},Ct==="zh"?c.zh:Ct==="zh-tw"?c.tw:c.en))),(0,S.createElement)("small",{className:"credit"},"Powered by Paper Shaders"))}function t_(t){(0,os.createRoot)(document.getElementById("root")).render((0,S.createElement)(b2,t))}function e_(){(0,os.createRoot)(document.getElementById("root")).render((0,S.createElement)(C2))}var S,os,v2,Ct,ye,Ce,g2,h2,x2,In,ls,tg,lg,A2,B2=R(()=>{"use strict";S=Ve(oa()),os=Ve($v());hf();bf();v2=t=>t.split("-").map(e=>e[0].toUpperCase()+e.slice(1)).join(""),Ct=new URLSearchParams(location.search).get("lang")||"en",ye=Ct==="zh"||Ct==="zh-tw",Ce={presets:ye?Ct==="zh"?"\u9884\u8BBE":"\u9810\u8A2D":"Presets",image:ye?Ct==="zh"?"\u56FE\u7247":"\u5716\u7247":"Image",upload:ye?Ct==="zh"?"\u4E0A\u4F20":"\u4E0A\u50B3":"Upload",code:ye?"\u4EE3\u7801":"Code",copy:ye?Ct==="zh"?"\u590D\u5236":"\u8907\u88FD":"Copy",copied:ye?Ct==="zh"?"\u5DF2\u590D\u5236":"\u5DF2\u8907\u88FD":"Copied",select:ye?Ct==="zh"?"\u5DF2\u5168\u9009\uFF0C\u6309 \u2318C \u590D\u5236":"\u5DF2\u5168\u9078\uFF0C\u6309 \u2318C \u8907\u88FD":"Selected \u2014 press \u2318C",close:ye?Ct==="zh"?"\u5173\u95ED":"\u95DC\u9589":"Close",tune:ye?Ct==="zh"?"\u8C03\u53C2":"\u8ABF\u53C3":"Tune",reset:ye?"\u91CD\u7F6E":"Reset",colors:ye?Ct==="zh"?"\u989C\u8272":"\u984F\u8272":"Colors",motion:ye?Ct==="zh"?"\u4F4D\u7F6E\u4E0E\u901F\u5EA6":"\u4F4D\u7F6E\u8207\u901F\u5EA6":"Motion & framing"},g2=["a","c","e","g","i"].map(t=>`/effects/_plates/${t}.jpg`),h2=["m","star","bolt","ring"].map(t=>`/effects/_paper/logos/${t}.svg`),x2=new Set(["liquid-metal","gem-smoke","heatmap"]),In=new Set(["liquid-metal","gem-smoke"]),ls=t=>new URL(t,location.href).href,tg=new Set(["speed","scale","rotation","offsetX","offsetY"]),lg=(t,e)=>{if(e&&e>=1)return Math.round(t);let a=e?Math.max(0,Math.ceil(-Math.log10(e))):3;return Number(t.toFixed(Math.min(a,3)))};A2=[{key:"static",zh:"\u9759\u6001",tw:"\u975C\u614B",en:"Static"},{key:"gradient",zh:"\u6E10\u53D8",tw:"\u6F38\u8B8A",en:"Gradient"},{key:"rays",zh:"\u5149\u675F",tw:"\u5149\u675F",en:"Light rays"}]});export{R as a,Ue as b,Ve as c,oa as d,_e as e,mg as f,to as g,Pn as h,us as i,ri as j,dg as k,rs as l,l0 as m,tu as n,pg as o,cs as p,o0 as q,i0 as r,eu as s,vg as t,ss as u,ci as v,gg as w,fs as x,n0 as y,au as z,hg as A,ms as B,u0 as C,lu as D,xg as E,yg as F,ds as G,ou as H,ps as I,r0 as J,nu as K,_g as L,vs as M,c0 as N,s0 as O,f0 as P,uu as Q,bg as R,Sg as S,gs as T,si as U,Ag as V,Cg as W,hs as X,fi as Y,Bg as Z,xs as _,ru as $,Ug as aa,ys as ba,cu as ca,zg as da,_s as ea,mi as fa,Eg as ga,bs as ha,m0 as ia,d0 as ja,p0 as ka,v0 as la,g0 as ma,Ss as na,Mg as oa,As as pa,fu as qa,wg as ra,Og as sa,Bs as ta,h0 as ua,x0 as va,b0 as wa,S0 as xa,A0 as ya,C0 as za,B0 as Aa,U0 as Ba,mu as Ca,Tg as Da,Rg as Ea,Ng as Fa,Us as Ga,Na as Ha,_u as Ia,vi as Ja,hi as Ka,ao as La,Au as Ma,xi as Na,Cu as Oa,ky as Pa,gf as Qa,hf as Ra,Ly as Sa,_f as Ta,bf as Ua,t_ as Va,e_ as Wa,B2 as Xa};
