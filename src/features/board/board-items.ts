import {
  ALL_PICKER_FIELDS,
  BOARD_CATEGORIES,
  OPTION_PLACEHOLDER_IMAGE,
  getBoardCategoryForField,
} from '../../core/catalog';
import type { BoardCategoryConfig, BoardCategoryId, NavSectionId } from '../../core/catalog';
import { detectCombinationConflicts } from '../../core/prompt-builder';
import type { CustomFieldKey, PromptDirectorState } from '../../types/prompt';
import { isFieldSelected } from '../director/usePromptDirector';

export interface BoardItem {
  id: string;
  key: CustomFieldKey;
  value?: string;
  fieldLabel: string;
  label: string;
  imageUrl: string;
  isConflict: boolean;
}

export interface BoardSectionData {
  category: BoardCategoryConfig;
  items: BoardItem[];
}

function buildFieldItems(
  state: PromptDirectorState,
  conflictingFields: ReadonlySet<CustomFieldKey>
): BoardItem[] {
  const items: BoardItem[] = [];

  for (const field of ALL_PICKER_FIELDS) {
    if (!isFieldSelected(state, field.key)) continue;

    const isConflict = conflictingFields.has(field.key);
    const customText = (state.customValues[field.key] ?? '').trim();

    if (field.isMultiSelect) {
      const values = state[field.key] as readonly string[];
      for (const val of values) {
        const opt = field.options.find((o) => o.id === val) ?? field.options[0]!;
        const label =
          val === 'outro' ? customText || `${field.label}: Outro` : (opt.shortLabel ?? opt.label);
        items.push({
          id: `${field.key}:${val}`,
          key: field.key,
          value: val,
          fieldLabel: field.label,
          label,
          imageUrl: opt.imageUrl ?? OPTION_PLACEHOLDER_IMAGE,
          isConflict,
        });
      }
      continue;
    }

    const val = state[field.key] as string;
    const opt = field.options.find((o) => o.id === val) ?? field.options[0]!;
    const label =
      val === 'outro' ? customText || `${field.label}: Outro` : (opt.shortLabel ?? opt.label);

    items.push({
      id: field.key,
      key: field.key,
      fieldLabel: field.label,
      label,
      imageUrl: opt.imageUrl ?? OPTION_PLACEHOLDER_IMAGE,
      isConflict,
    });
  }

  return items;
}

/**
 * Counts active selected parameter cards on the Direction Board.
 */
export function countSelectedBoardItems(state: PromptDirectorState): number {
  const { conflictingFields } = detectCombinationConflicts(state);
  return buildFieldItems(state, conflictingFields).length;
}

/**
 * Groups selected parameters into Board sections ('Modelo', 'Cena & Atmosfera', 'Câmera & Luz', and 'Outros / Direção' when needed).
 */
export function buildBoardSections(state: PromptDirectorState): {
  sections: BoardSectionData[];
  totalCount: number;
} {
  const { conflictingFields } = detectCombinationConflicts(state);
  const allItems = buildFieldItems(state, conflictingFields);

  const grouped = new Map<BoardCategoryId, BoardItem[]>(
    BOARD_CATEGORIES.map((category) => [category.id, []])
  );

  for (const item of allItems) {
    const categoryId = getBoardCategoryForField(item.key);
    grouped.get(categoryId)?.push(item);
  }

  const sections: BoardSectionData[] = [];
  for (const category of BOARD_CATEGORIES) {
    const items = grouped.get(category.id) ?? [];
    if (category.id === 'other' && items.length === 0) continue;
    sections.push({ category, items });
  }

  return { sections, totalCount: allItems.length };
}

export function getAddTargetNavForCategory(category: BoardCategoryConfig): NavSectionId {
  return category.defaultNavId;
}
