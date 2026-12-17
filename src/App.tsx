import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { PICKER_FIELDS } from './core/catalog';
import type { NavSectionId } from './core/catalog';
import { NAV_ROUTES, getRouteForNav } from './core/routes';
import { useClipboard } from './hooks/useClipboard';
import { useHistory } from './hooks/useHistory';
import { usePromptDirector } from './hooks/usePromptDirector';
import type { CustomFieldKey, HistoryEntry, PresetId } from './types/prompt';
import { AppHeader } from './components/layout/AppHeader';
import { SidebarNav } from './components/layout/SidebarNav';
import { FieldPickerPanel } from './components/panels/FieldPickerPanel';
import { HistoryPanel } from './components/panels/HistoryPanel';
import { PresetsPanel } from './components/panels/PresetsPanel';
import { PreviewPanel } from './components/panels/PreviewPanel';
import { ProductPanel } from './components/panels/ProductPanel';
import { HistoryDetailModal } from './components/modals/HistoryDetailModal';
import { OptionCompareModal } from './components/modals/OptionCompareModal';
import { PresetZoomModal } from './components/modals/PresetZoomModal';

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
    selectOption,
    setCustomValue,
    clearParam,
    applyPreset,
    randomizeDirection,
    randomizeModel,
    loadState,
    clearSelections,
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

  useEffect(() => {
    setMobileMenuOpen(false);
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
    ? history.find((e) => e.id === historyModalId) ?? null
    : null;

  return (
    <>
      <AppHeader
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
      />

      <div
        className={`mobile-drawer-backdrop${mobileMenuOpen ? ' is-open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      <main className="flow-workspace">
        <SidebarNav
          state={state}
          historyCount={history.length}
          mobileOpen={mobileMenuOpen}
          onNavigate={() => setMobileMenuOpen(false)}
        />

        <section
          ref={centerRef}
          className="flow-center"
          aria-label="Opções do item selecionado"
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
            {PICKER_FIELDS.map((field) => (
              <Route
                key={field.key}
                path={NAV_ROUTES[field.key]}
                element={
                  <FieldPickerPanel
                    config={field}
                    state={state}
                    onSelectOption={selectOption}
                    onClearField={clearParam}
                    onCustomChange={setCustomValue}
                    onZoomOption={(key, value) => setOptionModal({ key, value })}
                  />
                }
              />
            ))}
            <Route path="*" element={<Navigate to={NAV_ROUTES.produto} replace />} />
          </Routes>
        </section>

        <PreviewPanel
          state={state}
          copied={isCopied('main')}
          flash={flashPreview}
          mobileExpanded={mobileSheetExpanded}
          onToggleMobileExpanded={() => setMobileSheetExpanded((prev) => !prev)}
          onJumpToParam={handleSelectNav}
          onRemoveParam={clearParam}
          onChangeLanguage={setLanguage}
          onCopyPrompt={handleCopyMainPrompt}
          onSaveHistory={handleSaveHistory}
          onClearSelections={clearSelections}
          onRandomizeDirection={handleRandomizeDirection}
          onRandomizeModel={handleRandomizeModel}
        />
      </main>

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
    </>
  );
}
