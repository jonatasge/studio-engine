# Guia Completo de Caminhos & Prompts Simples (Passo 3)

> **Como funciona agora:** Todos os 40 caminhos já estão ligados direto no app (`src/core/catalog.ts`) com fallback automático para `placeholder.svg`. Basta salvar cada imagem exatamente no caminho listado abaixo e recarregar o navegador para ver na hora (no final, me avise para otimizar os arquivos grandes para `720px`).

---

## Tabela Completa de Caminhos (Referência Fixa — 40 itens)

| Grupo | Item | Caminho exato | Status |
| :--- | :--- | :--- | :--- |
| **Formato** | Campanha | `public/options/format/campanha.jpg` | ✅ Pronto |
| **Formato** | Editorial | `public/options/format/editorial.jpg` | ✅ Pronto |
| **Formato** | Lookbook | `public/options/format/lookbook.jpg` | ✅ Pronto |
| **Formato** | Lifestyle | `public/options/format/lifestyle.jpg` | ✅ Pronto |
| **Formato** | E-commerce / Still | `public/options/format/ecommerce-still.jpg` | ✅ Pronto |
| **Modo** | Com Modelo | `public/options/mode/com-modelo.jpg` | ✅ Pronto |
| **Modo** | Still / Produto Isolado | `public/options/mode/still.jpg` | ✅ Pronto |
| **Cenário** | Interior / vidro de carro | `public/options/scenario/interior-carro.jpg` | ✅ Pronto (foto real) |
| **Cenário** | Céu azul chapado | `public/options/scenario/ceu-azul-chapado.jpg` | ✅ Pronto (foto real) |
| **Cenário** | Elevador / inox | `public/options/scenario/elevador-inox.jpg` | ✅ Pronto (foto real) |
| **Cenário** | Asfalto molhado à noite | `public/options/scenario/asfalto-molhado-noite.jpg` | ✅ Pronto (foto real) |
| **Cenário** | Fachada brutalista / vidro | `public/options/scenario/fachada-brutalista.jpg` | ✅ Pronto (foto real) |
| **Cenário** | Pedra / superfície mineral | `public/options/scenario/pedra-mineral.jpg` | ✅ Pronto (foto real) |
| **Cenário** | Estúdio cru | `public/options/scenario/estudio-cru.jpg` | ✅ Pronto (foto real) |
| **Iluminação** | Flash direto on-camera | `public/options/lighting/flash-direto.jpg` | ✅ Pronto |
| **Iluminação** | Sol brutal de meio-dia | `public/options/lighting/sol-brutal.jpg` | ✅ Pronto |
| **Iluminação** | Luz mista noturna | `public/options/lighting/luz-mista-noturna.jpg` | ✅ Pronto |
| **Iluminação** | Chiaroscuro lateral duro | `public/options/lighting/chiaroscuro-lateral.jpg` | ✅ Pronto |
| **Iluminação** | Estúdio com Negative Fill | `public/options/lighting/estudio-negative-fill.jpg` | ✅ Pronto |
| **Iluminação** | Contraluz dramática | `public/options/lighting/contraluz-dramatica.jpg` | ✅ Pronto |
| **Lente** | 24mm / 28mm próxima | `public/options/lens/24-28mm-proxima.jpg` | ✅ Pronto |
| **Lente** | 35mm editorial | `public/options/lens/35mm-editorial.jpg` | ✅ Pronto |
| **Lente** | 50mm anamórfica | `public/options/lens/50mm-anamorfica.jpg` | ⬜ Pendente |
| **Lente** | 85mm retrato | `public/options/lens/85mm-retrato.jpg` | ✅ Pronto |
| **Lente** | Macro 100mm | `public/options/lens/macro-detalhes.jpg` | ✅ Pronto |
| **Ângulo** | Nível dos olhos (reto) | `public/options/angle/nivel-olhos.jpg` | ⬜ Pendente |
| **Ângulo** | Contra-plongée extremo | `public/options/angle/contra-plongee-extremo.jpg` | ⬜ Pendente |
| **Ângulo** | Plongée (de cima 45°) | `public/options/angle/plongee-alto.jpg` | ⬜ Pendente |
| **Ângulo** | Zenital (flat lay 90°) | `public/options/angle/zenital-flat-lay.jpg` | ⬜ Pendente |
| **Ângulo** | Ângulo holandês | `public/options/angle/angulo-holandes.jpg` | ⬜ Pendente |
| **Película** | Kodak Portra 400 | `public/options/film/kodak-portra-400.jpg` | ⬜ Pendente |
| **Película** | Kodak Ektar 100 | `public/options/film/kodak-ektar-100.jpg` | ⬜ Pendente |
| **Película** | CineStill 800T | `public/options/film/cinestill-800t.jpg` | ⬜ Pendente |
| **Película** | 35mm P&B puxado (ISO alto) | `public/options/film/pb-35mm-puxado.jpg` | ⬜ Pendente |
| **Película** | Médio Formato Digital cru | `public/options/film/medio-formato-cru.jpg` | ⬜ Pendente |
| **Atitude** | Flagrante em movimento | `public/options/attitude/flagrante-movimento.jpg` | ⬜ Pendente |
| **Atitude** | Interagindo com o produto | `public/options/attitude/interagindo-produto.jpg` | ⬜ Pendente |
| **Atitude** | Olhar dominante / blasé | `public/options/attitude/olhar-dominante.jpg` | ⬜ Pendente |
| **Atitude** | Ignorando a câmera | `public/options/attitude/ignorando-camera.jpg` | ⬜ Pendente |
| **Atitude** | Corte assimétrico | `public/options/attitude/enquadramento-assimetrico.jpg` | ⬜ Pendente |

---

## Prompts Simples e Diretos (16 pendentes — anexe `public/base.jpeg`, proporção 1:1)

### Lente (1 pendente)

#### `public/options/lens/50mm-anamorfica.jpg`
```text
Essa foto foi tirada com uma lente esférica comum. Simule como ela ficaria se tivesse sido tirada com uma lente 50mm anamórfica de cinema (abertura f/2.8, desfoque de fundo com bokeh oval vertical, leve flare horizontal sutil nas luzes da janela e textura cinematográfica). Proporção 1:1.
```

---

### Ângulo de Câmera (5 pendentes)

#### `public/options/angle/nivel-olhos.jpg`
```text
Refaça exatamente essa foto garantindo a câmera posicionada de frente e nivelada perfeitamente na altura dos olhos, com as linhas verticais da janela totalmente retas e paralelas. Proporção 1:1.
```

#### `public/options/angle/contra-plongee-extremo.jpg`
```text
Essa foto foi tirada na altura dos olhos. Simule como a mesma cena ficaria se a câmera estivesse muito baixa, apontada de baixo para cima em contra-plongée extremo, deixando o sujeito imponente e revelando o teto da janela envidraçada. Proporção 1:1.
```

#### `public/options/angle/plongee-alto.jpg`
```text
Essa foto foi tirada na altura dos olhos. Simule como a mesma cena ficaria se a câmera estivesse bem alta, fotografando de cima para baixo em um ângulo de 45 graus (plongée), com ele olhando levemente para cima em direção à lente. Proporção 1:1.
```

#### `public/options/angle/zenital-flat-lay.jpg`
```text
Pegue os mesmos óculos tartaruga, relógio de aço e blazer azul-marinho dobrado dessa foto e fotografe-os em ângulo zenital estrito a 90 graus de cima para baixo (flat lay), organizados de forma limpa sobre uma superfície cinza neutra. Sem pessoas e sem mãos. Proporção 1:1.
```

#### `public/options/angle/angulo-holandes.jpg`
```text
Essa foto foi tirada com o horizonte reto. Simule como a mesma cena ficaria se a câmera tivesse sido inclinada em ângulo holandês (cerca de 20 graus), deixando a janela e a postura em uma diagonal dinâmica. Proporção 1:1.
```

---

### Película / Acabamento (5 pendentes)

#### `public/options/film/kodak-portra-400.jpg`
```text
Essa foto foi tirada em câmera digital neutra. Simule como ela ficaria se tivesse sido fotografada em filme analógico Kodak Portra 400 (tons de pele quentes e suaves, cores orgânicas, altas luzes suaves e grão fino real de película). Proporção 1:1.
```

#### `public/options/film/kodak-ektar-100.jpg`
```text
Essa foto foi tirada em câmera digital neutra. Simule como ela ficaria se tivesse sido fotografada em filme analógico Kodak Ektar 100 (cores bem saturadas e densas, contraste forte e limpo, nitidez bem definida e grão ultrafino). Proporção 1:1.
```

#### `public/options/film/cinestill-800t.jpg`
```text
Essa foto foi tirada em câmera digital neutra. Simule como ela ficaria se tivesse sido fotografada em filme de cinema CineStill 800T (tons frios azul-esverdeados nas sombras, leve brilho avermelhado/halation nas luzes da janela e grão de cinema 35mm). Proporção 1:1.
```

#### `public/options/film/pb-35mm-puxado.jpg`
```text
Essa foto é colorida digital. Simule como ela ficaria se tivesse sido fotografada em filme 35mm preto e branco puxado em ISO 3200 (preto e branco de alto contraste, pretos profundos, brancos secos e grão de prata bem visível). Proporção 1:1.
```

#### `public/options/film/medio-formato-cru.jpg`
```text
Simule como essa mesma foto ficaria se tivesse sido fotografada em câmera de médio formato digital Hasselblad 100MP sem retoques: nitidez extrema na trama do linho, nos poros da pele e nos óculos, contraste limpo e cor neutra calibrada. Proporção 1:1.
```

---

### Atitude / Ação (5 pendentes)

#### `public/options/attitude/flagrante-movimento.jpg`
```text
Refaça essa mesma cena (mesmo homem, roupa e escritório envidraçado), mas capturada como um flagrante espontâneo dele caminhando diante da janela em movimento, com leve motion blur no fundo e na manga do blazer enquanto o rosto e os óculos permanecem nítidos. Proporção 1:1.
```

#### `public/options/attitude/interagindo-produto.jpg`
```text
Refaça essa mesma cena (mesmo homem, roupa e escritório envidraçado), mas mostrando ele em um gesto natural ajustando a armação dos óculos com uma mão, de forma espontânea sem posar duro para a câmera. Proporção 1:1.
```

#### `public/options/attitude/olhar-dominante.jpg`
```text
Refaça essa mesma cena (mesmo homem, roupa e escritório envidraçado), mas mudando a postura e expressão dele para um olhar dominante e blasé, queixo levemente erguido e expressão séria de campanha de moda. Proporção 1:1.
```

#### `public/options/attitude/ignorando-camera.jpg`
```text
Refaça essa mesma cena (mesmo homem, roupa e escritório envidraçado), mas com ele completamente alheio à câmera, rosto virado olhando para fora pela janela como se não soubesse que está sendo fotografado. Proporção 1:1.
```

#### `public/options/attitude/enquadramento-assimetrico.jpg`
```text
Refaça essa mesma cena (mesmo homem, roupa e escritório envidraçado), mas com um enquadramento cortado e assimétrico ousado, deslocando ele bem para a borda lateral do quadro (cortando parte da cabeça/ombro) e deixando grande espaço negativo arquitetônico da janela. Proporção 1:1.
```
