import type { NavSectionId } from './catalog';

export const NAV_ROUTES: Record<NavSectionId, string> = {
  produto: '/produto',
  presets: '/presets',
  historico: '/historico',
  format: '/formato',
  mode: '/modo',
  scenario: '/cenario',
  lighting: '/iluminacao',
  lens: '/lente',
  cameraEffect: '/efeitos-camera',
  angleVertical: '/angulo-vertical',
  angleHorizontal: '/angulo-posicao',
  angleRoll: '/angulo-rotacao',
  framing: '/plano-composicao',
  film: '/pelicula',
  attitude: '/atitude',
  modelSex: '/modelo-sexo',
  modelEthnicity: '/modelo-etnia',
  modelHairColor: '/cabelo-cor',
  modelHairCut: '/cabelo-corte',
  modelHairLength: '/cabelo-comprimento',
  modelOutfitStyle: '/estilo-roupa',
  modelPose: '/pose',
};

const ROUTE_TO_NAV = new Map<string, NavSectionId>(
  Object.entries(NAV_ROUTES).map(([navId, path]) => [path, navId as NavSectionId])
);

export function getRouteForNav(id: NavSectionId): string {
  return NAV_ROUTES[id];
}

export function getNavFromPath(pathname: string): NavSectionId {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return ROUTE_TO_NAV.get(normalized) ?? 'produto';
}
