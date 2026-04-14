import { test, expect } from '@playwright/test';

test('Test 1 - Wrong Title', async ({ page }) => {
  await page.goto('https://www.amazon.in/ref=nav_logo');
  await expect(page).toHaveTitle('Google'); // ❌ wrong title
});

test('Test 2 - Element Not Found', async ({ page }) => {
  await page.goto('http://49.249.28.218:8091/');
  await expect(page).toHaveTitle('Google'); // ❌ wrong title
});

test('Test 3 - Wrong Assertion', async ({ page }) => {
  await page.goto('http://49.249.28.218:8888/index.php?module=Accounts&action=index');
  expect("hello").toBe('Wrong Text'); // ❌ mismatch
});

test('Test 4 - Visibility Fail', async ({ page }) => {
  await page.goto('http://49.249.28.218:8081/TestServer/');
  expect(false).toBe(true); // ❌ always fails
});

test('Test 5 - Force Timeout', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
  await page.waitForTimeout(1000);
  expect(false).toBe(true); // ❌ always fails
});