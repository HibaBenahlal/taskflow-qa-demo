import { test, expect } from '@playwright/test';

test('un utilisateur ajoute une tâche depuis la page', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Mes tâches' })).toBeVisible();
  await page.getByLabel('Nouvelle tâche').fill('Valider le parcours navigateur');
  await page.getByRole('button', { name: 'Ajouter' }).click();
  await expect(page.getByRole('listitem').filter({ hasText: 'Valider le parcours navigateur' })).toBeVisible();
  await expect(page.getByLabel('Nouvelle tâche')).toHaveValue('');
});
