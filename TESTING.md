# Checklist de testes

## Automatizado (Playwright)

```bash
pip install playwright && playwright install chromium
python3 tests/e2e.py chromium      # também aceita firefox e webkit
```

Esperado: `dark: true`, `dom_igual: true`, `anims: 0` e `erros: []` em cada linha (no teste `stress+ESC`, `dark: false`).

## Manual

**Botão e ativação**
- [ ] O ícone alienígena aparece no canto, com brilho discreto, e reage ao passar o mouse.
- [ ] O clique mostra "SINAL EXTRATERRESTRE DETECTADO" e a nave entra; o raio liga e o céu escurece.
- [ ] A nave percorre a página inteira, de cima para baixo, e a rolagem a acompanha.
- [ ] Todo o conteúdo (inclusive rótulos e rodapé) é abduzido e a página parece vazia.
- [ ] Surgem "SOBRECARGA" (com glitch) e as mensagens secundárias, depois a explosão com flash e partículas.
- [ ] O conteúdo reaparece, o tema escuro está aplicado e a rolagem volta ao ponto inicial.

**Integridade e controle**
- [ ] Valores de campos, caixas de seleção e `select` continuam como estavam.
- [ ] ESC (ou clicar no botão) durante a sequência cancela e restaura tudo.
- [ ] O sol volta ao tema claro. Ao recarregar, a última escolha é mantida (`persist: true`).
- [ ] Com `persist: false` nada é gravado. Com `defaultTheme: "dark"` a página já abre escura.
- [ ] Com movimento reduzido ativado no sistema, a troca é direta, sem a sequência.

**Acessibilidade e responsividade**
- [ ] Tab chega ao botão, Enter/Espaço ativam, o foco é visível e o status é anunciado.
- [ ] Em 390 px não há rolagem horizontal e o botão fica visível e clicável.

**Builder e incorporação**
- [ ] Cada controle atualiza a pré-visualização sem rodar a animação.
- [ ] GERAR CÓDIGO, COPIAR CÓDIGO, EXPORTAR CONFIGURAÇÃO JSON e RESTAURAR PADRÃO funcionam.
- [ ] O código gerado, colado em um HTML de outro domínio, funciona; `exclude` preserva os seletores indicados.
