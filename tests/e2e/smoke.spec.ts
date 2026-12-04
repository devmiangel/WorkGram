import { expect, test } from '@playwright/test';

test('la galería carga', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Mis diagramas' })).toBeVisible();
});

test('recargar en /d/:id mantiene la ruta', async ({ page }) => {
  await page.goto('/d/00000000-0000-4000-8000-000000000000');
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Editor' })).toBeVisible();
});

test('entrega las cabeceras de seguridad', async ({ request }) => {
  const headers = (await request.get('/')).headers();
  expect(headers['content-security-policy']).toContain("default-src 'self'");
  expect(headers['x-frame-options']).toBe('DENY');
  expect(headers['x-content-type-options']).toBe('nosniff');
});
