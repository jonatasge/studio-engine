import { describe, expect, it } from 'vitest';
import { DEFAULT_STATE, DIRECTION_PRESETS, detectMatchingPreset } from '../src/core/catalog';
import {
  buildDirectionSummary,
  buildPrompt,
  detectCombinationWarnings,
} from '../src/core/prompt-builder';
import type { PromptDirectorState } from '../src/types/prompt';

describe('prompt-builder', () => {
  it('always starts with the mandatory 100% fidelity lock banning smoothing/redesigning and ignoring original background/lighting', () => {
    const prompt = buildPrompt(DEFAULT_STATE);

    expect(prompt.startsWith('[TRAVA DE FIDELIDADE 100%')).toBe(true);
    expect(prompt).toContain('100% de fidelidade');
    expect(prompt).toContain('Proibido suavizar, redesenhar');
    expect(prompt).toContain('formas irregulares/orgânicas');
    expect(prompt).toContain('Ignore completamente fundo, luz e cenário originais');
  });

  it('includes brand, category, exact structural description, references, and category-specific physical grounding', () => {
    const state: PromptDirectorState = {
      ...DEFAULT_STATE,
      brandName: 'KRONOS LAB',
      category: 'relogios-joias',
      mode: 'com-modelo',
      productDescription:
        'Caixa octogonal irregular em titânio escovado com dial preto fosco e logo gravado às 12h.',
      references: ['frente', 'macro-detalhe', 'logo'],
    };

    const prompt = buildPrompt(state);

    expect(prompt).toContain('Marca: KRONOS LAB');
    expect(prompt).toContain('Categoria: Relógios & Joias');
    expect(prompt).toContain('Construção exata: Caixa octogonal irregular em titânio escovado');
    expect(prompt).toContain('frente, macro de textura/material, logo/tipografia exata');
    expect(prompt).toContain('escala milimétrica real');
  });

  it('includes expression block only when mode is com-modelo and omits it in still mode', () => {
    const withModel = buildPrompt({
      ...DEFAULT_STATE,
      mode: 'com-modelo',
      attitude: 'outro',
      customValues: { attitude: 'sorriso sutil' },
      explicitOutros: ['attitude'],
    });
    const stillOnly = buildPrompt({
      ...DEFAULT_STATE,
      mode: 'still',
      attitude: 'outro',
      customValues: { attitude: 'sorriso sutil' },
      explicitOutros: ['attitude'],
    });

    expect(withModel).toContain('Expressões:');
    expect(stillOnly).not.toContain('Expressões:');
  });

  it('combines posture, hands, gaze, and facial expression without conflict', () => {
    const combined = buildPrompt({
      ...DEFAULT_STATE,
      mode: 'com-modelo',
      modelPose: 'encostado-parede',
      modelHands: 'mao-cabelo',
      modelGaze: 'olhando-sobre-ombro',
      attitude: 'olhar-sedutor',
    });

    expect(combined).toContain('encostado lateralmente ou de costas na parede');
    expect(combined).toContain('uma mão passando pelos fios de cabelo');
    expect(combined).toContain('virando o rosto para olhar sobre o ombro');
    expect(combined).toContain('Expressões: olhar lânguido e sedutor');
  });

  it('includes weather, age, facial hair, makeup, custom tattoos, and multi-select accessories', () => {
    const rich = buildPrompt({
      ...DEFAULT_STATE,
      mode: 'com-modelo',
      weather: 'chuva-fina',
      modelAge: 'maduro-40s-50s',
      modelFacialHair: 'barba-por-fazer',
      modelTattoos: 'outro',
      customValues: { modelTattoos: 'dragão fineline no antebraço esquerdo' },
      explicitOutros: ['modelTattoos'],
      modelMakeup: 'sardas-naturais',
      modelAccessories: ['oculos-sol', 'relogio-pulso'],
    });

    expect(rich).toContain('Clima & Atmosfera: chuva fina');
    expect(rich).toContain('adulto maduro entre 40 e 50 anos');
    expect(rich).toContain('barba curta por fazer');
    expect(rich).toContain('dragão fineline no antebraço esquerdo');
    expect(rich).toContain('sardas naturais autênticas');
    expect(rich).toContain('óculos de sol escuros editoriais, relógio de pulso clássico');
  });

  it('adapts Anti-AI lock to shooting mode (never leaks skin terms into Still mode)', () => {
    const withModel = buildPrompt({ ...DEFAULT_STATE, mode: 'com-modelo', antiAiLock: true });
    const stillOnly = buildPrompt({ ...DEFAULT_STATE, mode: 'still', antiAiLock: true });
    const withoutLock = buildPrompt({ ...DEFAULT_STATE, antiAiLock: false });

    expect(withModel).toContain('[TRAVA ANTI-IA]');
    expect(withModel).toContain('pele plástica');
    expect(withModel).toContain('poros reais');

    expect(stillOnly).toContain('[TRAVA ANTI-IA]');
    expect(stillOnly).not.toContain('pele plástica');
    expect(stillOnly).toContain('sombra de contato firme');

    expect(withoutLock).not.toContain('[TRAVA ANTI-IA]');
  });

  it('resolves contradictory scenario + lighting combinations coherently without time-of-day clashes', () => {
    const wetAsphaltNoon = buildPrompt({
      ...DEFAULT_STATE,
      scenario: 'asfalto-molhado-noite',
      lighting: 'sol-brutal',
      activePreset: null,
    });

    expect(wetAsphaltNoon).toContain(
      'Asfalto urbano escuro recém-molhado sob brilho solar intenso'
    );
    expect(wetAsphaltNoon).not.toContain('à noite');
  });

  it('supports English output while preserving fidelity lock at the very start', () => {
    const promptEn = buildPrompt({
      ...DEFAULT_STATE,
      language: 'en',
      brandName: 'ATELIER RAW',
    });

    expect(promptEn.startsWith('[100% FIDELITY LOCK')).toBe(true);
    expect(promptEn).toContain(
      'Discard the reference background, lighting, and staging completely'
    );
    expect(promptEn).toContain('Brand: ATELIER RAW');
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
    expect(geminiPrompt).toContain('fotografia única sangrada');

    expect(genericPrompt.startsWith('[TRAVA DE FIDELIDADE 100%]')).toBe(true);
    expect(genericPrompt).not.toContain('NANO BANANA / GEMINI');
    expect(genericPrompt).not.toContain('anexadas neste chat');
    expect(genericPrompt).not.toContain('fotografia única sangrada');
    expect(genericPrompt).toContain('Proibido suavizar, redesenhar');
    expect(genericPrompt).toContain('Ignore completamente fundo, luz');
  });

  it('adapts vista-topo and framing prompts cleanly between com-modelo and still modes', () => {
    const birdEyeModel = buildPrompt({
      ...DEFAULT_STATE,
      mode: 'com-modelo',
      angleVertical: 'vista-topo',
      framing: 'corpo-inteiro',
      activePreset: null,
    });
    const birdEyeStill = buildPrompt({
      ...DEFAULT_STATE,
      mode: 'still',
      angleVertical: 'vista-topo',
      framing: 'corpo-inteiro',
      activePreset: null,
    });

    expect(birdEyeModel).toContain('bird’s-eye view');
    expect(birdEyeModel).not.toContain('flat lay');
    expect(birdEyeModel).toContain('Plano & Composição: Plano geral de corpo inteiro');

    expect(birdEyeStill).toContain('flat lay');
    expect(birdEyeStill).toContain(
      'Plano & Composição: Plano geral amplo exibindo o produto inteiro'
    );
  });

  it('adapts cinema-film-still format between com-modelo (film still) and still (film insert shot)', () => {
    const cinemaModel = buildPrompt({
      ...DEFAULT_STATE,
      format: 'cinema-film-still',
      activePreset: null,
    });
    const cinemaStill = buildPrompt({
      ...DEFAULT_STATE,
      mode: 'still',
      activePreset: null,
    });

    expect(cinemaModel).toContain('film still 2.39:1');
    expect(cinemaStill).toContain('Still isolado');
  });

  it('includes cameraEffect directive when non-natural and adapts long exposure for still mode', () => {
    const defaultPrompt = buildPrompt({
      ...DEFAULT_STATE,
      cameraEffect: 'natural',
    });
    expect(defaultPrompt).not.toContain('Efeito de Câmera & Obturador:');

    const modelLongExp = buildPrompt({
      ...DEFAULT_STATE,
      mode: 'com-modelo',
      cameraEffect: 'longa-exposicao-fluxo',
      activePreset: null,
    });
    expect(modelLongExp).toContain('Efeito de Câmera & Obturador: Longa exposição em tripé');
    expect(modelLongExp).toContain('personagem central');

    const stillLongExp = buildPrompt({
      ...DEFAULT_STATE,
      mode: 'still',
      cameraEffect: 'longa-exposicao-fluxo',
      activePreset: null,
    });
    expect(stillLongExp).toContain('Efeito de Câmera & Obturador: Longa exposição em tripé');
    expect(stillLongExp).not.toContain('personagem central');
  });

  it('prevents conflicting f-stops between lens and cameraEffect, adapts macro+wide and medio-formato+Anti-AI, and resolves indoor+sunlight clashes', () => {
    const shallowPortrait = buildPrompt({
      ...DEFAULT_STATE,
      lens: '85mm-retrato',
      cameraEffect: 'profundidade-rasa',
      activePreset: null,
    });
    expect(shallowPortrait).not.toContain('f/5.6');
    expect(shallowPortrait).toContain('f/1.2–f/1.4');

    const macroFullBody = buildPrompt({
      ...DEFAULT_STATE,
      lens: 'macro-detalhes',
      framing: 'corpo-inteiro',
      activePreset: null,
    });
    expect(macroFullBody).toContain('Lente 100mm de alta definição');
    expect(macroFullBody).not.toContain('close-up fechado');

    const rawMediumFormat = buildPrompt({
      ...DEFAULT_STATE,
      film: 'medio-formato-cru',
      antiAiLock: true,
    });
    expect(rawMediumFormat).not.toContain('grão orgânico');
    expect(rawMediumFormat).toContain('nitidez óptica real');

    const elevatorSun = buildPrompt({
      ...DEFAULT_STATE,
      scenario: 'elevador-inox',
      lighting: 'sol-brutal',
      activePreset: null,
    });
    expect(elevatorSun).toContain('elevador panorâmico');

    const warnings = detectCombinationWarnings({
      ...DEFAULT_STATE,
      mode: 'still',
      angleHorizontal: 'ponto-de-vista-pov',
      framing: 'sobre-ombro',
      lighting: 'sol-brutal',
      cameraEffect: 'shutter-drag-flash',
    });
    expect(warnings.length).toBe(2);

    const combinedAxes = buildPrompt({
      ...DEFAULT_STATE,
      angleVertical: 'plongee-alto',
      angleHorizontal: 'angulo-lateral',
      angleRoll: 'angulo-holandes',
      activePreset: null,
    });
    expect(combinedAxes).toContain('Ângulo plongée elevado');
    expect(combinedAxes).toContain('lateralmente a 90°');
    expect(combinedAxes).toContain('ângulo holandês');
  });

  it('handles Outro (filled vs empty in Gemini vs generic) and Livre options cleanly', () => {
    const filledOutro = buildPrompt({
      ...DEFAULT_STATE,
      scenario: 'outro',
      customValues: { scenario: 'Estação de metrô vazia com azulejos verdes' },
      activePreset: null,
    });
    expect(filledOutro).toContain('Cenário: Estação de metrô vazia com azulejos verdes.');
    expect(filledOutro).not.toContain('PROPOR OPÇÕES');

    const emptyOutroGemini = buildPrompt({
      ...DEFAULT_STATE,
      targetModel: 'gemini-nano-banana',
      lighting: 'outro',
      customValues: {},
      explicitOutros: ['lighting'],
      activePreset: null,
    });
    expect(emptyOutroGemini).toContain('Iluminação: [PROPOR OPÇÕES FORA DO PADRÃO].');
    expect(emptyOutroGemini).toContain('pergunte minha escolha antes de gerar a imagem');

    const emptyOutroGeneric = buildPrompt({
      ...DEFAULT_STATE,
      targetModel: 'generic',
      lighting: 'outro',
      customValues: {},
      explicitOutros: ['lighting'],
      activePreset: null,
    });
    expect(emptyOutroGeneric).toContain(
      'escolha criativa não-convencional fora do padrão tradicional'
    );
    expect(emptyOutroGeneric).not.toContain('pergunte minha escolha');
  });

  it('includes Step 4 model appearance only when com-modelo, non-livre, and modelReference is false', () => {
    const basePrompt = buildPrompt({
      ...DEFAULT_STATE,
      mode: 'com-modelo',
      references: ['frente'],
    });
    expect(basePrompt).not.toContain('Modelo:');

    const customModelState: PromptDirectorState = {
      ...DEFAULT_STATE,
      mode: 'com-modelo',
      references: ['frente'],
      modelSex: 'feminino',
      modelEthnicity: 'negra',
      modelHairColor: 'preto',
      modelHairCut: 'cacheado-crespo',
      modelHairLength: 'medio',
      modelOutfitStyle: 'alfaiataria-minimal',
      modelPose: 'encostado-parede',
    };

    const withAppearance = buildPrompt(customModelState);
    expect(withAppearance).toContain('Modelo: modelo feminina, etnia negra');
    expect(withAppearance).toContain(
      'cabelo preto, cachos/crespo volumoso natural, comprimento médio'
    );
    expect(withAppearance).toContain('vestindo alfaiataria minimalista');
    expect(withAppearance).toContain('encostado lateralmente ou de costas na parede');

    const withModelRef = buildPrompt({
      ...customModelState,
      modelReference: true,
    });
    expect(withModelRef).not.toContain('modelo feminina');
    expect(withModelRef).not.toContain('etnia negra');
    expect(withModelRef).toContain(
      'cabelo preto, cachos/crespo volumoso natural, comprimento médio'
    );
    expect(withModelRef).toContain('vestindo alfaiataria minimalista');
    expect(withModelRef).toContain('encostado lateralmente ou de costas na parede');
    expect(withModelRef).toContain('Referência de modelo/pessoa (OBRIGATÓRIO):');

    const stillMode = buildPrompt({
      ...customModelState,
      mode: 'still',
    });
    expect(stillMode).not.toContain('Modelo:');
  });

  it('detects all 9 built-in direction presets accurately with valid reference images and no token duplication', () => {
    expect(DIRECTION_PRESETS.length).toBe(9);

    for (const preset of DIRECTION_PRESETS) {
      const state: PromptDirectorState = {
        ...DEFAULT_STATE,
        ...preset.values,
        activePreset: preset.id,
      };
      expect(detectMatchingPreset({ ...state, activePreset: null })).toBe(preset.id);
      const summary = buildDirectionSummary(state);
      expect(summary).toContain(preset.label);

      expect(preset.imageUrl).toMatch(/^\.\/presets\/[a-z0-9-]+\.jpg$/);

      const prompt = buildPrompt(state);
      const ektarMatches = prompt.match(/Kodak Ektar 100/g) ?? [];
      expect(ektarMatches.length).toBeLessThanOrEqual(1);
    }
  });

  it('generates clean scene/subject prompt without product fidelity lock when includeProduct is false', () => {
    const openPt = buildPrompt({
      ...DEFAULT_STATE,
      includeProduct: false,
      format: 'outro',
      language: 'pt',
    });
    expect(openPt).not.toContain('[TRAVA DE FIDELIDADE');
    expect(openPt).not.toContain('[PRODUTO]');
    expect(openPt).toContain('[CENA]');

    const withModelPt = buildPrompt({
      ...DEFAULT_STATE,
      includeProduct: false,
      mode: 'com-modelo',
      language: 'pt',
    });
    expect(withModelPt).toContain('[SUJEITO]');

    const baseStillEn = buildPrompt({
      ...DEFAULT_STATE,
      includeProduct: false,
      mode: 'still',
      language: 'en',
    });
    expect(baseStillEn).not.toContain('[100% FIDELITY LOCK');
    expect(baseStillEn).not.toContain('[SUBJECT]');
    expect(baseStillEn).toContain('[SCENE / STILL]');
  });
});
