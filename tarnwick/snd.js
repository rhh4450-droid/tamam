// A soft press sound on buttons and links (uisfx, CC0) and music that starts only when the visitor presses its button.
(() => {
  const lang = (document.documentElement.lang || "en").slice(0, 2);
  const words = lang === "ar" ? ["تشغيل الموسيقى", "إيقاف الموسيقى"] : ["Play music", "Pause music"];
  const css = `.snd-btn{width:44px;height:44px;display:inline-grid;place-items:center;border:1px solid var(--line-strong,currentColor);border-radius:var(--r-btn,8px);
    background:transparent;color:inherit;cursor:pointer;transition:transform .15s,background-color .2s,color .2s}
  .snd-btn:hover{transform:translateY(-2px)}.snd-btn:active{transform:translateY(0) scale(.96)}
  .snd-btn[aria-pressed="true"]{background:var(--action,#0f5257);border-color:var(--action,#0f5257);color:var(--action-ink,#fff)}
  .snd-btn:focus-visible{outline:2px solid var(--action,#0f5257);outline-offset:3px}
  @media (max-width:1023px){.snd-btn{display:none}}`;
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
  const paint = () => { const on = !music.paused; b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", on ? words[1] : words[0]); b.title = b.getAttribute("aria-label"); };
  b.addEventListener("click", () => { if (music.paused) music.play().catch(() => {}); else music.pause(); });
  music.addEventListener("play", paint); music.addEventListener("pause", paint);
  paint(); host.insertBefore(b, host.firstChild);
})();
