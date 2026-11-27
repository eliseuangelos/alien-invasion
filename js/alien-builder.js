'use strict';
const $ = id => document.getElementById(id);
const own = new URL('js/alien-theme.js', location.href);          // script usado na pré-visualização
const KEYS = ['primaryColor','secondaryColor','backgroundColor','surfaceColor','textColor','glow','shipScale','explosionTime','animationSpeed','alertTime','overloadTime','particles','position','size','offset','shape','soundEnabled','glitch','explosion','persist','respectReducedMotion','defaultTheme','entrySpeed','travelSpeed','abductionSpeed','engineGlow','beamIntensity','glitchIntensity','restoreEffect','pulse','energy','shake','iconStyle','returnIcon','buttonGlow'];
const DEF = { themeName:'alien-theme', primaryColor:'#00AFFF', secondaryColor:'#00F0FF', backgroundColor:'#000000', surfaceColor:'#050b18', textColor:'#dbe9ff',
  glow:1, shipScale:1, explosionTime:1000, animationSpeed:1, alertTime:1600, overloadTime:1300, particles:36,
  alert:'SINAL EXTRATERRESTRE DETECTADO', overload:'SOBRECARGA', e0:'ENERGIA CRÍTICA', e1:'SISTEMA INSTÁVEL', e2:'FALHA NO NÚCLEO',
  position:'bottom-right', size:56, offset:20, shape:'circle', soundEnabled:false, glitch:true, explosion:true, persist:true,
  respectReducedMotion:true, defaultTheme:'light', exclude:'', entrySpeed:1, travelSpeed:1, abductionSpeed:1, engineGlow:1, beamIntensity:1, glitchIntensity:1, restoreEffect:'materialize', pulse:true, energy:true, shake:true, iconStyle:'classic', returnIcon:'sun', buttonColor:'#00AFFF', buttonGlow:1 };
let cfg = { ...DEF }, dark = false, timer;

/* Esquema dos controles: [chave, rótulo, tipo, ...parâmetros] */
const S = [
 ['Identidade visual', [['themeName','Nome do tema (chave de persistência)','text'],['primaryColor','Cor principal','color'],['secondaryColor','Cor secundária e das luzes','color'],['backgroundColor','Cor de fundo','color'],['surfaceColor','Cor dos cards','color'],['textColor','Cor dos textos','color'],['glow','Intensidade do brilho','range',0,2.5,.1]]],
 ['Espaçonave e explosão', [['shipScale','Tamanho da nave','range',.5,1.6,.05],['entrySpeed','Velocidade de entrada','range',.5,3,.1],['travelSpeed','Velocidade de deslocamento','range',.5,3,.1],['engineGlow','Intensidade dos motores','range',0,2,.1],['beamIntensity','Intensidade do raio de abdução','range',.2,2,.1],['explosionTime','Duração da explosão (ms)','range',500,3000,100]]],
 ['Animação', [['animationSpeed','Velocidade geral','range',.5,2.5,.1],['alertTime','Tempo de alerta inicial (ms)','range',600,4000,100],['overloadTime','Tempo de sobrecarga (ms)','range',600,4000,100],['particles','Partículas (0 = desligadas)','range',0,80,2],['abductionSpeed','Velocidade de abdução','range',.5,3,.1],['glitchIntensity','Intensidade do glitch','range',0,2.5,.1],['restoreEffect','Efeito de restauração','select',[['materialize','Materialização'],['fade','Aparecer (fade)'],['rise','Subida'],['scan','Reconstrução digital']]]]],
 ['Textos', [['alert','Alerta inicial','text'],['overload','Sobrecarga','text'],['e0','Mensagem extra 1','text'],['e1','Mensagem extra 2','text'],['e2','Mensagem extra 3','text']]],
 ['Botão flutuante', [['buttonColor','Cor do botão','color'],['buttonGlow','Brilho do botão','range',.2,2.5,.1],['iconStyle','Estilo do ícone alienígena','select',[['classic','Clássico'],['round','Arredondado'],['ufo','Nave']]],['returnIcon','Ícone de retorno ao claro','select',[['sun','Sol'],['sun-outline','Sol vazado'],['half','Contraste']]],['position','Posição','select',[['top-left','Superior esquerdo'],['top-right','Superior direito'],['bottom-left','Inferior esquerdo'],['bottom-right','Inferior direito']]],['size','Tamanho (px)','range',36,96,2],['offset','Distância das bordas (px)','range',0,80,2],['shape','Formato','select',[['circle','Círculo'],['rounded','Arredondado'],['square','Quadrado']]]]],
 ['Efeitos e comportamento', [['soundEnabled','Efeitos sonoros','checkbox'],['glitch','Glitch','checkbox'],['pulse','Luzes pulsantes','checkbox'],['energy','Efeitos de energia','checkbox'],['shake','Vibração da nave','checkbox'],['explosion','Explosão','checkbox'],['persist','Lembrar a escolha do visitante','checkbox'],['respectReducedMotion','Respeitar movimento reduzido','checkbox'],['defaultTheme','Tema inicial','select',[['light','Claro (original)'],['dark','Alienígena']]],['exclude','Seletores a ignorar (um por linha)','textarea']]]
];

function render() {
  const p = $('panel'); p.textContent = '';
  S.forEach(([title, items], n) => {
    const d = document.createElement('details'), sm = document.createElement('summary');
    d.open = n < 2; sm.textContent = title; d.append(sm);
    items.forEach(([k, l, t, a, b, c]) => {
      const lab = document.createElement('label'), sp = document.createElement('span');
      sp.textContent = l;
      const i = document.createElement(t === 'select' ? 'select' : t === 'textarea' ? 'textarea' : 'input');
      if (t === 'select') a.forEach(([v, name]) => i.add(new Option(name, v)));
      else if (t === 'textarea') { i.rows = 2; i.placeholder = '.nao-mexer, #mapa'; }
      else { i.type = t; if (t === 'range') { i.min = a; i.max = b; i.step = c; } }
      i.id = 'f-' + k;
      if (t === 'checkbox') i.checked = cfg[k]; else i.value = cfg[k];
      const o = t === 'range' ? document.createElement('output') : null;
      if (o) o.textContent = cfg[k];
      i.addEventListener('input', () => {
        const v = t === 'checkbox' ? i.checked : t === 'range' ? +i.value : i.value;
        const FOLLOW = { primaryColor: 'buttonColor', glow: 'buttonGlow' };   // o botão acompanha a cor/brilho principal até ser ajustado
        if (FOLLOW[k] && cfg[FOLLOW[k]] === cfg[k]) { cfg[FOLLOW[k]] = v; const f = $('f-' + FOLLOW[k]); f.value = v; const fo = f.parentNode.querySelector('output'); if (fo) fo.textContent = v; }
        cfg[k] = v; if (o) o.textContent = v; changed(k, v);
      });
      if (t === 'checkbox') { lab.className = 'chk'; lab.append(i, sp); } else lab.append(sp, i, ...(o ? [o] : []));
      d.append(lab);
    });
    p.append(d);
  });
}

/* Configuração real lida por alien-theme.js */
const slug = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'alien-theme';
function lib(preview) {
  const o = {}; KEYS.forEach(k => o[k] = cfg[k]);
  o.texts = { alert: cfg.alert, overload: cfg.overload, extra: [cfg.e0, cfg.e1, cfg.e2].filter(Boolean) };
  o.exclude = cfg.exclude.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
  o.storageKey = slug(cfg.themeName);
  if (cfg.buttonGlow === cfg.glow) delete o.buttonGlow;
  if (cfg.buttonColor.toLowerCase() !== cfg.primaryColor.toLowerCase()) o.buttonColor = cfg.buttonColor;
  if (preview) { o.persist = false; o.defaultTheme = dark ? 'dark' : 'light'; }
  return o;
}
const ser = o => JSON.stringify(o, null, 2).replace(/</g, '\\u003c');

/* Site de demonstração exibido na pré-visualização */
const site = c => `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
body{margin:0;font:16px/1.6 Georgia,serif;color:#1d2433;background:#f6f8fc}
header,section,footer{max-width:820px;margin:auto;padding:40px 18px}
header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d5dbe8;padding:16px 18px}
nav a{margin-left:14px;color:#0a5fd0}h1{font-size:2.4rem;margin:.3em 0}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
.card{background:#fff;border:1px solid #d5dbe8;border-radius:10px;padding:14px}
.card svg{width:100%;height:70px;background:#e3ecfb;border-radius:6px}
.btn{font:inherit;padding:8px 16px;background:#0a5fd0;color:#fff;border:1px solid #0a5fd0;border-radius:6px}
input,textarea{font:inherit;padding:6px;border:1px solid #b8c2d6;border-radius:6px;display:block;margin:6px 0;width:100%}
footer{border-top:1px solid #d5dbe8;font-size:14px}</style></head><body>
<header><strong>MeuSite</strong><nav><a href="#a">Início</a><a href="#b">Serviços</a><a href="#c">Contato</a></nav></header>
<section id="a"><h1>Bem-vindo ao seu site</h1><h3>Um subtítulo de exemplo</h3><p>Este é um site fictício para visualizar o tema alienígena. Os textos, imagens, cards e formulários abaixo serão abduzidos e depois restaurados.</p><button class="btn">Saiba mais</button></section>
<section id="b"><h2>Serviços</h2><div class="g">
<article class="card"><svg viewBox="0 0 200 70"><circle cx="100" cy="35" r="22" fill="#0a5fd0"/></svg><h3>Design</h3><p>Interfaces claras e consistentes.</p></article>
<article class="card"><svg viewBox="0 0 200 70"><rect x="65" y="14" width="70" height="42" rx="8" fill="#00afff"/></svg><h3>Código</h3><p>Páginas rápidas e acessíveis.</p></article>
<article class="card"><svg viewBox="0 0 200 70"><path d="M60 58l40-44 40 44z" fill="#1d2433"/></svg><h3>Suporte</h3><p>Ajuda quando você precisar.</p></article></div>
<p>Mais um parágrafo para dar altura à página e exercitar a rolagem da nave.</p></section>
<section id="c"><h2>Contato</h2><form onsubmit="return false"><input placeholder="Nome"><input placeholder="E-mail"><textarea rows="3" placeholder="Mensagem"></textarea><button class="btn">Enviar</button></form></section>
<footer>© 2026 MeuSite</footer>
<script>window.AlienThemeConfig=${ser(c)}<\/script><script src="${own.href}"><\/script></body></html>`;

function preview(force) {
  if (force === undefined) { try { dark = !!$('pv').contentWindow.AlienTheme.isDark(); } catch (_) {} } else dark = force;
  $('pv').srcdoc = site(lib(true));                              // só recarrega; não dispara a animação
}
const changed = (k, v) => {
  clearTimeout(timer);
  timer = setTimeout(() => { preview(k === 'defaultTheme' ? v === 'dark' : undefined); if (!$('out').hidden) gen(); }, 180);
};
const st = m => { $('st').textContent = m; };

/* Geração, cópia e exportação */
const code = () => `<script>\n  window.AlienThemeConfig = ${ser(lib(false)).replace(/\n/g, '\n  ')};\n<\/script>\n<script src="${$('src').value.trim().replace(/"/g, '&quot;')}" defer><\/script>`;
function gen() { $('code').textContent = code(); $('out').hidden = false; }
async function copy() {
  gen(); const t = $('code').textContent;
  try { await navigator.clipboard.writeText(t); st('Código copiado.'); }
  catch (_) {
    const r = document.createRange(); r.selectNodeContents($('code')); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    st(document.execCommand && document.execCommand('copy') ? 'Código copiado.' : 'Código selecionado: use Ctrl+C para copiar.');
  }
}
function download() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(lib(false), null, 2)], { type: 'application/json' }));
  a.download = 'alien-theme-config.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  st('Configuração JSON exportada.');
}
function test(fn) {
  try { const w = $('pv').contentWindow; w.AlienTheme[fn](); w.focus(); st(fn === 'activate' ? 'Invasão iniciada. Pressione ESC para cancelar.' : 'Voltando ao tema claro.'); }
  catch (_) { st('A pré-visualização ainda está carregando. Tente de novo.'); }
}

$('gen').onclick = () => { gen(); $('out').scrollIntoView(); };
$('copy').onclick = copy; $('json').onclick = download;
$('tInv').onclick = () => test('activate'); $('tLight').onclick = () => test('deactivate');
$('reset').onclick = () => { cfg = { ...DEF }; render(); preview(false); if (!$('out').hidden) gen(); st('Configurações padrão restauradas.'); };
$('src').value = /github\.io$/.test(location.hostname) ? own.href : 'https://SEU-USUARIO.github.io/alien-invasion/js/alien-theme.js';
$('src').addEventListener('input', () => { if (!$('out').hidden) gen(); });
render(); preview(cfg.defaultTheme === 'dark');
