import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CardGrid.module.css';

interface CardGridProps {
  children: ReactNode;
  disabled?: boolean;
  className?: string;
  'data-testid'?: string;
}

export function CardGrid({
  children,
  disabled = false,
  className,
  'data-testid': dataTestId,
}: CardGridProps) {
  return (
    <div
      className={cn(styles['card-grid'], disabled && styles['card-grid--disabled'], className)}
      aria-disabled={disabled || undefined}
      data-testid={dataTestId}
    >
      {children}
    </div>
  );
}
