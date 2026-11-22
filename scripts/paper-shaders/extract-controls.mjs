// 从 Paper Shaders 官方文档的调参台（leva useControls）里读出每个参数的 min/max/step/顺序，
// 再和 docs/src/shader-defs 的参数定义（类型、选项、说明）合并成 controls.json。
// 用法：node scripts/paper-shaders/extract-controls.mjs   （build.mjs 会先调它）
// 上游：scratchpad/paper-shaders（git clone --depth 1 https://github.com/paper-design/shaders.git，
//       再在 ms/ 里 npm i react react-dom @paper-design/shaders-react@0.0.82 esbuild）
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const HERE = import.meta.dirname;
const SITE = path.resolve(HERE, '../..');
const UP = path.join(SITE, 'scratchpad/paper-shaders');
const MS = path.join(UP, 'ms');
const NM = path.join(MS, 'node_modules');

// 1) shader-defs → JSON（defs 依赖 shaders-react 的 presets，所以要打包了跑一次）
fs.writeFileSync(path.join(MS, 'dump.ts'),
  `import { shaderDefs } from '../docs/src/shader-defs/shader-defs';\n` +
  `console.log(JSON.stringify(shaderDefs));\n`);
execFileSync(path.join(NM, '.bin/esbuild'), [
  'dump.ts', '--bundle', '--platform=node', '--format=esm', '--outfile=dump.mjs', '--log-level=error', '--jsx=automatic',
  `--alias:@paper-design/shaders-react=${NM}/@paper-design/shaders-react`,
  `--alias:@paper-design/shaders=${NM}/@paper-design/shaders`,
  `--alias:react=${NM}/react`, `--alias:react/jsx-runtime=${NM}/react/jsx-runtime.js`,
], { cwd: MS });
const defs = JSON.parse(execFileSync('node', ['dump.mjs'], { cwd: MS, maxBuffer: 1 << 26 }).toString());

// 2) 文档页的 leva 控件：取第一个 useControls 的 return { … } 体，逐个顶层 key 解析
function ledger(src) {
  const at = src.indexOf('useControls(');
  const ret = src.indexOf('return {', at);
  let i = ret + 'return '.length, depth = 0, body = '';
  for (; i < src.length; i++) {
    const c = src[i];
    if (c === '{') depth++;
    if (c === '}') depth--;
    body += c;
    if (depth === 0) break;
  }
  body = body.replace(/^\s*\/\/.*$/gm, ''); // 注释掉的控件（pulsing-border 的 margin）不算
  const out = [];
  const re = /(?:^|[,{\s])(\w+):\s*\{/g;
  let m;
  while ((m = re.exec(body))) {
    // 只要第一层（depth 1）的 key
    const before = body.slice(0, m.index + 1);
    const d = (before.match(/\{/g) || []).length - (before.match(/\}/g) || []).length;
    if (d !== 1) continue;
    let j = m.index + m[0].length, dd = 1, inner = '';
    for (; j < body.length && dd > 0; j++) {
      if (body[j] === '{') dd++;
      if (body[j] === '}') dd--;
      if (dd > 0) inner += body[j];
    }
    const num = (k) => {
      const mm = inner.match(new RegExp(`\\b${k}:\\s*(-?[0-9.]+)\\s*[,}\\n]`));
      return mm ? Number(mm[1]) : undefined;
    };
    out.push({ name: m[1], min: num('min'), max: num('max'), step: num('step'), order: num('order') ?? 999, hasOptions: /options:/.test(inner) });
    re.lastIndex = j;
  }
  return out;
}

const SKIP = new Set(['width', 'height', 'worldWidth', 'worldHeight', 'originX', 'originY', 'minPixelRatio', 'maxPixelCount', 'frame', 'fit', 'margin']);
const slugOf = (name) => name.toLowerCase().replace(/\s+/g, '-');
const result = {};
for (const def of defs) {
  const id = slugOf(def.name);
  const page = path.join(UP, 'docs/src/app/(shaders)', id, 'page.tsx');
  if (!fs.existsSync(page)) throw new Error(`没有文档页：${id}`);
  const leva = ledger(fs.readFileSync(page, 'utf8'));
  const levaBy = Object.fromEntries(leva.map((c) => [c.name, c]));
  const controls = [];
  for (const p of def.params) {
    if (SKIP.has(p.name)) continue;
    const L = levaBy[p.name];
    let kind;
    if (p.name === 'image') kind = 'image';
    else if (p.type === 'string[]' && p.isColor) kind = 'colors';
    else if (p.isColor) kind = 'color';
    else if (p.type === 'boolean') kind = 'bool';
    else if (p.type === 'enum' || (p.options && p.type !== 'number')) kind = 'enum';
    else if (p.type === 'number') kind = 'number';
    else continue;
    // 文档页上没露出来的数字参数（比如 lens-distortion 的个别项）照样给，用 defs 的范围
    if (kind === 'number' && L == null && (p.min == null || p.max == null)) continue;
    const c = { name: p.name, kind, description: p.description, order: L?.order ?? 999 };
    if (kind === 'number') {
      c.min = L?.min ?? p.min;
      c.max = L?.max ?? p.max;
      c.step = L?.step ?? p.step; // 只认文档页 / defs 写明的步长，不猜（猜过一次：/spots/i 把 spotSize 也当成整数）
    }
    if (kind === 'enum') c.options = (p.options || []).map((o) => (typeof o === 'string' ? o : o.name));
    controls.push(c);
  }
  // 速度在 defs 里没有范围，只在文档页上
  if (levaBy.speed && !controls.find((c) => c.name === 'speed')) {
    controls.push({ name: 'speed', kind: 'number', min: levaBy.speed.min ?? 0, max: levaBy.speed.max ?? 2, order: levaBy.speed.order, description: 'Animation speed; 0 stops the loop' });
  }
  for (const c of controls) if (c.name === 'speed' && levaBy.speed) { c.min = levaBy.speed.min ?? 0; c.max = levaBy.speed.max ?? 2; }
  controls.sort((a, b) => a.order - b.order);
  result[id] = { name: def.name, description: def.description, controls: controls.map(({ order, ...c }) => c) };
}
fs.writeFileSync(path.join(HERE, 'controls.json'), JSON.stringify(result, null, 1) + '\n');
console.log(`controls.json：${Object.keys(result).length} 个 shader`);
