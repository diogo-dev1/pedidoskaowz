import { test } from 'node:test';
import assert from 'node:assert/strict';
import { medidasModelo } from './medidasLamina';

test('medidas usam vírgula decimal e juntam os dois dados', () => {
  assert.equal(medidasModelo({ comprimento_total: 24.5, area_util_corte: 12 }), '24,5\u00a0cm\u00a0no\u00a0total · fio\u00a012\u00a0cm');
});

test('medida não cadastrada é omitida', () => {
  assert.equal(medidasModelo({ comprimento_total: 125, area_util_corte: null }), '125\u00a0cm\u00a0no\u00a0total');
  assert.equal(medidasModelo({}), '');
});
