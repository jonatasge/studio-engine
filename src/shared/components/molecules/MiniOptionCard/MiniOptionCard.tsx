import { OPTION_PLACEHOLDER_IMAGE } from '../../../../core/catalog';
import './MiniOptionCard.css';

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
      className={`mini-option-card${isConflict ? ' is-conflict' : ''}`}
      title={title}
      onClick={onSelect}
    >
      <div className="mini-option-thumb-wrap">
        <img
          className="mini-option-thumb"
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
          className="mini-option-remove"
          aria-label={removeLabel}
          onClick={(event) => {
            event.stopPropagation();
            onRemove();
          }}
        >
          ×
        </button>
      </div>
      <div className="mini-option-body">
        <span className="mini-option-name">
          {isConflict ? '⚠ ' : ''}
          {label}
        </span>
      </div>
    </div>
  );
}
