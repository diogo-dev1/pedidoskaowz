import type * as React from 'react';

/**
 * Padrão visual do catálogo público. O card de referência é o do seletor de categorias:
 * cantos arredondados, borda fina e faixa laranja só em cima.
 */
export const CARD = 'relative overflow-hidden rounded-[10px] border border-zinc-700 bg-zinc-800';

/** Painéis de filtro: mesma superfície do card, sem a faixa. */
export const PAINEL = 'rounded-[10px] border border-zinc-700 bg-zinc-800';

/** Botões: 12px de canto; 48px nas ações principais, 44px nas compactas. */
/** Resposta ao toque: o botão afunda um pouco; sem movimento para quem pede menos movimento. */
const TOQUE =
  'transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:active:scale-100';
export const BOTAO = `h-12 rounded-xl text-sm font-semibold ${TOQUE}`;
export const BOTAO_COMPACTO = `h-11 rounded-xl text-sm font-semibold ${TOQUE}`;
/** Card inteiro tocável. */
export const CARD_TOQUE =
  'transition-[transform,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] motion-reduce:active:scale-100';
/** Atraso da entrada em cascata: 40ms por item, no máximo 280ms. */
export const atrasoCascata = (indice: number) => ({ '--atraso': `${Math.min(indice, 7) * 40}ms` }) as React.CSSProperties;
export const BOTAO_PRIMARIO = 'bg-accent text-zinc-950 hover:bg-accent/90';

export function FaixaCard() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-transparent via-accent/50 to-accent"
    />
  );
}

/** Tipografia: Bebas Neue só nos títulos; o resto em Inter. Nada abaixo de 11px. */
export const TITULO_PAGINA = 'font-bebas text-[32px] font-normal leading-none tracking-wide text-white md:text-[40px]';
export const TITULO_PRODUTO = 'break-words font-bebas text-[34px] font-normal leading-none tracking-wide text-white [text-wrap:balance] md:text-5xl';
export const NOME_CARD = 'text-[15px] font-semibold leading-snug text-white';
export const TITULO_PAINEL = 'text-sm font-semibold';
export const APOIO = 'text-[13px] leading-snug text-zinc-400';
export const PRECO_CARD = 'text-lg font-bold tabular-nums text-accent md:text-xl';
