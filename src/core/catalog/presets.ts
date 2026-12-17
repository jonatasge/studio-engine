import type { DirectionPreset, PresetId, PromptDirectorState } from '../../types/prompt';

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
