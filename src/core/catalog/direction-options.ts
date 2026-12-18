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
  },
  {
    id: 'editorial',
    label: 'Editorial',
    imageUrl: './options/format/editorial.jpg',
  },
  {
    id: 'cinema-film-still',
    label: 'Cinema / Film Still',
    shortLabel: 'Cinema',
    imageUrl: './options/format/cinema-film-still.jpg',
  },
  {
    id: 'lookbook',
    label: 'Lookbook',
    imageUrl: './options/format/lookbook.jpg',
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    imageUrl: './options/format/lifestyle.jpg',
  },
]);
export const MODE_OPTIONS: readonly CatalogOption<ShootingModeId>[] = withOutroAndLivre([
  {
    id: 'com-modelo',
    label: 'Com Modelo (Editorial/Candid)',
    shortLabel: 'Com Modelo',
    imageUrl: './options/mode/com-modelo.jpg',
  },
  {
    id: 'still',
    label: 'Still / Produto Isolado',
    shortLabel: 'Still / Isolado',
    imageUrl: './options/mode/still.jpg',
  },
]);
export const SCENARIO_OPTIONS: readonly CatalogOption<ScenarioId>[] = withOutroAndLivre([
  {
    id: 'interior-carro',
    label: 'Interior / vidro de carro',
    shortLabel: 'Interior de carro',
    imageUrl: './options/scenario/interior-carro.jpg',
  },
  {
    id: 'ceu-azul-chapado',
    label: 'Céu azul chapado',
    shortLabel: 'Céu chapado',
    imageUrl: './options/scenario/ceu-azul-chapado.jpg',
  },
  {
    id: 'elevador-inox',
    label: 'Elevador / superfície de inox',
    shortLabel: 'Elevador / Inox',
    imageUrl: './options/scenario/elevador-inox.jpg',
  },
  {
    id: 'asfalto-molhado-noite',
    label: 'Asfalto molhado à noite',
    shortLabel: 'Asfalto molhado',
    imageUrl: './options/scenario/asfalto-molhado-noite.jpg',
  },
  {
    id: 'fachada-brutalista',
    label: 'Fachada brutalista / vidro',
    shortLabel: 'Brutalismo / Vidro',
    imageUrl: './options/scenario/fachada-brutalista.jpg',
  },
  {
    id: 'pedra-mineral',
    label: 'Pedra / superfície mineral',
    shortLabel: 'Superfície mineral',
    imageUrl: './options/scenario/pedra-mineral.jpg',
  },
  {
    id: 'estudio-cru',
    label: 'Estúdio cru',
    shortLabel: 'Estúdio cru',
    imageUrl: './options/scenario/estudio-cru.jpg',
  },
  {
    id: 'praia-areia-pedras',
    label: 'Praia / Areia e Rochas',
    shortLabel: 'Praia / Rochas',
    imageUrl: './options/scenario/praia-areia-pedras.jpg',
  },
  {
    id: 'piscina-arquitetonica',
    label: 'Piscina Arquitetônica',
    shortLabel: 'Piscina',
    imageUrl: './options/scenario/piscina-arquitetonica.jpg',
  },
  {
    id: 'apartamento-classico',
    label: 'Apartamento Clássico / Boiserie',
    shortLabel: 'Apartamento',
    imageUrl: './options/scenario/apartamento-classico.jpg',
  },
  {
    id: 'hotel-lobby-marmore',
    label: 'Lobby / Hotel em Mármore',
    shortLabel: 'Hotel / Mármore',
    imageUrl: './options/scenario/hotel-lobby-marmore.jpg',
  },
  {
    id: 'cafe-bistro',
    label: 'Café / Bistrô Urbano',
    shortLabel: 'Café / Bistrô',
    imageUrl: './options/scenario/cafe-bistro.jpg',
  },
  {
    id: 'escadaria-concreto',
    label: 'Escadaria Arquitetônica',
    shortLabel: 'Escadaria',
    imageUrl: './options/scenario/escadaria-concreto.jpg',
  },
  {
    id: 'quadra-tenis',
    label: 'Quadra de Tênis / Saibro',
    shortLabel: 'Quadra Tênis',
    imageUrl: './options/scenario/quadra-tenis.jpg',
  },
  {
    id: 'galpao-industrial',
    label: 'Galpão Industrial / Loft',
    shortLabel: 'Galpão / Loft',
    imageUrl: './options/scenario/galpao-industrial.jpg',
  },
  {
    id: 'gramado-parque',
    label: 'Gramado / Parque Urbano',
    shortLabel: 'Gramado / Parque',
    imageUrl: './options/scenario/gramado-parque.jpg',
  },
  {
    id: 'jardim-botanico',
    label: 'Jardim Botânico / Folhagem',
    shortLabel: 'Jardim / Folhagem',
    imageUrl: './options/scenario/jardim-botanico.jpg',
  },
  {
    id: 'campo-dourado',
    label: 'Campo Aberto / Vegetação Dourada',
    shortLabel: 'Campo Dourado',
    imageUrl: './options/scenario/campo-dourado.jpg',
  },
  {
    id: 'floresta-natural',
    label: 'Floresta / Trilha Natural',
    shortLabel: 'Floresta',
    imageUrl: './options/scenario/floresta-natural.jpg',
  },
  {
    id: 'mirante-montanha',
    label: 'Mirante / Rocha e Montanha',
    shortLabel: 'Montanha',
    imageUrl: './options/scenario/mirante-montanha.jpg',
  },
  {
    id: 'campo-flores',
    label: 'Campo de Flores',
    shortLabel: 'Campo Flores',
    imageUrl: './options/scenario/campo-flores.jpg',
  },
]);
export const LIGHTING_OPTIONS: readonly CatalogOption<LightingId>[] = withOutroAndLivre([
  {
    id: 'flash-direto',
    label: 'Flash direto on-camera',
    shortLabel: 'Flash direto',
    imageUrl: './options/lighting/flash-direto.jpg',
  },
  {
    id: 'sol-brutal',
    label: 'Sol brutal de meio-dia',
    shortLabel: 'Sol meio-dia',
    imageUrl: './options/lighting/sol-brutal.jpg',
  },
  {
    id: 'luz-mista-noturna',
    label: 'Luz mista noturna (néon/tungstênio)',
    shortLabel: 'Luz mista noturna',
    imageUrl: './options/lighting/luz-mista-noturna.jpg',
  },
  {
    id: 'chiaroscuro-lateral',
    label: 'Chiaroscuro lateral duro',
    shortLabel: 'Chiaroscuro lateral',
    imageUrl: './options/lighting/chiaroscuro-lateral.jpg',
  },
  {
    id: 'estudio-negative-fill',
    label: 'Estúdio com Negative Fill',
    shortLabel: 'Negative Fill',
    imageUrl: './options/lighting/estudio-negative-fill.jpg',
  },
  {
    id: 'contraluz-dramatica',
    label: 'Contraluz dramática',
    shortLabel: 'Contraluz',
    imageUrl: './options/lighting/contraluz-dramatica.jpg',
  },
  {
    id: 'rembrandt',
    label: 'Rembrandt (45°)',
    shortLabel: 'Rembrandt',
    imageUrl: './options/lighting/rembrandt.jpg',
  },
  {
    id: 'butterfly',
    label: 'Butterfly / Paramount',
    shortLabel: 'Butterfly',
    imageUrl: './options/lighting/butterfly.jpg',
  },
  {
    id: 'loop',
    label: 'Loop Lighting',
    shortLabel: 'Loop',
    imageUrl: './options/lighting/loop.jpg',
  },
  {
    id: 'clamshell',
    label: 'Clamshell (Beleza)',
    shortLabel: 'Clamshell',
    imageUrl: './options/lighting/clamshell.jpg',
  },
  {
    id: 'luz-suave-difusa',
    label: 'Luz Suave Difusa (Softbox)',
    shortLabel: 'Suave Difusa',
    imageUrl: './options/lighting/luz-suave-difusa.jpg',
  },
  {
    id: 'low-key',
    label: 'Low-Key (Penumbra)',
    shortLabel: 'Low-Key',
    imageUrl: './options/lighting/low-key.jpg',
  },
  {
    id: 'high-key',
    label: 'High-Key (Luz Alta)',
    shortLabel: 'High-Key',
    imageUrl: './options/lighting/high-key.jpg',
  },
  {
    id: 'luz-cruzada-dual',
    label: 'Luz Cruzada Dual',
    shortLabel: 'Luz Cruzada',
    imageUrl: './options/lighting/luz-cruzada-dual.jpg',
  },
]);
export const LENS_OPTIONS: readonly CatalogOption<LensId>[] = withOutroAndLivre([
  {
    id: '24-28mm-proxima',
    label: '24mm / 28mm próxima (distorção crua)',
    shortLabel: '24/28mm crua',
    imageUrl: './options/lens/24-28mm-proxima.jpg',
  },
  {
    id: '35mm-editorial',
    label: '35mm editorial',
    shortLabel: '35mm editorial',
    imageUrl: './options/lens/35mm-editorial.jpg',
  },
  {
    id: '50mm-anamorfica',
    label: '50mm anamórfica',
    shortLabel: '50mm anamórfica',
    imageUrl: './options/lens/50mm-anamorfica.jpg',
  },
  {
    id: '85mm-retrato',
    label: '85mm retrato',
    shortLabel: '85mm retrato',
    imageUrl: './options/lens/85mm-retrato.jpg',
  },
  {
    id: 'macro-detalhes',
    label: 'Macro 100mm (detalhes / materiais)',
    shortLabel: 'Macro 100mm',
    imageUrl: './options/lens/macro-detalhes.jpg',
  },
]);
export const CAMERA_EFFECT_OPTIONS: readonly CatalogOption<CameraEffectId>[] = withOutroAndLivre([
  {
    id: 'natural',
    label: 'Natural (Obturador Padrão)',
    shortLabel: 'Natural',
    imageUrl: './options/camera-effect/natural.jpg',
  },
  {
    id: 'profundidade-rasa',
    label: 'Profundidade Rasa (Bokeh f/1.2)',
    shortLabel: 'Bokeh f/1.2',
    imageUrl: './options/camera-effect/profundidade-rasa.jpg',
  },
  {
    id: 'profundidade-total',
    label: 'Profundidade Total (f/16)',
    shortLabel: 'Foco Total f/16',
    imageUrl: './options/camera-effect/profundidade-total.jpg',
  },
  {
    id: 'longa-exposicao-fluxo',
    label: 'Longa Exposição (Fluxo Borrado)',
    shortLabel: 'Longa Exposição',
    imageUrl: './options/camera-effect/longa-exposicao-fluxo.jpg',
  },
  {
    id: 'panning-velocidade',
    label: 'Panning (Arrasto de Fundo)',
    shortLabel: 'Panning',
    imageUrl: './options/camera-effect/panning-velocidade.jpg',
  },
  {
    id: 'shutter-drag-flash',
    label: 'Flash + Arrasto (Rear-Curtain)',
    shortLabel: 'Shutter Drag',
    imageUrl: './options/camera-effect/shutter-drag-flash.jpg',
  },
  {
    id: 'tilt-shift',
    label: 'Tilt-Shift (Plano Seletivo)',
    shortLabel: 'Tilt-Shift',
    imageUrl: './options/camera-effect/tilt-shift.jpg',
  },
]);
export const ANGLE_VERTICAL_OPTIONS: readonly CatalogOption<AngleVerticalId>[] = withOutroAndLivre([
  {
    id: 'nivel-olhos',
    label: 'Nível dos olhos (reto)',
    shortLabel: 'Nível dos olhos',
    imageUrl: './options/angle/nivel-olhos.jpg',
  },
  {
    id: 'contra-plongee',
    label: 'Contra-plongée (baixo)',
    shortLabel: 'Contra-plongée',
    imageUrl: './options/angle/contra-plongee.jpg',
  },
  {
    id: 'contra-plongee-extremo',
    label: 'Contra-plongée extremo',
    shortLabel: 'Contra-plongée ext.',
    imageUrl: './options/angle/contra-plongee-extremo.jpg',
  },
  {
    id: 'plongee-alto',
    label: 'Plongée (alto)',
    shortLabel: 'Plongée',
    imageUrl: './options/angle/plongee-alto.jpg',
  },
  {
    id: 'plongee-alto-extremo',
    label: 'Plongée extremo / Top Down',
    shortLabel: 'Top Down',
    imageUrl: './options/angle/plongee-alto-extremo.jpg',
  },
  {
    id: 'vista-topo',
    label: 'Vista de Topo / Bird’s Eye (90°)',
    shortLabel: 'Vista de Topo 90°',
    imageUrl: './options/angle/vista-topo.jpg',
  },
]);
export const ANGLE_HORIZONTAL_OPTIONS: readonly CatalogOption<AngleHorizontalId>[] =
  withOutroAndLivre([
    {
      id: 'frontal',
      label: 'Frontal (padrão)',
      shortLabel: 'Frontal',
      imageUrl: './options/angle/nivel-olhos.jpg',
    },
    {
      id: 'angulo-lateral',
      label: 'Ângulo lateral / Perfil (90°)',
      shortLabel: 'Lateral / Perfil',
      imageUrl: './options/angle/angulo-lateral.jpg',
    },
    {
      id: 'vista-costas',
      label: 'Vista de costas (180°)',
      shortLabel: 'Vista de costas',
      imageUrl: './options/angle/vista-costas.jpg',
    },
    {
      id: 'ponto-de-vista-pov',
      label: 'Ponto de vista (POV)',
      shortLabel: 'POV (1ª pessoa)',
      imageUrl: './options/angle/ponto-de-vista-pov.jpg',
    },
  ]);
export const ANGLE_ROLL_OPTIONS: readonly CatalogOption<AngleRollId>[] = withOutroAndLivre([
  {
    id: 'reto',
    label: 'Horizonte Reto',
    shortLabel: 'Reto',
    imageUrl: './options/angle/nivel-olhos.jpg',
  },
  {
    id: 'angulo-holandes',
    label: 'Ângulo holandês (15°–20°)',
    shortLabel: 'Ângulo holandês',
    imageUrl: './options/angle/angulo-holandes.jpg',
  },
]);
export const FRAMING_OPTIONS: readonly CatalogOption<FramingCompositionId>[] = withOutroAndLivre([
  {
    id: 'plano-medio',
    label: 'Plano Médio',
    shortLabel: 'Plano Médio',
    imageUrl: './options/framing/plano-medio.jpg',
  },
  {
    id: 'close-up',
    label: 'Close-up',
    shortLabel: 'Close-up',
    imageUrl: './options/framing/close-up.jpg',
  },
  {
    id: 'plano-aberto',
    label: 'Plano Aberto (Wide)',
    shortLabel: 'Plano Aberto',
    imageUrl: './options/framing/plano-aberto.jpg',
  },
  {
    id: 'corpo-inteiro',
    label: 'Corpo Inteiro (Long)',
    shortLabel: 'Corpo Inteiro',
    imageUrl: './options/framing/corpo-inteiro.jpg',
  },
  {
    id: 'emoldurado',
    label: 'Emoldurado (Framed)',
    shortLabel: 'Emoldurado',
    imageUrl: './options/framing/emoldurado.jpg',
  },
  {
    id: 'simetrico',
    label: 'Composição Simétrica',
    shortLabel: 'Simétrica',
    imageUrl: './options/framing/simetrico.jpg',
  },
  {
    id: 'linhas-guia',
    label: 'Linhas-Guia (Leading Lines)',
    shortLabel: 'Linhas-Guia',
    imageUrl: './options/framing/linhas-guia.jpg',
  },
  {
    id: 'sobre-ombro',
    label: 'Sobre o Ombro (OTS)',
    shortLabel: 'Sobre o Ombro',
    imageUrl: './options/framing/sobre-ombro.jpg',
  },
]);
export const FILM_OPTIONS: readonly CatalogOption<FilmStockId>[] = withOutroAndLivre([
  {
    id: 'kodak-portra-400',
    label: 'Kodak Portra 400',
    shortLabel: 'Portra 400',
    imageUrl: './options/film/kodak-portra-400.jpg',
  },
  {
    id: 'kodak-ektar-100',
    label: 'Kodak Ektar 100',
    shortLabel: 'Ektar 100',
    imageUrl: './options/film/kodak-ektar-100.jpg',
  },
  {
    id: 'cinestill-800t',
    label: 'CineStill 800T',
    shortLabel: 'CineStill 800T',
    imageUrl: './options/film/cinestill-800t.jpg',
  },
  {
    id: 'pb-35mm-puxado',
    label: '35mm P&B puxado (ISO alto)',
    shortLabel: '35mm P&B ISO alto',
    imageUrl: './options/film/pb-35mm-puxado.jpg',
  },
  {
    id: 'medio-formato-cru',
    label: 'Médio Formato Digital cru',
    shortLabel: 'Médio Formato Cru',
    imageUrl: './options/film/medio-formato-cru.jpg',
  },
]);
export const ATTITUDE_OPTIONS: readonly CatalogOption<AttitudeId>[] = withOutroAndLivre([
  {
    id: 'interagindo-produto',
    label: 'Interagindo naturalmente com o produto',
    shortLabel: 'Interação natural',
    imageUrl: './options/attitude/interagindo-produto.jpg',
  },
  {
    id: 'olhar-dominante',
    label: 'Olhar dominante / blasé',
    shortLabel: 'Dominante / Blasé',
    imageUrl: './options/attitude/olhar-dominante.jpg',
  },
  {
    id: 'ignorando-camera',
    label: 'Ignorando a câmera',
    shortLabel: 'Ignorando câmera',
    imageUrl: './options/attitude/ignorando-camera.jpg',
  },
  {
    id: 'enquadramento-assimetrico',
    label: 'Enquadramento cortado / assimétrico',
    shortLabel: 'Corte assimétrico',
    imageUrl: './options/attitude/enquadramento-assimetrico.jpg',
  },
  {
    id: 'serio-estoico',
    label: 'Sério / Estoico',
    shortLabel: 'Sério',
    imageUrl: './options/attitude/serio-estoico.jpg',
  },
  {
    id: 'olhar-sedutor',
    label: 'Olhar sedutor / intenso',
    shortLabel: 'Olhar sedutor',
    imageUrl: './options/attitude/olhar-sedutor.jpg',
  },
  {
    id: 'sorriso-sutil',
    label: 'Sorriso sutil / enigmático',
    shortLabel: 'Sorriso sutil',
    imageUrl: './options/attitude/sorriso-sutil.jpg',
  },
  {
    id: 'melancolico-pensativo',
    label: 'Melancólico / Pensativo',
    shortLabel: 'Pensativo',
    imageUrl: './options/attitude/melancolico-pensativo.jpg',
  },
  {
    id: 'surpreso-flagrado',
    label: 'Surpreso / Flagrado',
    shortLabel: 'Flagrado',
    imageUrl: './options/attitude/surpreso-flagrado.jpg',
  },
  {
    id: 'olhos-fechados',
    label: 'Olhos fechados / sensorial',
    shortLabel: 'Olhos fechados',
    imageUrl: './options/attitude/olhos-fechados.jpg',
  },
  {
    id: 'olhos-semicerrados',
    label: 'Semicerrado contra o sol',
    shortLabel: 'Semicerrado',
    imageUrl: './options/attitude/olhos-semicerrados.jpg',
  },
  {
    id: 'olhar-por-cima-oculos',
    label: 'Olhar por cima dos óculos',
    shortLabel: 'Por cima óculos',
    imageUrl: './options/attitude/olhar-por-cima-oculos.jpg',
  },
  {
    id: 'despojado-relaxado',
    label: 'Despojado / Relaxado',
    shortLabel: 'Despojado',
    imageUrl: './options/attitude/despojado-relaxado.jpg',
  },
  {
    id: 'confiante-imponente',
    label: 'Confiante / Imponente',
    shortLabel: 'Imponente',
    imageUrl: './options/attitude/confiante-imponente.jpg',
  },
  {
    id: 'vulneravel-intimista',
    label: 'Vulnerável / Intimista',
    shortLabel: 'Intimista',
    imageUrl: './options/attitude/vulneravel-intimista.jpg',
  },
  {
    id: 'rebelde-provocador',
    label: 'Rebelde / Provocador',
    shortLabel: 'Rebelde',
    imageUrl: './options/attitude/rebelde-provocador.jpg',
  },
  {
    id: 'elegante-aristocratico',
    label: 'Elegante / Aristocrático',
    shortLabel: 'Aristocrático',
    imageUrl: './options/attitude/elegante-aristocratico.jpg',
  },
  {
    id: 'tomando-cafe',
    label: 'Tomando café / bebida',
    shortLabel: 'Tomando café',
    imageUrl: './options/attitude/tomando-cafe.jpg',
  },
  {
    id: 'lendo-livro',
    label: 'Lendo livro / revista',
    shortLabel: 'Lendo',
    imageUrl: './options/attitude/lendo-livro.jpg',
  },
  {
    id: 'ouvindo-musica',
    label: 'Ouvindo música / fones',
    shortLabel: 'Com fones',
    imageUrl: './options/attitude/ouvindo-musica.jpg',
  },
  {
    id: 'usando-celular',
    label: 'Usando celular',
    shortLabel: 'Celular',
    imageUrl: './options/attitude/usando-celular.jpg',
  },
  {
    id: 'colocando-casaco',
    label: 'Colocando / tirando casaco',
    shortLabel: 'Vestindo casaco',
    imageUrl: './options/attitude/colocando-casaco.jpg',
  },
  {
    id: 'arrumando-gola',
    label: 'Arrumando colarinho / gola',
    shortLabel: 'Arrumando gola',
    imageUrl: './options/attitude/arrumando-gola.jpg',
  },
  {
    id: 'protegendo-vento',
    label: 'Protegendo-se do vento / frio',
    shortLabel: 'Contra o vento',
    imageUrl: './options/attitude/protegendo-vento.jpg',
  },
  {
    id: 'cabelo-ao-vento',
    label: 'Cabelo ao vento',
    shortLabel: 'Cabelo ao vento',
    imageUrl: './options/attitude/cabelo-ao-vento.jpg',
  },
  {
    id: 'conversando-offscreen',
    label: 'Conversando / rindo fora de quadro',
    shortLabel: 'Conversando',
    imageUrl: './options/attitude/conversando-offscreen.jpg',
  },
  {
    id: 'carregando-sacolas',
    label: 'Carregando sacolas / bolsa',
    shortLabel: 'Com sacolas',
    imageUrl: './options/attitude/carregando-sacolas.jpg',
  },
]);
