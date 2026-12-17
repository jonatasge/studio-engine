import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Panel.module.css';

interface PanelProps {
  children: ReactNode;
  plain?: boolean;
  className?: string;
}

export function Panel({ children, plain = false, className }: PanelProps) {
  return (
    <article className={cn(styles.panel, plain && styles['panel--plain'], className)}>
      {children}
    </article>
  );
}
