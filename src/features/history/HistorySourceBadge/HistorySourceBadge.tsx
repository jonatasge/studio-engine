import type { HistoryEntrySource } from '../../../types/prompt';
import { SaveIcon } from '../../../shared/components/atoms/SaveIcon/SaveIcon';
import { cn } from '../../../shared/utils/cn';
import styles from './HistorySourceBadge.module.css';

interface HistorySourceBadgeProps {
  source?: HistoryEntrySource;
}

const SOURCE_CONFIG: Record<HistoryEntrySource, { label: string }> = {
  saved: { label: 'Salvo' },
  copied: { label: 'Copiado' },
};

/** Visual pill distinguishing explicitly saved history entries from copied ones. */
export function HistorySourceBadge({ source }: HistorySourceBadgeProps) {
  if (!source) return null;

  const { label } = SOURCE_CONFIG[source];

  return (
    <span
      className={cn(
        styles['history-source-badge'],
        source === 'saved'
          ? styles['history-source-badge--saved']
          : styles['history-source-badge--copied']
      )}
      data-source={source}
    >
      {source === 'saved' ? (
        <SaveIcon />
      ) : (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )}
      <span>{label}</span>
    </span>
  );
}
