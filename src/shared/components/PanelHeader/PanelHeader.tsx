import type { ReactNode } from 'react';
import './PanelHeader.css';

interface PanelHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}

export function PanelHeader({ kicker, title, subtitle, action, className = '' }: PanelHeaderProps) {
  return (
    <div className={`panel-header${className ? ` ${className}` : ''}`}>
      <div>
        <span className="panel-kicker">{kicker}</span>
        <h2 className="panel-title">{title}</h2>
        {subtitle ? <span className="still-note">{subtitle}</span> : null}
      </div>
      {action}
    </div>
  );
}
