import type { CatalogOption, OutputAspectRatioId, PromptDirectorState } from '../../types/prompt';

export const OUTPUT_ASPECT_RATIOS: readonly CatalogOption<OutputAspectRatioId>[] = [
  { id: 'livre', label: 'Livre' },
  { id: '1:1', label: '1:1 Quadrado' },
  { id: '4:5', label: '4:5 Retrato' },
  { id: '3:4', label: '3:4 Editorial' },
  { id: '9:16', label: '9:16 Vertical' },
  { id: '16:9', label: '16:9 Widescreen' },
  { id: '3:2', label: '3:2 Paisagem' },
];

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
    },
  ];
}

export const DEFAULT_STATE: PromptDirectorState = {
  includeProduct: true,
  brandName: '',
  category: 'outro',
  productDescription: '',
  references: ['logo'],
  modelReference: false,
  activePreset: null,
  format: 'outro',
  mode: 'outro',
  scenario: 'outro',
  weather: 'outro',
  lighting: 'outro',
  lens: 'outro',
  cameraEffect: 'outro',
  angleVertical: 'outro',
  angleHorizontal: 'outro',
  angleRoll: 'outro',
  framing: 'outro',
  film: 'outro',
  attitude: 'outro',
  modelSubjectType: 'pessoa',
  modelSex: 'outro',
  modelEthnicity: 'outro',
  modelBodyType: 'outro',
  modelAge: 'outro',
  modelHeight: 'outro',
  modelTattoos: 'outro',
  modelFacialHair: 'outro',
  modelMakeup: 'outro',
  modelAccessories: [],
  modelHairColor: 'outro',
  modelHairCut: 'outro',
  modelHairLength: 'outro',
  modelOutfitStyle: 'outro',
  modelPose: 'outro',
  modelHands: 'outro',
  modelGaze: 'outro',
  animalSpecies: 'outro',
  animalPose: 'outro',
  customValues: {},
  explicitOutros: [],
  antiAiLock: true,
  outputAspectRatio: 'livre',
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
