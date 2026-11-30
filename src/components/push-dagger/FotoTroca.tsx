import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Foto que troca em crossfade: a nova entra por cima da atual e a de baixo só sai depois
 * que a nova terminou de aparecer — nunca passa pelo vazio. O contêiner (position: relative,
 * proporção fixa) reserva o espaço, então nada pula de lugar nem enquanto a foto carrega.
 * Usada na foto do produto, nas miniaturas da barra de montagem e no "Leve a linha completa".
 *
 * Estilos no bloco "Foto" de src/components/push-dagger/estilos.ts (escopo .ck-root).
 */

interface Camada {
  id: number;
  src: string;
  pronta: boolean;
}

interface Props {
  src: string;
  alt: string;
  /** Usada quando a foto não carrega (ex.: URL quebrada no banco). */
  fallback?: string;
  /** A primeira foto também entra em fade quando carregar (para fotos que carregam tarde). */
  entrada?: boolean;
  loading?: 'eager' | 'lazy';
}

const MAX_CAMADAS = 4;
/** Só para navegadores sem element.getAnimations(): espera folgada antes de limpar as de baixo. */
const LIMPEZA_SEM_API_MS = 1200;

/**
 * Nova camada por cima. Com toques muito rápidos, mantém a última foto já visível (e a de
 * baixo dela, caso ainda esteja no fade) e só as mais novas — as intermediárias que nem
 * chegaram a aparecer saem. Assim a área nunca fica vazia, nem em rede lenta.
 */
function empilhar(atual: Camada[], nova: Camada): Camada[] {
  // Nada apareceu ainda (ex.: foto que carrega tarde): não há o que cruzar, a nova substitui.
  if (!atual.some((c) => c.pronta)) return [nova];
  const lista = [...atual, nova];
  if (lista.length <= MAX_CAMADAS) return lista;
  let iVisivel = 0;
  lista.forEach((c, i) => { if (c.pronta) iVisivel = i; });
  const base = lista.slice(Math.max(0, iVisivel - 1), iVisivel + 1);
  const novas = lista.slice(iVisivel + 1);
  return [...base, ...novas.slice(-(MAX_CAMADAS - base.length))];
}

export function FotoTroca({ src, alt, fallback, entrada = false, loading = 'eager' }: Props) {
  const proximoId = useRef(1);
  const imgs = useRef(new Map<number, HTMLImageElement>());
  const [camadas, setCamadas] = useState<Camada[]>([{ id: 0, src, pronta: !entrada }]);

  useEffect(() => {
    setCamadas((atual) =>
      atual[atual.length - 1].src === src ? atual : empilhar(atual, { id: proximoId.current++, src, pronta: false }),
    );
  }, [src]);

  const marcarPronta = (id: number) =>
    setCamadas((atual) => atual.map((c) => (c.id === id ? { ...c, pronta: true } : c)));

  /** A camada de cima terminou de aparecer: as de baixo podem sair. */
  const limparAbaixo = useCallback(
    (id: number) =>
      setCamadas((atual) => {
        const i = atual.findIndex((c) => c.id === id);
        return i > 0 && i === atual.length - 1 ? atual.slice(i) : atual;
      }),
    [],
  );

  /**
   * A de cima ficou pronta: as de baixo só saem quando o fade dela termina de verdade
   * (segue a transição real — celular lento, aba em segundo plano, "reduzir movimento").
   * Sem transição em andamento, ela já está opaca e as de baixo saem na hora.
   */
  const topo = camadas[camadas.length - 1];
  useEffect(() => {
    if (camadas.length < 2 || !topo.pronta) return;
    const img = imgs.current.get(topo.id);
    let cancelado = false;
    const limpar = () => { if (!cancelado) limparAbaixo(topo.id); };
    let t: number | undefined;
    if (img && typeof img.getAnimations === 'function') {
      const fades = img.getAnimations();
      if (fades.length) Promise.all(fades.map((a) => a.finished)).then(limpar, limpar);
      else limpar();
    } else {
      t = window.setTimeout(limpar, LIMPEZA_SEM_API_MS);
    }
    return () => { cancelado = true; window.clearTimeout(t); };
  }, [camadas.length, topo.id, topo.pronta, limparAbaixo]);

  return (
    <div className="foto-troca">
      {camadas.map((c, i) => {
        const doTopo = i === camadas.length - 1;
        return (
          <img
            key={c.id}
            ref={(el) => { if (el) imgs.current.set(c.id, el); else imgs.current.delete(c.id); }}
            src={c.src}
            alt={doTopo ? alt : ''}
            aria-hidden={doTopo ? undefined : true}
            className={`foto-camada ${c.id > 0 || entrada ? 'is-nova' : ''} ${c.pronta ? 'is-pronta' : ''}`}
            loading={loading}
            decoding="async"
            onLoad={(e) => {
              // Garante que o estado "invisível" foi calculado antes de virar "pronta" (senão não há fade).
              void getComputedStyle(e.currentTarget).opacity;
              marcarPronta(c.id);
            }}
            onError={(e) => {
              const img = e.currentTarget;
              if (fallback && !img.src.endsWith(fallback)) img.src = fallback;
              else marcarPronta(c.id); // mostra o texto alternativo em vez de ficar invisível
            }}
          />
        );
      })}
    </div>
  );
}
