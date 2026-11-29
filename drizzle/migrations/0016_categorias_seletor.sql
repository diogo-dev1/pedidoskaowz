ALTER TABLE public.categorias_catalogo_visiveis
  ADD COLUMN IF NOT EXISTS capa_url text,
  ADD COLUMN IF NOT EXISTS frase_curta text,
  ADD COLUMN IF NOT EXISTS ordem_seletor integer,
  ADD COLUMN IF NOT EXISTS mostrar_seletor boolean NOT NULL DEFAULT true;