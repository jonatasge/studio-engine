import type { ReactNode } from 'react';
import { FieldTitle } from '../../atoms/FieldTitle/FieldTitle';
import './FieldGroup.css';

interface FieldGroupProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function FieldGroup({
  label,
  htmlFor,
  hint,
  action,
  className = '',
  children,
}: FieldGroupProps) {
  return (
    <div className={`field-group${className ? ` ${className}` : ''}`}>
      {hint || action ? (
        <div className="field-label-row">
          <FieldTitle htmlFor={htmlFor}>{label}</FieldTitle>
          {hint ? <span className="field-hint">{hint}</span> : null}
          {action}
        </div>
      ) : (
        <FieldTitle htmlFor={htmlFor}>{label}</FieldTitle>
      )}
      {children}
    </div>
  );
}
