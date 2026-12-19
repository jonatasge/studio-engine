import { describe, expect, it } from 'vitest';
import { DEFAULT_STATE } from '../src/core/catalog';
import {
  isAngleVerticalAllowed,
  isCameraEffectAllowed,
  isFramingAllowed,
  isHairLengthAllowed,
  isLightingAllowed,
  isModelPoseAllowed,
  isOutfitStyleAllowed,
} from '../src/core/compatibility';
import { buildPrompt, detectCombinationConflicts } from '../src/core/prompt-builder';
import { randomizeBoldDirection, randomizeModelAppearance } from '../src/core/randomizer';
import type { PromptDirectorState } from '../src/types/prompt';

function createSeededRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

describe('compatibility matrix & fuzzing', () => {
  it('never produces conflicting combinations across 1,000 random rolls (with and without product)', () => {
    const rng = createSeededRng(42);
    let state: PromptDirectorState = { ...DEFAULT_STATE };

    for (let i = 0; i < 1000; i++) {
      const includeProduct = i % 2 === 0;
      const language = i % 3 === 0 ? 'en' : 'pt';
      state = { ...state, includeProduct, language };

      state = randomizeBoldDirection(state, rng);
      state = randomizeModelAppearance(state, rng);

      const conflicts = detectCombinationConflicts(state);
      expect(conflicts.warnings).toEqual([]);
    }
  });

  it('never leaks "produto" or "product" in generated prompts when includeProduct is false', () => {
    const rng = createSeededRng(1337);

    for (const language of ['pt', 'en'] as const) {
      let state: PromptDirectorState = {
        ...DEFAULT_STATE,
        includeProduct: false,
        language,
      };

      for (let i = 0; i < 200; i++) {
        state = randomizeBoldDirection(state, rng);
        state = randomizeModelAppearance(state, rng);

        const prompt = buildPrompt(state);
        expect(prompt).not.toMatch(/\b(produto|product)\b/i);
      }
    }
  });

  it('flags all physical/optical/model contradictions when selected manually', () => {
    const contradictory: PromptDirectorState = {
      ...DEFAULT_STATE,
      includeProduct: false,
      mode: 'com-modelo',
      scenario: 'interior-carro',
      lighting: 'estudio-negative-fill',
      lens: 'macro-detalhes',
      angleVertical: 'vista-topo',
      framing: 'emoldurado',
      modelSex: 'masculino',
      modelHairCut: 'preso-coque',
      modelHairLength: 'curto',
      modelOutfitStyle: 'vestido-longo-basque-waist',
      modelPose: 'sentado-cadeira',
      attitude: 'outro',
    };

    const result = detectCombinationConflicts(contradictory);
    expect(result.warnings.length).toBeGreaterThanOrEqual(6);
    expect(result.conflictingFields.has('scenario')).toBe(true);
    expect(result.conflictingFields.has('lighting')).toBe(true);
    expect(result.conflictingFields.has('angleVertical')).toBe(true);
    expect(result.conflictingFields.has('lens')).toBe(true);
    expect(result.conflictingFields.has('framing')).toBe(true);
    expect(result.conflictingFields.has('modelHairCut')).toBe(true);
    expect(result.conflictingFields.has('modelHairLength')).toBe(true);
    expect(result.conflictingFields.has('modelPose')).toBe(true);

    const povConflict = detectCombinationConflicts({
      ...DEFAULT_STATE,
      angleHorizontal: 'ponto-de-vista-pov',
      angleVertical: 'contra-plongee',
      angleRoll: 'angulo-holandes',
      modelHairColor: 'loiro',
      attitude: 'sorriso-sutil',
    });
    expect(povConflict.warnings.length).toBeGreaterThanOrEqual(2);
    expect(povConflict.conflictingFields.has('angleHorizontal')).toBe(true);
    expect(povConflict.conflictingFields.has('angleVertical')).toBe(true);
    expect(povConflict.conflictingFields.has('angleRoll')).toBe(true);
    expect(povConflict.conflictingFields.has('modelHairColor')).toBe(true);
    expect(povConflict.conflictingFields.has('attitude')).toBe(true);
  });

  it('enforces specific unit compatibility predicates', () => {
    expect(isLightingAllowed('estudio-negative-fill', 'interior-carro')).toBe(false);
    expect(
      isAngleVerticalAllowed('vista-topo', { scenario: 'interior-carro', lens: '35mm-editorial' })
    ).toBe(false);
    expect(
      isFramingAllowed('emoldurado', {
        mode: 'com-modelo',
        scenario: 'estudio-cru',
        lens: 'macro-detalhes',
        angleHorizontal: 'frontal',
      })
    ).toBe(false);
    expect(
      isCameraEffectAllowed('shutter-drag-flash', {
        lighting: 'sol-brutal',
        lens: '35mm-editorial',
        scenario: 'fachada-brutalista',
        mode: 'com-modelo',
      })
    ).toBe(false);
    expect(isHairLengthAllowed('curto', 'preso-coque')).toBe(false);
    expect(isHairLengthAllowed('longo', 'preso-coque')).toBe(true);
    expect(isOutfitStyleAllowed('vestido-longo-basque-waist', 'masculino')).toBe(false);
    expect(
      isModelPoseAllowed('sentado-cadeira', {
        scenario: 'interior-carro',
        angleHorizontal: 'frontal',
      })
    ).toBe(false);
    expect(
      isModelPoseAllowed('sentado-reclinado', {
        scenario: 'interior-carro',
        angleHorizontal: 'frontal',
      })
    ).toBe(true);

    const pocketlessConflict = detectCombinationConflicts({
      ...DEFAULT_STATE,
      mode: 'com-modelo',
      modelOutfitStyle: 'biquini',
      modelHands: 'maos-bolsos',
    });
    expect(pocketlessConflict.conflictingFields.has('modelHands')).toBe(true);

    const closedEyesConflict = detectCombinationConflicts({
      ...DEFAULT_STATE,
      mode: 'com-modelo',
      attitude: 'olhos-fechados',
      modelGaze: 'olhando-camera',
    });
    expect(closedEyesConflict.conflictingFields.has('modelGaze')).toBe(true);
    expect(closedEyesConflict.conflictingFields.has('attitude')).toBe(true);

    const weatherAndAccessoryConflict = detectCombinationConflicts({
      ...DEFAULT_STATE,
      includeProduct: true,
      category: 'relogios-joias',
      mode: 'com-modelo',
      scenario: 'interior-carro',
      weather: 'chuva-fina',
      modelSex: 'feminino',
      modelFacialHair: 'barba-cheia',
      modelAccessories: ['relogio-pulso'],
    });
    expect(weatherAndAccessoryConflict.conflictingFields.has('weather')).toBe(true);
    expect(weatherAndAccessoryConflict.conflictingFields.has('modelFacialHair')).toBe(true);
    expect(weatherAndAccessoryConflict.conflictingFields.has('modelAccessories')).toBe(true);
  });

  it('supports animal-only model mode without human skin/hands/clothing artifacts and enforces animal compatibility', () => {
    const animalOnly: PromptDirectorState = {
      ...DEFAULT_STATE,
      mode: 'com-modelo',
      includeProduct: false,
      antiAiLock: true,
      animalSpecies: 'cachorro',
      animalPose: 'sentado-atento',
    };

    const prompt = buildPrompt(animalOnly);
    expect(prompt).not.toMatch(/\b(produto|product)\b/i);
    expect(prompt).not.toContain('mãos anatômicas');
    expect(prompt).not.toContain('pele com poros');
    expect(prompt).toContain('cachorro real');

    const horseInCar: PromptDirectorState = {
      ...DEFAULT_STATE,
      mode: 'com-modelo',
      modelSubjectType: 'animal',
      scenario: 'interior-carro',
      animalSpecies: 'cavalo',
      animalPose: 'correndo-movimento',
    };
    const conflict = detectCombinationConflicts(horseInCar);
    expect(conflict.warnings.length).toBe(2);
    expect(conflict.conflictingFields.has('animalSpecies')).toBe(true);
    expect(conflict.conflictingFields.has('animalPose')).toBe(true);
  });
});
