# Guia Completo de Caminhos & Prompts Simples (Passo 3)

> **Como funciona:** Todos os 54 caminhos do Passo 3 já estão ligados direto no app (`src/core/catalog.ts`) com fallback automático para `placeholder.svg`. Salve cada imagem nova exatamente no caminho listado abaixo e recarregue o navegador (`Cmd + Shift + R` se substituir um arquivo existente).

---

## Tabela Completa de Caminhos (Referência Fixa — 54 itens)

| Grupo | Item | Caminho exato | Status |
| :--- | :--- | :--- | :--- |
| **Formato** | Campanha | `public/options/format/campanha.jpg` | ✅ Pronto |
| **Formato** | Editorial | `public/options/format/editorial.jpg` | ✅ Pronto |
| **Formato** | Lookbook | `public/options/format/lookbook.jpg` | ✅ Pronto |
| **Formato** | Lifestyle | `public/options/format/lifestyle.jpg` | ✅ Pronto |
| **Formato** | E-commerce / Still | `public/options/format/ecommerce-still.jpg` | ✅ Pronto |
| **Formato** | Cinema / Film Still | `public/options/format/cinema-film-still.jpg` | ⬜ Pendente |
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
| **Lente** | 50mm anamórfica | `public/options/lens/50mm-anamorfica.jpg` | ✅ Pronto |
| **Lente** | 85mm retrato | `public/options/lens/85mm-retrato.jpg` | ✅ Pronto |
| **Lente** | Macro 100mm | `public/options/lens/macro-detalhes.jpg` | ✅ Pronto |
| **Ângulo** | Nível dos olhos (reto) | `public/options/angle/nivel-olhos.jpg` | ✅ Pronto |
| **Ângulo** | Contra-plongée (baixo) | `public/options/angle/contra-plongee.jpg` | ✅ Pronto |
| **Ângulo** | Contra-plongée extremo | `public/options/angle/contra-plongee-extremo.jpg` | ✅ Pronto |
| **Ângulo** | Plongée (alto) | `public/options/angle/plongee-alto.jpg` | ✅ Pronto |
| **Ângulo** | Plongée extremo / Top Down | `public/options/angle/plongee-alto-extremo.jpg` | ✅ Pronto |
| **Ângulo** | Vista de Topo / Bird’s Eye (90°) | `public/options/angle/vista-topo.jpg` | ⬜ Pendente |
| **Ângulo** | Ângulo holandês | `public/options/angle/angulo-holandes.jpg` | ✅ Pronto |
| **Ângulo** | Ângulo lateral / Perfil | `public/options/angle/angulo-lateral.jpg` | ⬜ Pendente |
| **Ângulo** | Vista de costas | `public/options/angle/vista-costas.jpg` | ⬜ Pendente |
| **Ângulo** | Ponto de vista (POV) | `public/options/angle/ponto-de-vista-pov.jpg` | ⬜ Pendente |
| **Plano & Comp.** | Plano Médio | `public/options/framing/plano-medio.jpg` | ✅ Pronto |
| **Plano & Comp.** | Close-up | `public/options/framing/close-up.jpg` | ⬜ Pendente |
| **Plano & Comp.** | Plano Aberto (Wide) | `public/options/framing/plano-aberto.jpg` | ⬜ Pendente |
| **Plano & Comp.** | Corpo Inteiro (Long) | `public/options/framing/corpo-inteiro.jpg` | ⬜ Pendente |
| **Plano & Comp.** | Emoldurado (Framed) | `public/options/framing/emoldurado.jpg` | ⬜ Pendente |
| **Plano & Comp.** | Composição Simétrica | `public/options/framing/simetrico.jpg` | ⬜ Pendente |
| **Plano & Comp.** | Linhas-Guia (Leading Lines) | `public/options/framing/linhas-guia.jpg` | ⬜ Pendente |
| **Plano & Comp.** | Sobre o Ombro (OTS) | `public/options/framing/sobre-ombro.jpg` | ⬜ Pendente |
| **Película** | Kodak Portra 400 | `public/options/film/kodak-portra-400.jpg` | ✅ Pronto |
| **Película** | Kodak Ektar 100 | `public/options/film/kodak-ektar-100.jpg` | ✅ Pronto |
| **Película** | CineStill 800T | `public/options/film/cinestill-800t.jpg` | ✅ Pronto |
| **Película** | 35mm P&B puxado (ISO alto) | `public/options/film/pb-35mm-puxado.jpg` | ✅ Pronto |
| **Película** | Médio Formato Digital cru | `public/options/film/medio-formato-cru.jpg` | ✅ Pronto |
| **Atitude** | Flagrante em movimento | `public/options/attitude/flagrante-movimento.jpg` | ✅ Pronto |
| **Atitude** | Interagindo com o produto | `public/options/attitude/interagindo-produto.jpg` | ✅ Pronto |
| **Atitude** | Olhar dominante / blasé | `public/options/attitude/olhar-dominante.jpg` | ✅ Pronto |
| **Atitude** | Ignorando a câmera | `public/options/attitude/ignorando-camera.jpg` | ✅ Pronto |
| **Atitude** | Corte assimétrico | `public/options/attitude/enquadramento-assimetrico.jpg` | ✅ Pronto |

---

## Prompts Simples e Diretos (12 pendentes — anexe `public/base.jpeg`, proporção 1:1)

### Formato (1 pendente)

#### `public/options/format/cinema-film-still.jpg`
```text
Refaça essa mesma cena (mesmo homem, óculos, blazer azul-marinho e escritório envidraçado) como se fosse um fotograma pausado no meio de um filme de cinema em 35mm (film still): clima narrativo cinematográfico, color grading de cinema natural, profundidade de campo em camadas, expressão introspectiva no meio de uma cena sem posar para foto. Proporção 1:1.
```

---

### Ângulo de Câmera (4 pendentes)

#### `public/options/angle/vista-topo.jpg`
```text
Essa foto foi tirada na altura dos olhos. Simule como a mesma cena (mesmo homem, mesma roupa e mesmo escritório envidraçado) ficaria se a câmera estivesse diretamente no teto olhando reto para baixo a 90 graus (vista aérea / bird's-eye view), com ele olhando para cima em direção à lente. Proporção 1:1.
```

#### `public/options/angle/angulo-lateral.jpg`
```text
Essa foto foi tirada de frente. Simule como a mesma cena ficaria se a câmera estivesse posicionada exatamente de lado em perfil puro (90 graus lateral), mostrando o rosto dele de perfil olhando pela janela. Proporção 1:1.
```

#### `public/options/angle/vista-costas.jpg`
```text
Essa foto foi tirada de frente. Simule como a mesma cena ficaria se a câmera estivesse posicionada atrás dele (vista de costas / back view), mostrando os ombros e o caimento traseiro do blazer enquanto ele olha para a cidade pela janela. Proporção 1:1.
```

#### `public/options/angle/ponto-de-vista-pov.jpg`
```text
Simule uma foto em primeira pessoa (POV) a partir do ponto de vista desse mesmo homem no mesmo escritório envidraçado, olhando para baixo para o próprio pulso com o relógio de aço e a manga do blazer azul-marinho apoiada no parapeito da janela. Proporção 1:1.
```

---

### Plano & Composição (7 pendentes)

#### `public/options/framing/close-up.jpg`
```text
Essa foto foi tirada em plano médio. Simule como a mesma cena ficaria em um close-up bem fechado no rosto, nos óculos tartaruga e na textura da pele, mantendo o mesmo homem, iluminação e fundo envidraçado desfocado. Proporção 1:1.
```

#### `public/options/framing/plano-aberto.jpg`
```text
Essa foto foi tirada em plano médio. Simule como a mesma cena ficaria em um plano aberto (wide shot), afastando a câmera para mostrar bem mais do escritório moderno, das janelas grandes e da cidade lá fora ao redor dele. Proporção 1:1.
```

#### `public/options/framing/corpo-inteiro.jpg`
```text
Essa foto foi tirada em plano médio. Simule como a mesma cena ficaria em um plano geral de corpo inteiro (long shot), mostrando o mesmo homem inteiro da cabeça aos sapatos (blazer azul-marinho, calça social combinando e sapatos) em pé junto à janela do escritório. Proporção 1:1.
```

#### `public/options/framing/emoldurado.jpg`
```text
Refaça essa mesma cena em uma composição emoldurada (framed shot): a câmera fica um pouco mais atrás fotografando através do vão de uma porta de vidro/alumínio do escritório em primeiro plano, usando a moldura arquitetônica para cercar o mesmo homem junto à janela. Proporção 1:1.
```

#### `public/options/framing/simetrico.jpg`
```text
Refaça essa mesma cena com uma composição rigorosamente simétrica: o mesmo homem perfeitamente centralizado no eixo do quadro, com as colunas e janelas do escritório espelhadas de forma equilibrada nos dois lados. Proporção 1:1.
```

#### `public/options/framing/linhas-guia.jpg`
```text
Refaça essa mesma cena usando linhas-guia arquitetônicas fortes (leading lines): as linhas longas do parapeito, das vigas e das esquadrias das janelas convergem em perspectiva direta para o mesmo homem como ponto focal. Proporção 1:1.
```

#### `public/options/framing/sobre-ombro.jpg`
```text
Refaça essa mesma cena em um enquadramento sobre o ombro (over-the-shoulder / OTS): câmera posicionada atrás do ombro desfocado de outra pessoa no canto inferior esquerdo do primeiro plano, olhando para o mesmo homem em foco junto à janela. Proporção 1:1.
```
