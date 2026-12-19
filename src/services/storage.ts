import {
  ANGLE_HORIZONTAL_OPTIONS,
  ANGLE_ROLL_OPTIONS,
  ANGLE_VERTICAL_OPTIONS,
  ANIMAL_POSE_OPTIONS,
  ANIMAL_SPECIES_OPTIONS,
  ATTITUDE_OPTIONS,
  CAMERA_EFFECT_OPTIONS,
  DEFAULT_STATE,
  DIRECTION_PRESETS,
  FILM_OPTIONS,
  FORMAT_OPTIONS,
  FRAMING_OPTIONS,
  LENS_OPTIONS,
  MAX_REFERENCES,
  LIGHTING_OPTIONS,
  MODEL_ACCESSORY_OPTIONS,
  MODEL_AGE_OPTIONS,
  MODEL_BODY_TYPE_OPTIONS,
  MODEL_ETHNICITY_OPTIONS,
  MODEL_FACIAL_HAIR_OPTIONS,
  MODEL_GAZE_OPTIONS,
  MODEL_HAIR_COLOR_OPTIONS,
  MODEL_HAIR_CUT_OPTIONS,
  MODEL_HAIR_LENGTH_OPTIONS,
  MODEL_HANDS_OPTIONS,
  MODEL_HEIGHT_OPTIONS,
  MODEL_MAKEUP_OPTIONS,
  MODEL_OUTFIT_STYLE_OPTIONS,
  MODEL_POSE_OPTIONS,
  MODEL_SEX_OPTIONS,
  MODEL_TATTOO_OPTIONS,
  MODE_OPTIONS,
  OUTPUT_ASPECT_RATIOS,
  PRODUCT_CATEGORIES,
  REFERENCE_TYPES,
  SCENARIO_OPTIONS,
  WEATHER_OPTIONS,
  findOption,
  findPreset,
} from '../core/catalog';
import { buildDirectionSummary, buildPrompt } from '../core/prompt-builder';
import type {
  CustomFieldKey,
  HistoryEntry,
  HistoryEntrySource,
  ModelAccessoryId,
  PresetId,
  PromptDirectorState,
  ReferenceTypeId,
} from '../types/prompt';

export const DRAFT_STORAGE_KEY = 'studio-engine:draft:v1';
export const HISTORY_STORAGE_KEY = 'studio-engine:history:v1';
export const SAVED_STORAGE_KEY = 'studio-engine:saved:v1';
export const COPIED_STORAGE_KEY = 'studio-engine:copied:v1';
export const MAX_SAVED_ITEMS = 50;
export const MAX_COPIED_ITEMS = 50;

function getDefaultStorage(): Storage | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
}

function isValidId<T extends string>(list: readonly { id: T }[], value: unknown): value is T {
  return typeof value === 'string' && list.some((item) => item.id === value);
}

export function sanitizeState(raw: unknown): PromptDirectorState {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_STATE, references: [...DEFAULT_STATE.references], customValues: {} };
  }

  const candidate = raw as Partial<PromptDirectorState> & { camera?: unknown; angle?: unknown };
  const customValues: Partial<Record<CustomFieldKey, string>> = {};
  if (candidate.customValues && typeof candidate.customValues === 'object') {
    for (const [k, v] of Object.entries(candidate.customValues)) {
      if (typeof v === 'string') {
        customValues[k as CustomFieldKey] = v;
      }
    }
  }
  const hasLegacyModelRef =
    Array.isArray(candidate.references) &&
    candidate.references.includes('modelo-cenario' as ReferenceTypeId);
  const validRefs: ReferenceTypeId[] = Array.isArray(candidate.references)
    ? candidate.references
        .filter((r): r is ReferenceTypeId => isValidId(REFERENCE_TYPES, r))
        .slice(0, MAX_REFERENCES)
    : [...DEFAULT_STATE.references];

  const activePreset: PresetId | null =
    candidate.activePreset === null
      ? null
      : isValidId(DIRECTION_PRESETS, candidate.activePreset)
        ? candidate.activePreset
        : DEFAULT_STATE.activePreset;

  // Seamless migration for legacy saved drafts/history (`camera` field and renamed `zenital-flat-lay`)
  const legacyCamera = candidate.camera;
  const normalizedAngleInput =
    candidate.angle === ('zenital-flat-lay' as unknown) ? 'vista-topo' : candidate.angle;
  const normalizedLegacyCamera = legacyCamera === 'zenital-flat-lay' ? 'vista-topo' : legacyCamera;

  const resolvedLens = isValidId(LENS_OPTIONS, candidate.lens)
    ? candidate.lens
    : isValidId(LENS_OPTIONS, legacyCamera)
      ? legacyCamera
      : legacyCamera === 'zenital-flat-lay'
        ? '85mm-retrato'
        : DEFAULT_STATE.lens;

  const resolvedAngleVertical = isValidId(ANGLE_VERTICAL_OPTIONS, candidate.angleVertical)
    ? candidate.angleVertical
    : isValidId(ANGLE_VERTICAL_OPTIONS, normalizedAngleInput)
      ? normalizedAngleInput
      : isValidId(ANGLE_VERTICAL_OPTIONS, normalizedLegacyCamera)
        ? normalizedLegacyCamera
        : DEFAULT_STATE.angleVertical;

  const resolvedAngleHorizontal = isValidId(ANGLE_HORIZONTAL_OPTIONS, candidate.angleHorizontal)
    ? candidate.angleHorizontal
    : isValidId(ANGLE_HORIZONTAL_OPTIONS, normalizedAngleInput)
      ? normalizedAngleInput
      : isValidId(ANGLE_HORIZONTAL_OPTIONS, normalizedLegacyCamera)
        ? normalizedLegacyCamera
        : DEFAULT_STATE.angleHorizontal;

  const resolvedAngleRoll = isValidId(ANGLE_ROLL_OPTIONS, candidate.angleRoll)
    ? candidate.angleRoll
    : isValidId(ANGLE_ROLL_OPTIONS, normalizedAngleInput)
      ? normalizedAngleInput
      : isValidId(ANGLE_ROLL_OPTIONS, normalizedLegacyCamera)
        ? normalizedLegacyCamera
        : DEFAULT_STATE.angleRoll;

  const resolvedFraming = isValidId(FRAMING_OPTIONS, candidate.framing)
    ? candidate.framing
    : DEFAULT_STATE.framing;

  const resolvedCameraEffect = isValidId(CAMERA_EFFECT_OPTIONS, candidate.cameraEffect)
    ? candidate.cameraEffect
    : DEFAULT_STATE.cameraEffect;

  const explicitOutros: CustomFieldKey[] = Array.isArray(candidate.explicitOutros)
    ? candidate.explicitOutros.filter((k): k is CustomFieldKey => typeof k === 'string')
    : [];

  return {
    includeProduct:
      typeof candidate.includeProduct === 'boolean'
        ? candidate.includeProduct
        : DEFAULT_STATE.includeProduct,
    brandName:
      typeof candidate.brandName === 'string' ? candidate.brandName : DEFAULT_STATE.brandName,
    category: isValidId(PRODUCT_CATEGORIES, candidate.category)
      ? candidate.category
      : DEFAULT_STATE.category,
    productDescription:
      typeof candidate.productDescription === 'string'
        ? candidate.productDescription
        : DEFAULT_STATE.productDescription,
    references: Array.from(new Set(validRefs)),
    modelReference:
      typeof candidate.modelReference === 'boolean'
        ? candidate.modelReference
        : hasLegacyModelRef || DEFAULT_STATE.modelReference,
    activePreset,
    format: isValidId(FORMAT_OPTIONS, candidate.format) ? candidate.format : DEFAULT_STATE.format,
    mode: isValidId(MODE_OPTIONS, candidate.mode) ? candidate.mode : DEFAULT_STATE.mode,
    scenario: isValidId(SCENARIO_OPTIONS, candidate.scenario)
      ? candidate.scenario
      : DEFAULT_STATE.scenario,
    weather: isValidId(WEATHER_OPTIONS, candidate.weather)
      ? candidate.weather
      : DEFAULT_STATE.weather,
    lighting: isValidId(LIGHTING_OPTIONS, candidate.lighting)
      ? candidate.lighting
      : DEFAULT_STATE.lighting,
    lens: resolvedLens,
    cameraEffect: resolvedCameraEffect,
    angleVertical: resolvedAngleVertical,
    angleHorizontal: resolvedAngleHorizontal,
    angleRoll: resolvedAngleRoll,
    framing: resolvedFraming,
    film: isValidId(FILM_OPTIONS, candidate.film) ? candidate.film : DEFAULT_STATE.film,
    attitude: isValidId(ATTITUDE_OPTIONS, candidate.attitude)
      ? candidate.attitude
      : candidate.modelPose === ('sorriso-espontaneo' as unknown)
        ? 'sorriso-espontaneo'
        : DEFAULT_STATE.attitude,
    modelSubjectType: candidate.modelSubjectType === 'animal' ? 'animal' : 'pessoa',
    modelSex: isValidId(MODEL_SEX_OPTIONS, candidate.modelSex)
      ? candidate.modelSex
      : DEFAULT_STATE.modelSex,
    modelEthnicity: isValidId(MODEL_ETHNICITY_OPTIONS, candidate.modelEthnicity)
      ? candidate.modelEthnicity
      : DEFAULT_STATE.modelEthnicity,
    modelBodyType: isValidId(MODEL_BODY_TYPE_OPTIONS, candidate.modelBodyType)
      ? candidate.modelBodyType
      : DEFAULT_STATE.modelBodyType,
    modelAge: isValidId(MODEL_AGE_OPTIONS, candidate.modelAge)
      ? candidate.modelAge
      : DEFAULT_STATE.modelAge,
    modelHeight: isValidId(MODEL_HEIGHT_OPTIONS, candidate.modelHeight)
      ? candidate.modelHeight
      : DEFAULT_STATE.modelHeight,
    modelTattoos: isValidId(MODEL_TATTOO_OPTIONS, candidate.modelTattoos)
      ? candidate.modelTattoos
      : DEFAULT_STATE.modelTattoos,
    modelFacialHair: isValidId(MODEL_FACIAL_HAIR_OPTIONS, candidate.modelFacialHair)
      ? candidate.modelFacialHair
      : DEFAULT_STATE.modelFacialHair,
    modelMakeup: isValidId(MODEL_MAKEUP_OPTIONS, candidate.modelMakeup)
      ? candidate.modelMakeup
      : DEFAULT_STATE.modelMakeup,
    modelAccessories: Array.isArray(candidate.modelAccessories)
      ? Array.from(
          new Set(
            candidate.modelAccessories.filter((a): a is ModelAccessoryId =>
              isValidId(MODEL_ACCESSORY_OPTIONS, a)
            )
          )
        )
      : [...DEFAULT_STATE.modelAccessories],
    modelHairColor: isValidId(MODEL_HAIR_COLOR_OPTIONS, candidate.modelHairColor)
      ? candidate.modelHairColor
      : DEFAULT_STATE.modelHairColor,
    modelHairCut: isValidId(MODEL_HAIR_CUT_OPTIONS, candidate.modelHairCut)
      ? candidate.modelHairCut
      : DEFAULT_STATE.modelHairCut,
    modelHairLength: isValidId(MODEL_HAIR_LENGTH_OPTIONS, candidate.modelHairLength)
      ? candidate.modelHairLength
      : DEFAULT_STATE.modelHairLength,
    modelOutfitStyle: isValidId(MODEL_OUTFIT_STYLE_OPTIONS, candidate.modelOutfitStyle)
      ? candidate.modelOutfitStyle
      : DEFAULT_STATE.modelOutfitStyle,
    modelPose:
      candidate.modelPose === 'livre' || isValidId(MODEL_POSE_OPTIONS, candidate.modelPose)
        ? candidate.modelPose
        : DEFAULT_STATE.modelPose,
    modelHands:
      candidate.modelHands === 'livre' || isValidId(MODEL_HANDS_OPTIONS, candidate.modelHands)
        ? candidate.modelHands
        : isValidId(MODEL_HANDS_OPTIONS, candidate.modelPose)
          ? candidate.modelPose
          : DEFAULT_STATE.modelHands,
    modelGaze:
      candidate.modelGaze === 'livre' || isValidId(MODEL_GAZE_OPTIONS, candidate.modelGaze)
        ? candidate.modelGaze
        : isValidId(MODEL_GAZE_OPTIONS, candidate.modelPose)
          ? candidate.modelPose
          : DEFAULT_STATE.modelGaze,
    animalSpecies: isValidId(ANIMAL_SPECIES_OPTIONS, candidate.animalSpecies)
      ? candidate.animalSpecies
      : DEFAULT_STATE.animalSpecies,
    animalPose: isValidId(ANIMAL_POSE_OPTIONS, candidate.animalPose)
      ? candidate.animalPose
      : DEFAULT_STATE.animalPose,
    customValues,
    explicitOutros,
    antiAiLock:
      typeof candidate.antiAiLock === 'boolean' ? candidate.antiAiLock : DEFAULT_STATE.antiAiLock,
    outputAspectRatio: isValidId(OUTPUT_ASPECT_RATIOS, candidate.outputAspectRatio)
      ? candidate.outputAspectRatio
      : DEFAULT_STATE.outputAspectRatio,
    language: candidate.language === 'en' ? 'en' : 'pt',
    targetModel: 'generic',
  };
}

export function loadDraftState(storage: Storage | null = getDefaultStorage()): PromptDirectorState {
  if (!storage) {
    return {
      ...DEFAULT_STATE,
      references: [...DEFAULT_STATE.references],
      customValues: {},
      explicitOutros: [],
    };
  }
  try {
    const raw = storage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) {
      return {
        ...DEFAULT_STATE,
        references: [...DEFAULT_STATE.references],
        customValues: {},
        explicitOutros: [],
      };
    }
    return sanitizeState(JSON.parse(raw));
  } catch {
    return {
      ...DEFAULT_STATE,
      references: [...DEFAULT_STATE.references],
      customValues: {},
      explicitOutros: [],
    };
  }
}

export function saveDraftState(
  state: PromptDirectorState,
  storage: Storage | null = getDefaultStorage()
): void {
  if (!storage) return;
  try {
    storage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

function parseHistoryEntries(
  raw: string | null,
  limit: number,
  forcedSource?: HistoryEntrySource
): HistoryEntry[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is HistoryEntry => {
        return (
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as HistoryEntry).id === 'string' &&
          typeof (item as HistoryEntry).prompt === 'string' &&
          typeof (item as HistoryEntry).createdAt === 'string'
        );
      })
      .map((item) => ({
        ...item,
        source:
          forcedSource ??
          (item.source === 'saved' || item.source === 'copied' ? item.source : undefined),
        state: sanitizeState(item.state),
      }))
      .slice(0, limit);
  } catch {
    return [];
  }
}

function tryWriteEntries(key: string, entries: HistoryEntry[], storage: Storage | null): boolean {
  if (!storage) return true;
  try {
    storage.setItem(key, JSON.stringify(entries));
    return true;
  } catch {
    return false;
  }
}

export function loadSeparateHistory(storage: Storage | null = getDefaultStorage()): {
  saved: HistoryEntry[];
  copied: HistoryEntry[];
} {
  if (!storage) return { saved: [], copied: [] };

  const rawSaved = storage.getItem(SAVED_STORAGE_KEY);
  const rawCopied = storage.getItem(COPIED_STORAGE_KEY);

  if (rawSaved === null && rawCopied === null) {
    const rawLegacy = storage.getItem(HISTORY_STORAGE_KEY);
    if (rawLegacy) {
      const legacyEntries = parseHistoryEntries(rawLegacy, MAX_SAVED_ITEMS + MAX_COPIED_ITEMS);
      const saved = legacyEntries
        .filter((item) => item.source !== 'copied')
        .map((item) => ({ ...item, source: 'saved' as const }))
        .slice(0, MAX_SAVED_ITEMS);
      const copied = legacyEntries
        .filter((item) => item.source === 'copied')
        .map((item) => ({ ...item, source: 'copied' as const }))
        .slice(0, MAX_COPIED_ITEMS);

      tryWriteEntries(SAVED_STORAGE_KEY, saved, storage);
      tryWriteEntries(COPIED_STORAGE_KEY, copied, storage);
      return { saved, copied };
    }
  }

  return {
    saved: parseHistoryEntries(rawSaved, MAX_SAVED_ITEMS, 'saved'),
    copied: parseHistoryEntries(rawCopied, MAX_COPIED_ITEMS, 'copied'),
  };
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `se-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createHistoryEntry(
  state: PromptDirectorState,
  source: HistoryEntrySource = 'saved'
): HistoryEntry {
  const prompt = buildPrompt(state);
  const category = findOption(PRODUCT_CATEGORIES, state.category);
  const preset = findPreset(state.activePreset);
  const brandClean = state.brandName.trim();

  return {
    id: generateId(),
    createdAt: new Date().toISOString(),
    prompt,
    summary: buildDirectionSummary(state),
    brandLabel: brandClean || 'Sem marca',
    categoryLabel: category.label,
    presetLabel: preset ? preset.label : null,
    source,
    state: {
      ...state,
      references: [...state.references],
    },
  };
}

/**
 * Records a copied prompt in the dedicated copied memory (up to MAX_COPIED_ITEMS).
 * Evicts the oldest copied entries when full or if localStorage quota is exceeded.
 */
export function recordCopiedPrompt(
  state: PromptDirectorState,
  existing: HistoryEntry[],
  storage: Storage | null = getDefaultStorage()
): HistoryEntry[] {
  const nextEntry = createHistoryEntry(state, 'copied');
  const deduplicated = existing.filter((item) => item.prompt !== nextEntry.prompt);
  let candidate = [nextEntry, ...deduplicated].slice(0, MAX_COPIED_ITEMS);

  while (candidate.length > 0) {
    if (tryWriteEntries(COPIED_STORAGE_KEY, candidate, storage)) {
      return candidate;
    }
    candidate = candidate.slice(0, candidate.length - 1);
  }

  return existing;
}

export interface SavePromptResult {
  saved: HistoryEntry[];
  status: 'added' | 'updated' | 'full';
}

/**
 * Records a saved prompt in the dedicated saved memory (up to MAX_SAVED_ITEMS).
 * Never evicts existing saved prompts when full or when localStorage quota is exceeded.
 */
export function recordSavedPrompt(
  state: PromptDirectorState,
  existing: HistoryEntry[],
  storage: Storage | null = getDefaultStorage()
): SavePromptResult {
  const nextEntry = createHistoryEntry(state, 'saved');
  const alreadySaved = existing.some((item) => item.prompt === nextEntry.prompt);

  if (!alreadySaved && existing.length >= MAX_SAVED_ITEMS) {
    return { saved: existing, status: 'full' };
  }

  const deduplicated = existing.filter((item) => item.prompt !== nextEntry.prompt);
  const updated = [nextEntry, ...deduplicated].slice(0, MAX_SAVED_ITEMS);

  if (!tryWriteEntries(SAVED_STORAGE_KEY, updated, storage)) {
    return { saved: existing, status: 'full' };
  }

  return {
    saved: updated,
    status: alreadySaved ? 'updated' : 'added',
  };
}

export function deleteHistoryEntryBySource(
  id: string,
  source: HistoryEntrySource,
  existing: HistoryEntry[],
  storage: Storage | null = getDefaultStorage()
): HistoryEntry[] {
  const updated = existing.filter((item) => item.id !== id);
  const key = source === 'saved' ? SAVED_STORAGE_KEY : COPIED_STORAGE_KEY;
  tryWriteEntries(key, updated, storage);
  return updated;
}

export function clearHistoryBySource(
  source: HistoryEntrySource,
  storage: Storage | null = getDefaultStorage()
): HistoryEntry[] {
  const key = source === 'saved' ? SAVED_STORAGE_KEY : COPIED_STORAGE_KEY;
  tryWriteEntries(key, [], storage);
  return [];
}
