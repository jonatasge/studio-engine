import { Fragment, useMemo } from 'react';
import { ALL_PICKER_FIELDS } from '../../../core/catalog';
import { buildPrompt, detectCombinationConflicts } from '../../../core/prompt-builder';
import { isFieldSelected } from '../../director/usePromptDirector';
import type { PromptDirectorState, PromptLanguage } from '../../../types/prompt';
import { Button } from '../../../shared/components/atoms/Button/Button';
import { CopyButton } from '../../../shared/components/molecules/CopyButton/CopyButton';
import { PanelHeader } from '../../../shared/components/organisms/PanelHeader/PanelHeader';
import { SaveIcon } from '../../../shared/components/atoms/SaveIcon/SaveIcon';
import { SegmentedSwitch } from '../../../shared/components/molecules/SegmentedSwitch/SegmentedSwitch';
import { TrashIcon } from '../../../shared/components/atoms/TrashIcon/TrashIcon';
import { cn } from '../../../shared/utils/cn';
import styles from './PreviewPanel.module.css';

interface PreviewPanelProps {
  state: PromptDirectorState;
  copied: boolean;
  flash: boolean;
  mobileExpanded: boolean;
  onToggleMobileExpanded: () => void;
  onChangeLanguage: (lang: PromptLanguage) => void;
  onCopyPrompt: (prompt: string) => void;
  onSaveHistory: () => void;
  onClearSelections: () => void;
  onRandomizeDirection: () => void;
  onRandomizeModel: () => void;
}

function renderHighlightedPrompt(prompt: string) {
  const parts = prompt.split(/(\[[^\]]+\])/g);
  return parts.map((part, idx) =>
    part.startsWith('[') && part.endsWith(']') ? (
      <span key={idx} className={styles['preview-panel__tag']}>
        {part}
      </span>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
}

export function PreviewPanel({
  state,
  copied,
  flash,
  mobileExpanded,
  onToggleMobileExpanded,
  onChangeLanguage,
  onCopyPrompt,
  onSaveHistory,
  onClearSelections,
  onRandomizeDirection,
  onRandomizeModel,
}: PreviewPanelProps) {
  const prompt = useMemo(() => buildPrompt(state), [state]);
  const { warnings } = useMemo(() => detectCombinationConflicts(state), [state]);

  const selectedFields = useMemo(
    () => ALL_PICKER_FIELDS.filter((f) => isFieldSelected(state, f.key)),
    [state]
  );

  const wordCount = prompt.trim() ? prompt.trim().split(/\s+/).length : 0;
  const charCount = prompt.length;
  const refsCount = state.includeProduct ? state.references.length : 0;

  return (
    <aside
      className={cn(styles['preview-panel'], mobileExpanded && styles['preview-panel--expanded'])}
      aria-label="Resultado do prompt e seleções"
      data-testid="flow-output"
      data-expanded={mobileExpanded ? 'true' : 'false'}
    >
      <div className={styles['preview-panel__sheet-bar']}>
        <div>
          <div className={styles['preview-panel__sheet-pill']} />
          <span className={styles['preview-panel__sheet-title']}>
            {selectedFields.length > 0
              ? `Seleções (${selectedFields.length})`
              : 'Direção Livre (IA)'}
          </span>
        </div>
        <div className={styles['preview-panel__sheet-actions']} data-testid="sheet-handle-actions">
          <CopyButton
            size="compact"
            label="Copiar"
            copied={copied}
            onClick={() => onCopyPrompt(prompt)}
          />
          <button
            type="button"
            className={styles['preview-panel__sheet-toggle']}
            onClick={onToggleMobileExpanded}
          >
            {mobileExpanded ? 'Recolher ▼' : 'Expandir ▲'}
          </button>
        </div>
      </div>

      <div className={styles['preview-panel__body']}>
        <PanelHeader
          borderless
          kicker="Saída em Tempo Real"
          title="Prompt Gerado"
          action={
            <div className={styles['preview-panel__toolbar']}>
              <SegmentedSwitch
                ariaLabel="Idioma do prompt"
                value={state.language}
                onChange={onChangeLanguage}
                options={[
                  { id: 'pt', label: 'PT' },
                  { id: 'en', label: 'EN' },
                ]}
              />
            </div>
          }
        />

        {warnings.length > 0 ? (
          <div className={styles['preview-panel__warnings']} data-testid="combination-warnings">
            {warnings.map((w, i) => (
              <div key={i}>{w}</div>
            ))}
          </div>
        ) : null}

        <div
          className={cn(
            styles['preview-panel__surface'],
            flash && styles['preview-panel__surface--flash']
          )}
          role="region"
          aria-live="polite"
          aria-label="Preview do prompt gerado"
        >
          {renderHighlightedPrompt(prompt)}
        </div>

        <div className={styles['preview-panel__stats']} data-testid="prompt-stats">
          <span>
            {wordCount} palavras · {charCount} caracteres
          </span>
          <span>
            {refsCount} {refsCount === 1 ? 'referência travada' : 'referências travadas'}
          </span>
        </div>

        <div className={styles['preview-panel__randomize-bar']}>
          <Button size="sm" title="Sortear direção" onClick={onRandomizeDirection}>
            <span>🎲 Direção</span>
          </Button>
          <Button
            size="sm"
            disabled={state.references.includes('modelo-cenario')}
            title={
              state.references.includes('modelo-cenario')
                ? 'Desativado porque "Ref. de Modelo / Cenário" está marcado'
                : 'Sortear modelo'
            }
            onClick={onRandomizeModel}
          >
            <span>🎲 Modelo</span>
          </Button>
        </div>

        <div className={styles['preview-panel__action-bar']}>
          <Button
            size="sm"
            title="Limpar parâmetros de direção e modelo"
            onClick={onClearSelections}
          >
            <TrashIcon />
            <span>Limpar</span>
          </Button>
          <Button size="sm" title="Salvar no histórico" onClick={onSaveHistory}>
            <SaveIcon />
            <span>Salvar</span>
          </Button>
          <CopyButton size="sm" copied={copied} onClick={() => onCopyPrompt(prompt)} />
        </div>
      </div>
    </aside>
  );
}
