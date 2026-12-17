import { useEffect } from 'react';
import { findPreset } from '../../core/catalog';
import { usePanZoom } from '../../hooks/usePanZoom';
import type { PresetId } from '../../types/prompt';
import { Modal } from '../common/Modal';
import { ZoomableSurface } from '../common/ZoomableSurface';
import { ZoomControls } from '../common/ZoomControls';

interface PresetZoomModalProps {
  presetId: PresetId | null;
  onClose: () => void;
  onApply: (presetId: PresetId) => void;
}

export function PresetZoomModal({ presetId, onClose, onApply }: PresetZoomModalProps) {
  const preset = findPreset(presetId);
  const panZoom = usePanZoom();

  useEffect(() => {
    panZoom.reset();
  }, [presetId, panZoom.reset]);

  if (!preset) return null;

  return (
    <Modal
      open={Boolean(preset)}
      onClose={onClose}
      kicker={preset.specBadge}
      title={preset.label}
      closeLabel="Fechar visualização"
      cardClassName="preset-modal-card"
      footer={
        <>
          <span className="preset-modal-tagline">{preset.tagline}</span>
          <div className="modal-actions">
            <button
              type="button"
              className="copy-btn modal-copy-btn"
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
            </button>
          </div>
        </>
      }
    >
      <ZoomableSurface
        src={preset.imageUrl}
        alt={`Referência ampliada: ${preset.label}`}
        wrapClassName="preset-modal-image-wrap"
        imgClassName="preset-modal-img"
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
