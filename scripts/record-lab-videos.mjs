// 给设计库每条效果录一段 8 秒的「橱窗」视频 + 一张海报。
//
//   node scripts/record-lab-videos.mjs            # 全部
//   node scripts/record-lab-videos.mjs magnetic-button shimmer-headline   # 只录这几条
//
// 产物：public/lab-video/<slug>.mp4（H.264, 960 宽, 24fps, 无声）+ <slug>.jpg（第 2 秒那一帧）。
//
// 为什么要视频：/lab 2026-09-20 起改成「橱窗」—— 公开页只给看不给碰，
// 真正的 demo / 参数 / 提示词 / 源码在密码门后面。视频是「看得到、拿不走」的那层。
//
// 驱动方式按 data/effects.ts 里的 `plays` 分四种：self 什么都不做；hover 指针
// 在画面里扫一圈；scroll 慢慢滚下去再滚回来；click 点中心再点右下。都是通用脚本，
// 不是逐条手写 —— 录完在 contact sheet 里过一遍，不对劲的单独重录。
//
// 🩸 样板由本地静态服务器提供（public/ 目录），不是走 next dev：
//    走 next dev 会撞上密码门（/effects/*.html 没 cookie 是 401）。
// 🩸 录像用 Playwright 自带的 recordVideo（webm），再用 ffmpeg-static 转 mp4；
//    本机没有 ffmpeg，别去 brew。

import { chromium } from "playwright";
import ffmpeg from "ffmpeg-static";
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const PUBLIC = join(ROOT, "public");
const OUT = join(PUBLIC, "lab-video");
const TMP = join(ROOT, ".lab-video-tmp");
const PORT = +(process.env.LAB_REC_PORT || 8765);   // 被别的会话占着时：LAB_REC_PORT=8766 node …
const WIDTH = 960;
const SECONDS = 8;
/** 个别样板的 plays 标的是「怎么看」不是「怎么驱动」：bin-eats-label 标 hover，真要点一下才吃标签。 */
const DRIVE_OVERRIDE = { "bin-eats-label": "click", "command-bar": "type", "dashboard-ambient-ai": "ask", "dashboard-terminal": "ask", "dashboard-keyboard": "keys", "snap-to-guide": "self", "stretch-header": "self" };
/**
 * 组件库（EasyUI）里通用驱动点不中的那几条：逐条写动作脚本。
 * 步骤：["click", 文字或 "css:选择器"] · ["hover", …] · ["type", "css:选择器", 文本] · ["press", 键] · ["files"] · ["wait", ms]
 * 2026-10-23 按「480 宽 2fps 帧差 ≤200 像素」挑出来的 14 条。
 */
const KIT_DRIVE = {
  "morphing-mega-menu": [["wait", 700], ["hover", "Products"], ["wait", 1500], ["hover", "Developers"], ["wait", 1500], ["hover", "Company"], ["wait", 1500], ["hover", "Products"], ["wait", 1500]],
  "draw-checkbox": [["wait", 600], ["click", "Product updates"], ["wait", 700], ["click", "Newsletter"], ["wait", 700], ["click", "Beta features"], ["wait", 1200], ["click", "Newsletter"], ["wait", 700], ["click", "Product updates"], ["wait", 1500]],
  "morphing-button": [["wait", 600], ["click", "Save Changes"], ["wait", 1200], ["click", "Failed"], ["wait", 1200], ["click", "Saved ✓"], ["wait", 1200], ["click", "Save Changes"], ["wait", 1500]],
  "otp-input": [["wait", 600], ["click", "css:input[aria-label='Digit 1 of 6']"], ["type", null, "482913"], ["wait", 3500]],
  "sign-up": [["wait", 500], ["type", "css:input[placeholder='Jane Doe']", "Ada Rossi"], ["type", "css:input[placeholder='name@company.com']", "ada@studio.dev"], ["type", "css:input[placeholder='At least 8 characters']", "correct-horse-7"], ["type", "css:input[placeholder='Re-enter your password']", "correct-horse-7"], ["wait", 1500]],
  "car-smoke-page-transition": [["wait", 500], ["click", "css:button:has-text('Launch Transition')"], ["wait", 5200]],
  "stepper": [["wait", 500], ["click", "Next Step"], ["wait", 1000], ["click", "Next Step"], ["wait", 1000], ["click", "Next Step"], ["wait", 1000], ["click", "Back"], ["wait", 900], ["click", "Vertical"], ["wait", 900], ["click", "Next Step"], ["wait", 1200]],
  "chat": [["wait", 500], ["type", "css:textarea", "How do springs feel natural?"], ["press", "Enter"], ["wait", 4000]],
  "morphing-icon": [["wait", 500], ["click", "css:[aria-label='Toggle Bookmark']"], ["wait", 800], ["click", "css:[aria-label='Toggle Audio']"], ["wait", 800], ["click", "css:[aria-label='Toggle Theme']"], ["wait", 800], ["click", "css:[aria-label='Toggle Playback']"], ["wait", 800], ["click", "css:[aria-label='Toggle Lock']"], ["wait", 800], ["click", "Save to Collection"], ["wait", 1500]],
  "press-button": [["wait", 500], ["click", "Save changes"], ["wait", 900], ["click", "Cancel"], ["wait", 900], ["click", "Save changes"], ["wait", 900], ["click", "Cancel"], ["wait", 900], ["click", "Save changes"], ["wait", 1500]],
  "payment-status": [["wait", 3000], ["click", "View Receipt"], ["wait", 1500], ["click", "Download"], ["wait", 2000]],
  "stretch-switch": [["wait", 500], ["click", "css:[role=switch] >> nth=0"], ["wait", 900], ["click", "css:[role=switch] >> nth=1"], ["wait", 900], ["click", "css:[role=switch] >> nth=0"], ["wait", 900], ["click", "css:[role=switch] >> nth=1"], ["wait", 1500]],
  "login": [["wait", 500], ["type", "css:input[placeholder='name@company.com']", "ada@studio.dev"], ["type", "css:input[type=password]", "correct-horse-7"], ["click", "Sign In"], ["wait", 3000]],
  "animated-file-upload": [["wait", 900], ["files"], ["wait", 6000]],
};

/** 按 KIT_DRIVE 的步骤演一遍；鼠标用 glide 走过去，录出来像真人在点。 */
async function runSteps(page, steps, W, H) {
  let at = [W / 2, H / 2];
  const loc = (q) => q.startsWith("css:") ? page.locator(q.slice(4)).first() : page.getByText(q, { exact: true }).first();
  const goto = async (q) => {
    const l = loc(q);
    const b = await l.boundingBox().catch(() => null);
    if (!b) return null;
    const to = [b.x + b.width / 2, b.y + b.height / 2];
    await glide(page, at, to, 450); at = to;
    return l;
  };
  for (const [op, a, b] of steps) {
    if (op === "wait") await sleep(a);
    else if (op === "hover") await goto(a);
    else if (op === "click") { if (await goto(a)) { await page.mouse.click(at[0], at[1]); } }
    else if (op === "type") { if (a && await goto(a)) await page.mouse.click(at[0], at[1]); await page.keyboard.type(b, { delay: 70 }); await sleep(250); }
    else if (op === "press") await page.keyboard.press(a);
    else if (op === "files") await page.setInputFiles("input[type=file]", [
      { name: "brand-guidelines.pdf", mimeType: "application/pdf", buffer: Buffer.alloc(240000, 1) },
      { name: "hero-photo.jpg", mimeType: "image/jpeg", buffer: Buffer.alloc(820000, 2) },
    ]);
  }
}

/** 「ask」类：往提示词栏里打两句话、各回车一次（天空 AI 那条是意大利语后台，打英文会穿帮）。 */
const ASK_TEXT = { "dashboard-ambient-ai": ["Come va oggi?", "Metti in pausa gli ordini 20 minuti"], "dashboard-terminal": ["ordini attesa", "conferma tutti"] };
/** 「keys」类：按键序列（字符串 = 按键，数字 = 等待 ms）。键盘优先那条：J/K 走行、Enter 开详情、C 推进。 */
const KEY_SEQ = { "dashboard-keyboard": ["j", "j", 500, "Enter", 1500, "j", 400, "j", 400, "Enter", 1200, "Escape", 500, "c", 900] };
/** 一直在自己转的那几条：正放接倒放拼成 16 秒，循环点就没有跳一下的接缝。
 *  有指针/交互的不能这么干 —— 倒放的鼠标动作看着像坏了。 */
/** 一段完整流程的样板：自己演、不能在 3.5 秒处重载（重载就永远只录到开头），录多长单独给。
 *  slate-card-order 带 `?clip`：同一套流程、停顿压短，17 秒从首页走到盖章。 */
const LONG_SELF = { "slate-card-order": { secs: 17, query: "?clip" }, "receipt-print-stamp": { secs: 8 }, "flip-card-carousel": { secs: 8 },
  "dash-bento-drag": { secs: 9, vh: 700 }, "dash-expand-in-place": { secs: 9, vh: 700 }, "dash-global-filter": { secs: 9, vh: 700 }, "dash-linked-hover": { secs: 9, vh: 700 }, "dash-sticky-metrics": { secs: 9, vh: 700 }, "dash-master-detail": { secs: 9, vh: 700 },
  /* morphicons 复刻：studio 自己轮播；showcase 原站不会自己动，?demo 跑一段脚本化的点选（只给录像用）；
     遮罩 / 行情 / 地图都自己演。五条都是响应式布局，按详情页画框原尺寸录（vw 710 × 画框高）：公开详情页 cover 进 710 宽的框正好完整；
     分类页卡片另有 previewHeight 从顶部裁。 */
  "morph-studio": { secs: 10, vw: 710, trim: 1.2 }, "morph-showcase": { secs: 9, query: "?demo", vw: 710 }, "morph-mask": { secs: 9, vw: 710 }, "morph-trend-chart": { secs: 8, vw: 710 }, "morph-map-pins": { secs: 9, vw: 710 },
  /* 动态图标：三条都带 ?demo 的脚本化演示（只给录像用），按详情画框原尺寸录。 */
  "anim-icon-library": { secs: 9, vw: 710, query: "?demo", trim: 1.0 }, "anim-icon-triggers": { secs: 9, vw: 710, query: "?demo" }, "anim-icon-in-context": { secs: 9, vw: 710, query: "?demo" },
  "pagination-styles": { secs: 10, vw: 710, query: "?demo" },
  "neumorphic-io-switch": { secs: 10, vw: 710, query: "?demo" },
  "m-alpha-relax": { secs: 16, vw: 710, query: "?demo" },
  "pizza-builder": { secs: 18, vw: 710, query: "?demo" },
  "typewriter-notes": { secs: 19, vw: 710, query: "?demo" },
  "potion-dispenser": { secs: 8, vw: 710, query: "?demo" },
  /* Soft Matter 新拟态六件：都带 ?demo（照原片节奏按下-松开），按详情画框原尺寸录。 */
  "neu-light-switch": { secs: 8, vw: 710, query: "?demo" }, "neu-thermostat-dial": { secs: 8, vw: 710, query: "?demo" }, "neu-audio-player": { secs: 8, vw: 710, query: "?demo" },
  "neu-upload-well": { secs: 8, vw: 710, query: "?demo" }, "neu-booking-slots": { secs: 8, vw: 710, query: "?demo" }, "neu-quantity-stepper": { secs: 7, vw: 710, query: "?demo" },
  "done-burst-button": { secs: 9, vw: 710, query: "?demo" },
  "check-linked-ring": { secs: 10, vw: 710, query: "?demo" },
  "stacked-lists-fan": { secs: 9, vw: 710, query: "?demo" },
  "snap-cards-timeline": { secs: 10, vw: 710, query: "?demo" },
  "inertia-wheel-picker": { secs: 11, vw: 710, query: "?demo" },
  "circle-reveal-tabs": { secs: 11, vw: 710, query: "?demo" },
  "crystal-bloom-hero": { secs: 13, vw: 710, query: "?demo", trim: 1.5 },
  "focus-timer-island": { secs: 9, vw: 710, query: "?demo" },
  "step-sheet": { secs: 9, vw: 710, query: "?demo" },
  "dark-mode-reveal": { secs: 9, vw: 710, query: "?demo" },
  "tab-bar-expand": { secs: 9, vw: 710, query: "?demo" },
  "scroll-fab-collapse": { secs: 9, vw: 710, query: "?demo" },
  "copy-button-flip": { secs: 9, vw: 710, query: "?demo" },
  "form-error-shake": { secs: 9, vw: 710, query: "?demo" },
  "select-centered": { secs: 9, vw: 710, query: "?demo" },
  /* @叨叨AI 第 28 集（11-08）：五条都带 ?demo，照原片的点击顺序驱动。 */
  "paper-plane-send": { secs: 9, vw: 710, query: "?demo" }, "long-press-quick-menu": { secs: 9, vw: 710, query: "?demo" }, "multi-select-action-bar": { secs: 9, vw: 710, query: "?demo" },
  "filter-chips-results": { secs: 9, vw: 710, query: "?demo" }, "step-progress-bar": { secs: 9, vw: 710, query: "?demo" },
  /* 十种底部导航（12-27）：都带 ?demo，每 1.25 秒换一个标签。 */
  "nav-stretch-label": { secs: 8, vw: 710, query: "?demo" }, "nav-floating-island": { secs: 8, vw: 710, query: "?demo" }, "nav-plucked-line": { secs: 8, vw: 710, query: "?demo" }, "nav-frosted-lens": { secs: 8, vw: 710, query: "?demo" }, "nav-flip-tiles": { secs: 8, vw: 710, query: "?demo" }, "nav-orbit-center": { secs: 8, vw: 710, query: "?demo" }, "nav-drawer-tabs": { secs: 8, vw: 710, query: "?demo" }, "nav-spotlight": { secs: 8, vw: 710, query: "?demo" }, "nav-split-islands": { secs: 8, vw: 710, query: "?demo" }, "nav-ink-blob": { secs: 8, vw: 710, query: "?demo" },
  /* 程序化眼睛：自己循环，录满一轮。 */
  "eye-cyber": { secs: 9, vw: 710 },
  "eye-eclipse": { secs: 8.5, vw: 710 },
  "eye-clock": { secs: 8, vw: 710 },
  "eye-dragon": { secs: 7, vw: 710 },
  "eye-pulse": { secs: 8, vw: 710 },
  "eye-love": { secs: 9.5, vw: 710 },
  "eye-ice": { secs: 8.5, vw: 710 },
  "procedural-eyes": { secs: 10, vw: 710 },
  "frosted-folders": { secs: 15, vw: 960 },
  "soft-glass-wall": { secs: 14, vw: 1290, vh: 963 },
  "glass-control-center": { secs: 13, vw: 710 },
  "glass-tag-input": { secs: 9, vw: 710 },
  "glass-countdown": { secs: 9, vw: 710 },
  "glass-pausable-upload": { secs: 9, vw: 710 },
  "glass-like-button": { secs: 9, vw: 710 },
  "liquid-glass-player": { secs: 36, vw: 710, trim: 0.5 },
  "frosted-glass-sheet": { secs: 9, vw: 710, query: "?demo" },
  "ring-count-sheet": { secs: 9, vw: 710, query: "?demo" },
  "tick-ruler-sheet": { secs: 9, vw: 710, query: "?demo" },
  "photo-drawer-sheet": { secs: 9, vw: 710, query: "?demo" },
  "flip-to-reveal": { secs: 9, vw: 710, query: "?demo" },
  "pull-down-reveal": { secs: 9, vw: 710, query: "?demo" },
  // 2026-10-27 六张动态图表卡：录正好一轮循环（secs = 样板里的 CYCLE），橱窗视频首尾无缝
  "orbital-balance-ring": { secs: 6.8, vw: 710 },
  "current-study-curve": { secs: 6.95, vw: 710 },
  "elastic-rank-bars": { secs: 7.35, vw: 710 },
  "target-chase-gauge": { secs: 7.53, vw: 710 },
  "activity-field-matrix": { secs: 7.68, vw: 710 },
  "traffic-mix-bars": { secs: 8.25, vw: 710 },
  "dunhuang-walk-in": { secs: 14, vw: 710, query: "?demo", trim: 1.2 },
  // 2026-11-07 空间玻璃两条自己循环切页（Savings→Reports→Overview / 三个标签），中途重载会截断循环
  // 舞台 1280×760 / 1040×640 / 1000×600 定比例缩放：按 960×640（3:2）录，cover 进 710×470 不裁边
  "dashboard-spatial-glass": { secs: 8.6, query: "?demo", vh: 640 },
  "dash-glass-skeleton-switch": { secs: 8.6, query: "?demo", vh: 640 },
  "dash-count-draw-in": { vh: 640 } };
/** trim：开头剪掉几秒（默认 0.6）。morph-studio 首帧要先生成 250 个图标，0.6 秒时画面还是缩小的灰底。
 *  vh：录像高度另给（默认 = 样板的 height）。六个 Dashboard 是 1280×820 的整页缩放进画框：
 *  按画框 470 高录 = 960×470 的视频里 Dashboard 只有 715 宽，cover 进 710×470 的详情画框要裁掉左右圆角；
 *  按 700 高录，Dashboard 占满 948 宽，cover 进去四周还留 5px。 */
const recHeight = (e) => LONG_SELF[e.slug]?.vh ?? e.height;
/** vw：录像宽度另给（默认 960）。 */
const recWidth = (e) => LONG_SELF[e.slug]?.vw ?? WIDTH;
const secsOf = (slug) => LONG_SELF[slug]?.secs ?? SECONDS;
const PALINDROME = new Set(["cyclone-369", "aurora-drift", "holo-card", "shimmer-headline"]);

// data/effects.ts 是 TS，这里不想拖一个编译器进来 —— 正则把三个字段抠出来就够了。
// 字段顺序在文件里是固定的（slug → category → date → plays → … → height）。
function loadEffects() {
  const src = readFileSync(join(ROOT, "data/effects.ts"), "utf8");
  // 每条效果以 4 空格缩进的 `slug:` 开头；切成块后在块内找各字段（都带同样缩进，
  // 免得撞上 prompt 文本里的 "height: 300" 这种字样）。
  const starts = [...src.matchAll(/\n    slug: "([^"]+)"/g)];
  return starts.map((m, i) => {
    const block = src.slice(m.index, starts[i + 1]?.index ?? src.length);
    const field = (name) => block.match(new RegExp(`\\n    ${name}: "?([\\w-]+)"?`))?.[1];
    return {
      slug: m[1],
      category: field("category"),
      plays: field("plays"),
      bundleDir: /\n    bundleDir: true/.test(block),
      height: Number(field("height")),
    };
  }).concat(loadKit(), loadPaper());
}

/** 创意设计 · Shader（Paper Shaders）那批在生成文件 data/effects-paper.ts 里，也是纯 JSON 数组。 */
function loadPaper() {
  const src = readFileSync(join(ROOT, "data/effects-paper.ts"), "utf8");
  const head = "export const paperEffects: Effect[] = ";
  const a = src.indexOf(head) + head.length;
  const b = src.indexOf(";\n\nexport const paperBlurbs");
  return JSON.parse(src.slice(a, b)).map((e) => ({ slug: e.slug, category: e.category, plays: e.plays, bundleDir: false, height: e.height }));
}

/** 组件库那批在生成文件 data/effects-kit.ts 里，是纯 JSON 数组 —— 直接 parse。 */
function loadKit() {
  const src = readFileSync(join(ROOT, "data/effects-kit.ts"), "utf8");
  const a = src.indexOf("export const kitEffects: Effect[] = ") + "export const kitEffects: Effect[] = ".length;
  const b = src.indexOf(";\n\nexport const kitBlurbs");
  return JSON.parse(src.slice(a, b)).map((e) => ({ slug: e.slug, category: e.category, plays: e.plays, bundleDir: false, height: e.height }));
}

function demoUrl(e) {
  return `http://127.0.0.1:${PORT}/effects/${e.bundleDir ? `${e.slug}/index.html` : `${e.slug}.html`}${LONG_SELF[e.slug]?.query ?? ""}`;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * 在样板里找「该碰的那个东西」：stage 里光标是 pointer/grab/resize 的元素，
 * 避开调参面板（.bench / .seg / .grp / input[type=range]），取离 stage 中心最近的一个。
 * 找不到就退回视口中心。第一版是一律点视口中心，25 条小组件的录像里什么都没发生。
 */
async function findTarget(page, W, H, scope) {
  return page.evaluate(([W, H, scope]) => {
    const stage = document.querySelector(scope) || document.body;
    const sr = stage.getBoundingClientRect();
    const scx = sr.left + sr.width / 2, scy = sr.top + sr.height / 2;
    const ok = new Set(["pointer", "grab", "grabbing", "ew-resize", "ns-resize", "move", "col-resize", "row-resize"]);
    let best = null, bestD = Infinity;
    // 两轮：先找光标是 pointer/grab 的；一个都没有（range-line-morph 的 1W/1M/1Y 没设光标）
    // 再退一步认 button / [role=button]
    for (const pass of [0, 1]) {
    if (pass === 1 && best) break;
    for (const el of stage.querySelectorAll(pass === 0 ? "*" : "button, [role=button]")) {
      if (el.closest(".bench, .seg, .grp, .credit, .hint, .replay, #replay")) continue;
      if (el.matches("input[type=range], select, textarea")) continue;
      const cs = getComputedStyle(el);
      if (pass === 0 && !ok.has(cs.cursor)) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 8 || r.height < 8 || r.width > W * 0.9) continue;
      if (r.right <= 0 || r.bottom <= 0 || r.left >= W || r.top >= H) continue;
      // 父子都可点时要子的（更具体），所以按面积小者优先、再按距离
      const d = Math.hypot(r.left + r.width / 2 - scx, r.top + r.height / 2 - scy) + Math.sqrt(r.width * r.height) * 0.3;
      if (d < bestD) { bestD = d; best = { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height }; }
    }
    }
    return best;
  }, [W, H, scope]);
}

/** 60Hz 地把指针沿一条路径挪过去。page.mouse.move 的 steps 是一口气发完的，没有时间维度，
 *  跟着指针走的效果会一顿一顿；这里每 16ms 发一个点。 */
async function glide(page, from, to, ms) {
  const n = Math.max(2, Math.round(ms / 16));
  for (let i = 1; i <= n; i++) {
    const t = i / n, k = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // easeInOut
    await page.mouse.move(from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k);
    await sleep(16);
  }
}

/** 页面里用 rAF 平滑滚动（找真正在滚的那个元素：窗口，或最大的 overflow 容器）。
 *  第一版是 50ms 一个 wheel tick：滚动是一格一格跳的，滚动驱动的效果录出来全在抖。 */
async function smoothScroll(page, ms, toFrac) {
  await page.evaluate(([ms, toFrac]) => new Promise((res) => {
    let el = document.scrollingElement;
    if (el.scrollHeight - el.clientHeight < 10) {
      let best = null, bestH = 0;
      for (const x of document.querySelectorAll("*")) {
        const cs = getComputedStyle(x);
        if (!/(auto|scroll)/.test(cs.overflowY)) continue;
        const h = x.scrollHeight - x.clientHeight;
        if (h > bestH) { bestH = h; best = x; }
      }
      el = best || el;
    }
    const max = el.scrollHeight - el.clientHeight;
    const from = el.scrollTop, to = max * toFrac;
    const t0 = performance.now();
    (function step(now) {
      const t = Math.min(1, (now - t0) / ms);
      const k = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      el.scrollTop = from + (to - from) * k;
      if (t < 1) requestAnimationFrame(step); else res();
    })(t0);
  }), [ms, toFrac]);
}

async function drive(page, e) {
  const W = WIDTH, H = e.height;
  // 后台样板要点的是侧边栏（nav/aside），别的样板是舞台区（.stage 等）
  // 样板自己标了 [data-showcase] 的（整页后台设计：热力图/目标线那块）优先；老的侧栏后台点侧栏；其它点舞台区
  const showcase = await page.$("[data-showcase]");
  if (showcase) { await showcase.scrollIntoViewIfNeeded(); await sleep(400); }   // 编辑风的订单列表在首屏之下：不滚过去，8 秒里鼠标扫的全是标题
  const scope = showcase ? "[data-showcase]" : e.category === "dashboard" ? "nav, aside, .sidebar, .rail" : ".stage, .win, .room, main, body";
  const t = (await findTarget(page, W, H, scope)) || { x: W / 2, y: H / 2, w: 0, h: 0 };
  const cx = t.x, cy = t.y;
  if (KIT_DRIVE[e.slug]) { await runSteps(page, KIT_DRIVE[e.slug], W, H); return; }
  // Paper Shaders：面板在 960 宽下是展开的；依次点第 2、3、1 个预设，录到同一个 shader 的几种样子
  if (e.slug === "shader-backdrop-switch") { await runSteps(page, [["wait", 1600], ["click", "css:.seg.big button >> nth=2"], ["wait", 2200], ["click", "css:.seg.big button >> nth=0"], ["wait", 1600], ["click", "css:.seg.big button >> nth=1"], ["wait", 2000]], W, H); return; }
  if (e.slug.startsWith("shader-")) { await runSteps(page, [["wait", 2200], ["click", "css:.pills button >> nth=1"], ["wait", 2400], ["click", "css:.pills button >> nth=2"], ["wait", 2400], ["click", "css:.pills button >> nth=0"], ["wait", 1200]], W, H); return; }
  if (LONG_SELF[e.slug]) { await sleep(secsOf(e.slug) * 1000 + 800); return; }
  switch (DRIVE_OVERRIDE[e.slug] ?? e.plays) {
    case "hover": {
      // 先停在中间（静止态也要录到），再一笔画出一条平滑的 8 字，最后落在目标上
      await page.mouse.move(W / 2, H / 2);
      await sleep(900);
      const pts = [[W / 2, H / 2], [W * 0.25, H * 0.3], [cx, cy], [W * 0.75, H * 0.3], [W * 0.78, H * 0.7], [cx, cy], [W * 0.04, H * 0.5], [W * 0.25, H * 0.7], [cx, cy]];
      for (let i = 1; i < pts.length; i++) await glide(page, pts[i - 1], pts[i], 800);
      await sleep(700);
      return;
    }
    case "scroll": {
      await page.mouse.move(W / 2, H / 2);
      await sleep(900);
      await smoothScroll(page, 5200, 1);
      await sleep(500);
      await smoothScroll(page, 1600, 0.35);
      await sleep(500);
      return;
    }
    case "keys": {
      await page.mouse.move(W / 2, H / 2);
      await sleep(800);
      for (const k of KEY_SEQ[e.slug] || ["j", "Enter"]) { if (typeof k === "number") await sleep(k); else { await page.keyboard.press(k); await sleep(120); } }
      return;
    }
    case "ask": {
      const lines = ASK_TEXT[e.slug] || ["Come va oggi?"];
      await page.mouse.move(W / 2, H / 2);
      await sleep(900);
      for (const line of lines) {
        const input = await page.$("#q, input[type=text], input:not([type])");
        if (input) await input.click();
        await page.keyboard.type(line, { delay: 42 });
        await sleep(250);
        await page.keyboard.press("Enter");
        await sleep(1700);
      }
      return;
    }
    case "type": {
      // 输入类（command-bar）：点进输入框、一个字一个字打，再清掉重打
      await glide(page, [W / 2, H / 2], [cx, cy], 500);
      const input = await page.$("input[type=text], input:not([type]), textarea, [contenteditable]");
      if (input) await input.click();
      await sleep(600);
      await page.keyboard.type("Summarise this thread for me", { delay: 70 });
      await sleep(1800);
      for (let i = 0; i < 28; i++) { await page.keyboard.press("Backspace"); await sleep(35); }
      await sleep(600);
      await page.keyboard.type("Draft a reply", { delay: 80 });
      await sleep(1200);
      return;
    }
    case "click": {
      // 点一下 → 等 → 按住平滑拖一段再拖回（滑杆/拨盘/拖排序靠这个）→ 再点一下
      await glide(page, [W / 2, H / 2], [cx, cy], 500);
      await sleep(700);
      await page.mouse.click(cx, cy);
      await sleep(1800);
      const dx = Math.min(160, W - cx - 20);
      await page.mouse.move(cx, cy);
      await page.mouse.down();
      await glide(page, [cx, cy], [cx + dx, cy + 18], 700);
      await sleep(300);
      await glide(page, [cx + dx, cy + 18], [cx + dx * 0.35, cy], 600);
      await page.mouse.up();
      await sleep(1400);
      await page.mouse.click(cx, cy);
      await sleep(1400);
      return;
    }
    default: {
      // 自演的：进场动画在开头一两秒就演完了，8 秒录像里剩下的全是终态。
      // 样板带「重播」按钮（#replay / .replay）的话，3.5 秒处点一下，让动画再来一遍；
      // 没有重播按钮的（activity-rings 这类）就整页重载 —— 进场动画自然再来一遍。
      // 🩸 带 ?demo 的样板自己按时间表演完整一段，中途重载会把表演截断重来 —— 只等不动。
      if (LONG_SELF[e.slug]?.query === "?demo") { await sleep(secsOf(e.slug) * 1000 + 800); return; }
      await sleep(3500);
      const replay = await page.$("#replay, .replay");
      if (replay) await replay.click().catch(() => {});
      else await page.reload({ waitUntil: "load" });
      await sleep(SECONDS * 1000 - 3500 + 800);
    }
  }
}

async function record(browser, e) {
  const ctx = await browser.newContext({
    viewport: { width: recWidth(e), height: recHeight(e) },
    deviceScaleFactor: 1,
    recordVideo: { dir: TMP, size: { width: recWidth(e), height: recHeight(e) } },
    reducedMotion: "no-preference",
    colorScheme: "light",
  });
  const page = await ctx.newPage();
  // 小组件（bencho 块）右侧带一条调参面板：在 960 宽录下来、再 cover 进 500 宽的卡片，
  // 面板会被裁得只剩半个词。橱窗视频只要控件本身 —— 录的时候把面板藏掉、stage 独占整幅。
  if (e.category === "widgets") {
    await page.addInitScript(() => {
      document.addEventListener("DOMContentLoaded", () => {
        const st = document.createElement("style");
        st.textContent = ".bench{display:none!important}.wrap{grid-template-columns:1fr!important}";
        document.head.appendChild(st);
      });
    });
  }
  await page.goto(demoUrl(e), { waitUntil: "load" });
  await page.waitForTimeout(700);
  await drive(page, e);
  const video = page.video();
  await ctx.close();
  const webm = await video.path();

  const mp4 = join(OUT, `${e.slug}.mp4`);
  const jpg = join(OUT, `${e.slug}.jpg`);
  // 掐掉开头 0.6 秒（首帧是空白/正在布局），定长 8 秒。
  // 高度取偶数：yuv420p 要求宽高都能被 2 整除，样板有 370 这种奇数高。
  execFileSync(ffmpeg, [
    "-y", "-loglevel", "error", "-ss", String(LONG_SELF[e.slug]?.trim ?? 0.6), "-t", String(secsOf(e.slug)), "-i", webm,
    "-vf", `scale=${recWidth(e)}:-2`, "-vsync", "cfr", "-r", "25", "-c:v", "libx264", "-crf", "28", "-preset", "medium",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", mp4,
  ]);
  if (PALINDROME.has(e.slug)) {
    const tmp = join(TMP, `${e.slug}.pal.mp4`);
    execFileSync(ffmpeg, [
      "-y", "-loglevel", "error", "-i", mp4,
      "-filter_complex", "[0:v]split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[out]", "-map", "[out]",
      "-c:v", "libx264", "-crf", "28", "-preset", "medium", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", tmp,
    ]);
    execFileSync("mv", [tmp, mp4]);
  }
  execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-ss", "2", "-i", mp4, "-frames:v", "1", "-q:v", "4", jpg]);
  rmSync(webm, { force: true });
  return { mp4: statSync(mp4).size, jpg: statSync(jpg).size };
}

async function main() {
  const only = new Set(process.argv.slice(2));
  const all = loadEffects();
  const todo = only.size ? all.filter((e) => only.has(e.slug)) : all;
  if (!todo.length) throw new Error("nothing to record");
  mkdirSync(OUT, { recursive: true });
  mkdirSync(TMP, { recursive: true });

  const server = spawn("python3", ["-m", "http.server", String(PORT), "--bind", "127.0.0.1", "--directory", PUBLIC], { stdio: "ignore" });
  await sleep(800);
  // 🩸 默认的 headless_shell 没有 GPU：cyclone-369 这类 WebGL 只有 15fps，录出来一卡一卡；
  //    liquid-orb 的 WebGPU 干脆不可用。走「新无头」（channel: chromium）+ 这几个开关，
  //    实测 rAF 61fps、navigator.gpu 在，也不用弹窗口。
  const browser = await chromium.launch({
    channel: "chromium",
    args: ["--enable-gpu", "--ignore-gpu-blocklist", "--use-angle=metal", "--enable-unsafe-webgpu"],
  });
  try {
    for (const e of todo) {
      const t0 = Date.now();
      try {
        const sz = await record(browser, e);
        console.log(`${e.slug.padEnd(36)} ${e.plays.padEnd(6)} ${(sz.mp4 / 1024).toFixed(0).padStart(5)} KB  ${((Date.now() - t0) / 1000).toFixed(1)}s`);
      } catch (err) {
        console.log(`${e.slug.padEnd(36)} FAILED ${err.message.split("\n")[0]}`);
      }
    }
  } finally {
    await browser.close();
    server.kill();
    if (existsSync(TMP)) rmSync(TMP, { recursive: true, force: true });
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
