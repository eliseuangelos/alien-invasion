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
