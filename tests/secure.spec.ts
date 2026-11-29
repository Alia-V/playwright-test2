import { test, expect } from '../fixtures';
import { users } from '../data/users';

test.describe('Secure area', () => {
  test('logged in user can open secure page directly', async ({ securePage, page }) => {
    await securePage.open();

    await expect(page).toHaveURL('/secure');
    await expect(securePage.heading).toBeVisible();
    await expect(securePage.loggedInAs(users.valid.name)).toBeVisible();
    await expect(securePage.logoutButton).toBeVisible();
  });
});

test.describe('Secure area without session', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('guest is redirected to login page', async ({ securePage, loginPage, page }) => {
    await securePage.open();

    await expect(page).toHaveURL('/login');
    await expect(loginPage.flashMessage).toContainText('You must login to view the secure area!');
  });
});
