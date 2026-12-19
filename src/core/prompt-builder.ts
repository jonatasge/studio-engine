import {
  ANGLE_HORIZONTAL_OPTIONS,
  ANGLE_ROLL_OPTIONS,
  ANGLE_VERTICAL_OPTIONS,
  ANIMAL_POSE_OPTIONS,
  ANIMAL_SPECIES_OPTIONS,
  ATTITUDE_OPTIONS,
  CAMERA_EFFECT_OPTIONS,
  FILM_OPTIONS,
  FORMAT_OPTIONS,
  FRAMING_OPTIONS,
  LENS_OPTIONS,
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
  PRODUCT_CATEGORIES,
  SCENARIO_OPTIONS,
  WEATHER_OPTIONS,
  findOption,
  findPreset,
} from './catalog';
import { evaluateStateConflicts } from './compatibility';
import { getPromptLocale } from './prompts';
import type { PromptLocale } from './prompts';
import type {
  AngleHorizontalId,
  AngleRollId,
  AngleVerticalId,
  AttitudeId,
  CameraEffectId,
  CustomFieldKey,
  FormatId,
  FramingCompositionId,
  LensId,
  LightingId,
  PromptDirectorState,
  PromptLanguage,
  ScenarioId,
  ShootingModeId,
} from '../types/prompt';

function localeForFlag(isEn: boolean): PromptLocale {
  return getPromptLocale(isEn ? 'en' : 'pt');
}

export function resolveFormatPrompt(
  format: FormatId,
  mode: ShootingModeId,
  isEn: boolean,
  includeProduct = true
): string {
  const locale = localeForFlag(isEn);
  if (!includeProduct) {
    const noProd = locale.noProductOverrides.format[format];
    if (noProd) return noProd;
  }
  if (mode === 'still') {
    const override = locale.stillOverrides.format[format];
    if (override) return override;
  }
  return locale.options.format[format] ?? '';
}

export function resolveAnglePrompt(
  angleVertical: AngleVerticalId,
  angleHorizontal: AngleHorizontalId,
  angleRoll: AngleRollId,
  mode: ShootingModeId,
  isEn: boolean,
  includeProduct = true
): string {
  const locale = localeForFlag(isEn);
  const verticalText =
    (!includeProduct ? locale.noProductOverrides.angleVertical[angleVertical] : undefined) ??
    (mode === 'still' ? locale.stillOverrides.angleVertical[angleVertical] : undefined) ??
    locale.options.angleVertical[angleVertical];

  // 90° overhead has no horizon to tilt and no front/side/back yaw
  if (angleVertical === 'vista-topo') {
    return verticalText;
  }

  // First-person POV is exclusive and ignores vertical/roll axes
  if (angleHorizontal === 'ponto-de-vista-pov') {
    return (
      (!includeProduct ? locale.noProductOverrides.angleHorizontal[angleHorizontal] : undefined) ??
      (mode === 'still' ? locale.stillOverrides.angleHorizontal[angleHorizontal] : undefined) ??
      locale.options.angleHorizontal[angleHorizontal]
    );
  }

  const parts: string[] = [verticalText];

  if (angleHorizontal !== 'frontal') {
    const horizText =
      (!includeProduct ? locale.noProductOverrides.angleHorizontal[angleHorizontal] : undefined) ??
      (mode === 'still' ? locale.stillOverrides.angleHorizontal[angleHorizontal] : undefined) ??
      locale.options.angleHorizontal[angleHorizontal];
    parts.push(horizText);
  }

  if (angleRoll !== 'reto') {
    parts.push(locale.options.angleRoll[angleRoll]);
  } else if (angleVertical === 'nivel-olhos' && angleHorizontal === 'frontal') {
    parts.push(locale.options.angleRoll[angleRoll]);
  }

  return parts.join(', ');
}

export function resolveFramingPrompt(
  framing: FramingCompositionId,
  mode: ShootingModeId,
  isEn: boolean,
  includeProduct = true
): string {
  const locale = localeForFlag(isEn);
  if (!includeProduct) {
    const noProd = locale.noProductOverrides.framing[framing];
    if (noProd) return noProd;
  }
  if (mode === 'still') {
    const override = locale.stillOverrides.framing[framing];
    if (override) return override;
  }
  return locale.options.framing[framing];
}

export function resolveCameraEffectPrompt(
  cameraEffect: CameraEffectId,
  mode: ShootingModeId,
  isEn: boolean,
  scenario?: ScenarioId,
  lighting?: LightingId,
  includeProduct = true
): string {
  const locale = localeForFlag(isEn);

  if (!includeProduct) {
    const noProd = locale.noProductOverrides.cameraEffect[cameraEffect];
    if (noProd) return noProd;
  }

  if (
    cameraEffect === 'longa-exposicao-fluxo' &&
    mode === 'com-modelo' &&
    (scenario === 'elevador-inox' || scenario === 'interior-carro' || scenario === 'estudio-cru')
  ) {
    if (scenario === 'interior-carro') {
      return locale.contextual.cameraEffect.longExposureCar;
    }
    if (scenario === 'elevador-inox') {
      return locale.contextual.cameraEffect.longExposureElevator;
    }
    return locale.contextual.cameraEffect.longExposureStudio;
  }

  if (cameraEffect === 'shutter-drag-flash' && lighting === 'sol-brutal') {
    return locale.contextual.cameraEffect.shutterDragBrutalSun;
  }

  if (mode === 'still') {
    const override = locale.stillOverrides.cameraEffect[cameraEffect];
    if (override) return override;
  }
  return locale.options.cameraEffect[cameraEffect];
}

const DEFAULT_LENS_APERTURE: Partial<Record<LensId, string>> = {
  '35mm-editorial': 'f/4',
  '50mm-anamorfica': 'f/2.8',
  '85mm-retrato': 'f/5.6',
  'macro-detalhes': 'f/8',
};

export function resolveLensPrompt(
  lens: LensId,
  cameraEffect: CameraEffectId,
  framing: FramingCompositionId,
  isEn: boolean,
  includeProduct = true
): string {
  const locale = localeForFlag(isEn);

  if (lens === 'macro-detalhes' && (framing === 'plano-aberto' || framing === 'corpo-inteiro')) {
    const fStop = cameraEffect === 'natural' ? locale.contextual.lens.atF8 : '';
    return locale.contextual.lens.macroWideFrame(fStop);
  }

  const base =
    (!includeProduct ? locale.noProductOverrides.lens[lens] : undefined) ??
    locale.options.lens[lens];
  const aperture = cameraEffect === 'natural' ? DEFAULT_LENS_APERTURE[lens] : undefined;
  if (!aperture) return base;

  return `${base} (${aperture})`;
}

export function resolveAttitudePrompt(
  attitude: AttitudeId,
  _angleHorizontal: AngleHorizontalId,
  _framing: FramingCompositionId,
  isEn: boolean,
  includeProduct = true
): string {
  const locale = localeForFlag(isEn);

  if (!includeProduct) {
    const noProd = locale.noProductOverrides.attitude[attitude];
    if (noProd) return noProd;
  }

  return locale.options.attitude[attitude];
}

function cleanText(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

function isFieldActive(key: CustomFieldKey, id: string, state: PromptDirectorState): boolean {
  if (id !== 'outro' && id !== 'livre') return true;
  if (id === 'outro') {
    return (
      cleanText(state.customValues[key] ?? '').length > 0 || state.explicitOutros.includes(key)
    );
  }
  return false;
}

function resolveCustomOrFree(
  key: CustomFieldKey,
  id: string,
  state: PromptDirectorState,
  fallbackText: string,
  tracker: { hasEmptyOutro: boolean },
  locale: PromptLocale
): string {
  if (id === 'outro') {
    const custom = cleanText(state.customValues[key] ?? '');
    if (custom) return custom;
    tracker.hasEmptyOutro = true;
    if (state.targetModel === 'gemini-nano-banana') {
      return locale.templates.outro.geminiPlaceholder;
    }
    return locale.templates.outro.genericPlaceholder;
  }
  return fallbackText;
}

/**
 * Resolves Scenario + Lighting together so contrasting/unusual combinations
 * become concrete, physically coherent scenes instead of contradictory generic strings
 * (e.g. wet asphalt + midday sun never prints "at night" alongside "midday sun").
 */
function resolveScenarioForLighting(
  scenario: ScenarioId,
  lighting: LightingId,
  locale: PromptLocale
): string {
  const s = locale.contextual.scenarioForLighting;

  if (scenario === 'asfalto-molhado-noite' && lighting === 'sol-brutal') {
    return s.wetAsphaltBrutalSun;
  }
  if (scenario === 'ceu-azul-chapado' && lighting === 'luz-mista-noturna') {
    return s.mutedSkyNightMixed;
  }
  if (scenario === 'interior-carro' && lighting === 'sol-brutal') {
    return s.carInteriorBrutalSun;
  }
  if (scenario === 'interior-carro' && lighting === 'luz-mista-noturna') {
    return s.carInteriorNightMixed;
  }
  if (scenario === 'elevador-inox' && lighting === 'sol-brutal') {
    return s.elevatorBrutalSun;
  }
  if (scenario === 'estudio-cru' && lighting === 'sol-brutal') {
    return s.rawStudioBrutalSun;
  }
  if (scenario === 'estudio-cru' && lighting === 'luz-mista-noturna') {
    return s.rawStudioNightMixed;
  }
  if (scenario === 'asfalto-molhado-noite' && lighting === 'estudio-negative-fill') {
    return s.wetAsphaltNegativeFill;
  }
  if (scenario === 'ceu-azul-chapado' && lighting === 'contraluz-dramatica') {
    return s.mutedSkyBacklight;
  }

  return locale.options.scenario[scenario];
}

function buildFidelityLock(state: PromptDirectorState, locale: PromptLocale): string {
  const isGemini = state.targetModel === 'gemini-nano-banana';
  const refLabels = state.references.map((id) => locale.references[id]).filter(Boolean);

  if (isGemini) {
    const refsPart =
      refLabels.length > 0
        ? locale.templates.fidelity.geminiWithRefs(refLabels.join(', '))
        : locale.templates.fidelity.geminiNoRefs;
    return locale.templates.fidelity.geminiFull(refsPart);
  }

  const refsPart =
    refLabels.length > 0 ? locale.templates.fidelity.genericWithRefs(refLabels.join(', ')) : '';
  return locale.templates.fidelity.genericFull(refsPart);
}

function hasActiveHumanModel(state: PromptDirectorState): boolean {
  return (
    isFieldActive('modelSex', state.modelSex, state) ||
    isFieldActive('modelEthnicity', state.modelEthnicity, state) ||
    isFieldActive('modelBodyType', state.modelBodyType, state) ||
    isFieldActive('modelAge', state.modelAge, state) ||
    isFieldActive('modelHeight', state.modelHeight, state) ||
    isFieldActive('modelTattoos', state.modelTattoos, state) ||
    isFieldActive('modelFacialHair', state.modelFacialHair, state) ||
    isFieldActive('modelMakeup', state.modelMakeup, state) ||
    state.modelAccessories.length > 0 ||
    isFieldActive('modelHairColor', state.modelHairColor, state) ||
    isFieldActive('modelHairCut', state.modelHairCut, state) ||
    isFieldActive('modelHairLength', state.modelHairLength, state) ||
    isFieldActive('modelOutfitStyle', state.modelOutfitStyle, state) ||
    isFieldActive('modelPose', state.modelPose, state) ||
    isFieldActive('modelHands', state.modelHands, state) ||
    isFieldActive('modelGaze', state.modelGaze, state)
  );
}

function hasActiveAnimalModel(state: PromptDirectorState): boolean {
  return (
    isFieldActive('animalSpecies', state.animalSpecies, state) ||
    isFieldActive('animalPose', state.animalPose, state)
  );
}

function isAnimalOnlySubject(state: PromptDirectorState): boolean {
  const hasAnimal = hasActiveAnimalModel(state);
  const hasHuman = hasActiveHumanModel(state);
  if (hasAnimal && !hasHuman) return true;
  if (!hasAnimal && !hasHuman) return state.modelSubjectType === 'animal';
  return false;
}

function buildSubjectBlock(state: PromptDirectorState, locale: PromptLocale): string {
  if (!state.includeProduct) {
    let baseLine: string;
    if (state.mode === 'com-modelo') {
      baseLine = isAnimalOnlySubject(state)
        ? locale.templates.subject.baseAnimalLine
        : locale.templates.subject.baseModelLine;
    } else if (state.mode === 'still') {
      baseLine = locale.templates.subject.baseStillLine;
    } else {
      baseLine = locale.templates.subject.baseOpenLine;
    }
    if (state.modelReference && state.mode !== 'still') {
      return `${baseLine}\n${locale.templates.subject.modelReferenceLine}`;
    }
    return baseLine;
  }

  const grounding = locale.categoryGrounding[state.category];
  const brand = cleanText(state.brandName);
  const description = cleanText(state.productDescription);

  const groundingText = state.mode === 'com-modelo' ? grounding.withModel : grounding.still;

  const metaParts: string[] = [];
  if (brand) {
    metaParts.push(locale.templates.subject.brandPrefix(brand));
  }
  metaParts.push(locale.templates.subject.categoryPrefix(locale.categories[state.category]));

  const lines: string[] = [locale.templates.subject.header(metaParts.join(' | '))];
  if (description) {
    lines.push(locale.templates.subject.buildLine(description));
  }
  lines.push(locale.templates.subject.groundingLine(groundingText));
  if (state.modelReference && state.mode !== 'still') {
    lines.push(locale.templates.subject.modelReferenceLine);
  }

  return lines.join('\n');
}

function resolveModelAppearanceLines(
  state: PromptDirectorState,
  tracker: { hasEmptyOutro: boolean },
  locale: PromptLocale
): string[] {
  if (state.mode === 'still') {
    return [];
  }

  const pick = <T extends string>(
    key: CustomFieldKey,
    dict: Partial<Record<T, string>>,
    id: T
  ): string => {
    if (!isFieldActive(key, id, state)) return '';
    if (id === 'outro') {
      return resolveCustomOrFree(key, id, state, '', tracker, locale);
    }
    return dict[id] ?? '';
  };

  const result: string[] = [];

  const hairParts = [
    pick('modelHairColor', locale.options.modelHairColor, state.modelHairColor),
    pick('modelHairCut', locale.options.modelHairCut, state.modelHairCut),
    pick('modelHairLength', locale.options.modelHairLength, state.modelHairLength),
  ].filter(Boolean);

  const accessoriesText =
    state.modelAccessories.length > 0
      ? state.modelAccessories
          .map((id) =>
            id === 'outro'
              ? resolveCustomOrFree('modelAccessories', 'outro', state, '', tracker, locale)
              : (locale.options.modelAccessories[id] ?? '')
          )
          .filter(Boolean)
          .join(', ')
      : '';

  const modelParts = [
    ...(state.modelReference
      ? []
      : [
          pick('modelSex', locale.options.modelSex, state.modelSex),
          pick('modelEthnicity', locale.options.modelEthnicity, state.modelEthnicity),
          pick('modelAge', locale.options.modelAge, state.modelAge),
          pick('modelHeight', locale.options.modelHeight, state.modelHeight),
          pick('modelBodyType', locale.options.modelBodyType, state.modelBodyType),
          pick('modelFacialHair', locale.options.modelFacialHair, state.modelFacialHair),
          pick('modelTattoos', locale.options.modelTattoos, state.modelTattoos),
        ]),
    hairParts.length > 0 ? hairParts.join(', ') : '',
    pick('modelMakeup', locale.options.modelMakeup, state.modelMakeup),
    pick('modelOutfitStyle', locale.options.modelOutfitStyle, state.modelOutfitStyle),
    accessoriesText,
    pick('modelPose', locale.options.modelPose, state.modelPose),
    pick('modelHands', locale.options.modelHands, state.modelHands),
    pick('modelGaze', locale.options.modelGaze, state.modelGaze),
  ].filter(Boolean);

  if (modelParts.length > 0) {
    result.push(locale.templates.subject.modelPrefix(modelParts.join(', ')));
  }

  const animalParts = [
    pick('animalSpecies', locale.options.animalSpecies, state.animalSpecies),
    pick('animalPose', locale.options.animalPose, state.animalPose),
  ].filter(Boolean);

  if (animalParts.length > 0) {
    result.push(locale.templates.subject.animalPrefix(animalParts.join(', ')));
  }

  return result;
}

function buildDirectionBlock(state: PromptDirectorState, locale: PromptLocale): string {
  const isEn = state.language === 'en';
  const tracker = { hasEmptyOutro: false };
  const preset = findPreset(state.activePreset);

  const formatActive = isFieldActive('format', state.format, state);
  const modeActive = isFieldActive('mode', state.mode, state);
  const scenarioActive = isFieldActive('scenario', state.scenario, state);
  const weatherActive = isFieldActive('weather', state.weather, state);
  const lightingActive = isFieldActive('lighting', state.lighting, state);
  const lensActive = isFieldActive('lens', state.lens, state);
  const cameraEffectActive =
    state.cameraEffect !== 'natural' && isFieldActive('cameraEffect', state.cameraEffect, state);
  const angleVActive = isFieldActive('angleVertical', state.angleVertical, state);
  const angleHActive =
    state.angleVertical !== 'vista-topo' &&
    state.angleHorizontal !== 'frontal' &&
    isFieldActive('angleHorizontal', state.angleHorizontal, state);
  const angleRActive =
    state.angleVertical !== 'vista-topo' &&
    state.angleRoll !== 'reto' &&
    isFieldActive('angleRoll', state.angleRoll, state);
  const framingActive = isFieldActive('framing', state.framing, state);
  const filmActive = isFieldActive('film', state.film, state);
  const attitudeActive = state.mode !== 'still' && isFieldActive('attitude', state.attitude, state);

  const formatText = formatActive
    ? resolveCustomOrFree(
        'format',
        state.format,
        state,
        resolveFormatPrompt(state.format, state.mode, isEn, state.includeProduct),
        tracker,
        locale
      )
    : '';
  const modeFallback =
    (!state.includeProduct ? locale.noProductOverrides.mode[state.mode] : undefined) ??
    locale.options.mode[state.mode];
  const modeText = modeActive
    ? resolveCustomOrFree('mode', state.mode, state, modeFallback, tracker, locale)
    : '';
  const scenarioText = scenarioActive
    ? resolveCustomOrFree(
        'scenario',
        state.scenario,
        state,
        resolveScenarioForLighting(state.scenario, state.lighting, locale),
        tracker,
        locale
      )
    : '';
  const weatherText = weatherActive
    ? resolveCustomOrFree(
        'weather',
        state.weather,
        state,
        locale.options.weather[state.weather],
        tracker,
        locale
      )
    : '';
  const lightingFallback =
    (!state.includeProduct ? locale.noProductOverrides.lighting[state.lighting] : undefined) ??
    locale.options.lighting[state.lighting];
  const lightingText = lightingActive
    ? resolveCustomOrFree('lighting', state.lighting, state, lightingFallback, tracker, locale)
    : '';
  const lensText = lensActive
    ? resolveCustomOrFree(
        'lens',
        state.lens,
        state,
        resolveLensPrompt(
          state.lens,
          state.cameraEffect,
          state.framing,
          isEn,
          state.includeProduct
        ),
        tracker,
        locale
      )
    : '';
  const cameraEffectText = cameraEffectActive
    ? resolveCustomOrFree(
        'cameraEffect',
        state.cameraEffect,
        state,
        resolveCameraEffectPrompt(
          state.cameraEffect,
          state.mode,
          isEn,
          state.scenario,
          state.lighting,
          state.includeProduct
        ),
        tracker,
        locale
      )
    : '';

  const angleParts: string[] = [];
  if (angleVActive) {
    if (state.angleVertical === 'outro') {
      angleParts.push(
        resolveCustomOrFree('angleVertical', state.angleVertical, state, '', tracker, locale)
      );
    } else {
      angleParts.push(
        resolveAnglePrompt(
          state.angleVertical,
          'frontal',
          'reto',
          state.mode,
          isEn,
          state.includeProduct
        )
      );
    }
  }
  if (angleHActive) {
    if (state.angleHorizontal === 'outro') {
      angleParts.push(
        resolveCustomOrFree('angleHorizontal', state.angleHorizontal, state, '', tracker, locale)
      );
    } else {
      const hOverride =
        (!state.includeProduct
          ? locale.noProductOverrides.angleHorizontal[state.angleHorizontal]
          : undefined) ??
        (state.mode === 'still'
          ? locale.stillOverrides.angleHorizontal[state.angleHorizontal]
          : undefined);
      angleParts.push(hOverride ?? locale.options.angleHorizontal[state.angleHorizontal]);
    }
  }
  if (angleRActive) {
    if (state.angleRoll === 'outro') {
      angleParts.push(
        resolveCustomOrFree('angleRoll', state.angleRoll, state, '', tracker, locale)
      );
    } else {
      angleParts.push(locale.options.angleRoll[state.angleRoll]);
    }
  }
  const angleText = angleParts.join(', ');

  const framingText = framingActive
    ? resolveCustomOrFree(
        'framing',
        state.framing,
        state,
        resolveFramingPrompt(state.framing, state.mode, isEn, state.includeProduct),
        tracker,
        locale
      )
    : '';
  const filmText = filmActive
    ? resolveCustomOrFree(
        'film',
        state.film,
        state,
        locale.options.film[state.film],
        tracker,
        locale
      )
    : '';
  const attitudeText = attitudeActive
    ? resolveCustomOrFree(
        'attitude',
        state.attitude,
        state,
        resolveAttitudePrompt(
          state.attitude,
          state.angleHorizontal,
          state.framing,
          isEn,
          state.includeProduct
        ),
        tracker,
        locale
      )
    : '';
  const modelAppearanceLines = resolveModelAppearanceLines(state, tracker, locale);

  const lines: string[] = [];
  const headerParts = [formatText, modeText].filter(Boolean);
  const d = locale.templates.direction;

  lines.push(headerParts.length > 0 ? d.headerWithParts(headerParts.join('. ')) : d.headerOpen);
  if (scenarioText) lines.push(d.scenarioLine(scenarioText));
  if (weatherText) lines.push(d.weatherLine(weatherText));
  if (lightingText) lines.push(d.lightingLine(lightingText));
  if (lensText) {
    const presetDirective = preset ? locale.presets[preset.id] : undefined;
    lines.push(d.lensLine(lensText, presetDirective));
  }
  if (cameraEffectText) lines.push(d.cameraEffectLine(cameraEffectText));
  if (angleText) lines.push(d.angleLine(angleText));
  if (framingText) lines.push(d.framingLine(framingText));
  if (filmText) lines.push(d.filmLine(filmText));
  lines.push(...modelAppearanceLines);
  if (attitudeText) lines.push(d.attitudeLine(attitudeText));
  if (state.outputAspectRatio !== 'livre') {
    lines.push(d.outputAspectRatioLine(locale.templates.aspectRatios[state.outputAspectRatio]));
  }
  if (tracker.hasEmptyOutro && state.targetModel === 'gemini-nano-banana') {
    lines.push(d.geminiOutroAction);
  }
  if (state.targetModel === 'gemini-nano-banana') {
    lines.push(d.geminiOutputLine);
  }

  return lines.join('\n');
}

function buildAntiAiLock(state: PromptDirectorState, locale: PromptLocale): string {
  const isModel = state.mode === 'com-modelo';
  const isCleanDigital = state.film === 'medio-formato-cru';
  const tail = isCleanDigital
    ? locale.templates.antiAi.digitalTail
    : locale.templates.antiAi.filmTail;

  if (isModel) {
    return isAnimalOnlySubject(state)
      ? locale.templates.antiAi.withAnimal(tail)
      : locale.templates.antiAi.withModel(tail);
  }
  return locale.templates.antiAi.still(tail);
}

export function detectCombinationConflicts(state: PromptDirectorState): {
  warnings: string[];
  conflictingFields: Set<CustomFieldKey>;
} {
  return evaluateStateConflicts(state);
}

export function detectCombinationWarnings(state: PromptDirectorState): string[] {
  return detectCombinationConflicts(state).warnings;
}

export function getOptionPromptText(
  key: CustomFieldKey,
  value: string,
  language: PromptLanguage
): string {
  const locale = getPromptLocale(language);
  const dict = locale.options[key] as Record<string, string>;
  return dict[value] ?? '';
}

export function buildPrompt(state: PromptDirectorState): string {
  const locale = getPromptLocale(state.language);
  const sections: string[] = [];

  if (state.includeProduct) {
    sections.push(buildFidelityLock(state, locale));
  }

  if (state.antiAiLock) {
    sections.push(buildAntiAiLock(state, locale));
  }

  sections.push(buildSubjectBlock(state, locale));
  sections.push(buildDirectionBlock(state, locale));

  return sections.join('\n\n');
}

export function buildDirectionSummary(state: PromptDirectorState): string {
  const parts: string[] = [];
  const preset = findPreset(state.activePreset);
  if (preset) {
    parts.push(preset.label);
  } else {
    if (isFieldActive('format', state.format, state)) {
      const f = findOption(FORMAT_OPTIONS, state.format);
      parts.push(f.shortLabel ?? f.label);
    }
    if (isFieldActive('mode', state.mode, state)) {
      const m = findOption(MODE_OPTIONS, state.mode);
      parts.push(m.shortLabel ?? m.label);
    }
  }

  if (isFieldActive('scenario', state.scenario, state)) {
    const s = findOption(SCENARIO_OPTIONS, state.scenario);
    parts.push(s.shortLabel ?? s.label);
  }
  if (isFieldActive('weather', state.weather, state)) {
    const w = findOption(WEATHER_OPTIONS, state.weather);
    parts.push(w.shortLabel ?? w.label);
  }
  if (isFieldActive('lighting', state.lighting, state)) {
    const l = findOption(LIGHTING_OPTIONS, state.lighting);
    parts.push(l.shortLabel ?? l.label);
  }
  if (isFieldActive('lens', state.lens, state)) {
    const ln = findOption(LENS_OPTIONS, state.lens);
    parts.push(ln.shortLabel ?? ln.label);
  }
  if (
    state.cameraEffect !== 'natural' &&
    isFieldActive('cameraEffect', state.cameraEffect, state)
  ) {
    const ce = findOption(CAMERA_EFFECT_OPTIONS, state.cameraEffect);
    parts.push(ce.shortLabel ?? ce.label);
  }
  if (isFieldActive('angleVertical', state.angleVertical, state)) {
    const av = findOption(ANGLE_VERTICAL_OPTIONS, state.angleVertical);
    parts.push(av.shortLabel ?? av.label);
  }
  if (
    state.angleVertical !== 'vista-topo' &&
    state.angleHorizontal !== 'frontal' &&
    isFieldActive('angleHorizontal', state.angleHorizontal, state)
  ) {
    const ah = findOption(ANGLE_HORIZONTAL_OPTIONS, state.angleHorizontal);
    parts.push(ah.shortLabel ?? ah.label);
  }
  if (
    state.angleVertical !== 'vista-topo' &&
    state.angleRoll !== 'reto' &&
    isFieldActive('angleRoll', state.angleRoll, state)
  ) {
    const ar = findOption(ANGLE_ROLL_OPTIONS, state.angleRoll);
    parts.push(ar.shortLabel ?? ar.label);
  }
  if (isFieldActive('framing', state.framing, state)) {
    const fr = findOption(FRAMING_OPTIONS, state.framing);
    parts.push(fr.shortLabel ?? fr.label);
  }
  if (isFieldActive('film', state.film, state)) {
    const fm = findOption(FILM_OPTIONS, state.film);
    parts.push(fm.shortLabel ?? fm.label);
  }
  if (state.mode !== 'still' && isFieldActive('attitude', state.attitude, state)) {
    const at = findOption(ATTITUDE_OPTIONS, state.attitude);
    parts.push(at.shortLabel ?? at.label);
  }

  if (state.mode !== 'still') {
    if (!state.modelReference && isFieldActive('modelSex', state.modelSex, state)) {
      parts.push(findOption(MODEL_SEX_OPTIONS, state.modelSex).label);
    }
    if (!state.modelReference && isFieldActive('modelEthnicity', state.modelEthnicity, state)) {
      parts.push(findOption(MODEL_ETHNICITY_OPTIONS, state.modelEthnicity).label);
    }
    if (!state.modelReference && isFieldActive('modelBodyType', state.modelBodyType, state)) {
      const bt = findOption(MODEL_BODY_TYPE_OPTIONS, state.modelBodyType);
      parts.push(bt.shortLabel ?? bt.label);
    }
    if (!state.modelReference && isFieldActive('modelAge', state.modelAge, state)) {
      const ag = findOption(MODEL_AGE_OPTIONS, state.modelAge);
      parts.push(ag.shortLabel ?? ag.label);
    }
    if (!state.modelReference && isFieldActive('modelHeight', state.modelHeight, state)) {
      const ht = findOption(MODEL_HEIGHT_OPTIONS, state.modelHeight);
      parts.push(ht.shortLabel ?? ht.label);
    }
    if (!state.modelReference && isFieldActive('modelTattoos', state.modelTattoos, state)) {
      const tt = findOption(MODEL_TATTOO_OPTIONS, state.modelTattoos);
      parts.push(tt.shortLabel ?? tt.label);
    }
    if (!state.modelReference && isFieldActive('modelFacialHair', state.modelFacialHair, state)) {
      const fh = findOption(MODEL_FACIAL_HAIR_OPTIONS, state.modelFacialHair);
      parts.push(fh.shortLabel ?? fh.label);
    }
    if (isFieldActive('modelMakeup', state.modelMakeup, state)) {
      const mk = findOption(MODEL_MAKEUP_OPTIONS, state.modelMakeup);
      parts.push(mk.shortLabel ?? mk.label);
    }
    for (const accId of state.modelAccessories) {
      const acc = findOption(MODEL_ACCESSORY_OPTIONS, accId);
      parts.push(acc.shortLabel ?? acc.label);
    }
    if (isFieldActive('modelHairColor', state.modelHairColor, state)) {
      parts.push(findOption(MODEL_HAIR_COLOR_OPTIONS, state.modelHairColor).label);
    }
    if (isFieldActive('modelHairCut', state.modelHairCut, state)) {
      parts.push(findOption(MODEL_HAIR_CUT_OPTIONS, state.modelHairCut).label);
    }
    if (isFieldActive('modelHairLength', state.modelHairLength, state)) {
      parts.push(findOption(MODEL_HAIR_LENGTH_OPTIONS, state.modelHairLength).label);
    }
    if (isFieldActive('modelOutfitStyle', state.modelOutfitStyle, state)) {
      const o = findOption(MODEL_OUTFIT_STYLE_OPTIONS, state.modelOutfitStyle);
      parts.push(o.shortLabel ?? o.label);
    }
    if (isFieldActive('modelPose', state.modelPose, state)) {
      const p = findOption(MODEL_POSE_OPTIONS, state.modelPose);
      parts.push(p.shortLabel ?? p.label);
    }
    if (isFieldActive('modelHands', state.modelHands, state)) {
      const h = findOption(MODEL_HANDS_OPTIONS, state.modelHands);
      parts.push(h.shortLabel ?? h.label);
    }
    if (isFieldActive('modelGaze', state.modelGaze, state)) {
      const g = findOption(MODEL_GAZE_OPTIONS, state.modelGaze);
      parts.push(g.shortLabel ?? g.label);
    }
    if (isFieldActive('animalSpecies', state.animalSpecies, state)) {
      const s = findOption(ANIMAL_SPECIES_OPTIONS, state.animalSpecies);
      parts.push(s.shortLabel ?? s.label);
    }
    if (isFieldActive('animalPose', state.animalPose, state)) {
      const p = findOption(ANIMAL_POSE_OPTIONS, state.animalPose);
      parts.push(p.shortLabel ?? p.label);
    }
  }

  void PRODUCT_CATEGORIES;
  return parts.length > 0 ? parts.join(' · ') : 'Direção Livre (IA)';
}
