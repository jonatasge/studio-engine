import type { CatalogOption } from '../../../../types/prompt';
import { CardGrid } from '../../molecules/CardGrid/CardGrid';
import { OptionCard } from '../../molecules/OptionCard/OptionCard';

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
    <CardGrid disabled={disabled} data-testid="option-cards-grid">
      {options.map((opt) => (
        <OptionCard
          key={opt.id}
          option={opt}
          isActive={activeValue === opt.id}
          onSelect={onSelect}
          onZoom={onZoom}
        />
      ))}
    </CardGrid>
  );
}
