import { cn } from '../../../shared/utils/cn';
import styles from './BoardAddCard.module.css';

interface BoardAddCardProps {
  categoryLabel: string;
  isEmptySection: boolean;
  onAdd: () => void;
}

export function BoardAddCard({ categoryLabel, isEmptySection, onAdd }: BoardAddCardProps) {
  const label = isEmptySection ? `Adicionar parâmetro em ${categoryLabel}` : 'Adicionar';

  return (
    <button
      type="button"
      className={cn(styles['board-add-card'], isEmptySection && styles['board-add-card--empty'])}
      data-testid="board-add-card"
      onClick={onAdd}
    >
      <span className={styles['board-add-card__icon']} aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </span>
      <span className={styles['board-add-card__label']}>{label}</span>
      {!isEmptySection ? (
        <span className={styles['board-add-card__hint']}>{categoryLabel}</span>
      ) : null}
    </button>
  );
}
