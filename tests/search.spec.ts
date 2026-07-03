import { test, expect } from '@playwright/test';

test('Search returns relevant repositories', async ({ page }) => {
    await page.goto('https://github.com');
    
    await page.waitForLoadState('networkidle');

    const searchButton = page.getByRole('button', {
        name: /Search or jump to/i,
    });

    await expect(searchButton).toBeVisible();

    await searchButton.click();

    const searchField = page.locator('input[name="query-builder-test"]');

    await expect(searchField).toBeVisible();

    await searchField.fill('playwright');

    await searchField.press('Enter');

    await expect(page).toHaveURL(/search/);

    await expect(
    page.getByRole('link', {
        name: 'microsoft/playwright',
        exact: true,
    })
    ).toBeVisible();

});