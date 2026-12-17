import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './FieldTitle.module.css';

interface FieldTitleProps {
  children: ReactNode;
  htmlFor?: string;
  className?: string;
}

export function FieldTitle({ children, htmlFor, className }: FieldTitleProps) {
  const classes = cn(styles['field-title'], className);

  if (htmlFor) {
    return (
      <label className={classes} htmlFor={htmlFor}>
        {children}
      </label>
    );
  }

  return <span className={classes}>{children}</span>;
}
