/* Upload with a pause: one number drives the bar, the percentage, the photo count and the time left. */
Glass.part("pausable-upload", {
  html: `<button class="up g"><span class="r">${Glass.label("Uploading photos", "l")}<em class="dim">0%</em></span><span class="tr"><i></i></span><span class="r dim s">${Glass.label("0 of 24 photos", "l")}</span></button>`,
  css: `
    .p-pausable-upload { width: 238px; } .up { display: block; width: 100%; padding: 16px 15px 15px; text-align: left; transition: transform .25s var(--spring); } .up:active { transform: scale(.98); }
    .up .r { display: flex; justify-content: space-between; align-items: center; } .up em { font-style: normal; font-size: 12px; font-variant-numeric: tabular-nums; } .up .s { font-size: 11.3px; }
    .up .tr { display: block; height: 6px; margin: 10px 0 11px; border-radius: 3px; background: var(--well); overflow: hidden; } .up .tr i { display: block; height: 100%; border-radius: 3px; background: var(--blue); transition: background-color .3s; }
    .up.held .tr i { background: #8dbcf2; } .up.done .tr i { background: var(--green); }`,
  init({ $, $$, swap }) {
    const box = $(".up"), [title, note] = $$(".sw"), bar = $(".tr i"), pct = $("em"), ALL = 24, RATE = 5.5; let p = 58, held = false, last = performance.now(), rest = 0;
    function show() {
      const n = Math.floor(p / 100 * ALL), done = p >= 100;
      bar.style.width = p + "%"; pct.textContent = Math.floor(p) + "%"; box.classList.toggle("held", held); box.classList.toggle("done", done);
      swap(title, done ? "Photos uploaded" : held ? "Upload paused" : "Uploading photos"); box.setAttribute("aria-label", done ? "Upload again" : held ? "Resume upload" : "Pause upload");
      swap(note, done ? `${ALL} of ${ALL} photos` : held ? `${n} of ${ALL} photos · paused` : `${n} of ${ALL} photos, ${p < 85 ? "a minute left" : "almost done"}`);
    }
    (function frame(now) { const dt = Math.min(.1, (now - last) / 1000); last = now; if (p >= 100) { rest += dt; if (rest > 3) { p = 0; rest = 0; } } else if (!held) p = Math.min(100, p + RATE * dt); show(); requestAnimationFrame(frame); })(last);
    box.onclick = () => { if (p >= 100) { p = 0; rest = 0; held = false; } else held = !held; };
    return [{ at: ".tr", do: () => p < 100 && box.click(), wait: 2000 }, { at: ".s", do: () => held && box.click(), wait: 3600 }];
  },
});
