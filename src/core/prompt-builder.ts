import {
  ANGLE_HORIZONTAL_OPTIONS,
  ANGLE_ROLL_OPTIONS,
  ANGLE_STILL_OVERRIDES,
  ANGLE_VERTICAL_OPTIONS,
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
  MODEL_ETHNICITY_OPTIONS,
  MODEL_HAIR_COLOR_OPTIONS,
  MODEL_HAIR_CUT_OPTIONS,
  MODEL_HAIR_LENGTH_OPTIONS,
  MODEL_OUTFIT_STYLE_OPTIONS,
  MODEL_POSE_OPTIONS,
  MODEL_SEX_OPTIONS,
  MODE_OPTIONS,
  PRODUCT_CATEGORIES,
  REFERENCE_TYPES,
  SCENARIO_OPTIONS,
  findOption,
  findPreset,
} from './catalog';
import type {
  AngleHorizontalId,
  AngleRollId,
  AngleVerticalId,
  AttitudeId,
  CameraEffectId,
  CustomFieldKey,
  FormatId,
  FramingCompositionId,
  LensId,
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
  angleVertical: AngleVerticalId,
  angleHorizontal: AngleHorizontalId,
  angleRoll: AngleRollId,
  mode: ShootingModeId,
  isEn: boolean
): string {
  const verticalText =
    mode === 'still' && ANGLE_STILL_OVERRIDES[angleVertical]
      ? isEn
        ? ANGLE_STILL_OVERRIDES[angleVertical]!.en
        : ANGLE_STILL_OVERRIDES[angleVertical]!.pt
      : (() => {
          const opt = findOption(ANGLE_VERTICAL_OPTIONS, angleVertical);
          return isEn ? opt.promptEn : opt.promptPt;
        })();

  // 90° overhead has no horizon to tilt and no front/side/back yaw
  if (angleVertical === 'vista-topo') {
    return verticalText;
  }

  const parts: string[] = [verticalText];

  if (angleHorizontal !== 'frontal') {
    const horizText =
      mode === 'still' && ANGLE_STILL_OVERRIDES[angleHorizontal]
        ? isEn
          ? ANGLE_STILL_OVERRIDES[angleHorizontal]!.en
          : ANGLE_STILL_OVERRIDES[angleHorizontal]!.pt
        : (() => {
            const opt = findOption(ANGLE_HORIZONTAL_OPTIONS, angleHorizontal);
            return isEn ? opt.promptEn : opt.promptPt;
          })();
    parts.push(horizText);
  }

  if (angleRoll !== 'reto') {
    const rollOpt = findOption(ANGLE_ROLL_OPTIONS, angleRoll);
    parts.push(isEn ? rollOpt.promptEn : rollOpt.promptPt);
  } else if (angleVertical === 'nivel-olhos' && angleHorizontal === 'frontal') {
    const rollOpt = findOption(ANGLE_ROLL_OPTIONS, angleRoll);
    parts.push(isEn ? rollOpt.promptEn : rollOpt.promptPt);
  }

  return parts.join(', ');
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
  isEn: boolean,
  scenario?: ScenarioId,
  lighting?: LightingId
): string {
  if (
    cameraEffect === 'longa-exposicao-fluxo' &&
    mode === 'com-modelo' &&
    (scenario === 'elevador-inox' || scenario === 'interior-carro' || scenario === 'estudio-cru')
  ) {
    if (scenario === 'interior-carro') {
      return isEn
        ? 'Slow-shutter long exposure (1/2s–1s): subject and product razor-sharp inside the cabin while exterior street lights and passing traffic streak across the glass'
        : 'Longa exposição (1/2s–1s): sujeito e produto nítidos na cabine enquanto luzes externas e tráfego viram rastros borrados pelo vidro';
    }
    if (scenario === 'elevador-inox') {
      return isEn
        ? 'Tripod long exposure (1/2s–1s): subject and product motionless and sharp while elevator doors and hall lights create soft motion streaks'
        : 'Longa exposição em tripé (1/2s–1s): sujeito e produto cravados em nitidez enquanto portas ou reflexos metálicos criam rastros sutis de movimento';
    }
    return isEn
      ? 'Tripod long exposure (1/2s–1s): subject and product tack-sharp and still while background light sweeps or moving fabric trails into fluid blur'
      : 'Longa exposição em tripé (1/2s–1s): sujeito e produto imóveis em nitidez enquanto movimento de tecido ou luz no fundo vira rastro fluido borrado';
  }

  if (cameraEffect === 'shutter-drag-flash' && lighting === 'sol-brutal') {
    return isEn
      ? 'Rear-curtain fill flash with slow shutter drag: strobe locks subject sharpness while bright daylight movement leaves subtle directional trails'
      : 'Flash de preenchimento com arrasto de obturador: flash trava a nitidez do sujeito enquanto o movimento sob luz intensa deixa rastros sutis';
  }

  if (mode === 'still') {
    const override = CAMERA_EFFECT_STILL_OVERRIDES[cameraEffect];
    if (override) {
      return isEn ? override.en : override.pt;
    }
  }
  const opt = findOption(CAMERA_EFFECT_OPTIONS, cameraEffect);
  return isEn ? opt.promptEn : opt.promptPt;
}

const DEFAULT_LENS_APERTURE: Partial<Record<LensId, string>> = {
  '35mm-editorial': 'f/4',
  '50mm-anamorfica': 'f/2.8',
  '85mm-retrato': 'f/5.6',
  'macro-detalhes': 'f/8',
};

export function resolveLensPrompt(
  lens: LensId,
  cameraEffect: CameraEffectId,
  framing: FramingCompositionId,
  isEn: boolean
): string {
  if (lens === 'macro-detalhes' && (framing === 'plano-aberto' || framing === 'corpo-inteiro')) {
    const fStop = cameraEffect === 'natural' ? (isEn ? ' at f/8' : ' em f/8') : '';
    return isEn
      ? `100mm high-resolution lens${fStop}, preserving crisp material texture and construction across the wider frame`
      : `Lente 100mm de alta definição${fStop}, preservando microtextura e construção do produto no plano aberto`;
  }

  const opt = findOption(LENS_OPTIONS, lens);
  const base = isEn ? opt.promptEn : opt.promptPt;
  const aperture = cameraEffect === 'natural' ? DEFAULT_LENS_APERTURE[lens] : undefined;
  if (!aperture) return base;

  return isEn ? `${base} (${aperture})` : `${base} (${aperture})`;
}

export function resolveAttitudePrompt(
  attitude: AttitudeId,
  angleHorizontal: AngleHorizontalId,
  framing: FramingCompositionId,
  isEn: boolean
): string {
  if (attitude === 'enquadramento-assimetrico' && framing === 'simetrico') {
    return isEn
      ? 'Controlled off-balance posture subtly breaking the symmetrical frame without cutting off the subject'
      : 'Postura contida quebrando sutilmente a rigidez do eixo simétrico sem cortar o sujeito na borda';
  }

  if (attitude === 'olhar-dominante' && angleHorizontal === 'vista-costas') {
    return isEn
      ? 'Dominant back-view posture with a subtle three-quarter head turn asserting confident presence'
      : 'Postura dominante de costas com leve giro de perfil em três quartos impondo presença';
  }

  const opt = findOption(ATTITUDE_OPTIONS, attitude);
  return isEn ? opt.promptEn : opt.promptPt;
}

function cleanText(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

function isFieldActive(key: CustomFieldKey, id: string, state: PromptDirectorState): boolean {
  if (id !== 'outro' && id !== 'livre') return true;
  if (id === 'outro') {
    return cleanText(state.customValues[key] ?? '').length > 0 || state.explicitOutros.includes(key);
  }
  return false;
}

function resolveCustomOrFree(
  key: CustomFieldKey,
  id: string,
  state: PromptDirectorState,
  fallbackText: string,
  tracker: { hasEmptyOutro: boolean }
): string {
  const isEn = state.language === 'en';
  if (id === 'outro') {
    const custom = cleanText(state.customValues[key] ?? '');
    if (custom) return custom;
    tracker.hasEmptyOutro = true;
    if (state.targetModel === 'gemini-nano-banana') {
      return isEn
        ? '[PROPOSE NON-TRADITIONAL OPTIONS]'
        : '[PROPOR OPÇÕES FORA DO PADRÃO]';
    }
    return isEn
      ? 'unconventional, non-traditional creative choice'
      : 'escolha criativa não-convencional fora do padrão tradicional';
  }
  return fallbackText;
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

  // Natural muted sky under night mixed light -> deep blue-hour twilight sky
  if (scenario === 'ceu-azul-chapado' && lighting === 'luz-mista-noturna') {
    return isEn
      ? 'Deep muted blue-hour twilight sky devoid of clouds acting as a natural dark atmospheric backdrop'
      : 'Céu limpo de hora azul crepuscular em gradiente azul-acinzentado escuro natural sem nuvens';
  }

  // Car interior under brutal noon sun -> harsh sunlight slashing through glass
  if (scenario === 'interior-carro' && lighting === 'sol-brutal') {
    return isEn
      ? 'Leather car interior shot through side glass with hard sunlight bars cutting across seats and door trim'
      : 'Interior automotivo em couro fotografado pelo vidro lateral com faixas de sol duro cortando bancos e porta';
  }

  // Car interior under night mixed light -> wet/reflective glass night frame
  if (scenario === 'interior-carro' && lighting === 'luz-mista-noturna') {
    return isEn
      ? 'Car interior shot from outside through side glass at night, streetlamp reflections layered across leather cabin'
      : 'Interior automotivo fotografado de fora através do vidro lateral à noite, reflexos de postes sobre o couro da cabine';
  }

  // Stainless elevator under brutal noon sun -> panoramic glass+steel elevator
  if (scenario === 'elevador-inox' && lighting === 'sol-brutal') {
    return isEn
      ? 'Panoramic brushed stainless-steel and glass elevator cabin receiving harsh vertical midday sunlight'
      : 'Cabine de elevador panorâmico em aço inox escovado e vidro recebendo sol direto vertical de meio-dia';
  }

  // Raw studio under brutal noon sun -> industrial skylight studio
  if (scenario === 'estudio-cru' && lighting === 'sol-brutal') {
    return isEn
      ? 'Raw concrete/white-cyclorama daylight studio with high industrial skylight letting in unfiltered midday sun'
      : 'Estúdio cru com claraboia industrial alta deixando entrar sol direto vertical de meio-dia sem difusão';
  }

  // Raw studio under night mixed light -> practical neon & tungsten studio set
  if (scenario === 'estudio-cru' && lighting === 'luz-mista-noturna') {
    return isEn
      ? 'Raw studio set at night lit by mixed practical neon tubes and 3200K tungsten stands'
      : 'Estúdio cru à noite iluminado por tubos néon e refletores tungstênio 3200K mistos';
  }

  // Wet night asphalt with negative fill -> controlled street night lighting
  if (scenario === 'asfalto-molhado-noite' && lighting === 'estudio-negative-fill') {
    return isEn
      ? 'Wet dark urban asphalt street at night with controlled directional key and black flags blocking ambient spill'
      : 'Rua de asfalto escuro molhado à noite com luz principal controlada e bandeiras pretas bloqueando luz dispersa';
  }

  // Clear muted sky under dramatic backlight -> low off-camera sun rim
  if (scenario === 'ceu-azul-chapado' && lighting === 'contraluz-dramatica') {
    return isEn
      ? 'Cloudless muted slate-blue sky gradient backdrop with low off-frame sun behind the subject carving a crisp rim light'
      : 'Fundo de céu limpo sem nuvens em gradiente azul levemente acinzentado com sol baixo fora de quadro recortando a silhueta';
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
          : ' Attached references are the sole geometric truth.';
      return (
        `[100% FIDELITY LOCK — NANO BANANA / GEMINI] Reproduce the attached product with 100% geometric, color, and material fidelity. ` +
        `Never smooth, redesign, or standardize irregular/organic shapes, seams, textures, or logos. ` +
        `Discard the reference background, lighting, and staging completely — recalculate reflections and contact shadows for the new scene.${refsPart}`
      );
    }

    const refsPart = refLabels.length > 0 ? ` Locked views: ${refLabels.join(', ')}.` : '';
    return (
      `[100% FIDELITY LOCK] Reproduce the reference product with 100% geometric, color, and material fidelity. ` +
      `Never smooth, redesign, or standardize irregular/organic contours, seams, textures, or logos. ` +
      `Discard the reference background, lighting, and staging completely.${refsPart}`
    );
  }

  if (isGemini) {
    const refsPart =
      refLabels.length > 0
        ? ` Vistas anexadas neste chat travadas: ${refLabels.join(', ')}.`
        : ' As imagens anexadas neste chat são a única verdade geométrica.';
    return (
      `[TRAVA DE FIDELIDADE 100% — NANO BANANA / GEMINI] Reproduza o produto das imagens anexadas com 100% de fidelidade geométrica, cromática e de materiais. ` +
      `Proibido suavizar, redesenhar ou padronizar formas irregulares/orgânicas, costuras, texturas ou logos. ` +
      `Ignore completamente fundo, luz e cenário originais, recalculando reflexos e sombras de contato na nova cena.${refsPart}`
    );
  }

  const refsPart = refLabels.length > 0 ? ` Vistas travadas: ${refLabels.join(', ')}.` : '';
  return (
    `[TRAVA DE FIDELIDADE 100%] Reproduza o produto com 100% de fidelidade geométrica, cromática e de materiais. ` +
    `Proibido suavizar, redesenhar ou padronizar formas irregulares/orgânicas, costuras, texturas ou logos. ` +
    `Ignore completamente fundo, luz e cenário originais.${refsPart}`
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

function resolveModelAppearanceLine(
  state: PromptDirectorState,
  tracker: { hasEmptyOutro: boolean }
): string | null {
  if (state.mode === 'still' || state.references.includes('modelo-cenario')) {
    return null;
  }

  const isEn = state.language === 'en';
  const pick = <T extends string>(
    key: CustomFieldKey,
    list: readonly { id: T; promptPt: string; promptEn: string }[],
    id: T
  ): string => {
    if (!isFieldActive(key, id, state)) return '';
    if (id === 'outro') {
      return resolveCustomOrFree(key, id, state, '', tracker);
    }
    const opt = list.find((item) => item.id === id);
    if (!opt) return '';
    return isEn ? opt.promptEn : opt.promptPt;
  };

  const hairParts = [
    pick('modelHairColor', MODEL_HAIR_COLOR_OPTIONS, state.modelHairColor),
    pick('modelHairCut', MODEL_HAIR_CUT_OPTIONS, state.modelHairCut),
    pick('modelHairLength', MODEL_HAIR_LENGTH_OPTIONS, state.modelHairLength),
  ].filter(Boolean);

  const parts = [
    pick('modelSex', MODEL_SEX_OPTIONS, state.modelSex),
    pick('modelEthnicity', MODEL_ETHNICITY_OPTIONS, state.modelEthnicity),
    hairParts.length > 0 ? hairParts.join(', ') : '',
    pick('modelOutfitStyle', MODEL_OUTFIT_STYLE_OPTIONS, state.modelOutfitStyle),
    pick('modelPose', MODEL_POSE_OPTIONS, state.modelPose),
  ].filter(Boolean);

  if (parts.length === 0) return null;
  return isEn ? `Model: ${parts.join(', ')}.` : `Modelo: ${parts.join(', ')}.`;
}

function buildDirectionBlock(state: PromptDirectorState): string {
  const isEn = state.language === 'en';
  const tracker = { hasEmptyOutro: false };
  const preset = findPreset(state.activePreset);

  const formatActive = isFieldActive('format', state.format, state);
  const modeActive = isFieldActive('mode', state.mode, state);
  const scenarioActive = isFieldActive('scenario', state.scenario, state);
  const lightingActive = isFieldActive('lighting', state.lighting, state);
  const lensActive = isFieldActive('lens', state.lens, state);
  const cameraEffectActive =
    state.cameraEffect !== 'natural' && isFieldActive('cameraEffect', state.cameraEffect, state);
  const angleVActive = isFieldActive('angleVertical', state.angleVertical, state);
  const angleHActive =
    state.angleVertical !== 'vista-topo' &&
    state.angleHorizontal !== 'frontal' &&
    isFieldActive('angleHorizontal', state.angleHorizontal, state);
  const angleRActive =
    state.angleVertical !== 'vista-topo' &&
    state.angleRoll !== 'reto' &&
    isFieldActive('angleRoll', state.angleRoll, state);
  const framingActive = isFieldActive('framing', state.framing, state);
  const filmActive = isFieldActive('film', state.film, state);
  const attitudeActive = state.mode !== 'still' && isFieldActive('attitude', state.attitude, state);

  const formatText = formatActive
    ? resolveCustomOrFree('format', state.format, state, resolveFormatPrompt(state.format, state.mode, isEn), tracker)
    : '';
  const modeOpt = findOption(MODE_OPTIONS, state.mode);
  const modeText = modeActive
    ? resolveCustomOrFree('mode', state.mode, state, isEn ? modeOpt.promptEn : modeOpt.promptPt, tracker)
    : '';
  const scenarioText = scenarioActive
    ? resolveCustomOrFree('scenario', state.scenario, state, resolveScenarioForLighting(state.scenario, state.lighting, isEn), tracker)
    : '';
  const lightingOpt = findOption(LIGHTING_OPTIONS, state.lighting);
  const lightingText = lightingActive
    ? resolveCustomOrFree('lighting', state.lighting, state, isEn ? lightingOpt.promptEn : lightingOpt.promptPt, tracker)
    : '';
  const lensText = lensActive
    ? resolveCustomOrFree('lens', state.lens, state, resolveLensPrompt(state.lens, state.cameraEffect, state.framing, isEn), tracker)
    : '';
  const cameraEffectText = cameraEffectActive
    ? resolveCustomOrFree(
        'cameraEffect',
        state.cameraEffect,
        state,
        resolveCameraEffectPrompt(state.cameraEffect, state.mode, isEn, state.scenario, state.lighting),
        tracker
      )
    : '';

  const angleParts: string[] = [];
  if (angleVActive) {
    if (state.angleVertical === 'outro') {
      angleParts.push(resolveCustomOrFree('angleVertical', state.angleVertical, state, '', tracker));
    } else {
      angleParts.push(resolveAnglePrompt(state.angleVertical, 'frontal', 'reto', state.mode, isEn));
    }
  }
  if (angleHActive) {
    if (state.angleHorizontal === 'outro') {
      angleParts.push(resolveCustomOrFree('angleHorizontal', state.angleHorizontal, state, '', tracker));
    } else {
      const hOpt = findOption(ANGLE_HORIZONTAL_OPTIONS, state.angleHorizontal);
      const hOverride = state.mode === 'still' ? ANGLE_STILL_OVERRIDES[state.angleHorizontal] : undefined;
      angleParts.push(hOverride ? (isEn ? hOverride.en : hOverride.pt) : isEn ? hOpt.promptEn : hOpt.promptPt);
    }
  }
  if (angleRActive) {
    if (state.angleRoll === 'outro') {
      angleParts.push(resolveCustomOrFree('angleRoll', state.angleRoll, state, '', tracker));
    } else {
      const rOpt = findOption(ANGLE_ROLL_OPTIONS, state.angleRoll);
      angleParts.push(isEn ? rOpt.promptEn : rOpt.promptPt);
    }
  }
  const angleText = angleParts.join(', ');

  const framingText = framingActive
    ? resolveCustomOrFree('framing', state.framing, state, resolveFramingPrompt(state.framing, state.mode, isEn), tracker)
    : '';
  const filmOpt = findOption(FILM_OPTIONS, state.film);
  const filmText = filmActive
    ? resolveCustomOrFree('film', state.film, state, isEn ? filmOpt.promptEn : filmOpt.promptPt, tracker)
    : '';
  const attitudeText = attitudeActive
    ? resolveCustomOrFree(
        'attitude',
        state.attitude,
        state,
        resolveAttitudePrompt(state.attitude, state.angleHorizontal, state.framing, isEn),
        tracker
      )
    : '';
  const modelAppearanceLine = resolveModelAppearanceLine(state, tracker);

  const lines: string[] = [];
  const headerParts = [formatText, modeText].filter(Boolean);

  if (isEn) {
    lines.push(
      headerParts.length > 0
        ? `[DIRECTION] ${headerParts.join('. ')}.`
        : '[DIRECTION] Open creative direction — AI freely chooses unspecified parameters.'
    );
    if (scenarioText) lines.push(`Set: ${scenarioText}.`);
    if (lightingText) lines.push(`Lighting: ${lightingText}.`);
    if (lensText) lines.push(`Lens & Optics: ${lensText}${preset ? `; ${preset.directiveEn}` : ''}.`);
    if (cameraEffectText) lines.push(`Camera & Shutter Effect: ${cameraEffectText}.`);
    if (angleText) lines.push(`Camera Angle: ${angleText}.`);
    if (framingText) lines.push(`Framing & Composition: ${framingText}.`);
    if (filmText) lines.push(`Film/Finish: ${filmText}.`);
    if (modelAppearanceLine) lines.push(modelAppearanceLine);
    if (attitudeText) lines.push(`Subject Action: ${attitudeText}.`);
    if (tracker.hasEmptyOutro && state.targetModel === 'gemini-nano-banana') {
      lines.push(
        'Required action: for any field marked [PROPOSE NON-TRADITIONAL OPTIONS], propose 3 unconventional creative options and ask for my choice before generating the image.'
      );
    }
    if (state.targetModel === 'gemini-nano-banana') {
      lines.push('Output: single full-bleed photograph, zero overlaid text, borders, or watermarks.');
    }
  } else {
    lines.push(
      headerParts.length > 0
        ? `[DIREÇÃO] ${headerParts.join('. ')}.`
        : '[DIREÇÃO] Direção aberta — escolha criativa livre da IA para os parâmetros não especificados.'
    );
    if (scenarioText) lines.push(`Cenário: ${scenarioText}.`);
    if (lightingText) lines.push(`Iluminação: ${lightingText}.`);
    if (lensText) lines.push(`Lente & Óptica: ${lensText}${preset ? `; ${preset.directivePt}` : ''}.`);
    if (cameraEffectText) lines.push(`Efeito de Câmera & Obturador: ${cameraEffectText}.`);
    if (angleText) lines.push(`Ângulo de Câmera: ${angleText}.`);
    if (framingText) lines.push(`Plano & Composição: ${framingText}.`);
    if (filmText) lines.push(`Película/Acabamento: ${filmText}.`);
    if (modelAppearanceLine) lines.push(modelAppearanceLine);
    if (attitudeText) lines.push(`Atitude/Ação: ${attitudeText}.`);
    if (tracker.hasEmptyOutro && state.targetModel === 'gemini-nano-banana') {
      lines.push(
        'Ação obrigatória: para os itens marcados como [PROPOR OPÇÕES FORA DO PADRÃO], proponha 3 opções criativas fora do padrão tradicional e pergunte minha escolha antes de gerar a imagem.'
      );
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
  const isCleanDigital = state.film === 'medio-formato-cru';

  if (isEn) {
    const textureTail = isCleanDigital ? 'and crisp optical realism.' : 'and organic film grain.';
    if (isModel) {
      return `[ANTI-AI LOCK] No plastic/airbrushed skin, no CGI gloss, no stiff stock poses. Require real skin pores, natural hands, authentic fabric creases, ${textureTail}`;
    }
    return `[ANTI-AI LOCK] No CGI/3D render polish, no floating objects. Require real surface micro-imperfections, solid contact shadows, ${textureTail}`;
  }

  const textureTailPt = isCleanDigital ? 'e nitidez óptica real.' : 'e grão orgânico.';
  if (isModel) {
    return `[TRAVA ANTI-IA] Proibido pele plástica, brilho CGI e pose estática artificial. Exigido poros reais, mãos naturais, vincos reais de tecido ${textureTailPt}`;
  }
  return `[TRAVA ANTI-IA] Proibido render 3D/CGI plástico e objeto flutuante. Exigido micro-imperfeições reais de superfície, sombra de contato firme ${textureTailPt}`;
}

export function detectCombinationConflicts(state: PromptDirectorState): {
  warnings: string[];
  conflictingFields: Set<CustomFieldKey>;
} {
  const warnings: string[] = [];
  const conflictingFields = new Set<CustomFieldKey>();

  if (state.mode === 'com-modelo' && state.format === 'ecommerce-still') {
    warnings.push('E-commerce / Still combina melhor com o modo Still / Produto Isolado.');
    conflictingFields.add('mode');
    conflictingFields.add('format');
  }
  if (state.lens === 'macro-detalhes' && (state.framing === 'corpo-inteiro' || state.framing === 'plano-aberto')) {
    warnings.push('Macro 100mm conflita com Plano Aberto/Corpo Inteiro (adaptado no prompt para 100mm à distância).');
    conflictingFields.add('lens');
    conflictingFields.add('framing');
  }
  if (state.angleHorizontal === 'ponto-de-vista-pov' && state.framing === 'sobre-ombro') {
    warnings.push('POV (1ª pessoa) e Sobre o Ombro (3ª pessoa) são perspectivas opostas.');
    conflictingFields.add('angleHorizontal');
    conflictingFields.add('framing');
  }
  if (state.mode === 'com-modelo' && state.angleHorizontal === 'vista-costas' && state.framing === 'close-up') {
    warnings.push('Close-up no rosto conflita com Vista de costas.');
    conflictingFields.add('angleHorizontal');
    conflictingFields.add('framing');
  }
  if (state.mode !== 'still' && state.framing === 'simetrico' && state.attitude === 'enquadramento-assimetrico') {
    warnings.push('Composição Simétrica conflita com Corte Assimétrico.');
    conflictingFields.add('framing');
    conflictingFields.add('attitude');
  }
  if (state.mode !== 'still' && state.angleHorizontal === 'vista-costas' && state.attitude === 'olhar-dominante') {
    warnings.push('Vista de costas conflita com Olhar dominante para a lente.');
    conflictingFields.add('angleHorizontal');
    conflictingFields.add('attitude');
  }
  if (state.lighting === 'sol-brutal' && state.cameraEffect === 'shutter-drag-flash') {
    warnings.push('Flash + Arrasto noturno conflita com Sol brutal de meio-dia.');
    conflictingFields.add('lighting');
    conflictingFields.add('cameraEffect');
  }

  return { warnings, conflictingFields };
}

export function detectCombinationWarnings(state: PromptDirectorState): string[] {
  return detectCombinationConflicts(state).warnings;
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
  const angleVertical = findOption(ANGLE_VERTICAL_OPTIONS, state.angleVertical);
  const angleHorizontal = findOption(ANGLE_HORIZONTAL_OPTIONS, state.angleHorizontal);
  const angleRoll = findOption(ANGLE_ROLL_OPTIONS, state.angleRoll);
  const framing = findOption(FRAMING_OPTIONS, state.framing);
  const film = findOption(FILM_OPTIONS, state.film);

  const specs = [
    lighting.id !== 'outro' ? (lighting.shortLabel ?? lighting.label) : '',
    lens.id !== 'outro' ? (lens.shortLabel ?? lens.label) : '',
    cameraEffect.id !== 'natural' && cameraEffect.id !== 'outro'
      ? (cameraEffect.shortLabel ?? cameraEffect.label)
      : '',
    angleVertical.id !== 'nivel-olhos' && angleVertical.id !== 'outro'
      ? (angleVertical.shortLabel ?? angleVertical.label)
      : '',
    angleVertical.id !== 'vista-topo' && angleHorizontal.id !== 'frontal' && angleHorizontal.id !== 'outro'
      ? (angleHorizontal.shortLabel ?? angleHorizontal.label)
      : '',
    angleVertical.id !== 'vista-topo' && angleRoll.id !== 'reto' && angleRoll.id !== 'outro'
      ? (angleRoll.shortLabel ?? angleRoll.label)
      : '',
    framing.id !== 'plano-medio' && framing.id !== 'outro'
      ? (framing.shortLabel ?? framing.label)
      : '',
    film.id !== 'outro' ? (film.shortLabel ?? film.label) : '',
  ].filter(Boolean);

  if (preset) return specs.length > 0 ? `${preset.label} · ${specs.join(' · ')}` : preset.label;
  return specs.length > 0 ? specs.join(' · ') : 'Direção Livre (IA)';
}
