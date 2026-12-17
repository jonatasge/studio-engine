import type { CatalogOption, PromptDirectorState } from '../../types/prompt';

export const OPTION_PLACEHOLDER_IMAGE = './options/placeholder.svg';

export function withOutroAndLivre<T extends string>(
  options: readonly CatalogOption<T>[]
): readonly CatalogOption<T | 'outro'>[] {
  return [
    ...options,
    {
      id: 'outro',
      label: 'Outro',
      shortLabel: 'Outro',
      imageUrl: './options/common/outro.jpg',
      promptPt: '',
      promptEn: '',
    },
  ];
}

export const DEFAULT_STATE: PromptDirectorState = {
  brandName: '',
  category: 'moda-acessorios',
  productDescription: '',
  references: ['frente', 'lateral-3-4'],
  activePreset: null,
  format: 'outro',
  mode: 'outro',
  scenario: 'outro',
  lighting: 'outro',
  lens: 'outro',
  cameraEffect: 'outro',
  angleVertical: 'outro',
  angleHorizontal: 'outro',
  angleRoll: 'outro',
  framing: 'outro',
  film: 'outro',
  attitude: 'outro',
  modelSex: 'outro',
  modelEthnicity: 'outro',
  modelHairColor: 'outro',
  modelHairCut: 'outro',
  modelHairLength: 'outro',
  modelOutfitStyle: 'outro',
  modelPose: 'outro',
  customValues: {},
  explicitOutros: [],
  antiAiLock: true,
  language: 'pt',
  targetModel: 'generic',
};

export function findOption<T extends string>(
  list: readonly CatalogOption<T>[],
  id: T
): CatalogOption<T> {
  const found = list.find((item) => item.id === id);
  if (found) return found;
  return list[0]!;
}
