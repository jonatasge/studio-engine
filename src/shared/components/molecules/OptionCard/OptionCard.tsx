import { OPTION_PLACEHOLDER_IMAGE } from '../../../../core/catalog';
import type { CatalogOption } from '../../../../types/prompt';
import { cn } from '../../../utils/cn';
import styles from './OptionCard.module.css';

interface OptionCardProps {
  option: CatalogOption<string>;
  isActive: boolean;
  onSelect: (id: string) => void;
  onZoom?: (id: string) => void;
}

export function OptionCard({ option, isActive, onSelect, onZoom }: OptionCardProps) {
  const imgUrl = option.imageUrl ?? OPTION_PLACEHOLDER_IMAGE;

  return (
    <div
      className={cn(styles['option-card'], isActive && styles['option-card--active'])}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      data-testid="option-card"
      onClick={() => onSelect(option.id)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(option.id);
        }
      }}
    >
      <div className={styles['option-card__thumb-wrap']}>
        <img
          className={styles['option-card__thumb']}
          src={imgUrl}
          alt={`Pré-visualização: ${option.label}`}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            if (event.currentTarget.src !== OPTION_PLACEHOLDER_IMAGE) {
              event.currentTarget.src = OPTION_PLACEHOLDER_IMAGE;
            }
          }}
        />
        {onZoom && option.id !== 'outro' ? (
          <button
            type="button"
            className={styles['option-card__zoom-btn']}
            aria-label={`Ampliar ${option.label}`}
            title="Ampliar / Detalhes"
            data-testid="option-zoom-btn"
            onClick={(event) => {
              event.stopPropagation();
              onZoom(option.id);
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
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
              <line x1="11" y1="8" x2="11" y2="14" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </button>
        ) : null}
      </div>
      <div className={styles['option-card__body']}>
        <span className={styles['option-card__name']}>{option.label}</span>
        <span className={styles['option-card__indicator']} aria-hidden="true" />
      </div>
    </div>
  );
}
