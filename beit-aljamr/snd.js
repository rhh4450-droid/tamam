// Soft press sound on buttons and links (uisfx CC0) + optional music, started only by the visitor.
(() => {
  const css = `.snd-btn{width:44px;height:44px;display:inline-grid;place-items:center;border:1px solid currentColor;border-radius:0;
    background:transparent;color:inherit;cursor:pointer;transition:transform .15s,background-color .2s,color .2s}
  .snd-btn:hover{transform:translateY(-2px)}.snd-btn:active{transform:translateY(0) scale(.96)}
  .snd-btn[aria-pressed="true"]{background:var(--accent,#b4441c);border-color:var(--accent,#b4441c);color:#fff}
  .snd-btn:focus-visible{outline:2px solid var(--accent,#b4441c);outline-offset:3px}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const host = document.querySelector(".nav__actions");
  const music = new Audio("assets/snd/music.mp3"); music.loop = true; music.volume = 0.35; music.preload = "none";
  let ctx = null, press = null;
  const load = () => {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    fetch("assets/snd/press.mp3").then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b)).then(d => { press = d; }).catch(() => {});
  };
  const click = () => {
    if (!ctx || !press) return;
    if (ctx.state === "suspended") ctx.resume();
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = press; g.gain.value = 0.5; s.connect(g).connect(ctx.destination); s.start();
  };
  try { load(); } catch (e) {}
  document.addEventListener("pointerdown", () => { if (ctx && ctx.state === "suspended") ctx.resume(); }, true);
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("a,button")) click(); }, true);
  if (!host) return;
  const b = document.createElement("button");
  b.type = "button"; b.className = "snd-btn"; b.setAttribute("aria-pressed", "false");
  b.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="6" cy="18" r="3" fill="currentColor"/><circle cx="17" cy="16" r="3" fill="currentColor"/></svg>';
  const paint = () => { const on = !music.paused; b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", on ? "إيقاف الموسيقى" : "تشغيل الموسيقى"); b.title = b.getAttribute("aria-label"); };
  b.addEventListener("click", () => { if (music.paused) music.play().catch(() => {}); else music.pause(); });
  music.addEventListener("play", paint); music.addEventListener("pause", paint);
  paint(); host.insertBefore(b, host.firstChild);
})();
