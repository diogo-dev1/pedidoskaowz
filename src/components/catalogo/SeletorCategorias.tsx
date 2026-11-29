import { useCallback, useEffect, useRef, useState } from 'react';
import type { CategoriaSeletorItem } from '@/lib/categoriasSeletor';

/**
 * Seletor de categorias (coverflow) — versão aprovada pelo Diogo em 29/11/2026.
 * NÃO alterar tempos, curvas, tamanhos nem cores sem pedido explícito.
 */
interface Props {
  itens: CategoriaSeletorItem[];
  rotulo: (cat: string) => string;
  onAbrir: (item: CategoriaSeletorItem) => void;
  onVerTodas: () => void;
  textoKicker?: string;      // "CUTELARIA ARTESANAL"
  textoTitulo?: string;      // "CATÁLOGO"
  textoVerTodas?: string;    // "Ver todas as lâminas"
  textoVerModelos?: string;  // "Ver modelos →"
  textoLinha?: string;       // "LINHA KAOWZ"
}

const pad = (n: number) => String(n).padStart(2, '0');
const mod = (n: number, m: number) => ((n % m) + m) % m;

export function SeletorCategorias({
  itens, rotulo, onAbrir, onVerTodas,
  textoKicker = 'CUTELARIA ARTESANAL', textoTitulo = 'CATÁLOGO',
  textoVerTodas = 'Ver todas as lâminas', textoVerModelos = 'Ver modelos →', textoLinha = 'LINHA KAOWZ',
}: Props) {
  const total = itens.length;
  const raiz = useRef<HTMLElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const pos = useRef(0);          // posição contínua (fracionária)
  const alvo = useRef(0);
  const raf = useRef<number | null>(null);
  const [, setTick] = useState(0); // força render a cada quadro
  const [largura, setLargura] = useState(360);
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
    const el = raiz.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setLargura(el.clientWidth));
    ro.observe(el);
    setLargura(el.clientWidth);
    return () => { ro.disconnect(); if (raf.current) cancelAnimationFrame(raf.current); };
  }, []);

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

  const espaco = Math.min(175, largura * 0.34);

  const onDown = (e: React.PointerEvent) => {
    moveu.current = false;
    arrasto.current = { x0: e.clientX, p0: pos.current, lx: e.clientX, lt: performance.now(), vel: 0, moveu: false };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const a = arrasto.current;
    if (!a) return;
    const dx = e.clientX - a.x0;
    if (Math.abs(dx) > 4) { a.moveu = true; moveu.current = true; }
    const agora = performance.now();
    a.vel = (e.clientX - a.lx) / Math.max(1, agora - a.lt);
    a.lx = e.clientX; a.lt = agora;
    pos.current = alvo.current = a.p0 - dx / 175;
    render();
  };
  const onUp = () => {
    const a = arrasto.current;
    arrasto.current = null;
    if (!a) return;
    ir(Math.round(pos.current - a.vel * 2.2));
    setTimeout(() => { moveu.current = false; }, 0);
  };

  const atual = itens[mostrado] ?? itens[0];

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
      className="relative w-full select-none overflow-hidden text-zinc-100 focus-visible:outline-none"
      style={{ height: 560, touchAction: 'pan-y', background: 'radial-gradient(90% 70% at 50% 45%, #3a3a40 0%, #27272a 50%, #18181b 100%)' }}
    >
      {/* Título + botão */}
      <div className="absolute inset-x-0 top-[18px] z-[4] text-center">
        <div className="text-[11px] font-semibold tracking-[0.3em] text-[#f97316]">{textoKicker}</div>
        <div className="mt-1 font-bebas text-[40px] leading-none">KAOWZ <span className="text-[#f97316]">{textoTitulo}</span></div>
        <button type="button" onClick={onVerTodas}
          className="mt-2.5 rounded-full bg-[#f97316] px-3.5 py-[7px] text-xs font-semibold text-[#111] active:scale-[0.97] transition-transform">
          {textoVerTodas}
        </button>
      </div>

      {/* Palavra gigante de fundo */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[150px] whitespace-nowrap text-center font-bebas text-[170px] leading-none text-white"
        style={{ opacity: saindo ? 0 : 0.07, transition: 'opacity .35s' }}>
        {rotulo(atual.categoria).toUpperCase()}
      </div>

      {/* Palco */}
      <div ref={palco} className="absolute inset-x-0 top-[150px] h-[310px]" style={{ perspective: '1200px' }}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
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
              className="absolute left-1/2 top-0 -ml-[105px] w-[210px] cursor-pointer overflow-hidden rounded-[10px] border border-[#3f3f46] bg-[#27272a]"
              style={{
                transform: `translateX(${x}px) translateZ(${-a * 70}px) rotateY(${ry}deg) scale(${escala})`,
                opacity: a > 2.6 ? 0 : Math.max(0, 1 - a * 0.33),
                filter: reduzir ? undefined : `blur(${Math.min(a * 1.2, 3)}px) brightness(${1 - Math.min(a, 1.5) * 0.22})`,
                zIndex: 100 - Math.round(a * 10),
                boxShadow: '0 24px 40px -22px rgba(0,0,0,.7)',
                willChange: 'transform, opacity, filter',
              }}>
              {/* faixa laranja só em cima */}
              <span aria-hidden className="absolute inset-x-0 top-0 z-[2] h-[3px]" style={{ background: 'linear-gradient(90deg, transparent, rgba(249,115,22,.5), #f97316)' }} />
              <div className="h-[210px] bg-[#3f3f46]">
                {item.capa ? (
                  <img src={item.capa} alt="" draggable={false} decoding="async" loading={a <= 1.5 ? 'eager' : 'lazy'}
                    className="pointer-events-none block h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-bebas text-[58px] text-[#f97316]"
                    style={{ background: 'linear-gradient(160deg, #3f3f46, #27272a)' }}>
                    {rotulo(item.categoria).slice(0, 2).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 px-3 pb-3 pt-2.5">
                <span className="truncate text-[15px] font-semibold text-white">{rotulo(item.categoria)}</span>
                <span className="whitespace-nowrap text-[11px] text-[#f97316]" style={{ opacity: central ? 1 : 0, transition: 'opacity .3s' }}>{textoVerModelos}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Setas */}
      {total > 1 && (
        <>
          <button type="button" aria-label="Anterior" onClick={() => ir(Math.round(alvo.current) - 1)}
            className="absolute left-3 top-[268px] z-[6] flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#52525b] bg-[rgba(39,39,42,.7)] text-base text-zinc-200">‹</button>
          <button type="button" aria-label="Próxima" onClick={() => ir(Math.round(alvo.current) + 1)}
            className="absolute right-3 top-[268px] z-[6] flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#52525b] bg-[rgba(39,39,42,.7)] text-base text-zinc-200">›</button>
        </>
      )}

      {/* Bolinhas */}
      <div className="absolute inset-x-0 top-[470px] z-[5] flex justify-center gap-1.5">
        {itens.map((it, i) => (
          <button key={it.id} type="button" aria-label={rotulo(it.categoria)} onClick={() => ir(maisProximo(i))}
            className="h-1 rounded-full"
            style={{ width: i === ativo ? 20 : 4, background: i === ativo ? '#f97316' : '#71717a', transition: 'all .35s cubic-bezier(.22,1,.36,1)' }} />
        ))}
      </div>

      {/* Rodapé: número + categoria + frase (sem preço) */}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-3.5 px-5 pb-3.5 pt-3"
        style={{ opacity: saindo ? 0 : 1, transform: saindo ? 'translateY(6px)' : 'none', transition: 'opacity .25s, transform .35s cubic-bezier(.22,1,.36,1)' }}>
        <div className="font-bebas text-[36px] leading-[.9] text-[#f97316]">{pad(mostrado + 1)}</div>
        <div className="min-w-0 border-l border-[#52525b] pl-3.5">
          <div className="text-[10px] tracking-[0.2em] text-zinc-400">{rotulo(atual.categoria).toUpperCase()} · {textoLinha}</div>
          {atual.frase && <div className="mt-[3px] text-[13px] leading-[1.35] text-zinc-200">{atual.frase}</div>}
        </div>
      </div>
    </section>
  );
}
