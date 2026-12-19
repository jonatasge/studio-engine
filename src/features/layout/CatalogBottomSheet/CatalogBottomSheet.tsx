import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { Button } from '../../../shared/components/atoms/Button/Button';
import styles from './CatalogBottomSheet.module.css';

interface CatalogBottomSheetProps {
  selectedCount: number;
  onClose: () => void;
  children: ReactNode;
}

export function CatalogBottomSheet({ selectedCount, onClose, children }: CatalogBottomSheetProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.querySelector('[role="dialog"]')) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className={styles['catalog-sheet']}
      role="region"
      aria-label="Painel de seleção de parâmetros"
      data-testid="catalog-bottom-sheet"
    >
      <div className={styles['catalog-sheet__header']}>
        <div className={styles['catalog-sheet__handle-wrap']} aria-hidden="true">
          <span className={styles['catalog-sheet__handle']} />
        </div>

        <div className={styles['catalog-sheet__header-inner']}>
          <div className={styles['catalog-sheet__title-group']}>
            <span className={styles['catalog-sheet__kicker']}>Catálogo de Direção</span>
            <span className={styles['catalog-sheet__subtitle']}>
              Selecione os parâmetros ou ajuste as configurações
            </span>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={onClose}
            title="Concluir e Voltar ao Quadro"
            data-testid="back-to-board-btn"
          >
            <span className={styles['catalog-sheet__desktop-prefix']}>Concluir e </span>
            Voltar ao Quadro ({selectedCount})
          </Button>
        </div>
      </div>

      <div className={styles['catalog-sheet__body']}>{children}</div>
    </div>
  );
}
