interface AppHeaderProps {
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export function AppHeader({ mobileMenuOpen, onToggleMobileMenu }: AppHeaderProps) {
  return (
    <header className="top-header">
      <div className="header-inner">
        <div className="brand-group">
          <button
            type="button"
            className="mobile-menu-btn"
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
          <div className="brand-mark" aria-hidden="true">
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
            <h1 className="brand-title">
              STUDIO ENGINE <span className="brand-slash">//</span> PROMPT DIRECTOR
            </h1>
            <p className="brand-subtitle">Fotografia Comercial, Editorial &amp; Cinematográfica</p>
          </div>
        </div>
      </div>
    </header>
  );
}
