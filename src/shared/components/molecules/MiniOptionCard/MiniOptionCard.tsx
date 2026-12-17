import { OPTION_PLACEHOLDER_IMAGE } from '../../../../core/catalog';
import { cn } from '../../../utils/cn';
import styles from './MiniOptionCard.module.css';

interface MiniOptionCardProps {
  label: string;
  title: string;
  imageUrl: string;
  removeLabel: string;
  isConflict?: boolean;
  onSelect: () => void;
  onRemove: () => void;
}

export function MiniOptionCard({
  label,
  title,
  imageUrl,
  removeLabel,
  isConflict = false,
  onSelect,
  onRemove,
}: MiniOptionCardProps) {
  return (
    <div
      className={cn(styles['mini-option-card'], isConflict && styles['mini-option-card--conflict'])}
      title={title}
      data-testid="mini-option-card"
      data-conflict={isConflict ? 'true' : 'false'}
      onClick={onSelect}
    >
      <div className={styles['mini-option-card__thumb-wrap']}>
        <img
          className={styles['mini-option-card__thumb']}
          src={imageUrl}
          alt=""
          onError={(event) => {
            if (event.currentTarget.src !== OPTION_PLACEHOLDER_IMAGE) {
              event.currentTarget.src = OPTION_PLACEHOLDER_IMAGE;
            }
          }}
        />
        <button
          type="button"
          className={styles['mini-option-card__remove']}
          aria-label={removeLabel}
          onClick={(event) => {
            event.stopPropagation();
            onRemove();
          }}
        >
          ×
        </button>
      </div>
      <div className={styles['mini-option-card__body']}>
        <span className={styles['mini-option-card__name']}>
          {isConflict ? '⚠ ' : ''}
          {label}
        </span>
      </div>
    </div>
  );
}
