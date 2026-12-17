import { DIRECTION_PRESETS, findPreset } from '../../../core/catalog';
import type { PresetId } from '../../../types/prompt';
import { CardGrid } from '../../../shared/components/molecules/CardGrid/CardGrid';
import { Panel } from '../../../shared/components/organisms/Panel/Panel';
import { PanelHeader } from '../../../shared/components/organisms/PanelHeader/PanelHeader';
import { PanelSection } from '../../../shared/components/organisms/PanelSection/PanelSection';
import { cn } from '../../../shared/utils/cn';
import styles from './PresetsPanel.module.css';

interface PresetsPanelProps {
  activePreset: PresetId | null;
  onSelectPreset: (id: PresetId) => void;
  onZoomPreset: (id: PresetId) => void;
}

export function PresetsPanel({ activePreset, onSelectPreset, onZoomPreset }: PresetsPanelProps) {
  const currentPreset = findPreset(activePreset);

  return (
    <Panel plain>
      <PanelSection>
        <PanelHeader
          kicker="Presets de Direção"
          title="Direções Prontas de Campanha"
          action={
            <span
              className={cn(
                styles['presets-panel__badge'],
                currentPreset && styles['presets-panel__badge--amber']
              )}
            >
              {currentPreset ? `Preset: ${currentPreset.label}` : 'Direção Custom'}
            </span>
          }
        />

        <CardGrid>
          {DIRECTION_PRESETS.map((preset) => {
            const isActive = activePreset === preset.id;
            return (
              <div
                key={preset.id}
                className={cn(
                  styles['presets-panel__card'],
                  isActive && styles['presets-panel__card--active']
                )}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                data-testid="preset-card"
                onClick={() => onSelectPreset(preset.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectPreset(preset.id);
                  }
                }}
              >
                <div className={styles['presets-panel__thumb-wrap']}>
                  <img
                    className={styles['presets-panel__thumb']}
                    src={preset.imageUrl}
                    alt={`Referência visual: ${preset.label}`}
                    loading="lazy"
                    decoding="async"
                  />
                  <button
                    type="button"
                    className={styles['presets-panel__zoom-btn']}
                    aria-label={`Ampliar imagem de ${preset.label}`}
                    title="Clique para visualizar maior"
                    data-testid="preset-zoom-btn"
                    onClick={(event) => {
                      event.stopPropagation();
                      onZoomPreset(preset.id);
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
                </div>
                <div className={styles['presets-panel__body']}>
                  <div className={styles['presets-panel__top']}>
                    <span className={styles['presets-panel__name']}>{preset.label}</span>
                    <span className={styles['presets-panel__indicator']} aria-hidden="true" />
                  </div>
                  <span className={styles['presets-panel__spec']}>{preset.specBadge}</span>
                  <span className={styles['presets-panel__desc']}>{preset.tagline}</span>
                </div>
              </div>
            );
          })}
        </CardGrid>
      </PanelSection>
    </Panel>
  );
}
