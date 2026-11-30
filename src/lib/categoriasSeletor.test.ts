import { test as it, describe } from 'node:test';
import assert from 'node:assert/strict';
import { incluirPushDaggers, montarCategoriasSeletor, offsetCircular } from './categoriasSeletor';

const cats = [
  { id: 'a', categoria: 'Churrasco', visivel: true, ordem: 2, categoria_pai_id: null, ordem_seletor: 1 },
  { id: 'b', categoria: 'Defesa', visivel: true, ordem: 1, categoria_pai_id: null, ordem_seletor: 2 },
  { id: 'c', categoria: 'Oculta', visivel: true, ordem: 3, categoria_pai_id: null, mostrar_seletor: false },
  { id: 'd', categoria: 'Chef', visivel: true, ordem: 4, categoria_pai_id: 'a' },
];
const mods = [
  { id: 'm1', preco_base: 900, imagem_modelo: null, categorias: ['Churrasco'] },
  { id: 'm2', preco_base: 450, imagem_modelo: 'x.png', categorias: ['Chef'] },
  { id: 'm3', preco_base: 700, imagem_modelo: 'd.png', categorias: ['Defesa', 'Oculta'] },
];

describe('montarCategoriasSeletor', () => {
  it('ordena pelo campo do seletor e esconde desligadas', () => {
    assert.deepEqual(montarCategoriasSeletor(cats, mods).map((c) => c.categoria), ['Churrasco', 'Defesa', 'Chef']);
  });
  it('preço "a partir de" é o menor preço incluindo subcategorias', () => {
    const c = montarCategoriasSeletor(cats, mods)[0];
    assert.equal(c.precoMin, 450);
    assert.equal(c.qtd, 2);
  });
  it('sem capa usa a foto da primeira faca', () => {
    assert.equal(montarCategoriasSeletor(cats, mods)[0].capa, 'x.png');
    assert.equal(montarCategoriasSeletor([{ ...cats[0], capa_url: 'capa.png' }], mods)[0].capa, 'capa.png');
  });
});

describe('offsetCircular', () => {
  it('dá a volta pelo lado mais curto', () => {
    assert.equal(offsetCircular(6, 0, 7), -1);
    assert.equal(offsetCircular(1, 6, 7), 2);
  });
});

describe('incluirPushDaggers', () => {
  const itens = montarCategoriasSeletor(cats, mods);

  it('entra logo depois de "Defesa", com a capa do configurador', () => {
    const r = incluirPushDaggers(itens, 'pd.png');
    assert.deepEqual(r.map((c) => c.categoria), ['Churrasco', 'Defesa', 'Push Daggers', 'Chef']);
    assert.equal(r[2].capa, 'pd.png');
  });
  it('não depende dos modelos do catálogo (as Push Daggers ficam fora da grade)', () => {
    assert.equal(incluirPushDaggers(montarCategoriasSeletor(cats, []), null).length, 1);
  });
  it('sem "Defesa" no seletor, entra no início', () => {
    const r = incluirPushDaggers(itens.filter((c) => c.categoria !== 'Defesa'), null);
    assert.equal(r[0].categoria, 'Push Daggers');
  });
  it('não duplica se o banco já tiver uma categoria Push Dagger', () => {
    const comCategoria = [...itens, { id: 'x', categoria: 'Push Dagger', frase: null, capa: null, precoMin: null, precoMinModeloId: null, qtd: 1 }];
    assert.equal(incluirPushDaggers(comCategoria, 'pd.png').filter((c) => /push.?dagger/i.test(c.categoria)).length, 1);
  });
});
