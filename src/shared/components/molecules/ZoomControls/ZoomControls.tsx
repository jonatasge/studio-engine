import { cn } from '../../../utils/cn';
import styles from './ZoomControls.module.css';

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
      className={styles['zoom-controls']}
      aria-label="Controle de zoom"
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        className={styles['zoom-controls__btn']}
        title="Diminuir zoom"
        aria-label="Diminuir zoom"
        disabled={!canZoomOut}
        onClick={onZoomOut}
      >
        −
      </button>
      <button
        type="button"
        className={cn(styles['zoom-controls__btn'], styles['zoom-controls__btn--level'])}
        title="Resetar zoom"
        data-testid="zoom-level-btn"
        onClick={onReset}
      >
        {Math.round(scale * 100)}%
      </button>
      <button
        type="button"
        className={styles['zoom-controls__btn']}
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
