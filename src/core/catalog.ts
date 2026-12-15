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

export interface CategoryGrounding {
  withModelPt: string;
  withModelEn: string;
  stillPt: string;
  stillEn: string;
}

export const TARGET_MODELS: readonly TargetModelOption[] = [
  {
    id: 'generic',
    label: 'Geral (Qualquer IA)',
    shortLabel: 'Geral / Universal',
    description: 'Estrutura fotográfica universal sem dependências de chat — funciona em qualquer IA de imagem.',
    icon: 'generic',
  },
  {
    id: 'gemini-nano-banana',
    label: 'Nano Banana / Gemini',
    shortLabel: 'Nano Banana / Gemini',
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

export const FORMAT_OPTIONS: readonly CatalogOption<FormatId>[] = [
  {
    id: 'campanha',
    label: 'Campanha',
    promptPt: 'Foto de campanha publicitária impressa, composição gráfica decisiva e produto como ponto focal imediato',
    promptEn: 'Print advertising campaign photograph, decisive graphic composition, product as immediate focal anchor',
  },
  {
    id: 'editorial',
    label: 'Editorial',
    promptPt: 'Foto editorial de revista impressa independente, enquadramento autoral assimétrico e narrativa visual crua',
    promptEn: 'Independent print magazine editorial photograph, asymmetric framing, raw observational narrative',
  },
  {
    id: 'lookbook',
    label: 'Lookbook',
    promptPt: 'Foto de lookbook contemporâneo com leitura integral e desobstruída da silhueta e proporção do produto',
    promptEn: 'Contemporary lookbook photograph with unobstructed silhouette and proportion clarity',
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    promptPt: 'Foto documental lifestyle capturada em uso real no ambiente, composição espontânea sem pose encenada',
    promptEn: 'Documentary lifestyle photograph captured mid-use in a real environment, unscripted non-posed framing',
  },
  {
    id: 'ecommerce-still',
    label: 'E-commerce / Still',
    shortLabel: 'E-commerce/Still',
    promptPt: 'Packshot comercial técnico, fidelidade absoluta de cor, alinhamento limpo e leitura estrutural completa',
    promptEn: 'Technical commercial packshot, true color fidelity, disciplined alignment, complete structural clarity',
  },
];

export const MODE_OPTIONS: readonly CatalogOption<ShootingModeId>[] = [
  {
    id: 'com-modelo',
    label: 'Com Modelo (Editorial/Candid)',
    shortLabel: 'Com Modelo',
    promptPt: 'Com modelo real em registro candid/editorial',
    promptEn: 'With real model in candid/editorial frame',
  },
  {
    id: 'still',
    label: 'Still / Produto Isolado',
    shortLabel: 'Still / Isolado',
    promptPt: 'Still isolado — apenas o produto em quadro, zero mãos, corpos ou figurantes',
    promptEn: 'Isolated still life — product only in frame, zero hands, people, or background figures',
  },
];

export const SCENARIO_OPTIONS: readonly CatalogOption<ScenarioId>[] = [
  {
    id: 'interior-carro',
    label: 'Interior / vidro de carro',
    shortLabel: 'Interior de carro',
    promptPt: 'Interior de carro em couro escuro fotografado através do vidro lateral entreaberto com reflexos sutis no vidro',
    promptEn: 'Dark leather car interior shot through a partially open side window with faint real glass reflections',
  },
  {
    id: 'ceu-azul-chapado',
    label: 'Céu azul chapado',
    shortLabel: 'Céu chapado',
    promptPt: 'Fundo inteiramente preenchido por céu azul cobalto limpo sem nuvens, plano gráfico puro',
    promptEn: 'Backdrop filled entirely by cloudless deep cobalt sky, stark graphic plane',
  },
  {
    id: 'elevador-inox',
    label: 'Elevador / superfície de inox',
    shortLabel: 'Elevador / Inox',
    promptPt: 'Cabine de elevador revestida em aço inox escovado com micro-arranhões reais e reflexos metálicos difusos',
    promptEn: 'Brushed stainless-steel elevator cabin with fine real surface scuffs and soft metallic reflections',
  },
  {
    id: 'asfalto-molhado-noite',
    label: 'Asfalto molhado à noite',
    shortLabel: 'Asfalto molhado',
    promptPt: 'Rua urbana de asfalto escuro recém-molhado à noite, pavimento granulado e poças espelhando luzes distantes',
    promptEn: 'Freshly wet dark urban asphalt street at night, gritty aggregate texture and puddles mirroring distant lights',
  },
  {
    id: 'fachada-brutalista',
    label: 'Fachada brutalista / vidro',
    shortLabel: 'Brutalismo / Vidro',
    promptPt: 'Fachada brutalista de concreto aparente ripado e vidro estrutural escuro com linhas ortogonais rígidas',
    promptEn: 'Brutalist board-formed raw concrete and dark structural glass facade with rigid orthogonal geometry',
  },
  {
    id: 'pedra-mineral',
    label: 'Pedra / superfície mineral',
    shortLabel: 'Superfície mineral',
    promptPt: 'Bloco monolítico de basalto cinza-escuro poroso com arestas lascadas naturais e grão mineral tátil',
    promptEn: 'Monolithic dark-gray porous basalt block with natural fractured edges and tactile mineral grain',
  },
  {
    id: 'estudio-cru',
    label: 'Estúdio cru',
    shortLabel: 'Estúdio cru',
    promptPt: 'Fundo infinito de estúdio cinza neutro fosco sem objetos decorativos, textura sutil de papel fotográfico',
    promptEn: 'Matte neutral-gray seamless studio paper backdrop, zero decorative props, faint paper texture',
  },
];

export const LIGHTING_OPTIONS: readonly CatalogOption<LightingId>[] = [
  {
    id: 'flash-direto',
    label: 'Flash direto on-camera',
    shortLabel: 'Flash direto',
    promptPt: 'Flash direto on-camera frontal de curta distância, queda brusca de luz no fundo, sombra dura colada atrás do sujeito e reflexo especular seco',
    promptEn: 'Close-range direct on-camera bare flash, steep background falloff, tight hard drop shadow behind subject, crisp specular punch',
  },
  {
    id: 'sol-brutal',
    label: 'Sol brutal de meio-dia',
    shortLabel: 'Sol meio-dia',
    promptPt: 'Sol direto vertical de meio-dia sem difusão nem rebatedor, sombras pretas recortadas a navalha e altas luzes secas',
    promptEn: 'Unfiltered overhead midday direct sunlight with zero diffusion or fill bounce, razor-edged black shadows, hard crisp highlights',
  },
  {
    id: 'luz-mista-noturna',
    label: 'Luz mista noturna (néon/tungstênio)',
    shortLabel: 'Luz mista noturna',
    promptPt: 'Luz ambiente noturna mista combinando tungstênio 3200K quente de um lado e ciano/néon urbano frio nas sombras',
    promptEn: 'Mixed night practical light combining warm 3200K tungsten on key side with cool cyan/urban neon spill in shadows',
  },
  {
    id: 'chiaroscuro-lateral',
    label: 'Chiaroscuro lateral duro',
    shortLabel: 'Chiaroscuro lateral',
    promptPt: 'Feixe único lateral duro a 90° esculpindo volume e relevo de textura, lado oposto mergulhado em sombra densa 4:1',
    promptEn: 'Single hard 90-degree side beam carving surface relief and volume, opposite side falling into dense 4:1 shadow',
  },
  {
    id: 'estudio-negative-fill',
    label: 'Estúdio com Negative Fill',
    shortLabel: 'Negative Fill',
    promptPt: 'Luz principal controlada em 45° bloqueada por bandeiras pretas laterais (negative fill) criando contornos pretos definidos, contraste real e zero luz lavada',
    promptEn: 'Controlled 45-degree directional studio key shaped by black flags (negative fill) carving dark edge definition, true material contrast, zero flat wash',
  },
  {
    id: 'contraluz-dramatica',
    label: 'Contraluz dramática',
    shortLabel: 'Contraluz',
    promptPt: 'Contraluz forte atrás do sujeito desenhando recorte brilhante na silhueta, frente em sombra legível por rebote mínimo e flare óptico contido',
    promptEn: 'Strong backlight behind subject carving a crisp bright rim highlight, front face readable via minimal natural bounce, restrained optical flare',
  },
];

export const CAMERA_OPTIONS: readonly CatalogOption<CameraLensId>[] = [
  {
    id: '24-28mm-proxima',
    label: '24mm / 28mm próxima (distorção crua)',
    shortLabel: '24/28mm crua',
    promptPt: 'Lente 28mm muito próxima ao sujeito, leve distorção de perspectiva grande-angular e presença frontal imediata',
    promptEn: '28mm wide-angle lens positioned close to subject, subtle raw perspective stretch and immediate frontal presence',
  },
  {
    id: '35mm-editorial',
    label: '35mm editorial',
    shortLabel: '35mm editorial',
    promptPt: 'Lente 35mm em f/4, perspectiva humana natural equilibrando produto em foco nítido e geometria do cenário',
    promptEn: '35mm lens at f/4, natural human perspective balancing tack-sharp product with environmental geometry',
  },
  {
    id: '50mm-anamorfica',
    label: '50mm anamórfica',
    shortLabel: '50mm anamórfica',
    promptPt: 'Lente 50mm anamórfica em f/2.8, compressão natural, bokeh oval sutil e leve aberração óptica nas bordas',
    promptEn: '50mm anamorphic lens at f/2.8, natural spatial compression, subtle oval bokeh, slight optical edge character',
  },
  {
    id: '85mm-retrato',
    label: '85mm retrato',
    shortLabel: '85mm retrato',
    promptPt: 'Lente 85mm em f/5.6, geometria ortogonal sem distorção de perspectiva, foco cirúrgico no produto e fundo limpo',
    promptEn: '85mm lens at f/5.6, distortion-free rectilinear geometry, surgical focus on product, clean background separation',
  },
  {
    id: 'macro-detalhes',
    label: 'Macro (detalhes / materiais)',
    shortLabel: 'Macro detalhes',
    promptPt: 'Lente macro 100mm em f/8, close-up fechado destacando costuras, escovado, gravações, trama e micro-relevo físico',
    promptEn: '100mm macro lens at f/8, tight close-up resolving stitching, brushed grain, engravings, weave, and physical micro-relief',
  },
  {
    id: 'contra-plongee-extremo',
    label: 'Contra-plongée extremo',
    shortLabel: 'Contra-plongée',
    promptPt: 'Câmera rente ao chão em contra-plongée extremo apontada para cima, escala monumental e linhas convergentes agudas',
    promptEn: 'Camera placed at ground level in extreme low-angle worm’s-eye perspective looking sharply upward, monumental scale',
  },
  {
    id: 'zenital-flat-lay',
    label: 'Zenital (flat lay)',
    shortLabel: 'Zenital / Flat lay',
    promptPt: 'Enquadramento zenital estrito a 90° perpendicular ao plano (flat lay), zero inclinação e alinhamento geométrico rígido',
    promptEn: 'Strict 90-degree overhead top-down zenital flat lay perpendicular to surface, zero tilt, rigid geometric alignment',
  },
  {
    id: 'angulo-holandes',
    label: 'Ângulo holandês',
    shortLabel: 'Ângulo holandês',
    promptPt: 'Horizonte inclinado em ângulo holandês (15°–20°), diagonal gráfica tensa quebrando a verticalidade previsível',
    promptEn: 'Tilted 15–20 degree Dutch-angle horizon creating sharp diagonal graphic tension',
  },
];

export const FILM_OPTIONS: readonly CatalogOption<FilmStockId>[] = [
  {
    id: 'kodak-portra-400',
    label: 'Kodak Portra 400',
    shortLabel: 'Portra 400',
    promptPt: 'Kodak Portra 400 35mm, cores orgânicas fiéis, grão fino de emulsão, transição suave nas altas luzes',
    promptEn: 'Kodak Portra 400 35mm film, honest organic color rendition, fine silver grain, natural highlight roll-off',
  },
  {
    id: 'kodak-ektar-100',
    label: 'Kodak Ektar 100',
    shortLabel: 'Ektar 100',
    promptPt: 'Kodak Ektar 100, microcontraste alto, saturação densa sem neon artificial, nitidez seca e grão ultrafino',
    promptEn: 'Kodak Ektar 100 film stock, crisp micro-contrast, dense true-to-life saturation, razor definition, ultra-fine grain',
  },
  {
    id: 'cinestill-800t',
    label: 'CineStill 800T',
    shortLabel: 'CineStill 800T',
    promptPt: 'CineStill 800T balanceado para tungstênio, halation vermelho discreto em pontos de luz intensos e sombras frias densas',
    promptEn: 'CineStill 800T tungsten cinema stock, subtle red halation around bright practical lights, deep cool shadows',
  },
  {
    id: 'pb-35mm-puxado',
    label: '35mm P&B puxado (ISO alto)',
    shortLabel: '35mm P&B ISO alto',
    promptPt: 'Filme 35mm preto e branco puxado em ISO 3200, grão de prata grosso evidente, pretos esmagados e branco seco sem tons cinzentos lavados',
    promptEn: 'Pushed ISO 3200 35mm black-and-white film, pronounced silver halide grain, crushed blacks, crisp dry highlights',
  },
  {
    id: 'medio-formato-cru',
    label: 'Médio Formato Digital cru',
    shortLabel: 'Médio Formato Cru',
    promptPt: 'Médio formato digital cru (Hasselblad 100MP), nitidez clínica de microtextura, cor calibrada neutra, zero suavização digital',
    promptEn: 'Raw digital medium format (Hasselblad 100MP look), clinical micro-texture resolution, neutral color calibration, zero digital smoothing',
  },
];

export const ATTITUDE_OPTIONS: readonly CatalogOption<AttitudeId>[] = [
  {
    id: 'flagrante-movimento',
    label: 'Flagrante em movimento',
    shortLabel: 'Flagrante / Movimento',
    promptPt: 'Flagrante no meio de um passo/movimento real, leve motion blur apenas no fundo ou borda da roupa, produto cravado em foco',
    promptEn: 'Caught mid-stride/mid-motion, slight motion blur limited to background or garment edge, product locked tack-sharp',
  },
  {
    id: 'interagindo-produto',
    label: 'Interagindo naturalmente com o produto',
    shortLabel: 'Interação natural',
    promptPt: 'Mão/corpo interagindo com o produto em gesto funcional espontâneo, sem exibi-lo artificialmente para a lente',
    promptEn: 'Hand/body interacting with the product in a natural functional gesture, never presenting it artificially toward the lens',
  },
  {
    id: 'olhar-dominante',
    label: 'Olhar dominante / blasé',
    shortLabel: 'Dominante / Blasé',
    promptPt: 'Expressão neutra blasé, queixo ligeiramente erguido, olhar direto firme sem sorriso comercial',
    promptEn: 'Deadpan blasé expression, chin slightly raised, direct unwavering gaze, zero commercial smile',
  },
  {
    id: 'ignorando-camera',
    label: 'Ignorando a câmera',
    shortLabel: 'Ignorando câmera',
    promptPt: 'Sujeito completamente alheio à câmera, olhar fora de quadro, momento observado sem consciência de estar sendo fotografado',
    promptEn: 'Subject completely oblivious to the camera, gaze directed off-frame, unobserved candid moment',
  },
  {
    id: 'enquadramento-assimetrico',
    label: 'Enquadramento cortado / assimétrico',
    shortLabel: 'Corte assimétrico',
    promptPt: 'Corte assimétrico ousado (rosto ou corpo parcialmente cortado pela borda do quadro), deslocando o peso visual para o produto',
    promptEn: 'Bold cropped asymmetric framing (face or body partially cut off by frame edge), shifting full visual weight onto the product',
  },
];

/**
 * Presets only declare the incremental optical/compositional signature NOT already
 * stated by the individual chips, eliminating repetition in the final prompt.
 */
export const DIRECTION_PRESETS: readonly DirectionPreset[] = [
  {
    id: 'paparazzi-noturno',
    label: 'Paparazzi Noturno',
    tagline: 'Flash direto estourado, 28mm, alto contraste, estética crua de rua à noite.',
    specBadge: 'FLASH · 28MM · NOITE CRUA',
    imageUrl: './presets/paparazzi-noturno.jpg',
    refTeaser: 'Balenciaga SS18 · Juergen Teller · Bottega Veneta',
    references: [
      {
        name: 'Balenciaga SS18 (Agence Bestimage)',
        role: 'Campanha · Demna',
        note: 'Flagrantes reais clicados por paparazzi franceses nas ruas de Paris com flash direto e movimento espontâneo.',
        searchQuery: 'Balenciaga Spring 2018 paparazzi campaign Agence Bestimage',
      },
      {
        name: 'Bottega Veneta Pre-Spring 2024 ("Readymade")',
        role: 'Campanha · Matthieu Blazy',
        note: 'Estética tabloide crua apropriando registros urbanos sem pose de estúdio.',
        searchQuery: 'Bottega Veneta Pre-Spring 2024 Readymade paparazzi campaign',
      },
      {
        name: 'Juergen Teller',
        role: 'Fotógrafo · Saint Laurent / Marc Jacobs',
        note: 'Flash frontal estourado de curta distância, exposição seca e zero retoque cosmético.',
        searchQuery: 'Juergen Teller fashion campaign direct flash photography',
      },
    ],
    values: {
      format: 'campanha',
      mode: 'com-modelo',
      scenario: 'asfalto-molhado-noite',
      lighting: 'flash-direto',
      camera: '24-28mm-proxima',
      film: 'kodak-portra-400',
      attitude: 'flagrante-movimento',
    },
    directivePt: 'disparo paparazzi cru em 1/60s, ponto quente de flash no sujeito e fundo urbano mergulhado no breu',
    directiveEn: 'raw 1/60s paparazzi snap, bright frontal flash hot-spot on subject, urban background plunging into pitch black',
  },
  {
    id: 'sol-brutal',
    label: 'Sol Brutal',
    tagline: 'Contra-plongée extremo, céu azul chapado, sol duro de meio-dia, f/8, Ektar 100.',
    specBadge: 'F/8 · SOL DURO · EKTAR 100',
    imageUrl: './presets/sol-brutal.jpg',
    refTeaser: 'Viviane Sassen · Jacquemus · Harley Weir',
    references: [
      {
        name: 'Viviane Sassen',
        role: 'Fotógrafa · Bottega Veneta / Dior / Acne',
        note: 'Sol direto ofuscante, sombras negras escultóricas e blocos gráficos de cor saturada.',
        searchQuery: 'Viviane Sassen fashion photography hard shadows',
      },
      {
        name: 'Jacquemus (Campanhas de Verão)',
        role: 'Maison · Direção Criativa',
        note: 'Luz solar vertical dura de meio-dia, céu cobalto limpo e silhuetas em contra-plongée.',
        searchQuery: 'Jacquemus campaign harsh sunlight blue sky fashion photography',
      },
      {
        name: 'Harley Weir',
        role: 'Fotógrafa · Balenciaga / Calvin Klein',
        note: 'Cor densa sob luz solar sem difusor, ângulos agudos e textura tátil real de pele e tecidos.',
        searchQuery: 'Harley Weir fashion campaign direct sunlight photography',
      },
    ],
    values: {
      format: 'campanha',
      mode: 'com-modelo',
      scenario: 'ceu-azul-chapado',
      lighting: 'sol-brutal',
      camera: 'contra-plongee-extremo',
      film: 'kodak-ektar-100',
      attitude: 'olhar-dominante',
    },
    directivePt: 'diafragma fechado f/8 com foco profundo de ponta a ponta e contraste gráfico seco sem preenchimento',
    directiveEn: 'stopped down to f/8 for deep edge-to-edge focus and stark graphic contrast with zero fill',
  },
  {
    id: 'cinema-35mm',
    label: 'Cinema 35mm',
    tagline: 'Anamórfica 50mm, frame através de vidro de carro, luz mista, CineStill 800T.',
    specBadge: '50MM ANAMÓRFICA · 800T',
    imageUrl: './presets/cinema-35mm.jpg',
    refTeaser: 'Philip-Lorca diCorcia · Glen Luchford · Wong Kar-wai',
    references: [
      {
        name: 'Philip-Lorca diCorcia',
        role: 'Fotógrafo · Fine Art & Editorial',
        note: 'Cenas noturnas urbanas e de interior com luz mista teatral e sujeitos alheios à câmera em estética de fotograma 35mm.',
        searchQuery: 'Philip-Lorca diCorcia night street cinematic photography',
      },
      {
        name: 'Glen Luchford',
        role: 'Fotógrafo · Campanhas Gucci',
        note: 'Narrativa cinematográfica noturna em 35mm combinando tungstênio, néon e granulação orgânica.',
        searchQuery: 'Glen Luchford Gucci 35mm night cinema campaign',
      },
      {
        name: 'Christopher Doyle / Wong Kar-wai',
        role: 'Direção de Fotografia · Cinema',
        note: 'Enquadramentos através de vidros e molduras de primeiro plano com halation e contraste quente/frio.',
        searchQuery: 'Christopher Doyle Wong Kar Wai night car glass neon cinematography',
      },
    ],
    values: {
      format: 'editorial',
      mode: 'com-modelo',
      scenario: 'interior-carro',
      lighting: 'luz-mista-noturna',
      camera: '50mm-anamorfica',
      film: 'cinestill-800t',
      attitude: 'ignorando-camera',
    },
    directivePt: 'fotograma 2.39:1 com obstrução sutil de primeiro plano (moldura de vidro/porta) criando profundidade voyeurística',
    directiveEn: '2.39:1 film still with subtle foreground frame obstruction (window pillar/glass edge) creating voyeuristic depth',
  },
  {
    id: 'arquitetonico-cru',
    label: 'Arquitetônico Cru',
    tagline: 'Brutalismo, sombras geométricas duras, corte assimétrico, médio formato cru.',
    specBadge: 'BRUTALISMO · MÉDIO FORMATO',
    imageUrl: './presets/arquitetonico-cru.jpg',
    refTeaser: 'Willy Vanderperre · David Sims · Saint Laurent',
    references: [
      {
        name: 'Willy Vanderperre',
        role: 'Fotógrafo · Prada / Raf Simons',
        note: 'Escala monumental, minimalismo rígido e sujeitos recortados contra volumes arquitetônicos frios.',
        searchQuery: 'Willy Vanderperre Prada Raf Simons architectural fashion photography',
      },
      {
        name: 'David Sims',
        role: 'Fotógrafo · Saint Laurent / Prada',
        note: 'Precisão clínica, geometria dura, luz direcional seca e ausência total de ornamentos.',
        searchQuery: 'David Sims Saint Laurent Prada minimalist fashion photography',
      },
      {
        name: 'Saint Laurent (Anthony Vaccarello)',
        role: 'Maison · Brutalismo Modernista',
        note: 'Concreto aparente, vidro estrutural e sombras diagonais cortando composições assimétricas.',
        searchQuery: 'Saint Laurent Anthony Vaccarello brutalist concrete campaign',
      },
    ],
    values: {
      format: 'editorial',
      mode: 'com-modelo',
      scenario: 'fachada-brutalista',
      lighting: 'chiaroscuro-lateral',
      camera: '35mm-editorial',
      film: 'medio-formato-cru',
      attitude: 'enquadramento-assimetrico',
    },
    directivePt: 'sombra geométrica diagonal cortando o quadro em dois blocos tonais, verticais arquitetônicas rigorosas',
    directiveEn: 'hard diagonal geometric shadow bisecting the frame into two tonal blocks, strict architectural verticals',
  },
  {
    id: 'ecommerce-packshot',
    label: 'Packshot Studio',
    tagline: 'Fundo neutro controlado, negative fill, foco total na construção do produto.',
    specBadge: 'PACKSHOT · NEGATIVE FILL',
    imageUrl: './presets/ecommerce-packshot.jpg',
    refTeaser: 'Irving Penn · Roe Ethridge · The Row / Rimowa',
    references: [
      {
        name: 'Irving Penn',
        role: 'Fotógrafo · Vogue / Still Life',
        note: 'Isolamento rigoroso sobre fundo cinza neutro, pureza tonal e foco escultórico absoluto na forma.',
        searchQuery: 'Irving Penn still life fashion object neutral backdrop',
      },
      {
        name: 'Roe Ethridge',
        role: 'Fotógrafo · Still Life Comercial',
        note: 'Hiper-nitidez técnica de superfícies, embalagens e acabamentos com precisão clínica de estúdio.',
        searchQuery: 'Roe Ethridge commercial still life fashion photography',
      },
      {
        name: 'The Row / Rimowa',
        role: 'Catálogo · Luxo Minimalista',
        note: 'Packshots de estúdio com negative fill, cor calibrada neutra e zero props supérfluos.',
        searchQuery: 'Rimowa The Row minimalist studio product packshot photography',
      },
    ],
    values: {
      format: 'ecommerce-still',
      mode: 'still',
      scenario: 'estudio-cru',
      lighting: 'estudio-negative-fill',
      camera: '85mm-retrato',
      film: 'medio-formato-cru',
      attitude: 'enquadramento-assimetrico',
    },
    directivePt: 'abertura f/11 com nitidez total da frente ao fundo do produto, balanço de branco neutro e zero props',
    directiveEn: 'f/11 front-to-back sharpness across the entire product, neutral calibrated white balance, zero props',
  },
  {
    id: 'elevador-pb',
    label: 'Elevador P&B',
    tagline: 'Cabine de inox, flash direto estourado, 28mm próxima, 35mm P&B ISO 3200.',
    specBadge: 'INOX · FLASH · P&B 3200',
    imageUrl: './presets/elevador-pb.jpg',
    refTeaser: 'Hedi Slimane · Daido Moriyama · Corinne Day',
    references: [
      {
        name: 'Hedi Slimane',
        role: 'Fotógrafo · Dior Homme / Saint Laurent / Celine',
        note: 'Retratos P&B de alto contraste com flash direto on-camera, pretos esmagados e interiores fechados.',
        searchQuery: 'Hedi Slimane Celine Saint Laurent black and white flash photography',
      },
      {
        name: 'Daido Moriyama',
        role: 'Fotógrafo · Are-Bure-Boke',
        note: 'Filme 35mm P&B puxado em ISO alto, grão de prata evidente e energia urbana visceral.',
        searchQuery: 'Daido Moriyama high contrast grainy black and white 35mm',
      },
      {
        name: 'Corinne Day',
        role: 'Fotógrafa · The Face / Vogue UK',
        note: 'Intimidade crua em espaços apertados com iluminação direta sem glamour artificial.',
        searchQuery: 'Corinne Day black and white raw editorial fashion photography',
      },
    ],
    values: {
      format: 'editorial',
      mode: 'com-modelo',
      scenario: 'elevador-inox',
      lighting: 'flash-direto',
      camera: '24-28mm-proxima',
      film: 'pb-35mm-puxado',
      attitude: 'enquadramento-assimetrico',
    },
    directivePt: 'estética monocromática crua em cabine metálica fechada, reflexo estourado no inox escovado e grão de prata evidente',
    directiveEn: 'raw monochrome aesthetic inside a tight stainless cabin, hot flash specular on brushed metal, pronounced silver grain',
  },
  {
    id: 'escultura-mineral',
    label: 'Escultura Mineral',
    tagline: 'Still macro sobre basalto poroso, luz lateral rasante, médio formato cru.',
    specBadge: 'MACRO · BASALTO · 90°',
    imageUrl: './presets/escultura-mineral.jpg',
    refTeaser: 'Guido Mocafico · Edward Weston · Aesop / AP',
    references: [
      {
        name: 'Guido Mocafico',
        role: 'Fotógrafo · Alta Relojoaria / Dior / Hermès',
        note: 'Still life de precisão em grande/médio formato com chiaroscuro dramático destacando metais e cristais.',
        searchQuery: 'Guido Mocafico luxury watch still life photography',
      },
      {
        name: 'Edward Weston',
        role: 'Fotógrafo · Forma & Matéria',
        note: 'Luz lateral rasante esculpindo relevo mineral, pedra e superfícies orgânicas em foco profundo.',
        searchQuery: 'Edward Weston rock stone macro texture chiaroscuro photography',
      },
      {
        name: 'Aesop / Audemars Piguet',
        role: 'Direção de Arte · Objetos & Relojoaria',
        note: 'Produtos posicionados sobre pedra bruta e basalto com controle rígido de reflexos escuros.',
        searchQuery: 'Audemars Piguet Aesop raw stone basalt still life product photography',
      },
    ],
    values: {
      format: 'campanha',
      mode: 'still',
      scenario: 'pedra-mineral',
      lighting: 'chiaroscuro-lateral',
      camera: 'macro-detalhes',
      film: 'medio-formato-cru',
      attitude: 'enquadramento-assimetrico',
    },
    directivePt: 'still escultórico em macro fechado f/8 com feixe lateral rasante destacando porosidade da pedra e relevo físico do produto',
    directiveEn: 'tight f/8 sculptural macro still with raking side beam carving raw basalt porosity and physical product micro-relief',
  },
  {
    id: 'contraluz-silhueta',
    label: 'Contraluz Silhueta',
    tagline: 'Recorte de luz atrás do sujeito, 85mm telefoto, fachada brutalista, Portra 400.',
    specBadge: '85MM · CONTRALUZ · PORTRA',
    imageUrl: './presets/contraluz-silhueta.jpg',
    refTeaser: 'Jamie Hawkesworth · Alasdair McLellan · Loewe',
    references: [
      {
        name: 'Jamie Hawkesworth',
        role: 'Fotógrafo · Loewe / Alexander McQueen',
        note: 'Uso exclusivo de luz natural em película, contraluz atmosférica e silhuetas estruturadas em locação real.',
        searchQuery: 'Jamie Hawkesworth Loewe Alexander McQueen natural light photography',
      },
      {
        name: 'Alasdair McLellan',
        role: 'Fotógrafo · Louis Vuitton / Vogue',
        note: 'Luz natural baixa direcional, compressão telefoto limpa e granulação orgânica em filme.',
        searchQuery: 'Alasdair McLellan backlit fashion editorial photography',
      },
      {
        name: 'Loewe (Jonathan Anderson)',
        role: 'Maison · Campanhas Externas',
        note: 'Recorte nítido de couro e alfaiataria contra arquitetura monumental sob luz natural rasante.',
        searchQuery: 'Loewe campaign backlit silhouette architectural fashion photography',
      },
    ],
    values: {
      format: 'campanha',
      mode: 'com-modelo',
      scenario: 'fachada-brutalista',
      lighting: 'contraluz-dramatica',
      camera: '85mm-retrato',
      film: 'kodak-portra-400',
      attitude: 'ignorando-camera',
    },
    directivePt: 'recorte luminoso contínuo na silhueta com frente em penumbra legível e compressão telefoto limpa',
    directiveEn: 'continuous crisp rim light tracing the silhouette with readable moody front shadow and clean telephoto compression',
  },
  {
    id: 'flat-lay-grafico',
    label: 'Flat Lay Gráfico',
    tagline: 'Zenital estrito a 90° sobre basalto, sol duro lateral, sombras secas, Ektar 100.',
    specBadge: 'ZENITAL 90° · SOL DURO',
    imageUrl: './presets/flat-lay-grafico.jpg',
    refTeaser: 'Carl Kleiner · Moholy-Nagy · Prada / Hermès',
    references: [
      {
        name: 'Carl Kleiner',
        role: 'Fotógrafo · Hermès / Rimowa / Still Life',
        note: 'Enquadramentos zenitais rigorosos a 90°, alinhamento matemático e sombras gráficas secas.',
        searchQuery: 'Carl Kleiner geometric overhead still life fashion photography',
      },
      {
        name: 'László Moholy-Nagy',
        role: 'Bauhaus · Fotografia Construtivista',
        note: 'Composição ortogonal vista de cima usando sombras projetadas como elementos gráficos primários.',
        searchQuery: 'Laszlo Moholy-Nagy overhead geometric shadow photography',
      },
      {
        name: 'Prada / Hermès (Still Life de Acessórios)',
        role: 'Direção de Arte · Editorial',
        note: 'Acessórios dispostos em geometria rígida sobre superfícies minerais com contraste cromático denso.',
        searchQuery: 'Prada Hermes overhead flat lay accessory hard shadow photography',
      },
    ],
    values: {
      format: 'lookbook',
      mode: 'still',
      scenario: 'pedra-mineral',
      lighting: 'sol-brutal',
      camera: 'zenital-flat-lay',
      film: 'kodak-ektar-100',
      attitude: 'enquadramento-assimetrico',
    },
    directivePt: 'alinhamento ortogonal absoluto a 90° com sombra projetada longa e seca criando grafismo geométrico sobre a pedra',
    directiveEn: 'strict 90-degree orthogonal alignment with long razor-edged shadows forming bold geometric graphics across the stone',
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
