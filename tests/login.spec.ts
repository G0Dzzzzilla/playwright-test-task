import { test, expect } from '@playwright/test';

test('User can sign in with valid credentials', async ({ page }) => {
    await page.goto('https://github.com/login');

    const loginField = page.getByLabel('Username or email address');

    const passwordField = page.getByLabel('Password');

    const login = process.env.GITHUB_LOGIN;

    const password = process.env.GITHUB_PASSWORD;

    expect(login).toBeDefined();

    expect(password).toBeDefined();

    await expect(loginField).toBeVisible();

    await expect(passwordField).toBeVisible();

    await loginField.fill(login!);

    await passwordField.fill(password!);

    const signInButton = page.locator('input[type="submit"]');

    await signInButton.click();

    const profileButton = page.getByRole('button', {
        name: 'Open user navigation menu',
    });

    await expect(profileButton).toBeVisible();
});