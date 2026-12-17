import type { PickerFieldConfig } from '../../../core/catalog';
import { Panel } from '../../../shared/components/organisms/Panel/Panel';
import type { CustomFieldKey, PromptDirectorState } from '../../../types/prompt';
import { FieldSection } from '../FieldSection/FieldSection';

interface FieldPickerPanelProps {
  config?: PickerFieldConfig;
  configs?: readonly PickerFieldConfig[];
  state: PromptDirectorState;
  onSelectOption: (key: CustomFieldKey, value: string) => void;
  onClearField: (key: CustomFieldKey) => void;
  onCustomChange: (key: CustomFieldKey, value: string) => void;
  onZoomOption: (key: CustomFieldKey, value: string) => void;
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
    <Panel plain>
      {items.map((item) => (
        <FieldSection
          key={item.key}
          config={item}
          state={state}
          onSelectOption={onSelectOption}
          onClearField={onClearField}
          onCustomChange={onCustomChange}
          onZoomOption={onZoomOption}
        />
      ))}
    </Panel>
  );
}
