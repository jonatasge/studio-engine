---
name: verify-project
description: >-
  Use this skill to run the complete Studio Engine verification pipeline
  (typecheck, unit/fuzz tests, production build, Playwright E2E, and missing
  asset check) before finishing a task or committing.
---

# Verificação Completa do Projeto

Execute os comandos abaixo a partir da raiz do projeto (`/Users/jonatas/git/studio-engine`):

1. **Checagem de tipos:**

   ```bash
   npm run typecheck
   ```

2. **Testes unitários e de fuzzing (Vitest):**

   ```bash
   npm test
   ```

3. **Build de produção:**

   ```bash
   npm run build
   ```

4. **Testes de interface E2E (Playwright):**

   ```bash
   npm run test:e2e
   ```

5. **Opcional — Checar imagens faltantes referenciadas no catálogo:**
   ```bash
   node -e 'const fs=require("fs"),path=require("path"),{execSync}=require("child_process");const out=execSync("rg -o \"\\./(presets|options)/[^\\\"'\'']+\\.(png|jpg|jpeg|webp)\" src/core/catalog/").toString().split("\n").filter(Boolean);const urls=[...new Set(out.map(l=>l.split(":").slice(1).join(":")))];const missing=urls.filter(u=>!fs.existsSync(path.join("public",u)));console.log("Missing:",missing.length);if(missing.length)console.log(missing.join("\n"));'
   ```
