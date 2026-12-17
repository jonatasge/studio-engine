import type { ReactNode } from 'react';
import { FieldTitle } from '../../atoms/FieldTitle/FieldTitle';
import { cn } from '../../../utils/cn';
import styles from './FieldGroup.module.css';

interface FieldGroupProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function FieldGroup({ label, htmlFor, hint, action, className, children }: FieldGroupProps) {
  return (
    <div className={cn(styles['field-group'], className)}>
      {hint || action ? (
        <div className={styles['field-group__label-row']}>
          <FieldTitle htmlFor={htmlFor}>{label}</FieldTitle>
          {hint ? <span className={styles['field-group__hint']}>{hint}</span> : null}
          {action}
        </div>
      ) : (
        <FieldTitle htmlFor={htmlFor}>{label}</FieldTitle>
      )}
      {children}
    </div>
  );
}
