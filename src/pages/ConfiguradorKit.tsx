import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, Timer, X } from 'lucide-react';
import { useExchangeRate } from '@/hooks/useExchangeRate';
import { supabase } from '@/integrations/supabase/client';
import { BarraMontagem } from '@/components/push-dagger/BarraMontagem';
import { CarrosselReceitas } from '@/components/push-dagger/CarrosselReceitas';
import { EscolhaQuantidade, type Escolha } from '@/components/push-dagger/EscolhaQuantidade';
import { FotoTroca } from '@/components/push-dagger/FotoTroca';
import { cssConfigurador } from '@/components/push-dagger/estilos';
import kaowzLogo from '@/assets/kaowz-logo.png';
import kitCard from '@/assets/push-dagger-kit-card.jpeg';
import imgAcetinada from '@/assets/push-dagger-acetinada.jpeg';
import imgStoneWashed from '@/assets/push-dagger-stone-washed.jpeg';
import imgTactical from '@/assets/push-dagger-tactical.jpeg';

export type FinishKey = 'satin' | 'sw' | 'tac';
export type SizeKey = 'standard' | 'compact' | 'micro';
type QtyKey = 1 | 2 | 3;
export type VersionKey = 'standard' | 'nonmetallic' | 'blue';
export type AcoKey = 'sandvik' | 'inox';
export type EmpunhaduraKey = 'g10' | 'micarta';

export const FINISH_NAMES: Record<FinishKey, string> = {
  satin: 'Acetinada',
  sw: 'Stone Washed',
  tac: 'Tactical',
};
export const FINISH_KEYS: FinishKey[] = ['satin', 'sw', 'tac'];

export const ACO_NAMES: Record<AcoKey, string> = {
  sandvik: 'Sandvik 14C28N',
  inox: 'Inox AISI 420',
};
export const ACO_KEYS: AcoKey[] = ['sandvik', 'inox'];

export const EMPUNHADURA_NAMES: Record<EmpunhaduraKey, string> = {
  g10: 'G10 Black',
  micarta: 'Micarta Grafite',
};
export const EMPUNHADURA_KEYS: EmpunhaduraKey[] = ['g10', 'micarta'];

export type BainhaExtraKey = 'velada' | 'multi';
export const BAINHA_EXTRA_NAMES: Record<BainhaExtraKey, string> = {
  velada: 'Velada',
  multi: 'Multifuncional',
};
export const BAINHA_EXTRA_KEYS: BainhaExtraKey[] = ['velada', 'multi'];

export const SIZE_LIST: { key: SizeKey; name: string; bladeMm: number; gripMm: number }[] = [
  { key: 'standard', name: 'STANDARD', bladeMm: 62.49, gripMm: 87.97 },
  { key: 'compact',  name: 'COMPACT',  bladeMm: 52.74, gripMm: 73.84 },
  { key: 'micro',    name: 'MICRO',    bladeMm: 37.16, gripMm: 68.51 },
];

/** Matriz de preços de LANÇAMENTO (11/06) por tamanho × aço × empunhadura × acabamento — versão Standard. */
export type AcoEmpunhaduraPrices = Record<SizeKey, Record<AcoKey, Record<EmpunhaduraKey, Record<FinishKey, number>>>>;

/** Matriz de imagens por tamanho × aço × empunhadura × acabamento — usada na versão Metálica. */
export type AcoEmpunhaduraImages = Record<SizeKey, Record<AcoKey, Record<EmpunhaduraKey, Record<FinishKey, string>>>>;

const STANDARD_PRICES_BY_CONFIG: AcoEmpunhaduraPrices = {
  micro: {
    sandvik: {
      g10: { satin: 515, sw: 535, tac: 625 },
      micarta: { satin: 400, sw: 420, tac: 510 },
    },
    inox: {
      g10: { satin: 455, sw: 475, tac: 565 },
      micarta: { satin: 340, sw: 360, tac: 450 },
    },
  },
  compact: {
    sandvik: {
      g10: { satin: 645, sw: 665, tac: 755 },
      micarta: { satin: 530, sw: 550, tac: 640 },
    },
    inox: {
      g10: { satin: 585, sw: 605, tac: 695 },
      micarta: { satin: 470, sw: 490, tac: 580 },
    },
  },
  standard: {
    sandvik: {
      g10: { satin: 785, sw: 835, tac: 940 },
      micarta: { satin: 670, sw: 720, tac: 825 },
    },
    inox: {
      g10: { satin: 725, sw: 775, tac: 880 },
      micarta: { satin: 610, sw: 660, tac: 765 },
    },
  },
};

export const WHATSAPP_PHONE_DEFAULT = '5528999025695';
export const VERSION_LIST: { key: VersionKey; label: string }[] = [
  { key: 'standard', label: 'Metálica' },
  { key: 'nonmetallic', label: 'Non Metallic' },
  { key: 'blue', label: 'Blue (Treino)' },
];

export interface VersionTexts {
  /** Nome curto exibido na aba de versão */
  tabLabel: string;
  /** Linha pequena acima do título */
  eyebrow: string;
  /** Título principal (use {KIT} para destacar em amarelo) */
  heroTitle: string;
  /** Descrição abaixo do título */
  heroDesc: string;
  /** Texto do botão CTA */
  ctaText: string;
  /** Bloco de referência (rodapé) */
  refEyebrow: string;
  refTitle: string;
  refLabel: string;
  refSub: string;
  /** Nota final */
  footerNote: string;
}

export interface VersionConfig {
  texts: VersionTexts;
  /** Se true, mostra os 3 acabamentos (Acetinada/SW/Tactical). Se false, apenas tamanho. */
  hasFinishes: boolean;
  prices: Record<SizeKey, Record<FinishKey, number>>;
  /** Se true, mostra seletores de Aço e Empunhadura, com preços vindos de pricesByConfig. */
  hasAcoEmpunhadura?: boolean;
  /** Matriz de preços por tamanho × aço × empunhadura × acabamento (somente quando hasAcoEmpunhadura). */
  pricesByConfig?: AcoEmpunhaduraPrices;
  imagesBySize: Record<SizeKey, Record<FinishKey, string>>;
  /** Matriz de imagens por tamanho × aço × empunhadura × acabamento (somente quando hasAcoEmpunhadura). */
  imagesByConfig?: AcoEmpunhaduraImages;
  kitImage: string;
  discountByQty: Record<QtyKey, number>;
  bainhaExtraPrice: number;
}

/**
 * Dado técnico de cada opção, mostrado embaixo do nome (ex.: "60 HRC").
 * Valores validados pela Kaowz — ver docs/ideas/push-dagger-escolha-consciente.md.
 * Editável no admin (etapa "Especificações"); texto vazio = não exibe.
 */
export interface OptionSpecs {
  versao: Record<VersionKey, string>;
  aco: Record<AcoKey, string>;
  tamanho: Record<SizeKey, string>;
  acabamento: Record<FinishKey, string>;
  empunhadura: Record<EmpunhaduraKey, string>;
  bainhaExtra: Record<BainhaExtraKey, string>;
  /** Legenda mínima embaixo do grupo Aço. */
  legendaAco: string;
}

export const DEFAULT_SPECS: OptionSpecs = {
  versao: { standard: 'Aço', nonmetallic: 'G10', blue: 'Para treino' },
  aco: { sandvik: '60 HRC', inox: '58 HRC' },
  tamanho: { standard: 'Lâmina 62,5 mm', compact: 'Lâmina 52,7 mm', micro: 'Lâmina 37,2 mm' },
  acabamento: { satin: 'Brilho clássico', sw: 'Esconde riscos', tac: 'Não reflete' },
  empunhadura: { g10: 'À prova d\'água', micarta: 'Toque natural' },
  bainhaExtra: { velada: 'Porte discreto', multi: 'Várias posições' },
  legendaAco: 'HRC = dureza do aço',
};

export interface KitConfig {
  /** Dado técnico de cada opção (escolha consciente). */
  specs: OptionSpecs;
  whatsappPhone: string;
  /** Descontos globais (%) aplicados a todo o pedido por quantidade total de unidades */
  discountByQty: Record<QtyKey, number>;
  /** Mensagem do cupom exibida quando há desconto. Use {pct} como placeholder. */
  cupomMessage: string;
  versions: Record<VersionKey, VersionConfig>;
}

/** Sem mensagem padrão: o cupom só aparece quando há uma mensagem salva no admin. */
export const DEFAULT_CUPOM_MESSAGE = '';

/**
 * Texto de lançamento (11/06) que a migração inicial gravou no banco. Ele não conta como
 * "mensagem salva no admin": é tratado como vazio para não voltar a aparecer na página.
 */
const CUPOM_LANCAMENTO_LEGADO = 'LANÇAMENTO 11/06 · 10% OFF + 10× sem juros nas configurações Micro e Compact (Sandvik 14C28N · G10 Black)';

/**
 * Textos antigos do Non Metallic (ainda gravados no banco): o material passou a ser descrito
 * como "G10" e a frase "indetectável a sensores" saiu. Trocados ao carregar.
 */
const corrigirTextosNonMetallic = (t: VersionTexts): VersionTexts => ({
  ...t,
  refSub: t.refSub === 'Polímero técnico de alta resistência' ? 'G10' : t.refSub,
  heroDesc: t.heroDesc.replace('leve, discreta e indetectável a sensores', 'leve e discreta'),
});

const defaultImgsForSize = (): Record<FinishKey, string> => ({
  satin: imgAcetinada,
  sw: imgStoneWashed,
  tac: imgTactical,
});

/** Imagens padrão (placeholder) para a matriz tamanho × aço × empunhadura × acabamento. */
const defaultImagesByConfig = (): AcoEmpunhaduraImages => {
  const sizes: SizeKey[] = ['standard', 'compact', 'micro'];
  const result = {} as AcoEmpunhaduraImages;
  sizes.forEach((sk) => {
    result[sk] = {} as AcoEmpunhaduraImages[SizeKey];
    ACO_KEYS.forEach((ak) => {
      result[sk][ak] = {} as AcoEmpunhaduraImages[SizeKey][AcoKey];
      EMPUNHADURA_KEYS.forEach((ek) => {
        result[sk][ak][ek] = defaultImgsForSize();
      });
    });
  });
  return result;
};

const baseTexts = (over: Partial<VersionTexts>): VersionTexts => ({
  tabLabel: 'Original',
  eyebrow: '— Push Dagger Series —',
  heroTitle: 'MONTE SEU {KIT}',
  heroDesc:
    'A evolução de um ícone da defesa pessoal. Escolha quantas unidades quer e configure cada uma.',
  ctaText: 'Quero Comprar Agora',
  refEyebrow: '— Referência Visual —',
  refTitle: 'Linha Push Dagger',
  refLabel: 'Standard · Compact · Micro',
  refSub: 'Acetinada · Stone Washed · Tactical',
  footerNote:
    'Garantia vitalícia · Afiação vitalícia gratuita · Certificado oficial · Cartão premium gravado a laser\nVenda exclusiva para maiores de 18 anos.',
  ...over,
});

const buildVersion = (over: Partial<VersionConfig> & { texts: VersionTexts }): VersionConfig => ({
  hasFinishes: true,
  // Preços de LANÇAMENTO (Sandvik 14C28N + G10 Black) — 11/06 18h
  prices: {
    standard: { satin: 705, sw: 750, tac: 845 },
    compact:  { satin: 580, sw: 600, tac: 680 },
    micro:    { satin: 465, sw: 480, tac: 560 },
  },
  imagesBySize: {
    standard: defaultImgsForSize(),
    compact: defaultImgsForSize(),
    micro: defaultImgsForSize(),
  },
  kitImage: kitCard,
  discountByQty: { 1: 0, 2: 0, 3: 0 },
  bainhaExtraPrice: 115,
  ...over,
});

export const DEFAULT_CONFIG: KitConfig = {
  specs: DEFAULT_SPECS,
  whatsappPhone: WHATSAPP_PHONE_DEFAULT,
  discountByQty: { 1: 0, 2: 0, 3: 0 },
  cupomMessage: DEFAULT_CUPOM_MESSAGE,
  versions: {
    standard: buildVersion({
      texts: baseTexts({ tabLabel: 'Metálica' }),
      hasAcoEmpunhadura: true,
      pricesByConfig: STANDARD_PRICES_BY_CONFIG,
      imagesByConfig: defaultImagesByConfig(),
    }),
    nonmetallic: buildVersion({
      hasFinishes: false,
      prices: {
        standard: { satin: 395, sw: 395, tac: 395 },
        compact:  { satin: 345, sw: 345, tac: 345 },
        micro:    { satin: 290, sw: 290, tac: 290 },
      },
      texts: baseTexts({
        tabLabel: 'Non Metallic',
        eyebrow: '— Push Dagger Non Metallic —',
        heroTitle: 'PUSH DAGGER {NON METALLIC}',
        heroDesc:
          'Versão totalmente não metálica — leve e discreta. Perfeita para o porte diário.',
        refTitle: 'Linha Non Metallic',
        refLabel: 'Standard · Compact · Micro',
        refSub: 'G10',
      }),
    }),
    blue: buildVersion({
      hasFinishes: false,
      prices: {
        standard: { satin: 300, sw: 300, tac: 300 },
        compact:  { satin: 275, sw: 275, tac: 275 },
        micro:    { satin: 250, sw: 250, tac: 250 },
      },
      texts: baseTexts({
        tabLabel: 'Blue (Treino)',
        eyebrow: '— Push Dagger Blue —',
        heroTitle: 'PUSH DAGGER {BLUE TREINO}',
        heroDesc:
          'Lâmina de treino em polímero azul — segura, resistente e fiel à ergonomia da Push Dagger original.',
        refTitle: 'Linha Blue · Treino',
        refLabel: 'Standard · Compact · Micro',
        refSub: 'Polímero azul de treinamento',
      }),
    }),
  },
};

/** Tabela chave/valor no Supabase usada para persistir a config (textos, preços, imagens, descontos). */
export const CONFIG_TABLE = 'push_dagger_config' as const;

/** Carrega a config salva no Supabase, mesclando com os padrões para campos ausentes. */
export async function loadKitConfig(): Promise<KitConfig> {
  try {
    const { data, error } = await supabase.from(CONFIG_TABLE).select('chave, valor');
    if (error || !data) return DEFAULT_CONFIG;
    const map: Record<string, string> = {};
    data.forEach((r) => {
      if (r.valor != null) map[r.chave] = r.valor;
    });
    const parseJson = (key: string) => {
      try {
        return map[key] ? JSON.parse(map[key]) : undefined;
      } catch {
        return undefined;
      }
    };
    return mergeConfig({
      specs: parseJson('option_specs'),
      whatsappPhone: map.whatsapp_phone,
      cupomMessage: map.cupom_message,
      discountByQty: parseJson('discount_by_qty'),
      versions: {
        standard: parseJson('version_standard'),
        nonmetallic: parseJson('version_nonmetallic'),
        blue: parseJson('version_blue'),
      },
    });
  } catch {
    return DEFAULT_CONFIG;
  }
}

/** Mantém apenas URLs persistíveis (http/https); troca as demais por "" (= "sem imagem salva"). */
function sanitizeFinishImages(imgs: Record<FinishKey, string>): Record<FinishKey, string> {
  const result = {} as Record<FinishKey, string>;
  (Object.keys(imgs) as FinishKey[]).forEach((finish) => {
    result[finish] = isImagemPersistivel(imgs[finish]) ? imgs[finish] : '';
  });
  return result;
}

function sanitizeImagesByConfig(imgs: AcoEmpunhaduraImages): AcoEmpunhaduraImages {
  const sizes: SizeKey[] = ['standard', 'compact', 'micro'];
  const result = {} as AcoEmpunhaduraImages;
  sizes.forEach((sk) => {
    result[sk] = {} as AcoEmpunhaduraImages[SizeKey];
    ACO_KEYS.forEach((ak) => {
      result[sk][ak] = {} as AcoEmpunhaduraImages[SizeKey][AcoKey];
      EMPUNHADURA_KEYS.forEach((ek) => {
        result[sk][ak][ek] = sanitizeFinishImages(imgs[sk][ak][ek]);
      });
    });
  });
  return result;
}

/**
 * Remove caminhos locais do build (ex: "/assets/foo-<hash>.jpeg") antes de salvar —
 * eles só são válidos no build vigente no momento do save e quebram no próximo deploy.
 * Sem isso, salvar sem trocar uma foto reintroduz o mesmo bug de imagem quebrada.
 */
function sanitizeVersionForSave(v: VersionConfig): VersionConfig {
  return {
    ...v,
    imagesBySize: {
      standard: sanitizeFinishImages(v.imagesBySize.standard),
      compact: sanitizeFinishImages(v.imagesBySize.compact),
      micro: sanitizeFinishImages(v.imagesBySize.micro),
    },
    imagesByConfig: v.imagesByConfig ? sanitizeImagesByConfig(v.imagesByConfig) : v.imagesByConfig,
    kitImage: isImagemPersistivel(v.kitImage) ? v.kitImage : '',
  };
}

/** Salva a config no Supabase, persistindo para todos os visitantes/dispositivos. */
export async function saveKitConfig(cfg: KitConfig): Promise<void> {
  const rows = [
    { chave: 'whatsapp_phone', valor: cfg.whatsappPhone },
    { chave: 'discount_by_qty', valor: JSON.stringify(cfg.discountByQty) },
    { chave: 'cupom_message', valor: cfg.cupomMessage },
    { chave: 'version_standard', valor: JSON.stringify(sanitizeVersionForSave(cfg.versions.standard)) },
    { chave: 'version_nonmetallic', valor: JSON.stringify(sanitizeVersionForSave(cfg.versions.nonmetallic)) },
    { chave: 'version_blue', valor: JSON.stringify(sanitizeVersionForSave(cfg.versions.blue)) },
    { chave: 'option_specs', valor: JSON.stringify(cfg.specs) },
  ];
  const { error } = await supabase.from(CONFIG_TABLE).upsert(rows, { onConflict: 'chave' });
  if (error) throw error;
}

/** Mescla a matriz de preços tamanho × aço × empunhadura × acabamento, mantendo defaults para combos ausentes. */
function mergeAcoEmpunhaduraPrices(
  base: AcoEmpunhaduraPrices | undefined,
  p: any,
): AcoEmpunhaduraPrices | undefined {
  if (!base) return undefined;
  const sizes: SizeKey[] = ['standard', 'compact', 'micro'];
  const result = {} as AcoEmpunhaduraPrices;
  sizes.forEach((sk) => {
    result[sk] = {} as AcoEmpunhaduraPrices[SizeKey];
    ACO_KEYS.forEach((ak) => {
      result[sk][ak] = {} as AcoEmpunhaduraPrices[SizeKey][AcoKey];
      EMPUNHADURA_KEYS.forEach((ek) => {
        result[sk][ak][ek] = {
          ...base[sk][ak][ek],
          ...(p?.[sk]?.[ak]?.[ek] || {}),
        };
      });
    });
  });
  return result;
}

/**
 * Só aceita como "imagem real" uma URL http(s) (Supabase Storage). Caminhos locais
 * (ex: "/assets/foo-<hash>.jpeg") são referências ao build do Vite no momento do save —
 * o hash muda a cada novo deploy, então esses caminhos ficam quebrados para sempre se
 * forem persistidos. Rejeitá-los aqui faz o app cair de volta no placeholder do build atual
 * em vez de manter uma imagem quebrada indefinidamente.
 */
function isImagemPersistivel(url: unknown): url is string {
  return typeof url === 'string' && /^https?:\/\//.test(url);
}

/** Mescla um objeto finish→url, descartando valores salvos que não sejam URLs reais. */
function mergeFinishImages<T extends Partial<Record<FinishKey, string>>>(
  base: T,
  saved: any,
): T {
  const result = { ...base };
  (Object.keys(base) as FinishKey[]).forEach((finish) => {
    const savedUrl = saved?.[finish];
    if (isImagemPersistivel(savedUrl)) {
      (result as any)[finish] = savedUrl;
    }
  });
  return result;
}

/** Mescla a matriz de imagens tamanho × aço × empunhadura × acabamento, mantendo defaults para combos ausentes. */
function mergeImagesByConfig(
  base: AcoEmpunhaduraImages | undefined,
  p: any,
): AcoEmpunhaduraImages | undefined {
  if (!base) return undefined;
  const sizes: SizeKey[] = ['standard', 'compact', 'micro'];
  const result = {} as AcoEmpunhaduraImages;
  sizes.forEach((sk) => {
    result[sk] = {} as AcoEmpunhaduraImages[SizeKey];
    ACO_KEYS.forEach((ak) => {
      result[sk][ak] = {} as AcoEmpunhaduraImages[SizeKey][AcoKey];
      EMPUNHADURA_KEYS.forEach((ek) => {
        result[sk][ak][ek] = mergeFinishImages(base[sk][ak][ek], p?.[sk]?.[ak]?.[ek]);
      });
    });
  });
  return result;
}

function mergeVersion(base: VersionConfig, p: any): VersionConfig {
  if (!p) return base;
  return {
    ...base,
    ...p,
    texts: { ...base.texts, ...(p.texts || {}) },
    prices: {
      standard: { ...base.prices.standard, ...(p?.prices?.standard || {}) },
      compact: { ...base.prices.compact, ...(p?.prices?.compact || {}) },
      micro: { ...base.prices.micro, ...(p?.prices?.micro || {}) },
    },
    pricesByConfig: mergeAcoEmpunhaduraPrices(base.pricesByConfig, p?.pricesByConfig),
    imagesByConfig: mergeImagesByConfig(base.imagesByConfig, p?.imagesByConfig),
    imagesBySize: {
      standard: mergeFinishImages(base.imagesBySize.standard, p?.imagesBySize?.standard),
      compact: mergeFinishImages(base.imagesBySize.compact, p?.imagesBySize?.compact),
      micro: mergeFinishImages(base.imagesBySize.micro, p?.imagesBySize?.micro),
    },
    kitImage: isImagemPersistivel(p?.kitImage) ? p.kitImage : base.kitImage,
    discountByQty: { ...base.discountByQty, ...(p?.discountByQty || {}) },
  };
}

/** Mescla as especificações salvas com os padrões. Texto vazio salvo no admin é mantido (= não exibir). */
function mergeSpecs(p: any): OptionSpecs {
  return {
    versao: { ...DEFAULT_SPECS.versao, ...(p?.versao || {}) },
    aco: { ...DEFAULT_SPECS.aco, ...(p?.aco || {}) },
    tamanho: { ...DEFAULT_SPECS.tamanho, ...(p?.tamanho || {}) },
    acabamento: { ...DEFAULT_SPECS.acabamento, ...(p?.acabamento || {}) },
    empunhadura: { ...DEFAULT_SPECS.empunhadura, ...(p?.empunhadura || {}) },
    bainhaExtra: { ...DEFAULT_SPECS.bainhaExtra, ...(p?.bainhaExtra || {}) },
    legendaAco: typeof p?.legendaAco === 'string' ? p.legendaAco : DEFAULT_SPECS.legendaAco,
  };
}

function mergeConfig(p: any): KitConfig {
  // Migra desconto antigo (que estava por versão) para o global, usando o do "standard" se existir
  const legacyDisc = p?.versions?.standard?.discountByQty;
  return {
    specs: mergeSpecs(p?.specs),
    whatsappPhone: p?.whatsappPhone || WHATSAPP_PHONE_DEFAULT,
    discountByQty: {
      ...DEFAULT_CONFIG.discountByQty,
      ...(legacyDisc || {}),
      ...(p?.discountByQty || {}),
    },
    cupomMessage:
      p?.cupomMessage && p.cupomMessage !== CUPOM_LANCAMENTO_LEGADO ? p.cupomMessage : DEFAULT_CUPOM_MESSAGE,
    versions: {
      standard: mergeVersion(DEFAULT_CONFIG.versions.standard, p?.versions?.standard),
      nonmetallic: (() => {
        const v = mergeVersion(DEFAULT_CONFIG.versions.nonmetallic, p?.versions?.nonmetallic);
        return { ...v, texts: corrigirTextosNonMetallic(v.texts) };
      })(),
      blue: mergeVersion(DEFAULT_CONFIG.versions.blue, p?.versions?.blue),
    },
  };
}

const BRL = (n: number) =>
  n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0, maximumFractionDigits: 0 });

interface UnitConfig {
  version: VersionKey;
  size: SizeKey;
  finish: FinishKey;
  bainhaExtra: boolean;
  bainhaExtraTipo: BainhaExtraKey;
  aco: AcoKey;
  empunhadura: EmpunhaduraKey;
}

const newUnit = (): UnitConfig => ({
  version: 'standard',
  size: 'standard',
  finish: 'sw',
  bainhaExtra: false,
  bainhaExtraTipo: 'multi',
  aco: 'sandvik',
  empunhadura: 'g10',
});

/**
 * Receitas: pontos de partida guiados pelo uso ("Para que você vai usar?").
 * O cliente escolhe uma e ajusta o resto nas opções abaixo.
 * Edite títulos, textos e combinações aqui — as chaves precisam existir nas listas acima.
 */
interface Receita {
  id: string;
  titulo: string;
  unidade: Partial<UnitConfig>;
}

const RECEITAS: Receita[] = [
  {
    id: 'diario',
    titulo: 'Porte diário',
    unidade: { version: 'standard', size: 'micro', aco: 'sandvik', empunhadura: 'g10', finish: 'sw' },
  },
  {
    id: 'equilibrio',
    titulo: 'Equilíbrio',
    unidade: { version: 'standard', size: 'compact', aco: 'sandvik', empunhadura: 'g10', finish: 'sw' },
  },
  {
    id: 'alcance',
    titulo: 'Alcance máximo',
    unidade: { version: 'standard', size: 'standard', aco: 'sandvik', empunhadura: 'g10', finish: 'tac' },
  },
  {
    id: 'non-metallic',
    titulo: 'Non Metallic',
    unidade: { version: 'nonmetallic', size: 'standard' },
  },
];

/** A unidade bate com a receita? (só compara os campos que a receita define) */
const segueReceita = (u: UnitConfig, r: Receita) =>
  (Object.keys(r.unidade) as (keyof UnitConfig)[]).every((k) => u[k] === r.unidade[k]);

/** Ordem dos tamanhos do Kit Collector (a 3ª escolha do topo e o "Leve a linha completa"). */
const TAMANHOS_COLECAO: SizeKey[] = ['standard', 'compact', 'micro'];

/** As 3 unidades do Kit Collector: os três tamanhos na configuração padrão. */
const unidadesColecao = (): UnitConfig[] => TAMANHOS_COLECAO.map((size) => ({ ...newUnit(), size }));

/** As unidades são os três tamanhos, um de cada? */
const ehColecao = (lista: UnitConfig[]) =>
  lista.length === 3 && TAMANHOS_COLECAO.every((s) => lista.some((u) => u.size === s));

const prefereMenosMovimento = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const rolagem = (): ScrollBehavior => (prefereMenosMovimento() ? 'auto' : 'smooth');

/** Dado técnico embaixo do nome da opção (some quando o texto está vazio). */
function OptSpec({ texto }: { texto?: string }) {
  return texto ? <span className="opt-spec">{texto}</span> : null;
}

/** Um grupo de opções ("Tamanho", "Aço"…) com o rótulo ligado ao grupo para leitores de tela. */
function GrupoOpcoes({ id, rotulo, legenda, children }: { id: string; rotulo: string; legenda?: string; children: ReactNode }) {
  return (
    <div className="opt-section" role="group" aria-labelledby={id}>
      <div id={id} className="opt-label">{rotulo}</div>
      {children}
      {legenda && <p className="opt-legend">{legenda}</p>}
    </div>
  );
}

interface BotaoOpcaoProps {
  ativo: boolean;
  nome: string;
  spec?: string;
  onClick: (e: ReactMouseEvent<HTMLButtonElement>) => void;
  /** Amostra (foto) acima do nome — usada no Acabamento. */
  amostra?: string;
}

function BotaoOpcao({ ativo, nome, spec, onClick, amostra }: BotaoOpcaoProps) {
  return (
    <button
      type="button"
      aria-pressed={ativo}
      className={`finish-btn ${amostra ? 'finish-swatch' : ''} ${ativo ? 'active' : ''}`}
      onClick={onClick}
    >
      {amostra && <img className="swatch-img" src={amostra} alt="" loading="lazy" decoding="async" />}
      <span className="finish-name">{nome}</span>
      <OptSpec texto={spec} />
    </button>
  );
}

export default function ConfiguradorKit() {
  const [searchParams] = useSearchParams();
  const isInternacional = searchParams.get('intl') === '1';

  // Conversão internacional — mesma fonte de dados do catálogo público internacional
  const [currency, setCurrency] = useState('USD');
  const [marginGlobal, setMarginGlobal] = useState(0);
  const [exchangeMode, setExchangeMode] = useState<'auto' | 'manual'>('auto');
  const [manualRates, setManualRates] = useState<Record<string, number>>({});
  const [manualRatesUpdatedAt, setManualRatesUpdatedAt] = useState<string | null>(null);

  const exchange = useExchangeRate({
    mode: exchangeMode,
    baseCurrency: 'BRL',
    manualRates,
    manualRatesUpdatedAt,
  });

  useEffect(() => {
    if (!isInternacional) return;
    supabase
      .from('config_publico_internacional')
      .select('chave, valor')
      .then(({ data }) => {
        if (!data) return;
        const map: Record<string, string> = {};
        data.forEach((d: any) => { map[d.chave] = d.valor; });
        if (map.default_currency) setCurrency(map.default_currency);
        if (map.exchange_mode) setExchangeMode(map.exchange_mode === 'manual' ? 'manual' : 'auto');
        const margem = map.margin_global ?? map.margin_percent;
        if (margem) setMarginGlobal(parseFloat(margem) || 0);
        if (map.manual_rates) {
          try { setManualRates(JSON.parse(map.manual_rates)); } catch { /* noop */ }
        }
        if (map.manual_rates_updated_at) setManualRatesUpdatedAt(map.manual_rates_updated_at);
      });
  }, [isInternacional]);

  const money = useCallback(
    (n: number) =>
      isInternacional
        ? exchange.convertAndFormat(n * (1 + marginGlobal / 100), currency)
        : BRL(n),
    [isInternacional, exchange, marginGlobal, currency],
  );

  const [cfg, setCfg] = useState<KitConfig>(DEFAULT_CONFIG);
  const [qty, setQty] = useState<QtyKey>(1);
  const [units, setUnits] = useState<UnitConfig[]>([newUnit(), newUnit(), newUnit()]);
  const [showTable, setShowTable] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [galleryItems, setGalleryItems] = useState<Array<{ id: string; titulo: string; descricao: string | null; imagem_url: string }>>([]);
  useEffect(() => {
    supabase
      .from('push_dagger_galeria')
      .select('id, titulo, descricao, imagem_url')
      .eq('ativo', true)
      .order('ordem', { ascending: true })
      .then(({ data }) => setGalleryItems(data ?? []));
  }, []);

  useEffect(() => {
    let active = true;
    loadKitConfig().then((c) => {
      if (active) setCfg(c);
    });
    return () => {
      active = false;
    };
  }, []);

  // Pré-carrega todas as imagens das versões/tamanhos/acabamentos para troca instantânea
  useEffect(() => {
    const urls = new Set<string>();
    Object.values(cfg.versions).forEach((ver) => {
      (['standard', 'compact', 'micro'] as SizeKey[]).forEach((sk) => {
        Object.values(ver.imagesBySize[sk] || {}).forEach((u) => {
          if (u) urls.add(u);
        });
        if (ver.imagesByConfig) {
          ACO_KEYS.forEach((ak) => {
            EMPUNHADURA_KEYS.forEach((ek) => {
              Object.values(ver.imagesByConfig![sk][ak][ek] || {}).forEach((u) => {
                if (u) urls.add(u);
              });
            });
          });
        }
      });
    });
    urls.forEach((src) => {
      const im = new Image();
      im.decoding = 'async';
      im.src = src;
    });
  }, [cfg]);

  // Modais fecham com Esc
  useEffect(() => {
    if (!showTable && !showGallery) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setShowTable(false);
      setShowGallery(false);
    };
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, [showTable, showGallery]);

  // Versão usada para textos gerais (cta/ref/rodapé)
  const baseV = cfg.versions.standard;
  const activeUnits = units.slice(0, qty);

  const unitPrice = (u: UnitConfig) => {
    const ver = cfg.versions[u.version];
    if (ver.hasAcoEmpunhadura && ver.pricesByConfig) {
      return ver.pricesByConfig[u.size][u.aco][u.empunhadura][u.finish];
    }
    return ver.prices[u.size][u.finish];
  };
  const unitExtraPrice = (u: UnitConfig) => cfg.versions[u.version].bainhaExtraPrice;

  /** Foto da combinação (a mesma matriz que o admin preenche). */
  const unitImage = (u: UnitConfig) => {
    const ver = cfg.versions[u.version];
    return ver.hasAcoEmpunhadura && ver.imagesByConfig
      ? ver.imagesByConfig[u.size][u.aco][u.empunhadura][u.finish]
      : ver.imagesBySize[u.size][u.finish];
  };

  /**
   * Total de um conjunto de unidades. É a MESMA conta para a barra, as escolhas do topo,
   * o "Leve a linha completa" e a mensagem do WhatsApp — assim os números nunca divergem.
   * Desconto por quantidade só em Compact e Micro; Standard mantém preço cheio.
   */
  const calcularTotal = (lista: UnitConfig[], q: QtyKey) => {
    const subtotal = lista.reduce((s, u) => s + unitPrice(u), 0);
    const extra = lista.reduce((s, u) => s + (u.bainhaExtra ? unitExtraPrice(u) : 0), 0);
    const pct = cfg.discountByQty[q] || 0;
    const descontavel = lista.reduce((s, u) => {
      if (u.size === 'standard') return s;
      return s + unitPrice(u) + (u.bainhaExtra ? unitExtraPrice(u) : 0);
    }, 0);
    const desconto = Math.round(descontavel * (pct / 100));
    return { antes: subtotal + extra, pct, desconto, total: subtotal + extra - desconto };
  };

  const configRef = useRef<HTMLDivElement>(null);

  // ── Barra de montagem: navegação entre unidades com o mínimo de movimentos ──
  /** Card de cada unidade — tocar na miniatura da barra rola até ele. */
  const unitRefs = useRef<(HTMLElement | null)[]>([]);
  const verUnidade = (i: number) => unitRefs.current[i]?.scrollIntoView({ behavior: rolagem(), block: 'start' });

  // Ao adicionar uma unidade o card dela só existe depois do render: guardamos o destino e rolamos aqui.
  const [rolarPara, setRolarPara] = useState<number | null>(null);
  useEffect(() => {
    if (rolarPara === null) return;
    verUnidade(rolarPara);
    setRolarPara(null);
  }, [rolarPara, qty]);

  const adicionarUnidade = () => {
    if (qty >= 3) return;
    setQty((qty + 1) as QtyKey);
    setRolarPara(qty); // índice da unidade nova
  };

  const removerUnidade = (idx: number) => {
    if (qty <= 1) return;
    setUnits((arr) => [...arr.filter((_, i) => i !== idx), newUnit()]);
    setQty((qty - 1) as QtyKey);
  };

  /** "STANDARD" → "Standard" (os nomes estão em maiúsculas na lista, usados também no WhatsApp). */
  const nomeTamanho = (size: SizeKey) => {
    const nome = SIZE_LIST.find((s) => s.key === size)!.name.toLowerCase();
    return nome.charAt(0).toUpperCase() + nome.slice(1);
  };

  /** Escolhas que mudam o visual, em uma linha curta (para a barra do topo). */
  const resumoCurto = (u: UnitConfig) => {
    const ver = cfg.versions[u.version];
    const partes: string[] = [];
    if (u.version !== 'standard') partes.push(ver.texts.tabLabel);
    if (ver.hasFinishes) partes.push(FINISH_NAMES[u.finish]);
    if (ver.hasAcoEmpunhadura) partes.push(EMPUNHADURA_NAMES[u.empunhadura]);
    if (u.bainhaExtra) partes.push('+ bainha extra');
    return partes.join(' · ');
  };

  const updateUnit = (idx: number, patch: Partial<UnitConfig>) => {
    setUnits((arr) => arr.map((u, i) => (i === idx ? { ...u, ...patch } : u)));
  };

  /**
   * A Versão fica abaixo de Aço/Acabamento/Empunhadura e mostra ou esconde esses grupos.
   * Para a tela não pular, o botão tocado fica no mesmo lugar depois da troca.
   */
  const trocarVersao = (el: HTMLElement, idx: number, version: VersionKey) => {
    const antes = el.getBoundingClientRect().top;
    flushSync(() => updateUnit(idx, { version }));
    // O Chrome já compensa sozinho (ancoragem de rolagem); o Safari não. Instantâneo: o html tem scroll suave.
    const desvio = el.getBoundingClientRect().top - antes;
    if (Math.abs(desvio) > 1) window.scrollBy({ top: desvio, behavior: 'instant' as ScrollBehavior });
  };

  const aplicarReceita = (r: Receita) => {
    updateUnit(0, r.unidade);
    configRef.current?.scrollIntoView({ behavior: rolagem(), block: 'start' });
  };

  /** Monta o Kit Collector: os três tamanhos (3ª escolha do topo e o upsell do fim). */
  const montarLinhaCompleta = () => {
    setUnits(unidadesColecao());
    setQty(3);
    setRolarPara(0);
  };

  // Primeira linha do rodapé vira a linha de garantias junto do botão de compra.
  const [linhaGarantias, ...restoRodape] = baseV.texts.footerNote.split('\n');
  const garantias = linhaGarantias.split('·').map((t) => t.trim()).filter(Boolean);

  const resumoAtual = calcularTotal(activeUnits, qty);
  const beforeDiscount = resumoAtual.antes;
  const discountPct = resumoAtual.pct;
  const discountValue = resumoAtual.desconto;
  const total = resumoAtual.total;

  const waMessage = useMemo(() => {
    const header = qty === 1
      ? `Quero esta Push Dagger:`
      : `Quero montar este Kit Push Dagger (${qty} unidades):`;
    const lines = activeUnits.map((u, i) => {
      const ver = cfg.versions[u.version];
      const ex = u.bainhaExtra
        ? ` + Bainha Extra ${BAINHA_EXTRA_NAMES[u.bainhaExtraTipo]} (${money(ver.bainhaExtraPrice)})`
        : '';
      const sizeName = SIZE_LIST.find((s) => s.key === u.size)!.name;
      const finishPart = ver.hasFinishes ? ` — ${FINISH_NAMES[u.finish]}` : '';
      const acoPart = ver.hasAcoEmpunhadura ? ` — ${ACO_NAMES[u.aco]} · ${EMPUNHADURA_NAMES[u.empunhadura]}` : '';
      return `• Unidade ${i + 1}: ${ver.texts.tabLabel} — ${sizeName}${finishPart}${acoPart} (${money(unitPrice(u))})\n   Bainha: Velada${ex}`;
    });
    const desc = discountPct > 0 ? `\nDesconto: ${discountPct}% (-${money(discountValue)})` : '';
    return encodeURIComponent(`${header}\n${lines.join('\n')}${desc}\n\nTotal: ${money(total)}`);
  }, [activeUnits, qty, cfg, discountPct, discountValue, total, money]);

  const waUrl = `https://wa.me/${cfg.whatsappPhone}?text=${waMessage}`;

  // ── As três escolhas do topo: cada uma mostra o total que fica na barra ao ser tocada ──
  const colecaoAtiva = qty === 3 && ehColecao(activeUnits);
  const precoUm = calcularTotal(units.slice(0, 1), 1);
  const precoDois = calcularTotal(units.slice(0, 2), 2);
  const precoColecao = calcularTotal(colecaoAtiva ? activeUnits : unidadesColecao(), 3);
  const precoLinhaCompleta = calcularTotal(unidadesColecao(), 3).total;
  const economia = (r: { desconto: number }) => (r.desconto > 0 ? money(r.desconto) : undefined);

  const escolhas: Escolha[] = [
    {
      id: 'uma',
      titulo: '1 unidade',
      precoValor: precoUm.total,
      precoTexto: money(precoUm.total),
      ativa: qty === 1,
      onEscolher: () => setQty(1),
    },
    {
      id: 'duas',
      titulo: '2 unidades',
      precoValor: precoDois.total,
      precoTexto: money(precoDois.total),
      economiaTexto: economia(precoDois),
      ativa: qty === 2,
      onEscolher: () => setQty(2),
    },
    {
      id: 'colecao',
      titulo: 'Kit Collector',
      detalhe: 'Os 3 tamanhos',
      precoValor: precoColecao.total,
      precoTexto: money(precoColecao.total),
      economiaTexto: economia(precoColecao),
      ativa: colecaoAtiva,
      // Já montado: não desfaz o que o cliente ajustou, só leva até a configuração.
      onEscolher: () => (colecaoAtiva ? verUnidade(0) : montarLinhaCompleta()),
    },
  ];

  const cupomVisivel = discountPct > 0 && cfg.cupomMessage.trim() !== '';

  // Celular: a barra de compra de baixo sai de cena enquanto o botão do fechamento está inteiro na tela
  // (acima da própria barra) — nunca há dois botões iguais à vista, nem nenhum.
  const compraFimRef = useRef<HTMLAnchorElement>(null);
  const [fechamentoNaTela, setFechamentoNaTela] = useState(false);
  useEffect(() => {
    const el = compraFimRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(([e]) => setFechamentoNaTela(e.isIntersecting), {
      rootMargin: '0px 0px -80px 0px', // altura da barra de baixo
      threshold: 1,
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="ck-root">
      <style>{cssConfigurador}</style>

      <header className="ck-header">
        <a href={isInternacional ? '/push-dagger-kaowz?intl=1' : '/push-dagger-kaowz'} className="logo" aria-label="Kaowz">
          <img src={kaowzLogo} alt="Kaowz - Ferramentas de Corte" className="logo-img" />
        </a>
      </header>

      {/* Sempre visível: a(s) Push Dagger(s) montada(s) à esquerda, o total à direita */}
      <BarraMontagem
        itens={activeUnits.map((u) => ({
          imagem: unitImage(u),
          nome: nomeTamanho(u.size),
          resumo: resumoCurto(u),
        }))}
        totalValor={total}
        totalTexto={money(total)}
        totalAntigoTexto={discountValue > 0 ? money(beforeDiscount) : undefined}
        podeAdicionar={qty < 3}
        descontoAoAdicionar={qty < 3 ? cfg.discountByQty[(qty + 1) as QtyKey] || 0 : 0}
        onAdicionar={adicionarUnidade}
        onVerItem={verUnidade}
        linkCompra={waUrl}
        textoCompra={baseV.texts.ctaText}
      />

      <main className="ck-main">
        <h1 className="sr-only">Push Dagger Kaowz — monte a sua</h1>

        {/* Quantidade: as três escolhas grandes (o "+" e o "Remover" são atalhos para o mesmo estado) */}
        <EscolhaQuantidade escolhas={escolhas} />

        {/* Guiado pelo uso: só com 1 unidade (num kit, cada unidade é diferente) */}
        {qty === 1 && (
          <section className="recipes" aria-labelledby="recipes-title">
            <h2 id="recipes-title" className="section-title">Para que você vai usar?</h2>
            <CarrosselReceitas
              itens={RECEITAS.map((r) => {
                const preview: UnitConfig = { ...units[0], ...r.unidade };
                return {
                  id: r.id,
                  titulo: r.titulo,
                  preco: money(unitPrice(preview)),
                  imagem: unitImage(preview),
                  ativa: segueReceita(units[0], r),
                };
              })}
              onEscolher={(i) => aplicarReceita(RECEITAS[i])}
            />
          </section>
        )}

        <div ref={configRef} className={`config-grid grid-${qty}`}>
          {activeUnits.map((u, idx) => {
            const ver = cfg.versions[u.version];
            const sizeMeta = SIZE_LIST.find((s) => s.key === u.size)!;
            const totalMm = sizeMeta.bladeMm + sizeMeta.gripMm;
            const grupo = (nome: string) => `u${idx}-${nome}`;
            return (
              <article
                className={`ck-card col ${qty === 1 ? 'col-wide' : ''}`}
                key={idx}
                data-unidade={idx}
                ref={(el) => { unitRefs.current[idx] = el; }}
              >
                <div className="col-media">
                  <div className="product-card">
                    <FotoTroca
                      src={unitImage(u)}
                      alt={`Push Dagger ${nomeTamanho(u.size)}${ver.hasFinishes ? ` ${FINISH_NAMES[u.finish]}` : ''}`}
                      fallback={defaultImgsForSize()[u.finish]}
                    />
                    {/* Num kit, cada unidade mostra o próprio preço; com 1 unidade o total fica na barra */}
                    {qty > 1 && (
                      <span key={unitPrice(u)} className="product-card-price ck-preco">{money(unitPrice(u))}</span>
                    )}
                  </div>
                </div>

                <div className="col-body">
                  <div className="col-head">
                    <div>
                      <h3 className="col-model">{sizeMeta.name}</h3>
                      <p className="col-dims">
                        {qty > 1 && `Unidade ${idx + 1} · `}Total {totalMm.toFixed(1).replace('.', ',')} mm
                      </p>
                    </div>
                    {/* Num kit, cada unidade pode sair com um toque */}
                    {qty > 1 && (
                      <button
                        type="button"
                        className="col-remove"
                        onClick={() => removerUnidade(idx)}
                        aria-label={`Remover unidade ${idx + 1} do kit`}
                      >
                        <X aria-hidden="true" />
                        Remover
                      </button>
                    )}
                  </div>

                  {/* Ordem: Tamanho → Aço → Acabamento → Empunhadura → Versão → Bainha */}
                  <GrupoOpcoes id={grupo('tamanho')} rotulo="Tamanho">
                    <div className="finish-options">
                      {SIZE_LIST.map((s) => (
                        <BotaoOpcao
                          key={s.key}
                          ativo={u.size === s.key}
                          nome={nomeTamanho(s.key)}
                          spec={cfg.specs.tamanho[s.key]}
                          onClick={() => updateUnit(idx, { size: s.key })}
                        />
                      ))}
                    </div>
                  </GrupoOpcoes>

                  {ver.hasAcoEmpunhadura && (
                    <GrupoOpcoes id={grupo('aco')} rotulo="Aço" legenda={cfg.specs.legendaAco}>
                      <div className="finish-options bainha-options">
                        {ACO_KEYS.map((ak) => (
                          <BotaoOpcao
                            key={ak}
                            ativo={u.aco === ak}
                            nome={ACO_NAMES[ak]}
                            spec={cfg.specs.aco[ak]}
                            onClick={() => updateUnit(idx, { aco: ak })}
                          />
                        ))}
                      </div>
                    </GrupoOpcoes>
                  )}

                  {ver.hasFinishes && (
                    <GrupoOpcoes id={grupo('acabamento')} rotulo="Acabamento">
                      <div className="finish-options">
                        {FINISH_KEYS.map((fk) => (
                          <BotaoOpcao
                            key={fk}
                            ativo={u.finish === fk}
                            nome={FINISH_NAMES[fk]}
                            spec={cfg.specs.acabamento[fk]}
                            amostra={unitImage({ ...u, finish: fk })}
                            onClick={() => updateUnit(idx, { finish: fk })}
                          />
                        ))}
                      </div>
                    </GrupoOpcoes>
                  )}

                  {ver.hasAcoEmpunhadura && (
                    <GrupoOpcoes id={grupo('empunhadura')} rotulo="Empunhadura">
                      <div className="finish-options bainha-options">
                        {EMPUNHADURA_KEYS.map((ek) => (
                          <BotaoOpcao
                            key={ek}
                            ativo={u.empunhadura === ek}
                            nome={EMPUNHADURA_NAMES[ek]}
                            spec={cfg.specs.empunhadura[ek]}
                            onClick={() => updateUnit(idx, { empunhadura: ek })}
                          />
                        ))}
                      </div>
                    </GrupoOpcoes>
                  )}

                  <GrupoOpcoes id={grupo('versao')} rotulo="Versão">
                    <div className="finish-options">
                      {VERSION_LIST.map((vl) => (
                        <BotaoOpcao
                          key={vl.key}
                          ativo={u.version === vl.key}
                          nome={cfg.versions[vl.key].texts.tabLabel || vl.label}
                          spec={cfg.specs.versao[vl.key]}
                          onClick={(e) => trocarVersao(e.currentTarget, idx, vl.key)}
                        />
                      ))}
                    </div>
                  </GrupoOpcoes>

                  <GrupoOpcoes id={grupo('bainha')} rotulo="Bainha">
                    <p className="bainha-included">
                      <Check aria-hidden="true" />
                      Bainha Velada inclusa
                    </p>
                    <label className={`bainha-extra ${u.bainhaExtra ? 'active' : ''}`}>
                      <input
                        type="checkbox"
                        checked={u.bainhaExtra}
                        onChange={(e) => updateUnit(idx, { bainhaExtra: e.target.checked })}
                      />
                      <span className="bainha-extra-title">Bainha Extra</span>
                      <span className="bainha-extra-price">+ {money(ver.bainhaExtraPrice)}</span>
                    </label>
                    {u.bainhaExtra && (
                      <div className="finish-options bainha-options bainha-tipos">
                        {BAINHA_EXTRA_KEYS.map((bk) => (
                          <BotaoOpcao
                            key={bk}
                            ativo={u.bainhaExtraTipo === bk}
                            nome={BAINHA_EXTRA_NAMES[bk]}
                            spec={cfg.specs.bainhaExtra[bk]}
                            onClick={() => updateUnit(idx, { bainhaExtraTipo: bk })}
                          />
                        ))}
                      </div>
                    )}
                  </GrupoOpcoes>
                </div>
              </article>
            );
          })}
        </div>

        {/* Fechamento da montagem: total, compra e o que dá segurança */}
        <section className="ck-card fechamento" aria-label="Finalizar compra">
          <div className="fechamento-total">
            <span className="fechamento-label">{qty === 1 ? 'Total' : `Total · ${qty} unidades`}</span>
            <span className="fechamento-linha" aria-live="polite">
              <span key={total} className="fechamento-valor ck-preco">{money(total)}</span>
              {discountValue > 0 && <span className="fechamento-old">{money(beforeDiscount)}</span>}
            </span>
            <button type="button" className="cta-link" onClick={() => setShowTable(true)}>
              Ver tabela de preços
            </button>
          </div>
          {cupomVisivel && (
            <div
              className="cupom-msg"
              dangerouslySetInnerHTML={{
                __html: cfg.cupomMessage.replace(/\{pct\}/g, `<strong>${discountPct}%</strong>`),
              }}
            />
          )}
          <a ref={compraFimRef} className="btn-cta fechamento-cta" href={waUrl} target="_blank" rel="noopener noreferrer">
            {baseV.texts.ctaText}
          </a>
          {garantias.length > 0 && (
            <ul className="garantias" aria-label="Garantias">
              {garantias.map((g) => (
                <li key={g}>
                  <Check aria-hidden="true" />
                  {g}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Prazo menor: a linha SLS, sem competir com a compra */}
        <Link to="/sls" className="sls-card">
          <Timer className="sls-icon" aria-hidden="true" />
          <span className="sls-text">
            <strong>Precisa mais rápido?</strong> Conheça a linha SLS — produção em até 15 dias úteis
          </span>
          <ArrowRight className="sls-arrow" aria-hidden="true" />
        </Link>

        {/* Upsell: um único bloco de desejo no fim, para aumentar o ticket */}
        {qty === 1 && (
          <section className="ck-card upsell" aria-labelledby="upsell-title">
            <figure className="upsell-img">
              <FotoTroca src={baseV.kitImage} alt={baseV.texts.refTitle} entrada loading="lazy" />
            </figure>
            <div className="upsell-body">
              <h2 id="upsell-title" className="section-title">Leve a linha completa</h2>
              <p>{baseV.texts.refLabel}. Os três tamanhos, um para cada ocasião.</p>
              <div className="upsell-price">{money(precoLinhaCompleta)}</div>
              <button type="button" className="btn-outline upsell-cta" onClick={montarLinhaCompleta}>
                Montar kit com as 3
                {(cfg.discountByQty[3] || 0) > 0 && ` · ${cfg.discountByQty[3]}% off`}
              </button>
              {galleryItems.length > 0 && (
                <button type="button" className="cta-link" onClick={() => setShowGallery(true)}>
                  Ver galeria
                </button>
              )}
            </div>
          </section>
        )}

        <footer className="footer-note">
          {restoRodape.map((l, i) => (
            <span key={i}>{l}<br /></span>
          ))}
        </footer>
      </main>

      {/* Celular: compra sempre a um toque (o valor está na barra de montagem, no topo) */}
      <div className={`sticky-buy ${fechamentoNaTela ? 'is-oculta' : ''}`} aria-hidden={fechamentoNaTela || undefined}>
        <a
          className="btn-cta sticky-buy-btn"
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={fechamentoNaTela ? -1 : undefined}
        >
          {baseV.texts.ctaText}
        </a>
      </div>

      {showTable && (
        <div className="price-modal" role="dialog" aria-modal="true" aria-labelledby="tabela-titulo" onClick={() => setShowTable(false)}>
          <div className="ck-card price-modal-card" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="price-modal-close" onClick={() => setShowTable(false)} aria-label="Fechar" autoFocus>
              <X aria-hidden="true" />
            </button>
            <div className="price-modal-head">
              <h2 id="tabela-titulo" className="section-title">Tabela de preços</h2>
              <p className="price-modal-sub">Push Dagger · todas as configurações. Valores por unidade. Bainha Velada inclusa.</p>
            </div>

            {VERSION_LIST.map((vl) => {
              const ver = cfg.versions[vl.key];
              const sizeDimCell = (s: typeof SIZE_LIST[number]) => (
                <td>
                  <div className="price-size-name">{s.name}</div>
                  <div className="price-size-dim">
                    <span>Lâmina <strong>{s.bladeMm.toFixed(2).replace('.', ',')} mm</strong></span>
                    <span>Empunhadura <strong>{s.gripMm.toFixed(2).replace('.', ',')} mm</strong></span>
                    <span className="price-size-total">Total {(s.bladeMm + s.gripMm).toFixed(2).replace('.', ',')} mm</span>
                  </div>
                </td>
              );
              return (
                <div key={vl.key} className="price-version">
                  <div className="price-version-title">
                    <h3 className="price-version-name">{ver.texts.tabLabel || vl.label}</h3>
                    {!ver.hasFinishes && <span className="price-version-tag">Único acabamento</span>}
                  </div>

                  {ver.hasAcoEmpunhadura && ver.pricesByConfig
                    ? ACO_KEYS.map((ak) => EMPUNHADURA_KEYS.map((ek) => (
                        <div key={`${ak}-${ek}`} className="price-subgroup">
                          <div className="price-subgroup-title">{ACO_NAMES[ak]} · {EMPUNHADURA_NAMES[ek]}</div>
                          <div className="price-table-wrap">
                            <table className="price-table">
                              <thead>
                                <tr>
                                  <th>Tamanho</th>
                                  {FINISH_KEYS.map((fk) => <th key={fk}>{FINISH_NAMES[fk]}</th>)}
                                </tr>
                              </thead>
                              <tbody>
                                {SIZE_LIST.map((s) => (
                                  <tr key={s.key}>
                                    {sizeDimCell(s)}
                                    {FINISH_KEYS.map((fk) => (
                                      <td key={fk} className="price-cell">{money(ver.pricesByConfig![s.key][ak][ek][fk])}</td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )))
                    : (
                      <div className="price-table-wrap">
                        <table className="price-table">
                          <thead>
                            <tr>
                              <th>Tamanho</th>
                              {ver.hasFinishes
                                ? FINISH_KEYS.map((fk) => <th key={fk}>{FINISH_NAMES[fk]}</th>)
                                : <th>Preço</th>}
                            </tr>
                          </thead>
                          <tbody>
                            {SIZE_LIST.map((s) => (
                              <tr key={s.key}>
                                {sizeDimCell(s)}
                                {ver.hasFinishes
                                  ? FINISH_KEYS.map((fk) => (
                                      <td key={fk} className="price-cell">{money(ver.prices[s.key][fk])}</td>
                                    ))
                                  : <td className="price-cell">{money(ver.prices[s.key].satin)}</td>}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                  <div className="price-extra">
                    <span>Bainha Extra</span>
                    <strong>+ {money(ver.bainhaExtraPrice)}</strong>
                  </div>
                </div>
              );
            })}
            <button type="button" className="btn-cta price-modal-cta" onClick={() => setShowTable(false)}>
              Fechar e configurar
            </button>
          </div>
        </div>
      )}

      {showGallery && (
        <div className="price-modal" role="dialog" aria-modal="true" aria-labelledby="galeria-titulo" onClick={() => setShowGallery(false)}>
          <div className="ck-card price-modal-card" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="price-modal-close" onClick={() => setShowGallery(false)} aria-label="Fechar" autoFocus>
              <X aria-hidden="true" />
            </button>
            <div className="price-modal-head">
              <h2 id="galeria-titulo" className="section-title">Conheça todas as configurações</h2>
              <p className="price-modal-sub">Veja em detalhes cada variação da linha Push Dagger.</p>
            </div>
            <div className="gallery-grid">
              {galleryItems.map((item) => (
                <article key={item.id} className="gallery-card">
                  <div className="gallery-img-wrap">
                    <img src={item.imagem_url} alt={item.titulo} loading="lazy" decoding="async" />
                  </div>
                  <div className="gallery-card-body">
                    <h3>{item.titulo}</h3>
                    {item.descricao && <p>{item.descricao}</p>}
                  </div>
                </article>
              ))}
            </div>
            <button type="button" className="btn-cta price-modal-cta" onClick={() => setShowGallery(false)}>
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
