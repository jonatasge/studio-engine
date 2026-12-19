import { useCallback, useEffect, useState } from 'react';
import {
  ALL_PICKER_FIELDS,
  DEFAULT_STATE,
  MAX_REFERENCES,
  detectMatchingPreset,
  findOption,
  findPreset,
} from '../../core/catalog';
import { POV_HIDDEN_MODEL_FIELDS } from '../../core/compatibility';
import { randomizeBoldDirection, randomizeModelAppearance } from '../../core/randomizer';
import { loadDraftState, saveDraftState } from '../../services/storage';
import type {
  CustomFieldKey,
  ModelSubjectType,
  OutputAspectRatioId,
  PresetId,
  ProductCategoryId,
  PromptDirectorState,
  PromptLanguage,
  ReferenceTypeId,
  TargetModelId,
} from '../../types/prompt';

export function isPickerFieldDisabled(state: PromptDirectorState, key: CustomFieldKey): boolean {
  const isModelKey = key.startsWith('model') || key.startsWith('animal');
  if (state.mode === 'still' && (key === 'attitude' || isModelKey)) {
    return true;
  }
  if (
    state.modelReference &&
    (key === 'modelSex' ||
      key === 'modelEthnicity' ||
      key === 'modelBodyType' ||
      key === 'modelAge' ||
      key === 'modelHeight' ||
      key === 'modelTattoos' ||
      key === 'modelFacialHair')
  ) {
    return true;
  }
  if (key === 'modelFacialHair' && state.modelSex === 'feminino') {
    return true;
  }
  if (state.angleVertical === 'vista-topo' && (key === 'angleHorizontal' || key === 'angleRoll')) {
    return true;
  }
  if (
    state.angleHorizontal === 'ponto-de-vista-pov' &&
    (key === 'angleVertical' || key === 'angleRoll' || POV_HIDDEN_MODEL_FIELDS.includes(key))
  ) {
    return true;
  }
  return false;
}

export function isFieldSelected(state: PromptDirectorState, key: CustomFieldKey): boolean {
  if (isPickerFieldDisabled(state, key)) {
    return false;
  }
  if (key === 'modelAccessories') {
    return state.modelAccessories.length > 0 || state.explicitOutros.includes(key);
  }
  const val = state[key] as string;
  if (val !== 'outro' && val !== 'livre') return true;
  if (val === 'outro') {
    const custom = (state.customValues[key] ?? '').trim();
    return custom.length > 0 || state.explicitOutros.includes(key);
  }
  return false;
}

export interface PresetOverwriteItem {
  key: CustomFieldKey;
  fieldLabel: string;
  currentLabel: string;
  nextLabel: string;
}

/**
 * Returns pre-selected parameters that would actually change when applying a preset.
 * Unselected fields ('livre') and fields already matching the preset are excluded.
 */
export function getPresetOverwrites(
  state: PromptDirectorState,
  presetId: PresetId
): PresetOverwriteItem[] {
  const preset = findPreset(presetId);
  if (!preset) return [];

  const keys = Object.keys(preset.values) as Array<keyof typeof preset.values>;
  const overwrites: PresetOverwriteItem[] = [];

  for (const key of keys) {
    if (!isFieldSelected(state, key)) continue;
    const currentValue = state[key];
    const nextValue = preset.values[key];
    if (currentValue === nextValue) continue;

    const fieldConfig = ALL_PICKER_FIELDS.find((f) => f.key === key);
    const fieldLabel = fieldConfig?.label ?? key;
    const currentLabel =
      currentValue === 'outro'
        ? state.customValues[key]?.trim() || 'Outro'
        : fieldConfig
          ? findOption(fieldConfig.options, currentValue).label
          : String(currentValue);
    const nextLabel = fieldConfig
      ? findOption(fieldConfig.options, nextValue).label
      : String(nextValue);

    overwrites.push({ key, fieldLabel, currentLabel, nextLabel });
  }

  return overwrites;
}

export interface ConflictItem {
  key: CustomFieldKey;
  fieldLabel: string;
  valueLabel: string;
}

export interface PendingConflict {
  optionLabel: string;
  conflicts: ConflictItem[];
  nextState: PromptDirectorState;
}

function getFieldDisplayValue(state: PromptDirectorState, key: CustomFieldKey): string {
  const field = ALL_PICKER_FIELDS.find((f) => f.key === key);
  const val = state[key] as string;
  if (val === 'outro') {
    const custom = (state.customValues[key] ?? '').trim();
    return custom || 'Outro';
  }
  if (!field) return val;
  const opt = findOption(field.options, val);
  return opt.shortLabel ?? opt.label;
}

function findInvalidatedConflicts(
  prev: PromptDirectorState,
  next: PromptDirectorState
): ConflictItem[] {
  const items: ConflictItem[] = [];
  for (const field of ALL_PICKER_FIELDS) {
    if (isFieldSelected(prev, field.key) && isPickerFieldDisabled(next, field.key)) {
      items.push({
        key: field.key,
        fieldLabel: field.label,
        valueLabel: getFieldDisplayValue(prev, field.key),
      });
    }
  }
  return items;
}

function clearConflictKeys(
  state: PromptDirectorState,
  conflicts: readonly ConflictItem[]
): PromptDirectorState {
  if (conflicts.length === 0) return state;
  const keySet = new Set<CustomFieldKey>(conflicts.map((c) => c.key));
  const nextCustom = { ...state.customValues };
  for (const key of keySet) {
    delete nextCustom[key];
  }
  const cleared: PromptDirectorState = {
    ...state,
    customValues: nextCustom,
    explicitOutros: state.explicitOutros.filter((k) => !keySet.has(k)),
  };
  for (const key of keySet) {
    (cleared as unknown as Record<string, unknown>)[key] = 'outro';
  }
  return cleared;
}

export function usePromptDirector() {
  const [state, setState] = useState<PromptDirectorState>(() => loadDraftState());
  const [pendingConflict, setPendingConflict] = useState<PendingConflict | null>(null);

  useEffect(() => {
    saveDraftState(state);
  }, [state]);

  const setIncludeProduct = useCallback((includeProduct: boolean) => {
    setState((prev) => ({ ...prev, includeProduct }));
  }, []);

  const setBrandName = useCallback((brandName: string) => {
    setState((prev) => ({ ...prev, brandName }));
  }, []);

  const setCategory = useCallback((category: ProductCategoryId) => {
    setState((prev) => ({ ...prev, category }));
  }, []);

  const setProductDescription = useCallback((productDescription: string) => {
    setState((prev) => ({ ...prev, productDescription }));
  }, []);

  const toggleReference = useCallback((refId: ReferenceTypeId) => {
    setState((prev) => {
      const exists = prev.references.includes(refId);
      if (!exists && prev.references.length >= MAX_REFERENCES) {
        return prev;
      }
      const references = exists
        ? prev.references.filter((id) => id !== refId)
        : [...prev.references, refId];
      return { ...prev, references };
    });
  }, []);

  const setModelReference = useCallback(
    (modelReference: boolean) => {
      const nextState: PromptDirectorState = { ...state, modelReference };
      if (modelReference) {
        const conflicts = findInvalidatedConflicts(state, nextState);
        if (conflicts.length > 0) {
          setPendingConflict({
            optionLabel: 'Ref. de Modelo / Pessoa',
            conflicts,
            nextState: clearConflictKeys(nextState, conflicts),
          });
          return;
        }
      }
      setState(nextState);
    },
    [state]
  );

  const setModelSubjectType = useCallback((modelSubjectType: ModelSubjectType) => {
    setState((prev) => ({
      ...prev,
      modelSubjectType,
      mode: prev.mode === 'still' ? 'com-modelo' : prev.mode,
    }));
  }, []);

  const setLanguage = useCallback((language: PromptLanguage) => {
    setState((prev) => ({ ...prev, language }));
  }, []);

  const setTargetModel = useCallback((targetModel: TargetModelId) => {
    setState((prev) => ({ ...prev, targetModel }));
  }, []);

  const setAntiAiLock = useCallback((antiAiLock: boolean) => {
    setState((prev) => ({ ...prev, antiAiLock }));
  }, []);

  const setOutputAspectRatio = useCallback((outputAspectRatio: OutputAspectRatioId) => {
    setState((prev) => ({ ...prev, outputAspectRatio }));
  }, []);

  const resetGeneralSettings = useCallback(() => {
    setState((prev) => ({
      ...prev,
      antiAiLock: DEFAULT_STATE.antiAiLock,
      outputAspectRatio: DEFAULT_STATE.outputAspectRatio,
      modelReference: DEFAULT_STATE.modelReference,
    }));
  }, []);

  const resetProductSettings = useCallback(() => {
    setState((prev) => ({
      ...prev,
      includeProduct: DEFAULT_STATE.includeProduct,
      brandName: DEFAULT_STATE.brandName,
      category: DEFAULT_STATE.category,
      productDescription: DEFAULT_STATE.productDescription,
      references: [...DEFAULT_STATE.references],
    }));
  }, []);

  const clearParam = useCallback((key: CustomFieldKey, value?: string) => {
    setState((prev) => {
      if (key === 'modelAccessories') {
        const nextAcc = value ? prev.modelAccessories.filter((id) => id !== value) : [];
        const nextCustom = { ...prev.customValues };
        if (!nextAcc.includes('outro')) {
          delete nextCustom[key];
        }
        return {
          ...prev,
          modelAccessories: nextAcc,
          customValues: nextCustom,
          explicitOutros: nextAcc.includes('outro')
            ? prev.explicitOutros
            : prev.explicitOutros.filter((k) => k !== key),
        };
      }
      const nextCustom = { ...prev.customValues };
      delete nextCustom[key];
      const next: PromptDirectorState = {
        ...prev,
        [key]: 'outro',
        customValues: nextCustom,
        explicitOutros: prev.explicitOutros.filter((k) => k !== key),
      };
      if (!key.startsWith('model')) {
        next.activePreset = detectMatchingPreset(next);
      }
      return next;
    });
  }, []);

  const selectOption = useCallback(
    (key: CustomFieldKey, value: string) => {
      if (isPickerFieldDisabled(state, key)) return;

      if (key === 'modelAccessories') {
        const accId = value as PromptDirectorState['modelAccessories'][number];
        const exists = state.modelAccessories.includes(accId);
        const nextAcc = exists
          ? state.modelAccessories.filter((id) => id !== accId)
          : [...state.modelAccessories, accId];
        const nextCustom = { ...state.customValues };
        const nextExplicit: CustomFieldKey[] = state.explicitOutros.filter((k) => k !== key);
        if (!nextAcc.includes('outro')) {
          delete nextCustom[key];
        } else if (!(nextCustom[key] ?? '').trim()) {
          nextExplicit.push(key);
        }
        setState({
          ...state,
          modelAccessories: nextAcc,
          customValues: nextCustom,
          explicitOutros: nextExplicit,
        });
        return;
      }

      const current = state[key] as string;
      const selected = isFieldSelected(state, key);

      if (current === value && selected) {
        const nextCustom = { ...state.customValues };
        delete nextCustom[key];
        const cleared: PromptDirectorState = {
          ...state,
          [key]: 'outro',
          customValues: nextCustom,
          explicitOutros: state.explicitOutros.filter((k) => k !== key),
        };
        if (!key.startsWith('model') && !key.startsWith('animal')) {
          cleared.activePreset = detectMatchingPreset(cleared);
        }
        setState(cleared);
        return;
      }

      const nextCustom = { ...state.customValues };
      let nextExplicit = state.explicitOutros.filter((k) => k !== key);

      if (value === 'outro') {
        const trimmed = (nextCustom[key] ?? '').trim();
        if (!trimmed) {
          nextExplicit = [...nextExplicit, key];
        }
      } else {
        delete nextCustom[key];
      }

      const next: PromptDirectorState = {
        ...state,
        [key]: value,
        customValues: nextCustom,
        explicitOutros: nextExplicit,
      };
      if (!key.startsWith('model') && !key.startsWith('animal')) {
        next.activePreset = detectMatchingPreset(next);
      }

      const conflicts = findInvalidatedConflicts(state, next);
      if (conflicts.length > 0) {
        const field = ALL_PICKER_FIELDS.find((f) => f.key === key);
        const opt = field ? findOption(field.options, value) : undefined;
        setPendingConflict({
          optionLabel: opt?.label ?? value,
          conflicts,
          nextState: clearConflictKeys(next, conflicts),
        });
        return;
      }

      setState(next);
    },
    [state]
  );

  const confirmPendingConflict = useCallback(() => {
    if (!pendingConflict) return;
    setState(pendingConflict.nextState);
    setPendingConflict(null);
  }, [pendingConflict]);

  const cancelPendingConflict = useCallback(() => {
    setPendingConflict(null);
  }, []);

  const setCustomValue = useCallback((key: CustomFieldKey, value: string) => {
    setState((prev) => {
      const nextCustom = { ...prev.customValues };
      if (value.trim().length > 0) {
        nextCustom[key] = value;
      } else {
        delete nextCustom[key];
      }
      const nextExplicit =
        prev[key] === 'outro' && !prev.explicitOutros.includes(key)
          ? [...prev.explicitOutros, key]
          : prev.explicitOutros;

      return {
        ...prev,
        customValues: nextCustom,
        explicitOutros: nextExplicit,
      };
    });
  }, []);

  const applyPreset = useCallback((presetId: PresetId) => {
    const preset = findPreset(presetId);
    if (!preset) return;
    setState((prev) => ({
      ...prev,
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
    }));
  }, []);

  const randomizeDirection = useCallback(() => {
    setState((prev) => randomizeBoldDirection(prev));
  }, []);

  const randomizeModel = useCallback(() => {
    setState((prev) => randomizeModelAppearance(prev));
  }, []);

  const loadState = useCallback((nextState: PromptDirectorState) => {
    setState({ ...nextState });
  }, []);

  const clearSelections = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      includeProduct: prev.includeProduct,
      brandName: prev.brandName,
      category: prev.category,
      productDescription: prev.productDescription,
      references: [...prev.references],
      modelReference: prev.modelReference,
      modelAccessories: [...DEFAULT_STATE.modelAccessories],
      antiAiLock: prev.antiAiLock,
      outputAspectRatio: prev.outputAspectRatio,
      language: prev.language,
      targetModel: prev.targetModel,
      customValues: {},
      explicitOutros: [],
    }));
  }, []);

  const resetAll = useCallback(() => {
    setState({
      ...DEFAULT_STATE,
      references: [...DEFAULT_STATE.references],
      customValues: {},
      explicitOutros: [],
    });
  }, []);

  return {
    state,
    setIncludeProduct,
    setBrandName,
    setCategory,
    setProductDescription,
    toggleReference,
    setModelReference,
    setLanguage,
    setModelSubjectType,
    setTargetModel,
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
    resetAll,
    pendingConflict,
    confirmPendingConflict,
    cancelPendingConflict,
  };
}
