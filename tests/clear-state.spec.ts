import {test, expect} from '@playwright/test';

test('Clear browser state', async ({page}) => {
    await page.goto('https://github.com');

    await page.evaluate(() => {
        localStorage.setItem('playwright', 'works');
    });

    const value = await page.evaluate(() =>{
        return localStorage.getItem('playwright');
    })

    expect(value).toBe('works');

    await page.evaluate(() => {
        localStorage.clear();
    });

    const clearedValue = await page.evaluate(() => {
        return localStorage.getItem('playwright');
    });

    expect(clearedValue).toBeNull();

});