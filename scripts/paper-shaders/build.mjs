// 用法：node scripts/paper-shaders/build.mjs
// 「创意设计 · Shader」那批（Paper Shaders，Apache-2.0）的唯一构建入口：
//   1) extract-controls.mjs → controls.json（官方调参台的范围/步长 + defs 的类型/选项）
//   2) esbuild：每个 shader 一个入口 + 共享 chunk（React + 调参台）→ public/effects/_paper/js/
//   3) paper.css / LICENSE / NOTICE / 自画的 logo → public/effects/_paper/
//   4) 每个 shader 一个挂载壳 public/effects/shader-<id>.html + 代码栏文件 _paper/code/<id>.tsx
//   5) 对比样板 shader-backdrop-switch.html
// 上游 clone + 依赖：scratchpad/paper-shaders（见 extract-controls.mjs 头注释）。
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const HERE = import.meta.dirname;
const SITE = path.resolve(HERE, '../..');
const UP = path.join(SITE, 'scratchpad/paper-shaders');
const MS = path.join(UP, 'ms');
const NM = path.join(MS, 'node_modules');
if (!fs.existsSync(NM)) throw new Error(`需要上游 clone + 依赖：${UP}`);
const { build } = createRequire(path.join(MS, 'package.json'))('esbuild');
const VERSION = JSON.parse(fs.readFileSync(path.join(NM, '@paper-design/shaders-react/package.json'), 'utf8')).version;

execFileSync('node', [path.join(HERE, 'extract-controls.mjs')], { stdio: 'inherit' });
const controls = JSON.parse(fs.readFileSync(path.join(HERE, 'controls.json'), 'utf8'));

const OUT = path.join(SITE, 'public/effects/_paper');
const pascal = (id) => id.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('');
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'code'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'logos'), { recursive: true });

const BANNER = `/*! Paper Shaders ${VERSION} (https://github.com/paper-design/shaders) — Apache-2.0, see /effects/_paper/LICENSE.txt and NOTICE.txt.\n * React ${JSON.parse(fs.readFileSync(path.join(NM, 'react/package.json'), 'utf8')).version} — MIT © Meta Platforms, Inc. and affiliates.\n * Bench (tuning panel) © Mind Studio. Built by scripts/paper-shaders/build.mjs. */`;
// 每个 shader 一个入口（只带自己那个组件 + 自己的控件表），公共的 React + 调参台拆成共享 chunk，
// 31 个 iframe 只下一份 React、各自只多下自己的着色器。
const ENT = path.join(MS, '.entries');
fs.rmSync(ENT, { recursive: true, force: true });
fs.mkdirSync(ENT, { recursive: true });
const BENCH = path.join(HERE, 'bench.tsx').replaceAll('\\', '/');
for (const [id, info] of Object.entries(controls)) {
  const c = pascal(id), lc = c[0].toLowerCase() + c.slice(1);
  const R = await import(path.join(NM, '@paper-design/shaders/dist/index.js'));
  const hasMeta = (lc + 'Meta') in R;
  fs.writeFileSync(path.join(ENT, `${id}.tsx`),
    // 走 dist 里的具体文件。🩸 react 版的 dist 仍从核心包 index 取着色器源码，splitting 下核心那 30 个着色器
    //    还是会落进共享 chunk（416KB / gzip 133KB，31 个样板共用、只下一次）—— 量过，接受。
    `import { ${c}, ${lc}Presets } from ${JSON.stringify(`${NM}/@paper-design/shaders-react/dist/shaders/${id}.js`)};\n` +
    (hasMeta ? `import { ${lc}Meta } from ${JSON.stringify(`${NM}/@paper-design/shaders/dist/shaders/${id}.js`)};\n` : '') +
    `import { mountBench } from ${JSON.stringify(BENCH)};\n` +
    `mountBench({ id: ${JSON.stringify(id)}, info: ${JSON.stringify(info)}, Comp: ${c} as any, presets: ${lc}Presets as any${hasMeta ? `, meta: ${lc}Meta` : ''} });\n`);
}
fs.writeFileSync(path.join(ENT, 'backdrop-switch.tsx'), `import { mountBackdrop } from ${JSON.stringify(BENCH)};\nmountBackdrop();\n`);
await build({
  entryPoints: [...Object.keys(controls), 'backdrop-switch'].map((id) => ({ in: path.join(ENT, `${id}.tsx`), out: id })),
  outdir: path.join(OUT, 'js'), chunkNames: 'chunks/[name]-[hash]',
  bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2020', jsx: 'automatic', legalComments: 'none',
  nodePaths: [NM],
  // 🩸 bench.tsx 在 scripts/ 下，裸 import 会往上找到站点自己的 node_modules —— React 进包两份，hooks 直接坏
  alias: { 'paper-react-dist': `${NM}/@paper-design/shaders-react/dist`, react: `${NM}/react`, 'react-dom': `${NM}/react-dom`, '@paper-design/shaders': `${NM}/@paper-design/shaders` },
  define: { 'process.env.NODE_ENV': '"production"' },
  banner: { js: BANNER },
  logLevel: 'warning',
  metafile: true,
}).then((r) => fs.writeFileSync(path.join(MS, 'meta.json'), JSON.stringify(r.metafile)));
fs.copyFileSync(path.join(HERE, 'paper.css'), path.join(OUT, 'paper.css'));
fs.copyFileSync(path.join(UP, 'LICENSE'), path.join(OUT, 'LICENSE.txt'));
fs.copyFileSync(path.join(UP, 'NOTICE'), path.join(OUT, 'NOTICE.txt'));

// 自画的标志（透明底、黑色填充；Paper 读 alpha 当遮罩）。不用 Paper 文档站的 logo 素材。
const LOGOS = {
  m: '<path d="M40 190V58l60 70 60-70v132h-30v-60l-30 34-30-34v60z"/>',
  star: '<path d="M100 18l22 58 62 4-48 40 16 60-52-34-52 34 16-60-48-40 62-4z"/>',
  bolt: '<path d="M116 14L46 116h46l-12 70 74-104h-48z"/>',
  ring: '<path fill-rule="evenodd" d="M100 20a80 80 0 1 1 0 160a80 80 0 1 1 0-160zm0 44a36 36 0 1 0 0 72a36 36 0 1 0 0-72z"/>',
};
for (const [k, d] of Object.entries(LOGOS)) {
  fs.writeFileSync(path.join(OUT, 'logos', `${k}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 200 200"><g fill="#000">${d}</g></svg>\n`);
}

const shell = (title, js) => `<!doctype html>
<!-- ${title} — Paper Shaders (https://shaders.paper.design), Apache-2.0: /effects/_paper/LICENSE.txt · NOTICE.txt. Tuning bench: Mind Studio. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<link rel="stylesheet" href="/effects/_paper/paper.css">
</head>
<body>
<div id="root"></div>
<script type="module">${js}</script>
</body>
</html>
`;

// 代码栏：官方组件的完整用法，默认预设的每个参数都写出来（读的人照抄就能跑）
const presetsOf = JSON.parse(execFileSync('node', ['-e', `
  const R = require(${JSON.stringify(path.join(NM, '@paper-design/shaders-react'))});
  const out = {};
  for (const id of ${JSON.stringify(Object.keys(controls))}) {
    const c = id.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('');
    out[id] = R[c[0].toLowerCase() + c.slice(1) + 'Presets'][0].params;
  }
  console.log(JSON.stringify(out));
`]).toString());
const IMAGE_HINT = { 'liquid-metal': null, 'gem-smoke': null, heatmap: '/logo.svg' };
for (const [id, info] of Object.entries(controls)) {
  const comp = pascal(id);
  const p = presetsOf[id];
  const lines = [];
  for (const c of info.controls) {
    if (c.kind === 'image') {
      const hint = id in IMAGE_HINT ? IMAGE_HINT[id] : '/photo.jpg';
      if (hint) lines.push(`      image="${hint}" // ${c.description}`);
      continue;
    }
    const v = p[c.name];
    if (v === undefined) continue;
    const val = c.kind === 'colors' ? `{[${v.map((x) => `'${x}'`).join(', ')}]}`
      : c.kind === 'number' || c.kind === 'bool' ? `{${v}}` : `"${v}"`;
    lines.push(`      ${c.name}=${val} // ${String(c.description ?? '').replace(/\s+/g, ' ')}${c.kind === 'number' && c.min != null ? ` (${c.min}–${c.max})` : ''}`);
  }
  fs.writeFileSync(path.join(OUT, 'code', `${id}.tsx`), `// ${info.name} — Paper Shaders ${VERSION}, Apache-2.0 (https://shaders.paper.design/${id})
// ${info.description}
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { ${comp} } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <${comp}
      style={{ position: 'absolute', inset: 0 }}
${lines.join('\n')}
      />
      {/* your content goes on top */}
    </section>
  );
}
`);
  fs.writeFileSync(path.join(SITE, 'public/effects', `shader-${id}.html`),
    shell(info.name, `import '/effects/_paper/js/${id}.js';`));
}
fs.writeFileSync(path.join(SITE, 'public/effects/shader-backdrop-switch.html'),
  shell('Same page, three backdrops', `import '/effects/_paper/js/backdrop-switch.js';`));
fs.writeFileSync(path.join(OUT, 'code', 'backdrop-switch.tsx'), fs.readFileSync(path.join(HERE, 'backdrop-switch.example.tsx'), 'utf8'));

const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + 'KB';
const chunks = fs.readdirSync(path.join(OUT, 'js/chunks')).map((f) => `${f} ${kb(path.join(OUT, 'js/chunks', f))}`);
console.log(`${Object.keys(controls).length} 个 shader-*.html + backdrop-switch；入口 mesh-gradient ${kb(path.join(OUT, 'js/mesh-gradient.js'))}；共享：${chunks.join(' · ')}`);
