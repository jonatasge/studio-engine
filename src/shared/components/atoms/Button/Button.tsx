import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Button.module.css';

type ButtonVariant = 'secondary' | 'primary' | 'link';
type ButtonSize = 'md' | 'sm';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnlyMobile?: boolean;
  children: ReactNode;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  secondary: styles['button--secondary'] ?? '',
  primary: styles['button--primary'] ?? '',
  link: styles['button--link'] ?? '',
};

export function Button({
  variant = 'secondary',
  size = 'md',
  iconOnlyMobile = false,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        VARIANT_CLASS[variant],
        size === 'sm' && styles['button--sm'],
        iconOnlyMobile && styles['button--icon-mobile'],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
