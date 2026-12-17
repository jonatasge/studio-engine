import { cn } from '../../../utils/cn';
import styles from './SwitchControl.module.css';

interface SwitchControlProps {
  checked: boolean;
  label: string;
  onChange: (next: boolean) => void;
}

export function SwitchControl({ checked, label, onChange }: SwitchControlProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={styles['switch-control']}
      onClick={() => onChange(!checked)}
    >
      <span
        className={cn(
          styles['switch-control__segment'],
          checked
            ? styles['switch-control__segment--label']
            : styles['switch-control__segment--off']
        )}
      >
        {checked ? 'ON' : ''}
      </span>
      <span
        className={cn(
          styles['switch-control__segment'],
          checked ? styles['switch-control__segment--on'] : styles['switch-control__segment--label']
        )}
      >
        {checked ? '' : 'OFF'}
      </span>
    </button>
  );
}
