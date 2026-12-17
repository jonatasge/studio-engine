import { useEffect } from 'react';
import { OPTION_PLACEHOLDER_IMAGE, PICKER_FIELDS } from '../../core/catalog';
import {
  resolveAnglePrompt,
  resolveCameraEffectPrompt,
  resolveFormatPrompt,
  resolveFramingPrompt,
} from '../../core/prompt-builder';
import { usePanZoom } from '../../hooks/usePanZoom';
import type {
  AngleHorizontalId,
  AngleRollId,
  AngleVerticalId,
  CameraEffectId,
  CustomFieldKey,
  FormatId,
  FramingCompositionId,
  PromptDirectorState,
} from '../../types/prompt';
import { Modal } from '../common/Modal';
import { ZoomableSurface } from '../common/ZoomableSurface';
import { ZoomControls } from '../common/ZoomControls';

interface OptionCompareModalProps {
  target: { key: CustomFieldKey; value: string } | null;
  state: PromptDirectorState;
  onClose: () => void;
  onSelect: (key: CustomFieldKey, value: string) => void;
}

function getOptionDescription(
  key: CustomFieldKey,
  value: string,
  state: PromptDirectorState,
  promptPt: string,
  promptEn: string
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
  return isEn ? promptEn : promptPt;
}

export function OptionCompareModal({
  target,
  state,
  onClose,
  onSelect,
}: OptionCompareModalProps) {
  const panZoom = usePanZoom();

  useEffect(() => {
    panZoom.reset();
  }, [target, panZoom.reset]);

  if (!target) return null;

  const field = PICKER_FIELDS.find((f) => f.key === target.key);
  const option = field?.options.find((o) => o.id === target.value);
  if (!field || !option) return null;

  const isModelGroup = target.key.startsWith('model');
  const isSinglePreview = target.key === 'scenario' || isModelGroup;
  const kicker =
    target.key === 'scenario'
      ? `${field.label} // Referência de Ambiente`
      : isModelGroup
        ? `${field.label} // Referência Visual`
        : `${field.label} // Comparação Visual`;

  const description = getOptionDescription(
    target.key,
    target.value,
    state,
    option.promptPt,
    option.promptEn
  );

  return (
    <Modal
      open={Boolean(target)}
      onClose={onClose}
      kicker={kicker}
      title={option.label}
      closeLabel="Fechar comparação"
      cardClassName="preset-modal-card"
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
