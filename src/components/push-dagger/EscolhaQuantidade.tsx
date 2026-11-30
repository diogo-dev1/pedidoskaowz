/**
 * As três escolhas do topo: 1 unidade, 2 unidades ou o Kit Collector (os 3 tamanhos).
 * Cada uma já mostra o preço que vai ficar na barra ao ser tocada.
 * Lado a lado no PC, empilhadas no celular.
 *
 * Só apresentação — preços e ações vêm do ConfiguradorKit.
 * Estilos no bloco "Escolhas de quantidade" de src/components/push-dagger/estilos.ts (escopo .ck-root).
 */

export interface Escolha {
  id: string;
  titulo: string;
  /** Linha de apoio embaixo do título (ex.: "Os 3 tamanhos"). */
  detalhe?: string;
  /** Valor numérico: muda a key do preço para o fade curto ao mudar. */
  precoValor: number;
  precoTexto: string;
  /** "R$ 120" — só quando há desconto de verdade. */
  economiaTexto?: string;
  ativa: boolean;
  onEscolher: () => void;
}

export function EscolhaQuantidade({ escolhas }: { escolhas: Escolha[] }) {
  return (
    <div className="qty-choices" role="group" aria-label="Quantas você quer?">
      {escolhas.map((e) => (
        <button
          key={e.id}
          type="button"
          aria-pressed={e.ativa}
          className={`ck-card qty-choice ${e.ativa ? 'is-active' : ''}`}
          onClick={e.onEscolher}
        >
          <span className="qty-choice-text">
            <span className="qty-choice-title">{e.titulo}</span>
            {e.detalhe && <span className="qty-choice-detail">{e.detalhe}</span>}
          </span>
          <span className="qty-choice-price">
            <span key={e.precoValor} className="qty-choice-value ck-preco">{e.precoTexto}</span>
            {e.economiaTexto && <span className="qty-choice-save">Economize {e.economiaTexto}</span>}
          </span>
        </button>
      ))}
    </div>
  );
}
