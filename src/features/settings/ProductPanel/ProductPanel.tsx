import { useState } from 'react';
import { cn } from '../../../shared/utils/cn';
import styles from './ProductPanel.module.css';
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
import { TrashIcon } from '../../../shared/components/atoms/TrashIcon/TrashIcon';
import { Button } from '../../../shared/components/atoms/Button/Button';
import { Checkbox } from '../../../shared/components/atoms/Checkbox/Checkbox';
import { ChipGroup } from '../../../shared/components/molecules/ChipGroup/ChipGroup';
import { FieldGroup } from '../../../shared/components/molecules/FieldGroup/FieldGroup';
import { Input } from '../../../shared/components/atoms/Input/Input';
import { ConfirmActionModal } from '../../../shared/components/organisms/ConfirmActionModal/ConfirmActionModal';
import { Panel } from '../../../shared/components/organisms/Panel/Panel';
import { PanelHeader } from '../../../shared/components/organisms/PanelHeader/PanelHeader';
import { PanelSection } from '../../../shared/components/organisms/PanelSection/PanelSection';
import { TextArea } from '../../../shared/components/atoms/TextArea/TextArea';
import { ToggleField } from '../../../shared/components/molecules/ToggleField/ToggleField';
import { AspectRatioIcon } from '../AspectRatioIcon/AspectRatioIcon';

interface ProductPanelProps {
  state: PromptDirectorState;
  onToggleIncludeProduct: (enabled: boolean) => void;
  onBrandChange: (value: string) => void;
  onCategoryChange: (category: ProductCategoryId) => void;
  onDescriptionChange: (value: string) => void;
  onToggleReference: (refId: ReferenceTypeId) => void;
  onToggleModelReference: (enabled: boolean) => void;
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
  onToggleModelReference,
  onToggleAntiAi,
  onAspectRatioChange,
  onResetGeneral,
  onResetProduct,
}: ProductPanelProps) {
  const [pendingReset, setPendingReset] = useState<'general' | 'product' | null>(null);
  const isBaseImageMode = !state.includeProduct;
  const hasGeneralChanges =
    state.antiAiLock !== DEFAULT_STATE.antiAiLock ||
    state.outputAspectRatio !== DEFAULT_STATE.outputAspectRatio ||
    state.modelReference !== DEFAULT_STATE.modelReference;
  const hasProductChanges =
    state.includeProduct !== DEFAULT_STATE.includeProduct ||
    state.brandName !== DEFAULT_STATE.brandName ||
    state.category !== DEFAULT_STATE.category ||
    state.productDescription !== DEFAULT_STATE.productDescription ||
    state.references.length !== DEFAULT_STATE.references.length ||
    state.references.some((ref, idx) => ref !== DEFAULT_STATE.references[idx]);

  return (
    <Panel plain>
      <PanelSection>
        <PanelHeader
          kicker="Ajustes"
          title="Configurações Gerais"
          action={
            hasGeneralChanges ? (
              <Button
                iconOnlyMobile
                aria-label="Limpar tudo"
                title="Restaurar Configurações Gerais para o padrão"
                onClick={() => setPendingReset('general')}
              >
                <TrashIcon />
                <span>Limpar tudo</span>
              </Button>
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

        <ToggleField
          title="Referência de Modelo / Pessoa"
          description="Ative quando anexar uma foto de referência da pessoa/modelo no chat. Mantém fielmente a pessoa da imagem e desativa os campos de Perfil do Modelo (sexo, etnia e biotipo); cabelo, roupa e pose continuam editáveis."
          checked={state.modelReference}
          onChange={onToggleModelReference}
        />
      </PanelSection>

      <PanelSection>
        <PanelHeader
          kicker="Marca & Produto"
          title="Especificações"
          action={
            hasProductChanges ? (
              <Button
                iconOnlyMobile
                aria-label="Limpar tudo"
                title="Restaurar Especificações para o padrão"
                onClick={() => setPendingReset('product')}
              >
                <TrashIcon />
                <span>Limpar tudo</span>
              </Button>
            ) : null
          }
        />

        <ToggleField
          className={styles['product-panel__mode-box']}
          title="Incluir Produto no Prompt"
          description="Desative para gerar uma cena livre sem produto específico (apenas pessoa, objeto, cenário ou composição base)."
          checked={state.includeProduct}
          onChange={onToggleIncludeProduct}
        />

        <div
          className={cn(
            styles['product-panel__fields-group'],
            isBaseImageMode && styles['product-panel__fields-group--disabled']
          )}
          data-testid="product-fields-group"
          data-disabled={isBaseImageMode ? 'true' : 'false'}
        >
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
              <Button variant="link" onClick={() => onDescriptionChange('')}>
                <TrashIcon />
                <span>Limpar texto</span>
              </Button>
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
            label={`Referências de Produto Anexadas no Chat (${state.references.length}/${MAX_REFERENCES})`}
            hint={`Máx. ${MAX_REFERENCES} imagens do produto para maior precisão · ignora fundo/luz originais`}
          >
            <div className={styles['product-panel__refs-grid']}>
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

      <ConfirmActionModal
        open={pendingReset !== null}
        kicker="Confirmar Limpeza"
        title={
          pendingReset === 'general'
            ? 'Limpar configurações gerais?'
            : 'Limpar especificações do produto?'
        }
        description={
          pendingReset === 'general'
            ? 'Esta ação restaurará a Trava Anti-IA e o Formato da Imagem de Saída para os valores padrão. Esta ação não pode ser desfeita.'
            : 'Esta ação limpará marca, descrição, categoria e referências do produto para os valores padrão. Esta ação não pode ser desfeita.'
        }
        confirmLabel="Limpar tudo"
        onConfirm={() => {
          if (pendingReset === 'general') {
            onResetGeneral();
          } else if (pendingReset === 'product') {
            onResetProduct();
          }
        }}
        onClose={() => setPendingReset(null)}
      />
    </Panel>
  );
}
