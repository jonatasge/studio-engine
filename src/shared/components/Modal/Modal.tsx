import { useEffect, useId } from 'react';
import type { ReactNode } from 'react';
import './Modal.css';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  kicker?: string;
  title: string;
  meta?: ReactNode;
  closeLabel?: string;
  cardClassName?: string;
  headerActions?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

export function Modal({
  open,
  onClose,
  kicker,
  title,
  meta,
  closeLabel = 'Fechar modal',
  cardClassName = '',
  headerActions,
  footer,
  children,
}: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={`modal-card ${cardClassName}`.trim()}>
        <div className="modal-header">
          <div>
            {kicker ? <span className="panel-kicker">{kicker}</span> : null}
            <h3 className="modal-title" id={titleId}>
              {title}
            </h3>
            {meta ? <div className="modal-meta">{meta}</div> : null}
          </div>
          <div className="modal-header-actions">
            {headerActions}
            <button
              type="button"
              className="modal-close-btn"
              aria-label={closeLabel}
              onClick={onClose}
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
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="modal-body">{children}</div>

        {footer ? <div className="modal-footer">{footer}</div> : null}
      </div>
    </div>
  );
}
