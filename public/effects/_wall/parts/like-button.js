/* Like: the fill grows inside the outline, the heart over-shoots once, six specks leave. Un-liking is quiet. */
Glass.part("like-button", {
  html: `<button class="lk pill" aria-pressed="false"><span class="h">${Glass.icon("heart")}${Glass.icon("heart")}${"<i></i>".repeat(6)}</span>${Glass.label("Like", "l")}</button>`,
  css: `
    .p-like-button { width: 98px; } .lk { width: 100%; gap: 8px; padding: 0 12px; color: #2a2b30; } .lk .sw { width: 38px; }
    .lk .h { position: relative; width: 16px; height: 16px; color: var(--red); } .lk .h svg { position: absolute; inset: 0; width: 16px; height: 16px; } .lk .h svg + svg { fill: currentColor; transform: scale(0); transform-origin: 50% 55%; transition: transform .32s var(--spring); }
    .lk[aria-pressed=true] .h svg + svg { transform: scale(1); } .lk[aria-pressed=true] .h { animation: beat .5s var(--ease); } @keyframes beat { 0% { transform: scale(.7); } 45% { transform: scale(1.32); } 100% { transform: none; } }
    .lk .h i { position: absolute; left: 6.500px; top: 6.500px; width: 3px; height: 3px; border-radius: 50%; background: currentColor; opacity: 0; } ${[0, 1, 2, 3, 4, 5].map((k) => `.lk .h i:nth-of-type(${k + 1}) { --a: ${k * 60 - 90}deg; }`).join(" ")}
    .lk[aria-pressed=true] .h i { animation: fly .55s .08s ease-out; } @keyframes fly { 0% { opacity: 1; transform: rotate(var(--a)) translateX(6px); } 100% { opacity: 0; transform: rotate(var(--a)) translateX(17px) scale(.3); } }`,
  init({ $, swap }) {
    const b = $(".lk"); b.onclick = () => { const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); swap($(".sw"), on ? "Liked" : "Like"); };
    return [{ at: ".lk", do: () => b.click(), wait: 2000 }];
  },
});
