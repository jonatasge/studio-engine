import { OPTION_PLACEHOLDER_IMAGE } from '../../../core/catalog';
import { TrashIcon } from '../../../shared/components/atoms/TrashIcon/TrashIcon';
import { cn } from '../../../shared/utils/cn';
import type { BoardItem } from '../board-items';
import styles from './BoardCard.module.css';

interface BoardCardProps {
  item: BoardItem;
  onSwap: () => void;
  onRemove: () => void;
}

export function BoardCard({ item, onSwap, onRemove }: BoardCardProps) {
  return (
    <article
      className={cn(styles['board-card'], item.isConflict && styles['board-card--conflict'])}
      data-testid="board-card"
      data-field={item.key}
    >
      <div
        className={styles['board-card__surface']}
        role="button"
        tabIndex={0}
        aria-label={`Trocar ${item.fieldLabel}: ${item.label}`}
        onClick={onSwap}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onSwap();
          }
        }}
      >
        <div className={styles['board-card__media']}>
          <img
            className={styles['board-card__img']}
            src={item.imageUrl}
            alt={`${item.fieldLabel}: ${item.label}`}
            loading="lazy"
            decoding="async"
            onError={(event) => {
              if (event.currentTarget.src !== OPTION_PLACEHOLDER_IMAGE) {
                event.currentTarget.src = OPTION_PLACEHOLDER_IMAGE;
              }
            }}
          />
          {item.isConflict ? (
            <span
              className={styles['board-card__conflict-badge']}
              title="Conflito de combinação detectado"
            >
              Conflito
            </span>
          ) : null}
        </div>

        <div className={styles['board-card__body']}>
          <span className={styles['board-card__kicker']}>{item.fieldLabel}</span>
          <h3 className={styles['board-card__title']}>{item.label}</h3>
        </div>
      </div>

      <div className={styles['board-card__actions']}>
        <button
          type="button"
          className={styles['board-card__action-btn']}
          aria-label={`Trocar ${item.label}`}
          title={`Trocar ${item.fieldLabel}`}
          onClick={onSwap}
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
            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
          </svg>
          <span>Trocar</span>
        </button>
        <button
          type="button"
          className={cn(styles['board-card__action-btn'], styles['board-card__action-btn--danger'])}
          aria-label={`Remover ${item.label}`}
          title={`Remover ${item.fieldLabel}`}
          onClick={onRemove}
        >
          <TrashIcon />
        </button>
      </div>
    </article>
  );
}
