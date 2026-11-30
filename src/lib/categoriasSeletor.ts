export interface CategoriaSeletorFonte {
  id: string;
  categoria: string;
  visivel: boolean;
  ordem: number;
  categoria_pai_id: string | null;
  capa_url?: string | null;
  frase_curta?: string | null;
  ordem_seletor?: number | null;
  mostrar_seletor?: boolean | null;
}

export interface ModeloSeletorFonte {
  id: string;
  preco_base: number;
  imagem_modelo: string | null;
  categorias: string[] | null;
}

export interface CategoriaSeletorItem {
  id: string;
  categoria: string;
  frase: string | null;
  capa: string | null;
  precoMin: number | null;
  precoMinModeloId: string | null;
  qtd: number;
}

/** Monta as categorias do seletor: visíveis, ligadas, ordenadas, com preço mínimo e capa (fallback: 1ª faca com foto). */
export function montarCategoriasSeletor(
  categorias: CategoriaSeletorFonte[],
  modelos: ModeloSeletorFonte[],
): CategoriaSeletorItem[] {
  return categorias
    .filter((c) => c.visivel && c.mostrar_seletor !== false)
    .sort((a, b) => (a.ordem_seletor ?? a.ordem) - (b.ordem_seletor ?? b.ordem) || a.ordem - b.ordem)
    .map((c) => {
      const nomes = new Set([c.categoria, ...categorias.filter((x) => x.categoria_pai_id === c.id).map((x) => x.categoria)]);
      const ms = modelos.filter((m) => (m.categorias || []).some((n) => nomes.has(n)));
      const comPreco = ms.filter((m) => m.preco_base > 0);
      const min = comPreco.reduce<ModeloSeletorFonte | null>((a, m) => (!a || m.preco_base < a.preco_base ? m : a), null);
      return {
        id: c.id,
        categoria: c.categoria,
        frase: c.frase_curta?.trim() || null,
        capa: c.capa_url || ms.find((m) => m.imagem_modelo)?.imagem_modelo || null,
        precoMin: min?.preco_base ?? null,
        precoMinModeloId: min?.id ?? null,
        qtd: ms.length,
      };
    })
    .filter((c) => c.qtd > 0);
}

/**
 * Card "Push Daggers" no seletor. As Push Daggers ficam fora da grade do catálogo
 * (visivel_catalogo = false: são vendidas pelo configurador), então o card não depende dos
 * modelos — o clique leva ao configurador /push-dagger-kaowz (ver onAbrir no CatalogoPublico).
 * Entra logo depois de "Defesa" (ou no início). Se o banco ganhar uma categoria Push Dagger, não duplica.
 */
export function incluirPushDaggers(itens: CategoriaSeletorItem[], capa: string | null): CategoriaSeletorItem[] {
  if (itens.some((c) => /push.?dagger/i.test(c.categoria))) return itens;
  const item: CategoriaSeletorItem = {
    id: 'push-daggers',
    categoria: 'Push Daggers',
    frase: null,
    capa,
    precoMin: null, // o seletor não mostra preço
    precoMinModeloId: null,
    qtd: 1, // não vem dos modelos; só precisa ser > 0
  };
  const iDefesa = itens.findIndex((c) => c.categoria === 'Defesa');
  return [...itens.slice(0, iDefesa + 1), item, ...itens.slice(iDefesa + 1)];
}

/** Distância circular mais curta de i até ativo (negativa = à esquerda). */
export function offsetCircular(i: number, ativo: number, total: number): number {
  if (total <= 0) return 0;
  let d = (((i - ativo) % total) + total) % total;
  if (d > total / 2) d -= total;
  return d;
}
