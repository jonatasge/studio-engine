import {
  ANGLE_OPTIONS,
  ANGLE_STILL_OVERRIDES,
  ATTITUDE_OPTIONS,
  CAMERA_EFFECT_OPTIONS,
  CAMERA_EFFECT_STILL_OVERRIDES,
  CATEGORY_GROUNDING,
  FILM_OPTIONS,
  FORMAT_OPTIONS,
  FORMAT_STILL_OVERRIDES,
  FRAMING_OPTIONS,
  FRAMING_STILL_OVERRIDES,
  LENS_OPTIONS,
  LIGHTING_OPTIONS,
  MODE_OPTIONS,
  PRODUCT_CATEGORIES,
  REFERENCE_TYPES,
  SCENARIO_OPTIONS,
  findOption,
  findPreset,
} from './catalog';
import type {
  CameraAngleId,
  CameraEffectId,
  FormatId,
  FramingCompositionId,
  LightingId,
  PromptDirectorState,
  ScenarioId,
  ShootingModeId,
} from '../types/prompt';

export function resolveFormatPrompt(
  format: FormatId,
  mode: ShootingModeId,
  isEn: boolean
): string {
  if (mode === 'still') {
    const override = FORMAT_STILL_OVERRIDES[format];
    if (override) {
      return isEn ? override.en : override.pt;
    }
  }
  const opt = findOption(FORMAT_OPTIONS, format);
  return isEn ? opt.promptEn : opt.promptPt;
}

export function resolveAnglePrompt(
  angle: CameraAngleId,
  mode: ShootingModeId,
  isEn: boolean
): string {
  if (mode === 'still') {
    const override = ANGLE_STILL_OVERRIDES[angle];
    if (override) {
      return isEn ? override.en : override.pt;
    }
  }
  const opt = findOption(ANGLE_OPTIONS, angle);
  return isEn ? opt.promptEn : opt.promptPt;
}

export function resolveFramingPrompt(
  framing: FramingCompositionId,
  mode: ShootingModeId,
  isEn: boolean
): string {
  if (mode === 'still') {
    const override = FRAMING_STILL_OVERRIDES[framing];
    if (override) {
      return isEn ? override.en : override.pt;
    }
  }
  const opt = findOption(FRAMING_OPTIONS, framing);
  return isEn ? opt.promptEn : opt.promptPt;
}

export function resolveCameraEffectPrompt(
  cameraEffect: CameraEffectId,
  mode: ShootingModeId,
  isEn: boolean
): string {
  if (mode === 'still') {
    const override = CAMERA_EFFECT_STILL_OVERRIDES[cameraEffect];
    if (override) {
      return isEn ? override.en : override.pt;
    }
  }
  const opt = findOption(CAMERA_EFFECT_OPTIONS, cameraEffect);
  return isEn ? opt.promptEn : opt.promptPt;
}

function cleanText(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

/**
 * Resolves Scenario + Lighting together so contrasting/unusual combinations
 * become concrete, physically coherent scenes instead of contradictory generic strings
 * (e.g. wet asphalt + midday sun never prints "at night" alongside "midday sun").
 */
function resolveScenarioForLighting(
  scenario: ScenarioId,
  lighting: LightingId,
  isEn: boolean
): string {
  // Wet asphalt under midday sun -> daytime rain-slicked dark urban asphalt
  if (scenario === 'asfalto-molhado-noite' && lighting === 'sol-brutal') {
    return isEn
      ? 'Rain-slicked dark urban asphalt pavement under harsh daylight glare with crisp mirror reflections in shallow puddles'
      : 'Asfalto urbano escuro recém-molhado sob brilho solar intenso com reflexos secos em poças rasas';
  }

  // Flat cobalt sky under night mixed light -> deep blue-hour twilight sky
  if (scenario === 'ceu-azul-chapado' && lighting === 'luz-mista-noturna') {
    return isEn
      ? 'Deep cobalt blue-hour twilight sky devoid of clouds acting as a stark dark graphic backdrop'
      : 'Céu azul-cobalto profundo de hora azul crepuscular sem nuvens como plano gráfico escuro';
  }

  // Car interior under brutal noon sun -> harsh sunlight slashing through glass
  if (scenario === 'interior-carro' && lighting === 'sol-brutal') {
    return isEn
      ? 'Dark leather car interior shot through open side window with hard sunlight bars cutting across seats and door trim'
      : 'Interior de carro em couro escuro fotografado pela janela aberta com faixas de sol duro cortando bancos e porta';
  }

  // Car interior under night mixed light -> wet/reflective glass night frame
  if (scenario === 'interior-carro' && lighting === 'luz-mista-noturna') {
    return isEn
      ? 'Car interior shot from outside through side glass at night, faint streetlamp reflections layered across dark cabin leather'
      : 'Interior de carro fotografado de fora através do vidro lateral à noite, reflexos sutis de postes sobre o couro escuro da cabine';
  }

  const base = findOption(SCENARIO_OPTIONS, scenario);
  return isEn ? base.promptEn : base.promptPt;
}

function buildFidelityLock(state: PromptDirectorState): string {
  const isEn = state.language === 'en';
  const isGemini = state.targetModel === 'gemini-nano-banana';
  const refLabels = state.references
    .map((id) => {
      const opt = findOption(REFERENCE_TYPES, id);
      return isEn ? opt.promptEn : opt.promptPt;
    })
    .filter(Boolean);

  if (isEn) {
    if (isGemini) {
      const refsPart =
        refLabels.length > 0
          ? ` Locked attached views in this chat: ${refLabels.join(', ')}.`
          : ' Use the attached reference images in this chat as the sole geometric truth.';
      return (
        `[100% FIDELITY LOCK — NANO BANANA / GEMINI] Generate one photorealistic photograph reproducing the product from the attached references with 100% geometric, color, proportion, and material fidelity. ` +
        `Never smooth, redesign, symmetrize, or standardize irregular/organic shapes, seams, textures, or logos. ` +
        `Discard the reference background, lighting, and staging completely — transfer only the exact physical product into the new scene with recalculated reflections and contact shadows.${refsPart}`
      );
    }

    const refsPart = refLabels.length > 0 ? ` Locked views: ${refLabels.join(', ')}.` : '';
    return (
      `[100% FIDELITY LOCK] Reproduce the reference product with 100% geometric, color, proportion, and material fidelity. ` +
      `Never smooth, redesign, symmetrize, or standardize irregular/organic contours, seams, textures, or logos. ` +
      `Completely ignore original reference background, lighting, and staging — place only the exact physical object in the scene below.${refsPart}`
    );
  }

  if (isGemini) {
    const refsPart =
      refLabels.length > 0
        ? ` Vistas anexadas neste chat travadas: ${refLabels.join(', ')}.`
        : ' Trate as imagens anexadas neste chat como única verdade geométrica do produto.';
    return (
      `[TRAVA DE FIDELIDADE 100% — NANO BANANA / GEMINI] Gere uma única fotografia fotorrealista reproduzindo o produto das imagens anexadas com 100% de fidelidade geométrica, cromática, proporcional e de materiais. ` +
      `Proibido suavizar, redesenhar, simetrizar ou padronizar formas irregulares/orgânicas, costuras, texturas ou logos. ` +
      `Ignore completamente fundo, luz e cenário originais das referências — transplante apenas o objeto físico exato para a cena abaixo com reflexos e sombras recalculados.${refsPart}`
    );
  }

  const refsPart = refLabels.length > 0 ? ` Vistas travadas: ${refLabels.join(', ')}.` : '';
  return (
    `[TRAVA DE FIDELIDADE 100%] Reproduza o produto de referência com 100% de fidelidade geométrica, cromática, proporcional e de materiais. ` +
    `Proibido suavizar, redesenhar, simetrizar ou padronizar formas irregulares/orgânicas, costuras, texturas ou logos. ` +
    `Ignore completamente fundo, luz e cenário originais da referência — insira apenas o objeto físico exato na cena abaixo.${refsPart}`
  );
}

function buildSubjectBlock(state: PromptDirectorState): string {
  const isEn = state.language === 'en';
  const category = findOption(PRODUCT_CATEGORIES, state.category);
  const grounding = CATEGORY_GROUNDING[state.category];
  const brand = cleanText(state.brandName);
  const description = cleanText(state.productDescription);

  const groundingText =
    state.mode === 'com-modelo'
      ? isEn
        ? grounding.withModelEn
        : grounding.withModelPt
      : isEn
        ? grounding.stillEn
        : grounding.stillPt;

  const metaParts: string[] = [];
  if (brand) {
    metaParts.push(isEn ? `Brand: ${brand}` : `Marca: ${brand}`);
  }
  metaParts.push(isEn ? `Category: ${category.promptEn}` : `Categoria: ${category.promptPt}`);

  const lines: string[] = [];
  if (isEn) {
    lines.push(`[SUBJECT] ${metaParts.join(' | ')}.`);
    if (description) {
      lines.push(`Exact build: ${description}`);
    }
    lines.push(`Physical grounding: ${groundingText}.`);
  } else {
    lines.push(`[PRODUTO] ${metaParts.join(' | ')}.`);
    if (description) {
      lines.push(`Construção exata: ${description}`);
    }
    lines.push(`Integração física: ${groundingText}.`);
  }

  return lines.join('\n');
}

function buildDirectionBlock(state: PromptDirectorState): string {
  const isEn = state.language === 'en';
  const preset = findPreset(state.activePreset);
  const formatText = resolveFormatPrompt(state.format, state.mode, isEn);
  const mode = findOption(MODE_OPTIONS, state.mode);
  const scenarioText = resolveScenarioForLighting(state.scenario, state.lighting, isEn);
  const lighting = findOption(LIGHTING_OPTIONS, state.lighting);
  const lens = findOption(LENS_OPTIONS, state.lens);
  const cameraEffectText =
    state.cameraEffect !== 'natural'
      ? resolveCameraEffectPrompt(state.cameraEffect, state.mode, isEn)
      : '';
  const angleText = resolveAnglePrompt(state.angle, state.mode, isEn);
  const framingText = resolveFramingPrompt(state.framing, state.mode, isEn);
  const film = findOption(FILM_OPTIONS, state.film);
  const attitude = findOption(ATTITUDE_OPTIONS, state.attitude);

  const lines: string[] = [];

  if (isEn) {
    lines.push(`[DIRECTION] ${formatText}. ${mode.promptEn}.`);
    lines.push(`Set: ${scenarioText}.`);
    lines.push(`Lighting: ${lighting.promptEn}.`);
    lines.push(`Lens & Optics: ${lens.promptEn}${preset ? `; ${preset.directiveEn}` : ''}.`);
    if (cameraEffectText) {
      lines.push(`Camera & Shutter Effect: ${cameraEffectText}.`);
    }
    lines.push(`Camera Angle: ${angleText}.`);
    lines.push(`Framing & Composition: ${framingText}.`);
    lines.push(`Film/Finish: ${film.promptEn}.`);
    if (state.mode === 'com-modelo') {
      lines.push(`Subject Action: ${attitude.promptEn}.`);
    }
    if (state.targetModel === 'gemini-nano-banana') {
      lines.push('Output: single full-bleed photograph, zero overlaid text, borders, or watermarks.');
    }
  } else {
    lines.push(`[DIREÇÃO] ${formatText}. ${mode.promptPt}.`);
    lines.push(`Cenário: ${scenarioText}.`);
    lines.push(`Iluminação: ${lighting.promptPt}.`);
    lines.push(`Lente & Óptica: ${lens.promptPt}${preset ? `; ${preset.directivePt}` : ''}.`);
    if (cameraEffectText) {
      lines.push(`Efeito de Câmera & Obturador: ${cameraEffectText}.`);
    }
    lines.push(`Ângulo de Câmera: ${angleText}.`);
    lines.push(`Plano & Composição: ${framingText}.`);
    lines.push(`Película/Acabamento: ${film.promptPt}.`);
    if (state.mode === 'com-modelo') {
      lines.push(`Atitude/Ação: ${attitude.promptPt}.`);
    }
    if (state.targetModel === 'gemini-nano-banana') {
      lines.push('Saída: fotografia única sangrada, sem textos sobrepostos, molduras ou marcas d’água.');
    }
  }

  return lines.join('\n');
}

function buildAntiAiLock(state: PromptDirectorState): string {
  const isEn = state.language === 'en';
  const isModel = state.mode === 'com-modelo';

  if (isEn) {
    if (isModel) {
      return '[ANTI-AI LOCK] No plastic/airbrushed skin, no flat softbox fill, no generic stock sets, no stiff catalog poses, no 3D/CGI gloss. Require real skin pores, unretouched hands, natural fabric creases, decisive shadow contrast, true lens optics, and organic grain.';
    }
    return '[ANTI-AI LOCK] No CGI/3D render polish, no flat softbox wash, no generic stock backdrops, no floating objects without contact shadows. Require real surface micro-imperfections, tactile material grain, solid contact shadows, decisive light-to-shadow contrast, and organic film grain.';
  }

  if (isModel) {
    return '[TRAVA ANTI-IA] Proibido pele plástica/retocada, luz difusa chapada, cenário genérico de banco de imagem, pose estática de catálogo e brilho CGI. Exigido poros reais, mãos naturais sem retoque, vincos reais de tecido, contraste marcado de sombra e grão orgânico.';
  }
  return '[TRAVA ANTI-IA] Proibido acabamento plástico de render 3D/CGI, luz difusa chapada, fundo genérico de banco de imagem e objeto flutuante sem sombra de contato. Exigido micro-imperfeições reais de superfície, textura tátil autêntica, sombra de contato firme, contraste marcado e grão orgânico.';
}

export function buildPrompt(state: PromptDirectorState): string {
  const sections = [
    buildFidelityLock(state),
    buildSubjectBlock(state),
    buildDirectionBlock(state),
  ];

  if (state.antiAiLock) {
    sections.push(buildAntiAiLock(state));
  }

  return sections.join('\n\n');
}

export function buildDirectionSummary(state: PromptDirectorState): string {
  const preset = findPreset(state.activePreset);
  const lighting = findOption(LIGHTING_OPTIONS, state.lighting);
  const lens = findOption(LENS_OPTIONS, state.lens);
  const cameraEffect = findOption(CAMERA_EFFECT_OPTIONS, state.cameraEffect);
  const angle = findOption(ANGLE_OPTIONS, state.angle);
  const framing = findOption(FRAMING_OPTIONS, state.framing);
  const film = findOption(FILM_OPTIONS, state.film);

  const specs = [
    lighting.shortLabel ?? lighting.label,
    lens.shortLabel ?? lens.label,
    cameraEffect.id !== 'natural' ? (cameraEffect.shortLabel ?? cameraEffect.label) : '',
    angle.id !== 'nivel-olhos' ? (angle.shortLabel ?? angle.label) : '',
    framing.id !== 'plano-medio' ? (framing.shortLabel ?? framing.label) : '',
    film.shortLabel ?? film.label,
  ].filter(Boolean);

  return preset ? `${preset.label} · ${specs.join(' · ')}` : specs.join(' · ');
}
