import type { ReactNode, RefObject } from 'react';
import './FlowWorkspace.css';

interface FlowWorkspaceProps {
  sidebar: ReactNode;
  aside: ReactNode;
  centerRef?: RefObject<HTMLElement | null>;
  children: ReactNode;
}

export function FlowWorkspace({ sidebar, aside, centerRef, children }: FlowWorkspaceProps) {
  return (
    <main className="flow-workspace">
      {sidebar}
      <section ref={centerRef} className="flow-center" aria-label="Opções do item selecionado">
        {children}
      </section>
      {aside}
    </main>
  );
}
