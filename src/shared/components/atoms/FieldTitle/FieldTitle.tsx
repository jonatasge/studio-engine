import type { ReactNode } from 'react';
import './FieldTitle.css';

interface FieldTitleProps {
  children: ReactNode;
  htmlFor?: string;
  className?: string;
}

export function FieldTitle({ children, htmlFor, className = '' }: FieldTitleProps) {
  const classes = ['field-title', className].filter(Boolean).join(' ');

  if (htmlFor) {
    return (
      <label className={classes} htmlFor={htmlFor}>
        {children}
      </label>
    );
  }

  return <span className={classes}>{children}</span>;
}
