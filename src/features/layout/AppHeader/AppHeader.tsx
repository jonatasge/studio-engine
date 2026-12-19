import { Button } from '../../../shared/components/atoms/Button/Button';
import styles from './AppHeader.module.css';

export type AppViewMode = 'board' | 'catalog' | 'prompt';

interface AppHeaderProps {
  viewMode: AppViewMode;
  selectedCount: number;
  onGoBoard: () => void;
  onGoPrompt: () => void;
}

export function AppHeader({ viewMode, selectedCount, onGoBoard, onGoPrompt }: AppHeaderProps) {
  const activeCountLabel =
    selectedCount === 1 ? '1 parâmetro ativo' : `${selectedCount} parâmetros ativos`;

  return (
    <header className={styles['app-header']}>
      <div className={styles['app-header__inner']}>
        <button
          type="button"
          className={styles['app-header__brand-btn']}
          onClick={onGoBoard}
          aria-label="Ir para o Quadro de Direção"
        >
          <span className={styles['app-header__brand-mark']} aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
              <circle cx="12" cy="12" r="3.6" />
              <path d="M7.5 5V3.5h4V5" />
            </svg>
          </span>
          <h1 className={styles['app-header__brand-title']}>
            STUDIO ENGINE <span className={styles['app-header__brand-slash']}>//</span> PROMPT
            DIRECTOR
          </h1>
        </button>

        <div className={styles['app-header__right']}>
          {viewMode === 'board' ? (
            <>
              <span className={styles['app-header__counter']} data-testid="active-params-counter">
                {activeCountLabel}
              </span>
              <Button
                variant="primary"
                size="sm"
                onClick={onGoPrompt}
                data-testid="view-prompt-btn"
              >
                Ver Prompt
              </Button>
            </>
          ) : null}

          {viewMode === 'catalog' ? (
            <Button
              variant="primary"
              size="sm"
              onClick={onGoBoard}
              title="Concluir e Voltar ao Quadro"
              data-testid="back-to-board-btn"
            >
              <span className={styles['app-header__desktop-prefix']}>Concluir e </span>
              Voltar ao Quadro ({selectedCount})
            </Button>
          ) : null}

          {viewMode === 'prompt' ? (
            <Button size="sm" onClick={onGoBoard} data-testid="back-to-board-btn">
              Voltar ao Quadro
            </Button>
          ) : null}
        </div>
      </div>
    </header>
  );
}
