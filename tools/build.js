#!/usr/bin/env node
/* Gera js/alien-theme.js (arquivo único para incorporar nos sites) a partir dos módulos de src/.
   Uso: node tools/build.js   (Node 14+, sem dependências) */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), src = path.join(root, 'src');
const parts = fs.readdirSync(src).filter(f => /^\d+-.*\.js$/.test(f)).sort();
const head = fs.readFileSync(path.join(src, 'header.txt'), 'utf8');
const body = parts.map(f => fs.readFileSync(path.join(src, f), 'utf8').replace(/\s+$/, '')).join('\n\n');
const out = head + body + '\n})();\n';
fs.writeFileSync(path.join(root, 'js', 'alien-theme.js'), out);
console.log('js/alien-theme.js gerado a partir de ' + parts.length + ' módulos (' + out.length + ' caracteres)');
