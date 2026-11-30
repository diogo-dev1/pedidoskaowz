import { useEffect } from 'react';

/** Título e descrição da aba enquanto a página está aberta; restaura ao sair. */
export function useMetadadosPagina(titulo: string, descricao: string) {
  useEffect(() => {
    const tituloAnterior = document.title;
    const meta = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
    const descricaoAnterior = meta?.getAttribute('content');
    document.title = titulo;
    meta?.setAttribute('content', descricao);
    return () => {
      document.title = tituloAnterior;
      if (descricaoAnterior) meta?.setAttribute('content', descricaoAnterior);
    };
  }, [titulo, descricao]);
}
