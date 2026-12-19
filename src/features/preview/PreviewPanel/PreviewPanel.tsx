import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { buildPrompt, detectCombinationConflicts } from '../../../core/prompt-builder';
import type { CustomFieldKey, PromptDirectorState, PromptLanguage } from '../../../types/prompt';
import { Button } from '../../../shared/components/atoms/Button/Button';
import { CopyButton } from '../../../shared/components/molecules/CopyButton/CopyButton';
import { PanelHeader } from '../../../shared/components/organisms/PanelHeader/PanelHeader';
import { SaveIcon } from '../../../shared/components/atoms/SaveIcon/SaveIcon';
import { SegmentedSwitch } from '../../../shared/components/molecules/SegmentedSwitch/SegmentedSwitch';
import { cn } from '../../../shared/utils/cn';
import { SelectedParamsBar } from '../SelectedParamsBar/SelectedParamsBar';
import styles from './PreviewPanel.module.css';

interface PreviewPanelProps {
  state: PromptDirectorState;
  copied: boolean;
  saved: boolean;
  flash: boolean;
  mobileExpanded: boolean;
  onSetMobileExpanded: (expanded: boolean) => void;
  onChangeLanguage: (lang: PromptLanguage) => void;
  onCopyPrompt: (prompt: string) => void;
  onSaveHistory: () => void;
  onClearSelections: () => void;
  onJumpToParam: (key: CustomFieldKey) => void;
  onRemoveParam: (key: CustomFieldKey, value?: string) => void;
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
  mobileExpanded,
  onSetMobileExpanded,
  onChangeLanguage,
  onCopyPrompt,
  onSaveHistory,
  onClearSelections,
  onJumpToParam,
  onRemoveParam,
}: PreviewPanelProps) {
  const asideRef = useRef<HTMLElement | null>(null);
  const dragRef = useRef<{ startY: number; lastDeltaY: number; active: boolean }>({
    startY: 0,
    lastDeltaY: 0,
    active: false,
  });
  const [isDragging, setIsDragging] = useState(false);

  const finishSheetDrag = useCallback(() => {
    if (!dragRef.current.active) return;
    const deltaY = dragRef.current.lastDeltaY;
    dragRef.current.active = false;
    setIsDragging(false);
    asideRef.current?.style.removeProperty('--sheet-drag-y');
    asideRef.current?.style.removeProperty('--sheet-drag-height');

    if (Math.abs(deltaY) < 8) {
      onSetMobileExpanded(!mobileExpanded);
    } else if (!mobileExpanded && deltaY < -40) {
      onSetMobileExpanded(true);
    } else if (mobileExpanded && deltaY > 40) {
      onSetMobileExpanded(false);
    }
  }, [mobileExpanded, onSetMobileExpanded]);

  useEffect(() => {
    if (!isDragging) return;

    const onPointerMove = (event: PointerEvent) => {
      if (!dragRef.current.active) return;
      const deltaY = event.clientY - dragRef.current.startY;
      dragRef.current.lastDeltaY = deltaY;
      if (mobileExpanded) {
        const clampedY = Math.max(0, Math.min(320, deltaY));
        asideRef.current?.style.setProperty('--sheet-drag-y', `${clampedY}px`);
      } else {
        const revealHeight = Math.max(0, Math.min(480, -deltaY));
        asideRef.current?.style.setProperty('--sheet-drag-height', `${revealHeight}px`);
      }
    };

    const onPointerUp = () => finishSheetDrag();

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [isDragging, mobileExpanded, finishSheetDrag]);

  const handleSheetPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;
    dragRef.current = { startY: event.clientY, lastDeltaY: 0, active: true };
    setIsDragging(true);
  };

  const prompt = useMemo(() => buildPrompt(state), [state]);
  const { warnings } = useMemo(() => detectCombinationConflicts(state), [state]);

  const wordCount = prompt.trim() ? prompt.trim().split(/\s+/).length : 0;
  const charCount = prompt.length;
  const refsCount =
    (state.includeProduct ? state.references.length : 0) + (state.modelReference ? 1 : 0);

  return (
    <>
      <div
        className={cn(
          styles['preview-panel__backdrop'],
          mobileExpanded && styles['preview-panel__backdrop--open']
        )}
        aria-hidden={!mobileExpanded}
        data-testid="sheet-backdrop"
        onClick={() => onSetMobileExpanded(false)}
      />
      <aside
        ref={asideRef}
        className={cn(
          styles['preview-panel'],
          mobileExpanded && styles['preview-panel--expanded'],
          isDragging && styles['preview-panel--dragging']
        )}
        aria-label="Resultado do prompt e seleções"
        data-testid="flow-output"
        data-expanded={mobileExpanded ? 'true' : 'false'}
      >
        <div
          className={styles['preview-panel__sheet-bar']}
          data-testid="sheet-handle-bar"
          role="button"
          tabIndex={0}
          aria-label={mobileExpanded ? 'Recolher painel de prompt' : 'Expandir painel de prompt'}
          onPointerDown={handleSheetPointerDown}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onSetMobileExpanded(!mobileExpanded);
            }
          }}
        >
          <div className={styles['preview-panel__sheet-pill']} />
        </div>

        <SelectedParamsBar
          variant="embedded"
          testId="mobile-selected-strip"
          state={state}
          onJumpToParam={(key) => {
            onSetMobileExpanded(false);
            onJumpToParam(key);
          }}
          onRemoveParam={onRemoveParam}
          onClearAll={onClearSelections}
        />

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
              size="sm"
              className={cn(saved && styles['preview-panel__save-btn--saved'])}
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
            <CopyButton size="sm" copied={copied} onClick={() => onCopyPrompt(prompt)} />
          </div>
        </div>
      </aside>
    </>
  );
}
