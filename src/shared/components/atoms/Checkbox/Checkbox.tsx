import { cn } from '../../../utils/cn';
import styles from './Checkbox.module.css';

interface CheckboxProps {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
  className?: string;
}

export function Checkbox({ label, checked, disabled = false, onChange, className }: CheckboxProps) {
  return (
    <label
      className={cn(
        styles['checkbox-chip'],
        checked && styles['checkbox-chip--checked'],
        disabled && styles['checkbox-chip--disabled'],
        className
      )}
    >
      <input
        type="checkbox"
        className={styles['checkbox-chip__input']}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <span>{label}</span>
    </label>
  );
}
