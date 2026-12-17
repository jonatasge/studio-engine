import { describe, expect, it } from 'vitest';
import { DEFAULT_STATE } from '../src/core/catalog';
import {
  MAX_HISTORY_ITEMS,
  clearHistory,
  deleteHistoryEntry,
  loadDraftState,
  loadHistory,
  recordPromptInHistory,
  saveDraftState,
} from '../src/services/storage';
import type { HistoryEntry, PromptDirectorState } from '../src/types/prompt';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

describe('storage service', () => {
  it('saves and reloads draft state safely, falling back on invalid values', () => {
    const storage = createMemoryStorage();
    const custom: PromptDirectorState = {
      ...DEFAULT_STATE,
      brandName: 'SOLARIS',
      category: 'beleza-cosmeticos',
      productDescription: 'Frasco de vidro fumê irregular com tampa metálica pesada.',
      references: ['frente', 'macro-detalhe'],
      antiAiLock: true,
      targetModel: 'generic',
    };

    saveDraftState(custom, storage);
    const loaded = loadDraftState(storage);

    expect(loaded).toEqual(custom);
  });

  it('migrates legacy camera field and zenital-flat-lay into separate lens, angle, and framing fields safely', () => {
    const storage = createMemoryStorage();
    storage.setItem(
      'studio-engine:draft:v1',
      JSON.stringify({
        ...DEFAULT_STATE,
        lens: undefined,
        angleVertical: undefined,
        angleHorizontal: undefined,
        angleRoll: undefined,
        angle: undefined,
        framing: undefined,
        camera: 'zenital-flat-lay',
      })
    );

    const loaded = loadDraftState(storage);
    expect(loaded.angleVertical).toBe('vista-topo');
    expect(loaded.lens).toBe('85mm-retrato');
    expect(loaded.framing).toBe(DEFAULT_STATE.framing);

    storage.setItem(
      'studio-engine:draft:v1',
      JSON.stringify({
        ...DEFAULT_STATE,
        angleVertical: undefined,
        angleHorizontal: undefined,
        angleRoll: undefined,
        angle: 'angulo-holandes',
      })
    );
    const migratedDutch = loadDraftState(storage);
    expect(migratedDutch.angleRoll).toBe('angulo-holandes');
    expect(migratedDutch.angleVertical).toBe(DEFAULT_STATE.angleVertical);
  });

  it('returns default state when localStorage has corrupted JSON', () => {
    const storage = createMemoryStorage();
    storage.setItem('studio-engine:draft:v1', '{broken-json');

    const loaded = loadDraftState(storage);
    expect(loaded.category).toBe(DEFAULT_STATE.category);
    expect(loaded.antiAiLock).toBe(true);
  });

  it('keeps at most 10 unique prompts in history and deduplicates identical prompts', () => {
    const storage = createMemoryStorage();
    let history: HistoryEntry[] = [];

    for (let i = 1; i <= 14; i += 1) {
      history = recordPromptInHistory(
        {
          ...DEFAULT_STATE,
          brandName: `MARCA ${i}`,
          productDescription: `Descrição única do item ${i}`,
        },
        history,
        storage
      );
    }

    expect(history).toHaveLength(MAX_HISTORY_ITEMS);
    expect(history[0]?.brandLabel).toBe('MARCA 14');
    expect(history[MAX_HISTORY_ITEMS - 1]?.brandLabel).toBe('MARCA 5');

    // Recording an identical prompt again deduplicates rather than adding a duplicate row
    const duplicateState = history[3]!.state;
    history = recordPromptInHistory(duplicateState, history, storage);
    expect(history).toHaveLength(MAX_HISTORY_ITEMS);
    expect(history[0]?.brandLabel).toBe(duplicateState.brandName);

    // Reload from storage
    const reloaded = loadHistory(storage);
    expect(reloaded).toHaveLength(MAX_HISTORY_ITEMS);
    expect(reloaded[0]?.brandLabel).toBe(duplicateState.brandName);
  });

  it('deletes individual entries and clears history', () => {
    const storage = createMemoryStorage();
    let history = recordPromptInHistory(
      { ...DEFAULT_STATE, brandName: 'A' },
      [],
      storage
    );
    history = recordPromptInHistory(
      { ...DEFAULT_STATE, brandName: 'B' },
      history,
      storage
    );

    expect(history).toHaveLength(2);
    history = deleteHistoryEntry(history[0]!.id, history, storage);
    expect(history).toHaveLength(1);
    expect(history[0]?.brandLabel).toBe('A');

    history = clearHistory(storage);
    expect(history).toHaveLength(0);
    expect(loadHistory(storage)).toHaveLength(0);
  });
});
