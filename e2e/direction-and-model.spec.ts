import { expect, test } from '@playwright/test';

test.describe('Direção Fotográfica, Modelo & Regras Contextuais', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();
  });

  test('seleciona opção, limpa campo e usa opção Outro personalizada', async ({ page }) => {
    await page.getByRole('link', { name: 'Formato', exact: true }).click();
    await expect(page).toHaveURL(/\/format$/);
    const editorialCard = page.getByTestId('option-card').filter({ hasText: 'Editorial' }).first();
    await editorialCard.click();
    await expect(editorialCard).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByTestId('selected-strip')).toContainText('Editorial');

    // Limpar campo
    await page.getByRole('button', { name: 'Limpar campo' }).click();
    await expect(page.getByTestId('selected-strip')).toContainText('Nenhum parâmetro fixado');

    // Selecionar Outro e digitar valor personalizado
    const outroCard = page.getByTestId('option-card').filter({ hasText: 'Outro' }).first();
    await outroCard.click();
    const customInput = page.getByTestId('custom-outro-input');
    await expect(customInput).toBeVisible();
    await customInput.fill('Lookbook minimalista de galeria');
    await expect(page.getByLabel('Preview do prompt gerado')).toContainText(
      'Lookbook minimalista de galeria'
    );

    // Clicar em Outro novamente desativa
    await outroCard.click();
    await expect(outroCard).toHaveAttribute('aria-pressed', 'false');
    await expect(customInput).toBeHidden();
  });

  test('abre modal de comparação dual-pane (Iluminação) e single-pane (Cenário)', async ({
    page,
  }) => {
    // Dual-pane em Iluminação
    await page.getByRole('link', { name: 'Iluminação', exact: true }).click();
    await page.getByTestId('option-zoom-btn').first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText('Base Original')).toBeVisible();
    await dialog.getByRole('button', { name: 'Selecionar Item' }).click();
    await expect(dialog).toBeHidden();

    // Single-pane em Cenário
    await page.getByRole('link', { name: 'Cenário', exact: true }).click();
    await page.getByTestId('option-zoom-btn').first().click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText('Base Original')).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('modo Still desativa Atitude e campos de Modelo', async ({ page }) => {
    await page.getByRole('link', { name: 'Formato', exact: true }).click();
    await page.getByTestId('option-card').filter({ hasText: 'Still / Produto Isolado' }).click();

    await expect(page.getByRole('link', { name: 'Atitude / Ação' })).toHaveAttribute(
      'data-muted',
      'true'
    );
    await expect(page.getByRole('link', { name: 'Pose', exact: true })).toHaveAttribute(
      'data-muted',
      'true'
    );
    await expect(page.getByRole('link', { name: 'Animal — Pose', exact: true })).toHaveAttribute(
      'data-muted',
      'true'
    );

    await page.getByRole('link', { name: 'Pose', exact: true }).click();
    await expect(page.getByText('Desativado no modo Still / Produto Isolado')).toBeVisible();
    await expect(page.getByTestId('option-cards-grid')).toHaveAttribute('aria-disabled', 'true');
  });

  test('Vista de Topo (90°) desativa Ângulo — Posição e Rotação', async ({ page }) => {
    await page.getByRole('link', { name: 'Ângulo de Câmera' }).click();
    await page.getByTestId('option-card').filter({ hasText: 'Vista de Topo' }).click();

    await expect(page.getByText('Ignorado em Vista de Topo (90°)')).toHaveCount(2);
  });

  test('randomizers sorteiam direção e modelo e mini-strip permite navegar e remover', async ({
    page,
  }) => {
    await page.getByRole('button', { name: '🎲 Direção' }).click();
    await expect(page.getByTestId('mini-option-card').first()).toBeVisible();

    await page.getByRole('button', { name: /Modelo$/ }).click();
    const initialCount = await page.getByTestId('mini-option-card').count();
    expect(initialCount).toBeGreaterThan(3);

    // Clicar no mini-card navega para o parâmetro
    const firstCard = page.getByTestId('mini-option-card').first();
    await firstCard.click();
    await expect(page.getByTestId('option-cards-grid')).toBeVisible();

    // Remover mini-card pelo botão ×
    await page.getByTestId('mini-option-card').first().getByRole('button').click();
    const afterRemoveCount = await page.getByTestId('mini-option-card').count();
    expect(afterRemoveCount).toBe(initialCount - 1);

    // Limpar remove seleções de direção e modelo
    await page.getByRole('button', { name: 'Limpar', exact: true }).click();
    await expect(page.getByTestId('selected-strip')).toContainText('Nenhum parâmetro fixado');
  });

  test('permite selecionar opções de Animal e Pessoa juntas na mesma cena', async ({ page }) => {
    await page.getByRole('link', { name: 'Animal — Espécie', exact: true }).click();
    await expect(page).toHaveURL(/\/animal-species$/);
    await page.getByTestId('option-card').first().click();
    await expect(page.getByTestId('selected-strip')).toContainText('Cachorro');

    // Selecionar opção de Pessoa mantém o Animal selecionado e inclui ambos no prompt
    await page.getByRole('link', { name: 'Perfil do Modelo', exact: true }).click();
    await page.getByTestId('option-card').filter({ hasText: 'Feminino' }).click();
    await expect(page.getByTestId('selected-strip')).toContainText('Feminino');
    await expect(page.getByTestId('selected-strip')).toContainText('Cachorro');
  });
});
