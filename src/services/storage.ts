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
  MODEL_ETHNICITY_OPTIONS,
  MODEL_HAIR_COLOR_OPTIONS,
  MODEL_HAIR_CUT_OPTIONS,
  MODEL_HAIR_LENGTH_OPTIONS,
  MODEL_OUTFIT_STYLE_OPTIONS,
  MODEL_POSE_OPTIONS,
  MODEL_SEX_OPTIONS,
  OUTPUT_ASPECT_RATIOS,
  PRODUCT_CATEGORIES,
  REFERENCE_TYPES,
  SCENARIO_OPTIONS,
  findOption,
  findPreset,
} from '../core/catalog';
import { buildDirectionSummary, buildPrompt } from '../core/prompt-builder';
import type {
  CustomFieldKey,
  HistoryEntry,
  PresetId,
  PromptDirectorState,
  ReferenceTypeId,
} from '../types/prompt';

export const DRAFT_STORAGE_KEY = 'studio-engine:draft:v1';
export const HISTORY_STORAGE_KEY = 'studio-engine:history:v1';
export const MAX_HISTORY_ITEMS = 10;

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
    activePreset,
    format: isValidId(FORMAT_OPTIONS, candidate.format)
      ? candidate.format
      : (candidate as { mode?: unknown }).mode === 'still' ||
          (candidate as { mode?: unknown }).mode === 'com-modelo'
        ? ((candidate as { mode?: unknown }).mode as PromptDirectorState['format'])
        : DEFAULT_STATE.format,
    scenario: isValidId(SCENARIO_OPTIONS, candidate.scenario)
      ? candidate.scenario
      : DEFAULT_STATE.scenario,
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
      : DEFAULT_STATE.attitude,
    modelSubjectType: candidate.modelSubjectType === 'animal' ? 'animal' : 'pessoa',
    modelSex: isValidId(MODEL_SEX_OPTIONS, candidate.modelSex)
      ? candidate.modelSex
      : DEFAULT_STATE.modelSex,
    modelEthnicity: isValidId(MODEL_ETHNICITY_OPTIONS, candidate.modelEthnicity)
      ? candidate.modelEthnicity
      : DEFAULT_STATE.modelEthnicity,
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

export function loadHistory(storage: Storage | null = getDefaultStorage()): HistoryEntry[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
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
        state: sanitizeState(item.state),
      }))
      .slice(0, MAX_HISTORY_ITEMS);
  } catch {
    return [];
  }
}

export function saveHistory(
  entries: HistoryEntry[],
  storage: Storage | null = getDefaultStorage()
): void {
  if (!storage) return;
  try {
    storage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_HISTORY_ITEMS)));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `se-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createHistoryEntry(state: PromptDirectorState): HistoryEntry {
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
    state: {
      ...state,
      references: [...state.references],
    },
  };
}

/**
 * Prepends a new entry (deduplicating identical prompt text so repeated copies
 * bump the prompt to the top without flooding the 10-item history).
 */
export function recordPromptInHistory(
  state: PromptDirectorState,
  existing: HistoryEntry[],
  storage: Storage | null = getDefaultStorage()
): HistoryEntry[] {
  const nextEntry = createHistoryEntry(state);
  const deduplicated = existing.filter((item) => item.prompt !== nextEntry.prompt);
  const updated = [nextEntry, ...deduplicated].slice(0, MAX_HISTORY_ITEMS);
  saveHistory(updated, storage);
  return updated;
}

export function deleteHistoryEntry(
  id: string,
  existing: HistoryEntry[],
  storage: Storage | null = getDefaultStorage()
): HistoryEntry[] {
  const updated = existing.filter((item) => item.id !== id);
  saveHistory(updated, storage);
  return updated;
}

export function clearHistory(storage: Storage | null = getDefaultStorage()): HistoryEntry[] {
  saveHistory([], storage);
  return [];
}
