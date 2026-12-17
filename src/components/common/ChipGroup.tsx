import type { CatalogOption } from '../../types/prompt';

interface ChipGroupProps<T extends string> {
  options: readonly CatalogOption<T>[];
  selectedValue: T;
  onSelect: (value: T) => void;
  className?: string;
}

export function ChipGroup<T extends string>({
  options,
  selectedValue,
  onSelect,
  className = 'chips-grid',
}: ChipGroupProps<T>) {
  return (
    <div className={className}>
      {options.map((opt) => {
        const active = opt.id === selectedValue;
        return (
          <button
            key={opt.id}
            type="button"
            className={`chip${active ? ' is-active' : ''}`}
            aria-pressed={active}
            onClick={() => onSelect(opt.id)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
