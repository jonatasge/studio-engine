import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type { usePanZoom } from '../../hooks/usePanZoom';

type PanZoomController = ReturnType<typeof usePanZoom>;

interface ZoomableSurfaceProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  wrapClassName: string;
  imgClassName: string;
  panZoom: PanZoomController;
  children?: ReactNode;
}

export function ZoomableSurface({
  src,
  alt,
  fallbackSrc,
  wrapClassName,
  imgClassName,
  panZoom,
  children,
}: ZoomableSurfaceProps) {
  const surfaceRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = surfaceRef.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const delta = event.deltaY < 0 ? panZoom.step : -panZoom.step;
      panZoom.setScale(panZoom.scale + delta, el);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [panZoom]);

  const stateClass = [
    wrapClassName,
    panZoom.isZoomed ? 'is-zoomed' : '',
    panZoom.isDragging ? 'is-dragging' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={surfaceRef}
      className={stateClass}
      onPointerDown={panZoom.handlePointerDown}
      onPointerMove={panZoom.handlePointerMove}
      onPointerUp={panZoom.handlePointerUp}
      onPointerCancel={panZoom.handlePointerUp}
      onClick={() => panZoom.handleSurfaceClick(surfaceRef.current)}
    >
      <img
        className={imgClassName}
        src={src}
        alt={alt}
        draggable={false}
        style={{ transform: panZoom.transform }}
        onError={(event) => {
          if (fallbackSrc && event.currentTarget.src !== fallbackSrc) {
            event.currentTarget.src = fallbackSrc;
          }
        }}
      />
      {children}
    </div>
  );
}
