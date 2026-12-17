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
} from './direction-options';
import {
  MODEL_ETHNICITY_OPTIONS,
  MODEL_HAIR_COLOR_OPTIONS,
  MODEL_HAIR_CUT_OPTIONS,
  MODEL_HAIR_LENGTH_OPTIONS,
  MODEL_OUTFIT_STYLE_OPTIONS,
  MODEL_POSE_OPTIONS,
  MODEL_SEX_OPTIONS,
} from './model-options';

export type NavSectionId = 'produto' | 'presets' | 'historico' | CustomFieldKey;

export interface PickerFieldConfig {
  key: CustomFieldKey;
  label: string;
  section: 'direction' | 'model';
  options: readonly CatalogOption<string>[];
}

export const PICKER_FIELDS: readonly PickerFieldConfig[] = [
  { key: 'format', label: 'Formato', section: 'direction', options: FORMAT_OPTIONS },
  { key: 'mode', label: 'Modo', section: 'direction', options: MODE_OPTIONS },
  { key: 'scenario', label: 'Cenário', section: 'direction', options: SCENARIO_OPTIONS },
  { key: 'lighting', label: 'Iluminação', section: 'direction', options: LIGHTING_OPTIONS },
  { key: 'lens', label: 'Lente / Óptica', section: 'direction', options: LENS_OPTIONS },
  { key: 'cameraEffect', label: 'Efeitos de Câmera', section: 'direction', options: CAMERA_EFFECT_OPTIONS },
  { key: 'angleVertical', label: 'Ângulo — Vertical', section: 'direction', options: ANGLE_VERTICAL_OPTIONS },
  { key: 'angleHorizontal', label: 'Ângulo — Posição', section: 'direction', options: ANGLE_HORIZONTAL_OPTIONS },
  { key: 'angleRoll', label: 'Ângulo — Rotação', section: 'direction', options: ANGLE_ROLL_OPTIONS },
  { key: 'framing', label: 'Plano & Composição', section: 'direction', options: FRAMING_OPTIONS },
  { key: 'film', label: 'Película / Acabamento', section: 'direction', options: FILM_OPTIONS },
  { key: 'attitude', label: 'Atitude / Ação', section: 'direction', options: ATTITUDE_OPTIONS },
  { key: 'modelSex', label: 'Modelo — Sexo', section: 'model', options: MODEL_SEX_OPTIONS },
  { key: 'modelEthnicity', label: 'Modelo — Etnia', section: 'model', options: MODEL_ETHNICITY_OPTIONS },
  { key: 'modelHairColor', label: 'Cabelo — Cor', section: 'model', options: MODEL_HAIR_COLOR_OPTIONS },
  { key: 'modelHairCut', label: 'Cabelo — Corte', section: 'model', options: MODEL_HAIR_CUT_OPTIONS },
  { key: 'modelHairLength', label: 'Cabelo — Comprimento', section: 'model', options: MODEL_HAIR_LENGTH_OPTIONS },
  { key: 'modelOutfitStyle', label: 'Estilo da Roupa', section: 'model', options: MODEL_OUTFIT_STYLE_OPTIONS },
  { key: 'modelPose', label: 'Pose', section: 'model', options: MODEL_POSE_OPTIONS },
];
