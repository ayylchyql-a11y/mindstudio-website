/* Shared driver for the ten bottom-navigation replicas: builds the five tabs, keeps selection + keyboard,
   fits the 430 × 323 stage to the frame, and hands each sample a tiny tween helper.
   Usage: Nav10({ num, name, start, demo, init(ctx, i), go(i, prev, ctx) }) */
(() => {
  const ICON = {
    home: '<path d="M4 10.6 12 4l8 6.6v7.9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9.8 20.5v-4.3a2.2 2.2 0 0 1 4.4 0v4.3"/>',
    find: '<circle cx="12" cy="12" r="8.5"/><path class="f" d="M8.7 8.7c3.3-.1 5.9 2.2 6.6 6.6-3.3.1-5.9-2.2-6.6-6.6z"/>',
    chat: '<path d="M7 4.8h10a3.6 3.6 0 0 1 3.6 3.6v4.8a3.6 3.6 0 0 1-3.6 3.6h-5.4l-4.4 3.4v-3.4H7a3.6 3.6 0 0 1-3.6-3.6V8.4A3.6 3.6 0 0 1 7 4.8z"/><circle class="f" cx="8.4" cy="10.9" r="1"/><circle class="f" cx="12" cy="10.9" r="1"/><circle class="f" cx="15.6" cy="10.9" r="1"/>',
    save: '<path d="M7.2 3.8h9.6a1.4 1.4 0 0 1 1.4 1.4v15L12 15.8l-6.2 4.4v-15a1.4 1.4 0 0 1 1.4-1.4z"/><path class="dash" d="M9.6 8.6h4.8"/>',
    me: '<circle cx="12" cy="8.2" r="3.7"/><path d="M4.8 20.2c0-3.5 3.2-5.4 7.2-5.4s7.2 1.9 7.2 5.4z"/>',
  };
  const TABS = [["home", "首页"], ["find", "发现"], ["chat", "消息"], ["save", "收藏"], ["me", "我的"]];
  const icon = (i, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[TABS[i][0]]}</svg>`;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const E = {
    lin: (p) => p,
    io: (p) => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
    out: (p) => 1 - Math.pow(1 - p, 3),
    io2: (p) => (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2),
  };
  /* tween(ms, step(eased, raw), ease, done) → { cancel() } */
  function tween(ms, step, ease = E.io, done) {
    if (calm) ms = 1;
    const t0 = performance.now(); let id, dead = false;
    const f = (now) => { if (dead) return; const p = Math.min(1, Math.max(0, (now - t0) / ms)); step(ease(p), p); if (p < 1) id = requestAnimationFrame(f); else if (done) done(); };
    id = requestAnimationFrame(f);
    return { cancel() { dead = true; cancelAnimationFrame(id); } };
  }

  window.Nav10 = (o) => {
    const stage = document.querySelector(".stage"), nav = stage.querySelector(".nav");
    nav.setAttribute("role", "tablist"); nav.setAttribute("aria-label", "底部导航");
    const tabs = TABS.map(([, l], i) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "tab"; b.setAttribute("role", "tab"); b.setAttribute("aria-label", l);
      b.innerHTML = icon(i) + `<span class="lb">${l}</span>`; nav.appendChild(b); return b;
    });
    const cap = document.createElement("p"); cap.className = "cap"; cap.innerHTML = `<b>${o.num}</b><i></i><span>${o.name}</span>`; stage.appendChild(cap);
    const fit = () => stage.style.setProperty("--s", Math.min(1.5, innerWidth / 430, innerHeight / 323));
    fit(); addEventListener("resize", fit);

    let cur = o.start ?? 2;
    const ctx = { stage, nav, tabs, icon, label: (i) => TABS[i][1], tween, E, calm, cx: (i) => tabs[i].offsetLeft + tabs[i].offsetWidth / 2, get cur() { return cur; } };
    const mark = () => tabs.forEach((t, i) => { t.classList.toggle("on", i === cur); t.setAttribute("aria-selected", i === cur); t.tabIndex = i === cur ? 0 : -1; });
    mark(); nav.style.setProperty("--i", cur);
    if (o.init) o.init(ctx, cur);
    function select(i) { if (i === cur || i < 0 || i > 4) return; const prev = cur; cur = i; mark(); nav.style.setProperty("--i", cur); if (o.go) o.go(i, prev, ctx); }
    tabs.forEach((t, i) => t.addEventListener("click", () => select(i)));
    nav.addEventListener("keydown", (e) => {
      const k = { ArrowRight: cur + 1, ArrowLeft: cur - 1, Home: 0, End: 4 }[e.key]; if (k === undefined) return;
      e.preventDefault(); const n = (k + 5) % 5; select(n); tabs[n].focus();
    });
    window.__nav = { select, get cur() { return cur; } };

    /* ?demo (recording only): walk a scripted order; a real touch cancels it */
    if (/[?&]demo\b/.test(location.search)) {
      const seq = o.demo || [4, 0, 3, 1, 2]; let k = 0;
      const id = setInterval(() => select(seq[k++ % seq.length]), 1250);
      addEventListener("pointerdown", (e) => { if (e.isTrusted) clearInterval(id); }, true);
    }
  };
})();
