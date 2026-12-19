import { Fragment, useMemo } from 'react';
import { buildPrompt, detectCombinationConflicts } from '../../../core/prompt-builder';
import type { PromptDirectorState, PromptLanguage } from '../../../types/prompt';
import { Button } from '../../../shared/components/atoms/Button/Button';
import { CopyButton } from '../../../shared/components/molecules/CopyButton/CopyButton';
import { PanelHeader } from '../../../shared/components/organisms/PanelHeader/PanelHeader';
import { SaveIcon } from '../../../shared/components/atoms/SaveIcon/SaveIcon';
import { SegmentedSwitch } from '../../../shared/components/molecules/SegmentedSwitch/SegmentedSwitch';
import { cn } from '../../../shared/utils/cn';
import styles from './PreviewPanel.module.css';

interface PreviewPanelProps {
  state: PromptDirectorState;
  copied: boolean;
  saved: boolean;
  flash: boolean;
  onChangeLanguage: (lang: PromptLanguage) => void;
  onCopyPrompt: (prompt: string) => void;
  onSaveHistory: () => void;
  onBackToBoard: () => void;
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
  saved,
  flash,
  onChangeLanguage,
  onCopyPrompt,
  onSaveHistory,
  onBackToBoard,
}: PreviewPanelProps) {
  const prompt = useMemo(() => buildPrompt(state), [state]);
  const { warnings } = useMemo(() => detectCombinationConflicts(state), [state]);

  const wordCount = prompt.trim() ? prompt.trim().split(/\s+/).length : 0;
  const charCount = prompt.length;
  const refsCount =
    (state.includeProduct ? state.references.length : 0) + (state.modelReference ? 1 : 0);

  return (
    <main
      className={styles['preview-panel']}
      aria-label="Visualização do prompt gerado"
      data-testid="flow-output"
    >
      <div className={styles['preview-panel__card']}>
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

        <div className={styles['preview-panel__footer']}>
          <div className={styles['preview-panel__stats']} data-testid="prompt-stats">
            <span className={styles['preview-panel__stat']}>
              {wordCount} {wordCount === 1 ? 'palavra' : 'palavras'}
            </span>
            <span className={styles['preview-panel__stat-sep']} aria-hidden="true">
              •
            </span>
            <span className={styles['preview-panel__stat']}>
              {charCount} {charCount === 1 ? 'caractere' : 'caracteres'}
            </span>
            <span className={styles['preview-panel__stat-sep']} aria-hidden="true">
              •
            </span>
            <span className={styles['preview-panel__stat']}>
              {refsCount} {refsCount === 1 ? 'referência travada' : 'referências'}
            </span>
          </div>

          <div className={styles['preview-panel__action-bar']}>
            <Button
              className={styles['preview-panel__action-btn']}
              onClick={onBackToBoard}
              data-testid="prompt-back-btn"
            >
              Voltar ao Quadro
            </Button>
            <Button
              className={cn(
                styles['preview-panel__action-btn'],
                saved && styles['preview-panel__save-btn--saved']
              )}
              title={saved ? 'Prompt já salvo no histórico' : 'Salvar no histórico'}
              onClick={onSaveHistory}
            >
              {saved ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <SaveIcon />
              )}
              <span>{saved ? 'Salvo' : 'Salvar'}</span>
            </Button>
            <CopyButton
              className={styles['preview-panel__action-btn']}
              copied={copied}
              onClick={() => onCopyPrompt(prompt)}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
