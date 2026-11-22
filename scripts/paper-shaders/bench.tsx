/*
 * Paper Shaders bench — the shared runtime behind every "shader-*" sample in the design library.
 *
 * Rendering is the real thing: the official React components from @paper-design/shaders-react 0.0.82
 * (Apache-2.0, © Paper Design — see /effects/_paper/LICENSE.txt and NOTICE.txt). This file only adds the
 * tuning bench around them: presets, colours, every slider the official playground exposes (ranges read
 * from Paper's own docs by scripts/paper-shaders/extract-controls.mjs), an image picker for the filters,
 * and a "code" sheet that prints the current parameters as a ready-to-paste component.
 *
 * Built by scripts/paper-shaders/build.mjs → public/effects/_paper/js/. Don't edit the bundle.
 */
import { createElement as h, useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { MeshGradient } from 'paper-react-dist/shaders/mesh-gradient.js';
import { GodRays } from 'paper-react-dist/shaders/god-rays.js';

type Control = {
  name: string;
  kind: 'number' | 'color' | 'colors' | 'enum' | 'bool' | 'image';
  description?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
};
type ShaderInfo = { name: string; description: string; controls: Control[] };
type Preset = { name: string; params: Record<string, unknown> };

const pascal = (id: string) => id.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('');

// —— language: the iframe is sandboxed, so the page passes ?lang= ——
const LANG = new URLSearchParams(location.search).get('lang') || 'en';
const ZH = LANG === 'zh' || LANG === 'zh-tw';
const T = {
  presets: ZH ? (LANG === 'zh' ? '预设' : '預設') : 'Presets',
  image: ZH ? (LANG === 'zh' ? '图片' : '圖片') : 'Image',
  upload: ZH ? (LANG === 'zh' ? '上传' : '上傳') : 'Upload',
  code: ZH ? '代码' : 'Code',
  copy: ZH ? (LANG === 'zh' ? '复制' : '複製') : 'Copy',
  copied: ZH ? (LANG === 'zh' ? '已复制' : '已複製') : 'Copied',
  select: ZH ? (LANG === 'zh' ? '已全选，按 ⌘C 复制' : '已全選，按 ⌘C 複製') : 'Selected — press ⌘C',
  close: ZH ? (LANG === 'zh' ? '关闭' : '關閉') : 'Close',
  tune: ZH ? (LANG === 'zh' ? '调参' : '調參') : 'Tune',
  reset: ZH ? (LANG === 'zh' ? '重置' : '重置') : 'Reset',
  colors: ZH ? (LANG === 'zh' ? '颜色' : '顏色') : 'Colors',
  motion: ZH ? (LANG === 'zh' ? '位置与速度' : '位置與速度') : 'Motion & framing',
};

// —— images for the filter shaders: our own photos (/effects/_plates) and our own marks (/effects/_paper/logos) ——
const PHOTOS = ['a', 'c', 'e', 'g', 'i'].map((k) => `/effects/_plates/${k}.jpg`);
const LOGOS = ['m', 'star', 'bolt', 'ring'].map((k) => `/effects/_paper/logos/${k}.svg`);
const LOGO_SHADERS = new Set(['liquid-metal', 'gem-smoke', 'heatmap']);
// these two have built-in shapes; the image is optional (shape "none" + image = the logo)
const SHAPE_OR_IMAGE = new Set(['liquid-metal', 'gem-smoke']);
const abs = (p: string) => new URL(p, location.href).href;

const FRAMING = new Set(['speed', 'scale', 'rotation', 'offsetX', 'offsetY']);
const round = (v: number, step?: number) => {
  if (step && step >= 1) return Math.round(v);
  const d = step ? Math.max(0, Math.ceil(-Math.log10(step))) : 3;
  return Number(v.toFixed(Math.min(d, 3)));
};

function codeFor(id: string, params: Record<string, unknown>, controls: Control[], image: string | null) {
  const comp = pascal(id);
  const lines: string[] = [];
  for (const c of controls) {
    if (c.kind === 'image') {
      if (image) lines.push(`  image="${image.startsWith('blob:') ? '/your-image.png' : new URL(image).pathname}"`);
      continue;
    }
    const v = params[c.name];
    if (v === undefined) continue;
    if (c.kind === 'number') lines.push(`  ${c.name}={${round(v as number, c.step)}}`);
    else if (c.kind === 'bool') lines.push(`  ${c.name}={${v ? 'true' : 'false'}}`);
    else if (c.kind === 'colors') lines.push(`  ${c.name}={[${(v as string[]).map((x) => `"${x}"`).join(', ')}]}`);
    else lines.push(`  ${c.name}="${v}"`);
  }
  return [
    `// npm i @paper-design/shaders-react`,
    `import { ${comp} } from '@paper-design/shaders-react';`,
    ``,
    `<${comp}`,
    `  style={{ position: 'absolute', inset: 0 }}`,
    ...lines,
    `/>`,
  ].join('\n');
}

/* ───────────── controls ───────────── */

function Slider({ c, value, onChange }: { c: Control; value: number; onChange: (v: number) => void }) {
  const min = c.min ?? 0, max = c.max ?? 1;
  const pct = ((value - min) / (max - min)) * 100;
  return h('label', { className: 'row num', title: c.description },
    h('span', { className: 'k' }, c.name),
    h('span', { className: 'v' }, String(round(value, c.step))),
    h('input', {
      type: 'range', min, max, step: c.step ?? (max - min) / 1000, value,
      style: { '--p': `${Math.max(0, Math.min(100, pct))}%` } as React.CSSProperties,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => onChange(Number(e.target.value)),
    }),
  );
}

function Swatch({ color, onChange, label }: { color: string; onChange: (v: string) => void; label?: string }) {
  // <input type=color> only takes #rrggbb; Paper's presets also use #rrggbbaa / rgba — keep alpha out of the picker
  const hex6 = /^#[0-9a-f]{6}/i.test(color) ? color.slice(0, 7) : '#000000';
  return h('span', { className: 'sw', style: { background: color }, title: label ?? color },
    h('input', { type: 'color', value: hex6, onChange: (e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value + (color.length === 9 ? color.slice(7) : '')) }));
}

function Field({ c, params, set, max }: { c: Control; params: Record<string, unknown>; set: (k: string, v: unknown) => void; max: number }) {
  const v = params[c.name];
  if (c.kind === 'number') return h(Slider, { c, value: (v as number) ?? c.min ?? 0, onChange: (x) => set(c.name, x) });
  if (c.kind === 'color')
    return h('div', { className: 'row col', title: c.description },
      h('span', { className: 'k' }, c.name), h(Swatch, { color: (v as string) ?? '#000000', onChange: (x) => set(c.name, x) }));
  if (c.kind === 'colors') {
    const list = (v as string[]) ?? [];
    return h('div', { className: 'row cols', title: c.description },
      h('span', { className: 'k' }, c.name),
      h('div', { className: 'sws' },
        ...list.map((col, i) => h(Swatch, { key: i, color: col, onChange: (x) => set(c.name, list.map((y, j) => (j === i ? x : y))) })),
        list.length > 1 ? h('button', { className: 'mini', onClick: () => set(c.name, list.slice(0, -1)), 'aria-label': 'remove colour' }, '−') : null,
        list.length < max ? h('button', { className: 'mini', onClick: () => set(c.name, [...list, list[list.length - 1] ?? '#ffffff']), 'aria-label': 'add colour' }, '+') : null,
      ));
  }
  if (c.kind === 'bool')
    return h('label', { className: 'row col', title: c.description },
      h('span', { className: 'k' }, c.name),
      h('button', { className: 'tog' + (v ? ' on' : ''), onClick: () => set(c.name, !v), role: 'switch', 'aria-checked': !!v }, h('i')));
  if (c.kind === 'enum') {
    const opts = c.options ?? [];
    const short = opts.length <= 4 && opts.join('').length <= 26;
    return h('div', { className: 'row ' + (short ? 'seg-row' : 'col'), title: c.description },
      h('span', { className: 'k' }, c.name),
      short
        ? h('div', { className: 'seg' }, ...opts.map((o) => h('button', { key: o, className: o === v ? 'on' : '', onClick: () => set(c.name, o) }, o)))
        : h('select', { value: v as string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => set(c.name, e.target.value) }, ...opts.map((o) => h('option', { key: o, value: o }, o))));
  }
  return null;
}

/* ───────────── bench ───────────── */

type BenchProps = { id: string; info: ShaderInfo; Comp: ComponentType<Record<string, unknown>>; presets: Preset[]; meta?: { maxColorCount?: number } };

function Bench({ id, info, Comp, presets, meta }: BenchProps) {
  const maxColors = meta?.maxColorCount ?? 10;
  const hasImage = info.controls.some((c) => c.kind === 'image');
  const logos = LOGO_SHADERS.has(id);
  const choices = hasImage ? (logos ? LOGOS : PHOTOS) : [];

  const [preset, setPreset] = useState(presets[0].name);
  const [params, setParams] = useState<Record<string, unknown>>(() => ({ ...presets[0].params }));
  const [image, setImage] = useState<string | null>(() => (hasImage && !SHAPE_OR_IMAGE.has(id) ? abs(choices[0]) : null));
  const [open, setOpen] = useState(() => innerWidth >= 640);
  const [sheet, setSheet] = useState(false);
  const [visible, setVisible] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  // 🩸 A category page holds dozens of these iframes; browsers keep ~16 live WebGL contexts and silently kill
  //    the oldest. Mount the shader only while it is on screen (with a margin) and drop it when it leaves.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '200px' });
    if (stage.current) io.observe(stage.current);
    return () => io.disconnect();
  }, []);

  const set = (k: string, v: unknown) => { setParams((p) => ({ ...p, [k]: v })); setPreset(''); };
  const applyPreset = (p: Preset) => {
    setParams({ ...p.params });
    setPreset(p.name);
    // presets of the shape-or-image shaders pick a shape; an image would hide it
    if (SHAPE_OR_IMAGE.has(id) && p.params.shape && p.params.shape !== 'none') setImage(null);
  };
  const pickImage = (src: string | null) => {
    setImage(src);
    if (SHAPE_OR_IMAGE.has(id)) set('shape', src ? 'none' : (presets[0].params.shape as string) ?? 'circle');
  };

  const code = useMemo(() => codeFor(id, params, info.controls, image), [id, params, info.controls, image]);
  const main = info.controls.filter((c) => !FRAMING.has(c.name) && c.kind !== 'image');
  const framing = info.controls.filter((c) => FRAMING.has(c.name));

  // 🩸 Photo filters get an <img> we loaded ourselves with crossOrigin="anonymous". Given a URL string, Paper decides
  //    whether to ask for CORS by comparing it with location.origin — but in the library's sandboxed iframe the
  //    document's real origin is "null", so a same-host photo comes back without CORS and WebGL refuses it
  //    ("The image element contains cross-origin data"). The logo shaders pre-process their image with
  //    crossOrigin always set, so they keep taking the URL.
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  useEffect(() => {
    if (!hasImage || logos || !image) { setImgEl(null); return; }
    let live = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => live && setImgEl(img);
    img.src = image;
    return () => { live = false; };
  }, [hasImage, logos, image]);

  const shaderProps: Record<string, unknown> = { ...params, style: { position: 'absolute', inset: 0 } };
  if (hasImage) shaderProps.image = logos ? image ?? '' : imgEl ?? '';

  return h('div', { className: 'app' + (open ? ' open' : '') },
    h('div', { className: 'stage', ref: stage },
      visible && Comp ? h(Comp, shaderProps) : null),
    h('button', { className: 'fab', onClick: () => setOpen((o) => !o), 'aria-expanded': open }, open ? '×' : T.tune),
    h('aside', { className: 'panel', 'aria-label': info.name },
      h('header', null,
        h('b', null, info.name),
        h('small', null, 'Powered by Paper Shaders')),
      h('div', { className: 'scroll' },
        h('div', { className: 'grp' },
          h('div', { className: 'gt' }, T.presets),
          h('div', { className: 'pills' }, ...presets.map((p) => h('button', { key: p.name, className: p.name === preset ? 'on' : '', onClick: () => applyPreset(p) }, p.name)))),
        hasImage ? h('div', { className: 'grp' },
          h('div', { className: 'gt' }, T.image),
          h('div', { className: 'thumbs' + (logos ? ' logos' : '') },
            SHAPE_OR_IMAGE.has(id) ? h('button', { className: 'th none' + (image ? '' : ' on'), onClick: () => pickImage(null), title: 'shape' }, '◇') : null,
            ...choices.map((src) => h('button', { key: src, className: 'th' + (image === abs(src) ? ' on' : ''), onClick: () => pickImage(abs(src)) }, h('img', { src, alt: '', crossOrigin: 'anonymous' }))),
            h('label', { className: 'th up', title: T.upload }, '+',
              h('input', { type: 'file', accept: 'image/*', onChange: (e: React.ChangeEvent<HTMLInputElement>) => { const f = e.target.files?.[0]; if (f) pickImage(URL.createObjectURL(f)); } })))) : null,
        h('div', { className: 'grp' }, ...main.map((c) => h(Field, { key: c.name, c, params, set, max: maxColors }))),
        framing.length ? h('div', { className: 'grp' }, h('div', { className: 'gt' }, T.motion), ...framing.map((c) => h(Field, { key: c.name, c, params, set, max: maxColors }))) : null),
      h('footer', null,
        h('button', { onClick: () => applyPreset(presets[0]) }, T.reset),
        h('button', { className: 'pri', onClick: () => setSheet(true) }, '</> ' + T.code))),
    sheet ? h(CodeSheet, { code, onClose: () => setSheet(false) }) : null,
  );
}

function CodeSheet({ code, onClose }: { code: string; onClose: () => void }) {
  const ta = useRef<HTMLTextAreaElement>(null);
  const [msg, setMsg] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setMsg(T.copied); }
    catch {
      // sandboxed iframe without clipboard permission: select it so ⌘C works
      ta.current?.focus(); ta.current?.select(); setMsg(T.select);
    }
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [onClose]);
  return h('div', { className: 'sheet', onClick: (e: React.MouseEvent) => e.target === e.currentTarget && onClose() },
    h('div', { className: 'card' },
      h('textarea', { ref: ta, readOnly: true, value: code, spellCheck: false, rows: Math.min(22, code.split('\n').length) }),
      h('div', { className: 'bar' },
        h('span', null, msg),
        h('button', { onClick: onClose }, T.close),
        h('button', { className: 'pri', onClick: copy }, T.copy))));
}

/* ───────────── backdrop switch (the "same page, three backgrounds" sample) ───────────── */

const BACKDROPS = [
  { key: 'static', zh: '静态', tw: '靜態', en: 'Static' },
  { key: 'gradient', zh: '渐变', tw: '漸變', en: 'Gradient' },
  { key: 'rays', zh: '光束', tw: '光束', en: 'Light rays' },
] as const;

function Backdrop() {
  const [mode, setMode] = useState<(typeof BACKDROPS)[number]['key']>('gradient');
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '200px' });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const title = LANG === 'zh' ? '个人主页' : LANG === 'zh-tw' ? '個人主頁' : 'Portfolio';
  const sub = LANG === 'zh' ? '设计与探索记录' : LANG === 'zh-tw' ? '設計與探索紀錄' : 'Notes on design and exploration';
  const fill = { position: 'absolute', inset: 0 };
  const layer = (k: string, el: unknown) => h('div', { key: k, className: 'bd-layer' + (mode === k ? ' on' : '') }, el);
  return h('div', { className: 'bd', ref },
    h('div', { className: 'win' },
      h('div', { className: 'chrome' }, h('i'), h('i'), h('i'), h('span', null, 'portfolio')),
      h('div', { className: 'view' },
        layer('static', h('div', { className: 'flat' })),
        visible ? layer('gradient', h(MeshGradient, { style: fill, colors: ['#1a0b3b', '#5b2bd6', '#e0428f', '#ff9a5a'], distortion: 0.85, swirl: 0.35, speed: 0.6, grainOverlay: 0.08 })) : null,
        visible ? layer('rays', h(GodRays, { style: fill, colorBack: '#05030f', colors: ['#6b4dff', '#a58bff', '#3fd2ff', '#ffffff'], colorBloom: '#6b4dff', bloom: 0.3, intensity: 0.75, density: 0.35, spotty: 0.3, midSize: 0.1, midIntensity: 0.15, speed: 0.8, offsetY: 0 })) : null,
        h('div', { className: 'copy' }, h('h1', null, title), h('p', null, sub)))),
    h('div', { className: 'seg big' },
      ...BACKDROPS.map((b) => h('button', { key: b.key, className: mode === b.key ? 'on ' + b.key : '', onClick: () => setMode(b.key) },
        LANG === 'zh' ? b.zh : LANG === 'zh-tw' ? b.tw : b.en))),
    h('small', { className: 'credit' }, 'Powered by Paper Shaders'));
}

export function mountBench(props: BenchProps) {
  createRoot(document.getElementById('root')!).render(h(Bench, props));
}
export function mountBackdrop() {
  createRoot(document.getElementById('root')!).render(h(Backdrop));
}
