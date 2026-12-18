import { describe, expect, it } from 'vitest';
import { DEFAULT_STATE } from '../src/core/catalog';
import {
  COPIED_STORAGE_KEY,
  HISTORY_STORAGE_KEY,
  MAX_COPIED_ITEMS,
  MAX_SAVED_ITEMS,
  SAVED_STORAGE_KEY,
  clearHistoryBySource,
  createHistoryEntry,
  deleteHistoryEntryBySource,
  loadDraftState,
  loadSeparateHistory,
  recordCopiedPrompt,
  recordSavedPrompt,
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

  it('keeps at most 50 copied prompts, evicts oldest copied when full, and deduplicates', () => {
    const storage = createMemoryStorage();
    let copied: HistoryEntry[] = [];

    for (let i = 1; i <= MAX_COPIED_ITEMS + 4; i += 1) {
      copied = recordCopiedPrompt(
        {
          ...DEFAULT_STATE,
          brandName: `MARCA ${i}`,
          productDescription: `Descrição única do item ${i}`,
        },
        copied,
        storage
      );
    }

    expect(copied).toHaveLength(MAX_COPIED_ITEMS);
    expect(copied[0]?.brandLabel).toBe(`MARCA ${MAX_COPIED_ITEMS + 4}`);
    expect(copied[MAX_COPIED_ITEMS - 1]?.brandLabel).toBe('MARCA 5');

    // Recording an identical copied prompt bumps it to top without adding a duplicate
    const duplicateState = copied[3]!.state;
    copied = recordCopiedPrompt(duplicateState, copied, storage);
    expect(copied).toHaveLength(MAX_COPIED_ITEMS);
    expect(copied[0]?.brandLabel).toBe(duplicateState.brandName);

    const reloaded = loadSeparateHistory(storage);
    expect(reloaded.copied).toHaveLength(MAX_COPIED_ITEMS);
    expect(reloaded.copied[0]?.brandLabel).toBe(duplicateState.brandName);
  });

  it('keeps at most 50 saved prompts, blocks new saves when full, and allows updating existing', () => {
    const storage = createMemoryStorage();
    let saved: HistoryEntry[] = [];

    for (let i = 1; i <= MAX_SAVED_ITEMS; i += 1) {
      const res = recordSavedPrompt(
        {
          ...DEFAULT_STATE,
          brandName: `SALVA ${i}`,
          productDescription: `Produto salvo ${i}`,
        },
        saved,
        storage
      );
      expect(res.status).toBe('added');
      saved = res.saved;
    }

    expect(saved).toHaveLength(MAX_SAVED_ITEMS);

    // Attempting to save a 51st new prompt returns 'full' and keeps existing 50 intact
    const fullRes = recordSavedPrompt(
      {
        ...DEFAULT_STATE,
        brandName: 'SALVA 51',
        productDescription: 'Produto extra',
      },
      saved,
      storage
    );
    expect(fullRes.status).toBe('full');
    expect(fullRes.saved).toHaveLength(MAX_SAVED_ITEMS);
    expect(fullRes.saved[0]?.brandLabel).toBe(`SALVA ${MAX_SAVED_ITEMS}`);

    // Re-saving an already saved prompt succeeds with 'updated'
    const existingState = saved[5]!.state;
    const updateRes = recordSavedPrompt(existingState, saved, storage);
    expect(updateRes.status).toBe('updated');
    expect(updateRes.saved).toHaveLength(MAX_SAVED_ITEMS);
    expect(updateRes.saved[0]?.brandLabel).toBe(existingState.brandName);
  });

  it('handles localStorage quota errors safely for saved and copied memories', () => {
    const inner = createMemoryStorage();
    let failWrites = false;
    const quotaStorage: Storage = {
      get length() {
        return inner.length;
      },
      clear: () => inner.clear(),
      getItem: (k) => inner.getItem(k),
      key: (i) => inner.key(i),
      removeItem: (k) => inner.removeItem(k),
      setItem: (k, v) => {
        if (failWrites) {
          throw new Error('QuotaExceededError');
        }
        inner.setItem(k, v);
      },
    };

    const s1 = { ...DEFAULT_STATE, brandName: 'A' };
    const s2 = { ...DEFAULT_STATE, brandName: 'B' };
    const s3 = { ...DEFAULT_STATE, brandName: 'C' };

    const saved = recordSavedPrompt(s1, [], quotaStorage).saved;
    let copied = recordCopiedPrompt(s1, [], quotaStorage);
    copied = recordCopiedPrompt(s2, copied, quotaStorage);

    // Simulate quota error on next write: saved refuses without losing s1; copied trims oldest
    failWrites = true;
    const savedFail = recordSavedPrompt(s2, saved, quotaStorage);
    expect(savedFail.status).toBe('full');
    expect(savedFail.saved).toHaveLength(1);
    expect(savedFail.saved[0]?.brandLabel).toBe('A');

    // Allow writes again only when payload has <= 1 item
    const trimmedQuotaStorage: Storage = {
      ...quotaStorage,
      setItem: (k, v) => {
        if (k === COPIED_STORAGE_KEY && (JSON.parse(v) as unknown[]).length > 1) {
          throw new Error('QuotaExceededError');
        }
        inner.setItem(k, v);
      },
    };
    const copiedTrimmed = recordCopiedPrompt(s3, copied, trimmedQuotaStorage);
    expect(copiedTrimmed).toHaveLength(1);
    expect(copiedTrimmed[0]?.brandLabel).toBe('C');
  });

  it('deletes individual entries, clears by source, and migrates legacy history', () => {
    const storage = createMemoryStorage();
    const legacySaved = createHistoryEntry(
      { ...DEFAULT_STATE, brandName: 'LEGACY SAVED' },
      'saved'
    );
    const legacyCopied = createHistoryEntry(
      { ...DEFAULT_STATE, brandName: 'LEGACY COPIED' },
      'copied'
    );
    storage.setItem(HISTORY_STORAGE_KEY, JSON.stringify([legacySaved, legacyCopied]));

    const migrated = loadSeparateHistory(storage);
    expect(migrated.saved).toHaveLength(1);
    expect(migrated.saved[0]?.brandLabel).toBe('LEGACY SAVED');
    expect(migrated.copied).toHaveLength(1);
    expect(migrated.copied[0]?.brandLabel).toBe('LEGACY COPIED');
    expect(storage.getItem(SAVED_STORAGE_KEY)).toBeTruthy();
    expect(storage.getItem(COPIED_STORAGE_KEY)).toBeTruthy();

    const afterDelete = deleteHistoryEntryBySource(
      migrated.saved[0]!.id,
      'saved',
      migrated.saved,
      storage
    );
    expect(afterDelete).toHaveLength(0);

    const afterClear = clearHistoryBySource('copied', storage);
    expect(afterClear).toHaveLength(0);
    expect(loadSeparateHistory(storage)).toEqual({ saved: [], copied: [] });
  });
});
