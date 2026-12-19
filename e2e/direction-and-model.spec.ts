import { expect, test } from '@playwright/test';

test.describe('Direção Fotográfica, Modelo & Regras Contextuais', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();
  });

  test('seleciona opção, limpa campo e usa opção Outro personalizada', async ({ page }) => {
    await page.getByRole('button', { name: 'Adicionar parâmetro em Câmera & Luz' }).click();
    await expect(page).toHaveURL(/\/format$/);
    const editorialCard = page.getByTestId('option-card').filter({ hasText: 'Editorial' }).first();
    await editorialCard.click();
    await expect(editorialCard).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByTestId('back-to-board-btn')).toContainText('Voltar ao Quadro (1)');

    // Limpar campo
    await page.getByRole('button', { name: 'Limpar campo' }).click();
    await expect(page.getByTestId('back-to-board-btn')).toContainText('Voltar ao Quadro (0)');

    // Selecionar Outro e digitar valor personalizado
    const outroCard = page.getByTestId('option-card').filter({ hasText: 'Outro' }).first();
    await outroCard.click();
    const customInput = page.getByTestId('custom-outro-input');
    await expect(customInput).toBeVisible();
    await customInput.fill('Lookbook minimalista de galeria');

    await page.getByTestId('back-to-board-btn').click();
    await page.getByTestId('view-prompt-btn').click();
    await expect(page.getByLabel('Preview do prompt gerado')).toContainText(
      'Lookbook minimalista de galeria'
    );

    // Volta ao catálogo e desativa Outro clicando novamente
    await page.getByTestId('prompt-back-btn').click();
    await page.getByTestId('board-card').first().click();
    await outroCard.click();
    await expect(outroCard).toHaveAttribute('aria-pressed', 'false');
    await expect(customInput).toBeHidden();
  });

  test('abre modal de comparação dual-pane (Iluminação) e single-pane (Cenário)', async ({
    page,
  }) => {
    await page.goto('/lighting');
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

  test('modo Still desativa Expressões e campos de Modelo', async ({ page }) => {
    await page.goto('/format');
    await page.getByTestId('option-card').filter({ hasText: 'Still / Produto Isolado' }).click();

    await expect(page.getByRole('link', { name: 'Expressões & Olhar' })).toHaveAttribute(
      'data-muted',
      'true'
    );
    await expect(page.getByRole('link', { name: 'Postura Corporal', exact: true })).toHaveAttribute(
      'data-muted',
      'true'
    );
    await expect(page.getByRole('link', { name: 'Animal — Pose', exact: true })).toHaveAttribute(
      'data-muted',
      'true'
    );

    await page.getByRole('link', { name: 'Postura Corporal', exact: true }).click();
    await expect(page.getByText('Desativado no modo Still / Produto Isolado')).toBeVisible();
    await expect(page.getByTestId('option-cards-grid')).toHaveAttribute('aria-disabled', 'true');
  });

  test('Vista de Topo (90°) desativa Ângulo — Posição e Rotação', async ({ page }) => {
    await page.goto('/angle');
    await page.getByTestId('option-card').filter({ hasText: 'Vista de Topo' }).click();

    await expect(page.getByText('Ignorado em Vista de Topo (90°)')).toHaveCount(2);
  });

  test('randomizers sorteiam direção e modelo no Quadro e permitem trocar e remover cards', async ({
    page,
  }) => {
    await page.getByRole('button', { name: '🎲 Direção' }).click();
    await expect(page.getByTestId('board-card').first()).toBeVisible();

    await page.getByRole('button', { name: '🎲 Modelo' }).click();
    const initialCount = await page.getByTestId('board-card').count();
    expect(initialCount).toBeGreaterThan(3);

    // Clicar no card do quadro navega para o catálogo daquele parâmetro
    const firstCard = page.getByTestId('board-card').first();
    await firstCard.locator('[role="button"]').click();
    await expect(page.getByTestId('option-cards-grid').first()).toBeVisible();

    // Volta ao quadro e remove 1 card pelo botão de remover
    await page.getByTestId('back-to-board-btn').click();
    await page.getByTestId('board-card').first().locator('button[aria-label^="Remover "]').click();
    const afterRemoveCount = await page.getByTestId('board-card').count();
    expect(afterRemoveCount).toBe(initialCount - 1);

    // Limpar tudo remove seleções de direção e modelo
    await page.getByRole('button', { name: 'Limpar tudo', exact: true }).click();
    await expect(page.getByTestId('board-card')).toHaveCount(0);
    await expect(page.getByTestId('active-params-counter')).toHaveText('0 parâmetros ativos');
  });

  test('permite selecionar opções de Animal e Pessoa juntas na mesma cena', async ({ page }) => {
    await page.goto('/animal-species');
    await page.getByTestId('option-card').first().click();
    await expect(page.getByTestId('back-to-board-btn')).toContainText('Voltar ao Quadro (1)');

    await page.getByRole('link', { name: 'Perfil do Modelo', exact: true }).click();
    await page.getByTestId('option-card').filter({ hasText: 'Feminino' }).click();
    await expect(page.getByTestId('back-to-board-btn')).toContainText('Voltar ao Quadro (2)');

    await page.getByTestId('back-to-board-btn').click();
    await expect(page.getByTestId('board-section-model')).toContainText('Feminino');
    await expect(page.getByTestId('board-section-model')).toContainText('Cachorro');
  });

  test('exibe modal de confirmação quando opção conflita com parâmetros já selecionados', async ({
    page,
  }) => {
    await page.goto('/hair');
    await page.getByTestId('option-card').filter({ hasText: 'Loiro' }).first().click();
    await expect(page.getByTestId('back-to-board-btn')).toContainText('Voltar ao Quadro (1)');

    await page.getByRole('link', { name: 'Formato', exact: true }).click();
    await page.getByTestId('option-card').filter({ hasText: 'Still / Produto Isolado' }).click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Cabelo — Cor');
    await expect(dialog).toContainText('Loiro');

    // Cancelar mantém Loiro selecionado
    await dialog.getByRole('button', { name: 'Cancelar', exact: true }).click();
    await expect(dialog).toBeHidden();
    await expect(page.getByTestId('back-to-board-btn')).toContainText('Voltar ao Quadro (1)');

    // Substituir remove Loiro e ativa Still
    await page.getByTestId('option-card').filter({ hasText: 'Still / Produto Isolado' }).click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Substituir', exact: true }).click();
    await expect(dialog).toBeHidden();

    await page.getByTestId('back-to-board-btn').click();
    await expect(page.getByTestId('board-view')).toContainText('Still / Isolado');
    await expect(page.getByTestId('board-view')).not.toContainText('Loiro');
  });
});
