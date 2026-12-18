import type { HistoryEntry, HistoryEntrySource } from '../../../types/prompt';
import { Button } from '../../../shared/components/atoms/Button/Button';
import { CopyButton } from '../../../shared/components/molecules/CopyButton/CopyButton';
import { Modal } from '../../../shared/components/organisms/Modal/Modal';
import { HistorySourceBadge } from '../HistorySourceBadge/HistorySourceBadge';
import styles from './HistoryDetailModal.module.css';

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
  onDelete: (id: string, source?: HistoryEntrySource) => void;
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
  const charCount = entry.prompt.length;
  const refsCount =
    (entry.state.includeProduct ? entry.state.references.length : 0) +
    (entry.state.modelReference ? 1 : 0);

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
          {entry.source ? (
            <>
              <span>·</span>
              <HistorySourceBadge source={entry.source} />
            </>
          ) : null}
        </>
      }
      footer={
        <span className={styles['history-detail-modal__stats']}>
          {words} {words === 1 ? 'palavra' : 'palavras'} · {charCount}{' '}
          {charCount === 1 ? 'caractere' : 'caracteres'} · {refsCount}{' '}
          {refsCount === 1 ? 'referência travada' : 'referências'}
        </span>
      }
      footerActions={
        <>
          <Button
            className={styles['history-detail-modal__delete-btn']}
            onClick={() => {
              onDelete(entry.id, entry.source);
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
          </Button>
          <Button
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
          </Button>
          <CopyButton size="modal" copied={copied} onClick={() => onCopy(entry)} />
        </>
      }
    >
      <div className={styles['history-detail-modal__summary']}>{entry.summary}</div>
      <div className={styles['history-detail-modal__prompt-box']}>{entry.prompt}</div>
    </Modal>
  );
}
