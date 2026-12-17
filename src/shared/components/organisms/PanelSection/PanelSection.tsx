import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './PanelSection.module.css';

interface PanelSectionProps {
  children: ReactNode;
  className?: string;
}

export function PanelSection({ children, className }: PanelSectionProps) {
  return <section className={cn(styles['panel-section'], className)}>{children}</section>;
}
