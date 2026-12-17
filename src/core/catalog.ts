import type {
  AngleHorizontalId,
  AngleRollId,
  AngleVerticalId,
  AttitudeId,
  CameraEffectId,
  CatalogOption,
  DirectionPreset,
  FilmStockId,
  FormatId,
  FramingCompositionId,
  LensId,
  LightingId,
  ModelEthnicityId,
  ModelHairColorId,
  ModelHairCutId,
  ModelHairLengthId,
  ModelOutfitStyleId,
  ModelPoseId,
  ModelSexId,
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

export const OPTION_PLACEHOLDER_IMAGE = './options/placeholder.svg';

function withOutroAndLivre<T extends string>(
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

export const FORMAT_OPTIONS: readonly CatalogOption<FormatId>[] = withOutroAndLivre([
  {
    id: 'campanha',
    label: 'Campanha',
    imageUrl: './options/format/campanha.jpg',
    promptPt: 'Foto de campanha publicitária impressa, composição gráfica decisiva e produto como ponto focal imediato',
    promptEn: 'Print advertising campaign photograph, decisive graphic composition, product as immediate focal anchor',
  },
  {
    id: 'editorial',
    label: 'Editorial',
    imageUrl: './options/format/editorial.jpg',
    promptPt: 'Foto editorial de revista impressa independente, enquadramento autoral assimétrico e narrativa visual crua',
    promptEn: 'Independent print magazine editorial photograph, asymmetric framing, raw observational narrative',
  },
  {
    id: 'cinema-film-still',
    label: 'Cinema / Film Still',
    shortLabel: 'Cinema',
    imageUrl: './options/format/cinema-film-still.jpg',
    promptPt: 'Fotograma cinematográfico capturado no meio de uma cena de filme (film still 2.39:1), blocking narrativo, profundidade em camadas e zero aparência de ensaio fotográfico',
    promptEn: 'Cinematic motion-picture film still (2.39:1 frame) captured mid-scene, narrative blocking, layered spatial depth, zero photoshoot staging',
  },
  {
    id: 'lookbook',
    label: 'Lookbook',
    imageUrl: './options/format/lookbook.jpg',
    promptPt: 'Foto de lookbook contemporâneo com leitura integral e desobstruída da silhueta e proporção do produto',
    promptEn: 'Contemporary lookbook photograph with unobstructed silhouette and proportion clarity',
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    imageUrl: './options/format/lifestyle.jpg',
    promptPt: 'Foto documental lifestyle capturada em uso real no ambiente, composição espontânea sem pose encenada',
    promptEn: 'Documentary lifestyle photograph captured mid-use in a real environment, unscripted non-posed framing',
  },
  {
    id: 'ecommerce-still',
    label: 'E-commerce / Still',
    shortLabel: 'E-commerce/Still',
    imageUrl: './options/format/ecommerce-still.jpg',
    promptPt: 'Packshot comercial técnico, fidelidade absoluta de cor, alinhamento limpo e leitura estrutural completa',
    promptEn: 'Technical commercial packshot, true color fidelity, disciplined alignment, complete structural clarity',
  },
]);

export const FORMAT_STILL_OVERRIDES: Partial<
  Record<FormatId, { pt: string; en: string }>
> = {
  'cinema-film-still': {
    pt: 'Plano-detalhe cinematográfico (film insert shot 2.39:1), objeto pousado em cena com atmosfera dramática de filme e subtexto narrativo',
    en: 'Cinematic film insert shot (2.39:1 frame), object resting naturally in scene with motion-picture atmosphere and narrative subtext',
  },
};

export const MODE_OPTIONS: readonly CatalogOption<ShootingModeId>[] = withOutroAndLivre([
  {
    id: 'com-modelo',
    label: 'Com Modelo (Editorial/Candid)',
    shortLabel: 'Com Modelo',
    imageUrl: './options/mode/com-modelo.jpg',
    promptPt: 'Com modelo real em registro candid/editorial',
    promptEn: 'With real model in candid/editorial frame',
  },
  {
    id: 'still',
    label: 'Still / Produto Isolado',
    shortLabel: 'Still / Isolado',
    imageUrl: './options/mode/still.jpg',
    promptPt: 'Still isolado — apenas o produto em quadro, zero mãos, corpos ou figurantes',
    promptEn: 'Isolated still life — product only in frame, zero hands, people, or background figures',
  },
]);

export const SCENARIO_OPTIONS: readonly CatalogOption<ScenarioId>[] = withOutroAndLivre([
  {
    id: 'interior-carro',
    label: 'Interior / vidro de carro',
    shortLabel: 'Interior de carro',
    imageUrl: './options/scenario/interior-carro.jpg',
    promptPt: 'Interior automotivo em couro fotografado através do vidro lateral com reflexos naturais na superfície do vidro',
    promptEn: 'Leather car interior photographed through the side window with natural glass reflections',
  },
  {
    id: 'ceu-azul-chapado',
    label: 'Céu azul chapado',
    shortLabel: 'Céu chapado',
    imageUrl: './options/scenario/ceu-azul-chapado.jpg',
    promptPt: 'Fundo aberto de céu limpo sem nuvens em gradiente natural de azul levemente acinzentado e dessaturado, sem azul artificial',
    promptEn: 'Open cloudless sky backdrop with a natural slightly muted slate-blue atmospheric gradient, zero artificial saturation',
  },
  {
    id: 'elevador-inox',
    label: 'Elevador / superfície de inox',
    shortLabel: 'Elevador / Inox',
    imageUrl: './options/scenario/elevador-inox.jpg',
    promptPt: 'Cabine de elevador revestida em aço inox escovado com micro-arranhões reais e reflexos metálicos difusos',
    promptEn: 'Brushed stainless-steel elevator cabin with fine real surface scuffs and soft metallic reflections',
  },
  {
    id: 'asfalto-molhado-noite',
    label: 'Asfalto molhado à noite',
    shortLabel: 'Asfalto molhado',
    imageUrl: './options/scenario/asfalto-molhado-noite.jpg',
    promptPt: 'Rua urbana de asfalto escuro recém-molhado à noite, pavimento granulado e poças espelhando luzes distantes',
    promptEn: 'Freshly wet dark urban asphalt street at night, gritty aggregate texture and puddles mirroring distant lights',
  },
  {
    id: 'fachada-brutalista',
    label: 'Fachada brutalista / vidro',
    shortLabel: 'Brutalismo / Vidro',
    imageUrl: './options/scenario/fachada-brutalista.jpg',
    promptPt: 'Arquitetura brutalista em concreto bruto aparente e vidro estrutural com pilares e planos geométricos amplos',
    promptEn: 'Brutalist raw concrete and structural glass architecture with massive pillars and bold geometric planes',
  },
  {
    id: 'pedra-mineral',
    label: 'Pedra / superfície mineral',
    shortLabel: 'Superfície mineral',
    imageUrl: './options/scenario/pedra-mineral.jpg',
    promptPt: 'Superfície ou bloco de pedra mineral bruta porosa com textura natural lascada e grão tátil',
    promptEn: 'Raw porous mineral stone surface or block with natural fractured texture and tactile grain',
  },
  {
    id: 'estudio-cru',
    label: 'Estúdio cru',
    shortLabel: 'Estúdio cru',
    imageUrl: './options/scenario/estudio-cru.jpg',
    promptPt: 'Estúdio fotográfico cru minimalista com fundo infinito fosco neutro e arquitetura de set limpa, sem objetos decorativos',
    promptEn: 'Minimalist raw photography studio with matte neutral seamless backdrop and clean set architecture, zero decorative props',
  },
]);

export const LIGHTING_OPTIONS: readonly CatalogOption<LightingId>[] = withOutroAndLivre([
  {
    id: 'flash-direto',
    label: 'Flash direto on-camera',
    shortLabel: 'Flash direto',
    imageUrl: './options/lighting/flash-direto.jpg',
    promptPt: 'Flash direto on-camera frontal de curta distância, queda brusca de luz no fundo, sombra dura colada atrás do sujeito e reflexo especular seco',
    promptEn: 'Close-range direct on-camera bare flash, steep background falloff, tight hard drop shadow behind subject, crisp specular punch',
  },
  {
    id: 'sol-brutal',
    label: 'Sol brutal de meio-dia',
    shortLabel: 'Sol meio-dia',
    imageUrl: './options/lighting/sol-brutal.jpg',
    promptPt: 'Sol direto vertical de meio-dia sem difusão nem rebatedor, sombras pretas recortadas a navalha e altas luzes secas',
    promptEn: 'Unfiltered overhead midday direct sunlight with zero diffusion or fill bounce, razor-edged black shadows, hard crisp highlights',
  },
  {
    id: 'luz-mista-noturna',
    label: 'Luz mista noturna (néon/tungstênio)',
    shortLabel: 'Luz mista noturna',
    imageUrl: './options/lighting/luz-mista-noturna.jpg',
    promptPt: 'Luz ambiente noturna mista combinando tungstênio 3200K quente de um lado e ciano/néon urbano frio nas sombras',
    promptEn: 'Mixed night practical light combining warm 3200K tungsten on key side with cool cyan/urban neon spill in shadows',
  },
  {
    id: 'chiaroscuro-lateral',
    label: 'Chiaroscuro lateral duro',
    shortLabel: 'Chiaroscuro lateral',
    imageUrl: './options/lighting/chiaroscuro-lateral.jpg',
    promptPt: 'Feixe único lateral duro a 90° esculpindo volume e relevo de textura, lado oposto mergulhado em sombra densa 4:1',
    promptEn: 'Single hard 90-degree side beam carving surface relief and volume, opposite side falling into dense 4:1 shadow',
  },
  {
    id: 'estudio-negative-fill',
    label: 'Estúdio com Negative Fill',
    shortLabel: 'Negative Fill',
    imageUrl: './options/lighting/estudio-negative-fill.jpg',
    promptPt: 'Luz principal controlada em 45° bloqueada por bandeiras pretas laterais (negative fill) criando contornos pretos definidos, contraste real e zero luz lavada',
    promptEn: 'Controlled 45-degree directional studio key shaped by black flags (negative fill) carving dark edge definition, true material contrast, zero flat wash',
  },
  {
    id: 'contraluz-dramatica',
    label: 'Contraluz dramática',
    shortLabel: 'Contraluz',
    imageUrl: './options/lighting/contraluz-dramatica.jpg',
    promptPt: 'Contraluz forte atrás do sujeito desenhando recorte brilhante na silhueta, frente em sombra legível por rebote mínimo e flare óptico contido',
    promptEn: 'Strong backlight behind subject carving a crisp bright rim highlight, front face readable via minimal natural bounce, restrained optical flare',
  },
  {
    id: 'rembrandt',
    label: 'Rembrandt (45°)',
    shortLabel: 'Rembrandt',
    imageUrl: './options/lighting/rembrandt.jpg',
    promptPt: 'Iluminação Rembrandt clássica a 45° formando triângulo nítido de luz sob o olho no lado sombreado, contraste escultórico dramático',
    promptEn: 'Classic 45-degree Rembrandt key light forming a crisp triangle of light under the shadow-side eye, sculptural dramatic contrast',
  },
  {
    id: 'butterfly',
    label: 'Butterfly / Paramount',
    shortLabel: 'Butterfly',
    imageUrl: './options/lighting/butterfly.jpg',
    promptPt: 'Iluminação Butterfly / Paramount frontal alta exatamente acima da lente, criando sombra simétrica sob o nariz e realçando maçãs do rosto e contornos',
    promptEn: 'High frontal Butterfly / Paramount lighting centered above the lens, casting a symmetrical shadow beneath the nose and sculpting cheekbones',
  },
  {
    id: 'loop',
    label: 'Loop Lighting',
    shortLabel: 'Loop',
    imageUrl: './options/lighting/loop.jpg',
    promptPt: 'Iluminação Loop a 30°–45° ligeiramente acima do nível dos olhos, projetando sombra curta lateral no nariz com modelagem natural',
    promptEn: 'Loop lighting angled 30–45 degrees slightly above eye level, casting a short side nose shadow with natural flattering modeling',
  },
  {
    id: 'clamshell',
    label: 'Clamshell (Beleza)',
    shortLabel: 'Clamshell',
    imageUrl: './options/lighting/clamshell.jpg',
    promptPt: 'Setup Clamshell com fonte principal frontal superior e preenchimento/rebatedor inferior suave, eliminando sombras pesadas sob olhos e queixo',
    promptEn: 'Clamshell beauty lighting with overhead frontal key and soft lower fill bounce, eliminating heavy under-eye and chin shadows',
  },
  {
    id: 'luz-suave-difusa',
    label: 'Luz Suave Difusa (Softbox)',
    shortLabel: 'Suave Difusa',
    imageUrl: './options/lighting/luz-suave-difusa.jpg',
    promptPt: 'Luz grande e envolvente altamente difusa (softbox amplo / luz nublada), transição tonal contínua e sombras macias sem recortes duros',
    promptEn: 'Large wrap-around diffused softbox / overcast-style light with smooth tonal roll-off and gentle shadow transitions',
  },
  {
    id: 'low-key',
    label: 'Low-Key (Penumbra)',
    shortLabel: 'Low-Key',
    imageUrl: './options/lighting/low-key.jpg',
    promptPt: 'Iluminação Low-Key com cenário e sombras mergulhados em breu denso e apenas recortes seletivos de luz no sujeito e produto',
    promptEn: 'Low-key chiaroscuro lighting with scene and shadows plunged into deep darkness and selective sculpted highlights on subject and product',
  },
  {
    id: 'high-key',
    label: 'High-Key (Luz Alta)',
    shortLabel: 'High-Key',
    imageUrl: './options/lighting/high-key.jpg',
    promptPt: 'Iluminação High-Key luminosa e limpa com fundo claro estourado controlado, sombras mínimas e leitura cristalina',
    promptEn: 'Clean bright high-key lighting with luminous light backdrop, minimal open shadows, and crisp airy clarity',
  },
  {
    id: 'luz-cruzada-dual',
    label: 'Luz Cruzada Dual',
    shortLabel: 'Luz Cruzada',
    imageUrl: './options/lighting/luz-cruzada-dual.jpg',
    promptPt: 'Iluminação cruzada cinematográfica com duas fontes opostas (chave quente de um lado e recorte azul/frio do lado oposto) criando separação de planos',
    promptEn: 'Cinematic cross-lighting with two opposing sources (warm key on one side, cool blue/cyan kicker opposite) creating crisp depth separation',
  },
]);

export const LENS_OPTIONS: readonly CatalogOption<LensId>[] = withOutroAndLivre([
  {
    id: '24-28mm-proxima',
    label: '24mm / 28mm próxima (distorção crua)',
    shortLabel: '24/28mm crua',
    imageUrl: './options/lens/24-28mm-proxima.jpg',
    promptPt: 'Lente 28mm muito próxima ao sujeito, leve distorção de perspectiva grande-angular e presença frontal imediata',
    promptEn: '28mm wide-angle lens positioned close to subject, subtle raw perspective stretch and immediate frontal presence',
  },
  {
    id: '35mm-editorial',
    label: '35mm editorial',
    shortLabel: '35mm editorial',
    imageUrl: './options/lens/35mm-editorial.jpg',
    promptPt: 'Lente 35mm editorial, perspectiva humana natural equilibrando produto em foco nítido e geometria do cenário',
    promptEn: '35mm editorial lens, natural human perspective balancing tack-sharp product with environmental geometry',
  },
  {
    id: '50mm-anamorfica',
    label: '50mm anamórfica',
    shortLabel: '50mm anamórfica',
    imageUrl: './options/lens/50mm-anamorfica.jpg',
    promptPt: 'Lente 50mm anamórfica, compressão natural, bokeh oval sutil e leve aberração óptica nas bordas',
    promptEn: '50mm anamorphic lens, natural spatial compression, subtle oval bokeh, slight optical edge character',
  },
  {
    id: '85mm-retrato',
    label: '85mm retrato',
    shortLabel: '85mm retrato',
    imageUrl: './options/lens/85mm-retrato.jpg',
    promptPt: 'Lente 85mm telefoto, geometria ortogonal sem distorção de perspectiva, foco cirúrgico no produto e separação limpa de fundo',
    promptEn: '85mm telephoto lens, distortion-free rectilinear geometry, surgical focus on product, clean background separation',
  },
  {
    id: 'macro-detalhes',
    label: 'Macro 100mm (detalhes / materiais)',
    shortLabel: 'Macro 100mm',
    imageUrl: './options/lens/macro-detalhes.jpg',
    promptPt: 'Lente macro 100mm, close-up fechado destacando costuras, escovado, gravações, trama e micro-relevo físico',
    promptEn: '100mm macro lens, tight close-up resolving stitching, brushed grain, engravings, weave, and physical micro-relief',
  },
]);

export const CAMERA_EFFECT_OPTIONS: readonly CatalogOption<CameraEffectId>[] = withOutroAndLivre([
  {
    id: 'natural',
    label: 'Natural (Obturador Padrão)',
    shortLabel: 'Natural',
    imageUrl: './options/camera-effect/natural.jpg',
    promptPt: 'Obturador rápido padrão (1/250s+), movimento congelado com nitidez limpa e profundidade de campo equilibrada da lente',
    promptEn: 'Standard fast shutter (1/250s+), crisply frozen motion and balanced natural lens depth of field',
  },
  {
    id: 'profundidade-rasa',
    label: 'Profundidade Rasa (Bokeh f/1.2)',
    shortLabel: 'Bokeh f/1.2',
    imageUrl: './options/camera-effect/profundidade-rasa.jpg',
    promptPt: 'Abertura extrema f/1.2–f/1.4 com profundidade de campo rasa: foco cirúrgico apenas no produto/rosto e primeiro plano/fundo dissolvidos em bokeh cremoso',
    promptEn: 'Ultra-shallow depth of field at f/1.2–f/1.4: razor-sharp focus locked on subject/product while foreground and background melt into creamy optical bokeh',
  },
  {
    id: 'profundidade-total',
    label: 'Profundidade Total (f/16)',
    shortLabel: 'Foco Total f/16',
    imageUrl: './options/camera-effect/profundidade-total.jpg',
    promptPt: 'Abertura fechada f/11–f/16 (deep focus): nitidez absoluta do primeiro plano ao horizonte, registrando cada textura do produto e da arquitetura',
    promptEn: 'Stopped-down deep focus at f/11–f/16: edge-to-edge sharpness from foreground to infinity, resolving both product and architectural textures',
  },
  {
    id: 'longa-exposicao-fluxo',
    label: 'Longa Exposição (Fluxo Borrado)',
    shortLabel: 'Longa Exposição',
    imageUrl: './options/camera-effect/longa-exposicao-fluxo.jpg',
    promptPt: 'Longa exposição em tripé (1/2s–1s): personagem central e produto absolutamente imóveis e cravados em nitidez, enquanto transeuntes, carros e movimento ao redor viram rastros borrados fantasmagóricos',
    promptEn: 'Tripod-mounted long exposure (1/2s–1s): central subject and product tack-sharp and completely still while passing pedestrians, traffic, and surrounding motion streak into ghostly motion blur',
  },
  {
    id: 'panning-velocidade',
    label: 'Panning (Arrasto de Fundo)',
    shortLabel: 'Panning',
    imageUrl: './options/camera-effect/panning-velocidade.jpg',
    promptPt: 'Técnica de panning (1/15s–1/30s): câmera acompanha o movimento do sujeito mantendo-o nítido em cena, enquanto todo o cenário ao fundo vira rastro horizontal de velocidade',
    promptEn: 'Camera panning technique (1/15s–1/30s): camera tracks the moving subject keeping them sharp while the entire background streaks into directional horizontal motion blur',
  },
  {
    id: 'shutter-drag-flash',
    label: 'Flash + Arrasto (Rear-Curtain)',
    shortLabel: 'Shutter Drag',
    imageUrl: './options/camera-effect/shutter-drag-flash.jpg',
    promptPt: 'Sincronização em segunda cortina (shutter drag): disparo de flash congela o produto e o sujeito com nitidez imediata enquanto luzes ambiente e contornos deixam rastros luminosos borrados',
    promptEn: 'Rear-curtain sync flash with slow shutter drag: strobe freezes subject and product sharply while ambient lights and movement trail into atmospheric light streaks',
  },
  {
    id: 'tilt-shift',
    label: 'Tilt-Shift (Plano Seletivo)',
    shortLabel: 'Tilt-Shift',
    imageUrl: './options/camera-effect/tilt-shift.jpg',
    promptPt: 'Lente Tilt-Shift com plano focal inclinado: faixa estreita de nitidez extrema sobre o produto e desfoque óptico progressivo acima e abaixo do eixo',
    promptEn: 'Tilt-Shift selective-plane lens: tilted focal plane locking razor sharpness onto a narrow slice around the product with progressive optical blur above and below',
  },
]);

export const CAMERA_EFFECT_STILL_OVERRIDES: Partial<
  Record<CameraEffectId, { pt: string; en: string }>
> = {
  'longa-exposicao-fluxo': {
    pt: 'Longa exposição em tripé (1/2s–1s): produto imóvel e cravado em nitidez absoluta sobre a superfície, enquanto luzes, água ou movimento ao fundo viram rastros fluidos borrados',
    en: 'Tripod-mounted long exposure (1/2s–1s): product razor-sharp and motionless on surface while background lights, water, or ambient movement streak into fluid blur',
  },
  'panning-velocidade': {
    pt: 'Técnica de panning em movimento (1/15s–1/30s): câmera acompanha o produto em deslocamento mantendo-o nítido enquanto todo o fundo vira rastro horizontal de velocidade',
    en: 'Dynamic panning shot (1/15s–1/30s): camera tracks the moving product keeping it tack-sharp while the entire background streaks into horizontal speed blur',
  },
};

export const ANGLE_VERTICAL_OPTIONS: readonly CatalogOption<AngleVerticalId>[] = withOutroAndLivre([
  {
    id: 'nivel-olhos',
    label: 'Nível dos olhos (reto)',
    shortLabel: 'Nível dos olhos',
    imageUrl: './options/angle/nivel-olhos.jpg',
    promptPt: 'Câmera no nível dos olhos, eixo vertical neutro',
    promptEn: 'Eye-level camera on a neutral vertical axis',
  },
  {
    id: 'contra-plongee',
    label: 'Contra-plongée (baixo)',
    shortLabel: 'Contra-plongée',
    imageUrl: './options/angle/contra-plongee.jpg',
    promptPt: 'Câmera abaixo da linha do sujeito olhando para cima (contra-plongée), conferindo presença e imponência',
    promptEn: 'Low-angle camera looking moderately upward, adding presence and stature',
  },
  {
    id: 'contra-plongee-extremo',
    label: 'Contra-plongée extremo',
    shortLabel: 'Contra-plongée ext.',
    imageUrl: './options/angle/contra-plongee-extremo.jpg',
    promptPt: 'Câmera rente ao chão em contra-plongée extremo apontada para cima, escala monumental',
    promptEn: 'Ground-level extreme low-angle camera looking sharply upward, monumental scale',
  },
  {
    id: 'plongee-alto',
    label: 'Plongée (alto)',
    shortLabel: 'Plongée',
    imageUrl: './options/angle/plongee-alto.jpg',
    promptPt: 'Ângulo plongée elevado olhando de cima para baixo, revelando plano superior e profundidade',
    promptEn: 'Elevated high-angle plongée camera looking downward, revealing top-plane form and depth',
  },
  {
    id: 'plongee-alto-extremo',
    label: 'Plongée extremo / Top Down',
    shortLabel: 'Top Down',
    imageUrl: './options/angle/plongee-alto-extremo.jpg',
    promptPt: 'Câmera bem alta em plongée extremo (~60°–70°), perspectiva vertical acentuada sobre sujeito e piso',
    promptEn: 'Steep elevated top-down camera (~60–70° downward) creating strong vertical perspective',
  },
  {
    id: 'vista-topo',
    label: 'Vista de Topo / Bird’s Eye (90°)',
    shortLabel: 'Vista de Topo 90°',
    imageUrl: './options/angle/vista-topo.jpg',
    promptPt: 'Vista aérea direta a 90° de cima para baixo (bird’s-eye view) registrando o modelo e o produto dentro da cena',
    promptEn: 'Direct 90-degree overhead bird’s-eye view looking straight down at model and product',
  },
]);

export const ANGLE_HORIZONTAL_OPTIONS: readonly CatalogOption<AngleHorizontalId>[] = withOutroAndLivre([
  {
    id: 'frontal',
    label: 'Frontal (padrão)',
    shortLabel: 'Frontal',
    imageUrl: './options/angle/nivel-olhos.jpg',
    promptPt: 'eixo frontal direto',
    promptEn: 'direct frontal axis',
  },
  {
    id: 'angulo-lateral',
    label: 'Ângulo lateral / Perfil (90°)',
    shortLabel: 'Lateral / Perfil',
    imageUrl: './options/angle/angulo-lateral.jpg',
    promptPt: 'posicionada lateralmente a 90° em perfil puro destacando contorno e silhueta',
    promptEn: 'positioned at a pure 90-degree side-profile emphasizing lateral contour and silhouette',
  },
  {
    id: 'vista-costas',
    label: 'Vista de costas (180°)',
    shortLabel: 'Vista de costas',
    imageUrl: './options/angle/vista-costas.jpg',
    promptPt: 'posicionada atrás do sujeito em vista traseira/costas (back view)',
    promptEn: 'positioned behind the subject in rear back-view',
  },
  {
    id: 'ponto-de-vista-pov',
    label: 'Ponto de vista (POV)',
    shortLabel: 'POV (1ª pessoa)',
    imageUrl: './options/angle/ponto-de-vista-pov.jpg',
    promptPt: 'em perspectiva subjetiva de primeira pessoa (POV) interagindo diretamente com o produto',
    promptEn: 'from a first-person subjective POV perspective interacting directly with the product',
  },
]);

export const ANGLE_ROLL_OPTIONS: readonly CatalogOption<AngleRollId>[] = withOutroAndLivre([
  {
    id: 'reto',
    label: 'Horizonte Reto',
    shortLabel: 'Reto',
    imageUrl: './options/angle/nivel-olhos.jpg',
    promptPt: 'verticais paralelas sem inclinação lateral',
    promptEn: 'level horizon with parallel verticals',
  },
  {
    id: 'angulo-holandes',
    label: 'Ângulo holandês (15°–20°)',
    shortLabel: 'Ângulo holandês',
    imageUrl: './options/angle/angulo-holandes.jpg',
    promptPt: 'horizonte inclinado em ângulo holandês (15°–20°), diagonal gráfica tensa',
    promptEn: 'tilted 15–20 degree Dutch-angle horizon creating sharp diagonal tension',
  },
]);

export const FRAMING_OPTIONS: readonly CatalogOption<FramingCompositionId>[] = withOutroAndLivre([
  {
    id: 'plano-medio',
    label: 'Plano Médio',
    shortLabel: 'Plano Médio',
    imageUrl: './options/framing/plano-medio.jpg',
    promptPt: 'Plano médio (busto/cintura), equilíbrio clássico entre presença do sujeito, destaque do produto e leitura do cenário',
    promptEn: 'Medium shot (waist/chest up) balancing subject presence, clear product emphasis, and environmental context',
  },
  {
    id: 'close-up',
    label: 'Close-up',
    shortLabel: 'Close-up',
    imageUrl: './options/framing/close-up.jpg',
    promptPt: 'Close-up fechado no rosto/detalhe com o produto em primeiro plano ocupando o centro de atenção com nitidez máxima',
    promptEn: 'Tight close-up framing focusing intimately on face/detail with the product commanding maximum sharp focus',
  },
  {
    id: 'plano-aberto',
    label: 'Plano Aberto (Wide)',
    shortLabel: 'Plano Aberto',
    imageUrl: './options/framing/plano-aberto.jpg',
    promptPt: 'Plano aberto (wide shot) dando amplitude ao cenário arquitetônico/urbano e situando o sujeito e o produto no espaço',
    promptEn: 'Wide shot revealing expansive environment and spatial scale while anchoring subject and product cleanly in frame',
  },
  {
    id: 'corpo-inteiro',
    label: 'Corpo Inteiro (Long)',
    shortLabel: 'Corpo Inteiro',
    imageUrl: './options/framing/corpo-inteiro.jpg',
    promptPt: 'Plano geral de corpo inteiro da cabeça aos pés dentro da cena, exibindo silhueta integral e proporção completa',
    promptEn: 'Full-body long shot from head to toe inside the scene, displaying full silhouette and complete proportions',
  },
  {
    id: 'emoldurado',
    label: 'Emoldurado (Framed)',
    shortLabel: 'Emoldurado',
    imageUrl: './options/framing/emoldurado.jpg',
    promptPt: 'Composição emoldurada (frame-within-a-frame) usando vão de porta, janela, vidro ou arquitetura em primeiro plano cercando o sujeito',
    promptEn: 'Frame-within-a-frame composition using a doorway, window frame, glass edge, or architecture in foreground to frame the subject',
  },
  {
    id: 'simetrico',
    label: 'Composição Simétrica',
    shortLabel: 'Simétrica',
    imageUrl: './options/framing/simetrico.jpg',
    promptPt: 'Composição rigorosamente simétrica com eixo central alinhado e pesos visuais equilibrados em ambos os lados do quadro',
    promptEn: 'Strict symmetrical composition with aligned central axis and balanced architectural weight on both sides of the frame',
  },
  {
    id: 'linhas-guia',
    label: 'Linhas-Guia (Leading Lines)',
    shortLabel: 'Linhas-Guia',
    imageUrl: './options/framing/linhas-guia.jpg',
    promptPt: 'Composição usando linhas-guia arquitetônicas e diagonais do cenário convergindo diretamente para o produto como ponto focal',
    promptEn: 'Composition utilizing architectural and environmental leading lines converging directly onto the product as focal point',
  },
  {
    id: 'sobre-ombro',
    label: 'Sobre o Ombro (OTS)',
    shortLabel: 'Sobre o Ombro',
    imageUrl: './options/framing/sobre-ombro.jpg',
    promptPt: 'Enquadramento sobre o ombro (over-the-shoulder) com silhueta desfocada de ombro/figura na borda do primeiro plano criando profundidade narrativa',
    promptEn: 'Over-the-shoulder (OTS) framing with a soft out-of-focus shoulder/foreground edge adding cinematic narrative depth',
  },
]);

export const ANGLE_STILL_OVERRIDES: Partial<
  Record<AngleVerticalId | AngleHorizontalId, { pt: string; en: string }>
> = {
  'vista-topo': {
    pt: 'Enquadramento zenital estrito a 90° perpendicular à superfície (flat lay), zero inclinação e alinhamento geométrico rígido do produto',
    en: 'Strict 90-degree overhead zenital flat lay perpendicular to the surface, zero tilt, rigid geometric product alignment',
  },
  'vista-costas': {
    pt: 'em vista traseira / posterior do objeto destacando acabamento do verso, encaixes, costuras ou gravações traseiras',
    en: 'from a rear back-side view of the object highlighting rear craftsmanship, hardware, seams, or back markings',
  },
  'ponto-de-vista-pov': {
    pt: 'em perspectiva subjetiva de primeira pessoa (POV) olhando diretamente para o produto apoiado à frente',
    en: 'from a first-person POV perspective looking directly down/ahead at the product resting in front',
  },
};

export const FRAMING_STILL_OVERRIDES: Partial<
  Record<FramingCompositionId, { pt: string; en: string }>
> = {
  'plano-medio': {
    pt: 'Plano médio equilibrado mostrando o produto inteiro com respiro limpo da superfície ao redor',
    en: 'Balanced medium still framing showing the complete product with clean breathing room across the surface',
  },
  'close-up': {
    pt: 'Close-up fechado preenchendo o quadro com o produto e suas microtexturas em foco cirúrgico',
    en: 'Tight close-up filling the frame with the product and its physical micro-textures in surgical focus',
  },
  'corpo-inteiro': {
    pt: 'Plano geral amplo exibindo o produto inteiro em escala real cercado por generoso espaço negativo do cenário',
    en: 'Full-object long shot displaying the entire product at true scale surrounded by generous architectural negative space',
  },
  'sobre-ombro': {
    pt: 'Enquadramento com elemento arquitetônico desfocado na borda do primeiro plano criando profundidade e foco seletivo no produto',
    en: 'Layered depth framing with a soft out-of-focus foreground edge leading directly into the tack-sharp product',
  },
};

export const FILM_OPTIONS: readonly CatalogOption<FilmStockId>[] = withOutroAndLivre([
  {
    id: 'kodak-portra-400',
    label: 'Kodak Portra 400',
    shortLabel: 'Portra 400',
    imageUrl: './options/film/kodak-portra-400.jpg',
    promptPt: 'Kodak Portra 400 35mm, cores orgânicas fiéis, grão fino de emulsão, transição suave nas altas luzes',
    promptEn: 'Kodak Portra 400 35mm film, honest organic color rendition, fine silver grain, natural highlight roll-off',
  },
  {
    id: 'kodak-ektar-100',
    label: 'Kodak Ektar 100',
    shortLabel: 'Ektar 100',
    imageUrl: './options/film/kodak-ektar-100.jpg',
    promptPt: 'Kodak Ektar 100, microcontraste alto, saturação densa sem neon artificial, nitidez seca e grão ultrafino',
    promptEn: 'Kodak Ektar 100 film stock, crisp micro-contrast, dense true-to-life saturation, razor definition, ultra-fine grain',
  },
  {
    id: 'cinestill-800t',
    label: 'CineStill 800T',
    shortLabel: 'CineStill 800T',
    imageUrl: './options/film/cinestill-800t.jpg',
    promptPt: 'CineStill 800T balanceado para tungstênio, halation vermelho discreto em pontos de luz intensos e sombras frias densas',
    promptEn: 'CineStill 800T tungsten cinema stock, subtle red halation around bright practical lights, deep cool shadows',
  },
  {
    id: 'pb-35mm-puxado',
    label: '35mm P&B puxado (ISO alto)',
    shortLabel: '35mm P&B ISO alto',
    imageUrl: './options/film/pb-35mm-puxado.jpg',
    promptPt: 'Filme 35mm preto e branco puxado em ISO 3200, grão de prata grosso evidente, pretos esmagados e branco seco sem tons cinzentos lavados',
    promptEn: 'Pushed ISO 3200 35mm black-and-white film, pronounced silver halide grain, crushed blacks, crisp dry highlights',
  },
  {
    id: 'medio-formato-cru',
    label: 'Médio Formato Digital cru',
    shortLabel: 'Médio Formato Cru',
    imageUrl: './options/film/medio-formato-cru.jpg',
    promptPt: 'Médio formato digital cru (Hasselblad 100MP), nitidez clínica de microtextura, cor calibrada neutra, zero suavização digital',
    promptEn: 'Raw digital medium format (Hasselblad 100MP look), clinical micro-texture resolution, neutral color calibration, zero digital smoothing',
  },
]);

export const ATTITUDE_OPTIONS: readonly CatalogOption<AttitudeId>[] = withOutroAndLivre([
  {
    id: 'flagrante-movimento',
    label: 'Flagrante em movimento',
    shortLabel: 'Flagrante / Movimento',
    imageUrl: './options/attitude/flagrante-movimento.jpg',
    promptPt: 'Flagrante no meio de um passo/movimento real, leve motion blur apenas no fundo ou borda da roupa, produto cravado em foco',
    promptEn: 'Caught mid-stride/mid-motion, slight motion blur limited to background or garment edge, product locked tack-sharp',
  },
  {
    id: 'interagindo-produto',
    label: 'Interagindo naturalmente com o produto',
    shortLabel: 'Interação natural',
    imageUrl: './options/attitude/interagindo-produto.jpg',
    promptPt: 'Mão/corpo interagindo com o produto em gesto funcional espontâneo, sem exibi-lo artificialmente para a lente',
    promptEn: 'Hand/body interacting with the product in a natural functional gesture, never presenting it artificially toward the lens',
  },
  {
    id: 'olhar-dominante',
    label: 'Olhar dominante / blasé',
    shortLabel: 'Dominante / Blasé',
    imageUrl: './options/attitude/olhar-dominante.jpg',
    promptPt: 'Expressão neutra blasé, queixo ligeiramente erguido, olhar direto firme sem sorriso comercial',
    promptEn: 'Deadpan blasé expression, chin slightly raised, direct unwavering gaze, zero commercial smile',
  },
  {
    id: 'ignorando-camera',
    label: 'Ignorando a câmera',
    shortLabel: 'Ignorando câmera',
    imageUrl: './options/attitude/ignorando-camera.jpg',
    promptPt: 'Sujeito completamente alheio à câmera, olhar fora de quadro, momento observado sem consciência de estar sendo fotografado',
    promptEn: 'Subject completely oblivious to the camera, gaze directed off-frame, unobserved candid moment',
  },
  {
    id: 'enquadramento-assimetrico',
    label: 'Enquadramento cortado / assimétrico',
    shortLabel: 'Corte assimétrico',
    imageUrl: './options/attitude/enquadramento-assimetrico.jpg',
    promptPt: 'Corte assimétrico ousado (rosto ou corpo parcialmente cortado pela borda do quadro), deslocando o peso visual para o produto',
    promptEn: 'Bold cropped asymmetric framing (face or body partially cut off by frame edge), shifting full visual weight onto the product',
  },
]);

export const MODEL_SEX_OPTIONS: readonly CatalogOption<ModelSexId>[] = withOutroAndLivre([
  {
    id: 'feminino',
    label: 'Feminino',
    imageUrl: './options/model/sex/feminino.jpg',
    promptPt: 'modelo feminina',
    promptEn: 'female model',
  },
  {
    id: 'masculino',
    label: 'Masculino',
    imageUrl: './options/model/sex/masculino.jpg',
    promptPt: 'modelo masculino',
    promptEn: 'male model',
  },
  {
    id: 'androgino',
    label: 'Andrógino',
    imageUrl: './options/model/sex/androgino.jpg',
    promptPt: 'modelo de traços andróginos',
    promptEn: 'androgynous model',
  },
]);

export const MODEL_ETHNICITY_OPTIONS: readonly CatalogOption<ModelEthnicityId>[] = withOutroAndLivre([
  {
    id: 'branca',
    label: 'Branca / Caucasiana',
    shortLabel: 'Branca',
    imageUrl: './options/model/ethnicity/branca.jpg',
    promptPt: 'etnia branca/caucasiana',
    promptEn: 'Caucasian ethnicity',
  },
  {
    id: 'negra',
    label: 'Negra',
    imageUrl: './options/model/ethnicity/negra.jpg',
    promptPt: 'etnia negra, pele escura com brilho natural realista',
    promptEn: 'Black ethnicity with natural realistic skin undertones',
  },
  {
    id: 'parda-latina',
    label: 'Parda / Latina',
    shortLabel: 'Parda / Latina',
    imageUrl: './options/model/ethnicity/parda-latina.jpg',
    promptPt: 'etnia parda/latina, pele bronzeada natural',
    promptEn: 'Latin/mixed-heritage ethnicity with natural warm skin tone',
  },
  {
    id: 'asiatica',
    label: 'Asiática',
    imageUrl: './options/model/ethnicity/asiatica.jpg',
    promptPt: 'etnia asiática (Leste Asiático)',
    promptEn: 'East Asian ethnicity',
  },
  {
    id: 'indigena-mista',
    label: 'Indígena / Sul-Asiática',
    shortLabel: 'Indígena / Mista',
    imageUrl: './options/model/ethnicity/indigena-mista.jpg',
    promptPt: 'traços indígenas/sul-asiáticos autênticos',
    promptEn: 'Indigenous / South Asian heritage features',
  },
]);

export const MODEL_HAIR_COLOR_OPTIONS: readonly CatalogOption<ModelHairColorId>[] = withOutroAndLivre([
  {
    id: 'preto',
    label: 'Preto',
    imageUrl: './options/model/hair-color/preto.jpg',
    promptPt: 'cabelo preto',
    promptEn: 'black hair',
  },
  {
    id: 'castanho',
    label: 'Castanho',
    imageUrl: './options/model/hair-color/castanho.jpg',
    promptPt: 'cabelo castanho natural',
    promptEn: 'natural brown hair',
  },
  {
    id: 'loiro',
    label: 'Loiro',
    imageUrl: './options/model/hair-color/loiro.jpg',
    promptPt: 'cabelo loiro natural',
    promptEn: 'natural blonde hair',
  },
  {
    id: 'ruivo',
    label: 'Ruivo',
    imageUrl: './options/model/hair-color/ruivo.jpg',
    promptPt: 'cabelo ruivo acobreado natural',
    promptEn: 'natural copper-red hair',
  },
  {
    id: 'grisalho-platinado',
    label: 'Grisalho / Platinado',
    shortLabel: 'Grisalho / Plat.',
    imageUrl: './options/model/hair-color/grisalho-platinado.jpg',
    promptPt: 'cabelo grisalho/platinado',
    promptEn: 'silver/platinum hair',
  },
]);

export const MODEL_HAIR_CUT_OPTIONS: readonly CatalogOption<ModelHairCutId>[] = withOutroAndLivre([
  {
    id: 'liso-reto',
    label: 'Liso / Reto',
    imageUrl: './options/model/hair-cut/liso-reto.jpg',
    promptPt: 'corte reto liso',
    promptEn: 'straight sleek cut',
  },
  {
    id: 'ondulado-natural',
    label: 'Ondulado Natural',
    shortLabel: 'Ondulado',
    imageUrl: './options/model/hair-cut/ondulado-natural.jpg',
    promptPt: 'textura ondulada natural',
    promptEn: 'natural wavy texture',
  },
  {
    id: 'cacheado-crespo',
    label: 'Cacheado / Crespo',
    shortLabel: 'Cacheado/Crespo',
    imageUrl: './options/model/hair-cut/cacheado-crespo.jpg',
    promptPt: 'cachos/crespo volumoso natural',
    promptEn: 'natural curly/coily texture',
  },
  {
    id: 'raspado-buzz',
    label: 'Raspado / Buzz Cut',
    shortLabel: 'Buzz Cut',
    imageUrl: './options/model/hair-cut/raspado-buzz.jpg',
    promptPt: 'corte raspado rente (buzz cut)',
    promptEn: 'close-cropped buzz cut',
  },
  {
    id: 'preso-coque',
    label: 'Preso / Coque',
    imageUrl: './options/model/hair-cut/preso-coque.jpg',
    promptPt: 'cabelo preso para trás em coque ou rabo limpo',
    promptEn: 'hair pulled back into a clean bun or ponytail',
  },
]);

export const MODEL_HAIR_LENGTH_OPTIONS: readonly CatalogOption<ModelHairLengthId>[] = withOutroAndLivre([
  {
    id: 'curto',
    label: 'Curto',
    imageUrl: './options/model/hair-length/curto.jpg',
    promptPt: 'comprimento curto',
    promptEn: 'short length',
  },
  {
    id: 'medio',
    label: 'Médio (Ombros)',
    shortLabel: 'Médio',
    imageUrl: './options/model/hair-length/medio.jpg',
    promptPt: 'comprimento médio na altura dos ombros',
    promptEn: 'shoulder-length medium hair',
  },
  {
    id: 'longo',
    label: 'Longo',
    imageUrl: './options/model/hair-length/longo.jpg',
    promptPt: 'comprimento longo',
    promptEn: 'long hair',
  },
]);

export const MODEL_OUTFIT_STYLE_OPTIONS: readonly CatalogOption<ModelOutfitStyleId>[] = withOutroAndLivre([
  {
    id: 'alfaiataria-minimal',
    label: 'Alfaiataria Minimalista',
    shortLabel: 'Alfaiataria Min.',
    imageUrl: './options/model/outfit/alfaiataria-minimal.jpg',
    promptPt: 'vestindo alfaiataria minimalista estruturada em tons neutros sem estampas',
    promptEn: 'wearing minimalist structured tailoring in neutral tones, zero prints',
  },
  {
    id: 'alfaiataria-noturna',
    label: 'Alfaiataria Noturna',
    shortLabel: 'Alfaiataria Not.',
    imageUrl: './options/model/outfit/alfaiataria-noturna.jpg',
    promptPt: 'vestindo alfaiataria noturna escura com corte preciso e tecidos acetinados/foscos',
    promptEn: 'wearing dark evening tailoring with sharp cut and matte/satin textures',
  },
  {
    id: 'workwear-casual-escritorio',
    label: 'Workwear / Escritório',
    shortLabel: 'Escritório',
    imageUrl: './options/model/outfit/workwear-casual-escritorio.jpg',
    promptPt: 'vestindo smart-casual de escritório moderno (camisa, blazer leve ou calça de alfaiataria)',
    promptEn: 'wearing modern office smart-casual attire (crisp shirt, light blazer, tailored trousers)',
  },
  {
    id: 'minimalismo-chic-old-money',
    label: 'Minimalismo Chic / Old Money',
    shortLabel: 'Old Money',
    imageUrl: './options/model/outfit/minimalismo-chic-old-money.jpg',
    promptPt: 'vestindo minimalismo clássico old money (linho, cashmere, tons creme/marinho sem logos)',
    promptEn: 'wearing classic old-money minimalism (linen, cashmere, cream/navy palette, zero logos)',
  },
  {
    id: 'casual-elevado-clean',
    label: 'Casual Elevado / Clean',
    shortLabel: 'Casual Clean',
    imageUrl: './options/model/outfit/casual-elevado-clean.jpg',
    promptPt: 'vestindo casual elevado limpo com cortes refinados e paleta neutra',
    promptEn: 'wearing elevated clean casual attire with refined silhouettes and neutral palette',
  },
  {
    id: 'casual-limpo',
    label: 'Casual Limpo',
    imageUrl: './options/model/outfit/casual-limpo.jpg',
    promptPt: 'vestindo casual limpo discreto (algodão/denim neutro) sem logos concorrentes',
    promptEn: 'wearing understated clean casual attire (neutral cotton/denim) with zero competing logos',
  },
  {
    id: 'monocromatico-texturizado',
    label: 'Monocromático Texturizado',
    shortLabel: 'Monocromático',
    imageUrl: './options/model/outfit/monocromatico-texturizado.jpg',
    promptPt: 'vestindo look monocromático em camadas de texturas ricas (lã, malha, couro ou linho)',
    promptEn: 'wearing a tonal monochromatic outfit layering rich textures (wool, knit, leather, or linen)',
  },
  {
    id: 'denim-total',
    label: 'Denim Total',
    imageUrl: './options/model/outfit/denim-total.jpg',
    promptPt: 'vestindo look denim total estruturado com lavagem autêntica e pespontos aparentes',
    promptEn: 'wearing a full-denim structured look with authentic wash and visible stitching',
  },
  {
    id: 'anos-90-retro',
    label: 'Anos 90 / Retrô',
    shortLabel: 'Anos 90',
    imageUrl: './options/model/outfit/anos-90-retro.jpg',
    promptPt: 'vestindo estética minimalista anos 90 retrô (modelagem reta, óculos estreitos, couro/algodão)',
    promptEn: 'wearing 90s retro minimalist styling (straight silhouettes, vintage leather/cotton)',
  },
  {
    id: 'streetwear-urbano',
    label: 'Streetwear Urbano',
    shortLabel: 'Streetwear',
    imageUrl: './options/model/outfit/streetwear-urbano.jpg',
    promptPt: 'vestindo streetwear urbano contemporâneo de modelagem ampla e tecidos pesados',
    promptEn: 'wearing contemporary urban streetwear with relaxed heavyweight silhouettes',
  },
  {
    id: 'casual-urbano-street',
    label: 'Casual Urbano Street',
    shortLabel: 'Urbano Street',
    imageUrl: './options/model/outfit/casual-urbano-street.jpg',
    promptPt: 'vestindo casual urbano contemporâneo descontraído para o dia a dia na cidade',
    promptEn: 'wearing relaxed contemporary urban street-casual attire for everyday city wear',
  },
  {
    id: 'urbano-despojado',
    label: 'Urbano Despojado',
    shortLabel: 'Despojado',
    imageUrl: './options/model/outfit/urbano-despojado.jpg',
    promptPt: 'vestindo look urbano despojado com sobreposições leves e caimento solto natural',
    promptEn: 'wearing effortless laid-back urban attire with light layering and natural drape',
  },
  {
    id: 'editorial-vanguarda',
    label: 'Editorial / Vanguarda',
    shortLabel: 'Editorial',
    imageUrl: './options/model/outfit/editorial-vanguarda.jpg',
    promptPt: 'vestindo styling editorial autoral de vanguarda com volumes e texturas marcantes',
    promptEn: 'wearing avant-garde editorial styling with sculptural volumes and rich textures',
  },
  {
    id: 'sport-chic',
    label: 'Sport Chic',
    imageUrl: './options/model/outfit/sport-chic.jpg',
    promptPt: 'vestindo sport chic sofisticado misturando peças esportivas com alfaiataria leve',
    promptEn: 'wearing elevated sport-chic styling blending athletic pieces with light tailoring',
  },
  {
    id: 'athleisure-moderno',
    label: 'Athleisure Moderno',
    shortLabel: 'Athleisure',
    imageUrl: './options/model/outfit/athleisure-moderno.jpg',
    promptPt: 'vestindo athleisure moderno confortável em malha técnica de corte limpo',
    promptEn: 'wearing modern athleisure in clean-cut performance knitwear',
  },
  {
    id: 'esportivo-tecnico',
    label: 'Esportivo / Fitness',
    shortLabel: 'Esportivo',
    imageUrl: './options/model/outfit/esportivo-tecnico.jpg',
    promptPt: 'vestindo conjunto esportivo fitness (calça legging e top esportivo em malha técnica fosca)',
    promptEn: 'wearing matte technical fitness set (leggings and sports top)',
  },
  {
    id: 'tenis-padel',
    label: 'Tênis / Padel Club',
    shortLabel: 'Tênis / Padel',
    imageUrl: './options/model/outfit/tenis-padel.jpg',
    promptPt: 'vestindo look esportivo de clube de tênis/padel (polo/top técnico e saia ou bermuda plissada/esportiva)',
    promptEn: 'wearing tennis/padel club sporty attire (technical polo/top and pleated skirt or athletic shorts)',
  },
  {
    id: 'vestido-de-verao',
    label: 'Vestido Midi de Verão',
    shortLabel: 'Vestido Midi Verão',
    imageUrl: './options/model/outfit/vestido-midi-de-verao.jpg',
    promptPt: 'vestindo vestido midi leve de verão em tecido fluido natural (linho/algodão)',
    promptEn: 'wearing a lightweight summer midi dress in natural breathable fabric (linen/cotton)',
  },
  {
    id: 'vestido-curto-de-verao',
    label: 'Vestido Curto de Verão',
    shortLabel: 'Vestido Curto Verão',
    imageUrl: './options/model/outfit/vestido-curto-de-verao.jpg',
    promptPt: 'vestindo vestido curto leve de verão de alcinhas e caimento fluido',
    promptEn: 'wearing a lightweight short summer sundress with thin straps and fluid drape',
  },
  {
    id: 'vestido-curto-backless-fit-flare',
    label: 'Vestido Curto Fit & Flare',
    shortLabel: 'Fit & Flare',
    imageUrl: './options/model/outfit/vestido-curto-backless-fit-flare.jpg',
    promptPt: 'vestindo vestido curto acinturado fit-and-flare com costas abertas e saia evasê',
    promptEn: 'wearing a short backless fit-and-flare dress with tailored waist and A-line skirt',
  },
  {
    id: 'vestido-curto-backless-fit-flare-babados-plissados',
    label: 'Vestido Curto Plissado',
    shortLabel: 'Curto Plissado',
    imageUrl: './options/model/outfit/vestido-curto-backless-fit-flare-babados-plissados.jpg',
    promptPt: 'vestindo vestido curto acinturado com costas abertas e saia plissada estruturada',
    promptEn: 'wearing a short backless fit-and-flare dress with structured pleated skirt',
  },
  {
    id: 'vestido-mid-camponesa-ombro-a-ombro-manga-bufante',
    label: 'Vestido Midi Camponesa',
    shortLabel: 'Camponesa Midi',
    imageUrl: './options/model/outfit/vestido-mid-camponesa-ombro-a-ombro-manga-bufante.jpg',
    promptPt: 'vestindo vestido midi estilo camponesa ombro a ombro com mangas bufantes e saia fluida',
    promptEn: 'wearing an off-the-shoulder peasant midi dress with puff sleeves and flowing skirt',
  },
  {
    id: 'vestido-longo-basque-waist',
    label: 'Vestido Longo Basque Waist',
    shortLabel: 'Longo Basque',
    imageUrl: './options/model/outfit/vestido-longo-basque-waist.jpg',
    promptPt: 'vestindo vestido longo estruturado com corpete de cintura basque em V e saia ampla',
    promptEn: 'wearing a floor-length gown with structured V-shaped basque waist bodice and full skirt',
  },
  {
    id: 'moda-praia',
    label: 'Moda Praia / Resort',
    shortLabel: 'Moda Praia',
    imageUrl: './options/model/outfit/moda-praia.jpg',
    promptPt: 'vestindo moda praia / resort contemporânea (biquíni/maiô ou saída leve de linho)',
    promptEn: 'wearing contemporary beachwear / resort styling (swimwear or light linen cover-up)',
  },
  {
    id: 'resort-verao-tropical',
    label: 'Resort / Verão Tropical',
    shortLabel: 'Resort Tropical',
    imageUrl: './options/model/outfit/resort-verao-tropical.jpg',
    promptPt: 'vestindo look resort de verão tropical (regata leve e saia envelope/pareô de linho fluido)',
    promptEn: 'wearing tropical summer resort attire (lightweight tank top and flowing linen wrap skirt)',
  },
  {
    id: 'cocktail-festa-diurna',
    label: 'Vestido Midi Cocktail',
    shortLabel: 'Cocktail',
    imageUrl: './options/model/outfit/vestido-midi-cocktail-festa-diurna.jpg',
    promptPt: 'vestindo traje cocktail midi elegante para festa diurna ou fim de tarde',
    promptEn: 'wearing refined midi cocktail attire for daytime or sunset event',
  },
  {
    id: 'roupa-de-gala',
    label: 'Vestido / Roupa de Gala',
    shortLabel: 'Gala',
    imageUrl: './options/model/outfit/vestido-roupa-de-gala.jpg',
    promptPt: 'vestindo traje de gala formal / black tie com acabamento impecável',
    promptEn: 'wearing formal evening gala / black-tie attire with impeccable tailoring',
  },
]);

export const MODEL_POSE_OPTIONS: readonly CatalogOption<ModelPoseId>[] = withOutroAndLivre([
  {
    id: 'em-pe-reto',
    label: 'Em pé (Postura Reta)',
    shortLabel: 'Em pé reto',
    imageUrl: './options/model/pose/em-pe-reto.jpg',
    promptPt: 'em pé com postura reta e natural, braços relaxados ao lado do corpo',
    promptEn: 'standing straight with natural relaxed posture, arms resting at sides',
  },
  {
    id: 'maos-bolsos',
    label: 'Mãos nos Bolsos',
    shortLabel: 'Mãos bolsos',
    imageUrl: './options/model/pose/maos-bolsos.jpg',
    promptPt: 'em pé com as mãos nos bolsos de forma descontraída',
    promptEn: 'standing casually with hands in pockets',
  },
  {
    id: 'bracos-cruzados',
    label: 'Braços Cruzados',
    shortLabel: 'Braços cruzados',
    imageUrl: './options/model/pose/bracos-cruzados.jpg',
    promptPt: 'em pé com braços cruzados à frente do peito em postura firme',
    promptEn: 'standing with arms crossed across the chest in confident posture',
  },
  {
    id: 'encostado-parede',
    label: 'Encostado na Parede',
    shortLabel: 'Encostado parede',
    imageUrl: './options/model/pose/encostado-parede.jpg',
    promptPt: 'encostado lateralmente ou de costas na parede com uma perna flexionada',
    promptEn: 'leaning casually against a wall with one knee slightly bent',
  },
  {
    id: 'apoiado-corrimao',
    label: 'Apoiado no Corrimão',
    shortLabel: 'No corrimão',
    imageUrl: './options/model/pose/apoiado-corrimao.jpg',
    promptPt: 'apoiado em corrimão ou guarda-corpo observando o entorno',
    promptEn: 'leaning against a railing or balustrade',
  },
  {
    id: 'uma-perna-frente',
    label: 'Uma Perna à Frente',
    shortLabel: 'Perna à frente',
    imageUrl: './options/model/pose/uma-perna-frente.jpg',
    promptPt: 'em pé com o peso apoiado atrás e uma perna posicionada à frente',
    promptEn: 'standing with weight shifted back and one leg stepped forward',
  },
  {
    id: 'mao-quadril',
    label: 'Mão na Cintura / Quadril',
    shortLabel: 'Mão quadril',
    imageUrl: './options/model/pose/mao-quadril.jpg',
    promptPt: 'em pé com uma mão apoiada na cintura/quadril destacando a silhueta',
    promptEn: 'standing with one hand resting on the hip accentuating silhouette',
  },
  {
    id: 'ajustando-manga-relogio',
    label: 'Ajustando Manga / Relógio',
    shortLabel: 'Ajustando manga',
    imageUrl: './options/model/pose/ajustando-manga-relogio.jpg',
    promptPt: 'ajustando o punho da manga, colarinho ou olhando/tocando o relógio no pulso',
    promptEn: 'adjusting shirt cuff/collar or checking wristwatch naturally',
  },
  {
    id: 'maos-juntas',
    label: 'Mãos Juntas à Frente',
    shortLabel: 'Mãos juntas',
    imageUrl: './options/model/pose/maos-juntas.jpg',
    promptPt: 'em pé com as mãos suavemente unidas à frente do corpo',
    promptEn: 'standing with hands lightly clasped in front of the torso',
  },
  {
    id: 'maos-atras-costas',
    label: 'Mãos Atrás das Costas',
    shortLabel: 'Mãos atrás',
    imageUrl: './options/model/pose/maos-atras-costas.jpg',
    promptPt: 'em pé com as mãos cruzadas atrás das costas',
    promptEn: 'standing with hands clasped behind the back',
  },
  {
    id: 'base-larga',
    label: 'Base Larga (Pernas Abertas)',
    shortLabel: 'Base larga',
    imageUrl: './options/model/pose/base-larga.jpg',
    promptPt: 'em pé com pernas afastadas em base firme e presença imponente',
    promptEn: 'standing in a wide confident stance',
  },
  {
    id: 'bracos-cima',
    label: 'Braços p/ Cima / Espreguiçando',
    shortLabel: 'Braços p/ cima',
    imageUrl: './options/model/pose/bracos-cima.jpg',
    promptPt: 'com os braços erguidos ou mãos atrás da cabeça em gesto livre',
    promptEn: 'with arms raised overhead or hands behind the head in an open gesture',
  },
  {
    id: 'caminhando-frente',
    label: 'Caminhando de Frente',
    shortLabel: 'Andando frente',
    imageUrl: './options/model/pose/caminhando-frente.jpg',
    promptPt: 'caminhando naturalmente em direção à câmera em passo firme',
    promptEn: 'walking naturally toward the camera mid-stride',
  },
  {
    id: 'caminhando-lado',
    label: 'Caminhando de Lado',
    shortLabel: 'Andando lado',
    imageUrl: './options/model/pose/caminhando-lado.jpg',
    promptPt: 'caminhando lateralmente em perfil ou três quartos atravessando o quadro',
    promptEn: 'walking sideways across the frame in profile or three-quarter stride',
  },
  {
    id: 'girando',
    label: 'Girando (Movimento)',
    shortLabel: 'Girando',
    imageUrl: './options/model/pose/girando.jpg',
    promptPt: 'em meio giro corporal criando movimento fluido no tecido da roupa',
    promptEn: 'mid-twirl creating fluid natural motion in garment fabric',
  },
  {
    id: 'salto-acao',
    label: 'Salto / Ação Dinâmica',
    shortLabel: 'Salto / Ação',
    imageUrl: './options/model/pose/salto-acao.jpg',
    promptPt: 'em salto ou movimento atlético expansivo suspenso no ar',
    promptEn: 'caught mid-leap or expansive dynamic athletic action',
  },
  {
    id: 'sentado-cadeira',
    label: 'Sentado na Cadeira / Banqueta',
    shortLabel: 'Sentado cadeira',
    imageUrl: './options/model/pose/sentado-cadeira.jpg',
    promptPt: 'sentado de forma relaxada em cadeira ou banqueta minimalista',
    promptEn: 'sitting relaxed on a minimalist chair or stool',
  },
  {
    id: 'sentado-inclinado-frente',
    label: 'Sentado Inclinado p/ Frente',
    shortLabel: 'Inclinado frente',
    imageUrl: './options/model/pose/sentado-inclinado-frente.jpg',
    promptPt: 'sentado com o tronco inclinado para frente e antebraços apoiados nos joelhos',
    promptEn: 'seated leaning forward with forearms resting on knees',
  },
  {
    id: 'sentado-reclinado',
    label: 'Sentado Reclinado p/ Trás',
    shortLabel: 'Reclinado',
    imageUrl: './options/model/pose/sentado-reclinado.jpg',
    promptPt: 'sentado reclinado para trás em postura relaxada com pernas esticadas',
    promptEn: 'seated reclined back in a relaxed posture with legs stretched out',
  },
  {
    id: 'sentado-perna-cruzada',
    label: 'Sentado Pernas Cruzadas',
    shortLabel: 'Perna cruzada',
    imageUrl: './options/model/pose/sentado-perna-cruzada.jpg',
    promptPt: 'sentado em cadeira ou poltrona com uma perna cruzada sobre a outra',
    promptEn: 'seated on a chair or armchair with one leg crossed over the other',
  },
  {
    id: 'sentado-de-lado',
    label: 'Sentado de Lado',
    shortLabel: 'Sentado de lado',
    imageUrl: './options/model/pose/sentado-de-lado.jpg',
    promptPt: 'sentado de lado no assento girando o tronco em direção à câmera',
    promptEn: 'sitting sideways on a chair turning torso toward the camera',
  },
  {
    id: 'sentado-escada',
    label: 'Sentado na Escada / Degraus',
    shortLabel: 'Na escada',
    imageUrl: './options/model/pose/sentado-escada.jpg',
    promptPt: 'sentado em degraus ou escada com uma perna mais baixa que a outra',
    promptEn: 'sitting casually on steps or stairs with asymmetric leg placement',
  },
  {
    id: 'sentado-chao-joelho',
    label: 'No Chão (Joelho Dobrado)',
    shortLabel: 'Chão joelho',
    imageUrl: './options/model/pose/sentado-chao-joelho.jpg',
    promptPt: 'sentado no chão com um joelho flexionado para cima e braço apoiado nele',
    promptEn: 'sitting on the floor with one knee bent upward and arm resting on it',
  },
  {
    id: 'sentado-chao-pernas-cruzadas',
    label: 'No Chão (Pernas Cruzadas)',
    shortLabel: 'Chão cruzadas',
    imageUrl: './options/model/pose/sentado-chao-pernas-cruzadas.jpg',
    promptPt: 'sentado no chão com as pernas cruzadas em posição de lótus relaxada',
    promptEn: 'sitting cross-legged on the floor in a relaxed posture',
  },
  {
    id: 'sentado-chao-pernas-estendidas',
    label: 'No Chão (Pernas Estendidas)',
    shortLabel: 'Chão estendidas',
    imageUrl: './options/model/pose/sentado-chao-pernas-estendidas.jpg',
    promptPt: 'sentado no chão com as duas pernas estendidas à frente',
    promptEn: 'sitting on the floor with both legs extended forward',
  },
  {
    id: 'ajoelhado',
    label: 'Ajoelhado',
    shortLabel: 'Ajoelhado',
    imageUrl: './options/model/pose/ajoelhado.jpg',
    promptPt: 'ajoelhado sobre superfície limpa com postura ereta e mãos apoiadas nas coxas',
    promptEn: 'kneeling upright with hands resting lightly on thighs',
  },
  {
    id: 'agachado',
    label: 'Agachado (Crouch / Squat)',
    shortLabel: 'Agachado',
    imageUrl: './options/model/pose/agachado.jpg',
    promptPt: 'agachado (crouch/squat) baixo próximo ao chão em pose urbana editorial',
    promptEn: 'crouching or squatting low near the ground in an editorial streetwear pose',
  },
  {
    id: 'deitado-costas',
    label: 'Deitado de Costas',
    shortLabel: 'Deitado costas',
    imageUrl: './options/model/pose/deitado-costas.jpg',
    promptPt: 'deitado de costas olhando para cima ou para a câmera',
    promptEn: 'lying on back looking upward or toward the camera',
  },
  {
    id: 'deitado-brucos',
    label: 'Deitado de Bruços',
    shortLabel: 'Deitado bruços',
    imageUrl: './options/model/pose/deitado-brucos.jpg',
    promptPt: 'deitado de bruços apoiado nos cotovelos com queixo nas mãos',
    promptEn: 'lying on stomach propped on elbows with chin resting in hands',
  },
  {
    id: 'apoiado-mesa',
    label: 'Apoiado na Mesa',
    shortLabel: 'Na mesa',
    imageUrl: './options/model/pose/apoiado-mesa.jpg',
    promptPt: 'sentado à mesa com braços apoiados na superfície',
    promptEn: 'seated at a table with arms resting on the surface',
  },
  {
    id: 'olhando-sobre-ombro',
    label: 'Olhando Sobre o Ombro',
    shortLabel: 'Sobre o ombro',
    imageUrl: './options/model/pose/olhando-sobre-ombro.jpg',
    promptPt: 'de costas ou três quartos virando o rosto para olhar sobre o ombro',
    promptEn: 'turned partially away looking back over the shoulder',
  },
  {
    id: 'olhando-lado',
    label: 'Olhando p/ o Lado / Longe',
    shortLabel: 'Olhando lado',
    imageUrl: './options/model/pose/olhando-lado.jpg',
    promptPt: 'rosto virado para o lado com olhar distante fora do quadro',
    promptEn: 'head turned sideways gazing into the distance off-frame',
  },
  {
    id: 'olhando-baixo',
    label: 'Olhando p/ Baixo',
    shortLabel: 'Olhando baixo',
    imageUrl: './options/model/pose/olhando-baixo.jpg',
    promptPt: 'cabeça levemente inclinada com olhar dirigido para baixo',
    promptEn: 'head slightly lowered looking downward',
  },
  {
    id: 'olhando-cima',
    label: 'Olhando p/ Cima',
    shortLabel: 'Olhando cima',
    imageUrl: './options/model/pose/olhando-cima.jpg',
    promptPt: 'queixo erguido com olhar voltado para cima em direção à luz',
    promptEn: 'chin tilted upward gazing toward the light above',
  },
  {
    id: 'mao-queixo',
    label: 'Mão no Queixo (Pensativo)',
    shortLabel: 'Mão queixo',
    imageUrl: './options/model/pose/mao-queixo.jpg',
    promptPt: 'uma mão ou ambas tocando suavemente o queixo em gesto pensativo',
    promptEn: 'hand resting thoughtfully against the chin',
  },
  {
    id: 'mao-cabelo',
    label: 'Mão no Cabelo',
    shortLabel: 'Mão cabelo',
    imageUrl: './options/model/pose/mao-cabelo.jpg',
    promptPt: 'uma mão passando pelos fios de cabelo de forma espontânea',
    promptEn: 'hand running naturally through the hair',
  },
  {
    id: 'ajustando-oculos',
    label: 'Ajustando / Segurando Óculos',
    shortLabel: 'Nos óculos',
    imageUrl: './options/model/pose/ajustando-oculos.jpg',
    promptPt: 'dedos segurando ou ajustando discretamente a haste dos óculos',
    promptEn: 'fingers lightly holding or adjusting eyewear frame',
  },
  {
    id: 'mao-rosto',
    label: 'Mão no Rosto / Lábios',
    shortLabel: 'Mão rosto',
    imageUrl: './options/model/pose/mao-rosto.jpg',
    promptPt: 'mão delicadamente apoiada na bochecha, maxilar ou perto dos lábios',
    promptEn: 'hand resting softly against cheek, jawline, or near lips',
  },
  {
    id: 'cabeca-inclinada',
    label: 'Cabeça Inclinada',
    shortLabel: 'Cabeça inclinada',
    imageUrl: './options/model/pose/cabeca-inclinada.jpg',
    promptPt: 'cabeça suavemente tombada para o lado criando linha diagonal no pescoço',
    promptEn: 'head gently tilted to one side creating a natural neck line',
  },
  {
    id: 'mao-para-camera',
    label: 'Mão Estendida p/ Câmera',
    shortLabel: 'Mão p/ câmera',
    imageUrl: './options/model/pose/mao-para-camera.jpg',
    promptPt: 'mão estendida em direção à lente em primeiro plano com profundidade',
    promptEn: 'hand reaching forward toward the lens creating foreground depth',
  },
  {
    id: 'sorriso-espontaneo',
    label: 'Sorriso / Riso Espontâneo',
    shortLabel: 'Sorriso candid',
    imageUrl: './options/model/pose/sorriso-espontaneo.jpg',
    promptPt: 'expressão genuína de riso ou sorriso espontâneo em momento candid',
    promptEn: 'genuine candid laugh or spontaneous relaxed smile',
  },
]);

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
    values: {
      format: 'campanha',
      mode: 'com-modelo',
      scenario: 'asfalto-molhado-noite',
      lighting: 'flash-direto',
      lens: '24-28mm-proxima',
      cameraEffect: 'natural',
      angleVertical: 'nivel-olhos',
      angleHorizontal: 'frontal',
      angleRoll: 'reto',
      framing: 'corpo-inteiro',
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
    values: {
      format: 'campanha',
      mode: 'com-modelo',
      scenario: 'ceu-azul-chapado',
      lighting: 'sol-brutal',
      lens: '24-28mm-proxima',
      cameraEffect: 'profundidade-total',
      angleVertical: 'contra-plongee-extremo',
      angleHorizontal: 'frontal',
      angleRoll: 'reto',
      framing: 'corpo-inteiro',
      film: 'kodak-ektar-100',
      attitude: 'olhar-dominante',
    },
    directivePt: 'contraste gráfico seco sem preenchimento e leitura limpa do produto',
    directiveEn: 'stark graphic contrast with zero fill and crisp product legibility',
  },
  {
    id: 'cinema-35mm',
    label: 'Cinema 35mm',
    tagline: 'Interior de carro à noite com vidro chuvoso, luz mista quente/néon, 50mm anamórfica, CineStill 800T.',
    specBadge: '50MM ANAMÓRFICA · 800T',
    imageUrl: './presets/cinema-35mm.jpg',
    values: {
      format: 'cinema-film-still',
      mode: 'com-modelo',
      scenario: 'interior-carro',
      lighting: 'luz-mista-noturna',
      lens: '50mm-anamorfica',
      cameraEffect: 'natural',
      angleVertical: 'nivel-olhos',
      angleHorizontal: 'frontal',
      angleRoll: 'reto',
      framing: 'emoldurado',
      film: 'cinestill-800t',
      attitude: 'ignorando-camera',
    },
    directivePt: 'atmosfera voyeurística noturna com ritmo narrativo pausado dentro da cabine',
    directiveEn: 'nocturnal voyeuristic atmosphere with unhurried narrative pacing inside the cabin',
  },
  {
    id: 'arquitetonico-cru',
    label: 'Arquitetônico Cru',
    tagline: 'Brutalismo, sombras geométricas duras, corte assimétrico, médio formato cru.',
    specBadge: 'BRUTALISMO · MÉDIO FORMATO',
    imageUrl: './presets/arquitetonico-cru.jpg',
    values: {
      format: 'editorial',
      mode: 'com-modelo',
      scenario: 'fachada-brutalista',
      lighting: 'chiaroscuro-lateral',
      lens: '35mm-editorial',
      cameraEffect: 'natural',
      angleVertical: 'nivel-olhos',
      angleHorizontal: 'frontal',
      angleRoll: 'reto',
      framing: 'linhas-guia',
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
    values: {
      format: 'ecommerce-still',
      mode: 'still',
      scenario: 'estudio-cru',
      lighting: 'estudio-negative-fill',
      lens: '85mm-retrato',
      cameraEffect: 'profundidade-total',
      angleVertical: 'nivel-olhos',
      angleHorizontal: 'frontal',
      angleRoll: 'reto',
      framing: 'simetrico',
      film: 'medio-formato-cru',
      attitude: 'enquadramento-assimetrico',
    },
    directivePt: 'balanço de branco neutro calibrado e zero props decorativos',
    directiveEn: 'neutral calibrated white balance and zero decorative props',
  },
  {
    id: 'elevador-pb',
    label: 'Elevador P&B',
    tagline: 'Cabine de inox, flash direto estourado, 28mm próxima, 35mm P&B ISO 3200.',
    specBadge: 'INOX · FLASH · P&B 3200',
    imageUrl: './presets/elevador-pb.jpg',
    values: {
      format: 'editorial',
      mode: 'com-modelo',
      scenario: 'elevador-inox',
      lighting: 'flash-direto',
      lens: '24-28mm-proxima',
      cameraEffect: 'natural',
      angleVertical: 'nivel-olhos',
      angleHorizontal: 'frontal',
      angleRoll: 'angulo-holandes',
      framing: 'plano-medio',
      film: 'pb-35mm-puxado',
      attitude: 'enquadramento-assimetrico',
    },
    directivePt: 'estética monocromática crua em cabine metálica fechada, reflexo estourado no inox escovado e grão de prata evidente',
    directiveEn: 'raw monochrome aesthetic inside a tight stainless cabin, hot flash specular on brushed metal, pronounced silver grain',
  },
  {
    id: 'escultura-mineral',
    label: 'Escultura Mineral',
    tagline: 'Macro fechado em chiaroscuro escuro, luz lateral rasante destacando texturas, chanfros e micro-relevo.',
    specBadge: 'MACRO · CHIAROSCURO · 90°',
    imageUrl: './presets/escultura-mineral.jpg',
    values: {
      format: 'campanha',
      mode: 'still',
      scenario: 'pedra-mineral',
      lighting: 'chiaroscuro-lateral',
      lens: 'macro-detalhes',
      cameraEffect: 'natural',
      angleVertical: 'plongee-alto',
      angleHorizontal: 'frontal',
      angleRoll: 'reto',
      framing: 'close-up',
      film: 'medio-formato-cru',
      attitude: 'enquadramento-assimetrico',
    },
    directivePt: 'still escultórico com feixe lateral rasante destacando porosidade da pedra mineral e relevo físico do produto',
    directiveEn: 'sculptural macro still with raking side beam carving raw mineral stone porosity and physical product micro-relief',
  },
  {
    id: 'contraluz-silhueta',
    label: 'Contraluz Silhueta',
    tagline: 'Recorte de luz atrás do sujeito, 85mm telefoto, fachada brutalista, Portra 400.',
    specBadge: '85MM · CONTRALUZ · PORTRA',
    imageUrl: './presets/contraluz-silhueta.jpg',
    values: {
      format: 'campanha',
      mode: 'com-modelo',
      scenario: 'fachada-brutalista',
      lighting: 'contraluz-dramatica',
      lens: '85mm-retrato',
      cameraEffect: 'natural',
      angleVertical: 'nivel-olhos',
      angleHorizontal: 'frontal',
      angleRoll: 'reto',
      framing: 'plano-aberto',
      film: 'kodak-portra-400',
      attitude: 'ignorando-camera',
    },
    directivePt: 'recorte luminoso contínuo na silhueta com frente em penumbra legível e compressão telefoto limpa',
    directiveEn: 'continuous crisp rim light tracing the silhouette with readable moody front shadow and clean telephoto compression',
  },
  {
    id: 'flat-lay-grafico',
    label: 'Flat Lay Gráfico',
    tagline: 'Zenital estrito a 90° sobre pedra mineral, sol duro lateral, sombras secas, Ektar 100.',
    specBadge: 'ZENITAL 90° · SOL DURO',
    imageUrl: './presets/flat-lay-grafico.jpg',
    values: {
      format: 'lookbook',
      mode: 'still',
      scenario: 'pedra-mineral',
      lighting: 'sol-brutal',
      lens: '85mm-retrato',
      cameraEffect: 'natural',
      angleVertical: 'vista-topo',
      angleHorizontal: 'frontal',
      angleRoll: 'reto',
      framing: 'simetrico',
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
  lens: '24-28mm-proxima',
  cameraEffect: 'natural',
  angleVertical: 'nivel-olhos',
  angleHorizontal: 'frontal',
  angleRoll: 'reto',
  framing: 'corpo-inteiro',
  film: 'kodak-portra-400',
  attitude: 'flagrante-movimento',
  modelSex: 'livre',
  modelEthnicity: 'livre',
  modelHairColor: 'livre',
  modelHairCut: 'livre',
  modelHairLength: 'livre',
  modelOutfitStyle: 'livre',
  modelPose: 'livre',
  customValues: {},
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
      state.lens === v.lens &&
      state.cameraEffect === v.cameraEffect &&
      state.angleVertical === v.angleVertical &&
      state.angleHorizontal === v.angleHorizontal &&
      state.angleRoll === v.angleRoll &&
      state.framing === v.framing &&
      state.film === v.film;

    if (!baseMatch) continue;
    if (state.mode === 'still' || state.attitude === v.attitude) {
      return preset.id;
    }
  }
  return null;
}
