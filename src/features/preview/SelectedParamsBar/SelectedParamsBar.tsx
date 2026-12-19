import { useMemo } from 'react';
import { ALL_PICKER_FIELDS, OPTION_PLACEHOLDER_IMAGE } from '../../../core/catalog';
import { detectCombinationConflicts } from '../../../core/prompt-builder';
import { TrashIcon } from '../../../shared/components/atoms/TrashIcon/TrashIcon';
import { MiniOptionCard } from '../../../shared/components/molecules/MiniOptionCard/MiniOptionCard';
import type { CustomFieldKey, PromptDirectorState } from '../../../types/prompt';
import { isFieldSelected } from '../../director/usePromptDirector';
import { cn } from '../../../shared/utils/cn';
import styles from './SelectedParamsBar.module.css';

interface SelectedParamsBarProps {
  state: PromptDirectorState;
  variant?: 'dock' | 'embedded';
  testId?: string;
  onJumpToParam: (key: CustomFieldKey) => void;
  onRemoveParam: (key: CustomFieldKey, value?: string) => void;
  onClearAll: () => void;
}

export function SelectedParamsBar({
  state,
  variant = 'dock',
  testId = 'selected-strip',
  onJumpToParam,
  onRemoveParam,
  onClearAll,
}: SelectedParamsBarProps) {
  const { conflictingFields } = useMemo(() => detectCombinationConflicts(state), [state]);
  const selectedFields = useMemo(
    () => ALL_PICKER_FIELDS.filter((f) => isFieldSelected(state, f.key)),
    [state]
  );

  return (
    <section
      className={cn(
        styles['selected-params-bar'],
        variant === 'dock'
          ? styles['selected-params-bar--dock']
          : styles['selected-params-bar--embedded']
      )}
      aria-label="Parâmetros selecionados"
    >
      <div className={styles['selected-params-bar__inner']}>
        <span className={styles['selected-params-bar__kicker']}>
          Parâmetros Selecionados{selectedFields.length > 0 ? ` (${selectedFields.length})` : ''}
        </span>
        {selectedFields.length === 0 ? (
          <div className={styles['selected-params-bar__strip--empty']} data-testid={testId}>
            <span className={styles['selected-params-bar__empty-text']}>
              Nenhum parâmetro fixado — a IA escolhe livremente.
            </span>
          </div>
        ) : (
          <div className={styles['selected-params-bar__strip']} data-testid={testId}>
            {selectedFields.flatMap((f) => {
              const isConflict = conflictingFields.has(f.key);

              if (f.isMultiSelect) {
                const vals = state[f.key] as readonly string[];
                return vals.map((val) => {
                  const opt = f.options.find((o) => o.id === val) ?? f.options[0]!;
                  const imgUrl = opt.imageUrl ?? OPTION_PLACEHOLDER_IMAGE;
                  const customText = (state.customValues[f.key] ?? '').trim();
                  const label =
                    val === 'outro'
                      ? customText || `${f.label}: Outro`
                      : (opt.shortLabel ?? opt.label);
                  return (
                    <MiniOptionCard
                      key={`${f.key}:${val}`}
                      label={label}
                      title={`${f.label}: ${label}`}
                      imageUrl={imgUrl}
                      removeLabel={`Remover ${label}`}
                      isConflict={isConflict}
                      onSelect={() => onJumpToParam(f.key)}
                      onRemove={() => onRemoveParam(f.key, val)}
                    />
                  );
                });
              }

              const val = state[f.key] as string;
              const opt = f.options.find((o) => o.id === val) ?? f.options[0]!;
              const imgUrl = opt.imageUrl ?? OPTION_PLACEHOLDER_IMAGE;
              const customText = (state.customValues[f.key] ?? '').trim();
              const label =
                val === 'outro' ? customText || `${f.label}: Outro` : (opt.shortLabel ?? opt.label);

              return [
                <MiniOptionCard
                  key={f.key}
                  label={label}
                  title={`${f.label}: ${label}`}
                  imageUrl={imgUrl}
                  removeLabel={`Remover ${f.label}`}
                  isConflict={isConflict}
                  onSelect={() => onJumpToParam(f.key)}
                  onRemove={() => onRemoveParam(f.key)}
                />,
              ];
            })}
            <button
              type="button"
              className={styles['selected-params-bar__clear-btn']}
              title="Limpar parâmetros de direção e modelo"
              onClick={onClearAll}
            >
              <TrashIcon />
              <span>Limpar tudo</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
