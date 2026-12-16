# Prompts Pendentes — Miniaturas Comparativas do Passo 3 (33 imagens)

## Como usar no Gemini

1. Em cada geração (ou numa mesma conversa), **anexe a imagem base**: `public/base.jpeg`.
2. Copie o prompt de cada item abaixo e gere em proporção **1:1 (quadrada)**.
3. Salve cada imagem gerada exatamente no caminho indicado no título do item (`public/options/<grupo>/<id>.jpg`).
4. Depois de salvar os arquivos, avise para otimizar (`720px`) e ativar os caminhos em `src/core/catalog.ts`.

### Status atual (7/40 prontas e aprovadas)
- **Formato (5/5)**: `campanha`, `editorial`, `lookbook`, `lifestyle`, `ecommerce-still`
- **Modo (2/2)**: `com-modelo`, `still`
- **Cenário (0/7 — todos os 7 abaixo para gerar/regerar com integração real de luz, pose e perspectiva)**

---

## 1. Cenário (7 imagens — gerar/regerar com integração física real)

> **Importante:** Todos os prompts de cenário abaixo instruem o Gemini a **refotografar o mesmo homem e figurino dentro do novo local** (recalculando pose natural, perspectiva, iluminação, sombras e reflexos nos óculos) em vez de recortar e colar sobre outro fundo.

### 1.1 Interior / vidro de carro *(regerar)*
**Salvar em:** `public/options/scenario/interior-carro.jpg`

```text
Gere uma nova fotografia 1:1 quadrada realista usando a imagem anexada apenas como referência de identidade do homem (mesmo rosto, cabelo, óculos redondos tartaruga, blazer azul-marinho de linho texturizado, camisa branca e relógio de aço). NÃO recorte nem cole a pose ou a luz original. Refotografe-o naturalmente sentado no banco de couro escuro no interior de um carro, com postura relaxada e braço apoiado perto da porta, clicado pelo lado de fora através do vidro lateral parcialmente aberto. Recalcule totalmente a iluminação da cabine (meia-luz natural vinda da janela), sombras reais no interior, reflexos sutis da rua no vidro sobrepondo parcialmente a cena e reflexos coerentes nas lentes dos óculos. Sem textos, logos ou marcas d'água.
```

### 1.2 Céu azul chapado *(regerar)*
**Salvar em:** `public/options/scenario/ceu-azul-chapado.jpg`

```text
Gere uma nova fotografia 1:1 quadrada realista usando a imagem anexada apenas como referência de identidade do homem (mesmo rosto, cabelo, óculos redondos tartaruga, blazer azul-marinho de linho texturizado, camisa branca e relógio de aço). NÃO recorte nem cole a pose ou a iluminação original de escritório. Refotografe-o ao ar livre em ângulo levemente de baixo para cima de modo que o fundo seja preenchido inteiramente por céu azul cobalto limpo sem nuvens (plano gráfico puro). Recalcule totalmente a luz solar externa real incidindo no rosto, ombros e linho do blazer, com leve brisa natural no cabelo e reflexo sutil do céu azul nas lentes dos óculos. Sem textos, logos ou marcas d'água.
```

### 1.3 Elevador / superfície de inox *(regerar)*
**Salvar em:** `public/options/scenario/elevador-inox.jpg`

```text
Gere uma nova fotografia 1:1 quadrada realista usando a imagem anexada apenas como referência de identidade do homem (mesmo rosto, cabelo, óculos redondos tartaruga, blazer azul-marinho de linho texturizado, camisa branca e relógio de aço). NÃO recorte nem cole a pose ou a luz original. Refotografe-o de pé dentro de uma cabine fechada de elevador revestida em aço inox escovado com micro-arranhões reais e reflexos metálicos suaves. Ajuste naturalmente a postura e a distância de câmera para um espaço confinado e recalcule integralmente a iluminação vinda do teto da cabine (luz fria superior criando sombras reais sob o queixo/sobrancelhas e reflexo suave do sujeito no painel de inox atrás dele). Sem textos, logos ou marcas d'água.
```

### 1.4 Asfalto molhado à noite *(regerar)*
**Salvar em:** `public/options/scenario/asfalto-molhado-noite.jpg`

```text
Gere uma nova fotografia 1:1 quadrada realista usando a imagem anexada apenas como referência de identidade do homem (mesmo rosto, cabelo, óculos redondos tartaruga, blazer azul-marinho de linho texturizado, camisa branca e relógio de aço). NÃO recorte nem cole a pose ou a luz diurna original. Refotografe-o ao ar livre em plano médio/americano numa rua urbana de asfalto escuro recém-molhado à noite, com pavimento granulado e poças espelhando luzes distantes da cidade. Recalcule completamente a iluminação noturna realista vinda de postes e vitrines da rua modelando o rosto e o blazer, com contraste noturno natural e reflexos sutis de luzes urbanas nos óculos. Sem textos, logos ou marcas d'água.
```

### 1.5 Fachada brutalista / vidro *(regerar)*
**Salvar em:** `public/options/scenario/fachada-brutalista.jpg`

```text
Gere uma nova fotografia 1:1 quadrada realista usando a imagem anexada apenas como referência de identidade do homem (mesmo rosto, cabelo, óculos redondos tartaruga, blazer azul-marinho de linho texturizado, camisa branca e relógio de aço). NÃO recorte nem cole a pose ou a luz original. Refotografe-o ao ar livre em plano médio diante de uma fachada arquitetônica brutalista monumental de concreto aparente ripado e vidro estrutural escuro com linhas ortogonais rígidas. Ajuste postura natural de quem está parado no espaço externo e recalcule integralmente a luz natural externa coerente sobre o concreto, o rosto, os óculos e o tecido do blazer, com sombras arquitetônicas consistentes. Sem textos, logos ou marcas d'água.
```

### 1.6 Pedra / superfície mineral
**Salvar em:** `public/options/scenario/pedra-mineral.jpg`

```text
Gere uma nova fotografia 1:1 quadrada realista usando a imagem anexada apenas como referência de identidade do homem (mesmo rosto, cabelo, óculos redondos tartaruga, blazer azul-marinho de linho texturizado, camisa branca e relógio de aço). NÃO recorte nem cole a pose ou a luz original. Refotografe-o ao ar livre junto a um paredão/bloco monolítico de basalto cinza-escuro poroso com arestas lascadas naturais e grão mineral tátil. Ajuste postura e perspectiva de câmera de forma orgânica ao local e recalcule integralmente a luz natural direcional esculpindo ao mesmo tempo o relevo da pedra mineral, o rosto e a textura do blazer com sombras coerentes. Sem textos, logos ou marcas d'água.
```

### 1.7 Estúdio cru
**Salvar em:** `public/options/scenario/estudio-cru.jpg`

```text
Gere uma nova fotografia 1:1 quadrada realista usando a imagem anexada apenas como referência de identidade do homem (mesmo rosto, cabelo, óculos redondos tartaruga, blazer azul-marinho de linho texturizado, camisa branca e relógio de aço). NÃO recorte nem cole a iluminação de janela original. Refotografe-o em um estúdio fotográfico cru diante de um fundo infinito de papel cinza neutro fosco com textura sutil, sem objetos decorativos. Ajuste postura natural de estúdio e recalcule integralmente a luz direcional limpa de estúdio projetando sombra suave real no fundo cinza atrás dele e reflexos limpos nos óculos. Sem textos, logos ou marcas d'água.
```

---

## 2. Iluminação (6 imagens)

### 2.1 Flash direto on-camera
**Salvar em:** `public/options/lighting/flash-direto.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, pose, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a iluminação para: flash direto on-camera frontal de curta distância, queda brusca de luz escurecendo o fundo, sombra dura colada atrás do sujeito e reflexo especular seco na pele e nos óculos. Sem textos, logos ou marcas d'água.
```

### 2.2 Sol brutal de meio-dia
**Salvar em:** `public/options/lighting/sol-brutal.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, pose, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a iluminação para: sol direto vertical brutal de meio-dia atravessando o vidro sem difusão nem rebatedor, criando sombras pretas recortadas a navalha no rosto/blazer e altas luzes secas de alto contraste. Sem textos, logos ou marcas d'água.
```

### 2.3 Luz mista noturna (néon/tungstênio)
**Salvar em:** `public/options/lighting/luz-mista-noturna.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, pose, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro, agora à noite). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a iluminação para: luz ambiente noturna mista combinando tungstênio 3200K quente incidindo de um lado do rosto e ciano/néon urbano frio nas sombras e luzes da cidade lá fora. Sem textos, logos ou marcas d'água.
```

### 2.4 Chiaroscuro lateral duro
**Salvar em:** `public/options/lighting/chiaroscuro-lateral.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, pose, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a iluminação para: feixe único lateral duro a 90° esculpindo volume do rosto e textura do linho, com o lado oposto do rosto e fundo mergulhados em sombra densa 4:1 (chiaroscuro). Sem textos, logos ou marcas d'água.
```

### 2.5 Estúdio com Negative Fill
**Salvar em:** `public/options/lighting/estudio-negative-fill.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, pose, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a iluminação para: luz principal controlada em 45° bloqueada por bandeiras pretas laterais (negative fill), criando contornos escuros definidos na mandíbula e ombros, contraste limpo e controlado de materiais e zero luz lavada. Sem textos, logos ou marcas d'água.
```

### 2.6 Contraluz dramática
**Salvar em:** `public/options/lighting/contraluz-dramatica.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, pose, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a iluminação para: contraluz forte vindo por trás da janela desenhando recorte brilhante no cabelo, ombros e borda dos óculos, mantendo a frente do rosto em sombra legível por rebote mínimo e flare óptico contido. Sem textos, logos ou marcas d'água.
```

---

## 3. Lente / Óptica (5 imagens)

### 3.1 24mm / 28mm próxima (distorção crua)
**Salvar em:** `public/options/lens/24-28mm-proxima.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a óptica/lente para: lente grande-angular 28mm posicionada muito próxima ao sujeito, leve distorção de perspectiva grande-angular, presença frontal imediata e linhas arquitetônicas da janela expandindo-se ao fundo. Sem textos, logos ou marcas d'água.
```

### 3.2 35mm editorial
**Salvar em:** `public/options/lens/35mm-editorial.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a óptica/lente para: lente 35mm em f/4, perspectiva humana natural equilibrando o sujeito em foco nítido e boa leitura espacial da arquitetura de vidro e cidade ao redor. Sem textos, logos ou marcas d'água.
```

### 3.3 50mm anamórfica
**Salvar em:** `public/options/lens/50mm-anamorfica.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a óptica/lente para: lente 50mm anamórfica em f/2.8, compressão espacial natural, bokeh oval vertical sutil nas luzes/prédios ao fundo e leve caráter óptico anamórfico nas bordas. Sem textos, logos ou marcas d'água.
```

### 3.4 85mm retrato
**Salvar em:** `public/options/lens/85mm-retrato.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a óptica/lente para: lente telefoto curta 85mm em f/5.6, geometria facial ortogonal sem nenhuma distorção de perspectiva, foco cirúrgico nos óculos e rosto, e forte compressão/desfoque limpo da cidade ao fundo. Sem textos, logos ou marcas d'água.
```

### 3.5 Macro 100mm (detalhes / materiais)
**Salvar em:** `public/options/lens/macro-detalhes.jpg`

```text
Usando exatamente os mesmos óculos redondos tartaruga, lapela do blazer azul-marinho de linho texturizado e colarinho branco da imagem de referência anexada, gere uma fotografia 1:1 quadrada alterando EXCLUSIVAMENTE a óptica para: lente macro 100mm em f/8, close-up extremo fechado na armação tartaruga (rebites metálicos, acetato translúcido) e na trama/costura do linho azul-marinho em nitidez microscópica com profundidade de campo rasa. Sem textos, logos ou marcas d'água.
```

---

## 4. Ângulo de Câmera (5 imagens)

### 4.1 Nível dos olhos (reto)
**Salvar em:** `public/options/angle/nivel-olhos.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE o ângulo de câmera para: câmera nivelada rigorosamente na altura dos olhos em eixo horizontal reto, verticais da janela perfeitamente paralelas e zero inclinação. Sem textos, logos ou marcas d'água.
```

### 4.2 Contra-plongée extremo
**Salvar em:** `public/options/angle/contra-plongee-extremo.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE o ângulo de câmera para: câmera muito baixa em contra-plongée extremo apontada acentuadamente para cima (olhando de baixo para o rosto e teto envidraçado), conferindo escala imponente e linhas verticais convergindo para o alto. Sem textos, logos ou marcas d'água.
```

### 4.3 Plongée (de cima 45°)
**Salvar em:** `public/options/angle/plongee-alto.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE o ângulo de câmera para: ângulo plongée elevado a ~45° fotografando de cima para baixo, com ele olhando levemente para cima em direção à lente e revelando ombros, braço com relógio e piso/parapeito. Sem textos, logos ou marcas d'água.
```

### 4.4 Zenital (flat lay 90°)
**Salvar em:** `public/options/angle/zenital-flat-lay.jpg`

```text
Usando exatamente os mesmos itens da imagem de referência anexada (óculos redondos tartaruga, relógio de pulso de aço escovado e blazer azul-marinho de linho texturizado dobrado sobre camisa branca), gere uma fotografia 1:1 quadrada aplicando EXCLUSIVAMENTE este ângulo: enquadramento zenital estrito a 90° perfeitamente perpendicular de cima para baixo (flat lay arquitetônico), zero inclinação e alinhamento geométrico rígido sobre superfície cinza neutra. Sem pessoas, sem mãos, sem textos, logos ou marcas d'água.
```

### 4.5 Ângulo holandês
**Salvar em:** `public/options/angle/angulo-holandes.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE o ângulo de câmera para: horizonte visivelmente inclinado em ângulo holandês de ~18°, criando uma diagonal gráfica tensa nos perfis da janela e na postura do sujeito. Sem textos, logos ou marcas d'água.
```

---

## 5. Película / Acabamento (5 imagens)

### 5.1 Kodak Portra 400
**Salvar em:** `public/options/film/kodak-portra-400.jpg`

```text
Edite a imagem de referência anexada mantendo EXATAMENTE o mesmo homem, mesma pose, mesmo enquadramento e mesmo ambiente da janela de vidro. Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE o acabamento fotográfico/película para: filme analógico Kodak Portra 400 35mm, tons de pele quentes orgânicos, verdes/azuis suaves da emulsão, grão fino real de película e transição suave nas altas luzes da janela. Sem textos, logos ou marcas d'água.
```

### 5.2 Kodak Ektar 100
**Salvar em:** `public/options/film/kodak-ektar-100.jpg`

```text
Edite a imagem de referência anexada mantendo EXATAMENTE o mesmo homem, mesma pose, mesmo enquadramento e mesmo ambiente da janela de vidro. Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE o acabamento fotográfico/película para: filme analógico Kodak Ektar 100, microcontraste elevado, saturação densa e limpa (azul-marinho profundo no blazer e contraste quente no acetato tartaruga), nitidez seca e grão ultrafino. Sem textos, logos ou marcas d'água.
```

### 5.3 CineStill 800T
**Salvar em:** `public/options/film/cinestill-800t.jpg`

```text
Edite a imagem de referência anexada mantendo EXATAMENTE o mesmo homem, mesma pose, mesmo enquadramento e mesmo ambiente da janela de vidro. Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE o acabamento fotográfico/película para: película de cinema CineStill 800T balanceada para tungstênio, sombras frias azul-esverdeadas densas, leve halation avermelhado nas altas luzes especulares da janela/reflexos e granulação cinematográfica 35mm. Sem textos, logos ou marcas d'água.
```

### 5.4 35mm P&B puxado (ISO alto)
**Salvar em:** `public/options/film/pb-35mm-puxado.jpg`

```text
Edite a imagem de referência anexada mantendo EXATAMENTE o mesmo homem, mesma pose, mesmo enquadramento e mesmo ambiente da janela de vidro. Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE o acabamento fotográfico/película para: filme 35mm preto e branco puxado em ISO 3200, totalmente monocromático, grão de prata grosso evidente, pretos profundos esmagados no blazer e branco seco de alto contraste sem tons cinzentos lavados. Sem textos, logos ou marcas d'água.
```

### 5.5 Médio Formato Digital cru
**Salvar em:** `public/options/film/medio-formato-cru.jpg`

```text
Edite a imagem de referência anexada mantendo EXATAMENTE o mesmo homem, mesma pose, mesmo enquadramento e mesmo ambiente da janela de vidro. Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE o acabamento fotográfico para: médio formato digital cru (estética Hasselblad 100MP), nitidez clínica extrema revelando cada fio do linho, poros reais da pele e micro-reflexos no vidro, cor neutra calibrada e zero suavização ou filtro artificial. Sem textos, logos ou marcas d'água.
```

---

## 6. Atitude / Ação (5 imagens)

### 6.1 Flagrante em movimento
**Salvar em:** `public/options/attitude/flagrante-movimento.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a atitude/ação para: flagrante espontâneo dele caminhando/passando diante da janela em movimento real, leve motion blur apenas no fundo ou borda da manga do blazer, mantendo rosto e óculos cravados em foco. Sem textos, logos ou marcas d'água.
```

### 6.2 Interagindo naturalmente com o produto
**Salvar em:** `public/options/attitude/interagindo-produto.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a atitude/ação para: gesto funcional espontâneo dele ajustando a haste dos óculos tartaruga com uma mão (mostrando naturalmente o relógio no pulso), sem posar artificialmente para a lente. Sem textos, logos ou marcas d'água.
```

### 6.3 Olhar dominante / blasé
**Salvar em:** `public/options/attitude/olhar-dominante.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a atitude/ação para: postura ereta contida, queixo ligeiramente erguido, expressão neutra blasé e olhar direto dominante firme para a lente, zero sorriso comercial. Sem textos, logos ou marcas d'água.
```

### 6.4 Ignorando a câmera
**Salvar em:** `public/options/attitude/ignorando-camera.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a atitude/ação para: sujeito completamente alheio à câmera, rosto virado em 3/4 olhando pensativamente para fora de quadro pela janela, como um momento observado sem consciência de estar sendo fotografado. Sem textos, logos ou marcas d'água.
```

### 6.5 Enquadramento cortado / assimétrico
**Salvar em:** `public/options/attitude/enquadramento-assimetrico.jpg`

```text
Edite a imagem de referência anexada (mantenha exatamente o mesmo homem, óculos redondos tartaruga, blazer azul-marinho de linho, camisa branca, relógio de aço e o mesmo ambiente da janela de vidro). Proporção 1:1 quadrada. Altere EXCLUSIVAMENTE a composição/atitude para: corte assimétrico ousado com o sujeito deslocado para a borda lateral do quadro (parte da cabeça/ombro cortada pela margem), deixando espaço negativo arquitetônico da janela e deslocando o peso visual para óculos e lapela. Sem textos, logos ou marcas d'água.
```
