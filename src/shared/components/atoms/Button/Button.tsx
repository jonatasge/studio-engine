import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

type ButtonVariant = 'secondary' | 'link';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  secondary: 'secondary-btn',
  link: 'inline-link-btn',
};

export function Button({
  variant = 'secondary',
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseClass = VARIANT_CLASS[variant];
  return (
    <button type={type} className={`${baseClass}${className ? ` ${className}` : ''}`} {...props}>
      {children}
    </button>
  );
}
