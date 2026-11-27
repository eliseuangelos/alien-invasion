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
