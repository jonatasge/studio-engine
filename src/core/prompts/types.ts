import type {
  AngleHorizontalId,
  AngleRollId,
  AngleVerticalId,
  AttitudeId,
  CameraEffectId,
  FilmStockId,
  FormatId,
  FramingCompositionId,
  LensId,
  LightingId,
  ModelEthnicityId,
  ModelHairColorId,
  ModelHairCutId,
  ModelHairLengthId,
  ModelOutfitStyleId,
  ModelPoseId,
  ModelSexId,
  PresetId,
  ProductCategoryId,
  ReferenceTypeId,
  ScenarioId,
  ShootingModeId,
} from '../../types/prompt';

export interface PromptLocale {
  categories: Record<ProductCategoryId, string>;
  references: Record<ReferenceTypeId, string>;
  categoryGrounding: Record<ProductCategoryId, { withModel: string; still: string }>;
  presets: Record<PresetId, string>;
  options: {
    format: Record<FormatId, string>;
    mode: Record<ShootingModeId, string>;
    scenario: Record<ScenarioId, string>;
    lighting: Record<LightingId, string>;
    lens: Record<LensId, string>;
    cameraEffect: Record<CameraEffectId, string>;
    angleVertical: Record<AngleVerticalId, string>;
    angleHorizontal: Record<AngleHorizontalId, string>;
    angleRoll: Record<AngleRollId, string>;
    framing: Record<FramingCompositionId, string>;
    film: Record<FilmStockId, string>;
    attitude: Record<AttitudeId, string>;
    modelSex: Record<Exclude<ModelSexId, 'livre'>, string>;
    modelEthnicity: Record<Exclude<ModelEthnicityId, 'livre'>, string>;
    modelHairColor: Record<Exclude<ModelHairColorId, 'livre'>, string>;
    modelHairCut: Record<Exclude<ModelHairCutId, 'livre'>, string>;
    modelHairLength: Record<Exclude<ModelHairLengthId, 'livre'>, string>;
    modelOutfitStyle: Record<Exclude<ModelOutfitStyleId, 'livre'>, string>;
    modelPose: Record<Exclude<ModelPoseId, 'livre'>, string>;
  };
  stillOverrides: {
    format: Partial<Record<FormatId, string>>;
    cameraEffect: Partial<Record<CameraEffectId, string>>;
    angleVertical: Partial<Record<AngleVerticalId, string>>;
    angleHorizontal: Partial<Record<AngleHorizontalId, string>>;
    framing: Partial<Record<FramingCompositionId, string>>;
  };
  contextual: {
    cameraEffect: {
      longExposureCar: string;
      longExposureElevator: string;
      longExposureStudio: string;
      shutterDragBrutalSun: string;
    };
    lens: {
      macroWideFrame: (atF8: string) => string;
      atF8: string;
    };
    attitude: {
      asymmetricOnSymmetrical: string;
      dominantOnBackView: string;
    };
    scenarioForLighting: {
      wetAsphaltBrutalSun: string;
      mutedSkyNightMixed: string;
      carInteriorBrutalSun: string;
      carInteriorNightMixed: string;
      elevatorBrutalSun: string;
      rawStudioBrutalSun: string;
      rawStudioNightMixed: string;
      wetAsphaltNegativeFill: string;
      mutedSkyBacklight: string;
    };
  };
  templates: {
    outro: {
      geminiPlaceholder: string;
      genericPlaceholder: string;
    };
    fidelity: {
      geminiWithRefs: (refs: string) => string;
      geminiNoRefs: string;
      geminiFull: (refsPart: string) => string;
      genericWithRefs: (refs: string) => string;
      genericFull: (refsPart: string) => string;
    };
    subject: {
      brandPrefix: (brand: string) => string;
      categoryPrefix: (category: string) => string;
      header: (meta: string) => string;
      buildLine: (description: string) => string;
      groundingLine: (grounding: string) => string;
      modelPrefix: (parts: string) => string;
      baseModelLine: string;
      baseStillLine: string;
      baseOpenLine: string;
    };
    direction: {
      headerWithParts: (parts: string) => string;
      headerOpen: string;
      scenarioLine: (text: string) => string;
      lightingLine: (text: string) => string;
      lensLine: (lensText: string, presetDirective?: string) => string;
      cameraEffectLine: (text: string) => string;
      angleLine: (text: string) => string;
      framingLine: (text: string) => string;
      filmLine: (text: string) => string;
      attitudeLine: (text: string) => string;
      geminiOutroAction: string;
      geminiOutputLine: string;
    };
    antiAi: {
      digitalTail: string;
      filmTail: string;
      withModel: (tail: string) => string;
      still: (tail: string) => string;
    };
  };
}
