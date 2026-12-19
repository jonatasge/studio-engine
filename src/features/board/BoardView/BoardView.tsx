import { useMemo } from 'react';
import type { NavSectionId } from '../../../core/catalog';
import { Button } from '../../../shared/components/atoms/Button/Button';
import { TrashIcon } from '../../../shared/components/atoms/TrashIcon/TrashIcon';
import type { CustomFieldKey, PromptDirectorState } from '../../../types/prompt';
import { BoardAddCard } from '../BoardAddCard/BoardAddCard';
import { BoardCard } from '../BoardCard/BoardCard';
import { buildBoardSections, getAddTargetNavForCategory } from '../board-items';
import styles from './BoardView.module.css';

interface BoardViewProps {
  state: PromptDirectorState;
  onAddCategory: (navId: NavSectionId) => void;
  onSwapField: (key: CustomFieldKey) => void;
  onRemoveField: (key: CustomFieldKey, value?: string) => void;
  onOpenNav: (navId: NavSectionId) => void;
  onRandomizeDirection: () => void;
  onRandomizeModel: () => void;
  onClearAll: () => void;
}

export function BoardView({
  state,
  onAddCategory,
  onSwapField,
  onRemoveField,
  onOpenNav,
  onRandomizeDirection,
  onRandomizeModel,
  onClearAll,
}: BoardViewProps) {
  const { sections, totalCount } = useMemo(() => buildBoardSections(state), [state]);

  return (
    <main className={styles['board-view']} aria-label="Quadro de Direção" data-testid="board-view">
      <div className={styles['board-view__inner']}>
        <div className={styles['board-view__toolbar']}>
          <div className={styles['board-view__intro']}>
            <span className={styles['board-view__kicker']}>Quadro de Direção</span>
            <p className={styles['board-view__subtitle']}>
              {totalCount === 0
                ? 'Nenhum parâmetro fixado — adicione cards abaixo ou use um preset.'
                : 'Revise os parâmetros ativos em galeria, troque ou adicione novas referências.'}
            </p>
          </div>

          <div className={styles['board-view__actions']}>
            <Button size="sm" onClick={() => onOpenNav('produto')}>
              Ajustes
            </Button>
            <Button size="sm" onClick={() => onOpenNav('presets')}>
              Presets de Direção
            </Button>
            <Button size="sm" onClick={() => onOpenNav('historico')}>
              Histórico
            </Button>
            <Button size="sm" title="Sortear direção" onClick={onRandomizeDirection}>
              🎲 Direção
            </Button>
            <Button size="sm" title="Sortear modelo" onClick={onRandomizeModel}>
              🎲 Modelo
            </Button>
            {totalCount > 0 ? (
              <Button size="sm" title="Limpar todos os parâmetros" onClick={onClearAll}>
                <TrashIcon />
                <span>Limpar tudo</span>
              </Button>
            ) : null}
          </div>
        </div>

        <div className={styles['board-view__sections']}>
          {sections.map(({ category, items }) => {
            const isEmpty = items.length === 0;
            const targetNav = getAddTargetNavForCategory(category);

            return (
              <section
                key={category.id}
                className={styles['board-view__section']}
                aria-labelledby={`board-cat-${category.id}`}
                data-testid={`board-section-${category.id}`}
              >
                <div className={styles['board-view__section-header']}>
                  <div>
                    <h2
                      id={`board-cat-${category.id}`}
                      className={styles['board-view__section-title']}
                    >
                      {category.label}
                    </h2>
                    <p className={styles['board-view__section-desc']}>{category.description}</p>
                  </div>
                  <span className={styles['board-view__section-count']}>
                    {items.length} {items.length === 1 ? 'ativo' : 'ativos'}
                  </span>
                </div>

                <div className={styles['board-view__grid']}>
                  {items.map((item) => (
                    <BoardCard
                      key={item.id}
                      item={item}
                      onSwap={() => onSwapField(item.key)}
                      onRemove={() => onRemoveField(item.key, item.value)}
                    />
                  ))}
                  <BoardAddCard
                    categoryLabel={category.label}
                    isEmptySection={isEmpty}
                    onAdd={() => onAddCategory(targetNav)}
                  />
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
