import { FieldTitle } from '../../atoms/FieldTitle/FieldTitle';
import { SwitchControl } from '../../molecules/SwitchControl/SwitchControl';
import { cn } from '../../../utils/cn';
import styles from './ToggleField.module.css';

interface ToggleFieldProps {
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

export function ToggleField({
  title,
  description,
  checked,
  onChange,
  className,
}: ToggleFieldProps) {
  return (
    <div className={cn(styles['toggle-field'], className)}>
      <div>
        <FieldTitle>{title}</FieldTitle>
        <p className={styles['toggle-field__desc']}>{description}</p>
      </div>
      <SwitchControl checked={checked} label={title} onChange={onChange} />
    </div>
  );
}
