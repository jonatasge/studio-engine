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

export interface CategoryGrounding {
  withModelPt: string;
  withModelEn: string;
  stillPt: string;
  stillEn: string;
}

export const TARGET_MODELS: readonly TargetModelOption[] = [
  {
    id: 'generic',
    label: 'Não otimizar',
    shortLabel: 'Não otimizar',
    description: 'Estrutura fotográfica universal sem dependências de chat — funciona em qualquer IA de imagem.',
    icon: 'generic',
  },
  {
    id: 'gemini-nano-banana',
    label: 'Gemini',
    shortLabel: 'Gemini',
    description: 'Otimizado para geração multimodal no Gemini (Nano Banana) com travamento direto às imagens anexadas.',
    icon: 'gemini',
  },
];

export const PRODUCT_CATEGORIES: readonly CatalogOption<ProductCategoryId>[] = [
  {
    id: 'moda-acessorios',
    label: 'Moda & Acessórios',
    promptPt: 'Moda & Acessórios',
    promptEn: 'Fashion & Accessories',
  },
  {
    id: 'relogios-joias',
    label: 'Relógios & Joias',
    promptPt: 'Relógios & Joias',
    promptEn: 'Watches & Jewelry',
  },
  {
    id: 'beleza-cosmeticos',
    label: 'Beleza & Cosméticos',
    promptPt: 'Beleza & Cosméticos',
    promptEn: 'Beauty & Cosmetics',
  },
  {
    id: 'tech-objetos',
    label: 'Tech & Objetos',
    promptPt: 'Tech & Objetos',
    promptEn: 'Tech & Objects',
  },
  {
    id: 'automotivo',
    label: 'Automotivo',
    promptPt: 'Automotivo',
    promptEn: 'Automotive',
  },
  {
    id: 'alimentos-bebidas',
    label: 'Alimentos & Bebidas',
    promptPt: 'Alimentos & Bebidas',
    promptEn: 'Food & Beverage',
  },
  {
    id: 'outro',
    label: 'Outro',
    promptPt: 'Objeto Comercial',
    promptEn: 'Commercial Object',
  },
];

/**
 * Category × Mode physical grounding:
 * Replaces generic filler with concrete scale, contact-shadow, and material physics
 * specific to what is actually being photographed.
 */
export const CATEGORY_GROUNDING: Record<ProductCategoryId, CategoryGrounding> = {
  'moda-acessorios': {
    withModelPt:
      'peça vestida/portada com caimento gravitacional real, vincos naturais de movimento, tensão visível em costuras, alças e ferragens em escala corporal exata',
    withModelEn:
      'worn/carried with natural gravitational drape, real movement creases, visible seam tension and hardware at true human-body scale',
    stillPt:
      'peça apoiada fisicamente sobre a superfície com peso real, estrutura de corte intacta, trama/couro/costuras em nitidez tátil e sombra de contato seca',
    stillEn:
      'physically grounded on the surface with real material weight, intact silhouette structure, tack-sharp weave/leather/stitching, and crisp contact shadow',
  },
  'relogios-joias': {
    withModelPt:
      'usado diretamente sobre a pele (pulso/mão/pescoço/orelha) em escala milimétrica real, sombra de contato justa na pele, reflexos controlados em metal escovado/polido, cristal e gravações legíveis',
    withModelEn:
      'worn directly against bare skin (wrist/hand/neck/ear) at exact millimeter scale, tight skin contact shadow, controlled speculars on brushed/polished metal, crystal, and crisp engravings',
    stillPt:
      'apoiado com peso metálico real e sombra de contato nítida, arestas chanfradas definidas, reflexos escuros controlados no cristal/metal sem estouro branco, mostrador e cravações legíveis',
    stillEn:
      'resting with true metallic weight and sharp contact shadow, crisp chamfered edges, dark controlled reflections across crystal/metal with zero blown highlights, legible dial and settings',
  },
  'beleza-cosmeticos': {
    withModelPt:
      'segurado ou aplicado junto à pele real (poros e linhas naturais visíveis), escala fiel à mão humana, refração real no vidro/acrílico, menisco líquido coerente e tipografia do rótulo legível',
    withModelEn:
      'held or applied next to unretouched skin (visible pores and fine lines), true hand-to-bottle scale, honest glass/acrylic refraction, accurate liquid meniscus, sharp label typography',
    stillPt:
      'frasco/embalagem firme na superfície com sombra de contato marcada, refração e transparência físicas reais, textura fiel da tampa/rótulo e tipografia nítida sem distorção',
    stillEn:
      'vessel grounded with crisp contact shadow, accurate physical refraction and translucency, true cap/label finish, and distortion-free typography',
  },
  'tech-objetos': {
    withModelPt:
      'manuseado em uso real com proporção ergonômica exata na mão/espaço, resposta especular fiel em alumínio anodizado, polímero fosco ou vidro, portas, botões e junções sem deformação',
    withModelEn:
      'handled in real use at exact ergonomic hand/spatial scale, true specular response on anodized metal, matte polymer, or glass, intact ports, buttons, and seam tolerances',
    stillPt:
      'objeto apoiado com precisão industrial, arestas, chanfros, encaixes, serigrafia e contraste entre superfícies foscas e reflexivas totalmente nítidos, sombra de contato sólida',
    stillEn:
      'object grounded with industrial precision, razor-sharp chamfers, seams, screen-printed markings, matte-vs-specular contrast, and solid contact shadow',
  },
  automotivo: {
    withModelPt:
      'sujeito integrado ao veículo (ao volante, saindo da porta ou junto à carroceria) em escala automotiva real, verniz da pintura refletindo o entorno real e vãos de painéis exatos',
    withModelEn:
      'subject integrated with the vehicle (seated inside, stepping out, or standing beside bodywork) at true automotive scale, clearcoat paint reflecting the real environment, exact panel gaps',
    stillPt:
      'veículo/componente em escala real com pneus/base firmes no solo, reflexos contínuos e coerentes na carroceria/vidros, pinças, emblemas e linhas de vinco preservados com rigor',
    stillEn:
      'vehicle/part at true scale with solid tire/base ground contact, coherent environment reflections across bodywork and glass, crisp badging, calipers, and body creases',
  },
  'alimentos-bebidas': {
    withModelPt:
      'segurado ou consumido em gesto espontâneo real, escala fiel à mão, condensação/textura orgânica autêntica (gotículas, espuma, crosta ou embalagem intacta) sem aparência de maquete',
    withModelEn:
      'held or enjoyed in an unscripted real gesture, true hand scale, authentic organic texture (condensation droplets, foam, crust, or intact packaging) with zero food-styling plastic look',
    stillPt:
      'produto/embalagem apoiado com textura orgânica real (gotículas naturais, refração líquida, relevo do alimento ou rótulo impresso fiel), sombra de contato densa e zero verniz artificial',
    stillEn:
      'product/packaging grounded with honest organic texture (natural droplets, liquid refraction, tactile food surface or crisp printed label), dense contact shadow, zero artificial glaze',
  },
  outro: {
    withModelPt:
      'objeto integrado fisicamente ao sujeito em escala real, pegada/apoio anatomicamente natural e interação coerente de sombra e reflexo',
    withModelEn:
      'object physically integrated with the subject at true real-world scale, anatomically natural grip/placement, coherent shadow and reflection transfer',
    stillPt:
      'objeto apoiado fisicamente na superfície em escala real, sombra de contato firme, geometria e microtexturas originais preservadas sem alterações',
    stillEn:
      'object physically grounded on the surface at true scale, solid contact shadow, original geometry and micro-textures preserved verbatim',
  },
};

export const REFERENCE_TYPES: readonly CatalogOption<ReferenceTypeId>[] = [
  {
    id: 'frente',
    label: 'Frente',
    promptPt: 'frente',
    promptEn: 'front view',
  },
  {
    id: 'lateral-3-4',
    label: 'Lateral / 3-4',
    promptPt: 'lateral/3-4',
    promptEn: 'side/3-4 angle',
  },
  {
    id: 'macro-detalhe',
    label: 'Macro / Detalhe',
    promptPt: 'macro de textura/material',
    promptEn: 'material/texture macro',
  },
  {
    id: 'logo',
    label: 'Logo',
    promptPt: 'logo/tipografia exata',
    promptEn: 'exact logo/markings',
  },
  {
    id: 'modelo-cenario',
    label: 'Ref. de Modelo / Cenário',
    promptPt: 'referência de modelo/cenário',
    promptEn: 'model/scene reference',
  },
];
