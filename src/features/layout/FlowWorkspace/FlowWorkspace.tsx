import type { ReactNode, RefObject } from 'react';
import styles from './FlowWorkspace.module.css';

interface FlowWorkspaceProps {
  sidebar: ReactNode;
  centerRef?: RefObject<HTMLElement | null>;
  children: ReactNode;
}

export function FlowWorkspace({ sidebar, centerRef, children }: FlowWorkspaceProps) {
  return (
    <main className={styles['flow-workspace']}>
      {sidebar}
      <section
        ref={centerRef}
        className={styles['flow-workspace__center']}
        aria-label="Opções do item selecionado"
        data-testid="flow-center"
      >
        {children}
      </section>
    </main>
  );
}
