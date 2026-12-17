import {
  DEFAULT_STATE,
  MAX_REFERENCES,
  OUTPUT_ASPECT_RATIOS,
  PRODUCT_CATEGORIES,
  REFERENCE_TYPES,
} from '../../core/catalog';
import type {
  OutputAspectRatioId,
  ProductCategoryId,
  PromptDirectorState,
  ReferenceTypeId,
} from '../../types/prompt';
import { TrashIcon } from '../common/ActionIcons';
import { ChipGroup } from '../common/ChipGroup';
import { SwitchControl } from '../common/SwitchControl';

function renderAspectIcon(ratio: OutputAspectRatioId) {
  let shape;
  switch (ratio) {
    case '1:1':
      shape = <rect x="5" y="5" width="14" height="14" rx="2" />;
      break;
    case '4:5':
      shape = <rect x="6" y="4" width="12" height="16" rx="2" />;
      break;
    case '3:4':
      shape = <rect x="6.5" y="3.5" width="11" height="17" rx="2" />;
      break;
    case '9:16':
      shape = <rect x="7.5" y="2.5" width="9" height="19" rx="2" />;
      break;
    case '16:9':
      shape = <rect x="2.5" y="7" width="19" height="10" rx="2" />;
      break;
    case '3:2':
      shape = <rect x="3.5" y="6" width="17" height="12" rx="2" />;
      break;
    default:
      shape = <rect x="4" y="4" width="16" height="16" rx="2" strokeDasharray="3 2" />;
      break;
  }

  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shape}
    </svg>
  );
}

interface ProductPanelProps {
  state: PromptDirectorState;
  onToggleIncludeProduct: (enabled: boolean) => void;
  onBrandChange: (value: string) => void;
  onCategoryChange: (category: ProductCategoryId) => void;
  onDescriptionChange: (value: string) => void;
  onToggleReference: (refId: ReferenceTypeId) => void;
  onToggleAntiAi: (enabled: boolean) => void;
  onAspectRatioChange: (ratio: OutputAspectRatioId) => void;
  onResetGeneral: () => void;
  onResetProduct: () => void;
}

export function ProductPanel({
  state,
  onToggleIncludeProduct,
  onBrandChange,
  onCategoryChange,
  onDescriptionChange,
  onToggleReference,
  onToggleAntiAi,
  onAspectRatioChange,
  onResetGeneral,
  onResetProduct,
}: ProductPanelProps) {
  const isBaseImageMode = !state.includeProduct;
  const hasGeneralChanges =
    state.antiAiLock !== DEFAULT_STATE.antiAiLock ||
    state.outputAspectRatio !== DEFAULT_STATE.outputAspectRatio;
  const hasProductChanges =
    state.includeProduct !== DEFAULT_STATE.includeProduct ||
    state.brandName !== DEFAULT_STATE.brandName ||
    state.category !== DEFAULT_STATE.category ||
    state.productDescription !== DEFAULT_STATE.productDescription ||
    state.references.length !== DEFAULT_STATE.references.length ||
    state.references.some((ref, idx) => ref !== DEFAULT_STATE.references[idx]);

  return (
    <article className="panel">
      <section className="panel-section">
        <div className="panel-header">
          <div>
            <span className="panel-kicker">Ajustes</span>
            <h2 className="panel-title">Configurações Gerais</h2>
          </div>
          {hasGeneralChanges ? (
            <button
              type="button"
              className="secondary-btn"
              title="Restaurar Configurações Gerais para o padrão"
              onClick={onResetGeneral}
            >
              <TrashIcon />
              <span>Limpar tudo</span>
            </button>
          ) : null}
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
          <SwitchControl
            checked={state.antiAiLock}
            label="Trava Anti-IA"
            onChange={onToggleAntiAi}
          />
        </div>

        <div className="field-group" style={{ marginTop: '1rem' }}>
          <span className="field-label">Formato da Imagem de Saída</span>
          <ChipGroup
            options={OUTPUT_ASPECT_RATIOS}
            selectedValue={state.outputAspectRatio}
            onSelect={onAspectRatioChange}
            ariaLabel="Formato da Imagem de Saída"
            renderIcon={renderAspectIcon}
          />
        </div>
      </section>

      <div className="panel-header">
        <div>
          <span className="panel-kicker">Marca &amp; Produto</span>
          <h2 className="panel-title">Especificações</h2>
        </div>
        {hasProductChanges ? (
          <button
            type="button"
            className="secondary-btn"
            title="Restaurar Especificações para o padrão"
            onClick={onResetProduct}
          >
            <TrashIcon />
            <span>Limpar tudo</span>
          </button>
        ) : null}
      </div>

      <div className="anti-ai-row product-mode-box">
        <div>
          <div className="anti-ai-title">
            <span>Incluir Produto no Prompt</span>
          </div>
          <p className="anti-ai-desc">
            Desative para gerar uma cena livre sem produto específico (apenas pessoa, objeto,
            cenário ou composição base).
          </p>
        </div>
        <SwitchControl
          checked={state.includeProduct}
          label="Incluir Produto no Prompt"
          onChange={onToggleIncludeProduct}
        />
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
            <TrashIcon />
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
