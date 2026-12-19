import { useEffect, useRef } from 'react';
import styles from './FieldSection.module.css';
import type { PickerFieldConfig } from '../../../core/catalog';
import { POV_HIDDEN_MODEL_FIELDS } from '../../../core/compatibility';
import { Button } from '../../../shared/components/atoms/Button/Button';
import { FieldGroup } from '../../../shared/components/molecules/FieldGroup/FieldGroup';
import { Input } from '../../../shared/components/atoms/Input/Input';
import { OptionGrid } from '../../../shared/components/organisms/OptionGrid/OptionGrid';
import { PanelHeader } from '../../../shared/components/organisms/PanelHeader/PanelHeader';
import { PanelSection } from '../../../shared/components/organisms/PanelSection/PanelSection';
import { TrashIcon } from '../../../shared/components/atoms/TrashIcon/TrashIcon';
import type { CustomFieldKey, PromptDirectorState } from '../../../types/prompt';
import { isFieldSelected, isPickerFieldDisabled } from '../../director/usePromptDirector';

interface FieldSectionProps {
  config: PickerFieldConfig;
  state: PromptDirectorState;
  onSelectOption: (key: CustomFieldKey, value: string) => void;
  onClearField: (key: CustomFieldKey) => void;
  onCustomChange: (key: CustomFieldKey, value: string) => void;
  onZoomOption: (key: CustomFieldKey, value: string) => void;
}

function getFieldNote(config: PickerFieldConfig, state: PromptDirectorState): string {
  if (
    state.mode === 'still' &&
    (config.key === 'attitude' || config.section === 'model' || config.section === 'animal')
  ) {
    return 'Desativado no modo Still / Produto Isolado';
  }
  if (
    state.modelReference &&
    (config.key === 'modelSex' ||
      config.key === 'modelEthnicity' ||
      config.key === 'modelBodyType' ||
      config.key === 'modelAge' ||
      config.key === 'modelHeight' ||
      config.key === 'modelTattoos' ||
      config.key === 'modelFacialHair')
  ) {
    return 'Desativado porque "Referência de Modelo / Pessoa" está ativo';
  }
  if (config.key === 'modelFacialHair' && state.modelSex === 'feminino') {
    return 'Desativado para sexo Feminino';
  }
  if (
    state.angleVertical === 'vista-topo' &&
    (config.key === 'angleHorizontal' || config.key === 'angleRoll')
  ) {
    return 'Ignorado em Vista de Topo (90°)';
  }
  if (
    state.angleHorizontal === 'ponto-de-vista-pov' &&
    (config.key === 'angleVertical' || config.key === 'angleRoll')
  ) {
    return 'Ignorado em Ponto de Vista (POV)';
  }
  if (
    state.angleHorizontal === 'ponto-de-vista-pov' &&
    POV_HIDDEN_MODEL_FIELDS.includes(config.key)
  ) {
    return 'Desativado em Ponto de Vista (POV) — não visível em 1ª pessoa';
  }
  return '';
}

export function FieldSection({
  config,
  state,
  onSelectOption,
  onClearField,
  onCustomChange,
  onZoomOption,
}: FieldSectionProps) {
  const customInputRef = useRef<HTMLInputElement | null>(null);
  const disabled = isPickerFieldDisabled(state, config.key);
  const selected = isFieldSelected(state, config.key);
  const activeValues = config.isMultiSelect ? (state[config.key] as readonly string[]) : undefined;
  const activeValue = !config.isMultiSelect && selected ? (state[config.key] as string) : '';
  const showCustom = config.isMultiSelect
    ? Boolean(activeValues?.includes('outro'))
    : selected && activeValue === 'outro';
  const note = getFieldNote(config, state);
  const inputId = `custom-outro-input-${config.key}`;

  useEffect(() => {
    if (showCustom) {
      customInputRef.current?.focus();
    }
  }, [showCustom, config.key]);

  return (
    <PanelSection>
      <PanelHeader
        kicker={
          config.section === 'model' || config.section === 'animal'
            ? 'Aparência do Modelo'
            : 'Direção Fotográfica'
        }
        title={config.label}
        subtitle={note || undefined}
        action={
          selected ? (
            <Button
              iconOnlyMobile
              aria-label="Limpar campo"
              title="Deixar este campo para a IA (Outro)"
              onClick={() => onClearField(config.key)}
            >
              <TrashIcon />
              <span>Limpar campo</span>
            </Button>
          ) : null
        }
      />

      <OptionGrid
        options={config.options}
        activeValue={activeValue}
        activeValues={activeValues}
        disabled={disabled}
        onSelect={(val) => onSelectOption(config.key, val)}
        onZoom={(val) => onZoomOption(config.key, val)}
      />

      {showCustom ? (
        <FieldGroup
          className={styles['field-section__custom-wrap']}
          label={`Opção Personalizada — ${config.label}`}
          htmlFor={inputId}
          hint="Opcional · vazio = IA propõe"
        >
          <Input
            id={inputId}
            ref={customInputRef}
            className={styles['field-section__custom-input']}
            data-testid="custom-outro-input"
            placeholder={
              config.key === 'modelTattoos'
                ? 'Ex: dragão fineline no antebraço esquerdo e escrita discreta na costela...'
                : 'Descreva sua opção personalizada (ou deixe vazio para a IA propor opções)...'
            }
            value={state.customValues[config.key] ?? ''}
            onChange={(e) => onCustomChange(config.key, e.target.value)}
          />
        </FieldGroup>
      ) : null}
    </PanelSection>
  );
}
