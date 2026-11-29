import { SeletorCategorias } from '@/components/catalogo/SeletorCategorias';
import { montarCategoriasSeletor } from '@/lib/categoriasSeletor';
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MessageCircle, Check, ChevronDown, Star, ArrowRight, ChevronLeft, ChevronRight, Zap, Package, SlidersHorizontal, X, Globe, DollarSign, Swords, Tag } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { getIconComponent } from '@/lib/icon-utils';
import { useExchangeRate } from '@/hooks/useExchangeRate';

// Translation map for UI labels
const UI_I18N: Record<'pt' | 'en', Record<string, string>> = {
  pt: {
    cutelaria: 'Cutelaria Artesanal', catalogo: 'CATÁLOGO', heroDesc: 'Alta performance feita à mão. Escolha sua categoria.',
    garantia: 'Garantia Vitalícia de qualidade e manutenção de afiação em todas as nossas lâminas',
    verTudo: 'Ver todo o catálogo', prontaEntrega: 'Pronta Entrega', monteKit: 'Monte seu Kit',
    ajuda: 'Precisa de ajuda para escolher?', falarWhats: 'Fale conosco no WhatsApp',
    voltar: '← Voltar', buscar: 'Buscar lâminas...', categorias: 'Categorias', selecione: 'Selecione categorias',
    todas: 'Todas', limpar: 'Limpar', faixaPreco: 'Faixa de Preço', minimo: 'Mínimo:', maximo: 'Máximo:',
    encontradaSing: 'lâmina encontrada', encontradaPlu: 'lâminas encontradas', limparFiltro: 'Limpar filtro',
    comprimento: 'Comprimento Total', fioCorte: 'Fio de Corte', exibirAte: 'Exibir lâminas até:',
    mostrando: 'Mostrando', produto: 'produto', produtos: 'produtos', selecionadas: 'selecionada(s)',
    semImagem: 'Sem imagem', verDetalhes: 'Ver detalhes', nenhuma: 'Nenhuma lâmina encontrada',
    tip: 'Selecione as lâminas e peça seu', orcamento: 'orçamento pelo WhatsApp',
    consultar: 'Consultar no WhatsApp', oi: 'Olá! Gostaria de saber mais sobre as lâminas.',
    oiKit: 'Olá! Gostaria de saber mais sobre as seguintes lâminas:',
    idioma: 'Idioma', moeda: 'Moeda',
  },
  en: {
    cutelaria: 'Handcrafted Cutlery', catalogo: 'CATALOG', heroDesc: 'High performance handmade blades. Choose your category.',
    garantia: 'Lifetime warranty on quality and sharpening maintenance for all our blades',
    verTudo: 'View full catalog', prontaEntrega: 'In Stock', monteKit: 'Build your Kit',
    ajuda: 'Need help choosing?', falarWhats: 'Chat with us on WhatsApp',
    voltar: '← Back', buscar: 'Search blades...', categorias: 'Categories', selecione: 'Select categories',
    todas: 'All', limpar: 'Clear', faixaPreco: 'Price Range', minimo: 'Min:', maximo: 'Max:',
    encontradaSing: 'blade found', encontradaPlu: 'blades found', limparFiltro: 'Clear filter',
    comprimento: 'Total Length', fioCorte: 'Cutting Edge', exibirAte: 'Show blades up to:',
    mostrando: 'Showing', produto: 'product', produtos: 'products', selecionadas: 'selected',
    semImagem: 'No image', verDetalhes: 'View details', nenhuma: 'No blades found',
    tip: 'Select blades and request your', orcamento: 'quote on WhatsApp',
    consultar: 'Request on WhatsApp', oi: 'Hello! I would like to know more about your blades.',
    oiKit: 'Hello! I would like more information about the following blades:',
    idioma: 'Language', moeda: 'Currency',
  },
};

const CATEGORY_I18N: Record<string, string> = {
  'Cozinha': 'Kitchen', 'EDC': 'EDC', 'Caça': 'Hunting', 'Tática': 'Tactical', 'Tatica': 'Tactical',
  'Coleção': 'Collection', 'Colecao': 'Collection', 'Bushcraft': 'Bushcraft', 'Sobrevivência': 'Survival',
  'Sobrevivencia': 'Survival', 'Adagas': 'Daggers', 'Adaga': 'Dagger', 'Espada': 'Sword',
  'Espadas': 'Swords', 'Machados': 'Axes', 'Machado': 'Axe', 'Personalizada': 'Custom',
  'Personalizadas': 'Custom', 'Acessórios': 'Accessories', 'Acessorios': 'Accessories',
  'Defesa': 'Defense', 'EDCs': 'EDC', 'EDC Mini': 'Mini EDC', 'Campo': 'Outdoor', 'Churrasco': 'BBQ',
  'Kits': 'Kits', 'Utensílios': 'Accessories', 'Vestuário': 'Apparel', 'Cafés': 'Coffee',
  'Novidades': 'New Arrivals', 'Porte velado': 'Concealed Carry',
};

interface CatalogoPublicoProps {
  isInternacional?: boolean;
}

interface Banner {
  id: string;
  titulo: string | null;
  subtitulo: string | null;
  imagem_url: string;
  link: string | null;
  ordem: number;
  ativo: boolean;
}

interface Modelo {
  id: string;
  nome_modelo: string;
  preco_base: number;
  imagem_modelo: string | null;
  categorias: string[];
  apresentacao_venda: string | null;
  video_url: string | null;
  aspect_ratio: string;
  visivel_catalogo: boolean;
  visivel_todas: boolean;
  ordem_catalogo: number;
  pronta_entrega: boolean;
  comprimento_total: number | null;
  area_util_corte: number | null;
  nome_modelo_en?: string | null;
  descricao_html_en?: string | null;
}

interface CategoriaVisivel {
  id: string;
  categoria: string;
  visivel: boolean;
  visivel_todas: boolean;
  ordem: number;
  icone: string;
  categoria_pai_id: string | null;
  capa_url?: string | null;
  frase_curta?: string | null;
  ordem_seletor?: number | null;
  mostrar_seletor?: boolean | null;
}

const SELECAO_STORAGE_KEY = 'catalogo_modelos_selecionados';
const SELECAO_INTL_STORAGE_KEY = 'catalogo_intl_modelos_selecionados';

export default function CatalogoPublico({ isInternacional = false }: CatalogoPublicoProps) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const STORAGE_KEY = isInternacional ? SELECAO_INTL_STORAGE_KEY : SELECAO_STORAGE_KEY;
  const detailRoute = isInternacional ? '/catalogo-publico-internacional' : '/catalogo';
  const kitRoute = isInternacional ? '/catalogo-publico-internacional/montar-kit' : '/monte-seu-kit';

  // International config state
  const [lang, setLang] = useState<'pt' | 'en'>('en');
  const [currency, setCurrency] = useState<string>('USD');
  const [availableLanguages, setAvailableLanguages] = useState<string[]>(['en', 'pt']);
  const [availableCurrencies, setAvailableCurrencies] = useState<string[]>(['USD', 'BRL', 'EUR']);
  const [showLangSelector, setShowLangSelector] = useState(true);
  const [showCurrencySelector, setShowCurrencySelector] = useState(true);
  const [exchangeMode, setExchangeMode] = useState<'auto' | 'manual'>('auto');
  const [marginGlobal, setMarginGlobal] = useState(0);
  const [margemPorProduto, setMargemPorProduto] = useState<Record<string, number>>({});
  const [manualRates, setManualRates] = useState<Record<string, number>>({});
  const [manualRatesUpdatedAt, setManualRatesUpdatedAt] = useState<string | null>(null);
  const [baseCurrency, setBaseCurrency] = useState<string>('BRL');

  const exchange = useExchangeRate({
    mode: exchangeMode,
    baseCurrency,
    manualRates,
    manualRatesUpdatedAt,
  });

  const T = UI_I18N[(isInternacional ? lang : 'pt') as 'pt' | 'en'] || UI_I18N.pt;
  const trCat = useCallback((cat: string) => (isInternacional && lang === 'en') ? (CATEGORY_I18N[cat] || cat) : cat, [isInternacional, lang]);
  const trModelName = useCallback((m: { nome_modelo: string; nome_modelo_en?: string | null }) =>
    (isInternacional && lang === 'en' && m.nome_modelo_en) ? m.nome_modelo_en : m.nome_modelo,
    [isInternacional, lang]);

  // Margem oculta aplicada ao preço base antes da conversão de câmbio.
  // Acúmulo: margem global + margem por produto (em %).
  const getMargemModelo = useCallback((modeloId: string) => {
    return marginGlobal + (margemPorProduto[modeloId] || 0);
  }, [marginGlobal, margemPorProduto]);

  const computePrice = useCallback((basePrice: number, modeloId: string) => {
    if (!isInternacional) return basePrice;
    const margem = getMargemModelo(modeloId);
    const precoComMargem = basePrice * (1 + margem / 100);
    return exchange.convert(precoComMargem, currency);
  }, [isInternacional, exchange, currency, getMargemModelo]);

  const fmtPrice = useCallback((basePrice: number, modeloId: string) => {
    if (!isInternacional) return `R$ ${basePrice.toFixed(2)}`;
    return exchange.format(computePrice(basePrice, modeloId), currency);
  }, [isInternacional, exchange, currency, computePrice]);


  const [modelos, setModelos] = useState<Modelo[]>([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState<string | null>(null);
  const [categoriasMultiplas, setCategoriasMultiplas] = useState<string[]>([]);
  const [busca, setBusca] = useState('');
  const [modelosSelecionados, setModelosSelecionados] = useState<Set<string>>(() => {
    if (typeof window === 'undefined') return new Set();

    const selecaoSalva = sessionStorage.getItem(STORAGE_KEY);
    if (!selecaoSalva) return new Set();

    try {
      const ids = JSON.parse(selecaoSalva);
      return Array.isArray(ids) ? new Set(ids) : new Set();
    } catch {
      return new Set();
    }
  });
  const [loading, setLoading] = useState(true);
  const [mostrarLanding, setMostrarLanding] = useState(true);
  const [categoriasVisiveis, setCategoriasVisiveis] = useState<CategoriaVisivel[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [bannerAtual, setBannerAtual] = useState(0);
  const [exibirPrecos, setExibirPrecos] = useState(true);
  const [exibirFormasPagamento, setExibirFormasPagamento] = useState(true);
  const [descontoPix, setDescontoPix] = useState(5);
  const [textoPix, setTextoPix] = useState('no PIX');
  const [textoParcelamento, setTextoParcelamento] = useState('3x sem juros ou até 12x no cartão');
  const [filtroProntaEntrega, setFiltroProntaEntrega] = useState(false);
  const [faixaPreco, setFaixaPreco] = useState<[number, number]>([0, 10000]);
  const [faixaPrecoVisual, setFaixaPrecoVisual] = useState<[number, number]>([0, 10000]);
  const [precoMaxGlobal, setPrecoMaxGlobal] = useState(10000);
  const [faixaTamanho, setFaixaTamanho] = useState<[number, number]>([0, 100]);
  const [faixaTamanhoVisual, setFaixaTamanhoVisual] = useState<[number, number]>([0, 100]);
  const [tamanhoMaxGlobal, setTamanhoMaxGlobal] = useState(100);
  const [tamanhosSelecionados, setTamanhosSelecionados] = useState<number[]>([]);
  const [laminasSelecionadas, setLaminasSelecionadas] = useState<number[]>([]);
  const [tamanhosDisponiveis, setTamanhosDisponiveis] = useState<number[]>([]);
  const [laminasDisponiveis, setLaminasDisponiveis] = useState<number[]>([]);
  const [secaoAberta, setSecaoAberta] = useState<string | null>(null);
  const [produtosCompartilhados, setProdutosCompartilhados] = useState<string[]>([]);
  const [filtroPrecoAtivo, setFiltroPrecoAtivo] = useState(true);
  const [filtroTamanhoAtivo, setFiltroTamanhoAtivo] = useState(true);
  const [filtroLaminaAtivo, setFiltroLaminaAtivo] = useState(true);
  const [ordemCategoria, setOrdemCategoria] = useState<Record<string, number>>({});
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const debounceRefTamanho = useRef<ReturnType<typeof setTimeout> | null>(null);
  const categorias = categoriasVisiveis.filter(c => c.visivel);

  const handleFaixaPrecoChange = useCallback((v: number[]) => {
    setFaixaPrecoVisual(v as [number, number]);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setFaixaPreco(v as [number, number]);
    }, 200);
  }, []);

  const handleFaixaTamanhoChange = useCallback((v: number[]) => {
    setFaixaTamanhoVisual(v as [number, number]);
    if (debounceRefTamanho.current) clearTimeout(debounceRefTamanho.current);
    debounceRefTamanho.current = setTimeout(() => {
      setFaixaTamanho(v as [number, number]);
    }, 200);
  }, []);

  const itensSeletor = useMemo(
    () => montarCategoriasSeletor(categoriasVisiveis, modelos),
    [categoriasVisiveis, modelos],
  );

  const categoriasVenda = categorias.map(cat => ({
    subtitulo: cat.categoria,
    categoria: cat.categoria,
    icon: getIconComponent(cat.icone),
    especial: undefined as 'push-dagger' | undefined,
  }));

  // Card especial "Push Daggers" — não vem do banco, aponta para o configurador dedicado.
  // Inserido logo após "Defesa" (ou no início, se a categoria não existir).
  {
    const idxDefesa = categoriasVenda.findIndex(c => c.categoria === 'Defesa');
    categoriasVenda.splice(idxDefesa === -1 ? 0 : idxDefesa + 1, 0, {
      subtitulo: 'Push Daggers',
      categoria: '__push_dagger__',
      icon: Swords,
      especial: 'push-dagger',
    });
  }

  useEffect(() => {
    carregarModelos();
    carregarCategoriasVisiveis();
    carregarBanners();
    carregarConfigPrecos();
    if (isInternacional) {
      carregarConfigInternacional();
      carregarMargensInternacional();
    }
    const catParam = searchParams.get('categoria');
    const verTudoParam = searchParams.get('ver');
    const prontaParam = searchParams.get('pronta_entrega');
    
    const produtosParam = searchParams.get('produtos');
    const catsParam = searchParams.get('categorias');
    if (produtosParam) {
      const ids = produtosParam.split(',').map(id => id.trim()).filter(Boolean);
      if (ids.length > 0) {
        setProdutosCompartilhados(ids);
        setMostrarLanding(false);
      }
    } else if (catsParam) {
      const cats = catsParam.split(',').map(c => decodeURIComponent(c.trim())).filter(Boolean);
      if (cats.length > 0) {
        setCategoriasMultiplas(cats);
        setMostrarLanding(false);
      }
    } else if (catParam) {
      setCategoriaAtiva(catParam);
      setMostrarLanding(false);
    } else if (verTudoParam === 'tudo') {
      setMostrarLanding(false);
    } else if (prontaParam === 'true') {
      setFiltroProntaEntrega(true);
      setMostrarLanding(false);
    }
  }, []);

  // Load per-category order when categoriasVisiveis and categoriaAtiva are ready
  useEffect(() => {
    if (categoriaAtiva && categoriasVisiveis.length > 0) {
      carregarOrdemCategoria(categoriaAtiva);
    }
  }, [categoriasVisiveis]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (modelosSelecionados.size === 0) {
      sessionStorage.removeItem(STORAGE_KEY);
      return;
    }

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(modelosSelecionados)));
  }, [modelosSelecionados, STORAGE_KEY]);

  // Auto-rotate banners
  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      setBannerAtual(prev => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners.length]);

  const carregarBanners = async () => {
    const { data } = await supabase
      .from('banners_catalogo')
      .select('*')
      .eq('ativo', true)
      .order('ordem');
    if (data) setBanners(data as Banner[]);
  };

  const carregarConfigInternacional = async () => {
    const { data } = await supabase.from('config_publico_internacional').select('chave, valor');
    if (!data) return;
    const map: Record<string, string> = {};
    data.forEach((d: any) => { map[d.chave] = d.valor; });
    setLang('en');
    if (map.default_currency) setCurrency(map.default_currency);
    // Os preços do banco SEMPRE estão em BRL — base_currency salvo pelo admin
    // serve apenas como referência da moeda base de configuração das taxas manuais.
    // Forçamos BRL aqui para evitar que valores em reais sejam exibidos como dólar.
    setBaseCurrency('BRL');
    if (map.exchange_mode) setExchangeMode(map.exchange_mode === 'manual' ? 'manual' : 'auto');
    if (map.margin_global) setMarginGlobal(parseFloat(map.margin_global) || 0);
    else if (map.margin_percent) setMarginGlobal(parseFloat(map.margin_percent) || 0);
    if (map.show_language_selector) setShowLangSelector(map.show_language_selector === 'true');
    if (map.show_currency_selector) setShowCurrencySelector(map.show_currency_selector === 'true');
    if (isInternacional) setAvailableLanguages(['en']);
    else if (map.available_languages) {
      try {
        const parsed = JSON.parse(map.available_languages);
        setAvailableLanguages(Array.isArray(parsed) ? parsed : map.available_languages.split(',').map((s: string) => s.trim()).filter(Boolean));
      } catch {
        setAvailableLanguages(map.available_languages.split(',').map((s: string) => s.trim()).filter(Boolean));
      }
    }
    if (map.available_currencies) {
      try {
        const parsed = JSON.parse(map.available_currencies);
        setAvailableCurrencies(Array.isArray(parsed) ? parsed : map.available_currencies.split(',').map((s: string) => s.trim()).filter(Boolean));
      } catch {
        setAvailableCurrencies(map.available_currencies.split(',').map((s: string) => s.trim()).filter(Boolean));
      }
    }
    if (map.manual_rates) {
      try { setManualRates(JSON.parse(map.manual_rates)); } catch { /* noop */ }
    }
    if (map.manual_rates_updated_at) setManualRatesUpdatedAt(map.manual_rates_updated_at);
  };

  const carregarMargensInternacional = async () => {
    const { data } = await supabase.from('margem_publico_internacional').select('modelo_id, margem_percentual');
    if (!data) return;
    const map: Record<string, number> = {};
    data.forEach((d: any) => { map[d.modelo_id] = parseFloat(d.margem_percentual) || 0; });
    setMargemPorProduto(map);
  };

  const carregarConfigPrecos = async () => {
    const { data } = await supabase
      .from('configuracoes_catalogo')
      .select('*')
      .in('chave', ['exibir_precos', 'exibir_formas_pagamento', 'desconto_pix', 'texto_pix', 'texto_parcelamento', 'filtro_preco_ativo', 'filtro_tamanho_ativo', 'filtro_lamina_ativo']);
    if (data) {
      data.forEach(d => {
        if (d.chave === 'exibir_precos') setExibirPrecos(d.valor === 'true');
        if (d.chave === 'exibir_formas_pagamento') setExibirFormasPagamento(d.valor === 'true');
        if (d.chave === 'desconto_pix') setDescontoPix(parseFloat(d.valor) || 5);
        if (d.chave === 'texto_pix') setTextoPix(d.valor);
        if (d.chave === 'texto_parcelamento') setTextoParcelamento(d.valor);
        if (d.chave === 'filtro_preco_ativo') setFiltroPrecoAtivo(d.valor === 'true');
        if (d.chave === 'filtro_tamanho_ativo') setFiltroTamanhoAtivo(d.valor === 'true');
        if (d.chave === 'filtro_lamina_ativo') setFiltroLaminaAtivo(d.valor === 'true');
      });
    }
  };

  const carregarOrdemCategoria = async (categoria: string) => {
    const catObj = categoriasVisiveis.find(c => c.categoria === categoria);
    if (!catObj) { setOrdemCategoria({}); return; }
    const tabela = isInternacional ? 'ordem_categoria_publico_internacional' : 'ordem_categoria_modelos';
    const { data } = await supabase
      .from(tabela as any)
      .select('modelo_id, ordem')
      .eq('categoria_id', catObj.id)
      .order('ordem');
    if (data && data.length > 0) {
      const map: Record<string, number> = {};
      data.forEach((d: any) => { map[d.modelo_id] = d.ordem; });
      setOrdemCategoria(map);
    } else {
      setOrdemCategoria({});
    }
  };

  const selecionarCategoria = (categoria: string) => {
    setCategoriaAtiva(categoria);
    setCategoriasMultiplas([]);
    setFiltroProntaEntrega(false);
    setMostrarLanding(false);
    setSearchParams({ categoria });
    carregarOrdemCategoria(categoria);
  };

  const toggleCategoriaFiltro = (categoria: string) => {
    setCategoriasMultiplas(prev => {
      const novas = prev.includes(categoria) 
        ? prev.filter(c => c !== categoria) 
        : [...prev, categoria];
      if (novas.length === 0) {
        setCategoriaAtiva(null);
        setSearchParams({});
      } else {
        setCategoriaAtiva(null);
        setSearchParams({ categorias: novas.join(',') });
      }
      return novas;
    });
    setFiltroProntaEntrega(false);
  };

  const verTudo = () => {
    setMostrarLanding(false);
    setCategoriaAtiva(null);
    setCategoriasMultiplas([]);
    setFiltroProntaEntrega(false);
    setOrdemCategoria({});
    setSearchParams({});
  };

  const verProntaEntrega = () => {
    setMostrarLanding(false);
    setCategoriaAtiva(null);
    setFiltroProntaEntrega(true);
    setSearchParams({ pronta_entrega: 'true' });
  };

  const carregarCategoriasVisiveis = async () => {
    const { data } = await supabase
      .from('categorias_catalogo_visiveis')
      .select('*')
      .order('ordem');
    if (data) setCategoriasVisiveis(data);
  };

  const carregarModelos = async () => {
    try {
      const { data: midiasData, error: midiasError } = await supabase
        .from('midias_catalogo')
        .select('modelo_id');

      if (midiasError) throw midiasError;

      const modelosComMidiaCatalogo = new Set((midiasData || []).map(m => m.modelo_id));

      const visField = isInternacional ? 'visivel_publico_internacional' : 'visivel_publico';
      const { data, error } = await supabase
        .from('catalogo_modelos')
        .select('*')
        .eq('visivel_catalogo', true)
        .eq(visField, true)
        .order('nome_modelo');


      if (error) throw error;
      
      const modelosFiltrados = (data || []).filter(m => 
        m.imagem_modelo || m.video_url || modelosComMidiaCatalogo.has(m.id)
      );
      setModelos(modelosFiltrados as Modelo[]);
      
      // Calculate max price for filter
      if (modelosFiltrados.length > 0) {
        const maxP = Math.ceil(Math.max(...modelosFiltrados.map(m => m.preco_base)) / 100) * 100;
        setPrecoMaxGlobal(maxP);
        setFaixaPreco([0, maxP]);
        setFaixaPrecoVisual([0, maxP]);
        
        const tamanhos = modelosFiltrados.filter(m => m.comprimento_total != null).map(m => m.comprimento_total as number);
        if (tamanhos.length > 0) {
          const maxT = Math.ceil(Math.max(...tamanhos));
          setTamanhoMaxGlobal(maxT);
          setFaixaTamanho([0, maxT]);
          setFaixaTamanhoVisual([0, maxT]);
          // Unique sorted values for selectable options
          const uniqueTamanhos = [...new Set(tamanhos.map(t => Math.round(t * 10) / 10))].sort((a, b) => a - b);
          setTamanhosDisponiveis(uniqueTamanhos);
        }
        const laminas = modelosFiltrados.filter(m => m.area_util_corte != null).map(m => m.area_util_corte as number);
        if (laminas.length > 0) {
          const uniqueLaminas = [...new Set(laminas.map(l => Math.round(l * 10) / 10))].sort((a, b) => a - b);
          setLaminasDisponiveis(uniqueLaminas);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar modelos:', error);
      toast.error('Erro ao carregar catálogo');
    } finally {
      setLoading(false);
    }
  };

  // Categorias permitidas na visão "Todas"
  const categoriasPermitidasTodas = new Set(
    categoriasVisiveis.filter(c => c.visivel_todas).map(c => c.categoria)
  );

  const modelosFiltrados = modelos.filter((modelo) => {
    // Filtro por produtos compartilhados (link direto)
    if (produtosCompartilhados.length > 0) {
      const matchBusca = !busca || modelo.nome_modelo.toLowerCase().includes(busca.toLowerCase());
      return produtosCompartilhados.includes(modelo.id) && matchBusca;
    }

    // Filtro por faixa de preço
    if (modelo.preco_base < faixaPreco[0] || modelo.preco_base > faixaPreco[1]) return false;
    
    // Filtro por tamanho (comprimento total) - "até" o maior selecionado
    if (tamanhosSelecionados.length > 0) {
      if (modelo.comprimento_total == null) return false;
      const maxSelecionado = Math.max(...tamanhosSelecionados);
      const rounded = Math.round(modelo.comprimento_total * 10) / 10;
      if (rounded > maxSelecionado) return false;
    }
    
    // Filtro por área útil de corte (lâmina) - "até" o maior selecionado
    if (laminasSelecionadas.length > 0) {
      if (modelo.area_util_corte == null) return false;
      const maxSelecionado = Math.max(...laminasSelecionadas);
      const rounded = Math.round(modelo.area_util_corte * 10) / 10;
      if (rounded > maxSelecionado) return false;
    }
    
    // Filtro pronta entrega
    if (filtroProntaEntrega && !modelo.pronta_entrega) return false;

    if (categoriasMultiplas.length > 0) {
      // Expand each selected category to include its child categories
      const categoriasExpandidas = new Set<string>();
      categoriasMultiplas.forEach(c => {
        categoriasExpandidas.add(c);
        // Find children of this category
        const catObj = categoriasVisiveis.find(cv => cv.categoria === c);
        if (catObj) {
          categoriasVisiveis.filter(cv => cv.categoria_pai_id === catObj.id).forEach(child => categoriasExpandidas.add(child.categoria));
        }
      });
      const matchCategoria = modelo.categorias && Array.from(categoriasExpandidas).some(c => modelo.categorias.includes(c));
      const matchBusca = !busca || modelo.nome_modelo.toLowerCase().includes(busca.toLowerCase());
      return matchCategoria && matchBusca;
    }

    if (categoriaAtiva) {
      // Expand to include child categories
      const categoriasExpandidas = new Set<string>([categoriaAtiva]);
      const catObj = categoriasVisiveis.find(cv => cv.categoria === categoriaAtiva);
      if (catObj) {
        categoriasVisiveis.filter(cv => cv.categoria_pai_id === catObj.id).forEach(child => categoriasExpandidas.add(child.categoria));
      }
      const matchCategoria = modelo.categorias && Array.from(categoriasExpandidas).some(c => modelo.categorias.includes(c));
      const matchBusca = !busca || modelo.nome_modelo.toLowerCase().includes(busca.toLowerCase());
      return matchCategoria && matchBusca;
    }
    if (!filtroProntaEntrega) {
      // "Todas" - respects both category-level and product-level visivel_todas
      const categoriaPermitida = categoriasVisiveis.length === 0 || 
        (modelo.categorias && modelo.categorias.some(c => categoriasPermitidasTodas.has(c)));
      const produtoPermitido = modelo.visivel_todas !== false;
      const matchBusca = !busca || modelo.nome_modelo.toLowerCase().includes(busca.toLowerCase());
      return categoriaPermitida && produtoPermitido && matchBusca;
    }
    const matchBusca = !busca || modelo.nome_modelo.toLowerCase().includes(busca.toLowerCase());
    return matchBusca;
  }).sort((a, b) => {
    // If viewing a specific category with custom order, use it
    if ((categoriaAtiva || categoriasMultiplas.length === 1) && Object.keys(ordemCategoria).length > 0) {
      const ordemA = ordemCategoria[a.id] ?? 999;
      const ordemB = ordemCategoria[b.id] ?? 999;
      return ordemA - ordemB;
    }
    return (a.ordem_catalogo || 999) - (b.ordem_catalogo || 999);
  });

  const toggleSelecao = (id: string) => {
    const novaSelecao = new Set(modelosSelecionados);
    if (novaSelecao.has(id)) {
      novaSelecao.delete(id);
    } else {
      novaSelecao.add(id);
    }
    setModelosSelecionados(novaSelecao);
  };

  const enviarWhatsApp = () => {
    if (modelosSelecionados.size === 0) {
      toast.error(isInternacional && lang === 'en' ? 'Select at least one blade' : 'Selecione pelo menos uma lâmina');
      return;
    }

    const modelosTexto = Array.from(modelosSelecionados)
      .map(id => {
        const modelo = modelos.find(m => m.id === id);
        if (!modelo) return '';
        const nome = trModelName(modelo);
        const precoStr = isInternacional ? fmtPrice(modelo.preco_base, modelo.id) : `R$ ${modelo.preco_base.toFixed(2)}`;
        return `${nome} - ${precoStr}`;
      })
      .filter(Boolean)
      .join('\n');

    const mensagem = `${T.oiKit}\n\n${modelosTexto}`;
    const url = `https://wa.me/5528999025695?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
  };

  // Landing Page
  if (mostrarLanding) {
    return (
      <div className="min-h-screen bg-zinc-950 overflow-x-hidden max-w-[100vw]">
        {/* International selectors */}
        {isInternacional && (showLangSelector || showCurrencySelector) && (
          <div className="w-full bg-black/60 border-b border-white/10">
            <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 flex items-center justify-end gap-3">
              {showLangSelector && (
                <div className="flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-zinc-400" />
                  <Select value={lang} onValueChange={(v) => setLang(v as 'pt' | 'en')}>
                    <SelectTrigger className="h-7 text-xs bg-zinc-900 border-zinc-700 text-white w-[88px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {availableLanguages.map(l => (
                        <SelectItem key={l} value={l}>{l === 'pt' ? 'Português' : 'English'}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              {showCurrencySelector && (
                <div className="flex items-center gap-1.5">
                  <DollarSign className="h-3.5 w-3.5 text-zinc-400" />
                  <Select value={currency} onValueChange={setCurrency}>
                    <SelectTrigger className="h-7 text-xs bg-zinc-900 border-zinc-700 text-white w-[80px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {availableCurrencies.map(c => (<SelectItem key={c} value={c}>{c}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
          </div>
        )}
        {/* Topo compacto */}
        <header className="pt-6 md:pt-10 text-center px-3">
          <span className="text-accent text-[11px] md:text-xs font-semibold tracking-[0.3em] uppercase">{T.cutelaria}</span>
          <h1 className="text-2xl md:text-4xl font-black text-white tracking-tight mt-1">
            KAOWZ <span className="text-accent">{T.catalogo}</span>
          </h1>
        </header>

        {/* Palco de categorias */}
        <div className="w-full max-w-6xl mx-auto mt-2 mb-6">
          {loading ? (
            <div className="h-[62vh] min-h-[380px] max-h-[620px] flex items-center justify-center">
              <div className="w-[58%] max-w-[300px] aspect-[3/4] rounded-2xl bg-zinc-900 animate-pulse" />
            </div>
          ) : (
            <SeletorCategorias
              itens={itensSeletor}
              rotulo={trCat}
              preco={(it) => (exibirPrecos && it.precoMin != null && it.precoMinModeloId ? fmtPrice(it.precoMin, it.precoMinModeloId) : null)}
              onAbrir={(it) => selecionarCategoria(it.categoria)}
              textoVer={isInternacional && lang === 'en' ? 'See blades' : 'Ver facas'}
              textoAPartir={isInternacional && lang === 'en' ? 'from' : 'a partir de'}
              textoModelos={isInternacional && lang === 'en' ? 'models' : 'modelos'}
            />
          )}
        </div>

        <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 pb-16">
          {/* Banner Carousel */}
          {banners.length > 0 && (
            <div className="relative max-w-5xl mx-auto mb-8 rounded-xl overflow-hidden">
              <div className="relative aspect-[21/9] md:aspect-[3/1]">
                {banners.map((banner, idx) => (
                  <div
                    key={banner.id}
                    className={`absolute inset-0 transition-opacity duration-700 ${idx === bannerAtual ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                    onClick={() => banner.link && window.open(banner.link, '_blank')}
                    style={{ cursor: banner.link ? 'pointer' : 'default' }}
                  >
                    <img
                      src={banner.imagem_url}
                      alt={banner.titulo || 'Banner'}
                      className="w-full h-full object-contain"
                    />
                    {(banner.titulo || banner.subtitulo) && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4 md:p-8">
                        <div>
                          {banner.titulo && <h2 className="text-white text-lg md:text-3xl font-black">{banner.titulo}</h2>}
                          {banner.subtitulo && <p className="text-zinc-300 text-xs md:text-base mt-1">{banner.subtitulo}</p>}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {banners.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                  {banners.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setBannerAtual(idx)}
                      className={`w-2 h-2 rounded-full transition-all ${idx === bannerAtual ? 'bg-accent w-6' : 'bg-white/50 hover:bg-white/80'}`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Todas as categorias — lista compacta */}
          <div className="max-w-3xl mx-auto mb-8">
            <p className="text-zinc-500 text-[11px] tracking-[0.25em] uppercase mb-2 px-1">{T.categorias}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {categoriasVenda.map((cat, idx) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => cat.especial === 'push-dagger' ? navigate(isInternacional ? '/push-dagger-kaowz?intl=1' : '/push-dagger-kaowz') : selecionarCategoria(cat.categoria)}
                    className="flex items-center gap-2 h-11 px-3 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-accent text-left transition-colors"
                  >
                    <Icon className="h-4 w-4 text-accent shrink-0" />
                    <span className="text-white text-xs font-semibold truncate flex-1">{trCat(cat.subtitulo)}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-zinc-600 shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto">
            <Button
              onClick={verTudo}
              className="flex-1 bg-accent hover:bg-accent/90 text-white font-bold h-12 text-sm md:text-base rounded-xl shadow-[0_0_30px_rgba(251,146,60,0.3)] hover:shadow-[0_0_40px_rgba(251,146,60,0.5)] transition-all"
            >
              <Star className="h-4 w-4 mr-2" />
              {T.verTudo}
            </Button>
            <Button
              onClick={verProntaEntrega}
              variant="outline"
              className="flex-1 border-emerald-600/50 text-emerald-400 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 font-bold h-12 text-sm md:text-base rounded-xl transition-all"
            >
              <Zap className="h-4 w-4 mr-2" />
              {T.prontaEntrega}
            </Button>
          </div>

          {/* Monte seu Kit */}
          <div className="flex justify-center max-w-lg mx-auto mt-3">
            <Button
              onClick={() => navigate(kitRoute)}
              variant="outline"
              className="w-full border-accent/50 text-accent hover:bg-accent hover:text-white hover:border-accent font-bold h-12 text-sm md:text-base rounded-xl transition-all"
            >
              <Package className="h-4 w-4 mr-2" />
              {T.monteKit}
            </Button>
          </div>

          {!isInternacional && (
            <div className="flex justify-center max-w-lg mx-auto mt-3">
              <Button
                onClick={() => navigate('/ofertas')}
                variant="outline"
                className="w-full border-zinc-700 bg-zinc-900 text-white hover:border-accent hover:bg-zinc-800 hover:text-accent font-bold h-12 text-sm md:text-base rounded-xl transition-all"
              >
                <Tag className="h-4 w-4 mr-2 text-accent" />
                Novidades e Ofertas
              </Button>
            </div>
          )}

          {/* WhatsApp CTA */}
          <div className="text-center mt-10 pt-8 border-t border-zinc-800/50">
            <p className="text-zinc-500 text-xs mb-3">{T.ajuda}</p>
            <Button
              variant="outline"
              onClick={() => {
                const url = `https://wa.me/5528999025695?text=${encodeURIComponent(T.oi)}`;
                window.open(url, '_blank');
              }}
              className="border-green-600/50 text-green-400 hover:bg-green-600 hover:text-white hover:border-green-600 transition-all"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              {T.falarWhats}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Catálogo de Produtos
  return (
    <div className="min-h-screen bg-zinc-950 overflow-x-hidden max-w-[100vw]">
      {/* International selectors */}
      {isInternacional && (showLangSelector || showCurrencySelector) && (
        <div className="w-full bg-black border-b border-white/10 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 flex items-center justify-end gap-3">
            {showLangSelector && (
              <div className="flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-zinc-400" />
                <Select value={lang} onValueChange={(v) => setLang(v as 'pt' | 'en')}>
                  <SelectTrigger className="h-7 text-xs bg-zinc-900 border-zinc-700 text-white w-[88px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {availableLanguages.map(l => (
                      <SelectItem key={l} value={l}>{l === 'pt' ? 'Português' : 'English'}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            {showCurrencySelector && (
              <div className="flex items-center gap-1.5">
                <DollarSign className="h-3.5 w-3.5 text-zinc-400" />
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger className="h-7 text-xs bg-zinc-900 border-zinc-700 text-white w-[80px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {availableCurrencies.map(c => (<SelectItem key={c} value={c}>{c}</SelectItem>))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        </div>
      )}
      {/* Header */}
      <header className={`bg-black border-b border-white/10 sticky ${isInternacional ? 'top-[44px]' : 'top-0'} z-40`}>
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 py-3 md:py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
            <div className="flex items-center gap-2 md:gap-4 w-full md:w-auto">
              <Button
                variant="ghost"
                size="sm"
              onClick={() => {
                  setMostrarLanding(true);
                  setCategoriaAtiva(null);
                  setFiltroProntaEntrega(false);
                  setBusca('');
                }}
                className="text-white hover:bg-white/10 text-xs md:text-sm"
              >
                {T.voltar}
              </Button>
              <h1 className="text-lg md:text-3xl font-bold text-white tracking-tight">
                {filtroProntaEntrega ? T.prontaEntrega.toUpperCase() : `KAOWZ ${T.catalogo}`}
              </h1>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 md:h-4 md:w-4 text-white/40" />
                <Input
                  placeholder={T.buscar}
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="pl-9 md:pl-10 text-sm md:text-base bg-white/5 border-white/20 text-white placeholder:text-white/40 focus:border-accent h-9 md:h-10"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Banner Garantia Vitalícia - Sempre visível no catálogo */}
      <div className="w-full bg-gradient-to-r from-emerald-950/30 via-zinc-900/50 to-emerald-950/30 border-b border-emerald-800/20">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 flex items-center justify-center gap-2">
          <span className="text-emerald-400 text-sm">🛡️</span>
          <span className="text-zinc-400 text-xs">
            {T.garantia}
          </span>
        </div>
      </div>

      {/* Floating tip */}
      {modelosSelecionados.size === 0 && (
        <div className="w-full bg-gradient-to-r from-green-950/60 via-zinc-900/80 to-green-950/60 backdrop-blur-sm border-b border-green-800/30">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-center gap-2.5 text-xs sm:text-sm">
            <span className="flex items-center gap-1.5 text-green-400 shrink-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <MessageCircle className="h-3.5 w-3.5" />
            </span>
            <span className="text-zinc-300">
              {T.tip} <strong className="text-green-400">{T.orcamento}</strong>
            </span>
          </div>
        </div>
      )}

      <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 py-3 md:py-6">
        <div className="flex flex-col lg:flex-row gap-2 md:gap-6 min-w-0">
          {/* Sidebar - Categorias */}
          <aside className="lg:w-64 shrink-0">
            <Collapsible open={secaoAberta === 'categorias'} onOpenChange={(open) => setSecaoAberta(open ? 'categorias' : null)} className="bg-zinc-800 border border-zinc-700 rounded-lg sticky top-24 shadow-sm">
              <CollapsibleTrigger className="w-full p-3 md:p-4 flex items-center justify-between text-white hover:bg-zinc-700/50 rounded-lg transition-colors">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-base md:text-lg">{T.categorias}</span>
                  {categoriaAtiva && (
                    <Badge className="bg-accent text-white text-xs">{trCat(categoriaAtiva)}</Badge>
                  )}
                  {categoriasMultiplas.length > 0 && (
                    <Badge className="bg-accent text-white text-xs">{categoriasMultiplas.length} {T.selecionadas}</Badge>
                  )}
                  {filtroProntaEntrega && (
                    <Badge className="bg-emerald-600 text-white text-xs">{T.prontaEntrega}</Badge>
                  )}
                </div>
                <ChevronDown className="h-4 w-4 transition-transform duration-200 [&[data-state=open]]:rotate-180" />
              </CollapsibleTrigger>
              <CollapsibleContent className="px-3 md:px-4 pb-3 md:pb-4">
                <div className="space-y-1.5 md:space-y-2">
                  <Button
                    variant={!categoriaAtiva && categoriasMultiplas.length === 0 && !filtroProntaEntrega ? "default" : "ghost"}
                    size="sm"
                    className={`w-full justify-start text-xs md:text-sm h-8 md:h-10 ${
                      !categoriaAtiva && categoriasMultiplas.length === 0 && !filtroProntaEntrega
                        ? 'bg-accent text-white hover:bg-accent/90' 
                        : 'text-zinc-300 hover:bg-zinc-700'
                    }`}
                    onClick={() => { setCategoriaAtiva(null); setCategoriasMultiplas([]); setFiltroProntaEntrega(false); setSearchParams({}); }}
                  >
                    {T.todas}
                  </Button>
                  <Button
                    variant={filtroProntaEntrega ? "default" : "ghost"}
                    size="sm"
                    className={`w-full justify-start text-xs md:text-sm h-8 md:h-10 gap-1.5 ${
                      filtroProntaEntrega
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700' 
                        : 'text-emerald-400 hover:bg-zinc-700'
                    }`}
                    onClick={() => { setCategoriaAtiva(null); setCategoriasMultiplas([]); setFiltroProntaEntrega(true); }}
                  >
                    <Zap className="h-3.5 w-3.5" />
                    {T.prontaEntrega}
                  </Button>
                  
                  <div className="border-t border-zinc-700 pt-2 mt-2">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1.5 px-2">{T.selecione}</p>
                  </div>
                  {categorias.map((cat) => {
                    const isActive = categoriaAtiva === cat.categoria || categoriasMultiplas.includes(cat.categoria);
                    return (
                      <button
                        key={cat.categoria}
                        className={`w-full flex items-center gap-2 text-xs md:text-sm h-8 md:h-10 px-3 rounded-md transition-colors ${
                          isActive
                            ? 'bg-accent/20 text-accent' 
                            : 'text-zinc-300 hover:bg-zinc-700'
                        }`}
                        onClick={() => toggleCategoriaFiltro(cat.categoria)}
                      >
                        <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          isActive ? 'bg-accent border-accent' : 'border-zinc-500'
                        }`}>
                          {isActive && <Check className="h-3 w-3 text-white" />}
                        </div>
                        {trCat(cat.categoria)}
                      </button>
                    );
                  })}
                </div>

                {/* Tags de categorias selecionadas */}
                {categoriasMultiplas.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-zinc-700">
                    {categoriasMultiplas.map(cat => (
                      <Badge 
                        key={cat} 
                        className="bg-accent/20 text-accent border-accent/30 text-[10px] cursor-pointer hover:bg-accent/30 gap-1"
                        onClick={() => toggleCategoriaFiltro(cat)}
                      >
                        {trCat(cat)}
                        <X className="h-2.5 w-2.5" />
                      </Badge>
                    ))}
                    <button 
                      className="text-[10px] text-zinc-500 hover:text-zinc-300 underline"
                      onClick={() => { setCategoriasMultiplas([]); setSearchParams({}); }}
                    >
                      {T.limpar}
                    </button>
                  </div>
                )}
              </CollapsibleContent>
            </Collapsible>

            {/* Filtro por Valor */}
            {exibirPrecos && filtroPrecoAtivo && (
              <Collapsible open={secaoAberta === 'preco'} onOpenChange={(open) => setSecaoAberta(open ? 'preco' : null)} className="bg-zinc-800 border border-zinc-700 rounded-lg sticky top-44 shadow-sm mt-3">
                <CollapsibleTrigger className="w-full p-3 md:p-4 flex items-center justify-between text-white hover:bg-zinc-700/50 rounded-lg transition-colors">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4 text-accent" />
                    <span className="font-semibold text-base md:text-lg">{T.faixaPreco}</span>
                  </div>
                  <ChevronDown className="h-4 w-4 transition-transform duration-200 [&[data-state=open]]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent className="px-3 md:px-4 pb-4">
                  <div className="space-y-4 pt-3">
                    {/* Dual-thumb Slider */}
                    <Slider
                      min={0}
                      max={precoMaxGlobal}
                      step={50}
                      minStepsBetweenThumbs={1}
                      value={[faixaPrecoVisual[0], faixaPrecoVisual[1]]}
                      onValueChange={(v) => {
                        handleFaixaPrecoChange([v[0], v[1]]);
                      }}
                      className="w-full [&_[role=slider]]:h-5 [&_[role=slider]]:w-5 [&_[role=slider]]:border-2 [&_[role=slider]]:border-accent [&_[role=slider]]:bg-zinc-950 [&_[role=slider]]:shadow-[0_0_8px_hsl(var(--accent)/0.3)] [&_[role=slider]]:transition-shadow [&_[role=slider]]:hover:shadow-[0_0_12px_hsl(var(--accent)/0.5)]"
                    />

                    {/* Mínimo / Máximo inputs abaixo */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 space-y-1">
                        <label className="text-[11px] text-zinc-500">{T.minimo}</label>
                        <Input
                          type="number"
                          value={faixaPrecoVisual[0] === 0 ? '' : faixaPrecoVisual[0]}
                          placeholder="0"
                          onChange={(e) => {
                            const raw = e.target.value;
                            if (raw === '') {
                              handleFaixaPrecoChange([0, faixaPrecoVisual[1]]);
                              return;
                            }
                            const val = Number(raw);
                            if (!isNaN(val) && val >= 0 && val <= faixaPrecoVisual[1]) {
                              handleFaixaPrecoChange([val, faixaPrecoVisual[1]]);
                            }
                          }}
                          className="h-9 text-sm bg-zinc-900 border-zinc-700 text-white"
                        />
                      </div>
                      <div className="flex-1 space-y-1">
                        <label className="text-[11px] text-zinc-500">{T.maximo}</label>
                        <Input
                          type="number"
                          value={faixaPrecoVisual[1] === 0 ? '' : faixaPrecoVisual[1]}
                          placeholder="0"
                          onChange={(e) => {
                            const raw = e.target.value;
                            if (raw === '') {
                              handleFaixaPrecoChange([faixaPrecoVisual[0], 0]);
                              return;
                            }
                            const val = Number(raw);
                            if (!isNaN(val) && val >= faixaPrecoVisual[0] && val <= precoMaxGlobal) {
                              handleFaixaPrecoChange([faixaPrecoVisual[0], val]);
                            }
                          }}
                          className="h-9 text-sm bg-zinc-900 border-zinc-700 text-white"
                        />
                      </div>
                    </div>
                    
                    {/* Contagem de resultados */}
                    <p className="text-center text-xs text-zinc-500">
                      {modelosFiltrados.length} {modelosFiltrados.length === 1 ? T.encontradaSing : T.encontradaPlu}
                    </p>

                    {(faixaPrecoVisual[0] > 0 || faixaPrecoVisual[1] < precoMaxGlobal) && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full text-xs text-zinc-400 hover:text-white"
                        onClick={() => { setFaixaPreco([0, precoMaxGlobal]); setFaixaPrecoVisual([0, precoMaxGlobal]); }}
                      >
                        {T.limparFiltro}
                      </Button>
                    )}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            )}

            {/* Filtro por Tamanho Total */}
            {filtroTamanhoAtivo && tamanhosDisponiveis.length > 0 && (
              <Collapsible open={secaoAberta === 'tamanho'} onOpenChange={(open) => setSecaoAberta(open ? 'tamanho' : null)} className="bg-zinc-800 border border-zinc-700 rounded-lg shadow-sm mt-3">
                <CollapsibleTrigger className="w-full p-3 flex items-center justify-between text-white hover:bg-zinc-700/50 rounded-lg transition-colors">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-accent" />
                    <span className="font-semibold text-sm">{T.comprimento}</span>
                    {tamanhosSelecionados.length > 0 && (
                      <Badge className="bg-accent text-white text-[10px] h-4 px-1.5">{tamanhosSelecionados.length}</Badge>
                    )}
                  </div>
                  <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 [&[data-state=open]]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent className="px-3 pb-3">
                  <p className="text-[10px] text-zinc-500 mb-1.5 pt-1">{T.exibirAte}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {tamanhosDisponiveis.map((tam) => {
                      const isSelected = tamanhosSelecionados.includes(tam);
                      return (
                        <button
                          key={tam}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                            isSelected ? 'bg-accent text-white' : 'bg-zinc-700 text-zinc-300 hover:bg-zinc-600'
                          }`}
                          onClick={() => setTamanhosSelecionados(isSelected ? [] : [tam])}
                        >
                          {tam}cm
                        </button>
                      );
                    })}
                  </div>
                  {tamanhosSelecionados.length > 0 && (
                    <button className="text-[10px] text-zinc-500 hover:text-zinc-300 mt-2 underline" onClick={() => setTamanhosSelecionados([])}>
                      {T.limpar}
                    </button>
                  )}
                </CollapsibleContent>
              </Collapsible>
            )}

            {/* Filtro por Fio de Corte */}
            {filtroLaminaAtivo && laminasDisponiveis.length > 0 && (
              <Collapsible open={secaoAberta === 'lamina'} onOpenChange={(open) => setSecaoAberta(open ? 'lamina' : null)} className="bg-zinc-800 border border-zinc-700 rounded-lg shadow-sm mt-3">
                <CollapsibleTrigger className="w-full p-3 flex items-center justify-between text-white hover:bg-zinc-700/50 rounded-lg transition-colors">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-accent" />
                    <span className="font-semibold text-sm">{T.fioCorte}</span>
                    {laminasSelecionadas.length > 0 && (
                      <Badge className="bg-accent text-white text-[10px] h-4 px-1.5">{laminasSelecionadas.length}</Badge>
                    )}
                  </div>
                  <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 [&[data-state=open]]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent className="px-3 pb-3">
                  <p className="text-[10px] text-zinc-500 mb-1.5 pt-1">{T.exibirAte}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {laminasDisponiveis.map((lam) => {
                      const isSelected = laminasSelecionadas.includes(lam);
                      return (
                        <button
                          key={lam}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                            isSelected ? 'bg-accent text-white' : 'bg-zinc-700 text-zinc-300 hover:bg-zinc-600'
                          }`}
                          onClick={() => setLaminasSelecionadas(isSelected ? [] : [lam])}
                        >
                          {lam}cm
                        </button>
                      );
                    })}
                  </div>
                  {laminasSelecionadas.length > 0 && (
                    <button className="text-[10px] text-zinc-500 hover:text-zinc-300 mt-2 underline" onClick={() => setLaminasSelecionadas([])}>
                      {T.limpar}
                    </button>
                  )}
                </CollapsibleContent>
              </Collapsible>
            )}
          </aside>

          {/* Grid de Produtos */}
          <main className="flex-1 min-w-0">
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 md:gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 animate-pulse">
                    <div className="aspect-[3/4] bg-zinc-700 rounded-lg mb-2" />
                    <div className="h-3 bg-zinc-700 rounded mb-1.5" />
                    <div className="h-5 bg-zinc-700 rounded w-1/2" />
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-zinc-400">
                    Mostrando {modelosFiltrados.length} {modelosFiltrados.length === 1 ? 'produto' : 'produtos'}
                  </p>
                  {modelosSelecionados.size > 0 && (
                    <Badge className="bg-accent text-white">
                      {modelosSelecionados.size} selecionada(s)
                    </Badge>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 md:gap-4">
                  {modelosFiltrados.map((modelo) => {
                    const selecionado = modelosSelecionados.has(modelo.id);
                    return (
                      <div
                        key={modelo.id}
                        className={`group relative overflow-hidden rounded-lg transition-all ${
                          selecionado
                            ? 'ring-2 ring-accent ring-offset-2 ring-offset-zinc-950 shadow-[0_0_0_1px_hsl(var(--accent)/0.55)]'
                            : ''
                        }`}
                      >
                        {/* Diagonal accent strip */}
                        <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/50 to-accent z-10"></div>
                        
                        <div className="bg-zinc-800 border border-zinc-700 hover:border-accent hover:shadow-lg transition-all rounded-lg overflow-hidden h-full flex flex-col">
                          <div className="relative">
                            {/* Imagem ou Vídeo */}
                            <div
                              className="bg-zinc-700 overflow-hidden cursor-pointer aspect-[3/4]"
                              onClick={() => navigate(`${detailRoute}/${modelo.id}`)}
                            >
                              {modelo.video_url ? (
                                <video
                                  src={modelo.video_url}
                                  className="w-full h-full object-cover bg-zinc-800"
                                  muted
                                  loop
                                  autoPlay
                                  playsInline
                                />
                              ) : modelo.imagem_modelo ? (
                                <img
                                  src={modelo.imagem_modelo}
                                  alt={trModelName(modelo)}
                                  className="w-full h-full object-cover bg-zinc-800 group-hover:scale-110 transition-transform duration-500"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-zinc-500">
                                  {T.semImagem}
                                </div>
                              )}
                            </div>

                            {/* Checkbox de seleção */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSelecao(modelo.id);
                              }}
                               className={`absolute top-3 right-3 w-7 h-7 rounded-full transition-all z-20 ${
                                 selecionado
                                   ? 'bg-emerald-500 border-[3px] border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.6)]'
                                   : 'bg-transparent border-[3px] border-emerald-500/80 hover:border-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.3)]'
                               }`}
                             >
                               {selecionado && <Check className="h-3.5 w-3.5 text-white mx-auto" />}
                            </button>

                            {/* Badge pronta entrega */}
                            {modelo.pronta_entrega && (
                              <Badge className="absolute top-3 left-3 bg-emerald-600 text-white border-0 text-[10px] gap-0.5 z-20">
                                <Zap className="h-3 w-3" />
                                {T.prontaEntrega}
                              </Badge>
                            )}

                            {/* Badge de categoria */}
                            {modelo.categorias && modelo.categorias.length > 0 && (
                              <Badge className="absolute bottom-3 left-3 bg-accent text-white border-0">
                                {trCat(modelo.categorias[0])}
                              </Badge>
                            )}
                          </div>

                            {/* Info do produto */}
                          <div className="p-2 md:p-4 flex flex-col flex-1 gap-0.5">
                            <h3
                              className="font-bold line-clamp-1 text-sm md:text-base text-white hover:text-accent transition-colors cursor-pointer"
                              onClick={() => navigate(`${detailRoute}/${modelo.id}`)}
                            >
                              {trModelName(modelo)}
                            </h3>
                            <div className="flex-1">
                              {exibirPrecos && (
                                <div className="mt-1">
                      <p className="text-base md:text-2xl font-black text-accent drop-shadow-[0_2px_10px_rgba(251,146,60,0.3)] truncate">
                                    {fmtPrice(modelo.preco_base, modelo.id)}
                                  </p>
                                  {exibirFormasPagamento && !isInternacional && (
                                    <>
                                      <p className="text-[10px] md:text-sm text-emerald-400 font-bold mt-0.5 truncate">
                                        R$ {(modelo.preco_base * (1 - descontoPix / 100)).toFixed(2)} <span className="font-medium text-emerald-500">{textoPix} ({descontoPix}% OFF)</span>
                                      </p>
                                      <div className="text-[10px] md:text-xs text-zinc-400 mt-0.5 truncate">
                                        {textoParcelamento}
                                      </div>
                                    </>
                                  )}
                                </div>
                              )}
                              {!exibirPrecos && modelo.apresentacao_venda ? (
                                <p className="text-[10px] md:text-xs text-zinc-400 line-clamp-3 mt-1">{modelo.apresentacao_venda}</p>
                              ) : null}
                            </div>
                            <Button
                              size="sm"
                              className="w-full mt-1.5 bg-accent hover:bg-accent/90 text-white font-semibold text-[10px] md:text-sm h-8 md:h-10 rounded-lg shadow-[0_4px_15px_rgba(251,146,60,0.25)]"
                              onClick={() => navigate(`${detailRoute}/${modelo.id}`)}
                            >
                              {T.verDetalhes}
                              <ArrowRight className="h-3 w-3 md:h-4 md:w-4 ml-1" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {modelosFiltrados.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-zinc-400">{T.nenhuma}</p>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {/* Botão WhatsApp Flutuante */}
      {modelosSelecionados.size > 0 && (
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            size="lg"
            onClick={enviarWhatsApp}
            className="rounded-full bg-accent hover:bg-accent/90 text-white font-semibold shadow-[0_0_40px_rgba(251,146,60,0.5)] hover:scale-105 transition-all"
          >
            <MessageCircle className="h-5 w-5 mr-2" />
            {T.consultar} ({modelosSelecionados.size})
          </Button>
        </div>
      )}

    </div>
  );
}
