import { Button } from '../../../shared/components/atoms/Button/Button';
import { Modal } from '../../../shared/components/organisms/Modal/Modal';
import type { PendingConflict } from '../usePromptDirector';
import styles from './ConflictConfirmModal.module.css';

interface ConflictConfirmModalProps {
  pending: PendingConflict | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConflictConfirmModal({ pending, onConfirm, onCancel }: ConflictConfirmModalProps) {
  if (!pending) return null;

  return (
    <Modal
      open={Boolean(pending)}
      onClose={onCancel}
      kicker="Conflito de Parâmetros"
      title={`Substituir parâmetros incompatíveis?`}
      closeLabel="Cancelar substituição"
      cardClassName={styles['conflict-confirm-modal__card']}
      footerActions={
        <>
          <Button onClick={onCancel}>Cancelar</Button>
          <Button variant="primary" onClick={onConfirm}>
            Substituir
          </Button>
        </>
      }
    >
      <p className={styles['conflict-confirm-modal__desc']}>
        A opção <strong>{pending.optionLabel}</strong> conflita com os seguintes parâmetros já
        selecionados. Se continuar, eles serão removidos:
      </p>
      <ul className={styles['conflict-confirm-modal__list']}>
        {pending.conflicts.map((item) => (
          <li key={item.key} className={styles['conflict-confirm-modal__item']}>
            <span className={styles['conflict-confirm-modal__field']}>{item.fieldLabel}</span>
            <span className={styles['conflict-confirm-modal__value']}>{item.valueLabel}</span>
          </li>
        ))}
      </ul>
    </Modal>
  );
}
