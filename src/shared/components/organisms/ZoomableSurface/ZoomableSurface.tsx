import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type { usePanZoom } from '../../../hooks/usePanZoom';
import { cn } from '../../../utils/cn';
import styles from './ZoomableSurface.module.css';

type PanZoomController = ReturnType<typeof usePanZoom>;

interface ZoomableSurfaceProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  imgClassName?: string;
  panZoom: PanZoomController;
  children?: ReactNode;
}

export function ZoomableSurface({
  src,
  alt,
  fallbackSrc,
  className,
  imgClassName,
  panZoom,
  children,
}: ZoomableSurfaceProps) {
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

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

  useEffect(() => {
    imgRef.current?.style.setProperty('--pan-zoom-transform', panZoom.transform);
  }, [panZoom.transform]);

  return (
    <div
      ref={surfaceRef}
      className={cn(
        styles['zoomable-surface'],
        panZoom.isZoomed && styles['zoomable-surface--zoomed'],
        panZoom.isDragging && styles['zoomable-surface--dragging'],
        className
      )}
      data-testid="zoomable-surface"
      data-zoomed={panZoom.isZoomed ? 'true' : 'false'}
      onPointerDown={panZoom.handlePointerDown}
      onPointerMove={panZoom.handlePointerMove}
      onPointerUp={panZoom.handlePointerUp}
      onPointerCancel={panZoom.handlePointerUp}
      onClick={() => panZoom.handleSurfaceClick(surfaceRef.current)}
    >
      <img
        ref={imgRef}
        className={cn(styles['zoomable-surface__img'], imgClassName)}
        data-testid="zoomable-surface-img"
        src={src}
        alt={alt}
        draggable={false}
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
