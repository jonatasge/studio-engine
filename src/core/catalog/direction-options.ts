import type {
  AngleHorizontalId,
  AngleRollId,
  AngleVerticalId,
  AttitudeId,
  CameraEffectId,
  CatalogOption,
  FilmStockId,
  FormatId,
  FramingCompositionId,
  LensId,
  LightingId,
  ScenarioId,
  ShootingModeId,
} from '../../types/prompt';
import { withOutroAndLivre } from './defaults';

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
