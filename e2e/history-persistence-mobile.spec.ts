import { expect, test } from '@playwright/test';

test.describe('Preview, Histórico, Persistência & Mobile', () => {
  test.beforeEach(async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();
  });

  test('alterna idioma PT/EN, copia prompt e persiste rascunho após reload', async ({ page }) => {
    await page.locator('#brand-input').fill('Acne Studios');
    await page.getByRole('button', { name: 'EN', exact: true }).click();
    await expect(page.getByLabel('Preview do prompt gerado')).toContainText('[ANTI-AI');

    // Copiar grava automaticamente no histórico
    await page.getByRole('button', { name: 'Copiar Prompt' }).click();
    await expect(page.getByRole('button', { name: 'Copiado!' })).toBeVisible();
    await expect(page.getByRole('button', { name: /Histórico \(1\)/ })).toBeVisible();

    // Reload preserva rascunho e histórico
    await page.reload();
    await expect(page.locator('#brand-input')).toHaveValue('Acne Studios');
    await expect(page.getByLabel('Preview do prompt gerado')).toContainText('[ANTI-AI');
    await expect(page.getByRole('button', { name: /Histórico \(1\)/ })).toBeVisible();
  });

  test('gerencia histórico: salvar, abrir modal de detalhes, reutilizar, remover e limpar tudo', async ({
    page,
  }) => {
    await page.locator('#brand-input').fill('Marca Alpha');
    await page.getByRole('button', { name: 'Salvar', exact: true }).click();
    await expect(page.getByRole('button', { name: /Histórico \(1\)/ })).toBeVisible();

    // Muda estado atual e salva segundo item
    await page.locator('#brand-input').fill('Marca Beta');
    await page.getByRole('button', { name: 'Salvar', exact: true }).click();
    await expect(page.getByRole('button', { name: /Histórico \(2\)/ })).toBeVisible();

    await page.getByRole('button', { name: /Histórico \(2\)/ }).click();
    await expect(page.getByText('Últimos 10 Prompts')).toBeVisible();

    // Abre modal de detalhes do item mais antigo (Marca Alpha)
    await page.locator('.history-item', { hasText: 'Marca Alpha' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'Marca Alpha' })).toBeVisible();

    // Reutilizar restaura Marca Alpha
    await dialog.getByRole('button', { name: 'Reutilizar' }).click();
    await expect(dialog).toBeHidden();
    await page.getByRole('button', { name: 'Produto & Referências' }).click();
    await expect(page.locator('#brand-input')).toHaveValue('Marca Alpha');

    // Volta ao histórico e remove 1 item
    await page.getByRole('button', { name: /Histórico \(2\)/ }).click();
    await page
      .locator('.history-item', { hasText: 'Marca Beta' })
      .getByRole('button', { name: 'Remover do histórico' })
      .click();
    await expect(page.getByRole('button', { name: /Histórico \(1\)/ })).toBeVisible();

    // Limpar tudo
    await page.getByRole('button', { name: 'Limpar tudo' }).click();
    await expect(page.getByText(/Nenhum prompt salvo ainda/)).toBeVisible();
  });

  test('layout responsivo mobile: drawer de categorias e bottom sheet expansível', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    // Abre drawer mobile
    const menuBtn = page.getByRole('button', { name: 'Abrir menu de categorias' });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();
    await expect(page.locator('.flow-sidebar')).toHaveClass(/is-open/);

    // Navega e fecha drawer automaticamente
    await page.getByRole('button', { name: /Presets de Direção/i }).click();
    await expect(page.locator('.flow-sidebar')).not.toHaveClass(/is-open/);
    await expect(page.getByText('Direções Prontas de Campanha')).toBeVisible();

    // Expande e recolhe bottom sheet
    await page.getByRole('button', { name: /Expandir/ }).click();
    await expect(page.locator('.flow-output')).toHaveClass(/is-expanded/);
    await page.getByRole('button', { name: /Recolher/ }).click();
    await expect(page.locator('.flow-output')).not.toHaveClass(/is-expanded/);
  });
});
