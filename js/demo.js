(() => {                                   // URL real do script no bloco de instalação, quando hospedado no github.io
  if (/github\.io$/.test(location.hostname)) { const p = document.getElementById('c1'); p.firstChild.textContent = p.firstChild.textContent.replace('https://SEU-USUARIO.github.io/alien-invasion/js/alien-theme.js', new URL('js/alien-theme.js', location.href).href); }
  document.querySelectorAll('[data-copy]').forEach(b => b.onclick = async () => {
    const t = document.getElementById(b.dataset.copy).firstChild.textContent;
    try { await navigator.clipboard.writeText(t); b.textContent = 'COPIADO'; } catch (_) { b.textContent = 'USE CTRL+C'; }
    setTimeout(() => b.textContent = 'COPIAR', 1600);
  });
})();
(() => {                                   // céu estrelado do hero (pausa fora da tela; estático com movimento reduzido)
  const c = document.getElementById('sky'), x = c.getContext('2d'), mq = matchMedia('(prefers-reduced-motion: reduce)'), R = Math.random;
  let w, h, S = [], raf = 0, vis = true;
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight;
    c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
    S = Array.from({ length: Math.round(w * h / 5200) }, () => ({ x: R() * w, y: R() * h, r: R() * 1.3 + .2, s: R() * .15 + .02, p: R() * 6.28, c: R() < .18 }));
  }
  function draw(t) {
    x.clearRect(0, 0, w, h);
    for (const s of S) {
      x.globalAlpha = .45 + .55 * Math.sin(t / 900 + s.p); x.fillStyle = s.c ? '#00f0ff' : '#cfe6ff';
      x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.283); x.fill();
      s.y -= s.s; if (s.y < -2) { s.y = h + 2; s.x = R() * w; }
    }
    x.globalAlpha = 1;
  }
  const loop = t => { draw(t); raf = vis && !document.hidden ? requestAnimationFrame(loop) : 0; };
  const start = () => { if (!raf && vis && !document.hidden && !mq.matches) raf = requestAnimationFrame(loop); };
  size(); draw(0); start();
  addEventListener('resize', () => { size(); draw(0); });
  new IntersectionObserver(e => { vis = e[0].isIntersecting; start(); }).observe(c);
  document.addEventListener('visibilitychange', start);
})();
