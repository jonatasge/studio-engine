import type { ReactNode } from 'react';
import './FieldTitle.css';

interface FieldTitleProps {
  children: ReactNode;
  htmlFor?: string;
  variant?: 'default' | 'mono';
  className?: string;
}

export function FieldTitle({
  children,
  htmlFor,
  variant = 'default',
  className = '',
}: FieldTitleProps) {
  const classes = ['field-title', variant === 'mono' ? 'field-title--mono' : '', className]
    .filter(Boolean)
    .join(' ');

  if (htmlFor) {
    return (
      <label className={classes} htmlFor={htmlFor}>
        {children}
      </label>
    );
  }

  return <span className={classes}>{children}</span>;
}
