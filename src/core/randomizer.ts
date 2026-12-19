import {
  isAngleVerticalAllowed,
  isAnimalPoseAllowed,
  isAnimalSpeciesAllowed,
  isAttitudeAllowed,
  isCameraEffectAllowed,
  isFramingAllowed,
  isHairLengthAllowed,
  isLightingAllowed,
  isModelGazeAllowed,
  isModelHandsAllowed,
  isModelPoseAllowed,
  isModelFacialHairAllowed,
  isOutfitStyleAllowed,
  isWeatherAllowed,
} from './compatibility';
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
  SCENARIO_OPTIONS,
  WEATHER_OPTIONS,
  detectMatchingPreset,
} from './catalog';
import type {
  AngleHorizontalId,
  AngleRollId,
  AngleVerticalId,
  AnimalPoseId,
  AnimalSpeciesId,
  AttitudeId,
  CameraEffectId,
  CatalogOption,
  CustomFieldKey,
  FilmStockId,
  FormatId,
  FramingCompositionId,
  LensId,
  LightingId,
  ModelAgeId,
  ModelHeightId,
  ModelBodyTypeId,
  ModelEthnicityId,
  ModelFacialHairId,
  ModelGazeId,
  ModelHairColorId,
  ModelHairCutId,
  ModelHairLengthId,
  ModelHandsId,
  ModelMakeupId,
  ModelOutfitStyleId,
  ModelPoseId,
  ModelSexId,
  ModelTattooId,
  PromptDirectorState,
  ScenarioId,
  ShootingModeId,
  WeatherId,
} from '../types/prompt';
import { MODE_OPTIONS } from './catalog';

export type RandomFn = () => number;

function isConcreteId(id: string): boolean {
  return id !== 'outro' && id !== 'livre';
}

function isSelectableId(id: string): boolean {
  return id !== 'livre';
}

function clearRolledCustomFields(
  state: PromptDirectorState,
  keys: readonly CustomFieldKey[]
): Pick<PromptDirectorState, 'explicitOutros' | 'customValues'> {
  const keySet = new Set<CustomFieldKey>(keys);
  const explicitOutros = state.explicitOutros.filter((k) => !keySet.has(k));
  const customValues = { ...state.customValues };
  for (const key of keys) {
    delete customValues[key];
  }
  return { explicitOutros, customValues };
}

function pickDifferent<T extends string>(
  options: readonly CatalogOption<T>[],
  previous: T,
  rng: RandomFn
): T {
  const selectable = options.filter((opt) => isSelectableId(opt.id));
  const candidates = selectable.filter((opt) => opt.id !== previous);
  const pool = candidates.length > 0 ? candidates : selectable.length > 0 ? selectable : options;
  const idx = Math.floor(rng() * pool.length);
  const clamped = Math.min(Math.max(idx, 0), pool.length - 1);
  return pool[clamped]!.id;
}

function pickFromIds<T extends string>(ids: readonly T[], previous: T, rng: RandomFn): T {
  const candidates = ids.filter((id) => id !== previous);
  const pool = candidates.length > 0 ? candidates : ids;
  const idx = Math.floor(rng() * pool.length);
  const clamped = Math.min(Math.max(idx, 0), pool.length - 1);
  return pool[clamped]!;
}

/**
 * Generates a genuinely bold, non-repetitive creative direction combination
 * using real Math.random() (injectable for tests), preserving the user's
 * product/brand/references/locks untouched.
 */
export function randomizeBoldDirection(
  current: PromptDirectorState,
  rng: RandomFn = Math.random
): PromptDirectorState {
  const nextMode: ShootingModeId = pickDifferent(MODE_OPTIONS, current.mode, rng);

  const allowedFormats: readonly FormatId[] = FORMAT_OPTIONS.filter((f) =>
    isSelectableId(f.id)
  ).map((f) => f.id);
  const nextFormat: FormatId = pickFromIds(allowedFormats, current.format, rng);

  const nextScenario: ScenarioId = pickDifferent(SCENARIO_OPTIONS, current.scenario, rng);

  const allowedWeathers: readonly WeatherId[] = WEATHER_OPTIONS.filter(
    (w) => isSelectableId(w.id) && isWeatherAllowed(w.id, nextScenario)
  ).map((w) => w.id);
  const nextWeather: WeatherId = pickFromIds(allowedWeathers, current.weather, rng);

  const allowedLightings: readonly LightingId[] = LIGHTING_OPTIONS.filter(
    (l) => isSelectableId(l.id) && isLightingAllowed(l.id, nextScenario)
  ).map((l) => l.id);
  const nextLighting: LightingId = pickFromIds(allowedLightings, current.lighting, rng);

  const nextLens: LensId = pickDifferent(LENS_OPTIONS, current.lens, rng);

  const allowedCameraEffects: readonly CameraEffectId[] = CAMERA_EFFECT_OPTIONS.filter(
    (e) =>
      isSelectableId(e.id) &&
      isCameraEffectAllowed(e.id, {
        lighting: nextLighting,
        lens: nextLens,
        scenario: nextScenario,
        mode: nextMode,
      })
  ).map((e) => e.id);
  const nextCameraEffect: CameraEffectId = pickFromIds(
    allowedCameraEffects,
    current.cameraEffect,
    rng
  );

  const allowedVerticalAngles: readonly AngleVerticalId[] = ANGLE_VERTICAL_OPTIONS.filter(
    (a) =>
      isSelectableId(a.id) &&
      isAngleVerticalAllowed(a.id, { scenario: nextScenario, lens: nextLens })
  ).map((a) => a.id);
  const nextAngleVertical: AngleVerticalId = pickFromIds(
    allowedVerticalAngles,
    current.angleVertical,
    rng
  );

  const nextAngleHorizontal: AngleHorizontalId =
    nextAngleVertical === 'vista-topo'
      ? 'frontal'
      : pickDifferent(ANGLE_HORIZONTAL_OPTIONS, current.angleHorizontal, rng);
  const resolvedAngleVertical: AngleVerticalId =
    nextAngleHorizontal === 'ponto-de-vista-pov' ? 'outro' : nextAngleVertical;
  const nextAngleRoll: AngleRollId =
    resolvedAngleVertical === 'vista-topo' || nextAngleHorizontal === 'ponto-de-vista-pov'
      ? 'outro'
      : pickDifferent(ANGLE_ROLL_OPTIONS, current.angleRoll, rng);

  const allowedFramings: readonly FramingCompositionId[] = FRAMING_OPTIONS.filter(
    (f) =>
      isSelectableId(f.id) &&
      isFramingAllowed(f.id, {
        mode: nextMode,
        scenario: nextScenario,
        lens: nextLens,
        angleHorizontal: nextAngleHorizontal,
      })
  ).map((f) => f.id);
  const nextFraming: FramingCompositionId = pickFromIds(allowedFramings, current.framing, rng);

  const nextFilm: FilmStockId = pickDifferent(FILM_OPTIONS, current.film, rng);

  // If the model already has a concrete pose/expression incompatible with the newly rolled scene, re-roll it.
  let nextAttitude = current.attitude;
  let nextModelPose = current.modelPose;
  let nextModelHands = current.modelHands;
  let nextModelGaze = current.modelGaze;
  let nextAnimalSpecies = current.animalSpecies;
  let nextAnimalPose = current.animalPose;

  if (nextMode === 'com-modelo') {
    if (
      isConcreteId(current.attitude) &&
      !isAttitudeAllowed(current.attitude, {
        framing: nextFraming,
        angleHorizontal: nextAngleHorizontal,
        angleVertical: resolvedAngleVertical,
        modelGaze: nextModelGaze,
      })
    ) {
      const allowedAttitudes: readonly AttitudeId[] = ATTITUDE_OPTIONS.filter(
        (a) =>
          isSelectableId(a.id) &&
          isAttitudeAllowed(a.id, {
            framing: nextFraming,
            angleHorizontal: nextAngleHorizontal,
            angleVertical: resolvedAngleVertical,
            modelGaze: nextModelGaze,
          })
      ).map((a) => a.id);
      nextAttitude = pickFromIds(allowedAttitudes, current.attitude, rng);
    }
    if (
      isConcreteId(current.modelHands) &&
      !isModelHandsAllowed(current.modelHands, {
        includeProduct: current.includeProduct,
        scenario: nextScenario,
        angleHorizontal: nextAngleHorizontal,
        modelOutfitStyle: current.modelOutfitStyle,
      })
    ) {
      const allowedHands: readonly ModelHandsId[] = MODEL_HANDS_OPTIONS.filter(
        (h) =>
          isSelectableId(h.id) &&
          isModelHandsAllowed(h.id, {
            includeProduct: current.includeProduct,
            scenario: nextScenario,
            angleHorizontal: nextAngleHorizontal,
            modelOutfitStyle: current.modelOutfitStyle,
          })
      ).map((h) => h.id);
      nextModelHands = pickFromIds(allowedHands, current.modelHands, rng);
    }
    if (
      isConcreteId(current.modelGaze) &&
      !isModelGazeAllowed(current.modelGaze, {
        angleHorizontal: nextAngleHorizontal,
        angleVertical: resolvedAngleVertical,
        attitude: nextAttitude,
      })
    ) {
      const allowedGaze: readonly ModelGazeId[] = MODEL_GAZE_OPTIONS.filter(
        (g) =>
          isSelectableId(g.id) &&
          isModelGazeAllowed(g.id, {
            angleHorizontal: nextAngleHorizontal,
            angleVertical: resolvedAngleVertical,
            attitude: nextAttitude,
          })
      ).map((g) => g.id);
      nextModelGaze = pickFromIds(allowedGaze, current.modelGaze, rng);
    }
    if (
      isConcreteId(current.animalSpecies) &&
      !isAnimalSpeciesAllowed(current.animalSpecies, nextScenario)
    ) {
      const allowedSpecies: readonly AnimalSpeciesId[] = ANIMAL_SPECIES_OPTIONS.filter(
        (s) => isSelectableId(s.id) && isAnimalSpeciesAllowed(s.id, nextScenario)
      ).map((s) => s.id);
      nextAnimalSpecies = pickFromIds(allowedSpecies, current.animalSpecies, rng);
    }
    if (
      isConcreteId(current.animalPose) &&
      !isAnimalPoseAllowed(current.animalPose, {
        scenario: nextScenario,
        cameraEffect: nextCameraEffect,
        includeProduct: current.includeProduct,
      })
    ) {
      const allowedAnimalPoses: readonly AnimalPoseId[] = ANIMAL_POSE_OPTIONS.filter(
        (p) =>
          isSelectableId(p.id) &&
          isAnimalPoseAllowed(p.id, {
            scenario: nextScenario,
            cameraEffect: nextCameraEffect,
            includeProduct: current.includeProduct,
          })
      ).map((p) => p.id);
      nextAnimalPose = pickFromIds(allowedAnimalPoses, current.animalPose, rng);
    }
    if (
      isConcreteId(current.modelPose) &&
      !isModelPoseAllowed(current.modelPose, {
        scenario: nextScenario,
        angleHorizontal: nextAngleHorizontal,
      })
    ) {
      const allowedPoses: readonly ModelPoseId[] = MODEL_POSE_OPTIONS.filter(
        (p) =>
          isSelectableId(p.id) &&
          isModelPoseAllowed(p.id, {
            scenario: nextScenario,
            angleHorizontal: nextAngleHorizontal,
          })
      ).map((p) => p.id);
      nextModelPose = pickFromIds(allowedPoses, current.modelPose, rng);
    }
  }

  const directionCleared = clearRolledCustomFields(current, [
    'format',
    'mode',
    'scenario',
    'weather',
    'lighting',
    'lens',
    'cameraEffect',
    'angleVertical',
    'angleHorizontal',
    'angleRoll',
    'framing',
    'film',
    'attitude',
  ]);

  const isPov = nextAngleHorizontal === 'ponto-de-vista-pov';
  const nextState: PromptDirectorState = {
    ...current,
    ...directionCleared,
    mode: nextMode,
    format: nextFormat,
    scenario: nextScenario,
    weather: nextWeather,
    lighting: nextLighting,
    lens: nextLens,
    cameraEffect: nextCameraEffect,
    angleVertical: resolvedAngleVertical,
    angleHorizontal: nextAngleHorizontal,
    angleRoll: nextAngleRoll,
    framing: nextFraming,
    film: nextFilm,
    attitude: isPov ? 'outro' : nextAttitude,
    modelPose: nextModelPose,
    modelHands: nextModelHands,
    modelGaze: isPov ? 'outro' : nextModelGaze,
    modelFacialHair: isPov ? 'outro' : current.modelFacialHair,
    modelMakeup: isPov ? 'outro' : current.modelMakeup,
    modelHairColor: isPov ? 'outro' : current.modelHairColor,
    modelHairCut: isPov ? 'outro' : current.modelHairCut,
    modelHairLength: isPov ? 'outro' : current.modelHairLength,
    animalSpecies: nextAnimalSpecies,
    animalPose: nextAnimalPose,
    activePreset: null,
  };

  nextState.activePreset = detectMatchingPreset(nextState);
  return nextState;
}

export function randomizeModelAppearance(
  current: PromptDirectorState,
  rng: RandomFn = Math.random
): PromptDirectorState {
  const nextMode: ShootingModeId = current.mode === 'still' ? 'com-modelo' : current.mode;

  let nextFraming = current.framing;
  if (
    isConcreteId(nextFraming) &&
    !isFramingAllowed(nextFraming, {
      mode: nextMode,
      scenario: current.scenario,
      lens: current.lens,
      angleHorizontal: current.angleHorizontal,
    })
  ) {
    const allowedFramings: readonly FramingCompositionId[] = FRAMING_OPTIONS.filter(
      (f) =>
        isSelectableId(f.id) &&
        isFramingAllowed(f.id, {
          mode: nextMode,
          scenario: current.scenario,
          lens: current.lens,
          angleHorizontal: current.angleHorizontal,
        })
    ).map((f) => f.id);
    nextFraming = pickFromIds(allowedFramings, current.framing, rng);
  }

  const allowedAttitudes: readonly AttitudeId[] = ATTITUDE_OPTIONS.filter(
    (a) =>
      isSelectableId(a.id) &&
      isAttitudeAllowed(a.id, {
        framing: nextFraming,
        angleHorizontal: current.angleHorizontal,
        angleVertical: current.angleVertical,
      })
  ).map((a) => a.id);
  const nextAttitude: AttitudeId = pickFromIds(allowedAttitudes, current.attitude, rng);

  const allowedGaze: readonly ModelGazeId[] = MODEL_GAZE_OPTIONS.filter(
    (g) =>
      isSelectableId(g.id) &&
      isModelGazeAllowed(g.id, {
        angleHorizontal: current.angleHorizontal,
        angleVertical: current.angleVertical,
        attitude: nextAttitude,
      })
  ).map((g) => g.id);
  const modelGaze: ModelGazeId = pickFromIds(allowedGaze, current.modelGaze, rng);

  const allowedSpecies: readonly AnimalSpeciesId[] = ANIMAL_SPECIES_OPTIONS.filter(
    (s) => isSelectableId(s.id) && isAnimalSpeciesAllowed(s.id, current.scenario)
  ).map((s) => s.id);
  const animalSpecies: AnimalSpeciesId = pickFromIds(allowedSpecies, current.animalSpecies, rng);

  const allowedAnimalPoses: readonly AnimalPoseId[] = ANIMAL_POSE_OPTIONS.filter(
    (p) =>
      isSelectableId(p.id) &&
      isAnimalPoseAllowed(p.id, {
        scenario: current.scenario,
        cameraEffect: current.cameraEffect,
        includeProduct: current.includeProduct,
      })
  ).map((p) => p.id);
  const animalPose: AnimalPoseId = pickFromIds(allowedAnimalPoses, current.animalPose, rng);

  const modelSex: ModelSexId = current.modelReference
    ? current.modelSex
    : pickDifferent(MODEL_SEX_OPTIONS, current.modelSex, rng);
  const modelEthnicity: ModelEthnicityId = current.modelReference
    ? current.modelEthnicity
    : pickDifferent(MODEL_ETHNICITY_OPTIONS, current.modelEthnicity, rng);
  const modelBodyType: ModelBodyTypeId = current.modelReference
    ? current.modelBodyType
    : pickDifferent(MODEL_BODY_TYPE_OPTIONS, current.modelBodyType, rng);
  const modelAge: ModelAgeId = current.modelReference
    ? current.modelAge
    : pickDifferent(MODEL_AGE_OPTIONS, current.modelAge, rng);
  const modelHeight: ModelHeightId = current.modelReference
    ? current.modelHeight
    : pickDifferent(MODEL_HEIGHT_OPTIONS, current.modelHeight, rng);
  const modelTattoos: ModelTattooId = current.modelReference
    ? current.modelTattoos
    : pickDifferent(MODEL_TATTOO_OPTIONS, current.modelTattoos, rng);
  const allowedFacialHairs: readonly ModelFacialHairId[] = MODEL_FACIAL_HAIR_OPTIONS.filter(
    (fh) => isSelectableId(fh.id) && isModelFacialHairAllowed(fh.id, modelSex)
  ).map((fh) => fh.id);
  const modelFacialHair: ModelFacialHairId = current.modelReference
    ? current.modelFacialHair
    : allowedFacialHairs.length > 0
      ? pickFromIds(allowedFacialHairs, current.modelFacialHair, rng)
      : 'outro';
  const modelMakeup: ModelMakeupId = pickDifferent(MODEL_MAKEUP_OPTIONS, current.modelMakeup, rng);
  const modelHairColor: ModelHairColorId = pickDifferent(
    MODEL_HAIR_COLOR_OPTIONS,
    current.modelHairColor,
    rng
  );
  const modelHairCut: ModelHairCutId = pickDifferent(
    MODEL_HAIR_CUT_OPTIONS,
    current.modelHairCut,
    rng
  );

  const allowedHairLengths: readonly ModelHairLengthId[] = MODEL_HAIR_LENGTH_OPTIONS.filter(
    (l) => isSelectableId(l.id) && isHairLengthAllowed(l.id, modelHairCut)
  ).map((l) => l.id);
  const modelHairLength: ModelHairLengthId = pickFromIds(
    allowedHairLengths,
    current.modelHairLength,
    rng
  );

  const allowedOutfits: readonly ModelOutfitStyleId[] = MODEL_OUTFIT_STYLE_OPTIONS.filter(
    (o) => isSelectableId(o.id) && isOutfitStyleAllowed(o.id, modelSex)
  ).map((o) => o.id);
  const modelOutfitStyle: ModelOutfitStyleId = pickFromIds(
    allowedOutfits,
    current.modelOutfitStyle,
    rng
  );

  const allowedPoses: readonly ModelPoseId[] = MODEL_POSE_OPTIONS.filter(
    (p) =>
      isSelectableId(p.id) &&
      isModelPoseAllowed(p.id, {
        scenario: current.scenario,
        angleHorizontal: current.angleHorizontal,
      })
  ).map((p) => p.id);
  const modelPose: ModelPoseId = pickFromIds(allowedPoses, current.modelPose, rng);

  const allowedHands: readonly ModelHandsId[] = MODEL_HANDS_OPTIONS.filter(
    (h) =>
      isSelectableId(h.id) &&
      isModelHandsAllowed(h.id, {
        includeProduct: current.includeProduct,
        scenario: current.scenario,
        angleHorizontal: current.angleHorizontal,
        modelOutfitStyle,
      })
  ).map((h) => h.id);
  const modelHands: ModelHandsId = pickFromIds(allowedHands, current.modelHands, rng);

  const cleared = clearRolledCustomFields(current, [
    ...(current.modelReference
      ? []
      : ([
          'modelSex',
          'modelEthnicity',
          'modelBodyType',
          'modelAge',
          'modelHeight',
          'modelTattoos',
          'modelFacialHair',
        ] as const)),
    'modelMakeup',
    'modelHairColor',
    'modelHairCut',
    'modelHairLength',
    'modelOutfitStyle',
    'modelPose',
    'modelHands',
    'modelGaze',
    'attitude',
    'animalSpecies',
    'animalPose',
  ]);

  const isPov = current.angleHorizontal === 'ponto-de-vista-pov';
  const nextState: PromptDirectorState = {
    ...current,
    ...cleared,
    mode: nextMode,
    framing: nextFraming,
    attitude: isPov ? 'outro' : nextAttitude,
    modelSex,
    modelEthnicity,
    modelBodyType,
    modelAge,
    modelHeight,
    modelTattoos,
    modelFacialHair: isPov ? 'outro' : modelFacialHair,
    modelMakeup: isPov ? 'outro' : modelMakeup,
    modelHairColor: isPov ? 'outro' : modelHairColor,
    modelHairCut: isPov ? 'outro' : modelHairCut,
    modelHairLength: isPov ? 'outro' : modelHairLength,
    modelOutfitStyle,
    modelPose,
    modelHands,
    modelGaze: isPov ? 'outro' : modelGaze,
    animalSpecies,
    animalPose,
  };

  if (current.mode === 'still') {
    nextState.activePreset = detectMatchingPreset(nextState);
  }

  return nextState;
}
