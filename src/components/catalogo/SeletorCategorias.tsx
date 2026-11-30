import { useCallback, useEffect, useRef, useState } from 'react';
import { BOTAO_COMPACTO, BOTAO_PRIMARIO, FaixaCard } from '@/components/catalogo/estilo';
import { ImagemSuave } from '@/components/catalogo/ImagemSuave';
import type { CategoriaSeletorItem } from '@/lib/categoriasSeletor';

/**
 * Seletor de categorias (coverflow) — versão aprovada pelo Diogo em 29/11/2026.
 * Layout (cards 3:4, ordem dos blocos, fundo) ajustado a pedido em 29/11/2026.
 * NÃO alterar tempos, curvas, tamanhos nem cores sem pedido explícito.
 */
interface Props {
  itens: CategoriaSeletorItem[];
  rotulo: (cat: string) => string;
  onAbrir: (item: CategoriaSeletorItem) => void;
  onVerTodas: () => void;
  textoChamada?: string;     // "ESCOLHA SUA LINHA"
  textoVerTodas?: string;    // "Ver todas as lâminas"
  textoVerModelos?: string;  // "Ver modelos →"
  textoLinha?: string;       // "LINHA KAOWZ"
}

const pad = (n: number) => String(n).padStart(2, '0');
const mod = (n: number, m: number) => ((n % m) + m) % m;
/** Largura do card: 65% da tela no celular (máx. 300px); 320px no desktop. */
const larguraCard = (tela: number) => (tela >= 768 ? 320 : Math.min(tela * 0.65, 300));

export function SeletorCategorias({
  itens, rotulo, onAbrir, onVerTodas,
  textoChamada = 'ESCOLHA SUA LINHA',
  textoVerTodas = 'Ver todas as lâminas', textoVerModelos = 'Ver modelos →', textoLinha = 'LINHA KAOWZ',
}: Props) {
  const total = itens.length;
  const raiz = useRef<HTMLElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const pos = useRef(0);          // posição contínua (fracionária)
  const alvo = useRef(0);
  const raf = useRef<number | null>(null);
  const [, setTick] = useState(0); // força render a cada quadro
  const [tela, setTela] = useState(() => (typeof window === 'undefined' ? 390 : document.documentElement.clientWidth));
  const [largura, setLargura] = useState(360); // largura do palco
  const [mostrado, setMostrado] = useState(0); // índice exibido no rodapé/fundo
  const [saindo, setSaindo] = useState(false);
  const arrasto = useRef<{ x0: number; p0: number; lx: number; lt: number; vel: number; moveu: boolean } | null>(null);
  const moveu = useRef(false);
  const reduzir = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const render = () => setTick((t) => t + 1);

  const loop = useCallback(() => {
    const d = alvo.current - pos.current;
    pos.current += reduzir ? d : d * 0.14;
    if (Math.abs(d) < 0.001) pos.current = alvo.current;
    render();
    raf.current = Math.abs(alvo.current - pos.current) > 0.0005 ? requestAnimationFrame(loop) : null;
  }, [reduzir]);

  const ir = useCallback((t: number) => {
    alvo.current = t;
    if (raf.current == null) raf.current = requestAnimationFrame(loop);
  }, [loop]);

  const maisProximo = (i: number) => {
    const k = Math.round(pos.current);
    let melhor = k, dmin = Infinity;
    for (let j = k - total; j <= k + total; j++) {
      if (mod(j, total) === i && Math.abs(j - pos.current) < dmin) { dmin = Math.abs(j - pos.current); melhor = j; }
    }
    return melhor;
  };

  useEffect(() => {
    const el = palco.current;
    if (!el) return;
    const medir = () => { setTela(document.documentElement.clientWidth); setLargura(el.clientWidth); };
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    window.addEventListener('resize', medir);
    medir();
    return () => { ro.disconnect(); window.removeEventListener('resize', medir); };
  }, [total]);

  useEffect(() => () => { if (raf.current) cancelAnimationFrame(raf.current); }, []);

  // troca suave do rodapé e da palavra de fundo
  const ativo = total ? mod(Math.round(pos.current), total) : 0;
  useEffect(() => {
    if (ativo === mostrado) return;
    setSaindo(true);
    const t = setTimeout(() => { setMostrado(ativo); setSaindo(false); }, 180);
    return () => clearTimeout(t);
  }, [ativo, mostrado]);

  // pré-carrega capas vizinhas
  useEffect(() => {
    [-2, -1, 1, 2].forEach((d) => {
      const src = itens[mod(ativo + d, total)]?.capa;
      if (src) { const img = new Image(); img.src = src; }
    });
  }, [ativo, itens, total]);

  if (!total) return null;

  const desktop = tela >= 768;
  const card = larguraCard(tela);
  // espaçamento proporcional ao card: um vizinho por lado no celular, mais profundidade no desktop
  const espaco = card * (desktop ? 0.65 : 0.92);
  const alturaCard = card * (4 / 3) + 46; // foto 3:4 + faixa do nome

  const onDown = (e: React.PointerEvent) => {
    moveu.current = false;
    arrasto.current = { x0: e.clientX, p0: pos.current, lx: e.clientX, lt: performance.now(), vel: 0, moveu: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const a = arrasto.current;
    if (!a) return;
    const dx = e.clientX - a.x0;
    if (!a.moveu) {
      if (Math.abs(dx) <= 4) return;
      // só captura quando vira arraste; capturar no toque desviaria o clique do card
      a.moveu = true; moveu.current = true;
      (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    }
    const agora = performance.now();
    a.vel = (e.clientX - a.lx) / Math.max(1, agora - a.lt);
    a.lx = e.clientX; a.lt = agora;
    pos.current = alvo.current = a.p0 - dx / 175;
    render();
  };
  const onUp = () => {
    const a = arrasto.current;
    arrasto.current = null;
    if (!a || !a.moveu) return;
    ir(Math.round(pos.current - a.vel * 2.2));
    setTimeout(() => { moveu.current = false; }, 0);
  };
  const onLeave = () => { if (arrasto.current && !arrasto.current.moveu) arrasto.current = null; };

  const atual = itens[mostrado] ?? itens[0];
  const palavra = rotulo(atual.categoria).toUpperCase();

  return (
    <section
      ref={raiz}
      aria-roledescription="carrossel"
      aria-label="Categorias"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); ir(Math.round(alvo.current) + 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); ir(Math.round(alvo.current) - 1); }
        if (e.key === 'Enter') onAbrir(itens[ativo]);
      }}
      className="relative flex w-full select-none flex-col items-center text-zinc-100 rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      style={{ touchAction: 'pan-y' }}
    >
      <h1 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-400">{textoChamada}</h1>

      {/* No celular o palco vai até as bordas da tela */}
      <div className="relative -mx-3.5 mt-3 self-stretch md:mx-0 md:mt-2">
      <div className="relative overflow-hidden"
        style={desktop ? { maskImage: 'linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)' } : undefined}>
      {/* Palavra gigante de fundo: encolhe conforme o nome para nunca cortar */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 whitespace-nowrap text-center font-bebas leading-none text-white"
        style={{ opacity: saindo ? 0 : 0.07, transition: 'opacity .35s', fontSize: `clamp(32px, ${(largura * 0.94) / (palavra.length * 0.45)}px, 170px)` }}>
        {palavra}
      </div>

      {/* Palco */}
      <div ref={palco} className="relative w-full" style={{ perspective: '1200px', height: alturaCard }}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onPointerLeave={onLeave}>
        {itens.map((item, i) => {
          let o = i - pos.current;
          o = mod(o + total / 2, total) - total / 2;
          const a = Math.abs(o);
          const escala = Math.max(0.6, 1 - a * 0.17);
          const x = o * espaco * (1 - Math.min(a, 2) * 0.08);
          const ry = Math.max(-35, Math.min(35, -o * 16));
          const central = a < 0.5;
          return (
            <div key={item.id} role="button" tabIndex={central ? 0 : -1}
              aria-label={central ? `${textoVerModelos} ${rotulo(item.categoria)}` : rotulo(item.categoria)}
              onClick={() => { if (moveu.current) return; if (mod(Math.round(pos.current), total) === i) onAbrir(item); else ir(maisProximo(i)); }}
              className="absolute left-1/2 top-0 cursor-pointer overflow-hidden rounded-[10px] border border-zinc-700 bg-zinc-800 [transition:scale_150ms_cubic-bezier(0.23,1,0.32,1)] active:[scale:0.98] motion-reduce:active:[scale:1]"
              style={{
                width: card,
                height: alturaCard,
                marginLeft: -card / 2,
                transform: `translateX(${x}px) translateZ(${-a * 70}px) rotateY(${ry}deg) scale(${escala})`,
                opacity: a > 2.6 ? 0 : Math.max(0, 1 - a * 0.33),
                filter: reduzir ? undefined : `blur(${Math.min(a * 1.2, 3)}px) brightness(${1 - Math.min(a, 1.5) * 0.22})`,
                zIndex: 100 - Math.round(a * 10),
                boxShadow: '0 24px 40px -22px rgba(0,0,0,.7)',
                willChange: 'transform, opacity, filter',
              }}>
              <FaixaCard />
              <div className="aspect-[3/4] w-full bg-zinc-700">
                {item.capa ? (
                  <ImagemSuave src={item.capa} alt="" draggable={false} decoding="async" loading={a <= 1.5 ? 'eager' : 'lazy'}
                    className="pointer-events-none block h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-bebas text-[58px] text-accent"
                    style={{ background: 'linear-gradient(160deg, #3f3f46, #27272a)' }}>
                    {rotulo(item.categoria).slice(0, 2).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 px-3 pb-3 pt-2.5">
                <span className="truncate text-[15px] font-semibold text-white">{rotulo(item.categoria)}</span>
                <span className="whitespace-nowrap text-[11px] text-accent" style={{ opacity: central ? 1 : 0, transition: 'opacity .3s' }}>{textoVerModelos}</span>
              </div>
            </div>
          );
        })}
      </div>

      </div>
      {/* Setas (só no desktop) */}
      {total > 1 && (
        <>
          <button type="button" aria-label="Anterior" onClick={() => ir(Math.round(alvo.current) - 1)}
            className="absolute left-14 top-1/2 z-[6] hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-zinc-600 bg-zinc-800/80 text-lg text-zinc-200 md:flex">‹</button>
          <button type="button" aria-label="Próxima" onClick={() => ir(Math.round(alvo.current) + 1)}
            className="absolute right-14 top-1/2 z-[6] hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-zinc-600 bg-zinc-800/80 text-lg text-zinc-200 md:flex">›</button>
        </>
      )}
      </div>

      {/* Bolinhas */}
      <div className="mt-1 flex justify-center">
        {itens.map((it, i) => (
          <button key={it.id} type="button" aria-label={rotulo(it.categoria)} aria-current={i === ativo} onClick={() => ir(maisProximo(i))}
            className="flex h-6 min-w-[16px] items-center justify-center rounded-full px-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <span className="h-1 rounded-full"
              style={{ width: i === ativo ? 20 : 4, background: i === ativo ? 'hsl(var(--accent))' : '#71717a', transition: 'width .25s cubic-bezier(.22,1,.36,1), background .25s ease-out' }} />
          </button>
        ))}
      </div>

      {/* Número + categoria + frase (sem preço) */}
      <div className="mt-2 flex min-h-[44px] items-center md:mt-0 justify-center gap-3.5 px-2"
        style={{ opacity: saindo ? 0 : 1, transform: saindo ? 'translateY(6px)' : 'none', transition: 'opacity .25s, transform .35s cubic-bezier(.22,1,.36,1)' }}>
        <div className="font-bebas text-[36px] leading-[.9] text-accent">{pad(mostrado + 1)}</div>
        <div className="min-w-0 border-l border-zinc-600 pl-3.5">
          <div className="text-[11px] tracking-[0.2em] text-zinc-400">{rotulo(atual.categoria).toUpperCase()} · {textoLinha}</div>
          {atual.frase && <div className="mt-[3px] text-[13px] leading-[1.35] text-zinc-200">{atual.frase}</div>}
        </div>
      </div>

      <button type="button" onClick={onVerTodas}
        className={`${BOTAO_COMPACTO} ${BOTAO_PRIMARIO} mt-3 px-6 md:mt-1`}>
        {textoVerTodas}
      </button>
    </section>
  );
}
