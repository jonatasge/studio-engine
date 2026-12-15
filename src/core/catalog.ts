import type {
  AttitudeId,
  CameraLensId,
  CatalogOption,
  DirectionPreset,
  FilmStockId,
  FormatId,
  LightingId,
  PresetId,
  ProductCategoryId,
  PromptDirectorState,
  ReferenceTypeId,
  ScenarioId,
  ShootingModeId,
  TargetModelId,
} from '../types/prompt';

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
    label: 'Geral (Qualquer IA)',
    shortLabel: 'Geral / Universal',
    description: 'Estrutura universal agnóstica de plataforma — funciona em qualquer gerador de imagem.',
    icon: 'generic',
  },
  {
    id: 'gemini-nano-banana',
    label: 'Nano Banana / Gemini',
    shortLabel: 'Nano Banana / Gemini',
    description: 'Otimizado para geração multimodal no Gemini (Nano Banana) com diretivas de referência anexada e física fotográfica natural.',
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
    promptEn: 'Tech & Industrial Objects',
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
    promptPt: 'Produto Comercial',
    promptEn: 'Commercial Product',
  },
];

export const REFERENCE_TYPES: readonly CatalogOption<ReferenceTypeId>[] = [
  {
    id: 'frente',
    label: 'Frente',
    promptPt: 'Vista frontal do produto',
    promptEn: 'Front view of the product',
  },
  {
    id: 'lateral-3-4',
    label: 'Lateral / 3-4',
    promptPt: 'Vista lateral / ângulo 3/4',
    promptEn: 'Side / 3/4 angle view',
  },
  {
    id: 'macro-detalhe',
    label: 'Macro / Detalhe',
    promptPt: 'Macro de materiais, acabamentos e microtexturas',
    promptEn: 'Macro reference of materials, finishes, and micro-textures',
  },
  {
    id: 'logo',
    label: 'Logo',
    promptPt: 'Aplicação exata de logo, tipografia e gravações',
    promptEn: 'Exact logo placement, typography, and engravings',
  },
  {
    id: 'modelo-cenario',
    label: 'Ref. de Modelo / Cenário',
    promptPt: 'Referência de casting/modelo e atmosfera de cenário',
    promptEn: 'Model casting and scene environment reference',
  },
];

export const FORMAT_OPTIONS: readonly CatalogOption<FormatId>[] = [
  {
    id: 'campanha',
    label: 'Campanha',
    promptPt: 'Fotografia de campanha comercial high-fashion de alto impacto visual',
    promptEn: 'High-impact commercial campaign photography',
  },
  {
    id: 'editorial',
    label: 'Editorial',
    promptPt: 'Fotografia editorial de revista impressa independente com forte assinatura autoral',
    promptEn: 'Print magazine editorial photography with strong auteur signature',
  },
  {
    id: 'lookbook',
    label: 'Lookbook',
    promptPt: 'Fotografia de lookbook contemporâneo com leitura nítida da peça e atitude crua',
    promptEn: 'Contemporary lookbook photography with crisp silhouette reading and raw poise',
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    promptPt: 'Fotografia lifestyle documental inserida em contexto real, sem encenação artificial',
    promptEn: 'Documentary lifestyle photography grounded in a real setting, unscripted feel',
  },
  {
    id: 'ecommerce-still',
    label: 'E-commerce / Still',
    shortLabel: 'E-commerce/Still',
    promptPt: 'Fotografia de e-commerce / packshot técnico com leitura rigorosa de construção e cor real',
    promptEn: 'Technical e-commerce / packshot photography with strict structural clarity and true color accuracy',
  },
];

export const MODE_OPTIONS: readonly CatalogOption<ShootingModeId>[] = [
  {
    id: 'com-modelo',
    label: 'Com Modelo (Editorial/Candid)',
    shortLabel: 'Com Modelo',
    promptPt: 'Com modelo em registro editorial/candid, integrando o produto com naturalidade física e escala real',
    promptEn: 'With model in candid/editorial framing, physically integrating the product at true-to-life scale',
  },
  {
    id: 'still',
    label: 'Still / Produto Isolado',
    shortLabel: 'Still / Isolado',
    promptPt: 'Still life / produto isolado como único protagonista absoluto, zero mãos ou figurantes indesejados',
    promptEn: 'Still life / isolated product as the sole hero subject, no distracting hands or background figures',
  },
];

export const SCENARIO_OPTIONS: readonly CatalogOption<ScenarioId>[] = [
  {
    id: 'interior-carro',
    label: 'Interior / vidro de carro',
    shortLabel: 'Interior de carro',
    promptPt: 'Interior de carro à meia-luz ou enquadramento atravessando o vidro com reflexos reais do vidro e estofado',
    promptEn: 'Car interior or shot framed through car window with authentic glass reflections and upholstery texture',
  },
  {
    id: 'ceu-azul-chapado',
    label: 'Céu azul chapado',
    shortLabel: 'Céu chapado',
    promptPt: 'Céu azul profundo e limpo sem nuvens artificiais servindo de plano gráfico minimalista',
    promptEn: 'Flat deep-blue cloudless sky acting as a stark graphic backdrop',
  },
  {
    id: 'elevador-inox',
    label: 'Elevador / superfície de inox',
    shortLabel: 'Elevador / Inox',
    promptPt: 'Interior de elevador ou painel de aço inox escovado com reflexos metálicos imperfeitos e marcas sutis de uso',
    promptEn: 'Brushed stainless-steel elevator or metallic industrial surface with imperfect specular reflections',
  },
  {
    id: 'asfalto-molhado-noite',
    label: 'Asfalto molhado à noite',
    shortLabel: 'Asfalto molhado',
    promptPt: 'Rua urbana de asfalto molhado à noite com poças refletindo luzes distantes e textura granulada do pavimento',
    promptEn: 'Wet urban asphalt street at night with puddles reflecting distant city lights and gritty pavement texture',
  },
  {
    id: 'fachada-brutalista',
    label: 'Fachada brutalista / vidro',
    shortLabel: 'Brutalismo / Vidro',
    promptPt: 'Arquitetura brutalista de concreto aparente, aço e vidro estrutural com linhas rígidas e escala monumental',
    promptEn: 'Brutalist raw concrete, steel, and architectural glass facade with stark geometric lines',
  },
  {
    id: 'pedra-mineral',
    label: 'Pedra / superfície mineral',
    shortLabel: 'Superfície mineral',
    promptPt: 'Bloco de pedra bruta, basalto ou superfície mineral porosa com relevo tátil e bordas irregulares naturais',
    promptEn: 'Raw stone plinth, basalt, or porous mineral surface with tactile relief and natural irregular edges',
  },
  {
    id: 'estudio-cru',
    label: 'Estúdio cru',
    shortLabel: 'Estúdio cru',
    promptPt: 'Estúdio fotográfico cru de fundo neutro/cinza técnico controlado, sem props supérfluos',
    promptEn: 'Raw photography studio with controlled neutral technical backdrop and zero superfluous props',
  },
];

export const LIGHTING_OPTIONS: readonly CatalogOption<LightingId>[] = [
  {
    id: 'flash-direto',
    label: 'Flash direto on-camera',
    shortLabel: 'Flash direto',
    promptPt: 'Flash direto on-camera estourado de curta distância, queda rápida de luz no fundo, sombras secas coladas à silhueta e especularidade crua',
    promptEn: 'Harsh direct on-camera flash at close range, rapid background falloff, tight hard drop shadows, raw specular punch',
  },
  {
    id: 'sol-brutal',
    label: 'Sol brutal de meio-dia',
    shortLabel: 'Sol meio-dia',
    promptPt: 'Sol direto brutal de meio-dia sem difusor, sombras recortadas a navalha, altas luzes intensas e contraste óptico seco',
    promptEn: 'Unfiltered brutal midday direct sunlight, razor-sharp hard shadows, crisp highlights, high optical contrast',
  },
  {
    id: 'luz-mista-noturna',
    label: 'Luz mista noturna (néon/tungstênio)',
    shortLabel: 'Luz mista noturna',
    promptPt: 'Iluminação urbana mista noturna combinando tungstênio quente, néon residual e luz ambiente fria com profundidade cinematográfica',
    promptEn: 'Mixed night practical lighting blending warm tungsten, ambient neon bleed, and cool urban shadows',
  },
  {
    id: 'chiaroscuro-lateral',
    label: 'Chiaroscuro lateral duro',
    shortLabel: 'Chiaroscuro lateral',
    promptPt: 'Chiaroscuro lateral duro e direcional esculpindo relevos, texturas e volumes com grandes áreas de sombra densa',
    promptEn: 'Hard directional side chiaroscuro carving material depth and silhouettes against deep dense shadows',
  },
  {
    id: 'estudio-negative-fill',
    label: 'Estúdio com Negative Fill',
    shortLabel: 'Negative Fill',
    promptPt: 'Luz controlada de estúdio com negative fill estratégico (bandeiras pretas) para definir bordas, contraste real de materiais e zero aspecto lavado',
    promptEn: 'Controlled studio key light shaped with aggressive negative fill to carve crisp edges, true material contrast, and zero washed-out glare',
  },
  {
    id: 'contraluz-dramatica',
    label: 'Contraluz dramática',
    shortLabel: 'Contraluz',
    promptPt: 'Contraluz dramática desenhando recorte de luz na silhueta do produto, com flare óptico contido e frente modelada por rebote mínimo',
    promptEn: 'Dramatic backlighting carving rim highlights along the product silhouette with restrained optical flare and subtle front bounce',
  },
];

export const CAMERA_OPTIONS: readonly CatalogOption<CameraLensId>[] = [
  {
    id: '24-28mm-proxima',
    label: '24mm / 28mm próxima (distorção crua)',
    shortLabel: '24/28mm crua',
    promptPt: 'Lente grande-angular 24mm/28mm muito próxima ao sujeito, leve distorção de perspectiva crua e energia imediata',
    promptEn: 'Close-range 24mm/28mm wide-angle lens with subtle raw perspective distortion and visceral immediacy',
  },
  {
    id: '35mm-editorial',
    label: '35mm editorial',
    shortLabel: '35mm editorial',
    promptPt: 'Lente 35mm editorial clássica equilibrando presença do produto e contexto arquitetônico/ambiental',
    promptEn: 'Classic 35mm editorial lens balancing product presence with surrounding spatial context',
  },
  {
    id: '50mm-anamorfica',
    label: '50mm anamórfica',
    shortLabel: '50mm anamórfica',
    promptPt: 'Lente 50mm anamórfica de cinema, compressão natural, bokeh oval sutil e proporção narrativa widescreen',
    promptEn: '50mm anamorphic cinema lens with natural spatial compression, subtle oval bokeh, and narrative frame depth',
  },
  {
    id: '85mm-retrato',
    label: '85mm retrato',
    shortLabel: '85mm retrato',
    promptPt: 'Lente 85mm telefoto curta com geometria fiel sem distorção, separação limpa de planos e foco cirúrgico no produto',
    promptEn: '85mm short telephoto lens with distortion-free geometry, clean plane separation, and surgical focus on the product',
  },
  {
    id: 'macro-detalhes',
    label: 'Macro (detalhes / materiais)',
    shortLabel: 'Macro detalhes',
    promptPt: 'Lente macro 100mm revelando microtexturas, costuras, gravações, escovado metálico e construção física em nitidez extrema',
    promptEn: '100mm macro lens capturing micro-textures, stitching, brushed surfaces, engravings, and build tolerances in extreme sharpness',
  },
  {
    id: 'contra-plongee-extremo',
    label: 'Contra-plongée extremo',
    shortLabel: 'Contra-plongée',
    promptPt: 'Ângulo contra-plongée extremo (câmera rente ao chão apontada para cima), conferindo imponência escultórica e profundidade fechada',
    promptEn: 'Extreme low-angle worm’s-eye perspective looking sharply upward for monumental sculptural scale',
  },
  {
    id: 'zenital-flat-lay',
    label: 'Zenital (flat lay)',
    shortLabel: 'Zenital / Flat lay',
    promptPt: 'Enquadramento zenital estrito a 90° de cima para baixo (flat lay arquitetônico), alinhamento geométrico preciso',
    promptEn: 'Strict 90-degree overhead top-down zenital flat lay with disciplined geometric alignment',
  },
  {
    id: 'angulo-holandes',
    label: 'Ângulo holandês',
    shortLabel: 'Ângulo holandês',
    promptPt: 'Ângulo holandês inclinado gerando tensão gráfica, dinamismo editorial e quebra de simetria previsível',
    promptEn: 'Tilted Dutch angle introducing graphic tension, editorial kinetic energy, and off-kilter framing',
  },
];

export const FILM_OPTIONS: readonly CatalogOption<FilmStockId>[] = [
  {
    id: 'kodak-portra-400',
    label: 'Kodak Portra 400',
    shortLabel: 'Portra 400',
    promptPt: 'Película analógica Kodak Portra 400, tons de pele orgânicos, grão fino real e transição natural nas altas luzes',
    promptEn: 'Kodak Portra 400 analog film look, authentic skin rendering, organic fine grain, natural highlight roll-off',
  },
  {
    id: 'kodak-ektar-100',
    label: 'Kodak Ektar 100',
    shortLabel: 'Ektar 100',
    promptPt: 'Película Kodak Ektar 100, microcontraste elevado, saturação densa e limpa, nitidez cristalina sob luz forte',
    promptEn: 'Kodak Ektar 100 film stock, crisp micro-contrast, dense true-to-life color saturation, razor definition in bright sun',
  },
  {
    id: 'cinestill-800t',
    label: 'CineStill 800T',
    shortLabel: 'CineStill 800T',
    promptPt: 'Película CineStill 800T balanceada para tungstênio, halation avermelhado sutil em fontes pontuais de luz e sombras frias cinematográficas',
    promptEn: 'CineStill 800T tungsten-balanced cinema stock with subtle red halation around practical lights and cool nocturnal shadows',
  },
  {
    id: 'pb-35mm-puxado',
    label: '35mm P&B puxado (ISO alto)',
    shortLabel: '35mm P&B ISO alto',
    promptPt: 'Filme 35mm preto e branco puxado em ISO alto (3200), grão de prata aparente, pretos profundos esmagados e contraste editorial visceral',
    promptEn: 'Pushed high-ISO 35mm black-and-white silver gelatin film (ISO 3200), gritty authentic grain, deep crushed blacks, visceral contrast',
  },
  {
    id: 'medio-formato-cru',
    label: 'Médio Formato Digital cru',
    shortLabel: 'Médio Formato Cru',
    promptPt: 'Médio formato digital cru (estilo Hasselblad/Phase One), faixa dinâmica real, micro-resolução clínica de materiais sem acabamento artificial',
    promptEn: 'Raw digital medium format (Hasselblad/Phase One aesthetic), honest dynamic range, clinical material micro-resolution with zero glossy AI polish',
  },
];

export const ATTITUDE_OPTIONS: readonly CatalogOption<AttitudeId>[] = [
  {
    id: 'flagrante-movimento',
    label: 'Flagrante em movimento',
    shortLabel: 'Flagrante / Movimento',
    promptPt: 'Flagrante espontâneo em movimento real (micro-motion blur sutil nas extremidades, produto mantido em foco nítido)',
    promptEn: 'Candid mid-motion capture with subtle natural motion energy while keeping the product tack-sharp',
  },
  {
    id: 'interagindo-produto',
    label: 'Interagindo naturalmente com o produto',
    shortLabel: 'Interação natural',
    promptPt: 'Modelo interagindo de forma orgânica e despretensiosa com o produto, gestual real sem apresentação artificial para a câmera',
    promptEn: 'Model interacting organically and effortlessly with the product, genuine unforced gesture rather than catalog posing',
  },
  {
    id: 'olhar-dominante',
    label: 'Olhar dominante / blasé',
    shortLabel: 'Dominante / Blasé',
    promptPt: 'Postura contida, expressão blasé e olhar direto dominante com tensão silenciosa de campanha de luxo contemporânea',
    promptEn: 'Restrained posture, blasé expression, and dominant deadpan gaze with quiet contemporary luxury tension',
  },
  {
    id: 'ignorando-camera',
    label: 'Ignorando a câmera',
    shortLabel: 'Ignorando câmera',
    promptPt: 'Sujeito completamente alheio à câmera, olhar fora de quadro como se fosse um fotograma roubado de cena real',
    promptEn: 'Subject completely oblivious to the camera, off-frame gaze like an unscripted observational film still',
  },
  {
    id: 'enquadramento-assimetrico',
    label: 'Enquadramento cortado / assimétrico',
    shortLabel: 'Corte assimétrico',
    promptPt: 'Enquadramento ousado, cortado e assimétrico priorizando geometria, tensão espacial e protagonismo do produto fora do centro',
    promptEn: 'Bold cropped asymmetric framing prioritizing graphic tension and off-center product dominance',
  },
];

export const DIRECTION_PRESETS: readonly DirectionPreset[] = [
  {
    id: 'paparazzi-noturno',
    label: 'Paparazzi Noturno',
    tagline: 'Flash direto estourado, 28mm, alto contraste, estética crua de rua/carro à noite.',
    specBadge: 'FLASH · 28MM · NOITE CRUA',
    values: {
      format: 'campanha',
      mode: 'com-modelo',
      scenario: 'asfalto-molhado-noite',
      lighting: 'flash-direto',
      camera: '24-28mm-proxima',
      film: 'kodak-portra-400',
      attitude: 'flagrante-movimento',
    },
    directivePt:
      'Estética crua de flagrante paparazzi noturno de rua/saída de carro: flash direto estourado em 28mm, alto contraste imediato, fundo mergulhado em escuridão urbana real.',
    directiveEn:
      'Raw nocturnal street/car paparazzi aesthetic: blown-out direct on-camera flash on 28mm, harsh high contrast, background plunging into authentic night darkness.',
  },
  {
    id: 'sol-brutal',
    label: 'Sol Brutal',
    tagline: 'Contra-plongée extremo, céu chapado ou pedra limpa, sol duro de meio-dia, f/8, Ektar 100.',
    specBadge: 'F/8 · SOL DURO · EKTAR 100',
    values: {
      format: 'campanha',
      mode: 'com-modelo',
      scenario: 'ceu-azul-chapado',
      lighting: 'sol-brutal',
      camera: 'contra-plongee-extremo',
      film: 'kodak-ektar-100',
      attitude: 'olhar-dominante',
    },
    directivePt:
      'Direção solar brutal em diafragma fechado f/8 para nitidez máxima de ponta a ponta, sombras secas de meio-dia e contraste gráfico sem suavização.',
    directiveEn:
      'Brutal direct-sun direction stopped down to f/8 for crisp edge-to-edge sharpness, razor midday shadows, and stark unsoftened graphic contrast.',
  },
  {
    id: 'cinema-35mm',
    label: 'Cinema 35mm',
    tagline: 'Anamórfica 50mm, frame narrativo através de vidro/arquitetura, luz mista, CineStill 800T.',
    specBadge: '50MM ANAMÓRFICA · 800T',
    values: {
      format: 'editorial',
      mode: 'com-modelo',
      scenario: 'interior-carro',
      lighting: 'luz-mista-noturna',
      camera: '50mm-anamorfica',
      film: 'cinestill-800t',
      attitude: 'ignorando-camera',
    },
    directivePt:
      'Fotograma narrativo de cinema 35mm enquadrado através de vidro/arquitetura com camadas reais de primeiro plano, luz mista noturna e textura orgânica de CineStill 800T.',
    directiveEn:
      '35mm narrative film still framed through glass/architecture with authentic foreground layers, mixed practical night light, and organic CineStill 800T rendering.',
  },
  {
    id: 'arquitetonico-cru',
    label: 'Arquitetônico Cru',
    tagline: 'Brutalismo, sombras geométricas duras, corte assimétrico, médio formato digital cru.',
    specBadge: 'BRUTALISMO · MÉDIO FORMATO',
    values: {
      format: 'editorial',
      mode: 'com-modelo',
      scenario: 'fachada-brutalista',
      lighting: 'chiaroscuro-lateral',
      camera: '35mm-editorial',
      film: 'medio-formato-cru',
      attitude: 'enquadramento-assimetrico',
    },
    directivePt:
      'Composição arquitetônica brutalista com sombras geométricas duras cortando o plano, enquadramento assimétrico rigoroso e precisão clínica de médio formato.',
    directiveEn:
      'Raw brutalist architectural composition with hard geometric shadow cuts across the frame, strict asymmetric cropping, and clinical medium-format precision.',
  },
  {
    id: 'ecommerce-packshot',
    label: 'E-commerce / Packshot Studio',
    tagline: 'Fundo neutro controlado, negative fill, foco total na construção e fidelidade do produto.',
    specBadge: 'PACKSHOT · NEGATIVE FILL',
    values: {
      format: 'ecommerce-still',
      mode: 'still',
      scenario: 'estudio-cru',
      lighting: 'estudio-negative-fill',
      camera: '85mm-retrato',
      film: 'medio-formato-cru',
      attitude: 'enquadramento-assimetrico',
    },
    directivePt:
      'Packshot comercial de estúdio de alto padrão: fundo neutro controlado, negative fill esculpindo volume e textura real, foco absoluto na fidelidade construtiva do produto.',
    directiveEn:
      'High-grade commercial studio packshot: controlled neutral backdrop, sculpted negative fill defining true material volume, absolute focus on product construction fidelity.',
  },
];

export const DEFAULT_STATE: PromptDirectorState = {
  brandName: '',
  category: 'moda-acessorios',
  productDescription: '',
  references: ['frente', 'lateral-3-4'],
  activePreset: 'paparazzi-noturno',
  format: 'campanha',
  mode: 'com-modelo',
  scenario: 'asfalto-molhado-noite',
  lighting: 'flash-direto',
  camera: '24-28mm-proxima',
  film: 'kodak-portra-400',
  attitude: 'flagrante-movimento',
  antiAiLock: true,
  language: 'pt',
  targetModel: 'gemini-nano-banana',
};

export function findOption<T extends string>(
  list: readonly CatalogOption<T>[],
  id: T
): CatalogOption<T> {
  const found = list.find((item) => item.id === id);
  if (found) return found;
  return list[0]!;
}

export function findPreset(id: PresetId | null): DirectionPreset | null {
  if (!id) return null;
  return DIRECTION_PRESETS.find((preset) => preset.id === id) ?? null;
}

export function detectMatchingPreset(state: PromptDirectorState): PresetId | null {
  for (const preset of DIRECTION_PRESETS) {
    const v = preset.values;
    const baseMatch =
      state.format === v.format &&
      state.mode === v.mode &&
      state.scenario === v.scenario &&
      state.lighting === v.lighting &&
      state.camera === v.camera &&
      state.film === v.film;

    if (!baseMatch) continue;
    if (state.mode === 'still' || state.attitude === v.attitude) {
      return preset.id;
    }
  }
  return null;
}
