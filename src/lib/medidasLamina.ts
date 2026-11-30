/** "17,1 cm" */
// espaços inseparáveis: a linha só quebra entre uma medida e outra
export const centimetros = (n: number) => `${n.toLocaleString('pt-BR')}\u00a0cm`;

/** Linha de dados reais do modelo: "24,5 cm no total · fio 12 cm". Vazio quando não há medida. */
export function medidasModelo(
  m: { comprimento_total?: number | null; area_util_corte?: number | null },
  lang: 'pt' | 'en' = 'pt',
) {
  const cm = (n: number) => (lang === 'en' ? `${n}\u00a0cm` : centimetros(n));
  const partes: string[] = [];
  if (m.comprimento_total) partes.push(`${cm(m.comprimento_total)}\u00a0${lang === 'en' ? 'overall' : 'no\u00a0total'}`);
  if (m.area_util_corte) partes.push(`${lang === 'en' ? 'edge' : 'fio'}\u00a0${cm(m.area_util_corte)}`);
  return partes.join(' · ');
}
