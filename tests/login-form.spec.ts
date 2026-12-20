import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

test('Login form is available to signed-out visitors', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible();
});
