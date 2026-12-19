import { expect, test } from '@playwright/test';

test.describe('Preview, Histórico, Persistência & Mobile', () => {
  test.beforeEach(async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();
  });

  test('alterna idioma PT/EN, copia prompt e persiste rascunho após reload', async ({ page }) => {
    await page.goto('/settings');
    await page.locator('#brand-input').fill('Acne Studios');

    await page.getByTestId('back-to-board-btn').click();
    await page.getByTestId('view-prompt-btn').click();
    await expect(page).toHaveURL(/\/prompt$/);

    await page.getByRole('button', { name: 'EN', exact: true }).click();
    await expect(page.getByLabel('Preview do prompt gerado')).toContainText('[ANTI-AI');

    // Copiar grava automaticamente no histórico
    await page.getByRole('button', { name: 'Copiar' }).click();
    await expect(page.getByRole('button', { name: 'Copiado!' })).toBeVisible();

    // Reload preserva rascunho e idioma
    await page.reload();
    await expect(page.getByLabel('Preview do prompt gerado')).toContainText('[ANTI-AI');

    await page.goto('/settings');
    await expect(page.locator('#brand-input')).toHaveValue('Acne Studios');
    await expect(page.getByRole('link', { name: 'Histórico', exact: true })).toBeVisible();
  });

  test('gerencia histórico: salvar, abrir modal de detalhes, reutilizar, remover e limpar tudo', async ({
    page,
  }) => {
    await page.goto('/settings');
    await page.locator('#brand-input').fill('Marca Alpha');
    await page.goto('/prompt');
    await page.getByRole('button', { name: 'Salvar', exact: true }).click();

    await page.goto('/settings');
    await page.locator('#brand-input').fill('Marca Beta');
    await page.goto('/prompt');
    await page.getByRole('button', { name: 'Salvar', exact: true }).click();

    await page.goto('/history');
    await expect(page.getByText('Últimos Prompts')).toBeVisible();

    // Abre modal de detalhes do item mais antigo (Marca Alpha)
    await page.getByTestId('history-item').filter({ hasText: 'Marca Alpha' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'Marca Alpha' })).toBeVisible();

    // Reutilizar restaura Marca Alpha
    await dialog.getByRole('button', { name: 'Reutilizar' }).click();
    await expect(dialog).toBeHidden();
    await page.getByRole('link', { name: 'Ajustes' }).click();
    await expect(page.locator('#brand-input')).toHaveValue('Marca Alpha');

    // Volta ao histórico e remove 1 item
    await page.getByRole('link', { name: 'Histórico', exact: true }).click();
    await page
      .getByTestId('history-item')
      .filter({ hasText: 'Marca Beta' })
      .getByRole('button', { name: 'Remover do histórico' })
      .click();
    await expect(page.getByTestId('history-item')).toHaveCount(1);

    // Limpar tudo
    await page.getByRole('button', { name: 'Limpar tudo' }).click();
    const confirmDialog = page.getByRole('dialog');
    await confirmDialog.getByRole('button', { name: 'Limpar tudo' }).click();
    await expect(page.getByText(/Nenhum prompt salvo ainda/)).toBeVisible();
  });

  test('layout responsivo mobile (< 1024px): 2 colunas no Quadro, abas horizontais no Catálogo e Prompt em tela cheia', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    // Tela A: Quadro de Direção com botão Ver Prompt visível e grid de 2 colunas
    await expect(page.getByTestId('view-prompt-btn')).toBeVisible();
    await page.getByRole('button', { name: '🎲 Direção' }).click();
    const boardGridCols = await page
      .getByTestId('board-section-camera')
      .locator('[class*="board-view__grid"]')
      .evaluate((el) => window.getComputedStyle(el).gridTemplateColumns.split(' ').length);
    expect(boardGridCols).toBe(2);

    // Tela B: Catálogo com abas horizontais deslizáveis no topo, grid 2 colunas e Voltar ao Quadro
    await page.getByTestId('board-section-camera').getByTestId('board-add-card').click();
    await expect(page).toHaveURL(/\/format$/);
    await expect(page.getByTestId('back-to-board-btn')).toBeVisible();

    const sidebarFlexDir = await page
      .getByTestId('flow-sidebar')
      .evaluate((el) => window.getComputedStyle(el).flexDirection);
    expect(sidebarFlexDir).toBe('row');

    const catalogGridCols = await page
      .getByTestId('option-cards-grid')
      .first()
      .evaluate((el) => window.getComputedStyle(el).gridTemplateColumns.split(' ').length);
    expect(catalogGridCols).toBe(2);

    // Troca de aba no topo mobile
    await page.getByRole('link', { name: /Cenário/ }).click();
    await expect(page).toHaveURL(/\/scenario$/);

    // Volta ao Quadro e abre Tela C (Prompt)
    await page.getByTestId('back-to-board-btn').click();
    await page.getByTestId('view-prompt-btn').click();
    await expect(page).toHaveURL(/\/prompt$/);

    const copyBtn = page.getByTestId('flow-output').getByRole('button', { name: /^Copiar$/i });
    await copyBtn.click();
    await expect(page.getByRole('button', { name: 'Copiado!' })).toBeVisible();
  });
});
