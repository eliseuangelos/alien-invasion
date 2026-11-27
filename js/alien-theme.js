/*! ALIEN INVASION — The Alien Theme Experience | alien-theme.js v1.0.0
 *  Desenvolvido por Eliseu Fernandes Laurindo — https://eliseuangelos.github.io/ */
(() => {
'use strict';
if (window.AlienTheme) return;

/* ============ 1. CONFIGURAÇÃO (window.AlienThemeConfig sobrescreve os padrões) ============ */
const D = {
  primaryColor: '#00AFFF', secondaryColor: '#00F0FF', backgroundColor: '#000000', surfaceColor: '#050b18',
  textColor: '#dbe9ff', glow: 1, animationSpeed: 1, shipScale: 1, particles: 36, alertTime: 1600, overloadTime: 1300, explosionTime: 1000,
  entrySpeed: 1, travelSpeed: 1, abductionSpeed: 1, engineGlow: 1, beamIntensity: 1, glitchIntensity: 1,
  restoreEffect: 'materialize', pulse: true, energy: true, shake: true, iconStyle: 'classic', returnIcon: 'sun', buttonColor: '', buttonGlow: 0,
  glitch: true, explosion: true, soundEnabled: false,
  position: 'bottom-right', size: 56, offset: 20, shape: 'circle',
  persist: true, storageKey: 'alien-theme', defaultTheme: 'light',
  respectReducedMotion: true, exclude: [],
  texts: { alert: 'SINAL EXTRATERRESTRE DETECTADO', overload: 'SOBRECARGA',
           extra: ['ENERGIA CRÍTICA', 'SISTEMA INSTÁVEL', 'FALHA NO NÚCLEO'] }
};
const U = window.AlienThemeConfig || {};
const C = Object.assign({}, D, U, { texts: Object.assign({}, D.texts, U.texts) });
C.animationSpeed = Math.max(0.25, Math.min(3, +C.animationSpeed || 1));
const P = C.primaryColor, S2 = C.secondaryColor, G = +C.glow || 1;
const BC = C.buttonColor || P, BG = +C.buttonGlow || G, EG = +C.engineGlow, BI = +C.beamIntensity, GI = +C.glitchIntensity;
const ES = +C.entrySpeed || 1, TS = +C.travelSpeed || 1, AS = +C.abductionSpeed || 1;
const T = ms => ms / C.animationSpeed;               // tempo ajustado pela velocidade geral
const root = document.documentElement;

/* ============ 2. PERSISTÊNCIA (por origem; localStorage com try/catch) ============ */
const KEY = C.storageKey + ':' + location.host;
const load = () => { try { return C.persist ? localStorage.getItem(KEY) : null; } catch (_) { return null; } };
const save = t => { try { if (C.persist) localStorage.setItem(KEY, t); } catch (_) {} };

/* ============ 3. TEMA ESCURO GLOBAL (ativado por <html data-alien-theme="dark">) ============ */
const X = (C.exclude || []).map(s => `:not(${s})`).join('') + ':not(#alien-theme-root)';
const A = 'html[data-alien-theme=dark]';
const BTN = ':is(button,[role=button],input[type=button],input[type=submit],.btn)';
const style = document.createElement('style');
style.id = 'alien-theme-style';
style.textContent = `
${A}{--alien-bg:${C.backgroundColor};--alien-surface:${C.surfaceColor};--alien-primary:${P};--alien-secondary:${S2};--alien-text:${C.textColor};--alien-muted:#8fa6cc;--alien-border:${P}55;--alien-glow:${P};--alien-shadow:0 0 ${16 * G}px ${P}55;color-scheme:dark}
${A},${A} body{background:var(--alien-bg)!important;color:var(--alien-text)!important}
${A} :where(header,nav,main,section,aside,footer,div,form,ul,ol,li,table,tr,td,th,figure,details,summary,blockquote,fieldset,p,span,label,small,dt,dd,legend)${X}{background-color:transparent!important;color:var(--alien-text)!important;border-color:var(--alien-border)!important}
${A} :where(article,[class*=card],[class*=panel])${X}{background-color:var(--alien-surface)!important;border:1px solid var(--alien-border)!important;box-shadow:var(--alien-shadow)!important;transition:transform .25s,box-shadow .25s}
${A} :where(article,[class*=card]):hover{transform:translateY(-4px);box-shadow:0 0 ${28 * G}px ${P}99!important}
${A} :is(h1,h2,h3,h4,h5,h6)${X}{color:var(--alien-secondary)!important;text-shadow:0 0 ${12 * G}px ${P}88}
${A} a${X}{color:var(--alien-primary)!important}
${A} a:hover{text-shadow:0 0 ${10 * G}px var(--alien-glow)}
${A} ${BTN}${X}{background:var(--alien-bg)!important;color:var(--alien-secondary)!important;border:1px solid var(--alien-primary)!important;transition:box-shadow .2s}
${A} ${BTN}:hover{box-shadow:0 0 ${18 * G}px var(--alien-glow)}
${A} :is(input:not([type=button],[type=submit],[type=checkbox],[type=radio],[type=range]),textarea,select)${X}{background:#02060f!important;color:var(--alien-text)!important;border:1px solid var(--alien-primary)!important}
${A} :is(input,textarea,select,button,a):focus-visible{outline:2px solid var(--alien-secondary)!important;outline-offset:2px;box-shadow:0 0 ${14 * G}px var(--alien-glow)}
${A} ::selection{background:${P};color:#000}
${A}{scrollbar-color:${P} ${C.backgroundColor}}
${A} ::-webkit-scrollbar{width:10px;height:10px;background:${C.backgroundColor}}
${A} ::-webkit-scrollbar-thumb{background:${P};border-radius:6px}
${A} :is(img,video){filter:brightness(.92) saturate(1.1)}`;
document.head.appendChild(style);

const isDark = () => root.getAttribute('data-alien-theme') === 'dark';
if ((load() || C.defaultTheme) === 'dark') root.setAttribute('data-alien-theme', 'dark');

/* ============ 4. INTERFACE ISOLADA EM SHADOW DOM (botão, nave, raio, mensagens) ============ */
const ALIEN0 = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3C17 3 9 17 11 34c1.6 12 9.500 25 21 27 11.500-2 19.400-15 21-27C55 17 47 3 32 3z" fill="currentColor"/><path class="eyes" d="M15 30c7-3 15 2 16 10-9 1-17-3-16-10zM49 30c-7-3-15 2-16 10 9 1 17-3 16-10z" fill="#000"/></svg>`;
const SUN0 = `<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><circle cx="32" cy="32" r="10" fill="currentColor"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13.600 13.600l5.700 5.700M44.700 44.700l5.700 5.700M13.600 50.400l5.700-5.700M44.700 19.300l5.700-5.700"/></svg>`;
const ALIEN = { classic: ALIEN0,                           // estilos do ícone alienígena e do ícone de retorno
  round: `<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="33" rx="23" ry="26" fill="currentColor"/><path d="M13 29c8-3 16 3 17 13-11 1-19-5-17-13zM51 29c-8-3-16 3-17 13 11 1 19-5 17-13z" fill="#000"/></svg>`,
  ufo: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 34c0-16 24-16 24 0z" fill="currentColor" fill-opacity=".5" stroke="currentColor" stroke-width="2"/><ellipse cx="32" cy="38" rx="26" ry="9" fill="currentColor"/><g fill="#000"><circle cx="17" cy="39" r="2.5"/><circle cx="32" cy="43" r="2.5"/><circle cx="47" cy="39" r="2.5"/></g><path d="M24 48l-4 8M40 48l4 8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>` }[C.iconStyle] || ALIEN0;
const SUN = { sun: SUN0,
  'sun-outline': `<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><circle cx="32" cy="32" r="10"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13.600 13.600l5.700 5.700M44.700 44.700l5.700 5.700M13.600 50.400l5.700-5.700M44.700 19.300l5.700-5.700"/></svg>`,
  half: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" stroke-width="4"/><path d="M32 12a20 20 0 0 1 0 40z" fill="currentColor"/></svg>` }[C.returnIcon] || SUN0;
const SHIP = `<svg id="ship" viewBox="0 0 300 120" aria-hidden="true"><defs>
<radialGradient id="g"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="${S2}"/><stop offset="1" stop-color="${P}" stop-opacity="0"/></radialGradient>
<linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46587a"/><stop offset="1" stop-color="#070b14"/></linearGradient></defs>
<path d="M105 52c0-34 90-34 90 0z" fill="${S2}" fill-opacity=".25" stroke="${S2}"/>
<ellipse cx="150" cy="62" rx="140" ry="26" fill="url(#m)" stroke="${P}" stroke-width="2"/>
<ellipse cx="150" cy="70" rx="90" ry="12" fill="#02050b" stroke="${S2}" stroke-opacity=".6"/>
<circle class="core" cx="150" cy="68" r="16" fill="url(#g)"/>
<g class="lights" fill="${S2}"><circle cx="38" cy="64" r="4"/><circle cx="78" cy="75" r="4"/><circle cx="222" cy="75" r="4"/><circle cx="262" cy="64" r="4"/></g>
<path class="eng" d="M112 86l-9 20h18zM188 86l-9 20h18z" fill="${P}"/></svg>`;

const pos = C.position, R = { circle: '50%', rounded: '16px', square: '4px' }[C.shape] || '50%';
const host = document.createElement('div');
host.id = 'alien-theme-root';
host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483647';
const sh = host.attachShadow({ mode: 'open' });
sh.innerHTML = `<style>
:host{all:initial}*{box-sizing:border-box}
#btn{position:fixed;${pos.includes('top') ? 'top' : 'bottom'}:${C.offset}px;${pos.includes('left') ? 'left' : 'right'}:${C.offset}px;width:${C.size}px;height:${C.size}px;border:1.5px solid ${BC};border-radius:${R};background:#000d;color:${BC};display:grid;place-items:center;cursor:pointer;pointer-events:auto;z-index:3;padding:0;box-shadow:0 0 ${14 * BG}px ${BC}99,inset 0 0 ${8 * BG}px ${BC}44;transition:transform .2s,box-shadow .2s;animation:pulse 3s ease-in-out infinite}
#btn:hover{transform:scale(1.12) rotate(-6deg);box-shadow:0 0 ${28 * BG}px ${BC},inset 0 0 ${12 * BG}px ${BC}88}
#btn:focus-visible{outline:3px solid ${S2};outline-offset:3px}
#btn svg{width:62%;height:62%}.eyes{transform-box:fill-box;transform-origin:center}
#btn:hover .eyes{animation:blink .6s}
@keyframes blink{50%{transform:scaleY(.1)}}
@keyframes pulse{50%{box-shadow:0 0 ${24 * BG}px ${BC}cc,inset 0 0 ${10 * BG}px ${BC}66}}
#ov{position:fixed;inset:0;z-index:2;pointer-events:auto;touch-action:none;overflow:hidden}#ov[hidden]{display:none}
#dim{position:absolute;inset:0;opacity:0;transition:opacity 1s;background:radial-gradient(ellipse at 50% 0%,#0a2a5a,#000610 70%)}#ov.dark #dim{opacity:.86}
#scan{position:absolute;inset:0;opacity:0;background:repeating-linear-gradient(0deg,#0000 0 2px,${P}33 2px 3px);mix-blend-mode:screen}
#ov.alert #scan{animation:flick .12s steps(2) 14}
#scan::after{content:"";position:absolute;left:0;right:0;height:12%;background:${S2}33;animation:bar .6s linear 3}
@keyframes flick{50%{opacity:${Math.min(1, GI)}}}@keyframes bar{from{top:-12%}to{top:100%}}
#fly{position:fixed;top:7vh;left:0;width:0;transition:transform ${0.8 / TS}s ease-in-out;pointer-events:none}
#ship{display:block;width:min(${300 * C.shipScale}px,62vw);margin-left:calc(min(${300 * C.shipScale}px,62vw) / -2);filter:${C.energy ? `drop-shadow(0 0 ${14 * G}px ${P})` : 'none'};animation:lev 2.4s ease-in-out infinite}
@keyframes lev{50%{transform:translateY(8px)}}
.core,.eng{transform-box:fill-box;transform-origin:center}.core{animation:fl 1.6s ease-in-out infinite}.lights{animation:lp 1.4s ease-in-out infinite}@keyframes lp{50%{opacity:.35}}
.eng{transform-origin:50% 0;opacity:${Math.min(1, .4 + .4 * EG)};animation:eng .3s ease-in-out infinite alternate}@keyframes eng{to{transform:scaleY(${1 + .35 * EG})}}
${C.pulse ? '' : '.core,.lights,#beam{animation:none!important}'}
.overload #ship{animation:${C.shake ? 'lev .15s linear infinite' : 'lev 2.4s ease-in-out infinite'}}.overload .core{animation:fl .14s infinite}.overload .lights{animation:fl .22s steps(2) infinite}
@keyframes fl{50%{opacity:.15}}
#beam{position:absolute;left:0;top:calc(min(${300 * C.shipScale}px,62vw) * .4);width:min(340px,86vw);margin-left:calc(min(340px,86vw) / -2);height:110vh;clip-path:polygon(43% 0,57% 0,100% 100%,0 100%);background:linear-gradient(${S2}cc,${P}55 60%,${P}11);opacity:0;transition:opacity .4s;animation:pb .9s ease-in-out infinite alternate}
#beam.on{opacity:${Math.min(1, .25 + .75 * BI)}}@keyframes pb{to{filter:brightness(${1 + .6 * BI})}}
.bp{position:absolute;bottom:0;width:3px;height:3px;border-radius:50%;background:#fff;animation:rise 1.6s linear infinite}
@keyframes rise{to{transform:translateY(-95vh);opacity:0}}
#msg{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none;text-align:center;font:900 clamp(28px,9vw,110px)/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.06em;color:${S2};text-shadow:0 0 ${20 * G}px ${P}}
#msg.sm{font-size:clamp(18px,4.5vw,48px)}#msg span{position:relative;display:block;animation:pop .5s ease-out}
@keyframes pop{from{transform:scale(1.6);opacity:0}}
#msg.glitch span::before,#msg.glitch span::after{content:attr(data-t);position:absolute;inset:0}
#msg.glitch span::before{color:#0ff;animation:g1 .3s steps(2) infinite}#msg.glitch span::after{color:#06f;animation:g2 .25s steps(2) infinite}
@keyframes g1{0%{clip-path:inset(10% 0 60% 0);transform:translate(${-5 * GI}px)}50%{clip-path:inset(55% 0 10% 0);transform:translate(${5 * GI}px)}100%{clip-path:inset(30% 0 35% 0);transform:translate(${-2 * GI}px)}}
@keyframes g2{0%{clip-path:inset(60% 0 10% 0);transform:translate(${5 * GI}px)}50%{clip-path:inset(5% 0 70% 0);transform:translate(${-5 * GI}px)}100%{clip-path:inset(40% 0 30% 0);transform:translate(${2 * GI}px)}}
#fx i{position:fixed;width:6px;height:6px;border-radius:50%;box-shadow:0 0 8px currentColor}
#fx b{position:fixed;width:40px;height:40px;margin:-20px;border:3px solid ${S2};border-radius:50%}
#flash{position:fixed;inset:0;opacity:0;pointer-events:none;z-index:2;background:radial-gradient(circle,#fff,${S2} 45%,${P})}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
<button id="btn" type="button"></button>
<div id="live" role="status" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"></div>
<div id="ov" hidden><div id="dim"></div><div id="scan"></div><div id="fly">${SHIP}<div id="beam"></div></div><div id="msg"></div><div id="fx"></div></div>
<div id="flash"></div>`;
const $ = id => sh.getElementById(id);
const btn = $('btn'), live = $('live'), ov = $('ov'), fly = $('fly'), ship = $('ship'), beam = $('beam'),
      msg = $('msg'), fx = $('fx'), flash = $('flash'), core = ov.querySelector('.core');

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

/* ============ 9. INICIALIZAÇÃO E API PÚBLICA ============ */
btn.addEventListener('click', () => {
  if (busy) return cancel();
  if (isDark()) fadeTo('light'); else reduced() ? fadeTo('dark') : invade();
});
function mount() {
  if (document.getElementById('alien-theme-root')) return;
  document.body.appendChild(host); fly.style.display = 'none'; syncBtn();
}
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', mount) : mount();
window.AlienTheme = {
  version: '1.0.0', config: C,
  activate: () => isDark() ? null : (reduced() ? fadeTo('dark') : invade()),
  deactivate: () => isDark() ? fadeTo('light') : null,
  toggle: () => btn.click(), cancel, isDark
};
})();
