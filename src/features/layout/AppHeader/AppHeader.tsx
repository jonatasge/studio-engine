import styles from './AppHeader.module.css';

interface AppHeaderProps {
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export function AppHeader({ mobileMenuOpen, onToggleMobileMenu }: AppHeaderProps) {
  return (
    <header className={styles['app-header']}>
      <div className={styles['app-header__inner']}>
        <div className={styles['app-header__brand-group']}>
          <button
            type="button"
            className={styles['app-header__menu-btn']}
            aria-label="Abrir menu de categorias"
            aria-expanded={mobileMenuOpen}
            onClick={onToggleMobileMenu}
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
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <div className={styles['app-header__brand-mark']} aria-hidden="true">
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
          </div>
          <div>
            <h1 className={styles['app-header__brand-title']}>
              STUDIO ENGINE <span className={styles['app-header__brand-slash']}>//</span> PROMPT
              DIRECTOR
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
}
