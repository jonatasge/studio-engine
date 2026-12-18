import type { ReactNode } from 'react';
import { Button } from '../../atoms/Button/Button';
import { Modal } from '../Modal/Modal';
import styles from './ConfirmActionModal.module.css';

interface ConfirmActionModalProps {
  open: boolean;
  kicker: string;
  title: string;
  description: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
  children?: ReactNode;
}

/** Reusable confirmation modal for destructive or overwriting actions. */
export function ConfirmActionModal({
  open,
  kicker,
  title,
  description,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  onConfirm,
  onClose,
  children,
}: ConfirmActionModalProps) {
  if (!open) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      kicker={kicker}
      title={title}
      closeLabel="Fechar modal"
      cardClassName={styles['confirm-action-modal__card']}
      footerActions={
        <>
          <Button className={styles['confirm-action-modal__btn']} onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button
            variant="primary"
            className={styles['confirm-action-modal__btn']}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p className={styles['confirm-action-modal__desc']}>{description}</p>
      {children}
    </Modal>
  );
}
