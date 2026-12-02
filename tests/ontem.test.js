import { test } from 'node:test';
import assert from 'node:assert/strict';
import { perguntarSeEOntem } from '../js/calc.js';

// horários em UTC; São Paulo = UTC-3
const manha = new Date('2026-12-02T10:14:00Z'); // 07:14 em SP
const tarde = new Date('2026-12-02T18:30:00Z'); // 15:30 em SP
const base = [{ data: '2026-11-30', km: 80961 }];

test('de manhã, sem km de ontem nem de hoje: pergunta pelo dia de ontem', () => {
  assert.equal(perguntarSeEOntem(base, manha), '2026-12-01');
});

test('à tarde não pergunta', () => {
  assert.equal(perguntarSeEOntem(base, tarde), null);
});

test('se ontem já tem km, não pergunta', () => {
  assert.equal(perguntarSeEOntem([...base, { data: '2026-12-01', km: 81003 }], manha), null);
});

test('se hoje já tem km (está corrigindo), não pergunta', () => {
  assert.equal(perguntarSeEOntem([...base, { data: '2026-12-02', km: 81010 }], manha), null);
});

test('sem nenhuma leitura (primeira vez), não pergunta', () => {
  assert.equal(perguntarSeEOntem([], manha), null);
});

test('11:59 ainda pergunta, 12:00 já não', () => {
  assert.equal(perguntarSeEOntem(base, new Date('2026-12-02T14:59:00Z')), '2026-12-01');
  assert.equal(perguntarSeEOntem(base, new Date('2026-12-02T15:00:00Z')), null);
});
