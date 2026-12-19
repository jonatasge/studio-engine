import type { NavSectionId } from './catalog';

export const APP_ROUTES = {
  board: '/',
  prompt: '/prompt',
} as const;

export const NAV_ROUTES: Record<NavSectionId, string> = {
  produto: '/settings',
  presets: '/presets',
  historico: '/history',
  format: '/format',
  mode: '/format',
  scenario: '/scenario',
  weather: '/weather',
  lighting: '/lighting',
  lens: '/lens',
  cameraEffect: '/camera-effects',
  angle: '/angle',
  angleVertical: '/angle',
  angleHorizontal: '/angle',
  angleRoll: '/angle',
  framing: '/framing',
  film: '/film',
  attitude: '/expressions',
  modelExpressions: '/expressions',
  modelGaze: '/expressions',
  modelProfile: '/model-profile',
  modelSex: '/model-profile',
  modelEthnicity: '/model-profile',
  modelBodyType: '/model-profile',
  modelAge: '/model-profile',
  modelHeight: '/model-profile',
  modelTattoos: '/model-profile',
  modelFacialHair: '/model-profile',
  modelHair: '/hair',
  modelHairColor: '/hair',
  modelHairCut: '/hair',
  modelHairLength: '/hair',
  modelMakeup: '/makeup',
  modelOutfitStyle: '/outfit',
  modelAccessories: '/accessories',
  modelPose: '/pose',
  modelHands: '/hands',
  animalSpecies: '/animal-species',
  animalPose: '/animal-pose',
};

export const LEGACY_ROUTE_REDIRECTS: Record<string, string> = {
  '/produto': '/settings',
  '/historico': '/history',
  '/attitude': '/expressions',
  '/formato': '/format',
  '/mode': '/format',
  '/modo': '/format',
  '/cenario': '/scenario',
  '/iluminacao': '/lighting',
  '/lente': '/lens',
  '/efeitos-camera': '/camera-effects',
  '/angulo': '/angle',
  '/angulo-vertical': '/angle',
  '/angulo-posicao': '/angle',
  '/angulo-rotacao': '/angle',
  '/plano-composicao': '/framing',
  '/pelicula': '/film',
  '/atitude': '/attitude',
  '/modelo-perfil': '/model-profile',
  '/modelo-sexo': '/model-profile',
  '/modelo-etnia': '/model-profile',
  '/cabelo': '/hair',
  '/cabelo-cor': '/hair',
  '/cabelo-corte': '/hair',
  '/cabelo-comprimento': '/hair',
  '/estilo-roupa': '/outfit',
  '/animal-especie': '/animal-species',
};

const ROUTE_TO_NAV = new Map<string, NavSectionId>(
  Object.entries(NAV_ROUTES).map(([navId, path]) => [path, navId as NavSectionId])
);

export function getRouteForNav(id: NavSectionId): string {
  return NAV_ROUTES[id];
}

export function getNavFromPath(pathname: string): NavSectionId {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const resolved = LEGACY_ROUTE_REDIRECTS[normalized] ?? normalized;
  return ROUTE_TO_NAV.get(resolved) ?? 'produto';
}
