import { MAX_SAVED_ITEMS } from '../../../services/storage';
import { Button } from '../../../shared/components/atoms/Button/Button';
import { Modal } from '../../../shared/components/organisms/Modal/Modal';
import styles from './SavedMemoryFullModal.module.css';

interface SavedMemoryFullModalProps {
  open: boolean;
  savedCount: number;
  onClose: () => void;
  onManageSaved: () => void;
}

/** Alert modal shown when the user tries to save a prompt while saved memory is full. */
export function SavedMemoryFullModal({
  open,
  savedCount,
  onClose,
  onManageSaved,
}: SavedMemoryFullModalProps) {
  if (!open) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      kicker="Memória Cheia"
      title="Limite de prompts salvos atingido"
      closeLabel="Fechar aviso de memória cheia"
      cardClassName={styles['saved-memory-full-modal__card']}
      footerActions={
        <>
          <Button className={styles['saved-memory-full-modal__btn']} onClick={onClose}>
            Entendi
          </Button>
          <Button
            variant="primary"
            className={styles['saved-memory-full-modal__btn']}
            onClick={() => {
              onClose();
              onManageSaved();
            }}
          >
            Gerenciar Salvos
          </Button>
        </>
      }
    >
      <p className={styles['saved-memory-full-modal__desc']}>
        A memória de prompts salvos está cheia ({savedCount}/{MAX_SAVED_ITEMS}). Não é possível
        salvar mais prompts sem remover algum antes.
      </p>
      <p className={styles['saved-memory-full-modal__hint']}>
        Acesse o Histórico para remover um prompt salvo antigo e liberar espaço. Prompts copiados
        continuam sendo registrados normalmente em sua memória separada.
      </p>
    </Modal>
  );
}
