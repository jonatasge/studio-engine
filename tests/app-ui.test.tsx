// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from '../src/App';

function renderApp(initialEntries = ['/']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <App />
    </MemoryRouter>
  );
}

describe('Studio Engine React UI', () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      value: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => store.set(k, v),
        removeItem: (k: string) => store.delete(k),
        clear: () => store.clear(),
      },
    });
  });

  afterEach(() => {
    cleanup();
  });

  it('renders the 3-column workspace with Product & References active by default', () => {
    renderApp();
    expect(screen.getByText(/STUDIO ENGINE/i)).toBeTruthy();
    expect(screen.getByText(/Trava Estrutural de Fidelidade 100%/i)).toBeTruthy();
    expect(screen.getByLabelText(/Preview do prompt gerado/i)).toBeTruthy();
  });

  it('applies a direction preset and updates the generated prompt', () => {
    renderApp();
    fireEvent.click(screen.getByRole('link', { name: /Presets de Direção/i }));
    const presetCard = screen.getAllByRole('button', { name: /Cinema 35mm/i })[0]!;
    fireEvent.click(presetCard);

    expect(screen.getByText(/Preset: Cinema 35mm/i)).toBeTruthy();
    const preview = screen.getByLabelText(/Preview do prompt gerado/i);
    expect(preview.textContent).toContain('CineStill 800T');
  });

  it('mutes model fields in sidebar when mode is set to Still', () => {
    renderApp();
    fireEvent.click(screen.getByRole('link', { name: /^Modo$/i }));
    const stillCard = screen.getAllByRole('button', { name: /Still \/ Produto Isolado/i })[0]!;
    fireEvent.click(stillCard);

    const modelPoseLink = screen.getByRole('link', { name: /^Pose$/i });
    expect(modelPoseLink.className).toContain('is-muted');
  });

  it('switches prompt language between PT and EN', () => {
    renderApp();
    const preview = screen.getByLabelText(/Preview do prompt gerado/i);
    const ptText = preview.textContent ?? '';
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    const enText = preview.textContent ?? '';
    expect(enText).not.toBe(ptText);
    expect(enText).toContain('[ANTI-AI');
  });

  it('saves prompt to local history and displays it in History panel', () => {
    renderApp();
    fireEvent.click(screen.getByRole('button', { name: /^Salvar$/i }));
    const historyNav = screen.getByRole('link', { name: /Histórico \(1\)/i });
    expect(historyNav).toBeTruthy();

    fireEvent.click(historyNav);
    expect(screen.getAllByRole('button', { name: /Reutilizar/i }).length).toBeGreaterThan(0);
  });

  it('opens and closes preset zoom modal on Escape', () => {
    renderApp(['/presets']);
    fireEvent.click(screen.getByRole('button', { name: /Ampliar imagem de Cinema 35mm/i }));

    expect(screen.getByRole('dialog')).toBeTruthy();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
