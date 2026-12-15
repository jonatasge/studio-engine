import {
  ATTITUDE_OPTIONS,
  CAMERA_OPTIONS,
  FILM_OPTIONS,
  FORMAT_OPTIONS,
  LIGHTING_OPTIONS,
  SCENARIO_OPTIONS,
  detectMatchingPreset,
} from './catalog';
import type {
  AttitudeId,
  CameraLensId,
  CatalogOption,
  FilmStockId,
  FormatId,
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
  // Bold editorial bias: keep both modes reachable (~70% com-modelo, ~30% still)
  // while still allowing free variation so it never gets stuck in one mode.
  const nextMode: ShootingModeId =
    rng() < 0.68
      ? 'com-modelo'
      : 'still';

  // Pick a coherent format for the chosen mode (avoiding E-commerce/Still paired with Com Modelo)
  const allowedFormats: readonly FormatId[] =
    nextMode === 'com-modelo'
      ? FORMAT_OPTIONS.filter((f) => f.id !== 'ecommerce-still').map((f) => f.id)
      : FORMAT_OPTIONS.map((f) => f.id);

  const nextFormat: FormatId = pickFromIds(allowedFormats, current.format, rng);
  const nextScenario: ScenarioId = pickDifferent(SCENARIO_OPTIONS, current.scenario, rng);
  const nextLighting: LightingId = pickDifferent(LIGHTING_OPTIONS, current.lighting, rng);

  // When com-modelo is active, flat-lay zenital is less natural than dynamic optical lenses,
  // whereas Still unlocks every single lens including zenital & macro freely.
  const allowedCameras: readonly CameraLensId[] =
    nextMode === 'com-modelo'
      ? CAMERA_OPTIONS.filter((c) => c.id !== 'zenital-flat-lay').map((c) => c.id)
      : CAMERA_OPTIONS.map((c) => c.id);

  const nextCamera: CameraLensId = pickFromIds(allowedCameras, current.camera, rng);
  const nextFilm: FilmStockId = pickDifferent(FILM_OPTIONS, current.film, rng);
  const nextAttitude: AttitudeId = pickDifferent(ATTITUDE_OPTIONS, current.attitude, rng);

  const nextState: PromptDirectorState = {
    ...current,
    mode: nextMode,
    format: nextFormat,
    scenario: nextScenario,
    lighting: nextLighting,
    camera: nextCamera,
    film: nextFilm,
    attitude: nextAttitude,
    activePreset: null,
  };

  // If the random roll happens to match a built-in preset, surface that badge cleanly.
  nextState.activePreset = detectMatchingPreset(nextState);
  return nextState;
}
