import { expect, test } from '@playwright/test';

test.describe('Produto, Referências & Presets', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();
  });

  test('preenche marca, categoria, descrição e limpa texto', async ({ page }) => {
    await page.getByRole('button', { name: 'Ajustes' }).click();
    await expect(page).toHaveURL(/\/settings$/);

    const brandInput = page.locator('#brand-input');
    await brandInput.fill('Rimowa Brutalist');

    await page.getByRole('button', { name: 'Relógios & Joias' }).click();

    const descInput = page.locator('#product-desc-input');
    await descInput.fill('Relógio cronógrafo em aço escovado com mostrador preto');

    await page.getByTestId('back-to-board-btn').click();
    await page.getByTestId('view-prompt-btn').click();

    const preview = page.getByLabel('Preview do prompt gerado');
    await expect(preview).toContainText('Rimowa Brutalist');
    await expect(preview).toContainText('Relógios & Joias');
    await expect(preview).toContainText('Relógio cronógrafo em aço escovado');

    await page.goto('/settings');
    await page.getByRole('button', { name: 'Limpar texto' }).click();
    await expect(descInput).toHaveValue('');

    await page.getByTestId('back-to-board-btn').click();
    await page.getByTestId('view-prompt-btn').click();
    await expect(preview).not.toContainText('Relógio cronógrafo em aço escovado');
  });

  test('alterna referências anexadas, respeita limite máximo de 3 e atualiza prompt', async ({
    page,
  }) => {
    await page.goto('/settings');
    await expect(page.getByLabel('Logo')).toBeChecked();

    await page.getByLabel('Frente').check();
    await page.getByLabel('Macro / Detalhe').check();
    await expect(page.getByLabel('Traseira')).toBeDisabled();

    await page.getByTestId('back-to-board-btn').click();
    await page.getByTestId('view-prompt-btn').click();
    await expect(page.getByText('3 referências')).toBeVisible();
    await expect(page.getByLabel('Preview do prompt gerado')).toContainText(
      'macro de textura/material'
    );

    await page.goto('/settings');
    await page.getByLabel('Logo').uncheck();
    await expect(page.getByLabel('Traseira')).toBeEnabled();
    await page.getByLabel('Frente').uncheck();
    await page.getByLabel('Macro / Detalhe').uncheck();

    await page.getByTestId('back-to-board-btn').click();
    await page.getByTestId('view-prompt-btn').click();
    await expect(page.getByText('0 referências')).toBeVisible();
  });

  test('alterna Trava Anti-IA entre ON e OFF', async ({ page }) => {
    await page.goto('/settings');
    const toggle = page.getByRole('switch', { name: 'Trava Anti-IA' });

    await expect(toggle).toHaveAttribute('aria-checked', 'true');
    await expect(toggle).toContainText('ON');

    await page.getByTestId('back-to-board-btn').click();
    await page.getByTestId('view-prompt-btn').click();
    const preview = page.getByLabel('Preview do prompt gerado');
    await expect(preview).toContainText('[TRAVA ANTI-IA]');

    await page.goto('/settings');
    await page.getByRole('switch', { name: 'Trava Anti-IA' }).click();
    await expect(page.getByRole('switch', { name: 'Trava Anti-IA' })).toHaveAttribute(
      'aria-checked',
      'false'
    );

    await page.getByTestId('back-to-board-btn').click();
    await page.getByTestId('view-prompt-btn').click();
    await expect(preview).not.toContainText('[TRAVA ANTI-IA]');
  });

  test('alterna modo Imagem Base (sem produto) removendo trava de fidelidade e bloco de produto', async ({
    page,
  }) => {
    await page.goto('/prompt');
    const preview = page.getByLabel('Preview do prompt gerado');
    await expect(preview).toContainText('[TRAVA DE FIDELIDADE 100%]');
    await expect(preview).toContainText('[PRODUTO]');

    await page.goto('/settings');
    const toggle = page.getByRole('switch', { name: 'Incluir Produto no Prompt' });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-checked', 'false');
    await expect(toggle).toContainText('OFF');
    await expect(page.getByTestId('product-fields-group')).toHaveAttribute('data-disabled', 'true');

    await page.getByTestId('back-to-board-btn').click();
    await page.getByTestId('view-prompt-btn').click();
    await expect(preview).not.toContainText('[TRAVA DE FIDELIDADE 100%]');
    await expect(preview).not.toContainText('[PRODUTO]');
    await expect(preview).toContainText('[CENA]');
    await expect(page.getByText('0 referências')).toBeVisible();
  });

  test('seleciona preset e usa modal de zoom com controles e Escape', async ({ page }) => {
    await page.getByRole('button', { name: 'Presets de Direção' }).click();
    await expect(page).toHaveURL(/\/presets$/);
    await expect(page.getByText('Direções Prontas de Campanha')).toBeVisible();

    // Abre modal de zoom do preset
    await page.getByRole('button', { name: 'Ampliar imagem de Cinema 35mm', exact: true }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText('100%')).toBeVisible();

    // Testa zoom + / - / reset
    await dialog.getByRole('button', { name: 'Aumentar zoom' }).click();
    await expect(dialog.getByText('125%')).toBeVisible();
    await dialog.getByRole('button', { name: 'Diminuir zoom' }).click();
    await expect(dialog.getByText('100%')).toBeVisible();

    // Fecha via Escape
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    // Reabre e aplica direção pelo botão do modal
    await page.getByRole('button', { name: 'Ampliar imagem de Cinema 35mm', exact: true }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Aplicar Direção' }).click();
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(page.getByText('Preset: Cinema 35mm')).toBeVisible();

    await page.getByTestId('back-to-board-btn').click();
    await page.getByTestId('view-prompt-btn').click();
    await expect(page.getByLabel('Preview do prompt gerado')).toContainText('CineStill 800T');
  });
});
