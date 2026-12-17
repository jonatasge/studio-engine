import '../../molecules/SegmentedSwitch/SegmentedSwitch.css';
import './SwitchControl.css';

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
      className="lang-switch anti-ai-switch"
      onClick={() => onChange(!checked)}
    >
      <span className={`lang-btn${checked ? ' is-label' : ' is-thumb-off'}`}>
        {checked ? 'ON' : ''}
      </span>
      <span className={`lang-btn${checked ? ' is-thumb-on' : ' is-label'}`}>
        {checked ? '' : 'OFF'}
      </span>
    </button>
  );
}
