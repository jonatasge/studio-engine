import type { HistoryEntry } from '../../../types/prompt';
import { CopyButton } from '../../../shared/components/CopyButton/CopyButton';
import { Modal } from '../../../shared/components/Modal/Modal';
import './HistoryDetailModal.css';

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

interface HistoryDetailModalProps {
  entry: HistoryEntry | null;
  copied: boolean;
  onClose: () => void;
  onCopy: (entry: HistoryEntry) => void;
  onLoad: (entry: HistoryEntry) => void;
  onDelete: (id: string) => void;
}

export function HistoryDetailModal({
  entry,
  copied,
  onClose,
  onCopy,
  onLoad,
  onDelete,
}: HistoryDetailModalProps) {
  if (!entry) return null;

  const words = entry.prompt.trim() ? entry.prompt.trim().split(/\s+/).length : 0;

  return (
    <Modal
      open={Boolean(entry)}
      onClose={onClose}
      kicker="Histórico // Visualização Completa"
      title={entry.brandLabel}
      meta={
        <>
          <span>{entry.categoryLabel}</span>
          <span>·</span>
          <span>{formatTimestamp(entry.createdAt)}</span>
        </>
      }
      footer={
        <>
          <span className="modal-stats">
            {words} palavras · {entry.prompt.length} caracteres
          </span>
          <div className="modal-actions">
            <button
              type="button"
              className="secondary-btn modal-delete-btn"
              onClick={() => {
                onDelete(entry.id);
                onClose();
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
              className="secondary-btn"
              onClick={() => {
                onLoad(entry);
                onClose();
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
            <CopyButton
              copied={copied}
              className="copy-btn modal-copy-btn"
              onClick={() => onCopy(entry)}
            />
          </div>
        </>
      }
    >
      <div className="modal-summary">{entry.summary}</div>
      <div className="modal-prompt-box">{entry.prompt}</div>
    </Modal>
  );
}
