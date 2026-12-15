import {
  ANGLE_OPTIONS,
  ATTITUDE_OPTIONS,
  FILM_OPTIONS,
  FORMAT_OPTIONS,
  LENS_OPTIONS,
  LIGHTING_OPTIONS,
  SCENARIO_OPTIONS,
  detectMatchingPreset,
} from './catalog';
import type {
  AttitudeId,
  CameraAngleId,
  CatalogOption,
  FilmStockId,
  FormatId,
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

  // Zenital 90° flat lay belongs naturally to Still mode; Com Modelo uses dynamic angles
  const allowedAngles: readonly CameraAngleId[] =
    nextMode === 'com-modelo'
      ? ANGLE_OPTIONS.filter((a) => a.id !== 'zenital-flat-lay').map((a) => a.id)
      : ANGLE_OPTIONS.map((a) => a.id);

  const nextAngle: CameraAngleId = pickFromIds(allowedAngles, current.angle, rng);
  const nextFilm: FilmStockId = pickDifferent(FILM_OPTIONS, current.film, rng);
  const nextAttitude: AttitudeId = pickDifferent(ATTITUDE_OPTIONS, current.attitude, rng);

  const nextState: PromptDirectorState = {
    ...current,
    mode: nextMode,
    format: nextFormat,
    scenario: nextScenario,
    lighting: nextLighting,
    lens: nextLens,
    angle: nextAngle,
    film: nextFilm,
    attitude: nextAttitude,
    activePreset: null,
  };

  nextState.activePreset = detectMatchingPreset(nextState);
  return nextState;
}
