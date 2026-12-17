import type { OutputAspectRatioId } from '../../../types/prompt';

interface AspectRatioIconProps {
  ratio: OutputAspectRatioId;
}

export function AspectRatioIcon({ ratio }: AspectRatioIconProps) {
  let shape;
  switch (ratio) {
    case '1:1':
      shape = <rect x="5" y="5" width="14" height="14" rx="2" />;
      break;
    case '4:5':
      shape = <rect x="6" y="4" width="12" height="16" rx="2" />;
      break;
    case '3:4':
      shape = <rect x="6.5" y="3.5" width="11" height="17" rx="2" />;
      break;
    case '9:16':
      shape = <rect x="7.5" y="2.5" width="9" height="19" rx="2" />;
      break;
    case '16:9':
      shape = <rect x="2.5" y="7" width="19" height="10" rx="2" />;
      break;
    case '3:2':
      shape = <rect x="3.5" y="6" width="17" height="12" rx="2" />;
      break;
    default:
      shape = <rect x="4" y="4" width="16" height="16" rx="2" strokeDasharray="3 2" />;
      break;
  }

  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shape}
    </svg>
  );
}
