import { describe, expect, it } from 'vitest';
import {
  DIRECTION_PRESETS,
  PICKER_FIELDS,
  PRODUCT_CATEGORIES,
  REFERENCE_TYPES,
} from '../src/core/catalog';
import { PROMPT_EN, PROMPT_PT, getPromptLocale } from '../src/core/prompts';

describe('Prompt Locales (PT & EN parity)', () => {
  it('returns the expected locale object from getPromptLocale', () => {
    expect(getPromptLocale('pt')).toBe(PROMPT_PT);
    expect(getPromptLocale('en')).toBe(PROMPT_EN);
  });

  it('has matching non-empty texts for all product categories, references, and presets', () => {
    for (const cat of PRODUCT_CATEGORIES) {
      expect(PROMPT_PT.categories[cat.id].trim().length).toBeGreaterThan(0);
      expect(PROMPT_EN.categories[cat.id].trim().length).toBeGreaterThan(0);
      expect(PROMPT_PT.categoryGrounding[cat.id].withModel.trim().length).toBeGreaterThan(0);
      expect(PROMPT_EN.categoryGrounding[cat.id].withModel.trim().length).toBeGreaterThan(0);
      expect(PROMPT_PT.categoryGrounding[cat.id].still.trim().length).toBeGreaterThan(0);
      expect(PROMPT_EN.categoryGrounding[cat.id].still.trim().length).toBeGreaterThan(0);
    }

    for (const ref of REFERENCE_TYPES) {
      expect(PROMPT_PT.references[ref.id].trim().length).toBeGreaterThan(0);
      expect(PROMPT_EN.references[ref.id].trim().length).toBeGreaterThan(0);
    }

    for (const preset of DIRECTION_PRESETS) {
      expect(PROMPT_PT.presets[preset.id].trim().length).toBeGreaterThan(0);
      expect(PROMPT_EN.presets[preset.id].trim().length).toBeGreaterThan(0);
    }
  });

  it('has matching keys and non-empty concrete option texts in PT and EN', () => {
    for (const field of PICKER_FIELDS) {
      const ptGroup = PROMPT_PT.options[field.key] as Record<string, string>;
      const enGroup = PROMPT_EN.options[field.key] as Record<string, string>;

      expect(Object.keys(ptGroup).sort()).toEqual(Object.keys(enGroup).sort());

      for (const opt of field.options) {
        expect(ptGroup[opt.id]).toBeDefined();
        expect(enGroup[opt.id]).toBeDefined();
        if (opt.id !== 'outro' && opt.id !== 'livre') {
          expect(ptGroup[opt.id]!.trim().length).toBeGreaterThan(0);
          expect(enGroup[opt.id]!.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('has matching stillOverrides keys in PT and EN', () => {
    expect(Object.keys(PROMPT_PT.stillOverrides.format).sort()).toEqual(
      Object.keys(PROMPT_EN.stillOverrides.format).sort()
    );
    expect(Object.keys(PROMPT_PT.stillOverrides.cameraEffect).sort()).toEqual(
      Object.keys(PROMPT_EN.stillOverrides.cameraEffect).sort()
    );
    expect(Object.keys(PROMPT_PT.stillOverrides.angleVertical).sort()).toEqual(
      Object.keys(PROMPT_EN.stillOverrides.angleVertical).sort()
    );
    expect(Object.keys(PROMPT_PT.stillOverrides.angleHorizontal).sort()).toEqual(
      Object.keys(PROMPT_EN.stillOverrides.angleHorizontal).sort()
    );
    expect(Object.keys(PROMPT_PT.stillOverrides.framing).sort()).toEqual(
      Object.keys(PROMPT_EN.stillOverrides.framing).sort()
    );
  });
});
