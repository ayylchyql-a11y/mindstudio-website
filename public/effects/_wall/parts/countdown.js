/* Countdown: a digit pair only moves when its own value changes. Press to hold it; held time turns blue. */
Glass.part("countdown", {
  html: `<button class="cd" aria-label="Pause the countdown">${["hours", "min", "sec"].map((n) => `<span class="u"><span class="n g">${Glass.label("00")}</span><small class="dim">${n}</small></span>`).join('<b>:</b>')}</button>`,
  css: `
    .p-countdown { width: 205px; } .cd { display: flex; justify-content: space-between; width: 100%; }
    .cd .n { width: 54px; height: 50px; border-radius: 15px; display: grid; place-items: center; font-size: 23px; line-height: 28px; font-variant-numeric: tabular-nums; overflow: hidden; transition: background-color .35s, color .35s, transform .3s var(--spring); }
    .cd small { display: block; margin-top: 7px; font-size: 11.3px; } .cd b { margin-top: 24px; color: var(--dim); font-size: 12px; }
    .cd:active .n { transform: scale(.95); } .cd.held .n { color: #0a74e0; background: #e3f1ff; }`,
  init({ $, $$, swap, alive }) {
    let left = 2 * 3600 + 14 * 60 + 32, end = Date.now() + left * 1000, held = false; const N = $$(".sw");
    const show = () => [left / 3600, left / 60 % 60, left % 60].forEach((v, i) => swap(N[i], String(Math.floor(v)).padStart(2, "0")));
    /* measured against the clock, so a sleeping tab comes back to the right time */
    const tick = () => { if (!held) { left = Math.max(0, Math.round((end - Date.now()) / 1000)); show(); } };
    $(".cd").onclick = () => { held = !held; if (!held) end = Date.now() + left * 1000; $(".cd").classList.toggle("held", held); $(".cd").setAttribute("aria-label", held ? "Resume the countdown" : "Pause the countdown"); };
    show(); setInterval(tick, 250);
    return [{ at: ".u:nth-of-type(3)", do: () => {}, wait: 2400 }, { at: ".u:nth-of-type(1)", do: () => $(".cd").click(), wait: 2200 }, { at: ".u:nth-of-type(1)", do: () => $(".cd").click(), wait: 1600 }];
  },
});
