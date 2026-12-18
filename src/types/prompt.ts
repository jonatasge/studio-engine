export type ProductCategoryId =
  | 'moda-acessorios'
  | 'relogios-joias'
  | 'beleza-cosmeticos'
  | 'tech-objetos'
  | 'automotivo'
  | 'alimentos-bebidas'
  | 'outro';

export type ReferenceTypeId =
  | 'logo'
  | 'frente'
  | 'lateral-3-4'
  | 'lateral'
  | 'traseira'
  | 'superior'
  | 'inferior'
  | 'interna'
  | 'macro-detalhe';

export type FormatId =
  'campanha' | 'editorial' | 'lookbook' | 'lifestyle' | 'cinema-film-still' | 'outro';

export type ShootingModeId = 'com-modelo' | 'still' | 'outro';

export type ScenarioId =
  | 'interior-carro'
  | 'ceu-azul-chapado'
  | 'elevador-inox'
  | 'asfalto-molhado-noite'
  | 'fachada-brutalista'
  | 'pedra-mineral'
  | 'estudio-cru'
  | 'praia-areia-pedras'
  | 'piscina-arquitetonica'
  | 'apartamento-classico'
  | 'hotel-lobby-marmore'
  | 'cafe-bistro'
  | 'escadaria-concreto'
  | 'quadra-tenis'
  | 'galpao-industrial'
  | 'gramado-parque'
  | 'jardim-botanico'
  | 'campo-dourado'
  | 'floresta-natural'
  | 'mirante-montanha'
  | 'campo-flores'
  | 'outro';

export type LightingId =
  | 'flash-direto'
  | 'sol-brutal'
  | 'luz-mista-noturna'
  | 'chiaroscuro-lateral'
  | 'estudio-negative-fill'
  | 'contraluz-dramatica'
  | 'rembrandt'
  | 'butterfly'
  | 'loop'
  | 'clamshell'
  | 'luz-suave-difusa'
  | 'low-key'
  | 'high-key'
  | 'luz-cruzada-dual'
  | 'outro';

export type LensId =
  | '24-28mm-proxima'
  | '35mm-editorial'
  | '50mm-anamorfica'
  | '85mm-retrato'
  | 'macro-detalhes'
  | 'outro';

export type CameraEffectId =
  | 'natural'
  | 'profundidade-rasa'
  | 'profundidade-total'
  | 'longa-exposicao-fluxo'
  | 'panning-velocidade'
  | 'shutter-drag-flash'
  | 'tilt-shift'
  | 'outro';

export type AngleVerticalId =
  | 'nivel-olhos'
  | 'contra-plongee'
  | 'contra-plongee-extremo'
  | 'plongee-alto'
  | 'plongee-alto-extremo'
  | 'vista-topo'
  | 'outro';

export type AngleHorizontalId =
  'frontal' | 'angulo-lateral' | 'vista-costas' | 'ponto-de-vista-pov' | 'outro';

export type AngleRollId = 'reto' | 'angulo-holandes' | 'outro';

export type FramingCompositionId =
  | 'plano-medio'
  | 'close-up'
  | 'plano-aberto'
  | 'corpo-inteiro'
  | 'emoldurado'
  | 'simetrico'
  | 'linhas-guia'
  | 'sobre-ombro'
  | 'outro';

export type FilmStockId =
  | 'kodak-portra-400'
  | 'kodak-ektar-100'
  | 'cinestill-800t'
  | 'pb-35mm-puxado'
  | 'medio-formato-cru'
  | 'outro';

export type AttitudeId =
  | 'interagindo-produto'
  | 'olhar-dominante'
  | 'ignorando-camera'
  | 'enquadramento-assimetrico'
  | 'serio-estoico'
  | 'olhar-sedutor'
  | 'sorriso-sutil'
  | 'melancolico-pensativo'
  | 'surpreso-flagrado'
  | 'olhos-fechados'
  | 'olhos-semicerrados'
  | 'olhar-por-cima-oculos'
  | 'despojado-relaxado'
  | 'confiante-imponente'
  | 'vulneravel-intimista'
  | 'rebelde-provocador'
  | 'elegante-aristocratico'
  | 'tomando-cafe'
  | 'lendo-livro'
  | 'ouvindo-musica'
  | 'usando-celular'
  | 'colocando-casaco'
  | 'arrumando-gola'
  | 'protegendo-vento'
  | 'cabelo-ao-vento'
  | 'conversando-offscreen'
  | 'carregando-sacolas'
  | 'outro';

export type ModelSexId = 'livre' | 'feminino' | 'masculino' | 'androgino' | 'outro';

export type ModelEthnicityId =
  'livre' | 'branca' | 'negra' | 'parda-latina' | 'asiatica' | 'indigena-mista' | 'outro';

export type ModelBodyTypeId =
  | 'livre'
  | 'esbelto-magro'
  | 'atletico-definido'
  | 'forte-musculoso'
  | 'curvilineo-sexy'
  | 'medio-natural'
  | 'plus-size-gordo'
  | 'alto-longilineo'
  | 'outro';

export type ModelHairColorId =
  'livre' | 'preto' | 'castanho' | 'loiro' | 'ruivo' | 'grisalho-platinado' | 'outro';

export type ModelHairCutId =
  | 'livre'
  | 'liso-reto'
  | 'ondulado-natural'
  | 'cacheado-crespo'
  | 'raspado-buzz'
  | 'preso-coque'
  | 'outro';

export type ModelHairLengthId = 'livre' | 'curto' | 'medio' | 'longo' | 'outro';

export type ModelOutfitStyleId =
  | 'livre'
  | 'alfaiataria-minimal'
  | 'alfaiataria-noturna'
  | 'anos-90-retro'
  | 'athleisure-moderno'
  | 'biquini'
  | 'casual-elevado-clean'
  | 'casual-limpo'
  | 'casual-urbano-street'
  | 'cocktail-festa-diurna'
  | 'denim-total'
  | 'editorial-vanguarda'
  | 'esportivo-tecnico'
  | 'lingerie'
  | 'minimalismo-chic-old-money'
  | 'moda-praia'
  | 'resort-verao-tropical'
  | 'monocromatico-texturizado'
  | 'roupa-de-gala'
  | 'sport-chic'
  | 'streetwear-urbano'
  | 'tenis-padel'
  | 'urbano-despojado'
  | 'vestido-de-verao'
  | 'vestido-curto-de-verao'
  | 'vestido-curto-backless-fit-flare'
  | 'vestido-curto-backless-fit-flare-babados-plissados'
  | 'vestido-longo-basque-waist'
  | 'vestido-mid-camponesa-ombro-a-ombro-manga-bufante'
  | 'workwear-casual-escritorio'
  | 'outro';

export type ModelPoseId =
  | 'livre'
  | 'em-pe-reto'
  | 'maos-bolsos'
  | 'bracos-cruzados'
  | 'encostado-parede'
  | 'apoiado-corrimao'
  | 'uma-perna-frente'
  | 'mao-quadril'
  | 'ajustando-manga-relogio'
  | 'maos-juntas'
  | 'maos-atras-costas'
  | 'base-larga'
  | 'bracos-cima'
  | 'caminhando-frente'
  | 'caminhando-lado'
  | 'girando'
  | 'salto-acao'
  | 'sentado-cadeira'
  | 'sentado-inclinado-frente'
  | 'sentado-reclinado'
  | 'sentado-perna-cruzada'
  | 'sentado-de-lado'
  | 'sentado-escada'
  | 'sentado-chao-joelho'
  | 'sentado-chao-pernas-cruzadas'
  | 'sentado-chao-pernas-estendidas'
  | 'ajoelhado'
  | 'agachado'
  | 'deitado-costas'
  | 'deitado-brucos'
  | 'apoiado-mesa'
  | 'olhando-sobre-ombro'
  | 'olhando-lado'
  | 'olhando-baixo'
  | 'olhando-cima'
  | 'mao-queixo'
  | 'mao-cabelo'
  | 'ajustando-oculos'
  | 'mao-rosto'
  | 'cabeca-inclinada'
  | 'mao-para-camera'
  | 'sorriso-espontaneo'
  | 'outro';

export type ModelSubjectType = 'pessoa' | 'animal';

export type AnimalSpeciesId = 'livre' | 'cachorro' | 'gato' | 'cavalo' | 'ave' | 'coelho' | 'outro';

export type AnimalPoseId =
  | 'livre'
  | 'sentado-atento'
  | 'deitado-relaxado'
  | 'em-pe-perfil'
  | 'correndo-movimento'
  | 'olhando-camera'
  | 'interagindo-objeto'
  | 'outro';

export type CustomFieldKey =
  | 'format'
  | 'mode'
  | 'scenario'
  | 'lighting'
  | 'lens'
  | 'cameraEffect'
  | 'angleVertical'
  | 'angleHorizontal'
  | 'angleRoll'
  | 'framing'
  | 'film'
  | 'attitude'
  | 'modelSex'
  | 'modelEthnicity'
  | 'modelBodyType'
  | 'modelHairColor'
  | 'modelHairCut'
  | 'modelHairLength'
  | 'modelOutfitStyle'
  | 'modelPose'
  | 'animalSpecies'
  | 'animalPose';

export type PresetId =
  | 'paparazzi-noturno'
  | 'sol-brutal'
  | 'cinema-35mm'
  | 'arquitetonico-cru'
  | 'ecommerce-packshot'
  | 'elevador-pb'
  | 'escultura-mineral'
  | 'contraluz-silhueta'
  | 'flat-lay-grafico';

export type PromptLanguage = 'pt' | 'en';

export type TargetModelId = 'gemini-nano-banana' | 'generic';

export type OutputAspectRatioId = 'livre' | '1:1' | '4:5' | '3:4' | '9:16' | '16:9' | '3:2';

export interface CatalogOption<T extends string> {
  id: T;
  label: string;
  shortLabel?: string;
  imageUrl?: string;
}

export interface DirectionPreset {
  id: PresetId;
  label: string;
  tagline: string;
  specBadge: string;
  imageUrl: string;
  values: {
    format: FormatId;
    mode: ShootingModeId;
    scenario: ScenarioId;
    lighting: LightingId;
    lens: LensId;
    cameraEffect: CameraEffectId;
    angleVertical: AngleVerticalId;
    angleHorizontal: AngleHorizontalId;
    angleRoll: AngleRollId;
    framing: FramingCompositionId;
    film: FilmStockId;
    attitude: AttitudeId;
  };
}

export interface PromptDirectorState {
  includeProduct: boolean;
  brandName: string;
  category: ProductCategoryId;
  productDescription: string;
  references: ReferenceTypeId[];
  modelReference: boolean;
  activePreset: PresetId | null;
  format: FormatId;
  mode: ShootingModeId;
  scenario: ScenarioId;
  lighting: LightingId;
  lens: LensId;
  cameraEffect: CameraEffectId;
  angleVertical: AngleVerticalId;
  angleHorizontal: AngleHorizontalId;
  angleRoll: AngleRollId;
  framing: FramingCompositionId;
  film: FilmStockId;
  attitude: AttitudeId;
  modelSubjectType: ModelSubjectType;
  modelSex: ModelSexId;
  modelEthnicity: ModelEthnicityId;
  modelBodyType: ModelBodyTypeId;
  modelHairColor: ModelHairColorId;
  modelHairCut: ModelHairCutId;
  modelHairLength: ModelHairLengthId;
  modelOutfitStyle: ModelOutfitStyleId;
  modelPose: ModelPoseId;
  animalSpecies: AnimalSpeciesId;
  animalPose: AnimalPoseId;
  customValues: Partial<Record<CustomFieldKey, string>>;
  explicitOutros: CustomFieldKey[];
  antiAiLock: boolean;
  outputAspectRatio: OutputAspectRatioId;
  language: PromptLanguage;
  targetModel: TargetModelId;
}

export type HistoryEntrySource = 'saved' | 'copied';

export interface HistoryEntry {
  id: string;
  createdAt: string;
  prompt: string;
  summary: string;
  brandLabel: string;
  categoryLabel: string;
  presetLabel: string | null;
  source?: HistoryEntrySource;
  state: PromptDirectorState;
}
