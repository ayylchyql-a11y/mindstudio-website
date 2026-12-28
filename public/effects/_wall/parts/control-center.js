/* Control centre: four round toggles, each with its own "on" colour, and two bars you drag anywhere on. */
Glass.part("control-center", {
  html: `
    <div class="cc g">${[["air", "Airplane mode", "#ff9500"], ["wifi", "Wi-Fi", "#0a7cff"], ["cast", "Hotspot", "#0a7cff"], ["link", "Link", "#23bf5b"]].map(([i, n, c], k) => `<button role="switch" aria-checked="${k === 1 || k === 2}" aria-label="${n}" style="--c:${c}">${Glass.icon(i)}</button>`).join("")}</div>
    ${[["sun", "Brightness", .72, "#f0a000"], ["vol", "Volume", .58, "#0b69c7"]].map(([i, n, v, c]) => `<div class="vb" role="slider" tabindex="0" aria-orientation="vertical" aria-label="${n}" aria-valuemin="0" aria-valuemax="100" data-v="${v}" style="--c:${c}"><i></i>${Glass.icon(i)}</div>`).join("")}`,
  css: `
    .p-control-center { display: flex; gap: 14px; width: 243px; height: 117px; }
    .cc { width: 117px; height: 117px; border-radius: 26px; padding: 11px; display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
    .cc button { position: relative; border-radius: 50%; display: grid; place-items: center; color: #55565e; background: var(--well); overflow: hidden; transition: color .2s, transform .3s var(--spring); }
    /* the colour grows from the centre instead of fading in */
    .cc button::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: var(--c); transform: scale(0); transition: transform .38s var(--spring); }
    .cc button[aria-checked=true] { color: #fff; } .cc button[aria-checked=true]::before { transform: scale(1.02); }
    .cc button:active { transform: scale(.9); } .cc svg.i { position: relative; width: 19px; height: 19px; }
    .vb { position: relative; width: 49px; height: 117px; border-radius: 25px; overflow: hidden; background: #e0dfe3; box-shadow: var(--lift); cursor: ns-resize; }
    .vb i { position: absolute; inset: 0; background: #fff; transform-origin: 50% 100%; transform: scaleY(var(--v, .5)); }
    .vb.go i { transition: transform .6s cubic-bezier(.45, .05, .2, 1); }
    .vb svg.i { position: absolute; left: 50%; bottom: 14px; margin-left: -10px; width: 20px; height: 20px; color: var(--c); transition: transform .3s var(--spring); }`,
  init({ $$, drag, keys }) {
    const T = $$(".cc button"), B = $$(".vb");
    T.forEach((b) => (b.onclick = () => b.setAttribute("aria-checked", b.getAttribute("aria-checked") !== "true")));
    const set = (b, v, glide) => { v = Math.min(1, Math.max(0, v)); b.v = v; b.classList.toggle("go", !!glide); b.style.setProperty("--v", v); b.setAttribute("aria-valuenow", Math.round(v * 100)); b.lastElementChild.style.transform = `scale(${.86 + v * .24})`; };
    B.forEach((b) => { set(b, +b.dataset.v); drag(b, (x, y) => set(b, 1 - y)); keys(b, (d) => set(b, b.v + d * .05, true)); });
    /* demo: the cursor rides the edge of the fill */
    const y = (b, v) => [b.offsetLeft + 28, 117 * (1 - v)], slide = (b, v) => ({ at: () => y(b, b.v), do: (to) => { to(...y(b, v)); set(b, v, true); }, wait: 1000 }), tap = (k) => ({ at: T[k], do: () => T[k].click(), wait: 500 });
    return [tap(0), slide(B[0], .92), tap(3), slide(B[1], .3), tap(1), slide(B[0], .35), tap(0), slide(B[1], .78), tap(1), tap(3), slide(B[0], .72)];
  },
});
