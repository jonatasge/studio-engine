import { MAX_HISTORY_ITEMS } from '../../../services/storage';
import type { HistoryEntry } from '../../../types/prompt';
import { Button } from '../../../shared/components/atoms/Button/Button';
import { Panel } from '../../../shared/components/organisms/Panel/Panel';
import { PanelHeader } from '../../../shared/components/organisms/PanelHeader/PanelHeader';
import { PanelSection } from '../../../shared/components/organisms/PanelSection/PanelSection';
import { TrashIcon } from '../../../shared/components/atoms/TrashIcon/TrashIcon';
import { cn } from '../../../shared/utils/cn';
import styles from './HistoryPanel.module.css';

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

interface HistoryPanelProps {
  history: HistoryEntry[];
  isCopied: (key: string) => boolean;
  onOpenEntry: (entry: HistoryEntry) => void;
  onLoadEntry: (entry: HistoryEntry) => void;
  onCopyEntry: (entry: HistoryEntry) => void;
  onDeleteEntry: (id: string) => void;
  onClearAll: () => void;
}

export function HistoryPanel({
  history,
  isCopied,
  onOpenEntry,
  onLoadEntry,
  onCopyEntry,
  onDeleteEntry,
  onClearAll,
}: HistoryPanelProps) {
  return (
    <Panel plain>
      <PanelSection>
        <PanelHeader
          kicker="Histórico"
          title={`Últimos Prompts`}
          action={
            history.length > 0 ? (
              <Button
                iconOnlyMobile
                aria-label="Limpar tudo"
                title="Limpar tudo"
                onClick={onClearAll}
              >
                <TrashIcon />
                <span>Limpar tudo</span>
              </Button>
            ) : null
          }
        />

        <div className={styles['history-panel__list']}>
          {history.length === 0 ? (
            <div className={styles['history-panel__empty']}>
              Nenhum prompt salvo ainda. Clique em <strong>Copiar</strong> ou{' '}
              <strong>Salvar</strong> para guardar até {MAX_HISTORY_ITEMS} prompts.
            </div>
          ) : (
            history.map((entry) => {
              const copied = isCopied(`history:${entry.id}`);
              return (
                <div
                  key={entry.id}
                  className={styles['history-panel__item']}
                  role="button"
                  tabIndex={0}
                  title="Clique para visualizar o prompt completo"
                  data-testid="history-item"
                  onClick={() => onOpenEntry(entry)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      onOpenEntry(entry);
                    }
                  }}
                >
                  <div className={styles['history-panel__item-top']}>
                    <div className={styles['history-panel__item-meta']}>
                      <span className={styles['history-panel__brand']}>{entry.brandLabel}</span>
                      <span className={styles['history-panel__cat']}>{entry.categoryLabel}</span>
                    </div>
                    <span className={styles['history-panel__time']}>
                      {formatTimestamp(entry.createdAt)}
                    </span>
                  </div>
                  <div className={styles['history-panel__summary']}>{entry.summary}</div>
                  <div className={styles['history-panel__snippet']}>{entry.prompt}</div>
                  <div className={styles['history-panel__actions']}>
                    <button
                      type="button"
                      className={styles['history-panel__btn']}
                      aria-label="Remover do histórico"
                      onClick={(event) => {
                        event.stopPropagation();
                        onDeleteEntry(entry.id);
                      }}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                      </svg>
                      <span>Remover</span>
                    </button>
                    <button
                      type="button"
                      className={styles['history-panel__btn']}
                      onClick={(event) => {
                        event.stopPropagation();
                        onLoadEntry(entry);
                      }}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                        <path d="M3 3v5h5" />
                      </svg>
                      <span>Reutilizar</span>
                    </button>
                    <button
                      type="button"
                      className={cn(
                        styles['history-panel__btn'],
                        styles['history-panel__btn--primary']
                      )}
                      onClick={(event) => {
                        event.stopPropagation();
                        onCopyEntry(entry);
                      }}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {copied ? (
                          <polyline points="20 6 9 17 4 12" />
                        ) : (
                          <>
                            <rect x="9" y="9" width="13" height="13" rx="2" />
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                          </>
                        )}
                      </svg>
                      <span>{copied ? 'Copiado!' : 'Copiar'}</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </PanelSection>
    </Panel>
  );
}
