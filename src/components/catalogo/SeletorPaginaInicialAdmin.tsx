import { useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ImagePlus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';

export interface CategoriaSeletorAdmin {
  id: string;
  categoria: string;
  visivel: boolean;
  ordem: number;
  categoria_pai_id: string | null;
  capa_url?: string | null;
  frase_curta?: string | null;
  ordem_seletor?: number | null;
  mostrar_seletor?: boolean | null;
}

type Patch = Partial<Pick<CategoriaSeletorAdmin, 'capa_url' | 'frase_curta' | 'ordem_seletor' | 'mostrar_seletor'>>;

/** Seção "Seletor da página inicial": capa, frase, ordem e visibilidade das categorias principais. */
export function SeletorPaginaInicialAdmin({ categorias, onAtualizar }: {
  categorias: CategoriaSeletorAdmin[];
  onAtualizar: (id: string, p: Patch) => void;
}) {
  const lista = categorias
    .filter((c) => c.visivel && !c.categoria_pai_id)
    .sort((a, b) => (a.ordem_seletor ?? a.ordem) - (b.ordem_seletor ?? b.ordem) || a.ordem - b.ordem);

  const gravar = async (id: string, p: Patch, msg = 'Categoria salva') => {
    const { error } = await supabase.from('categorias_catalogo_visiveis').update(p as never).eq('id', id);
    if (error) { toast.error('Erro ao salvar'); return false; }
    onAtualizar(id, p);
    if (msg) toast.success(msg);
    return true;
  };

  const mover = async (idx: number, dir: -1 | 1) => {
    const novo = [...lista];
    const j = idx + dir;
    if (j < 0 || j >= novo.length) return;
    [novo[idx], novo[j]] = [novo[j], novo[idx]];
    const res = await Promise.all(novo.map((c, i) => supabase.from('categorias_catalogo_visiveis').update({ ordem_seletor: i + 1 } as never).eq('id', c.id)));
    if (res.some((r) => r.error)) { toast.error('Erro ao ordenar'); return; }
    novo.forEach((c, i) => onAtualizar(c.id, { ordem_seletor: i + 1 }));
    toast.success('Ordem atualizada');
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Seletor da página inicial</CardTitle>
        <CardDescription className="text-xs">
          Use fotos em pé (3:4), de preferência com fundo limpo. Sem foto, o seletor usa a primeira faca da categoria.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {lista.map((cat, idx) => (
          <LinhaCategoria key={cat.id} cat={cat} primeira={idx === 0} ultima={idx === lista.length - 1}
            onMover={(d) => mover(idx, d)} gravar={(p, m) => gravar(cat.id, p, m)} />
        ))}
        {!lista.length && <p className="text-xs text-muted-foreground">Nenhuma categoria principal visível.</p>}
      </CardContent>
    </Card>
  );
}

function LinhaCategoria({ cat, primeira, ultima, onMover, gravar }: {
  cat: CategoriaSeletorAdmin; primeira: boolean; ultima: boolean;
  onMover: (d: -1 | 1) => void; gravar: (p: Patch, msg?: string) => Promise<boolean>;
}) {
  const [frase, setFrase] = useState(cat.frase_curta ?? '');
  const [enviando, setEnviando] = useState(false);
  const arquivo = useRef<HTMLInputElement>(null);

  const enviar = async (f: File) => {
    setEnviando(true);
    const ext = f.name.split('.').pop()?.toLowerCase() || 'png';
    const path = `categorias/${cat.id}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from('catalogo-midias').upload(path, f, { upsert: true, contentType: f.type });
    if (error) { setEnviando(false); toast.error('Erro no envio da foto'); return; }
    const { data } = supabase.storage.from('catalogo-midias').getPublicUrl(path);
    await gravar({ capa_url: data.publicUrl }, 'Foto de capa salva');
    setEnviando(false);
  };

  const fraseMudou = (frase.trim() || null) !== (cat.frase_curta ?? null);

  return (
    <div className="rounded-lg border border-border bg-muted/20 p-2.5 space-y-2">
      <div className="flex items-center gap-2">
        <div className="flex flex-col">
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0" disabled={primeira} onClick={() => onMover(-1)} aria-label={`Subir ${cat.categoria}`}><ArrowUp className="h-3.5 w-3.5" /></Button>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0" disabled={ultima} onClick={() => onMover(1)} aria-label={`Descer ${cat.categoria}`}><ArrowDown className="h-3.5 w-3.5" /></Button>
        </div>
        <div className="h-16 w-12 shrink-0 overflow-hidden rounded bg-muted">
          {cat.capa_url && <img src={cat.capa_url} alt="" className="h-full w-full object-cover" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{cat.categoria}</p>
          <div className="mt-1 flex flex-wrap gap-1">
            <input ref={arquivo} type="file" accept="image/*" className="hidden" aria-label={`Foto de capa ${cat.categoria}`}
              onChange={(e) => { const f = e.target.files?.[0]; if (f) enviar(f); e.target.value = ''; }} />
            <Button variant="outline" size="sm" className="h-7 text-xs" disabled={enviando} onClick={() => arquivo.current?.click()}>
              <ImagePlus className="h-3.5 w-3.5 mr-1" />{enviando ? 'Enviando…' : 'Enviar foto de capa'}
            </Button>
            {cat.capa_url && (
              <Button variant="ghost" size="sm" className="h-7 text-xs text-destructive hover:text-destructive" onClick={() => gravar({ capa_url: null }, 'Foto removida')}>
                <Trash2 className="h-3.5 w-3.5 mr-1" />Remover
              </Button>
            )}
          </div>
        </div>
        <div className="flex flex-col items-end gap-0.5">
          <Switch checked={cat.mostrar_seletor !== false} onCheckedChange={(v) => gravar({ mostrar_seletor: v })} aria-label={`Mostrar ${cat.categoria} no seletor`} />
          <span className="text-[10px] text-muted-foreground">Mostrar no seletor</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Input value={frase} maxLength={60} placeholder="Frase curta" className="h-8 pr-12 text-xs" aria-label={`Frase curta ${cat.categoria}`}
            onChange={(e) => setFrase(e.target.value.slice(0, 60))} />
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">{frase.length}/60</span>
        </div>
        <Button size="sm" className="h-8 text-xs" disabled={!fraseMudou} onClick={() => gravar({ frase_curta: frase.trim() || null }, 'Frase salva')}>Salvar</Button>
      </div>
    </div>
  );
}
