import type {
  AngleHorizontalId,
  AngleVerticalId,
  AnimalPoseId,
  AnimalSpeciesId,
  AttitudeId,
  CameraEffectId,
  CustomFieldKey,
  FramingCompositionId,
  LensId,
  LightingId,
  ModelAccessoryId,
  ModelFacialHairId,
  ModelGazeId,
  ModelHairCutId,
  ModelHairLengthId,
  ModelHandsId,
  ModelOutfitStyleId,
  ModelPoseId,
  ModelSexId,
  ProductCategoryId,
  PromptDirectorState,
  ScenarioId,
  ShootingModeId,
  WeatherId,
} from '../types/prompt';

const STUDIO_MODIFIER_LIGHTINGS: ReadonlySet<LightingId> = new Set([
  'estudio-negative-fill',
  'clamshell',
  'butterfly',
  'rembrandt',
  'loop',
]);

const CAR_DISALLOWED_LIGHTINGS: ReadonlySet<LightingId> = new Set([
  ...STUDIO_MODIFIER_LIGHTINGS,
  'high-key',
  'low-key',
]);

const ELEVATOR_DISALLOWED_LIGHTINGS: ReadonlySet<LightingId> = new Set([
  'sol-brutal',
  'estudio-negative-fill',
]);

const WET_ASPHALT_DISALLOWED_LIGHTINGS: ReadonlySet<LightingId> = new Set([
  ...STUDIO_MODIFIER_LIGHTINGS,
  'sol-brutal',
  'high-key',
]);

const OUTDOOR_DISALLOWED_LIGHTINGS: ReadonlySet<LightingId> = STUDIO_MODIFIER_LIGHTINGS;

const CONFINED_SCENARIOS: ReadonlySet<ScenarioId> = new Set(['interior-carro', 'elevador-inox']);

const MACRO_ALLOWED_FRAMINGS: ReadonlySet<FramingCompositionId> = new Set([
  'close-up',
  'plano-medio',
]);

export const POV_HIDDEN_MODEL_FIELDS: readonly CustomFieldKey[] = [
  'attitude',
  'modelGaze',
  'modelFacialHair',
  'modelMakeup',
  'modelHairColor',
  'modelHairCut',
  'modelHairLength',
];

const MACRO_DISALLOWED_VERTICAL_ANGLES: ReadonlySet<AngleVerticalId> = new Set([
  'vista-topo',
  'contra-plongee-extremo',
  'plongee-alto-extremo',
]);

const MACRO_DISALLOWED_EFFECTS: ReadonlySet<CameraEffectId> = new Set([
  'tilt-shift',
  'panning-velocidade',
  'profundidade-total',
]);

const SHUTTER_DRAG_DISALLOWED_LIGHTINGS: ReadonlySet<LightingId> = new Set([
  'sol-brutal',
  'high-key',
  'luz-suave-difusa',
]);

const FEMININE_ONLY_OUTFITS: ReadonlySet<ModelOutfitStyleId> = new Set([
  'biquini',
  'lingerie',
  'cocktail-festa-diurna',
  'vestido-de-verao',
  'vestido-curto-de-verao',
  'vestido-curto-backless-fit-flare',
  'vestido-curto-backless-fit-flare-babados-plissados',
  'vestido-mid-camponesa-ombro-a-ombro-manga-bufante',
  'vestido-longo-basque-waist',
]);

const CAR_CABIN_POSES: ReadonlySet<ModelPoseId> = new Set([
  'sentado-inclinado-frente',
  'sentado-reclinado',
  'sentado-perna-cruzada',
  'sentado-de-lado',
]);

const CLOSED_EYES_EXPRESSIONS: ReadonlySet<AttitudeId> = new Set([
  'olhos-fechados',
  'sorriso-olhos-fechados',
]);

const FRONT_FACE_EXPRESSIONS: ReadonlySet<AttitudeId> = new Set([
  'serio-neutro',
  'olhar-sedutor',
  'sorriso-sutil',
  'sorriso-espontaneo',
  'piscadinha',
  'biquinho',
  'olhar-misterioso-fios',
]);

const NO_POCKET_OUTFITS: ReadonlySet<ModelOutfitStyleId> = new Set([
  'biquini',
  'lingerie',
  'vestido-de-verao',
  'vestido-curto-de-verao',
  'vestido-curto-backless-fit-flare',
  'vestido-curto-backless-fit-flare-babados-plissados',
  'vestido-mid-camponesa-ombro-a-ombro-manga-bufante',
  'vestido-longo-basque-waist',
]);

const INDOOR_SCENARIOS: ReadonlySet<ScenarioId> = new Set([
  'interior-carro',
  'elevador-inox',
  'estudio-cru',
  'apartamento-classico',
  'hotel-lobby-marmore',
  'galpao-industrial',
]);

const OUTDOOR_WEATHER_EFFECTS: ReadonlySet<WeatherId> = new Set([
  'vento-forte',
  'chuva-fina',
  'neblina-bruma',
]);

const JEWELRY_ACCESSORIES: ReadonlySet<ModelAccessoryId> = new Set([
  'relogio-pulso',
  'aneis-pulseiras',
  'corrente-colar',
  'brincos-argolas',
]);

const ELEVATOR_DISALLOWED_POSES: ReadonlySet<ModelPoseId> = new Set([
  'caminhando-frente',
  'caminhando-lado',
  'girando',
  'salto-acao',
  'sentado-cadeira',
  'sentado-escada',
  'deitado-costas',
  'deitado-brucos',
  'apoiado-mesa',
]);

const OPEN_MINIMAL_SCENARIO_DISALLOWED_POSES: ReadonlySet<ModelPoseId> = new Set([
  'sentado-escada',
  'apoiado-corrimao',
  'apoiado-mesa',
]);

const WET_ASPHALT_DISALLOWED_POSES: ReadonlySet<ModelPoseId> = new Set([
  'sentado-cadeira',
  'apoiado-mesa',
]);

function isFreeOrCustom(value: string): boolean {
  return value === 'livre' || value === 'outro';
}

export function isWeatherAllowed(weather: WeatherId, scenario: ScenarioId): boolean {
  if (isFreeOrCustom(weather) || isFreeOrCustom(scenario)) return true;
  if (INDOOR_SCENARIOS.has(scenario) && OUTDOOR_WEATHER_EFFECTS.has(weather)) return false;
  return true;
}

export function isModelFacialHairAllowed(facialHair: ModelFacialHairId, sex: ModelSexId): boolean {
  if (isFreeOrCustom(facialHair) || isFreeOrCustom(sex)) return true;
  if (sex === 'feminino') return false;
  return true;
}

export function isModelAccessoryAllowed(
  accessory: ModelAccessoryId,
  ctx: { includeProduct: boolean; category: ProductCategoryId }
): boolean {
  if (isFreeOrCustom(accessory)) return true;
  if (
    ctx.includeProduct &&
    ctx.category === 'relogios-joias' &&
    JEWELRY_ACCESSORIES.has(accessory)
  ) {
    return false;
  }
  return true;
}

export function isLightingAllowed(lighting: LightingId, scenario: ScenarioId): boolean {
  if (isFreeOrCustom(lighting) || isFreeOrCustom(scenario)) return true;
  if (scenario === 'interior-carro') return !CAR_DISALLOWED_LIGHTINGS.has(lighting);
  if (scenario === 'elevador-inox') return !ELEVATOR_DISALLOWED_LIGHTINGS.has(lighting);
  if (scenario === 'asfalto-molhado-noite') return !WET_ASPHALT_DISALLOWED_LIGHTINGS.has(lighting);
  if (
    scenario === 'fachada-brutalista' ||
    scenario === 'ceu-azul-chapado' ||
    scenario === 'praia-areia-pedras' ||
    scenario === 'piscina-arquitetonica' ||
    scenario === 'quadra-tenis' ||
    scenario === 'gramado-parque' ||
    scenario === 'jardim-botanico' ||
    scenario === 'campo-dourado' ||
    scenario === 'floresta-natural' ||
    scenario === 'mirante-montanha' ||
    scenario === 'campo-flores'
  ) {
    return !OUTDOOR_DISALLOWED_LIGHTINGS.has(lighting);
  }
  if (scenario === 'hotel-lobby-marmore' && lighting === 'sol-brutal') {
    return false;
  }
  return true;
}

export function isCameraEffectAllowed(
  effect: CameraEffectId,
  ctx: {
    lighting: LightingId;
    lens: LensId;
    scenario: ScenarioId;
    mode: ShootingModeId;
  }
): boolean {
  if (isFreeOrCustom(effect)) return true;
  if (effect === 'shutter-drag-flash' && SHUTTER_DRAG_DISALLOWED_LIGHTINGS.has(ctx.lighting)) {
    return false;
  }
  if (ctx.lens === 'macro-detalhes' && MACRO_DISALLOWED_EFFECTS.has(effect)) {
    return false;
  }
  if (
    effect === 'panning-velocidade' &&
    ctx.mode === 'com-modelo' &&
    CONFINED_SCENARIOS.has(ctx.scenario)
  ) {
    return false;
  }
  return true;
}

export function isAngleVerticalAllowed(
  angleVertical: AngleVerticalId,
  ctx: { scenario: ScenarioId; lens: LensId }
): boolean {
  if (isFreeOrCustom(angleVertical)) return true;
  if (CONFINED_SCENARIOS.has(ctx.scenario) && angleVertical === 'vista-topo') {
    return false;
  }
  if (ctx.lens === 'macro-detalhes' && MACRO_DISALLOWED_VERTICAL_ANGLES.has(angleVertical)) {
    return false;
  }
  return true;
}

export function isFramingAllowed(
  framing: FramingCompositionId,
  ctx: {
    mode: ShootingModeId;
    scenario: ScenarioId;
    lens: LensId;
    angleHorizontal: AngleHorizontalId;
  }
): boolean {
  if (isFreeOrCustom(framing)) return true;
  if (ctx.mode === 'still' && framing === 'sobre-ombro') return false;
  if (ctx.angleHorizontal === 'ponto-de-vista-pov' && framing === 'sobre-ombro') return false;
  if (
    ctx.mode === 'com-modelo' &&
    ctx.angleHorizontal === 'vista-costas' &&
    framing === 'close-up'
  ) {
    return false;
  }
  if (
    CONFINED_SCENARIOS.has(ctx.scenario) &&
    (framing === 'plano-aberto' || framing === 'corpo-inteiro')
  ) {
    return false;
  }
  if (ctx.lens === 'macro-detalhes' && !MACRO_ALLOWED_FRAMINGS.has(framing)) {
    return false;
  }
  if (ctx.mode === 'still' && ctx.scenario === 'pedra-mineral' && framing === 'sobre-ombro') {
    return false;
  }
  return true;
}

export function isAttitudeAllowed(
  attitude: AttitudeId,
  ctx: {
    framing: FramingCompositionId;
    angleHorizontal: AngleHorizontalId;
    angleVertical: AngleVerticalId;
    modelGaze?: ModelGazeId;
  }
): boolean {
  if (isFreeOrCustom(attitude)) return true;
  if (
    FRONT_FACE_EXPRESSIONS.has(attitude) &&
    (ctx.angleHorizontal === 'vista-costas' ||
      ctx.angleVertical === 'vista-topo' ||
      ctx.framing === 'sobre-ombro')
  ) {
    return false;
  }
  if (CLOSED_EYES_EXPRESSIONS.has(attitude) && ctx.modelGaze === 'olhando-camera') {
    return false;
  }
  return true;
}

export function isHairLengthAllowed(
  hairLength: ModelHairLengthId,
  hairCut: ModelHairCutId
): boolean {
  if (isFreeOrCustom(hairLength) || isFreeOrCustom(hairCut)) return true;
  if (hairCut === 'raspado-buzz') return hairLength === 'curto';
  if (hairCut === 'preso-coque') return hairLength === 'medio' || hairLength === 'longo';
  return true;
}

export function isOutfitStyleAllowed(outfitStyle: ModelOutfitStyleId, sex: ModelSexId): boolean {
  if (isFreeOrCustom(outfitStyle) || isFreeOrCustom(sex)) return true;
  if (sex === 'masculino' && FEMININE_ONLY_OUTFITS.has(outfitStyle)) return false;
  return true;
}

export function isModelPoseAllowed(
  pose: ModelPoseId,
  ctx: { scenario: ScenarioId; angleHorizontal: AngleHorizontalId }
): boolean {
  if (isFreeOrCustom(pose)) return true;
  if (ctx.scenario === 'interior-carro') return CAR_CABIN_POSES.has(pose);
  if (ctx.scenario === 'elevador-inox') return !ELEVATOR_DISALLOWED_POSES.has(pose);
  if (
    ctx.scenario === 'ceu-azul-chapado' ||
    ctx.scenario === 'pedra-mineral' ||
    ctx.scenario === 'estudio-cru'
  ) {
    return !OPEN_MINIMAL_SCENARIO_DISALLOWED_POSES.has(pose);
  }
  if (ctx.scenario === 'asfalto-molhado-noite') {
    return !WET_ASPHALT_DISALLOWED_POSES.has(pose);
  }
  return true;
}

export function isModelHandsAllowed(
  hands: ModelHandsId,
  ctx: {
    includeProduct: boolean;
    scenario: ScenarioId;
    angleHorizontal: AngleHorizontalId;
    modelOutfitStyle: ModelOutfitStyleId;
  }
): boolean {
  if (isFreeOrCustom(hands)) return true;
  if (hands === 'interagindo-produto' && !ctx.includeProduct) return false;
  if (hands === 'maos-bolsos' && NO_POCKET_OUTFITS.has(ctx.modelOutfitStyle)) return false;
  if (hands === 'mao-para-camera' && ctx.angleHorizontal === 'vista-costas') return false;
  if (hands === 'bracos-cima' && ctx.scenario === 'interior-carro') return false;
  return true;
}

export function isModelGazeAllowed(
  gaze: ModelGazeId,
  ctx: {
    angleHorizontal: AngleHorizontalId;
    angleVertical: AngleVerticalId;
    attitude: AttitudeId;
  }
): boolean {
  if (isFreeOrCustom(gaze)) return true;
  if (
    gaze === 'olhando-camera' &&
    (ctx.angleHorizontal === 'vista-costas' || CLOSED_EYES_EXPRESSIONS.has(ctx.attitude))
  ) {
    return false;
  }
  if (gaze === 'olhando-sobre-ombro' && ctx.angleVertical === 'vista-topo') return false;
  return true;
}

export function isAnimalSpeciesAllowed(species: AnimalSpeciesId, scenario: ScenarioId): boolean {
  if (isFreeOrCustom(species) || isFreeOrCustom(scenario)) return true;
  if (species === 'cavalo' && CONFINED_SCENARIOS.has(scenario)) return false;
  return true;
}

export function isAnimalPoseAllowed(
  pose: AnimalPoseId,
  ctx: {
    scenario: ScenarioId;
    cameraEffect: CameraEffectId;
    includeProduct: boolean;
  }
): boolean {
  if (isFreeOrCustom(pose)) return true;
  if (
    pose === 'correndo-movimento' &&
    (CONFINED_SCENARIOS.has(ctx.scenario) || ctx.cameraEffect === 'longa-exposicao-fluxo')
  ) {
    return false;
  }
  if (pose === 'interagindo-objeto' && !ctx.includeProduct) {
    return false;
  }
  return true;
}

export interface ConflictReport {
  warnings: string[];
  conflictingFields: Set<CustomFieldKey>;
}

export function evaluateStateConflicts(state: PromptDirectorState): ConflictReport {
  const warnings: string[] = [];
  const conflictingFields = new Set<CustomFieldKey>();
  const isEn = state.language === 'en';

  const addConflict = (pt: string, en: string, ...fields: CustomFieldKey[]) => {
    warnings.push(isEn ? en : pt);
    for (const f of fields) conflictingFields.add(f);
  };

  if (!isWeatherAllowed(state.weather, state.scenario)) {
    addConflict(
      'O clima selecionado (chuva/vento/neblina) conflita com cenário interno fechado.',
      'The selected weather (rain/wind/mist) conflicts with an indoor enclosed set.',
      'weather',
      'scenario'
    );
  }

  if (!isLightingAllowed(state.lighting, state.scenario)) {
    addConflict(
      'A iluminação escolhida conflita com a física do cenário selecionado (ex: estúdio fechado ou sol pleno em cabine/noite).',
      'The selected lighting conflicts with the physical setting of the chosen scenario.',
      'scenario',
      'lighting'
    );
  }

  if (CONFINED_SCENARIOS.has(state.scenario) && state.angleVertical === 'vista-topo') {
    addConflict(
      'Vista aérea 90° (topo) é incompatível com cenários de teto fechado (carro/elevador).',
      '90° top-down bird’s-eye view is incompatible with enclosed-roof scenarios (car/elevator).',
      'scenario',
      'angleVertical'
    );
  }

  if (
    CONFINED_SCENARIOS.has(state.scenario) &&
    (state.framing === 'plano-aberto' || state.framing === 'corpo-inteiro')
  ) {
    addConflict(
      'Plano aberto / corpo inteiro conflita com espaço confinado (carro/elevador).',
      'Wide shot / full body conflicts with confined spaces (car/elevator).',
      'scenario',
      'framing'
    );
  }

  if (
    state.lens === 'macro-detalhes' &&
    !isFreeOrCustom(state.framing) &&
    !MACRO_ALLOWED_FRAMINGS.has(state.framing)
  ) {
    addConflict(
      'Macro 100mm conflita com planos amplos ou enquadramentos arquitetônicos; use Close-up ou Plano médio.',
      'Macro 100mm conflicts with wide or architectural framings; use Close-up or Medium shot.',
      'lens',
      'framing'
    );
  }

  if (
    state.lens === 'macro-detalhes' &&
    MACRO_DISALLOWED_VERTICAL_ANGLES.has(state.angleVertical)
  ) {
    addConflict(
      'Macro 100mm conflita com ângulos verticais extremos ou vista aérea.',
      'Macro 100mm conflicts with extreme vertical angles or top-down view.',
      'lens',
      'angleVertical'
    );
  }

  if (state.lens === 'macro-detalhes' && MACRO_DISALLOWED_EFFECTS.has(state.cameraEffect)) {
    addConflict(
      'Macro 100mm conflita com Tilt-Shift, Panning ou Profundidade total f/16.',
      'Macro 100mm conflicts with Tilt-Shift, Panning, or f/16 deep focus.',
      'lens',
      'cameraEffect'
    );
  }

  if (
    state.cameraEffect === 'shutter-drag-flash' &&
    SHUTTER_DRAG_DISALLOWED_LIGHTINGS.has(state.lighting)
  ) {
    addConflict(
      'Flash + Arrasto noturno conflita com luz diurna intensa ou difusa clara.',
      'Shutter drag + flash conflicts with intense daylight or bright diffused lighting.',
      'lighting',
      'cameraEffect'
    );
  }

  if (state.angleHorizontal === 'ponto-de-vista-pov' && state.framing === 'sobre-ombro') {
    addConflict(
      'POV (1ª pessoa) e Sobre o Ombro (3ª pessoa) são perspectivas opostas.',
      'First-person POV and Over-the-Shoulder (3rd person) are opposing perspectives.',
      'angleHorizontal',
      'framing'
    );
  }

  if (
    state.angleHorizontal === 'ponto-de-vista-pov' &&
    (!isFreeOrCustom(state.angleVertical) || !isFreeOrCustom(state.angleRoll))
  ) {
    const conflictingAngleFields: CustomFieldKey[] = ['angleHorizontal'];
    if (!isFreeOrCustom(state.angleVertical)) conflictingAngleFields.push('angleVertical');
    if (!isFreeOrCustom(state.angleRoll)) conflictingAngleFields.push('angleRoll');
    addConflict(
      'POV (1ª pessoa) conflita com outros eixos de ângulo (vertical ou rotação).',
      'First-person POV conflicts with other camera angle axes (vertical or roll).',
      ...conflictingAngleFields
    );
  }

  if (state.mode !== 'still' && state.angleHorizontal === 'ponto-de-vista-pov') {
    const hiddenSelected = POV_HIDDEN_MODEL_FIELDS.filter((key) => {
      const value = state[key];
      return typeof value === 'string' && !isFreeOrCustom(value);
    });
    if (hiddenSelected.length > 0) {
      addConflict(
        'POV (1ª pessoa) não exibe rosto, expressão, olhar, maquiagem ou cabelo do modelo.',
        'First-person POV does not show the model’s face, expression, gaze, makeup, or hair.',
        'angleHorizontal',
        ...hiddenSelected
      );
    }
  }

  if (
    state.mode === 'com-modelo' &&
    state.angleHorizontal === 'vista-costas' &&
    state.framing === 'close-up'
  ) {
    addConflict(
      'Close-up no rosto conflita com Vista de costas.',
      'Facial close-up conflicts with Back view.',
      'angleHorizontal',
      'framing'
    );
  }

  if (state.mode !== 'still') {
    if (!isAnimalSpeciesAllowed(state.animalSpecies, state.scenario)) {
      addConflict(
        'Espécie de grande porte (cavalo) é incompatível com espaço confinado (carro/elevador).',
        'Large animal species (horse) is incompatible with confined spaces (car/elevator).',
        'animalSpecies',
        'scenario'
      );
    }
    if (
      !isAnimalPoseAllowed(state.animalPose, {
        scenario: state.scenario,
        cameraEffect: state.cameraEffect,
        includeProduct: state.includeProduct,
      })
    ) {
      addConflict(
        'A pose do animal conflita com o cenário, longa exposição ou ausência de produto.',
        'The animal pose conflicts with the scenario, long exposure, or disabled product.',
        'animalPose',
        'scenario'
      );
    }
    if (!isHairLengthAllowed(state.modelHairLength, state.modelHairCut)) {
      addConflict(
        'Comprimento de cabelo incompatível com o corte selecionado (ex: coque preso exige cabelo médio ou longo).',
        'Hair length is incompatible with the selected haircut (e.g. tied bun requires medium or long hair).',
        'modelHairCut',
        'modelHairLength'
      );
    }
    if (!isModelFacialHairAllowed(state.modelFacialHair, state.modelSex)) {
      addConflict(
        'Barba / Pelos faciais conflita com sexo Feminino.',
        'Facial hair conflicts with Female model selection.',
        'modelFacialHair',
        'modelSex'
      );
    }
    if (
      state.modelAccessories.some(
        (acc) =>
          !isModelAccessoryAllowed(acc, {
            includeProduct: state.includeProduct,
            category: state.category,
          })
      )
    ) {
      addConflict(
        'Acessório de joalheria/relógio pode competir com o produto principal em Relógios & Joias.',
        'Jewelry/watch accessory may compete with the main product in Watches & Jewelry.',
        'modelAccessories'
      );
    }
    if (
      !isModelPoseAllowed(state.modelPose, {
        scenario: state.scenario,
        angleHorizontal: state.angleHorizontal,
      })
    ) {
      addConflict(
        'A postura selecionada é incompatível com o cenário atual (ex: cadeira/escada dentro do carro).',
        'The selected posture is incompatible with the current scenario.',
        'modelPose',
        'scenario'
      );
    }
    if (
      !isModelHandsAllowed(state.modelHands, {
        includeProduct: state.includeProduct,
        scenario: state.scenario,
        angleHorizontal: state.angleHorizontal,
        modelOutfitStyle: state.modelOutfitStyle,
      })
    ) {
      addConflict(
        'O gesto de mãos conflita com o produto desativado, roupa sem bolsos, vista de costas ou cabine de carro.',
        'The hand gesture conflicts with disabled product, pocketless outfit, back view, or car cabin.',
        'modelHands',
        state.modelHands === 'maos-bolsos' ? 'modelOutfitStyle' : 'scenario'
      );
    }
    if (
      !isModelGazeAllowed(state.modelGaze, {
        angleHorizontal: state.angleHorizontal,
        angleVertical: state.angleVertical,
        attitude: state.attitude,
      })
    ) {
      addConflict(
        'A direção do olhar conflita com Vista de costas, Vista aérea ou expressão de olhos fechados.',
        'Gaze direction conflicts with Back view, Top-down view, or closed-eyes expression.',
        'modelGaze',
        CLOSED_EYES_EXPRESSIONS.has(state.attitude) ? 'attitude' : 'angleHorizontal'
      );
    }
    if (
      !isAttitudeAllowed(state.attitude, {
        framing: state.framing,
        angleHorizontal: state.angleHorizontal,
        angleVertical: state.angleVertical,
        modelGaze: state.modelGaze,
      })
    ) {
      addConflict(
        'A expressão facial conflita com Vista de costas, Vista aérea, Sobre o ombro ou Olhando para a câmera.',
        'Facial expression conflicts with Back view, Top-down view, Over-the-shoulder, or Looking at camera.',
        'attitude',
        state.modelGaze === 'olhando-camera' ? 'modelGaze' : 'angleHorizontal'
      );
    }
  }

  return { warnings, conflictingFields };
}
