import { Fragment, useMemo } from 'react';
import { ALL_PICKER_FIELDS, OPTION_PLACEHOLDER_IMAGE } from '../../../core/catalog';
import { buildPrompt, detectCombinationConflicts } from '../../../core/prompt-builder';
import { isFieldSelected } from '../../director/usePromptDirector';
import type { CustomFieldKey, PromptDirectorState, PromptLanguage } from '../../../types/prompt';
import { CopyButton } from '../../../shared/components/CopyButton/CopyButton';
import { PanelHeader } from '../../../shared/components/PanelHeader/PanelHeader';
import { SaveIcon } from '../../../shared/components/SaveIcon/SaveIcon';
import { TrashIcon } from '../../../shared/components/TrashIcon/TrashIcon';
import './PreviewPanel.css';

interface PreviewPanelProps {
  state: PromptDirectorState;
  copied: boolean;
  flash: boolean;
  mobileExpanded: boolean;
  onToggleMobileExpanded: () => void;
  onJumpToParam: (key: CustomFieldKey) => void;
  onRemoveParam: (key: CustomFieldKey) => void;
  onChangeLanguage: (lang: PromptLanguage) => void;
  onCopyPrompt: (prompt: string) => void;
  onSaveHistory: () => void;
  onClearSelections: () => void;
  onRandomizeDirection: () => void;
  onRandomizeModel: () => void;
}

function renderHighlightedPrompt(prompt: string) {
  const parts = prompt.split(/(\[[^\]]+\])/g);
  return parts.map((part, idx) =>
    part.startsWith('[') && part.endsWith(']') ? (
      <span key={idx} className="prompt-tag">
        {part}
      </span>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
}

export function PreviewPanel({
  state,
  copied,
  flash,
  mobileExpanded,
  onToggleMobileExpanded,
  onJumpToParam,
  onRemoveParam,
  onChangeLanguage,
  onCopyPrompt,
  onSaveHistory,
  onClearSelections,
  onRandomizeDirection,
  onRandomizeModel,
}: PreviewPanelProps) {
  const prompt = useMemo(() => buildPrompt(state), [state]);
  const { warnings, conflictingFields } = useMemo(() => detectCombinationConflicts(state), [state]);

  const selectedFields = useMemo(
    () => ALL_PICKER_FIELDS.filter((f) => isFieldSelected(state, f.key)),
    [state]
  );

  const wordCount = prompt.trim() ? prompt.trim().split(/\s+/).length : 0;
  const charCount = prompt.length;
  const refsCount = state.includeProduct ? state.references.length : 0;

  return (
    <aside
      className={`flow-output${mobileExpanded ? ' is-expanded' : ''}`}
      aria-label="Resultado do prompt e seleções"
    >
      <div className="sheet-handle-bar">
        <div>
          <div className="sheet-handle-pill" />
          <span className="sheet-handle-title">
            {selectedFields.length > 0
              ? `Seleções (${selectedFields.length})`
              : 'Direção Livre (IA)'}
          </span>
        </div>
        <div className="sheet-handle-actions">
          <button
            type="button"
            className="copy-btn is-compact"
            onClick={() => onCopyPrompt(prompt)}
          >
            {copied ? 'Copiado!' : 'Copiar'}
          </button>
          <button type="button" className="sheet-toggle-btn" onClick={onToggleMobileExpanded}>
            {mobileExpanded ? 'Recolher ▼' : 'Expandir ▲'}
          </button>
        </div>
      </div>

      <div className="selected-strip-section">
        <span className="panel-kicker">
          Parâmetros Selecionados{selectedFields.length > 0 ? ` (${selectedFields.length})` : ''}
        </span>
        <div className="selected-mini-strip">
          {selectedFields.length === 0 ? (
            <span className="mini-strip-empty">
              Nenhum parâmetro fixado — a IA escolhe livremente.
            </span>
          ) : (
            selectedFields.map((f) => {
              const val = state[f.key] as string;
              const opt = f.options.find((o) => o.id === val) ?? f.options[0]!;
              const imgUrl = opt.imageUrl ?? OPTION_PLACEHOLDER_IMAGE;
              const customText = (state.customValues[f.key] ?? '').trim();
              const label =
                val === 'outro' ? customText || `${f.label}: Outro` : (opt.shortLabel ?? opt.label);
              const isConflict = conflictingFields.has(f.key);

              return (
                <div
                  key={f.key}
                  className={`mini-chip${isConflict ? ' is-conflict' : ''}`}
                  title={`${f.label}: ${label}`}
                  onClick={() => onJumpToParam(f.key)}
                >
                  <img
                    className="mini-chip-img"
                    src={imgUrl}
                    alt=""
                    onError={(event) => {
                      if (event.currentTarget.src !== OPTION_PLACEHOLDER_IMAGE) {
                        event.currentTarget.src = OPTION_PLACEHOLDER_IMAGE;
                      }
                    }}
                  />
                  <span className="mini-chip-text">
                    {isConflict ? '⚠ ' : ''}
                    {label}
                  </span>
                  <button
                    type="button"
                    className="mini-chip-remove"
                    aria-label={`Remover ${f.label}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onRemoveParam(f.key);
                    }}
                  >
                    ×
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="flow-output-body">
        <PanelHeader
          kicker="Saída em Tempo Real"
          title="Prompt Gerado"
          action={
            <div className="preview-toolbar">
              <div className="lang-switch" role="group" aria-label="Idioma do prompt">
                <button
                  type="button"
                  className={`lang-btn${state.language === 'pt' ? ' is-active' : ''}`}
                  aria-pressed={state.language === 'pt'}
                  onClick={() => onChangeLanguage('pt')}
                >
                  PT
                </button>
                <button
                  type="button"
                  className={`lang-btn${state.language === 'en' ? ' is-active' : ''}`}
                  aria-pressed={state.language === 'en'}
                  onClick={() => onChangeLanguage('en')}
                >
                  EN
                </button>
              </div>
            </div>
          }
        />

        {warnings.length > 0 ? (
          <div className="combination-warnings">
            {warnings.map((w, i) => (
              <div key={i} className="combination-warning-item">
                {w}
              </div>
            ))}
          </div>
        ) : null}

        <div
          className={`prompt-surface${flash ? ' is-flashing' : ''}`}
          role="region"
          aria-live="polite"
          aria-label="Preview do prompt gerado"
        >
          {renderHighlightedPrompt(prompt)}
        </div>

        <div className="prompt-stats">
          <span>
            {wordCount} palavras · {charCount} caracteres
          </span>
          <span>
            {refsCount} {refsCount === 1 ? 'referência travada' : 'referências travadas'}
          </span>
        </div>

        <div className="output-randomize-bar">
          <button
            type="button"
            className="secondary-btn"
            title="Sortear direção"
            onClick={onRandomizeDirection}
          >
            <span>🎲 Direção</span>
          </button>
          <button
            type="button"
            className="secondary-btn"
            disabled={state.references.includes('modelo-cenario')}
            title={
              state.references.includes('modelo-cenario')
                ? 'Desativado porque "Ref. de Modelo / Cenário" está marcado'
                : 'Sortear modelo'
            }
            onClick={onRandomizeModel}
          >
            <span>🎲 Modelo</span>
          </button>
        </div>

        <div className="action-bar">
          <button
            type="button"
            className="secondary-btn"
            title="Limpar parâmetros de direção e modelo"
            onClick={onClearSelections}
          >
            <TrashIcon />
            <span>Limpar</span>
          </button>
          <button
            type="button"
            className="secondary-btn"
            title="Salvar no histórico"
            onClick={onSaveHistory}
          >
            <SaveIcon />
            <span>Salvar</span>
          </button>
          <CopyButton copied={copied} onClick={() => onCopyPrompt(prompt)} />
        </div>
      </div>
    </aside>
  );
}
