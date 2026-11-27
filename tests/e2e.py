"""Testes de ponta a ponta do ALIEN INVASION (Playwright).

Uso:
    pip install playwright && playwright install chromium
    python3 tests/e2e.py chromium            # também aceita: firefox webkit

Cobre: invasão completa na página oficial; página hospedeira difícil (~11.000 px, cabeçalho fixo,
iframe, canvas, Shadow DOM, formulário, conteúdo dinâmico); cancelamento por ESC; movimento reduzido.
Cada linha impressa é um resultado em JSON. Esperado: dark=true, dom_igual=true, erros=[] (e dark=false no teste +ESC).
"""
import threading, http.server, socketserver, os, json, re, time, sys
from playwright.sync_api import sync_playwright
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))   # raiz do projeto
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
socketserver.TCPServer.allow_reuse_address=True
srv=socketserver.TCPServer(('127.0.0.1',8777),H); threading.Thread(target=srv.serve_forever,daemon=True).start()
U='http://127.0.0.1:8777/'
IMG="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='60'%3E%3Crect width='120' height='60' fill='%2390c'/%3E%3C/svg%3E"
SECT=''.join(f'<section class="s"><h2>Seção {i}</h2><p>Parágrafo {i} com <a href="#x">link</a> e <strong>negrito</strong>.</p><img alt="" width="120" height="60" src="{IMG}"><div class="card" style="transform:rotate(1.5deg);overflow:hidden"><h3>Card {i}</h3><button>Ação</button></div><label>Campo <input value="v{i}"></label></section>' for i in range(1,31))
STRESS='''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>stress</title><style>
html{scroll-behavior:smooth}body{margin:0;padding-top:60px;font:16px Arial;background:#fff;color:#222;overflow-x:hidden}
header{position:fixed;top:0;left:0;right:0;height:50px;background:#223;color:#fff;z-index:100;display:flex;gap:12px;align-items:center;padding:0 12px}
.s{padding:30px;min-height:260px;border-bottom:1px solid #ccc}.card{background:#eef;padding:10px;width:240px;transition:all .4s}
button{all:unset;cursor:pointer;background:#06c;color:#fff;padding:6px 12px}</style></head><body>
<header><strong>Fixo</strong><a href="#x" style="color:#8cf">menu</a></header><div id="tick">0</div>
<form><input id="i1" value="manter"><textarea id="t1">texto longo</textarea><select id="se"><option>a</option><option selected>b</option></select><input id="c1" type="checkbox" checked></form>
<iframe srcdoc="<p>dentro do iframe</p>" width="300" height="60"></iframe><canvas width="200" height="40"></canvas><video width="200" height="60"></video>
<x-c></x-c><table><tr><td>célula</td><td>outra</td></tr></table><details open><summary>detalhes</summary>conteúdo</details>'''+SECT+'''<footer style="padding:30px">rodapé solto</footer>
<script>customElements.define('x-c',class extends HTMLElement{constructor(){super();this.attachShadow({mode:'open'}).innerHTML='<p>texto no shadow</p>'}});setInterval(()=>{document.getElementById('tick').textContent=Date.now()%1000},150);window.AlienThemeConfig={animationSpeed:3}</script>
<script src="js/alien-theme.js" defer></script></body></html>'''
SNAP="()=>{const c=document.body.cloneNode(true);c.querySelector('#alien-theme-root')?.remove();const t=c.querySelector('#tick');if(t)t.textContent='';return c.outerHTML}"
OVH="()=>document.getElementById('alien-theme-root').shadowRoot.getElementById('ov').hidden"
DONE="()=>{try{return AlienTheme.isDark()&&document.getElementById('alien-theme-root').shadowRoot.getElementById('ov').hidden}catch(e){return false}}"
STATE="()=>({dark:AlienTheme.isDark(),hidden:("+OVH+")(),anims:document.getAnimations().filter(a=>a.effect&&a.effect.target&&a.effect.target.getRootNode()===document&&a.constructor.name==='Animation').length,y:Math.round(scrollY),vals:[document.getElementById('i1')?.value,document.getElementById('t1')?.value,document.getElementById('se')?.value,document.getElementById('c1')?.checked]})"
def strip(route):
    t=open('index.html',encoding='utf-8').read(); route.fulfill(body=re.sub(r'window\.AlienThemeConfig = \{.*?\};','',t),content_type='text/html')
def mk(b,viewport=(1100,700)):
    pg=b.new_page(viewport={'width':viewport[0],'height':viewport[1]}); pg.errs=[]
    pg.on('pageerror',lambda e: pg.errs.append(str(e))); pg.on('console',lambda m: pg.errs.append(m.text) if m.type=='error' else None); return pg
def index_run(b,name):
    pg=mk(b); pg.route('**/index.html',strip); pg.add_init_script("window.AlienThemeConfig={animationSpeed:3}")
    pg.goto(U+'index.html'); pg.wait_for_timeout(800); a=pg.evaluate(SNAP); t0=time.time(); pg.locator('#go').click()
    try: pg.wait_for_function(DONE,timeout=90000)
    except Exception: pg.errs.append('TIMEOUT')
    pg.wait_for_timeout(500); r={'b':name,'teste':'index','secs':round(time.time()-t0,1),'dark':pg.evaluate('AlienTheme.isDark()'),'dom_igual':pg.evaluate(SNAP)==a,'erros':pg.errs}; pg.close(); return r
def stress(b,name,esc):
    pg=mk(b); pg.route('**/stress.html',lambda r: r.fulfill(body=STRESS,content_type='text/html')); pg.goto(U+'stress.html'); pg.wait_for_timeout(700)
    pg.fill('#i1','editado'); pg.evaluate("document.getElementById('c1').checked=false;scrollTo({top:300,behavior:'instant'})"); pg.wait_for_timeout(300)
    a=pg.evaluate(SNAP); y0=pg.evaluate('scrollY'); h=pg.evaluate('document.documentElement.scrollHeight'); pg.evaluate('void AlienTheme.activate()'); t0=time.time()
    if esc: pg.wait_for_timeout(6000); pg.keyboard.press('Escape'); pg.wait_for_timeout(1500)
    else:
        try: pg.wait_for_function(DONE,timeout=120000)
        except Exception: pg.errs.append('TIMEOUT')
        pg.wait_for_timeout(700)
    s=pg.evaluate(STATE); r={'b':name,'teste':'stress'+('+ESC' if esc else ''),'altura':h,'secs':round(time.time()-t0,1),'dark':s['dark'],'overlay_oculto':s['hidden'],'anims':s['anims'],'y':f"{y0}->{s['y']}",'valores':s['vals'],'dom_igual':pg.evaluate(SNAP)==a,'erros':pg.errs}; pg.close(); return r
def reduced(b):
    cx=b.new_context(reduced_motion='reduce',viewport={'width':1100,'height':700}); pg=cx.new_page(); pg.route('**/index.html',strip); pg.goto(U+'index.html'); pg.wait_for_timeout(600)
    pg.evaluate('void AlienTheme.activate()'); vis=False
    for _ in range(12): pg.wait_for_timeout(150); vis|=not pg.evaluate(OVH)
    r={'teste':'movimento reduzido','dark':pg.evaluate('AlienTheme.isDark()'),'overlay_visto':vis}; cx.close(); return r
with sync_playwright() as p:
    for name in sys.argv[1:]:
        try: b=getattr(p,name).launch()
        except Exception as e: print(name,'indisponível:',str(e).split('\n')[0][:100]); continue
        for f in ([lambda: index_run(b,name), lambda: stress(b,name,False)]+([lambda: stress(b,name,True), lambda: reduced(b)] if name=='chromium' else [])):
            try: print(json.dumps(f(),ensure_ascii=False),flush=True)
            except Exception as e: print('FALHA',name,repr(e)[:200],flush=True)
        b.close()
