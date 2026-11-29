import { describe, it, expect } from 'vitest';
import { montarCategoriasSeletor, offsetCircular } from './categoriasSeletor';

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
    expect(montarCategoriasSeletor(cats, mods).map((c) => c.categoria)).toEqual(['Churrasco', 'Defesa', 'Chef']);
  });
  it('preço "a partir de" é o menor preço incluindo subcategorias', () => {
    const c = montarCategoriasSeletor(cats, mods)[0];
    expect(c.precoMin).toBe(450);
    expect(c.qtd).toBe(2);
  });
  it('sem capa usa a foto da primeira faca', () => {
    expect(montarCategoriasSeletor(cats, mods)[0].capa).toBe('x.png');
    expect(montarCategoriasSeletor([{ ...cats[0], capa_url: 'capa.png' }], mods)[0].capa).toBe('capa.png');
  });
});

describe('offsetCircular', () => {
  it('dá a volta pelo lado mais curto', () => {
    expect(offsetCircular(6, 0, 7)).toBe(-1);
    expect(offsetCircular(1, 6, 7)).toBe(2);
  });
});
