import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { offsetCircular, type CategoriaSeletorItem } from '@/lib/categoriasSeletor';

interface Props {
  itens: CategoriaSeletorItem[];
  rotulo: (cat: string) => string;
  preco: (item: CategoriaSeletorItem) => string | null;
  onAbrir: (item: CategoriaSeletorItem) => void;
  textoVer?: string;
  textoAPartir?: string;
  textoModelos?: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

export function SeletorCategorias({ itens, rotulo, preco, onAbrir, textoVer = 'Ver facas', textoAPartir = 'a partir de', textoModelos = 'modelos' }: Props) {
  const [ativo, setAtivo] = useState(0);
  const [arraste, setArraste] = useState(0); // fração de card em arraste
  const palco = useRef<HTMLDivElement>(null);
  const toque = useRef<{ x: number; t: number; moveu: boolean } | null>(null);
  const total = itens.length;
  const reduzir = useMemo(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, []);

  const ir = useCallback((i: number) => setAtivo(((i % total) + total) % total), [total]);

  // pré-carrega vizinhos
  useEffect(() => {
    [-2, -1, 1, 2].forEach((d) => {
      const src = itens[(((ativo + d) % total) + total) % total]?.capa;
      if (src) { const img = new Image(); img.src = src; }
    });
  }, [ativo, itens, total]);

  const largura = () => Math.max(160, (palco.current?.clientWidth || 360) * 0.5);

  const onDown = (e: React.PointerEvent) => {
    toque.current = { x: e.clientX, t: performance.now(), moveu: false };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!toque.current) return;
    const dx = e.clientX - toque.current.x;
    if (Math.abs(dx) > 6) {
      if (!toque.current.moveu) (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
      toque.current.moveu = true;
    }
    if (toque.current.moveu) setArraste(dx / largura());
  };
  const onUp = (e: React.PointerEvent) => {
    const t = toque.current;
    toque.current = null;
    if (!t || !t.moveu) { setArraste(0); return; }
    const dx = e.clientX - t.x;
    const vel = dx / Math.max(1, performance.now() - t.t); // px/ms
    const passos = Math.round(-(dx / largura()) - vel * 0.6);
    setArraste(0);
    if (passos) ir(ativo + Math.max(-3, Math.min(3, passos)));
  };

  if (!total) return null;
  const atual = itens[ativo];
  const precoAtual = preco(atual);
  const arrastando = arraste !== 0;
  const trans = reduzir || arrastando ? 'none' : 'transform 420ms cubic-bezier(.22,.8,.24,1), opacity 420ms, filter 420ms';

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Categorias"
      className="relative w-full select-none"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); ir(ativo + 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); ir(ativo - 1); }
        if (e.key === 'Enter') onAbrir(atual);
      }}
    >
      <div
        ref={palco}
        className="relative h-[62vh] min-h-[380px] max-h-[620px] overflow-hidden touch-pan-y"
        style={{ perspective: '1200px' }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {/* nome gigante de fundo */}
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
          <span
            key={atual.id}
            className="whitespace-nowrap font-black uppercase leading-none tracking-tighter text-zinc-800/70 text-[22vw] md:text-[13rem] animate-in fade-in duration-500"
          >
            {rotulo(atual.categoria)}
          </span>
        </div>

        {itens.map((item, i) => {
          const o = offsetCircular(i, ativo, total) + arraste;
          const abs = Math.abs(o);
          if (abs > 2.6) return null;
          const central = offsetCircular(i, ativo, total) === 0;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={central ? `${textoVer}: ${rotulo(item.categoria)}` : rotulo(item.categoria)}
              tabIndex={central ? 0 : -1}
              onClick={() => { if (arrastando) return; central ? onAbrir(item) : ir(i); }}
              className="absolute left-1/2 top-1/2 w-[58%] max-w-[300px] aspect-[3/4] sm:w-[300px] rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              style={{
                transform: `translate(-50%, -50%) translateX(${o * 72}%) translateZ(${-abs * 140}px) rotateY(${-o * 22}deg) scale(${1 - Math.min(abs, 2) * 0.12})`,
                opacity: abs > 2.2 ? 0 : 1 - Math.min(abs, 2) * 0.32,
                filter: reduzir ? undefined : `blur(${Math.min(abs, 2) * 2}px) brightness(${1 - Math.min(abs, 2) * 0.25})`,
                zIndex: 50 - Math.round(abs * 10),
                transition: trans,
              }}
            >
              {item.capa ? (
                <img
                  src={item.capa}
                  alt=""
                  draggable={false}
                  loading={abs <= 1.5 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-contain p-4"
                />
              ) : null}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent p-3 pt-10">
                <p className="text-white font-black text-base sm:text-lg leading-tight truncate">{rotulo(item.categoria)}</p>
                {central && (
                  <>
                    {item.frase && <p className="text-zinc-400 text-xs line-clamp-1 mt-0.5">{item.frase}</p>}
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-zinc-400">{item.qtd} {textoModelos}</span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                        {textoVer} <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </>
                )}
              </div>
            </button>
          );
        })}

        {total > 1 && (
          <>
            <button type="button" aria-label="Anterior" onClick={() => ir(ativo - 1)}
              className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-[60] h-11 w-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-950/70 text-white hover:border-accent hover:text-accent">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Próxima" onClick={() => ir(ativo + 1)}
              className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-[60] h-11 w-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-950/70 text-white hover:border-accent hover:text-accent">
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* bolinhas */}
      <div className="flex justify-center gap-1.5 mt-2" role="tablist">
        {itens.map((it, i) => (
          <button key={it.id} type="button" role="tab" aria-selected={i === ativo} aria-label={rotulo(it.categoria)} onClick={() => ir(i)}
            className={`h-1.5 rounded-full transition-all ${i === ativo ? 'w-6 bg-accent' : 'w-1.5 bg-zinc-600 hover:bg-zinc-400'}`} />
        ))}
      </div>

      {/* rodapé do palco */}
      <div key={atual.id} className="max-w-md mx-auto px-4 mt-5 text-center animate-in fade-in slide-in-from-bottom-1 duration-300">
        <p className="text-[11px] tracking-[0.3em] text-zinc-500 font-mono">{pad(ativo + 1)}/{pad(total)}</p>
        <h2 className="text-white text-2xl font-black mt-1">{rotulo(atual.categoria)}</h2>
        {atual.frase && <p className="text-zinc-400 text-sm mt-1 line-clamp-2 min-h-[2.5rem]">{atual.frase}</p>}
        {precoAtual && (
          <p className="text-zinc-300 text-sm mt-2">{textoAPartir} <span className="text-white font-bold">{precoAtual}</span></p>
        )}
        <button type="button" onClick={() => onAbrir(atual)}
          className="mt-4 inline-flex items-center gap-2 h-11 px-6 rounded-full border border-zinc-700 text-white text-sm font-semibold hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          {textoVer} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
