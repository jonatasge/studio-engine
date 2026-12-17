import { MAX_REFERENCES, PRODUCT_CATEGORIES, REFERENCE_TYPES } from '../../core/catalog';
import type { ProductCategoryId, PromptDirectorState, ReferenceTypeId } from '../../types/prompt';
import { ChipGroup } from '../common/ChipGroup';

interface ProductPanelProps {
  state: PromptDirectorState;
  onToggleIncludeProduct: (enabled: boolean) => void;
  onBrandChange: (value: string) => void;
  onCategoryChange: (category: ProductCategoryId) => void;
  onDescriptionChange: (value: string) => void;
  onToggleReference: (refId: ReferenceTypeId) => void;
  onToggleAntiAi: (enabled: boolean) => void;
}

export function ProductPanel({
  state,
  onToggleIncludeProduct,
  onBrandChange,
  onCategoryChange,
  onDescriptionChange,
  onToggleReference,
  onToggleAntiAi,
}: ProductPanelProps) {
  const isBaseImageMode = !state.includeProduct;

  return (
    <article className="panel">
      <section className="panel-section">
        <div className="panel-header">
          <div>
            <span className="panel-kicker">Preferências &amp; Personalização</span>
            <h2 className="panel-title">Diretrizes de Realismo</h2>
          </div>
        </div>

        <div className="anti-ai-row">
          <div>
            <div className="anti-ai-title">
              <span>Trava Anti-IA</span>
            </div>
            <p className="anti-ai-desc">
              Proíbe pele plástica, luz difusa chapada, cenários genéricos de banco de imagem e
              poses estáticas; exige texturas reais, imperfeições naturais, contraste marcado e
              grão orgânico.
            </p>
          </div>
          <div className="lang-switch" role="group" aria-label="Trava Anti-IA">
            <button
              type="button"
              className={`lang-btn${state.antiAiLock ? ' is-active' : ''}`}
              aria-pressed={state.antiAiLock}
              onClick={() => onToggleAntiAi(true)}
            >
              ON
            </button>
            <button
              type="button"
              className={`lang-btn${!state.antiAiLock ? ' is-active' : ''}`}
              aria-pressed={!state.antiAiLock}
              onClick={() => onToggleAntiAi(false)}
            >
              OFF
            </button>
          </div>
        </div>
      </section>

      <div className="panel-header">
        <div>
          <span className="panel-kicker">Produto &amp; Marca</span>
          <h2 className="panel-title">Especificações do Produto</h2>
        </div>
      </div>

      <div className="product-mode-box">
        <label className={`anti-ai-toggle${state.includeProduct ? ' is-active' : ''}`}>
          <input
            type="checkbox"
            checked={state.includeProduct}
            onChange={(e) => onToggleIncludeProduct(e.target.checked)}
          />
          <div>
            <div className="anti-ai-title">
              <span>Incluir Produto no Prompt</span>
              <span className="anti-ai-tag">{state.includeProduct ? 'ATIVA' : 'INATIVA'}</span>
            </div>
            <p className="anti-ai-desc">
              Desative para gerar uma cena livre sem produto específico (apenas pessoa, objeto,
              cenário ou composição base).
            </p>
          </div>
        </label>
      </div>

      <div className={`product-fields-group${isBaseImageMode ? ' is-disabled' : ''}`}>
        <div className="field-group">
        <div className="field-label-row">
          <label className="field-label" htmlFor="brand-input">
            Marca (Opcional)
          </label>
          <span className="field-hint">Ex: Nike, Rimowa, Acne Studios</span>
        </div>
        <input
          id="brand-input"
          type="text"
          className="text-input"
          placeholder="Nome da marca..."
          autoComplete="off"
          value={state.brandName}
          onChange={(e) => onBrandChange(e.target.value)}
        />
      </div>

      <div className="field-group">
        <span className="field-label">Categoria do Produto</span>
        <ChipGroup
          options={PRODUCT_CATEGORIES}
          selectedValue={state.category}
          onSelect={onCategoryChange}
        />
      </div>

      <div className="field-group">
        <div className="field-label-row">
          <label className="field-label" htmlFor="product-desc-input">
            Descrição Estrutural Exata do Produto
          </label>
          <button
            type="button"
            className="inline-link-btn"
            onClick={() => onDescriptionChange('')}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
            <span>Limpar texto</span>
          </button>
        </div>
        <textarea
          id="product-desc-input"
          className="text-area"
          placeholder="Cole ou descreva silhueta exata, formas irregulares/orgânicas, materiais, cores, texturas, proporções, costuras, gravações e posição exata de logos..."
          value={state.productDescription}
          onChange={(e) => onDescriptionChange(e.target.value)}
        />
      </div>

      <div className="field-group">
        <div className="field-label-row">
          <span className="field-label">
            Referências Anexadas no Chat ({state.references.length}/{MAX_REFERENCES})
          </span>
          <span className="field-hint">
            Máx. {MAX_REFERENCES} imagens para maior precisão · ignora fundo/luz originais
          </span>
        </div>
        <div className="refs-grid">
          {REFERENCE_TYPES.map((ref) => {
            const checked = state.references.includes(ref.id);
            const limitReached = !checked && state.references.length >= MAX_REFERENCES;
            return (
              <label
                key={ref.id}
                className={`ref-check${checked ? ' is-checked' : ''}${limitReached ? ' is-disabled' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={limitReached}
                  onChange={() => onToggleReference(ref.id)}
                />
                <span>{ref.label}</span>
              </label>
            );
          })}
        </div>
      </div>
      </div>
    </article>
  );
}
