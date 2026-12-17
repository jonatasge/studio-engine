import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './PanelHeader.module.css';

interface PanelHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  borderless?: boolean;
  className?: string;
}

export function PanelHeader({
  kicker,
  title,
  subtitle,
  action,
  borderless = false,
  className,
}: PanelHeaderProps) {
  return (
    <div
      className={cn(
        styles['panel-header'],
        borderless && styles['panel-header--borderless'],
        className
      )}
    >
      <div>
        <span className={styles['panel-header__kicker']}>{kicker}</span>
        <h2 className={styles['panel-header__title']} data-testid="panel-title">
          {title}
        </h2>
        {subtitle ? <span className={styles['panel-header__subtitle']}>{subtitle}</span> : null}
      </div>
      {action}
    </div>
  );
}
