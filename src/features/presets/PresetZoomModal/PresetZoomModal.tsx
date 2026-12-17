import { useCallback, useEffect } from 'react';
import { DIRECTION_PRESETS, findPreset } from '../../../core/catalog';
import { usePanZoom } from '../../../shared/hooks/usePanZoom';
import type { PresetId } from '../../../types/prompt';
import { Button } from '../../../shared/components/atoms/Button/Button';
import { Modal } from '../../../shared/components/organisms/Modal/Modal';
import styles from './PresetZoomModal.module.css';
import { ZoomableSurface } from '../../../shared/components/organisms/ZoomableSurface/ZoomableSurface';
import { ZoomControls } from '../../../shared/components/molecules/ZoomControls/ZoomControls';

interface PresetZoomModalProps {
  presetId: PresetId | null;
  onClose: () => void;
  onApply: (presetId: PresetId) => void;
  onNavigate: (presetId: PresetId) => void;
}

export function PresetZoomModal({ presetId, onClose, onApply, onNavigate }: PresetZoomModalProps) {
  const preset = findPreset(presetId);
  const panZoom = usePanZoom();

  useEffect(() => {
    panZoom.reset();
  }, [presetId, panZoom.reset]);

  const currentIndex = presetId ? DIRECTION_PRESETS.findIndex((p) => p.id === presetId) : -1;

  const goPrev = useCallback(() => {
    if (currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + DIRECTION_PRESETS.length) % DIRECTION_PRESETS.length;
    onNavigate(DIRECTION_PRESETS[prevIdx]!.id);
  }, [currentIndex, onNavigate]);

  const goNext = useCallback(() => {
    if (currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % DIRECTION_PRESETS.length;
    onNavigate(DIRECTION_PRESETS[nextIdx]!.id);
  }, [currentIndex, onNavigate]);

  useEffect(() => {
    if (!preset) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [preset, goPrev, goNext]);

  if (!preset) return null;

  return (
    <Modal
      open={Boolean(preset)}
      onClose={onClose}
      kicker={preset.specBadge}
      title={preset.label}
      closeLabel="Fechar visualização"
      nav={{
        ariaLabel: 'Navegar entre presets',
        prevLabel: 'Preview anterior',
        nextLabel: 'Próximo preview',
        countText: `${currentIndex + 1} / ${DIRECTION_PRESETS.length}`,
        onPrev: goPrev,
        onNext: goNext,
      }}
      footer={<span className={styles['preset-zoom-modal__tagline']}>{preset.tagline}</span>}
      footerActions={
        <Button
          variant="primary"
          onClick={() => {
            onApply(preset.id);
            onClose();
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
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>Aplicar Direção</span>
        </Button>
      }
    >
      <ZoomableSurface
        src={preset.imageUrl}
        alt={`Referência ampliada: ${preset.label}`}
        panZoom={panZoom}
      >
        <ZoomControls
          scale={panZoom.scale}
          canZoomIn={panZoom.canZoomIn}
          canZoomOut={panZoom.canZoomOut}
          onZoomIn={() => panZoom.zoomIn()}
          onZoomOut={() => panZoom.zoomOut()}
          onReset={panZoom.reset}
        />
      </ZoomableSurface>
    </Modal>
  );
}
