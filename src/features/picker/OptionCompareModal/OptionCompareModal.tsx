import { useCallback, useEffect } from 'react';
import './OptionCompareModal.css';
import { ALL_PICKER_FIELDS, OPTION_PLACEHOLDER_IMAGE } from '../../../core/catalog';
import {
  getOptionPromptText,
  resolveAnglePrompt,
  resolveCameraEffectPrompt,
  resolveFormatPrompt,
  resolveFramingPrompt,
} from '../../../core/prompt-builder';
import { usePanZoom } from '../../../shared/hooks/usePanZoom';
import type {
  AngleHorizontalId,
  AngleRollId,
  AngleVerticalId,
  CameraEffectId,
  CustomFieldKey,
  FormatId,
  FramingCompositionId,
  PromptDirectorState,
} from '../../../types/prompt';
import { Modal } from '../../../shared/components/organisms/Modal/Modal';
import { ZoomableSurface } from '../../../shared/components/organisms/ZoomableSurface/ZoomableSurface';
import { ZoomControls } from '../../../shared/components/molecules/ZoomControls/ZoomControls';

interface OptionCompareModalProps {
  target: { key: CustomFieldKey; value: string } | null;
  state: PromptDirectorState;
  onClose: () => void;
  onSelect: (key: CustomFieldKey, value: string) => void;
  onNavigate: (target: { key: CustomFieldKey; value: string }) => void;
}

function getOptionDescription(
  key: CustomFieldKey,
  value: string,
  state: PromptDirectorState
): string {
  const isEn = state.language === 'en';
  if (value === 'outro') {
    return 'Opção personalizada: digite seu valor no campo abaixo do seletor ou deixe vazio para a IA propor alternativas fora do padrão.';
  }
  if (key === 'format') {
    return resolveFormatPrompt(value as FormatId, state.mode, isEn);
  }
  if (key === 'angleVertical') {
    return resolveAnglePrompt(
      value as AngleVerticalId,
      state.angleHorizontal,
      state.angleRoll,
      state.mode,
      isEn
    );
  }
  if (key === 'angleHorizontal') {
    return resolveAnglePrompt(
      state.angleVertical,
      value as AngleHorizontalId,
      state.angleRoll,
      state.mode,
      isEn
    );
  }
  if (key === 'angleRoll') {
    return resolveAnglePrompt(
      state.angleVertical,
      state.angleHorizontal,
      value as AngleRollId,
      state.mode,
      isEn
    );
  }
  if (key === 'framing') {
    return resolveFramingPrompt(value as FramingCompositionId, state.mode, isEn);
  }
  if (key === 'cameraEffect') {
    return resolveCameraEffectPrompt(
      value as CameraEffectId,
      state.mode,
      isEn,
      state.scenario,
      state.lighting
    );
  }
  return getOptionPromptText(key, value, state.language);
}

export function OptionCompareModal({
  target,
  state,
  onClose,
  onSelect,
  onNavigate,
}: OptionCompareModalProps) {
  const panZoom = usePanZoom();

  useEffect(() => {
    panZoom.reset();
  }, [target, panZoom.reset]);

  const field = target ? ALL_PICKER_FIELDS.find((f) => f.key === target.key) : undefined;
  const currentIndex = field && target ? field.options.findIndex((o) => o.id === target.value) : -1;
  const option = field && currentIndex >= 0 ? field.options[currentIndex] : undefined;

  const goPrev = useCallback(() => {
    if (!field || !target || currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + field.options.length) % field.options.length;
    onNavigate({ key: target.key, value: field.options[prevIdx]!.id });
  }, [currentIndex, field, onNavigate, target]);

  const goNext = useCallback(() => {
    if (!field || !target || currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % field.options.length;
    onNavigate({ key: target.key, value: field.options[nextIdx]!.id });
  }, [currentIndex, field, onNavigate, target]);

  useEffect(() => {
    if (!option) return;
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
  }, [option, goPrev, goNext]);

  if (!target || !field || !option) return null;

  const isModelGroup = target.key.startsWith('model');
  const isSinglePreview = target.key === 'scenario' || isModelGroup;
  const kicker =
    target.key === 'scenario'
      ? `${field.label} // Referência de Ambiente`
      : isModelGroup
        ? `${field.label} // Referência Visual`
        : `${field.label} // Comparação Visual`;

  const description = getOptionDescription(target.key, target.value, state);

  return (
    <Modal
      open={Boolean(target)}
      onClose={onClose}
      kicker={kicker}
      title={option.label}
      closeLabel="Fechar comparação"
      cardClassName="preset-modal-card"
      headerActions={
        <div className="modal-nav-group" role="group" aria-label="Navegar entre opções">
          <button
            type="button"
            className="modal-nav-btn"
            aria-label="Preview anterior"
            title="Anterior (←)"
            onClick={goPrev}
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
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <span className="modal-nav-count">
            {currentIndex + 1} / {field.options.length}
          </span>
          <button
            type="button"
            className="modal-nav-btn"
            aria-label="Próximo preview"
            title="Próximo (→)"
            onClick={goNext}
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
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      }
      footer={
        <>
          <span className="preset-modal-tagline">{description}</span>
          <div className="modal-actions">
            <button
              type="button"
              className="copy-btn modal-copy-btn"
              onClick={() => {
                onSelect(target.key, target.value);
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
              <span>Selecionar Item</span>
            </button>
          </div>
        </>
      }
    >
      <div className={`option-compare-grid${isSinglePreview ? ' is-single' : ''}`}>
        {!isSinglePreview ? (
          <figure className="option-compare-pane">
            <ZoomableSurface
              src="./base.jpeg"
              alt="Imagem base de referência"
              wrapClassName="option-compare-img-wrap"
              imgClassName="option-compare-img"
              panZoom={panZoom}
            />
            <figcaption className="option-compare-caption">Base Original</figcaption>
          </figure>
        ) : null}

        <figure className="option-compare-pane">
          <ZoomableSurface
            src={option.imageUrl ?? OPTION_PLACEHOLDER_IMAGE}
            fallbackSrc={OPTION_PLACEHOLDER_IMAGE}
            alt={`Pré-visualização: ${option.label}`}
            wrapClassName="option-compare-img-wrap"
            imgClassName="option-compare-img"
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
          <figcaption className="option-compare-caption is-accent">{option.label}</figcaption>
        </figure>
      </div>
    </Modal>
  );
}
