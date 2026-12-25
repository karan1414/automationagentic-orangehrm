import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

const { BASE_URL, TEST_USERNAME, TEST_PASSWORD } = process.env;

if (!BASE_URL) {
  throw new Error('BASE_URL must be set in the environment for browser tests.');
}

if (!TEST_USERNAME) {
  throw new Error('TEST_USERNAME must be set in the environment for authenticated tests.');
}

if (!TEST_PASSWORD) {
  throw new Error('TEST_PASSWORD must be set in the environment for authenticated tests.');
}

test('Sign in with valid test account shows Dashboard heading', async ({ page }) => {
  const login = new LoginPage(page);

  await login.open();
  await login.signIn(process.env.TEST_USERNAME!, process.env.TEST_PASSWORD!);

  await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
});
