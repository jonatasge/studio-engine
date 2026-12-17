import { useCallback, useState } from 'react';
import {
  clearHistory,
  deleteHistoryEntry,
  loadHistory,
  recordPromptInHistory,
} from '../../services/storage';
import type { HistoryEntry, PromptDirectorState } from '../../types/prompt';

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(() => loadHistory());

  const recordEntry = useCallback((state: PromptDirectorState) => {
    setHistory((prev) => recordPromptInHistory(state, prev));
  }, []);

  const removeEntry = useCallback((id: string) => {
    setHistory((prev) => deleteHistoryEntry(id, prev));
  }, []);

  const clearAll = useCallback(() => {
    setHistory(clearHistory());
  }, []);

  return {
    history,
    recordEntry,
    removeEntry,
    clearAll,
  };
}
