import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { ALL_PICKER_FIELDS, SIDEBAR_PICKER_GROUPS, findPreset } from './core/catalog';
import type { NavSectionId } from './core/catalog';
import { buildPrompt } from './core/prompt-builder';
import { APP_ROUTES, LEGACY_ROUTE_REDIRECTS, NAV_ROUTES, getRouteForNav } from './core/routes';
import { useClipboard } from './shared/hooks/useClipboard';
import { useHistory } from './features/history/useHistory';
import { ConflictConfirmModal } from './features/director/ConflictConfirmModal/ConflictConfirmModal';
import { getPresetOverwrites, usePromptDirector } from './features/director/usePromptDirector';
import type { CustomFieldKey, HistoryEntry, PresetId } from './types/prompt';
import { ConfirmActionModal } from './shared/components/organisms/ConfirmActionModal/ConfirmActionModal';
import confirmModalStyles from './shared/components/organisms/ConfirmActionModal/ConfirmActionModal.module.css';
import { AppHeader } from './features/layout/AppHeader/AppHeader';
import type { AppViewMode } from './features/layout/AppHeader/AppHeader';
import { FlowWorkspace } from './features/layout/FlowWorkspace/FlowWorkspace';
import { SidebarNav } from './features/layout/SidebarNav/SidebarNav';
import { BoardView } from './features/board/BoardView/BoardView';
import { countSelectedBoardItems } from './features/board/board-items';
import { FieldPickerPanel } from './features/picker/FieldPickerPanel/FieldPickerPanel';
import { HistoryPanel } from './features/history/HistoryPanel/HistoryPanel';
import { PresetsPanel } from './features/presets/PresetsPanel/PresetsPanel';
import { PreviewPanel } from './features/preview/PreviewPanel/PreviewPanel';
import { ProductPanel } from './features/settings/ProductPanel/ProductPanel';
import { HistoryDetailModal } from './features/history/HistoryDetailModal/HistoryDetailModal';
import { SavedMemoryFullModal } from './features/history/SavedMemoryFullModal/SavedMemoryFullModal';
import { OptionCompareModal } from './features/picker/OptionCompareModal/OptionCompareModal';
import { PresetZoomModal } from './features/presets/PresetZoomModal/PresetZoomModal';
import styles from './App.module.css';

export function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    state,
    setIncludeProduct,
    setBrandName,
    setCategory,
    setProductDescription,
    toggleReference,
    setModelReference,
    setLanguage,
    setAntiAiLock,
    setOutputAspectRatio,
    resetGeneralSettings,
    resetProductSettings,
    selectOption,
    setCustomValue,
    clearParam,
    applyPreset,
    randomizeDirection,
    randomizeModel,
    loadState,
    clearSelections,
    pendingConflict,
    confirmPendingConflict,
    cancelPendingConflict,
  } = usePromptDirector();

  const {
    history,
    savedEntries,
    copiedEntries,
    saveEntry,
    recordCopyEntry,
    removeEntry,
    clearAll: clearHistoryAll,
  } = useHistory();
  const { isCopied, copy } = useClipboard();

  const [flashPreview, setFlashPreview] = useState(false);
  const [savedMemoryFullOpen, setSavedMemoryFullOpen] = useState(false);
  const [pendingPresetId, setPendingPresetId] = useState<PresetId | null>(null);
  const flashTimerRef = useRef<number | null>(null);

  const [presetModalId, setPresetModalId] = useState<PresetId | null>(null);
  const [optionModal, setOptionModal] = useState<{
    key: CustomFieldKey;
    value: string;
  } | null>(null);
  const [historyModalId, setHistoryModalId] = useState<string | null>(null);

  const centerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current !== null) {
        window.clearTimeout(flashTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (centerRef.current) {
      centerRef.current.scrollTop = 0;
    }
  }, [location.pathname]);

  const triggerFlash = useCallback(() => {
    setFlashPreview(true);
    if (flashTimerRef.current !== null) {
      window.clearTimeout(flashTimerRef.current);
    }
    flashTimerRef.current = window.setTimeout(() => {
      setFlashPreview(false);
      flashTimerRef.current = null;
    }, 360);
  }, []);

  const handleSelectNav = useCallback(
    (id: NavSectionId) => {
      navigate(getRouteForNav(id));
    },
    [navigate]
  );

  const handleGoBoard = useCallback(() => {
    navigate(APP_ROUTES.board);
  }, [navigate]);

  const handleGoPrompt = useCallback(() => {
    navigate(APP_ROUTES.prompt);
  }, [navigate]);

  const handleCopyMainPrompt = useCallback(
    async (prompt: string) => {
      const ok = await copy(prompt, 'main');
      if (ok) {
        recordCopyEntry(state);
      }
    },
    [copy, recordCopyEntry, state]
  );

  const handleCopyHistoryEntry = useCallback(
    async (entry: HistoryEntry, feedbackKey: string) => {
      const ok = await copy(entry.prompt, feedbackKey);
      if (ok) {
        recordCopyEntry(entry.state);
      }
    },
    [copy, recordCopyEntry]
  );

  const handleSaveHistory = useCallback(() => {
    const status = saveEntry(state);
    if (status === 'full') {
      setSavedMemoryFullOpen(true);
      return;
    }
    triggerFlash();
  }, [saveEntry, state, triggerFlash]);

  const handleLoadHistoryEntry = useCallback(
    (entry: HistoryEntry) => {
      loadState(entry.state);
      triggerFlash();
    },
    [loadState, triggerFlash]
  );

  const handleRequestApplyPreset = useCallback(
    (id: PresetId) => {
      const overwrites = getPresetOverwrites(state, id);
      if (overwrites.length === 0) {
        applyPreset(id);
        triggerFlash();
        return;
      }
      setPendingPresetId(id);
    },
    [applyPreset, state, triggerFlash]
  );

  const handleConfirmApplyPreset = useCallback(() => {
    if (!pendingPresetId) return;
    applyPreset(pendingPresetId);
    triggerFlash();
  }, [applyPreset, pendingPresetId, triggerFlash]);

  const handleRandomizeDirection = useCallback(() => {
    randomizeDirection();
    triggerFlash();
  }, [randomizeDirection, triggerFlash]);

  const handleRandomizeModel = useCallback(() => {
    randomizeModel();
    triggerFlash();
  }, [randomizeModel, triggerFlash]);

  const activeHistoryEntry = historyModalId
    ? (history.find((e) => e.id === historyModalId) ?? null)
    : null;

  const currentPrompt = useMemo(() => buildPrompt(state), [state]);
  const isCurrentPromptSaved = useMemo(
    () => savedEntries.some((entry) => entry.prompt === currentPrompt),
    [savedEntries, currentPrompt]
  );

  const selectedCount = useMemo(() => countSelectedBoardItems(state), [state]);

  const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
  const viewMode: AppViewMode =
    normalizedPath === APP_ROUTES.board
      ? 'board'
      : normalizedPath === APP_ROUTES.prompt
        ? 'prompt'
        : 'catalog';

  const pendingPreset = findPreset(pendingPresetId);
  const pendingPresetOverwrites = useMemo(
    () => (pendingPresetId ? getPresetOverwrites(state, pendingPresetId) : []),
    [pendingPresetId, state]
  );

  return (
    <>
      <AppHeader
        viewMode={viewMode}
        selectedCount={selectedCount}
        onGoBoard={handleGoBoard}
        onGoPrompt={handleGoPrompt}
      />

      <div key={viewMode} className={styles['app-view-stage']}>
        <Routes>
          <Route
            path={APP_ROUTES.board}
            element={
              <BoardView
                state={state}
                onAddCategory={handleSelectNav}
                onSwapField={handleSelectNav}
                onRemoveField={clearParam}
                onOpenNav={handleSelectNav}
                onRandomizeDirection={handleRandomizeDirection}
                onRandomizeModel={handleRandomizeModel}
                onClearAll={clearSelections}
              />
            }
          />
          <Route
            path={APP_ROUTES.prompt}
            element={
              <PreviewPanel
                state={state}
                copied={isCopied('main')}
                saved={isCurrentPromptSaved}
                flash={flashPreview}
                onChangeLanguage={setLanguage}
                onCopyPrompt={handleCopyMainPrompt}
                onSaveHistory={handleSaveHistory}
                onBackToBoard={handleGoBoard}
              />
            }
          />
          <Route
            path="*"
            element={
              <FlowWorkspace
                centerRef={centerRef}
                sidebar={
                  <SidebarNav
                    state={state}
                    onRandomizeDirection={handleRandomizeDirection}
                    onRandomizeModel={handleRandomizeModel}
                  />
                }
              >
                <Routes>
                  <Route
                    path={NAV_ROUTES.produto}
                    element={
                      <ProductPanel
                        state={state}
                        onToggleIncludeProduct={setIncludeProduct}
                        onBrandChange={setBrandName}
                        onCategoryChange={setCategory}
                        onDescriptionChange={setProductDescription}
                        onToggleReference={toggleReference}
                        onToggleModelReference={setModelReference}
                        onToggleAntiAi={setAntiAiLock}
                        onAspectRatioChange={setOutputAspectRatio}
                        onResetGeneral={resetGeneralSettings}
                        onResetProduct={resetProductSettings}
                      />
                    }
                  />
                  <Route
                    path={NAV_ROUTES.presets}
                    element={
                      <PresetsPanel
                        activePreset={state.activePreset}
                        onSelectPreset={handleRequestApplyPreset}
                        onZoomPreset={(id) => setPresetModalId(id)}
                      />
                    }
                  />
                  <Route
                    path={NAV_ROUTES.historico}
                    element={
                      <HistoryPanel
                        history={history}
                        savedCount={savedEntries.length}
                        copiedCount={copiedEntries.length}
                        isCopied={isCopied}
                        onOpenEntry={(entry) => setHistoryModalId(entry.id)}
                        onLoadEntry={handleLoadHistoryEntry}
                        onCopyEntry={(entry) =>
                          handleCopyHistoryEntry(entry, `history:${entry.id}`)
                        }
                        onDeleteEntry={removeEntry}
                        onClearAll={clearHistoryAll}
                      />
                    }
                  />
                  {SIDEBAR_PICKER_GROUPS.map((group) => {
                    const configs = group.fieldKeys
                      .map((k) => ALL_PICKER_FIELDS.find((f) => f.key === k))
                      .filter((f): f is NonNullable<typeof f> => Boolean(f));
                    return (
                      <Route
                        key={group.id}
                        path={NAV_ROUTES[group.id]}
                        element={
                          <FieldPickerPanel
                            configs={configs}
                            state={state}
                            onSelectOption={selectOption}
                            onClearField={clearParam}
                            onCustomChange={setCustomValue}
                            onZoomOption={(key, value) => setOptionModal({ key, value })}
                          />
                        }
                      />
                    );
                  })}
                  {Object.entries(LEGACY_ROUTE_REDIRECTS).map(([legacyPath, targetPath]) => (
                    <Route
                      key={legacyPath}
                      path={legacyPath}
                      element={<Navigate to={targetPath} replace />}
                    />
                  ))}
                  <Route path="*" element={<Navigate to={APP_ROUTES.board} replace />} />
                </Routes>
              </FlowWorkspace>
            }
          />
        </Routes>
      </div>

      <HistoryDetailModal
        entry={activeHistoryEntry}
        copied={activeHistoryEntry ? isCopied(`modal:${activeHistoryEntry.id}`) : false}
        onClose={() => setHistoryModalId(null)}
        onCopy={(entry) => handleCopyHistoryEntry(entry, `modal:${entry.id}`)}
        onLoad={handleLoadHistoryEntry}
        onDelete={removeEntry}
      />

      <SavedMemoryFullModal
        open={savedMemoryFullOpen}
        savedCount={savedEntries.length}
        onClose={() => setSavedMemoryFullOpen(false)}
        onManageSaved={() => navigate(NAV_ROUTES.historico)}
      />

      <PresetZoomModal
        presetId={presetModalId}
        onClose={() => setPresetModalId(null)}
        onApply={handleRequestApplyPreset}
        onNavigate={setPresetModalId}
      />

      <ConfirmActionModal
        open={Boolean(pendingPreset)}
        kicker="Confirmar Preset"
        title="Aplicar preset de direção?"
        description={
          <>
            O preset <strong>{pendingPreset?.label}</strong> alterará{' '}
            {pendingPresetOverwrites.length === 1
              ? 'o seguinte parâmetro já selecionado:'
              : 'os seguintes parâmetros já selecionados:'}
          </>
        }
        confirmLabel="Aplicar preset"
        onConfirm={handleConfirmApplyPreset}
        onClose={() => setPendingPresetId(null)}
      >
        <ul className={confirmModalStyles['confirm-action-modal__list']}>
          {pendingPresetOverwrites.map((item) => (
            <li key={item.key} className={confirmModalStyles['confirm-action-modal__item']}>
              <span className={confirmModalStyles['confirm-action-modal__field']}>
                {item.fieldLabel}
              </span>
              <span className={confirmModalStyles['confirm-action-modal__value']}>
                {item.currentLabel} → {item.nextLabel}
              </span>
            </li>
          ))}
        </ul>
      </ConfirmActionModal>

      <OptionCompareModal
        target={optionModal}
        state={state}
        onClose={() => setOptionModal(null)}
        onSelect={selectOption}
        onNavigate={setOptionModal}
      />

      <ConflictConfirmModal
        pending={pendingConflict}
        onConfirm={confirmPendingConflict}
        onCancel={cancelPendingConflict}
      />
    </>
  );
}
