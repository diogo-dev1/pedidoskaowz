import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';

export interface CampoSeletorCategoria {
  id: string;
  categoria: string;
  capa_url?: string | null;
  frase_curta?: string | null;
  ordem_seletor?: number | null;
  mostrar_seletor?: boolean | null;
}

/** Campos do seletor de categorias do catálogo público: capa, frase, ordem e visibilidade. */
export function CategoriaSeletorCampos({ cat, onChange }: { cat: CampoSeletorCategoria; onChange: (p: Partial<CampoSeletorCategoria>) => void }) {
  const [enviando, setEnviando] = useState(false);
  const salvar = async (p: Partial<CampoSeletorCategoria>) => {
    const { error } = await supabase.from('categorias_catalogo_visiveis').update(p as any).eq('id', cat.id);
    if (error) { toast.error('Erro ao salvar'); return; }
    onChange(p);
    toast.success('Seletor atualizado');
  };
  const enviar = async (f: File) => {
    setEnviando(true);
    const ext = f.name.split('.').pop() || 'png';
    const path = `categorias/${cat.id}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from('catalogo-midias').upload(path, f, { upsert: true });
    setEnviando(false);
    if (error) { toast.error('Erro no upload'); return; }
    const { data } = supabase.storage.from('catalogo-midias').getPublicUrl(path);
    await salvar({ capa_url: data.publicUrl });
  };
  return (
    <div className="space-y-2 border-t border-border pt-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Mostrar no seletor</span>
        <Switch checked={cat.mostrar_seletor !== false} onCheckedChange={(v) => salvar({ mostrar_seletor: v })} />
      </div>
      <div className="flex items-center gap-2">
        {cat.capa_url ? <img src={cat.capa_url} alt="" className="h-12 w-10 rounded object-cover bg-muted" /> : <div className="h-12 w-10 rounded bg-muted" />}
        <label className="text-xs flex-1">
          <span className="text-muted-foreground">Foto de capa (PNG sem fundo recomendado)</span>
          <input type="file" accept="image/*" disabled={enviando} aria-label={`Foto de capa ${cat.categoria}`} className="block w-full text-xs mt-1"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) enviar(f); e.target.value = ''; }} />
        </label>
        {cat.capa_url && <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => salvar({ capa_url: null })}>Remover</Button>}
      </div>
      <Input defaultValue={cat.frase_curta ?? ''} placeholder="Frase curta" className="h-8 text-xs"
        onBlur={(e) => { const v = e.target.value.trim() || null; if (v !== (cat.frase_curta ?? null)) salvar({ frase_curta: v }); }} />
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">Ordem no seletor</span>
        <Input type="number" defaultValue={cat.ordem_seletor ?? ''} className="h-7 w-20 text-xs"
          onBlur={(e) => { const v = e.target.value === '' ? null : Number(e.target.value); if (v !== (cat.ordem_seletor ?? null)) salvar({ ordem_seletor: v }); }} />
      </div>
    </div>
  );
}
