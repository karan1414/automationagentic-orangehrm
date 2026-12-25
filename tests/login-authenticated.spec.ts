import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

test('Sign in with a valid test account shows the Dashboard heading', async ({ page }) => {
  const baseUrl = process.env.BASE_URL!;
  if (!baseUrl) {
    throw new Error('BASE_URL must be set for authenticated login tests.');
  }

  const username = process.env.TEST_USERNAME!;
  if (!username) {
    throw new Error('TEST_USERNAME must be set for authenticated login tests.');
  }

  const password = process.env.TEST_PASSWORD!;
  if (!password) {
    throw new Error('TEST_PASSWORD must be set for authenticated login tests.');
  }

  const login = new LoginPage(page);
  await login.open();
  await login.signIn(username, password);

  await expect(
    page.getByRole('heading', { name: 'Dashboard', exact: true }),
  ).toBeVisible();
});
