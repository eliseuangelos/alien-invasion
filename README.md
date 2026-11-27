# 👽 ALIEN INVASION — The Alien Theme Experience

Um alternador de tema para qualquer página web, com uma ativação cinematográfica: um sinal extraterrestre é detectado, uma nave percorre a página abduzindo cada elemento, entra em sobrecarga, explode, e o site volta transformado em um ambiente escuro, neon e futurista. Um clique no sol devolve o tema original.

100% HTML, CSS e JavaScript puro. Sem backend, sem dependências, pronto para o GitHub Pages.

## Funcionalidades

- Botão flutuante criado automaticamente, isolado em **Shadow DOM** (alien no tema claro, sol no escuro).
- Sequência completa: alerta com glitch → chegada da nave (SVG) → raio de abdução com partículas → abdução de cima para baixo com rolagem automática → `SOBRECARGA` → explosão → materialização do conteúdo.
- **Nada é removido do DOM**: os próprios elementos são animados (Web Animations API) e as animações são canceladas ao final. Valores de formulários e estados são preservados.
- Tema escuro por variáveis CSS (`--alien-bg`, `--alien-primary`, …), aplicado por `<html data-alien-theme="dark">`.
- Persistência em `localStorage` (opcional), por origem e por `storageKey`.
- **ESC** cancela a invasão e devolve a página a um estado consistente; erros também disparam a limpeza.
- Suporte a `prefers-reduced-motion` (troca direta, sem a sequência).
- Sons opcionais (WebAudio), desligados por padrão.
- **Alien Theme Builder** (`builder.html`): personalização com pré-visualização em tempo real e exportação de código e JSON.

## Estrutura

```
alien-invasion/
├── index.html          # página oficial: apresentação e demonstração
├── builder.html        # Alien Theme Builder
├── LICENSE
├── TESTING.md          # checklist de testes
├── README.md
├── css/
│   ├── demo.css        # estilos da página oficial
│   └── builder.css     # estilos do construtor
├── js/
│   ├── alien-theme.js  # BIBLIOTECA em arquivo único: é o que você incorpora nos sites
│   ├── alien-builder.js
│   └── demo.js         # estrelas do hero e botão de copiar
├── src/                # código-fonte modular da biblioteca (config, storage, tema, nave, efeitos, abdução, restauração, sequência, API)
├── tools/build.js      # gera js/alien-theme.js a partir de src/
├── tests/e2e.py        # testes automatizados (Playwright)
└── assets/icons/alien.svg
```

## Desenvolvimento

O tema escuro é gerado em tempo de execução a partir da configuração, por isso o CSS do tema vive em `src/03-alien-theme-style.js`, e não em um `.css` estático. Ao editar qualquer arquivo de `src/`, regenere a biblioteca (Node 14+, sem dependências):

```bash
node tools/build.js
```

Os módulos são concatenados em um único `js/alien-theme.js`, para que a incorporação continue sendo uma só tag `<script>`.

## Como testar localmente

```bash
cd alien-invasion
python3 -m http.server 8000
# abra http://localhost:8000
```

Checklist manual e testes automatizados: veja [`TESTING.md`](TESTING.md).

## Publicar no GitHub Pages

1. Crie um repositório (ex.: `alien-invasion`) e envie estes arquivos.
2. Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. Acesse `https://SEU-USUARIO.github.io/alien-invasion/`.

## Incorporar em outro site

```html
<script>
  window.AlienThemeConfig = {
    primaryColor: "#00AFFF",
    position: "bottom-right",
    soundEnabled: false
  };
</script>
<script src="https://SEU-USUARIO.github.io/alien-invasion/js/alien-theme.js" defer></script>
```

A configuração deve vir **antes** do script. Use o Builder para gerar o bloco completo.

## Opções de configuração

| Opção | Padrão | Descrição |
|---|---|---|
| `primaryColor`, `secondaryColor` | `#00AFFF`, `#00F0FF` | Cor principal e cor das luzes/raio |
| `backgroundColor`, `surfaceColor`, `textColor` | `#000000`, `#050b18`, `#dbe9ff` | Fundo, cards e textos |
| `glow` | `1` | Intensidade do brilho |
| `animationSpeed` | `1` | Velocidade geral (0.25–3) |
| `alertTime`, `overloadTime`, `explosionTime` | `1600`, `1300`, `1000` | Durações em ms |
| `shipScale`, `particles` | `1`, `36` | Tamanho da nave e partículas (`0` desliga) |
| `glitch`, `explosion`, `soundEnabled` | `true`, `true`, `false` | Efeitos |
| `entrySpeed`, `travelSpeed`, `abductionSpeed` | `1` | Velocidade de entrada, deslocamento e abdução |
| `engineGlow`, `beamIntensity`, `glitchIntensity` | `1` | Intensidade dos motores, do raio e do glitch |
| `restoreEffect` | `materialize` | `materialize`, `fade`, `rise` ou `scan` |
| `pulse`, `energy`, `shake` | `true` | Luzes pulsantes, efeitos de energia e vibração da nave |
| `iconStyle`, `returnIcon` | `classic`, `sun` | `classic`/`round`/`ufo` e `sun`/`sun-outline`/`half` |
| `buttonColor`, `buttonGlow` | cor principal, `glow` | Cor e brilho próprios do botão |
| `position`, `size`, `offset`, `shape` | `bottom-right`, `56`, `20`, `circle` | Botão flutuante |
| `persist`, `storageKey`, `defaultTheme` | `true`, `alien-theme`, `light` | Persistência e tema inicial |
| `respectReducedMotion` | `true` | Respeita `prefers-reduced-motion` |
| `exclude` | `[]` | Seletores CSS que não devem ser abduzidos nem estilizados |
| `texts` | ver código | `alert`, `overload`, `extra[]` |

API: `AlienTheme.activate()`, `.deactivate()`, `.toggle()`, `.cancel()`, `.isDark()`. Evento: `alien-theme-change` (`detail`: `"dark"` ou `"light"`).

## Acessibilidade

Botão com `aria-label` e `aria-pressed`, foco visível, região `aria-live` para status, operação por teclado e cancelamento com ESC.

## Compatibilidade

Navegadores modernos com Shadow DOM, Web Animations API e `:where()/:is()` (Chrome, Edge, Firefox e Safari atuais).

## Limitações conhecidas

- Contêineres sem conteúdo próprio (fundos, bordas) permanecem visíveis durante a abdução; só o conteúdo é capturado.
- Elementos dentro de `overflow: hidden` podem ser recortados enquanto voam.
- Em sites com CSS muito específico, use `exclude` e variáveis `--alien-*` para ajustar o tema.

## Sugestões para o repositório

**Descrição:** Alternador de tema web com abdução alienígena cinematográfica, construtor visual e exportação de código. JavaScript puro.

**Topics:** `theme-switcher`, `dark-mode`, `vanilla-javascript`, `css-animation`, `web-animations-api`, `shadow-dom`, `github-pages`, `sci-fi`, `ui-effects`, `alien`

## Licença

MIT — veja o arquivo `LICENSE`.

## Créditos

Desenvolvido por **Eliseu Fernandes Laurindo** — [eliseuangelos.github.io](https://eliseuangelos.github.io/) · [GitHub](https://github.com/eliseuangelos)
