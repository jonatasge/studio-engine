import { describe, expect, it } from 'vitest';
import { DEFAULT_STATE } from '../src/core/catalog';
import { randomizeBoldDirection } from '../src/core/randomizer';
import type { PromptDirectorState } from '../src/types/prompt';

function createSequenceRng(values: number[]): () => number {
  let idx = 0;
  return () => {
    const v = values[idx % values.length]!;
    idx += 1;
    return v;
  };
}

describe('randomizeBoldDirection', () => {
  it('preserves product, brand, description, references, language, and antiAiLock untouched', () => {
    const input: PromptDirectorState = {
      ...DEFAULT_STATE,
      brandName: 'MONOLITH',
      category: 'tech-objetos',
      productDescription: 'Fone over-ear assimétrico em alumínio anodizado bruto.',
      references: ['frente', 'logo'],
      antiAiLock: true,
      language: 'pt',
    };

    const next = randomizeBoldDirection(input, createSequenceRng([0.1, 0.4, 0.7, 0.2, 0.9, 0.3, 0.6]));

    expect(next.brandName).toBe(input.brandName);
    expect(next.category).toBe(input.category);
    expect(next.productDescription).toBe(input.productDescription);
    expect(next.references).toEqual(input.references);
    expect(next.antiAiLock).toBe(input.antiAiLock);
    expect(next.language).toBe(input.language);
  });

  it('changes scenario, lighting, lens, cameraEffect, angle, framing, film, format, and attitude away from the immediately previous roll', () => {
    const next = randomizeBoldDirection(DEFAULT_STATE, createSequenceRng([0.2, 0.3, 0.5, 0.6, 0.4, 0.35, 0.7, 0.8, 0.1, 0.25]));

    expect(next.format).not.toBe(DEFAULT_STATE.format);
    expect(next.scenario).not.toBe(DEFAULT_STATE.scenario);
    expect(next.lighting).not.toBe(DEFAULT_STATE.lighting);
    expect(next.lens).not.toBe(DEFAULT_STATE.lens);
    expect(next.cameraEffect).not.toBe(DEFAULT_STATE.cameraEffect);
    expect(next.angle).not.toBe(DEFAULT_STATE.angle);
    expect(next.framing).not.toBe(DEFAULT_STATE.framing);
    expect(next.film).not.toBe(DEFAULT_STATE.film);
    expect(next.attitude).not.toBe(DEFAULT_STATE.attitude);
  });

  it('never pairs ecommerce-still format with com-modelo mode and never pairs sobre-ombro with still mode', () => {
    for (let i = 0; i < 40; i += 1) {
      const modelState = randomizeBoldDirection(DEFAULT_STATE, createSequenceRng([0.05, (i * 0.17) % 1, (i * 0.31) % 1]));
      expect(modelState.mode).toBe('com-modelo');
      expect(modelState.format).not.toBe('ecommerce-still');

      const stillState = randomizeBoldDirection(DEFAULT_STATE, createSequenceRng([0.95, (i * 0.17) % 1, (i * 0.31) % 1]));
      expect(stillState.mode).toBe('still');
      expect(stillState.framing).not.toBe('sobre-ombro');
    }
  });

  it('can roll still mode with full camera and format pool', () => {
    const next = randomizeBoldDirection(DEFAULT_STATE, createSequenceRng([0.95, 0.99, 0.5, 0.5, 0.85, 0.5, 0.5]));
    expect(next.mode).toBe('still');
  });
});
