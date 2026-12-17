import type { ReactNode } from 'react';
import './PanelSection.css';

interface PanelSectionProps {
  children: ReactNode;
  className?: string;
}

export function PanelSection({ children, className = '' }: PanelSectionProps) {
  return (
    <section className={`panel-section${className ? ` ${className}` : ''}`}>{children}</section>
  );
}
