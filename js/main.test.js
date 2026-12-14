// Rodar com: node js/main.test.js
// Lê os horários direto do index.html, então também pega erro nos data-*.
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ler = (arquivo) => fs.readFileSync(path.join(__dirname, arquivo), 'utf8');
const faixas = [...ler('../index.html').matchAll(/data-dias="(.+?)" data-abre="(\d+)" data-fecha="(\d+)"/g)]
  .map(([, dias, abre, fecha]) => ({ dias, abre, fecha }));
assert.strictEqual(faixas.length, 2);

// document vazio: o main.js carrega sem navegador e as funções ficam no contexto.
const contexto = vm.createContext({ document: { querySelector: () => null, querySelectorAll: () => [] } });
vm.runInContext(ler('main.js'), contexto);

// Horários de Betim (-03:00). 15/12/2026 é terça-feira.
const casos = [
  ['2026-12-15T08:59', false],
  ['2026-12-15T09:00', true],
  ['2026-12-18T19:59', true],  // sexta
  ['2026-12-18T20:00', false],
  ['2026-12-19T07:59', false], // sábado
  ['2026-12-19T08:00', true],
  ['2026-12-19T17:00', false],
  ['2026-12-20T10:00', false], // domingo
  ['2026-12-21T10:00', false], // segunda
  ['2026-12-16T00:30', false], // meia-noite
];
for (const [data, esperado] of casos) {
  assert.strictEqual(contexto.estaAberto(faixas, new Date(`${data}:00-03:00`)), esperado, data);
}
console.log(`${casos.length} casos ok`);
