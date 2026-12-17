import {
  ANGLE_HORIZONTAL_OPTIONS,
  ANGLE_ROLL_OPTIONS,
  ANGLE_VERTICAL_OPTIONS,
  ATTITUDE_OPTIONS,
  CAMERA_EFFECT_OPTIONS,
  DEFAULT_STATE,
  DIRECTION_PRESETS,
  FILM_OPTIONS,
  FORMAT_OPTIONS,
  FRAMING_OPTIONS,
  LENS_OPTIONS,
  LIGHTING_OPTIONS,
  MODEL_ETHNICITY_OPTIONS,
  MODEL_HAIR_COLOR_OPTIONS,
  MODEL_HAIR_CUT_OPTIONS,
  MODEL_HAIR_LENGTH_OPTIONS,
  MODEL_OUTFIT_STYLE_OPTIONS,
  MODEL_POSE_OPTIONS,
  MODEL_SEX_OPTIONS,
  MODE_OPTIONS,
  OPTION_PLACEHOLDER_IMAGE,
  PRODUCT_CATEGORIES,
  REFERENCE_TYPES,
  SCENARIO_OPTIONS,
  detectMatchingPreset,
  findOption,
  findPreset,
} from '../core/catalog';
import {
  buildPrompt,
  detectCombinationConflicts,
  resolveAnglePrompt,
  resolveCameraEffectPrompt,
  resolveFormatPrompt,
  resolveFramingPrompt,
} from '../core/prompt-builder';
import { randomizeBoldDirection, randomizeModelAppearance } from '../core/randomizer';
import {
  MAX_HISTORY_ITEMS,
  clearHistory,
  deleteHistoryEntry,
  loadDraftState,
  loadHistory,
  recordPromptInHistory,
  saveDraftState,
} from '../services/storage';
import type {
  AngleHorizontalId,
  AngleRollId,
  AngleVerticalId,
  AttitudeId,
  CameraEffectId,
  CatalogOption,
  CustomFieldKey,
  FilmStockId,
  FormatId,
  FramingCompositionId,
  HistoryEntry,
  LensId,
  LightingId,
  ModelEthnicityId,
  ModelHairColorId,
  ModelHairCutId,
  ModelHairLengthId,
  ModelOutfitStyleId,
  ModelPoseId,
  ModelSexId,
  PresetId,
  ProductCategoryId,
  PromptDirectorState,
  PromptLanguage,
  ReferenceTypeId,
  ScenarioId,
  ShootingModeId,
} from '../types/prompt';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatPromptWithHighlight(prompt: string): string {
  return escapeHtml(prompt).replace(
    /(\[[^\]]+\])/g,
    '<span class="prompt-tag">$1</span>'
  );
}

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', 'true');
    helper.style.position = 'fixed';
    helper.style.top = '-9999px';
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(helper);
    return ok;
  } catch {
    return false;
  }
}

type NavSectionId = 'produto' | 'presets' | 'historico' | CustomFieldKey;

interface PickerFieldConfig {
  key: CustomFieldKey;
  label: string;
  section: 'direction' | 'model';
  options: readonly CatalogOption<string>[];
}

const PICKER_FIELDS: readonly PickerFieldConfig[] = [
  { key: 'format', label: 'Formato', section: 'direction', options: FORMAT_OPTIONS },
  { key: 'mode', label: 'Modo', section: 'direction', options: MODE_OPTIONS },
  { key: 'scenario', label: 'Cenário', section: 'direction', options: SCENARIO_OPTIONS },
  { key: 'lighting', label: 'Iluminação', section: 'direction', options: LIGHTING_OPTIONS },
  { key: 'lens', label: 'Lente / Óptica', section: 'direction', options: LENS_OPTIONS },
  { key: 'cameraEffect', label: 'Efeitos de Câmera', section: 'direction', options: CAMERA_EFFECT_OPTIONS },
  { key: 'angleVertical', label: 'Ângulo — Vertical', section: 'direction', options: ANGLE_VERTICAL_OPTIONS },
  { key: 'angleHorizontal', label: 'Ângulo — Posição', section: 'direction', options: ANGLE_HORIZONTAL_OPTIONS },
  { key: 'angleRoll', label: 'Ângulo — Rotação', section: 'direction', options: ANGLE_ROLL_OPTIONS },
  { key: 'framing', label: 'Plano & Composição', section: 'direction', options: FRAMING_OPTIONS },
  { key: 'film', label: 'Película / Acabamento', section: 'direction', options: FILM_OPTIONS },
  { key: 'attitude', label: 'Atitude / Ação', section: 'direction', options: ATTITUDE_OPTIONS },
  { key: 'modelSex', label: 'Modelo — Sexo', section: 'model', options: MODEL_SEX_OPTIONS },
  { key: 'modelEthnicity', label: 'Modelo — Etnia', section: 'model', options: MODEL_ETHNICITY_OPTIONS },
  { key: 'modelHairColor', label: 'Cabelo — Cor', section: 'model', options: MODEL_HAIR_COLOR_OPTIONS },
  { key: 'modelHairCut', label: 'Cabelo — Corte', section: 'model', options: MODEL_HAIR_CUT_OPTIONS },
  { key: 'modelHairLength', label: 'Cabelo — Comprimento', section: 'model', options: MODEL_HAIR_LENGTH_OPTIONS },
  { key: 'modelOutfitStyle', label: 'Estilo da Roupa', section: 'model', options: MODEL_OUTFIT_STYLE_OPTIONS },
  { key: 'modelPose', label: 'Pose', section: 'model', options: MODEL_POSE_OPTIONS },
];

export class StudioEngineApp {
  private resetPresetZoom: (() => void) | null = null;
  private resetOptionZoom: (() => void) | null = null;
  private activeNav: NavSectionId = 'produto';
  private mobileMenuOpen = false;
  private mobileSheetExpanded = false;
  private readonly root: HTMLElement;
  private state: PromptDirectorState;
  private history: HistoryEntry[];
  private copyTimer: number | null = null;
  private flashTimer: number | null = null;
  private copiedHistoryId: string | null = null;
  private historyCopyTimer: number | null = null;
  private activeModalEntryId: string | null = null;
  private modalCopyTimer: number | null = null;
  private activePresetModalId: PresetId | null = null;
  private activeOptionModal: { group: string; value: string } | null = null;
  private presetsExpanded = false;

  constructor(root: HTMLElement) {
    this.root = root;
    this.state = loadDraftState();
    this.history = loadHistory();
    this.mountShell();
    this.bindEvents();
    const initialPresetIdx = this.state.activePreset
      ? DIRECTION_PRESETS.findIndex((p) => p.id === this.state.activePreset)
      : -1;
    if (initialPresetIdx >= 3) {
      this.presetsExpanded = true;
    }
    this.syncUI(false);
  }

  private renderChipsHtml<T extends string>(
    group: string,
    options: readonly CatalogOption<T>[]
  ): string {
    return options
      .map(
        (opt) =>
          `<button type="button" class="chip" data-group="${group}" data-value="${opt.id}">${escapeHtml(opt.label)}</button>`
      )
      .join('');
  }

  private mountShell(): void {
    const initialVisiblePresets = 3;

    const presetsHtml = DIRECTION_PRESETS.map(
      (preset, index) => `
        <div class="preset-card${index >= initialVisiblePresets ? ' is-collapsible' : ''}" data-preset="${preset.id}" role="button" tabindex="0" aria-pressed="false">
          <div class="preset-thumb-wrap">
            <img
              class="preset-thumb"
              src="${preset.imageUrl}"
              alt="Referência visual: ${escapeHtml(preset.label)}"
              loading="lazy"
              decoding="async"
            />
            <button
              type="button"
              class="preset-zoom-btn"
              data-preset-preview="${preset.id}"
              aria-label="Ampliar imagem de ${escapeHtml(preset.label)}"
              title="Clique para visualizar maior"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="11" y1="8" x2="11" y2="14" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </button>
          </div>
          <div class="preset-body">
            <div class="preset-top">
              <span class="preset-name">${escapeHtml(preset.label)}</span>
              <span class="preset-indicator" aria-hidden="true"></span>
            </div>
            <span class="preset-spec">${escapeHtml(preset.specBadge)}</span>
            <span class="preset-desc">${escapeHtml(preset.tagline)}</span>
          </div>
        </div>
      `
    ).join('');

    const refsHtml = REFERENCE_TYPES.map(
      (ref) => `
        <label class="ref-check" data-ref-label="${ref.id}">
          <input type="checkbox" data-ref="${ref.id}" />
          <span>${escapeHtml(ref.label)}</span>
        </label>
      `
    ).join('');

    this.root.innerHTML = `
      <header class="top-header">
        <div class="header-inner">
          <div class="brand-group">
            <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Abrir menu de categorias" aria-expanded="false">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div class="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
                <circle cx="12" cy="12" r="3.6" />
                <path d="M7.5 5V3.5h4V5" />
              </svg>
            </div>
            <div>
              <h1 class="brand-title">STUDIO ENGINE <span class="brand-slash">//</span> PROMPT DIRECTOR</h1>
              <p class="brand-subtitle">Fotografia Comercial, Editorial &amp; Cinematográfica</p>
            </div>
          </div>

          <div class="header-meta">
            <span class="meta-pill meta-pill-amber"><span class="meta-dot"></span>Trava 100% Fidelidade</span>
            <span class="meta-pill">100% Local · Offline</span>
          </div>
        </div>
      </header>

      <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop"></div>

      <main class="flow-workspace">
        <!-- ESQUERDA: MENU DE CATEGORIAS -->
        <aside class="flow-sidebar" id="flow-sidebar" aria-label="Navegação de categorias">
          <div class="flow-sidebar-actions">
            <button type="button" class="randomize-btn" id="randomize-btn" title="Sortear direção">
              <span>🎲 Direção</span>
            </button>
            <button type="button" class="randomize-btn" id="randomize-model-btn" title="Sortear modelo">
              <span>🎲 Modelo</span>
            </button>
            <button type="button" class="secondary-btn flow-sidebar-clear" id="clear-params-btn" title="Voltar todos os parâmetros para Outro">
              <span>Limpar Seleções</span>
            </button>
          </div>
          <nav id="flow-sidebar-nav"></nav>
        </aside>

        <!-- CENTRO: CONTEÚDO DA CATEGORIA ATIVA -->
        <section class="flow-center" id="flow-center" aria-label="Opções do item selecionado">
          <!-- PRODUTO & REFERÊNCIAS -->
          <article class="panel" id="center-panel-produto">
            <div class="panel-header">
              <div>
                <span class="panel-kicker">01 // Bloco de Produto &amp; Marca</span>
                <h2 class="panel-title">Trava Estrutural de Fidelidade 100%</h2>
              </div>
              <span class="panel-badge">Lock Permanente</span>
            </div>

            <div class="field-group">
              <div class="field-label-row">
                <label class="field-label" for="brand-input">Marca / Estética (Opcional)</label>
                <span class="field-hint">Ex: Acne Studios, Rimowa, Estética Brutalista</span>
              </div>
              <input
                id="brand-input"
                type="text"
                class="text-input"
                placeholder="Nome da marca ou universo estético..."
                autocomplete="off"
              />
            </div>

            <div class="field-group">
              <span class="field-label">Categoria do Produto</span>
              <div class="chips-wrap">
                ${this.renderChipsHtml('category', PRODUCT_CATEGORIES)}
              </div>
            </div>

            <div class="field-group">
              <div class="field-label-row">
                <label class="field-label" for="product-desc-input">Descrição Estrutural Exata do Produto</label>
                <button type="button" class="inline-link-btn" id="clear-desc-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                  <span>Limpar texto</span>
                </button>
              </div>
              <textarea
                id="product-desc-input"
                class="text-area"
                placeholder="Cole ou descreva silhueta exata, formas irregulares/orgânicas, materiais, cores, texturas, proporções, costuras, gravações e posição exata de logos..."
              ></textarea>
            </div>

            <div class="field-group">
              <div class="field-label-row">
                <span class="field-label">Referências Anexadas no Chat</span>
                <span class="field-hint">O prompt ignora fundo/luz originais</span>
              </div>
              <div class="refs-grid">
                ${refsHtml}
              </div>
            </div>

            <div class="anti-ai-box">
              <label class="anti-ai-toggle" id="anti-ai-label">
                <input type="checkbox" id="anti-ai-checkbox" />
                <div>
                  <div class="anti-ai-title">
                    <span>Trava Anti-IA</span>
                    <span class="anti-ai-tag" id="anti-ai-status">ATIVA</span>
                  </div>
                  <p class="anti-ai-desc">
                    Proíbe pele plástica, luz difusa chapada, cenários genéricos de banco de imagem e poses estáticas; exige texturas reais, imperfeições naturais, contraste marcado e grão orgânico.
                  </p>
                </div>
              </label>
            </div>
          </article>

          <!-- PRESETS -->
          <article class="panel" id="center-panel-presets" hidden>
            <div class="panel-header">
              <div>
                <span class="panel-kicker">02 // Presets de Direção</span>
                <h2 class="panel-title">Direções Prontas de Campanha</h2>
              </div>
              <span class="panel-badge is-amber" id="active-preset-badge">Direção Custom</span>
            </div>

            <div class="presets-grid is-expanded" id="presets-grid">
              ${presetsHtml}
            </div>
          </article>

          <!-- CAMPO ATIVO (DIREÇÃO / MODELO) -->
          <article class="panel" id="center-panel-field" hidden>
            <div class="panel-header">
              <div>
                <span class="panel-kicker" id="center-field-kicker">Direção</span>
                <h2 class="panel-title" id="center-field-title">Campo</h2>
                <span class="still-note" id="center-field-note"></span>
              </div>
              <button type="button" class="secondary-btn" id="center-clear-field-btn" title="Deixar este campo para a IA (Outro)">
                <span>Limpar campo</span>
              </button>
            </div>

            <div class="option-cards-grid" id="center-options-grid"></div>

            <div class="custom-outro-wrap" id="center-custom-wrap" hidden style="margin-top: 0.75rem;">
              <input
                type="text"
                class="text-input custom-outro-input"
                id="center-custom-input"
                placeholder="Descreva sua opção personalizada (ou deixe vazio para a IA propor opções)..."
              />
            </div>
          </article>

          <!-- HISTÓRICO -->
          <article class="panel history-panel" id="center-panel-historico" hidden>
            <div class="panel-header">
              <div>
                <span class="panel-kicker">Histórico Local</span>
                <h2 class="panel-title">Últimos ${MAX_HISTORY_ITEMS} Prompts</h2>
              </div>
              <button type="button" class="inline-link-btn" id="clear-history-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
                <span>Limpar tudo</span>
              </button>
            </div>
            <div class="history-list" id="history-list"></div>
          </article>
        </section>

        <!-- DIREITA (DESKTOP) / BOTTOM SHEET (MOBILE): RESULTADO DO PROMPT + MINIATURAS -->
        <aside class="flow-output" id="flow-output" aria-label="Resultado do prompt e seleções">
          <div class="sheet-handle-bar" id="sheet-handle-bar">
            <div>
              <div class="sheet-handle-pill"></div>
              <span class="sheet-handle-title" id="sheet-handle-title">Prompt &amp; Seleções</span>
            </div>
            <div class="sheet-handle-actions">
              <button type="button" class="copy-btn" id="sheet-copy-btn" style="padding: 0.3rem 0.65rem; font-size: 0.72rem;">Copiar</button>
              <button type="button" class="sheet-toggle-btn" id="sheet-toggle-btn">Expandir ▲</button>
            </div>
          </div>

          <div class="selected-mini-strip" id="selected-mini-strip"></div>

          <div class="flow-output-body">
            <div class="panel-header" style="margin-bottom: 0;">
              <div>
                <span class="panel-kicker">Saída em Tempo Real</span>
                <h2 class="panel-title" id="preview-title">Prompt Gerado</h2>
              </div>
              <div class="preview-toolbar">
                <div class="lang-switch" role="group" aria-label="Idioma do prompt">
                  <button type="button" class="lang-btn" data-lang="pt">PT</button>
                  <button type="button" class="lang-btn" data-lang="en">EN</button>
                </div>
              </div>
            </div>

            <div class="combination-warnings" id="combination-warnings" hidden></div>

            <div
              id="prompt-preview"
              class="prompt-surface"
              role="region"
              aria-live="polite"
              aria-label="Preview do prompt gerado"
            ></div>

            <div class="prompt-stats">
              <span id="prompt-counts">0 palavras · 0 caracteres</span>
              <span id="prompt-refs-count">0 referências travadas</span>
            </div>

            <div class="action-bar">
              <button type="button" class="secondary-btn" id="reset-direction-btn" title="Resetar tudo">
                <span>Resetar</span>
              </button>
              <button type="button" class="secondary-btn" id="save-history-btn" title="Salvar no histórico">
                <span>Salvar</span>
              </button>
              <button type="button" class="copy-btn" id="copy-prompt-btn">
                <svg id="copy-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <span id="copy-btn-label">Copiar Prompt</span>
              </button>
            </div>
          </div>
        </aside>
      </main>

      <div class="modal-backdrop" id="history-modal" hidden role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-card">
          <div class="modal-header">
            <div>
              <span class="panel-kicker" id="modal-kicker">Histórico // Visualização Completa</span>
              <h3 class="modal-title" id="modal-title">Prompt Salvo</h3>
              <div class="modal-meta" id="modal-meta"></div>
            </div>
            <button type="button" class="modal-close-btn" id="modal-close-btn" aria-label="Fechar modal">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <div class="modal-summary" id="modal-summary"></div>
          <div class="modal-prompt-box" id="modal-prompt-content"></div>

          <div class="modal-footer">
            <span class="modal-stats" id="modal-stats"></span>
            <div class="modal-actions">
              <button type="button" class="secondary-btn modal-delete-btn" id="modal-delete-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
                <span>Remover</span>
              </button>
              <button type="button" class="secondary-btn" id="modal-load-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                <span>Reutilizar</span>
              </button>
              <button type="button" class="copy-btn modal-copy-btn" id="modal-copy-btn">
                <svg id="modal-copy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <span id="modal-copy-label">Copiar Prompt</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="modal-backdrop" id="preset-image-modal" hidden role="dialog" aria-modal="true" aria-labelledby="preset-modal-title">
        <div class="modal-card preset-modal-card">
          <div class="modal-header">
            <div>
              <span class="panel-kicker" id="preset-modal-spec">REFERÊNCIA VISUAL</span>
              <h3 class="modal-title" id="preset-modal-title">Preset</h3>
            </div>
            <button type="button" class="modal-close-btn" id="preset-modal-close-btn" aria-label="Fechar visualização">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <div class="preset-modal-image-wrap" data-zoom-surface="preset">
            <img id="preset-modal-img" class="preset-modal-img" src="" alt="" draggable="false" />
            <div class="zoom-controls" data-zoom-controls="preset" aria-label="Controle de zoom">
              <button type="button" class="zoom-btn" data-zoom-action="out" title="Diminuir zoom" aria-label="Diminuir zoom">−</button>
              <button type="button" class="zoom-btn zoom-level-btn" data-zoom-action="reset" title="Resetar zoom">100%</button>
              <button type="button" class="zoom-btn" data-zoom-action="in" title="Aumentar zoom" aria-label="Aumentar zoom">+</button>
            </div>
          </div>

          <div class="modal-footer">
            <span class="preset-modal-tagline" id="preset-modal-tagline"></span>
            <div class="modal-actions">
              <button type="button" class="copy-btn modal-copy-btn" id="preset-modal-apply-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Aplicar Direção</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="modal-backdrop" id="option-compare-modal" hidden role="dialog" aria-modal="true" aria-labelledby="option-modal-title">
        <div class="modal-card preset-modal-card">
          <div class="modal-header">
            <div>
              <span class="panel-kicker" id="option-modal-kicker">COMPARAÇÃO VISUAL</span>
              <h3 class="modal-title" id="option-modal-title">Opção</h3>
            </div>
            <button type="button" class="modal-close-btn" id="option-modal-close-btn" aria-label="Fechar comparação">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <div class="option-compare-grid" id="option-compare-grid">
            <figure class="option-compare-pane" id="option-base-pane">
              <div class="option-compare-img-wrap" data-zoom-surface="option">
                <img class="option-compare-img" src="./base.jpeg" alt="Imagem base de referência" draggable="false" />
              </div>
              <figcaption class="option-compare-caption">Base Original</figcaption>
            </figure>
            <figure class="option-compare-pane">
              <div class="option-compare-img-wrap" data-zoom-surface="option">
                <img id="option-modal-img" class="option-compare-img" src="" alt="" draggable="false" />
                <div class="zoom-controls" data-zoom-controls="option" aria-label="Controle de zoom">
                  <button type="button" class="zoom-btn" data-zoom-action="out" title="Diminuir zoom" aria-label="Diminuir zoom">−</button>
                  <button type="button" class="zoom-btn zoom-level-btn" data-zoom-action="reset" title="Resetar zoom">100%</button>
                  <button type="button" class="zoom-btn" data-zoom-action="in" title="Aumentar zoom" aria-label="Aumentar zoom">+</button>
                </div>
              </div>
              <figcaption class="option-compare-caption is-accent" id="option-modal-caption">Com este item</figcaption>
            </figure>
          </div>

          <div class="modal-footer">
            <span class="preset-modal-tagline" id="option-modal-desc"></span>
            <div class="modal-actions">
              <button type="button" class="copy-btn modal-copy-btn" id="option-modal-apply-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Selecionar Item</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private bindEvents(): void {
    const brandInput = this.root.querySelector<HTMLInputElement>('#brand-input');
    const descInput = this.root.querySelector<HTMLTextAreaElement>('#product-desc-input');
    const clearDescBtn = this.root.querySelector<HTMLButtonElement>('#clear-desc-btn');
    const antiAiCheckbox = this.root.querySelector<HTMLInputElement>('#anti-ai-checkbox');
    const randomizeBtn = this.root.querySelector<HTMLButtonElement>('#randomize-btn');
    const randomizeModelBtn = this.root.querySelector<HTMLButtonElement>('#randomize-model-btn');
    const copyBtn = this.root.querySelector<HTMLButtonElement>('#copy-prompt-btn');
    const saveHistoryBtn = this.root.querySelector<HTMLButtonElement>('#save-history-btn');
    const resetBtn = this.root.querySelector<HTMLButtonElement>('#reset-direction-btn');
    const clearHistoryBtn = this.root.querySelector<HTMLButtonElement>('#clear-history-btn');
    const historyList = this.root.querySelector<HTMLElement>('#history-list');

    brandInput?.addEventListener('input', () => {
      this.state.brandName = brandInput.value;
      this.persistAndSync(false);
    });

    descInput?.addEventListener('input', () => {
      this.state.productDescription = descInput.value;
      this.persistAndSync(false);
    });

    clearDescBtn?.addEventListener('click', () => {
      this.state.productDescription = '';
      if (descInput) {
        descInput.value = '';
        descInput.focus();
      }
      this.persistAndSync(false);
    });

    antiAiCheckbox?.addEventListener('change', () => {
      this.state.antiAiLock = antiAiCheckbox.checked;
      this.persistAndSync(false);
    });

    this.root.querySelectorAll<HTMLInputElement>('input[data-ref]').forEach((checkbox) => {
      checkbox.addEventListener('change', () => {
        const refId = checkbox.dataset.ref as ReferenceTypeId;
        if (checkbox.checked) {
          if (!this.state.references.includes(refId)) {
            this.state.references = [...this.state.references, refId];
          }
        } else {
          this.state.references = this.state.references.filter((id) => id !== refId);
        }
        this.persistAndSync(false);
      });
    });

    this.root.querySelectorAll<HTMLElement>('.preset-card[data-preset]').forEach((card) => {
      const presetId = card.dataset.preset as PresetId;

      card.addEventListener('click', (event) => {
        const target = event.target as HTMLElement | null;
        if (target?.closest('.preset-thumb-wrap')) {
          event.stopPropagation();
          this.openPresetImageModal(presetId);
          return;
        }
        this.applyPreset(presetId);
      });

      card.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const target = event.target as HTMLElement | null;
        if (target?.closest('.preset-zoom-btn')) return;
        event.preventDefault();
        this.applyPreset(presetId);
      });
    });

    const presetModal = this.root.querySelector<HTMLElement>('#preset-image-modal');
    const presetModalCloseBtn = this.root.querySelector<HTMLButtonElement>('#preset-modal-close-btn');
    const presetModalApplyBtn = this.root.querySelector<HTMLButtonElement>('#preset-modal-apply-btn');

    presetModalCloseBtn?.addEventListener('click', () => this.closePresetImageModal());
    presetModal?.addEventListener('click', (event) => {
      if (event.target === presetModal) {
        this.closePresetImageModal();
      }
    });
    presetModalApplyBtn?.addEventListener('click', () => {
      if (!this.activePresetModalId) return;
      const presetId = this.activePresetModalId;
      this.closePresetImageModal();
      this.applyPreset(presetId);
    });

    this.resetPresetZoom = this.setupZoomModal('preset', '#preset-modal-img');
    this.resetOptionZoom = this.setupZoomModal('option', '.option-compare-img');

    const mobileMenuBtn = this.root.querySelector<HTMLButtonElement>('#mobile-menu-btn');
    const mobileBackdrop = this.root.querySelector<HTMLElement>('#mobile-drawer-backdrop');
    const sidebarNav = this.root.querySelector<HTMLElement>('#flow-sidebar-nav');
    const centerOptionsGrid = this.root.querySelector<HTMLElement>('#center-options-grid');
    const centerClearBtn = this.root.querySelector<HTMLButtonElement>('#center-clear-field-btn');
    const centerCustomInput = this.root.querySelector<HTMLInputElement>('#center-custom-input');
    const miniStrip = this.root.querySelector<HTMLElement>('#selected-mini-strip');
    const sheetHandleBar = this.root.querySelector<HTMLElement>('#sheet-handle-bar');
    const sheetCopyBtn = this.root.querySelector<HTMLButtonElement>('#sheet-copy-btn');

    mobileMenuBtn?.addEventListener('click', () => {
      this.mobileMenuOpen = !this.mobileMenuOpen;
      this.syncMobileDrawer();
    });

    mobileBackdrop?.addEventListener('click', () => {
      this.mobileMenuOpen = false;
      this.syncMobileDrawer();
    });

    sidebarNav?.addEventListener('click', (event) => {
      const btn = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-nav-id]');
      if (!btn) return;
      this.activeNav = btn.dataset.navId as NavSectionId;
      this.mobileMenuOpen = false;
      this.syncMobileDrawer();
      this.renderSidebarNav();
      this.renderCenterPanel();
    });

    centerOptionsGrid?.addEventListener('click', (event) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const zoomBtn = target.closest<HTMLElement>('[data-option-preview]');
      if (zoomBtn) {
        event.stopPropagation();
        const [group, value] = (zoomBtn.dataset.optionPreview ?? '').split(':');
        if (group && value) {
          this.openOptionCompareModal(group, value);
        }
        return;
      }

      const card = target.closest<HTMLElement>('[data-group][data-value]');
      if (!card) return;
      const group = card.dataset.group as CustomFieldKey;
      const value = card.dataset.value ?? '';
      this.selectCenterOption(group, value);
    });

    centerClearBtn?.addEventListener('click', () => {
      if (this.activeNav === 'produto' || this.activeNav === 'presets' || this.activeNav === 'historico') {
        return;
      }
      this.clearSingleParam(this.activeNav);
    });

    centerCustomInput?.addEventListener('input', () => {
      if (this.activeNav === 'produto' || this.activeNav === 'presets' || this.activeNav === 'historico') {
        return;
      }
      const key = this.activeNav;
      const nextCustom = { ...this.state.customValues, [key]: centerCustomInput.value };
      this.state.customValues = nextCustom;
      if (centerCustomInput.value.trim()) {
        this.state.explicitOutros = this.state.explicitOutros.filter((k) => k !== key);
      } else if (!this.state.explicitOutros.includes(key)) {
        this.state.explicitOutros = [...this.state.explicitOutros, key];
      }
      this.persistAndSync(false);
    });

    miniStrip?.addEventListener('click', (event) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const removeBtn = target.closest<HTMLElement>('[data-remove-param]');
      if (removeBtn) {
        event.stopPropagation();
        this.clearSingleParam(removeBtn.dataset.removeParam as CustomFieldKey);
        return;
      }
      const chip = target.closest<HTMLElement>('[data-jump-param]');
      if (chip) {
        this.activeNav = chip.dataset.jumpParam as NavSectionId;
        this.renderSidebarNav();
        this.renderCenterPanel();
      }
    });

    sheetHandleBar?.addEventListener('click', (event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('#sheet-copy-btn')) return;
      this.mobileSheetExpanded = !this.mobileSheetExpanded;
      this.syncMobileSheet();
    });

    sheetCopyBtn?.addEventListener('click', async (event) => {
      event.stopPropagation();
      const prompt = buildPrompt(this.state);
      const copied = await copyTextToClipboard(prompt);
      this.history = recordPromptInHistory(this.state, this.history);
      this.renderHistory();
      if (copied) {
        sheetCopyBtn.textContent = 'Copiado!';
        window.setTimeout(() => {
          sheetCopyBtn.textContent = 'Copiar';
        }, 1600);
      }
    });

    const clearParamsBtn = this.root.querySelector<HTMLButtonElement>('#clear-params-btn');
    clearParamsBtn?.addEventListener('click', () => {
      this.state = {
        ...this.state,
        activePreset: null,
        format: 'outro',
        mode: 'outro',
        scenario: 'outro',
        lighting: 'outro',
        lens: 'outro',
        cameraEffect: 'outro',
        angleVertical: 'outro',
        angleHorizontal: 'outro',
        angleRoll: 'outro',
        framing: 'outro',
        film: 'outro',
        attitude: 'outro',
        modelSex: 'outro',
        modelEthnicity: 'outro',
        modelHairColor: 'outro',
        modelHairCut: 'outro',
        modelHairLength: 'outro',
        modelOutfitStyle: 'outro',
        modelPose: 'outro',
        customValues: {},
        explicitOutros: [],
      };
      this.persistAndSync(true);
    });

    const togglePresetsBtn = this.root.querySelector<HTMLButtonElement>('#toggle-presets-btn');
    togglePresetsBtn?.addEventListener('click', () => {
      this.presetsExpanded = !this.presetsExpanded;
      this.syncPresetsExpanded();
    });

    this.root.querySelectorAll<HTMLButtonElement>('button[data-group]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.group;
        const value = btn.dataset.value;
        if (!group || !value) return;
        this.applyChipSelection(group, value);
      });
    });

    this.root.querySelectorAll<HTMLElement>('.option-card[data-group]').forEach((card) => {
      const group = card.dataset.group ?? '';
      const value = card.dataset.value ?? '';
      if (!group || !value) return;

      card.addEventListener('click', (event) => {
        const target = event.target as HTMLElement | null;
        if (target?.closest('.option-thumb-wrap')) {
          event.stopPropagation();
          this.openOptionCompareModal(group, value);
          return;
        }
        this.applyChipSelection(group, value);
      });

      card.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const target = event.target as HTMLElement | null;
        if (target?.closest('.option-zoom-btn')) return;
        event.preventDefault();
        this.applyChipSelection(group, value);
      });
    });

    const optionModal = this.root.querySelector<HTMLElement>('#option-compare-modal');
    const optionModalCloseBtn = this.root.querySelector<HTMLButtonElement>('#option-modal-close-btn');
    const optionModalApplyBtn = this.root.querySelector<HTMLButtonElement>('#option-modal-apply-btn');

    optionModalCloseBtn?.addEventListener('click', () => this.closeOptionCompareModal());
    optionModal?.addEventListener('click', (event) => {
      if (event.target === optionModal) {
        this.closeOptionCompareModal();
      }
    });
    optionModalApplyBtn?.addEventListener('click', () => {
      if (!this.activeOptionModal) return;
      const { group, value } = this.activeOptionModal;
      this.closeOptionCompareModal();
      this.applyChipSelection(group, value);
    });

    this.root.querySelectorAll<HTMLInputElement>('[data-custom-input]').forEach((input) => {
      const key = input.dataset.customInput as CustomFieldKey;
      input.addEventListener('input', () => {
        this.state.customValues = {
          ...this.state.customValues,
          [key]: input.value,
        };
        this.persistAndSync(false);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('button[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang as PromptLanguage;
        if (lang !== 'pt' && lang !== 'en') return;
        this.state.language = lang;
        this.persistAndSync(false);
      });
    });

    randomizeBtn?.addEventListener('click', () => {
      this.state = randomizeBoldDirection(this.state);
      this.persistAndSync(true);
    });

    randomizeModelBtn?.addEventListener('click', () => {
      if (this.isStep4Disabled()) return;
      this.state = randomizeModelAppearance(this.state);
      this.persistAndSync(true);
    });

    copyBtn?.addEventListener('click', async () => {
      const prompt = buildPrompt(this.state);
      const copied = await copyTextToClipboard(prompt);
      this.history = recordPromptInHistory(this.state, this.history);
      this.renderHistory();

      if (copied) {
        this.showCopyFeedback();
      }
    });

    saveHistoryBtn?.addEventListener('click', () => {
      this.history = recordPromptInHistory(this.state, this.history);
      this.renderHistory();
      this.flashPreview();
    });

    resetBtn?.addEventListener('click', () => {
      this.state = {
        ...DEFAULT_STATE,
        brandName: this.state.brandName,
        category: this.state.category,
        productDescription: this.state.productDescription,
        references: [...this.state.references],
        language: this.state.language,
        targetModel: this.state.targetModel,
      };
      this.persistAndSync(true);
    });

    clearHistoryBtn?.addEventListener('click', () => {
      this.history = clearHistory();
      this.renderHistory();
    });

    historyList?.addEventListener('click', async (event) => {
      const targetBtn = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>(
        'button[data-history-action]'
      );

      if (targetBtn) {
        const action = targetBtn.dataset.historyAction;
        const entryId = targetBtn.dataset.historyId;
        if (!action || !entryId) return;

        const entry = this.history.find((item) => item.id === entryId);
        if (!entry) return;

        if (action === 'load') {
          this.loadHistoryEntry(entry);
        } else if (action === 'copy') {
          const ok = await copyTextToClipboard(entry.prompt);
          if (ok) {
            this.copiedHistoryId = entry.id;
            this.renderHistory();
            if (this.historyCopyTimer !== null) {
              window.clearTimeout(this.historyCopyTimer);
            }
            this.historyCopyTimer = window.setTimeout(() => {
              this.copiedHistoryId = null;
              this.renderHistory();
            }, 1600);
          }
        } else if (action === 'delete') {
          this.history = deleteHistoryEntry(entry.id, this.history);
          if (this.activeModalEntryId === entry.id) {
            this.closeHistoryModal();
          }
          this.renderHistory();
        }
        return;
      }

      const itemCard = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        '.history-item[data-entry-id]'
      );
      if (!itemCard) return;
      const entryId = itemCard.dataset.entryId;
      if (!entryId) return;
      const entry = this.history.find((item) => item.id === entryId);
      if (entry) {
        this.openHistoryModal(entry);
      }
    });

    historyList?.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const target = event.target as HTMLElement | null;
      if (!target || !target.classList.contains('history-item')) return;
      event.preventDefault();
      const entryId = target.dataset.entryId;
      const entry = this.history.find((item) => item.id === entryId);
      if (entry) {
        this.openHistoryModal(entry);
      }
    });

    const modalBackdrop = this.root.querySelector<HTMLElement>('#history-modal');
    const modalCloseBtn = this.root.querySelector<HTMLButtonElement>('#modal-close-btn');
    const modalCopyBtn = this.root.querySelector<HTMLButtonElement>('#modal-copy-btn');
    const modalLoadBtn = this.root.querySelector<HTMLButtonElement>('#modal-load-btn');
    const modalDeleteBtn = this.root.querySelector<HTMLButtonElement>('#modal-delete-btn');

    modalCloseBtn?.addEventListener('click', () => this.closeHistoryModal());

    modalBackdrop?.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) {
        this.closeHistoryModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (this.mobileMenuOpen) {
        this.mobileMenuOpen = false;
        this.syncMobileDrawer();
      } else if (this.activeOptionModal !== null) {
        this.closeOptionCompareModal();
      } else if (this.activePresetModalId !== null) {
        this.closePresetImageModal();
      } else if (this.activeModalEntryId !== null) {
        this.closeHistoryModal();
      }
    });

    modalCopyBtn?.addEventListener('click', async () => {
      const entry = this.history.find((item) => item.id === this.activeModalEntryId);
      if (!entry) return;
      const ok = await copyTextToClipboard(entry.prompt);
      if (ok) {
        this.showModalCopyFeedback();
      }
    });

    modalLoadBtn?.addEventListener('click', () => {
      const entry = this.history.find((item) => item.id === this.activeModalEntryId);
      if (!entry) return;
      this.closeHistoryModal();
      this.loadHistoryEntry(entry);
    });

    modalDeleteBtn?.addEventListener('click', () => {
      if (!this.activeModalEntryId) return;
      this.history = deleteHistoryEntry(this.activeModalEntryId, this.history);
      this.closeHistoryModal();
      this.renderHistory();
    });
  }

  private applyPreset(presetId: PresetId): void {
    const preset = findPreset(presetId);
    if (!preset) return;
    this.state = {
      ...this.state,
      activePreset: preset.id,
      format: preset.values.format,
      mode: preset.values.mode,
      scenario: preset.values.scenario,
      lighting: preset.values.lighting,
      lens: preset.values.lens,
      cameraEffect: preset.values.cameraEffect,
      angleVertical: preset.values.angleVertical,
      angleHorizontal: preset.values.angleHorizontal,
      angleRoll: preset.values.angleRoll,
      framing: preset.values.framing,
      film: preset.values.film,
      attitude: preset.values.attitude,
    };
    this.persistAndSync(true);
  }

  private syncPresetsExpanded(): void {
    const grid = this.root.querySelector<HTMLElement>('#presets-grid');
    const btn = this.root.querySelector<HTMLButtonElement>('#toggle-presets-btn');
    const label = this.root.querySelector<HTMLElement>('#toggle-presets-label');
    const hiddenCount = Math.max(0, DIRECTION_PRESETS.length - 3);

    grid?.classList.toggle('is-expanded', this.presetsExpanded);
    if (btn) {
      btn.classList.toggle('is-expanded', this.presetsExpanded);
      btn.setAttribute('aria-expanded', String(this.presetsExpanded));
    }
    if (label) {
      label.textContent = this.presetsExpanded
        ? 'Mostrar menos presets'
        : `Ver mais ${hiddenCount} presets`;
    }
  }

  private isStep4Disabled(): boolean {
    return this.state.mode === 'still' || this.state.references.includes('modelo-cenario');
  }

  private setupZoomModal(key: 'preset' | 'option' | 'picker', imgSelector: string): () => void {
    const controls = this.root.querySelector<HTMLElement>(`[data-zoom-controls="${key}"]`);
    const surfaces = Array.from(
      this.root.querySelectorAll<HTMLElement>(`[data-zoom-surface="${key}"]`)
    );
    const outBtn = controls?.querySelector<HTMLButtonElement>('[data-zoom-action="out"]');
    const resetBtn = controls?.querySelector<HTMLButtonElement>('[data-zoom-action="reset"]');
    const inBtn = controls?.querySelector<HTMLButtonElement>('[data-zoom-action="in"]');

    let scale = 1;
    let panX = 0;
    let panY = 0;
    let isDragging = false;
    let movedDuringDrag = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let panStartX = 0;
    let panStartY = 0;

    const MIN_SCALE = 1;
    const MAX_SCALE = 4;
    const STEP = 0.25;

    const clampPan = (surface: HTMLElement): void => {
      if (scale <= 1) {
        panX = 0;
        panY = 0;
        return;
      }
      const rect = surface.getBoundingClientRect();
      const maxX = Math.max(0, ((scale - 1) * rect.width) / 2);
      const maxY = Math.max(0, ((scale - 1) * rect.height) / 2);
      panX = Math.min(maxX, Math.max(-maxX, panX));
      panY = Math.min(maxY, Math.max(-maxY, panY));
    };

    const applyTransform = (): void => {
      const transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
      for (const surface of surfaces) {
        surface.classList.toggle('is-zoomed', scale > 1);
        surface.classList.toggle('is-dragging', isDragging);
        const img = surface.querySelector<HTMLElement>(imgSelector);
        if (img) {
          img.style.transform = transform;
        }
      }
      if (resetBtn) {
        resetBtn.textContent = `${Math.round(scale * 100)}%`;
      }
      if (outBtn) {
        outBtn.disabled = scale <= MIN_SCALE;
      }
      if (inBtn) {
        inBtn.disabled = scale >= MAX_SCALE;
      }
    };

    const setScale = (next: number, surface?: HTMLElement): void => {
      scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Math.round(next * 100) / 100));
      if (surface) {
        clampPan(surface);
      } else if (surfaces[0]) {
        clampPan(surfaces[0]);
      }
      applyTransform();
    };

    const reset = (): void => {
      scale = 1;
      panX = 0;
      panY = 0;
      isDragging = false;
      applyTransform();
    };

    controls?.addEventListener('click', (event) => event.stopPropagation());
    controls?.addEventListener('pointerdown', (event) => event.stopPropagation());
    outBtn?.addEventListener('click', () => setScale(scale - STEP));
    inBtn?.addEventListener('click', () => setScale(scale + STEP));
    resetBtn?.addEventListener('click', reset);

    for (const surface of surfaces) {
      surface.addEventListener(
        'wheel',
        (event) => {
          event.preventDefault();
          const delta = event.deltaY < 0 ? STEP : -STEP;
          setScale(scale + delta, surface);
        },
        { passive: false }
      );

      surface.addEventListener('pointerdown', (event) => {
        if (event.button !== 0 || scale <= 1) return;
        isDragging = true;
        movedDuringDrag = false;
        dragStartX = event.clientX;
        dragStartY = event.clientY;
        panStartX = panX;
        panStartY = panY;
        surface.setPointerCapture(event.pointerId);
        applyTransform();
      });

      surface.addEventListener('pointermove', (event) => {
        if (!isDragging) return;
        const dx = event.clientX - dragStartX;
        const dy = event.clientY - dragStartY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
          movedDuringDrag = true;
        }
        panX = panStartX + dx;
        panY = panStartY + dy;
        clampPan(surface);
        applyTransform();
      });

      const stopDrag = (): void => {
        if (!isDragging) return;
        isDragging = false;
        applyTransform();
      };
      surface.addEventListener('pointerup', stopDrag);
      surface.addEventListener('pointercancel', stopDrag);

      surface.addEventListener('click', () => {
        if (movedDuringDrag) {
          movedDuringDrag = false;
          return;
        }
        setScale(scale > 1 ? 1 : 2, surface);
      });
    }

    reset();
    return reset;
  }

  private openPresetImageModal(presetId: PresetId): void {
    const preset = findPreset(presetId);
    const modal = this.root.querySelector<HTMLElement>('#preset-image-modal');
    const imgEl = this.root.querySelector<HTMLImageElement>('#preset-modal-img');
    const titleEl = this.root.querySelector<HTMLElement>('#preset-modal-title');
    const specEl = this.root.querySelector<HTMLElement>('#preset-modal-spec');
    const taglineEl = this.root.querySelector<HTMLElement>('#preset-modal-tagline');
    if (!preset || !modal) return;

    this.activePresetModalId = preset.id;
    if (imgEl) {
      imgEl.src = preset.imageUrl;
      imgEl.alt = `Referência visual: ${preset.label}`;
    }
    if (titleEl) {
      titleEl.textContent = preset.label;
    }
    if (specEl) {
      specEl.textContent = preset.specBadge;
    }
    if (taglineEl) {
      taglineEl.textContent = preset.tagline;
    }

    this.resetPresetZoom?.();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  private closePresetImageModal(): void {
    const modal = this.root.querySelector<HTMLElement>('#preset-image-modal');
    if (modal) {
      modal.hidden = true;
    }
    this.resetPresetZoom?.();
    this.activePresetModalId = null;
    if (this.activeModalEntryId === null && this.activeOptionModal === null) {
      document.body.style.overflow = '';
    }
  }

  private findOptionMetadata(
    group: string,
    value: string
  ): { groupLabel: string; option: CatalogOption<string> } | null {
    const map: Record<string, { label: string; list: readonly CatalogOption<string>[] }> = {
      format: { label: 'Formato', list: FORMAT_OPTIONS },
      mode: { label: 'Modo', list: MODE_OPTIONS },
      scenario: { label: 'Cenário', list: SCENARIO_OPTIONS },
      lighting: { label: 'Iluminação', list: LIGHTING_OPTIONS },
      lens: { label: 'Lente / Óptica', list: LENS_OPTIONS },
      cameraEffect: { label: 'Efeitos de Câmera & Profundidade', list: CAMERA_EFFECT_OPTIONS },
      angleVertical: { label: 'Ângulo — Eixo Vertical', list: ANGLE_VERTICAL_OPTIONS },
      angleHorizontal: { label: 'Ângulo — Posição / Perspectiva', list: ANGLE_HORIZONTAL_OPTIONS },
      angleRoll: { label: 'Ângulo — Rotação do Horizonte', list: ANGLE_ROLL_OPTIONS },
      framing: { label: 'Plano & Composição', list: FRAMING_OPTIONS },
      film: { label: 'Película / Acabamento', list: FILM_OPTIONS },
      attitude: { label: 'Atitude / Ação', list: ATTITUDE_OPTIONS },
      modelSex: { label: 'Modelo — Sexo', list: MODEL_SEX_OPTIONS },
      modelEthnicity: { label: 'Modelo — Etnia', list: MODEL_ETHNICITY_OPTIONS },
      modelHairColor: { label: 'Cabelo — Cor', list: MODEL_HAIR_COLOR_OPTIONS },
      modelHairCut: { label: 'Cabelo — Corte', list: MODEL_HAIR_CUT_OPTIONS },
      modelHairLength: { label: 'Cabelo — Comprimento', list: MODEL_HAIR_LENGTH_OPTIONS },
      modelOutfitStyle: { label: 'Estilo da Roupa', list: MODEL_OUTFIT_STYLE_OPTIONS },
      modelPose: { label: 'Pose', list: MODEL_POSE_OPTIONS },
    };
    const entry = map[group];
    if (!entry) return null;
    const option = entry.list.find((item) => item.id === value);
    if (!option) return null;
    return { groupLabel: entry.label, option };
  }

  private openOptionCompareModal(group: string, value: string): void {
    const meta = this.findOptionMetadata(group, value);
    const modal = this.root.querySelector<HTMLElement>('#option-compare-modal');
    const compareGrid = this.root.querySelector<HTMLElement>('#option-compare-grid');
    const basePane = this.root.querySelector<HTMLElement>('#option-base-pane');
    const kickerEl = this.root.querySelector<HTMLElement>('#option-modal-kicker');
    const titleEl = this.root.querySelector<HTMLElement>('#option-modal-title');
    const imgEl = this.root.querySelector<HTMLImageElement>('#option-modal-img');
    const captionEl = this.root.querySelector<HTMLElement>('#option-modal-caption');
    const descEl = this.root.querySelector<HTMLElement>('#option-modal-desc');
    if (!meta || !modal) return;

    const isModelGroup = group.startsWith('model');
    const isSinglePreview = group === 'scenario' || isModelGroup;
    this.activeOptionModal = { group, value };
    compareGrid?.classList.toggle('is-single', isSinglePreview);
    if (basePane) {
      basePane.hidden = isSinglePreview;
    }
    if (kickerEl) {
      kickerEl.textContent =
        group === 'scenario'
          ? `${meta.groupLabel} // Referência de Ambiente`
          : isModelGroup
            ? `${meta.groupLabel} // Referência Visual`
            : `${meta.groupLabel} // Comparação Visual`;
    }
    if (titleEl) {
      titleEl.textContent = meta.option.label;
    }
    if (imgEl) {
      imgEl.onerror = () => {
        imgEl.onerror = null;
        imgEl.src = OPTION_PLACEHOLDER_IMAGE;
      };
      imgEl.src = meta.option.imageUrl ?? OPTION_PLACEHOLDER_IMAGE;
      imgEl.alt = `Pré-visualização: ${meta.option.label}`;
    }
    if (captionEl) {
      captionEl.textContent = meta.option.label;
    }
    if (descEl) {
      const isEn = this.state.language === 'en';
      if (value === 'outro') {
        descEl.textContent =
          'Opção personalizada: digite seu valor no campo abaixo do seletor ou deixe vazio para a IA propor alternativas fora do padrão.';
      } else if (group === 'format') {
        descEl.textContent = resolveFormatPrompt(value as FormatId, this.state.mode, isEn);
      } else if (group === 'angleVertical') {
        descEl.textContent = resolveAnglePrompt(
          value as AngleVerticalId,
          this.state.angleHorizontal,
          this.state.angleRoll,
          this.state.mode,
          isEn
        );
      } else if (group === 'angleHorizontal') {
        descEl.textContent = resolveAnglePrompt(
          this.state.angleVertical,
          value as AngleHorizontalId,
          this.state.angleRoll,
          this.state.mode,
          isEn
        );
      } else if (group === 'angleRoll') {
        descEl.textContent = resolveAnglePrompt(
          this.state.angleVertical,
          this.state.angleHorizontal,
          value as AngleRollId,
          this.state.mode,
          isEn
        );
      } else if (group === 'framing') {
        descEl.textContent = resolveFramingPrompt(value as FramingCompositionId, this.state.mode, isEn);
      } else if (group === 'cameraEffect') {
        descEl.textContent = resolveCameraEffectPrompt(
          value as CameraEffectId,
          this.state.mode,
          isEn,
          this.state.scenario,
          this.state.lighting
        );
      } else {
        descEl.textContent = isEn ? meta.option.promptEn : meta.option.promptPt;
      }
    }

    this.resetOptionZoom?.();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  private closeOptionCompareModal(): void {
    const modal = this.root.querySelector<HTMLElement>('#option-compare-modal');
    if (modal) {
      modal.hidden = true;
    }
    this.resetOptionZoom?.();
    this.activeOptionModal = null;
    if (this.activeModalEntryId === null && this.activePresetModalId === null) {
      document.body.style.overflow = '';
    }
  }

  private loadHistoryEntry(entry: HistoryEntry): void {
    this.state = {
      ...entry.state,
      references: [...entry.state.references],
    };
    const presetIdx = this.state.activePreset
      ? DIRECTION_PRESETS.findIndex((p) => p.id === this.state.activePreset)
      : -1;
    if (presetIdx >= 3) {
      this.presetsExpanded = true;
    }
    this.persistAndSync(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private openHistoryModal(entry: HistoryEntry): void {
    const modal = this.root.querySelector<HTMLElement>('#history-modal');
    const titleEl = this.root.querySelector<HTMLElement>('#modal-title');
    const metaEl = this.root.querySelector<HTMLElement>('#modal-meta');
    const summaryEl = this.root.querySelector<HTMLElement>('#modal-summary');
    const contentEl = this.root.querySelector<HTMLElement>('#modal-prompt-content');
    const statsEl = this.root.querySelector<HTMLElement>('#modal-stats');
    const copyBtn = this.root.querySelector<HTMLButtonElement>('#modal-copy-btn');
    const copyLabel = this.root.querySelector<HTMLElement>('#modal-copy-label');
    const copyIcon = this.root.querySelector<SVGSVGElement>('#modal-copy-icon');

    if (!modal) return;
    this.activeModalEntryId = entry.id;

    if (titleEl) {
      titleEl.textContent = entry.brandLabel;
    }
    if (metaEl) {
      metaEl.innerHTML = `
        <span class="history-cat">${escapeHtml(entry.categoryLabel)}</span>
        <span class="history-time">${escapeHtml(formatTimestamp(entry.createdAt))}</span>
      `;
    }
    if (summaryEl) {
      summaryEl.textContent = entry.summary;
    }
    if (contentEl) {
      contentEl.innerHTML = formatPromptWithHighlight(entry.prompt);
      contentEl.scrollTop = 0;
    }
    if (statsEl) {
      const words = entry.prompt.trim().split(/\s+/).filter(Boolean).length;
      statsEl.textContent = `${words} palavras · ${entry.prompt.length} caracteres`;
    }
    if (copyBtn && copyLabel && copyIcon) {
      copyBtn.classList.remove('is-copied');
      copyLabel.textContent = 'Copiar Prompt';
      copyIcon.innerHTML =
        '<rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />';
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  private closeHistoryModal(): void {
    const modal = this.root.querySelector<HTMLElement>('#history-modal');
    if (modal) {
      modal.hidden = true;
    }
    this.activeModalEntryId = null;
    document.body.style.overflow = '';
  }

  private showModalCopyFeedback(): void {
    const copyBtn = this.root.querySelector<HTMLButtonElement>('#modal-copy-btn');
    const copyLabel = this.root.querySelector<HTMLElement>('#modal-copy-label');
    const copyIcon = this.root.querySelector<SVGSVGElement>('#modal-copy-icon');
    if (!copyBtn || !copyLabel) return;

    copyBtn.classList.add('is-copied');
    copyLabel.textContent = 'Copiado!';
    if (copyIcon) {
      copyIcon.innerHTML = '<polyline points="20 6 9 17 4 12" />';
    }

    if (this.modalCopyTimer !== null) {
      window.clearTimeout(this.modalCopyTimer);
    }
    this.modalCopyTimer = window.setTimeout(() => {
      copyBtn.classList.remove('is-copied');
      copyLabel.textContent = 'Copiar Prompt';
      if (copyIcon) {
        copyIcon.innerHTML =
          '<rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />';
      }
    }, 1800);
  }

  private applyChipSelection(group: string, value: string): void {
    switch (group) {
      case 'category':
        this.state.category = value as ProductCategoryId;
        break;
      case 'format':
        this.state.format = value as FormatId;
        break;
      case 'mode':
        this.state.mode = value as ShootingModeId;
        break;
      case 'scenario':
        this.state.scenario = value as ScenarioId;
        break;
      case 'lighting':
        this.state.lighting = value as LightingId;
        break;
      case 'lens':
        this.state.lens = value as LensId;
        break;
      case 'cameraEffect':
        this.state.cameraEffect = value as CameraEffectId;
        break;
      case 'angleVertical':
        this.state.angleVertical = value as AngleVerticalId;
        break;
      case 'angleHorizontal':
        if (this.state.angleVertical === 'vista-topo') return;
        this.state.angleHorizontal = value as AngleHorizontalId;
        break;
      case 'angleRoll':
        if (this.state.angleVertical === 'vista-topo') return;
        this.state.angleRoll = value as AngleRollId;
        break;
      case 'framing':
        this.state.framing = value as FramingCompositionId;
        break;
      case 'film':
        this.state.film = value as FilmStockId;
        break;
      case 'attitude':
        this.state.attitude = value as AttitudeId;
        break;
      case 'modelSex':
        if (this.isStep4Disabled()) return;
        this.state.modelSex =
          this.state.modelSex === value ? 'livre' : (value as ModelSexId);
        break;
      case 'modelEthnicity':
        if (this.isStep4Disabled()) return;
        this.state.modelEthnicity =
          this.state.modelEthnicity === value ? 'livre' : (value as ModelEthnicityId);
        break;
      case 'modelHairColor':
        if (this.isStep4Disabled()) return;
        this.state.modelHairColor =
          this.state.modelHairColor === value ? 'livre' : (value as ModelHairColorId);
        break;
      case 'modelHairCut':
        if (this.isStep4Disabled()) return;
        this.state.modelHairCut =
          this.state.modelHairCut === value ? 'livre' : (value as ModelHairCutId);
        break;
      case 'modelHairLength':
        if (this.isStep4Disabled()) return;
        this.state.modelHairLength =
          this.state.modelHairLength === value ? 'livre' : (value as ModelHairLengthId);
        break;
      case 'modelOutfitStyle':
        if (this.isStep4Disabled()) return;
        this.state.modelOutfitStyle =
          this.state.modelOutfitStyle === value ? 'livre' : (value as ModelOutfitStyleId);
        break;
      case 'modelPose':
        if (this.isStep4Disabled()) return;
        this.state.modelPose =
          this.state.modelPose === value ? 'livre' : (value as ModelPoseId);
        break;
      default:
        return;
    }

    if (group !== 'category' && !group.startsWith('model')) {
      this.state.activePreset = detectMatchingPreset(this.state);
    }

    this.persistAndSync(false);

    if (value === 'outro') {
      const customInput = this.root.querySelector<HTMLInputElement>(`[data-custom-input="${group}"]`);
      customInput?.focus();
    }
  }

  private isFieldSelected(key: CustomFieldKey): boolean {
    if (this.state.mode === 'still' && (key === 'attitude' || key.startsWith('model'))) {
      return false;
    }
    if (this.state.references.includes('modelo-cenario') && key.startsWith('model')) {
      return false;
    }
    if (
      this.state.angleVertical === 'vista-topo' &&
      (key === 'angleHorizontal' || key === 'angleRoll')
    ) {
      return false;
    }
    const val = this.state[key] as string;
    if (val !== 'outro' && val !== 'livre') return true;
    if (val === 'outro') {
      const custom = (this.state.customValues[key] ?? '').trim();
      return custom.length > 0 || this.state.explicitOutros.includes(key);
    }
    return false;
  }

  private isPickerFieldDisabled(key: CustomFieldKey): boolean {
    if (this.state.mode === 'still' && (key === 'attitude' || key.startsWith('model'))) {
      return true;
    }
    if (this.state.references.includes('modelo-cenario') && key.startsWith('model')) {
      return true;
    }
    if (
      this.state.angleVertical === 'vista-topo' &&
      (key === 'angleHorizontal' || key === 'angleRoll')
    ) {
      return true;
    }
    return false;
  }

  private clearSingleParam(key: CustomFieldKey): void {
    (this.state as unknown as Record<string, unknown>)[key] = 'outro';
    const nextCustom = { ...this.state.customValues };
    delete nextCustom[key];
    this.state.customValues = nextCustom;
    this.state.explicitOutros = this.state.explicitOutros.filter((k) => k !== key);
    if (!key.startsWith('model')) {
      this.state.activePreset = detectMatchingPreset(this.state);
    }
    this.persistAndSync(false);
  }

  private selectCenterOption(key: CustomFieldKey, value: string): void {
    const current = this.state[key] as string;
    const isSelected = this.isFieldSelected(key);

    if (value !== 'outro' && current === value && isSelected) {
      this.clearSingleParam(key);
      return;
    }

    (this.state as unknown as Record<string, unknown>)[key] = value;

    const nextCustom = { ...this.state.customValues };
    let nextExplicit = this.state.explicitOutros.filter((k) => k !== key);

    if (value === 'outro') {
      const trimmed = (nextCustom[key] ?? '').trim();
      if (!trimmed) {
        nextExplicit = [...nextExplicit, key];
      }
    } else {
      delete nextCustom[key];
    }

    this.state.customValues = nextCustom;
    this.state.explicitOutros = nextExplicit;

    if (!key.startsWith('model')) {
      this.state.activePreset = detectMatchingPreset(this.state);
    }

    this.persistAndSync(false);

    if (value === 'outro') {
      const input = this.root.querySelector<HTMLInputElement>('#center-custom-input');
      input?.focus();
    }
  }

  private syncMobileDrawer(): void {
    const sidebar = this.root.querySelector<HTMLElement>('#flow-sidebar');
    const backdrop = this.root.querySelector<HTMLElement>('#mobile-drawer-backdrop');
    const btn = this.root.querySelector<HTMLButtonElement>('#mobile-menu-btn');
    sidebar?.classList.toggle('is-open', this.mobileMenuOpen);
    backdrop?.classList.toggle('is-open', this.mobileMenuOpen);
    btn?.setAttribute('aria-expanded', String(this.mobileMenuOpen));
  }

  private syncMobileSheet(): void {
    const sheet = this.root.querySelector<HTMLElement>('#flow-output');
    const toggleBtn = this.root.querySelector<HTMLButtonElement>('#sheet-toggle-btn');
    sheet?.classList.toggle('is-expanded', this.mobileSheetExpanded);
    if (toggleBtn) {
      toggleBtn.textContent = this.mobileSheetExpanded ? 'Recolher ▼' : 'Expandir ▲';
    }
  }

  private renderSidebarNav(): void {
    const nav = this.root.querySelector<HTMLElement>('#flow-sidebar-nav');
    if (!nav) return;

    const navBtn = (id: NavSectionId, label: string, selected = false, muted = false): string => `
      <button
        type="button"
        class="picker-field-btn${this.activeNav === id ? ' is-active' : ''}${muted ? ' is-muted' : ''}"
        data-nav-id="${id}"
      >
        <span>${escapeHtml(label)}</span>
        ${selected ? '<span class="picker-field-dot" title="Selecionado"></span>' : ''}
      </button>
    `;

    const dirItems = PICKER_FIELDS.filter((f) => f.section === 'direction')
      .map((f) => navBtn(f.key, f.label, this.isFieldSelected(f.key), this.isPickerFieldDisabled(f.key)))
      .join('');

    const modelItems = PICKER_FIELDS.filter((f) => f.section === 'model')
      .map((f) => navBtn(f.key, f.label, this.isFieldSelected(f.key), this.isPickerFieldDisabled(f.key)))
      .join('');

    nav.innerHTML = `
      <div class="picker-sidebar-group">Início</div>
      ${navBtn('produto', 'Produto & Referências', this.state.productDescription.trim().length > 0)}
      ${navBtn('presets', 'Presets de Direção', this.state.activePreset !== null)}
      ${navBtn('historico', `Histórico (${this.history.length})`, false)}
      <div class="picker-sidebar-group">Direção Fotográfica</div>
      ${dirItems}
      <div class="picker-sidebar-group">Aparência do Modelo</div>
      ${modelItems}
    `;
  }

  private renderCenterPanel(): void {
    const pProduto = this.root.querySelector<HTMLElement>('#center-panel-produto');
    const pPresets = this.root.querySelector<HTMLElement>('#center-panel-presets');
    const pField = this.root.querySelector<HTMLElement>('#center-panel-field');
    const pHistorico = this.root.querySelector<HTMLElement>('#center-panel-historico');

    if (pProduto) pProduto.hidden = this.activeNav !== 'produto';
    if (pPresets) pPresets.hidden = this.activeNav !== 'presets';
    if (pHistorico) pHistorico.hidden = this.activeNav !== 'historico';

    const isField =
      this.activeNav !== 'produto' &&
      this.activeNav !== 'presets' &&
      this.activeNav !== 'historico';
    if (pField) pField.hidden = !isField;
    if (!isField) return;

    const config = PICKER_FIELDS.find((f) => f.key === this.activeNav);
    if (!config) return;

    const kickerEl = this.root.querySelector<HTMLElement>('#center-field-kicker');
    const titleEl = this.root.querySelector<HTMLElement>('#center-field-title');
    const noteEl = this.root.querySelector<HTMLElement>('#center-field-note');
    const clearBtn = this.root.querySelector<HTMLButtonElement>('#center-clear-field-btn');
    const grid = this.root.querySelector<HTMLElement>('#center-options-grid');
    const customWrap = this.root.querySelector<HTMLElement>('#center-custom-wrap');
    const customInput = this.root.querySelector<HTMLInputElement>('#center-custom-input');

    const isDisabled = this.isPickerFieldDisabled(config.key);
    const isSelected = this.isFieldSelected(config.key);
    const activeVal = isSelected ? (this.state[config.key] as string) : '';

    if (kickerEl) {
      kickerEl.textContent =
        config.section === 'model' ? 'Aparência do Modelo' : 'Direção Fotográfica';
    }
    if (titleEl) {
      titleEl.textContent = config.label;
    }
    if (noteEl) {
      if (this.state.mode === 'still' && (config.key === 'attitude' || config.section === 'model')) {
        noteEl.textContent = 'Desativado no modo Still / Produto Isolado';
      } else if (this.state.references.includes('modelo-cenario') && config.section === 'model') {
        noteEl.textContent = 'Desativado porque "Ref. de Modelo / Cenário" está marcado';
      } else if (
        this.state.angleVertical === 'vista-topo' &&
        (config.key === 'angleHorizontal' || config.key === 'angleRoll')
      ) {
        noteEl.textContent = 'Ignorado em Vista de Topo (90°)';
      } else {
        noteEl.textContent = '';
      }
    }
    if (clearBtn) {
      clearBtn.hidden = !isSelected;
    }

    if (grid) {
      grid.classList.toggle('is-disabled', isDisabled);
      grid.innerHTML = config.options
        .map((opt) => {
          const imgUrl = opt.imageUrl ?? OPTION_PLACEHOLDER_IMAGE;
          const isPlaceholder = imgUrl === OPTION_PLACEHOLDER_IMAGE;
          const isActive = activeVal === opt.id;
          return `
            <div
              class="option-card${isPlaceholder ? ' is-placeholder' : ''}${isActive ? ' is-active' : ''}"
              data-group="${config.key}"
              data-value="${opt.id}"
              role="button"
              tabindex="0"
              aria-pressed="${isActive}"
            >
              <div class="option-thumb-wrap">
                <img
                  class="option-thumb"
                  src="${imgUrl}"
                  alt="Pré-visualização: ${escapeHtml(opt.label)}"
                  loading="lazy"
                  decoding="async"
                  onerror="this.onerror=null;this.src='${OPTION_PLACEHOLDER_IMAGE}'"
                />
                <button
                  type="button"
                  class="option-zoom-btn"
                  data-option-preview="${config.key}:${opt.id}"
                  aria-label="Ampliar ${escapeHtml(opt.label)}"
                  title="Ampliar / Detalhes"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                </button>
              </div>
              <div class="option-body">
                <span class="option-name">${escapeHtml(opt.label)}</span>
                <span class="option-indicator" aria-hidden="true"></span>
              </div>
            </div>
          `;
        })
        .join('');
    }

    if (customWrap && customInput) {
      const showCustom = isSelected && activeVal === 'outro';
      customWrap.hidden = !showCustom;
      const nextVal = this.state.customValues[config.key] ?? '';
      if (customInput.value !== nextVal) {
        customInput.value = nextVal;
      }
    }
  }

  private renderSelectedMiniStrip(conflictingFields: Set<CustomFieldKey>): void {
    const strip = this.root.querySelector<HTMLElement>('#selected-mini-strip');
    const sheetTitle = this.root.querySelector<HTMLElement>('#sheet-handle-title');
    if (!strip) return;

    const selected = PICKER_FIELDS.filter((f) => this.isFieldSelected(f.key));
    if (sheetTitle) {
      sheetTitle.textContent =
        selected.length > 0 ? `Seleções (${selected.length})` : 'Direção Livre (IA)';
    }

    if (selected.length === 0) {
      strip.innerHTML =
        '<span class="mini-strip-empty">Nenhum parâmetro fixado — a IA escolhe livremente.</span>';
      return;
    }

    strip.innerHTML = selected
      .map((f) => {
        const val = this.state[f.key] as string;
        const opt = f.options.find((o) => o.id === val) ?? f.options[0]!;
        const imgUrl = opt.imageUrl ?? OPTION_PLACEHOLDER_IMAGE;
        const customText = (this.state.customValues[f.key] ?? '').trim();
        const label =
          val === 'outro'
            ? customText || `${f.label}: Outro`
            : (opt.shortLabel ?? opt.label);
        const isConflict = conflictingFields.has(f.key);

        return `
          <div class="mini-chip${isConflict ? ' is-conflict' : ''}" data-jump-param="${f.key}" title="${escapeHtml(f.label)}: ${escapeHtml(label)}">
            <img class="mini-chip-img" src="${imgUrl}" alt="" onerror="this.onerror=null;this.src='${OPTION_PLACEHOLDER_IMAGE}'" />
            <span class="mini-chip-text">${isConflict ? '⚠ ' : ''}${escapeHtml(label)}</span>
            <button type="button" class="mini-chip-remove" data-remove-param="${f.key}" aria-label="Remover ${escapeHtml(f.label)}">×</button>
          </div>
        `;
      })
      .join('');
  }

  private persistAndSync(flash: boolean): void {
    saveDraftState(this.state);
    this.syncUI(flash);
  }

  private syncUI(flash: boolean): void {
    const brandInput = this.root.querySelector<HTMLInputElement>('#brand-input');
    const descInput = this.root.querySelector<HTMLTextAreaElement>('#product-desc-input');
    const clearDescBtn = this.root.querySelector<HTMLButtonElement>('#clear-desc-btn');
    const antiAiCheckbox = this.root.querySelector<HTMLInputElement>('#anti-ai-checkbox');
    const antiAiLabel = this.root.querySelector<HTMLElement>('#anti-ai-label');
    const antiAiStatus = this.root.querySelector<HTMLElement>('#anti-ai-status');
    const activePresetBadge = this.root.querySelector<HTMLElement>('#active-preset-badge');

    if (brandInput && brandInput.value !== this.state.brandName) {
      brandInput.value = this.state.brandName;
    }
    if (descInput && descInput.value !== this.state.productDescription) {
      descInput.value = this.state.productDescription;
    }
    if (clearDescBtn) {
      clearDescBtn.style.visibility = this.state.productDescription.trim() ? 'visible' : 'hidden';
    }

    // Checkboxes
    this.root.querySelectorAll<HTMLInputElement>('input[data-ref]').forEach((checkbox) => {
      const refId = checkbox.dataset.ref as ReferenceTypeId;
      const checked = this.state.references.includes(refId);
      checkbox.checked = checked;
      const label = this.root.querySelector<HTMLElement>(`[data-ref-label="${refId}"]`);
      label?.classList.toggle('is-checked', checked);
    });

    // Presets
    this.syncPresetsExpanded();

    this.root.querySelectorAll<HTMLElement>('.preset-card[data-preset]').forEach((card) => {
      const isMatch = card.dataset.preset === this.state.activePreset;
      card.classList.toggle('is-active', isMatch);
      card.setAttribute('aria-pressed', String(isMatch));
    });

    if (activePresetBadge) {
      const preset = findPreset(this.state.activePreset);
      activePresetBadge.textContent = preset ? preset.label : 'Direção Custom';
    }

    // Individual chips
    const groupValueMap: Record<string, string> = {
      category: this.state.category,
      format: this.state.format,
      mode: this.state.mode,
      scenario: this.state.scenario,
      lighting: this.state.lighting,
      lens: this.state.lens,
      cameraEffect: this.state.cameraEffect,
      angleVertical: this.state.angleVertical,
      angleHorizontal: this.state.angleHorizontal,
      angleRoll: this.state.angleRoll,
      framing: this.state.framing,
      film: this.state.film,
      attitude: this.state.attitude,
      modelSex: this.state.modelSex,
      modelEthnicity: this.state.modelEthnicity,
      modelHairColor: this.state.modelHairColor,
      modelHairCut: this.state.modelHairCut,
      modelHairLength: this.state.modelHairLength,
      modelOutfitStyle: this.state.modelOutfitStyle,
      modelPose: this.state.modelPose,
    };

    this.root.querySelectorAll<HTMLElement>('[data-group][data-value]').forEach((el) => {
      const group = el.dataset.group ?? '';
      const isActive = groupValueMap[group] === el.dataset.value;
      el.classList.toggle('is-active', isActive);
      el.setAttribute('aria-pressed', String(isActive));
    });

    this.root.querySelectorAll<HTMLElement>('[data-custom-wrap]').forEach((wrap) => {
      const key = wrap.dataset.customWrap as CustomFieldKey;
      const show = groupValueMap[key] === 'outro';
      wrap.hidden = !show;
      const input = wrap.querySelector<HTMLInputElement>('[data-custom-input]');
      if (input) {
        const nextVal = this.state.customValues[key] ?? '';
        if (input.value !== nextVal) {
          input.value = nextVal;
        }
      }
    });

    const { warnings, conflictingFields } = detectCombinationConflicts(this.state);
    this.renderSidebarNav();
    this.renderCenterPanel();
    this.renderSelectedMiniStrip(conflictingFields);

    const warningsEl = this.root.querySelector<HTMLElement>('#combination-warnings');
    if (warningsEl) {
      warningsEl.hidden = warnings.length === 0;
      warningsEl.innerHTML = warnings.map((msg) => `<span>⚠ ${escapeHtml(msg)}</span>`).join('');
    }

    const randomizeModelBtn = this.root.querySelector<HTMLButtonElement>('#randomize-model-btn');
    if (randomizeModelBtn) {
      randomizeModelBtn.disabled = this.isStep4Disabled();
    }

    // Anti-AI toggle
    if (antiAiCheckbox) {
      antiAiCheckbox.checked = this.state.antiAiLock;
    }
    antiAiLabel?.classList.toggle('is-active', this.state.antiAiLock);
    if (antiAiStatus) {
      antiAiStatus.textContent = this.state.antiAiLock ? 'ATIVA' : 'OFF';
    }

    // Language switch
    this.root.querySelectorAll<HTMLButtonElement>('button[data-lang]').forEach((btn) => {
      const isActive = btn.dataset.lang === this.state.language;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    this.renderPreview();
    this.renderHistory();

    if (flash) {
      this.flashPreview();
    }
  }

  private renderPreview(): void {
    const previewEl = this.root.querySelector<HTMLElement>('#prompt-preview');
    const specStrip = this.root.querySelector<HTMLElement>('#spec-strip');
    const countsEl = this.root.querySelector<HTMLElement>('#prompt-counts');
    const refsCountEl = this.root.querySelector<HTMLElement>('#prompt-refs-count');

    const prompt = buildPrompt(this.state);

    if (previewEl) {
      previewEl.innerHTML = formatPromptWithHighlight(prompt);
    }

    if (specStrip) {
      const format = findOption(FORMAT_OPTIONS, this.state.format);
      const mode = findOption(MODE_OPTIONS, this.state.mode);
      const lighting = findOption(LIGHTING_OPTIONS, this.state.lighting);
      const lens = findOption(LENS_OPTIONS, this.state.lens);
      const cameraEffect = findOption(CAMERA_EFFECT_OPTIONS, this.state.cameraEffect);
      const angleVertical = findOption(ANGLE_VERTICAL_OPTIONS, this.state.angleVertical);
      const angleHorizontal = findOption(ANGLE_HORIZONTAL_OPTIONS, this.state.angleHorizontal);
      const angleRoll = findOption(ANGLE_ROLL_OPTIONS, this.state.angleRoll);
      const framing = findOption(FRAMING_OPTIONS, this.state.framing);
      const film = findOption(FILM_OPTIONS, this.state.film);
      const preset = findPreset(this.state.activePreset);

      const chips = [
        preset ? `<span class="spec-chip is-highlight">${escapeHtml(preset.label)}</span>` : '',
        this.isFieldSelected('format')
          ? `<span class="spec-chip">${escapeHtml(format.shortLabel ?? format.label)}</span>`
          : '',
        this.isFieldSelected('mode')
          ? `<span class="spec-chip">${escapeHtml(mode.shortLabel ?? mode.label)}</span>`
          : '',
        this.isFieldSelected('lighting')
          ? `<span class="spec-chip">${escapeHtml(lighting.shortLabel ?? lighting.label)}</span>`
          : '',
        this.isFieldSelected('lens')
          ? `<span class="spec-chip">${escapeHtml(lens.shortLabel ?? lens.label)}</span>`
          : '',
        cameraEffect.id !== 'natural' && this.isFieldSelected('cameraEffect')
          ? `<span class="spec-chip">${escapeHtml(cameraEffect.shortLabel ?? cameraEffect.label)}</span>`
          : '',
        this.isFieldSelected('angleVertical')
          ? `<span class="spec-chip">${escapeHtml(angleVertical.shortLabel ?? angleVertical.label)}</span>`
          : '',
        angleVertical.id !== 'vista-topo' && angleHorizontal.id !== 'frontal' && this.isFieldSelected('angleHorizontal')
          ? `<span class="spec-chip">${escapeHtml(angleHorizontal.shortLabel ?? angleHorizontal.label)}</span>`
          : '',
        angleVertical.id !== 'vista-topo' && angleRoll.id !== 'reto' && this.isFieldSelected('angleRoll')
          ? `<span class="spec-chip">${escapeHtml(angleRoll.shortLabel ?? angleRoll.label)}</span>`
          : '',
        this.isFieldSelected('framing')
          ? `<span class="spec-chip">${escapeHtml(framing.shortLabel ?? framing.label)}</span>`
          : '',
        this.isFieldSelected('film')
          ? `<span class="spec-chip">${escapeHtml(film.shortLabel ?? film.label)}</span>`
          : '',
      ].filter(Boolean);

      specStrip.innerHTML =
        chips.length > 0
          ? chips.join('')
          : '<span class="spec-chip">Direção Livre (IA)</span>';
    }

    if (countsEl) {
      const words = prompt.trim().split(/\s+/).filter(Boolean).length;
      countsEl.textContent = `${words} palavras · ${prompt.length} caracteres`;
    }

    if (refsCountEl) {
      const count = this.state.references.length;
      refsCountEl.textContent =
        count === 1 ? '1 referência travada' : `${count} referências travadas`;
    }
  }

  private renderHistory(): void {
    const listEl = this.root.querySelector<HTMLElement>('#history-list');
    const clearBtn = this.root.querySelector<HTMLButtonElement>('#clear-history-btn');
    if (!listEl) return;

    if (clearBtn) {
      clearBtn.style.visibility = this.history.length > 0 ? 'visible' : 'hidden';
    }

    if (this.history.length === 0) {
      listEl.innerHTML = `
        <div class="history-empty">
          Nenhum prompt salvo ainda. Clique em <strong>Copiar Prompt</strong> ou <strong>Salvar</strong> para guardar até ${MAX_HISTORY_ITEMS} direções localmente.
        </div>
      `;
      return;
    }

    listEl.innerHTML = this.history
      .map((entry) => {
        const isCopied = this.copiedHistoryId === entry.id;
        return `
          <div class="history-item" data-entry-id="${entry.id}" role="button" tabindex="0" title="Clique para visualizar o prompt completo">
            <div class="history-item-top">
              <div class="history-item-meta">
                <span class="history-brand">${escapeHtml(entry.brandLabel)}</span>
                <span class="history-cat">${escapeHtml(entry.categoryLabel)}</span>
              </div>
              <span class="history-time">${escapeHtml(formatTimestamp(entry.createdAt))}</span>
            </div>
            <div class="history-summary">${escapeHtml(entry.summary)}</div>
            <div class="history-snippet">${escapeHtml(entry.prompt)}</div>
            <div class="history-actions">
              <button type="button" class="history-btn is-primary" data-history-action="load" data-history-id="${entry.id}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                <span>Reutilizar</span>
              </button>
              <button type="button" class="history-btn" data-history-action="copy" data-history-id="${entry.id}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  ${
                    isCopied
                      ? '<polyline points="20 6 9 17 4 12" />'
                      : '<rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />'
                  }
                </svg>
                <span>${isCopied ? 'Copiado!' : 'Copiar'}</span>
              </button>
              <button type="button" class="history-btn is-danger" data-history-action="delete" data-history-id="${entry.id}" aria-label="Remover do histórico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
                <span>Remover</span>
              </button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  private showCopyFeedback(): void {
    const copyBtn = this.root.querySelector<HTMLButtonElement>('#copy-prompt-btn');
    const copyLabel = this.root.querySelector<HTMLElement>('#copy-btn-label');
    const copyIcon = this.root.querySelector<SVGSVGElement>('#copy-btn-icon');
    if (!copyBtn || !copyLabel) return;

    copyBtn.classList.add('is-copied');
    copyLabel.textContent = 'Copiado!';
    if (copyIcon) {
      copyIcon.innerHTML = '<polyline points="20 6 9 17 4 12" />';
    }

    if (this.copyTimer !== null) {
      window.clearTimeout(this.copyTimer);
    }
    this.copyTimer = window.setTimeout(() => {
      copyBtn.classList.remove('is-copied');
      copyLabel.textContent = 'Copiar Prompt';
      if (copyIcon) {
        copyIcon.innerHTML =
          '<rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />';
      }
    }, 1800);
  }

  private flashPreview(): void {
    const previewEl = this.root.querySelector<HTMLElement>('#prompt-preview');
    if (!previewEl) return;
    previewEl.classList.add('is-flash');
    if (this.flashTimer !== null) {
      window.clearTimeout(this.flashTimer);
    }
    this.flashTimer = window.setTimeout(() => {
      previewEl.classList.remove('is-flash');
    }, 420);
  }
}
