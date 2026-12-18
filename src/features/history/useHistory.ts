import { useCallback, useMemo, useState } from 'react';
import {
  clearHistoryBySource,
  deleteHistoryEntryBySource,
  loadSeparateHistory,
  recordCopiedPrompt,
  recordSavedPrompt,
  type SavePromptResult,
} from '../../services/storage';
import type { HistoryEntry, HistoryEntrySource, PromptDirectorState } from '../../types/prompt';

export function useHistory() {
  const [initial] = useState(() => loadSeparateHistory());
  const [savedEntries, setSavedEntries] = useState<HistoryEntry[]>(initial.saved);
  const [copiedEntries, setCopiedEntries] = useState<HistoryEntry[]>(initial.copied);

  const history = useMemo(() => {
    return [...savedEntries, ...copiedEntries].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  }, [savedEntries, copiedEntries]);

  const saveEntry = useCallback(
    (state: PromptDirectorState): SavePromptResult['status'] => {
      const result = recordSavedPrompt(state, savedEntries);
      if (result.status !== 'full') {
        setSavedEntries(result.saved);
      }
      return result.status;
    },
    [savedEntries]
  );

  const recordCopyEntry = useCallback((state: PromptDirectorState) => {
    setCopiedEntries((prev) => recordCopiedPrompt(state, prev));
  }, []);

  const removeEntry = useCallback((id: string, source?: HistoryEntrySource) => {
    if (source === 'copied') {
      setCopiedEntries((prev) => deleteHistoryEntryBySource(id, 'copied', prev));
      return;
    }
    if (source === 'saved') {
      setSavedEntries((prev) => deleteHistoryEntryBySource(id, 'saved', prev));
      return;
    }
    // Fallback if source is omitted
    setSavedEntries((prev) => deleteHistoryEntryBySource(id, 'saved', prev));
    setCopiedEntries((prev) => deleteHistoryEntryBySource(id, 'copied', prev));
  }, []);

  const clearAll = useCallback((scope: 'all' | HistoryEntrySource = 'all') => {
    if (scope === 'all' || scope === 'saved') {
      setSavedEntries(clearHistoryBySource('saved'));
    }
    if (scope === 'all' || scope === 'copied') {
      setCopiedEntries(clearHistoryBySource('copied'));
    }
  }, []);

  return {
    history,
    savedEntries,
    copiedEntries,
    saveEntry,
    recordCopyEntry,
    removeEntry,
    clearAll,
  };
}
