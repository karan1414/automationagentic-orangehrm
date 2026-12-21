import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

function ensureAuthEnv() {
  if (!process.env.BASE_URL) {
    throw new Error('BASE_URL must be set for authenticated login tests.');
  }
  if (!process.env.TEST_USERNAME) {
    throw new Error('TEST_USERNAME must be set for authenticated login tests.');
  }
  if (!process.env.TEST_PASSWORD) {
    throw new Error('TEST_PASSWORD must be set for authenticated login tests.');
  }
}

test('Dashboard is shown after signing in with the configured test account', async ({ page }) => {
  ensureAuthEnv();

  const login = new LoginPage(page);
  await login.open();
  await login.signIn(process.env.TEST_USERNAME!, process.env.TEST_PASSWORD!);
  await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
});
