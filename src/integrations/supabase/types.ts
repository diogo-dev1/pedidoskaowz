export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      albuns_midia: {
        Row: {
          capa_url: string | null
          created_at: string
          descricao: string | null
          id: string
          nome: string
          ordem: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          capa_url?: string | null
          created_at?: string
          descricao?: string | null
          id?: string
          nome: string
          ordem?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          capa_url?: string | null
          created_at?: string
          descricao?: string | null
          id?: string
          nome?: string
          ordem?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      arsenais: {
        Row: {
          created_at: string
          id: string
          nome_cliente: string | null
          perfil: Json | null
          token: string
          ultima_visita: string | null
          updated_at: string
          visitas: number
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nome_cliente?: string | null
          perfil?: Json | null
          token: string
          ultima_visita?: string | null
          updated_at?: string
          visitas?: number
          whatsapp?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          nome_cliente?: string | null
          perfil?: Json | null
          token?: string
          ultima_visita?: string | null
          updated_at?: string
          visitas?: number
          whatsapp?: string | null
        }
        Relationships: []
      }
      arsenal_projetos: {
        Row: {
          arsenal_id: string
          configuracao: NonNullable<Json>
          created_at: string
          id: string
          modelo_id: string | null
          modelo_nome: string | null
          nome: string
          preco: number | null
          resumo: string | null
          tirar_do_papel: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          arsenal_id: string
          configuracao?: NonNullable<Json>
          created_at?: string
          id?: string
          modelo_id?: string | null
          modelo_nome?: string | null
          nome: string
          preco?: number | null
          resumo?: string | null
          tirar_do_papel?: boolean
          updated_at?: string
        }
        Update: {
          arsenal_id?: string
          configuracao?: NonNullable<Json>
          created_at?: string
          id?: string
          modelo_id?: string | null
          modelo_nome?: string | null
          nome?: string
          preco?: number | null
          resumo?: string | null
          tirar_do_papel?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "arsenal_projetos_arsenal_id_fkey"
            columns: ["arsenal_id"]
            isOneToOne: false
            referencedRelation: "arsenais"
            referencedColumns: ["id"]
          },
        ]
      }
      banners_catalogo: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          imagem_url: string
          link: string | null
          ordem: number
          subtitulo: string | null
          titulo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          imagem_url: string
          link?: string | null
          ordem?: number
          subtitulo?: string | null
          titulo?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          imagem_url?: string
          link?: string | null
          ordem?: number
          subtitulo?: string | null
          titulo?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      bling_contatos: {
        Row: {
          bling_id: number
          celular: string | null
          created_at: string
          dados_completos: Json | null
          email: string | null
          endereco: Json | null
          fantasia: string | null
          id: string
          nome: string | null
          numero_documento: string | null
          telefone: string | null
          tipo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bling_id: number
          celular?: string | null
          created_at?: string
          dados_completos?: Json | null
          email?: string | null
          endereco?: Json | null
          fantasia?: string | null
          id?: string
          nome?: string | null
          numero_documento?: string | null
          telefone?: string | null
          tipo?: string | null
          updated_at?: string
        }
        Update: {
          bling_id?: number
          celular?: string | null
          created_at?: string
          dados_completos?: Json | null
          email?: string | null
          endereco?: Json | null
          fantasia?: string | null
          id?: string
          nome?: string | null
          numero_documento?: string | null
          telefone?: string | null
          tipo?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      bling_lojas: {
        Row: {
          canal_normalizado: string | null
          created_at: string
          id: number
          nome: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          canal_normalizado?: string | null
          created_at?: string
          id: number
          nome?: string | null
          updated_at?: string
        }
        Update: {
          canal_normalizado?: string | null
          created_at?: string
          id?: number
          nome?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      bling_pedidos: {
        Row: {
          bling_id: number
          canal: string | null
          contato_bling_id: number | null
          created_at: string
          dados_completos: Json | null
          data: string | null
          id: string
          itens: Json | null
          loja_id: number | null
          numero: string | null
          situacao: string | null
          total: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bling_id: number
          canal?: string | null
          contato_bling_id?: number | null
          created_at?: string
          dados_completos?: Json | null
          data?: string | null
          id?: string
          itens?: Json | null
          loja_id?: number | null
          numero?: string | null
          situacao?: string | null
          total?: number | null
          updated_at?: string
        }
        Update: {
          bling_id?: number
          canal?: string | null
          contato_bling_id?: number | null
          created_at?: string
          dados_completos?: Json | null
          data?: string | null
          id?: string
          itens?: Json | null
          loja_id?: number | null
          numero?: string | null
          situacao?: string | null
          total?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      bling_sync_log: {
        Row: {
          erro: string | null
          finished_at: string | null
          id: string
          progresso: Json | null
          started_at: string
          status: string
          tipo: string
          total_registros: number | null
        }
        ComputedFields: never
        Insert: {
          erro?: string | null
          finished_at?: string | null
          id?: string
          progresso?: Json | null
          started_at?: string
          status?: string
          tipo: string
          total_registros?: number | null
        }
        Update: {
          erro?: string | null
          finished_at?: string | null
          id?: string
          progresso?: Json | null
          started_at?: string
          status?: string
          tipo?: string
          total_registros?: number | null
        }
        Relationships: []
      }
      bling_sync_state: {
        Row: {
          chave: string
          ultimo_sync_em: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          ultimo_sync_em?: string | null
          updated_at?: string
        }
        Update: {
          chave?: string
          ultimo_sync_em?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      bling_tokens: {
        Row: {
          access_token: string
          created_at: string
          expires_at: string
          id: string
          refresh_token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string
          expires_at: string
          id?: string
          refresh_token: string
          updated_at?: string
        }
        Update: {
          access_token?: string
          created_at?: string
          expires_at?: string
          id?: string
          refresh_token?: string
          updated_at?: string
        }
        Relationships: []
      }
      campanha_combo_extras: {
        Row: {
          combo_id: string
          extra_id: string
          ordem: number
        }
        ComputedFields: never
        Insert: {
          combo_id: string
          extra_id: string
          ordem?: number
        }
        Update: {
          combo_id?: string
          extra_id?: string
          ordem?: number
        }
        Relationships: [
          {
            foreignKeyName: "campanha_combo_extras_combo_id_fkey"
            columns: ["combo_id"]
            isOneToOne: false
            referencedRelation: "campanha_combos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campanha_combo_extras_extra_id_fkey"
            columns: ["extra_id"]
            isOneToOne: false
            referencedRelation: "campanha_extras"
            referencedColumns: ["id"]
          },
        ]
      }
      campanha_combos: {
        Row: {
          campanha_item_id: string
          created_at: string
          descricao_curta: string | null
          destaque: boolean
          id: string
          nome: string
          ordem: number
          preco: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campanha_item_id: string
          created_at?: string
          descricao_curta?: string | null
          destaque?: boolean
          id?: string
          nome: string
          ordem?: number
          preco?: number
          updated_at?: string
        }
        Update: {
          campanha_item_id?: string
          created_at?: string
          descricao_curta?: string | null
          destaque?: boolean
          id?: string
          nome?: string
          ordem?: number
          preco?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campanha_combos_campanha_item_id_fkey"
            columns: ["campanha_item_id"]
            isOneToOne: false
            referencedRelation: "campanha_itens"
            referencedColumns: ["id"]
          },
        ]
      }
      campanha_extras: {
        Row: {
          created_at: string
          descricao: string | null
          descricao_curta: string | null
          id: string
          imagem_url: string | null
          link: string | null
          nome: string
          nome_curto: string | null
          origem: string
          preco: number | null
          shopify_produto_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descricao?: string | null
          descricao_curta?: string | null
          id?: string
          imagem_url?: string | null
          link?: string | null
          nome: string
          nome_curto?: string | null
          origem?: string
          preco?: number | null
          shopify_produto_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          descricao?: string | null
          descricao_curta?: string | null
          id?: string
          imagem_url?: string | null
          link?: string | null
          nome?: string
          nome_curto?: string | null
          origem?: string
          preco?: number | null
          shopify_produto_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      campanha_item_extras: {
        Row: {
          campanha_item_id: string
          created_at: string
          extra_id: string
          id: string
          ordem: number
          preco_campanha: number | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          campanha_item_id: string
          created_at?: string
          extra_id: string
          id?: string
          ordem?: number
          preco_campanha?: number | null
          tipo: string
        }
        Update: {
          campanha_item_id?: string
          created_at?: string
          extra_id?: string
          id?: string
          ordem?: number
          preco_campanha?: number | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "campanha_item_extras_campanha_item_id_fkey"
            columns: ["campanha_item_id"]
            isOneToOne: false
            referencedRelation: "campanha_itens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campanha_item_extras_extra_id_fkey"
            columns: ["extra_id"]
            isOneToOne: false
            referencedRelation: "campanha_extras"
            referencedColumns: ["id"]
          },
        ]
      }
      campanha_itens: {
        Row: {
          ativo: boolean
          bordao_modal: string | null
          campanha_id: string
          categoria_linha: string | null
          created_at: string
          descricao: string | null
          id: string
          inclusos: string[] | null
          link_produto: string | null
          midias: NonNullable<Json>
          ordem: number
          selos: string[]
          shopify_produto_id: string
          texto_parcelamento: string | null
          texto_pix: string | null
          titulo: string
          titulo_curto: string | null
          updated_at: string
          valor: number | null
          valor_de: number | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          bordao_modal?: string | null
          campanha_id: string
          categoria_linha?: string | null
          created_at?: string
          descricao?: string | null
          id?: string
          inclusos?: string[] | null
          link_produto?: string | null
          midias?: NonNullable<Json>
          ordem?: number
          selos?: string[]
          shopify_produto_id: string
          texto_parcelamento?: string | null
          texto_pix?: string | null
          titulo: string
          titulo_curto?: string | null
          updated_at?: string
          valor?: number | null
          valor_de?: number | null
        }
        Update: {
          ativo?: boolean
          bordao_modal?: string | null
          campanha_id?: string
          categoria_linha?: string | null
          created_at?: string
          descricao?: string | null
          id?: string
          inclusos?: string[] | null
          link_produto?: string | null
          midias?: NonNullable<Json>
          ordem?: number
          selos?: string[]
          shopify_produto_id?: string
          texto_parcelamento?: string | null
          texto_pix?: string | null
          titulo?: string
          titulo_curto?: string | null
          updated_at?: string
          valor?: number | null
          valor_de?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "campanha_itens_campanha_id_fkey"
            columns: ["campanha_id"]
            isOneToOne: false
            referencedRelation: "campanhas_oferta"
            referencedColumns: ["id"]
          },
        ]
      }
      campanhas_oferta: {
        Row: {
          ativo: boolean
          aviso_prazo: string | null
          created_at: string
          id: string
          imagem_kit_url: string | null
          imagem_porte_url: string | null
          slug: string
          subtitulo: string | null
          texto_parcelamento_padrao: string | null
          texto_pix_padrao: string | null
          titulo: string
          updated_at: string
          video_teste_url: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          aviso_prazo?: string | null
          created_at?: string
          id?: string
          imagem_kit_url?: string | null
          imagem_porte_url?: string | null
          slug: string
          subtitulo?: string | null
          texto_parcelamento_padrao?: string | null
          texto_pix_padrao?: string | null
          titulo: string
          updated_at?: string
          video_teste_url?: string | null
        }
        Update: {
          ativo?: boolean
          aviso_prazo?: string | null
          created_at?: string
          id?: string
          imagem_kit_url?: string | null
          imagem_porte_url?: string | null
          slug?: string
          subtitulo?: string | null
          texto_parcelamento_padrao?: string | null
          texto_pix_padrao?: string | null
          titulo?: string
          updated_at?: string
          video_teste_url?: string | null
        }
        Relationships: []
      }
      carrinhos_notificados: {
        Row: {
          aparelhos: number
          checkout_id: string
          criado_no_shopify: string | null
          nome: string | null
          notificado_em: string | null
          situacao: string
          total: number | null
        }
        ComputedFields: never
        Insert: {
          aparelhos?: number
          checkout_id: string
          criado_no_shopify?: string | null
          nome?: string | null
          notificado_em?: string | null
          situacao: string
          total?: number | null
        }
        Update: {
          aparelhos?: number
          checkout_id?: string
          criado_no_shopify?: string | null
          nome?: string | null
          notificado_em?: string | null
          situacao?: string
          total?: number | null
        }
        Relationships: []
      }
      cases_patola_config: {
        Row: {
          chave: string
          id: string
          updated_at: string
          valor: string | null
        }
        ComputedFields: never
        Insert: {
          chave: string
          id?: string
          updated_at?: string
          valor?: string | null
        }
        Update: {
          chave?: string
          id?: string
          updated_at?: string
          valor?: string | null
        }
        Relationships: []
      }
      cases_patola_modelos: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string | null
          horizontal_cm: number | null
          id: string
          imagem_url: string | null
          nome: string
          ordem: number
          updated_at: string
          vertical_cm: number | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          horizontal_cm?: number | null
          id?: string
          imagem_url?: string | null
          nome: string
          ordem?: number
          updated_at?: string
          vertical_cm?: number | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          horizontal_cm?: number | null
          id?: string
          imagem_url?: string | null
          nome?: string
          ordem?: number
          updated_at?: string
          vertical_cm?: number | null
        }
        Relationships: []
      }
      cases_patola_solicitacoes: {
        Row: {
          calibre: string | null
          created_at: string
          customizacoes: string | null
          fabricante: string | null
          foto_arma_url: string | null
          foto_carregador_url: string | null
          fotos_extras: NonNullable<Json>
          id: string
          modelo_arma: string | null
          nome: string
          observacoes: string | null
          status: string
          telefone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          calibre?: string | null
          created_at?: string
          customizacoes?: string | null
          fabricante?: string | null
          foto_arma_url?: string | null
          foto_carregador_url?: string | null
          fotos_extras?: NonNullable<Json>
          id?: string
          modelo_arma?: string | null
          nome: string
          observacoes?: string | null
          status?: string
          telefone?: string | null
          updated_at?: string
        }
        Update: {
          calibre?: string | null
          created_at?: string
          customizacoes?: string | null
          fabricante?: string | null
          foto_arma_url?: string | null
          foto_carregador_url?: string | null
          fotos_extras?: NonNullable<Json>
          id?: string
          modelo_arma?: string | null
          nome?: string
          observacoes?: string | null
          status?: string
          telefone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      catalogo_modelos: {
        Row: {
          apresentacao_venda: string | null
          area_util_corte: number | null
          aspect_ratio: string
          casos_uso: string[]
          categoria: string | null
          categorias: string[] | null
          comprimento_total: number | null
          created_at: string
          descricao_html: string | null
          descricao_html_en: string | null
          forma_enxoval: string[]
          garantia: string | null
          grupo_escada: string | null
          id: string
          imagem_modelo: string | null
          manutencao: string[] | null
          nivel_envolvimento: string[]
          nome_modelo: string
          nome_modelo_en: string | null
          ordem_catalogo: number
          porque_texto: string | null
          posicao_escada: string | null
          prazo_entrega: string | null
          preco_base: number
          pronta_entrega: boolean
          tipo_porte: string[]
          updated_at: string
          video_url: string | null
          visivel_catalogo: boolean
          visivel_internacional: boolean
          visivel_publico: boolean
          visivel_publico_internacional: boolean
          visivel_revendedor: boolean
          visivel_todas: boolean
        }
        ComputedFields: never
        Insert: {
          apresentacao_venda?: string | null
          area_util_corte?: number | null
          aspect_ratio?: string
          casos_uso?: string[]
          categoria?: string | null
          categorias?: string[] | null
          comprimento_total?: number | null
          created_at?: string
          descricao_html?: string | null
          descricao_html_en?: string | null
          forma_enxoval?: string[]
          garantia?: string | null
          grupo_escada?: string | null
          id?: string
          imagem_modelo?: string | null
          manutencao?: string[] | null
          nivel_envolvimento?: string[]
          nome_modelo: string
          nome_modelo_en?: string | null
          ordem_catalogo?: number
          porque_texto?: string | null
          posicao_escada?: string | null
          prazo_entrega?: string | null
          preco_base: number
          pronta_entrega?: boolean
          tipo_porte?: string[]
          updated_at?: string
          video_url?: string | null
          visivel_catalogo?: boolean
          visivel_internacional?: boolean
          visivel_publico?: boolean
          visivel_publico_internacional?: boolean
          visivel_revendedor?: boolean
          visivel_todas?: boolean
        }
        Update: {
          apresentacao_venda?: string | null
          area_util_corte?: number | null
          aspect_ratio?: string
          casos_uso?: string[]
          categoria?: string | null
          categorias?: string[] | null
          comprimento_total?: number | null
          created_at?: string
          descricao_html?: string | null
          descricao_html_en?: string | null
          forma_enxoval?: string[]
          garantia?: string | null
          grupo_escada?: string | null
          id?: string
          imagem_modelo?: string | null
          manutencao?: string[] | null
          nivel_envolvimento?: string[]
          nome_modelo?: string
          nome_modelo_en?: string | null
          ordem_catalogo?: number
          porque_texto?: string | null
          posicao_escada?: string | null
          prazo_entrega?: string | null
          preco_base?: number
          pronta_entrega?: boolean
          tipo_porte?: string[]
          updated_at?: string
          video_url?: string | null
          visivel_catalogo?: boolean
          visivel_internacional?: boolean
          visivel_publico?: boolean
          visivel_publico_internacional?: boolean
          visivel_revendedor?: boolean
          visivel_todas?: boolean
        }
        Relationships: []
      }
      categorias_catalogo_visiveis: {
        Row: {
          capa_url: string | null
          categoria: string
          categoria_pai_id: string | null
          created_at: string
          frase_curta: string | null
          icone: string
          id: string
          mostrar_seletor: boolean
          nome_en: string | null
          ordem: number
          ordem_seletor: number | null
          visivel: boolean
          visivel_kit: boolean
          visivel_todas: boolean
        }
        ComputedFields: never
        Insert: {
          capa_url?: string | null
          categoria: string
          categoria_pai_id?: string | null
          created_at?: string
          frase_curta?: string | null
          icone?: string
          id?: string
          mostrar_seletor?: boolean
          nome_en?: string | null
          ordem?: number
          ordem_seletor?: number | null
          visivel?: boolean
          visivel_kit?: boolean
          visivel_todas?: boolean
        }
        Update: {
          capa_url?: string | null
          categoria?: string
          categoria_pai_id?: string | null
          created_at?: string
          frase_curta?: string | null
          icone?: string
          id?: string
          mostrar_seletor?: boolean
          nome_en?: string | null
          ordem?: number
          ordem_seletor?: number | null
          visivel?: boolean
          visivel_kit?: boolean
          visivel_todas?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "categorias_catalogo_visiveis_categoria_pai_id_fkey"
            columns: ["categoria_pai_id"]
            isOneToOne: false
            referencedRelation: "categorias_catalogo_visiveis"
            referencedColumns: ["id"]
          },
        ]
      }
      certificados: {
        Row: {
          arquivo_gerado: boolean | null
          arquivo_gravado: boolean | null
          categoria: string | null
          created_at: string | null
          data_emissao: string | null
          id: string
          modelo: string
          nome_proprietario: string
          numero: number
          observacoes: string | null
          pedido_item_id: string | null
        }
        ComputedFields: never
        Insert: {
          arquivo_gerado?: boolean | null
          arquivo_gravado?: boolean | null
          categoria?: string | null
          created_at?: string | null
          data_emissao?: string | null
          id?: string
          modelo: string
          nome_proprietario: string
          numero: number
          observacoes?: string | null
          pedido_item_id?: string | null
        }
        Update: {
          arquivo_gerado?: boolean | null
          arquivo_gravado?: boolean | null
          categoria?: string | null
          created_at?: string | null
          data_emissao?: string | null
          id?: string
          modelo?: string
          nome_proprietario?: string
          numero?: number
          observacoes?: string | null
          pedido_item_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "certificados_pedido_item_id_fkey"
            columns: ["pedido_item_id"]
            isOneToOne: false
            referencedRelation: "pedido_itens"
            referencedColumns: ["id"]
          },
        ]
      }
      checkouts_abandonados_contatos: {
        Row: {
          checkout_id: string
          contatado_em: string | null
          contatado_por: string | null
          created_at: string
          id: string
          observacoes: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          checkout_id: string
          contatado_em?: string | null
          contatado_por?: string | null
          created_at?: string
          id?: string
          observacoes?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          checkout_id?: string
          contatado_em?: string | null
          contatado_por?: string | null
          created_at?: string
          id?: string
          observacoes?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      checkouts_abandonados_templates: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          mensagem: string
          nome: string
          ordem: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          mensagem: string
          nome: string
          ordem?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          mensagem?: string
          nome?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: []
      }
      clientes_metricas: {
        Row: {
          atualizado_em: string
          canais: string[]
          cidade: string | null
          contato_bling_id: number
          documento: string | null
          email: string | null
          nome: string | null
          primeiro_pedido_em: string | null
          produtos: string[]
          qtd_pedidos: number
          telefone_whatsapp: string | null
          ticket_medio: number
          tipo_pessoa: string | null
          total_gasto: number
          uf: string | null
          ultimo_pedido_em: string | null
          whatsapp_valido: boolean
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          canais?: string[]
          cidade?: string | null
          contato_bling_id: number
          documento?: string | null
          email?: string | null
          nome?: string | null
          primeiro_pedido_em?: string | null
          produtos?: string[]
          qtd_pedidos?: number
          telefone_whatsapp?: string | null
          ticket_medio?: number
          tipo_pessoa?: string | null
          total_gasto?: number
          uf?: string | null
          ultimo_pedido_em?: string | null
          whatsapp_valido?: boolean
        }
        Update: {
          atualizado_em?: string
          canais?: string[]
          cidade?: string | null
          contato_bling_id?: number
          documento?: string | null
          email?: string | null
          nome?: string | null
          primeiro_pedido_em?: string | null
          produtos?: string[]
          qtd_pedidos?: number
          telefone_whatsapp?: string | null
          ticket_medio?: number
          tipo_pessoa?: string | null
          total_gasto?: number
          uf?: string | null
          ultimo_pedido_em?: string | null
          whatsapp_valido?: boolean
        }
        Relationships: []
      }
      clientes_produtos: {
        Row: {
          contato_bling_id: number
          produto_normalizado: string
          produto_original: string | null
          qtd_total: number
          ultima_compra_em: string | null
          valor_total: number
        }
        ComputedFields: never
        Insert: {
          contato_bling_id: number
          produto_normalizado: string
          produto_original?: string | null
          qtd_total?: number
          ultima_compra_em?: string | null
          valor_total?: number
        }
        Update: {
          contato_bling_id?: number
          produto_normalizado?: string
          produto_original?: string | null
          qtd_total?: number
          ultima_compra_em?: string | null
          valor_total?: number
        }
        Relationships: []
      }
      config_expedicao: {
        Row: {
          chave: string
          updated_at: string
          valor: string | null
        }
        ComputedFields: never
        Insert: {
          chave: string
          updated_at?: string
          valor?: string | null
        }
        Update: {
          chave?: string
          updated_at?: string
          valor?: string | null
        }
        Relationships: []
      }
      config_internacional: {
        Row: {
          chave: string
          created_at: string
          id: string
          updated_at: string
          valor: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          created_at?: string
          id?: string
          updated_at?: string
          valor: string
        }
        Update: {
          chave?: string
          created_at?: string
          id?: string
          updated_at?: string
          valor?: string
        }
        Relationships: []
      }
      config_publico_internacional: {
        Row: {
          chave: string
          created_at: string
          id: string
          updated_at: string
          valor: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          created_at?: string
          id?: string
          updated_at?: string
          valor: string
        }
        Update: {
          chave?: string
          created_at?: string
          id?: string
          updated_at?: string
          valor?: string
        }
        Relationships: []
      }
      config_revendedor: {
        Row: {
          chave: string
          created_at: string
          id: string
          updated_at: string
          valor: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          created_at?: string
          id?: string
          updated_at?: string
          valor: string
        }
        Update: {
          chave?: string
          created_at?: string
          id?: string
          updated_at?: string
          valor?: string
        }
        Relationships: []
      }
      config_servidor: {
        Row: {
          chave: string
          created_at: string
          valor: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          created_at?: string
          valor: string
        }
        Update: {
          chave?: string
          created_at?: string
          valor?: string
        }
        Relationships: []
      }
      configuracoes_catalogo: {
        Row: {
          chave: string
          created_at: string
          id: string
          updated_at: string
          valor: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          created_at?: string
          id?: string
          updated_at?: string
          valor: string
        }
        Update: {
          chave?: string
          created_at?: string
          id?: string
          updated_at?: string
          valor?: string
        }
        Relationships: []
      }
      contatos_whatsapp_log: {
        Row: {
          enviado_em: string
          enviado_por: string | null
          id: string
          origem: string
          telefone: string
        }
        ComputedFields: never
        Insert: {
          enviado_em?: string
          enviado_por?: string | null
          id?: string
          origem: string
          telefone: string
        }
        Update: {
          enviado_em?: string
          enviado_por?: string | null
          id?: string
          origem?: string
          telefone?: string
        }
        Relationships: []
      }
      equipe_expedicao: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome?: string
        }
        Relationships: []
      }
      expedicao: {
        Row: {
          brindes: string | null
          cep_destino: string | null
          codigo_rastreio: string | null
          created_at: string | null
          data_entrega: string | null
          data_mesa: string | null
          data_postagem: string | null
          endereco_completo: string | null
          espuma_cortada: boolean | null
          id: string
          nome_destinatario: string | null
          observacoes: string | null
          pedido_id: string | null
          prazo_previsto: string | null
          status: string | null
          tipo_caixa: string | null
          transportadora: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          brindes?: string | null
          cep_destino?: string | null
          codigo_rastreio?: string | null
          created_at?: string | null
          data_entrega?: string | null
          data_mesa?: string | null
          data_postagem?: string | null
          endereco_completo?: string | null
          espuma_cortada?: boolean | null
          id?: string
          nome_destinatario?: string | null
          observacoes?: string | null
          pedido_id?: string | null
          prazo_previsto?: string | null
          status?: string | null
          tipo_caixa?: string | null
          transportadora?: string | null
          updated_at?: string | null
        }
        Update: {
          brindes?: string | null
          cep_destino?: string | null
          codigo_rastreio?: string | null
          created_at?: string | null
          data_entrega?: string | null
          data_mesa?: string | null
          data_postagem?: string | null
          endereco_completo?: string | null
          espuma_cortada?: boolean | null
          id?: string
          nome_destinatario?: string | null
          observacoes?: string | null
          pedido_id?: string | null
          prazo_previsto?: string | null
          status?: string | null
          tipo_caixa?: string | null
          transportadora?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expedicao_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: true
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
        ]
      }
      feriados: {
        Row: {
          data: string
          descricao: string | null
        }
        ComputedFields: never
        Insert: {
          data: string
          descricao?: string | null
        }
        Update: {
          data?: string
          descricao?: string | null
        }
        Relationships: []
      }
      financeiro_recebimentos: {
        Row: {
          created_at: string | null
          data_recebimento: string | null
          data_vencimento: string | null
          forma_pagamento: string | null
          id: string
          parcela: number | null
          pedido_id: string | null
          status: string | null
          total_parcelas: number | null
          valor: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          data_recebimento?: string | null
          data_vencimento?: string | null
          forma_pagamento?: string | null
          id?: string
          parcela?: number | null
          pedido_id?: string | null
          status?: string | null
          total_parcelas?: number | null
          valor?: number | null
        }
        Update: {
          created_at?: string | null
          data_recebimento?: string | null
          data_vencimento?: string | null
          forma_pagamento?: string | null
          id?: string
          parcela?: number | null
          pedido_id?: string | null
          status?: string | null
          total_parcelas?: number | null
          valor?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_recebimentos_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
        ]
      }
      imagens_album: {
        Row: {
          album_id: string
          created_at: string
          id: string
          legenda: string | null
          nome_arquivo: string
          ordem: number
          url: string
        }
        ComputedFields: never
        Insert: {
          album_id: string
          created_at?: string
          id?: string
          legenda?: string | null
          nome_arquivo: string
          ordem?: number
          url: string
        }
        Update: {
          album_id?: string
          created_at?: string
          id?: string
          legenda?: string | null
          nome_arquivo?: string
          ordem?: number
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "imagens_album_album_id_fkey"
            columns: ["album_id"]
            isOneToOne: false
            referencedRelation: "albuns_midia"
            referencedColumns: ["id"]
          },
        ]
      }
      info_etapas_customizacao: {
        Row: {
          conteudo: string | null
          cor_botao: string | null
          created_at: string
          etapa_key: string
          id: string
          imagem_url: string | null
          label_botao: string | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          conteudo?: string | null
          cor_botao?: string | null
          created_at?: string
          etapa_key: string
          id?: string
          imagem_url?: string | null
          label_botao?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          conteudo?: string | null
          cor_botao?: string | null
          created_at?: string
          etapa_key?: string
          id?: string
          imagem_url?: string | null
          label_botao?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      international_catalog_config: {
        Row: {
          available_currencies: string[]
          available_languages: string[]
          banner_content: string | null
          base_currency: string
          contact_email: string | null
          contact_whatsapp: string | null
          created_at: string
          default_currency: string
          default_language: string
          exchange_mode: string
          id: string
          manual_rates: NonNullable<Json>
          manual_rates_updated_at: string | null
          margin_percent: number
          show_banner: boolean
          show_currency_selector: boolean
          show_language_selector: boolean
          show_logo: boolean
          show_prices: boolean
          show_stock: boolean
          updated_at: string
          visible_product_ids: string[]
        }
        ComputedFields: never
        Insert: {
          available_currencies?: string[]
          available_languages?: string[]
          banner_content?: string | null
          base_currency?: string
          contact_email?: string | null
          contact_whatsapp?: string | null
          created_at?: string
          default_currency?: string
          default_language?: string
          exchange_mode?: string
          id?: string
          manual_rates?: NonNullable<Json>
          manual_rates_updated_at?: string | null
          margin_percent?: number
          show_banner?: boolean
          show_currency_selector?: boolean
          show_language_selector?: boolean
          show_logo?: boolean
          show_prices?: boolean
          show_stock?: boolean
          updated_at?: string
          visible_product_ids?: string[]
        }
        Update: {
          available_currencies?: string[]
          available_languages?: string[]
          banner_content?: string | null
          base_currency?: string
          contact_email?: string | null
          contact_whatsapp?: string | null
          created_at?: string
          default_currency?: string
          default_language?: string
          exchange_mode?: string
          id?: string
          manual_rates?: NonNullable<Json>
          manual_rates_updated_at?: string | null
          margin_percent?: number
          show_banner?: boolean
          show_currency_selector?: boolean
          show_language_selector?: boolean
          show_logo?: boolean
          show_prices?: boolean
          show_stock?: boolean
          updated_at?: string
          visible_product_ids?: string[]
        }
        Relationships: []
      }
      kit_laminas_combos: {
        Row: {
          ativo: boolean
          created_at: string
          desconto_percentual: number
          descricao: string | null
          id: string
          imagem_url: string | null
          modelo_ids: string[]
          nome: string
          ordem: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          desconto_percentual?: number
          descricao?: string | null
          id?: string
          imagem_url?: string | null
          modelo_ids?: string[]
          nome: string
          ordem?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          desconto_percentual?: number
          descricao?: string | null
          id?: string
          imagem_url?: string | null
          modelo_ids?: string[]
          nome?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: []
      }
      kit_laminas_config: {
        Row: {
          chave: string
          created_at: string
          id: string
          updated_at: string
          valor: string | null
        }
        ComputedFields: never
        Insert: {
          chave: string
          created_at?: string
          id?: string
          updated_at?: string
          valor?: string | null
        }
        Update: {
          chave?: string
          created_at?: string
          id?: string
          updated_at?: string
          valor?: string | null
        }
        Relationships: []
      }
      knives: {
        Row: {
          created_at: string
          id: string
          name: string
          video_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          video_url: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          video_url?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          created_at: string
          email: string | null
          id: string
          nome: string
          observacao: string | null
          origem: string | null
          situacao: string
          telefone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          nome: string
          observacao?: string | null
          origem?: string | null
          situacao?: string
          telefone: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          nome?: string
          observacao?: string | null
          origem?: string | null
          situacao?: string
          telefone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      lotes: {
        Row: {
          capacidade_max: number | null
          created_at: string | null
          data_exportacao: string | null
          exportado_sheets: boolean | null
          id: string
          lote_id_semana: string | null
          numero_lote: number
          prazo_envio: string | null
          status: string | null
          total_pedidos: number | null
        }
        ComputedFields: never
        Insert: {
          capacidade_max?: number | null
          created_at?: string | null
          data_exportacao?: string | null
          exportado_sheets?: boolean | null
          id?: string
          lote_id_semana?: string | null
          numero_lote: number
          prazo_envio?: string | null
          status?: string | null
          total_pedidos?: number | null
        }
        Update: {
          capacidade_max?: number | null
          created_at?: string | null
          data_exportacao?: string | null
          exportado_sheets?: boolean | null
          id?: string
          lote_id_semana?: string | null
          numero_lote?: number
          prazo_envio?: string | null
          status?: string | null
          total_pedidos?: number | null
        }
        Relationships: []
      }
      margem_internacional_produto: {
        Row: {
          created_at: string
          id: string
          margem_percentual: number
          modelo_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          margem_percentual: number
          modelo_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          margem_percentual?: number
          modelo_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      margem_publico_internacional: {
        Row: {
          created_at: string
          id: string
          margem_percentual: number
          modelo_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          margem_percentual?: number
          modelo_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          margem_percentual?: number
          modelo_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      margem_revendedor_produto: {
        Row: {
          created_at: string
          id: string
          margem_percentual: number
          modelo_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          margem_percentual: number
          modelo_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          margem_percentual?: number
          modelo_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "margem_revendedor_produto_modelo_id_fkey"
            columns: ["modelo_id"]
            isOneToOne: true
            referencedRelation: "catalogo_modelos"
            referencedColumns: ["id"]
          },
        ]
      }
      mensagens_padrao: {
        Row: {
          categoria: string
          conteudo: string
          created_at: string
          id: string
          titulo: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          categoria?: string
          conteudo: string
          created_at?: string
          id?: string
          titulo: string
          updated_at?: string
          user_id: string
        }
        Update: {
          categoria?: string
          conteudo?: string
          created_at?: string
          id?: string
          titulo?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      midias_catalogo: {
        Row: {
          created_at: string
          id: string
          modelo_id: string
          nome_arquivo: string
          updated_at: string
          url: string
          visivel_catalogo: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          modelo_id: string
          nome_arquivo: string
          updated_at?: string
          url: string
          visivel_catalogo?: boolean
        }
        Update: {
          created_at?: string
          id?: string
          modelo_id?: string
          nome_arquivo?: string
          updated_at?: string
          url?: string
          visivel_catalogo?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "midias_catalogo_modelo_id_fkey"
            columns: ["modelo_id"]
            isOneToOne: false
            referencedRelation: "catalogo_modelos"
            referencedColumns: ["id"]
          },
        ]
      }
      midias_info_etapas: {
        Row: {
          created_at: string
          etapa_key: string
          id: string
          nome_arquivo: string
          ordem: number
          tipo: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          etapa_key: string
          id?: string
          nome_arquivo: string
          ordem?: number
          tipo: string
          url: string
        }
        Update: {
          created_at?: string
          etapa_key?: string
          id?: string
          nome_arquivo?: string
          ordem?: number
          tipo?: string
          url?: string
        }
        Relationships: []
      }
      modelos: {
        Row: {
          categoria: string | null
          categorias: string[] | null
          created_at: string
          id: string
          imagem_modelo: string | null
          nome_modelo: string
          preco_base: number
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          categoria?: string | null
          categorias?: string[] | null
          created_at?: string
          id?: string
          imagem_modelo?: string | null
          nome_modelo: string
          preco_base: number
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          categoria?: string | null
          categorias?: string[] | null
          created_at?: string
          id?: string
          imagem_modelo?: string | null
          nome_modelo?: string
          preco_base?: number
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      modelos_base: {
        Row: {
          apresentacao_venda: string | null
          categoria: string | null
          created_at: string
          id: string
          imagem_modelo: string | null
          nome_modelo: string
          preco_base: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          apresentacao_venda?: string | null
          categoria?: string | null
          created_at?: string
          id?: string
          imagem_modelo?: string | null
          nome_modelo: string
          preco_base: number
          updated_at?: string
        }
        Update: {
          apresentacao_venda?: string | null
          categoria?: string | null
          created_at?: string
          id?: string
          imagem_modelo?: string | null
          nome_modelo?: string
          preco_base?: number
          updated_at?: string
        }
        Relationships: []
      }
      ofertas: {
        Row: {
          ativo: boolean
          bordao_modal: string | null
          condicoes: string | null
          created_at: string
          descricao: string | null
          etiqueta: string | null
          id: string
          imagens: string[]
          link_produto: string | null
          midias: NonNullable<Json>
          ordem: number
          selos: string[]
          texto_parcelamento: string | null
          texto_pix: string | null
          titulo: string
          valor: number | null
          valor_de: number | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          bordao_modal?: string | null
          condicoes?: string | null
          created_at?: string
          descricao?: string | null
          etiqueta?: string | null
          id?: string
          imagens?: string[]
          link_produto?: string | null
          midias?: NonNullable<Json>
          ordem?: number
          selos?: string[]
          texto_parcelamento?: string | null
          texto_pix?: string | null
          titulo: string
          valor?: number | null
          valor_de?: number | null
        }
        Update: {
          ativo?: boolean
          bordao_modal?: string | null
          condicoes?: string | null
          created_at?: string
          descricao?: string | null
          etiqueta?: string | null
          id?: string
          imagens?: string[]
          link_produto?: string | null
          midias?: NonNullable<Json>
          ordem?: number
          selos?: string[]
          texto_parcelamento?: string | null
          texto_pix?: string | null
          titulo?: string
          valor?: number | null
          valor_de?: number | null
        }
        Relationships: []
      }
      opcoes_componentes: {
        Row: {
          created_at: string
          id: string
          nome_opcao: string
          preco_adicional: number
          tipo_opcao: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nome_opcao: string
          preco_adicional: number
          tipo_opcao: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          nome_opcao?: string
          preco_adicional?: number
          tipo_opcao?: string
          updated_at?: string
        }
        Relationships: []
      }
      ordem_categoria_internacional: {
        Row: {
          categoria_id: string
          created_at: string
          id: string
          modelo_id: string
          ordem: number
        }
        ComputedFields: never
        Insert: {
          categoria_id: string
          created_at?: string
          id?: string
          modelo_id: string
          ordem?: number
        }
        Update: {
          categoria_id?: string
          created_at?: string
          id?: string
          modelo_id?: string
          ordem?: number
        }
        Relationships: []
      }
      ordem_categoria_modelos: {
        Row: {
          categoria_id: string
          created_at: string
          id: string
          modelo_id: string
          ordem: number
        }
        ComputedFields: never
        Insert: {
          categoria_id: string
          created_at?: string
          id?: string
          modelo_id: string
          ordem?: number
        }
        Update: {
          categoria_id?: string
          created_at?: string
          id?: string
          modelo_id?: string
          ordem?: number
        }
        Relationships: [
          {
            foreignKeyName: "ordem_categoria_modelos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categorias_catalogo_visiveis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordem_categoria_modelos_modelo_id_fkey"
            columns: ["modelo_id"]
            isOneToOne: false
            referencedRelation: "catalogo_modelos"
            referencedColumns: ["id"]
          },
        ]
      }
      ordem_categoria_publico_internacional: {
        Row: {
          categoria_id: string
          created_at: string
          id: string
          modelo_id: string
          ordem: number
        }
        ComputedFields: never
        Insert: {
          categoria_id: string
          created_at?: string
          id?: string
          modelo_id: string
          ordem?: number
        }
        Update: {
          categoria_id?: string
          created_at?: string
          id?: string
          modelo_id?: string
          ordem?: number
        }
        Relationships: []
      }
      ordem_categoria_revendedor: {
        Row: {
          categoria_id: string
          created_at: string
          id: string
          modelo_id: string
          ordem: number
        }
        ComputedFields: never
        Insert: {
          categoria_id: string
          created_at?: string
          id?: string
          modelo_id: string
          ordem?: number
        }
        Update: {
          categoria_id?: string
          created_at?: string
          id?: string
          modelo_id?: string
          ordem?: number
        }
        Relationships: [
          {
            foreignKeyName: "ordem_categoria_revendedor_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categorias_catalogo_visiveis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordem_categoria_revendedor_modelo_id_fkey"
            columns: ["modelo_id"]
            isOneToOne: false
            referencedRelation: "catalogo_modelos"
            referencedColumns: ["id"]
          },
        ]
      }
      paginas_venda_config: {
        Row: {
          conteudo: NonNullable<Json>
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          conteudo?: NonNullable<Json>
          slug: string
          updated_at?: string
        }
        Update: {
          conteudo?: NonNullable<Json>
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      parcelamento_orcamentos: {
        Row: {
          ativo: boolean
          created_at: string
          created_by: string | null
          descricao: string
          id: string
          observacao: string | null
          parcelas_max: number
          parcelas_sem_juros_max: number
          slug: string
          updated_at: string
          valor: number
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          descricao: string
          id?: string
          observacao?: string | null
          parcelas_max?: number
          parcelas_sem_juros_max?: number
          slug: string
          updated_at?: string
          valor: number
          whatsapp?: string | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          created_by?: string | null
          descricao?: string
          id?: string
          observacao?: string | null
          parcelas_max?: number
          parcelas_sem_juros_max?: number
          slug?: string
          updated_at?: string
          valor?: number
          whatsapp?: string | null
        }
        Relationships: []
      }
      parcelamento_taxas: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          ordem: number
          parcelas: number
          rotulo: string | null
          taxa_percentual: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          ordem?: number
          parcelas: number
          rotulo?: string | null
          taxa_percentual?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          ordem?: number
          parcelas?: number
          rotulo?: string | null
          taxa_percentual?: number
          updated_at?: string
        }
        Relationships: []
      }
      pedido_comentarios: {
        Row: {
          autor_id: string | null
          autor_nome: string
          created_at: string
          id: string
          pedido_id: string
          texto: string
        }
        ComputedFields: never
        Insert: {
          autor_id?: string | null
          autor_nome: string
          created_at?: string
          id?: string
          pedido_id: string
          texto: string
        }
        Update: {
          autor_id?: string | null
          autor_nome?: string
          created_at?: string
          id?: string
          pedido_id?: string
          texto?: string
        }
        Relationships: [
          {
            foreignKeyName: "pedido_comentarios_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedido_comentarios_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
        ]
      }
      pedido_itens: {
        Row: {
          acabamento: string | null
          aco: string | null
          bainha: string | null
          brute_forge: boolean | null
          certificado_id: string | null
          cor_bainha: string | null
          created_at: string | null
          dragon_scale: boolean | null
          embalagem_item: string | null
          empunhadura: string | null
          id: string
          modelo: string | null
          observacoes_item: string | null
          pedido_id: string | null
          posicao_laser: string | null
          preco_unitario: number | null
          quantidade: number | null
          status_bainha: string | null
          status_empunhadura: string | null
          status_lamina: string | null
          status_laser: string | null
          texto_laser: string | null
        }
        ComputedFields: never
        Insert: {
          acabamento?: string | null
          aco?: string | null
          bainha?: string | null
          brute_forge?: boolean | null
          certificado_id?: string | null
          cor_bainha?: string | null
          created_at?: string | null
          dragon_scale?: boolean | null
          embalagem_item?: string | null
          empunhadura?: string | null
          id?: string
          modelo?: string | null
          observacoes_item?: string | null
          pedido_id?: string | null
          posicao_laser?: string | null
          preco_unitario?: number | null
          quantidade?: number | null
          status_bainha?: string | null
          status_empunhadura?: string | null
          status_lamina?: string | null
          status_laser?: string | null
          texto_laser?: string | null
        }
        Update: {
          acabamento?: string | null
          aco?: string | null
          bainha?: string | null
          brute_forge?: boolean | null
          certificado_id?: string | null
          cor_bainha?: string | null
          created_at?: string | null
          dragon_scale?: boolean | null
          embalagem_item?: string | null
          empunhadura?: string | null
          id?: string
          modelo?: string | null
          observacoes_item?: string | null
          pedido_id?: string | null
          posicao_laser?: string | null
          preco_unitario?: number | null
          quantidade?: number | null
          status_bainha?: string | null
          status_empunhadura?: string | null
          status_lamina?: string | null
          status_laser?: string | null
          texto_laser?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pedido_itens_certificado_id_fkey"
            columns: ["certificado_id"]
            isOneToOne: false
            referencedRelation: "certificados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedido_itens_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
        ]
      }
      pedidos: {
        Row: {
          aprovado_em: string | null
          aprovado_por: string | null
          bling_contato_id: number | null
          bling_nfe_id: number | null
          bling_pedido_id: number | null
          bloqueado_expedicao: boolean | null
          brindes: string | null
          canal: string | null
          cliente_bairro: string | null
          cliente_celular: string | null
          cliente_cep: string | null
          cliente_cidade: string | null
          cliente_complemento: string | null
          cliente_cpf: string | null
          cliente_email: string | null
          cliente_endereco: string | null
          cliente_estado: string | null
          cliente_nascimento: string | null
          cliente_nome: string
          cliente_numero: string | null
          created_at: string | null
          cupom: string | null
          desconto: number | null
          embalagem: string | null
          forma_pagamento: string | null
          id: string
          lote_id: string | null
          motivo_bloqueio: string | null
          nome_certificado: string | null
          numero_pedido: string
          observacao: string | null
          prazo_entrega: string | null
          shopify_order_id: number | null
          shopify_order_name: string | null
          status: string | null
          updated_at: string | null
          valor_total: number | null
          vendedor_id: string | null
        }
        ComputedFields: never
        Insert: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          bling_contato_id?: number | null
          bling_nfe_id?: number | null
          bling_pedido_id?: number | null
          bloqueado_expedicao?: boolean | null
          brindes?: string | null
          canal?: string | null
          cliente_bairro?: string | null
          cliente_celular?: string | null
          cliente_cep?: string | null
          cliente_cidade?: string | null
          cliente_complemento?: string | null
          cliente_cpf?: string | null
          cliente_email?: string | null
          cliente_endereco?: string | null
          cliente_estado?: string | null
          cliente_nascimento?: string | null
          cliente_nome: string
          cliente_numero?: string | null
          created_at?: string | null
          cupom?: string | null
          desconto?: number | null
          embalagem?: string | null
          forma_pagamento?: string | null
          id?: string
          lote_id?: string | null
          motivo_bloqueio?: string | null
          nome_certificado?: string | null
          numero_pedido: string
          observacao?: string | null
          prazo_entrega?: string | null
          shopify_order_id?: number | null
          shopify_order_name?: string | null
          status?: string | null
          updated_at?: string | null
          valor_total?: number | null
          vendedor_id?: string | null
        }
        Update: {
          aprovado_em?: string | null
          aprovado_por?: string | null
          bling_contato_id?: number | null
          bling_nfe_id?: number | null
          bling_pedido_id?: number | null
          bloqueado_expedicao?: boolean | null
          brindes?: string | null
          canal?: string | null
          cliente_bairro?: string | null
          cliente_celular?: string | null
          cliente_cep?: string | null
          cliente_cidade?: string | null
          cliente_complemento?: string | null
          cliente_cpf?: string | null
          cliente_email?: string | null
          cliente_endereco?: string | null
          cliente_estado?: string | null
          cliente_nascimento?: string | null
          cliente_nome?: string
          cliente_numero?: string | null
          created_at?: string | null
          cupom?: string | null
          desconto?: number | null
          embalagem?: string | null
          forma_pagamento?: string | null
          id?: string
          lote_id?: string | null
          motivo_bloqueio?: string | null
          nome_certificado?: string | null
          numero_pedido?: string
          observacao?: string | null
          prazo_entrega?: string | null
          shopify_order_id?: number | null
          shopify_order_name?: string | null
          status?: string | null
          updated_at?: string | null
          valor_total?: number | null
          vendedor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_aprovado_por_fkey"
            columns: ["aprovado_por"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_lote_id_fkey"
            columns: ["lote_id"]
            isOneToOne: false
            referencedRelation: "lotes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      pedidos_lancados_planilha: {
        Row: {
          created_at: string
          id: string
          marcado_por: string | null
          shopify_order_id: string
          shopify_order_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          marcado_por?: string | null
          shopify_order_id: string
          shopify_order_name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          marcado_por?: string | null
          shopify_order_id?: string
          shopify_order_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      pedidos_pronta_entrega: {
        Row: {
          bling_pedido_id: string | null
          case_pronta: boolean
          case_pronta_em: string | null
          certificado_pronto: boolean
          certificado_pronto_em: string | null
          certificados: string[]
          classificacao: string
          cliente_nome: string | null
          cliente_telefone: string | null
          created_at: string
          data_pagamento: string | null
          detalhes: Json | null
          embalagens: string[]
          enviado_em: string | null
          enviado_por: string | null
          id: string
          itens: NonNullable<Json>
          modo_envio: string | null
          observacao: string | null
          observacao_pedido: string | null
          origem: string
          pedido_numero: string
          prazo_limite: string | null
          rastreio: string | null
          rastreio_buscado_em: string | null
          rastreio_origem: string | null
          rastreio_servico: string | null
          shopify_order_id: string | null
          status: string
          synced_at: string | null
          vendedor: string | null
          visualizado: boolean
          visualizado_em: string | null
        }
        ComputedFields: never
        Insert: {
          bling_pedido_id?: string | null
          case_pronta?: boolean
          case_pronta_em?: string | null
          certificado_pronto?: boolean
          certificado_pronto_em?: string | null
          certificados?: string[]
          classificacao?: string
          cliente_nome?: string | null
          cliente_telefone?: string | null
          created_at?: string
          data_pagamento?: string | null
          detalhes?: Json | null
          embalagens?: string[]
          enviado_em?: string | null
          enviado_por?: string | null
          id?: string
          itens?: NonNullable<Json>
          modo_envio?: string | null
          observacao?: string | null
          observacao_pedido?: string | null
          origem?: string
          pedido_numero: string
          prazo_limite?: string | null
          rastreio?: string | null
          rastreio_buscado_em?: string | null
          rastreio_origem?: string | null
          rastreio_servico?: string | null
          shopify_order_id?: string | null
          status?: string
          synced_at?: string | null
          vendedor?: string | null
          visualizado?: boolean
          visualizado_em?: string | null
        }
        Update: {
          bling_pedido_id?: string | null
          case_pronta?: boolean
          case_pronta_em?: string | null
          certificado_pronto?: boolean
          certificado_pronto_em?: string | null
          certificados?: string[]
          classificacao?: string
          cliente_nome?: string | null
          cliente_telefone?: string | null
          created_at?: string
          data_pagamento?: string | null
          detalhes?: Json | null
          embalagens?: string[]
          enviado_em?: string | null
          enviado_por?: string | null
          id?: string
          itens?: NonNullable<Json>
          modo_envio?: string | null
          observacao?: string | null
          observacao_pedido?: string | null
          origem?: string
          pedido_numero?: string
          prazo_limite?: string | null
          rastreio?: string | null
          rastreio_buscado_em?: string | null
          rastreio_origem?: string | null
          rastreio_servico?: string | null
          shopify_order_id?: string | null
          status?: string
          synced_at?: string | null
          vendedor?: string | null
          visualizado?: boolean
          visualizado_em?: string | null
        }
        Relationships: []
      }
      preview_config: {
        Row: {
          created_at: string
          dorso_color: string
          dorso_font_family: string
          dorso_font_size: number
          dorso_letter_spacing: number
          dorso_rotation: number
          dorso_x: number
          dorso_y: number
          id: string
          imagem_preview: string | null
          lateral_color: string
          lateral_font_family: string
          lateral_font_size: number
          lateral_letter_spacing: number
          lateral_rotation: number
          lateral_x: number
          lateral_y: number
          logo_height: number
          logo_width: number
          logo_x: number
          logo_y: number
          modelo_id: string
          updated_at: string
          viewbox_height: number
          viewbox_width: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dorso_color?: string
          dorso_font_family?: string
          dorso_font_size?: number
          dorso_letter_spacing?: number
          dorso_rotation?: number
          dorso_x?: number
          dorso_y?: number
          id?: string
          imagem_preview?: string | null
          lateral_color?: string
          lateral_font_family?: string
          lateral_font_size?: number
          lateral_letter_spacing?: number
          lateral_rotation?: number
          lateral_x?: number
          lateral_y?: number
          logo_height?: number
          logo_width?: number
          logo_x?: number
          logo_y?: number
          modelo_id: string
          updated_at?: string
          viewbox_height?: number
          viewbox_width?: number
        }
        Update: {
          created_at?: string
          dorso_color?: string
          dorso_font_family?: string
          dorso_font_size?: number
          dorso_letter_spacing?: number
          dorso_rotation?: number
          dorso_x?: number
          dorso_y?: number
          id?: string
          imagem_preview?: string | null
          lateral_color?: string
          lateral_font_family?: string
          lateral_font_size?: number
          lateral_letter_spacing?: number
          lateral_rotation?: number
          lateral_x?: number
          lateral_y?: number
          logo_height?: number
          logo_width?: number
          logo_x?: number
          logo_y?: number
          modelo_id?: string
          updated_at?: string
          viewbox_height?: number
          viewbox_width?: number
        }
        Relationships: [
          {
            foreignKeyName: "preview_config_modelo_id_fkey"
            columns: ["modelo_id"]
            isOneToOne: true
            referencedRelation: "modelos"
            referencedColumns: ["id"]
          },
        ]
      }
      produtos_adicionais: {
        Row: {
          created_at: string
          id: string
          nome_produto: string
          preco_unitario: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nome_produto: string
          preco_unitario: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          nome_produto?: string
          preco_unitario?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          cargo: string
          created_at: string
          id: string
          nome_vendedor: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cargo: string
          created_at?: string
          id?: string
          nome_vendedor: string
          user_id: string
        }
        Update: {
          cargo?: string
          created_at?: string
          id?: string
          nome_vendedor?: string
          user_id?: string
        }
        Relationships: []
      }
      push_aparelhos: {
        Row: {
          ativo: boolean
          auth: string
          created_at: string | null
          endpoint: string
          falhas: number
          id: string
          nome: string
          p256dh: string
          plataforma: string | null
          tipos: string[]
          ultimo_envio_em: string | null
          ultimo_erro: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          auth: string
          created_at?: string | null
          endpoint: string
          falhas?: number
          id?: string
          nome: string
          p256dh: string
          plataforma?: string | null
          tipos?: string[]
          ultimo_envio_em?: string | null
          ultimo_erro?: string | null
          user_agent?: string | null
        }
        Update: {
          ativo?: boolean
          auth?: string
          created_at?: string | null
          endpoint?: string
          falhas?: number
          id?: string
          nome?: string
          p256dh?: string
          plataforma?: string | null
          tipos?: string[]
          ultimo_envio_em?: string | null
          ultimo_erro?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      push_config: {
        Row: {
          chave: string
          valor: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          valor: string
        }
        Update: {
          chave?: string
          valor?: string
        }
        Relationships: []
      }
      push_dagger_config: {
        Row: {
          chave: string
          updated_at: string
          valor: string | null
        }
        ComputedFields: never
        Insert: {
          chave: string
          updated_at?: string
          valor?: string | null
        }
        Update: {
          chave?: string
          updated_at?: string
          valor?: string | null
        }
        Relationships: []
      }
      push_dagger_galeria: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string | null
          id: string
          imagem_url: string
          ordem: number
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          id?: string
          imagem_url: string
          ordem?: number
          titulo: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          id?: string
          imagem_url?: string
          ordem?: number
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      push_dagger_sls: {
        Row: {
          acabamento: string | null
          aco: string | null
          bainha: string | null
          certificado: string | null
          cliente: string
          cor_bainha: string | null
          created_at: string | null
          embalagem: string | null
          empunhadura: string | null
          id: string
          item: string
          observacoes: string | null
          origem_chave: string | null
          pedido_shopify: string | null
          personalizacao: string | null
          prazo: string | null
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          acabamento?: string | null
          aco?: string | null
          bainha?: string | null
          certificado?: string | null
          cliente: string
          cor_bainha?: string | null
          created_at?: string | null
          embalagem?: string | null
          empunhadura?: string | null
          id?: string
          item: string
          observacoes?: string | null
          origem_chave?: string | null
          pedido_shopify?: string | null
          personalizacao?: string | null
          prazo?: string | null
          status?: string
          updated_at?: string | null
        }
        Update: {
          acabamento?: string | null
          aco?: string | null
          bainha?: string | null
          certificado?: string | null
          cliente?: string
          cor_bainha?: string | null
          created_at?: string | null
          embalagem?: string | null
          empunhadura?: string | null
          id?: string
          item?: string
          observacoes?: string | null
          origem_chave?: string | null
          pedido_shopify?: string | null
          personalizacao?: string | null
          prazo?: string | null
          status?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      push_dagger_sls_ignorados: {
        Row: {
          created_at: string
          origem_chave: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          origem_chave: string
        }
        Update: {
          created_at?: string
          origem_chave?: string
        }
        Relationships: []
      }
      push_dagger_sls_opcoes: {
        Row: {
          ativo: boolean | null
          campo: string
          id: string
          ordem: number | null
          valor: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean | null
          campo: string
          id?: string
          ordem?: number | null
          valor: string
        }
        Update: {
          ativo?: boolean | null
          campo?: string
          id?: string
          ordem?: number | null
          valor?: string
        }
        Relationships: []
      }
      shopify_orders_sync: {
        Row: {
          exportado_em: string | null
          id: string
          shopify_order_id: number
          shopify_order_name: string | null
        }
        ComputedFields: never
        Insert: {
          exportado_em?: string | null
          id?: string
          shopify_order_id: number
          shopify_order_name?: string | null
        }
        Update: {
          exportado_em?: string | null
          id?: string
          shopify_order_id?: number
          shopify_order_name?: string | null
        }
        Relationships: []
      }
      simulador_precos_config: {
        Row: {
          chave: string
          dados: NonNullable<Json>
          id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          chave?: string
          dados: NonNullable<Json>
          id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          chave?: string
          dados?: NonNullable<Json>
          id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      situacoes_leads: {
        Row: {
          cor: string
          created_at: string
          id: string
          nome: string
          ordem: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cor?: string
          created_at?: string
          id?: string
          nome: string
          ordem?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          cor?: string
          created_at?: string
          id?: string
          nome?: string
          ordem?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      upsell_clientes_contatos: {
        Row: {
          contatado_em: string | null
          contatado_por: string | null
          contato_bling_id: number
          created_at: string
          id: string
          observacoes: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contatado_em?: string | null
          contatado_por?: string | null
          contato_bling_id: number
          created_at?: string
          id?: string
          observacoes?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          contatado_em?: string | null
          contatado_por?: string | null
          contato_bling_id?: number
          created_at?: string
          id?: string
          observacoes?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      upsell_clientes_templates: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          mensagem: string
          nome: string
          ordem: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          mensagem: string
          nome: string
          ordem?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          mensagem?: string
          nome?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: []
      }
      upsell_contatos_site: {
        Row: {
          contatado_em: string | null
          contatado_por: string | null
          status: string
          telefone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contatado_em?: string | null
          contatado_por?: string | null
          status?: string
          telefone: string
          updated_at?: string
        }
        Update: {
          contatado_em?: string | null
          contatado_por?: string | null
          status?: string
          telefone?: string
          updated_at?: string
        }
        Relationships: []
      }
      upsell_lista_avulsa: {
        Row: {
          created_at: string
          enviado: boolean
          enviado_em: string | null
          id: string
          nome: string | null
          observacao: string | null
          origem: string | null
          telefone: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enviado?: boolean
          enviado_em?: string | null
          id?: string
          nome?: string | null
          observacao?: string | null
          origem?: string | null
          telefone: string
        }
        Update: {
          created_at?: string
          enviado?: boolean
          enviado_em?: string | null
          id?: string
          nome?: string | null
          observacao?: string | null
          origem?: string | null
          telefone?: string
        }
        Relationships: []
      }
      upsell_segmentos: {
        Row: {
          created_at: string
          filtros: NonNullable<Json>
          id: string
          nome: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filtros?: NonNullable<Json>
          id?: string
          nome: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          filtros?: NonNullable<Json>
          id?: string
          nome?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      urban_edc_config: {
        Row: {
          chave: string
          updated_at: string
          valor: string | null
        }
        ComputedFields: never
        Insert: {
          chave: string
          updated_at?: string
          valor?: string | null
        }
        Update: {
          chave?: string
          updated_at?: string
          valor?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      buscar_clientes_upsell: {
        Args: {
          p_busca?: string
          p_canais?: string[]
          p_comprou_ha_dias?: number
          p_gasto_max?: number
          p_gasto_min?: number
          p_limite?: number
          p_min_pedidos?: number
          p_offset?: number
          p_ordem?: string
          p_produtos_excluir?: string[]
          p_produtos_incluir?: string[]
          p_sem_comprar_ha_dias?: number
          p_so_whatsapp?: boolean
          p_status?: string
          p_tipo_pessoa?: string
          p_ufs?: string[]
        }
        Returns: {
          canais: string[]
          cidade: string
          contatado_em: string
          contato_bling_id: number
          documento: string
          email: string
          nome: string
          observacoes: string
          primeiro_pedido_em: string
          produtos: string[]
          qtd_pedidos: number
          status: string
          telefone_whatsapp: string
          ticket_medio: number
          tipo_pessoa: string
          total_gasto: number
          uf: string
          ultimo_pedido_em: string
          whatsapp_valido: boolean
        }[]
      }
      calcular_prazo_uteis: { Args: { dias: number }; Returns: string }
      gerar_numero_pedido: { Args: Record<PropertyKey, never>; Returns: string }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      listar_produtos_upsell: {
        Args: Record<PropertyKey, never>
        Returns: {
          clientes: number
          exemplo: string
          produto: string
        }[]
      }
      normalizar_nome_produto: { Args: { nome: string }; Returns: string }
      normalizar_telefone_wpp: { Args: { tel: string }; Returns: string }
      recalcular_metricas_clientes: {
        Args: { p_contato_ids?: number[] }
        Returns: number
      }
      resumo_clientes_upsell: {
        Args: {
          p_busca?: string
          p_canais?: string[]
          p_comprou_ha_dias?: number
          p_gasto_max?: number
          p_gasto_min?: number
          p_min_pedidos?: number
          p_produtos_excluir?: string[]
          p_produtos_incluir?: string[]
          p_sem_comprar_ha_dias?: number
          p_so_whatsapp?: boolean
          p_status?: string
          p_tipo_pessoa?: string
          p_ufs?: string[]
        }
        Returns: {
          com_whatsapp: number
          qtd_contatado: number
          qtd_pendente: number
          qtd_sem_interesse: number
          qtd_todos: number
          qtd_vendeu: number
          soma_gasto: number
          ticket_medio: number
          total_clientes: number
        }[]
      }
      salvar_campanha_combo: {
        Args: {
          p_descricao_curta: string
          p_destaque: boolean
          p_extras: string[]
          p_id?: string
          p_item_id: string
          p_nome: string
          p_preco: number
        }
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
