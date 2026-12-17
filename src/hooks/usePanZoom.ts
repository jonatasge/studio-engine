import { useCallback, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

interface UsePanZoomOptions {
  minScale?: number;
  maxScale?: number;
  step?: number;
}

export function usePanZoom(options: UsePanZoomOptions = {}) {
  const minScale = options.minScale ?? 1;
  const maxScale = options.maxScale ?? 4;
  const step = options.step ?? 0.25;

  const [scale, setScaleState] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    panStartX: 0,
    panStartY: 0,
  });

  const clampPan = useCallback(
    (nextX: number, nextY: number, nextScale: number, surface?: HTMLElement | null) => {
      if (nextScale <= 1 || !surface) {
        return { x: 0, y: 0 };
      }
      const rect = surface.getBoundingClientRect();
      const maxX = Math.max(0, ((nextScale - 1) * rect.width) / 2);
      const maxY = Math.max(0, ((nextScale - 1) * rect.height) / 2);
      return {
        x: Math.min(maxX, Math.max(-maxX, nextX)),
        y: Math.min(maxY, Math.max(-maxY, nextY)),
      };
    },
    []
  );

  const setScale = useCallback(
    (next: number, surface?: HTMLElement | null) => {
      const clamped = Math.min(maxScale, Math.max(minScale, Math.round(next * 100) / 100));
      setScaleState(clamped);
      setPan((prev) => clampPan(prev.x, prev.y, clamped, surface));
    },
    [clampPan, maxScale, minScale]
  );

  const zoomIn = useCallback(
    (surface?: HTMLElement | null) => setScale(scale + step, surface),
    [scale, setScale, step]
  );

  const zoomOut = useCallback(
    (surface?: HTMLElement | null) => setScale(scale - step, surface),
    [scale, setScale, step]
  );

  const reset = useCallback(() => {
    dragRef.current.active = false;
    dragRef.current.moved = false;
    setIsDragging(false);
    setScaleState(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (event.button !== 0 || scale <= 1) return;
      dragRef.current = {
        active: true,
        moved: false,
        startX: event.clientX,
        startY: event.clientY,
        panStartX: pan.x,
        panStartY: pan.y,
      };
      setIsDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    [pan.x, pan.y, scale]
  );

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (!dragRef.current.active) return;
      const dx = event.clientX - dragRef.current.startX;
      const dy = event.clientY - dragRef.current.startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        dragRef.current.moved = true;
      }
      setPan(
        clampPan(
          dragRef.current.panStartX + dx,
          dragRef.current.panStartY + dy,
          scale,
          event.currentTarget
        )
      );
    },
    [clampPan, scale]
  );

  const handlePointerUp = useCallback(() => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
  }, []);

  const handleSurfaceClick = useCallback(
    (surface?: HTMLElement | null) => {
      if (dragRef.current.moved) {
        dragRef.current.moved = false;
        return;
      }
      setScale(scale > 1 ? 1 : 2, surface);
    },
    [scale, setScale]
  );

  return {
    scale,
    pan,
    isDragging,
    isZoomed: scale > 1,
    canZoomOut: scale > minScale,
    canZoomIn: scale < maxScale,
    transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
    zoomIn,
    zoomOut,
    reset,
    setScale,
    step,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleSurfaceClick,
  };
}
