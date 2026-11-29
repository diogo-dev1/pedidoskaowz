# Architecture rules

- Catalog category selector keeps the user-supplied SeletorCategorias animation verbatim (only color tokens adapted); data mapping lives in categoriasSeletor and the page.

- Keep the barbecue presentation isolated: load existing public catalog models and visible gallery photos, with pure family/tier/media helpers and editable narrative settings in churrascoLanding; never add a separate product registry.

- Campaign items may override description-derived inclusions with a nullable list; keep SLS carousel and offer selection shared, sourcing cards from item media, and treat its collection coin as an unpriced inclusion, never an extra.

- SLS campaign test video is attached immediately after the mechanism block, independent of page JSON; its isolated player defers source loading until nearby and gates playback on visibility and visitor pause intent.

- SLS page images and ordered built-in/custom blocks live in the existing page JSON configuration; absent values retain legacy defaults, explicit null images and empty block lists remove content without modifying campaign media.

- SLS sales copy is normalized at its page configuration boundary to retire legacy promises without changing other campaign pages; production pillars use a pure exclusion helper, and the optional carry photo belongs to the campaign and its existing media bucket.

- Campaigns use CampanhaVisual cards/modal with shared OfertaVisual media primitives; Novidades keeps its own unmodified presentation, and campaign defaults are adapted at the page boundary.
- Campaign writes use the existing server-side is_admin check and public reads require both campaign and item active, so private drafts never leak through direct item queries.
- Campaign extras use a reusable library, ordered fixed links and selectable combos with an implicit fallback; keep short-name fallback, price and description helpers pure, and preserve manually edited short names, short descriptions and special prices during Shopify refresh to prevent overwriting campaign presentation.
- Save campaign combos and ordered gift links atomically through an admin-validated invoker function, locking the parent item to serialize highlight selection and avoid partial combos.

- Home chart calendar aggregation uses Sao Paulo's current date and UTC calendar arithmetic in a pure helper; keep its period and drill-down totals sourced solely from the existing sales rows.

- Manage simulator customization options within the existing simulator price configuration and its shared save action; this keeps all sellers on the same values without a separate catalog.
- Keep the first and included customization options protected from deletion because new simulator items use index-zero defaults.
- Invalidate the shared sales query after successful manual site-order synchronization and poll the sheet while sales views are open; this reflects scheduled imports without requiring another source of sales data.
- Keep pronta-entrega classification and business-day rules in `supabase/functions/_shared/prontaEntrega.ts` mirrored byte-for-byte (except header) in `src/lib/prontaEntrega.ts`; front and server must classify items and compute deadlines identically.
- Pronta-entrega sync only updates Shopify-derived fields; viewing, case/certificate progress, shipping status, notes, item sent flags and manual tracking belong to the app and are preserved.
- Shipping classification and editable lead time belong to each simulator item; the closing modal validates these answers without owning separate state, so reopening cannot reset them.
- Pronta-entrega uses New / Upcoming / Sent columns (mobile tabs), ordered by payment / ready-item deadline / shipment respectively; made-to-order items never affect deadlines or shipping actions.
- Keep shipping views theme-inherited; share order types and helpers in pedidoPE, use responsive order details, and complete shipments with a sender-free confirmation while retaining bulk selection.
- Generate internal Shopify notes through the shared note formatter; preserve the ready-delivery block first and append order metadata last for narrow plain-text display.
- The shipping panel owns fullscreen and wake-lock lifecycle; Layout only observes its panel-mode event to hide navigation without remounting the page.
- Use distinct query keys when cached response shapes change; isolate shipping configuration rows from the legacy timestamp cache to keep existing sessions compatible.

- All Bling functions share paced API transport and refresh recovery; verify Shopify numeroLoja exactly before accepting a tracking match, and preserve manual tracking.
- Privileged Bling and order functions validate callers through the shared auth helper before using server credentials; this prevents anonymous access while preserving scheduled server calls.
- Abandoned-checkout screen and push alerts both read Shopify through `supabase/functions/_shared/checkoutsShopify.ts`; notified carts must match the screen exactly.
- Scheduled Bling sync authenticates with an x-cron-secret header matched in constant time against the server-only config row the cron job reads; the function stays private and never accepts the anon key.
- Upsell "Site" view reuses the paid-orders Shopify lister and groups by normalized phone then e-mail; matched Bling contacts keep their upsell status, unmatched buyers store status by phone.
- WhatsApp queue mode is one shared component fed by page-built items with their own status writer; same-day dedupe across pages uses the shared send log plus site upsell contacts, so pages never duplicate queue rules.
- Relatório de Vendas filters every widget by a pure São Paulo period resolver (src/lib/relatorioPeriodo.ts); Home chart keeps its own periods.
- Payment classification is shared in `_shared/salesPayment.ts` and re-exported to the frontend; fetch-sales separates confirmed revenue from pending rows so every consumer and export excludes unconfirmed payments.
- Shopify sheet synchronization unions created/updated orders, deduplicates exact OBS markers, and patches only payment cells; audit/cleanup modes avoid database imports, preserving the independent order/dispatch/finance workflow.
