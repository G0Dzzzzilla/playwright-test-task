import {test, expect} from '@playwright/test';

test('Navigation to Pricing page', async ({page}) => {
    await page.goto('https://github.com');

    const pricingLink = page
        .getByLabel('Global')
        .getByRole('link',{
            name: 'Pricing',
    });

    await pricingLink.click();

    await expect(page).toHaveURL(/pricing/);

    const heading = page.getByRole('heading', {
        name: 'Try the Copilot-powered platform',
    });

    await expect(heading).toBeVisible();
});