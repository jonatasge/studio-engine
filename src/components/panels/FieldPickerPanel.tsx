import { useEffect, useRef } from 'react';
import type { PickerFieldConfig } from '../../core/catalog';
import { isFieldSelected, isPickerFieldDisabled } from '../../hooks/usePromptDirector';
import type { CustomFieldKey, PromptDirectorState } from '../../types/prompt';
import { TrashIcon } from '../common/ActionIcons';
import { OptionGrid } from '../common/OptionGrid';

interface FieldPickerPanelProps {
  config?: PickerFieldConfig;
  configs?: readonly PickerFieldConfig[];
  state: PromptDirectorState;
  onSelectOption: (key: CustomFieldKey, value: string) => void;
  onClearField: (key: CustomFieldKey) => void;
  onCustomChange: (key: CustomFieldKey, value: string) => void;
  onZoomOption: (key: CustomFieldKey, value: string) => void;
}

function getFieldNote(config: PickerFieldConfig, state: PromptDirectorState): string {
  if (state.mode === 'still' && (config.key === 'attitude' || config.section === 'model' || config.section === 'animal')) {
    return 'Desativado no modo Still / Produto Isolado';
  }
  if (state.references.includes('modelo-cenario') && (config.section === 'model' || config.section === 'animal')) {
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

function FieldSection({
  config,
  state,
  onSelectOption,
  onClearField,
  onCustomChange,
  onZoomOption,
}: {
  config: PickerFieldConfig;
  state: PromptDirectorState;
  onSelectOption: (key: CustomFieldKey, value: string) => void;
  onClearField: (key: CustomFieldKey) => void;
  onCustomChange: (key: CustomFieldKey, value: string) => void;
  onZoomOption: (key: CustomFieldKey, value: string) => void;
}) {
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
    <div className="picker-field-block">
      <div className="panel-header">
        <div>
          <span className="panel-kicker">
            {config.section === 'model' || config.section === 'animal'
              ? 'Aparência do Modelo'
              : 'Direção Fotográfica'}
          </span>
          <h2 className="panel-title">{config.label}</h2>
          {note ? <span className="still-note">{note}</span> : null}
        </div>
        {selected ? (
          <button
            type="button"
            className="secondary-btn"
            title="Deixar este campo para a IA (Outro)"
            onClick={() => onClearField(config.key)}
          >
            <TrashIcon />
            <span>Limpar campo</span>
          </button>
        ) : null}
      </div>

      <OptionGrid
        options={config.options}
        activeValue={activeValue}
        disabled={disabled}
        onSelect={(val) => onSelectOption(config.key, val)}
        onZoom={(val) => onZoomOption(config.key, val)}
      />

      {showCustom ? (
        <div className="custom-outro-wrap">
          <div className="field-label-row">
            <label className="field-label" htmlFor={inputId}>
              Opção Personalizada — {config.label}
            </label>
            <span className="field-hint">Opcional · vazio = IA propõe</span>
          </div>
          <input
            id={inputId}
            ref={customInputRef}
            type="text"
            className="text-input custom-outro-input"
            placeholder="Descreva sua opção personalizada (ou deixe vazio para a IA propor opções)..."
            value={state.customValues[config.key] ?? ''}
            onChange={(e) => onCustomChange(config.key, e.target.value)}
          />
        </div>
      ) : null}
    </div>
  );
}

export function FieldPickerPanel({
  config,
  configs,
  state,
  onSelectOption,
  onClearField,
  onCustomChange,
  onZoomOption,
}: FieldPickerPanelProps) {
  const items = configs ?? (config ? [config] : []);

  return (
    <article className="panel">
      {items.map((item, idx) => (
        <div
          key={item.key}
          className={idx > 0 ? 'panel-section' : undefined}
          style={idx > 0 ? { marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle, rgba(255,255,255,0.08))' } : undefined}
        >
          <FieldSection
            config={item}
            state={state}
            onSelectOption={onSelectOption}
            onClearField={onClearField}
            onCustomChange={onCustomChange}
            onZoomOption={onZoomOption}
          />
        </div>
      ))}
    </article>
  );
}
