# STUDIO ENGINE // PROMPT DIRECTOR

Aplicativo web **100% estático e local** construído com **Vite + TypeScript + CSS puro** (sem frameworks pesados e sem backend) para montar e sortear prompts técnicos de fotografia comercial, editorial e cinematográfica para qualquer produto ou marca.

Projetado no mesmo padrão do `cleanmeta` para publicação direta no **GitHub Pages** (incluindo contas gratuitas) ou qualquer servidor estático.

---

## Funcionalidades

- **Bloco de Produto & Marca (Trava de Fidelidade 100%)**:
  - Campo opcional de Marca/Estética e seletor rápido de Categoria (Moda & Acessórios, Relógios & Joias, Beleza & Cosméticos, Tech & Objetos, Automotivo, Alimentos & Bebidas, Outro).
  - Campo de descrição estrutural exata do produto e checkboxes de referências anexadas no chat (`Frente`, `Lateral / 3-4`, `Macro / Detalhe`, `Logo`, `Ref. de Modelo / Cenário`).
  - Todo prompt começa obrigatoriamente com uma **trava rígida de fidelidade 100%** proibindo suavizar, redesenhar ou padronizar formas irregulares/orgânicas e mandando ignorar fundo e iluminação originais das referências.
- **Presets de Direção (1 Clique) com Miniaturas Visuais**:
  - 9 direções autorais (`Paparazzi Noturno`, `Sol Brutal`, `Cinema 35mm`, `Arquitetônico Cru`, `Packshot Studio`, `Elevador P&B`, `Escultura Mineral`, `Contraluz Silhueta` e `Flat Lay Gráfico`), cada uma com foto de referência clicável para visualização ampliada em modal.
- **Seletores Modulares + Sorteio Ousado**:
  - Chips clicáveis para Formato, Modo (`Com Modelo` vs. `Still / Produto Isolado`), Cenário, Iluminação, Câmera/Lente, Película/Acabamento e Atitude/Ação.
  - Botão **🎲 Sortear Direção Ousada** baseado em `Math.random()` evitando repetição da combinação anterior.
  - **Trava Anti-IA** ligada por padrão exigindo texturas reais, imperfeições naturais, contraste marcado e grão orgânico.
- **Saída & Histórico Local**:
  - Preview técnico em tempo real (com alternância `PT` / `EN`), botão principal **Copiar Prompt** com feedback visual (`Copiado!`) e histórico local em `localStorage` com os últimos **10 prompts** para reutilizar, editar ou copiar.

---

## Estrutura do Projeto

```text
studio-engine/
├── .github/workflows/deploy.yml  # CI (typecheck + vitest + build) e deploy automático no GitHub Pages
├── public/
│   └── favicon.svg
├── src/
│   ├── core/
│   │   ├── catalog.ts            # Categorias, referências, presets e parâmetros fotográficos
│   │   ├── prompt-builder.ts     # Motor de montagem com trava de fidelidade 100% e trava Anti-IA
│   │   └── randomizer.ts         # Sorteador de direções ousadas (Math.random) sem repetição imediata
│   ├── services/
│   │   └── storage.ts            # Persistência do rascunho atual e histórico dos últimos 10 prompts
│   ├── styles/
│   │   └── main.css              # Design system Obsidian + AmberLux (max-width 1280px)
│   ├── types/
│   │   └── prompt.ts             # Contratos e tipos TypeScript estritos
│   ├── ui/
│   │   └── app.ts                # Interface responsiva em 2 colunas
│   └── main.ts                   # Entry point
├── tests/
│   ├── prompt-builder.test.ts
│   ├── randomizer.test.ts
│   └── storage.test.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts                # Base relativa ('./') para GitHub Pages
└── vitest.config.ts
```

---

## Executando Localmente

Pré-requisitos: **Node.js 20+** e **npm**.

```bash
# 1. Instalar dependências
npm install

# 2. Servidor de desenvolvimento
npm run dev

# 3. Verificação de tipos e testes unitários
npm run typecheck
npm test

# 4. Build estático de produção (dist/)
npm run build

# 5. Pré-visualizar o build estático localmente
npm run preview
```

---

## Publicação no GitHub Pages

1. Crie um repositório público no GitHub (ex.: `studio-engine`) e faça push da branch `main`:
   ```bash
   git remote add origin git@github.com:jonatasge/studio-engine.git
   git push -u origin main
   ```
2. No GitHub, acesse **Settings → Pages**.
3. Em **Build and deployment → Source**, selecione **GitHub Actions**.
4. A cada push na `main`, o workflow `.github/workflows/deploy.yml` roda `typecheck`, `vitest`, `vite build` (com `VITE_BASE_PATH="./"`) e publica `dist/` automaticamente.
