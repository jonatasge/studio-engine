import { cn } from '../../../utils/cn';
import styles from './SegmentedSwitch.module.css';

interface SwitchOption<T extends string> {
  id: T;
  label: string;
}

interface SegmentedSwitchProps<T extends string> {
  options: readonly SwitchOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  fullWidth?: boolean;
  className?: string;
}

export function SegmentedSwitch<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  fullWidth = false,
  className,
}: SegmentedSwitchProps<T>) {
  return (
    <div
      className={cn(
        styles['segmented-switch'],
        fullWidth && styles['segmented-switch--full'],
        className
      )}
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            className={cn(
              styles['segmented-switch__btn'],
              active && styles['segmented-switch__btn--active']
            )}
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
