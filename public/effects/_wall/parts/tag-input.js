/* Tags: "+ Add" turns into a field where it stands; the row re-centres itself on every change. */
Glass.part("tag-input", {
  html: `<div class="tags"><button class="tag add">+ Add</button></div>`,
  css: `
    .p-tag-input { width: 256px; }
    .tags { position: relative; display: flex; flex-wrap: wrap; justify-content: center; gap: 7px; min-height: 29px; }
    .tag { height: 29px; padding: 0 10px; border-radius: 15px; background: var(--glass); box-shadow: var(--lift); display: inline-flex; align-items: center; gap: 6px; font-size: 12.4px; white-space: nowrap; }
    .tag.new { animation: tag-in .4s var(--spring); } @keyframes tag-in { from { transform: scale(.7); opacity: 0; } }
    .tag.bye { position: absolute; animation: tag-out .2s ease-in forwards; } @keyframes tag-out { to { transform: scale(.7); opacity: 0; filter: blur(3px); } }
    .tag button { width: 14px; height: 14px; display: grid; place-items: center; border-radius: 50%; } .tag button svg.i { width: 10px; height: 10px; stroke-width: 2.6; } .tag button:hover { background: var(--well); }
    .tag.edit { color: var(--blue-ink); } .tag.edit input { width: 1ch; min-width: 6px; caret-color: var(--blue); }`,
  init({ $, $$, icon, flip }) {
    const row = $(".tags"), add = $(".add"); let field = null;
    const all = () => $$(".tag:not(.bye)");
    const fit = (i) => { i.style.width = "0"; i.style.width = Math.min(120, i.scrollWidth + 3) + "px"; };
    const chip = (t) => { const s = document.createElement("span"); s.className = "tag"; s.textContent = t; const x = document.createElement("button"); x.setAttribute("aria-label", `Remove ${t}`); x.innerHTML = icon("x"); x.onclick = () => drop(s); s.appendChild(x); return s; };
    /* the leaving tag is lifted out of the flow first, so its neighbours can close the gap at once */
    function drop(s) { flip(all().filter((n) => n !== s), () => { const l = s.offsetLeft, t = s.offsetTop; s.classList.add("bye"); s.style.left = l + "px"; s.style.top = t + "px"; }); setTimeout(() => s.remove(), 210); }
    function open(focus = true) { if (field) return; flip(all(), () => { const s = document.createElement("span"); s.className = "tag edit"; s.innerHTML = '<input aria-label="New tag" maxlength="16">'; field = s; add.replaceWith(s); }); const i = field.firstChild; fit(i); i.oninput = () => { flip(all().filter((n) => n !== field), () => fit(i), 160); }; i.onkeydown = (e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); commit(true); } if (e.key === "Escape") { i.value = ""; commit(); } }; i.onblur = () => commit(); if (focus) i.focus({ preventScroll: true }); }
    function commit(again) { if (!field) return; const f = field, v = f.firstChild.value.trim(); field = null; f.firstChild.onblur = null; const dup = $$(".tag:not(.edit):not(.bye):not(.add)").some((n) => n.textContent.toLowerCase() === v.toLowerCase()); flip(all(), () => { if (v && !dup) f.replaceWith(chip(v), add); else f.replaceWith(add); }); if (again && v) open(); }
    add.onclick = () => open(); add.before(chip("Design"), chip("Glass"));
    /* demo types without taking keyboard focus */
    const type = (w) => { open(false); const i = field.firstChild; [...w].forEach((c, k) => setTimeout(() => { if (field) { i.value += c; i.oninput(); } }, 260 + k * 110)); setTimeout(() => commit(), 520 + w.length * 110); };
    const last = () => $$(".tag:not(.bye):not(.add) button").at(-1);
    return [{ at: last, do: () => last()?.click(), wait: 1300 }, { at: ".add", do: () => type("Motion"), wait: 2300 }, { at: ".add", do: () => type("Swift"), wait: 2300 }, { at: last, do: () => last()?.click(), wait: 1000 }, { at: last, do: () => last()?.click(), wait: 1000 }, { at: ".add", do: () => type("Glass"), wait: 2300 }];
  },
});
