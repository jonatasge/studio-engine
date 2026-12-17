import type { ReactNode } from 'react';
import type { CatalogOption } from '../../../../types/prompt';
import './ChipGroup.css';

interface ChipGroupProps<T extends string> {
  options: readonly CatalogOption<T>[];
  selectedValue: T;
  onSelect: (value: T) => void;
  className?: string;
  ariaLabel?: string;
  renderIcon?: (id: T) => ReactNode;
}

export function ChipGroup<T extends string>({
  options,
  selectedValue,
  onSelect,
  className = 'chips-wrap',
  ariaLabel,
  renderIcon,
}: ChipGroupProps<T>) {
  return (
    <div className={className} role={ariaLabel ? 'group' : undefined} aria-label={ariaLabel}>
      {options.map((opt) => {
        const active = opt.id === selectedValue;
        const hasIcon = Boolean(renderIcon);
        return (
          <button
            key={opt.id}
            type="button"
            className={`chip${active ? ' is-active' : ''}${hasIcon ? ' has-icon' : ''}`}
            aria-pressed={active}
            onClick={() => onSelect(opt.id)}
          >
            {renderIcon ? renderIcon(opt.id) : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
