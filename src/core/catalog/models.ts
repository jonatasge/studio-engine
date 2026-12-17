import type {
  CatalogOption,
  ProductCategoryId,
  ReferenceTypeId,
  TargetModelId,
} from '../../types/prompt';
export interface TargetModelOption {
  id: TargetModelId;
  label: string;
  shortLabel: string;
  description: string;
  icon: 'gemini' | 'generic';
}
export const TARGET_MODELS: readonly TargetModelOption[] = [
  {
    id: 'generic',
    label: 'Não otimizar',
    shortLabel: 'Não otimizar',
    description:
      'Estrutura fotográfica universal sem dependências de chat — funciona em qualquer IA de imagem.',
    icon: 'generic',
  },
  {
    id: 'gemini-nano-banana',
    label: 'Gemini',
    shortLabel: 'Gemini',
    description:
      'Otimizado para geração multimodal no Gemini (Nano Banana) com travamento direto às imagens anexadas.',
    icon: 'gemini',
  },
];
export const PRODUCT_CATEGORIES: readonly CatalogOption<ProductCategoryId>[] = [
  {
    id: 'moda-acessorios',
    label: 'Moda & Acessórios',
  },
  {
    id: 'relogios-joias',
    label: 'Relógios & Joias',
  },
  {
    id: 'beleza-cosmeticos',
    label: 'Beleza & Cosméticos',
  },
  {
    id: 'tech-objetos',
    label: 'Tech & Objetos',
  },
  {
    id: 'automotivo',
    label: 'Automotivo',
  },
  {
    id: 'alimentos-bebidas',
    label: 'Alimentos & Bebidas',
  },
  {
    id: 'outro',
    label: 'Outro',
  },
];
/**
 * Category × Mode physical grounding:
 * Replaces generic filler with concrete scale, contact-shadow, and material physics
 * specific to what is actually being photographed.
 */
export const MAX_REFERENCES = 3;

export const REFERENCE_TYPES: readonly CatalogOption<ReferenceTypeId>[] = [
  {
    id: 'logo',
    label: 'Logo',
  },
  {
    id: 'frente',
    label: 'Frente',
  },
  {
    id: 'lateral-3-4',
    label: '3/4',
  },
  {
    id: 'lateral',
    label: 'Lateral',
  },
  {
    id: 'traseira',
    label: 'Traseira',
  },
  {
    id: 'superior',
    label: 'Superior',
  },
  {
    id: 'inferior',
    label: 'Inferior',
  },
  {
    id: 'interna',
    label: 'Interna',
  },
  {
    id: 'macro-detalhe',
    label: 'Macro / Detalhe',
  },
  {
    id: 'modelo-cenario',
    label: 'Ref. de Modelo / Cenário',
  },
];
