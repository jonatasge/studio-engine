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
    await page.getByRole('button', { name: 'Copiar' }).click();
    await expect(page.getByRole('button', { name: 'Copiado!' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Histórico \(1\)/ })).toBeVisible();

    // Reload preserva rascunho e histórico
    await page.reload();
    await expect(page.locator('#brand-input')).toHaveValue('Acne Studios');
    await expect(page.getByLabel('Preview do prompt gerado')).toContainText('[ANTI-AI');
    await expect(page.getByRole('link', { name: /Histórico \(1\)/ })).toBeVisible();
  });

  test('gerencia histórico: salvar, abrir modal de detalhes, reutilizar, remover e limpar tudo', async ({
    page,
  }) => {
    await page.locator('#brand-input').fill('Marca Alpha');
    await page.getByRole('button', { name: 'Salvar', exact: true }).click();
    await expect(page.getByRole('link', { name: /Histórico \(1\)/ })).toBeVisible();

    // Muda estado atual e salva segundo item
    await page.locator('#brand-input').fill('Marca Beta');
    await page.getByRole('button', { name: 'Salvar', exact: true }).click();
    await expect(page.getByRole('link', { name: /Histórico \(2\)/ })).toBeVisible();

    await page.getByRole('link', { name: /Histórico \(2\)/ }).click();
    await expect(page.getByText('Últimos 10 Prompts')).toBeVisible();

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
    await page.getByRole('link', { name: /Histórico \(2\)/ }).click();
    await page
      .getByTestId('history-item')
      .filter({ hasText: 'Marca Beta' })
      .getByRole('button', { name: 'Remover do histórico' })
      .click();
    await expect(page.getByRole('link', { name: /Histórico \(1\)/ })).toBeVisible();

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
    await expect(page.getByTestId('flow-sidebar')).toHaveAttribute('data-open', 'true');

    // Navega e fecha drawer automaticamente
    await page.getByRole('link', { name: /Presets de Direção/i }).click();
    await expect(page.getByTestId('flow-sidebar')).toHaveAttribute('data-open', 'false');
    await expect(page.getByText('Direções Prontas de Campanha')).toBeVisible();

    // Dock externo fica oculto no mobile; parâmetros selecionados ficam sempre visíveis no topo do bottom sheet (mesmo fechado)
    await expect(page.getByTestId('selected-strip')).toBeHidden();
    await expect(page.getByTestId('mobile-selected-strip')).toBeVisible();

    // Expande bottom sheet tocando na barra de puxar e verifica backdrop esmaecido
    const handle = page.getByTestId('sheet-handle-bar');
    await handle.click();
    await expect(page.getByTestId('flow-output')).toHaveAttribute('data-expanded', 'true');
    await expect(page.getByTestId('sheet-backdrop')).toBeVisible();
    await expect(page.getByTestId('mobile-selected-strip')).toBeVisible();

    // Clicar no backdrop fecha o bottom sheet
    await page.getByTestId('sheet-backdrop').click({ position: { x: 20, y: 20 } });
    await expect(page.getByTestId('flow-output')).toHaveAttribute('data-expanded', 'false');

    // Arrastar handle para cima abre e arrastar para baixo fecha
    const box = await handle.boundingBox();
    expect(box).not.toBeNull();
    const startX = box!.x + 40;
    const startY = box!.y + box!.height / 2;
    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(startX, startY - 90, { steps: 5 });
    await page.mouse.up();
    await expect(page.getByTestId('flow-output')).toHaveAttribute('data-expanded', 'true');

    const openBox = await handle.boundingBox();
    expect(openBox).not.toBeNull();
    const openY = openBox!.y + openBox!.height / 2;
    await page.mouse.move(startX, openY);
    await page.mouse.down();
    await page.mouse.move(startX, openY + 90, { steps: 5 });
    await page.mouse.up();
    await expect(page.getByTestId('flow-output')).toHaveAttribute('data-expanded', 'false');
  });
});
