import type { CatalogOption, CustomFieldKey } from '../../types/prompt';
import {
  ANGLE_HORIZONTAL_OPTIONS,
  ANGLE_ROLL_OPTIONS,
  ANGLE_VERTICAL_OPTIONS,
  ATTITUDE_OPTIONS,
  CAMERA_EFFECT_OPTIONS,
  FILM_OPTIONS,
  FORMAT_OPTIONS,
  FRAMING_OPTIONS,
  LENS_OPTIONS,
  LIGHTING_OPTIONS,
  MODE_OPTIONS,
  SCENARIO_OPTIONS,
  WEATHER_OPTIONS,
} from './direction-options';
import {
  ANIMAL_POSE_OPTIONS,
  ANIMAL_SPECIES_OPTIONS,
  MODEL_ACCESSORY_OPTIONS,
  MODEL_AGE_OPTIONS,
  MODEL_BODY_TYPE_OPTIONS,
  MODEL_ETHNICITY_OPTIONS,
  MODEL_FACIAL_HAIR_OPTIONS,
  MODEL_GAZE_OPTIONS,
  MODEL_HAIR_COLOR_OPTIONS,
  MODEL_HAIR_CUT_OPTIONS,
  MODEL_HAIR_LENGTH_OPTIONS,
  MODEL_HANDS_OPTIONS,
  MODEL_HEIGHT_OPTIONS,
  MODEL_MAKEUP_OPTIONS,
  MODEL_OUTFIT_STYLE_OPTIONS,
  MODEL_POSE_OPTIONS,
  MODEL_SEX_OPTIONS,
  MODEL_TATTOO_OPTIONS,
} from './model-options';

export type GroupedNavKey = 'angle' | 'modelProfile' | 'modelHair' | 'modelExpressions';

export type NavSectionId = 'produto' | 'presets' | 'historico' | CustomFieldKey | GroupedNavKey;

export interface PickerNavGroup {
  id: NavSectionId;
  label: string;
  section: 'direction' | 'model' | 'animal';
  fieldKeys: readonly CustomFieldKey[];
}

export interface PickerFieldConfig {
  key: CustomFieldKey;
  label: string;
  section: 'direction' | 'model' | 'animal';
  options: readonly CatalogOption<string>[];
  isMultiSelect?: boolean;
}

export const PICKER_FIELDS: readonly PickerFieldConfig[] = [
  { key: 'format', label: 'Formato', section: 'direction', options: FORMAT_OPTIONS },
  { key: 'mode', label: 'Modo', section: 'direction', options: MODE_OPTIONS },
  { key: 'scenario', label: 'Cenário', section: 'direction', options: SCENARIO_OPTIONS },
  { key: 'weather', label: 'Clima & Atmosfera', section: 'direction', options: WEATHER_OPTIONS },
  { key: 'lighting', label: 'Iluminação', section: 'direction', options: LIGHTING_OPTIONS },
  { key: 'lens', label: 'Lente', section: 'direction', options: LENS_OPTIONS },
  {
    key: 'cameraEffect',
    label: 'Efeitos de Câmera',
    section: 'direction',
    options: CAMERA_EFFECT_OPTIONS,
  },
  {
    key: 'angleVertical',
    label: 'Ângulo — Vertical',
    section: 'direction',
    options: ANGLE_VERTICAL_OPTIONS,
  },
  {
    key: 'angleHorizontal',
    label: 'Ângulo — Posição',
    section: 'direction',
    options: ANGLE_HORIZONTAL_OPTIONS,
  },
  {
    key: 'angleRoll',
    label: 'Ângulo — Rotação',
    section: 'direction',
    options: ANGLE_ROLL_OPTIONS,
  },
  { key: 'framing', label: 'Plano & Composição', section: 'direction', options: FRAMING_OPTIONS },
  { key: 'film', label: 'Película / Acabamento', section: 'direction', options: FILM_OPTIONS },
  { key: 'attitude', label: 'Expressão Facial', section: 'model', options: ATTITUDE_OPTIONS },
  {
    key: 'modelGaze',
    label: 'Cabeça & Olhar',
    section: 'model',
    options: MODEL_GAZE_OPTIONS,
  },
  { key: 'modelSex', label: 'Modelo — Sexo', section: 'model', options: MODEL_SEX_OPTIONS },
  {
    key: 'modelEthnicity',
    label: 'Modelo — Etnia',
    section: 'model',
    options: MODEL_ETHNICITY_OPTIONS,
  },
  {
    key: 'modelBodyType',
    label: 'Modelo — Biotipo',
    section: 'model',
    options: MODEL_BODY_TYPE_OPTIONS,
  },
  {
    key: 'modelAge',
    label: 'Modelo — Faixa Etária',
    section: 'model',
    options: MODEL_AGE_OPTIONS,
  },
  {
    key: 'modelHeight',
    label: 'Modelo — Faixa de Altura',
    section: 'model',
    options: MODEL_HEIGHT_OPTIONS,
  },
  {
    key: 'modelTattoos',
    label: 'Modelo — Tatuagens',
    section: 'model',
    options: MODEL_TATTOO_OPTIONS,
  },
  {
    key: 'modelFacialHair',
    label: 'Modelo — Barba / Pelos Faciais',
    section: 'model',
    options: MODEL_FACIAL_HAIR_OPTIONS,
  },
  {
    key: 'modelMakeup',
    label: 'Maquiagem & Pele',
    section: 'model',
    options: MODEL_MAKEUP_OPTIONS,
  },
  {
    key: 'modelAccessories',
    label: 'Acessórios',
    section: 'model',
    options: MODEL_ACCESSORY_OPTIONS,
    isMultiSelect: true,
  },
  {
    key: 'modelHairColor',
    label: 'Cabelo — Cor',
    section: 'model',
    options: MODEL_HAIR_COLOR_OPTIONS,
  },
  {
    key: 'modelHairCut',
    label: 'Cabelo — Corte',
    section: 'model',
    options: MODEL_HAIR_CUT_OPTIONS,
  },
  {
    key: 'modelHairLength',
    label: 'Cabelo — Comprimento',
    section: 'model',
    options: MODEL_HAIR_LENGTH_OPTIONS,
  },
  {
    key: 'modelOutfitStyle',
    label: 'Estilo da Roupa',
    section: 'model',
    options: MODEL_OUTFIT_STYLE_OPTIONS,
  },
  { key: 'modelPose', label: 'Postura Corporal', section: 'model', options: MODEL_POSE_OPTIONS },
  { key: 'modelHands', label: 'Gestos & Mãos', section: 'model', options: MODEL_HANDS_OPTIONS },
];

export const ANIMAL_PICKER_FIELDS: readonly PickerFieldConfig[] = [
  {
    key: 'animalSpecies',
    label: 'Animal — Espécie',
    section: 'animal',
    options: ANIMAL_SPECIES_OPTIONS,
  },
  { key: 'animalPose', label: 'Animal — Pose', section: 'animal', options: ANIMAL_POSE_OPTIONS },
];

export const ALL_PICKER_FIELDS: readonly PickerFieldConfig[] = [
  ...PICKER_FIELDS,
  ...ANIMAL_PICKER_FIELDS,
];

export const SIDEBAR_PICKER_GROUPS: readonly PickerNavGroup[] = [
  { id: 'format', label: 'Formato', section: 'direction', fieldKeys: ['format', 'mode'] },
  { id: 'scenario', label: 'Cenário', section: 'direction', fieldKeys: ['scenario'] },
  {
    id: 'weather',
    label: 'Clima & Atmosfera',
    section: 'direction',
    fieldKeys: ['weather'],
  },
  { id: 'lighting', label: 'Iluminação', section: 'direction', fieldKeys: ['lighting'] },
  { id: 'lens', label: 'Lente', section: 'direction', fieldKeys: ['lens'] },
  {
    id: 'cameraEffect',
    label: 'Efeitos de Câmera',
    section: 'direction',
    fieldKeys: ['cameraEffect'],
  },
  {
    id: 'angle',
    label: 'Ângulo de Câmera',
    section: 'direction',
    fieldKeys: ['angleVertical', 'angleHorizontal', 'angleRoll'],
  },
  { id: 'framing', label: 'Plano & Composição', section: 'direction', fieldKeys: ['framing'] },
  { id: 'film', label: 'Película / Acabamento', section: 'direction', fieldKeys: ['film'] },
  {
    id: 'modelProfile',
    label: 'Perfil do Modelo',
    section: 'model',
    fieldKeys: [
      'modelSex',
      'modelEthnicity',
      'modelBodyType',
      'modelAge',
      'modelHeight',
      'modelTattoos',
      'modelFacialHair',
    ],
  },
  {
    id: 'modelHair',
    label: 'Cabelo',
    section: 'model',
    fieldKeys: ['modelHairColor', 'modelHairCut', 'modelHairLength'],
  },
  {
    id: 'modelMakeup',
    label: 'Maquiagem & Pele',
    section: 'model',
    fieldKeys: ['modelMakeup'],
  },
  {
    id: 'modelOutfitStyle',
    label: 'Estilo da Roupa',
    section: 'model',
    fieldKeys: ['modelOutfitStyle'],
  },
  {
    id: 'modelAccessories',
    label: 'Acessórios',
    section: 'model',
    fieldKeys: ['modelAccessories'],
  },
  { id: 'modelPose', label: 'Postura Corporal', section: 'model', fieldKeys: ['modelPose'] },
  { id: 'modelHands', label: 'Gestos & Mãos', section: 'model', fieldKeys: ['modelHands'] },
  {
    id: 'modelExpressions',
    label: 'Expressões & Olhar',
    section: 'model',
    fieldKeys: ['attitude', 'modelGaze'],
  },
  {
    id: 'animalSpecies',
    label: 'Animal — Espécie',
    section: 'animal',
    fieldKeys: ['animalSpecies'],
  },
  { id: 'animalPose', label: 'Animal — Pose', section: 'animal', fieldKeys: ['animalPose'] },
];
