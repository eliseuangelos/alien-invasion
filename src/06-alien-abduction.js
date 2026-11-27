/* ============ 6. ABDUÇÃO: anima os próprios elementos via Web Animations (nada é removido do DOM) ============ */
function candidates() {
  const sel = 'h1,h2,h3,h4,h5,h6,p,img,picture,svg,video,canvas,iframe,button,input,textarea,select,li,figure,table,blockquote,pre,a,article,[class*=card]';
  const ex = (C.exclude || []).join(',');
  const own = e => !/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION)$/.test(e.tagName) && e.id !== 'alien-theme-root' && [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim());
  const list = [...new Set([...document.body.querySelectorAll(sel), ...[...document.body.querySelectorAll('*')].filter(own)])].filter(e => { try { return !(ex && e.closest(ex)); } catch (_) { return true; } });
  const set = new Set(list);
  return list.filter(e => { for (let p = e.parentElement; p; p = p.parentElement) if (set.has(p)) return false; return true; }).slice(0, 1500);
}
async function grab(batch, sy) {
  const cx = batch.reduce((s, b) => s + b.r.left + b.r.width / 2, 0) / batch.length;
  moveShip(Math.max(-innerWidth * .3, Math.min(innerWidth * .3, cx - innerWidth / 2)));
  const tx = innerWidth / 2 + shipX, glow = `drop-shadow(0 0 12px ${S2})`;
  batch.forEach((b, i) => {
    const dx = tx - (b.r.left + b.r.width / 2), dy = sy - (b.r.top + b.r.height / 2), rot = (Math.random() - .5) * 50;
    anims.push(b.el.animate([
      { transform: 'none', opacity: 1, filter: 'none' },
      { transform: `translateY(-12px) rotate(${rot / 4}deg)`, opacity: 1, filter: glow, offset: .3 },
      { transform: `translate(${dx}px,${dy}px) rotate(${rot}deg) scale(.04)`, opacity: 0, filter: glow }
    ], { duration: T(950 / AS), delay: T(Math.min(i * 60, 1300) / AS), easing: 'cubic-bezier(.55,0,.85,.45)', fill: 'both' }));
  });
  await wait((950 + Math.min(batch.length * 60, 1300) + 150) / AS);
}
async function sweep() {                               // percorre a página inteira, de cima para baixo
  const todo = new Set(candidates()), vh = innerHeight, sr = ship.getBoundingClientRect(), sy = sr.top + sr.height * .55;
  let thr = .92;
  for (let g = 0; todo.size && g < 300; g++) {
    const batch = []; let next = Infinity;
    for (const el of todo) {                           // leituras de layout agrupadas
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) { todo.delete(el); continue; }
      if (r.bottom > 0 && r.top < vh * thr) batch.push({ el, r }); else next = Math.min(next, r.top + scrollY);
    }
    if (batch.length) { batch.sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left); await grab(batch, sy); batch.forEach(b => todo.delete(b.el)); continue; }
    if (thr === 99 || next === Infinity) break;
    const before = scrollY;
    scrollTo({ top: Math.max(0, next - vh * .15), behavior: 'smooth' }); await wait(750 / TS);
    if (Math.abs(scrollY - before) < 2) thr = 99;      // fim da página: captura o que restou
  }
}
