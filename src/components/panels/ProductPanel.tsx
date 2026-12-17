import { PRODUCT_CATEGORIES, REFERENCE_TYPES } from '../../core/catalog';
import type { ProductCategoryId, PromptDirectorState, ReferenceTypeId } from '../../types/prompt';
import { ChipGroup } from '../common/ChipGroup';

interface ProductPanelProps {
  state: PromptDirectorState;
  onBrandChange: (value: string) => void;
  onCategoryChange: (category: ProductCategoryId) => void;
  onDescriptionChange: (value: string) => void;
  onToggleReference: (refId: ReferenceTypeId) => void;
  onToggleAntiAi: (enabled: boolean) => void;
}

export function ProductPanel({
  state,
  onBrandChange,
  onCategoryChange,
  onDescriptionChange,
  onToggleReference,
  onToggleAntiAi,
}: ProductPanelProps) {
  return (
    <article className="panel">
      <div className="panel-header">
        <div>
          <span className="panel-kicker">01 // Bloco de Produto &amp; Marca</span>
          <h2 className="panel-title">Trava Estrutural de Fidelidade 100%</h2>
        </div>
        <span className="panel-badge">Lock Permanente</span>
      </div>

      <div className="field-group">
        <div className="field-label-row">
          <label className="field-label" htmlFor="brand-input">
            Marca / Estética (Opcional)
          </label>
          <span className="field-hint">Ex: Acne Studios, Rimowa, Estética Brutalista</span>
        </div>
        <input
          id="brand-input"
          type="text"
          className="text-input"
          placeholder="Nome da marca ou universo estético..."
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
          <span className="field-label">Referências Anexadas no Chat</span>
          <span className="field-hint">O prompt ignora fundo/luz originais</span>
        </div>
        <div className="refs-grid">
          {REFERENCE_TYPES.map((ref) => {
            const checked = state.references.includes(ref.id);
            return (
              <label key={ref.id} className={`ref-check${checked ? ' is-checked' : ''}`}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleReference(ref.id)}
                />
                <span>{ref.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="anti-ai-box">
        <label className={`anti-ai-toggle${state.antiAiLock ? ' is-active' : ''}`}>
          <input
            type="checkbox"
            checked={state.antiAiLock}
            onChange={(e) => onToggleAntiAi(e.target.checked)}
          />
          <div>
            <div className="anti-ai-title">
              <span>Trava Anti-IA</span>
              <span className="anti-ai-tag">{state.antiAiLock ? 'ATIVA' : 'INATIVA'}</span>
            </div>
            <p className="anti-ai-desc">
              Proíbe pele plástica, luz difusa chapada, cenários genéricos de banco de imagem e
              poses estáticas; exige texturas reais, imperfeições naturais, contraste marcado e
              grão orgânico.
            </p>
          </div>
        </label>
      </div>
    </article>
  );
}
