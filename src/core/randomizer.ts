import {
  ANGLE_HORIZONTAL_OPTIONS,
  ANGLE_ROLL_OPTIONS,
  ANGLE_VERTICAL_OPTIONS,
  ATTITUDE_OPTIONS,
  CAMERA_EFFECT_OPTIONS,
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
  SCENARIO_OPTIONS,
  detectMatchingPreset,
} from './catalog';
import type {
  AngleHorizontalId,
  AngleRollId,
  AngleVerticalId,
  AttitudeId,
  CameraEffectId,
  CatalogOption,
  FilmStockId,
  FormatId,
  FramingCompositionId,
  LensId,
  LightingId,
  ModelEthnicityId,
  ModelHairColorId,
  ModelHairCutId,
  ModelHairLengthId,
  ModelOutfitStyleId,
  ModelPoseId,
  ModelSexId,
  PromptDirectorState,
  ScenarioId,
  ShootingModeId,
} from '../types/prompt';

export type RandomFn = () => number;

function isConcreteId(id: string): boolean {
  return id !== 'outro' && id !== 'livre';
}

function pickDifferent<T extends string>(
  options: readonly CatalogOption<T>[],
  previous: T,
  rng: RandomFn
): T {
  const concrete = options.filter((opt) => isConcreteId(opt.id));
  const candidates = concrete.filter((opt) => opt.id !== previous);
  const pool = candidates.length > 0 ? candidates : concrete.length > 0 ? concrete : options;
  const idx = Math.floor(rng() * pool.length);
  const clamped = Math.min(Math.max(idx, 0), pool.length - 1);
  return pool[clamped]!.id;
}

function pickFromIds<T extends string>(
  ids: readonly T[],
  previous: T,
  rng: RandomFn
): T {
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
  const nextMode: ShootingModeId = rng() < 0.68 ? 'com-modelo' : 'still';

  const allowedFormats: readonly FormatId[] =
    nextMode === 'com-modelo'
      ? FORMAT_OPTIONS.filter((f) => isConcreteId(f.id) && f.id !== 'ecommerce-still').map((f) => f.id)
      : FORMAT_OPTIONS.filter((f) => isConcreteId(f.id)).map((f) => f.id);

  const nextFormat: FormatId = pickFromIds(allowedFormats, current.format, rng);
  const nextScenario: ScenarioId = pickDifferent(SCENARIO_OPTIONS, current.scenario, rng);
  const nextLighting: LightingId = pickDifferent(LIGHTING_OPTIONS, current.lighting, rng);
  const nextLens: LensId = pickDifferent(LENS_OPTIONS, current.lens, rng);

  const allowedCameraEffects: readonly CameraEffectId[] =
    nextLighting === 'sol-brutal'
      ? CAMERA_EFFECT_OPTIONS.filter((e) => isConcreteId(e.id) && e.id !== 'shutter-drag-flash').map((e) => e.id)
      : CAMERA_EFFECT_OPTIONS.filter((e) => isConcreteId(e.id)).map((e) => e.id);
  const nextCameraEffect: CameraEffectId = pickFromIds(
    allowedCameraEffects,
    current.cameraEffect,
    rng
  );

  const nextAngleVertical: AngleVerticalId = pickDifferent(
    ANGLE_VERTICAL_OPTIONS,
    current.angleVertical,
    rng
  );
  const nextAngleHorizontal: AngleHorizontalId =
    nextAngleVertical === 'vista-topo'
      ? 'frontal'
      : pickDifferent(ANGLE_HORIZONTAL_OPTIONS, current.angleHorizontal, rng);
  const nextAngleRoll: AngleRollId =
    nextAngleVertical === 'vista-topo'
      ? 'reto'
      : pickDifferent(ANGLE_ROLL_OPTIONS, current.angleRoll, rng);

  // Filter framing pool to avoid optical/perspective contradictions
  const allowedFramings: readonly FramingCompositionId[] = FRAMING_OPTIONS.filter((f) => {
    if (!isConcreteId(f.id)) return false;
    if (nextMode === 'still' && f.id === 'sobre-ombro') return false;
    if (nextAngleHorizontal === 'ponto-de-vista-pov' && f.id === 'sobre-ombro') return false;
    if (nextMode === 'com-modelo' && nextAngleHorizontal === 'vista-costas' && f.id === 'close-up') return false;
    if (nextLens === 'macro-detalhes' && (f.id === 'corpo-inteiro' || f.id === 'plano-aberto')) return false;
    return true;
  }).map((f) => f.id);

  const nextFraming: FramingCompositionId = pickFromIds(allowedFramings, current.framing, rng);
  const nextFilm: FilmStockId = pickDifferent(FILM_OPTIONS, current.film, rng);

  const allowedAttitudes: readonly AttitudeId[] = ATTITUDE_OPTIONS.filter((a) => {
    if (!isConcreteId(a.id)) return false;
    if (nextFraming === 'simetrico' && a.id === 'enquadramento-assimetrico') return false;
    if (nextAngleHorizontal === 'vista-costas' && a.id === 'olhar-dominante') return false;
    return true;
  }).map((a) => a.id);
  const nextAttitude: AttitudeId = pickFromIds(allowedAttitudes, current.attitude, rng);

  const nextState: PromptDirectorState = {
    ...current,
    mode: nextMode,
    format: nextFormat,
    scenario: nextScenario,
    lighting: nextLighting,
    lens: nextLens,
    cameraEffect: nextCameraEffect,
    angleVertical: nextAngleVertical,
    angleHorizontal: nextAngleHorizontal,
    angleRoll: nextAngleRoll,
    framing: nextFraming,
    film: nextFilm,
    attitude: nextAttitude,
    activePreset: null,
  };

  nextState.activePreset = detectMatchingPreset(nextState);
  return nextState;
}

function pickConcrete<T extends string>(
  options: readonly CatalogOption<T>[],
  previous: T,
  rng: RandomFn
): T {
  const concrete = options.filter((opt) => isConcreteId(opt.id));
  return pickDifferent(concrete, previous, rng);
}

export function randomizeModelAppearance(
  current: PromptDirectorState,
  rng: RandomFn = Math.random
): PromptDirectorState {
  const modelSex: ModelSexId = pickConcrete(MODEL_SEX_OPTIONS, current.modelSex, rng);
  const modelEthnicity: ModelEthnicityId = pickConcrete(
    MODEL_ETHNICITY_OPTIONS,
    current.modelEthnicity,
    rng
  );
  const modelHairColor: ModelHairColorId = pickConcrete(
    MODEL_HAIR_COLOR_OPTIONS,
    current.modelHairColor,
    rng
  );
  const modelHairCut: ModelHairCutId = pickConcrete(
    MODEL_HAIR_CUT_OPTIONS,
    current.modelHairCut,
    rng
  );
  const modelHairLength: ModelHairLengthId =
    modelHairCut === 'raspado-buzz'
      ? 'curto'
      : pickConcrete(MODEL_HAIR_LENGTH_OPTIONS, current.modelHairLength, rng);
  const modelOutfitStyle: ModelOutfitStyleId = pickConcrete(
    MODEL_OUTFIT_STYLE_OPTIONS,
    current.modelOutfitStyle,
    rng
  );
  const modelPose: ModelPoseId = pickConcrete(
    MODEL_POSE_OPTIONS,
    current.modelPose,
    rng
  );

  const nextMode: ShootingModeId = current.mode === 'still' ? 'com-modelo' : current.mode;

  const nextState: PromptDirectorState = {
    ...current,
    mode: nextMode,
    modelSex,
    modelEthnicity,
    modelHairColor,
    modelHairCut,
    modelHairLength,
    modelOutfitStyle,
    modelPose,
  };

  if (current.mode === 'still') {
    nextState.activePreset = detectMatchingPreset(nextState);
  }

  return nextState;
}
