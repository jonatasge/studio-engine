export type ProductCategoryId =
  | 'moda-acessorios'
  | 'relogios-joias'
  | 'beleza-cosmeticos'
  | 'tech-objetos'
  | 'automotivo'
  | 'alimentos-bebidas'
  | 'outro';

export type ReferenceTypeId = 'frente' | 'lateral-3-4' | 'macro-detalhe' | 'logo' | 'modelo-cenario';

export type FormatId =
  | 'campanha'
  | 'editorial'
  | 'lookbook'
  | 'lifestyle'
  | 'ecommerce-still'
  | 'cinema-film-still';

export type ShootingModeId = 'com-modelo' | 'still';

export type ScenarioId =
  | 'interior-carro'
  | 'ceu-azul-chapado'
  | 'elevador-inox'
  | 'asfalto-molhado-noite'
  | 'fachada-brutalista'
  | 'pedra-mineral'
  | 'estudio-cru';

export type LightingId =
  | 'flash-direto'
  | 'sol-brutal'
  | 'luz-mista-noturna'
  | 'chiaroscuro-lateral'
  | 'estudio-negative-fill'
  | 'contraluz-dramatica';

export type LensId =
  | '24-28mm-proxima'
  | '35mm-editorial'
  | '50mm-anamorfica'
  | '85mm-retrato'
  | 'macro-detalhes';

export type CameraEffectId =
  | 'natural'
  | 'profundidade-rasa'
  | 'profundidade-total'
  | 'longa-exposicao-fluxo'
  | 'panning-velocidade'
  | 'shutter-drag-flash'
  | 'tilt-shift';

export type CameraAngleId =
  | 'nivel-olhos'
  | 'contra-plongee'
  | 'contra-plongee-extremo'
  | 'plongee-alto'
  | 'plongee-alto-extremo'
  | 'vista-topo'
  | 'angulo-holandes'
  | 'angulo-lateral'
  | 'vista-costas'
  | 'ponto-de-vista-pov';

export type FramingCompositionId =
  | 'plano-medio'
  | 'close-up'
  | 'plano-aberto'
  | 'corpo-inteiro'
  | 'emoldurado'
  | 'simetrico'
  | 'linhas-guia'
  | 'sobre-ombro';

export type FilmStockId =
  | 'kodak-portra-400'
  | 'kodak-ektar-100'
  | 'cinestill-800t'
  | 'pb-35mm-puxado'
  | 'medio-formato-cru';

export type AttitudeId =
  | 'flagrante-movimento'
  | 'interagindo-produto'
  | 'olhar-dominante'
  | 'ignorando-camera'
  | 'enquadramento-assimetrico';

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

export interface CatalogOption<T extends string> {
  id: T;
  label: string;
  shortLabel?: string;
  imageUrl?: string;
  promptPt: string;
  promptEn: string;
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
    angle: CameraAngleId;
    framing: FramingCompositionId;
    film: FilmStockId;
    attitude: AttitudeId;
  };
  directivePt: string;
  directiveEn: string;
}

export interface PromptDirectorState {
  brandName: string;
  category: ProductCategoryId;
  productDescription: string;
  references: ReferenceTypeId[];
  activePreset: PresetId | null;
  format: FormatId;
  mode: ShootingModeId;
  scenario: ScenarioId;
  lighting: LightingId;
  lens: LensId;
  cameraEffect: CameraEffectId;
  angle: CameraAngleId;
  framing: FramingCompositionId;
  film: FilmStockId;
  attitude: AttitudeId;
  antiAiLock: boolean;
  language: PromptLanguage;
  targetModel: TargetModelId;
}

export interface HistoryEntry {
  id: string;
  createdAt: string;
  prompt: string;
  summary: string;
  brandLabel: string;
  categoryLabel: string;
  presetLabel: string | null;
  state: PromptDirectorState;
}
