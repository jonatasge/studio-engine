import type {
  AngleHorizontalId,
  AngleRollId,
  AngleVerticalId,
  AnimalPoseId,
  AnimalSpeciesId,
  AttitudeId,
  CameraEffectId,
  FilmStockId,
  FormatId,
  FramingCompositionId,
  LensId,
  LightingId,
  OutputAspectRatioId,
  ModelAccessoryId,
  ModelAgeId,
  ModelHeightId,
  ModelBodyTypeId,
  ModelEthnicityId,
  ModelFacialHairId,
  ModelGazeId,
  ModelHairColorId,
  ModelHairCutId,
  ModelHairLengthId,
  ModelHandsId,
  ModelMakeupId,
  ModelOutfitStyleId,
  ModelPoseId,
  ModelSexId,
  ModelTattooId,
  PresetId,
  ProductCategoryId,
  ReferenceTypeId,
  ScenarioId,
  ShootingModeId,
  WeatherId,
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
    weather: Record<WeatherId, string>;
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
    modelBodyType: Record<Exclude<ModelBodyTypeId, 'livre'>, string>;
    modelAge: Record<Exclude<ModelAgeId, 'livre'>, string>;
    modelHeight: Record<Exclude<ModelHeightId, 'livre'>, string>;
    modelTattoos: Record<Exclude<ModelTattooId, 'livre'>, string>;
    modelFacialHair: Record<Exclude<ModelFacialHairId, 'livre'>, string>;
    modelMakeup: Record<Exclude<ModelMakeupId, 'livre'>, string>;
    modelAccessories: Record<ModelAccessoryId, string>;
    modelHairColor: Record<Exclude<ModelHairColorId, 'livre'>, string>;
    modelHairCut: Record<Exclude<ModelHairCutId, 'livre'>, string>;
    modelHairLength: Record<Exclude<ModelHairLengthId, 'livre'>, string>;
    modelOutfitStyle: Record<Exclude<ModelOutfitStyleId, 'livre'>, string>;
    modelPose: Record<Exclude<ModelPoseId, 'livre'>, string>;
    modelHands: Record<Exclude<ModelHandsId, 'livre'>, string>;
    modelGaze: Record<Exclude<ModelGazeId, 'livre'>, string>;
    animalSpecies: Record<Exclude<AnimalSpeciesId, 'livre'>, string>;
    animalPose: Record<Exclude<AnimalPoseId, 'livre'>, string>;
  };
  stillOverrides: {
    format: Partial<Record<FormatId, string>>;
    cameraEffect: Partial<Record<CameraEffectId, string>>;
    angleVertical: Partial<Record<AngleVerticalId, string>>;
    angleHorizontal: Partial<Record<AngleHorizontalId, string>>;
    framing: Partial<Record<FramingCompositionId, string>>;
  };
  noProductOverrides: {
    format: Partial<Record<FormatId, string>>;
    mode: Partial<Record<ShootingModeId, string>>;
    lighting: Partial<Record<LightingId, string>>;
    lens: Partial<Record<LensId, string>>;
    cameraEffect: Partial<Record<CameraEffectId, string>>;
    angleVertical: Partial<Record<AngleVerticalId, string>>;
    angleHorizontal: Partial<Record<AngleHorizontalId, string>>;
    framing: Partial<Record<FramingCompositionId, string>>;
    attitude: Partial<Record<AttitudeId, string>>;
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
      animalPrefix: (parts: string) => string;
      modelReferenceLine: string;
      baseModelLine: string;
      baseAnimalLine: string;
      baseStillLine: string;
      baseOpenLine: string;
    };
    direction: {
      headerWithParts: (parts: string) => string;
      headerOpen: string;
      scenarioLine: (text: string) => string;
      weatherLine: (text: string) => string;
      lightingLine: (text: string) => string;
      lensLine: (lensText: string, presetDirective?: string) => string;
      cameraEffectLine: (text: string) => string;
      angleLine: (text: string) => string;
      framingLine: (text: string) => string;
      filmLine: (text: string) => string;
      attitudeLine: (text: string) => string;
      outputAspectRatioLine: (ratioText: string) => string;
      geminiOutroAction: string;
      geminiOutputLine: string;
    };
    aspectRatios: Record<Exclude<OutputAspectRatioId, 'livre'>, string>;
    antiAi: {
      digitalTail: string;
      filmTail: string;
      withModel: (tail: string) => string;
      withAnimal: (tail: string) => string;
      still: (tail: string) => string;
    };
  };
}
