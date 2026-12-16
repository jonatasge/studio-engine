import {
  ANGLE_OPTIONS,
  ATTITUDE_OPTIONS,
  CAMERA_EFFECT_OPTIONS,
  FILM_OPTIONS,
  FORMAT_OPTIONS,
  FRAMING_OPTIONS,
  LENS_OPTIONS,
  LIGHTING_OPTIONS,
  SCENARIO_OPTIONS,
  detectMatchingPreset,
} from './catalog';
import type {
  AttitudeId,
  CameraAngleId,
  CameraEffectId,
  CatalogOption,
  FilmStockId,
  FormatId,
  FramingCompositionId,
  LensId,
  LightingId,
  PromptDirectorState,
  ScenarioId,
  ShootingModeId,
} from '../types/prompt';

export type RandomFn = () => number;

function pickDifferent<T extends string>(
  options: readonly CatalogOption<T>[],
  previous: T,
  rng: RandomFn
): T {
  const candidates = options.filter((opt) => opt.id !== previous);
  const pool = candidates.length > 0 ? candidates : options;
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
      ? FORMAT_OPTIONS.filter((f) => f.id !== 'ecommerce-still').map((f) => f.id)
      : FORMAT_OPTIONS.map((f) => f.id);

  const nextFormat: FormatId = pickFromIds(allowedFormats, current.format, rng);
  const nextScenario: ScenarioId = pickDifferent(SCENARIO_OPTIONS, current.scenario, rng);
  const nextLighting: LightingId = pickDifferent(LIGHTING_OPTIONS, current.lighting, rng);
  const nextLens: LensId = pickDifferent(LENS_OPTIONS, current.lens, rng);
  const nextCameraEffect: CameraEffectId = pickDifferent(
    CAMERA_EFFECT_OPTIONS,
    current.cameraEffect,
    rng
  );

  const nextAngle: CameraAngleId = pickDifferent(ANGLE_OPTIONS, current.angle, rng);

  // Over-the-shoulder belongs naturally to Com Modelo mode; Still uses the remaining framing pool
  const allowedFramings: readonly FramingCompositionId[] =
    nextMode === 'still'
      ? FRAMING_OPTIONS.filter((f) => f.id !== 'sobre-ombro').map((f) => f.id)
      : FRAMING_OPTIONS.map((f) => f.id);

  const nextFraming: FramingCompositionId = pickFromIds(allowedFramings, current.framing, rng);
  const nextFilm: FilmStockId = pickDifferent(FILM_OPTIONS, current.film, rng);
  const nextAttitude: AttitudeId = pickDifferent(ATTITUDE_OPTIONS, current.attitude, rng);

  const nextState: PromptDirectorState = {
    ...current,
    mode: nextMode,
    format: nextFormat,
    scenario: nextScenario,
    lighting: nextLighting,
    lens: nextLens,
    cameraEffect: nextCameraEffect,
    angle: nextAngle,
    framing: nextFraming,
    film: nextFilm,
    attitude: nextAttitude,
    activePreset: null,
  };

  nextState.activePreset = detectMatchingPreset(nextState);
  return nextState;
}
