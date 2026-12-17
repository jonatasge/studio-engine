import './SegmentedSwitch.css';

interface SwitchOption<T extends string> {
  id: T;
  label: string;
}

interface SegmentedSwitchProps<T extends string> {
  options: readonly SwitchOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

export function SegmentedSwitch<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className = '',
}: SegmentedSwitchProps<T>) {
  return (
    <div
      className={`lang-switch${className ? ` ${className}` : ''}`}
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            className={`lang-btn${active ? ' is-active' : ''}`}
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
