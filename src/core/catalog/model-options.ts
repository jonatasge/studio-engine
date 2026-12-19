import type {
  AnimalPoseId,
  AnimalSpeciesId,
  CatalogOption,
  ModelAccessoryId,
  ModelAgeId,
  ModelHeightId,
  ModelBodyTypeId,
  ModelEthnicityId,
  ModelFacialHairId,
  ModelGazeId,
  ModelHairColorId,
  ModelHairCutId,
  ModelHairLengthId,
  ModelHandsId,
  ModelMakeupId,
  ModelOutfitStyleId,
  ModelPoseId,
  ModelSexId,
  ModelTattooId,
} from '../../types/prompt';
import { withOutroAndLivre } from './defaults';
export const MODEL_SEX_OPTIONS: readonly CatalogOption<ModelSexId>[] = withOutroAndLivre([
  {
    id: 'feminino',
    label: 'Feminino',
    imageUrl: './options/model/sex/feminino.jpg',
  },
  {
    id: 'masculino',
    label: 'Masculino',
    imageUrl: './options/model/sex/masculino.jpg',
  },
  {
    id: 'androgino',
    label: 'Andrógino',
    imageUrl: './options/model/sex/androgino.jpg',
  },
]);
export const MODEL_ETHNICITY_OPTIONS: readonly CatalogOption<ModelEthnicityId>[] =
  withOutroAndLivre([
    {
      id: 'branca',
      label: 'Branca / Caucasiana',
      shortLabel: 'Branca',
      imageUrl: './options/model/ethnicity/branca.jpg',
    },
    {
      id: 'negra',
      label: 'Negra',
      imageUrl: './options/model/ethnicity/negra.jpg',
    },
    {
      id: 'parda-latina',
      label: 'Parda / Latina',
      shortLabel: 'Parda / Latina',
      imageUrl: './options/model/ethnicity/parda-latina.jpg',
    },
    {
      id: 'asiatica',
      label: 'Asiática',
      imageUrl: './options/model/ethnicity/asiatica.jpg',
    },
    {
      id: 'indigena-mista',
      label: 'Indígena / Sul-Asiática',
      shortLabel: 'Indígena / Mista',
      imageUrl: './options/model/ethnicity/indigena-mista.jpg',
    },
  ]);

export const MODEL_BODY_TYPE_OPTIONS: readonly CatalogOption<ModelBodyTypeId>[] = withOutroAndLivre(
  [
    {
      id: 'esbelto-magro',
      label: 'Esbelto / Magro',
      shortLabel: 'Esbelto',
      imageUrl: './options/model/body-type/esbelto-magro.jpg',
    },
    {
      id: 'atletico-definido',
      label: 'Atlético / Definido',
      shortLabel: 'Atlético',
      imageUrl: './options/model/body-type/atletico-definido.jpg',
    },
    {
      id: 'forte-musculoso',
      label: 'Forte / Musculoso',
      shortLabel: 'Forte',
      imageUrl: './options/model/body-type/forte-musculoso.jpg',
    },
    {
      id: 'curvilineo-sexy',
      label: 'Curvilíneo / Sexy',
      shortLabel: 'Curvilíneo',
      imageUrl: './options/model/body-type/curvilineo-sexy.jpg',
    },
    {
      id: 'medio-natural',
      label: 'Médio / Natural',
      shortLabel: 'Natural',
      imageUrl: './options/model/body-type/medio-natural.jpg',
    },
    {
      id: 'plus-size-gordo',
      label: 'Plus Size / Robusto',
      shortLabel: 'Plus Size',
      imageUrl: './options/model/body-type/plus-size-gordo.jpg',
    },
    {
      id: 'alto-longilineo',
      label: 'Alto / Longilíneo',
      shortLabel: 'Longilíneo',
      imageUrl: './options/model/body-type/alto-longilineo.jpg',
    },
  ]
);

export const MODEL_AGE_OPTIONS: readonly CatalogOption<ModelAgeId>[] = withOutroAndLivre([
  {
    id: 'jovem-20s',
    label: 'Jovem Adulto (20–25)',
    shortLabel: '20–25 anos',
    imageUrl: './options/model/age/jovem-20s.jpg',
  },
  {
    id: 'adulto-30s',
    label: 'Adulto (30–35)',
    shortLabel: '30–35 anos',
    imageUrl: './options/model/age/adulto-30s.jpg',
  },
  {
    id: 'maduro-40s-50s',
    label: 'Maduro (40–50)',
    shortLabel: '40–50 anos',
    imageUrl: './options/model/age/maduro-40s-50s.jpg',
  },
  {
    id: 'senior-60-mais',
    label: 'Sênior (60+)',
    shortLabel: '60+ anos',
    imageUrl: './options/model/age/senior-60-mais.jpg',
  },
]);

export const MODEL_HEIGHT_OPTIONS: readonly CatalogOption<ModelHeightId>[] = withOutroAndLivre([
  {
    id: 'baixo',
    label: 'Baixa Estatura',
    shortLabel: 'Baixo',
  },
  {
    id: 'estatura-media',
    label: 'Estatura Média',
    shortLabel: 'Média',
  },
  {
    id: 'alto',
    label: 'Alto(a)',
    shortLabel: 'Alto',
  },
  {
    id: 'muito-alto',
    label: 'Muito Alto(a) (1,85m+)',
    shortLabel: 'Muito alto',
  },
]);

export const MODEL_TATTOO_OPTIONS: readonly CatalogOption<ModelTattooId>[] = withOutroAndLivre([
  {
    id: 'sem-tatuagens',
    label: 'Sem Tatuagens (Pele Limpa)',
    shortLabel: 'Sem tatuagens',
    imageUrl: './options/model/tattoos/sem-tatuagens.jpg',
  },
  {
    id: 'discretas-fineline',
    label: 'Discretas / Fineline',
    shortLabel: 'Fineline',
    imageUrl: './options/model/tattoos/discretas-fineline.jpg',
  },
  {
    id: 'braco-fechado',
    label: 'Braço Fechado (Sleeve)',
    shortLabel: 'Sleeve',
    imageUrl: './options/model/tattoos/braco-fechado.jpg',
  },
  {
    id: 'pescoco-maos',
    label: 'Pescoço / Mãos (Urbano)',
    shortLabel: 'Pescoço/Mãos',
    imageUrl: './options/model/tattoos/pescoco-maos.jpg',
  },
]);

export const MODEL_FACIAL_HAIR_OPTIONS: readonly CatalogOption<ModelFacialHairId>[] =
  withOutroAndLivre([
    {
      id: 'barba-feita',
      label: 'Rosto Liso / Barbeado',
      shortLabel: 'Barbeado',
      imageUrl: './options/model/facial-hair/barba-feita.jpg',
    },
    {
      id: 'barba-por-fazer',
      label: 'Barba por Fazer (Stubble)',
      shortLabel: 'Stubble',
      imageUrl: './options/model/facial-hair/barba-por-fazer.jpg',
    },
    {
      id: 'barba-cheia',
      label: 'Barba Cheia Aparada',
      shortLabel: 'Barba cheia',
      imageUrl: './options/model/facial-hair/barba-cheia.jpg',
    },
    {
      id: 'bigode-editorial',
      label: 'Bigode Editorial',
      shortLabel: 'Bigode',
      imageUrl: './options/model/facial-hair/bigode-editorial.jpg',
    },
  ]);

export const MODEL_MAKEUP_OPTIONS: readonly CatalogOption<ModelMakeupId>[] = withOutroAndLivre([
  {
    id: 'natural-cara-lavada',
    label: 'Natural / Cara Lavada',
    shortLabel: 'Natural',
    imageUrl: './options/model/makeup/natural-cara-lavada.jpg',
  },
  {
    id: 'clean-girl-glow',
    label: 'Glow / Pele Iluminada',
    shortLabel: 'Glow',
    imageUrl: './options/model/makeup/clean-girl-glow.jpg',
  },
  {
    id: 'delineado-grafico',
    label: 'Delineado Gráfico',
    shortLabel: 'Delineado',
    imageUrl: './options/model/makeup/delineado-grafico.jpg',
  },
  {
    id: 'batom-marcante',
    label: 'Batom Marcante (Vinho/Vermelho)',
    shortLabel: 'Batom forte',
    imageUrl: './options/model/makeup/batom-marcante.jpg',
  },
  {
    id: 'smokey-eye',
    label: 'Smokey Eye Noturno',
    shortLabel: 'Smokey eye',
    imageUrl: './options/model/makeup/smokey-eye.jpg',
  },
  {
    id: 'sardas-naturais',
    label: 'Sardas Naturais',
    shortLabel: 'Sardas',
    imageUrl: './options/model/makeup/sardas-naturais.jpg',
  },
  {
    id: 'pele-umida-suor',
    label: 'Pele Úmida / Pós-treino',
    shortLabel: 'Pele úmida',
    imageUrl: './options/model/makeup/pele-umida-suor.jpg',
  },
]);

export const MODEL_ACCESSORY_OPTIONS: readonly CatalogOption<ModelAccessoryId>[] =
  withOutroAndLivre([
    {
      id: 'oculos-sol',
      label: 'Óculos de Sol',
      shortLabel: 'Óculos sol',
      imageUrl: './options/model/accessories/oculos-sol.jpg',
    },
    {
      id: 'oculos-grau',
      label: 'Óculos de Grau',
      shortLabel: 'Óculos grau',
      imageUrl: './options/model/accessories/oculos-grau.jpg',
    },
    {
      id: 'bone-dad-hat',
      label: 'Boné (Dad Hat)',
      shortLabel: 'Boné',
      imageUrl: './options/model/accessories/bone-dad-hat.jpg',
    },
    {
      id: 'bucket-hat',
      label: 'Bucket Hat',
      shortLabel: 'Bucket Hat',
      imageUrl: './options/model/accessories/bucket-hat.jpg',
    },
    {
      id: 'boina-beret',
      label: 'Boina',
      shortLabel: 'Boina',
      imageUrl: './options/model/accessories/boina-beret.jpg',
    },
    {
      id: 'gorro-beanie',
      label: 'Gorro (Beanie)',
      shortLabel: 'Gorro',
      imageUrl: './options/model/accessories/gorro-beanie.jpg',
    },
    {
      id: 'chapeu-palha',
      label: 'Chapéu de Palha / Panamá',
      shortLabel: 'Chapéu palha',
      imageUrl: './options/model/accessories/chapeu-palha.jpg',
    },
    {
      id: 'echarpe-lenco',
      label: 'Echarpe / Lenço de Seda',
      shortLabel: 'Echarpe',
      imageUrl: './options/model/accessories/echarpe-lenco.jpg',
    },
    {
      id: 'cachecol-la',
      label: 'Cachecol de Lã',
      shortLabel: 'Cachecol',
      imageUrl: './options/model/accessories/cachecol-la.jpg',
    },
    {
      id: 'corrente-colar',
      label: 'Corrente / Colar',
      shortLabel: 'Colar',
      imageUrl: './options/model/accessories/corrente-colar.jpg',
    },
    {
      id: 'gravata',
      label: 'Gravata',
      shortLabel: 'Gravata',
      imageUrl: './options/model/accessories/gravata.jpg',
    },
    {
      id: 'relogio-pulso',
      label: 'Relógio de Pulso',
      shortLabel: 'Relógio',
      imageUrl: './options/model/accessories/relogio-pulso.jpg',
    },
    {
      id: 'aneis-pulseiras',
      label: 'Anéis e Pulseiras',
      shortLabel: 'Anéis/Pulseiras',
      imageUrl: './options/model/accessories/aneis-pulseiras.jpg',
    },
    {
      id: 'brincos-argolas',
      label: 'Brincos / Argolas',
      shortLabel: 'Brincos',
      imageUrl: './options/model/accessories/brincos-argolas.jpg',
    },
    {
      id: 'piercings',
      label: 'Piercings',
      shortLabel: 'Piercings',
      imageUrl: './options/model/accessories/piercings.jpg',
    },
    {
      id: 'alargadores',
      label: 'Alargadores',
      shortLabel: 'Alargadores',
      imageUrl: './options/model/accessories/alargadores.jpg',
    },
    {
      id: 'luvas-couro',
      label: 'Luvas de Couro',
      shortLabel: 'Luvas',
      imageUrl: './options/model/accessories/luvas-couro.jpg',
    },
    {
      id: 'cinto-couro',
      label: 'Cinto de Couro',
      shortLabel: 'Cinto',
      imageUrl: './options/model/accessories/cinto-couro.jpg',
    },
    {
      id: 'bolsa-ombro',
      label: 'Bolsa / Tote',
      shortLabel: 'Bolsa',
      imageUrl: './options/model/accessories/bolsa-ombro.jpg',
    },
  ]);
export const MODEL_HAIR_COLOR_OPTIONS: readonly CatalogOption<ModelHairColorId>[] =
  withOutroAndLivre([
    {
      id: 'preto',
      label: 'Preto',
      imageUrl: './options/model/hair-color/preto.jpg',
    },
    {
      id: 'castanho',
      label: 'Castanho',
      imageUrl: './options/model/hair-color/castanho.jpg',
    },
    {
      id: 'loiro',
      label: 'Loiro',
      imageUrl: './options/model/hair-color/loiro.jpg',
    },
    {
      id: 'ruivo',
      label: 'Ruivo',
      imageUrl: './options/model/hair-color/ruivo.jpg',
    },
    {
      id: 'grisalho-platinado',
      label: 'Grisalho / Platinado',
      shortLabel: 'Grisalho / Plat.',
      imageUrl: './options/model/hair-color/grisalho-platinado.jpg',
    },
  ]);
export const MODEL_HAIR_CUT_OPTIONS: readonly CatalogOption<ModelHairCutId>[] = withOutroAndLivre([
  {
    id: 'liso-reto',
    label: 'Liso / Reto',
    imageUrl: './options/model/hair-cut/liso-reto.jpg',
  },
  {
    id: 'ondulado-natural',
    label: 'Ondulado Natural',
    shortLabel: 'Ondulado',
    imageUrl: './options/model/hair-cut/ondulado-natural.jpg',
  },
  {
    id: 'cacheado-crespo',
    label: 'Cacheado / Crespo',
    shortLabel: 'Cacheado/Crespo',
    imageUrl: './options/model/hair-cut/cacheado-crespo.jpg',
  },
  {
    id: 'raspado-buzz',
    label: 'Raspado / Buzz Cut',
    shortLabel: 'Buzz Cut',
    imageUrl: './options/model/hair-cut/raspado-buzz.jpg',
  },
  {
    id: 'preso-coque',
    label: 'Preso / Coque',
    imageUrl: './options/model/hair-cut/preso-coque.jpg',
  },
]);
export const MODEL_HAIR_LENGTH_OPTIONS: readonly CatalogOption<ModelHairLengthId>[] =
  withOutroAndLivre([
    {
      id: 'curto',
      label: 'Curto',
      imageUrl: './options/model/hair-length/curto.jpg',
    },
    {
      id: 'medio',
      label: 'Médio (Ombros)',
      shortLabel: 'Médio',
      imageUrl: './options/model/hair-length/medio.jpg',
    },
    {
      id: 'longo',
      label: 'Longo',
      imageUrl: './options/model/hair-length/longo.jpg',
    },
  ]);
export const MODEL_OUTFIT_STYLE_OPTIONS: readonly CatalogOption<ModelOutfitStyleId>[] =
  withOutroAndLivre([
    {
      id: 'alfaiataria-minimal',
      label: 'Alfaiataria Minimalista',
      shortLabel: 'Alfaiataria Min.',
      imageUrl: './options/model/outfit/alfaiataria-minimal.jpg',
    },
    {
      id: 'alfaiataria-noturna',
      label: 'Alfaiataria Noturna',
      shortLabel: 'Alfaiataria Not.',
      imageUrl: './options/model/outfit/alfaiataria-noturna.jpg',
    },
    {
      id: 'workwear-casual-escritorio',
      label: 'Workwear / Escritório',
      shortLabel: 'Escritório',
      imageUrl: './options/model/outfit/workwear-casual-escritorio.jpg',
    },
    {
      id: 'minimalismo-chic-old-money',
      label: 'Minimalismo Chic / Old Money',
      shortLabel: 'Old Money',
      imageUrl: './options/model/outfit/minimalismo-chic-old-money.jpg',
    },
    {
      id: 'casual-elevado-clean',
      label: 'Casual Elevado / Clean',
      shortLabel: 'Casual Clean',
      imageUrl: './options/model/outfit/casual-elevado-clean.jpg',
    },
    {
      id: 'casual-limpo',
      label: 'Casual Limpo',
      imageUrl: './options/model/outfit/casual-limpo.jpg',
    },
    {
      id: 'monocromatico-texturizado',
      label: 'Monocromático Texturizado',
      shortLabel: 'Monocromático',
      imageUrl: './options/model/outfit/monocromatico-texturizado.jpg',
    },
    {
      id: 'denim-total',
      label: 'Denim Total',
      imageUrl: './options/model/outfit/denim-total.jpg',
    },
    {
      id: 'anos-90-retro',
      label: 'Anos 90 / Retrô',
      shortLabel: 'Anos 90',
      imageUrl: './options/model/outfit/anos-90-retro.jpg',
    },
    {
      id: 'streetwear-urbano',
      label: 'Streetwear Urbano',
      shortLabel: 'Streetwear',
      imageUrl: './options/model/outfit/streetwear-urbano.jpg',
    },
    {
      id: 'casual-urbano-street',
      label: 'Casual Urbano Street',
      shortLabel: 'Urbano Street',
      imageUrl: './options/model/outfit/casual-urbano-street.jpg',
    },
    {
      id: 'urbano-despojado',
      label: 'Urbano Despojado',
      shortLabel: 'Despojado',
      imageUrl: './options/model/outfit/urbano-despojado.jpg',
    },
    {
      id: 'editorial-vanguarda',
      label: 'Editorial / Vanguarda',
      shortLabel: 'Editorial',
      imageUrl: './options/model/outfit/editorial-vanguarda.jpg',
    },
    {
      id: 'sport-chic',
      label: 'Sport Chic',
      imageUrl: './options/model/outfit/sport-chic.jpg',
    },
    {
      id: 'athleisure-moderno',
      label: 'Athleisure Moderno',
      shortLabel: 'Athleisure',
      imageUrl: './options/model/outfit/athleisure-moderno.jpg',
    },
    {
      id: 'esportivo-tecnico',
      label: 'Esportivo / Fitness',
      shortLabel: 'Esportivo',
      imageUrl: './options/model/outfit/esportivo-tecnico.jpg',
    },
    {
      id: 'tenis-padel',
      label: 'Tênis / Padel Club',
      shortLabel: 'Tênis / Padel',
      imageUrl: './options/model/outfit/tenis-padel.jpg',
    },
    {
      id: 'vestido-de-verao',
      label: 'Vestido Midi de Verão',
      shortLabel: 'Vestido Midi Verão',
      imageUrl: './options/model/outfit/vestido-midi-de-verao.jpg',
    },
    {
      id: 'vestido-curto-de-verao',
      label: 'Vestido Curto de Verão',
      shortLabel: 'Vestido Curto Verão',
      imageUrl: './options/model/outfit/vestido-curto-de-verao.jpg',
    },
    {
      id: 'vestido-curto-backless-fit-flare',
      label: 'Vestido Curto Fit & Flare',
      shortLabel: 'Fit & Flare',
      imageUrl: './options/model/outfit/vestido-curto-backless-fit-flare.jpg',
    },
    {
      id: 'vestido-curto-backless-fit-flare-babados-plissados',
      label: 'Vestido Curto Plissado',
      shortLabel: 'Curto Plissado',
      imageUrl: './options/model/outfit/vestido-curto-backless-fit-flare-babados-plissados.jpg',
    },
    {
      id: 'vestido-mid-camponesa-ombro-a-ombro-manga-bufante',
      label: 'Vestido Midi Camponesa',
      shortLabel: 'Camponesa Midi',
      imageUrl: './options/model/outfit/vestido-mid-camponesa-ombro-a-ombro-manga-bufante.jpg',
    },
    {
      id: 'vestido-longo-basque-waist',
      label: 'Vestido Longo Basque Waist',
      shortLabel: 'Longo Basque',
      imageUrl: './options/model/outfit/vestido-longo-basque-waist.jpg',
    },
    {
      id: 'moda-praia',
      label: 'Moda Praia / Resort',
      shortLabel: 'Moda Praia',
      imageUrl: './options/model/outfit/moda-praia.jpg',
    },
    {
      id: 'biquini',
      label: 'Biquíni',
      shortLabel: 'Biquíni',
      imageUrl: './options/model/outfit/biquini.jpg',
    },
    {
      id: 'lingerie',
      label: 'Lingerie',
      shortLabel: 'Lingerie',
      imageUrl: './options/model/outfit/lingering.jpeg',
    },
    {
      id: 'resort-verao-tropical',
      label: 'Resort / Verão Tropical',
      shortLabel: 'Resort Tropical',
      imageUrl: './options/model/outfit/resort-verao-tropical.jpg',
    },
    {
      id: 'cocktail-festa-diurna',
      label: 'Vestido Midi Cocktail',
      shortLabel: 'Cocktail',
      imageUrl: './options/model/outfit/vestido-midi-cocktail-festa-diurna.jpg',
    },
    {
      id: 'roupa-de-gala',
      label: 'Vestido / Roupa de Gala',
      shortLabel: 'Gala',
      imageUrl: './options/model/outfit/vestido-roupa-de-gala.jpg',
    },
  ]);
export const MODEL_POSE_OPTIONS: readonly CatalogOption<ModelPoseId>[] = withOutroAndLivre([
  {
    id: 'em-pe-reto',
    label: 'Em pé (Postura Reta)',
    shortLabel: 'Em pé reto',
    imageUrl: './options/model/pose/em-pe-reto.jpg',
  },
  {
    id: 'encostado-parede',
    label: 'Encostado na Parede',
    shortLabel: 'Encostado parede',
    imageUrl: './options/model/pose/encostado-parede.jpg',
  },
  {
    id: 'apoiado-corrimao',
    label: 'Apoiado no Corrimão',
    shortLabel: 'No corrimão',
    imageUrl: './options/model/pose/apoiado-corrimao.jpg',
  },
  {
    id: 'uma-perna-frente',
    label: 'Uma Perna à Frente',
    shortLabel: 'Perna à frente',
    imageUrl: './options/model/pose/uma-perna-frente.jpg',
  },
  {
    id: 'base-larga',
    label: 'Base Larga (Pernas Abertas)',
    shortLabel: 'Base larga',
    imageUrl: './options/model/pose/base-larga.jpg',
  },
  {
    id: 'caminhando-frente',
    label: 'Caminhando de Frente',
    shortLabel: 'Andando frente',
    imageUrl: './options/model/pose/caminhando-frente.jpg',
  },
  {
    id: 'caminhando-lado',
    label: 'Caminhando de Lado',
    shortLabel: 'Andando lado',
    imageUrl: './options/model/pose/caminhando-lado.jpg',
  },
  {
    id: 'girando',
    label: 'Girando (Movimento)',
    shortLabel: 'Girando',
    imageUrl: './options/model/pose/girando.jpg',
  },
  {
    id: 'salto-acao',
    label: 'Salto / Ação Dinâmica',
    shortLabel: 'Salto / Ação',
    imageUrl: './options/model/pose/salto-acao.jpg',
  },
  {
    id: 'sentado-cadeira',
    label: 'Sentado na Cadeira / Banqueta',
    shortLabel: 'Sentado cadeira',
    imageUrl: './options/model/pose/sentado-cadeira.jpg',
  },
  {
    id: 'sentado-inclinado-frente',
    label: 'Sentado Inclinado p/ Frente',
    shortLabel: 'Inclinado frente',
    imageUrl: './options/model/pose/sentado-inclinado-frente.jpg',
  },
  {
    id: 'sentado-reclinado',
    label: 'Sentado Reclinado p/ Trás',
    shortLabel: 'Reclinado',
    imageUrl: './options/model/pose/sentado-reclinado.jpg',
  },
  {
    id: 'sentado-perna-cruzada',
    label: 'Sentado Pernas Cruzadas',
    shortLabel: 'Perna cruzada',
    imageUrl: './options/model/pose/sentado-perna-cruzada.jpg',
  },
  {
    id: 'sentado-de-lado',
    label: 'Sentado de Lado',
    shortLabel: 'Sentado de lado',
    imageUrl: './options/model/pose/sentado-de-lado.jpg',
  },
  {
    id: 'sentado-escada',
    label: 'Sentado na Escada / Degraus',
    shortLabel: 'Na escada',
    imageUrl: './options/model/pose/sentado-escada.jpg',
  },
  {
    id: 'sentado-chao-joelho',
    label: 'No Chão (Joelho Dobrado)',
    shortLabel: 'Chão joelho',
    imageUrl: './options/model/pose/sentado-chao-joelho.jpg',
  },
  {
    id: 'sentado-chao-pernas-cruzadas',
    label: 'No Chão (Pernas Cruzadas)',
    shortLabel: 'Chão cruzadas',
    imageUrl: './options/model/pose/sentado-chao-pernas-cruzadas.jpg',
  },
  {
    id: 'sentado-chao-pernas-estendidas',
    label: 'No Chão (Pernas Estendidas)',
    shortLabel: 'Chão estendidas',
    imageUrl: './options/model/pose/sentado-chao-pernas-estendidas.jpg',
  },
  {
    id: 'ajoelhado',
    label: 'Ajoelhado',
    shortLabel: 'Ajoelhado',
    imageUrl: './options/model/pose/ajoelhado.jpg',
  },
  {
    id: 'agachado',
    label: 'Agachado (Crouch / Squat)',
    shortLabel: 'Agachado',
    imageUrl: './options/model/pose/agachado.jpg',
  },
  {
    id: 'deitado-costas',
    label: 'Deitado de Costas',
    shortLabel: 'Deitado costas',
    imageUrl: './options/model/pose/deitado-costas.jpg',
  },
  {
    id: 'deitado-brucos',
    label: 'Deitado de Bruços',
    shortLabel: 'Deitado bruços',
    imageUrl: './options/model/pose/deitado-brucos.jpg',
  },
  {
    id: 'apoiado-mesa',
    label: 'Apoiado na Mesa',
    shortLabel: 'Na mesa',
    imageUrl: './options/model/pose/apoiado-mesa.jpg',
  },
]);

export const MODEL_HANDS_OPTIONS: readonly CatalogOption<ModelHandsId>[] = withOutroAndLivre([
  {
    id: 'maos-bolsos',
    label: 'Mãos nos Bolsos',
    shortLabel: 'Mãos bolsos',
    imageUrl: './options/model/pose/maos-bolsos.jpg',
  },
  {
    id: 'bracos-cruzados',
    label: 'Braços Cruzados',
    shortLabel: 'Braços cruzados',
    imageUrl: './options/model/pose/bracos-cruzados.jpg',
  },
  {
    id: 'mao-quadril',
    label: 'Mão na Cintura / Quadril',
    shortLabel: 'Mão quadril',
    imageUrl: './options/model/pose/mao-quadril.jpg',
  },
  {
    id: 'ajustando-manga-relogio',
    label: 'Ajustando Manga / Relógio',
    shortLabel: 'Ajustando manga',
    imageUrl: './options/model/pose/ajustando-manga-relogio.jpg',
  },
  {
    id: 'maos-juntas',
    label: 'Mãos Juntas à Frente',
    shortLabel: 'Mãos juntas',
    imageUrl: './options/model/pose/maos-juntas.jpg',
  },
  {
    id: 'maos-atras-costas',
    label: 'Mãos Atrás das Costas',
    shortLabel: 'Mãos atrás',
    imageUrl: './options/model/pose/maos-atras-costas.jpg',
  },
  {
    id: 'bracos-cima',
    label: 'Braços p/ Cima / Espreguiçando',
    shortLabel: 'Braços p/ cima',
    imageUrl: './options/model/pose/bracos-cima.jpg',
  },
  {
    id: 'mao-queixo',
    label: 'Mão no Queixo (Pensativo)',
    shortLabel: 'Mão queixo',
    imageUrl: './options/model/pose/mao-queixo.jpg',
  },
  {
    id: 'mao-cabelo',
    label: 'Mão no Cabelo',
    shortLabel: 'Mão cabelo',
    imageUrl: './options/model/pose/mao-cabelo.jpg',
  },
  {
    id: 'ajustando-oculos',
    label: 'Ajustando / Segurando Óculos',
    shortLabel: 'Nos óculos',
    imageUrl: './options/model/pose/ajustando-oculos.jpg',
  },
  {
    id: 'mao-rosto',
    label: 'Mão no Rosto / Lábios',
    shortLabel: 'Mão rosto',
    imageUrl: './options/model/pose/mao-rosto.jpg',
  },
  {
    id: 'mao-para-camera',
    label: 'Mão Estendida p/ Câmera',
    shortLabel: 'Mão p/ câmera',
    imageUrl: './options/model/pose/mao-para-camera.jpg',
  },
  {
    id: 'mao-ombro',
    label: 'Mão no Ombro (Suave)',
    shortLabel: 'Mão ombro',
    imageUrl: './options/model/hands/mao-ombro.jpg',
  },
  {
    id: 'sinal-paz',
    label: 'Sinal de Paz (V)',
    shortLabel: 'Sinal de paz',
    imageUrl: './options/model/hands/sinal-paz.jpg',
  },
  {
    id: 'interagindo-produto',
    label: 'Interagindo com o Produto',
    shortLabel: 'Com produto',
    imageUrl: './options/model/hands/interagindo-produto.jpg',
  },
]);

export const MODEL_GAZE_OPTIONS: readonly CatalogOption<ModelGazeId>[] = withOutroAndLivre([
  {
    id: 'olhando-camera',
    label: 'Olhando para a Câmera',
    shortLabel: 'Olhar lente',
    imageUrl: './options/model/gaze/olhando-camera.jpg',
  },
  {
    id: 'olhando-lado',
    label: 'Olhando p/ o Lado / Longe',
    shortLabel: 'Olhando lado',
    imageUrl: './options/model/pose/olhando-lado.jpg',
  },
  {
    id: 'olhando-baixo',
    label: 'Olhando p/ Baixo',
    shortLabel: 'Olhando baixo',
    imageUrl: './options/model/pose/olhando-baixo.jpg',
  },
  {
    id: 'olhando-cima',
    label: 'Olhando p/ Cima',
    shortLabel: 'Olhando cima',
    imageUrl: './options/model/pose/olhando-cima.jpg',
  },
  {
    id: 'olhando-sobre-ombro',
    label: 'Olhando Sobre o Ombro',
    shortLabel: 'Sobre o ombro',
    imageUrl: './options/model/pose/olhando-sobre-ombro.jpg',
  },
  {
    id: 'cabeca-inclinada',
    label: 'Cabeça Inclinada',
    shortLabel: 'Cabeça inclinada',
    imageUrl: './options/model/pose/cabeca-inclinada.jpg',
  },
]);

export const ANIMAL_SPECIES_OPTIONS: readonly CatalogOption<AnimalSpeciesId>[] = withOutroAndLivre([
  {
    id: 'cachorro',
    label: 'Cachorro',
    shortLabel: 'Cachorro',
    imageUrl: './options/animal/species/cachorro.jpg',
  },
  {
    id: 'gato',
    label: 'Gato',
    shortLabel: 'Gato',
    imageUrl: './options/animal/species/gato.jpg',
  },
  {
    id: 'cavalo',
    label: 'Cavalo',
    shortLabel: 'Cavalo',
    imageUrl: './options/animal/species/cavalo.jpg',
  },
  {
    id: 'ave',
    label: 'Ave / Pássaro',
    shortLabel: 'Ave',
    imageUrl: './options/animal/species/ave.jpg',
  },
  {
    id: 'coelho',
    label: 'Coelho',
    shortLabel: 'Coelho',
    imageUrl: './options/animal/species/coelho.jpg',
  },
]);

export const ANIMAL_POSE_OPTIONS: readonly CatalogOption<AnimalPoseId>[] = withOutroAndLivre([
  {
    id: 'sentado-atento',
    label: 'Sentado Atento',
    shortLabel: 'Sentado',
    imageUrl: './options/animal/pose/sentado-atento.jpg',
  },
  {
    id: 'deitado-relaxado',
    label: 'Deitado Relaxado',
    shortLabel: 'Deitado',
    imageUrl: './options/animal/pose/deitado-relaxado.jpg',
  },
  {
    id: 'em-pe-perfil',
    label: 'Em Pé / Perfil',
    shortLabel: 'Em pé',
    imageUrl: './options/animal/pose/em-pe-perfil.jpg',
  },
  {
    id: 'correndo-movimento',
    label: 'Correndo / Movimento',
    shortLabel: 'Movimento',
    imageUrl: './options/animal/pose/correndo-movimento.jpg',
  },
  {
    id: 'olhando-camera',
    label: 'Olhando para a Lente',
    shortLabel: 'Olhar lente',
    imageUrl: './options/animal/pose/olhando-camera.jpg',
  },
  {
    id: 'interagindo-objeto',
    label: 'Interagindo com Objeto/Produto',
    shortLabel: 'Interagindo',
    imageUrl: './options/animal/pose/interagindo-objeto.jpg',
  },
]);
