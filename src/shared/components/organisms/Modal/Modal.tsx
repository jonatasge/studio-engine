import { useEffect, useId } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Modal.module.css';

export interface ModalNavProps {
  ariaLabel: string;
  prevLabel: string;
  nextLabel: string;
  countText: string;
  onPrev: () => void;
  onNext: () => void;
}

interface ModalProps {
  open: boolean;
  onClose: () => void;
  kicker?: string;
  title: string;
  meta?: ReactNode;
  closeLabel?: string;
  cardClassName?: string;
  nav?: ModalNavProps;
  headerActions?: ReactNode;
  footer?: ReactNode;
  footerActions?: ReactNode;
  children: ReactNode;
}

export function Modal({
  open,
  onClose,
  kicker,
  title,
  meta,
  closeLabel = 'Fechar modal',
  cardClassName,
  nav,
  headerActions,
  footer,
  footerActions,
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
      className={styles.modal}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={cn(styles['modal__card'], cardClassName)}>
        <div className={styles['modal__header']}>
          <div>
            {kicker ? <span className={styles['modal__kicker']}>{kicker}</span> : null}
            <h3 className={styles['modal__title']} id={titleId} data-testid="modal-title">
              {title}
            </h3>
            {meta ? <div className={styles['modal__meta']}>{meta}</div> : null}
          </div>
          <div className={styles['modal__header-actions']}>
            {nav ? (
              <div className={styles['modal__nav-group']} role="group" aria-label={nav.ariaLabel}>
                <button
                  type="button"
                  className={styles['modal__nav-btn']}
                  aria-label={nav.prevLabel}
                  title={nav.prevLabel}
                  onClick={nav.onPrev}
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
                <span className={styles['modal__nav-count']} data-testid="modal-nav-count">
                  {nav.countText}
                </span>
                <button
                  type="button"
                  className={styles['modal__nav-btn']}
                  aria-label={nav.nextLabel}
                  title={nav.nextLabel}
                  onClick={nav.onNext}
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
            ) : null}
            {headerActions}
            <button
              type="button"
              className={styles['modal__close-btn']}
              aria-label={closeLabel}
              data-testid="modal-close-btn"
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

        <div className={styles['modal__body']}>{children}</div>

        {footer || footerActions ? (
          <div className={styles['modal__footer']}>
            {footer}
            {footerActions ? <div className={styles['modal__actions']}>{footerActions}</div> : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
