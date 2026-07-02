import { test, expect } from '@playwright/test';

test('Home page displays GitHub logo', async ({ page }) => {
    await page.goto('https://github.com');

    const homeLink = page.getByRole('link', 
        {name: 'Homepage', 
        exact: true 
    });

    await expect(homeLink).toBeVisible();

});