/* ============ 7. EXPLOSÃO E RESTAURAÇÃO ============ */
function burst(sx, sy) {
  const n = C.particles * 2, ring = document.createElement('b');
  ring.style.cssText = `left:${sx}px;top:${sy}px`; if (C.energy) fx.appendChild(ring);
  ring.animate([{ transform: 'scale(0)', opacity: 1 }, { transform: 'scale(40)', opacity: 0 }], { duration: T(1100), easing: 'ease-out', fill: 'forwards' });
  for (let k = 0; k < n; k++) {
    const i = document.createElement('i'), a = Math.random() * 6.283, r = 80 + Math.random() * Math.max(innerWidth, innerHeight) * .5;
    i.style.cssText = `left:${sx}px;top:${sy}px;color:${k % 2 ? P : S2};background:currentColor`; fx.appendChild(i);
    i.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(0)`, opacity: 0 }],
      { duration: T(700 + Math.random() * 900), easing: 'ease-out', fill: 'forwards' });
  }
}
const RFX = {                                          // efeitos de restauração
  materialize: [{ opacity: 0, transform: 'scale(.9) translateY(18px)', filter: `blur(6px) drop-shadow(0 0 14px ${S2})` }, { opacity: 1, transform: 'none', filter: 'none' }],
  fade: [{ opacity: 0 }, { opacity: 1 }],
  rise: [{ opacity: 0, transform: 'translateY(60px)' }, { opacity: 1, transform: 'none' }],
  scan: [{ opacity: 0, transform: 'translateX(-24px) skewX(-8deg)', filter: `drop-shadow(0 0 10px ${S2})` }, { opacity: 1, transform: 'none', filter: 'none' }]
};
async function restore(y0) {
  setTheme('dark'); scrollTo({ top: y0, behavior: 'instant' });
  anims.slice().forEach((a, i) => {                    // materialização digital, depois libera o estado "abduzido"
    const el = a.effect.target;
    anims.push(el.animate(RFX[C.restoreEffect] || RFX.materialize, { duration: T(800), delay: T(Math.min(i * 20, 1200)), easing: 'ease-out', fill: 'backwards' }));
    a.cancel();
  });
  await wait(2200);
}
