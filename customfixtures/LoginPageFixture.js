import { test as base, Page } from '@playwright/test';

export const test = base.extend({
  myFixture: async ({ page }, use) => {
       /** @type {import('@playwright/test').Page} */
      
      const page1=page;

    await page1.goto("http://49.249.28.218:8888/index.php?module=Accounts&action=index")
    await page1.locator('input[name="user_name"]').fill("admin")
    await page1.locator('input[name="user_password"]').fill("admin")
    await page1.getByRole('button', { name: 'Login' }).click()
    

    await use(page1);

  }
});