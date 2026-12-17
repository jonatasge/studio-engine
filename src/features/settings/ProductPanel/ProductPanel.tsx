import './ProductPanel.css';
import {
  DEFAULT_STATE,
  MAX_REFERENCES,
  OUTPUT_ASPECT_RATIOS,
  PRODUCT_CATEGORIES,
  REFERENCE_TYPES,
} from '../../../core/catalog';
import type {
  OutputAspectRatioId,
  ProductCategoryId,
  PromptDirectorState,
  ReferenceTypeId,
} from '../../../types/prompt';
import { TrashIcon } from '../../../shared/components/TrashIcon/TrashIcon';
import { Checkbox } from '../../../shared/components/Checkbox/Checkbox';
import { ChipGroup } from '../../../shared/components/ChipGroup/ChipGroup';
import { FieldGroup } from '../../../shared/components/FieldGroup/FieldGroup';
import { Input } from '../../../shared/components/Input/Input';
import { Panel } from '../../../shared/components/Panel/Panel';
import { PanelHeader } from '../../../shared/components/PanelHeader/PanelHeader';
import { PanelSection } from '../../../shared/components/PanelSection/PanelSection';
import { TextArea } from '../../../shared/components/TextArea/TextArea';
import { ToggleField } from '../../../shared/components/ToggleField/ToggleField';
import { AspectRatioIcon } from '../AspectRatioIcon/AspectRatioIcon';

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
    <Panel>
      <PanelSection>
        <PanelHeader
          kicker="Ajustes"
          title="Configurações Gerais"
          action={
            hasGeneralChanges ? (
              <button
                type="button"
                className="secondary-btn"
                title="Restaurar Configurações Gerais para o padrão"
                onClick={onResetGeneral}
              >
                <TrashIcon />
                <span>Limpar tudo</span>
              </button>
            ) : null
          }
        />

        <ToggleField
          title="Trava Anti-IA"
          description="Proíbe pele plástica, luz difusa chapada, cenários genéricos de banco de imagem e poses estáticas; exige texturas reais, imperfeições naturais, contraste marcado e grão orgânico."
          checked={state.antiAiLock}
          onChange={onToggleAntiAi}
        />

        <FieldGroup label="Formato da Imagem de Saída">
          <ChipGroup
            options={OUTPUT_ASPECT_RATIOS}
            selectedValue={state.outputAspectRatio}
            onSelect={onAspectRatioChange}
            ariaLabel="Formato da Imagem de Saída"
            renderIcon={(ratio) => <AspectRatioIcon ratio={ratio} />}
          />
        </FieldGroup>
      </PanelSection>

      <PanelSection>
        <PanelHeader
          kicker="Marca & Produto"
          title="Especificações"
          action={
            hasProductChanges ? (
              <button
                type="button"
                className="secondary-btn"
                title="Restaurar Especificações para o padrão"
                onClick={onResetProduct}
              >
                <TrashIcon />
                <span>Limpar tudo</span>
              </button>
            ) : null
          }
        />

        <ToggleField
          className="product-mode-box"
          title="Incluir Produto no Prompt"
          description="Desative para gerar uma cena livre sem produto específico (apenas pessoa, objeto, cenário ou composição base)."
          checked={state.includeProduct}
          onChange={onToggleIncludeProduct}
        />

        <div className={`product-fields-group${isBaseImageMode ? ' is-disabled' : ''}`}>
          <FieldGroup
            label="Marca (Opcional)"
            htmlFor="brand-input"
            hint="Ex: Nike, Rimowa, Acne Studios"
          >
            <Input
              id="brand-input"
              placeholder="Nome da marca..."
              autoComplete="off"
              value={state.brandName}
              onChange={(e) => onBrandChange(e.target.value)}
            />
          </FieldGroup>

          <FieldGroup label="Categoria do Produto">
            <ChipGroup
              options={PRODUCT_CATEGORIES}
              selectedValue={state.category}
              onSelect={onCategoryChange}
            />
          </FieldGroup>

          <FieldGroup
            label="Descrição Estrutural Exata do Produto"
            htmlFor="product-desc-input"
            action={
              <button
                type="button"
                className="inline-link-btn"
                onClick={() => onDescriptionChange('')}
              >
                <TrashIcon />
                <span>Limpar texto</span>
              </button>
            }
          >
            <TextArea
              id="product-desc-input"
              placeholder="Cole ou descreva silhueta exata, formas irregulares/orgânicas, materiais, cores, texturas, proporções, costuras, gravações e posição exata de logos..."
              value={state.productDescription}
              onChange={(e) => onDescriptionChange(e.target.value)}
            />
          </FieldGroup>

          <FieldGroup
            label={`Referências Anexadas no Chat (${state.references.length}/${MAX_REFERENCES})`}
            hint={`Máx. ${MAX_REFERENCES} imagens para maior precisão · ignora fundo/luz originais`}
          >
            <div className="refs-grid">
              {REFERENCE_TYPES.map((ref) => {
                const checked = state.references.includes(ref.id);
                const limitReached = !checked && state.references.length >= MAX_REFERENCES;
                return (
                  <Checkbox
                    key={ref.id}
                    label={ref.label}
                    checked={checked}
                    disabled={limitReached}
                    onChange={() => onToggleReference(ref.id)}
                  />
                );
              })}
            </div>
          </FieldGroup>
        </div>
      </PanelSection>
    </Panel>
  );
}
