import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

test('orangehrm-login.feature: Sign in with configured test account shows Dashboard heading', async ({ page }) => {
  if (!process.env.BASE_URL) {
    throw new Error('BASE_URL environment variable is required for this test.');
  }
  if (!process.env.TEST_USERNAME) {
    throw new Error('TEST_USERNAME environment variable is required for this test.');
  }
  if (!process.env.TEST_PASSWORD) {
    throw new Error('TEST_PASSWORD environment variable is required for this test.');
  }

  const login = new LoginPage(page);

  await login.open();
  await login.signIn(process.env.TEST_USERNAME!, process.env.TEST_PASSWORD!);

  await expect(
    page.getByRole('heading', { name: 'Dashboard', exact: true }),
    'coverage:b6acc2adf96ca6474356758c',
  ).toBeVisible();
});
