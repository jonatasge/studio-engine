// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_STATE } from '../src/core/catalog';
import { MAX_SAVED_ITEMS, SAVED_STORAGE_KEY, createHistoryEntry } from '../src/services/storage';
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
    expect(screen.getByText(/^Especificações$/i)).toBeTruthy();
    expect(screen.getByLabelText(/Preview do prompt gerado/i)).toBeTruthy();
  });

  it('skips preset confirmation when no pre-selected parameter changes, and confirms with list when overwriting', () => {
    renderApp();
    fireEvent.click(screen.getByRole('link', { name: /Presets de Direção/i }));
    const cinemaCard = screen.getAllByRole('button', { name: /Cinema 35mm/i })[0]!;
    fireEvent.click(cinemaCard);

    // No pre-selected parameters conflict with Cinema 35mm -> applies immediately without modal
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByText(/Preset: Cinema 35mm/i)).toBeTruthy();
    const preview = screen.getByLabelText(/Preview do prompt gerado/i);
    expect(preview.textContent).toContain('CineStill 800T');

    // Switching to another preset overwrites already selected preset parameters -> asks confirmation
    const otherPresetCard = screen.getAllByRole('button', { name: /Sol Brutal/i })[0]!;
    fireEvent.click(otherPresetCard);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeTruthy();
    expect(screen.getByText(/Aplicar preset de direção\?/i)).toBeTruthy();
    // Lists specific overwritten fields inside the confirmation modal
    expect(within(dialog).getByText(/CineStill 800T/i)).toBeTruthy();

    // Canceling preserves Cinema 35mm
    fireEvent.click(screen.getByRole('button', { name: /^Cancelar$/i }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByText(/Preset: Cinema 35mm/i)).toBeTruthy();

    // Confirming applies Sol Brutal
    fireEvent.click(otherPresetCard);
    fireEvent.click(screen.getByRole('button', { name: /^Aplicar preset$/i }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByText(/Preset: Sol Brutal/i)).toBeTruthy();
  });

  it('mutes model fields in sidebar when mode is set to Still', () => {
    renderApp();
    fireEvent.click(screen.getByRole('link', { name: /^Formato$/i }));
    const stillCard = screen.getAllByRole('button', { name: /Still \/ Produto Isolado/i })[0]!;
    fireEvent.click(stillCard);

    const modelPoseLink = screen.getByRole('link', { name: /^Postura Corporal$/i });
    const modelHandsLink = screen.getByRole('link', { name: /^Gestos & Mãos$/i });
    const modelExpLink = screen.getByRole('link', { name: /^Expressões & Olhar$/i });
    expect(modelPoseLink.getAttribute('data-muted')).toBe('true');
    expect(modelHandsLink.getAttribute('data-muted')).toBe('true');
    expect(modelExpLink.getAttribute('data-muted')).toBe('true');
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
    const historyNav = screen.getByRole('link', { name: /Histórico/i });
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

  it('differentiates saved and copied prompts in history and filters by source', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    });

    renderApp();

    // Save first prompt
    fireEvent.click(screen.getByRole('button', { name: /^Salvar$/i }));
    expect(screen.getByRole('button', { name: /^Salvo$/i })).toBeTruthy();

    // Change brand so prompt differs, then copy it (not saved yet -> button reverts to Salvar)
    const brandInput = screen.getByPlaceholderText(/Nome da marca/i);
    fireEvent.change(brandInput, { target: { value: 'AURORA' } });
    expect(screen.getByRole('button', { name: /^Salvar$/i })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /^Copiar$/i }));
    expect(screen.getByRole('button', { name: /^Salvar$/i })).toBeTruthy();

    await waitFor(() => {
      expect(screen.getByRole('link', { name: /Histórico/i })).toBeTruthy();
    });

    fireEvent.click(screen.getByRole('link', { name: /Histórico/i }));

    const items = screen.getAllByTestId('history-item');
    expect(items).toHaveLength(2);
    expect(items[0]?.getAttribute('data-source')).toBe('copied');
    expect(items[1]?.getAttribute('data-source')).toBe('saved');
    expect(screen.getByText('Copiado')).toBeTruthy();
    expect(screen.getByText('Salvo')).toBeTruthy();

    // Filter to saved only
    fireEvent.click(screen.getByRole('button', { name: /Salvos \(1\/50\)/i }));
    const savedItems = screen.getAllByTestId('history-item');
    expect(savedItems).toHaveLength(1);
    expect(savedItems[0]?.getAttribute('data-source')).toBe('saved');

    // Filter to copied only
    fireEvent.click(screen.getByRole('button', { name: /Copiados \(1\/50\)/i }));
    const copiedItems = screen.getAllByTestId('history-item');
    expect(copiedItems).toHaveLength(1);
    expect(copiedItems[0]?.getAttribute('data-source')).toBe('copied');
  });

  it('alerts the user with a modal when saved memory is full instead of evicting saved prompts', () => {
    const prefilled = Array.from({ length: MAX_SAVED_ITEMS }, (_, idx) =>
      createHistoryEntry(
        {
          ...DEFAULT_STATE,
          brandName: `MARCA ${idx + 1}`,
          productDescription: `Produto ${idx + 1}`,
        },
        'saved'
      )
    );
    window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(prefilled));

    renderApp();

    // Current prompt (default brand) is not in the 50 prefilled saved prompts
    fireEvent.click(screen.getByRole('button', { name: /^Salvar$/i }));

    expect(screen.getByRole('dialog')).toBeTruthy();
    expect(screen.getByText(/Limite de prompts salvos atingido/i)).toBeTruthy();
    expect(
      screen.getByText(/não é possível salvar mais prompts sem remover algum antes/i)
    ).toBeTruthy();

    // Navigate to History via modal CTA and confirm all 50 saved prompts are intact
    fireEvent.click(screen.getByRole('button', { name: /Gerenciar Salvos/i }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getAllByTestId('history-item')).toHaveLength(MAX_SAVED_ITEMS);
  });

  it('reverts save button from Salvo to Salvar when loading a saved prompt and changing language', () => {
    renderApp();

    // Save prompt in PT
    fireEvent.click(screen.getByRole('button', { name: /^Salvar$/i }));
    expect(screen.getByRole('button', { name: /^Salvo$/i })).toBeTruthy();

    // Change brand so prompt is unsaved, then reload the saved entry from History
    fireEvent.change(screen.getByPlaceholderText(/Nome da marca/i), {
      target: { value: 'OUTRA' },
    });
    expect(screen.getByRole('button', { name: /^Salvar$/i })).toBeTruthy();

    fireEvent.click(screen.getByRole('link', { name: /Histórico/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Reutilizar$/i }));
    expect(screen.getByRole('button', { name: /^Salvo$/i })).toBeTruthy();

    // Switch language to EN -> prompt text changes, so it is no longer saved
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByRole('button', { name: /^Salvar$/i })).toBeTruthy();
  });

  it('records a copied entry when copying a saved prompt directly from HistoryPanel', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    });

    renderApp();

    fireEvent.click(screen.getByRole('button', { name: /^Salvar$/i }));
    fireEvent.click(screen.getByRole('link', { name: /Histórico/i }));

    // Copy directly from the saved card in HistoryPanel
    const savedCard = screen.getByTestId('history-item');
    fireEvent.click(within(savedCard).getByRole('button', { name: /^Copiar$/i }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Copiados \(1\/50\)/i })).toBeTruthy();
    });
    expect(screen.getByRole('button', { name: /Salvos \(1\/50\)/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Histórico/i })).toBeTruthy();
  });

  it('asks confirmation before clearing history or resetting settings', () => {
    renderApp();

    // Change brand so "Limpar tudo" appears in ProductPanel
    const brandInput = screen.getByPlaceholderText(/Nome da marca/i);
    fireEvent.change(brandInput, { target: { value: 'SOLARIS' } });
    fireEvent.click(screen.getByRole('button', { name: /^Limpar tudo$/i }));

    expect(screen.getByRole('dialog')).toBeTruthy();
    expect(screen.getByText(/Limpar especificações do produto\?/i)).toBeTruthy();
    expect(screen.getByText(/Esta ação não pode ser desfeita\./i)).toBeTruthy();

    // Cancel keeps brand value
    fireEvent.click(screen.getByRole('button', { name: /^Cancelar$/i }));
    expect((screen.getByPlaceholderText(/Nome da marca/i) as HTMLInputElement).value).toBe(
      'SOLARIS'
    );

    // Confirm clears brand value
    fireEvent.click(screen.getByRole('button', { name: /^Limpar tudo$/i }));
    const confirmModal = screen.getByRole('dialog');
    fireEvent.click(within(confirmModal).getByRole('button', { name: /^Limpar tudo$/i }));
    expect((screen.getByPlaceholderText(/Nome da marca/i) as HTMLInputElement).value).toBe('');

    // Save a prompt and test confirmation in HistoryPanel
    fireEvent.click(screen.getByRole('button', { name: /^Salvar$/i }));
    fireEvent.click(screen.getByRole('link', { name: /Histórico/i }));

    fireEvent.click(screen.getByRole('button', { name: /^Limpar tudo$/i }));
    expect(screen.getByRole('dialog')).toBeTruthy();
    expect(screen.getByText(/Limpar todo o histórico\?/i)).toBeTruthy();
    expect(screen.getByText(/Esta ação não pode ser desfeita\./i)).toBeTruthy();

    // Cancel keeps entry
    fireEvent.click(screen.getByRole('button', { name: /^Cancelar$/i }));
    expect(screen.getAllByTestId('history-item')).toHaveLength(1);

    // Confirm clears history
    fireEvent.click(screen.getByRole('button', { name: /^Limpar tudo$/i }));
    const historyConfirmModal = screen.getByRole('dialog');
    fireEvent.click(within(historyConfirmModal).getByRole('button', { name: /^Limpar tudo$/i }));
    expect(screen.queryAllByTestId('history-item')).toHaveLength(0);
  });

  it('displays words, characters and references count in HistoryDetailModal', () => {
    renderApp();
    fireEvent.click(screen.getByRole('button', { name: /^Salvar$/i }));
    fireEvent.click(screen.getByRole('link', { name: /Histórico/i }));

    fireEvent.click(screen.getByTestId('history-item'));
    const detailModal = screen.getByRole('dialog');
    expect(
      within(detailModal).getByText(
        /\d+ palavras? · \d+ caracteres? · \d+ (referência travada|referências)/
      )
    ).toBeTruthy();
  });
});
