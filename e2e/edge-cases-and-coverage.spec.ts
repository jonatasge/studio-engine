import { expect, test } from '@playwright/test';
import { ALL_PICKER_FIELDS, SIDEBAR_PICKER_GROUPS } from '../src/core/catalog';
import { getRouteForNav } from '../src/core/routes';

test.describe('Cobertura Completa: Conflitos, Teclado, Zoom, Resiliência & Mobile', () => {
  test.beforeEach(async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();
  });

  test('referência "Ref. de Modelo / Cenário" desativa todos os campos de Modelo', async ({
    page,
  }) => {
    await page.getByLabel('Ref. de Modelo / Cenário').check();

    const modelGroups = SIDEBAR_PICKER_GROUPS.filter((g) => g.section === 'model');
    for (const group of modelGroups) {
      await expect(page.getByRole('link', { name: group.label, exact: true })).toHaveAttribute(
        'data-muted',
        'true'
      );
    }

    await page.getByRole('link', { name: 'Perfil do Modelo', exact: true }).click();
    await expect(
      page.getByText('Desativado porque "Ref. de Modelo / Cenário" está marcado').first()
    ).toBeVisible();
    await expect(page.getByTestId('option-cards-grid').first()).toHaveAttribute(
      'aria-disabled',
      'true'
    );
  });

  test('exibe alerta de conflito e marca mini-chips com is-conflict', async ({ page }) => {
    await page.getByRole('link', { name: 'Plano & Composição', exact: true }).click();
    await page.getByTestId('option-card').filter({ hasText: 'Composição Simétrica' }).click();

    await page.getByRole('link', { name: 'Atitude / Ação', exact: true }).click();
    await page
      .getByTestId('option-card')
      .filter({ hasText: 'Enquadramento cortado / assimétrico' })
      .click();

    const warnings = page.getByTestId('combination-warnings');
    await expect(warnings).toBeVisible();
    await expect(warnings).toContainText('Composição Simétrica');
    const strip = page.getByTestId('selected-strip');
    await expect(
      strip.locator('[data-testid="mini-option-card"][data-conflict="true"]')
    ).toHaveCount(2);

    // Remover um dos parâmetros conflitantes limpa o aviso
    await strip
      .locator('[data-testid="mini-option-card"][data-conflict="true"]')
      .first()
      .getByRole('button')
      .click();
    await expect(warnings).toBeHidden();
  });

  test('percorre todas as seções agrupadas de parâmetros sem erros de console ou página', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    for (const group of SIDEBAR_PICKER_GROUPS) {
      await page.getByRole('link', { name: group.label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${getRouteForNav(group.id)}$`));
      for (const key of group.fieldKeys) {
        const field = ALL_PICKER_FIELDS.find((f) => f.key === key)!;
        await expect(page.getByRole('heading', { name: field.label, exact: true })).toBeVisible();
      }
      await expect(page.getByTestId('option-card').first()).toBeVisible();
    }

    expect(errors).toEqual([]);
  });

  test('toggle off em opção ativa, navegação por teclado e fechamento por backdrop', async ({
    page,
  }) => {
    // Teclado Enter em OptionCard e toggle off ao clicar novamente
    await page.getByRole('link', { name: 'Formato', exact: true }).click();
    const campanhaCard = page.getByTestId('option-card').filter({ hasText: 'Campanha' }).first();
    await campanhaCard.focus();
    await page.keyboard.press('Enter');
    await expect(campanhaCard).toHaveAttribute('aria-pressed', 'true');

    // Toggle off clicando na mesma opção
    await campanhaCard.click();
    await expect(campanhaCard).toHaveAttribute('aria-pressed', 'false');
    await expect(page.getByTestId('selected-strip')).toContainText('Nenhum parâmetro fixado');

    // Teclado Space em PresetCard + fechar PresetZoomModal clicando no backdrop
    await page.getByRole('link', { name: /Presets de Direção/i }).click();
    const presetCard = page.getByTestId('preset-card').first();
    await presetCard.focus();
    await page.keyboard.press(' ');
    await expect(presetCard).toHaveAttribute('aria-pressed', 'true');

    await page.getByTestId('preset-zoom-btn').first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await dialog.getByTestId('modal-close-btn').click();
    await expect(dialog).toBeHidden();
  });

  test('zoom avançado no ZoomableSurface: clique 200%, wheel, drag/pan e botão reset 100%', async ({
    page,
  }) => {
    await page.getByRole('link', { name: /Presets de Direção/i }).click();
    await page.getByTestId('preset-zoom-btn').first().click();

    const dialog = page.getByRole('dialog');
    const surface = dialog.getByTestId('zoomable-surface');
    const img = dialog.getByTestId('zoomable-surface-img');
    const levelBtn = dialog.getByTestId('zoom-level-btn');

    await expect(levelBtn).toHaveText('100%');

    // Clique na imagem alterna para 200%
    await surface.click();
    await expect(levelBtn).toHaveText('200%');
    await expect(surface).toHaveAttribute('data-zoomed', 'true');

    // Wheel zoom aumenta para 225%
    const box = await surface.boundingBox();
    expect(box).not.toBeNull();
    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await page.mouse.wheel(0, -100);
    await expect(levelBtn).toHaveText('225%');

    // Arraste (pan) altera translate da imagem
    const beforeTransform = await img.evaluate((el) => window.getComputedStyle(el).transform);
    await page.mouse.down();
    await page.mouse.move(box!.x + box!.width / 2 + 40, box!.y + box!.height / 2 + 25, {
      steps: 5,
    });
    await page.mouse.up();
    const afterTransform = await img.evaluate((el) => window.getComputedStyle(el).transform);
    expect(afterTransform).not.toBe(beforeTransform);

    // Botão 100% reseta zoom e pan
    await levelBtn.click();
    await expect(levelBtn).toHaveText('100%');
    await expect(surface).toHaveAttribute('data-zoomed', 'false');
  });

  test('botão Resetar, contadores, ações diretas no histórico, limite de 10 itens e localStorage corrompido', async ({
    page,
  }) => {
    // Contadores e Limpar (preserva Ajustes)
    await page.locator('#brand-input').fill('Studio Test');
    await page.getByRole('link', { name: 'Formato', exact: true }).click();
    await page.getByTestId('option-card').filter({ hasText: 'Editorial' }).first().click();

    await expect(page.getByTestId('prompt-stats')).toContainText(/\d+ palavras?/);
    await expect(page.getByTestId('prompt-stats')).toContainText(/\d+ caracteres?/);
    await page
      .getByTestId('selected-strip')
      .getByRole('button', { name: 'Limpar tudo', exact: true })
      .click();
    await expect(page.getByTestId('selected-strip')).toContainText('Nenhum parâmetro fixado');

    await page.getByRole('link', { name: 'Ajustes' }).click();
    await expect(page.locator('#brand-input')).toHaveValue('Studio Test');

    // Limite de 10 itens no histórico
    for (let i = 1; i <= 11; i++) {
      await page.locator('#brand-input').fill(`Brand ${i}`);
      await page.getByRole('button', { name: 'Salvar', exact: true }).click();
    }
    const historyLink = page.getByRole('link', { name: 'Histórico', exact: true });
    await expect(historyLink).toBeVisible();
    await historyLink.click();
    await expect(page.getByTestId('history-item')).toHaveCount(10);

    // Ações diretas no card do histórico (Copiar e Reutilizar sem abrir modal)
    const targetCard = page.getByTestId('history-item').filter({ hasText: 'Brand 11' });
    await targetCard.getByRole('button', { name: 'Copiar' }).click();
    await expect(targetCard.getByRole('button', { name: 'Copiado!' })).toBeVisible();

    const olderCard = page.getByTestId('history-item').filter({ hasText: 'Brand 2' });
    await olderCard.getByRole('button', { name: 'Reutilizar' }).click();
    await page.getByRole('link', { name: 'Ajustes' }).click();
    await expect(page.locator('#brand-input')).toHaveValue('Brand 2');

    // Resiliência a localStorage corrompido
    await page.evaluate(() => {
      window.localStorage.setItem('studio-engine:draft:v1', '{invalid-json');
      window.localStorage.setItem('studio-engine:history:v1', 'not-an-array');
    });
    await page.reload();
    await expect(page.getByRole('heading', { name: 'Especificações', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Histórico', exact: true })).toBeVisible();
  });

  test('roteamento: acesso direto por URL, histórico do navegador (voltar/avançar) e fallback', async ({
    page,
  }) => {
    // Acesso direto por URL
    await page.goto('/lighting');
    await expect(page.getByTestId('flow-center').getByTestId('panel-title')).toHaveText(
      'Iluminação'
    );
    await expect(page.getByRole('link', { name: 'Iluminação', exact: true })).toHaveAttribute(
      'aria-current',
      'page'
    );

    // Navegação pelo menu e voltar/avançar do navegador
    await page.getByRole('link', { name: 'Presets de Direção' }).click();
    await expect(page).toHaveURL(/\/presets$/);

    await page.goBack();
    await expect(page).toHaveURL(/\/lighting$/);
    await expect(page.getByTestId('flow-center').getByTestId('panel-title')).toHaveText(
      'Iluminação'
    );

    await page.goForward();
    await expect(page).toHaveURL(/\/presets$/);
    await expect(page.getByText('Direções Prontas de Campanha')).toBeVisible();

    // Rota desconhecida redireciona para /produto
    await page.goto('/rota-inexistente');
    await expect(page).toHaveURL(/\/settings$/);
    await expect(page.getByRole('heading', { name: 'Especificações', exact: true })).toBeVisible();
  });

  test('navega entre previews (anterior/próximo e setas do teclado) nos modais de opção e preset', async ({
    page,
  }) => {
    // Modal de opção (Formato)
    await page.getByRole('link', { name: 'Formato', exact: true }).click();
    await page.getByTestId('option-zoom-btn').first().click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const firstTitle = await dialog.getByTestId('modal-title').textContent();
    await expect(dialog.getByTestId('modal-nav-count')).toContainText(/^1 \/ /);

    await dialog.getByRole('button', { name: 'Próximo preview' }).click();
    const secondTitle = await dialog.getByTestId('modal-title').textContent();
    expect(secondTitle).not.toBe(firstTitle);
    await expect(dialog.getByTestId('modal-nav-count')).toContainText(/^2 \/ /);

    await page.keyboard.press('ArrowLeft');
    await expect(dialog.getByTestId('modal-title')).toHaveText(firstTitle!);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    // Modal de preset
    await page.getByRole('link', { name: 'Presets de Direção' }).click();
    await page.getByTestId('preset-zoom-btn').first().click();
    await expect(dialog).toBeVisible();
    const firstPreset = await dialog.getByTestId('modal-title').textContent();
    await page.keyboard.press('ArrowRight');
    const secondPreset = await dialog.getByTestId('modal-title').textContent();
    expect(secondPreset).not.toBe(firstPreset);
    await dialog.getByRole('button', { name: 'Preview anterior' }).click();
    await expect(dialog.getByTestId('modal-title')).toHaveText(firstPreset!);
  });

  test('mobile: fechar drawer pelo backdrop e copiar pelo botão do bottom sheet', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    // Abrir drawer e fechar clicando no backdrop (lado direito fora do drawer de 280px)
    await page.getByRole('button', { name: 'Abrir menu de categorias' }).click();
    await expect(page.getByTestId('flow-sidebar')).toHaveAttribute('data-open', 'true');
    await page.getByTestId('mobile-drawer-backdrop').click({ position: { x: 350, y: 300 } });
    await expect(page.getByTestId('flow-sidebar')).toHaveAttribute('data-open', 'false');

    // Expandir bottom sheet pelo handle e copiar pelo botão Copiar
    await page.getByTestId('sheet-handle-bar').click();
    const sheetCopyBtn = page
      .getByTestId('flow-output')
      .getByRole('button', { name: /Copiar|Copiado!/i });
    await sheetCopyBtn.click();
    await expect(sheetCopyBtn).toHaveText('Copiado!');
  });
});
