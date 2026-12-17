import { expect, test } from '@playwright/test';

test.describe('Produto, Referências & Presets', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();
  });

  test('preenche marca, categoria, descrição e limpa texto', async ({ page }) => {
    const brandInput = page.locator('#brand-input');
    await brandInput.fill('Rimowa Brutalist');

    await page.getByRole('button', { name: 'Relógios & Joias' }).click();

    const descInput = page.locator('#product-desc-input');
    await descInput.fill('Relógio cronógrafo em aço escovado com mostrador preto');

    const preview = page.getByLabel('Preview do prompt gerado');
    await expect(preview).toContainText('Rimowa Brutalist');
    await expect(preview).toContainText('Relógios & Joias');
    await expect(preview).toContainText('Relógio cronógrafo em aço escovado');

    await page.getByRole('button', { name: 'Limpar texto' }).click();
    await expect(descInput).toHaveValue('');
    await expect(preview).not.toContainText('Relógio cronógrafo em aço escovado');
  });

  test('alterna referências anexadas, respeita limite máximo de 3 e atualiza prompt', async ({
    page,
  }) => {
    const preview = page.getByLabel('Preview do prompt gerado');
    // Padrão: apenas Logo marcado
    await expect(page.getByText('1 referência travada')).toBeVisible();
    await expect(page.getByLabel('Logo')).toBeChecked();

    await page.getByLabel('Frente').check();
    await page.getByLabel('Macro / Detalhe').check();
    await expect(page.getByText('3 referências travadas')).toBeVisible();
    await expect(preview).toContainText('macro de textura/material');

    // Limite máximo de 3 imagens bloqueia novas seleções não marcadas
    await expect(page.getByLabel('Traseira')).toBeDisabled();

    await page.getByLabel('Logo').uncheck();
    await expect(page.getByLabel('Traseira')).toBeEnabled();
    await page.getByLabel('Frente').uncheck();
    await page.getByLabel('Macro / Detalhe').uncheck();
    await expect(page.getByText('0 referências travadas')).toBeVisible();
  });

  test('alterna Trava Anti-IA entre ON e OFF', async ({ page }) => {
    const preview = page.getByLabel('Preview do prompt gerado');
    const toggle = page.getByRole('switch', { name: 'Trava Anti-IA' });

    await expect(toggle).toHaveAttribute('aria-checked', 'true');
    await expect(toggle).toContainText('ON');
    await expect(preview).toContainText('[TRAVA ANTI-IA]');

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-checked', 'false');
    await expect(toggle).toContainText('OFF');
    await expect(preview).not.toContainText('[TRAVA ANTI-IA]');
  });

  test('alterna modo Imagem Base (sem produto) removendo trava de fidelidade e bloco de produto', async ({
    page,
  }) => {
    const preview = page.getByLabel('Preview do prompt gerado');
    await expect(preview).toContainText('[TRAVA DE FIDELIDADE 100%]');
    await expect(preview).toContainText('[PRODUTO]');

    const toggle = page.getByRole('switch', { name: 'Incluir Produto no Prompt' });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-checked', 'false');
    await expect(toggle).toContainText('OFF');
    await expect(page.getByTestId('product-fields-group')).toHaveAttribute('data-disabled', 'true');
    await expect(preview).not.toContainText('[TRAVA DE FIDELIDADE 100%]');
    await expect(preview).not.toContainText('[PRODUTO]');
    await expect(preview).toContainText('[CENA]');
    await expect(page.getByText('0 referências travadas')).toBeVisible();
  });

  test('seleciona preset e usa modal de zoom com controles e Escape', async ({ page }) => {
    await page.getByRole('link', { name: /Presets de Direção/i }).click();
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
    await expect(page.getByLabel('Preview do prompt gerado')).toContainText('CineStill 800T');
  });
});
