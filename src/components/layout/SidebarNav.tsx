import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { SIDEBAR_PICKER_GROUPS } from '../../core/catalog';
import type { NavSectionId } from '../../core/catalog';
import { getRouteForNav } from '../../core/routes';
import { isFieldSelected, isPickerFieldDisabled } from '../../hooks/usePromptDirector';
import type { ModelSubjectType, PromptDirectorState } from '../../types/prompt';

interface SidebarNavProps {
  state: PromptDirectorState;
  historyCount: number;
  mobileOpen: boolean;
  onNavigate?: () => void;
  onModelSubjectTypeChange: (type: ModelSubjectType) => void;
}

function renderNavIcon(id: NavSectionId): ReactNode {
  let paths: ReactNode;
  switch (id) {
    case 'produto':
      paths = (
        <>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </>
      );
      break;
    case 'presets':
      paths = (
        <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
      );
      break;
    case 'historico':
      paths = (
        <>
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15.5 14" />
        </>
      );
      break;
    case 'format':
      paths = <rect x="3" y="5" width="18" height="14" rx="2" />;
      break;
    case 'mode':
      paths = (
        <>
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
          <circle cx="12" cy="13" r="3" />
        </>
      );
      break;
    case 'scenario':
      paths = (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </>
      );
      break;
    case 'lighting':
      paths = (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </>
      );
      break;
    case 'lens':
      paths = (
        <>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v5" />
          <path d="M12 16v5" />
        </>
      );
      break;
    case 'cameraEffect':
      paths = (
        <>
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      );
      break;
    case 'angle':
    case 'angleVertical':
    case 'angleHorizontal':
    case 'angleRoll':
      paths = (
        <>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8" />
          <path d="M12 12 3.3 7" />
          <path d="M12 12l8.7-5" />
          <path d="M12 12v10" />
        </>
      );
      break;
    case 'framing':
      paths = (
        <>
          <path d="M4 8V4h4" />
          <path d="M20 8V4h-4" />
          <path d="M4 16v4h4" />
          <path d="M20 16v4h-4" />
        </>
      );
      break;
    case 'film':
      paths = (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M7 4v16" />
          <path d="M17 4v16" />
        </>
      );
      break;
    case 'attitude':
      paths = <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />;
      break;
    case 'modelOutfitStyle':
      paths = (
        <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
      );
      break;
    default:
      paths = (
        <>
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </>
      );
      break;
  }

  return (
    <svg
      className="picker-field-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths}
    </svg>
  );
}

export function SidebarNav({
  state,
  historyCount,
  mobileOpen,
  onNavigate,
  onModelSubjectTypeChange,
}: SidebarNavProps) {
  const directionGroups = SIDEBAR_PICKER_GROUPS.filter((g) => g.section === 'direction');
  const modelSection = state.modelSubjectType === 'animal' ? 'animal' : 'model';
  const modelGroups = SIDEBAR_PICKER_GROUPS.filter((g) => g.section === modelSection);

  const renderNavLink = (
    id: NavSectionId,
    label: string,
    selected = false,
    muted = false
  ) => (
    <NavLink
      key={id}
      to={getRouteForNav(id)}
      className={({ isActive }) =>
        `picker-field-btn${isActive ? ' is-active' : ''}${muted ? ' is-muted' : ''}`
      }
      onClick={onNavigate}
    >
      <span className="picker-field-label">
        {renderNavIcon(id)}
        <span>{label}</span>
      </span>
      {selected ? <span className="picker-field-dot" title="Selecionado" /> : null}
    </NavLink>
  );

  return (
    <aside
      className={`flow-sidebar${mobileOpen ? ' is-open' : ''}`}
      aria-label="Navegação de categorias"
    >
      <nav>
        <div className="picker-sidebar-group">Início</div>
        {renderNavLink('produto', 'Ajustes', state.productDescription.trim().length > 0)}
        {renderNavLink('presets', 'Presets de Direção', state.activePreset !== null)}
        {renderNavLink('historico', `Histórico (${historyCount})`, false)}

        <div className="picker-sidebar-group">Direção Fotográfica</div>
        {directionGroups.map((g) =>
          renderNavLink(
            g.id,
            g.label,
            g.fieldKeys.some((k) => isFieldSelected(state, k)),
            g.fieldKeys.every((k) => isPickerFieldDisabled(state, k))
          )
        )}

        <div className="picker-sidebar-group">Aparência do Modelo</div>
        <div
          className="lang-switch"
          role="group"
          aria-label="Tipo de modelo"
          style={{ margin: '0.25rem 0 0.5rem', width: '100%' }}
        >
          <button
            type="button"
            className={`lang-btn${state.modelSubjectType === 'pessoa' ? ' is-active' : ''}`}
            style={{ flex: 1 }}
            onClick={() => onModelSubjectTypeChange('pessoa')}
          >
            Pessoa
          </button>
          <button
            type="button"
            className={`lang-btn${state.modelSubjectType === 'animal' ? ' is-active' : ''}`}
            style={{ flex: 1 }}
            onClick={() => onModelSubjectTypeChange('animal')}
          >
            Animal
          </button>
        </div>
        {modelGroups.map((g) =>
          renderNavLink(
            g.id,
            g.label,
            g.fieldKeys.some((k) => isFieldSelected(state, k)),
            g.fieldKeys.every((k) => isPickerFieldDisabled(state, k))
          )
        )}
      </nav>
    </aside>
  );
}
