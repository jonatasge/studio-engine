import {
  ATTITUDE_OPTIONS,
  CAMERA_OPTIONS,
  FILM_OPTIONS,
  FORMAT_OPTIONS,
  LIGHTING_OPTIONS,
  MODE_OPTIONS,
  PRODUCT_CATEGORIES,
  REFERENCE_TYPES,
  SCENARIO_OPTIONS,
  findOption,
  findPreset,
} from './catalog';
import type { PromptDirectorState } from '../types/prompt';

function cleanText(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

function buildFidelityLockPt(state: PromptDirectorState): string {
  const refLabels = state.references
    .map((id) => findOption(REFERENCE_TYPES, id).promptPt)
    .filter(Boolean);

  const refsClause =
    refLabels.length > 0
      ? ` Referências anexadas nesta conversa para trava geométrica: ${refLabels.join('; ')}.`
      : ' Utilize rigorosamente as imagens de referência anexadas como única fonte de verdade do produto.';

  return (
    `[TRAVA DE FIDELIDADE 100% — NÃO NEGOCIÁVEL] Reproduza o produto das referências anexadas com 100% de fidelidade estrutural, geométrica, cromática e de materiais. ` +
    `É ESTRITAMENTE PROIBIDO suavizar, redesenhar, simetrizar, embelezar ou padronizar formas irregulares, orgânicas, assimétricas, costuras, proporções, texturas ou logos do produto. ` +
    `IGNORE COMPLETAMENTE o fundo, a iluminação e o cenário originais das fotos de referência — transfira apenas o objeto físico exato para a nova direção fotográfica abaixo.${refsClause}`
  );
}

function buildFidelityLockEn(state: PromptDirectorState): string {
  const refLabels = state.references
    .map((id) => findOption(REFERENCE_TYPES, id).promptEn)
    .filter(Boolean);

  const refsClause =
    refLabels.length > 0
      ? ` Attached reference angles locked for exact geometry: ${refLabels.join('; ')}.`
      : ' Treat the attached reference images as the sole geometric and material source of truth.';

  return (
    `[100% PRODUCT FIDELITY LOCK — NON-NEGOTIABLE] Reproduce the product from the attached references with 100% structural, geometric, color, and material fidelity. ` +
    `STRICTLY FORBIDDEN to smooth out, redesign, symmetrize, beautify, or standardize irregular/organic contours, proportions, seams, textures, finishes, or logos. ` +
    `COMPLETELY IGNORE the original background, lighting, and staging of the reference images — transplant only the exact physical product into the new photographic direction below.${refsClause}`
  );
}

function buildProductBlockPt(state: PromptDirectorState): string {
  const category = findOption(PRODUCT_CATEGORIES, state.category).promptPt;
  const brand = cleanText(state.brandName);
  const description = cleanText(state.productDescription);

  const headerParts = [`Categoria: ${category}`];
  if (brand) {
    headerParts.unshift(`Marca/Estética: ${brand}`);
  }

  const descText = description
    ? `Especificação estrutural exata: ${description}`
    : 'Especificação estrutural exata: manter integralmente silhueta, proporções, materiais, cores, acabamentos e marcas exatamente como visíveis nas imagens de referência.';

  return `[PRODUTO] ${headerParts.join(' | ')}. ${descText}`;
}

function buildProductBlockEn(state: PromptDirectorState): string {
  const category = findOption(PRODUCT_CATEGORIES, state.category).promptEn;
  const brand = cleanText(state.brandName);
  const description = cleanText(state.productDescription);

  const headerParts = [`Category: ${category}`];
  if (brand) {
    headerParts.unshift(`Brand/Aesthetic: ${brand}`);
  }

  const descText = description
    ? `Exact structural specification: ${description}`
    : 'Exact structural specification: preserve silhouette, proportions, materials, colors, surface wear/finishes, and markings verbatim from the reference images.';

  return `[PRODUCT] ${headerParts.join(' | ')}. ${descText}`;
}

function buildDirectionBlockPt(state: PromptDirectorState): string {
  const preset = findPreset(state.activePreset);
  const format = findOption(FORMAT_OPTIONS, state.format).promptPt;
  const mode = findOption(MODE_OPTIONS, state.mode).promptPt;
  const scenario = findOption(SCENARIO_OPTIONS, state.scenario).promptPt;
  const lighting = findOption(LIGHTING_OPTIONS, state.lighting).promptPt;
  const camera = findOption(CAMERA_OPTIONS, state.camera).promptPt;
  const film = findOption(FILM_OPTIONS, state.film).promptPt;
  const attitude = findOption(ATTITUDE_OPTIONS, state.attitude).promptPt;

  const lines: string[] = [
    `[DIREÇÃO FOTOGRÁFICA] ${format}. ${mode}.`,
  ];

  if (preset) {
    lines.push(`Assinatura (${preset.label}): ${preset.directivePt}`);
  }

  lines.push(`Cenário: ${scenario}.`);
  lines.push(`Iluminação: ${lighting}.`);
  lines.push(`Câmera & Óptica: ${camera}.`);
  lines.push(`Película & Acabamento: ${film}.`);

  if (state.mode === 'com-modelo') {
    lines.push(`Atitude & Ação: ${attitude}.`);
  }

  return lines.join('\n');
}

function buildDirectionBlockEn(state: PromptDirectorState): string {
  const preset = findPreset(state.activePreset);
  const format = findOption(FORMAT_OPTIONS, state.format).promptEn;
  const mode = findOption(MODE_OPTIONS, state.mode).promptEn;
  const scenario = findOption(SCENARIO_OPTIONS, state.scenario).promptEn;
  const lighting = findOption(LIGHTING_OPTIONS, state.lighting).promptEn;
  const camera = findOption(CAMERA_OPTIONS, state.camera).promptEn;
  const film = findOption(FILM_OPTIONS, state.film).promptEn;
  const attitude = findOption(ATTITUDE_OPTIONS, state.attitude).promptEn;

  const lines: string[] = [
    `[PHOTOGRAPHIC DIRECTION] ${format}. ${mode}.`,
  ];

  if (preset) {
    lines.push(`Signature (${preset.label}): ${preset.directiveEn}`);
  }

  lines.push(`Location/Set: ${scenario}.`);
  lines.push(`Lighting: ${lighting}.`);
  lines.push(`Camera & Optics: ${camera}.`);
  lines.push(`Film Stock & Finish: ${film}.`);

  if (state.mode === 'com-modelo') {
    lines.push(`Attitude & Action: ${attitude}.`);
  }

  return lines.join('\n');
}

const ANTI_AI_LOCK_PT =
  '[TRAVA ANTI-IA] Proibido pele plástica ou retocada em excesso, luz difusa chapada de estúdio genérico, cenários estéreis de banco de imagem, aparência de render 3D/CGI e poses estáticas de catálogo. Exigido texturas táteis reais, imperfeições naturais (poros, vincos, micro-reflexos físicos coerentes), contraste marcado entre sombra e luz, ótica fotográfica real e grão orgânico de filme.';

const ANTI_AI_LOCK_EN =
  '[ANTI-AI LOCK] Strictly ban plastic/airbrushed skin, flat generic softbox lighting, sterile stock-photo environments, glossy 3D/CGI sheen, and stiff catalog poses. Mandate real tactile micro-textures, natural imperfections (skin pores, fabric creases, physically accurate micro-reflections), decisive shadow-to-highlight contrast, authentic optical lens character, and organic film grain.';

export function buildPrompt(state: PromptDirectorState): string {
  const isEn = state.language === 'en';
  const sections = [
    isEn ? buildFidelityLockEn(state) : buildFidelityLockPt(state),
    isEn ? buildProductBlockEn(state) : buildProductBlockPt(state),
    isEn ? buildDirectionBlockEn(state) : buildDirectionBlockPt(state),
  ];

  if (state.antiAiLock) {
    sections.push(isEn ? ANTI_AI_LOCK_EN : ANTI_AI_LOCK_PT);
  }

  return sections.join('\n\n');
}

export function buildDirectionSummary(state: PromptDirectorState): string {
  const preset = findPreset(state.activePreset);
  const lighting = findOption(LIGHTING_OPTIONS, state.lighting);
  const camera = findOption(CAMERA_OPTIONS, state.camera);
  const film = findOption(FILM_OPTIONS, state.film);

  const specs = [
    lighting.shortLabel ?? lighting.label,
    camera.shortLabel ?? camera.label,
    film.shortLabel ?? film.label,
  ];

  return preset ? `${preset.label} · ${specs.join(' · ')}` : specs.join(' · ');
}
