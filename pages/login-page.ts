import type { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/web/index.php/auth/login');
  }

  async signIn(username: string, accountPassword: string) {
    await this.page.getByPlaceholder('Username').fill(username);
    await this.page.getByPlaceholder('Password').fill(accountPassword);
    await this.page.getByRole('button', { name: 'Login', exact: true }).click();
  }
}
