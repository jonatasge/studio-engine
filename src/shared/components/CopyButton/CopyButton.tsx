import './CopyButton.css';

interface CopyButtonProps {
  copied: boolean;
  onClick: () => void;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

export function CopyButton({
  copied,
  onClick,
  label = 'Copiar Prompt',
  copiedLabel = 'Copiado!',
  className = 'copy-btn',
}: CopyButtonProps) {
  return (
    <button type="button" className={`${className}${copied ? ' is-copied' : ''}`} onClick={onClick}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {copied ? (
          <polyline points="20 6 9 17 4 12" />
        ) : (
          <>
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </>
        )}
      </svg>
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
