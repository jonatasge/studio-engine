import { useEffect, useRef } from 'react';
import styles from './FieldSection.module.css';
import type { PickerFieldConfig } from '../../../core/catalog';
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
    state.references.includes('modelo-cenario') &&
    (config.section === 'model' || config.section === 'animal')
  ) {
    return 'Desativado porque "Ref. de Modelo / Cenário" está marcado';
  }
  if (state.modelSubjectType === 'animal' && config.key.startsWith('model')) {
    return 'Desativado no modo Modelo Animal';
  }
  if (state.modelSubjectType === 'pessoa' && config.key.startsWith('animal')) {
    return 'Desativado no modo Modelo Pessoa';
  }
  if (
    state.angleVertical === 'vista-topo' &&
    (config.key === 'angleHorizontal' || config.key === 'angleRoll')
  ) {
    return 'Ignorado em Vista de Topo (90°)';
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
  const activeValue = selected ? (state[config.key] as string) : '';
  const showCustom = selected && activeValue === 'outro';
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
            placeholder="Descreva sua opção personalizada (ou deixe vazio para a IA propor opções)..."
            value={state.customValues[config.key] ?? ''}
            onChange={(e) => onCustomChange(config.key, e.target.value)}
          />
        </FieldGroup>
      ) : null}
    </PanelSection>
  );
}
