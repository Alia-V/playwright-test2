import { test as setup, expect } from '../fixtures';
import { users } from '../data/users';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ loginPage, page }) => {
  await loginPage.open();
  await loginPage.login(users.valid.name, users.valid.password);
  await expect(page).toHaveURL('/secure');

  await page.context().storageState({ path: authFile });
});
