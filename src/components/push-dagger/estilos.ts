/**
 * Estilos do configurador /push-dagger-kaowz (escopo .ck-root).
 *
 * Mesmo padrão visual do catálogo público (src/components/catalogo/estilo.tsx):
 * fundo #18181b com luz suave no topo, cards #27272a com borda #3f3f46, cantos de 10px
 * e faixa laranja de 3px só em cima; botões com cantos de 12px; laranja #f97316.
 * Tipografia: Bebas Neue só nos títulos, Inter no resto. Nada abaixo de 11px.
 * Movimento: 150–300ms, ease-out forte; com "reduzir movimento", só fades curtos.
 */
export const cssConfigurador = `
.ck-root {
  --bg: #18181b;
  --card: #27272a;
  --border: #3f3f46;
  --border-hover: #52525b;
  --accent: #f97316;
  --accent-hover: #ea580c;
  --accent-soft: #fdba74;
  --text: #fafafa;
  --text-2: #d4d4d8;
  --muted: #a1a1aa;
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --barra: 92px; /* altura da barra de montagem fixa */
  min-height: 100dvh;
  color-scheme: dark; /* checkbox, barras de rolagem e controles nativos no tema escuro */
  color: var(--text);
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 15px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  font-feature-settings: 'cv11', 'ss01';
  background-color: var(--bg);
  background-image: radial-gradient(ellipse 90% 560px at 50% 0, rgba(255,255,255,0.07), rgba(255,255,255,0.025) 55%, transparent 100%);
  background-repeat: no-repeat;
  animation: ck-fade 220ms var(--ease-out) backwards;
}
.ck-root *, .ck-root *::before, .ck-root *::after { box-sizing: border-box; }
.ck-root ::selection { background: var(--accent); color: #111; }
.ck-root button, .ck-root a, .ck-root label { -webkit-tap-highlight-color: transparent; }
.ck-root :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.ck-root h1, .ck-root h2, .ck-root h3, .ck-root p { margin: 0; }
.ck-root img { max-width: 100%; }

/* ── Título (Bebas Neue: só aqui e nos nomes) ── */
.ck-root .section-title { font-family: 'Bebas Neue', Impact, sans-serif; font-weight: 400; font-size: 32px; line-height: 1; letter-spacing: 0.02em; color: var(--text); text-wrap: balance; }
@media (min-width: 768px) { .ck-root .section-title { font-size: 40px; } }

/* ── Card: o mesmo do catálogo ── */
/* overflow: clip (e não hidden) recorta sem virar contêiner de rolagem — senão a foto "sticky" do PC para de grudar. */
.ck-root .ck-card { position: relative; overflow: hidden; overflow: clip; background: var(--card); border: 1px solid var(--border); border-radius: 10px; }
.ck-root .ck-card::before { content: ''; position: absolute; inset: 0 0 auto 0; z-index: 2; height: 3px; pointer-events: none; background: linear-gradient(90deg, transparent, rgba(249,115,22,0.5), var(--accent)); }

/* ── Botões ── */
.ck-root .btn-cta { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 52px; padding: 0 28px; border: 0; border-radius: 12px; background: var(--accent); color: #111; font-family: inherit; font-size: 16px; font-weight: 600; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; touch-action: manipulation; -webkit-user-select: none; user-select: none; transition: background-color 150ms ease, transform 150ms var(--ease-out); }
@media (hover: hover) and (pointer: fine) { .ck-root .btn-cta:hover { background: var(--accent-hover); } }
.ck-root .btn-cta:active { transform: scale(0.97); }
.ck-root .btn-outline { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 22px; border: 1px solid rgba(249,115,22,0.5); border-radius: 12px; background: transparent; color: var(--accent); font-family: inherit; font-size: 15px; font-weight: 600; cursor: pointer; touch-action: manipulation; -webkit-user-select: none; user-select: none; transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease, transform 150ms var(--ease-out); }
@media (hover: hover) and (pointer: fine) { .ck-root .btn-outline:hover { background: var(--accent); border-color: var(--accent); color: #111; } }
.ck-root .btn-outline:active { transform: scale(0.97); }
.ck-root .cta-link { display: inline-flex; align-items: center; min-height: 44px; padding: 0; background: none; border: none; color: var(--text-2); font-family: inherit; font-size: 14px; text-decoration: underline; text-underline-offset: 4px; text-decoration-color: rgba(249,115,22,0.6); cursor: pointer; transition: color 150ms ease; }
@media (hover: hover) and (pointer: fine) { .ck-root .cta-link:hover { color: var(--accent); } }

/* ── Topo ── */
.ck-root .ck-header { display: flex; justify-content: center; padding: 14px 16px 12px; }
.ck-root .logo { display: inline-flex; border-radius: 6px; }
.ck-root .logo-img { height: 36px; width: auto; display: block; }

/* ── Coluna única: tudo com a mesma largura e o mesmo ritmo ── */
.ck-root .ck-main { max-width: 1088px; margin: 0 auto; padding: 20px 16px 0; display: flex; flex-direction: column; }
@media (min-width: 768px) { .ck-root .ck-main { padding: 32px 24px 0; } }
.ck-root .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }

/* ── Escolhas de quantidade: 1 / 2 / Kit Collector ── */
.ck-root .qty-choices { display: grid; grid-template-columns: 1fr; gap: 8px; }
@media (min-width: 768px) { .ck-root .qty-choices { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; } }
.ck-root .qty-choice { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; min-height: 76px; padding: 17px 16px 14px; color: inherit; font-family: inherit; text-align: left; cursor: pointer; touch-action: manipulation; -webkit-user-select: none; user-select: none; transition: border-color 200ms var(--ease-out), box-shadow 200ms var(--ease-out), transform 150ms var(--ease-out); }
@media (min-width: 768px) { .ck-root .qty-choice { min-height: 88px; padding: 19px 20px 16px; } }
@media (hover: hover) and (pointer: fine) { .ck-root .qty-choice:not(.is-active):hover { border-color: var(--border-hover); } }
.ck-root .qty-choice:active { transform: scale(0.98); }
.ck-root .qty-choice.is-active { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
.ck-root .qty-choice-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.ck-root .qty-choice-title { font-family: 'Bebas Neue', Impact, sans-serif; font-size: 26px; line-height: 1; letter-spacing: 0.02em; color: var(--text); }
.ck-root .qty-choice-detail { font-size: 13px; line-height: 1.3; color: var(--muted); }
.ck-root .qty-choice-price { display: flex; flex-direction: column; align-items: flex-end; gap: 3px; flex-shrink: 0; text-align: right; }
.ck-root .qty-choice-value { white-space: nowrap; font-size: 20px; font-weight: 700; line-height: 1.1; color: var(--accent); font-variant-numeric: tabular-nums; letter-spacing: -0.01em; }
.ck-root .qty-choice-save { font-size: 12px; font-weight: 600; line-height: 1.2; color: var(--accent-soft); font-variant-numeric: tabular-nums; }

/* ── Receitas: "Para que você vai usar?" ── */
.ck-root .recipes { margin: 40px -16px 0; }
.ck-root .recipes .section-title { text-align: center; margin-bottom: 16px; padding: 0 16px; }
@media (min-width: 768px) { .ck-root .recipes { margin: 56px 0 0; } .ck-root .recipes .section-title { margin-bottom: 20px; } }
.ck-root .carousel { position: relative; --card-w: min(300px, 64vw); }
.ck-root .carousel-track { position: relative; display: flex; gap: 14px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; overscroll-behavior-x: contain; padding: 6px calc(50% - var(--card-w) / 2) 14px; }
.ck-root .carousel-track::-webkit-scrollbar { display: none; }
.ck-root .carousel-card { flex: 0 0 var(--card-w); scroll-snap-align: center; display: flex; flex-direction: column; padding: 0; text-align: left; color: inherit; font-family: inherit; cursor: pointer; touch-action: manipulation; -webkit-user-select: none; user-select: none;
  transform: scale(0.9); opacity: 0.5; filter: blur(1.5px);
  transition: transform 300ms var(--ease-out), opacity 300ms var(--ease-out), filter 300ms var(--ease-out), border-color 200ms ease; }
.ck-root .carousel-card.is-front { transform: none; opacity: 1; filter: none; }
.ck-root .carousel-card.is-active { border-color: var(--accent); }
.ck-root .carousel-card.is-front:active { transform: scale(0.98); transition-duration: 150ms; }
/* A foto fica posicionada dentro da caixa: assim o tamanho dela não estica o card (o aspect-ratio manda) */
.ck-root .carousel-img { position: relative; display: block; aspect-ratio: 1 / 1; overflow: hidden; background: var(--bg); }
.ck-root .carousel-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.ck-root .carousel-body { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; padding: 14px 16px 16px; }
.ck-root .carousel-title { font-family: 'Bebas Neue', Impact, sans-serif; font-size: 26px; letter-spacing: 0.02em; line-height: 1; transition: color 200ms ease; }
.ck-root .carousel-card.is-active .carousel-title { color: var(--accent); }
.ck-root .carousel-price { font-size: 18px; font-weight: 700; color: var(--accent); font-variant-numeric: tabular-nums; white-space: nowrap; }
.ck-root .carousel-dots { display: flex; justify-content: center; gap: 6px; margin-top: 2px; }
.ck-root .carousel-dots span { width: 6px; height: 6px; border-radius: 999px; background: var(--border-hover); transition: width 250ms var(--ease-out), background-color 250ms ease; }
.ck-root .carousel-dots span.is-front { width: 22px; background: var(--accent); }
/* Setas só para mouse */
.ck-root .carousel-arrow { display: none; }
@media (hover: hover) and (pointer: fine) {
  .ck-root .carousel-arrow { position: absolute; top: calc(50% - 30px); z-index: 3; display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 999px; background: var(--card); border: 1px solid var(--border); color: var(--text); cursor: pointer; transition: border-color 150ms ease, opacity 150ms ease, transform 150ms var(--ease-out); }
  .ck-root .carousel-arrow:hover:not(:disabled) { border-color: var(--accent); }
  .ck-root .carousel-arrow:active:not(:disabled) { transform: scale(0.95); }
  .ck-root .carousel-arrow:disabled { opacity: 0.3; cursor: default; }
  .ck-root .carousel-arrow.is-prev { left: calc(50% - var(--card-w) / 2 - 64px); }
  .ck-root .carousel-arrow.is-next { right: calc(50% - var(--card-w) / 2 - 64px); }
  .ck-root .carousel-arrow svg { width: 20px; height: 20px; }
}
@media (max-width: 767px) {
  .ck-root .carousel-title { font-size: 24px; }
  /* Card mais baixo no celular: menos rolagem até as opções */
  .ck-root .carousel-img { aspect-ratio: 4 / 3; }
}

/* ── Configuração de cada unidade ── */
.ck-root .config-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; margin-top: 32px; scroll-margin-top: calc(var(--barra) + 12px); }
@media (min-width: 720px) { .ck-root .config-grid.grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 960px) { .ck-root .config-grid.grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.ck-root .col { display: flex; flex-direction: column; gap: 20px; padding: 16px; scroll-margin-top: calc(var(--barra) + 12px); animation: ck-entrada 260ms var(--ease-out) backwards; }
.ck-root .col-body { display: flex; flex-direction: column; gap: 24px; min-width: 0; }
/* 1 unidade no PC: foto grande fixa à esquerda, opções à direita */
@media (min-width: 960px) {
  .ck-root .col.col-wide { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 32px; align-items: start; padding: 24px; }
  .ck-root .col.col-wide .col-media { position: sticky; top: calc(var(--barra) + 24px); }
}
.ck-root .col-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding-bottom: 16px; border-bottom: 1px solid var(--border); }
.ck-root .col-model { font-family: 'Bebas Neue', Impact, sans-serif; font-weight: 400; font-size: 32px; line-height: 1; letter-spacing: 0.02em; }
.ck-root .col-dims { margin-top: 6px; font-size: 13px; color: var(--muted); font-variant-numeric: tabular-nums; }
.ck-root .col-remove { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; margin: -10px -8px 0 0; padding: 0 8px; background: none; border: none; border-radius: 8px; color: var(--muted); font-family: inherit; font-size: 13px; cursor: pointer; touch-action: manipulation; transition: color 150ms ease, transform 150ms var(--ease-out); }
.ck-root .col-remove svg { width: 16px; height: 16px; }
@media (hover: hover) and (pointer: fine) { .ck-root .col-remove:hover { color: var(--text); } }
.ck-root .col-remove:active { transform: scale(0.96); }

/* ── Foto: troca em crossfade, sem pulo (a proporção reserva o espaço) ── */
.ck-root .product-card { position: relative; width: 100%; aspect-ratio: 1 / 1; overflow: hidden; border-radius: 8px; background: var(--bg); }
@media (max-width: 959px) { .ck-root .product-card { aspect-ratio: 4 / 3; } }
.ck-root .foto-troca { position: absolute; inset: 0; }
.ck-root .foto-camada { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.ck-root .foto-camada.is-nova { opacity: 0; filter: blur(4px); transition: opacity 260ms var(--ease-out), filter 260ms var(--ease-out); }
.ck-root .foto-camada.is-nova.is-pronta { opacity: 1; filter: none; }
.ck-root .product-card-price { position: absolute; top: 10px; right: 10px; z-index: 1; padding: 4px 10px; border-radius: 999px; background: rgba(24,24,27,0.88); color: var(--text); font-size: 14px; font-weight: 700; font-variant-numeric: tabular-nums; }

/* ── Grupos de opções ── */
.ck-root .opt-section { display: flex; flex-direction: column; gap: 10px; }
.ck-root .opt-label { font-size: 14px; font-weight: 600; line-height: 1.2; color: var(--text); }
.ck-root .opt-legend { font-size: 12px; color: var(--muted); }
.ck-root .finish-options { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.ck-root .bainha-options { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.ck-root .finish-btn { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; min-height: 56px; padding: 10px 6px; background: var(--bg); border: 1px solid var(--border); border-radius: 8px; color: var(--text-2); font-family: inherit; text-align: center; cursor: pointer; touch-action: manipulation; -webkit-user-select: none; user-select: none; transition: border-color 150ms ease, color 150ms ease, transform 150ms var(--ease-out); }
@media (hover: hover) and (pointer: fine) { .ck-root .finish-btn:not(.active):hover { border-color: var(--border-hover); color: var(--text); } }
.ck-root .finish-btn:active { transform: scale(0.97); }
.ck-root .finish-btn.active { border-color: var(--accent); color: var(--accent); }
.ck-root .finish-name { display: block; font-size: 14px; font-weight: 500; line-height: 1.2; }
.ck-root .finish-btn.active .finish-name { font-weight: 600; }
/* Escolha consciente: dado técnico embaixo do nome de cada opção */
.ck-root .opt-spec { font-size: 12px; line-height: 1.25; color: var(--muted); font-variant-numeric: tabular-nums; transition: color 150ms ease; }
.ck-root .finish-btn.active .opt-spec { color: var(--text-2); }
/* Acabamento com amostra: foto real da combinação */
.ck-root .finish-swatch { padding: 8px 6px 10px; gap: 4px; }
.ck-root .swatch-img { width: 100%; max-width: 64px; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 6px; margin-bottom: 4px; opacity: 0.75; transition: opacity 150ms ease; }
.ck-root .finish-swatch.active .swatch-img { opacity: 1; }
@media (hover: hover) and (pointer: fine) { .ck-root .finish-swatch:hover .swatch-img { opacity: 1; } }

/* ── Bainha ── */
.ck-root .bainha-included { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--text-2); }
.ck-root .bainha-included svg { width: 16px; height: 16px; color: var(--muted); flex-shrink: 0; }
.ck-root .bainha-extra { display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 14px; background: var(--bg); border: 1px solid var(--border); border-radius: 8px; cursor: pointer; touch-action: manipulation; transition: border-color 150ms ease, transform 150ms var(--ease-out); }
@media (hover: hover) and (pointer: fine) { .ck-root .bainha-extra:not(.active):hover { border-color: var(--border-hover); } }
.ck-root .bainha-extra:active { transform: scale(0.99); }
.ck-root .bainha-extra.active { border-color: var(--accent); }
.ck-root .bainha-extra:focus-within:has(input:focus-visible) { outline: 2px solid var(--accent); outline-offset: 2px; }
.ck-root .bainha-extra input { width: 18px; height: 18px; margin: 0; accent-color: var(--accent); cursor: pointer; flex-shrink: 0; }
.ck-root .bainha-extra input:focus-visible { outline: none; }
.ck-root .bainha-extra-title { flex: 1; font-size: 14px; font-weight: 500; color: var(--text-2); transition: color 150ms ease; }
.ck-root .bainha-extra.active .bainha-extra-title { color: var(--accent); font-weight: 600; }
.ck-root .bainha-extra-price { font-size: 14px; font-weight: 600; color: var(--text-2); font-variant-numeric: tabular-nums; }
.ck-root .bainha-tipos { animation: ck-entrada 200ms var(--ease-out) backwards; }

/* ── Fechamento: total, compra e garantias ── */
.ck-root .fechamento { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-areas: "total" "cupom" "cta" "garantias"; gap: 16px; margin-top: 16px; padding: 20px 16px; }
@media (min-width: 768px) {
  .ck-root .fechamento { grid-template-columns: minmax(0, 1fr) minmax(300px, 360px); grid-template-areas: "cupom cupom" "total cta" "garantias garantias"; align-items: center; column-gap: 32px; row-gap: 14px; padding: 24px; }
}
.ck-root .fechamento-total { grid-area: total; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; }
.ck-root .fechamento-label { font-size: 14px; font-weight: 600; color: var(--text-2); }
.ck-root .fechamento-linha { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; }
.ck-root .fechamento-valor { white-space: nowrap; font-size: 34px; font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; color: var(--accent); font-variant-numeric: tabular-nums; }
@media (min-width: 768px) { .ck-root .fechamento-valor { font-size: 40px; } }
.ck-root .fechamento-old { font-size: 15px; color: var(--muted); text-decoration: line-through; font-variant-numeric: tabular-nums; }
.ck-root .fechamento-total .cta-link { margin-top: 2px; }
.ck-root .fechamento-cta { grid-area: cta; width: 100%; }
.ck-root .cupom-msg { grid-area: cupom; padding: 10px 14px; border: 1px dashed rgba(249,115,22,0.55); border-radius: 8px; background: rgba(249,115,22,0.06); color: var(--accent-soft); font-size: 14px; line-height: 1.45; }
.ck-root .cupom-msg strong { color: var(--text); font-weight: 700; }
/* Celular: grade 2×2 alinhada; PC: uma linha só, alinhada embaixo do botão */
.ck-root .garantias { grid-area: garantias; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 12px; margin: 0; padding: 0; list-style: none; }
@media (min-width: 768px) { .ck-root .garantias { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px 18px; } }
.ck-root .garantias li { display: flex; align-items: flex-start; gap: 6px; font-size: 13px; line-height: 1.35; color: var(--text-2); }
.ck-root .garantias svg { width: 14px; height: 14px; margin-top: 2px; color: var(--muted); flex-shrink: 0; }

/* ── Linha SLS: card discreto, sem competir com a compra ── */
.ck-root .sls-card { display: flex; align-items: center; gap: 12px; min-height: 56px; margin-top: 12px; padding: 12px 16px; border: 1px solid var(--border); border-radius: 10px; color: var(--text-2); font-size: 14px; line-height: 1.4; text-decoration: none; transition: border-color 150ms ease, color 150ms ease, transform 150ms var(--ease-out); }
.ck-root .sls-card strong { color: var(--text); font-weight: 600; }
.ck-root .sls-icon { width: 18px; height: 18px; color: var(--muted); flex-shrink: 0; }
.ck-root .sls-text { flex: 1; min-width: 0; }
.ck-root .sls-arrow { width: 18px; height: 18px; color: var(--muted); flex-shrink: 0; transition: transform 200ms var(--ease-out), color 150ms ease; }
@media (hover: hover) and (pointer: fine) {
  .ck-root .sls-card:hover { border-color: var(--border-hover); color: var(--text); }
  .ck-root .sls-card:hover .sls-arrow { transform: translateX(3px); color: var(--accent); }
}
.ck-root .sls-card:active { transform: scale(0.99); }

/* ── Upsell: linha completa ── */
.ck-root .upsell { display: grid; grid-template-columns: minmax(0, 1fr); margin-top: 56px; }
@media (min-width: 768px) { .ck-root .upsell { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); margin-top: 72px; } }
/* Fundo da cor do card (nada de clarão branco enquanto a foto carrega); a foto entra em fade */
.ck-root .upsell-img { position: relative; margin: 0; aspect-ratio: 16 / 10; background: var(--bg); overflow: hidden; }
@media (min-width: 768px) { .ck-root .upsell-img { aspect-ratio: 4 / 3; } }
.ck-root .upsell-body { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding: 20px 16px 16px; }
@media (min-width: 768px) { .ck-root .upsell-body { justify-content: center; padding: 32px; } }
.ck-root .upsell-body p { font-size: 15px; line-height: 1.55; color: var(--text-2); max-width: 42ch; text-wrap: pretty; }
.ck-root .upsell-price { margin-top: 2px; font-size: 26px; font-weight: 700; line-height: 1.1; letter-spacing: -0.01em; color: var(--accent); font-variant-numeric: tabular-nums; }
.ck-root .upsell-cta { margin-top: 6px; }
@media (max-width: 767px) { .ck-root .upsell-cta { width: 100%; } }

.ck-root .footer-note { padding: 40px 16px 48px; text-align: center; font-size: 12px; line-height: 1.8; color: var(--muted); }

/* ── Barra de montagem: sempre visível. Item(ns) à esquerda, valor à direita ── */
.ck-root .build-bar { position: sticky; top: 0; z-index: 45; background: var(--bg); border-bottom: 1px solid var(--card); padding-top: env(safe-area-inset-top, 0px); }
.ck-root .build-bar-inner { max-width: 1088px; margin: 0 auto; padding: 12px 24px; display: flex; align-items: center; gap: 16px; }
.ck-root .build-items { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1; }
.ck-root .build-item, .ck-root .build-add { position: relative; flex-shrink: 0; width: 64px; height: 64px; padding: 0; border-radius: 8px; overflow: hidden; background: var(--card); border: 1px solid var(--border); cursor: pointer; touch-action: manipulation; -webkit-user-select: none; user-select: none; transition: border-color 150ms ease, transform 150ms var(--ease-out); }
.ck-root .build-item img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ck-root .build-item-tag { position: absolute; left: 0; right: 0; bottom: 0; padding: 2px 0; background: rgba(24,24,27,0.85); font-size: 11px; font-weight: 600; color: var(--text); text-align: center; }
.ck-root .build-add { display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 1px; border-style: dashed; border-color: rgba(249,115,22,0.6); color: var(--accent); background: transparent; }
.ck-root .build-add svg { width: 22px; height: 22px; }
.ck-root .build-add-disc { font-size: 11px; font-weight: 700; font-variant-numeric: tabular-nums; }
@media (hover: hover) and (pointer: fine) { .ck-root .build-item:hover, .ck-root .build-add:hover { border-color: var(--accent); } }
.ck-root .build-item:active, .ck-root .build-add:active { transform: scale(0.95); }
.ck-root .build-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.ck-root .build-name { font-family: 'Bebas Neue', Impact, sans-serif; font-size: 26px; letter-spacing: 0.02em; line-height: 1; }
.ck-root .build-cfg { font-size: 13px; color: var(--text-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ck-root .build-price { display: flex; flex-direction: column; align-items: flex-end; flex-shrink: 0; line-height: 1; margin-left: auto; }
.ck-root .build-old { font-size: 13px; color: var(--muted); text-decoration: line-through; margin-bottom: 3px; font-variant-numeric: tabular-nums; }
.ck-root .build-total { white-space: nowrap; font-size: 26px; font-weight: 700; letter-spacing: -0.01em; color: var(--accent); font-variant-numeric: tabular-nums; }
.ck-root .build-qty { font-size: 12px; color: var(--muted); margin-top: 4px; }
.ck-root .build-buy { flex-shrink: 0; min-height: 48px; padding: 0 24px; font-size: 15px; }
@media (max-width: 959px) {
  .ck-root { --barra: 74px; }
  .ck-root .build-bar-inner { padding: 8px 16px; gap: 10px; }
  .ck-root .build-items { gap: 6px; }
  .ck-root .build-item, .ck-root .build-add { width: 56px; height: 56px; }
  .ck-root .build-name { font-size: 22px; }
  .ck-root .build-total { font-size: 22px; }
  .ck-root .build-buy { display: none; } /* no celular a compra fica na barra de baixo */
}
@media (max-width: 380px) {
  .ck-root .build-item, .ck-root .build-add { width: 50px; height: 50px; }
  .ck-root .build-total { font-size: 20px; }
}

/* ── Barra de baixo (só celular): compra a um toque; sai de cena quando o fechamento aparece ── */
.ck-root .sticky-buy { display: none; }
@media (max-width: 959px) {
  .ck-root { padding-bottom: calc(76px + env(safe-area-inset-bottom, 0px)); }
  .ck-root .sticky-buy { position: fixed; left: 0; right: 0; bottom: 0; z-index: 50; display: block; padding: 10px 16px calc(10px + env(safe-area-inset-bottom, 0px)); background: var(--bg); border-top: 1px solid var(--card); transition: transform 240ms var(--ease-out); }
  .ck-root .sticky-buy.is-oculta { transform: translateY(100%); transition-duration: 180ms; pointer-events: none; }
  .ck-root .sticky-buy-btn { display: flex; width: 100%; }
}

/* ── Modais: tabela de preços e galeria ── */
.ck-root .price-modal { position: fixed; inset: 0; z-index: 100; display: flex; align-items: flex-start; justify-content: center; padding: 32px 16px; overflow-y: auto; overscroll-behavior: contain; background: rgba(9,9,11,0.82); animation: ck-fade 200ms var(--ease-out); }
.ck-root .price-modal-card { width: 100%; max-width: 720px; padding: 24px 20px; animation: ck-modal 240ms var(--ease-out); }
.ck-root .price-modal-close { position: absolute; top: 12px; right: 12px; z-index: 3; display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; background: transparent; border: 1px solid var(--border); border-radius: 999px; color: var(--text); cursor: pointer; transition: border-color 150ms ease, transform 150ms var(--ease-out); }
.ck-root .price-modal-close svg { width: 18px; height: 18px; }
@media (hover: hover) and (pointer: fine) { .ck-root .price-modal-close:hover { border-color: var(--accent); } }
.ck-root .price-modal-close:active { transform: scale(0.95); }
.ck-root .price-modal-head { padding: 4px 48px 20px 0; margin-bottom: 20px; border-bottom: 1px solid var(--border); }
.ck-root .price-modal-sub { margin-top: 8px; font-size: 14px; color: var(--muted); }
.ck-root .price-version { margin-bottom: 28px; }
.ck-root .price-version-title { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
.ck-root .price-version-name { font-family: 'Bebas Neue', Impact, sans-serif; font-weight: 400; font-size: 26px; line-height: 1; letter-spacing: 0.02em; color: var(--text); }
.ck-root .price-version-tag { font-size: 12px; color: var(--muted); }
.ck-root .price-subgroup { margin-bottom: 12px; }
.ck-root .price-subgroup-title { padding: 0 2px 6px; font-size: 13px; font-weight: 600; color: var(--text-2); }
.ck-root .price-table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 8px; }
.ck-root .price-table { width: 100%; min-width: 360px; border-collapse: collapse; }
.ck-root .price-table th { padding: 10px 8px; background: var(--bg); border-bottom: 1px solid var(--border); font-size: 12px; font-weight: 600; color: var(--muted); text-align: center; }
.ck-root .price-table th:first-child { text-align: left; padding-left: 12px; }
.ck-root .price-table td { padding: 10px 8px; text-align: center; border-bottom: 1px solid var(--border); }
.ck-root .price-table tbody tr:last-child td { border-bottom: none; }
.ck-root .price-size-name { padding-left: 4px; font-size: 14px; font-weight: 600; color: var(--text); text-align: left; }
.ck-root .price-size-dim { display: flex; flex-direction: column; gap: 1px; margin-top: 4px; padding-left: 4px; font-size: 11px; color: var(--muted); text-align: left; font-variant-numeric: tabular-nums; }
.ck-root .price-size-dim strong { color: var(--text-2); font-weight: 600; }
.ck-root .price-size-total { color: var(--text-2); font-weight: 600; margin-top: 2px; }
.ck-root .price-cell { font-size: 15px; font-weight: 700; color: var(--accent); font-variant-numeric: tabular-nums; white-space: nowrap; }
.ck-root .price-extra { display: flex; align-items: center; justify-content: space-between; margin-top: 8px; padding: 10px 12px; border: 1px dashed var(--border); border-radius: 8px; font-size: 13px; color: var(--text-2); }
.ck-root .price-extra strong { color: var(--accent); font-weight: 700; font-variant-numeric: tabular-nums; }
.ck-root .price-modal-cta { display: flex; width: 100%; margin-top: 8px; }
.ck-root .gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; margin-bottom: 20px; }
.ck-root .gallery-card { display: flex; flex-direction: column; overflow: hidden; background: var(--bg); border: 1px solid var(--border); border-radius: 8px; }
.ck-root .gallery-img-wrap { aspect-ratio: 1 / 1; background: #000; overflow: hidden; }
.ck-root .gallery-img-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ck-root .gallery-card-body { padding: 10px 12px 14px; }
.ck-root .gallery-card-body h3 { margin: 0 0 4px; font-size: 14px; font-weight: 600; color: var(--text); }
.ck-root .gallery-card-body p { margin: 0; font-size: 13px; line-height: 1.45; color: var(--muted); }
@media (max-width: 520px) {
  .ck-root .price-modal { padding: 12px 8px; }
  .ck-root .price-modal-card { padding: 20px 14px; }
  .ck-root .price-cell { font-size: 14px; }
  .ck-root .price-table th, .ck-root .price-table td { padding: 8px 4px; }
}

/* ── Movimento: entradas curtas, preço que muda dá um fade, nada além de 300ms ── */
@keyframes ck-fade { from { opacity: 0; } }
@keyframes ck-fade-meio { from { opacity: 0.5; } }
@keyframes ck-entrada { from { opacity: 0; transform: translateY(8px); } }
@keyframes ck-modal { from { opacity: 0; transform: scale(0.97); } }
@keyframes ck-preco { from { opacity: 0.35; transform: translateY(3px); } }
.ck-root .ck-preco { display: inline-block; animation: ck-preco 200ms var(--ease-out); }
.ck-root .ck-swap { animation: ck-fade 200ms var(--ease-out); }

/*
 * Reduzir movimento: sem deslocamento nem escala; os fades curtos que explicam a mudança ficam.
 * O index.css zera TODAS as durações com "* { …: 0.01ms !important }" — por isso as durações
 * daqui levam !important (a especificidade de .ck-root vence o *), senão estes fades nunca rodam.
 */
@media (prefers-reduced-motion: reduce) {
  /* A unidade nova parte de meia opacidade: a rolagem instantânea até ela não faz a tela piscar escura */
  .ck-root .col { animation: ck-fade-meio 150ms ease-out backwards; animation-duration: 150ms !important; }
  .ck-root .bainha-tipos, .ck-root .price-modal-card { animation: ck-fade 150ms ease-out backwards; animation-duration: 150ms !important; }
  .ck-root .ck-preco { animation: ck-fade 150ms ease-out; animation-duration: 150ms !important; }
  .ck-root .foto-camada.is-nova { filter: none; transition: opacity 150ms ease-out; transition-duration: 150ms !important; }
  .ck-root .carousel-card { transform: none; filter: none; transition: opacity 150ms ease-out, border-color 150ms ease; transition-duration: 150ms !important; }
  .ck-root .carousel-dots span { transition: none; }
  .ck-root .sticky-buy, .ck-root .sticky-buy.is-oculta { transition: opacity 150ms ease-out; transition-duration: 150ms !important; }
  .ck-root .sticky-buy.is-oculta { transform: none; opacity: 0; }
  .ck-root .btn-cta:active, .ck-root .btn-outline:active, .ck-root .qty-choice:active, .ck-root .finish-btn:active,
  .ck-root .bainha-extra:active, .ck-root .build-item:active, .ck-root .build-add:active, .ck-root .col-remove:active,
  .ck-root .sls-card:active, .ck-root .carousel-card.is-front:active, .ck-root .price-modal-close:active { transform: none; }
  .ck-root .sls-card:hover .sls-arrow { transform: none; }
}
`;
