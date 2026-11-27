/* ============ 5. ESTADO, UTILITÁRIOS, SOM ============ */
const CANCEL = Symbol('cancel');
let busy = false, cancelled = false, anims = [], shipX = 0, ctx = null;
const pend = new Set();
const wait = ms => new Promise(res => {                // espera cancelável pelo ESC
  const done = () => { clearTimeout(t); pend.delete(done); res(); };
  const t = setTimeout(done, T(ms)); pend.add(done);
}).then(() => { if (cancelled) throw CANCEL; });
const status = t => { live.textContent = ''; live.textContent = t; };
const reduced = () => C.respectReducedMotion && matchMedia('(prefers-reduced-motion: reduce)').matches;
const moveShip = x => { shipX = x; fly.style.transform = `translateX(${innerWidth / 2 + x}px)`; };
function beep(f0, f1, d) {                             // sons opcionais (só após clique do usuário)
  if (!C.soundEnabled) return;
  try {
    const a = ctx || (ctx = new (window.AudioContext || window.webkitAudioContext)()), o = a.createOscillator(), g = a.createGain(), n = a.currentTime;
    o.type = 'sawtooth'; o.frequency.setValueAtTime(f0, n); o.frequency.exponentialRampToValueAtTime(f1, n + d);
    g.gain.setValueAtTime(.05, n); g.gain.exponentialRampToValueAtTime(.0001, n + d);
    o.connect(g).connect(a.destination); o.start(); o.stop(n + d);
  } catch (_) {}
}
function say(t, small) {                               // mensagem holográfica com glitch
  msg.textContent = ''; if (!t) return;
  const s = document.createElement('span'); s.textContent = t; s.dataset.t = t;
  msg.className = (C.glitch ? 'glitch ' : '') + (small ? 'sm' : ''); msg.appendChild(s);
}
function syncBtn() {
  const d = isDark();
  btn.innerHTML = d ? SUN : ALIEN; btn.setAttribute('aria-pressed', String(d));
  const l = busy ? 'Cancelar a invasão (ESC)' : d ? 'Voltar ao tema claro' : 'Ativar tema alienígena';
  btn.setAttribute('aria-label', l); btn.title = l;
}
function setTheme(t) {
  root.setAttribute('data-alien-theme', t); save(t); syncBtn();
  document.dispatchEvent(new CustomEvent('alien-theme-change', { detail: t }));
}
