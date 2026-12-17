---
name: add-catalog-option
description: >-
  Use this skill when adding new photography direction options, model options,
  animal options, or presets to the Studio Engine catalog so types, PT/EN prompts,
  compatibility rules, and tests stay synchronized.
---

# Adicionar Nova Opção ao Catálogo

Siga este checklist em ordem para evitar dessincronização entre catálogo, prompts, compatibilidade e testes:

1. **Tipos (`src/types/prompt.ts`):**
   - Adicione o novo ID literal ao union type correspondente (`ScenarioId`, `LightingId`, `ModelPoseId`, etc.).

2. **Catálogo (`src/core/catalog/direction-options.ts` ou `model-options.ts`):**
   - Registre `{ id, label, shortLabel?, imageUrl }` mantendo o padrão de path `./options/...` (arquivo correspondente em `public/options/...`).

3. **Textos PT e EN (`src/core/prompts/pt.ts` e `src/core/prompts/en.ts`):**
   - Adicione a descrição técnica em `options.<campo>[id]` nos dois idiomas.
   - Se a frase citar `"produto"` / `"product"`, adicione também uma versão agnóstica em `noProductOverrides.<campo>[id]` para quando `includeProduct === false`.
   - Se tiver comportamento diferente em modo `still`, adicione em `stillOverrides.<campo>[id]`.

4. **Regras de Compatibilidade (`src/core/compatibility.ts`):**
   - Avalie se a nova opção conflita fisicamente/opticamente com algum cenário, iluminação, lente, efeito, ângulo, corte de cabelo ou pose.
   - Adicione a regra nos predicados (`is*Allowed`) e em `evaluateStateConflicts`.

5. **Persistência (`src/services/storage.ts`):**
   - Confirme se a lista usada na validação de `loadDraftState` já inclui o novo ID.

6. **Verificação:**
   - Rode `npm run typecheck && npm test` (o fuzzing em `tests/compatibility.test.ts` garante que o randomizer continua com 0 conflitos e 0 vazamentos de "produto").
