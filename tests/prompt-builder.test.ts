import { describe, expect, it } from 'vitest';
import { DEFAULT_STATE, DIRECTION_PRESETS, detectMatchingPreset } from '../src/core/catalog';
import { buildDirectionSummary, buildPrompt } from '../src/core/prompt-builder';
import type { PromptDirectorState } from '../src/types/prompt';

describe('prompt-builder', () => {
  it('always starts with the mandatory 100% fidelity lock banning smoothing/redesigning and ignoring original background/lighting', () => {
    const prompt = buildPrompt(DEFAULT_STATE);

    expect(prompt.startsWith('[TRAVA DE FIDELIDADE 100%')).toBe(true);
    expect(prompt).toContain('100% de fidelidade');
    expect(prompt).toContain('suavizar, redesenhar');
    expect(prompt).toContain('formas irregulares, orgânicas');
    expect(prompt).toContain('IGNORE COMPLETAMENTE o fundo, a iluminação');
  });

  it('includes brand, category, exact structural description, and selected references', () => {
    const state: PromptDirectorState = {
      ...DEFAULT_STATE,
      brandName: 'KRONOS LAB',
      category: 'relogios-joias',
      productDescription: 'Caixa octogonal irregular em titânio escovado com dial preto fosco e logo gravado às 12h.',
      references: ['frente', 'macro-detalhe', 'logo'],
    };

    const prompt = buildPrompt(state);

    expect(prompt).toContain('Marca/Estética: KRONOS LAB');
    expect(prompt).toContain('Categoria: Relógios & Joias');
    expect(prompt).toContain('Caixa octogonal irregular em titânio escovado');
    expect(prompt).toContain('Vista frontal do produto');
    expect(prompt).toContain('Macro de materiais');
    expect(prompt).toContain('Aplicação exata de logo');
  });

  it('includes attitude block only when mode is com-modelo and omits it in still mode', () => {
    const withModel = buildPrompt({
      ...DEFAULT_STATE,
      mode: 'com-modelo',
      attitude: 'olhar-dominante',
    });
    const stillOnly = buildPrompt({
      ...DEFAULT_STATE,
      mode: 'still',
      attitude: 'olhar-dominante',
    });

    expect(withModel).toContain('Atitude & Ação:');
    expect(stillOnly).not.toContain('Atitude & Ação:');
  });

  it('toggles Anti-AI lock properly', () => {
    const withLock = buildPrompt({ ...DEFAULT_STATE, antiAiLock: true });
    const withoutLock = buildPrompt({ ...DEFAULT_STATE, antiAiLock: false });

    expect(withLock).toContain('[TRAVA ANTI-IA]');
    expect(withLock).toContain('pele plástica');
    expect(withLock).toContain('grão orgânico');
    expect(withoutLock).not.toContain('[TRAVA ANTI-IA]');
  });

  it('supports English output while preserving fidelity lock at the very start', () => {
    const promptEn = buildPrompt({
      ...DEFAULT_STATE,
      language: 'en',
      brandName: 'ATELIER RAW',
    });

    expect(promptEn.startsWith('[100% PRODUCT FIDELITY LOCK')).toBe(true);
    expect(promptEn).toContain('COMPLETELY IGNORE the original background, lighting');
    expect(promptEn).toContain('Brand/Aesthetic: ATELIER RAW');
    expect(promptEn).toContain('[ANTI-AI LOCK]');
  });

  it('optimizes prompt specifically for Nano Banana / Gemini vs generic model-agnostic output', () => {
    const geminiPrompt = buildPrompt({
      ...DEFAULT_STATE,
      targetModel: 'gemini-nano-banana',
      language: 'pt',
    });
    const genericPrompt = buildPrompt({
      ...DEFAULT_STATE,
      targetModel: 'generic',
      language: 'pt',
    });

    expect(geminiPrompt).toContain('NANO BANANA / GEMINI');
    expect(geminiPrompt).toContain('anexadas neste chat');
    expect(geminiPrompt).toContain('Execução Multimodal:');

    expect(genericPrompt.startsWith('[TRAVA DE FIDELIDADE 100%]')).toBe(true);
    expect(genericPrompt).not.toContain('NANO BANANA / GEMINI');
    expect(genericPrompt).not.toContain('anexadas neste chat');
    expect(genericPrompt).not.toContain('Execução Multimodal:');
    expect(genericPrompt).toContain('Proibido suavizar, redesenhar');
    expect(genericPrompt).toContain('Ignorar completamente fundo, luz');
  });

  it('detects all 5 built-in direction presets accurately', () => {
    for (const preset of DIRECTION_PRESETS) {
      const state: PromptDirectorState = {
        ...DEFAULT_STATE,
        ...preset.values,
        activePreset: null,
      };
      expect(detectMatchingPreset(state)).toBe(preset.id);
      const summary = buildDirectionSummary({ ...state, activePreset: preset.id });
      expect(summary).toContain(preset.label);
    }
  });
});
