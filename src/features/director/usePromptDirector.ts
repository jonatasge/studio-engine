import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_STATE,
  MAX_REFERENCES,
  detectMatchingPreset,
  findPreset,
} from '../../core/catalog';
import {
  randomizeBoldDirection,
  randomizeModelAppearance,
} from '../../core/randomizer';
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
  if (state.references.includes('modelo-cenario') && isModelKey) {
    return true;
  }
  if (state.modelSubjectType === 'animal' && key.startsWith('model')) {
    return true;
  }
  if (state.modelSubjectType === 'pessoa' && key.startsWith('animal')) {
    return true;
  }
  if (
    state.angleVertical === 'vista-topo' &&
    (key === 'angleHorizontal' || key === 'angleRoll')
  ) {
    return true;
  }
  return false;
}

export function isFieldSelected(state: PromptDirectorState, key: CustomFieldKey): boolean {
  if (isPickerFieldDisabled(state, key)) {
    return false;
  }
  const val = state[key] as string;
  if (val !== 'outro' && val !== 'livre') return true;
  if (val === 'outro') {
    const custom = (state.customValues[key] ?? '').trim();
    return custom.length > 0 || state.explicitOutros.includes(key);
  }
  return false;
}

export function usePromptDirector() {
  const [state, setState] = useState<PromptDirectorState>(() => loadDraftState());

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

  const clearParam = useCallback((key: CustomFieldKey) => {
    setState((prev) => {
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

  const selectOption = useCallback((key: CustomFieldKey, value: string) => {
    setState((prev) => {
      if (isPickerFieldDisabled(prev, key)) return prev;

      const current = prev[key] as string;
      const selected = isFieldSelected(prev, key);

      if (current === value && selected) {
        const nextCustom = { ...prev.customValues };
        delete nextCustom[key];
        const cleared: PromptDirectorState = {
          ...prev,
          [key]: 'outro',
          customValues: nextCustom,
          explicitOutros: prev.explicitOutros.filter((k) => k !== key),
        };
        if (!key.startsWith('model')) {
          cleared.activePreset = detectMatchingPreset(cleared);
        }
        return cleared;
      }

      const nextCustom = { ...prev.customValues };
      let nextExplicit = prev.explicitOutros.filter((k) => k !== key);

      if (value === 'outro') {
        const trimmed = (nextCustom[key] ?? '').trim();
        if (!trimmed) {
          nextExplicit = [...nextExplicit, key];
        }
      } else {
        delete nextCustom[key];
      }

      const next: PromptDirectorState = {
        ...prev,
        [key]: value,
        customValues: nextCustom,
        explicitOutros: nextExplicit,
      };
      if (!key.startsWith('model')) {
        next.activePreset = detectMatchingPreset(next);
      }
      return next;
    });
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
  };
}
