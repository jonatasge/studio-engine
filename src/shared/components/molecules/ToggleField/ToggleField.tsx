import { FieldTitle } from '../../atoms/FieldTitle/FieldTitle';
import { SwitchControl } from '../../molecules/SwitchControl/SwitchControl';
import './ToggleField.css';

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
  className = '',
}: ToggleFieldProps) {
  return (
    <div className={`toggle-field${className ? ` ${className}` : ''}`}>
      <div>
        <FieldTitle>{title}</FieldTitle>
        <p className="toggle-field-desc">{description}</p>
      </div>
      <SwitchControl checked={checked} label={title} onChange={onChange} />
    </div>
  );
}
