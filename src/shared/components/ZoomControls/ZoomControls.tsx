import './ZoomControls.css';

interface ZoomControlsProps {
  scale: number;
  canZoomIn: boolean;
  canZoomOut: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
}

export function ZoomControls({
  scale,
  canZoomIn,
  canZoomOut,
  onZoomIn,
  onZoomOut,
  onReset,
}: ZoomControlsProps) {
  return (
    <div
      className="zoom-controls"
      aria-label="Controle de zoom"
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        className="zoom-btn"
        title="Diminuir zoom"
        aria-label="Diminuir zoom"
        disabled={!canZoomOut}
        onClick={onZoomOut}
      >
        −
      </button>
      <button
        type="button"
        className="zoom-btn zoom-level-btn"
        title="Resetar zoom"
        onClick={onReset}
      >
        {Math.round(scale * 100)}%
      </button>
      <button
        type="button"
        className="zoom-btn"
        title="Aumentar zoom"
        aria-label="Aumentar zoom"
        disabled={!canZoomIn}
        onClick={onZoomIn}
      >
        +
      </button>
    </div>
  );
}
