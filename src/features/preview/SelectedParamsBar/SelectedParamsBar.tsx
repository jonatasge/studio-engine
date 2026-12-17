import { useMemo } from 'react';
import { ALL_PICKER_FIELDS, OPTION_PLACEHOLDER_IMAGE } from '../../../core/catalog';
import { detectCombinationConflicts } from '../../../core/prompt-builder';
import { CardGrid } from '../../../shared/components/molecules/CardGrid/CardGrid';
import { MiniOptionCard } from '../../../shared/components/molecules/MiniOptionCard/MiniOptionCard';
import type { CustomFieldKey, PromptDirectorState } from '../../../types/prompt';
import { isFieldSelected } from '../../director/usePromptDirector';
import './SelectedParamsBar.css';

interface SelectedParamsBarProps {
  state: PromptDirectorState;
  onJumpToParam: (key: CustomFieldKey) => void;
  onRemoveParam: (key: CustomFieldKey) => void;
}

export function SelectedParamsBar({ state, onJumpToParam, onRemoveParam }: SelectedParamsBarProps) {
  const { conflictingFields } = useMemo(() => detectCombinationConflicts(state), [state]);
  const selectedFields = useMemo(
    () => ALL_PICKER_FIELDS.filter((f) => isFieldSelected(state, f.key)),
    [state]
  );

  return (
    <section className="selected-params-bar" aria-label="Parâmetros selecionados">
      <div className="selected-params-bar-inner">
        <span className="panel-kicker">
          Parâmetros Selecionados{selectedFields.length > 0 ? ` (${selectedFields.length})` : ''}
        </span>
        {selectedFields.length === 0 ? (
          <div className="selected-mini-strip is-empty">
            <span className="mini-strip-empty">
              Nenhum parâmetro fixado — a IA escolhe livremente.
            </span>
          </div>
        ) : (
          <CardGrid className="selected-mini-strip">
            {selectedFields.map((f) => {
              const val = state[f.key] as string;
              const opt = f.options.find((o) => o.id === val) ?? f.options[0]!;
              const imgUrl = opt.imageUrl ?? OPTION_PLACEHOLDER_IMAGE;
              const customText = (state.customValues[f.key] ?? '').trim();
              const label =
                val === 'outro' ? customText || `${f.label}: Outro` : (opt.shortLabel ?? opt.label);
              const isConflict = conflictingFields.has(f.key);

              return (
                <MiniOptionCard
                  key={f.key}
                  label={label}
                  title={`${f.label}: ${label}`}
                  imageUrl={imgUrl}
                  removeLabel={`Remover ${f.label}`}
                  isConflict={isConflict}
                  onSelect={() => onJumpToParam(f.key)}
                  onRemove={() => onRemoveParam(f.key)}
                />
              );
            })}
          </CardGrid>
        )}
      </div>
    </section>
  );
}
