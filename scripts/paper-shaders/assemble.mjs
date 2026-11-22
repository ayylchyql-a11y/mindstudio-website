// 用法：node scripts/paper-shaders/assemble.mjs   （build.mjs 之后跑）
// 把 copy.mjs（文案）+ controls.json（控件）+ 官方默认预设 合成 data/effects-paper.ts（生成文件，别手改）。
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { COPY, BACKDROP } from './copy.mjs';

const HERE = import.meta.dirname;
const SITE = path.resolve(HERE, '../..');
const NM = path.join(SITE, 'scratchpad/paper-shaders/ms/node_modules');
const R = createRequire(path.join(NM, 'x.js'))('@paper-design/shaders-react');
const VERSION = JSON.parse(fs.readFileSync(path.join(NM, '@paper-design/shaders-react/package.json'), 'utf8')).version;
const controls = JSON.parse(fs.readFileSync(path.join(HERE, 'controls.json'), 'utf8'));
const DATE = '2026-11-22';
const pascal = (id) => id.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('');
const lc = (s) => s[0].toLowerCase() + s.slice(1);

const ORDER = [
  // gradients
  'mesh-gradient', 'grain-gradient', 'static-mesh-gradient', 'static-radial-gradient', 'warp', 'swirl', 'smoke-ring', 'neuro-noise', 'simplex-noise', 'perlin-noise', 'metaballs',
  // patterns
  'god-rays', 'color-panels', 'pulsing-border', 'spiral', 'voronoi', 'dot-orbit', 'dot-grid', 'waves', 'dithering',
  // filters
  'water', 'fluted-glass', 'lens-distortion', 'paper-texture', 'image-dithering', 'halftone-dots', 'halftone-cmyk',
  // logos
  'liquid-metal', 'gem-smoke', 'heatmap',
];
const missing = Object.keys(controls).filter((k) => !ORDER.includes(k) || !COPY[k]);
if (missing.length) throw new Error(`缺排序或文案：${missing.join(', ')}`);

const fmt = (v) => (typeof v === 'number' ? String(Math.round(v * 1000) / 1000) : Array.isArray(v) ? `[${v.join(', ')}]` : String(v));
const jsx = (c, v) => (c.kind === 'colors' ? `${c.name}={[${v.map((x) => `"${x}"`).join(', ')}]}` : c.kind === 'number' || c.kind === 'bool' ? `${c.name}={${fmt(v)}}` : `${c.name}="${v}"`);
const LOGO = new Set(['liquid-metal', 'gem-smoke', 'heatmap']);

function accentOf(p) {
  const pool = [...(p.colors ?? []), p.colorFront, p.colorTint, p.colorFill, p.colorHighlight, p.colorBack].filter(Boolean);
  // 挑最「有颜色」的那个（饱和度最高），灰阶的退回第一个
  const sat = (hex) => {
    const m = /^#([0-9a-f]{6})/i.exec(hex); if (!m) return -1;
    const n = parseInt(m[1], 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    return mx === 0 ? 0 : (mx - mn) / mx * (0.4 + 0.6 * mx);
  };
  const best = pool.map((c) => [c, sat(c)]).sort((a, b) => b[1] - a[1])[0];
  return best && best[1] > 0.15 ? best[0].slice(0, 7) : '#8b7cf6';
}

const effects = [];
const blurbs = {};

// 对比样板放最前（gradients 组第一条）
effects.push({
  slug: BACKDROP.slug, category: 'creative', group: BACKDROP.group, date: DATE, plays: 'click',
  title: { en: BACKDROP.t[0], zh: BACKDROP.t[1], 'zh-tw': BACKDROP.t[2] },
  gist: { en: BACKDROP.g[0], zh: BACKDROP.g[1], 'zh-tw': BACKDROP.g[2] },
  height: 520, accent: '#e0428f',
  codeFile: '_paper/code/backdrop-switch.tsx',
  anatomy: [
    'One portfolio hero, three stacked layers: a flat <code>#16161a</code> fill, a <code>&lt;MeshGradient&gt;</code> and a <code>&lt;GodRays&gt;</code> from <code>@paper-design/shaders-react</code>. The segmented control only changes which layer has <code>opacity: 1</code>.',
    'The layers cross-fade (<code>opacity 600ms cubic-bezier(.4,0,.2,1)</code>) instead of mounting on demand: a freshly mounted WebGL canvas needs a frame or two to compile its shader, and swapping components outright shows that as a black flash.',
    'Gradient: four colours <code>#1a0b3b · #5b2bd6 · #e0428f · #ff9a5a</code>, distortion 0.85, swirl 0.35, speed 0.6, grainOverlay 0.08. Rays: colorBack <code>#05030f</code>, colours <code>#6b4dff · #a58bff · #3fd2ff · #ffffff</code>, bloom 0.3, intensity 0.75, density 0.35, spotty 0.3, a deliberately small core (midSize 0.1, midIntensity 0.15).',
    'Legibility: the title sits on a radial scrim <code>radial-gradient(ellipse 46% 34% at 50% 50%, rgba(0,0,0,.34), transparent 72%)</code>. Without it the ray core burns straight through the white headline — the first version did exactly that.',
    `Licensing: Paper Shaders ${VERSION} is Apache-2.0 (© Paper Design); the bundle ships its LICENSE and NOTICE and the page carries "Powered by Paper Shaders" as the NOTICE asks.`,
  ],
  tokens: [
    { label: 'Package', value: `@paper-design/shaders-react ${VERSION}` },
    { label: 'Cross-fade', value: '600ms cubic-bezier(.4, 0, .2, 1)' },
    { label: 'Gradient', value: '#1a0b3b #5b2bd6 #e0428f #ff9a5a · distortion .85 · swirl .35 · speed .6' },
    { label: 'Rays', value: 'back #05030f · bloom .3 · intensity .75 · density .35 · midSize .1' },
    { label: 'Scrim', value: 'ellipse 46% 34% · rgba(0,0,0,.34) → transparent 72%' },
  ],
  prompt: `Build a portfolio hero (React) with a switchable animated background using @paper-design/shaders-react@${VERSION}. Stack three absolutely positioned layers (inset 0) inside a 100vh section: a flat #16161a div; <MeshGradient colors={["#1a0b3b","#5b2bd6","#e0428f","#ff9a5a"]} distortion={0.85} swirl={0.35} speed={0.6} grainOverlay={0.08} />; <GodRays colorBack="#05030f" colors={["#6b4dff","#a58bff","#3fd2ff","#ffffff"]} colorBloom="#6b4dff" bloom={0.3} intensity={0.75} density={0.35} spotty={0.3} midSize={0.1} midIntensity={0.15} speed={0.8} />. Keep all three mounted and cross-fade with opacity 600ms cubic-bezier(.4,0,.2,1) — never unmount, or the new WebGL canvas flashes black while compiling. Centre a white title (clamp(30px, 6.4vw, 54px), weight 700) and a subtitle at 78% opacity, letter-spacing .08em, over a scrim radial-gradient(ellipse 46% 34% at 50% 50%, rgba(0,0,0,.34), transparent 72%). Below, a pill segmented control Static / Gradient / Light rays with the active pill tinted #d9d9de / #f0a7c6 / #9ff0c2. Credit "Powered by Paper Shaders".`,
  caveats: [
    'Two live WebGL canvases stay mounted for the cross-fade. That is fine for one hero; for a page with many shader sections, mount each only while it is on screen — browsers keep roughly 16 WebGL contexts and silently drop the oldest.',
  ],
  source: { label: `Paper Shaders ${VERSION} · Apache-2.0`, url: 'https://shaders.paper.design' },
});
blurbs[BACKDROP.slug] = BACKDROP.blurb;

for (const id of ORDER) {
  const info = controls[id];
  const copy = COPY[id];
  const comp = pascal(id);
  const presets = R[lc(comp) + 'Presets'];
  const p = presets[0].params;
  const hasImage = info.controls.some((c) => c.kind === 'image');
  const shown = info.controls.filter((c) => c.kind !== 'image' && p[c.name] !== undefined);
  const nums = shown.filter((c) => c.kind === 'number');
  const ranges = nums.map((c) => `${c.name} ${c.min}–${c.max}${c.step ? ` step ${c.step}` : ''}`).join(', ');
  const enums = shown.filter((c) => c.kind === 'enum').map((c) => `${c.name} ∈ {${c.options.join(', ')}}`);
  const defaults = shown.map((c) => jsx(c, p[c.name])).join(' ');
  const colourBits = shown.filter((c) => c.kind === 'color' || c.kind === 'colors').map((c) => `${c.name} ${fmt(p[c.name])}`);
  const imageLine = hasImage
    ? LOGO.has(id)
      ? `<b>Image.</b> Takes a logo with a transparent background (PNG or SVG). The component pre-processes it once — <code>toProcessed${comp}()</code> turns the alpha into the map the shader reads — so swapping logos costs a short pause, not a per-frame cost.${id !== 'heatmap' ? ' With no image it falls back to a built-in shape (<code>shape</code>).' : ''} The bench offers four marks drawn for this library plus an upload button.`
      : `<b>Image.</b> The filter samples the <code>image</code> texture; the bench uses photos from this library's own plates and an upload button (the file stays in the browser as an object URL). Images from another origin need CORS headers or WebGL refuses them.`
    : null;

  effects.push({
    slug: `shader-${id}`, category: 'creative', group: copy.group, date: DATE, plays: 'self',
    title: { en: copy.t[0], zh: copy.t[1], 'zh-tw': copy.t[2] },
    gist: { en: copy.g[0], zh: copy.g[1], 'zh-tw': copy.g[2] },
    height: 480, accent: accentOf(p),
    codeFile: `_paper/code/${id}.tsx`,
    anatomy: [
      `<b>What you are looking at.</b> ${copy.look}`,
      `<b>Rendering.</b> One full-screen fragment shader (<code>&lt;${comp}&gt;</code> from <code>@paper-design/shaders-react</code> ${VERSION}, WebGL2) drawn into a canvas that fills its parent. ${info.controls.some((c) => c.name === 'speed') ? 'Time advances by <code>speed</code> per millisecond; <code>speed={0}</code> stops the loop and <code>frame</code> then fixes the still.' : 'It has no time uniform — the picture is static and only redraws when a parameter or the size changes.'} Sizing (<code>scale</code>, <code>rotation</code>, <code>offsetX/Y</code>, <code>fit</code>) is shared by every Paper shader.`,
      `<b>Bench.</b> ${presets.length} official presets (${presets.map((x) => x.name).join(', ')}), every slider Paper's own playground exposes with the same ranges, and a <b>Code</b> button that prints the current state as a ready-to-paste component. The shader is mounted only while the frame is on screen, so a page with dozens of them never runs out of WebGL contexts.`,
      ...(imageLine ? [imageLine] : []),
      `<b>Licence.</b> Paper Shaders is Apache-2.0 © Paper Design (shaders.paper.design); the bundle carries its LICENSE and NOTICE and the bench shows "Powered by Paper Shaders" as the NOTICE asks. The tuning bench around it is this library's.`,
    ],
    tokens: [
      { label: 'Component', value: `<${comp}> · @paper-design/shaders-react ${VERSION}` },
      // 只列前 8 个（fluted-glass 这种有二十多个，整串摊在卡片上没人读；全量在代码栏里）
      { label: 'Default preset', value: ((xs) => xs.slice(0, 8).join(' · ') + (xs.length > 8 ? ' · …' : ''))(shown.filter((c) => c.kind === 'number' || c.kind === 'enum' || c.kind === 'bool').filter((c) => !['scale', 'rotation', 'offsetX', 'offsetY'].includes(c.name) && !/^margin/.test(c.name)).map((c) => `${c.name} ${fmt(p[c.name])}`)) },
      ...(colourBits.length ? [{ label: 'Colours', value: colourBits.join(' · ') }] : []),
      { label: 'Presets', value: presets.map((x) => x.name).join(' · ') },
      { label: 'Framing', value: `scale ${fmt(p.scale ?? 1)} · rotation ${fmt(p.rotation ?? 0)} · fit ${p.fit ?? 'cover'}` },
    ],
    prompt: `Build a full-bleed animated background with Paper Shaders (React): npm i @paper-design/shaders-react@${VERSION}, then render <${comp} style={{ position: "absolute", inset: 0 }} ${defaults}${hasImage ? (LOGO.has(id) ? ' image="/logo.svg"' : ' image="/photo.jpg"') : ''} /> inside a relatively positioned 100vh section, with your content layered above it. ${copy.look} Add a tuning panel (268px, right side, #0f0f12, 1px rgba(255,255,255,.09) left border) with preset pills (${presets.map((x) => x.name).join(', ')} — apply ${lc(comp)}Presets[i].params), colour swatches using <input type="color">${enums.length ? `, segmented controls for ${enums.join('; ')}` : ''}, and range sliders for ${ranges}. A "Code" button prints the current props as JSX. Mount the shader only while it is in view (IntersectionObserver, rootMargin 200px) so many instances never exceed the browser's WebGL context limit. Credit "Powered by Paper Shaders" (Apache-2.0 NOTICE).`,
    caveats: [
      'Needs WebGL2 (every current browser). With hardware acceleration switched off the canvas stays blank, so give the section a background colour that matches the shader\'s dominant tone.',
      ...(hasImage && !LOGO.has(id) ? ['Image filters re-sample the photo every frame at full canvas resolution; on a 4K screen keep the default pixel cap (maxPixelCount) rather than raising it.'] : []),
    ],
    source: { label: `Paper Shaders ${VERSION} · Apache-2.0`, url: `https://shaders.paper.design/${id}` },
  });
  blurbs[`shader-${id}`] = copy.blurb;
}

const out = `// AUTO-GENERATED by scripts/paper-shaders/assemble.mjs — 别手改，改 scripts/paper-shaders/copy.mjs 再重新生成。
// 「创意设计 · Shader」：Paper Shaders（Apache-2.0, © Paper Design）原版组件 + 设计库自己的调参台，
// 打包：scripts/paper-shaders/build.mjs → public/effects/_paper/ + public/effects/shader-*.html。
import type { Effect } from "./effects";

export const paperEffects: Effect[] = ${JSON.stringify(effects, null, 2)};

export const paperBlurbs: Record<string, string> = ${JSON.stringify(blurbs, null, 2)};
`;
fs.writeFileSync(path.join(SITE, 'data/effects-paper.ts'), out);
console.log(`data/effects-paper.ts：${effects.length} 条`);
