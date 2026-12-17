import { PICKER_FIELDS } from '../../core/catalog';
import type { NavSectionId } from '../../core/catalog';
import { isFieldSelected, isPickerFieldDisabled } from '../../hooks/usePromptDirector';
import type { PromptDirectorState } from '../../types/prompt';

interface SidebarNavProps {
  activeNav: NavSectionId;
  state: PromptDirectorState;
  historyCount: number;
  mobileOpen: boolean;
  onSelectNav: (id: NavSectionId) => void;
  onRandomizeDirection: () => void;
  onRandomizeModel: () => void;
  onClearAll: () => void;
}

export function SidebarNav({
  activeNav,
  state,
  historyCount,
  mobileOpen,
  onSelectNav,
  onRandomizeDirection,
  onRandomizeModel,
  onClearAll,
}: SidebarNavProps) {
  const directionFields = PICKER_FIELDS.filter((f) => f.section === 'direction');
  const modelFields = PICKER_FIELDS.filter((f) => f.section === 'model');

  const renderNavBtn = (
    id: NavSectionId,
    label: string,
    selected = false,
    muted = false
  ) => (
    <button
      key={id}
      type="button"
      className={`picker-field-btn${activeNav === id ? ' is-active' : ''}${muted ? ' is-muted' : ''}`}
      onClick={() => onSelectNav(id)}
    >
      <span>{label}</span>
      {selected ? <span className="picker-field-dot" title="Selecionado" /> : null}
    </button>
  );

  return (
    <aside
      className={`flow-sidebar${mobileOpen ? ' is-open' : ''}`}
      aria-label="Navegação de categorias"
    >
      <div className="flow-sidebar-actions">
        <button
          type="button"
          className="randomize-btn"
          title="Sortear direção"
          onClick={onRandomizeDirection}
        >
          <span>🎲 Direção</span>
        </button>
        <button
          type="button"
          className="randomize-btn"
          title="Sortear modelo"
          onClick={onRandomizeModel}
        >
          <span>🎲 Modelo</span>
        </button>
        <button
          type="button"
          className="secondary-btn flow-sidebar-clear"
          title="Voltar todos os parâmetros para Outro"
          onClick={onClearAll}
        >
          <span>Limpar Seleções</span>
        </button>
      </div>

      <nav>
        <div className="picker-sidebar-group">Início</div>
        {renderNavBtn('produto', 'Produto & Referências', state.productDescription.trim().length > 0)}
        {renderNavBtn('presets', 'Presets de Direção', state.activePreset !== null)}
        {renderNavBtn('historico', `Histórico (${historyCount})`, false)}

        <div className="picker-sidebar-group">Direção Fotográfica</div>
        {directionFields.map((f) =>
          renderNavBtn(
            f.key,
            f.label,
            isFieldSelected(state, f.key),
            isPickerFieldDisabled(state, f.key)
          )
        )}

        <div className="picker-sidebar-group">Aparência do Modelo</div>
        {modelFields.map((f) =>
          renderNavBtn(
            f.key,
            f.label,
            isFieldSelected(state, f.key),
            isPickerFieldDisabled(state, f.key)
          )
        )}
      </nav>
    </aside>
  );
}
