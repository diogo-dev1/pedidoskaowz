# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

PWA instalável (vite-plugin-pwa), usada no celular, no computador e em tela cheia num monitor/TV da oficina (painel da Pronta Entrega com wake lock). Interface em pt-BR; existe também um catálogo internacional.

## Users

Dois públicos com **peso igual** nas decisões de produto. Nenhum é "o secundário": cada tela segue o seu público, e uma decisão que ajuda um não pode atrapalhar o outro.

**Equipe interna (operação)**
- `dono` — vê tudo, incluindo financeiro, comissões, configurações e usuários.
- `gestor` — triagem, produção, expedição, certificados, insumos.
- `vendedor` (Diogo, Daniel, Mel) — simulador, orçamento, leads, catálogos e ferramentas de venda, quase sempre com uma conversa de WhatsApp aberta ao lado.
- Hoje o código só tem `admin` e `vendedor` em `profiles.cargo`; a expansão para `dono`/`gestor`/`vendedor` está prevista (Sprint 7).

**Compradores (venda)**
- Clientes finais que chegam por link de WhatsApp, Instagram ou do site, na maioria pelo celular: catálogo, `/sls`, `/churrasco`, `/ofertas`, configuradores (`/push-dagger-kaowz`, `/monte-seu-kit`, `/cases-patola`), página pública de parcelamento (`/p/:slug`).
- Revendedores (`/catalogo-revendedor`) e compradores do exterior (`/catalogo-internacional`).

## Product Purpose

Sistema de gestão interno da Kaowz, e-commerce de lâminas artesanais (facas, canivetes, push daggers), somado às páginas públicas que vendem essas lâminas.

Cobre lançamento de pedidos, triagem, produção por lote, pronta entrega, expedição, certificados, financeiro, insumos, leads e upsell, e substitui planilhas que hoje fazem esse trabalho (Expedição com 25 abas, Relatório de Vendas com 16, Certificados com 13).

**Princípio central — One Shot Distribution:** o vendedor clica "Confirmar Pedido" uma vez e a edge function `confirmar-pedido` distribui para Supabase, Bling, Google Sheets, expedição, certificado, insumos, financeiro e WhatsApp.

Sucesso = o pedido é digitado uma vez só, chega a todos os destinos e pode ser acompanhado do lançamento à entrega sem abrir planilha.

## Positioning

O que a Kaowz pode dizer e um concorrente não pode dizer com verdade (os quatro valem juntos):

1. **Sob encomenda.** Cada lâmina é feita para aquele cliente: aço, acabamento, empunhadura, bainha, cor e gravação a laser escolhidos por ele. Prazo padrão de 65 dias úteis.
2. **Certificado numerado.** Cada lâmina sai com certificado de autenticidade, numerado em sequência e com o nome do dono.
3. **Dados técnicos reais.** A escolha se apoia em números de verdade (ex.: Sandvik 14C28N 60 HRC, Inox AISI 420 58 HRC, Tactical em Cerakote), não em adjetivos.
4. **Atendimento direto.** Venda pessoal por WhatsApp/Instagram com vendedor dedicado, orçamento e parcelamento sob medida.

## Operating Context

- **Lançamento:** Simulador em 4 etapas → texto formatado do pedido (campos 1–24) copiado para o WhatsApp do cliente.
- **Número do pedido:** `KWZ-AAAA-XXXX`, sequencial por ano. Um pedido pode ter várias lâminas (`pedido_itens`).
- **Status:** `aguardando_triagem` → `aprovado` → `em_producao` → `pronto` → `em_expedicao` → `entregue`.
- **Produção por lote:** até 45 pedidos por lote; ID de semana `2026-06-S2`; lotes numerados (44, 52, 53…). A planilha e o Apps Script continuam gerenciando os lotes.
- **Pronta entrega vs. sob encomenda:** itens prontos seguem prazo e envio próprios; itens sob encomenda nunca afetam prazo nem ações de envio da pronta entrega.
- **Expedição:** destinatário pode ser diferente do comprador; pedido pode estar bloqueado ("não enviar até pagar"); caixas Patola, Tradicional/Comum, Maleta GG, Maleta Vinho; conferência item a item obrigatória antes de embalar.
- **Certificados:** um por lâmina, sequência a partir do 1090; categorias Ferramentas, Canivetes, Cintos, Shiv, Shank, Kits, InfoArmas, HQ, HQ Butcher, Freedom, Cris Hunt.
- **Financeiro:** meta diária R$ 9.000,00 (configurável); vendedores Diogo, Daniel, Mel + Site; canais WhatsApp, Instagram, Site, Mel, Daniel; pagamento PIX, Cartão de Crédito, Pix Parcelado. Receita conta só pagamento confirmado; pendências ficam separadas.
- **Ferramentas ligadas:** Bling API v3 (contatos, pedidos, NF-e, rastreio), Google Sheets + Apps Script, Shopify (pedidos do site, produtos, checkouts abandonados), Correios (frete), push no celular para carrinho abandonado.

## Capabilities and Constraints

- **Stack:** React 18 + TypeScript + Vite + Tailwind + shadcn/ui; Supabase (Postgres, Auth, Storage, Edge Functions Deno); TanStack Query; React Hook Form + Zod; html2canvas + jsPDF.
- **Não modificar:** `src/services/producaoService.ts`, `supabase/functions/export-to-sheets/`, o Apps Script, a estrutura das tabelas existentes e as rotas existentes listadas no CLAUDE.md. No Simulador, só `handleFinalizarPedido` muda.
- **Reutilizar** `bling-api` para qualquer chamada ao Bling; não criar outro proxy.
- **Formatos:** datas `dd/MM/yyyy`; valores `R$ 1.090,00`; fuso de São Paulo nas contas de período.
- **Regras de arquitetura** vivem em `AGENTS.md` (ex.: regras da pronta entrega espelhadas entre front e edge function; classificação de pagamento compartilhada).
- **Em aberto:** módulos novos do roadmap de sprints (triagem com Bling real, financeiro, expedição com ficha de conferência, certificados automáticos, insumos/cortes de espuma, perfis + RLS, kanban no banco). "Entenda a diferença" da Push Dagger fica para depois.

## Brand Commitments

- **Nome:** Kaowz. Logo em `src/assets/kaowz-logo.png`; ícones do PWA em `public/`.
- **Voz pública — ofício e uso:** falar das lâminas como ferramenta, EDC, churrasco, coleção e porte. Evitar linguagem de ataque ou combate e promessas com risco legal (ex.: "indetectável"). A Non Metallic é de **G10**, não "polímero".
- **Voz interna:** a língua da operação, direta e concreta ("Envio concluído", "Aguardando rastreio do Bling", "Falta: certificado").
- **Regras visuais** já estão fixadas pelo dono na skill do projeto `.claude/skills/kaowz-design` e nos tokens de `src/index.css`; esta ficha não as repete.

## Evidence on Hand

- **Linha real de produtos:** a lista do CLAUDE.md (Push Dagger e variações, EDC, Karambit, KZR, Shank, Shiv, linha de churrasco, cinto, bainhas, maletas, strop…).
- **Dados técnicos confirmados pela Kaowz** (`docs/ideas/push-dagger-escolha-consciente.md`): Sandvik 60 HRC, Inox 420 58 HRC, lâmina Standard 62,5 mm, Compact 52,7 mm, Tactical em Cerakote. Valores marcados como "referência" nesse documento ainda precisam ser trocados pelos da Kaowz.
- **Fotos reais:** `src/assets/` (push daggers, kits Pater, kit Urban EDC, forja) e as mídias do catálogo e das campanhas no Supabase Storage.
- **Pedidos reais para teste:** Marcus Felipe Brito (9 lâminas), Daniel Gioielli de Castilho (9 em Maleta GG), Cleber Streher (kit churrasco em Patola), José Humberto Furlan (bloqueado até pagar), Daniel Matias (destinatário Edson Matias).
- **Não existem e não podem ser inventados:** depoimentos, avaliações de clientes, imprensa, números de vendas ou de clientes atendidos, selos ou garantias que não estejam no sistema.

## Product Principles

1. **Lançar uma vez.** Nada é digitado duas vezes. Se um dado já existe em algum ponto do sistema, a tela seguinte o recebe pronto.
2. **Não quebrar o que funciona.** Planilha, Apps Script e o texto do WhatsApp continuam valendo durante a transição; o novo entra ao lado, não por cima.
3. **Número antes de adjetivo.** Preço, prazo, dureza, receita confirmada: o que é mostrado é dado real e conferível, para o cliente e para a equipe.
4. **A lâmina tem dono.** Cada item carrega o nome de quem comprou, seu certificado e seu caminho até a entrega; nenhuma etapa perde esse vínculo.
5. **Dois públicos, mesmo peso.** A operação precisa de rapidez e zero erro; o comprador precisa entender e confiar. Uma tela nunca sacrifica um público pelo outro.

## Accessibility & Inclusion

- Uso intenso no celular, em pé na oficina ou no meio de uma conversa de venda: alvos de toque confortáveis e nada de rolagem lateral.
- O painel em tela cheia é lido à distância num monitor/TV.
- Compradores sem conhecimento técnico de materiais precisam entender cada opção sem jargão solto.
