import './MobileDrawerBackdrop.css';

interface MobileDrawerBackdropProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawerBackdrop({ open, onClose }: MobileDrawerBackdropProps) {
  return (
    <div
      className={`mobile-drawer-backdrop${open ? ' is-open' : ''}`}
      aria-hidden={!open}
      onClick={onClose}
    />
  );
}
