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

  it('renders the Direction Board at / with 3 categories, counter, and Ver Prompt CTA', () => {
    renderApp();
    expect(screen.getByText(/STUDIO ENGINE/i)).toBeTruthy();
    expect(screen.getByTestId('board-view')).toBeTruthy();
    expect(screen.getByTestId('board-section-model')).toBeTruthy();
    expect(screen.getByTestId('board-section-scene')).toBeTruthy();
    expect(screen.getByTestId('board-section-camera')).toBeTruthy();
    expect(screen.getByTestId('active-params-counter').textContent).toBe('0 parâmetros ativos');
    expect(screen.getByTestId('view-prompt-btn')).toBeTruthy();
  });

  it('navigates from Board -> Catalog -> Board and allows swapping and removing cards', () => {
    renderApp();

    // Empty category CTA opens Catalog (Tela B) without PreviewPanel
    fireEvent.click(screen.getByRole('button', { name: /Adicionar parâmetro em Câmera & Luz/i }));
    expect(screen.getByTestId('flow-sidebar')).toBeTruthy();
    expect(screen.queryByTestId('flow-output')).toBeNull();
    expect(screen.getByTestId('back-to-board-btn').textContent).toContain('Voltar ao Quadro (0)');

    // Select an option and return to Board
    const editorialCard = screen.getAllByRole('button', { name: /Editorial/i })[0]!;
    fireEvent.click(editorialCard);
    expect(screen.getByTestId('back-to-board-btn').textContent).toContain('Voltar ao Quadro (1)');

    fireEvent.click(screen.getByTestId('back-to-board-btn'));
    expect(screen.getByTestId('board-view')).toBeTruthy();
    expect(screen.getByTestId('active-params-counter').textContent).toBe('1 parâmetro ativo');
    expect(screen.getAllByTestId('board-card')).toHaveLength(1);

    // Non-empty category still shows "+ Adicionar" at the end
    const cameraSection = screen.getByTestId('board-section-camera');
    expect(within(cameraSection).getByTestId('board-add-card')).toBeTruthy();

    // Remove card directly from Board
    fireEvent.click(screen.getByRole('button', { name: /^Remover Editorial$/i }));
    expect(screen.queryAllByTestId('board-card')).toHaveLength(0);
    expect(screen.getByTestId('active-params-counter').textContent).toBe('0 parâmetros ativos');
  });

  it('skips preset confirmation when no pre-selected parameter changes, and confirms with list when overwriting', () => {
    renderApp(['/presets']);
    const cinemaCard = screen.getAllByRole('button', { name: /Cinema 35mm/i })[0]!;
    fireEvent.click(cinemaCard);

    // No pre-selected parameters conflict with Cinema 35mm -> applies immediately without modal
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByText(/Preset: Cinema 35mm/i)).toBeTruthy();

    // Switching to another preset overwrites already selected preset parameters -> asks confirmation
    const otherPresetCard = screen.getAllByRole('button', { name: /Sol Brutal/i })[0]!;
    fireEvent.click(otherPresetCard);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeTruthy();
    expect(screen.getByText(/Aplicar preset de direção\?/i)).toBeTruthy();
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

    // Prompt view reflects the selected preset
    fireEvent.click(screen.getByTestId('back-to-board-btn'));
    fireEvent.click(screen.getByTestId('view-prompt-btn'));
    const preview = screen.getByLabelText(/Preview do prompt gerado/i);
    expect(preview.textContent).toContain('Kodak Ektar 100');
  });

  it('mutes model fields in sidebar when mode is set to Still', () => {
    renderApp(['/format']);
    const stillCard = screen.getAllByRole('button', { name: /Still \/ Produto Isolado/i })[0]!;
    fireEvent.click(stillCard);

    const modelPoseLink = screen.getByRole('link', { name: /^Postura Corporal$/i });
    const modelHandsLink = screen.getByRole('link', { name: /^Gestos & Mãos$/i });
    const modelExpLink = screen.getByRole('link', { name: /^Expressões & Olhar$/i });
    expect(modelPoseLink.getAttribute('data-muted')).toBe('true');
    expect(modelHandsLink.getAttribute('data-muted')).toBe('true');
    expect(modelExpLink.getAttribute('data-muted')).toBe('true');
  });

  it('switches prompt language between PT and EN in Prompt screen', () => {
    renderApp(['/prompt']);
    const preview = screen.getByLabelText(/Preview do prompt gerado/i);
    const ptText = preview.textContent ?? '';
    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    const enText = preview.textContent ?? '';
    expect(enText).not.toBe(ptText);
    expect(enText).toContain('[ANTI-AI');
  });

  it('saves prompt to local history and displays it in History panel', () => {
    renderApp(['/prompt']);
    fireEvent.click(screen.getByRole('button', { name: /^Salvar$/i }));

    fireEvent.click(screen.getByTestId('prompt-back-btn'));
    fireEvent.click(screen.getByRole('button', { name: /^Histórico$/i }));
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

    renderApp(['/prompt']);

    // Save first prompt
    fireEvent.click(screen.getByRole('button', { name: /^Salvar$/i }));
    expect(screen.getByRole('button', { name: /^Salvo$/i })).toBeTruthy();

    // Change brand in Ajustes so prompt differs, then copy it in Prompt view
    fireEvent.click(screen.getByTestId('prompt-back-btn'));
    fireEvent.click(screen.getByRole('button', { name: /^Ajustes$/i }));
    const brandInput = screen.getByPlaceholderText(/Nome da marca/i);
    fireEvent.change(brandInput, { target: { value: 'AURORA' } });

    fireEvent.click(screen.getByTestId('back-to-board-btn'));
    fireEvent.click(screen.getByTestId('view-prompt-btn'));
    expect(screen.getByRole('button', { name: /^Salvar$/i })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /^Copiar$/i }));
    expect(screen.getByRole('button', { name: /^Salvar$/i })).toBeTruthy();

    await waitFor(() => {
      fireEvent.click(screen.getByTestId('prompt-back-btn'));
    });
    fireEvent.click(screen.getByRole('button', { name: /^Histórico$/i }));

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

    renderApp(['/prompt']);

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
    renderApp(['/prompt']);

    // Save prompt in PT
    fireEvent.click(screen.getByRole('button', { name: /^Salvar$/i }));
    expect(screen.getByRole('button', { name: /^Salvo$/i })).toBeTruthy();

    // Change brand so prompt is unsaved, then reload the saved entry from History
    fireEvent.click(screen.getByTestId('prompt-back-btn'));
    fireEvent.click(screen.getByRole('button', { name: /^Ajustes$/i }));
    fireEvent.change(screen.getByPlaceholderText(/Nome da marca/i), {
      target: { value: 'OUTRA' },
    });

    fireEvent.click(screen.getByRole('link', { name: /Histórico/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Reutilizar$/i }));

    // Go to Prompt view and verify it is saved in PT, then switches to Salvar in EN
    fireEvent.click(screen.getByTestId('back-to-board-btn'));
    fireEvent.click(screen.getByTestId('view-prompt-btn'));
    expect(screen.getByRole('button', { name: /^Salvo$/i })).toBeTruthy();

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

    renderApp(['/prompt']);

    fireEvent.click(screen.getByRole('button', { name: /^Salvar$/i }));
    fireEvent.click(screen.getByTestId('prompt-back-btn'));
    fireEvent.click(screen.getByRole('button', { name: /^Histórico$/i }));

    // Copy directly from the saved card in HistoryPanel
    const savedCard = screen.getByTestId('history-item');
    fireEvent.click(within(savedCard).getByRole('button', { name: /^Copiar$/i }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Copiados \(1\/50\)/i })).toBeTruthy();
    });
    expect(screen.getByRole('button', { name: /Salvos \(1\/50\)/i })).toBeTruthy();
  });

  it('asks confirmation before clearing history or resetting settings', () => {
    renderApp(['/settings']);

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
    fireEvent.click(screen.getByTestId('back-to-board-btn'));
    fireEvent.click(screen.getByTestId('view-prompt-btn'));
    fireEvent.click(screen.getByRole('button', { name: /^Salvar$/i }));
    fireEvent.click(screen.getByTestId('prompt-back-btn'));
    fireEvent.click(screen.getByRole('button', { name: /^Histórico$/i }));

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
    renderApp(['/prompt']);
    fireEvent.click(screen.getByRole('button', { name: /^Salvar$/i }));
    fireEvent.click(screen.getByTestId('prompt-back-btn'));
    fireEvent.click(screen.getByRole('button', { name: /^Histórico$/i }));

    fireEvent.click(screen.getByTestId('history-item'));
    const detailModal = screen.getByRole('dialog');
    expect(
      within(detailModal).getByText(
        /\d+ palavras? · \d+ caracteres? · \d+ (referência travada|referências)/
      )
    ).toBeTruthy();
  });
});
