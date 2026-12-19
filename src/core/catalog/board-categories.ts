import type { CustomFieldKey } from '../../types/prompt';
import type { NavSectionId } from './picker-fields';

export type BoardCategoryId = 'model' | 'scene' | 'camera' | 'other';

export interface BoardCategoryConfig {
  id: BoardCategoryId;
  label: string;
  description: string;
  defaultNavId: NavSectionId;
  fieldKeys: readonly CustomFieldKey[];
}

export const BOARD_CATEGORIES: readonly BoardCategoryConfig[] = [
  {
    id: 'model',
    label: 'Modelo',
    description: 'Perfil, cabelo, expressão, figurino, acessórios e postura',
    defaultNavId: 'modelProfile',
    fieldKeys: [
      'attitude',
      'modelGaze',
      'modelSex',
      'modelEthnicity',
      'modelBodyType',
      'modelAge',
      'modelHeight',
      'modelTattoos',
      'modelFacialHair',
      'modelMakeup',
      'modelHairColor',
      'modelHairCut',
      'modelHairLength',
      'modelOutfitStyle',
      'modelAccessories',
      'modelPose',
      'modelHands',
    ],
  },
  {
    id: 'scene',
    label: 'Cena & Atmosfera',
    description: 'Cenário, clima, ambientação e animais na cena',
    defaultNavId: 'scenario',
    fieldKeys: ['scenario', 'weather', 'animalSpecies', 'animalPose'],
  },
  {
    id: 'camera',
    label: 'Câmera & Luz',
    description: 'Formato, lente, ângulo, plano, iluminação e película',
    defaultNavId: 'format',
    fieldKeys: [
      'format',
      'mode',
      'lens',
      'angleVertical',
      'angleHorizontal',
      'angleRoll',
      'framing',
      'lighting',
      'cameraEffect',
      'film',
    ],
  },
  {
    id: 'other',
    label: 'Outros / Direção',
    description: 'Parâmetros adicionais de direção',
    defaultNavId: 'format',
    fieldKeys: [],
  },
];

const FIELD_TO_BOARD_CATEGORY = new Map<CustomFieldKey, BoardCategoryId>(
  BOARD_CATEGORIES.flatMap((category) =>
    category.fieldKeys.map((key) => [key, category.id] as const)
  )
);

/**
 * Maps any catalog field key to its Board category, falling back to 'other'.
 */
export function getBoardCategoryForField(key: CustomFieldKey): BoardCategoryId {
  return FIELD_TO_BOARD_CATEGORY.get(key) ?? 'other';
}
