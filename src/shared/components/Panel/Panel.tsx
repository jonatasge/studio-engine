import type { ReactNode } from 'react';
import './Panel.css';

interface PanelProps {
  children: ReactNode;
  className?: string;
}

export function Panel({ children, className = '' }: PanelProps) {
  return <article className={`panel${className ? ` ${className}` : ''}`}>{children}</article>;
}
