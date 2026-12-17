import { cn } from '../../../shared/utils/cn';
import styles from './MobileDrawerBackdrop.module.css';

interface MobileDrawerBackdropProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawerBackdrop({ open, onClose }: MobileDrawerBackdropProps) {
  return (
    <div
      className={cn(
        styles['mobile-drawer-backdrop'],
        open && styles['mobile-drawer-backdrop--open']
      )}
      aria-hidden={!open}
      data-testid="mobile-drawer-backdrop"
      onClick={onClose}
    />
  );
}
