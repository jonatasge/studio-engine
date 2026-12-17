import type { ReactNode } from 'react';
import './CardGrid.css';

interface CardGridProps {
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function CardGrid({ children, disabled = false, className = '' }: CardGridProps) {
  const classes = ['cards-grid', disabled ? 'is-disabled' : '', className]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}
