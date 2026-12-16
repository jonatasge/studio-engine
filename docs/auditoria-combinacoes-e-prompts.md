# Auditoria Exaustiva de Combinações e Tamanho de Prompts

> **Escopo analisado:** `src/core/catalog.ts`, `src/core/prompt-builder.ts` e `src/core/randomizer.ts`.  
> **Objetivo:** Eliminar contradições físicas/ópticas entre seletores, evitar duplicação de instruções e reduzir a verbosidade dos prompts para aumentar a taxa de obediência em modelos de imagem (especialmente Gemini / Nano Banana).

---

## 1. Resumo Executivo

Hoje um prompt gerado por `buildPrompt()` tem entre **280 e 390 palavras** (~1.900 a 2.600 caracteres) divididas em 4 blocos densos (`FidelityLock`, `SubjectBlock`, `DirectionBlock`, `AntiAiLock`).  
Além do tamanho excessivo (que dilui a atenção do modelo no meio do bloco `[DIREÇÃO]`), existem **contradições diretas** entre seletores que podem ser escolhidos juntos na UI ou sorteados pelo `randomizeBoldDirection()`.

---

## 2. Lista Completa do que Pode Dar Errado

### A. Contradições Críticas (Instruções Mutuamente Exclusivas)

1. **Abertura de diafragma conflitante (`Lente` × `Efeito de Câmera`)**
   - `LENS_OPTIONS` fixa abertura no texto da lente:
     - `35mm-editorial`: `"Lente 35mm em f/4"`
     - `50mm-anamorfica`: `"Lente 50mm anamórfica em f/2.8"`
     - `85mm-retrato`: `"Lente 85mm em f/5.6"`
     - `macro-detalhes`: `"Lente macro 100mm em f/8"`
   - `CAMERA_EFFECT_OPTIONS` também fixa abertura:
     - `profundidade-rasa`: `"Abertura extrema f/1.2–f/1.4"`
     - `profundidade-total`: `"Abertura fechada f/11–f/16"`
   - **Problema:** Escolher `85mm retrato` + `Profundidade Rasa (f/1.2)` gera `"Lente 85mm em f/5.6"` e logo abaixo `"Abertura extrema f/1.2–f/1.4"`.

2. **Iluminação hardcodada dentro do Cenário (`pedra-mineral` × `LIGHTING_OPTIONS`)**
   - `pedra-mineral` em `SCENARIO_OPTIONS` atualmente diz: `"iluminado por feixe diagonal de luz solar dura e sombras recortadas"`.
   - **Problema:** Se o usuário escolher `pedra-mineral` + `luz-mista-noturna`, `flash-direto`, `estudio-negative-fill` ou `contraluz-dramatica`, o cenário força *"luz solar dura"* enquanto a linha seguinte exige luz noturna, flash ou estúdio.

3. **Cenário interno fechado × Sol vertical de meio-dia (`elevador-inox` / `estudio-cru` × `sol-brutal`)**
   - `resolveScenarioForLighting()` só trata 4 pares (`asfalto-molhado-noite + sol-brutal`, `ceu-azul-chapado + luz-mista-noturna`, `interior-carro + sol-brutal`, `interior-carro + luz-mista-noturna`).
   - **Problema:** `elevador-inox` (cabine fechada de inox) e `estudio-cru` (estúdio fechado com sombrinha parabólica e V-flats) não têm resolução quando combinados com `sol-brutal` ("Sol direto vertical de meio-dia sem difusão").

4. **Composição Simétrica × Corte Assimétrico (`framing: 'simetrico'` × `attitude: 'enquadramento-assimetrico'`)**
   - `simetrico`: *"Composição rigorosamente simétrica com eixo central alinhado"*.
   - `enquadramento-assimetrico`: *"Enquadramento assimétrico ousado (rosto ou corpo parcialmente cortado pela borda)"*.
   - **Problema:** Contradição geométrica direta no modo `com-modelo` (inclusive possível no `randomizer.ts`).

5. **Olhar direto para a câmera × Vista de costas (`attitude: 'olhar-dominante'` × `angle: 'vista-costas'`)**
   - `olhar-dominante`: *"olhar direto para a lente"*.
   - `vista-costas`: *"Câmera posicionada atrás do sujeito em vista traseira/costas"*.
   - **Problema:** Força anatomia impossível (torção de pescoço) ou faz o modelo ignorar o ângulo traseiro.

6. **Perspectiva OTS (3ª pessoa) × POV (1ª pessoa) (`framing: 'sobre-ombro'` × `angle: 'ponto-de-vista-pov'`)**
   - `sobre-ombro` coloca a câmera atrás do ombro de um observador; `ponto-de-vista-pov` coloca a câmera nos olhos de quem interage com o produto. São pontos de vista incompatíveis.

---

### B. Contradições Médias (Briga de Escala, Tempo ou Estética)

7. **Lente Macro 100mm × Enquadramento amplo (`lens: 'macro-detalhes'` × `framing: 'plano-aberto' | 'corpo-inteiro' | 'sobre-ombro'`)**
   - `macro-detalhes` exige *"close-up fechado destacando costuras, escovado, gravações"*, enquanto `corpo-inteiro` exige *"cabeça aos pés"* e `plano-aberto` exige *"amplitude ao cenário"*.

8. **Longa Exposição com multidão × Cenários confinados (`cameraEffect: 'longa-exposicao-fluxo'` × `scenario: 'elevador-inox' | 'interior-carro' | 'estudio-cru'`)**
   - No modo `com-modelo`, `longa-exposicao-fluxo` pede *"transeuntes, carros e movimento ao redor viram rastros borrados"*, o que não existe dentro de um carro, cabine de elevador ou fundo infinito de estúdio.

9. **Flash + Arrasto (`shutter-drag-flash`) × Iluminações incompatíveis (`sol-brutal`, `chiaroscuro-lateral`, `estudio-negative-fill`)**
   - `shutter-drag-flash` injeta disparo de flash + luzes ambiente noturnas, conflitando com *"Sol direto vertical de meio-dia"* ou *"Feixe único lateral duro a 90°"*.

10. **Formato `ecommerce-still` × Modo `com-modelo`**
    - O `randomizer.ts` já impede essa dupla, mas a UI permite clicar manualmente em `E-commerce / Still` com `Com Modelo` ativo, misturando *"Packshot comercial técnico"* com modelo e atitude.

11. **Close-up × Vista de costas (`framing: 'close-up'` × `angle: 'vista-costas'`)**
    - No modo `com-modelo`, `close-up` diz *"Close-up fechado no rosto/detalhe"*, brigando com *"câmera atrás do sujeito"*.

12. **Película digital limpa × Trava Anti-IA (`film: 'medio-formato-cru'` × `antiAiLock: true`)**
    - `medio-formato-cru` pede *"Médio formato digital cru (Hasselblad 100MP), nitidez clínica"*, enquanto `buildAntiAiLock()` força *"grão orgânico"* em todas as combinações.

13. **Estúdio cru (com sombrinha parabólica visível) × Flash direto on-camera (`scenario: 'estudio-cru'` × `lighting: 'flash-direto'`)**
    - `estudio-cru` descreve explicitamente *"sombrinha parabólica suspensa"* (modificador grande/difuso), enquanto `flash-direto` pede *"Flash direto on-camera frontal... sombra dura colada atrás"*.

---

### C. Redundâncias e Bloat de Prompt (Prompts Longos que Diluem Atenção)

14. **Duplicação no Preset `cinema-35mm`**
    - O preset usa `framing: 'emoldurado'` (*"moldura de porta, janela, vidro"*) E `directivePt: 'obstrução sutil de primeiro plano (moldura de vidro/porta)...'`. A mesma instrução aparece duas vezes seguidas.

15. **Hardcode de abertura no Preset `ecommerce-packshot`**
    - `ecommerce-packshot` tem `cameraEffect: 'natural'` mas coloca `'abertura f/11 com nitidez total'` na `directivePt` — deveria usar `cameraEffect: 'profundidade-total'` e remover a redundância.

16. **`FidelityLock` excessivamente verboso (~80 palavras)**
    - Repete *"100% de fidelidade"*, *"Proibido suavizar..."*, *"Ignore completamente fundo..."* em frases longas antes mesmo de o modelo saber qual é o produto ou a cena.

17. **`AntiAiLock` repetindo regras de `Lighting`, `Film` e `FidelityLock`**
    - Repete *"contraste marcado"*, *"luz difusa chapada"* (já tratado em `LIGHTING_OPTIONS`) e *"grão orgânico"* (já tratado em `FILM_OPTIONS`).

18. **Modo `still` ainda imprimindo `attitude` nos presets**
    - Presets `still` (`ecommerce-packshot`, `escultura-mineral`, `flat-lay-grafico`) carregam `attitude: 'enquadramento-assimetrico'` internamente; não vaza para o texto em `still`, mas polui a comparação se o usuário alternar para `com-modelo` mantendo `simetrico`.

---

## 3. Propostas de Alteração

### Proposta 1 — Limpar responsabilidade única de cada catálogo (`src/core/catalog.ts`)
- **Remover abertura fixa de `LENS_OPTIONS`:** deixar apenas distância focal e caráter óptico (ex.: *"Lente 85mm telefoto, compressão limpa sem distorção de perspectiva"*). Injetar abertura padrão (`f/4`, `f/5.6`, `f/8`) apenas quando `cameraEffect === 'natural'`.
- **Remover iluminação de `SCENARIO_OPTIONS`:**
  - Em `pedra-mineral`, descrever apenas o material e geometria (*"Bloco cúbico de pedra mineral porosa bege-arenito com textura bruta lascada sobre superfície neutra"*), sem mencionar *"feixe diagonal de luz solar dura"*.
  - Em `estudio-cru`, manter o clima de estúdio cru/backstage sem forçar um tipo de luz conflitante quando `lighting === 'flash-direto'` ou `sol-brutal`.
- **Ajustar Presets:**
  - `cinema-35mm`: remover a repetição de *"moldura de vidro/porta"* de `directivePt`/`directiveEn` (já coberta por `framing: 'emoldurado'`), focando em atmosfera e ritmo cinematográfico.
  - `ecommerce-packshot`: trocar `cameraEffect: 'natural'` para `cameraEffect: 'profundidade-total'` e remover `'abertura f/11'` da `directivePt`/`directiveEn`.

### Proposta 2 — Expandir o Resolvedor Contextual (`src/core/prompt-builder.ts`)
Criar/expandir funções de resolução para eliminar contradições automaticamente no texto final:
1. **`resolveScenarioForLighting(scenario, lighting, isEn)`**:
   - `elevador-inox` + `sol-brutal` → *"Elevador panorâmico de aço inox e vidro recebendo sol direto vertical de meio-dia"*.
   - `estudio-cru` + `sol-brutal` → *"Estúdio cru com claraboia/janelão industrial deixando entrar sol direto vertical de meio-dia sem difusão"*.
   - `estudio-cru` + `luz-mista-noturna` → *"Set de estúdio cru à noite iluminado por tubos néon frios e tungstênio 3200K mistos"*.
   - `asfalto-molhado-noite` + `estudio-negative-fill` → *"Rua de asfalto escuro molhado à noite com iluminação recortada controlada e negative fill bloqueando luz dispersa"*.
2. **`resolveLensPrompt(lens, cameraEffect, isEn)`**:
   - Só adiciona `f/4`, `f/2.8`, `f/5.6` ou `f/8` quando `cameraEffect === 'natural'`.
   - Se `lens === 'macro-detalhes'` e `framing` for `plano-aberto` ou `corpo-inteiro`, suavizar para *"Lente 100mm de alta definição destacando textura e construção à distância"* (em vez de *"close-up fechado"*).
3. **`resolveCameraEffectPrompt(cameraEffect, scenario, mode, isEn)`**:
   - Se `cameraEffect === 'longa-exposicao-fluxo'` em `elevador-inox`, `interior-carro` ou `estudio-cru`, adaptar o movimento borrado para elementos coerentes (ex.: reflexos de luz/paisagem passando fora do vidro do carro, portas/painéis no saguão do elevador ou movimento fluido no fundo do estúdio) em vez de *"4–5 transeuntes"*.
   - Se `cameraEffect === 'shutter-drag-flash'` com `sol-brutal`, orientar como *"flash de preenchimento com leve arrasto de movimento"* sem pedir *"luzes noturnas"*.
4. **`resolveAttitudePrompt(attitude, angle, framing, isEn)`**:
   - Se `framing === 'simetrico'` e `attitude === 'enquadramento-assimetrico'`, priorizar o corte assimétrico ou anular a menção à borda cortada para não brigar com o eixo central.
   - Se `angle === 'vista-costas'` e `attitude === 'olhar-dominante'`, adaptar para *"postura dominante de costas com leve perfil de três quartos impondo presença"*.

### Proposta 3 — Guardas no Randomizer e Avisos Suaves na UI (`src/core/randomizer.ts` e `src/ui/app.ts`)
- No `randomizer.ts`, impedir sorteio de pares fisicamente absurdos:
  - `framing === 'simetrico'` não deve sortear `attitude === 'enquadramento-assimetrico'`.
  - `angle === 'vista-costas'` não deve sortear `attitude === 'olhar-dominante'` nem `framing === 'close-up'` (em `com-modelo`).
  - `angle === 'ponto-de-vista-pov'` não deve sortear `framing === 'sobre-ombro'`.
  - `lens === 'macro-detalhes'` não deve sortear `framing === 'corpo-inteiro'` ou `'plano-aberto'`.
  - `cameraEffect === 'shutter-drag-flash'` não deve sortear `lighting === 'sol-brutal'`.
- Na UI (`app.ts`), permitir seleção livre do usuário, mas exibir um **aviso sutil (badge/hint)** no rodapé do preview quando houver combinação conflitante (ex.: *"E-commerce/Still com Modelo"* ou *"Macro 100mm com Corpo Inteiro"*).

### Proposta 4 — Enxugar o Prompt Final em ~45% (`src/core/prompt-builder.ts`)
Meta: reduzir de **280–390 palavras** para **140–190 palavras**, mantendo toda a precisão técnica:
1. **Compactar `buildFidelityLock()`** de ~80 palavras para ~35–40 palavras diretas e imperativas (sem repetir a mesma proibição com sinônimos).
2. **Enxugar `buildAntiAiLock()`** de ~40 palavras para ~20–25 palavras, **omitindo** *"grão orgânico"* quando `film === 'medio-formato-cru'` e **omitindo** regras de luz já especificadas em `LIGHTING_OPTIONS`.
3. **Remover texto redundante entre linhas** (ex.: `mode` + `grounding` + `format` que repetem *"com modelo humano"* e *"produto em foco"* três vezes no mesmo prompt).

---

## 4. Próximos Passos Sugeridos

1. Aprovar quais propostas aplicar primeiro (recomendado: **Proposta 1 + Proposta 2 + Proposta 4** em um único PR, e **Proposta 3** em seguida).
2. Atualizar os testes unitários em `tests/prompt-builder.test.ts` e `tests/randomizer.test.ts` para validar as novas regras de compatibilidade e o teto de tamanho do prompt.
