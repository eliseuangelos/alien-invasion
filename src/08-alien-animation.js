/* ============ 8. SEQUÊNCIA COMPLETA ============ */
const stop = e => e.preventDefault();
const onKey = e => { if (e.key === 'Escape') cancel(); };
function cancel() { cancelled = true; pend.forEach(f => f()); }
function cleanup(y0) {                                 // garante página consistente, mesmo em erro/cancelamento
  document.removeEventListener('keydown', onKey, true);
  ov.removeEventListener('wheel', stop); ov.removeEventListener('touchmove', stop);
  pend.forEach(f => f());
  anims.forEach(a => { try { a.cancel(); } catch (_) {} }); anims = [];
  fx.textContent = ''; beam.textContent = ''; beam.className = ''; msg.textContent = '';
  ov.className = ''; ov.hidden = true; fly.style.display = 'none'; fly.style.transform = ''; shipX = 0;
  busy = false; cancelled = false; syncBtn();
  try { scrollTo({ top: y0, behavior: 'instant' }); } catch (_) {}
}
async function invade() {
  if (busy) return;
  busy = true; cancelled = false; anims = []; syncBtn();
  const y0 = scrollY;
  document.addEventListener('keydown', onKey, true);
  ov.addEventListener('wheel', stop, { passive: false }); ov.addEventListener('touchmove', stop, { passive: false });
  ov.hidden = false; fly.style.display = 'none'; moveShip(0);
  try {
    // Etapa 1 — alerta
    status(C.texts.alert); ov.classList.add('alert'); say(C.texts.alert, 1); beep(200, 900, .6); await wait(C.alertTime);
    ov.classList.remove('alert'); say('');
    // Etapa 2 — chegada da nave
    scrollTo({ top: 0, behavior: 'instant' }); fly.style.display = '';
    fly.animate([{ translate: '0 -60vh', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: T(1400 / ES), easing: 'cubic-bezier(.2,.8,.2,1)' });
    await wait(1500 / ES);
    // Etapa 3 — raio de abdução
    beam.classList.add('on'); ov.classList.add('dark'); beep(90, 300, .9); status('Raio de abdução ativado');
    for (let k = 0; C.energy && k < C.particles / 2; k++) {
      const p = document.createElement('i'); p.className = 'bp';
      p.style.cssText = `left:${5 + Math.random() * 90}%;animation-delay:-${Math.random() * 2}s;animation-duration:${1 + Math.random()}s`; beam.appendChild(p);
    }
    await wait(900);
    // Etapa 4 — abdução progressiva
    await sweep();
    // Etapa 5 — sobrecarga
    beam.classList.remove('on'); ov.classList.add('overload'); status(C.texts.overload); beep(600, 60, 1.8);
    say(C.texts.overload); await wait(C.overloadTime);
    for (const t of C.texts.extra) { say(t, 1); await wait(600); say(C.texts.overload); await wait(300); }
    // Etapa 6 — explosão
    const sr = ship.getBoundingClientRect(), sx = sr.left + sr.width / 2, sy = sr.top + sr.height / 2;
    const sk = Array.from({ length: 10 }, () => ({ translate: `${(Math.random() - .5) * 18}px ${(Math.random() - .5) * 10}px` }));
    if (C.shake) fly.animate(sk, { duration: T(C.explosionTime) });
    core.animate([{ transform: 'scale(1)' }, { transform: 'scale(2.6)' }], { duration: T(C.explosionTime), fill: 'forwards' });
    await wait(C.explosionTime); say(''); beep(120, 20, 1.3);
    ov.classList.remove('dark');
    if (C.explosion) { flash.animate([{ opacity: 0 }, { opacity: .95, offset: .25 }, { opacity: 0 }], { duration: T(1000) }); burst(sx, sy); }
    await wait(250); fly.style.display = 'none'; await wait(500);
    // Etapa 7 — restauração com tema alienígena
    await restore(y0); status('Tema alienígena ativado');
  } catch (e) {
    if (e !== CANCEL) console.error('[AlienTheme]', e);
    else status('Invasão cancelada');
  } finally { cleanup(y0); }
}
async function fadeTo(t) {                             // transição simples (volta ao claro / movimento reduzido)
  if (busy) return;
  busy = true; cancelled = false; syncBtn();
  try {
    if (!reduced()) flash.animate([{ opacity: 0 }, { opacity: .85, offset: .45 }, { opacity: 0 }], { duration: T(800) });
    await wait(reduced() ? 50 : 360); setTheme(t); status(t === 'dark' ? 'Tema alienígena ativado' : 'Tema original restaurado'); await wait(reduced() ? 50 : 450);
  } catch (_) {} finally { busy = false; cancelled = false; syncBtn(); }
}
