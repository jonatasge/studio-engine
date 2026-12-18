import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { ALL_PICKER_FIELDS, SIDEBAR_PICKER_GROUPS } from './core/catalog';
import type { NavSectionId } from './core/catalog';
import { LEGACY_ROUTE_REDIRECTS, NAV_ROUTES, getRouteForNav } from './core/routes';
import { useClipboard } from './shared/hooks/useClipboard';
import { useHistory } from './features/history/useHistory';
import { ConflictConfirmModal } from './features/director/ConflictConfirmModal/ConflictConfirmModal';
import { usePromptDirector } from './features/director/usePromptDirector';
import type { CustomFieldKey, HistoryEntry, PresetId } from './types/prompt';
import { AppHeader } from './features/layout/AppHeader/AppHeader';
import { FlowWorkspace } from './features/layout/FlowWorkspace/FlowWorkspace';
import { MobileDrawerBackdrop } from './features/layout/MobileDrawerBackdrop/MobileDrawerBackdrop';
import { SidebarNav } from './features/layout/SidebarNav/SidebarNav';
import { FieldPickerPanel } from './features/picker/FieldPickerPanel/FieldPickerPanel';
import { HistoryPanel } from './features/history/HistoryPanel/HistoryPanel';
import { PresetsPanel } from './features/presets/PresetsPanel/PresetsPanel';
import { PreviewPanel } from './features/preview/PreviewPanel/PreviewPanel';
import { SelectedParamsBar } from './features/preview/SelectedParamsBar/SelectedParamsBar';
import { ProductPanel } from './features/settings/ProductPanel/ProductPanel';
import { HistoryDetailModal } from './features/history/HistoryDetailModal/HistoryDetailModal';
import { OptionCompareModal } from './features/picker/OptionCompareModal/OptionCompareModal';
import { PresetZoomModal } from './features/presets/PresetZoomModal/PresetZoomModal';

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

  const { history, recordEntry, removeEntry, clearAll: clearHistoryAll } = useHistory();
  const { isCopied, copy } = useClipboard();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSheetExpanded, setMobileSheetExpanded] = useState(false);
  const [flashPreview, setFlashPreview] = useState(false);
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

  const [prevPathname, setPrevPathname] = useState(location.pathname);
  if (prevPathname !== location.pathname) {
    setPrevPathname(location.pathname);
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }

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
      setMobileMenuOpen(false);
    },
    [navigate]
  );

  const handleCopyMainPrompt = useCallback(
    async (prompt: string) => {
      const ok = await copy(prompt, 'main');
      if (ok) {
        recordEntry(state);
      }
    },
    [copy, recordEntry, state]
  );

  const handleSaveHistory = useCallback(() => {
    recordEntry(state);
    triggerFlash();
  }, [recordEntry, state, triggerFlash]);

  const handleLoadHistoryEntry = useCallback(
    (entry: HistoryEntry) => {
      loadState(entry.state);
      triggerFlash();
    },
    [loadState, triggerFlash]
  );

  const handleApplyPreset = useCallback(
    (id: PresetId) => {
      applyPreset(id);
      triggerFlash();
    },
    [applyPreset, triggerFlash]
  );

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

  return (
    <>
      <AppHeader
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
      />

      <MobileDrawerBackdrop open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <FlowWorkspace
        centerRef={centerRef}
        sidebar={
          <SidebarNav
            state={state}
            historyCount={history.length}
            mobileOpen={mobileMenuOpen}
            onNavigate={() => setMobileMenuOpen(false)}
            onRandomizeDirection={handleRandomizeDirection}
            onRandomizeModel={handleRandomizeModel}
          />
        }
        aside={
          <PreviewPanel
            state={state}
            copied={isCopied('main')}
            flash={flashPreview}
            mobileExpanded={mobileSheetExpanded}
            onSetMobileExpanded={setMobileSheetExpanded}
            onChangeLanguage={setLanguage}
            onCopyPrompt={handleCopyMainPrompt}
            onSaveHistory={handleSaveHistory}
            onClearSelections={clearSelections}
            onJumpToParam={handleSelectNav}
            onRemoveParam={clearParam}
          />
        }
      >
        <Routes>
          <Route path="/" element={<Navigate to={NAV_ROUTES.produto} replace />} />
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
                onSelectPreset={handleApplyPreset}
                onZoomPreset={(id) => setPresetModalId(id)}
              />
            }
          />
          <Route
            path={NAV_ROUTES.historico}
            element={
              <HistoryPanel
                history={history}
                isCopied={isCopied}
                onOpenEntry={(entry) => setHistoryModalId(entry.id)}
                onLoadEntry={handleLoadHistoryEntry}
                onCopyEntry={(entry) => copy(entry.prompt, `history:${entry.id}`)}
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
          <Route path="*" element={<Navigate to={NAV_ROUTES.produto} replace />} />
        </Routes>
      </FlowWorkspace>

      <SelectedParamsBar
        state={state}
        onJumpToParam={handleSelectNav}
        onRemoveParam={clearParam}
        onClearAll={clearSelections}
      />

      <HistoryDetailModal
        entry={activeHistoryEntry}
        copied={activeHistoryEntry ? isCopied(`modal:${activeHistoryEntry.id}`) : false}
        onClose={() => setHistoryModalId(null)}
        onCopy={(entry) => copy(entry.prompt, `modal:${entry.id}`)}
        onLoad={handleLoadHistoryEntry}
        onDelete={removeEntry}
      />

      <PresetZoomModal
        presetId={presetModalId}
        onClose={() => setPresetModalId(null)}
        onApply={handleApplyPreset}
        onNavigate={setPresetModalId}
      />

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
