# STUDIO ENGINE — Guia para Agentes

Aplicação React + TypeScript para construção, sorteio coerente e histórico local de prompts fotográficos comerciais, editoriais e cinematográficos (com ou sem produto, modelo pessoa ou animal).

---

## 1. Stack & Comandos

- **Stack:** React 19, TypeScript (`strict`), Vite 6, React Router 7, Vitest + Testing Library, Playwright.
- **Comandos principais** (executar na raiz do repositório):
  - `npm run dev` — servidor de desenvolvimento
  - `npm run typecheck` — checagem de tipos (`tsc --noEmit`)
  - `npm run lint` — verificação ESLint (`eslint .`)
  - `npm run format` — formatação Prettier (`prettier --write .`)
  - `npm test` — testes unitários e de fuzzing (`vitest run`)
  - `npm run build` — `tsc --noEmit && vite build`
  - `npm run test:e2e` — testes de interface Playwright (`playwright test`)

---

## 2. Arquitetura por Responsabilidade

- **`src/types/prompt.ts`** — Contratos, union types e `PromptDirectorState`.
- **`src/core/catalog/`** — Dados puros de opções, presets, campos e defaults:
  - `direction-options.ts`, `model-options.ts`, `presets.ts`, `picker-fields.ts`, `defaults.ts`, `models.ts`.
- **`src/core/prompts/`** — Textos dos prompts separados por idioma (`pt.ts`, `en.ts`, `types.ts`, `index.ts`):
  - Inclui `stillOverrides` (adaptações de modo still) e `noProductOverrides` (adaptações quando `includeProduct === false`).
- **`src/core/compatibility.ts`** — Fonte única da verdade para regras físicas, ópticas e de modelo (consumida por `randomizer.ts` e `prompt-builder.ts`).
- **`src/core/prompt-builder.ts`** — Montagem determinística do prompt (`buildPrompt`, `buildDirectionSummary`, `detectCombinationConflicts`).
- **`src/core/randomizer.ts`** — Sorteio de direção e aparência (`randomizeBoldDirection`, `randomizeModelAppearance`) sem gerar combinações contraditórias.
- **`src/core/routes.ts`** — Mapeamento de rotas em inglês (`NAV_ROUTES`) e redirecionamentos legados (`LEGACY_ROUTE_REDIRECTS`).
- **`src/services/storage.ts`** — Persistência defensiva em `localStorage` (rascunho e histórico com fallback seguro).
- **`src/shared/`** — Primitivas reutilizáveis globais organizadas em **Atomic Design** (`1 componente por pasta/arquivo` com CSS colocalizado):
  - `components/atoms/` — `Button`, `Checkbox`, `FieldTitle`, `Input`, `SaveIcon`, `TextArea`, `TrashIcon`.
  - `components/molecules/` — `CardGrid`, `ChipGroup`, `CopyButton`, `FieldGroup`, `OptionCard`, `SegmentedSwitch`, `SwitchControl`, `ToggleField`, `ZoomControls`.
  - `components/organisms/` — `Modal`, `OptionGrid`, `Panel`, `PanelHeader`, `PanelSection`, `ZoomableSurface`.
  - `hooks/` — `useClipboard.ts`, `usePanZoom.ts`.
  - `styles/` — `tokens.css`, `base.css`, `main.css`.
- **`src/features/`** — Feature modules organizados por contexto (`.tsx`, `.css` e hooks específicos juntos):
  - `layout/` (`AppHeader`, `FlowWorkspace`, `MobileDrawerBackdrop`, `SidebarNav`)
  - `settings/` (`ProductPanel`, `AspectRatioIcon`)
  - `presets/` (`PresetsPanel`, `PresetZoomModal`)
  - `history/` (`HistoryPanel`, `HistoryDetailModal`, `useHistory`)
  - `picker/` (`FieldPickerPanel`, `FieldSection`, `OptionCompareModal`)
  - `preview/` (`PreviewPanel` + `PreviewPanel.css`)
  - `director/` (`usePromptDirector`)

---

## 3. Padrões & Convenções Obrigatórias

### Separação de Camadas

- **`src/core/` é 100% puro:** nunca importe React, hooks, `window`, `document` ou APIs de DOM dentro de `src/core/`.
- **Textos de prompt centralizados:** nunca escreva textos de prompt PT/EN dentro de componentes ou diretamente em `prompt-builder.ts`. Toda string de saída deve viver em `src/core/prompts/pt.ts` e `src/core/prompts/en.ts` respeitando a interface `PromptLocale`.
- **Sem vazamento de "produto":** se uma descrição em `options` mencionar `"produto"` / `"product"`, adicione a versão agnóstica correspondente em `noProductOverrides` (PT e EN).

### Compatibilidade & Randomização

- Nunca duplique regras de conflito entre `randomizer.ts` e `prompt-builder.ts`. Toda restrição física/óptica/de modelo deve ser definida em `src/core/compatibility.ts`.
- O randomizer deve sempre produzir estados com `detectCombinationConflicts(state).warnings.length === 0` (garantido por fuzzing em `tests/compatibility.test.ts`).

### UI, Componentização & CSS

- **Reutilize componentes comuns & Atomic Design (1 componente por pasta/arquivo):** reutilize os átomos, moléculas e organismos em `src/shared/components/{atoms,molecules,organisms}/`. Mantenha estritamente **1 componente React por arquivo `.tsx`**, cada um dentro de sua própria pasta (`NomeDoComponente/NomeDoComponente.tsx` e `NomeDoComponente.css` quando houver estilos próprios).
- **Sem estilos inline:** nunca use `style={{ ... }}` em JSX/TSX; todo estilo deve viver em arquivos `.css` (colocalizados na pasta da feature ou em `src/shared/styles/`).
- **Seções padronizadas:** em páginas com múltiplos blocos, use `<section className="panel-section">` de forma uniforme.
- **Painéis multi-campo:** `FieldPickerPanel` suporta múltiplos `configs` na mesma rota (usado em `/angle`, `/model-profile` e `/hair`).
- **Opção `Outro`:** ao digitar ou apagar o texto personalizado de `Outro`, `explicitOutros` deve preservar a chave para não desselecionar a opção automaticamente.
- **CSS:** mantenha tokens/variáveis existentes (`--max-page-width: 1640px`, etc.) e layout responsivo com flexbox sem larguras fixas quebrando linhas parciais de cards.
- **Rotas:** todas as rotas principais ficam em inglês (`/settings`, `/presets`, `/history`, `/angle`, `/hair`, etc.). Se alterar ou agrupar rotas, mantenha entradas em `LEGACY_ROUTE_REDIRECTS`.

### Testes & Verificação

Antes de considerar qualquer tarefa concluída (e antes de commitar):

1. Rode Prettier e ESLint nos arquivos alterados (ou `npm run format:check` e `npm run lint`).
2. `npm run typecheck` deve passar sem erros.
3. `npm test` deve passar 100% (`tests/compatibility.test.ts` valida 1.000+ rolagens aleatórias sem conflitos e sem vazamento de "produto").
4. `npm run build` deve gerar o bundle sem erros.
5. Para mudanças de UI, rotas ou fluxos interativos, `npm run test:e2e` deve passar 100% e ser atualizado caso novos rótulos/rotas sejam introduzidos.

### Git

- **Mensagens de commit:** utilize Conventional Commits sempre em **inglês** no formato `<type>: <descrição curta em inglês>` (ex.: `feat: add output aspect ratio selector`, `fix: preserve Outro selection when input is cleared`, `refactor: group angle and hair routes`, `docs: update AGENTS.md`).
- **Nomes de branches:** sempre em **inglês**, utilizando o padrão `<type>/<english-kebab-case-slug>` (ex.: `feat/animal-model-mode`, `fix/outro-clear-bug`, `refactor/grouped-navigation`, `chore/cleanup-obsolete-docs`).
- Nunca commite se `typecheck`, `test` ou `build` estiverem falhando.
- **Commit e push apenas na mudança de contexto (com confirmação):** não faça commit a cada pequeno ajuste dentro do mesmo assunto. Quando o usuário mudar de contexto/assunto entre pedidos (por exemplo, estava pedindo ajustes visuais em uma tela e passa a pedir uma nova funcionalidade em outra área), finalize e valide as alterações do contexto anterior e **peça confirmação ao usuário antes de executar `commit` e `push`**, a menos que ele já tenha pedido explicitamente para commitar.
