import type { ReactNode } from 'react';
import type { CatalogOption } from '../../../../types/prompt';
import { cn } from '../../../utils/cn';
import styles from './ChipGroup.module.css';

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
  className,
  ariaLabel,
  renderIcon,
}: ChipGroupProps<T>) {
  return (
    <div
      className={cn(styles['chip-group'], className)}
      role={ariaLabel ? 'group' : undefined}
      aria-label={ariaLabel}
    >
      {options.map((opt) => {
        const active = opt.id === selectedValue;
        const hasIcon = Boolean(renderIcon);
        return (
          <button
            key={opt.id}
            type="button"
            className={cn(
              styles['chip-group__chip'],
              active && styles['chip-group__chip--active'],
              hasIcon && styles['chip-group__chip--with-icon']
            )}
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
