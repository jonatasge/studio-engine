import { MAX_HISTORY_ITEMS } from '../../services/storage';
import type { HistoryEntry } from '../../types/prompt';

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
    <article className="panel history-panel">
      <div className="panel-header">
        <div>
          <span className="panel-kicker">Histórico Local</span>
          <h2 className="panel-title">Últimos {MAX_HISTORY_ITEMS} Prompts</h2>
        </div>
        {history.length > 0 ? (
          <button type="button" className="inline-link-btn" onClick={onClearAll}>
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
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
            <span>Limpar tudo</span>
          </button>
        ) : null}
      </div>

      <div className="history-list">
        {history.length === 0 ? (
          <div className="history-empty">
            Nenhum prompt salvo ainda. Clique em <strong>Copiar Prompt</strong> ou{' '}
            <strong>Salvar</strong> para guardar até {MAX_HISTORY_ITEMS} direções localmente.
          </div>
        ) : (
          history.map((entry) => {
            const copied = isCopied(`history:${entry.id}`);
            return (
              <div
                key={entry.id}
                className="history-item"
                role="button"
                tabIndex={0}
                title="Clique para visualizar o prompt completo"
                onClick={() => onOpenEntry(entry)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onOpenEntry(entry);
                  }
                }}
              >
                <div className="history-item-top">
                  <div className="history-item-meta">
                    <span className="history-brand">{entry.brandLabel}</span>
                    <span className="history-cat">{entry.categoryLabel}</span>
                  </div>
                  <span className="history-time">{formatTimestamp(entry.createdAt)}</span>
                </div>
                <div className="history-summary">{entry.summary}</div>
                <div className="history-snippet">{entry.prompt}</div>
                <div className="history-actions">
                  <button
                    type="button"
                    className="history-btn is-primary"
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
                    className="history-btn"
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
                  <button
                    type="button"
                    className="history-btn is-danger"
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
                </div>
              </div>
            );
          })
        )}
      </div>
    </article>
  );
}
