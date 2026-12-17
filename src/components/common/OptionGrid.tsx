import type { CatalogOption } from '../../types/prompt';
import { OptionCard } from './OptionCard';

interface OptionGridProps {
  options: readonly CatalogOption<string>[];
  activeValue: string;
  disabled?: boolean;
  onSelect: (id: string) => void;
  onZoom?: (id: string) => void;
}

export function OptionGrid({
  options,
  activeValue,
  disabled = false,
  onSelect,
  onZoom,
}: OptionGridProps) {
  return (
    <div className={`option-cards-grid${disabled ? ' is-disabled' : ''}`}>
      {options.map((opt) => (
        <OptionCard
          key={opt.id}
          option={opt}
          isActive={activeValue === opt.id}
          onSelect={onSelect}
          onZoom={onZoom}
        />
      ))}
    </div>
  );
}
