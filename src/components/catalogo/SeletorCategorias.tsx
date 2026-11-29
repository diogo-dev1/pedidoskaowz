import { useCallback, useEffect, useRef, useState } from 'react';

export interface CategoriaSeletor {
  id: string;
  nome: string;
  frase: string;
  imagem: string;
  precoMin: number;
  qtdModelos: number;
}

interface Props {
  categorias: CategoriaSeletor[];
  onAbrir: (c: CategoriaSeletor) => void;
  rotulo?: string;
  titulo?: string;
  subtitulo?: string;
}

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const DUR = 550;
const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

/** Estilo de cada item pela distância (contínua) até o centro. */
function estiloItem(d: number, reduzido: boolean) {
  const a = Math.abs(d);
  if (a > 2.6) return { opacity: 0, transform: 'translateX(-50%) scale(0.3)', filter: 'none', pointerEvents: 'none' as const, zIndex: 0 };
  const escala = a <= 1 ? 1 - 0.38 * a : 0.62 - 0.22 * (a - 1);
  const opac = a <= 1 ? 1 - 0.55 * a : Math.max(0, 0.45 - 0.3 * (a - 1));
  const blur = reduzido ? 0 : Math.min(a, 2) * 2;
  const x = d * 55;
  const rot = reduzido ? 0 : Math.max(-1, Math.min(1, d)) * -25;
  const z = -Math.min(a, 2) * 120;
  return {
    opacity: opac,
    transform: reduzido
      ? `translateX(calc(-50% + ${x}%)) scale(${escala})`
      : `translateX(calc(-50% + ${x}%)) translateZ(${z}px) rotateY(${rot}deg) scale(${escala})`,
    filter: blur ? `blur(${blur}px)` : 'none',
    zIndex: 100 - Math.round(a * 10),
    pointerEvents: (a < 2.5 ? 'auto' : 'none') as 'auto' | 'none',
  };
}

export default function SeletorCategorias({ categorias, onAbrir, rotulo, titulo = 'Coleção Kaowz', subtitulo = 'Escolha a sua linha.' }: Props) {
  const n = categorias.length;
  const [ativo, setAtivo] = useState(0);
  const [arraste, setArraste] = useState(0); // deslocamento em "itens" durante o arraste
  const [arrastando, setArrastando] = useState(false);
  const [montado, setMontado] = useState(false);
  const [direcao, setDirecao] = useState<1 | -1>(1);
  const palco = useRef<HTMLDivElement>(null);
  const toque = useRef<{ x: number; t: number; largura: number; moveu: boolean } | null>(null);
  const reduzido = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => { const id = requestAnimationFrame(() => setMontado(true)); return () => cancelAnimationFrame(id); }, []);

  const mod = (i: number) => ((i % n) + n) % n;
  const ir = useCallback((passo: number) => {
    if (!n) return;
    setDirecao(passo >= 0 ? 1 : -1);
    setAtivo((a) => mod(a + passo));
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps

  // Pré-carrega vizinhos
  useEffect(() => {
    [-2, -1, 1, 2].forEach((k) => { const c = categorias[mod(ativo + k)]; if (c?.imagem) { const img = new Image(); img.src = c.imagem; } });
  }, [ativo, categorias]); // eslint-disable-line react-hooks/exhaustive-deps

  // Teclado
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') ir(1); if (e.key === 'ArrowLeft') ir(-1); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [ir]);

  const onDown = (e: React.PointerEvent) => {
    const largura = (palco.current?.clientWidth ?? 375) * 0.42;
    toque.current = { x: e.clientX, t: performance.now(), largura, moveu: false };
    setArrastando(true);
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!toque.current) return;
    const dx = e.clientX - toque.current.x;
    if (Math.abs(dx) > 6) toque.current.moveu = true;
    let itens = -dx / toque.current.largura;
    if (Math.abs(itens) > 1.5) itens = Math.sign(itens) * (1.5 + (Math.abs(itens) - 1.5) * 0.3); // resistência
    setArraste(itens);
  };
  const onUp = (e: React.PointerEvent) => {
    if (!toque.current) return;
    const dx = e.clientX - toque.current.x;
    const dt = Math.max(1, performance.now() - toque.current.t);
    const vel = dx / dt; // px/ms
    let passo = Math.round(arraste);
    if (passo === 0 && Math.abs(vel) > 0.35) passo = vel < 0 ? 1 : -1; // flick
    setArrastando(false);
    setArraste(0);
    if (passo) ir(passo);
    setTimeout(() => { toque.current = null; }, 0);
  };

  if (!n) return null;
  const atual = categorias[ativo];
  const trans = arrastando ? 'none' : `transform ${DUR}ms ${EASE}, opacity ${DUR}ms ${EASE}, filter ${DUR}ms ${EASE}`;

  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground select-none">
      {/* Topo */}
      <div
        className="relative z-10 mx-auto max-w-3xl px-4 pt-8 sm:pt-12 text-center"
        style={{ opacity: montado ? 1 : 0, transform: montado ? 'none' : 'translateY(12px)', transition: `all 600ms ${EASE}` }}
      >
        <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
          {rotulo ?? `Coleção Kaowz · ${n} categorias`}
        </p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight">{titulo}</h1>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground">{subtitulo}</p>
      </div>

      {/* Palco */}
      <div className="relative mt-4 sm:mt-6 h-[52vh] min-h-[320px] max-h-[560px]">
        {/* Palavra gigante de fundo */}
        {categorias.map((c, i) => {
          const on = i === ativo;
          return (
            <span
              key={`bg-${c.id}`}
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-[42%] whitespace-nowrap font-black uppercase leading-none text-foreground/[0.05]"
              style={{
                fontSize: 'clamp(4rem, 22vw, 18rem)',
                opacity: on && montado ? 1 : 0,
                transform: `translate(-50%, -50%) translateX(${on ? 0 : -direcao * 40}px)`,
                transition: reduzido ? `opacity 300ms` : `opacity 450ms ${EASE} ${on ? 120 : 0}ms, transform 450ms ${EASE}`,
              }}
            >
              {c.nome}
            </span>
          );
        })}

        <div
          ref={palco}
          className="absolute inset-0 touch-pan-y cursor-grab active:cursor-grabbing"
          style={{ perspective: '1200px' }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          {categorias.map((c, i) => {
            let d = i - ativo;
            if (d > n / 2) d -= n;
            if (d < -n / 2) d += n;
            d -= arraste;
            const est = estiloItem(d, !!reduzido);
            const centro = Math.abs(d) < 0.5;
            return (
              <button
                key={c.id}
                type="button"
                aria-label={centro ? `Ver facas de ${c.nome}` : `Selecionar ${c.nome}`}
                onClick={() => {
                  if (toque.current?.moveu) return;
                  if (centro) onAbrir(c);
                  else ir(Math.round(d));
                }}
                className="group absolute bottom-[12%] left-1/2 w-[58vw] max-w-[340px] origin-bottom outline-none"
                style={{
                  ...est,
                  opacity: montado ? est.opacity : 0,
                  transform: montado ? est.transform : `${est.transform} translateY(40px)`,
                  transition: montado && !arrastando ? trans : `opacity 600ms ${EASE} ${i * 60}ms, transform 600ms ${EASE} ${i * 60}ms`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <div
                  className="relative overflow-hidden rounded-3xl border border-border/60 bg-card shadow-xl transition-transform duration-300 group-hover:-translate-y-1"
                  style={{ transitionTimingFunction: EASE }}
                >
                  <div className="aspect-[4/5] w-full">
                    <img src={c.imagem} alt={c.nome} draggable={false} loading={Math.abs(d) <= 2 ? 'eager' : 'lazy'} className="h-full w-full object-cover" />
                  </div>
                  <div
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 text-left text-white"
                    style={{ opacity: centro ? 1 : 0, transition: `opacity 300ms ${EASE}` }}
                  >
                    <p className="text-lg font-bold leading-tight">{c.nome}</p>
                    <p className="text-xs text-white/80">{c.qtdModelos} {c.qtdModelos === 1 ? 'modelo' : 'modelos'} · Ver facas →</p>
                  </div>
                </div>
                {/* sombra no chão */}
                <div
                  aria-hidden
                  className="mx-auto mt-3 h-4 w-3/4 rounded-[50%] bg-black/50 blur-md transition-all duration-300 group-hover:w-4/5 group-hover:opacity-70"
                  style={{ opacity: centro ? 0.55 : 0.2 }}
                />
              </button>
            );
          })}
        </div>

        {/* Setas desktop */}
        <button type="button" aria-label="Anterior" onClick={() => ir(-1)} className="absolute left-4 top-1/2 z-[200] hidden -translate-y-1/2 rounded-full border border-border bg-background/70 p-3 backdrop-blur md:block">←</button>
        <button type="button" aria-label="Próxima" onClick={() => ir(1)} className="absolute right-4 top-1/2 z-[200] hidden -translate-y-1/2 rounded-full border border-border bg-background/70 p-3 backdrop-blur md:block">→</button>
      </div>

      {/* Bolinhas */}
      <div className="relative z-10 flex justify-center gap-2 pb-4">
        {categorias.map((c, i) => (
          <button
            key={`dot-${c.id}`}
            type="button"
            aria-label={`Ir para ${c.nome}`}
            onClick={() => ir(i - ativo)}
            className="h-1.5 rounded-full bg-foreground/25"
            style={{ width: i === ativo ? 28 : 6, backgroundColor: i === ativo ? 'hsl(var(--primary))' : undefined, transition: `width 400ms ${EASE}, background-color 400ms ${EASE}` }}
          />
        ))}
      </div>

      {/* Rodapé */}
      <div key={atual.id} className="relative z-10 mx-auto grid max-w-5xl grid-cols-1 gap-3 px-5 pb-10 sm:grid-cols-[1fr_1.4fr_1fr] sm:items-end sm:gap-8">
        {[
          <div key="a">
            <p className="text-4xl sm:text-5xl font-black tabular-nums leading-none">{String(ativo + 1).padStart(2, '0')}</p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">{atual.nome}</p>
          </div>,
          <p key="b" className="text-sm leading-relaxed text-muted-foreground line-clamp-2">{atual.frase}</p>,
          <div key="c" className="sm:text-right">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">a partir de</p>
            <p className="text-2xl sm:text-3xl font-bold tabular-nums">{brl(atual.precoMin)}</p>
          </div>,
        ].map((el, k) => (
          <div
            key={k}
            className="animate-none"
            style={reduzido ? undefined : { animation: `kzSobe 420ms ${EASE} both`, animationDelay: `${k * 40}ms` }}
          >
            {el}
          </div>
        ))}
      </div>

      <style>{`@keyframes kzSobe { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }`}</style>
    </section>
  );
}
